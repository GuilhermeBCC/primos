// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.conferir-a5-bitset
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-01
// atualizado_em: 2026-12-01
// Pedido do Guilherme (2026-12-01): conferir o a_5 de G(160,0.95) e G(320,0.98) dados por contador-aglomerados.js.
// Método independente: listagem com bitsets. Visita cada clique de tamanho ≤ K−1 uma vez (vizinhos de índice maior)
// e, no último nível, soma popcount(candidatos ∩ vizinhança) em vez de visitar os K-cliques.
// Regera os grafos com o mesmo gerador, a mesma semente (2026) e a mesma ordem de CASOS de contador-aglomerados.js.
// Uso: node conferir-a5-bitset.js
let seed = 2026; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const CASOS = [[40, 0.7, 5], [40, 0.9, 6], [80, 0.9, 5], [80, 0.95, 6], [160, 0.95, 5], [320, 0.98, 5]];
const pc = x => { x = x - ((x >>> 1) & 0x55555555); x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };

function contarBitset(n, H, K) {
  const W = Math.ceil(n / 32), nb = Array.from({ length: n }, () => new Uint32Array(W));
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (!H[u * n + v]) nb[u][v >> 5] |= 1 << (v & 31);
  const a = new Array(K + 1).fill(0n); a[0] = 1n; const cont = new Array(K + 1).fill(0);   // cont: Number por nível, somado em BigInt no fim
  let ultimo = 0n;
  const pilha = Array.from({ length: K }, () => new Uint32Array(W));
  const todos = pilha[0]; for (let v = 0; v < n; v++) todos[v >> 5] |= 1 << (v & 31);
  (function rec(d) {                          // pilha[d] = candidatos; cliques atuais têm d vértices
    const cand = pilha[d];
    for (let w = 0; w < W; w++) {
      let bits = cand[w];
      while (bits) {
        const low = bits & -bits, v = (w << 5) + (31 - Math.clz32(low)); bits ^= low;
        cont[d + 1]++;
        const nv = nb[v];
        if (d + 1 === K - 1) { let s = 0; for (let i = 0; i < W; i++) s += pc(cand[i] & nv[i]); cont[K] += s; if (cont[K] > 1e15) { ultimo += BigInt(cont[K]); cont[K] = 0; } }
        else { const prox = pilha[d + 1]; for (let i = 0; i < W; i++) prox[i] = cand[i] & nv[i]; rec(d + 1); }
      }
    }
  })(0);
  for (let k = 1; k <= K; k++) a[k] = BigInt(cont[k]) + (k === K ? ultimo : 0n);
  return a;
}

module.exports = { contarBitset };
if (require.main === module) {
const esperado = { 160: '160 12079 573660 19280683 489145335', 320: '320 50037 5097549 380637241 22221196852' };
for (const [n, p, K] of CASOS) {
  const H = new Uint8Array(n * n); let mH = 0;
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (!(rnd() < p)) { H[u * n + v] = H[v * n + u] = 1; mH++; }
  if (n < 160) continue;
  const t0 = Date.now(); const a = contarBitset(n, H, K); const ms = Date.now() - t0;
  const obtido = a.slice(1).join(' ');
  console.log(`G(${n},${p}) nao-arestas=${mH} K=${K}: listagem bitset ${ms} ms; a_k = ${obtido}; aglomerados: ${esperado[n]}; ${obtido === esperado[n] ? 'IGUAL' : 'DIFERENTE'}`);
}
}
