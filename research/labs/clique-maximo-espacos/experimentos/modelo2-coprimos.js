// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.modelo2-coprimos
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30
// Pedido do Guilherme (2026-11-30): aprofundar o modelo 2 (vértice = livre de quadrado, aresta <=> mdc = 1).
// Um primo p define o grupo V_p = vértices que p divide; S é clique <=> |S ∩ V_p| <= 1 para todo p.
//  A  inteiros 1..N: densidade de k-cliques do grafo de coprimalidade contra o produto de Euler de Tóth
//     T_k = prod_p (1-1/p)^(k-1) (1+(k-1)/p)   (fator local = P(no máximo um dos k é múltiplo de p))
//  B  grafo arbitrário: quantos primos precisa (um por não-aresta vs cobertura gulosa por conjuntos independentes),
//     e o contador por máscara de primos (generaliza o produto de Euler) contra força bruta
//  C  o "produto de Euler" C(n,k)·prod_p P(|S∩V_p|<=1) contra a contagem real: inteiros vs grafo aleatório
// Uso: node modelo2-coprimos.js [semente=1]
let seed = +(process.argv[2] || 1);
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const pc32 = x => { x -= (x >>> 1) & 0x55555555; x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
const binom = (a, b) => { if (b < 0 || b > a) return 0; let r = 1; for (let i = 1; i <= b; i++) r = r * (a - b + i) / i; return r; };
const crivo = M => { const c = new Uint8Array(M + 1), o = []; for (let i = 2; i <= M; i++) if (!c[i]) { o.push(i); for (let j = i * i; j <= M; j += i) c[j] = 1; } return o; };
const PRIMOS = crivo(1e6);

// conta cliques de tamanho 1..K num grafo dado por vizinhos "acima" em bitset
function contaCliques(n, adjAcima, K) {
  const W = (n + 31) >>> 5, cnt = Array(K + 1).fill(0); cnt[0] = 1; cnt[1] = n;
  const rec = (cand, s) => {
    for (let w = 0; w < W; w++) { let x = cand[w]; while (x) { const b = x & -x; x ^= b; const v = (w << 5) + 31 - Math.clz32(b);
      const nc = new Uint32Array(W); let tot = 0; for (let i = 0; i < W; i++) { nc[i] = cand[i] & adjAcima[v][i]; tot += pc32(nc[i]); }
      cnt[s + 2] += tot; if (s + 2 < K && tot) rec(nc, s + 1); } } };
  for (let v = 0; v < n; v++) { let tot = 0; for (let i = 0; i < W; i++) tot += pc32(adjAcima[v][i]); cnt[2] += tot; if (K > 2 && tot) rec(adjAcima[v], 1); }
  return cnt;
}
const bitsets = (n, adj) => { const W = (n + 31) >>> 5; return Array.from({ length: n }, (_, u) => { const b = new Uint32Array(W); for (let v = u + 1; v < n; v++) if (adj(u, v)) b[v >>> 5] |= 1 << (v & 31); return b; }); };
const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };

console.log('== A. Inteiros 1..N: densidade de k-cliques coprimos contra Tóth ==');
const toth = k => PRIMOS.reduce((a, p) => a * Math.pow(1 - 1 / p, k - 1) * (1 + (k - 1) / p), 1);
console.log('N    k  cliques          C(N,k)            densidade   T_k(produto)  razão');
for (const N of [100, 200, 400]) {
  const cnt = contaCliques(N, bitsets(N, (u, v) => gcd(u + 1, v + 1) === 1), 4);
  for (const k of [2, 3, 4]) { const d = cnt[k] / binom(N, k), t = toth(k);
    console.log(`${String(N).padEnd(4)} ${k}  ${String(cnt[k]).padEnd(16)} ${String(binom(N, k)).padEnd(17)} ${d.toFixed(5)}     ${t.toFixed(5)}       ${(d / t).toFixed(4)}`); }
}

console.log('\n== B. Grafo arbitrário: quantos primos, e o contador por máscara ==');
function grafo(n, p) { const A = Array.from({ length: n }, () => new Uint8Array(n)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) A[i][j] = A[j][i] = 1; return A; }
// cobre as não-arestas por conjuntos independentes de G (cliques do complemento), guloso
function coberturaGulosa(n, A) {
  const coberta = Array.from({ length: n }, () => new Uint8Array(n)), grupos = [];
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (!A[u][v] && !coberta[u][v]) {
    const I = [u, v];
    for (;;) { let melhor = -1, ganho = -1;
      for (let w = 0; w < n; w++) if (!I.includes(w) && I.every(x => !A[x][w])) { const g = I.filter(x => !coberta[x][w]).length; if (g > ganho) { ganho = g; melhor = w; } }
      if (melhor < 0) break; I.push(melhor); }
    for (const a of I) for (const b of I) if (a !== b) coberta[a][b] = 1;
    grupos.push(I);
  }
  return grupos;
}
const umPorNaoAresta = (n, A) => { const g = []; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (!A[u][v]) g.push([u, v]); return g; };
// contador por máscara: estado = primos já usados (BigInt), valor = cliques por tamanho
function contaPorMascara(n, grupos, K) {
  const m = Array(n).fill(0n); grupos.forEach((I, i) => I.forEach(x => { m[x] |= 1n << BigInt(i); }));
  let est = new Map([[0n, [1, ...Array(K).fill(0)]]]), pico = 1;
  for (let v = 0; v < n; v++) { const nov = new Map([...est].map(([k, c]) => [k, c.slice()]));   // cópia: sem isso, máscara 0 soma no próprio estado (corrigido 2026-11-30)
    for (const [mask, c] of est) if (!(mask & m[v])) { const k2 = mask | m[v], a = nov.get(k2) || Array(K + 1).fill(0);
      for (let s = 0; s < K; s++) a[s + 1] += c[s]; nov.set(k2, a); }
    est = nov; pico = Math.max(pico, est.size); }
  const tot = Array(K + 1).fill(0); for (const c of est.values()) c.forEach((x, i) => { tot[i] += x; });
  return { tot, estados: est.size, pico, m };
}
const confere = (n, grupos, A) => { const m = Array(n).fill(0n); grupos.forEach((I, i) => I.forEach(x => { m[x] |= 1n << BigInt(i); }));
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (!!A[u][v] !== ((m[u] & m[v]) === 0n)) return false; return true; };
console.log('n   rep        primos  representa  cliques(todas)  estados_finais  pico_estados  bate_força_bruta');
const casos = [];
for (const n of [12, 18, 24]) for (let t = 0; t < 3; t++) casos.push({ n, A: grafo(n, .5), nome: `aleat p=.5 #${t}` });
const m = 6; { const n = 2 * m, A = Array.from({ length: n }, (_, i) => Uint8Array.from({ length: n }, (_, j) => +(i !== j && (i < m) === (j < m)))); casos.push({ n, A, nome: `K${m} ∪ K${m} (complemento = K${m},${m})` }); }
{ const n = 18, A = Array.from({ length: n }, (_, i) => Uint8Array.from({ length: n }, (_, j) => +(i !== j && i % 3 !== j % 3))); casos.push({ n, A, nome: 'multipartido K6,6,6' }); }
for (const { n, A, nome } of casos) {
  const bruto = contaCliques(n, bitsets(n, (u, v) => A[u][v]), n), totalBruto = bruto.reduce((a, b) => a + b, 0) - 1;
  for (const [rep, g] of [['1/não-aresta', umPorNaoAresta(n, A)], ['gulosa', coberturaGulosa(n, A)]]) {
    const r = contaPorMascara(n, g, n), tot = r.tot.reduce((a, b) => a + b, 0) - 1;
    console.log(`${String(n).padEnd(3)} ${rep.padEnd(12)} ${String(g.length).padEnd(7)} ${String(confere(n, g, A)).padEnd(11)} ${String(totalBruto).padEnd(15)} ${String(r.estados).padEnd(15)} ${String(r.pico).padEnd(13)} ${r.tot.every((x, i) => x === bruto[i])}   [${nome}]`);
  }
}

console.log('\n== C. "Produto de Euler" C(n,k)·prod_p P(|S∩V_p|<=1) contra a contagem real ==');
const prodEuler = (n, tamanhos, k) => binom(n, k) * tamanhos.reduce((a, s) => a * (binom(n - s, k) + s * binom(n - s, k - 1)) / binom(n, k), 1);
console.log('grafo                         k  real        produto        razão');
for (const N of [200, 400]) {
  const cnt = contaCliques(N, bitsets(N, (u, v) => gcd(u + 1, v + 1) === 1), 4);
  const tam = PRIMOS.filter(p => p <= N).map(p => Math.floor(N / p));
  for (const k of [3, 4]) { const pr = prodEuler(N, tam, k); console.log(`inteiros 1..${String(N).padEnd(17)} ${k}  ${String(cnt[k]).padEnd(11)} ${pr.toFixed(1).padEnd(14)} ${(cnt[k] / pr).toFixed(4)}`); }
}
for (const { n, A, nome } of casos.filter(c => c.n >= 18)) {
  const cnt = contaCliques(n, bitsets(n, (u, v) => A[u][v]), 4), tam = coberturaGulosa(n, A).map(I => I.length);
  for (const k of [3, 4]) { const pr = prodEuler(n, tam, k); console.log(`${nome.slice(0, 29).padEnd(29)} ${k}  ${String(cnt[k]).padEnd(11)} ${pr.toFixed(1).padEnd(14)} ${pr ? (cnt[k] / pr).toFixed(4) : '-'}`); }
}

console.log('\n== D. Contador por máscara nos inteiros 1..N (primos <= N): quanto comprime ==');
console.log('N   primos  cliques(todas)    estados_finais  pico_estados  cliques/estado');
for (const N of [30, 40, 50, 60]) {
  const ps = PRIMOS.filter(p => p <= N), grupos = ps.map(p => { const I = []; for (let x = p; x <= N; x += p) I.push(x - 1); return I; });
  const r = contaPorMascara(N, grupos, 20), tot = r.tot.reduce((a, b) => a + b, 0) - 1;
  console.log(`${String(N).padEnd(3)} ${String(ps.length).padEnd(7)} ${String(tot).padEnd(17)} ${String(r.estados).padEnd(15)} ${String(r.pico).padEnd(13)} ${(tot / r.estados).toFixed(1)}`);
}
