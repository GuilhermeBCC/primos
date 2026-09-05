// research-meta
// id: research.ferramenta.rag-piloto.v1
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-27
// atualizado_em: 2026-08-27
"use strict";

// Recuperador local de PONTEIROS. O indice e projecao regeneravel; a saida nunca inclui o
// corpo dos trechos nem substitui a leitura da fonte. Busca exata/lexical e vetorial sao
// fundidas por ranking, e o agente principal recebe somente caminho, linhas e proveniencia.

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const RAIZ = path.resolve(__dirname, "../..");
const DIRETORIO_INDICE = path.join(RAIZ, ".rag");
const ARQUIVO_INDICE = path.join(DIRETORIO_INDICE, "index.json");
const MODELO = process.env.RAG_EMBED_MODEL || "qwen3-embedding:0.6b";
const OLLAMA_URL = process.env.RAG_OLLAMA_URL || "http://127.0.0.1:11434";
const EXTENSOES = new Set([".md", ".js", ".json"]);
const ARQUIVOS_RAIZ = ["AGENTS.md", "package.json", "research/MANIFESTO.md"];
const DIRETORIOS = ["research/governanca", "research/taxonomia", "research/schemas", "research/ferramentas"];
const PREFIXOS_EXCLUIDOS = ["research/governanca/papeis/aposentados/", "research/ferramentas/harness/versoes/"];
const DIRETORIOS_EXCLUIDOS = new Set([".git", ".rag", "node_modules"]);
const MAX_LINHAS = 80;
const MAX_CARACTERES_EMBEDDING = 3200;
const SOBREPOSICAO_LINHAS = 6;
const BATCH_EMBEDDINGS = 16;
const RRF_K = 60;
const STOPWORDS = new Set([
  "a", "ao", "aos", "as", "com", "como", "da", "das", "de", "do", "dos", "e", "em",
  "esta", "este", "isso", "na", "nas", "no", "nos", "o", "os", "ou", "para", "por",
  "que", "se", "sem", "ser", "sua", "seu", "um", "uma",
]);

function posix(valor) {
  return valor.split(path.sep).join("/");
}

function sha256(conteudo) {
  return crypto.createHash("sha256").update(conteudo).digest("hex");
}

function normalizar(texto) {
  return String(texto).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function tokens(texto) {
  return normalizar(texto).match(/[a-z0-9][a-z0-9_.:/-]*/g)
    ?.filter((token) => token.length > 1 && !STOPWORDS.has(token)) || [];
}

function idsEm(texto) {
  return [...new Set((String(texto).match(/\b(?:T|OP|DEC|C|R|P|B|N|Z)-\d+\b/gi) || [])
    .map((id) => id.toUpperCase()))].sort();
}

function papeisEm(texto) {
  const papeis = [
    "agente-cientifico", "revisor-critico", "revisor-integrador", "arquiteto",
    "planejador", "curador", "diretor", "zelador",
  ];
  const base = normalizar(texto);
  return papeis.filter((papel) => base.includes(papel));
}

function listarArquivos() {
  const encontrados = new Set();
  for (const relativo of ARQUIVOS_RAIZ) {
    const absoluto = path.join(RAIZ, relativo);
    if (fs.existsSync(absoluto) && fs.statSync(absoluto).isFile()) encontrados.add(posix(relativo));
  }
  function visitar(relativo) {
    const absoluto = path.join(RAIZ, relativo);
    if (!fs.existsSync(absoluto)) return;
    for (const entrada of fs.readdirSync(absoluto, { withFileTypes: true })) {
      if (entrada.isDirectory() && (DIRETORIOS_EXCLUIDOS.has(entrada.name) || entrada.name.startsWith("."))) continue;
      const filho = posix(path.join(relativo, entrada.name));
      if (PREFIXOS_EXCLUIDOS.some((prefixo) => `${filho}/`.startsWith(prefixo))) continue;
      if (entrada.isDirectory()) visitar(filho);
      else if (
        entrada.isFile() && EXTENSOES.has(path.extname(entrada.name).toLowerCase()) &&
        !entrada.name.endsWith(".log.md") && !/^benchmark-.*\.js$/i.test(entrada.name)
      ) encontrados.add(filho);
    }
  }
  for (const diretorio of DIRETORIOS) visitar(diretorio);
  return [...encontrados].sort();
}

function faixasMarkdown(linhas) {
  const inicios = [];
  for (let i = 0; i < linhas.length; i += 1) {
    const h = linhas[i].match(/^(#{1,6})\s+(.+?)\s*$/);
    if (h) inicios.push({ indice: i, titulo: h[2].trim() });
  }
  if (!inicios.length || inicios[0].indice > 0) inicios.unshift({ indice: 0, titulo: "cabecalho" });
  return inicios.map((atual, i) => ({
    inicio: atual.indice,
    fim: (inicios[i + 1]?.indice ?? linhas.length) - 1,
    titulo: atual.titulo,
  }));
}

function subdividirFaixa(faixa) {
  const partes = [];
  let inicio = faixa.inicio;
  while (inicio <= faixa.fim) {
    const fim = Math.min(faixa.fim, inicio + MAX_LINHAS - 1);
    partes.push({ inicio, fim, titulo: faixa.titulo });
    if (fim === faixa.fim) break;
    inicio = Math.max(inicio + 1, fim - SOBREPOSICAO_LINHAS + 1);
  }
  return partes;
}

function subdividirPorTamanho(faixa, linhas) {
  const partes = [];
  let inicio = faixa.inicio;
  let buffer = [];
  const descarregar = (fim) => {
    if (!buffer.length) return;
    partes.push({ inicio, fim, titulo: faixa.titulo, texto: buffer.join("\n") });
    buffer = [];
  };
  for (let indice = faixa.inicio; indice <= faixa.fim; indice += 1) {
    const linha = linhas[indice];
    if (linha.length > MAX_CARACTERES_EMBEDDING) {
      descarregar(indice - 1);
      for (let posicao = 0; posicao < linha.length; posicao += MAX_CARACTERES_EMBEDDING) {
        partes.push({ inicio: indice, fim: indice, titulo: faixa.titulo, texto: linha.slice(posicao, posicao + MAX_CARACTERES_EMBEDDING) });
      }
      inicio = indice + 1;
      continue;
    }
    const tamanhoNovo = buffer.reduce((n, item) => n + item.length + 1, 0) + linha.length;
    if (buffer.length && tamanhoNovo > MAX_CARACTERES_EMBEDDING) {
      descarregar(indice - 1);
      inicio = indice;
    }
    buffer.push(linha);
  }
  descarregar(faixa.fim);
  return partes;
}

function criarChunks(relativo, conteudo) {
  const linhas = conteudo.replace(/\r\n/g, "\n").split("\n");
  const markdown = relativo.endsWith(".md");
  const faixasBase = markdown
    ? faixasMarkdown(linhas).flatMap(subdividirFaixa)
    : subdividirFaixa({ inicio: 0, fim: Math.max(0, linhas.length - 1), titulo: path.basename(relativo) });
  const faixas = faixasBase.flatMap((faixa) => subdividirPorTamanho(faixa, linhas));
  const digest = sha256(conteudo);
  return faixas.map((faixa, numero) => {
    const texto = (faixa.texto ?? linhas.slice(faixa.inicio, faixa.fim + 1).join("\n")).trim();
    if (!texto) return null;
    const pesquisavel = `${relativo}\n${faixa.titulo}\n${texto}`;
    return {
      id: `${relativo}#L${faixa.inicio + 1}-L${faixa.fim + 1}-${numero + 1}`,
      arquivo: relativo,
      linha_inicio: faixa.inicio + 1,
      linha_fim: faixa.fim + 1,
      secao: faixa.titulo,
      sha256_arquivo: digest,
      ids: idsEm(pesquisavel),
      papeis: papeisEm(pesquisavel),
      texto,
      termos: tokens(pesquisavel),
    };
  }).filter(Boolean);
}

function validarUrlLocal(url) {
  const alvo = new URL(url);
  if (!new Set(["127.0.0.1", "localhost", "::1"]).has(alvo.hostname)) {
    throw new Error("RAG_OLLAMA_URL precisa apontar para loopback; o piloto nao envia corpus pela rede");
  }
  return alvo.origin;
}

async function embeddings(entradas, modelo = MODELO) {
  const origem = validarUrlLocal(OLLAMA_URL);
  const resposta = await fetch(`${origem}/api/embed`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ model: modelo, input: entradas, truncate: false }),
  }).catch((erro) => { throw new Error(`Ollama local indisponivel em ${origem}: ${erro.message}`); });
  if (!resposta.ok) throw new Error(`Ollama /api/embed respondeu ${resposta.status}: ${await resposta.text()}`);
  const objeto = await resposta.json();
  if (!Array.isArray(objeto.embeddings) || objeto.embeddings.length !== entradas.length) {
    throw new Error("Ollama devolveu quantidade inesperada de embeddings");
  }
  return objeto.embeddings;
}

function frequencias(termos) {
  const mapa = {};
  for (const termo of termos) mapa[termo] = (mapa[termo] || 0) + 1;
  return mapa;
}

function prepararEstatisticas(chunks) {
  const df = {};
  let total = 0;
  for (const chunk of chunks) {
    total += chunk.termos.length;
    for (const termo of new Set(chunk.termos)) df[termo] = (df[termo] || 0) + 1;
  }
  return { documentos: chunks.length, media_termos: chunks.length ? total / chunks.length : 0, df };
}

function pontuacaoBm25(chunk, consultaTokens, estatisticas) {
  const tf = frequencias(chunk.termos);
  const k1 = 1.2;
  const b = 0.75;
  let total = 0;
  for (const termo of new Set(consultaTokens)) {
    if (!tf[termo]) continue;
    const df = estatisticas.df[termo] || 0;
    const idf = Math.log(1 + (estatisticas.documentos - df + 0.5) / (df + 0.5));
    const normalizador = tf[termo] + k1 * (1 - b + b * chunk.termos.length / Math.max(1, estatisticas.media_termos));
    total += idf * (tf[termo] * (k1 + 1)) / normalizador;
  }
  return total;
}

function cosseno(a, b) {
  if (!a || !b || a.length !== b.length) return 0;
  let produto = 0;
  let normaA = 0;
  let normaB = 0;
  for (let i = 0; i < a.length; i += 1) {
    produto += a[i] * b[i];
    normaA += a[i] * a[i];
    normaB += b[i] * b[i];
  }
  return normaA && normaB ? produto / Math.sqrt(normaA * normaB) : 0;
}

function rankingDescendente(chunks, pontuar) {
  return chunks.map((chunk) => ({ chunk, score: pontuar(chunk) }))
    .sort((a, b) => b.score - a.score || a.chunk.id.localeCompare(b.chunk.id));
}

function fundirRankings(chunks, consulta, embeddingConsulta, estatisticas) {
  const consultaTokens = tokens(consulta);
  const consultaIds = new Set(idsEm(consulta));
  const termosCaminho = consultaTokens.filter((termo) => termo.includes("/") || /\.(?:md|js|json)$/.test(termo));
  const lexical = rankingDescendente(chunks, (chunk) => pontuacaoBm25(chunk, consultaTokens, estatisticas));
  const vetorial = rankingDescendente(chunks, (chunk) => cosseno(chunk.embedding, embeddingConsulta));
  const acumulado = new Map(chunks.map((chunk) => [chunk.id, { chunk, score: 0, lexical: 0, semantica: 0, exata: false }]));
  lexical.forEach((item, indice) => {
    const alvo = acumulado.get(item.chunk.id);
    alvo.lexical = item.score;
    if (item.score > 0) alvo.score += 1 / (RRF_K + indice + 1);
  });
  vetorial.forEach((item, indice) => {
    const alvo = acumulado.get(item.chunk.id);
    alvo.semantica = item.score;
    if (item.score > 0) alvo.score += 1 / (RRF_K + indice + 1);
  });
  for (const alvo of acumulado.values()) {
    const exataId = alvo.chunk.ids.some((id) => consultaIds.has(id));
    const exataCaminho = termosCaminho.some((termo) => normalizar(alvo.chunk.arquivo).includes(termo));
    if (exataId || exataCaminho) {
      alvo.exata = true;
      alvo.score += 1;
    }
  }
  return [...acumulado.values()].sort((a, b) => b.score - a.score || a.chunk.id.localeCompare(b.chunk.id));
}

function ponteiro(item) {
  const encontradoPor = [];
  if (item.exata) encontradoPor.push("exata");
  if (item.lexical > 0) encontradoPor.push("lexical");
  if (item.semantica > 0) encontradoPor.push("semantica");
  return {
    arquivo: item.chunk.arquivo,
    linhas: [item.chunk.linha_inicio, item.chunk.linha_fim],
    secao: item.chunk.secao,
    encontrado_por: encontradoPor,
    sha256_arquivo: item.chunk.sha256_arquivo,
  };
}

async function indexar() {
  const arquivos = listarArquivos();
  const chunks = arquivos.flatMap((relativo) => criarChunks(relativo, fs.readFileSync(path.join(RAIZ, relativo), "utf8")));
  for (let inicio = 0; inicio < chunks.length; inicio += BATCH_EMBEDDINGS) {
    const lote = chunks.slice(inicio, inicio + BATCH_EMBEDDINGS);
    const vetores = await embeddings(lote.map((chunk) => `${chunk.arquivo}\n${chunk.secao}\n${chunk.texto}`));
    lote.forEach((chunk, i) => { chunk.embedding = vetores[i]; });
    process.stderr.write(`[RAG] embeddings ${Math.min(inicio + lote.length, chunks.length)}/${chunks.length}\r`);
  }
  process.stderr.write("\n");
  // O texto serve apenas para produzir o embedding. A projecao persistida guarda termos
  // derivados e ponteiros, nunca uma segunda copia legivel do corpus canonico.
  for (const chunk of chunks) delete chunk.texto;
  const indice = {
    versao: 1,
    gerado_em: new Date().toISOString(),
    comando: "npm run research:rag:index",
    modelo: MODELO,
    arquivos: arquivos.length,
    chunks: chunks.length,
    dimensoes: chunks[0]?.embedding?.length || 0,
    conteudo_fonte_persistido: false,
    corpus: { arquivos_raiz: ARQUIVOS_RAIZ, diretorios: DIRETORIOS, prefixos_excluidos: PREFIXOS_EXCLUIDOS, diretorios_excluidos: [...DIRETORIOS_EXCLUIDOS] },
    estatisticas: prepararEstatisticas(chunks),
    documentos: chunks,
  };
  fs.mkdirSync(DIRETORIO_INDICE, { recursive: true });
  fs.writeFileSync(ARQUIVO_INDICE, `${JSON.stringify(indice)}\n`, "utf8");
  return { arquivo_indice: posix(path.relative(RAIZ, ARQUIVO_INDICE)), modelo: MODELO, arquivos: arquivos.length, chunks: chunks.length, dimensoes: indice.dimensoes };
}

function carregarIndice() {
  if (!fs.existsSync(ARQUIVO_INDICE)) throw new Error("indice ausente; rode npm run research:rag:index");
  const indice = JSON.parse(fs.readFileSync(ARQUIVO_INDICE, "utf8"));
  if (indice.modelo !== MODELO) throw new Error(`indice usa ${indice.modelo}, mas RAG_EMBED_MODEL pede ${MODELO}; reindexe`);
  return indice;
}

async function buscar({ consulta, papel = null, top = 6 }) {
  if (!consulta?.trim()) throw new Error("--consulta e obrigatoria");
  const limite = Math.max(1, Math.min(12, Number(top) || 6));
  const indice = carregarIndice();
  const consultaComPapel = papel ? `${consulta}\npapel: ${papel}` : consulta;
  const consultaExata = idsEm(consulta).length > 0 || tokens(consulta).some((termo) => termo.includes("/") || /\.(?:md|js|json)$/.test(termo));
  const vetor = consultaExata ? new Array(indice.dimensoes).fill(0) : (await embeddings([consultaComPapel], indice.modelo))[0];
  const ranking = fundirRankings(indice.documentos, consultaComPapel, vetor, indice.estatisticas);
  const resultados = [];
  const porArquivo = new Map();
  for (const item of ranking) {
    const quantidade = porArquivo.get(item.chunk.arquivo) || 0;
    if (quantidade >= 2) continue;
    porArquivo.set(item.chunk.arquivo, quantidade + 1);
    resultados.push(ponteiro(item));
    if (resultados.length >= limite) break;
  }
  return {
    consulta,
    papel,
    modelo: indice.modelo,
    modo: consultaExata ? "exata_lexical" : "hibrida",
    top: limite,
    resultados,
    limite: "ponteiros candidatos; confirme cada resultado na fonte antes de sustentar afirmacao",
  };
}

function argumentos(argv) {
  const saida = { comando: argv[0] || "status" };
  for (let i = 1; i < argv.length; i += 1) {
    const chave = argv[i];
    if (!chave.startsWith("--")) continue;
    saida[chave.slice(2).replace(/-/g, "_")] = argv[i + 1];
    i += 1;
  }
  return saida;
}

async function main(argv = process.argv.slice(2)) {
  const args = argumentos(argv);
  if (args.comando === "indexar") console.log(JSON.stringify(await indexar(), null, 2));
  else if (args.comando === "buscar") console.log(JSON.stringify(await buscar({ consulta: args.consulta, papel: args.papel || null, top: args.top }), null, 2));
  else if (args.comando === "status") {
    const existe = fs.existsSync(ARQUIVO_INDICE);
    const indice = existe ? JSON.parse(fs.readFileSync(ARQUIVO_INDICE, "utf8")) : null;
    console.log(JSON.stringify({ indice: existe ? posix(path.relative(RAIZ, ARQUIVO_INDICE)) : null, modelo_configurado: MODELO, modelo_indexado: indice?.modelo || null, arquivos: indice?.arquivos || 0, chunks: indice?.chunks || 0 }, null, 2));
  } else throw new Error("uso: rag-piloto.js status | indexar | buscar --consulta <texto> [--papel <papel>] [--top 1..12]");
}

if (require.main === module) {
  main().catch((erro) => {
    console.error(`[RAG-PILOTO] ${erro.message}`);
    process.exit(1);
  });
}

module.exports = { buscar, criarChunks, fundirRankings, idsEm, indexar, listarArquivos, normalizar, ponteiro, prepararEstatisticas, tokens };
