// research-meta
// id: research.tarefas.T-320.outbox.codigo.reexecutar-cota
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-07
// atualizado_em: 2026-12-07
//
// T-320, etapas (3) e (4). Para cada chave da arvore: reconstroi S (com a ordem de degenerescencia recomputada aqui),
// roda T.tetoTheta de theta-escala.js com os parametros de arvore-c1000-reexecutar.js (R 40, K 140, limiar a+1,
// checaCada 10), e depois confere o resultado SEM confiar em choleskyOk de theta-escala.js:
//   (i)   estrutura de M: simetrica, diagonal 1, arestas de G[S] iguais a 1 (B construida aqui a partir do .clq);
//   (ii)  Cholesky propria (mesma ordem de operacoes de choleskyOk, devolvendo L) de A = t·I − M, t = (a+1) − 1e-6·(a+1);
//   (iii) cota a priori do erro de arredondamento (Higham/Rump, derivada no resultado.md) e cota a posteriori:
//         F = L·Lᵀ − A calculado por produto exato (Dekker/Veltkamp) e soma em dupla-dupla, ‖F‖₂ <= max_i Σ_j |F_ij|;
//   (iv)  margem efetiva (a+1) − t contra as duas cotas.
// Usos (da pasta de scripts; LAB = pasta do lab, padrao research/labs/clique-maximo-espacos):
//   REORT=1 ITMAX=3000 LAB=... node reexecutar-cota.js [--cabecalho] chave ...      (uma linha TSV por chave)
//   DENSO=1 REORT=2 JACOBI=1 ITMAX=1500 LAB=... node reexecutar-cota.js chave ...    (nos da epoca do codigo denso)
//   LAB=... node reexecutar-cota.js --controles                                      (controles do instrumento)
'use strict';
function main() {
const fs = require('fs'), path = require('path');
const LAB = process.env.LAB || path.join(__dirname, '..', '..', '..', '..', 'labs', 'clique-maximo-espacos');
const T = require(path.join(LAB, 'experimentos', 'theta-escala.js'));
const U = Math.pow(2, -53);
const gama = k => k * U / (1 - k * U);

// ---------- aritmetica sem erro ----------
function twoSum(a, b) { const s = a + b, bb = s - a; return [s, (a - (s - bb)) + (b - bb)]; }
function split(x) { const c = 134217729 * x, h = c - (c - x); return [h, x - h]; }
function twoProd(x, y) { const p = x * y, [xh, xl] = split(x), [yh, yl] = split(y); return [p, ((xh * yh - p) + xh * yl + xl * yh) + xl * yl]; }

// Cholesky com a mesma ordem de operacoes de choleskyOk; devolve {ok, L (triangulo inferior, em Float64Array m*m), dmin}
function cholesky(Mat, m, t) {
  const A = new Float64Array(m * m); for (let i = 0; i < m * m; i++) A[i] = -Mat[i]; for (let i = 0; i < m; i++) A[i * m + i] += t;
  const A0 = Float64Array.from(A); let dmin = Infinity;
  for (let j = 0; j < m; j++) {
    const oj = j * m; let d = A[oj + j]; for (let k = 0; k < j; k++) d -= A[oj + k] * A[oj + k]; if (!(d > 0)) return { ok: false, j };
    dmin = Math.min(dmin, d); d = Math.sqrt(d); A[oj + j] = d;
    for (let i = j + 1; i < m; i++) { const oi = i * m; let s = A[oi + j]; for (let k = 0; k < j; k++) s -= A[oi + k] * A[oj + k]; A[oi + j] = s / d; }
  }
  return { ok: true, L: A, A0, dmin };
}
// F = L·Lᵀ − A0 (so triangulo inferior de A0 vale; A0 simetrica por construcao), erro de avaliacao ~ 1e-30 relativo
function residuo(L, A0, m) {
  const F = new Float64Array(m * m);
  for (let i = 0; i < m; i++) for (let j = 0; j <= i; j++) {
    let hi = 0, lo = 0; const oi = i * m, oj = j * m;
    for (let k = 0; k <= j; k++) { const [p, e] = twoProd(L[oi + k], L[oj + k]); const [s, e1] = twoSum(hi, p); hi = s; lo += e1 + e; }
    { const [s, e1] = twoSum(hi, -A0[oi + j]); hi = s; lo += e1; }
    F[oi + j] = F[j * m + i] = hi + lo;
  }
  return F;
}
function normaInf(F, m) { let mx = 0; for (let i = 0; i < m; i++) { let s = 0; for (let j = 0; j < m; j++) s += Math.abs(F[i * m + j]); if (s > mx) mx = s; } return mx; }

// ---------- grafo e ordem (recomputados aqui) ----------
function lerGrafo(arq) {
  const L = fs.readFileSync(arq, 'latin1').split(/\r?\n/); let n = 0, adj = null;
  for (const l of L) { if (l.startsWith('p ')) { n = +l.trim().split(/\s+/)[2]; adj = new Uint8Array(n * n); } else if (l.startsWith('e ')) { const t = l.trim().split(/\s+/); const a = +t[1] - 1, b = +t[2] - 1; if (a !== b) adj[a * n + b] = adj[b * n + a] = 1; } }
  return { n, adj };
}
function ordemDegen(n, adj) { const g = new Int32Array(n), vivo = new Uint8Array(n).fill(1), ord = []; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) g[i] += adj[i * n + j];
  for (let k = 0; k < n; k++) { let b = -1; for (let u = 0; u < n; u++) if (vivo[u] && (b < 0 || g[u] < g[b])) b = u; ord.push(b); vivo[b] = 0; for (let u = 0; u < n; u++) if (vivo[u] && adj[b * n + u]) g[u]--; } return ord; }
function noDaChave(chave, n, adj, ord) {
  const pos = new Int32Array(n); ord.forEach((v, i) => pos[v] = i); const p = chave.split('/').map(x => +x - 1);
  let S = []; for (let u = 0; u < n; u++) if (adj[p[0] * n + u] && pos[u] > pos[p[0]]) S.push(u); S.sort((x, y) => pos[x] - pos[y]);
  for (const w of p.slice(1)) { const i = S.indexOf(w); S = S.slice(i + 1).filter(x => adj[w * n + x]); }
  return { S, a: 113 - (p.length - 1) };
}

// ---------- uma chave ----------
const CAB = ['chave', 'm', 'a', 'ambiente', 'certificado_theta', 'cholesky_propria', 'lambda_ritz', 'lambda_tsv', 'it', 'it_tsv', 'M_estrutura_ok', 'livres', 'normaF_M', 'normaInf_M', 'maxabs_M', 'traco_A', 'dmin', 'gama_m1', 'hipotese_m1u_pequeno', 'erro_formacao_diag', 'cota_apriori', 'cota_aposteriori_normaInf_F', 'margem_delta_efetiva', 'razao_margem_apriori', 'razao_margem_aposteriori', 'lambdamax_menor_que', 'ms'];
function umNo(chave, G, ord, tsv) {
  const { S, a } = noDaChave(chave, G.n, G.adj, ord), m = S.length, t0 = Date.now();
  const B = new Uint8Array(m * m); for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) if (i !== j) B[i * m + j] = G.adj[S[i] * G.n + S[j]];
  const ITMAX = +(process.env.ITMAX || 3000);
  const R = T.tetoTheta(B, m, { iter: ITMAX, r: 40, K: 140, limiar: a + 1, checaCada: 10 });
  const Mt = R.M; const lim = a + 1, t = lim - 1e-6 * lim;
  // (i) estrutura de M
  let estr = true, livres = 0, nF = 0, mx = 0; for (let i = 0; i < m; i++) { if (Mt[i * m + i] !== 1) estr = false; for (let j = 0; j < m; j++) { const x = Mt[i * m + j]; if (!Number.isFinite(x)) estr = false; if (x !== Mt[j * m + i]) estr = false; if (i !== j && B[i * m + j] && x !== 1) estr = false; if (i < j && !B[i * m + j]) livres++; nF += x * x; mx = Math.max(mx, Math.abs(x)); } }
  let nInf = 0; for (let i = 0; i < m; i++) { let s = 0; for (let j = 0; j < m; j++) s += Math.abs(Mt[i * m + j]); nInf = Math.max(nInf, s); }
  // (ii) Cholesky propria
  const C = cholesky(Mt, m, t); const okLab = T.choleskyOk(Mt, m, t);
  let tr = NaN, cotaAp = NaN, cotaPo = NaN, errDiag = NaN, hip = false, margem = lim - t, g1 = gama(m + 1), dmin = NaN;
  if (C.ok) {
    dmin = C.dmin; tr = 0; for (let i = 0; i < m; i++) tr += C.A0[i * m + i];
    // erro da formacao de A: so a diagonal, fl(t − 1) contra t − 1 exato (TwoSum), A_ii = -M_ii + t
    const [s, e] = twoSum(t, -1); errDiag = Math.abs(e);
    hip = (m + 1) * U < 0.1;
    cotaAp = errDiag + g1 / (1 - g1) * tr;
    const F = residuo(C.L, C.A0, m); cotaPo = (errDiag + normaInf(F, m)) * (1 + 1e-9) + 1e-25; // folga de seguranca para o arredondamento da propria soma de |F|
  }
  const ambiente = process.env.DENSO ? 'DENSO REORT=' + (process.env.REORT || 2) + ' JACOBI=' + (process.env.JACOBI ? 1 : 0) : 'ESPARSO REORT=' + (process.env.REORT || 2);
  const r = tsv.get(chave) || [];
  return [chave, m, a, ambiente, R.certificadoLimiar, C.ok, R.lamRitz.toFixed(4), r[5], R.it, r[6], estr, livres, Math.sqrt(nF).toExponential(6), nInf.toExponential(6), mx.toFixed(6), tr.toExponential(6), (dmin).toExponential(4), g1.toExponential(4), hip, errDiag.toExponential(3), cotaAp.toExponential(4), cotaPo.toExponential(4), margem.toExponential(6), (margem / cotaAp).toExponential(3), (margem / cotaPo).toExponential(3), (C.ok && cotaPo < margem && cotaAp < margem && estr && okLab === C.ok), Date.now() - t0];
}
function lerTsv() { const mp = new Map(); for (const l of fs.readFileSync(path.join(LAB, 'experimentos', 'arvore-c1000', 'rodada-alvo115.tsv'), 'utf8').split(/\r?\n/)) { const c = l.split('\t'); if (c.length >= 8 && c[0] !== 'chave') mp.set(c[0], c); } return mp; }

// ---------- controles do instrumento ----------
function controles() {
  const rng = T.rng(12345); const saidas = [];
  // C1: residuo em dupla-dupla contra aritmetica exata (BigInt, escala 2^-2200) numa Cholesky pequena
  const m = 14, Mt = new Float64Array(m * m); for (let i = 0; i < m; i++) for (let j = 0; j <= i; j++) { const x = i === j ? 1 : (rng() - 0.5) * 0.6; Mt[i * m + j] = Mt[j * m + i] = x; }
  const C = cholesky(Mt, m, 3); if (!C.ok) throw new Error('controle: Cholesky devia passar');
  const F = residuo(C.L, C.A0, m); const ESC = 2200n;
  const big = x => { if (x === 0) return 0n; const buf = new DataView(new ArrayBuffer(8)); buf.setFloat64(0, x); const b = buf.getBigUint64(0); const e = Number((b >> 52n) & 0x7ffn); let mant = b & 0xfffffffffffffn; let ex; if (e === 0) ex = -1074; else { mant |= 1n << 52n; ex = e - 1075; } const v = mant << (ESC + BigInt(ex)); return (b >> 63n) ? -v : v; };
  let maxRel = 0;
  for (let i = 0; i < m; i++) for (let j = 0; j <= i; j++) { let s = 0n; for (let k = 0; k <= j; k++) s += big(C.L[i * m + k]) * big(C.L[j * m + k]) / (1n << ESC); s -= big(C.A0[i * m + j]);
    const absd = Math.abs(Number((s - big(F[i * m + j])) >> 1100n) * Math.pow(2, -550) * Math.pow(2, -550)); maxRel = Math.max(maxRel, absd / 1e-16); }
  saidas.push(`CONTROLE-C1 residuo dupla-dupla contra BigInt exato (m ${m}): maior |exato − dd| / 1e-16 = ${maxRel.toExponential(3)} (esperado << 1; a escala do residuo e ~1e-16)`);
  // C2: ‖F‖ medido contra a cota a priori (tem de ser menor)
  const tr = (() => { let s = 0; for (let i = 0; i < m; i++) s += C.A0[i * m + i]; return s; })(); const g1 = gama(m + 1);
  saidas.push(`CONTROLE-C2 ‖F‖_inf medido ${normaInf(F, m).toExponential(3)} contra cota a priori γ/(1−γ)·tr ${(g1 / (1 - g1) * tr).toExponential(3)} (esperado: medido < cota)`);
  // C3: Cholesky de t·I − M tem de FALHAR quando t < λ_max(M) (controle negativo do certificado)
  const mm = 40, Ma = new Float64Array(mm * mm).fill(1); const lamMax = mm; // J tem λ_max = mm
  const okAbaixo = cholesky(Ma, mm, mm - 1e-3).ok, okAcima = cholesky(Ma, mm, mm + 1e-3).ok;
  saidas.push(`CONTROLE-C3 M = J (λ_max = ${lamMax}): Cholesky de t·I − M com t = λ_max − 1e-3: ${okAbaixo} (esperado false); com t = λ_max + 1e-3: ${okAcima} (esperado true)`);
  // C4: twoProd e twoSum exatos
  let falhas = 0; for (let k = 0; k < 2000; k++) { const x = (rng() - 0.5) * 100, y = (rng() - 0.5) * 100; const [p, e] = twoProd(x, y); const exato = big(x) * big(y) / (1n << ESC); const soma = big(p) + big(e); if (exato !== soma) falhas++; }
  saidas.push(`CONTROLE-C4 twoProd (p + e = x·y exato, 2000 pares, BigInt): falhas ${falhas} (esperado 0)`);
  // C5: estrutura de M rejeita matriz assimetrica / diagonal diferente de 1 (a checagem usada em umNo)
  const chk = (M, B, m) => { let ok = true; for (let i = 0; i < m; i++) { if (M[i * m + i] !== 1) ok = false; for (let j = 0; j < m; j++) { if (M[i * m + j] !== M[j * m + i]) ok = false; if (i !== j && B[i * m + j] && M[i * m + j] !== 1) ok = false; } } return ok; };
  const Bm = new Uint8Array(9); Bm[1] = Bm[3] = 1; const Mok = Float64Array.from([1, 1, 0.5, 1, 1, 0.2, 0.5, 0.2, 1]); const Mas = Float64Array.from(Mok); Mas[2] = 0.4; const Mar = Float64Array.from(Mok); Mar[1] = Mar[3] = 0.9;
  saidas.push(`CONTROLE-C5 checagem de estrutura: valida ${chk(Mok, Bm, 3)} (esperado true); assimetrica ${chk(Mas, Bm, 3)} (esperado false); aresta != 1 ${chk(Mar, Bm, 3)} (esperado false)`);
  return saidas;
}

const args = process.argv.slice(2);
if (args[0] === '--controles') { for (const l of controles()) console.log(l); }
else {
  if (args[0] === '--cabecalho') { console.log(CAB.join('\t')); args.shift(); }
  if (args.length) { const G = lerGrafo(path.join(LAB, 'dados', 'C1000.9.clq')); const ord = ordemDegen(G.n, G.adj); const tsv = lerTsv(); for (const k of args) console.log(umNo(k, G, ord, tsv).join('\t')); }
}
}
module.exports = { main };
if (require.main === module) main();
