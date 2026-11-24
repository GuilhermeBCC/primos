// research-meta
// id: COD-T-295-VAUGHAN-FAIXAS
// tipo_documento: investigacao.codigo
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (cientista-t295)
// criado_em: 2026-11-23
//
// PRE-REGISTRO (gravado antes da primeira execucao; leitura do criterio declarada no manifesto de montagem).
//  Objeto: a decomposicao de Vaughan de RES-T-292 4.1, com U = V = D^(1/3) (real), n em (D, floor(2,001 D)].
//    A1: pares (b,k), n = b k, b <= U, mu(b) != 0            (peso log k)
//    A2: pares (r,k), n = r k, r = b c, b <= U, c <= V potencia de primo, mu(b) != 0  (coef. c(r))
//    A3: pares (b,e), n = b e, b > U, e > V, mu(b) != 0, beta(e) != 0 (beta(e) = sum_{c|e, c>V} Lambda(c))
//  FAIXAS DA TAREFA (lidas literalmente de tarefa.md):
//    tipo I : m <= D^(1/3), m = primeira coordenada (b em A1; r em A2)
//    tipo II: m e n em [D^(1/3)/2, 2 D^(2/3)]
//  Criterio de morte (literal): algum par ATIVO fora das duas faixas, OU a enumeracao nao reproduz a identidade de
//    vaughan-identidade.js com erro maximo <= 1e-12.
//  Tambem mede (informativo, nao altera o estado): a faixa textual de RES-T-292 4.1, tipo II em (D^(1/3), 2,001 D^(2/3)].
//  Todas as comparacoes de faixa sao em inteiros/BigInt: x <= D^(1/3) <=> x^3 <= D; x >= D^(1/3)/2 <=> 8x^3 >= D;
//    x <= 2 D^(2/3) <=> x^3 <= 8 D^2; x <= 2,001 D^(2/3) <=> 10^9 x^3 <= 2001^3 D^2.
//  A identidade e conferida EXATAMENTE: Lambda(n), A1, A2, A3 sao vetores inteiros de coeficientes de log p (p | n).
//  Rigor: R2.  Nao exercita: a validade dos limites de soma de 4.2-4.3 (isso e T-292/T-293/T-294).
"use strict";
const { spawnSync } = require("node:child_process");
const fs = require("node:fs"), path = require("node:path");

function icbrt(N) { // maior x com x^3 <= N, BigInt
  if (N < 0n) throw new Error("neg");
  let lo = 0n, hi = 1n; while (hi * hi * hi <= N) hi *= 2n;
  while (lo + 1n < hi) { const m = (lo + hi) / 2n; if (m * m * m <= N) lo = m; else hi = m; }
  return lo;
}
function cortes(D) {
  const d = BigInt(D);
  const Uc = Number(icbrt(d));                         // m <= D^(1/3) <=> m <= Uc
  let low = Number(icbrt(d / 8n)); while (8n * BigInt(low) ** 3n < d) low++; while (low > 0 && 8n * BigInt(low - 1) ** 3n >= d) low--;
  const high = Number(icbrt(8n * d * d));              // x <= 2 D^(2/3)
  const lowT = Uc + 1;                                  // x > D^(1/3)
  const highT = Number(icbrt((2001n ** 3n * d * d) / 1000000000n)); // x <= 2,001 D^(2/3)
  return { Uc, low, high, lowT, highT };
}

function preparar(NMAX) {
  const spf = new Int32Array(NMAX + 1);
  for (let i = 2; i <= NMAX; i++) if (!spf[i]) for (let j = i; j <= NMAX; j += i) if (!spf[j]) spf[j] = i;
  return spf;
}
function fatorar(spf, n) { const f = []; while (n > 1) { const p = spf[n]; let e = 0; while (n % p === 0) { n = n / p; e++; } f.push([p, e]); } return f; }
function divisores(f) { // [{d, mu, sqf}]
  let L = [{ d: 1, mu: 1, sqf: true }];
  for (const [p, e] of f) { const N = []; for (const x of L) { let pw = 1; for (let j = 0; j <= e; j++) { const sqf = x.sqf && j <= 1; N.push({ d: x.d * pw, mu: j === 0 ? x.mu : (j === 1 ? -x.mu : 0), sqf }); pw *= p; } } L = N; }
  return L;
}
function potenciasPrimo(spf, lim) { const out = []; for (let p = 2; p <= lim; p++) if (spf[p] === p) { let q = p; while (q <= lim) { out.push({ q, p }); q *= p; } } return out; }

// Decompoe n (>Uc) em termos A1, A2, A3 com U = V = Uc (inteiro). Devolve pares e os vetores exatos.
function termos(spf, n, Uc, ppUc) {
  const f = fatorar(spf, n), primos = f.map(x => x[0]), idx = new Map(primos.map((p, i) => [p, i]));
  const divs = divisores(f);
  const zero = () => new Array(primos.length).fill(0);
  const v1 = zero(), v2 = zero(), v3 = zero();
  const A1 = [], A2 = new Map(), A3 = [];
  for (const { d: b, mu } of divs) {
    if (mu === 0) continue;
    if (b <= Uc) {
      for (const [p, e] of f) v1[idx.get(p)] += mu * (e - (b % p === 0 ? 1 : 0));
      A1.push({ m: b, k: n / b });
      const rest = n / b;
      for (const { q, p } of ppUc) if (rest % q === 0) {
        v2[idx.get(p)] -= mu; const r = b * q;
        A2.set(r, (A2.get(r) || 0) + 1);
      }
    } else {
      const e = n / b; let ativo = false;
      for (const [p, a] of f) { const ap = a - (b % p === 0 ? 1 : 0); let q = 1; for (let j = 1; j <= ap; j++) { q *= p; if (q > Uc) { v3[idx.get(p)] += mu; ativo = true; } } }
      if (e > Uc) A3.push({ m: b, k: e, ativo });
    }
  }
  return { f, primos, v1, v2, v3, A1, A2: [...A2.keys()].map(r => ({ m: r, k: n / r })), A3 };
}
function lambdaVec(f) { const v = new Array(f.length).fill(0); if (f.length === 1) v[0] = 1; return v; }

function exato(spf, n, Uc, ppUc) {
  const t = termos(spf, n, Uc, ppUc);
  const L = lambdaVec(t.f);
  const ok = t.primos.every((p, i) => t.v1[i] + t.v2[i] + t.v3[i] === L[i]);
  return { ok, t };
}
// avaliacao em ponto flutuante, independente (definicao de vaughan-identidade.js)
function flutuante(spf, n, Uc) {
  const mu = x => { const f = fatorar(spf, x); let s = 1; for (const [, e] of f) { if (e > 1) return 0; s = -s; } return s; };
  const Lam = x => { if (x < 2) return 0; const f = fatorar(spf, x); return f.length === 1 ? Math.log(f[0][0]) : 0; };
  const divs = x => { const o = []; for (let d = 1; d * d <= x; d++) if (x % d === 0) { o.push(d); if (d * d !== x) o.push(x / d); } return o; };
  const dv = divs(n); let A1 = 0, A2 = 0, A3 = 0;
  for (const b of dv) if (b <= Uc) { A1 += mu(b) * Math.log(n / b); for (const c of divs(n / b)) if (c <= Uc) A2 -= mu(b) * Lam(c); }
  for (const b of dv) if (b > Uc) for (const c of divs(n / b)) if (c > Uc) A3 += mu(b) * Lam(c);
  return Lam(n) - (A1 + A2 + A3);
}

function classificar(par, K) {
  const { m, k } = par;
  const tipoI = m <= K.Uc;
  const tipoII = m >= K.low && m <= K.high && k >= K.low && k <= K.high;
  const tipoII_texto = m >= K.lowT && m <= K.highT && k >= K.lowT && k <= K.highT;
  return { tipoI, tipoII, tipoII_texto };
}

function principal() {
  const args = process.argv.slice(2); const modo = args[0] || "completo";
  const cfg = modo === "rapido" ? { DallMax: 300, tmax: 15, aleat: 5, seed: 1 } : { DallMax: 1200, tmax: 31, aleat: 30, seed: 20261123 };
  const Dsup = Math.pow(8 * cfg.tmax ** 3, 1) + 5, DmaxAle = 100000;
  const DmaxTot = Math.max(Dsup, DmaxAle, 1200) + 1;
  const NMAX = Math.max(40000, Math.floor(2.001 * DmaxTot) + 10);
  const spf = preparar(NMAX);
  const pi = x => { let c = 0; for (let i = 2; i <= x; i++) if (spf[i] === i) c++; return c; };
  const pi4 = pi(10000), pi5 = pi(100000);
  console.log(`ground truth: pi(10^4) = ${pi4} (esperado 1229) ${pi4 === 1229 ? "OK" : "FALHA"}; pi(10^5) = ${pi5} (esperado 9592) ${pi5 === 9592 ? "OK" : "FALHA"}`);
  if (pi4 !== 1229 || pi5 !== 9592) { process.exitCode = 1; return; }
  console.log(`Node ${process.version}; modo=${modo}; NMAX do crivo=${NMAX}`);

  // ---------- PARTE A: reproduz vaughan-identidade.js ----------
  console.log("\n== PARTE A: identidade de vaughan-identidade.js (U=V inteiro, n em (V, 40000]) ==");
  const orig = path.join(__dirname, "vaughan-identidade.js");
  const orig2 = path.join(__dirname, "..", "..", "..", "T-292", "outbox", "codigo", "vaughan-identidade.js");
  const origPath = fs.existsSync(orig) ? orig : (fs.existsSync(orig2) ? orig2 : null);
  let origSaida = "";
  if (origPath) { const r = spawnSync(process.execPath, [origPath], { encoding: "utf8" }); origSaida = r.stdout; console.log(`script original executado de ${path.relative(process.cwd(), origPath)} (exit ${r.status}), ${origSaida.split("\n").length - 1} linhas de saida`); }
  else console.log("script original nao encontrado; comparo so contra a definicao");
  const origErr = {}; for (const m of origSaida.matchAll(/U=V=(\d+):.*?erro max com s=\+1: ([0-9.e+-]+)\s+com s=-1: ([0-9.e+-]+)/g)) origErr[m[1]] = { mais: Number(m[2]), menos: Number(m[3]) };
  let parteAok = true, parteAmax = 0, parteAexatoFalhas = 0;
  for (const U of [3, 5, 10, 20, 30]) {
    const pp = potenciasPrimo(spf, U); let eMax = 0, falhas = 0, cnt = 0;
    for (let n = U + 1; n <= 40000; n++) { const { ok } = exato(spf, n, U, pp); if (!ok) falhas++; const e = Math.abs(flutuante(spf, n, U)); if (e > eMax) eMax = e; cnt++; }
    parteAexatoFalhas += falhas; parteAmax = Math.max(parteAmax, eMax);
    const o = origErr[String(U)]; const dif = o ? Math.abs(eMax - o.mais) : NaN;
    console.log(`U=V=${U}: n testados=${cnt}; vetores exatos: ${falhas} falhas; erro max float = ${eMax.toExponential(3)}${o ? `; original imprimiu ${o.mais.toExponential(3)} (|dif| = ${dif.toExponential(2)})` : ""}`);
    if (falhas > 0 || eMax > 1e-12 || !o || dif > 1e-12) parteAok = false;
  }
  console.log(`PARTE A: ${parteAok ? "REPRODUZ" : "NAO REPRODUZ"} (exatas: ${parteAexatoFalhas} falhas; erro float max = ${parteAmax.toExponential(3)}; limite 1e-12)`);

  // ---------- PARTE B: enumeracao por D ----------
  const Ds = new Set();
  for (let D = 27; D <= cfg.DallMax; D++) Ds.add(D);
  for (let t = 3; t <= cfg.tmax; t++) { for (const d of [-1, 0, 1]) { Ds.add(t ** 3 + d); Ds.add(8 * t ** 3 + d); } }
  let s = cfg.seed >>> 0; const rnd = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
  for (let i = 0; i < cfg.aleat; i++) Ds.add(Math.floor(27 + rnd() * (DmaxAle - 27)));
  const listaD = [...Ds].filter(D => D >= 27).sort((a, b) => a - b);
  console.log(`\n== PARTE B: enumeracao; ${listaD.length} valores de D (todos 27..${cfg.DallMax}; t^3+-1 e 8t^3+-1 para t=3..${cfg.tmax}; ${cfg.aleat} aleatorios <= ${DmaxAle}, seed ${cfg.seed}); D max = ${listaD[listaD.length - 1]} ==`);
  const fam = ["A1", "A2", "A3"];
  function z() { return { pares: 0, ativos: 0, I: 0, II: 0, fora: 0, fora_ativos: 0, foraTexto_ativos: 0, II_so_faixa_tarefa: 0 }; }
  const tot = { A1: z(), A2: z(), A3: z() };
  const subA2 = { r_leq_Uc: 0, r_gt_Uc: 0, r_gt_Uc_em_II: 0, r_gt_Uc_fora_II: 0, r_gt_Uc2: 0 };
  let identFalhas = 0, identN = 0, floatMax = 0, floatN = 0;
  const exFora = []; const todosFora = []; const fora = { alto: 0, baixo: 0, ratioMax: 0, n_le_2D_ativos: 0, n_le_2D_todos: 0 };
  const razoes = { A1_m_sobre_cbrtD_max: 0, A2_r_sobre_D23_max: 0, A2_k_sobre_cbrtD_min: Infinity, A2_k_sobre_D23_max: 0, A3_min_sobre_cbrtD_min: Infinity, A3_max_sobre_D23_max: 0 };
  const porD = [];
  for (const D of listaD) {
    const K = cortes(D); const B = Math.floor(2001 * D / 1000); const pp = potenciasPrimo(spf, K.Uc);
    const loc = { A1: z(), A2: z(), A3: z() }; let idF = 0;
    const cb = Math.cbrt(D), d23 = Math.pow(D, 2 / 3);
    for (let n = D + 1; n <= B; n++) {
      const { ok, t } = exato(spf, n, K.Uc, pp); identN++; if (!ok) { idF++; identFalhas++; }
      if (identN % 50 === 0) { const e = Math.abs(flutuante(spf, n, K.Uc)); floatN++; if (e > floatMax) floatMax = e; }
      const grupos = { A1: t.A1.map(p => ({ ...p, ativo: true })), A2: t.A2.map(p => ({ ...p, ativo: true })), A3: t.A3 };
      for (const F of fam) for (const par of grupos[F]) {
        const c = classificar(par, K); const L = loc[F]; L.pares++; if (par.ativo) L.ativos++;
        const dentro = c.tipoI || c.tipoII; if (c.tipoI) L.I++; else if (c.tipoII) L.II++;
        if (!dentro) {
          L.fora++; if (n <= 2 * D) fora.n_le_2D_todos++;
          const alto = Math.max(par.m, par.k) > K.high, baixo = Math.min(par.m, par.k) < K.low; if (alto) fora.alto++; if (baixo) fora.baixo++;
          const rr = Math.max(par.m, par.k) / (2 * d23); if (rr > fora.ratioMax) fora.ratioMax = rr;
          todosFora.push([D, n, F, par.m, par.k, par.ativo ? 1 : 0, K.Uc, K.low, K.high, K.highT, c.tipoII_texto ? 1 : 0].join(","));
          if (par.ativo) { L.fora_ativos++; if (n <= 2 * D) fora.n_le_2D_ativos++; if (exFora.length < 40) exFora.push({ D, n, F, m: par.m, k: par.k }); }
        }
        if (par.ativo && !c.tipoI && !c.tipoII_texto) L.foraTexto_ativos++;
        if (!c.tipoI && c.tipoII && !c.tipoII_texto) L.II_so_faixa_tarefa++;
        if (F === "A1" && par.m / cb > razoes.A1_m_sobre_cbrtD_max) razoes.A1_m_sobre_cbrtD_max = par.m / cb;
        if (F === "A2") {
          if (par.m / d23 > razoes.A2_r_sobre_D23_max) razoes.A2_r_sobre_D23_max = par.m / d23;
          if (par.k / cb < razoes.A2_k_sobre_cbrtD_min) razoes.A2_k_sobre_cbrtD_min = par.k / cb;
          if (par.k / d23 > razoes.A2_k_sobre_D23_max) razoes.A2_k_sobre_D23_max = par.k / d23;
          if (par.m <= K.Uc) subA2.r_leq_Uc++; else { subA2.r_gt_Uc++; if (c.tipoII) subA2.r_gt_Uc_em_II++; else subA2.r_gt_Uc_fora_II++; }
          if (par.m > K.Uc * K.Uc) subA2.r_gt_Uc2++;
        }
        if (F === "A3") { const mn = Math.min(par.m, par.k) / cb; if (mn < razoes.A3_min_sobre_cbrtD_min) razoes.A3_min_sobre_cbrtD_min = mn; const mx = Math.max(par.m, par.k) / d23; if (mx > razoes.A3_max_sobre_D23_max) razoes.A3_max_sobre_D23_max = mx; }
      }
    }
    for (const F of fam) for (const key of Object.keys(tot[F])) tot[F][key] += loc[F][key];
    porD.push({ D, Uc: K.Uc, low: K.low, high: K.high, idF, loc });
  }
  // "todos os pares" (sem exigir coeficiente != 0), numa amostra de D (indice multiplo de 7)
  const todos = { A2: { pares: 0, fora: 0 }, A3: { pares: 0, fora: 0 } };
  const Damostra = listaD.filter((D, i) => i % 7 === 0);
  for (const D of Damostra) {
    const K = cortes(D); const B = Math.floor(2001 * D / 1000);
    for (let n = D + 1; n <= B; n++) {
      const dv = divisores(fatorar(spf, n));
      for (const { d } of dv) {
        if (d <= K.Uc * K.Uc) { const c = classificar({ m: d, k: n / d }, K); todos.A2.pares++; if (!c.tipoI && !c.tipoII) todos.A2.fora++; }
        if (d > K.Uc && n / d > K.Uc) { const c = classificar({ m: d, k: n / d }, K); todos.A3.pares++; if (!c.tipoI && !c.tipoII) todos.A3.fora++; }
      }
    }
  }
  console.log(`identidade exata por D: ${identN} valores de n, ${identFalhas} falhas; erro float max (1 em 50 n, ${floatN} n, definicao independente) = ${floatMax.toExponential(3)}`);
  for (const F of fam) console.log(`${F}: ${JSON.stringify(tot[F])}`);
  console.log(`fora das faixas da tarefa (todos, ativos ou nao): ${JSON.stringify(fora)} (ratioMax = max(m,k)/(2 D^(2/3)) entre os pares fora)`);
  console.log(`A2 subdivisao: ${JSON.stringify(subA2)}`);
  console.log(`razoes extremas observadas: ${JSON.stringify(razoes)}`);
  console.log(`"todos os pares" (sem exigir coeficiente != 0; ${Damostra.length} valores de D): ${JSON.stringify(todos)}`);
  if (exFora.length) console.log("exemplos fora das faixas (ativos):", JSON.stringify(exFora.slice(0, 20)));
  const foraAtivos = fam.reduce((a, F) => a + tot[F].fora_ativos, 0);
  const foraTexto = fam.reduce((a, F) => a + tot[F].foraTexto_ativos, 0);
  const identOk = parteAok && identFalhas === 0 && floatMax <= 1e-12;
  console.log(`\nRESUMO: pares ativos fora das faixas da tarefa = ${foraAtivos}; todos os pares (amostra) fora = ${todos.A2.fora + todos.A3.fora}; ativos fora da faixa textual de 4.1 = ${foraTexto}; identidade reproduzida = ${identOk}`);
  console.log(`CRITERIO DE MORTE: ${foraAtivos > 0 || !identOk ? "DISPAROU" : "NAO DISPAROU"}`);
  const linhas = ["D,Uc,low,high,ident_falhas," + fam.flatMap(F => [F + "_pares", F + "_I", F + "_II", F + "_fora"]).join(",")];
  for (const r of porD) linhas.push([r.D, r.Uc, r.low, r.high, r.idF, ...fam.flatMap(F => [r.loc[F].pares, r.loc[F].I, r.loc[F].II, r.loc[F].fora])].join(","));
  const dirTab = path.join(__dirname, "..", "tabelas");
  if (fs.existsSync(dirTab)) fs.writeFileSync(path.join(dirTab, "vaughan-faixas-fora.csv"), ["D,n,familia,m,k,ativo,Uc,low,high,highT,dentro_faixa_texto"].concat(todosFora).join("\n") + "\n");
  if (fs.existsSync(dirTab)) fs.writeFileSync(path.join(dirTab, "vaughan-faixas-por-D.csv"), linhas.join("\n") + "\n");
  if (foraAtivos > 0 || !identOk) process.exitCode = 3;
}
if (require.main === module) principal();
module.exports = { cortes, classificar, termos };
