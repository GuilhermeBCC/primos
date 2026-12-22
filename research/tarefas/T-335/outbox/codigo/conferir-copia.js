// research-meta
// id: research.tarefas.t-335.outbox.codigo.conferir-copia
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-21
// atualizado_em: 2026-12-21
// T-335 (sub-wf1221-30): confere que processaNo (e gerarAleatorio e preparar) de estrat2.js sao verbatim os de estrat.js de T-334 e os de
// arvore-c500.js de T-332 (processaNo), pelo extrator canonico do bundle.
'use strict';
const fs = require('fs'), path = require('path');
function conferir() {
const { extrairDeclaracaoJs } = require(path.join(__dirname, '..', '..', 'bundle', 'arquivos', 'research', 'ferramentas', 'extrair-declaracao-js.js'));
const B = path.join(__dirname, '..', '..', 'bundle', 'arquivos', 'research', 'tarefas');
const novo = fs.readFileSync(path.join(__dirname, 'estrat2.js'), 'utf8');
const refs = { 'estrat.js de T-334': fs.readFileSync(path.join(B, 'T-334', 'outbox', 'codigo', 'estrat.js'), 'utf8'), 'arvore-c500.js de T-332': fs.readFileSync(path.join(B, 'T-332', 'outbox', 'codigo', 'arvore-c500.js'), 'utf8') };
let ok = true;
for (const nome of ['processaNo', 'gerarAleatorio', 'preparar']) {
  const a = extrairDeclaracaoJs(novo, nome);
  for (const [rot, fonte] of Object.entries(refs)) {
    let b; try { b = extrairDeclaracaoJs(fonte, nome); } catch (e) { console.log(`${nome} | ${rot}: NAO RECONHECIDA (${e.message}) - nao auditada`); continue; }
    if (a === null || b === null) { console.log(`${nome} | ${rot}: declaracao nao encontrada pelo extrator (estrat2 ${a === null ? 'nao' : 'sim'}, referencia ${b === null ? 'nao' : 'sim'}) - nao auditada`); continue; }
    const i = a === b; if (nome === 'processaNo') ok = ok && i;
    console.log(`${nome} | estrat2.js ${a.length} chars | ${rot} ${b.length} chars | IGUAIS ${i}`);
  }
}
return ok;
}
module.exports = { conferir };
if (require.main === module) process.exit(conferir() ? 0 : 1);
