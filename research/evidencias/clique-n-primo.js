// research-meta
// id: research.evidencias.clique-n-primo
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Pergunta do Guilherme (2026-11-02): grafos com número PRIMO de vértices têm alguma forma exclusiva
// de achar o clique máximo?
// (A) Grafo qualquer: passos da busca em G(n,1/2) para n = 26..31 (primos 29 e 31 no meio dos compostos).
// (B) Circulante (ligação depende só da distância): busca normal vs. busca fixando o vértice 0
//     (vale em todo grafo transitivo nos vértices, primo ou não) — para n primo e composto.
// (C) Paley: além do vértice 0, fixa a aresta {0,1} (vale porque o Paley é transitivo nas arestas).
// (D) Acolchoamento: grafo de n vértices + vértices soltos até o próximo primo tem o mesmo omega (omega >= 1).
// Busca: ramificação com limite de coloração gulosa (MCQ simples). Mede nós visitados.
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const r = rng(1);
const pop = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const low = m => 31 - Math.clz32(m & -m);
function busca(adj, inicio, base) { // inicio = candidatos, base = tamanho já fixado
  let best = 0, nos = 0;
  (function rec(cand, s) {
    nos++; if (!cand) { if (s > best) best = s; return; }
    // coloração gulosa: limite superior
    const ordem = [], cor = []; let resto = cand, c = 0;
    while (resto) { c++; let livre = resto; while (livre) { const v = low(livre); livre &= ~(1 << v) & ~adj[v]; resto &= ~(1 << v); ordem.push(v); cor.push(c); } }
    for (let i = ordem.length - 1; i >= 0; i--) {
      if (s + cor[i] <= best) return;
      const v = ordem[i]; rec(cand & adj[v], s + 1); cand &= ~(1 << v);
    }
  })(inicio, base);
  return { omega: best, nos };
}
const todos = n => n === 32 ? -1 >>> 0 : (1 << n) - 1;
function gnp(n) { const a = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < 0.5) { a[i] |= 1 << j; a[j] |= 1 << i; } return a; }
function circ(n, D) { return Array.from({ length: n }, (_, i) => { let m = 0; for (let j = 0; j < n; j++) if (i !== j && D.has(((j - i) % n + n) % n)) m |= 1 << j; return m; }); }
function circAleatorio(n) { const D = new Set(); for (let d = 1; d <= n / 2; d++) if (r() < 0.5) { D.add(d); D.add(n - d); } return circ(n, D); }
const isPrime = n => { for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return n > 1; };
const REP = 20;
console.log("(A) grafo qualquer G(n,1/2) | n | primo | nos_medios | omega_medio");
for (let n = 26; n <= 31; n++) { let s = 0, w = 0; for (let t = 0; t < REP; t++) { const x = busca(gnp(n), todos(n), 0); s += x.nos; w += x.omega; } console.log(`(A) | ${n} | ${isPrime(n)} | ${(s / REP).toFixed(0)} | ${(w / REP).toFixed(2)}`); }
console.log("(B) circulante | n | primo | nos_normal | nos_fixando_vertice_0 | razao | mesmo_omega");
for (let n = 26; n <= 31; n++) {
  let a = 0, b = 0, ok = true;
  for (let t = 0; t < REP; t++) { const g = circAleatorio(n), x = busca(g, todos(n), 0), y = busca(g, g[0], 1); a += x.nos; b += y.nos; ok = ok && x.omega === y.omega; }
  console.log(`(B) | ${n} | ${isPrime(n)} | ${(a / REP).toFixed(0)} | ${(b / REP).toFixed(0)} | ${(a / b).toFixed(1)} | ${ok}`);
}
{ const p = 29, Q = new Set(); for (let x = 1; x < p; x++) Q.add(x * x % p); const g = circ(p, Q);
  const x = busca(g, todos(p), 0), y = busca(g, g[0], 1), z = busca(g, g[0] & g[1], 2);
  console.log(`(C) Paley 29 | normal: omega=${x.omega} nos=${x.nos} | fixando 0: omega=${y.omega} nos=${y.nos} | fixando aresta {0,1}: omega=${z.omega} nos=${z.nos}`); }
{ let ok = 0; for (let t = 0; t < REP; t++) { const n = 24 + (t % 4), g = gnp(n); let q = n; while (!isPrime(q)) q++; const h = [...g, ...Array(q - n).fill(0)]; if (busca(g, todos(n), 0).omega === busca(h, todos(q), 0).omega) ok++; } console.log(`(D) acolchoando ate o proximo primo: mesmo omega em ${ok}/${REP}`); }
