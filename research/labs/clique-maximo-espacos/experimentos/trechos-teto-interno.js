// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.trechos-teto-interno
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-04
// atualizado_em: 2026-11-04
// Algoritmo em construção do Guilherme, parte 2 (pedido "pode seguir", 2026-11-04): o teto TRECHO de
// trechos-consistencia.js usava CORES dentro de cada trecho e errava na junção de C5. Aqui o teto de dentro do trecho
// é trocado por:
//   CORES   o mesmo de antes (referência);
//   PECAS   regra das peças de claims-certas §14, versão simples: acha um C5 induzido no resto; aceita se
//           2 + cores(resto sem ele) < cores(resto) (um clique usa no máximo 2 vértices de um C5 induzido e 1 de cada
//           cor); repete; no máximo 60 tentativas de C5 por trecho (mesmo limite de peca-barata.js);
//   NIVEL2  o próprio TRECHO (com CORES dentro) aplicado ao grafo do trecho.
// Os três nunca ficam abaixo do ω do trecho, então TRECHO segue nunca abaixo de ω (mesma prova de
// trechos-consistencia.js). O script confere teto ≥ ω e para se falhar.
// Uso: node trechos-teto-interno.js juncao | sorteados Q
'use strict';
const [modo, a1] = process.argv.slice(2);
let passos = 0;
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const bits = m => { const o = []; while (m) { const v = 31 - Math.clz32(m & -m); o.push(v); m &= m - 1; } return o; };
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function cores(adj, S) { let k = 0; while (S) { k++; let livre = S, cls = 0; while (livre) { passos++; const v = 31 - Math.clz32(livre & -livre); cls |= 1 << v; livre &= ~(adj[v] | 1 << v); } S &= ~cls; } return k; }
function bk(adj, V) {
  let best = 0;
  (function rec(r, P, X) {
    passos++;
    if (!P) { if (!X) best = Math.max(best, r); return; }
    if (r + cores(adj, P) <= best) return;
    let piv = -1, m = -1; for (const u of bits(P | X)) { passos++; const g = pc(P & adj[u]); if (g > m) { m = g; piv = u; } }
    for (const v of bits(P & ~adj[piv])) { rec(r + 1, P & adj[v], X & adj[v]); P &= ~(1 << v); X |= 1 << v; }
  })(0, V, 0);
  return best;
}
// gera C5 induzidos dentro de S (v1 é o menor; cada ciclo sai 2 vezes, uma por sentido; tudo bem para o guloso)
function* c5s(adj, S) {
  for (const v1 of bits(S)) { const acima = S & ~((2 << v1) - 1), N1 = adj[v1];
    for (const v2 of bits(N1 & acima)) for (const v3 of bits(adj[v2] & acima & ~N1 & ~(1 << v1))) {
      passos++;
      for (const v4 of bits(adj[v3] & acima & ~N1 & ~adj[v2] & ~(1 << v2))) for (const v5 of bits(adj[v4] & N1 & acima & ~adj[v2] & ~adj[v3] & ~(1 << v2) & ~(1 << v3))) { passos++; yield 1 << v1 | 1 << v2 | 1 << v3 | 1 << v4 | 1 << v5; }
    } }
}
function tetoPecas(adj, S) {
  let soma = 0, R = S, cR = cores(adj, R), tent = 0;
  for (;;) {
    let achou = false;
    for (const P of c5s(adj, R)) { if (++tent > 60) break; const c = cores(adj, R & ~P); if (2 + c < cR) { soma += 2; R &= ~P; cR = c; achou = true; break; } }
    if (!achou || tent > 60) break;
  }
  return soma + cR;
}
function triangulos(adj, S) { const T = []; for (const a of bits(S)) for (const b of bits(adj[a] & S & ~((2 << a) - 1))) for (const c of bits(adj[a] & adj[b] & S & ~((2 << b) - 1))) T.push(1 << a | 1 << b | 1 << c); return T; }
// TRECHO sobre o subgrafo S, com teto interno tInt(adj, X); devolve o maior m que sobrevive (≥ ω(G[S]))
function trecho(adj, S, tMax, tInt) {
  if (pc(S) <= 3) return pc(S) === 3 && triangulos(adj, S).length ? 3 : Math.min(pc(S), cores(adj, S));
  const T = triangulos(adj, S), id = new Map(); T.forEach((m, i) => id.set(m, i));
  if (!T.length) return Math.min(2, cores(adj, S));
  for (let m = tMax; m >= 4; m--) {
    const forte = new Uint8Array(T.length).fill(1); let mudou = true, vivos = T.length;
    while (mudou && vivos) {
      mudou = false;
      for (let i = 0; i < T.length; i++) {
        if (!forte[i]) continue;
        const [a, b, c] = bits(T[i]); let Xb = 0;
        for (const x of bits(adj[a] & adj[b] & adj[c] & S)) { passos += 3; if (forte[id.get(1 << a | 1 << b | 1 << x)] && forte[id.get(1 << a | 1 << c | 1 << x)] && forte[id.get(1 << b | 1 << c | 1 << x)]) Xb |= 1 << x; }
        if (pc(Xb) < m - 3 || tInt(adj, Xb, m - 3) < m - 3) { forte[i] = 0; vivos--; mudou = true; }
      }
    }
    if (vivos) return m;
  }
  return 3;
}
const INT = {
  CORES: (adj, X) => cores(adj, X),
  PECAS: (adj, X) => tetoPecas(adj, X),
  NIVEL2: (adj, X, alvo) => { const c = cores(adj, X); return c < alvo ? c : trecho(adj, X, c, (a, Y) => cores(a, Y)); },
};
function medir(adj, n) {
  const V = (1 << n) - 1, R = {};
  passos = 0; R.om = bk(adj, V); R.BK = passos;
  passos = 0; const c = cores(adj, V); R.cores = c;
  for (const k of Object.keys(INT)) { passos = 0; R[k] = trecho(adj, V, c, INT[k]); R['p' + k] = passos; if (R[k] < R.om) throw new Error(`${k} ${R[k]} < ω ${R.om}`); }
  return R;
}
function juncaoC5(t, tirar, r) {
  const n = 5 * t, adj = new Array(n).fill(0);
  for (let u = 0; u < n; u++) for (let v = 0; v < n; v++) if (u !== v && (Math.floor(u / 5) !== Math.floor(v / 5) || (u - v + 5) % 5 === 1 || (v - u + 5) % 5 === 1)) adj[u] |= 1 << v;
  for (let k = 0; k < tirar;) { const u = Math.floor(r() * n), v = Math.floor(r() * n); if (u !== v && Math.floor(u / 5) !== Math.floor(v / 5) && adj[u] >> v & 1) { adj[u] &= ~(1 << v); adj[v] &= ~(1 << u); k++; } }
  return adj;
}
function gnp(n, q, r) { const adj = new Array(n).fill(0); for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if (r() < q) { adj[a] |= 1 << b; adj[b] |= 1 << a; } return adj; }
const K = Object.keys(INT);
if (modo === 'juncao') {
  console.log(`grafo | n | ω | cores em G | TRECHO com ${K.join(' / ')} | passos BK / ${K.join(' / ')}`);
  const r = rng(5150);
  for (const [t, tirar] of [[2, 0], [3, 0], [4, 0], [5, 0], [6, 0], [4, 4], [5, 5], [6, 6]]) {
    const x = medir(juncaoC5(t, tirar, r), 5 * t);
    console.log(`junção de ${t} C5${tirar ? ` sem ${tirar} arestas entre cópias` : ''} | ${5 * t} | ${x.om} | ${x.cores} | ${K.map(k => x[k]).join(' / ')} | ${x.BK} / ${K.map(k => x['p' + k]).join(' / ')}`);
  }
} else if (modo === 'sorteados') {
  const Q = +a1;
  console.log(`G(n,q), ${Q} grafos por linha | família | n | erro máx de TRECHO com ${K.join(' / ')} | exatos | passos MAX BK / ${K.join(' / ')}`);
  for (const q of [0.5, 0.75, 0.9]) for (const n of [12, 16, 20, 24]) {
    const nome = `G(n,${q})`, r = rng(2026 + n * 7 + Math.round(nome.length * 13)), A = [];
    for (let i = 0; i < Q; i++) A.push(medir(gnp(n, q, r), n));
    const mx = f => Math.max(...A.map(f));
    console.log(`${nome} | ${n} | ${K.map(k => mx(x => x[k] - x.om)).join(' / ')} | ${K.map(k => A.filter(x => x[k] === x.om).length + '/' + Q).join(' / ')} | ${mx(x => x.BK)} / ${K.map(k => mx(x => x['p' + k])).join(' / ')}`);
  }
}
// ---- modo outros (2026-11-04): junções de cópias de peças que PECAS (só C5) não conhece ----
// C̄7 (complemento do ciclo de 7: ω = 3, precisa de 4 cores), C7 (ω = 2, 3 cores) e Grötzsch (11 vértices, sem
// triângulo, ω = 2, 4 cores). Junção = todas as cópias ligadas entre si.
function juncao(base, nb, t) { const n = nb * t, adj = new Array(n).fill(0); for (let u = 0; u < n; u++) for (let v = 0; v < n; v++) if (u !== v && (Math.floor(u / nb) !== Math.floor(v / nb) || base[u % nb] >> (v % nb) & 1)) adj[u] |= 1 << v; return adj; }
function ciclo(k) { const a = new Array(k).fill(0); for (let i = 0; i < k; i++) { const j = (i + 1) % k; a[i] |= 1 << j; a[j] |= 1 << i; } return a; }
const comp = (a, k) => a.map((m, i) => ((1 << k) - 1) & ~m & ~(1 << i));
function grotzsch() { const E = [[0,1],[1,2],[2,3],[3,4],[4,0],[0,6],[1,5],[1,7],[2,6],[2,8],[3,7],[3,9],[4,8],[4,5],[0,9],[5,10],[6,10],[7,10],[8,10],[9,10]]; const a = new Array(11).fill(0); for (const [u, v] of E) { a[u] |= 1 << v; a[v] |= 1 << u; } return a; }
if (modo === 'outros') {
  console.log(`grafo | n | ω | cores em G | TRECHO com ${K.filter(k => k !== 'NIVEL2').join(' / ')} | passos BK / ${K.filter(k => k !== 'NIVEL2').join(' / ')}`);
  delete INT.NIVEL2; K.splice(K.indexOf('NIVEL2'), 1);
  for (const [nome, base, nb, ts] of [['C̄7', comp(ciclo(7), 7), 7, [2, 3, 4]], ['C7', ciclo(7), 7, [2, 3, 4]], ['Grötzsch', grotzsch(), 11, [2]]]) for (const t of ts) {
    const x = medir(juncao(base, nb, t), nb * t);
    console.log(`junção de ${t} ${nome} | ${nb * t} | ${x.om} | ${x.cores} | ${K.map(k => x[k]).join(' / ')} | ${x.BK} / ${K.map(k => x['p' + k]).join(' / ')}`);
  }
}
