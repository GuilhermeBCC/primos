// fixture-portao.js — T-136, H1 e criterio de aceitacao 2/5.
// Roda o validateOwnership CONGELADO no bundle contra manifestos de teste numa raiz
// temporaria (os.tmpdir), uma linha por caso. Nao le nem escreve o repositorio vivo.
// Uso (de dentro de research/tarefas/T-136/bundle): node ../outbox/codigo/fixture-portao.js
"use strict";
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const crypto = require("node:crypto");
const B = path.resolve(__dirname, "..", "..", "bundle", "arquivos");
const hashOk = crypto.createHash("sha256").update("origem\n").digest("hex");
const hashErrado = "0".repeat(64);

const CAB = "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |\n|---|---|---|---|---|---|---|\n";
const linha = (fase, origemAtual, destino, origem, hash) => `| X-1 | ${origemAtual} | ${destino} | ${fase} | ${origem} | ${hash} | 2026-09-11 |\n`;
const casos = [
  ["A migrada, sem as duas colunas", "migrada", "research", "research/alvo.md", "", ""],
  ["B migrada, so origem_legada", "migrada", "research", "research/alvo.md", "fontes-legadas/origem.md", ""],
  ["C migrada, so hash_legado", "migrada", "research", "research/alvo.md", "", hashOk],
  ["D migrada, as duas, arquivo ausente", "migrada", "research", "research/alvo.md", "fontes-legadas/nao-existe.md", hashOk],
  ["E migrada, as duas, arquivo presente e batendo", "migrada", "research", "research/alvo.md", "fontes-legadas/origem.md", hashOk],
  ["F migrada, as duas, arquivo presente e divergente", "migrada", "research", "research/alvo.md", "fontes-legadas/origem.md", hashErrado],
  ["G preparada, sem as duas colunas", "preparada", "obsidian", "research/alvo.md", "", ""],
  ["H validada, sem as duas colunas", "validada", "obsidian", "research/alvo.md", "", ""],
  ["I legado, sem as duas colunas e sem destino", "legado", "obsidian", "", "", ""],
  ["J legado, as duas, divergente", "legado", "obsidian", "", "fontes-legadas/origem.md", hashErrado],
  ["K validada, as duas, arquivo ausente", "validada", "obsidian", "research/alvo.md", "fontes-legadas/nao-existe.md", hashOk],
];
// Roda os casos contra o modulo de propriedade passado (o congelado, por padrao) e devolve
// [{caso, veredito, detalhe}]. A raiz temporaria e criada e apagada aqui dentro.
function rodarCasos(P = require(path.join(B, "research", "ferramentas", "propriedade.js"))) {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "t136-portao-"));
  fs.mkdirSync(path.join(raiz, "research"), { recursive: true });
  fs.mkdirSync(path.join(raiz, "fontes-legadas"), { recursive: true });
  fs.writeFileSync(path.join(raiz, "research", "alvo.md"), "destino\n");
  fs.writeFileSync(path.join(raiz, "fontes-legadas", "origem.md"), "origem\n");
  const saida = [];
  try {
    for (const [nome, fase, oa, dest, orig, hash] of casos) {
      const manifesto = P.parseOwnership(CAB + linha(fase, oa, dest, orig, hash), "fixture");
      const warnings = [];
      let veredito, detalhe = "";
      try { P.validateOwnership(manifesto, raiz, { warnings }); veredito = "ACEITA"; detalhe = warnings.join(" / "); }
      catch (e) { veredito = "RECUSA"; detalhe = (e.issues || [e.message]).join(" / "); }
      saida.push({ caso: nome, veredito, detalhe });
    }
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
  return saida;
}

module.exports = { casos, rodarCasos };

if (require.main === module) {
  for (const s of rodarCasos()) console.log(`${s.veredito.padEnd(6)} | ${s.caso}${s.detalhe ? " | " + s.detalhe : ""}`);
}
