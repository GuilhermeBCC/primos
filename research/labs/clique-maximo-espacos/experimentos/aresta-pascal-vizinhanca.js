// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.aresta-pascal-vizinhanca
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-08
// Pedido do Guilherme: achar algo novo na relação entre o número de cada aresta e o resultado final das cliques.
// C(G) = polinômio de cliques (coeficiente de x^k = número de cliques com k vértices, contando a vazia).
// Identidade testada: C(G) − C(G − uv) = x² · C(G[N(u) ∩ N(v)]). O "número" da aresta no momento em que sai é o
// polinômio da vizinhança comum dela, deslocado por x². Saindo de K_n, que dá (1 + x)^n (linha n de Pascal):
//   C(G) = (1 + x)^n − Σ_t x² · C(vizinhança comum da t-ésima aresta tirada, no grafo daquele momento).
// Se a vizinhança comum é uma clique de c vértices, o número da aresta é x²(1 + x)^c: uma linha de Pascal.
// Pergunta: existe ordem em que TODA aresta tirada tem vizinhança comum clique ("ordem de Pascal")? Quando não
// existe, quantas arestas "ruins" (vizinhança comum não clique) são inevitáveis?
// Uso: node aresta-pascal-vizinhanca.js identidade | pascal | defeito
const modo = process.argv[2];
function rng(sem) { let s = sem >>> 0 || 1; return () => ((s = (s ^ (s << 13)) >>> 0, s = (s ^ (s >>> 17)) >>> 0, s = (s ^ (s << 5)) >>> 0) / 4294967296); }
// grafo = vetor de máscaras de vizinhos (n ≤ 14)
const pcnt = x => { let c = 0; while (x) { x &= x - 1; c++; } return c; };
const ehClique = (g, S) => { for (let v = 0; v < g.length; v++) if (S >> v & 1 && (S & ~(1 << v) & ~g[v])) return false; return true; };
function polC(g, S = (1 << g.length) - 1) { const a = Array(g.length + 1).fill(0);   // cliques dentro de S
  const rec = (P, k) => { a[k]++; let Q = P; while (Q) { const v = 31 - Math.clz32(Q); Q &= ~(1 << v); rec(Q & g[v], k + 1); } };
  rec(S, 0); while (a.length > 1 && !a[a.length - 1]) a.pop(); return a; }
const pascal = c => { const r = [1]; for (let j = 1; j <= c; j++) r.push(r[j - 1] * (c - j + 1) / j); return r; };
const igual = (a, b) => { const L = Math.max(a.length, b.length); for (let i = 0; i < L; i++) if ((a[i] || 0) !== (b[i] || 0)) return false; return true; };
const aleat = (n, p, s) => { const r = rng(s), g = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) { g[i] |= 1 << j; g[j] |= 1 << i; } return g; };
const tira = (g, u, v) => { const h = g.slice(); h[u] &= ~(1 << v); h[v] &= ~(1 << u); return h; };
const poe = (g, u, v) => { const h = g.slice(); h[u] |= 1 << v; h[v] |= 1 << u; return h; };
const naoArestas = g => { const r = []; for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) if (!(g[i] >> j & 1)) r.push([i, j]); return r; };
function cordal(g) { let vivo = (1 << g.length) - 1;               // tira vértice simplicial enquanto houver
  for (;;) { if (!vivo) return true; let achou = false;
    for (let v = 0; v < g.length && !achou; v++) if (vivo >> v & 1 && ehClique(g, g[v] & vivo)) { vivo &= ~(1 << v); achou = true; }
    if (!achou) return false; } }
// Menor número de arestas "ruins" para ir de G até K_n pondo arestas (= tirar de K_n até G na ordem inversa).
// Busca 0-1 sobre o conjunto de não-arestas já postas.
function minRuins(g) { const ne = naoArestas(g), m = ne.length, alvo = (1 << m) - 1, dist = new Map([[0, 0]]), dq = [0];
  const grafo = S => { let h = g.slice(); for (let k = 0; k < m; k++) if (S >> k & 1) h = poe(h, ...ne[k]); return h; };
  while (dq.length) { const S = dq.shift(), d = dist.get(S); if (S === alvo) return d; const h = grafo(S);
    for (let k = 0; k < m; k++) if (!(S >> k & 1)) { const [u, v] = ne[k], c = ehClique(h, h[u] & h[v]) ? 0 : 1, T = S | 1 << k, dt = dist.get(T);
      if (dt === undefined || d + c < dt) { dist.set(T, d + c); c ? dq.push(T) : dq.unshift(T); } } }
  return null; }
function minFill(g) { const ne = naoArestas(g), m = ne.length;    // menor número de arestas que deixa G cordal
  for (let k = 0; k <= m; k++) { let ok = false; const rec = (i, esc, h) => { if (ok) return; if (esc === k) { if (cordal(h)) ok = true; return; }
      for (let j = i; j < m; j++) rec(j + 1, esc + 1, poe(h, ...ne[j])); }; rec(0, 0, g); if (ok) return k; } }
if (modo === 'identidade') {
  let ok = 0, tot = 0, okT = 0, totT = 0;
  for (let n = 2; n <= 12; n++) for (const p of [.3, .5, .7, .9]) for (let s = 1; s <= 3; s++) { const g = aleat(n, p, n * 101 + s * 7 + p * 10);
    for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (g[u] >> v & 1) { tot++;
      const d = polC(g).map((x, k) => x - (polC(tira(g, u, v))[k] || 0)), dir = [0, 0, ...polC(g, g[u] & g[v])];
      if (igual(d, dir)) ok++; else console.log('ERRO', n, p, u, v); }
    // telescópio: de K_n até G numa ordem aleatória
    totT++; const r = rng(n * 13 + s), alvo = naoArestas(g).sort(() => r() - .5); let h = Array(n).fill(0).map((_, i) => ((1 << n) - 1) & ~(1 << i));
    let soma = pascal(n).slice();
    for (const [u, v] of alvo) { const c = [0, 0, ...polC(h, h[u] & h[v])]; soma = soma.map((x, k) => x - (c[k] || 0)); h = tira(h, u, v); }
    if (igual(soma, polC(g))) okT++; }
  console.log('identidade C(G) - C(G-uv) = x^2 C(N(u)∩N(v)): certa em', ok, 'de', tot, 'arestas (n=2..12)');
  console.log('telescopio (1+x)^n - soma dos numeros das arestas = C(G): certo em', okT, 'de', totT, 'grafos');
} else if (modo === 'pascal') {
  // todos os grafos rotulados com n ≤ 6: existe ordem de Pascal <=> G é cordal?
  const tab = {};
  for (let n = 1; n <= 6; n++) { const pares = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pares.push([i, j]);
    let bate = 0, tot = 0, cord = 0;
    for (let E = 0; E < 2 ** pares.length; E++) { const g = Array(n).fill(0); pares.forEach(([i, j], k) => { if (E >> k & 1) { g[i] |= 1 << j; g[j] |= 1 << i; } });
      const temOrdem = minRuins(g) === 0, c = cordal(g); tot++; if (c) cord++; if (temOrdem === c) bate++; else if (!tab[n]) tab[n] = g; }
    console.log(`n=${n}: grafos ${tot} | cordais ${cord} | (ordem de Pascal existe) = (cordal) em ${bate} de ${tot}`); }
  for (const [n, g] of Object.entries(tab)) console.log('contraexemplo n=' + n, JSON.stringify(g));
  // nos cordais: a ordem gulosa (põe qualquer aresta boa) sempre chega? e a soma de Pascal confere?
  let gOk = 0, gTot = 0, sOk = 0;
  for (let n = 4; n <= 12; n++) for (const p of [.3, .5, .7]) for (let s = 1; s <= 40; s++) { const g = aleat(n, p, n * 977 + s * 31 + p * 10); if (!cordal(g)) continue; gTot++;
    let h = g.slice(), pend = naoArestas(g), termos = [], preso = false;
    while (pend.length) { const k = pend.findIndex(([u, v]) => ehClique(h, h[u] & h[v]) && (!process.env.CORDAL || cordal(poe(h, u, v)))); if (k < 0) { preso = true; break; }
      const [u, v] = pend.splice(k, 1)[0]; termos.push(pcnt(h[u] & h[v])); h = poe(h, u, v); }
    if (preso) continue; gOk++;
    let soma = pascal(n).slice(); for (const c of termos) { const t = [0, 0, ...pascal(c)]; soma = soma.map((x, k) => x - (t[k] || 0)); }
    if (igual(soma, polC(g))) sOk++; }
  console.log('cordais aleatorios n=4..12: guloso chega a K_n em', gOk, 'de', gTot, '| (1+x)^n - soma x^2(1+x)^c = C(G) em', sOk, 'de', gOk);
} else if (modo === 'defeito') {
  console.log('n | p | grafos nao cordais | (min arestas ruins) = (min fill-in) | ruins < fill | ruins > fill | media ruins | media fill');
  for (const n of [5, 6, 7, 8]) for (const p of [.4, .6, .8]) { let tot = 0, bate = 0, menor = 0, maior = 0, sr = 0, sf = 0;
    for (let s = 1; s <= 60 && tot < 40; s++) { const g = aleat(n, p, n * 389 + s * 17 + p * 10); if (cordal(g) || naoArestas(g).length > 16) continue; tot++;
      const r = minRuins(g), f = minFill(g); sr += r; sf += f; if (r === f) bate++; else if (r < f) menor++; else maior++; }
    console.log(`${n} | ${p} | ${tot} | ${bate} | ${menor} | ${maior} | ${(sr / tot).toFixed(2)} | ${(sf / tot).toFixed(2)}`); }
} else console.log('uso: identidade | pascal | defeito');
