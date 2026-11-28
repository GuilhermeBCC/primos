// research-meta
// id: research.ferramentas.marcar-em-tarefa
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-28
// atualizado_em: 2026-11-28
"use strict";

// T-309 (Z-109 parte b, decisao do dono de 2026-11-27). A marca `em_tarefa` e a unica escrita em
// `research/oportunidades/` que o ciclo de TAREFAS faz, e tem UM texto so: antes vivia em
// `planejar.marcarEmTarefa`, e `tarefas.js create --oportunidade` precisaria de copia. Quem chama
// decide se pode marcar (estado de origem, tarefa em curso); esta funcao so ESCREVE, no mesmo
// ato, estado, `atualizado_em`, a marca no corpo e a linha do `.log.md`.
//
// POR QUE UM MODULO PROPRIO e nao `oportunidades.js`: `montar-contexto.js` calcula o fecho
// estatico de `require` de cada ferramenta que entra num bundle, e `tarefas.js` entra nos de
// quase todo papel. Com um require de `oportunidades.js` dentro de `tarefas.js`, o teste "OP-143, OP-196 e
// OP-213" falhou com `CONTEXT_UNRESOLVED: research/oportunidades/${name}.md — Wikilink sem
// arquivo`, porque o gabarito de `oportunidades.js:238` parece wikilink ao resolvedor. Este
// arquivo pesa menos e nao carrega nenhum gabarito de link.
//
// O texto nao se reescreve aqui sem olhar quem o le (Z-060): o prefixo "**Aceita pelo planejador
// em" e o rastro "Encaminhada para `T-NNN`" sao lidos por terceiros
// (evidencias/oportunidade-em-tarefa-sem-desfecho.js, planejar.test.js), e o ator entra DEPOIS da
// data de proposito. Z-033: a marca entra logo abaixo do titulo `## Decisao` e o resto do
// documento e preservado (a versao anterior descartava tudo abaixo do titulo, medido em OP-564,
// 2026-09-01). Z-038: titulo na ultima linha sem quebra final abre a propria linha.
// `origem` e a unica coluna que difere entre os chamadores (`planejar.js`, `tarefas.js create`).

const fs = require("node:fs");
const path = require("node:path");
const { dataLocal } = require("./metadata");
const { appendHistory } = require("./historico");

function marcarEmTarefa(arquivo, tarefaId, { ator, origem, data = dataLocal() } = {}) {
  let texto = fs.readFileSync(arquivo, "utf8");
  texto = texto.replace(/^estado: .*$/m, "estado: em_tarefa");
  texto = texto.replace(/^atualizado_em: .*$/m, `atualizado_em: ${data}`);
  const i = texto.search(/^## Decis[aã]o\s*$/m);
  const decisao = `\n**Aceita pelo planejador em ${data} por \`${ator}\`.** Encaminhada para \`${tarefaId}\`.\n`;
  if (i === -1) {
    texto = `${texto.replace(/\s*$/, "")}\n\n## Decisão\n${decisao}`;
  } else {
    const quebra = texto.indexOf("\n", i);
    const fim = quebra === -1 ? texto.length : quebra + 1;
    texto = texto.slice(0, fim) + (quebra === -1 ? "\n" : "") + decisao + texto.slice(fim);
  }
  fs.writeFileSync(arquivo, texto, "utf8");
  try {
    appendHistory(arquivo, {
      // O ator vai no motivo, e nao numa coluna nova: a tabela de `historico-de-arquivo.md` e
      // norma, e norma nao e do zelador (papeis/zelador.md secao 5). `tipo` e obrigatorio:
      // `appendHistory` nao tem padrao e gravava `tipo_mudanca: undefined`.
      motivo: `triada por ${ator}; aceita pelo planejador e encaminhada para ${tarefaId}; sem esta marca a oportunidade voltaria a ser candidata na proxima rodada`,
      tipo: "reclassificacao",
      papel: "planejador", origem, data,
    });
  } catch (error) {
    // historico ausente nao deve derrubar a criacao da tarefa (comportamento de planejar.js);
    // mas deixa de ser silencioso, como nos outros atos de `oportunidades.js`.
    console.error("[MARCAR-EM-TAREFA] historico nao registrado para " + path.basename(arquivo) + ": " + error.message);
  }
}

module.exports = { marcarEmTarefa };
