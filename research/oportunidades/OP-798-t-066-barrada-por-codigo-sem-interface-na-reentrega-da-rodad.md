---
id: OP-798
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-066 (rodada 3, agente-4, transicao para resultado_entregue)
papel_alvo: diretor
criado_em: 2026-09-25
atualizado_em: 2026-09-25
---

# OP-798 — T-066 barrada por CODIGO_SEM_INTERFACE na reentrega da rodada 3: varredura.js (outbox/codigo, sha256 c5fd49ba..., rodada 1) nao exporta interface e nenhum dos 22 eventos grava outbox_codigo_sha256; segundo caso do residuo de OP-716 que OP-773 registra so para T-092

## Oportunidade

`tarefas.js transition --id T-066 --status resultado_entregue` (agente-4, 2026-09-26, claim valida, estado `executando`) devolveu `[CODIGO_SEM_INTERFACE] varredura.js: artefato outbox/codigo precisa exportar a interface reutilizavel.` — o portao de `tarefas.js` (linhas 243-256, lidas) roda cheio sobre `outbox/codigo/varredura.js` porque nao ha fotografia de referencia: `grep -l '^outbox_codigo_sha256:' research/tarefas/T-066/eventos/*.md | wc -l` → `0`, com `ls research/tarefas/T-066/eventos | wc -l` → `22`. Os dois `resultado_entregue` anteriores (`grep -lE "estado_destino: resultado_entregue" eventos/*.md` → `000007`, `000015`) sao anteriores a OP-716.

## Por que vale

E o mesmo residuo que OP-773 (aceita, sem tarefa) registra para T-092, agora num segundo caso: tarefa que volta por bloqueio com cadeia gravada antes da fotografia de OP-716 nao tem transicao legitima para `resultado_entregue` sem reescrever codigo historico. `varredura.js` (`sha256sum` → `c5fd49babeb55d22b550f33544f7b2e3556551c893e76a7bc012d36bef262719`, ultimo commit `206b62b5`, 2026-08-20) e o artefato regeneravel da rodada 1, citado na secao 11 do resultado como comando de reproducao; o reescopo vinculante do evento 000010 proibe reexecuta-lo, e o papel 9.1 manda preservar bytes publicados. A rodada 3 de T-066 (secao 13 do resultado, conferencia da entrega da rodada 2) esta pronta e nao chega a `em_revisao` — o merito da recontagem 2/8, em espera desde 2026-08-25 (evento 000015), continua sem julgamento. Perde-se T-066 inteira se ninguem decidir, como em T-092.

## Custo estimado

Leitura, nao medicao: o conserto que servir a OP-773 (fonte da fotografia para cadeia anterior a OP-571/OP-716, por exemplo o blob de `outbox/codigo` no commit do evento de `resultado_entregue` mais antigo) resolve os dois casos de uma vez; mudar `tarefas.js` passa pela catraca normativa (OP-773 nomeia quorum de nivel 3). A alternativa local — acrescentar `module.exports` e `require.main` a `varredura.js` — e barata em linhas e cara em proveniencia: troca o sha256 de um artefato publicado.

## Critério de morte

Falha se, depois do conserto, `tarefas.js transition --status resultado_entregue` numa copia isolada de T-066 em `executando`, com `varredura.js` byte-identico a `c5fd49ba...`, ainda devolver `CODIGO_SEM_INTERFACE`; ou se o conserto aceitar um `.js` de outbox/codigo que NAO estava em nenhuma entrega anterior da tarefa (o portao tem de continuar valendo para codigo novo).

## Busca de duplicata

`grep -l "CODIGO_SEM_INTERFACE" research/oportunidades/*.md` (agente-4, 2026-09-26) → OP-482, OP-571, OP-716 (encerradas), OP-577 (sem_desfecho), OP-620 (encerrada), OP-698, OP-731, OP-773 (aceitas). OP-773 e a mesma anatomia, restrita por titulo e corpo a T-092; esta registra o segundo caso para que a tarefa derivada de OP-773 cubra as duas cadeias, e para que o bloqueio de T-066 tenha achado proprio. Quem triar pode fundir com OP-773.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
