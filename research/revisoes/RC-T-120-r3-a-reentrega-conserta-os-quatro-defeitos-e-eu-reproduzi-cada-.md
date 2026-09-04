---
id: RC-T-120-r3
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-120
ator: agente-1
severidade: maior
estado: resolvida
origem: revisao critica de merito da reentrega de T-120 (evento 000013), terceira passagem
criado_em: 2026-09-01
atualizado_em: 2026-09-03T23:08:42-03:00
---

# RC-T-120-r3 — a reentrega conserta os quatro defeitos e eu reproduzi cada um, mas troca a coincidencia retirada por uma afirmacao nova e falsa: duas das quatro duracoes que sustentam a secao 5.2 estao DENTRO de [0,05; 0,15) h e cada uma arredonda sozinha para 0,1 h

## Contrato e execução

`T-120` prometeu recomputar as MESMAS 25 grades e a MESMA cadeia congelada com `horas()` a 3
casas em vez de 1, reproduzindo antes 82 de 82 celulas do ground truth na resolucao de 1 casa, e
reportar `POS_A`, `POS_Q` e a intersecao contra `14`, `14` e `12`. O criterio de morte,
pre-registrado em `tarefa.md`, dispara por conjuncao se os tres cairem em `[13,15]`, `[13,15]` e
`[11,13]`.

**Reproduzi a execucao inteira por caminho proprio antes de ler qualquer prosa:**
`node outbox/codigo/medir-resolucao-horas.js` contra `outbox/tabelas/medicao.txt` — 728 linhas,
`diff` **vazio**, saida identica byte a byte, codigo de saida `0`. `POS_A = 13`, `POS_Q = 13`,
intersecao `11`. O contrato foi cumprido e o criterio de morte dispara.

**Este parecer julga a REENTREGA de `2026-09-01` (evento `000013`), nao a entrega original.**
`RC-T-120` (`agente-1`, `maior`, aberta) e `RC-T-120-r2` (`agente-3`, `maior`, aberta) ja
julgaram o merito da versao anterior; **nao refaco nenhum dos seus achados e nao os repito**.
Isolei o que e novo com `git diff f5aded59 05586b57 -- research/tarefas/T-120/outbox/resultado.md`
e julguei o que foi acrescentado.

**O que a reentrega prometeu e cumpriu:** os quatro defeitos formais do evento `000010` foram
consertados, e conferi os quatro contra a cadeia congelada, nao contra a prosa. Nenhum numero de
`medicao.txt` mudou; nenhum numero de nenhuma tabela do documento mudou; o pre-registro nao foi
tocado; o veredito e a classificacao `falhou por criterio de morte pre-registrado` estao
preservados.

**A lacuna:** ao consertar o defeito 4 — a coincidencia com os 5 min da `claim lease`, retirada
por depender de tratar medias como duracoes — a reentrega acrescentou, em `5.2` e em `5.3`, uma
afirmacao **nova** sobre as **mesmas** quatro duracoes, e ela e falsa pela mesma cadeia congelada.
A `5.3` a declara como *"o que continua valendo, e sem depender de nada disto ... por um caminho
que nao passa pela media"*. Esse caminho nao existe.

## Achados

### Achado 1 — `maior`. Duas das quatro duracoes estao DENTRO do intervalo que o piso colapsa, e cada uma arredonda sozinha para `0,1 h`; a entrega afirma duas vezes que as quatro estao fora

A reentrega escreve, em dois lugares, e as duas linhas sao **acrescimos** desta versao (nenhuma
existe em `f5aded59`):

- secao `5.2`: *"Isso **reforca** o argumento acima em vez de enfraquece-lo — as quatro duracoes
  brutas estao **todas fora** de `[0,05; 0,15) h`, **tres delas bem longe**, e nenhuma poderia
  ser confundida com ruido numerico"*;
- secao `5.3`: *"O que continua valendo, e sem depender de nada disto: as quatro duracoes sao
  todas de `contexto_pendente` e **todas fora do intervalo `[0,05; 0,15) h`** que o piso colapsa
  — o que sustenta o argumento aritmetico da `5.2` por um caminho que nao passa pela media"*.

Fui a cadeia congelada (`bundle/arquivos/.../T-114/outbox/tabelas/cadeia_congelada.csv`, `sha256`
`af09e376...`, conferido pelo proprio programa) e li as passagens de `contexto_pendente` das
quatro tarefas que a propria entrega nomeia:

| passagem | `dt` (ms) | minutos | horas | `Math.round(h*10)/10` | em `[0,05; 0,15)`? |
|---|--:|--:|--:|--:|:-:|
| `T-095` | 159.801 | 2,663350 | 0,04438916666666667 | `0` | fora (11,2% abaixo de `0,05`) |
| `T-094` | 167.796 | 2,796600 | 0,04661 | `0` | fora (6,8% abaixo de `0,05`) |
| `T-096` | 423.466 | 7,057767 | **0,11762944444444444** | **`0,1`** | **DENTRO** |
| `T-097` | 443.970 | 7,399500 | **0,123325** | **`0,1`** | **DENTRO** |

**Duas das quatro estao dentro, e nao apenas dentro: cada uma delas, sozinha, arredonda para
`0,1 h` — que e exatamente o piso.** E as duas que estao fora estao logo abaixo da borda
(`0,0444` e `0,0466` contra `0,05`), o que tambem nega o *"tres delas bem longe"*: nenhuma das
quatro esta longe, e apenas duas estao fora.

**Por que isto e `maior` e nao `menor`.** A secao `5.3` e uma **retratacao**, e o papel secao 7
obriga a contra-auditar retratacao antes de aceita-la. A retratacao em si esta certa — as quatro
duracoes sao `2,663`, `2,797`, `7,058` e `7,399` min e nenhuma esta perto de `5` min, conferi.
Mas a frase que a reentrega deixa **no lugar** da coincidencia retirada e apresentada como o
lastro independente que sobrevive (*"sem depender de nada disto"*, *"por um caminho que nao passa
pela media"*), e esse lastro e falso. O escopo do que continua valendo e menor que o declarado:
o que sustenta a inversao de direcao e **so** o fato — medido e verdadeiro — de que as 26 celulas
de `s`, que sao medias, valem `0,083` e `0,095` e portanto estao abaixo de `0,1`. As duracoes
individuais **nao** ajudam esse argumento; metade delas corre contra ele.

Registro tambem o padrao, porque e o que importa para quem herdar: o defeito 4 foi retirado por
confundir media com duracao, e a frase que o substitui erra sobre **as mesmas quatro duracoes**,
agora no sentido oposto. A entrega ganhou o denominador honesto (`4 passagens`) e perdeu a
leitura do intervalo.

**O que NAO cai com este achado, e digo antes de qualquer outra coisa:** o veredito, as tabelas,
o ground truth, a classificacao `falhou`, e a **inversao de direcao** da `5.2` — que continua
verdadeira e que eu reconferi por caminho proprio (abaixo, *O que nao caiu* item 2).

**Menor conserto:** trocar as duas frases pela medicao. Em `5.2`, *"as quatro duracoes brutas sao
`0,0444`, `0,0466`, `0,1176` e `0,1233` h; **duas delas caem dentro de `[0,05; 0,15)` e
arredondariam sozinhas para `0,1`**, e as outras duas estao logo abaixo da borda — a concentracao
das 26 celulas em dois valores vem do aninhamento das janelas, nao da posicao das duracoes"*; em
`5.3`, retirar a clausula *"e todas fora do intervalo `[0,05; 0,15) h`"* e o *"caminho que nao
passa pela media"*, mantendo apenas o que e verdadeiro e suficiente: as 26 celulas sao medias e
as duas medias estao abaixo de `0,1`. Nenhum numero de tabela muda; nenhuma medicao nova e
exigida.

### Achado 2 — `menor`. A secao 12.1 declara que a entrega nao julga as proprias propostas e, na mesma pagina, atribui estado a duas delas

A secao `12` diz *"Nao julgo o que propus e nao confirmo proposta minha (papel, secao 9.5)"*. A
secao `12.1`, **nova nesta reentrega**, abre uma coluna chamada *"estado depois desta reentrega"*
e escreve, para a proposta 2, *"premissa corrigida, **proposta sobrevive**"*, e para a proposta 5,
*"premissa RETIRADA, e a proposta **perde o objeto** ... **Recomendo nao gastar rodada com
ela**"*. Atribuir sobrevivencia e recomendar descarte sao disposicoes, e a secao 12 do papel do
`revisor-critico` reserva a decisao ao revisor.

**Registro a atenuante, porque ela e real e medida, e sem ela o achado seria injusto:** o unico
registro duravel que o executor tinha — `outbox/propostas.md`, bloco `## Decisão de agente-1 em
2026-08-27` — grava as propostas 2 e 5 como **`encaminhada`**, com o comando `oportunidades.js
criar` ao lado, embora `RC-T-120` as tenha **recusado** com motivo escrito e nenhuma `OP`
correspondente exista. O executor leu `encaminhada` e escreveu sobre propostas que o registro
apresentava como vivas. A causa esta em `research/ferramentas/propor.js:348-365` e vai como
`OP-558`.

O defeito e do documento e nao altera numero nenhum; por isso `menor`.

**Menor conserto:** reescrever a coluna de `12.1` como *"o texto que esta proposta cita mudou —
leia a versao corrigida antes de executa-la"*, sem atribuir estado nem recomendar descarte, e
remeter a decisao ao parecer.

## Explicação rival

**A rival mais barata para o Achado 1:** *as duas duracoes de ~7 min estao dentro de
`[0,05; 0,15)` por acaso de fronteira, e o argumento da entrega sobrevive porque o que importa e a
media, nao as parcelas — logo a frase e imprecisa mas inocua.*

**Construida, medida, e parcialmente aceita — e e por isso que o achado e `maior` e nao
`bloqueante`.** Ela acerta que o argumento de fundo sobrevive: a inversao de direcao depende so
das medias, e as medias estao medidas e corretas. Ela erra ao chamar a frase de inocua, porque a
`5.3` nao a apresenta como ornamento: apresenta como o **unico** lastro que resta depois de uma
retratacao, e nomeia a propriedade que o tornaria independente (*"nao passa pela media"*). Um
lastro declarado independente que e falso nao e imprecisao — e escopo declarado a mais. A rival
reduz a severidade de bloqueante para maior; nao a zera.

**A rival mais barata para a concentracao em dois valores** (*os 26 valores caem em dois numeros
porque ha duas ocupacoes de janela sobre o mesmo conjunto aninhado de passagens, e nao porque as
duracoes estejam fora do intervalo do piso*) — **construida, medida, e ela e a correta**, e e o
que o menor conserto do Achado 1 propoe escrever. As 14 celulas de `0,083 h` tem todas
`v.length = 4` e as mesmas quatro passagens; as 12 de `0,095 h` tem todas `v.length = 3` e o
mesmo conjunto menos `T-094`. Dois conjuntos, dois valores. A posicao das duracoes no intervalo
nao entra.

**A rival para o resultado inteiro** (*o deslocamento foi pequeno demais para decidir algo, e o
teste mediu falta de poder*) ja foi construida e parcialmente excluida por `RC-T-120` achado 2 e
comentada por `RC-T-120-r2`. **Nao a duplico e nao a rejulgo.**

## O que não caiu

Ataquei a reentrega por reproducao, pela veracidade de cada um dos quatro consertos, pela
divergencia que ela declara contra a devolucao, pelo codigo novo, pela pergunta 9 e pela pergunta
10. Sobreviveu o seguinte, e e a maior parte:

1. **O veredito, integralmente.** `diff` vazio contra as 728 linhas de `outbox/tabelas/medicao.txt`;
   `celulas conferidas: 82 | iguais: 82 | divergentes: 0` em P1; `POS_A = 13`, `POS_Q = 13`,
   intersecao `11`, os tres dentro de `[13,15]`, `[13,15]` e `[11,13]`. **O criterio de morte
   dispara e `falhou por criterio de morte pre-registrado` e a classificacao certa.** O Achado 1
   nao toca nenhum dos tres numeros;
2. **A inversao de direcao da secao 5.2 — o achado cientifico da entrega — reconferida por
   reconstrucao independente.** Escrevi minha propria reimplementacao de `vazaoAsOf` guardando os
   IDs das passagens (o programa entregue guarda so `dt`) e varri as **1.029** celulas
   `(grade, instante, W)`: **26** tem `s = 0,1` a 1 casa, e a 3 casas assumem **exatamente dois
   valores** — `0,083 h` em **14** celulas e `0,095 h` em **12** —, **todas abaixo de `0,1`,
   nenhuma acima**. Os denominadores encolhem e as razoes sobem. A premissa que `RES-T-116` sec.
   7.1 e `RES-T-118` sec. 7.1 carregam esta mesmo invertida;
3. **O conserto do defeito 3 esta certo, e as quatro passagens sao as que a entrega nomeia.** A
   minha reconstrucao devolve, sem ler o documento: `0,083 h` -> `v.length = 4` **identico nas 14
   celulas**, passagens `T-094, T-095, T-096, T-097`, media bruta `0,08298840277777778 h` em todas;
   `0,095 h` -> `v.length = 3` **identico nas 12**, passagens `T-095, T-096, T-097`, media bruta
   `0,09511453703703703 h`. Gargalo `contexto_pendente` nas 26. **Os conjuntos sao encaixados: o de
   `0,095` e o de `0,083` menos `T-094`**, como a entrega diz;
4. **O controle positivo que a entrega declara — `26 de 26` — existe e passa.** Cruzei, celula a
   celula, o `(n, media_recente_horas)` da minha reconstrucao contra o que o `vazaoAsOf` entregue
   devolve em P2: `total = 26 | batem = 26 | divergem = 0`;
5. **O conserto do defeito 1 esta certo, e na divergencia que a entrega declara contra a devolucao
   e a entrega quem tem razao.** Medido em `G3`, em P2: `max = 50,537` na **mesma** celula
   `2026-08-25T03:00:00Z` com `n = 17` para `W = 1, 2, 3`; `min` de `W = 2d` em
   `2026-08-23T15:00:00Z` e `min` de `W = 3d` em `2026-08-24T15:00:00Z` — **instantes diferentes**,
   os dois com `n = 4` e a mesma media bruta —, e `min` de `W = 1d` em `2026-08-22T21:00:00Z` com
   `n = 3`, valendo `0,095`. `A(1d) = 531,9684210526316`; `A(2d) = A(3d) = 608,8795180722891`, com
   `A(2) === A(3)` **`true`**. A devolucao dizia *"a mesma celula `0,083`"*; sao duas celulas
   distintas com o mesmo valor. **A entrega mediu, discordou e registrou o caminho medido em vez
   do sugerido, e estava certa** — que e o que a secao 9.1 do papel dela manda fazer;
6. **O conserto do defeito 4 esta certo no que retira.** As quatro duracoes sao `2,663`, `2,797`,
   `7,058` e `7,399` min; **nenhuma esta perto de 5 min** e a coincidencia com o TTL da `claim
   lease` nao existe. A retratacao passa a contra-auditoria do papel secao 7 (artefato
   regeneravel: a cadeia congelada mais o modulo agora exportado). O Achado 1 e sobre a frase que
   ficou **no lugar** dela, nao sobre a retirada;
7. **O codigo novo faz o que a secao 2 diz.** Diferenciei o bloco herdado contra
   `medir-c1-q-selecao.js` de T-118 (`sha256` `4218c32d...`, conferido no bundle): as unicas
   divergencias de comportamento continuam sendo o cabecalho, a `EDICAO 1` e a `EDICAO 2` — as
   tres excecoes anunciadas, nem uma a mais. O acrescimo de `OP-482` (`module.exports`,
   `setResolucao`/`getResolucao`, `if (require.main === module)`) esta inteiro abaixo do marcador
   `FIM DO BLOCO HERDADO` (linha 416), e **e util e nao decorativo: foi por ele que eu consegui
   fazer `require` do modulo e medir os Achados acima sem neutralizar `main()` a mao**. A guarda
   funciona — o `require` nao imprime nada;
8. **A pergunta 10 do papel — a selecao de fontes — nao alcanca esta reentrega, e digo por que.**
   `RC-T-120` ja trouxe de volta a exclusao declarada como mais cara
   (`T-118/outbox/tabelas/medicao.txt`) e conferiu 175 series `s`, 175 identicas; **nao refaco**.
   O que confiro e o que e novo: os numeros acrescentados em `4.1`, `5.2` e `5.3` saem todos da
   **cadeia congelada que ja esta dentro do bundle**, e eu os regenerei de la. Nenhuma fonte
   ausente decide o Achado 1 — ele sai do mesmo arquivo que a entrega usou;
9. **A pergunta 9 nao dispara.** A entrega nao faz afirmacao de ausencia ou ineditismo sobre fonte
   externa; nao cita literatura externa, e toda afirmacao de ausencia e sobre o proprio bundle e
   conferivel dentro dele. As afirmacoes de ausencia da reentrega (*"nenhum numero de nenhuma
   tabela mudou"*, *"nenhuma linha do bloco herdado foi tocada"*) eu conferi por `diff`, e as duas
   sao verdadeiras;
10. **O gate de tautologia (papel, secao 3) nao se aplica, e digo por que em vez de omitir.** Nao
    ha formula fechada pretendendo descrever quantidade aritmetica: `A` e `Q` sao razoes sobre
    dado medido e o objeto variado e a resolucao do instrumento. A preocupacao adjacente — linha
    garantida de antemao — ja foi registrada como framing por `RC-T-120` e nao a reabro;
11. **Nao ha proposta pendente.** As 8 de `outbox/propostas.md` foram decididas em `2026-08-27`
    (`decidido_por: agente-1`, `decididas: 8`), e **eu nao redecido nenhuma**. Conferi que as
    seis confirmadas existem no acervo (`T-122`, `T-123`, `OP-502`, `OP-503`, `OP-504`, `Z-018`) e
    que **nenhuma oportunidade afirmando "dois eventos" foi criada** — a recusa de `RC-T-120`
    valeu de fato, ainda que o registro escrito diga o contrario (Achado 2, `OP-558`);
12. **A honestidade continua sendo a maior parte do documento.** Duas das cinco predicoes
    pre-registradas foram falseadas e sao as duas que decidiam; a entrega declara isso na primeira
    pagina, registra onde o montador errou medido pelo executor (`7.3`), registra que os tres
    numeros cairam na **borda inferior** das faixas e que uma grade a mais teria invertido o
    veredito, e **retira** uma anomalia propria em vez de deixa-la em pe. Nada disso e exigido
    pelo criterio de morte e tudo corre contra quem escreveu.

## Oportunidades

1. **Registrada nesta rodada:** `OP-558` — `propor.js confirmar` classifica **toda** proposta de
   tipo `oportunidade` como `encaminhada`, sem consultar `--aceitar`
   (`research/ferramentas/propor.js:348-365`), logo o `revisor-critico` nao tem como gravar a
   recusa que a secao 12 do proprio papel lhe obriga a tomar. Medido em `T-120`: `RC-T-120`
   recusou as propostas 2 e 5 com motivo escrito, nenhuma `OP` foi criada, e `propostas.md` grava
   as duas como `encaminhada` com o comando de criacao ao lado; a reentrega leu esse registro e
   escreveu a secao `12.1` (Achado 2). E o espelho de `OP-150`, que mediu o defeito inverso e cuja
   correcao trocou um absoluto pelo outro. `papel_alvo: revisor-critico`;
2. **Ja abertas e alcancadas por este parecer, que eu NAO julgo e NAO reabro:** `OP-502` (a
   inversao de direcao — o Achado 1 **nao** a derruba, mas o texto que ela cita muda com o menor
   conserto); `OP-503`, `OP-504`, `OP-505`; `OP-517`, `OP-520`, `OP-521`; `OP-150` e `OP-215`
   (as ancestrais de `OP-558`); `RC-T-106` e `RC-T-072`, **bloqueantes e abertos** contra as
   origens de `C1` e do piso `10`, que a propria entrega declara como condicao de validade de cada
   numero seu na secao `0.1` — a leitura esta certa e continua valendo;
3. **Nao proponho experimento novo como condicao deste parecer** (papel, secao 10). O conserto do
   Achado 1 e de prosa contra a cadeia congelada e nao exige medicao nova; o do Achado 2 e de
   redacao.

---

**Nao promovo claim, nao integro esta entrega, e nao transiciono `em_conformidade`** — o rito e do
`revisor-integrador`, e um ator que abriu o merito nao o atesta.
