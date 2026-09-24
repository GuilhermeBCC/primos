// research-meta
// id: research.tarefas.T-186.codigo.gerar-nucleo-corrigido
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-23
// atualizado_em: 2026-09-24
//
// gerar-nucleo-corrigido.js — T-186, criterio 4.
// Gera a versao corrigida de research/testes/nucleo.test.js a partir do arquivo congelado no
// bundle: (1) helper `origemLegadaDeFixture` depois de PROJECT_ROOT; (2) teste novo
// "T-186: origem_legada e hash_legado sao obrigatorios em toda fase"; (3) as fixtures de :258
// (TST-PROVA) e :316 (C-999) passam a declarar uma origem legada real e o hash dela.
// Cada troca exige exatamente uma ocorrencia do trecho original; se o arquivo mudou, aborta.
// O arquivo de teste nao fica na outbox porque o portao da outbox exige interface exportavel
// e main sob require.main, e um arquivo de teste chama test() no topo.
//
// Uso (de research/tarefas/T-186):
//   node outbox/codigo/gerar-nucleo-corrigido.js <saida.js> [--instalar]
// Sem --instalar, o `id` e o comentario de cabecalho marcam a copia como de T-186.
// Com --instalar, o `id` fica `research.testes.nucleo` e o cabecalho so atualiza a data.
"use strict";
const fs = require("node:fs");
const path = require("node:path");

const CONGELADO = path.resolve(__dirname, "..", "..", "bundle", "arquivos", "research", "testes", "nucleo.test.js");

const HELPER = `
// T-186: \`propriedade.js\` exige \`origem_legada\` e \`hash_legado\` em toda fase. Fixture que monta
// manifesto de propriedade para exercitar OUTRA regra grava uma origem legada real e declara o
// hash dela — senao o manifesto da fixture reprova no portao e o teste so passa porque filtra
// as issues por texto (medido em RES-T-186, sonda-fixtures-nucleo.js).
const ORIGEM_FIXTURE = "fontes-legadas/fixture-origem.md";
function origemLegadaDeFixture(root) {
  const alvo = path.join(root, ...ORIGEM_FIXTURE.split("/"));
  fs.mkdirSync(path.dirname(alvo), { recursive: true });
  fs.writeFileSync(alvo, "origem legada de fixture\\n", "utf8");
  const hash = require("node:crypto").createHash("sha256").update(fs.readFileSync(alvo)).digest("hex");
  return { origem: ORIGEM_FIXTURE, hash };
}
`;

const TESTE_NOVO = `test("T-186: origem_legada e hash_legado sao obrigatorios em toda fase", () => {
  // RES-T-136 secao 2.2: o portao so exigia paridade, entao uma linha em qualquer fase podia
  // largar as DUAS colunas e a proveniencia deixava de ser conferida sem mudar norma nenhuma.
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-t186-"));
  try {
    fs.mkdirSync(path.join(root, "research"), { recursive: true });
    fs.writeFileSync(path.join(root, "research", "alvo.md"), "destino\\n");
    const { origem, hash } = origemLegadaDeFixture(root);
    const fases = [["legado", "obsidian", ""], ["preparada", "obsidian", "research/alvo.md"],
      ["validada", "obsidian", "research/alvo.md"], ["migrada", "research", "research/alvo.md"]];
    const manifesto = (fase, origemAtual, destino, o, h) => parseOwnership([
      "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |",
      "|---|---|---|---|---|---|---|",
      \`| X-1 | \${origemAtual} | \${destino} | \${fase} | \${o} | \${h} | 2026-09-23 |\`,
    ].join("\\n"));
    for (const [fase, origemAtual, destino] of fases) {
      // controle positivo: com as duas colunas, e a origem batendo, a linha passa
      assert.doesNotThrow(() => validateOwnership(manifesto(fase, origemAtual, destino, origem, hash), root), fase);
      for (const [o, h] of [["", ""], [origem, ""], ["", hash]]) {
        assert.throws(() => validateOwnership(manifesto(fase, origemAtual, destino, o, h), root),
          (error) => error instanceof OwnershipError && error.issues.some((i) => i.includes("obrigatorios em toda fase")),
          \`\${fase} com origem='\${o}' hash='\${h ? "..." : ""}' tinha de reprovar\`);
      }
    }
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

`;

function gerar(texto, { instalar = false } = {}) {
  let t = texto;
  const trocar = (antes, depois) => {
    const n = t.split(antes).length - 1;
    if (n !== 1) throw new Error(`esperada 1 ocorrencia, achadas ${n}: ${antes.slice(0, 80)}`);
    t = t.replace(antes, () => depois);
  };
  if (!instalar) {
    trocar("// id: research.testes.nucleo\n", "// id: research.tarefas.T-186.codigo.nucleo-corrigido\n");
    trocar("// atualizado_em: 2026-09-14\n", "// atualizado_em: 2026-09-23\n// T-186: copia de research/testes/nucleo.test.js. Ao instalar, a linha `id:` volta a ser\n// `research.testes.nucleo`, este comentario de duas linhas sai, e o require relativo continua valendo.\n");
  } else {
    trocar("// atualizado_em: 2026-09-14\n", "// atualizado_em: 2026-09-23\n");
  }
  trocar('const PROJECT_ROOT = path.resolve(__dirname, "..", "..");\n', 'const PROJECT_ROOT = path.resolve(__dirname, "..", "..");\n' + HELPER);
  trocar('test("projecao viva representa o REGISTRY completo", () => {', TESTE_NOVO + 'test("projecao viva representa o REGISTRY completo", () => {');
  trocar('  const destino = "research/linhagens/tst/TST-prova.md";\n  const manifesto = (fase) => [',
    '  const destino = "research/linhagens/tst/TST-prova.md";\n  const legado = origemLegadaDeFixture(root);\n  const manifesto = (fase) => [');
  trocar('`| TST-PROVA | ${fase === "migrada" ? "research" : "obsidian"} | ${destino} | ${fase} | | | 2026-08-11 |`,',
    '`| TST-PROVA | ${fase === "migrada" ? "research" : "obsidian"} | ${destino} | ${fase} | ${legado.origem} | ${legado.hash} | 2026-08-11 |`,');
  trocar('  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-parecer-"));\n  const linha = (fase) => `| C-999 | ${fase === "migrada" ? "research" : "obsidian"} | research/evidencias/C-999.md | ${fase} | | | 2026-08-11 |`;',
    '  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-parecer-"));\n  const legado = origemLegadaDeFixture(root);\n  const linha = (fase) => `| C-999 | ${fase === "migrada" ? "research" : "obsidian"} | research/evidencias/C-999.md | ${fase} | ${legado.origem} | ${legado.hash} | 2026-08-11 |`;');
  return t;
}

module.exports = { CONGELADO, gerar };

if (require.main === module) {
  const [saida, flag] = process.argv.slice(2);
  if (!saida) { console.error("uso: gerar-nucleo-corrigido.js <saida.js> [--instalar]"); process.exit(2); }
  const texto = gerar(fs.readFileSync(CONGELADO, "utf8"), { instalar: flag === "--instalar" });
  fs.writeFileSync(saida, texto, "utf8");
  console.log(`${saida}: ${require("node:crypto").createHash("sha256").update(texto.replace(/\r\n/g, "\n")).digest("hex")}`);
}
