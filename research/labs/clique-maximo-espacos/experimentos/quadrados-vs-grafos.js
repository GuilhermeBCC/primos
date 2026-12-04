// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.quadrados-vs-grafos
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30
// Pergunta do Guilherme (2026-11-30): a inclusão-exclusão que dá 1/ζ(2) = Π(1 − 1/p²) tem um par em grafos, ou a
// ligação com k-cliques está forçada? Confere, em TODOS os grafos rotulados com n ≤ 7, quatro traduções:
//  A. nível de densidade: a média de a_k (k-cliques) sobre todos os grafos é C(n,k)·2^(−C(k,2)), produto exato
//     (cada aresta é um "primo" independente quando se sorteia o grafo);
//  B. grafo fixo, k fixo: o "produto de Euler" C(n,k)·Π_{não-arestas}(1 − R/N), R = C(n−2,k−2), N = C(n,k);
//  C. grafo fixo, polinômio inteiro C(G,x) = Σ a_k x^k: fatora sobre os componentes do complemento H
//     (os "primos" do grafo); emparelhamento dá (1+2x)^m · (1+x)^(n−2m), o par do Π(1 − 1/p²);
//  D. quantos grafos têm H conexo (um "primo" só, sem fatoração) e o tamanho do maior componente de H.
// Uso: node quadrados-vs-grafos.js [nMax=7]
const nMax = +(process.argv[2] || 7);
const binom = (a, b) => { if (b < 0 || b > a) return 0; let r = 1; for (let i = 1; i <= b; i++) r = r * (a - b + i) / i; return Math.round(r); };
const pop = x => { let c = 0; while (x) { c += x & 1; x >>>= 1; } return c; };
const polyEq = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);
function polyMul(a, b) { const r = new Array(a.length + b.length - 1).fill(0); a.forEach((x, i) => b.forEach((y, j) => { r[i + j] += x * y; })); return r; }
const pad = (p, n) => { const r = p.slice(); while (r.length < n + 1) r.push(0); return r.slice(0, n + 1); };

for (let n = 2; n <= nMax; n++) {
  const pares = []; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) pares.push([u, v]);
  const E = pares.length, G = 2 ** E;
  const somaA = new Array(n + 1).fill(0);
  let fatoraOk = 0, emparelh = 0, emparelhOk = 0, hConexo = 0;
  const maiorComp = new Array(n + 1).fill(0);
  const prodExato = new Array(n + 1).fill(0), prodCasos = new Array(n + 1).fill(0);
  const adj = new Array(n), ok = new Uint8Array(1 << n);
  for (let g = 0; g < G; g++) {
    adj.fill(0);
    pares.forEach(([u, v], i) => { if (g >> i & 1) { adj[u] |= 1 << v; adj[v] |= 1 << u; } });
    // cliques por DP: S é clique se S sem o menor vértice é clique e o menor vê o resto
    ok[0] = 1; const a = new Array(n + 1).fill(0); a[0] = 1;
    for (let S = 1; S < 1 << n; S++) {
      const low = S & -S, l = 31 - Math.clz32(low), R = S ^ low;
      ok[S] = ok[R] && (adj[l] & R) === R ? 1 : 0;
      if (ok[S]) a[pop(S)]++;
    }
    for (let k = 0; k <= n; k++) somaA[k] += a[k];
    // B. produto por não-aresta, k fixo (só quando há ≥ 2 não-arestas)
    const mBar = E - pop(g);
    if (mBar >= 2) for (let k = 2; k <= n; k++) {
      const N = binom(n, k), R = binom(n - 2, k - 2);
      // só conta caso com a_k > 0: com a_k = 0 o produto dá 0 em k = n (R = N) e passa por < 1e-9 por underflow
      // quando mBar é grande (k = n−1, n = 7: 232 grafos com 7·(2/7)^mBar < 1e-9), coincidências sem conteúdo
      if (a[k] === 0) continue;
      prodCasos[k]++;
      if (Math.abs(N * Math.pow(1 - R / N, mBar) - a[k]) < 1e-9) prodExato[k]++;
    }
    // C. componentes do complemento H
    const comps = []; let vistos = 0;
    for (let s = 0; s < n; s++) {
      if (vistos >> s & 1) continue;
      let W = 1 << s, fila = [s]; vistos |= W;
      while (fila.length) { const x = fila.pop(); const nh = ~adj[x] & ((1 << n) - 1) & ~(1 << x); for (let y = 0; y < n; y++) if (nh >> y & 1 && !(W >> y & 1)) { W |= 1 << y; vistos |= 1 << y; fila.push(y); } }
      comps.push(W);
    }
    let prod = [1];
    for (const W of comps) {
      const p = new Array(pop(W) + 1).fill(0);
      for (let S = W; ; S = (S - 1) & W) { if (ok[S]) p[pop(S)]++; if (!S) break; }
      prod = polyMul(prod, p);
    }
    if (polyEq(pad(prod, n), a)) fatoraOk++;
    const tam = comps.map(pop), maior = Math.max(...tam);
    maiorComp[maior]++;
    if (comps.length === 1 && n > 1) hConexo++;
    if (tam.every(t => t <= 2)) {                       // H é emparelhamento (mais vértices soltos)
      emparelh++;
      const m = tam.filter(t => t === 2).length;
      let f = [1]; for (let i = 0; i < m; i++) f = polyMul(f, [1, 2]); for (let i = 0; i < n - 2 * m; i++) f = polyMul(f, [1, 1]);
      if (polyEq(pad(f, n), a)) emparelhOk++;
    }
  }
  // A. soma exata sobre os grafos: Σ_G a_k = C(n,k)·2^(E − C(k,2))
  const aOk = somaA.every((s, k) => s === binom(n, k) * 2 ** (E - binom(k, 2)));
  console.log(`n=${n}  grafos=${G}`);
  console.log(`  A media de a_k = C(n,k)*2^-C(k,2): ${aOk ? 'exata' : 'FALHOU'} em k=0..${n}  [soma a_k: ${somaA.join(' ')}]`);
  console.log(`  B produto por nao-aresta exato (grafos com >=2 nao-arestas e a_k > 0), por k: ` +
    Array.from({ length: n - 1 }, (_, i) => `k=${i + 2}: ${prodExato[i + 2]}/${prodCasos[i + 2]}`).join('  '));
  console.log(`  C C(G,x) = produto sobre componentes de H: ${fatoraOk}/${G}; H emparelhamento: ${emparelh} grafos, (1+2x)^m(1+x)^(n-2m) certo em ${emparelhOk}/${emparelh}`);
  console.log(`  D H conexo (um componente): ${hConexo}/${G} = ${(hConexo / G).toFixed(4)}; maior componente de H por tamanho 1..n: ${maiorComp.slice(1).join(' ')}`);
}
