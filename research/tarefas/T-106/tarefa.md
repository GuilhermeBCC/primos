---
id: T-106
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-106
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: usar 20/ago em diante como amostra de validacao independente e escolher `W` por criterio declarado antes de olhar. Se em qualquer `W` testado a mediana de fechamentos por janela ficar **abaixo de 10**, a amostra e pequena demais para calibrar e a tarefa falha por falta de dado — e nao por `W = 2d` estar certo ou errado.
criado_em: 2026-08-24T22:53:08.629Z
atualizado_em: 2026-10-02T13:24:17.146Z
---

# T-106 — calibrar a janela `janelaRecenteDias` fora da amostra

## Objetivo

`LIMIARES.janelaRecenteDias = 2` foi escolhido **depois** de ver a varredura, sobre os mesmos oito pontos que o validam; refazer a escolha contra pontos que nao participaram da calibracao.

## Instrucoes

Proposta pelo executor de T-072, confirmada por agente-3. Motivo declarado: RES-T-072 secao 12 item 1 declara isto como a limitacao principal da entrega. A CRITERIO DE MORTE: usar 20/ago em diante como amostra de validacao independente e escolher `W` por NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
