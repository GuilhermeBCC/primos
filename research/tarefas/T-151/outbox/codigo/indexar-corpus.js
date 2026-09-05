#!/usr/bin/env node
// research-meta
// id: research.ferramentas.indexar-corpus
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-05
// atualizado_em: 2026-09-05
"use strict";

// Gerador de indice semantico sobre o CORPUS DE PRECEDENCIA, sucessor de escopo (nao de
// codigo) de `research/ferramentas/rag-piloto.js`. Reaproveita `criarChunks`, `tokens`,
// `idsEm` e `normalizar` do piloto por `require`, para que a chunkagem seja BIT A BIT a
// mesma que produziu o indice de 2026-08-30 e os cinco benchmarks do `.rag/` — trocar a
// chunkagem junto com o corpus tornaria impossivel atribuir qualquer mudanca de ranking a
// uma das duas coisas.
//
// TRES DIFERENCAS DE FORMATO, e cada uma tem uma medicao por tras (T-151):
//
// 1. VETORES EM float32 BINARIO, fora do JSON. O `index.json` do piloto guarda 1024 floats
//    como texto JSON: 14.667 B/chunk medidos. 1024 float32 ocupam 4.096 B. No corpus desta
//    tarefa (26.356 chunks) isso e 387 MB contra 108 MB, e o `JSON.parse` da carga deixa de
//    dominar a latencia de consulta — que e o criterio de morte 3.
// 2. VETORES JA NORMALIZADOS (L2). Cosseno vira produto interno; nao ha norma a recalcular
//    por consulta.
// 3. INDICE LEXICAL INVERTIDO. O piloto recomputa `frequencias(chunk.termos)` para CADA
//    chunk a CADA consulta e ordena a lista inteira duas vezes: O(N) com alocacao por chunk.
//    Aqui o BM25 percorre so as postings dos termos da consulta. E o que mantem a latencia
//    sublinear quando o corpus cresce 35x.
//
// O que NAO muda: a saida continua sendo PONTEIRO (arquivo, linhas, secao, sha256), nunca o
// corpo do trecho. `conteudo_fonte_persistido: false` continua verdadeiro.

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const RAIZ = path.resolve(__dirname, "../../../../..");
const piloto = require(path.join(RAIZ, "research/ferramentas/rag-piloto.js"));

const DIRETORIO_INDICE = path.join(RAIZ, ".rag");
const MODELO = process.env.RAG_EMBED_MODEL || "qwen3-embedding:0.6b";
const OLLAMA_URL = process.env.RAG_OLLAMA_URL || "http://127.0.0.1:11434";

// `.tex` entra, e ISTO E UM CONSERTO, nao uma preferencia. `rag-piloto.js:23` declara
// EXTENSOES = {.md, .js, .json}. `paper_spectralsquarefree.tex` — um dos dois alvos do
// criterio de morte 1 de T-151 — e invisivel ao indexador por EXTENSAO, antes e
// independentemente de qualquer decisao de diretorio. Acrescentar `artigos/` a lista de
// diretorios sem acrescentar `.tex` aqui nao teria mudado nada.
const EXTENSOES = new Set([".md", ".js", ".json", ".tex"]);

// Corpus. Decidido por CENSO MEDIDO em T-151, nao por gosto — ver `resultado.md`.
const ARQUIVOS_RAIZ = ["AGENTS.md", "package.json", "research/MANIFESTO.md"];
const DIRETORIOS = [
  // o corpus que o piloto ja cobria (a norma)
  "research/governanca", "research/taxonomia", "research/schemas", "research/ferramentas",
  // o corpus de precedencia, que e o objeto de OP-602
  "research/evidencias", "research/oportunidades", "research/revisoes",
  "research/labs", "research/entregas", "research/zeladoria", "research/projecoes",
  "research/migracao", "research/contexto", "artigos", "fontes-legadas",
];
// `research/linhagens` FICA DE FORA, e ISTO RESPONDE A PERGUNTA QUE OP-602 DECLAROU NAO
// PODER RESPONDER ("incluir ou nao research/linhagens (1.096) e decisao com dado que eu nao
// tenho"). O dado, medido em T-151 por sha256 do texto de cada chunk: dos 8.015 textos
// distintos de `linhagens`, **7.441 (92,8%) sao byte a byte identicos a um chunk de
// `fontes-legadas`** — o que e esperado, porque linhagem de fase `preparada` transcreve o
// original VERBATIM por protocolo. So 574 (7,2%) existem exclusivamente ali, e sao os
// cabecalhos de migracao.
//
// O custo nao e so de tempo (8.607 chunks, 32% do escopo): duplicata exata ENVENENA O
// RANKING. O corte de 2 chunks por arquivo nao protege contra dois ARQUIVOS com texto
// identico, entao um documento legado passa a ocupar duas vagas do top-10 em vez de uma, e a
// diversidade efetiva da resposta cai pela metade justamente na pergunta de precedencia.
//
// CONSEQUENCIA DECLARADA, e ela e uma divida real: para entidade em fase `migrada`,
// `research/migracao/propriedade.md` diz que o lado `research/` e o autoritativo, e este
// indice vai devolver o ponteiro LEGADO. Quem usar a busca precisa resolver a propriedade
// por `propriedade.md` antes de citar. O conserto certo e deduplicar por digest e escolher o
// ponteiro pela fase declarada — trabalho de outra tarefa, proposto em `propostas.md`.
const NAO_INDEXADO = [
  "research/tarefas (114.157 chunks, 83,0% de duplicacao interna medida)",
  "research/linhagens (8.607 chunks, 92,8% identicos a fontes-legadas medido)",
];
// `research/tarefas` FICA DE FORA, e o motivo e medido: 114.157 chunks (81% do corpus
// inteiro) para 19.439 textos distintos — 83,0% de duplicacao INTERNA, medida por sha256 do
// texto de cada chunk. Dos 19.439 distintos, 4.509 (23,2%) tem texto identico a um chunk de
// outro diretorio. Sobram ~14.930 chunks de texto que existe so ali: 13% do conteudo unico
// por 81% do custo de embedding. O argumento do dono em OP-602 era "bundles congelados que
// duplicam conteudo"; ele esta certo, e agora e medicao.
const PREFIXOS_EXCLUIDOS = [
  "research/governanca/papeis/aposentados/",
  "research/ferramentas/harness/versoes/",
];
const DIRETORIOS_EXCLUIDOS = new Set([".git", ".rag", "node_modules", ".claude"]);
const BATCH_EMBEDDINGS = Number(process.env.RAG_BATCH || 64);
const DIMENSOES = 1024;

function posix(v) { return v.split(path.sep).join("/"); }
function sha256(v) { return crypto.createHash("sha256").update(v).digest("hex"); }

function listarArquivos() {
  const achados = new Set();
  for (const rel of ARQUIVOS_RAIZ) {
    const abs = path.join(RAIZ, rel);
    if (fs.existsSync(abs) && fs.statSync(abs).isFile()) achados.add(posix(rel));
  }
  function visitar(rel) {
    const abs = path.join(RAIZ, rel);
    if (!fs.existsSync(abs)) return;
    for (const e of fs.readdirSync(abs, { withFileTypes: true })) {
      if (e.isDirectory() && (DIRETORIOS_EXCLUIDOS.has(e.name) || e.name.startsWith("."))) continue;
      const filho = posix(path.join(rel, e.name));
      if (PREFIXOS_EXCLUIDOS.some((p) => `${filho}/`.startsWith(p))) continue;
      if (e.isDirectory()) visitar(filho);
      else if (
        e.isFile() && EXTENSOES.has(path.extname(e.name).toLowerCase())
        && !e.name.endsWith(".log.md") && !/^benchmark-.*\.js$/i.test(e.name)
      ) achados.add(filho);
    }
  }
  for (const d of DIRETORIOS) visitar(d);
  return [...achados].sort();
}

function validarUrlLocal(url) {
  const alvo = new URL(url);
  if (!new Set(["127.0.0.1", "localhost", "::1"]).has(alvo.hostname)) {
    throw new Error("RAG_OLLAMA_URL precisa apontar para loopback; o corpus nao sai da maquina");
  }
  return alvo.origin;
}

async function embeddings(entradas, modelo = MODELO) {
  const origem = validarUrlLocal(OLLAMA_URL);
  const r = await fetch(`${origem}/api/embed`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    // `truncate: false` de proposito, igual ao piloto: `subdividirPorTamanho` ja garante
    // chunk <= MAX_CARACTERES_EMBEDDING (3.200 chars, ~1k tokens contra 32k de contexto),
    // entao truncagem aqui so aconteceria por bug de chunkagem — e nesse caso tem de
    // ESTOURAR, nao encurtar em silencio. Silencio e o defeito que OP-598 mediu do outro lado.
    body: JSON.stringify({ model: modelo, input: entradas, truncate: false }),
  }).catch((e) => { throw new Error(`Ollama local indisponivel em ${origem}: ${e.message}`); });
  if (!r.ok) throw new Error(`Ollama /api/embed respondeu ${r.status}: ${await r.text()}`);
  const o = await r.json();
  if (!Array.isArray(o.embeddings) || o.embeddings.length !== entradas.length) {
    throw new Error(`Ollama devolveu ${(o.embeddings || []).length} embeddings para ${entradas.length} entradas`);
  }
  return o.embeddings;
}

// Indice lexical invertido. `postings[termo]` e uma string "doc:tf doc:tf ...", que e ~3x
// menor em JSON que o array de arrays equivalente e faz um `split` so na carga.
function construirLexico(chunks) {
  const postings = new Map();
  const df = Object.create(null);
  let totalTermos = 0;
  chunks.forEach((chunk, doc) => {
    totalTermos += chunk.termos.length;
    const tf = new Map();
    for (const t of chunk.termos) tf.set(t, (tf.get(t) || 0) + 1);
    for (const [termo, n] of tf) {
      df[termo] = (df[termo] || 0) + 1;
      if (!postings.has(termo)) postings.set(termo, []);
      postings.get(termo).push(`${doc}:${n}`);
    }
  });
  const saida = Object.create(null);
  for (const [termo, lista] of postings) saida[termo] = lista.join(" ");
  return {
    documentos: chunks.length,
    media_termos: chunks.length ? totalTermos / chunks.length : 0,
    df,
    postings: saida,
  };
}

async function indexar({ limite = Infinity, prefixo = "corpus" } = {}) {
  const inicio = Date.now();
  const arquivos = listarArquivos();
  process.stderr.write(`[INDEX] ${arquivos.length} arquivos elegiveis\n`);

  const chunks = [];
  for (const rel of arquivos) {
    let texto;
    try { texto = fs.readFileSync(path.join(RAIZ, rel), "utf8"); } catch { continue; }
    for (const c of piloto.criarChunks(rel, texto)) {
      chunks.push(c);
      if (chunks.length >= limite) break;
    }
    if (chunks.length >= limite) break;
  }
  process.stderr.write(`[INDEX] ${chunks.length} chunks\n`);

  const vetores = new Float32Array(chunks.length * DIMENSOES);
  const tChunk0 = Date.now();
  for (let i = 0; i < chunks.length; i += BATCH_EMBEDDINGS) {
    const lote = chunks.slice(i, i + BATCH_EMBEDDINGS);
    const vs = await embeddings(lote.map((c) => `${c.arquivo}\n${c.secao}\n${c.texto}`));
    vs.forEach((v, k) => {
      // normaliza L2 na gravacao: cosseno vira produto interno na consulta
      let norma = 0;
      for (let d = 0; d < DIMENSOES; d += 1) norma += v[d] * v[d];
      norma = Math.sqrt(norma) || 1;
      const base = (i + k) * DIMENSOES;
      for (let d = 0; d < DIMENSOES; d += 1) vetores[base + d] = v[d] / norma;
    });
    const feitos = Math.min(i + lote.length, chunks.length);
    const decorrido = (Date.now() - tChunk0) / 1000;
    const restante = decorrido / feitos * (chunks.length - feitos);
    process.stderr.write(
      `[INDEX] ${feitos}/${chunks.length} (${(100 * feitos / chunks.length).toFixed(1)}%) `
      + `${(decorrido / feitos * 1000).toFixed(0)} ms/chunk  falta ~${(restante / 60).toFixed(1)} min\n`,
    );
  }

  const lexico = construirLexico(chunks);
  const meta = {
    versao: 2,
    gerado_em: new Date().toISOString(),
    comando: "node indexar-corpus.js",
    modelo: MODELO,
    arquivos: arquivos.length,
    chunks: chunks.length,
    dimensoes: DIMENSOES,
    vetores_normalizados: true,
    conteudo_fonte_persistido: false,
    segundos_indexacao: (Date.now() - inicio) / 1000,
    corpus: {
      arquivos_raiz: ARQUIVOS_RAIZ,
      diretorios: DIRETORIOS,
      extensoes: [...EXTENSOES],
      prefixos_excluidos: PREFIXOS_EXCLUIDOS,
      diretorios_excluidos: [...DIRETORIOS_EXCLUIDOS],
      nao_indexado: NAO_INDEXADO,
    },
    documentos: chunks.map((c) => ({
      id: c.id,
      arquivo: c.arquivo,
      linha_inicio: c.linha_inicio,
      linha_fim: c.linha_fim,
      secao: c.secao,
      sha256_arquivo: c.sha256_arquivo,
      ids: c.ids,
      papeis: c.papeis,
      n_termos: c.termos.length,
    })),
  };

  fs.mkdirSync(DIRETORIO_INDICE, { recursive: true });
  const fMeta = path.join(DIRETORIO_INDICE, `${prefixo}-meta.json`);
  const fLex = path.join(DIRETORIO_INDICE, `${prefixo}-lexico.json`);
  const fVec = path.join(DIRETORIO_INDICE, `${prefixo}-vetores.f32`);
  fs.writeFileSync(fMeta, `${JSON.stringify(meta)}\n`, "utf8");
  fs.writeFileSync(fLex, `${JSON.stringify(lexico)}\n`, "utf8");
  fs.writeFileSync(fVec, Buffer.from(vetores.buffer, vetores.byteOffset, vetores.byteLength));

  const tam = (f) => fs.statSync(f).size;
  return {
    arquivos: arquivos.length,
    chunks: chunks.length,
    segundos: (Date.now() - inicio) / 1000,
    ms_por_chunk: (Date.now() - tChunk0) / chunks.length,
    bytes: { meta: tam(fMeta), lexico: tam(fLex), vetores: tam(fVec), total: tam(fMeta) + tam(fLex) + tam(fVec) },
    bytes_por_chunk: (tam(fMeta) + tam(fLex) + tam(fVec)) / chunks.length,
  };
}

async function main() {
  const args = process.argv.slice(2);
  const flag = (nome, padrao) => {
    const i = args.indexOf(`--${nome}`);
    return i >= 0 && args[i + 1] !== undefined ? args[i + 1] : padrao;
  };
  if (args[0] === "censo") {
    // conta chunks sem tocar a rede: e o que torna a decisao de escopo barata
    const arquivos = listarArquivos();
    const porDir = {};
    let total = 0;
    for (const rel of arquivos) {
      let texto;
      try { texto = fs.readFileSync(path.join(RAIZ, rel), "utf8"); } catch { continue; }
      const n = piloto.criarChunks(rel, texto).length;
      total += n;
      const p = rel.split("/");
      const topo = p.length === 1 ? "(raiz)" : (p[0] === "research" ? p.slice(0, 2).join("/") : p[0]);
      porDir[topo] = (porDir[topo] || 0) + n;
    }
    console.log(JSON.stringify({ arquivos: arquivos.length, chunks: total, por_diretorio: porDir }, null, 2));
    return;
  }
  const r = await indexar({ limite: Number(flag("limite", Infinity)), prefixo: flag("prefixo", "corpus") });
  console.log(JSON.stringify(r, null, 2));
}

if (require.main === module) {
  main().catch((e) => { process.stderr.write(`[INDEXAR-CORPUS] ${e.message}\n`); process.exit(1); });
}

module.exports = { EXTENSOES, DIRETORIOS, construirLexico, indexar, listarArquivos };
