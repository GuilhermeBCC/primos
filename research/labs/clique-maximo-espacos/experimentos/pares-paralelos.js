// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.pares-paralelos
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-04
// atualizado_em: 2026-11-04
// Observação do Guilherme (2026-11-04): "o 4-clique é uma peça homogênea do grafo quando analisamos as arestas (só
// temos arestas adjacentes e paralelas)".
// Parte 1 (contagem): em K_k, quantos pares de arestas são adjacentes (dividem 1 vértice) e paralelos (não dividem
//   nenhum), e quantos de cada um cada aresta vê.
// Parte 2 (teste): usar o par PARALELO como peça. Grafo H: vértice = aresta de G; duas arestas se ligam em H quando
//   são paralelas e as 4 arestas cruzadas existem (o par forma um 4-clique). Dedução: m arestas paralelas, duas a
//   duas ligadas em H, juntam 2m vértices dois a dois ligados em G: um 2m-clique. E todo k-clique de G tem
//   floor(k/2) arestas paralelas assim. Para pegar o ímpar, H' acrescenta os vértices de G como peças de peso 1
//   (ligadas à aresta {a,b} quando v ~ a e v ~ b; duas peças de peso 1 nunca se ligam); as arestas pesam 2.
//   Então ω(G) = maior peso de clique em H'. Mede com BK de peso (corte: soma do maior peso de cada cor).
// Variante ORDENADO (quebra de simetria; cada clique de G vira UM só clique de H'): duas arestas só se ligam se os
//   intervalos não se cruzam (b < c), e o vértice de peso 1 só se liga a arestas que ficam inteiras abaixo dele.
//   Assim o k-clique v1<…<vk vira só o emparelhamento (v1v2)(v3v4)… mais vk se k é ímpar.
// Passo = mesma unidade de representacoes-4-cliques.js (1 por nó + 1 por vértice olhado na cor/pivô).
// Modo busca (pedido de 2026-11-04: "meço só a busca em H' para n maior"): com ordenado ligado, separa o passo de
//   MONTAR H' do passo da BUSCA em H', e compara a busca com o BK em G, por n, no pior caso (denso) e no emparelhamento.
// Uso: node pares-paralelos.js contar | denso N Q [ordenado] | emparelhamento NMAX [ordenado] | busca NMAX Q ordenado | familia NMAX Q ordenado
'use strict';
const [modo, a1, a2] = process.argv.slice(2);
let passos = 0;
const ORD = process.argv.includes('ordenado');
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const bits = m => { const o = []; while (m) { const v = 31 - Math.clz32(m & -m); o.push(v); m &= m - 1; } return o; };
// BK de G (referência), igual ao do lab
function cores(adj, S) { let k = 0; while (S) { k++; let livre = S, cls = 0; while (livre) { passos++; const v = 31 - Math.clz32(livre & -livre); cls |= 1 << v; livre &= ~(adj[v] | 1 << v); } S &= ~cls; } return k; }
function bk(adj, V) { let best = 0; (function rec(r, P, X) { passos++; if (!P) { if (!X) best = Math.max(best, r); return; } if (r + cores(adj, P) <= best) return; let piv = -1, m = -1; for (const u of bits(P | X)) { passos++; const g = pc(P & adj[u]); if (g > m) { m = g; piv = u; } } for (const v of bits(P & ~adj[piv])) { rec(r + 1, P & adj[v], X & adj[v]); P &= ~(1 << v); X |= 1 << v; } })(0, V, 0); return best; }
// H' com BigInt
const bb = m => { const o = []; let i = 0; while (m) { if (m & 1n) o.push(i); m >>= 1n; i++; } return o; };
function hLinha(adj, n, ord) {
  const E = []; for (let a = 0; a < n; a++) for (const b of bits(adj[a] & ~((2 << a) - 1))) E.push([a, b]);
  const N = E.length + n, w = [], H = new Array(N).fill(0n);
  for (let i = 0; i < E.length; i++) w.push(2); for (let v = 0; v < n; v++) w.push(1);
  const liga = (i, j) => { H[i] |= 1n << BigInt(j); H[j] |= 1n << BigInt(i); };
  for (let i = 0; i < E.length; i++) {
    const [a, b] = E[i], comum = adj[a] & adj[b];
    for (let j = i + 1; j < E.length; j++) { passos++; const [c, d] = E[j]; if ((comum >> c & 1) && (comum >> d & 1) && (!ord || b < c || d < a)) liga(i, j); }
    for (const v of bits(comum)) { passos++; if (!ord || v > b) liga(i, E.length + v); }
  }
  return { E, N, w, H };
}
function bkPeso({ N, w, H }) {
  let best = 0;
  const limite = P => { let s = 0; while (P) { let livre = P, cls = 0n, mx = 0; while (livre) { passos++; const v = bb(livre & -livre)[0]; mx = Math.max(mx, w[v]); cls |= 1n << BigInt(v); livre &= ~(H[v] | 1n << BigInt(v)); } s += mx; P &= ~cls; } return s; };
  (function rec(r, P) {
    passos++; if (r > best) best = r; if (!P) return;
    if (r + limite(P) <= best) return;
    for (const v of bb(P)) { rec(r + w[v], P & H[v]); P &= ~(1n << BigInt(v)); if (!P || r + limite(P) <= best) return; }
  })(0, (1n << BigInt(N)) - 1n);
  return best;
}
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function medir(adj, n) {
  passos = 0; const w = bk(adj, (1 << n) - 1), pb = passos;
  passos = 0; const h = hLinha(adj, n, ORD), pm = passos, om = bkPeso(h), ph = passos;
  if (om !== w) throw new Error(`H' deu ${om}, BK deu ${w}`);
  return { om, pb, pm, ph, nH: h.N };
}
if (modo === 'contar') {
  console.log('k | arestas | pares adjacentes | pares paralelos | por aresta: adjacentes | por aresta: paralelas');
  for (let k = 3; k <= 8; k++) {
    const E = []; for (let a = 0; a < k; a++) for (let b = a + 1; b < k; b++) E.push([a, b]);
    let ad = 0, pa = 0; for (let i = 0; i < E.length; i++) for (let j = i + 1; j < E.length; j++) { const s = new Set([...E[i], ...E[j]]).size; if (s === 3) ad++; else pa++; }
    console.log(`${k} | ${E.length} | ${ad} | ${pa} | ${2 * ad / E.length} | ${2 * pa / E.length}`);
  }
} else if (modo === 'denso') {
  const n = +a1, Q = +a2, r = rng(4321 + n); let mb = 0, mh = 0, sb = 0, sh = 0, mm = 0;
  for (let i = 0; i < Q; i++) {
    const q = 0.3 + 0.68 * r(), adj = new Array(n).fill(0);
    for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if (r() < q) { adj[a] |= 1 << b; adj[b] |= 1 << a; }
    const m = medir(adj, n); sb += m.pb; sh += m.ph; mb = Math.max(mb, m.pb); mh = Math.max(mh, m.ph); mm = Math.max(mm, m.pm);
  }
  console.log(`DENSO n=${n} grafos=${Q} | H' deu o mesmo ω do BK em todos | passos medio/MAXIMO: BK(G) ${(sb / Q).toFixed(0)}/${mb} | H' montar+BK ${(sh / Q).toFixed(0)}/${mh} (só montar, MAX ${mm})`);
} else if (modo === 'emparelhamento') {
  console.log("n | m | ω | BK(G) passos | H' vértices | H' montar | H' total passos");
  for (let N = 8; N <= +a1; N += 4) for (const m of [N / 4, N / 2].map(Math.floor)) {
    const adj = new Array(N).fill((1 << N) - 1).map((x, i) => x & ~(1 << i));
    for (let i = 0; i < m; i++) { adj[2 * i] &= ~(1 << 2 * i + 1); adj[2 * i + 1] &= ~(1 << 2 * i); }
    const r = medir(adj, N);
    console.log(`${N} | ${m} | ${r.om} | ${r.pb} | ${r.nH} | ${r.pm} | ${r.ph}`);
  }
}
if (modo === 'busca') {
  if (!ORD) throw new Error('busca pede ordenado');
  console.log("n | DENSO (Q grafos): BK(G) MAX | busca H' MAX | razão busca/BK | montar H' MAX || EMPARELHAMENTO m=n/4: BK(G) | busca H' || m=n/2: BK(G) | busca H'");
  for (let n = 8; n <= +a1; n += 2) {
    const Q = +a2, r = rng(777 + n); let mb = 0, ms = 0, mm = 0;
    for (let i = 0; i < Q; i++) {
      const q = 0.3 + 0.68 * r(), adj = new Array(n).fill(0);
      for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if (r() < q) { adj[a] |= 1 << b; adj[b] |= 1 << a; }
      const m = medir(adj, n); mb = Math.max(mb, m.pb); ms = Math.max(ms, m.ph - m.pm); mm = Math.max(mm, m.pm);
    }
    const emp = m => { const adj = new Array(n).fill((1 << n) - 1).map((x, i) => x & ~(1 << i)); for (let i = 0; i < m; i++) { adj[2 * i] &= ~(1 << 2 * i + 1); adj[2 * i + 1] &= ~(1 << 2 * i); } const x = medir(adj, n); return `${x.pb} | ${x.ph - x.pm}`; };
    console.log(`${n} | ${mb} | ${ms} | ${(ms / mb).toFixed(2)} | ${mm} || ${emp(Math.floor(n / 4))} || ${emp(n / 2)}`);
  }
}

// Família fixa (pedido de 2026-11-04: medir crescimento numa família fixa e difícil): G(n,1/2) com semente fixa,
// MEDIANA de Q grafos por n (a mediana não pula como o máximo); e Paley P(p), p primo ≡ 1 (mod 4), a ≡ b quando a − b é
// resíduo quadrático. Expoente local p entre n e o próximo n: ln(razão)/ln(n2/n1).
function gnp(n, r) { const adj = new Array(n).fill(0); for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if (r() < 0.5) { adj[a] |= 1 << b; adj[b] |= 1 << a; } return adj; }
function paley(p) { const R = new Set(); for (let x = 1; x < p; x++) R.add(x * x % p); const adj = new Array(p).fill(0); for (let a = 0; a < p; a++) for (let b = 0; b < p; b++) if (a !== b && R.has(((a - b) % p + p) % p)) adj[a] |= 1 << b; return adj; }
const mediana = v => { const s = [...v].sort((x, y) => x - y); return s[s.length >> 1]; };
const expo = (y1, y2, n1, n2) => (Math.log(y2 / y1) / Math.log(n2 / n1)).toFixed(1);

if (modo === 'familia') {
  if (!ORD) throw new Error('familia pede ordenado');
  console.log("G(n,1/2), mediana de Q grafos | n | ω mediano | BK(G) | busca H' | p BK | p busca H'");
  let ant = null;
  for (let n = 8; n <= +a1; n += 2) {
    const r = rng(2026 + n), B = [], H = [], W = [];
    for (let i = 0; i < +a2; i++) { const x = medir(gnp(n, r), n); B.push(x.pb); H.push(x.ph - x.pm); W.push(x.om); }
    const b = mediana(B), h = mediana(H);
    console.log(`GNP | ${n} | ${mediana(W)} | ${b} | ${h} | ${ant ? expo(ant.b, b, ant.n, n) : '-'} | ${ant ? expo(ant.h, h, ant.n, n) : '-'}`);
    ant = { n, b, h };
  }
  ant = null;
  for (const p of [5, 13, 17, 29]) { const x = medir(paley(p), p); console.log(`PALEY | ${p} | ω=${x.om} | BK ${x.pb} | busca H' ${x.ph - x.pm} | p BK ${ant ? expo(ant.b, x.pb, ant.n, p) : '-'} | p H' ${ant ? expo(ant.h, x.ph - x.pm, ant.n, p) : '-'}`); ant = { n: p, b: x.pb, h: x.ph - x.pm }; }
}
