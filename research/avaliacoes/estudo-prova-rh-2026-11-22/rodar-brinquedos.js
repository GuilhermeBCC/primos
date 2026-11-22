// research-meta
// id: research.avaliacoes.estudo-prova-rh-2026-11-22.rodar-brinquedos
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-22
// Roda todos os testes de brinquedo do estudo. Nenhum deles le ou executa o pacote Lean.
// Uso: node rodar-brinquedos.js > brinquedos.saida.txt
'use strict';
const { spawnSync } = require('child_process');
const fs = require('fs'), path = require('path');
const pasta = path.join(__dirname, 'brinquedos');
let ruins = 0;
const lista = fs.readdirSync(pasta).filter(f => f.endsWith('.js')).sort();
for (const f of lista) {
  const args = f === 'janela-sinal.js' ? ['10000000'] : [];
  const r = spawnSync(process.execPath, [path.join(pasta, f), ...args], { encoding: 'utf8', timeout: 300000, maxBuffer: 1e8 });
  console.log('#### ' + [f, ...args].join(' '));
  process.stdout.write((r.stdout || '').replace(/[0-9]+ms/g, '<tempo>'));
  console.log('status=' + r.status);
  if (r.status !== 0) { ruins++; process.stderr.write(r.stderr || ''); }
}
console.log('motor=node ' + process.version + ' scripts=' + lista.length + ' status_ruim=' + ruins);
process.exit(ruins ? 1 : 0);
