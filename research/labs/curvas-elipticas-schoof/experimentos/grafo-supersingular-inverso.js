// research-meta
// id: research.labs.curvas-elipticas-schoof.experimentos.grafo-supersingular-inverso
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-03
// atualizado_em: 2026-12-03
// Ponte com inverso: curva E/Q de condutor primo p  <->  p  <->  grafo supersingular de 2-isogenias X_p sobre F_{p^2} (método dos grafos de Mestre).
// Teste 1: a_2(E) é raiz do polinômio característico da matriz de adjacência (com multiplicidade das raízes de Phi_2) de X_p?
// Teste 2: p -> polinômio característico de X_p é injetivo para os primos testados? (empírico, sem prova)
// Uso: node grafo-supersingular-inverso.js [pMax=300]
'use strict';
const PMAX = Number(process.argv[2] || 300);
const primos = n => { const r = []; for (let i = 2; i <= n; i++) { let ok = true; for (let d = 2; d * d <= i; d++) if (i % d === 0) { ok = false; break; } if (ok) r.push(i); } return r; };

function grafoSS(p) {
  const mod = x => ((x % p) + p) % p;
  let r = -1; { const sq = new Set(); for (let x = 1; x < p; x++) sq.add(x * x % p); r = p - 1; if (p % 4 !== 3) { for (let n = 2; n < p; n++) if (!sq.has(n)) { r = n; break; } } }
  const add = (u, v) => [mod(u[0] + v[0]), mod(u[1] + v[1])];
  const sub = (u, v) => [mod(u[0] - v[0]), mod(u[1] - v[1])];
  const mul = (u, v) => [mod(u[0] * v[0] + r * u[1] * v[1]), mod(u[0] * v[1] + u[1] * v[0])];
  const sc = (k, u) => [mod(k * u[0]), mod(k * u[1])];
  const cst = k => [mod(Number(((BigInt(k) % BigInt(p)) + BigInt(p)) % BigInt(p))), 0];
  const iz = u => u[0] === 0 && u[1] === 0;
  const key = u => u[0] * p + u[1];
  // vértice inicial: j em F_p com traço 0
  const sq = new Int8Array(p); for (let x = 1; x < p; x++) sq[x * x % p] = 1;
  const leg = v => { v = mod(v); return v === 0 ? 0 : sq[v] ? 1 : -1; };
  let j0 = -1;
  for (let j = 0; j < p && j0 < 0; j++) {
    let A, B; if (j === 0) { A = 0; B = 1; } else if (j === 1728 % p) { A = p - 1; B = 0; } else { const k = mod(1728 - j); A = mod(3 * j * k); B = mod(2 * j * k % p * k); }
    let s = 0; for (let x = 0; x < p; x++) s += leg(x * x % p * x + A * x + B); if (s === 0) j0 = j;
  }
  const vertices = [[j0, 0]], idx = new Map([[key([j0, 0]), 0]]), arestas = [];
  const K = [cst(1488), cst(162000), cst(40773375), cst(8748000000), cst(157464000000000)];
  for (let i = 0; i < vertices.length; i++) {
    const X = vertices[i], X2 = mul(X, X), X3 = mul(X2, X);
    const c2 = sub(add(sc(-1, X2), mul(K[0], X)), K[1]);
    const c1 = add(add(mul(K[0], X2), mul(K[2], X)), K[3]);
    const c0 = sub(add(sub(X3, mul(K[1], X2)), mul(K[3], X)), K[4]);
    let poly = [[1, 0], c2, c1, c0]; const raizes = [];
    for (let a = 0; a < p; a++) for (let b = 0; b < p; b++) {
      const Y = [a, b]; const ev = () => { let v = poly[0]; for (let t = 1; t < poly.length; t++) v = add(mul(v, Y), poly[t]); return v; };
      while (poly.length > 1 && iz(ev())) { raizes.push(Y); const q = [poly[0]]; for (let t = 1; t < poly.length - 1; t++) q.push(add(poly[t], mul(Y, q[t - 1]))); poly = q; }
    }
    if (raizes.length !== 3) throw new Error(`p=${p}: vértice ${X} tem ${raizes.length} raízes em F_p², esperado 3`);
    for (const Y of raizes) { const kY = key(Y); if (!idx.has(kY)) { idx.set(kY, vertices.length); vertices.push(Y); } arestas.push([i, idx.get(kY)]); }
  }
  const n = vertices.length, M = Array.from({ length: n }, () => Array(n).fill(0));
  for (const [i, k] of arestas) M[i][k]++;
  return { n, M };
}

function charpoly(M) { // Faddeev–LeVerrier, BigInt exato; devolve coef [1, c1, ..., cn] de det(xI - M)
  const n = M.length, I = (i, j) => (i === j ? 1n : 0n), A = M.map(r => r.map(BigInt));
  let Mk = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => I(i, j))); const c = [1n];
  for (let k = 1; k <= n; k++) {
    const AM = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => { let s = 0n; for (let t = 0; t < n; t++) s += A[i][t] * Mk[t][j]; return s; }));
    let tr = 0n; for (let i = 0; i < n; i++) tr += AM[i][i];
    const ck = -tr / BigInt(k); c.push(ck);
    Mk = AM.map((r, i) => r.map((v, j) => v + ck * I(i, j)));
  }
  return c;
}
const avalia = (c, x) => c.reduce((s, ck) => s * BigInt(x) + ck, 0n);

function a2(w) { // w=[a1,a2,a3,a4,a6]; #E(F_2) = 1 + soluções afins
  let N = 1; for (let x = 0; x < 2; x++) for (let y = 0; y < 2; y++) {
    const l = (y * y + w[0] * x * y + w[2] * y) % 2, r = (x * x * x + w[1] * x * x + w[3] * x + w[4]) % 2; if (((l - r) % 2 + 2) % 2 === 0) N++;
  } return 2 + 1 - N;
}
const CURVAS = { 11: [[0, -1, 1, -10, -20], '11a1'], 17: [[1, -1, 1, -1, -14], '17a1'], 19: [[0, 1, 1, -9, -15], '19a1'], 37: [[0, 0, 1, -1, 0], '37a1'], 43: [[0, 1, 1, 0, 0], '43a1'], 53: [[1, -1, 1, 0, 0], '53a1'], 61: [[1, 0, 0, -2, 1], '61a1'], 79: [[1, 1, 1, -2, 0], '79a1'], 83: [[1, 1, 1, 1, 0], '83a1'], 89: [[1, 1, 1, -1, 0], '89a1'] };
const CURVAS_EXTRA = [[37, [0, 1, 1, -23, -50], '37b1']];

const porP = new Map(), vistos = new Map(); const colisoes = [];
for (const p of primos(PMAX).filter(p => p > 3)) {
  const { n, M } = grafoSS(p); const cp = charpoly(M); porP.set(p, { n, cp });
  const chave = cp.join(','); if (vistos.has(chave)) colisoes.push([vistos.get(chave), p]); else vistos.set(chave, p);
}
console.log(`T2: primos 5..${PMAX}: ${porP.size} grafos; polinômios característicos iguais para primos distintos: ${colisoes.length}`, colisoes.slice(0, 10));
console.log('T1: a_2(E) é raiz do polinômio característico de X_p ?');
const lista = Object.entries(CURVAS).map(([p, [w, nome]]) => [Number(p), w, nome]).concat(CURVAS_EXTRA);
for (const [p, w, nome] of lista) {
  if (!porP.has(p)) continue; const { n, cp } = porP.get(p), a = a2(w);
  const raizesInt = []; for (let x = -3; x <= 3; x++) if (avalia(cp, x) === 0n) raizesInt.push(x);
  console.log(`  p=${p} ${nome}: a_2=${a}  vértices=${n}  raízes inteiras em [-3,3] do charpoly=[${raizesInt}]  ${raizesInt.includes(a) ? 'CONFERE' : 'NAO CONFERE'}`);
}
// controle negativo real: a_2 da curva de condutor p' testado contra X_p com p != p'  (taxa de falso "CONFERE")
let cruz = 0, falsos = 0;
for (const [pc, w] of lista) for (const [p, { cp }] of porP) { if (p === pc || p < 11) continue; cruz++; if (avalia(cp, a2(w)) === 0n) falsos++; }
console.log(`controle cruzado: ${cruz} pares (curva de condutor p' contra X_p, p != p', p >= 11); ${falsos} dão raiz por acaso`);
