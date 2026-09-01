// research-meta
// id: research.testes.planejar
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-01
// atualizado_em: 2026-09-01
//
// Testes de `research/ferramentas/planejar.js` que nao cabem em `operacao.test.js` (5.099 linhas
// em 2026-09-01). Cada teste usa raiz temporaria e nunca escreve na fila real.
"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const { criar } = require("../ferramentas/planejar.js");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");

test("Z-033: marcarEmTarefa preserva o que ja existe sob '## Decisão' ao gravar a marca do planejador", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-planejar-z033-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const arquivoOp = path.join(raiz, "OP-990-fixture.md");
  const decisaoRedigida = "Aceita: as duas medicoes conferem (21 bloqueadas; 14 atras de OP encerrada).";
  const notaFinal = "Nota posterior que tambem nao pode sumir.";
  fs.writeFileSync(arquivoOp, [
    "---",
    "id: OP-990",
    "tipo_documento: investigacao.oportunidade",
    "estado_documental: ativo",
    "autoria: Guilherme Farias Lima",
    "tipo: defeito",
    "estado: aberta",
    "criado_em: 2026-09-01",
    "atualizado_em: 2026-09-01",
    "---",
    "",
    "# OP-990 — fixture",
    "",
    "## Oportunidade",
    "",
    "uma frase falseavel",
    "",
    "## Decisão",
    "",
    decisaoRedigida,
    "",
    notaFinal,
    "",
  ].join("\n"), "utf8");
  try {
    const op = {
      id: "OP-990",
      tipo: "defeito",
      estado: "aberta",
      titulo: "fixture de Z-033",
      oportunidade: "uma frase falseavel",
      morte: "se a marca apagar o texto da decisao",
      // `marcarEmTarefa` resolve o arquivo por `path.join(PROJECT_ROOT, op.caminho)`, como
      // `lerOportunidades` o produz; a fixture fica fora do projeto e entra por caminho relativo.
      caminho: path.relative(PROJECT_ROOT, arquivoOp).split(path.sep).join("/"),
    };
    const r = await criar(op, { root, prioridade: 3 });
    assert.match(r.tarefa, /^T-\d+$/);
    const depois = fs.readFileSync(arquivoOp, "utf8");
    assert.match(depois, /^estado: em_tarefa$/m, "a OP e marcada em_tarefa");
    const iTitulo = depois.indexOf("## Decisão");
    const iMarca = depois.indexOf("**Aceita pelo planejador em");
    const iDecisao = depois.indexOf(decisaoRedigida);
    const iNota = depois.indexOf(notaFinal);
    assert(iMarca > iTitulo, "a marca fica abaixo do titulo");
    assert(iDecisao > iMarca, `a decisao redigida continua no arquivo, depois da marca:\n${depois}`);
    assert(iNota > iDecisao, "o resto do documento continua na mesma ordem");
    assert.equal(depois.indexOf("## Decisão", iTitulo + 1), -1, "o titulo nao e duplicado");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("Z-038: titulo '## Decisão' na ultima linha sem quebra final recebe a marca depois dele, nao antes do front matter", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-planejar-z038-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const arquivoOp = path.join(raiz, "OP-992-fixture.md");
  fs.writeFileSync(arquivoOp, "---\nid: OP-992\nestado: aberta\natualizado_em: 2026-09-01\n---\n\n## Oportunidade\n\numa frase falseavel\n\n## Decisão", "utf8");
  try {
    await criar({
      id: "OP-992", tipo: "defeito", estado: "aberta", titulo: "fixture de Z-038",
      oportunidade: "uma frase falseavel", morte: "se a marca for parar antes do front matter",
      caminho: path.relative(PROJECT_ROOT, arquivoOp).split(path.sep).join("/"),
    }, { root, prioridade: 3 });
    const depois = fs.readFileSync(arquivoOp, "utf8");
    assert(depois.startsWith("---\nid: OP-992"), "o front matter continua na primeira linha:\n" + depois);
    assert(depois.indexOf("**Aceita pelo planejador em") > depois.indexOf("## Decisão"), "a marca vem depois do titulo");
    assert.match(depois, /## Decisão\n\n\*\*Aceita pelo planejador em/);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("Z-033: sem titulo '## Decisão', a marca cria a secao no fim sem tocar o resto", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-planejar-z033b-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const arquivoOp = path.join(raiz, "OP-991-fixture.md");
  const corpo = "## Oportunidade\n\numa frase falseavel\n\n## Busca de duplicata\n\nnada encontrado\n";
  fs.writeFileSync(arquivoOp, `---\nid: OP-991\nestado: aberta\natualizado_em: 2026-09-01\n---\n\n${corpo}`, "utf8");
  try {
    await criar({
      id: "OP-991", tipo: "defeito", estado: "aberta", titulo: "fixture b de Z-033",
      oportunidade: "uma frase falseavel", morte: "se apagar a busca de duplicata",
      caminho: path.relative(PROJECT_ROOT, arquivoOp).split(path.sep).join("/"),
    }, { root, prioridade: 3 });
    const depois = fs.readFileSync(arquivoOp, "utf8");
    assert(depois.includes("## Busca de duplicata\n\nnada encontrado"), "o corpo anterior sobrevive");
    assert(depois.lastIndexOf("## Decisão") > depois.indexOf("nada encontrado"), "a secao nova vai para o fim");
    assert.match(depois, /\*\*Aceita pelo planejador em/);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});
