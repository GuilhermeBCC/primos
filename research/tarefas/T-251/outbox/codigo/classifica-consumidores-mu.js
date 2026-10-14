#!/usr/bin/env node
"use strict";
// T-251: re-busca dos consumidores do mu_linear 0,12652340 e classificacao por superficie.
// Uso: node classifica-consumidores-mu.js <saida.csv> <saida-busca.json>
// Motor e denominador vem de busca-literal.js (nenhum grep cru). Regras de classe: tabela REGRAS,
// lidas de FONTES-E-ESCRITA.md (secoes 2, 7, 8, 9) e da allowlist de sobrepor-nota.js.
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const ROOT = path.resolve(__dirname, "..", "..", "..", "..", "..");
const CONTROLE = "fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_2026-05-17.md";

// classe: nota | relacao | nada | legado-sem-reescrita | congelado
const REGRAS = [
  [/(^|\/)bundle(-anterior-s1)?\//, "congelado", "copia em bundle; nao se edita (OP-926)"],
  [/^fontes-legadas\//, "legado-sem-reescrita", "FONTES-E-ESCRITA s2 (legado: apenas overlay/relacao); coberto pela nota na linhagem PSQ"],
  [/^research\/linhagens\/psq\/PSQ-resultados-m2-ec-logdetrend-2026-05-17\.md$/, "nota", "superficie viva da allowlist de sobrepor-nota.js; nota T-248 JA aplicada (log entrada 3)"],
  [/^research\/avaliacoes\/fluxo-ciencia-2026-09-07\//, "relacao", "saida bruta datada (evidencia.saida_bruta); fora da allowlist de nota"],
  [/^research\/oportunidades\/OP-(318|913)-/, "relacao", "OP = registro historico datado; relacao registrada em OP-926"],
  [/^research\/oportunidades\/OP-(926|927)-/, "nada", "cadeia da errata: cita o numero para corrigi-lo; OP-926 e o lugar da relacao"],
  [/^research\/revisoes\/RC-T-(087|089|090|096)-/, "relacao", "parecer = registro historico datado"],
  [/^research\/revisoes\/RC-T-(239|245)-/, "nada", "parecer que ja e a fonte da errata (cita o numero para corrigi-lo)"],
  [/^research\/tarefas\/T-(087|089|090|093|096|104)\//, "relacao", "tarefa/saida datada (T-104 bloqueada; as demais concluidas); classe por tarefa"],
  [/^research\/tarefas\/T-239\//, "nada", "T-239 e a fonte da classificacao 'afetado'; cita o numero para corrigi-lo"],
  [/^research\/tarefas\/T-(245|248|250|251)\//, "nada", "cadeia da errata (mede/aplica/re-mede/classifica)"],
];

function classe(f) { for (const [rx, c, m] of REGRAS) if (rx.test(f)) return [c, m]; return ["NAO_CLASSIFICADO", "sem regra"]; }

function main(argv = process.argv.slice(2)) {
  const [csv, json] = argv;
  if (!csv || !json) { console.error("uso: classifica-consumidores-mu.js <saida.csv> <saida-busca.json>"); return 2; }
  const args = ["research/ferramentas/busca-literal.js", "buscar", "--termo", "0.1265234", "--termo", "0,1265234", "--termo", "0.12652", "--termo", "0,12652",
    "--em", "research", "--em", "fontes-legadas", "--em", "artigos", "--em", "public", "--controle", `0.12652::${CONTROLE}`, "--permitir-ilegiveis", "--max-hits", "5000"];
  const out = execFileSync("node", args, { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 28 });
  fs.writeFileSync(json, out);
  const j = JSON.parse(out);
  const por = new Map();
  for (const h of j.hits) { if (!por.has(h.arquivo)) por.set(h.arquivo, []); por.get(h.arquivo).push(h.linha); }
  const linhas = ["arquivo;classe;linhas_com_hit;motivo"];
  const cont = {};
  for (const f of [...por.keys()].sort()) {
    const [c, m] = classe(f); cont[c] = (cont[c] || 0) + 1;
    linhas.push([f, c, [...new Set(por.get(f))].slice(0, 8).join("+"), m].join(";"));
  }
  fs.writeFileSync(csv, linhas.join("\n") + "\n");
  console.log(JSON.stringify({ motor: j.motor, versao: j.motor_versao, varridos: j.arquivos_varridos, ilegiveis: j.arquivos_ilegiveis.length, linhas_divergentes: j.linhas_divergentes, total_hits: j.total_hits, arquivos_com_hit: por.size, por_classe: cont, controle_reencontrado: por.has(CONTROLE) }, null, 2));
  return 0;
}
if (require.main === module) process.exitCode = main();
module.exports = { main, classe, REGRAS };
