// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.conferir-exemplo-k4-wx
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-08
// Conferencia independente (JS) de um exemplo W impresso por propagacao-aresta-k4-uw.c: remove uv, olha o par w-x
// (w, x vizinhos comuns ligados). Mostra as 6 listas do K4 uvwx, os y ligados aos quatro e as arestas entre os y.
// Uso: node conferir-exemplo-k4-wx.js n codigo   (codigo = g*65536 + u*4096 + v*256 + w*16 + x, g em ordem lex)
'use strict';
const n = +process.argv[2], code = BigInt(process.argv[3]);
const g = code / 65536n, u = Number(code / 4096n % 16n), v = Number(code / 256n % 16n), w = Number(code / 16n % 16n), x = Number(code % 16n);
const P = []; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) P.push([a, b]);
const adj = Array.from({ length: n }, () => new Set()); P.forEach(([a, b], i) => { if ((g >> BigInt(i)) & 1n) { adj[a].add(b); adj[b].add(a); } });
const L = (a, b) => { const C = [...Array(n).keys()].filter(z => z !== a && z !== b && adj[a].has(z) && adj[b].has(z)); const c = new Array(n + 1).fill(0);
  for (let m = 0; m < 1 << C.length; m++) { const S = C.filter((_, i) => m >> i & 1); if (S.every((p, i) => S.every((q, j) => i === j || adj[p].has(q)))) c[S.length + 2]++; } return c.slice(2).join('.'); };
const Y = [...Array(n).keys()].filter(y => ![u, v, w, x].includes(y) && [u, v, w, x].every(z => adj[z].has(y)));
const ed = []; for (let i = 0; i < Y.length; i++) for (let j = i + 1; j < Y.length; j++) if (adj[Y[i]].has(Y[j])) ed.push(Y[i] + '-' + Y[j]);
console.log(`remove {${u},${v}}, par ${w}-${x} | y ligados aos 4 = [${Y}] | arestas entre os y: [${ed}]`);
console.log(`  c_uv=${L(u, v)} c_wx=${L(w, x)} | c_uw=${L(u, w)} c_vw=${L(v, w)} | c_ux=${L(u, x)} c_vx=${L(v, x)}`);
