// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.modelo2-omega-inteiros
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-01
// atualizado_em: 2026-12-01
// Pedido do Guilherme (2026-12-01): testar no modelo 2 com os inteiros 1..N a hipótese de equacoes-transpostas-2026-12-01.md
// ("a aritmética só ajuda se os números tiverem relações próprias além das que o grafo impõe").
// Grafo: vértices = S ⊂ {1..N}, aresta ⟺ mdc = 1. Clique = números dois a dois coprimos.
//  Fato usado (prova curta no relatório): todo v ≤ N tem no máximo um fator primo > √N.
//  ARIT  ω exato pela aritmética: v = (máscara dos primos ≤ √N, primo grande L ou nada).
//        Os números com o mesmo L formam um grupo (no máximo um deles no clique). Programação dinâmica sobre as
//        2^k máscaras, k = π(√N): f[máscara] = maior clique usando exatamente esses primos pequenos.
//        Custo ~ |S| · 2^k, que não depende da estrutura do grafo.
//  GRAFO ω exato pelo grafo: MCQ (ramificação e poda com cota de cores gulosa) em bitset, sem olhar os números.
//  Controle: ARIT = GRAFO em todas as linhas; S = {1..N} inteiro dá π(N) + 1.
//  Famílias: cheio (S = 1..N), aleatório (cada inteiro entra com prob. q), suave (só os √N-suaves, sem primo grande),
//  pares (adversária para a cota de cores: S = {p·q : p < q primos ≤ √N}; clique = emparelhamento, ω = ⌊k/2⌋).
//  triplos (S = {p·q·r : p < q < r primos ≤ √N, p·q·r ≤ N}) e triplos-livre (qualquer p < q < r com p·q·r ≤ N; r pode ser
//  primo grande): clique = empacotamento de triplos disjuntos. Cota extra 'menor primo': num clique os menores primos são
//  distintos, então ω ≤ nº de menores primos distintos em S (+1 se 1 ∈ S); com 3 fatores, o menor é ≤ N^(1/3).
//  mistas (todos os primos ≤ √N, livres de quadrado): mix = pares ∪ triplos; mix-meio = cada número de mix com prob. 0,5;
//  mix-grandes = pares só com primos > N^(1/3) ∪ triplos (os pares ficam fora do alcance da cota 'menor primo').
//  Controle extra: em mix e mix-grandes, ω ≥ ⌊(nº de primos usados pelos pares)/2⌋ (os pares sozinhos já dão isso).
// Uso: node modelo2-omega-inteiros.js [semente=1] [pares|triplos|mistas]   (modo: só aquela família, N de 1000 a 4000)
let seed = +(process.argv[2] || 1);
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const crivo = M => { const c = new Uint8Array(M + 1), o = []; for (let i = 2; i <= M; i++) if (!c[i]) { o.push(i); for (let j = i * i; j <= M; j += i) c[j] = 1; } return o; };
const PR = crivo(100000);
const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
const pc = x => { let c = 0; while (x) { x &= x - 1; c++; } return c; };

function omegaArit(S, N) {
  const r = Math.floor(Math.sqrt(N)), peq = PR.filter(p => p <= r), k = peq.length;
  const grupos = new Map(), suaves = []; let um = 0;
  for (const v of S) {
    if (v === 1) { um = 1; continue; }
    let x = v, m = 0; peq.forEach((p, i) => { if (x % p === 0) { m |= 1 << i; while (x % p === 0) x /= p; } });
    if (x > 1) { if (!grupos.has(x)) grupos.set(x, []); grupos.get(x).push(m); } else suaves.push([m]);   // x > 1 é o primo grande
  }
  let f = new Int32Array(1 << k).fill(-1); f[0] = 0; let ops = 0;
  for (const g of [...grupos.values(), ...suaves]) {
    const nf = f.slice();
    for (const s of new Set(g)) for (let m = 0; m < 1 << k; m++) { ops++; if (f[m] >= 0 && !(m & s) && f[m] + 1 > nf[m | s]) nf[m | s] = f[m] + 1; }
    f = nf;
  }
  return { omega: f.reduce((a, b) => Math.max(a, b), 0) + um, k, ops, grupos: grupos.size, suaves: suaves.length };
}

function omegaGrafo(S) {                                   // MCQ em bitset (Uint32Array), só adjacência
  const n = S.length, W = (n + 31) >> 5, adj = Array.from({ length: n }, () => new Uint32Array(W));
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (gcd(S[i], S[j]) === 1) { adj[i][j >> 5] |= 1 << (j & 31); adj[j][i >> 5] |= 1 << (i & 31); }
  let best = 0, nos = 0;
  const lista = B => { const o = []; for (let w = 0; w < W; w++) { let x = B[w]; while (x) { const b = x & -x; o.push((w << 5) + 31 - Math.clz32(b)); x ^= b; } } return o; };
  const expandir = (tam, C) => {
    const ord = [], col = []; let resto = C.slice(), cor = 0;          // coloração gulosa: classes independentes
    const total = C.reduce((s, x) => s + pc(x), 0);
    while (ord.length < total) { cor++; const Q = resto.slice(); for (const v of lista(Q)) if (Q[v >> 5] >>> (v & 31) & 1) { ord.push(v); col.push(cor); resto[v >> 5] &= ~(1 << (v & 31)); for (let w = 0; w < W; w++) Q[w] &= ~adj[v][w]; Q[v >> 5] &= ~(1 << (v & 31)); } }
    for (let i = ord.length - 1; i >= 0; i--) {
      if (tam + col[i] <= best) return;
      const v = ord[i]; nos++;
      const novo = new Uint32Array(W); let vazio = true;
      for (let j = 0; j < i; j++) { const u = ord[j]; if (adj[v][u >> 5] >>> (u & 31) & 1) { novo[u >> 5] |= 1 << (u & 31); vazio = false; } }
      if (vazio) { if (tam + 1 > best) best = tam + 1; } else expandir(tam + 1, novo);
    }
  };
  const C = new Uint32Array(W); for (let i = 0; i < n; i++) C[i >> 5] |= 1 << (i & 31);
  expandir(0, C);
  return { omega: best, nos, m: adj.reduce((s, a) => s + a.reduce((t, x) => t + pc(x), 0), 0) / 2 };
}

const t = f => { const a = process.hrtime.bigint(); const r = f(); return [r, Number(process.hrtime.bigint() - a) / 1e6]; };
console.log('família     N     |S|   k=π(√N)  2^k     grupos suaves | ω arit  ω grafo  π(N)+1 | ops arit    ms arit | nós MCQ   ms grafo | menor primo | piso pares | bate');
let ok = 0, tot = 0;
const modo = process.argv[3];
const Ns = modo === 'pares' ? [1000, 1400, 1900, 2400, 3000, 3500, 4000] : modo === 'triplos' || modo === 'mistas' ? [1000, 2000, 3000, 4000] : [100, 300, 1000, 3000];
const fams = modo === 'pares' ? ['pares'] : modo === 'triplos' ? ['triplos', 'triplos-livre'] : modo === 'mistas' ? ['mix', 'mix-meio', 'mix-grandes'] : ['cheio', 'q=0.5', 'q=0.2', 'suave', 'pares'];
const fatores = v => { const o = []; for (const p of PR) { if (p * p > v) break; if (v % p === 0) { o.push(p); v /= p; if (v % p === 0) return null; } } if (v > 1) o.push(v); return o; };   // null se não é livre de quadrado
for (const N of Ns) for (const fam of fams) {
  const r = Math.floor(Math.sqrt(N)), peq = PR.filter(p => p <= r);
  const S = []; for (let v = 1; v <= N; v++) {
    if (fam === 'cheio') S.push(v);
    else if (fam === 'pares') { if (peq.some(p => v % p === 0 && v / p > p && peq.includes(v / p))) S.push(v); }
    else if (fam === 'triplos' || fam === 'triplos-livre') { const F = v > 1 ? fatores(v) : null; if (F && F.length === 3 && (fam === 'triplos-livre' || F[2] <= r)) S.push(v); }
    else if (fam.startsWith('mix')) { const F = v > 1 ? fatores(v) : null; if (!F || F[F.length - 1] > r) continue;
      const par = F.length === 2, tri = F.length === 3;
      if (fam === 'mix' && (par || tri)) S.push(v);
      else if (fam === 'mix-meio' && (par || tri) && rnd() < 0.5) S.push(v);
      else if (fam === 'mix-grandes' && ((par && F[0] ** 3 > N) || tri)) S.push(v); }
    else if (fam === 'suave') { let x = v; for (const p of peq) while (x % p === 0) x /= p; if (x === 1) S.push(v); }
    else if (rnd() < +fam.slice(2)) S.push(v);
  }
  const [a, ta] = t(() => omegaArit(S, N)), [g, tg] = t(() => omegaGrafo(S));
  const piN = PR.filter(p => p <= N).length; const bate = a.omega === g.omega && (fam !== 'cheio' || a.omega === piN + 1) && (fam !== 'pares' || a.omega === Math.floor(a.k / 2));
  const primosPares = new Set(S.flatMap(v => { const F = v > 1 ? fatores(v) : null; return F && F.length === 2 ? F : []; })).size;
  const pisoPares = Math.floor(primosPares / 2);
  const bate2 = bate && (!(fam === 'mix' || fam === 'mix-grandes') || a.omega >= pisoPares);
  if (!bate2 && bate) { tot++; console.log('<<< ω abaixo do piso dos pares', fam, N); }
  const menor = new Set(S.filter(v => v > 1).map(v => PR.find(p => v % p === 0))).size + (S.includes(1) ? 1 : 0);
  tot++; if (bate) ok++;
  console.log(`${fam.padEnd(10)} ${String(N).padEnd(5)} ${String(S.length).padEnd(5)} ${String(a.k).padEnd(8)} ${String(2 ** a.k).padEnd(7)} ${String(a.grupos).padEnd(6)} ${String(a.suaves).padEnd(6)} | ${String(a.omega).padEnd(7)} ${String(g.omega).padEnd(8)} ${String(piN + 1).padEnd(6)} | ${String(a.ops).padEnd(11)} ${ta.toFixed(1).padStart(7)} | ${String(g.nos).padEnd(9)} ${tg.toFixed(1).padStart(8)} | ${String(menor).padEnd(11)} | ${String(pisoPares).padEnd(10)} | ${bate ? 'sim' : '<<< DIVERGE'}`);
}
console.log(`\nresumo: ${ok}/${tot} linhas com ω aritmético = ω do grafo (e = π(N)+1 na família cheio, ⌊k/2⌋ na família pares)`);
