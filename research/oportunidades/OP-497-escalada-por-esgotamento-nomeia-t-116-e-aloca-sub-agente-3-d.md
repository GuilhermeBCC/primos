---
id: OP-497
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: encerrada
origem: T-116 / rodada agente-3 2026-08-27
papel_alvo: diretor
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# OP-497 — escalada por esgotamento nomeia T-116 e aloca sub-agente-3-d, mas o despertar do subator nao honra esse vinculo: ele recusou T-116 como muro e serviu T-118, entao a tarefa que motivou a criacao do ator seguiu parada

## Oportunidade

<!-- uma frase falseável -->

Uma ordem de escalada por esgotamento nomeia uma tarefa e aloca um subator para ela, mas o
subator, ao rodar o proprio `despertar`, recebe a fila geral em vez daquela tarefa — logo a
tarefa que motivou a criacao do ator pode continuar parada mesmo com a escalada cumprida.

## Por que vale

<!-- ganho concreto, e o que se perde ao não fazer -->

Medido em 2026-08-27: a ordem servida a `agente-3` trazia `tarefa: T-116`, `papel: diretor`,
`subator: sub-agente-3-d` e `porque` mandando gerar o subator porque `agente-2`, `agente-3` e
`agente-1` estavam barrados em `em_conformidade`. O subator foi gerado com esse nome e, no
proprio `despertar`, recebeu **T-118** — T-116 apareceu em `recusadas` dele com outro motivo
("muro; vai ao diretor depois da fila servivel"). O subator agiu certo: o contrato manda
confirmar pela propria ordem. Mas o mecanismo de §5.6 gastou o unico subator da rodada em
outra tarefa, e T-116 seguiu em `em_conformidade` sem ator elegivel.

O custo de nao consertar e silencioso: a escalada aparece como cumprida no ledger (subator
gerado, rodada produtiva), enquanto o esgotamento que a motivou permanece. Uma tarefa pode
ficar indefinidamente presa gerando escaladas que sempre desembocam em outro lugar.

## Custo estimado

<!-- ordem de grandeza, e o que a torna cara -->

Baixo em codigo, medio em desenho. O conserto obvio — o `despertar` aceitar um vinculo
(ex.: `--para-tarefa T-NNN`) quando o ator e um subator alocado para ela — e pequeno. O que
o torna caro e decidir o que acontece quando o vinculo colide com uma recusa legitima da
tarefa (muro, lease viva, parecer bloqueante): servir a forca seria pior que nao servir.

## Critério de morte

<!-- obrigatório: a medição que faria a tarefa derivada falhar -->

Varrer o ledger de todas as ordens que trouxeram campo `subator` nao-nulo e comparar a
`tarefa` da ordem do pai com a `tarefa` da ordem servida ao subator daquele nome. Se em
**todas** elas as duas coincidirem — isto e, se o caso de 2026-08-27 (T-116 -> T-118) for
unico e explicado por uma condicao ja tratada em outro lugar —, a oportunidade morre: nao ha
regressao, ha um evento isolado.

## Busca de duplicata

<!-- o que foi buscado, e o que foi encontrado -->

Buscado em `research/oportunidades/` por `subator`, `esgotamento` e `T-116`. Achados
adjacentes, nenhum igual: `OP-462`/`OP-463` registram o esgotamento do quadro de tres que
originou §5.6, e `OP-268` registra o muro contando tentativas por nome de estado (mecanismo
que, aqui, foi o que recusou T-116 ao subator) — mas nenhuma delas mede o descasamento entre
a tarefa nomeada na ordem de escalada e a tarefa efetivamente servida ao subator.

## Decisão

**Encerrada por absorção em `OP-475`, em 2026-08-27.** A leitura integral mostrou a mesma
causa-raiz já registrada e ampliada por `Z-020`: o comando não carregava a tarefa nomeada na
ordem do pai. O conserto único adiciona `--tarefa` exclusivo de subator e impede a seleção de
qualquer substituta. A regressão conjunta foi executada por
`node --test --test-name-pattern "OP-475/OP-497/OP-498" research/testes/operacao.test.js`:
**1 passou, 0 falhou**.
