---
id: OP-029
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-033, executor terminado por limite de sessao em 13/ago
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# OP-029 — tarefa reivindicada cujo executor morre fica orfa: a escada nao tem faixa para reivindicada nem executando

## Oportunidade

Medido: o executor de `T-033` pegou a ordem com `--reservar`, transicionou para
`reivindicada`, e morreu antes de escrever qualquer coisa. A lease expirou sozinha. Estado
final: `reivindicada`, outbox vazia, lease ausente.

**`PRIORIDADE` em `despertar.js` cobre sete estados e nenhum deles e `reivindicada` ou**
**`executando`.** Conferido: as faixas sao `resultado_entregue`, `em_conformidade`,
`em_revisao`, `contexto_pronto`, `montando_contexto`, `criada`, `contexto_pendente`.

Consequencia medida no mesmo instante: o despertar **pulou T-033** e entregou `T-021`. A
tarefa tinha bundle de 47 fontes ja congelado — trabalho pago, contexto montado — e ficou
invisivel para o fluxo, sem nenhum aviso.

**A classe e a mesma dos outros sete:** a lease diz *ninguem segura isto* e o estado diz
*alguem reivindicou*. Sao duas representacoes do mesmo fato, e nada as comparava.

Nao e o mesmo defeito do muro (`ATORES_ANTES_DE_ESCALAR`). Aquele trata de tarefa que E
entregue repetidamente e nao anda; este trata de tarefa que **deixa de ser entregue**.

## Por que vale

Silencioso e permanente. A tarefa nao aparece em `recusadas`, nao dispara aviso no
preflight, e nao entra em nenhuma metrica da retrospectiva — `paradas` conta tarefa viva
por tempo sem transicao, mas ninguem le essa lista procurando orfa. Ela simplesmente some
da fila enquanto continua contando para o teto e para a cota.

E a probabilidade nao e baixa: qualquer agente que morra entre `--reservar` e a primeira
escrita produz isto. Aconteceu na quinta rodada real do fluxo.

## Custo estimado

Ja consertado nesta rodada, e o conserto e pequeno: duas faixas novas em `PRIORIDADE`,
para `executando` e `reivindicada`, com `proximo: null`.

A lease viva ja era filtrada antes das faixas — vai para `recusadas` —, entao chegar la
significa que ninguem segura mais: e **retomada, nao roubo**. `proximo` e null porque o
agente precisa readquirir a lease com `lease.js acquire` antes de seguir com o token.

Fica registrado mesmo consertado: o conserto foi feito pelo dono fora do fluxo, e a
medicao vale mais que o patch — foi o quinto exercicio real que a expos.

## Critério de morte

Reproduzivel e exato: pôr uma tarefa em `reivindicada` com lease expirada e pedir a ordem.

Se o despertar a entregar, nao ha orfandade e este registro esta errado. Antes do conserto
ele entregava `T-021` com `T-033` nesse estado; depois, entrega `T-033` com
`proximo_estado: null`. Se alguem reverter as faixas e a ordem continuar apontando T-033,
a causa era outra e a tarefa falha pelo proprio criterio.

## Busca de duplicata

Busquei `orfa`, `reivindicada` e `lease` em `research/oportunidades/*.md`: nenhuma
ocorrencia. `OP-016` e sobre teto de bundle; o muro de `ATORES_ANTES_DE_ESCALAR` trata do
caso oposto (tarefa entregue demais, nao de menos) e nem chegou a virar oportunidade.

## Decisão

**Consertada em 2026-08-13, e encerrada em 14/ago.** As faixas `executando` e `reivindicada`
entraram em `PRIORIDADE` no mesmo turno em que esta oportunidade foi registrada — a T-033
voltou a ser alcançavel e a rodada 5 a executou.

Ficou aberta por esquecimento de quem consertou. Registrado assim porque oportunidade
consertada e nao encerrada e ruido na fila, e a fila ja tem 23.
