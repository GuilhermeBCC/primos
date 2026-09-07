#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-167.procurar-refutadores
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-07
// atualizado_em: 2026-09-07
"use strict";

// T-167, CRITERIO DE MORTE 2: procura MECANICA pelos tres refutadores do enunciado de OP-651.
// Achar qualquer um deles encerra o item por engano de premissa, e isso e desfecho legitimo —
// entao este script procura de verdade, e nao so confirma o que a oportunidade ja disse.
//
//   (a) ESCRITA: algum caminho que ESCREVA em `research/oportunidades/` a partir de uma
//       transicao de tarefa. Instrumento: toda chamada de escrita de arquivo em todo `.js` do
//       projeto (fora de node_modules), com o alvo textual analisado; mais a lista de arquivos
//       que sequer citam o diretorio.
//   (b) PORTAO: algum `throw` cuja condicao envolva estado de oportunidade numa transicao
//       terminal de tarefa. Instrumento: todo lancamento de erro em `tarefas.js` com a janela
//       de 12 linhas acima, filtrada por mencao a oportunidade.
//   (c) VARREDURA: alguma varredura de alcance geral que FALHE por causa do par. Instrumento:
//       execucao real de `research/ferramentas/validar.js` (o que `npm run research:preflight`
//       roda) e classificacao de cada `issue` devolvida.
//
// Rodar: `node research/tarefas/T-167/outbox/codigo/procurar-refutadores.js`. Somente-leitura.

const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..", "..", "..", "..");
const RE_ESCRITA = /\b(writeFileSync|appendFileSync|writeAtomic|createWriteStream|renameSync|rmSync|unlinkSync|cpSync|copyFileSync|mkdirSync)\s*\(/g;

function listarJs(dir, acc = []) {
  for (const nome of fs.readdirSync(dir, { withFileTypes: true })) {
    if (nome.name === "node_modules" || nome.name === ".git") continue;
    const p = path.join(dir, nome.name);
    if (nome.isDirectory()) listarJs(p, acc);
    else if (nome.name.endsWith(".js")) acc.push(p);
  }
  return acc;
}

function rel(p) { return path.relative(PROJECT_ROOT, p).split(path.sep).join("/"); }

function refutadorA() {
  const arquivos = listarJs(PROJECT_ROOT);
  const citamDiretorio = [], escritasSuspeitas = [];
  let totalEscritas = 0;
  for (const arquivo of arquivos) {
    const texto = fs.readFileSync(arquivo, "utf8");
    const cita = /oportunidades/.test(texto);
    if (cita) citamDiretorio.push(rel(arquivo));
    const linhas = texto.split(/\r?\n/);
    for (let i = 0; i < linhas.length; i += 1) {
      RE_ESCRITA.lastIndex = 0;
      if (!RE_ESCRITA.test(linhas[i])) continue;
      totalEscritas += 1;
      // Janela de 3 linhas: a expressao de caminho quase sempre esta na propria linha ou logo
      // acima (variavel `arquivo`/`base` montada por `path.join`).
      const janela = linhas.slice(Math.max(0, i - 3), i + 2).join("\n");
      if (/oportunidades/.test(janela)) {
        escritasSuspeitas.push({ arquivo: rel(arquivo), linha: i + 1, trecho: linhas[i].trim().slice(0, 200) });
      }
    }
  }
  return { arquivos_js_varridos: arquivos.length, chamadas_de_escrita_no_projeto: totalEscritas, arquivos_que_citam_o_diretorio: citamDiretorio, escritas_com_oportunidades_na_janela: escritasSuspeitas };
}

function refutadorB() {
  const arquivo = path.join(PROJECT_ROOT, "research", "ferramentas", "tarefas.js");
  const linhas = fs.readFileSync(arquivo, "utf8").split(/\r?\n/);
  const lancamentos = [];
  for (let i = 0; i < linhas.length; i += 1) {
    const m = linhas[i].match(/throw\s+taskError\(\s*"([A-Z_]+)"/);
    if (!m) continue;
    const janela = linhas.slice(Math.max(0, i - 12), i + 1).join("\n");
    lancamentos.push({
      codigo: m[1],
      linha: i + 1,
      cita_oportunidade_na_janela: /oportunidade|OP-/i.test(janela),
      cita_terminal_na_janela: /TERMINAL|concluida|falhou|cancelada/.test(janela),
    });
  }
  const comOportunidade = lancamentos.filter((l) => l.cita_oportunidade_na_janela);
  return {
    total_de_lancamentos_em_tarefas_js: lancamentos.length,
    lancamentos_que_citam_oportunidade: comOportunidade,
    lancamentos_que_citam_oportunidade_E_terminal: comOportunidade.filter((l) => l.cita_terminal_na_janela),
  };
}

function refutadorC() {
  const r = spawnSync(process.execPath, [path.join(PROJECT_ROOT, "research", "ferramentas", "validar.js")], { cwd: PROJECT_ROOT, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  const saida = `${r.stdout || ""}${r.stderr || ""}`;
  const linhas = saida.split(/\r?\n/).filter((l) => l.trim());
  const sobreOPorTarefa = linhas.filter((l) => /em_tarefa/.test(l) || (/oportunidade/i.test(l) && /\bT-\d{3,}\b/.test(l)));
  return {
    comando: "node research/ferramentas/validar.js (o que npm run research:preflight executa)",
    exit: r.status,
    linhas_de_saida: linhas.length,
    primeiras_linhas: linhas.slice(0, 12),
    linhas_sobre_o_par_oportunidade_x_tarefa: sobreOPorTarefa,
  };
}

function main() {
  const t0 = Date.now();
  const saida = {
    medido_em: new Date().toISOString(),
    medidor: "research/tarefas/T-167/outbox/codigo/procurar-refutadores.js (agente-2, T-167, criterio de morte 2)",
    refutador_a_escrita_automatica: refutadorA(),
    refutador_b_portao: refutadorB(),
    refutador_c_varredura_geral: refutadorC(),
  };
  saida.duracao_ms = Date.now() - t0;
  console.log(JSON.stringify(saida, null, 2));
  return 0;
}

if (require.main === module) process.exitCode = main();
module.exports = { main, refutadorA, refutadorB, refutadorC };
