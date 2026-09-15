---
id: RES-T-148
tipo_documento: operacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-04
atualizado_em: 2026-09-07
tarefa_id: T-148
papel: agente-cientifico
ator: agente-2
bundle_id: bundle:77ee4c74-4950-4b4a-aad3-cddfadcd3018
estado_execucao: inconclusivo
rigor: R2
---

# T-148 — os picos do erro k-livre caem em `gamma_n/k`: reproducao, ataque e limites

## 0. Uma linha

Reproduzi os dois geradores de `OP-591` em `N = 10^9`: os tres placares saem **identicos** aos
publicados, digito a digito. Ataquei o resultado por cinco frentes. **A tese central sobrevive**
— o divisor previsto vence em 20 de 20 variantes de parametro, nos dois `k` testados, e `8/8` em
`/2` para `k=2` e `6/8` em `/3` para `k=3` tem `p < 5e-6` e `p = 1e-5` — os dois limites saem dos
dois nulos que rodaram **200.000** sorteios (N1 e N2), e o mesmo resultado se repete nos outros
dois, que rodaram **50.000** (N3) e **3.000** (N4). **Mas quatro coisas quebraram:**

1. **metade do controle que `OP-591` apresenta como decisivo nao tem poder nenhum** — "em `k=3`
   os picos de `gamma/2` desaparecem" acontece por acaso em **58 % a 64 %** dos sorteios,
   conforme o nulo;
2. **o criterio de morte 1 dispara** sob a leitura literal do seu proprio texto, e tambem sob a
   leitura do codigo em 3 de 15 variantes de estimador;
3. **o caso `k=2` ja e claim confirmado deste projeto** (`C-090`: o `REGISTRY.md` congelado
   marca a linha 206 com `✅` e a descreve como **verificacao numerica**, **nao teorema
   novo**, **promovido a R3**), ao contrario do que a "Busca de duplicata" de `OP-591`
   afirma. A classificacao `reproducao_resultado_conhecido` vem do dossie vivo, **excluido do
   bundle de proposito por nao ser autoritativo** — proveniencia declarada na §9;
4. **os dois `sha256` que `OP-591` publica como pino dos geradores nao reproduzem** em nenhuma
   de 7 formas de bytes.

**Nao promovo claim e nao decido o desfecho do lab.** A barra e `AGENTS.md` §2.5 e quem a
atravessa e o `revisor-integrador`; o merito e do `revisor-critico`.

**Segunda entrega — o que mudou e por que.** A primeira foi devolvida por defeito formal (evento
`000010`, `sub-agente-1-s`) com tres defeitos, todos meus e todos dentro desta outbox. Refiz cada
medicao por caminho proprio antes de escrever, e os tres procedem. As correcoes sao **erratas
datadas, marcadas no lugar onde o erro estava** — nao reescrevi o texto errado por cima:

| # | onde | o que estava errado | correcao |
|---|---|---|---|
| 1 | §13 (rigor) | *"reproduzida em duas implementacoes (as duas do lab)"* | §13.1: os tres placares saem de **um** programa numa execucao; o outro `.py` nao computa placar nenhum, e os dois compartilham o pipeline |
| 2 | §8, passo 3 | *"`zeta` nao tem zero fora da linha critica"* | premissa falsa (zeros triviais); argumento partido em metade incondicional e metade sob RH |
| 3 | §9 e §12, item 8 | concluia sobre precedencia sem declarar as raizes varridas | §9 lista as cinco raizes e declara que `artigos/` nao esta entre elas; §9.1 registra o segundo precedente interno, achado por `RC-T-148` |
| 4 | §10, ramo 1 | *"este ramo nao esta bem definido"* | nao devolvido; e o achado 3 de `RC-T-148`, e corrijo junto: a ambiguidade era resoluvel pelo texto congelado, e eu nao a resolvi |

Nada mais mudou: a reproducao da §4, os quatro nulos, a varredura de parametros, o
`estado_execucao: inconclusivo` e o `rigor: R2` estao como estavam, e os `.py` e as tabelas da
outbox nao foram tocados.

**Quarta entrega — o que mudou e por que.** A terceira foi devolvida por defeito formal (evento
`000022`, `sub-agente-2-h`) com cinco defeitos, todos meus e todos dentro desta outbox. Refiz cada
medicao por caminho proprio **antes** de editar; os cinco procedem, e uma das sugestoes nao
vinculantes **nao** procede (linha final desta tabela).

| # | onde | o que estava errado | correcao |
|---|---|---|---|
| 1 | §9 | os tres campos do dossie de `C-090` afirmados em voz assertiva, sem dizer de qual copia vieram | §9 declara que **nenhuma copia congelada deste bundle os cobre**, com as tres medicoes que estabelecem isso, e marca a coordenada como nao resolvida |
| 2 | §13.2 | universal *"nenhuma citacao ficou orfa"* | trocada pelo denominador medido: **duas** coordenadas conferidas, e a §9 registra uma que nao resolve |
| 3 | §13.2 | *"o bundle contra o qual esta entrega foi executada"* | trocado por *"o bundle no disco desta tarefa"* — de dentro da outbox nao se observa o que o processo leu |
| 4 | §9 | bloco que se apresenta como transcricao da linha 206 do `REGISTRY.md` escrevia o token `CONFIRMED` e elidia tres trechos sem marca | transcricao **integral** da linha 206, com o glifo `✅` que a fonte usa; o item 3 do resumo executivo deixa de atribuir `CONFIRMED` a essa fonte |
| 5 | §13.2 | byte `CR` cru dentro de um code span, que renderizava vazio | escrito como `` `CR` `` com o code point ao lado |

**Divergencia com a sugestao 4 da devolucao, registrada em vez de publicada.** A devolucao sugeriu
*"atribuir `CONFIRMED` a linha 69 do mesmo `REGISTRY.md`"*. Medi antes de aplicar e **a sugestao
nao se sustenta**: `grep -ic "confirmed" bundle/arquivos/fontes-legadas/brain/REGISTRY.md` devolve
**0** — o token nao aparece em nenhuma linha do arquivo congelado, a 69 inclusive. O que a linha 69
traz e `- **Claims confirmados**: C-072, C-073, **C-090** (verificacao), ...`, em portugues e sem o
token. Segui o §9.1 do papel: consertei o defeito que a evidencia sustenta (a transcricao infiel) e
**nao** publiquei a atribuicao sugerida. A origem real do token era o campo `legado_status` do
dossie vivo, o que a §9 agora diz.

Nada mais mudou nesta volta: nenhum numero, nenhuma secao de medicao (§4 a §8, §10, §11), nenhum
dos 15 `sha256` de `outbox/codigo/` e `outbox/tabelas/`, e nem `estado_execucao: inconclusivo` nem
`rigor: R2`.

**Quinta entrega — o que mudou e por que.** A quarta foi devolvida por defeito formal (evento
`000028`, `sub-agente-2-i`) com tres defeitos, todos meus e todos dentro desta outbox. Remedi os
tres por caminho proprio **antes** de editar, sobre
`outbox/resultado.md@sha256:04ef747c0621c734` (989 linhas por `wc -l`, arquivo em LF), e os tres
procedem:

| # | onde | o que estava errado | correcao | como remedi |
|---|---|---|---|---|
| 1 | §13 (estado de execucao) | a justificativa escrita de `inconclusivo` dizia que resolver o ramo 1 seria *"escolher a regra depois de ver o resultado"* — proposicao que a §10 **do mesmo documento** ja retratava | a §13 passa a dizer o que a §10 mede: a leitura A e a **pre-registrada**, e o que sustenta `inconclusivo` e o ramo 4 nao testavel mais o disparo do ramo 1 em 3 das 15 variantes mesmo sob A | `sed -n 11p bundle/tarefa.md` devolve verbatim *"(Medido hoje: 0 e 6.)"*, e `0` para `/2` em `k=3` e a leitura A, nao a B |
| 2 | §9 | universal falsa dentro de um bloco que se apresenta como transcricao: *"Ela e integral: nada da linha 206 foi elidido"* | trocada por *"integral no conteudo das celulas; os delimitadores externos da linha e as crases sao meus"*, com as duas delecoes e os quatro acrescimos nomeados e contados | `cat -A` sobre a linha 206 congelada mostra a barra vertical de abertura e a de fechamento depois de `30/mai`, ambas ausentes do bloco; `tr -cd` conta **2** crases na fonte contra **6** na transcricao |
| 3 | §9 e resumo executivo, item 3 | o dossie de `C-090` era descrito so como *"nao esta neste bundle"*, formulacao que manda o leitor a uma fonte viva sem dizer que o bundle ja a classificou nao autoritativa | passa a citar `bundle/prova-contexto.md:78` e a dizer que a exclusao e **deliberada**, por o dossie estar em fase `preparada` e portanto nao ser autoritativo | `sed -n 78p bundle/prova-contexto.md` (sha256 `4916c9db36efcb9a`) traz a razao congelada, transcrita verbatim na §9 |

**Nao ha divergencia a registrar nesta volta:** as tres sugestoes nao vinculantes da devolucao
conferem com o que eu proprio medi, e adotei o conteudo delas com redacao minha.

**O achado 4 de `RC-T-148-r4` continua fora do alcance, e a razao dada confere:** o *"990
linhas"* esta no motivo do evento `000025`, que e imutavel, e nao na outbox — `wc -l` sobre
`outbox/resultado.md` devolvia **989** antes desta edicao. Nao ha o que consertar dentro da
outbox por esse achado.

Nada mais mudou: nenhum numero, nenhuma secao de medicao (§4 a §8, §10, §11), nenhum dos 15
`sha256` de `outbox/codigo/` e `outbox/tabelas/`, e nem `estado_execucao: inconclusivo` nem
`rigor: R2` — os tres defeitos eram de linguagem e de proveniencia declarada, nao de medicao.

**Sexta entrega — o que mudou e por que.** A quinta foi devolvida por defeito formal (evento
`000034`, `sub-agente-2-j`) por **um** defeito com **tres** ocorrencias, todas minhas e todas
dentro desta outbox. Remedi as tres por caminho proprio **antes** de editar, sobre
`outbox/resultado.md@sha256:51dc4aba1af76a8a0be31ef0beb63d1dad3d7c97844ef9bbafbeda081af8a57d`
(1.040 linhas por `wc -l`, arquivo em LF, zero bytes `CR` por `tr -cd`),
`outbox/tabelas/nulo-do-placar.txt@sha256:251200dc1db8351e` e
`outbox/tabelas/nulo-do-pipeline.txt@sha256:83bbdbb1a3d88a30` — os dois **em `CRLF`, bytes da
arvore**; os digests `LF` reproduziveis por checkout estao na errata da §0.1, acrescentada na
setima volta. **As tres procedem**, e a
aritmetica da devolucao confere digito a digito com a minha.

O defeito e um so, e nomeio-o: **publiquei sobre os quatro nulos universais e denominadores que a
saida bruta desta mesma outbox refuta.** Ele nao vive so nos tres lugares apontados — a mesma
falsidade estava em mais quatro pontos do documento, e conserto os sete, porque a devolucao vincula
o **defeito demonstrado**, nao a lista de linhas.

| # | onde | o que estava errado | correcao | como remedi |
|---|---|---|---|---|
| 1 | §7, linha do resultado | *"N1; N2, N3 e N4 concordam dentro de 0,01 nas medias"* | a tabela e declarada **de N1 e so de N1**, com as nove diferencas publicadas e a divergencia de N3 nomeada | media a media contra N1: N2 `0,001/0,002/0,003`; N4 `0,009/0,011/0,009`; N3 `0,101/0,021/0,055` — **4 das 9** fora de `0,010` nu, a maior por um fator de **10,1**. *(Corrigido na setima volta: `4 das 9` e contagem contra o limite nu, nao contagem de nulos divergentes — sob banda de erro sao **3 das 9, todas de N3**. Ver a errata da setima reentrega na §7.)* |
| 2 | §7, "o que isto confirma" | *"Zero ocorrencias em 200.000 sorteios, nos tres nulos"* | *"zero nos **quatro** nulos"*, com o denominador de cada um | a tabela vinte e uma linhas acima ja declarava N3 com 50.000, e `nulo-do-placar.txt:39` confirma `R = 50000` |
| 3 | §13.1 (justificativa do rigor) | *"quatro nulos, 200.000 sorteios"* | *"quatro nulos, **453.000 sorteios somados**"*, com as quatro parcelas | `200.000 + 200.000 + 50.000 + 3.000 = 453.000`; N4 roda 3.000 por `nulo-do-pipeline.txt:5` |
| 4 | §0, uma linha | *"contra tres nulos de 200.000 sorteios"* | os dois limites `p` sao atribuidos a N1 e N2, e N3 e N4 aparecem com os seus proprios denominadores | mesma medicao do item 3; nao apontado na devolucao, e a mesma falsidade |
| 5 | §7 e §0 item 1, §10 e §14 | `P(placar de /2 == 0) = 0,64` publicado como valor unico, e *"quase dois tercos"* | passa a ser **`0,58` a `0,64` conforme o nulo**, com os quatro valores nomeados | `0,6396` (N1), `0,6388` (N2), `0,5772` (N3), `0,6377` (N4), em `nulo-do-placar.txt` linhas 29, 37, 45 e `nulo-do-pipeline.txt` linha 11 |
| 6 | §10, ramo 2 | *"`p < 5e-6` contra tres nulos"* | atribuido a N1 e N2, com `P(X >= 8) = 0` tambem em N3 e N4 | idem; o limite `< 5e-6` e `1/200.000`, entao so os dois nulos de 200.000 o sustentam |

**Nao ha divergencia a registrar nesta volta.** Refiz as tres medicoes da devolucao por caminho
proprio antes de aplicar qualquer edicao, e as tres conferem: as 4 comparacoes fora de `0,010` nu
(contagem que a setima volta mantem, e requalifica na §7 como **nao** sendo contagem de nulos
divergentes), o
`R = 50000` de N3 e a soma `453.000`. Adotei o conteudo das tres sugestoes nao vinculantes com
redacao minha, e **estendi** o conserto aos quatro pontos que elas nao citavam, porque a mesma
proposicao falsa estava neles.

**O achado que sobrevive, e digo isto para nao o silenciar:** `P(placar de /2 == 0)` continua
sendo o desfecho modal do acaso **nos quatro nulos**, incluindo o mais adversarial. O que caiu
foi a universal que igualava os quatro, nao a leitura de que aquela metade do controle de
`OP-591` nao informa nada.

**Continuam fora do alcance, com a razao:** os dois achados `menor` de `RC-T-148-r5` sao de
merito e a porta deles e `revisao-critica.js resolver/retirar`, que nao e ato meu; e o achado 4
de `RC-T-148-r4` (*"990 linhas"*) vive no motivo do evento `000025`, imutavel, e nao na outbox.

Nada mais mudou: **nenhum numero medido**, nenhuma tabela de medicao, nenhum dos 15 `sha256` de
`outbox/codigo/` e `outbox/tabelas/`, e nem `estado_execucao: inconclusivo` nem `rigor: R2` — os
quatro nulos existem e somam 453.000 sorteios; o que falhava era o denominador **publicado**, nao
a medicao.

**Setima entrega — o que mudou e por que.** A sexta foi devolvida por defeito formal (evento
`000040`, `sub-agente-1-w`), reprovada em **dois** itens da ordem de verificacao da conformidade.
Reproduzi as duas medicoes por caminho proprio **antes** de editar, sobre
`outbox/resultado.md@sha256:c7de099ec5cce95b64f746134be64e8d720792bacc4b2e538c68cb63347bd649`
(1.109 linhas por `wc -l`, LF, zero bytes `CR`), e **as duas procedem**. Nao ha divergencia a
registrar: em nenhum dos dois casos a minha medicao contrariou a da devolucao.

| # | defeito devolvido | o que medi por caminho proprio | conserto |
|---|---|---|---|
| 1 | pinos `sha256` das tabelas tomados sobre a arvore em `CRLF`, sem convencao declarada e sem errata datada, sob `.gitattributes` com `* text=auto eol=lf` | `git config core.autocrlf` = `true`; `tr -cd '\r'` da `CR` = 47, 13, 24, 59, 42, 75, 60 nos **sete** `.txt`; os sete divergem do blob de `HEAD`; os 7 `.py` e o `.json` tem `CR = 0` e conferem dos dois lados — **8 dos 15 conferiam, 7 nao** | nova **§0.1**: errata datada com os dois digests de cada tabela, a convencao declarada, o `LF` identificado como o reproduzivel por checkout, e os pinos `CRLF` **preservados**, nao reescritos |
| 2 | contradicao interna na §7: *"4 das 9 comparacoes fora do limite"* (que inclui N4) contra *"o nulo da regra e o nulo do pipeline sao o mesmo nulo"*, treze linhas abaixo | as duas frases estavam mesmo incompativeis, porque `0,010` foi publicado **nu**, sem banda. Medi a resolucao do instrumento: o menor erro padrao possivel das medias de N4 (`R = 3.000`) e `0,0104`–`0,0107`, **maior que o proprio `0,010`** | a §7 passa a distinguir **contagem contra o limite nu** (4 das 9) de **divergencia sob banda de erro** (3 das 9, todas de N3, `z` de `2,33` a `14,75` ate na banda maxima). O `0,011` de N4 some no piso (`z = 1,05`) e no teto (`z = 0,33`): as linhas sobre N4 ficam de pe. Mesma correcao aplicada ao item 1 da tabela "Sexta entrega" |

Nenhum numero medido mudou nesta volta, e nenhum byte das oito tabelas anteriores foi tocado. Os
dois defeitos eram **de forma**: um de convencao de digest nao declarada, outro de limite
publicado sem a banda que o torna legivel. `estado_execucao: inconclusivo`, `rigor: R2` e a tese
`gamma/k` seguem como estavam.

**Dois artefatos novos**, ambos autorizados pelo papel (§9.6) e ambos em `LF`:
`outbox/codigo/banda-mc-das-medias.py` e `outbox/tabelas/banda-mc-das-medias.txt`. O script **nao**
reexecuta nulo nenhum — le as medias e os percentis que a saida bruta ja publica — e confere-se
antes de produzir, com tres ground truths fechados, `3 de 3` conferindo.

**Continuam fora do alcance, com a razao:** os dois achados `menor` de `RC-T-148-r5` e os tres de
`RC-T-148-r6` sao de merito, e a porta deles e `revisao-critica.js resolver/retirar`, que nao e
ato meu. O achado 3 de `r6` (pinos em `CRLF`) coincide com o defeito 1 desta devolucao e **esta
consertado** na §0.1, com alcance maior do que o dele: sete tabelas, nao duas.

**Oitava entrega — o que mudou e por que.** A setima foi devolvida por defeito formal (evento
`000046`, `sub-agente-1-x`), com **um** defeito, dentro desta outbox: a §15 afirma
*"Todos em `research/tarefas/T-148/outbox/`:"* e lista 16 arquivos, quando a outbox tem 18 alem do
proprio `resultado.md` — faltavam exatamente os dois artefatos que a setima volta criou. Reproduzi
a medicao por caminho proprio **antes** de editar, sobre
`outbox/resultado.md@sha256:8372f88878ac55d8184aef617a593349ad597af042d6a1089ffa254e9b347ee4`
(1.270 linhas por `wc -l`, `LF`, zero bytes `CR`), e **ela procede**:
`find research/tarefas/T-148/outbox -type f | wc -l` devolve **19**, e
`grep -n banda-mc research/tarefas/T-148/outbox/resultado.md` devolve `174, 220, 228, 229, 538,
539, 587` e **nenhuma** linha no intervalo `1234-1270`, que era a §15 inteira.

| # | defeito devolvido | o que medi por caminho proprio | conserto |
|---|---|---|---|
| 1 | §15 afirma uma universal sobre a outbox e lista 16 de 18 arquivos; o bloco "Como regenerar" lista 7 de 8 comandos | `find` = 19 arquivos (18 alem de `resultado.md`); a tabela tinha 16 linhas e o bloco 7 comandos; os ausentes sao `codigo/banda-mc-das-medias.py` e `tabelas/banda-mc-das-medias.txt` | duas linhas novas na tabela da §15 (18 de 18) e o comando `python research/tarefas/T-148/outbox/codigo/banda-mc-das-medias.py`, posto **depois** dos dois nulos porque le as saidas deles |

**Divergencia registrada, conforme o papel §9.1.** A sugestao nao vinculante da devolucao era
*"duas linhas na tabela da §15 e uma linha no bloco de comandos"*. Apliquei as tres, **e mais uma**:
medi as dependencias antes de editar e a ultima linha da §15 carregava uma **segunda universal
falsa da mesma classe** — *"Todos usam apenas `numpy`."*. Ela ja era falsa **antes** desta volta:
`codigo/pino-op591.py`, ja listado na §15 da versao devolvida (`8372f888...`), importa
`hashlib` e `os` e **nao importa `numpy`**. Acrescentar `codigo/banda-mc-das-medias.py` (`math`, `os`, `re`, `sys`) a
tornaria falsa para **dois dos oito**. Comando que mede:
`grep -n '^import \|^from ' research/tarefas/T-148/outbox/codigo/*.py` — 14 linhas, `numpy` em
**seis** dos oito arquivos. Trocada por uma contagem com denominador, nao por outra universal.
Nao converti isso em achado de merito nem abri oportunidade: e o mesmo defeito formal, na mesma
secao, e consertar so metade dele deixaria a §15 refutada pela propria outbox de novo.

**Nada mais mudou:** nenhum numero medido, nenhuma tabela de medicao, nenhum byte dos 17
artefatos de `outbox/codigo/` (8) e `outbox/tabelas/` (9) — e portanto nenhum dos `sha256`
publicados na §0.1 —, nem `estado_execucao: inconclusivo`, nem `rigor: R2`, nem a tese `gamma/k`.
A edicao desta volta e este bloco de registro mais a §15, e nada alem dos dois.

**Continua fora do alcance, com a razao:** os achados 1 e 3 de `RC-T-148-r7` (`z = 2` sem correcao
de multiplicidade; quantizacao a tres casas) e os dois `menor` de `RC-T-148-r5` sao de **merito**, e
a porta deles e `revisao-critica.js resolver/retirar`, que nao e ato meu. O achado 2 de `r7` (a §15
omite os dois artefatos novos) **e** este defeito formal, e esta consertado aqui. A §0.1 linha 220
diz *"ainda nao versionado"* para `banda-mc-das-medias.txt` e o arquivo hoje esta em `HEAD`: quem o
versionou foi o autocommit posterior a transicao `000043`, classe ja medida em `OP-640`, aberta — a
devolucao declarou isso fora do alcance e eu nao reescrevo a errata datada por cima.

---

## 0.1 Errata datada dos `sha256` das tabelas — CRLF na arvore, LF no checkout

*Setima reentrega, 2026-09-07. Defeito 1 da devolucao formal, evento `000040`
(`sub-agente-1-w`). **Reproduzi a medicao dele por caminho proprio antes de editar, e ela
procede** — inclusive na parte em que e mais ampla que o achado 3 de `RC-T-148-r6`.*

**O que estava errado.** `.gitattributes` deste repositorio declara `* text=auto eol=lf`, e diz
por escrito, no proprio comentario, que *LF e o que o git de fato guarda*. `git config
core.autocrlf` devolve `true`, entao a arvore de trabalho no Windows carrega `CRLF`. Os `sha256`
que este documento publica para as tabelas foram tomados sobre os bytes **da arvore**, em `CRLF`.
Um checkout limpo entrega `LF`, e portanto **os pinos publicados nao conferem contra o que o
checkout entrega**. A afirmacao de que *"nenhum dos 15 `sha256` de `outbox/codigo/` e
`outbox/tabelas/`"* mudou continua verdadeira quanto a **nao terem sido tocados**; o que ela nao
podia afirmar, e afirmava por omissao da convencao, e que os 15 conferissem do lado
reproduzivel. **Conferem 8 dos 15**, nao 15.

**Nao reescrevo os pinos.** O papel manda, em texto proprio, que pino tomado em `CRLF` receba
**errata datada com os dois digests** e a indicacao de qual e o reproduzivel por checkout, em vez
de ser reescrito — reescrever apagaria o registro de que a medicao ocorreu contra aqueles bytes.
Os valores `CRLF` publicados na §7 e adiante ficam onde estao, e esta secao e a convencao deles.

**Convencao, declarada aqui e valida para todo pino deste documento:** salvo onde a linha diga
`(LF)`, os `sha256` de `outbox/tabelas/*.txt` publicados no corpo sao **da arvore de trabalho, em
`CRLF`**. O digest **reproduzivel por checkout** e a coluna `LF` abaixo, conferida por
`git show HEAD:<caminho> | sha256sum`.

| arquivo (`outbox/tabelas/`) | bytes `CR` na arvore | `sha256` CRLF (o publicado) | `sha256` **LF** (reproduzivel por checkout) | `LF` == blob de `HEAD`? |
|---|---|---|---|---|
| `nulo-do-placar.txt` | 47 | `251200dc1db8351e...` | `9e7fe36a390afb8f...` | sim |
| `nulo-do-pipeline.txt` | 13 | `83bbdbb1a3d88a30...` | `6f4b4671c87876df...` | sim |
| `pino-op591.txt` | 24 | `244f0ac2cc09e1b8...` | `c72579528d554774...` | sim |
| `saida-k-livre-N1e9.txt` | 59 | `db85112fcb2f73b7...` | `10ea56d04842961d...` | sim |
| `saida-squarefree-N1e9.txt` | 42 | `b0eab0c52724c459...` | `8ac85e7103055668...` | sim |
| `tolerancia-e-desempate.txt` | 75 | `fa8f02b1bb59091e...` | `79260891b5b1384f...` | sim |
| `varredura-parametros.txt` | 60 | `d2f66a06cdb1df17...` | `aac6c00e8376cfc6...` | sim |
| `banda-mc-das-medias.txt` **(novo, 7a volta)** | 0 | — | `5c51609554de35f8...` | ainda nao versionado |

Os oito digests `LF` da tabela sao os que um checkout limpo reproduz; os sete `CRLF` sao os que a
arvore de trabalho desta maquina reproduz. Os **7 `.py` de `outbox/codigo/`** e
`outbox/tabelas/portao-precedencia.json` tem `CR = 0` no disco: os seus pinos ja sao `LF` e
conferem dos dois lados, sem errata. Por isso 8 dos 15 conferiam e 7 nao.

**Os dois artefatos novos desta volta nascem em `LF`**, com a convencao ao lado:
`outbox/codigo/banda-mc-das-medias.py` (`sha256` LF `a4518dba4eacd8cc...`, `CR = 0`) e
`outbox/tabelas/banda-mc-das-medias.txt` (`sha256` LF `5c51609554de35f8...`, `CR = 0`).

**Reproducao desta errata**, em qualquer maquina:

```
$ cat .gitattributes | grep 'text=auto'          # * text=auto eol=lf
$ git config core.autocrlf                        # true
$ tr -cd '\r' < <arquivo> | wc -c                 # bytes CR na arvore
$ sha256sum <arquivo>                             # digest CRLF (o publicado)
$ tr -d '\r' < <arquivo> | sha256sum              # digest LF
$ git show HEAD:<caminho> | sha256sum             # blob: confere com o LF
```

**O que isto nao toca.** Nenhum numero medido, nenhuma tabela de medicao, nenhum byte das sete
tabelas: elas nao foram reescritas, so foram pinadas pelo lado errado. `estado_execucao:
inconclusivo`, `rigor: R2` e a tese `gamma/k` seguem como estavam. O **defeito de ferramenta** que
produz este erro em serie — executor e revisor pinando `sha256` sobre a arvore `CRLF` — ja esta
enfileirado em `OP-649`, aberta; nao pedi duplicata, e o que esta errata cobre e a ausencia do
registro **dentro desta outbox**, que e ato meu.

---

## 1. Hipotese, predicao e criterios — pre-registrados, nao reescritos

Todos vieram congelados no bundle (`OP-591`, secao "Criterio de morte"), antes de qualquer
medicao minha. Nao alterei uma virgula deles.

- **Hipotese:** se os inteiros `k`-livres tem serie de Dirichlet `zeta(s)/zeta(ks)`, entao o erro
  `Q_k(x) - x/zeta(k)`, normalizado por `x^{1/(2k)}` e lido contra `u = log x`, oscila com
  frequencias `gamma_n/k` — porque os termos oscilatorios vem dos **zeros de `zeta(ks)`**, e
  `ks = 1/2 + i*gamma` da `s = 1/(2k) + i*gamma/k`.
- **Predicao:** no espectro, os maiores picos caem em `gamma_n/k` e **nao** em `gamma_n/j` para
  `j != k`.
- **Criterio de sucesso:** apoiada se os tres placares de `OP-591` se reproduzirem em `N = 10^9`.
- **Criterio de morte:** os quatro ramos de `OP-591`, respondidos um a um na §9.
- **Rigor pretendido:** R2 (medicao propria, reproduzida, com nulo declarado). **Nao R3**: o
  objeto ja tem claim confirmado (`C-090`) e nada aqui e original o bastante para subir.

---

## 2. Ambiente, e o que ele NAO autoriza a concluir

| item | valor | como foi obtido |
|---|---|---|
| maquina | 23,71 GB RAM, 8 nucleos / 12 logicos | `Get-CimInstance Win32_OperatingSystem` / `Win32_Processor` |
| memoria livre antes | 13,98 GB | idem, 2026-09-04T15:31:56-03:00 |
| carga de CPU antes | 31 % | `Win32_Processor.LoadPercentage` |
| pico de memoria do processo | 10,88 GB | `Get-Process python | WorkingSet64`, durante `k=2` |
| Python / NumPy | 3.14.7 / 2.4.4 | `python -c "import numpy,sys; print(...)"` |

**A maquina NAO estava quiescente.** Ha outras agendas autonomas rodando nos mesmos nucleos —
durante esta rodada havia de dois a quatro processos `python` simultaneos, contados por
`Get-Process python`. Por isso, e por `OP-440`:

- os tempos de parede abaixo sao **informativos**, nunca portao de aprovacao;
- **nao** publico `segundos_cpu_somada / segundos_parede`, porque nao instrumentei o consumo de
  CPU por processo — e sem esse numero o tempo de parede e "parede-de-uma-sessao-so". Quem for
  comparar custo com outra sessao nao pode usar estes segundos como denominador.

Tempos de parede medidos: `espectro-squarefree-gamma-meio.py` **153,5 s**;
`espectro-k-livre-gamma-sobre-k.py` **312 s** (`k=2` aos 72 s, `k=3` aos 160 s, `k=4` aos 312 s).
`OP-591` declara 161 s e 304 s em condicoes tambem nao quiescentes; as duas medicoes sao da mesma
ordem, e isso e tudo que se pode dizer delas.

---

## 3. Ground truth — antes de interpretar qualquer coisa

§3 do papel manda o programa se conferir contra tabela conhecida no proprio output. Os quatro
ancoramentos disponiveis, todos no output bruto:

| ancoramento | esperado | obtido | diferenca |
|---|---|---|---|
| densidade livre de quadrado | `1/zeta(2) = 0,607927102` | `0,607927124` | `+2,21e-08` |
| densidade livre de cubo | `1/zeta(3) = 0,831907373` | `0,831907372` | `-5,81e-10` |
| densidade livre de 4a potencia | `1/zeta(4) = 0,923938403` | `0,923938406` | `+3,08e-09` |
| regra de casamento transcrita | placar `/2 -> 8` nos 8 picos que `OP-591` publica para `k=2` | `{2: 8, 3: 0, 4: 0}` | exato |

**Declaracao exigida por `OP-447`** (grandeza nova ancorada em tabela de grandeza antiga): as
tres primeiras linhas exercitam `Q_k(N)/N`, que e **uma unica contagem no extremo do intervalo**.
A grandeza que este trabalho de fato le e a **posicao dos picos do espectro de
`E(x)/x^{1/(2k)}`**, funcao do interior do intervalo. Existe perturbacao que move a segunda e
deixa a primeira fixa — qualquer redistribuicao de `Q_k` que preserve `Q_k(N)` altera o espectro
e nao toca a densidade. Portanto o ancoramento aritmetico valida o **crivo**, nao o **espectro**;
o que valida a leitura espectral e a quarta linha (regra transcrita) mais a §4.

---

## 4. Reproducao — os tres placares saem identicos

Rodei os dois geradores **congelados**, sem editar uma linha. Os bytes vieram do `ANEXO A` das
instrucoes do bundle e o digest foi reconferido antes de rodar:

```
espectro-squarefree-gamma-meio.py   4958 bytes  sha256 fc92f775afdff1af...  PINO DO BUNDLE CONFERE
espectro-k-livre-gamma-sobre-k.py   4703 bytes  sha256 63e2758debf21e03...  PINO DO BUNDLE CONFERE
```

Saidas brutas: `outbox/tabelas/saida-squarefree-N1e9.txt` e
`outbox/tabelas/saida-k-livre-N1e9.txt`.

**Placar dos 8 maiores picos (`f` entre 4 e 30), `N = 10^9`:**

| `k` | `/2` | `/3` | `/4` | `OP-591` publica | confere? |
|---|---|---|---|---|---|
| 2 | **8** | 0 | 0 | 8 / 0 / 0 | sim |
| 3 | 0 | **6** | 0 | 0 / 6 / 0 | sim |
| 4 | 0 | 1 | **3** | 0 / 1 / 3 | sim |

A tabela de dez picos do gerador `k=2` tambem sai digito a digito igual a de `OP-591`
(`7,0706 / +0,007`; `10,5100 / -0,002`; `12,4997 / -0,013`; `15,2497 / +0,082`;
`16,4578 / -0,021`; `18,7957 / +0,006`; `23,9832 / -0,043`; `26,4845 / -0,001`;
`28,2184 / -0,010`; e o decimo, `34,7774`, sem par). **A reproducao e exata.** O que segue nao
questiona os numeros; questiona o que eles sustentam.

---

## 5. Ataque 1 — o placar depende dos parametros livres?

`espectro-k-livre-gamma-sobre-k.py` fixa sete escolhas sem justificar nenhuma: janela Hann,
`X_MIN = 10^3`, `M = 2^20`, `PAD = 2^26`, faixa de picos `(4, 30)`, remocao de media (nao detrend
linear) e uma lista de 20 zeros. Variei cada eixo **um de cada vez** a partir do baseline, com o
crivo recalculado do zero (`outbox/codigo/varredura-parametros.py`, saida em
`outbox/tabelas/varredura-parametros.txt`). A linha `baseline` reproduz o gerador congelado, o
que e o ground truth da propria varredura.

Separo as variantes em dois grupos, porque nao sao comparaveis: as **de estimador** (janela,
`X_MIN`, `M`, `PAD`, detrend) medem o mesmo objeto com outro instrumento; as **de definicao**
(faixa de picos, tamanho da lista de zeros) mudam o denominador e por isso mudam o placar por
construcao. Sao 15 variantes de estimador (incluindo o baseline) e 5 de definicao, por `k`.

**Placar de `k=2` (`/2` e o previsto):**

| variante | `/2` | `/3` | `/4` | grupo |
|---|---|---|---|---|
| baseline | **8** | 0 | 0 | estimador |
| janela=hamming | 7 | 0 | 1 | estimador |
| janela=blackman | 7 | 0 | 1 | estimador |
| janela=retangular | 5 | 1 | 0 | estimador |
| janela=kaiser8 | 7 | 0 | 1 | estimador |
| `X_MIN=1e2` | 8 | 0 | 0 | estimador |
| `X_MIN=1e4` | 7 | 1 | 0 | estimador |
| `X_MIN=1e5` | 5 | 2 | 1 | estimador |
| `M=2^18` / `2^19` / `2^21` | 8 / 8 / 8 | 0 | 0 | estimador |
| `PAD=2^24` / `2^25` / `2^28` | 8 / 8 / 8 | 0 | 0 | estimador |
| detrend=linear | 8 | 0 | 0 | estimador |
| faixa=(5,25) / (6,35) / (4,20) | 8 / 8 / 6 | 0 | 0 | definicao |
| zeros=10 / zeros=15 | 6 / 8 | 0 | 0 | definicao |

**Placar de `k=3` (`/3` e o previsto):**

| variante | `/2` | `/3` | `/4` | grupo |
|---|---|---|---|---|
| baseline | 0 | **6** | 0 | estimador |
| janela=hamming | **1** | 6 | 0 | estimador |
| janela=blackman | 0 | 4 | 0 | estimador |
| janela=retangular | 0 | 5 | 1 | estimador |
| janela=kaiser8 | 0 | 5 | 0 | estimador |
| `X_MIN=1e2` | **1** | 6 | 0 | estimador |
| `X_MIN=1e4` | 0 | 4 | 1 | estimador |
| `X_MIN=1e5` | **2** | **3** | 0 | estimador |
| `M=2^18` / `2^19` / `2^21` | 0 | 6 / 6 / 6 | 0 | estimador |
| `PAD=2^24` / `2^25` / `2^28` | 0 | 6 / 6 / 6 | 0 | estimador |
| detrend=linear | 0 | 6 | 0 | estimador |
| faixa=(5,25) / (6,35) / (4,20) | 0 | 7 / 6 / 7 | 0 | definicao |
| zeros=10 / zeros=15 | 0 | 5 / 6 | 0 | definicao |

### O que sobrevive

- **O divisor previsto vence em 20 de 20 variantes, nos dois `k`.** Nenhuma escolha de janela,
  janela temporal, resolucao ou detrend inverte a ordem. Este e o resultado robusto.
- **`M` e `PAD` nao importam.** Seis variantes de resolucao, placar identico ao baseline nos
  dois `k`. Isso responde diretamente a pergunta da tarefa sobre resolucao: o zero-padding de
  64x ja saturou, e `2^24` a `2^28` dao a mesma leitura.
- **O detrend linear nao muda nada.** Placar identico ao baseline nos dois `k`.

### O que NAO sobrevive, e o gerador nao avisa

- **O `0` de `gamma/2` em `k=3` nao e robusto a janela.** Ele vira `1` com Hamming, `1` com
  `X_MIN = 10^2` e `2` com `X_MIN = 10^5` — **3 de 15 variantes de estimador**. Sob a leitura A
  (a do codigo), o ramo 1 do criterio de morte **dispara em 3 das 15 variantes de estimador**,
  ainda que nao dispare no baseline.
- **`X_MIN = 10^5` derruba os dois `k` ao mesmo tempo:** `k=2` cai a `5/8` (o ramo 2 dispararia)
  e `k=3` cai a `3` em `/3` (a segunda metade do ramo 1 dispararia). O intervalo fica curto
  (`U = 9,21`, largura de lobulo `0,682`) e a tolerancia absoluta cresce junto — e o efeito e
  degradacao geral, nao inversao: `/3` continua sendo o divisor vencedor em `k=3`.
- **A janela retangular derruba `k=2` a `5/8`.** Leakage. E o unico caso em que `/3` marca ponto
  em `k=2`.

### Leitura conservadora

O **placar de `k`** — qual divisor vence — sobrevive a tudo que testei. O **valor exato** de cada
celula nao: ele se move de 8 para 5 e de 6 para 3 conforme a janela e o `X_MIN`, e os limiares
numericos do criterio de morte (`>= 7`, `< 4`, `>= 1`) foram fixados sobre uma unica escolha de
parametros que ninguem justificou. Um criterio de morte cujos limiares dependem da janela nao
esta pre-registrado no sentido forte.

---

## 6. Ataque 2 — quanto do placar e separacao, e quanto e desempate

A regra do gerador nao e "o alvo `gamma_n/j` esta perto do pico". E "entre os `j` cujo alvo mais
proximo esta a menos de 0,15 largura, vence o de **menor** erro". As duas coisas so coincidem
quando um unico divisor esta dentro da tolerancia.

**Geometria dos alvos** (`outbox/tabelas/nulo-do-placar.txt`), com largura de lobulo `0,454792` e
tolerancia `0,15 larg = 0,068219`:

| divisor | alvos na faixa (4,30) | cobertura da faixa |
|---|---|---|
| `/2` | 13 | 6,82 % |
| `/3` | 20 | 10,50 % |
| `/4` | 19 | 9,97 % |
| **total** | **52** | 27,29 % bruto, **24,05 % de uniao** |

**Sete pares de alvos de divisores diferentes colidem dentro da tolerancia** — isto e, estao mais
perto um do outro do que a tolerancia com que se decide a atribuicao:

```
gamma_2/3  =  7,0073  vs  gamma_1/2  =  7,0674   (0,132 largura)
gamma_10/4 = 12,4435  vs  gamma_3/2  = 12,5054   (0,136 largura)
gamma_3/2  = 12,5054  vs  gamma_6/3  = 12,5287   (0,051 largura)
gamma_14/4 = 15,2079  vs  gamma_4/2  = 15,2124   (0,010 largura)
gamma_6/2  = 18,7931  vs  gamma_12/3 = 18,8154   (0,049 largura)
gamma_8/2  = 21,6635  vs  gamma_15/3 = 21,7042   (0,089 largura)
gamma_9/2  = 24,0026  vs  gamma_18/3 = 24,0224   (0,044 largura)
```

**Quantos acertos sao decididos por desempate** (`outbox/tabelas/tolerancia-e-desempate.txt`):

| `k` | exclusivos | por desempate | sem nenhum divisor |
|---|---|---|---|
| 2 | 4 | **4** | 0 |
| 3 | 5 | **1** | 2 |
| 4 | 4 | 0 | 4 |

Metade do `8/8` de `k=2` e desempate. Mas os desempates sao **lopsided**, e isso importa: em
`k=2`, `/2` vence por `+0,007` contra `+0,139`, por `-0,013` contra `-0,064`, por `+0,082` contra
`+0,092`, por `+0,006` contra `-0,043`. Nenhum e apertado no sentido de "poderia ter ido para o
outro lado".

**O pico apertado de `k=3`, que a tarefa mandou atacar por nome:**

```
f = 7,0066
   alvo /2 mais proximo = 7,0674   erro -0,0608  (-0,1336 largura)  DENTRO da tolerancia 0,15
   alvo /3 mais proximo = 7,0073   erro -0,0007  (-0,0016 largura)  DENTRO da tolerancia 0,15
   |gamma_1/2 - gamma_2/3| = 0,0600 = 0,1320 largura
```

Os dois alvos estao **mais perto um do outro (0,132 larg) do que a tolerancia (0,150 larg)**. A
atribuicao a `/3` nao vem de separacao — vem de o erro para `/3` ser 84 vezes menor que o erro
para `/2`. Isso e forte como atribuicao **e vazio como exclusao**: nao existe resolucao que
separe dois alvos a 0,13 largura quando a tolerancia e 0,15. A pergunta da tarefa ("ela muda se
voce mudar a resolucao?") tem resposta medida na §5, e e **nao** — o que muda com resolucao e a
posicao do pico (que se move menos de 0,02 em `f` entre `PAD=2^24` e `PAD=2^28`), nao a distancia
entre os dois alvos, que e uma constante aritmetica.

**A consequencia disso para o criterio de morte 1 esta na §9, e nao e cosmetica.**

---

## 7. Ataque 3 — quantos casamentos o acaso produz com esta tolerancia

Este era, pela propria tarefa, "o buraco mais provavel". Medi a distribuicao nula do placar sob
**quatro** nulos independentes, sem tocar na regra de casamento (a funcao `placar()` e transcricao
literal do laco do gerador, e o ground truth dela esta na §3).

| nulo | o que sorteia | R |
|---|---|---|
| N1 | 8 frequencias iid uniformes em (4,30) | 200.000 |
| N2 | idem, com separacao minima de 1 largura de lobulo | 200.000 |
| N3 | 20 "zeros" falsos uniformes em `[14,13; 77,14]` + 8 picos uniformes | 50.000 |
| N4 | **pipeline inteiro**: sinal sintetico com 8 frequencias aleatorias, mesma janela, mesmo padding, mesma deteccao de pico | 3.000 |

`outbox/tabelas/nulo-do-placar.txt` e `outbox/tabelas/nulo-do-pipeline.txt`.

**Resultado — a tabela abaixo e de N1, e so de N1.**

*Errata desta reentrega (2026-09-07; defeito (a) da devolucao formal, evento `000034`).* A versao
anterior anunciava aqui *"N2, N3 e N4 concordam dentro de 0,01 nas medias"*, e a saida bruta que
esta propria outbox guarda refuta a universal. Medindo media a media contra N1, nos tres divisores
`/2`, `/3` e `/4`: **N2** difere `0,001 / 0,002 / 0,003`; **N4** difere `0,009 / 0,011 / 0,009`;
**N3** difere `0,101 / 0,021 / 0,055`. Sao **4 das 9** comparacoes fora de `0,010`, e a maior
delas — a media de `/2` em N3, `0,534` contra `0,433` de N1
(`outbox/tabelas/nulo-do-placar.txt` linha 41 contra linha 25) — o excede por um fator de
**10,1**. A tabela abaixo, portanto, **nao** vale como leitura dos quatro nulos; para as medias
dos outros tres, ver a saida bruta.

*Errata da setima reentrega (2026-09-07; defeito 2 da devolucao formal, evento `000040`).* As
**4 das 9** do paragrafo acima sao a contagem contra `0,010` **nu**, e `0,010` e um numero
escolhido, sem banda de erro. Publicada assim, ela contradizia — treze linhas abaixo, e de novo
no item 1 da tabela "Sexta entrega" — a frase de que N4 da praticamente os mesmos numeros que N1:
a unica das quatro comparacoes de N4 a cruzar `0,010` e `/3`, por `0,011`. As duas nao podiam ser
verdadeiras juntas, e a devolucao esta certa em recusa-las juntas. **O defeito e o limite nu, nao
as medias:** nenhum dos numeros acima muda, e nenhum foi remedido.

Medi a resolucao do proprio instrumento antes de escolher qual das duas frases fica de pe. Cada
media e uma media Monte Carlo de `R` sorteios, e o seu erro padrao e `sigma/sqrt(R)`; N1 roda
`R = 200.000` e N4 roda `R = 3.000`, entao **a media de N4 nao resolve `0,010`**. Como a saida
bruta publica `p50`, `p95`, `p99` e `max` mas nao `sigma`, limitei `sigma` pelos dois lados e
rodei o teste nos dois — nenhuma cota sozinha decide:

- **teto** (Bhatia-Davis, `Var <= (max - mu)*mu`): o `sigma` maximo possivel, logo a banda
  maxima, logo o teste **mais dificil de passar para declarar divergencia**;
- **piso** (`E[X^2] = E[X] + E[X(X-1)]`, com `E[X(X-1)] >= 0,04*g(p95) + 0,01*g(p99)`,
  `g(x) = x(x-1)`, caudas que os percentis publicados ja garantem): o `sigma` minimo plausivel,
  logo a banda minima, logo o teste **mais dificil de passar para declarar igualdade**.

`outbox/codigo/banda-mc-das-medias.py` (`sha256` LF `a4518dba4eacd8cc...`), saida em
`outbox/tabelas/banda-mc-das-medias.txt` (`sha256` LF `5c51609554de35f8...`). Ele **nao** reexecuta
nulo nenhum: le as medias e os percentis ja publicados e confere-se antes de produzir, com tres
ground truths fechados (Bhatia-Davis exato em `Bernoulli(0,3)`; a identidade `E[X^2]`; e
`piso <= Var real <= teto` numa `pmf` explicita), **3 de 3 conferem**. As nove comparacoes:

| nulo | div | `R` | `\|dif\|` | `> 0,010` nu? | `SE_dif` piso | `SE_dif` teto | `z` piso | `z` teto |
|---|---|---|---|---|---|---|---|---|
| N2 | `/2` | 200.000 | 0,001 | nao | 0,00186 | 0,00444 | 0,54 | 0,22 |
| N2 | `/3` | 200.000 | 0,002 | nao | 0,00182 | 0,00624 | 1,10 | 0,32 |
| N2 | `/4` | 200.000 | 0,003 | nao | 0,00181 | 0,00627 | 1,65 | 0,48 |
| **N3** | `/2` | 50.000 | **0,101** | **SIM** | 0,00308 | 0,00685 | **32,76** | **14,75** |
| **N3** | `/3` | 50.000 | **0,021** | **SIM** | 0,00291 | 0,00901 | **7,21** | **2,33** |
| **N3** | `/4` | 50.000 | **0,055** | **SIM** | 0,00295 | 0,00891 | **18,66** | **6,17** |
| N4 | `/2` | 3.000 | 0,009 | nao | 0,01079 | 0,02270 | 0,83 | 0,40 |
| N4 | `/3` | 3.000 | 0,011 | **SIM** | 0,01050 | 0,03295 | 1,05 | 0,33 |
| N4 | `/4` | 3.000 | 0,009 | nao | 0,01046 | 0,03304 | 0,86 | 0,27 |

**A leitura corrigida, e ela e uma so nas duas cotas.** Sob o limite nu: 4 das 9. Sob a banda,
**3 das 9 divergem, e as tres sao de N3** — sobrevivem ate ao teto, onde a banda e maxima
(`z = 14,75`, `2,33`, `6,17`), portanto divergem mesmo. O `0,011` de N4 em `/3` **nao** e
divergencia: some ate no piso, onde a banda e minima (`z = 1,05`), e no teto vale `z = 0,33`.
Os menores erros padrao possiveis das medias de N4 sao `0,0104`–`0,0107` — **maiores que o proprio
`0,010`** —, ou seja, o limite publicado era mais fino do que o instrumento resolve em `R = 3.000`.
Onde o limite nu e o erro padrao discordam, quem decide e o erro padrao.

Isto **confirma** a premissa da sugestao nao vinculante da devolucao (`RC-T-148-r6`, achado 1),
que chegava a *"3 das 9, todas em N3"* pela mesma aritmetica livre de distribuicao; refiz a conta
por caminho proprio antes de adotar, e o meu piso acrescenta o outro lado — nao basta que N4
sobreviva ao teto, ele tambem some no piso. Logo **as linhas seguintes, sobre N4, ficam de pe**, e
o que se corrige e o denominador: `4 das 9` e contagem contra `0,010` nu, **nao** contagem de
nulos divergentes.

**O que nao muda:** N3 continua divergindo de N1, e a tabela abaixo continua sendo de N1 e so de
N1 — o conserto da sexta volta sobrevive inteiro. O que caiu foi a leitura de `0,010` como se
fosse criterio de divergencia.

| divisor | media do nulo | p95 | p99 | observado | `P(X >= observado)` |
|---|---|---|---|---|---|
| `/2` | 0,433 | 2 | 2 | **8** (`k=2`) | **0** em 200.000 (`< 5e-6`) |
| `/3` | 0,742 | 2 | 3 | **6** (`k=3`) | **1e-5** |
| `/4` | 0,749 | 2 | 3 | 3 (`k=4`) | **0,032** |
| `/2` | 0,433 | — | — | **0** (`k=3`) | **1,000** |

E o nulo do pipeline inteiro (N4) da os mesmos numeros dentro do erro padrao — media `0,424 /
0,753 / 0,758`, `P(/2 >= 8) = 0`, `P(/3 >= 6) = 0` em 3.000 —, o que significa que leakage,
lobulos laterais e a deteccao de maximo local **nao** inflam o placar. **Dentro do erro padrao**
e a qualificacao que a errata acima mede, e nao uma figura de linguagem: as tres diferencas de
N4 contra N1 valem `z = 0,83`, `1,05` e `0,86` sob a banda **minima** possivel, e `0,40`, `0,33`
e `0,27` sob a maxima (`outbox/tabelas/banda-mc-das-medias.txt`). Nenhuma alcanca `2`. O `0,011`
de `/3` cruza o limite nu de `0,010` e nao cruza banda nenhuma, porque `R = 3.000` nao resolve
`0,010` — o menor erro padrao possivel dessa media e `0,0104`. Nesse sentido, e so nesse, o nulo
da regra e o nulo do pipeline sao o mesmo nulo: **N4 nao se distingue de N1 nesta medicao**, o
que nao e o mesmo que provar que sao identicos, e com `R = 3.000` esta medicao nao teria como
provar.

### O que isto confirma

- **`8/8` em `/2` no `k=2` nao e acaso.** Zero ocorrencias nos **quatro** nulos, cada um com o
  seu denominador: **200.000** sorteios em N1 e em N2, **50.000** em N3 e **3.000** em N4.
  *(Errata desta reentrega, 2026-09-07; defeito (b) do evento `000034`: a versao anterior lia
  "em 200.000 sorteios, nos tres nulos", denominador que a tabela vinte e uma linhas acima ja
  contradizia ao declarar N3 com 50.000.)*
- **`6/8` em `/3` no `k=3` nao e acaso.** `p = 1e-5` (2 ocorrencias em 200.000), e `0` em 50.000
  no nulo de alvos embaralhados.

### O que isto DERRUBA, e e o achado desta secao

- **`P(placar de /2 == 0)` entre `0,58` e `0,64`, conforme o nulo.** "Em `k=3` os picos de
  `gamma/2` desaparecem por completo" — que `OP-591` apresenta como a parte que decide, e a que o
  criterio de morte 1 dedica metade do texto — **e o desfecho mais provavel do acaso nos quatro
  nulos**: `0,6396` em N1, `0,6388` em N2, `0,5772` em N3 e `0,6377` em N4
  (`outbox/tabelas/nulo-do-placar.txt` linhas 29, 37 e 45; `outbox/tabelas/nulo-do-pipeline.txt`
  linha 11). Com 13 alvos cobrindo 6,8 % da faixa e 8 picos, zero acertos e o desfecho modal em
  todos eles. **Esse numero nao informa nada**, e apresenta-lo como controle discriminante e erro
  de leitura, nao de medicao.
  *(Errata desta reentrega, 2026-09-07; efeito do defeito (a) do evento `000034`: a versao
  anterior publicava `0,64` como valor unico e dizia "quase dois tercos". O achado sobrevive nos
  quatro nulos, mas N3 — o mais adversarial, o que embaralha os alvos — da `0,5772`, e `0,58`
  nao e quase dois tercos.)*
- **`3/8` em `/4` no `k=4` nao passa por multiplicidade.** `p = 0,032` isolado; mas o desenho
  testa 3 divisores em 3 valores de `k` — nove comparacoes. Sob Bonferroni o limiar seria
  `0,0056`, e `0,032` nao chega la. A propria `OP-591` ja declara `k=4` como fraco; o nulo
  quantifica **quanto**: e ruido pelo padrao do proprio desenho.

**Somando: dos quatro numeros que sustentam a tese, dois sao esmagadores, um e nulo e um e
ruido.** A tese continua de pe — mas de pe sobre dois numeros, nao quatro.

---

## 8. Ataque 4 — a derivacao de Perron localiza mesmo os polos em `s = 1/(2k) + i*gamma/k`?

Confira o argumento, nao os numeros. Aqui esta ele, com as hipoteses nomeadas.

**Passo 1 — a serie.** Para `Re(s) > 1`, com `q_k(n) = 1` se `n` e `k`-livre:

```
sum_{n>=1} q_k(n) n^{-s} = prod_p (1 + p^{-s} + ... + p^{-(k-1)s})
                         = prod_p (1 - p^{-ks})/(1 - p^{-s})
                         = zeta(s)/zeta(ks).
```

A soma geometrica finita por primo e exata; `Re(ks) = k*Re(s) > 1` para todo `k >= 2`, logo o
produto do denominador converge. **Este passo e identidade, nao aproximacao.**

**Passo 2 — Perron.** Para `c > 1`,

```
Q_k(x) = (1/2pi i) * integral_{c-i.inf}^{c+i.inf} [zeta(s)/zeta(ks)] * x^s/s ds.
```

**Passo 3 — os polos, deslocando o contorno para a esquerda.** O integrando
`F(s) = zeta(s) x^s / (zeta(ks) s)` tem:

| polo | origem | contribuicao |
|---|---|---|
| `s = 1` | polo simples de `zeta(s)` | `x/zeta(k)` — o termo principal |
| `s = 0` | o `1/s` de Perron | constante (residuo `zeta(0)/zeta(0) = 1`) |
| `s = rho/k`, `rho` zero nao-trivial de `zeta` | **zero de `zeta(ks)`** | oscilatorio |
| `s = -2m/k`, `m >= 1` | zeros triviais de `zeta(ks)` | real negativo, decai |

O terceiro e o que interessa. `zeta(ks) = 0` exige `ks = rho`, logo `s = rho/k`. Com
`rho = beta + i*gamma`:

```
s = beta/k + i*gamma/k,   e sob RH (beta = 1/2):   s = 1/(2k) + i*gamma/k.
```

O residuo em `s = rho/k`, para `rho` zero simples, e
`zeta(rho/k) * x^{rho/k} / [ (rho/k) * k * zeta'(rho) ]`, e o fator `x^{rho/k} = x^{beta/k} *
e^{i*(gamma/k)*log x}` da, em `u = log x`, **amplitude `e^{u*beta/k}` e frequencia `gamma/k`**.
Normalizando por `x^{1/(2k)} = e^{u/(2k)}` sob RH, sobra oscilacao pura de frequencia `gamma/k`.

**A localizacao esta certa. O criterio de morte 3 NAO dispara.** Mas quatro hipoteses foram
usadas, e tres delas a `OP-591` nao nomeia:

1. **RH e usada — e so para metade da previsao.** A **frequencia** `gamma/k` sai da parte
   *imaginaria* do zero e vale **com ou sem RH**. O **expoente** `1/(2k)` sai da parte *real* e
   so vale se `Re(rho) = 1/2`. Como `OP-591` testa posicao e nao amplitude, a parte que ela mede
   e justamente a **incondicional**; a parte condicional a RH e a que ela declara ter assumido.
   Isso e favoravel a tese, e vale registrar com clareza porque a OP nao faz essa separacao.
2. **Simplicidade dos zeros.** Zero multiplo daria polo de ordem maior e termos
   `u^{m} e^{i(gamma/k)u}` — a **frequencia nao muda**, so a envoltoria. Nao ameaca a previsao
   testada.
3. **`zeta(rho/k) != 0`.** Se `zeta` se anulasse tambem em `rho/k`, o polo seria cancelado e
   aquele `gamma` sumiria do espectro.

   **Errata desta reentrega** (defeito demonstrado na devolucao formal, evento `000010`; e o
   achado 4 de `RC-T-148`): a versao anterior fechava este passo com *"`zeta` nao tem zero fora da
   linha critica"*, e essa premissa e **falsa como escrita** — os zeros triviais de `zeta` estao em
   `s = -2, -4, -6, ...`, todos fora da linha critica. A conclusao sobrevive, mas so quando o
   argumento e partido em dois, e as duas metades nao tem o mesmo estatuto:

   - **`rho/k` nao e zero trivial — e isto e incondicional.** Os triviais sao reais negativos
     (`Im = 0`, `Re < 0`), enquanto `rho/k = beta/k + i*gamma/k` tem `Re = beta/k > 0` (para
     `0 < beta < 1`, que e a faixa critica, sem RH) e `Im = gamma/k != 0` (o menor
     `gamma_1 = 14,1347` da `gamma_1/k >= 3,5336` para `k <= 4`). Duas razoes independentes, e
     nenhuma delas usa RH;
   - **`rho/k` nao e zero nao-trivial — e isto usa RH.** Sob RH todo zero nao-trivial tem parte
     real `1/2`, e `Re(rho/k) = 1/(2k) <= 1/4 < 1/2` para todo `k >= 2`.

   **Segunda errata desta secao** (2026-09-06; defeito 2 da devolucao formal, evento `000016`): a
   versao anterior deste mesmo passo publicava `gamma_1/k >= 3,5337` para `k <= 4`, e a
   desigualdade e **falsa na direcao escrita**, nas duas leituras possiveis de `gamma_1`. Medido
   por caminho proprio, em `python`, antes de editar: `14,1347/4 = 3,533675` (o valor truncado que
   a propria linha publica) e `14,134725141734693/4 = 3,533681285433673` (o valor completo) — os
   dois **menores** que `3,5337`. O piso correto com quatro casas decimais e `3,5336`, que vale nas
   duas leituras, e e o que a linha acima diz agora. **A conclusao do passo nao depende do
   algarismo:** o que ela precisa e `Im != 0`, e `3,53` esta a mais de uma ordem de grandeza de
   zero. O defeito era do numero publicado, nao do argumento.

   Logo o polo existe. **Sem RH, so a primeira metade se fecha:** sem RH nao se sabe onde estao os
   zeros nao-triviais, e `rho/k` poderia ser um deles.

   *Divergencia registrada:* o achado 4 de `RC-T-148` sugere a redacao *"nem zero trivial com
   parte real positiva"*. Nao publiquei essa forma porque ela restringe um conjunto vazio — nao
   existe zero trivial com parte real positiva — e leria como se a exclusao dependesse de uma
   condicao, quando ela e imediata. A clausula acima diz a mesma coisa sem essa sugestao.
4. **Convergencia do deslocamento de contorno — e este e o furo real.** O deslocamento exige
   controle de `1/zeta(ks)` a esquerda de `Re(ks) = 1`, e isso **nao e conhecido** com forca
   suficiente para transformar a soma sobre polos numa formula explicita convergente para
   `Q_k(x)`. E por isso que o termo de erro de `Q_2(x)` continua sendo problema classico em
   aberto. O que a derivacao entrega com rigor e **onde estao os polos**; a representacao de
   `E(x)` como soma literal sobre eles e **heuristica**.

**Leitura conservadora, que e a que o papel manda adotar em divergencia:** a atribuicao de causa
esta correta no que a medicao testa (posicao dos picos), e o mecanismo e classico. A palavra
"derivacao" em `OP-591` sugere mais rigor do que existe no passo 4, e a entrega nao deve herdar
essa sugestao.

---

## 9. Precedencia — o caso `k=2` ja e claim confirmado deste projeto

**As cinco raizes efetivamente varridas, lidas do campo `raizes` da saida bruta
`outbox/tabelas/portao-precedencia.json` (`sha256 2ba0b786d3b8ca67...`):**

1. `fontes-legadas/brain/REGISTRY.md`
2. `fontes-legadas/brain/.research/RETRACTIONS.md`
3. `fontes-legadas/brain/.research/STATE.md`
4. `research/evidencias`
5. `research/oportunidades`

`artigos/` **nao esta entre elas**, e nenhum arquivo sob `artigos/` entrou nos 1.390 arquivos
varridos. O denominador correto desta secao e, portanto, *"zero hits adicionais para estas 12
consultas nestas cinco raizes"* — nunca *"zero precedentes no repositorio"*, que e o negativo que
o §0.2 do papel proibe escrever sobre uma populacao que a busca nao alcancou.

**Errata desta reentrega** (defeito demonstrado na devolucao formal, evento `000010`): a versao
anterior desta secao concluia sobre precedencia interna sem declarar as raizes, e a unica
ressalva que publicava (§12, item 8) era mais estreita do que o buraco — falava so de
`artigos/INDEX.md`, quando o que ficou de fora do portao foi `artigos/` inteiro.

O portao (`portao-precedencia.js buscar`, 12 consultas, 5 raizes, 1.390 arquivos varridos,
2 controles positivos — `C-090` e `squarefree`, ambos passaram —, 95 hits) achou, em
`fontes-legadas/brain/REGISTRY.md` linha 206:

> `C-090` | Ressonancias de Riemann na FFT do residuo de crivo squarefree normalizado
> `$x^{-1/4}$` | ✅ | `generate_plots.py`. **Tipo: verificacao numerica** (freq. gamma/2
> preditas a priori pela estrutura zeta(s)/zeta(2s) = formula de Weil), **nao teorema novo**.
> Risco de artefato baixo (freq. nao-ajustadas). Promovido a R3 como verificacao
> (auditoria P-012) | 30/mai

**Como ler esta transcricao.** Ela e integral **no conteudo das celulas**; os delimitadores
externos da linha e as crases sao meus. A versao anterior desta entrega publicava a universal
*"nada da linha 206 foi elidido"*, que e **falsa** — defeito demonstrado na devolucao formal
(evento `000028`) e remedido por mim antes de corrigir, contra
`bundle/arquivos/fontes-legadas/brain/REGISTRY.md@sha256:c11f467aa6b20289`, linha 206. Sobram
**duas** delecoes e **quatro** acrescimos: a fonte abre a linha com a barra vertical antes de
`C-090` e a fecha com outra depois de `30/mai`, e a transcricao acima elide os dois
delimitadores externos; e a fonte traz **2** crases na linha, contadas por `tr -cd` sobre ela,
contra **6** nas cinco linhas do bloco acima — as quatro extras sao minhas, em `C-090` e em
`$x^{-1/4}$`. O conteudo das celulas confere, e e sobre ele que a leitura desta secao se apoia.
Acentos e letras gregas aparecem transliterados (`Ressonancias`, `gamma/2`, `zeta(s)`), que e a
convencao ASCII deste documento inteiro; o campo de estado, ao contrario, e reproduzido
como o glifo que a fonte usa (`✅`). **A fonte congelada nao escreve o token `CONFIRMED`
nesse campo, e uma versao anterior desta entrega escrevia — era interpolacao minha, nao
transcricao.** Medido em `bundle/arquivos/fontes-legadas/brain/REGISTRY.md`:
`grep -ic "confirmed"` devolve **0** no arquivo inteiro (35.690 bytes), e
`sed -n '206p' | cat -A` mostra `M-bM-^\M-^E` no terceiro campo, que e a codificacao UTF-8
de `U+2705`. O token `CONFIRMED` desta entrega vinha do campo `legado_status` do dossie
`research/evidencias/brain/C-090/evidencia.md`, que **foi excluido do bundle de proposito** (ver
o paragrafo seguinte), e nao do `REGISTRY.md`.

O dossie `research/evidencias/brain/C-090/evidencia.md` classifica `C-090` como
`tipo_enunciado: reproducao_resultado_conhecido`, `originalidade: conhecida`, `rigor: R3`.

**Proveniencia destes tres campos, declarada: eles NAO sao cobertos por copia congelada
deste bundle.** Medido por mim, dentro da pasta desta tarefa:
`find bundle -iname '*C-090*'` devolve **vazio**;
`grep -rn "originalidade: conhecida" bundle/` devolve **vazio**;
`grep -c originalidade outbox/tabelas/portao-precedencia.json` devolve **0**. Nenhum
artefato congelado desta tarefa sustenta os tres campos, e o portao de precedencia nao os
leu — ele varreu `REGISTRY.md`, nao o dossie. **A ausencia nao e lacuna do bundle: e exclusao
deliberada, e a razao esta congelada dentro do proprio bundle.** `bundle/prova-contexto.md:78`
declara que esse dossie *"esta em fase `preparada` em research/migracao/propriedade.md, logo NAO
e autoritativo; o enunciado autoritativo entra pelo REGISTRY da raiz legada
(fontes-legadas/brain/REGISTRY.md, linha 206). Incluir os dois seria dual-write."* A frase acima
e, portanto, **coordenada nao resolvida no bundle, apoiada em fonte que o proprio bundle
classificou nao autoritativa**, e fica marcada como tal em vez de apagada: ela nomeia o arquivo
vivo a conferir, o que se espera achar la, e a ressalva de que conferi-lo **nao** produz
enunciado autoritativo — quem quiser o enunciado autoritativo le a linha 206 do `REGISTRY.md`
congelado, transcrita acima. A versao anterior publicava so *"nao esta neste bundle"*, que e a
formulacao mais fraca e mandava o proximo leitor a essa fonte sem o avisar disso: defeito
demonstrado na devolucao formal (evento `000028`).

**Isto nao muda nenhuma conclusao desta entrega.** O que sustenta *"o caso `k=2` e
validacao numerica de `C-090`"* e a linha 206 do `REGISTRY.md` congelado, transcrita acima
e conferida celula a celula (nao byte a byte: ver o paragrafo acima): ela ja diz **verificacao
numerica**, **nao teorema novo** e
**promovido a R3**. Os tres campos do dossie sao corroboracao redundante, nao a premissa.

**`OP-591` §"Busca de duplicata" afirma o oposto**: *"nenhum `C-ID` cobre os picos em `gamma/2`
do crivo squarefree"*. A afirmacao esta errada: `C-090` cobre o enunciado, a normalizacao
`x^{-1/4}` e o mecanismo `zeta(s)/zeta(2s)` — os tres.

Consequencia, pelo §0.2 do papel `agente-cientifico` (*"tema toca claim confirmado -> nao e
descoberta; a tarefa e validacao numerica de `<ID>`"*):

- o caso **`k=2` desta tarefa e validacao numerica de `C-090`**, com `N` mil vezes maior
  (`10^9` contra o que o legado usou) e nove picos em vez de um;
- o unico eixo desta medicao **nao** coberto por `C-090` e a **dependencia em `k`** (`k=3`,
  `k=4`). Isso nao o torna original: ver §10, ramo 4.

### 9.1 Um segundo precedente interno, achado pela revisao critica e nao por este portao

Porque o portao nao varreu `artigos/`, ele nao podia achar o que havia la. `RC-T-148`
(`agente-1`, severidade `maior`, achado 1) buscou nessa raiz e achou um **segundo** precedente
interno:
`artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_spectralsquarefree.tex`,
secao 5. Segundo o parecer, esse texto ja traz:

- **a mesma derivacao** — `zeta(2s) = 0` implica `2s = rho_n = 1/2 + i*gamma_n`, transladando os
  polos para `Re(s) = 1/4`, com `s = rho_n/2 = 1/4 + i*gamma_n/2`;
- **a mesma normalizacao** — `E(e^u) e^{-u/4}` como soma de cossenos em `gamma_n u/2`;
- **a mesma medicao, por outro caminho** — FFT com janela de Hanning, `N = 10^7`, grade de `2^19`
  pontos, tabela dos cinco primeiros `gamma_n/2` contra os picos, com SNR e p-valor empirico sob
  embaralhamento;
- e, em prosa, a declaracao de que a rota via Perron ja e conhecida na literatura.

**Cito o parecer como fonte, e nao o artigo.** O arquivo nao esta no bundle e a etapa 1 do papel
nao me autoriza a abri-lo; a propria devolucao formal e explicita em nao exigir que eu o releia.
O que registro aqui e o achado de `RC-T-148`, com atribuicao, nao uma leitura minha — nao conferi
os trechos citados acima contra o arquivo, e essa conferencia continua por fazer nesta entrega.

**O que isso muda:** ha **ao menos dois** precedentes internos, nao um. `C-090` cobre o enunciado
numerico do caso `k=2`; o `paper_spectralsquarefree.tex` §5, segundo o parecer, cobre tambem a
**derivacao** que a §8 desta entrega auditou. A consequencia do §0.2 do papel nao muda de direcao
— continua sendo *validacao numerica*, nao descoberta —, ela so fica mais forte.

**Errata desta reentrega** (2026-09-06; defeito 3 da devolucao formal, evento `000016`; e o achado
correspondente de `RC-T-148-r2`): a versao anterior escrevia *"ha **dois** precedentes internos,
nao um"*, e `dois` e uma **contagem**, nao um piso. Contagem exige denominador, e esta entrega nao
tem nenhum: a §12, item 8, declara que ela *"nao mediu precedencia no acervo de artigos, em ponto
nenhum"*, e quatro paragrafos acima esta escrito que nao conferi os trechos citados contra o
arquivo. Refiz a medicao por caminho proprio antes de corrigir — parser JSON sobre o campo
`raizes` de `outbox/tabelas/portao-precedencia.json`
(`sha256 2ba0b786d3b8ca678e5d82de18b20a691390d6dc9fe762c8e6ef9359998a8cf1`) devolve exatamente
cinco raizes, e **nenhuma delas esta sob `artigos/`**. Logo o unico enunciado que a evidencia
sustenta e um **piso**: *"ao menos dois precedentes internos, sendo um deles fora das raizes que
esta entrega varreu"*. A §9, uma subsecao acima, instalou o denominador correto na direcao
oposta — *"zero hits adicionais para estas 12 consultas nestas cinco raizes"*, nunca *"zero
precedentes no repositorio"* —; escrever `dois` quebrava a mesma disciplina contando **para cima**
sobre a populacao nao varrida, em vez de para baixo. `ao menos` aqui nao e hedge de cortesia: e o
denominador.

**O que isso NAO muda:** a §8 continua valendo como auditoria independente do argumento, porque
foi feita sem ver o artigo, e ela ja recusava o ineditismo da derivacao por outro motivo (o passo
4, heuristico). O que cai e a ideia de que §9 tinha encontrado o unico precedente que havia.

---

## 10. Criterio de morte, ramo por ramo

### Ramo 1 — `k=3` deve separar: `/2` com 0 acertos, `/3` com >= 4

**O ramo tem duas leituras, e sob a leitura literal do seu proprio texto ele DISPARA.**
(A versao anterior desta entrega abria dizendo que o ramo *"nao esta bem definido"*; ver a errata
mais abaixo nesta subsecao — a ambiguidade era resoluvel sem olhar o resultado, e eu nao a
resolvi.)

O criterio diz: falha *"se `gamma/2` casar com **1 ou mais** dos 8 maiores picos em `k=3`"*, e o
ramo 2 define casar como *"dentro de 0,15 largura de lobulo"*. Mas o codigo que produz o placar
atribui cada pico ao divisor de **menor** erro entre os que estao dentro da tolerancia. As duas
regras divergem exatamente neste dado:

| leitura | `gamma/2` em `k=3` | ramo 1 |
|---|---|---|
| **A** — melhor divisor dentro da tolerancia (o que o codigo faz) | **0** | nao dispara |
| **B** — qualquer divisor dentro da tolerancia (a letra do criterio) | **1** | **DISPARA** |

O pico responsavel e o `f = 7,0066`: esta a `-0,134` largura de `gamma_1/2` — dentro da
tolerancia declarada — e a `-0,002` de `gamma_2/3`.

A segunda metade do ramo (`/3` com pelo menos 4) **nao dispara em nenhuma das duas leituras**:
`/3 -> 6` nas duas.

**Nao resolvo a ambiguidade a favor de nenhum lado, e nao devo.** Escolher a leitura depois de
ver o resultado e exatamente o que o pre-registro existe para impedir. Registro que o criterio
tem duas leituras, que elas discordam, e que quem tem autoridade para fixar a regra e decidir o
merito e o `revisor-critico`. Fica proposta a oportunidade correspondente.

**Errata desta reentrega** (achado 3 de `RC-T-148`; nao estava entre os tres defeitos da
devolucao formal, e corrijo junto porque e o mesmo texto): *"nao escolho a leitura com base no
resultado"* e *"a leitura nao pode ser fixada"* sao afirmacoes diferentes, e a versao anterior
publicava a primeira como se fosse a segunda, abrindo o ramo com *"este ramo nao esta bem
definido"*. A primeira continua de pe. A segunda e falsa, e o desambiguador estava **congelado no
bundle, antes de qualquer medicao minha**: o proprio texto do criterio, em
`bundle/tarefa.md:11`, escreve *"(Medido hoje: 0 e 6.)"* — e `0` para `/2` em `k=3` e o que a
leitura A produz, nao a B, que da `1`. Quem escreveu o criterio ja media pela regra do codigo.
Eu nao procurei esse desambiguador antes de declarar o ramo mal definido, e devia ter procurado.

Isso **nao muda o veredito desta entrega**, e de proposito: fixar a regra e ato do
`revisor-critico`, nao meu, e o registro acima e evidencia para ele — nao a decisao. O que muda e
a afirmacao sobre a ambiguidade, que era mais forte do que os fatos sustentam.

Registro tambem, para nao esconder os dois lados que enfraquecem o proprio ramo:

- a metade "`/2` com 0 acertos" **nao teria poder mesmo se fosse inequivoca**, porque
  `P(X = 0)` fica entre `0,58` e `0,64` sob os quatro nulos (§7);
- **mesmo sob a leitura A**, que e a que salva o criterio no baseline, ele **dispara em 3 das 15
  variantes de estimador** (§5): `/2 -> 1` com janela Hamming, `/2 -> 1` com `X_MIN = 10^2`,
  `/2 -> 2` com `X_MIN = 10^5`. O `0` publicado e do baseline, nao do fenomeno.

### Ramo 2 — `k=2` com menos de 7 dos 8 picos em `gamma_n/2`

**NAO dispara no baseline**, e nas duas leituras: `8/8` sob A e sob B, na tolerancia declarada.
Sustentado por `p < 5e-6` em N1 e em N2, que rodaram 200.000 sorteios cada, com
`P(X >= 8) = 0` tambem em N3 (50.000) e em N4 (3.000) (§7).

Mas **dispara em 2 das 15 variantes de estimador** (§5): janela retangular (`5/8`) e
`X_MIN = 10^5` (`5/8`). Nas duas, `/2` continua sendo o divisor vencedor — o que cai e a
contagem, nao a ordenacao. Se o ramo tivesse sido escrito sobre "qual divisor vence" em vez de
"quantos dos 8", nao dispararia em variante nenhuma.

### Ramo 3 — a derivacao de Perron nao localizar os polos em `s = 1/(2k) + i*gamma/k`

**NAO dispara.** A derivacao localiza (§8). Com a ressalva de que a frequencia e incondicional e
o expoente depende de RH, e de que a representacao de `E(x)` como soma sobre os polos e
heuristica, nao teorema.

### Ramo 4 — fonte publicada que ja enuncie a dependencia em `k`, **e** o lab encerrado como achado deste projeto

**NAO TESTAVEL nesta tarefa, e isto nao e desculpa — e limite declarado.** A etapa 1 do papel
`agente-cientifico` nao usa rede e o bundle nao contem literatura externa; a montagem registrou
isso em `Referencias nao resolvidas`. `OP-591` ja declarava a mesma lacuna (*"Nao busquei
literatura externa"*).

O que **e** testavel e foi testado: precedencia **interna**. E ela existe, para `k=2`
(§9, `C-090`), e ha um segundo precedente interno que este portao nao alcancou e que `RC-T-148`
achou (§9.1). Nenhum dos dois e "fonte publicada" no sentido do ramo 4 — sao artefatos deste
repositorio —, entao o ramo continua nao testavel aqui; o que eles derrubam e o ineditismo, nao
o ramo. O ramo 4 tem duas condicoes ligadas por "e"; a primeira nao pude avaliar para
`k != 2`, e a segunda depende de um ato futuro (encerrar o lab) que nao e meu.

---

## 11. Anomalias e defeitos achados, reportados antes de interpretados

### 11.1 Os `sha256` que `OP-591` publica como pino nao reproduzem

`OP-591` §"Custo estimado" publica `dd93150e60c09ac0` (squarefree) e `aa90d070883d600a`
(k-livre). Recalculado sobre os bytes congelados no bundle
(`outbox/codigo/pino-op591.py`, saida em `outbox/tabelas/pino-op591.txt`), o digest e
`fc92f775afdff1af` e `63e2758debf21e03`, e **nenhuma de 7 formas de serializacao** reproduz os
publicados:

| forma | squarefree | k-livre |
|---|---|---|
| bytes do bundle (LF) | `fc92f775afdff1af` | `63e2758debf21e03` |
| CRLF | `ed3e1858352266c3` | `8ed6716340af959f` |
| sem quebra de linha final | `7378d28607c7d035` | `61fedd400d6a9993` |
| com quebra de linha extra | `dd6948e55d9f2e6d` | `4b4fd89ae7fa68ee` |
| com BOM UTF-8 | `fd51e89744243148` | `d15cae4f876e4249` |
| CRLF + BOM | `e221e7d6c06222ed` | `fa7ad442fd7492ed` |
| UTF-16LE com BOM | `38b32f65da2111b6` | `6f6b2c1e1049aa41` |

Na montagem (etapa 0, quando percorrer o repositorio e autorizado), `git log` mostrou **uma
unica versao commitada de cada arquivo** (`adaa9b6109053ad7338e15e28af2edcd8ba9439d`), cujo
digest e o medido — a divergencia nao e deriva posterior a OP. **O que era esperado:** um pino
que confere. **O que foi observado:** dois pinos que nao conferem em forma alguma. **Por que e
estranho:** os digests existem justamente para outro ator confirmar que roda o mesmo programa.
**Teste que distingue erro de fenomeno:** o proprio teste das 7 formas — se fosse questao de
fim de linha ou BOM, uma das formas bateria. Nenhuma bate.

### 11.2 A ferramenta de montagem nao consegue congelar `.py` de `research/`

`metadata.js` reconhece cabecalho de codigo so na forma `// research-meta`
(`RX_RESEARCH_META`, linha 149). Python comenta com `#`, entao os dois geradores — que carregam
o bloco `# research-meta` exigido pelo schema de cabecalho — devolvem `metadata.id` nulo e
`montar-contexto.js` os classifica `propriedade nao resolvida`. **O bundle so ficou executavel
porque a montagem transcreveu os bytes verbatim dentro das instrucoes (`ANEXO A`), com digest
pinado antes de medir, e declarou o conflito em `Referencias nao resolvidas` em vez de o
omitir.** E a mesma familia de `OP-141` (front matter em `.js`) e `OP-197` (prosa comentada em
`.c`). Oportunidade proposta.

### 11.3 A mediana agregada continua contradizendo a tese, e agora se sabe por que

`OP-591` ja declarava: em `k=2`, a altura mediana em `gamma_n/4` (`3,23x` o piso, percentil
`76,7`) ficou **acima** da de `gamma_n/2` (`3,01x`, percentil `72,7`). Reproduzi os dois numeros
exatamente. A §6 explica o mecanismo: `/4` tem 19 alvos contra 13 de `/2`, e sete pares de alvos
colidem dentro da tolerancia — muitos `gamma_n/4` caem por acaso perto de algum `gamma_m/2` e
herdam a altura dele. **A mediana mede cobertura de alvos, nao estrutura.** Quem ler so a
mediana conclui o oposto da tese, e a `OP-591` esta certa em avisar isso.

---

## 12. O que eu NAO medi

Lista exaustiva, para que nada aqui seja lido como coberto:

1. **Literatura publicada externa.** Sem rede na etapa 1. O ramo 4 do criterio de morte fica
   sem resposta para `k != 2`.
2. **O expoente de amplitude `x^{1/(2k)}`.** Assumido, como `OP-591` ja declarava. Testei
   posicao de pico, nunca amplitude. Proposta de tarefa registrada.
3. **`k >= 5`.** O gerador congelado so roda `k = 2, 3, 4`.
4. **A varredura de parametros para `k=4`.** Rodei `k=2` e `k=3`, os dois que o criterio de
   morte nomeia; `k=4` ficou de fora por custo de memoria (cada `k` custa ~9 GB de pico numa
   maquina disputada).
5. **Zeros alem do 20o.** A lista congelada tem 20 (o gerador `k=2` usa 15). Pude **reduzir** a
   lista como teste adversarial, nunca estende-la — estender exigiria dado que o bundle nao tem.
6. **O baseline legado** (pico `6,9786`, SNR `7,71` em `N = 2.10^6`). O lab legado
   `legacy/labs/unificacao_fine_structure_alpha/` **nao existe neste checkout** e nem
   `generate_plots.py`, o produtor declarado de `C-090`; ambos estao em `Referencias nao
   resolvidas` do manifesto. Logo `C-090` nao pode ser reproduzido byte a byte — so reconferido
   por implementacao independente, que e o que estes geradores fazem.
7. **`segundos_cpu_somada / segundos_parede`.** Nao instrumentado; ver §2.
8. **`artigos/` inteiro — nao so `artigos/INDEX.md`.** *Errata desta reentrega:* a versao
   anterior deste item falava so da afirmacao de `OP-591` sobre `artigos/INDEX.md`, e isso era mais
   estreito do que a lacuna real. A montagem excluiu `artigos/INDEX.md e artigos/**`, e o portao de
   precedencia varreu cinco raizes das quais nenhuma esta sob `artigos/` (§9). Logo esta entrega
   nao mediu precedencia no acervo de artigos, em ponto nenhum. Quem mediu foi `RC-T-148`, e achou
   um precedente la (§9.1); a conferencia desse achado contra o arquivo tambem nao e minha — o
   arquivo nao esta no bundle.

---

## 13. Estado de execucao e rigor

- **Estado: `inconclusivo`.** E deliberado, e a razao e a leitura conservadora que o papel manda
  adotar. A **reproducao** e conclusiva e exata (§4): os tres placares saem identicos. Mas o
  **veredito contra o criterio de morte** nao e. O ramo 1 admite duas leituras que discordam no
  baseline (§10), mas **a leitura A e a pre-registrada**, e a §10 ja retrata a afirmacao
  contraria que esta entrega publicava aqui: `bundle/tarefa.md:11` escreve *"(Medido hoje: 0 e
  6.)"*, e `0` para `/2` em `k=3` e o que a leitura A produz — a leitura B da `1`. Fixar a
  leitura A e portanto **ler** o pre-registro, nao escolher a regra depois de ver o resultado, e
  a oracao que afirmava o contrario saiu daqui (defeito demonstrado na devolucao formal, evento
  `000028`; remedi a linha 11 do `bundle/tarefa.md` por caminho proprio antes de editar). O que
  sustenta `inconclusivo` e outra coisa, e esta medida nesta entrega: o ramo 4 e **nao testavel
  neste bundle**, e mesmo sob a leitura A o ramo 1 **dispara em 3 das 15 variantes de estimador**
  (§5), de modo que o `0` do baseline nao fecha o veredito sozinho.
  Chamar isto de `passou` seria promover pela porta dos fundos: o ramo 4 ficou sem resposta por
  nao ser testavel aqui, o ramo 1 ficou sem veredito fechado apesar de o baseline nao disparar
  sob a leitura pre-registrada, e nenhum dos dois ficou por falta de esforco meu.
- **Rigor: R2.** Medicao propria, com nulo quantificado em quatro modelos e ground truth
  aritmetico em tres ancoramentos. **A justificativa que a versao anterior publicava era falsa e
  esta corrigida na §13.1** — os tres placares saem de **um** programa, numa execucao, e os dois
  `.py` do lab nao sao duas implementacoes. Nao sobe a R3 porque o objeto ja tem claim confirmado
  (`C-090`), porque a atribuicao de causa depende de um passo (deslocamento de contorno) que e
  heuristico, e porque o controle contra artefato de implementacao **nao veio desta entrega**.
- **A transicao terminal nao e minha.** Se o `revisor-critico` fixar a leitura B, o ramo 1
  disparou e a saida e `falhou --por-criterio-de-morte`; se fixar a leitura A, os ramos 1, 2 e 3
  passam no baseline e sobra decidir o que fazer com as 3 variantes de estimador em que o ramo 1
  dispara mesmo sob A. Entrego em `resultado_entregue` e deixo o merito para quem julga merito.

### 13.1 Errata do metodo: "duas implementacoes" era falso, e ele era a justificativa do rigor

A versao anterior desta secao justificava o `R2` com *"Medicao propria, reproduzida em duas
implementacoes (as duas do lab)"*. A frase e **falsa**, e ela nao e detalhe de redacao: e a
justificativa escrita do rigor, e afirmar ter medido o que nao se mediu falha o criterio de
aceitacao da propria tarefa (*"a entrega declara o que mediu, o que nao mediu, e o limite do que
afirma"*). Defeito demonstrado na devolucao formal (evento `000010`) e no achado 2 de `RC-T-148`.
Refiz a medicao por caminho proprio, dentro da outbox, antes de reescrever:

```
$ cd research/tarefas/T-148/outbox/codigo
$ rg -c "acertos" espectro-k-livre-gamma-sobre-k.py espectro-squarefree-gamma-meio.py
espectro-k-livre-gamma-sobre-k.py:3
  (espectro-squarefree-gamma-meio.py nao aparece na saida: zero ocorrencias)
$ rg -nF "for j in (2, 3, 4)" espectro-k-livre-gamma-sobre-k.py espectro-squarefree-gamma-meio.py
espectro-k-livre-gamma-sobre-k.py:87:        for j in (2, 3, 4):
espectro-k-livre-gamma-sobre-k.py:105:    for j in (2, 3, 4):
$ sha256sum espectro-k-livre-gamma-sobre-k.py espectro-squarefree-gamma-meio.py
63e2758debf21e03896deaff58da946eb12878b623ff900518b4b106a8cbc1e1  espectro-k-livre-gamma-sobre-k.py
fc92f775afdff1afcd43e134570fddef337bc027d0c8c0757f29374243f3e479  espectro-squarefree-gamma-meio.py
```

**1. Um programa produz os tres placares, nao dois.** `espectro-squarefree-gamma-meio.py`
(`sha256 fc92f775afdff1af...`) **nao computa placar nenhum**: nao tem o dicionario `acertos` nem
os divisores `/3` e `/4`. Ele reporta a tabela de dez picos, alturas medianas e percentis contra
controle sorteado, e so isso. Os tres placares da §4 (`k=2 -> 8/0/0`, `k=3 -> 0/6/0`,
`k=4 -> 0/1/3`) saem inteiramente de `espectro-k-livre-gamma-sobre-k.py`
(`sha256 63e2758debf21e03...`), numa unica execucao, cuja saida bruta e
`outbox/tabelas/saida-k-livre-N1e9.txt`. A linha `k=2` daquela tabela **nao** e uma segunda
medicao do caso `k=2`: e a mesma corrida, com `k` no laco.

**2. Os dois arquivos nao sao implementacoes independentes.** Comparando linha a linha, eles
compartilham — identicos a menos de comentario, nome de variavel e indentacao — o crivo de primos
(4 linhas verbatim, incluindo `s[i*i::i] = False`), `M = 1 << 20`, `PAD = 1 << 26`, a grade
`u = np.linspace(np.log(X_MIN), np.log(N), M)`, o `np.cumsum(..., dtype=np.int64)`, a remocao de
media, `np.hanning(M)`, `np.abs(np.fft.rfft(g, n=PAD))`, `piso = np.median(ep)`, a deteccao de
maximo local `(ep[1:-1] > ep[:-2]) & (ep[1:-1] > ep[2:])` e a meia largura
`max(1, int(round(0.5*larg/(freqs[1]-freqs[0]))))` da funcao `altura()`. Diferem no expoente de
normalizacao (`x**0.25` fixo contra `x**(1.0/(2*k))`), na faixa (`5..35` contra `4..30`), no
numero de zeros (15 contra 20), na semente do controle (4 contra 7) e no relatorio impresso.
**E um pipeline em dois relatorios.** Consequencia direta: esta entrega **nao** contem controle
contra artefato de implementacao, e a §5 (varredura de parametros) nao substitui esse controle,
porque ela varia parametros *do mesmo pipeline*.

**3. A reproducao por implementacao independente existe, e nao e minha.** `RC-T-148` (`agente-1`,
severidade `maior`, achado 2) escreveu codigo proprio com `M = 3*2^18` (grade nao potencia de 2),
`PAD = 3*2^24`, `cumsum` em `int32` e interpolacao parabolica do vertice do pico — nenhuma dessas
quatro escolhas existe nos geradores — e obteve, em `N = 10^9`, `/2 -> 8` em `k=2` e `/3 -> 6` em
`k=3`, os mesmos numeros. **Cito como medicao do parecer, com atribuicao, e nao a reivindico.** O
mesmo parecer acrescenta o que eu nao medi e que enfraquece o numero: variando `N` em cinco
escalas, o `6/8` de `k=3` cai para `3` em `N = 10^8`, abaixo do `>= 4` que o ramo 1 exige. O
criterio pinou `N = 10^9`, entao nao dispara; mas quantifica quanto do `6` e resolucao e nao
fenomeno.

**O que muda no rigor: nada, e digo por que.** `R2` pede medicao propria com nulo declarado, e
isso a entrega tem (§6, §7: quatro nulos, **453.000 sorteios somados** — `200.000 + 200.000 +
50.000 + 3.000`). O que a frase falsa alegava a mais,
reproducao independente, seria argumento para `R3`, e a entrega ja recusava `R3` por outros dois
motivos. Removida a alegacao, `R2` continua sustentado, e agora sem apoio inexistente.

---

### 13.2 Errata da proveniencia: o `bundle_id` publicado no cabecalho era falso

**Autoria desta terceira volta, declarada antes das erratas.** O corpo desta entrega — as medicoes,
os cinco ataques, os nulos, a varredura, o portao e as erratas ate a §13.1 — e de `agente-2`, e o
campo `ator` do cabecalho continua declarando `agente-2` porque e ele quem responde pelo que foi
medido. As tres correcoes desta volta (o `bundle_id` da linha 11, a desigualdade da §8 e a contagem
da §9.1) e as §§13.2 e 13.3 sao de `sub-agente-3-i`, que reconferiu cada uma por caminho proprio
antes de editar e nao tocou em nenhuma medicao. O ledger registra a separacao pelo `--ator` das
transicoes; esta linha existe para que o leitor do documento nao precise do ledger para saber
disso.

Defeito 1 da devolucao formal (evento `000016`), medido por `sub-agente-2-g` e reconferido por mim
por caminho proprio antes de editar. A versao anterior desta entrega declarava, na linha 11 do
proprio cabecalho, `bundle_id: bundle:eb1ca800-abd2-4a9b-aa3b-1b6af4bf3f8d`. Esse id **nao existe
no bundle desta tarefa**. Minha medicao, de dentro do bundle congelado:

```
$ cd research/tarefas/T-148
$ grep -rn "bundle:" bundle/manifesto.md bundle/contexto.md bundle/papel.md     bundle/instrucoes.md bundle/prova-contexto.md bundle/tarefa.md bundle/outbox/MANIFESTO.md
bundle/manifesto.md:2:id: bundle:77ee4c74-4950-4b4a-aad3-cddfadcd3018
bundle/manifesto.md:7:bundle_id: bundle:77ee4c74-4950-4b4a-aad3-cddfadcd3018
bundle/contexto.md:2:id: bundle:77ee4c74-4950-4b4a-aad3-cddfadcd3018:contexto
bundle/contexto.md:7:bundle_id: bundle:77ee4c74-4950-4b4a-aad3-cddfadcd3018
bundle/papel.md:2:id: bundle:77ee4c74-4950-4b4a-aad3-cddfadcd3018:papel
bundle/papel.md:7:bundle_id: bundle:77ee4c74-4950-4b4a-aad3-cddfadcd3018
bundle/instrucoes.md:2:id: bundle:77ee4c74-4950-4b4a-aad3-cddfadcd3018:instrucoes
bundle/instrucoes.md:7:bundle_id: bundle:77ee4c74-4950-4b4a-aad3-cddfadcd3018
bundle/prova-contexto.md:2:id: bundle:77ee4c74-4950-4b4a-aad3-cddfadcd3018:prova-contexto
bundle/prova-contexto.md:7:bundle_id: bundle:77ee4c74-4950-4b4a-aad3-cddfadcd3018
bundle/outbox/MANIFESTO.md:2:id: bundle:77ee4c74-4950-4b4a-aad3-cddfadcd3018:outbox
bundle/outbox/MANIFESTO.md:7:bundle_id: bundle:77ee4c74-4950-4b4a-aad3-cddfadcd3018
```

Doze linhas, seis arquivos, um unico id: `77ee4c74-4950-4b4a-aad3-cddfadcd3018`. Nenhuma ocorrencia
de `eb1ca800`. (`bundle/tarefa.md` nao declara o campo, e por isso nao aparece na saida — sao seis
arquivos, nao sete.) **O cabecalho passa a declarar o id que casa com `bundle/manifesto.md`.**

**Denominador da minha medicao, declarado.** Eu medi dentro de `bundle/`, que e o unico mundo que
a etapa 1 deste papel me autoriza. A afirmacao mais forte — *"`eb1ca800` nao aparece em nenhum
arquivo do bundle, e as 8 ocorrencias no repositorio sao todas derivadas desta entrega"* — e de
`sub-agente-2-g`, no motivo do evento `000016`, e a cito com atribuicao sem reivindica-la: varrer
o repositorio seria reabrir a etapa 0 depois de ver o resultado. O que eu sustento e o suficiente
para o conserto: o id publicado nao e o id do bundle no disco desta tarefa.

**Nao era fonte trocada, e isso importa para o alcance do conserto.** As coordenadas congeladas
que esta entrega cita resolvem no bundle do disco — `bundle/tarefa.md:11` contem verbatim
`(Medido hoje: 0 e 6.)`, e `bundle/prova-contexto.md:85` contem a linha de exclusao
`artigos/INDEX.md e artigos/**`, ambas reconferidas por mim. **O denominador desta frase e duas
coordenadas, nao a entrega inteira:** a §9 registra uma coordenada que reconhecidamente **nao**
resolve em copia congelada — os tres campos do dossie de `C-090`. O defeito
era do pino, o conserto e de uma linha, e nenhum numero desta entrega muda por causa dele.

**O que fica registrado e nao e desta entrega consertar:** `sub-agente-2-g` mediu, no mesmo motivo,
que os bytes do bundle nao fecham por tres valores contra o mesmo teto (evento `000004` diz
`977594`, o disco tem `989723`, `bundle/prova-contexto.md:98` declara `totalBytes 539502`, e o
bundle tem zero bytes `CR` — `U+000D`, o byte `0x0D`). Isso e defeito da ferramenta de
montagem, ja enderecado por `Z-050`
e `OP-601` — e `OP-601` mede que o campo `bundle_id` e opcional hoje (14 de 106 bundles o
declaram). Declarei o id verdadeiro em vez de remover o campo porque um pino correto vale mais que
campo ausente enquanto a convencao nao esta decidida; se a convencao for decidida ao contrario, a
remocao e de uma linha.

### 13.3 Errata de um numero publicado fora da outbox

Achado 4 de `RC-T-148-r2`, que a devolucao formal explicitamente **nao** devolveu por nao viver na
outbox. O motivo do evento `000013` publicou que esta entrega foi de `661 -> 816 linhas`. O numero
esta errado: `wc -l outbox/resultado.md` devolvia **833** linhas no estado que o evento `000016`
pinou por `sha256 854f3dcaed0ea48a...`, e eu conferi isso por caminho proprio antes de editar
qualquer byte. Evento e imutavel e nao se reescreve; a errata fica aqui e no motivo desta
reentrega. `OP-587` ja mede esta classe de defeito, entao nao abro oportunidade nova.

---

## 14. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim.**

**A estrutura abstrata:** *quando um teste de casamento pontua "alvo previsto" contra "alvo de
controle" com uma tolerancia fixa, a taxa de acerto ao acaso e governada pela **cobertura** — numero
de alvos vezes a largura da tolerancia, sobre a largura da faixa — e nao pela plausibilidade da
teoria. Um placar so significa alguma coisa depois que essa cobertura e medida; e a metade do
placar que reporta **ausencia** de acerto quase nunca significa coisa alguma, porque ausencia e o
desfecho modal do acaso.* Aqui: `24 %` de cobertura de uniao, e `P(zero acertos em /2)` entre
`0,58` e `0,64` conforme o nulo.

**Frentes candidatas.** A unica que posso nomear com evidencia dentro do bundle e a **regra geral
do §4 do papel `agente-cientifico`**, que ja proibe "comparar o valor medido com uma tabela de
constantes e escolher a mais proxima" — e o argumento de cobertura desta secao e exatamente a
aritmetica que explica *por que* essa proibicao existe, e da o numero que a torna operacional
(cobertura = alvos x 2 x tolerancia / faixa).

Existem no disco outros labs cujos nomes sugerem casamento de frequencia ou autovalor contra
lista teorica — vi a listagem de `research/labs/` na etapa 0 —, mas **nao li nenhum deles** e nao
os nomeio como candidatos: seria afirmar sobre conteudo que nao conferi. Quem for triar esta
transferencia deve varrer os labs procurando o padrao "placar de acertos contra lista de alvos
com tolerancia fixa", e o custo de decidir por lab e uma leitura.

**Custo real de testar:** baixo. `outbox/codigo/nulo-do-placar.py` roda o nulo N1/N2/N3 em
**50 segundos** para 200.000 sorteios; adaptar exige trocar a lista de alvos e a faixa. O nulo do
pipeline (N4) custa **743 s** para 3.000 sorteios e so vale a pena quando ha suspeita de que a
deteccao de pico, e nao a regra, esteja inflando o placar — aqui os dois deram o mesmo numero.

**Risco de falsa analogia:** o argumento de cobertura vale para casamento **posicional com
tolerancia**. Nao vale para teste que compara **forma** (uma curva inteira contra uma curva
prevista), onde o espaco nulo nao e "quanto da faixa esta coberta" e sim o espaco de funcoes —
e la a intuicao de cobertura da a resposta errada, geralmente otimista demais.

---

## 15. Artefatos regeneraveis

Todos em `research/tarefas/T-148/outbox/`:

| arquivo | o que e |
|---|---|
| `codigo/espectro-squarefree-gamma-meio.py` | gerador congelado, extraido do `ANEXO A` do bundle, digest conferido |
| `codigo/espectro-k-livre-gamma-sobre-k.py` | idem |
| `codigo/nulo-do-placar.py` | nulos N1, N2, N3 e a geometria dos alvos (§6, §7) |
| `codigo/nulo-do-pipeline.py` | nulo N4, pipeline inteiro (§7) |
| `codigo/banda-mc-das-medias.py` | banda de erro das medias dos quatro nulos: teto Bhatia-Davis e piso por caudas (§7) |
| `codigo/varredura-parametros.py` | varredura de 20 variantes por `k` (§5) |
| `codigo/tolerancia-e-desempate.py` | exclusivo vs desempate, e as duas leituras do ramo 1 (§6, §10) |
| `codigo/pino-op591.py` | conferencia dos digests publicados (§11.1) |
| `tabelas/saida-squarefree-N1e9.txt` | saida bruta do gerador `k=2` |
| `tabelas/saida-k-livre-N1e9.txt` | saida bruta do gerador `k=2,3,4` |
| `tabelas/nulo-do-placar.txt` | saida bruta dos nulos N1/N2/N3 |
| `tabelas/nulo-do-pipeline.txt` | saida bruta do nulo N4 |
| `tabelas/banda-mc-das-medias.txt` | saida bruta da banda: as nove comparacoes com `z` piso e `z` teto |
| `tabelas/varredura-parametros.txt` | saida bruta da varredura |
| `tabelas/tolerancia-e-desempate.txt` | saida bruta da analise de tolerancia |
| `tabelas/pino-op591.txt` | saida bruta da conferencia de digests |
| `tabelas/portao-precedencia.json` | saida bruta do portao de precedencia da montagem |
| `propostas.md` | 5 oportunidades e 1 tarefa propostas |

**Como regenerar**, a partir da raiz do repositorio:

```
python research/tarefas/T-148/outbox/codigo/espectro-squarefree-gamma-meio.py
python research/tarefas/T-148/outbox/codigo/espectro-k-livre-gamma-sobre-k.py
python research/tarefas/T-148/outbox/codigo/nulo-do-placar.py 200000
python research/tarefas/T-148/outbox/codigo/nulo-do-pipeline.py 3000
python research/tarefas/T-148/outbox/codigo/banda-mc-das-medias.py
python research/tarefas/T-148/outbox/codigo/varredura-parametros.py 2 3
python research/tarefas/T-148/outbox/codigo/tolerancia-e-desempate.py
python research/tarefas/T-148/outbox/codigo/pino-op591.py
```

Os dois primeiros exigem ~9 GB de pico em `N = 10^9`. Os demais rodam em memoria trivial.
Dependencias, medidas por
`grep -n '^import \|^from ' research/tarefas/T-148/outbox/codigo/*.py` (14 linhas):
**seis dos oito** usam `numpy` (`2.4.4`, tabela de ambiente da §2). Os outros dois usam **so
a biblioteca padrao**: `codigo/pino-op591.py` (`hashlib`, `os`) e
`codigo/banda-mc-das-medias.py` (`math`, `os`, `re`, `sys`).
