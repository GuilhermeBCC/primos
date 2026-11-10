// research-meta
// id: research.labs.clique-maximo-espacos.forma-das-ausentes.experimentos.posto-ao-longo
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-10
// atualizado_em: 2026-11-10
// §5 de forma-das-ausentes-2026-11-10.md. Pedido do Guilherme ("Sim, testa"): juntar estados "parecidos" com sinal.
// Para contar cliques por tamanho numa ordem fixa v_0..v_{n−1}, o estado no corte i é a vizinhança comum
// S = CN(X) ∩ F, F = {v_i..v_{n−1}}, X clique do prefixo. A contagem é linear nos estados, então eles podem ser
// trocados por uma BASE com sinal do espaço das linhas M_i[S, Y] = [Y ⊆ S] (Y clique de G[F]). O tamanho dessa base
// é o posto de M_i, e é o MÍNIMO que qualquer combinação com sinal consegue num corte fixo (Def. 1 do artigo da ETH).
// Folga = estados distintos / posto. Mede o máximo e a soma ao longo dos cortes, em duas ordens.
// Uso: node posto-ao-longo.js "n:p:Q;..."
function rng(s) { s = s >>> 0 || 1; return () => ((s ^= s << 13, s >>>= 0, s ^= s >>> 17, s ^= s << 5, s >>>= 0) / 4294967296); }
function aleat(n, p, r) { const G = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) { G[i] |= 1 << j; G[j] |= 1 << i; } return G; }
function posto(M, P) { const A = M.map(l => l.slice()), R = A.length, C = R ? A[0].length : 0; let r = 0;
  for (let c = 0; c < C && r < R; c++) { let piv = -1; for (let i = r; i < R; i++) if (A[i][c] % P) { piv = i; break; } if (piv < 0) continue;
    [A[r], A[piv]] = [A[piv], A[r]]; let inv = 1, b = A[r][c] % P, e = P - 2; while (e) { if (e & 1) inv = inv * b % P; b = b * b % P; e >>= 1; }
    for (let j = c; j < C; j++) A[r][j] = A[r][j] * inv % P;
    for (let i = 0; i < R; i++) if (i !== r && A[i][c]) { const f = A[i][c]; for (let j = c; j < C; j++) A[i][j] = ((A[i][j] - f * A[r][j]) % P + P) % P; }
    r++; }
  return r; }
function cliquesEm(G, mask) { const r = []; const vs = []; for (let v = 0; v < 31; v++) if (mask >> v & 1) vs.push(v);
  (function rec(i, m, cand) { r.push(m); for (let k = i; k < vs.length; k++) { const v = vs[k]; if (cand >> v & 1) rec(k + 1, m | (1 << v), cand & G[v]); } })(0, 0, mask); return r; }
function medir(G, ordem) { // reetiqueta pela ordem e mede cada corte
  const n = G.length, pos = []; ordem.forEach((v, i) => pos[v] = i); const H = Array(n).fill(0);
  for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) if (G[a] >> b & 1) H[pos[a]] |= 1 << pos[b];
  let maxD = 0, maxR = 0, somaD = 0, somaR = 0;
  for (let i = 1; i < n; i++) { const pre = (1 << i) - 1, F = ((1 << n) - 1) & ~pre;
    const Ss = new Set(); for (const X of cliquesEm(H, pre)) { let S = F; for (let v = 0; v < i; v++) if (X >> v & 1) S &= H[v]; Ss.add(S); }
    const Ys = cliquesEm(H, F), M = [...Ss].map(S => Ys.map(Y => (Y & ~S) ? 0 : 1)), d = M.length, r = Math.max(posto(M, 65521), posto(M, 65519));
    maxD = Math.max(maxD, d); maxR = Math.max(maxR, r); somaD += d; somaR += r; }
  return { maxD, maxR, somaD, somaR }; }
const l2 = x => Math.log2(x).toFixed(2);
console.log('n | p | ordem | grafos | log2 max estados distintos | log2 max posto | soma estados | soma posto | folga da soma (estados/posto)');
for (const s0 of process.argv[2].split(';').filter(Boolean)) { const [n, p, Q] = s0.split(':').map(Number), r = rng(n * 313 + Math.round(p * 100));
  const acc = { nat: [0, 0, 0, 0], grau: [0, 0, 0, 0] };
  for (let q = 0; q < Q; q++) { const G = aleat(n, p, r);
    const ordens = { nat: [...Array(n).keys()], grau: [...Array(n).keys()].sort((a, b) => { const c = x => { let k = 0, m = G[x]; while (m) { m &= m - 1; k++; } return k; }; return c(a) - c(b); }) };
    for (const k of ['nat', 'grau']) { const m = medir(G, ordens[k]); acc[k][0] += Math.log2(m.maxD); acc[k][1] += Math.log2(m.maxR); acc[k][2] += m.somaD; acc[k][3] += m.somaR; } }
  for (const k of ['nat', 'grau']) { const a = acc[k]; console.log(`${n} | ${p} | ${k === 'nat' ? 'natural' : 'grau crescente'} | ${Q} | ${(a[0] / Q).toFixed(2)} | ${(a[1] / Q).toFixed(2)} | ${(a[2] / Q).toFixed(0)} | ${(a[3] / Q).toFixed(0)} | ${(a[2] / a[3]).toFixed(3)}`); } }
