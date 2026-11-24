// research-meta
// id: research.avaliacoes.pequalnp-lemas-2026-11-23.baixar-resto
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-24
// atualizado_em: 2026-11-24
// Baixa de https://data.pequalnp.com/ todo lema do mapa que NAO esta em checados.json nem em delta.json
// (conjecturas, em trabalho, aposentados, e o que tiver mudado de letra). Grava resto.json ao lado.
// Junto com checados.json e delta.json, cobre o mapa inteiro de um export. Uso: node baixar-resto.js
'use strict';
const fs = require('fs'), path = require('path');
const BASE = 'https://data.pequalnp.com/';
const j = async (u) => {
  for (let t = 0; t < 4; t++) {
    try { const r = await fetch(BASE + u); if (r.ok) return r.json(); } catch (e) { /* tenta de novo */ }
    await new Promise(r => setTimeout(r, 1000 * (t + 1)));
  }
  throw new Error('falhou ' + u);
};
const enxuto = (l) => ({
  id: l.id, program: l.program, kind: l.kind, status: l.status, status_at: l.status_at,
  title: l.title, plain_statement: l.plain_statement, formal_statement: l.formal_statement,
  barrier: l.barrier, known: l.known ?? null, depends_on: l.depends_on, used_by: l.used_by, layer: l.layer,
  pr_url: l.contributor?.pr_url ?? null, ultima_tentativa: (l.attempts || []).slice(-1)[0] ?? null,
});
(async () => {
  const jaTem = new Set(require(path.join(__dirname, 'checados.json')).lemas.map(l => l.id));
  const delta = require(path.join(__dirname, 'delta.json'));
  for (const l of [...delta.novos_checados, ...delta.refutados]) jaTem.add(l.id);
  const head = await j('head.json');
  const ov = await j(head.files.map);
  const fila = [], letras = {};
  let noMapa = 0;
  for (const p of ov.programs) {
    const pj = await j(p.file);
    for (const n of pj.nodes) {
      noMapa++;
      const id = `L-${pj.key}-${String(n[0]).padStart(3, '0')}`;
      if (jaTem.has(id)) continue;
      letras[n[1]] = (letras[n[1]] || 0) + 1;
      fila.push({ id, hash: n[3] });
    }
  }
  const todos = [], falhas = [];
  let i = 0;
  await Promise.all(Array.from({ length: 12 }, async () => {
    while (i < fila.length) {
      const f = fila[i++];
      try { todos.push(enxuto(await j(`data/lemma/${f.id}.${f.hash}.json`))); } catch (e) { falhas.push(f.id); }
    }
  }));
  todos.sort((a, b) => a.id.localeCompare(b.id, 'en', { numeric: true }));
  const porStatus = {};
  for (const l of todos) porStatus[l.status] = (porStatus[l.status] || 0) + 1;
  const saida = {
    fonte: BASE, version: head.version, generated_at: head.generated_at, counters: head.counters,
    no_mapa: noMapa, ja_em_checados_ou_delta: jaTem.size, na_fila: fila.length, letras_da_fila: letras,
    falhas, por_status: porStatus, lemas: todos,
  };
  fs.writeFileSync(path.join(__dirname, 'resto.json'), JSON.stringify(saida, null, 1) + '\n');
  console.log(`version ${head.version} | no mapa ${noMapa} | ja tinha ${jaTem.size} | fila ${fila.length} ${JSON.stringify(letras)} | baixados ${todos.length} ${JSON.stringify(porStatus)} | falhas ${falhas.length}`);
})();
