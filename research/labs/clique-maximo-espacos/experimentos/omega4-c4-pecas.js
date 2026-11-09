// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.omega4-c4-pecas
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Pedido do Guilherme (2026-11-09, "provar o cúbico da C4"; consolidado §6m; OP-972).
// Para todo grafo com ω = 4 e C4 (m² ≥ 4nt e t² ≥ 4mq), até NMAX, confere cada peça da prova do §6m:
//   L0  4q < nt (fato de grafo usado no Lema A);
//   A   P(x0) < 0 em x0 = −t/(2q) e P(x1) > 0 em x1 = −m/(2t), com x0 < x1 (exato, inteiros);
//   B   se 4m ≤ n²: P(−n/(2m)) < 0 (exato: 16m⁴·P = 16m⁴ − 4n²m³ − 2tn³m + qn⁴);
//   V   se 4m > n²: conta quantos têm a = m/n² > 8/27 (Lema C diz: zero);
//   W   na janela n²/4 < m ≤ 8n²/27: testa o ponto y = −1/(x n), x = (1 + √(1 − 3m/n²))/3 (Razborov), e o mínimo de
//       P em (x1, 0) por grade fina.
// Uso: node omega4-c4-pecas.js <pasta das classes c<n>.bin> <NMAX>
'use strict';
const fs = require('fs');
const [dir, nmaxS] = process.argv.slice(2); const NMAX = +nmaxS;
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const ler = n => { const b = fs.readFileSync(dir + '/c' + n + '.bin'), o = []; for (let i = 0; i < b.length; i += 8) o.push(b.readBigUInt64LE(i)); return o; };
const adjDe = (n, mask) => { const a = Array(n).fill(0); for (let b = 1; b < n; b++) for (let x = 0; x < b; x++) if ((mask >> BigInt(b * (b - 1) / 2 + x)) & 1n) { a[x] |= 1 << b; a[b] |= 1 << x; } return a; };
const P = (c, y) => 1 + c[0] * y + c[1] * y * y + c[2] * y ** 3 + c[3] * y ** 4;
for (let n = 4; n <= NMAX; n++) {
  const s = { C4: 0, L0falha: 0, Afalha: 0, B: 0, Bfalha: 0, acima827: 0, W: 0, Wponto: 0, Wmin: 0, folgaMin: Infinity, ex: '' };
  for (const mask of ler(n)) { const a = adjDe(n, mask); let m = 0, t = 0, q = 0, k5 = false;
    for (let u = 0; u < n; u++) m += pc(a[u]); m /= 2;
    for (let u = 0; u < n && !k5; u++) for (let x = a[u] & ~((2 << u) - 1); x && !k5; x &= x - 1) { const v = 31 - Math.clz32(x & -x);
      for (let y = a[u] & a[v] & ~((2 << v) - 1); y && !k5; y &= y - 1) { const w = 31 - Math.clz32(y & -y); t++;
        for (let z = a[u] & a[v] & a[w] & ~((2 << w) - 1); z; z &= z - 1) { const r = 31 - Math.clz32(z & -z); q++; if (a[u] & a[v] & a[w] & a[r]) { k5 = true; break; } } } }
    if (k5 || q === 0 || !(m * m >= 4 * n * t && t * t >= 4 * m * q)) continue;
    s.C4++; const N = BigInt(n), M = BigInt(m), T = BigInt(t), Q = BigInt(q);
    if (!(4n * Q < N * T)) s.L0falha++;
    // A: 16q⁴·P(−t/2q) = 16q⁴ − 8nt q³ + 4m t² q² − 2t⁴ q + t⁴ q ... feito direto com frações: P(−t/2q)·(2q)⁴ e P(−m/2t)·(2t)⁴
    const PA = 16n * Q ** 4n - 8n * N * T * Q ** 3n + 4n * M * T ** 2n * Q ** 2n - 2n * T ** 4n * Q + T ** 4n * Q; // (2q)⁴·P(x0)
    const PB = 16n * T ** 4n - 8n * N * M * T ** 3n + 4n * M ** 3n * T ** 2n - 2n * M ** 3n * T ** 2n + Q * M ** 4n; // (2t)⁴·P(x1)
    if (!(PA < 0n && PB > 0n && M * Q < T * T)) s.Afalha++;
    if (4 * m <= n * n) { s.B++; const v = 16n * M ** 4n - 4n * N * N * M ** 3n - 2n * T * N ** 3n * M + Q * N ** 4n; if (!(v < 0n)) s.Bfalha++; continue; }
    if (27 * m > 8 * n * n) { s.acima827++; continue; }
    s.W++; const c = [n, m, t, q], xr = (1 + Math.sqrt(1 - 3 * m / (n * n))) / 3, yd = -1 / (xr * n), x1 = -m / (2 * t);
    if (yd > x1 && P(c, yd) <= 0) s.Wponto++;
    let mn = Infinity; for (let i = 1; i < 20000; i++) mn = Math.min(mn, P(c, x1 * i / 20000)); if (mn <= 0) s.Wmin++;
    if (-mn < s.folgaMin) { s.folgaMin = -mn; s.ex = `(n,m,t,q)=(${n},${m},${t},${q}) P(y_R)=${P(c, yd).toExponential(3)}`; } }
  console.log(`n=${n}: grafos com ω=4 e C4 ${s.C4}; L0 falha ${s.L0falha}; Lema A falha ${s.Afalha}; caso 4m≤n²: ${s.B} (Lema B falha ${s.Bfalha}); a>8/27: ${s.acima827}; janela: ${s.W} (ponto de Razborov dá P≤0 em ${s.Wponto}; mínimo em grade ≤0 em ${s.Wmin}); menor folga −min P: ${s.W ? s.folgaMin.toExponential(3) + ' ' + s.ex : '-'}`); }
