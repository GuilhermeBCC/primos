// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.de-para-modelo2
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-01
// atualizado_em: 2026-12-01
// Pedido do Guilherme (2026-12-01): de-para de equivalência grafo ↔ modelo 2 (aresta ⟺ mdc = 1), destacando onde falta
// trabalho para a paridade. Este script confere as linhas do de-para que ainda não tinham medição.
//  C1 conjunto independente ≠ "múltiplos de um primo": {6, 10, 15} e a contagem em {2..N} dos conjuntos independentes
//     maximais sem primo comum
//  C2 grau por Möbius: deg(v) = Σ_{d | rad v} μ(d)·#{s ∈ S : d | s}, menos 1 se v = 1; contra a contagem direta
//  C3 produto de todos os vértices, um primo por não-aresta: (∏ p)², igual em grafos com ω diferente
//  C4 acrescentar a aresta uv: no modelo "um primo por não-aresta" basta tirar 1 primo de u e de v; na cobertura gulosa,
//     tirar os primos comuns de u e v muda quantos outros pares?
//  C5 custo da codificação em grafos aleatórios: primos k (cobertura gulosa) contra n; fração de vértices leves (≤ 2 primos)
// Uso: node de-para-modelo2.js [semente=1]
let seed = +(process.argv[2] || 1);
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
const crivo = M => { const c = new Uint8Array(M + 1), o = []; for (let i = 2; i <= M; i++) if (!c[i]) { o.push(i); for (let j = i * i; j <= M; j += i) c[j] = 1; } return o; };
const PR = crivo(20000);
const primos = v => { const o = []; for (const p of PR) { if (p * p > v) break; if (v % p === 0) { o.push(p); while (v % p === 0) v /= p; } } if (v > 1) o.push(v); return o; };

console.log('== C1. Conjunto independente (dois a dois com mdc > 1) não é sempre "múltiplos de um primo" ==');
const T = [6, 10, 15];
console.log(`{6,10,15}: mdc dos pares = ${gcd(6, 10)}, ${gcd(6, 15)}, ${gcd(10, 15)}; mdc dos três = ${gcd(gcd(6, 10), 15)}`);
for (const N of [12, 16, 20]) {                     // conjuntos independentes maximais em {2..N}, força bruta em bitmask
  const V = []; for (let v = 2; v <= N; v++) V.push(v); const n = V.length; let maximais = 0, semComum = 0;
  for (let S = 1; S < 1 << n; S++) {
    const X = V.filter((_, i) => S >> i & 1); let ind = true;
    for (let i = 0; i < X.length && ind; i++) for (let j = i + 1; j < X.length; j++) if (gcd(X[i], X[j]) === 1) { ind = false; break; }
    if (!ind) continue;
    let maximal = true; for (let i = 0; i < n && maximal; i++) if (!(S >> i & 1) && X.every(x => gcd(x, V[i]) > 1)) maximal = false;
    if (!maximal) continue; maximais++; if (X.reduce(gcd) === 1) semComum++;
  }
  console.log(`N = ${N}: conjuntos independentes maximais em {2..N} = ${maximais}; sem primo comum a todos = ${semComum}`);
}

console.log('\n== C2. Grau por Möbius contra contagem direta ==');
{ let ok = 0, tot = 0;
  for (const N of [200, 500, 1000]) for (const q of [1, 0.5, 0.2]) {
    const S = []; for (let v = 1; v <= N; v++) if (q === 1 || rnd() < q) S.push(v);
    const mult = d => S.filter(s => s % d === 0).length;
    for (const v of S) { const P = v > 1 ? primos(v) : []; let soma = 0;
      for (let m = 0; m < 1 << P.length; m++) { let d = 1, b = 0; P.forEach((p, i) => { if (m >> i & 1) { d *= p; b++; } }); soma += (b % 2 ? -1 : 1) * mult(d); }
      const grau = soma - (v === 1 ? 1 : 0), direto = S.filter(s => s !== v && gcd(s, v) === 1).length; tot++; if (grau === direto) ok++; }
  }
  console.log(`grau por Möbius = contagem direta em ${ok}/${tot} vértices (N = 200, 500, 1000; S inteiro e sorteado com q = 0,5 e 0,2)`); }

console.log('\n== C3. Produto de todos os vértices (um primo por não-aresta) não determina ω ==');
for (const [nome, naoArestas, omega] of [['estrela K1,3 (não-arestas = triângulo 0-1-2)', [[0, 1], [0, 2], [1, 2]], 2], ['K3 ∪ K1 (não-arestas = estrela no 3)', [[0, 3], [1, 3], [2, 3]], 3]]) {
  const V = Array(4).fill(1); naoArestas.forEach(([u, v], i) => { V[u] *= PR[i]; V[v] *= PR[i]; });
  let w = 0; for (let S = 1; S < 16; S++) { const X = V.filter((_, i) => S >> i & 1); let c = true; for (let i = 0; i < X.length; i++) for (let j = i + 1; j < X.length; j++) if (gcd(X[i], X[j]) > 1) c = false; if (c) w = Math.max(w, X.length); }
  console.log(`${nome.padEnd(44)} vértices = ${V.join(', ').padEnd(12)} produto = ${V.reduce((a, b) => a * b)}  ω medido = ${w} (esperado ${omega})`);
}

function grafo(n, p) { const A = Array.from({ length: n }, () => new Uint8Array(n)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) A[i][j] = A[j][i] = 1; return A; }
function coberturaGulosa(n, A) {                    // cópia de modelo2-coprimos.js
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

console.log('\n== C4. Acrescentar a aresta uv na cobertura gulosa: quantos outros pares mudam? ==');
console.log('n   p    não-arestas  primos  pares afetados por inserção: média  máximo  inserções locais');
for (const n of [12, 18, 24]) for (const p of [0.3, 0.5, 0.7]) {
  const A = grafo(n, p), G = coberturaGulosa(n, A), P = Array.from({ length: n }, () => new Set());
  G.forEach((I, i) => I.forEach(x => P[x].add(i)));
  let soma = 0, max = 0, locais = 0, tot = 0;
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (!A[u][v]) {
    const comuns = [...P[u]].filter(g => P[v].has(g)); const Pu = new Set([...P[u]].filter(g => !comuns.includes(g))), Pv = new Set([...P[v]].filter(g => !comuns.includes(g)));
    let mudou = 0;
    for (let w = 0; w < n; w++) if (w !== u && w !== v) for (const [x, Px] of [[u, Pu], [v, Pv]]) { const antes = A[x][w] === 1, depois = ![...Px].some(g => P[w].has(g)); if (antes !== depois) mudou++; }
    tot++; soma += mudou; max = Math.max(max, mudou); if (!mudou) locais++;
  }
  console.log(`${String(n).padEnd(3)} ${p.toFixed(1)}  ${String(tot).padEnd(12)} ${String(G.length).padEnd(7)} ${(soma / tot).toFixed(2).padEnd(36)} ${String(max).padEnd(7)} ${locais}/${tot}`);
}

console.log('\n== C5. Custo da codificação: primos k contra n, e vértices leves (≤ 2 primos) ==');
console.log('n   p    k (gulosa)  k/n    2^k contra 2^n         leves   primos por vértice (média)');
for (const n of [12, 24, 48]) for (const p of [0.3, 0.5, 0.7, 0.9]) {
  const A = grafo(n, p), G = coberturaGulosa(n, A), cont = Array(n).fill(0); G.forEach(I => I.forEach(x => cont[x]++));
  const leves = cont.filter(c => c <= 2).length;
  console.log(`${String(n).padEnd(3)} ${p.toFixed(1)}  ${String(G.length).padEnd(11)} ${(G.length / n).toFixed(2).padEnd(6)} ${('2^' + G.length + ' contra 2^' + n).padEnd(22)} ${String(leves + '/' + n).padEnd(7)} ${(cont.reduce((a, b) => a + b) / n).toFixed(2)}`);
}
{ const N = 30000, r = Math.floor(Math.sqrt(N)), k = PR.filter(p => p <= r).length; let leves = 0; for (let v = 2; v <= N; v++) if (primos(v).length <= 2) leves++;
  console.log(`controle, inteiros 2..${N}: k = π(√N) = ${k}, k/n = ${(k / (N - 1)).toFixed(4)}; leves = ${leves}/${N - 1}`); }
