// research-meta
// id: research.tarefas.T-186.codigo.medir-t186
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-23
// atualizado_em: 2026-09-23
//
// medir-t186.js — T-186, criterios 1, 2 e 3 do bundle.
// Congelado  = bundle/arquivos/research/ferramentas/propriedade.js
// Corrigido  = outbox/codigo/propriedade-corrigido.js
// Ledger     = bundle/arquivos/research/migracao/propriedade.md
//
// Uso (de research/tarefas/T-186):
//   node outbox/codigo/medir-t186.js contar
//   node outbox/codigo/medir-t186.js ledger <raiz da copia isolada>
//   node outbox/codigo/medir-t186.js fixtures
// A contagem reaproveita a logica de T-136 (contar-propriedade.js, congelado no bundle).
"use strict";
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const crypto = require("node:crypto");

const TAREFA = path.resolve(__dirname, "..", "..");
const B = path.join(TAREFA, "bundle", "arquivos");
const CONGELADO = path.join(B, "research", "ferramentas", "propriedade.js");
const CORRIGIDO = path.join(__dirname, "propriedade-corrigido.js");
const LEDGER = path.join(B, "research", "migracao", "propriedade.md");

const sha = (p) => crypto.createHash("sha256").update(fs.readFileSync(p)).digest("hex");

function contar() {
  const P = require(CONGELADO);
  const { contar: contarT136 } = require(path.join(B, "research", "tarefas", "T-136", "outbox", "codigo", "contar-propriedade.js"));
  const m = P.parseOwnershipFile(LEDGER);
  const r = m.records;
  const base = contarT136(r);
  const semNenhuma = r.filter((x) => !x.origem_legada && !x.hash_legado).length;
  return { ledger_sha256: sha(LEDGER), ...base, sem_nenhuma_das_duas: semNenhuma };
}

function rodar(modulo, manifesto, raiz) {
  const warnings = [];
  try { modulo.validateOwnership(manifesto, raiz, { warnings }); return { issues: [], warnings }; }
  catch (e) { return { issues: e.issues || [e.message], warnings }; }
}

function ledger(raiz) {
  if (!raiz) throw new Error("uso: ledger <raiz da copia isolada>");
  const raizAbs = path.resolve(raiz);
  const saida = { raiz: raizAbs, ledger_sha256: sha(LEDGER), congelado_sha256: sha(CONGELADO), corrigido_sha256: sha(CORRIGIDO) };
  for (const [nome, arq] of [["congelado", CONGELADO], ["corrigido", CORRIGIDO]]) {
    const P = require(arq);
    const m = P.parseOwnershipFile(LEDGER);
    const r = rodar(P, m, raizAbs);
    saida[nome] = { linhas: m.records.length, issues: r.issues.length, lista_issues: r.issues, warnings: r.warnings.length, lista_warnings: r.warnings };
  }
  const antes = new Set(saida.congelado.lista_issues);
  saida.issues_novas_no_corrigido = saida.corrigido.lista_issues.filter((i) => !antes.has(i));
  return saida;
}

// Fixtures: 4 fases x 4 combinacoes das colunas, numa raiz temporaria com destino e origem reais.
const HASH_OK = crypto.createHash("sha256").update("origem\n").digest("hex");
const CAB = "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |\n|---|---|---|---|---|---|---|\n";
const FASES = [
  // [fase, origem_atual exigida, destino]
  ["legado", "obsidian", ""],
  ["preparada", "obsidian", "research/alvo.md"],
  ["validada", "obsidian", "research/alvo.md"],
  ["migrada", "research", "research/alvo.md"],
];
const COMBOS = [
  ["as duas (controle positivo)", "fontes-legadas/origem.md", HASH_OK],
  ["sem as duas", "", ""],
  ["so origem_legada", "fontes-legadas/origem.md", ""],
  ["so hash_legado", "", HASH_OK],
];

function fixtures() {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "t186-fixtures-"));
  fs.mkdirSync(path.join(raiz, "research"), { recursive: true });
  fs.mkdirSync(path.join(raiz, "fontes-legadas"), { recursive: true });
  fs.writeFileSync(path.join(raiz, "research", "alvo.md"), "destino\n");
  fs.writeFileSync(path.join(raiz, "fontes-legadas", "origem.md"), "origem\n");
  const Pc = require(CONGELADO), Pn = require(CORRIGIDO);
  const linhas = [];
  try {
    for (const [fase, oa, dest] of FASES) {
      for (const [combo, orig, hash] of COMBOS) {
        const texto = CAB + `| X-1 | ${oa} | ${dest} | ${fase} | ${orig} | ${hash} | 2026-09-23 |\n`;
        const rc = rodar(Pc, Pc.parseOwnership(texto, "fixture"), raiz);
        const rn = rodar(Pn, Pn.parseOwnership(texto, "fixture"), raiz);
        linhas.push({
          fase, combo,
          congelado: rc.issues.length ? "RECUSA" : "ACEITA",
          corrigido: rn.issues.length ? "RECUSA" : "ACEITA",
          issues_congelado: rc.issues.join(" / "),
          issues_corrigido: rn.issues.join(" / "),
        });
      }
    }
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
  // Ramo 2 do criterio de morte: "sem as duas" em preparada/validada/migrada tem de ser
  // ACEITA pelo congelado (o teste exercita o portao) e RECUSADA pelo corrigido.
  const alvo = linhas.filter((l) => l.combo === "sem as duas" && l.fase !== "legado");
  const ramo2 = {
    casos: alvo.length,
    aceitos_pelo_congelado: alvo.filter((l) => l.congelado === "ACEITA").length,
    recusados_pelo_corrigido: alvo.filter((l) => l.corrigido === "RECUSA").length,
  };
  ramo2.teste_exercita_o_portao = ramo2.aceitos_pelo_congelado === ramo2.casos && ramo2.recusados_pelo_corrigido === ramo2.casos;
  const controles = linhas.filter((l) => l.combo.startsWith("as duas"));
  return { linhas, ramo2, controles_positivos_aceitos_nos_dois: controles.every((l) => l.congelado === "ACEITA" && l.corrigido === "ACEITA") };
}

module.exports = { contar, ledger, fixtures };

if (require.main === module) {
  const [cmd, arg] = process.argv.slice(2);
  const f = { contar, ledger: () => ledger(arg), fixtures }[cmd];
  if (!f) { console.error("uso: contar | ledger <raiz> | fixtures"); process.exit(2); }
  console.log(JSON.stringify(f(), null, 2));
}
