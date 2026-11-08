// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.zona-cinzenta-fatias
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-08
// Continuacao de zona-cinzenta-k5.js (ideia do Guilherme, 2026-11-07): a zona cinzenta inteira decide omega, mas tem
// 2^n numeros. Procura um pedaco POLINOMIAL dela que ainda decida omega. Fatia k = histograma h[k][a] dos grupos de
// tamanho k (C(n,k) grupos, polinomial com k fixo). Varre TODOS os grafos de n vertices.
// Tambem confere a relacao: a fatia k=3 inteira e funcao de (m, soma C(d,2) dos graus das ausentes, triangulos de ausentes).
// Uso: node zona-cinzenta-fatias.js 6 | node zona-cinzenta-fatias.js 7 | node zona-cinzenta-fatias.js 8 Q (amostra)
'use strict';
const n = +(process.argv[2] || 6), NG = 1 << n, L = 'ABCDEFGHIJKL';
const P = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) P.push([i, j]);
const pc = m => { let k = 0; while (m) { m &= m - 1; k++; } return k; };
const C2 = k => k * (k - 1) / 2;
const tam = new Uint8Array(NG); for (let m = 0; m < NG; m++) tam[m] = pc(m);
const a = new Uint8Array(NG), H = new Array(n);
const CHAVES = {
  'cinza k3': h => h[3].slice(1, 3).join('.'),
  'ausentes + cinza k3': h => h.m + '/' + h[3].slice(1, 3).join('.'),
  'fatia k3 inteira': h => h[3].join('.'),
  'ausentes + cinza k3 + cinza k4': h => h.m + '/' + h[3].slice(1, 3).join('.') + '/' + h[4].slice(1, 6).join('.'),
  'fatias k3 + k4 inteiras': h => h[3].join('.') + '/' + h[4].join('.'),
  'fatias k3 + k4 + k5 inteiras': h => h[3].join('.') + '/' + h[4].join('.') + '/' + (h[5] ? h[5].join('.') : ''),
  // 2026-11-08, pedido do Guilherme: juntar "onde as ausentes estao" (cobertura gulosa, emparelhamento guloso)
  'so cobertura gulosa': h => 'c' + h.cob,
  'cobertura + emparelhamento': h => 'c' + h.cob + '/e' + h.emp,
  'fatia k3 + cobertura gulosa': h => h[3].join('.') + '/c' + h.cob,
  'fatia k3 + emparelhamento guloso': h => h[3].join('.') + '/e' + h.emp,
  'fatia k3 + cobertura + emparelhamento': h => h[3].join('.') + '/c' + h.cob + '/e' + h.emp,
  'fatias k3 + k4 + cobertura + emparelhamento': h => h[3].join('.') + '/' + h[4].join('.') + '/c' + h.cob + '/e' + h.emp,
};
// cobertura gulosa: tira sempre o vertice com mais ausentes restantes (empate: menor indice). Da omega >= n - cob.
function cobGulosa(H0) { const Hc = H0.slice(); let c = 0; for (;;) { let b = -1, d = 0; for (let v = 0; v < n; v++) { const x = pc(Hc[v]); if (x > d) { d = x; b = v; } }
  if (b < 0) return c; c++; for (let v = 0; v < n; v++) Hc[v] &= ~(1 << b); Hc[b] = 0; } }
// emparelhamento guloso maximal das ausentes (pares em ordem). Da omega <= n - emp.
function empGuloso(H0) { let usados = 0, e = 0; for (const [u, v] of P) if ((H0[u] >> v & 1) && !(usados >> u & 1) && !(usados >> v & 1)) { usados |= 1 << u | 1 << v; e++; } return e; }
let fecha = 0, cobExata = 0;
const mapas = {}; for (const c in CHAVES) mapas[c] = new Map();
const exemplos = {}; for (const c in CHAVES) exemplos[c] = new Map();
const contagem = {}; for (const c in CHAVES) contagem[c] = new Map();
// maior tamanho de grupo que cada chave enxerga: acima dele, acertar omega e previsao por contagem
const VE = { 'so cobertura gulosa': 0, 'cobertura + emparelhamento': 0, 'fatia k3 + cobertura gulosa': 3, 'fatia k3 + emparelhamento guloso': 3, 'fatia k3 + cobertura + emparelhamento': 3, 'fatias k3 + k4 + cobertura + emparelhamento': 4, 'cinza k3': 3, 'ausentes + cinza k3': 3, 'fatia k3 inteira': 3, 'ausentes + cinza k3 + cinza k4': 4, 'fatias k3 + k4 inteiras': 4, 'fatias k3 + k4 + k5 inteiras': 5 };
let falhaRel = 0;
const nomeAus = g => P.filter((_, i) => Math.floor(g / 2 ** i) % 2).map(([u, v]) => L[u] + L[v]).join(',');
const Q = +(process.argv[3] || 0); // Q > 0: amostra Q grafos aleatorios (densidade sorteada por grafo) em vez de todos
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const r = rng(808 + n), total = Q || 2 ** P.length;
for (let it = 0; it < total; it++) {
  let g = 0; if (Q) { const q = r(); for (let i = 0; i < P.length; i++) if (r() < q) g += 2 ** i; } else g = it;
  H.fill(0); P.forEach(([u, v], i) => { if (Math.floor(g / 2 ** i) % 2) { H[u] |= 1 << v; H[v] |= 1 << u; } });
  const h = { m: P.reduce((s, _, i) => s + Math.floor(g / 2 ** i) % 2, 0) }; for (let k = 3; k <= Math.min(n, 5); k++) h[k] = new Array(C2(k) + 1).fill(0);
  let w = 1; a[0] = 0;
  for (let S = 1; S < NG; S++) { const v = 31 - Math.clz32(S & -S), R = S & (S - 1); a[S] = a[R] + pc(H[v] & R);
    const k = tam[S]; if (a[S] === 0 && k > w) w = k; if (k >= 3 && k <= 5) h[k][a[S]]++; }
  h.cob = cobGulosa(H); h.emp = empGuloso(H);
  if (h.cob === h.emp) fecha++; if (n - h.cob === w) cobExata++;
  if (n - h.cob > w || n - h.emp < w) throw new Error('teto/piso errado');
  // relacao da fatia k=3
  let sd = 0, tri = 0; for (let v = 0; v < n; v++) sd += C2(pc(H[v]));
  for (let x = 0; x < n; x++) for (let y = x + 1; y < n; y++) if (H[x] >> y & 1) tri += pc(H[x] & H[y] & ~((2 << y) - 1));
  if (h[3][3] !== tri || h[3][2] !== sd - 3 * tri || h[3][1] !== h.m * (n - 2) - 2 * h[3][2] - 3 * h[3][3]) falhaRel++;
  for (const c in CHAVES) { const k = CHAVES[c](h); const mp = mapas[c]; if (!mp.has(k)) mp.set(k, new Set()); mp.get(k).add(w);
    const ex = exemplos[c]; if (!ex.has(k)) ex.set(k, new Map()); if (!ex.get(k).has(w)) ex.get(k).set(w, nomeAus(g));
    const ct = contagem[c]; if (!ct.has(k)) ct.set(k, new Map()); ct.get(k).set(w, (ct.get(k).get(w) || 0) + 1); }
}
console.log(`n=${n} grafos=${total}${Q ? " (amostra)" : " (todos)"}`);
console.log(`SANDUICHE cobertura gulosa = emparelhamento guloso (omega exato = n - cob): ${fecha}/${total} | cobertura gulosa acerta omega: ${cobExata}/${total}`);
console.log(`RELACAO k3 = (m, soma C(d,2), triangulos das ausentes): falhas=${falhaRel}`);
for (const c in CHAVES) { const amb = [...mapas[c]].filter(([, s]) => s.size > 1);
  const tipos = {}; for (const [, s] of amb) { const t = [...s].sort().join(" ou "); tipos[t] = (tipos[t] || 0) + 1; }
  console.log(`DETERMINA ${c} -> omega: chaves=${mapas[c].size} ambiguas=${amb.length} ${JSON.stringify(tipos)}`);
  let acima = 0, acimaCerto = 0, tudoCerto = 0; for (const [, mw] of contagem[c]) if (mw.size === 1) for (const [, q] of mw) tudoCerto += q; for (const [k, mw] of contagem[c]) for (const [w, q] of mw) if (w > VE[c]) { acima += q; if (mw.size === 1) acimaCerto += q; }
  console.log(`   ALEM do que ve (w > ${VE[c]}): grafos=${acima} omega decidido=${acimaCerto} | em TODOS os grafos, decidido=${tudoCerto}/${total}`);
  if (amb.length && amb.length <= 8) for (const [k] of amb) console.log('   ' + k + ' -> ' + [...exemplos[c].get(k)].map(([w, e]) => `w=${w} [${e}]`).join('  |  ')); }
