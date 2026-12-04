// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.classes-primos-pequenos
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-01
// atualizado_em: 2026-12-01
// Pedido do Guilherme (2026-12-01): frente 1h de possibilidades-paridade-2026-12-01.md, depois do A1: quais classes de grafos
// têm poucos primos pequenos na codificação A1 (coloração com primos grandes + cobertura gulosa do resto)?
// Para cada classe e n crescente: k_peq = menor entre DSATUR e "maiores primeiro" (funções de a1-coloracao-primos-grandes.js),
// k da cobertura gulosa sem coloração, razão k_peq/n. Confere codificação exata e ω da programação dinâmica = Bron–Kerbosch
// (quando k_peq ≤ 22). k_peq é cota de cima do mínimo (cobertura e colorações gulosas).
// Cota de baixo, válida para QUALQUER coloração e QUALQUER cobertura: cada conjunto independente cobre ≤ C(α,2) não-arestas
// e uma coloração (classes disjuntas de tamanho ≤ α) cobre ≤ n(α−1)/2; logo k_peq ≥ ⌈(não-arestas − n(α−1)/2) / C(α,2)⌉.
// α vem do Bron–Kerbosch no complemento.
// Uso: node classes-primos-pequenos.js [semente=1]
const { cobertura, dsatur, maioresPrimeiro, codificaA1, exata, omegaDP, omegaBK } = require('./a1-coloracao-primos-grandes.js');
let seed = +(process.argv[2] || 1);
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
const vazio = n => Array.from({ length: n }, () => new Uint8Array(n));
const liga = (A, i, j) => { if (i !== j) A[i][j] = A[j][i] = 1; };

const classes = {
  'multipartido (s=3)': n => { const A = vazio(n); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (Math.floor(i / 3) !== Math.floor(j / 3)) liga(A, i, j); return A; },
  'união de cliques (s=4)': n => { const A = vazio(n); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (Math.floor(i / 4) === Math.floor(j / 4)) liga(A, i, j); return A; },
  'limiar aleatório': n => { const A = vazio(n); for (let v = 1; v < n; v++) if (rnd() < 0.5) for (let u = 0; u < v; u++) liga(A, u, v); return A; },
  'cografo aleatório': n => { const A = vazio(n); const rec = V => { if (V.length < 2) return; const c = 1 + Math.floor(rnd() * (V.length - 1)), X = V.slice(0, c), Y = V.slice(c); rec(X); rec(Y); if (rnd() < 0.5) for (const x of X) for (const y of Y) liga(A, x, y); }; rec([...Array(n).keys()]); return A; },
  'split (metade clique)': n => { const A = vazio(n), h = n >> 1; for (let i = 0; i < h; i++) for (let j = 0; j < h; j++) liga(A, i, j); for (let i = 0; i < h; i++) for (let j = h; j < n; j++) if (rnd() < 0.5) liga(A, i, j); return A; },
  'intervalo aleatório': n => { const A = vazio(n), I = Array.from({ length: n }, () => { const a = rnd(); return [a, a + 0.15 * rnd()]; }); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (I[i][0] <= I[j][1] && I[j][0] <= I[i][1]) liga(A, i, j); return A; },
  'co-intervalo aleatório': n => { const A = classes['intervalo aleatório'](n); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j) A[i][j] = 1 - A[i][j]; return A; },
  'pares de K_k (Kneser k,2)': n => { let k = 2; while (k * (k + 1) / 2 <= n) k++; const E = []; for (let i = 0; i < k; i++) for (let j = i + 1; j < k; j++) E.push([i, j]); const m = E.length, A = vazio(m); for (let a = 0; a < m; a++) for (let b = 0; b < m; b++) if (a !== b && !E[a].some(x => E[b].includes(x))) A[a][b] = 1; return A; },
  'coprimos 1..n': n => { const A = vazio(n); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && gcd(i + 1, j + 1) === 1) A[i][j] = 1; return A; },
  'bipartido aleatório': n => { const A = vazio(n), h = n >> 1; for (let i = 0; i < h; i++) for (let j = h; j < n; j++) if (rnd() < 0.5) liga(A, i, j); return A; },
  'co-bipartido aleatório': n => { const A = vazio(n), h = n >> 1; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if ((i < h) === (j < h)) liga(A, i, j); for (let i = 0; i < h; i++) for (let j = h; j < n; j++) if (rnd() < 0.5) liga(A, i, j); return A; },
  'grade r×r': n => { const r = Math.round(Math.sqrt(n)), m = r * r, A = vazio(m); for (let i = 0; i < r; i++) for (let j = 0; j < r; j++) { if (i + 1 < r) liga(A, i * r + j, (i + 1) * r + j); if (j + 1 < r) liga(A, i * r + j, i * r + j + 1); } return A; },
  'Paley(q)': n => { const qs = [13, 17, 29, 37, 41, 53, 61]; const q = qs.reduce((b, x) => Math.abs(x - n) < Math.abs(b - n) ? x : b); const R = new Set(); for (let x = 1; x < q; x++) R.add(x * x % q); const A = vazio(q); for (let i = 0; i < q; i++) for (let j = 0; j < q; j++) if (i !== j && R.has(((i - j) % q + q) % q)) A[i][j] = 1; return A; },
  'aleatório p=0.1': n => { const A = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < 0.1) liga(A, i, j); return A; },
  'aleatório p=0.5': n => { const A = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < 0.5) liga(A, i, j); return A; },
};

module.exports = { classes };
if (require.main === module) {
console.log('classe                       n    não-ar.  α    k gul  cores  k_peq  piso  k_peq/n piso/n | exata ω DP  ω BK | bate');
let ok = 0, tot = 0; const resumo = {};
for (const [nome, gera] of Object.entries(classes)) for (const n0 of [16, 32, 48]) {
  const A = gera(n0), n = A.length; let na = 0; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (!A[u][v]) na++;
  const kg = cobertura(n, A).length;
  const Ac = A.map((l, i) => l.map((x, j) => i === j ? 0 : 1 - x)), alfa = omegaBK(n, Ac);
  const piso = alfa < 2 ? 0 : Math.max(0, Math.ceil((na - n * (alfa - 1) / 2) / (alfa * (alfa - 1) / 2) - 1e-9));
  const r = [dsatur(n, A), maioresPrimeiro(n, A)].map(C => ({ C, ...codificaA1(n, A, C) })), m = r[0].kp <= r[1].kp ? r[0] : r[1];
  const ex = r.every(x => exata(n, A, x.V)), wdp = m.kp <= 22 ? omegaDP(n, m.C, m.mask, m.kp) : null, wbk = omegaBK(n, A);
  const bate = ex && (wdp === null || wdp === wbk); tot++; if (bate) ok++;
  (resumo[nome] = resumo[nome] || []).push([n, m.kp, piso]);
  if (piso > m.kp) { ok--; console.log('<<< piso acima de k_peq', nome, n); }
  console.log(`${nome.padEnd(28)} ${String(n).padEnd(4)} ${String(na).padEnd(8)} ${String(alfa).padEnd(4)} ${String(kg).padEnd(6)} ${String(m.kg).padEnd(6)} ${String(m.kp).padEnd(6)} ${String(piso).padEnd(5)} ${(m.kp / n).toFixed(2).padEnd(7)} ${(piso / n).toFixed(2).padEnd(6)} | ${String(ex).padEnd(5)} ${String(wdp === null ? '-' : wdp).padEnd(5)} ${String(wbk).padEnd(4)} | ${bate ? 'sim' : '<<< DIVERGE'}`);
}
console.log(`\nresumo: ${ok}/${tot} casos com codificação exata e ω DP = BK (quando k_peq ≤ 22)`);
console.log('\ncrescimento (n: k_peq/piso) e razões no maior n:');
for (const [nome, L] of Object.entries(resumo)) console.log(`  ${nome.padEnd(28)} ${L.map(([n, k, p]) => n + ': ' + k + '/' + p).join('   ').padEnd(36)} k_peq/n = ${(L[2][1] / L[2][0]).toFixed(2)}  piso/n = ${(L[2][2] / L[2][0]).toFixed(2)}`);
}
