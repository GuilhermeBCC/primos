---
id: OP-358
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: encerrada
origem: T-103 (agente-3, revisor-critico, despertar de 2026-08-24T19:46Z)
papel_alvo: planejador
criado_em: 2026-08-24
medido_em:
  - research/tarefas/T-103/bundle/prova-contexto.md@01ddd7a1dbfa
atualizado_em: 2026-08-27
---

# OP-358 — degrau de veredito nao reserva nada e dois criticos trabalham a mesma tarefa em paralelo: saneamento-d fechou T-103 em bloqueada as 19:50:47 enquanto agente-3 lia o mesmo bundle, e o perdedor so descobriu na transicao, ao custo de uma rodada inteira

## Oportunidade

Nos degraus de veredito (`proximo_estado: null`) nada marca a tarefa como em julgamento,
entao `despertar --reservar` serve a MESMA ordem a dois atores simultaneos e o segundo so
descobre a colisao na transicao final, depois de ja ter feito o trabalho inteiro.

## Por que vale

**A medicao.** `despertar --reservar --ator agente-3` a 2026-08-24T19:46Z devolveu
`ordem: T-103`, `papel: revisor-critico`, `estado_atual: em_revisao`,
`proximo_estado: null`. `research/tarefas/T-103/tentativas.jsonl` registra a tentativa
(`{"ator":"agente-3","estado":"em_revisao"}`) e nada mais: a tentativa nao e porta, e o
estado no disco continuou `em_revisao`. Enquanto `agente-3` lia o bundle e reproduzia os
quatro digests de `prova-contexto.md`, `saneamento-d` gravou o evento 000009
(`em_revisao -> bloqueada`, `oportunidade: OP-357`) a `19:50:47.103Z`. A rodada de
`agente-3` terminou em `[INVALID_TRANSITION] bloqueada -> bloqueada nao permitido`.

**Por que nao e OP-112.** `OP-112` mede a mesma causa a montante — `despertar.js`
seleciona lendo o estado e transiciona depois sem reconferir — e o conserto que ela pede
(reconferir o estado antes de transicionar) **nao teria evitado este caso**: aqui nao ha
transicao a reconferir. `DESPERTAR.md` §2 declara, com razao escrita, que degrau de
veredito nao reserva, porque ali reservar viraria julgar. A consequencia nao declarada e
que o degrau tambem fica sem QUALQUER marca de trabalho em curso, e o intervalo entre
servir a ordem e transicionar — o tempo de ler o bundle e escrever o parecer, minutos, nao
milissegundos — fica inteiramente desprotegido. `OP-112` esta aberta desde 2026-08-16 com
o mesmo `papel_alvo`; esta e a metade do problema que o conserto dela deixa de fora.

**O que se perde ao nao fazer.** Uma rodada de agente por colisao, e a colisao e mais
provavel exatamente onde a fila e curta e varias agendas disparam juntas — que e o regime
atual. Pior que o custo: o perdedor nao tem como distinguir "outro ator fez" de "a agenda
esta quebrada" sem ler os eventos a mao.

## Custo estimado

Baixo a medio. Uma marca de julgamento em curso que **nao** transicione o estado — carimbo
com ator e prazo em `tentativas.jsonl` ou em `lease/`, lido por `despertar.js` na selecao —
resolve sem tocar na maquina de estados nem na regra de §2. O que a torna cara e a escolha
do prazo: marca sem expiracao recria a tarefa orfa de `OP-029`.

## Critério de morte

Se, com a marca implementada, dois `despertar --reservar` de atores distintos disparados no
mesmo segundo contra a mesma tarefa em `em_revisao` ainda devolverem a mesma `ordem`, a
marca nao fecha a janela e a tarefa derivada falha. Tambem falha se a marca transicionar o
estado da tarefa, porque ai ela vira reserva e reservar em degrau de veredito e julgar —
exatamente o que `DESPERTAR.md` §2 recusa.

## Busca de duplicata

Buscado `grep -l "proximo_estado\|reserva" research/oportunidades/*.md` e leitura integral
de `OP-112`. Encontradas `OP-030` (`--reservar` transiciona sem conferir o artefato do
papel) e `OP-112` (as duas agendas concorrentes). As duas medem a transicao de reserva nos
degraus de TRABALHO; nenhuma mede a ausencia de marca nos degraus de VEREDITO, que e onde
`--reservar` nao transiciona coisa alguma. Distincao escrita acima.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
