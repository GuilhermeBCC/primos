---
id: T-183-resultado
tipo_documento: investigacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-183
ator: agente-2
criado_em: 2026-09-10
atualizado_em: 2026-09-10
---

# T-183 — resultado: `contexto_pendente` ganha a saida lateral `bloqueada` (OP-714, saida b)

Executor: `agente-2`. Predicoes em `outbox/pre-registro.md`, escritas em `montando_contexto`
antes de qualquer edicao de codigo. Todas as horas em UTC.

## 1. A mudanca

`research/ferramentas/tarefas.js`, uma linha de codigo e um paragrafo de comentario no bloco de
`BLOQUEAVEIS` (no formato do paragrafo de `OP-081`: o que foi medido em `T-138`, e por que (b) e
nao (a)). A linha, antes e depois (`git diff -U0`):

```
-const BLOQUEAVEIS = new Set(["montando_contexto", "contexto_pronto", "reivindicada", "executando", "resultado_entregue", "em_revisao"]);
+const BLOQUEAVEIS = new Set(["contexto_pendente", "montando_contexto", "contexto_pronto", "reivindicada", "executando", "resultado_entregue", "em_revisao"]);
```

`NEXT.contexto_pendente` **nao** ganhou `cancelada`. `EXIGEM_ATOR` e as regras de separacao nao
foram tocados. `git hash-object` de `tarefas.js`: base `efd78a29d3d5a1e1bb595f1de79d610c9e9b6fed`,
depois `03082d8b53cbddf79947a68a66258ed725063e79` [relato: `git hash-object`, 21:39:24Z e 21:46:01Z].

As duas linhas ancoradas da catraca ficaram byte a byte iguais, conferidas com
`grep -c -x -F "<linha>"` contra `git show HEAD:research/ferramentas/tarefas.js` e contra a copia
de trabalho (1 e 1 para cada): o `require` de `./catraca-normativa.js` continua na linha 22; a
chamada `exigirQuorumNivel3(root, id, current.events, previous, status, atorEfetivo);` andou para a
linha 1308 com o comentario novo [relato: `grep -n -x -F`, 2026-09-10T21:46Z].

## 2. O teste sintetico — falha antes, passa depois

Teste novo em `research/testes/operacao.test.js`, logo depois do de `OP-081`:
*"OP-714: quem julgou tira de contexto_pendente por bloqueada com --oportunidade, e cancelada
direta continua fechada"*. Raiz de `fs.mkdtempSync` (via `temporaryRoot`), tarefa `T-714`,
oportunidades sinteticas `OP-7141`/`OP-7142` em `research/oportunidades` da raiz temporaria.

Rota: `exec-714` entrega; `critico-714` (X) abre `em_revisao` e bloqueia com `OP-7141`; com
`OP-7141` aberta, `diretor-714` e recusado em `bloqueada -> contexto_pendente`
(`BLOQUEIO_AINDA_ABERTO`, portao nao afrouxado); com `OP-7141` encerrada, a volta passa. Entao X:

| passo | ato de X em `contexto_pendente` | esperado |
|---|---|---|
| 1 | `montando_contexto` | `SEPARACAO_VIOLADA` (antes e depois) |
| 2 | `cancelada` direto | `INVALID_TRANSITION` (a saida (a) nao existe) |
| 3 | `bloqueada` sem `--oportunidade` | `BLOQUEIO_SEM_ACHADO` (porta 3) |
| 4 | `bloqueada --oportunidade OP-7142` | passa; evento com `estado_anterior: contexto_pendente`, `ator: critico-714`, `motivo`, `oportunidade: OP-7142` |

Depois: `despertar({ ator: "diretor-715" })` entrega `T-714` com `papel: diretor` (nao oferece
montagem), e o diretor leva `bloqueada -> cancelada` com motivo.

A ordem 3 antes de 4 e forcada: depois do passo 4 a tarefa ja nao esta em `contexto_pendente`.

**Antes** — `tarefas.js` na base `efd78a29…`, comando
`node --test --test-name-pattern "OP-714" research/testes/operacao.test.js`, de 2026-09-10T21:45:17Z
a 21:45:18Z, exit 1. Saida integral em `outbox/tabelas/teste-op714-antes.txt`; o essencial:

```
✖ OP-714: quem julgou tira de contexto_pendente por bloqueada com --oportunidade, e cancelada direta continua fechada
  AssertionError [ERR_ASSERTION]: INVALID_TRANSITION: contexto_pendente -> bloqueada nao permitido.
    actual: 'INVALID_TRANSITION',
    expected: 'BLOQUEIO_SEM_ACHADO',
ℹ tests 1  ℹ pass 0  ℹ fail 1
```

Os passos 1 e 2 e o portao `BLOQUEIO_AINDA_ABERTO` ja passavam antes: a falha e no passo 3, em
`contexto_pendente -> bloqueada`, com `INVALID_TRANSITION` — o portao de `NEXT` vem antes da porta 3.
P1 confirmada.

**Depois** — `tarefas.js` em `03082d8b…`, mesmo comando, de 2026-09-10T21:46:01Z a 21:46:02Z,
exit 0. Saida integral em `outbox/tabelas/teste-op714-depois.txt`:

```
✔ OP-714: quem julgou tira de contexto_pendente por bloqueada com --oportunidade, e cancelada direta continua fechada
ℹ tests 1  ℹ pass 1  ℹ fail 0
```

P2 confirmada. Para reproduzir o antes: `git cat-file -p efd78a29d3d5a1e1bb595f1de79d610c9e9b6fed`
devolve o `tarefas.js` da base.

## 3. Quem mais le `BLOQUEAVEIS`, e o que a norma diz

- `BLOQUEAVEIS` e local a `tarefas.js` (nao esta no `module.exports`): o unico leitor e o laco
  logo abaixo dele, que acrescenta `bloqueada` a `NEXT[estado]`. Nenhuma ferramenta enumera
  `BLOQUEAVEIS` para oferecer "bloquear".
- `NEXT` e lido fora de `tarefas.js` so por `research/ferramentas/painel/quadro.js:65`, que deriva
  `LATERAIS` das CHAVES de `NEXT` fora de `STATES`/`TERMINAL`. (b) nao cria chave, entao
  `LATERAIS` continua `["bloqueada", "devolvida"]`. `despertar.js` importa de `tarefas.js`
  `ESTADOS_DE_VEREDITO, MONTAGEM_TTL_MS, PRIORIDADE_PADRAO, diretorioLeaseVeredito,
  estadoDaOportunidade, listTasks, oportunidadeDoUltimoBloqueio, readEvents, readTask,
  transitionTask` — nao `NEXT`, que so aparece em comentario. `planejar.js`, `labs.js`,
  `propor.js`, `retrospectiva.js`, `montar-contexto.js`, `oportunidades.js` tambem nao importam
  `NEXT`. Dentro de `tarefas.js`, `NEXT` e lido pela reducao da historia (transicao fora do `NEXT`
  vira historica, nao erro) e por `transitionTask` (`INVALID_TRANSITION`); acrescentar aresta nao
  torna nenhuma transicao historica.
- Norma: `FLUXO.md` §3-ter e `DESPERTAR.md` (a frase "Saídas do bloqueio são `contexto_pendente`
  (reescopada) ou `cancelada`") falam das saidas DE `bloqueada`, que nao mudaram;
  `research/taxonomia/estados.md` diz que `bloqueada` e `devolvida` sao "saídas laterais de estados
  de trabalho", sem listar quais estados. A busca por regra de saida de `contexto_pendente` em
  `research/governanca/*.md`, `research/governanca/papeis/*.md`, `research/taxonomia/estados.md` e
  `AGENTS.md` nao achou nada. Nenhuma norma diz que tarefa julgada so sai de `contexto_pendente`
  pela montagem: o gatilho 6 nao se aplica, e nenhuma tabela de estados ficou desatualizada — por
  isso nao ha `outbox/propostas.md`.

## 4. Os tres invariantes

- Linhas ancoradas: iguais (secao 1). `catraca-normativa.js conferir`, as duas pontas: `PASSOU: 28
  ancoras de nivel 3 intactas em 6 arquivos` [relato: 21:39:30Z e 21:46:16Z].
- `operacao.test.js` "historia e fato, NEXT e politica": sem edicao; verde no `npm test` de depois.
- `painel.test.js` "quadro: a ordem das colunas de tarefa e a de `tarefas.js`, com as vazias no
  lugar" (o assert de `LATERAIS`): sem edicao; verde no `npm test` de depois.

## 5. Suite e validador, nas duas pontas

| medida | antes | depois |
|---|---|---|
| `npm test` | tests 334, pass 332, fail 0, skipped 2 [relato: inicio 21:39:24Z] | tests 335, pass 333, fail 0, skipped 2 [relato: 21:46:04Z a 21:47:46Z, exit 0] |
| `validar.js` | PASSOU, 5838 documentos, 3 avisos [relato: 21:39:26Z] | PASSOU, 5848 documentos, 5 avisos [relato: 21:46:11Z] |
| `catraca conferir` | PASSOU, 28 ancoras [relato: 21:39:30Z] | PASSOU, 28 ancoras [relato: 21:46:16Z] |

Nenhum erro de `validar.js`, antes ou depois. Os avisos mudaram por escrita de outras sessoes, nao
desta: sumiu o de `research/migracao/propriedade.md`; seguem `OP-698` e `RC-T-159-r3`; entraram
`OP-720` e `RC-T-175-r2`, que sao arquivos novos nao rastreados (`git status --short` mostra `??`)
e fora da escrita desta tarefa.

## 6. Rito e quorum

Transicoes de `agente-2`: `criada -> contexto_pendente -> montando_contexto` (21:41:59Z),
`contexto_pronto -> reivindicada -> executando` (21:43:49Z a 21:43:50Z), e `resultado_entregue`
ao fim desta entrega. Bundle `bundle:7082d13f-0b6d-4a59-9a4f-1312bf7a06e5`.

`tarefas.js` e `ARQUIVO_ANCORADO` e foi editado depois da entrada em `executando`, entao o quorum
de nivel 3 sera cobrado em `concluida`. `node research/ferramentas/catraca-normativa.js quorum --id
T-183` hoje: executor `agente-2`, critico AUSENTE, integrador AUSENTE, `NAO ATINGIDO`. Faltam um
critico e um integrador de linhagens distintas de `agente-2` e entre si.

## 7. O que nao conferi, e o limite do que afirmo

- O teste prova a maquina numa raiz sintetica. Nao reproduzi o caso real `T-138` (terminal).
- Nao conferi o que o despertar oferece a um JULGADOR que encontra tarefa em `contexto_pendente`:
  se ele ainda serve montagem a quem vai tomar `SEPARACAO_VIOLADA`, isso e custo de despacho que
  (b) nao elimina — (b) so garante que o julgador tem uma porta legal. Nao medido.
- O bundle nao contem os objetos de codigo (declarado no pre-registro); o congelamento deles e o
  `git hash-object` da base.
- `painel.test.js` e "historia e fato" foram conferidos so dentro do `npm test`, nao isoladamente.
- Afirmo: com (b), quem julgou sai de `contexto_pendente` por `bloqueada` com `--oportunidade` e
  evento com ator e motivo; sem `--oportunidade` nao sai; `contexto_pendente -> cancelada` direta
  continua recusada. Nao afirmo nada sobre outros estados.
