// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.theta-escala
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-02
// atualizado_em: 2026-12-02
// Marco 1 de research/labs/clique-maximo-espacos/fronteira.md (pedido do Guilherme, 2026-12-02, "Sim, começar aqui"):
// teto de clique pelo theta de Lovász, CERTIFICADO, em vizinhanças de C1000.9 (cerca de 810 a 900 vértices).
//
// O teto. Para G[W] com m vértices, toda matriz simétrica M com M_ii = 1 e M_ab = 1 quando ab é aresta (as entradas das
// não-arestas são livres) satisfaz ω(G[W]) ≤ λ_max(M). Prova em duas linhas: se K é clique e x é o indicador de K,
// então x'Mx = |K|² (todas as entradas de K×K valem 1) e x'x = |K|, logo λ_max(M) ≥ x'Mx / x'x = |K|. O mínimo
// sobre as entradas livres é o theta de Lovász do complemento; aqui não se precisa do mínimo, só de uma M boa.
//
// O certificado. Se (k + 1 − δ)·I − M admite fatoração de Cholesky, ela é definida positiva, λ_max(M) < k + 1 e
// ω(G[W]) ≤ k. A margem δ cobre o arredondamento: δ = 1e-6·(k + 1), muito acima do erro de ordem m·2^-52·‖M‖
// [hipótese — a constante rigorosa (Rump 2006, verificação de positividade) é de memória e NÃO foi conferida; o
// certificado de inteiro só falharia se λ_max caísse a menos de δ de um inteiro].
//
// A otimização. Lanczos com reortogonalização completa dá os r maiores pares de Ritz; o gradiente da versão suavizada
// μ·log Σ exp(λ_i/μ) nas entradas livres é Σ w_i·2·v_i[a]·v_i[b]. Passo normalizado que decai, com melhor M guardada.
// Começo: M = J + y·Ā (Ā = adjacência das não-arestas), com y por busca de seção áurea.
//
// Uso (da pasta experimentos/):
//   node theta-escala.js controle                 grafos pequenos com ω exato por busca
//   node theta-escala.js vertice <v> [iter]       teto em N(v) de C1000.9
//   node theta-escala.js aresta <u> <v> [iter]    teto em N(u) ∩ N(v) de C1000.9
// Vértices numerados como no arquivo DIMACS (1..n).
'use strict';
const fs = require('fs');
const path = require('path');

function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

function lerDimacs(arq) {
  const L = fs.readFileSync(arq, 'utf8').split(/\r?\n/); let n = 0, A = null;
  for (const l of L) {
    if (l.startsWith('p ')) { n = +l.split(/\s+/)[2]; A = new Uint8Array(n * n); }
    else if (l.startsWith('e ')) { const t = l.split(/\s+/); const a = +t[1] - 1, b = +t[2] - 1; if (a !== b) { A[a * n + b] = 1; A[b * n + a] = 1; } }
  }
  return { n, A };
}

// subgrafo induzido: adjacência local m×m
function induzido(A, n, W) { const m = W.length, B = new Uint8Array(m * m); for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) if (i !== j) B[i * m + j] = A[W[i] * n + W[j]]; return B; }

// ---------- álgebra ----------
// Operador esparso (2026-12-03). As entradas livres de M ficam só nas não-arestas, e a diagonal e as arestas valem 1.
// Então M = J + N, com N suportada nas não-arestas: Mx = (Σx)·1 + Nx. Em C1000.9, N tem cerca de 10% das entradas, e o
// produto cabe no cache. A M densa continua sendo a fonte, porque é nela que corre a Cholesky do certificado.
// O operador só acelera o Lanczos. DENSO=1 volta ao produto denso, para comparar.
function operadorEsparso(M, m, livres) {
  const L = livres.length, ini = new Int32Array(m + 1), livre = new Uint8Array(m * m);
  for (const ab of livres) { const a = (ab / m) | 0, b = ab % m; ini[a + 1]++; ini[b + 1]++; livre[ab] = livre[b * m + a] = 1; }
  for (let i = 0; i < m * m; i++) if (!livre[i] && M[i] !== 1) return null; // a forma J + N não vale: fica no denso
  for (let i = 0; i < m; i++) ini[i + 1] += ini[i];
  const col = new Int32Array(2 * L), pe = new Int32Array(2 * L), pos = ini.slice(0, m);
  for (let e = 0; e < L; e++) { const ab = livres[e], a = (ab / m) | 0, b = ab % m; col[pos[a]] = b; pe[pos[a]++] = e; col[pos[b]] = a; pe[pos[b]++] = e; }
  const Nv = new Float64Array(L);
  const op = {
    Nv,
    sync() { for (let e = 0; e < L; e++) Nv[e] = M[livres[e]] - 1; },
    mv(x, y) { let t = 0; for (let j = 0; j < m; j++) t += x[j];
      for (let i = 0; i < m; i++) { let u = t; for (let k = ini[i], f = ini[i + 1]; k < f; k++) u += Nv[pe[k]] * x[col[k]]; y[i] = u; } },
  };
  op.sync(); return op;
}
function matvec(M, m, x, y) { if (M.mv) return M.mv(x, y); for (let i = 0; i < m; i++) { let s = 0; const o = i * m; for (let j = 0; j < m; j++) s += M[o + j] * x[j]; y[i] = s; } }
function jacobiDenso(T, K) { // autovalores e autovetores de matriz simétrica pequena K×K (array de arrays)
  const a = T.map(l => l.slice()), V = Array.from({ length: K }, (_, i) => Array.from({ length: K }, (_, j) => +(i === j)));
  for (let sw = 0; sw < 80; sw++) {
    let off = 0; for (let p = 0; p < K; p++) for (let q = p + 1; q < K; q++) off += a[p][q] * a[p][q]; if (off < 1e-24) break;
    for (let p = 0; p < K; p++) for (let q = p + 1; q < K; q++) {
      if (Math.abs(a[p][q]) < 1e-300) continue;
      const th = (a[q][q] - a[p][p]) / (2 * a[p][q]), t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
      for (let k = 0; k < K; k++) { const akp = a[k][p], akq = a[k][q]; a[k][p] = c * akp - s * akq; a[k][q] = s * akp + c * akq; }
      for (let k = 0; k < K; k++) { const apk = a[p][k], aqk = a[q][k]; a[p][k] = c * apk - s * aqk; a[q][k] = s * apk + c * aqk; }
      for (let k = 0; k < K; k++) { const vkp = V[k][p], vkq = V[k][q]; V[k][p] = c * vkp - s * vkq; V[k][q] = s * vkp + c * vkq; }
    }
  }
  return { val: a.map((l, i) => l[i]), V };
}
// QL implícito com deslocamento na tridiagonal (diagonal d, subdiagonal e), como o tqli/tql2 clássico [relato: de
// memória, NÃO LIDO]. Devolve os autovalores em d e os autovetores nas colunas de z (K×K, linha a linha).
// Entrou em 2026-12-03 no lugar do jacobiDenso dentro do lanczos: o Jacobi sobre a tridiagonal 140×140 custava
// tanto quanto o matvec. A decomposição é a mesma, e só o arredondamento muda.
function tqli(d, e, K, z) {
  const E = new Float64Array(K); for (let i = 0; i < K - 1; i++) E[i] = e[i];
  for (let l = 0; l < K; l++) {
    let it = 0, mm;
    do {
      for (mm = l; mm < K - 1; mm++) { const dd = Math.abs(d[mm]) + Math.abs(d[mm + 1]); if (Math.abs(E[mm]) <= Number.EPSILON * dd) break; }
      if (mm !== l) {
        if (it++ === 100) throw new Error('tqli: muitas iterações');
        let g = (d[l + 1] - d[l]) / (2 * E[l]), r = Math.hypot(g, 1);
        g = d[mm] - d[l] + E[l] / (g + (g >= 0 ? r : -r));
        let s = 1, c = 1, p = 0, i, quebrou = false;
        for (i = mm - 1; i >= l; i--) {
          let f = s * E[i]; const b = c * E[i];
          r = Math.hypot(f, g); E[i + 1] = r;
          if (r === 0) { d[i + 1] -= p; E[mm] = 0; quebrou = true; break; }
          s = f / r; c = g / r; g = d[i + 1] - p; r = (d[i] - g) * s + 2 * c * b; p = s * r; d[i + 1] = g + p; g = c * r - b;
          for (let k = 0; k < K; k++) { const o = k * K; f = z[o + i + 1]; z[o + i + 1] = s * z[o + i] + c * f; z[o + i] = c * z[o + i] - s * f; }
        }
        if (quebrou) continue;
        d[l] -= p; E[l] = g; E[mm] = 0;
      }
    } while (mm !== l);
  }
}
// Lanczos com reortogonalização completa; devolve os r maiores pares de Ritz (valores de Ritz são cotas INFERIORES de λ_max)
// REORT: passadas de reortogonalização completa (padrão 2; 1 foi testada em 2026-12-03).
const REORT = +(process.env.REORT || 2);
function lanczos(M, m, K, r, v0, sorteio) {
  K = Math.min(K, m); const Q = []; const al = [], be = [];
  let q = new Float64Array(m); for (let i = 0; i < m; i++) q[i] = (v0 ? v0[i] : 0) + 1e-3 * (sorteio() - 0.5);
  let nq = Math.hypot(...q); if (!(nq > 0)) { q[0] = 1; nq = 1; } for (let i = 0; i < m; i++) q[i] /= nq;
  const w = new Float64Array(m);
  for (let k = 0; k < K; k++) {
    Q.push(q); matvec(M, m, q, w); let a = 0; for (let i = 0; i < m; i++) a += w[i] * q[i]; al.push(a);
    for (let pass = 0; pass < REORT; pass++) for (const u of Q) { let d = 0; for (let i = 0; i < m; i++) d += w[i] * u[i]; for (let i = 0; i < m; i++) w[i] -= d * u[i]; }
    let b = 0; for (let i = 0; i < m; i++) b += w[i] * w[i]; b = Math.sqrt(b);
    if (k === K - 1 || b < 1e-10) break; be.push(b); const nx = new Float64Array(m); for (let i = 0; i < m; i++) nx[i] = w[i] / b; q = nx;
  }
  const Kk = Q.length, val = Float64Array.from(al), Z = new Float64Array(Kk * Kk); for (let i = 0; i < Kk; i++) Z[i * Kk + i] = 1;
  if (process.env.JACOBI) { // caminho antigo, só para comparar
    const T = Array.from({ length: Kk }, () => Array(Kk).fill(0)); for (let i = 0; i < Kk; i++) { T[i][i] = al[i]; if (i + 1 < Kk) T[i][i + 1] = T[i + 1][i] = be[i]; }
    const J = jacobiDenso(T, Kk); for (let i = 0; i < Kk; i++) { val[i] = J.val[i]; for (let k = 0; k < Kk; k++) Z[k * Kk + i] = J.V[k][i]; }
  } else tqli(val, be, Kk, Z);
  const ord = [...val.keys()].sort((x, y) => val[y] - val[x]).slice(0, Math.min(r, Kk));
  return ord.map(j => { const v = new Float64Array(m); for (let k = 0; k < Kk; k++) { const c = Z[k * Kk + j]; if (c) { const u = Q[k]; for (let i = 0; i < m; i++) v[i] += c * u[i]; } } return { lam: val[j], v }; });
}
// Cholesky em cópia; true se A = t·I − M é definida positiva (sem pivô ≤ 0)
function choleskyOk(M, m, t) {
  const A = new Float64Array(m * m); for (let i = 0; i < m * m; i++) A[i] = -M[i]; for (let i = 0; i < m; i++) A[i * m + i] += t;
  for (let j = 0; j < m; j++) {
    const oj = j * m; let d = A[oj + j]; for (let k = 0; k < j; k++) d -= A[oj + k] * A[oj + k]; if (!(d > 0)) return false; d = Math.sqrt(d); A[oj + j] = d;
    for (let i = j + 1; i < m; i++) { const oi = i * m; let s = A[oi + j]; for (let k = 0; k < j; k++) s -= A[oi + k] * A[oj + k]; A[oi + j] = s / d; }
  }
  return true;
}
function certificar(M, m, palpite) { // menor k inteiro com Cholesky de (k+1−δ)I − M ok
  let k = Math.max(0, Math.floor(palpite)); const delta = k => 1e-6 * (k + 1);
  while (!choleskyOk(M, m, k + 1 - delta(k))) k++;
  while (k > 0 && choleskyOk(M, m, k - delta(k - 1))) k--;
  return k;
}

// ---------- tetos combinatórios e ω exato (controles) ----------
function dsatur(B, m) { const cor = new Int32Array(m).fill(-1); let kmax = 0; const sat = Array.from({ length: m }, () => new Set()); const grau = new Int32Array(m); for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) grau[i] += B[i * m + j];
  for (let p = 0; p < m; p++) { let v = -1; for (let u = 0; u < m; u++) if (cor[u] < 0 && (v < 0 || sat[u].size > sat[v].size || (sat[u].size === sat[v].size && grau[u] > grau[v]))) v = u;
    let c = 0; while (sat[v].has(c)) c++; cor[v] = c; kmax = Math.max(kmax, c + 1); for (let u = 0; u < m; u++) if (B[v * m + u]) sat[u].add(c); }
  return kmax; }
function omegaExato(B, m) { let best = 0;
  function rec(t, P) { if (!P.length) { if (t > best) best = t; return; }
    const cl = []; for (const v of P) { let c = 0; while (cl[c] && cl[c].some(u => B[v * m + u])) c++; (cl[c] = cl[c] || []).push(v); }
    const o = []; cl.forEach((x, c) => x.forEach(v => o.push([v, c + 1])));
    for (let i = o.length - 1; i >= 0; i--) { const [v, c] = o[i]; if (t + c <= best) return; rec(t + 1, o.slice(0, i).map(z => z[0]).filter(u => B[v * m + u])); } }
  rec(0, [...Array(m).keys()]); return best; }
function cliqueGuloso(B, m, sorteio, voltas = 50) { const grau = new Int32Array(m); for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) grau[i] += B[i * m + j]; let best = 0;
  for (let s = 0; s < voltas; s++) { const ord = [...Array(m).keys()].map(i => [i, grau[i] + 30 * sorteio()]).sort((x, y) => y[1] - x[1]).map(z => z[0]); const C = []; for (const v of ord) if (C.every(u => B[u * m + v])) C.push(v); best = Math.max(best, C.length); }
  return best; }

// ---------- o teto pelo theta ----------
// CRESCE: o passo multiplica por isto a cada melhora (1 = passo só decai). Mudado de 1 para 1.15 em 2026-12-02,
// depois que N(1) de C1000.9 desceu só 0.6 por 25 iterações com passo fixo 0.5.
const CRESCE = +(process.env.CRESCE || 1.15);
// MUMIN: piso da suavização (2026-12-02: sem piso o μ caiu a 6e-5 e o gradiente ficou só no maior autovetor).
const MUMIN = +(process.env.MUMIN || 0);
// M0: matriz de partida (pula a seção áurea). limiar: para assim que a Cholesky certifica λ_max < limiar (parada antecipada).
function tetoTheta(B, m, { iter = 400, r = +(process.env.R || 12), K = +(process.env.K || 90), semente = 1, log = false, M0 = null, limiar = null, checaCada = 10, passo0 = 0.5 } = {}) {
  const sorteio = rng(semente), t0 = Date.now();
  const livres = []; for (let a = 0; a < m; a++) for (let b = a + 1; b < m; b++) if (!B[a * m + b]) livres.push(a * m + b);
  const M = new Float64Array(m * m).fill(1);
  if (!livres.length) return { m, livres: 0, teto: m, lamRitz: m, iter: 0, ms: 0 };
  if (M0) { M.set(M0); return otimizar(M, m, livres, sorteio, t0, { iter, r, K, log, limiar, checaCada, passo0 }); }
  const poeY = y => { for (const ab of livres) { const a = (ab / m) | 0, b = ab % m; M[ab] = 1 + y; M[b * m + a] = 1 + y; } };
  const opA = process.env.DENSO ? null : operadorEsparso(M, m, livres);
  const lamTopo = (Kk = 60) => { if (opA) opA.sync(); return lanczos(opA || M, m, Kk, 1, null, sorteio)[0].lam; };
  // seção áurea em y ∈ [−2m, 0] para M = J + y·Ā (o teto vale para qualquer y)
  let lo = -2 * m, hi = 0; const g = (Math.sqrt(5) - 1) / 2; let x1 = hi - g * (hi - lo), x2 = lo + g * (hi - lo); poeY(x1); let f1 = lamTopo(); poeY(x2); let f2 = lamTopo();
  for (let k = 0; k < 40 && hi - lo > 1e-3; k++) { if (f1 < f2) { hi = x2; x2 = x1; f2 = f1; x1 = hi - g * (hi - lo); poeY(x1); f1 = lamTopo(); } else { lo = x1; x1 = x2; f1 = f2; x2 = lo + g * (hi - lo); poeY(x2); f2 = lamTopo(); } }
  const y0 = (lo + hi) / 2; poeY(y0);
  return otimizar(M, m, livres, sorteio, t0, { iter, r, K, log, limiar, checaCada, passo0, y0 });
}
function otimizar(M, m, livres, sorteio, t0, { iter, r, K, log, limiar, checaCada, passo0, y0 = null }) {
  let melhorM = Float64Array.from(M), melhorLam = Infinity, lamInicial = null, v0 = null;
  const op = process.env.DENSO ? null : operadorEsparso(M, m, livres);
  let passo = passo0, mu = 0.5, semMelhora = 0, ultimaChecagem = -1e9, nCheca = 0, msCheca = 0;
  for (let it = 1; it <= iter; it++) {
    const ritz = lanczos(op || M, m, K, r, v0, sorteio); const l1 = ritz[0].lam; v0 = ritz[0].v; if (lamInicial === null) lamInicial = l1;
    if (l1 < melhorLam - 1e-9) { melhorLam = l1; melhorM.set(M); semMelhora = 0; passo *= CRESCE; } else if (++semMelhora >= 15) { M.set(melhorM); if (op) op.sync(); passo *= 0.5; mu = Math.max(mu * 0.5, MUMIN); semMelhora = 0; if (passo < 1e-4) break; continue; }
    let Z = 0; const w = ritz.map(p => { const e = Math.exp((p.lam - l1) / mu); Z += e; return e; }).map(e => e / Z);
    const grad = new Float64Array(livres.length); let nrm = 0;
    for (let e = 0; e < livres.length; e++) { const ab = livres[e], a = (ab / m) | 0, b = ab % m; let s = 0; for (let i = 0; i < ritz.length; i++) if (w[i] > 1e-6) s += w[i] * ritz[i].v[a] * ritz[i].v[b]; grad[e] = 2 * s; nrm += 2 * grad[e] * grad[e]; }
    nrm = Math.sqrt(nrm); if (!(nrm > 0)) break;
    for (let e = 0; e < livres.length; e++) { const ab = livres[e], a = (ab / m) | 0, b = ab % m; const d = passo * grad[e] / nrm; M[ab] -= d; M[b * m + a] -= d; if (op) op.Nv[e] -= d; }
    if (limiar !== null && melhorLam < limiar && it - ultimaChecagem >= checaCada) { ultimaChecagem = it; nCheca++; const tq = Date.now(); const ok = choleskyOk(melhorM, m, limiar - 1e-6 * limiar); msCheca += Date.now() - tq; if (ok) return { m, livres: livres.length, y0, lamInicial, lamRitz: melhorLam, certificadoLimiar: true, it, nCheca, msOtim: Date.now() - t0, msCheca, M: melhorM }; }
    if (log && it % 25 === 0) console.log(`  it ${it} λ1(Ritz) ${l1.toFixed(4)} melhor ${melhorLam.toFixed(4)} passo ${passo.toExponential(2)} mu ${mu.toExponential(2)} ${(Date.now() - t0)} ms`);
  }
  if (limiar !== null) { const ok = choleskyOk(melhorM, m, limiar - 1e-6 * limiar); return { m, livres: livres.length, y0, lamInicial, lamRitz: melhorLam, certificadoLimiar: ok, it: iter, nCheca: nCheca + 1, msOtim: Date.now() - t0, msCheca, M: melhorM }; }
  const tc = Date.now(); const teto = certificar(melhorM, m, melhorLam);
  return { m, livres: livres.length, y0, lamInicial, lamRitz: melhorLam, teto, msOtim: tc - t0, msCert: Date.now() - tc, M: melhorM };
}

// ---------- Burer–Monteiro com Lagrangiano aumentado (2026-12-03) ----------
// Primal do mesmo theta: maximizar |Σ_a v_a|² com Σ_a |v_a|² = 1 e v_a·v_b = 0 em cada não-aresta ab de G[W]
// (X = VVᵀ, posto r) [relato: forma de Burer–Monteiro, de memória, NÃO LIDO]. Pela condição de otimalidade
// (y0·I − (J − Y/2))·V = 0, os multiplicadores dão a matriz do teto: M = J nas arestas e na diagonal e 1 − y_ab/2 nas
// não-arestas. A M sai daí e o certificado continua sendo a Cholesky (o primal não é usado como prova de nada).
// Cada avaliação custa O(|não-arestas|·r), sem autovalor.
function bmTheta(B, m, { r = +(process.env.BMR || 40), sigma0 = 10, externas = 60, internas = 400, semente = 3, log = false } = {}) {
  const sorteio = rng(semente), t0 = Date.now();
  const Fa = [], Fb = []; for (let a = 0; a < m; a++) for (let b = a + 1; b < m; b++) if (!B[a * m + b]) { Fa.push(a); Fb.push(b); }
  const P = Fa.length, fa = Int32Array.from(Fa), fb = Int32Array.from(Fb), yF = new Float64Array(P), cP = new Float64Array(P);
  const N = m * r, V = new Float64Array(N); for (let i = 0; i < N; i++) V[i] = (sorteio() - 0.5) * Math.sqrt(12 / (m * r));
  // partida sem viés para uma direção: a partida em e1 caía no indicador de um clique (primal = ω exato)
  let y0 = 0, sigma = sigma0; const s = new Float64Array(r);
  function fg(x, g) { // L e gradiente
    s.fill(0); let nv = 0; for (let a = 0; a < m; a++) { const o = a * r; for (let k = 0; k < r; k++) { s[k] += x[o + k]; nv += x[o + k] * x[o + k]; } }
    const c0 = nv - 1; let ss = 0; for (let k = 0; k < r; k++) ss += s[k] * s[k];
    let L = -ss + y0 * c0 + 0.5 * sigma * c0 * c0; const k0 = 2 * (y0 + sigma * c0);
    for (let a = 0; a < m; a++) { const o = a * r; for (let k = 0; k < r; k++) g[o + k] = -2 * s[k] + k0 * x[o + k]; }
    for (let p = 0; p < P; p++) { const oa = fa[p] * r, ob = fb[p] * r; let d = 0; for (let k = 0; k < r; k++) d += x[oa + k] * x[ob + k]; cP[p] = d; L += yF[p] * d + 0.5 * sigma * d * d; const c = yF[p] + sigma * d; for (let k = 0; k < r; k++) { g[oa + k] += c * x[ob + k]; g[ob + k] += c * x[oa + k]; } }
    return L;
  }
  function lbfgs(x, maxIt) { // L-BFGS com Armijo
    const mem = 8, S = [], Y = [], g = new Float64Array(N), gn = new Float64Array(N), d = new Float64Array(N), xn = new Float64Array(N); let f = fg(x, g);
    for (let it = 0; it < maxIt; it++) {
      d.set(g); const al = []; for (let i = S.length - 1; i >= 0; i--) { let rho = 0, sd = 0; for (let j = 0; j < N; j++) { rho += Y[i][j] * S[i][j]; sd += S[i][j] * d[j]; } const a = sd / rho; al[i] = [a, rho]; for (let j = 0; j < N; j++) d[j] -= a * Y[i][j]; }
      if (S.length) { const i = S.length - 1; let yy = 0, sy = 0; for (let j = 0; j < N; j++) { yy += Y[i][j] * Y[i][j]; sy += S[i][j] * Y[i][j]; } const gam = sy / yy; for (let j = 0; j < N; j++) d[j] *= gam; } else { let gg = 0; for (let j = 0; j < N; j++) gg += g[j] * g[j]; const sc = 1e-2 / Math.sqrt(gg + 1e-300); for (let j = 0; j < N; j++) d[j] *= sc; }
      for (let i = 0; i < S.length; i++) { let yd = 0; for (let j = 0; j < N; j++) yd += Y[i][j] * d[j]; const b = yd / al[i][1]; for (let j = 0; j < N; j++) d[j] += S[i][j] * (al[i][0] - b); }
      let gd = 0; for (let j = 0; j < N; j++) gd += g[j] * d[j]; if (!(gd > 0)) { S.length = 0; Y.length = 0; continue; }
      let t = 1, fn; for (let ls = 0; ls < 30; ls++) { for (let j = 0; j < N; j++) xn[j] = x[j] - t * d[j]; fn = fg(xn, gn); if (fn <= f - 1e-4 * t * gd) break; t *= 0.5; }
      const sv = new Float64Array(N), yv = new Float64Array(N); let gnn = 0; for (let j = 0; j < N; j++) { sv[j] = xn[j] - x[j]; yv[j] = gn[j] - g[j]; gnn += gn[j] * gn[j]; }
      x.set(xn); g.set(gn); const df = f - fn; f = fn; let sy = 0; for (let j = 0; j < N; j++) sy += sv[j] * yv[j]; if (sy > 1e-12) { S.push(sv); Y.push(yv); if (S.length > mem) { S.shift(); Y.shift(); } }
      if (Math.sqrt(gnn) < 1e-7 || Math.abs(df) < 1e-12 * Math.max(1, Math.abs(f))) break;
    }
    return f;
  }
  // Para pelo par primal-dual: a M dos multiplicadores tem λ_max(M) ≥ θ ≥ primal; a distância entre os dois mede o
  // que falta. (Antes parava na viabilidade, e os multiplicadores ainda não tinham convergido.)
  const montaM = () => { const M = new Float64Array(m * m).fill(1); for (let p = 0; p < P; p++) { const v = 1 - yF[p] / 2; M[fa[p] * m + fb[p]] = v; M[fb[p] * m + fa[p]] = v; } return M; };
  let inviaPrev = Infinity, prim = 0, melhor = { lam: Infinity, M: null }; const sl = rng(semente + 1), tolGap = +(process.env.BMGAP || 1e-3);
  for (let out = 0; out < externas; out++) {
    lbfgs(V, internas); const g = new Float64Array(N); fg(V, g);
    let nv = 0; for (let i = 0; i < N; i++) nv += V[i] * V[i]; const c0 = nv - 1; let inv = c0 * c0; for (let p = 0; p < P; p++) inv += cP[p] * cP[p]; inv = Math.sqrt(inv);
    let ss = 0; for (let k = 0; k < r; k++) ss += s[k] * s[k]; prim = ss / nv;
    y0 += sigma * c0; for (let p = 0; p < P; p++) yF[p] += sigma * cP[p];
    const M = montaM(); const lam = lanczos(M, m, Math.min(m, 100), 1, null, sl)[0].lam; if (lam < melhor.lam) melhor = { lam, M };
    if (log) console.log(`  BM externa ${out} | primal ${prim.toFixed(4)} | λ_max(M) Ritz ${lam.toFixed(4)} | inviabilidade ${inv.toExponential(2)} | σ ${sigma} | ${Date.now() - t0} ms`);
    if (lam - prim < tolGap * Math.max(1, prim) && inv < 1e-5) break;
    if (inv > 0.25 * inviaPrev && sigma < 1e6) sigma *= 4; inviaPrev = inv;
  }
  return { M: melhor.M, lamRitz: melhor.lam, primal: prim, y0, livres: P, ms: Date.now() - t0 };
}

// ---------- modos ----------
module.exports = { rng, lerDimacs, induzido, lanczos, choleskyOk, certificar, dsatur, omegaExato, cliqueGuloso, tetoTheta };
if (require.main === module) {
const modo = process.argv[2] || 'controle';
if (modo === 'controle') {
  const casos = [];
  { const m = 5, B = new Uint8Array(25); for (let i = 0; i < 5; i++) { const j = (i + 1) % 5; B[i * 5 + j] = B[j * 5 + i] = 1; } casos.push(['C5 (ϑ = √5 ≈ 2.236 [relato])', B, m]); }
  for (const [n, p, s] of [[40, 0.9, 1], [40, 0.9, 2], [60, 0.9, 3], [60, 0.8, 4], [80, 0.9, 5]]) { const r0 = rng(1000 + s), B = new Uint8Array(n * n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r0() < p) B[i * n + j] = B[j * n + i] = 1; casos.push([`G(${n};${p}) semente ${s}`, B, n]); }
  for (const [nome, B, m] of casos) {
    const R = tetoTheta(B, m, { iter: 300 }); const w = omegaExato(B, m), d = dsatur(B, m);
    console.log(`CONTROLE ${nome}: ω exato ${w} | dsatur ${d} | λ inicial ${R.lamInicial === null ? '-' : R.lamInicial.toFixed(4)} | λ Ritz final ${R.lamRitz.toFixed(4)} | teto certificado ${R.teto} | ok(ω ≤ teto ≤ dsatur) ${w <= R.teto && R.teto <= d} | ${R.msOtim + R.msCert} ms`);
  }
} else if (modo === 'vertice' || modo === 'aresta') {
  const { n, A } = lerDimacs(path.join(__dirname, '..', 'dados', 'C1000.9.clq'));
  let W, rotulo, extra;
  if (modo === 'vertice') { const v = +process.argv[3] - 1; W = []; for (let u = 0; u < n; u++) if (A[v * n + u]) W.push(u); rotulo = `N(${v + 1})`; extra = 1; }
  else { const u = +process.argv[3] - 1, v = +process.argv[4] - 1; if (!A[u * n + v]) throw new Error('não é aresta'); W = []; for (let x = 0; x < n; x++) if (A[u * n + x] && A[v * n + x]) W.push(x); rotulo = `N(${u + 1})∩N(${v + 1})`; extra = 2; }
  const iter = +(process.argv[modo === 'vertice' ? 4 : 5] || 300);
  const B = induzido(A, n, W), m = W.length; const t0 = Date.now(); const d = dsatur(B, m), tD = Date.now() - t0; const g = cliqueGuloso(B, m, rng(7));
  console.log(`C1000.9 ${rotulo}: m = ${m} vértices, dsatur ${d} (${tD} ms), clique guloso ${g}`);
  const R = tetoTheta(B, m, { iter, log: true });
  console.log(`RESULTADO ${rotulo}: m ${m} | não-arestas livres ${R.livres} | y0 ${R.y0.toFixed(4)} | λ inicial ${R.lamInicial.toFixed(4)} | λ Ritz final ${R.lamRitz.toFixed(4)} | teto certificado ω(G[W]) ≤ ${R.teto} | logo clique que contém ${modo === 'vertice' ? 'o vértice' : 'a aresta'} ≤ ${R.teto + extra} | dsatur ${d} | otimização ${R.msOtim} ms | certificado ${R.msCert} ms`);
} else if (modo === 'cadeia') {
  // Arestas u–v1, u–v2, ... em sequência, cada uma partindo da matriz global Mg (n×n) que guarda as entradas já
  // otimizadas nas arestas anteriores. Para em cada aresta assim que a Cholesky certifica λ_max < LIMIAR.
  // Uso: node theta-escala.js cadeia <u> <quantas> [LIMIAR=113] [iterMax=800]
  const { n, A } = lerDimacs(path.join(__dirname, '..', 'dados', 'C1000.9.clq'));
  const u = +process.argv[3] - 1, quantas = +(process.argv[4] || 10), LIM = +(process.argv[5] || 113), itMax = +(process.argv[6] || 800);
  const viz = []; for (let v = 0; v < n; v++) if (A[u * n + v]) viz.push(v);
  const Mg = new Float64Array(n * n); let iniciada = false; const t00 = Date.now(); let nOk = 0, somaIt = 0;
  for (let q = 0; q < Math.min(quantas, viz.length); q++) {
    const v = viz[q]; const W = []; for (let x = 0; x < n; x++) if (A[u * n + x] && A[v * n + x]) W.push(x); const m = W.length; const B = induzido(A, n, W);
    const t0 = Date.now(); let R;
    if (!iniciada) { R = tetoTheta(B, m, { iter: itMax, r: +(process.env.R || 40), K: +(process.env.K || 140), limiar: LIM }); for (let i = 0; i < n * n; i++) Mg[i] = 1 + R.y0; for (let i = 0; i < n; i++) Mg[i * n + i] = 1; iniciada = true; }
    else { const M0 = new Float64Array(m * m); for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) M0[i * m + j] = B[i * m + j] || i === j ? 1 : Mg[W[i] * n + W[j]];
      R = tetoTheta(B, m, { iter: itMax, r: +(process.env.R || 40), K: +(process.env.K || 140), limiar: LIM, M0, passo0: +(process.env.PASSO0 || 2) }); }
    for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) if (i !== j && !B[i * m + j]) Mg[W[i] * n + W[j]] = R.M[i * m + j];
    if (R.certificadoLimiar) { nOk++; somaIt += R.it; }
    console.log(`CADEIA aresta ${u + 1}-${v + 1}: m ${m} | λ de partida ${R.lamInicial.toFixed(4)} | λ Ritz ${R.lamRitz.toFixed(4)} | certificado λ_max < ${LIM}: ${R.certificadoLimiar} | iterações ${R.it} | checagens ${R.nCheca} | ${Date.now() - t0} ms`);
  }
  console.log(`CADEIA FIM: ${nOk} certificadas de ${Math.min(quantas, viz.length)} | iterações médias nas certificadas ${nOk ? (somaIt / nOk).toFixed(1) : '-'} | total ${Date.now() - t00} ms`);
} else if (modo === 'bm-controle' || modo === 'bm-aresta') {
  // Teto por Burer–Monteiro + certificado por Cholesky. Uso: node theta-escala.js bm-controle | bm-aresta <u> <v>
  const casos = [];
  if (modo === 'bm-controle') {
    { const m = 5, B = new Uint8Array(25); for (let i = 0; i < 5; i++) { const j = (i + 1) % 5; B[i * 5 + j] = B[j * 5 + i] = 1; } casos.push(['C5', B, m]); }
    for (const [n, p, s] of [[40, 0.9, 1], [40, 0.9, 2], [60, 0.9, 3], [60, 0.8, 4], [80, 0.9, 5]]) { const r0 = rng(1000 + s), B = new Uint8Array(n * n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r0() < p) B[i * n + j] = B[j * n + i] = 1; casos.push([`G(${n};${p}) semente ${s}`, B, n]); }
  } else {
    const { n, A } = lerDimacs(path.join(__dirname, '..', 'dados', 'C1000.9.clq')); const u = +process.argv[3] - 1, v = +process.argv[4] - 1;
    const W = []; for (let x = 0; x < n; x++) if (A[u * n + x] && A[v * n + x]) W.push(x); casos.push([`C1000.9 N(${u + 1})∩N(${v + 1})`, induzido(A, n, W), W.length]);
  }
  for (const [nome, B, m] of casos) {
    const R = bmTheta(B, m, { log: modo === 'bm-aresta' }); const lam = lanczos(R.M, m, Math.min(m, 140), 1, null, rng(5))[0].lam;
    const tc = Date.now(); const teto = certificar(R.M, m, lam); const msC = Date.now() - tc;
    const w = m <= 80 ? omegaExato(B, m) : null, d = dsatur(B, m);
    console.log(`BM ${nome}: m ${m} | primal ${R.primal.toFixed(4)} | λ_max(M) Ritz ${lam.toFixed(4)} | teto certificado ${teto} | ω exato ${w === null ? '-' : w} | dsatur ${d} | ok ${w === null ? '-' : (w <= teto && teto <= d)} | BM ${R.ms} ms | Cholesky ${msC} ms`);
  }
} else if (modo === 'restricao') {
  // Otimiza M_u em N(u) uma vez; para cada vizinho v, mede λ_max(M_u restrita a N(u) ∩ N(v)) por Lanczos e, nas que
  // ficam abaixo do LIMIAR, confere por Cholesky. Uma restrição principal de M_u continua tendo 1 na diagonal e nas
  // arestas, então também é teto válido para ω(N(u) ∩ N(v)).
  // Uso: node theta-escala.js restricao <u> [iter=1500] [LIMIAR=113] [quantasCholesky=all]
  const { n, A } = lerDimacs(path.join(__dirname, '..', 'dados', 'C1000.9.clq'));
  const u = +process.argv[3] - 1, iter = +(process.argv[4] || 1500), LIM = +(process.argv[5] || 113), maxCh = +(process.argv[6] || 1e9);
  const Nu = []; for (let x = 0; x < n; x++) if (A[u * n + x]) Nu.push(x); const mu_ = Nu.length; const Bu = induzido(A, n, Nu);
  const t0 = Date.now(); const R = tetoTheta(Bu, mu_, { iter, r: +(process.env.R || 40), K: +(process.env.K || 140) });
  console.log(`RESTRICAO N(${u + 1}): m ${mu_} | λ Ritz ${R.lamRitz.toFixed(4)} | teto certificado ${R.teto} | ${Date.now() - t0} ms`);
  const pos = new Map(Nu.map((x, i) => [x, i])); const sorteio = rng(11); const lams = []; let nCh = 0, nOk = 0, msCh = 0; const t1 = Date.now();
  for (const v of Nu) {
    const idx = Nu.filter(x => x !== v && A[v * n + x]).map(x => pos.get(x)); const m = idx.length; const S = new Float64Array(m * m);
    for (let i = 0; i < m; i++) { const oi = idx[i] * mu_; for (let j = 0; j < m; j++) S[i * m + j] = R.M[oi + idx[j]]; }
    const lam = lanczos(S, m, 80, 1, null, sorteio)[0].lam; let ok = null;
    if (lam < LIM && nCh < maxCh) { const tq = Date.now(); ok = choleskyOk(S, m, LIM - 1e-6 * LIM); msCh += Date.now() - tq; nCh++; if (ok) nOk++; }
    lams.push([v + 1, m, lam, ok]);
  }
  lams.sort((a, b) => a[2] - b[2]); const q = p => lams[Math.min(lams.length - 1, Math.floor(p * lams.length))][2].toFixed(4);
  console.log(`RESTRICAO arestas de ${u + 1}: ${lams.length} | λ Ritz restrita: min ${q(0)} p10 ${q(0.1)} p50 ${q(0.5)} p90 ${q(0.9)} max ${q(0.9999)} | abaixo de ${LIM} pelo Ritz: ${lams.filter(z => z[2] < LIM).length} | Cholesky feitas ${nCh}, certificadas ${nOk} (${msCh} ms) | varredura ${Date.now() - t1} ms`);
} else throw new Error('modo desconhecido: ' + modo);
}
