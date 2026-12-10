// research-meta
// id: research.testes.fontes-raiz-t328
// tipo_documento: evidencia.codigo
// estado_documental: em_revisao
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-10
// atualizado_em: 2026-12-10
"use strict";

// T-328: as raizes `fontes-legadas/` e `fontes-tNNN/` moram sob `fontes/`. Este arquivo exercita, com fixtures positivas e
// NEGATIVAS, (1) o ponto unico de resolucao `lib/legado.js` (compatibilidade com o nome antigo), (2) `validar.js`
// (padrao ancorado, sidecar com `alvo` antigo, wikilink antigo), (3) `propriedade.js` (origem_legada antiga), (4) a
// guarda de superficie e a excecao nomeada de `fontes-t225`, (5) a porta de `montar-contexto.js`, (6) `sobrepor-nota`,
// (7) o painel e (8) a ancora de AGENTS.md §4 na catraca. Destino instalado: research/testes/fontes-raiz-t328.test.js
// (entra em ARQUIVOS de test/run.js). Roda sozinho por `node --test`.

const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const RAIZ_VIVA = path.resolve(__dirname, "..", "..");
const legado = require("../../lib/legado.js");
const { validateResearch } = require("../ferramentas/validar.js");
const { OwnershipError, parseOwnership, validateOwnership } = require("../ferramentas/propriedade.js");
const guardas = require("../ferramentas/guardas-superficie.js");
const { mountContext } = require("../ferramentas/montar-contexto.js");
const { createTask } = require("../ferramentas/tarefas.js");
const { sobrepor } = require("../ferramentas/sobrepor-nota.js");
const { resolverLinkDe } = require("../ferramentas/painel/servidor.js");

const sha = (valor) => crypto.createHash("sha256").update(valor).digest("hex");

function raizTemp(t, prefixo = "t328-") {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), prefixo));
  t.after(() => fs.rmSync(raiz, { recursive: true, force: true }));
  fs.mkdirSync(path.join(raiz, "research"), { recursive: true });
  const w = (rel, conteudo) => { const a = path.join(raiz, ...rel.split("/")); fs.mkdirSync(path.dirname(a), { recursive: true }); fs.writeFileSync(a, conteudo); return a; };
  return { raiz, w };
}

function sidecar(alvo, alvoSha, id) {
  return ["---", `id: ${id}`, "tipo_documento: evidencia.fonte_primaria", "estado_documental: final", "autoria: Guilherme Farias Lima", "criado_em: 2026-12-10", "atualizado_em: 2026-12-10",
    `alvo: ${alvo}`, `alvo_sha256: ${alvoSha}`, "---", "", "# sidecar", ""].join("\n");
}
function historico(alvo, conteudo) {
  return ["---", `id: research.historico.${alvo.replace(/[^A-Za-z0-9]+/g, "-")}`, "tipo_documento: operacao.historico_arquivo", "estado_documental: ativo", "autoria: Guilherme Farias Lima", `alvo: ${alvo}`,
    "criado_em: 2026-12-10", "atualizado_em: 2026-12-10", "---", "", "## Entradas", "", "| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |", "|--:|------|-------|--------|--------------|--------|---------------|",
    `| 1 | 2026-12-10 | agente-cientifico | teste | criacao | fixture de fonte externa conforme para o teste de T-328 | ${sha(conteudo).slice(0, 12)} |`, ""].join("\n");
}

// Raiz com `fontes/fontes-t999/a.txt` conforme; `alvoNoSidecar` permite gravar o `alvo` na forma ANTIGA (anterior a T-328).
function copiaConforme(t, { alvoNoSidecar = "fontes/fontes-t999/a.txt" } = {}) {
  const f = raizTemp(t);
  const txt = "texto integral de fonte externa\n";
  f.w("fontes/fontes-t999/a.txt", txt);
  const sc = sidecar(alvoNoSidecar, sha(txt), "fx.a");
  f.w("fontes/fontes-t999/a.txt.meta.md", sc);
  f.w("fontes/fontes-t999/a.txt.meta.log.md", historico("fontes/fontes-t999/a.txt.meta.md", sc));
  return { ...f, issues: () => validateResearch(f.raiz).issues.filter((i) => /fontes/.test(i)) };
}

function registrar() {
  // ---------------------------------------------------------------------------- (1) lib/legado.js
  test("T-328 lib: resolverCompat tenta o caminho como esta, depois o prefixo fontes/, e so para o nome antigo", (t) => {
    const { raiz, w } = raizTemp(t);
    w("fontes/fontes-legadas/brain/R.md", "x"); w("fontes/fontes-t999/a.txt", "y"); w("fontes/fontes-lixo/z.txt", "z"); w("research/x.md", "r");
    const c = legado.resolverCompat(raiz, "fontes-legadas/brain/R.md");
    assert.deepEqual([c.relativo, c.compat], ["fontes/fontes-legadas/brain/R.md", true]);
    assert.equal(legado.resolverCompat(raiz, "fontes-t999/a.txt").relativo, "fontes/fontes-t999/a.txt");
    assert.equal(legado.resolverCompat(raiz, "fontes/fontes-legadas/brain/R.md").compat, false, "caminho novo: literal, sem compat");
    assert.equal(legado.resolverCompat(raiz, "research/x.md").compat, false);
    // NEGATIVOS: nada alem do padrao antigo ganha o prefixo
    for (const pedido of ["fontes-lixo/z.txt", "fontes-legadas/../research/x.md", "Fontes-Legadas/brain/R.md", "fontes-t999x/a.txt", "fontes-legadas/brain/FALTA.md"]) {
      const r = legado.resolverCompat(raiz, pedido);
      assert.equal(r.compat, false, pedido);
      assert.equal(r.relativo, pedido, "pedido devolvido intacto");
      // (`..` normaliza para research/x.md, que existe: o que importa e que NAO houve compat nem prefixo fontes/)
      if (!pedido.includes("..")) assert.equal(fs.existsSync(r.absoluto), false, `${pedido} nao pode resolver para arquivo existente`);
    }
  });

  test("T-328 lib: relativoLegado grava o caminho NOVO quando o arquivo esta la; o antigo so em arvore nao movida", (t) => {
    const nova = raizTemp(t); nova.w("fontes/fontes-legadas/brain/R.md", "x");
    assert.equal(legado.relativoLegado(nova.raiz, "brain", "R.md"), "fontes/fontes-legadas/brain/R.md");
    assert.equal(legado.raizLegada(nova.raiz), "fontes/fontes-legadas");
    const velha = raizTemp(t); velha.w("fontes-legadas/brain/R.md", "x");
    assert.equal(legado.relativoLegado(velha.raiz, "brain", "R.md"), "fontes-legadas/brain/R.md");
    assert.deepEqual(legado.RAIZES_PRESERVADAS, ["fontes/fontes-legadas", "fontes-legadas"]);
  });

  test("T-328 lib: partesLegadas, candidatosLegados e nomeCanonico aceitam as duas formas", () => {
    assert.deepEqual(legado.partesLegadas("fontes/fontes-legadas/a/b"), { root: "fontes-legadas", tail: "a/b" });
    assert.deepEqual(legado.partesLegadas("fontes-legadas/a/b"), { root: "fontes-legadas", tail: "a/b" });
    assert.equal(legado.partesLegadas("fontes/outra/a"), null);
    assert.equal(legado.partesLegadas("fontes-legadas"), null);
    assert.deepEqual(legado.candidatosLegados("fontes-legadas/a/b").slice(0, 2), ["fontes-legadas/a/b", "fontes/fontes-legadas/a/b"]);
    assert.equal(legado.nomeCanonico("fontes/fontes-t225/x"), "fontes-t225/x");
    assert.equal(legado.nomeCanonico("fontes/lixo/x"), "fontes/lixo/x");
  });

  test("T-328 lib: foraDoPadraoDeFontes acusa fontes/<outra-coisa>, arquivo solto e fontes-tNNN na raiz; arvore limpa nao", (t) => {
    const limpa = raizTemp(t); limpa.w("fontes/fontes-legadas/a.md", "x"); limpa.w("fontes/fontes-t225/a.txt", "x");
    assert.deepEqual(legado.foraDoPadraoDeFontes(limpa.raiz), []);
    const suja = raizTemp(t);
    suja.w("fontes/lixo/a.txt", "x"); suja.w("fontes/t999/a.txt", "x"); suja.w("fontes/solto.txt", "x"); suja.w("fontes-t999/a.txt", "x");
    const achados = legado.foraDoPadraoDeFontes(suja.raiz).map((a) => a.caminho).sort();
    assert.deepEqual(achados, ["fontes-t999", "fontes/lixo", "fontes/solto.txt", "fontes/t999"]);
    assert.deepEqual(legado.raizesDeCopiaCongelada(suja.raiz), [], "so fontes/fontes-tNNN conta");
  });

  // ---------------------------------------------------------------------------- (2) validar.js
  test("T-328 validar (positivo): fontes/fontes-tNNN conforme passa, com `alvo` novo E com `alvo` antigo no sidecar", (t) => {
    assert.deepEqual(copiaConforme(t).issues(), []);
    assert.deepEqual(copiaConforme(t, { alvoNoSidecar: "fontes-t999/a.txt" }).issues(), [], "sidecar anterior a T-328: o `alvo` antigo resolve por compatibilidade");
  });

  test("T-328 validar (negativo): `alvo` de sidecar que aponta para OUTRO arquivo continua reprovando", (t) => {
    const f = copiaConforme(t, { alvoNoSidecar: "fontes-t999/outro.txt" });
    assert.ok(f.issues().some((i) => i.includes("'alvo' do sidecar ausente ou nao casa")), JSON.stringify(f.issues()));
  });

  test("T-328 validar (negativo): fontes/<outra-coisa>/ e fontes-tNNN/ na raiz reprovam", (t) => {
    const f = copiaConforme(t);
    f.w("fontes/lixo/a.txt", "x\n"); f.w("fontes/t999/a.txt", "x\n"); f.w("fontes-t998/a.txt", "x\n");
    const achados = f.issues();
    for (const esperado of ["fontes/lixo/: fora do padrao", "fontes/t999/: fora do padrao", "fontes-t998/: raiz de copia congelada no lugar antigo"]) {
      assert.ok(achados.some((i) => i.includes(esperado)), `${esperado} nao acusado: ${JSON.stringify(achados)}`);
    }
  });

  test("T-328 validar: wikilink pelo nome antigo e pelo novo resolve; wikilink para arquivo que nao existe continua reprovando", (t) => {
    const f = raizTemp(t);
    f.w("fontes/fontes-legadas/brain/R.md", "# registry\n");
    const doc = (corpo) => ["---", "id: DOC-T328", "tipo_documento: governanca.norma", "estado_documental: ativo", "autoria: Guilherme Farias Lima", "criado_em: 2026-12-10", "atualizado_em: 2026-12-10", "---", "", corpo, ""].join("\n");
    f.w("research/doc.md", doc("[[fontes-legadas/brain/R.md]] e [[fontes/fontes-legadas/brain/R.md]] e [[fontes-legadas/brain/R]]."));
    const ruins = () => validateResearch(f.raiz).issues.filter((i) => i.includes("Wikilink nao resolvido"));
    assert.deepEqual(ruins(), []);
    f.w("research/doc.md", doc("[[fontes-legadas/brain/FALTA.md]] e [[fontes/fontes-legadas/brain/FALTA.md]]."));
    assert.equal(ruins().length, 2, JSON.stringify(ruins()));
    // arvore ainda nao movida: o nome antigo existe literalmente e continua resolvendo
    const velha = raizTemp(t); velha.w("fontes-legadas/brain/R.md", "# registry\n");
    velha.w("research/doc.md", doc("[[fontes-legadas/brain/R.md]]"));
    assert.deepEqual(validateResearch(velha.raiz).issues.filter((i) => i.includes("Wikilink nao resolvido")), []);
  });

  // ---------------------------------------------------------------------------- (3) propriedade.js
  test("T-328 propriedade: origem_legada com o nome antigo ou o novo resolve em fontes/fontes-legadas; hash errado e arquivo ausente reprovam", (t) => {
    const f = raizTemp(t);
    const conteudo = "origem legada\n";
    f.w("fontes/fontes-legadas/brain/R.md", conteudo); f.w("research/alvo.md", "destino\n");
    const linha = (origem, hash, fase = "preparada") => parseOwnership([
      "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |", "|---|---|---|---|---|---|---|",
      `| X-1 | obsidian | research/alvo.md | ${fase} | ${origem} | ${hash} | 2026-12-10 |`].join("\n"));
    for (const origem of ["fontes-legadas/brain/R.md", "fontes/fontes-legadas/brain/R.md"]) assert.doesNotThrow(() => validateOwnership(linha(origem, sha(conteudo)), f.raiz), origem);
    const falha = (origem, hash, padrao) => assert.throws(() => validateOwnership(linha(origem, hash), f.raiz), (e) => e instanceof OwnershipError && e.issues.some((i) => padrao.test(i)), origem);
    falha("fontes-legadas/brain/R.md", sha("outro"), /origem legada mudou depois do hash/);
    falha("fontes-legadas/brain/FALTA.md", sha(conteudo), /origem legada nao existe/);
    falha("fontes-lixo/brain/R.md", sha(conteudo), /origem legada nao existe/);
  });

  // ---------------------------------------------------------------------------- (4) guardas-superficie
  test("T-328 guardas: so fontes/fontes-tNNN e reconhecido; fontes-t225 e excecao SO por nome e SO sob fontes/", (t) => {
    assert.deepEqual([...guardas.EXCECOES_FONTES_T], ["fontes-t225"]);
    const f = raizTemp(t);
    f.w("fontes/fontes-t225/scripts/misto.js", "// excecao historica nomeada\n");
    const so = () => { const issues = []; guardas.conferirFontesExternas(f.raiz, issues); return issues; };
    assert.deepEqual(so(), [], "t225 sob fontes/ continua sem exigir sidecar");
    f.w("fontes/fontes-t226/scripts/x.js", "// nao e excecao por analogia\n");
    assert.ok(so().some((i) => i.includes("fontes/fontes-t226/: sem tarefa T-226")), JSON.stringify(so()));
    f.w("fontes/lixo/a.txt", "x"); f.w("fontes-t225/a.txt", "x"); f.w("fontes-t999/a.txt", "x");
    const achados = so();
    for (const esperado of ["fontes/lixo/: fora do padrao", "fontes-t225/: raiz de copia congelada no lugar antigo", "fontes-t999/: raiz de copia congelada no lugar antigo"]) {
      assert.ok(achados.some((i) => i.includes(esperado)), `${esperado}: ${JSON.stringify(achados)}`);
    }
  });

  // ---------------------------------------------------------------------------- (5) montar-contexto.js
  async function montagem(t) {
    const { raiz, w } = raizTemp(t, "t328-montar-");
    const tarefas = path.join(raiz, "tarefas");
    await createTask(tarefas, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-007", title: "Executar", objective: "Executar validacao.", role: "agente-cientifico", instructions: "Siga o bundle." });
    w("research/governanca/papeis/agente-cientifico.md", "---\nid: research.papel.agente-cientifico.fixture\ntipo_documento: governanca.papel\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Papel fixture\n");
    const taskDir = path.join(tarefas, "T-007");
    const ownership = (linhas = []) => w("propriedade.md", ["# Propriedade", "", "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |", "|---|---|---|---|---|---|---|", ...linhas, ""].join("\n"));
    ownership();
    const manifesto = (linhas) => w("montagem.md", ["---", "id: montagem:T-007", "tipo_documento: operacao.manifesto_contexto", "estado_documental: em_revisao", "autoria: Guilherme Farias Lima", "tarefa_id: T-007", "papel: agente-cientifico",
      `tarefa_sha256: ${sha(fs.readFileSync(path.join(taskDir, "tarefa.md")))}`, "outbox: [resultado.md]", "---", "", "# Montagem", "", "## Instrucoes", "", "Leia apenas as fontes congeladas.", "",
      "## Arquivos", "", "| entidade | caminho | sha256 | finalidade |", "|---|---|---|---|", ...linhas, "", "## Exclusoes", "", "| caminho | motivo |", "|---|---|", "", "## Referencias nao resolvidas", "", "| referencia | motivo |", "|---|---|", ""].join("\n"));
    const limpar = () => { fs.rmSync(path.join(taskDir, "bundle"), { recursive: true, force: true }); fs.mkdirSync(path.join(taskDir, "bundle")); };
    const montar = (linhas) => { const m = manifesto(linhas); return mountContext({ taskDir, projectRoot: raiz, manifestPath: m, ownershipPath: path.join(raiz, "propriedade.md") }); };
    return { raiz, w, ownership, montar, limpar, row: (id, rel) => `| ${id} | ${rel} | ${sha(fs.readFileSync(path.join(raiz, ...rel.split("/"))))} | teste |` };
  }

  test("T-328 montar (positivo): copia sob fontes/fontes-tNNN com sidecar entra; sidecar com `alvo` antigo tambem", async (t) => {
    const f = await montagem(t);
    const a = f.w("fontes/fontes-t999/a.txt", "bytes originais\n");
    f.w("fontes/fontes-t999/a.txt.meta.md", sidecar("fontes/fontes-t999/a.txt", sha(fs.readFileSync(a)), "fx.novo"));
    const r1 = f.montar([f.row("F1", "fontes/fontes-t999/a.txt")]);
    assert.deepEqual(r1.sources.map((s) => [s.path, s.origin]), [["fontes/fontes-t999/a.txt", "repositorio"]]);
    f.limpar();
    f.w("fontes/fontes-t999/a.txt.meta.md", sidecar("fontes-t999/a.txt", sha(fs.readFileSync(a)), "fx.antigo"));
    const r2 = f.montar([f.row("F1", "fontes/fontes-t999/a.txt")]);
    assert.equal(r2.sources.length, 1, "alvo antigo no sidecar resolve por compatibilidade");
  });

  test("T-328 montar (negativo): fontes/lixo, fontes/t999, fontes/solto, fontes-tNNN na raiz e copia sem sidecar sao recusados", async (t) => {
    const f = await montagem(t);
    const cab = "---\nid: X\ntipo_documento: evidencia.fonte_externa\nestado_documental: ativo\nautoria: Guilherme Farias Lima\ncriado_em: 2026-12-10\natualizado_em: 2026-12-10\n---\n\n# x\n";
    for (const rel of ["fontes/lixo/x.md", "fontes/t999/x.md", "fontes/solto.md", "fontes-t999/x.md", "fontes/fontes-t999/nu.txt"]) {
      f.w(rel, rel.endsWith(".txt") ? "dado cru\n" : cab);
      assert.throws(() => f.montar([f.row("F1", rel)]), (e) => e.code === "CONTEXT_UNRESOLVED" && e.message.includes(rel), rel);
      assert.equal(fs.readdirSync(path.join(f.raiz, "tarefas", "T-007", "bundle")).length, 0, `nada publicado para ${rel}`);
    }
  });

  test("T-328 montar: caminho de ledger antigo e morada nova do legado sao equivalentes; fontes/fontes-legadas nao entra pela porta 'repositorio'", async (t) => {
    const f = await montagem(t);
    const conteudo = "# origem\n";
    f.w("fontes/fontes-legadas/brain/R.md", conteudo);
    const h = sha(conteudo);
    f.ownership([`| SRC-R | obsidian |  | legado | fontes-legadas/brain/R.md | ${h} | 2026-12-10 |`]);
    // ledger diz nome antigo; pedido no nome novo, e vice-versa
    for (const pedido of ["fontes/fontes-legadas/brain/R.md", "fontes-legadas/brain/R.md"]) {
      const r = f.montar([`| SRC-R | ${pedido} | ${h} | teste |`]);
      assert.deepEqual(r.sources.map((s) => [s.path, s.origin]), [[pedido, "obsidian"]], pedido);
      const prova = fs.readFileSync(path.join(f.raiz, "tarefas", "T-007", "bundle", "prova-contexto.md"), "utf8");
      assert.ok(prova.includes(`| ${pedido} | fontes/fontes-legadas/brain/R.md | obsidian |`), "resolved_path e a morada atual: " + pedido);
      f.limpar();
    }
    // sem linha no ledger, a morada nova nao vira 'repositorio': e legado
    f.ownership([]);
    const r = f.montar([`| SRC-R | fontes/fontes-legadas/brain/R.md | ${h} | teste |`]);
    assert.equal(r.sources[0].origin, "obsidian");
  });

  // ---------------------------------------------------------------------------- (6) sobrepor-nota
  test("T-328 sobrepor-nota: alvo sob fontes/ (e sob o nome antigo) e recusado como FORA_DA_SUPERFICIE", () => {
    for (const alvo of ["fontes/fontes-legadas/brain/x.md", "fontes/fontes-t225/x.md", "Fontes/Fontes-Legadas/brain/x.md", "fontes-legadas/brain/x.md", "fontes-t225/x.md"]) {
      assert.throws(() => sobrepor({ root: os.tmpdir(), alvo, papel: "revisor-integrador", origem: "T-999", motivo: "motivo com mais de vinte caracteres de causa", local: "cabecalho", data: "2026-12-10", texto: "Nota 2026-12-10" }),
        (e) => /FORA_DA_SUPERFICIE/.test(e.message + (e.code || "")), alvo);
    }
  });

  // ---------------------------------------------------------------------------- (7) painel
  test("T-328 painel: wikilink pelo nome antigo e queda de legacy/ resolvem para fontes/fontes-legadas; arquivo ausente nao", (t) => {
    const f = raizTemp(t);
    const citante = f.w("research/labs/x/lab.md", "---\nid: LAB-1\ntipo_documento: investigacao.lab\n---\n\ncorpo\n");
    f.w("fontes/fontes-legadas/labs/y/README.md", "copia preservada");
    const r = resolverLinkDe(f.raiz, citante);
    const esperado = { resolvido: true, href: "/raw/fontes/fontes-legadas/labs/y/README.md" };
    assert.deepEqual(r("fontes-legadas/labs/y/README.md", null), esperado);
    assert.deepEqual(r("fontes/fontes-legadas/labs/y/README.md", null), esperado);
    assert.deepEqual(r("legacy/labs/y/README.md", null), esperado);
    assert.equal(r("fontes-legadas/labs/y/SUMIU.md", null).resolvido, false);
    assert.equal(r("fontes/fontes-t225/x.md", null).resolvido, false, "fontes-tNNN nao esta na lista fechada do painel");
  });

  // ---------------------------------------------------------------------------- (8) catraca: ancora de AGENTS.md §4
  test("T-328 catraca: a ancora de §4 exige o caminho novo, contem a antiga (so exige mais) e reprova o texto antigo", (t) => {
    const cat = require("../ferramentas/catraca-normativa.js");
    const ancora = cat.ANCORAS.find((a) => a.id === "agents-4-fontes-legadas");
    const antiga = "fontes-legadas/ não é área de trabalho. Ninguém escreve lá";
    assert.equal(ancora.texto, "fontes/fontes-legadas/ não é área de trabalho. Ninguém escreve lá");
    assert.ok(cat.normalizar(ancora.texto).includes(cat.normalizar(antiga)), "o texto novo contem o antigo");
    assert.ok(cat.normalizar(ancora.texto).length > cat.normalizar(antiga).length);
    const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "t328-catraca-"));
    t.after(() => fs.rmSync(raiz, { recursive: true, force: true }));
    for (const rel of cat.ARQUIVOS_ANCORADOS.concat(["research/testes/linhagem-rotulo.test.js", "research/ferramentas/gate-testes-quorum.js"])) {
      const origem = path.join(RAIZ_VIVA, ...rel.split("/"));
      if (!fs.existsSync(origem)) continue;
      fs.mkdirSync(path.dirname(path.join(raiz, ...rel.split("/"))), { recursive: true });
      fs.copyFileSync(origem, path.join(raiz, ...rel.split("/")));
    }
    assert.equal(cat.conferir(raiz).ok, true, JSON.stringify(cat.conferir(raiz).faltando));
    const agents = path.join(raiz, "AGENTS.md");
    const texto = fs.readFileSync(agents, "utf8");
    assert.ok(texto.includes("`fontes/fontes-legadas/` não é área de trabalho."));
    fs.writeFileSync(agents, texto.replace("`fontes/fontes-legadas/` não é área de trabalho.", "`fontes-legadas/` não é área de trabalho."));
    const r = cat.conferir(raiz);
    assert.equal(r.ok, false, "o texto antigo de §4 tem de reprovar a ancora nova");
    assert.ok(r.faltando.some((x) => x.id === "agents-4-fontes-legadas"), JSON.stringify(r.faltando));
  });
}

if (require.main === module) registrar();

module.exports = { copiaConforme, registrar };
