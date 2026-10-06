// research-meta
// id: research.testes.despertar-freio-t189
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-06
// atualizado_em: 2026-10-06
"use strict";

// T-189 (OP-581, achados 1 a 4; Z-047 item 8). Destino proposto: `research/testes/`, com uma
// linha no array ARQUIVOS de `test/run.js`. Cada teste nomeia a predicao pre-registrada em
// `research/tarefas/T-189/outbox/tabelas/preregistro.txt` (P1..P6).
//
// Todos os testes isolam `research/ferramentas` numa raiz temporaria (o truque de
// `frente-cientifica.test.js` E3.6): `labs.js` e `oportunidadesDaOrdem` resolvem a raiz por
// PROJECT_ROOT, sem parametro, e sem a copia o degrau 15 leria os labs vivos do repositorio.

const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const FERRAMENTAS = path.resolve(__dirname, "..", "ferramentas");
const ATORES_ANTES_DE_ESCALAR = 2; // espelho de despertar.js; conferido abaixo contra o comportamento

function ambiente(t) {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-t189-"));
  t.after(() => { assert.ok(path.resolve(raiz).startsWith(path.resolve(os.tmpdir()))); fs.rmSync(raiz, { recursive: true, force: true }); });
  const ferramentas = path.join(raiz, "research", "ferramentas");
  fs.cpSync(FERRAMENTAS, ferramentas, { recursive: true });
  const T = require(path.join(ferramentas, "tarefas.js"));
  const D = require(path.join(ferramentas, "despertar.js"));
  const L = require(path.join(ferramentas, "labs.js"));
  return { raiz, root: path.join(raiz, "research", "tarefas"), T, D, L };
}

function escreverOP(raiz, id, estado) {
  const dir = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, `${id}-fixture.md`), `---\nid: ${id}\ntipo_documento: investigacao.oportunidade\nestado: ${estado}\n---\n`);
}

// Mesmo formato de `escreverParecer` em frente-cientifica.test.js, mais `ator` (o autor), que
// `pareceresQueTravam` le para `parecer_autor` e para a excecao do autor.
function escreverParecer(raiz, alvo, { ator, estado = "aberta", sufixo = "a" } = {}) {
  const dir = path.join(raiz, "research", "revisoes");
  fs.mkdirSync(dir, { recursive: true });
  const id = `RC-${alvo}-${sufixo}`;
  const arquivo = path.join(dir, `${id}.md`);
  fs.writeFileSync(arquivo, `---\nid: ${id}\ntipo_documento: avaliacao.revisao_critica\nestado_documental: ativo\nautoria: Guilherme Farias Lima\nalvo_entidade: ${alvo}\nseveridade: bloqueante\nestado: ${estado}\n${ator ? `ator: ${ator}\n` : ""}atualizado_em: ${new Date().toISOString()}\n---\n\n## Achados\nFixture de teste.\n`);
  return { id, arquivo };
}

async function bloqueada(ctx, id, { bloqueador, op }) {
  await ctx.T.createTask(ctx.root, { id, title: `fixture ${id}`, role: "agente-cientifico", objective: "medir X", instructions: "siga o bundle", morte: "falha se X nao for medido" });
  await ctx.T.transitionTask(ctx.root, id, "contexto_pendente");
  await ctx.T.transitionTask(ctx.root, id, "montando_contexto", { ator: bloqueador });
  await ctx.T.transitionTask(ctx.root, id, "bloqueada", { ator: bloqueador, reason: "causa medida (fixture)", oportunidade: op });
}

// Leva ate `contexto_pronto` (para gravar `ator_montagem`) e bloqueia dali. O digest e o de
// `montar-contexto.js` (sha256 dos bytes), recalculado com node:crypto para nao depender dele.
async function bloqueadaAposMontar(ctx, id, { executor, bloqueador, op }) {
  const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
  await ctx.T.createTask(ctx.root, { id, title: `fixture ${id}`, role: "agente-cientifico", objective: "medir X", instructions: "siga o bundle", morte: "falha se X nao for medido" });
  await ctx.T.transitionTask(ctx.root, id, "contexto_pendente");
  await ctx.T.transitionTask(ctx.root, id, "montando_contexto", { ator: executor });
  const bundle = path.join(ctx.root, id, "bundle");
  const contexto = "---\nid: bundle:t189:contexto\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\n---\n\n# Contexto\n";
  fs.writeFileSync(path.join(bundle, "contexto.md"), contexto);
  fs.writeFileSync(path.join(bundle, "manifesto.md"), `---\nid: bundle:t189\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_id: ${id}\n---\n`);
  fs.copyFileSync(path.join(ctx.root, id, "tarefa.md"), path.join(bundle, "tarefa.md"));
  fs.writeFileSync(path.join(bundle, "prova-contexto.md"), `---\nid: bundle:t189:prova\ntipo_documento: avaliacao.auditoria\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_sha256: ${sha(fs.readFileSync(path.join(ctx.root, id, "tarefa.md")))}\ncontexto_sha256: ${sha(Buffer.from(contexto))}\n---\n`);
  fs.mkdirSync(path.join(bundle, "outbox"), { recursive: true });
  fs.writeFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "---\nid: bundle:t189:outbox\ntipo_documento: operacao.manifesto_contexto\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Outbox\n\n- resultado.md\n");
  await ctx.T.transitionTask(ctx.root, id, "contexto_pronto", { ator: executor });
  await ctx.T.transitionTask(ctx.root, id, "bloqueada", { ator: bloqueador, reason: "causa medida (fixture)", oportunidade: op });
}

// Um despertar reservado por ator NOVO: atores distintos nao esbarram na guarda "uma rodada,
// uma ordem" (Z-063), e e exatamente o regime do freio (atores distintos sem progresso).
const acordar = (ctx, ator) => ctx.D.despertar({ root: ctx.root, ator, reservar: true });
const servidaComo = (r, id) => (r.ordem && r.ordem.tarefa === id ? r.ordem.papel : null);

// P1 — a simulacao do criterio de morte de T-147, sobre fila SINTETICA (a fila real esta fora
// do bundle de T-189). Devolve a sequencia de ordens ate a primeira do degrau 15.
async function simularFila(ctx, { rodadas = 40 } = {}) {
  const seq = [];
  for (let i = 1; i <= rodadas; i += 1) {
    const r = await acordar(ctx, `sim-${String(i).padStart(2, "0")}`);
    const o = r.ordem;
    if (!o) { seq.push({ rodada: i, chave: null }); break; }
    const degrau = o.lab && !o.tarefa ? "15" : o.parecer_id ? "7" : o.estado_atual === "bloqueada" ? (o.bloqueio_caiu ? "8" : "13") : "outro";
    seq.push({ rodada: i, tarefa: o.tarefa, lab: o.lab, papel: o.papel, degrau, chave: `${o.tarefa || o.lab}#${degrau}` });
    if (degrau === "15") break;
  }
  return seq;
}

function maiorSequencia(seq, chave) {
  let maior = 0, atual = 0, anterior;
  for (const s of seq) {
    const k = chave(s);
    atual = k !== null && k === anterior ? atual + 1 : 1;
    anterior = k;
    if (k !== null) maior = Math.max(maior, atual);
  }
  return maior;
}

test("T-189 P1: a escada alcanca o degrau 15 (lab sem tarefa viva) em vez de repetir a mesma pasta no degrau 13", async (t) => {
  const ctx = ambiente(t);
  const lab = ctx.L.criar({ nome: "lab orfao T-189", objeto: "Medir se o degrau 15 e alcancado.", encerramento: "Encerrar quando a simulacao terminar.", ator: "diretor-fixture" });
  // A de parecer primeiro (menor atualizado_em): pior caso — a mesma pasta nos degraus 7 e 13.
  escreverOP(ctx.raiz, "OP-9101", "aberta");
  await bloqueada(ctx, "T-9101", { bloqueador: "bloq-1", op: "OP-9101" });
  escreverParecer(ctx.raiz, "T-9101", { ator: "autor-1" });
  for (const n of [2, 3, 4]) {
    escreverOP(ctx.raiz, `OP-910${n}`, "aberta");
    await bloqueada(ctx, `T-910${n}`, { bloqueador: `bloq-${n}`, op: `OP-910${n}` });
  }
  const seq = await simularFila(ctx);
  t.diagnostic(`sequencia P1: ${seq.map((s) => s.chave).join(" ")}`);
  const ultima = seq[seq.length - 1];
  assert.equal(ultima.degrau, "15", `degrau 15 nao alcancado em ${seq.length} rodadas: ${seq.map((s) => s.chave).join(" ")}`);
  assert.equal(ultima.lab, lab.id);
  assert.ok(maiorSequencia(seq, (s) => s.chave) <= ATORES_ANTES_DE_ESCALAR, "mesma pasta no mesmo degrau mais de ATORES_ANTES_DE_ESCALAR vezes seguidas");
  // Declarado, nao escondido: com contadores independentes a MESMA pasta pode ocupar os degraus
  // 7 e 13 em sequencia, ate 2 x ATORES_ANTES_DE_ESCALAR vezes seguidas, e nunca mais que isso.
  assert.ok(maiorSequencia(seq, (s) => s.tarefa || s.lab) <= 2 * ATORES_ANTES_DE_ESCALAR);
});

test("T-189 P2a: o parecer servido ATORES_ANTES_DE_ESCALAR vezes nao consome o orcamento do degrau 13", async (t) => {
  const ctx = ambiente(t);
  escreverOP(ctx.raiz, "OP-9201", "aberta");
  await bloqueada(ctx, "T-9201", { bloqueador: "bloq-9201", op: "OP-9201" });
  escreverParecer(ctx.raiz, "T-9201", { ator: "autor-9201" });
  assert.equal(servidaComo(await acordar(ctx, "c1"), "T-9201"), "revisor-critico");
  assert.equal(servidaComo(await acordar(ctx, "c2"), "T-9201"), "revisor-critico");
  const c3 = await acordar(ctx, "c3");
  assert.equal(servidaComo(c3, "T-9201"), "diretor", "freio do parecer disparou e o degrau 13 serve a tarefa");
  assert.deepEqual([...c3.ordem.atores_que_esgotaram_a_faixa_do_parecer].sort(), ["c1", "c2"]);
  assert.equal(servidaComo(await acordar(ctx, "d4"), "T-9201"), "diretor", "o degrau 13 tem o proprio orcamento: segunda vez");
  const d5 = await acordar(ctx, "d5");
  assert.equal(servidaComo(d5, "T-9201"), null, "freio do degrau 13 depois de ATORES_ANTES_DE_ESCALAR diretores");
  assert.ok(d5.recusadas.some((x) => x.id === "T-9201" && /degrau de bloqueio com causa viva/.test(x.motivo)), "a recusa do degrau 13 e nomeada, nao silenciosa");
});

test("T-189 P2b: o degrau 13 servido ATORES_ANTES_DE_ESCALAR vezes nao consome o orcamento do parecer", async (t) => {
  const ctx = ambiente(t);
  escreverOP(ctx.raiz, "OP-9211", "aberta");
  await bloqueada(ctx, "T-9211", { bloqueador: "bloq-9211", op: "OP-9211" });
  assert.equal(servidaComo(await acordar(ctx, "d1"), "T-9211"), "diretor");
  assert.equal(servidaComo(await acordar(ctx, "d2"), "T-9211"), "diretor");
  escreverParecer(ctx.raiz, "T-9211", { ator: "autor-9211" });
  const c3 = await acordar(ctx, "c3");
  assert.equal(servidaComo(c3, "T-9211"), "revisor-critico", "o parecer novo chega ao critico mesmo com o degrau 13 esgotado");
  assert.equal(c3.ordem.parecer_id, "RC-T-9211-a");
});

test("T-189 P3: parecer servido e depois fechado nao deixa orfa a tarefa de causa caida (faixa 8 a serve)", async (t) => {
  const ctx = ambiente(t);
  escreverOP(ctx.raiz, "OP-9301", "encerrada");
  await bloqueada(ctx, "T-9301", { bloqueador: "bloq-9301", op: "OP-9301" });
  const { arquivo } = escreverParecer(ctx.raiz, "T-9301", { ator: "autor-9301" });
  assert.equal(servidaComo(await acordar(ctx, "c1"), "T-9301"), "revisor-critico");
  assert.equal(servidaComo(await acordar(ctx, "c2"), "T-9301"), "revisor-critico");
  fs.writeFileSync(arquivo, fs.readFileSync(arquivo, "utf8").replace(/^estado: aberta$/m, "estado: resolvida"));
  const d3 = await acordar(ctx, "d3");
  assert.equal(servidaComo(d3, "T-9301"), "diretor", `orfa: ${JSON.stringify(d3.recusadas)}`);
  assert.equal(d3.ordem.bloqueio_caiu, true);
});

test("T-189 P4: o porque do degrau 7 so promete a cadeia quando fechar o parecer derruba a ultima parede", async (t) => {
  const ctx = ambiente(t);
  escreverOP(ctx.raiz, "OP-9401", "aberta");
  await bloqueada(ctx, "T-9401", { bloqueador: "bloq-9401", op: "OP-9401" });
  escreverParecer(ctx.raiz, "T-9401", { ator: "autor-9401" });
  const viva = await acordar(ctx, "c1");
  assert.equal(viva.ordem.parecer_id, "RC-T-9401-a");
  assert.doesNotMatch(viva.ordem.porque, /fechado o parecer, a causa cai/, "OP-9401 aberta: fechar o parecer nao reabre");
  assert.match(viva.ordem.porque, /OP-9401/);
  assert.equal(viva.ordem.fechar_reabre, false);

  escreverOP(ctx.raiz, "OP-9402", "encerrada");
  await bloqueada(ctx, "T-9402", { bloqueador: "bloq-9402", op: "OP-9402" });
  escreverParecer(ctx.raiz, "T-9402", { ator: "autor-9402" });
  const ctx2 = { ...ctx };
  // T-9401 ja esta no degrau 7 com c1; c2 a levaria de novo (mais antiga). Fechamos o parecer
  // dela para isolar T-9402 nesta segunda leitura.
  const rc = path.join(ctx.raiz, "research", "revisoes", "RC-T-9401-a.md");
  fs.writeFileSync(rc, fs.readFileSync(rc, "utf8").replace(/^estado: aberta$/m, "estado: resolvida"));
  const caida = await acordar(ctx2, "c2");
  assert.equal(caida.ordem.parecer_id, "RC-T-9402-a");
  assert.match(caida.ordem.porque, /fechado o parecer, a causa cai/);
  assert.equal(caida.ordem.fechar_reabre, true);
});

test("T-189 P5: pareceresQueTravam herda os filtros de OP-378 e do ator que produziu o bloqueio (salvo o autor)", async (t) => {
  const ctx = ambiente(t);
  // OP-378 em 'aceita' de proposito: 'aberta' liga o congelamento global (congelamentoPesquisaAtivo)
  // e o teste deixaria de medir o filtro por tarefa.
  escreverOP(ctx.raiz, "OP-378", "aceita");
  await bloqueada(ctx, "T-9501", { bloqueador: "bloq-9501", op: "OP-378" });
  escreverParecer(ctx.raiz, "T-9501", { ator: "autor-9501" });
  const critico = await acordar(ctx, "c-9501");
  assert.notEqual(critico.ordem?.parecer_id, "RC-T-9501-a", "tarefa congelada por OP-378 nao e servida no degrau 7");
  assert.ok(critico.recusadas.some((x) => x.id === "T-9501" && /OP-378/.test(x.motivo)));

  escreverOP(ctx.raiz, "OP-9502", "aberta");
  await bloqueada(ctx, "T-9502", { bloqueador: "bloq-9502", op: "OP-9502" });
  escreverParecer(ctx.raiz, "T-9502", { ator: "autor-9502" });
  const bloqueador = await acordar(ctx, "bloq-9502");
  assert.notEqual(bloqueador.ordem?.parecer_id, "RC-T-9502-a", "quem produziu o bloqueio nao fecha parecer alheio sobre ele");
  assert.ok(bloqueador.recusadas.some((x) => x.id === "RC-T-9502-a" && /produziu o bloqueio vigente/.test(x.motivo)));

  // RC-T-9502-a fecha antes: T-9502 e mais antiga e seria servida a qualquer terceiro primeiro.
  const rc = path.join(ctx.raiz, "research", "revisoes", "RC-T-9502-a.md");
  fs.writeFileSync(rc, fs.readFileSync(rc, "utf8").replace(/^estado: aberta$/m, "estado: resolvida"));
  escreverOP(ctx.raiz, "OP-9503", "aberta");
  await bloqueada(ctx, "T-9503", { bloqueador: "bloq-9503", op: "OP-9503" });
  escreverParecer(ctx.raiz, "T-9503", { ator: "bloq-9503" });
  const autor = await acordar(ctx, "bloq-9503");
  assert.equal(autor.ordem?.parecer_id, "RC-T-9503-a", "o autor do parecer pode fecha-lo mesmo tendo bloqueado (FLUXO.md, degrau 7)");
});

test("T-189 P6: separacao do degrau 7 (criterio (a) de OP-566) — executor barrado, autor servido", async (t) => {
  const ctx = ambiente(t);
  escreverOP(ctx.raiz, "OP-9601", "aberta");
  // Bloqueador DISTINTO do executor: se fossem o mesmo, o filtro do bloqueador (P5) tambem o
  // barraria e o teste nao mediria a separacao do executor sozinha (medido com mutante).
  await bloqueadaAposMontar(ctx, "T-9601", { executor: "exec-9601", bloqueador: "bloq-9601", op: "OP-9601" });
  escreverParecer(ctx.raiz, "T-9601", { ator: "autor-9601" });
  const executor = await acordar(ctx, "exec-9601");
  assert.notEqual(executor.ordem?.parecer_id, "RC-T-9601-a", "quem executou nao fecha parecer contra a propria entrega");
  assert.ok(executor.recusadas.some((x) => x.id === "RC-T-9601-a" && /executou T-9601/.test(x.motivo)));
  const autor = await acordar(ctx, "autor-9601");
  assert.equal(autor.ordem?.parecer_id, "RC-T-9601-a");
  assert.equal(autor.ordem.parecer_autor, "autor-9601");
});

module.exports = { simularFila, maiorSequencia, escreverParecer, escreverOP };

if (require.main === module) {
  // `node --test` e `node <arquivo>` executam os testes acima ao carregar o modulo; nada mais a fazer.
}
