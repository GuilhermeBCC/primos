// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.a1-coloracao-primos-grandes
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-01
// atualizado_em: 2026-12-01
// Pedido do Guilherme (2026-12-01): medir A1 de possibilidades-paridade-2026-12-01.md (palpite dele: primos especiais).
// Modelo 2 (aresta ⟺ mdc = 1). Codificação A1:
//  - uma coloração de G (classes independentes, disjuntas, cobrindo todos os vértices); cada classe recebe um primo GRANDE,
//    então cada vértice tem exatamente um primo grande (como os inteiros ≤ N têm no máximo um primo > √N);
//  - as não-arestas entre classes diferentes são cobertas por conjuntos independentes com primos PEQUENOS (guloso);
//  - ω exato por programação dinâmica sobre as 2^k_pequeno máscaras, com as classes de cor como grupos "no máximo um".
// Duas colorações: DSATUR e "maiores primeiro" (guloso que escolhe o conjunto independente com mais não-arestas
// ainda descobertas, disjunto dos anteriores). Compara k_pequeno com k da cobertura gulosa sem coloração (modelo2-coprimos)
// e com n. Controle: grafo dos coprimos de {1..N}, onde a codificação natural tem k_pequeno = π(√N).
// Confere: adjacência exata (mdc em BigInt) e ω da programação dinâmica = Bron–Kerbosch (quando k_pequeno ≤ 22).
// Uso: node a1-coloracao-primos-grandes.js [semente=1]
let seed = +(process.argv[2] || 1);
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const crivo = M => { const c = new Uint8Array(M + 1), o = []; for (let i = 2; i <= M; i++) if (!c[i]) { o.push(i); for (let j = i * i; j <= M; j += i) c[j] = 1; } return o; };
const PRn = crivo(300000), PR = PRn.map(BigInt);
const gcdB = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };

function grafo(n, p) { const A = Array.from({ length: n }, () => new Uint8Array(n)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) A[i][j] = A[j][i] = 1; return A; }
// cobertura gulosa de não-arestas por conjuntos independentes (cópia de modelo2-coprimos.js), com pares já cobertos opcionais
function cobertura(n, A, coberta0) {
  const coberta = coberta0 ? coberta0.map(l => l.slice()) : Array.from({ length: n }, () => new Uint8Array(n)), grupos = [];
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (!A[u][v] && !coberta[u][v]) {
    const I = [u, v];
    for (;;) { let melhor = -1, ganho = -1;
      for (let w = 0; w < n; w++) if (!I.includes(w) && I.every(x => !A[x][w])) { const g = I.filter(x => !coberta[x][w]).length; if (g > ganho) { ganho = g; melhor = w; } }
      if (melhor < 0) break; I.push(melhor); }
    for (const a of I) for (const b of I) if (a !== b) coberta[a][b] = 1;
    grupos.push(I);
  }
  return grupos;
}
function dsatur(n, A) {
  const cor = Array(n).fill(-1);
  for (let t = 0; t < n; t++) {
    let v = -1, bs = -1, bg = -1;
    for (let u = 0; u < n; u++) if (cor[u] < 0) { const s = new Set(); let g = 0; for (let w = 0; w < n; w++) if (A[u][w]) { if (cor[w] >= 0) s.add(cor[w]); else g++; }
      if (s.size > bs || (s.size === bs && g > bg)) { bs = s.size; bg = g; v = u; } }
    const usadas = new Set(); for (let w = 0; w < n; w++) if (A[v][w] && cor[w] >= 0) usadas.add(cor[w]);
    let c = 0; while (usadas.has(c)) c++; cor[v] = c;
  }
  const C = []; cor.forEach((c, v) => { (C[c] = C[c] || []).push(v); }); return C;
}
function maioresPrimeiro(n, A) {                  // conjuntos independentes disjuntos, cada um guloso pelo nº de vértices
  const livre = Array(n).fill(true), C = [];
  while (livre.some(x => x)) {
    let I = [];
    const cand = [...Array(n).keys()].filter(v => livre[v]).sort((a, b) => A[a].reduce((s, x) => s + x, 0) - A[b].reduce((s, x) => s + x, 0));
    for (const v of cand) if (I.every(x => !A[x][v])) I.push(v);
    I.forEach(v => { livre[v] = false; }); C.push(I);
  }
  return C;
}
function codificaA1(n, A, cores) {
  const coberta = Array.from({ length: n }, () => new Uint8Array(n));
  for (const I of cores) for (const a of I) for (const b of I) if (a !== b) coberta[a][b] = 1;
  const peq = cobertura(n, A, coberta);
  const V = Array(n).fill(1n), mask = Array(n).fill(0), grupo = Array(n).fill(-1);
  cores.forEach((I, i) => I.forEach(v => { V[v] *= PR[20000 + i]; grupo[v] = i; }));       // primos grandes
  peq.forEach((I, i) => I.forEach(v => { V[v] *= PR[i]; mask[v] |= 1 << i; }));            // primos pequenos
  return { V, mask, grupo, kp: peq.length, kg: cores.length };
}
const exata = (n, A, V) => { for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if ((gcdB(V[u], V[v]) === 1n) !== (A[u][v] === 1)) return false; return true; };
function omegaDP(n, cores, mask, kp) {
  let f = new Int32Array(1 << kp).fill(-1); f[0] = 0;
  for (const I of cores) { const nf = f.slice(); for (const v of I) { const s = mask[v]; for (let m = 0; m < 1 << kp; m++) if (f[m] >= 0 && !(m & s) && f[m] + 1 > nf[m | s]) nf[m | s] = f[m] + 1; } f = nf; }
  return f.reduce((a, b) => Math.max(a, b), 0);
}
function omegaBK(n, A) {
  const N = A.map(l => l.reduce((m, x, j) => x ? m | 1n << BigInt(j) : m, 0n)); let best = 0;
  const pcB = x => { let c = 0; while (x) { x &= x - 1n; c++; } return c; };
  const bk = (r, P, X) => { if (!P && !X) { if (r > best) best = r; return; } if (r + pcB(P) <= best) return;
    let piv = (P | X), u = 0; while (!((piv >> BigInt(u)) & 1n)) u++;
    let c = P & ~N[u]; while (c) { const b = c & -c; let v = 0; while (!((b >> BigInt(v)) & 1n)) v++; c ^= b; bk(r + 1, P & N[v], X & N[v]); P &= ~b; X |= b; } };
  bk(0, (1n << BigInt(n)) - 1n, 0n); return best;
}

module.exports = { cobertura, dsatur, maioresPrimeiro, codificaA1, exata, omegaDP, omegaBK, PRn };
if (require.main === module) {
console.log('caso                     n    não-ar.  k gulosa | DSATUR: cores k_peq | maiores: cores k_peq | melhor k_peq/n | exata  ω DP  ω BK  bate');
let ok = 0, tot = 0;
const casos = [];
for (const n of [12, 24, 36]) for (const p of [0.3, 0.5, 0.7, 0.9]) casos.push([`aleatório p=${p}`, n, grafo(n, p)]);
for (const [s, t] of [[4, 6], [6, 6], [3, 12]]) { const n = s * t, A = Array.from({ length: n }, () => new Uint8Array(n)); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && Math.floor(i / s) !== Math.floor(j / s)) A[i][j] = 1; casos.push([`multipartido ${t}×${s}`, n, A]); }
for (const k of [6, 8]) { const E = []; for (let i = 0; i < k; i++) for (let j = i + 1; j < k; j++) E.push([i, j]); const n = E.length, A = Array.from({ length: n }, () => new Uint8Array(n));
  for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) if (a !== b && !E[a].some(x => E[b].includes(x))) A[a][b] = 1; casos.push([`pares de K${k} (p·q)`, n, A]); }
for (const N of [30, 45, 60]) { const S = []; for (let v = 1; v <= N; v++) S.push(v); const n = S.length, A = Array.from({ length: n }, () => new Uint8Array(n));
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && gcd(S[i], S[j]) === 1) A[i][j] = 1;
  casos.push([`coprimos 1..${N} (π(√N)=${PRn.filter(q => q * q <= N).length})`, n, A]); }
for (const [nome, n, A] of casos) {
  let na = 0; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (!A[u][v]) na++;
  const kg = cobertura(n, A).length;
  const r = [['DSATUR', dsatur(n, A)], ['maiores', maioresPrimeiro(n, A)]].map(([nm, C]) => ({ nm, C, ...codificaA1(n, A, C) }));
  const m = r[0].kp <= r[1].kp ? r[0] : r[1];
  const ex = r.every(x => exata(n, A, x.V));
  const wdp = m.kp <= 22 ? omegaDP(n, m.C, m.mask, m.kp) : null, wbk = omegaBK(n, A);
  const bate = ex && (wdp === null || wdp === wbk); tot++; if (bate) ok++;
  console.log(`${nome.padEnd(24)} ${String(n).padEnd(4)} ${String(na).padEnd(8)} ${String(kg).padEnd(8)} | ${String(r[0].kg).padStart(6)} ${String(r[0].kp).padEnd(5)} | ${String(r[1].kg).padStart(8)} ${String(r[1].kp).padEnd(5)} | ${(m.kp / n).toFixed(2).padEnd(14)} | ${String(ex).padEnd(6)} ${String(wdp === null ? '-' : wdp).padEnd(5)} ${String(wbk).padEnd(5)} ${bate ? 'sim' : '<<< DIVERGE'}`);
}
console.log(`\nresumo: ${ok}/${tot} casos com codificação exata (as duas colorações) e ω da programação dinâmica = Bron–Kerbosch (quando k_peq ≤ 22)`);
}
