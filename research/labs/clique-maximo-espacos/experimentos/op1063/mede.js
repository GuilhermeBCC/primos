// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.op1063.mede
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-07
// atualizado_em: 2026-12-07
// Pré-carga de medição da OP-1063. Uso: node -r ./op1063/mede.js <script>, com LCG_DIR=<pasta experimentos/> e
// LCG_OUT=<arquivo json>. Não muda a semântica: troca "(X * 1103515245" por "(__lcg(X) * 1103515245" no fonte dos
// módulos de LCG_DIR ao compilar, e __lcg só conta e devolve X. Mede:
//   chamadas  — passos do congruencial;
//   fluxos    — trechos contínuos (o estado novo é f(anterior) por uma das três variantes do passo: "% 2^31",
//               ">>> 0", "& 0x7fffffff"); estado que não segue o anterior abre fluxo novo (nova semente);
//   repFluxo  — estados repetidos dentro do mesmo fluxo (o gerador deu a volta no ciclo sem re-semear);
//   maiorFluxo.
// Bloqueia escrita em disco. Grava o resumo em LCG_OUT a cada 1024 chamadas e no fim; para em LCG_T ms (padrão 60000)
// ou 3·10^6 chamadas ("parado"; o resumo vale até ali).
'use strict';
const Module = require('module'), fs = require('fs'), path = require('path');
const DIR = path.resolve(process.env.LCG_DIR), OUT = process.env.LCG_OUT;
const LIM_T = Number(process.env.LCG_T || 60000), LIM_N = 3e6, t0 = Date.now();
const escreve = fs.writeFileSync.bind(fs);
const F = [s => (s * 1103515245 + 12345) % 2147483648, s => (s * 1103515245 + 12345) >>> 0, s => (s * 1103515245 + 12345) & 0x7fffffff];
let n = 0, ant = null, fluxo = new Set(), repFluxo = 0, maiorFluxo = 0, tamFluxo = 0, fluxos = 0;
const grava = como => { if (OUT) escreve(OUT, JSON.stringify({ como, chamadas: n, repFluxo, maiorFluxo, fluxos, ms: Date.now() - t0 })); };
globalThis.__lcg = x => {
  n++;
  if (ant === null || !F.some(f => f(ant) === x)) { fluxo = new Set(); tamFluxo = 0; fluxos++; }
  if (fluxo.has(x)) repFluxo++; else fluxo.add(x);
  tamFluxo++; if (tamFluxo > maiorFluxo) maiorFluxo = tamFluxo; ant = x;
  if ((n & 1023) === 0) { grava('parcial'); if (Date.now() - t0 > LIM_T || n > LIM_N) { grava('parado'); feito = true; process.exit(0); } }
  return x;
};
let feito = false; // declarado antes do primeiro uso: __lcg só roda depois que o script começa
process.on('exit', () => { if (!feito) { feito = true; grava('fim'); } });
const orig = Module.prototype._compile;
Module.prototype._compile = function (src, file) {
  if (path.resolve(path.dirname(file)) === DIR) src = src.replace(/\(\s*([A-Za-z_$][\w$]*)\s*\*\s*1103515245/g, '(__lcg($1) * 1103515245');
  return orig.call(this, src, file);
};
const nada = function () { const cb = arguments[arguments.length - 1]; if (typeof cb === 'function') cb(null); };
for (const k of ['writeFileSync', 'appendFileSync', 'writeFile', 'appendFile']) fs[k] = nada;
fs.createWriteStream = () => ({ write() { return true; }, end(cb) { if (typeof cb === 'function') cb(); }, on() { return this; }, once() { return this; } });
