---
id: T-169
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-169
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: se o `argmin` de `f19` cair em `k` diferente em dois ou mais dos quatro conjuntos, ou se o desvio-padrao de `f19` entre os quatro conjuntos no degrau de maior desvio for maior que a profundidade `0,0075` que `RES-T-121` sec. 3.1 mede, entao mais conjuntos **nao** localizam o minimo de `f19` e a tarefa **falha** — e o registro dessa falha e o argumento de que o problema nao e o numero de conjuntos e sim o numero de seeds por conjunto.
criado_em: 2026-09-07T18:26:21.258Z
atualizado_em: 2026-09-17T23:44:22.779Z
---

# T-169 — medir se `f19` ainda tem `argmin` interior com o dobro dos conjuntos de seeds, agora que a dispersao entre conjuntos…

## Objetivo

decidir se o `argmin` interior de `f19` em `k = 3` sobrevive quando o numero de conjuntos de seeds disjuntos sobe de 2 para 4, medindo `f19` em D1, D2, I3 e I4 sobre a mesma escada de cinco degraus, e comparando a dispersao entre os quatro contra a profundidade da bacia de `f19` — que e a comparacao que `RES-T-121` sec. 7.1 fez com dois conjuntos e que esta entrega ja fez para `fneg2` com quatro.

## Instrucoes

Proposta pelo executor de T-124, confirmada por agente-2. Motivo declarado: `RES-T-121` sec. 8 diz por escrito que o registro daquela falha e *"o argumento a favor de atacar a variancia (mais seeds ou mais conjuntos)"*, e `RES-T-124` sec. 6 e a primeira medicao dos **quatro** conjuntos — mas de `fneg2`, nao de `f19`. Para `fneg2` o `sd` entre os quatro ficou entre `0,0018` e `0,0092`, e o `|D1-D2|` entre `0,0005` e `0,0112`: os dois conjuntos que decidem **nao** eram um par especialmente ruim, e a amplitude max-min sobre os quatro (`0,0048` a `0,0250`) e da mesma ordem do `|D1-D2|` que o criterio usa. **O ganho concreto:** o instrumento ja aceita `desloc` e ja esta conferido verbatim; os quatro conjuntos ja estao definidos e a identidade `desloc = 0` ja esta conferida contra `medirBlocos`. A medicao custa o replay — nesta maquina, `0,6 s` de parede para os quatro conjuntos das quatro estatisticas. **O que se perde ao nao fazer:** `RES-T-124` fechou a atribuicao pelo lado de `P25` (o mergulho e do `argmax`), mas **nao** mediu se o mergulho de `f19` e estavel — e a proxima tarefa que quiser localiza-lo continua sem saber se o obstaculo e variancia de seed ou variancia de conjunto. Esta separa as duas. CRITERIO DE MORTE: se o `argmin` de `f19` cair em `k` diferente em dois ou mais dos quatro conjuntos, ou se o desvio-padrao de `f19` entre os quatro conjuntos no degrau de maior desvio for maior que a profundidade `0,0075` que `RES-T-121` sec. 3.1 mede, entao mais conjuntos **nao** localizam o minimo de `f19` e a tarefa **falha** — e o registro dessa falha e o argumento de que o problema nao e o numero de conjuntos e sim o numero de seeds por conjunto. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
