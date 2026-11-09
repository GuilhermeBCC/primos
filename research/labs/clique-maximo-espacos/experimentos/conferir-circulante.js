// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.conferir-circulante
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-08
// Conferencia independente (JS, sem o codigo C) de um caso de escada-circulantes.c no degrau w-w'.
// Monta o circulante, conta as listas por enumeracao propria e imprime: delta (cliques em Y, por tamanho),
// as 6 listas do K4 uvwx, e por y em Y a quadra ordenada (c_uy, c_vy, c_wy, c_xy). Chave W1 = isso tudo.
// Uso: node conferir-circulante.js n Smask u v w x
'use strict';
const [n, Sm, u, v, w, x] = process.argv.slice(2).map(Number);
const S = []; for (let s = 1; s <= n / 2; s++) if (Math.floor(Sm / 2 ** (s - 1)) % 2) S.push(s);
const adj = (a, b) => { const d = ((b - a) % n + n) % n; return S.includes(d) || S.includes(n - d); };
function cliquesEm(C) { const out = []; (function rec(cand, t) { out[t] = (out[t] || 0) + 1; cand.forEach((a, i) => rec(cand.slice(i + 1).filter(b => adj(a, b)), t + 1)); })(C, 0); return out; }
const lista = (a, b) => { const C = [...Array(n).keys()].filter(z => z !== a && z !== b && adj(a, z) && adj(b, z)); return cliquesEm(C).join('.'); };
const Y = [...Array(n).keys()].filter(y => ![u, v, w, x].includes(y) && [u, v, w, x].every(z => adj(z, y)));
const ed = []; for (let i = 0; i < Y.length; i++) for (let j = i + 1; j < Y.length; j++) if (adj(Y[i], Y[j])) ed.push(Y[i] + '-' + Y[j]);
console.log(`n=${n} S={${S}} remove {${u},${v}} par ${w}-${x} | Y=[${Y}] arestas em Y: ${ed.length} | delta(cliques em Y por tamanho)=${cliquesEm(Y).join('.')}`);
const P = [lista(u, w), lista(v, w)].sort(), Q = [lista(u, x), lista(v, x)].sort();
console.log(`  c_uv=${lista(u, v)} c_wx=${lista(w, x)} | {c_uw,c_vw}=${P.join(' ')} | {c_ux,c_vx}=${Q.join(' ')}`);
console.log(`  quadras dos y: ${Y.map(y => [lista(u, y), lista(v, y), lista(w, y), lista(x, y)].sort().join(' ')).sort().join(' || ')}`);
