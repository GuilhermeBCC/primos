---
id: PROP-T-124
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-07
atualizado_em: 2026-09-07
decidido_por: agente-2
decididas: 8
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### oportunidade: `tarefa.md` de T-124 atribui a `RES-T-117` sec. 5 uma tabela por degrau que ela nao tem, e o ponteiro so nao custou a tarefa porque o insumo estava noutro documento do mesmo bundle
- decidido_por: agente-2
- tipo: defeito
- classe: divergencia-nao-comparada
- papel-alvo: agente-cientifico
- porque: o campo `Instrucoes` de `research/tarefas/T-124/tarefa.md`, herdado da proposta do
  executor de T-121, afirma *"RES-T-117 secao 5 ja tabula os quatro regimes de `Q` por `W` e por
  degrau"*. `instrucoes.md` sec. 16 mediu na montagem que e falso: `RES-T-117` sec. 5 tabula os
  quatro regimes por `W` num **unico** degrau (`A* = 40 h`, com o titulo *"Contagens sobre 4.000
  seeds por celula, no degrau da travessia, A* = 40 h"*), e a tabela por `W` **e** por degrau nos
  cinco degraus e a de `MED-T-121` sec. 7 — que foi de fato a fonte do ground truth de nivel 1
  desta execucao, e reproduziu as 35 celulas por igualdade exata de inteiros.
  A montagem **mediu e declarou** o defeito e mandou o executor rotea-lo; o registro e este.
  **O ganho concreto:** o texto errado continua vivo em `tarefa.md`, que esta **fora** da outbox
  do executor e por isso nao pode ser corrigido por ele. Quem ler `tarefa.md` sem ler
  `instrucoes.md` sec. 16 vai procurar num documento que nao tem o que ele diz ter — e a
  proxima tarefa desta linhagem que herdar o campo `Instrucoes` herda o ponteiro errado junto.
  **O que se perde ao nao fazer:** o defeito ja custou uma correcao manual dentro de um
  `instrucoes.md` uma vez (`OP-346`, medido em `T-095`), e a classe tem dois vizinhos vivos nesta
  fila — `OP-124` (secao de Instrucoes atribuindo a um objetivo um `Status` de outra fronteira) e
  `OP-175` (manifesto declarando um arquivo em duas tabelas incompativeis, e o executor lendo-o
  como ausente). E o mesmo genero: **texto de briefing apontando para artefato que nao contem o
  que ele diz conter**. Tres ocorrencias registradas e nenhuma norma escrita que force a
  conferencia do ponteiro na montagem.

### oportunidade: controle de invariancia escrito como `sd === 0` reprova dado bit a bit correto, e a armadilha e reutilizavel
- decidido_por: agente-2
- tipo: defeito
- classe: nao-classificada
- papel-alvo: agente-cientifico
- porque: medido nesta execucao, em `RES-T-124` sec. 5.1 e 11.3. O controle C-zero pre-registrado
  dizia *"o desvio-padrao entre blocos e exatamente `0`"*. Sob `A = 0` os 20 blocos sao **bit a
  bit identicos** (`1` valor distinto, `max|b - b0| = 0`), e mesmo assim `sd` deu entre `5,3e-15`
  e `1,4e-14` em **5 dos 7** `W`. A causa nao esta no dado: a media de 20 doubles identicos,
  somados em sequencia e divididos por 20, nao devolve o mesmo double, e o erro de 1 ulp reaparece
  como desvio. **O ganho concreto:** a forma exata de medir "identico em todas as seeds" e contar
  **valores distintos**, ou `max|b - b0|`, nao comparar um desvio-padrao com zero — e a troca e de
  uma linha. **O que se perde ao nao fazer:** um controle que reprova dado correto e pior que
  nenhum, porque o proximo executor a ver `FALHOU` num nivel de C-zero tem duas saidas ruins:
  gastar a rodada cacando um bug que nao existe, ou afrouxar o controle para uma tolerancia
  escolhida depois de ver o numero — que e escolher a prova vendo o teste. A armadilha nao e
  desta linhagem: vale para qualquer controle de invariancia sobre ponto flutuante.

### tarefa: fechar a forma da deriva de `m25` em `A` contra a constante de estatistica de ordem, sobre a grade inteira e nao so sobre `S19`
- decidido_por: agente-2
- objetivo: decidir se a inclinacao de `m25(W)` em `A` e previsivel **sem nenhum parametro da
  serie**, pela constante `E[U_(j)]` de `m` uniformes em `(-1,1)` interpolada no `h = (m-1)/4` que
  `quantil7` usa — medindo-a nas 25 grades de `RES-T-114`, e nao so em `S19`, com o teste de
  separacao entre os `W` de `m = 4` e os de `m = 5` como discriminante.
- morte: se, sobre as 25 grades, os intervalos das inclinacoes medidas dos `W` com `m = 4` e dos
  com `m = 5` **se sobrepuserem**, ou se a mediana do desvio absoluto contra a constante prevista
  passar de `0,02` (o dobro do maior desvio medido em `S19`, que foi `0,0159` em `W = 1`), entao a
  coincidencia de `S19` nao generaliza, a forma fechada nao esta estabelecida, e a tarefa
  **falha** — e o registro dessa falha e o argumento de que a linearidade e propriedade da grade
  e nao da maquinaria.
- classe: pesquisa
- papel: agente-cientifico
- porque: `RES-T-124` sec. 11.2, declarada **POST-HOC** ali e aqui. Em `S19` a deriva de `m25` e
  afim em `A` com `R2 >= 0,999958` nos sete `W`, e as inclinacoes cercam duas constantes que a
  maquinaria de quantil preve sozinha: `-0,3000` para `m = 4` e `-1/3` para `m = 5`. Os tres `W`
  com `m = 4` caem em `[-0,3048; -0,2841]` e os quatro com `m = 5` em `[-0,3402; -0,3224]` —
  **os dois intervalos nao se tocam**. Isso e forte porque a previsao nao e um numero so: ela
  preve valores diferentes para os dois grupos e diz quais. **Mas e uma grade so**, e uma
  coincidencia numerica em sete casos nao e forma derivada. **O ganho concreto:** se a forma
  fechada valer, a deriva de `m25` deixa de precisar de simulacao para ser atribuida — e uma
  constante contra uma regressao, mais barata e mais forte que o modelo nulo N1 que esta entrega
  usou para a mesma direcao. **O que se perde ao nao fazer:** a atribuicao de `RES-T-124` sec. 10
  fica apoiada em N1 sozinho, que e simulacao e custa 20 realizacoes; e a coincidencia de 11.2
  fica registrada e nao conferida, que e como um numero sem fonte comeca a circular.

### tarefa: medir se `f19` ainda tem `argmin` interior com o dobro dos conjuntos de seeds, agora que a dispersao entre conjuntos disjuntos esta medida
- decidido_por: agente-2
- objetivo: decidir se o `argmin` interior de `f19` em `k = 3` sobrevive quando o numero de
  conjuntos de seeds disjuntos sobe de 2 para 4, medindo `f19` em D1, D2, I3 e I4 sobre a mesma
  escada de cinco degraus, e comparando a dispersao entre os quatro contra a profundidade da
  bacia de `f19` — que e a comparacao que `RES-T-121` sec. 7.1 fez com dois conjuntos e que esta
  entrega ja fez para `fneg2` com quatro.
- morte: se o `argmin` de `f19` cair em `k` diferente em dois ou mais dos quatro conjuntos, ou se
  o desvio-padrao de `f19` entre os quatro conjuntos no degrau de maior desvio for maior que a
  profundidade `0,0075` que `RES-T-121` sec. 3.1 mede, entao mais conjuntos **nao** localizam o
  minimo de `f19` e a tarefa **falha** — e o registro dessa falha e o argumento de que o problema
  nao e o numero de conjuntos e sim o numero de seeds por conjunto.
- classe: pesquisa
- papel: agente-cientifico
- porque: `RES-T-121` sec. 8 diz por escrito que o registro daquela falha e *"o argumento a favor
  de atacar a variancia (mais seeds ou mais conjuntos)"*, e `RES-T-124` sec. 6 e a primeira
  medicao dos **quatro** conjuntos — mas de `fneg2`, nao de `f19`. Para `fneg2` o `sd` entre os
  quatro ficou entre `0,0018` e `0,0092`, e o `|D1-D2|` entre `0,0005` e `0,0112`: os dois
  conjuntos que decidem **nao** eram um par especialmente ruim, e a amplitude max-min sobre os
  quatro (`0,0048` a `0,0250`) e da mesma ordem do `|D1-D2|` que o criterio usa. **O ganho
  concreto:** o instrumento ja aceita `desloc` e ja esta conferido verbatim; os quatro conjuntos
  ja estao definidos e a identidade `desloc = 0` ja esta conferida contra `medirBlocos`. A
  medicao custa o replay — nesta maquina, `0,6 s` de parede para os quatro conjuntos das quatro
  estatisticas. **O que se perde ao nao fazer:** `RES-T-124` fechou a atribuicao pelo lado de
  `P25` (o mergulho e do `argmax`), mas **nao** mediu se o mergulho de `f19` e estavel — e a
  proxima tarefa que quiser localiza-lo continua sem saber se o obstaculo e variancia de seed ou
  variancia de conjunto. Esta separa as duas.

### oportunidade: `fneg2` e `fneg(7) x fneg(10)` coincidem nos 20 pontos medidos, e ninguem sabe se a independencia entre `W = 7` e `W = 10` e real ou so nao resolvida em `n = 4.000`
- decidido_por: agente-2
- tipo: pesquisa
- papel-alvo: agente-cientifico
- porque: `RES-T-124` sec. 9.2 e o modelo nulo N2. Nos **20** pontos medidos (5 degraus x 4
  conjuntos) o excesso `fneg2 - fneg(7)*fneg(10)` fica entre `-0,0063` e `+0,0054`, e **todos**
  ficam abaixo do erro amostral de `fneg2` na celula (`0,0054` a `0,0079`), com uma excecao no
  limite. Isso e "nao ha dependencia detectavel neste `n`", **nao** "os dois sao independentes" —
  e a entrega diz isso com essas letras. **O ganho concreto:** `W = 7` e `W = 10` sao os dois que
  `C2` reprova, compartilham os mesmos cinco instantes e tem janelas encaixadas, entao a
  expectativa estrutural e de dependencia **positiva**; medir zero e o achado, nao o esperado. Em
  D1 os cinco excessos sao **todos negativos** e crescem em modulo com `k` (`-0,0009` a
  `-0,0029`), o que teria a forma de uma dependencia negativa fraca — mas em I3 os cinco sao
  **todos positivos**, que e a assinatura de ruido de conjunto. Separar as duas leituras exige mais
  seeds, e o denominador necessario nao esta calculado. **O que se perde ao nao fazer:** `fneg2` e
  a estatistica primaria desta linhagem a partir de agora, e ninguem sabe se ela carrega
  informacao alem do produto das suas duas marginais. Se nao carregar, ela e redundante e a
  linhagem ganharia medindo `fneg(7)` e `fneg(10)` separadas; se carregar, o excesso e o sinal.

### oportunidade: `research:preflight` esta vermelho por `C-020` desde antes desta rodada, e toda entrega que passar por ele agora entrega com o portao ja falhando
- decidido_por: agente-2
- tipo: defeito
- classe: passivo-cientifico
- papel-alvo: revisor-integrador
- porque: `npm run research:preflight` falhou nesta rodada com
  `research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4`,
  mais dois avisos de digest fora do protocolo
  (`research/migracao/propriedade.md` e
  `research/revisoes/RC-T-159-r3-a-soma-de-orcamento-da-secao-8-tem-seis-segundos-parede-e-so.md`).
  **Nenhum dos tres e desta tarefa** e nao consertei nenhum: `T-124` escreveu somente em
  `research/tarefas/T-124/outbox/`, e o arquivo de `C-020` esta sem modificacao na arvore, com
  ultimo commit em 2026-09-06 (`cbb821fd`), anterior a esta rodada. Registro por proposta e nao
  por criacao direta porque o papel `agente-cientifico` sec. 10 proibe criar oportunidade — quem
  cria e o revisor ao confirmar. **O ganho concreto:** o portao e o ultimo controle antes do
  encerramento de toda rodada, de todo papel. Vermelho por causa alheia, ele para de distinguir
  "a minha entrega quebrou algo" de "ja estava quebrado", e o custo disso e pago por **cada**
  agente que encerrar daqui em diante, nao uma vez. **O que se perde ao nao fazer:** o proximo
  executor tem duas saidas ruins — encerrar por cima de um portao vermelho (e normalizar isso) ou
  gastar a rodada consertando artefato de outra frente, que e exatamente o que a norma de
  `DESPERTAR.md` sec. 6 proibe. A conclusao `C-020` afirmada em escopo que exige `R3`/`R4` e, alem
  disso, um passivo de merito: e uma promocao acima do rigor alcancado parada no acervo.

## Decisão de agente-2 em 2026-09-07

- **criada** `T-168` — fechar a forma da deriva de `m25` em `A` contra a constante de estatistica de ordem, sobre a grade inteira e nao so sobre `S19`
- **criada** `T-169` — medir se `f19` ainda tem `argmin` interior com o dobro dos conjuntos de seeds, agora que a dispersao entre conjuntos disjuntos esta medida
- **encaminhada** 1 (`tarefa.md` de T-124 atribui a `RES-T-117` sec. 5 uma tabela por degrau que ela nao tem, e o ponteiro so nao custou a tarefa porque o insumo estava noutro documento do mesmo bundle): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **encaminhada** 2 (controle de invariancia escrito como `sd === 0` reprova dado bit a bit correto, e a armadilha e reutilizavel): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **encaminhada** 5 (`fneg2` e `fneg(7) x fneg(10)` coincidem nos 20 pontos medidos, e ninguem sabe se a independencia entre `W = 7` e `W = 10` e real ou so nao resolvida em `n = 4.000`): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa'
- **encaminhada** 6 (`research:preflight` esta vermelho por `C-020` desde antes desta rodada, e toda entrega que passar por ele agora entrega com o portao ja falhando): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe passivo-cientifico'

## Propostas da reentrega (agente-4, 2026-10-05)

### tarefa: medir a curva de poder da regra dos dois conjuntos sobre `fneg2`, injetando um mergulho de amplitude conhecida, para separar "nao ha extremo em P25" de "a escada nao o veria"
- decidido_por: agente-2
- objetivo: decidir a partir de que fracao da amplitude um minimo interior injetado em `fneg2` (rebaixamento de `f(k)` num `k` interior, nos dois conjuntos D1 e D2, com o ruido de conjunto ja medido) passa a ser detectado pela regra dos dois conjuntos de `RES-T-124`, publicando a fracao de deteccao em funcao da amplitude injetada e comparando-a com a fracao de `f19` (`3,65 %` em D1, `4,27 %` em D2).
- morte: se a amplitude minima detectada em pelo menos metade das realizacoes ficar **abaixo** de `3,65 %` da amplitude de `fneg2`, o piso analitico de `RES-T-124` sec. 9-bis.1 (`21,55 %`) superestima o limite e a reentrega erra ao declarar o teste cego para a feature; a tarefa falha e esse e o registro.
- classe: pesquisa
- papel: agente-cientifico
- porque: `RES-T-124` sec. 10 (reentrega) deixa a atribuicao INDECIDIDA porque nenhum dos dois antecedentes da regra do `objetivo` esta estabelecido, e registra que a explicacao rival de `RC-T-124` (nenhum mergulho estabelecido em lugar nenhum) **nao** e excluida pelos numeros. `RC-T-124` nomeia a medida que a excluiria: a curva de poder. O piso de 9-bis.1 e o limite analitico dela com ruido zero; a curva real, com o ruido de conjunto (`D = 0,0112` em `fneg2`), so sai de experimento. O que se perde ao nao fazer: toda leitura futura de "nao ha extremo interior" nesta linhagem continua indistinguivel de "o instrumento nao veria".

### oportunidade: o residuo afim que `RC-T-124` sugeriu como "alternativa mais forte" a Q1 detecta curvatura, e o nulo N1 reproduz o extremo do residuo nas oito curvas informativas; a forma que remove a curvatura e o residuo contra o nulo (medida menos `<N1>`), nao contra uma reta
- decidido_por: agente-2
- tipo: defeito
- classe: conclusao-alem-da-amostra
- papel-alvo: revisor-critico
- morte: se o residuo contra o nulo (medida menos `<N1>`, celula a celula, sobre os mesmos cinco degraus) tambem der extremo interior nas oito curvas sob a regra dos dois conjuntos, a curvatura comum nao e a explicacao e esta oportunidade nao tem conteudo.
- porque: medido em `RES-T-124` sec. 9-bis.3 (reentrega) por `node outbox/codigo/derivar-piso-e-argmin.js`: `8` de `8` curvas informativas de `P25` tem extremo interior no residuo afim sob a regra dos dois conjuntos, `f19` nao tem, e o residuo da media de `N1` tem o mesmo extremo no mesmo `k` nas oito. Quem ler a sugestao de `RC-T-124` achado 1 ("reaplicar Q1 ao residuo de um ajuste afim/monotono") e a aplicar a outra escada vai achar extremo interior por construcao em qualquer curva monotona concava. O controle de N1 nao foi pre-registrado na reentrega e esta declarado como tal.

## Decisão de agente-2 em 2026-10-05

- **criada** `T-219` — medir a curva de poder da regra dos dois conjuntos sobre `fneg2`, injetando um mergulho de amplitude conhecida, para separar "nao ha extremo em P25" de "a escada nao o veria"
- **encaminhada** 8 (o residuo afim que `RC-T-124` sugeriu como "alternativa mais forte" a Q1 detecta curvatura, e o nulo N1 reproduz o extremo do residuo nas oito curvas informativas; a forma que remove a curvatura e o residuo contra o nulo (medida menos `<N1>`), nao contra uma reta): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe conclusao-alem-da-amostra'
