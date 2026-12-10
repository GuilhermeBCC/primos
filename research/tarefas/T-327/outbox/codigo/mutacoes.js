// Matriz de mutacoes de T-327: reverte UM trecho do conserto por vez numa arvore enxuta e roda o teste novo.
// Uso: node mutacoes.js <arvore-enxuta> > saida
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

let raiz = null;
const F = (p) => path.join(raiz, p);
const OP = "research/ferramentas/oportunidades.js";
const VA = "research/ferramentas/validar.js";
const DE = "research/ferramentas/despertar.js";
const RE = "research/ferramentas/retrospectiva.js";
const SC = "research/schemas/oportunidade.schema.md";

const mutacoes = [
  ["M01 STATES sem arquivada", OP, 'const STATES = new Set(["aberta", "aceita", "em_tarefa", "sem_desfecho", "recusada", "arquivada", "encerrada"]);', 'const STATES = new Set(["aberta", "aceita", "em_tarefa", "sem_desfecho", "recusada", "encerrada"]);'],
  ["M02 fila sem a secao Arquivadas", OP, '    ...section("Arquivadas (o alvo ou a premissa deixou de existir; nada as resolveu)", byState("arquivada")),\n', ""],
  ["M03 arquivar aceita tambem aberta", OP, 'if (anterior !== "aceita") {\n    throw new Error(id + ": aresta " + (anterior || "(sem estado)") + " -> arquivada', 'if (anterior !== "aceita" && anterior !== "aberta") {\n    throw new Error(id + ": aresta " + (anterior || "(sem estado)") + " -> arquivada'],
  ["M04 arquivar aceita tambem arquivada (laco)", OP, 'if (anterior !== "aceita") {\n    throw new Error(id + ": aresta " + (anterior || "(sem estado)") + " -> arquivada', 'if (anterior !== "aceita" && anterior !== "arquivada") {\n    throw new Error(id + ": aresta " + (anterior || "(sem estado)") + " -> arquivada'],
  ["M05 arquivar sem checar o papel", OP, "if (papel !== PAPEL_QUE_ARQUIVA) {", "if (false) {"],
  ["M06 arquivar com motivo minimo 5", OP, 'if (!motivo || String(motivo).trim().length < 20) throw new Error("--motivo obrigatorio, minimo 20 caracteres: o que mudou', 'if (!motivo || String(motivo).trim().length < 5) throw new Error("--motivo obrigatorio, minimo 20 caracteres: o que mudou'],
  ["M07 arquivar nao escreve ## Decisao", OP, '  texto = registrarDecisaoDeArquivo(texto, "**Arquivada pelo planejador em " + dataLocal() + ".** " + motivoLimpo);\n', ""],
  ["M08 arquivar nao grava historico", OP, '    appendHistory(arquivo, { motivo: motivoLimpo, papel, origem: "oportunidades.js arquivar", tipo: "reclassificacao" });\n', ""],
  ["M09 arquivar sobrescreve o texto da secao", OP, '(util ? corpo.trim() + eol + eol : "")', '""'],
  ["M10 CLI sem o comando arquivar", OP, '  if (command === "arquivar") {', '  if (command === "arquivar-desativado") {'],
  ["M11 arquivar nao troca o estado", OP, '.replace(new RegExp("^estado:\\\\s*.+$", "m"), "estado: arquivada")', ""],
  ["M12 validar sem arquivada em OPPORTUNITY_STATES", VA, '"sem_desfecho", "recusada", "arquivada", "encerrada"]);\n\nfunction shortDigest', '"sem_desfecho", "recusada", "encerrada"]);\n\nfunction shortDigest'],
  ["M13 validar sem o guarda de motivo em arquivada", VA, 'if (metadata.estado === "arquivada" && (sectionBody', 'if (false && (sectionBody'],
  ["M14 validar conta o comentario HTML como motivo", VA, '.replace(/<!--[\\s\\S]*?-->/g, "").trim().length < 20) {\n    issues.push(`${label}: estado \'arquivada\'', '.trim().length < 20) {\n    issues.push(`${label}: estado \'arquivada\''],
  ["M15 despertar: arquivada fora do conjunto de bloqueio caido", DE, 'new Set(["encerrada", "recusada", "arquivada"])', 'new Set(["encerrada", "recusada"])'],
  ["M16 retrospectiva: por_classe conta arquivada", RE, '["encerrada", "recusada", "arquivada"].includes(o.estado)', '["encerrada", "recusada"].includes(o.estado)'],
  ["M17 retrospectiva: emitir deduplica contra arquivada", RE, ' && metadata.estado !== "arquivada");', ');'],
  ["M18 retrospectiva: nao aplicado conta arquivada", RE, 'const TERMINAIS_OP = new Set(["encerrada", "recusada", "arquivada"]);', 'const TERMINAIS_OP = new Set(["encerrada", "recusada"]);'],
  ["M19 schema sem arquivada no enum", SC, "|recusada|arquivada|encerrada>", "|recusada|encerrada>"],
];

function main(arvore = process.argv[2]) {
raiz = path.resolve(arvore);
const rodar = () => {
  const r = spawnSync(process.execPath, ["--test", "research/testes/oportunidades-arquivada.test.js"], { cwd: raiz, encoding: "utf8" });
  const falhou = [...r.stdout.matchAll(/^✖ (T-327: [^\n(]+?) \(/gm)].map((m) => m[1].trim());
  return { status: r.status, falhou: [...new Set(falhou)] };
};

const base = rodar();
console.log(`CONTROLE (conserto inteiro): exit=${base.status}, falhas=${base.falhou.length}`);
for (const [rotulo, arq, de, para] of mutacoes) {
  const alvo = F(arq);
  const original = fs.readFileSync(alvo, "utf8");
  const n = original.split(de).length - 1;
  if (n !== 1) { console.log(`${rotulo}: TRECHO NAO ACHADO ou ambiguo (${n} ocorrencias)`); continue; }
  fs.writeFileSync(alvo, original.replace(de, () => para));
  try {
    const r = rodar();
    console.log(`${rotulo}: exit=${r.status} -> ${r.falhou.length} teste(s) reprovam${r.falhou.length ? ": " + r.falhou.map((x) => x.replace("T-327: ", "").slice(0, 60)).join(" | ") : "  <<< NENHUM: mutacao sobrevive"}`);
  } finally {
    fs.writeFileSync(alvo, original);
  }
}
}

if (require.main === module) main();

module.exports = { main, mutacoes: () => mutacoes };
