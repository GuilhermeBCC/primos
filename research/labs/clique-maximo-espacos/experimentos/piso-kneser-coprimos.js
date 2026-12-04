// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.piso-kneser-coprimos
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-03
// atualizado_em: 2026-12-03
// Pedido do Guilherme (2026-12-03): atacar o piso de Kneser K(m,2) e dos coprimos 1..n na codificação A1.
// Prova em piso-kneser-coprimos-2026-12-03.md. Este script confere, sem substituir a prova:
//  1. a conta final: min sobre b de (m − b) + ⌈(m − 3)·C(b,2)/6⌉ é m − 1 para 6 ≤ m ≤ 400 (e quanto dá em m = 4, 5);
//  2. cada passo da prova em codificações A1 reais de K(m,2) (colorações gulosas aleatórias + cobertura gulosa, e a
//     construção k − 1), conferidas pelo mdc: todo primo pequeno é estrela ou triângulo; Σ_{i∈B} e_i ≥ C(b,2);
//     U_i ≥ e_i(m − 3)/2 e U_i coberto só por triângulos pequenos; k ≥ a + ⌈Σ U_i / 3⌉ ≥ cota;
//  3. que {p_i·p_j : i < j ≤ m} induz K(m,2) no grafo dos coprimos 1..n quando p_{m−1}·p_m ≤ n, e a tabela piso/teto.
// Uso: node piso-kneser-coprimos.js
'use strict';
const { exata } = require('./a1-coloracao-primos-grandes.js');
const { gulosaAleatoria, coberturaConjuntos, codifica } = require('./cobertura-melhor.js');

const C2 = x => x * (x - 1) / 2;
const cota = m => { let best = Infinity, arg = -1; for (let b = 0; b <= m; b++) { const v = (m - b) + Math.ceil((m - 3) * C2(b) / 6 - 1e-9); if (v < best) { best = v; arg = b; } } return { best, arg }; };

// ---------- 1. a conta ----------
console.log('1. cota(m) = min_b (m − b) + ⌈(m − 3)·C(b,2)/6⌉');
const linhas = []; let falhas = 0;
for (let m = 4; m <= 400; m++) { const { best, arg } = cota(m); if (m <= 12 || m % 50 === 0) linhas.push(`   m=${m}: cota ${best} (b=${arg}), m − 1 = ${m - 1}`); if (m >= 6 && best !== m - 1) falhas++; }
console.log(linhas.join('\n'));
console.log(`   cota = m − 1 em todo 6 ≤ m ≤ 400: ${falhas === 0 ? 'sim' : 'NÃO (' + falhas + ' falhas)'}`);

// ---------- 2. os passos da prova em codificações reais ----------
const kneser = m => { const E = []; for (let i = 0; i < m; i++) for (let j = i + 1; j < m; j++) E.push([i, j]);
  const n = E.length, A = Array.from({ length: n }, () => new Uint8Array(n));
  for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) if (a !== b && !E[a].some(x => E[b].includes(x))) A[a][b] = 1;
  const idx = new Map(E.map((e, v) => [e[0] + ',' + e[1], v])); const id = (i, j) => idx.get(Math.min(i, j) + ',' + Math.max(i, j));
  return { E, n, A, id }; };
const comum = (E, S) => { let c = new Set(E[S[0]]); for (const v of S.slice(1)) c = new Set(E[v].filter(x => c.has(x))); return [...c]; };

function passos(m, cores, peq) {
  const { E, n, A, id } = kneser(m);
  if (!exata(n, A, codifica(n, cores, peq).V)) return { ok: false, motivo: 'codificação não exata' };
  const cor = Array(n).fill(-1); cores.forEach((I, c) => I.forEach(v => { cor[v] = c; }));
  // primos pequenos: estrela (≥ 2 elementos com elemento comum) ou triângulo
  const estrelaEm = new Set(); const tri = [];
  for (const S of peq) { if (S.length < 2) continue; const c = comum(E, S);
    if (c.length === 1) estrelaEm.add(c[0]);
    else if (S.length === 3 && new Set(S.flatMap(v => E[v])).size === 3) tri.push(S);
    else return { ok: false, motivo: 'primo pequeno que não é estrela nem triângulo' }; }
  // d_i = folhas das cores-estrela em i com ≥ 2 elementos
  const d = Array(m).fill(0);
  for (const I of cores) { if (I.length < 2) continue; const c = comum(E, I); if (c.length === 1) d[c[0]] += I.length; }
  const B = [...Array(m).keys()].filter(i => !estrelaEm.has(i)), a = m - B.length, e = d.map(x => m - 1 - x);
  const somaE = B.reduce((s, i) => s + e[i], 0); if (somaE < C2(B.length)) return { ok: false, motivo: 'Σ e_i < C(b,2)' };
  let somaU = 0;
  for (const i of B) { let U = 0;
    for (let j = 0; j < m; j++) for (let k = j + 1; k < m; k++) { if (j === i || k === i) continue; const u = id(i, j), w = id(i, k);
      if (cor[u] === cor[w]) continue; U++;
      if (!tri.some(S => S.includes(u) && S.includes(w))) return { ok: false, motivo: `par (${E[u]}),(${E[w]}) em B não coberto por triângulo pequeno` }; }
    if (U < e[i] * (m - 3) / 2) return { ok: false, motivo: `U_${i} = ${U} < e_i(m−3)/2` }; somaU += U; }
  const k = peq.length, cotaPassos = a + Math.ceil(somaU / 3);
  if (tri.length < Math.ceil(somaU / 3) || k < cotaPassos || cotaPassos < cota(m).best) return { ok: false, motivo: 'contagem final' };
  return { ok: true, k, a, b: B.length, tri: tri.length };
}

console.log('\n2. passos da prova em codificações A1 reais de K(m,2)');
for (const m of [5, 6, 7, 8, 9, 10, 12]) {
  const { E, n, A } = kneser(m); let ok = 0, tot = 0, kmin = Infinity; const motivos = new Set(); const bs = new Set();
  const estrela = i => E.map((x, v) => x.includes(i) ? v : -1).filter(v => v >= 0);
  const ultima = estrela(m - 1), coresK1 = [ultima, ...[...Array(n).keys()].filter(v => !ultima.includes(v)).map(v => [v])];
  const casos = [[coresK1, Array.from({ length: m - 1 }, (_, i) => estrela(i))]];
  for (let t = 0; t < 40; t++) { const cores = gulosaAleatoria(n, A); casos.push([cores, coberturaConjuntos(n, A, cores)]); }
  // casos com b ≥ 2 forçado (a cobertura gulosa só produz b ≤ 1): estrelas pequenas só nos centros 0..m−b−1; nos centros
  // de B, cada par (ij, ik) que a coloração não cobre ganha o triângulo pequeno {ij, ik, jk}
  for (const b of [2, 3, Math.floor(m / 2), m]) for (let t = 0; t < 5; t++) {
    const cores = gulosaAleatoria(n, A), cor = Array(n).fill(-1); cores.forEach((I, c) => I.forEach(v => { cor[v] = c; }));
    const peq = Array.from({ length: m - b }, (_, i) => estrela(i)), vistos = new Set(), { id } = kneser(m);
    for (let i = m - b; i < m; i++) for (let j = 0; j < m; j++) for (let k = j + 1; k < m; k++) { if (j === i || k === i) continue;
      const u = id(i, j), w = id(i, k); if (cor[u] === cor[w]) continue; const T = [u, w, id(j, k)].sort((x, y) => x - y), ch = T.join(',');
      if (!vistos.has(ch)) { vistos.add(ch); peq.push(T); } }
    casos.push([cores, peq]); }
  for (const [cores, peq] of casos) { const r = passos(m, cores, peq); tot++; if (r.ok) { ok++; kmin = Math.min(kmin, r.k); bs.add(r.b); } else motivos.add(r.motivo); }
  console.log(`   m=${String(m).padEnd(3)} n=${String(n).padEnd(4)} ${ok}/${tot} codificações passam por todos os passos; menor k visto ${kmin}; cota ${cota(m).best}; b visto {${[...bs].sort((x, y) => x - y).join(',')}}${motivos.size ? ' FALHAS: ' + [...motivos].join('; ') : ''}`);
}

// ---------- 3. coprimos ----------
console.log('\n3. coprimos 1..n: K(m,2) induzido por {p_i p_j}, piso m − 1 (prova em m ≥ 6; exato em m = 4, 5), teto π(√n)');
const crivo = N => { const s = new Uint8Array(N + 1); const P = []; for (let i = 2; i <= N; i++) { if (!s[i]) { P.push(i); for (let j = i * i; j <= N; j += i) s[j] = 1; } } return P; };
const P = crivo(2000000), gcd = (x, y) => { while (y) [x, y] = [y, x % y]; return x; };
console.log('   n          m(n)  piso         teto π(√n)  piso/teto  K(m,2) induzido conferido');
for (const n of [12, 24, 48, 77, 100, 143, 200, 1000, 10000, 100000, 1000000, 1e8, 1e10, 1e12]) {
  let m = 1; while (m < P.length - 1 && P[m - 1] * P[m] <= n) m++;    // m(n) = maior m com p_{m−1} p_m ≤ n (p_1 = 2)
  const pi = P.filter(p => p * p <= n).length;
  const piso = m >= 6 ? m - 1 : m === 5 ? 4 : m === 4 ? 3 : null;      // m = 5: exato 4 (modo mapa); m = 4: K(4,2) = 3K_2, exato 3 (exato-abertas); m ≤ 3: sem piso
  let conf = '-';
  if (n <= 1e6) { const V = []; for (let i = 0; i < m; i++) for (let j = i + 1; j < m; j++) V.push([i, j, P[i] * P[j]]);
    conf = V.every(([a, b, x]) => x <= n) && V.every(([a, b, x]) => V.every(([c, d, y]) => x === y || ((gcd(x, y) === 1) === (a !== c && a !== d && b !== c && b !== d)))) ? 'sim' : 'NÃO'; }
  console.log(`   ${String(n).padEnd(10)} ${String(m).padEnd(5)} ${String(piso ?? '— (m ≤ 3)').padEnd(12)} ${String(pi).padEnd(11)} ${piso ? (piso / pi).toFixed(3).padEnd(10) : '-'.padEnd(10)} ${conf}`);
}

// ---------- 4. teto m(n) − 1 para os coprimos ----------
// m(n) ∈ {π(√n), π(√n) + 1}. Se m(n) = π(√n) + 1, o teto π(√n) já é m(n) − 1. Se m(n) = π(√n), o maior primo p ≤ √n
// tem p·p' > n para o primo seguinte p', então nenhum múltiplo de p tem primo > √n: os múltiplos de p viram uma cor só
// e p sai dos primos pequenos. Teto π(√n) − 1 = m(n) − 1. Conferido pela codificação em inteiros (mdc, todos os pares).
console.log('\n4. teto m(n) − 1 para os coprimos 1..n (construção conferida pelo mdc)');
let okT = 0, totT = 0, casosM = { igual: 0, mais1: 0 }; const ruins = [];
for (const n of [...Array(395).keys()].map(x => x + 6).concat([529, 961, 1000, 1200])) {
  let m = 1; while (P[m - 1] * P[m] <= n) m++; const small = P.filter(p => p * p <= n), pi = small.length;
  if (m !== pi && m !== pi + 1) ruins.push(`n=${n}: m(n)=${m}, π(√n)=${pi}`);
  const A = Array.from({ length: n }, () => new Uint8Array(n));
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && gcd(i + 1, j + 1) === 1) A[i][j] = 1;
  const grande = x => { let y = x; for (const p of small) while (y % p === 0) y /= p; return y > 1 ? y : 0; };  // primo > √n, se houver
  let peqP = small.slice(); const grupos = new Map(), soltos = [];
  if (m === pi && pi >= 1) { const p = small[pi - 1]; peqP = small.slice(0, pi - 1); grupos.set('p' + p, []); }
  for (let x = 1; x <= n; x++) { const q = grande(x);
    if (q) { if (!grupos.has(q)) grupos.set(q, []); grupos.get(q).push(x - 1); }
    else if (m === pi && pi >= 1 && x % small[pi - 1] === 0) grupos.get('p' + small[pi - 1]).push(x - 1);
    else soltos.push([x - 1]); }
  const cores = [...grupos.values(), ...soltos], peq = peqP.map(p => [...Array(n).keys()].filter(v => (v + 1) % p === 0));
  const ok = exata(n, A, codifica(n, cores, peq).V) && peq.length === m - 1; totT++; if (ok) okT++; else ruins.push(`n=${n}: teto falhou`);
  if (m === pi) casosM.igual++; else casosM.mais1++;
}
console.log(`   n = 6..400, 529, 961, 1000, 1200: m(n) ∈ {π(√n), π(√n)+1} e codificação exata com m(n) − 1 primos pequenos em ${okT}/${totT}; m = π em ${casosM.igual}, m = π + 1 em ${casosM.mais1}${ruins.length ? '\n   FALHAS: ' + ruins.slice(0, 5).join('; ') : ''}`);
