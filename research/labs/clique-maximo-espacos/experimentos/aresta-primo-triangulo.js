// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.aresta-primo-triangulo
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Pergunta do Guilherme (2026-11-02): dando um primo a cada aresta, dá para saber "instantaneamente" se existe
// um 3-clique com uma operação como o mod?
// Grafo -> N = produto dos primos das arestas presentes. Triângulo {a,b,c} -> t = p_ab * p_ac * p_bc.
// Regra exata: o triângulo existe  <=>  N mod t == 0.
// PARTE 1: existe um número M FIXO (só depende de n) tal que "N mod M" já decide se há triângulo?
//   Para cada M = 2, 3, ..., testa todos os grafos de n vértices: dois grafos com o mesmo resto e respostas
//   diferentes reprovam o M. Imprime o menor M que funciona e compara com o tamanho de N.
// PARTE 2: custo real. Com a regra exata, quantos mods e de que tamanho, contra o teste por bits
//   (vizinhanças como máscaras: há triângulo se alguma aresta uv tem vizinho comum).
const primos = (() => { const o = []; for (let x = 2; o.length < 2000; x++) if (o.every(p => x % p)) o.push(x); return o; })();
function parte1(n) {
  const pares = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pares.push([i, j]);
  const P = pares.map((_, k) => BigInt(primos[k])), total = 1 << pares.length;
  const Ns = [], tem = [];
  for (let m = 0; m < total; m++) {
    let N = 1n; pares.forEach((_, k) => { if (m >> k & 1) N *= P[k]; });
    const A = (i, j) => { const k = pares.findIndex(([a, b]) => (a === i && b === j) || (a === j && b === i)); return m >> k & 1; };
    let t = false; for (let a = 0; a < n && !t; a++) for (let b = a + 1; b < n && !t; b++) for (let c = b + 1; c < n; c++) if (A(a, b) && A(a, c) && A(b, c)) { t = true; break; }
    Ns.push(N); tem.push(t);
  }
  const maxN = Ns.reduce((a, b) => a > b ? a : b);
  let M = 2n;
  for (; M <= maxN + 1n; M++) {
    const visto = new Map(); let ok = true;
    for (let g = 0; g < total; g++) { const r = Ns[g] % M, v = visto.get(r); if (v === undefined) visto.set(r, tem[g]); else if (v !== tem[g]) { ok = false; break; } }
    if (ok) break;
  }
  const distintos = new Set(Ns.map(String)).size;
  console.log(`PARTE 1 | n=${n} | grafos=${total} | maior N=${maxN} | menor M que decide=${M} | M/grafos=${(Number(M) / total).toFixed(2)}`);
}
parte1(4); parte1(5);

// PARTE 2
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const r = rng(3);
console.log("PARTE 2 | n | p | bipartido(sem triangulo) | bits_de_N | mods_ate_achar(ou todos) | tempo_mod_ms | ands_por_bits | tempo_bits_ms | mesma_resposta");
for (const [n, p, bip] of [[30, 0.1, 0], [30, 0.3, 0], [60, 0.2, 0], [30, 0.5, 1], [60, 0.5, 1]]) {
  const pares = [], idx = Array.from({ length: n }, () => Array(n).fill(-1));
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { idx[i][j] = idx[j][i] = pares.length; pares.push([i, j]); }
  const adj = Array(n).fill(0n); let N = 1n;
  pares.forEach(([i, j], k) => { if ((!bip || (i < n / 2) !== (j < n / 2)) && r() < p) { N *= BigInt(primos[k]); adj[i] |= 1n << BigInt(j); adj[j] |= 1n << BigInt(i); } });
  let t0 = process.hrtime.bigint(), mods = 0, achouMod = false;
  for (let a = 0; a < n && !achouMod; a++) for (let b = a + 1; b < n && !achouMod; b++) for (let c = b + 1; c < n; c++) {
    mods++; const t = BigInt(primos[idx[a][b]]) * BigInt(primos[idx[a][c]]) * BigInt(primos[idx[b][c]]);
    if (N % t === 0n) { achouMod = true; break; }
  }
  const tMod = Number(process.hrtime.bigint() - t0) / 1e6;
  t0 = process.hrtime.bigint(); let ands = 0, achouBits = false;
  for (const [i, j] of pares) { if (!(adj[i] >> BigInt(j) & 1n)) continue; ands++; if (adj[i] & adj[j]) { achouBits = true; break; } }
  const tBits = Number(process.hrtime.bigint() - t0) / 1e6;
  console.log(`PARTE 2 | ${n} | ${p} | ${bip} | ${N.toString(2).length} | ${mods} | ${tMod.toFixed(1)} | ${ands} | ${tBits.toFixed(2)} | ${achouMod === achouBits}`);
}
