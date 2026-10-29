// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.experimento-id-clique
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
// Experimento (ideia do Guilherme): cada clique do grafo recebe um número único.
// Parte 1: quais regras de numeração são únicas? Enumera TODOS os cliques e conta colisões.
//   produto_primos: vértice x -> primo p_x; id = produto      (único pelo teorema fundamental da aritmética)
//   soma_pot2:      id = soma de 2^x                           (único: é a escrita binária)
//   soma_primos:    id = soma de p_x                           (pode colidir)
//   soma_indices:   id = soma de x                             (pode colidir)
// Parte 2: o número diz se um conjunto é clique? Com L_x = produto dos primos de N[x]:
//   S é clique  <=>  id(S) divide L_x para todo x em S. Confere contra força bruta em TODOS os subconjuntos.
// Parte 3: tamanho do número (bits) do maior id, produto de primos vs soma de 2^x.
const SEED = +(process.argv[2] || 1);
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const r = rng(SEED);
const primes = []; for (let k = 2; primes.length < 64; k++) if (primes.every(p => k % p)) primes.push(k);
const bits = x => { const o = []; for (let i = 0; i < 31; i++) if (x >> i & 1) o.push(i); return o; };
const bitlen = b => b.toString(2).length;

console.log("PARTE 1 e 3 | n | p | cliques(k>=1) | colisoes: produto_primos soma_pot2 soma_primos soma_indices | bits_max: produto_primos soma_pot2");
for (const [n, p] of [[10, 0.5], [16, 0.5], [20, 0.7], [24, 0.5]]) {
  const adj = Array(n).fill(0);
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) { adj[i] |= 1 << j; adj[j] |= 1 << i; }
  const cliques = [];
  (function rec(cand, cur) { while (cand) { const v = 31 - Math.clz32(cand & -cand); cand &= cand - 1; cur.push(v); cliques.push(cur.slice()); rec(cand & adj[v], cur); cur.pop(); } })((1 << n) - 1, []);
  const schemes = {
    produto_primos: c => c.reduce((a, x) => a * BigInt(primes[x]), 1n),
    soma_pot2: c => c.reduce((a, x) => a + (1n << BigInt(x)), 0n),
    soma_primos: c => c.reduce((a, x) => a + primes[x], 0),
    soma_indices: c => c.reduce((a, x) => a + x, 0),
  };
  const col = {}, maxBits = {};
  for (const [nome, f] of Object.entries(schemes)) {
    const seen = new Set(); let c = 0, mb = 0;
    for (const q of cliques) { const id = f(q); const k = String(id); if (seen.has(k)) c++; else seen.add(k); if (typeof id === "bigint") mb = Math.max(mb, bitlen(id)); }
    col[nome] = c; maxBits[nome] = mb;
  }
  console.log(`  | ${n} | ${p} | ${cliques.length} | ${col.produto_primos} ${col.soma_pot2} ${col.soma_primos} ${col.soma_indices} | ${maxBits.produto_primos} ${maxBits.soma_pot2}`);
}

console.log("PARTE 2 | n | p | subconjuntos testados | cliques | erros do teste por divisibilidade");
for (const [n, p] of [[8, 0.5], [12, 0.5], [14, 0.7]]) {
  const adj = Array(n).fill(0);
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) { adj[i] |= 1 << j; adj[j] |= 1 << i; }
  const L = Array.from({ length: n }, (_, x) => bits(adj[x] | 1 << x).reduce((a, y) => a * BigInt(primes[y]), 1n));
  let erros = 0, nCliques = 0;
  for (let m = 1; m < 1 << n; m++) {
    const S = bits(m);
    let bruto = true;
    for (const x of S) if ((adj[x] | 1 << x) & m ^ m) { bruto = false; break; }
    const id = S.reduce((a, x) => a * BigInt(primes[x]), 1n);
    const porDivisao = S.every(x => L[x] % id === 0n);
    if (bruto) nCliques++;
    if (bruto !== porDivisao) erros++;
  }
  console.log(`  | ${n} | ${p} | ${(1 << n) - 1} | ${nCliques} | ${erros}`);
}
