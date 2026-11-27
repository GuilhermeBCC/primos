// research-meta
// id: research.tarefas.t-308.codigo.mutar-aceitar
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-27
// atualizado_em: 2026-11-27
//
// Sete mutantes de aceitarOportunidade; cada um deve fazer o teste T-308 falhar. Uso: T308_SCRATCH=<dir com t308/ e novo/> node mutar-aceitar.js
// Mutantes da aceitarOportunidade: cada um deve fazer o teste T-308 FALHAR. Roda na copia t308.
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const mutantes = [
  ["sem checagem de papel", 'if (papel !== PAPEL_QUE_ACEITA) {', 'if (false) {'],
  ["origem qualquer (sem checagem de aberta)", 'if (anterior !== "aberta") {', 'if (false) {'],
  ["sem checagem de motivo", 'if (!motivo || String(motivo).trim().length < 20) throw new Error("--motivo obrigatorio, minimo 20 caracteres: o criterio', 'if (false) throw new Error("--motivo obrigatorio, minimo 20 caracteres: o criterio'],
  ["sem portao de parecer", 'if (pareceres.length && mesmoComParecer !== true) {\n    throw new Error([\n      "ha " + pareceres.length + " parecer(es) bloqueante(s) aberto(s) contra " + alvo,\n      "que esta oportunidade cita na origem: " + pareceres.map((p) => p.id).join(", ") + ".",\n      "Reconfira antes de aceitar', 'if (false) {\n    throw new Error([\n      "ha " + pareceres.length + " parecer(es) bloqueante(s) aberto(s) contra " + alvo,\n      "que esta oportunidade cita na origem: " + pareceres.map((p) => p.id).join(", ") + ".",\n      "Reconfira antes de aceitar'],
  ["estado errado gravado", '"estado: aceita")\n    .replace(new RegExp("^atualizado_em', '"estado: em_tarefa")\n    .replace(new RegExp("^atualizado_em'],
  ["atualizado_em nao avanca", '.replace(new RegExp("^atualizado_em:\\\\s*.+$", "m"), "atualizado_em: " + dataLocal());\n  fs.writeFileSync(arquivo, texto, "utf8");\n  const sufixo = pareceres.length ? " [aceita', ';\n  fs.writeFileSync(arquivo, texto, "utf8");\n  const sufixo = pareceres.length ? " [aceita'],
  ["sem historico", 'appendHistory(arquivo, { motivo: String(motivo).trim() + sufixo, papel, origem: "oportunidades.js aceitar"', 'void ({ motivo: String(motivo).trim() + sufixo, papel, origem: "oportunidades.js aceitar"'],
];
// S = diretorio que contem t308/ (copia de teste) e novo/ (versao nova de oportunidades.js)
function rodar(S) {
  const alvo = path.join(S, "t308/research/ferramentas/oportunidades.js");
  const original = fs.readFileSync(path.join(S, "novo/oportunidades.js"), "utf8");
  const linhas = [];
  for (const [nome, de, para] of mutantes) {
    const m = original.indexOf(de) < 0 ? null : original.replace(de, () => para);
    if (!m) { linhas.push({ nome, aplicado: false }); continue; }
    fs.writeFileSync(alvo, m);
    const r = spawnSync("node", ["--test", "--test-name-pattern=T-308", "research/testes/operacao.test.js"], { cwd: path.join(S, "t308"), encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
    const falhas = (r.stdout.match(/^ℹ fail (\d+)/m) || [])[1];
    linhas.push({ nome, aplicado: true, falhas: Number(falhas), morto: falhas !== "0" && falhas !== undefined });
  }
  fs.writeFileSync(alvo, original);
  return { linhas, restaurado: fs.readFileSync(alvo, "utf8") === original };
}

if (require.main === module) {
  const r = rodar(process.env.T308_SCRATCH);
  for (const l of r.linhas) console.log(l.aplicado ? `${l.morto ? "morto     " : "SOBREVIVEU"} | ${l.nome} | fail=${l.falhas}` : `MUTANTE NAO APLICADO: ${l.nome}`);
  console.log("restaurado:", r.restaurado);
}

module.exports = { rodar, mutantes };
