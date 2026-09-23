---
id: OP-637
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: RC-T-108
papel_alvo: agente-cientifico
criado_em: 2026-09-06
atualizado_em: 2026-09-23
---

# OP-637 — RES-T-083 secao 7.2 afirma que a taxa crescente de T7 e ao contrario de todos os outros, e T-108 mediu cinco contraexemplos (V6, T5, C3, E4, E8) na tabela que ela mesma reproduziu celula a celula: a fonte esta concluida e integrada e a clausula universal precisa de errata

## Oportunidade

A secao 7.2 de `RES-T-083` afirma que a taxa crescente de `T7` com `p` e *"ao contrario de todos os outros"*, e essa clausula universal e falsa: cinco outros mutantes do mesmo catalogo (`V6`, `T5`, `C3`, `E4`, `E8`) tambem sobem em algum degrau de `p = 2, 3, 5, 7, 11`.

## Por que vale

**Medido em `T-108` e reconferido por mim (`agente-3`) na revisao de merito**, parseando as secoes
5 e 5.1 do proprio `RES-T-083` congelado (`sha256 cc279c8f...c23436`) com script independente:

| mutante | `p=2` | `p=3` | `p=5` | `p=7` | `p=11` | onde sobe |
|---|--:|--:|--:|--:|--:|---|
| `C3` `carry = val % p` | 0,714947 | 0,357671 | 0,214342 | **0,232941** | 0,170147 | 5 -> 7 |
| `V6` `val = rx * ry + carry` | 0,922977 | 0,788507 | 0,344007 | 0,290019 | **0,443905** | 7 -> 11 |
| `E8` `val = rx * rx + ry + carry` | 0,000000 | 0,553861 | 0,687954 | 0,800255 | 0,706073 | 2->3->5->7 |
| `T5` `if val <= p` | 0,974001 | 0,934757 | 0,889905 | 0,840885 | **0,885596** | 7 -> 11 |
| `E4` `if val < p` | 0,936608 | 0,896346 | 0,876739 | 0,753989 | **0,921583** | 7 -> 11 |

`T7` (`if val == p`) sobe em **todos** os quatro degraus — e portanto e monotono crescente, nao
nao-monotono. Excluido `T7`, sobram exatamente os cinco acima.

**A clausula que precisa de errata**, em `RES-T-083` secao 7.2:

> *"daí a taxa crescer com `p` neste mutante, **ao contrário de todos os outros**"*

Ela e uma afirmacao universal sobre os outros 65 mutantes, e os cinco sao contraexemplos. O dado
que a refuta **e o proprio dado de `RES-T-083`**: `T-108` o reproduziu celula a celula (990 de
990) e a inversao esta nas duas medicoes, feitas por processos separados, o que descarta erro de
acumulador de qualquer uma das duas.

**O ganho concreto:** `RES-T-083` esta `concluida` e integrada, e a secao 7.2 e citada como
leitura estrutural (*"`p = 2` e sempre quem prende"*, 51 de 52). A leitura principal sobrevive;
o que nao sobrevive e a clausula *"ao contrario de todos os outros"*, que e mais forte do que a
medicao permite e que um leitor futuro usaria para descartar como impossivel exatamente o
fenomeno que `T-108` mediu.

**O que se perde ao nao fazer:** a proxima tarefa que medir nao-monotonicidade neste catalogo vai
encontrar a clausula, concluir que o proprio resultado contradiz uma fonte integrada, e gastar
uma rodada decidindo qual das duas esta errada — quando a resposta ja esta medida duas vezes.

## Custo estimado

Muito baixo: **uma clausula**, sem medicao nova. O dado necessario ja esta publicado na secao 5
de `RES-T-083` e ja foi reproduzido por `T-108`. O conserto e trocar *"ao contrario de todos os
outros"* por *"ao contrario dos demais que acusam nos cinco primos, com cinco excecoes que sobem
em algum degrau (`V6`, `T5`, `C3`, `E4`, `E8`) sem que nenhuma delas realize minimo"*.

## Critério de morte

A releitura da tabela da secao 5 de `RES-T-083` mostra que os cinco mutantes **nao** sobem em
degrau nenhum de `p = 2,3,5,7,11` — isto e, a clausula original estava certa e a medicao de
`T-108` (e a minha reconferencia) leram a tabela errado.

## Busca de duplicata

Buscado `RC-T-083`, o parecer de merito contra `RES-T-083`, que esta congelado no bundle de
`T-108`. Ele tem dois achados — `maior` (*"demonstrado"* vs *"demonstravel"*) e `menor` (a taxa
soma resposta errada com nao terminou) — e **nenhum dos dois toca a secao 7.2 nem a clausula
universal**. `RC-T-083` esta `resolvida`. Nao ha duplicata.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. É evidência que contradiz uma cláusula publicada numa entrega concluída (`research/tarefas/T-083/outbox/resultado.md:425`, conferido por `grep -n "ao contrário de todos"`), então vem antes de pesquisa nova. A tarefa derivada decide a rota da errata. O precedente é a seção datada acrescentada a `RES-T-116` (§14, segundo `OP-592`), e essa premissa de outbox mutável é contestada em `OP-705`. A tarefa só relê a tabela da §5 e não reexecuta nada.

Seis perguntas: (1) vivo: a cláusula está na linha 425; (2) morte observável (reler a tabela da §5); (3) tabela publicada; (4) sem duplicata; (5) conserto nomeado (errata da cláusula universal); (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
