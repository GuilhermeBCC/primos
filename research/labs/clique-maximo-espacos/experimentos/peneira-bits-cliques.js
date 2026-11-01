// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.peneira-bits-cliques
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-01
// atualizado_em: 2026-11-01
// Peneira de cliques proposta pelo Guilherme (2026-11-01): "fazendo cada clique um bit, começa com todos ligados;
// a cada aresta mudar os cliques relacionados para 0, usando os índices; no final saberemos todos os cliques que sobraram".
// Um bit por subconjunto de vértices (2^n bits). Para cada aresta AUSENTE {u,v}, apaga os subconjuntos que contêm u e v
// (os 2^(n-2) "relacionados"). O que sobra ligado é exatamente o conjunto de cliques; o maior popcount é o clique máximo.
// Feito em palavras de 32 bits: os vértices 0..4 são a posição dentro da palavra, os outros são o número da palavra.
// Apagar = um AND com máscara fixa em cada palavra cujo número contém a parte alta de {u,v}.
// Confere contra força bruta (todos os 1024 grafos de 5 vértices, 300 grafos de 10) e compara o custo com a subida
// por candidatos (um passo por clique, mesma conta de vertice-primo-mdc.js, feita com bits).
// Uso: node peneira-bits-cliques.js
const pop = x => { x = x - ((x >>> 1) & 0x55555555); x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
const M = new Uint32Array(32); // M[s] = posições t (0..31) com t ⊇ s
for (let s = 0; s < 32; s++) { let m = 0; for (let t = 0; t < 32; t++) if ((t & s) === s) m |= 1 << t; M[s] = m >>> 0; }
function peneira(n, adj) { // n >= 5
  const W = 2 ** (n - 5), B = new Uint32Array(W).fill(0xFFFFFFFF);
  let toques = 0;
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (!(adj[u] >> v & 1)) {
    const S = (1 << u) | (1 << v), lo = S & 31, hi = S >>> 5, m = ~M[lo];
    for (let w = hi; w < W; w = (w + 1) | hi) { B[w] &= m; toques++; } // só as palavras cujo número contém a parte alta
  }
  const cnt = Array(n + 1).fill(0);
  for (let w = 0; w < W; w++) { let x = B[w] | 0; const pw = pop(w); while (x) { const b = x & -x; cnt[pw + pop(31 - Math.clz32(b))]++; x ^= b; } }
  cnt[0] = 0; // o conjunto vazio
  return { cnt, toques, palavras: W };
}
function sobe(n, adj) { // subida por candidatos: um passo por clique
  const cnt = Array(n + 1).fill(0); let passos = 0;
  const rec = (k, P) => { while (P) { const b = P & -P, v = 31 - Math.clz32(b); P ^= b; passos++; cnt[k + 1]++; rec(k + 1, P & adj[v]); } };
  rec(0, n === 31 ? -1 : (1 << n) - 1);
  return { cnt, passos };
}
function bruto(n, adj) {
  const cnt = Array(n + 1).fill(0);
  for (let T = 1; T < 1 << n; T++) { let ok = true; for (let v = 0; v < n && ok; v++) if (T >> v & 1) { const r = T & ~(1 << v); if ((adj[v] & r) !== r) ok = false; } if (ok) cnt[pop(T)]++; }
  return cnt;
}
function aleatorio(n, p, semente) { let s = semente; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648; const adj = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) { adj[i] |= 1 << j; adj[j] |= 1 << i; } return adj; }
const igual = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
let falhou = false;
// 1) correção
const g5 = [...Array(1024).keys()].map(g => { const adj = Array(5).fill(0); let e = 0; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++, e++) if (g >> e & 1) { adj[i] |= 1 << j; adj[j] |= 1 << i; } return adj; });
const g10 = [...Array(300).keys()].map(s => aleatorio(10, 0.5, s * 7919 + 10));
for (const [nome, n, lista] of [["todos os 1024 grafos de 5 vértices", 5, g5], ["300 grafos G(10, 0.5)", 10, g10]]) {
  const ok = lista.every(adj => { const b = bruto(n, adj); return igual(peneira(n, adj).cnt, b) && igual(sobe(n, adj).cnt, b); });
  if (!ok) falhou = true;
  console.log(`${nome}: peneira e subida = força bruta, camada por camada → ${ok ? "sim" : "NÃO"}`);
}
// 2) custo
const mm = n => { const adj = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && Math.floor(i / 3) !== Math.floor(j / 3)) adj[i] |= 1 << j; return adj; };
const completo = n => [...Array(n).keys()].map(i => ((1 << n) - 1) & ~(1 << i));
const casos = [["completo", 24, completo(24)], ["Moon–Moser", 27, mm(27)]];
for (const n of [16, 20, 24, 27]) for (const p of [0.5, 0.9]) casos.push([`G(${n}, ${p})`, n, aleatorio(n, p, 12345 + n)]);
console.log("\ngrafo           | n  | arestas ausentes | palavras de 32 bits | palavras tocadas pela peneira | cliques (passos da subida) | clique máximo | mesmas camadas | ms peneira | ms subida");
for (const [nome, n, adj] of casos) {
  let aus = 0; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (!(adj[u] >> v & 1)) aus++;
  let t = process.hrtime.bigint(); const pe = peneira(n, adj); const tp = Number(process.hrtime.bigint() - t) / 1e6;
  t = process.hrtime.bigint(); const so = sobe(n, adj); const ts = Number(process.hrtime.bigint() - t) / 1e6;
  const max = pe.cnt.reduce((m, c, k) => (c ? k : m), 0), ok = igual(pe.cnt, so.cnt);
  if (!ok) falhou = true;
  console.log(`${nome.padEnd(15)} | ${String(n).padStart(2)} | ${String(aus).padStart(16)} | ${String(pe.palavras).padStart(19)} | ${String(pe.toques).padStart(29)} | ${String(so.passos).padStart(26)} | ${String(max).padStart(13)} | ${(ok ? "sim" : "NÃO").padStart(14)} | ${tp.toFixed(0).padStart(10)} | ${ts.toFixed(0).padStart(9)}`);
}
console.log(falhou ? "\nFALHOU" : "\nPASSOU");
process.exit(falhou ? 1 : 0);
