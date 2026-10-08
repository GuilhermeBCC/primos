// research-meta
// id: research.tarefas.T-203.outbox.montar-contexto-t203-test
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-25
// atualizado_em: 2026-10-08
//
// T-203 (OP-609, OP-771): mede `montar-contexto.js build` em raizes de projeto SINTETICAS, uma
// por caso, pelo CLI real (codigo de saida + bundle no disco). Roda contra a ferramenta viva
// por padrao; com T203_VERSAO=depois, carrega a copia corrigida da outbox por
// `substituir-modulo.js` no lugar do fonte vivo, sem mover arquivo nenhum.
//
//   T203_VERSAO=antes  node --test montar-contexto-t203.test.js   -> documenta o defeito
//   T203_VERSAO=depois node --test montar-contexto-t203.test.js   -> exige o conserto
//
// T203_TMP escolhe onde criar as raizes sinteticas (padrao: os.tmpdir()).
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const crypto = require("node:crypto");
const { spawnSync } = require("node:child_process");

const REPO = path.resolve(process.env.T203_REPO || path.join(__dirname, "..", "..", "..", "..", ".."));
const FERRAMENTA = path.join(REPO, "research", "ferramentas", "montar-contexto.js");
// T203_COPIA (volta 2): mede outra copia, p.ex. a da entrega anterior congelada no bundle.
const COPIA = path.resolve(process.env.T203_COPIA || path.join(__dirname, "montar-contexto.js"));
const HOOK = path.join(__dirname, "substituir-modulo.js");
const VERSAO = process.env.T203_VERSAO || "antes";
const TMP = process.env.T203_TMP || os.tmpdir();
const { taskContractDigest } = require(path.join(REPO, "research", "ferramentas", "tarefas.js"));

const sha = (buf) => crypto.createHash("sha256").update(buf).digest("hex");
function escrever(raiz, rel, texto) { const f = path.join(raiz, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, texto); return f; }

// linhas: [{ entidade, caminho, conteudo? }] — conteudo undefined => arquivo nao criado.
function montarRaiz(nome, linhas, { registros = [], preparar = null } = {}) {
  const raiz = fs.mkdtempSync(path.join(TMP, `t203-${nome}-`));
  escrever(raiz, "research/governanca/papeis/agente-cientifico.md", "---\nid: papel-sintetico\n---\n\n# Papel sintetico\n");
  // T-203 volta 2: cria arquivos na grafia CANONICA antes de as linhas (possivelmente
  // disfarcadas) serem escritas, para o disfarce apontar para o mesmo arquivo do disco.
  if (preparar) preparar(raiz);
  const cab = "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |\n|---|---|---|---|---|---|---|\n";
  const corpo = registros.map((r) => {
    const conteudo = `legado ${r.entidade}\n`;
    escrever(raiz, r.origem_legada, conteudo);
    return `| ${r.entidade} | obsidian | \`${r.destino}\` | legado | \`${r.origem_legada}\` | ${sha(Buffer.from(conteudo))} | 2026-09-25 |`;
  }).join("\n");
  escrever(raiz, "research/migracao/propriedade.md", `---\nid: propriedade-sintetica\n---\n\n# Propriedade\n\n${cab}${corpo}\n`);
  const tarefa = "---\nid: T-900\ntipo_documento: operacao.tarefa\ntarefa_id: T-900\npapel: agente-cientifico\nestado_operacional: montando_contexto\n---\n\n# T-900 sintetica\n";
  const taskDir = path.join(raiz, "research", "tarefas", "T-900");
  escrever(raiz, "research/tarefas/T-900/tarefa.md", tarefa);
  const tabela = linhas.map((l) => {
    const hash = l.conteudo === undefined ? "0".repeat(64) : sha(fs.readFileSync(escrever(raiz, l.caminho, l.conteudo)));
    return `| ${l.entidade} | ${l.caminho} | ${hash} | contexto |  |`;
  }).join("\n");
  const manifesto = [
    "---", "id: montagem:T-900", "tipo_documento: operacao.manifesto_contexto", "tarefa_id: T-900", "papel: agente-cientifico",
    `tarefa_sha256: ${sha(Buffer.from(tarefa))}`, `tarefa_contrato_sha256: ${taskContractDigest(tarefa)}`, "outbox: [resultado.md]", "---", "",
    "# Montagem sintetica", "", "## Instrucoes", "", "Caso sintetico de T-203.", "",
    "## Arquivos", "", "| entidade | caminho | sha256 | finalidade | origem_estado |", "|---|---|---|---|---|", tabela, "",
    "## Exclusoes", "", "| caminho | motivo |", "|---|---|", "",
    "## Referencias nao resolvidas", "", "| referencia | motivo |", "|---|---|", "",
  ].join("\n");
  const manifestPath = escrever(raiz, "research/tarefas/T-900/manifesto-montagem.md", manifesto);
  return { raiz, taskDir, manifestPath };
}

function build(caso) {
  const env = { ...process.env };
  const args = [];
  if (VERSAO === "depois") { args.push("--require", HOOK); env.MC_ALVO = FERRAMENTA; env.MC_SUBSTITUTO = COPIA; }
  args.push(FERRAMENTA, "build", "--task-dir", caso.taskDir, "--project-root", caso.raiz, "--manifest", caso.manifestPath);
  const r = spawnSync(process.execPath, args, { encoding: "utf8", env });
  const congelado = (rel) => fs.existsSync(path.join(caso.taskDir, "bundle", "arquivos", rel));
  let saida = null; try { saida = JSON.parse(r.stdout); } catch { /* falhou */ }
  const linha = { versao: VERSAO, status: r.status, stderr: r.stderr.trim().split("\n")[0], unresolved: saida?.unresolvedReferences?.length ?? null, origens: saida?.sources?.map((s) => `${s.path}=${s.origin}`) ?? null };
  process.stdout.write(`# ${JSON.stringify(linha)}\n`);
  return { ...r, saida, congelado };
}

function registrarTestes() {
const NASCIDOS = [
  { entidade: "test.run", caminho: "test/run.js", conteudo: "console.log('runner sintetico');\n" },
  { entidade: "AGENTS", caminho: "AGENTS.md", conteudo: "# AGENTS sintetico\n" },
  { entidade: "package", caminho: "package.json", conteudo: "{\"name\":\"sintetico\"}\n" },
  { entidade: "lib.legado", caminho: "lib/legado.js", conteudo: "module.exports = {};\n" },
  { entidade: "artigo.x", caminho: "artigos/x/preprint.md", conteudo: "# preprint\n" },
];

for (const linha of NASCIDOS) {
  test(`${VERSAO}: ${linha.caminho} nascido no repositorio`, () => {
    const caso = montarRaiz(linha.entidade, [linha]);
    const r = build(caso);
    if (VERSAO === "antes") {
      // OP-771: build sai 0 e o arquivo NAO entra no bundle, so em Referencias nao resolvidas.
      assert.equal(r.status, 0, r.stderr);
      assert.equal(r.congelado(linha.caminho), false);
      assert.equal(r.saida.unresolvedReferences.length, 1);
    } else {
      assert.equal(r.status, 0, r.stderr);
      assert.equal(r.congelado(linha.caminho), true);
      assert.equal(r.saida.unresolvedReferences.length, 0);
      assert.deepEqual(r.saida.sources.map((s) => [s.path, s.origin]), [[linha.caminho, "repositorio"]]);
    }
  });
}

// A guarda de OP-609: nada que possa estar EM MIGRACAO atravessa pela porta nova.
const GUARDAS = [
  { nome: "research-sem-linha-e-sem-id", linhas: [{ entidade: "E-FANTASMA", caminho: "research/notas/fantasma.md", conteudo: "sem front matter\n" }] },
  { nome: "destino-registrado-fora-de-research", linhas: [{ entidade: "OUTRA", caminho: "artigos/migrando.md", conteudo: "copia\n" }], registros: [{ entidade: "E-MIG", destino: "artigos/migrando.md", origem_legada: "fontes-legadas/migrando.md" }] },
  { nome: "legado-nao-declarado", linhas: [{ entidade: "E-L", caminho: "fontes-legadas/nao-existe.md" }] },
  { nome: "git-interno", linhas: [{ entidade: "E-G", caminho: ".git/config", conteudo: "[core]\n" }] },
  { nome: "node-modules", linhas: [{ entidade: "E-N", caminho: "node_modules/x/index.js", conteudo: "module.exports=1;\n" }] },
  { nome: "raiz-inexistente", linhas: [{ entidade: "E-A", caminho: "test/ausente.js" }] },
];

for (const g of GUARDAS) {
  test(`${VERSAO}: guarda ${g.nome}`, () => {
    const caso = montarRaiz(g.nome, g.linhas, { registros: g.registros });
    const r = build(caso);
    const caminho = g.linhas[0].caminho;
    assert.equal(r.congelado(caminho), false, "nenhuma versao pode congelar este caminho");
    if (VERSAO === "antes") {
      assert.equal(r.status, 0, r.stderr);
      assert.equal(r.saida.unresolvedReferences.length, 1);
    } else {
      assert.notEqual(r.status, 0);
      assert.match(r.stderr, /CONTEXT_UNRESOLVED/);
      assert.ok(r.stderr.includes(caminho), `stderr nomeia a linha: ${r.stderr}`);
      assert.equal(fs.existsSync(path.join(caso.taskDir, "bundle")), false, "bundle nao publicado");
    }
  });
}

// Referencia declarada pela montagem em `Referencias nao resolvidas` (e nao em Arquivos)
// continua nao derrubando o build nas duas versoes.
test(`${VERSAO}: referencia declarada a mao nao derruba o build`, () => {
  const caso = montarRaiz("declarada", [{ entidade: "test.run", caminho: "test/run.js", conteudo: "1;\n" }]);
  const texto = fs.readFileSync(caso.manifestPath, "utf8").replace("## Arquivos", "## Arquivos-desligado").replace("| referencia | motivo |\n|---|---|\n", "| referencia | motivo |\n|---|---|\n| X-MANUAL | declarada pela montagem |\n");
  fs.writeFileSync(caso.manifestPath, texto);
  const r = build(caso);
  assert.equal(r.status, 0, r.stderr);
  assert.equal(r.saida.unresolvedReferences.length, 1);
});
}

module.exports = { montarRaiz, build, registrarTestes };

if (require.main === module) registrarTestes();
