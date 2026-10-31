// research-meta
// id: research.testes.revisao-critica-indice
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-31
// atualizado_em: 2026-10-31
//
// Regressao do indice por processo de `varrerPareceres` (T-281, OP-964). O indice troca "ler e
// parsear todo research/ a cada chamada" por "listar + um stat por arquivo, e reler so o que mudou".
// O que ele NAO pode fazer e devolver um parecer que a varredura direta nao devolveria: a saida
// tem de ser a mesma, byte a byte, em qualquer ordem de chamadas, inclusive depois de parecer
// criado, alterado ou removido no mesmo processo.
//
// Referencia: `varrerPareceresDireto`, o caminho antigo preservado no proprio modulo.
//
// `T281_REVISAO_MODULO` aponta para outro revisao-critica.js (caminho absoluto). Existe para uma
// unica coisa: rodar este teste contra uma variante DEFEITUOSA (indice sem invalidacao) e ver que
// ele reprova. Sem a variavel, o teste exercita o modulo vivo.
"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { test } = require("node:test");

const modulo = require(process.env.T281_REVISAO_MODULO || "../ferramentas/revisao-critica.js");
const { alvoCobre, bloqueios, pareceresDe, pareceresEm, varrerPareceresDireto } = modulo;

function projeto() {
  return fs.mkdtempSync(path.join(os.tmpdir(), "rc-indice-"));
}

function escrever(raiz, relativo, texto) {
  const destino = path.join(raiz, relativo);
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  fs.writeFileSync(destino, texto, "utf8");
  return destino;
}

function parecer(id, alvo, { estado = "aberta", severidade = "bloqueante", corpo = "Achado real." } = {}) {
  return [
    "---",
    `id: ${id}`,
    "tipo_documento: avaliacao.revisao_critica",
    "estado_documental: ativo",
    "autoria: Guilherme Farias Lima",
    `alvo_entidade: ${alvo}`,
    `estado: ${estado}`,
    `severidade: ${severidade}`,
    "ator: critico-teste",
    "criado_em: 2026-10-31T10:00:00-03:00",
    "atualizado_em: 2026-10-31T10:00:00-03:00",
    "---",
    "",
    "# Parecer",
    "",
    corpo,
    "",
  ].join("\n");
}

// Mesma consulta pelos dois caminhos; devolve o texto serializado para comparar byte a byte.
function viaIndice(raiz, alvo) { return JSON.stringify(pareceresEm(path.join(raiz, "research"), alvo, raiz)); }
function viaDireto(raiz, alvo) {
  const id = String(alvo || "").trim();
  if (!id) return JSON.stringify([]);
  return JSON.stringify(varrerPareceresDireto(path.join(raiz, "research"), raiz).filter((p) => alvoCobre(p.alvo, id)));
}
function igual(raiz, alvos, rotulo) {
  for (const alvo of alvos) assert.equal(viaIndice(raiz, alvo), viaDireto(raiz, alvo), `${rotulo}: alvo ${alvo}`);
}

const ALVOS = ["T-007", "T-008", "T-010", "T-015", "T-016", "C-043", "T-998", "T-999", ""];

// Recua o mtime de todo .md em 1 h. Sem isto o indice trata cada arquivo recem-escrito como "racy"
// (mtime dentro da janela de 2,5 s) e o relê sempre, o que esconderia um defeito na comparacao de
// assinatura: o teste so exercita a assinatura em arquivo que o indice considera estavel.
function envelhecer(pasta) {
  const velho = new Date(Date.now() - 3600_000);
  for (const e of fs.readdirSync(pasta, { withFileTypes: true })) {
    const alvo = path.join(pasta, e.name);
    if (e.isDirectory()) envelhecer(alvo);
    else if (e.name.endsWith(".md")) fs.utimesSync(alvo, velho, velho);
  }
}

function montar(raiz) {
  escrever(raiz, "research/revisoes/RC-T-008-lote.md", parecer("RC-T-008..T-015", "T-008..T-015", { severidade: "maior" }));
  escrever(raiz, "research/revisoes/RC-T-010.md", parecer("RC-T-010", "T-010"));
  escrever(raiz, "research/revisoes/RC-T-010-r2.md", parecer("RC-T-010-r2", "T-010", { estado: "resolvida", severidade: "menor" }));
  escrever(raiz, "research/revisoes/RC-C-043.md", parecer("RC-C-043", "C-043"));
  escrever(raiz, "research/revisoes/RC-T-999-vazio.md", parecer("RC-T-999", "T-999", { corpo: "" }));
  escrever(raiz, "research/revisoes/nota-qualquer.md", "---\nid: nota\ntipo_documento: documento.nota\n---\n\nsem parecer\n");
  escrever(raiz, "research/revisoes/quebrado.md", "---\nid: [nao fecha\ntipo_documento: avaliacao.revisao_critica\n---\n");
  escrever(raiz, "research/tarefas/T-010/eventos/000001.md", "---\nid: ev\ntipo_documento: operacao.evento\n---\n");
  // Pastas excluidas da varredura: rascunho de parecer ali nao vale como parecer.
  for (const pasta of ["outbox", "bundle", "lease", "projecoes", "linhagens"]) {
    escrever(raiz, `research/tarefas/T-010/${pasta}/RC-T-010-rascunho.md`, parecer(`RC-RASC-${pasta}`, "T-010"));
  }
  envelhecer(path.join(raiz, "research"));
}

test("indice devolve o mesmo que a varredura direta, com faixa T-008..T-015, chamando varias vezes", () => {
  const raiz = projeto();
  montar(raiz);
  igual(raiz, ALVOS, "primeira passada");
  igual(raiz, ALVOS, "segunda passada (indice quente)");
  igual(raiz, [...ALVOS].reverse(), "ordem inversa de alvos");
  const via = JSON.parse(viaIndice(raiz, "T-010"));
  assert.deepEqual(via.map((p) => p.id).sort(), ["RC-T-008..T-015", "RC-T-010", "RC-T-010-r2"].sort());
  assert.equal(JSON.parse(viaIndice(raiz, "T-016")).length, 0, "fora da faixa nao e coberto");
  assert.equal(JSON.parse(viaIndice(raiz, "T-999"))[0].corpo_escrito, false, "gabarito sem corpo continua sem corpo");
});

test("bloqueios e pareceresDe saem iguais a varredura direta, antes e depois de mutacao", () => {
  const raiz = projeto();
  montar(raiz);
  const direto = () => {
    const abertos = new Map();
    for (const p of varrerPareceresDireto(path.join(raiz, "research"), raiz)) {
      if (p.estado !== "aberta" || p.severidade !== "bloqueante") continue;
      if (!abertos.has(p.alvo)) abertos.set(p.alvo, []);
      abertos.get(p.alvo).push({ id: p.id, arquivo: p.arquivo });
    }
    return JSON.stringify([...abertos]);
  };
  assert.equal(JSON.stringify([...bloqueios(raiz)]), direto());
  assert.equal(JSON.stringify([...bloqueios(raiz)]), direto());
  assert.equal(
    JSON.stringify(pareceresDe(raiz, "T-012")),
    JSON.stringify(varrerPareceresDireto(path.join(raiz, "research"), raiz).filter((p) => alvoCobre(p.alvo, "T-012"))),
  );
  escrever(raiz, "research/revisoes/RC-T-012-novo.md", parecer("RC-T-012", "T-012"));
  assert.equal(JSON.stringify([...bloqueios(raiz)]), direto());
  assert.ok(bloqueios(raiz).has("T-012"), "o bloqueio novo aparece na chamada seguinte");
});

test("parecer CRIADO depois da primeira varredura aparece na chamada seguinte", () => {
  const raiz = projeto();
  montar(raiz);
  igual(raiz, ALVOS, "antes");
  escrever(raiz, "research/revisoes/RC-T-012-criado.md", parecer("RC-T-012", "T-012"));
  igual(raiz, ALVOS, "depois de criar");
  assert.ok(JSON.parse(viaIndice(raiz, "T-012")).some((p) => p.id === "RC-T-012"));
  // Sem parecer previo para o alvo: o primeiro parecer de T-998 precisa nascer visivel.
  assert.equal(JSON.parse(viaIndice(raiz, "T-998")).length, 0);
  escrever(raiz, "research/revisoes/RC-T-998.md", parecer("RC-T-998", "T-998"));
  assert.equal(JSON.parse(viaIndice(raiz, "T-998")).length, 1);
  igual(raiz, ALVOS, "depois do segundo");
});

test("parecer ALTERADO aparece na chamada seguinte, inclusive reescrita do mesmo tamanho logo em seguida", () => {
  const raiz = projeto();
  montar(raiz);
  const arquivo = path.join(raiz, "research/revisoes/RC-C-043.md");
  igual(raiz, ALVOS, "antes");
  // "maior" e "menor" tem 5 letras: o tamanho do arquivo NAO muda entre as duas reescritas.
  escrever(raiz, "research/revisoes/RC-C-043.md", parecer("RC-C-043", "C-043", { severidade: "maior" }));
  assert.equal(JSON.parse(viaIndice(raiz, "C-043"))[0].severidade, "maior");
  const tamanho = fs.statSync(arquivo).size;
  escrever(raiz, "research/revisoes/RC-C-043.md", parecer("RC-C-043", "C-043", { severidade: "menor" }));
  assert.equal(fs.statSync(arquivo).size, tamanho, "pre-condicao: a reescrita preserva o tamanho");
  assert.equal(JSON.parse(viaIndice(raiz, "C-043"))[0].severidade, "menor");
  igual(raiz, ALVOS, "depois de alterar");
  // Tamanho diferente: estado muda e o corpo cresce.
  escrever(raiz, "research/revisoes/RC-C-043.md", parecer("RC-C-043", "C-043", { estado: "resolvida", severidade: "menor", corpo: "Achado real e longo o bastante para mudar o tamanho." }));
  assert.equal(JSON.parse(viaIndice(raiz, "C-043"))[0].estado, "resolvida");
  igual(raiz, ALVOS, "depois de alterar de novo");
});

test("parecer REMOVIDO some na chamada seguinte, e arquivo que deixa de ser parecer tambem", () => {
  const raiz = projeto();
  montar(raiz);
  igual(raiz, ALVOS, "antes");
  fs.unlinkSync(path.join(raiz, "research/revisoes/RC-T-010.md"));
  igual(raiz, ALVOS, "depois de remover");
  assert.ok(!JSON.parse(viaIndice(raiz, "T-010")).some((p) => p.id === "RC-T-010"));
  escrever(raiz, "research/revisoes/RC-T-010-r2.md", "---\nid: virou-nota\ntipo_documento: documento.nota\n---\n");
  igual(raiz, ALVOS, "depois de deixar de ser parecer");
  escrever(raiz, "research/revisoes/nota-qualquer.md", parecer("RC-T-016", "T-016"));
  igual(raiz, ALVOS, "nota que virou parecer");
  assert.equal(JSON.parse(viaIndice(raiz, "T-016")).length, 1);
  fs.rmSync(path.join(raiz, "research/revisoes"), { recursive: true });
  igual(raiz, ALVOS, "pasta inteira removida");
});

test("pasta excluida continua excluida depois de mutacao; raiz ausente devolve vazio; resultado nao e compartilhado", () => {
  const raiz = projeto();
  montar(raiz);
  igual(raiz, ALVOS, "antes");
  escrever(raiz, "research/tarefas/T-020/outbox/RC-T-020-rascunho.md", parecer("RC-T-020", "T-020"));
  igual(raiz, [...ALVOS, "T-020"], "depois de rascunho na outbox");
  assert.equal(JSON.parse(viaIndice(raiz, "T-020")).length, 0);

  const primeira = pareceresEm(path.join(raiz, "research"), "T-010", raiz);
  primeira[0].estado = "adulterado";
  primeira.push({ lixo: true });
  assert.equal(viaIndice(raiz, "T-010"), viaDireto(raiz, "T-010"), "mexer no retorno nao contamina o indice");

  assert.deepEqual(pareceresEm(path.join(raiz, "research-que-nao-existe"), "T-010"), []);
  // O mesmo research/ visto de `base` diferente muda `arquivo`, nao o resto.
  const outra = pareceresEm(path.join(raiz, "research"), "T-010", path.join(raiz, "research"));
  assert.ok(outra.every((p) => p.arquivo.startsWith("revisoes/")));
  assert.equal(viaIndice(raiz, "T-010"), viaDireto(raiz, "T-010"));
});

// Janela racy (RC-T-281 achado 1). No NTFS o relogio de arquivo e grosso: escrever, consultar e
// reescrever DE IMEDIATO com o mesmo tamanho da a mesma assinatura (mtime, ctime, size) em parte das
// iteracoes — medido em T-281: 165 de 2000 rodadas (outbox/tabelas/colisao_tick.txt). Sem a janela, o indice
// devolve o parecer velho exatamente nessas rodadas. Sem injecao de relogio e sem recuar o mtime: o
// teste depende da colisao real, por isso e um laco; com ~8 % de colisao, 300 rodadas deixam a chance de
// nenhuma colisao em ~1e-11. O teste NAO fica intermitente contra o codigo vivo: la a resposta tem de
// ser igual a da varredura direta em TODA rodada, colida o relogio ou nao.
test("reescrita imediata do mesmo tamanho nao devolve parecer velho (janela racy)", () => {
  const raiz = projeto();
  const alvo = path.join(raiz, "research");
  escrever(raiz, "research/revisoes/RC-T-777.md", parecer("RC-T-777", "T-777", { severidade: "maior" }));
  let velhos = 0;
  for (let i = 0; i < 300; i++) {
    const [antes, depois] = i % 2 ? ["menor", "maior"] : ["maior", "menor"]; // 5 letras cada: mesmo tamanho
    escrever(raiz, "research/revisoes/RC-T-777.md", parecer("RC-T-777", "T-777", { severidade: antes }));
    pareceresEm(alvo, "T-777", raiz); // aquece o indice com o conteudo "antes"
    escrever(raiz, "research/revisoes/RC-T-777.md", parecer("RC-T-777", "T-777", { severidade: depois }));
    const via = JSON.stringify(pareceresEm(alvo, "T-777", raiz));
    const ref = JSON.stringify(varrerPareceresDireto(alvo, raiz).filter((p) => alvoCobre(p.alvo, "T-777")));
    if (via !== ref) velhos += 1;
  }
  assert.equal(velhos, 0, `${velhos} de 300 reescritas imediatas devolveram parecer velho`);
});
