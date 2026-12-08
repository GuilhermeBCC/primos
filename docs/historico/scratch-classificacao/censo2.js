const fs = require('fs');
const path = require('path');
const { parseOwnershipFile } = require('../../../research/ferramentas/propriedade.js');
const { parseMarkdownFile } = require('../../../research/ferramentas/metadata');

const man = parseOwnershipFile('../../../research/migracao/propriedade.md');
const linhagens = man.records.filter((r) => (r.fase === 'preparada' || r.fase === 'validada') && r.destino && !/^C-\d+$/.test(r.entidade) && !/^R-\d+$/.test(r.entidade));
console.log('total linhagens (preparada+validada, exclui C- e R-):', linhagens.length);
const porFase = {};
for (const r of linhagens) porFase[r.fase] = (porFase[r.fase] || 0) + 1;
console.log('por fase:', JSON.stringify(porFase));

let semArq = 0;
const tipos = {};
for (const r of linhagens) {
  const abs = path.resolve('..', String(r.destino).replace(/`/g, '').trim());
  if (!fs.existsSync(abs)) { semArq += 1; continue; }
  let meta = {};
  try { meta = parseMarkdownFile(abs).metadata || {}; } catch { /* ignore */ }
  const t = String(meta.tipo_documento || '(sem tipo)');
  tipos[t] = (tipos[t] || 0) + 1;
}
console.log('sem arquivo:', semArq);
console.log('--- tipo_documento (uniao preparada+validada) ---');
Object.entries(tipos).sort((a, b) => b[1] - a[1]).forEach(([k, v]) => console.log(String(v).padStart(4), '|', k));
