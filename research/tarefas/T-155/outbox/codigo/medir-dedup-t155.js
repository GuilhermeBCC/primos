#!/usr/bin/env node
// research-meta
// id: research.ferramentas.medir-dedup-t155
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-15
// atualizado_em: 2026-09-15
"use strict";

// O GERADOR DOS NUMEROS DO CRITERIO DE MORTE DE T-155.
//
// NAO TOCA A REDE (mesma garantia de `censo-de-duplicacao.js`, T-151): so `criarChunks` +
// `sha256` + a leitura de `propriedade.md`. Compara duas contagens:
//
//   chunks_ingenuo   corpus ATUAL (sem research/linhagens) + research/linhagens SEM dedup —
//                    e o que a ferramenta faria se so acrescentasse o diretorio a `DIRETORIOS`
//                    sem o conserto desta tarefa.
//   chunks_dedup     o que `indexar-corpus.js` corrigido (`outbox/codigo/indexar-corpus.js`)
//                    produz de fato: corpus atual + research/linhagens, com
//                    `deduplicarChunks` aplicado.
//
// AS REGRAS DE ELEGIBILIDADE (EXTENSOES, descarte por nome, DIRETORIOS, PREFIXOS_EXCLUIDOS) E
// A FUNCAO `deduplicarChunks` ESTAO REPLICADAS AQUI DE PROPOSITO, do mesmo jeito que
// `censo-de-duplicacao.js` (T-151) replica as regras de `indexar-corpus.js`: rodar de dentro
// de `outbox/codigo/` (4 niveis mais fundo que `research/ferramentas/`) quebraria o `RAIZ`
// fixo por `__dirname` do arquivo corrigido se este script o importasse por `require`. As
// duas listas TEM de continuar iguais ao arquivo em `outbox/codigo/indexar-corpus.js` —
// se divergirem, este numero deixa de medir o que a promocao vai produzir.
//
// CRITERIO DE MORTE DE T-155: falha se `reducao = 1 - chunks_dedup/chunks_ingenuo` for menor
// que 0,30, OU se alguma decisao de dedup mantiver o lado `fontes-legadas` para uma entidade
// em fase `migrada` (a busca dessa entidade continuaria devolvendo o ponteiro legado, que e
// exatamente o dual-write que a tarefa existe para fechar).
//
// USO
//   node medir-dedup-t155.js

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { execFileSync } = require("node:child_process");

const RAIZ = path.resolve(__dirname, "../../../../..");
const piloto = require(path.join(RAIZ, "research/ferramentas/rag-piloto.js"));
const { parseOwnershipFile, validateOwnership } = require(path.join(RAIZ, "research/ferramentas/propriedade.js"));

function gitSha() {
  try { return execFileSync("git", ["-C", RAIZ, "rev-parse", "HEAD"], { encoding: "utf8" }).trim(); }
  catch { return null; }
}

function posix(v) { return v.split(path.sep).join("/"); }
function sha256(v) { return crypto.createHash("sha256").update(v).digest("hex"); }

// Copia EXATA das constantes de `outbox/codigo/indexar-corpus.js` (T-155).
const EXTENSOES = new Set([".md", ".js", ".json", ".tex"]);
const ARQUIVOS_RAIZ = ["AGENTS.md", "package.json", "research/MANIFESTO.md"];
const DIRETORIOS_SEM_LINHAGENS = [
  "research/governanca", "research/taxonomia", "research/schemas", "research/ferramentas",
  "research/evidencias", "research/oportunidades", "research/revisoes",
  "research/labs", "research/entregas", "research/zeladoria", "research/projecoes",
  "research/migracao", "research/contexto", "artigos", "fontes-legadas",
];
const PREFIXOS_EXCLUIDOS = [
  "research/governanca/papeis/aposentados/",
  "research/ferramentas/harness/versoes/",
];
const DIRETORIOS_EXCLUIDOS = new Set([".git", ".rag", "node_modules", ".claude"]);

function listarArquivosDe(diretorios, comArquivosRaiz) {
  const achados = new Set();
  if (comArquivosRaiz) {
    for (const rel of ARQUIVOS_RAIZ) {
      const abs = path.join(RAIZ, rel);
      if (fs.existsSync(abs) && fs.statSync(abs).isFile()) achados.add(posix(rel));
    }
  }
  function visitar(rel) {
    const abs = path.join(RAIZ, rel);
    if (!fs.existsSync(abs)) return;
    for (const e of fs.readdirSync(abs, { withFileTypes: true })) {
      if (e.isDirectory() && (DIRETORIOS_EXCLUIDOS.has(e.name) || e.name.startsWith("."))) continue;
      const filho = posix(path.join(rel, e.name));
      if (PREFIXOS_EXCLUIDOS.some((p) => `${filho}/`.startsWith(p))) continue;
      if (e.isDirectory()) { visitar(filho); continue; }
      if (
        e.isFile() && EXTENSOES.has(path.extname(e.name).toLowerCase())
        && !e.name.endsWith(".log.md") && !/^benchmark-.*\.js$/i.test(e.name)
      ) achados.add(filho);
    }
  }
  for (const d of diretorios) visitar(d);
  return [...achados].sort();
}

function coletarChunks(arquivos) {
  const chunks = [];
  for (const rel of arquivos) {
    let texto;
    try { texto = fs.readFileSync(path.join(RAIZ, rel), "utf8"); } catch { continue; }
    for (const c of piloto.criarChunks(rel, texto)) chunks.push(c);
  }
  return chunks;
}

// Copia EXATA de `deduplicarChunks`/`indicesPropriedade` de `outbox/codigo/indexar-corpus.js`.
function indicesPropriedade(ownership) {
  const porLegado = new Map();
  const porDestino = new Map();
  for (const registro of ownership.records) {
    if (registro.origem_legada && registro.destino) {
      porLegado.set(registro.origem_legada.replace(/`/g, ""), registro);
      porDestino.set(registro.destino.replace(/`/g, ""), registro);
    }
  }
  return { porLegado, porDestino };
}

function deduplicarChunks(chunks, indices) {
  const grupos = new Map();
  for (const chunk of chunks) {
    const hash = sha256(chunk.texto);
    if (!grupos.has(hash)) grupos.set(hash, []);
    grupos.get(hash).push(chunk);
  }
  const mantidos = [];
  const porFase = [];
  let removidosGenericos = 0;
  let gruposComDuplicata = 0;
  for (const [hash, grupo] of grupos) {
    if (grupo.length === 1) { mantidos.push(grupo[0]); continue; }
    gruposComDuplicata += 1;
    const porArquivo = new Map(grupo.map((chunk) => [chunk.arquivo, chunk]));
    const descartados = new Set();
    for (const [arquivo, chunk] of porArquivo) {
      if (descartados.has(chunk)) continue;
      const registro = indices.porLegado.get(arquivo);
      if (!registro) continue;
      const par = porArquivo.get(registro.destino);
      if (!par || descartados.has(par)) continue;
      const ladoAutoritativo = registro.origem_atual === "research" ? par : chunk;
      const perdedor = ladoAutoritativo === chunk ? par : chunk;
      descartados.add(perdedor);
      porFase.push({
        entidade: registro.entidade, fase: registro.fase, sha256_texto: hash,
        mantido: ladoAutoritativo.arquivo, removido: perdedor.arquivo,
      });
    }
    const restantes = grupo.filter((chunk) => !descartados.has(chunk));
    mantidos.push(restantes[0]);
    removidosGenericos += restantes.length - 1;
  }
  return {
    chunks: mantidos, chunksAntes: chunks.length, chunksDepois: mantidos.length,
    gruposComDuplicata, porFase, removidosPorFase: porFase.length, removidosGenericos,
  };
}

function main() {
  const arquivosSemLinhagens = listarArquivosDe(DIRETORIOS_SEM_LINHAGENS, true);
  const arquivosLinhagens = listarArquivosDe(["research/linhagens"], false);

  const chunksSemLinhagens = coletarChunks(arquivosSemLinhagens);
  const chunksLinhagensBrutos = coletarChunks(arquivosLinhagens);
  const chunksIngenuo = chunksSemLinhagens.length + chunksLinhagensBrutos.length;

  const ownership = validateOwnership(parseOwnershipFile(path.join(RAIZ, "research/migracao/propriedade.md")), RAIZ);
  const indices = indicesPropriedade(ownership);
  const todosChunksBrutos = [...chunksSemLinhagens, ...chunksLinhagensBrutos];
  const dedup = deduplicarChunks(todosChunksBrutos, indices);

  const reducao = 1 - dedup.chunksDepois / chunksIngenuo;
  const violacoesMigrada = dedup.porFase.filter(
    (d) => d.fase === "migrada" && d.mantido.startsWith("fontes-legadas/"),
  );
  const entidadesMigradas = ownership.records.filter((r) => r.fase === "migrada").length;

  // ANOMALIA A NAO SILENCIAR (papel secao 7): o dedup e GLOBAL, entao parte da reducao pode
  // vir de duplicata PRE-EXISTENTE no corpus sem linhagens (nada a ver com esta tarefa), nao
  // so da duplicata linhagens<->fontes-legadas que a tarefa foi aberta para consertar.
  // Particiona os grupos com duplicata em tres classes para que o numero nao misture as duas
  // causas em silencio.
  const gruposPorHash = new Map();
  for (const c of todosChunksBrutos) {
    const h = sha256(c.texto);
    if (!gruposPorHash.has(h)) gruposPorHash.set(h, []);
    gruposPorHash.get(h).push(c);
  }
  let removidosSoLinhagens = 0; // grupo tem >=1 chunk de linhagens
  let removidosSemLinhagens = 0; // grupo NAO toca linhagens: duplicata pre-existente
  for (const grupo of gruposPorHash.values()) {
    if (grupo.length <= 1) continue;
    const tocaLinhagens = grupo.some((c) => c.arquivo.startsWith("research/linhagens/"));
    if (tocaLinhagens) removidosSoLinhagens += grupo.length - 1;
    else removidosSemLinhagens += grupo.length - 1;
  }
  const reducaoAtribuivelALinhagens = 1 - (chunksIngenuo - removidosSoLinhagens) / chunksIngenuo;

  console.log(JSON.stringify({
    gerado_por: "research/tarefas/T-155/outbox/codigo/medir-dedup-t155.js",
    gerado_em: new Date().toISOString(),
    git_head: gitSha(),
    corpus_e_vivo: "o repositorio muda entre corridas; este numero vale para o git_head acima.",
    universo: {
      arquivos_corpus_sem_linhagens: arquivosSemLinhagens.length,
      arquivos_linhagens: arquivosLinhagens.length,
    },
    criterio_de_morte_1_reducao_de_chunks: {
      chunks_corpus_sem_linhagens: chunksSemLinhagens.length,
      chunks_linhagens_brutos: chunksLinhagensBrutos.length,
      chunks_ingenuo_a_mais_linhagens_sem_dedup: chunksIngenuo,
      chunks_apos_dedup: dedup.chunksDepois,
      reducao_fracao: reducao,
      reducao_pct: +(100 * reducao).toFixed(1),
      limiar_exigido_pct: 30,
      passou: reducao >= 0.3,
      decomposicao_da_reducao: {
        removidos_em_grupos_que_tocam_linhagens: removidosSoLinhagens,
        removidos_em_grupos_sem_nenhum_chunk_de_linhagens: removidosSemLinhagens,
        aviso: removidosSemLinhagens > 0
          ? `${removidosSemLinhagens} remocoes vem de duplicata PRE-EXISTENTE no corpus atual `
            + "(nada a ver com research/linhagens); o dedup e global, entao a reducao medida "
            + "mistura o conserto desta tarefa com uma limpeza incidental do corpus ja indexado."
          : "nenhuma remocao veio de grupo sem chunk de linhagens; toda a reducao e atribuivel a esta tarefa.",
        reducao_pct_atribuivel_so_a_linhagens: +(100 * reducaoAtribuivelALinhagens).toFixed(1),
        passaria_so_com_a_parte_atribuivel_a_linhagens: reducaoAtribuivelALinhagens >= 0.3,
      },
    },
    criterio_de_morte_2_nenhuma_migrada_aponta_para_legado: {
      entidades_em_fase_migrada_hoje: entidadesMigradas,
      decisoes_de_dedup_envolvendo_par_propriedade: dedup.porFase.length,
      violacoes: violacoesMigrada,
      passou: violacoesMigrada.length === 0,
      observacao: entidadesMigradas === 0
        ? "zero entidades estao em fase 'migrada' neste git_head (261 preparada, 374 validada); "
          + "o criterio passa por vacuidade — nao ha caso real para exercitar a regra ainda. "
          + "Ver resultado.md, secao de limitacoes."
        : `${entidadesMigradas} entidades em fase migrada exercitaram a regra nesta corrida.`,
    },
    decisoes_por_fase_amostra: dedup.porFase.slice(0, 20),
    total_decisoes_por_fase: dedup.porFase.length,
    removidos_genericos: dedup.removidosGenericos,
    grupos_com_duplicata: dedup.gruposComDuplicata,
  }, null, 2));
}

if (require.main === module) main();

module.exports = {
  listarArquivosDe, coletarChunks, indicesPropriedade, deduplicarChunks,
  EXTENSOES, DIRETORIOS_SEM_LINHAGENS, ARQUIVOS_RAIZ,
};
