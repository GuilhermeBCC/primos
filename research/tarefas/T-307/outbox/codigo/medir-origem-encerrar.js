// research-meta
// id: research.tarefas.t307.medir-origem-encerrar
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-27
// atualizado_em: 2026-11-27
"use strict";

// Mede, por chamada real, de quais estados de origem `encerrarOportunidade` aceita encerrar.
// Uso: node medir-origem-encerrar.js <raiz-do-repositorio-que-contem-a-ferramenta>
// Cada estado ganha uma raiz sintetica propria com uma OP sem `T-NNN` na origem (o portao de
// parecer nao dispara) e `--artefato` valido. Sem rede, sem escrita fora do tmpdir.
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const ESTADOS = ["aberta", "aceita", "em_tarefa", "sem_desfecho", "recusada"];

function medir(repo) {
  const { encerrarOportunidade } = require(path.join(repo, "research", "ferramentas", "oportunidades.js"));
  const linhas = [];
  for (const estado of ESTADOS) {
    const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "t307-"));
    const dir = path.join(raiz, "research", "oportunidades");
    fs.mkdirSync(dir, { recursive: true });
    const arq = path.join(dir, "OP-950-fixture.md");
    fs.writeFileSync(arq, ["---", "id: OP-950", "tipo_documento: investigacao.oportunidade", "estado_documental: ativo", "estado: " + estado, "origem: fixture sem tarefa", "criado_em: 2026-11-27", "atualizado_em: 2026-11-27", "---", "", "# OP-950 fixture", ""].join("\n"));
    fs.writeFileSync(arq.replace(/\.md$/, ".log.md"), "# Historico\n\n## Entradas\n\n| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |\n|--:|------|-------|--------|--------------|--------|---------------|\n");
    let veredito, detalhe = "";
    try {
      encerrarOportunidade("OP-950", { motivo: "fixture T-307: motivo com mais de vinte caracteres", artefato: "research/ferramentas/oportunidades.js", papel: "revisor-integrador", raiz });
      veredito = "ACEITA";
    } catch (e) { veredito = "RECUSA"; detalhe = e.message.slice(0, 90); }
    const depois = (fs.readFileSync(arq, "utf8").match(/^estado:\s*(.+)$/m) || [])[1];
    linhas.push({ origem: estado, veredito, estado_depois: depois, detalhe });
    fs.rmSync(raiz, { recursive: true, force: true });
  }
  return { repo, aceitas: linhas.filter((l) => l.veredito === "ACEITA").map((l) => l.origem), linhas };
}

function main(argv = process.argv.slice(2)) {
  console.log(JSON.stringify(medir(path.resolve(argv[0] || ".")), null, 1));
}

module.exports = { ESTADOS, medir, main };

if (require.main === module) main();
