---
id: bundle:cb5abbb4-719d-4b76-9e13-85b1eb5171fa:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:cb5abbb4-719d-4b76-9e13-85b1eb5171fa
---

# Instrucoes

Proposta pelo executor de T-114, confirmada por `agente-2` em 2026-08-26. Conferi nesta
montagem, por igualdade de string e sem truncamento (`OP-138`), que o `objetivo` e o
`criterio_de_morte` de `tarefa.md` sao IDENTICOS aos campos `objetivo` e `morte` do bloco
`### tarefa: medir se o argmax inadmissivel de S19 e S20 sobrevive a perturbacao da ordem do
arredondamento de horas()` de `PROP-T-114`, e que a `classe: plataforma` foi carregada da
proposta (`OP-443`). O `porque` integral da proposta esta reproduzido no campo `Instrucoes` de
`tarefa.md`, tambem sem corte.

ESTA TAREFA E UMA CORRIDA DE CONFIRMACAO PRE-REGISTRADA, E VOCE TEM DE SABER DISSO ANTES DE
MEDIR. `RC-T-114` achado 3 — congelado neste bundle — declara: *"Rodei o teste como critico
(...) `s(W,t) + U(-0,05; +0,05)` por celula, 1.000 seeds, `mulberry32` (...) `S19`: argmax
permanece `10d` e inadmissivel em 1000/1000. `S20`: 1000/1000."* O mesmo parecer diz que isso
**nao substitui T-115**, porque aquele teste e *post hoc* e este e o registro pre-registrado, e
avisa que *"quem a executar deve saber que o achado 3 acima antecipa sobrevivencia proxima de
100%, isto e, que T-115 e corrida de confirmacao e nao pergunta aberta"*. Consequencias
obrigatorias, e elas sao do executor:

- **voce ja sabe a resposta esperada.** Isso e contaminacao de expectativa maxima, e a secao 1
  da entrega tem de declara-la nesta forma, com o `sha256` do parecer, e nao em prosa vaga;
- **um resultado de 100% NAO e confirmacao independente** do teste de `agente-2`. Ele usa o
  mesmo modelo de ruido, a mesma familia de gerador e o mesmo objeto. O que T-115 acrescenta e
  (a) pre-registro, (b) criterio de morte com limiar declarado antes, (c) o modelo M2 abaixo,
  que `agente-2` nomeou como limitacao do proprio teste e nao mediu, e (d) a escada de
  amplitude, que transforma "1000/1000" numa afirmacao com resolucao. Diga isso na entrega;
- **se a sua medicao divergir de 1000/1000, a divergencia vale mais que o resto da tarefa** e e
  anomalia do papel secao 7: reporte antes de interpretar, e nao a limpe.

1. CONTEXTO: use somente o bundle. Nao pesquise o repositorio, nao abra caminho externo, nao
   use rede. **Nao leia a cadeia de eventos viva** de `research/tarefas/*/eventos/`: a entrada
   unica do replay e
   `bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`,
   `sha256 af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, 57.505 B, 1.296
   linhas, 114 tarefas, e o seu programa tem de conferir esse `sha256` antes de qualquer conta.
   A cadeia esta congelada em `2026-08-26T14:05:36.457Z` e a viva ja andou desde entao —
   inclusive com os eventos desta propria tarefa. Ler a viva mudaria o objeto medido. Se
   faltar fonte, devolva com ponto-alvo (papel, secao 9): a falta e falha desta montagem.
2. EDICAO AUTORIZADA: NENHUMA fora da `outbox/`. Esta tarefa **mede**. Ela nao edita
   `RES-T-114`, nao resolve nem retira `RC-T-114`, nao toca `research/governanca/`, nao altera
   oportunidade nem parecer preexistente, nao muda `C2`, `Q`, `C3` nem `janelaRecenteDias`. O
   "menor conserto" que `RC-T-114` achado 3 propoe para a secao 7.2 de `RES-T-114` e do
   executor de T-114 pela devolucao, **nao seu**.
3. EXECUCAO: o instrumento e `medir-c2-selecao.js` de T-114, congelado neste bundle
   (`sha256 1a4f5859c702be0f9cdc1820b263d9e0f9e6cca53f38052e10e70ab33198c452`, 21.352 B). Ele
   NAO e carregavel como modulo (nao exporta nada) e o `carregarCadeiaCongelada` dele le
   `bundle/instrucoes.md` de T-114, que nao existe aqui. Copie dele, VERBATIM e declarando
   quais funcoes, o nucleo de medicao — `HORA`, `DIA`, `TERMINAIS`, `horas`, `mediana`,
   `GRADE_W`, `vazaoAsOf`, `quantil7`, `calcularQ`, `ordenar`, `iso`, `G1`, `G2`, `G3`, `S`,
   `GRADES`, `DEFINIDOR`, `mulberry32`, `embaralhar`, `medirGrade`, `GT` — e troque APENAS a
   entrada, que passa a ser o `.csv` congelado. **Reimplementar do zero seria errado aqui, e a
   razao e metodologica:** T-115 pergunta o que a perturbacao faz ao resultado de T-114, e uma
   reimplementacao confundiria "a perturbacao mudou o argmax" com "a minha implementacao
   difere da dele". A verificacao independente do instrumento ja foi feita duas vezes — pelo
   executor de T-114 (68 de 68 celulas) e por `agente-2` numa terceira implementacao
   (`RC-T-114`, secao "O que nao caiu") — e nao e o objeto desta tarefa.
4. SAIDA: `outbox/resultado.md` (obrigatoria); `outbox/propostas.md`, `outbox/codigo/*.js` e
   `outbox/tabelas/*.txt`, `*.csv`, `*.json` (opcionais e autorizadas). O caminho valido da
   entrega e `research/tarefas/T-115/outbox/`, e NAO `bundle/outbox/`, que contem apenas o
   `MANIFESTO.md` da allowlist — `OP-179` mede que as duas ferramentas do fluxo ensinam
   caminhos diferentes, e o executor de T-072 caiu nisso.
5. FONTES SOB PARECER, DECLARADAS (`OP-336`, `OP-367`): `RES-T-114`, `MED-T-114`,
   `CADEIA-T-114`, `COD-T-114` e `PROP-T-114` vem de `T-114`, que esta **concluida** — logo os
   artefatos sao imutaveis e atravessam a porta `artefatoOutboxConcluida` sem declaracao de
   `origem_estado`. Mas a tarefa estar concluida **nao fecha o parecer**: `RC-T-114` e
   `severidade: maior` e `estado: aberta` contra `RES-T-114`, e o achado 1 dele mede que o
   episodio positivo de `S19`/`S20` e a recuperacao de uma parada de 64,04 h da propria agenda,
   e nao a inundacao de fila que a secao 7.5 de `RES-T-114` declara. **Isso nao e objeto de
   T-115** — T-115 pergunta se o argmax sobrevive ao quantum do instrumento, nao o que o
   episodio significa —, mas a entrega tem de dizer, na classificacao, que sobreviver a
   perturbacao nao responde ao achado 1 e nao o enfraquece. CITE SECAO E VALOR em todo numero
   que vier destas fontes.
6. NUNCA: escrever em `legacy/`, `obsidian/` ou `fontes-legadas/` (as tres raizes legadas);
   promover claim; integrar a propria entrega; confirmar as proprias propostas; criar tarefa,
   oportunidade ou lab direto — voce PROPOE, papel secao 9.5.
7. LEASE: `OP-446` mede que a claim lease de 300 s expira no meio de tarefa longa, e que a
   expiracao so aparece na transicao. Renove pela ferramenta antes de escrever a entrega; a
   expiracao nao invalida a medicao, mas invalida a transicao.

PRE-REGISTRO OBRIGATORIO, E ELE E DE VOCE. Este manifesto fixa os MODELOS DE RUIDO, as SEEDS,
os CONTROLES e o GROUND TRUTH abaixo. O que ainda e seu, e que tem de estar escrito num arquivo
e hasheado por `sha256` ANTES de o programa de medicao existir: a hipotese na forma do papel
secao 2, a predicao (escreva-a mesmo sabendo a resposta de `RC-T-114` — e escreva que ela e
informada, nao cega), o criterio de sucesso, o rigor pretendido, e a declaracao de contaminacao
da secao acima. Publique o valor do hash FORA da regiao que ele autentica, com sentinela e
receita reproduzivel: `RC-T-107` achado 3 mede um hash impresso dentro da propria regiao que
autentica, e `RES-T-114` secao 1.8 mostra a forma correta. Copie a forma correta.

O MODELO DE RUIDO, PRE-REGISTRADO AQUI E FECHADO.
`horas(ms) = Math.round((ms / HORA) * 10) / 10` (linha 27 de `COD-T-114`, verbatim de
`replay.js` de T-106). O quantum e `0,1 h`; logo o valor verdadeiro antes do arredondamento cai
em `[s - 0,05; s + 0,05]`, e um uniforme de meio passo sobre `s` e a reconstrucao da incerteza
de arredondamento sob prior plano. Sao DOIS modelos, e os dois vao medidos:

- **M1 — independente por celula. GOVERNANTE, porque e o que `tarefa.md` enuncia**
  (*"cada s(W,t) e perturbado por um ruido uniforme de amplitude 0,05 h"*). Para cada par
  `(W, t)` com `s(W,t)` nao nulo, sorteie `u ~ U(-0,05; +0,05)` independente e use `s + u`.
  Celulas com `n = 0` (`s` nulo) NAO sao perturbadas: elas estao ausentes, nao arredondadas, e
  continuam fora da ordenacao pela regra de `RES-T-114` secao 1.4;
- **M2 — correlacionado por conjunto identico. SECUNDARIO, e ele existe porque M1 esta errado
  num ponto especifico e mensuravel.** Em `vazaoAsOf`, a janela recente de `W` e
  `fim` em `(T - W*DIA, T]`: as sete janelas de um mesmo instante sao ENCAIXADAS, e a de `W`
  menor e subconjunto da de `W` maior. Logo, dentro de um instante `t`, se dois `W` tem
  `n(W,t)` igual, os conjuntos de `dt` sao literalmente o MESMO conjunto, a media antes do
  arredondamento e o MESMO numero, e o erro de arredondamento e o MESMO — nao dois sorteios
  independentes. Isso e deducao a partir do encaixe, nao heuristica; **confira o encaixe em
  codigo** (`n(W,t)` nao-decrescente em `W` em todo instante de toda grade medida) em vez de
  supo-lo, e se falhar em alguma celula isso e anomalia e vale mais que o resto da tarefa. Em
  M2, dentro de cada instante, os `W` com mesmo `n` compartilham UM sorteio. `agente-2` nomeou
  esta limitacao do proprio teste (*"usa perturbacao independente por celula, que e o modelo da
  proposta, mas nao o unico"*) e **nao a mediu**: medi-la e o que T-115 acrescenta de fato.

M1 governa o criterio de morte. M2 vai reportado ao lado, e se os dois divergirem a divergencia
vai dita, nao escolhida. Em `S19`, `W = 0,5`, `1` e `2` tem `n` identico em parte dos instantes
e `s` identico em outros; voce vai encontrar grupos nao triviais, e por isso M2 nao e cerimonia.

AS SEEDS E O RELATO, PRE-REGISTRADOS. `mulberry32` (transcrito verbatim em `COD-T-114`, a mesma
familia que `RC-T-114` usou), **20 blocos de 200 seeds = 4.000 seeds por modelo e por grade**; o
bloco `b` usa as seeds `(b-1)*200 + 1` ate `b*200`. O piso de `>= 200 seeds` de `tarefa.md` fica
satisfeito por cada bloco e pelo agregado. A estatistica principal e a **fracao agregada sobre
as 4.000**; o papel secao 4 exige, para dado simulado, `<theta> +/- sigma` mais min e max — e e
isso que os 20 blocos produzem, com o bloco como unidade. Declare o erro binomial: com 4.000
sorteios ele e da ordem de `0,008` no pior caso, e com 200 por bloco, `0,035`. Nao use os
blocos como se fossem replicas independentes do fenomeno: eles sao replicas do SORTEIO sobre a
mesma serie `s`, que e uma unica realizacao. Diga isso.

A ESCADA DE AMPLITUDE, PRE-REGISTRADA E SECUNDARIA. Uma fracao de `1,000` sozinha nao diz se o
teste tem resolucao: diz que `0,05 h` esta longe do ponto de virada, mas nao quanto. Meca a
mesma fracao, com o mesmo M1 e as mesmas 4.000 seeds, nas amplitudes
`0,05 / 0,1 / 0,2 / 0,5 / 1 / 2 / 5 / 10 / 20 h`, e reporte a **menor amplitude da escada em que
a fracao cai abaixo de `0,50`**, mais a razao dela para o quantum de `0,1 h`. So `0,05 h` conta
para o criterio de morte; a escada e limitacao e resolucao, nunca veredito. Nao acrescente
degrau depois de ver numero, e nao remova nenhum.

OS CONTROLES, PRE-REGISTRADOS. Sem eles um `1,000` e indistinguivel de um instrumento travado.

- **C-zero — identidade a ruido nulo, deterministico e sem seed.** Com amplitude `0`, a
  perturbacao e a identidade e a fracao tem de ser EXATAMENTE `1,000` em `S19` e em `S20`
  (o argmax e `10d`, que `C2` reprova). Se nao for, o programa esta errado e **nenhum resultado
  dele vale** (papel, secao 3): pare e reporte;
- **C-sat — saturacao, o outro extremo.** Com amplitude `1.000 h` — muito acima de qualquer `s`
  medido, que vive entre `0,1` e `50,5 h` — o ruido domina o sinal e o argmax vira sorteio.
  Declare ANTES de rodar qual fracao voce espera nesse limite e por que (quantos dos sete `W`
  sao elegiveis a argmax na grade, e quantos desses `C2` reprova), e reporte o medido contra o
  esperado. C-zero e C-sat juntos sao o que prova que a medicao produz `1` e produz `nao-1`,
  isto e, que um `1,000` em `0,05 h` e informacao e nao um numero preso;
- **os controles de dependencia do papel secao 4** (shuffle, jitter `sigma = 0,1`,
  sensibilidade a binning) **nao se aplicam**: nao ha medicao de dependencia aqui — nem
  correlacao, nem informacao mutua, nem `R2`, nem qui-quadrado. Diga isso em vez de omitir. O
  `jitter` do papel e, por acaso, quase o objeto desta tarefa; nao o confunda com ele: la ele e
  controle de artefato de discretizacao contra uma medida de dependencia, aqui a perturbacao
  E a medicao;
- **N1 de `RES-T-114` NAO se repete.** O modelo nulo de permutacao ja foi medido (`theta` medio
  `0,2470 +/- 0,0899`, min `0,110` em `S13`, max `0,400` em `S4`) e esta em `MED-T-114`. Ele
  responde outra pergunta — se a associacao entre `W` e `s` e real — e nao a desta tarefa. Cite
  o valor, nao o recompute.

GROUND TRUTH, OBRIGATORIO E NO OUTPUT (papel, secao 3). O seu programa **comeca** conferindo, a
partir da cadeia congelada e de mais nada, e imprimindo a comparacao celula a celula. Sao tres
niveis, e o terceiro e o mais forte:

- **nivel 1 — a grade primaria, 68 celulas.** A funcao `verificarGroundTruth` e a constante `GT`
  de `COD-T-114` ja fazem exatamente isso: estados
  `criada / criada / criada / contexto_pendente / contexto_pendente`; `n` por instante nos sete
  `W`; cobertura mediana `0,000 / 0,059 / 0,198 / 0,287 / 0,450 / 0,554 / 0,871`;
  `A(W)` `3,2 / 2,7 / 8,2 / 9,1 / 1,8 / 2,0 / 2,5`; `Q(W)`
  `1,71 / 1,74 / 3,75 / 3,13 / 1,07 / 1,60 / 2,15`; `m` `2 / 3 / 4 / 5 / 5 / 5 / 5`;
- **nivel 2 — `S19` e `S20`, celula a celula**, contra `MED-T-114` linhas 472-514 e contra
  `RES-T-114` secao 3.2. Em `S19`: `argmax = 10d`, `Q = 1,82`, cobertura mediana `0,688`,
  reprovado; segundo `7d`, `Q = 1,52`, cobertura `0,504`, reprovado; corte `5d`; os sete `Q` em
  ordem `1,82 / 1,52 / 1,50 / 1,16 / 1,12 / 1,07 / 1,07`. Em `S20`: argmax `10d`, `Q = 1,40`,
  cobertura `0,688`; segundo `7d`, `Q = 1,32`, cobertura `0,542`; corte `5d`; os sete `Q`
  `1,40 / 1,32 / 1,31 / 1,12 / 1,06 / 1,06 / 1,00`, **incluindo o empate exato em `1,06` entre
  `W = 1` e `W = 2`**, que so o desempate separa e que `RC-T-114` reproduziu numa terceira
  implementacao. Se o empate nao aparecer identico, pare;
- **nivel 3 — igualdade BYTE A BYTE da saida nao perturbada.** Rode o seu nucleo copiado sobre
  as 25 grades sem perturbacao nenhuma e compare a saida com as secoes correspondentes de
  `MED-T-114` (`sha256 22d5a540c6bb841bac394e0c6ba22e61628db6faade4a7adcc96a006d08ac964`,
  36.708 B). Divergencia so e admissivel onde `MED-T-114` publica `N1 — theta`, que depende de
  seed. Isto e mais forte que os niveis 1 e 2 porque prova que a sua copia e comportamentalmente
  identica ao programa de T-114, e portanto que qualquer diferenca medida depois vem da
  perturbacao e de nada mais. **Falhou o ground truth, nenhum resultado do programa vale.**

O QUE JA E SABIDO E QUE VOCE NAO PODE APRESENTAR COMO ACHADO NOVO: que o argmax de `S19` e
`S20` e `10d` e inadmissivel por `C2` (`RES-T-114` secao 3.2); que `S19`, `S20`, `S17` e `S18`
sao UM episodio de oito instantes contiguos e nao quatro medicoes (`RES-T-114` secao 3.3); que
a fracao sob M1 a `0,05 h` e proxima de 1 (`RC-T-114` achado 3); e que uma incerteza de
`0,05 h` propaga para `Q` na ordem de `0,5%` (`RC-T-114` achado 3, argumento analitico). Este
ultimo e uma PREDICAO ANALITICA que voce pode e deve conferir contra a sua medicao — se a
dispersao medida de `Q(10d)` sob M1 nao for da ordem de `0,009`, um dos dois esta errado.

O QUE O REGISTRO LEGADO OBRIGA VOCE A TRATAR, e ele e mais proximo aqui do que em T-114.
`R-05` retratou *"Coord. Multiplicativas I.M. 67x"* com o motivo *"99.8% artefato de
discretizacao"* (`RETRACTIONS` linha 8; `REGISTRY` linha 225): o registro ja matou uma claim
por exatamente a causa que T-115 vai testar. Isso **nao** e precedencia de objeto — `R-05` e
sobre coordenadas multiplicativas em aritmetica, e T-115 e sobre o quantum de um instrumento de
vazao de fila — mas e o precedente metodologico que diz por que o teste importa, e ele vai
citado na entrega. `R-08` (*"disp_min = 1-6/pi2 = 0.3921"*, motivo *"Drift ln(x) + confirmation
bias"*, `RETRACTIONS` linha 11) e a razao de o pre-registro existir, e ele morde mais aqui do
que de costume, porque voce ja sabe a resposta. `R-01` (vies de selecao que era artefato de
construcao, `floor()` mais `p` impar) e `R-13` (erro semantico que out-of-sample nao pega)
completam o que a linhagem carrega.

SE O CRITERIO DE MORTE DISPARAR — se a fracao sob M1 a `0,05 h` ficar abaixo de `0,50` em
`S19` — registre `falhou`, **nao** acrescente seed, **nao** troque de modelo para escapar, e
**nao** tire a conclusao sobre `RES-T-114` que o proprio enunciado oferece: derrubar a secao 3.2
de `RES-T-114` e ato de `revisor-critico` sobre T-114, nao seu. Voce registra a medicao e o
veredito da SUA tarefa; a consequencia sobre a entrega alheia e de outro papel. O criterio nomeia
`S19` e so `S19`: `S20` vai medido e reportado porque o objetivo o nomeia, mas se os dois
divergirem, quem decide o veredito e `S19`.

### Fim das instrucoes

Sentinela de nao-truncamento: se esta linha nao aparecer em `bundle/instrucoes.md`, a secao `Instrucoes` foi cortada por um cabecalho de nivel 2 dentro do corpo e o bundle e invalido. `SENTINELA-T-115-INSTRUCOES-COMPLETAS`.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
