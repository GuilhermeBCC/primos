// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.contador-aglomerados
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-01
// atualizado_em: 2026-12-01
// Pedido do Guilherme (2026-11-30, "Sim, escreva"): o contador de a_k (k-cliques) pela expansão em aglomerados de
// log C(G,x) (aglomerados-log-2026-11-30), medido contra a peneira por não-aresta (bitset de C(n,k) IDs, combToIndex)
// e contra a listagem direta de cliques.
// Aglomerados: c_k = k·b_k = Σ_{S conexo em H, |S| ≤ K} β_k(H[S]); β depende só do grafo rotulado H[S] (vértices de S
// em ordem), então é guardado num memo por (|S|, máscara de arestas). Depois a_k sai de k·a_k = Σ_{j=1..k} c_j·a_{k−j}.
// Uso: node contador-aglomerados.js
const pop = x => { let c = 0; while (x) { c += x & 1; x >>>= 1; } return c; };
const agora = () => Number(process.hrtime.bigint()) / 1e6;

// ---------- β de um grafo rotulado pequeno h (s vértices, máscara de arestas sobre os pares i<j) ----------
function betaDe(s, mask, K) {
  const adj = new Array(s).fill(0); let b = 0;
  for (let i = 0; i < s; i++) for (let j = i + 1; j < s; j++) { if (mask >> b & 1) { adj[i] |= 1 << j; adj[j] |= 1 << i; } b++; }
  const N = 1 << s, ind = new Uint8Array(N); ind[0] = 1;
  for (let T = 1; T < N; T++) { const low = T & -T, l = 31 - Math.clz32(low), R = T ^ low; ind[T] = ind[R] && !(adj[l] & R) ? 1 : 0; }
  const beta = new Array(K + 1).fill(0);
  for (let T = 0; T < N; T++) {
    const a = new Array(K + 1).fill(0); for (let U = T; ; U = (U - 1) & T) { if (ind[U] && pop(U) <= K) a[pop(U)]++; if (!U) break; }
    const c = new Array(K + 1).fill(0);
    for (let k = 1; k <= K; k++) { let x = k * a[k]; for (let j = 1; j < k; j++) x -= c[j] * a[k - j]; c[k] = x; }
    const sg = (s - pop(T)) % 2 ? -1 : 1; for (let k = 1; k <= K; k++) beta[k] += sg * c[k];
  }
  return beta;
}

function contarAglomerados(n, H, K) { // H: matriz de adjacência (Uint8Array n·n) e listas
  if (K > 8) throw new Error('mascara de arestas em 32 bits: K <= 8');
  const viz = Array.from({ length: n }, (_, u) => { const l = []; for (let v = 0; v < n; v++) if (H[u * n + v]) l.push(v); return l; });
  const memo = new Map(), c = new Array(K + 1).fill(0); let conjuntos = 0;
  const sub = [];
  const somar = () => {
    conjuntos++;
    const S = sub.slice().sort((x, y) => x - y), s = S.length; let mask = 0, b = 0;
    for (let i = 0; i < s; i++) for (let j = i + 1; j < s; j++) { if (H[S[i] * n + S[j]]) mask |= 1 << b; b++; }
    // chave até 2026-12-01 era s·65536 + mask, que colide para s ≥ 7 (máscara ≥ 2^16); K ≤ 6 não era afetado
    const key = mask * 16 + s; let beta = memo.get(key); if (!beta) { beta = betaDe(s, mask, K); memo.set(key, beta); }
    for (let k = 1; k <= K; k++) c[k] += beta[k];
  };
  const noSub = new Uint8Array(n), vizSub = new Int32Array(n);   // vizSub[x] = quantos de sub são vizinhos de x
  for (let v = 0; v < n; v++) {
    sub.push(v); noSub[v] = 1; for (const x of viz[v]) vizSub[x]++;
    (function ext(lista) {
      somar(); if (sub.length === K) return;
      const L = lista.slice();
      while (L.length) {
        const w = L.pop(), novo = L.slice();
        for (const x of viz[w]) if (x > v && !noSub[x] && vizSub[x] === 0) novo.push(x);   // vizinhança exclusiva (ESU)
        sub.push(w); noSub[w] = 1; for (const x of viz[w]) vizSub[x]++;
        ext(novo);
        sub.pop(); noSub[w] = 0; for (const x of viz[w]) vizSub[x]--;
      }
    })(viz[v].filter(x => x > v));
    sub.pop(); noSub[v] = 0; for (const x of viz[v]) vizSub[x]--;
  }
  const a = [1n]; for (let k = 1; k <= K; k++) { let s = 0n; for (let j = 1; j <= k; j++) s += BigInt(c[j]) * a[k - j]; a.push(s / BigInt(k)); }
  return { a, conjuntos, tipos: memo.size };
}

function contarListagem(n, H, K) { // cliques de G (G = complemento de H) por tamanho, até K
  const a = new Array(K + 1).fill(0); a[0] = 1;
  const vizG = Array.from({ length: n }, (_, u) => { const l = []; for (let v = u + 1; v < n; v++) if (!H[u * n + v]) l.push(v); return l; });
  (function rec(cand, d) {
    for (let i = 0; i < cand.length; i++) { const v = cand[i]; a[d + 1]++; if (d + 1 < K) { const nc = []; for (let j = i + 1; j < cand.length; j++) if (!H[v * n + cand[j]]) nc.push(cand[j]); rec(nc, d + 1); } }
  })([...Array(n).keys()], 0);
  return a;
}

function contarPeneira(n, H, k) { // bitset de C(n,k); cada não-aresta de G (aresta de H) apaga os k-conjuntos que a contêm
  const B = Array.from({ length: n + 1 }, () => new Array(k + 1).fill(0));
  for (let i = 0; i <= n; i++) { B[i][0] = 1; for (let j = 1; j <= Math.min(i, k); j++) B[i][j] = B[i - 1][j - 1] + (j <= i - 1 ? B[i - 1][j] : 0); }
  const N = B[n][k], vivo = new Uint8Array(Math.ceil(N / 8)).fill(255);
  const comb = new Array(k), resto = new Array(k - 2), outros = new Array(n - 2);
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) {
    if (!H[u * n + v]) continue;
    let t = 0; for (let w = 0; w < n; w++) if (w !== u && w !== v) outros[t++] = w;
    const idx = [...Array(k - 2).keys()];
    while (true) {
      for (let i = 0; i < k - 2; i++) resto[i] = outros[idx[i]];
      let i = 0, j = 0, p = 0; const uv = [u, v];          // junta resto (ordenado) com [u, v]
      while (i < k - 2 || j < 2) comb[p++] = (j >= 2 || (i < k - 2 && resto[i] < uv[j])) ? resto[i++] : uv[j++];
      let id = 0; for (let q = 0; q < k; q++) id += B[comb[q]][q + 1];   // combToIndex (colex)
      vivo[id >> 3] &= ~(1 << (id & 7));
      let q = k - 3; while (q >= 0 && idx[q] === n - 2 - (k - 2) + q) q--;
      if (q < 0) break; idx[q]++; for (let r = q + 1; r < k - 2; r++) idx[r] = idx[r - 1] + 1;
    }
  }
  let vivos = 0; for (let id = 0; id < N; id++) if (vivo[id >> 3] >> (id & 7) & 1) vivos++;
  return { vivos, N };
}

module.exports = { contarAglomerados, contarListagem, contarPeneira };
if (require.main === module) {
let seed = 2026; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const CASOS = [[40, 0.7, 5], [40, 0.9, 6], [80, 0.9, 5], [80, 0.95, 6], [160, 0.95, 5], [320, 0.98, 5]];
for (const [n, p, K] of CASOS) {
  const H = new Uint8Array(n * n); let mH = 0;
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (!(rnd() < p)) { H[u * n + v] = H[v * n + u] = 1; mH++; }
  let t = agora(); const ag = contarAglomerados(n, H, K); const tAg = agora() - t;
  let linha = `G(${n},${p}) nao-arestas=${mH} K=${K}\n  aglomerados: ${tAg.toFixed(0)} ms, ${ag.conjuntos} conjuntos conexos, ${ag.tipos} tipos no memo; a_k = ${ag.a.slice(1).join(' ')}`;
  if (n <= 80) {
    t = agora(); const li = contarListagem(n, H, K); const tLi = agora() - t;
    const igual = li.slice(1).every((x, i) => BigInt(x) === ag.a[i + 1]);
    linha += `\n  listagem:    ${tLi.toFixed(0)} ms; igual aos aglomerados: ${igual ? 'sim' : 'NAO'}`;
  } else { // conferência parcial: listagem só até k = 4
    t = agora(); const li = contarListagem(n, H, 4); const tLi = agora() - t;
    const igual = li.slice(1).every((x, i) => BigInt(x) === ag.a[i + 1]);
    linha += `\n  listagem ate k=4 (n > 80): ${tLi.toFixed(0)} ms; a_1..a_4 iguais aos aglomerados: ${igual ? 'sim' : 'NAO'}; a_${K} nao conferido`;
  }
  if (n <= 80) {
    t = agora(); const pe = contarPeneira(n, H, K); const tPe = agora() - t;
    linha += `\n  peneira k=${K}: ${tPe.toFixed(0)} ms, ${pe.N} IDs; vivos = a_K: ${BigInt(pe.vivos) === ag.a[K] ? 'sim' : 'NAO'} (${pe.vivos})`;
  } else linha += `\n  peneira:     pulada (n > 80: bitset de C(n,K) bits)`;
  console.log(linha);
}
}
