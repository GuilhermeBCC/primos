#!/usr/bin/env node
// research-meta
// id: T-224.codigo.t224-js
// tipo_documento: codigo.experimento
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (agente-5), T-224
// /research-meta
//
// T-224 -- c4(Gamma_p) contra tres geradores pre-fixados (bundle/instrucoes.md secoes 2-4):
//   G1 = B2(n) = sum_{x,y} chi(x(x-1)y(y-1)(x-y)) a_x a_y
//   G2 = b2(n), coeficiente de q^n em eta(2z)^4 eta(4z)^4
//   G3 = b3(n), coeficiente de q^n em eta(2z)^12
// Modulos N_d(G) = span_Q{ p^i * g : i=0..d, g in {1,u,u^2,T5,G} } e N_d(todos).
//
// Reusa de t223.js (copia byte a byte do congelado em T-223) a_x, T5, chi de Jacobi e as
// representacoes n = A^2 + B^2; e ajuste.js (copia byte a byte, sha256 b0883776...).
//
// Uso:
//   node t224.js --t223 <dir T-223/outbox congelado> --t222 <dir T-222/outbox congelado> --saida <dir> [--seeds 20]

"use strict";
const fs = require("fs");
const path = require("path");
const { ajustar, posto, avaliar, fracStr } = require("./ajuste.js");
const { invariantes, representacoes } = require("./t223.js");

const NMAX = 1601;

function ehPrimo(n) { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; }
function lerCSV(f) {
  const L = fs.readFileSync(f, "utf8").replace(/\r/g, "").trim().split("\n");
  const h = L[0].split(",");
  return L.slice(1).map((l) => {
    const c = []; let cur = "", q = false;
    for (const ch of l) { if (ch === '"') q = !q; else if (ch === "," && !q) { c.push(cur); cur = ""; } else cur += ch; }
    c.push(cur);
    const o = {}; h.forEach((k, i) => (o[k] = c[i] || "")); return o;
  });
}
function mulberry32(a) { return function () { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function embaralhar(v, seed) { const r = mulberry32(seed), w = v.slice(); for (let i = w.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [w[i], w[j]] = [w[j], w[i]]; } return w; }

// ---------- G1: B2, rota 1 (tabela a_x de t223.js) ----------
function B2rota1(n) {
  const { chi, a, T5 } = invariantes(n);
  const w = new Int32Array(n);
  for (let x = 0; x < n; x++) w[x] = chi[x] * chi[(x - 1 + n) % n] * a[x];
  let s = 0n;
  for (let x = 0; x < n; x++) {
    if (w[x] === 0) continue;
    let r = 0; // |r| <= n * max|w| < 2^31
    for (let y = 0; y < n; y++) { if (w[y] === 0) continue; let d = x - y; if (d < 0) d += n; r += w[y] * chi[d]; }
    s += BigInt(w[x]) * BigInt(r);
  }
  return { B2: s, chi, a, T5 };
}
// ---------- G1: B2, rota 2 (definicao pura, chi por criterio de Euler, sem tabela a_x) ----------
function powmod(b, e, m) { let r = 1n, B = BigInt(b) % BigInt(m), E = BigInt(e), M = BigInt(m); while (E > 0n) { if (E & 1n) r = (r * B) % M; B = (B * B) % M; E >>= 1n; } return r; }
function B2rota2(p) {
  const L = new Int8Array(p);
  for (let x = 1; x < p; x++) { const e = powmod(x, (p - 1) / 2, p); L[x] = e === 1n ? 1 : -1; }
  const c = (v) => L[((v % p) + p) % p];
  let s = 0;
  for (let x = 0; x < p; x++) for (let y = 0; y < p; y++) {
    const k = c(x) * c(x - 1) * c(y) * c(y - 1) * c(x - y);
    if (k === 0) continue;
    let acc = 0;
    for (let S = 0; S < p; S++) for (let t = 0; t < p; t++) acc += c(S) * c(S - 1) * c(S - x) * c(t) * c(t - 1) * c(t - y);
    s += k * acc; // a_x a_y = (-sum_s)(-sum_t) = sum_{s,t}
  }
  return BigInt(s);
}

// ---------- G2, G3: series eta ----------
// K = numero de termos em x = q^2: q^{1+2k}, k = 0..K-1, 1+2(K-1) <= NMAX
const K = (NMAX - 1) / 2 + 1;
function mul(a, b) { const r = new Array(K).fill(0n); for (let i = 0; i < K; i++) { if (a[i] === 0n) continue; for (let j = 0; i + j < K; j++) if (b[j] !== 0n) r[i + j] += a[i] * b[j]; } return r; }
function um() { const r = new Array(K).fill(0n); r[0] = 1n; return r; }
function vezesUmMenosXm(a, m) { const r = a.slice(); for (let i = K - 1; i >= m; i--) r[i] -= a[i - m]; return r; }
function potencia(a, e) { let r = um(), b = a; while (e > 0) { if (e & 1) r = mul(r, b); e >>= 1; if (e) b = mul(b, b); } return r; }
function substX2(a) { const r = new Array(K).fill(0n); for (let i = 0; 2 * i < K; i++) r[2 * i] = a[i]; return r; }
// rota 1: produto direto de fatores (1 - x^m) repetidos
function etaRota1() {
  let g3 = um(), g2 = um();
  for (let m = 1; m < K; m++) {
    for (let r = 0; r < 12; r++) g3 = vezesUmMenosXm(g3, m);
    for (let r = 0; r < 4; r++) g2 = vezesUmMenosXm(g2, m);
    if (2 * m < K) for (let r = 0; r < 4; r++) g2 = vezesUmMenosXm(g2, 2 * m);
  }
  return { g2, g3 };
}
// rota 2: F = prod(1-x^m) pelo teorema dos pentagonais, depois potencias e x -> x^2
function etaRota2() {
  const F = new Array(K).fill(0n);
  for (let k = 0; ; k++) {
    let alguma = false;
    for (const kk of k === 0 ? [0] : [k, -k]) { const e = (kk * (3 * kk - 1)) / 2; if (e < K) { F[e] += (kk % 2 === 0 ? 1n : -1n); alguma = true; } }
    if (!alguma) break;
  }
  const F4 = potencia(F, 4);
  return { g2: mul(F4, substX2(F4)), g3: potencia(F, 12) };
}
// coeficiente de q^n (serie q * G(q^2)): n impar -> G[(n-1)/2]; par -> 0
function coefQ(G, n) { return n % 2 === 1 ? G[(n - 1) / 2] : 0n; }

function principal(argv) {
  const arg = (k, def) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : def; };
  const d223 = arg("--t223"), d222 = arg("--t222"), saida = arg("--saida"), nseeds = Number(arg("--seeds", "20"));
  if (!d223 || !d222 || !saida) throw new Error("uso: --t223 <dir> --t222 <dir> --saida <dir>");
  const out = []; const log = (...s) => { const l = s.join(" "); out.push(l); console.log(l); };
  const fim = (code) => { fs.writeFileSync(path.join(saida, "saida-t224.txt"), out.join("\n") + "\n"); if (code) process.exitCode = code; };
  const t0 = Date.now();
  const P = [], Q = [];
  for (let n = 5; n <= NMAX; n++) if (n % 4 === 1 && ehPrimo(n)) P.push(n);
  for (let n = 9; n <= 1001; n++) if (n % 4 === 1 && !ehPrimo(n)) Q.push(n);
  log(`# T-224 t224.js -- primos p=1 mod 4 em [5,${NMAX}]: ${P.length}; compostos q=1 mod 4 em [9,1001]: ${Q.length}`);

  // ---- [1] entradas congeladas ----
  const cont = lerCSV(path.join(d223, "tabelas/contagens_t223.csv"));
  const gm3 = lerCSV(path.join(d223, "tabelas/gate_m3.csv"));
  const cpp = lerCSV(path.join(d222, "tabelas/c4cpp_primos.csv"));
  const cppQ = lerCSV(path.join(d222, "tabelas/c4cpp_compostos.csv"));
  const gc = lerCSV(path.join(d222, "tabelas/gate_contagens.csv"));
  log(`[1] contagens_t223.csv ${cont.length}; gate_m3.csv ${gm3.length}; c4cpp_primos.csv ${cpp.length}; c4cpp_compostos.csv ${cppQ.length}; gate_contagens.csv ${gc.length}`);
  const cppN = new Map(cpp.map((r) => [Number(r.n), r])), cppQN = new Map(cppQ.map((r) => [Number(r.n), r])), gcN = new Map(gc.map((r) => [Number(r.q), r]));

  // ---- [G1] lista ----
  const G1ok = cont.length === P.length && P.every((p, i) => Number(cont[i].p) === p);
  log(`[G1] lista dos ${P.length} primos igual a contagens_t223.csv: ${G1ok ? "OK" : "FALHA"}`);

  // ---- [2] geradores nos primos, conferencias ----
  log(`[2] series eta ate q^${NMAX} (rota 1: produto direto; rota 2: pentagonais)`);
  const r1 = etaRota1(), r2 = etaRota2();
  let difEta = 0; for (let i = 0; i < K; i++) { if (r1.g2[i] !== r2.g2[i]) difEta++; if (r1.g3[i] !== r2.g3[i]) difEta++; }
  const b2 = (n) => coefQ(r1.g2, n), b3 = (n) => coefQ(r1.g3, n);
  let paresNaoNulos = 0; for (let n = 2; n <= NMAX; n += 2) if (b2(n) !== 0n || b3(n) !== 0n) paresNaoNulos++;
  log(`[I3] rota 1 = rota 2 nos ${K} coeficientes de indice impar de G2 e G3: divergencias=${difEta}; coeficientes de indice par nao nulos=${paresNaoNulos}`);
  const I4 = [b2(1), b2(3), b2(5)].join(",") === "1,-4,-2" && [b3(1), b3(3), b3(5)].join(",") === "1,-12,54";
  log(`[I4] b2(1,3,5)=${[b2(1), b2(3), b2(5)].join(",")} (esperado 1,-4,-2); b3(1,3,5)=${[b3(1), b3(3), b3(5)].join(",")} (esperado 1,-12,54): ${I4 ? "OK" : "FALHA"}`);
  log(`    primeiros coeficientes impares: b2 ${[1, 3, 5, 7, 9, 11, 13, 15].map(b2).join(" ")}; b3 ${[1, 3, 5, 7, 9, 11, 13, 15].map(b3).join(" ")}`);
  // [I5] Hecke (informativo)
  const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
  const hecke = (b, k) => {
    let mult = 0, multT = 0, pp = 0, ppT = 0, del = 0, delT = 0;
    for (let m = 3; m <= NMAX; m += 2) for (let n = m; m * n <= NMAX; n += 2) { if (gcd(m, n) !== 1) continue; multT++; if (b(m * n) !== b(m) * b(n)) mult++; }
    for (let p = 3; p <= NMAX; p += 2) { if (!ehPrimo(p)) continue; const pk = BigInt(p) ** BigInt(k - 1); delT++; if (b(p) * b(p) > 4n * pk) del++; if (p * p <= NMAX) { ppT++; if (b(p * p) !== b(p) * b(p) - pk) pp++; } }
    return `multiplicatividade falhas ${mult}/${multT}; b(p^2)=b(p)^2-p^${k - 1} falhas ${pp}/${ppT}; b(p)^2<=4p^${k - 1} falhas ${del}/${delT}`;
  };
  log(`[I5] Hecke (informativo) G2 (k=4): ${hecke(b2, 4)}`);
  log(`[I5] Hecke (informativo) G3 (k=6): ${hecke(b3, 6)}`);

  const pts = []; let difG2 = 0, difU = 0, difT5 = 0, difG3 = 0, hasse = 0, mod4 = 0;
  for (let i = 0; i < P.length; i++) {
    const p = P[i], row = cont[i], c = cppN.get(p);
    const { B2, a, T5 } = B2rota1(p);
    for (let x = 2; x < p; x++) { if (a[x] * a[x] > 4 * p) hasse++; if (((a[x] % 4) + 4) % 4 !== 2) mod4++; }
    const reps = representacoes(p); if (reps.length !== 1) throw new Error(`p=${p} sem representacao unica`);
    const u = reps[0].u;
    if (String(u) !== row.u) difU++;
    if (String(T5) !== row.T5) difT5++;
    if (!c || c.S !== row.S || c.c3G !== row.c3G || c.c4G !== row.c4G || c.T5 !== row.T5) difG2++;
    const Pb = BigInt(p), ub = BigInt(u), c3 = BigInt(row.c3G);
    const S512 = Pb ** 3n - 54n * Pb ** 2n + 866n * Pb - 3579n + 12n * ub * Pb - 228n * ub + 15n * T5;
    if (S512 !== 3072n * c3) difG3++;
    pts.push({ p, u, c3, c4: BigInt(row.c4G), T5, G1: B2, G2: b2(p), G3: b3(p) });
  }
  log(`[I1] a_x (x=2..p-1, 120 primos): Hasse falhas=${hasse}; a_x=2 mod 4 falhas=${mod4}; T5 recalculado = coluna T5 de contagens_t223.csv: ${P.length - difT5}/${P.length}`);
  log(`[G2] S, c3G, c4G, T5 de contagens_t223.csv = c4cpp_primos.csv: ${P.length - difG2}/${P.length}; u recalculado = coluna u: ${P.length - difU}/${P.length}`);
  log(`[G3] 3072*c3 = S_512 (u, T5 proprios): ${P.length - difG3}/${P.length}`);
  const p97 = pts.find((x) => x.p === 97), zeros = pts.filter((x) => x.p < 97);
  const G4ok = p97.c4 === 70n && zeros.every((x) => x.c4 === 0n);
  log(`[G4] c4(Gamma_97)=${p97.c4} e c4=0 para p<97 (${zeros.length} primos): ${G4ok ? "OK" : "FALHA"}`);
  const pequenos = P.filter((p) => p <= 89); let difB2 = 0;
  for (const p of pequenos) { const v2 = B2rota2(p), v1 = pts.find((x) => x.p === p).G1; if (v1 !== v2) { difB2++; log(`  divergencia B2 p=${p}: rota1=${v1} rota2=${v2}`); } }
  log(`[I2] B2 rota 1 = rota 2 (definicao pura O(p^4), chi por Euler) nos ${pequenos.length} primos p<=89 (${pequenos.join(",")}): ${pequenos.length - difB2}/${pequenos.length}`);
  const amostra = [5, 13, 97, 101, 401, 1009, 1601].map((p) => pts.find((x) => x.p === p));
  log(`    amostra p:u:T5:B2:b2:b3:c4 -> ${amostra.map((x) => `${x.p}:${x.u}:${x.T5}:${x.G1}:${x.G2}:${x.G3}:${x.c4}`).join("  ")}`);
  fs.writeFileSync(path.join(saida, "geradores_t224.csv"), "p,u,T5,c3G,c4G,B2,b2,b3\n" + pts.map((x) => [x.p, x.u, x.T5, x.c3, x.c4, x.G1, x.G2, x.G3].join(",")).join("\n") + "\n");
  const gtOK = G1ok && difG2 === 0 && difU === 0 && difT5 === 0 && difG3 === 0 && G4ok && hasse === 0 && mod4 === 0;
  const genOK = { G1: difB2 === 0, G2: difEta === 0 && I4 && paresNaoNulos === 0, G3: difEta === 0 && I4 && paresNaoNulos === 0 };
  log(`[GT] ground truth G1-G4 e I1: ${gtOK ? "PASSOU" : "FALHOU -- nenhum resultado vale"}; conferencias por gerador: G1 ${genOK.G1 ? "PASSOU" : "FALHOU"}, G2 ${genOK.G2 ? "PASSOU" : "FALHOU"}, G3 ${genOK.G3 ? "PASSOU" : "FALHOU"}`);
  if (!gtOK || !genOK.G1 || !genOK.G2 || !genOK.G3) { fim(1); return; }

  // ---- [3] gate: geradores em q composto, conferencia das contagens ----
  const gq = []; let difQ = 0;
  for (const r of gm3) {
    const q = Number(r.q), g = gcN.get(q), c = cppQN.get(q);
    const { B2, T5 } = B2rota1(q);
    if (!g || g.S !== r.S || g.c3G !== r.c3G || g.c4G !== r.c4G || g.T5 !== r.T5 || !c || c.c4G !== r.c4G || String(T5) !== r.T5) difQ++;
    gq.push({ p: q, reps: representacoes(q), c3: BigInt(r.c3G), c4: BigInt(r.c4G), T5, G1: B2, G2: b2(q), G3: b3(q) });
  }
  const listaQ = gq.length === Q.length && Q.every((q, i) => gq[i].p === q);
  const aval = gq.filter((x) => x.reps.length > 0).length;
  log(`[3] gate: ${gq.length} q compostos (lista = q=1 mod 4 compostos em [9,1001]: ${listaQ ? "OK" : "FALHA"}); contagens de gate_m3.csv contra gate_contagens.csv e c4cpp_compostos.csv e T5(q) proprio: divergencias=${difQ}; avaliaveis: ${aval}`);
  fs.writeFileSync(path.join(saida, "gate_geradores_t224.csv"), "q,c3G,c4G,T5,B2,b2,b3,representacoes\n" + gq.map((x) => [x.p, x.c3, x.c4, x.T5, x.G1, x.G2, x.G3, `"${x.reps.map((r) => `${r.A}^2+${r.B}^2:u=${r.u}`).join(" ")}"`].join(",")).join("\n") + "\n");
  if (difQ > 0 || !listaQ) { log("[3] FALHA na conferencia do gate -- nenhum resultado vale"); fim(1); return; }

  // ---- modulos ----
  const BASE = ["1", "u", "u^2", "T5"];
  const MOD = { G1: [...BASE, "G1"], G2: [...BASE, "G2"], G3: [...BASE, "G3"], todos: [...BASE, "G1", "G2", "G3"] };
  const linha = (pt, d, gens) => { const Pb = BigInt(pt.p), u = BigInt(pt.u); const g = { "1": 1n, u, "u^2": u * u, T5: pt.T5, G1: pt.G1, G2: pt.G2, G3: pt.G3 }; const r = []; for (let i = 0; i <= d; i++) { const pi = Pb ** BigInt(i); for (const k of gens) r.push(pi * g[k]); } return r; };
  const nomes = (d, gens) => { const r = []; for (let i = 0; i <= d; i++) for (const k of gens) r.push(i === 0 ? k : `p^${i}*${k}`); return r; };
  const coefStr = (sol, d, gens) => sol.map((f, j) => (f.n === 0n ? null : `${fracStr(f)}*${nomes(d, gens)[j]}`)).filter(Boolean).join(" + ");

  // ---- [4] P0 ----
  log(`[4] P0 -- posto de B_d = p^i*{1,u,u^2,T5} e de A_d por modulo, 120 primos, ANTES de ajustar y`);
  const lP0 = [];
  for (let d = 0; d <= 5; d++) {
    const rB = posto(pts.map((x) => linha(x, d, BASE)));
    for (const [m, gens] of Object.entries(MOD)) {
      const A = pts.map((x) => linha(x, d, gens)); const rA = posto(A);
      const kern = ajustar(A, pts.map(() => 0n)).nucleo;
      const novas = (gens.length - 4) * (d + 1);
      const kstr = kern.map((v) => v.map((f, j) => (f.n === 0n ? null : `${fracStr(f)}*${nomes(d, gens)[j]}`)).filter(Boolean).join(" + ")).join(" ; ");
      log(`    d=${d} ${m}: posto(B)=${rB} (esperado ${4 * (d + 1)}), posto(A)=${rA} (cheio ${gens.length * (d + 1)}), acrescimo=${rA - rB} de ${novas}; nucleo(A): ${kern.length ? kstr : "vazio"}`);
      lP0.push([m, d, rB, rA, rA - rB, novas, kern.length].join(","));
    }
  }
  fs.writeFileSync(path.join(saida, "p0_posto_t224.csv"), "modulo,d,postoB,postoA,acrescimo,colunas_novas,dim_nucleoA\n" + lP0.join("\n") + "\n");

  // ---- [5]-[7] ajustes ----
  const lAj = [], fechou = [];
  const rodar = (rot, m, conj, ycol, d) => { const gens = MOD[m]; const r = ajustar(conj.map((x) => linha(x, d, gens)), conj.map(ycol)); lAj.push([rot, m, d, r.parametros, r.equacoes, r.excesso, r.postoA, r.postoAug, r.excessoSobrePosto, r.veredito].join(",")); return r; };
  const plant = { G1: (x) => BigInt(x.p) * x.G1 - 5n * BigInt(x.u) + x.T5, G2: (x) => BigInt(x.p) * x.G2 - 5n * BigInt(x.u) + x.T5, G3: (x) => BigInt(x.p) * x.G3 - 5n * BigInt(x.u) + x.T5, todos: (x) => x.G1 + x.G2 + x.G3 + BigInt(x.p) * BigInt(x.u) };
  const p101 = pts.filter((x) => x.p >= 101);
  for (const m of Object.keys(MOD)) {
    log(`[5] ${m}: ajuste exato de y = c4(Gamma_p) em N_d(${m}) (120 primos)`);
    for (let d = 0; d <= 5; d++) {
      const r = rodar("c4", m, pts, (x) => x.c4, d);
      log(`    d=${d}: parametros=${r.parametros} equacoes=${r.equacoes} excesso=${r.excesso} posto(A)=${r.postoA} posto([A|y])=${r.postoAug} equacoes-posto=${r.excessoSobrePosto} -> ${r.veredito}${r.veredito === "FECHA" ? " coef: " + coefStr(r.solucao, d, MOD[m]) : ""}`);
      if (r.veredito === "FECHA") fechou.push({ rot: "c4", m, d, sol: r.solucao, y: (x) => x.c4 });
    }
    log(`[5s] ${m}: sensibilidade so p>=101 (${p101.length} primos): ` + [0, 1, 2, 3, 4, 5].map((d) => `d=${d}:${rodar("c4_p>=101", m, p101, (x) => x.c4, d).veredito}`).join(" "));
    log(`[6] ${m}: controle positivo 1, y = c3(Gamma_p)`);
    for (let d = 0; d <= 5; d++) {
      const r = rodar("controle_c3", m, pts, (x) => x.c3, d); let extra = "";
      if (r.veredito === "FECHA") {
        const nm = nomes(d, MOD[m]); const gnulos = r.solucao.every((f, j) => !/G[123]$/.test(nm[j]) || f.n === 0n);
        extra = ` coef: ${coefStr(r.solucao, d, MOD[m])} | coeficientes dos geradores todos nulos: ${gnulos}`;
        fechou.push({ rot: "controle_c3", m, d, sol: r.solucao, y: (x) => x.c3 });
      }
      log(`    d=${d}: posto(A)=${r.postoA} posto([A|y])=${r.postoAug} -> ${r.veredito}${extra}`);
    }
    log(`[7] ${m}: controle positivo 2 (plantado) ${m === "todos" ? "y = G1 + G2 + G3 + p*u" : `y = p*${m} - 5u + T5`}`);
    for (let d = 0; d <= 5; d++) {
      const r = rodar("controle_plantado", m, pts, plant[m], d); let extra = "";
      if (r.veredito === "FECHA") { extra = " coef: " + coefStr(r.solucao, d, MOD[m]); fechou.push({ rot: "controle_plantado", m, d, sol: r.solucao, y: plant[m] }); }
      log(`    d=${d}: -> ${r.veredito}${extra}`);
    }
  }
  fs.writeFileSync(path.join(saida, "ajuste_t224.csv"), "y,modulo,d,parametros,equacoes,excesso,postoA,postoAug,equacoes_menos_posto,veredito\n" + lAj.join("\n") + "\n");

  // ---- [8] nulos ----
  const SEED2 = { G1: 1000, G2: 2000, G3: 3000, todos: 4000 };
  const lNulo = [];
  log(`[8] nulo 1 (c4 embaralhado, seeds 1..${nseeds}) e nulo 2 (coluna(s) do gerador embaralhada(s), seeds base+1..base+${nseeds}; no modulo todos, coluna j usa a seed 10*s'+j)`);
  for (const [m, gens] of Object.entries(MOD)) {
    for (let d = 0; d <= 5; d++) {
      let f1 = 0, f2 = 0;
      const A = pts.map((x) => linha(x, d, gens));
      for (let s = 1; s <= nseeds; s++) {
        if (ajustar(A, embaralhar(pts.map((x) => x.c4), s)).veredito === "FECHA") f1++;
        const sp = SEED2[m] + s; let pts2;
        if (m === "todos") { const c1 = embaralhar(pts.map((x) => x.G1), 10 * sp + 1), c2 = embaralhar(pts.map((x) => x.G2), 10 * sp + 2), c3 = embaralhar(pts.map((x) => x.G3), 10 * sp + 3); pts2 = pts.map((x, i) => ({ ...x, G1: c1[i], G2: c2[i], G3: c3[i] })); }
        else { const cb = embaralhar(pts.map((x) => x[m]), sp); pts2 = pts.map((x, i) => ({ ...x, [m]: cb[i] })); }
        if (ajustar(pts2.map((x) => linha(x, d, gens)), pts.map((x) => x.c4)).veredito === "FECHA") f2++;
      }
      log(`    ${m} d=${d}: nulo1 fecham ${f1}/${nseeds}; nulo2 fecham ${f2}/${nseeds}`);
      lNulo.push([m, d, nseeds, f1, f2].join(","));
    }
  }
  fs.writeFileSync(path.join(saida, "nulo_t224.csv"), "modulo,d,seeds,nulo1_c4_embaralhado_fecham,nulo2_gerador_embaralhado_fecham\n" + lNulo.join("\n") + "\n");

  // ---- [9] gate ----
  log(`[9] gate em q composto para as formas que FECHARAM (${fechou.length})`);
  const lGate = [];
  for (const f of fechou) {
    let vale = 0, av = 0; const falhas = [];
    for (const x of gq) {
      if (x.reps.length === 0) continue; av++;
      const ok = x.reps.some((rp) => { const xx = { ...x, u: rp.u }; const v = avaliar(f.sol, linha(xx, f.d, MOD[f.m])); return v.d === 1n && v.n === f.y(xx); });
      if (ok) vale++; else if (falhas.length < 5) falhas.push(x.p);
    }
    const ver = av >= 5 && vale === av ? "IDENTIDADE FORMAL VAZIA" : "nao e identidade formal";
    log(`    ${f.rot} ${f.m} d=${f.d}: vale em ${vale}/${av}; primeiras falhas ${falhas.join(",")} -> ${ver}`);
    lGate.push([f.rot, f.m, f.d, av, vale, `"${falhas.join(" ")}"`, ver].join(","));
  }
  const c4f = fechou.filter((f) => f.rot === "c4");
  if (!c4f.length) log(`    c4: nenhuma forma fechou em nenhum modulo, d=0..5; nao ha forma de c4 a avaliar no gate`);
  fs.writeFileSync(path.join(saida, "gate_formas_t224.csv"), "forma,modulo,d,avaliaveis,vale,primeiras_falhas,veredito\n" + lGate.join("\n") + "\n");
  log(`[fim] parede ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  fim(0);
}

module.exports = { B2rota1, B2rota2, etaRota1, etaRota2, coefQ, principal };
if (require.main === module) principal(process.argv.slice(2));
