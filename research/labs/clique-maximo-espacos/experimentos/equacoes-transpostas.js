// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.equacoes-transpostas
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-01
// atualizado_em: 2026-12-01
// Pedido do Guilherme (2026-12-01): aproveitar a relação "ω = maior quadrado com forma de clique" transpondo equações
// conhecidas de grafos para os NÚMEROS do modelo 1 (um primo por aresta). Toda conta abaixo usa só os números dos
// vértices, a lista de primos e mdc; o grafo em si só aparece no controle (Bron–Kerbosch em bitset).
//  nível 0, só N_G e n:   m = nº de primos de √N_G
//      L0 Turán:   ω ≥ ⌈n² / (n² − 2m)⌉          U0 arestas:  C(ω,2) ≤ m  →  ω ≤ ⌊(1 + √(1 + 8m)) / 2⌋
//  nível 1, os números:   grau d_v = nº de primos que dividem V_v (aperto de mão: Σ d_v = 2m)
//      L1 Caro–Wei no complemento:  ω ≥ ⌈Σ 1/(n − d_v)⌉    U1 graus: maior k com k vértices de grau ≥ k − 1
//  nível 2, mdc:
//      U2 descascar: grau vivo de v = nº de primos de mdc(V_v, L/V_v), L = produto dos vivos; ω ≤ degenerescência + 1
//      U3 cores: grupos de números dois a dois coprimos (um mdc com o produto do grupo); ω ≤ nº de grupos
//  exato: ramificação e poda (estilo MCQ) só com mdc; com e sem a cota de grupos coprimos; conta nós e chamadas de mdc
// Uso: node equacoes-transpostas.js [semente=1]
let seed = +(process.argv[2] || 1);
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const PR = []; for (let x = 2n; PR.length < 1200; x++) if (PR.every(p => p * p > x || x % p)) PR.push(x);
const pc = x => { let c = 0; while (x) { x &= x - 1; c++; } return c; };
let MDC = 0; const gcd = (a, b) => { MDC++; while (b) [a, b] = [b, a % b]; return a; };
const isqrt = n => { if (n < 2n) return n; let x = 1n << BigInt((n.toString(2).length >> 1) + 1); for (;;) { const y = (x + n / x) >> 1n; if (y >= x) return x; x = y; } };

function cotas(V, P) {
  const n = V.length, NG = V.reduce((a, b) => a * b, 1n), raiz = isqrt(NG);
  const m = P.filter(p => raiz % p === 0n).length;                                   // nível 0: só N_G
  const L0 = Math.ceil(n * n / (n * n - 2 * m) - 1e-9), U0 = Math.floor((1 + Math.sqrt(1 + 8 * m)) / 2);
  const d = V.map(v => P.filter(p => v % p === 0n).length);                          // nível 1: graus pelos primos
  const L1 = Math.ceil(d.reduce((s, x) => s + 1 / (n - x), 0) - 1e-9);
  const ds = [...d].sort((a, b) => b - a); let U1 = 1; for (let k = 1; k <= n; k++) if (ds[k - 1] >= k - 1) U1 = k;
  const vivo = Array(n).fill(true); let L = NG, D = 0;                              // nível 2: descascar com mdc
  for (let r = 0; r < n; r++) {
    let pior = -1, gp = Infinity;
    for (let v = 0; v < n; v++) if (vivo[v]) { const g = gcd(V[v], L / V[v]); const gv = P.filter(p => g % p === 0n).length; if (gv < gp) { gp = gv; pior = v; } }
    D = Math.max(D, gp); vivo[pior] = false; L /= V[pior];
  }
  const U2 = D + 1;
  const ordem = [...Array(n).keys()].sort((a, b) => d[b] - d[a]), grupos = [];      // nível 2: cores coprimas
  for (const v of ordem) { const g = grupos.find(G => gcd(G.prod, V[v]) === 1n); if (g) g.prod *= V[v]; else grupos.push({ prod: V[v] }); }
  return { m, L0, U0, d, L1, U1, U2, U3: grupos.length };
}
function exato(V, comCores) {
  let best = 0, nos = 0;
  const colorir = C => { const grupos = [], cor = new Map(); for (const v of C) { let i = grupos.findIndex(g => gcd(g, V[v]) === 1n); if (i < 0) { grupos.push(V[v]); i = grupos.length - 1; } else grupos[i] *= V[v]; cor.set(v, i + 1); }
    const ord = [...C].sort((a, b) => cor.get(a) - cor.get(b)); return { ord, col: ord.map(v => cor.get(v)) }; };
  const expandir = (tam, C) => {
    const { ord, col } = comCores ? colorir(C) : { ord: C, col: C.map((_, i) => i + 1) };
    for (let i = ord.length - 1; i >= 0; i--) {
      if (tam + col[i] <= best) return;
      const v = ord[i]; nos++;
      const novo = ord.slice(0, i).filter(w => gcd(V[w], V[v]) > 1n);
      if (!novo.length) { if (tam + 1 > best) best = tam + 1; } else expandir(tam + 1, novo);
    }
  };
  expandir(0, [...Array(V.length).keys()]);
  return { omega: best, nos };
}
function omegaBK(n, adj) { let best = 0; const bk = (R, P, X) => { if (!P && !X) { best = Math.max(best, R); return; } if (R + pc(P) <= best) return; let cand = P; while (cand) { const b = cand & -cand, v = 31 - Math.clz32(b); cand ^= b; bk(R + 1, P & adj[v], X & adj[v]); P &= ~b; X |= b; } }; bk(0, (1 << n) - 1, 0); return best; }

console.log('n   p    m    ω  | L0 Turán  L1 Caro–Wei | U3 cores U2 núcleo U1 graus U0 arestas | certifica | nós com cores / sem cores | mdc com / sem');
const linhas = [];
for (const n of [20, 30]) for (const p of [0.3, 0.5, 0.7, 0.9]) {
  const E = []; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (rnd() < p) E.push([u, v]);
  const P = PR.slice(0, E.length), V = Array(n).fill(1n); E.forEach(([u, v], i) => { V[u] *= P[i]; V[v] *= P[i]; });
  const adj = Array(n).fill(0); E.forEach(([u, v]) => { adj[u] |= 1 << v; adj[v] |= 1 << u; });
  const w = omegaBK(n, adj), c = cotas(V, P);
  MDC = 0; const ec = exato(V, true); const mdcC = MDC; MDC = 0; const es = exato(V, false); const mdcS = MDC;
  const baixa = Math.max(c.L0, c.L1), alta = Math.min(c.U0, c.U1, c.U2, c.U3);
  const ok = c.L0 <= w && c.L1 <= w && w <= c.U0 && w <= c.U1 && w <= c.U2 && w <= c.U3 && ec.omega === w && es.omega === w && c.m === E.length && c.d.reduce((a, b) => a + b, 0) === 2 * E.length;
  linhas.push({ n, p, ok, cert: baixa === alta, larg: alta - baixa, nosC: ec.nos, nosS: es.nos });
  console.log(`${String(n).padEnd(3)} ${p.toFixed(1)}  ${String(E.length).padEnd(4)} ${String(w).padEnd(2)} | ${String(c.L0).padEnd(9)} ${String(c.L1).padEnd(11)} | ${String(c.U3).padEnd(8)} ${String(c.U2).padEnd(9)} ${String(c.U1).padEnd(8)} ${String(c.U0).padEnd(10)} | ${(baixa === alta ? 'sim' : 'não (' + baixa + '..' + alta + ')').padEnd(9)} | ${String(ec.nos).padStart(9)} / ${String(es.nos).padEnd(9)} | ${mdcC} / ${mdcS}  ${ok ? '' : '<<< DIVERGE'}`);
}
console.log(`\nresumo: ${linhas.filter(l => l.ok).length}/${linhas.length} grafos com todas as cotas válidas e ω exato igual ao controle; cotas sozinhas certificam ω em ${linhas.filter(l => l.cert).length}/${linhas.length}`);
