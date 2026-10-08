#!/usr/bin/env node
// research-meta
// id: T-223.codigo.t223-js
// tipo_documento: codigo.experimento
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (agente-1), T-223
// /research-meta
//
// T-223 -- c4(Gamma_p) no modulo N_d = span_Q { p^i * g : i = 0..d, g in {1, u, u^2, T5, M3} }.
// Pre-registro congelado em bundle/instrucoes.md secoes 2-4 (bundle:a720d2eb-...).
//
// M3(n) = sum_{x=2}^{n-1} chi(x) chi(x-1) a_x^3,  a_x = -sum_t chi(t(t-1)(t-x)),
// chi = Legendre (n primo) ou Jacobi (n composto), chi = 0 se gcd > 1.
//
// Contagem propria de |S|, c3(Gamma), c4(Gamma): enumeracao de triangulos a<b<c em Gamma por
// listas de vizinhos superiores ordenadas e, para cada triangulo, contagem dos d > c adjacentes
// aos tres por marcacao (algoritmo distinto dos tres de T-222/RC-T-222).
//
// Uso:
//   node t223.js --bundle <dir T-222/outbox congelado> --saida <dir tabelas> [--seeds 20]
// Escreve tabelas e imprime a saida integral (copiada para saida-t223.txt).

"use strict";
const fs = require("fs");
const path = require("path");
const { ajustar, posto, avaliar, fracStr } = require("./ajuste.js");

// ---------- aritmetica basica ----------
function ehPrimo(n) { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; }
function gcd(a, b) { while (b) [a, b] = [b, a % b]; return Math.abs(a); }
// simbolo de Jacobi (a/n), n impar positivo
function jacobi(a, n) {
  a %= n; if (a < 0) a += n;
  let r = 1;
  while (a !== 0) {
    while (a % 2 === 0) { a /= 2; const m = n % 8; if (m === 3 || m === 5) r = -r; }
    [a, n] = [n, a];
    if (a % 4 === 3 && n % 4 === 3) r = -r;
    a %= n;
  }
  return n === 1 ? r : 0;
}
function tabelaChi(n) { const c = new Int8Array(n); for (let x = 0; x < n; x++) c[x] = jacobi(x, n); return c; }

// ---------- invariantes ----------
function tabelaA(n, chi) {
  // a_x = -sum_t chi(t)chi(t-1)chi(t-x)  (Jacobi e multiplicativo no argumento de cima)
  const h = new Int8Array(n);
  for (let t = 0; t < n; t++) h[t] = chi[t] * chi[(t - 1 + n) % n];
  const a = new Int32Array(n);
  for (let x = 0; x < n; x++) {
    let s = 0;
    for (let t = 0; t < n; t++) { if (h[t] === 0) continue; let d = t - x; if (d < 0) d += n; s += h[t] * chi[d]; }
    a[x] = -s;
  }
  return a;
}
function invariantes(n) {
  const chi = tabelaChi(n), a = tabelaA(n, chi);
  let T5 = BigInt(n - 3), M3 = 0n;
  for (let x = 2; x < n; x++) {
    const ax = BigInt(a[x]);
    T5 += BigInt(chi[x]) * ax * ax;
    M3 += BigInt(chi[x] * chi[x - 1]) * ax * ax * ax;
  }
  return { chi, a, T5, M3 };
}
// representacoes n = A^2 + B^2, A impar, B par, A,B >= 0; u = A^2 - B^2
function representacoes(n) {
  const r = [];
  for (let A = 1; A * A <= n; A += 2) { const B2 = n - A * A; const B = Math.round(Math.sqrt(B2)); if (B * B === B2 && B % 2 === 0) r.push({ A, B, u: A * A - B * B }); }
  return r;
}

// conferencias internas (I1)-(I3) para n primo
function conferenciasInternas(p, chi, a) {
  let hasse = 0, mod4 = 0, sim = 0;
  const inv = new Int32Array(p); for (let x = 1; x < p; x++) { let y = 1; let b = x, e = p - 2; while (e > 0) { if (e & 1) y = (y * b) % p; b = (b * b) % p; e >>= 1; } inv[x] = y; }
  const s = (x) => chi[x] * chi[(x - 1 + p) % p] * a[x] * a[x] * a[x];
  for (let x = 2; x < p; x++) {
    if (a[x] * a[x] > 4 * p) hasse++;
    if (((a[x] % 4) + 4) % 4 !== 2) mod4++;
    if (s(x) !== s(inv[x]) || s(x) !== s((1 - x + p) % p)) sim++;
  }
  return { hasse, mod4, sim };
}

// ---------- contagem propria de Gamma ----------
function contarGamma(n, chi) {
  const S = [];
  for (let x = 0; x < n; x++) if (chi[x] === 1 && chi[(x - 1 + n) % n] === 1) S.push(x);
  const m = S.length;
  const adj = (i, j) => chi[((S[i] - S[j]) % n + n) % n] === 1;
  const sup = []; // vizinhos superiores, ordenados
  for (let i = 0; i < m; i++) { const l = []; for (let j = i + 1; j < m; j++) if (adj(i, j)) l.push(j); sup.push(l); }
  const mark = new Uint8Array(m);
  let c3 = 0n, c4 = 0n;
  for (let i = 0; i < m; i++) {
    for (const j of sup[i]) mark[j] = 1;               // mark = N+(i)
    for (const j of sup[i]) {
      const cj = [];
      for (const k of sup[j]) if (mark[k]) cj.push(k);  // k > j, adjacente a i e j
      c3 += BigInt(cj.length);
      // 4-cliques i<j<k<l: para cada k em cj, l em cj com l > k e adj(k,l)
      for (let x = 0; x < cj.length; x++) for (let y = x + 1; y < cj.length; y++) if (adj(cj[x], cj[y])) c4++;
    }
    for (const j of sup[i]) mark[j] = 0;
  }
  return { S: m, c3, c4 };
}

// ---------- utilidades ----------
function lerCSV(f) {
  const L = fs.readFileSync(f, "utf8").replace(/\r/g, "").trim().split("\n");
  const h = L[0].split(",");
  return L.slice(1).map((l) => { const c = l.split(","); const o = {}; h.forEach((k, i) => (o[k] = (c[i] || "").replace(/^"|"$/g, ""))); return o; });
}
function mulberry32(a) { return function () { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function embaralhar(v, seed) { const r = mulberry32(seed), w = v.slice(); for (let i = w.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [w[i], w[j]] = [w[j], w[i]]; } return w; }

const LIM_S = 260; // teto de |S_q| para recontagem propria no gate (custo), declarado na saida
const NOMES = ["1", "u", "u^2", "T5", "M3"];
// linha da matriz: p^i * g, i = 0..d, g na ordem NOMES (filtrado por `gens`)
function linha(pt, d, gens) {
  const P = BigInt(pt.p), u = BigInt(pt.u);
  const g = { "1": 1n, u, "u^2": u * u, T5: pt.T5, M3: pt.M3 };
  const r = [];
  for (let i = 0; i <= d; i++) { const pi = P ** BigInt(i); for (const k of gens) r.push(pi * g[k]); }
  return r;
}
function nomesColunas(d, gens) { const r = []; for (let i = 0; i <= d; i++) for (const k of gens) r.push(i === 0 ? k : `p^${i}*${k}`); return r; }

function principal(argv) {
  const arg = (k, def) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : def; };
  const bundle = arg("--bundle"), saida = arg("--saida"), nseeds = Number(arg("--seeds", "20"));
  if (!bundle || !saida) throw new Error("uso: --bundle <T-222/outbox congelado> --saida <dir>");
  const out = [];
  const log = (...s) => { const l = s.join(" "); out.push(l); console.log(l); };
  const t0 = Date.now();
  const P = [], Q = [];
  for (let n = 5; n <= 1601; n++) if (n % 4 === 1 && ehPrimo(n)) P.push(n);
  for (let n = 9; n <= 1001; n++) if (n % 4 === 1 && !ehPrimo(n)) Q.push(n);
  log(`# T-223 t223.js -- primos p=1 mod 4 em [5,1601]: ${P.length}; compostos q=1 mod 4 em [9,1001]: ${Q.length}`);

  // ---- [1] entradas congeladas de T-222 ----
  const cpp = lerCSV(path.join(bundle, "tabelas/c4cpp_primos.csv"));
  const gate = lerCSV(path.join(bundle, "tabelas/gate_contagens.csv"));
  const cppQ = lerCSV(path.join(bundle, "tabelas/c4cpp_compostos.csv"));
  const porN = new Map(cpp.map((r) => [Number(r.n), r]));
  const gateN = new Map(gate.map((r) => [Number(r.q), r]));
  const cppQN = new Map(cppQ.map((r) => [Number(r.n), r]));
  log(`[1] T-222 c4cpp_primos.csv: ${cpp.length} linhas; gate_contagens.csv: ${gate.length}; c4cpp_compostos.csv: ${cppQ.length}`);
  const G1 = cpp.length === P.length && P.every((p, i) => Number(cpp[i].n) === p);
  log(`[G1] lista de 120 primos igual a de T-222: ${G1 ? "OK" : "FALHA"}`);

  // ---- [2] recontagem propria nos primos + invariantes ----
  const pts = [];
  let difG2 = 0, difG3 = 0, I = { hasse: 0, mod4: 0, sim: 0 };
  for (const p of P) {
    const inv = invariantes(p);
    const ci = conferenciasInternas(p, inv.chi, inv.a); I.hasse += ci.hasse; I.mod4 += ci.mod4; I.sim += ci.sim;
    const g = contarGamma(p, inv.chi);
    const reps = representacoes(p);
    if (reps.length !== 1) throw new Error(`p=${p} sem representacao unica`);
    const u = reps[0].u;
    const r = porN.get(p);
    const ok = r && Number(r.S) === g.S && BigInt(r.c3G) === g.c3 && BigInt(r.c4G) === g.c4 && BigInt(r.T5) === inv.T5;
    if (!ok) { difG2++; log(`  divergencia G2 p=${p}: proprio S=${g.S} c3=${g.c3} c4=${g.c4} T5=${inv.T5}; T-222 ${JSON.stringify(r)}`); }
    const Pb = BigInt(p), ub = BigInt(u);
    const S512 = Pb ** 3n - 54n * Pb ** 2n + 866n * Pb - 3579n + 12n * ub * Pb - 228n * ub + 15n * inv.T5;
    if (S512 !== 3072n * g.c3) difG3++;
    pts.push({ p, u, S: g.S, c3: g.c3, c4: g.c4, T5: inv.T5, M3: inv.M3 });
  }
  log(`[I] conferencias internas de a_x e M3 sobre x=2..p-1 nos 120 primos: Hasse falhas=${I.hasse}; a_x=2 mod 4 falhas=${I.mod4}; simetria s(x)=s(1/x)=s(1-x) falhas=${I.sim}`);
  log(`[G2] recontagem propria (S, c3, c4, T5) contra c4cpp_primos.csv de T-222: ${P.length - difG2}/${P.length} iguais`);
  log(`[G3] 3072*c3 = S_512 (u, T5 proprios): ${P.length - difG3}/${P.length}`);
  const p97 = pts.find((x) => x.p === 97), zeros = pts.filter((x) => x.p < 97);
  const G4 = p97.c4 === 70n && zeros.every((x) => x.c4 === 0n);
  log(`[G4] c4(Gamma_97)=${p97.c4} e c4=0 para p<97 (${zeros.length} primos): ${G4 ? "OK" : "FALHA"}`);
  const amostra = [97, 101, 109, 197, 401, 1009, 1601].map((p) => pts.find((x) => x.p === p));
  log(`    amostra p:u:T5:M3:c4 -> ${amostra.map((x) => `${x.p}:${x.u}:${x.T5}:${x.M3}:${x.c4}`).join("  ")}`);
  fs.writeFileSync(path.join(saida, "contagens_t223.csv"), "p,u,S,c3G,c4G,T5,M3\n" + pts.map((x) => [x.p, x.u, x.S, x.c3, x.c4, x.T5, x.M3].join(",")).join("\n") + "\n");
  const gtOK = G1 && difG2 === 0 && difG3 === 0 && G4 && I.hasse === 0 && I.mod4 === 0 && I.sim === 0;
  log(`[GT] ground truth e conferencias internas: ${gtOK ? "PASSOU" : "FALHOU -- nenhum resultado vale"}`);
  if (!gtOK) { fs.writeFileSync(path.join(saida, "saida-t223.txt"), out.join("\n") + "\n"); process.exitCode = 1; return; }

  // ---- [3] gate: invariantes em q composto e recontagem propria ----
  const gq = [];
  let difQ = 0, recontQ = 0;
  for (const q of Q) {
    const inv = invariantes(q);
    const reps = representacoes(q);
    const r = gateN.get(q), rc = cppQN.get(q);
    // |S_q| barato; a recontagem de c3, c4 so onde |S_q| <= LIM_S (q com fator quadrado tem
    // Jacobi = 1 em quase todas as unidades e Gamma_q quase completo: enumeracao ~ |S|^4/24)
    let Sq = 0; for (let x = 0; x < q; x++) if (inv.chi[x] === 1 && inv.chi[(x - 1 + q) % q] === 1) Sq++;
    let g;
    if (Sq <= LIM_S) { g = contarGamma(q, inv.chi); recontQ++; }
    else g = { S: Sq, c3: BigInt(r.c3G), c4: BigInt(r.c4G), herdado: true };
    const ok = r && Number(r.S) === g.S && BigInt(r.c3G) === g.c3 && BigInt(r.c4G) === g.c4 && BigInt(r.T5) === inv.T5 && rc && BigInt(rc.c4G) === g.c4;
    if (!ok) { difQ++; log(`  divergencia gate q=${q}: proprio S=${g.S} c3=${g.c3} c4=${g.c4} T5=${inv.T5}; T-222 ${JSON.stringify(r)}`); }
    gq.push({ p: q, reps, S: g.S, c3: g.c3, c4: g.c4, T5: inv.T5, M3: inv.M3, herdado: !!g.herdado });
  }
  const aval = gq.filter((x) => x.reps.length > 0).length;
  log(`[3] gate: ${Q.length} q compostos; |S_q| e T5(q) proprios em todos os ${Q.length}; c3, c4 recontados por implementacao propria nos ${recontQ} q com |S_q| <= ${LIM_S}, herdados de T-222 (JS=C++) nos ${Q.length - recontQ} restantes; divergencias: ${difQ}; avaliaveis (com representacao): ${aval}`);
  fs.writeFileSync(path.join(saida, "gate_m3.csv"), "q,S,c3G,c4G,T5,M3,c4_recontado,representacoes\n" + gq.map((x) => [x.p, x.S, x.c3, x.c4, x.T5, x.M3, x.herdado ? 0 : 1, `"${x.reps.map((r) => `${r.A}^2+${r.B}^2:u=${r.u}`).join(" ")}"`].join(",")).join("\n") + "\n");
  if (difQ > 0) { log("[3] FALHA na recontagem do gate -- nenhum resultado vale"); fs.writeFileSync(path.join(saida, "saida-t223.txt"), out.join("\n") + "\n"); process.exitCode = 1; return; }

  // ---- [4] P0: posto com e sem M3, nucleo ----
  const BASE = ["1", "u", "u^2", "T5"], NOVA = ["1", "u", "u^2", "T5", "M3"];
  log(`[4] P0 -- posto de B_d = p^i*{1,u,u^2,T5} e de A_d = p^i*{1,u,u^2,T5,M3}, 120 primos, ANTES de ajustar y`);
  const linhasP0 = [];
  for (let d = 0; d <= 5; d++) {
    const B = pts.map((x) => linha(x, d, BASE)), A = pts.map((x) => linha(x, d, NOVA));
    const rB = posto(B), rA = posto(A);
    const kern = ajustar(A, pts.map(() => 0n)).nucleo;
    const nomes = nomesColunas(d, NOVA);
    const kstr = kern.map((v) => v.map((f, j) => (f.n === 0n ? null : `${fracStr(f)}*${nomes[j]}`)).filter(Boolean).join(" + ")).join(" ; ");
    log(`    d=${d}: posto(B)=${rB} (esperado ${4 * (d + 1)}), posto(A)=${rA} (cheio=${5 * (d + 1)}), acrescimo=${rA - rB} de ${d + 1}; nucleo(A): ${kern.length ? kstr : "vazio"}`);
    linhasP0.push([d, rB, rA, rA - rB, kern.length].join(","));
  }
  fs.writeFileSync(path.join(saida, "p0_posto.csv"), "d,postoB,postoA,acrescimo,dim_nucleoA\n" + linhasP0.join("\n") + "\n");

  // ---- [5] ajuste de c4 em N_d, controles positivos, sensibilidade ----
  const linhasAj = [];
  const rodar = (rotulo, conj, ycol, gens, d) => {
    const A = conj.map((x) => linha(x, d, gens)), y = conj.map(ycol);
    const r = ajustar(A, y);
    linhasAj.push([rotulo, d, r.parametros, r.equacoes, r.excesso, r.postoA, r.postoAug, r.excessoSobrePosto, r.veredito].join(","));
    return r;
  };
  const fechou = [];
  log(`[5] ajuste exato de y = c4(Gamma_p) em N_d (120 primos)`);
  for (let d = 0; d <= 5; d++) {
    const r = rodar("c4", pts, (x) => x.c4, NOVA, d);
    log(`    d=${d}: parametros=${r.parametros} equacoes=${r.equacoes} excesso=${r.excesso} posto(A)=${r.postoA} posto([A|y])=${r.postoAug} equacoes-posto=${r.excessoSobrePosto} -> ${r.veredito}`);
    if (r.veredito === "FECHA") fechou.push({ rotulo: "c4", d, gens: NOVA, sol: r.solucao, y: (x) => x.c4 });
  }
  const p101 = pts.filter((x) => x.p >= 101);
  log(`[5s] sensibilidade so p>=101 (${p101.length} primos): ` + [0, 1, 2, 3, 4, 5].map((d) => `d=${d}:${rodar("c4_p>=101", p101, (x) => x.c4, NOVA, d).veredito}`).join(" "));
  log(`[6] controle positivo 1: y = c3(Gamma_p) em N_d`);
  for (let d = 0; d <= 5; d++) {
    const r = rodar("controle_c3", pts, (x) => x.c3, NOVA, d);
    let extra = "";
    if (r.veredito === "FECHA") {
      const nomes = nomesColunas(d, NOVA);
      extra = " coef: " + r.solucao.map((f, j) => (f.n === 0n ? null : `${fracStr(f)}*${nomes[j]}`)).filter(Boolean).join(" + ");
      const m3nulos = r.solucao.every((f, j) => !nomes[j].endsWith("M3") || f.n === 0n);
      extra += ` | coeficientes de p^i*M3 todos nulos: ${m3nulos}`;
      fechou.push({ rotulo: "controle_c3", d, gens: NOVA, sol: r.solucao, y: (x) => x.c3 });
    }
    log(`    d=${d}: posto(A)=${r.postoA} posto([A|y])=${r.postoAug} excesso=${r.excesso} -> ${r.veredito}${extra}`);
  }
  log(`    esperado em d=3: p^3/3072 - 9p^2/512 + 433p/1536 - 1193/1024 + up/256 - 19u/256 + 5*T5/1024 (S_512/3072)`);
  log(`[7] controle positivo 2: y_plant = p*M3 - 5u + T5`);
  const plant = (x) => BigInt(x.p) * x.M3 - 5n * BigInt(x.u) + x.T5;
  for (let d = 0; d <= 5; d++) {
    const r = rodar("controle_plantado", pts, plant, NOVA, d);
    let extra = "";
    if (r.veredito === "FECHA") { const nomes = nomesColunas(d, NOVA); extra = " coef: " + r.solucao.map((f, j) => (f.n === 0n ? null : `${fracStr(f)}*${nomes[j]}`)).filter(Boolean).join(" + "); fechou.push({ rotulo: "controle_plantado", d, gens: NOVA, sol: r.solucao, y: plant }); }
    log(`    d=${d}: -> ${r.veredito}${extra}`);
  }
  fs.writeFileSync(path.join(saida, "ajuste_t223.csv"), "y,d,parametros,equacoes,excesso,postoA,postoAug,equacoes_menos_posto,veredito\n" + linhasAj.join("\n") + "\n");

  // ---- [8] nulos ----
  const linhasNulo = [];
  log(`[8] controle nulo 1 (c4 embaralhado entre primos) e nulo 2 (coluna M3 embaralhada), ${nseeds} seeds`);
  for (let d = 0; d <= 5; d++) {
    let f1 = 0, f2 = 0;
    for (let s = 1; s <= nseeds; s++) {
      const yb = embaralhar(pts.map((x) => x.c4), s);
      const A = pts.map((x) => linha(x, d, NOVA));
      if (ajustar(A, yb).veredito === "FECHA") f1++;
      const m3b = embaralhar(pts.map((x) => x.M3), 1000 + s);
      const pts2 = pts.map((x, i) => ({ ...x, M3: m3b[i] }));
      if (ajustar(pts2.map((x) => linha(x, d, NOVA)), pts.map((x) => x.c4)).veredito === "FECHA") f2++;
    }
    log(`    d=${d}: nulo1 fecham ${f1}/${nseeds}; nulo2 fecham ${f2}/${nseeds}`);
    linhasNulo.push([d, nseeds, f1, f2].join(","));
  }
  fs.writeFileSync(path.join(saida, "nulo_t223.csv"), "d,seeds,nulo1_c4_embaralhado_fecham,nulo2_M3_embaralhado_fecham\n" + linhasNulo.join("\n") + "\n");

  // ---- [9] gate das formas que fecharam ----
  log(`[9] gate em q composto para as formas que FECHARAM (${fechou.length})`);
  const linhasGate = [];
  for (const f of fechou) {
    let vale = 0, av = 0; const falhas = [];
    for (const x of gq) {
      if (x.reps.length === 0) continue; av++;
      const alvo = f.y({ ...x, u: x.reps[0].u });
      const okAlguma = x.reps.some((rp) => { const v = avaliar(f.sol, linha({ ...x, u: rp.u }, f.d, f.gens)); return v.d === 1n && v.n === (f.rotulo === "controle_plantado" ? f.y({ ...x, u: rp.u }) : alvo); });
      if (okAlguma) vale++; else if (falhas.length < 5) falhas.push(x.p);
    }
    const veredito = av >= 5 && vale === av ? "IDENTIDADE FORMAL VAZIA" : "nao e identidade formal";
    log(`    ${f.rotulo} d=${f.d}: vale em ${vale}/${av} q avaliaveis; primeiras falhas ${falhas.join(",")} -> ${veredito}`);
    linhasGate.push([f.rotulo, f.d, av, vale, `"${falhas.join(" ")}"`, veredito].join(","));
  }
  if (!fechou.some((f) => f.rotulo === "c4")) log(`    c4: nenhuma forma fechou em d=0..5; nao ha forma de c4 a avaliar no gate`);
  fs.writeFileSync(path.join(saida, "gate_formas_t223.csv"), "forma,d,avaliaveis,vale,primeiras_falhas,veredito\n" + linhasGate.join("\n") + "\n");
  log(`[fim] parede ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  fs.writeFileSync(path.join(saida, "saida-t223.txt"), out.join("\n") + "\n");
}

module.exports = { jacobi, tabelaChi, tabelaA, invariantes, representacoes, contarGamma, conferenciasInternas, linha, principal };

if (require.main === module) principal(process.argv.slice(2));
