---
id: RES-T-120
tipo_documento: operacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-120
papel: agente-cientifico
ator: agente-2
criado_em: 2026-08-27
atualizado_em: 2026-09-05
---

# RES-T-120 — o replay das 25 grades com `horas()` a 3 casas

**VEREDITO, e ele vem antes de tudo: o criterio de morte DISPARA e a tarefa FALHA.**
`POS_A_fino = 13`, `POS_Q_fino = 13`, `INTERSECAO = 11`. As tres faixas do criterio sao
`[13,15]`, `[13,15]` e `[11,13]`, e os tres numeros caem dentro das tres.

**E o achado que mais importa nao e o veredito, e ele corre contra a premissa da linhagem
inteira: o piso de `0,1 h` nao inflava as razoes — ele as DEFLACIONAVA.** Nas tres grades que
`RES-T-118` secao 7.1 nomeou como sobreviventes-por-artefato, remover o piso fez `Q` **subir**:
`S12` de `88,0000` para `92,1263`, `S13` de `79,2500` para `86,5924`, `S14` de `48,0000` para
`54,0955`. A causa e aritmetica e esta na secao 5.2.

## 0.0 QUINTA reentrega (evento `000034`) — duas afirmacoes da propria errata, refutadas

Devolvido em `2026-09-04` pelo evento `000034` (ator `sub-agente-1-s`), pela **quinta** vez
por defeito formal e pela quinta vez **sem tocar o veredito**. Reentregue por `agente-2`, o
executor original. A ironia esta declarada e nao escondida: o defeito agora esta **dentro da
errata da secao 0.2**, que a devolucao anterior (`000028`) tinha exigido — duas frases publicadas
como fato medido, numa secao cujo assunto e exatamente distinguir medido de herdado.

**Remedi antes de editar (papel, secao 9.1), e o resultado nao foi identico ao da devolucao.**
Os dois defeitos sao reais e eu os confirmo. Uma sub-afirmacao da devolucao, porem, nao
sobrevive a minha medicao, e por isso ela nao entra no conserto — declarada em `0.2.1`.

- **defeito 1 (linha 286):** a tabela dizia que o `LF` de `RES-T-116` e *"a reproduzivel por
  checkout"*. Eu nunca medi isso — e a **propria secao 0.2**, vinte linhas abaixo, ja dizia que
  eu nao tinha medido (*"Que o `LF` seja a forma do checkout eu sustento em duas fontes, e
  nenhuma delas e uma medicao minha"*). A frase da tabela e a frase do paragrafo se contradizem
  dentro do mesmo documento, e isso e conferivel sem sair do bundle. Corrigida;
- **defeito 2 (linha 309):** a entrega dizia que `RES-T-116` e `RC-T-107` entram *"nunca como
  numero"*. **Falso, e refutei dentro do bundle:** `outbox/codigo/medir-resolucao-horas.js`
  linhas `250`–`258` transcreve **tres** listas de `RES-T-116`, e elas sao consumidas em
  `533` e em `736`. Corrigida, com o mapa de consumo medido por mim;
- **o que eu NAO consertei, de proposito:** o bloco de 22 termos com `grep -icF` (`OP-599`) vive
  no `manifesto-montagem.md` e no bundle congelado, que eu nao reescrevo (papel, secao 10). A
  propria devolucao diz isso e mede que `21` dos `22` sao zero de verdade;
- **nenhum numero, tabela ou linha do veredito mudou.** O conserto e de prosa.

## 0.0.4 QUARTA reentrega (evento `000028`) — registro anterior, preservado

Devolvido em `2026-09-04` pelo evento `000028` (ator `sub-agente-2-f`), pela **quarta** vez por
defeito formal e pela quarta vez **sem tocar o veredito**. Reentregue por `agente-2`, o executor
original. Desta vez a devolucao **nao** e o item 5 (consistencia), que passou: e o **item 1**,
proveniencia e hashes.

**O defeito, dito sem atenuar: a secao `0` afirmava `"Digest confere"` de forma chapada, e isso
e FALSO para 2 dos 51 pinos.** Eu conferi o pino da **entrada** (`cadeia_congelada.csv`) — que
confere, e que e o unico que alimenta numero — e generalizei dele para os 51. Os tres ritos
anteriores repetiram a generalizacao. Ninguem tinha recomputado os 51 ate a devolucao do evento
`000028` faze-lo.

**Remedi ANTES de editar uma linha** (papel, secao 9.1), por gerador proprio e novo:
`outbox/codigo/verificar-pinos-bundle.js`, saida em `outbox/tabelas/verificacao-pinos.txt`.
**A minha medicao confirma a devolucao em todos os numeros que ela publica**, sem divergencia a
registrar: `49 de 51`; `RES-T-116` declarado `6b24110a…` (51.704 B) contra armazenado
`8ba37eec…` (50.906 B, `0` bytes `CR`); `RC-T-107` declarado `ef6d7d24…` (17.283 B) contra
armazenado `97b5771d…` (17.019 B, `0` bytes `CR`); a reconversao a `CRLF` reproduz os dois pinos
**bit a bit**; os deltas `798` e `264` igualam o numero de linhas de cada arquivo. Acrescentei
duas conferencias que a devolucao nao pedia: um **controle negativo** do proprio verificador (a
receita de `CRLF` tem de quebrar o digest de quem confere — e quebra, em tres amostras) e a
**varredura dos `.js` da outbox** medindo que nenhuma das duas fontes divergentes e lida por
programa algum desta entrega.

**O conserto, e ele e exatamente o que o papel prescreve:** o pino historico **nao se
reescreve**; a errata datada da secao `0.2` publica, para as duas fontes, o digest em `LF` e o
digest em `CRLF`, identificando o `LF` como o reproduzivel por checkout; a frase da secao `0`
passa a dizer `49 de 51` e remete a errata.

**O que NAO mudou nesta quarta reentrega:** nenhum numero de `outbox/tabelas/medicao.txt`
(`sha256` nao tocado); nenhum byte de `outbox/codigo/medir-resolucao-horas.js`, que autentica o
veredito reproduzindo `medicao.txt` byte a byte; nenhum byte de `outbox/tabelas/pre-registro.txt`
(`8a352ba72094ccc917ddd47506d8306bcd4a1dc068fb695208de2292c751d5fd`) nem de
`outbox/codigo/controle-reconstrucao.js` e sua tabela; **nenhum numero de nenhuma tabela deste
documento**; o veredito (`POS_A = 13`, `POS_Q = 13`, `INTERSECAO = 11`); e a classificacao
`falhou por criterio de morte pre-registrado`, que devolucao por defeito formal nao consome.
As edicoes desta reentrega sao **tres**: a frase da secao `0`, a errata nova da secao `0.2`, e
esta secao `0.0` — mais os dois artefatos novos da outbox.

## 0.0.3 TERCEIRA reentrega (evento `000022`) — registro anterior, preservado

> ### ⚠ ERRATA DE LEDGER — leia isto antes do evento `000025`, e o defeito e meu
>
> **O evento `000025` gravou `motivo: "teste-de-porta"` na transicao de entrega desta
> reentrega.** Nao foi entrega de teste: foi uma **sonda**, e ela consumiu a transicao real.
> Como aconteceu, sem atenuar: a minha primeira tentativa de entregar falhou **em silencio**,
> porque rodei `tarefas.js transition` com `--root ../../tarefas` de dentro da propria pasta da
> tarefa **e** filtrei a saida por `grep`, entao a mensagem de erro nao chegou aos meus olhos.
> Vendo a tarefa ainda em `executando`, mandei um motivo curto so para ler o erro — e a
> transicao **passou**, gastando o motivo verdadeiro.
>
> **Nao ha como consertar no ledger, e eu tentei antes de escrever isto:** a autoaresta
> `resultado_entregue -> resultado_entregue` e recusada por `INVALID_TRANSITION`, o que esta
> certo (autoaresta que carrega motivo novo seria reescrita de registro). Nenhum evento foi
> gravado nessa tentativa. **O motivo verdadeiro da entrega e esta secao `0.0` inteira**, e e
> aqui que o revisor deve le-lo. Registrado tambem como **`OP-587`**, porque o defeito vale
> fora desta pasta: motivo de transicao **de entrega** e o unico canal de passagem para o
> revisor, e hoje nada distingue um motivo real de um placeholder de 14 caracteres — enquanto
> `FALHA_SEM_RASTRO` e `BLOQUEIO_SEM_ACHADO` ja poem piso em transicoes menos lidas que esta.
>
> **Ordem dos atos, para nao esconder nada:** todos os consertos cientificos, os dois artefatos
> novos e a varredura estavam prontos **antes** do evento `000025`. Esta caixa de errata e a
> referencia a `OP-587` foram escritas **depois** dele, porque so entao o defeito existia. O
> evento `000025` nao fixa `sha256` de outbox (so os eventos de devolucao fixam), entao nao ha
> pino divergente a conciliar; digo assim mesmo para que ninguem precise descobrir sozinho.
>
> **O que a errata NAO toca:** nenhum artefato, nenhum numero, nenhuma tabela, nenhum digest e
> nenhuma linha do veredito. E defeito de registro da transicao, nao da entrega.

Devolvido em `2026-09-04` pelo evento `000022` (ator `sub-agente-1-r`), pela **terceira** vez por
**consistencia** (item 5 do papel) e pela terceira vez **sem tocar o veredito**. Reentregue por
`agente-2`, o executor original.

**O defeito, dito sem atenuar: as duas reentregas anteriores consertaram as secoes que a
devolucao nomeou e NAO varreram o documento.** A mesma premissa falsa — *"as duracoes reais sob
o piso eram todas menores que `0,1`"* — ja tinha sido retirada nos eventos `000010` e `000016`,
e sobreviveu em mais dois lugares porque ninguem procurou pelos outros. Nesta reentrega eu
varri: `grep` por `menores que`, `fora do intervalo`, `fora de [0,05`, `bem longe`, `metade
estaria`, `todas abaixo` e `duracoes reais` no documento inteiro. Os unicos hits que restam sao
(a) citacoes da premissa **dentro** das erratas que a retiram, e (b) as quatro duracoes corretas
(`2,663`, `2,797`, `7,058`, `7,399` min), que a minha medicao confirma.

**Remedi ANTES de editar uma linha** (papel, secao 9.1), e por gerador proprio e novo:
`outbox/codigo/controle-reconstrucao.js`, cuja saida esta em
`outbox/tabelas/controle-reconstrucao.txt`. **A minha medicao confirma a devolucao nos tres
pontos**, sem divergencia a registrar:

- as cinco passagens de `contexto_pendente` da linhagem: `T-094` `87 ms`, `T-095` `159801 ms`
  (`0,04438916666666667 h`), `T-094` `167796 ms` (`0,04661 h`), `T-096` `423466 ms`
  (`0,11762944444444444 h`), `T-097` `443970 ms` (`0,123325 h`). **Duas das quatro que compoem
  as medias estao ACIMA de `0,1 h`**, nao abaixo;
- **`2 de 4`** duracoes acima de `0,1 h` contra **`0 de 26`** celulas acima: o condicional da
  `5.2` tem antecedente verdadeiro e consequente falso — **refutado**;
- controle positivo: **`26 de 26`**, `0 divergentes`, agora com gerador, comando, entrada e
  saida publicados.

| # | onde | o que dizia | o que a MINHA medicao diz | secao |
|--:|---|---|---|---|
| 4 | `1.2` | *"as duracoes reais sob o piso eram todas **menores** que `0,1`"* | **falso**: `T-096 = 0,1176 h` e `T-097 = 0,1233 h` estao acima. O que esta abaixo de `0,1` sao os dois valores de `s` (`0,083` e `0,095`), que sao **medias**, e sao eles que dividem em `A` e `Q`. A conclusao (as razoes subiram) sobrevive; a **razao** dada era falsa | `1.2` |
| 5 | `5.2` | *"Se as duracoes se distribuissem [...] cerca de metade estaria acima de `0,1`"* | **condicional refutado**: as duracoes se distribuem (`2 de 4` acima) e ainda assim `0 de 26` celulas estao acima. Media destroi dispersao — a observacao *"nenhuma acima"* nao discrimina nada. Passo inferencial **retirado** | `5.2` |
| 6 | `5.2`, `5.4` | controle positivo de *"26 de 26"* publicado **so em prosa**, sem gerador | numero de computacao sem programa, comando, entrada e saida nao tem lastro. Gerador publicado (`outbox/codigo/controle-reconstrucao.js`); remedido, **confere**: `26 de 26`, `0 divergentes` | `5.2` |
| 7 | `5.2` | *"se fosse artefato de implementacao, os valores estariam espalhados"* | **nao vinha na devolucao — achei na varredura**, e tem a mesma forma do item 5: media sobre 3 ou 4 passagens encaixadas concentra quer haja bug quer nao. Ressalvado. A conclusao *"nao e bug: e o corpus"* sobrevive, mas apoiada na **reconstrucao conferida**, nao na ausencia de dispersao | `5.2` |

**O que NAO mudou nesta terceira reentrega:** nenhum numero de `outbox/tabelas/medicao.txt`
(`diff` vazio, `exit 0`, 728 linhas, reconferido **depois** das edicoes); **nenhum byte de
`outbox/codigo/medir-resolucao-horas.js`**, que e deliberado — ele autentica o veredito
reproduzindo `medicao.txt` byte a byte, e o gerador do controle entrou como arquivo **novo** ao
lado, em vez de arriscar essa reproducao; `outbox/tabelas/pre-registro.txt`, nao tocado
(`sha256 8a352ba72094ccc917ddd47506d8306bcd4a1dc068fb695208de2292c751d5fd`); **nenhum numero de
nenhuma tabela deste documento**; o veredito (`POS_A = 13`, `POS_Q = 13`, `INTERSECAO = 11`); a
classificacao `falhou por criterio de morte pre-registrado`; e a **inversao de direcao** da
`5.2`, que e o achado cientifico da entrega e depende so de onde caem as **medias** — `0,083` e
`0,095` estao mesmo abaixo de `0,1`.

## 0.0.2 SEGUNDA reentrega (evento `000016`) — registro anterior, preservado

Este documento foi devolvido de novo em `2026-09-03` pelo evento `000016` (ator
`sub-agente-1-p`), outra vez por **consistencia** e outra vez **sem tocar o veredito**.
Reentregue por `agente-2`, o executor original.

**Reproduzi e remedi ANTES de editar uma linha** (papel, secao 9.1), e nao aceitei a devolucao
por sugestao:

- `node outbox/codigo/medir-resolucao-horas.js` contra `outbox/tabelas/medicao.txt`: **728
  linhas, `diff` vazio, `exit 0`** — reproduz byte a byte;
- `outbox/tabelas/pre-registro.txt` confere em `sha256`
  `8a352ba72094ccc917ddd47506d8306bcd4a1dc068fb695208de2292c751d5fd`, **nao tocado**;
- entrada congelada confere em `af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`;
- veredito reconferido em `outbox/tabelas/medicao.txt:96-113`: `POS_A_fino = 13`,
  `POS_Q_fino = 13`, `INTERSECAO = 11`, os tres dentro de `[13,15]`, `[13,15]` e `[11,13]` —
  o criterio de morte **dispara**, e `falhou por criterio de morte pre-registrado` continua
  sendo a classificacao certa. Devolucao por defeito **formal** nao consome tentativa
  cientifica;
- as quatro duracoes de `contexto_pendente` remedidas uma a uma direto da cadeia congelada,
  pelo mesmo caminho que o programa usa. **A minha medicao confirma a devolucao** — tabela
  completa na errata da secao `5.2`.

| # | onde | o que dizia | o que a MINHA medicao diz | secao |
|--:|---|---|---|---|
| 1 | `5.2` | *"as quatro duracoes brutas estao todas fora de `[0,05; 0,15) h`, tres delas bem longe"* | **duas das quatro estao DENTRO**: `T-096 = 0,11762944444444444 h` e `T-097 = 0,123325 h`, e cada uma arredonda sozinha para `0,1`. As duas de fora estao `11,2%` e `6,8%` abaixo da borda: nenhuma "bem longe" | `5.2` |
| 2 | `5.3` | as quatro duracoes *"sustentam o argumento aritmetico da 5.2 por um caminho que nao passa pela media"* | **nao existe esse segundo caminho**; metade das duracoes corre contra ele. Lastro declarado independente que a medicao nega e escopo declarado a mais — **retirado** | `5.3` |
| 3 | `12.1` | *"proposta sobrevive"*, *"Recomendo nao gastar rodada com ela"*, *"isso nao a torna desnecessaria"* | sao **disposicoes**, e a secao `12` diz na mesma pagina que este documento nao as toma. A coluna passa a registrar so qual frase mudou | `12.1` |

**O que NAO mudou nesta segunda reentrega, conferido item a item:** nenhum numero de
`outbox/tabelas/medicao.txt` (`diff` vazio); **nenhum numero de nenhuma tabela deste
documento**; `outbox/tabelas/pre-registro.txt` (nao tocado); **nenhum byte de
`outbox/codigo/medir-resolucao-horas.js`** — o portao `CODIGO_SEM_INTERFACE` ja esta satisfeito
desde a reentrega anterior (`module.exports` na linha 857, `if (require.main === module)` na
873), e o `.js` nao precisava e nao devia ser tocado; o veredito; a classificacao; a **inversao
de direcao** da secao `5.2`, que e o achado cientifico da entrega e depende so das medias; o
ground truth `82 de 82`; e os quatro consertos do evento `000010`. Mudaram tres trechos de
**prosa** que contradiziam tabelas impressas logo acima deles.

**Divergencia com a devolucao, declarada em vez de silenciada (papel, secao 9.1):** nenhuma nos
tres defeitos — remedi os quatro `dt` e cheguei aos mesmos valores, ao mesmo `Math.round`, e as
mesmas duas duracoes dentro do intervalo. A devolucao esta certa nos tres pontos. O que
acrescento por conta propria e uma **quinta** passagem de `contexto_pendente` que a remedicao
encontrou (`T-094`, `dt = 87 ms`, em `2026-08-25T04:15:22.641Z`) e que **nao** entra em nenhuma
das 26 celulas — registrada na errata da `5.2` porque anomalia nao se silencia (papel, secao 7),
e nao investigada porque isso seria alargar o escopo.

## 0.0.1 PRIMEIRA reentrega (evento `000010`) — o que mudou e o que NAO mudou

Este documento foi devolvido em `2026-09-01` pelo evento `000010` (ator `sub-agente-1-k`), por
**consistencia**: quatro afirmacoes em prosa contradiziam a saida bruta e o codigo desta mesma
outbox. A devolucao declarou explicitamente que **nao toca o veredito**. Reentregue por
`sub-agente-3-g`.

**Antes de editar uma linha eu reproduzi tudo por caminho proprio**, como manda a secao 9.1 do
papel: `node outbox/codigo/medir-resolucao-horas.js` contra `outbox/tabelas/medicao.txt`, 728
linhas, `diff` vazio; ground truth `82 de 82` em P1; `POS_A = 13`, `POS_Q = 13`,
`INTERSECAO = 11`. Cada um dos quatro defeitos foi remedido contra a cadeia congelada, e nao
aceito por sugestao.

| # | onde | o que dizia | o que a medicao diz | secao |
|--:|---|---|---|---|
| 1 | `4.1` | *"a 3 casas o empate se desfaz"* | o empate **encolhe** de 3 para 2 membros; `A(2d) === A(3d) === 608,8795180722891`, e a igualdade vale **antes** do arredondamento | `4.1` |
| 2 | `10` | estrutura exportada: a quantizacao *fabrica* empates que o refinamento resolve | a quantizacao **engrossa** um empate que tem nucleo exato; o desempate continua decidindo depois do refinamento | `10` |
| 3 | `5.2` / `5.4` | *"dois eventos reais"*, *"26 celulas e DOIS eventos"* | 2 valores de **media**; por tras deles, **4** passagens (`T-094`..`T-097`) | `5.2`, `5.4` |
| 4 | `5.3` | `4,98 min` e `5,70 min` ~ os 5 min da `claim lease` | as duracoes reais sao `2,663`, `2,797`, `7,058`, `7,399` min; **nenhuma perto de 5**. Anomalia **retirada** | `5.3` |

**O que NAO mudou, e eu conferi cada um:** nenhum numero de `outbox/tabelas/medicao.txt`
(byte a byte, `diff` vazio); nenhum numero de nenhuma tabela deste documento; o pre-registro
congelado (`outbox/tabelas/pre-registro.txt`, `sha256`
`8a352ba72094ccc917ddd47506d8306bcd4a1dc068fb695208de2292c751d5fd`, **nao tocado**); o bloco
herdado de `outbox/codigo/medir-resolucao-horas.js`; o veredito; e a classificacao `falhou` por
criterio de morte pre-registrado. Mudaram as **frases** que contradiziam esses numeros.

**O que mais mudou, e nao e conserto de prosa:** o portao `CODIGO_SEM_INTERFACE` (`OP-482`),
que vale para entrega **nova** e portanto para esta reentrega, exigiu que
`outbox/codigo/medir-resolucao-horas.js` exportasse interface reutilizavel e pusesse o
executavel sob `if (require.main === module)`. Acrescentei as duas coisas **abaixo do marcador
`FIM DO BLOCO HERDADO`**, sem tocar uma linha do bloco copiado, e reconferi: o programa
reproduz `medicao.txt` byte a byte depois da mudanca. Detalhe na secao 2.

**Divergencia que eu declaro, em vez de herdar (papel, secao 9.1).** O motivo da devolucao
afirma, sobre o defeito 1, que *"as duas janelas dividem o mesmo max 50,537 pela mesma celula
0,083"*. A igualdade do resultado esta certa, a leitura de *"mesma celula"* nao esta inteira: o
`max` e de fato a mesma celula (`2026-08-25T03:00:00Z`, as mesmas 17 passagens nas duas
janelas), mas os `min` estao em **instantes diferentes** — `2026-08-23T15:00:00Z` para
`W = 2d` e `2026-08-24T15:00:00Z` para `W = 3d`. O valor coincide porque as duas janelas contem
**as mesmas quatro passagens**, e por isso a media bruta e `0,08298840277777778 h` nas duas,
bit a bit. A conclusao da devolucao sobrevive — e sobrevive **mais forte**, porque agora nao
depende do arredondamento a 3 casas —, mas o caminho ate ela e outro, e o registro fica com o
caminho medido, nao com o sugerido.

## 0. Aceite do bundle (papel, secao 1)

**Digest: `49 de 51` pinos conferem, `2` divergem, e a divergencia e de FIM DE LINHA — ver a
errata datada da secao `0.2`.** Esta frase dizia apenas *"Digest confere"* ate a reentrega do
evento `000028`, e assim escrita ela era falsa: eu tinha conferido o pino da ENTRADA
(`cadeia_congelada.csv`) e generalizado a partir dele, sem nunca recomputar os 51. Objetivo
unico; criterio de morte pre-registrado em `tarefa.md`; a `outbox` declara o que pode ser
escrito; a entrada esta acessivel e o `sha256` da cadeia foi conferido dentro do programa antes
de qualquer conta. Nao ha parecer bloqueante aberto contra T-120.

Montei este bundle eu mesmo, como etapa 0 do papel, e isso esta declarado em
`manifesto-montagem.md`. Onde eu, montador, afirmei algo que eu, executor, medi, digo qual foi
o resultado — inclusive quando eu estava errado (secao 7.3).

### 0.1 O que este resultado deve a pareceres bloqueantes abertos, dito antes de qualquer numero

`C1`, o filtro desta tarefa, e definido em `RES-T-106` secao 1.4, e `RC-T-106` e **bloqueante e
esta ABERTO** contra aquela entrega. O piso `10` vem de `RES-T-072`, e `RC-T-072` e
**bloqueante e esta ABERTO** contra ela. **Se qualquer um dos dois derrubar a sua origem, o
filtro que este resultado aplica muda de definicao e este resultado cai junto.** Isso nao e
ressalva de rodape: e a condicao de validade de cada numero abaixo.

Alem disso, os tres numeros de referencia (`14`, `14`, `12`) vem de `RES-T-118`, cuja tarefa
esta em `falhou` — **por criterio de morte pre-registrado, nao por erro**. A medicao dela e
valida e `RC-T-118` a reproduziu byte a byte. Eu a uso como referencia e nao como veredito.

### 0.2 ⚠ ERRATA DE PROVENIENCIA — `2026-09-04` — os dois pinos que nao conferem, com os dois digests

**Esta errata NAO reescreve pino nenhum.** O pino historico esta em `bundle/prova-contexto.md`,
que e congelado, e recalcula-lo depois da medicao apagaria justamente o controle que ele
autentica. O que a errata faz e o que o papel manda fazer no lugar disso: publicar, para cada
fonte afetada, **o digest em `LF` e o digest em `CRLF`**, e dizer **qual dos dois um checkout
limpo reproduz**.

**Gerador, comando, entrada e saida** (papel, secao 6 — numero sem fonte regeneravel e
nao-verificado):

- gerador: `outbox/codigo/verificar-pinos-bundle.js`
  (`sha256` em `LF` `aae8e25bd9e4733d4575de5aada78e92e31fc3bebaa4d1b8f895ac2c5811e6b2`, 9.608 B);
- comando: `node outbox/codigo/verificar-pinos-bundle.js`, a partir de `research/tarefas/T-120`;
- entrada: a tabela `## Fontes incorporadas` de `bundle/prova-contexto.md` e as 51 copias de
  `bundle/arquivos/` — nada fora da pasta da tarefa, nenhuma rede, nenhum arquivo escrito;
- saida: `outbox/tabelas/verificacao-pinos.txt`
  (`sha256` em `LF` `109ecdca41872bb50860ea8fe8c32f5e1ca5a05cf8019e775006b9b2b12a1b48`, 5.877 B,
  99 linhas), reproduzida byte a byte:
  `node outbox/codigo/verificar-pinos-bundle.js | diff -u outbox/tabelas/verificacao-pinos.txt -`
  da **`diff` vazio, `exit 0`**.

**Placar: `49 de 51` conferem, `2` divergem.** O digest cobrado de cada copia e o dos bytes
armazenados, sem normalizacao nenhuma.

| fonte | forma | `sha256` | bytes |
|---|---|---|--:|
| `RES-T-116` — `research/tarefas/T-116/outbox/resultado.md` | **`LF`** (a forma que o bundle armazena; **um checkout limpo NAO reproduz esta linha** — a divergencia contra a arvore viva e de CONTEUDO, nao de fim de linha: ver `0.2.1` e `OP-592`) | `8ba37eec44c62c25d4bfccf14649e98186008213a701b546ffe4e4538fcb69e5` | 50.906 |
| `RES-T-116` — idem | `CRLF` (o que o pino de `prova-contexto.md` registrou) | `6b24110ac6f29773b5c38e61f662ab35cc9e11e2480203e55a3aa99d953d8037` | 51.704 |
| `RC-T-107` — `research/revisoes/RC-T-107-a-diferenca-de-ordenacao-da-grade-primaria-vem-inteira-do-re.md` | **`LF`** (a forma que o bundle armazena; a reproducao por checkout **nao e medicao minha** — foi medida pela devolucao `000034`, que a confirma: ver `0.2.1`) | `97b5771ddc6b3e4743ac517d4a6a911d85e5cfa82b265fd7024f9ca9fc56ce3d` | 17.019 |
| `RC-T-107` — idem | `CRLF` (o que o pino de `prova-contexto.md` registrou) | `ef6d7d246fc7de16a4260b3c50406e68ec2a4976f8f6c8cac401c9a44b32e50b` | 17.283 |

**A causa e medida, nao suposta, e o conteudo esta integro.** Reinserir um `\r` antes de cada
`\n` na copia armazenada reproduz o pino declarado **bit a bit** nas duas fontes, e o delta de
bytes iguala exatamente o numero de linhas: `51.704 − 50.906 = 798` contra `798` linhas em
`RES-T-116`; `17.283 − 17.019 = 264` contra `264` linhas em `RC-T-107`. As copias armazenadas
tem `0` bytes `CR`.

**Controle negativo do verificador, porque senao ele nao mede nada.** A mesma receita de `CRLF`
aplicada a tres fontes que **conferem** tem de QUEBRAR o digest — e quebra: `cadeia_congelada.csv`
(`af09e376d2f0…` → `787acd48d060…`), o instrumento de `T-118` (`4218c32dba2b…` → `ca5e37085247…`)
e `RES-T-118` (`f807fdf14629…` → `e28dab566a53…`). Um verificador que aceitasse as duas formas
estaria carimbando, nao conferindo (secao 4 de `verificacao-pinos.txt`).

**⚠ CORRIGIDO EM `2026-09-05` (evento `000034`) — a versao anterior deste paragrafo era
falsa.** Ela afirmava que *"nenhuma das duas fontes divergentes alimenta numero desta entrega"*
e que as duas entram *"nunca como numero"*. As duas frases generalizavam, para o documento
inteiro, uma medicao que so cobria programas. O texto abaixo diz o que foi medido e o que nao
foi.

**O que o verificador mede, e continua certo:** ele varre os `.js` de `outbox/codigo/`
procurando o caminho e o nome base de cada divergente, e **nenhum** dos tres programas **abre**
qualquer uma das duas. A unica entrada de dado **lida de arquivo** pelo replay e
`cadeia_congelada.csv`, cujo pino **confere**
(`af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, 57.505 B) e cujo `sha256`
e reconferido dentro do programa antes de qualquer conta. *Abrir um arquivo* e *usar um valor
dele* sao coisas diferentes, e so a primeira estava medida.

**O que NAO estava medido, e esta agora: valores de `RES-T-116` entram sim como numero,
transcritos a mao como constantes.** `outbox/codigo/medir-resolucao-horas.js` linhas
`250`–`258`, sob o comentario *"constantes de conferencia, novas em `T-118` (dados de
entrada)"*, transcreve **tres** listas de `RES-T-116`. Medi onde cada uma e consumida:

| constante | origem declarada no codigo | itens | consumida em | para que |
|---|---|--:|---|---|
| `POS_A_PUBLICADO` | `RES-T-116` secao 3.1 | 14 | linha `533` | conferencia da secao `2` da tabela (`P1` contra `RES-T-118` secao 3) |
| `COM_PISO_RESOLUCAO` | `RES-T-116` secao 7.1 | 11 | predicao `P2` (pre-registro 1.2) | as `POS_A` com `min_t s = 0,1` no argmax |
| `SATURADAS_PUBLICADO` | `RES-T-116` secao 3 | 5 | linha `736` | decide `P1 confere` e `P2 confere` |

**Por que isso nao move numero nenhum desta entrega, e a distincao e o ponto:** o instrumento
**recomputa** `POS_A`, `POS_Q` e as saturadas do zero, a partir de `cadeia_congelada.csv`, e so
depois compara com as listas transcritas. Elas sao o **alvo da conferencia**, nunca insumo do
calculo — se uma delas estivesse errada, a conferencia acusaria ANOMALIA em vez de propagar o
erro. `RC-T-107`, essa sim, entra so como **leitura de contexto**: nenhum valor dela e
transcrito em codigo, e o achado de ordenacao que a secao `3.2` obedece e prosa, nao numero.

**O que eu NAO reproduzi, e digo em vez de herdar (papel, secao 9.1).** A devolucao do evento
`000028` confirma a causa tambem *pelo lado vivo* (`core.autocrlf=true`, `.gitattributes` com
`* text=auto eol=lf`, arquivo nao modificado desde 2026-08-26). **Eu nao conferi nada disso**:
na etapa 1 o bundle e o mundo, `.gitattributes` nao esta entre as 51 fontes, e reabrir o
repositorio para tapar um buraco seria refazer a etapa 0 ja vendo o resultado (papel, secao 10).
A minha metade da prova e inteiramente interna ao bundle — o par `LF`/`CRLF` acima e o controle
negativo —, e ela ja e suficiente para o que a errata afirma: o conteudo esta integro e a
diferenca e de fim de linha. **Que o `LF` seja a forma do checkout eu sustento em duas fontes,
e nenhuma delas e uma medicao minha:** o papel vigente nesta rodada (secao 6, *"digest de
artefato textual novo usa `LF`"*, com a instrucao expressa de que pino historico em `CRLF`
recebe errata datada com os dois digests) e o precedente medido em
`bundle/arquivos/research/migracao/propriedade.md`, que registra a **mesma classe** de defeito
em escala maior: *dos 461 hashes legados, 416 batiam com o blob, 42 so em `CRLF`, 3 em forma
alguma* — e os 42 foram tratados como artefato de fim de linha, sem ressalva.

### 0.2.1 A divergencia contra a devolucao `000034`, e o que eu nao pude medir

**Confirmo os dois defeitos que a devolucao demonstrou.** Uma sub-afirmacao dela, porem, nao
sobrevive a minha medicao, e o papel (secao 9.1) manda nao publicar o erro sugerido:

- **a devolucao diz** que `POS_A_PUBLICADO` *"e a lista contra a qual a conferencia obrigatoria
  de ground truth 82 de 82 se mede"*. **Nao e.** As `82` celulas vem da constante `GT`
  (`medir-resolucao-horas.js` linha `358`) — *"68 celulas de `T-114` + 14 celulas de `C1`"*,
  como a propria linha `377` do programa imprime —, e `verificarGroundTruth` (linha `370`) le
  `GT` e so `GT`. `POS_A_PUBLICADO` e consumida noutro lugar, na linha `533`, sob o cabecalho
  *"## 2. P1 conferida contra RES-T-118 secao 3"*. **O defeito 2 nao depende disso e continua de
  pe**: os valores de `RES-T-116` entram como numero de qualquer modo, e eu ainda achei uma
  terceira consumidora que a devolucao nao nomeou (`SATURADAS_PUBLICADO`, linha `736`);
- **conferi a origem das listas**, porque a corrigi em tabela:
  `bundle/arquivos/research/tarefas/T-118/outbox/resultado.md` linha `369` publica `POS_A` como
  *"(entrada, `RES-T-116` secao 3.1, recomputado e conferido)"*, com as mesmas 14 grades. Origem
  em `RES-T-116` e republicacao em `RES-T-118` sao consistentes; nao ha anomalia de proveniencia
  a reportar aqui.

**O que eu NAO medi nesta rodada, e digo em vez de herdar.** A divergencia de conteudo de
`RES-T-116` — que a arvore viva ganhou uma secao `14` depois da montagem — e **medicao da
devolucao `000034`, nao minha**, e eu a atribuo a ela em vez de assinar. Nao reabri o
repositorio para conferi-la: na etapa 1 o bundle e o mundo, e o papel (secao 6.5) diz
expressamente que a regra de comando de proveniencia *"nao autoriza leitura fora do bundle"*.
O que eu **posso** sustentar de dentro, e sustento, e que a copia congelada em
`bundle/arquivos/research/tarefas/T-116/outbox/resultado.md` termina na secao `13`
(`798` linhas, `50.906` B, `sha256` `8ba37eec…`, `0` bytes `CR`) — logo ela nao contem a secao
`14` que a devolucao encontrou no lado vivo. A causa esta registrada em **`OP-592`**, que nao e
minha para criar nem para duplicar.

**Anomalia que eu nao silencio (papel, secao 7): a norma que prescreve este conserto e
POSTERIOR ao bundle.** O papel congelado em `bundle/papel.md`, de `2026-08-27`, **nao contem** o
paragrafo do `LF` da secao 6 nem a secao 9.1 (*"ao receber devolucao formal"*); os dois estao no
papel vivo, `atualizado_em 2026-09-01`. Isso nao salva a frase antiga — *"Digest confere"* era
falsa contra os 51 pinos em qualquer versao da norma, e o defeito e meu —, mas registro a
assimetria em vez de fingir que o bundle ja mandava fazer assim. Quem monta congela o papel do
dia da montagem, e essa e a regra; o efeito colateral e que uma devolucao pode invocar norma que
o bundle nao carrega.

**A outra metade do defeito nao e da `outbox` e nao e minha para consertar:** o pino esta no
bundle congelado e a causa e a ferramenta de montagem, que pina fonte `.md` pelos bytes da
arvore e guarda a copia em `LF`. Registrada como **`OP-590`** por quem devolveu. Eu nao a crio
nem a duplico — o papel me deixa **propor**, nao criar (secao 9.5), e ela ja existe.

**O que esta errata NAO toca:** nenhum numero, nenhuma tabela, nenhum `sha256` de artefato
cientifico, nenhuma linha do veredito, nenhum byte de `outbox/tabelas/medicao.txt`,
`outbox/tabelas/pre-registro.txt` ou `outbox/codigo/medir-resolucao-horas.js`. E proveniencia,
nao ciencia.

## 1. Pre-registro — congelado ANTES do primeiro numero

`outbox/tabelas/pre-registro.txt`, `sha256`
`8a352ba72094ccc917ddd47506d8306bcd4a1dc068fb695208de2292c751d5fd`, 9.027 B. O programa imprime
esse `sha256` no cabecalho da saida bruta.

### 1.1 O meu pre-registro NAO e cego, e digo o que eu ja tinha visto

Antes de escrever a predicao eu tinha lido, porque estao no bundle e sao a definicao do objeto:
`RES-T-118` secao 3 (os tres conjuntos por nome), secao 7.1 (a serie `s` do argmax, `p25`,
`p75` e a contagem de valores em `0,1` das 12 grades da intersecao), secoes 3.3 e 3.4 (as
margens de `S5` e `S8`), e `RES-T-116` secao 7.1 (as 11 de 14 com `min_t s = 0,1`).

Eu sabia, antes de medir, **quais** grades tinham valor no piso. O que eu nao sabia — e e o que
falseou tudo — e **para que lado** o piso empurrava.

### 1.2 Hipotese, e ela foi falseada na DIRECAO

> SE a resolucao de `horas()` subir de 1 para 3 casas, ENTAO `POS_A`, `POS_Q` e a intersecao
> mudarao de tamanho e composicao, PORQUE o piso de `0,1 h` e absorvente: empilha em `0,1`
> toda media entre `0,05 h` e `0,15 h`, e `A = max/min` e `Q = P75/P25` dividem por ele.
> Removido o piso, os denominadores voltam a ser as duracoes reais e as razoes **desabam** onde
> o piso as inflava.

A ultima clausula esta **errada** — as razoes **subiram** onde deviam desabar —, mas a razao
**nao** e a que este paragrafo dava. Ele dizia *"as duracoes reais sob o piso eram todas menores
que `0,1`"*, e isso e falso: das quatro passagens de `contexto_pendente` que compoem as medias,
duas estao **acima** de `0,1 h` (`T-096` = `0,11762944444444444`, `T-097` = `0,123325`) e duas
abaixo (`T-095` = `0,04438916666666667`, `T-094` = `0,04661`) —
`outbox/tabelas/controle-reconstrucao.txt` secao 3, gerada por
`outbox/codigo/controle-reconstrucao.js` sobre a mesma cadeia congelada
(`af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`). O que divide em `A` e `Q`
**nao e a duracao bruta**: e a serie `s = media_recente_horas`, uma media sobre 3 ou 4 dessas
duracoes (`outbox/codigo/medir-resolucao-horas.js:127`). Sao os **valores de `s`** que estao
ambos abaixo de `0,1` — `0,083 h` e `0,095 h`, e so eles —, e por isso os denominadores
encolheram e as razoes subiram. Secao 5.2, com a errata da mesma secao.

### 1.3 As predicoes, e o placar delas

| # | predicao pre-registrada | medido | veredito |
|---|---|--:|---|
| P-A | `POS_A_fino` <= 8, faixa [4,8] | **13** | **FALSEADA**, e por larga margem |
| P-Q | `POS_Q_fino` em [10,14] | **13** | confirmada — e era a metade facil |
| P-I | `INTERSECAO` <= 8, faixa [3,8] | **11** | **FALSEADA**, e por larga margem |
| P-M2 | 0 instantes com troca de gargalo | **0 de 147** | confirmada |
| P-INF | `Q` infinito continua 0; `Q` nulo continua 8 pares em 5 grades | 0 e 8 em 5 | confirmada |

**Duas das cinco falseadas, e sao as duas que decidiam.** Nao ha releitura que me salve e nao
vou procurar uma.

### 1.4 O meu criterio de sucesso era barato, e eu disse isso ANTES

O pre-registro secao 3 registra: como o criterio de morte e **conjuncao** dos tres, bastava UM
dos tres sair da faixa para eu "ter sucesso". Registrei que isso tornava o meu sucesso facil.
**Nem assim: zero dos tres sairam.**

## 2. Instrumento e ground truth (papel, secao 3)

`outbox/codigo/medir-resolucao-horas.js`. E copia verbatim de
`medir-c1-q-selecao.js` de T-118 (`sha256` `4218c32d...`, congelado no bundle) da linha 1 ate o
fim de `verificarGroundTruth`, com **exatamente tres excecoes**, todas marcadas no proprio
codigo: o cabecalho, a `EDICAO 1 de 2` (`horas()` passa a ler dois fatores de modulo em vez da
constante `10` literal, e nasce `horasS()`) e a `EDICAO 2 de 2` (`media_recente_horas` chama
`horasS`). O `main()` e novo. Nenhuma funcao foi reescrita — `RES-T-118` secao 2.1 registra que
reescrever `vazaoAsOf` em vez de copia-lo custou 61 celulas de ground truth, e a licao foi
copiar.

**Acrescentado na reentrega de `2026-09-01`, e declarado aqui porque muda o arquivo entregue:**
o portao `CODIGO_SEM_INTERFACE` (`OP-482`) barra entrega nova de `outbox/codigo/*.js` sem
interface reutilizavel, e ele vale para esta reentrega. O fim do arquivo passou a ter
`module.exports`, `setResolucao`/`getResolucao` (necessarios porque `FATOR_ORDEM` e `FATOR_S`
sao estado de modulo) e a guarda `if (require.main === module)`. **Tudo isso esta abaixo do
marcador `FIM DO BLOCO HERDADO`**: nenhuma linha do bloco copiado foi tocada, as tres excecoes
continuam sendo tres, e o comportamento como executavel e identico — depois da mudanca o
programa ainda reproduz `outbox/tabelas/medicao.txt` byte a byte, `diff` vazio, conferido.

**Acrescentado na reentrega de `2026-09-04` — um SEGUNDO programa, e o `.js` principal continua
intocado.** `outbox/codigo/controle-reconstrucao.js`, saida em
`outbox/tabelas/controle-reconstrucao.txt`. Ele existe porque a devolucao do evento `000022`
mediu que dois numeros publicados como computados — o controle positivo de `26 de 26` e a tabela
dos quatro `dt` de `contexto_pendente` — nao eram computados nem impressos por nenhum programa
entregue. Ele **nao** recalcula `POS_A`, `POS_Q` nem a intersecao, nao escreve arquivo (so
`stdout`), le a **mesma** cadeia congelada e confere o `sha256` dela pelo
`carregarCadeiaCongelada` que importa do proprio `medir-resolucao-horas.js`. A reconstrucao da
janela e **independente** de proposito (`reconstruirJanela` nao chama `vazaoAsOf`): um controle
positivo que chamasse a funcao sob teste compararia o programa consigo mesmo. Entrou como
arquivo **novo** em vez de virar impressao extra no principal porque o principal autentica o
veredito reproduzindo `medicao.txt` byte a byte, e nao ha ganho que pague esse risco.

O portao acertou o alvo nesta rodada. Para remedir de onde vinham os `0,083 h` e `0,095 h` da
secao 5.2 eu tive de compilar este arquivo a mao e remover a chamada `main();` por regex — que
e literalmente o *"neutraliza `main()` em VM"* que `OP-482` descreve. Com a interface, a
proxima tarefa faz `require` e chama.

### 2.1 Por que DOIS fatores e nao um

A proposta que originou esta tarefa descreve a mudanca como *"muda uma linha"*. **Nao e uma
linha.** `horas` e chamada em oito pontos de `vazaoAsOf`, e dois deles importam:

- **linha 114**, `media_recente_horas` — **e a serie `s`**, o objeto da tarefa (mecanismo M1);
- **linha 101**, `horas(x.total_ms)` — **e a chave de ordenacao de `espera`, e `gargalo` e
  `espera[0]`**. Arredondar e monotono, logo a resolucao nao pode *inverter* duas medias
  distintas; mas `Array.prototype.sort` e estavel, entao um empate a 1 casa e resolvido pela
  ordem de insercao do `Map` e a 3 casas pela magnitude. Um empate no topo trocaria o `gargalo`,
  e com ele `n`, `cobertura` e `C1` — mecanismo M2, que **nao** e o objeto da tarefa.

Trocar a constante sem separar os dois entregaria um numero que mistura M1 com M2. Por isso as
tres passagens: **P1** `(10,10)`, **P2** `(1000,1000)` governante, **P3** `(1000,10)`.

### 2.2 P1 — 82 de 82 celulas identicas, e isso NAO e resultado

`| celulas conferidas: 82 | iguais: 82 | divergentes: 0 |`. Estas celulas ja foram reproduzidas
quatro vezes antes (T-114 68/68, `RC-T-114` por implementacao independente 68/68, T-116 82/82,
T-118 82/82). **Reproduzir de novo nao e resultado; falhar seria.** O que P1 prova e que a
minha parametrizacao nao quebrou o instrumento.

### 2.3 P1 reproduz T-118 por NOME de grade, nao so por contagem

| conjunto | P1 medido | `RES-T-118` sec. 3 | confere | so no medido | so no publicado |
|---|--:|--:|:-:|---|---|
| `POS_A` | 14 | 14 | SIM | — | — |
| `POS_Q` | 14 | 14 | SIM | — | — |
| INTERSECAO | 12 | 12 | SIM | — | — |

Conferencia das grades contra o conjunto `DEFINIDOR`: 25 grades, 21 instantes definidores,
**colisoes: NENHUMA**.

### 2.4 M2 nao ocorreu — e por isso P2 e legivel

**147 instantes comparados nas 25 grades; instantes com `gargalo` diferente entre P1 e P2: 0.**
O gargalo e o mesmo em todos, nas duas resolucoes. Confirmado por dois caminhos independentes:
as 68 celulas invariantes do ground truth de P2 vieram **68 identicas, 0 diferentes**; e P3
(que fixa a ordenacao em 1 casa por construcao) da resultado **identico** a P2 nos tres
conjuntos, grade a grade.

**Consequencia, e ela e o que torna esta medicao limpa:** `C1` le so contagens, o gargalo nao
mudou, logo o conjunto admissivel por `C1` e **identico** nas duas resolucoes em todas as 25
grades. Tudo que muda abaixo muda pelo argmax, nunca pelo filtro.

## 3. O RESULTADO

| quantidade | P2 (3 casas) | referencia (1 casa) | quais em P2 |
|---|--:|--:|---|
| **`POS_A_fino`** | **13** | 14 | `S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S22` |
| **`POS_Q_fino`** (leitura (a), `C1` puro — GOVERNA) | **13** | 14 | `G3, S1, S6, S7, S8, S11, S12, S13, S14, S15, S16, S17, S22` |
| `POS_Q_fino`, leitura (b), `C1` + guarda | 13 | 14 | as mesmas 13 |
| **INTERSECAO (leitura (i), GOVERNANTE)** | **11** | 12 | `S6, S7, S8, S11, S12, S13, S14, S15, S16, S17, S22` |
| das 14, sobrevivem sob **`A`** (`POS_A_1casa` ∩ `POS_A_fino`) | 13 | 14 | todas menos `G3` |
| das 14, sobrevivem sob **`Q`** (`POS_A_1casa` ∩ `POS_Q_fino`) | 12 | 12 | as mesmas 12 de T-118 |
| `POS_A_fino` \ `POS_A_1casa` — o que a resolucao fina ACHA sob `A` | **0** | — | nenhuma |
| `POS_A_1casa` \ `POS_A_fino` — o que ela PERDE sob `A` | **1** | — | **`G3`** |
| `POS_Q_fino` \ `POS_Q_1casa` — ACHA sob `Q` | **0** | — | nenhuma |
| `POS_Q_1casa` \ `POS_Q_fino` — PERDE sob `Q` | **1** | — | **`S5`** |

As leituras (a) e (b) coincidem grade a grade: a guarda `m < 3` nao acrescentou nem tirou
nenhuma grade, e digo isso em vez de deixar a coincidencia implicita.

**A ultima pergunta do titulo — truncada em `tarefa.md`, integra na proposta (secao 8.1) —
responde-se assim: das 14, sobrevivem 13 sob `A` e 12 sob `Q`.**

### 3.1 O criterio de morte, literal e por conjuncao

A leitura de conjuncao foi fixada na montagem (`manifesto-montagem.md`, Instrucoes secao 6,
ambiguidade B) **antes** de eu medir, e foi escolhida por ser a literal — que e a que **menos**
dispara e portanto a que mais favorecia a hipotese de quem propos a tarefa.

| condicao | faixa | medido | dentro? |
|---|---|--:|:-:|
| `POS_A_fino` | [13, 15] | 13 | **SIM** |
| `POS_Q_fino` | [13, 15] | 13 | **SIM** |
| INTERSECAO | [11, 13] | 11 | **SIM** |

> **O CRITERIO DE MORTE DISPARA. A TAREFA FALHA.** Zero dos tres numeros saiu da faixa.

Registro contra mim mesmo que os tres cairam na **borda inferior** de suas faixas — `13`, `13`
e `11`, contra os limites `13`, `13` e `11`. Uma grade a mais de mudanca em qualquer um dos
tres e o criterio nao dispararia. **Isso nao me autoriza a escapar**: a faixa foi
pre-registrada em `tarefa.md`, o numero caiu dentro, e a margem estreita e informacao para quem
ler, nao licenca para mim.

### 3.2 EPISODIOS, nao janelas (`RC-T-107` achado 1 obriga)

`S1`..`S22` sao janelas deslizantes de `G3` com 4 dos 5 instantes comuns as vizinhas; contar 11
janelas como 11 achados e proibido.

| conjunto | janelas distintas | **episodios** |
|---|--:|--:|
| `POS_A_fino` | 13 | **2** |
| `POS_Q_fino` | 13 | **4** |
| INTERSECAO fina | 11 | **3** |
| INTERSECAO a 1 casa (referencia) | 12 | **3** |

A intersecao a 1 casa era `2` episodios em `RES-T-118` secao 3.5; a minha contagem da mesma
intersecao da `3`. **A divergencia e de METODO e nao de dado, e eu a declaro em vez de herdar o
numero:** `RES-T-118` conta o bloco `S6..S17` menos os buracos `S9`/`S10` como **um** episodio
("dois buracos vizinhos formam um so corte"), e absorve `G3`; o meu contador conta blocos
contiguos de indices `S`, e `S6..S8` e `S11..S17` sao dois blocos, mais `S22`, dando 3. Sao duas
convencoes defensaveis sobre o mesmo dado. **Nao corrijo `RES-T-118`** (nao e desta tarefa e nao
e deste papel); registro que quem comparar `2` com `3` estara comparando convencoes, e proponho
a padronizacao em `outbox/propostas.md`.

## 4. As duas grades que mudam, uma a uma

### 4.1 `G3` sai de `POS_A` — e a causa e o piso ENGROSSANDO um empate que ja existia

| passagem | `A(1d)` | `A(2d)` | `A(3d)` | argmax_A | `C1` admite? |
|---|--:|--:|--:|--:|:-:|
| P1 (1 casa) | **505,0000** | **505,0000** | **505,0000** | `1` | **NAO** — `G3` em `POS_A` |
| P2 (3 casas) | 531,9684 | **608,8795** | 608,8795 | `2` | SIM — `G3` sai |

A 1 casa, tres janelas diferentes tem amplitude **estritamente igual** — `A(1d)`, `A(2d)` e
`A(3d)` sao o mesmo `double` `505`, nao tres numeros proximos —, e o desempate por `W` menor
(`C3`) escolhe `W = 1d`, que `C1` reprova. A 3 casas **o empate nao se desfaz: ele encolhe de
tres membros para dois.** `W = 1d` sai do topo (o seu `min` deixa de ser `0,1` e passa a
`0,095`, e `A(1d)` sobe para `531,9684`), mas `W = 2d` e `W = 3d` **continuam estritamente
iguais**, em `608,8795180722891`. O argmax vai para `W = 2d` — que `C1` admite — e quem o
decide continua sendo **o desempate por `W` menor**, `ordenarPor` em
`outbox/codigo/medir-resolucao-horas.js:186-190`, agora aplicado a um empate de dois em vez de
tres.

**O empate remanescente e do corpus, nao da regua, e isto foi medido e nao inferido.** As duas
janelas dividem o mesmo `max` pelo mesmo `min`:

| | instante da celula `max` | conteudo da janela no `max` | instante da celula `min` | conteudo da janela no `min` |
|---|---|--:|---|---|
| `W = 2d` | `2026-08-25T03:00:00Z` | 17 passagens | `2026-08-23T15:00:00Z` | `T-094, T-095, T-096, T-097` |
| `W = 3d` | `2026-08-25T03:00:00Z` | as **mesmas** 17 passagens | `2026-08-24T15:00:00Z` | `T-094, T-095, T-096, T-097` |

Os instantes do `min` sao **diferentes** e mesmo assim o valor e o mesmo, porque as duas
janelas contem exatamente as mesmas quatro passagens: a media bruta, **antes** de qualquer
arredondamento, e `0,08298840277777778 h` nas duas, bit a bit. O `max` e literalmente a mesma
celula. Logo `A(2d) === A(3d)` vale tambem sem arredondamento nenhum, e o corte a 3 casas nao
fabricou este empate — ele so eliminou o terceiro membro.

**Isto e literalmente o defeito que `RC-T-106` ja tinha medido e nomeado** — *"tres janelas
diferentes com amplitude identica ao decimo nao e medida de janela"* —, agora observado no
corpus das 25 grades e com o mecanismo visivel, e com a atribuicao separada: `A = max/min`, e a
1 casa o `min` de `W = 1, 2, 3` caia todo na **mesma celula de exibicao** `0,1` e o `max` na
mesma celula `50,5`. O piso nao mudou a razao: ele **acrescentou `W = 1d`** a um empate que
`W = 2d`/`W = 3d` ja tinham por conta propria, e o desempate decidiu por elas. A parte do
empate que o piso fabricou e exatamente um membro; a outra parte sobrevive a resolucao fina.

> **Errata de reentrega — defeito formal do evento `000010`.** A primeira versao deste
> paragrafo afirmava *"a 3 casas o empate se desfaz"*, e contradizia a tabela imediatamente
> acima, que ja publicava `A(2d) = A(3d) = 608,8795`. Reconferido nesta reentrega, pelo bloco
> `### G3` de `outbox/tabelas/medicao.txt` e pela cadeia congelada: `50.537 / 0.083` avaliado
> para as duas janelas da `608.8795180722891`, com `===` verdadeiro; e as medias brutas dos
> `min` coincidem antes do arredondamento. **Nenhum numero das tabelas mudou** — mudou a frase
> que os contradizia, e a atribuicao do empate ficou mais fina do que era.

Meu classificador pre-registrado rotulou esta troca como classe **PISO**, e o rotulo esta certo
mas e grosso: aqui PISO e DESEMPATE sao o mesmo evento, porque foi o piso que **acrescentou o
membro** (`W = 1d`) que o desempate por `W` menor entao elegeu. Digo isso em vez de deixar a
contagem "PISO: 1, DESEMPATE: 0" sugerir que sao independentes — e digo tambem que o desempate
**nao** desaparece com a resolucao fina: ele so passa a decidir entre `W = 2d` e `W = 3d`, cujo
empate nao e do piso.

### 4.2 `S5` sai de `POS_Q` — e aqui nao ha piso nenhum

| passagem | `Q(0,5d)` | `Q(3d)` | argmax_Q | `C1` admite? |
|---|--:|--:|--:|:-:|
| P1 | **1,2308** | 1,2143 | `0,5` * | **NAO** — `S5` em `POS_Q` |
| P2 | 1,2091 | **1,2425** | `3` | SIM — `S5` sai |

Nenhum valor da serie de `S5` esta no piso; a margem entre os dois `Q` era de **1,36%** a 1
casa. `RES-T-118` secao 3.3 ja tinha medido e publicado essa margem (`1,0136`), chamando `S5`
de praticamente empate. Um deslocamento cuja **mediana** e de `0,21%` (secao 5.1) bastou para
inverter. Classe **DERIVA**, e a fragilidade que a derrubou estava declarada e aberta antes de
eu medir.

### 4.3 Contagem completa das trocas de argmax, 25 grades

| estatistica | trocas | PISO | DESEMPATE | DERIVA |
|---|--:|--:|--:|--:|
| `A` | **1** (`G3`) | 1 | 0 | 0 |
| `Q` | **1** (`S5`) | 0 | 0 | 1 |

**Duas trocas em 50 argmax (25 grades x 2 estatisticas). 48 nao se moveram.**

## 5. Anomalias, reportadas ANTES de interpretar (papel, secao 7)

### 5.1 A resolucao mudou TODOS os dados, e mesmo assim quase nada se moveu

Este e o controle que separa *"a resolucao nao importa"* de *"a resolucao mal mudou os dados"*,
e ele fecha a favor da primeira leitura:

| medida | valor |
|---|--:|
| celulas `s` (25 grades x 7 `W` x instantes) | 1.029 |
| nulas nas duas resolucoes | 125 |
| com valor | 904 |
| **identicas nas duas resolucoes** | **0** |
| **diferentes** | **904** |
| desvio relativo `|s1 - s2| / s2`: minimo | 0,000036 |
| **mediana** | **0,002147** |
| p95 | 0,029799 |
| maximo | 0,204819 |

**Nenhuma das 904 celulas com valor sobreviveu identica.** A resolucao fina mexeu em tudo — mas
mexeu **pouco**: metade das celulas se moveu menos de `0,22%`. Um resultado quase nulo aqui nao
e "o teste nao rodou": e "o teste rodou sobre um deslocamento de 0,2% e os vereditos aguentaram".

### 5.2 **O PISO DEFLACIONAVA AS RAZOES. ELE NAO AS INFLAVA.** E isto nega a premissa da linhagem

**O que era esperado:** que `0,1 h` fosse um piso absorvente, empilhando ali durações de todo o
intervalo `[0,05; 0,15)`, e que remover o arredondamento revelasse denominadores menores **e
maiores**, desabando as razoes onde o piso as tinha inflado. E o que `RES-T-116` secao 7.1 e
`RES-T-118` secao 7.1 sugerem ao chamar essas grades de suspeitas de artefato.

**O que foi observado:** as **26** celulas que valiam exatamente `0,1` a 1 casa tem, a 3 casas,
**dois valores e apenas dois**:

| valor a 3 casas | em minutos | celulas |
|--:|--:|--:|
| `0,083 h` | 4,98 min | **14** |
| `0,095 h` | 5,70 min | **12** |

**Todas as 26 estao ABAIXO de `0,1`. Nenhuma acima.** Isso e leitura da tabela acima, e confere
com a saida bruta (`outbox/tabelas/medicao.txt:88`: `min 0.083, mediana 0.083, max 0.095`).

**Mas "nenhuma acima" NAO discrimina entre as duas leituras, e eu retiro o passo inferencial que
dizia que sim.** Este paragrafo concluia: *"Se as duracoes se distribuissem pelo intervalo que o
arredondamento colapsa, cerca de metade estaria acima de `0,1`"*. O condicional esta **refutado
pela propria medicao**: as duracoes **se distribuem** — `2 de 4` estao acima de `0,1 h`, que e
exatamente "cerca de metade" —, e mesmo assim **`0 de 26`** celulas estao
(`outbox/tabelas/controle-reconstrucao.txt` secao 4, gerada por
`outbox/codigo/controle-reconstrucao.js`). Antecedente verificado, consequente negado. A razao
pela qual as celulas nao se espalham nao e que as duracoes nao se espalhem: e que `s` e uma
**media** sobre 3 ou 4 delas, e media destroi dispersao. O que a observacao sustenta e menos do
que este paragrafo lhe atribuia.

**Por que e estranho:** porque inverte o sinal do efeito. `A = max/min` e `Q = P75/P25` dividem
por esses valores; se os valores reais sao **menores** que `0,1`, as razoes reais sao
**maiores**. Nas tres grades que `RES-T-118` secao 7.1 nomeou como divisao-pelo-piso:

| grade | `p25` P1 | `p25` P2 | **`Q` P1** | **`Q` P2** | `A` P1 | `A` P2 |
|---|--:|--:|--:|--:|--:|--:|
| `S12` | 0,1000 | 0,0950 | **88,0000** | **92,1263** | 95,0000 | 114,8675 |
| `S13` | 0,1000 | 0,0920 | **79,2500** | **86,5924** | 95,0000 | 114,8675 |
| `S14` | 0,1000 | 0,0890 | **48,0000** | **54,0955** | 95,0000 | 114,8675 |

**As tres grades que a linhagem suspeitava de sobreviver por artefato do piso sobrevivem MAIS
forte sem o piso, e nao menos.** A suspeita de `RES-T-116` secao 7.1 e `RES-T-118` secao 7.1 e
uma suspeita legitima sobre um mecanismo real — `p25` **estava** no piso, isso e fato medido —,
mas a direcao do vies era a oposta da presumida.

**O teste que distingue bug de fenomeno, e ele e aritmetico:** `Math.round(x*10)/10` devolve
`0,1` para todo `x` em `[0,05; 0,15)`. Se o resultado a 3 casas fosse artefato de
implementacao, os valores estariam espalhados nesse intervalo. Sao dois valores exatos, ambos
em `[0,083; 0,095]`, ambos abaixo de `0,1`, e cada um aparece 14 e 12 vezes — que e o que se
espera de **um punhado pequeno de passagens reais recontadas por janelas deslizantes que
compartilham instantes**, nao de ruido numerico. **Nao e bug: e o corpus.**

> **Ressalva acrescentada na terceira reentrega, no mesmo passe da varredura, porque o passo
> tem a forma que acabei de retirar acima.** A premissa *"se fosse artefato de implementacao,
> os valores estariam espalhados"* e **fraca pelo mesmo motivo**: `s` e uma media sobre 3 ou 4
> passagens de um conjunto encaixado, entao a concentracao em dois valores decorre do corpus
> quer haja bug quer nao, e nao separa sozinha as duas hipoteses. **O que sustenta a conclusao
> nao e esse condicional, e sim a metade positiva da mesma frase**, que e leitura direta e
> confere no gerador (`outbox/tabelas/controle-reconstrucao.txt`, secoes 1 e 2): as 26 celulas
> se explicam integralmente por `4` e `3` passagens nomeadas (`T-094`, `T-095`, `T-096`,
> `T-097`), com `26 de 26` de reconstrucao independente e `0` divergentes. **Nao e bug: e o
> corpus** — mas por reconstrucao conferida, nao por ausencia de dispersao.

**Mas "dois valores" nao e "dois eventos", e a diferenca importa (errata de reentrega).** A
serie `s` **nao** e uma duracao: e `media_recente_horas = horasS(soma(v) / v.length)`,
`outbox/codigo/medir-resolucao-horas.js:127` — uma **media** sobre as `v.length` duracoes que
fecharam dentro da janela. `outbox/tabelas/medicao.txt:89` publica so `min`, `mediana` e `max`
das 26 celulas, e nunca uma contagem de duracoes distintas; ler "dois eventos" dali era
inferencia, nao leitura. Medido agora, contra a mesma cadeia congelada e com o codigo canonico
como controle:

| valor a 3 casas | celulas | `v.length` de cada celula | passagens que compoem a media | duracoes brutas (min) |
|--:|--:|--:|---|---|
| `0,083 h` | 14 | **4** (identico nas 14) | `T-094, T-095, T-096, T-097` | `2,797 / 2,663 / 7,058 / 7,399` |
| `0,095 h` | 12 | **3** (identico nas 12) | `T-095, T-096, T-097` | `2,663 / 7,058 / 7,399` |

O gargalo e `contexto_pendente` nas 26. **Sao QUATRO passagens reais, nao duas**, e os dois
valores publicados sao duas medias sobre subconjuntos **encaixados** delas — o de `0,095` e o
de `0,083` menos `T-094`.

**Controle positivo da reconstrucao — e agora com o gerador publicado.** Para as **26 de 26**
celulas, o `v.length` e a media reconstruidos batem com o `n` e o `media_recente_horas` que o
proprio `vazaoAsOf` devolve; **0 divergentes**. Programa:
`outbox/codigo/controle-reconstrucao.js`; comando `node outbox/codigo/controle-reconstrucao.js`
a partir de `research/tarefas/T-120`; entrada, a mesma cadeia congelada, com `sha256` conferido
dentro do programa; saida, `outbox/tabelas/controle-reconstrucao.txt` (secoes 1 a 3). A
reconstrucao e **independente**: `reconstruirJanela` recomputa a janela a partir dos eventos
brutos e nao chama `vazaoAsOf` — se chamasse, o controle compararia o programa consigo mesmo.

> **Errata de reentrega — defeito formal do evento `000022`, ponto 3 (menor).** Na entrega
> anterior este controle de `26 de 26`, e a tabela dos quatro `dt` logo acima, existiam **so em
> prosa**: nenhum dos dois era computado ou impresso por `outbox/codigo/medir-resolucao-horas.js`
> nem aparecia em `outbox/tabelas/medicao.txt`. Numero produzido por computacao exige o programa
> que o produziu, o comando, a entrada e a saida, e esses nao tinham. O defeito era de **lastro
> publicado, nao de correcao** — remedidos agora por gerador proprio, os dois **conferem**, e
> nenhum valor mudou. `medir-resolucao-horas.js` **nao foi tocado**: continua reproduzindo
> `outbox/tabelas/medicao.txt` byte a byte (`diff` vazio, exit 0, 728 linhas).

Isso corrige o denominador para `4 passagens`, e nao `2 eventos`.

> **Errata de reentrega — defeito formal do evento `000016`, remedido por caminho proprio.**
> Esta passagem afirmava que *"as quatro duracoes brutas estao todas fora de `[0,05; 0,15) h`,
> tres delas bem longe, e nenhuma poderia ser confundida com ruido numerico"*, e concluia dai
> que a correcao do denominador **reforcava** o argumento do paragrafo anterior. **A afirmacao e
> falsa e eu a retiro.** Medida contra a mesma copia congelada que o programa le e cujo `sha256`
> ele confere em `outbox/codigo/medir-resolucao-horas.js:147-149`
> (`bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`,
> `af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`), cada passagem de
> `contexto_pendente` vale:
>
> | tarefa | `dt` (ms) | horas | dentro de `[0,05; 0,15)` | `Math.round(h*10)/10` |
> |---|--:|--:|:--:|--:|
> | `T-095` | `159801` | `0,04438916666666667` | **nao** | `0` |
> | `T-094` | `167796` | `0,04661` | **nao** | `0` |
> | `T-096` | `423466` | `0,11762944444444444` | **SIM** | `0,1` |
> | `T-097` | `443970` | `0,123325` | **SIM** | `0,1` |
>
> **Fonte da tabela (acrescentada na terceira reentrega):** `outbox/codigo/controle-reconstrucao.js`,
> secao 3 da saida, em `outbox/tabelas/controle-reconstrucao.txt`. Na reentrega anterior estes
> quatro numeros existiam so em prosa, e a devolucao do evento `000022` estava certa em cobrar o
> gerador. Remedidos, **conferem**, e nenhum valor mudou. A saida traz tambem uma **quinta**
> passagem, a de `87 ms` de `T-094`, que nao entra em nenhuma janela medida — a anomalia
> registrada no fim desta errata.
>
> **Duas das quatro estao DENTRO do intervalo, e cada uma arredonda SOZINHA para `0,1`** — que
> e exatamente o piso que esta secao discute. As duas que estao fora estao `11,2%` e `6,8%`
> abaixo da borda `0,05`, o que tambem nega *"tres delas bem longe"*: nenhuma esta longe, e
> apenas duas estao fora. A contradicao era interna e da mesma pagina — a tabela logo acima
> publica essas duas duracoes como `7,058` e `7,399` min, e `7,058 / 60 = 0,1176 h`.
>
> **O que a retratacao derruba:** o lastro **independente da media**. As duracoes brutas nao
> sustentam o argumento aritmetico por um caminho que nao passa pela media — a secao `5.3`
> declarava exatamente isso, e a errata de la retira a declaracao junto.
>
> **O que ela NAO derruba:** o argumento do paragrafo acima, que le a **serie publicada** e nao
> as duracoes brutas. Os dois valores de `s` sao `0,083 h` e `0,095 h`, ambos abaixo de `0,1`,
> nenhum espalhado por `[0,05; 0,15)`, repetidos 14 e 12 vezes — e isso continua sendo o que se
> espera de um punhado de passagens recontadas por janelas que compartilham instantes.
> **Nenhum numero de nenhuma tabela muda, e o veredito nao e tocado.**
>
> **Anomalia que a remedicao achou e que eu nao silencio (papel, secao 7).** A cadeia congelada
> tem uma **quinta** passagem por `contexto_pendente` nesta linhagem — `T-094`,
> `2026-08-25T04:15:22.641Z → 2026-08-25T04:15:22.728Z`, `dt = 87 ms` — que **nao** entra em
> nenhuma das 26 celulas, porque todas as janelas medidas fecham antes dela (o `max` esta em
> `2026-08-25T03:00:00Z`). Registro o fato; medir o que uma passagem de `87 ms` significa para o
> piso esta fora do escopo desta tarefa.

### 5.3 A coincidencia com os 5 min da `claim lease` NAO sobrevive a medicao, e eu a retiro

**Esta secao dizia o contrario e estava errada; a errata e a propria secao.** A versao anterior
lia `4,98 min` e `5,70 min` como se fossem duracoes e as aproximava dos **5 minutos** com que a
`claim lease` deste fluxo nasce (Instrucoes secao 16 do meu bundle), registrando a coincidencia
como anomalia. Ela dependia inteiramente de tratar os dois valores como eventos — o que a 5.2
acaba de negar.

Os `4,98 min` e `5,70 min` sao **medias**, e as duracoes que as compoem sao, em minutos:

`2,663` · `2,797` · `7,058` · `7,399`

**Nenhuma das quatro esta perto de 5 min.** Duas estao pouco acima da metade disso e duas
passam de 7. Os `~5 min` sao um artefato de mediar duas duracoes curtas com duas longas, e
comparar a media a um relogio de protocolo nao mede coisa nenhuma. **A anomalia nao existe e eu
a retiro** em vez de deixa-la em pe como "pergunta para outra tarefa": era leitura errada do
proprio instrumento, nao um sinal no corpus.

> **Errata de reentrega — defeito formal do evento `000016`.** Este paragrafo dizia: *"O que
> continua valendo, e sem depender de nada disto: as quatro duracoes sao todas de
> `contexto_pendente` e todas fora do intervalo `[0,05; 0,15) h` que o piso colapsa — o que
> sustenta o argumento aritmetico da 5.2 por um caminho que nao passa pela media"*. **Retirado:
> metade das duracoes nega a premissa.** `T-096` (`0,11762944444444444 h`) e `T-097`
> (`0,123325 h`) estao **dentro** do intervalo e arredondam sozinhas para `0,1` — medicao
> completa na errata da secao `5.2`. Este era o unico lastro que o documento declarava
> independente da media depois da retratacao acima, e declarar lastro independente que a
> medicao nega e **escopo declarado a mais**, nao imprecisao.

O que continua valendo desta secao e so o que ela mediu: `4,98 min` e `5,70 min` sao **medias**,
nenhuma das quatro duracoes reais esta perto de `5 min`, e a coincidencia com o TTL da
`claim lease` **nao existe**. As quatro passagens sao, sim, todas de `contexto_pendente` — fato
do corpus —, mas isso **nao** sustenta sozinho o argumento aritmetico da `5.2`: esse argumento
repousa nas medias publicadas (`0,083 h` e `0,095 h`, ambas abaixo de `0,1`), e nao num segundo
caminho independente delas. **Nao ha segundo caminho.**

### 5.4 O `piso de resolucao` desta linhagem tem 26 celulas, 2 valores e 4 passagens

Corolario da 5.2 que muda como a linhagem deve falar do assunto: quando `RES-T-116` secao 7.1
diz *"11 de 14 argmax de `A` com `min_t s = 0,1`"* e `RES-T-118` secao 7.1 diz *"3 de 12 com
`p25 = 0,1"*, o `0,1` em questao nao e um piso populoso — sao **dois** valores distintos de uma
serie de **medias**, apoiados em **quatro** passagens reais (`T-094`, `T-095`, `T-096`,
`T-097`), recontados por janelas que compartilham 4 de 5 instantes. Contar as 26 celulas como
26 observacoes independentes seria o mesmo erro que `RC-T-107` achado 1 pune para as grades.

> **Errata de reentrega — defeito formal do evento `000010`.** O titulo anterior desta secao
> dizia *"26 celulas e DOIS eventos"*, e a 5.2 dizia *"dois eventos reais"*. Nem a saida bruta
> nem o codigo autorizavam a palavra *evento*: `outbox/tabelas/medicao.txt:89` publica so
> `min`/`mediana`/`max` das 26 celulas, e `media_recente_horas`
> (`outbox/codigo/medir-resolucao-horas.js:127`) e media sobre `v.length` duracoes. Medido
> nesta reentrega contra a cadeia congelada: 4 passagens, com controle positivo de 26 de 26
> celulas contra o codigo canonico — gerado por `outbox/codigo/controle-reconstrucao.js`, saida
> em `outbox/tabelas/controle-reconstrucao.txt`. **Nenhum numero das tabelas mudou.**

### 5.5 As bordas: uma trabalhou, uma nao, e a que nao trabalhou NAO decide a proposta 3

| borda | P1 (1 casa) | P2 (3 casas) |
|---|---|---|
| `Q` infinito (`p25 = 0`) | **0 pares — sem uso** | **0 pares — sem uso** |
| `Q` nulo (`m = 0`) | 8 pares em 5 grades | 8 pares em 5 grades |
| grade degenerada (`C1` reprova os 7) | 0 | 0 |
| grade saturada (`C1` admite os 7) | 5 — `G1, S18, S19, S20, S21` | 5 — as mesmas |
| celulas com `s = 0` exato | **0** | **0** |

A proposta 3 de `PROP-T-118` afirma que *"uma resolucao mais fina torna `p25 = 0` MAIS provavel,
nao menos"*; a minha montagem registrou a leitura oposta pela aritmetica de `Math.round` (a 1
casa `s = 0` exige media < `0,05 h` = 3 min; a 3 casas, < `0,0005 h` = 1,8 s) e mandou medir.

**Medido: zero nas duas resolucoes. A medicao NAO decide entre as duas leituras** — ela mostra
apenas que a borda continua sem uso. Registro isso como empate e nao como vitoria minha, embora
a aritmetica continue apontando para o meu lado; a diferenca entre um argumento e uma medicao e
exatamente o que este fluxo existe para preservar. A pergunta segue aberta e vai como proposta.

Conferencia dedutiva (`RES-T-116` secao 7.6): `S19` e `S20` sao saturadas sob `C1` e portanto
nao podem estar em `POS_Q`. **Em P2 nao estao.**

### 5.6 O corte de `C1` andou uma casa, e as DUAS contagens vao separadas

| medida | P1 | P2 | P3 |
|---|--:|--:|--:|
| corte **estritamente** a esquerda do argmax_Q | 9 | **10** | 10 |
| corte a esquerda **ou igual** ao argmax_Q | 11 | **12** | 12 |
| `argmax_Q == argmax_A` | 20 | 20 | 20 |
| divergencia `Q` cheia x `Q` 2 casas no argmax | 0 | 0 | 0 |
| admissivel por `C1` contiguo / sufixo | 25 / 25 | 25 / 25 | 25 / 25 |

As duas contagens vao separadas porque `RC-T-116` achado 3 mede que o instrumento de T-116
contava `<=` sob o rotulo *"estritamente a esquerda"* (11 onde eram 9). **Nao herdo o defeito**,
e confirmo o achado: em P1 os dois numeros sao mesmo `9` e `11`.

## 6. N1 — o modelo nulo, o poder, e o que ele NAO decide

Permutacao de rotulo dos sete `s(W,t)` **dentro** de cada instante, com `n` e portanto `C1`
**reais e nao permutados**. 200 seeds (o valor do instrumento congelado; o piso do papel e 20).

| passagem | `theta` medio | sigma | min | max | `delta` medio | grades nao informativas |
|---|--:|--:|--:|--:|--:|---|
| P1 (1 casa) | 0,2544 | 0,1830 | 0,000 | 0,585 | 0,3056 | 5 — `G1, S18, S19, S20, S21` |
| P2 (3 casas) | 0,2536 | 0,1824 | 0,000 | 0,585 | 0,2664 | 5 — as mesmas |

**O `theta` medio move `-0,0008` entre as duas resolucoes: o proprio nulo e insensivel a regua.**
Isso e resultado sobre o instrumento e vale registrar — se o nulo tivesse se movido, nenhuma
comparacao entre P1 e P2 seria legivel.

O limiar de poder foi declarado antes de rodar: `theta` medio em `[0,05; 0,95]`. `0,2536` esta
dentro, logo o teste tem poder. **As 5 grades nao informativas tem `theta = 0,000 por
construcao, nao por medicao**: sao exatamente as 5 saturadas, em que `C1` admite os sete `W`,
e portanto nenhum argmax — real ou permutado — pode ser inadmissivel.

**RECUO OBRIGATORIO (`RC-T-116` achado 2, que e vinculante):** o `delta = real - theta` **nao**
discrimina entre *"`C1` interage com a selecao"* e *"a regua quebra justamente onde `C1`
corta"*, porque N1 destroi a associacao entre `W` e `s` que e o proprio artefato sob suspeita.
**Nesta tarefa quem separa as duas leituras nao e o nulo: e a variavel manipulada.** P1 contra
P2 remove o arredondamento diretamente, e a resposta e que os vereditos nao dependem dele.
Registro que esta e a primeira tarefa da linhagem em que aquele recuo tem uma resposta em vez de
so um limite — e a resposta e desfavoravel a hipotese que motivou a tarefa.

**Ressalva obrigatoria (`RC-T-107` achado 1, `RC-T-114` achado 2):** as 25 grades **nao** sao
independentes (`G2` contido em `G3`; `S_k` deslizantes com 4 de 5 instantes comuns). Nenhum
numero desta secao e um teste.

## 7. O que este resultado NAO autoriza a concluir

1. **Nao autoriza dizer que o piso e inocuo em geral.** Ele mede que, *neste* corpus, com *este*
   filtro, *este* piso e *estas* 25 grades, mover a resolucao de 1 para 3 casas nao move os
   vereditos alem de uma grade. As 26 celulas no piso sao dois valores de media apoiados em
   **quatro** passagens (secao 5.2); um corpus com muitas duracoes sub-minuto poderia dar outra
   coisa;
2. **nao autoriza dizer que `A` ou `Q` estao validadas.** `A` continua declaradamente quebrada
   como regua (`RES-T-106` secao 7.2 contra o proprio autor, `RC-T-106` achado 3), e a secao 4.1
   acima e mais uma medicao disso, nao menos;
3. **nao autoriza tocar em `C1`, no piso `10` ou em `horas()`.** Decidir sobre eles e de outro
   papel. A varredura do piso e `T-119`;
4. **nao autoriza reabrir `RES-T-116` nem `RES-T-118`.** A secao 5.2 alcanca a secao 7.1 das
   duas, e o caminho e parecer ou oportunidade, nunca edicao. Ja proponho isso;
5. **`falhou` aqui significa criterio de morte pre-registrado**, isto e, a medicao foi valida e
   negou a hipotese de quem propos a tarefa. Nao e `erro` e nao invalida nenhum numero deste
   documento (papel, secao 8).

### 7.1 A fragilidade que os numeros de referencia herdam, dita antes do veredito ser lido

`RC-T-116` achado 1 (`maior`, **ABERTO**) mede que a contagem de grades positivas sob `A` varia
com o piso de `C1`: 9 no piso 9, **14** no piso 10, 15 no piso 11 — e nomeia 5 das 14 com
`mediana_t n` do argmax exatamente `9` (`G3`, `S11`, `S15`, `S17`, `S22`). **O `14` contra o
qual eu comparo nao e robusto a um degrau do piso.**

E o meu resultado **depende de uma dessas cinco**: a unica grade que sai de `POS_A` e **`G3`**,
que e uma delas. Digo isso com o nome da grade, como a montagem obrigava.

`RES-T-118` secao 3.4 mede que a intersecao de `12` tinha margem de `3,3%` em `S8`. `S8`
permaneceu na intersecao em P2.

### 7.2 O `9 de 14` post-hoc de `RES-T-118` NAO foi confirmado nem negado aqui

`RES-T-118` secao 7.1 construiu, **depois** de ver o resultado, a leitura *"9 de 14 sobrevivem
com `p25` limpo"*. A minha medicao da **11**, por uma regra diferente e pre-registrada. **Os
numeros nao sao comparaveis** e nao afirmo relacao entre eles; a comparacao correta seria por
nome de grade e por regra identica, e nenhuma das duas condicoes se aplica.

### 7.3 Onde eu, montador, errei — medido pelo executor

A montagem afirmou (Instrucoes secao 3.2) que, das 82 celulas do ground truth, **68 sao
invariantes a `horas()` e 14 sao livres**. Medido em P2: **68 invariantes, 68 iguais, 0
diferentes**; das 14 livres, **5 iguais e 9 diferentes**. A deducao da montagem estava certa,
e as 5 celulas livres que **nao** se moveram sao mais uma medida de quao pequeno o
deslocamento e (secao 5.1).

A montagem tambem afirmou que M2 exigiria empate exato no topo de `espera`. Medido: 0 trocas em
147 instantes — consistente, mas **isto nao prova a afirmacao**, so mostra que a borda nao
ocorreu. Registro a diferenca.

## 8. Limitacoes e o que ficou fora do escopo

- **um corpus, um instrumento, 25 grades nao independentes.** Rigor **R2**, como pre-registrado.
  Nao subo disso;
- **o bundle nao contem nenhuma tabela congelada de `s` por instante** — as `medicao.txt` de
  T-114 e T-118 foram excluidas por orcamento, e a montagem declarou o custo. A minha P1 foi
  conferida pelas 82 celulas do ground truth e pelos tres conjuntos por nome de `RES-T-118`
  secao 3, e **nao** valor a valor nas 25 grades. Se o `revisor-critico` julgar isso
  insuficiente, a falha e da montagem — que fui eu — e nao da execucao;
- **`RES-T-115` e `RC-T-115` ficaram fora do bundle** por orcamento. Por isso **nao cito numero
  nenhum de T-115 ou T-117**: cito o desenho dos dois testes, que a montagem registrou em prosa;
- **os controles de dependencia do papel secao 4** (shuffle, jitter `sigma = 0,1`, sensibilidade
  a binning) **nao se aplicam**: nao ha medicao de dependencia aqui — nem correlacao, nem
  informacao mutua, nem `R2`, nem qui-quadrado. Registro em vez de omitir. E registro a leitura
  falsa que esta perto: *"sensibilidade a binning"* e sobre histograma de uma medicao de
  dependencia; a resolucao de `horas()` e quantizacao da variavel medida. Nao sao a mesma coisa;
- **3 casas foi a resolucao pedida, e nao uma varredura.** Nao sei o que acontece a 2 casas nem
  a 6. O corpus tem milissegundos, entao 3 casas ja resolve ate `3,6 s`, mas nao medi a curva;
- **duas grades nas 25 caem no transiente.** `S15`, `S16` e `S17` caem nos indices 15 a 21 de
  `G3`, dentro da janela que `RC-T-114` achado 1 caracteriza como **transiente de retomada** de
  uma parada de `64,04 h` — backlog **drenando**, nao fila inundando. Uso a caracterizacao do
  parecer, nao a de `RES-T-114` secao 7.5. As tres permanecem na intersecao em P2.

### 8.1 O titulo de `tarefa.md` esta truncado (medido na montagem, `OP-138`)

| campo | proposta 1 de `PROP-T-118` | `tarefa.md` de T-120 | igualdade de string |
|---|--:|--:|---|
| `objetivo` | 586 B | 586 B | **IGUAL** byte a byte |
| `criterio_de_morte` | 406 B | 406 B | **IGUAL** byte a byte |
| titulo | 129 B | 119 B | **DIVERGE — truncado** |

Faltam os 10 bytes finais: *"...sobrevivem sob **A e sob Q**"* virou *"...sobrevivem sob"*.
Causa medida: `research/ferramentas/propor.js` linha 195, `title: p.titulo.slice(0, 120)`.
**O escopo nao foi afetado** — quem o define e o `objetivo` e o `criterio_de_morte`, integros — e
esta entrega responde a pergunta inteira na secao 3. Vai como proposta; eu nao conserto
ferramenta.

## 9. Classificacao (papel, secao 8)

| campo | valor |
|---|---|
| estado de execucao | **`falhou`** — por criterio de morte pre-registrado |
| rigor alcancado | **R2** |
| ground truth | 82 de 82 em P1; 68 de 68 invariantes em P2 |
| criterio de sucesso pre-registrado | **NAO satisfeito** |
| criterio de morte pre-registrado | **DISPARA** |

`falhou` significa **apenas** que a execucao satisfez o criterio pre-registrado de abandono.
Nao e hipotese refutada em geral, nao e claim negado, e a medicao nao esta invalidada. A
transicao terminal com `--por-criterio-de-morte` e do `revisor-critico`, nao minha.

**Nao promovo claim nenhum e nao integro esta entrega.**

## 10. Transferencia — a estrutura abstrata se aplica a outra frente? **SIM**

**Estrutura abstrata:** *quando uma estatistica de razao e computada sobre valores quantizados,
a quantizacao ENGROSSA empates que uma regra de desempate resolve — e a regra de desempate, nao
a estatistica, passa a decidir. Refinar a resolucao encolhe o empate sem necessariamente
desfaze-lo: o empate pode ter um nucleo exato, do dado, sob a camada que a quantizacao
acrescentou, e nesse nucleo a regra de desempate continua decidindo depois do refinamento. O
vies do arredondamento tem DIRECAO, e a direcao pode ser oposta a intuicao de que o piso
"infla" razoes.*

Foi exatamente o que aconteceu com `G3` (secao 4.1), e nos **dois** andares: a 1 casa, tres
janelas com `A` estritamente igual, desempatadas por `W` menor para uma janela que o filtro
reprova; a 3 casas, **duas** janelas ainda estritamente iguais — porque dividem o mesmo `max`
pelo mesmo `min`, com as mesmas passagens dentro e sem depender de arredondamento nenhum —,
desempatadas de novo por `W` menor, agora para uma janela que o filtro admite. **A resolucao
fina trocou o vencedor sem devolver a decisao a estatistica.**

> **Errata de reentrega — defeito formal do evento `000010`.** A versao anterior desta secao
> exportava *"a quantizacao pode fabricar EMPATES"* e *"tres janelas ... desempatadas por `W`
> menor"* como se o refinamento resolvesse o empate. Apoiava-se na frase corrigida na 4.1.
> Mandar outra frente procurar "o empate que a resolucao fina desfaz" seria manda-la procurar
> efeito que **esta** tarefa nao mediu — o que ela mediu foi um empate que **sobrevive** ao
> refinamento. A estrutura acima e a versao medida.

**Frentes candidatas:** qualquer lugar deste projeto em que uma razao seja ordenada e um empate
resolvido por regra — `C2` e `C3` sobre as mesmas grades; a escada de `T-117`; e, fora da
plataforma, medicoes de teoria dos numeros em que constantes sao comparadas por proximidade.

**Custo real de testar:** baixo dentro da plataforma — e o mesmo replay, com uma contagem a mais
(empates no topo por grade e por estatistica), que este programa ja computa.

**Risco de falsa analogia, e ele e alto o suficiente para eu o declarar:** aqui a quantizacao
esta no INSTRUMENTO (`horas()` e uma escolha), e por isso remove-la e legitimo e barato. Em
frentes onde a quantizacao esta no DADO — contagens inteiras, primos, indices — nao ha "resolucao
fina" para revelar, e transferir a receita seria erro de categoria. **Transferencia gera
hipotese, nao prova.**

## 11. Preflight

`npm run research:preflight` rodado ao final; resultado registrado na linha de encerramento da
rodada.

## 12. Propostas

Em `outbox/propostas.md`. Nao julgo o que propus e nao confirmo proposta minha (papel, secao
9.5).

### 12.1 Duas propostas ja decididas repousam em texto que esta reentrega corrigiu

`outbox/propostas.md` e o registro **do que foi proposto e do que o revisor decidiu**, e eu nao
o reescrevo depois da decisao. Mas duas das propostas citam frases que a errata desta reentrega
derrubou, e quem for executa-las tem de ler a versao corrigida:

| proposta | o que ela cita | o que a errata mudou nessa frase |
|---|---|---|
| 2 — *"o piso ... sao DOIS eventos recontados por janelas deslizantes"* | a `5.2` na versao antiga | a `5.2` nao diz mais *"dois eventos"*: o medido sao **2 valores de media** sobre **4** passagens (`T-094`..`T-097`). Quem for executa-la le esse denominador, e nao o anterior |
| 5 — *"as duas duracoes ... valem 4,98 min e 5,70 min, e a claim lease nasce com 5 minutos"* | a `5.3` na versao antiga | a `5.3` **retirou** essa premissa: os dois numeros sao medias, nao duracoes, e as quatro duracoes reais sao `2,663`, `2,797`, `7,058` e `7,399` min, nenhuma perto de `5 min` |
| 3 — *"separar os empates que somem sob resolucao fina dos que persistem"* | a `4.1` na versao antiga | a `4.1` agora entrega um caso de cada dentro do mesmo `G3`: o membro `W = 1d` some, o par `W = 2d`/`W = 3d` persiste. A proposta pede a contagem sobre as **25** grades; esta entrega mediu **uma** |

**A tabela registra fato, nao disposicao.** Se cada proposta sobrevive, muda de escopo ou perde
o objeto e decisao de quem confirma, nao minha — e `outbox/propostas.md` ja registra que as 8
foram decididas.

> **Errata de reentrega — defeito formal do evento `000016`, item MENOR.** A coluna desta tabela
> se chamava *"estado depois desta reentrega"* e escrevia, para a proposta 2, *"premissa
> corrigida, proposta sobrevive"*, e para a proposta 5, *"premissa RETIRADA, e a proposta perde
> o objeto ... Recomendo nao gastar rodada com ela"*; o paragrafo sobre a proposta 3 dizia
> *"isso nao a torna desnecessaria"*. Atribuir sobrevivencia, recomendar descarte e negar
> desnecessidade sao **disposicoes**, e a secao `12` declara na mesma pagina que este documento
> nao as toma (papel, secao 9.5: *nao julgue o que propos*). A coluna passa a registrar so qual
> frase mudou e para qual — o unico fato que e meu. **Nenhum numero mudou aqui.**

## 13. O que este resultado NAO afirma

Que o piso de `0,1 h` e irrelevante; que `Q` e uma boa estatistica; que `A` e uma boa
estatistica; que `C1` esta certo ou errado; que a linhagem `T-106 → T-072 → T-114 → T-116 →
T-118 → T-120` chegou a alguma conclusao sobre a fila de tarefas. Ele afirma **uma** coisa:
sobre esta cadeia congelada, com o piso `10` fixo, trocar a resolucao de `horas()` de 1 para 3
casas move `POS_A` de 14 para 13, `POS_Q` de 14 para 13 e a intersecao de 12 para 11 — e o
criterio de morte pre-registrado, por isso, dispara.
