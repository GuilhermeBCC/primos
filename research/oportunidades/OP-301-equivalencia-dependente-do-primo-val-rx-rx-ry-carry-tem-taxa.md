---
id: OP-301
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: T-083
papel_alvo: planejador
criado_em: 2026-08-20
atualizado_em: 2026-08-31
---

# OP-301 — equivalencia dependente do primo: val = rx*rx + ry + carry tem taxa 0 em p=2 e 0,55 a 0,80 nos outros quatro, e o vinculo nos cinco primos pode falhar por taxa ZERO e nao so por taxa alta

## Oportunidade

Um vinculo da forma "taxa dentro da faixa util **nos cinco primos**" tem DUAS formas opostas de
falhar — taxa alta demais e taxa **exatamente zero** num primo isolado —, e nenhum criterio
desta linha antecipa a segunda.

## Por que vale

`OP-282` e `OP-292` corrigiram o criterio pelo lado do TETO, exigindo taxa estritamente
positiva para que mutante equivalente nao satisfaca a barra. A guarda existe, mas foi pensada
como propriedade do mutante, nao como propriedade **por primo**.

Medido em `T-083` sobre 1.982.700 pares por primo (`RES-T-083` secao 7.4, `[5]`):
`val = rx * rx + ry + carry` (E8) tem divergencias 0, 1.098.141, 1.364.007, 1.586.666, 1.399.930
nos primos 2, 3, 5, 7, 11 — taxas 0,000000 / 0,553861 / 0,687954 / 0,800255 / 0,706073.

Ele e **equivalente APENAS em p=2**, porque ali `rx` so vale 0 ou 1 e `rx^2 = rx`. E o unico dos
66 mutantes enumerados que nao e nem equivalente nos cinco nem acusador nos cinco.

A consequencia: um triador que confira apenas o TETO por primo, sem conferir a **positividade
por primo**, classifica E8 como candidato promissor — ele tem quatro taxas na faixa util e uma
nula. Um controle positivo escolhido assim seria **cego exatamente em p=2**, que a serie `T-062`
a `T-064` mostrou ser o primo mais dificil, e o `RES-T-083` secao 7.3 mostra ser o primo onde a
barreira estrutural vive (`delta_2 >= 1/8`).

O que se perde ao nao registrar: a proxima tarefa que montar catalogo de mutantes repete a
triagem e volta a descobrir isto do zero.

Relacionada, e nao duplicata: `OP-284` pede que a TAXA entre como terceira propriedade de
aptidao de um controle positivo. Esta pede que a propriedade seja avaliada **por primo**, e nao
agregada — sao degraus distintos do mesmo criterio.

## Custo estimado

Muito baixo. E uma linha a mais no criterio de aptidao: `0 < taxa_p < barra` **para cada p**, em
vez de sobre alguma agregacao das taxas. `T-083` ja tem a tabela por primo que torna a
conferencia imediata.

## Criterio de morte

A tarefa derivada falha se, reescrito o criterio de aptidao com a guarda de positividade por
primo e reaplicado ao catalogo de 66 mutantes de `T-083`, o conjunto de aptos mudar em relacao
ao que `RES-T-083` reporta — e nesse caso o resultado e o conjunto obtido e a declaracao de que
a guarda por primo NAO e o que separa E8 dos demais.

## Busca de duplicata

Buscado em `research/oportunidades/` por `equivalente`, `controle positivo`, `taxa` e `primo`.
`OP-282` e `OP-292` cobrem a guarda `> 0` como propriedade do mutante (lado do teto).
`OP-164` cobre mutante degenerado que acusa tudo. `OP-284` cobre a taxa como terceira
propriedade de aptidao, agregada. Nenhuma trata de equivalencia **dependente do primo**.
Nenhuma duplicata encontrada.

## Decisão

**aceita.** Conferido em 2026-08-31: `T-083` está concluída, e o próprio critério de morte
desta oportunidade exige aplicar o critério de aptidão corrigido (positividade por primo, não
agregada) ao catálogo de 66 mutantes "e reaplicado" — uma medição nova, feita por uma tarefa
derivada, cujo achado é "o resultado obtido e a declaração de que a guarda por primo NÃO é o
que separa E8 dos demais" caso o conjunto não mude. Isto é trabalho de `agente-cientifico` a
partir de uma tarefa nova, que este executor de triagem está proibido de criar (limite
explícito desta rodada). Não há arquivo vivo com o defeito para eu editar diretamente — o
achado é sobre o critério de aptidão a ser usado em catálogos futuros, papel do
`planejador`. Nada foi tocado.
