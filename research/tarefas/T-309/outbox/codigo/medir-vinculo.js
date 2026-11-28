// research-meta
// id: research.tarefas.t-309.codigo.medir-vinculo
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-28
// atualizado_em: 2026-11-28
//
// Mede, sobre a raiz de uma copia (com o diff de T-309 aplicado): (a) quantas tarefas ja carregam o
// campo `oportunidade` no primeiro evento `tarefa.criada` (a premissa da guarda de "tarefa em
// curso" e que, ate T-309, nenhuma carrega); (b) o custo da varredura que `create --oportunidade`
// faz (`tarefasVinculadasA`), em ms de parede. Uso: node medir-vinculo.js <raiz-da-copia>
"use strict";
const fs = require("node:fs");
const path = require("node:path");

function medirVinculo(raizArg) {
  const raiz = path.resolve(raizArg || ".");
  const { tarefasVinculadasA } = require(path.join(raiz, "research", "ferramentas", "tarefas.js"));
  const { parseMarkdownFile } = require(path.join(raiz, "research", "ferramentas", "metadata.js"));
  const base = path.join(raiz, "research", "tarefas");
  const pastas = fs.readdirSync(base).filter((n) => /^T-\d{3,}$/.test(n));
  let comCampo = 0, semEvento1 = 0;
  for (const nome of pastas) {
    const pasta = path.join(base, nome, "eventos");
    const primeiro = fs.existsSync(pasta) ? fs.readdirSync(pasta).sort()[0] : null;
    if (!primeiro) { semEvento1 += 1; continue; }
    const meta = parseMarkdownFile(path.join(pasta, primeiro)).metadata || {};
    if (meta.oportunidade !== undefined) comCampo += 1;
  }
  const t0 = process.hrtime.bigint();
  const achadas = tarefasVinculadasA("research/tarefas", "OP-1");
  const ms = Number(process.hrtime.bigint() - t0) / 1e6;
  return { raiz, tarefas_varridas: pastas.length, sem_primeiro_evento: semEvento1, com_campo_oportunidade_no_primeiro_evento: comCampo, vinculadas_a_OP_1: achadas.length, varredura_ms: Math.round(ms) };
}

if (require.main === module) console.log(JSON.stringify(medirVinculo(process.argv[2])));

module.exports = { medirVinculo };
