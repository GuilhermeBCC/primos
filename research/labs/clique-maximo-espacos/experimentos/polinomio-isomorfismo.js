// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.polinomio-isomorfismo
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Pergunta do Guilherme (2026-11-09): grafos isomorfos têm o mesmo polinômio? E "aprofundar para descobrir tudo".
// Mede, em UMA representante por classe de isomorfismo (gerar-classes.c, n = 1..NMAX), quantas classes cada
// polinômio separa. Invariantes (todos lidos da fita de cliques ou da fita de contagem de arestas):
//   I1 clique      : P(G) em x (cliques por tamanho)
//   I2 +complemento: P(G) e P(complemento) (= polinômio de independência)
//   I3 vértices    : multiconjunto de P(G[N(v)])                    (número de cada vértice)
//   I4 pares       : multiconjunto de P(G[N(u)∩N(v)]), separado em pares ligados e não ligados (toda aresta conta)
//   I5 I3+I4       : os dois juntos, mais P(G)
//   I6 baralho     : multiconjunto de P(G − v)
//   I7 fita-contagem: soma sobre TODOS os S de x^|S| y^e(S)   (fita guardando nº de arestas, não 0/1)
//   I8 I7 enraizado : multiconjunto, por vértice v, de soma sobre S∋v de x^|S| y^e(S)
// Também, n ≤ 7: o polinômio por vértice P_G (multivariado) é fixo exatamente pelas permutações que são
// automorfismos; confere soma de n!/|{σ : P_G∘σ = P_G}| = 2^C(n,2). E o par torre 4×4 × Shrikhande (n=16).
// Uso: node polinomio-isomorfismo.js <pasta com c1.bin..cN.bin> <NMAX>
// Formato .bin (gerar-classes.c): uint64 por classe, par {a<b} no bit b(b-1)/2 + a.
'use strict';
const fs = require('fs'), path = require('path');
const [dir, nmaxS] = process.argv.slice(2); const NMAX = +(nmaxS || 8);
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const lerClasses = n => { const b = fs.readFileSync(path.join(dir, `c${n}.bin`)), out = [];
  for (let i = 0; i < b.length; i += 8) out.push(b.readBigUInt64LE(i)); return out; };
const adjDe = (n, mask) => { const adj = new Array(n).fill(0);
  for (let bb = 1; bb < n; bb++) for (let a = 0; a < bb; a++) if ((mask >> BigInt(bb * (bb - 1) / 2 + a)) & 1n) { adj[a] |= 1 << bb; adj[bb] |= 1 << a; }
  return adj; };
function fitas(n, adj) { // t[S]=1 se clique; e[S]=arestas dentro de S
  const N = 1 << n, t = new Uint8Array(N), e = new Uint16Array(N); t[0] = 1;
  for (let S = 1; S < N; S++) { const i = 31 - Math.clz32(S), R = S ^ (1 << i), k = pc(adj[i] & R); e[S] = e[R] + k; t[S] = t[R] && k === pc(R) ? 1 : 0; }
  return { t, e };
}
const polySub = (t, M) => { const c = []; for (let S = M; ; S = (S - 1) & M) { if (t[S]) { const k = pc(S); c[k] = (c[k] || 0) + 1; } if (S === 0) break; }
  return Array.from(c, x => x || 0).join(','); };
const ms = arr => arr.sort().join('|');
function invariantes(n, adj) {
  const { t, e } = fitas(n, adj), N = 1 << n, todos = N - 1;
  const I1 = polySub(t, todos);
  const comp = adj.map((a, i) => todos & ~a & ~(1 << i)), tc = fitas(n, comp).t;
  const I2 = I1 + '/' + polySub(tc, todos);
  const I3 = ms(adj.map(a => polySub(t, a)));
  const lig = [], nlig = [];
  for (let v = 1; v < n; v++) for (let u = 0; u < v; u++) (adj[u] >> v & 1 ? lig : nlig).push(polySub(t, adj[u] & adj[v]));
  const I4 = ms(lig) + '#' + ms(nlig);
  const I5 = I1 + '/' + I3 + '/' + I4;
  const I6 = ms([...Array(n).keys()].map(v => polySub(t, todos & ~(1 << v))));
  const biv = filtro => { const m = new Map(); for (let S = 0; S < N; S++) if (filtro(S)) { const k = pc(S) * 64 + e[S]; m.set(k, (m.get(k) || 0) + 1); }
    return [...m].sort((a, b) => a[0] - b[0]).map(([k, c]) => `${k >> 6}:${k & 63}:${c}`).join(','); };
  const I7 = biv(() => true);
  const I8 = ms([...Array(n).keys()].map(v => biv(S => S >> v & 1)));
  return { I1, I2, I3, I4, I5, I6, I7, I8 };
}
const NOMES = ['I1', 'I2', 'I3', 'I4', 'I5', 'I6', 'I7', 'I8'];
const arestas = (n, adj) => { const o = []; for (let v = 1; v < n; v++) for (let u = 0; u < v; u++) if (adj[u] >> v & 1) o.push(`${u}${v}`); return o.join(' ') || '(nenhuma)'; };
const primeiraFalha = {};
console.log('n | classes | ' + NOMES.map(x => `${x} valores/classes ambíguas`).join(' | '));
for (let n = 1; n <= NMAX; n++) {
  const cls = lerClasses(n), mapas = NOMES.map(() => new Map());
  for (const m of cls) { const adj = adjDe(n, m), inv = invariantes(n, adj);
    NOMES.forEach((x, i) => { const k = inv[x]; if (!mapas[i].has(k)) mapas[i].set(k, []); mapas[i].get(k).push(adj); }); }
  const linha = NOMES.map((x, i) => { let amb = 0; for (const g of mapas[i].values()) if (g.length > 1) { amb += g.length;
      if (!primeiraFalha[x]) primeiraFalha[x] = { n, a: arestas(n, g[0]), b: arestas(n, g[1]) }; }
    return `${mapas[i].size}/${amb}`; });
  console.log(`${n} | ${cls.length} | ${linha.join(' | ')}`);
}
console.log('\nmenor par de classes diferentes com o mesmo invariante (primeiro achado no menor n):');
for (const x of NOMES) console.log(`${x}: ` + (primeiraFalha[x] ? `n=${primeiraFalha[x].n}  A=[${primeiraFalha[x].a}]  B=[${primeiraFalha[x].b}]` : `nenhum até n=${NMAX}`));

// isomorfos => mesmo invariante: renomeações aleatórias de cada classe (n ≤ min(NMAX,8))
let rT = 0, rF = 0; let seed = 12345; const rnd = k => { seed = (seed * 1103515245 + 12345) >>> 0; return seed % k; };
for (let n = 2; n <= Math.min(NMAX, 8); n++) for (const m of lerClasses(n)) {
  const adj = adjDe(n, m), base = invariantes(n, adj);
  for (let r = 0; r < 3; r++) { const p = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = rnd(i + 1); [p[i], p[j]] = [p[j], p[i]]; }
    const adj2 = new Array(n).fill(0); for (let u = 0; u < n; u++) for (let v = 0; v < n; v++) if (adj[u] >> v & 1) adj2[p[u]] |= 1 << p[v];
    const inv = invariantes(n, adj2); rT++; if (NOMES.some(x => inv[x] !== base[x])) rF++; } }
console.log(`\nrenomeações aleatórias (3 por classe, n=2..${Math.min(NMAX, 8)}): testes=${rT} invariante mudou=${rF}`);

// multivariado: estabilizador de P_G = Aut(G); soma n!/|Aut| = 2^C(n,2)
const perms = n => { if (n === 0) return [[]]; const o = []; for (const p of perms(n - 1)) for (let i = 0; i <= p.length; i++) o.push([...p.slice(0, i), n - 1, ...p.slice(i)]); return o; };
for (let n = 1; n <= Math.min(NMAX, 7); n++) { const P = perms(n); let soma = 0;
  for (const m of lerClasses(n)) { const adj = adjDe(n, m), { t } = fitas(n, adj); let fix = 0;
    for (const p of P) { let ok = true; for (let S = 0; S < 1 << n && ok; S++) if (t[S]) { let T = 0; for (let i = 0; i < n; i++) if (S >> i & 1) T |= 1 << p[i]; if (!t[T]) ok = false; } if (ok) fix++; }
    soma += P.length / fix; }
  const total = 2 ** (n * (n - 1) / 2); console.log(`multivariado n=${n}: soma n!/|fixam P_G| = ${soma}  2^C(n,2) = ${total}  ${soma === total ? 'BATE' : 'NAO BATE'}`); }

// torre 4×4 × Shrikhande
const co = v => [v >> 2, v & 3], D = [[1, 0], [3, 0], [0, 1], [0, 3], [1, 1], [3, 3]];
const monta = f => { const a = new Array(16).fill(0); for (let u = 0; u < 16; u++) for (let v = 0; v < 16; v++) if (u !== v && f(u, v)) a[u] |= 1 << v; return a; };
const torre = monta((a, b) => { const [i, j] = co(a), [k, l] = co(b); return i === k || j === l; });
const shri = monta((a, b) => { const [i, j] = co(a), [k, l] = co(b); return D.some(([x, y]) => (i - k + 4) % 4 === x && (j - l + 4) % 4 === y); });
const it = invariantes(16, torre), is = invariantes(16, shri);
console.log(`\ntorre 4x4 x Shrikhande (16 vértices, 6-regulares, 2 vizinhos comuns por aresta):`);
console.log(`  P(torre)=${it.I1}  P(Shrikhande)=${is.I1}`);
console.log('  separa? ' + NOMES.map(x => `${x}=${it[x] !== is[x] ? 'sim' : 'não'}`).join(' '));
