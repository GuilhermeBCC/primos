---
id: montagem:T-067:bad4307a-217b-45fe-824d-f4c4acde910a
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-24
atualizado_em: 2026-08-24
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-067
papel: agente-cientifico
tarefa_sha256: fa5298348e2cf8bce76fe2ac4dd2d20217291d617eb459f9e4aeaa7844c6958f
outbox: [resultado.md, coluna-aritmetica.csv]
outbox_opcional: [coluna-aritmetica.py, propostas.md]
---

# Plano de contexto — T-067

## Instrucoes

Execute somente as quatro reescritas prescritas no `## Menor conserto` de `RC-T-067`.
Esta e uma rodada editorial: **nao rode comando cientifico, script, teste, benchmark ou
remedicao**. A ciencia e os numeros existentes permanecem como foram julgados.

A outbox atual foi preservada deliberadamente e e o alvo das edicoes; ela nao foi congelada
como fonte, conforme o risco medido em `OP-336`. Leia e edite somente
`outbox/resultado.md` e `outbox/coluna-aritmetica.csv`. Nao altere
`outbox/coluna-aritmetica.py` nem `outbox/propostas.md`.

1. Em `resultado.md`, secoes 1, 9, 13 e 15.1, substitua a leitura de que o nivel B nao
   carrega primalidade ou nao e lastro aritmetico por esta delimitacao: o nivel B pressupoe
   Legendre em vez de reexercita-lo; em `p=13, m=4` falta caminho de implementacao
   independente, nao valor. Leia `384,54:1` como razao entre coeficientes reexercitados e
   coeficientes obtidos por teorema, nao entre com e sem conteudo aritmetico.
2. Na secao 12.3, sustente o veredito do braco 2 pelo contrato congelado em `tarefa.md`, que
   nomeia a fatoracao real como a unica rota que carrega primalidade. O eixo pos-hoc de 12.1
   pode permanecer como observacao, mas nao como fundamento do veredito.
3. Nas secoes 6.1 e 3, publique o poder como `12/12` linhas elegiveis e liste separadamente
   as cinco linhas `m=1` estruturalmente inelegiveis.
4. No CSV, acrescente a linha `A (literal)` de `p=11, m=4` com os valores prescritos no
   parecer e corrija `conferido_por_nivel_A` para `sim` na linha B existente.

Antes de editar, releia as quatro passagens contra o criterio de morte da tarefa. Se elas ja
disserem que o nivel B pressupoe Legendre, nao reescreva: registre que o bloqueio nao tinha
objeto. Caso contrario, a entrega deve mostrar o texto antes e depois de cada item e declarar
expressamente que nenhuma execucao foi feita.

Nao altere os valores medidos, a contabilidade, a severidade ou o estado de `RC-T-067`; nao
amplie escopo, nao promova claim e nao escreva em `legacy/`.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| RC-T-067 | research/revisoes/RC-T-067-as-duas-colunas-dao-t-identico-em-todo-primo-medido-5-pontos.md | 41d397a38a5fdca205379964d2947e6617fd5e1f12dd1bf9570afde0922bab4e | fonte autoritativa das quatro reescritas e dos valores da linha CSV |

## Exclusoes

| caminho | motivo |
|---|---|

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
