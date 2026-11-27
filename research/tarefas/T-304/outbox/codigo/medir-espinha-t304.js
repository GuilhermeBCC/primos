// research-meta
// id: research.tarefas.T-304.medir-espinha-t304
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-27
// atualizado_em: 2026-11-27
"use strict";

// T-304 item 5 — por que projetar-espinha.js nao lista o nativo (medicao sobre a COPIA, nunca o repositorio).
// Uso: node medir-espinha-t304.js <copia>
// Saida: tabelas/projetar-espinha-medicao.txt (gravada por redirecionamento do chamador).

const fs = require("node:fs");
const path = require("node:path");

function medir(copia) {
  const out = [];
  const esp = require(path.join(copia, "research", "ferramentas", "projetar-espinha.js"));
  const { parseMarkdownFile } = require(path.join(copia, "research", "ferramentas", "metadata.js"));
  const dossie = path.join(copia, "research", "evidencias", "brain", "C-113", "evidencia.md");
  const parsed = parseMarkdownFile(dossie);
  const prop = fs.readFileSync(path.join(copia, "research", "migracao", "propriedade.md"), "utf8");
  out.push(`dossie medido: research/evidencias/brain/C-113/evidencia.md (copia)`);
  out.push(`linhas de propriedade.md que comecam por "| C-113 |": ${(prop.match(/^\| C-113 \|/gm) || []).length}  (denominador: ${prop.split("\n").filter((l) => /^\| C-\d+ \|/.test(l)).length} linhas "| C-NNN |")`);
  out.push(`controle positivo: linhas "| C-112 |": ${(prop.match(/^\| C-112 \|/gm) || []).length}`);
  out.push(`lerEspinha(): claims lidos ${esp.lerEspinha().claims.length}; contem C-113: ${esp.lerEspinha().claims.some((c) => c.relativo.includes("C-113"))}`);
  out.push(`corpo do C-113 casa /^-\\s*Escopo:\\s*(\\S+)\\s*$/m: ${/^-\s*Escopo:\s*(\S+)\s*$/m.test(parsed.body)}`);
  let erro = "nenhum erro";
  try { esp.escopoDe({ body: parsed.body, relativo: "research/evidencias/brain/C-113/evidencia.md" }); } catch (e) { erro = e.message; }
  out.push(`escopoDe(C-113): ${erro}`);
  const nativos = typeof esp.lerNativos === "function" ? esp.lerNativos() : null;
  out.push(`lerNativos() existe: ${nativos !== null}${nativos ? `; devolve ${nativos.map((n) => n.id).join(", ")}` : ""}`);
  return out;
}

module.exports = { medir };
if (require.main === module) console.log(medir(path.resolve(process.argv[2])).join("\n"));
