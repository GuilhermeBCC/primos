// research-meta
// id: research.avaliacoes.pequalnp-lemas-2026-11-23.baixar-checados
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-23
// atualizado_em: 2026-11-23
// Baixa de https://data.pequalnp.com/ todos os lemas com status "c" (checked) no mapa dos
// programas e grava checados.json (campos uteis, sem o historico de tentativas).
// O site muda a cada minuto: a saida e um retrato datado (campo version / generated_at).
// Uso: node baixar-checados.js   (grava ao lado deste arquivo)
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
  statement_hash: l.statement_hash, barrier: l.barrier, known: l.known ?? null,
  depends_on: l.depends_on, used_by: l.used_by, layer: l.layer,
  lean_file: l.artifact?.lean_file ?? null, content_hash: l.artifact?.content_hash ?? null,
  checker_version: l.artifact?.checker_version ?? null, runner_url: l.artifact?.runner_url ?? null,
  pr_url: l.contributor?.pr_url ?? null,
});
(async () => {
  const head = await j('head.json');
  const ov = await j(head.files.map);
  const fila = [];
  for (const p of ov.programs) {
    const pj = await j(p.file);
    for (const n of pj.nodes) if (n[1] === 'c') fila.push({ id: `L-${pj.key}-${String(n[0]).padStart(3, '0')}`, hash: n[3] });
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
  const saida = {
    fonte: BASE, site: 'https://pequalnp.com/', version: head.version, generated_at: head.generated_at,
    contador_checked_do_site: head.counters.checked, checados_no_mapa: fila.length,
    total: todos.length, falhas, nao_checked: todos.filter(l => l.status !== 'checked').map(l => l.id),
    lemas: todos,
  };
  fs.writeFileSync(path.join(__dirname, 'checados.json'), JSON.stringify(saida, null, 1) + '\n');
  console.log(`version ${head.version} | contador do site ${head.counters.checked} | no mapa ${fila.length} | baixados ${todos.length} | falhas ${falhas.length}`);
})();
