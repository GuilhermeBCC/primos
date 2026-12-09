"use strict";
// T-326: mede o LIMITE declarado da conferencia. Monta uma raiz temporaria com um dossie C-900 que aponta um
// teorema cujo .lean CONTEM `sorry` de verdade, e um lean/verificacao.json FORJADO a mao (ok:true, axiomas
// ["propext"], motivos [], digesto recalculado). Mede quatro casos e imprime o que validar.js diz de cada um:
//
//   F1 forja completa            (ok:true + digesto recalculado)           -> a conferencia NAO pega (limite)
//   F2 forja sem recalcular      (ok:true, digesto do arquivo anterior)    -> pega (o .lean mudou)
//   F3 forja com sorryAx na lista                                          -> pega
//   F4 verificacao.json honesto  (o capturado de lean:controle)            -> pega (ok:false, sorryAx)
//
// F1 e o caso "verificacao.json editado a mao com ok:true e digesto recalculado passa". O que o fecha e
// `npm run lean:verificar`, que reprova o mesmo .lean (a varredura de fonte acha `sorry` e o #print axioms
// traz sorryAx); a conferencia NAO roda isso e nao promete.
//
//   node medir-limite-forja.js <validar.js com o patch> <verificacao-controle-sorry.json capturado>
const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

function main() {

  const [validar, capturado] = process.argv.slice(2).map((p) => path.resolve(p));
  const { validateResearch } = require(validar);
  const CONTROLE_FONTE = "import Mathlib\ntheorem controle_com_sorry : (1 : ℕ) = 2 := by sorry\n";
  const sha = (t) => crypto.createHash("sha256").update(Buffer.from(t, "utf8")).digest("hex");
  const historico = (alvo, c) => ["---", `id: research.historico.${alvo.replace(/[^A-Za-z0-9]+/g, "-")}`, "tipo_documento: operacao.historico_arquivo",
    "estado_documental: ativo", "autoria: Guilherme Farias Lima", `alvo: ${alvo}`, "criado_em: 2026-12-08", "atualizado_em: 2026-12-08", "---", "",
    "## Entradas", "", "| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |", "|--:|------|-------|--------|--------------|--------|---------------|",
    `| 1 | 2026-12-08 | agente-cientifico | medicao | criacao | fixture de medicao do limite da conferencia de T-326 | ${sha(c).slice(0, 12)} |`, ""].join("\n");

  function raiz(verificacao) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "t326-forja-"));
    const w = (rel, c) => { const a = path.join(root, ...rel.split("/")); fs.mkdirSync(path.dirname(a), { recursive: true }); fs.writeFileSync(a, c, "utf8"); };
    const dossie = ["---", "id: EVD-FX-C-900", "tipo_documento: evidencia.dossie", "estado_documental: rascunho", "autoria: Guilherme Farias Lima",
      "criado_em: 2026-12-08", "atualizado_em: 2026-12-08", "alvo: C-900", "tipo_enunciado: identidade", "estado_epistemico: nao_testado", "rigor: R0",
      "originalidade: nao_avaliada", "modo_sustentacao:", "  - evidencia_computacional", "verificacao_formal:", "  teorema: controle_com_sorry",
      "  modulo: Primos.Controle.ComSorry", "---", "", "# C-900 fixture", ""].join("\n");
    fs.mkdirSync(path.join(root, "research"), { recursive: true });
    w("research/evidencias/brain/C-900/evidencia.md", dossie);
    w("research/evidencias/brain/C-900/evidencia.log.md", historico("research/evidencias/brain/C-900/evidencia.md", dossie));
    w("lean/Primos/Controle/ComSorry.lean", CONTROLE_FONTE);
    w("lean/registro.json", JSON.stringify({ teoremas: [{ teorema: "controle_com_sorry", modulo: "Primos.Controle.ComSorry", claim: "C-900", origem: "controle" }] }));
    w("lean/verificacao.json", JSON.stringify(verificacao));
    return root;
  }
  const issues = (root) => validateResearch(root).issues.filter((i) => i.includes("C-900/evidencia"));
  const entrada = (campos) => ({ claim: "C-900", teorema: "controle_com_sorry", modulo: "Primos.Controle.ComSorry", origem: "controle",
    arquivo_lean: "lean/Primos/Controle/ComSorry.lean", sha256_lean: sha(CONTROLE_FONTE), axiomas: ["propext"], ok: true, motivos: [], enunciado_como_o_lean_o_imprime: "controle_com_sorry : 1 = 2", ...campos });
  const arq = (e) => ({ build_rc: 0, ok: true, teoremas: [e] });

  const honesto = JSON.parse(fs.readFileSync(capturado, "utf8"));
  const honestoEntrada = { ...honesto.teoremas[0], claim: "C-900" };
  const casos = {
    "F1 forja completa (ok:true, digesto recalculado)": issues(raiz(arq(entrada()))),
    "F2 forja sem recalcular o digesto": issues(raiz(arq(entrada({ sha256_lean: sha("import Mathlib\ntheorem controle_com_sorry : (1 : ℕ) = 2 := by sorry\n-- outro\n") })))),
    "F3 forja com sorryAx na lista": issues(raiz(arq(entrada({ axiomas: ["propext", "sorryAx"] })))),
    "F4 verificacao.json honesto capturado de lean:controle": issues(raiz({ ...honesto, teoremas: [honestoEntrada] })),
  };
  console.log(JSON.stringify(casos, null, 2));
  console.log(`F1 passa sem issue: ${casos["F1 forja completa (ok:true, digesto recalculado)"].length === 0}  (limite: a conferencia le o artefato gravado, nao compila)`);
}

if (require.main === module) main();

module.exports = { main };
