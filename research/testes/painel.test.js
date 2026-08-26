// research-meta
// id: research.testes.painel
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-26
// atualizado_em: 2026-08-26
//
// Testes do painel de leitura. Tudo roda em raiz descartavel de `os.tmpdir()`: a suite NAO
// publica estado do repositorio, e `test/run.js:75` sela `research/projecoes/` antes e depois
// justamente porque `zeladoria.js` ja publicou a fixture `Z-001` por cima da fila real (F11).
// Aqui o risco seria outro e igual de real — o indice do painel e um singleton de modulo, e um
// teste que o apontasse para a arvore viva faria os 2.867 documentos entrarem na suite.
"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const { celulas, escapar, renderizar, renderizarInline } = require("../ferramentas/painel/markdown");
const indice = require("../ferramentas/painel/indice");
const { criarServidor, resolverLinkDe } = require("../ferramentas/painel/servidor");

function raizTemporaria(t, nome) {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), `painel-${nome}-`));
  t.after(() => fs.rmSync(raiz, { recursive: true, force: true }));
  return raiz;
}

function escrever(raiz, rel, conteudo) {
  const alvo = path.join(raiz, rel);
  fs.mkdirSync(path.dirname(alvo), { recursive: true });
  fs.writeFileSync(alvo, conteudo, "utf8");
  return alvo;
}

function documento(id, tipo, corpo) {
  return [
    "---",
    `id: ${id}`,
    `tipo_documento: ${tipo}`,
    "estado_documental: ativo",
    "---",
    "",
    corpo,
    "",
  ].join("\n");
}

function subir(t, raiz) {
  const servidor = criarServidor({ raiz, silencioso: true });
  return new Promise((resolve) => {
    servidor.listen(0, "127.0.0.1", () => {
      t.after(() => new Promise((fim) => servidor.close(fim)));
      resolve(`http://127.0.0.1:${servidor.address().port}`);
    });
  });
}

// --------------------------------------------------------------------- renderizador

test("OP-078: celula de tabela com `\\|` escapado nao e partida ao meio", () => {
  assert.deepEqual(celulas("| a \\| b | c |"), ["a | b", "c"]);
  // O defeito original: partir em `|` cru dava 3 celulas onde ha 2, a linha deixava de ser
  // contada e a numeracao append-only do historico REINICIAVA, gravando um numero ja usado.
  assert.equal(celulas("| 1 | motivo com \\| dentro | 98b0a4063595 |").length, 3);
});

test("escapar neutraliza `<script>` e aspas de atributo", () => {
  assert.equal(escapar("<script>alert(1)</script>"), "&lt;script&gt;alert(1)&lt;/script&gt;");
  assert.equal(escapar('a" onload="x'), "a&quot; onload=&quot;x");
  const { html } = renderizar("texto <script>alert(1)</script> fim");
  assert.ok(!html.includes("<script"), "nenhum `<script` literal pode sair do renderizador");
  assert.ok(html.includes("&lt;script&gt;"));
});

test("link `javascript:` vira link-recusado; `https:` vira <a href>", () => {
  const recusado = renderizarInline("[clique](javascript:alert(1))");
  assert.match(recusado, /class="link-recusado"/);
  assert.ok(!/<a\s/.test(recusado), "esquema recusado nunca sai como <a>");

  const aceito = renderizarInline("[fonte](https://exemplo.org/a?b=1)");
  assert.match(aceito, /<a href="https:\/\/exemplo\.org\/a\?b=1">fonte<\/a>/);
});

test("wikilink nao resolvido vira link-quebrado, nunca <a>", () => {
  const semResolvedor = renderizarInline("veja [[research/nao-existe.md]]");
  assert.match(semResolvedor, /class="link-quebrado"/);
  assert.ok(!/<a\s/.test(semResolvedor));

  const comMotivo = renderizarInline("veja [[legacy/x.md]]", {
    resolverLink: () => ({ resolvido: false, motivo: "RAIZ_LEGADA_EXCLUIDA" }),
  });
  assert.match(comMotivo, /title="RAIZ_LEGADA_EXCLUIDA"/);
  assert.ok(!/<a\s/.test(comMotivo));

  const resolvido = renderizarInline("veja [[research/MANIFESTO.md|manifesto]]", {
    resolverLink: () => ({ resolvido: true, href: "/raw/research/MANIFESTO.md" }),
  });
  assert.match(resolvido, /<a class="wiki" href="\/raw\/research\/MANIFESTO\.md">manifesto<\/a>/);
});

// --------------------------------------------------------------------------- indice

test("indice: arquivo criado e indexado; bundle e .log.md ficam fora", (t) => {
  const raiz = raizTemporaria(t, "indexa");
  escrever(raiz, "research/MANIFESTO.md", documento("MAN-001", "governanca.manifesto_contexto", "corpo"));
  escrever(raiz, "research/MANIFESTO.log.md", documento("MAN-001-LOG", "operacao.historico_arquivo", "| 1 |"));
  escrever(raiz, "research/tarefas/T-001/bundle/copia.md", documento("BUN-001", "operacao.tarefa", "congelado"));
  escrever(raiz, "research/T-059/lease/mutacao/orfao.md", documento("ORF-001", "operacao.lease", "orfao"));

  const stats = indice.construir({ raiz, silencioso: true });
  assert.equal(stats.total, 1, "so o documento primario entra");
  assert.ok(indice.entradaDe("research/MANIFESTO.md"));
  assert.equal(indice.entradaDe("research/MANIFESTO.log.md"), null, ".log.md fica fora do indice primario");
  assert.equal(indice.entradaDe("research/tarefas/T-001/bundle/copia.md"), null);
  assert.equal(indice.entradaDe("research/T-059/lease/mutacao/orfao.md"), null);
  assert.equal(indice.porId("MAN-001").caminho, "research/MANIFESTO.md");
  assert.equal(indice.porTipo("governanca.manifesto_contexto").length, 1);

  // O companheiro nao se perde: sai do indice e volta sob demanda, por caminho.
  const log = indice.logDe("research/MANIFESTO.md");
  assert.equal(log.caminho, "research/MANIFESTO.log.md");
  assert.equal(indice.logDe("research/nao-existe.md"), null);

  const arquivoNovo = escrever(raiz, "research/labs/x/lab.md", documento("LAB-001", "investigacao.lab", "novo"));
  const antes = indice.geracao();
  const r = indice.invalidar([arquivoNovo]);
  assert.equal(r.refeitos, 1);
  assert.equal(r.geracao, antes + 1);
  assert.equal(indice.entradaDe("research/labs/x/lab.md").id, "LAB-001");
});

test("indice: mudanca de mtimeMs com mesmo tamanho reparseia; sem mudanca nao", (t) => {
  const raiz = raizTemporaria(t, "mtime");
  const alvo = escrever(raiz, "research/labs/x/lab.md", documento("LAB-001", "investigacao.lab", "corpo"));
  indice.construir({ raiz, silencioso: true });
  assert.equal(indice.entradaDe("research/labs/x/lab.md").id, "LAB-001");

  const paradoEm = indice.geracao();
  assert.deepEqual(indice.invalidar([alvo]), { refeitos: 0, removidos: 0, geracao: paradoEm });

  // MESMO tamanho em bytes, mtime adiantado: se a comparacao olhasse so `size`, este reparse
  // nunca aconteceria e o painel serviria o frontmatter velho para sempre.
  fs.writeFileSync(alvo, documento("LAB-002", "investigacao.lab", "corpo"), "utf8");
  const futuro = new Date(Date.now() + 5000);
  fs.utimesSync(alvo, futuro, futuro);
  const depois = indice.invalidar([alvo]);
  assert.equal(depois.refeitos, 1);
  assert.equal(depois.geracao, paradoEm + 1);
  assert.equal(indice.entradaDe("research/labs/x/lab.md").id, "LAB-002");
  assert.equal(indice.porId("LAB-001"), null, "o id antigo sai do mapa junto");

  fs.rmSync(alvo);
  const removido = indice.invalidar([alvo]);
  assert.equal(removido.removidos, 1);
  assert.equal(indice.entradaDe("research/labs/x/lab.md"), null);
});

test("indice: `*.tmp-*` nao entra e NAO incrementa a geracao", (t) => {
  const raiz = raizTemporaria(t, "tmp");
  escrever(raiz, "research/labs/x/lab.md", documento("LAB-001", "investigacao.lab", "corpo"));
  // Um diretorio temporario com `.md` dentro: e o que `montar-contexto.js:656` cria. Se o
  // filtro olhasse so o basename, estes entrariam no indice.
  escrever(raiz, "research/contexto/T-001.tmp-9f3a12/manifesto-montagem.md", documento("TMP-001", "operacao.tarefa", "x"));
  const stats = indice.construir({ raiz, silencioso: true });
  assert.equal(stats.total, 1, "o `.md` dentro de diretorio `.tmp-*` nao e indexado");

  const parado = indice.geracao();
  // O caso medido: `tarefas.js:423` cria e apaga `tarefa.md.tmp-<uuid>` a cada escrita. O
  // observador entrega os dois eventos; o arquivo ja nao existe quando chegam aqui. Sem o
  // filtro, `statSync` da ENOENT, isso conta como REMOVIDO e a geracao sobe — a 4,35 eventos/s
  // o ETag `W/"idx-<geracao>"` se autodestroi.
  const efemero = path.join(raiz, "research", "tarefas", "T-001", "tarefa.md.tmp-4d1f9c02-11ab");
  const dentroDeTmp = path.join(raiz, "research", "contexto", "T-001.tmp-9f3a12", "manifesto-montagem.md");
  const r = indice.invalidar([efemero, dentroDeTmp]);
  assert.deepEqual(r, { refeitos: 0, removidos: 0, geracao: parado });
  assert.equal(indice.geracao(), parado);
});

// ------------------------------------------------------------------- resolucao de link

test("resolverLink: queda de `legacy/` para `fontes-legadas/`, com motivo quando nao ha copia", (t) => {
  const raiz = raizTemporaria(t, "legado");
  const citante = escrever(raiz, "research/labs/x/lab.md", documento("LAB-001", "investigacao.lab", "corpo"));
  escrever(raiz, "fontes-legadas/labs/y/README.md", "copia preservada");
  const resolver = resolverLinkDe(raiz, citante);

  assert.deepEqual(resolver("legacy/labs/y/README.md", null), {
    resolvido: true,
    href: "/raw/fontes-legadas/labs/y/README.md",
  });
  assert.deepEqual(resolver("legacy/labs/z/SUMIU.md", null), {
    resolvido: false,
    motivo: "RAIZ_LEGADA_EXCLUIDA",
  });
  assert.deepEqual(resolver("research/nao-existe.md", null), {
    resolvido: false,
    motivo: "ARQUIVO_INEXISTENTE",
  });
  // `..` suficiente para sair da raiz de verdade. Com poucos niveis o alvo continua DENTRO da
  // raiz e o motivo certo e `ARQUIVO_INEXISTENTE` — a guarda so opina quando o caminho escapa.
  assert.deepEqual(resolver(`${"../".repeat(20)}etc/passwd`, null), { resolvido: false, motivo: "FORA_DA_RAIZ" });
  assert.deepEqual(resolver("../../../etc/passwd", null), { resolvido: false, motivo: "ARQUIVO_INEXISTENTE" });
  assert.equal(resolver("research/labs/x/lab.md", "^A-001").href, "/raw/research/labs/x/lab.md#A-001");
});

// -------------------------------------------------------------------------- servidor

test("servidor: travessia de caminho responde 403 e nunca vaza o arquivo", async (t) => {
  const raiz = raizTemporaria(t, "guarda");
  escrever(raiz, "research/MANIFESTO.md", documento("MAN-001", "governanca.manifesto_contexto", "corpo"));
  fs.writeFileSync(path.join(raiz, "package.json"), '{"segredo":true}', "utf8");
  const base = await subir(t, raiz);

  // A guarda e `path.relative` + teste de `..`, como `validar.js:441-442`. A de `server.js:93`
  // e `startsWith` de string e aceitaria `publicX/`; esta nao aceita nada fora da raiz.
  const travessia = await fetch(`${base}/api/documento?caminho=${encodeURIComponent("../../package.json")}`);
  assert.equal(travessia.status, 403);
  const corpo = await travessia.json();
  assert.equal(corpo.erro, "FORA_DA_RAIZ");
  assert.ok(!JSON.stringify(corpo).includes("segredo"));

  // Dentro da raiz mas fora do acervo tambem e 403: `package.json`, `node_modules/` e `.git/`
  // moram na raiz do projeto e nao tem nada que sair por aqui.
  const foraDoAcervo = await fetch(`${base}/api/documento?caminho=package.json`);
  assert.equal(foraDoAcervo.status, 403);
  assert.equal((await foraDoAcervo.json()).erro, "FORA_DO_ACERVO");

  const raw = await fetch(`${base}/raw/../package.json`, { redirect: "manual" });
  assert.ok(raw.status === 403 || raw.status === 404, `esperado 403/404, veio ${raw.status}`);
  assert.ok(!(await raw.text()).includes("segredo"));
});

test("servidor: /api/indice e /api/entidades declaram geracao, parcialidade e aviso", async (t) => {
  const raiz = raizTemporaria(t, "api");
  escrever(raiz, "research/MANIFESTO.md", documento("MAN-001", "governanca.manifesto_contexto", "corpo"));
  escrever(raiz, "research/labs/x/lab.md", documento("LAB-001", "investigacao.lab", "corpo"));
  const base = await subir(t, raiz);

  const idx = await fetch(`${base}/api/indice`);
  assert.equal(idx.status, 200);
  const dados = await idx.json();
  assert.equal(dados.total, 2);
  assert.equal(dados.completo, false, "lista parcial declarada sempre, nao so em contingencia");
  assert.ok(dados.excluidos.length > 0);
  assert.equal(dados.aviso, "GERADO AUTOMATICAMENTE. Nao editar; nao e fonte cientifica.");
  assert.equal(typeof dados.geracao, "number");

  // ETag do indice: `If-None-Match` igual devolve 304 sem corpo.
  const etag = idx.headers.get("etag");
  assert.match(etag, /^W\/"idx-\d+"$/);
  const naoMudou = await fetch(`${base}/api/indice`, { headers: { "If-None-Match": etag } });
  assert.equal(naoMudou.status, 304);
  assert.equal((await naoMudou.text()).length, 0);

  const filtrada = await fetch(`${base}/api/entidades?tipo=investigacao.lab`);
  const lista = await filtrada.json();
  assert.equal(lista.total, 1);
  assert.equal(lista.itens[0].caminho, "research/labs/x/lab.md");
  assert.equal(lista.completo, false);
  assert.equal(typeof lista.geracao, "number");
});

test("servidor: /api/documento entrega html, frontmatter, historico e ETag por mtime/size", async (t) => {
  const raiz = raizTemporaria(t, "doc");
  escrever(raiz, "research/MANIFESTO.md", documento("MAN-001", "governanca.manifesto_contexto",
    "## Titulo\n\ncorpo com [[research/labs/x/lab.md]] e `codigo`.\n\n| a \\| b | c |\n| --- | --- |\n| 1 | 2 |\n"));
  escrever(raiz, "research/MANIFESTO.log.md", documento("MAN-001-LOG", "operacao.historico_arquivo",
    "| 1 | 2026-08-26 | arquiteto | criacao |"));
  escrever(raiz, "research/labs/x/lab.md", documento("LAB-001", "investigacao.lab", "corpo"));
  const base = await subir(t, raiz);

  const r = await fetch(`${base}/api/documento?caminho=research/MANIFESTO.md`);
  assert.equal(r.status, 200);
  const doc = await r.json();
  assert.equal(doc.caminho, "research/MANIFESTO.md");
  assert.equal(doc.metadata.id, "MAN-001");
  assert.match(doc.html, /<h3>Titulo<\/h3>/, "nivelBaseHeading 2 empurra `##` para h3");
  assert.match(doc.html, /<a class="wiki" href="\/raw\/research\/labs\/x\/lab\.md">lab<\/a>/);
  assert.match(doc.html, /<th>a \| b<\/th>/, "a celula escapada chega inteira ate o html");
  assert.equal(doc.historico.caminho, "research/MANIFESTO.log.md");
  assert.equal(doc.indexado, true);
  assert.equal(doc.aviso, "GERADO AUTOMATICAMENTE. Nao editar; nao e fonte cientifica.");

  const etag = r.headers.get("etag");
  assert.match(etag, /^W\/"[\d.]+-\d+"$/);
  const repetido = await fetch(`${base}/api/documento?caminho=research/MANIFESTO.md`, {
    headers: { "If-None-Match": etag },
  });
  assert.equal(repetido.status, 304);
  assert.equal((await repetido.text()).length, 0);

  const ausente = await fetch(`${base}/api/documento?caminho=research/nao-existe.md`);
  assert.equal(ausente.status, 404);

  // `.log.md` esta FORA do indice primario mas continua legivel por caminho: o recorte e do
  // indice, nao do acervo. `indexado:false` e como a tela sabe a diferenca.
  const log = await fetch(`${base}/api/documento?caminho=research/MANIFESTO.log.md`);
  assert.equal(log.status, 200);
  assert.equal((await log.json()).indexado, false);
});

// ------------------------------------------------------------------------- publico

// Dois `<script>` classicos COMPARTILHAM o escopo global lexical. Foi o que quebrou o painel em
// 2026-08-26: `function escapar` de `visao-documento.js` contra `const escapar` de `app.js` deu
// `SyntaxError: Identifier 'escapar' has already been declared`, `app.js` inteiro nao foi
// avaliado, e a pagina ficou parada em "carregando indice…" sem uma linha de console, porque
// erro de PARSE acontece antes de qualquer `try`. A suite nao via nada: os testes de servidor so
// conferiam que o BYTE do arquivo saia com 200.
//
// As fontes sao CONCATENADAS na ordem em que `index.html` as carrega, e nao rodadas em duas
// chamadas de `vm.runInContext`. Medido antes de escrever este teste: duas chamadas no MESMO
// contexto NAO reproduzem a colisao — o `vm` da a cada script um escopo lexical proprio, e a
// primeira versao deste teste passava com o defeito presente. Concatenar reproduz.
test("publico: os dois scripts coexistem no mesmo escopo global de <script> classico", () => {
  const vm = require("node:vm");
  const publico = path.join(__dirname, "..", "ferramentas", "painel", "publico");

  const elementoFalso = () => ({
    textContent: "", innerHTML: "", value: "", disabled: false, hidden: false,
    dataset: {}, options: { length: 0 }, style: {},
    addEventListener() {}, appendChild() {}, setAttribute() {}, removeAttribute() {},
    getAttribute() { return ""; }, querySelector() { return null; }, querySelectorAll() { return []; },
  });

  const caixa = {
    console,
    setTimeout,
    clearTimeout,
    URLSearchParams,
    addEventListener() {},
    removeEventListener() {},
    // `fetch` pendente para sempre: o teste quer a AVALIACAO dos arquivos, nao a rede.
    fetch: () => new Promise(() => {}),
    document: {
      getElementById: elementoFalso,
      createElement: elementoFalso,
      querySelector: () => null,
      querySelectorAll: () => [],
      get title() { return ""; },
      set title(_v) {},
    },
    location: { hash: "" },
  };
  caixa.window = caixa;
  vm.createContext(caixa);

  // A ordem sai do proprio `index.html`: um teste que fixasse a lista a mao deixaria de cobrir
  // o terceiro script no dia em que ele entrar na pagina.
  const casca = fs.readFileSync(path.join(publico, "index.html"), "utf8");
  const scripts = [...casca.matchAll(/<script src="\/app\/([\w.-]+\.js)"><\/script>/g)].map((m) => m[1]);
  assert.deepEqual(scripts, ["visao-documento.js", "app.js"]);

  const fonteUnica = scripts
    .map((nome) => `//#region ${nome}\n${fs.readFileSync(path.join(publico, nome), "utf8")}\n//#endregion`)
    .join("\n");
  assert.doesNotThrow(
    () => vm.runInContext(fonteUnica, caixa, { filename: "publico/*.js" }),
    "os scripts de publico/ nao podem declarar o mesmo identificador no escopo global");

  assert.equal(typeof caixa.PainelDocumento, "object", "a unica ponte entre os arquivos e window.PainelDocumento");

  // 123 valores de frontmatter deste acervo contem `<` ou `>` e NAO passam pelo renderizador
  // de markdown. A tabela e a ultima linha de defesa deles.
  const tabela = caixa.PainelDocumento.tabelaFrontmatter({
    titulo: "<script>alert(1)</script>",
    relacoes: { apoia: ['[[x#^A-001]]', 'a" onload="x'] },
  });
  assert.ok(!tabela.includes("<script"), "nenhum `<script` literal sai da tabela de frontmatter");
  assert.ok(tabela.includes("&lt;script&gt;"));
  assert.ok(tabela.includes("&quot; onload=&quot;"));
});

test("servidor: `/` serve a casca e recusa verbo de escrita", async (t) => {
  const raiz = raizTemporaria(t, "estatico");
  escrever(raiz, "research/MANIFESTO.md", documento("MAN-001", "governanca.manifesto_contexto", "corpo"));
  const base = await subir(t, raiz);

  const casca = await fetch(`${base}/`);
  assert.equal(casca.status, 200);
  const html = await casca.text();
  assert.match(html, /Painel de leitura/);
  assert.match(html, /GERADO AUTOMATICAMENTE/, "o aviso de projecao esta no cabecalho da pagina");

  const css = await fetch(`${base}/app/painel.css`);
  assert.equal(css.status, 200);
  assert.match(css.headers.get("content-type"), /text\/css/);

  // `publicX/` era aceito pela guarda de `server.js:93` por ser prefixo de STRING. Aqui a
  // guarda e de CAMINHO, entao sair de `publico/` nao tem como.
  const fuga = await fetch(`${base}/app/../../indice.js`, { redirect: "manual" });
  assert.ok(fuga.status === 403 || fuga.status === 404, `esperado 403/404, veio ${fuga.status}`);

  const escrita = await fetch(`${base}/api/documento?caminho=research/MANIFESTO.md`, { method: "POST" });
  assert.equal(escrita.status, 405, "o painel e SO LEITURA: nao ha verbo de escrita");
  assert.equal((await escrita.json()).erro, "SOMENTE_LEITURA");
});
