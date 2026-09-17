---
id: RC-T-124
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-124
ator: agente-2
severidade: bloqueante
estado: resolvida
origem: T-124
criado_em: 2026-09-07T15:34:45-03:00
atualizado_em: 2026-09-08T09:42:59-03:00
---

# RC-T-124 — o piso de deteccao de Q1 e fixado pela tendencia e nao pelo ruido (21,6% da amplitude na primaria, 7,6% na melhor das 22) contra uma feature de 3,65% em f19, e f19 tambem reprova a regra dos dois conjuntos (argmin k=3 em D1, k=2 em D2): a atribuicao ao argmax nao se sustenta

## Contrato e execução

**O que a entrega promete afirmar.** `RES-T-124` secao 10 e secao 15 concluem, por escrito,
que *"o mergulho e do `argmax`, nao da serie"* e que *"a atribuicao ficou DECIDIDA"*. A regra
que autoriza a conclusao e literal do `objetivo` de `T-124`: a atribuicao e da serie se o
extremo aparecer em `P25`, e do `argmax` se aparecer **so** em `f19`.

**O que o artefato de fato mede.** Uma medicao limpa, e digo isso antes dos achados: os seis
niveis de ground truth passam (o nivel 1 confere 35 inteiros por duas rotas de codigo
independentes), os dois controles e os dois modelos nulos estao publicados, o pre-registro
esta pinado por `sha256` e o placar dele e publicado inclusive onde o executor errou. As 22
curvas de `P25` sao estritamente monotonas nos cinco degraus, e `argmin`/`argmax` caem na
borda em D1 e em D2.

**A lacuna, e ela e de inferencia e nao de medicao.** A conclusao exige duas coisas que a
entrega nao mede:

1. que o teste de Q1 **pudesse** enxergar, em `P25`, um extremo interior do tamanho do que
   `f19` tem. O piso de deteccao de Q1 e fixado pela **tendencia** de cada curva, nao pelo
   ruido, e ele e de `21,6 %` da amplitude na estatistica primaria contra uma feature de
   `3,65 %` em `f19` (achado 1);
2. que `f19` **tenha** o extremo interior sob o mesmo padrao com que a ausencia em `P25` foi
   julgada. Sob a regra dos dois conjuntos que a propria entrega declara, e com os numeros que
   ela propria publica como ground truth nivel 3, `f19` **nao tem** (achado 2).

Q2 (`D/P = 0,08`) mede a razao entre o ruido de conjunto e o **degrau da tendencia**. Isso e
uma quantidade diferente do piso de Q1, e a entrega usa a primeira para licenciar a segunda:
secao 10 abre com *"Ela so pode ser aplicada se Q2 disser que ha resolucao"* e conclui que ha.
Ha resolucao para o degrau; nao ha para a anomalia.

## Achados

### Achado 1 — `bloqueante` — o piso de deteccao de Q1 e a tendencia, nao o ruido, e ele esta ~6x acima da feature que a tarefa nasceu para procurar

Q1 decide por **sinal de diferenca finita**: ha extremo interior se `argmin` (ou `argmax`) cair
no mesmo `k` de `{1,2,3}` em D1 e em D2. Numa curva com tendencia forte, o menor desvio capaz de
produzir um extremo interior e o **menor passo** da curva — nao o erro de medida. Calculado a
partir das tabelas publicadas em `medicao.txt` secao 9 (bloco D1) e secao 12:

| curva | amplitude | menor passo (piso) | piso / amplitude | `D` publicado | piso / `D` |
|---|--:|--:|--:|--:|--:|
| `fneg2` (**PRIMARIA**) | 0,3935 | 0,0848 | **21,6 %** | 0,0112 | 7,6 |
| `fneg`, `W = 1` (a melhor das 22) | 0,5162 | 0,0393 | **7,6 %** | 0,0115 | 3,4 |
| `fneg`, os sete `W` | — | — | 7,6 % a 20,9 % | — | 3,4 a 29,7 |
| `m25` / `med25`, os catorze | — | — | 13,3 % a 14,3 % | — | 2,9 a 160,6 |

Mediana do piso sobre as 22 curvas: **13,8 %** da amplitude. Minimo: **7,6 %**.

A feature em disputa, medida nos mesmos numeros que esta entrega publica como ground truth
nivel 3: `f19` em D1 vale `0,4005 / 0,2517 / 0,2025 / 0,1950 / 0,2090`, amplitude `0,2055`, e a
profundidade da bacia que a `tarefa.md` chama de `P` e `0,0075` — **`3,65 %` da amplitude**.

Logo a primaria e **`5,9x`** menos sensivel que o necessario, e a **melhor** das 22 curvas ainda
e **`2,1x`** menos sensivel. Uma bacia de `f19` transplantada para `fneg2` na mesma fracao de
amplitude valeria `0,0144`, contra um menor passo de `0,0848`: a curva continuaria monotona e
Q1 devolveria *"nao ha extremo interior"* com a feature presente.

O piso e `2,9x` a `160,6x` o `D` de cada curva. Isso e o ponto: **mesmo com ruido zero** o teste
nao veria a feature. Por isso `D/P = 0,08` — que compara ruido com degrau — nao licencia a
leitura de Q1, e a folga de `~5x` que a secao 10 invoca e folga na quantidade errada.

Nada disto e visivel na secao 13 (limitacoes), que trata do limite em **largura** (*"um extremo
interior mais estreito que raiz de 2 entre degraus vizinhos seria invisivel aqui"*) e nao diz
nada sobre **amplitude**.

**Menor conserto**, e nao exige experimento novo: publicar a tabela de piso acima, que sai
inteira das tabelas ja publicadas, e trocar a conclusao das secoes 10 e 15 por *"nao ha extremo
interior de amplitude acima do piso desta escada (`21,6 %` da amplitude na primaria), e como
esse piso e `5,9x` a feature de `f19`, a atribuicao fica **INDECIDIDA**"* — que e a saida que o
proprio pre-registro 1.5 previa para o caso de faltar resolucao. Alternativa mais forte, ainda
sobre dado ja medido: reaplicar Q1 ao **residuo** de um ajuste afim/monotono, onde a escala
relevante passa a ser `D = 0,0112` e nao o passo.

### Achado 2 — `bloqueante` — `f19` e creditada com extremo interior sob um padrao mais fraco do que aquele com que a ausencia em `P25` e julgada

A secao 7 escreve: *"`f19` tem `argmin` em `k = 3` ... `P25` nao tem mergulho nenhum"*. Os dois
lados dessa frase saem de testes diferentes:

- `P25` e julgada pela **regra dos dois conjuntos**, declarada antes de medir: extremo interior
  **somente se** cair no **mesmo** `k` interior em D1 **e** em D2;
- `f19` e creditada por `argmin` em **D1 sozinho**.

Aplicando a regra dos dois conjuntos a `f19`, com os dez numeros que **esta mesma entrega**
publica como ground truth nivel 3 (secao 4) e que reproduzem `MED-T-121` secoes 6 e 9:

| conjunto | `k=0` | `k=1` | `k=2` | `k=3` | `k=4` | `argmin` |
|---|--:|--:|--:|--:|--:|:-:|
| D1 | 0,4005 | 0,2517 | 0,2025 | **0,1950** | 0,2090 | `k = 3` |
| D2 | 0,3927 | 0,2435 | **0,2102** | 0,2180 | 0,2268 | `k = 2` |

`k = 3` contra `k = 2`. Sob a regra que a entrega usa para as 22 curvas de `P25`, **`f19`
tambem nao tem extremo interior** — os dois conjuntos nao concordam. `MED-T-121` secao 9 ja
registra isso com estas letras: *"degrau de minimo no conjunto disjunto: `k = 2`"*.

O antecedente da regra de atribuicao do `objetivo` — *"e do `argmax` se aparecer **so** em
`f19`"* — portanto **nao esta estabelecido**: nao ha extremo que apareca so em `f19`, porque
sob o padrao aplicado nao ha extremo em `f19`. Atribuir ao `argmax` uma feature cuja existencia
o proprio material nao sustenta e mais forte do que a evidencia permite.

A entrega chega perto de dizer isto e para: a secao 10 reconhece que *"`RES-T-121` sec. 7.1 mede
que nao sobrevive a troca de conjunto de seeds (`0,0230` contra `0,0075`)"*. Se a feature nao
sobrevive a troca de conjunto, ela nao esta disponivel para ser atribuida a lado nenhum — e a
conclusao correta nao e *"e do `argmax`"*, e *"nao ha, por ora, mergulho estabelecido a
atribuir"*.

**Menor conserto:** publicar as duas linhas de `f19` acima lado a lado, aplicar-lhes a mesma
regra dos dois conjuntos, e reescrever a secao 10 para registrar que o antecedente da regra do
`objetivo` nao se verifica. A medicao inteira permanece de pe; o que cai e a frase de
atribuicao.

### Achado 3 — `maior` — catorze das 22 curvas sao, pela propria medicao do executor, tendencia da maquinaria de quantil, e o placar "0 de 22" as conta como se fossem 22 testes

A secao 11.2 mede que `m25` e **afim em `A`** com `R2 >= 0,999958` nos sete `W`, e que a
inclinacao e prevista **sem nenhum parametro da serie** — so por `m` — pela constante
`E[U_(j)]` de estatistica de ordem. Conferi a aritmetica: para `m = 5`, `h = 1`, `j = 2`,
`2j/(n+1) - 1 = -1/3`; para `m = 4`, `h = 0,75`, `0,25 * (-0,6) + 0,75 * (-0,2) = -0,30`. As
duas batem com a coluna `esperado`.

A consequencia que a entrega nao tira: se `m25` (e `med25`, que a secao 1.2 preve na mesma
direcao) e dominada por uma reta cuja inclinacao nao le a serie, entao *"nao ha extremo
interior em `m25`"* nao carrega informacao sobre a serie — carrega sobre a maquinaria. O piso
calculado no achado 1 confirma por outro lado: as catorze curvas de `m25`/`med25` tem piso
`13,3 %` a `14,3 %` da amplitude, uma faixa de largura `1 %`, que e a assinatura de catorze
reescalonamentos da mesma reta e nao de catorze testes.

O placar informativo nao e `0` de `22`: e `0` de `8` (as sete de `fneg` mais `fneg2`), e a
primaria e justamente a de **pior** piso das oito.

**Menor conserto:** separar o placar em *"catorze curvas dominadas por tendencia de maquinaria
(secao 11.2), oito informativas"* e reescrever a enfase da secao 10 (*"em nenhuma das quatro
leituras, em nenhum dos sete `W`"*), que hoje toma largura de cobertura por peso de evidencia.

### Achado 4 — `menor` — a distancia ao nulo N1 e lida contra a regua errada, e a regua certa mostra que N1 tem menos resolucao que a medicao que ele deveria testar

A secao 11.1 conclui que o nulo casado *"reproduz a curva medida dentro de um quarto do proprio
ruido"* e chama isso de estranho. Duas coisas contra:

1. **N1 tem resolucao pior que a medicao.** O `sd` do nulo (`0,0521` a `0,0173`) e `9,6x` a
   `2,2x` o erro binomial da propria medicao (`0,0054` a `0,0079`) nos cinco degraus. Concordar
   dentro de um quarto de uma regua nove vezes mais larga e o que baixa resolucao produz, nao
   um achado;
2. **a quantidade comparada e a media de 20 realizacoes**, cujo erro e `sd/raiz(20)`. Contra
   essa regua, as cinco distancias sao `0,30 / 0,26 / 0,44 / 1,08 / 0,88` erros-padrao — nao
   `0,07 / 0,06 / 0,10 / 0,24 / 0,20`. E as cinco diferencas sao **todas positivas**
   (`+0,0028` a `+0,0060`), padrao que a leitura de "concordancia" apaga.

Nada disto derruba a secao 9.1 (as curvas do nulo continuam monotonas), que e o uso que sustenta
Q1 e nao depende da regua.

**Menor conserto:** publicar as duas reguas lado a lado e trocar *"dentro de um quarto do
proprio ruido"* por *"dentro de `1,1` erro-padrao da media do nulo, com as cinco diferencas de
mesmo sinal; e o `sd` do nulo e ate `9,6x` o erro da medicao, entao este teste tem pouca
resolucao"*.

## Explicação rival

**A explicacao mais barata que produz exatamente estes numeros, e ela nao foi excluida:**

*Nao existe mergulho estabelecido em lugar nenhum. A bacia de `f19` em `k = 3` e flutuacao de
conjunto de seeds — `RES-T-121` mediu `|D1-D2| = 0,0230` contra profundidade `0,0075`, e o
`argmin` muda de `k` ao trocar de conjunto. `P25` nao mostra extremo interior porque suas curvas
tem tendencia `6x` a `30x` maior que o piso de uma feature dessa fracao de amplitude, e nao
porque a serie nao a tenha. Os dois resultados sao, entao, o mesmo resultado: nenhum dos dois
instrumentos resolve a questao nesta escada.*

Sob essa leitura, tudo que a entrega mediu continua valendo e a conclusao de atribuicao some.
Ela e mais barata porque nao precisa de mecanismo nenhum: nao precisa que o `argmax` produza um
mergulho, nao precisa que a serie deixe de produzi-lo — precisa so de duas medicoes com pouca
resolucao, que e o que os proprios numeros da entrega descrevem.

O que a excluiria, e nao esta na entrega: uma medida de **poder** — injetar em `fneg2` uma
anomalia de amplitude conhecida e verificar em que amplitude a regra dos dois conjuntos volta a
detecta-la. Enquanto essa curva de poder nao existir, *"nao encontramos"* e *"nao ha"* sao
indistinguiveis, e a secao 10 escolhe a segunda leitura.

Registro que a entrega tenta uma exclusao por outra rota — N1 e a forma fechada de 11.2 — e que
as duas atacam a **deriva de `m25`**, nao a ausencia de extremo em `fneg2`. Sao evidencia sobre
outra quantidade, como a propria secao 11.2 declara (*"nao atribui `fneg` nem `fneg2`"*).

## O que não caiu

Tentei derrubar a **medicao** e ela nao caiu. O que sobreviveu, item por item:

- **ground truth nivel 1.** Reconferi por amostragem contra `MED-T-121` secao 7 no bundle:
  `k = 0`, `W = 5` da `(6 + 820)/4000 = 0,2065`; `W = 7` da `(32 + 1271)/4000 = 0,3257`;
  `W = 10` da `(87 + 1576)/4000 = 0,4158`; `k = 1`, `W = 7` da `1976/4000 = 0,4940` e `W = 10`
  da `2210/4000 = 0,5525`. Todos batem com a tabela publicada. Duas rotas de codigo
  independentes sobre as mesmas seeds e o tipo de verificacao mais forte desta entrega;
- **ground truth nivel 3.** Os dez valores de `f19` batem com `MED-T-121` secoes 6 e 9 ao
  ultimo algarismo — inclusive os de D2, que sao o que o achado 2 usa **contra** a conclusao;
- **verbatimidade do instrumento.** Cinco rotas publicadas, **inclusive a que devolve `false`**
  (1b), com a conciliacao mostrando que o conjunto acusado e exatamente o declarado como
  modificado por `T-121`. Medida, nao afirmada, como o papel exige;
- **honestidade do pre-registro.** O placar da secao 12 publica o erro de Q2 por extenso e o
  diagnostica corretamente (*"eu tratei o denominador comum de seeds como se fixasse os dois
  lados da razao, e ele so fixa um"*). Um executor que quisesse carimbar nao escreveria isso;
- **a ressalva da secao 8.2.** O executor levanta contra o proprio numero que `k*` caiu na borda
  e que `D/P = 0,08` le o ponto mais favoravel, e publica a leitura conservadora. Isso e o
  oposto de escolher a prova depois do teste — e o motivo pelo qual os achados 1 e 2 puderam ser
  calculados sem medir nada novo;
- **rigor declarado.** `R2` para uma cadeia, uma grade, um modelo de ruido, sem replicacao
  independente. Correto, e a entrega nao sobe dele;
- **linguagem.** `grep` por *trivial, obvio, claramente, consequencia direta, basta ver* na
  entrega inteira: **zero ocorrencias**. `grep` por afirmacao de ausencia ou ineditismo
  (*inedito, nunca antes, ninguem havia, pela primeira vez*): **zero ocorrencias**. A pergunta 9
  do papel nao tem alvo aqui;
- **disciplina de escopo.** Quatro pareceres `maior` abertos entram congelados e a entrega
  obedece aos quatro sem resolver, retirar ou contestar nenhum: nao chama C-sat de piso nem de
  saturacao (`RC-T-117`), nao conta o guarda de intervalo como nivel (`RC-T-121`), nao enfraquece
  `RC-T-114`, publica o `sha256` do pre-registro **abaixo** da sentinela (`RC-T-117` achado 2);
- **pergunta 10 (selecao de fontes).** Li `prova-contexto.md` inteiro. As onze exclusoes estao
  declaradas com motivo, e o montador nomeia por escrito as duas que poderiam me interessar
  (`propriedade.md` e a cadeia normativa de `C2`). Nenhuma delas mede a distribuicao de `P25`, e
  nenhuma mudaria a conclusao — os achados 1 e 2 saem de dentro do bundle, nao de fora;
- **gate de tautologia (papel, secao 3).** A forma fechada de 11.2 **e** um polinomio de grau
  baixo na variavel de escala reproduzindo o alvo com residuo quase nulo — exatamente o padrao
  que o gate reclama. Nao vira achado porque o executor tira a conclusao certa dele: atribui a
  deriva a maquinaria e **nao** a serie, declara POST-HOC, e nao promove nada. O gate confirma a
  leitura dele em vez de derrubar. Usei-o, porem, para medir o achado 3.

## Oportunidades

Quatro ja criadas nesta rodada, ao confirmar `PROP-T-124` (papel, secao 12; as seis propostas
foram todas confirmadas, duas como tarefa e quatro como oportunidade):

- **`OP-658`** — `tarefa.md` de `T-124` atribui a `RES-T-117` secao 5 uma tabela por `W` **e por
  degrau** que ela nao tem. Conferido contra a fonte congelada: a secao 5 tabula os quatro
  regimes num **unico** degrau (`A* = 40 h`). Papel-alvo `agente-cientifico`;
- **`OP-659`** — controle de invariancia escrito como `sd === 0` reprova dado bit a bit correto
  (`1e-14` por 1 ulp da media). Armadilha reutilizavel;
- **`OP-660`** — `fneg2` e `fneg(7) x fneg(10)` coincidem nos 20 pontos, e a independencia entre
  `W = 7` e `W = 10` nao esta separada de "nao resolvida em `n = 4.000`";
- **`OP-661`** — `npm run research:preflight` esta vermelho por `C-020` desde antes desta rodada.
  Reproduzido aqui. Papel-alvo `revisor-integrador`. Sobreposicao parcial com `OP-007` e `OP-018`
  declarada dentro do arquivo.

E duas tarefas criadas do mesmo ato: **`T-168`** (a forma fechada de `m25` sobre as 25 grades) e
**`T-169`** (`argmin` de `f19` com quatro conjuntos de seeds).

Uma oportunidade nova, nascida desta critica e ainda **nao** criada — o proximo `diretor` ou
`curador` que ler esta secao decide, porque criar tarefa a partir de parecer nao e ato deste
papel:

- **medir a curva de poder de uma escada por sinal de diferenca finita.** O achado 1 mostra que
  o piso de deteccao de um teste desse tipo e fixado pela tendencia da curva e nao pelo erro de
  medida, e que nenhuma das tres estatisticas de `T-124` publica esse piso. A generalizacao e
  barata e vale fora desta linhagem: **toda** vez que uma tarefa desta pesquisa decidir
  *"existe extremo interior?"* pelo sinal de diferencas finitas sobre uma grade, o menor passo
  da grade e o piso, e ele deveria ser publicado ao lado do veredito. Criterio de morte
  sugerido: se, sobre as escadas ja medidas (`T-114`, `T-117`, `T-121`, `T-124`), o piso assim
  calculado ficar **abaixo** da feature procurada em todas elas, o controle nao pega nada que ja
  nao estivesse pego e nao se justifica.
