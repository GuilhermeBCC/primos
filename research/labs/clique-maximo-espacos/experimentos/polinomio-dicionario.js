// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.polinomio-dicionario
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Pergunta do Guilherme (2026-11-09): quanto do conhecimento de polinômios dá para aplicar a grafos?
// Dicionário "operação de polinômio <-> fato do grafo" para P(G) = polinômio de cliques (com a vazia), conferido em
// TODAS as classes de isomorfismo n = 1..NMAX (gerar-classes.c):
//   D1  P(1) = nº de cliques;  grau de P = ω;  coef. de x = n;  coef. de x² = nº de arestas
//   D2  derivada:      P'(G)  = soma_v P(G[N(v)])
//   D3  2ª derivada:   P''(G) = 2 · soma_{uv aresta} P(G[N(u)∩N(v)])
//   D6  geral: P^(k)/k! = soma, sobre as cliques T com k vértices, de P(G[vizinhos comuns de T])   (k = 1..4)
//   D4  P(−1) = 1 − χ(complexo de cliques)   (χ = soma_k (−1)^(k−1) c_k, k ≥ 1; característica de Euler)
//   D5  produto: complemento desconexo ⇒ P fatora em P dos pedaços (§5); e o contrário? conta fatorações "acidentais":
//       P(G) se escreve como produto de dois P de grafos menores sem que o complemento seja desconexo.
//   R1  raízes reais: complemento sem garra (K_{1,3} induzido) ⇒ P só tem raízes reais [relato: de memória, NÃO LIDO —
//       Chudnovsky & Seymour 2007, para polinômio de independência; P(G) = independência do complemento].
//       Conta também quantos grafos COM garra no complemento ainda têm raízes reais.
//   R2  raiz de menor módulo é real, negativa e única [relato: de memória, NÃO LIDO — Goldwurm & Santini 2000,
//       para o polinômio de cliques com sinais alternados].
// Raízes reais por Sturm EXATO (BigInt racional) sobre a parte livre de quadrados; R2 numérico (Durand–Kerner)
// com folga declarada.
// Uso: node polinomio-dicionario.js <pasta das classes> <NMAX>
'use strict';
const fs = require('fs'), path = require('path');
const [dir, nmaxS] = process.argv.slice(2); const NMAX = +(nmaxS || 8);
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const lerClasses = n => { const b = fs.readFileSync(path.join(dir, `c${n}.bin`)), out = []; for (let i = 0; i < b.length; i += 8) out.push(b.readBigUInt64LE(i)); return out; };
const adjDe = (n, mask) => { const adj = new Array(n).fill(0);
  for (let bb = 1; bb < n; bb++) for (let a = 0; a < bb; a++) if ((mask >> BigInt(bb * (bb - 1) / 2 + a)) & 1n) { adj[a] |= 1 << bb; adj[bb] |= 1 << a; } return adj; };
function fita(n, adj) { const t = new Uint8Array(1 << n); t[0] = 1;
  for (let S = 1; S < 1 << n; S++) { const i = 31 - Math.clz32(S), R = S ^ (1 << i); t[S] = t[R] && (adj[i] & R) === R ? 1 : 0; } return t; }
const polySub = (t, M) => { const c = [0]; for (let S = M; ; S = (S - 1) & M) { if (t[S]) { const k = pc(S); while (c.length <= k) c.push(0); c[k]++; } if (S === 0) break; } return c; };
const add = (a, b) => { const r = Array(Math.max(a.length, b.length)).fill(0); a.forEach((x, i) => r[i] += x); b.forEach((x, i) => r[i] += x); return r; };
const deriv = p => p.slice(1).map((x, i) => x * (i + 1));
const eq = (a, b) => { const t = x => { const y = x.length ? x.slice() : [0]; while (y.length > 1 && y[y.length - 1] === 0) y.pop(); return y.join(); }; return t(a) === t(b); }; // vazio = polinômio zero
const mulp = (a, b) => { const r = Array(a.length + b.length - 1).fill(0); a.forEach((x, i) => b.forEach((y, j) => r[i + j] += x * y)); return r; };
// --- Sturm exato com racionais BigInt (polinômio = lista de [num,den] do grau 0 ao topo)
const g = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };
const fr = (n, d = 1n) => { if (d < 0n) { n = -n; d = -d; } const k = g(n, d) || 1n; return [n / k, d / k]; };
const fsub = (x, y) => fr(x[0] * y[1] - y[0] * x[1], x[1] * y[1]), fmul = (x, y) => fr(x[0] * y[0], x[1] * y[1]), fdiv = (x, y) => fr(x[0] * y[1], x[1] * y[0]);
const limpa = p => { const q = p.slice(); while (q.length && q[q.length - 1][0] === 0n) q.pop(); return q; };
function resto(a, b) { a = limpa(a); b = limpa(b); while (a.length >= b.length && a.length) { const c = fdiv(a[a.length - 1], b[b.length - 1]), s = a.length - b.length;
    for (let i = 0; i < b.length; i++) a[i + s] = fsub(a[i + s], fmul(c, b[i])); a = limpa(a); } return a; }
function quoc(a, b) { a = limpa(a); b = limpa(b); const q = Array(Math.max(a.length - b.length + 1, 1)).fill(null).map(() => [0n, 1n]);
  while (a.length >= b.length && a.length) { const c = fdiv(a[a.length - 1], b[b.length - 1]), s = a.length - b.length; q[s] = c;
    for (let i = 0; i < b.length; i++) a[i + s] = fsub(a[i + s], fmul(c, b[i])); a = limpa(a); } return limpa(q); }
const derivR = p => p.slice(1).map((x, i) => fmul(x, [BigInt(i + 1), 1n]));
const mdc = (a, b) => { a = limpa(a); b = limpa(b); while (b.length) [a, b] = [b, resto(a, b)]; return a; };
const sinalEm = (p, inf) => { const top = p[p.length - 1][0] > 0n ? 1 : -1; return inf > 0 ? top : top * ((p.length - 1) % 2 ? -1 : 1); };
function soRaizesReais(pInt) { let p = limpa(pInt.map(x => [BigInt(x), 1n])); if (p.length <= 2) return true;
  const sq = quoc(p, mdc(p, derivR(p))); const grau = sq.length - 1; if (grau <= 1) return true;
  const seq = [sq, derivR(sq)]; while (true) { const r = resto(seq[seq.length - 2], seq[seq.length - 1]); if (!r.length) break; seq.push(r.map(x => [-x[0], x[1]])); }
  const var_ = inf => { let v = 0, ant = 0; for (const q of seq) { const s = sinalEm(q, inf); if (ant && s !== ant) v++; ant = s; } return v; };
  return var_(-1) - var_(1) === grau; }
// --- raízes numéricas (Durand–Kerner) para R2
function raizes(p) { const d = p.length - 1; if (d < 1) return []; const a = p.map(x => x / p[d]);
  let z = Array.from({ length: d }, (_, k) => [0.4 * Math.cos(2 * Math.PI * k / d + 0.3) * 2, 0.9 * Math.sin(2 * Math.PI * k / d + 0.3) * 2]);
  const ev = ([x, y]) => { let re = a[d], im = 0; for (let k = d - 1; k >= 0; k--) { [re, im] = [re * x - im * y + a[k], re * y + im * x]; } return [re, im]; };
  for (let it = 0; it < 3000; it++) { let mov = 0; z = z.map((zi, i) => { let [nr, ni] = ev(zi), dr = 1, di = 0;
      z.forEach((zj, j) => { if (j !== i) { const xr = zi[0] - zj[0], xi = zi[1] - zj[1]; [dr, di] = [dr * xr - di * xi, dr * xi + di * xr]; } });
      const den = dr * dr + di * di || 1e-300, qr = (nr * dr + ni * di) / den, qi = (ni * dr - nr * di) / den; mov = Math.max(mov, Math.hypot(qr, qi)); return [zi[0] - qr, zi[1] - qi]; });
    if (mov < 1e-14) break; }
  return z; }
const res = { D6: [0, 0], D1: [0, 0], D2: [0, 0], D3: [0, 0], D4: [0, 0], D5fator: 0, D5acidental: 0, R1: [0, 0], R1semGarraReal: 0, comGarra: 0, comGarraReal: 0, R2: [0, 0], R2duvida: 0 };
const exemplos = {};
for (let n = 1; n <= NMAX; n++) {
  const todosP = new Map(); // polinômio -> existe (para D5), por número de vértices
  const porN = [];
  for (const m of lerClasses(n)) {
    const adj = adjDe(n, m), t = fita(n, adj), todos = (1 << n) - 1, P = polySub(t, todos);
    // D1
    let nc = 0; for (let S = 0; S <= todos; S++) nc += t[S]; let ar = 0; for (let v = 0; v < n; v++) ar += pc(adj[v]); ar /= 2;
    let omega = 0; for (let S = 0; S <= todos; S++) if (t[S]) omega = Math.max(omega, pc(S));
    res.D1[0]++; if (P.reduce((s, x) => s + x, 0) !== nc || P.length - 1 !== omega || (P[1] || 0) !== n || (P[2] || 0) !== ar) res.D1[1]++;
    // D2
    let soma = [0]; for (let v = 0; v < n; v++) soma = add(soma, polySub(t, adj[v]));
    res.D2[0]++; if (!eq(deriv(P), soma)) res.D2[1]++;
    // D3
    let soma2 = [0]; for (let v = 1; v < n; v++) for (let u = 0; u < v; u++) if (adj[u] >> v & 1) soma2 = add(soma2, polySub(t, adj[u] & adj[v]).map(x => 2 * x));
    res.D3[0]++; if (!eq(deriv(deriv(P)), soma2)) res.D3[1]++;
    // D6: k-ésima derivada / k! = soma sobre k-cliques T de P(N(T))
    for (let k = 1; k <= 4; k++) { let dk = P.slice(); for (let j = 0; j < k; j++) dk = deriv(dk); let fat = 1; for (let j = 2; j <= k; j++) fat *= j; dk = dk.map(x => x / fat);
      let sk = [0]; for (let T = 0; T <= todos; T++) if (t[T] && pc(T) === k) { let comum = todos; for (let x = T; x; x &= x - 1) comum &= adj[31 - Math.clz32(x & -x)]; sk = add(sk, polySub(t, comum)); }
      res.D6[0]++; if (!eq(dk, sk)) res.D6[1]++; }
    // D4: χ do complexo de cliques = soma_{k>=1} (−1)^(k−1) c_k ; P(−1) = soma_k (−1)^k c_k = 1 − χ
    let chi = 0; P.forEach((c, k) => { if (k >= 1) chi += (k % 2 ? 1 : -1) * c; }); const Pm1 = P.reduce((s, c, k) => s + (k % 2 ? -c : c), 0);
    res.D4[0]++; if (Pm1 !== 1 - chi) res.D4[1]++;
    // complemento e garra
    const comp = adj.map((a, i) => todos & ~a & ~(1 << i));
    let garra = false; for (let c = 0; c < n && !garra; c++) { const N = comp[c]; for (let a = 0; a < n && !garra; a++) if (N >> a & 1) for (let b = a + 1; b < n && !garra; b++) if (N >> b & 1 && !(comp[a] >> b & 1)) for (let d = b + 1; d < n; d++) if (N >> d & 1 && !(comp[a] >> d & 1) && !(comp[b] >> d & 1)) { garra = true; break; } }
    let compConexo = true; { let vis = 1, fila = [0]; while (fila.length) { const v = fila.pop(); let x = comp[v] & ~vis; while (x) { const w = 31 - Math.clz32(x & -x); x &= x - 1; vis |= 1 << w; fila.push(w); } } compConexo = vis === todos; }
    porN.push({ P, compConexo, adj });
    if (n <= Math.min(NMAX, 8)) {
      const real = soRaizesReais(P);
      if (!garra) { res.R1[0]++; if (!real) { res.R1[1]++; if (!exemplos.R1) exemplos.R1 = `n=${n} P=${P}`; } else res.R1semGarraReal++; }
      else { res.comGarra++; if (real) res.comGarraReal++; }
      // R2: raiz de menor módulo real negativa e única
      if (P.length > 2 && real) { res.R2[0]++; res.R2exato = (res.R2exato || 0) + 1; } // coeficientes positivos e só raízes reais: todas negativas, a menor em módulo é a maior raiz, real e um ponto só (prova exata, sem conta numérica)
      else if (P.length > 2) { const z = raizes(P); z.sort((a, b) => Math.hypot(...a) - Math.hypot(...b)); const r0 = z[0];
        // a raiz de menor módulo pode ser múltipla (ex.: (1+x)^3): Durand–Kerner espalha uma raiz de multiplicidade k
        // a distância ~ eps^(1/k). Agrupa as raízes a menos de 1e-3 da menor; o grupo tem de ser real e negativo (média),
        // e a próxima raiz fora do grupo tem módulo estritamente maior.
        res.R2[0]++; const grupo = z.filter(w => Math.hypot(w[0] - r0[0], w[1] - r0[1]) < 1e-3), fora = z.filter(w => !grupo.includes(w));
        const mr = grupo.reduce((s, w) => s + w[0], 0) / grupo.length, mi = grupo.reduce((s, w) => s + w[1], 0) / grupo.length;
        if (grupo.length > 1) res.R2duvida++;
        if (!(Math.abs(mi) < 1e-6 && mr < 0 && (!fora.length || Math.hypot(...fora[0]) > Math.abs(mr) + 1e-6))) { res.R2[1]++; if (!exemplos.R2) exemplos.R2 = `n=${n} P=${P} raiz=${r0}`; } }
    }
  }
  todosP.set(n, porN);
  // D5: P(G) = P(A)·P(B) com A, B grafos de n1 + n2 = n vértices (n1, n2 ≥ 1) — busca entre os P de ordens menores
  if (n >= 2 && n <= Math.min(NMAX, 8)) {
    if (!global.Pporn) global.Pporn = {}; global.Pporn[n] = new Set(porN.map(x => x.P.join()));
    for (const { P, compConexo } of porN) { let fatora = false;
      for (let n1 = 1; n1 <= n - 1 && !fatora; n1++) { const A = global.Pporn[n1] || (n1 === 1 ? new Set(['1,1']) : null), B = global.Pporn[n - n1] || (n - n1 === 1 ? new Set(['1,1']) : null); if (!A || !B) continue;
        for (const a of A) { for (const b of B) if (mulp(a.split(',').map(Number), b.split(',').map(Number)).join() === P.join()) { fatora = true; break; } if (fatora) break; } }
      if (fatora) { res.D5fator++; if (compConexo) { res.D5acidental++; if (!exemplos.D5) exemplos.D5 = `n=${n} P=${P}`; } } }
  }
  if (n === 1) { global.Pporn = { 1: new Set(['1,1']) }; }
}
console.log(`D1 P(1)=cliques, grau=ω, x¹=n, x²=arestas: classes=${res.D1[0]} falhas=${res.D1[1]}`);
console.log(`D2 P' = soma_v P(N(v)):               classes=${res.D2[0]} falhas=${res.D2[1]}`);
console.log(`D3 P'' = 2·soma_aresta P(N(u)∩N(v)):  classes=${res.D3[0]} falhas=${res.D3[1]}`);
console.log(`D6 P^(k)/k! = soma_{k-cliques T} P(N(T)), k=1..4: testes=${res.D6[0]} falhas=${res.D6[1]}`);
console.log(`D4 P(−1) = 1 − χ(complexo de cliques): classes=${res.D4[0]} falhas=${res.D4[1]}`);
console.log(`D5 n<=${Math.min(NMAX, 8)}: P(G) é produto de dois P menores em ${res.D5fator} classes; dessas, ${res.D5acidental} com complemento CONEXO (fatoração sem razão no grafo)` + (exemplos.D5 ? `  ex.: ${exemplos.D5}` : ''));
console.log(`R1 n<=${Math.min(NMAX, 8)}: complemento sem garra: ${res.R1[0]} classes, raízes não reais=${res.R1[1]}` + (exemplos.R1 ? ` ex.: ${exemplos.R1}` : ''));
console.log(`   complemento COM garra: ${res.comGarra} classes, das quais ${res.comGarraReal} ainda têm só raízes reais`);
console.log(`R2 n<=${Math.min(NMAX, 8)}: raiz de menor módulo real, negativa e única: classes=${res.R2[0]} falhas=${res.R2[1]} resolvidas exatamente por Sturm (só raízes reais)=${res.R2exato || 0}, numéricas com raiz mínima múltipla=${res.R2duvida}` + (exemplos.R2 ? ` ex.: ${exemplos.R2}` : ''));
