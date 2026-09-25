#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-202.outbox.codigo.propriedade-dominio
// tipo_documento: evidencia.codigo
// estado_documental: final
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico
// criado_em: 2026-09-25
// atualizado_em: 2026-09-25
// Uso (da raiz do repositorio):
//   T202_USE_COPY=1 node -r ./research/tarefas/T-202/outbox/codigo/usar-copia.js research/tarefas/T-202/outbox/codigo/propriedade-dominio.js
"use strict";
// Propriedade nos dois sentidos, sobre a copia da outbox (injetada por usar-copia.js):
// (a) todo pai: nomearSubator(pai) != null  <=>  pai em ^[a-z0-9][a-z0-9-]*$/i e sem ^sub-/i
// (b) todo nome cunhado passa em ehNomeDeSubator
// (c) nenhum ator sem prefixo sub- passa em ehNomeDeSubator
const path = require("node:path");
function verificar() {
const d = require(path.resolve(__dirname, "../../../../../research/ferramentas/despertar.js"));
const root = "research/tarefas/nao-existe";
const ALF = "abcdefghijklmnopqrstuvwxyzABCZ0123456789-_./ ";
let seed = 20260925; const rnd = () => (seed = (seed * 1103515245 + 12345) >>> 0) / 2 ** 32;
const DOM = /^[a-z0-9][a-z0-9-]*$/i;
let n = 0, gerados = 0, nulos = 0, violA = [], violB = [], violC = [];
for (let k = 0; k < 200000; k++) {
  const len = 1 + Math.floor(rnd() * 10);
  let pai = ""; for (let i = 0; i < len; i++) pai += ALF[Math.floor(rnd() * ALF.length)];
  if (rnd() < 0.1) pai = (rnd() < 0.5 ? "sub-" : "SUB-") + pai;
  n++;
  const g = d.nomearSubator(root, pai);
  const esperado = DOM.test(pai) && !/^sub-/i.test(pai);
  if ((g !== null) !== esperado) violA.push(pai);
  if (g !== null) { gerados++; if (!d.ehNomeDeSubator(g)) violB.push(g); } else nulos++;
  if (!/^sub-/i.test(pai) && d.ehNomeDeSubator(pai)) violC.push(pai);
}
const sonda = { agente_1: d.nomearSubator(root, "agente_1"), codex: d.nomearSubator(root, "codex-ator-d") };
return { comando: "T202_USE_COPY=1 node -r ./research/tarefas/T-202/outbox/codigo/usar-copia.js research/tarefas/T-202/outbox/codigo/propriedade-dominio.js", pais: n, gerados, nulos,
  violacoes_a: violA.length, violacoes_b: violB.length, violacoes_c: violC.length, exemplos: { a: violA.slice(0, 5), b: violB.slice(0, 5), c: violC.slice(0, 5) }, sonda };
}
module.exports = { verificar };
if (require.main === module) { const r = verificar(); console.log(JSON.stringify(r, null, 2)); if (r.violacoes_a || r.violacoes_b || r.violacoes_c) process.exitCode = 1; }
