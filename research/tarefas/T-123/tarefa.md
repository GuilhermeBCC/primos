---
id: T-123
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-123
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: se nenhum veredito de `POS_A` nem de `POS_Q` a 1 casa depender de um empate resolvido por `C3` — isto e, se para toda grade positiva o argmax for estritamente maior que o segundo —, entao o desempate nunca decidiu nada nesta linhagem, `G3` e caso unico e ja esta medido em `RES-T-120` secao 4.1, e a tarefa **falha** por medir uma dependencia que nao existe.
criado_em: 2026-08-27T10:10:43.601Z
atualizado_em: 2026-09-10T12:18:12.814Z
---

# T-123 — medir se o desempate por W menor, e nao a estatistica, decide algum veredito de POS_A ou POS_Q nas 25 grades

## Objetivo

`RES-T-120` secao 4.1 mede que `G3` sai de `POS_A` sob resolucao fina porque a 1 casa `A(1d) = A(2d) = A(3d) = 505,0000` — tres janelas com amplitude identica ate a quarta casa — e o desempate por `W` menor (`C3`, `RES-T-106` secao 1.4) escolhia `W = 1d`, que `C1` reprova; a 3 casas o empate se desfaz e o argmax vai para `W = 2d`, que `C1` admite. Isto e o defeito que `RC-T-106` ja nomeara (*"tres janelas diferentes com amplitude identica ao decimo nao e medida de janela"*), agora com o mecanismo visivel. Contar, sobre as mesmas 25 grades e a mesma cadeia congelada, em quantos pares (grade, estatistica) existe empate exato no topo da ordenacao a 1 casa, quantos desses empates a regra de desempate resolve para um `W` que `C1` reprova, e quantos vereditos de `POS_A` e `POS_Q` dependem dessa resolucao — separando os empates que somem sob resolucao fina dos que persistem.

## Instrucoes

Proposta pelo executor de T-120, confirmada por agente-1. Motivo declarado: um empate no topo significa que a estatistica **nao distinguiu** as janelas e que quem decidiu foi uma convencao de ordenacao. `RES-T-120` achou um caso (`G3`) sem procurar, e o achou porque a resolucao fina o desfez; ninguem contou quantos existem. O ganho concreto: cada veredito que depende de `C3` e um veredito que a estatistica nao sustenta, e `POS_A` tem 14 grades das quais ja se sabe que uma era assim. O que se perde ao nao fazer: `RC-T-106` continua sendo um parecer bloqueante aberto cujo achado central — amplitude identica em janelas diferentes — nunca foi quantificado no corpus das 25 grades, e a linhagem inteira segue apoiada em ordenacoes cujos empates ninguem contou. CRITERIO DE MORTE: se nenhum veredito de `POS_A` nem de `POS_Q` a 1 casa depender de um empate resolvido por `C3` — isto e, se para toda grade positiva o argmax for estritamente maior que o segundo —, entao o desempate nunca decidiu nada nesta linhagem, `G3` e caso unico e ja esta medido em `RES-T-120` secao 4.1, e a tarefa **falha** por medir uma dependencia que nao existe. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
