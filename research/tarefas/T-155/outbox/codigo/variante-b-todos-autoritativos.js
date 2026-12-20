#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-155.variante-b-todos-autoritativos
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-06
// atualizado_em: 2026-12-20
"use strict";

// VARIANTE B de `deduplicarChunks`, MEDIDA E NAO ADOTADA na reentrega de T-155 (2026-10-06).
//
// Difere da adotada (`indexar-corpus.js`/`medir-dedup-t155.js`, variante A) num ponto so:
// com decisao de fase no grupo, sobrevivem TODOS os lados autoritativos decididos, e nao um
// por digest. Satisfaz o criterio literal de OP-738 (nenhum `mantido` declarado fora dos
// sobreviventes), mas guarda o mesmo texto mais de uma vez — deixa de ser deduplicacao por
// digest, que e o objetivo da tarefa — e a reducao de chunks cai abaixo do limiar de 30 %
// do criterio de morte 1 no corpus medido. Os numeros estao em
// `tabelas/instrumentacao-variante-b.json`, gerados por:
//   node instrumentar-sobrevivente-t155.js variante-b variante-b-todos-autoritativos.js
// Guardada para que a comparacao A x B seja regeneravel, nao para ser promovida.
//
// Reentrega 2 (2026-12-20): a declaracao passa a percorrer a LISTA de registros por
// `origem_legada` e a procurar o lado legado por `nomeCanonico` (parametro injetado por
// `instrumentar-sobrevivente-t155.js`, que compila so a declaracao), exatamente como a variante A,
// para que a comparacao A x B continue sendo "um sobrevivente por digest x todos os autoritativos".

const crypto = require("node:crypto");
const path = require("node:path");
const { nomeCanonico } = require(path.resolve(__dirname, "../../../../..", "lib/legado.js"));
function sha256(v) { return crypto.createHash("sha256").update(v).digest("hex"); }

function deduplicarChunks(chunks, indices) {
  const grupos = new Map();
  for (const chunk of chunks) {
    const hash = sha256(chunk.texto);
    if (!grupos.has(hash)) grupos.set(hash, []);
    grupos.get(hash).push(chunk);
  }
  const mantidos = [];
  const porFase = [];
  let removidosGenericos = 0;
  let gruposComDuplicata = 0;
  let gruposComMaisDeUmAutoritativo = 0;
  for (const [hash, grupo] of grupos) {
    if (grupo.length === 1) { mantidos.push(grupo[0]); continue; }
    gruposComDuplicata += 1;
    const porArquivo = new Map(grupo.map((chunk) => [chunk.arquivo, chunk]));
    const descartados = new Set();
    const autoritativos = new Set();
    for (const [arquivo, chunk] of porArquivo) {
      for (const registro of indices.porLegado.get(nomeCanonico(arquivo)) || []) {
        if (descartados.has(chunk)) break;
        const par = porArquivo.get(registro.destino);
        if (!par || descartados.has(par)) continue;
        const ladoAutoritativo = registro.origem_atual === "research" ? par : chunk;
        const perdedor = ladoAutoritativo === chunk ? par : chunk;
        descartados.add(perdedor);
        autoritativos.add(ladoAutoritativo);
        porFase.push({
          entidade: registro.entidade,
          fase: registro.fase,
          sha256_texto: hash,
          mantido: ladoAutoritativo.arquivo,
          removido: perdedor.arquivo,
        });
      }
    }
    // T-155 reentrega (RC-T-155, OP-738): com decisao de fase no grupo, sobrevivem os lados
    // autoritativos decididos — todos eles, na ordem do grupo — e nunca um terceiro membro
    // alheio a `propriedade.md`. Um so sobrevivente nao basta: o mesmo texto pode ser par de
    // VARIAS entidades, cada uma com o seu lado autoritativo, e manter so um faria o
    // `mantido` declarado das outras mentir. Sem decisao de fase, o generico de antes:
    // sobrevive o primeiro na ordem de `listarArquivos()` (alfabetica, deterministica).
    const restantes = grupo.filter((chunk) => !descartados.has(chunk));
    const sobreviventes = autoritativos.size > 0
      ? restantes.filter((chunk) => autoritativos.has(chunk))
      : [restantes[0]];
    if (sobreviventes.length > 1) gruposComMaisDeUmAutoritativo += 1;
    for (const chunk of sobreviventes) mantidos.push(chunk);
    removidosGenericos += restantes.length - sobreviventes.length;
  }
  return {
    chunks: mantidos,
    chunksAntes: chunks.length,
    chunksDepois: mantidos.length,
    gruposComDuplicata,
    gruposComMaisDeUmAutoritativo,
    porFase,
    removidosPorFase: porFase.length,
    removidosGenericos,
  };
}

module.exports = { deduplicarChunks };

if (require.main === module) {
  process.stdout.write("variante B: so exporta deduplicarChunks; meca com instrumentar-sobrevivente-t155.js\n");
}
