// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.op1063.troca
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-07
// atualizado_em: 2026-12-07
// Pré-carga da triagem da OP-1063 (gerador congruencial defeituoso). Uso: node -r ./op1063/troca.js <script>, com
// LCG_DIR=<pasta experimentos/>. Troca, ao compilar e sem tocar no arquivo, o passo congruencial em ponto flutuante
// pelo mulberry32 nos módulos de LCG_DIR. As duas formas do passo que aparecem nos scripts:
//   (V = (V * 1103515245 + 12345) % 2147483648) / 2147483648          -> __mb(V = (V + 0x6D2B79F5) >>> 0)
//   V = (V * 1103515245 + 12345) % 2147483648; return V / 2147483648;   -> V = (V + 0x6D2B79F5) >>> 0; return __mb(V);
// A semente inicial do script é mantida. LCG_SALT=k desloca a entrada do hash (equivale a outra semente inicial),
// para medir a variação entre sementes. LCG_SEMOMEGA=1 troca, em teto-limiar.js, o ω fixo no código dos casos
// sorteados (calculado para os grafos do gerador antigo) por null, para o script calcular ω nos grafos novos.
// Bloqueia escrita em disco, para não regravar saídas registradas. Escreve no stderr quantas trocas fez e se sobrou
// ocorrência do multiplicador sem troca ("resto").
'use strict';
const Module = require('module'), fs = require('fs'), path = require('path');
const DIR = path.resolve(process.env.LCG_DIR), SAL = (Math.imul(Number(process.env.LCG_SALT || 0), 0x9E3779B9)) >>> 0;
globalThis.__mb = a => { let z = (a + SAL) >>> 0; z = Math.imul(z ^ (z >>> 15), z | 1); z ^= z + Math.imul(z ^ (z >>> 7), z | 61); return ((z ^ (z >>> 14)) >>> 0) / 4294967296; };
const RA = /\(\s*([A-Za-z_$][\w$]*)\s*=\s*\(\s*\1\s*\*\s*1103515245\s*\+\s*12345\s*\)\s*%\s*2147483648\s*\)\s*\/\s*2147483648/g;
const RB = /([A-Za-z_$][\w$]*)\s*=\s*\(\s*\1\s*\*\s*1103515245\s*\+\s*12345\s*\)\s*%\s*2147483648\s*;\s*return\s+\1\s*\/\s*2147483648\s*;/g;
const orig = Module.prototype._compile;
Module.prototype._compile = function (src, file) {
  if (path.resolve(path.dirname(file)) === DIR) {
    let a = 0, b = 0;
    src = src.replace(RA, (m, v) => { a++; return `__mb(${v} = (${v} + 0x6D2B79F5) >>> 0)`; });
    src = src.replace(RB, (m, v) => { b++; return `${v} = (${v} + 0x6D2B79F5) >>> 0; return __mb(${v});`; });
    if (process.env.LCG_SEMOMEGA) { let q = 0; src = src.replace(/(aleatorio\(\d+, [\d.]+, [^)]+\)), \d+\]/g, (m, x) => { q++; return x + ', null]'; }); process.stderr.write(`[troca] omega fixo trocado por null em ${q} casos\n`); }
    const resto = (src.match(/1103515245/g) || []).length;
    process.stderr.write(`[troca] ${path.basename(file)} formaA=${a} formaB=${b} resto=${resto}\n`);
  }
  return orig.call(this, src, file);
};
const nada = function () { const cb = arguments[arguments.length - 1]; if (typeof cb === 'function') cb(null); };
for (const k of ['writeFileSync', 'appendFileSync', 'writeFile', 'appendFile']) fs[k] = nada;
fs.createWriteStream = () => ({ write() { return true; }, end(cb) { if (typeof cb === 'function') cb(); }, on() { return this; }, once() { return this; } });
