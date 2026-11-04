// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.razoes-omega
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-04
// atualizado_em: 2026-11-04
// Pedido do Guilherme (2026-11-04): deixar o núcleo de lado e procurar razões matemáticas entre o clique máximo (ω)
// e números simples do grafo: n, arestas m, graus, contagem de j-cliques c_j, maior autovalor λ.
// Fórmulas testadas ([relato: conhecimento prévio do agente, fontes NÃO lidas nesta sessão] — o script confere cada
// cota contra ω e para com erro se alguma for violada):
//   cotas de cima:  grau máximo + 1; arestas: maior k com C(k,2) <= m; Kruskal–Katona: maior k com C(k,j) <= c_j;
//                   Wilf: ω <= λ + 1
//   cotas de baixo: Turán: ω >= n / (n - 2m/n); Caro–Wei no complemento: ω >= soma 1/(n - d_v);
//                   Wilf: ω >= n / (n - λ); existência: c_j > 0 => ω >= j
//   razões (não são cotas, são estimativas exatas no clique completo K_k): ω ≈ j + (j+1) c_{j+1} / c_j
//   Aitken: extrapola r_3, r_4, r_5 supondo queda geométrica (pedido de 2026-11-04, depois do modo sequencia)
// "Certificado" = a melhor cota de baixo encontra a melhor cota de cima: aí ω está provado sem busca.
// Custo: c_j até J = 5 é polinomial (até C(n,5) cliques); λ por iteração de potência.
// Uso: node razoes-omega.js sequencia N Q W | node razoes-omega.js todos N | node razoes-omega.js amostra N Q | node razoes-omega.js omegafixo N Q W
'use strict';
const [modo, a1, a2, a3] = process.argv.slice(2);
let J = 5; // maior j contado (o modo sequencia sobe até ω + 1)
let n = 0;
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const bits = m => { const o = []; while (m) { const v = 31 - Math.clz32(m & -m); o.push(v); m &= m - 1; } return o; };
const C = (a, b) => { if (b < 0 || b > a) return 0; let x = 1; for (let i = 0; i < b; i++) x = x * (a - i) / (i + 1); return Math.round(x); };
function omega(adj) {
  let best = 0;
  (function rec(R, P, X) {
    if (!P && !X) { best = Math.max(best, pc(R)); return; }
    if (pc(R) + pc(P) <= best) return;
    let piv = -1, m = -1; for (const u of bits(P | X)) { const g = pc(P & adj[u]); if (g > m) { m = g; piv = u; } }
    for (const v of bits(P & ~adj[piv])) { rec(R | 1 << v, P & adj[v], X & adj[v]); P &= ~(1 << v); X |= 1 << v; }
  })(0, n ? (1 << n) - 1 : 0, 0);
  return best;
}
function contar(adj) { // c[j] = número de j-cliques, j <= J
  const c = new Array(J + 2).fill(0); c[0] = 1;
  (function rec(P, t) { for (const v of bits(P)) { c[t + 1]++; if (t + 1 <= J) rec(P & adj[v] & ~((2 << v) - 1), t + 1); } })((1 << n) - 1, 0);
  return c; // c[J+1] também é contado (para a razão j = J)
}
function lambda(adj) { // iteração de potência em A + I (evita oscilar), quociente de Rayleigh
  let x = new Array(n).fill(1);
  for (let it = 0; it < 400; it++) {
    const y = x.map((xv, v) => { let s = xv; for (const u of bits(adj[v])) s += x[u]; return s; });
    const nr = Math.hypot(...y); x = y.map(t => t / nr);
  }
  let num = 0; for (let v = 0; v < n; v++) for (const u of bits(adj[v])) num += x[v] * x[u];
  return num; // x tem norma 1
}
const EPS = 1e-9;
function avaliar(adj) {
  const om = omega(adj), c = contar(adj), m = c[2], deg = adj.map(pc), lam = lambda(adj);
  const kk = j => { let k = j - 1; while (C(k + 1, j) <= c[j]) k++; return k; };
  const sup = {
    grau: Math.max(...deg) + 1,
    arestas: kk(2),
    kk3: kk(3), kk4: kk(4), kk5: kk(5),
    wilfSup: Math.floor(lam + 1 + 1e-6),
  };
  const dbar = 2 * m / n;
  const inf = {
    turan: dbar >= n - EPS ? n : Math.ceil(n / (n - dbar) - EPS),
    caroWei: Math.ceil(deg.reduce((s, d) => s + 1 / (n - d), 0) - EPS),
    wilfInf: lam >= n - 1 - 1e-6 ? n : Math.ceil(n / (n - lam) - 1e-6),
    existe: (() => { let j = 0; while (j < J && c[j + 1] > 0) j++; return j; })(),
  };
  const raz = {};
  for (let j = 2; j <= J; j++) raz[`razao${j}`] = c[j] > 0 ? Math.round(j + (j + 1) * c[j + 1] / c[j]) : j - 1;
  { // extrapolação de Aitken (Δ²) da sequência r_j: supõe que r_j - L cai como progressão geométrica; usa r_3, r_4, r_5 (c_j até 6)
    const rr = j => j + (j + 1) * c[j + 1] / c[j], ok = c[5] > 0;
    if (ok) { const d1 = rr(4) - rr(3), d2 = rr(5) - rr(4), L = d2 - d1 ? rr(5) - d2 * d2 / (d2 - d1) : rr(5); raz.aitkenR = Math.round(L); raz.aitkenC = Math.ceil(L - EPS); } else raz.aitkenR = raz.aitkenC = raz.razao5;
  }
  for (const [k, v] of Object.entries(sup)) if (v < om) throw new Error(`cota de cima ${k}=${v} < ω=${om}`);
  for (const [k, v] of Object.entries(inf)) if (v > om) throw new Error(`cota de baixo ${k}=${v} > ω=${om}`);
  const melhorSup = Math.min(...Object.values(sup)), melhorInf = Math.max(...Object.values(inf));
  return { om, val: { ...sup, ...inf, ...raz, melhorSup, melhorInf }, cert: melhorSup === melhorInf };
}
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const adjDe = bit => { const a = new Array(n).fill(0); let e = 0; for (let b = 1; b < n; b++) for (let x = 0; x < b; x++, e++) if (bit(e)) { a[x] |= 1 << b; a[b] |= 1 << x; } return a; };
const t0 = Date.now();
const A = {}; let tot = 0, cert = 0;
function somar(r) {
  tot++; if (r.cert) cert++;
  for (const [k, v] of Object.entries(r.val)) { const a = A[k] || (A[k] = { ok: 0, baixo: 0, cima: 0 }); const d = v - r.om; if (!d) a.ok++; if (d < 0) a.baixo = Math.min(a.baixo, d); if (d > 0) a.cima = Math.max(a.cima, d); }
}
function relatar(cab) {
  console.log(`${cab} | grafos=${tot} | certificados (melhor cota de baixo = melhor de cima): ${cert} = ${(100 * cert / tot).toFixed(2)}% | ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  for (const [k, a] of Object.entries(A)) console.log(`  ${k.padEnd(9)} exato ${(100 * a.ok / tot).toFixed(2).padStart(6)}% | pior para baixo ${a.baixo} | pior para cima +${a.cima}`);
}
if (modo === 'todos') { // todos os grafos rotulados de N vértices
  n = +a1; const E = n * (n - 1) / 2;
  for (let g = 0; g < 2 ** E; g++) somar(avaliar(adjDe(e => g >> e & 1)));
  relatar(`TODOS | n=${n}`);
} else if (modo === 'amostra') { // densidade sorteada em [0.05, 0.98]
  n = +a1; const Q = +a2, r = rng(7070 + n);
  for (let i = 0; i < Q; i++) { const q = 0.05 + 0.93 * r(); somar(avaliar(adjDe(() => r() < q))); }
  relatar(`AMOSTRA | n=${n}`);
} else if (modo === 'omegafixo') { // densidade se ajusta para ω = W
  n = +a1; const Q = +a2, W = +a3, r = rng(9090 + 100 * n + W); let q = 0.5, tent = 0;
  while (tot < Q && tent < 200 * Q) { tent++; const adj = adjDe(() => r() < q), om = omega(adj); if (om !== W) { q = Math.min(0.98, Math.max(0.05, q + (om < W ? 0.01 : -0.01))); continue; } somar(avaliar(adj)); }
  relatar(`OMEGA FIXO | ω=${W} | n=${n} | densidade final ${q.toFixed(2)}`);
}
if (modo === 'sequencia') { // sequencia N Q W: a razão r_j = j + (j+1) c_{j+1} / c_j para j = 2..W, grafo a grafo
  // r_j = j exatamente quando c_{j+1} = 0, isto é, quando j >= ω (dedução). Pergunta: a sequência dá para ver ω antes de chegar lá?
  n = +a1; const Q = +a2, W = +a3, r = rng(4040 + 100 * n + W); J = W + 1; let q = 0.5;
  while (tot < Q) { const adj = adjDe(() => r() < q), om = omega(adj); if (om !== W) { q = Math.min(0.98, Math.max(0.05, q + (om < W ? 0.01 : -0.01))); continue; } tot++;
    const c = contar(adj), seq = []; for (let j = 2; j <= W; j++) seq.push((j + (j + 1) * c[j + 1] / c[j]).toFixed(2));
    console.log(`SEQ | ω=${W} n=${n} | r_2..r_${W}: ${seq.join(' ')}`); }
}
