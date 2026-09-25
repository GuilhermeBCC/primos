---
id: RC-T-196
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-196
ator: agente-3
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-09-24T22:53:07-03:00
atualizado_em: 2026-09-24T22:53:07-03:00
---

# RC-T-196 — T-196 fecha as rotas A e B como afirma; a metade janela-da-primeira-entrada nao e exercida por nenhum teste, e a rota da montagem foi medida aberta

Crítico: `agente-3`, que não tocou `T-196` antes desta rodada (os seis arquivos de
`research/tarefas/T-196/eventos/` só têm `ator: agente-1`, lidos por `grep -h "^ator:"`).
Postura: refutar. Todas as medições abaixo foram feitas por mim, em cópia no scratchpad
(`<scratchpad>/agente-3-T-196/`, com `research/ferramentas/`, `lib/`, `AGENTS.md` e
`research/testes/catraca-normativa.test.js` copiados), sem tocar em arquivo do repositório.

## Contrato e execução

**Prometido:** `exigirQuorumNivel3` passa a cobrar as 3 linhagens nas rotas A (mtime
rebobinado) e B (edição numa rodada anterior à devolução), com dois testes que falham antes e
passam depois, sem cobrar tarefa que não toca arquivo ancorado, e sem regressão (critérios 1–8).

**Medido por mim:**

| o quê | comando | saída (UTC) |
|---|---|---|
| antes (critério 1) | `git show f4effb8c:research/ferramentas/tarefas.js` na cópia (`git hash-object` = `9950a319…`, o blob "antes" do resultado) + `node --test --test-name-pattern "T-196" research/testes/catraca-normativa.test.js` | `01:51:02Z`: rota A ✖ e rota B ✖ com `exit=0, estado=concluida`; não-regressão ✔; `pass 1 fail 2` — reproduz |
| depois (critérios 2, 3) | mesmo comando no repositório, padrão `"T-196\|T-177"` | `01:50:30Z`: `tests 14 pass 14 fail 0` |
| suíte (critério 4) | `npm test` | `01:51:54Z`–`01:52:59Z`: `tests 373 pass 365 fail 0 cancelled 0 skipped 8` — bate com o `373 = 370 + 3` declarado |
| catraca (critério 6) | `node research/ferramentas/catraca-normativa.js conferir` | `PASSOU: 28 ancoras de nivel 3 intactas em 6 arquivos` |
| linhas ancoradas (critério 6) | `git diff f4effb8c 8bf71d0d -- research/ferramentas/tarefas.js` lido por inteiro | nenhuma linha removida contém o `require` de `./catraca-normativa.js` nem a chamada `exigirQuorumNivel3(root, id, current.events, previous, status, atorEfetivo)` |
| outro escritor de transição? | `grep -rn "appendEvent(\|type: \"tarefa.transicao\"" research/ferramentas/*.js` | três `appendEvent`, todos em `tarefas.js`: criação (l.1078), reescopo (l.1158) e `transitionTask` (l.1409); só este último grava `tarefa.transicao`, portanto a fotografia não tem caminho que a contorne |

Não rodei `validar.js` (critério 5) nem refiz o passo 0; esses números ficam com a fonte do
executor.

**Lacuna:** nenhuma entre o que se promete e o que se mede para as rotas A e B. As lacunas
estão nos limites, e o resultado os declara (§5) — dois deles medi abaixo.

## Achados

### 1. `menor` — a metade (2) do conserto, janela desde a primeira entrada, não é exercida por nenhum teste

Medição: na cópia, troquei só o primeiro argumento da chamada em `exigirQuorumNivel3` de
`janela.desde` para `ultimaTransicaoPara(eventos, "executando")?.at` (o comportamento antigo),
mantendo a fotografia. `node --test --test-name-pattern "T-196" …` (`01:51:24Z`):
**`pass 3 fail 0`** — rota A, rota B e não-regressão verdes.

Controle, para saber qual metade fecha qual rota: na cópia, desliguei só a gravação da
fotografia (`noEscopo(raizDoProjeto) ? … : ""` → `false ? … : ""`), mantendo a janela nova
(`01:51:14Z`): rota A ✖, rota B ✔, não-regressão ✔. Logo:

- rota A é fechada **só** pelo digest;
- rota B é fechada **por qualquer das duas** metades — e, com fotografia presente, o digest
  já basta.

Consequência: a janela-da-primeira-entrada só decide em tarefa **sem** fotografia (primeira
entrada anterior a `T-196`), e é exatamente para essas que o resultado afirma *"para elas a
rota B fecha (janela desde a primeira entrada)"*. Essa frase é correta lendo o código, mas é
leitura, não medição — o próprio §5 diz *"Nao medido com tarefa real"* — e nenhum teste falha
se alguém reverter a janela. A conclusão principal (rotas A e B fechadas para tarefa nova)
não cai.

**Menor conserto:** um quarto teste, rota B com o evento de entrada **sem**
`ancorados_sha256` (tarefa "pré-T-196"), que falhe com a janela antiga. Registrado em
`OP-780`; não é condição deste parecer.

### 2. `menor` (limite declarado, agora medido) — edição durante `montando_contexto` fecha com uma linhagem

O resultado declara (§5, e no comentário de `tarefas.js`, limite (c)) que edição feita antes da
primeira `reivindicada` escapa dos dois sinais, **não medido**. Medi, na cópia, com o código
depois do conserto (`cmp` confirmou a cópia idêntica ao `tarefas.js` do repositório): tarefa
sintética `T-964`, `AGENTS.md` recebe uma linha real entre `montando_contexto` e
`contexto_pronto`, depois o ciclo completo com `agente-a|b|c` e fechamento pela CLI de
produção. `node --test --test-name-pattern "SONDA-778" …` (`01:51:46Z`):
**`SONDA-778 exit=0 estado=concluida linhagens=1`**.

A rota existe. Não derruba a entrega porque o contrato só nomeava A e B e o resultado não
escondeu esta — declarou-a como limite e não afirma que o sinal nunca dispensa, que era
exatamente o critério 7. **Menor conserto:** o que a proposta 1 do executor já diz, agora com
medição anexada em `OP-778`.

## Explicação rival

*Os testes passam depois por outro motivo que não o conserto* — por exemplo, a CLI falhar por
qualquer porta e o teste aceitar. Excluída: o teste exige `QUORUM_N3_INSUFICIENTE` na saída e o
estado intacto em `em_conformidade`, e o controle de não-regressão no mesmo arquivo fecha com
`exit 0`. *Os testes falham antes por outro motivo* — excluída pela minha corrida contra o blob
`9950a319`: a asserção que falha é `dispensou o quorum: exit=0, estado=concluida`, o ato medido.

*A rota B está fechada pela janela nova, como o comentário sugere* — não é a explicação mais
barata: com fotografia, o digest a fecha sozinho (achado 1). O comentário não está errado, mas
atribui à janela um papel que, para tarefa nova, é redundante.

## O que não caiu

- As duas rotas nomeadas pela `OP-701` reproduzem contra o código antigo e deixam de dispensar
  contra o novo, pela CLI de produção — reproduzido independentemente.
- Não-regressão: tarefa que não toca arquivo ancorado continua fechando com uma linhagem.
- Suíte `373/365/0/8`, catraca `PASSOU`, linhas ancoradas intactas.
- Não há outro escritor de `tarefa.transicao` que pule a fotografia.
- O comentário de `tarefas.js` deixou de afirmar que o sinal "nao erra para o lado de
  dispensar" e nomeia os três limites — o critério 7 é atendido com honestidade, inclusive
  sobre a rota que medi aberta.
- Pergunta 10: as exclusões de `bundle/prova-contexto.md` (dependências estáticas de
  `tarefas.js`, `test/run.js`, e `operacao.test.js` por tamanho) não escondem fonte que mediria
  o mesmo por outro caminho — o `grep` de escritores de evento acima cobre o risco relevante.
- Pergunta 9: a entrega não faz afirmação de ausência ou ineditismo.

## Oportunidades

- `OP-778` (proposta 1 do executor, confirmada nesta rodada) — rota da montagem, agora com a
  medição do achado 2.
- `OP-779` (proposta 2 do executor, confirmada nesta rodada) — `demo-quorum-cli.js` de `T-177`
  não regenera.
- `OP-780` (este parecer) — a janela-da-primeira-entrada sem teste que a proteja.
