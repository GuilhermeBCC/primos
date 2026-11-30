// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.formula-arestas-busca.medir
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30
// A formula das arestas dentro da busca do clique (pedido do Guilherme, 2026-11-29). Ver indice-por-arestas-2026-11-28.md §10.
// Medição: passos e consultas de aresta (médio / MÁXIMO) por conjunto de grafos.
// Uso: node medir.js dobra | denso | gnp | dimacs <arquivo...>      (LIM_NOS=… limita nós por corrida)
'use strict';
const L = require('./lib.js'), A = require('./algos.js');
const [modo, ...args] = process.argv.slice(2);
const VARS = {
  'BK': G => A.bkCores(G),
  'dobra+ind+poda': G => A.dobra(G, 'pos'),
  'B(arestas)': G => A.dobra(G, 'arestas'),
  'A': G => A.buscaA(G, { linhas: G.n > 30, memo: G.n <= 40, repP: G.n <= 40 }),
  'A-sem-indice': G => A.buscaA(G, { linhas: true, indice: false }),
  'A-grau': G => A.buscaA(L.reordenar(G, L.ordem(G, 'grau')), { linhas: true }),
  'A-degen': G => A.buscaA(L.reordenar(G, L.ordem(G, 'degen')), { linhas: true }),
  'MCQ': G => A.mcq(G),
  'C1-puro': G => A.salto(G, 'puro'),
  'C1-cores': G => A.salto(G, 'cores'),
};
const escolha = process.env.VARS ? process.env.VARS.split(',') : Object.keys(VARS);
function rodar(G, k) { L.C.passos = 0; L.C.cons = 0; const t = Date.now(); try { const r = VARS[k](G); return { ok: true, omega: r.omega, p: L.C.passos, c: L.C.cons, ms: Date.now() - t, hits: r.hits, repP: r.repP, nos: r.nos }; } catch (e) { if (e instanceof A.Estouro) return { ok: false, p: L.C.passos, c: L.C.cons, ms: Date.now() - t }; throw e; } }
function lote(rot, grafos) {
  const s = {}; for (const k of escolha) s[k] = { p: 0, P: 0, c: 0, Cm: 0, est: 0, hits: 0, repP: 0, nos: 0 };
  let piorRazao = { A: 0 }, discord = 0, camadaIg = 0, camadaTot = 0;
  for (const G of grafos) { const om = {}; const res = {};
    for (const k of escolha) { const r = rodar(G, k); res[k] = r; const z = s[k];
      if (!r.ok) { z.est++; continue; } om[k] = r.omega; z.p += r.p; z.P = Math.max(z.P, r.p); z.c += r.c; z.Cm = Math.max(z.Cm, r.c); z.hits += r.hits || 0; z.repP += r.repP || 0; z.nos += r.nos || 0; }
    const oms = new Set(Object.values(om)); if (oms.size > 1) discord++;
    if (G.n <= 30 && escolha.includes('A')) { camadaTot++; L.C.passos = 0; L.C.cons = 0; A.buscaA(G, { linhas: true }); if (L.C.passos === res.A.p && L.C.cons === res.A.c) camadaIg++; }
  }
  const N = grafos.length;
  console.log(`${rot} | grafos=${N} | ω discordantes: ${discord}` + (camadaTot ? ` | A camada = A linhas em passos e consultas: ${camadaIg}/${camadaTot}` : ''));
  for (const k of escolha) { const z = s[k], m = N - z.est;
    console.log(`  ${k.padEnd(15)} passos ${(z.p / m).toFixed(0)}/${z.P}  consultas ${(z.c / m).toFixed(0)}/${z.Cm}` + (z.est ? `  ESTOUROU em ${z.est}` : '') + (k === 'A' ? `  memo por índice: acertos ${z.hits}; nós com P repetido: ${z.repP}` : '')); }
}
if (modo === 'dobra') { // mesmos grafos de dobra-indice-poda.js (rng(91+n), densidade sorteada, 200 por n)
  for (const n of (args[0] || '10,14,18,22,26').split(',').map(Number)) { const r = L.rng(91 + n), gs = [];
    for (let i = 0; i < 200; i++) { const q = 0.05 + 0.93 * r(); gs.push(L.grafoDe(n, () => r() < q)); }
    lote(`DOBRA-SET n=${n}`, gs); }
} else if (modo === 'denso') { // como bk-poda-teto.js denso: rng(5150+n), q sorteada; Q grafos
  const Q = +(args[1] || 1000);
  for (const n of (args[0] || '20,26,30').split(',').map(Number)) { const r = L.rng(5150 + n), gs = [];
    for (let i = 0; i < Q; i++) { const q = 0.05 + 0.93 * r(); gs.push(L.grafoDe(n, () => r() < q)); }
    lote(`BK-DENSO n=${n} Q=${Q}`, gs); }
} else if (modo === 'gnp') { const Q = +(args[2] || 10);
  for (const n of (args[0] || '18,24,30,35,40').split(',').map(Number)) for (const p of (args[1] || '0.5,0.6,0.7,0.8,0.9').split(',').map(Number)) {
    const r = L.rng(7000 + n * 100 + Math.round(p * 100)), gs = []; for (let i = 0; i < Q; i++) gs.push(L.grafoDe(n, () => r() < p));
    lote(`G(${n},${p}) Q=${Q}`, gs); }
} else if (modo === 'dimacs') {
  for (const f of args) { const G = L.lerDimacs(require('fs').readFileSync(f, 'utf8'));
    const linha = escolha.map(k => { const r = rodar(G, k); return `${k}: ${r.ok ? `ω=${r.omega} passos=${r.p} consultas=${r.c}` : `ESTOUROU (LIM_NOS) passos>=${r.p} consultas>=${r.c}`} ${(r.ms / 1000).toFixed(1)}s`; });
    console.log(`${require('path').basename(f)} n=${G.n}\n  ` + linha.join('\n  ')); }
}
