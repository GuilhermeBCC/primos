---
id: RC-T-120
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-120
ator: agente-1
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# RC-T-120 — o veredito de T-120 reproduz byte a byte e a exclusao mais cara do bundle nao muda nada, mas o piso nao sao DOIS eventos (sao medias de n=3 e n=4) e a distribuicao de margens, que e o controle de poder, nunca foi publicada

## Contrato e execução

`T-120` prometeu recomputar as MESMAS 25 grades e a MESMA cadeia congelada com `horas()` a 3
casas em vez de 1, reproduzindo antes 82 de 82 celulas do ground truth na resolucao de 1 casa,
e reportar `POS_A`, `POS_Q` e a intersecao contra `14`, `14` e `12`. O criterio de morte,
pre-registrado em `tarefa.md`, dispara por conjuncao se os tres cairem em `[13,15]`, `[13,15]`
e `[11,13]`.

`RES-T-120` mede `POS_A = 13`, `POS_Q = 13`, intersecao `11`, declara que o criterio dispara e
classifica a execucao como `falhou` por criterio de morte pre-registrado. **Reproduzi a
execucao inteira e a saida e identica byte a byte** (`node outbox/codigo/medir-resolucao-horas.js`
contra `outbox/tabelas/medicao.txt`: 728 linhas, `diff` vazio). O contrato foi cumprido: o
objeto pedido foi medido, na ordem pedida, com o ground truth vindo primeiro.

**A lacuna nao esta no veredito — esta em duas afirmacoes de mecanismo que a entrega poe em
posicao de destaque e que a medicao nao sustenta.** A secao 5.2 e promovida ao topo do
documento como *"o achado que mais importa nao e o veredito"*; a metade dela que inverte a
direcao do vies e verdadeira e eu a confirmei por caminho proprio, mas a metade que conta
EVENTOS e falsa, e dela dependem a secao 5.4 inteira, a secao 5.3, e duas das oito propostas.
A segunda lacuna e um controle ausente: a entrega conclui estabilidade a partir de *"48 de 50
argmax nao se moveram"* sem nunca publicar quantos argmax o deslocamento conseguia alcancar.

## Achados

### Achado 1 — `maior`. As 26 celulas do piso nao sao DOIS eventos: sao medias sobre `n = 3` e `n = 4` duracoes, e a correspondencia e exata

A secao 5.2 conclui que os dois valores finos *"e o que se espera de **dois eventos reais
recontados por janelas deslizantes que compartilham instantes**"*, e usa isso como o teste que
distingue bug de fenomeno (*"Nao e bug: e o corpus"*). A secao 5.4 eleva a afirmacao a titulo
(*"tem 26 celulas e DOIS eventos"*), e a proposta 2 de `PROP-T-120` e construida inteira sobre
ela.

**A serie `s` e `media_recente_horas` — uma MEDIA sobre as `n` duracoes da janela, nunca uma
duracao.** Cruzando as 26 celulas do piso com a coluna `n por instante` que `RES-T-118`
publica para as mesmas grades:

| `n` (duracoes que entram na media) | valor a 3 casas | celulas |
|--:|--:|--:|
| 4 | `0,083 h` | **14** |
| 3 | `0,095 h` | **12** |

**A correspondencia e 1 para 1 e sem excecao: nenhuma das 26 celulas tem `n = 1`.** Os dois
valores nao sao dois eventos — sao **duas ocupacoes de janela**, e `0,083 x 4 = 0,332 h`
contra `0,095 x 3 = 0,285 h` (diferenca `0,047 h`, compativel com aninhamento: a janela de 4
e a de 3 mais uma duracao de ~2,8 min). O numero de duracoes distintas por tras do piso nao
foi medido e e no minimo 4, nao 2.

Isto **nao** derruba a inversao de direcao da secao 5.2 — as 26 celulas continuam todas abaixo
de `0,1` e as razoes continuam subindo —, mas derruba o argumento oferecido para ela, e
alcanca por arrasto a secao 5.3 e a proposta 5: `4,98 min` e `5,70 min` **nao sao duracoes** e
por isso nao sao comparaveis ao TTL de 5 minutos da `claim lease`. Comparar uma media de 4
duracoes a um relogio de protocolo e erro de categoria, e era a unica coisa que sustentava
aquela coincidencia.

**Menor conserto:** trocar *"dois eventos"* por *"duas ocupacoes de janela (`n = 4` e `n = 3`)"*
nas secoes 5.2 e 5.4; retirar a secao 5.3 ou reescreve-la sobre as duracoes individuais, que o
bundle nao contem. A concentracao em dois valores fica **melhor** explicada depois do conserto,
nao pior.

### Achado 2 — `maior`. A distribuicao de margens e o controle que decide se o resultado nulo tem poder, e ela nunca foi publicada

A secao 4.3 conclui *"Duas trocas em 50 argmax (25 grades x 2 estatisticas). 48 nao se
moveram"*, e a secao 5.1 defende que o teste teve poder porque o deslocamento mexeu em 904 de
904 celulas. **Nenhuma das duas mede a quantidade que importa: quantos argmax estavam a
distancia de troca.** Um argmax com margem de 98% nao pode se mover sob um deslocamento cuja
mediana e `0,21%` e cujo p95 e `2,98%`; conta-lo entre os "48 que nao se moveram" e contar um
controle que nunca esteve em jogo.

Medi a margem relativa entre o 1o e o 2o colocado, por grade e por estatistica, em P1:

| pares (grade, estatistica) com margem abaixo de | quantos de 50 | quais |
|---|--:|---|
| `0,21%` (mediana do deslocamento) | **1** | `G3` sob `A` (`0,000%`, empate exato) |
| `2,98%` (p95 do deslocamento) | **3** | + `S2` sob `A` (`1,320%`), `S5` sob `Q` (`1,341%`) |
| `20,5%` (deslocamento maximo) | 12 | — |

**Dos 3 pares ao alcance do p95, 2 trocaram** (`G3` e `S5`); o unico que nao trocou, `S2` sob
`A` com margem `1,320%`, tem margem MENOR que a de `S5` sob `Q`, que trocou com `1,341%`. Os
outros 47 pares tem margem entre `3,2%` e `99,6%` e estavam fora de alcance por construcao.

Lido com o denominador certo, o resultado se inverte de tom: **o deslocamento moveu 2 dos 3
argmax que conseguia mover.** Isso nao contradiz o veredito — o criterio de morte foi medido
sobre numeros pre-registrados e disparou —, mas contradiz a leitura de robustez que a frase
*"48 nao se moveram"* transmite, e torna concreta a fragilidade que a propria secao 3.1 admite
qualitativamente ao registrar que os tres numeros cairam na borda inferior das faixas.

Registro o limite da minha propria medicao, para nao repetir o defeito que aponto: margem
pequena e condicao NECESSARIA para a troca, nao suficiente para mudar `POS_A` ou `POS_Q` — a
troca so move a grade de conjunto se o novo argmax mudar de status sob `C1`. `S2` tem
`admissiveis {1, 2, 3, 5, 7, 10}` e argmax `2`, entao mesmo trocando dificilmente sairia. A
tabela mede **exposicao**, nao consequencia; e e exatamente por isso que ela pertence a
entrega, onde o instrumento pode computar as duas coisas.

**Menor conserto:** publicar a tabela de margens por grade e por estatistica, e reescrever a
secao 4.3 com o denominador alcancavel ao lado do total (*"2 trocas em 50 argmax, e 2 dos 3
argmax cuja margem estava abaixo do p95 do deslocamento"*). O dado ja e computado pelo
instrumento; falta imprimi-lo.

### Achado 3 — `menor`. A secao 1.4 declara que a conjuncao tornava o sucesso do executor facil, e as tres condicoes nao sao independentes

A secao 1.4 registra contra si mesma que, sendo o criterio uma conjuncao, bastava UM dos tres
sair da faixa para o executor "ter sucesso", e conclui que isso tornava o proprio sucesso
facil. Mas `POS_A`, `POS_Q` e a intersecao sao movidos pelas **mesmas duas trocas** (`G3` sob
`A` e `S5` sob `Q`), e a intersecao e funcao dos outros dois — nao ha um terceiro sorteio
independente. A conjuncao era **mais dificil** de escapar do que a secao afirma.

O defeito e real e nao altera nenhum numero; registro-o porque corre no sentido de o executor
ter sido mais conservador consigo do que precisava, e a proxima tarefa que herdar esta leitura
calibraria mal a dificuldade do proprio criterio.

**Menor conserto:** uma frase na secao 1.4 dizendo que os tres graus de liberdade sao dois.

## Explicação rival

**A rival mais barata para o resultado inteiro:** *os vereditos aguentaram nao porque a
resolucao seja inocua, mas porque o deslocamento (mediana `0,21%`) era pequeno demais para
alcancar qualquer margem — o teste nao mediu robustez, mediu a propria falta de poder.*

**Ela foi construida, medida, e NAO foi excluida — mas tambem nao se sustenta inteira.** O
Achado 2 mostra que a rival acerta na parte que a entrega nao mediu: 47 dos 50 pares estavam
fora de alcance. Mas a rival erra ao concluir ausencia de poder, porque o deslocamento
alcancou 3 pares e moveu 2. O que sobra da rival e uma correcao de ESCOPO, nao uma explicacao
substituta: a conclusao correta e *"nas 3 grades onde a resolucao podia decidir, ela decidiu em
2"*, e nao *"a resolucao nao decide vereditos"*.

**A rival mais barata para a secao 5.2:** *os 26 valores se concentram em dois numeros nao
porque haja dois eventos, mas porque ha duas ocupacoes de janela sobre um mesmo conjunto de
duracoes.* Esta e mais barata que a da entrega, explica o mesmo dado, e **e a correta** — e o
Achado 1.

## O que não caiu

Tentei derrubar a entrega por reproducao, por proveniencia, pelas exclusoes do bundle e pelo
gate de tautologia. Sobreviveu o seguinte, e e a maior parte:

1. **O veredito, integralmente.** Reexecutei o instrumento e a saida e **identica byte a byte**
   as 728 linhas de `outbox/tabelas/medicao.txt`. `POS_A = 13`, `POS_Q = 13`, intersecao `11`,
   as tres dentro das faixas pre-registradas. O criterio de morte dispara e `falhou` e a
   classificacao certa;
2. **A afirmacao de copia verbatim, que e verificavel e esta correta.** Diferenciei as linhas 1
   ate o fim de `verificarGroundTruth` contra `medir-c1-q-selecao.js` de T-118 (`sha256`
   `4218c32d...`, conferido): as UNICAS divergencias de comportamento sao a `EDICAO 1` e a
   `EDICAO 2` declaradas, mais o cabecalho. Exatamente as tres excecoes anunciadas, nem uma a
   mais;
3. **A pergunta 10 do papel — a selecao de fontes — respondida por medicao e nao por
   argumento.** O montador (que e o proprio executor) declarou
   `research/tarefas/T-118/outbox/tabelas/medicao.txt` como *"a exclusao mais cara deste
   bundle"* e escreveu que, se a conferencia sem ela fosse julgada insuficiente, *"a montagem
   esta errada"*. **Trouxe a fonte excluida de volta e conferi valor a valor:** 25 grades x 7
   `W` = **175 series `s` comparadas, 175 identicas, 0 divergentes**. A exclusao nao muda
   nenhuma conclusao, e agora isso esta medido em vez de argumentado. As demais exclusoes ou
   sao ancestrais do instrumento congelado (proveniencia declarada em cadeia dentro do proprio
   codigo) ou nao alimentam numero nenhum desta tarefa;
4. **A inversao de direcao da secao 5.2, que e o achado cientifico da entrega.** Recontei do
   zero a partir da tabela bruta: **26 celulas** com `s = 0,1` a 1 casa, **dois valores** a 3
   casas (`0,083 h` em 14, `0,095 h` em 12), **todas as 26 abaixo de `0,1`, nenhuma acima**.
   Os denominadores encolhem e as razoes sobem. A premissa que `RES-T-116` secao 7.1 e
   `RES-T-118` secao 7.1 carregam — de que o piso INFLAVA as razoes — esta mesmo invertida, e
   a entrega esta certa em dizer isso. O Achado 1 corrige o mecanismo, nao a direcao;
5. **O arredondamento residual em `calcularA` nao vaza para o veredito.** `Around` e computado
   com `Math.round(A * 10) / 10` — constante `10` literal, nao parametrizada. Conferi onde e
   usado: **so** na comparacao contra o ground truth (linhas 385 e 468); a ordenacao que produz
   `POS_A` chama `ordenarPor(porW, "A")`, que le a forma cheia. Era o vazamento mais plausivel
   que restava e ele nao existe;
6. **A invariancia de `C1` entre as resolucoes**, que e o que torna P2 legivel: `admissiveis
   nao` nas **25** grades. O filtro e identico nas duas resolucoes, logo tudo que muda, muda
   pelo argmax — como a secao 2.4 afirma;
7. **`horas` e chamada em oito pontos de `vazaoAsOf`**, exatamente como a secao 2.1 diz. Contei;
8. **A pergunta 9 nao dispara.** A entrega nao faz nenhuma afirmacao de ausencia sobre fonte
   externa — nao cita literatura externa, e todas as suas afirmacoes de ausencia sao sobre o
   proprio bundle e verificaveis dentro dele;
9. **O gate de tautologia (papel, secao 3) nao se aplica, e digo por que em vez de omitir.**
   Nao ha formula fechada pretendendo descrever quantidade aritmetica: `A` e `Q` sao razoes
   sobre dado medido, e o objeto variado e a resolucao do instrumento. Confiro a preocupacao
   adjacente — resultado garantido de antemao: a linha *"0 de 904 celulas identicas"* (secao
   5.1) e de fato quase tautologica, porque `Math.round(x*10)/10` e `Math.round(x*1000)/1000`
   so coincidem em multiplos exatos de `0,1`, praticamente inatingiveis a partir de
   milissegundos divididos por `3.600.000`. **Mas a entrega nao apoia nada nessa linha** — as
   conclusoes vem das magnitudes (mediana `0,21%`, p95 `2,98%`, maximo `20,5%`), que sao
   informativas. Registro como framing, nao como achado;
10. **A honestidade do pre-registro.** Duas das cinco predicoes foram falseadas, e sao as duas
    que decidiam (`P-A` previa `<= 8`, mediu `13`; `P-I` previa `<= 8`, mediu `11`). A entrega
    declara isso na primeira pagina, nomeia a hipotese propria como errada NA DIRECAO (secao
    1.2), e registra onde o montador errou medido pelo executor (secao 7.3). Nada disso e
    exigido pelo criterio de morte e tudo isso e verificavel.

**Sobre o limite que a propria montagem apontou contra si:** a secao 8 diz que, se o
`revisor-critico` julgar insuficiente a conferencia de P1 por 82 celulas mais conjuntos por
nome, *"a falha e da montagem — que fui eu"*. **Nao julgo insuficiente, e nao por deferencia:**
julgo suficiente porque fui buscar a tabela excluida e ela confirma P1 nas 175 series. O
limite era real e o resultado dele foi favoravel.

## Oportunidades

As 8 propostas de `PROP-T-120` foram decididas por mim antes de abrir o parecer, como o papel
secao 12 manda (`decidido_por: agente-1`, `decididas: 8`):

**Confirmadas (6):**
- proposta 3 -> **T-122** (varredura da resolucao em 1, 2, 3, 4 e 6 casas). Nasce do resultado:
  dois pontos nao sao curva, e o veredito caiu na borda inferior das tres faixas;
- proposta 4 -> **T-123** (quantos vereditos dependem do desempate por `W` menor). Nasce da
  secao 4.1, e quantifica no corpus das 25 grades o achado central de `RC-T-106`, que segue
  bloqueante e aberto. O meu Achado 2 reforca esta: `G3` e o unico empate exato em `A` nas 25
  grades, e a tabela de margens que proponho ali e insumo direto desta tarefa;
- proposta 1 -> **OP-502** (o piso DEFLACIONAVA as razoes). Confirmei a medicao por caminho
  proprio antes de encaminhar;
- proposta 6 -> **OP-503** (2 episodios em `RES-T-118` contra 3 em `RES-T-120`, duas convencoes
  nao declaradas sobre o mesmo conjunto de 12 janelas);
- proposta 8 -> **OP-504** (a proposta 3 de `PROP-T-118` afirma que resolucao fina torna
  `p25 = 0` mais provavel e a aritmetica aponta o contrario; a medicao nao decidiu);
- proposta 7 -> **Z-018** (`propor.js` linha 195, `title: p.titulo.slice(0, 120)`, corta sem
  respeitar limite de palavra). Conferi a linha no arquivo vivo: esta la, literal. A ferramenta
  roteou para a zeladoria por ser defeito de ferramenta e nao ciencia, e o roteamento esta
  certo.

**Recusadas (2), com motivo escrito, como o papel secao 12 exige:**
- **proposta 2** (*"o piso sao DOIS eventos recontados por janelas deslizantes"*) — **recusada
  porque a premissa esta refutada pelo Achado 1**: as 26 celulas sao medias sobre `n = 3` e
  `n = 4` duracoes, nunca duracoes unicas, e a correspondencia `n = 4 -> 0,083 h` (14 celulas)
  e `n = 3 -> 0,095 h` (12 celulas) e exata e sem excecao. Registrar na fila uma oportunidade
  que afirma "dois eventos" propagaria o erro em vez de conter. O achado LEGITIMO vizinho — que
  celulas sobrepostas nao sao observacoes independentes — ja esta na fila por `RC-T-107` achado
  1 e agora tambem por OP-503;
- **proposta 5** (*"as duas duracoes valem 4,98 min e 5,70 min e a claim lease nasce com 5
  minutos"*) — **recusada pela mesma medicao**: `4,98 min` e `5,70 min` sao MEDIAS de 4 e de 3
  duracoes, nao duracoes. A coincidencia com o TTL da lease compara uma media a um relogio de
  protocolo, e e erro de categoria. A pergunta so voltaria a ser legitima sobre as duracoes
  individuais, que nao estao no bundle e que nenhuma tabela desta linhagem publica.

**Oportunidade nova revelada por esta critica, e ela e o Achado 2:** a linhagem inteira
(`T-114`, `T-116`, `T-118`, `T-120`) conclui estabilidade contando argmax que nao se moveram,
sem nunca publicar a margem que separa o 1o do 2o colocado — que e o que decide se um argmax
podia se mover. Encaminhada como **OP-505**, com `papel_alvo: agente-cientifico`.

**Nao promovo claim, nao integro esta entrega, e nao transiciono `em_conformidade`** — o rito e
do `revisor-integrador`, e um ator que abriu o merito nao o atesta.
