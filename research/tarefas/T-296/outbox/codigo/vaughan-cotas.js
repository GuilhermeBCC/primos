// research-meta
// id: COD-T-296-VAUGHAN-COTAS
// tipo_documento: investigacao.codigo
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (cientista-t296)
// criado_em: 2026-11-23
//
// PRE-REGISTRO (gravado antes da primeira execucao; as definicoes tambem estao no manifesto de montagem de T-296).
//  Definicoes (RES-T-292 4.1, copiadas): U = V = D^(1/3) real; b <= U <=> b^3 <= D; c <= V <=> c^3 <= D (inteiros).
//    A = D; B = floor(2001 D / 1000); n em (D, B].
//    c(r)    = soma_{bc=r, b<=U, c<=V} mu(b) Lambda(c)
//    beta(e) = soma_{c|e, c>V} Lambda(c)
//    A1: b<=U, k com bk em (A,B], peso mu(b) log k
//    A2: r<=floor(D^(2/3)) (r^3 <= D^2), k com rk em (A,B], peso -c(r)
//    A3: b>U, e>V, be em (A,B], peso mu(b) beta(e)
//  (a) r em 1..floor(D^(2/3)): |c(r)| <= log r + 1e-12            (todos os r, nao so os ativos)
//  (b) e em 1..B:               |beta(e)| <= log e + 1e-12         (todos os e)
//  (c) todo n em (D,B]: coef(psi(x/n)) do lado esquerdo = Lambda(n) = soma dos tres lados direitos, em vetor
//      inteiro de coeficientes de log p (log p sao Q-linearmente independentes: igualdade de vetores <=> igualdade real)
//  (d) par ativo (coeficiente != 0): A3 com b em (U, B/V] e e em (V, B/U]; A2 com r^3 <= D^2.
//      Para A2 enumera-se TODO divisor r de n (nao so r <= D^(2/3)) e exige-se: r > D^(2/3) => nenhuma parcela (b,c).
//      b <= B/V <=> D b^3 <= B^3  <=> b^3 <= floor(B^3/D): limite por BigInt, conferido.
//  Dominio: D = 27..3000 todos; mais 10^4, 10^5, 123456, 999999, 10^6.  Tolerancia 1e-12 so nas desigualdades com log.
//  Criterio de morte (literal de tarefa.md): dispara se (a), (b), (c) ou (d) falhar em qualquer D.
//  CONTROLES POSITIVOS (devem FALHAR; se algum nao falhar o verificador e invalido):
//    sinalA2 (sinal de A2 trocado), cortaA2 (r < D^(2/3)/2 no indice de A2), aMeio (limite de (a) = 0,5 log r),
//    bMeio (limite de (b) = 0,5 log e), faixaA3 (b em (U, B/(2V)] em vez de (U, B/V]).
//  Rigor: R2.  Nao exercita: nada alem de (a)-(d); nao exercita as cotas de soma de 4.2-4.3.
"use strict";
const fs = require("node:fs"), path = require("node:path");
const TOL = 1e-12;

function icbrt(N) { // maior x com x^3 <= N (BigInt)
  if (N < 0n) throw new Error("neg");
  let lo = 0n, hi = 1n; while (hi * hi * hi <= N) hi *= 2n;
  while (lo + 1n < hi) { const m = (lo + hi) / 2n; if (m * m * m <= N) lo = m; else hi = m; }
  return lo;
}
function preparar(NMAX) { const spf = new Int32Array(NMAX + 1); for (let i = 2; i <= NMAX; i++) if (!spf[i]) for (let j = i; j <= NMAX; j += i) if (!spf[j]) spf[j] = i; return spf; }
let SPF;
function fat(n) { const ps = [], es = []; while (n > 1) { const p = SPF[n]; let e = 0; while (n % p === 0) { n = (n / p) | 0; e++; } ps.push(p); es.push(e); } return { ps, es }; }
function mu(x) { let s = 1; while (x > 1) { const p = SPF[x]; x = (x / p) | 0; if (x % p === 0) return 0; s = -s; } return s; }
function lambdaPrimo(c) { if (c < 2) return 0; const p = SPF[c]; let x = c; while (x % p === 0) x = (x / p) | 0; return x === 1 ? p : 0; } // p se c = p^j, senao 0
function divisoresExp(ps, es) { // [{d, mu, ex}] ex alinhado com ps
  let L = [{ d: 1, mu: 1, ex: ps.map(() => 0) }];
  for (let i = 0; i < ps.length; i++) { const N = []; for (const x of L) { let pw = 1; for (let j = 0; j <= es[i]; j++) { const ex = x.ex.slice(); ex[i] = j; N.push({ d: x.d * pw, mu: j === 0 ? x.mu : (j === 1 ? -x.mu : 0), ex }); pw *= ps[i]; } } L = N; }
  return L;
}
// c(r) pela definicao: soma sobre divisores c de r, c^3<=D (c<=Ub), b=r/c, b<=Ub, Lambda(c)!=0 -> coef de log p += mu(b).
// devolve {termos: numero de pares (b,c) admissiveis com Lambda(c)!=0 (mu(b) qualquer), vec: Map p->k}
function cdef(r, Ub) {
  const { ps, es } = fat(r); const vec = new Map(); let termos = 0;
  for (const { d: c } of divisoresExp(ps, es)) {
    if (c < 2 || c > Ub) continue;
    const b = r / c; if (b > Ub) continue;
    const p = lambdaPrimo(c); if (!p) continue;
    termos++; const m = mu(b); if (m !== 0) vec.set(p, (vec.get(p) || 0) + m);
  }
  for (const [p, k] of [...vec]) if (k === 0) vec.delete(p);
  return { termos, vec };
}
// beta(e) pela definicao: soma sobre c=p^j | e, c > V (c > Ub) de log p -> m_p = #{j : p^j | e, p^j > Ub}
function betaVec(ps, exE, Ub) { const m = new Array(ps.length).fill(0); for (let i = 0; i < ps.length; i++) { let q = 1; for (let j = 1; j <= exE[i]; j++) { q *= ps[i]; if (q > Ub) m[i]++; } } return m; }

function limites(D, M) {
  const d = BigInt(D), B = Math.floor(2001 * D / 1000);
  if (BigInt(B) !== (2001n * d) / 1000n) throw new Error("B inconsistente");
  const Ub = Number(icbrt(d));                              // b<=U <=> b<=Ub
  const R2 = Number(icbrt(d * d));                          // r<=D^(2/3) <=> r^3<=D^2
  const Bb = BigInt(B);
  const b3 = Number(icbrt((Bb * Bb * Bb) / d));             // b<=B/V <=> D b^3 <= B^3 <=> b^3 <= floor(B^3/D)
  // conferencias exatas dos limites
  const c3 = x => BigInt(x) ** 3n;
  if (!(c3(Ub) <= d && d < c3(Ub + 1))) throw new Error("Ub");
  if (!(c3(R2) <= d * d && d * d < c3(R2 + 1))) throw new Error("R2");
  if (!(d * c3(b3) <= Bb ** 3n && Bb ** 3n < d * c3(b3 + 1))) throw new Error("b3");
  let R2cut = R2; if (M.cortaA2) { R2cut = Number(icbrt((d * d - 1n) / 8n)); while (8n * c3(R2cut + 1) < d * d) R2cut++; while (R2cut > 0 && 8n * c3(R2cut) >= d * d) R2cut--; } // maior r com 8 r^3 < D^2
  let b3chk = b3; if (M.faixaA3) { b3chk = Number(icbrt((Bb * Bb * Bb) / (8n * d))); } // B/(2V)
  return { B, Ub, R2, b3, R2cut, b3chk };
}

function verificarD(D, M) {
  const L = limites(D, M), { B, Ub, R2, R2cut, b3chk } = L;
  const cfact = M.sinalA2 ? -1 : 1;
  const out = { D, B, Ub, R2, b3: L.b3, a_viol: 0, a_excesso_max: -Infinity, a_justo: 0, a_termwise_viol: 0, b_viol: 0, b_excesso_max: -Infinity, b_justo: 0, b_termwise_viol: 0,
    n: 0, c_falhas: 0, c_float_max: 0, c_float_n: 0, d_A3_viol: 0, d_A2_viol: 0, d_A2_r_gt_cota_com_termos: 0, A3_ativos: 0, A2_ativos: 0,
    A3_b_min: Infinity, A3_b_max: 0, A3_e_min: Infinity, A3_e_max: 0, A2_r_max: 0 };
  // ---- (a)
  const cache = new Array(R2 + 1);
  for (let r = 1; r <= R2; r++) {
    const { vec } = cdef(r, Ub); cache[r] = vec;
    let val = 0; for (const [p, k] of vec) val += k * Math.log(p);
    const lim = (M.aMeio ? 0.5 : 1) * Math.log(r);
    const exc = Math.abs(val) - lim; if (exc > out.a_excesso_max) out.a_excesso_max = exc;
    if (exc > TOL) out.a_viol++; if (exc > -1e-9 && !M.aMeio) out.a_justo++;
    const { ps, es } = fat(r); for (const [p, k] of vec) { const i = ps.indexOf(p); if (i < 0 || Math.abs(k) > es[i]) out.a_termwise_viol++; }
  }
  // ---- (b): todo e em 1..B
  for (let e = 1; e <= B; e++) {
    const { ps, es } = fat(e); const m = betaVec(ps, es, Ub); let val = 0;
    for (let i = 0; i < ps.length; i++) { val += m[i] * Math.log(ps[i]); if (m[i] > es[i]) out.b_termwise_viol++; }
    const lim = (M.bMeio ? 0.5 : 1) * Math.log(e); const exc = Math.abs(val) - lim; if (exc > out.b_excesso_max) out.b_excesso_max = exc;
    if (exc > TOL) out.b_viol++; if (exc > -1e-9 && !M.bMeio) out.b_justo++;
  }
  // ---- (c) e (d): todo n em (D,B]
  for (let n = D + 1; n <= B; n++) {
    out.n++;
    if (!(n > Ub)) throw new Error("n<=V");
    const { ps, es } = fat(n), K = ps.length, divs = divisoresExp(ps, es);
    const vL = new Array(K).fill(0); if (K === 1) vL[0] = 1;                       // Lambda(n)
    const v1 = new Array(K).fill(0), v2 = new Array(K).fill(0), v3 = new Array(K).fill(0);
    for (const { d: b, mu: mb, ex } of divs) {
      // A1: b <= U, mu(b) log(n/b)
      if (b <= Ub && mb !== 0) for (let i = 0; i < K; i++) v1[i] += mb * (es[i] - ex[i]);
      // A2: r | n. peso -c(r) se r<=R2 (indice de 4.1); r>R2 nao tem parcela (b,c)
      { const r = b;
        if (r <= R2) {
          const vec = cache[r];
          if (r <= R2cut) for (const [p, k] of vec) v2[ps.indexOf(p)] -= cfact * k;
          if (vec.size > 0) { out.A2_ativos++; if (r > out.A2_r_max) out.A2_r_max = r; if (!(r <= R2)) out.d_A2_viol++; }
        } else {
          const { termos, vec } = cdef(r, Ub);
          if (termos > 0) out.d_A2_r_gt_cota_com_termos++;
          if (vec.size > 0) { out.d_A2_viol++; out.A2_ativos++; }
        }
      }
      // A3: b > U, e = n/b > V
      if (b > Ub) {
        const e = n / b;
        if (e > Ub) {
          const exE = es.map((x, i) => x - ex[i]); const m = betaVec(ps, exE, Ub);
          const ativo = mb !== 0 && m.some(x => x > 0);
          for (let i = 0; i < K; i++) v3[i] += mb * m[i];
          if (ativo) {
            out.A3_ativos++;
            if (b < out.A3_b_min) out.A3_b_min = b; if (b > out.A3_b_max) out.A3_b_max = b; if (e < out.A3_e_min) out.A3_e_min = e; if (e > out.A3_e_max) out.A3_e_max = e;
            if (!(b > Ub && b <= b3chk) || !(e > Ub && e <= b3chk)) out.d_A3_viol++;
          }
        }
      }
    }
    let falha = false; for (let i = 0; i < K; i++) if (v1[i] + v2[i] + v3[i] !== vL[i]) falha = true;
    if (falha) out.c_falhas++;
    // controle independente em ponto flutuante (definicoes literais, sem vetores), 1 em 25 n
    if (n % 25 === 0) out.c_float_max = Math.max(out.c_float_max, Math.abs(flut(n, D, Ub, R2, cfact))), out.c_float_n++;
  }
  return out;
}
function lam(x) { const p = lambdaPrimo(x); return p ? Math.log(p) : 0; }
function flut(n, D, Ub, R2, cfact) { // LD - LE por definicao, em float
  const dv = []; for (let d = 1; d * d <= n; d++) if (n % d === 0) { dv.push(d); if (d * d !== n) dv.push(n / d); }
  let A1 = 0, A2 = 0, A3 = 0;
  for (const b of dv) if (b <= Ub) A1 += mu(b) * Math.log(n / b);
  for (const r of dv) if (r <= R2) { let c = 0; for (let b = 1; b <= Ub; b++) if (r % b === 0 && r / b <= Ub) c += mu(b) * lam(r / b); A2 -= cfact * c; }
  for (const b of dv) if (b > Ub) { const e = n / b; if (e > Ub) { let be = 0; for (const c of dv) if (e % c === 0 && c > Ub) be += lam(c); A3 += mu(b) * be; } }
  return lam(n) - (A1 + A2 + A3);
}

const CSV = [];
function agg(res, rotulo) {
  const s = { rotulo, nD: res.length };
  for (const k of ["a_viol", "a_justo", "a_termwise_viol", "b_viol", "b_justo", "b_termwise_viol", "n", "c_falhas", "c_float_n", "d_A3_viol", "d_A2_viol", "d_A2_r_gt_cota_com_termos", "A3_ativos", "A2_ativos"]) s[k] = res.reduce((a, r) => a + r[k], 0);
  s.a_excesso_max = Math.max(...res.map(r => r.a_excesso_max)); s.b_excesso_max = Math.max(...res.map(r => r.b_excesso_max)); s.c_float_max = Math.max(...res.map(r => r.c_float_max));
  s.D_com_falha_a = res.filter(r => r.a_viol).length; s.D_com_falha_b = res.filter(r => r.b_viol).length; s.D_com_falha_c = res.filter(r => r.c_falhas).length; s.D_com_falha_d = res.filter(r => r.d_A3_viol || r.d_A2_viol || r.d_A2_r_gt_cota_com_termos).length;
  return s;
}
const fmt = x => typeof x === "number" && !Number.isInteger(x) ? x.toExponential(3) : String(x);

function principal() {
  const modo = process.argv[2] || "completo";
  const NMAX = Math.floor(2001 * 1000000 / 1000) + 10;
  SPF = preparar(NMAX);
  let pi4 = 0, pi5 = 0, pi6 = 0, psi6 = 0; for (let i = 2; i <= 1000000; i++) { if (SPF[i] === i) { pi6++; if (i <= 100000) pi5++; if (i <= 10000) pi4++; } const p = lambdaPrimo(i); if (p) psi6 += Math.log(p); }
  console.log(`ground truth: pi(10^4)=${pi4} (1229) pi(10^5)=${pi5} (9592) pi(10^6)=${pi6} (78498) psi(10^6)/10^6=${(psi6 / 1e6).toFixed(5)} (aprox 1,0000)`);
  if (pi4 !== 1229 || pi5 !== 9592 || pi6 !== 78498 || Math.abs(psi6 / 1e6 - 1) > 5e-4) { console.log("GROUND TRUTH FALHOU"); process.exitCode = 1; return; }
  console.log(`Node ${process.version}; modo=${modo}; crivo ate ${NMAX}`);
  const dirTab = path.join(__dirname, "..", "tabelas");
  const SEM = { sinalA2: 0, cortaA2: 0, aMeio: 0, bMeio: 0, faixaA3: 0 };
  if (modo === "controles") {
    const Ds = []; for (let D = 27; D <= 700; D++) Ds.push(D);
    const normal = agg(Ds.map(D => verificarD(D, SEM)), "normal");
    console.log(`normal (D 27..700): a_viol=${normal.a_viol} b_viol=${normal.b_viol} c_falhas=${normal.c_falhas} d_viol=${normal.d_A3_viol + normal.d_A2_viol}`);
    let todos = true; const obrig = { sinalA2: "c_falhas", cortaA2: "c_falhas", aMeio: "a_viol", bMeio: "b_viol", faixaA3: "d_A3_viol" };
    for (const m of Object.keys(obrig)) { const s = agg(Ds.map(D => verificarD(D, { ...SEM, [m]: 1 })), m); const ok = s[obrig[m]] > 0; todos = todos && ok; console.log(`CONTROLE ${m}: ${obrig[m]} = ${s[obrig[m]]} em ${s["D_com_falha_" + obrig[m][0] ]} D de ${Ds.length}  -> ${ok ? "FALHOU como devia (verificador pega o erro)" : "NAO FALHOU (verificador invalido)"}`); }
    console.log(`CONTROLES: ${todos && normal.a_viol + normal.b_viol + normal.c_falhas === 0 ? "TODOS OK" : "INVALIDO"}`);
    if (!todos) process.exitCode = 4; return;
  }
  const Ds = []; for (let D = 27; D <= 3000; D++) Ds.push(D);
  if (modo === "completo" || modo === "grandes") for (const D of [10000, 100000, 123456, 999999, 1000000]) Ds.push(D);
  const lista = modo === "grandes" ? Ds.filter(D => D > 3000) : (modo === "pequeno" ? Ds.filter(D => D <= 3000) : Ds);
  const res = []; const t0 = Date.now();
  for (const D of lista) { const r = verificarD(D, SEM); res.push(r); if (D > 3000) console.log(`D=${D}: n=${r.n} a_viol=${r.a_viol} b_viol=${r.b_viol} c_falhas=${r.c_falhas} d_A3=${r.d_A3_viol} d_A2=${r.d_A2_viol} A3_ativos=${r.A3_ativos} A2_ativos=${r.A2_ativos} b_ativo em [${r.A3_b_min},${r.A3_b_max}] (U<b<=${r.b3}, Ub=${r.Ub}) e_ativo em [${r.A3_e_min},${r.A3_e_max}] r_ativo_max=${r.A2_r_max} (R2=${r.R2}) a_exc_max=${fmt(r.a_excesso_max)} b_exc_max=${fmt(r.b_excesso_max)} tempo=${((Date.now() - t0) / 1000).toFixed(0)}s`); }
  const s = agg(res, modo);
  console.log(`\nRESUMO (${modo}): ${s.nD} valores de D (${lista[0]}..${lista[lista.length - 1]}); n total = ${s.n}`);
  console.log(`(a) r<=floor(D^(2/3)): violacoes = ${s.a_viol}; maior |c(r)|-log r = ${fmt(s.a_excesso_max)}; r com igualdade (<1e-9 de folga) = ${s.a_justo}; termwise |k_p|<=v_p(r) violado = ${s.a_termwise_viol}`);
  console.log(`(b) e<=B: violacoes = ${s.b_viol}; maior |beta(e)|-log e = ${fmt(s.b_excesso_max)}; e com igualdade (<1e-9) = ${s.b_justo}; termwise m_p<=v_p(e) violado = ${s.b_termwise_viol}`);
  console.log(`(c) n em (D,B]: ${s.n} n; vetores exatos com LE != LD: ${s.c_falhas} (D afetados: ${s.D_com_falha_c}); float independente (${s.c_float_n} n): max|LE-LD| = ${fmt(s.c_float_max)}`);
  console.log(`(d) pares ativos: A3 ${s.A3_ativos} (fora de (U,B/V]x(V,B/U]: ${s.d_A3_viol}); A2 ${s.A2_ativos} (com r>D^(2/3): ${s.d_A2_viol}); divisores r>D^(2/3) com alguma parcela (b,c): ${s.d_A2_r_gt_cota_com_termos}`);
  const morte = s.a_viol > 0 || s.b_viol > 0 || s.c_falhas > 0 || s.c_float_max > TOL || s.d_A3_viol > 0 || s.d_A2_viol > 0 || s.d_A2_r_gt_cota_com_termos > 0;
  console.log(`CRITERIO DE MORTE: ${morte ? "DISPAROU" : "NAO DISPAROU"}`);
  const cab = "D,B,Ub,R2,b3,n,a_viol,a_excesso_max,a_justo,b_viol,b_excesso_max,b_justo,c_falhas,c_float_max,d_A3_viol,d_A2_viol,A3_ativos,A2_ativos,A3_b_min,A3_b_max,A3_e_min,A3_e_max,A2_r_max";
  const csv = [cab].concat(res.map(r => [r.D, r.B, r.Ub, r.R2, r.b3, r.n, r.a_viol, r.a_excesso_max, r.a_justo, r.b_viol, r.b_excesso_max, r.b_justo, r.c_falhas, r.c_float_max, r.d_A3_viol, r.d_A2_viol, r.A3_ativos, r.A2_ativos, r.A3_b_min, r.A3_b_max, r.A3_e_min, r.A3_e_max, r.A2_r_max].join(","))).join("\n") + "\n";
  if (fs.existsSync(dirTab)) fs.writeFileSync(path.join(dirTab, `cotas-por-D-${modo}.csv`), csv);
  if (morte) process.exitCode = 3;
}
if (require.main === module) principal();
module.exports = { verificarD, cdef };
