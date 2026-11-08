// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.cobertura-gulosa-pior-caso
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-08
// Continuacao de zona-cinzenta-fatias.js (pedido do Guilherme, 2026-11-08): pior caso da cobertura gulosa das ausentes
// (tira sempre o vertice com mais ausentes restantes; empate: menor indice). Erro = cob - tau, onde tau = n - omega.
// Parte 1: todos os grafos de n vertices (n <= 7), distribuicao do erro.
// Parte 2: familia montada para enganar o guloso: ausentes = grafo bipartido L (k vertices) x R, com R = uniao de R_i
//   (i = 2..k), R_i com floor(k/i) vertices, cada um ligado a i vertices de L, disjuntos dentro de R_i.
//   Os vertices de R tem indice menor (o empate vai para eles). Bipartido: tau = emparelhamento maximo (Konig)
//   [relato: teorema de Konig, de memoria, NAO LIDO]; calculado por caminhos aumentantes.
// Uso: node cobertura-gulosa-pior-caso.js todos 7 | node cobertura-gulosa-pior-caso.js familia 40
'use strict';
const [modo, arg] = process.argv.slice(2), N = +arg;
const pc = m => { let k = 0; while (m) { m &= m - 1; k++; } return k; };
// cobertura gulosa sobre listas de vizinhos (serve para n grande)
function cobGulosa(viz) { const n = viz.length, g = viz.map(s => new Set(s)); let c = 0;
  for (;;) { let b = -1, d = 0; for (let v = 0; v < n; v++) if (g[v].size > d) { d = g[v].size; b = v; }
    if (b < 0) return c; c++; for (const u of g[b]) g[u].delete(b); g[b].clear(); } }
if (modo === 'todos') {
  const n = N, P = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) P.push([i, j]);
  const NG = 1 << n, a = new Uint8Array(NG), tam = new Uint8Array(NG); for (let m = 0; m < NG; m++) tam[m] = pc(m);
  const dist = {}; let pior = null;
  for (let g = 0; g < 2 ** P.length; g++) {
    const H = new Array(n).fill(0); const viz = Array.from({ length: n }, () => []);
    P.forEach(([u, v], i) => { if (g >> i & 1) { H[u] |= 1 << v; H[v] |= 1 << u; viz[u].push(v); viz[v].push(u); } });
    let w = 1; for (let S = 1; S < NG; S++) { const v = 31 - Math.clz32(S & -S), R = S & (S - 1); a[S] = a[R] + pc(H[v] & R); if (!a[S] && tam[S] > w) w = tam[S]; }
    const tau = n - w, cob = cobGulosa(viz), e = cob - tau; dist[e] = (dist[e] || 0) + 1;
    if (!pior || e > pior.e) pior = { e, tau, cob, aus: P.filter((_, i) => g >> i & 1).map(([u, v]) => 'ABCDEFG'[u] + 'ABCDEFG'[v]).join(',') };
  }
  console.log(`TODOS n=${n} grafos=${2 ** P.length} erro(cob - tau) -> grafos: ${JSON.stringify(dist)}`);
  console.log(`  primeiro pior: erro=${pior.e} tau=${pior.tau} cob=${pior.cob} ausentes=[${pior.aus}]`);
} else {
  console.log('FAMILIA  k  n  tau  cob  erro  cob/tau  omega_real  omega_pela_regra');
  for (let k = 2; k <= N; k++) {
    const R = []; for (let i = 2; i <= k; i++) for (let j = 0; j < Math.floor(k / i); j++) R.push({ i, alvo: Array.from({ length: i }, (_, t) => j * i + t) });
    const nR = R.length, n = nR + k, viz = Array.from({ length: n }, () => []);
    R.forEach((r, x) => { for (const l of r.alvo) { viz[x].push(nR + l); viz[nR + l].push(x); } });
    // emparelhamento maximo bipartido (R -> L)
    const parL = new Array(k).fill(-1);
    const tenta = (x, vis) => { for (const y of viz[x]) { const l = y - nR; if (vis[l]) continue; vis[l] = 1; if (parL[l] < 0 || tenta(parL[l], vis)) { parL[l] = x; return true; } } return false; };
    let tau = 0; for (let x = 0; x < nR; x++) if (tenta(x, new Array(k).fill(0))) tau++;
    const cob = cobGulosa(viz);
    console.log(`  ${String(k).padStart(3)} ${String(n).padStart(4)} ${String(tau).padStart(4)} ${String(cob).padStart(4)} ${String(cob - tau).padStart(5)}  ${(cob / tau).toFixed(3)}  ${n - tau}  ${n - cob}`);
  }
}
