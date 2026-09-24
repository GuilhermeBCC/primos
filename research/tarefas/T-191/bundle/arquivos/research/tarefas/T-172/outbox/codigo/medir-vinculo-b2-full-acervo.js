#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-172.medir-vinculo-b2-full-acervo
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-17
// atualizado_em: 2026-09-17
"use strict";

// T-172, medicao propria (agente-2, etapa 1), pre-registrada em outbox/resultado.md secao 0
// ANTES de rodar. Mede, sobre TODO o acervo de oportunidades vivo (qualquer estado, nao so
// `em_tarefa`/`encerrada` como o medidor de producao filtra), a diferenca entre:
//
//   REGEX_ANTIGA — a que roda hoje em producao, `research/evidencias/oportunidade-em-tarefa-
//   -sem-desfecho.js` funcao `vinculosPorCarimbo` (linhas 95-100): SEM tolerancia a grifo, e
//   com uma segunda forma so-minuscula para o `.log.md` (bug proprio, medido aqui tambem).
//
//   RE_B2 — a candidata ja medida e congelada em
//   `research/tarefas/T-167/outbox/codigo/medir-orfas-v2.js` (T-167, concluida, imutavel):
//   tolera negrito/itálico (`**`, `_`), crase, e a redacao "Tarefa derivada:".
//
// Escopo do porque este script existe FORA de `research/evidencias/`: aquele arquivo e
// evidencia datada (`tipo_documento: evidencia.codigo`) e a propria T-170, mesmo ator,
// decidiu NAO edita-lo (RES-T-170 secao 12.2) porque ele e "escrito para medir o mundo ANTES
// do conserto" e "este script e evidencia e tem de continuar rodando igual mesmo que a
// ferramenta mude depois" (comentario original, linhas 32-33 do proprio arquivo). Este script
// NAO edita aquele arquivo; reproduz as duas regexes por leitura direta do texto-fonte
// (publicado abaixo) para medir a diferenca sem tocar em nada fora da outbox desta tarefa.
//
// Rodar: `node research/tarefas/T-172/outbox/codigo/medir-vinculo-b2-full-acervo.js [--verboso]`
// Somente-leitura.

const fs = require("node:fs");
const path = require("node:path");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..", "..", "..", "..");
const DIR_OPS = path.join(PROJECT_ROOT, "research", "oportunidades");
const DIR_TAREFAS = path.join(PROJECT_ROOT, "research", "tarefas");

// Copiada literalmente do arquivo de producao (linhas 97-98), sem tocar nele.
const REGEX_ANTIGA_CORPO = /[Ee]ncaminhada para\s*`?(T-\d{3,})`?/g;
const REGEX_ANTIGA_LOG = /encaminhada para\s*`?(T-\d{3,})`?/g; // sem [Ee]: bug proprio, medido abaixo

// Copiada literalmente de medir-orfas-v2.js (T-167, concluida), constante RE_B2.
const RE_B2 = /(?:[Ee]ncaminhad[ao]s? para|[Tt]arefas? derivadas?:?)\s*[*_`\s]{0,6}(T-\d{3,})/g;

function campo(texto, chave) {
  const m = texto.match(new RegExp(`^${chave}:[ \\t]*(.*)$`, "m"));
  return m ? m[1].trim() : null;
}

function lerOportunidades() {
  const ops = [];
  for (const nome of fs.readdirSync(DIR_OPS)) {
    if (!/^OP-\d+-.*\.md$/.test(nome) || nome.endsWith(".log.md")) continue;
    const arquivo = path.join(DIR_OPS, nome);
    const texto = fs.readFileSync(arquivo, "utf8");
    const logArquivo = arquivo.replace(/\.md$/, ".log.md");
    ops.push({
      id: campo(texto, "id"),
      arquivo: path.relative(PROJECT_ROOT, arquivo).split(path.sep).join("/"),
      estado: campo(texto, "estado"),
      texto,
      log: fs.existsSync(logArquivo) ? fs.readFileSync(logArquivo, "utf8") : "",
    });
  }
  return ops.sort((a, b) => String(a.id).localeCompare(String(b.id)));
}

function tarefasExistentes() {
  const set = new Set();
  if (!fs.existsSync(DIR_TAREFAS)) return set;
  for (const nome of fs.readdirSync(DIR_TAREFAS)) if (/^T-\d{3,}$/.test(nome)) set.add(nome);
  return set;
}

function casar(regexBase, texto) {
  const out = new Set();
  for (const m of texto.matchAll(new RegExp(regexBase.source, regexBase.flags))) out.add(m[1]);
  return out;
}

function main(argv) {
  const verboso = argv.includes("--verboso");
  const ops = lerOportunidades();
  const tarefasVivas = tarefasExistentes();

  const linhas = [];
  for (const op of ops) {
    const antiga = new Set([...casar(REGEX_ANTIGA_CORPO, op.texto), ...casar(REGEX_ANTIGA_LOG, op.log)]);
    const nova = new Set([...casar(RE_B2, op.texto), ...casar(RE_B2, op.log)]);
    const soNova = [...nova].filter((t) => !antiga.has(t));
    if (antiga.size === 0 && nova.size === 0) continue; // sem carimbo nenhum: fora do universo medido
    linhas.push({ id: op.id, estado: op.estado, arquivo: op.arquivo, antiga: [...antiga].sort(), nova: [...nova].sort(), so_nova: soNova.sort() });
  }

  const comCarimbo = linhas.length;
  const alcanceAntiga = linhas.filter((l) => l.antiga.length > 0).length;
  const alcanceNova = linhas.filter((l) => l.nova.length > 0).length;
  const recuperadas = linhas.filter((l) => l.so_nova.length > 0);

  // Criterio de morte, ramo 2: a regex nova NAO pode casar T-NNN inexistente em nenhum
  // documento do acervo (universo = todo OP com carimbo, corpo + log).
  const falsosPositivos = [];
  for (const l of linhas) for (const t of l.nova) if (!tarefasVivas.has(t)) falsosPositivos.push({ id: l.id, tarefa_inexistente: t });

  const saida = {
    medido_em: new Date().toISOString(),
    medidor: "research/tarefas/T-172/outbox/codigo/medir-vinculo-b2-full-acervo.js (agente-2, T-172, etapa 1)",
    universo: "todo OP-*.md do acervo (qualquer estado) cujo corpo ou .log.md contem carimbo reconhecido por REGEX_ANTIGA ou RE_B2",
    total_oportunidades_no_acervo: ops.length,
    com_carimbo_reconhecido_por_alguma_regex: comCarimbo,
    alcance: {
      regex_antiga_producao: alcanceAntiga,
      re_b2_candidata: alcanceNova,
      formula: `${alcanceNova} de ${comCarimbo} (candidata) vs ${alcanceAntiga} de ${comCarimbo} (producao)`,
    },
    recuperadas_por_b2: recuperadas.map((l) => ({ id: l.id, estado: l.estado, so_nova: l.so_nova })),
    falsos_positivos_re_b2: falsosPositivos,
    criterio_de_morte_ramo_2: falsosPositivos.length === 0 ? "PASSOU: RE_B2 nao casou nenhum T-NNN inexistente" : "FALHOU",
  };
  if (verboso) saida.detalhe = linhas;
  console.log(JSON.stringify(saida, null, 2));
  return falsosPositivos.length === 0 ? 0 : 1;
}

if (require.main === module) process.exitCode = main(process.argv.slice(2));
module.exports = { main, REGEX_ANTIGA_CORPO, REGEX_ANTIGA_LOG, RE_B2 };
