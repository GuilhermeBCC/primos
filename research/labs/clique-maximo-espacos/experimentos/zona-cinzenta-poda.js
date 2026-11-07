// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.zona-cinzenta-poda
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-07
// atualizado_em: 2026-11-07
// Pedido do Guilherme (2026-11-07): registrar a zona cinzenta (zona-intermediaria-2026-11-07.md) ajuda em algo?
// Testa no mesmo BK com pivo de bk-poda-teto.js (mesma unidade de passo), trocando so a poda:
//   pc       corta se |R| + |P| <= melhor
//   cores    corta se |R| + cores gulosas de P <= melhor (a poda de referencia do lab)
//   zona     usa so o numero da zona cinzenta de P: a = ausentes dentro de P, D = maior grau de ausente em P.
//            Uma cobertura das ausentes precisa de >= ceil(a/D) vertices, entao w(P) <= |P| - ceil(a/D).
//   emp      w(P) <= |P| - (emparelhamento guloso das ausentes em P)  (corte de arestas-ausentes-2026-10-29.md)
//   cores+zona  min dos dois tetos (paga os dois)
// Passo = operacao de mascara contada nos lacos, incluindo o custo da poda. Criterio do lab: MAXIMO sobre os grafos.
// Uso: node zona-cinzenta-poda.js todos 7 | amostra N Q | denso N Q | kmenosemp N
'use strict';
const [modo, nArg, qArg] = process.argv.slice(2), n = +nArg, Q = +(qArg || 1000);
let passos = 0, adj = [], T = 0;
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const bits = m => { const o = []; while (m) { const v = 31 - Math.clz32(m & -m); o.push(v); m &= m - 1; } return o; };
function cores(S) { let k = 0; while (S) { k++; let livre = S, cls = 0; while (livre) { passos++; const v = 31 - Math.clz32(livre & -livre); cls |= 1 << v; livre &= ~(adj[v] | 1 << v); } S &= ~cls; } return k; }
function zona(S) { let a2 = 0, D = 0; for (const v of bits(S)) { passos++; const d = pc(S & ~adj[v] & ~(1 << v)); a2 += d; if (d > D) D = d; } if (!D) return pc(S); return pc(S) - Math.ceil(a2 / 2 / D); }
function emp(S) { let r = 0, L = S; while (L) { passos++; const v = 31 - Math.clz32(L & -L); L &= ~(1 << v); const f = L & ~adj[v]; if (f) { const u = 31 - Math.clz32(f & -f); L &= ~(1 << u); r++; } } return pc(S) - r; }
const PODA = { pc: P => pc(P), cores, zona, emp, 'cores+zona': P => Math.min(cores(P), zona(P)) };
function bk(R, P, X, st, poda) {
  passos++;
  if (!P && !X) { st.b = Math.max(st.b, pc(R)); return; }
  if (!P) return;
  if (pc(R) + poda(P) <= st.b) return;
  st.nos++;
  let piv = -1, m = -1; for (const u of bits(P | X)) { passos++; const g = pc(P & adj[u]); if (g > m) { m = g; piv = u; } }
  for (const v of bits(P & ~adj[piv])) { bk(R | 1 << v, P & adj[v], X & adj[v], st, poda); P &= ~(1 << v); X |= 1 << v; }
}
const NOMES = Object.keys(PODA), soma = {}, max = {}, nos = {}, nosMax = {}, cortes = {};
for (const k of NOMES) { soma[k] = 0; max[k] = 0; nos[k] = 0; nosMax[k] = 0; }
let total = 0, zonaMelhorQueCores = 0, comparacoes = 0;
function analisar(a) {
  adj = a; total++; T = n === 31 ? -1 >>> 0 : (1 << n) - 1; const om = {};
  for (const k of NOMES) { passos = 0; const st = { b: 0, nos: 0 }; bk(0, T, 0, st, PODA[k]); om[k] = st.b; nos[k] += st.nos; nosMax[k] = Math.max(nosMax[k], st.nos); soma[k] += passos; max[k] = Math.max(max[k], passos); }
  if (NOMES.some(k => om[k] !== om.pc)) throw new Error('podas discordam de w');
  // teto no grafo inteiro: zona vs cores
  passos = 0; comparacoes++; if (zona(T) < cores(T)) zonaMelhorQueCores++;
}
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const adjDe = bit => { const a = new Array(n).fill(0); let e = 0; for (let b = 1; b < n; b++) for (let x = 0; x < b; x++, e++) if (bit(b, x, e)) { a[x] |= 1 << b; a[b] |= 1 << x; } return a; };
const t0 = Date.now();
if (modo === 'todos') { const NE = n * (n - 1) / 2; for (let g = 0; g < 2 ** NE; g++) analisar(adjDe((b, x, e) => (g >>> e) & 1)); }
else if (modo === 'kmenosemp') analisar(adjDe((b, x) => !(x % 2 === 0 && b === x + 1)));
else { const r = rng(5150 + n); for (let i = 0; i < Q; i++) { const q = modo === 'denso' ? 0.05 + 0.93 * r() : 0.5; analisar(adjDe(() => r() < q)); } }
console.log(`${modo.toUpperCase()} | n=${n} | grafos=${total} | ${((Date.now() - t0) / 1000).toFixed(1)} s`);
console.log('  passos medio / MAXIMO: ' + NOMES.map(k => `${k}=${(soma[k] / total).toFixed(0)}/${max[k]}`).join(' | '));
console.log('  nos que ramificam medio / MAXIMO: ' + NOMES.map(k => `${k}=${(nos[k] / total).toFixed(1)}/${nosMax[k]}`).join(' | '));
console.log(`  teto do grafo inteiro: zona < cores em ${zonaMelhorQueCores}/${comparacoes}`);
