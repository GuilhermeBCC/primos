// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.teste-camada-instantanea
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-01
// atualizado_em: 2026-11-01
// Pedido do Guilherme (2026-11-01): em cada camada K_m, uma lógica em que conferir "existe clique nesta camada?"
// seja instantâneo, como um mod ou uma divisão. O script mede onde o instantâneo funciona e quanto custa.
//
// Conferência de UM conjunto S de m vértices, em uma operação:
//   bits:  o grafo é o número G = Σ 2^e (e = índice da aresta, combToIndex); S é clique ⟺ (G & M_S) = M_S,
//          com M_S = Σ 2^e das C(m,2) arestas de S;
//   mod:   cada aresta e ganha o primo p_e; o grafo é N = Π p_e das arestas presentes; S é clique ⟺ N mod P_S = 0,
//          com P_S = Π p_e das arestas de S (primos distintos: P_S divide N só se todas estão lá).
// Conferência da CAMADA inteira, em uma operação: o número da camada L_m = Σ 2^(índice de S) dos S que são clique;
//   existe clique de m vértices ⟺ L_m ≠ 0. A operação é uma, mas L_m precisa ser montado antes.
// Montagem de baixo para cima: S (m ≥ 3) é clique ⟺ os m filhos (S menos um vértice) estão em L_{m−1}, porque
//   todo par de S cabe num filho. Então L_m sai de L_{m−1} sem conferir aresta; o custo é olhar filhos.
// Confere tudo contra a força bruta (n ≤ 12) e, na camada dos triângulos, contra a fórmula traço(A³)/6.
// Uso: node teste-camada-instantanea.js
const pop = x => { let c = 0; while (x) { x &= x - 1; c++; } return c; };
const baixo = x => 31 - Math.clz32(x & -x);
const bits = x => { const o = []; for (let r = x; r; r &= r - 1) o.push(baixo(r)); return o; };
const C = (n, k) => { if (k < 0 || k > n) return 0; let x = 1; for (let i = 0; i < k; i++) x = x * (n - i) / (i + 1); return Math.round(x); };
function posicao(vs, n) { // posição lexicográfica de vs (vértices 1..n, em ordem) entre os conjuntos do mesmo tamanho
  let r = 0, ant = 0; const k = vs.length;
  vs.forEach((a, i) => { for (let x = ant + 1; x < a; x++) r += C(n - x, k - i - 1); ant = a; });
  return r;
}
const primos = (() => { const o = []; for (let x = 2; o.length < 500; x++) if (o.every(p => x % p)) o.push(x); return o; })();
function aleatorio(n, p, semente) {
  let s = semente; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  const adj = Array(n).fill(0);
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) { adj[i] |= 1 << j; adj[j] |= 1 << i; }
  return adj;
}
const moonMoser = m => [...Array(3 * m).keys()].map(v => [...Array(3 * m).keys()].reduce((a, u) => (Math.floor(u / 3) !== Math.floor(v / 3) ? a | (1 << u) : a), 0));
function porCamada(n) { const L = Array.from({ length: n + 1 }, () => []); for (let S = 1; S < 1 << n; S++) L[pop(S)].push(S); for (const l of L) l.sort((a, b) => posicao(bits(a).map(v => v + 1), n) - posicao(bits(b).map(v => v + 1), n)); return L; }
const cacheCamadas = new Map();

let falhou = false;
function roda(nome, n, adj) {
  const aresta = (i, j) => posicao([i + 1, j + 1], n);
  let G = 0n, N = 1n;
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (adj[i] >> j & 1) { G |= 1n << BigInt(aresta(i, j)); N *= BigInt(primos[aresta(i, j)]); }
  const M = S => { let m = 0n; const v = bits(S); for (let a = 0; a < v.length; a++) for (let b = a + 1; b < v.length; b++) m |= 1n << BigInt(aresta(v[a], v[b])); return m; };
  const P = S => { let m = 1n; const v = bits(S); for (let a = 0; a < v.length; a++) for (let b = a + 1; b < v.length; b++) m *= BigInt(primos[aresta(v[a], v[b])]); return m; };
  const bruto = S => { const v = bits(S); for (let a = 0; a < v.length; a++) for (let b = a + 1; b < v.length; b++) if (!(adj[v[a]] >> v[b] & 1)) return false; return true; };
  if (!cacheCamadas.has(n)) cacheCamadas.set(n, porCamada(n));
  const camadas = cacheCamadas.get(n);
  // número de cada camada, montado de baixo para cima olhando só filhos
  const L = Array(n + 1).fill(null), num = Array(n + 1).fill(0n), olhar = Array(n + 1).fill(0);
  L[2] = new Set(camadas[2].filter(S => bruto(S)));
  for (let m = 3; m <= n; m++) {
    L[m] = new Set();
    for (const R of L[m - 1]) for (let v = 31 - Math.clz32(R) + 1; v < n; v++) { // estende R com um vértice maior
      const S = R | 1 << v; let ok = true;
      for (const u of bits(R)) { olhar[m]++; if (!L[m - 1].has(S & ~(1 << u))) { ok = false; break; } }
      if (ok) L[m].add(S);
    }
  }
  for (let m = 2; m <= n; m++) for (const S of L[m]) num[m] |= 1n << BigInt(posicao(bits(S).map(v => v + 1), n));
  // traço(A³)/6
  let tr = 0; for (let i = 0; i < n; i++) for (const j of bits(adj[i])) tr += pop(adj[i] & adj[j]);
  if (tr / 6 !== L[3].size) falhou = true;
  console.log(`\n${nome} (n=${n}, ${L[2].size} arestas)`);
  console.log("  camada | conjuntos | cliques | mod=bits=bruto | testes até o 1º clique (de cima, por mod) | olhadas de filho p/ montar L_m | L_m ≠ 0");
  let w = 0;
  for (let m = n; m >= 2; m--) {
    let iguais = true, ate = 0, achou = false;
    for (const S of camadas[m]) {
      const pm = N % P(S) === 0n, pb = (G & M(S)) === M(S), br = bruto(S);
      if (pm !== pb || pb !== br || br !== L[m].has(S)) iguais = false;
      if (!achou) { ate++; if (pm) achou = true; }
    }
    if (!iguais || (num[m] !== 0n) !== (L[m].size > 0)) falhou = true;
    if (L[m].size && !w) w = m;
    console.log(`  K${String(m).padEnd(5)} | ${String(C(n, m)).padStart(9)} | ${String(L[m].size).padStart(7)} | ${iguais ? "sim" : "NÃO"}${" ".repeat(12)} | ${String(ate).padStart(9)}${" ".repeat(33)} | ${String(m >= 3 ? olhar[m] : "-").padStart(9)}${" ".repeat(21)} | ${num[m] !== 0n ? "sim" : "não"}`);
  }
  const totalOlhar = olhar.reduce((a, b) => a + b, 0), totalCliques = L.slice(2).reduce((a, s) => a + (s ? s.size : 0), 0);
  console.log(`  ω = ${w}; montar todas as camadas: ${totalOlhar} olhadas de filho, ${totalCliques} cliques guardados; traço(A³)/6 = ${tr / 6}, triângulos = ${L[3].size}`);
}
for (const [nome, n, adj] of [
  ["K8 de duas cores, cor azul", 8, aleatorio(8, 0.5, 11)],
  ["K10 de duas cores, cor azul", 10, aleatorio(10, 0.5, 12)],
  ["G(12, 0.9)", 12, aleatorio(12, 0.9, 13)],
  ["Moon–Moser n=12", 12, moonMoser(4)],
]) roda(nome, n, adj);
console.log(falhou ? "\nFALHOU" : "\nPASSOU (mod, bits e força bruta concordam em todo conjunto; L_m ≠ 0 ⟺ existe clique; traço(A³)/6 = triângulos)");
process.exit(falhou ? 1 : 0);
