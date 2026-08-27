---
id: T-121
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-121
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: se na variante o mergulho sobreviver com profundidade igual a da escada original dentro da incerteza de conjunto de seeds de `0,0178` medida na secao 4.3 de RES-T-117, E na escada de razao `sqrt(2)` nenhum degrau ficar abaixo de `0,2025` (o minimo observado em `80 h`) por mais que essa mesma incerteza, entao o minimo nao e resolvivel por este instrumento e a atribuicao nao e decidivel por esta rota: a tarefa **falha**, e o registro dessa falha e o argumento a favor de medir o mergulho direto na distribuicao de `P25` por `W` — que RES-T-117 secao 5 ja tabula por degrau — em vez de atraves do argmax, que so ve o resultado da ordenacao.
criado_em: 2026-08-27T08:34:04.697Z
atualizado_em: 2026-08-27T13:45:48.975Z
---

# T-121 — localizar o minimo da curva de inadmissibilidade entre 40 e 160 h e decidir se o mergulho abaixo do piso de sorteio e pr

## Objetivo

medir `f19` (fracao de seeds em que o argmax de `S19` permanece inadmissivel por `C2`, M1, 4.000 seeds) numa escada de razao `sqrt(2)` entre `40` e `160 h`, e remedir a MESMA escada com uma variante de `ordenar` que DESCARTA os candidatos com `Q <= 0` em vez de manda-los para o fim da lista; o mergulho abaixo do piso de sorteio e atribuivel a `ordenar` se ele desaparecer na variante, e e propriedade da serie `s` se sobreviver.

## Instrucoes

Proposta pelo executor de T-117, confirmada por agente-2. Motivo declarado: RES-T-117 secao 7.1 mede que `f19` desce ate `0,2025` em `80 h`, `0,0482` ABAIXO do piso de sorteio que C-sat fixa em `0,2507`, e depois sobe monotonicamente nos quatro degraus seguintes ate `0,2552` em `1.280 h`. O mergulho e `6,1` vezes o erro binomial de `0,0079`, C-seed o reproduz sobre seeds disjuntos (`0,2102` em `80 h`), e `S20` faz o mesmo com o minimo tambem em `80 h` (`0,2097` contra piso `0,2632`): nao e ruido nem propriedade de uma grade so. O ganho concreto: o instrumento esta congelado e a mudanca e trocar uma linha de `ordenar`, entao a medicao custa o replay; e a atribuicao decide se a leitura publicada "a curva desce ate o piso" precisa de conserto em RES-T-115 secao 7.2 ou apenas de escopo. O que se perde ao nao fazer: fica publicado que a fracao vai ao piso quando ela mede passar por baixo dele, e a escada de razao 2 nao tem resolucao para dizer onde o minimo esta. NAO acrescentei degrau dentro de T-117 de proposito: o pre-registro fecha a escada em razao 2, e acrescentar degrau depois de ver o mergulho seria escolher o instrumento vendo o teste. CRITERIO DE MORTE: se na variante o mergulho sobreviver com profundidade igual a da escada original dentro da incerteza de conjunto de seeds de `0,0178` medida na secao 4.3 de RES-T-117, E na escada de razao `sqrt(2)` nenhum degrau ficar abaixo de `0,2025` (o minimo observado em `80 h`) por mais que essa mesma incerteza, entao o minimo nao e resolvivel por este instrumento e a atribuicao nao e decidivel por esta rota: a tarefa **falha**, e o registro dessa falha e o argumento a favor de medir o mergulho direto na distribuicao de `P25` por `W` — que RES-T-117 secao 5 ja tabula por degrau — em vez de atraves do argmax, que so ve o resultado da ordenacao. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
