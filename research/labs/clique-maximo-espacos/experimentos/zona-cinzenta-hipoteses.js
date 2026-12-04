// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.zona-cinzenta-hipoteses
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-03
// atualizado_em: 2026-12-03
// Pedido do Guilherme (2026-12-03): buscar maneiras de achar a zona cinzenta em tempo polinomial e levantar hipoteses.
// INSTRUMENTO (AGENTS.md 2.13). Camada k da zona cinzenta: g_k = C(n,k) - c_k(G) - c_k(Gbarra), k >= 3, onde c_k(G) =
// cliques de G de tamanho k = independentes do grafo das ausentes H, e c_k(Gbarra) = cliques de H.
//   H1 simetria: o CONJUNTO cinzento de G e o de Gbarra sao o mesmo.                    modo: simetria N
//   H2 amostragem: sortear grupos estima g_k com erro relativo pequeno, mas nao ve c_k.   modo: amostragem N S
//   H3 arvore (largura de arvore 1) em G ou em Gbarra: g_k em tempo polinomial (PD).      modo: arvore N
//   H4 cobertura das ausentes pequena (tau): g_k em 4^tau * poli.                        modo: cobertura N T
// Uso: node zona-cinzenta-hipoteses.js simetria 6 | amostragem 40 100000 | arvore 2000 | cobertura 400 10
'use strict';
const [modo, a1, a2] = process.argv.slice(2);
const pc = m => { let k = 0; while (m) { m &= m - 1; k++; } return k; };
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const binomB = (n, k) => { if (k < 0 || k > n) return 0n; let r = 1n; for (let i = 0; i < k; i++) r = r * BigInt(n - i) / BigInt(i + 1); return r; };
// forca bruta (n <= 20): g_k por subconjuntos, com listas de vizinhos em mascara
function brutaG(n, adj) { const NG = 1 << n, a = new Uint16Array(NG), g = new Array(n + 1).fill(0n);
  for (let S = 1; S < NG; S++) { const v = 31 - Math.clz32(S & -S), R = S & (S - 1); a[S] = a[R] + pc(R & ~adj[v]); const k = pc(S); if (k >= 3 && a[S] > 0 && a[S] < k * (k - 1) / 2) g[k]++; }
  return g; }
// conta cliques por tamanho com listas de adjacencia (Set), recursao simples
function cliquesPorTamanho(n, viz) { const c = new Array(n + 1).fill(0n); c[0] = 1n;
  const rec = (k, cand) => { c[k]++; for (let i = 0; i < cand.length; i++) { const v = cand[i]; rec(k + 1, cand.slice(i + 1).filter(u => viz[v].has(u))); } };
  const todos = [...Array(n).keys()]; for (let i = 0; i < n; i++) rec(1, todos.slice(i + 1).filter(u => viz[i].has(u))); return c; }
if (modo === 'simetria') {
  const n = +a1, P = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) P.push([i, j]);
  let testes = 0, falhas = 0;
  for (let g = 0; g < 2 ** P.length; g++) { const adj = new Array(n).fill(0); P.forEach(([u, v], i) => { if (g >> i & 1) { adj[u] |= 1 << v; adj[v] |= 1 << u; } });
    const comp = adj.map((m, v) => ((1 << n) - 1) & ~m & ~(1 << v)); const NG = 1 << n;
    const aG = new Uint16Array(NG), aC = new Uint16Array(NG);
    for (let S = 1; S < NG; S++) { const v = 31 - Math.clz32(S & -S), R = S & (S - 1); aG[S] = aG[R] + pc(R & ~adj[v]); aC[S] = aC[R] + pc(R & ~comp[v]); const k = pc(S);
      if (k >= 3) { testes++; const t = k * (k - 1) / 2, cg = aG[S] > 0 && aG[S] < t, cc = aC[S] > 0 && aC[S] < t; if (cg !== cc || aC[S] !== t - aG[S]) falhas++; } } }
  console.log(`H1 SIMETRIA n=${n} grafos=${2 ** P.length} grupos(k>=3) testados=${testes} falhas=${falhas}`);
} else if (modo === 'amostragem') {
  const n = +a1, S = +a2, r = rng(91 + n), viz = Array.from({ length: n }, () => new Set()), vizC = Array.from({ length: n }, () => new Set());
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { if (r() < 0.5) { viz[i].add(j); viz[j].add(i); } else { vizC[i].add(j); vizC[j].add(i); } }
  const cG = cliquesPorTamanho(n, viz), cC = cliquesPorTamanho(n, vizC); let w = 0; for (let k = 0; k <= n; k++) if (cG[k] > 0n) w = k;
  console.log(`H2 AMOSTRAGEM G(${n},1/2) omega=${w}  amostras por camada=${S}`);
  console.log('  k  C(n,k)            cliques_k   indep_k   g_k exato          g_k estimado        erro rel g   cliques vistos na amostra');
  for (const k of [3, w - 1, w, w + 1]) { if (k < 3) continue; const tot = binomB(n, k), gk = tot - cG[k] - cC[k];
    let cinza = 0, cli = 0; for (let s = 0; s < S; s++) { // sorteia k vertices
      const sel = []; const usado = new Set(); while (sel.length < k) { const v = Math.floor(r() * n); if (!usado.has(v)) { usado.add(v); sel.push(v); } }
      let e = 0; for (let x = 0; x < k; x++) for (let y = x + 1; y < k; y++) if (viz[sel[x]].has(sel[y])) e++;
      const t = k * (k - 1) / 2; if (e > 0 && e < t) cinza++; if (e === t) cli++; }
    const est = Number(tot) * cinza / S, erro = Math.abs(est - Number(gk)) / Number(gk);
    console.log(`  ${String(k).padStart(2)} ${String(tot).padStart(14)} ${String(cG[k]).padStart(10)} ${String(cC[k]).padStart(9)}  ${String(gk).padStart(14)}  ${est.toExponential(6).padStart(18)}   ${erro.toExponential(2)}   ${cli}`); }
} else if (modo === 'arvore') {
  // arvore aleatoria; independentes por tamanho por PD; g_k = C(n,k) - indep_k (k>=3; arvore nao tem clique >= 3)
  const n = +a1, r = rng(7 + n), pai = [-1]; for (let v = 1; v < n; v++) pai.push(Math.floor(r() * v));
  const filhos = Array.from({ length: n }, () => []); for (let v = 1; v < n; v++) filhos[pai[v]].push(v);
  const mul = (A, B) => { const C = new Array(A.length + B.length - 1).fill(0n); for (let i = 0; i < A.length; i++) if (A[i]) for (let j = 0; j < B.length; j++) C[i + j] += A[i] * B[j]; return C; };
  const add = (A, B) => { const C = new Array(Math.max(A.length, B.length)).fill(0n); A.forEach((x, i) => C[i] += x); B.forEach((x, i) => C[i] += x); return C; };
  const t0 = Date.now(); const fora = new Array(n), dentro = new Array(n);
  for (let v = n - 1; v >= 0; v--) { let F = [1n], D = [0n, 1n]; for (const f of filhos[v]) { F = mul(F, add(fora[f], dentro[f])); D = mul(D, fora[f]); } fora[v] = F; dentro[v] = D; }
  const ind = add(fora[0], dentro[0]); const g = k => binomB(n, k) - (ind[k] || 0n); const ms = Date.now() - t0;
  let conf = '';
  if (n <= 20) { const adj = new Array(n).fill(0); for (let v = 1; v < n; v++) { adj[v] |= 1 << pai[v]; adj[pai[v]] |= 1 << v; }
    const b = brutaG(n, adj), comp = adj.map((m, v) => ((1 << n) - 1) & ~m & ~(1 << v)), bc = brutaG(n, comp);
    let f = 0; for (let k = 3; k <= n; k++) { if (b[k] !== g(k)) f++; if (bc[k] !== g(k)) f++; } conf = ` | conferencia forca bruta (arvore e complemento): falhas=${f}`; }
  const kmax = ind.length - 1;
  console.log(`H3 ARVORE n=${n} PD em ${ms} ms | maior independente=${kmax} | g_3=${g(3)} | digitos de g_{n/2}=${String(g(Math.floor(n / 2))).length}${conf}`);
} else if (modo === 'cobertura') {
  // H = ausentes com cobertura plantada de tamanho T; G = complemento de H (denso). Conta g_k por 4^tau * poli.
  const n = +a1, T = +a2, r = rng(55 + n + T), Hv = Array.from({ length: n }, () => new Set());
  for (let c = 0; c < T; c++) for (let v = 0; v < n; v++) if (v !== c && r() < (v < T ? 0.3 : 3 / n)) { Hv[c].add(v); Hv[v].add(c); }
  const t0 = Date.now();
  // cobertura: pontas de um emparelhamento maximal (no maximo 2*tau vertices)
  const cob = []; const usado = new Set(); for (let u = 0; u < n; u++) for (const v of Hv[u]) if (!usado.has(u) && !usado.has(v)) { usado.add(u); usado.add(v); cob.push(u, v); }
  const emCob = new Set(cob), R = [...Array(n).keys()].filter(v => !emCob.has(v)), K = cob.length;
  const ind = new Array(n + 1).fill(0n), cli = new Array(n + 1).fill(0n);
  for (let m = 0; m < 2 ** K; m++) { const S = cob.filter((_, i) => Math.floor(m / 2 ** i) % 2); let indep = true, clq = true;
    for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) { if (Hv[S[i]].has(S[j])) indep = false; else clq = false; }
    if (indep) { const livres = R.filter(x => !S.some(s => Hv[s].has(x))).length; for (let j = 0; j <= livres; j++) ind[S.length + j] += binomB(livres, j); }
    if (clq) { cli[S.length]++; if (S.length >= 1) { const ext = R.filter(x => S.every(s => Hv[s].has(x))).length; cli[S.length + 1] += BigInt(ext); } } }
  cli[1] += BigInt(R.length); // vertices de R sozinhos (S vazio ja contou cli[0])
  const g = k => binomB(n, k) - ind[k] - cli[k]; const ms = Date.now() - t0;
  let w = 0; for (let k = 0; k <= n; k++) if (ind[k] > 0n) w = k;
  let conf = '';
  if (n <= 20) { const adj = new Array(n).fill(0); for (let u = 0; u < n; u++) for (let v = 0; v < n; v++) if (u !== v && !Hv[u].has(v)) adj[u] |= 1 << v;
    const b = brutaG(n, adj); let f = 0; for (let k = 3; k <= n; k++) if (b[k] !== g(k)) f++; conf = ` | conferencia forca bruta: falhas=${f}`; }
  console.log(`H4 COBERTURA n=${n} tau_plantado<=${T} cobertura usada=${K} | ${ms} ms | omega(G)=${w} | digitos de g_{omega}=${String(g(w)).length}${conf}`);
}
