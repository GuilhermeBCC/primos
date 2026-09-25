// research-meta
// id: research.tarefas.T-199.codigo.comparar-suites
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-25
// atualizado_em: 2026-09-25
//
// T-199: compara duas saidas de `npm test` (reporter spec do node:test) teste a teste.
// Estado por linha: pass (✔), fail (✖), skip/todo (﹣). O nome e a linha sem o tempo final
// "(N.NNNms)" e sem o sufixo "# motivo"; nomes repetidos recebem indice de ocorrencia.
// Linhas de resumo de falhas (repetidas depois de "failing tests:") sao ignoradas.
// Uso: node comparar-suites.js <controle.txt> <tratamento.txt>
"use strict";
const fs = require("node:fs");

const MARCAS = { "✔": "pass", "✖": "fail", "﹣": "skip" };

function estados(texto) {
  const mapa = new Map();
  const vistos = new Map();
  for (const bruta of texto.replace(/\r\n/g, "\n").split("\n")) {
    if (/^\s*(✖\s+)?failing tests:/iu.test(bruta)) break;
    const m = /^(\s*)(✔|✖|﹣)\s+(.*)$/u.exec(bruta);
    if (!m) continue;
    const nome = m[3].replace(/\s+#\s.*$/, "").replace(/\s*\([\d.]+m?s\)\s*$/, "").trim();
    const chave0 = `${m[1].length}|${nome}`;
    const n = (vistos.get(chave0) || 0) + 1; vistos.set(chave0, n);
    mapa.set(n > 1 ? `${chave0}#${n}` : chave0, MARCAS[m[2]]);
  }
  return mapa;
}

function contar(mapa) {
  const c = { total: mapa.size, pass: 0, fail: 0, skip: 0 };
  for (const e of mapa.values()) c[e] += 1;
  return c;
}

function comparar(a, b) {
  const mudancas = [];
  for (const k of new Set([...a.keys(), ...b.keys()])) {
    const ea = a.get(k) || "ausente"; const eb = b.get(k) || "ausente";
    if (ea !== eb) mudancas.push({ teste: k, controle: ea, tratamento: eb });
  }
  return mudancas;
}

module.exports = { estados, contar, comparar };

if (require.main === module) {
  const [ctl, trt] = process.argv.slice(2);
  if (!ctl || !trt) { console.error("uso: <controle.txt> <tratamento.txt>"); process.exit(2); }
  const a = estados(fs.readFileSync(ctl, "utf8")); const b = estados(fs.readFileSync(trt, "utf8"));
  console.log(JSON.stringify({ controle: contar(a), tratamento: contar(b), mudancas: comparar(a, b) }, null, 2));
}
