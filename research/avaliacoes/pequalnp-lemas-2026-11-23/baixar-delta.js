// research-meta
// id: research.avaliacoes.pequalnp-lemas-2026-11-23.baixar-delta
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-24
// atualizado_em: 2026-11-24
// Baixa de https://data.pequalnp.com/ o que mudou desde checados.json: (a) lemas "c" (checked) cujo id nao esta no
// retrato de 2026-11-23 e (b) TODOS os lemas "r" (refuted). Grava delta.json ao lado. checados.json nao e tocado.
// Uso: node baixar-delta.js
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
  runner_url: l.artifact?.runner_url ?? null, pr_url: l.contributor?.pr_url ?? null,
  ultima_tentativa: (l.attempts || []).slice(-1)[0] ?? null,
});
(async () => {
  const antigo = require(path.join(__dirname, 'checados.json'));
  const jaTinha = new Set(antigo.lemas.map(l => l.id));
  const head = await j('head.json');
  const ov = await j(head.files.map);
  const fila = [], letraAgora = new Map();
  for (const p of ov.programs) {
    const pj = await j(p.file);
    for (const n of pj.nodes) {
      const id = `L-${pj.key}-${String(n[0]).padStart(3, '0')}`;
      letraAgora.set(id, n[1]);
      if (n[1] === 'r' || (n[1] === 'c' && !jaTinha.has(id))) fila.push({ id, hash: n[3], letra: n[1] });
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
  const novos = todos.filter(l => l.status === 'checked'), refutados = todos.filter(l => l.status === 'refuted');
  const outros = todos.filter(l => l.status !== 'checked' && l.status !== 'refuted').map(l => l.id + ':' + l.status);
  const saida = {
    fonte: BASE, base: { arquivo: 'checados.json', version: antigo.version, lemas: antigo.lemas.length },
    version: head.version, generated_at: head.generated_at, counters: head.counters,
    na_fila: fila.length, falhas, status_inesperado: outros,
    total_novos_checados: novos.length, total_refutados: refutados.length,
    // lemas do retrato de 2026-11-23 que hoje NAO estao com a letra "c" no mapa (id: letra atual, ou "ausente")
    sairam_de_checked: [...jaTinha].filter(id => letraAgora.get(id) !== 'c').map(id => id + ':' + (letraAgora.get(id) ?? 'ausente')),
    novos_checados: novos, refutados,
  };
  fs.writeFileSync(path.join(__dirname, 'delta.json'), JSON.stringify(saida, null, 1) + '\n');
  console.log(`version ${head.version} | base ${antigo.version} (${antigo.lemas.length}) | fila ${fila.length} | novos checados ${novos.length} | refutados ${refutados.length} | falhas ${falhas.length} | status inesperado ${outros.length} | do retrato antigo que sairam de c: ${saida.sairam_de_checked.length} ${saida.sairam_de_checked.join(',')}`);
})();
