// research-meta
// id: research.testes.zeladoria
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-26
// atualizado_em: 2026-08-26
//
// Cobertura da fila de zeladoria. Nasceu de uma revisao adversarial que encontrou catorze
// defeitos na primeira versao — nenhum deles teria passado por estes testes, e a revisao mediu
// que `grep -rn "zeladoria" research/testes/` devolvia zero.
//
// Cada bloco cita o defeito que o originou, para que remover o teste exija saber o que se perde.
"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { test } = require("node:test");

const zeladoria = require("../ferramentas/zeladoria");
const { filaDoAlvo, listar, normalizarAlvo } = zeladoria;

function tmpdir() {
  return fs.mkdtempSync(path.join(os.tmpdir(), "zeladoria-"));
}

function escreverItem(raiz, id, campos = {}) {
  fs.mkdirSync(raiz, { recursive: true });
  const frente = { id, estado: "aberta", alvo: "AGENTS.md", origem: "teste", ...campos };
  const corpo = ["---", ...Object.entries(frente).map(([k, v]) => `${k}: ${v}`), "---", "",
    `# ${id} — ${campos.titulo || "um titulo com travessao — e mais texto depois dele"}`, ""].join("\n");
  const arquivo = path.join(raiz, `${id}-item.md`);
  fs.writeFileSync(arquivo, corpo, "utf8");
  return arquivo;
}

// F9. O roteamento e a unica decisao que a fila toma sozinha, e uma revisao adversarial mediu
// ~20 de 55 caminhos reais indo para a fila errada. As quatro formas piores estao aqui por nome.
test("F9: roteamento normaliza a forma do caminho antes de decidir", () => {
  // `./x` e o jeito mais natural de um agente citar caminho
  assert.equal(filaDoAlvo("./research/linhagens/src/SRC-BRAIN-STATE.md"), "OP-ciencia");
  // `arquivo:linha` e exatamente o formato que o template do item pede
  assert.equal(filaDoAlvo("research/evidencias/dados/x.md:414"), "OP-ciencia");
  // absoluto, que e o que uma ferramenta imprime
  assert.equal(filaDoAlvo(`${process.cwd().replace(/\\/g, "/")}/research/tarefas/T-001/tarefa.md`), "OP-ciencia");
  // diretorio, que e como a tabela do papel apresenta as regras
  assert.equal(filaDoAlvo("research/linhagens"), "OP-ciencia");
  assert.equal(filaDoAlvo("research/ferramentas/"), null);
});

test("F9: fontes-legadas e ciencia, nao zeladoria", () => {
  // AGENTS.md declara esta raiz como a das origens cientificas; a primeira regex so conhecia
  // `^legacy/brain/`, entao a raiz que substituiu o legado caia na fila errada.
  assert.equal(filaDoAlvo("fontes-legadas/brain/ROADMAP.md"), "OP-ciencia");
  assert.equal(filaDoAlvo("fontes-legadas/labs/x/LOG_PESQUISA.md"), "OP-ciencia");
});

test("F9: o que e mesmo da zeladoria continua sendo dela", () => {
  assert.equal(filaDoAlvo("AGENTS.md"), null);
  assert.equal(filaDoAlvo("research/governanca/papeis/zelador.md"), null);
  assert.equal(filaDoAlvo("research/schemas/tarefa.schema.md"), null);
  assert.equal(filaDoAlvo("docs/REGISTRY_NOTES.md"), null);
});

test("sem alvo nao e achado, e suspeita", () => {
  assert.equal(filaDoAlvo(""), "SEM_ALVO");
  assert.equal(filaDoAlvo(null), "SEM_ALVO");
  assert.equal(normalizarAlvo("  `AGENTS.md`  "), "AGENTS.md");
});

// F1. O defeito mais caro: `listar` lia o diretorio real ignorando a raiz, e um item aberto
// derrubava 22 dos 107 testes de operacao — corrompendo o instrumento de medir regressao.
test("F1: listar le a raiz que recebe, nunca o diretorio real", () => {
  const raiz = tmpdir();
  escreverItem(raiz, "Z-900");
  const isolados = listar({ raiz });
  assert.equal(isolados.length, 1);
  assert.equal(isolados[0].id, "Z-900");
  // e a fila viva do repositorio nao aparece aqui
  assert.ok(!isolados.some((z) => z.id === "Z-001"));
  // raiz inexistente degrada para vazio, e nao para excecao
  assert.deepEqual(listar({ raiz: path.join(raiz, "nao-existe") }), []);
});

// F7. `listar` virou a primeira coisa que `selecionar` executa. Sem guarda, um diretorio com
// nome de item dava `EISDIR` e NENHUM ator recebia ordem — o despacho inteiro parava.
test("F7: lixo no diretorio nao derruba a leitura", () => {
  const raiz = tmpdir();
  escreverItem(raiz, "Z-901");
  fs.mkdirSync(path.join(raiz, "Z-999-um-diretorio-com-nome-de-item.md"));
  fs.writeFileSync(path.join(raiz, "nao-e-item.txt"), "lixo", "utf8");
  const itens = listar({ raiz });
  assert.equal(itens.length, 1);
  assert.equal(itens[0].id, "Z-901");
});

// F8. A terceira porta. `estado === "aberta"` por igualdade exata: um comentario na linha fazia
// o item sumir da fila e da projecao sem passar por `resolver` nem `promover`.
test("F8: estado com comentario ou caixa diferente continua aberto", () => {
  const raiz = tmpdir();
  escreverItem(raiz, "Z-902", { estado: "aberta   # em triagem" });
  escreverItem(raiz, "Z-903", { estado: "Aberta" });
  const abertas = listar({ raiz }).filter((z) => z.estado === "aberta");
  assert.equal(abertas.length, 2, "comentario ou maiuscula nao pode ser porta de saida");
});

// F10. O titulo saia truncado a uma palavra na projecao — o mesmo defeito de campo truncado
// que motivou a criacao desta fila.
test("F10: o titulo chega inteiro na projecao", () => {
  const raiz = tmpdir();
  escreverItem(raiz, "Z-904", { titulo: "um titulo com travessao — e mais texto depois dele" });
  assert.equal(listar({ raiz })[0].titulo, "um titulo com travessao — e mais texto depois dele");
});

// F4. Sem guarda de transicao, quatro `resolver` simultaneos no mesmo item davam quatro
// sucessos, e `promovida` era rebaixada a `resolvida` em silencio: o achado morria.
test("F4: so item aberto pode ser fechado", () => {
  const raiz = tmpdir();
  escreverItem(raiz, "Z-905", { estado: "promovida" });
  assert.throws(
    () => zeladoria.trocarEstado("Z-905", "resolvida", {
      raiz, ator: "agente-2", motivo: "tentando rebaixar um item ja promovido por outro ator",
    }),
    /ja esta 'promovida'/,
  );
});

// F6. `promover` mudava o estado e mandava criar a OP, sem verificar que ela nasceu. Medido no
// repositorio: `Z-001` estava `promovida` e nenhuma oportunidade o citava.
test("F6: promover exige uma oportunidade que exista", () => {
  const raiz = tmpdir();
  escreverItem(raiz, "Z-906");
  assert.throws(
    () => zeladoria.trocarEstado("Z-906", "promovida", {
      raiz, ator: "zelador", motivo: "precisa de julgamento de merito que nao e meu",
    }),
    /--op obrigatorio/,
  );
  assert.throws(
    () => zeladoria.trocarEstado("Z-906", "promovida", {
      raiz, ator: "zelador", op: "OP-99999", motivo: "precisa de julgamento de merito que nao e meu",
    }),
    /nao encontrada/,
  );
});

// F5. `--ator` e `--motivo` eram exigidos e jogados no console. A regra "o zelador responde
// pelos atos" nao tinha artefato que uma auditoria posterior pudesse ler.
test("F5: ator e motivo ficam no disco, nao no console", () => {
  const raiz = tmpdir();
  const arquivo = escreverItem(raiz, "Z-907");
  zeladoria.trocarEstado("Z-907", "resolvida", {
    raiz, ator: "zelador-de-plantao", motivo: "o paragrafo foi reescrito e o historico registrado",
  });
  const texto = fs.readFileSync(arquivo, "utf8");
  assert.match(texto, /^estado: resolvida$/m);
  assert.match(texto, /^ator_fechamento: zelador-de-plantao$/m);
  const ledger = fs.readFileSync(path.join(raiz, ".ledger.jsonl"), "utf8")
    .split(/\r?\n/).filter(Boolean).map((l) => JSON.parse(l));
  const fechamento = ledger.find((e) => e.id === "Z-907");
  assert.equal(fechamento.ator, "zelador-de-plantao");
  assert.match(fechamento.motivo, /historico registrado/);
});

test("ator e motivo sao exigidos, e motivo curto nao vale", () => {
  const raiz = tmpdir();
  escreverItem(raiz, "Z-908");
  assert.throws(() => zeladoria.trocarEstado("Z-908", "resolvida", { raiz, motivo: "x".repeat(30) }), /--ator/);
  assert.throws(() => zeladoria.trocarEstado("Z-908", "resolvida", { raiz, ator: "z", motivo: "curto" }), /--motivo/);
});

// F2. `criar` nao escrevia o `.log.md` e o preflight ficava vermelho por construcao. O irmao
// `oportunidades.js:194` documenta este mesmo defeito como a origem de `OP-017`.
test("F2: criar escreve o historico companheiro no mesmo ato", () => {
  const raiz = tmpdir();
  const r = zeladoria.criar({
    raiz, saida: path.join(raiz, "fila.md"),
    titulo: "um achado de norma com titulo suficientemente longo para passar", alvo: "AGENTS.md",
    origem: "teste", data: "2026-08-26",
  });
  const base = path.join(raiz, path.basename(r.arquivo));
  assert.ok(fs.existsSync(base), "o documento canonico");
  assert.ok(fs.existsSync(base.replace(/\.md$/, ".log.md")), "o historico companheiro, no MESMO ato");
});

test("criar recusa alvo de outra fila e alvo ausente", () => {
  const raiz = tmpdir();
  const args = { raiz, titulo: "um titulo suficientemente longo para o portao aceitar", origem: "teste" };
  assert.throws(() => zeladoria.criar({ ...args, alvo: "research/linhagens/src/SRC-BRAIN-STATE.md" }), /fila de oportunidades/);
  assert.throws(() => zeladoria.criar({ ...args, alvo: "" }), /suspeita/);
});

// O CORTE E "DO PROPRIO FLUXO", NAO "E CODIGO". Roteando por extensao, 53 das 238 oportunidades
// abertas migravam, e a leitura mostrou que a maioria era ciencia com alvo `.c` ou `.py`.
test("codigo de experimento e ciencia; ferramenta do fluxo nao e", () => {
  for (const a of ["m2_ec_fast.c", "hecke_ap.js", "kummer_row_carry.py", "gate_orbitas_s1_311.c",
    "research/tarefas/T-1/outbox/codigo/medicao.js"]) {
    assert.equal(filaDoAlvo(a), "OP-ciencia", a);
  }
  for (const a of ["despertar.js", "research/ferramentas/planejar.js", "lib/legado.js",
    "test/run.js", "package.json", "brain.js"]) {
    assert.equal(filaDoAlvo(a), null, a);
  }
});

test("ciencia e reconhecida por caminho, por nome puro e por prefixo", () => {
  for (const a of ["research/linhagens/src/SRC-BRAIN-STATE.md", "research/tarefas/T-1/outbox/resultado.md",
    "fontes-legadas/brain/ROADMAP.md", "legacy/labs/x/LOG.md", "REGISTRY.md", "RETRACTIONS.md",
    "lab.md", "propriedade.md", "MED-C081.md", "PREC-C093-item7.md", "RC-T-043.md",
    "DOSSIE_C6.md", "draft_artigo_fase1.tex"]) {
    assert.equal(filaDoAlvo(a), "OP-ciencia", a);
  }
});

test("norma casa por caminho E por nome puro", () => {
  for (const nome of ["AGENTS.md", "revisor-critico.md", "estados.md", "melhoria-continua.md",
    "DESPERTAR.md", "PAPEIS.md", "settings.json"]) {
    assert.equal(filaDoAlvo(nome), null, nome);
  }
  for (const caminho of ["research/governanca/protocolos/x.md", "research/schemas/y.md",
    "research/taxonomia/z.md", "docs/EPOCA_DE_VEREDITO.md", ".claude/settings.json"]) {
    assert.equal(filaDoAlvo(caminho), null, caminho);
  }
});

// F11. O defeito mais silencioso da serie: `projetar` escrevia em
// `research/projecoes/fila-zeladoria.md` seja qual for a raiz, e como `criar` chama `projetar`,
// a fixture de F2 acima publicava `Z-001 | AGENTS.md` por cima da fila real a cada `npm test`.
// Medido por reproducao dupla em 2026-08-26: 1 aberta, 0 fechadas, as 7 fechadas reais sumidas.
//
// Estes tres testes cercam o ato pelos dois lados: o destino errado tem de ser RECUSADO, o
// destino declarado tem de ser HONRADO, e o arquivo canonico tem de sair intacto dos dois.
const PROJECAO_CANONICA = path.join(__dirname, "..", "projecoes", "fila-zeladoria.md");

function selo() {
  return fs.existsSync(PROJECAO_CANONICA) ? fs.readFileSync(PROJECAO_CANONICA, "utf8") : null;
}

test("F11: projetar recusa raiz de teste sem --saida, em vez de escrever na fila real", () => {
  const raiz = tmpdir();
  escreverItem(raiz, "Z-910");
  const antes = selo();
  assert.throws(() => zeladoria.projetar({ raiz }), /nao e a fila canonica/);
  assert.equal(selo(), antes, "a projecao canonica nao pode ser tocada por uma raiz de teste");
});

test("F11: projetar honra --saida e devolve o destino que realmente escreveu", () => {
  const raiz = tmpdir();
  escreverItem(raiz, "Z-911");
  const destino = path.join(raiz, "fila-projetada.md");
  const antes = selo();

  const r = zeladoria.projetar({ raiz, saida: destino });

  assert.ok(fs.existsSync(destino), "escreveu onde foi mandado");
  assert.match(fs.readFileSync(destino, "utf8"), /Z-911/);
  assert.equal(r.abertas, 1);
  assert.notEqual(r.saida, "research/projecoes/fila-zeladoria.md",
    "o retorno relata o destino real, e nao a constante que a versao anterior devolvia sempre");
  assert.equal(selo(), antes, "a projecao canonica continua intacta");
});

test("F11: criar numa raiz de teste nao publica a fixture na fila real", () => {
  const raiz = tmpdir();
  const antes = selo();
  zeladoria.criar({
    raiz, saida: path.join(raiz, "fila.md"),
    titulo: "um achado de norma com titulo suficientemente longo para passar", alvo: "AGENTS.md",
    origem: "teste", data: "2026-08-26",
  });
  assert.equal(selo(), antes, "foi exatamente esta escrita que `npm test` publicava no repositorio");
});

// Z-066. A guarda "so item 'aberta' pode ser fechado" lia o front matter, que e justamente o
// campo que uma reescrita do `.md` apaga — e reescrever o corpo e o que `criar` manda fazer.
// Medido em `Z-065`: promovida em `OP-671` as 00:08:47Z, front matter reposto para `aberta` as
// 00:16:49Z por uma reescrita sem ato, servida como ordem aberta as 00:25:01Z e fechada uma
// SEGUNDA vez as 00:26:12Z. Estes tres testes prendem as tres metades do conserto.
function comLedger(raiz, linhas) {
  fs.mkdirSync(raiz, { recursive: true });
  fs.writeFileSync(path.join(raiz, ".ledger.jsonl"), linhas.map((l) => JSON.stringify(l)).join("\n") + "\n", "utf8");
}

test("Z-066: item fechado no ledger nao volta a ser 'aberta' porque o front matter foi reescrito", () => {
  const raiz = tmpdir();
  escreverItem(raiz, "Z-001", { estado: "aberta", alvo: "research/ferramentas/zeladoria.js" });
  comLedger(raiz, [
    { numero: 1, id: "Z-001", evento: "reserva", em: "2026-09-07T00:00:00.000Z" },
    { numero: null, id: "Z-001", evento: "promovida", de: "aberta", ator: "agente-1", motivo: "m", op: "OP-999", em: "2026-09-07T00:08:47.346Z" },
  ]);

  const [item] = listar({ raiz });
  assert.equal(item.estado, "promovida", "o ledger e o ato; o front matter e a projecao dele");
  assert.equal(item.op, "OP-999", "o vinculo com a OP sobrevive a queda do campo no arquivo");
  assert.equal(item.divergencia.estado_no_arquivo, "aberta");
  assert.equal(item.divergencia.evento_no_ledger, "promovida");
  assert.equal(item.divergencia.ator, "agente-1");
});

test("Z-066: o segundo fechamento e recusado, e a recusa nomeia a divergencia", () => {
  const raiz = tmpdir();
  escreverItem(raiz, "Z-001", { estado: "aberta", alvo: "research/ferramentas/zeladoria.js" });
  comLedger(raiz, [
    { numero: 1, id: "Z-001", evento: "reserva", em: "2026-09-07T00:00:00.000Z" },
    { numero: null, id: "Z-001", evento: "promovida", de: "aberta", ator: "agente-1", motivo: "m", op: "OP-999", em: "2026-09-07T00:08:47.346Z" },
  ]);

  assert.throws(
    () => zeladoria.trocarEstado("Z-001", "resolvida", { raiz, ator: "agente-2", motivo: "fechando de novo o que ja fora fechado" }),
    (erro) => {
      // sem a divergencia na mensagem, quem abriu o `.md` e leu `aberta` procura o defeito no ato
      assert.match(erro.message, /ja esta 'promovida'/);
      assert.match(erro.message, /front matter diz 'estado: aberta'/);
      assert.match(erro.message, /OP-999/);
      assert.match(erro.message, /agente-1/);
      return true;
    },
  );
});

test("Z-066: a reconciliacao nao reprova o acervo — item coerente segue como estava", () => {
  const raiz = tmpdir();
  escreverItem(raiz, "Z-001", { estado: "aberta", alvo: "research/ferramentas/zeladoria.js" });
  escreverItem(raiz, "Z-002", { estado: "resolvida", alvo: "research/ferramentas/zeladoria.js" });
  comLedger(raiz, [
    { numero: 1, id: "Z-001", evento: "reserva", em: "2026-09-07T00:00:00.000Z" },
    { numero: 2, id: "Z-002", evento: "reserva", em: "2026-09-07T00:00:00.000Z" },
    { numero: null, id: "Z-002", evento: "resolvida", de: "aberta", ator: "agente-1", motivo: "m", op: null, em: "2026-09-07T00:10:00.000Z" },
  ]);

  const itens = listar({ raiz });
  const porId = Object.fromEntries(itens.map((i) => [i.id, i]));
  assert.equal(porId["Z-001"].estado, "aberta", "aberto sem fechamento no ledger continua aberto");
  assert.equal(porId["Z-001"].divergencia, null);
  assert.equal(porId["Z-002"].estado, "resolvida", "fechado que concorda com o ledger nao muda");
  assert.equal(porId["Z-002"].divergencia, null, "concordancia nao e divergencia");
});
