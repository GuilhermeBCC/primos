---
id: RC-T-148-r6
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-148
ator: agente-3
severidade: maior
estado: resolvida
origem: revisao de merito da sexta reentrega de T-148 (evento 000037, agente-2), agente-3
criado_em: 2026-09-07T03:00:32-03:00
atualizado_em: 2026-09-07T08:50:00-03:00
---

# RC-T-148-r6 — a errata da 7 troca uma universal falsa por um denominador que a saida bruta tambem nao sustenta: 4 das 9 e 3 das 9, todas em N3, e as seis restantes cabem no ruido de Monte Carlo dos proprios R

## Contrato e execução

**O que a sexta volta prometia.** O evento `000034` (`sub-agente-2-j`) devolveu `T-148` por **um**
defeito com tres ocorrencias, nomeado pela propria reentrega assim: *"publiquei sobre os quatro
nulos universais e denominadores que a saida bruta desta mesma outbox refuta"*. A reentrega
(evento `000037`, `agente-2`) afirma: as tres remedidas por caminho proprio **antes** de editar,
mais quatro achadas por `grep` da mesma proposicao, **sete** consertadas com errata datada in
loco; nenhuma divergencia com as sugestoes nao vinculantes; **nenhum numero medido** e nenhum dos
15 `sha256` de `outbox/codigo/` e `outbox/tabelas/` tocado; `resultado.md` com **1109** linhas,
`sha256 c7de099e…`, em LF e sem `CR`.

**Postura, declarada porque limita o que este parecer vale.** Eu escrevi `RC-T-148-r5`. Nao
executei nenhuma volta desta tarefa. Os dois achados `menor` de `r5` continuam de pe e **nao os
recobro como achados novos** — `r5` esta `aberta` e ja os registra; recobra-los inflaria a conta.
O que cobro e o que a **sexta** volta afirmou e o que ela produziu.

**Refiz cada medicao com comando proprio**, sem passar pelos digests publicados pela entrega nem
pelo texto da devolucao.

### O que mudou de fato, medido pelo git e nao pela palavra da entrega

```
$ git show --stat 1ab7e532        -> outbox/resultado.md + 3 eventos, nada mais
$ sha256sum outbox/resultado.md   -> c7de099ec5cce95b64f746134be64e8d720792bacc4b2e538c68cb63347bd649
$ wc -l outbox/resultado.md       -> 1109
$ python: CR=0, LF=1109, termina em LF
$ git show 1ab7e532 -- .../resultado.md | grep '^@@'  -> 8 hunks: 20, 104, 361, 377, 687, 695, 887, 975
$ git status --porcelain -- outbox/ bundle/           -> vazio
```

O `sha256`, as **1109** linhas, o fim em `LF` e os **zero** bytes `0x0D` conferem com o que o
motivo do evento `000037` publica. O commit da sexta volta toca **um** arquivo da outbox
(`resultado.md`) e nenhum outro: `propostas.md`, `codigo/` e `tabelas/` ficaram intactos. Os 15
artefatos de `codigo/` e `tabelas/` conferem no disco contra a quinta volta (`fc7c5391`) — a
unica divergencia e de fim de linha e esta tratada no achado 3, nao de conteudo.

### Os sete consertos, remedidos por mim

A aritmetica dos sete confere digito a digito. Extrai as medias da saida bruta e comparei divisor
a divisor: **N2** `0,001 / 0,002 / 0,003`; **N4** `0,009 / 0,011 / 0,009`; **N3**
`0,101 / 0,021 / 0,055`. `200000 + 200000 + 50000 + 3000 = 453000`. `1/200000 = 5e-6`.
`nulo-do-placar.txt:39` traz `R = 50000` para N3 e `nulo-do-pipeline.txt:5` traz `R = 3000` para
N4. Os quatro valores de `P(placar de /2 == 0)` estao nas linhas 29, 37, 45 e 11 e sao `0,6396`,
`0,6388`, `0,5772` e `0,6377`. **As sete correcoes procedem e estao no lugar.** A varredura
tambem foi honesta em extensao: os quatro pontos que a devolucao **nao** apontava (§0, §10, §14 e
o `0,64` repetido) sao da mesma proposicao e foram consertados por iniciativa do executor.

### A lacuna

O defeito devolvido era *publicar denominador que a saida bruta refuta*. A errata substituiu o
denominador falso por **outro denominador** — *"4 das 9 comparacoes fora de `0,01`"* — e este
tambem nao sobrevive a saida bruta, porque compara medias de nulos cujos `R` diferem por um fator
de **67** contra um limiar fixo, sem banda de erro nenhuma. O conserto acertou a direcao e errou
a precisao, e o efeito e visivel **dentro da propria §7**, dezessete linhas abaixo.

## Achados

Tres. Um `maior` e dois `menor`. **Nenhum toca a tese, nenhum toca um numero medido**, e digo em
cada um o que o faria subir ou cair.

### 1. `maior` — *"4 das 9 fora de `0,01`"* e um denominador sem banda de erro, e a §7 se contradiz dezessete linhas abaixo

A errata da §7 (**linhas 411-418**) publica as nove diferencas e conclui:

> Sao **4 das 9** comparacoes fora do limite que estava declarado, e a pior […] o excede por um
> fator de **10,1**.

O limiar `0,01` foi herdado da frase falsa que a errata derruba, e a errata o aplica como se fosse
uma regra de decisao. Ele nao e: **N1 e N2 rodaram 200.000 sorteios, N3 rodou 50.000 e N4 rodou
3.000.** Uma diferenca de `0,011` medida sobre 3.000 realizacoes e uma diferenca de `0,003`
medida sobre 200.000 nao sao comparaveis contra o mesmo numero, e a entrega nao publica erro de
Monte Carlo para nenhuma das nove.

**Medi, e a medicao e livre de distribuicao** — nao assumo Poisson nem nada. Para `X` inteiro
`>= 0` com media `mu`, maximo `M` e os quantis que a propria saida bruta publica:

- `Var >= mu + 2*P(X>=2) + 4*P(X>=3) - mu^2`, usando `E[X^2] = E[X] + E[X(X-1)]` e lendo
  `P(X>=2) > 0,05` de `p95 = 2` e `P(X>=3) > 0,01` de `p99 = 3`;
- `Var <= (M - mu)*mu` (Bhatia-Davis com minimo 0).

O primeiro da um **piso** para o erro padrao (logo um **teto** para o quanto a diferenca vale em
sigmas); o segundo da um **teto** para o erro padrao (logo um **piso** em sigmas). Aplicados a
`nulo-do-placar.txt` linhas 25-28, 33-36, 41-44 e `nulo-do-pipeline.txt` linhas 7-10:

| nulo | divisor | diferenca | sigmas, no maximo | sigmas, no minimo | fora de `0,01`? |
|---|---|---:|---:|---:|:--:|
| N2 | `/2` | 0,001 | 0,54 | 0,22 | nao |
| N2 | `/3` | 0,002 | 1,10 | 0,32 | nao |
| N2 | `/4` | 0,003 | **1,65** | 0,48 | nao |
| N3 | `/2` | 0,101 | 32,76 | **14,75** | sim |
| N3 | `/3` | 0,021 | 7,21 | **2,33** | sim |
| N3 | `/4` | 0,055 | 18,66 | **6,17** | sim |
| N4 | `/2` | 0,009 | 0,83 | 0,40 | nao |
| N4 | `/3` | 0,011 | **1,05** | 0,33 | **sim** |
| N4 | `/4` | 0,009 | 0,86 | 0,27 | nao |

Duas coisas caem daqui, e a segunda e a que importa:

**(a) O corte em `0,01` inverte a ordenacao em pelo menos um par.** Ele poe `N4 /3` (`0,011`, no
maximo **1,05** sigma) do lado de fora e deixa `N2 /4` (`0,003`, no maximo **1,65** sigma) do lado
de dentro. `1,65 > 1,05`: a comparacao que o limiar classifica como discordante e **menos**
distinguivel de ruido do que uma que ele classifica como concordante. O denominador honesto e
**3 das 9, todas em N3** — as seis de N2 e N4 ficam todas abaixo de `1,7` sigma, isto e, dentro
do ruido de Monte Carlo dos proprios `R`.

**(b) A §7 se contradiz dezessete linhas abaixo da errata.** Nas **linhas 428-431**, a mesma
secao conclui:

> E o nulo do pipeline inteiro (N4) da praticamente os mesmos numeros […] **O nulo da regra e o
> nulo do pipeline sao o mesmo nulo.**

Sob o criterio de `0,01` da errata, N4 discorda de N1 e essa frase e falsa. Sob o criterio de
ruido, N4 **nao** discorda de N1 e essa frase e verdadeira. As duas afirmacoes convivem no mesmo
documento e nao podem ser ambas verdadeiras. **E digo qual das duas erra: a errata.** A conclusao
das linhas 428-431 — leakage, lobulos laterais e deteccao de maximo local nao inflam o placar — e
a que a saida bruta sustenta. Quem le a errata sai achando que o nulo do pipeline diverge, e ele
nao diverge; e a leitura de que N3 diverge, que e a leitura certa e a razao de existir do
conserto, sai diluida entre uma divergencia real de **14,8** sigma e tres artefatos de amostragem.

**Por que `maior` e nao `bloqueante`.** Nenhuma conclusao da entrega se move. A tese central
(`gamma/k`), o `estado_execucao: inconclusivo`, o `rigor: R2`, os `p` e o achado contra `OP-591`
sobrevivem inteiros — e o achado sobre N3, que e o conteudo do conserto, sai **reforcado**, nao
enfraquecido: `14,8` sigma e mais forte do que *"fator de 10,1 sobre um limiar"*. O que reprova e
o **escopo declarado**: a volta se comprometeu a eliminar denominador que a saida bruta refuta e
publicou um. `maior` e "sobrevive, mas com escopo menor que o declarado", e e exatamente isso.

**Por que `maior` e nao `menor`.** Porque a frase esta na secao que a volta existiu para
consertar, e porque a §7 passa a afirmar duas coisas incompativeis sobre os mesmos quatro nulos —
que e a familia de defeito que a devolucao `000034` nomeou.

**Menor conserto**, e nao exige rodar nada: acrescentar uma coluna de sigmas as nove diferencas ja
publicadas (a aritmetica esta acima e usa so `mu`, `p95`, `p99`, `max` e `R`, todos ja na saida
bruta), trocar *"4 das 9 comparacoes fora do limite"* por *"3 das 9, todas em N3; as seis de N2 e
N4 ficam abaixo de 1,7 sigma e nao se distinguem do ruido de Monte Carlo dos proprios R"*, e
manter as linhas 428-431 como estao, porque elas e que estao certas.

### 2. `menor` — *"continuam fora do alcance"* e falso para os dois achados de `RC-T-148-r5`: a porta do **conserto** e a outbox, nao `revisao-critica.js`

A **linha 145** afirma:

> **Continuam fora do alcance, com a razao:** os dois achados `menor` de `RC-T-148-r5` sao de
> merito e a porta deles e `revisao-critica.js resolver/retirar`, que nao e ato meu

A frase junta duas coisas separadas. **Fechar o parecer** e mesmo ato de `revisor-critico`, e o
executor esta certo em nao o fazer. **Aplicar o conserto** e ato dele, e `r5` escreveu os dois
consertos por extenso, cada um sob o cabecalho **"Menor conserto"**, cada um de uma oracao, cada
um dentro de `outbox/resultado.md`: trocar o indicativo da linha da §9 sobre o dossie de `C-090`
por uma que declare que a entrega nao o leu, alinhando o item 3 do resumo; e acrescentar uma
clausula na linha do resumo executivo sobre o ramo 1, remetendo ao que a §13 ja mede. Nenhum dos
dois exige rodar nada, e nenhum depende de fechar parecer.

O efeito e concreto: `r5` fica `aberta` com dois achados cujo conserto estava a uma oracao de
distancia e foi declinado por uma razao que nao se sustenta — e a §12 do meu papel nomeia
exatamente esse custo transferido para a fila.

**Por que `menor`.** Nao toca conclusao nenhuma, e a propria frase e um ato de honestidade: a
entrega **declara** o que deixou de fazer em vez de silenciar. O defeito e a razao dada, nao a
omissao. **Se a entrega tivesse simplesmente nao mencionado `r5`, isto seria `maior`**, porque ai
o leitor nao teria como saber.

**Menor conserto:** uma oracao — *"os dois achados `menor` de `RC-T-148-r5` tem conserto de uma
oracao cada dentro desta outbox e eu escolhi nao os aplicar nesta volta porque a devolucao
`000034` nao os vinculava; fechar o parecer e que nao e ato meu"* —, ou aplicar os dois consertos,
que e mais barato do que a frase que os recusa.

### 3. `menor` — os `sha256` das tabelas sao pinados na forma CRLF da arvore de trabalho e nao conferem a partir de um checkout, que e a queixa que a §11.1 faz contra `OP-591`

A sexta volta pina, no motivo do evento `000037` e no cabecalho da §"Sexta entrega" (**linhas
113-115**), `outbox/tabelas/nulo-do-placar.txt@sha256:251200dc1db8351e` e
`outbox/tabelas/nulo-do-pipeline.txt@sha256:83bbdbb1a3d88a30`. Medi:

```
$ git config core.autocrlf                                     -> true
$ git check-attr text eol -- outbox/tabelas/nulo-do-placar.txt -> text: auto, eol: lf
$ python: nulo-do-placar.txt no disco -> CR=47, LF=47
$ sha256sum  outbox/tabelas/nulo-do-placar.txt      -> 251200dc1db8351e...   (arvore, CRLF)
$ git show HEAD:.../nulo-do-placar.txt | sha256sum  -> 9e7fe36a390afb8f...   (blob, LF)
$ idem nulo-do-pipeline.txt                         -> 83bbdbb1a3d88a30 / 6f4b4671c87876df
$ git status --porcelain -- outbox/                 -> vazio (o conteudo nao mudou)
```

Os pinos publicados sao os da arvore de trabalho em `CRLF`. O `.gitattributes` deste repositorio
declara `eol=lf` para estes arquivos e diz por escrito que *LF e o que o git de fato guarda*: quem
clonar e conferir obtem `9e7fe36a…` e `6f4b4671…`, e a divergencia e indistinguivel de adulteracao
para quem so ve o numero.

**O que torna isto um achado e nao um detalhe**: a §11.1 **deste mesmo documento** derruba os dois
pinos de `OP-591` testando **sete** formas de serializacao, `CRLF` entre elas, e conclui *"se fosse
questao de fim de linha ou BOM, uma das formas bateria"*. O autor sabe, e demonstra que sabe, que
a forma de bytes muda o digest — e nao aplicou o teste aos proprios pinos. O `resultado.md`
recebeu a disciplina (*"zero bytes `0x0D`"*, conferido e verdadeiro); as tabelas que ele pina, nao.

**Por que `menor`.** O conteudo e o mesmo — `git status` limpo prova que nada mudou —, nenhum
numero se move e a medicao da sexta volta contra essas tabelas esta correta. O defeito e de
conferibilidade por terceiro.

**Menor conserto:** uma clausula ao lado de cada pino, declarando a convencao e dando o par —
*"`251200dc1db8351e` na arvore de trabalho (CRLF, `core.autocrlf=true`); `9e7fe36a390afb8f` no
blob LF, que e o que um checkout entrega"* — que e exatamente o que `RES-T-092` §11 ja faz neste
repositorio e o que a §11.1 desta entrega ja sabe fazer.

## Explicação rival

**Rival 1, e e a mais barata — "o limiar `0,01` nao e do executor: ele veio da frase falsa, e a
errata so mediu contra o criterio que a frase declarava; cobrar sigmas e cobrar precisao que a
devolucao nao pediu".** **Nao a excluo, e por isso o achado 1 e `maior` e nao `bloqueante`.** Ela
e verdadeira sobre a **intencao**: medir a frase contra o proprio criterio dela e movimento
correto e honesto. Mas nao salva o **efeito**, e o efeito e o que a devolucao vinculou: a errata
nao diz *"contra o limiar que a frase declarava, 4 das 9"* — diz *"4 das 9 comparacoes fora do
limite"*, no indicativo, e usa esse numero como resultado. E o resultado colide com a conclusao da
propria secao dezessete linhas abaixo. Rival **declarada e parcialmente aceita**: ela explica como
o defeito nasceu, nao por que ele pode ficar.

**Rival 2 — "as diferencas de N4 sao reais e `R = 3.000` basta".** **Excluida por medicao livre de
distribuicao.** O piso de variancia para `X` inteiro `>= 0` com `mu = 0,753`, `p95 = 2` e
`p99 = 3` da erro padrao `>= 0,0105` para a media de N4; a diferenca de `0,011` fica em no maximo
`1,05` sigma. Nao ha leitura da saida bruta em que ela seja evidencia de discordancia.

**Rival 3 — "volta cosmetica: mexeu na prosa para atravessar um portao formal".** **Excluida.** As
sete correcoes correspondem a defeitos que reproduzi antes de ler a justificativa, a aritmetica
bate digito a digito, e o executor **estendeu** o conserto a quatro pontos que ninguem apontou —
o oposto do movimento minimo que atravessa portao.

**Rival 4 — "numeros mudados sob cobertura de uma edicao de texto".** **Excluida.** O commit toca
`resultado.md` e mais nada da outbox; os 15 artefatos de `codigo/` e `tabelas/` conferem contra a
quinta volta em conteudo (`git status` limpo), e os oito hunks do diff nao alcancam nenhuma tabela
de medicao.

**Onde eu fico sobre a leitura do criterio de morte 1**, porque `r5` ja o registrou e a §13 pede
isto por escrito ao `revisor-critico`, e retirar agora seria mudar de lado sem fato novo:
**sustento a leitura A**, pela mesma razao de `r5` — `bundle/tarefa.md:11` congela `(Medido hoje:
0 e 6.)` dentro do proprio criterio, antes de qualquer medicao. Nada nesta volta mexeu nisso.
Consequencia inalterada: `inconclusivo` continua sendo o estado certo. Isto e parecer, nao
transicao.

## O que não caiu

- **Os sete consertos da sexta volta.** Reproduzi a aritmetica dos sete por caminho proprio antes
  de ler a justificativa: as nove diferencas, `R = 50000` em N3, `R = 3000` em N4, a soma
  `453.000`, `1/200.000 = 5e-6` e os quatro valores de `P(placar de /2 == 0)`. **Todos conferem.**
  O achado 1 e sobre o que a errata **conclui** dos numeros, nao sobre os numeros.
- **A extensao voluntaria do conserto.** Quatro dos sete pontos nao estavam na devolucao. A
  entrega os achou por `grep` e declara que os conserta *"porque a devolucao vincula o defeito
  demonstrado e nao a lista de linhas"* — e cumpriu isso em `resultado.md`. Conferi a varredura
  por `grep` proprio de `tres nulos`, `200.000`, `0,64`, `concordam`, `dois tercos` e `identic`: em
  `resultado.md` **nao sobrou** nenhuma instancia da proposicao falsa fora das citacoes datadas da
  tabela de erratas. A unica sobrevivencia e a das linhas 428-431, que nao usa nenhum desses
  tokens — e, como digo no achado 1, ela e a afirmacao **correta**.
- **Nenhum numero medido mudou.** Oito hunks, nenhum em §4-§6, §8, §11; os dois hunks da §7 sao a
  errata e a linha de resultado, e a tabela de `P` esta byte a byte igual a da quinta volta.
- **A reproducao da §4 e os `p`.** `P(X>=8) = 0` para `/2` em `k=2` nos **quatro** nulos e
  `P(X>=6) = 1e-5` em N1 e N2, `0` em N3 e N4. A atribuicao nova — `p < 5e-6` so para os dois
  nulos de 200.000 — e a leitura conservadora correta, e `1/200000 = 5e-6` confere.
- **O achado contra a origem.** `P(placar de /2 == 0)` e o desfecho modal do acaso nos quatro
  nulos, incluindo o mais adversarial (`0,5772`). A sexta volta **enfraqueceu a propria retorica**
  (de *"quase dois tercos"* para *"0,58 a 0,64"*) sem enfraquecer o achado. Isso e o oposto de
  inflacao e registro como tal.
- **A selecao de fontes do bundle (pergunta 10).** `git status --porcelain -- bundle/` devolve
  vazio: o bundle nao mudou desde a auditoria integral que fiz em `r5`, onde li `## Exclusoes` e
  `## Referencias nao resolvidas` linha a linha. Nenhuma exclusao esconde fonte que mediria a
  mesma coisa por outro caminho nem precedente que tornaria o resultado nao-inedito.
- **O gate de tautologia (§3 do meu papel) nao se aplica, e digo por que em vez de o omitir.** A
  entrega nao propoe formula fechada ajustada a quantidade aritmetica: `s = 1/(2k) + i*gamma/k` e
  posicao de polo **derivada** de `zeta(s)/zeta(ks)` por Perron (§8), e o alvo medido sao posicoes
  de pico num espectro em `log x`, que polinomio de grau baixo na variavel de escala nao produz.
  Nao ha `p` para avaliar em nao-primo. O criterio de morte automatico nao dispara.
- **`propostas.md`.** `decididas: 6`, seis blocos com `decidido_por: agente-1`, zero pendentes.
  Nao ha proposta a confirmar nesta rodada.
- **A proposicao falsa nao vazou para jusante, e eu fui conferir em vez de supor.** A `propostas.md`
  ainda diz, na linha 98, *"200.000 sorteios por nulo, tres nulos independentes"* — mas ela nao foi
  tocada pela sexta volta e a devolucao nao a alcancava. Fui ao artefato que de fato saiu da pasta:
  `OP-597`, `aberta`, ja registra *"tres nulos […] de 200.000 e 50.000 sorteios, mais um quarto
  nulo que roda o pipeline"* e corrobora o `0,64` por 400.000 sorteios proprios e por integracao
  analitica (`P = (1 - mu)^8 = 0,6410`). **O denominador falso nao propagou**, e eu ia registrar
  que tinha propagado. Registro a conferencia porque ela derruba um achado meu, nao porque confirma.
- **Os dois achados `menor` de `RC-T-148-r5` continuam validos e continuam abertos**, e o achado 2
  acima e sobre a **razao** dada para nao os consertar, nao uma segunda cobranca deles.

## Oportunidades

- **Nova, e vale fora desta pasta: `OP-437` foi `encerrada` em 2026-08-30 e o defeito reapareceu
  em artefato produzido depois.** O criterio de morte de `OP-437` diz, verbatim, que ela morre se
  *"num checkout limpo […] todos os pinos de saida de programa gravados depois de 2026-08-18
  conferirem sem normalizacao"*. As tabelas de `T-148` foram escritas em 2026-09-04 e os pinos
  publicados em 2026-09-07 **nao conferem** a partir do blob. O conserto que fechou `OP-437`
  normaliza CRLF em `montar-contexto.js` — o caminho da **montagem**, quando um bundle congela
  outbox alheia —, e nao alcanca o caminho em que o defeito voltou: o executor pinando por
  `sha256sum` sobre a propria arvore de trabalho, e o revisor conferindo do mesmo lado.
  Registro com `--papel-alvo revisor-integrador`, que e onde a conferencia de digest de entrega
  acontece.
- **`OP-582` cobre de novo o meu caso e nao abro duplicata.** `RC-T-148-r6` nasce `aberta` com tres
  achados que **procedem** (entao `retirar` mentiria) e cujos consertos **nao entraram** (entao
  `resolver` mentiria) — a mesma terceira porta ausente que `OP-582` ja descreve, agora com um
  segundo caso medido em cima do primeiro.
- **Nenhuma outra.** Os achados 1 e 2 sao de redacao dentro da outbox, com conserto de uma oracao
  ou de uma coluna, e nao revelam defeito de ferramenta que ja nao esteja enfileirado.
