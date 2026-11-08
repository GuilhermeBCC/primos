// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.remocao-primos-mmc
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-08
// Ideia do Guilherme: cada vértice é um primo, cada clique é o produto dos primos; tirar a aresta uv remove as
// cliques divisíveis por p_u·p_v. Problema: a mesma clique é removida várias vezes. Mede (1) a repetição,
// (2) que o mmc das arestas resolve por inclusão-exclusão, (3) quantos mmc distintos existem contra 2^m,
// (4) se o peso de cada mmc sai sem já conhecer as cliques.
const P = [2, 3, 5, 7, 11, 13, 17, 19];
const pop = x => { let c = 0; while (x) { c += x & 1; x >>>= 1; } return c; };
const prod = (S, n) => { let r = 1; for (let i = 0; i < n; i++) if (S >> i & 1) r *= P[i]; return r; };
function rodar(n, H) {
  const todas = []; for (let S = 1; S < 1 << n; S++) todas.push(prod(S, n));          // cliques de K_n
  const ePr = H.map(([u, v]) => P[u] * P[v]);
  // (1) impacto de cada aresta medido em K_n, somado: repete
  const somaIngenua = ePr.reduce((s, q) => s + todas.filter(x => x % q === 0).length, 0);
  const removidas = todas.filter(x => ePr.some(q => x % q === 0)).length;            // cada uma uma vez
  const final = todas.length - removidas;
  // (2) inclusão-exclusão pelo mmc: cliques divisíveis por todas as arestas de F = divisíveis pelo mmc(F)
  const peso = new Map();                                                             // mmc -> Σ(−1)^|F|
  for (let F = 1; F < 1 << H.length; F++) {
    let V = 0, k = 0; H.forEach((e, x) => { if (F >> x & 1) { k++; V |= 1 << e[0] | 1 << e[1]; } });
    const m = prod(V, n); peso.set(m, (peso.get(m) || 0) + (k % 2 ? 1 : -1));
  }
  let viaMmc = 0; for (const [m, w] of peso) viaMmc += w * todas.filter(x => x % m === 0).length;
  // (4) peso do mmc = Möbius do indicador de "é clique de G" (sinal trocado): circular
  const ehClique = U => !H.some(([u, v]) => U >> u & 1 && U >> v & 1);
  let circ = true;
  for (let U = 1; U < 1 << n; U++) {
    let mob = 0; for (let W = U; ; W = (W - 1) & U) { if (ehClique(W)) mob += (pop(U) - pop(W)) % 2 ? -1 : 1; if (!W) break; }
    if ((peso.get(prod(U, n)) || 0) !== -mob && !(pop(U) === 1 && mob === 0)) circ = false;
  }
  return { n, m: H.length, final, removidas, somaIngenua, viaMmc, termos: 2 ** H.length - 1, mmcDistintos: peso.size, circ };
}
let ok = 0, okC = 0, tot = 0, pior = { razao: 0 };
for (let t = 0; t < 300; t++) {
  const n = 4 + t % 5, H = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (Math.random() < .5) H.push([i, j]);
  const r = rodar(n, H); tot++; if (r.viaMmc === r.removidas) ok++; if (r.circ) okC++;
  if (r.removidas && r.somaIngenua / r.removidas > pior.razao) pior = { razao: r.somaIngenua / r.removidas, ...r };
}
console.log('casos', tot, '| mmc da a quantidade removida certa em', ok, '| peso do mmc = Mobius de "e clique" em', okC);
console.log('maior repeticao: soma ingenua / removidas reais =', pior.razao.toFixed(2), JSON.stringify(pior));
for (const n of [5, 8]) { const H = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if ((i * 7 + j * 3) % 2) H.push([i, j]);
  const r = rodar(n, H); console.log(`n=${n} m=${r.m}: termos 2^m-1=${r.termos} | mmc distintos=${r.mmcDistintos} | teto 2^n=${2 ** n}`); }
