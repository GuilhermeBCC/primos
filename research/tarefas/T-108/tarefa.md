---
id: T-108
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-108
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: falha se, para `p=3` **ou** para `p=5`, nenhum mutante de uma edicao do catalogo ficar em `(0; 0,01)`; nesse caso o resultado e a **menor taxa estritamente positiva** medida em cada um dos dois primos, a contagem absoluta que a produz, o denominador `1.982.700`, e a declaracao de que o piso de taxa baixa e primo-dependente e nao alcanca `p=3` nem `p=5`.
criado_em: 2026-08-25T03:44:38.501Z
atualizado_em: 2026-09-06T15:36:19.593Z
---

# T-108 — procurar o controle de taxa BAIXA em p=3 e p=5, do mesmo jeito que T-086 fez em p=7 e p=11

## Objetivo

existe, no catalogo de mutantes de uma edicao de `T-083`, algum mutante cuja taxa de divergencia contra o lado (A) fique no intervalo aberto `(0; 0,01)` em `p=3`, e algum em `p=5`, na faixa `n` de 201 a 2000 e todos os `k`.

## Instrucoes

Proposta pelo executor de T-086, confirmada por codex-root. Motivo declarado: `T-086` mediu que o poder contra erro raro **e** demonstravel, e mediu isso em dois CRITERIO DE MORTE: falha se, para `p=3` **ou** para `p=5`, nenhum mutante de uma edicao do catalogo NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
