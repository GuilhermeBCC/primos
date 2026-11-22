---
id: OP-980
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aberta
origem: T-287
criado_em: 2026-11-22
atualizado_em: 2026-11-22
---

# OP-980 — P-012 descreve para C-094 erro < 0,01 e N <= 10^7 que o script 19 recuperado nao produz; outro script nao localizado?

## Oportunidade

Localizar a evidencia de "erro < 0,01" (PROPOSTA.md linha 69) e de "N <= 10^7" (linha 76) de P-012 para C-094, ou registrar que nao existe: o script 19 recuperado vai ate m=10 (1024 linhas) e nao calcula expoente nem erro.

## Por que vale

Sem isso alguem pode citar a escala N <= 10^7 como medida que o repositorio nao reproduz. A linha 76 e frase conjunta com a FFT, entao pode referir-se a outro claim (RC-T-287, achado 2).

## Custo estimado

Baixo: varrer os demais experiments/ do lab legado em git com controle positivo e denominador declarados.

## Critério de morte

Morre se um script do lab legado calcular erro e N ate 10^7 para a densidade squarefree binomial; entao so a descricao muda.

## Busca de duplicata

RES-T-287 secao 5: 1 arquivo varrido (GNU grep 3.0), zero ocorrencias, controle positivo 17.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
