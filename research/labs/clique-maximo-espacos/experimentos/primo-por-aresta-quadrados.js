// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.primo-por-aresta-quadrados
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30
// Pedido do Guilherme (2026-11-30): com um primo por aresta (modelo 1), procurar quadrados perfeitos dentro de grafos
// aleatórios. Para cada grafo, percorre TODOS os subconjuntos não vazios S, multiplica os números de verdade (BigInt)
// e testa se ∏S é quadrado perfeito por raiz inteira. Mede:
//  Q  quantos quadrados existem e quem são (comparado com uniões de componentes conexas, 2^c − 1 não vazios)
//  L  a parte livre de quadrado de ∏S é o produto dos primos das arestas de corte δ(S)?
//  K  S é clique <=> ∏S tem exatamente C(|S|,2) primos ao quadrado (em todos os subconjuntos)
//  M2 o mesmo no modelo 2 (um primo por NÃO-aresta): quadrados = uniões de componentes do complemento?
// Uso: node primo-por-aresta-quadrados.js [semente=1]
let seed = +(process.argv[2] || 1);
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const PR = []; for (let x = 2n; PR.length < 200; x++) if (PR.every(p => x % p)) PR.push(x);
// Newton inteiro começando ACIMA da raiz (2^(bits/2+1)): decresce monotonamente até floor(√n)
function isqrt(n) { if (n < 2n) return n; let x = 1n << BigInt((n.toString(2).length >> 1) + 1); for (;;) { const y = (x + n / x) >> 1n; if (y >= x) return x; x = y; } }
const ehQuadrado = n => { const r = isqrt(n); return r * r === n; };
const grafo = (n, p) => { const A = Array.from({ length: n }, () => new Uint8Array(n)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) A[i][j] = A[j][i] = 1; return A; };
function componentes(n, A) { const c = Array(n).fill(-1); let k = 0; for (let s = 0; s < n; s++) if (c[s] < 0) { const pil = [s]; c[s] = k; while (pil.length) { const u = pil.pop(); for (let v = 0; v < n; v++) if (A[u][v] && c[v] < 0) { c[v] = k; pil.push(v); } } k++; } return { c, k }; }
function rotula(n, A, quer) {   // quer(u,v) decide se o par ganha primo; devolve números dos vértices e primo de cada par
  const V = Array(n).fill(1n), pp = new Map(); let i = 0;
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (quer(u, v)) { pp.set(u * n + v, PR[i]); V[u] *= PR[i]; V[v] *= PR[i]; i++; }
  return { V, pp };
}
function examina(n, A, modelo) {
  const quer = modelo === 1 ? (u, v) => !!A[u][v] : (u, v) => !A[u][v];
  const { V, pp } = rotula(n, A, quer);
  const H = Array.from({ length: n }, (_, u) => Uint8Array.from({ length: n }, (_, v) => +(u !== v && quer(Math.min(u, v), Math.max(u, v)))));
  const { c, k: comp } = componentes(n, H);   // componentes do grafo cujas arestas carregam primo
  let quad = 0, quadUniao = 0, cutOk = 0, cliqOk = 0, quadClique = 0, tot = 0;
  for (let m = 1; m < 1 << n; m++) {
    tot++;
    const S = []; for (let i = 0; i < n; i++) if (m >> i & 1) S.push(i);
    const prod = S.reduce((a, x) => a * V[x], 1n);
    // L: parte livre de quadrado = produto dos primos dos pares com exatamente uma ponta em S
    let corte = 1n, internos = 0;
    for (const [key, p] of pp) { const u = Math.floor(key / n), v = key % n, a = m >> u & 1, b = m >> v & 1; if (a !== b) corte *= p; else if (a) internos++; }
    const r2 = prod / corte, rr = isqrt(r2);
    if (prod % corte === 0n && rr * rr === r2) cutOk++;
    // K: critério de clique (modelo 1) ou de clique pelo modelo 2 (nenhum quadrado)
    const ehClique = S.every((u, i) => S.slice(i + 1).every(v => A[u][v]));
    const crit = modelo === 1 ? internos === S.length * (S.length - 1) / 2 : internos === 0;
    if (ehClique === crit) cliqOk++;
    // Q: quadrado perfeito, testado na raiz inteira do produto real
    if (ehQuadrado(prod)) { quad++; const comps = new Set(S.map(x => c[x])); if ([...comps].every(q => c.every((cv, x) => cv !== q || m >> x & 1))) quadUniao++; if (ehClique && S.length >= 2) quadClique++; }
  }
  return { comp, quad, esperado: 2 ** comp - 1, quadUniao, cutOk, cliqOk, tot, quadClique, primos: pp.size, maiorV: V.reduce((a, b) => a > b ? a : b).toString().length };
}
console.log('mod  n   p     primos  dígitos_max  comp  quadrados  2^comp−1  todos_união  corte_ok      critério_clique  quadrados_que_são_clique');
const linhas = [];
for (const modelo of [1, 2]) for (const n of [10, 12, 14]) for (const p of [0.1, 0.2, 0.3, 0.5, 0.8, 0.9]) {
  const A = grafo(n, p), r = examina(n, A, modelo); linhas.push(r);
  console.log(`M${modelo}   ${String(n).padEnd(3)} ${p.toFixed(1).padEnd(5)} ${String(r.primos).padEnd(7)} ${String(r.maiorV).padEnd(12)} ${String(r.comp).padEnd(5)} ${String(r.quad).padEnd(10)} ${String(r.esperado).padEnd(9)} ${String(r.quadUniao === r.quad).padEnd(12)} ${(r.cutOk + '/' + r.tot).padEnd(13)} ${(r.cliqOk + '/' + r.tot).padEnd(16)} ${r.quadClique}`);
}
const todos = linhas.every(r => r.quad === r.esperado && r.quadUniao === r.quad && r.cutOk === r.tot && r.cliqOk === r.tot);
console.log(`\nresumo: ${linhas.length} grafos; quadrados = 2^comp − 1, todos uniões de componentes, corte e critério em todos os subconjuntos: ${todos}`);
