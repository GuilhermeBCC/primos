// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.exato-abertas
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-01
// atualizado_em: 2026-12-01
// Pedido do Guilherme (2026-12-01): atacar as classes abertas de cobertura-melhor-2026-12-01.md (bipartido, grade, esparso)
// com cobertura EXATA em n pequeno.
// k_peq*(G) = menor número de primos pequenos da codificação A1 sobre TODAS as colorações e TODAS as coberturas.
//  - Basta olhar colorações maximais (nenhum par de classes pode virar uma só classe independente): juntar classes só cobre
//    mais pares, então nunca piora.
//  - Basta usar conjuntos independentes maximais como primos pequenos: aumentar um conjunto independente não desfaz aresta.
//  - Para cada coloração maximal: cobertura exata dos pares não-aresta entre cores distintas, por aprofundamento iterativo,
//    ramificando no par descoberto com menos conjuntos que o contêm. Cota de baixo em cada nó: pares descobertos duas a duas
//    incompatíveis (nenhum conjunto independente contém dois), escolhidos de forma gulosa; cada conjunto cobre ≤ 1 deles.
//  - Uma coloração só é resolvida se a cota de baixo dela for menor que o melhor valor já achado.
// Confere: a melhor solução codificada em inteiros reproduz o grafo (mdc em BigInt, todos os pares); k_peq* ≥ piso e
// k_peq* ≤ cima, com piso e cima de cobertura-melhor.js.
// Uso: node exato-abertas.js [semente=1] [nmax=16]
const { dsatur, maioresPrimeiro, exata } = require('./a1-coloracao-primos-grandes.js');
const { gulosaAleatoria, coberturaConjuntos, codifica, pisoExclusao } = require('./cobertura-melhor.js');
let seed = +(process.argv[2] || 1); const BASE = seed, NMAX = +(process.argv[3] || 16);
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const vazio = n => Array.from({ length: n }, () => new Uint8Array(n));
const liga = (A, i, j) => { if (i !== j) A[i][j] = A[j][i] = 1; };
const pc = x => { x -= (x >>> 1) & 0x55555555; x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24; };

// ---------- famílias ----------
const familias = {
  'bipartido p=0.5': n => { const A = vazio(n), h = n >> 1; for (let i = 0; i < h; i++) for (let j = h; j < n; j++) if (rnd() < 0.5) liga(A, i, j); return A; },
  'grade r×c': n => { const [r, c] = { 6: [2, 3], 8: [2, 4], 10: [2, 5], 12: [3, 4], 14: [2, 7], 16: [4, 4] }[n], m = r * c, A = vazio(m);
    for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) { if (i + 1 < r) liga(A, i * c + j, (i + 1) * c + j); if (j + 1 < c) liga(A, i * c + j, i * c + j + 1); } return A; },
  'esparso grau médio 3': n => { const A = vazio(n), p = 3 / (n - 1); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) liga(A, i, j); return A; },
  'ciclo C_n': n => { const A = vazio(n); for (let i = 0; i < n; i++) liga(A, i, (i + 1) % n); return A; },
  'união de cliques (s=4) [controle]': n => { const A = vazio(n); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (Math.floor(i / 4) === Math.floor(j / 4)) liga(A, i, j); return A; },
  // m arestas disjuntas: subgrafo induzido de grade, ciclo e esparso (emparelhamento induzido). k* é monótono em subgrafo
  // induzido, então k*(mK_2) é piso para todo grafo com emparelhamento induzido de tamanho m.
  'mK_2 (m = n/2)': n => { const A = vazio(n); for (let i = 0; i < n; i += 2) liga(A, i, i + 1); return A; },
};

// ---------- exato ----------
// fixa: lista de classes (listas de vértices); se dada, resolve só essa coloração.
// n ≤ 31: máscaras de 32 bits, e (1 << 32) − 1 daria 0.
function exato(n, A, fixa = null) {
  if (n > 31) throw new Error('exato: n > 31');
  const adj = Array.from({ length: n }, (_, v) => { let m = 0; for (let u = 0; u < n; u++) if (A[v][u]) m |= 1 << u; return m; });
  const full = (1 << n) - 1, nadj = adj.map((m, v) => full & ~m & ~(1 << v));
  // conjuntos independentes maximais (Bron–Kerbosch com pivô no complemento)
  const MIS = [];
  const bk = (R, P, X) => { if (!P && !X) { MIS.push(R); return; } const PX = P | X; let piv = 31 - Math.clz32(PX), best = -1;
    for (let w = PX; w; w &= w - 1) { const u = 31 - Math.clz32(w & -w), c = pc(P & nadj[u]); if (c > best) { best = c; piv = u; } }
    for (let cand = P & ~nadj[piv]; cand; cand &= cand - 1) { const v = 31 - Math.clz32(cand & -cand); bk(R | (1 << v), P & nadj[v], X & nadj[v]); P &= ~(1 << v); X |= 1 << v; } };
  bk(0, full, 0);
  const NE = [], id = vazio(n).map(l => Array.from(l, () => -1));
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (!A[u][v]) { id[u][v] = id[v][u] = NE.length; NE.push([u, v]); }
  const m = NE.length, W = Math.max(1, Math.ceil(m / 32));
  const nova = () => new Uint32Array(W), set = (b, i) => { b[i >>> 5] |= 1 << (i & 31); }, tem = (b, i) => (b[i >>> 5] >>> (i & 31)) & 1;
  const cob = MIS.map(S => { const b = nova(); NE.forEach(([u, v], i) => { if ((S >>> u & 1) && (S >>> v & 1)) set(b, i); }); return b; });
  const contem = NE.map((_, i) => MIS.map((_, s) => s).filter(s => tem(cob[s], i)));
  const compat = NE.map(([a, b]) => { const c = nova(); NE.forEach(([x, y], j) => { const U = (1 << a) | (1 << b) | (1 << x) | (1 << y); let ind = true; for (let w = U; w && ind; w &= w - 1) { const z = 31 - Math.clz32(w & -w); if (adj[z] & U) ind = false; } if (ind) set(c, j); }); return c; });
  const LB = unc => { const esc = nova(); let k = 0; for (let i = 0; i < m; i++) if (tem(unc, i)) { let ok = true; for (let w = 0; w < W; w++) if (esc[w] & compat[i][w]) { ok = false; break; } if (ok) { set(esc, i); k++; } } return k; };
  let nos = 0;
  const sc = (unc, prof, cap, pilha) => { nos++;
    let p = -1, menor = Infinity; for (let i = 0; i < m; i++) if (tem(unc, i) && contem[i].length < menor) { menor = contem[i].length; p = i; }
    if (p < 0) return true; if (prof + LB(unc) > cap) return false;
    for (const s of contem[p]) { const nu = nova(); for (let w = 0; w < W; w++) nu[w] = unc[w] & ~cob[s][w]; pilha.push(s); if (sc(nu, prof + 1, cap, pilha)) return true; pilha.pop(); }
    return false; };
  const residuo = classes => { const unc = nova(), cor = Array(n); classes.forEach((c, i) => { for (let w = c; w; w &= w - 1) cor[31 - Math.clz32(w & -w)] = i; }); NE.forEach(([u, v], i) => { if (cor[u] !== cor[v]) set(unc, i); }); return unc; };
  let melhor = Infinity, sol = null, colorMax = 0, resolvidas = 0;
  const resolve = classes => { const unc = residuo(classes), lb = LB(unc); if (lb >= melhor) return; resolvidas++;
    for (let cap = lb; cap < melhor; cap++) { const pilha = []; if (sc(unc, 0, cap, pilha)) { melhor = cap; sol = { classes: classes.slice(), peq: pilha.map(s => MIS[s]) }; return; } } };
  if (fixa) { resolve(fixa.map(I => I.reduce((x, v) => x | (1 << v), 0))); return { k: melhor, sol, mis: MIS.length, colorMax: 1, resolvidas, nos }; }
  // começa por uma coloração boa (DSATUR) para ter um teto cedo
  resolve(dsatur(n, A).map(I => I.reduce((x, v) => x | (1 << v), 0)));
  const classes = [];
  const enumera = v => {
    if (v === n) { for (let i = 0; i < classes.length; i++) for (let j = i + 1; j < classes.length; j++) { let ok = true; for (let w = classes[i]; w; w &= w - 1) if (adj[31 - Math.clz32(w & -w)] & classes[j]) { ok = false; break; } if (ok) return; }
      colorMax++; resolve(classes); return; }
    for (let i = 0; i < classes.length; i++) if (!(adj[v] & classes[i])) { classes[i] |= 1 << v; enumera(v + 1); classes[i] &= ~(1 << v); }
    classes.push(1 << v); enumera(v + 1); classes.pop(); };
  enumera(0);
  return { k: melhor, sol, mis: MIS.length, colorMax, resolvidas, nos };
}

// ---------- modo "cresce": cota de cima em n grande ----------
// Para ver se k_peq cresce como log n ou como n. Colorações: DSATUR, maiores primeiro e, nos bipartidos, a bipartição.
// Cobertura de cobertura-melhor.js. Só cota de cima: não decide a classe, mostra a forma do crescimento.
if (process.argv[3] === 'cresce') {
  const grade = (r, c) => { const A = vazio(r * c); for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) { if (i + 1 < r) liga(A, i * c + j, (i + 1) * c + j); if (j + 1 < c) liga(A, i * c + j, i * c + j + 1); } return A; };
  const casos = [];
  for (const r of [4, 6, 8, 11, 16]) casos.push(['grade r×r', grade(r, r), (i) => ((Math.floor(i / r) + i % r) & 1)]);
  for (const n of [16, 36, 64, 121, 256]) casos.push(['ciclo C_n', familias['ciclo C_n'](n), (i) => (n % 2 ? null : i & 1)]);
  for (const n of [16, 36, 64, 121, 256]) casos.push(['esparso grau médio 3', familias['esparso grau médio 3'](n), null]);
  for (const n of [16, 36, 64, 121, 256]) casos.push(['bipartido p=0.5', familias['bipartido p=0.5'](n), (i) => (i < (n >> 1) ? 0 : 1)]);
  console.log('família                 n     cima  cima/log2 n  cima/n   coloração  exata  ms');
  for (const [nome, A, lado] of casos) {
    const n = A.length, t0 = Date.now();
    const cols = [['DSATUR', dsatur(n, A)], ['maiores', maioresPrimeiro(n, A)]];
    if (lado && lado(0) !== null) cols.push(['bipartição', [0, 1].map(s => [...Array(n).keys()].filter(i => lado(i) === s))]);
    let best = null; for (const [rot, C] of cols) { const P = coberturaConjuntos(n, A, C); if (!best || P.length < best.P.length) best = { rot, C, P }; }
    const { V } = codifica(n, best.C, best.P), ex = exata(n, A, V);
    console.log(`${nome.padEnd(23)} ${String(n).padEnd(5)} ${String(best.P.length).padEnd(5)} ${(best.P.length / Math.log2(n)).toFixed(2).padEnd(12)} ${(best.P.length / n).toFixed(3).padEnd(8)} ${best.rot.padEnd(10)} ${String(ex).padEnd(6)} ${Date.now() - t0}`);
  }
  process.exit(0);
}

// ---------- modo "aleatoria": teto O(Δ² log n) pelo método probabilístico ----------
// Cada rodada sorteia T (cada vértice com probabilidade q = 1/(Δ+1)) e usa I = {v ∈ T sem vizinho em T}, que é independente.
// Uma não-aresta {u,v} cai em I com probabilidade ≥ q²(1−q)^(2Δ) ≥ e^(−2)/(Δ+1)²; então, com
// t > ln(C(n,2)) · e²(Δ+1)², o número esperado de pares descobertos é < 1 e existe cobertura com t conjuntos.
// Coloração trivial (cada vértice na sua classe): k_peq* ≤ rodadas usadas. Aqui as rodadas são sorteadas até cobrir tudo,
// e a cobertura é conferida par a par; em n ≤ 256 também pela codificação em inteiros (mdc em BigInt).
if (process.argv[3] === 'aleatoria') {
  const grade = (r, c) => { const A = vazio(r * c); for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) { if (i + 1 < r) liga(A, i * c + j, (i + 1) * c + j); if (j + 1 < c) liga(A, i * c + j, i * c + j + 1); } return A; };
  const casos = [];
  for (const r of [8, 16, 32]) casos.push(['grade r×r', grade(r, r)]);
  for (const n of [64, 256, 1024, 4096]) casos.push(['ciclo C_n', familias['ciclo C_n'](n)]);
  console.log('família       n     Δ   rodadas  rodadas/log2 n  teto e²(Δ+1)²ln C(n,2)  cobertura  exata');
  for (const [nome, A] of casos) {
    const n = A.length, viz = A.map(l => { const L = []; l.forEach((x, j) => { if (x) L.push(j); }); return L; }), D = Math.max(...viz.map(l => l.length)), q = 1 / (D + 1);
    const desc = new Uint8Array(n * n); let resta = 0; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (!A[u][v]) { desc[u * n + v] = 1; resta++; }
    const sets = [], emT = new Uint8Array(n);
    while (resta > 0) { for (let v = 0; v < n; v++) emT[v] = rnd() < q ? 1 : 0;
      const I = []; for (let v = 0; v < n; v++) if (emT[v] && viz[v].every(u => !emT[u])) I.push(v);
      for (let a = 0; a < I.length; a++) for (let b = a + 1; b < I.length; b++) { const k = I[a] * n + I[b]; if (desc[k]) { desc[k] = 0; resta--; } }
      sets.push(I); }
    let indep = sets.every(I => I.every((u, a) => I.every((v, b) => a === b || !A[u][v])));
    const teto = Math.ceil(Math.exp(2) * (D + 1) ** 2 * Math.log(n * (n - 1) / 2));
    let ex = '-'; if (n <= 256) { const { V } = codifica(n, Array.from({ length: n }, (_, v) => [v]), sets); ex = String(exata(n, A, V)); }
    console.log(`${nome.padEnd(13)} ${String(n).padEnd(5)} ${String(D).padEnd(3)} ${String(sets.length).padEnd(8)} ${(sets.length / Math.log2(n)).toFixed(1).padEnd(15)} ${String(teto).padEnd(23)} ${(indep && resta === 0 ? 'completa' : 'FALHA').padEnd(10)} ${ex}`);
  }
  process.exit(0);
}

// ---------- modo "uniao": união de t cliques de tamanho s = 4, piso e teto em log t ----------
// Piso: max(12, Bollobás(t)). 12 é o valor fechado em t = 4 (cobertura-melhor), herdado por subgrafo induzido. Bollobás:
// uma aresta por clique forma um emparelhamento induzido de tamanho t, então k* ≥ min{k : C(2k+2, k+1) ≥ t}.
// Teto: cores = as s funções constantes (cobrem os pares com o mesmo índice dentro da clique); cada primo pequeno é uma
// função f: [t] → [s] sorteada uniformemente, o conjunto independente {(i, f(i))}. Um par ((i,a),(j,b)), i < j, a ≠ b, cai
// num sorteio com probabilidade 1/s². Com R > s²·ln(C(t,2)·s(s−1)) sorteios, o esperado de pares descobertos é < 1.
// Simulação: sorteia até cobrir tudo; confere a cobertura par a par e, em n ≤ 256, a codificação em inteiros.
if (process.argv[3] === 'uniao') {
  const s = 4, Cb = (n, k) => { let r = 1; for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1); return Math.round(r); };
  const bollobas = m => { let k = 0; while (Cb(2 * k + 2, k + 1) < m) k++; return k; };
  console.log('t     n     piso (max 12, Bollobás)  sorteios  sorteios/log2 t  teto provado  cobertura  exata');
  for (const t of [4, 8, 16, 32, 64, 128, 256, 1024]) {
    const n = t * s, pares = t * (t - 1) / 2 * s * (s - 1), teto = Math.floor(s * s * Math.log(pares)) + 1;
    const falta = new Uint8Array(t * t * s * s); let resta = 0;
    for (let i = 0; i < t; i++) for (let j = i + 1; j < t; j++) for (let a = 0; a < s; a++) for (let b = 0; b < s; b++) if (a !== b) { falta[((i * t + j) * s + a) * s + b] = 1; resta++; }
    const L = [];
    while (resta > 0) { const f = Array.from({ length: t }, () => Math.floor(rnd() * s));
      for (let i = 0; i < t; i++) for (let j = i + 1; j < t; j++) { const k = ((i * t + j) * s + f[i]) * s + f[j]; if (falta[k]) { falta[k] = 0; resta--; } }
      L.push(f); }
    let ex = '-';
    if (n <= 256) { const A = vazio(n); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && Math.floor(i / s) === Math.floor(j / s)) A[i][j] = 1;
      const cores = Array.from({ length: s }, (_, a) => Array.from({ length: t }, (_, i) => i * s + a)), peq = L.map(f => f.map((a, i) => i * s + a));
      ex = String(exata(n, A, codifica(n, cores, peq).V)); }
    // tentativas com exatamente R = teto sorteios: o teto garante que alguma cobre (esperado de descobertos < 1)
    let cobrem = 0, maxDesc = 0; const TENT = t <= 256 ? 20 : 5;
    for (let tent = 0; tent < TENT; tent++) { const fz = new Uint8Array(t * t * s * s); let r2 = 0;
      for (let i = 0; i < t; i++) for (let j = i + 1; j < t; j++) for (let a = 0; a < s; a++) for (let b = 0; b < s; b++) if (a !== b) { fz[((i * t + j) * s + a) * s + b] = 1; r2++; }
      for (let R = 0; R < teto && r2 > 0; R++) { const f = Array.from({ length: t }, () => Math.floor(rnd() * s));
        for (let i = 0; i < t; i++) for (let j = i + 1; j < t; j++) { const k = ((i * t + j) * s + f[i]) * s + f[j]; if (fz[k]) { fz[k] = 0; r2--; } } }
      if (r2 === 0) cobrem++; if (r2 > maxDesc) maxDesc = r2; }
    console.log(`${String(t).padEnd(5)} ${String(n).padEnd(5)} ${(Math.max(12, bollobas(t)) + ' (' + bollobas(t) + ')').padEnd(24)} ${String(L.length).padEnd(9)} ${(L.length / Math.log2(t)).toFixed(1).padEnd(16)} ${String(teto).padEnd(13)} ${(resta === 0 ? 'completa' : 'FALHA').padEnd(10)} ${ex.padEnd(6)} ${cobrem}/${TENT} com R = teto (máx. descobertos ${maxDesc})`);
  }
  process.exit(0);
}

// ---------- modo "mapa": tetos por construção e exato pequeno para as classes do mapa ----------
// Kneser K(k,2) (pares de [k], aresta = pares disjuntos): primos pequenos = estrelas {pares que contêm i}, independentes
// porque dois pares com i em comum não são disjuntos; coloração trivial. Teto k*(K(k,2)) ≤ k = O(√n).
// Coprimos 1..n: cores = primos > √n (cada número tem no máximo um; múltiplos de p formam conjunto independente);
// primos pequenos = primos ≤ √n. Teto k* ≤ π(√n). Números sem primo > √n ficam cada um na sua cor.
// Multipartido (partes de 3): cores = as partes; k* = 0.
// Cada construção é conferida pela codificação em inteiros; o exato (n ≤ 24) mostra quanto o teto está acima do mínimo.
if (process.argv[3] === 'mapa') {
  const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
  const ehPrimo = p => { if (p < 2) return false; for (let d = 2; d * d <= p; d++) if (p % d === 0) return false; return true; };
  console.log('classe            parâmetro  n     teto (construção)  exata  k* exato (n ≤ 24)');
  for (const k of [5, 6, 7, 8, 10, 14, 20]) {
    const E = []; for (let i = 0; i < k; i++) for (let j = i + 1; j < k; j++) E.push([i, j]);
    const n = E.length, A = vazio(n); for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) if (a !== b && !E[a].some(x => E[b].includes(x))) A[a][b] = 1;
    const estrela = i => E.map((e, v) => e.includes(i) ? v : -1).filter(v => v >= 0);
    const peq = Array.from({ length: k }, (_, i) => estrela(i));
    const ex = exata(n, A, codifica(n, Array.from({ length: n }, (_, v) => [v]), peq).V);
    // variante k − 1: estrelas 0..k−2 pequenas; a estrela de k−1 vira uma cor; os demais pares ficam cada um na sua cor
    const ultima = estrela(k - 1), coresK1 = [ultima, ...[...Array(n).keys()].filter(v => !ultima.includes(v)).map(v => [v])];
    const ex1 = exata(n, A, codifica(n, coresK1, peq.slice(0, k - 1)).V);
    const ks = n <= 24 ? exato(n, A).k : '-';
    console.log(`${'Kneser K(k,2)'.padEnd(17)} k=${String(k).padEnd(8)} ${String(n).padEnd(5)} ${(k + ' e ' + (k - 1)).padEnd(18)} ${(ex + '/' + ex1).padEnd(6)} ${ks}`);
  }
  for (const N of [12, 16, 20, 24, 48, 100, 200]) {
    const n = N, A = vazio(n); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && gcd(i + 1, j + 1) === 1) A[i][j] = 1;
    const r = Math.floor(Math.sqrt(n)), peqP = [], grandes = new Map();
    for (let p = 2; p <= n; p++) if (ehPrimo(p)) { if (p <= r) peqP.push(p); else grandes.set(p, []); }
    const cores = [];
    for (let v = 0; v < n; v++) { const x = v + 1; let g = null; for (const p of grandes.keys()) if (x % p === 0) g = p; if (g) grandes.get(g).push(v); else cores.push([v]); }
    for (const L of grandes.values()) if (L.length) cores.push(L);
    const peq = peqP.map(p => [...Array(n).keys()].filter(v => (v + 1) % p === 0));
    const ex = exata(n, A, codifica(n, cores, peq).V), ks = n <= 24 ? exato(n, A).k : '-';
    console.log(`${'coprimos 1..n'.padEnd(17)} N=${String(N).padEnd(8)} ${String(n).padEnd(5)} ${(peqP.length + ' = π(√n)').padEnd(18)} ${String(ex).padEnd(6)} ${ks}`);
  }
  { const n = 24, A = vazio(n); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (Math.floor(i / 3) !== Math.floor(j / 3)) liga(A, i, j);
    const cores = Array.from({ length: 8 }, (_, c) => [3 * c, 3 * c + 1, 3 * c + 2]);
    console.log(`${'multipartido s=3'.padEnd(17)} ${'8 partes'.padEnd(10)} ${String(n).padEnd(5)} ${'0'.padEnd(18)} ${String(exata(n, A, codifica(n, cores, []).V)).padEnd(6)} ${exato(n, A).k}`); }
  process.exit(0);
}

// ---------- modo "mk2": k*(mK_2) exato por redução ----------
// Em mK_2 (arestas a_i b_i), pode-se supor que b_i recebe exatamente os primos pequenos que a_i não recebe: aumentar o
// conjunto de primos pequenos de um vértice só cria interseções, e a única restrição é a_i, b_i disjuntos (é o que mantém
// cada primo pequeno independente). Então uma codificação com k primos pequenos é S_1..S_m ⊆ [k] mais uma coloração, e
// os pares que não se intersectam nos pequenos precisam da mesma cor:
//   a_i, a_j se S_i ∩ S_j = ∅;  b_i, b_j se S_i ∪ S_j = [k];  a_i, b_j se S_i ⊆ S_j.
// Cores obrigatórias = componentes (união de conjuntos); a codificação existe ⟺ nenhum componente junta a_i com b_i.
// Busca: multiconjuntos S_1 ≤ … ≤ S_m (a ordem dos pares não importa), com poda a cada par acrescentado.
// Confere a solução achada pela codificação em inteiros e compara com a busca geral (n ≤ 12) e com Sperner.
if (process.argv[3] === 'mk2') {
  const Cb = (n, k) => { let r = 1; for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1); return Math.round(r); };
  const sperner = m => { let N = 1; while (Cb(N, N >> 1) < m) N++; return N; };
  const bollobas = m => { let k = 0; while (Cb(2 * k + 2, k + 1) < m) k++; return k; };
  const viavel = (m, k) => {
    const full = (1 << k) - 1, S = [], pai = [];
    const acha = x => { while (pai[x] !== x) x = pai[x] = pai[pai[x]]; return x; };
    let nos = 0;
    const dfs = (i, desde) => {
      if (i === m) return true;
      for (let s = desde; s <= full; s++) { nos++;
        const salvo = pai.slice(); pai.push(2 * i, 2 * i + 1);                  // a_i = 2i, b_i = 2i+1
        const une = (x, y) => { x = acha(x); y = acha(y); if (x !== y) pai[x] = y; };
        for (let j = 0; j < i; j++) { const t = S[j];
          if (!(s & t)) une(2 * i, 2 * j); if ((s | t) === full) une(2 * i + 1, 2 * j + 1);
          if (!(s & ~t & full)) une(2 * i, 2 * j + 1); if (!(t & ~s & full)) une(2 * i + 1, 2 * j); }
        let ok = true; for (let j = 0; j <= i && ok; j++) if (acha(2 * j) === acha(2 * j + 1)) ok = false;
        if (ok) { S.push(s); if (dfs(i + 1, s)) return true; S.pop(); }
        pai.length = 0; pai.push(...salvo);
      }
      return false; };
    const achou = dfs(0, 0);
    return { achou, S: S.slice(), pai: pai.slice(), nos, acha };
  };
  console.log('m    n    k*(mK_2)  Sperner S(m)  Bollobás  nós (último k inviável)  exata');
  for (let m = 2; m <= 12; m++) {
    let k = 0, r, inviavel = null; for (;;) { r = viavel(m, k); if (r.achou) break; inviavel = r.nos; k++; }
    // confere: codifica e testa mdc em todos os pares
    const n = 2 * m, A = vazio(n); for (let i = 0; i < m; i++) liga(A, 2 * i, 2 * i + 1);
    const raiz = x => { while (r.pai[x] !== x) x = r.pai[x]; return x; }, grupos = new Map();
    for (let v = 0; v < n; v++) { const g = raiz(v); if (!grupos.has(g)) grupos.set(g, []); grupos.get(g).push(v); }
    const peq = Array.from({ length: k }, (_, p) => { const I = []; for (let i = 0; i < m; i++) { if (r.S[i] >> p & 1) I.push(2 * i); else I.push(2 * i + 1); } return I; });
    const { V } = codifica(n, [...grupos.values()], peq);
    console.log(`${String(m).padEnd(4)} ${String(n).padEnd(4)} ${String(k).padEnd(9)} ${String(sperner(m)).padEnd(13)} ${String(bollobas(m)).padEnd(9)} ${String(inviavel).padEnd(24)} ${exata(n, A, V)}`);
  }
  process.exit(0);
}

// ---------- modo "bip": piso por contagem de bicliques no bipartido, para QUALQUER coloração ----------
// Bipartido com lados V1, V2. X = pares cruzados sem aresta (u ∈ V1, w ∈ V2). Todo conjunto independente I tem parte cruzada
// (I ∩ V1) × (I ∩ V2), um biclique do complemento: cobre no máximo P = max |A|·|B| pares cruzados.
// As classes de cor são conjuntos independentes disjuntos: a classe c cobre s_c·t_c ≤ (s_c + t_c)·M pares cruzados, com
// M = max s·t/(s+t) sobre bicliques, e Σ(s_c + t_c) ≤ n. Logo as cores cobrem ≤ n·M, e k_peq ≥ ⌈(X − n·M)/P⌉.
// P e M exatos: percorre todo A ⊆ V1 com vizinhança-complemento comum B(A) ≠ ∅ (B maximal; s·t e s·t/(s+t) crescem com t).
// Teto: k_peq ≤ |V1| (bipartição como coloração; I_u = {u} ∪ (V2 ∖ N(u)) para u ∈ V1), conferido pela codificação.
// Mesmas instâncias da rodada principal (mesma semente por família, n e instância); em n ≤ 16 compara com o exato.
if (process.argv[3] === 'bip') {
  const fi = Object.keys(familias).indexOf('bipartido p=0.5'), KB = +(process.argv[4] || 24);   // até que n rodar a bipartição fixa exata
  console.log('n    inst  X      P     P/(n/4)  M      n·M     piso  k* exato  k bipart. exato  teto n/2  cima  piso/(n/2) | teto exato  nós');
  for (const n0 of [16, 24, 32, 48, 64]) for (let inst = 0; inst < 3; inst++) {
    seed = (BASE * 1000003 + fi * 10007 + n0 * 101 + inst) % 2147483648;
    const A = familias['bipartido p=0.5'](n0), n = A.length, h = n >> 1;
    const nn1 = Array.from({ length: h }, (_, u) => { let m = 0; for (let w = h; w < n; w++) if (!A[u][w]) m |= 1 << (w - h); return m; });
    const X = nn1.reduce((s, m) => s + pc(m), 0);
    let P = 0, M = 0, nos = 0;
    const rec = (ini, cnn, s) => { for (let u = ini; u < h; u++) { const c = cnn & nn1[u]; if (c === 0) continue; nos++;
      const t = pc(c), s1 = s + 1; if (s1 * t > P) P = s1 * t; if (s1 * t / (s1 + t) > M) M = s1 * t / (s1 + t); rec(u + 1, c, s1); } };
    rec(0, n - h >= 32 ? -1 : (1 << (n - h)) - 1, 0);
    const piso = Math.max(0, Math.ceil((X - n * M) / P - 1e-9));
    const lado = [[...Array(h).keys()], [...Array(n - h).keys()].map(j => j + h)];
    const peq = lado[0].map(u => [u, ...lado[1].filter(w => !A[u][w])]);
    const { V } = codifica(n, lado, peq), tetoOk = exata(n, A, V) && peq.every(I => I.every((x, a) => I.every((y, b) => a === b || !A[x][y])));
    const ks = n <= 16 ? exato(n, A).k : '-', kb = n <= KB ? exato(n, A, lado).k : '-';   // kb: só a bipartição como coloração
    const cima = Math.min(coberturaConjuntos(n, A, lado).length, coberturaConjuntos(n, A, dsatur(n, A)).length);
    console.log(`${String(n).padEnd(4)} ${String(inst).padEnd(5)} ${String(X).padEnd(6)} ${String(P).padEnd(5)} ${(P / (n / 4)).toFixed(2).padEnd(8)} ${M.toFixed(2).padEnd(6)} ${(n * M).toFixed(0).padEnd(7)} ${String(piso).padEnd(5)} ${String(ks).padEnd(9)} ${String(kb).padEnd(16)} ${String(h).padEnd(9)} ${String(cima).padEnd(5)} ${(piso / h).toFixed(2).padEnd(10)} | ${String(tetoOk).padEnd(11)} ${nos}`);
  }
  process.exit(0);
}

// ---------- rodada ----------
const lista = m => { const L = []; for (let w = m; w; w &= w - 1) L.push(31 - Math.clz32(w & -w)); return L; };
console.log('família                           n   inst  arestas  α   piso  k* exato  cima  | MIS   col.max  resolv.  nós SC   | exata  ms');
let ok = 0, tot = 0; const resumo = {};
for (const [nome, gera] of Object.entries(familias)) for (const n0 of [6, 8, 10, 12, 14, 16].filter(x => x <= NMAX)) for (let inst = 0; inst < (nome.startsWith('ciclo') || nome.startsWith('grade') || nome.startsWith('união') || nome.startsWith('mK_2') ? 1 : 3); inst++) {
  if (nome.startsWith('união') && n0 % 4) continue;
  if (nome.startsWith('mK_2') && n0 > 12) continue;          // acima disso, modo mk2 (redução)
  seed = (BASE * 1000003 + Object.keys(familias).indexOf(nome) * 10007 + n0 * 101 + inst) % 2147483648;   // instância não depende de NMAX
  const A = gera(n0), n = A.length; let ar = 0; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (A[u][v]) ar++;
  const t0 = Date.now(), r = exato(n, A), ms = Date.now() - t0;
  const pe = pisoExclusao(n, A);
  let alfa = 0; { const Ac = A.map((l, i) => l.map((x, j) => i === j ? 0 : 1 - x)); const { omegaBK } = require('./a1-coloracao-primos-grandes.js'); alfa = omegaBK(n, Ac); }
  let na = n * (n - 1) / 2 - ar; const pisoC = alfa < 2 ? 0 : Math.max(0, Math.ceil((na - n * (alfa - 1) / 2) / (alfa * (alfa - 1) / 2) - 1e-9));
  const piso = Math.max(pisoC, pe.piso);
  const colors = [dsatur(n, A), maioresPrimeiro(n, A), ...Array.from({ length: 6 }, () => gulosaAleatoria(n, A))];
  let cima = Infinity; for (const C of colors) cima = Math.min(cima, coberturaConjuntos(n, A, C).length);
  const { V } = codifica(n, r.sol.classes.map(lista), r.sol.peq.map(lista)), ex = exata(n, A, V);
  const bate = ex && piso <= r.k && r.k <= cima; tot++; if (bate) ok++;
  (resumo[nome] = resumo[nome] || []).push([n, r.k, piso, cima]);
  console.log(`${nome.padEnd(32)} ${String(n).padEnd(3)} ${String(inst).padEnd(5)} ${String(ar).padEnd(8)} ${String(alfa).padEnd(3)} ${String(piso).padEnd(5)} ${String(r.k).padEnd(9)} ${String(cima).padEnd(5)} | ${String(r.mis).padEnd(5)} ${String(r.colorMax).padEnd(8)} ${String(r.resolvidas).padEnd(8)} ${String(r.nos).padEnd(8)} | ${String(ex).padEnd(6)} ${ms}${bate ? '' : '  <<< DIVERGE'}`);
}
console.log(`\nresumo: ${ok}/${tot} casos com codificação exata e piso ≤ k* ≤ cima`);
console.log('\nk* por n (instâncias separadas por /), e quantas vezes k* < cima:');
for (const [nome, L] of Object.entries(resumo)) { const por = {}; for (const [n, k] of L) (por[n] = por[n] || []).push(k);
  console.log(`  ${nome.padEnd(32)} ${Object.entries(por).map(([n, ks]) => n + ': ' + ks.join('/')).join('   ').padEnd(60)} k*<cima em ${L.filter(x => x[1] < x[3]).length}/${L.length}`); }
