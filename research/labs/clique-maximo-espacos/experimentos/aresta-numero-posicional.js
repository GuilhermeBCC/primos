// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.aresta-numero-posicional
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-01
// atualizado_em: 2026-12-01
// Ideia do Guilherme (2026-12-01): o número do grafo representa todos os cliques por tamanho (K4: 1 4 6 4 1); tirar uma
// aresta deixa 1 4 5 2 0; o valor de cada aresta corresponde à quantidade de cliques; é preciso diferenciar cada tamanho
// de clique dentro do valor.
// Forma medida: número POSICIONAL em base b. N(G) = Σ_k c_k · b^k (c_k = cliques de k vértices, c_0 = 1); cada casa é um
// tamanho. Número da aresta uv = N(G[N(u) ∩ N(v)]) (cliques que contêm uv, deslocados de b²).
//   E1  o exemplo do Guilherme em base 10
//   E2  remoção: N(G) − N(G − uv) = b² · N(comum(uv)), sem "empresta um"; casas = força bruta; ω = casa mais alta;
//       c_k a partir das arestas; quais números de aresta mudam e por quanto
//   E3  junção = produto, união = soma − 1, nó primo = Σ_{K clique de Q} ∏ (N(M_i) − 1); K_n = (b+1)^n; Moon–Moser
//   E4  localidade: os números das três arestas de um triângulo determinam o número do triângulo?
//   E5  tamanho do número e quantidade de cliques
// Uso: node aresta-numero-posicional.js [semente=1]
let seed = +(process.argv[2] || 1);
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const B = i => 1n << BigInt(i);
const pc = x => { let c = 0; while (x) { x &= x - 1n; c++; } return c; };
const bits = x => { const o = []; for (let i = 0; x; i++, x >>= 1n) if (x & 1n) o.push(i); return o; };

function conta(adj, V) {                                // c[k] = cliques de k vértices dentro de V (c[0] = 1)
  const c = [1];
  const rec = (P, k) => { for (const v of bits(P)) { c[k + 1] = (c[k + 1] || 0) + 1; P &= ~B(v); rec(P & adj[v], k + 1); } };
  rec(V, 0); return c;
}
function forcaBruta(adj, n) {                           // subconjuntos um a um (n ≤ 12)
  const c = Array(n + 1).fill(0);
  for (let m = 0; m < 1 << n; m++) { const vs = []; for (let i = 0; i < n; i++) if (m >> i & 1) vs.push(i);
    let ok = true; for (let i = 0; i < vs.length && ok; i++) for (let j = i + 1; j < vs.length; j++) if (!(adj[vs[i]] & B(vs[j]))) { ok = false; break; }
    if (ok) c[vs.length]++; }
  while (c.length > 1 && c[c.length - 1] === 0) c.pop(); return c;
}
const num = (c, b) => c.reduce((s, x, k) => s + BigInt(x) * b ** BigInt(k), 0n);
const casas = (N, b) => { const o = []; while (N > 0n) { o.push(Number(N % b)); N /= b; } return o; };
const igual = (a, c) => { const m = Math.max(a.length, c.length); for (let i = 0; i < m; i++) if ((a[i] || 0) !== (c[i] || 0)) return false; return true; };
const binom = (n, k) => { let r = 1; for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1); return r; };
const vazio = n => Array(n).fill(0n);
const liga = (a, i, j) => { a[i] |= B(j); a[j] |= B(i); };
const tira = (a, i, j) => { a[i] &= ~B(j); a[j] &= ~B(i); };
function gnp(n, p) { const a = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) liga(a, i, j); return a; }
const arestas = (a, n) => { const o = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (a[i] & B(j)) o.push([i, j]); return o; };
const Vn = n => B(n) - 1n;
const linha = (a, u, v) => conta(a, a[u] & a[v]);      // cliques que contêm uv, por tamanho − 2
const ler = c => c.join(' ');

// ---------- E1
console.log('== E1. o exemplo do Guilherme, base 10');
{ const b = 10n, a = vazio(4); for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) liga(a, i, j);
  const c0 = conta(a, Vn(4)), N0 = num(c0, b);
  console.log(`K4: cliques por tamanho ${ler(c0)}  N = ${N0}  (11^4 = ${11n ** 4n})`);
  for (const [u, v] of arestas(a, 4)) console.log(`  aresta ${'abcd'[u]}${'abcd'[v]}: cliques que a contêm (tam. 2,3,4) ${ler(linha(a, u, v))}  número ${num(linha(a, u, v), b)}`);
  const Le = num(linha(a, 2, 3), b); tira(a, 2, 3);
  const c1 = conta(a, Vn(4)), N1 = num(c1, b);
  console.log(`K4 sem cd: cliques por tamanho ${ler(c1)}  N = ${N1}   N(K4) − b²·N(aresta cd) = ${N0} − 100·${Le} = ${N0 - 100n * Le}`);
  for (const [u, v] of arestas(a, 4)) console.log(`  aresta ${'abcd'[u]}${'abcd'[v]}: ${ler(linha(a, u, v))}  número ${num(linha(a, u, v), b)}`);
  const ck = [2, 3, 4].map(k => arestas(a, 4).reduce((s, [u, v]) => s + (linha(a, u, v)[k - 2] || 0), 0) / binom(k, 2));
  console.log(`  c_2, c_3, c_4 a partir das arestas: Σ_e L_e[k−2] / C(k,2) = ${ck.join(' ')}`);
}

// ---------- E2
console.log('\n== E2. remoções até esvaziar (b = 2^n)');
let e2 = { rem: 0, falhaId: 0, falhaBruta: 0, falhaOmega: 0, falhaArestas: 0, falhaDelta: 0, falhaMuda: 0, emprestimo: 0 };
const mud = [];
for (const n of [6, 8, 10, 12]) for (const p of [0.5, 0.8]) for (let r = 0; r < 2; r++) {
  const a = gnp(n, p), b = B(n); let E = arestas(a, n);
  for (let i = E.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [E[i], E[j]] = [E[j], E[i]]; }
  for (const [u, v] of E) {
    const c0 = conta(a, Vn(n)), N0 = num(c0, b), C = a[u] & a[v], Nc = num(conta(a, C), b);
    const antes = new Map(arestas(a, n).map(([x, y]) => [x + ',' + y, linha(a, x, y)]));
    tira(a, u, v); e2.rem++;
    const c1 = conta(a, Vn(n)), N1 = num(c1, b);
    if (N0 - N1 !== b * b * Nc) e2.falhaId++;
    const cs0 = casas(N0, b), csc = casas(b * b * Nc, b); for (let k = 0; k < cs0.length; k++) if ((cs0[k] || 0) < (csc[k] || 0)) e2.emprestimo++;
    if (n <= 12 && !igual(casas(N1, b), forcaBruta(a, n))) e2.falhaBruta++;
    const om = casas(N1, b).length - 1; if (om !== c1.length - 1) e2.falhaOmega++;
    const E1 = arestas(a, n);
    for (let k = 2; k < c1.length; k++) { const s = E1.reduce((t, [x, y]) => t + (linha(a, x, y)[k - 2] || 0), 0); if (s / binom(k, 2) !== c1[k]) e2.falhaArestas++; }
    let muda = 0, previsto = 0;
    for (const [x, y] of E1) {
      const L0 = antes.get(x + ',' + y), L1 = linha(a, x, y);
      const W = B(x) | B(y) | B(u) | B(v); let clique = true; for (const w of bits(W)) for (const z of bits(W)) if (w < z && !((w === u && z === v) || (w === v && z === u)) && !(antes && (a[w] & B(z)))) clique = false;
      // delta previsto: cliques do grafo ANTES que contêm {x,y,u,v}; com uv tirada, recoloca a aresta só para contar
      liga(a, u, v); let Wc = Vn(n); for (const w of bits(W)) Wc &= a[w]; const dl = clique ? conta(a, Wc) : [0]; tira(a, u, v);
      const s = pc(W) - 2, d = L0.map((x0, k) => x0 - (L1[k] || 0));
      const prev = []; for (let k = 0; k < dl.length; k++) prev[k + s] = dl[k];
      if (!igual(d, clique ? prev.map(x => x || 0) : [0])) e2.falhaDelta++;
      if (!igual(L0, L1)) muda++; if (clique) previsto++;
    }
    if (muda !== previsto) e2.falhaMuda++;
    mud.push({ n, p, muda, m: E1.length, tamC: pc(C) });
  }
}
console.log(`remoções ${e2.rem}; falhas: identidade ${e2.falhaId}, casas ≠ força bruta ${e2.falhaBruta}, ω ${e2.falhaOmega}, c_k pelas arestas ${e2.falhaArestas}, variação das arestas ${e2.falhaDelta}, quais mudam ${e2.falhaMuda}; casas que pediriam "empresta um" ${e2.emprestimo}`);
for (const n of [6, 8, 10, 12]) for (const p of [0.5, 0.8]) { const r = mud.filter(x => x.n === n && x.p === p);
  console.log(`  n=${n} p=${p}: números de aresta que mudam por remoção: média ${(r.reduce((s, x) => s + x.muda, 0) / r.length).toFixed(2)}, máx ${r.reduce((s, x) => Math.max(s, x.muda), 0)}; arestas presentes (média) ${(r.reduce((s, x) => s + x.m, 0) / r.length).toFixed(1)}`); }

// ---------- E3
console.log('\n== E3. a forma fatorada vira aritmética');
let e3 = { ok: 0, tot: 0 };
const chk = (nome, a, n, N, b) => { e3.tot++; const ok = N === num(conta(a, Vn(n)), b); if (ok) e3.ok++; else console.log('  <<< FALHA', nome); };
for (const n of [3, 5, 8, 12]) { const a = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) liga(a, i, j); chk(`K${n}`, a, n, (B(n) + 1n) ** BigInt(n), B(n)); }
for (const t of [2, 4, 6]) { const n = 3 * t, a = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (Math.floor(i / 3) !== Math.floor(j / 3)) liga(a, i, j);
  const b = B(n); chk(`Moon–Moser t=${t}`, a, n, (1n + 3n * b) ** BigInt(t), b);
  if (t === 4) console.log(`  Moon–Moser t=4: N = (1 + 3b)^4; casas ${ler(casas((1n + 3n * b) ** 4n, b))} (total de cliques 4^t, maximais 3^t)`); }
function cografo(n0) {                                  // devolve { a, n, N(b) como função }
  let n = 0; const a = vazio(n0);
  const ger = m => { if (m === 1) { const v = n++; return { vs: [v], N: b => 1n + b }; }
    const k = 1 + Math.floor(rnd() * (m - 1)), L = ger(k), R = ger(m - k);
    if (rnd() < 0.5) { for (const x of L.vs) for (const y of R.vs) liga(a, x, y); return { vs: [...L.vs, ...R.vs], N: b => L.N(b) * R.N(b) }; }
    return { vs: [...L.vs, ...R.vs], N: b => L.N(b) + R.N(b) - 1n }; };
  const r = ger(n0); return { a, n: n0, N: r.N };
}
for (let i = 0; i < 20; i++) { const n = 6 + Math.floor(rnd() * 15), g = cografo(n); chk(`cografo #${i}`, g.a, n, g.N(B(n)), B(n)); }
for (let i = 0; i < 20; i++) {                          // inflado: quociente Q aleatório, módulos aleatórios
  const k = 4 + Math.floor(rnd() * 3), Q = gnp(k, 0.5), tam = Array.from({ length: k }, () => 1 + Math.floor(rnd() * 3)), n = tam.reduce((s, x) => s + x, 0);
  const a = vazio(n), ini = []; let o = 0; const mods = [];
  for (let i2 = 0; i2 < k; i2++) { ini.push(o); const M = gnp(tam[i2], 0.5); for (let x = 0; x < tam[i2]; x++) for (let y = x + 1; y < tam[i2]; y++) if (M[x] & B(y)) liga(a, o + x, o + y); mods.push(M); o += tam[i2]; }
  for (let i2 = 0; i2 < k; i2++) for (let j = i2 + 1; j < k; j++) if (Q[i2] & B(j)) for (let x = 0; x < tam[i2]; x++) for (let y = 0; y < tam[j]; y++) liga(a, ini[i2] + x, ini[j] + y);
  const b = B(n), Nm = mods.map((M, i2) => num(conta(M, Vn(tam[i2])), b));
  let N = 0n; for (let m = 0; m < 1 << k; m++) { const vs = []; for (let x = 0; x < k; x++) if (m >> x & 1) vs.push(x);
    if (vs.some((x, i3) => vs.some((y, j3) => j3 > i3 && !(Q[x] & B(y))))) continue; N += vs.reduce((s, x) => s * (Nm[x] - 1n), 1n); }
  chk(`inflado #${i}`, a, n, N, b);
}
console.log(`resumo E3: ${e3.ok}/${e3.tot} números iguais à contagem direta (K_n = (b+1)^n, Moon–Moser = (1+3b)^t, cografos por produto e soma − 1, nó primo por Σ_K ∏ (N(M_i) − 1))`);

// ---------- E4
console.log('\n== E4. os números das três arestas de um triângulo determinam o número do triângulo?');
{ const vistos = new Map(); let tri = 0, conflito = null;
  for (let r = 0; r < 400 && !conflito; r++) { const n = 7 + Math.floor(rnd() * 4), a = gnp(n, 0.4 + 0.5 * rnd()), b = B(12);
    for (let u = 0; u < n && !conflito; u++) for (let v = u + 1; v < n; v++) for (let w = v + 1; w < n; w++) {
      if (!((a[u] & B(v)) && (a[u] & B(w)) && (a[v] & B(w)))) continue; tri++;
      const ch = [num(linha(a, u, v), b), num(linha(a, u, w), b), num(linha(a, v, w), b)].sort((x, y) => (x < y ? -1 : x > y ? 1 : 0)).join('|');
      const val = ler(conta(a, a[u] & a[v] & a[w])), ant = vistos.get(ch);
      if (ant !== undefined && ant.val !== val) { conflito = { ch, v1: ant.val, v2: val, l: [ler(linha(a, u, v)), ler(linha(a, u, w)), ler(linha(a, v, w))] }; break; }
      if (ant === undefined) vistos.set(ch, { val }); } }
  console.log(`triângulos examinados ${tri}; chaves distintas ${vistos.size}`);
  if (conflito) console.log(`  CONFLITO: as três arestas têm linhas ${conflito.l.join(' / ')}, e o triângulo tem cliques por cima ${conflito.v1} num grafo e ${conflito.v2} no outro`);
  else console.log('  nenhum conflito achado');
}

// ---------- E5
console.log('\n== E5. tamanho do número e quantidade de cliques');
console.log('grafo            n   ω   cliques (total)  menor base  bits do número  ms');
for (const [nome, n, a] of [['G(20; 0,5)', 20, gnp(20, 0.5)], ['G(30; 0,5)', 30, gnp(30, 0.5)], ['G(40; 0,5)', 40, gnp(40, 0.5)], ['G(20; 0,9)', 20, gnp(20, 0.9)], ['G(25; 0,9)', 25, gnp(25, 0.9)],
  ...[6, 8].map(t => { const n = 3 * t, a = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (Math.floor(i / 3) !== Math.floor(j / 3)) liga(a, i, j); return [`Moon–Moser t=${t}`, n, a]; })]) {
  const t0 = process.hrtime.bigint(), c = conta(a, Vn(n)), ms = Number(process.hrtime.bigint() - t0) / 1e6;
  const tot = c.reduce((s, x) => s + x, 0), mx = c.reduce((s, x) => Math.max(s, x), 0), b = BigInt(mx + 1), N = num(c, b);
  console.log(`${nome.padEnd(16)} ${String(n).padEnd(3)} ${String(c.length - 1).padEnd(3)} ${String(tot).padEnd(16)} ${String(mx + 1).padEnd(11)} ${String(N.toString(2).length).padEnd(15)} ${ms.toFixed(0)}`);
}
