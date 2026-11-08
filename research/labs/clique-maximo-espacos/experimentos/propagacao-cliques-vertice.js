// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.propagacao-cliques-vertice
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-08
// Pedido do Guilherme (2026-11-08): manter em cada vertice x a lista c_x[k] = k-cliques que contem x, e a cada
// remocao de aresta ver como a alteracao se propaga pelos vertices. A ideia dele: a informacao de quanto tirar
// esta no cruzamento com os outros vertices, mas so nos que tem conexao direta com u e v.
// Duas cores como em varredura-arestas-duas-cores.js: aresta azul remove do lado vermelho (V) e vice-versa.
// Cada clique perdido S = {u,v} U W (W clique nos vizinhos comuns vivos) tira 1 de c_x[|S|] para todo x em S.
// Partes: (1) exemplo com a propagacao impressa; (2) conferencia contra forca bruta por vertice;
// (3) n=6 exaustivo: a perda (lista por k) e funcao so das listas c_x de u, v e dos vizinhos comuns?
// Uso: node propagacao-cliques-vertice.js [n=6] [semente=1] [rodadas=300]
'use strict';
const n = +(process.argv[2] || 6), sem0 = +(process.argv[3] || 1), rodadas = +(process.argv[4] || 300);
const C = (a, b) => { if (b < 0 || b > a) return 0; let r = 1; for (let i = 0; i < b; i++) r = r * (a - i) / (i + 1); return Math.round(r); };
const M = C(n, 2), full = (1 << n) - 1;
function par(i) { let u = 0; while (M - C(n - u - 1, 2) <= i) u++; return [u, u + 1 + (i - (M - C(n - u, 2)))]; }
const bits = m => { const r = []; for (let x = 0; x < n; x++) if (m >> x & 1) r.push(x); return r; };

// percorre cliques W dentro de cand; chama f(mascaraW, |W|)
function cliques(cand, viz, W, t, f) { f(W, t); while (cand) { const b = cand & -cand, x = 31 - Math.clz32(b); cand &= cand - 1; cliques(cand & viz[x], viz, W | b, t + 1, f); } }

// lado = { viz[x] (mascara), c[x][k] }. Remove uv: devolve delta[x][k] (quanto cada vertice perdeu)
function remover(lado, u, v) {
  const delta = Array.from({ length: n }, () => new Array(n + 1).fill(0));
  cliques(lado.viz[u] & lado.viz[v], lado.viz, 0, 0, (W, t) => {
    const k = t + 2; for (const x of [u, v, ...bits(W)]) { lado.c[x][k]--; delta[x][k]++; } });
  lado.viz[u] &= ~(1 << v); lado.viz[v] &= ~(1 << u);
  return delta;
}
const novoLado = () => ({ viz: Array.from({ length: n }, (_, x) => full & ~(1 << x)),
  c: Array.from({ length: n }, () => Array.from({ length: n + 1 }, (_, k) => C(n - 1, k - 1))) });
const fmt = a => a.slice(1).join(','); // c_x[1..n]

function bruta(g) { // c[x][k] direto
  const c = Array.from({ length: n }, () => new Array(n + 1).fill(0));
  for (let m = 1; m < 1 << n; m++) { const b = bits(m); if (b.every(x => (g[x] & m) === (m & ~(1 << x)))) for (const x of b) c[x][b.length]++; }
  return c;
}

function rodar(sem, mostrar) {
  let s = sem >>> 0; const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 2 ** 32; };
  const cor = Array.from({ length: M }, () => (rnd() < 0.5 ? 'V' : 'A'));
  const V = novoLado(), A = novoLado();
  if (mostrar) console.log(`  inicio: todo vertice c=[${fmt(V.c[0])}] nas duas cores (k=1..${n})`);
  for (let i = 0; i < M; i++) {
    const [u, v] = par(i), lado = cor[i] === 'A' ? V : A, nome = cor[i] === 'A' ? 'V' : 'A';
    const comuns = bits(lado.viz[u] & lado.viz[v]);
    const d = remover(lado, u, v);
    if (mostrar) {
      const tocados = [...Array(n).keys()].filter(x => d[x].some(y => y));
      console.log(`  i=${String(i).padStart(2)} {${u},${v}} ${cor[i]} -> mexe em ${nome} | comuns=[${comuns}] tocados=[${tocados}]`);
      for (const x of tocados) console.log(`      ${x}: -[${fmt(d[x])}]  agora [${fmt(lado.c[x])}]`);
    }
  }
  return [V, A].every(l => { const b = bruta(l.viz); return l.c.every((cx, x) => cx.every((y, k) => y === b[x][k])); });
}

console.log(`n=${n} EXEMPLO semente=${sem0} (V = lado vermelho, A = lado azul; -[...] = quanto o vertice perdeu por k)`);
rodar(sem0, true);
let ok = 0; for (let r = 0; r < rodadas; r++) if (rodar(sem0 + r, false)) ok++;
console.log(`CONFERENCIA c_x contra forca bruta: ${ok}/${rodadas}`);

// (3) n<=6: todo grafo G (exaustivo); n>6: AMOSTRA de grafos sorteados (arg 5 = quantos, padrao 200000). Toda aresta uv presente.
// Leis por remocao: (a) so u, v e comuns mudam; (b) delta_u = delta_v = perda; (c) soma dos comuns = (k-2)*perda.
// Pergunta: perda e funcao de (c_u, c_v, multiconjunto {c_w : w comum})?
{ const exaust = n <= 6, NA = +(process.argv[5] || 200000); let sa = 12345;
  const rg = () => { let g = 0; for (let i = 0; i < M; i++) { sa = (sa * 1664525 + 1013904223) >>> 0; if (sa >>> 31) g += 2 ** i; } return g; };
  let rem = 0, fa = 0, fb = 0, fc = 0; const mapa = new Map(), mapaUV = new Map();
  for (let t = 0; t < (exaust ? 2 ** M : NA); t++) { const g = exaust ? t : rg();
    const viz = Array(n).fill(0); for (let i = 0; i < M; i++) if (Math.floor(g / 2 ** i) % 2) { const [a, b] = par(i); viz[a] |= 1 << b; viz[b] |= 1 << a; }
    const c0 = bruta(viz);
    for (let i = 0; i < M; i++) { if (!(Math.floor(g / 2 ** i) % 2)) continue; const [u, v] = par(i); rem++;
      const lado = { viz: viz.slice(), c: c0.map(r => r.slice()) }, comum = lado.viz[u] & lado.viz[v];
      const d = remover(lado, u, v), perda = d[u].join(',');
      for (let x = 0; x < n; x++) if (x !== u && x !== v && !(comum >> x & 1) && d[x].some(y => y)) fa++;
      if (d[u].join() !== d[v].join()) fb++;
      for (let k = 0; k <= n; k++) { let sw = 0; for (const w of bits(comum)) sw += d[w][k]; if (sw !== (k - 2 > 0 ? k - 2 : 0) * d[u][k]) fc++; }
      const cu = c0[u].join('.'), cv = c0[v].join('.'), uv = [cu, cv].sort().join('|');
      const kc = uv + '#' + bits(comum).map(w => c0[w].join('.')).sort().join('/');
      for (const [mp, ch] of [[mapa, kc], [mapaUV, uv]]) { if (!mp.has(ch)) mp.set(ch, new Map()); const e = mp.get(ch); if (!e.has(perda)) e.set(perda, { g, u, v }); }
    } }
  const amb = mp => [...mp.values()].filter(s => s.size > 1).length;
  const ex = [...mapa.entries()].find(([, s]) => s.size > 1);
  if (ex) { console.log(`  CONTRAEXEMPLO (mesmas listas de u, v e comuns, perda diferente): chave ${ex[0]}`);
    for (const [perda, { g, u, v }] of ex[1]) { const ar = []; for (let i = 0; i < M; i++) if (Math.floor(g / 2 ** i) % 2) ar.push(par(i).join(''));
      console.log(`    remove {${u},${v}} perda(k=0..n)=[${perda}] | arestas: ${ar.join(' ')}`); } }
  console.log(`${exaust ? 'EXAUSTIVO' : 'AMOSTRA grafos=' + NA} n=${n} remocoes=${rem}`);
  console.log(`  (a) vertice fora de {u,v} e dos comuns mudou: ${fa}`);
  console.log(`  (b) delta_u != delta_v: ${fb}`);
  console.log(`  (c) soma dos comuns != (k-2)*perda: ${fc}`);
  console.log(`  perda decidida por c_u,c_v sozinhos: chaves=${mapaUV.size} ambiguas=${amb(mapaUV)}`);
  console.log(`  perda decidida por c_u,c_v + c_w dos comuns: chaves=${mapa.size} ambiguas=${amb(mapa)}`);
}
