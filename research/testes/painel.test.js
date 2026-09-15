// research-meta
// id: research.testes.painel
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-26
// atualizado_em: 2026-09-07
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
const painelQuadro = require("../ferramentas/painel/quadro");
const { criarServidor, resolverLinkDe } = require("../ferramentas/painel/servidor");
const { createTask, transitionTask } = require("../ferramentas/tarefas");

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

// Frontmatter arbitrario. `documento` cobre o caso de tres campos; oportunidade, lab e revisao
// precisam de `estado`, `severidade`, `estado_lab` — que sao exatamente os campos por onde as
// colunas do quadro agrupam, entao a fixture tem de os declarar.
function documentoCom(campos, corpo) {
  const linhas = ["---"];
  for (const chave of Object.keys(campos)) {
    // `modo_sustentacao` e lista no schema da evidencia, e 63 dos 79 dossies reais a usam
    // assim. Helper que so emitisse escalar obrigaria cada teste de lista a remontar o
    // frontmatter a mao — que foi como este arquivo quebrou uma vez.
    const valor = campos[chave];
    if (Array.isArray(valor)) {
      linhas.push(`${chave}:`);
      for (const item of valor) linhas.push(`  - ${item}`);
    } else linhas.push(`${chave}: ${valor}`);
  }
  linhas.push("---", "", corpo, "");
  return linhas.join("\n");
}

// Uma arvore com as CINCO filas do processo dentro, montada pelas ferramentas canonicas onde
// elas aceitam raiz. As tarefas nascem por `createTask`/`transitionTask` e nao por markdown
// escrito a mao: o estado de uma tarefa e a reducao de um ledger com cadeia de hash, e uma
// fixture escrita a mao seria uma segunda implementacao do formato de evento — que divergiria
// da primeira no primeiro campo novo.
async function raizDeProcesso(t) {
  const raiz = raizTemporaria(t, "quadro");
  const root = path.join(raiz, "research", "tarefas");
  fs.mkdirSync(root, { recursive: true });

  const comum = {
    role: "agente-cientifico", objective: "objetivo da fixture", instructions: "instrucoes da fixture",
    authorship: "Guilherme Farias Lima", morte: "medicao declarada que faz esta tarefa falhar",
  };
  await createTask(root, { ...comum, title: "Tarefa viva na fila", classe: "pesquisa", prioridade: 3, lab: "LAB-X" });
  await createTask(root, { ...comum, title: "Tarefa que sera cancelada", classe: "plataforma", prioridade: 1, lab: "LAB-Y" });
  await createTask(root, { ...comum, title: "Tarefa com projecao divergente", classe: "pesquisa", prioridade: 5 });
  await transitionTask(root, "T-002", "cancelada", { owner: "teste", ator: "agente-teste", reason: "cancelada pela fixture do painel" });

  // T-003 com a projecao mentindo sobre o proprio estado: `tarefa.md` diz `concluida`, os
  // eventos dizem `criada`. `listTasks` devolve `{id, status:null, erro}` neste caso, e o
  // painel tem de MOSTRAR a tarefa marcada em vez de estourar ou de a esconder.
  const projecao = path.join(root, "T-003", "tarefa.md");
  fs.writeFileSync(projecao, fs.readFileSync(projecao, "utf8").replace(/^estado_operacional: .*$/m, "estado_operacional: concluida"), "utf8");

  escrever(raiz, "research/oportunidades/OP-001-primeira.md", documentoCom({
    id: "OP-001", tipo_documento: "investigacao.oportunidade", estado_documental: "ativo",
    tipo: "defeito", estado: "aberta", classe_defeito: "divergencia-nao-comparada",
    papel_alvo: "agente-cientifico", atualizado_em: "2026-08-20",
  }, "# OP-001 — a primeira oportunidade da fixture"));
  escrever(raiz, "research/oportunidades/OP-002-segunda.md", documentoCom({
    id: "OP-002", tipo_documento: "investigacao.oportunidade", estado_documental: "ativo",
    tipo: "pesquisa", estado: "encerrada", atualizado_em: "2026-08-21",
  }, "# OP-002 — a segunda oportunidade da fixture"));

  escrever(raiz, "research/labs/x/lab.md", documentoCom({
    id: "LAB-X", tipo_documento: "investigacao.lab", estado_documental: "ativo", estado_lab: "aberta",
  }, "# LAB-X — laboratorio com tarefa viva"));
  escrever(raiz, "research/labs/y/lab.md", documentoCom({
    id: "LAB-Y", tipo_documento: "investigacao.lab", estado_documental: "ativo", estado_lab: "suspensa",
  }, "# LAB-Y — laboratorio suspenso"));

  escrever(raiz, "research/avaliacoes/REV-001.md", documentoCom({
    id: "REV-001", tipo_documento: "avaliacao.revisao_critica", estado_documental: "ativo",
    severidade: "bloqueante", estado: "aberta", alvo_entidade: "T-001",
  }, "# Parecer de merito — T-001"));

  // TRES dossies, um por forma que o acervo real tem. `modo_sustentacao` e LISTA no schema
  // (`evidencia.schema.md`) e por isso vai escrito a mao: `documentoCom` so emite escalar, e um
  // teste que so cobrisse escalar deixaria passar exatamente o caso de 63 dos 79 no acervo.
  escrever(raiz, "research/evidencias/e1/evidencia.md", documentoCom({
    id: "EVD-001", tipo_documento: "evidencia.dossie", estado_documental: "em_revisao",
    alvo: '"[[research/evidencias/e1/evidencia.md#^A-001]]"', tipo_enunciado: "limite",
    estado_epistemico: "confirmado_no_escopo", rigor: "R3", originalidade: "nao_avaliada",
    modo_sustentacao: ["evidencia_computacional", "argumento_teorico"],
    atualizado_em: "2026-08-10",
  }, "# Dossie confirmado"));
  escrever(raiz, "research/evidencias/e2/evidencia.md", documentoCom({
    id: "EVD-002", tipo_documento: "evidencia.dossie", estado_documental: "em_revisao",
    alvo: '"[[research/evidencias/e2/evidencia.md#^A-002]]"', tipo_enunciado: "medicao",
    estado_epistemico: "retratado", rigor: "R0", originalidade: "conhecida",
    modo_sustentacao: "evidencia_computacional", atualizado_em: "2026-08-11",
  }, "# Dossie retratado"));
  // `apoiado_parcialmente` e canonico em `validar.js:44` e so apareceu no acervo em 2026-09-07,
  // depois de a lista de ordem ja estar escrita a mao. Esta fixture existe para que a ordem
  // NUNCA mais dependa de alguem lembrar de editar uma lista quando um estado novo aparece.
  escrever(raiz, "research/evidencias/e3/evidencia.md", documentoCom({
    id: "EVD-003", tipo_documento: "evidencia.dossie", estado_documental: "em_revisao",
    alvo: '"[[research/evidencias/e3/evidencia.md#^A-003]]"', tipo_enunciado: "estimativa",
    estado_epistemico: "apoiado_parcialmente", rigor: "R1", originalidade: "nao_avaliada",
    modo_sustentacao: "evidencia_computacional", atualizado_em: "2026-09-07",
  }, "# Dossie apoiado em parte"));

  // Copia verbatim do legado: declara o tipo e NAO carrega campo epistemologico nenhum.
  // `validar.js:76-84` a isenta enquanto a migracao esta em `preparada`/`validada`.
  escrever(raiz, "research/linhagens/psq/PSQ-verbatim.md", documentoCom({
    id: "PSQ-VERBATIM", tipo_documento: "evidencia.dossie", estado_documental: "em_revisao",
    atualizado_em: "2026-08-12",
  }, "# Copia verbatim, sem classificacao"));

  escrever(raiz, "research/zeladoria/Z-001-fixture.md", documentoCom({
    id: "Z-001", tipo_documento: "operacao.fila", estado_documental: "ativo",
    estado: "aberta", alvo: "research/ferramentas/painel/servidor.js", op: "OP-001",
  }, "# Z-001 — item de zeladoria da fixture"));

  return raiz;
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

// ------------------------------------------------------------------------- quadro

test("quadro: a ordem das colunas de tarefa e a de `tarefas.js`, com as vazias no lugar", async (t) => {
  const raiz = await raizDeProcesso(t);
  indice.construir({ raiz, silencioso: true });
  const board = painelQuadro.montarQuadro(raiz);

  // A lista NAO e escrita aqui: ela e a de `tarefas.js`, e o teste compara as duas. Se alguem
  // acrescentar um estado a maquina de transicao sem que o painel o mostre, e aqui que quebra.
  const tarefas = require("../ferramentas/tarefas");
  const esperada = [...tarefas.STATES, "bloqueada", "devolvida", ...tarefas.TERMINAL];
  assert.deepEqual(painelQuadro.ORDEM_TAREFA, esperada);
  assert.deepEqual(painelQuadro.LATERAIS, ["bloqueada", "devolvida"], "as laterais sao DERIVADAS de NEXT, nao escritas a mao");

  const nomes = board.tarefas.colunas.map((c) => c.estado);
  // As 14 colunas declaradas vem primeiro e na ordem; depois delas pode aparecer a coluna de
  // estado nulo, que existe por causa da T-003 com projecao divergente.
  assert.deepEqual(nomes.slice(0, esperada.length), esperada, "coluna vazia continua na tela: o vazio e informacao");
  assert.deepEqual(board.tarefas.ordem, { vivos: tarefas.STATES, laterais: ["bloqueada", "devolvida"], terminais: [...tarefas.TERMINAL] });

  const porEstado = Object.fromEntries(board.tarefas.colunas.map((c) => [c.estado, c]));
  assert.equal(board.tarefas.total, 3);
  assert.equal(porEstado.criada.total, 1, "T-001 na fila viva");
  assert.equal(porEstado.criada.faixa, "vivo");
  assert.equal(porEstado.cancelada.total, 1, "T-002 na saida");
  assert.equal(porEstado.cancelada.faixa, "terminal");
  assert.equal(porEstado.bloqueada.faixa, "lateral");
  assert.equal(porEstado.contexto_pronto.total, 0);

  // A tarefa cuja projecao mente sobre o proprio estado entra MARCADA, e nao sumida.
  assert.equal(board.tarefas.degradadas, 1);
  const divergente = porEstado[painelQuadro.SEM_ESTADO];
  assert.equal(divergente.total, 1);
  assert.equal(divergente.itens[0].id, "T-003");
  assert.ok(divergente.itens[0].erro, "o motivo da divergencia viaja com o item");

  // O cartao carrega o que o cartao mostra, e o titulo sai do H1 e nao do nome do arquivo.
  const viva = porEstado.criada.itens[0];
  assert.equal(viva.id, "T-001");
  assert.equal(viva.titulo, "Tarefa viva na fila");
  assert.equal(viva.papel, "agente-cientifico");
  assert.equal(viva.lab, "LAB-X");
  assert.equal(viva.prioridade, 3);
  assert.equal(viva.eventos, 1);
  assert.equal(viva.caminho, "research/tarefas/T-001/tarefa.md");
  assert.equal(viva.tem_criterio_de_morte, true);

  // As outras quatro filas, cada uma pelo seu campo de estado.
  assert.equal(board.oportunidades.total, 2);
  assert.equal(board.oportunidades.colunas.find((c) => c.estado === "aberta").total, 1);
  assert.equal(board.oportunidades.colunas.find((c) => c.estado === "aberta").itens[0].titulo,
    "a primeira oportunidade da fixture", "o prefixo `OP-001 — ` sai do titulo: o id ja esta na coluna ao lado");
  assert.equal(board.labs.total, 2);
  assert.equal(board.revisoes.total, 1);
  assert.equal(board.revisoes.colunas.find((c) => c.estado === "bloqueante").total, 1);
  assert.equal(board.zeladoria.total, 1);
  assert.equal(board.zeladoria.colunas.find((c) => c.estado === "aberta").total, 1);
});

test("servidor: /api/quadro declara geracao, parcialidade e aviso, e responde 304 por ETag", async (t) => {
  const raiz = await raizDeProcesso(t);
  const base = await subir(t, raiz);

  const r = await fetch(`${base}/api/quadro`);
  assert.equal(r.status, 200);
  const dados = await r.json();
  assert.equal(dados.completo, false, "lista parcial declarada sempre, nao so em contingencia");
  assert.ok(dados.excluidos.length > 0);
  assert.equal(dados.aviso, "GERADO AUTOMATICAMENTE. Nao editar; nao e fonte cientifica.");
  assert.equal(typeof dados.geracao, "number");
  assert.equal(dados.tarefas.total, 3);
  assert.equal(dados.oportunidades.total, 2);

  const etag = r.headers.get("etag");
  assert.match(etag, /^W\/"idx-\d+"$/);
  const naoMudou = await fetch(`${base}/api/quadro`, { headers: { "If-None-Match": etag } });
  assert.equal(naoMudou.status, 304);
  assert.equal((await naoMudou.text()).length, 0);
});

test("servidor: /api/tarefas filtra, publica facetas do universo e passa `erro` adiante", async (t) => {
  const raiz = await raizDeProcesso(t);
  const base = await subir(t, raiz);

  const todas = await (await fetch(`${base}/api/tarefas`)).json();
  assert.equal(todas.total, 3);
  assert.equal(todas.degradadas, 1, "a tarefa com projecao divergente e CONTADA, nao filtrada");
  assert.ok(todas.itens.some((i) => i.id === "T-003" && i.erro), "o `erro` de listTasks chega ao cliente em vez de virar 500");

  const filtrada = await fetch(`${base}/api/tarefas?status=cancelada`);
  const cancelada = await filtrada.json();
  assert.equal(cancelada.total, 1);
  assert.equal(cancelada.itens[0].id, "T-002");
  assert.deepEqual(cancelada.filtros, { status: "cancelada", papel: "", lab: "", classe: "" });

  // As facetas saem do UNIVERSO e nao da pagina filtrada: filtrando por `cancelada`, o
  // `<select>` continua oferecendo `criada` — senao quem filtrou nao tem como voltar.
  const estados = cancelada.facetas.status.map((f) => f.valor);
  assert.ok(estados.includes("criada"), "faceta montada sobre a pagina filtrada perderia esta opcao");
  assert.deepEqual(cancelada.facetas.classe.map((f) => f.valor).sort(), ["pesquisa", "plataforma"]);

  assert.equal((await (await fetch(`${base}/api/tarefas?lab=LAB-X`)).json()).total, 1);
  assert.equal((await (await fetch(`${base}/api/tarefas?classe=plataforma`)).json()).total, 1);
  assert.equal((await (await fetch(`${base}/api/tarefas?papel=nao-existe`)).json()).total, 0);

  // O ETag leva a CONSULTA alem da geracao: `?status=cancelada` e `?status=criada` sao
  // representacoes diferentes, e validador que nao muda com a representacao e cache errado.
  const a = (await fetch(`${base}/api/tarefas?status=cancelada`)).headers.get("etag");
  const b = (await fetch(`${base}/api/tarefas?status=criada`)).headers.get("etag");
  assert.notEqual(a, b);
  assert.equal((await fetch(`${base}/api/tarefas?status=cancelada`, { headers: { "If-None-Match": a } })).status, 304);
});

test("servidor: /api/oportunidades filtra pelos quatro eixos e pagina", async (t) => {
  const raiz = await raizDeProcesso(t);
  const base = await subir(t, raiz);

  const todas = await (await fetch(`${base}/api/oportunidades`)).json();
  assert.equal(todas.total, 2);
  assert.equal(todas.completo, false);
  // T-170 / `DEC-006`: `sem_desfecho` entra na quarta posicao — logo depois de `em_tarefa`, de
  // onde a unica aresta para ele sai, e antes das duas que fecham o item. Esta linha e a QUINTA
  // superficie da lista de estados, e ficou fora dos "4 pontos" que `DEC-006` secao 4 contou
  // porque aquela varredura nao incluiu `research/testes` nas raizes.
  assert.deepEqual(todas.ordem, ["aberta", "aceita", "em_tarefa", "sem_desfecho", "recusada", "encerrada"]);

  assert.equal((await (await fetch(`${base}/api/oportunidades?estado=aberta`)).json()).total, 1);
  assert.equal((await (await fetch(`${base}/api/oportunidades?tipo=pesquisa`)).json()).total, 1);
  assert.equal((await (await fetch(`${base}/api/oportunidades?classe_defeito=divergencia-nao-comparada`)).json()).total, 1);
  assert.equal((await (await fetch(`${base}/api/oportunidades?papel_alvo=agente-cientifico`)).json()).total, 1);

  const pagina = await (await fetch(`${base}/api/oportunidades?limite=1&offset=1`)).json();
  assert.equal(pagina.total, 2, "`total` e do filtro inteiro e nao da pagina, senao a paginacao mente");
  assert.equal(pagina.itens.length, 1);
  assert.equal(pagina.itens[0].id, "OP-002");
});

test("servidor: /api/labs conta tarefa viva por lab", async (t) => {
  const raiz = await raizDeProcesso(t);
  const base = await subir(t, raiz);

  const dados = await (await fetch(`${base}/api/labs`)).json();
  assert.equal(dados.total, 2);
  const porId = Object.fromEntries(dados.itens.map((l) => [l.id, l]));
  assert.equal(porId["LAB-X"].estado_lab, "aberta");
  assert.equal(porId["LAB-X"].tarefas_vivas, 1, "T-001 esta em `criada`, que ESTADOS_VIVOS contem");
  assert.equal(porId["LAB-Y"].tarefas_total, 1);
  assert.equal(porId["LAB-Y"].tarefas_vivas, 0, "T-002 foi cancelada: conta no total, nao nas vivas");
  // Lab aberto com zero tarefa viva e o gatilho do diretor. LAB-Y esta suspenso, entao nao
  // conta; se contasse, o painel serviria um gatilho que a norma nao dispara.
  assert.equal(dados.sem_tarefa_viva, 0);
  assert.equal(dados.completo, false);
  assert.equal(dados.aviso, "GERADO AUTOMATICAMENTE. Nao editar; nao e fonte cientifica.");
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
// O contexto de <script> classico, montado uma vez. Dois testes precisam dele: o que prova
// que os arquivos coexistem no mesmo escopo global, e o que executa as colunas de verdade.
// Duplicar era manter dois DOMs falsos em sincronia — e o segundo iria envelhecer calado.
function contextoPublico() {
  const vm = require("node:vm");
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
  return caixa;
}

test("publico: os cinco scripts coexistem no mesmo escopo global de <script> classico", () => {
  const vm = require("node:vm");
  const publico = path.join(__dirname, "..", "ferramentas", "painel", "publico");
  const caixa = contextoPublico();


  // A ordem sai do proprio `index.html`: um teste que fixasse a lista a mao deixaria de cobrir
  // o terceiro script no dia em que ele entrar na pagina.
  const casca = fs.readFileSync(path.join(publico, "index.html"), "utf8");
  const scripts = [...casca.matchAll(/<script src="\/app\/([\w.-]+\.js)"><\/script>/g)].map((m) => m[1]);
  // Lista fixa a mao cobrava uma edicao no teste a cada visao nova — e foi o que aconteceu
  // quando `visao-atividade.js` entrou. Pior: ela NAO pegava o defeito de verdade, que e uma
  // visao existir na pasta e ficar fora do `index.html`, virando codigo morto que nada carrega.
  // Estas tres asserem o que importa e nao envelhecem.
  assert.equal(scripts[0], "formato.js", "formato.js carrega primeiro: todo o resto o usa");
  assert.equal(scripts[scripts.length - 1], "app.js", "app.js carrega por ultimo: e ele que roteia");
  const visoesEmDisco = fs.readdirSync(publico).filter((n) => /^visao-.*\.js$/.test(n)).sort();
  assert.deepEqual(
    scripts.filter((n) => /^visao-/.test(n)).sort(),
    visoesEmDisco,
    "toda visao em publico/ precisa estar no index.html, senao e codigo que nada carrega"
  );

  const fonteUnica = scripts
    .map((nome) => `//#region ${nome}\n${fs.readFileSync(path.join(publico, nome), "utf8")}\n//#endregion`)
    .join("\n");
  assert.doesNotThrow(
    () => vm.runInContext(fonteUnica, caixa, { filename: "publico/*.js" }),
    "os scripts de publico/ nao podem declarar o mesmo identificador no escopo global");

  for (const ponte of ["PainelFormato", "PainelDocumento", "PainelQuadro", "PainelListas", "PainelApp"]) {
    assert.equal(typeof caixa[ponte], "object", `as unicas pontes entre os arquivos sao os objetos window.Painel*: falta ${ponte}`);
  }

  // O quadro monta HTML de string pura, entao da para conferir SEM navegador que a home sai
  // com uma coluna por estado e o numero dentro. Este teste e o que separa "o servidor
  // respondeu" de "a tela mostra": a primeira entrega passava na primeira e falhava na segunda.
  const colunaFalsa = (estado, total) => ({
    estado,
    total,
    truncado: false,
    faixa: "vivo",
    itens: Array.from({ length: total }, (_, i) => ({
      id: `T-00${i + 1}`, titulo: "<script>alert(1)</script>", status: estado, papel: "agente-cientifico",
      lab: null, classe: "pesquisa", prioridade: 3, eventos: 2, atualizado_em: "2026-08-20T00:00:00.000Z",
      caminho: `research/tarefas/T-00${i + 1}/tarefa.md`, erro: null,
    })),
  });
  const html = caixa.PainelQuadro.montar({
    tarefas: {
      total: 3,
      degradadas: 0,
      ordem: { vivos: ["criada"], laterais: ["bloqueada"], terminais: ["concluida"] },
      colunas: [colunaFalsa("criada", 2), colunaFalsa("bloqueada", 0), colunaFalsa("concluida", 1)],
    },
    oportunidades: { total: 252, ordem: ["aberta"], colunas: [{ estado: "aberta", total: 252, truncado: true, itens: [] }] },
    labs: { total: 18, ordem: ["aberta"], colunas: [{ estado: "aberta", total: 18, truncado: false, itens: [] }], sem_tarefa_viva: 12 },
    revisoes: { total: 110, ordem: ["bloqueante"], colunas: [{ estado: "bloqueante", total: 110, truncado: true, itens: [] }], porEstado: [] },
    zeladoria: { total: 12, ordem: ["aberta"], colunas: [{ estado: "aberta", total: 12, truncado: false, itens: [] }] },
  });
  // O desenho MUDOU depois que o dono viu a tela: 9 das 14 etapas estavam vazias e cada uma
  // gastava uma coluna, o trilho saia da tela e 21 cartoes de sinal se afogavam. Agora etapa
  // vazia vive na FAIXA — contada e clicavel — e so etapa com item vira coluna. As duas
  // asserces abaixo sao o contrato desse desenho, e a terceira e a que impede o atalho de
  // "some com a etapa vazia", que seria mentir sobre quantas etapas o processo tem.
  assert.equal((html.match(/class="coluna coluna--/g) || []).length, 2, "so etapa COM item vira coluna");
  assert.ok(!/class="coluna[^"]*"[^>]*data-total="0"/.test(html), "etapa vazia nao vira coluna");
  assert.equal((html.match(/class="degrau /g) || []).length, 3, "a faixa mostra TODAS as etapas, inclusive a de zero");
  assert.match(html, /class="degrau [^"]*degrau--vazio"[^>]*href="#\/tarefas\?status=bloqueada"/,
    "a etapa vazia continua clicavel na faixa");
  assert.equal((html.match(/<li class="cartao/g) || []).length, 3, "os cartoes entram DENTRO das colunas");
  assert.match(html, /class="coluna-contagem"[^>]*>2</, "a contagem grande e a da coluna");
  assert.match(html, /href="#\/tarefas\?status=criada"/, "a contagem e clicavel e leva a lista filtrada");
  assert.match(html, /class="ladrilho-numero">252</, "aberta 252 e o numero que salta nas outras filas");
  // Titulo de tarefa deste acervo NAO passa por renderizador de markdown: se ele nao for
  // escapado aqui, um `<script>` no H1 de uma `tarefa.md` executa na home.
  assert.ok(!html.includes("<script"), "nenhum `<script` literal sai do quadro");
  assert.ok(html.includes("&lt;script&gt;"));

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
  assert.match(html, /Painel do processo/);
  assert.match(html, /id="tela"/, "a casca abre no QUADRO: o `<main>` da home e o alvo do roteador");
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

/* A ABA ATIVIDADE nao criou estrutura nenhuma: ela le os DOIS ledgers append-only que o
   acervo ja mantem — `eventos/*.md` (a autoridade do fluxo) e `*.log.md` (mudanca de
   arquivo). O que este teste guarda e justamente isso: que as duas fontes chegam juntas,
   que a granularidade diferente nao vira mentira, e que o buraco do ledger aparece. */
test("atividade: une os dois ledgers existentes, filtra e nao inventa data que nao tem", async (t) => {
  const raiz = raizTemporaria(t, "ativ");
  escrever(raiz, "research/tarefas/T-001/tarefa.md", documentoCom({
    id: "T-001", tipo_documento: "operacao.tarefa", estado_documental: "ativo",
    tarefa_id: "T-001", estado_operacional: "criada",
  }, "# Tarefa"));
  escrever(raiz, "research/tarefas/T-001/eventos/000002-tarefa-transicao.md", documentoCom({
    id: "ev-2", tipo_documento: "operacao.evento", estado_documental: "final",
    tarefa_id: "T-001", sequencia: 2, tipo_evento: "tarefa.transicao",
    ocorrido_em: "2026-08-20T10:00:00.000Z", estado_anterior: "criada",
    estado_destino: "contexto_pendente", ator: "agente-9", motivo: "porque sim",
  }, "# Evento"));
  // Historico com data de DIA, e uma linha com a data corrompida — 48 arquivos do acervo real
  // carregam a string `undefined` nessa coluna (OP-069, OP-084).
  escrever(raiz, "research/MANIFESTO.md", documento("MAN-1", "governanca.manifesto_contexto", "corpo"));
  escrever(raiz, "research/MANIFESTO.log.md",
    "---\nid: research.historico.manifesto\ntipo_documento: operacao.historico_arquivo\n" +
    "estado_documental: ativo\nautoria: Guilherme Farias Lima\nalvo: research/MANIFESTO.md\n" +
    "criado_em: 2026-08-19\natualizado_em: 2026-08-19\n---\n\n## Entradas\n\n" +
    "| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |\n" +
    "|---|---|---|---|---|---|---|\n" +
    "| 1 | 2026-08-19 | arquiteto | manual | criacao | o campo era obrigatorio e ninguem preenchia | aaaabbbbcccc |\n" +
    "| 2 | undefined | sistema | ferramenta | correcao | a data nao foi gravada pelo chamador | ddddeeeeffff |\n");

  const base = await subir(t, raiz);

  const tudo = await (await fetch(`${base}/api/atividade`)).json();
  const fontes = new Set(tudo.itens.map((i) => i.fonte));
  assert.deepEqual([...fontes].sort(), ["evento", "historico"], "as duas fontes vem na MESMA linha do tempo");
  assert.equal(tudo.total, 3, "1 evento + 2 entradas de historico");

  // O item mais novo e o evento (instante), nao a entrada de dia. E o SEM DATA vai para o
  // fim: desconhecido nao e recente, e ordenar ao contrario faria o buraco parecer novidade.
  assert.equal(tudo.itens[0].fonte, "evento");
  assert.equal(tudo.itens[0].precisao, "instante");
  assert.equal(tudo.itens[tudo.itens.length - 1].data, null);
  assert.equal(tudo.itens[tudo.itens.length - 1].precisao, "sem-data");
  assert.equal(tudo.itens.find((i) => i.precisao === "dia").data, "2026-08-19");

  // O evento carrega a transicao e o ator, que e o que permite ler a linha por pessoa.
  const ev = tudo.itens.find((i) => i.fonte === "evento");
  assert.equal(ev.de, "criada");
  assert.equal(ev.para, "contexto_pendente");
  assert.equal(ev.quem, "agente-9");
  assert.equal(ev.alvo, "T-001");

  const soEvento = await (await fetch(`${base}/api/atividade?fonte=evento`)).json();
  assert.equal(soEvento.total, 1);
  const porAtor = await (await fetch(`${base}/api/atividade?quem=arquiteto`)).json();
  assert.equal(porAtor.total, 1, "o filtro por ator atravessa as duas fontes");

  assert.ok(tudo.aviso.includes("GERADO AUTOMATICAMENTE"), "a atividade tambem se declara projecao");
  assert.equal(tudo.completo, false, "e tambem declara que a lista e parcial por construcao");
});

/* `F.lerHash` devolve `params` como URLSearchParams. Ler `params.fonte` num URLSearchParams
   da `undefined` EM SILENCIO: os filtros mudavam o hash e a lista nao mudava, com a API ja
   filtrando certo do outro lado. Medido na primeira abertura da aba. */
test("publico: a visao Atividade le params de URLSearchParams, nao so de objeto simples", () => {
  const publico = path.join(__dirname, "..", "ferramentas", "painel", "publico");
  const fonte = fs.readFileSync(path.join(publico, "visao-atividade.js"), "utf8");
  assert.match(fonte, /typeof params\.get === "function"/,
    "a visao precisa reconhecer URLSearchParams, que e o que o roteador entrega");
  assert.ok(!/\bp\[k\]\s*\)/.test(fonte.split("function paraObj")[0]),
    "nada le params por indice antes da normalizacao");
});

/* O BALAO da aba conta o que espera alguem, e nao o tamanho da fila: `Oportunidades 481` nao
   diz nada, `Oportunidades 256 abertas` diz onde ha trabalho parado. Este teste guarda as
   duas decisoes que fazem esse numero ser confiavel — uma fonte so, e definicao na tela. */
test("publico: o balao da aba conta abertas, vem de /api/quadro e carrega a definicao", () => {
  const publico = path.join(__dirname, "..", "ferramentas", "painel", "publico");
  const fonte = fs.readFileSync(path.join(publico, "app.js"), "utf8");

  // Uma fonte so. Um endpoint proprio para contar seria uma segunda contagem, e duas
  // contagens do mesmo numero divergem no primeiro filtro que uma ganhar e a outra nao.
  const chamadas = [...fonte.matchAll(/fetch\("(\/api\/[\w-]+)/g)].map((m) => m[1]);
  assert.ok(chamadas.includes("/api/quadro"), "o balao sai do mesmo /api/quadro que a home ja pede");
  assert.ok(!chamadas.some((r) => /contagem|abertas|badge/.test(r)), "nenhum endpoint so para contar");

  // Definicao junto do numero. Numero sem definicao na tela e o comeco de um numero que
  // ninguem confere — e cada aba usa o vocabulario DELA para dizer o que e "aberta".
  assert.match(fonte, /oque: "tarefas fora dos estados terminais"/);
  assert.match(fonte, /oque: "oportunidades com estado `aberta`"/);
  assert.match(fonte, /oque: "labs `aberta` ou `em_curso`"/);
  assert.match(fonte, /oque: "pareceres com estado `aberta`"/);
  assert.match(fonte, /title="' \+\s*\n?\s*F\.escapar\(c\.n \+ " " \+ c\.oque\)/,
    "a definicao viaja no title do proprio balao");

  // Atividade e Documentos NAO ganham balao: ledger nao tem item aberto e documento tampouco.
  // Um zero ali mentiria por omissao, sugerindo "nada pendente" onde a nocao nao existe.
  const bloco = fonte.split("function contarAbertas")[1].split("function pintarNav")[0];
  assert.ok(!/atividade:/.test(bloco), "Atividade nao tem nocao de aberta e fica sem balao");
  assert.ok(!/documentos:/.test(bloco), "Documentos nao tem nocao de aberta e fica sem balao");

  // O balao nao pode atrasar a nav: `/api/quadro` custa centenas de ms.
  assert.ok(!/await carregarAbertas|carregarAbertas\(\)\.then\(rotear\)/.test(fonte),
    "os baloes chegam depois; a nav nao espera por eles");
});

/* ORDENACAO NO SERVIDOR. O cliente ordenava o array que tinha recebido, e a revisao de merito
   registrou a borda por escrito: "se as OPs passarem de 500 a ordenacao passa a ordenar so a
   primeira pagina, silenciosamente". Medido em 2026-08-27: eram 513, o teto entregava 500, e
   as 13 de fora (OP-502..OP-514) NUNCA podiam chegar ao topo por mais alta que fosse a
   prioridade delas. Este teste e a lapide desse defeito. */
test("ordenacao acontece no servidor, sobre o conjunto inteiro e nao sobre a pagina", async (t) => {
  const raiz = raizTemporaria(t, "ordem");
  // 12 oportunidades; o teste pede pagina de 3, entao ordenar-depois-de-fatiar so enxergaria 3.
  for (let i = 1; i <= 12; i += 1) {
    const id = `OP-${String(i).padStart(3, "0")}`;
    escrever(raiz, `research/oportunidades/${id}-fixture.md`, documentoCom({
      id, tipo_documento: "investigacao.oportunidade", estado_documental: "ativo",
      tipo: "defeito", estado: "aberta", atualizado_em: `2026-08-${String(i + 5).padStart(2, "0")}`,
    }, `# ${id} — fixture de ordenacao`));
  }
  const base = await subir(t, raiz);

  const pagina = await (await fetch(`${base}/api/oportunidades?limite=3&ordenar=id&desc=1`)).json();
  assert.equal(pagina.total, 12, "o total conta o conjunto inteiro, nao a pagina");
  assert.equal(pagina.itens.length, 3, "a pagina respeita o limite");
  // O topo tem de vir do FIM do conjunto. Se a ordenacao fosse do cliente sobre a pagina, o
  // topo seria OP-003 — as tres primeiras que o servidor tivesse cortado.
  assert.deepEqual(pagina.itens.map((i) => i.id), ["OP-012", "OP-011", "OP-010"],
    "ordenar desc traz o fim do conjunto para a primeira pagina");

  const cresc = await (await fetch(`${base}/api/oportunidades?limite=3&ordenar=id`)).json();
  assert.deepEqual(cresc.itens.map((i) => i.id), ["OP-001", "OP-002", "OP-003"]);

  // O ETag leva a ordem: validador que nao muda quando a representacao muda e cache errado,
  // e serviria a pagina crescente para quem pediu a decrescente.
  const a = await fetch(`${base}/api/oportunidades?limite=3&ordenar=id`);
  const b = await fetch(`${base}/api/oportunidades?limite=3&ordenar=id&desc=1`);
  assert.notEqual(a.headers.get("etag"), b.headers.get("etag"), "sentido diferente, ETag diferente");
});

/* Ausencia nao e zero. `prioridade` ausente aparecendo como a mais urgente na ordem crescente
   faria o painel dizer que a tarefa sem prioridade e a que espera ha mais tempo. */
test("ordenacao poe ausencia no FIM nos dois sentidos", () => {
  const { ordenarItens } = require("../ferramentas/painel/quadro");
  const itens = [{ p: 3 }, { p: null }, { p: 1 }, { p: undefined }, { p: 9 }];
  assert.deepEqual(ordenarItens(itens, "p", false).map((i) => i.p), [1, 3, 9, null, undefined]);
  assert.deepEqual(ordenarItens(itens, "p", true).map((i) => i.p), [9, 3, 1, null, undefined]);
  assert.deepEqual(ordenarItens(itens, "", false), itens, "sem chave, a ordem chega intacta");
});

test("evidencias: lista os tres formatos, e a lista `modo_sustentacao` nao vira '[object Object]'", async (t) => {
  const raiz = await raizDeProcesso(t);
  const base = await subir(t, raiz);

  const todas = await (await fetch(`${base}/api/evidencias`)).json();
  assert.equal(todas.total, 4, "a copia verbatim ENTRA na lista; esconder o que a norma isenta e esconder");

  const e1 = todas.itens.find((i) => i.id === "EVD-001");
  // O bug que este assert existe para pegar: `String(["a","b"])` da "a,b" e `${obj}` daria
  // "[object Object]". 63 dos 79 dossies reais tem esta chave como lista.
  assert.equal(e1.modo_sustentacao, "evidencia_computacional, argumento_teorico");
  assert.equal(e1.rigor, "R3");
  assert.equal(e1.alvo, "[[research/evidencias/e1/evidencia.md#^A-001]]",
    "o wikilink chega CRU ao cliente: quem parte o `#` e a coluna, que sabe montar a ancora");

  const verbatim = todas.itens.find((i) => i.id === "PSQ-VERBATIM");
  assert.equal(verbatim.rigor, "(sem estado)", "ausencia vira `(sem estado)`, nunca `undefined` na celula");
  assert.equal(verbatim.estado_epistemico, "(sem estado)");
});

test("evidencias: `semClassificacao` e contado sobre o UNIVERSO, nao sobre a pagina filtrada", async (t) => {
  const raiz = await raizDeProcesso(t);
  const base = await subir(t, raiz);

  const todas = await (await fetch(`${base}/api/evidencias`)).json();
  assert.equal(todas.semClassificacao, 1);

  // Filtrando por R3 a pagina nao tem nenhum sem classificacao — mas a NOTA continua dizendo 1,
  // porque ela explica o acervo e nao a pagina. Contada sobre a pagina, a explicacao sumiria
  // justamente para quem filtrou, e o leitor concluiria que o acervo esta inteiro classificado.
  const r3 = await (await fetch(`${base}/api/evidencias?rigor=R3`)).json();
  assert.equal(r3.total, 1);
  assert.equal(r3.semClassificacao, 1);

  // Facetas idem: filtrar por R3 nao pode apagar a opcao R0 do `<select>`.
  assert.ok(r3.facetas.rigor.map((f) => f.valor).includes("R0"));
  assert.ok(r3.facetas.estado_epistemico.map((f) => f.valor).includes("retratado"));
});

test("evidencias: filtro e ordem viajam no ETag, e a ordenacao e do SERVIDOR", async (t) => {
  const raiz = await raizDeProcesso(t);
  const base = await subir(t, raiz);

  const ret = await (await fetch(`${base}/api/evidencias?estado_epistemico=retratado`)).json();
  assert.equal(ret.total, 1);
  assert.equal(ret.itens[0].id, "EVD-002");
  assert.deepEqual(ret.filtros, { rigor: "", estado_epistemico: "retratado", tipo_enunciado: "", originalidade: "" });

  // Ordenar por `rigor` desc com um item SEM rigor: ausencia vai para o fim nos DOIS sentidos.
  // Se `(sem estado)` ordenasse como texto, viria antes de R0 e o leitor leria a copia verbatim
  // como se fosse a evidencia mais forte do acervo.
  const desc = await (await fetch(`${base}/api/evidencias?ordem=rigor&desc=1`)).json();
  assert.equal(desc.itens[desc.itens.length - 1].id, "PSQ-VERBATIM");
  const asc = await (await fetch(`${base}/api/evidencias?ordem=rigor`)).json();
  assert.equal(asc.itens[asc.itens.length - 1].id, "PSQ-VERBATIM");

  const a = (await fetch(`${base}/api/evidencias?rigor=R3`)).headers.get("etag");
  const b = (await fetch(`${base}/api/evidencias?rigor=R0`)).headers.get("etag");
  assert.notEqual(a, b, "duas consultas diferentes nao podem compartilhar validador de cache");
  assert.equal((await fetch(`${base}/api/evidencias?rigor=R3`, { headers: { "If-None-Match": a } })).status, 304);
});

test("quadro: o bloco de evidencias alimenta o cracha da aba com `retratado`", async (t) => {
  const raiz = await raizDeProcesso(t);
  const base = await subir(t, raiz);

  const q = await (await fetch(`${base}/api/quadro`)).json();
  assert.equal(q.evidencias.total, 4);
  const porEstado = Object.fromEntries(q.evidencias.colunas.map((c) => [c.estado, c.total]));
  assert.equal(porEstado.retratado, 1, "e este numero que vira o cracha da aba Evidencias");
  assert.equal(porEstado.confirmado_no_escopo, 1);
  assert.equal(porEstado.apoiado_parcialmente, 1);
  assert.equal(porEstado["(sem estado)"], 1);

  // A ordem SERVIDA tambem e a canonica, e `(sem estado)` fecha a fila — `colunas()` poe no fim
  // o que a ordem nao nomeia. Sem este assert, a faixa da home podia mostrar ordem diferente da
  // que `ordemEpistemica` calcula, e ninguem notaria.
  assert.deepEqual(q.evidencias.colunas.map((c) => c.estado),
    ["apoiado_parcialmente", "confirmado_no_escopo", "retratado", "(sem estado)"]);

  // `limite: 0` — o quadro leva CONTAGEM, nao os dossies. Servir os itens aqui inflaria a
  // resposta que ja e a maior do painel, para uma faixa que so mostra numeros.
  assert.deepEqual(q.evidencias.colunas.map((c) => c.itens.length), [0, 0, 0, 0]);
});

test("publico: a coluna `id` da aba Evidencias leva a ANCORA da afirmacao, e escapa", () => {
  const vm = require("node:vm");
  const publico = path.join(__dirname, "..", "ferramentas", "painel", "publico");
  const caixa = contextoPublico();
  const casca = fs.readFileSync(path.join(publico, "index.html"), "utf8");
  const scripts = [...casca.matchAll(/<script src="\/app\/([\w.-]+\.js)"><\/script>/g)].map((m) => m[1]);
  vm.runInContext(
    scripts.map((n) => fs.readFileSync(path.join(publico, n), "utf8")).join(";"),
    caixa, { filename: "publico/*.js" });

  const cfg = caixa.PainelListas.ROTAS.evidencias;
  assert.ok(cfg, "a aba precisa estar na tabela de rotas, senao o link do menu cai em rota desconhecida");

  // As duas colunas `id` e `afirmacao` eram um fato so: o `id` do dossie E a afirmacao com
  // prefixo (`EVD-A-BRAIN-C-001` para `A-BRAIN-C-001`), medido 70/70. Este assert e o que
  // impede a coluna repetida de voltar — e ela custava 197 px numa tabela que ja estourava.
  assert.ok(!cfg.colunas.some((c) => c.chave === "alvo"),
    "`alvo` nao volta a ser coluna propria: repetiria a coluna id ao lado");

  const html = cfg.colunas[0].html({
    id: "EVD-A-BRAIN-C-001",
    alvo: "[[research/evidencias/brain/C-001/evidencia.md#^A-BRAIN-C-001]]",
    caminho: "research/evidencias/brain/C-001/evidencia.md",
  });
  assert.match(html, /href="#\/documento\/research\/evidencias\/brain\/C-001\/evidencia\.md#A-BRAIN-C-001"/,
    "o `^` do block id cai fora e o resto vira ancora que `app.js` sabe rolar");
  assert.ok(html.includes(">EVD-A-BRAIN-C-001<"), "o texto continua sendo o id, nao o bloco");

  // Os 9 sem `alvo` nao podem virar href quebrado nem sumir da lista.
  const semAlvo = cfg.colunas[0].html({ id: "PSQ-VERBATIM", alvo: null, caminho: "research/linhagens/psq/x.md" });
  assert.match(semAlvo, /href="#\/documento\/research\/linhagens\/psq\/x\.md"/);
  assert.ok(!semAlvo.includes("#undefined") && !semAlvo.includes("#null"));

  // `alvo` sai de frontmatter e NAO passa por renderizador de markdown: se a coluna nao
  // escapar, um wikilink forjado injeta atributo no proprio <a> que ela monta.
  const forjado = cfg.colunas[0].html({
    id: 'a" onmouseover="x',
    alvo: '[[p.md#^b" onload="y]]',
    caminho: "p.md",
  });
  assert.ok(!/onload="y/.test(forjado), "o bloco forjado nao pode escapar do atributo href");
  assert.ok(!/onmouseover="x/.test(forjado), "o id forjado nao pode escapar do texto do link");

  // A nota do rodape LE do envelope. Escrita a mao, ela mentiria no dia seguinte.
  assert.equal(cfg.nota({ semClassificacao: 0 }), "");
  assert.match(cfg.nota({ semClassificacao: 9 }), /^ . 9 sem classificacao epistemica/);
});

// Cabecalho de um ledger valido, com N entradas. Fora do teste porque tres testes o querem.
function ledger(alvo, entradas) {
  const cab = [
    "---", "id: research.historico.x", "tipo_documento: operacao.historico_arquivo",
    "estado_documental: ativo", "autoria: Guilherme Farias Lima", "alvo: " + alvo,
    "criado_em: 2026-08-19", "atualizado_em: 2026-08-19", "---", "", "## Entradas", "",
    "| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |",
    "|---|---|---|---|---|---|---|",
  ];
  for (const e of entradas) cab.push("| " + e.join(" | ") + " |");
  return cab.join("\n") + "\n";
}

test("atividade: o cache de ledger e invalidado por mtime+size, e nao serve entrada morta", (t) => {
  const atividade = require("../ferramentas/painel/atividade.js");
  const raiz = raizTemporaria(t, "cache");
  escrever(raiz, "research/A.md", documento("A-1", "governanca.norma", "corpo"));
  const alvo = escrever(raiz, "research/A.log.md", ledger("research/A.md", [
    ["1", "2026-08-19", "arquiteto", "manual", "criacao", "primeira", "aaaa"],
  ]));

  assert.equal(atividade.historicos(raiz).length, 1);

  // APPEND muda tamanho e mtime: a entrada nova tem de aparecer. Este e o assert que separa
  // "cache" de "cache que mente" — um feed de atividade que nao ve atividade nova e pior que
  // nenhum feed, porque parece funcionar.
  fs.writeFileSync(alvo, ledger("research/A.md", [
    ["1", "2026-08-19", "arquiteto", "manual", "criacao", "primeira", "aaaa"],
    ["2", "2026-08-20", "sistema", "ferramenta", "correcao", "segunda", "bbbb"],
  ]), "utf8");
  const dois = atividade.historicos(raiz);
  assert.equal(dois.length, 2, "entrada acrescentada tem de atravessar o cache");
  assert.ok(dois.some((i) => i.motivo === "segunda"));

  // APAGAR o ledger: as entradas dele somem. Cache que guardasse por caminho relativo
  // continuaria servindo as duas linhas de um arquivo que nao existe mais.
  fs.rmSync(alvo);
  assert.equal(atividade.historicos(raiz).length, 0, "ledger apagado nao deixa entrada fantasma");
});

test("atividade: duas raizes com o MESMO relativo, mesmo mtime e mesmo tamanho nao se misturam", (t) => {
  const atividade = require("../ferramentas/painel/atividade.js");
  // As duas raizes tem `research/A.log.md`. Chaveado pelo caminho RELATIVO, o cache serviria a
  // entrada de uma como se fosse da outra.
  //
  // Os dois motivos tem o MESMO comprimento e as duas copias levam o MESMO mtime, de proposito.
  // A primeira versao deste teste nao carimbava o mtime, os dois arquivos nasciam em instantes
  // diferentes, e o cache invalidava por mtime — passava com a chave errada. Mutacao aplicada e
  // confirmada: sem estas duas linhas o teste nao prova nada.
  const r1 = raizTemporaria(t, "raizA");
  const r2 = raizTemporaria(t, "raizB");
  const quando = new Date(2026, 7, 19, 12, 0, 0);
  const alvos = [];
  for (const par of [[r1, "raiz numero UM!!"], [r2, "raiz numero DOIS"]]) {
    escrever(par[0], "research/A.md", documento("A-1", "governanca.norma", "corpo"));
    alvos.push(escrever(par[0], "research/A.log.md", ledger("research/A.md", [
      ["1", "2026-08-19", "arquiteto", "manual", "criacao", par[1], "aaaa"],
    ])));
  }
  for (const a of alvos) fs.utimesSync(a, quando, quando);
  assert.equal(fs.statSync(alvos[0]).size, fs.statSync(alvos[1]).size, "a fixture so vale se os tamanhos baterem");
  assert.equal(fs.statSync(alvos[0]).mtimeMs, fs.statSync(alvos[1]).mtimeMs, "e se os mtimes baterem");

  assert.equal(atividade.historicos(r1)[0].motivo, "raiz numero UM!!");
  assert.equal(atividade.historicos(r2)[0].motivo, "raiz numero DOIS");
  assert.equal(atividade.historicos(r1)[0].motivo, "raiz numero UM!!", "e de volta, sem herdar a outra raiz");
});

test("atividade: ledger corrompido some em SILENCIO — o ramo de defeito quase nunca dispara", (t) => {
  const atividade = require("../ferramentas/painel/atividade.js");
  const raiz = raizTemporaria(t, "quebrado");
  escrever(raiz, "research/B.md", documento("B-1", "governanca.norma", "corpo"));
  escrever(raiz, "research/B.log.md", "isto nao e um ledger: nao tem frontmatter nem tabela");

  const um = atividade.historicos(raiz);
  const dois = atividade.historicos(raiz);

  // Medido 2026-09-01: `historico.readEntries` NAO lanca com corpo corrompido — devolve `[]`.
  // Entao o `catch` de `historicos()` so pega erro de I/O (arquivo ilegivel), nunca conteudo
  // malformado, e um ledger corrompido produz ZERO itens em vez do item de defeito que o
  // comentario daquele ramo promete. E exatamente o "buraco parece ausencia de atividade" que
  // ele diz evitar. Este teste FIXA o comportamento real para que a diferenca fique escrita:
  // consertar e mexer em `historico.js`, que serve muito mais gente que o painel.
  assert.equal(um.length, 0, "corpo corrompido nao vira item de defeito hoje — vira silencio");
  assert.deepEqual(um, dois, "e o silencio e estavel entre geracoes, sem reler o arquivo");
});

test("quadro: a ordem epistemica vem do VALIDADOR, e estado novo entra no lugar certo sozinho", async (t) => {
  const quadro = require("../ferramentas/painel/quadro.js");
  const { ALLOWED } = require("../ferramentas/validar.js");
  const raiz = await raizDeProcesso(t);
  const dados = quadro.coletar(raiz);

  const ordem = quadro.ordemEpistemica(dados.evidencias);
  // `apoiado_parcialmente` (indice 3 no validador) ANTES de `confirmado_no_escopo` (4), que vem
  // antes de `retratado` (8). Escrita a mao, a lista tinha so os dois ultimos e o estado novo
  // caia no fim — depois de `retratado`, sugerindo que apoio parcial e pior que retratacao.
  assert.deepEqual(ordem, ["apoiado_parcialmente", "confirmado_no_escopo", "retratado"]);

  // A ordem e um SUBCONJUNTO do canonico, na ordem do canonico: nada de dez faixas com sete
  // vazias empurrando para fora da tela as tres que tem numero.
  const canonico = [...ALLOWED.estado_epistemico];
  assert.ok(ordem.length < canonico.length, "so o que tem conteudo vira coluna");
  assert.deepEqual(ordem, canonico.filter((e) => ordem.includes(e)), "e na ordem que o validador declara");
  assert.ok(!ordem.includes(quadro.SEM_ESTADO), "ausencia nao e estado canonico; `colunas()` a poe no fim sozinha");
});

test("servidor: /api/busca acha no CORPO — o que casar so por nome nunca achava", async (t) => {
  const raiz = await raizDeProcesso(t);
  // Termo que NAO aparece em caminho, id nem titulo: so no corpo. E a forma exata do defeito
  // medido em 2026-09-07, quando `SIGABRT` dava 0 no painel com 4 documentos no disco.
  escrever(raiz, "research/notas/so-no-corpo.md", documentoCom({
    id: "NOTA-001", tipo_documento: "sintese.nota_tecnica", estado_documental: "ativo",
  }, "# Uma nota qualquer" + "\n\n" + "O termo palavrachavesoNoCorpo aparece aqui, e mais nada o cita."));
  const base = await subir(t, raiz);

  const porNome = await (await fetch(`${base}/api/entidades?q=palavrachavesoNoCorpo`)).json();
  assert.equal(porNome.total, 0, "a busca por nome NAO acha — e este era o unico caminho ate hoje");

  const noCorpo = await (await fetch(`${base}/api/busca?q=palavrachavesoNoCorpo`)).json();
  assert.equal(noCorpo.total, 1, "a busca no corpo acha");
  assert.equal(noCorpo.documentos[0].caminho, "research/notas/so-no-corpo.md");
  assert.equal(noCorpo.documentos[0].id, "NOTA-001", "o hit carrega o id do indice, para a lista ter rotulo");
  assert.ok(noCorpo.documentos[0].linhas[0].trecho.includes("palavrachavesoNoCorpo"),
    "o trecho da linha vem junto: sem ele o leitor abre o documento sem saber onde olhar");
  assert.ok(noCorpo.documentos[0].linhas[0].linha > 0, "e o numero da linha");
});

test("servidor: /api/busca so devolve ZERO com atestado de controle positivo", async (t) => {
  const raiz = await raizDeProcesso(t);
  const base = await subir(t, raiz);

  const zero = await (await fetch(`${base}/api/busca?q=zzqqxxnaoexistemesmo`)).json();
  assert.equal(zero.total, 0);
  // O ponto inteiro desta rota. Antes o painel dizia "nenhum documento no filtro" sobre um
  // acervo onde o termo estava, porque o corpo nunca era varrido — zero sem prova de que o
  // instrumento estava ligado. `busca-literal.js` (OP-598/599/606) so devolve zero depois de
  // reencontrar um controle positivo com o MESMO motor no MESMO corpus.
  assert.ok(zero.controle_positivo, "zero sem atestado e ausencia nao estabelecida");
  assert.equal(zero.controle_positivo.passou, true);
  assert.ok(zero.controle_positivo.termo, "o atestado nomeia o termo de controle");
  assert.ok(zero.controle_positivo.arquivo, "e o arquivo onde ele foi reencontrado");
  assert.ok(zero.arquivos_varridos > 0, "e quantos arquivos foram varridos");
  // OP-615/735: controle valida o instrumento, nao equivalencia entre matchers.
  assert.equal(zero.controle_positivo.atesta_ausencia, false);
  assert.match(zero.conclusao, /Controle positivo/);
  assert.match(zero.conclusao, /NAO atestado de ausencia/);

  // Com hits, o atestado NAO existe: se o motor achou algo, ele estava ligado, e reter o
  // controle seria pagar uma varredura a mais para provar o que os hits ja provam.
  const comHit = await (await fetch(`${base}/api/busca?q=Tarefa`)).json();
  assert.ok(comHit.total > 0);
  assert.equal(comHit.controle_positivo, null);
});

test("servidor: /api/busca fixa o motor `node`, recusa termo curto e 304 por ETag", async (t) => {
  const raiz = await raizDeProcesso(t);
  const base = await subir(t, raiz);

  // Motor FIXO. `auto` resolve nesta maquina para um ripgrep embutido no executavel do Claude
  // Code, e o cabecalho de `busca-literal.js` chama esse caminho de "rota FRAGIL: o caminho e
  // versionado e some quando o harness atualizar". Servidor que fica de pe por dias nao pode
  // ter a busca amarrada ao numero de versao de outro programa.
  const r = await (await fetch(`${base}/api/busca?q=Tarefa`)).json();
  assert.equal(r.motor, "node");

  const curta = await fetch(`${base}/api/busca?q=ab`);
  assert.equal(curta.status, 400, "1-2 caracteres casam centenas de milhares de linhas");
  assert.match((await curta.json()).erro, /ao menos 3 caracteres/);
  assert.equal((await fetch(`${base}/api/busca?q=`)).status, 400);

  const etag = (await fetch(`${base}/api/busca?q=Tarefa`)).headers.get("etag");
  assert.ok(etag);
  assert.equal((await fetch(`${base}/api/busca?q=Tarefa`, { headers: { "If-None-Match": etag } })).status, 304);
  // Consulta diferente, validador diferente — senao o cache serviria o resultado de outro termo.
  assert.notEqual(etag, (await fetch(`${base}/api/busca?q=Evento`)).headers.get("etag"));
});

test("publico: a busca no corpo escapa o trecho e ignora resposta fora de ordem", () => {
  const publico = path.join(__dirname, "..", "ferramentas", "painel", "publico");
  const fonte = fs.readFileSync(path.join(publico, "visao-listas.js"), "utf8");

  // O trecho vem do CORPO do acervo e nao passa por renderizador de markdown. Escapar o todo
  // DEPOIS de inserir o <mark> comeria a propria marcacao; inserir sem escapar deixaria um
  // documento com `<script>` executar na tela de busca.
  assert.ok(fonte.includes('F.escapar(trecho.slice(0, i)) + "<mark>"'),
    "cada pedaco do trecho e escapado ANTES de juntar com a marcacao");

  // `tokenCorpo`: digitar produz uma navegacao a cada 250 ms e cada varredura leva ~600 ms.
  // Sem o token, a resposta de um prefixo antigo chega depois e pinta a tela com um termo que
  // ja nao esta na caixa.
  assert.ok(fonte.includes("tokenCorpo += 1"));
  const guardas = (fonte.match(/if \(meu !== tokenCorpo\) return null;/g) || []).length;
  assert.equal(guardas, 2,
    "a guarda vale no sucesso E no erro: so no sucesso, uma falha antiga apagaria a tela nova");
});
