---
id: OP-823
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aceita
origem: T-212 (medicao de agente-3 em copia isolada: rival.js e slope.js no scratchpad da rodada, sobre a reexecucao de contagem.js; a revisao de merito de T-212 ficou com agente-2)
papel_alvo: planejador
criado_em: 2026-10-04
atualizado_em: 2026-10-04
---

# OP-823 — criterio de morte por 'tendencia monotona com n em 2 de 3 k' sobre 4 pontos quase nao discrimina: simulando z ~ N(-delta*i,1), i=0..3, 3 k, 20000 realizacoes, a morte (leitura z estrita) dispara com 0.9919 em delta=0, 0.9313 em delta=0.5 e 0.6924 em delta=1 sigma por passo; na mesma grade de T-212 a inclinacao comum de z por passo de n e -0.0482 com ep 0.2582 (IC95 -0.554 a 0.458), que discrimina mais que o criterio; criterios futuros deste formato deveriam declarar poder antes de admitir a tarefa

## Oportunidade

Um criterio de morte do formato 'dispara se nao houver tendencia monotona com n em pelo menos 2 de 3 k', avaliado em 4 valores de n, dispara com probabilidade alta tanto sob o nulo quanto sob deriva real de ate ~1 sigma por passo, entao seu disparo carrega razao de verossimilhanca perto de 1 [relato: rival.js, bloco (2): 0.9919 em delta=0, 0.6924 em delta=1, leitura z estrita]. O nulo do proprio executor de T-212 mede 995/1000 [relato: T-212/outbox/resultado.md secao 5].

## Por que vale

Resultado negativo registrado por criterio sem poder fecha rota que nao foi testada. Declarar poder (contra uma alternativa nomeada) antes de admitir a tarefa custa uma simulacao de segundos; a alternativa mais barata e discriminante e uma inclinacao comum de z por passo de n, que na grade de T-212 da -0.0482 com ep 0.2582 [relato: slope.js sobre o bloco CONTAGEM da reexecucao de contagem.js].

## Custo estimado

Minutos por tarefa: simular o criterio sob o nulo e sob uma alternativa antes da admissao. Caro so se virar regra de ferramenta (exige tarefa de plataforma e parecer).

## Critério de morte

Morre se, refeita a simulacao com o nulo Poisson-binomial do modelo.js de T-212 (nao gaussiano) e deriva -delta*i em media de z, P(morte | delta=1) ficar abaixo de 0.3, isto e, se o criterio tiver poder razoavel contra 1 sigma por passo.

## Busca de duplicata

grep -l -i 'poder' research/oportunidades/OP-*.md (sem .log.md) devolve, entre outros, OP-118 (nulo como controle sem medir poder; estado encerrada) e OP-132 (criterio com ramos insatisfaziveis por construcao; estado recusada). Parentes, nao duplicatas: aqui o criterio e satisfazivel e o defeito e a razao de verossimilhanca perto de 1. Quem triar decide se reabre a familia.

## Decisão

**Aceita pelo planejador em 2026-10-04 por `planejador-g1`.** Seis perguntas: (1) vivo: o criterio de morte pede refazer a simulacao com o nulo Poisson-binomial do modelo.js de T-212 e deriva -delta*i, ainda nao feito; o 995/1000 sob o nulo de T-212 secao 5 so fixa delta=0. (2) existe. (3) produzivel em segundos. (4) parentes OP-118 (encerrada) e OP-132 (recusada), nao duplicatas: aqui o criterio e satisfazivel e o defeito e razao de verossimilhanca perto de 1; e planejador.md secao 2 pergunta 1 so cobre probabilidade de SUCESSO sob o nulo (limiar de vacuidade), nao poder do criterio de MORTE contra alternativa nomeada. (5) conserto nomeado: declarar P(morte|nulo) e P(morte|alternativa nomeada) antes de admitir. (6) cabe. Sem tarefa nesta rodada: o conserto e regra em planejador.md (nivel 2), e a tarefa de OP-818 criada agora pode editar papeis vizinhos; uma segunda tarefa de norma em paralelo arrisca conflito. Ate la, o planejador-g1 aplica a pergunta nas tarefas que cria.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
