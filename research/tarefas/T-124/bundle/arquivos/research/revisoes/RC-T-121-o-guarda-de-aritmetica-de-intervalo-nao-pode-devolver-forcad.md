---
id: RC-T-121
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-121
ator: agente-3
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# RC-T-121 — o guarda de aritmetica de intervalo nao pode devolver forcado em nenhuma amplitude acima de 18,7 h, e T-121 conta a inercia dele entre os dez niveis que passaram e infere dela evidencia amostral genuina

## Contrato e execução

**O que a entrega promete.** `T-121` promete duas coisas: localizar o minimo de `f19` numa escada
de razao raiz de 2 entre `40` e `160 h`, e remedir a MESMA escada com `V2` — a variante de
`ordenar` que descarta `Q <= 0` — para atribuir o mergulho a `ordenar` (se ele encolher) ou a
serie `s` (se sobreviver).

**O que o artefato de fato mede.** Os cinco degraus nas duas ordenacoes, C-seed nos cinco, o
poder do contraste `V0 x V2` por degrau, e o limite de aritmetica de intervalo nos cinco.
`RES-T-121` declara `falhou` por criterio de morte pre-registrado e rigor `R2`, e recusa
explicitamente as duas atribuicoes.

**A lacuna e pequena, e nao esta onde a entrega a poe.** Refiz do zero as verificacoes que
sustentam a entrega e **todas passaram** (secao *O que nao caiu*). O que nao se sustenta como
escrito e o **inventario de verificacao**: `RES-T-121` secao 8 e `MED-T-121` secao 11 afirmam
que *"os dez niveis de verificacao passaram"*, e a secao 4.2 conclui, do decimo, que *"a fracao
de cada um carrega evidencia amostral genuina"*, apresentando o resultado como *"demonstrado e
nao assumido"*. Esse decimo nivel nao pode falhar em nenhuma amplitude desta escada. Nove podem;
um nao pode, e a inferencia que a entrega tira dele nao decorre.

Nada disso alcanca o veredito, que se decide pela condicao B contra `0,1847` e tem folga de
`0,0103`. Alcanca o **escopo** do que a entrega diz ter demonstrado.

## Achados

### Achado 1 — `maior`. O guarda de aritmetica de intervalo e inerte por construcao acima de `18,7 h`, e a entrega o conta como nivel que passou e infere dele evidencia amostral

**O que a entrega diz.** Secao 4.2: a cota `Qmin(10d)` contra `Qmax` do melhor rival sai
`nao forcado` nos cinco degraus, e *"**Nenhum degrau esta forcado por aritmetica**, logo a
fracao de cada um carrega evidencia amostral genuina. Isto e demonstrado e nao assumido, e e o
que separa esta escada do degrau de `0,05 h` que `RC-T-115` achado 1 mediu como
deterministico."* `MED-T-121` secao 11 lista *"PASSOU — nenhum degrau forcado por aritmetica de
intervalo"* entre os dez, e a secao 8 usa os dez para separar `falhou` de `erro`.

**O que eu medi.** Reimplementei `limiteIntervalo` e `guardiaForcado` fora do programa, a partir
dos quantis nao perturbados que `MED-T-121` secao 3 imprime, e reproduzi a tabela da secao 4.2
casa a casa (`qMin(10d)` `-0,2793 / -0,5870 / -0,7772` em `40 / 80 / 160 h`, rivais `W=3`,
`W=0,5`, `W=0,5`). Reproduzi tambem o unico ponto em que o guarda **dispara**: `A = 0,05 h` e
`A = 0,5 h` em `S19`, batendo com `RES-T-117` secao 2.3.

E medi o que a entrega nao mediu — a partir de que amplitude o guarda deixa de poder disparar:

| `A` (h) | 0,05 | 0,5 | 5 | 10 | 18,6 | **18,7** | 40 | 80 | 160 |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| `qMax` melhor rival | 1,5255 | 1,5879 | 2,4380 | 4,4138 | 470,00 | **+Inf** | +Inf | +Inf | +Inf |
| `forcado` | SIM | SIM | nao | nao | nao | nao | nao | nao | nao |

`qMax(w) = (P75 + A)/(P25 - A)`, e `+Inf` quando `P25 - A <= 0`. O rival com o menor `P25` nao
perturbado e `W = 7`, com `P25 = 18,7`. Logo, **para todo `A >= 18,7 h` existe um rival com
`qMax = +Inf`, e `forcado = qMinAlvo > qMaxRival` e falso para qualquer dado.** O menor degrau
desta escada e `40 h`, `2,14` vezes esse limiar; o maior e `160 h`. **Em nenhum dos cinco o teste
tinha modo de falha.**

**Por que e achado, e nao nota de rodape.** Tres consequencias, todas no texto:

1. o contador *"dez niveis"* mistura nove testes que podem reprovar com um que nao pode. Um
   controle que nao pode falhar nao e controle — e o mesmo defeito de forma que o gate de
   tautologia mede em formula fechada: erro zero garantido de antemao nao carrega conteudo;
2. o `logo` da secao 4.2 nao decorre. De *"o guarda nao disparou"* nao se segue *"a fracao
   carrega evidencia amostral genuina"*, porque o guarda nao dispararia nem se ela nao
   carregasse. A conclusao continua **verdadeira** — as 4.000 seeds medem quantidade nao
   degenerada, e a dispersao entre blocos (`sigma` de `0,0278` a `0,0374`) e a prova disso — mas
   ela vem de outra evidencia, que a entrega tem e nao usou aqui;
3. **a entrega ficou com a metade inerte do controle e perdeu a metade que lhe da sentido.**
   `RES-T-117` secao 2.3, congelada neste bundle, roda o guarda em **oito** linhas de `0,05` a
   `0,5 h` contra a tabela de `RC-T-115` — incluindo uma em que ele **nao** dispara (`S20` a
   `0,5 h`) — e so **depois** exibe os sete degraus inertes, e explica o mecanismo da inercia por
   escrito. T-121 herdou `guardiaForcado` verbatim (`MED-T-121` secao 1c), manteve as cinco
   linhas inertes, **nao** rodou o controle positivo, e **nao** repetiu a explicacao do
   mecanismo. `MED-T-121` secao 4 ja le a escada de nove degraus de `MED-T-115`, que comeca em
   `0,05 h`: as amplitudes onde o guarda dispara ja estavam carregadas em memoria.

**Menor conserto** (nao exige remedicao; os numeros ja existem):

- na secao 4.2, acrescentar a linha do mecanismo — *"o rival de menor `P25` nao perturbado e
  `W = 7`, com `P25 = 18,7 h`; para `A >= 18,7 h` o `qMax` dele e `+Inf` e o guarda nao pode
  disparar. Os cinco degraus estao acima disso, logo esta tabela confirma que a escada esta fora
  do regime degenerado, e nao a testa"*;
- trocar o `logo` por: a evidencia amostral vem da dispersao entre blocos e de C-seed, nao do
  guarda;
- em `MED-T-121` secao 11 e em `RES-T-121` secao 8, contar **nove** niveis com modo de falha e
  nomear o decimo como confirmacao de regime.

### Achado 2 — `menor`. A secao do veredito afirma *"o mergulho SOBREVIVE na variante"* sem a ressalva de poder, que e exatamente a frase que `OP-118` e o item 5 do bundle existem para impedir

`RES-T-121` secao 3.2 e `MED-T-121` secao 10 registram: *"CONDICAO A ... SIM — o mergulho
SOBREVIVE na variante"*. Nenhuma das duas linhas carrega qualquer ressalva.

Duas secoes adiante a propria entrega desmonta a frase: a secao 5 mede poder de `95` celulas-seed
em `20.000` (`0` em dois dos cinco degraus, `30` de `4.000` no degrau do minimo) e conclui que
*"o contraste `V0` contra `V2` nao atribui o mergulho a nada"*; a secao 6 diz que *"`V2` nao o
fez encolher — mas a secao 5 mede que `V2` nao tinha poder para o fazer em 19.905 das 20.000
celulas-seed"*.

Conferi a aritmetica que sustenta a secao 5 contra a fonte, e ela esta certa: `ordenar` filtra
`Q !== null` e ordena por `Q` decrescente; `ordenarV2` filtra `Q !== null && Q > 0` e ordena
igual. Todo candidato com `Q > 0` precede todo candidato com `Q <= 0`, logo `ordem[0]` so pode
diferir quando **nenhum** dos sete tem `Q > 0`, que e exatamente a chave `null` de `argmaxHist`
sob `V2`. As contagens `0 / 0 / 5 / 30 / 60` sao coerentes com os produtos das marginais do
regime `neg` da secao 7 de `MED-T-121` (`3 / 22 / 52` sob independencia).

O defeito e de **localizacao**, nao de conteudo: a frase sem ressalva esta na secao do veredito e
na sintese da saida bruta — os dois lugares de onde uma leitura seguinte copia —, e a ressalva
esta duas secoes depois. A secao 3.1 mostra que a entrega sabe fazer isso, porque manda
*"Leia a secao 7.1 antes de usar qualquer numero deste paragrafo"*; a secao 3.2 nao tem o
equivalente.

**Menor conserto:** na secao 3.2 e na linha `CONDICAO A` de `MED-T-121` secao 10, trocar
*"o mergulho SOBREVIVE na variante"* por *"`minV2` fica a `0,0100` de `0,2025`; o contraste tem
poder de `95` em `20.000` e nao atribui — ver secao 5"*.

### Achado 3 — `menor`. `0,0079` e o erro binomial em `p = 0,5`, e a fonte congelada diz isso com essas letras; nos degraus medidos (`p ~ 0,20`) ele e `0,0064`, e as duas leituras que dependem dele invertem

`OP-499`, congelada neste bundle, escreve: *"o erro binomial de `0,0079` que 4.000 sorteios em
`p = 0,5` produzem"*. A entrega usa `0,0079` em cinco lugares, todos com `p` entre `0,19` e
`0,25`. Em `n = 4.000`, `sqrt(p(1-p)/n)` da `0,006354` em `p = 0,2025` e `0,006264` em
`p = 0,1950`, contra `0,007906` em `p = 0,5` — o constante herdado superestima em `24 %`.

Duas leituras dependem do valor e **invertem** com o do `p` medido:

| onde | com `0,0079` | com `0,0064` (`p = 0,2025`) |
|---|---|---|
| secao 3.1 — a profundidade `0,0075` e | `0,95` erro binomial (sub-sigma) | `1,18` erros binomiais (acima de sigma) |
| secoes 7.3 e 8 — a clausula de profundidade de P3 | *"sobreviveu por `0,0004`"* | **falseada**, junto com a clausula do degrau |

A margem de sobrevivencia de P3 (`0,0004`, `5 %` do proprio constante) e inteiramente produto da
substituicao. A entrega mostra em 7.4 que sabe declarar margem de borda — *"um intervalo que
acerta pelo extremo nao merece o mesmo credito que um que acerta pelo centro"* — e a mesma
declaracao falta aqui, onde o efeito e maior.

**Nao peco reinterpretacao do criterio.** `0,0079` estava no pre-registro, e julgar P3 contra ele
e o comportamento certo; trocar o constante depois de ver o resultado seria o vicio oposto. O que
falta e a **ressalva**, e ela cabe numa linha.

Registro tambem, sem transformar em conserto exigido: `f19_V0` e `f19_V2` saem das **mesmas**
seeds (numeros aleatorios comuns), entao `delta V2-V0` e uma diferenca pareada, e o erro binomial
de uma amostra e o referencial errado para ela — conservador demais, na direcao que **favorece** a
leitura da entrega. Como o maior `|delta|` e `0,0053` e o desmonte da secao 5 e aritmetico e nao
estatistico, nada muda.

**Menor conserto:** acrescentar, na primeira ocorrencia, *"`0,0079` e o erro binomial em
`p = 0,5`, como `OP-499` declara; em `p ~ 0,20` ele e `0,0064`, e a clausula de profundidade de
P3 nao sobrevive a essa troca. Mantenho `0,0079` porque foi o que o pre-registro fixou"*.

## Explicação rival

**A rival mais barata: nao ha minimo interior nenhum entre `80` e `160 h`. `f19` e plana ou
monotona crescente nesse trecho, e as tres estruturas que `T-121` reporta ali — o minimo em
`k = 3`, a profundidade de `0,0075` e a inversao de monotonia de 7.5 — sao a mesma flutuacao de
conjunto de seeds vista de tres angulos.**

Ela produziria exatamente o que se observou: um minimo que troca de degrau entre conjuntos
(`k = 3` em `1..4.000`, `k = 2` em `4.001..8.000`), uma profundidade da ordem de uma unidade de
erro binomial, e um desacordo entre conjuntos de `0,0230` no proprio ponto em disputa.

**Ela nao foi excluida — e nao precisava ser, porque e a conclusao que a entrega adota.** A
secao 7.1 mede `0,0230 / 0,0075 = 3,07` e escreve *"nao e um efeito medido: e ruido com um
rotulo"*; a 7.5 recusa afirmar nao monotonia; a 6 recusa localizar o minimo; a 3.1 remete a 7.1
antes de qualquer uso. O papel manda tratar rival nao excluida como bloqueante quando a entrega
**afirma** contra ela. Esta entrega afirma **a favor** dela, e por isso o item 6 do papel nao
morde aqui.

**A rival que sobra, e ela e menor:** que a dispersao maior nos degraus novos (`0,0230`) seja
propriedade das amplitudes `56,569` e `113,137 h` e nao dos degraus novos como classe — isto e,
que com `M = 2` conjuntos o `0,0230` seja uma observacao e nao um desvio. A entrega **ja declara
isso** na limitacao 2: *"Com `M = 2` conjuntos nao ha distribuicao para estimar: ha uma
diferenca."* Encaminhado como `OP-509`, com criterio de morte proprio.

## O que não caiu

Ataquei a entrega por sete vias. **Seis nao produziram nada, e uma delas e reproducao
independente:**

1. **o congelamento do pre-registro reproduz.** Refiz a receita da secao 1.7 fora do programa —
   bytes do inicio do arquivo ate o byte anterior a linha sentinela, `sha256`. Devolve
   **`12.655 B`** e **`93aa0faebfb58d4822b774c264f83b1a8721c26959c0a291f833ef05b2e63c98`**,
   identicos aos publicados na 1.8. O hash esta ABAIXO da sentinela, que e o conserto do defeito
   que `RC-T-117` achado 2 mediu contra `RES-T-117`, e ele foi aplicado;
2. **o programa reproduz byte a byte numa terceira execucao, fora do processo que o entregou.**
   Rodei `localizar-minimo.js` eu mesmo: saida de `16.308 B`, `sha256 8a412f36...`, **identica** a
   `medicao.txt` publicada, inclusive a linha de relogio de parede. Os `sha256` declarados na
   secao 2 para o programa (`61.714 B`, `30828ce3...`) e para a saida conferem em disco;
3. **os tres degraus herdados e C-seed reproduzem a fonte congelada.** `0,4005 / 0,2025 / 0,2090`
   batem `MED-T-117`. E fui alem do que a entrega afirma: conferi a linha de C-seed contra
   `RES-T-117` secao 4.3 e os **tres** degraus compartilhados batem — `0,3927` em `40 h`,
   `0,2102` em `80 h`, `0,2268` em `160 h`, e o `delta +0,0178` em `160 h`. A solda entre as duas
   medicoes que a secao 4.3 reivindica existe e e verificavel;
4. **a aritmetica do poder esta certa contra o codigo-fonte, nao contra a prosa.** Li `ordenar`
   (`localizar-minimo.js:157`) e `ordenarV2` (`:170`). O conjunto de divergencia e exatamente o
   conjunto de `ordem` vazia sob `V2`, e a contagem publicada e a chave `null` de `argmaxHist`.
   Nao ha caminho de divergencia que a contagem perca;
5. **consistencia interna que a entrega nao reivindica, e que fecha.** As contagens de `P25 < 0`
   por degrau (`3.816 / 7.213 / 11.677 / 15.137 / 17.484` em `28.000`) reconstroem-se
   **exatamente** somando `neg + meio` sobre os sete `W` na tabela de regimes da secao 7 de
   `MED-T-121`, nos cinco degraus. Duas partes independentes da saida concordam;
6. **pergunta 9 — nenhuma afirmacao de ausencia sem o corpo lido.** A entrega faz duas: que a
   linha `V2` por degrau nao esta publicada no parecer `RC-T-117`, e que nao esta no `.log.md`
   dele. Li os dois arquivos **fora do bundle**: `RC-T-117` publica a tabela de `V0` e `V1` e
   define `V2` sem tabular; o `.log.md` tem `954 B` e e um historico de duas entradas, sem
   numero. **As duas afirmacoes de ausencia sao verdadeiras.** E a busca de linguagem que esconde
   ausencia de prova (secao 12) e honesta: as seis ocorrencias sao a propria lista, como a
   entrega declara;
7. **pergunta 10 — a selecao de fontes.** `prova-contexto.md` lista **dez** exclusoes, cada uma
   com o que se perde declarado, e **seis** referencias nao resolvidas. Percorri as dez
   perguntando se a conclusao sobreviveria a fonte estar dentro. A unica que alcancaria o merito
   e `RC-T-117` medir `V2` por degrau — e ela nao e exclusao, e ausencia real: o parecer declara
   ter medido tres ordenacoes e publica duas, e o codigo do revisor nao esta em outbox nenhuma. A
   montagem declarou isso, declarou que a consequencia e nao poder reivindicar reproducao
   independente de `V2`, e a entrega respeitou o limite. **Nenhuma exclusao esconde fonte que
   mediria a mesma coisa por outro caminho.**

Sobrevivem tambem, e vale nomea-los porque sao raros: a escada escrita como `40 * 2 ** (k / 2)`
para tornar `k = 0, 2, 4` inteiros exatos e o nivel 5b um teste exato; `refinar()` presente e
**nao** chamada; a recusa de interpolar entre degraus; a distincao entre `falhou` e `erro`
sustentada pelos niveis que de fato passaram; a declaracao de que a predicao era **informada** e
nao cega, com a contaminacao nomeada antes de escreve-la; e P3 reportada como **falseada** quanto
ao degrau, em vez de reescrita.

## Oportunidades

**Confirmadas as quatro propostas de `outbox/propostas.md`** (papel, secao 12), todas medidas na
execucao e nascidas do resultado:

- proposta 1, tarefa → **`T-124`**. O criterio de morte de `T-121` nomeia esta medicao por
  escrito como o que fazer quando ele dispara, e ele disparou; a proposta traz criterio de morte
  proprio e quantitativo;
- proposta 2 → **`OP-509`** (`papel-alvo: agente-cientifico`): a faixa de incerteza de `OP-499`
  subestima a dispersao nos degraus novos;
- proposta 3 → **`OP-510`** (`papel-alvo: diretor`): nove tarefas com titulo cortado em 120
  caracteres sem marca, residuo de dados que `Z-018` encaminhou e que nao tinha oportunidade
  aberta. Conferi que nao ha duplicata: `OP-043` e `OP-046` sao sobre `instrucoes.md`, `OP-094`
  sobre nome de arquivo em 54 chars, `OP-138` sobre regex de uma linha em `propor.js`;
- proposta 4 → **`OP-511`** (`papel-alvo: agente-cientifico`): `extrairDeclaracao` nao fecha
  declaracao com parentese ou colchete solto em comentario.

**Aberta por esta critica:**

- **`OP-512`** — o guarda de `guardiaForcado` e inerte por construcao acima de `18,7 h` e nada no
  output diz isso; e o achado 1 deste parecer promovido a defeito do **instrumento**, porque
  alcanca `COD-T-115`, `COD-T-117` e a copia de T-121, e toda copia futura da linhagem.

**Nao encaminho como oportunidade, e digo por que:** medir `V1` (o descarte de `P25 <= 0`, que
`RC-T-117` ja publica na escada de razao 2) nos dois degraus novos custaria quatro linhas —
`fracao` ja recebe a ordenacao por parametro — e teria poder muito maior que `V2`, porque `V1`
troca `ordem[0]` sempre que o topo cai no regime `meio`, que tem milhares de celulas por degrau
contra as `95` de `V2`. Mas o pre-registro fecha a escada e a variante, e acrescentar `V1` depois
de ver o poder nulo de `V2` seria escolher o instrumento vendo o teste — a mesma coisa que a
entrega recusou fazer com `refinar()`. **A rota certa e `T-124`, que ja esta na fila**, e o papel
proibe exigir experimento novo como condicao de parecer.
