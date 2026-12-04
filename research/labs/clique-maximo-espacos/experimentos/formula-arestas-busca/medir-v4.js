// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.formula-arestas-busca.medir-v4
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30
// Memo por candidatos e poda pelo irmao (pedido do Guilherme, 2026-11-30). Ver indice-por-arestas-2026-11-28.md §11.
// v4 (pos-rev34): mede bases x formas e grava JSON (uma linha por conjunto x base x forma) com max e media em cada modelo.
// Modelos: cons0 (consultas, unidade do lab: memo = 0), passosM (passos, unidade do lab: passos + operacoes de memo);
//          pal, P, Psc, P2 = modelos de MAQUINA (custo de trabalho da memo somado as consultas).
// Uso: node medir-v4.js dobra | denso | gnp | gemeos | sonda | dimacs <arq...>     saida: JSON=arquivo (obrigatorio)
// Env: BASES, FORMAS, LIM_NOS. Sementes = as de medir-memo.js / medir.js.
'use strict';
const L = require('./lib.js'), X = require('./memo.js'), Gm = require('./geradores.js'), fs = require('fs'), path = require('path');
const [modo, ...args] = process.argv.slice(2);
const BASES = (process.env.BASES || 'A,A-degen,MCQ').split(',');
const FORMAS = (process.env.FORMAS || 'sem,memoP,memoPtam,memoP8,irm1,irmaos,subGlobal').split(',');
const MODS = ['cons0', 'passosM', 'pal', 'P', 'Psc', 'P2'];
const OUT = process.env.JSON; if (!OUT) throw new Error('defina JSON=arquivo');
function rodar(G, b, f) { L.C.passos = 0; L.C.cons = 0;
  try { const r = X.BASES[b](G, X.FORMAS[f]), M = r.M, o = { ok: true, om: r.omega, poda: M.podaMemo + M.podaSub, ent: M.maxEnt, viol: M.irmViolado };
    for (const m of MODS) o[m] = (m === 'passosM' ? L.C.passos : L.C.cons) + X.custoMemo(M, G.W, m); return o; }
  catch (e) { if (e instanceof X.Estouro) return { ok: false }; throw e; } }
function lote(rot, gs) {
  for (const b of BASES) { const z = {}; for (const f of FORMAS) { z[f] = { est: 0, poda: 0, ent: 0, n: 0, max: {}, soma: {}, ganha: {} }; for (const m of MODS) { z[f].max[m] = 0; z[f].soma[m] = 0; z[f].ganha[m] = 0; } }
    let disc = 0;
    for (const G of gs) { const res = {}; for (const f of FORMAS) { const r = rodar(G, b, f); res[f] = r; const q = z[f]; if (!r.ok) { q.est++; continue; }
        q.n++; q.poda += r.poda; q.ent = Math.max(q.ent, r.ent); for (const m of MODS) { q.max[m] = Math.max(q.max[m], r[m]); q.soma[m] += r[m]; } }
      const oms = new Set(FORMAS.filter(f => res[f].ok).map(f => res[f].om)); if (oms.size > 1) disc++;
      if (res.sem && res.sem.ok) for (const f of FORMAS) if (f !== 'sem' && res[f].ok) for (const m of MODS) { const ref = m === 'passosM' ? res.sem.passosM : res.sem.cons0; if (res[f][m] < ref) z[f].ganha[m]++; } }
    if (disc) console.log(`!!! omega discordante em ${rot} ${b}: ${disc}`);
    for (const f of FORMAS) fs.appendFileSync(OUT, JSON.stringify({ conj: rot, Q: gs.length, base: b, forma: f, ...z[f] }) + '\n');
  }
  console.log(`${rot} | grafos=${gs.length} feito`);
}
if (modo === 'dobra') { for (const n of [10, 14, 18, 22, 26]) { const r = L.rng(91 + n), gs = []; for (let i = 0; i < 200; i++) { const q = 0.05 + 0.93 * r(); gs.push(L.grafoDe(n, () => r() < q)); } lote(`DOBRA n=${n}`, gs); } }
else if (modo === 'denso') { for (const n of [20, 26, 30]) { const r = L.rng(5150 + n), gs = []; for (let i = 0; i < 1000; i++) { const q = 0.05 + 0.93 * r(); gs.push(L.grafoDe(n, () => r() < q)); } lote(`DENSO n=${n}`, gs); } }
else if (modo === 'gnp' || modo === 'sonda') { const ns = modo === 'gnp' ? [18, 24, 30, 35, 40] : [45, 50, 60], ps = modo === 'gnp' ? [0.5, 0.6, 0.7, 0.8, 0.9] : [0.9, 0.95];
  for (const n of ns) for (const p of ps) { const r = L.rng(7000 + n * 100 + Math.round(p * 100)), gs = []; for (let i = 0; i < 10; i++) gs.push(L.grafoDe(n, () => r() < p)); lote(`G(${n},${p})`, gs); } }
else if (modo === 'gemeos') { for (const n of [30, 40]) for (const p of [0.5, 0.7, 0.9]) for (const [nome, g] of [['gnp', Gm.gnp], ['gemeosLocais', Gm.gemeosLocais], ['gemeosGlobais', Gm.gemeosGlobais]]) {
    const gs = []; for (let i = 0; i < 20; i++) gs.push(g(n, p, 50000 + n * 1000 + Math.round(p * 100) * 10 + i)); lote(`${nome}(${n},${p})`, gs); } }
else if (modo === 'dimacs') { for (const f of args) lote(path.basename(f, '.dimacs'), [L.lerDimacs(fs.readFileSync(f, 'utf8'))]); }
