---
id: T-067
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-067
estado_operacional: montando_contexto
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: Reler as secoes 1, 9, 13 e 15.1 contra o portao 4 e a secao 6.3: se a contradicao que RC-T-067 aponta nao estiver la — isto e, se as secoes ja disserem 'pressupoe Legendre' —, o item 1 nao se faz, o bloqueio nao tinha objeto e a tarefa registra isso em vez de reescrever.
criado_em: 2026-08-18T22:50:18.243Z
atualizado_em: 2026-08-24T20:14:52.277Z
---

# T-067 — reescrever as quatro passagens de escopo do 'Menor conserto' de RC-T-067, sem rodar nada

## Objetivo

RC-T-067 tem achado BLOQUEANTE e ele e de escopo, nao de medicao: a entrega afirma na secao 13 que nada ali testa matematica e nas secoes 1/9/15.1 que o nivel B nao carrega lastro aritmetico, e as duas nao valem juntas — o portao 4 (339.897 coeficientes) e o lockstep de 107.186.761 medem A==B em base prima, os 5 pares medidos pelas duas colunas dao T identico, 14 valores foram reproduzidos em codigo independente e a contabilidade de 365.944.715 e 140.720.260.614 fecha exata. O parecer diz que o bloqueio cai com REESCRITA DE ESCOPO DE QUATRO PASSAGENS, SEM RODAR NADA. Este reescopo faz dessas quatro passagens o objetivo da tarefa.

## Instrucoes

Origem do reescopo: decisao do arquiteto de 2026-08-19 sobre OP-195, fechando o bloqueio registrado no evento 000009 de T-067.

AS QUATRO PASSAGENS, verbatim do 'Menor conserto' de `research/revisoes/RC-T-067-as-duas-colunas-dao-t-identico-em-todo-primo-medido-5-pontos.md` (o item 1 e o que sustenta o bloqueio; 3 e 4 sao `menor`):

1. secoes 1, 9, 13 e 15.1 — trocar 'o nivel B nao carrega primalidade / nao e lastro aritmetico' pelo que o portao 4 e a secao 6.3 sustentam: o nivel B PRESSUPOE Legendre em vez de reexercita-lo, e por isso o que falta em p=13, m=4 e CAMINHO DE IMPLEMENTACAO INDEPENDENTE, nao valor. A razao 384,54:1 passa a ser lida como razao entre coeficientes reexercitados e coeficientes obtidos por teorema — nao entre 'com' e 'sem' conteudo aritmetico;
2. secao 12.3 — sustentar o veredito do braco 2 pelo texto da `tarefa.md`, que nomeia a fatoracao real como 'a unica rota que carrega primalidade' e portanto o decide POR CONTRATO, retirando o eixo pos-hoc da secao 12.1 como fundamento do veredito (ele pode permanecer como observacao);
3. secoes 6.1 e 3 — denominador do poder sobre as linhas elegiveis: 12/12, com as 5 linhas m=1 listadas a parte como estruturalmente inelegiveis;
4. CSV — acrescentar a linha `A (literal)` de p=11, m=4 e corrigir `conferido_por_nivel_A` na linha `B`.

O QUE NAO FAZER: nao rodar nada (o parecer diz 'sem rodar nada'), nao estender a coluna aritmetica a novos primos, nao remedir os 14 valores nem a contabilidade, nao alterar severidade ou estado de RC-T-067, nao promover claim e nao escrever em obsidian/.

CRITERIO DE ACEITACAO: a entrega mostra, para cada uma das quatro, o texto antes e o texto depois, e declara que nenhuma execucao foi feita.
