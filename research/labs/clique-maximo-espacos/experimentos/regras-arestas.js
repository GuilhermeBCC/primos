// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.regras-arestas
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
// Procura regras para ARESTAS, no mesmo estilo do rótulo de vértice L_x = produto dos primos de N[x].
// Rótulo de aresta candidato: E_uv = mdc(L_u, L_v). Cada regra é conferida contra força bruta.
//  R1  E_uv = p_u * p_v * (produto dos vizinhos comuns)  ->  Omega(E_uv) - 2 = triângulos que passam por uv
//  R2  soma sobre arestas de (Omega(E_uv) - 2) = 3 * (triângulos do grafo)
//  R3  m(uv) = 2 + maior clique entre os divisores de E_uv / (p_u p_v)    (maior clique que contém uv)
//  R4  Omega(L_u) + Omega(L_v) = Omega(mmc(L_u,L_v)) + Omega(E_uv)        (inclusão-exclusão em números)
//  Duas cores (grafo completo pintado; L^B e L^R por cor; G = produto de todos os primos):
//  R5  L^B_x * L^R_x = p_x * G
//  R6  se uv é azul:  E^B_uv * E^R_uv * Mist_uv = G, com Mist = produto dos vértices "misturados" (azul com um, vermelho com o outro)
//  R7  se uv é azul, trocar uv muda os triângulos monocromáticos em  Omega(E^R_uv) - Omega(E^B_uv) + 2
const SEED = +(process.argv[2] || 1), RODADAS = +(process.argv[3] || 200);
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const r = rng(SEED);
const P = []; for (let k = 2; P.length < 20; k++) if (P.every(p => BigInt(k) % p)) P.push(BigInt(k));
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const omega = (x, n) => { let c = 0; for (let i = 0; i < n; i++) if (x % P[i] === 0n) c++; return c; };
const ok = {}, bad = {}; const check = (k, cond) => { ok[k] = (ok[k] || 0) + 1; if (!cond) bad[k] = (bad[k] || 0) + 1; };

function labels(n, A) { return Array.from({ length: n }, (_, x) => { let L = P[x]; for (let y = 0; y < n; y++) if (A[x][y]) L *= P[y]; return L; }); }
function maxCliqueAmong(n, A, vs) { let best = 0; (function rec(cands, s) { if (s > best) best = s; cands.forEach((v, i) => rec(cands.slice(i + 1).filter(w => A[v][w]), s + 1)); })(vs, 0); return best; }

for (let t = 0; t < RODADAS; t++) {
  const n = 4 + Math.floor(r() * 9), p = 0.3 + 0.6 * r();
  const A = Array.from({ length: n }, () => Array(n).fill(false));
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) A[i][j] = A[j][i] = true;
  const L = labels(n, A);
  let tri = 0; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) for (let c = b + 1; c < n; c++) if (A[a][b] && A[a][c] && A[b][c]) tri++;
  let somaR2 = 0;
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) {
    if (!A[u][v]) continue;
    const E = gcd(L[u], L[v]);
    const comuns = [...Array(n).keys()].filter(w => w !== u && w !== v && A[u][w] && A[v][w]);
    check("R1", E === comuns.reduce((a, w) => a * P[w], P[u] * P[v]) && omega(E, n) - 2 === comuns.length);
    somaR2 += omega(E, n) - 2;
    const divs = [...Array(n).keys()].filter(w => w !== u && w !== v && (E / (P[u] * P[v])) % P[w] === 0n);
    // força bruta: maior subconjunto S contendo u,v que é clique
    let bruto = 2; for (let m = 0; m < 1 << n; m++) { if (!(m >> u & 1 && m >> v & 1)) continue; const S = [...Array(n).keys()].filter(i => m >> i & 1); if (S.every((x, i) => S.every((y, j) => i === j || A[x][y]))) bruto = Math.max(bruto, S.length); }
    check("R3", 2 + maxCliqueAmong(n, A, divs) === bruto);
    const lcm = L[u] * L[v] / E;
    check("R4", omega(L[u], n) + omega(L[v], n) === omega(lcm, n) + omega(E, n));
  }
  check("R2", somaR2 === 3 * tri);

  // duas cores no grafo completo
  const C = Array.from({ length: n }, () => Array(n).fill(0));
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) C[i][j] = C[j][i] = r() < 0.5 ? 0 : 1;
  const Ab = C.map((row, i) => row.map((c, j) => i !== j && c === 0)), Ar = C.map((row, i) => row.map((c, j) => i !== j && c === 1));
  const LB = labels(n, Ab), LR = labels(n, Ar), G = P.slice(0, n).reduce((a, b) => a * b, 1n);
  for (let x = 0; x < n; x++) check("R5", LB[x] * LR[x] === P[x] * G);
  const mono = () => { let m = 0; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) for (let c = b + 1; c < n; c++) if (C[a][b] === C[a][c] && C[a][b] === C[b][c]) m++; return m; };
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) {
    if (C[u][v] !== 0) continue;
    const EB = gcd(LB[u], LB[v]), ER = gcd(LR[u], LR[v]);
    let mist = 1n; for (let w = 0; w < n; w++) if (w !== u && w !== v && C[u][w] !== C[v][w]) mist *= P[w];
    check("R6", EB * ER * mist === G);
    const antes = mono(); C[u][v] = C[v][u] = 1; const depois = mono(); C[u][v] = C[v][u] = 0;
    check("R7", depois - antes === omega(ER, n) - omega(EB, n) + 2);
  }
}
for (const k of Object.keys(ok).sort()) console.log(`${k}: testes=${ok[k]} falhas=${bad[k] || 0}`);
