// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.aglomerados-log
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30
// Pedido do Guilherme (2026-11-30): testar a expansão em aglomerados de log C(G,x), o par de
// log ζ(s) = Σ_p Σ_m p^(−ms)/m (quadrados-vs-grafos-2026-11-30 §4). C(G,x) = I(H,x), H = complemento de G.
// log C(G,x) = Σ_k b_k x^k; trabalha com c_k = k·b_k, inteiro: c_k = k·a_k − Σ_{j<k} c_j·a_{k−j}.
// Mede:
//  U. b_k pelo log da série = soma de Ursell sobre aglomerados (multiconjuntos X de k vértices com grafo de
//     incompatibilidade G_X conexo; φ(X) = (1/Π m_v!)·Σ_{E' ⊆ E(G_X) conexo gerador} (−1)^|E'|), todos os H com n ≤ 5;
//  L. localidade: b_k(H) = Σ_{S ⊆ V, H[S] conexo, |S| ≤ k} β_k(S), com β_k(S) = Σ_{T ⊆ S} (−1)^|S−T| b_k(H[T]);
//     confere β_k(S) = 0 sempre que H[S] é desconexo ou |S| > k, todos os grafos com n ≤ 6, k ≤ 6;
//  A. sinais alternados: (−1)^(k+1)·c_k ≥ 0, todos os grafos n ≤ 6 (k ≤ 14) e n = 7 (k ≤ 10);
//  R. raio: −c_(k+1)/c_k contra 1/|r|, r = raiz de menor módulo de C(G,x), em alguns grafos;
//  K. custo: nº de conjuntos conexos de H com tamanho ≤ k (os termos locais) contra C(n,k), em G(n,p).
// Uso: node aglomerados-log.js
const pop = x => { let c = 0; while (x) { c += x & 1; x >>>= 1; } return c; };
const fat = k => { let r = 1n; for (let i = 2n; i <= BigInt(k); i++) r *= i; return r; };
const gcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };

function cliquesPorTamanho(n, adj) { // a_k de G (DP por subconjunto); ok[S] = S é clique
  const ok = new Uint8Array(1 << n), a = new Array(n + 1).fill(0n); ok[0] = 1; a[0] = 1n;
  for (let S = 1; S < 1 << n; S++) { const low = S & -S, l = 31 - Math.clz32(low), R = S ^ low; ok[S] = ok[R] && (adj[l] & R) === R ? 1 : 0; if (ok[S]) a[pop(S)]++; }
  return { ok, a };
}
function cDeA(a, K) { // c_k = k·b_k, k = 1..K
  const c = new Array(K + 1).fill(0n);
  for (let k = 1; k <= K; k++) { let s = BigInt(k) * (a[k] || 0n); for (let j = 1; j < k; j++) s -= c[j] * (a[k - j] || 0n); c[k] = s; }
  return c;
}
function conexoMask(k, arestas, sel) { // arestas escolhidas por sel ligam os k pontos?
  const p = [...Array(k).keys()], f = x => p[x] === x ? x : (p[x] = f(p[x])); let c = k;
  arestas.forEach(([u, v], i) => { if (sel >> i & 1) { const a = f(u), b = f(v); if (a !== b) { p[a] = b; c--; } } }); return c === 1;
}
function ursell(n, adjH, k) { // b_k pela soma de aglomerados, como fração [num, den]
  let num = 0n, den = 1n;
  (function rec(start, X) {
    if (X.length === k) {
      const ar = []; for (let i = 0; i < k; i++) for (let j = i + 1; j < k; j++) if (X[i] === X[j] || (adjH[X[i]] >> X[j] & 1)) ar.push([i, j]);
      let s = 0n; for (let sel = 0; sel < 1 << ar.length; sel++) if (conexoMask(k, ar, sel)) s += pop(sel) % 2 ? -1n : 1n;
      if (s === 0n) return;
      const mult = {}; X.forEach(v => { mult[v] = (mult[v] || 0) + 1; }); let d = 1n; for (const v in mult) d *= fat(mult[v]);
      num = num * d + s * den; den *= d; const g = gcd(num, den); if (g > 1n) { num /= g; den /= g; }
      return;
    }
    for (let v = start; v < n; v++) { X.push(v); rec(v, X); X.pop(); }
  })(0, []);
  return [num, den];
}

// U. Ursell contra log, todos os H com n ≤ 5, k ≤ 4 (k ≤ 5 em n ≤ 4)
for (let n = 1; n <= 5; n++) {
  const pares = []; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) pares.push([u, v]);
  const K = n <= 4 ? 5 : 4; let ok = 0, tot = 0;
  for (let g = 0; g < 2 ** pares.length; g++) {
    const adjG = new Array(n).fill(0), adjH = new Array(n).fill(0);
    pares.forEach(([u, v], i) => { if (g >> i & 1) { adjG[u] |= 1 << v; adjG[v] |= 1 << u; } else { adjH[u] |= 1 << v; adjH[v] |= 1 << u; } });
    const { a } = cliquesPorTamanho(n, adjG), c = cDeA(a, K);
    for (let k = 1; k <= K; k++) { tot++; const [nu, de] = ursell(n, adjH, k); if (nu * BigInt(k) === c[k] * de) ok++; }
  }
  console.log(`U n=${n}: b_k(log) = soma de Ursell em ${ok}/${tot} pares (grafo, k), k <= ${K}`);
}

// L e A
for (let n = 1; n <= 7; n++) {
  const pares = []; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) pares.push([u, v]);
  const KA = n <= 6 ? 14 : 10, KL = Math.min(6, n), fazL = n <= 6;
  let altOk = 0, altTot = 0, lOk = 0, lTot = 0, betaNaoNulo = 0;
  for (let g = 0; g < 2 ** pares.length; g++) {
    const adjG = new Array(n).fill(0), adjH = new Array(n).fill(0);
    pares.forEach(([u, v], i) => { if (g >> i & 1) { adjG[u] |= 1 << v; adjG[v] |= 1 << u; } else { adjH[u] |= 1 << v; adjH[v] |= 1 << u; } });
    const { ok, a } = cliquesPorTamanho(n, adjG), c = cDeA(a, KA);
    for (let k = 1; k <= KA; k++) { altTot++; if ((k % 2 ? 1n : -1n) * c[k] >= 0n) altOk++; }
    if (!fazL) continue;
    // c_k(H[T]) para todo T: polinômio de cliques de G[T]
    const N = 1 << n, cT = new Array(N);
    for (let T = 0; T < N; T++) { const aT = new Array(n + 1).fill(0n); for (let S = T; ; S = (S - 1) & T) { if (ok[S]) aT[pop(S)]++; if (!S) break; } cT[T] = cDeA(aT, KL); }
    const conexoH = S => { if (!S) return false; let vis = S & -S, mud = true; while (mud) { mud = false; for (let v = 0; v < n; v++) if (vis >> v & 1) { const nv = vis | (adjH[v] & S); if (nv !== vis) { vis = nv; mud = true; } } } return vis === S; };
    for (let k = 1; k <= KL; k++) {
      let viol = false;
      for (let S = 1; S < N; S++) {
        let beta = 0n; for (let T = S; ; T = (T - 1) & S) { beta += ((pop(S) - pop(T)) % 2 ? -1n : 1n) * cT[T][k]; if (!T) break; }
        const deveSerZero = !conexoH(S) || pop(S) > k;
        if (deveSerZero && beta !== 0n) viol = true;
        if (!deveSerZero && beta !== 0n) betaNaoNulo++;
      }
      lTot++; if (!viol) lOk++;
    }
  }
  console.log(`n=${n} grafos=${2 ** pares.length}`);
  console.log(`  A (-1)^(k+1) c_k >= 0: ${altOk}/${altTot} pares (grafo, k), k <= ${KA}`);
  if (fazL) console.log(`  L beta_k(S) = 0 fora de {H[S] conexo, |S| <= k}: ${lOk}/${lTot} pares (grafo, k), k <= ${KL}; termos locais nao nulos: ${betaNaoNulo}`);
}

// R. raio de convergência em alguns grafos: −c_(k+1)/c_k contra 1/|r|
function raizMenorModulo(a) { // raiz real negativa de menor módulo por bisseção em [−1, 0) e além
  const f = x => a.reduce((s, c, i) => s + Number(c) * x ** i, 0);
  let lo = -1e-9, passo = 1e-3, x = lo; while (f(x) > 0 && x > -1e3) x -= passo, passo *= 1.05;
  let hi = x + passo / 1.05, l = x; for (let i = 0; i < 200; i++) { const m = (l + hi) / 2; if (f(m) > 0) hi = m; else l = m; }
  return (l + hi) / 2;
}
const exemplos = { 'ciclo C5 (G)': [[0, 1], [1, 2], [2, 3], [3, 4], [0, 4]], 'caminho P5 (G)': [[0, 1], [1, 2], [2, 3], [3, 4]], 'K3,3 (G)': [[0, 3], [0, 4], [0, 5], [1, 3], [1, 4], [1, 5], [2, 3], [2, 4], [2, 5]] };
for (const [nome, E] of Object.entries(exemplos)) {
  const n = 1 + Math.max(...E.flat()), adj = new Array(n).fill(0); E.forEach(([u, v]) => { adj[u] |= 1 << v; adj[v] |= 1 << u; });
  const { a } = cliquesPorTamanho(n, adj), c = cDeA(a, 40), r = raizMenorModulo(a);
  console.log(`R ${nome}: C = ${a.filter(x => x > 0n).join(' ')}; r = ${r.toFixed(6)}, 1/|r| = ${(1 / Math.abs(r)).toFixed(6)}; -c_k+1/c_k em k=10,20,39: ${[10, 20, 39].map(k => (-Number(c[k + 1]) / Number(c[k])).toFixed(6)).join(' ')}`);
}

// K. custo: conjuntos conexos de H com tamanho <= k (ESU), contra C(n,k)
let seed = 7; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const binom = (a, b) => { let r = 1; for (let i = 1; i <= b; i++) r = r * (a - b + i) / i; return Math.round(r); };
for (const [n, p, kmax] of [[40, 0.5, 6], [40, 0.9, 6], [80, 0.9, 6], [160, 0.95, 6]]) {
  const viz = Array.from({ length: n }, () => []);
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (!(rnd() < p)) { viz[u].push(v); viz[v].push(u); } // aresta de H = não-aresta de G
  const cont = new Array(kmax + 1).fill(0);
  for (let v = 0; v < n; v++) { // ESU (Wernicke): cada conjunto conexo uma vez, com v como menor vértice
    const sub = new Set([v]);
    (function ext(ext0) {
      cont[sub.size]++; if (sub.size === kmax) return;
      const lista = [...ext0];
      while (lista.length) {
        const w = lista.pop();
        const novo = new Set(lista);
        for (const x of viz[w]) if (x > v && !sub.has(x) && !sub.has(x) && ![...sub].some(s => viz[s].includes(x)) ) novo.add(x);
        sub.add(w); ext(novo); sub.delete(w);
      }
    })(new Set(viz[v].filter(x => x > v)));
  }
  const grauH = viz.reduce((s, l) => s + l.length, 0) / n;
  console.log(`K G(${n},${p}) grau medio de H ${grauH.toFixed(1)}: ` + Array.from({ length: kmax }, (_, i) => `k=${i + 1}: ${cont[i + 1]} conexos / C(n,k)=${binom(n, i + 1)}`).join('; '));
}
