---
id: T-125
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-125
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: se nenhum par `(grade, W)` tiver `medianaN` exatamente igual a `10`, entao nenhum veredito esta a um evento de virar por essa via, a fragilidade de `C1` e so a de faixa que `RC-T-116` ja mediu, e a tarefa **falha** por medir uma fragilidade que nao existe na forma proposta.
criado_em: 2026-08-31T20:31:17.672Z
atualizado_em: 2026-09-11T01:04:22.123Z
---

# T-125 — contar as celulas de `medianaN` exatamente no piso de `C1` e medir de quantos eventos cada veredito de `POS_A` e…

## Objetivo

sobre as mesmas 25 grades e a mesma cadeia congelada, contar quantos pares `(grade, W)` tem `medianaN` exatamente igual ao piso `10`, quantos vereditos de `POS_A` e `POS_Q` mudariam se um unico `(grade, W)` cruzasse o piso em qualquer direcao, e se o conjunto das grades assim fragis coincide com as 5 de margem `9` de `RC-T-116` achado 1 e com `G3`, a unica grade cujo veredito `RES-T-123` mede depender de `C3`.

## Instrucoes

Proposta pelo executor de T-123, confirmada por agente-2. Motivo declarado: `RES-T-123` secao 10 identifica esta como a transferencia de menor custo e menor risco de falsa analogia da estrutura abstrata que a tarefa achou (estatistica presa a grade quantizada, onde o quantum iguala pontos diferentes e a decisao passa a ser da convencao de desempate). O dado ja e computado pelo instrumento herdado — `medirGrade` grava `medianaN` por `W` — e o custo e ler o que ja existe. O que se perde ao nao fazer: a linhagem sabe que `POS_A` varia de `9` a `15` com o piso, mas nao sabe quantos vereditos individuais estao a um evento de distancia, e essas duas coisas pedem consertos diferentes. CRITERIO DE MORTE: se nenhum par `(grade, W)` tiver `medianaN` exatamente igual a `10`, entao nenhum veredito esta a um evento de virar por essa via, a fragilidade de `C1` e so a de faixa que `RC-T-116` ja mediu, e a tarefa **falha** por medir uma fragilidade que nao existe na forma proposta. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
