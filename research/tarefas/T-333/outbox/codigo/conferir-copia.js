// research-meta
// id: research.tarefas.t-333.outbox.codigo.conferir-copia
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-21
// atualizado_em: 2026-12-21
// Confere, pelo extrator canonico, que processaNo de sonda.js e byte a byte o de arvore-c500.js de T-332 (copia do bundle).
function conferir() {
const fs = require('fs'), path = require('path');
const { extrairDeclaracaoJs } = require('../../bundle/arquivos/research/ferramentas/extrair-declaracao-js.js');
const orig = fs.readFileSync(path.join(__dirname, '..', '..', 'bundle', 'arquivos', 'research', 'tarefas', 'T-332', 'outbox', 'codigo', 'arvore-c500.js'), 'utf8');
const nova = fs.readFileSync(path.join(__dirname, 'sonda.js'), 'utf8');
const a = extrairDeclaracaoJs(orig, 'processaNo'), b = extrairDeclaracaoJs(nova, 'processaNo');
console.log('processaNo original', a === null || a === undefined ? 'NAO ACHADO' : `${String(a.texto ?? a).length} chars`, '| copia', b === null || b === undefined ? 'NAO ACHADO' : `${String(b.texto ?? b).length} chars`, '| IGUAIS', JSON.stringify(a) === JSON.stringify(b));
}
module.exports = { conferir };
if (require.main === module) conferir();
