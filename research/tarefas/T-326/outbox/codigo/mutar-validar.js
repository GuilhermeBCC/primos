const fs = require("fs"), path = require("path"), os = require("os");
const { spawnSync } = require("child_process");

function main() {
  const ens = path.resolve("t326-ensaio");
  const src = fs.readFileSync(path.join(ens, "research/ferramentas/validar.js"), "utf8");
  const M = [
    ["sem checagem de ok", "if (e.ok !== true) motivos.push(", "if (false) motivos.push("],
    ["sem checagem sorryAx", 'if (e.axiomas.includes("sorryAx")) motivos.push(', 'if (false) motivos.push('],
    ["sem checagem de axioma fora da lista", 'if (a !== "sorryAx" && !AXIOMAS_LEAN_PERMITIDOS.has(a)) motivos.push(', 'if (false) motivos.push('],
    ["sem comparar digesto", "if (atual !== e.sha256_lean) motivos.push(", "if (false) motivos.push("],
    ["sem checar registro", "if (!noRegistro.length) return {", "if (false) return {"],
    ["sem checar verificacao", "if (!entradas.length) return {", "if (false) return {"],
    ["digesto sem normalizar CRLF", '.replace(/\\r\\n/g, "\\n");\n  return crypto.createHash("sha256").update(Buffer.from(bytes, "latin1"))', ';\n  return crypto.createHash("sha256").update(Buffer.from(bytes, "latin1"))'],
    ["sem chamar a conferencia", "    validateVerificacaoFormal(parsed.metadata, file, projectRoot, issues);\n", ""],
    ["usa processo filho", "function lerJsonLean(projectRoot, nome) {", 'function lerJsonLean(projectRoot, nome) {\n  require("node:child_process").spawnSync("lake", ["--version"]);'],
    ["modulo casa so teorema", "t.teorema === teorema && t.modulo === modulo);\n  if (!noRegistro", "t.teorema === teorema);\n  if (!noRegistro"],
    ["sem checar claim do registro", "else if (entrada.claim !== claimDoDossie)", "else if (false)"],
    ["sem checar build_rc", "if (v.build_rc !== 0) motivos.push(", "if (false) motivos.push("],
    ["sem checar sha256_lean ausente", "if (typeof e.sha256_lean !== \"string\" ||", "if (false &&"],
    ["sem checar arquivo_lean", "if (e.arquivo_lean !== relativo) motivos.push(", "if (false) motivos.push("],
    ["sem checar motivos vazios", "else if (!Array.isArray(e.motivos) || e.motivos.length) motivos.push(", "else if (false) motivos.push("],
    ["sem restringir a evidencia.dossie", 'if (metadata.tipo_documento !== "evidencia.dossie") {', "if (false) {"],
    ["sem restringir chaves do campo", "if (!CAMPOS_VERIFICACAO_FORMAL.has(chave)) motivos.push(", "if (false) motivos.push("],
  ];
  for (const [nome, de, para] of M) {
    if (src.split(de).length !== 2) { console.log("MUTACAO NAO APLICA:", nome); continue; }
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "t326-mut-"));
    fs.cpSync(ens, dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "research/ferramentas/validar.js"), src.replace(de, () => para));
    const r = spawnSync(process.execPath, ["--test", process.argv[2] || "research/testes/verificacao-formal.test.js"], { cwd: dir, encoding: "utf8" });
    const falhas = [...new Set([...r.stdout.matchAll(/^✖ (T-326.*?) \(\d+(?:\.\d+)?ms\)$/gm)].map((m) => m[1].slice(0, 46)))];
    console.log(`${nome.padEnd(40)} -> ${falhas.length === 0 ? "NENHUM TESTE VERMELHO (sobreviveu)" : falhas.length + ": " + falhas.slice(0, 3).join(" | ")}`);
  }
}

if (require.main === module) main();

module.exports = { main };
