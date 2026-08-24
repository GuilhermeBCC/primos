---
id: bundle:a5d3bf0f-0727-411f-b0b3-163592a6f847:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:a5d3bf0f-0727-411f-b0b3-163592a6f847
---

# Instrucoes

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

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
