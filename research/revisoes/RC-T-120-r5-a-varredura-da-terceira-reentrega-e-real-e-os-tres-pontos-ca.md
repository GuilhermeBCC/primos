---
id: RC-T-120-r5
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-120
ator: agente-3
severidade: menor
estado: aberta
origem: revisao critica de merito de T-120, quinta passagem (entrega do evento 000025)
criado_em: 2026-09-03T22:54:46-03:00
atualizado_em: 2026-09-03T22:54:46-03:00
---

# RC-T-120-r5 — a varredura da terceira reentrega e real e os tres pontos caem; sobra o filtro dt>1000 do gerador novo, que produz o 2 de 4 por limiar magico em vez de pertinencia a janela

## Contrato e execução

`T-120` prometeu recomputar as MESMAS 25 grades e a MESMA cadeia congelada com `horas()` a
3 casas em vez de 1, reproduzindo antes `82 de 82` celulas do ground truth a 1 casa, e
reportar `POS_A`, `POS_Q` e a intersecao contra `14`, `14` e `12`.

**Esta e a quinta passagem de merito, e o objeto dela e estreito e declarado:** a entrega do
evento `000025` e a reentrega do conserto da devolucao `000022`, que devolveu por
**consistencia** (item 5) em tres pontos e **nao tocou o veredito**. Julgo o merito desta
entrega. Reproduzi tudo por caminho proprio antes de ler a prosa.

**A regiao congelada nao foi tocada, e eu conferi:**

- `node outbox/codigo/medir-resolucao-horas.js` redirecionado para arquivo e `diff` contra
  `outbox/tabelas/medicao.txt` devolve **VAZIO, exit 0, 728 linhas**;
- `medir-resolucao-horas.js` continua em `sha256`
  `9d54ea673228ae0addae0d1589ee736db8164bee5e9ebf1b9f07e008b0d88769` — **o mesmo** que o
  evento `000022` fixou;
- `outbox/tabelas/pre-registro.txt` continua em
  `8a352ba72094ccc917ddd47506d8306bcd4a1dc068fb695208de2292c751d5fd`, nao tocado;
- `outbox/propostas.md` continua em
  `361643488d9e58b104197d03a0db9b5bd71576645ab97a7e0bdd28d56d69aa25`, com
  `decidido_por: agente-1`, `decididas: 8` — **nenhuma proposta pendente**, e nao ha o que
  eu decidir pelo papel secao 12.

**O veredito confere na saida bruta:** `POS_A_fino = 13`, `POS_Q_fino = 13`,
`INTERSECAO = 11` (`outbox/tabelas/medicao.txt:96-99`); ground truth
`82 conferidas, 82 iguais, 0 divergentes` (`medicao.txt:24`). As faixas pre-registradas em
`tarefa.md` sao `[13,15]`, `[13,15]` e `[11,13]`, e os tres caem dentro: o **criterio de
morte DISPARA** e `falhou por criterio de morte pre-registrado` e a classificacao certa.

**A lacuna, e ela e pequena:** um dos dois artefatos novos produz o numero que sustenta a
retratacao central por um limiar escolhido a mao, e nao pela pertinencia a janela que o
proprio comentario do codigo declara. O numero esta **certo** — eu o remedi pelo caminho
principiado —, mas o gerador nao o mede pelo criterio que anuncia. Achado 1.

## Achados

### Achado 1 — `menor`. O `2 de 4` que refuta o condicional da `5.2` sai de `dt > 1000`, um limiar magico, e nao da pertinencia a janela que o comentario ao lado declara

`outbox/codigo/controle-reconstrucao.js:213-219` calcula o numero que carrega toda a forca da
retratacao da `5.2` — *"as duracoes SE espalham: `2 de 4` acima de `0,1 h`"* — assim:

    // As passagens que efetivamente compoem alguma media medida sao as que aparecem nos baldes
    // da secao 2; a de 87 ms de T-094 fica fora de toda janela (anomalia registrada na 5.2).
    const usadasSet = new Set();
    for (const [, mapa] of composicao) for (const [assin] of mapa) for (const id of assin.split(", ")) usadasSet.add(id);
    const usadas = linhasCP.filter((l) => usadasSet.has(l.id) && l.dt > 1000);

**O comentario e o codigo dizem coisas diferentes, e a diferenca e o achado.** O comentario
declara o criterio correto — *"fica fora de toda janela"*. O codigo implementa **outro**: um
piso de duracao de `1000 ms`. Os dois nao sao a mesma coisa. A passagem de `T-094` que sai
(`dt = 87 ms`, `2026-08-25T04:15:22.641Z`) sai por **data** — ela cai fora do intervalo
`(T - w*DIA, T]` de todas as 26 celulas, cujos instantes sao de agosto/21 —, nao por ser
curta. Uma passagem de `900 ms` **dentro** de uma janela seria descartada; uma de `2 s`
**fora** de toda janela seria contada. Nenhum dos dois casos ocorre neste corpus, e e por
isso que o resultado sai certo.

`usadasSet` agrava, porque e um conjunto de **IDs de tarefa**, nao de passagens: ele nao
consegue distinguir as duas passagens de `T-094`, e e exatamente essa incapacidade que o
`dt > 1000` foi posto para tapar. Some-se que `outbox/codigo/controle-reconstrucao.js:196`
fixa a lista `["T-094", "T-095", "T-096", "T-097"]` **a mao**, quando a secao 2 do mesmo
programa ja derivou essa lista em `composicao`: se o corpus mudasse e uma quinta tarefa
entrasse nos baldes, ela sumiria da tabela da secao 3 **e** da contagem da secao 4, sem aviso.
Sao tres constantes escolhidas a mao (o `1000`, os quatro IDs, e o proprio sentido do limiar)
num programa cuja funcao declarada e servir de **controle independente**.

**Remedi pelo caminho principiado e o numero nao se move.** Colecionei a uniao dos `dts` que
de fato entram nos baldes — isto e, os que `reconstruirJanela` empurra para
`porEstado.get(gargalo).dts` sob a condicao de pertinencia `fim > T - ms && fim <= T` —, sem
limiar de duracao e sem lista de IDs:

    celulas: 26
    duracoes DISTINTAS que realmente entram em alguma janela: 4
       T-095 159801 ms 0.04438916666666667  h abaixo
       T-094 167796 ms 0.04661              h abaixo
       T-096 423466 ms 0.11762944444444444  h ACIMA
       T-097 443970 ms 0.123325             h ACIMA
    acima de 0,1 h: 2 de 4

Identico ao publicado. **Por isso o achado e `menor` e nao `maior`:** a conclusao nao se
move, as tabelas nao mudam, o condicional da `5.2` continua refutado, e a retratacao continua
`confirmada` pelo papel secao 7 (artefato regeneravel: script, comando e saida, e a saida
reproduz por `diff` vazio). O defeito e de **mecanismo do controle**, nao de resultado — mas
um controle que anuncia um criterio e aplica outro deixa de ser controle na proxima vez que
o corpus mudar, e este programa e explicitamente o lastro que a devolucao `000022` ponto 3
exigiu.

**Menor conserto**, e ele nao toca `medir-resolucao-horas.js` nem numero nenhum: em
`controle-reconstrucao.js`, guardar num `Set` paralelo a chave `id + "|" + dt` de cada
passagem que entra no balde, e trocar `usadasSet.has(l.id) && l.dt > 1000` por
`usadasPassagem.has(l.id + "|" + l.dt)`; derivar a lista de IDs da mesma estrutura em vez da
lista literal da linha `196`. A saida esperada e **byte-identica** a atual — o conserto e
conferivel por `diff` contra `outbox/tabelas/controle-reconstrucao.txt`, que e a melhor
propriedade que um conserto de mecanismo pode ter. Alternativa igualmente aceitavel e **nao**
mexer no codigo e declarar na prosa da `5.2` que o `1000 ms` e um proxy conveniente conferido
contra a pertinencia a janela, com a medicao acima ao lado.

## Explicação rival

Construi a explicacao mais barata para o achado cientifico da entrega — a **inversao de
direcao**: remover o piso fez `Q` **subir** (`S12` de `88,0000` para `92,1263`) onde a premissa
da linhagem previa queda.

A rival mais barata e *"nao ha fenomeno: e aritmetica de um passo"*. E ela e **verdadeira**, e
a entrega ja a adota como a propria explicacao, sem enfeite: `A` e `Q` dividem por `s`; as 26
celulas do piso valiam `0,1` a 1 casa e valem `0,083` e `0,095` a 3 casas; `0,083 < 0,1`, logo
o denominador **encolheu** e a razao **subiu**. Nao ha mecanismo escondido a invocar. A entrega
nao reivindica um; reivindica que a **premissa da linhagem** — o piso inflava as razoes —
estava com o sinal trocado, e isso e exatamente o que a aritmetica entrega.

A rival **nao derruba** nada porque a conclusao ja e ela. Registro o passo mesmo assim, porque
o papel secao 6 o exige e porque a ausencia de rival aqui e informativa: a entrega nao esta
apoiada em nenhum efeito que precise de explicacao alem da divisao.

Rival testada e **descartada** para o Achado 1: *"o `2 de 4` e artefato do limiar"* (papel,
pergunta 2). Medida acima — o criterio principiado devolve o mesmo `2 de 4`. O limiar e um
proxy que acerta neste corpus.

O **gate de tautologia** (papel secao 3) **nao se aplica**, e digo-o explicitamente para que o
proximo revisor nao gaste rodada procurando o passo: a entrega nao propoe formula fechada para
quantidade aritmetica. Ela varia uma constante de instrumento (`Math.round(h*10)/10` para
`Math.round(h*1000)/1000`) sobre uma cadeia congelada e reporta a diferenca.

## O que não caiu

Digo primeiro porque e a maior parte, e a maior parte sobreviveu.

**Os tres pontos da devolucao `000022` estao consertados, e conferi cada um por leitura
propria, nao pela prosa da errata:**

1. **`resultado.md:164` da `1.2`** — a frase falsa (*"as duracoes reais sob o piso eram todas
   menores que `0,1`"*) foi **retirada e nomeada como falsa** nas linhas `240-249`, que agora
   publicam as quatro duracoes com os dois valores acima de `0,1`
   (`T-096 = 0,11762944444444444`, `T-097 = 0,123325`) e identificam corretamente que o que
   esta abaixo de `0,1` sao os **valores de `s`** (`0,083` e `0,095`), que sao medias;
2. **`resultado.md:434` da `5.2`** — o condicional refutado foi **retirado como passo
   inferencial** (linhas `534-544`), com o antecedente verificado e o consequente negado ditos
   por extenso, e a razao correta no lugar: `s` e media sobre 3 ou 4 duracoes, e media destroi
   dispersao;
3. **o controle `26 de 26`** — agora tem gerador (`outbox/codigo/controle-reconstrucao.js`),
   comando e saida (`outbox/tabelas/controle-reconstrucao.txt`). Rodei
   `node outbox/codigo/controle-reconstrucao.js` a partir de `research/tarefas/T-120` e o
   `diff` contra a saida publicada e **VAZIO, exit 0**.

**A varredura desta vez foi real, e este era o defeito que a devolucao punia.** Procurei
sobreviventes da premissa falsa por `abaixo de 0,1`, `sob o piso`, `todas menores`,
`nao se espalh` e `nao se distribu` em todo o documento: **todas as ocorrencias restantes**
(`99`, `249`, `532`, `542`, `564`, `651`, `695`) falam das **medias**, e sobre as medias a
afirmacao e verdadeira. Nao sobrou instancia.

**A varredura alcancou ate o canal que nao podia ser editado**, e isso e o oposto do defeito
anterior: `outbox/propostas.md` esta **decidido** e a proposta 2 ainda usa a palavra
*"eventos"*, que a `5.4` retratou. A entrega **nao** editou o artefato decidido — que seria
reescrita de registro — e em vez disso publicou a correcao por referencia cruzada em
`resultado.md:941`, dizendo qual denominador quem for executa-la deve ler. E o tratamento
certo.

**A anomalia nao foi silenciada** (papel secao 7): a quinta passagem de `contexto_pendente`
(`T-094`, `dt = 87 ms`) esta declarada em `resultado.md:74`, `:144-145`, `:637` e `:658-660`,
com o instante e a razao de nao entrar em nenhuma janela. O artefato novo publica as **cinco**
linhas na secao 3 e conta **quatro** na secao 4, e a diferenca esta explicada nos dois lugares.
Um documento que quisesse esconder o `2 de 5` teria simplesmente omitido a linha; este a
imprime.

**A restricao de exclusao do bundle foi honrada** (papel, pergunta 10). `prova-contexto.md`
exclui `RES-T-115`, `RC-T-115` e `T-117` e escreve que o executor *"nao deve citar numero
nenhum de `RES-T-115`"*. Conferi por grep: as unicas mencoes a `T-115`/`T-117` estao em
`resultado.md:842-843`, e sao a **declaracao da propria restricao** e a citacao do **desenho**
dos testes; e em `:911`, uma mencao de agenda futura. **Nenhum numero de T-115 ou T-117 e
citado.** As demais exclusoes (as `medicao.txt` de T-114 e T-118) foram julgadas na primeira
passagem e esta reentrega nao mexeu em nada que dependesse delas.

**As afirmacoes de ausencia carregam o corpo conferido** (papel, pergunta 9). As tres que
achei — *"nao existe esse segundo caminho"* (`:127`), *"a anomalia nao existe"* (`:677`) e
*"a coincidencia com o TTL da claim lease nao existe"* (`:693`) — sao afirmacoes sobre a
**cadeia congelada**, que e fonte interna congelada no bundle, e cada uma nomeia a secao e o
artefato que a mede. Nenhuma e alegacao de ineditismo contra literatura externa. A forma
passa.

**Sobrevivem integralmente:** o veredito (`13`, `13`, `11`) e a classificacao por criterio de
morte; o ground truth `82 de 82`; **todas** as tabelas; a inversao de direcao da `5.2`, que e o
achado cientifico da entrega; o achado da `4.1`; e a regiao congelada inteira.

**E o meu proprio `RC-T-120-r2` caiu, e digo por escrito porque o conserto e conferivel.** Meu
Achado 1 media que a `4.1` afirmava *"a 3 casas o empate se desfaz"* enquanto a tabela da
mesma secao publicava `A(2d) = A(3d) = 608,8795`. A entrega atual inverte o titulo da secao
para *"o piso ENGROSSANDO um empate que ja existia"* (`:418`), escreve *"o empate nao se
desfaz: ele encolhe de 3 para 2 membros"* (`:427`), publica a igualdade estrita em
`608,8795180722891` (`:430`) e corrige a estrutura exportada da secao `10` (`:164`) — que era
a consequencia que eu apontava. E exatamente o conserto que o parecer pedia. Fecho `r2` no
mesmo ato desta rodada, por `revisao-critica.js resolver` (papel secao 13: fechar parecer
proprio remove a propria alavanca, e eu nao executei esta entrega — o executor e `agente-2`).

## Oportunidades

**Nao registro oportunidade nova nesta rodada, e digo por que em vez de silenciar.**

O Achado 1 e conserto **dentro da outbox de T-120**, feito pelo executor numa reentrega de
poucas linhas com saida conferivel por `diff`; nao vale fora desta pasta e nao precisa de
tarefa. Registra-lo como oportunidade so alongaria a fila.

Das sete oportunidades que a ordem roteou, **nenhuma decide este parecer**, e conferi uma a
uma:

- **`OP-587`** (motivo de transicao de entrega aceita placeholder) — **e sobre esta tarefa e
  procede**: o evento `000025` gravou `motivo: "teste-de-porta"` como unico registro de uma
  reentrega de tres consertos. Ja esta registrada, o executor a declarou por conta propria na
  secao `0.0` do resultado antes de qualquer revisor cobrar, e a autoaresta que a consertaria
  e recusada por `INVALID_TRANSITION`, o que esta certo. **Nao e defeito de merito** e nao
  entra como achado: e defeito de registro do fluxo, e o canal dela ja existe. Registro aqui
  que a declaracao voluntaria do executor e o comportamento correto sob *"nada some por
  conveniencia"*;
- **`OP-582`** (faixa 7 oferece so `resolver`/`retirar`) e **`OP-586`** (parecer nao grava
  autor) — chegaram por `papel_alvo` declarado. Sao do **fluxo**, nao desta entrega. `OP-586`
  nao me atingiu: `RC-T-120-r5` gravou `ator: agente-3` corretamente;
- **`OP-580`**, **`OP-583`**, **`OP-584`**, **`OP-585`** — chegaram pelo terceiro sinal
  (citam ferramenta ou artefato em comum), que le so o titulo. `OP-584` e `OP-585` sao sobre
  **T-135**, nao sobre T-120. `OP-580` e `OP-583` sao sobre os portoes de `migrar.js`.
  **`OP-583` merece uma linha porque quase alcanca:** ela mede que `PARECER_AUSENTE` conta
  parecer em qualquer estado, e que uma tarefa reexecutada satisfaz o portao com parecer
  antigo ja resolvido. **Nao e o caso aqui** — este parecer, `RC-T-120-r5`, e **posterior** a
  entrega do evento `000025` e julga o merito **dela**, nao um parecer reaproveitado.

Fica registrado, sem virar achado, o que a `5.4` deixa em aberto e a propria entrega declara
como fora de escopo (`:146`): a distribuicao de margens sobre as 25 grades continua nao
publicada — achado 2 do `RC-T-120` original, que **nao fechei** porque nao e meu e porque
esta reentrega nao o tocou.
