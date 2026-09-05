// research-meta
// id: research.ferramenta.rag-orquestrador-local.v1
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-28
// atualizado_em: 2026-08-28
"use strict";

// O LLM local recebe apenas a pergunta e produz um plano de busca. O corpus permanece no
// recuperador local; termos do plano sao tratados como literais, nunca como regex ou shell.

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { performance } = require("node:perf_hooks");
const { buscar, idsEm, listarArquivos, normalizar, tokens } = require("./rag-piloto.js");

const RAIZ = path.resolve(__dirname, "../..");
const MODELO = process.env.RAG_PLANNER_MODEL || "qwen3:0.6b";
const SEMENTE = Number(process.env.RAG_PLANNER_SEED || 42);
const OLLAMA_URL = process.env.RAG_OLLAMA_URL || "http://127.0.0.1:11434";
const MAX_CONSULTAS = 4;
const MAX_TERMOS = 6;
const MAX_CONFIRMACOES = 12;
const MAX_HIERARQUICAS = 16;
const MARGEM_LINHAS = 12;

const GENERICOS = new Set(["como", "esse", "essa", "este", "esta", "explique", "explicar", "onde", "porque", "qual", "quais", "quem", "sobre"]);

function criarCatalogoPapeis() {
  const diretorio = path.join(RAIZ, "research", "governanca", "papeis");
  return fs.readdirSync(diretorio, { withFileTypes: true })
    .filter((entrada) => entrada.isFile() && entrada.name.endsWith(".md") && !entrada.name.endsWith(".log.md"))
    .map((entrada) => {
      const arquivo = `research/governanca/papeis/${entrada.name}`;
      const linhas = fs.readFileSync(path.join(RAIZ, arquivo), "utf8").replace(/\r\n/g, "\n").split("\n");
      const titulo = linhas.findIndex((linha) => /^# Papel:\s+/.test(linha));
      const descricao = [];
      for (let i = titulo + 1; i < linhas.length; i += 1) {
        if (!linhas[i].trim()) { if (descricao.length) break; continue; }
        if (/^#/.test(linhas[i])) break;
        descricao.push(linhas[i].trim());
      }
      return {
        papel: entrada.name.replace(/\.md$/, ""),
        arquivo,
        descricao: limparTexto(descricao.join(" "), 500),
      };
    }).sort((a, b) => a.papel.localeCompare(b.papel));
}

function ponteiroIntroducaoPapel(arquivo, consulta) {
  const linhas = fs.readFileSync(path.join(RAIZ, arquivo), "utf8").replace(/\r\n/g, "\n").split("\n");
  const titulo = linhas.findIndex((linha) => /^# Papel:\s+/.test(linha));
  let fim = titulo;
  let iniciou = false;
  for (let i = titulo + 1; i < linhas.length; i += 1) {
    if (!linhas[i].trim()) { if (iniciou) break; continue; }
    if (/^#/.test(linhas[i])) break;
    iniciou = true;
    fim = i;
  }
  return {
    arquivo,
    linhas: [titulo + 1, fim + 1],
    termos: [path.basename(arquivo, ".md")],
    consulta,
    estrutura: "introducao_catalogo_papeis",
    score: 160,
  };
}

function esquema(quantidade = 1, fontesPermitidas = []) {
  const propriedades = {
    consulta: { type: "string" },
    termos: { type: "array", minItems: 1, maxItems: MAX_TERMOS, items: { type: "string" } },
  };
  const obrigatorias = ["consulta", "termos"];
  if (fontesPermitidas.length) {
    propriedades.fontes = { type: "array", maxItems: 3, items: { type: "string", enum: fontesPermitidas } };
    obrigatorias.push("fontes");
  }
  return {
  type: "object",
  properties: {
    consultas: {
      type: "array",
      minItems: quantidade,
      maxItems: quantidade,
      items: {
        type: "object",
        properties: propriedades,
        required: obrigatorias,
        additionalProperties: false,
      },
    },
  },
  required: ["consultas"],
  additionalProperties: false,
  };
}

const SISTEMA = [
  "Voce planeja busca local em um repositorio, sem responder a pergunta.",
  "Divida conjuncoes em consultas independentes quando exigirem fontes diferentes.",
  "Cada consulta deve preservar os conceitos tecnicos e a intencao da pergunta.",
  "Termos devem ser palavras ou frases curtas, literais e provaveis no texto-fonte em portugues.",
  "Preserve identificadores, nomes de funcoes, comandos e caminhos exatamente como recebidos.",
  "Nao invente arquivos, IDs, regex, respostas nem fatos ausentes da pergunta.",
].join(" ");

function origemLocal(url = OLLAMA_URL) {
  const alvo = new URL(url);
  if (!new Set(["127.0.0.1", "localhost", "::1"]).has(alvo.hostname)) {
    throw new Error("RAG_OLLAMA_URL precisa apontar para loopback");
  }
  return alvo.origin;
}

function limparTexto(valor, maximo) {
  return String(valor || "").replace(/[\r\n\t]+/g, " ").replace(/\s+/g, " ").trim().slice(0, maximo);
}

function unicosNormalizados(valores) {
  const vistos = new Set();
  return valores.filter((valor) => {
    const chave = normalizar(valor);
    if (vistos.has(chave)) return false;
    vistos.add(chave);
    return true;
  });
}

function aspectosDaPergunta(pergunta) {
  const partes = limparTexto(pergunta, 1200)
    .split(/\s*,\s*(?=quem\b|quando\b|qual\b|como\b|onde\b|por que\b)|\s+(?:e|mas)\s+(?=quem\b|quando\b|qual\b|como\b|onde\b|por que\b|da identidade\b)/i)
    .map((parte) => parte.trim()).filter((parte) => parte.length >= 8);
  return (partes.length > 1 ? partes : [limparTexto(pergunta, 1200)]).slice(0, MAX_CONSULTAS);
}

function catalogoAplicavel(pergunta) {
  return /\b(?:quem|papel|papeis|responsavel|responsabilidade)\b/.test(normalizar(pergunta));
}

function validarPlano(objeto, aspectos = null, pergunta = "", fontesPermitidas = []) {
  if (!objeto || !Array.isArray(objeto.consultas)) throw new Error("planejador nao devolveu consultas");
  const consultas = objeto.consultas.slice(0, MAX_CONSULTAS).map((item) => {
    const consulta = limparTexto(item?.consulta, 240);
    const termos = unicosNormalizados((Array.isArray(item?.termos) ? item.termos : [])
      .map((termo) => limparTexto(termo, 80)).filter((termo) => termo.length >= 2 && !GENERICOS.has(normalizar(termo)))).slice(0, MAX_TERMOS);
    if (!consulta || !termos.length) return null;
    const fontes = [...new Set((Array.isArray(item?.fontes) ? item.fontes : []).filter((fonte) => fontesPermitidas.includes(fonte)))].slice(0, 3);
    return { consulta, termos, ...(fontesPermitidas.length ? { fontes } : {}) };
  }).filter(Boolean);
  if (!consultas.length) throw new Error("planejador devolveu plano vazio depois da validacao");
  if (!aspectos?.length) return { consultas };
  const contexto = tokens(pergunta).filter((termo) => termo.length >= 5 && !GENERICOS.has(termo));
  return { consultas: aspectos.map((aspecto, indice) => {
    const gerada = consultas[indice] || consultas[consultas.length - 1];
    const significativos = tokens(aspecto).filter((termo) => termo.length >= 4 && !GENERICOS.has(termo));
    const extras = significativos.length <= 2
      ? contexto.filter((termo) => !normalizar(aspecto).includes(termo)).slice(0, 5)
      : [];
    const consulta = limparTexto(`${aspecto} ${extras.join(" ")}`, 240);
    const termosAspecto = significativos;
    const termos = unicosNormalizados([...gerada.termos, ...termosAspecto]).slice(0, MAX_TERMOS);
    return { consulta, termos, ...(fontesPermitidas.length ? { fontes: gerada.fontes || [] } : {}) };
  }) };
}

async function decompor(pergunta, { usarCatalogoPapeis = false } = {}) {
  const inicio = performance.now();
  const aspectos = aspectosDaPergunta(pergunta);
  const catalogo = usarCatalogoPapeis ? criarCatalogoPapeis() : [];
  const fontesPermitidas = catalogo.map((item) => item.arquivo);
  const instrucaoCatalogo = catalogo.length
    ? `\nUse o catalogo abaixo apenas para selecionar arquivos de papel diretamente pertinentes. Preencha fontes com zero ou mais caminhos permitidos; nao escolha papel por mera mencao.\n${catalogo.map((item) => `- ${item.papel} | ${item.arquivo} | ${item.descricao}`).join("\n")}`
    : "";
  const pedido = aspectos.length > 1
    ? `${limparTexto(pergunta, 1200)}\n\nProduza exatamente ${aspectos.length} consultas, uma para cada aspecto nesta ordem:\n${aspectos.map((x, i) => `${i + 1}. ${x}`).join("\n")}`
    : limparTexto(pergunta, 1200);
  const resposta = await fetch(`${origemLocal()}/api/chat`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      model: MODELO,
      stream: false,
      think: false,
      format: esquema(aspectos.length, fontesPermitidas),
      messages: [{ role: "system", content: `${SISTEMA}${instrucaoCatalogo}` }, { role: "user", content: pedido }],
      options: { temperature: 0, seed: SEMENTE, num_predict: 400 },
      keep_alive: "10m",
    }),
  }).catch((erro) => { throw new Error(`Ollama local indisponivel: ${erro.message}`); });
  if (!resposta.ok) throw new Error(`Ollama /api/chat respondeu ${resposta.status}: ${await resposta.text()}`);
  const corpo = await resposta.json();
  let objeto;
  try { objeto = JSON.parse(corpo.message?.content || ""); }
  catch (erro) { throw new Error(`planejador devolveu JSON invalido: ${erro.message}`); }
  return {
    plano: validarPlano(objeto, aspectos, pergunta, fontesPermitidas),
    modelo: corpo.model || MODELO,
    latencia_ms: Number((performance.now() - inicio).toFixed(2)),
    tokens_entrada: corpo.prompt_eval_count || null,
    tokens_saida: corpo.eval_count || null,
  };
}

function sha256(conteudo) {
  return crypto.createHash("sha256").update(conteudo).digest("hex");
}

function ocorrencias(texto, termo) {
  const alvo = normalizar(texto);
  const agulha = normalizar(termo);
  if (!agulha) return 0;
  let total = 0;
  let inicio = 0;
  while ((inicio = alvo.indexOf(agulha, inicio)) >= 0) { total += 1; inicio += Math.max(1, agulha.length); }
  return total;
}

function confirmarArquivo(arquivo, termos, consulta, shaEsperado, faixa = null, margem = MARGEM_LINHAS) {
  const absoluto = path.join(RAIZ, arquivo);
  if (!fs.existsSync(absoluto)) return { resultados: [], obsoleto: true };
  const conteudo = fs.readFileSync(absoluto, "utf8");
  if (shaEsperado && sha256(conteudo) !== shaEsperado) return { resultados: [], obsoleto: true };
  const linhas = conteudo.replace(/\r\n/g, "\n").split("\n");
  const inicio = faixa ? Math.max(1, faixa[0]) : 1;
  const fim = faixa ? Math.min(linhas.length, faixa[1]) : linhas.length;
  const segmento = linhas.slice(inicio - 1, fim).join("\n");
  const presentes = termos.filter((termo) => ocorrencias(segmento, termo) > 0);
  if (!presentes.length) return { resultados: [], obsoleto: false };
  const score = presentes.reduce((n, termo) => n + ocorrencias(segmento, termo), 0) + presentes.length * 10;
  return {
    resultados: [{
      arquivo,
      linhas: [Math.max(1, inicio - margem), Math.min(linhas.length, fim + margem)],
      termos: presentes,
      consulta,
      score,
    }],
    obsoleto: false,
  };
}

function partesNome(nome) {
  return normalizar(nome.replace(/([a-z0-9])([A-Z])/g, "$1 $2")).split(/[^a-z0-9]+/).filter(Boolean)
    .map((parte) => parte.replace(/[oa]s?$/, ""));
}

function simbolosExportados(arquivo, pergunta, limite = 3) {
  if (!arquivo.endsWith(".js")) return [];
  const absoluto = path.join(RAIZ, arquivo);
  if (!fs.existsSync(absoluto)) return [];
  const conteudo = fs.readFileSync(absoluto, "utf8");
  const bloco = [...conteudo.matchAll(/module\.exports\s*=\s*\{([\s\S]*?)\}/g)].at(-1)?.[1] || "";
  const nomes = [...new Set(bloco.split(",").map((item) => item.trim().split(/\s*:\s*/)[0])
    .filter((nome) => /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(nome)))];
  const consulta = new Set(tokens(pergunta).map((termo) => termo.replace(/[oa]s?$/, "")));
  const linhas = conteudo.replace(/\r\n/g, "\n").split("\n");
  const encontrados = [];
  for (const nome of nomes) {
    const numero = linhas.findIndex((linha) => new RegExp(`^(?:async\\s+)?function\\s+${nome}\\b|^class\\s+${nome}\\b|^(?:const|let)\\s+${nome}\\s*=`).test(linha));
    if (numero < 0) continue;
    const score = partesNome(nome).filter((parte) => consulta.has(parte)).length;
    if (score > 0) encontrados.push({ arquivo, linhas: [numero + 1, numero + 1], termos: [nome], consulta: pergunta, estrutura: "simbolo_exportado", score: 100 + score * 20 });
  }
  return encontrados.sort((a, b) => b.score - a.score || a.linhas[0] - b.linhas[0]).slice(0, limite);
}

function reranquearLinhasDocumento(arquivo, termos, consulta, shaEsperado, bonus = 0, limite = 2) {
  const absoluto = path.join(RAIZ, arquivo);
  if (!fs.existsSync(absoluto)) return { resultados: [], obsoleto: true };
  const conteudo = fs.readFileSync(absoluto, "utf8");
  if (shaEsperado && sha256(conteudo) !== shaEsperado) return { resultados: [], obsoleto: true };
  const linhas = conteudo.replace(/\r\n/g, "\n").split("\n");
  const candidatos = [];
  linhas.forEach((linha, indice) => {
    const presentes = termos.filter((termo) => ocorrencias(linha, termo) > 0);
    if (!presentes.length) return;
    const score = bonus + presentes.length * 10 + presentes.reduce((n, termo) => n + ocorrencias(linha, termo), 0);
    candidatos.push({
      arquivo,
      linhas: [Math.max(1, indice - 3), Math.min(linhas.length, indice + 5)],
      termos: presentes,
      consulta,
      estrutura: "reranqueamento_no_documento",
      score,
    });
  });
  return { resultados: candidatos.sort((a, b) => b.score - a.score || a.linhas[0] - b.linhas[0]).slice(0, limite), obsoleto: false };
}

function existeIdExato(pergunta) {
  const ids = idsEm(pergunta);
  if (!ids.length) return null;
  const corpus = listarArquivos();
  const ausentes = ids.filter((id) => !corpus.some((arquivo) => fs.readFileSync(path.join(RAIZ, arquivo), "utf8").includes(id)));
  return { ids, ausentes };
}

async function localizar({ pergunta, papel = null, top = 6, hierarquico = false, catalogoPapeis = false }) {
  if (!pergunta?.trim()) throw new Error("--pergunta e obrigatoria");
  const exatos = existeIdExato(pergunta);
  if (exatos?.ausentes.length) {
    return { pergunta, papel, status: "id_exato_ausente", ids_ausentes: exatos.ausentes, resultados: [], chamadas: { planejador: 0, rag: 0, confirmacao: 0 } };
  }
  const catalogoAtivo = catalogoPapeis && catalogoAplicavel(pergunta);
  const planejamento = await decompor(pergunta, { usarCatalogoPapeis: catalogoAtivo });
  const buscas = [];
  for (const item of planejamento.plano.consultas) {
    const consultaBusca = limparTexto(`${item.consulta} ${(item.fontes || []).join(" ")}`, 600);
    buscas.push({ item: { ...item, consulta_busca: consultaBusca }, rag: await buscar({ consulta: consultaBusca, papel: null, top }) });
  }
  const confirmacoes = [];
  const documentais = [];
  const estruturais = [];
  let obsoletos = 0;
  for (const { item, rag } of buscas) {
    if (hierarquico) {
      for (const arquivo of item.fontes || []) estruturais.push(ponteiroIntroducaoPapel(arquivo, item.consulta));
    }
    for (const [indice, candidato] of rag.resultados.entries()) {
      const confirmado = confirmarArquivo(candidato.arquivo, item.termos, item.consulta, candidato.sha256_arquivo, candidato.linhas, MARGEM_LINHAS);
      if (confirmado.obsoleto) obsoletos += 1;
      confirmacoes.push(...confirmado.resultados);
      if (hierarquico && indice < 3) {
        const documental = reranquearLinhasDocumento(candidato.arquivo, item.termos, item.consulta, candidato.sha256_arquivo, 70 - indice * 5);
        if (documental.obsoleto) obsoletos += 1;
        documentais.push(...documental.resultados);
      }
    }
    if (hierarquico && /\b(?:codigo|código|funcao|função|implementa|materializa|script)\b/i.test(item.consulta)) {
      for (const arquivo of [...new Set(rag.resultados.map((x) => x.arquivo))]) {
        estruturais.push(...simbolosExportados(arquivo, pergunta).map((simbolo) => ({ ...simbolo, consulta: item.consulta })));
      }
    }
  }
  const unicos = new Map();
  const ordenar = (itens) => itens.sort((a, b) => b.score - a.score || a.arquivo.localeCompare(b.arquivo));
  let ordenados;
  if (hierarquico) {
    const porConsulta = planejamento.plano.consultas.map(({ consulta }) => {
      const estruturados = ordenar(estruturais.filter((x) => x.consulta === consulta));
      const globais = ordenar(confirmacoes.filter((x) => x.consulta === consulta));
      const locais = ordenar(documentais.filter((x) => x.consulta === consulta));
      const grupo = [...estruturados];
      for (let i = 0; i < Math.max(globais.length, locais.length); i += 1) {
        if (globais[i]) grupo.push(globais[i]);
        if (locais[i]) grupo.push(locais[i]);
      }
      return grupo;
    });
    ordenados = [];
    for (let i = 0; i < Math.max(...porConsulta.map((grupo) => grupo.length)); i += 1) {
      for (const grupo of porConsulta) if (grupo[i]) ordenados.push(grupo[i]);
    }
  } else ordenados = ordenar(confirmacoes);
  for (const item of ordenados) {
    const chave = `${item.arquivo}:${item.linhas[0]}`;
    if (!unicos.has(chave)) unicos.set(chave, item);
  }
  const resultados = [...unicos.values()].slice(0, hierarquico ? MAX_HIERARQUICAS : MAX_CONFIRMACOES).map(({ score, ...item }) => item);
  return {
    pergunta,
    papel,
    status: resultados.length ? "confirmado" : "sem_confirmacao_literal",
    modelo_planejador: planejamento.modelo,
    modo: hierarquico ? "hierarquico_estrutural" : "chunks_confirmados",
    catalogo_papeis: { solicitado: catalogoPapeis, aplicado: catalogoAtivo },
    plano: planejamento.plano,
    resultados,
    candidatos_obsoletos: obsoletos,
    chamadas: { planejador: 1, rag: buscas.length, confirmacao: buscas.reduce((n, x) => n + x.rag.resultados.length, 0) },
    medicao_planejador: { latencia_ms: planejamento.latencia_ms, tokens_entrada: planejamento.tokens_entrada, tokens_saida: planejamento.tokens_saida },
    limite: "ponteiros confirmados por termos literais; leia a fonte antes de sustentar afirmacao",
  };
}

const localizarHierarquico = (opcoes) => localizar({ ...opcoes, hierarquico: true });
const localizarComCatalogoPapeis = (opcoes) => localizar({ ...opcoes, hierarquico: true, catalogoPapeis: true });

function argumentos(argv) {
  const saida = {};
  for (let i = 0; i < argv.length; i += 1) {
    if (!argv[i].startsWith("--")) continue;
    saida[argv[i].slice(2).replace(/-/g, "_")] = argv[i + 1];
    i += 1;
  }
  return saida;
}

async function main() {
  const args = argumentos(process.argv.slice(2));
  console.log(JSON.stringify(await localizar({ pergunta: args.pergunta, papel: args.papel || null, top: args.top, hierarquico: args.hierarquico === "true", catalogoPapeis: args.catalogo_papeis === "true" }), null, 2));
}

if (require.main === module) main().catch((erro) => { console.error(`[RAG-AUTO] ${erro.message}`); process.exit(1); });

module.exports = { aspectosDaPergunta, catalogoAplicavel, confirmarArquivo, criarCatalogoPapeis, decompor, localizar, localizarComCatalogoPapeis, localizarHierarquico, ocorrencias, ponteiroIntroducaoPapel, reranquearLinhasDocumento, simbolosExportados, validarPlano };
