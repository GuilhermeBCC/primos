#!/usr/bin/env node
// research-meta
// id: research.ferramentas.buscar-corpus
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-05
// atualizado_em: 2026-09-05
"use strict";

// Consulta sobre o indice gerado por `indexar-corpus.js`. Devolve PONTEIROS (arquivo,
// linhas, secao, sha256), nunca o corpo do trecho — mesma regra do `rag-piloto.js`.
//
// A DIFERENCA QUE JUSTIFICA ESTE ARQUIVO E A ABSTENCAO.
//
// Medido em T-151 (ANEXO B do bundle, secao "Controles inexistentes" dos tres benchmarks
// `benchmark-rag-complexo-*`): o `rag-piloto` se absteve **0 de 3** vezes, identico antes e
// depois de reindexar. Perguntado por um marcador declaradamente ausente do corpus, ele
// devolve seis arquivos assim mesmo. Para a pergunta que motivou OP-602 — *"alguem ja
// afirmou isto?"* — isso e tao enganoso quanto o zero silencioso do `grep` que OP-598 mediu,
// so na direcao oposta: a resposta **nao** precisa ser dizivel, ou a busca de precedencia
// vira uma maquina de produzir seis falsos positivos plausiveis por pergunta.
//
// A REGRA DE ABSTENCAO SAIU DA MEDICAO, E O SINAL QUE EU TINHA PROJETADO PERDEU.
//
// O desenho original era abstencao por CONTRASTE semantico —
// `(sim_top1 - sim_mediana) / (sim_p99 - sim_mediana)` — sob a hipotese de que assunto
// presente tem topo destacado do proprio fundo e assunto ausente nao tem. **Foi medido em
// 20 controles e NAO SEPARA:** no indice de 18.624 chunks, contraste dos negativos
// [1,690 .. 2,058] e dos positivos [1,744 .. 2,788] se sobrepoem quase inteiramente; no
// indice `baseline` de 778 chunks a inversao chega a ser sistematica (o assunto AUSENTE deu
// contraste 1,63 contra 1,54 do presente). Cosseno absoluto tambem inverteu. Os cinco sinais
// candidatos continuam publicados em `sinais_candidatos` para quem quiser recalibrar, mas
// nenhum deles governa a decisao.
//
// O QUE SEPARA, MEDIDO: `cobertura_lexical` — a fracao dos termos distintos da consulta que
// existem em ALGUM lugar do corpus.
//
// A TAXA DE ABSTENCAO FALSA E ~19%, E A CAUSA NAO E ERRO DE DIGITACAO.
//
// Este cabecalho afirmava "erra 1/10 dos presentes, e a UNICA abstencao falsa foi numa
// consulta com erro de digitacao (squarfree, zeross, riemannn); a falha e legivel e se
// conserta sozinha na leitura". As duas metades estavam erradas, e o denominador explica por
// que: os 20 controles eram MEUS, escritos pelo autor da regra. Medido contra consultas que
// nao sao minhas — as 21 positivas dos benchmarks que ja existiam no `.rag/` antes desta
// tarefa, escritas por outro ator sobre assunto comprovadamente presente no corpus
// (`auditar-abstencao.js`, saida em `tabelas/auditoria-abstencao.json`):
//
//     abstencao FALSA nos positivos pre-existentes:  4/21 = 19,0%
//     abstencao correta nos negativos conhecidos:    3/3
//     dessas 4, por erro de digitacao:               0
//
// Os quatro termos que dispararam: `graphify`, `enviar`, `limitam`, `ligam`. Um nome proprio
// e tres palavras corretas em portugues — flexao verbal e vocabulario que o acervo nao usa.
// RC-T-151 (ACHADO 1) mediu 2/20 numa segunda amostra independente e chegou a 6/41 = 14,6%
// no pool, tambem com ZERO por digitacao.
//
// E A DEFESA PUBLICADA NAO VALE. "A saida nomeia os termos ausentes, entao se conserta
// sozinha na leitura" vale para um `squarfree` digitado errado. Nao vale para `ligam`: nao
// ha nada a corrigir, a palavra simplesmente nao ocorre no acervo, e quem receber "termo
// ausente: ligam" nao tem para onde ir. A frase foi retirada da saida.
//
// A OUTRA FRAQUEZA CONTINUA VALENDO, e essa a medicao confirmou: o unico ausente nao
// capturado foi "algoritmo de Shor para fatoracao em computador quantico", cujos tokens
// todos existem espalhados neste acervo. Cobertura lexical mede VOCABULARIO, nao ASSUNTO —
// e e o mesmo mecanismo que produz os dois erros, nos dois sentidos.
//
// LIMITE DECLARADO: a regra penaliza parafrase, que e justamente a capacidade pela qual a
// busca semantica existe. Ela e defensavel porque a abstencao e LEGIVEL (diz quais termos
// faltaram) e reversivel (`RAG_LIMIAR_COBERTURA=0` desliga), e porque `LIMIAR_COBERTURA=1,0`
// (todo termo distinto tem de existir) e a escolha MAIS AGRESSIVA do espaco que a ferramenta
// expoe — quem quiser menos abstencao tem o botao. Nao e prova de ausencia, e a saida diz
// isso em `limite`.

const fs = require("node:fs");
const path = require("node:path");

const RAIZ = path.resolve(__dirname, "..", "..");
const piloto = require(path.join(RAIZ, "research/ferramentas/rag-piloto.js"));
const DIRETORIO_INDICE = path.join(RAIZ, ".rag");
const MODELO = process.env.RAG_EMBED_MODEL || "qwen3-embedding:0.6b";
const OLLAMA_URL = process.env.RAG_OLLAMA_URL || "http://127.0.0.1:11434";
const RRF_K = 60;
const DIMENSOES = 1024;

// Calibrados em T-151 sobre o corpus final; ver `tabelas/calibracao-abstencao.json`.
// Sobrescreviveis por ambiente para que recalibrar nao exija editar codigo.
//
// O EIXO LEXICAL DA ABSTENCAO E RARIDADE, NAO PONTUACAO. A primeira versao usava
// `bm25_max <= 0`, e ela NUNCA se absteria: em consulta escrita em portugues quase todo
// token casa com alguma coisa ("decisao", "papel", "como", "onde"), entao `bm25_max` e
// sempre positivo e o veto lexical anularia a abstencao em 100% dos casos. O que distingue
// "o assunto esta no corpus" de "nao esta" nao e SE algum termo casou, e se casou algum
// termo DISCRIMINANTE. `oraculo-quantico` nao casa nada raro; `squarefree` casa.
// Medida de raridade: idf do termo casado mais raro da consulta.
// Operativo: abstem quando algum termo distinto da consulta nao existe no corpus.
// Calibrado em 20 controles (ver `tabelas/calibracao-abstencao.json` e secao 6.2 do
// resultado). `RAG_LIMIAR_COBERTURA=0` desliga a abstencao.
const LIMIAR_COBERTURA = Number(process.env.RAG_LIMIAR_COBERTURA ?? 1.0);
// Mantidos e publicados para recalibracao; NAO governam a decisao, porque foram medidos e
// nao separam. Ver o cabecalho.
const LIMIAR_CONTRASTE = Number(process.env.RAG_LIMIAR_CONTRASTE || 1.35);
const LIMIAR_IDF = Number(process.env.RAG_LIMIAR_IDF || 6.0);

// GUARDA DE VAZAMENTO DO GABARITO (OP-618). Ate esta promocao a guarda vivia SO em
// `calibrar-e-testar.js:35` e SO protegia a constante fixa `CONSULTA_MORTE` daquele script —
// nunca uma consulta arbitraria de quem chama `buscar()` depois de promovido.
// `RC-T-151-r2` mediu o caso real: a parafrase P1 de T-151 secao 6.1 cita `gamma/2`, um dos
// sete tokens abaixo, sem que nada sinalizasse. As sete grafias sao as MESMAS de
// `calibrar-e-testar.js:35`, movidas para ca em vez de duplicadas.
const PROIBIDO_NA_CONSULTA = ["c-090", "c090", "gamma/2", "gamma_n", "spectralsquarefree", ".tex", "paper_"];

// NUNCA LANCA POR PADRAO. Decisao registrada na entrega de T-154: BLOQUEAR (lancar) exigiria
// prever com certeza toda chamada legitima que precise mencionar um desses tokens — e a
// propria OP-618 registra que bloquear "quebra uso legitimo", citando como exemplo o controle
// positivo de calibrar-e-testar.js (secao 6.1, a consulta com `gamma/2` propositalmente
// incluida). Em vez disso, TODA chamada de `buscar()` publica o achado no proprio retorno
// (`vazamento`), sempre, casado ou nao — e quem consome decide o que fazer com o sinal. Sem
// `--permitir-gabarito`, um vazamento detectado tambem escreve um aviso em stderr; com a flag,
// o aviso e suprimido porque o uso e deliberado (ex.: recalibracao rodando o proprio controle
// positivo) e o aviso repetido a cada chamada seria ruido, nao sinal.
function detectarVazamento(consulta) {
  const baixa = String(consulta || "").toLowerCase();
  const termos = PROIBIDO_NA_CONSULTA.filter((t) => baixa.includes(t));
  return { detectado: termos.length > 0, termos };
}

let cache = null;
function carregar(prefixo = "corpus") {
  if (cache && cache.prefixo === prefixo) return cache;
  const fMeta = path.join(DIRETORIO_INDICE, `${prefixo}-meta.json`);
  const fLex = path.join(DIRETORIO_INDICE, `${prefixo}-lexico.json`);
  const fVec = path.join(DIRETORIO_INDICE, `${prefixo}-vetores.f32`);
  for (const f of [fMeta, fLex, fVec]) {
    if (!fs.existsSync(f)) throw new Error(`indice ausente (${path.basename(f)}); rode indexar-corpus.js`);
  }
  const t0 = Date.now();
  const meta = JSON.parse(fs.readFileSync(fMeta, "utf8"));
  const tMeta = Date.now() - t0;
  const t1 = Date.now();
  const lexico = JSON.parse(fs.readFileSync(fLex, "utf8"));
  const tLex = Date.now() - t1;
  const t2 = Date.now();
  const buf = fs.readFileSync(fVec);
  const vetores = new Float32Array(buf.buffer, buf.byteOffset, buf.byteLength / 4);
  const tVec = Date.now() - t2;
  if (meta.modelo !== MODELO) throw new Error(`indice usa ${meta.modelo}, RAG_EMBED_MODEL pede ${MODELO}; reindexe`);
  if (vetores.length !== meta.chunks * meta.dimensoes) {
    throw new Error(`vetores.f32 tem ${vetores.length} floats, esperado ${meta.chunks * meta.dimensoes}`);
  }
  cache = { prefixo, meta, lexico, vetores, tempos_carga_ms: { meta: tMeta, lexico: tLex, vetores: tVec } };
  return cache;
}

function validarUrlLocal(url) {
  const alvo = new URL(url);
  if (!new Set(["127.0.0.1", "localhost", "::1"]).has(alvo.hostname)) {
    throw new Error("RAG_OLLAMA_URL precisa apontar para loopback");
  }
  return alvo.origin;
}

async function embedConsulta(texto) {
  const origem = validarUrlLocal(OLLAMA_URL);
  const r = await fetch(`${origem}/api/embed`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ model: MODELO, input: [texto], truncate: false }),
  }).catch((e) => { throw new Error(`Ollama local indisponivel: ${e.message}`); });
  if (!r.ok) throw new Error(`Ollama respondeu ${r.status}: ${await r.text()}`);
  const o = await r.json();
  const v = o.embeddings[0];
  let n = 0;
  for (let i = 0; i < v.length; i += 1) n += v[i] * v[i];
  n = Math.sqrt(n) || 1;
  return Float32Array.from(v, (x) => x / n);
}

// Vetores gravados ja normalizados: cosseno = produto interno.
function similaridades(vetores, consulta, nChunks) {
  const s = new Float64Array(nChunks);
  for (let d = 0; d < nChunks; d += 1) {
    const base = d * DIMENSOES;
    let acc = 0;
    for (let i = 0; i < DIMENSOES; i += 1) acc += vetores[base + i] * consulta[i];
    s[d] = acc;
  }
  return s;
}

// BM25 pelas postings: percorre so os documentos que contem algum termo da consulta.
function bm25(lexico, meta, consultaTokens) {
  const k1 = 1.2, b = 0.75;
  const N = lexico.documentos;
  const media = lexico.media_termos || 1;
  const score = new Map();
  const casados = [];
  const ausentes = [];
  for (const termo of new Set(consultaTokens)) {
    const posting = lexico.postings[termo];
    const df = lexico.df[termo] || 0;
    const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
    if (!posting) { ausentes.push(termo); continue; }
    casados.push({ termo, df, idf });
    for (const par of posting.split(" ")) {
      const corte = par.indexOf(":");
      const doc = Number(par.slice(0, corte));
      const tf = Number(par.slice(corte + 1));
      const nTermos = meta.documentos[doc].n_termos || 1;
      const norm = tf + k1 * (1 - b + b * nTermos / media);
      score.set(doc, (score.get(doc) || 0) + idf * (tf * (k1 + 1)) / norm);
    }
  }
  casados.sort((a, b2) => b2.idf - a.idf);
  const totalDistintos = new Set(consultaTokens).size || 1;
  return {
    score,
    casados,
    ausentes,
    idfMaxCasado: casados.length ? casados[0].idf : 0,
    // Fracao dos termos distintos da consulta que existem em ALGUM lugar do corpus.
    // Sinal candidato de abstencao, publicado sempre e usado so se a calibracao mostrar
    // que separa. CUIDADO REGISTRADO: cobertura lexical baixa e AMBIGUA — pode significar
    // "assunto ausente" ou "parafrase legitima", que e exatamente a capacidade que a busca
    // semantica existe para ter. Usa-la como veto forte mataria o caso de uso.
    coberturaLexical: casados.length / totalDistintos,
  };
}

function percentil(ordenado, p) {
  if (!ordenado.length) return 0;
  const i = Math.min(ordenado.length - 1, Math.max(0, Math.round(p * (ordenado.length - 1))));
  return ordenado[i];
}

async function buscar({ consulta, top = 10, prefixo = "corpus", explicar = false, permitirGabarito = false }) {
  if (!consulta || !consulta.trim()) throw new Error("--consulta e obrigatoria");
  const vazamento = detectarVazamento(consulta);
  if (vazamento.detectado && !permitirGabarito) {
    process.stderr.write(
      `[BUSCAR-CORPUS] AVISO: a consulta contem termo(s) do gabarito (${vazamento.termos.join(", ")}). `
      + "Isso NAO bloqueia a busca (guarda OP-618 e so-anota, ver cabecalho); o campo `vazamento` "
      + "do retorno carrega o achado. Se o uso e deliberado, passe --permitir-gabarito para suprimir este aviso.\n",
    );
  }
  const t0 = Date.now();
  const idx = carregar(prefixo);
  const tCarga = Date.now() - t0;
  const { meta, lexico, vetores } = idx;
  const nChunks = meta.chunks;

  const tE = Date.now();
  const vetorConsulta = await embedConsulta(consulta);
  const tEmbed = Date.now() - tE;

  const tS = Date.now();
  const sims = similaridades(vetores, vetorConsulta, nChunks);
  const tSim = Date.now() - tS;

  const consultaTokens = piloto.tokens(consulta);
  const consultaIds = new Set(piloto.idsEm(consulta));
  const tB = Date.now();
  const { score: lex, casados, ausentes, idfMaxCasado, coberturaLexical } = bm25(lexico, meta, consultaTokens);
  const tBm = Date.now() - tB;

  // --- estatisticas da abstencao, ANTES de qualquer corte ---
  const ordenadas = Array.from(sims).sort((a, b) => a - b);
  const simTop = ordenadas[ordenadas.length - 1];
  const simMediana = percentil(ordenadas, 0.5);
  const simP99 = percentil(ordenadas, 0.99);
  const simP999 = percentil(ordenadas, 0.999);
  const simTop20 = ordenadas[Math.max(0, ordenadas.length - 20)];
  const denom = simP99 - simMediana;
  const contraste = denom > 0 ? (simTop - simMediana) / denom : 0;
  // Sinais candidatos adicionais, publicados sempre e escolhidos pela calibracao, nunca
  // pela intuicao. Motivo registrado: nos dois primeiros pontos medidos (indice `baseline`),
  // o CONTRASTE foi MAIOR para o assunto AUSENTE (1,63) que para o presente (1,54), e o
  // cosseno absoluto tambem inverteu (0,606 ausente contra 0,540 presente). Um so sinal nao
  // basta, e escolher o limiar depois de ver o resultado seria o vicio que §0.4 do papel
  // proibe — por isso os sinais sao fixados aqui e o corte sai da separacao medida.
  const massa = (limiar) => { let n = 0; for (let i = 0; i < nChunks; i += 1) if (sims[i] >= limiar) n += 1; return n; };
  const sinais = {
    // quao acima do proprio corpo da distribuicao esta o topo
    contraste,
    // o topo se destaca do 0,1% melhor, ou esta empatado com ele?
    margem_p999: simTop - simP999,
    // assunto presente costuma ter um GRUPO de trechos parecidos, nao um vencedor solitario
    massa_p99: (simTop20 - simMediana) / (denom > 0 ? denom : 1),
    n_acima_0_55: massa(0.55),
    n_acima_0_60: massa(0.60),
  };
  let lexMax = 0;
  for (const v of lex.values()) if (v > lexMax) lexMax = v;
  const absteve = coberturaLexical < LIMIAR_COBERTURA;

  // --- fusao RRF, mesma receita do piloto ---
  const ordemSem = Array.from({ length: nChunks }, (_, i) => i).sort((a, b) => sims[b] - sims[a]);
  const ordemLex = [...lex.entries()].sort((a, b) => b[1] - a[1]);
  const rrf = new Map();
  ordemSem.forEach((doc, i) => { if (sims[doc] > 0) rrf.set(doc, (rrf.get(doc) || 0) + 1 / (RRF_K + i + 1)); });
  ordemLex.forEach(([doc, s], i) => { if (s > 0) rrf.set(doc, (rrf.get(doc) || 0) + 1 / (RRF_K + i + 1)); });
  for (const [doc] of rrf) {
    const d = meta.documentos[doc];
    if (d.ids.some((id) => consultaIds.has(id))) rrf.set(doc, rrf.get(doc) + 1);
  }
  const ranking = [...rrf.entries()].sort((a, b) => b[1] - a[1] || a[0] - b[0]);

  const resultados = [];
  const porArquivo = new Map();
  for (const [doc, score] of ranking) {
    const d = meta.documentos[doc];
    const q = porArquivo.get(d.arquivo) || 0;
    if (q >= 2) continue;
    porArquivo.set(d.arquivo, q + 1);
    resultados.push({
      arquivo: d.arquivo,
      linhas: [d.linha_inicio, d.linha_fim],
      secao: d.secao,
      sha256_arquivo: d.sha256_arquivo,
      score_rrf: Number(score.toFixed(6)),
      similaridade: Number(sims[doc].toFixed(4)),
      bm25: Number((lex.get(doc) || 0).toFixed(3)),
    });
    if (resultados.length >= top) break;
  }

  const saida = {
    consulta,
    modelo: meta.modelo,
    corpus: { arquivos: meta.arquivos, chunks: meta.chunks },
    vazamento: {
      detectado: vazamento.detectado,
      termos: vazamento.termos,
      permitido: Boolean(permitirGabarito),
      regra: "OP-618: consulta comparada (lowercase) contra as sete grafias que calibrar-e-testar.js "
        + "ja proibia so na CONSULTA_MORTE fixa. So-anota, nunca bloqueia (ver cabecalho); "
        + "--permitir-gabarito so afeta se o aviso vai para stderr.",
    },
    absteve,
    abstencao: {
      regra: "cobertura_lexical < LIMIAR_COBERTURA (algum termo da consulta nao existe no corpus)",
      limiar_cobertura: LIMIAR_COBERTURA,
      acerto_medido: "21 consultas positivas PRE-EXISTENTES do repositorio (.rag/benchmark-*.json, "
        + "escritas antes desta ferramenta e por outro ator): abstencao FALSA em 4/21 = 19,0%, "
        + "nenhuma por erro de digitacao (termos: graphify, enviar, limitam, ligam); abstencao correta "
        + "em 3/3 dos negativos conhecidos. Gerado por auditar-abstencao.js",
      sinais_nao_operativos: "contraste, margem_p999, massa_p99, n_acima_* e idf_max foram medidos e NAO separam; ficam publicados so para recalibracao",
      contraste: Number(contraste.toFixed(4)),
      limiar_contraste: LIMIAR_CONTRASTE,
      idf_max_casado: Number(idfMaxCasado.toFixed(3)),
      limiar_idf: LIMIAR_IDF,
      termo_mais_raro_casado: casados.length ? casados[0].termo : null,
      termos_ausentes_do_corpus: ausentes,
      cobertura_lexical: Number(coberturaLexical.toFixed(4)),
      bm25_max: Number(lexMax.toFixed(3)),
      sim_top1: Number(simTop.toFixed(4)),
      sim_mediana: Number(simMediana.toFixed(4)),
      sim_p99: Number(simP99.toFixed(4)),
      sim_p999: Number(simP999.toFixed(4)),
      sinais_candidatos: {
        contraste: Number(sinais.contraste.toFixed(4)),
        margem_p999: Number(sinais.margem_p999.toFixed(4)),
        massa_p99: Number(sinais.massa_p99.toFixed(4)),
        n_acima_0_55: sinais.n_acima_0_55,
        n_acima_0_60: sinais.n_acima_0_60,
      },
    },
    latencia_ms: { carga: tCarga, embedding: tEmbed, similaridade: tSim, bm25: tBm, total: Date.now() - t0 },
    top,
    resultados: absteve ? [] : resultados,
    limite: absteve
      ? "ABSTENCAO: ha termo(s) da consulta que nao existem em lugar nenhum do corpus indexado (listados em "
        + "abstencao.termos_ausentes_do_corpus). Isso NAO prova ausencia no repositorio, por tres motivos declarados: "
        + "(a) o corpus indexado exclui research/tarefas e research/linhagens por duplicacao medida, e exclui tambem, "
        + "POR NOME e DENTRO dos diretorios indexados, todo arquivo *.log.md (990 arquivos, 1,674 MiB em 2026-09-05) e "
        + "benchmark-*.js (4) — os diarios de papel e de entidade nao estao no indice, e ha assunto que so existe neles; "
        + "(b) a regra mede VOCABULARIO, nao assunto: medida contra as 21 consultas positivas pre-existentes do "
        + "repositorio ela erra por abstencao falsa em 4/21 = 19,0%, NENHUMA por erro de digitacao — as causas medidas "
        + "sao flexao verbal e vocabulario ausente do acervo (enviar, limitam, ligam) e nome proprio que so aparece em "
        + "arquivo excluido (graphify). Nao ha o que corrigir na consulta nesses casos; "
        + "(c) parafrase legitima pode disparar abstencao. Confira os termos listados, e para afirmar ausencia use "
        + "busca-literal.js com atestado de zero. Para desligar a abstencao: RAG_LIMIAR_COBERTURA=0."
      : "ponteiros candidatos; confirme cada resultado na fonte antes de sustentar afirmacao",
  };
  if (explicar) saida.candidatos_suprimidos = absteve ? resultados : undefined;
  return saida;
}

async function main() {
  const args = process.argv.slice(2);
  const flag = (n, p) => { const i = args.indexOf(`--${n}`); return i >= 0 && args[i + 1] !== undefined ? args[i + 1] : p; };
  const r = await buscar({
    consulta: flag("consulta", ""),
    top: Number(flag("top", 10)),
    prefixo: flag("prefixo", "corpus"),
    explicar: args.includes("--explicar"),
    permitirGabarito: args.includes("--permitir-gabarito"),
  });
  console.log(JSON.stringify(r, null, 2));
}

if (require.main === module) {
  main().catch((e) => { process.stderr.write(`[BUSCAR-CORPUS] ${e.message}\n`); process.exit(1); });
}

module.exports = { buscar, carregar, bm25, similaridades, detectarVazamento, PROIBIDO_NA_CONSULTA };
