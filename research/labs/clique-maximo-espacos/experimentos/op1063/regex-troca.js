// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.op1063.regex-troca
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-08
// atualizado_em: 2026-12-08
// As duas formas do passo congruencial que op1063/troca.js troca pelo mulberry32, num módulo só, para que
// op1063/confere-troca.js confira a cobertura com as mesmas expressões. A forma "(s*1103515245+12345) >>> 0" NÃO é
// coberta (5 scripts, nenhum da classe A; ver o relatório de triagem §3).
'use strict';
const RA = /\(\s*([A-Za-z_$][\w$]*)\s*=\s*\(\s*\1\s*\*\s*1103515245\s*\+\s*12345\s*\)\s*%\s*2147483648\s*\)\s*\/\s*2147483648/g;
const RB = /([A-Za-z_$][\w$]*)\s*=\s*\(\s*\1\s*\*\s*1103515245\s*\+\s*12345\s*\)\s*%\s*2147483648\s*;\s*return\s+\1\s*\/\s*2147483648\s*;/g;
function troca(src) {
  let a = 0, b = 0;
  src = src.replace(RA, (m, v) => { a++; return `__mb(${v} = (${v} + 0x6D2B79F5) >>> 0)`; });
  src = src.replace(RB, (m, v) => { b++; return `${v} = (${v} + 0x6D2B79F5) >>> 0; return __mb(${v});`; });
  return { src, a, b, resto: (src.match(/1103515245/g) || []).length };
}
module.exports = { RA, RB, troca };
