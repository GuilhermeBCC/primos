// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.reescritas-quadrados
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-01
// atualizado_em: 2026-12-01
// Pedido do Guilherme (2026-12-01): medir a afirmação "a aritmética dos quadrados reescreve problemas de grafo já
// conhecidos". Modelo 1, um primo por aresta. Lado ARITMÉTICO: para todo subconjunto S, o produto ∏S de verdade
// (BigInt); conta primos com expoente par >= 2 (quadrados) e com expoente ímpar (o que falta para ser quadrado).
// Lado GRAFO: algoritmos independentes. Compara resultado e tempo:
//  R1 ∏S quadrado perfeito (raiz inteira)            vs  uniões de componentes (busca em largura)
//  R2 min sobre S próprio do nº de primos ímpares     vs  corte mínimo global (Stoer–Wagner, polinomial)
//  R3 máx de quadrados com |S| = k, para todo k        vs  subgrafo mais denso de k vértices (força bruta em bitset)
//  R4 maior k com C(k,2) quadrados                     vs  número de clique ω (Bron–Kerbosch com pivô)
// Tempos: uma rodada de relógio, só como pista.
// Uso: node reescritas-quadrados.js [semente=1]
let seed = +(process.argv[2] || 1);
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const PR = []; for (let x = 2n; PR.length < 200; x++) if (PR.every(p => x % p)) PR.push(x);
function isqrt(n) { if (n < 2n) return n; let x = 1n << BigInt((n.toString(2).length >> 1) + 1); for (;;) { const y = (x + n / x) >> 1n; if (y >= x) return x; x = y; } }
const pc = x => { let c = 0; while (x) { x &= x - 1; c++; } return c; };
const agora = () => Number(process.hrtime.bigint()) / 1e6;

function ladoAritmetico(n, A) {
  const E = []; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (A[u][v]) E.push([u, v]);
  const V = Array(n).fill(1n); E.forEach(([u, v], i) => { V[u] *= PR[i]; V[v] *= PR[i]; });
  const primos = PR.slice(0, E.length), quadrados = primos.map(p => p * p);
  const prod = new Array(1 << n); prod[0] = 1n;
  const qtdQuad = new Int32Array(1 << n), qtdImpar = new Int32Array(1 << n), ehQuad = new Uint8Array(1 << n);
  for (let m = 1; m < 1 << n; m++) {
    const v = 31 - Math.clz32(m & -m); prod[m] = prod[m & (m - 1)] * V[v];
    const P = prod[m]; let q = 0, o = 0;
    for (let i = 0; i < primos.length; i++) if (P % primos[i] === 0n) { if (P % quadrados[i] === 0n) q++; else o++; }
    qtdQuad[m] = q; qtdImpar[m] = o; const r = isqrt(P); ehQuad[m] = +(r * r === P);
  }
  const cheio = (1 << n) - 1;
  let minImpar = Infinity; for (let m = 1; m < cheio; m++) if (qtdImpar[m] < minImpar) minImpar = qtdImpar[m];
  const maxQuad = Array(n + 1).fill(0); for (let m = 1; m <= cheio; m++) { const k = pc(m); if (qtdQuad[m] > maxQuad[k]) maxQuad[k] = qtdQuad[m]; }
  let omega = 1; for (let k = 2; k <= n; k++) if (maxQuad[k] === k * (k - 1) / 2) omega = k;
  const quads = []; for (let m = 1; m <= cheio; m++) if (ehQuad[m]) quads.push(m);
  return { quads, minImpar, maxQuad, omega };
}

function componentes(n, A) { const c = Array(n).fill(-1); let k = 0; for (let s = 0; s < n; s++) if (c[s] < 0) { const pil = [s]; c[s] = k; while (pil.length) { const u = pil.pop(); for (let v = 0; v < n; v++) if (A[u][v] && c[v] < 0) { c[v] = k; pil.push(v); } } k++; } return { c, k }; }
function stoerWagner(n, A) {
  let w = A.map(r => Array.from(r)), best = Infinity;
  for (let fase = n; fase > 1; fase--) {
    const a = Array(fase).fill(0), usado = Array(fase).fill(false); let ant = -1;
    for (let i = 0; i < fase; i++) {
      let sel = -1; for (let j = 0; j < fase; j++) if (!usado[j] && (sel < 0 || a[j] > a[sel])) sel = j;
      if (i === fase - 1) {
        best = Math.min(best, a[sel]);
        for (let j = 0; j < fase; j++) { w[ant][j] += w[sel][j]; w[j][ant] = w[ant][j]; } w[ant][ant] = 0;
        w.splice(sel, 1); w.forEach(r => r.splice(sel, 1));
      } else { usado[sel] = true; for (let j = 0; j < fase; j++) a[j] += w[sel][j]; ant = sel; }
    }
  }
  return best;
}
function maisDenso(n, A) {   // força bruta em bitset: arestas induzidas de todo S, máximo por tamanho
  const adj = Array.from({ length: n }, (_, u) => A[u].reduce((b, x, v) => x ? b | 1 << v : b, 0));
  const e = new Int32Array(1 << n), mx = Array(n + 1).fill(0);
  for (let m = 1; m < 1 << n; m++) { const v = 31 - Math.clz32(m & -m), r = m & (m - 1); e[m] = e[r] + pc(adj[v] & r); const k = pc(m); if (e[m] > mx[k]) mx[k] = e[m]; }
  return mx;
}
function omegaBK(n, A) {
  const adj = Array.from({ length: n }, (_, u) => A[u].reduce((b, x, v) => x ? b | 1 << v : b, 0)); let best = 0;
  const bk = (R, P, X) => { if (!P && !X) { best = Math.max(best, R); return; } if (R + pc(P) <= best) return;
    let piv = -1, mp = -1; for (let u = 0; u < n; u++) if ((P | X) >> u & 1) { const c = pc(P & adj[u]); if (c > mp) { mp = c; piv = u; } }
    let cand = P & ~adj[piv]; while (cand) { const b = cand & -cand, v = 31 - Math.clz32(b); cand ^= b; bk(R + 1, P & adj[v], X & adj[v]); P &= ~b; X |= b; } };
  bk(0, (1 << n) - 1, 0); return best;
}

console.log('n   p    arestas | R1 quadrados=uniões  | R2 corte ar/grafo | R3 denso todos k | R4 ω ar/grafo | ms aritmético | ms grafo (bfs / sw / denso / bk)');
let ok = 0, tot = 0;
for (const n of [10, 12, 14, 16]) for (const p of [0.2, 0.5, 0.8]) {
  const A = Array.from({ length: n }, () => new Uint8Array(n));
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) A[i][j] = A[j][i] = 1;
  const arestas = A.reduce((s, r) => s + r.reduce((a, b) => a + b, 0), 0) / 2;
  let t0 = agora(); const ar = ladoAritmetico(n, A); const tAr = agora() - t0;
  t0 = agora(); const { c, k } = componentes(n, A); const tBfs = agora() - t0;
  t0 = agora(); const sw = stoerWagner(n, A); const tSw = agora() - t0;
  t0 = agora(); const dens = maisDenso(n, A); const tDen = agora() - t0;
  t0 = agora(); const om = omegaBK(n, A); const tBk = agora() - t0;
  const unioes = ar.quads.length === 2 ** k - 1 && ar.quads.every(m => [...new Set([...Array(n).keys()].filter(x => m >> x & 1).map(x => c[x]))].every(q => c.every((cv, x) => cv !== q || m >> x & 1)));
  const r2 = ar.minImpar === sw, r3 = dens.every((x, i) => x === ar.maxQuad[i]), r4 = ar.omega === om;
  tot++; if (unioes && r2 && r3 && r4) ok++;
  console.log(`${String(n).padEnd(3)} ${p.toFixed(1)}  ${String(arestas).padEnd(7)} | ${String(unioes).padEnd(5)} (${ar.quads.length} quadrados, c=${k}) | ${String(ar.minImpar).padStart(3)} / ${String(sw).padEnd(3)} ${String(r2).padEnd(5)} | ${String(r3).padEnd(16)} | ${ar.omega} / ${om} ${String(r4).padEnd(5)} | ${tAr.toFixed(1).padStart(12)} | ${tBfs.toFixed(3)} / ${tSw.toFixed(3)} / ${tDen.toFixed(1)} / ${tBk.toFixed(3)}`);
}
console.log(`\nresumo: ${ok}/${tot} grafos com R1, R2, R3 e R4 iguais nos dois lados`);
