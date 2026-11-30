// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.formula-arestas-busca.mcq-degen
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30
// Teste do revisor-critico (2026-11-30). Ver indice-por-arestas-2026-11-28.md §10.
// rev33: separa ordem de rotulos x esquema de ramificacao. MCQ na ordem natural e na de degenerescencia,
// A na natural e na de degenerescencia, mesma regua (lib.js/algos.js de coord33, copiados).
'use strict';
const L = require('./lib.js'), A = require('./algos.js'), fs = require('fs'), path = require('path');
A.LIM.nos = 3e7;
const V = {
  'A': G => A.buscaA(G, { linhas: true }),
  'A-degen': G => A.buscaA(L.reordenar(G, L.ordem(G, 'degen')), { linhas: true }),
  'MCQ': G => A.mcq(G),
  'MCQ-degen': G => A.mcq(L.reordenar(G, L.ordem(G, 'degen'))),
};
function run(G, k) { L.C.passos = 0; L.C.cons = 0; try { const r = V[k](G); return { om: r.omega, c: L.C.cons }; } catch (e) { if (e instanceof A.Estouro) return { om: -1, c: L.C.cons }; throw e; } }
function lote(rot, gs) { const s = {}; for (const k in V) s[k] = { sum: 0, max: 0, est: 0 }; let disc = 0;
  for (const G of gs) { const oms = new Set(); for (const k in V) { const r = run(G, k); if (r.om < 0) { s[k].est++; continue; } oms.add(r.om); s[k].sum += r.c; s[k].max = Math.max(s[k].max, r.c); } if (oms.size > 1) disc++; }
  console.log(`${rot} | grafos=${gs.length} | omega discordantes ${disc} | ` + Object.entries(s).map(([k, z]) => `${k} ${(z.sum / (gs.length - z.est)).toFixed(0)}/${z.max}${z.est ? ' EST' + z.est : ''}`).join(' | ')); }
{ const n = 26, r = L.rng(91 + n), gs = []; for (let i = 0; i < 200; i++) { const q = 0.05 + 0.93 * r(); gs.push(L.grafoDe(n, () => r() < q)); } lote('DOBRA-SET n=26', gs); }
{ const n = 30, r = L.rng(5150 + n), gs = []; for (let i = 0; i < 1000; i++) { const q = 0.05 + 0.93 * r(); gs.push(L.grafoDe(n, () => r() < q)); } lote('DENSO n=30', gs); }
for (const p of [0.8, 0.9]) { const n = 40, r = L.rng(7000 + n * 100 + Math.round(p * 100)), gs = []; for (let i = 0; i < 10; i++) gs.push(L.grafoDe(n, () => r() < p)); lote(`G(40,${p})`, gs); }
for (const f of process.argv.slice(2)) lote(path.basename(f), [L.lerDimacs(fs.readFileSync(f, 'utf8'))]);
