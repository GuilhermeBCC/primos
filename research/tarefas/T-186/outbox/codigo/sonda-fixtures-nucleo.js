// research-meta
// id: research.tarefas.T-186.codigo.sonda-fixtures-nucleo
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-23
// atualizado_em: 2026-09-23
//
// sonda-fixtures-nucleo.js — T-186, criterio 4 ("tentar refutar o nada quebrou").
// Reproduz o manifesto de propriedade das fixtures de nucleo.test.js:252-259 (TST-PROVA) e
// :316-321 (C-999), com o texto de linha copiado do arquivo congelado no bundle, e roda
// validateResearch da COPIA ISOLADA passada como argumento. Imprime (a) o que cada teste
// filtra e (b) as issues de propriedade que a regra nova acrescenta e que o filtro do teste
// nao olha.
// Uso: node sonda-fixtures-nucleo.js <raiz da copia isolada>
"use strict";
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

// A copia isolada vem do argumento; quem importa o modulo pode trocar por COPIA_ISOLADA.
const copia = () => path.resolve(process.env.COPIA_ISOLADA || process.argv[2] || "");
const validateResearch = (root) => require(path.join(copia(), "research", "ferramentas", "validar.js")).validateResearch(root);
const createHistory = (...a) => require(path.join(copia(), "research", "ferramentas", "historico.js")).createHistory(...a);

const CAB = ["---", "id: MIG-PROPRIEDADE", "tipo_documento: governanca.protocolo", "estado_documental: ativo",
  "autoria: Guilherme Farias Lima", "criado_em: 2026-08-11", "atualizado_em: 2026-08-11", "---", "",
  "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |",
  "|---|---|---|---|---|---|---|"];
const DE_PROPRIEDADE = (i) => /obrigatorios em toda fase|declarados juntos/.test(i);

function tstProva(fase) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "t186-sonda-258-"));
  const destino = "research/linhagens/tst/TST-prova.md";
  try {
    fs.mkdirSync(path.join(root, "research", "migracao"), { recursive: true });
    fs.mkdirSync(path.join(root, "research", "linhagens", "tst"), { recursive: true });
    fs.writeFileSync(path.join(root, destino), ["---", "id: TST-PROVA", "tipo_documento: formal.prova", "estado_documental: em_revisao",
      "autoria: Guilherme Farias Lima", "criado_em: 2026-08-11", "atualizado_em: 2026-08-11", "---", "",
      "corpo verbatim citando [[um-arquivo-que-nao-existe-aqui]]"].join("\n"));
    createHistory(path.join(root, destino), { motivo: "fixture de linhagem preparada, criada pelo proprio caso de teste", papel: "arquiteto", origem: "nucleo.test.js", data: "2026-08-11", root });
    fs.writeFileSync(path.join(root, "research", "migracao", "propriedade.md"), [...CAB,
      `| TST-PROVA | ${fase === "migrada" ? "research" : "obsidian"} | ${destino} | ${fase} | | | 2026-08-11 |`].join("\n"));
    const issues = validateResearch(root).issues;
    return { fixture: "nucleo.test.js:258 TST-PROVA", fase,
      filtro_do_teste: issues.filter((i) => i.includes("TST-prova")).length,
      issues_de_propriedade: issues.filter(DE_PROPRIEDADE).map((i) => i.replace(root, "<raiz>")) };
  } finally { fs.rmSync(root, { recursive: true, force: true }); }
}

function c999(fase) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "t186-sonda-316-"));
  try {
    for (const d of ["migracao", "revisoes", "evidencias"]) fs.mkdirSync(path.join(root, "research", d), { recursive: true });
    fs.writeFileSync(path.join(root, "research", "evidencias", "C-999.md"), "corpo\n");
    fs.writeFileSync(path.join(root, "research", "migracao", "propriedade.md"), [...CAB,
      `| C-999 | ${fase === "migrada" ? "research" : "obsidian"} | research/evidencias/C-999.md | ${fase} | | | 2026-08-11 |`].join("\n"));
    const issues = validateResearch(root).issues;
    return { fixture: "nucleo.test.js:316 C-999", fase,
      filtro_do_teste: issues.filter((i) => i.includes("parecer bloqueante aberto")).length,
      issues_de_propriedade: issues.filter(DE_PROPRIEDADE).map((i) => i.replace(root, "<raiz>")) };
  } finally { fs.rmSync(root, { recursive: true, force: true }); }
}

module.exports = { tstProva, c999 };

if (require.main === module) {
  const saida = [];
  for (const fase of ["preparada", "validada", "migrada"]) saida.push(tstProva(fase));
  for (const fase of ["validada", "migrada"]) saida.push(c999(fase));
  console.log(JSON.stringify(saida, null, 2));
}
