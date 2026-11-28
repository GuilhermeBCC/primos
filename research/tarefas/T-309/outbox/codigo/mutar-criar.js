// research-meta
// id: research.tarefas.t-309.codigo.mutar-criar
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-28
// atualizado_em: 2026-11-28
//
// Mutantes das guardas novas de T-309; cada um deve fazer o teste T-309 FALHAR (os de planejar.js,
// o teste correspondente). Uso: T309_SCRATCH=<dir com t309/ (copia com os diffs aplicados) e edit/
// (versoes novas dos arquivos)> node mutar-criar.js
// Molde: research/tarefas/T-308/outbox/codigo/mutar-aceitar.js.
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const T = "research/ferramentas/tarefas.js";
const O = "research/ferramentas/marcar-em-tarefa.js";
const P = "research/ferramentas/planejar.js";
const TESTE_T309 = ["--test", "--test-name-pattern=T-309", "research/testes/operacao.test.js"];
const TESTE_PLANEJAR = ["--test", "research/testes/planejar.test.js"];

// [arquivo, nome, trecho original, trecho mutante, teste]
const mutantes = [
  [T, "sem checagem de formato do id", 'if (!/^OP-\\d{3,}$/.test(id)) throw taskError("OPORTUNIDADE_INVALIDA"', 'if (false) throw taskError("OPORTUNIDADE_INVALIDA"', TESTE_T309],
  [T, "sem exigir --ator", 'if (!quem || quem === "true") throw', 'if (false) throw', TESTE_T309],
  [T, "sem checagem de existencia", 'if (!op.arquivo) throw', 'if (false) throw', TESTE_T309],
  [T, "origem qualquer (sem checagem de estado)", 'if (!ORIGENS_DE_EM_TAREFA.has(op.estado)) {', 'if (false) {', TESTE_T309],
  [T, "sem_desfecho vira origem valida", 'new Set(["aberta", "aceita"])', 'new Set(["aberta", "aceita", "sem_desfecho"])', TESTE_T309],
  [T, "sem checagem de tarefa em curso", 'if (emCurso.length) {', 'if (false) {', TESTE_T309],
  [T, "tarefa terminal tambem trava a OP", 'emCurso: !TERMINAL.has(status)', 'emCurso: true', TESTE_T309],
  [T, "evento sem o vinculo", '...(oportunidade ? { oportunidade: oportunidade.id } : {}), classe,', 'classe,', TESTE_T309],
  [T, "OP nao e marcada", 'require("./marcar-em-tarefa.js").marcarEmTarefa(oportunidade.arquivo, id, {', 'void ({', TESTE_T309],
  [T, "falha na OP nao devolve o arquivo", 'if (opAntes) { try {', 'if (false) { try {', TESTE_T309],
  [T, "falha na OP nao desfaz a tarefa", 'fs.rmSync(directory, { recursive: true, force: true }); throw error;\n    }\n  } finally { releaseLease(allocatorDir', 'throw error;\n    }\n  } finally { releaseLease(allocatorDir', TESTE_T309],
  [O, "marca sem linha de historico", 'appendHistory(arquivo, {\n      // O ator vai no motivo', 'void ({\n      // O ator vai no motivo', TESTE_T309],
  [O, "marca nao avanca atualizado_em", 'texto = texto.replace(/^atualizado_em: .*$/m, `atualizado_em: ${data}`);\n  const i = texto.search', 'const i = texto.search', TESTE_T309],
  [O, "marca grava estado errado", 'texto.replace(/^estado: .*$/m, "estado: em_tarefa");', 'texto.replace(/^estado: .*$/m, "estado: aceita");', TESTE_T309],
  [O, "marca descarta o resto do documento", ' + decisao + texto.slice(fim);', ' + decisao;', TESTE_T309],
  [P, "planejar volta a ter o texto da marca copiado", '// T-309: o corpo (marca no corpo', '// **Aceita pelo planejador em (copia) T-309: o corpo (marca no corpo', TESTE_T309],
  [P, "planejar nao marca a OP", 'require("./marcar-em-tarefa").marcarEmTarefa(path.join(PROJECT_ROOT, op.caminho), tarefaId, { ator, origem: "planejar.js" });', 'void 0;', TESTE_PLANEJAR],
];

function rodar(S) {
  const linhas = [];
  for (const [arquivo, nome, de, para, args] of mutantes) {
    const alvo = path.join(S, "t309", arquivo);
    const original = fs.readFileSync(path.join(S, "edit", arquivo), "utf8");
    if (fs.readFileSync(alvo, "utf8") !== original) throw new Error(`${arquivo}: a copia nao e a versao nova`);
    const m = original.indexOf(de) < 0 ? null : original.replace(de, () => para);
    if (!m) { linhas.push({ nome, aplicado: false }); continue; }
    fs.writeFileSync(alvo, m);
    try {
      const r = spawnSync("node", args, { cwd: path.join(S, "t309"), encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
      const falhas = (r.stdout.match(/^ℹ fail (\d+)/m) || [])[1];
      linhas.push({ nome, arquivo, aplicado: true, falhas: Number(falhas), morto: falhas !== "0" && falhas !== undefined });
    } finally { fs.writeFileSync(alvo, original); }
  }
  const restaurado = mutantes.every(([arquivo]) => fs.readFileSync(path.join(S, "t309", arquivo), "utf8") === fs.readFileSync(path.join(S, "edit", arquivo), "utf8"));
  return { linhas, restaurado };
}

if (require.main === module) {
  const r = rodar(process.env.T309_SCRATCH);
  for (const l of r.linhas) console.log(l.aplicado ? `${l.morto ? "morto     " : "SOBREVIVEU"} | ${l.arquivo} | ${l.nome} | fail=${l.falhas}` : `MUTANTE NAO APLICADO: ${l.nome}`);
  console.log("restaurado:", r.restaurado);
  process.exitCode = r.linhas.every((l) => l.aplicado && l.morto) && r.restaurado ? 0 : 1;
}

module.exports = { rodar, mutantes };
