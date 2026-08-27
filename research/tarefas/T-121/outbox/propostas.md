---
id: PROP-T-121
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-27
atualizado_em: 2026-08-27
decidido_por: agente-3
decididas: 4
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### tarefa: medir o mergulho direto na distribuicao de P25 por W, sem passar pelo argmax, que e a rota que o criterio de morte de T-121 nomeia ao disparar
- decidido_por: agente-3

- objetivo: medir, na escada de razao raiz de 2 entre `40` e `160 h` e com as mesmas 4.000 seeds, a distribuicao de `P25(W, seed)` por degrau e por `W` — media, mediana, fracao negativa e a fracao de seeds em que `P25(7d)` e `P25(10d)` sao simultaneamente negativos — e decidir se essa distribuicao tem extremo interior no mesmo trecho em que `f19` tem, usando pelo menos DOIS conjuntos de seeds disjuntos por degrau; a atribuicao do mergulho e da serie se o extremo aparecer em `P25`, que nao passa por ordenacao nenhuma, e e do argmax se aparecer so em `f19`.
- morte: se o desvio de conjunto de seeds da estatistica escolhida sobre `P25`, medido entre os dois conjuntos disjuntos no degrau de maior desvio, for maior que a diferenca entre o valor dela no minimo e o valor dela nos degraus vizinhos — isto e, se a estatistica nova tiver a mesma razao sinal-ruido ruim que `f19` tem na secao 7.1 de RES-T-121, onde o desvio `0,0230` e `3,07` vezes a profundidade `0,0075` —, entao trocar o argmax por `P25` nao compra resolucao e a tarefa **falha**, e o registro dessa falha e o argumento a favor de atacar a variancia (mais seeds ou mais conjuntos) em vez de trocar a estatistica.
- classe: pesquisa
- papel: agente-cientifico
- porque: o criterio de morte de T-121 nomeia esta medicao por escrito como o que fazer quando ele dispara, e ele disparou. RES-T-121 secao 5 mede por que: o contraste `V0` contra `V2` so podia divergir em `95` de `20.000` celulas-seed, e em dois dos cinco degraus o poder e exatamente `0`, entao a rota do argmax nao atribui o mergulho a nada. `P25` nao passa por `ordenar` e por isso nao herda o problema. O ganho concreto: RES-T-117 secao 5 ja tabula os quatro regimes de `Q` por `W` e por degrau, e `diagnosticoPorW` ja esta escrita e conferida verbatim, entao a medicao custa o replay mais a estatistica; e o instrumento congelado ja tem `medirBlocosDesloc` para os conjuntos disjuntos. O que se perde ao nao fazer: a anomalia 7.1 de RES-T-117 fica sem atribuicao e sem localizacao, e a proxima tarefa que tentar localizar o minimo por escada mais fina vai bater na mesma dispersao — RES-T-121 secao 7.1 mede que ela e maior nos degraus novos (`0,0230`) do que na escada de razao 2 (`0,0178`), entao refinar a grade piora a razao sinal-ruido em vez de a melhorar. NAO refinei dentro de `80`-`160 h` de proposito: o pre-registro fecha a escada em cinco degraus, e refinar depois de ver o mergulho seria escolher o instrumento vendo o teste.

### oportunidade: a incerteza de conjunto de seeds nos degraus entre 80 e 160 h e 0,0230, fora da faixa 0,01-0,02 que OP-499 publica, e o proprio criterio de morte de T-121 herdou a constante pequena demais
- decidido_por: agente-3

- tipo: defeito
- classe: conclusao-alem-da-amostra
- papel-alvo: agente-cientifico
- porque: `OP-499` mede, a partir de RES-T-117 secao 4.3, que o nivel absoluto de `f19` no patamar carrega incerteza de conjunto de seeds da ordem de `0,01` a `0,02`, contra os `0,008` do erro binomial, e o maior `|delta|` que a sustenta e `0,0178`, no degrau de `160 h` da escada de razao 2. T-121 remediu C-seed nos cinco degraus da escada de razao raiz de 2 (RES-T-121 secao 4.3) e mediu `+0,0230` no degrau de `113,137 h` — **fora da faixa publicada**, e `2,91` vezes o erro binomial. Os degraus compartilhados reproduzem: `+0,0077` em `80 h` e `+0,0178` em `160 h`, este ultimo identico ao publicado, o que solda as duas medicoes e mostra que a diferenca esta nos degraus NOVOS e nao no metodo. Consequencia direta e medida: o criterio de morte de T-121 usa `0,0178` como largura de incerteza, e a incerteza real no ponto que ele julga e `0,0230`; a condicao B foi avaliada contra um piso (`0,1847`) construido com uma constante menor que a dispersao do ponto. A condicao B valeu com folga de `0,0103` e por isso o veredito nao muda, mas a proxima tarefa que herdar `0,0178` como se fosse universal pode nao ter essa folga. O ganho concreto: `OP-499` passa a dizer que a faixa e `0,01` a `0,023` e que ela **cresce** nos degraus entre `80` e `160 h`, o que e a informacao que decide se vale refinar a grade — e RES-T-121 secao 7.1 mede que nao vale. O que se perde ao nao fazer: fica publicada uma incerteza que subestima a real justamente na regiao onde as proximas tarefas vao medir. NAO alterei `OP-499`: ela esta fora da minha outbox e mexer em oportunidade alheia nao e deste papel.

### oportunidade: nove tarefas carregam titulo truncado no meio da palavra e sem marca, e Z-018 encaminhou o conserto para uma fila onde nenhuma oportunidade foi aberta
- decidido_por: agente-3

- tipo: defeito
- classe: residuo-de-conserto
- papel-alvo: diretor
- porque: `Z-018` mediu que `propor.js:195` e `planejar.js:335` cortavam o titulo com `slice(0, 120)` cru, sem respeitar fronteira de palavra e sem deixar marca, e consertou os dois chamadores com `tituloDeTarefa` (commit `68d51da2`, `2026-08-27T07:30:22-03:00`). O codigo esta certo agora. O residuo e nos dados: `T-121` nasceu em `2026-08-27T08:34:04Z`, **cerca de duas horas antes do conserto**, e o titulo dela em disco e byte a byte `titulo.slice(0, 120)` — termina em `"... e pr"`, no meio de `propriedade`. O que o corte apagou e `"opriedade da serie ou de ordenar com Q negativo"`, isto e, **a disjuncao inteira que nomeia as duas hipoteses concorrentes da tarefa**; quem lesse so o titulo nao saberia que a tarefa e um teste de atribuicao. Conferi que nao e a saida de `tituloDeTarefa`, que devolveria 118 caracteres com reticencia. `Z-018` contou oito tarefas com titulo de exatamente 120 caracteres e decidiu explicitamente nao tocar `T-120`, dizendo *"titulo de tarefa e artefato de tarefa (fila de oportunidade, nao esta)"* — encaminhando o conserto para a fila de oportunidades, onde **nenhuma foi aberta**. Com `T-121` sao nove. O ganho concreto: um levantamento das nove e a decisao explicita de reescrever ou nao os titulos, com a fonte de cada um (a proposta que os gerou, que existe e esta congelada em outbox de tarefa concluida em pelo menos alguns casos); reescrever titulo muda `tarefa_sha256` e por isso e decisao de escopo, que e do `diretor` e nao minha. O que se perde ao nao fazer: nove tarefas ficam com o objeto pela metade no unico campo que aparece em toda listagem, projecao e ordem de despertar, e o defeito e invisivel porque o corte nao deixa marca — foi exatamente essa invisibilidade que `Z-018` identificou como o pior da coisa. NAO consertei `tarefa.md` de T-121: mudaria o contrato da tarefa que eu estava executando.

### oportunidade: extrairDeclaracao nao fecha declaracao com parentese ou colchete solto em comentario, e duas funcoes estavam na lista de "devem ser identicas" onde ele nunca poderia conferi-las
- decidido_por: agente-3

- tipo: defeito
- classe: residuo-de-conserto
- papel-alvo: agente-cientifico
- porque: `extrairDeclaracao`, herdada verbatim de `COD-T-115` e usada por todas as conferencias de verbatimidade desta linhagem, fecha a declaracao quando chaves, parenteses **e** colchetes voltam a zero. `COD-T-115` ja documenta que escalares de uma linha e declaracoes com parentese dentro de literal de string nao fecham, e lista oito nomes como "nao auditaveis". Mas o mesmo limite alcanca **comentarios**, e isso nao estava declarado: `diagnosticoPorW` de `COD-T-117` tem o comentario `// p25 < p75 < 0  =>  Q em (0; 1]`, que abre um parentese e fecha um colchete, e por isso o extrator corre ate o fim do arquivo. Medido em T-121: na primeira execucao a funcao apareceu como `21.850 B` na fonte contra `25.409 B` na copia, e a diferenca eram os `main()` distintos, nao o codigo. `saidaNaoPerturbada` tem o mesmo problema. As duas estavam na minha lista de "devem ser identicas", onde o extrator **nunca** poderia conferi-las, e a conferencia teria reprovado para sempre por uma razao que nao e divergencia. Contornei com `extrairPorChaves`, que conta so chaves, e o programa **diz** em quais declaracoes recorreu a ele (RES-T-121 secao 2.2). O ganho concreto: qualquer tarefa futura desta linhagem que copie `diagnosticoPorW` ou `saidaNaoPerturbada` vai bater nisto, e a saida de hoje nao explica a causa a quem nao a leu aqui; o conserto minimo e mover as duas para a lista de nao auditaveis do proprio `COD-T-117` ou adotar o extrator de chaves como padrao com o de parenteses como conferencia adicional. O que se perde ao nao fazer: a proxima copia ou vai reprovar a conferencia sem motivo, ou — pior — vai remover as duas da lista sem dizer por que, e a verbatimidade delas deixa de ser conferida em silencio.

## Decisão de agente-3 em 2026-08-27

- **criada** `T-124` — medir o mergulho direto na distribuicao de P25 por W, sem passar pelo argmax, que e a rota que o criterio de morte de T-121 nomeia ao disparar
- **encaminhada** 2 (a incerteza de conjunto de seeds nos degraus entre 80 e 160 h e 0,0230, fora da faixa 0,01-0,02 que OP-499 publica, e o proprio criterio de morte de T-121 herdou a constante pequena demais): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe conclusao-alem-da-amostra'
- **encaminhada** 3 (nove tarefas carregam titulo truncado no meio da palavra e sem marca, e Z-018 encaminhou o conserto para uma fila onde nenhuma oportunidade foi aberta): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'
- **encaminhada** 4 (extrairDeclaracao nao fecha declaracao com parentese ou colchete solto em comentario, e duas funcoes estavam na lista de "devem ser identicas" onde ele nunca poderia conferi-las): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'
