// research-meta
// id: research.tarefas.t-048.labs-separacao
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-25
// atualizado_em: 2026-08-25
"use strict";

// Sonda do criterio de morte de T-048.
//
// O criterio e: "Rodar `labs.js encerrar` com o mesmo ator registrado como diretor do lab:
// se a transicao for aceita, a tarefa derivada falhou." Este arquivo executa exatamente
// isso, mais os controles que provam que a sonda sabe distinguir aceite de recusa.
//
// POLARIDADE, e ela e deliberada: os blocos marcados VERMELHO afirmam o comportamento
// DESEJADO e falham contra o labs.js de 2026-08-25 (sha256 f4a86e8e5cba9f04..., o congelado
// no bundle desta tarefa). Ficam vermelhos ate o conserto existir. Os blocos marcados VERDE
// passam hoje e existem para mostrar que a recusa E detectavel por esta bancada — sem eles,
// "tudo foi aceito" seria indistinguivel de "a bancada nao mede nada".
//
// Por isso este arquivo NAO deve entrar no `npm test` antes do conserto: ele e a medicao da
// ausencia, nao a regressao do conserto. Quem integrar o conserto liga os dois vermelhos.
//
// Nada aqui toca `research/labs/` do repositorio: cada caso monta uma raiz de projeto
// descartavel em os.tmpdir() e roda o labs.js real dentro dela, porque `LABS` em labs.js:30
// e derivado de `__dirname` e nao aceita injecao.

const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

// codigo/ -> outbox/ -> T-048/ -> tarefas/ -> research/ -> raiz do projeto
const PROJECT_ROOT = path.resolve(__dirname, "..", "..", "..", "..", "..");
const FERRAMENTAS = path.join(PROJECT_ROOT, "research", "ferramentas");

// O lab de teste nasce COM `lab.log.md`, que e o estado dos 18 labs reais do repositorio.
// `labs.js criar` nao pareia esse arquivo (ver o caso M3 abaixo), entao sintetiza-lo aqui e
// o unico jeito de exercitar o caminho de encerramento por inteiro.
const LOG_INICIAL = [
  "---",
  "id: research.historico.labs-cobaia-lab",
  "tipo_documento: operacao.historico_arquivo",
  "estado_documental: ativo",
  "autoria: Guilherme Farias Lima",
  "alvo: research/labs/cobaia/lab.md",
  "criado_em: 2026-08-25",
  "atualizado_em: 2026-08-25",
  "---",
  "",
  "# Historico — lab.md",
  "",
  "## Entradas",
  "",
  "| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |",
  "|--:|------|-------|--------|--------------|--------|---------------|",
  "| 1 | 2026-08-25 | arquiteto | fixture de T-048 | criacao | lab cobaia para medir a separacao de atores no encerramento | 000000000000 |",
  "",
].join("\n");

const LAB_INICIAL = [
  "---",
  "id: LAB-COBAIA",
  "tipo_documento: investigacao.lab",
  "estado_documental: ativo",
  "autoria: Guilherme Farias Lima",
  "estado_lab: em_curso",
  "origem: fixture de T-048",
  "criado_em: 2026-08-25",
  "atualizado_em: 2026-08-25",
  "---",
  "",
  "# LAB-COBAIA — Lab cobaia",
  "",
  "## Objeto",
  "",
  "quantidade cobaia, existe so para ser encerrada nesta bancada",
  "",
  "## O que este lab NÃO é",
  "",
  "nada",
  "",
  "## Herança",
  "",
  "T-048",
  "",
  "## Critério de encerramento",
  "",
  "encerra quando a medicao de T-048 terminar",
  "",
  "## Técnicas descartadas",
  "",
  "## Dados a conferir",
  "",
  "nenhum",
  "",
].join("\n");

// Raiz descartavel: `research/ferramentas/` copiado do repositorio (labs.js exige os tres
// irmaos que ele requer em labs.js:25-27) e um `research/labs/cobaia/` recem-nascido.
function montarRaiz(comHistorico = true) {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "t048-labs-"));
  const ferramentas = path.join(raiz, "research", "ferramentas");
  fs.mkdirSync(ferramentas, { recursive: true });
  for (const f of fs.readdirSync(FERRAMENTAS)) {
    if (f.endsWith(".js")) fs.copyFileSync(path.join(FERRAMENTAS, f), path.join(ferramentas, f));
  }
  const lab = path.join(raiz, "research", "labs", "cobaia");
  fs.mkdirSync(lab, { recursive: true });
  fs.writeFileSync(path.join(lab, "lab.md"), LAB_INICIAL, "utf8");
  if (comHistorico) fs.writeFileSync(path.join(lab, "lab.log.md"), LOG_INICIAL, "utf8");
  return raiz;
}

function labs(raiz, ...args) {
  const r = spawnSync(process.execPath, [path.join(raiz, "research", "ferramentas", "labs.js"), ...args], {
    cwd: raiz, encoding: "utf8",
  });
  return { code: r.status, saida: `${r.stdout || ""}${r.stderr || ""}`.trim() };
}

// Le do disco, nao da saida do comando: o caso M1 mostra que os dois discordam.
function estadoEmDisco(raiz) {
  const texto = fs.readFileSync(path.join(raiz, "research", "labs", "cobaia", "lab.md"), "utf8");
  const campo = (nome) => (texto.match(new RegExp(`^${nome}: (.*)$`, "m")) || [, null])[1];
  return { estado_lab: campo("estado_lab"), desfecho: campo("desfecho") };
}

function historico(raiz) {
  const p = path.join(raiz, "research", "labs", "cobaia", "lab.log.md");
  if (!fs.existsSync(p)) return [];
  return fs.readFileSync(p, "utf8").split("\n")
    .filter((l) => /^\| *[0-9]+ *\|/.test(l))
    .map((l) => l.split("|").map((c) => c.trim()));
}

// Faz `ator` ser o diretor do lab no unico lugar onde labs.js sabe registrar autoria: a
// coluna `papel` de `lab.log.md`, escrita por appendHistory em labs.js:183-188. Nenhum campo
// de `lab.md` guarda diretor — e esse e o achado central de T-048.
function dirigirComo(raiz, ator) {
  const r = labs(raiz, "atualizar", "--lab", "cobaia", "--ator", ator, "--objeto",
    `objeto formulado pelo diretor ${ator}`);
  assert.equal(r.code, 0, `a montagem do cenario precisa passar: ${r.saida}`);
  const ultima = historico(raiz).at(-1);
  assert.equal(ultima[3], ator, "o ator que dirigiu tem de ficar registrado no historico");
  return r;
}

// ---------------------------------------------------------------------------
// VERDE — controles. Passam hoje. Provam que a bancada detecta recusa.
// ---------------------------------------------------------------------------

test("controle: desfecho fora de DESFECHOS e recusado e nao move o lab", () => {
  const raiz = montarRaiz();
  const r = labs(raiz, "encerrar", "--lab", "cobaia", "--ator", "agente-1", "--desfecho", "lixo");
  assert.notEqual(r.code, 0);
  assert.match(r.saida, /desfecho invalido/);
  assert.equal(estadoEmDisco(raiz).estado_lab, "em_curso");
});

test("controle: encerrar sem --desfecho e recusado e nao move o lab", () => {
  const raiz = montarRaiz();
  const r = labs(raiz, "encerrar", "--lab", "cobaia", "--ator", "agente-1");
  assert.notEqual(r.code, 0);
  assert.match(r.saida, /--desfecho obrigatorio/);
  assert.equal(estadoEmDisco(raiz).estado_lab, "em_curso");
});

// ---------------------------------------------------------------------------
// VERMELHO — o criterio de morte. Falha contra labs.js f4a86e8e5cba9f04.
// ---------------------------------------------------------------------------

test("criterio de morte: o diretor do lab nao pode encerrar o proprio lab", () => {
  const raiz = montarRaiz();
  dirigirComo(raiz, "agente-1");

  const r = labs(raiz, "encerrar", "--lab", "cobaia", "--ator", "agente-1", "--desfecho", "abandonada");

  assert.notEqual(r.code, 0, "encerrar com o ator que dirigiu o lab tem de ser recusado");
  assert.equal(estadoEmDisco(raiz).estado_lab, "em_curso", "o lab nao pode ter sido encerrado");
});

test("criterio de morte: encerrar exige --ator, e ator ausente nao vale por omissao", () => {
  const raiz = montarRaiz();
  dirigirComo(raiz, "agente-1");

  // Sem `--ator`, appendHistory grava o literal "diretor" (labs.js:186), entao a omissao
  // produz um encerramento que nem sequer nomeia quem o fez.
  const r = labs(raiz, "encerrar", "--lab", "cobaia", "--desfecho", "abandonada");

  assert.notEqual(r.code, 0, "encerrar sem ator tem de ser recusado");
  assert.equal(estadoEmDisco(raiz).estado_lab, "em_curso");
});

test("segundo ator distinto encerra, e esse caminho continua aberto apos o conserto", () => {
  const raiz = montarRaiz();
  dirigirComo(raiz, "agente-1");

  const r = labs(raiz, "encerrar", "--lab", "cobaia", "--ator", "agente-2", "--desfecho", "abandonada");

  assert.equal(r.code, 0, `o encerramento por segundo ator tem de continuar passando: ${r.saida}`);
  assert.deepEqual(estadoEmDisco(raiz), { estado_lab: "encerrada", desfecho: "abandonada" });
  assert.equal(historico(raiz).at(-1)[3], "agente-2");
});

// ---------------------------------------------------------------------------
// VERMELHO — achados vizinhos, medidos ao reproduzir o criterio. Nao sao o criterio
// de morte de T-048; ficam aqui porque a bancada ja os executa.
// ---------------------------------------------------------------------------

test("M1: escrita nao e atomica — falha declarada deixa o encerramento gravado e sem rastro", () => {
  const raiz = montarRaiz(false); // lab sem lab.log.md, que e o que `labs.js criar` produz

  const r = labs(raiz, "encerrar", "--lab", "cobaia", "--ator", "agente-1", "--desfecho", "abandonada");
  assert.notEqual(r.code, 0, "o comando de fato reporta falha");
  assert.match(r.saida, /historico ausente/);

  // labs.js:176 grava o arquivo ANTES de labs.js:183 chamar appendHistory. appendHistory
  // lanca, o CLI reporta erro, e a escrita destrutiva fica.
  assert.equal(estadoEmDisco(raiz).estado_lab, "em_curso",
    "comando que reporta falha nao pode ter encerrado o lab");
  assert.equal(historico(raiz).length, 0);
});

test("M2: encerrar nao e guardado por estado — reencerrar troca o desfecho de outro ator", () => {
  const raiz = montarRaiz();
  assert.equal(labs(raiz, "encerrar", "--lab", "cobaia", "--ator", "agente-2", "--desfecho", "resolvida").code, 0);
  assert.equal(estadoEmDisco(raiz).desfecho, "resolvida");

  const r = labs(raiz, "encerrar", "--lab", "cobaia", "--ator", "agente-1", "--desfecho", "abandonada");

  assert.notEqual(r.code, 0, "reencerrar lab ja encerrado tem de ser recusado");
  assert.equal(estadoEmDisco(raiz).desfecho, "resolvida", "o desfecho de quem encerrou primeiro tem de sobreviver");
});

test("M3: `labs.js criar` tem de parear lab.log.md no mesmo ato", () => {
  const raiz = montarRaiz();
  const r = labs(raiz, "criar", "--nome", "Pareamento", "--objeto",
    "verificar se criar pareia o historico do lab", "--encerramento",
    "encerra quando a medicao de T-048 terminar");
  assert.equal(r.code, 0, r.saida);

  // historico-de-arquivo.md secao 1: "Para todo X.md sob research/ existe X.log.md, criado
  // no mesmo ato que X.md". `labs.js criar` grava so lab.md (labs.js:104).
  assert.ok(fs.existsSync(path.join(raiz, "research", "labs", "pareamento", "lab.log.md")),
    "criar tem de parear lab.log.md");
});
