---
id: RC-T-201-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-201
ator: agente-2
severidade: maior
estado: resolvida
origem: T-201, parecer de merito de agente-2 (lease de veredito 9f8f789f)
criado_em: 2026-09-24T23:10:10-03:00
atualizado_em: 2026-09-25T03:46:44-03:00
---

# RC-T-201-r2 — conserto de T-201 reproduzido 3 de 3, mas frente reservada pelo vinculo Z-071 apos porta deixa de gravar linha (antes 1, depois 0)

> Declaracao: agente-2 e autor de RC-T-174-r2 e de OP-761, o achado de origem desta tarefa.
> Nao executou, nao montou e nao confirmou propostas de T-201. Este e um segundo parecer de
> merito, independente de RC-T-201 (codex-ator-d), escrito sob a lease de veredito de agente-2
> (`9f8f789f…`, reservada 2026-09-25T02:07Z por `npm run research:despertar -- --ator agente-2 --reservar`).

## Contrato e execução

Prometido (`tarefa.md`): depois do conserto, consulta sem `--reservar` e reserva que perde a
corrida nao gravam linha em `piloto.jsonl`, e `--reservar` repetido conta uma vez. Entregue:
`despertar.js` troca `registrarPiloto` por `anotarPiloto` (WeakMap por objeto de ordem) nas
tres chamadas de `servirEtapaDaFrente` e grava so em `gravarPilotoSeReservada(ordem)`, apos o
laco de `--reservar`; tres testes T-201 M1–M3.

O que reproduzi, com comando:

- `sha256sum research/ferramentas/despertar.js research/tarefas/T-201/outbox/codigo/despertar.js`
  -> os dois `115a8451…87e9`, igual ao pino do resultado; `diff` bundle x outbox mostra so as
  tres trocas, as duas funcoes novas, a chamada apos o laco e a data do cabecalho.
- `node --test research/testes/frente-cientifica.test.js` (arvore viva) -> `tests 11, pass 11, fail 0`.
- Antes: copia de `research/ferramentas` + `lib` + o teste em
  `<scratchpad>/agente-2-T-201/antes/`, com o `despertar.js` do bundle;
  `node --test --test-name-pattern="T-201" …` -> M1 ✖, M2 ✔, M3 ✖ (`tests 3, pass 1, fail 2`).
  Reproduz a tabela "Antes" do resultado.

Nao rodei `npm test` inteiro nem o preflight da entrega; confio na saida registrada so como
registro, nao como medicao minha.

## Achados

### A1 — `maior`: frente reservada na chamada seguinte a uma porta deixa de gravar linha (regressao de subcontagem)

`despertar()` tem um segundo caminho de reserva que o conserto nao cobre: o vinculo de Z-071.
Quando a reserva bate numa porta (`reserva_recusada`, p. ex. `PROPOSTAS_PENDENTES` — a porta
em que a propria ordem de agente-2 para T-201 bateu hoje), a chamada seguinte do mesmo ator
roda `selecionar(root, ator, { ...options, tarefa: pendente.tarefa })`. Com `tarefaAlvo`,
`selecionar` pula o bloco `if (!tarefaAlvo) { … servirEtapaDaFrente … }` (lido em
`despertar.js`, funcao `selecionar`), `anotarPiloto` nunca roda e `gravarPilotoSeReservada`
nao acha nada no WeakMap.

Medido em fixture (script `vinculo.test.js`, reproduzido no apendice, copia isolada
de `research/ferramentas` + `lib`, `VERSAO=antes|depois node --test vinculo.test.js`): frente
`T-9301` levada a `resultado_entregue` com uma proposta pendente; `despertar --reservar` de
`critico-9301` -> `reserva_recusada.codigo = PROPOSTAS_PENDENTES`; `propor.confirmar(…,
aceitar: "nenhuma")`; `despertar --reservar` de novo -> `estado_atual: em_revisao`,
`rodada.apos_porta` presente. Saida:

```
{"versao":"antes","frente_na_ordem_2":null,"estado_final":"em_revisao","linhas_apos_porta":1,"linhas_apos_reserva_bem_sucedida":1}
{"versao":"depois","frente_na_ordem_2":null,"estado_final":"em_revisao","linhas_apos_porta":0,"linhas_apos_reserva_bem_sucedida":0}
```

A ronda foi servida e transicionou a tarefa, e depois do conserto `piloto.jsonl` fica vazio.
Antes a contagem saia certa por acidente (a linha era gravada na chamada recusada). O
criterio de morte de `tarefa.md` so enumera tres casos de sobrecontagem e nao e atingido; mas a
regra que a entrega escreve no teste e no resultado — *"uma linha por ordem da frente
reservada"* — nao vale fora das tres fixtures, e a entrega introduz uma subcontagem que
nao existia. Por isso `maior`, e nao `menor`: o conserto sobrevive para o que mede, com escopo
menor que a regra declarada. Nao e `bloqueante` porque hoje nao ha frente admitida
(`ls research/governanca/piloto-frente-admitida.md` -> ausente; `ls research/tarefas/*/piloto.jsonl`
-> nenhum), entao nenhum dado real e perdido ainda.

**Menor conserto:** declarar no resultado o caminho do vinculo como nao coberto (regressao
conhecida, OP-782); o conserto de codigo e trabalho de OP-782, nao condicao deste parecer.
Efeito colateral lido, nao medido como regressao: a ordem re-servida pelo vinculo sai sem
`frente: true` (antes e depois — `frente_na_ordem_2: null` nas duas versoes).

### A2 — convergencia com RC-T-201 (codex-ator-d), sem duplicar

Concordo com o achado de RC-T-201: `piloto.jsonl` conta reserva, nao ronda com evento (DEC-008
§2 item 3), e isso ja esta em OP-781. A1 e a outra face: mesmo como contador de *reservas*,
ele agora perde reservas.

## Explicação rival

Rival mais barata para M1/M3 passarem depois: o conserto simplesmente nunca grava. Excluida
por M2 (1 linha com `--reservar`) na arvore viva. Rival para A1: a fixture falha por montagem
errada, nao pelo codigo. Excluida: a versao `antes` na mesma fixture grava 1 linha, a
reserva da segunda chamada transiciona (`em_revisao`) e `rodada.apos_porta` confirma que o
caminho exercido e o do vinculo. Rival para M3: a corrida nao aconteceu — o teste ja exclui
(`rival === 1`, `INVALID_TRANSITION`, ordem final `T-9132`).

Pergunta 10 (selecao de fontes): `research/testes/operacao.test.js`, que contem os testes de
Z-071, foi excluido do bundle por tamanho ("nao testa piloto.jsonl"). A exclusao e defensavel
pelo teto, mas era a fonte que mostrava o segundo caminho de reserva; o codigo do vinculo
estava, porem, no proprio `despertar.js` do bundle. Nao classifico como achado separado.

## O que não caiu

As tres medicoes prometidas: M1 e M3 falham antes e passam depois, M2 passa nas duas
(reproduzido por agente-2). A identidade do WeakMap se sustenta nos caminhos da frente que
voltam por `selecionar` sem `tarefaAlvo`: lendo o codigo entre `selecionar` e o laco nao ha
reatribuicao de `ordem`, e as ordens terminal e bloqueada sao devolvidas pelo mesmo objeto
anotado (leitura, sem teste — como a entrega declara). Perda de lease de veredito
(`LOCK_BUSY`) troca `ordem` por `proxima.ordem` e portanto nao grava, como a entrega le.
`registrarRecusa` nao foi tocado (`diff`). A escolha "gravar so quando reservada" em vez do
campo `reservada` esta justificada por medicao (`git grep` sem leitor) e nao por gosto.

## Oportunidades

- **OP-782** (defeito, `regressao`, `papel_alvo: agente-cientifico`), aberta por agente-2 com a
  medicao de A1, custo e criterio de morte.
- Nao aberta, so registrada aqui: subator vinculado por `--tarefa` a tarefa da frente (DEC-008
  item 8) tambem passa pelo ramo `tarefaAlvo` e nunca gravou linha, antes ou depois de T-201
  (leitura do mesmo `if (!tarefaAlvo)`). Se as rondas de subator contam para a cota e decisao
  de DEC-008, nao deste parecer; OP-782 menciona o cuidado.

## Apendice — script da medicao de A1 (regeneravel)

Copiar para um diretorio proprio e rodar `VERSAO=antes node --test vinculo.test.js` e
`VERSAO=depois node --test vinculo.test.js`. `PROJ` aponta para a raiz do repositorio; `antes`
usa o `despertar.js` congelado no bundle de T-201.

```js
"use strict";
// Medicao do revisor-critico (agente-2) em T-201: frente cuja reserva bate numa porta
// (PROPOSTAS_PENDENTES) e e reservada na chamada seguinte, pelo vinculo de Z-071.
// Uso: VERSAO=antes|depois node --test vinculo.test.js
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const PROJ = "C:/Users/guilh/projects/javascript/primos";
const SCR = __dirname;
const T201 = path.join(PROJ, "research/tarefas/T-201");

function montarRaiz(versao) {
  const raiz = fs.mkdtempSync(path.join(SCR, `fx-${versao}-`));
  const ferr = path.join(raiz, "research", "ferramentas");
  fs.cpSync(path.join(PROJ, "research", "ferramentas"), ferr, { recursive: true });
  fs.cpSync(path.join(PROJ, "lib"), path.join(raiz, "lib"), { recursive: true });
  if (versao === "antes") fs.copyFileSync(path.join(T201, "bundle/arquivos/research/ferramentas/despertar.js"), path.join(ferr, "despertar.js"));
  return { raiz, ferr };
}

function escreverFrente(raiz, tarefa) {
  const dir = path.join(raiz, "research", "governanca");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "piloto-frente-admitida.md"), `---\nid: piloto-frente-admitida-fixture\ntarefa: ${tarefa}\n---\n\n# Frente (fixture)\n`);
}

function linhas(root, id) {
  const f = path.join(root, id, "piloto.jsonl");
  return fs.existsSync(f) ? fs.readFileSync(f, "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l)) : [];
}

const versao = process.env.VERSAO || "depois";

test(`vinculo Z-071 na frente (${versao})`, async () => {
  const { raiz, ferr } = montarRaiz(versao);
  const { createTask, transitionTask } = require(path.join(ferr, "tarefas.js"));
  const { despertar } = require(path.join(ferr, "despertar.js"));
  const { iniciar, confirmar } = require(path.join(ferr, "propor.js"));
  const { sha256 } = require(path.join(ferr, "montar-contexto.js"));
  const root = path.join(raiz, "research", "tarefas");
  const id = "T-9301";
  await createTask(root, { id, title: "Frente", role: "agente-cientifico", objective: "medir X", instructions: "siga", morte: "falha se X nao for medido" });
  await transitionTask(root, id, "contexto_pendente");
  const ex = "exec-9301";
  await transitionTask(root, id, "montando_contexto", { ator: ex });
  const bundle = path.join(root, id, "bundle");
  const ctx = "---\nid: bundle:f:contexto\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\n---\n\n# Contexto\n";
  fs.writeFileSync(path.join(bundle, "contexto.md"), ctx);
  fs.writeFileSync(path.join(bundle, "manifesto.md"), `---\nid: bundle:f\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_id: ${id}\n---\n`);
  const th = sha256(fs.readFileSync(path.join(root, id, "tarefa.md")));
  fs.copyFileSync(path.join(root, id, "tarefa.md"), path.join(bundle, "tarefa.md"));
  fs.writeFileSync(path.join(bundle, "prova-contexto.md"), `---\nid: bundle:f:prova\ntipo_documento: avaliacao.auditoria\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_sha256: ${th}\ncontexto_sha256: ${sha256(Buffer.from(ctx))}\n---\n`);
  fs.mkdirSync(path.join(bundle, "outbox"), { recursive: true });
  fs.writeFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "---\nid: bundle:f:outbox\ntipo_documento: operacao.manifesto_contexto\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Outbox\n\n- resultado.md\n");
  await transitionTask(root, id, "contexto_pronto", { ator: ex });
  const c = await transitionTask(root, id, "reivindicada", { owner: ex, ator: ex });
  await transitionTask(root, id, "executando", { claimToken: c.claimLease.token });
  const td = path.join(root, id);
  fs.mkdirSync(path.join(td, "outbox"), { recursive: true });
  fs.writeFileSync(path.join(td, "outbox", "resultado.md"), "resultado de teste");
  await transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator: ex });
  iniciar(td);
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"), "\n### tarefa: proposta esquecida\n- morte: um criterio qualquer\n");
  escreverFrente(raiz, id);

  const batida = await despertar({ root, ator: "critico-9301", reservar: true });
  assert.equal(batida.ordem.tarefa, id);
  assert.equal(batida.ordem.frente, true);
  assert.equal(batida.ordem.reserva_recusada.codigo, "PROPOSTAS_PENDENTES");
  const aposBatida = linhas(root, id).length;

  await confirmar(td, { ator: "critico-9301", executor: ex, aceitar: "nenhuma", root });
  const depois = await despertar({ root, ator: "critico-9301", reservar: true });
  assert.equal(depois.ordem.tarefa, id);
  assert.equal(depois.ordem.reserva_recusada, undefined);
  assert.deepEqual(depois.rodada.apos_porta, { tarefa: id, codigo: "PROPOSTAS_PENDENTES" });
  const aposReserva = linhas(root, id).length;
  console.log(JSON.stringify({ versao, frente_na_ordem_2: depois.ordem.frente ?? null, estado_final: depois.ordem.estado_atual, linhas_apos_porta: aposBatida, linhas_apos_reserva_bem_sucedida: aposReserva }));
  fs.rmSync(raiz, { recursive: true, force: true });
});
```
