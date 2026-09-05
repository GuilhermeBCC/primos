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
// A REGRA DE ABSTENCAO E POR CONTRASTE, NAO POR LIMIAR ABSOLUTO, e a razao e medida: o
// cosseno maximo cresce com o tamanho do corpus (maximo de mais amostras) e varia com o
// comprimento e o vocabulario da consulta. Um limiar fixo calibrado em 778 chunks nao
// sobrevive a 27.231. O contraste compara o topo com o PROPRIO fundo daquela consulta:
//
//     contraste = (sim_top1 - sim_mediana) / (sim_p99 - sim_mediana)
//
// Consulta cujo assunto esta no corpus tem um topo que se destaca do proprio p99; consulta
// cujo assunto nao esta tem topo colado no p99, porque nao ha nada de especial la. O limiar
// e CALIBRADO no corpus final e publicado junto do indice, nunca importado de outra medicao.

const fs = require("node:fs");
const path = require("node:path");

const RAIZ = path.resolve(__dirname, "../../../../..");
const piloto = require(path.join(RAIZ, "research/ferramentas/rag-piloto.js"));
const DIRETORIO_INDICE = path.join(RAIZ, ".rag");
const MODELO = process.env.RAG_EMBED_MODEL || "qwen3-embedding:0.6b";
const OLLAMA_URL = process.env.RAG_OLLAMA_URL || "http://127.0.0.1:11434";
const RRF_K = 60;
const DIMENSOES = 1024;

// Calibrados em T-151 sobre o corpus de 27.231 chunks; ver `tabelas/calibracao-abstencao.json`.
// Sobrescreviveis por ambiente para que uma recalibracao nao exija editar codigo.
const LIMIAR_CONTRASTE = Number(process.env.RAG_LIMIAR_CONTRASTE || 1.35);
const LIMIAR_LEXICAL = Number(process.env.RAG_LIMIAR_LEXICAL || 0);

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
  for (const termo of new Set(consultaTokens)) {
    const posting = lexico.postings[termo];
    if (!posting) continue;
    const df = lexico.df[termo] || 0;
    const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
    for (const par of posting.split(" ")) {
      const corte = par.indexOf(":");
      const doc = Number(par.slice(0, corte));
      const tf = Number(par.slice(corte + 1));
      const nTermos = meta.documentos[doc].n_termos || 1;
      const norm = tf + k1 * (1 - b + b * nTermos / media);
      score.set(doc, (score.get(doc) || 0) + idf * (tf * (k1 + 1)) / norm);
    }
  }
  return score;
}

function percentil(ordenado, p) {
  if (!ordenado.length) return 0;
  const i = Math.min(ordenado.length - 1, Math.max(0, Math.round(p * (ordenado.length - 1))));
  return ordenado[i];
}

async function buscar({ consulta, top = 10, prefixo = "corpus", explicar = false }) {
  if (!consulta || !consulta.trim()) throw new Error("--consulta e obrigatoria");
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
  const lex = bm25(lexico, meta, consultaTokens);
  const tBm = Date.now() - tB;

  // --- estatisticas da abstencao, ANTES de qualquer corte ---
  const ordenadas = Array.from(sims).sort((a, b) => a - b);
  const simTop = ordenadas[ordenadas.length - 1];
  const simMediana = percentil(ordenadas, 0.5);
  const simP99 = percentil(ordenadas, 0.99);
  const denom = simP99 - simMediana;
  const contraste = denom > 0 ? (simTop - simMediana) / denom : 0;
  let lexMax = 0;
  for (const v of lex.values()) if (v > lexMax) lexMax = v;
  const absteve = contraste < LIMIAR_CONTRASTE && lexMax <= LIMIAR_LEXICAL;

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
    absteve,
    abstencao: {
      regra: "contraste < LIMIAR_CONTRASTE E bm25_max <= LIMIAR_LEXICAL",
      contraste: Number(contraste.toFixed(4)),
      limiar_contraste: LIMIAR_CONTRASTE,
      bm25_max: Number(lexMax.toFixed(3)),
      limiar_lexical: LIMIAR_LEXICAL,
      sim_top1: Number(simTop.toFixed(4)),
      sim_mediana: Number(simMediana.toFixed(4)),
      sim_p99: Number(simP99.toFixed(4)),
    },
    latencia_ms: { carga: tCarga, embedding: tEmbed, similaridade: tSim, bm25: tBm, total: Date.now() - t0 },
    top,
    resultados: absteve ? [] : resultados,
    limite: absteve
      ? "ABSTENCAO: nenhum trecho do corpus se destaca do proprio fundo para esta consulta. Isso NAO prova ausencia — prova que este indice, neste corpus, nao tem candidato. Confira na fonte."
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
  });
  console.log(JSON.stringify(r, null, 2));
}

if (require.main === module) {
  main().catch((e) => { process.stderr.write(`[BUSCAR-CORPUS] ${e.message}\n`); process.exit(1); });
}

module.exports = { buscar, carregar, bm25, similaridades };
