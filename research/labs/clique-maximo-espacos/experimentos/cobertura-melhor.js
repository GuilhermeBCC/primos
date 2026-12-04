// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.cobertura-melhor
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-01
// atualizado_em: 2026-12-01
// Pedido do Guilherme (2026-12-01): fechar as classes indecididas de classes-primos-pequenos-2026-12-01.md (piso pequeno,
// k_peq da heurística grande), começando pela união de cliques. Mesmos grafos (mesma ordem de geração, mesma semente).
//  CIMA (melhor): várias colorações (DSATUR, maiores primeiro, 6 gulosas em ordem aleatória); para cada uma, cobertura
//       pequena como cobertura de conjuntos: a cada rodada, candidatos = extensões gulosas a partir de até 80 pares ainda
//       descobertos; escolhe o que cobre mais; no fim tira conjuntos redundantes. Fica com o menor.
//  BAIXO: piso por contagem (de classes-primos-pequenos.js) e piso por pares que se excluem: F = não-arestas duas a duas
//       incompatíveis (nenhum conjunto independente contém duas delas); cada classe de cor cobre no máximo um par de F e as
//       classes são disjuntas, então as de F cobertas pela coloração formam um emparelhamento: k_peq ≥ |F| − ν(F)
//       (ν exato por Edmonds, de modelo2-emparelhamento.js). F é escolhido de forma gulosa (qualquer F dá piso válido).
//  Confere: codificação exata (mdc em BigInt) e ω da programação dinâmica = Bron–Kerbosch quando k_peq ≤ 22.
// Uso: node cobertura-melhor.js [semente=1]
const { classes } = require('./classes-primos-pequenos.js');
const { dsatur, maioresPrimeiro, exata, omegaDP, omegaBK, PRn } = require('./a1-coloracao-primos-grandes.js');
const { emparelhamento } = require('./modelo2-emparelhamento.js');
let semente2 = 7919;
const rnd2 = () => (semente2 = (semente2 * 1103515245 + 12345) % 2147483648) / 2147483648;

function gulosaAleatoria(n, A) { const ordem = [...Array(n).keys()].sort(() => rnd2() - 0.5), C = [];
  for (const v of ordem) { const c = C.find(I => I.every(x => !A[x][v])); if (c) c.push(v); else C.push([v]); } return C; }
function coberturaConjuntos(n, A, cores) {
  const desc = Array.from({ length: n }, () => new Uint8Array(n)); let resta = 0;
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (!A[u][v]) { desc[u][v] = desc[v][u] = 1; resta++; }
  for (const I of cores) for (const a of I) for (const b of I) if (a < b && desc[a][b]) { desc[a][b] = desc[b][a] = 0; resta--; }
  const estende = (u, v) => { const I = [u, v];
    for (;;) { let melhor = -1, ganho = 0; for (let w = 0; w < n; w++) if (!I.includes(w) && I.every(x => !A[x][w])) { const g = I.filter(x => desc[x][w]).length; if (g > ganho) { ganho = g; melhor = w; } }
      if (melhor < 0) break; I.push(melhor); }
    for (let w = 0; w < n; w++) if (!I.includes(w) && I.every(x => !A[x][w])) I.push(w);          // completa até maximal
    return I; };
  const conta = I => { let c = 0; for (let i = 0; i < I.length; i++) for (let j = i + 1; j < I.length; j++) if (desc[I[i]][I[j]]) c++; return c; };
  const escolhidos = [];
  while (resta > 0) {
    const pares = []; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (desc[u][v]) pares.push([u, v]);
    const amostra = pares.length <= 80 ? pares : Array.from({ length: 80 }, () => pares[Math.floor(rnd2() * pares.length)]);
    let melhor = null, mc = -1; for (const [u, v] of amostra) { const I = estende(u, v), c = conta(I); if (c > mc) { mc = c; melhor = I; } }
    for (let i = 0; i < melhor.length; i++) for (let j = i + 1; j < melhor.length; j++) { const a = melhor[i], b = melhor[j]; if (desc[a][b]) { desc[a][b] = desc[b][a] = 0; resta--; } }
    escolhidos.push(melhor);
  }
  // tira redundantes: um conjunto sai se todo par não-aresta dele, fora das cores, é coberto por outro escolhido
  const cor = Array(n).fill(-1); cores.forEach((I, i) => I.forEach(v => { cor[v] = i; }));
  for (let i = escolhidos.length - 1; i >= 0; i--) {
    const I = escolhidos[i], outros = escolhidos.filter((_, j) => j !== i); let precisa = false;
    for (let a = 0; a < I.length && !precisa; a++) for (let b = a + 1; b < I.length; b++) { const x = I[a], y = I[b];
      if (A[x][y] || cor[x] === cor[y]) continue; if (!outros.some(J => J.includes(x) && J.includes(y))) { precisa = true; break; } }
    if (!precisa) escolhidos.splice(i, 1);
  }
  return escolhidos;
}
function codifica(n, cores, peq) {
  const V = Array(n).fill(1n), mask = Array(n).fill(0);
  cores.forEach((I, i) => I.forEach(v => { V[v] *= BigInt(PRn[20000 + i]); }));
  peq.forEach((I, i) => I.forEach(v => { V[v] *= BigInt(PRn[i]); if (i < 31) mask[v] |= 1 << i; }));
  return { V, mask };
}
function pisoExclusao(n, A) {
  const NA = []; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (!A[u][v]) NA.push([u, v]);
  const compat = (p, q) => { const S = [...new Set([...p, ...q])]; for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) if (A[S[i]][S[j]]) return false; return true; };
  const grauInc = NA.map((p, i) => NA.reduce((s, q, j) => s + (i !== j && !compat(p, q) ? 1 : 0), 0));
  const ordem = [...NA.keys()].sort((a, b) => grauInc[b] - grauInc[a]); const F = [];
  for (const i of ordem) if (F.every(j => !compat(NA[i], NA[j]))) F.push(i);
  const vs = [...new Set(F.flatMap(i => NA[i]))], id = new Map(vs.map((v, k) => [v, k]));
  const nu = emparelhamento(vs.length, F.map(i => [id.get(NA[i][0]), id.get(NA[i][1])])).length;
  return { F: F.length, nu, piso: F.length - nu };
}

module.exports = { gulosaAleatoria, coberturaConjuntos, codifica, pisoExclusao, arranjo };
if (require.main === module) {
const indecididas = new Set(['união de cliques (s=4)', 'limiar aleatório', 'cografo aleatório', 'split (metade clique)', 'intervalo aleatório', 'co-intervalo aleatório', 'bipartido aleatório', 'grade r×r', 'aleatório p=0.1']);
console.log('classe                       n    α    CIMA nova  piso contagem  piso exclusão (|F|−ν)  intervalo | exata ω DP ω BK | bate');
let ok = 0, tot = 0, fechadas = 0; const linhas = [];
for (const [nome, gera] of Object.entries(classes)) for (const n0 of [16, 32, 48]) {
  const A = gera(n0), n = A.length;                                   // gera TODAS, na mesma ordem, para reproduzir os grafos
  if (!indecididas.has(nome) && !['aleatório p=0.5', 'co-bipartido aleatório', 'pares de K_k (Kneser k,2)'].includes(nome)) continue;
  let na = 0; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (!A[u][v]) na++;
  const Ac = A.map((l, i) => l.map((x, j) => i === j ? 0 : 1 - x)), alfa = omegaBK(n, Ac);
  const pisoC = alfa < 2 ? 0 : Math.max(0, Math.ceil((na - n * (alfa - 1) / 2) / (alfa * (alfa - 1) / 2) - 1e-9));
  const ds = dsatur(n, A), mp = maioresPrimeiro(n, A);
  const colors = [ds, mp, ...Array.from({ length: 6 }, () => gulosaAleatoria(n, A))];
  let best = null; for (const C of colors) { const P = coberturaConjuntos(n, A, C); if (!best || P.length < best.P.length) best = { C, P }; }
  const { V, mask } = codifica(n, best.C, best.P), ex = exata(n, A, V);
  const wdp = best.P.length <= 22 ? omegaDP(n, best.C, mask, best.P.length) : null, wbk = omegaBK(n, A);
  const pe = pisoExclusao(n, A), piso = Math.max(pisoC, pe.piso);
  const bate = ex && (wdp === null || wdp === wbk) && piso <= best.P.length; tot++; if (bate) ok++; if (piso === best.P.length) fechadas++;
  linhas.push({ nome, n, cima: best.P.length, piso });
  console.log(`${nome.padEnd(28)} ${String(n).padEnd(4)} ${String(alfa).padEnd(4)} ${String(best.P.length).padEnd(10)} ${String(pisoC).padEnd(14)} ${(pe.piso + ' (' + pe.F + '−' + pe.nu + ')').padEnd(22)} ${(piso === best.P.length ? 'FECHADO ' + piso : piso + '..' + best.P.length).padEnd(10)} | ${String(ex).padEnd(5)} ${String(wdp === null ? '-' : wdp).padEnd(4)} ${String(wbk).padEnd(4)} | ${bate ? 'sim' : '<<< DIVERGE'}`);
}
console.log(`\nresumo: ${ok}/${tot} casos com codificação exata, ω DP = BK (quando k_peq ≤ 22) e piso ≤ cima; ${fechadas}/${tot} com piso = cima (valor exato fechado)`);
console.log('\nintervalo por classe (n: piso..cima):');
const porClasse = {}; for (const l of linhas) (porClasse[l.nome] = porClasse[l.nome] || []).push(l);
for (const [nome, L] of Object.entries(porClasse)) console.log(`  ${nome.padEnd(28)} ${L.map(l => l.n + ': ' + l.piso + '..' + l.cima).join('   ')}`);
}

// ---------- construção explícita para a união de t cliques de tamanho s ----------
// Conjunto independente = um vértice por clique = função f: [t] → [s]. As s funções constantes são as cores (primos
// grandes). Os primos pequenos precisam cobrir todo par ((i,a),(j,b)) com i ≠ j e a ≠ b: é um arranjo de cobertura de força
// 2, sem as interações a = b, que as constantes já cobrem. Construção gulosa (linha a linha, 60 tentativas por linha).
function arranjo(t, s) {
  const falta = new Set(); for (let i = 0; i < t; i++) for (let j = i + 1; j < t; j++) for (let a = 0; a < s; a++) for (let b = 0; b < s; b++) if (a !== b) falta.add(((i * t + j) * s + a) * s + b);
  const linhas = [];
  while (falta.size) {
    let melhor = null, mc = -1; const lista = [...falta];
    for (let tent = 0; tent < 60; tent++) {
      const x = lista[Math.floor(rnd2() * lista.length)], b0 = x % s, a0 = Math.floor(x / s) % s, ij = Math.floor(x / (s * s)), i0 = Math.floor(ij / t), j0 = ij % t;
      const f = Array(t).fill(-1); f[i0] = a0; f[j0] = b0;
      for (const c of [...Array(t).keys()].filter(c => f[c] < 0).sort(() => rnd2() - 0.5)) {
        let bv = 0, bg = -1; for (let v = 0; v < s; v++) { let g = 0; for (let d = 0; d < t; d++) if (f[d] >= 0) { const [p, q, va, vb] = c < d ? [c, d, v, f[d]] : [d, c, f[d], v]; if (falta.has(((p * t + q) * s + va) * s + vb)) g++; } if (g > bg) { bg = g; bv = v; } }
        f[c] = bv; }
      let c = 0; for (let i = 0; i < t; i++) for (let j = i + 1; j < t; j++) if (falta.has(((i * t + j) * s + f[i]) * s + f[j])) c++;
      if (c > mc) { mc = c; melhor = f; } }
    for (let i = 0; i < t; i++) for (let j = i + 1; j < t; j++) falta.delete(((i * t + j) * s + melhor[i]) * s + melhor[j]);
    linhas.push(melhor);
  }
  return linhas;
}
if (require.main === module) {
console.log('\n== União de t cliques de tamanho 4: construção por arranjo de cobertura ==');
// Piso: calculado (|F|−ν e contagem) só em t = 4 e herdado pelos t maiores, porque k_peq mínimo é monótono em subgrafo
// induzido: restringir a coloração e os conjuntos independentes de G a H dá uma codificação A1 de H com o mesmo número de
// primos pequenos ou menos, e a união de 4 cliques é subgrafo induzido da união de t ≥ 4. Calcular |F|−ν direto em t = 96
// custa O(não-arestas²), com cerca de 7·10⁴ não-arestas.
const uniao = (t, s) => { const n = t * s, A = Array.from({ length: n }, () => new Uint8Array(n)); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && Math.floor(i / s) === Math.floor(j / s)) A[i][j] = 1; return A; };
const pe4 = pisoExclusao(16, uniao(4, 4)), piso4 = `${pe4.piso} (${pe4.F}−${pe4.nu})`;
console.log('t    n    piso (de t=4)  primos pequenos (construção)  por vértice  exata  ω DP');
for (const t of [4, 8, 12, 24, 48, 96]) {
  const s = 4, n = t * s, A = uniao(t, s);
  const L = arranjo(t, s), cores = Array.from({ length: s }, (_, a) => Array.from({ length: t }, (_, i) => i * s + a)), peq = L.map(f => f.map((a, i) => i * s + a));
  const { V, mask } = codifica(n, cores, peq), ex = exata(n, A, V), wdp = peq.length <= 22 ? omegaDP(n, cores, mask, peq.length) : '-';
  console.log(`${String(t).padEnd(4)} ${String(n).padEnd(4)} ${piso4.padEnd(14)} ${String(peq.length).padEnd(29)} ${(peq.length / n).toFixed(2).padEnd(12)} ${String(ex).padEnd(6)} ${wdp}`);
}
}
