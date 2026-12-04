// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.formula-arestas-busca.compacto-v4
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30
// Memo por candidatos e poda pelo irmao (pedido do Guilherme, 2026-11-30). Ver indice-por-arestas-2026-11-28.md §11.
// Tabela compacta: para cada conjunto, razao do pior caso da MELHOR base (min sobre bases; junta maximos de grafos diferentes)
// nas duas unidades do lab (cons0, passosM) e no modelo P, para as formas pedidas. Uso: FORMAS=a,b node compacto-v4.js arq.jsonl...
'use strict';
const fs = require('fs');
const FORMAS = (process.env.FORMAS || 'memoP,irm1,irm1N').split(','), MODS = (process.env.MODS || 'cons0,passosM,P').split(',');
const R = []; for (const a of process.argv.slice(2)) for (const l of fs.readFileSync(a, 'utf8').split(/\r?\n/)) if (l.trim()) R.push(JSON.parse(l));
const conjs = [...new Set(R.map(r => r.conj))]; const ok = r => r && r.est === 0;
const agg = {}; for (const f of FORMAS) for (const m of MODS) agg[f + m] = [];
console.log(`| conjunto | melhor sem (cons / passos) | ` + FORMAS.map(f => `${f} ${MODS.join('/')}`).join(' | ') + ' |'); console.log('|---|---|' + FORMAS.map(() => '---').join('|') + '|');
for (const c of conjs) { const rs = R.filter(r => r.conj === c);
  const best = (f, m) => Math.min(...rs.filter(r => r.forma === f && ok(r)).map(r => r.max[m]));
  const sc = best('sem', 'cons0'), sp = best('sem', 'passosM'); if (!isFinite(sc)) { console.log(`| ${c} | todas as bases sem memo estouraram | |`); continue; }
  const cel = FORMAS.map(f => MODS.map(m => { const q = best(f, m) / (m === 'passosM' ? sp : sc); agg[f + m].push(q); return isFinite(q) ? q.toFixed(3) : '-'; }).join(' / '));
  console.log(`| ${c} | ${sc} / ${sp} | ` + cel.join(' | ') + ' |'); }
console.log('\nresumo (menor / mediana / maior razao; quantos < 1):');
for (const f of FORMAS) for (const m of MODS) { const v = agg[f + m].filter(isFinite).sort((a, b) => a - b); if (!v.length) continue; console.log(`  ${f} ${m}: ${v[0].toFixed(3)} / ${v[v.length >> 1].toFixed(3)} / ${v[v.length - 1].toFixed(3)}; ${v.filter(x => x < 1).length} de ${v.length}`); }
