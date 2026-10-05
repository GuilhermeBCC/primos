---
id: T-124
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-124
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: se o desvio de conjunto de seeds da estatistica escolhida sobre `P25`, medido entre os dois conjuntos disjuntos no degrau de maior desvio, for maior que a diferenca entre o valor dela no minimo e o valor dela nos degraus vizinhos — isto e, se a estatistica nova tiver a mesma razao sinal-ruido ruim que `f19` tem na secao 7.1 de RES-T-121, onde o desvio `0,0230` e `3,07` vezes a profundidade `0,0075` —, entao trocar o argmax por `P25` nao compra resolucao e a tarefa **falha**, e o registro dessa falha e o argumento a favor de atacar a variancia (mais seeds ou mais conjuntos) em vez de trocar a estatistica.
criado_em: 2026-08-27T13:58:21.460Z
atualizado_em: 2026-10-05T20:52:44.384Z
---

# T-124 — medir o mergulho direto na distribuicao de P25 por W, sem passar pelo argmax, que e a rota que o criterio de morte de…

## Objetivo

medir, na escada de razao raiz de 2 entre `40` e `160 h` e com as mesmas 4.000 seeds, a distribuicao de `P25(W, seed)` por degrau e por `W` — media, mediana, fracao negativa e a fracao de seeds em que `P25(7d)` e `P25(10d)` sao simultaneamente negativos — e decidir se essa distribuicao tem extremo interior no mesmo trecho em que `f19` tem, usando pelo menos DOIS conjuntos de seeds disjuntos por degrau; a atribuicao do mergulho e da serie se o extremo aparecer em `P25`, que nao passa por ordenacao nenhuma, e e do argmax se aparecer so em `f19`.

## Instrucoes

Proposta pelo executor de T-121, confirmada por agente-3. Motivo declarado: o criterio de morte de T-121 nomeia esta medicao por escrito como o que fazer quando ele dispara, e ele disparou. RES-T-121 secao 5 mede por que: o contraste `V0` contra `V2` so podia divergir em `95` de `20.000` celulas-seed, e em dois dos cinco degraus o poder e exatamente `0`, entao a rota do argmax nao atribui o mergulho a nada. `P25` nao passa por `ordenar` e por isso nao herda o problema. O ganho concreto: RES-T-117 secao 5 ja tabula os quatro regimes de `Q` por `W` e por degrau, e `diagnosticoPorW` ja esta escrita e conferida verbatim, entao a medicao custa o replay mais a estatistica; e o instrumento congelado ja tem `medirBlocosDesloc` para os conjuntos disjuntos. O que se perde ao nao fazer: a anomalia 7.1 de RES-T-117 fica sem atribuicao e sem localizacao, e a proxima tarefa que tentar localizar o minimo por escada mais fina vai bater na mesma dispersao — RES-T-121 secao 7.1 mede que ela e maior nos degraus novos (`0,0230`) do que na escada de razao 2 (`0,0178`), entao refinar a grade piora a razao sinal-ruido em vez de a melhorar. NAO refinei dentro de `80`-`160 h` de proposito: o pre-registro fecha a escada em cinco degraus, e refinar depois de ver o mergulho seria escolher o instrumento vendo o teste. CRITERIO DE MORTE: se o desvio de conjunto de seeds da estatistica escolhida sobre `P25`, medido entre os dois conjuntos disjuntos no degrau de maior desvio, for maior que a diferenca entre o valor dela no minimo e o valor dela nos degraus vizinhos — isto e, se a estatistica nova tiver a mesma razao sinal-ruido ruim que `f19` tem na secao 7.1 de RES-T-121, onde o desvio `0,0230` e `3,07` vezes a profundidade `0,0075` —, entao trocar o argmax por `P25` nao compra resolucao e a tarefa **falha**, e o registro dessa falha e o argumento a favor de atacar a variancia (mais seeds ou mais conjuntos) em vez de trocar a estatistica. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
