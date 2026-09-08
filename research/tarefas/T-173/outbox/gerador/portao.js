// portao.js — monta manifesto de teste e roda validateOwnership contra raiz de teste isolada
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const REPO = "C:\\Users\\guilh\\projects\\javascript\\primos";
const P = require(path.join(REPO, "research", "ferramentas", "propriedade.js"));

const SCRATCH = __dirname;
const RAIZ = path.join(SCRATCH, "raiz-teste");

const ENTIDADE = "PSQ-PONTE-MAT-CS-AUDITORIA-R-CRIVO-CPP";
const ORIGEM_LEGADA = "fontes-legadas/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp";
const HASH = "62982adba0b576716a982bee822f85d9e531a7d89ca323e7bd103b12f5050968";
const ATUALIZADO = "2026-09-08T00:00:00-03:00";

const LINHA = "| " + ENTIDADE + " | obsidian |  | legado | " + ORIGEM_LEGADA + " | " + HASH + " | " + ATUALIZADO + " |";
const CABECALHO = [
  "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |",
  "|---|---|---|---|---|---|---|",
].join("\n");

// --- colisao de entidade contra o manifesto REAL (leitura, nao escrita) ---
const real = P.parseOwnershipFile(path.join(REPO, "research", "migracao", "propriedade.md"));
const porEntidade = P.ownershipByEntity(real);
console.log("[colisao] registros no manifesto real:", real.records.length);
console.log("[colisao] ownershipByEntity ja contem " + ENTIDADE + "? ->", porEntidade.has(ENTIDADE));
console.log("[colisao] entidades que contenham AUDITORIA-R-CRIVO ->",
  JSON.stringify([...porEntidade.keys()].filter((k) => /AUDITORIA-R-CRIVO/.test(k))));
console.log("[colisao] alguma linha real ja cita este caminho? ->",
  JSON.stringify(real.records.filter((r) => (r.origem_legada || "").includes("auditoria_r_crivo")).map((r) => r.entidade)));

// --- raiz de teste ---
const alvo = path.join(RAIZ, ORIGEM_LEGADA.split("/").join(path.sep));
console.log("");
console.log("[raiz-teste]", RAIZ);
console.log("[raiz-teste] arquivo existe?", fs.existsSync(alvo));
console.log("[raiz-teste] sha256 medido por propriedade.sha256File:", P.sha256File(alvo));
console.log("[raiz-teste] conteudo da raiz de teste:");
function walk(dir, prefix) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, prefix + e.name + "/");
    else console.log("    " + prefix + e.name + "  (" + fs.statSync(full).size + " bytes)");
  }
}
walk(RAIZ, "");

// --- portao ---
const conteudo = CABECALHO + "\n" + LINHA + "\n";
fs.writeFileSync(path.join(SCRATCH, "manifesto-teste.md"), conteudo);
const manifesto = P.parseOwnership(conteudo, "manifesto-teste.md");
console.log("");
console.log("[manifesto-teste] linha proposta:");
console.log(LINHA);
console.log("[manifesto-teste] registros parseados:", manifesto.records.length);
console.log("[manifesto-teste] registro:", JSON.stringify(manifesto.records[0]));

const warnings = [];
console.log("");
console.log("=== SAIDA LITERAL DO PORTAO ===");
try {
  const r = P.validateOwnership(manifesto, RAIZ, { warnings });
  console.log("validateOwnership: RETORNOU SEM LANCAR");
  console.log("erros: 0");
  console.log("avisos: " + warnings.length + " -> " + JSON.stringify(warnings));
  console.log("registros validados: " + r.records.length);
} catch (e) {
  console.log("validateOwnership: LANCOU " + e.name);
  console.log("erros: " + (e.issues ? e.issues.length : "?") + " -> " + JSON.stringify(e.issues));
  console.log("avisos: " + warnings.length + " -> " + JSON.stringify(warnings));
  process.exitCode = 1;
}

// --- contraprova: o mesmo portao COM hash errado deve produzir aviso (nao erro) ---
const LINHA_RUIM = LINHA.replace(HASH, "0".repeat(64));
const w2 = [];
const m2 = P.parseOwnership(CABECALHO + "\n" + LINHA_RUIM + "\n", "manifesto-teste-hash-errado.md");
console.log("");
console.log("=== CONTRAPROVA: mesma linha com hash zerado ===");
try {
  P.validateOwnership(m2, RAIZ, { warnings: w2 });
  console.log("erros: 0 (fase legado rebaixa divergencia de hash a aviso)");
  console.log("avisos: " + w2.length + " -> " + JSON.stringify(w2));
} catch (e) {
  console.log("erros: " + e.issues.length + " -> " + JSON.stringify(e.issues));
  console.log("avisos: " + w2.length + " -> " + JSON.stringify(w2));
}
