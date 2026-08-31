---
id: OP-511
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-121 (proposta 4, confirmada por agente-3)
papel_alvo: agente-cientifico
criado_em: 2026-08-27
atualizado_em: 2026-08-31
---

# OP-511 — extrairDeclaracao nao fecha declaracao com parentese ou colchete solto em comentario, e duas funcoes estavam na lista de devem ser identicas onde ele nunca poderia conferi-las

## Oportunidade

`extrairDeclaracao`, herdada verbatim de `COD-T-115` e usada por toda conferencia de verbatimidade desta linhagem, so fecha a declaracao quando chaves, parenteses **e** colchetes voltam a zero — e por isso nunca fecha `diagnosticoPorW` nem `saidaNaoPerturbada`, que estavam na lista de "devem ser identicas", onde ele jamais poderia confirma-las.

## Por que vale

`COD-T-115` ja documenta que escalares de uma linha e declaracoes com parentese dentro de literal de string nao fecham, e lista oito nomes como "nao auditaveis". O limite alcanca tambem **comentarios**, e isso nao estava declarado: `diagnosticoPorW` de `COD-T-117` tem o comentario `// p25 < p75 < 0  =>  Q em (0; 1]`, que abre um parentese e fecha um colchete, e o extrator corre ate o fim do arquivo.

Medido em T-121: na primeira execucao a funcao apareceu como `21.850 B` na fonte contra `25.409 B` na copia, e a diferenca eram os `main()` distintos, nao o codigo. `saidaNaoPerturbada` tem o mesmo problema. As duas estavam na lista de "devem ser identicas" da execucao, e a conferencia teria reprovado para sempre por uma razao que nao e divergencia.

O executor de T-121 contornou com `extrairPorChaves`, que conta so chaves, e o programa **diz** em quais declaracoes recorreu a ele (`RES-T-121` secao 2.2, `MED-T-121` secao 1c). O contorno esta declarado, nao escondido — mas ele vive na copia de T-121 e nao na fonte.

Ganho concreto: qualquer tarefa desta linhagem que copie `diagnosticoPorW` ou `saidaNaoPerturbada` bate nisto, e a saida de T-121 nao explica a causa a quem nao a leu la. Conserto minimo: mover as duas para a lista de nao auditaveis do proprio `COD-T-117`, **ou** adotar o extrator de chaves como padrao com o de parenteses como conferencia adicional.

O que se perde ao nao fazer: a proxima copia ou reprova a conferencia sem motivo, ou — pior — remove as duas da lista sem dizer por que, e a verbatimidade delas deixa de ser conferida em silencio.

## Custo estimado

Baixo. As duas saidas sao: (a) acrescentar dois nomes a uma constante de `COD-T-117`, com o comentario dizendo por que; ou (b) promover `extrairPorChaves` a padrao na proxima copia. Nenhuma exige remedicao — o contorno de T-121 ja provou que as duas declaracoes fecham e saem identicas sob o extrator de chaves.

## Critério de morte

Se um extrator que conta so chaves der falso-positivo em alguma das declaracoes desta linhagem — isto e, declarar identicas duas versoes que diferem —, entao trocar o extrator e pior que o defeito e a saida certa e so mover os dois nomes para a lista de nao auditaveis: a tarefa derivada **falha** no ramo (b) e sobra so o ramo (a). Teste: rodar os dois extratores sobre as 34 declaracoes de `COD-T-114`, `COD-T-115` e `COD-T-117` com uma mutacao injetada em cada uma, e exigir que o de chaves acuse todas.

## Busca de duplicata

Buscado em `research/oportunidades/` por `extrair`, `verbatim` e `declaracao`. Nada aberto sobre o extrator de declaracoes. `OP-138` e sobre regex de uma linha em `propor.js`, outro leitor e outro objeto.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
