#!/usr/bin/env node
"use strict";
// T-169 — mede `f19` (V0, `fracaoInadmissivel` de `medirBlocosDesloc`) nos cinco degraus de
// `ESCADA`, para os QUATRO conjuntos de seeds disjuntos (D1, D2, I3, I4) definidos em
// COD-T-124 (`CONJUNTOS`), e decide o criterio de morte pre-registrado em `tarefa.md`.
//
// Entrada UNICA: a copia congelada de `medir-p25.js` (COD-T-124) dentro deste bundle, mais o
// `cadeia_congelada.csv` de T-114, tambem congelado aqui. Nao le o repositorio vivo, nao usa
// rede, escreve so em stdout.
//
// Por que este arquivo nao chama `COD_T124.carregarCadeiaCongelada()` diretamente: aquela
// funcao resolve o caminho do CSV por `path.resolve(__dirname, "..", "..", "bundle", ...)`
// tomando `__dirname` do PROPRIO arquivo `medir-p25.js` — que, dentro deste bundle, mora em
// `bundle/arquivos/research/tarefas/T-124/outbox/codigo/`, dois niveis acima do qual nao existe
// `bundle/` (so a `outbox/` de T-124 foi congelada aqui; ver `manifesto.md` — Exclusoes). Chamar
// aquela funcao produziria ENOENT, nao por o arquivo ter mudado, mas porque o caminho relativo
// so faz sentido na arvore original do repositorio. A saida: ESTE script carrega o CSV pelo seu
// PROPRIO `__dirname` (correto para a arvore deste bundle) e entrega o array `cadeias` pronto
// para as funcoes PURAS de `medir-p25.js` (que so recebem `cadeias`/`grade` como parametro e
// nunca tocam `fs` por conta propria): `saidaNaoPerturbada`, `medirGrade`, `medirBlocosDesloc`,
// `fracao`, `perturbar`, `calcularQ`, `ordenar`, `mulberry32`, `extremos`, `sdPop`. Nenhuma
// linha de calculo e reimplementada; so o carregamento do CSV, que e osmesmos seis passos de
// `carregarCadeiaCongelada` (ler, hashear, split por linha e por virgula).

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const BUNDLE = path.resolve(__dirname, "..", "..", "bundle");
const COD_T124_PATH = path.join(BUNDLE, "arquivos", "research", "tarefas", "T-124", "outbox", "codigo", "medir-p25.js");
const CADEIA_CSV = path.join(BUNDLE, "arquivos", "research", "tarefas", "T-114", "outbox", "tabelas", "cadeia_congelada.csv");

const SHA_COD_T124 = "b646f2f14a5a80f5a4046e1f5a99107a0868cc341d37046aa209b0a8fe87f347"; // manifesto.md, COD-T-124
const SHA_CADEIA = "af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919"; // manifesto.md, T-114.outbox.cadeia-congelada

const PROFUNDIDADE_RES_T121_SEC31 = 0.0075; // RES-T-121 sec. 3.1: 0,2025 - 0,1950

function sha256(buf) {
  return crypto.createHash("sha256").update(buf).digest("hex");
}

function carregarCadeiaCongeladaLocal() {
  const corpo = fs.readFileSync(CADEIA_CSV, "utf8");
  const sha = sha256(corpo);
  if (sha !== SHA_CADEIA) throw new Error(`sha256 da cadeia diverge: obtido ${sha}, esperado ${SHA_CADEIA}`);
  const porId = new Map();
  for (const l of corpo.trim().split("\n")) {
    const [id, at, destino] = l.split(",");
    if (!porId.has(id)) porId.set(id, { id, eventos: [] });
    porId.get(id).eventos.push({ at: Date.parse(at), destino: destino || null });
  }
  return { cadeias: [...porId.values()], sha, bytes: Buffer.byteLength(corpo), linhas: corpo.trim().split("\n").length };
}

/* ------------------------------- interface ------------------------------- */
// Para quem quiser reproduzir ou estender esta medicao a outra estatistica de `quatro()`
// (fneg, m25, med25 — ver Instrucoes sec. 11 desta entrega): o carregador de CSV proprio (que
// contorna o path.resolve de COD-T-124, ver o comentario no topo deste arquivo) e as duas
// constantes de proveniencia. `main()` fica sob a guarda: importar este arquivo NAO dispara a
// medicao nem escreve em stdout.
module.exports = {
  carregarCadeiaCongeladaLocal, sha256,
  COD_T124_PATH, CADEIA_CSV, SHA_COD_T124, SHA_CADEIA, PROFUNDIDADE_RES_T121_SEC31,
  main,
};

function main() {
  const out = [];
  out.push("# T-169 — saida bruta de medir-f19-quatro-conjuntos.js");
  out.push("");
  out.push(`node ${process.version} | plataforma ${process.platform} ${process.arch}`);
  out.push("");

  // ---------- proveniencia do instrumento reaproveitado ----------
  const codBuf = fs.readFileSync(COD_T124_PATH, "utf8");
  const codSha = sha256(codBuf);
  out.push("## 0. PROVENIENCIA — o instrumento reaproveitado e o mesmo byte a byte do bundle");
  out.push("");
  out.push(`COD-T-124 (medir-p25.js): ${Buffer.byteLength(codBuf)} B, sha256 ${codSha} (esperado ${SHA_COD_T124}: ${codSha === SHA_COD_T124 ? "CONFERE" : "DIVERGE"})`);
  const provOk = codSha === SHA_COD_T124;
  if (!provOk) { out.push(""); out.push("PARADA: instrumento nao confere. Nenhuma medicao abaixo e valida."); console.log(out.join("\n")); process.exitCode = 1; return; }

  // require SOMENTE depois de conferir o hash acima — as funcoes puras vem de dentro do arquivo
  // ja conferido, nao de uma copia hipotetica
  const mod = require(COD_T124_PATH);

  const { cadeias, sha: shaCadeia, bytes, linhas } = carregarCadeiaCongeladaLocal();
  out.push(`cadeia congelada: ${linhas} linhas, ${bytes} B, ${cadeias.length} tarefas, sha256 ${shaCadeia} (CONFERE)`);
  out.push("");

  // ---------- ground truth: reproduzir F19_D1 e F19_D2 antes de confiar em I3/I4 ----------
  const { medidas } = mod.saidaNaoPerturbada(cadeias);
  const S19 = medidas.get("S19");
  if (!S19) throw new Error("S19 ausente de saidaNaoPerturbada(cadeias) — grade nao encontrada");

  out.push("## 1. GROUND TRUTH — reproduz F19_D1 e F19_D2 (MED-T-121 sec. 6 e 9, ja confirmado em COD-T-124 sec. 4)");
  out.push("");
  out.push("| k | A (h) | f19 D1 obtida | publicada (F19_D1) | f19 D2 obtida | publicada (F19_D2) | bate |");
  out.push("|--:|--:|--:|--:|--:|--:|:-:|");
  let gtOk = true;
  const hA = (A) => (Math.round(A * 1000) / 1000).toString();
  for (let k = 0; k < mod.ESCADA.length; k += 1) {
    const A = mod.ESCADA[k];
    const d1 = mod.medirBlocosDesloc(S19, A, "M1", 0).fracaoInadmissivel.toFixed(4);
    const d2 = mod.medirBlocosDesloc(S19, A, "M1", mod.DESLOC_CSEED ?? 4000).fracaoInadmissivel.toFixed(4);
    const bate = d1 === mod.F19_D1[k] && d2 === mod.F19_D2[k];
    if (!bate) gtOk = false;
    out.push(`| ${k} | ${hA(A)} | ${d1} | ${mod.F19_D1[k]} | ${d2} | ${mod.F19_D2[k]} | ${bate ? "SIM" : "NAO"} |`);
  }
  out.push("");
  out.push(`ground truth: ${gtOk ? "CONFERE — instrumento reproduz o publicado, prossigo" : "DIVERGE — PARADA, nao prossigo"}`);
  out.push("");
  if (!gtOk) { console.log(out.join("\n")); process.exitCode = 1; return; }

  // ---------- a medicao: f19 nos QUATRO conjuntos x cinco degraus ----------
  const CONJUNTOS = mod.CONJUNTOS;
  const f19PorConjunto = new Map();
  for (const c of CONJUNTOS) {
    const serie = mod.ESCADA.map((A) => mod.medirBlocosDesloc(S19, A, "M1", c.desloc).fracaoInadmissivel);
    f19PorConjunto.set(c.nome, serie);
  }

  out.push("## 2. `f19` NOS QUATRO CONJUNTOS, CINCO DEGRAUS (a medicao desta tarefa)");
  out.push("");
  out.push("| k | A (h) | D1 | D2 | I3 | I4 |");
  out.push("|--:|--:|--:|--:|--:|--:|");
  for (let k = 0; k < mod.ESCADA.length; k += 1) {
    const A = mod.ESCADA[k];
    const linha = CONJUNTOS.map((c) => f19PorConjunto.get(c.nome)[k].toFixed(4));
    out.push(`| ${k} | ${hA(A)} | ${linha.join(" | ")} |`);
  }
  out.push("");

  // ---------- argmin por conjunto ----------
  out.push("## 3. ARGMIN DE `f19` POR CONJUNTO (Q1, regra de leitura: empate resolvido pelo menor k)");
  out.push("");
  const extremosPorConjunto = new Map();
  out.push("| conjunto | desloc | argmin k | A(h) no argmin | f19 no argmin | empatados no min | interior (k em 1..3)? |");
  out.push("|---|--:|--:|--:|--:|--:|:-:|");
  for (const c of CONJUNTOS) {
    const serie = f19PorConjunto.get(c.nome);
    const e = mod.extremos(serie);
    extremosPorConjunto.set(c.nome, e);
    out.push(`| ${c.nome} | ${c.desloc} | ${e.iMin} | ${hA(mod.ESCADA[e.iMin])} | ${serie[e.iMin].toFixed(4)} | ${e.empMin} | ${e.interiorMin ? "SIM" : "NAO"} |`);
  }
  out.push("");

  const argmins = CONJUNTOS.map((c) => extremosPorConjunto.get(c.nome).iMin);
  const contagem = new Map();
  for (const k of argmins) contagem.set(k, (contagem.get(k) || 0) + 1);
  const moda = [...contagem.entries()].sort((a, b) => b[1] - a[1])[0];
  const divergentesDaModa = argmins.filter((k) => k !== moda[0]).length;
  out.push(`argmins (D1,D2,I3,I4) = [${argmins.join(", ")}] | valores distintos: ${contagem.size} | moda: k=${moda[0]} (${moda[1]}/4) | conjuntos fora da moda: ${divergentesDaModa}`);
  out.push("");
  const condicaoA_dispara = divergentesDaModa >= 2 || contagem.size >= 3; // 2+ dos 4 em k diferente do majoritario
  out.push(`**Condicao A (do criterio de morte)** — "argmin cai em k diferente em dois ou mais dos quatro": ${condicaoA_dispara ? "DISPARA" : "NAO DISPARA"} (${divergentesDaModa} conjunto(s) fora da moda, ${contagem.size} valor(es) distinto(s) de k entre os 4)`);
  out.push("");

  // ---------- dispersao entre os quatro conjuntos, por degrau ----------
  out.push("## 4. DISPERSAO ENTRE OS QUATRO CONJUNTOS, POR DEGRAU (`sd` populacional e amplitude max-min)");
  out.push("");
  out.push("| k | A (h) | D1 | D2 | I3 | I4 | \\|D1-D2\\| | sd entre os 4 | amplitude max-min |");
  out.push("|--:|--:|--:|--:|--:|--:|--:|--:|--:|");
  let kMaiorSd = -1; let maiorSd = -Infinity;
  const sdPorK = [];
  for (let k = 0; k < mod.ESCADA.length; k += 1) {
    const vals = CONJUNTOS.map((c) => f19PorConjunto.get(c.nome)[k]);
    const sd = mod.sdPop(vals);
    const amp = Math.max(...vals) - Math.min(...vals);
    const d1d2 = Math.abs(vals[0] - vals[1]);
    sdPorK.push(sd);
    if (sd > maiorSd) { maiorSd = sd; kMaiorSd = k; }
    out.push(`| ${k} | ${hA(mod.ESCADA[k])} | ${vals.map((v) => v.toFixed(4)).join(" | ")} | ${d1d2.toFixed(4)} | ${sd.toFixed(4)} | ${amp.toFixed(4)} |`);
  }
  out.push("");
  out.push(`degrau de maior desvio: k=${kMaiorSd} (A=${hA(mod.ESCADA[kMaiorSd])} h), sd=${maiorSd.toFixed(4)}`);
  out.push(`profundidade de referencia (RES-T-121 sec. 3.1): ${PROFUNDIDADE_RES_T121_SEC31}`);
  const condicaoB_dispara = maiorSd > PROFUNDIDADE_RES_T121_SEC31;
  out.push(`**Condicao B (do criterio de morte)** — "sd no degrau de maior desvio > profundidade 0,0075": ${condicaoB_dispara ? "DISPARA" : "NAO DISPARA"} (sd=${maiorSd.toFixed(4)} ${condicaoB_dispara ? ">" : "<="} 0,0075)`);
  out.push("");

  // ---------- veredito ----------
  out.push("## 5. VEREDITO DO CRITERIO DE MORTE (tarefa.md)");
  out.push("");
  const disparou = condicaoA_dispara || condicaoB_dispara;
  out.push(`Condicao A: ${condicaoA_dispara ? "DISPAROU" : "nao disparou"}. Condicao B: ${condicaoB_dispara ? "DISPAROU" : "nao disparou"}.`);
  out.push(`**O criterio de morte ${disparou ? "DISPAROU" : "NAO disparou"}.**`);
  out.push("");
  out.push(`estado de execucao proposto: ${disparou ? "falhou (por criterio de morte — cabe ao revisor-critico praticar a transicao terminal, conforme instrucoes.md)" : "passou (o argmin sobrevive ao dobro dos conjuntos, dentro da regra pre-registrada)"}`);
  out.push("");

  console.log(out.join("\n"));
}

if (require.main === module) main();
