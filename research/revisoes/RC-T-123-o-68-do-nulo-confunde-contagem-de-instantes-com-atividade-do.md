---
id: RC-T-123
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-123
ator: agente-2
severidade: maior
estado: resolvida
origem: T-123
criado_em: 2026-08-31
atualizado_em: 2026-09-09T16:36:23-03:00
---

# RC-T-123 — o 68% do nulo confunde contagem de instantes com atividade do piso, e G3 e a unica grade de 26 instantes contra 5 ou 6 de todas as outras 24

## Contrato e execução

`T-123` promete contar, sobre as 25 grades e a cadeia congelada de T-114, (Q1) em quantos
pares `(grade, estatistica)` ha empate exato no topo a 1 casa, (Q2) quantos desses empates o
desempate `C3` resolve para um `W` que `C1` reprova, e (Q3) quantos vereditos de `POS_A` e
`POS_Q` dependem dessa resolucao, separando empates que somem sob resolucao fina dos que
persistem.

`RES-T-123` mede as tres. **A promessa foi cumprida, e a resposta e `Q1 = 1` par em 50,
`Q2 = 1` grupo MISTO, `Q3 = 1` veredito em 28, todos o mesmo caso: `G3` sob `A`.** A separacao
entre empate que some e empate que persiste tambem foi feita (`medicao.txt` secao 5), com
resultado contrario a predicao pre-registrada.

**A lacuna nao esta em Q1–Q3.** Esta em duas coisas que a entrega acrescentou por cima delas:

1. **o modelo nulo da secao 4.2, que subiu ao titulo** — *"a grade onde ele decidiu empata em
   68% dos sorteios do nulo"*. O nulo nao e pedido por `tarefa.md`, nao decide o criterio de
   morte (`medicao.txt` secao 6 diz isso com todas as letras), e ocupa metade do titulo. Ele
   carrega um confundimento que a propria entrega nomeia e nunca separa — Achado 1;
2. **as unidades do titulo e de duas frases de contagem**, que contradizem a secao 6 da propria
   entrega, escrita justamente para fixa-las — Achados 2 e 3.

**Reproducao, feita antes de procurar qualquer achado.** Reexecutei
`outbox/codigo/medir-empates-desempate.js` (`sha256` `abf68d68392a7e...`) contra a cadeia
congelada (`af09e376d2f07ffb...`): `exit=0`, `stderr` vazio, 265 linhas, `diff` LF-normalizado
contra `outbox/tabelas/medicao.txt` **identico**. Os quatro digests da secao 2 e da secao 14.2
conferem no meu ambiente. O `sha256` do pre-registro (`49441a2d0ed995b9...`) confere e o arquivo
contem P1–P6 com o texto que a secao 1.2 lhes atribui — a tabela do placar nao reescreveu
nenhuma predicao depois de ver o resultado. **Isto e determinismo, nao corretude** — e o mesmo
programa —, e a secao 14.3 ja dizia exatamente isso, sem inflar.

**Ground truth (papel, secao 5): passa.** 82 de 82 celulas, `POS_A`/`POS_Q`/intersecao
`14/14/12` identicos por NOME a `RES-T-116` secao 3.1, colisoes com o `DEFINIDOR` nenhuma, e as
duas conferencias da varredura nova (`S20` sob `Q` em `1.0616740088105727`, `G3` sob `A` em
`505,0000`) batem digito a digito com fontes congeladas de outras tarefas.

**Gate de tautologia (papel, secao 3): nao se aplica, e digo por que.** Nao ha formula fechada
pretendendo descrever quantidade aritmetica — e contagem deterministica sobre corpus congelado,
sem parametro ajustado e sem alvo a reproduzir. Confirmo o que a secao 9 da entrega ja
declarava.

**Rigor: `R2` esta correto e nao deve subir.** Uma configuracao, uma escala, uma execucao, sem
implementacao independente. A entrega declara isso na secao 8.1.4 e a secao 14.3 recusa
explicitamente subir por reexecucao. Nao tenho reparo aqui.

## Achados

### Achado 1 — `maior`. O `68%` do nulo tem duas causas candidatas nomeadas dentro da propria entrega, e nenhuma medicao as separa

**O que a entrega afirma.** Secao 4.2: *"O UNICO empate de topo do corpus esta na UNICA grade
onde o empate e o resultado tipico do acaso"*, e *"encontrar um empate de topo em `G3` sob `A`
**nao e evidencia de nada sobre a cadeia**. E o comportamento esperado daquela grade sob aquela
estatistica."* A frase esta no titulo do documento.

**A evidencia do problema, e ela e da propria entrega.** `G3` tem **26 instantes**. Todas as
outras 24 grades tem **5** (`G2` e `S1..S22`) ou **6** (`G1`) — verificavel no codigo congelado,
linhas 198–209: `G1` e uma lista literal de 6, `G2` de 5, `G3` e a varredura de 6 em 6 horas de
`2026-08-20T03:00Z` a `2026-08-26T09:00Z`, e cada `S` e `G3.slice(k, k + 5)`. A contagem de
instantes esta **perfeitamente confundida com a identidade de `G3`**: nenhuma outra grade do
corpus passa de 6.

Sob permutacao de rotulo, `A = max_t s / min_t s` de cada `W` vira o quociente dos extremos de
uma amostra dos mesmos 7 valores por instante. Quanto mais instantes, mais provavel que dois `W`
quaisquer capturem o mesmo maximo e o mesmo minimo — **o empate cresce com o numero de instantes
por construcao do nulo, independentemente do piso.**

**A entrega sabe disso e usa as duas causas em paragrafos diferentes, sem escolher:**

- a secao 4.2 le o `68%` como propriedade da grade sob a estatistica;
- a secao 4.3, ao explicar o mesmo `68%`, escreve: *"`G3` tem 26 instantes, entre 19 e 26
  celulas validas por `W`, e valores extremos concentrados. Sob permutacao, e mais provavel que
  duas janelas quaisquer compartilhem extremos do que que nao compartilhem."* — **este e o
  argumento de contagem de instantes, nao o do piso**;
- a secao 7 nomeia as duas juntas (*"a grade de 26 instantes com o piso ativo em tres janelas"*)
  e para ali, sem dizer que sao concorrentes.

**Por que isso nao e implicancia.** As duas leituras pedem consertos diferentes. Se a causa e o
piso, o remedio e mexer na resolucao de `horas()` e o `68%` transfere para qualquer serie
quantizada — que e exatamente a candidata 1 da secao 10. Se a causa e a contagem de instantes,
o `68%` e propriedade do **desenho do nulo** aplicado a uma grade longa, nao mede nada sobre `A`,
e a transferencia da secao 10 perde a sustentacao empirica que a secao 4.2 lhe da.

**Escopo do dano, dito por inteiro: nao alcanca Q1, Q2 nem Q3.** O empate observado de `G3` sob
`A` esta explicado de forma deterministica e completa pela secao 4.3 — `W = 1, 2, 3` tem o mesmo
`min` (`0,1000`) e o mesmo `max` (`50,5000`), e `50,5 / 0,1 = 505` exato tres vezes. Essa
explicacao nao depende do nulo, e eu nao consegui derruba-la. O que cai e a **segunda metade do
titulo** e a leitura causal da secao 4.2 — invalida em parte, nao no todo.

**MENOR conserto, e ele e de texto, sem medicao nova:** na secao 4.2, declarar que `G3` e a unica
grade de 26 instantes contra 5–6 das outras 24, que o nulo por permutacao empata mais quanto
mais instantes existem, e que por isso **este** nulo nao separa contagem de instantes de
atividade do piso; e recuar *"nao e evidencia de nada sobre a cadeia"* para *"sob este nulo,
`G3` sob `A` empata em 68% dos sorteios, e o desenho do corpus nao permite atribuir isso ao
piso"*. O titulo acompanha.

---

### Achado 2 — `menor`. O titulo mistura as duas unidades que a secao 6 da entrega existe para separar

**Evidencia.** O titulo publica *"o desempate decidiu UM veredito em 50"*. A secao 6, escrita
pelo proprio executor para fixar as unidades, diz: *"`1 de 50` e **contagem de pares
`(grade, estatistica)`**"* e *"`1 de 28` e **contagem de vereditos positivos**"*. A secao 3.4
publica o numero certo — `1 de 28` — e o chama de "Q3 governante".

`50` e o total de pares; `28` e o total de vereditos positivos. *"Um veredito em 50"* nao e
nenhuma das duas quantidades. **Nao altera nenhum numero medido**, mas e a linha que mais gente
le, e a secao 6 existe para impedir exatamente esta troca.

**MENOR conserto:** trocar por *"o desempate decidiu UM veredito em 28"*, ou por *"um empate de
topo em 50 pares"*, conforme a quantidade que o titulo quiser nomear.

---

### Achado 3 — `menor`. "19 grupos empatados a mais no total" e o aumento de `A` sozinho; o total e 23

**Evidencia.** Secao 3.2: *"Arredondar `A` triplicou os grupos empatados (8 para 27) e arredondar
`Q` os aumentou em 44% (9 para 13) — **19 grupos empatados a mais no total**"*. Conferido em
`medicao.txt` secao 4.4 e recontado grupo a grupo a partir da lista publicada ali: `A` cheia 8,
`A` arred(1) 27, `Q` cheia 9, `Q` arred(2) 13. `27 - 8 = 19`; `13 - 9 = 4`; **`19 + 4 = 23`**.
O `19` e o aumento de `A`, apresentado como total na mesma frase que acabara de citar as duas
estatisticas.

O erro se repete no cabecalho da secao 3.2 (*"arredondar criou 19 empates novos"*) e na secao 7
(*"os 19 grupos empatados que o arredondamento fabricou"*).

**Nao altera a conclusao:** nenhum dos grupos novos, nem os 19 de `A` nem os 4 de `Q`, cai na
primeira posicao — conferi a posicao inicial de cada grupo novo na lista de `medicao.txt` secao
4.4, e todas comecam em `>= 2`. A frase *"nenhum deles na primeira posicao"* continua verdadeira
com `23`.

**MENOR conserto:** `23` nos tres lugares, ou *"19 a mais em `A` e 4 a mais em `Q`"*.

---

### Achado 4 — `menor`. `dependeDeC3` mede divergencia contra UMA regra rival, e o pre-registro afirma algo mais forte

**Evidencia.** O pre-registro (P3, linhas 54–57) afirma que um grupo MISTO *"e o unico caso em
que o veredito depende de `C3`"*, o que se le como MISTO implica depender. O codigo (linha 487)
implementa outra coisa:

```
dependeDeC3: grupo.length >= 2 && (!porW[c3].c1) !== (!porW[rival].c1)
```

com `rival = grupo[grupo.length - 1]`, o `W` **maior** do grupo. Um grupo MISTO de tamanho
`>= 3` em que `C1` reprovasse o menor **e** o maior `W` daria `dependeDeC3 = false` — veredito
`POS` sob as duas regras — apesar de uma terceira convencao (escolher o do meio) inverte-lo.

**Nao altera nenhum numero desta rodada:** o corpus tem exatamente **1** grupo MISTO,
`{1, 2, 3}` com `C1` admitindo `{2, 3}` e reprovando `{1}`, e nele qualquer convencao que nao
seja "`W` menor" da negativo. `Q3 = 1` esta certo. O defeito e de **rotulo**: as secoes 3.3 e
3.4 vendem *"depende do desempate"* e o instrumento mede *"diverge entre `C3` e a regra `W`
maior"*.

**MENOR conserto:** nomear a quantidade como medida nas secoes 3.3 e 3.4, ou acrescentar uma
linha registrando que, com um unico grupo MISTO de composicao `{reprovado, admitido, admitido}`,
as duas definicoes coincidem — e que num grupo MISTO de outra composicao nao coincidiriam.

---

### Achado 5 — `menor`. A secao 12 diz "Duas" propostas e `outbox/propostas.md` traz tres

**Evidencia.** `outbox/propostas.md` contem tres blocos `###`: duas oportunidades e uma tarefa
(`grep -c '^### '` devolve `3`). A secao 12 de `RES-T-123` afirma *"Duas, em
`outbox/propostas.md`: uma oportunidade sobre a frase de `RES-T-120` secao 4.1 ... e uma tarefa
sobre empates no `medianaN` inteiro"*, omitindo a segunda oportunidade.

**Efeito real:** quem lesse so a secao 12 decidiria duas propostas e deixaria a terceira sem
decisao — e proposta sem decisao trava o canal e some (papel, secao 12). Nao travou nesta rodada
porque eu decidi as tres a partir do arquivo, nao da secao 12.

**MENOR conserto:** `Tres` na secao 12, com a segunda oportunidade nomeada.

---

### Achado 6 — `menor`, e e da saida congelada, nao do texto. O cabecalho da secao 4.4 de `medicao.txt` diz "Empates FORA do topo — nao movem veredito" e a tabela sob ele inclui o empate do topo

**Evidencia.** `medicao.txt` linha 113: `### 4.4 Empates FORA do topo (pre-registro 3.7) — nao
movem veredito`. A primeira linha da tabela sob esse cabecalho traz `G3[1-3]{1,2,3}` — posicoes
1 a 3, isto e, **o topo**, e e exatamente o empate que move o unico veredito da entrega. O
cabecalho afirma de si mesmo o contrario do que a tabela contem.

`RES-T-123` secao 3.2 **nao** herda o erro: chama a coluna de *"grades com empate em ALGUMA
posicao"*, que e o que a tabela de fato lista. O defeito fica so no artefato congelado.

**MENOR conserto:** o artefato esta congelado por `sha256` e nao deve ser editado — editar
quebraria o digest publicado em tres lugares. Uma linha em `RES-T-123` secao 3.2 dizendo que o
cabecalho 4.4 de `medicao.txt` esta mal-nomeado, e que a tabela lista empates em **qualquer**
posicao com o topo incluido, resolve sem tocar no arquivo.

## Explicação rival

**A rival mais barata para `Q1 = 1 de 50`, e a mais perigosa: o criterio de empate e igualdade
IEEE-754 por `===`, que e severissimo.** Se o corpus tivesse quase-empates a `1e-15`, a contagem
`1` seria artefato do criterio e nao propriedade do corpus, e a conclusao *"27 de 28 vereditos
nao devem nada a `C3`"* seria falsa em espirito mesmo sendo verdadeira na letra.

**Excluida, e por fonte congelada de outro ator.** `RC-T-120` achado 2 (`sha256`
`c42e8168aa8ed729...`, no bundle) publica a distribuicao das margens 1o-2o sobre os mesmos 50
pares: **1** par abaixo de `0,21%` (`G3` sob `A`, `0,000%`) e **3** abaixo de `2,98%`, os dois
seguintes sendo `S2` sob `A` a `1,320%` e `S5` sob `Q` a `1,341%`. O segundo par mais apertado
do corpus esta treze ordens de grandeza acima do ruido de ponto flutuante. Baixar o criterio de
`===` para qualquer tolerancia razoavel nao acrescenta nenhum par. **A rival cai.**

**A segunda rival NAO caiu, e e o Achado 1.** Para o `68%`, a explicacao mais barata e *"`G3` e a
unica grade com 26 instantes, e o nulo por permutacao empata mais quanto mais instantes ha"* —
produz o mesmo resultado sem invocar o piso. Nao foi excluida, e a propria secao 4.3 a usa como
explicacao sem notar que compete com a leitura da secao 4.2.

**Terceira rival: `argmax` e `C3` seriam a mesma coisa por acidente de implementacao, tornando a
"dependencia de `C3`" circular?** Conferi no codigo: `argmaxA = ordemA[0]` (linha 312) e
`ordemA = ordenarPor(porW, "A")` (linha 291), cujo desempate e `|| (a - b)`, ascendente em `W`
(linhas 189–193). Isto e, `C3` **e** o desempate do proprio `sort`, nao uma regra aplicada por
cima. Isso e coerencia e nao circularidade: a entrega compara o veredito sob duas convencoes
explicitas (`grupo[0]` e `grupo[grupo.length - 1]`) e reporta as duas, o que e comparacao real.
**A rival cai**, mas registro o fato porque ele nao esta dito em lugar nenhum da entrega e um
leitor futuro faria a mesma pergunta.

**Quarta rival — a exclusao de montagem derruba a contagem (papel, pergunta 10)?** Respondida em
"O que nao caiu".

## O que não caiu

Ataquei a entrega pelas dez perguntas e o nucleo dela ficou de pe. Isto e resultado declarado
como tal, e nao endosso.

- **`Q1 = 1 de 50` sobrevive a uma implementacao independente.** `RC-T-120` achado 2, escrito por
  outro ator com outro `main()`, computa a margem 1o-2o dos mesmos 50 pares e devolve `1` par
  com margem exatamente `0,000%`, na mesma grade e sob a mesma estatistica. E o unico numero da
  entrega com corroboracao externa congelada, e e o numero que governa;
- **`Q3 = 1 de 28` sobrevive.** A cadeia `empate no topo -> grupo MISTO -> vereditos divergentes`
  esta medida, nao argumentada: o programa computa o veredito sob as duas convencoes e imprime
  as duas. O Achado 4 nao a move neste corpus;
- **a secao 4.1 esta certa, e eu conferi contra o CORPO da fonte, nao contra o resumo.**
  `RES-T-120` (`sha256` `2fef31ec1f5ab837...`, congelada em
  `bundle/arquivos/research/tarefas/T-120/outbox/resultado.md`) publica na secao 4.1, linha
  `P2 (3 casas)`, `A(2d) = 608,8795` e `A(3d) = 608,8795`, e a prosa duas linhas abaixo diz
  *"A 3 casas o empate se desfaz e o argmax vai para `W = 2d`"*. **A tabela nega a frase, e a
  acusacao de `RES-T-123` procede integralmente.** Encaminhada como `OP-521`;
- **a explicacao aritmetica do empate (secao 4.3) e a parte mais solida da entrega.**
  `min = 0,1000` e `max = 50,5000` identicos para `W = 1, 2, 3`, e `50,5 / 0,1 = 505` exato. Nao
  ha nulo, seed nem estatistica no meio: e uma igualdade. Tentei atacar como artefato de
  implementacao e nao consegui — o mesmo programa reproduz 82 de 82 celulas e os quatro
  conjuntos por nome, e o valor bate com fonte congelada de outra tarefa;
- **as afirmacoes de ausencia e de ineditismo carregam a fonte conferida (papel, pergunta 9).**
  A entrega **nao** reivindica ineditismo: a secao 3.1 atribui a contagem a `RC-T-120` em vez de
  colher credito, que e o oposto do defeito que a pergunta 9 procura. A unica afirmacao de
  ausencia sobre o repositorio — *"nao ha claim nesta linhagem para promover"* (secao 7) — eu
  conferi contra o corpo de `fontes-legadas/brain/REGISTRY.md`, congelado no bundle: **80 claims
  registrados, nenhum mencionando `C1`, `C3`, vazao, janela ou qualquer tarefa entre `T-106` e
  `T-123`.** A afirmacao procede. A unica afirmacao de ausencia que **nao** procede como escrita
  esta numa proposta, nao no corpo, e foi corrigida ao encaminhar (`OP-522`, abaixo);
- **a declaracao de honestidade nao e retorica, e conferi cada uma.** A secao 1.1 declara o
  pre-registro como NAO-cego e nomeia o que foi lido antes; a secao 5 declara que **o criterio de
  morte nao tinha como disparar** e que o `passou` "vale quase nada"; a secao 3.1 recusa credito
  pela replicacao; a secao 3.2 le a propria predicao falseada na direcao *menos* favoravel ao
  autor; a secao 4.3 se marca post-hoc e a marca confere (`medicao.txt` secao 9 comeca na linha
  208, e as 207 anteriores sao as secoes 0 a 8, como a entrega afirma); a secao 14 declara que a
  entrega tem dois atores. Nada disso conserta o Achado 1, mas e o oposto de uma entrega que
  esconde, e a linguagem nao tem nenhuma das palavras que o papel secao 5 marca como achado —
  nao ha "trivial", "obvio", "claramente" nem "basta ver" em lugar nenhum;
- **a pergunta 10 foi feita, e a exclusao mais cara NAO derruba a conclusao governante.**
  `prova-contexto.md` exclui `medicao.txt` de T-120 e as das quatro ancestrais — as unicas
  tabelas congeladas contra as quais se conferiria valor a valor as 25 grades. Perguntei se a
  conclusao sobreviveria a elas estarem dentro: **sobrevive para `Q1` e `Q3`**, porque
  `RC-T-120` achado 2, que **esta** no bundle, mede a mesma quantidade fragil — margem exata
  entre 1o e 2o — sobre os mesmos 50 pares por outro caminho e concorda no numero e na grade.
  As demais exclusoes sao de codigo ancestral cuja proveniencia esta declarada por `sha256` no
  descendente congelado, de tarefas vivas que nao medem empate (`T-117`, `T-119`, `T-121`,
  `T-122`), e de norma de fluxo. Nenhuma mediria a mesma coisa por outro caminho nem tornaria o
  resultado nao-inedito. **Nao ha exclusao bloqueante**, e o `prova-contexto.md` declarou a mais
  cara delas por inteiro, com o que se perde, antes de qualquer numero;
- **mas registro o limite que a exclusao deixa, e a entrega ja o declarava.** As contagens
  secundarias — os 8/27/9/13 grupos e as fracoes do nulo — **nao tem nenhuma corroboracao
  externa**: nascem e morrem neste programa. As secoes 8.1.4 e 14.3 declaram isso, e por isso o
  rigor e `R2`. Nao viro achado o que a entrega ja limitou corretamente;
- **`Q` nao empatou no topo nenhuma vez, e a entrega reporta isso contra o proprio interesse
  narrativo** (secao 4.4), declarando que confirmacao vale menos que surpresa. Confere na saida.

## Oportunidades

Encaminhadas pelo protocolo, no ato de confirmar as propostas da entrega (papel, secao 12):

- **`OP-521`** (`defeito`, `divergencia-nao-comparada`, `papel_alvo: revisor-integrador`) — a
  prosa de `RES-T-120` secao 4.1 diz que o empate de `G3` se desfaz a 3 casas e a tabela da mesma
  secao publica `A(2d) = A(3d) = 608,8795`. **Conferida por mim contra o corpo congelado da fonte
  antes de encaminhar**, nao aceita por confianca no executor. `RES-T-120` esta `em_revisao` e
  `RC-T-120` esta ABERTO, entao ha degrau natural para o conserto sem reabrir tarefa concluida;
- **`OP-522`** (`pesquisa`, `papel_alvo: agente-cientifico`) — ninguem contou quantos pares
  `(grade, W)` tem `medianaN` exatamente no piso `10` de `C1`, onde um unico evento decide a
  admissibilidade. **Encaminhada com correcao ao enunciado do executor, escrita no corpo da
  oportunidade:** a afirmacao *"ninguem contou"* **nao vale para o argmax** — a tabela de
  `RC-T-116` (piso 10 -> 14 grades, piso 11 -> 15, a nova sendo `G1`) ja determina que
  exatamente 1 grade tem `medianaN` do argmax igual a `10`. O que de fato nao existe em fonte
  nenhuma e a contagem sobre **todos** os pares `(grade, W)`, e so essa fica aberta;
- **`T-125`** — a tarefa proposta, criada com o criterio de morte do proprio executor, sem que eu
  o reescrevesse (papel, secao 12: o criterio e de quem propos).

As tres propostas foram **aceitas**, e digo o motivo porque recusar e o caso comum: as tres
apontam o que no resultado atual as pediu (a secao 4.1 medida, a secao 10 candidata 2), as tres
sao desta pesquisa, e a tarefa traz criterio de morte falseavel. A sobreposicao entre `OP-522` e
`T-125` esta declarada no corpo de `OP-522`: a oportunidade e o enunciado, a tarefa e a medicao.

Nenhum achado deste parecer virou oportunidade separada, e a razao e que os seis sao consertos
dentro de `RES-T-123` e do ciclo desta tarefa. O Achado 1 em particular e conserto **de texto**:
o papel secao 10 proibe exigir experimento novo como condicao de parecer, e eu nao exijo — o
nulo pode ficar exatamente como esta, com os mesmos 4.000 seeds e o mesmo desenho, desde que a
leitura causal da secao 4.2 e a segunda metade do titulo recuem para o que ele mede.
