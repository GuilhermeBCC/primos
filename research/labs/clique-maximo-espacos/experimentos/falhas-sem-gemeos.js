// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.falhas-sem-gemeos
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-03
// atualizado_em: 2026-11-03
// Pedido do Guilherme (2026-11-03): analisar as falhas de "maior peça que é clique" que NÃO vêm de gêmeos
// (gemeos-trocaveis.js: em n = 11 os gêmeos falsos explicam só 16.57% das falhas).
// Rastro de um vértice w fora de um clique máximo K: T_w = N(w) ∩ K.
// Dedução: a peça de uv não é clique ⟺ algum w fora de K vê u e v ⟺ {u,v} ⊆ algum T_w.
// Então: falha ⟺ em todo clique máximo K, os rastros cobrem TODOS os pares de K.
// TROCA (gemeos-trocaveis.js) = algum rastro de tamanho ω-1. Rastro de tamanho ω não existe (K seria não máximo).
// Para cada clique máximo dos grafos que falham sem GEMEO em todos os cliques, mede:
//   - maior rastro (em relação a ω);
//   - menor cobertura: o menor número de rastros que cobre todos os pares de K (busca exata), e os tamanhos deles;
//   - classe: separa as falhas em GEMEO, só TROCA, e NENHUM (todo rastro <= ω-2).
// Uso: node falhas-sem-gemeos.js N [Q]   (aresta a 1/2, mesma semente de gemeos-trocaveis.js)
'use strict';
const n = +process.argv[2], Q = +(process.argv[3] || 200000);
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const r = rng(4242 + n);
const classes = new Map(), padroes = new Map(), maiorRel = new Map(), exemplos = new Map();
let falhas = 0;
const soma = (m, k) => m.set(k, (m.get(k) || 0) + 1);
for (let i = 0; i < Q; i++) {
  const adj = new Array(n).fill(0);
  for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if (r() < 0.5) { adj[a] |= 1 << b; adj[b] |= 1 << a; }
  const max = [];
  (function bk(R, P, X) {
    if (!P && !X) { max.push(R); return; }
    let Pv = P;
    while (Pv) { const v = 31 - Math.clz32(Pv & -Pv); Pv &= Pv - 1; bk(R | 1 << v, P & adj[v], X & adj[v]); P &= ~(1 << v); X |= 1 << v; }
  })(0, (1 << n) - 1, 0);
  const om = Math.max(...max.map(pc)), K = max.filter(m => pc(m) === om);
  if (om < 2) continue;
  const pares = k => { const o = []; for (let b = 0; b < n; b++) if (k >> b & 1) for (let a = 0; a < b; a++) if (k >> a & 1) o.push(1 << a | 1 << b); return o; };
  const rastros = k => { const o = []; for (let w = 0; w < n; w++) if (!(k >> w & 1)) { const t = adj[w] & k; if (pc(t) >= 2) o.push(t); } return o; };
  const cobre = k => { const R = rastros(k); return pares(k).every(p => R.some(t => (t & p) === p)); };
  if (!K.every(cobre)) continue;
  falhas++;
  const gemeo = k => { for (let x = 0; x < n; x++) if (k >> x & 1) for (let y = 0; y < n; y++) if (!(k >> y & 1) && adj[y] === adj[x]) return true; return false; };
  if (K.every(gemeo)) { soma(classes, 'GEMEO'); continue; }
  const troca = k => rastros(k).some(t => pc(t) === om - 1);
  const cl = K.every(troca) ? 'so TROCA' : K.some(troca) ? 'TROCA em parte dos cliques' : 'NENHUM (todo rastro <= ω-2)';
  soma(classes, cl);
  for (const k of K) {
    const R = [...new Set(rastros(k))].filter((t, j, A) => !A.some((u, l) => l !== j && (t & u) === t && (t !== u || l < j))); // tira rastros contidos em outros
    const P = pares(k);
    soma(maiorRel, `maior rastro = ω${Math.max(...R.map(pc)) - om}`);
    let best = null; // menor cobertura, busca exata por tamanho crescente
    for (let s = 1; s <= R.length && !best; s++) {
      (function rec(i, esc) {
        if (best) return;
        if (esc.length === s) { if (P.every(p => esc.some(t => (t & p) === p))) best = esc.slice(); return; }
        for (let j = i; j < R.length; j++) { esc.push(R[j]); rec(j + 1, esc); esc.pop(); }
      })(0, []);
    }
    const pad = `ω=${om} | menor cobertura: ${best.length} rastros de tamanhos {${best.map(pc).sort((a, b) => b - a)}}`;
    soma(padroes, `[${cl.split(' ')[0]}] ${pad}`);
    if (!exemplos.has(pad)) {
      const nome = m => '{' + [...Array(n).keys()].filter(v => m >> v & 1).map(v => v + 1) + '}';
      exemplos.set(pad, `K=${nome(k)} rastros=${best.map(nome).join(' ')}`);
    }
  }
}
console.log(`n=${n} | grafos=${Q} | falhas=${falhas}`);
console.log('classes:', [...classes].map(([c, v]) => `${c}=${v}`).join(' | '));
console.log('maior rastro (cliques das falhas sem GEMEO):', [...maiorRel].sort().map(([c, v]) => `${c}: ${v}`).join(' | '));
console.log('padrões de menor cobertura (por clique máximo, 12 mais comuns):');
for (const [p, v] of [...padroes].sort((a, b) => b[1] - a[1]).slice(0, 12)) console.log(`  ${String(v).padStart(5)}  ${p}   ex: ${exemplos.get(p.replace(/^\[\S+\] /, ''))}`);
