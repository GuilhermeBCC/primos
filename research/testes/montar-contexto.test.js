// research-meta
// id: research.testes.montar-contexto
// tipo_documento: evidencia.codigo
// estado_documental: em_revisao
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-12
// atualizado_em: 2026-10-12
"use strict";

// Suite de T-243 (OP-901, OP-908) sobre `research/ferramentas/montar-contexto.js`. Roda com
// `node --test` e pelo runner `test/run.js`. Layout esperado apos a instalacao:
// research/testes/montar-contexto.test.js. Fixtures vivem em diretorio temporario; os casos que
// leem o repositorio vivo (`fontes-t225/`, manifesto de T-234) so LEEM, e se pulam dizendo por que
// quando o arquivo nao existe.
//
// Casos plantados (devem FALHAR na ferramenta anterior a T-243 e passar na corrigida):
//   OP-901: manifesto com a secao `## Instrucoes` repetida (assinatura do `$` + crase de
//           String.replace) tem de falhar fechado, e nao montar `instrucoes.md` cortado;
//   OP-908: fonte de `fontes-tNNN/` sem cabecalho tem de ser recusada, e raiz `fontes-*` fora do
//           padrao da norma tambem.
// Casos de controle (devem passar nas DUAS versoes): instrucoes com `$`, crase, barra, pipe,
// Unicode e `---` chegam a `instrucoes.md` byte a byte; copia com sidecar valido, front matter ou
// research-meta entra; `AGENTS.md`/`package.json`/`artigos/` sem cabecalho continuam entrando.

const test = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { mountContext, planContext } = require("../ferramentas/montar-contexto.js");
const { createTask } = require("../ferramentas/tarefas.js");

const RAIZ_VIVA = path.resolve(__dirname, "..", "..");
const sha = (valor) => crypto.createHash("sha256").update(valor).digest("hex");
const shaArquivo = (arquivo) => sha(fs.readFileSync(arquivo));

// Sequencias que o `String.prototype.replace` interpreta na string de substituicao ($ mais
// crase, apostrofo, &, $, digito, <nome>), mais o que costuma quebrar texto de briefing.
const HOSTIL = [
  "Linha 1: $` e $' e $& e $$ e $1 e $<n> literais.",
  "Titulo: `Conditional on $C_k = O(k)$` --- fim.",
  "Barras: \\n \\\\ \\u0000 \\x41 e C:\\\\caminho.",
  "Pipe | na | linha e ~~~ e <!-- comentario -->.",
  "---",
  "id: montagem:falso",
  "---",
  "Unicode: \u03b8 \u2264 1/2 \u2014 caf\u00e9 \u{1F600}.",
  "Ultima linha sem quebra",
].join("\n");

const SEM_TAREFA_PAPEL = "---\nid: research.papel.agente-cientifico.fixture\ntipo_documento: governanca.papel\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Papel fixture\n\nINSTRUCAO INTEGRAL DA FIXTURE.\n";

function temporario(t) {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "t243-montar-"));
  t.after(() => fs.rmSync(raiz, { recursive: true, force: true }));
  return raiz;
}

// Monta raiz de projeto de fixture com uma tarefa T-007 e o papel; devolve helpers.
async function fixture(t, { instrucoesDaTarefa = "Siga o bundle." } = {}) {
  const root = temporario(t), tarefas = path.join(root, "tarefas");
  await createTask(tarefas, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-007", title: "Executar", objective: "Executar validacao.", role: "agente-cientifico", instructions: instrucoesDaTarefa });
  const papeis = path.join(root, "research", "governanca", "papeis");
  fs.mkdirSync(papeis, { recursive: true });
  fs.writeFileSync(path.join(papeis, "agente-cientifico.md"), SEM_TAREFA_PAPEL);
  const ownership = path.join(root, "propriedade.md");
  fs.writeFileSync(ownership, ["# Propriedade", "", "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |", "|---|---|---|---|---|---|---|", ""].join("\n"));
  const taskDir = path.join(tarefas, "T-007");
  const escrever = (relativo, conteudo) => {
    const alvo = path.join(root, relativo);
    fs.mkdirSync(path.dirname(alvo), { recursive: true });
    fs.writeFileSync(alvo, conteudo);
    return alvo;
  };
  // Manifesto de montagem escrito SEM `String.replace`: linhas juntas por `join`.
  const manifesto = ({ instrucoes = "Leia apenas as fontes congeladas.", fontes = [], extras = [] } = {}) => {
    const arquivo = path.join(root, "montagem.md");
    fs.writeFileSync(arquivo, [
      "---", "id: montagem:T-007", "tipo_documento: operacao.manifesto_contexto", "estado_documental: em_revisao", "autoria: Guilherme Farias Lima", "tarefa_id: T-007", "papel: agente-cientifico", `tarefa_sha256: ${shaArquivo(path.join(taskDir, "tarefa.md"))}`, "outbox: [resultado.md]", "---", "",
      "# Montagem", "", "## Instrucoes", "", instrucoes, "",
      "## Arquivos", "", "| entidade | caminho | sha256 | finalidade |", "|---|---|---|---|",
      ...fontes.map((relativo, i) => `| fonte:${i} | ${relativo} | ${shaArquivo(path.join(root, relativo))} | teste |`), "",
      "## Exclusoes", "", "| caminho | motivo |", "|---|---|", "| fontes/ignorada.md | fora do escopo |", "",
      "## Referencias nao resolvidas", "", "| referencia | motivo |", "|---|---|", "| claim:C-999 | ausente |", "",
      ...extras,
    ].join("\n"));
    return arquivo;
  };
  const montar = (manifestoPath) => mountContext({ taskDir, projectRoot: root, manifestPath: manifestoPath, ownershipPath: ownership });
  return { root, taskDir, ownership, escrever, manifesto, montar };
}

const instrucoesDoBundle = (taskDir) => fs.readFileSync(path.join(taskDir, "bundle", "instrucoes.md"));
const bundleVazio = (taskDir) => fs.readdirSync(path.join(taskDir, "bundle")).length === 0;
const codigo = (error) => error.code;

function registrar() {
  // ------------------------------------------------------------------ OP-901 (instrucoes)

  test("OP-901 controle: instrucoes com cifrao, crase, barras, pipe, Unicode e '---' chegam byte a byte ao bundle", async (t) => {
    const f = await fixture(t);
    f.montar(f.manifesto({ instrucoes: HOSTIL }));
    const bytes = instrucoesDoBundle(f.taskDir);
    assert.ok(bytes.indexOf(Buffer.from(HOSTIL, "utf8")) >= 0, "o texto hostil aparece inteiro, na mesma ordem de bytes");
    const texto = bytes.toString("utf8");
    assert.ok(texto.includes(`# Instrucoes\n\n${HOSTIL}\n\n`), "ocupa o corpo da secao, sem prefixo nem sufixo inserido");
    assert.equal(texto.split("Ultima linha sem quebra").length, 2, "nada foi duplicado");
  });

  test("OP-901 controle: plan -> build com instrucao da TAREFA contendo cifrao preserva o texto", async (t) => {
    const instrucao = "Titulo `Conditional on $C_k = O(k)$` e $` e $' e $& literais; pipe | e barra \\n.";
    const f = await fixture(t, { instrucoesDaTarefa: instrucao });
    const plano = planContext({ taskDir: f.taskDir, projectRoot: RAIZ_VIVA, includeCore: false, entities: [], outbox: ["resultado.md"] });
    assert.ok(fs.readFileSync(plano.output, "utf8").includes(instrucao), "o plano carrega a instrucao inteira");
    mountContext({ taskDir: f.taskDir, projectRoot: RAIZ_VIVA, manifestPath: plano.output });
    assert.ok(instrucoesDoBundle(f.taskDir).indexOf(Buffer.from(instrucao, "utf8")) >= 0);
  });

  // PLANTADO. Reproduz a causa de T-234: um script externo troca um trecho do manifesto por texto
  // com `$` + crase via String.replace, e o JS insere o que PRECEDE o trecho (inclusive um segundo
  // `## Instrucoes`). A ferramenta anterior montava o bundle com instrucoes cortadas e sem erro.
  test("OP-901 plantado: manifesto corrompido por String.replace com '$`' falha fechado e nada e montado", async (t) => {
    const f = await fixture(t);
    const limpo = fs.readFileSync(f.manifesto({ instrucoes: "TROCAR-AQUI" }), "utf8");
    const corrompido = limpo.replace("TROCAR-AQUI", "Titulo `Conditional on $C_k = O(k)$` e o resto do briefing que seria perdido.");
    assert.ok((corrompido.match(/^## Instrucoes$/gm) || []).length >= 2, "pre-condicao: o replace duplicou a secao (reproduz T-234)");
    fs.writeFileSync(path.join(f.root, "montagem.md"), corrompido);
    assert.throws(() => f.montar(path.join(f.root, "montagem.md")), (error) => codigo(error) === "INVALID_MANIFEST" && /repete a secao '## Instrucoes'/.test(error.message));
    assert.ok(bundleVazio(f.taskDir), "nenhum bundle parcial");
  });

  test("OP-901 plantado: o apostrofo '$' + aspa simples duplica o resto do arquivo e tambem e recusado", async (t) => {
    const f = await fixture(t);
    const limpo = fs.readFileSync(f.manifesto({ instrucoes: "TROCAR-AQUI" }), "utf8");
    fs.writeFileSync(path.join(f.root, "montagem.md"), limpo.replace("TROCAR-AQUI", "briefing com $' no meio"));
    assert.throws(() => f.montar(path.join(f.root, "montagem.md")), (error) => codigo(error) === "INVALID_MANIFEST" && /repete a secao/.test(error.message));
    assert.ok(bundleVazio(f.taskDir));
  });

  test("OP-901 caso real: o manifesto de T-234 (segunda secao Instrucoes) nao monta mais instrucoes cortadas", async (t) => {
    const real = path.join(RAIZ_VIVA, "research", "tarefas", "T-234", "manifesto-montagem.md");
    if (!fs.existsSync(real)) return t.skip("manifesto de T-234 ausente");
    const texto = fs.readFileSync(real, "utf8");
    if ((texto.match(/^## Instrucoes$/gm) || []).length < 2) return t.skip("manifesto de T-234 ja corrigido: o caso real nao existe mais");
    const f = await fixture(t);
    assert.throws(() => f.montar(real), (error) => codigo(error) === "INVALID_MANIFEST" && /repete a secao '## Instrucoes'/.test(error.message));
    assert.ok(bundleVazio(f.taskDir));
  });

  // ------------------------------------------------------------------ OP-908 (porta)

  const sidecar = (alvoRelativo, alvoArquivo, extra = {}) => [
    "---", `id: ${alvoRelativo.replace(/[^a-z0-9]+/gi, "-")}-meta`, "tipo_documento: evidencia.fonte_externa", "estado_documental: ativo", "autoria: Guilherme Farias Lima",
    "criado_em: 2026-10-12", "atualizado_em: 2026-10-12", `alvo: ${alvoRelativo}`, `alvo_sha256: ${extra.sha ?? shaArquivo(alvoArquivo)}`, "---", "", "# sidecar", "",
  ].join("\n");

  // PLANTADO: a ferramenta anterior aceitava; a corrigida recusa e o build falha nomeando a linha.
  const recusada = (f, relativo, padrao) => {
    assert.throws(() => f.montar(f.manifesto({ fontes: [relativo] })), (error) => codigo(error) === "CONTEXT_UNRESOLVED" && error.message.includes(relativo) && padrao.test(error.message), relativo);
    assert.ok(bundleVazio(f.taskDir), `nada publicado para ${relativo}`);
  };
  const aceita = (f, relativo) => {
    const r = f.montar(f.manifesto({ fontes: [relativo] }));
    assert.deepEqual(r.sources.map((s) => [s.path, s.origin]), [[relativo, "repositorio"]], relativo);
    fs.rmSync(path.join(f.taskDir, "bundle"), { recursive: true, force: true });
    fs.mkdirSync(path.join(f.taskDir, "bundle"));
  };

  test("OP-908 plantado: copia em fontes-tNNN/ sem cabecalho e recusada (md, txt e js)", async (t) => {
    const f = await fixture(t);
    f.escrever("fontes/fontes-t999/nu.md", "# sem front matter\n");
    f.escrever("fontes/fontes-t999/nu.txt", "dado cru\n");
    f.escrever("fontes/fontes-t999/nu.js", "module.exports = 1;\n");
    f.escrever("fontes/fontes-t999/meia.js", "// research-meta\n// id: x\nmodule.exports = 1;\n");
    for (const relativo of ["fontes/fontes-t999/nu.md", "fontes/fontes-t999/nu.txt", "fontes/fontes-t999/nu.js", "fontes/fontes-t999/meia.js"]) recusada(f, relativo, /sem cabecalho/);
  });

  test("OP-908 plantado: sidecar com alvo_sha256 errado, sem alvo ou orfao e recusado", async (t) => {
    const f = await fixture(t);
    const a = f.escrever("fontes/fontes-t999/a.txt", "bytes originais\n");
    f.escrever("fontes/fontes-t999/a.txt.meta.md", sidecar("fontes/fontes-t999/a.txt", a, { sha: "a".repeat(64) }));
    recusada(f, "fontes/fontes-t999/a.txt", /mudou de bytes/);
    const b = f.escrever("fontes/fontes-t999/b.txt", "outro\n");
    f.escrever("fontes/fontes-t999/b.txt.meta.md", sidecar("fontes/fontes-t999/outro-nome.txt", b));
    recusada(f, "fontes/fontes-t999/b.txt", /'alvo' do sidecar/);
    f.escrever("fontes/fontes-t999/orfao.txt.meta.md", sidecar("fontes/fontes-t999/orfao.txt", a));
    recusada(f, "fontes/fontes-t999/orfao.txt.meta.md", /sidecar orfao/);
  });

  test("OP-908 plantado: raiz fontes-* fora do padrao da norma (maiuscula, outro nome) e recusada mesmo com cabecalho", async (t) => {
    const f = await fixture(t);
    const cab = "---\nid: X\ntipo_documento: evidencia.fonte_externa\nestado_documental: ativo\nautoria: Guilherme Farias Lima\ncriado_em: 2026-10-12\natualizado_em: 2026-10-12\n---\n\n# x\n";
    f.escrever("fontes-T998/x.md", cab);
    f.escrever("fontes-externas-t998/x.md", cab);
    // T-328: `fontes-*` na RAIZ do projeto (qualquer nome, `fontes-t999` inclusive) esta fora do padrao; sob `fontes/` so `fontes-tNNN` passa.
    recusada(f, "fontes-T998/x.md", /fora do padrao/);
    recusada(f, "fontes-externas-t998/x.md", /fora do padrao/);
    f.escrever("fontes/fontes-T998/x.md", cab);
    f.escrever("fontes/lixo/x.md", cab);
    f.escrever("fontes/t999/x.md", cab);
    recusada(f, "fontes/fontes-T998/x.md", /nao e classe de copia congelada/);
    recusada(f, "fontes/lixo/x.md", /nao e classe de copia congelada/);
    recusada(f, "fontes/t999/x.md", /nao e classe de copia congelada/);
  });

  test("OP-908 controle: copia com sidecar valido, front matter proprio, research-meta completo ou o proprio sidecar entra", async (t) => {
    const f = await fixture(t);
    const a = f.escrever("fontes/fontes-t999/a.txt", "bytes originais\n");
    f.escrever("fontes/fontes-t999/a.txt.meta.md", sidecar("fontes/fontes-t999/a.txt", a));
    aceita(f, "fontes/fontes-t999/a.txt");
    aceita(f, "fontes/fontes-t999/a.txt.meta.md");
    f.escrever("fontes/fontes-t999/fm.md", "---\nid: FM-1\ntipo_documento: evidencia.fonte_externa\nestado_documental: ativo\nautoria: Guilherme Farias Lima\ncriado_em: 2026-10-12\natualizado_em: 2026-10-12\n---\n\n# com cabecalho proprio\n");
    aceita(f, "fontes/fontes-t999/fm.md");
    f.escrever("fontes/fontes-t999/rm.js", "// research-meta\n// id: rm\n// tipo_documento: evidencia.codigo\n// estado_documental: ativo\n// autoria: Guilherme Farias Lima\n// criado_em: 2026-10-12\n// atualizado_em: 2026-10-12\nmodule.exports = 1;\n");
    aceita(f, "fontes/fontes-t999/rm.js");
  });

  test("OP-908 controle: nascido no repositorio sem cabecalho (AGENTS.md, package.json, test/run.js, artigos/) continua entrando", async (t) => {
    const f = await fixture(t);
    f.escrever("AGENTS.md", "# sem front matter\n");
    f.escrever("package.json", "{\"name\":\"x\"}\n");
    f.escrever("test/run.js", "\"use strict\";\n");
    f.escrever("artigos/05_x/pt/main.tex", "\\documentclass{article}\n");
    for (const relativo of ["AGENTS.md", "package.json", "test/run.js", "artigos/05_x/pt/main.tex"]) aceita(f, relativo);
  });

  test("OP-908 caso real: todo arquivo de fontes-t225/ (as copias que entraram sem cabecalho em T-225) continua aceito", async (t) => {
    const raiz = path.join(RAIZ_VIVA, "fontes", "fontes-t225");
    if (!fs.existsSync(raiz)) return t.skip("fontes/fontes-t225/ ausente");
    const existentes = fs.readdirSync(raiz, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => path.relative(RAIZ_VIVA, path.join(e.parentPath ?? e.path, e.name)).split(path.sep).join("/"));
    // Copia cujo `alvo_sha256` nao bate com os bytes do CHECKOUT (medido em T-243: os `integral/*.layout.txt`
    // tem o digest gravado em CRLF e um checkout com `eol=lf` entrega LF) e recusada por design: o mesmo
    // defeito reprova em `validar.js`. Fica fora deste caso e e contada, para o denominador nao mentir.
    const divergente = (relativo) => {
      const alvo = relativo.endsWith(".meta.md") ? relativo.slice(0, -".meta.md".length) : relativo;
      const lado = `${alvo}.meta.md`;
      if (!fs.existsSync(path.join(RAIZ_VIVA, lado)) || !fs.existsSync(path.join(RAIZ_VIVA, alvo))) return false;
      const declarado = fs.readFileSync(path.join(RAIZ_VIVA, lado), "utf8").match(/^alvo_sha256: ([0-9a-f]{64})s*$/m)?.[1];
      return declarado !== undefined && declarado !== shaArquivo(path.join(RAIZ_VIVA, alvo));
    };
    const todos = existentes.filter((relativo) => !divergente(relativo));
    t.diagnostic(`fontes/fontes-t225/: ${existentes.length} arquivos, ${todos.length} conferidos, ${existentes.length - todos.length} fora por digest de sidecar divergente do checkout`);
    assert.ok(todos.length > 0, "denominador: ha arquivos para conferir");
    const f = await fixture(t);
    const manifesto = f.manifesto({ fontes: [] });
    const linhas = todos.map((relativo, i) => `| real:${i} | ${relativo} | ${shaArquivo(path.join(RAIZ_VIVA, relativo))} | teste |`);
    const texto = fs.readFileSync(manifesto, "utf8").split("\n");
    const ponto = texto.findIndex((l) => l === "|---|---|---|---|");
    texto.splice(ponto + 1, 0, ...linhas);
    fs.writeFileSync(manifesto, texto.join("\n"));
    const r = mountContext({ taskDir: f.taskDir, projectRoot: RAIZ_VIVA, manifestPath: manifesto, ownershipPath: f.ownership, maxBytes: 100000000 });
    assert.equal(r.sources.length, todos.length);
    assert.ok(r.sources.every((s) => s.origin === "repositorio"));
  });

  // ------------------------------------------------------------------ OP-1010 (T-305): allowlist derivada do contrato

  // Contrato de tarefa de claim (a redacao de T-299/T-301: nomes bare, em prosa) e de pesquisa simples.
  const CLAIM_PROSA = "Entregar prova.md e evidencia.md novos (rascunho do dossie C-113), com resultado.md e propostas.md.";
  const MANIFESTO_TAREFA = (corpo) => `# T\n\n## Objetivo\n\nObjetivo.\n\n## Instrucoes\n\n${corpo}\n`;

  test("OP-1010 saidasDoContrato: tarefa de claim nomeia prova.md e evidencia.md; pesquisa simples nao nomeia nada", () => {
    const { saidasDoContrato } = require("../ferramentas/montar-contexto.js");
    assert.deepEqual(saidasDoContrato(MANIFESTO_TAREFA(CLAIM_PROSA)), ["evidencia.md", "prova.md"]);
    assert.deepEqual(saidasDoContrato(MANIFESTO_TAREFA("Medir a tabela e relatar.")), []);
    assert.deepEqual(saidasDoContrato(""), []);
    assert.deepEqual(saidasDoContrato(undefined), []);
    // Forma com `outbox/` entre crases (T-300 usa `outbox/evidencia.md`), caminho concreto e padrao tipado.
    assert.deepEqual(saidasDoContrato(MANIFESTO_TAREFA("Gravar `outbox/dados/saida.dat` e `outbox/tabelas/*.dat`.")), ["dados/saida.dat", "tabelas/*.dat"]);
    assert.deepEqual(saidasDoContrato(MANIFESTO_TAREFA("Gravar `outbox/evidencia.md`.")), ["evidencia.md"]);
    // So `## Objetivo` e `## Instrucoes` contam: o mesmo nome em outra secao nao entra.
    assert.deepEqual(saidasDoContrato("# T\n\n## Objetivo\n\nx\n\n## Notas\n\nprova.md `outbox/y.md`\n"), []);
  });

  test("OP-1010 saidasDoContrato: nenhum caminho arbitrario entra (ataques)", () => {
    const { saidasDoContrato } = require("../ferramentas/montar-contexto.js");
    const ataques = [
      "`outbox/../fora.md`", "`outbox//etc/x.md`", "`outbox/C:/x.md`", "`outbox/**/*.md`", "`outbox/*.md`", "`outbox/a/b/*`", "`outbox/dir/*`",
      "`outbox/MANIFESTO.md`", "`outbox/codigo`", "`outbox/`", "`outbox/com espaco.md`", "`outbox/a,b.md`", "`outbox/x (opcional).md`", "`outbox/a/../../b.md`",
      "`outbox/x.md\u0000`", "`outbox/a/?.md`", "`outbox/a/[ab].md`", "`outbox/a/*.m*d`",
    ];
    for (const ataque of ataques) assert.deepEqual(saidasDoContrato(MANIFESTO_TAREFA(`Gravar ${ataque}.`)), [], `nao pode entrar: ${ataque}`);
    // Os dois nomes bare sao uma lista FECHADA e so valem como palavra inteira, fora de caminho.
    for (const prosa of ["ver research/evidencias/_templates/prova.md", "seguir research/schemas/evidencia.schema.md", "minha-prova.md", "reprova.md", "prova.md.bak", "evidencias.md", "outro.md", "./prova.md", "a/evidencia.md"]) {
      assert.deepEqual(saidasDoContrato(MANIFESTO_TAREFA(prosa)), [], `nao pode entrar: ${prosa}`);
    }
    // E o que e permitido sai ordenado e sem duplicata.
    assert.deepEqual(saidasDoContrato(MANIFESTO_TAREFA("prova.md, prova.md, `outbox/prova.md` e evidencia.md")), ["evidencia.md", "prova.md"]);
  });

  test("OP-1010 planContext e bundle: contrato de claim recebe prova.md e evidencia.md como opcionais; pesquisa simples segue so com o do papel", async (t) => {
    const { validateOutboxWrite, lerAllowlist } = require("../ferramentas/montar-contexto.js");
    const raiz = temporario(t), tarefas = path.join(raiz, "tarefas");
    const morte = "criterio de teste: a asercao seguinte nao se sustenta";
    const claim = await createTask(tarefas, { morte, id: "T-9601", title: "Claim ficticia", objective: "Fechar o rascunho de claim.", role: "agente-cientifico", instructions: CLAIM_PROSA });
    const simples = await createTask(tarefas, { morte, id: "T-9602", title: "Pesquisa simples", objective: "Medir uma tabela.", role: "agente-cientifico", instructions: "Medir e relatar em resultado.md." });
    const planoClaim = planContext({ taskDir: claim.directory, projectRoot: RAIZ_VIVA, includeCore: false, entities: [], outbox: ["resultado.md"] });
    const textoClaim = fs.readFileSync(planoClaim.output, "utf8");
    assert.match(textoClaim, /^outbox: \[resultado\.md\]$/m, "so resultado.md e obrigatorio");
    const opcionaisClaim = (textoClaim.match(/^outbox_opcional: \[(.*)\]$/m) || [])[1].split(", ");
    for (const nome of ["prova.md", "evidencia.md", "propostas.md"]) assert.ok(opcionaisClaim.includes(nome), `${nome} nos opcionais: ${opcionaisClaim}`);
    const bundleClaim = mountContext({ taskDir: claim.directory, projectRoot: RAIZ_VIVA, manifestPath: planoClaim.output });
    const dirBundle = path.join(bundleClaim.output);
    for (const nome of ["resultado.md", "prova.md", "evidencia.md", "propostas.md"]) assert.equal(validateOutboxWrite(dirBundle, nome), path.join(claim.directory, "outbox", nome));
    for (const negado of ["extra.md", "../fora.md", "prova.md.bak", "dados/prova.md"]) assert.throws(() => validateOutboxWrite(dirBundle, negado), undefined, `nao pode escrever ${negado}`);
    const lista = lerAllowlist(fs.readFileSync(path.join(dirBundle, "outbox", "MANIFESTO.md"), "utf8").split("---")[2]);
    assert.deepEqual(lista.filter((a) => a.obrigatoria).map((a) => a.nome), ["resultado.md"], "a entrega continua cobrando so resultado.md");
    assert.ok(lista.some((a) => a.nome === "prova.md" && !a.obrigatoria));

    const planoSimples = planContext({ taskDir: simples.directory, projectRoot: RAIZ_VIVA, includeCore: false, entities: [], outbox: ["resultado.md"] });
    const opcionaisSimples = (fs.readFileSync(planoSimples.output, "utf8").match(/^outbox_opcional: \[(.*)\]$/m) || [])[1].split(", ");
    assert.ok(!opcionaisSimples.includes("prova.md") && !opcionaisSimples.includes("evidencia.md"), `pesquisa simples nao ganha prova.md/evidencia.md: ${opcionaisSimples}`);
    assert.ok(opcionaisSimples.includes("propostas.md"), "o que o papel autoriza continua la");
    const bundleSimples = mountContext({ taskDir: simples.directory, projectRoot: RAIZ_VIVA, manifestPath: planoSimples.output });
    assert.throws(() => validateOutboxWrite(bundleSimples.output, "prova.md"), /nao autorizada/);
  });
}

if (require.main === module) registrar();

module.exports = { registrar, fixture, HOSTIL };
