---
id: montagem:T-115:f8ca70ac-6e92-451e-855a-5a975d982d13
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-26
atualizado_em: 2026-08-26
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-115
papel: agente-cientifico
tarefa_sha256: e7fcdac8cadccb3b4761dd4796de47c5a00b235d187eafa2fbdf7d9825cfb0d8
tarefa_contrato_sha256: 672b162cc44643b24d5eb1a0634ebd343a2b3e14611e76bdb2cf0b2bdab61198
outbox: [resultado.md]
outbox_opcional: [codigo/*.js, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.txt]
---

# Plano de contexto minimo — T-115

## Instrucoes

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

## Portao de precedencia

Busca por **constante e termo tecnico exato**, e nao por tema (papel, secao 0.2), sobre
`fontes-legadas/brain/REGISTRY.md` (35.690 B) e
`fontes-legadas/brain/.research/RETRACTIONS.md` (2.593 B), em 2026-08-26. Em contagem de
caracteres o `REGISTRY` tem **34.058 unidades de codigo UTF-16** e **34.038 pontos de
codigo**: a diferenca de 20 sao caracteres fora do plano basico (letras matematicas do tipo
`𝒫`), e `String.prototype.length` do JavaScript conta unidades, nao pontos. A montagem de
T-114 publicou `34.058 caracteres` sem dizer a unidade; registro as duas para que o numero
seja reproduzivel em qualquer linguagem. O `RETRACTIONS` da 2.432 nos dois, porque nao tem
caractere fora do plano basico.

**A raiz legada nao e mais `legacy/`.** O papel secao 0.1 e `DESPERTAR.md` secao 7 dizem
`legacy/`, e `legacy/` **nao existe em disco**: `lib/legado.js` resolve
`RAIZES = ["legacy", "obsidian", "fontes-legadas"]` pela primeira que existir, e a que existe e
`fontes-legadas/`, criada na liberacao de `OP-414` como copia byte a byte das 547 origens
declaradas. Os dois arquivos do portao batem em tamanho com os que a montagem de T-114 declarou
como `legacy/brain/...` em 26/ago (35.690 B e 2.593 B), o que confirma o espelhamento. Registro
o caminho REAL que li, e nao o caminho que a norma nomeia.

A busca e literal, por `indexOf` byte a byte em minusculas, sem regex e sem interpretacao de
escape, em duas passadas: literal e normalizada por acento (NFD com remocao de diacriticos,
porque a literal nao casa `Dispersao` com `Dispersão` — a cegueira que `OP-147` mede).
**118 termos**, 102 em prosa e 16 em grafia LaTeX/simbolica (`OP-093`). O script integral esta
transcrito na secao "Proveniencia" abaixo.

**`OP-093` reapareceu numa terceira camada, e eu cai nela antes de sair.** A montagem de T-114
mediu que `node -e` em linha de comando come a barra invertida de um comando LaTeX e produz um
negativo falso. A minha primeira versao escreveu os 16 termos LaTeX como literais de string
JavaScript, e o **proprio parser do JavaScript** comeu a barra: uma barra invertida seguida de
`m` nao e sequencia de escape valida, e o JS a descarta em silencio, sem aviso. Efeito medido: o
termo LaTeX de maximo casava como `max` (3 ocorrencias em vez de 2), o de desvio padrao casava
como `sigma`, e o de theta virava TAB seguido de `heta`, que casa zero. Os 16 resultados LaTeX
da primeira passada eram **artefato da camada de escape**, e um relatorio deles daria negativo
por construcao. O conserto: a barra e construida em tempo de execucao por
`String.fromCharCode(92)` e concatenada, e o relatorio imprime
`BS e um caractere de codigo 92, comprimento 1` mais a lista efetiva por `JSON.stringify`, para
que o negativo seja auditavel. Depois do conserto o termo de maximo volta a casar **2 vezes na
linha 157**, exatamente o que a montagem de T-114 mediu de forma independente. Isto vai para a
fila como oportunidade na etapa 1 (papel, secao 9.5) e nao daqui, porque a `outbox/` so existe
depois deste bundle.

**19 termos positivos no REGISTRY, 6 no RETRACTIONS. Nenhum com colisao de objeto.**

| termo | REGISTRY | RETRACTIONS | o que e |
|---|--:|--:|---|
| `p25` | 9 | 0 | **artefato de substring**, o mesmo que T-114 mediu: as nove estao dentro de `secp256k1` (linhas 23, 105, 107 duas vezes, 108, 184, 185, 186, 267). Nenhuma e o percentil 25 |
| `corte` | 1 | 0 | linha 130, `C-081`, na prosa da retratacao pendente por `OP-105`. Nao e corte de admissibilidade |
| `limiar` / `threshold` | 1 / 1 | 0 | linhas 144 e 143, `C-099` (limiar `n*_3 = 11` de grafos cospectrais) e `C-098`. Limiar combinatorio, nao de cobertura |
| `0.50` | 1 | 0 | linha 163, `C-040`, `theta_Riemann(psi-x) ~ 0.503`. Coincidencia decimal com o limiar `0,50` de `C2`; objetos sem relacao |
| `monotonic` | 2 (3 na normalizada) | 0 | linhas 152 (`C-032`, dispersao decresce monotonicamente com H), 166 (`C-043`, residuo do crivo) e 205 (`C-073`, "12 escalas monotonicas"). Monotonia aritmetica, nao a da cobertura em `W` |
| `throughput` | 1 | 0 | linha 274, "Throughput V58 = 89M jumps/s". E vazao de PROGRAMA, nao de fila de tarefas |
| `discretizacao` (normalizada) | 1 | 1 | **`R-05`**, as duas copias (REGISTRY 225, RETRACTIONS 8): *"Coord. Multiplicativas I.M. 67x"*, motivo *"99.8% artefato de discretizacao"*. **Retratado.** E o precedente METODOLOGICO desta tarefa e esta nas Instrucoes; nao e colisao de objeto |
| `out-of-sample` | 1 | 1 | as duas copias de `R-13` (REGISTRY 233, RETRACTIONS 21). **Retratado.** Licao de metodo, ja nas Instrucoes |
| `selecao` / `vies de selecao` (normalizada) | 2 / 1 | 2 / 1 | as duas copias de `R-01` (REGISTRY 221, RETRACTIONS 4). **Retratado.** Licao de metodo |
| `admissivel` (normalizada) | 0 | 1 | linha 18, `R-11`, "a Formula de Weil e valida para qua[lquer]". Prosa, nao criterio de admissibilidade |
| termo LaTeX de maximo | 2 | 0 | ambas na linha 157, dentro de uma cota de `psi(x, chi)` sobre caracteres de Dirichlet |
| termos LaTeX de sigma, theta, fracao, produto, aproximacao, menor-igual e maior-igual | 2, 1, 2, 4, 1, 8, 2 | 0 | notacao matematica das linhas 110, 155, 156, 157 e 207 (`C-108`, `C-109`, `C-110`, `C-111`, `C-091`). Nenhuma sobre argmax, quantil ou perturbacao |

**O objeto de T-115 nao aparece em nenhuma das duas fontes, em nenhuma das duas passadas.** Dao
**zero**: `arredondamento`, `rounding`, `quantum`, `quantizacao`, `quantization`, `meio passo`,
`half-step`, `0,05`, `0.05`, `perturbacao`, `perturbation`, `perturbar`, `ruido uniforme`,
`uniform noise`, `jitter`, `sensibilidade`, `robustez`, `robustness`, `argmax`, `arg max`,
`argmin`, `quartil`, `percentil`, `quantil`, `interquartil`, `iqr`, `razao interquartil`,
`mediana`, `cobertura`, `coverage`, `admissibilidade`, `c2`, `c_2`, `prefixo`, `replay`,
`as-of`, `vazao`, `gargalo`, `janela`, `grade`, `instante`, `media_recente`, `fila`, `agenda`,
`lease`, `seed`, `seeds`, `mulberry32`, `fisher-yates`, `permutacao`, `modelo nulo`,
`bootstrap`, `monte carlo`, `p_{75}`, `p_{25}`, `q(w)`, `a(w)`, `c_{2}`, `pre-registro`,
`post hoc` e os demais da lista.

**Nao ha precedencia a respeitar como objeto**, e o motivo e categorial: os enunciados positivos
sao todos aritmeticos — distribuicao de primos, `secp256k1`, grafos cospectrais, coeficiente
binomial central —, enquanto T-115 e `classe: plataforma` e mede a estabilidade de uma selecao
de parametro de alarme de fluxo sob o quantum do proprio instrumento. A tarefa **nao afirma
novidade cientifica** e nao pede promocao de claim.

**A precedencia que existe e INTERNA, e ela e forte.** Nao esta no registro legado: esta em
`RC-T-114` achado 3, congelado neste bundle, que ja rodou um teste da mesma forma e reporta
1000/1000. Pela regra conservadora do papel secao 0.2 — em divergencia, prevalece a leitura que
nao promove —, T-115 e **corrida de confirmacao com pre-registro**, e as Instrucoes dizem isso
na primeira secao. O resultado negativo dos outros 99 termos e **artefato da lista**
(`OP-074`, `OP-093`, `OP-253`, `OP-377`): ela foi montada a partir do objetivo, do criterio de
morte e dos nomes que uma analise de sensibilidade a arredondamento plausivelmente usaria.
Ausencia de precedente **nao** prova originalidade. `OP-247` mede que este portao compara
SIMBOLO enquanto a colisao pode ser de FORMA: a forma sob risco aqui e "um resultado positivo
que vive dentro da resolucao do proprio instrumento", e ela **esta** no registro — e `R-05`,
declarado acima. `OP-266` mede que a varredura externa nao tem lista canonica de repositorios:
**nao fiz varredura externa**, nao usei rede, e nao declaro nada sobre precedencia fora deste
repositorio.

## Verificacao de integridade da montagem

A cadeia congelada e a entrada unica do replay na etapa 1, e um bundle que a entregasse sem
conferir que ela basta seria um bundle truncado que parece completo.

- **`sha256` conferido em disco, casa a casa.** `sha256sum` sobre as sete fontes devolve
  exatamente os valores da tabela "Arquivos" abaixo. `cadeia_congelada.csv` devolve
  `af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, 57.505 B, 1.296 linhas —
  identico ao `SHA_CADEIA` que `COD-T-114` linha 19 carrega e ao valor que `tarefa.md` declara.
  A cadeia entregue AQUI e o `.csv` da outbox de T-114, e nao o bloco embutido no
  `bundle/instrucoes.md` de T-114; os dois sao byte a byte o mesmo conteudo, e o `sha256`
  comum e a prova disso;
- **`RC-T-114` foi lido integralmente** e o seu achado 3 e a fonte da declaracao de
  contaminacao das Instrucoes. Nao o resumi: ele entra inteiro, 16.294 B;
- **conferencia de nao-truncamento de `tarefa.md` contra `PROP-T-114`** (`OP-138`): `objetivo` e
  `criterio_de_morte` sao iguais por string aos campos `objetivo` e `morte` do bloco da
  proposta, e `classe: plataforma` foi carregada (`OP-443`). As duas fontes estao no bundle,
  entao a conferencia e refazivel pelo executor e pelo critico;
- **NAO rodei o replay.** Nao executei `medir-c2-selecao.js`, nao executei `vazaoAsOf` em
  instante nenhum, e nao gerei numero perturbado nenhum. Os unicos numeros que eu vi de `S19` e
  `S20` sao os **ja publicados** em `RES-T-114` secao 3.2, em `MED-T-114` linhas 472-514 e em
  `RC-T-114`, e eles entram no bundle como ground truth obrigatorio. Isto e diferente de T-114,
  cuja montagem rodou a verificacao da grade primaria: aqui a verificacao inteira e do executor,
  e nada dela foi antecipado por mim.

## Contaminacao desta montagem, declarada e nao escondida

A etapa 0 e do mesmo ator que vai executar (`PAPEIS.md` secao 8, papel secao 0). Declaro
exatamente o que eu vi, para que a pergunta 10 do `revisor-critico` tenha o que auditar:

1. **Li integralmente** `RES-T-114` (as 13 secoes), `RC-T-114` (os 3 achados, as explicacoes
   rivais e "O que nao caiu"), `COD-T-114` (as 21.352 B de codigo), `PROP-T-114` e as secoes
   `S19`/`S20` de `MED-T-114`. Portanto **eu sei que `agente-2` mediu 1000/1000**, e sei a
   ordem de grandeza analitica (`0,5%` em `Q`) que ele publicou;
2. **Escolhi os modelos de ruido, as amplitudes, o numero de seeds e os controles sabendo
   disso.** M1 e literalmente o que `tarefa.md` enuncia e nao foi escolha minha. M2, a escada de
   amplitude e os controles C-zero/C-sat **sao** escolha minha, e a razao pela qual eu os
   acrescentei e declarada: um `1,000` esperado e um numero sem resolucao, e um bundle que
   pre-registrasse so ele entregaria uma tarefa cujo unico resultado possivel ja estava
   publicado num parecer. M2 vem de uma limitacao que `agente-2` nomeou e nao mediu; a escada
   vem da observacao de que fracao saturada nao distingue "robusto" de "instrumento travado";
3. **Nao rodei nada em nenhum instante.** Nenhum numero perturbado existe, e nenhum numero nao
   publicado de `S19` ou `S20` passou pelos meus olhos. Nao pude escolher amplitude pelo valor
   que ela produz, porque no momento em que escolhi eu nao podia saber que valor produziria —
   sei apenas, de `RC-T-114`, que `0,05 h` provavelmente da perto de 1, e e por isso que a
   escada sobe ate `20 h`;
4. **A contaminacao que resta e de expectativa, e ela e a maior de toda a linhagem:** ao
   contrario de T-114, onde o executor esperava o criterio de morte disparar, aqui a resposta
   esperada esta escrita, com numero, num parecer congelado no proprio bundle. A mitigacao nao
   e a minha boa-fe: e que o criterio de morte tem limiar declarado antes (`0,50`), que C-zero e
   C-sat obrigam a demonstrar que a medicao produz `1` e `nao-1`, que M2 e a escada podem
   divergir de M1 e vao reportados mesmo se divergirem, e que as Instrucoes proibem
   explicitamente ler um `1,000` como confirmacao independente.

## Defeito encontrado nesta montagem e nao silenciado

Alem do `OP-093` de terceira camada ja descrito no portao, dois:

1. **A norma nomeia uma raiz legada que nao existe.** O papel `agente-cientifico` secao 0.1 diz
   *"Qual e a raiz legada: `legacy/`, desde o commit 425706c"*, e `DESPERTAR.md` secao 7 proibe
   escrever em `legacy/`. Em disco, `legacy/` nao existe; existe `fontes-legadas/`, e
   `lib/legado.js` a resolve por fallback. `montar-contexto.js` ja aceita as tres raizes
   (`RAIZES_LEGADAS = ["legacy/", "obsidian/", "fontes-legadas/"]`), entao a ferramenta esta
   correta e o texto normativo e que envelheceu. Consequencia real e nao hipotetica: quem seguir
   o papel ao pe da letra abre `legacy/brain/REGISTRY.md`, recebe `ENOENT` e conclui que o
   portao de precedencia nao tem fonte — foi o que aconteceu comigo na primeira tentativa. Vai
   para a fila na etapa 1;
2. **`COD-T-114` nao e reaproveitavel como modulo, e a montagem de T-114 nao previu isso.** Ele
   nao tem `module.exports`, chama `main()` no topo de nivel e o `carregarCadeiaCongelada` dele
   le `bundle/instrucoes.md` por caminho relativo ao proprio arquivo. Congelar o programa numa
   outbox sem interface faz com que a proxima tarefa que precise dele tenha de copiar funcoes a
   mao — que e o que as Instrucoes mandam fazer aqui, declarando quais. Nao e defeito de T-114
   (o papel autoriza `outbox/codigo/*.js` sem exigir forma), mas e custo real e recorrente. Vai
   para a fila na etapa 1.

Nao abro oportunidade daqui: o papel secao 9.5 manda propor por `outbox/propostas.md`, e a
outbox so existe depois deste bundle.

## Proveniencia

O script do portao de precedencia, integral, `sha256` `c4a6bff0123d2bbd169ce65b669d96a4bd96a67ca204b8c8d5ce8b7f712aadf6`, 4.569 B. Ele roda fora
do bundle porque a etapa 0 e a unica em que isso e autorizado (papel, secao 0), e o resultado
dele esta na secao "Portao de precedencia". Indentado em quatro espacos: nenhuma linha dele
comeca com um cabecalho de nivel 2, mas a indentacao torna a garantia estrutural em vez de
conferida.

    #!/usr/bin/env node
    "use strict";
    // T-115 — portao de precedencia (papel agente-cientifico, secao 0.2).
    // Busca LITERAL por indexOf, byte a byte, em minusculas. Sem regex, sem escape de shell:
    // OP-093 mede que `node -e` em linha de comando come a barra de `\max`, e a montagem de
    // T-114 reproduziu o defeito. Por isso a lista mora no arquivo, e nao no argv.
    // Duas passadas: (1) literal; (2) normalizada por acento (NFD + remocao de diacriticos),
    // porque a literal nao casa `Dispersao` com `dispersão` — a cegueira que OP-147 mede.

    const fs = require("node:fs");
    const path = require("node:path");
    const { caminhoLegado } = require(path.resolve(__dirname, "..", "..", "..", "..", "..", "..", "..", "..", "projects", "javascript", "primos", "lib", "legado.js"));

    const ROOT = "C:/Users/guilh/projects/javascript/primos";
    const FONTES = [
      ["REGISTRY", caminhoLegado(ROOT, "brain", "REGISTRY.md")],
      ["RETRACTIONS", caminhoLegado(ROOT, "brain", ".research", "RETRACTIONS.md")],
    ];

    const BS = String.fromCharCode(92);

    // 1. objeto proprio de T-115: perturbacao do quantum do instrumento e estabilidade do argmax
    const TERMOS = [
      // o objeto direto
      "arredondamento", "rounding", "quantum", "quantizacao", "quantization",
      "discretizacao", "discretization", "meio passo", "half-step", "0,05", "0.05",
      "perturbacao", "perturbation", "perturbar", "ruido uniforme", "uniform noise",
      "u(-0,05", "u(-0.05", "jitter", "sensibilidade", "robustez", "robustness",
      "estabilidade do argmax", "argmax", "arg max", "argmin",
      // a estatistica e o criterio
      "p75", "p25", "quartil", "quartile", "percentil", "percentile", "quantil", "quantile",
      "interquartil", "interquartile", "iqr", "razao interquartil",
      "mediana", "median", "cobertura", "coverage", "admissibilidade", "admissivel",
      "c2", "c_2", "corte", "cutoff", "limiar", "threshold", "0,50", "0.50",
      "prefixo", "prefix", "monotonia", "monotonic", "nao-decrescente", "non-decreasing",
      // o instrumento e o dominio
      "replay", "as-of", "as of", "vazao", "gargalo", "bottleneck", "throughput",
      "janela", "window", "grade", "grid", "instante", "media_recente", "media recente",
      "fila", "queue", "agenda", "lease", "seed", "seeds", "mulberry32",
      "fisher-yates", "permutacao", "permutation", "modelo nulo", "null model",
      "bootstrap", "monte carlo", "monte-carlo",
      // grafias LaTeX / simbolicas (OP-093)
      // OP-093, terceira camada: escrever a barra como literal de string JS a faz desaparecer
      // por escape do proprio JS ("\m" nao e escape e o JS descarta a barra). BS e construido
      // em runtime por codigo de caractere — nenhuma camada de escape o alcanca.
      ...[ "max", "arg" + BS + "max", "operatorname{argmax}", "text{argmax}",
           "sigma", "theta", "lfloor", "rceil", "mathrm{round}", "pm 0,05", "pm 0.05",
           "frac", "cdot", "approx", "le", "ge" ].map((t) => BS + t),
      "p_{75}", "p_{25}", "q(w)", "a(w)", "c_{2}",
      // termos do registro que, se positivos, mudam a leitura
      "out-of-sample", "out of sample", "pre-registro", "pre-registrado", "preregistr",
      "post hoc", "post-hoc", "escolhido por confirmar", "vies de selecao", "selecao",
    ];

    const semAcento = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    function contar(texto, termo) {
      let n = 0; let i = texto.indexOf(termo);
      while (i !== -1) { n += 1; i = texto.indexOf(termo, i + 1); }
      return n;
    }

    function linhasCom(bruto, termo, normalizar) {
      const out = [];
      bruto.split(/\r?\n/).forEach((l, i) => {
        const alvo = normalizar ? semAcento(l.toLowerCase()) : l.toLowerCase();
        if (alvo.includes(termo)) out.push(i + 1);
      });
      return out;
    }

    const relatorio = [];
    relatorio.push(`termos: ${TERMOS.length}`);
    relatorio.push(`BS e um caractere de codigo ${BS.charCodeAt(0)}, comprimento ${BS.length}`);
    relatorio.push(`lista efetiva: ${TERMOS.map((t) => JSON.stringify(t)).join(" ")}`);
    for (const [rotulo, caminho] of FONTES) {
      const bruto = fs.readFileSync(caminho, "utf8");
      relatorio.push(`\n== ${rotulo} — ${caminho} — ${Buffer.byteLength(bruto)} B, ${bruto.length} caracteres`);
      const lit = bruto.toLowerCase();
      const nrm = semAcento(lit);
      for (const t of TERMOS) {
        const tl = t.toLowerCase();
        const a = contar(lit, tl);
        const b = contar(nrm, semAcento(tl));
        if (a === 0 && b === 0) continue;
        const ln = b > a ? linhasCom(bruto, semAcento(tl), true) : linhasCom(bruto, tl, false);
        relatorio.push(`  ${JSON.stringify(t)}: literal=${a} normalizada=${b} linhas=${ln.join(",")}`);
      }
    }
    process.stdout.write(`${relatorio.join("\n")}\n`);

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| RES-T-114 | research/tarefas/T-114/outbox/resultado.md | 85e57edee21c448d0ba4608185f8462cacf06d7c31c8425c3e7c875c68f09bfc | a entrega-mae, 36.480 B. Secao 1.3 fixa a definicao operacional de argmax, do segundo colocado, de `Q` e de `C2`, com o desempate pelo `W` MENOR; 1.4 traz os casos de borda (`m = 0`, `P25 = 0`, guarda de 3 instantes, grade degenerada); 3.2 e a tabela de `S19` e `S20` que esta tarefa perturba; 3.3 mede que `S19` e `S20` sao UM episodio e nao dois; 5 publica o `theta` de N1 que nao deve ser recomputado; 7.2 e a anomalia que criou T-115. IMUTAVEL — T-114 concluida | |
| MED-T-114 | research/tarefas/T-114/outbox/tabelas/medicao.txt | 22d5a540c6bb841bac394e0c6ba22e61628db6faade4a7adcc96a006d08ac964 | a saida bruta de `COD-T-114`, 36.708 B. E o ground truth de nivel 3: as 25 grades celula a celula, com `n`, `s`, `m`, cobertura mediana, `C2`, guarda, `Q`, `A`, ordem, argmax, corte e `theta`. `S19` nas linhas 472-491 e `S20` nas 493-512. IMUTAVEL — T-114 concluida | |
| CADEIA-T-114 | research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv | af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919 | **a entrada UNICA do replay**, 57.505 B, 1.296 linhas, 114 tarefas, `(tarefa, instante ISO, estado_destino)`, cobrindo `2026-08-11T20:57:50.063Z` a `2026-08-26T14:05:36.457Z`. O `sha256` e o que `tarefa.md` nomeia e o que `COD-T-114` linha 19 confere. IMUTAVEL — T-114 concluida | |
| COD-T-114 | research/tarefas/T-114/outbox/codigo/medir-c2-selecao.js | 1a4f5859c702be0f9cdc1820b263d9e0f9e6cca53f38052e10e70ab33198c452 | **o instrumento**, 21.352 B. Traz `horas` (o arredondamento que esta tarefa perturba, linha 27), `vazaoAsOf` verbatim de `replay.js` de T-106, `quantil7`, `calcularQ`, `ordenar` com o desempate, `medirGrade`, as 25 grades `G1`/`G2`/`G3`/`S1..S22`, o conjunto `DEFINIDOR`, `mulberry32`, `embaralhar` e a constante `GT` da grade primaria. NAO e modulo e NAO roda como esta — ver "Defeito encontrado". IMUTAVEL — T-114 concluida | |
| PROP-T-114 | research/tarefas/T-114/outbox/propostas.md | 75a5980e800e5cdddd15d413a9e28d6fd277514c896a07a195c5ba6630b60978 | o texto integral da proposta que virou T-115 e a decisao de `agente-2` que a confirmou, 7.292 B. Contra ele conferi por igualdade de string que `tarefa.md` nao esta truncada (`OP-138`) e que a classe foi carregada (`OP-443`). IMUTAVEL — T-114 concluida | |
| RC-T-114 | research/revisoes/RC-T-114-as-25-grades-reproduzem-byte-a-byte-sob-implementacao-indepe.md | f73a0769fb879875fe54164c9036630ca19532cfa6a2a9ab25858c67dd798159 | parecer `severidade: maior`, `estado: aberta` contra `RES-T-114`, 16.294 B, e a fonte mais importante deste bundle. **Achado 3 e a corrida post hoc que antecipa 1000/1000** e nomeia a limitacao do modelo independente por celula que M2 mede; achado 1 mede que o episodio positivo e a recuperacao de uma parada de 64,04 h da propria agenda e nao a inundacao de fila da secao 7.5 — nao e objeto de T-115, mas limita o que ela autoriza concluir; achado 2 mede que o criterio de sucesso de T-114 e quase certo sob o proprio nulo dela | |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 91eb30e9a11b39a1191fb231a07c2f8c266dc4edfd6b53dc13fe213656d3bbfa | papel integral do executor, 17.450 B, porque `bundle/papel.md` e apenas ponteiro (`OP-143`) | |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-114/bundle/ (19 arquivos, inclusive `instrucoes.md` com o bloco `csv` da cadeia) | copia congelada mais antiga das mesmas fontes. O `bundle/instrucoes.md` de T-114 contem a cadeia como bloco `csv` embutido, e o `.csv` da outbox tem o MESMO `sha256 af09e376...`: servir os dois seria dois caminhos para os mesmos bytes no mesmo bundle. Escolhi o `.csv`, que e a forma direta e nao exige o `awk` de extracao que `RES-T-114` secao 0 descreve. Nao ha perda |
| research/tarefas/T-106/outbox/codigo/replay.js | o instrumento original. Esta transcrito VERBATIM dentro de `COD-T-114` (bloco "BLOCO VERBATIM — replay.js de T-106", com o `sha256 dd7b0433...` da fonte declarado la), que ESTA congelado aqui. Alem disso T-106 esta `bloqueada` e a porta `artefatoOutboxConcluida` o recusaria (`OP-445`). Nao ha perda: `COD-T-114` carrega a copia com proveniencia declarada |
| research/tarefas/T-113/, T-107/, T-106/, T-072/, T-047/ (entregas) | a linhagem que define `Q`, `C2`, `C3`, o quantil tipo 7, a leitura top-1 movel e as grades. Todas essas definicoes chegam a T-115 por DUAS vias ja congeladas: `RES-T-114` secao 1.3 as enuncia operacionalmente, e `COD-T-114` as implementa. T-115 nao redefine nenhuma delas e nao mede nenhuma delas — ela perturba a saida de uma medicao ja feita. Congelar cinco entregas para reproduzir definicoes que o bundle ja traz duas vezes custaria mais de 200 KB e convidaria a reconciliar veredito alheio, que nao e esta tarefa. **O que se perde, declarado:** o executor nao pode auditar se `RES-T-114` leu a linhagem corretamente. Nao precisa: o ground truth de nivel 3 confere a saida contra `MED-T-114`, e a auditoria da linhagem ja foi feita por `RC-T-114` numa terceira implementacao |
| research/revisoes/RC-T-113, RC-T-107, RC-T-106, RC-T-072 | pareceres abertos contra ANCESTRAIS de T-114, nao contra a fonte que T-115 usa. `RES-T-114` secao 1.7 ja declara a dependencia deles e o que ela custa, e essa secao esta congelada aqui. Excluidos por redundancia declarada, nao por esquecimento — foi a omissao SILENCIOSA que `OP-367` mediu contra a montagem de T-072 |
| research/tarefas/*/eventos/*.md (a cadeia viva, 1.329 arquivos em 2026-08-26, contra os 1.296 eventos da projecao congelada) | a cadeia congelada e a projecao `(tarefa, instante, estado_destino)` dela, e `vazaoAsOf` le apenas `at` e `destino` — conferido no codigo de `COD-T-114`. A viva ja andou desde `2026-08-26T14:05:36.457Z`, inclusive com os eventos desta tarefa: usa-la mudaria o objeto e tornaria a comparacao com `RES-T-114` impossivel. `RC-T-114` mediu a fidelidade da projecao dia a dia e a declarou fiel |
| research/ferramentas/retrospectiva.js e os `require` relativos dele | o codigo vivo que herdaria a decisao sobre `C2`. Entrou em T-114 como LEITURA de significado; aqui nao acrescenta nada, porque T-115 nao decide sobre `C2` — mede a estabilidade numerica de um resultado. `OP-394` mede que o congelamento nao fecha os `require` dele, e fechar a transitividade custaria a cadeia inteira de ferramentas para arquivos que ninguem vai executar |
| research/migracao/propriedade.md | nenhuma das sete entidades deste bundle aparece nele, conferido por busca literal por `T-114`, `T-115`, `RES-T-114`, `RC-T-114`, `agente-cientifico`, `cadeia_congelada` e `medir-c2` — zero linhas. Ele e lido para VALIDAR a montagem e o `sha256` dele fica em `prova-contexto.md`; nao e fonte desta tarefa |
| research/oportunidades/OP-074, OP-093, OP-105, OP-138, OP-143, OP-147, OP-179, OP-247, OP-253, OP-266, OP-336, OP-367, OP-377, OP-394, OP-414, OP-443, OP-445, OP-446, OP-450, OP-458, OP-461 | achados de processo, todos resumidos nas Instrucoes ou neste manifesto com o numero que os sustenta e com o que fazer a respeito — que e, em quase todos, nao abrir duplicata. Congelar 21 integrais convidaria a reconciliar defeito de fluxo alheio, que nao e esta tarefa |
| fontes-legadas/ (todo o corpus, exceto as duas fontes do portao) | o objeto e a estabilidade numerica de uma selecao de parametro de instrumento de fluxo, nao corpus aritmetico. `REGISTRY.md` e `RETRACTIONS.md` foram LIDOS para o portao e o resultado esta na secao propria; nenhum dos dois entra no bundle, porque o que T-115 precisa deles sao quatro licoes de metodo (`R-05`, `R-08`, `R-01`, `R-13`), ja transcritas nas Instrucoes com o ID e o motivo integral que as sustenta |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| a serie de `s(W,t)` ANTES do arredondamento de `horas()` | e a referencia que resolveria a tarefa por medicao direta em vez de por reconstrucao: com as medias em `ms` nao arredondadas, a pergunta "o argmax muda?" teria resposta exata e sem seed. NAO SUPRIDA. A cadeia congelada tem os instantes com milissegundo, entao em principio `vazaoAsOf` PODERIA devolver a media sem arredondar — mas `horas()` esta embutida dentro dele, e alterar o instrumento seria medir outro objeto e romper o ground truth de nivel 3. Consequencia declarada: T-115 mede a **robustez a uma incerteza reconstruida sob prior plano**, e nao a diferenca entre o valor arredondado e o verdadeiro. Uma tarefa que instrumentasse `vazaoAsOf` para devolver `media_recente_ms` e comparasse com o replay arredondado responderia a pergunta exatamente, e ela nao existe |
| o modelo de erro de arredondamento correto quando `n(W,t)` difere mas os conjuntos se sobrepoem parcialmente | M2 cobre o caso de conjunto IDENTICO, que e dedutivel do encaixe das janelas. Quando `n` difere, as medias sao numeros diferentes e os arredondamentos sao independentes **so se** as partes fracionarias forem independentes, o que nao e demonstravel deste bundle. NAO SUPRIDA. Consequencia: M1 e M2 sao os dois extremos — independencia total e identidade sob `n` igual — e o modelo verdadeiro esta entre eles. Reporte os dois e nao interpole |
| replicacao do episodio de `S19`/`S20` em outro periodo | `RES-T-114` secao 7.5 e limitacao 1 ja declaram que o dado congelado tem exatamente um episodio, e `RC-T-114` achado 1 mede que ele e a recuperacao de uma parada de 64,04 h da propria agenda. NAO SUPRIDA e nao suprivel: a cadeia termina em 26/ago. **Nao alcanca T-115**, que pergunta sobre estabilidade numerica e nao sobre generalidade do episodio — mas limita o que a entrega pode concluir, e a classificacao tem de dizer isso |
| `n(W,t)` e `passagens(W,t)` como quantidades incertas | esta tarefa perturba `s` e **nao** perturba `n`, `passagens` nem a cobertura, porque essas sao contagens inteiras e exatas: nao passam por `horas()` e nao tem quantum. Logo `C2`, o conjunto admissivel e o corte ficam FIXOS em toda seed, em todo modelo e em toda amplitude da escada. Isto nao e referencia faltando, e uma propriedade do objeto — declaro aqui para que ninguem a leia como omissao |
