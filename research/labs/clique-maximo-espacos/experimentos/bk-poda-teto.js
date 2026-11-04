// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.bk-poda-teto
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-03
// atualizado_em: 2026-11-03
// Pedido do Guilherme (2026-11-03): testar o teto de atacar-falha-peca.js como poda DENTRO do BK com pivô.
// Quatro podas no mesmo BK (pivô de Tomita, mesma unidade de passo de atacar-falha-peca.js):
//   pc     corta se |R| + |P| <= melhor              (a referência daquele script);
//   cores  corta se |R| + cores gulosas de P <= melhor  [relato: é a poda por coloração da família MCQ de Tomita,
//          de memória, NÃO LIDO];
//   cores>teto  corta por cores; se não cortar, tenta o teto.
//   teto   corta se |R| + teto(P) <= melhor, teto(P) = max sobre arestas uv de P de 2 + cores gulosas de N(u)∩N(v)∩P.
// Começa sem piso (melhor = 0), igual nos três. Passo = operação de máscara contada nos laços, incluindo o custo de
// calcular a poda. Também conta "nós que ramificam" (passaram pela poda), que mede só o poder de corte. Critério do lab: o MÁXIMO de passos sobre os grafos de cada n; a média vai ao lado.
// Uso: node bk-poda-teto.js todos 7 | node bk-poda-teto.js amostra N Q | node bk-poda-teto.js denso N Q   (N <= 30)
'use strict';
const [modo, nArg, qArg] = process.argv.slice(2), n = +nArg, Q = +(qArg || 100000);
let passos = 0, adj = [];
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const bits = m => { const o = []; while (m) { const v = 31 - Math.clz32(m & -m); o.push(v); m &= m - 1; } return o; };
function cores(S) { let k = 0; while (S) { k++; let livre = S, cls = 0; while (livre) { passos++; const v = 31 - Math.clz32(livre & -livre); cls |= 1 << v; livre &= ~(adj[v] | 1 << v); } S &= ~cls; } return k; }
function teto(S) { let t = S ? 1 : 0; for (const u of bits(S)) for (const v of bits(adj[u] & S)) if (v > u) { passos++; const C = adj[u] & adj[v] & S; if (2 + pc(C) > t) t = Math.max(t, 2 + cores(C)); } return t; }
const PODA = { pc: P => pc(P), cores, teto, 'cores>teto': null }; // cores>teto: teto só quando cores não corta
function bk(R, P, X, st, poda) {
  passos++;
  if (!P && !X) { st.b = Math.max(st.b, pc(R)); return; }
  if (!P) return;
  if (poda) { if (pc(R) + poda(P) <= st.b) return; }
  else { if (pc(R) + cores(P) <= st.b) return; if (pc(R) + teto(P) <= st.b) return; }
  st.nos++;
  let piv = -1, m = -1; for (const u of bits(P | X)) { passos++; const g = pc(P & adj[u]); if (g > m) { m = g; piv = u; } }
  for (const v of bits(P & ~adj[piv])) { bk(R | 1 << v, P & adj[v], X & adj[v], st, poda); P &= ~(1 << v); X |= 1 << v; }
}
const NOMES = Object.keys(PODA), soma = {}, max = {}, vence = {}, nos = {}, nosMax = {};
for (const k of NOMES) { soma[k] = 0; max[k] = 0; vence[k] = 0; nos[k] = 0; nosMax[k] = 0; }
let total = 0;
function analisar(a) {
  adj = a; total++; const T = n === 31 ? -1 >>> 0 : (1 << n) - 1, om = {}, ps = {};
  for (const k of NOMES) { passos = 0; const st = { b: 0, nos: 0 }; bk(0, T, 0, st, PODA[k]); om[k] = st.b; ps[k] = passos; nos[k] += st.nos; nosMax[k] = Math.max(nosMax[k], st.nos); soma[k] += passos; max[k] = Math.max(max[k], passos); }
  if (NOMES.some(k => om[k] !== om.pc)) throw new Error('podas discordam de ω');
  const menor = Math.min(...NOMES.map(k => ps[k])); for (const k of NOMES) if (ps[k] === menor) vence[k]++;
}
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const adjDe = bit => { const a = new Array(n).fill(0); let e = 0; for (let b = 1; b < n; b++) for (let x = 0; x < b; x++, e++) if (bit(e)) { a[x] |= 1 << b; a[b] |= 1 << x; } return a; };
const t0 = Date.now();
if (modo === 'todos') { const NE = n * (n - 1) / 2; for (let g = 0; g < 2 ** NE; g++) analisar(adjDe(e => (g >>> e) & 1)); }
else { const r = rng(5150 + n); for (let i = 0; i < Q; i++) { const q = modo === 'denso' ? 0.05 + 0.93 * r() : 0.5; analisar(adjDe(() => r() < q)); } }
console.log(`${modo.toUpperCase()} | n=${n} | grafos=${total} | ${((Date.now() - t0) / 1000).toFixed(1)} s`);
console.log('  passos medio / MAXIMO: ' + NOMES.map(k => `${k}=${(soma[k] / total).toFixed(0)}/${max[k]}`).join(' | '));
console.log('  nos que ramificam medio / MAXIMO (sem o custo da poda): ' + NOMES.map(k => `${k}=${(nos[k] / total).toFixed(1)}/${nosMax[k]}`).join(' | '));
console.log('  grafos em que cada poda gastou menos (empate conta para todos): ' + NOMES.map(k => `${k}=${vence[k]}`).join(' | '));
