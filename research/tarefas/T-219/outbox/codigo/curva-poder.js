#!/usr/bin/env node
"use strict";
// research-meta:
//   id: COD-T-219
//   tipo_documento: operacao.codigo
//   autoria: Guilherme Farias Lima
//   gerado_por: agente-cientifico (agente-1)
//   tarefa_id: T-219
//
// T-219 — curva de poder da regra dos dois conjuntos sobre `fneg2`, injetando um mergulho de
// amplitude conhecida. Desenho, criterio de morte e predicao: `bundle/instrucoes.md` sec. 2-6,
// escritos ANTES desta execucao.
//
// Entrada UNICA: a copia congelada de `medir-p25.js` (COD-T-124) e `cadeia_congelada.csv`
// (T-114), ambas neste bundle, conferidas por sha256 antes de uso. Nenhuma linha de calculo de
// `fneg2` nem da regra de extremo e reimplementada: `rodarEscada`, `saidaNaoPerturbada` e
// `extremos` vem do instrumento. So o carregamento do CSV e local, porque o carregador de
// `medir-p25.js` resolve o caminho do CSV relativo a arvore original de T-124 (o mesmo contorno
// que RES-T-169 usou e explicou). Nao le o repositorio vivo, nao usa rede, escreve so em stdout.
//
// Uso (cwd research/tarefas/T-219):  node outbox/codigo/curva-poder.js > outbox/tabelas/curva-poder.txt

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const BUNDLE = path.resolve(__dirname, "..", "..", "bundle");
const COD_T124_PATH = path.join(BUNDLE, "arquivos", "research", "tarefas", "T-124", "outbox", "codigo", "medir-p25.js");
const CADEIA_CSV = path.join(BUNDLE, "arquivos", "research", "tarefas", "T-114", "outbox", "tabelas", "cadeia_congelada.csv");
const SHA_COD_T124 = "b646f2f14a5a80f5a4046e1f5a99107a0868cc341d37046aa209b0a8fe87f347";
const SHA_CADEIA = "af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919";

// ground truth: contagens inteiras de fneg2 publicadas em MED-T-124 sec. 9 (denominador 4000)
const CONTAGENS_PUB = {
  D1: [538, 1085, 1557, 1896, 2112],
  D2: [536, 1040, 1535, 1864, 2110],
  I3: [555, 1140, 1597, 1944, 2192],
  I4: [542, 1112, 1553, 1882, 2122],
};
const D_PUB = "0.0112";
const KD_PUB = 1;

// desenho pre-registrado (instrucoes.md sec. 3)
const R = 100;
const DESLOC_BASE = 16000;
const PASSO_PAR = 8000;
const GRADE_DIV = 400;            // a = i / 400  => passo 0,0025
const GRADE_MAX_I = 480;          // a ate 1,2000 => 481 valores
const K_INJ = [1, 2, 3];
const FRAC_F19 = { D1: 0.0365, D2: 0.0427 }; // RES-T-124 sec. 9-bis.0
const LIMIAR_MORTE = FRAC_F19.D1;

const sha256 = (s) => crypto.createHash("sha256").update(s).digest("hex");

function carregarCadeiaLocal() {
  const corpo = fs.readFileSync(CADEIA_CSV, "utf8");
  const sha = sha256(corpo);
  if (sha !== SHA_CADEIA) throw new Error(`sha256 da cadeia diverge: ${sha}`);
  const porId = new Map();
  for (const l of corpo.trim().split("\n")) {
    const [id, at, destino] = l.split(",");
    if (!porId.has(id)) porId.set(id, { id, eventos: [] });
    porId.get(id).eventos.push({ at: Date.parse(at), destino: destino || null });
  }
  return { cadeias: [...porId.values()], sha };
}

// curva de fneg2 (fracoes) e contagens de um conjunto de seeds
function curvaFneg2(mod, S19, desloc) {
  const esc = mod.rodarEscada(S19.instantes, S19.porW, desloc, mod.NSEEDS, false);
  return { f: esc.map((d) => d.fneg2), n: esc.map((d) => d.fneg2n), den: esc[0].den };
}

function injetar(f, k, delta) {
  const g = f.slice();
  g[k] -= delta;
  return g;
}

// leitura PRIMARIA: a regra dos dois conjuntos como implementada (extremos() de COD-T-124)
function detectaPrimaria(mod, g1, g2) {
  const a = mod.extremos(g1), b = mod.extremos(g2);
  const interior = a.interiorMin && b.interiorMin && a.iMin === b.iMin;
  return { interior, k: interior ? a.iMin : null };
}

// leitura SECUNDARIA (sensibilidade): minimo LOCAL em k nos dois conjuntos
const localMin = (g, k) => g[k] < g[k - 1] && g[k] < g[k + 1];

// menor a da grade com F >= q (null se nunca)
function aQuantil(F, q) {
  for (let i = 0; i <= GRADE_MAX_I; i += 1) if (F[i] >= q) return i / GRADE_DIV;
  return null;
}

function percentil(v, p) {
  const s = v.slice().sort((x, y) => x - y);
  const h = (s.length - 1) * p;
  const lo = Math.floor(h), hi = Math.ceil(h);
  return s[lo] + (s[hi] - s[lo]) * (h - lo);
}

const pct = (x) => (x === null ? "> 120,00 %" : `${(x * 100).toFixed(2)} %`);

function medir(mod, S19, out) {
  // ---------- ground truth ----------
  out.push("## 1. GROUND TRUTH — as 20 contagens de fneg2 (MED-T-124 sec. 9), por igualdade exata de inteiros");
  out.push("");
  out.push("| conjunto | desloc | contagens obtidas | publicadas | bate |");
  out.push("|---|--:|---|---|:-:|");
  let gtOk = true;
  const pub = {};
  for (const c of mod.CONJUNTOS) {
    const cur = curvaFneg2(mod, S19, c.desloc);
    const esp = CONTAGENS_PUB[c.nome];
    const bate = cur.den === 4000 && cur.n.every((x, i) => x === esp[i]);
    if (!bate) gtOk = false;
    pub[c.nome] = cur.f;
    out.push(`| ${c.nome} | ${c.desloc} | ${cur.n.join(" / ")} | ${esp.join(" / ")} | ${bate ? "SIM" : "NAO"} |`);
  }
  let D = -1, kD = -1;
  for (let k = 0; k < 5; k += 1) { const d = Math.abs(pub.D1[k] - pub.D2[k]); if (d > D) { D = d; kD = k; } }
  const dOk = D.toFixed(4) === D_PUB && kD === KD_PUB;
  const e1 = mod.extremos(pub.D1), e2 = mod.extremos(pub.D2);
  const eOk = e1.iMin === 0 && e2.iMin === 0 && !e1.interiorMin && !e2.interiorMin;
  out.push("");
  out.push(`D recomputado = ${D.toFixed(4)} em k_D = ${kD} (publicado ${D_PUB}, k_D = ${KD_PUB}): ${dOk ? "CONFERE" : "DIVERGE"}`);
  out.push(`extremos() de D1 e D2 publicados: iMin = ${e1.iMin} / ${e2.iMin}, minimo interior: ${e1.interiorMin} / ${e2.interiorMin} (esperado 0 / 0, false / false): ${eOk ? "CONFERE" : "DIVERGE"}`);
  out.push("O ancoramento confere a REPRODUCAO DO INSTRUMENTO nas seeds publicadas, nao a injecao (OP-447).");
  out.push("");
  gtOk = gtOk && dOk && eOk;
  if (!gtOk) return { gtOk };

  const A_REF = pub.D1[4] - pub.D1[0];
  out.push(`A_ref = fneg2(D1,4) - fneg2(D1,0) = ${A_REF.toFixed(4)}`);
  out.push("");

  // ---------- limiares de ruido zero, das celulas publicadas ----------
  out.push("## 2. LIMIARES DE RUIDO ZERO (deducao, das celulas publicadas; nao e medicao da injecao)");
  out.push("");
  out.push("| k_inj | global D1: (f(k)-f(0))/A_ref | global D2 | local D1: (f(k)-f(k-1))/A_ref | local D2 |");
  out.push("|--:|--:|--:|--:|--:|");
  for (const k of K_INJ) {
    out.push(`| ${k} | ${pct((pub.D1[k] - pub.D1[0]) / A_REF)} | ${pct((pub.D2[k] - pub.D2[0]) / A_REF)} | ${pct((pub.D1[k] - pub.D1[k - 1]) / A_REF)} | ${pct((pub.D2[k] - pub.D2[k - 1]) / A_REF)} |`);
  }
  out.push("(o limiar global de cada k exige f(k)-delta < f(0); o local exige f(k)-delta < f(k-1) numa curva crescente; o par exige os dois conjuntos)");
  out.push("");

  // ---------- realizacoes ----------
  const t0 = Date.now();
  const cpu0 = process.cpuUsage();
  const pares = [];
  for (let r = 1; r <= R; r += 1) {
    const d1 = DESLOC_BASE + PASSO_PAR * (r - 1);
    const d2 = d1 + 4000;
    pares.push({ r, d1, d2, c1: curvaFneg2(mod, S19, d1).f, c2: curvaFneg2(mod, S19, d2).f });
  }
  const msReal = Date.now() - t0;
  const cpu = process.cpuUsage(cpu0);

  out.push(`## 3. AS ${R} REALIZACOES (pares disjuntos; desloc D1_r = ${DESLOC_BASE} + ${PASSO_PAR}*(r-1), D2_r = D1_r + 4000)`);
  out.push("");
  out.push("| r | desloc D1_r | fneg2 D1_r (k=0..4) | fneg2 D2_r (k=0..4) | D_r | monotona crescente nos dois |");
  out.push("|--:|--:|---|---|--:|:-:|");
  const Ds = [];
  let monot = 0;
  for (const p of pares) {
    let d = 0;
    for (let k = 0; k < 5; k += 1) d = Math.max(d, Math.abs(p.c1[k] - p.c2[k]));
    Ds.push(d);
    const m = mod.extremos(p.c1).cresc && mod.extremos(p.c2).cresc;
    if (m) monot += 1;
    out.push(`| ${p.r} | ${p.d1} | ${p.c1.map((x) => x.toFixed(4)).join(" / ")} | ${p.c2.map((x) => x.toFixed(4)).join(" / ")} | ${d.toFixed(4)} | ${m ? "sim" : "NAO"} |`);
  }
  out.push("");
  const acima = Ds.filter((d) => d >= 0.0112).length;
  out.push(`D_r: mediana ${percentil(Ds, 0.5).toFixed(4)} | p90 ${percentil(Ds, 0.9).toFixed(4)} | max ${Math.max(...Ds).toFixed(4)} | min ${Math.min(...Ds).toFixed(4)} | D_r >= 0,0112 (o D publicado): ${acima} de ${R}`);
  out.push(`pares com fneg2 estritamente crescente nos dois conjuntos (sem injecao): ${monot} de ${R}`);
  out.push("");

  // ---------- varredura de injecao ----------
  const res = {};
  for (const k of K_INJ) {
    const Fp = new Array(GRADE_MAX_I + 1).fill(0);
    const Fl = new Array(GRADE_MAX_I + 1).fill(0);
    const errado = new Array(GRADE_MAX_I + 1).fill(0);
    const anc = { p: null, l: null };
    for (let i = 0; i <= GRADE_MAX_I; i += 1) {
      const delta = (i / GRADE_DIV) * A_REF;
      for (const p of pares) {
        const g1 = injetar(p.c1, k, delta), g2 = injetar(p.c2, k, delta);
        const dp = detectaPrimaria(mod, g1, g2);
        if (dp.interior && dp.k === k) Fp[i] += 1;
        else if (dp.interior) errado[i] += 1;
        if (localMin(g1, k) && localMin(g2, k)) Fl[i] += 1;
      }
      // ancora r = 0 (par publicado), fora das contagens
      const h1 = injetar(pub.D1, k, delta), h2 = injetar(pub.D2, k, delta);
      const ap = detectaPrimaria(mod, h1, h2);
      if (anc.p === null && ap.interior && ap.k === k) anc.p = i / GRADE_DIV;
      if (anc.l === null && localMin(h1, k) && localMin(h2, k)) anc.l = i / GRADE_DIV;
    }
    res[k] = { Fp: Fp.map((x) => x / R), Fl: Fl.map((x) => x / R), errado, anc };
  }

  out.push("## 4. CONTROLE DE FALSO POSITIVO (a = 0, sem injecao)");
  out.push("");
  for (const k of K_INJ) {
    out.push(`k_inj = ${k}: primaria detecta em ${Math.round(res[k].Fp[0] * R)} de ${R} | local detecta em ${Math.round(res[k].Fl[0] * R)} de ${R} | regra declara minimo interior em outro k: ${res[k].errado[0]} de ${R}`);
  }
  out.push("");

  out.push("## 5. LIMIARES DA CURVA DE PODER (a10 / a50 / a90 = menor a da grade com F >= 0,1 / 0,5 / 0,9)");
  out.push("");
  out.push("| k_inj | leitura | a10 | a50 | a90 | a50 em multiplos de 3,65 % (f19 D1) | ancora r=0 (par publicado): menor a detectado | max de 'minimo interior em outro k' sobre a grade |");
  out.push("|--:|---|--:|--:|--:|--:|--:|--:|");
  const a50p = {}, a50l = {};
  for (const k of K_INJ) {
    const x = res[k];
    a50p[k] = aQuantil(x.Fp, 0.5);
    a50l[k] = aQuantil(x.Fl, 0.5);
    const mult = (v) => (v === null ? "—" : (v / FRAC_F19.D1).toFixed(2));
    out.push(`| ${k} | primaria (global) | ${pct(aQuantil(x.Fp, 0.1))} | ${pct(a50p[k])} | ${pct(aQuantil(x.Fp, 0.9))} | ${mult(a50p[k])} | ${pct(x.anc.p)} | ${Math.max(...x.errado)} |`);
    out.push(`| ${k} | local (sensibilidade) | ${pct(aQuantil(x.Fl, 0.1))} | ${pct(a50l[k])} | ${pct(aQuantil(x.Fl, 0.9))} | ${mult(a50l[k])} | ${pct(x.anc.l)} | — |`);
  }
  out.push("");

  out.push("## 6. CURVA DE PODER F(k_inj, a), recorte a cada 0,01 (a grade integral de 0,0025 alimenta a secao 5)");
  out.push("");
  out.push("| a | delta | F prim k=1 | F prim k=2 | F prim k=3 | F local k=1 | F local k=2 | F local k=3 |");
  out.push("|--:|--:|--:|--:|--:|--:|--:|--:|");
  for (let i = 0; i <= GRADE_MAX_I; i += 4) {
    const a = i / GRADE_DIV;
    out.push(`| ${a.toFixed(2)} | ${(a * A_REF).toFixed(4)} | ${K_INJ.map((k) => res[k].Fp[i].toFixed(2)).join(" | ")} | ${K_INJ.map((k) => res[k].Fl[i].toFixed(2)).join(" | ")} |`);
  }
  out.push("");

  const valsP = K_INJ.map((k) => a50p[k]).filter((v) => v !== null);
  const valsL = K_INJ.map((k) => a50l[k]).filter((v) => v !== null);
  const a50minP = valsP.length ? Math.min(...valsP) : null;
  const a50minL = valsL.length ? Math.min(...valsL) : null;
  const kMinP = K_INJ.find((k) => a50p[k] === a50minP);
  const kMinL = K_INJ.find((k) => a50l[k] === a50minL);
  const dispara = a50minP !== null && a50minP < LIMIAR_MORTE;
  out.push("## 7. CRITERIO DE MORTE (instrucoes.md sec. 4)");
  out.push("");
  out.push(`a50_min (primaria) = ${pct(a50minP)} em k_inj = ${kMinP} | limiar 3,65 % (f19 D1): ${dispara ? "DISPARA (a50_min < limiar) — a tarefa FALHA" : "NAO dispara"}`);
  out.push(`sensibilidade: contra 4,27 % (f19 D2): ${a50minP !== null && a50minP < FRAC_F19.D2 ? "abaixo" : "nao abaixo"} | a50_min da leitura local = ${pct(a50minL)} em k_inj = ${kMinL} (${a50minL !== null && a50minL < LIMIAR_MORTE ? "abaixo" : "nao abaixo"} de 3,65 %)`);
  out.push("");
  out.push(`tempo de parede das ${2 * R} escadas: ${(msReal / 1000).toFixed(1)} s | cpu user+sys ${((cpu.user + cpu.system) / 1e6).toFixed(1)} s | cpu/parede ${(((cpu.user + cpu.system) / 1e3) / msReal).toFixed(2)} (informativo, OP-440)`);
  return { gtOk, a50p, a50l, a50minP, a50minL, dispara, A_REF };
}

function main() {
  const out = [];
  out.push("# T-219 — saida bruta de curva-poder.js");
  out.push("");
  out.push(`node ${process.version} | ${process.platform} ${process.arch}`);
  const codSha = sha256(fs.readFileSync(COD_T124_PATH, "utf8"));
  out.push(`COD-T-124 medir-p25.js sha256 ${codSha} (esperado ${SHA_COD_T124}: ${codSha === SHA_COD_T124 ? "CONFERE" : "DIVERGE"})`);
  if (codSha !== SHA_COD_T124) { out.push("PARADA: instrumento nao confere."); console.log(out.join("\n")); process.exitCode = 1; return; }
  const mod = require(COD_T124_PATH);
  const { cadeias, sha } = carregarCadeiaLocal();
  out.push(`cadeia_congelada.csv sha256 ${sha} (CONFERE)`);
  out.push("");
  const S19 = mod.saidaNaoPerturbada(cadeias).medidas.get("S19");
  if (!S19) throw new Error("S19 ausente");
  const r = medir(mod, S19, out);
  if (!r.gtOk) { out.push("PARADA: ground truth diverge; nenhum numero abaixo vale."); process.exitCode = 1; }
  console.log(out.join("\n"));
}

module.exports = { carregarCadeiaLocal, curvaFneg2, injetar, detectaPrimaria, localMin, aQuantil, percentil, medir, main,
  R, DESLOC_BASE, PASSO_PAR, GRADE_DIV, GRADE_MAX_I, K_INJ, FRAC_F19, LIMIAR_MORTE, CONTAGENS_PUB, SHA_COD_T124, SHA_CADEIA };

if (require.main === module) main();
