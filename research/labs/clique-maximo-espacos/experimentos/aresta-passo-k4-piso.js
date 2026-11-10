// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.aresta-passo-k4-piso
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-08
// Piso de passos ruins com passos de 4-clique (aresta-passo-k4.js), para qualquer ordem.
// Γ = grafo de conflito: vértices = não-arestas de G; uv ~ ab quando u–a–v–b é C4 induzido de G.
// Proposição: B = não-arestas tiradas em passo ruim. O complemento I = M − B induz em Γ grau máximo ≤ 1
// (um passo de 4-clique junta uv a no máximo uma parceira; se o passo de uv é bom, toda outra parceira sai depois,
// em passo ruim). Logo |B| ≥ M − α₁(Γ) ≥ M − 2α(Γ), e passos ruins ≥ |B| / 6.
// Para uma aresta por vez, I é independente: ruins ≥ M − α(Γ).
// α(Γ) ≤ κ (cobertura gulosa de Γ por cliques) e α(Γ) ≤ M − ν (ν = emparelhamento guloso).
// Uso: node aresta-passo-k4-piso.js conferir | medir "n:p[:sementes];..." [arquivos DIMACS ...]
const fs = require('fs'), path = require('path');
function rng(sem) { let s = sem >>> 0 || 1; return () => ((s = (s ^ (s << 13)) >>> 0, s = (s ^ (s >>> 17)) >>> 0, s = (s ^ (s << 5)) >>> 0) / 4294967296); }
const B1 = 1n, Z = 0n, M32 = 0xffffffffn, bit = i => B1 << BigInt(i);
const baixo = x => { let k = 0; while (!(x & M32)) { x >>= 32n; k += 32; } const w = Number(x & M32); return k + 31 - Math.clz32(w & -w); };
const aleat = (n, p, s) => { const r = rng(s), g = Array(n).fill(Z); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) { g[i] |= bit(j); g[j] |= bit(i); } return g; };
function conflito(n, g) { const ne = [], id = new Map(); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (!(g[i] & bit(j))) { id.set(i * n + j, ne.length); ne.push([i, j]); }
  const adj = ne.map(() => []);
  ne.forEach(([u, v], k) => { const CN = g[u] & g[v]; let x = CN; while (x) { const a = baixo(x); x &= ~bit(a); let y = CN & ~g[a] & ~((bit(a + 1)) - B1);
      while (y) { const b = baixo(y); y &= ~bit(b); const k2 = id.get(a * n + b); if (k2 > k) { adj[k].push(k2); adj[k2].push(k); } } } });
  return { ne, adj }; }
function cotas(adj) { const M = adj.length, viz = adj.map(l => new Set(l));
  // κ: cobertura gulosa por cliques (vértice de menor grau primeiro)
  const coberto = new Uint8Array(M), ord = [...Array(M).keys()].sort((a, b) => adj[a].length - adj[b].length); let kappa = 0;
  for (const v of ord) { if (coberto[v]) continue; kappa++; coberto[v] = 1; const C = [v];
    for (const w of adj[v]) if (!coberto[w] && C.every(c => viz[c].has(w))) { C.push(w); coberto[w] = 1; } }
  // ν: emparelhamento guloso
  const usado = new Uint8Array(M); let nu = 0; for (const v of ord) { if (usado[v]) continue; const w = adj[v].find(x => !usado[x]); if (w !== undefined) { usado[v] = usado[w] = 1; nu++; } }
  const alfa = Math.min(kappa, M - nu), grau = adj.reduce((s, l) => s + l.length, 0) / Math.max(M, 1);
  return { M, kappa, nu, alfa, grau, aresta: M - alfa, k4B: Math.max(0, M - 2 * alfa), k4passos: Math.max(0, Math.ceil((M - 2 * alfa) / 6)) }; }
function lerDimacs(arq) { const buf = fs.readFileSync(arq); let n = 0, g; const poe = (i, j) => { g[i] |= bit(j); g[j] |= bit(i); };
  if (arq.endsWith('.b')) { const nl = buf.indexOf(10), L = Number(buf.slice(0, nl).toString()), pre = buf.slice(nl + 1, nl + 1 + L).toString();
    n = Number(/^p\s+\S+\s+(\d+)/m.exec(pre)[1]); g = Array(n).fill(Z); let q = nl + 1 + L;
    for (let i = 0; i < n; i++) { for (let j = 0; j < i; j++) if (buf[q + (j >> 3)] & (128 >> (j & 7))) poe(i, j); q += (i >> 3) + 1; } }
  else for (const lin of buf.toString().split(/\r?\n/)) { const t = lin.trim().split(/\s+/); if (t[0] === 'p') { n = Number(t[2]); g = Array(n).fill(Z); } else if (t[0] === 'e' && t[1] !== t[2]) poe(t[1] - 1, t[2] - 1); }
  return { n, g }; }
const modo = process.argv[2];
if (modo === 'conferir') {   // pisos ≤ mínimos exatos de aresta-passo-k4.js (n pequeno)
  const k4 = require('./aresta-passo-k4.js');
  let tot = 0, okA = 0, okK = 0;
  for (const n of [5, 6, 7]) for (const p of [.4, .6, .8]) for (let s = 1; s <= 40 && tot < 300; s++) { const gb = aleat(n, p, n * 389 + s * 17 + p * 10), gn = gb.map(Number);
    if (k4.naoArestas(gn).length > 12) continue; tot++; const c = cotas(conflito(n, gb).adj);
    if (c.aresta <= k4.minRuins(gn, 'aresta')) okA++; else console.log('ERRO aresta', n, p, s); if (c.k4passos <= k4.minRuins(gn, 'k4')) okK++; else console.log('ERRO k4', n, p, s); }
  console.log('conferencia: piso aresta <= minimo exato em', okA, 'de', tot, '| piso k4 <= minimo exato em', okK, 'de', tot);
} else if (modo === 'medir') {
  const casos = [];
  // "n:p" usa a semente 1 (a de 2026-11-08); "n:p:k" roda as sementes 1..k (acréscimo de 2026-11-10, item 4 da lista: mais sementes)
  for (const s of (process.argv[3] || '').split(';').filter(Boolean)) { const [n, p, k = 1] = s.split(':').map(Number); for (let q = 1; q <= k; q++) casos.push([`G(${n},${p})${k > 1 ? ' s' + q : ''}`, n, aleat(n, p, n * 31 + q)]); }
  for (const arq of process.argv.slice(4)) { const { n, g } = lerDimacs(arq); casos.push([path.basename(arq), n, g]); }
  console.log('grafo | n | M | grau medio em conflito | kappa | nu | alfa<= | piso ruins (aresta) | /M | piso arestas em passo ruim (k4) | /M | piso passos ruins (k4) | ms');
  for (const [nome, n, g] of casos) { const t0 = Date.now(), c = cotas(conflito(n, g).adj);
    console.log(`${nome} | ${n} | ${c.M} | ${c.grau.toFixed(1)} | ${c.kappa} | ${c.nu} | ${c.alfa} | ${c.aresta} | ${(c.aresta / c.M).toFixed(3)} | ${c.k4B} | ${(c.k4B / c.M).toFixed(3)} | ${c.k4passos} | ${Date.now() - t0}`); }
} else console.log('uso: conferir | medir "n:p;..." [arquivos DIMACS]');
