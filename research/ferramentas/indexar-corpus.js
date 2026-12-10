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
//    tarefa (18.624 chunks) isso e 260,5 MiB contra 72,8 MiB de vetores — 97 MiB com meta e
//    lexico —, e o `JSON.parse` da carga deixa de dominar a latencia de consulta, que e o
//    criterio de morte 3. Numeros calculados por `medir-formato-indice.js` e publicados em
//    `tabelas/formato-json-vs-float32.txt`; o indice real mede 90,02 MiB.
//    ERRATA: ate a devolucao formal (evento 000010, defeito F2) esta linha dizia "26.356
//    chunks ... 387 MB contra 108 MB". A aritmetica estava certa e o corpus estava errado:
//    26.356 chunks e uma projecao pre-censo que nunca existiu no disco. O corpus medido tem
//    18.624 chunks. `resultado.md` publicava um TERCEIRO par ("381 MiB / 106 MiB"), que nao
//    sai de entrada publicada nenhuma. A extrapolacao agora e saida de programa.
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

const RAIZ = path.resolve(__dirname, "..", "..");
const piloto = require(path.join(RAIZ, "research/ferramentas/rag-piloto.js"));
// T-328: a copia preservada do legado mora em `fontes/fontes-legadas` (morada anterior: `fontes-legadas`, numa arvore ainda nao
// movida). A lista abaixo usa a que EXISTE: `visitar` ignora diretorio ausente em silencio, e a raiz errada tiraria o legado do indice.
const { RAIZES_PRESERVADAS } = require(path.join(RAIZ, "lib/legado.js"));
const RAIZ_PRESERVADA = RAIZES_PRESERVADAS.find((r) => fs.existsSync(path.join(RAIZ, ...r.split("/")))) || RAIZES_PRESERVADAS[0];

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
  "research/migracao", "research/contexto", "artigos", RAIZ_PRESERVADA,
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
// O QUE FICA DE FORA. Esta lista vai inteira para `meta.corpus.nao_indexado` e e a unica
// coisa que diz ao usuario o que a busca NAO olhou. Ate a devolucao formal (evento 000010,
// defeito F3) ela declarava so os dois diretorios e omitia os ~990 arquivos que
// `listarArquivos()` descarta POR NOME dentro dos 15 diretorios declarados indexados. A
// consequencia foi medida: "Graphify" existe no repositorio somente em
// `research/MANIFESTO.log.md` e `research/governanca/papeis/zelador.log.md`, a ferramenta
// abstem nessa pergunta, e o texto de limite informava que as exclusoes eram tarefas e
// linhagens. Exclusao por nome nao declarada e a ferramenta mentindo sobre o proprio escopo.
//
// Os numeros abaixo saem de `censo-de-duplicacao.js` e estao em
// `tabelas/censo-de-duplicacao.json`, ancorados por `git_head`. O CORPUS E VIVO: as
// contagens derivam entre corridas, e a data existe para que o leitor saiba contra o que
// conferir.
const NAO_INDEXADO = [
  "research/tarefas (113.826 chunks, 82,8% de duplicacao interna medida em 2026-09-05)",
  "research/linhagens (8.607 chunks, 92,8% dos textos distintos identicos a um CHUNK de fontes-legadas)",
  "*.log.md — 990 arquivos (1,674 MiB) DENTRO dos diretorios indexados, descartados por nome",
  "benchmark-*.js — 4 arquivos DENTRO dos diretorios indexados, descartados por nome",
];
// `research/tarefas` FICA DE FORA, e o motivo e medido: 113.826 chunks (81% do corpus
// inteiro) para 19.618 textos distintos — 82,8% de duplicacao INTERNA, medida por sha256 do
// texto de cada chunk. Dos 19.618 distintos, 4.896 (25,0%) tem texto identico a um chunk de
// outro diretorio. Sobram 14.722 chunks de texto que existe so ali: 13% do conteudo unico
// por 81% do custo de embedding. O argumento do dono em OP-602 era "bundles congelados que
// duplicam conteudo"; ele esta certo, e agora e medicao COM GERADOR PUBLICADO — o defeito F1
// da devolucao formal era exatamente que estes numeros so existiam nesta prosa.
//   node censo-de-duplicacao.js > ../tabelas/censo-de-duplicacao.json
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
      // Os dois descartes POR NOME. Sao os que o defeito F3 pegou: eles removem arquivo de
      // dentro de diretorio que a ferramenta declara indexado, entao TEM de aparecer em
      // NAO_INDEXADO e no texto de `limite` de buscar-corpus.js. Se alguem acrescentar um
      // terceiro descarte aqui, os dois lugares mudam junto — senao a busca volta a mentir
      // sobre o proprio escopo.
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
