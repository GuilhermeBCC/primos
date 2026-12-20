#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-155.instrumentar-sobrevivente
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-06
// atualizado_em: 2026-10-06
"use strict";

// INSTRUMENTACAO DE RC-T-155 / OP-738 (reentrega de T-155).
//
// Pergunta medida: para cada decisao de fase registrada por `deduplicarChunks` em
// `porFase` (o que vira `meta.dedup.decisoes_por_fase` no indice), o arquivo declarado como
// `mantido` e o sobrevivente REAL do grupo em `chunks`?
//
// Caixa-preta de proposito: os sobreviventes reais de cada grupo sao lidos da SAIDA (`chunks`,
// agrupada por sha256 do texto), nao de variavel interna da funcao. Assim a mesma medicao
// serve para a versao com defeito (um sobrevivente por grupo) e para a corrigida (um ou mais:
// os lados autoritativos decididos). Uma decisao diverge quando o seu `mantido` nao esta
// entre os sobreviventes reais do grupo.
//
// As DUAS copias da funcao (`indexar-corpus.js` e `medir-dedup-t155.js`, ambas em
// `outbox/codigo/`) sao medidas separadamente: a declaracao e extraida pelo extrator
// canonico `research/ferramentas/extrair-declaracao-js.js` e compilada com `sha256` no escopo.
// Isso evita depender do `RAIZ` por `__dirname` de `indexar-corpus.js`, que quebra fora de
// `research/ferramentas/`.
//
// NAO TOCA A REDE. Le o corpus vivo (mesmas regras de `medir-dedup-t155.js`) e
// `research/migracao/propriedade.md` vivo.
//
// USO
//   node instrumentar-sobrevivente-t155.js [rotulo] [copia1.js copia2.js ...]
//   (sem copias: as duas de outbox/codigo/)

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { execFileSync } = require("node:child_process");

const RAIZ = path.resolve(__dirname, "../../../../..");
const AQUI = __dirname;
const { extrairDeclaracaoJs } = require(path.join(RAIZ, "research/ferramentas/extrair-declaracao-js.js"));
const { parseOwnershipFile, validateOwnership } = require(path.join(RAIZ, "research/ferramentas/propriedade.js"));
const medir = require(path.join(AQUI, "medir-dedup-t155.js"));

function sha256(v) { return crypto.createHash("sha256").update(v).digest("hex"); }
function sha256Arquivo(p) { return sha256(fs.readFileSync(p)); }
function gitSha() {
  try { return execFileSync("git", ["-C", RAIZ, "rev-parse", "HEAD"], { encoding: "utf8" }).trim(); }
  catch { return null; }
}

function compilarDedup(arquivo) {
  const fonte = fs.readFileSync(arquivo, "utf8");
  const declaracao = extrairDeclaracaoJs(fonte, "deduplicarChunks");
  if (!declaracao) throw new Error(`deduplicarChunks nao encontrada em ${arquivo}`);
  // eslint-disable-next-line no-new-func
  const fn = new Function("sha256", `${declaracao}\nreturn deduplicarChunks;`)(sha256);
  return { fn, declaracao, declaracao_sha256: sha256(declaracao) };
}

// Mede uma saida de deduplicarChunks contra a pergunta de OP-738.
function medirDivergencias(chunksBrutos, dedup) {
  const membrosPorHash = new Map();
  for (const c of chunksBrutos) {
    const h = sha256(c.texto);
    membrosPorHash.set(h, (membrosPorHash.get(h) || 0) + 1);
  }
  const sobrevivente = new Map(); // hash -> Set de arquivos sobreviventes
  let gruposComMaisDeUmSobrevivente = 0;
  for (const c of dedup.chunks) {
    const h = sha256(c.texto);
    if (!sobrevivente.has(h)) sobrevivente.set(h, new Set());
    const s = sobrevivente.get(h);
    if (s.size === 1) gruposComMaisDeUmSobrevivente += 1;
    s.add(c.arquivo);
  }
  const lista = (h) => [...sobrevivente.get(h)];
  const decisoesPorHash = new Map();
  for (const d of dedup.porFase) {
    if (!decisoesPorHash.has(d.sha256_texto)) decisoesPorHash.set(d.sha256_texto, []);
    decisoesPorHash.get(d.sha256_texto).push(d);
  }
  const divergentes = dedup.porFase.filter((d) => !sobrevivente.get(d.sha256_texto).has(d.mantido));
  // Defeito proprio de RC-T-155: grupo com decisao de fase cujo sobrevivente real nao e
  // NENHUM dos lados autoritativos decididos (um terceiro arquivo alheio a propriedade.md).
  const mantidosPorHash = new Map();
  for (const d of dedup.porFase) {
    if (!mantidosPorHash.has(d.sha256_texto)) mantidosPorHash.set(d.sha256_texto, new Set());
    mantidosPorHash.get(d.sha256_texto).add(d.mantido);
  }
  let gruposComSobreviventeAlheio = 0;
  for (const [h, ms] of mantidosPorHash) {
    if (![...sobrevivente.get(h)].some((a) => ms.has(a))) gruposComSobreviventeAlheio += 1;
  }
  // Campo `sobrevivente` gravado pela versao corrigida: confere se ele diz a verdade.
  const comCampo = dedup.porFase.filter((d) => Object.prototype.hasOwnProperty.call(d, "sobrevivente"));
  const campoMentindo = comCampo.filter((d) => !sobrevivente.get(d.sha256_texto).has(d.sobrevivente)).length;
  const removidoSobrevivendo = dedup.porFase.filter((d) => sobrevivente.get(d.sha256_texto).has(d.removido)).length;
  const gruposDivergentes = new Set(divergentes.map((d) => d.sha256_texto));
  let gruposComDecisaoERestantesMaiorQue1 = 0;
  let gruposComMaisDeUmMantidoDistinto = 0;
  let maxMantidosDistintos = 0;
  let somaMantidosDistintosMenos1 = 0;
  const exemplosConflito = [];
  for (const [h, ds] of decisoesPorHash) {
    if (membrosPorHash.get(h) - ds.length > 1) gruposComDecisaoERestantesMaiorQue1 += 1;
    const mantidosDistintos = new Set(ds.map((d) => d.mantido));
    maxMantidosDistintos = Math.max(maxMantidosDistintos, mantidosDistintos.size);
    somaMantidosDistintosMenos1 += mantidosDistintos.size - 1;
    if (mantidosDistintos.size > 1) {
      gruposComMaisDeUmMantidoDistinto += 1;
      if (exemplosConflito.length < 5) {
        exemplosConflito.push({ sha256_texto: h, mantidos: [...mantidosDistintos], sobreviventes: lista(h) });
      }
    }
  }
  const removidos = new Set(dedup.porFase.map((d) => `${d.sha256_texto}|${d.removido}`));
  const mantidoTambemRemovido = dedup.porFase.filter((d) => removidos.has(`${d.sha256_texto}|${d.mantido}`)).length;
  return {
    chunks_antes: dedup.chunksAntes,
    chunks_depois: dedup.chunksDepois,
    grupos_com_duplicata: dedup.gruposComDuplicata,
    decisoes_de_fase: dedup.porFase.length,
    grupos_com_decisao_de_fase: decisoesPorHash.size,
    grupos_com_decisao_e_mais_de_um_restante: gruposComDecisaoERestantesMaiorQue1,
    grupos_com_mantido_divergente_do_sobrevivente: gruposDivergentes.size,
    decisoes_com_mantido_divergente_do_sobrevivente: divergentes.length,
    grupos_com_decisoes_de_mantidos_distintos: gruposComMaisDeUmMantidoDistinto,
    max_mantidos_distintos_num_grupo: maxMantidosDistintos,
    soma_sobre_grupos_de_mantidos_distintos_menos_1: somaMantidosDistintosMenos1,
    decisoes_cujo_mantido_foi_removido_por_outra_decisao: mantidoTambemRemovido,
    decisoes_cujo_removido_sobreviveu: removidoSobrevivendo,
    grupos_com_decisao_cujo_sobrevivente_nao_e_nenhum_lado_autoritativo: gruposComSobreviventeAlheio,
    decisoes_com_campo_sobrevivente: comCampo.length,
    decisoes_cujo_campo_sobrevivente_nao_sobreviveu: campoMentindo,
    reducao_de_chunks_fracao: 1 - dedup.chunksDepois / dedup.chunksAntes,
    grupos_com_mais_de_um_sobrevivente: gruposComMaisDeUmSobrevivente,
    exemplos_conflito_entre_decisoes: exemplosConflito,
    exemplos_divergencia: divergentes.slice(0, 5).map((d) => ({ ...d, sobreviventes_reais: lista(d.sha256_texto) })),
    sobrevivente,
  };
}

// Contrafactual para o ramo `origem_atual === "research"`: zero entidades estao em fase
// `migrada` no ledger vivo, entao o criterio 2 so e exercitado se fingirmos a migracao.
// Aqui TODA entidade com par (origem_legada, destino) passa a `migrada`/`research`, e se
// conta, para cada grupo em que o destino de alguma delas aparece, se o sobrevivente esta
// em `fontes-legadas/`. Nao muda propriedade.md; e uma copia em memoria dos indices.
function contrafactualTudoMigrado(indices) {
  const porLegado = new Map();
  const porDestino = new Map();
  for (const [k, r] of indices.porLegado) {
    const r2 = { ...r, fase: "migrada", origem_atual: "research" };
    porLegado.set(k, r2);
    porDestino.set(r2.destino.replace(/`/g, ""), r2);
  }
  return { porLegado, porDestino };
}

function medirContrafactual(chunksBrutos, dedup) {
  const r = medirDivergencias(chunksBrutos, dedup);
  const violacoes = dedup.porFase.filter((d) => [...r.sobrevivente.get(d.sha256_texto)].some((a) => a.startsWith("fontes-legadas/")));
  const gruposViolando = new Set(violacoes.map((d) => d.sha256_texto));
  return {
    decisoes_de_fase: dedup.porFase.length,
    decisoes_cujo_mantido_declarado_e_fontes_legadas: dedup.porFase.filter((d) => d.mantido.startsWith("fontes-legadas/")).length,
    decisoes_com_algum_sobrevivente_do_grupo_em_fontes_legadas: violacoes.length,
    grupos_com_algum_sobrevivente_em_fontes_legadas: gruposViolando.size,
    decisoes_com_mantido_divergente_do_sobrevivente: r.decisoes_com_mantido_divergente_do_sobrevivente,
    decisoes_cujo_removido_sobreviveu: r.decisoes_cujo_removido_sobreviveu,
    exemplos: violacoes.slice(0, 5).map((d) => ({ ...d, sobreviventes_reais: [...r.sobrevivente.get(d.sha256_texto)] })),
  };
}

// GROUND TRUTH (papel secao 3): tres grupos sinteticos com resposta conhecida, rodados contra
// cada copia ANTES do corpus real. Aparece na saida; falhar nao aborta, porque a versao com
// defeito TEM de falhar o caso 1 — e isso que a reproducao do parecer exige.
//   caso 1 (RC-T-155): texto T em a/alheio.md, fontes-legadas/x.md (legado de E1, fase
//          validada, origem_atual obsidian) e research/linhagens/x.md (destino de E1).
//          Esperado: sobrevive fontes-legadas/x.md.
//   caso 2 (criterio 2): mesmo trio, E1 em fase migrada (origem_atual research).
//          Esperado: sobrevive research/linhagens/x.md.
//   caso 3 (conflito): texto U e par de E2 (validada) e de E3 (migrada), mais um alheio.
//          Esperado na variante adotada: sobrevive o lado research de E3, e a decisao de E2
//          declara mantido != sobrevivente.
function autoteste(fn) {
  const reg = (entidade, fase, origem_atual, legado, destino) => ({ entidade, fase, origem_atual, origem_legada: legado, destino });
  const idx = (registros) => ({ porLegado: new Map(registros.map((r) => [r.origem_legada, r])), porDestino: new Map(registros.map((r) => [r.destino, r])) });
  const ch = (arquivo, texto) => ({ arquivo, texto, id: arquivo });
  const trio = (t) => [ch("a/alheio.md", t), ch("fontes-legadas/x.md", t), ch("research/linhagens/x.md", t)];
  const unico = (out, t) => out.chunks.filter((c) => c.texto === t).map((c) => c.arquivo);
  const r1 = unico(fn(trio("T"), idx([reg("E1", "validada", "obsidian", "fontes-legadas/x.md", "research/linhagens/x.md")])), "T");
  const r2 = unico(fn(trio("T"), idx([reg("E1", "migrada", "research", "fontes-legadas/x.md", "research/linhagens/x.md")])), "T");
  const c3 = [ch("a/alheio.md", "U"), ch("fontes-legadas/e2.md", "U"), ch("fontes-legadas/e3.md", "U"), ch("research/linhagens/e2.md", "U"), ch("research/linhagens/e3.md", "U")];
  const o3 = fn(c3, idx([reg("E2", "validada", "obsidian", "fontes-legadas/e2.md", "research/linhagens/e2.md"), reg("E3", "migrada", "research", "fontes-legadas/e3.md", "research/linhagens/e3.md")]));
  const r3 = unico(o3, "U");
  return {
    caso1_rc_t_155: { sobreviventes: r1, esperado: ["fontes-legadas/x.md"], passou: JSON.stringify(r1) === JSON.stringify(["fontes-legadas/x.md"]) },
    caso2_migrada: { sobreviventes: r2, esperado: ["research/linhagens/x.md"], passou: JSON.stringify(r2) === JSON.stringify(["research/linhagens/x.md"]) },
    caso3_conflito: {
      sobreviventes: r3,
      esperado_variante_adotada: ["research/linhagens/e3.md"],
      nenhum_sobrevivente_em_fontes_legadas_nem_alheio: r3.length > 0 && r3.every((a) => a.startsWith("research/")),
      decisoes: o3.porFase,
    },
  };
}

function semMapa(r) { const { sobrevivente, ...resto } = r; return resto; }

function main(argv = process.argv.slice(2)) {
  const rotulo = argv[0] || "sem-rotulo";
  const copias = argv.length > 1 ? argv.slice(1) : [path.join(AQUI, "indexar-corpus.js"), path.join(AQUI, "medir-dedup-t155.js")];

  const arquivos = [
    ...medir.listarArquivosDe(medir.DIRETORIOS_SEM_LINHAGENS, true),
    ...medir.listarArquivosDe(["research/linhagens"], false),
  ];
  const chunksBrutos = medir.coletarChunks(arquivos);
  const ownershipPath = path.join(RAIZ, "research/migracao/propriedade.md");
  const ownership = validateOwnership(parseOwnershipFile(ownershipPath), RAIZ);
  const indices = medir.indicesPropriedade(ownership);
  const fases = {};
  for (const r of ownership.records) fases[r.fase] = (fases[r.fase] || 0) + 1;

  const porCopia = {};
  for (const copia of copias) {
    const { fn, declaracao_sha256 } = compilarDedup(copia);
    const dedup = fn(chunksBrutos, indices);
    const medido = medirDivergencias(chunksBrutos, dedup);
    const real = semMapa(medido);
    const exemploDecisoes = dedup.porFase.filter((d) => d.entidade === "PSQ-PREPRINT-SCHOOF-M2").map((d) => ({ ...d, sobreviventes_reais: [...medido.sobrevivente.get(d.sha256_texto)] }));
    const violacoesMigradaReal = dedup.porFase.filter((d) => d.fase === "migrada").length;
    const contra = medirContrafactual(chunksBrutos, fn(chunksBrutos, contrafactualTudoMigrado(indices)));
    porCopia[path.relative(RAIZ, copia).split(path.sep).join("/")] = {
      arquivo_sha256_bytes_brutos: sha256Arquivo(copia),
      autoteste_sintetico: autoteste(fn),
      declaracao_deduplicarChunks_sha256: declaracao_sha256,
      ledger_real: { ...real, decisoes_envolvendo_entidade_migrada: violacoesMigradaReal, exemplo_RC_T_155: exemploDecisoes },
      contrafactual_todas_as_entidades_com_par_migradas: contra,
    };
  }
  const declaracoes = Object.values(porCopia).map((c) => c.declaracao_deduplicarChunks_sha256);

  const exemplo = "PSQ-PREPRINT-SCHOOF-M2";
  const saida = {
    gerado_por: "research/tarefas/T-155/outbox/codigo/instrumentar-sobrevivente-t155.js",
    rotulo,
    gerado_em: new Date().toISOString(),
    git_head: gitSha(),
    corpus_e_vivo: "o repositorio muda entre corridas; os numeros valem para o git_head e o instante acima.",
    propriedade_md_sha256: sha256Arquivo(ownershipPath),
    entidades_por_fase: fases,
    arquivos_lidos: arquivos.length,
    chunks_brutos: chunksBrutos.length,
    copias_com_declaracao_byte_identica: new Set(declaracoes).size === 1,
    por_copia: porCopia,
    exemplo_RC_T_155: exemplo,
  };
  process.stdout.write(`${JSON.stringify(saida, null, 2)}\n`);
  return saida;
}

module.exports = { autoteste, compilarDedup, medirDivergencias, contrafactualTudoMigrado, medirContrafactual, main };

if (require.main === module) main();
