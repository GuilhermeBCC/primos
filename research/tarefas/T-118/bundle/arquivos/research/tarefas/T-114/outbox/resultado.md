---
id: RES-T-114
tipo_documento: pesquisa.resultado
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-114
bundle_id: bundle:692615e6-1657-49a7-b241-3315ba7a5745
---

# RES-T-114 — medir se C2 chega a mudar a SELECAO de Q fora das duas grades em que ja foi medido que nao muda

## 0. Aceite do bundle (papel, secao 1)

Conferido antes de tocar em dado, por comando, e cada linha abaixo nomeia o comando que a
produziu (`AGENTS.md` 2.10, repetido no fim das Instrucoes).

- **digest das 12 fontes congeladas.** `find bundle/arquivos -type f -exec sha256sum {} \;`
  devolve os 12 `sha256` da tabela "Fontes incorporadas" de `prova-contexto.md`, casa a casa,
  sem divergencia. `sha256sum bundle/contexto.md` devolve
  `a51599e11ba4f70ef2000a84a6bd24bcaf90585f12372d963875c6bada884165`, igual ao
  `contexto_sha256` do front matter de `prova-contexto.md`; `sha256sum bundle/tarefa.md`
  devolve `b2e2e4801db5ba9e7396534658c3431f3b5657f29e971fa3f0c57d42d9c1539f`, igual ao
  `tarefa_sha256`;
- **divergencia declarada e nao silenciada.** `sha256sum bundle/papel.md` devolve
  `cadb4cfb54409f69cbbb0c2641b8cc8304f838db238cbcb7733ba600399d20e3`, 17.464 B, que **nao** e
  o `3e7aa07685b9de1f791253e7af6d38dde40dc666c552691bf5dbb7d77562a403` / 16.920 B da entidade
  `research.papel.agente-cientifico.v1`. A copia congelada em
  `bundle/arquivos/research/governanca/papeis/agente-cientifico.md` **casa** com `3e7aa07`; a
  diferenca e o cabecalho de bundle que a ferramenta de montagem acrescenta a `papel.md`. Nao
  e deriva de conteudo, mas `prova-contexto.md` nao publica hash de `papel.md`, entao registro
  o valor aqui em vez de deixa-lo sem lastro;
- **cadeia congelada, a unica entrada do replay.** Extraida do bloco de codigo `csv` de "Dados
  transcritos 2" das Instrucoes por um `awk` que abre no delimitador `csv` e fecha no
  delimitador seguinte. `wc -l` = **1.296**, `wc -c` = **57.505**,
  `cut -d, -f1 | sort -u | wc -l` = **114**, `sha256sum` =
  **`af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`** — identico ao
  declarado nas Instrucoes e em `prova-contexto.md`. Primeira linha
  `T-001,2026-08-11T20:57:50.063Z,`; ultima `T-114,2026-08-26T14:05:36.457Z,montando_contexto`.
  A copia usada esta em `outbox/tabelas/cadeia_congelada.csv`, para que a entrega carregue a
  propria entrada e o proximo nao tenha de reextrai-la das Instrucoes;
- **nao-truncamento.** `grep -c SENTINELA-T-114-INSTRUCOES-COMPLETAS bundle/instrucoes.md` = 1;
- **objetivo unico, criterio de morte presente, outbox declarada.** `bundle/tarefa.md` tem um
  objetivo; o criterio de morte esta no front matter e no corpo; `bundle/outbox/MANIFESTO.md`
  declara `resultado.md`, `propostas.md`, `codigo/*.js`, `tabelas/*.txt`, `*.csv`, `*.json`;
- **conflito bloqueante aberto contra T-114:** nenhum. Os dois bloqueantes que as Instrucoes
  ponto 5 declaram (`RC-T-106` e `RC-T-072`) sao contra ancestrais. O custo disso esta na
  secao 1.7, antes de qualquer numero, e nao enterrado nas limitacoes.

**Aceito.** Nenhum motivo de recusa do papel secao 1 se aplica.

## 1. Pre-registro — escrito e congelado ANTES do primeiro numero

O bundle ja fixou as **grades** (25), os **controles** (N0, N1) e o **ground truth**. O que
esta abaixo e o que sobrou para mim, e nada abaixo desta linha foi escrito depois de eu ver
qualquer valor derivado da cadeia.

### 1.1 Hipotese (papel, secao 2)

**Se** existir alguma grade de instantes fora do conjunto definidor em que a serie
`s(W,t) = media_recente_horas` do estado `vazao.gargalo` tenha razao interquartil maxima num
`W` **grande**, **entao** o argmax de `Q` cai acima do corte de `C2` e `C2` exerce selecao,
**porque** `C2` corta sempre um sufixo dos `W` (a cobertura e nao-decrescente em `W` —
`RES-T-113` secao 1.2, propriedade 2) e so pode se exercer sobre o argmax se o argmax estiver
nessa cauda.

### 1.2 Predicao

- **P1.** Em nenhuma das 25 grades o argmax de `Q` cai acima do corte de `C2`. Predigo o
  disparo do criterio de morte, e predigo-o porque a explicacao rival de `RC-T-113` achado 2 —
  duas monotonias em sentidos opostos sobre o mesmo eixo — nao precisa de nada empirico para
  produzir esse resultado;
- **P2.** O corte de `C2` fica em `W = 5d` (indice 5 dos 7) na maioria das grades, porque a
  cobertura mediana ja publicada da primaria e da secundaria poe a fronteira entre `5`
  (`0,450`) e `7` (`0,554`), e as grades novas vivem no mesmo regime de fila;
- **P3.** `W = 0,5d` sera admitido por `C2` por vacuidade (`n = 0` em parte dos instantes,
  cobertura mediana baixa por ausencia e nao por parcimonia) em pelo menos uma grade nova,
  repetindo `OP-450`;
- **P4, contra mim.** Sob o modelo nulo N1 o argmax tambem quase nunca cai acima do corte, e
  entao o resultado de P1 nao tem poder nenhum. Predigo `theta` medio abaixo de `0,10`, isto e,
  predigo que a minha propria medicao principal nao decide nada — e reporto isso mesmo se P1 se
  confirmar.

### 1.3 Definicao operacional de "o argmax e admissivel por `C2`", e do segundo colocado

Fixada agora, com a regra de desempate ja publicada, e nao inventada:

1. **Ordenacao de `Q`.** Sobre os **sete** `W` da grade `0,5 < 1 < 2 < 3 < 5 < 7 < 10`,
   decrescente em `Q`. **Empate em `Q` resolve pelo `W` MENOR** (`RES-T-113` secao 4, herdado
   de `C3` em `RES-T-106` secao 1.4). Igualdade de empate por igualdade exata de ponto
   flutuante, sem tolerancia — declaro a ausencia de tolerancia agora em vez de escolher uma
   depois de ver um empate quase-empate;
2. **argmax** = o primeiro dessa ordenacao. **Segundo colocado** = o segundo dessa ordenacao.
   Os dois sao tomados sobre os **sete**, e nao sobre os sobreviventes: e a ordem completa que
   `C2` filtraria;
3. **`Q(W)`** = `P75 / P25` da serie `s(W,t)` sobre os instantes com `n(W,t) >= 1`, com `P25` e
   `P75` por interpolacao linear tipo 7 exatamente como `RES-T-107` secao 1.3 a escreve:
   ordenados `s_(1) <= ... <= s_(m)`, `h = (m-1)p`, quantil
   `= s_(floor(h)+1) + (h - floor(h)) * (s_(floor(h)+2) - s_(floor(h)+1))`;
4. **`C2` admite `W`** sse `mediana_t [n(W,t) / passagens(W,t)] <= 0,50` (`RES-T-106` secao
   1.4), com a mediana tomada sobre **todos** os instantes da grade, inclusive os de `n = 0` —
   e assim que sai `0,000` para `W = 0,5d` na grade primaria publicada, e adotar outro
   denominador quebraria o ground truth obrigatorio;
5. **corte de `C2`** = o maior `W` admissivel. Pela propriedade 2 de `RES-T-113` secao 1.2 o
   conjunto admissivel e um prefixo, mas **isso e verificado em cada grade e nao suposto** — e
   o que N0 mede.

### 1.4 Os casos de borda, declarados antes de olhar

- **`m = 0` (`n = 0` em todos os instantes).** `Q(W)` nao existe. O `W` fica **fora** da
  ordenacao e nao pode ser argmax nem segundo. Reportado na tabela como `—`;
- **`m >= 1` e `P25 = 0`.** `Q` = infinito. Reporto o valor literalmente, o `W` **permanece
  elegivel** a argmax, e marco como anomalia (papel, secao 7). Escolho a regra que **nao** me
  protege: `0,5d` e o menor `W`, esta sempre dentro do prefixo admissivel, e portanto um
  infinito ali empurra o veredito PARA o disparo do criterio de morte;
- **guarda de `RES-T-106` secao 1.4 (`m < 3` implica `W` inadmissivel).** Ela e parte do
  criterio `C` publicado, mas o criterio de morte de T-114 nomeia **`C2`** e so ele. Reporto as
  **duas** leituras em cada grade: **(a)** admissibilidade por `C2` puro — **GOVERNANTE**,
  porque e o que o criterio de morte enuncia; **(b)** `C2` mais a guarda. Se as duas
  divergirem, a divergencia vai dita, nao escolhida;
- **`C2` reprova TODOS os sete `W` de alguma grade.** Literalmente o argmax nao seria
  admissivel e o criterio de morte nao dispararia. Declaro agora que isso **nao** conta como
  evidencia de que `C2` exerce selecao: e o caso degenerado em que `C2` nao deixa nada para
  selecionar. Reporto o veredito **literal** e o veredito **nao-degenerado** (grades sem
  admissivel algum excluidas da contagem), e o **nao-degenerado GOVERNA** — a leitura que nao
  salva a tarefa, pela regra conservadora do papel secao 0.2 e pela licao de `R-08`;
- **a guarda reprova o argmax.** Reporto o `W` e o `m` que a disparou; a leitura (a) segue
  governando o veredito e a leitura (b) aparece ao lado.

### 1.5 Criterio de sucesso, criterio de morte, rigor

- **Sucesso:** existe **pelo menos uma** das 25 grades, nao-degenerada, em que o argmax de `Q`
  sobre os sete `W` e um `W` que `C2` reprova. Uma so basta, e ela tem de vir nomeada com a
  grade, o `W`, o `Q` e a cobertura mediana que o reprovou;
- **Criterio de morte, integral de `tarefa.md`:** *"se em todas as grades medidas o argmax de
  `Q` sobre os sete `W` for admissivel por `C2`, e o segundo colocado tambem, entao `C2` nunca
  se exerce sobre a selecao no regime observado e a tarefa **falha** por medir um filtro que
  nunca filtra o que importa"*. "Todas as grades medidas" = as 25 pre-registradas no bundle e
  nenhuma outra. Se disparar, registro `falhou`, **nao** acrescento grade, **nao** troco de
  leitura para escapar, e **nao** tiro a conclusao de arquitetura que o proprio enunciado
  oferece — ela e de outro papel (Instrucoes, secao "SE O CRITERIO DE MORTE DISPARAR");
- **Rigor pretendido:** R2. Nao pode passar de R2: e replay determinista sobre uma unica
  realizacao da fila, sem replica independente do processo gerador.

### 1.6 N1 — o poder, declarado antes de rodar

- **Permutacao:** dentro de cada instante `t`, os **sete** valores `s(W,t)` sao embaralhados
  ENTRE os `W`, inclusive os ausentes (`n = 0` implica `s` nulo), o que preserva exatamente a
  marginal por instante e destroi so a associacao entre `W` e a grandeza. `n(W,t)`,
  `passagens(W,t)` e portanto `C2` **nao** sao permutados: e a estrutura de `C2` que esta sob
  teste (Instrucoes, N1);
- **`theta`** = fracao de seeds em que o argmax de `Q` cai num `W` que `C2` reprova;
- **Poder suficiente, declarado agora: `theta >= 0,10`.** Abaixo disso o teste nao tem poder, e
  "nunca cai acima do corte" no dado real nao e evidencia de nada — e a classificacao tem de
  dizer isso;
- **Seeds: 200 por grade**, acima do piso de 20 do papel secao 4. O limiar `0,10` e central e
  nao exige p99, entao o piso ja bastaria; uso 200 para que o erro binomial de `theta` por
  grade fique perto de `0,02` e nao domine a leitura. Gerador determinista `mulberry32`, seeds
  `1..200`, embaralhamento Fisher-Yates, tudo declarado antes de rodar para que a permutacao
  seja reproduzivel byte a byte;
- **Reporte:** `theta` medio `+/- sigma`, min e max sobre as 25 grades, mais o `theta` de cada
  grade.

### 1.7 Contaminacao do pre-registro, declarada e nao escondida

- As grades, os controles e o ground truth **nao** sao meus: vieram do bundle, montado por
  `agente-1`. Eu nao os escolhi e nao posso te-los escolhido vendo resultado — mas tambem nao
  reivindico o credito de te-los pre-registrado;
- Eu **ja vi**, antes de escrever isto, os numeros publicados das tres grades ja medidas
  (primaria, oito pontos, secundaria), porque eles estao no bundle como ground truth
  obrigatorio. Isso torna P1 e P2 **informadas**, nao cegas, e eu as escrevo como informadas;
- `RC-T-113` achado 2 me deu a explicacao rival **antes** de eu medir. Ela e a razao de P1
  predizer o disparo. Uma predicao que acerta porque ja conhecia a explicacao rival nao e
  evidencia a favor de nada, e digo isso agora e nao depois;
- **duas fontes deste bundle estao sob parecer `bloqueante` aberto** (`RC-T-106` contra
  `RES-T-106`, `RC-T-072` contra `RES-T-072`) e duas sob `maior` aberto (`RC-T-113`,
  `RC-T-107`). `C2` e o limiar `0,50` vem de `RES-T-106` secao 1.4, isto e, de uma entrega cujo
  veredito esta sob bloqueante. O custo: se `RC-T-106` derrubar `RES-T-106`, o objeto que T-114
  mede muda de definicao e este resultado inteiro cai junto. Declaro a dependencia; nao a
  resolvo, porque resolver parecer alheio nao e desta tarefa.

### 1.8 Congelamento

Tudo acima e o pre-registro. Ele foi escrito no arquivo e hasheado **antes** de o programa de
medicao existir. Receita exata de verificacao, conferida por mim depois de escreve-la — a
licao de `RC-T-107` achado 3, cuja receita de congelamento nao reproduzia o proprio hash:

```
sed -n '1,/^<!-- FIM-DO-PRE-REGISTRO-T-114 -->$/p' research/tarefas/T-114/outbox/resultado.md | sha256sum
```

O valor esta publicado na secao 1.9, **abaixo** da sentinela e portanto fora da regiao
hasheada. Isso e deliberado: um hash impresso dentro da propria regiao que ele autentica nao
pode ser reproduzido por receita nenhuma, que e a forma exata do defeito de `RC-T-107`
achado 3.

<!-- FIM-DO-PRE-REGISTRO-T-114 -->

### 1.9 Valor do congelamento

`sha256` do pre-registro (tudo acima da sentinela, sentinela inclusive), pela receita da secao
1.8: **`19ef4fd26e533f008bfe3adb123f5857af679318ca76239e432f8d4ddce1aa63`**.

Conferi a receita **depois** de escreve-la e **antes** de escrever o programa: naquele momento o
arquivo terminava na sentinela e `sha256sum` do arquivo inteiro devolvia o mesmo valor
(12.712 B). Como tudo o que vem abaixo esta apos a sentinela, o `sed` continua recortando
exatamente aqueles bytes.

## 2. Instrumento e ground truth (papel, secao 3)

Programa: `outbox/codigo/medir-c2-selecao.js`, `sha256`
`1a4f5859c702be0f9cdc1820b263d9e0f9e6cca53f38052e10e70ab33198c452`, 21.352 B. Saida bruta
integral: `outbox/tabelas/medicao.txt`, `sha256`
`22d5a540c6bb841bac394e0c6ba22e61628db6faade4a7adcc96a006d08ac964`, 36.708 B. Entrada:
`outbox/tabelas/cadeia_congelada.csv`, `sha256`
`af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`. Comando unico, rodado da
pasta da tarefa:

```
node outbox/codigo/medir-c2-selecao.js > outbox/tabelas/medicao.txt
```

`vazaoAsOf`, `mediana`, `horas` e `GRADE_W` sao **copia verbatim** dos "Dados transcritos 1".
`carregarCadeias`, `grade` e `main` de `replay.js` **nao** foram copiados: eles varrem
`research/tarefas/` vivo, que e leitura fora do bundle (Instrucoes, ponto 3). O programa
reextrai a cadeia do bloco `csv` das proprias Instrucoes e **aborta** se o `sha256` divergir de
`af09e376...`; nao abortou. Ele nao grava arquivo nenhum: escreve em `stdout`, e o
redirecionamento e meu. `research/ferramentas/retrospectiva.js` **nao** foi executado
(Instrucoes, ponto 3); entrou so como leitura, e e de la que vem o significado de
`media_recente_horas`, `passagens` e `vazao.gargalo`.

### 2.1 Ground truth — 68 de 68 celulas identicas

Reproduzido a partir da cadeia congelada e de mais nada, contra a grade primaria publicada:

| W (d) | `n` por instante (obtido = publicado) | cob. mediana | `A(W)` | `Q(W)` | `m` |
|--:|---|--:|--:|--:|--:|
| 0,5 * | 6/6/0/0/0 | 0,000 | 3,2 | 1,71 | 2 |
| 1 | 9/14/6/0/0 | 0,059 | 2,7 | 1,74 | 3 |
| 2 | 18/23/20/6/0 | 0,198 | 8,2 | 3,75 | 4 |
| 3 | 28/32/29/21/6 | 0,287 | 9,1 | 3,13 | 5 |
| 5 | 36/47/48/44/36 | 0,450 | 1,8 | 1,07 | 5 |
| 7 | 56/69/56/54/50 | 0,554 | 2,0 | 1,60 | 5 |
| 10 | 77/91/88/77/76 | 0,871 | 2,5 | 2,15 | 5 |

Sequencia de estados obtida: `criada / criada / criada / contexto_pendente / contexto_pendente`,
igual a publicada. **Celulas conferidas: 68. Iguais: 68. Divergentes: 0.** As 68 sao 5 estados
mais 35 valores de `n`, 7 coberturas medianas, 7 `A(W)`, 7 `Q(W)` e 7 `m`; a contagem sai do
programa, secao 0 da saida bruta.

As Instrucoes declaram que a montagem ja rodou esta verificacao e que ela passa, entao **isto
nao e corroboracao independente** — e a condicao de o resto valer, e nao evidencia a favor de
nada. Digo assim porque a propria montagem mandou dizer.

### 2.2 As grades, conferidas em codigo contra o conjunto definidor

25 grades: `G1` (6 instantes), `G2` (5), `G3` (26), `S1..S22` (5 cada). O programa testa cada
instante das 25 contra o conjunto definidor reconstruido em codigo — os 5 da grade primaria mais
os 21 da secundaria, 21 distintos porque `2026-08-20T12:00Z` a `2026-08-24T12:00Z` pertencem as
duas: **colisoes = NENHUMA**. `G2` esta contido em `G3`, como as Instrucoes ja declaravam;
repito aqui em vez de apresentar as duas como independentes.

Os oito pontos de `RES-T-047` secao 4 nao entram nessa conferencia automatica porque nao sao
instantes de uma rede de 6 h, e nenhuma das 25 os toca por construcao: todas vivem na rede
`03/09/15/21` a partir de `2026-08-20` ou em `2026-08-25`/`2026-08-26`, e os oito pontos vao de
12 a 19/ago. Declaro que essa parte da conferencia e **por argumento** e nao por codigo.

## 3. O resultado — as 25 grades

Colunas: argmax de `Q` sobre os sete `W`; segundo colocado; corte de `C2` (maior `W`
admissivel); admissibilidade do argmax pela leitura **(a)** `C2` puro (GOVERNANTE) e **(b)**
`C2` mais a guarda; `theta` do modelo nulo N1.

| grade | argmax | 2o | corte `C2` | argmax adm. (a) | 2o adm. (a) | argmax adm. (b) | `theta` N1 |
|---|--:|--:|--:|:-:|:-:|:-:|--:|
| G1 | 0,5 * | 1 | 5 | SIM | SIM | SIM | 0,245 |
| G2 | 3 | 2 | 5 | SIM | SIM | SIM | 0,280 |
| G3 | 1 | 2 | 5 | SIM | SIM | SIM | 0,320 |
| S1 | 0,5 * | 2 | 3 | SIM | SIM | SIM | 0,375 |
| S2 | 2 | 3 | 3 | SIM | SIM | SIM | 0,370 |
| S3 | 3 | 2 | 3 | SIM | SIM | SIM | 0,380 |
| S4 | 3 | 0,5 * | 3 | SIM | SIM | SIM | 0,400 |
| S5 | 0,5 * | 3 | 3 | SIM | SIM | SIM | 0,380 |
| S6 | 0,5 * | 3 | 5 | SIM | SIM | SIM | 0,265 |
| S7 | 0,5 * | 1 | 5 | SIM | SIM | SIM | 0,245 |
| S8 | 1 | 3 | 5 | SIM | SIM | SIM | 0,290 |
| S9 | 3 | 2 | 5 | SIM | SIM | SIM | 0,285 |
| S10 | 3 | 2 | 7 | SIM | SIM | SIM | 0,155 |
| S11 | 2 | 1 | 7 | SIM | SIM | SIM | 0,140 |
| S12 | 2 | 3 | 7 | SIM | SIM | SIM | 0,120 |
| S13 | 2 | 3 | 7 | SIM | SIM | SIM | 0,110 |
| S14 | 2 | 3 | 7 | SIM | SIM | SIM | 0,160 |
| S15 | 3 | 5 | 7 | SIM | SIM | SIM | 0,130 |
| S16 | 2 | 3 | 7 | SIM | SIM | **NAO** | 0,155 |
| S17 | 3 | **10** | 7 | SIM | **NAO** | SIM | 0,165 |
| S18 | 3 | **10** | 7 | SIM | **NAO** | SIM | 0,170 |
| **S19** | **10** | **7** | 5 | **NAO** | **NAO** | **NAO** | 0,270 |
| **S20** | **10** | **7** | 5 | **NAO** | **NAO** | **NAO** | 0,280 |
| S21 | 0,5 * | 5 | 5 | SIM | SIM | SIM | 0,280 |
| S22 | 0,5 * | 1 | 5 | SIM | SIM | SIM | 0,205 |

`*` marca `W = 0,5d` em toda tabela em que ele aparece (`RC-T-106` achado 3).

**Grades degeneradas (`C2` nao admite nenhum `W`): 0.** O caso de borda que o pre-registro 1.4
previu nao ocorreu, e por isso o veredito literal e o nao-degenerado coincidem.

### 3.1 O criterio de morte NAO dispara

Ele exige que **em todas** as grades o argmax **e** o segundo sejam admissiveis por `C2`.

- argmax inadmissivel por `C2`: **`S19` e `S20`** — 2 das 25;
- segundo inadmissivel por `C2`: **`S17`, `S18`, `S19`, `S20`** — 4 das 25;
- argmax inadmissivel sob a leitura (b), `C2` mais a guarda: `S16`, `S19`, `S20` — 3 das 25.

**Veredito literal (25 grades): NAO DISPARA. Veredito nao-degenerado (GOVERNANTE): NAO
DISPARA.** As duas leituras concordam, e a leitura que eu havia declarado como a que me
prejudica nao chegou a ter efeito, porque nenhuma grade foi degenerada.

Minha predicao **P1 foi falseada** — predisse que em nenhuma das 25 o argmax cairia acima do
corte, e ele caiu em duas.

### 3.2 A grade que sustenta o criterio de sucesso, nomeada com numero

O criterio de sucesso da secao 1.5 pede **uma** grade nao-degenerada em que o argmax de `Q` seja
um `W` que `C2` reprova, nomeada com grade, `W`, `Q` e cobertura.

**`S19`** — instantes `2026-08-24T15:00Z`, `2026-08-24T21:00Z`, `2026-08-25T03:00Z`,
`2026-08-25T09:00Z`, `2026-08-25T15:00Z`; gargalo `contexto_pendente` nos cinco:

| W (d) | `n` por instante | `s = media_recente_horas` | `m` | cob. mediana | `C2` | `Q` | `A` |
|--:|---|---|--:|--:|:-:|--:|--:|
| 0,5 * | 0/13/17/30/26 | —/48,2/50,5/44,2/42 | 4 | 0,133 | ok [vacuo] | 1,12 | 1,2 |
| 1 | 0/13/17/43/43 | —/48,2/50,5/45,4/45,4 | 4 | 0,133 | ok [vacuo] | 1,07 | 1,1 |
| 2 | 0/13/17/43/43 | —/48,2/50,5/45,4/45,4 | 4 | 0,133 | ok [vacuo] | 1,07 | 1,1 |
| 3 | 4/16/17/43/43 | 0,1/39,2/50,5/45,4/45,4 | 5 | 0,133 | ok | 1,16 | 505 |
| 5 | 35/46/45/64/61 | 12,4/22,5/26,4/33,8/34,6 | 5 | 0,368 | ok | 1,50 | 2,8 |
| 7 | 50/63/64/88/86 | 11/18,7/22/28,4/29,1 | 5 | 0,504 | **reprova** | 1,52 | 2,6 |
| 10 | 75/86/79/100/100 | 7,4/13,7/17,8/25/25 | 5 | 0,688 | **reprova** | **1,82** | 3,4 |

Ordem de `Q`: `10 > 7 > 5 > 3 > 0,5 > 1 > 2`. **argmax = `10d`, `Q(10d) = 1,82`, cobertura
mediana `0,688`, acima do limiar `0,50`: `C2` reprova.** Segundo = `7d`, cobertura mediana
`0,504`: tambem reprovado. Corte de `C2` = `5d`, indice 5 de 7, **a esquerda** do argmax
(indice 7). Sem `C2`, `C3` selecionaria `10d`; com `C2`, o selecionado passa a ser `5d`.
**`C2` mudou a selecao.**

**`S20`** — instantes `2026-08-24T21:00Z` a `2026-08-25T21:00Z` — repete a forma: argmax `10d`
com `Q = 1,40` e cobertura `0,688`; segundo `7d` com `Q = 1,32` e cobertura `0,542`; corte em
`5d`.

### 3.3 O que essas duas grades NAO sao

- **Nao sao dois achados.** `S19` e `S20` compartilham **4 dos 5 instantes** (`S19` sao os
  indices 19 a 23 de `G3`; `S20`, 20 a 24). Somando `S17` e `S18`, que tem o SEGUNDO
  inadmissivel, as quatro janelas cobrem os indices 17 a 24 de `G3`, isto e, os oito instantes
  contiguos de `2026-08-24T03:00Z` a `2026-08-25T21:00Z`. **E um episodio, nao quatro
  medicoes.** Reporto a familia como as Instrucoes exigem: janelas DISTINTAS com argmax
  inadmissivel = 2; episodios distintos = **1**;
- **Nao sobrevivem a mudanca de escala.** `G3` contem todos os oito instantes do episodio, e o
  argmax de `G3` e `1d`, admissivel, com corte em `5d`. O efeito existe na janela de 5
  instantes e desaparece na de 26. E limitacao real, nao detalhe: a cardinalidade 5 foi
  escolhida por comparabilidade com a grade primaria, nao porque seja a escala certa;
- **Nao sao margem larga.** Em `S19` o argmax vence o segundo por `1,82` contra `1,52` (razao
  `1,197`) e o terceiro por `1,82` contra `1,50` (razao `1,213`); em `S20`, por `1,40` contra
  `1,32` (razao `1,061`). Para comparacao, na grade primaria publicada o argmax vence o segundo
  por `3,75` contra `3,13` (razao `1,198`) — mesma ordem de razao. Mas os `Q` de `S19` e `S20`
  vivem todos entre `1,00` e `1,82`: quase nao ha dispersao a ordenar, porque a serie `s` esta
  quase plana em todo `W`.

## 4. N0 — o controle de estrutura, dedutivo

| medida | resultado |
|---|---|
| conjunto admissivel e prefixo dos `W` ordenados | **25 de 25** |
| cobertura nao-decrescente em `W`, instante a instante | **25 de 25**, em todos os instantes |
| cobertura mediana nao-decrescente em `W` | **25 de 25** |
| corte de `C2` a direita do argmax (por indice) | **23 de 25** — falha exatamente em `S19` e `S20` |

A monotonia da cobertura em `W` foi **verificada** e nao suposta, como as Instrucoes exigem: vale
em todas as celulas de todas as grades, e portanto a propriedade 2 de `RES-T-113` secao 1.2 se
sustenta no dado novo.

**E isto e o que decide a leitura do resultado.** `RC-T-113` achado 2 diz que `L3 = identica`
sai de duas monotonias em sentidos opostos: `C2` corta um sufixo, e `Q` tem argmax em `W`
pequeno. A primeira metade continua verdadeira em 25 de 25. A segunda — argmax em `W` pequeno —
**falha em 2 de 25**, e e so por isso que existe resultado. O achado desta tarefa nao e que a
explicacao rival esteja errada; e que ela **nao e uma necessidade**, porque a segunda monotonia
nao e monotonia nenhuma, e sim uma regularidade empirica que quebra.

## 5. N1 — o modelo nulo, e o poder

Permutacao dos sete `s(W,t)` entre os `W` dentro de cada instante, com `n`, `passagens` e
portanto `C2` mantidos reais; 200 seeds por grade, `mulberry32`, seeds `1..200`, Fisher-Yates.

- **`theta` medio = `0,2470`; `sigma` = `0,0899`; min = `0,110` (`S13`); max = `0,400`
  (`S4`)**, sobre as 25 grades;
- limiar de poder pre-registrado: `theta >= 0,100`. **Atingido** — e atingido em todas as 25
  grades individualmente, ja que o minimo e `0,110`.

O teste tem poder: sob o nulo o argmax cai acima do corte em cerca de um quarto das
realizacoes, logo "nao cair" no dado real seria informativo. **Mas a leitura que esse poder
autoriza e a oposta da que parece.** A fracao observada no dado real e `2/25 = 0,080` para o
argmax e `4/25 = 0,160` para o segundo; a esperada sob o nulo e `0,247`. O dado real poe o
argmax acima do corte **menos** vezes do que o acaso poria.

Isto e, a associacao real entre `W` e a grandeza `s` empurra o argmax para `W` pequeno **mais**
do que o embaralhamento — que e exatamente a segunda metade de `RC-T-113` achado 2, agora medida
contra um nulo em vez de suposta. Minha predicao **P4 foi falseada** (predisse `theta < 0,10`,
medi `0,247`), e o falseamento **fortalece** a explicacao rival em vez de enfraquece-la. Registro
assim, e nao ao contrario.

**Advertencia sobre `2/25`.** As 25 grades **nao** sao independentes: 22 sao janelas deslizantes
com 4 de 5 instantes em comum com as vizinhas, e `G2` esta contido em `G3`. `2/25` **nao e uma
taxa** e nao pode ser comparado a `0,247` como se fosse proporcao amostral. A comparacao acima e
indicativa, nao um teste; nao computo `p`-valor, porque nao existe denominador honesto aqui.

## 6. Os controles do papel secao 4 que NAO se aplicam

Shuffle, jitter `sigma = 0,1` e sensibilidade a binning **nao se aplicam**: nao ha medicao de
dependencia nesta tarefa — nem correlacao, nem informacao mutua, nem `R2`, nem qui-quadrado.
Digo isso em vez de omitir, como as Instrucoes exigem. O unico controle estocastico e N1, e ele
e de permutacao de rotulo, nao de dependencia.

## 7. Anomalias, reportadas antes de interpretar (papel, secao 7)

### 7.1 `C2` admite janela literalmente vazia — `OP-450` reproduzida e agravada

Em **19 das 25 grades** existe ao menos um `W` que `C2` admite tendo `n = 0` em algum instante.
O caso extremo e `S15` (`2026-08-23T15:00Z` a `2026-08-24T15:00Z`): `W = 0,5d` e `W = 1d` tem
`n = 0` nos **cinco** instantes, cobertura mediana `0,000`, e `C2` os **admite**. Com `m = 0`,
`Q` nao existe e o pre-registro 1.4 os tira da ordenacao — mas foi o **meu pre-registro** que os
tirou, nao `C2`. `C2` deu nota maxima a duas janelas sem um unico dado.

Isso e mais forte do que `OP-450` mede: la o caso era `n = 0` em 3 de 5 instantes; aqui e 5 de 5.
**Nao proponho o conserto** (um `C2` de duas caudas), porque as Instrucoes o proibem
explicitamente e `OP-450` ja esta na fila.

### 7.2 O argmax positivo esta a menos de um decimo do quarto colocado

Em `S19` os sete `Q` sao `1,82 / 1,52 / 1,50 / 1,16 / 1,12 / 1,07 / 1,07`; em `S20`,
`1,40 / 1,32 / 1,31 / 1,12 / 1,06 / 1,06 / 1,00`. Em `S20`, `W = 1` e `W = 2` tem `Q` identico a
`1,06` e sao separados so pelo desempate. O resultado da secao 3.2 e real pela definicao
pre-registrada, mas a distancia entre "o argmax e inadmissivel" e "o argmax e `5d` e
admissivel" e da ordem de `0,3` em `Q` num intervalo total de `0,8`.

**O teste que distingue bug de fenomeno:** perturbar `s` na ordem do proprio arredondamento de
`horas` (`0,05 h`) e ver se o argmax de `S19` e `S20` sobrevive. **Nao fiz esse teste** — ele nao
esta pre-registrado, e acrescenta-lo agora seria escolher instrumento depois de ver resultado.
Registro como o teste que falta, e nao como teste feito.

### 7.3 `A(W)` explode onde `Q` nao se move — a candidata funcionando como projetada

Em `S17`, `S18` e `S19`, `A(3d) = 505` enquanto `Q(3d)` vale `5,30`, `4,78` e `1,16`. O `505`
sai inteiro de um unico minimo, `s = 0,1 h`, no instante `2026-08-24T15:00Z`. Em `S16`,
`A(2d) = 482` com `m = 2`. E a insensibilidade ao minimo que `RES-T-107` secao 1.3 anunciou,
observada num regime novo — e reporto como observacao, nao como confirmacao: `Q` foi construida
com essa propriedade **por definicao**, entao ve-la nao acrescenta evidencia sobre `Q`.

### 7.4 `Q` nunca foi infinito

`P25 = 0` nao ocorreu em nenhuma das 25 grades nem em nenhuma das 5.000 permutacoes de N1. O
caso de borda do pre-registro 1.4 ficou sem uso, e digo isso para que ninguem o leia como se
tivesse sido exercido.

### 7.5 O episodio positivo coincide com uma inundacao da fila

Nos oito instantes de `2026-08-24T03:00Z` a `2026-08-25T21:00Z`, `s(3d,t)` vai de `0,1 h` a
`50,5 h` e `n(10d,t)` vai de 75 a 100. E um surto, nao um regime estacionario. **O que
distinguiria bug de fenomeno:** o mesmo surto deveria produzir o mesmo efeito em outro periodo
de inundacao da fila — e o dado congelado tem exatamente um. Nao ha como distinguir aqui, e essa
e a limitacao 1 da secao 10.

## 8. O que a medicao NAO autoriza a concluir

- **Nao autoriza dizer que `C2` precisa continuar existindo separado.** Mede que existe um
  episodio, num regime de surto, numa escala de 5 instantes, em que `C2` mudaria a selecao de
  `10d` para `5d`. Se essa mudanca e desejavel e decisao de arquitetura, e ela e de outro papel;
- **Nao autoriza a conclusao que o proprio criterio de morte oferece** — embutir a
  admissibilidade em `Q` —, porque o criterio nao disparou; e mesmo se tivesse disparado, as
  Instrucoes proibem tirar essa conclusao aqui;
- **Nao e evidencia contra a explicacao estrutural de `RC-T-113` achado 2.** `R-13`, retratado
  em 06/jun, mede que uma formula sobreviveu a cinco predicoes cegas fora da amostra com erro
  zero e ainda assim era identidade formal vazia: *"nenhum controle estatistico pega erro
  semantico"*. T-114 e inteiramente um argumento fora da amostra. O que ela mostra e mais
  modesto e mais util: a explicacao rival tem uma metade **dedutiva** (`C2` corta sufixo — 25 de
  25) e uma metade **empirica** (argmax em `W` pequeno — falha em 2 de 25). Separar as duas e o
  resultado; refutar a explicacao nao e;
- **Nao autoriza tratar `2/25` como taxa** (secao 5), nem `S19` e `S20` como dois casos
  independentes (secao 3.3);
- **`C-043`, confirmado, com `RC-C-043` achado 3 aberto**, anota que *"a extensao de `x = 10^9`
  decide o sinal e nao foi declarada como criterio previo"*. Aqui a extensao para novos
  instantes e o instrumento, e as grades foram fechadas no bundle **antes** de qualquer numero.
  Nao acrescentei nem removi grade: as 25 medidas sao as 25 pre-registradas.

## 9. Classificacao (papel, secao 8)

- **Estado de execucao: `passou`.** O criterio de sucesso pre-registrado na secao 1.5 — existir
  ao menos uma grade nao-degenerada em que o argmax de `Q` seja reprovado por `C2` — foi
  satisfeito por `S19` e `S20`. `passou` significa **apenas** que a execucao satisfez o criterio
  pre-registrado: nao e hipotese provada nem claim confirmado;
- **Criterio de morte: NAO disparou** (secao 3.1), sob as duas leituras declaradas;
- **Rigor alcancado: R2**, o pretendido. Nao sobe: e replay determinista sobre uma unica
  realizacao da fila, com um unico episodio sustentando o resultado positivo;
- **Predicoes, contadas honestamente: 2 de 4.** `P1` **falseada** (predisse nenhuma grade, medi
  duas); `P2` **acertada no conteudo e errada no quantificador** — o corte fica em `5d` em 11
  das 25, `7d` em 9 e `3d` em 5, logo `5d` e a moda mas **nao** e "a maioria" como escrevi, e
  nao reescrevo a predicao para consertar isso; `P3` **acertada** (19 das 25 tem admissao
  vacua); `P4` **falseada** (predisse `theta < 0,10`, medi `0,247`). Conto `P2` e `P3` como
  acertadas e `P1` e `P4` como falseadas.

## 10. Limitacoes e o que ficou fora do escopo

1. **Um episodio.** Todo o resultado positivo vem de oito instantes contiguos de um surto de
   fila. Nao ha replica, e o dado congelado nao contem outro surto comparavel;
2. **Escala.** O efeito vive em janelas de 5 instantes e desaparece em `G3`, de 26. A
   cardinalidade 5 veio de comparabilidade com a grade primaria, nao de teoria;
3. **Fim do dado.** A cadeia termina em `2026-08-26T14:05:36.457Z`. `G1` tem 6 instantes e `G3`
   para em `2026-08-26T09:00Z` por isso. Nenhuma janela de 5 alcanca 26/ago inteiro;
4. **Dependencia de fontes sob parecer aberto.** `C2`, o limiar `0,50` e a guarda vem de
   `RES-T-106`, sob `RC-T-106` **bloqueante** e aberto; `Q` vem de `RES-T-107`, sob `RC-T-107`
   `maior` e aberto; a leitura `L3` vem de `RES-T-113`, sob `RC-T-113` `maior` e aberto; `A` e a
   serie dos oito pontos vem de `RES-T-072`, sob `RC-T-072` **bloqueante** e aberto. Se qualquer
   um desses pareceres derrubar a definicao que empresta, este resultado cai junto. Declarado na
   secao 1.7 antes de medir, e repetido aqui;
5. **Fora do escopo por proibicao das Instrucoes:** propor conserto de `C2` (secao 7.1), decidir
   entre `C2` separado e `C2` embutido em `Q` (secao 8), tocar `janelaRecenteDias`, editar
   `retrospectiva.js`, promover claim;
6. **Nao medido:** a interacao com a proposta irma de `PROP-T-107` — invariancia de `Q` a troca
   de forma de `RC-T-072` —, que varia a GRANDEZA `s` enquanto esta varia os INSTANTES. As duas
   juntas cobririam os dois eixos; sozinha, esta cobre um;
7. **Nao medido:** a robustez do argmax de `S19` e `S20` a perturbacao da ordem do
   arredondamento (secao 7.2).

## 11. Transferencia (papel, secao 8)

**A estrutura abstrata deste resultado se aplica a outra frente? SIM.**

- **Estrutura abstrata:** quando um criterio composto e "filtro puro `F` seguido de selecao `S`
  sobre o sobrevivente", a afirmacao "`F` nunca muda a escolha de `S`" pode ter **duas** causas
  logicamente distintas: (i) `F` e `S` sao monotonos em sentidos opostos sobre o mesmo eixo, e
  ai a coincidencia e **dedutiva** e nenhum dado pode fasea-la; ou (ii) a monotonia de `S` e
  apenas **regularidade empirica** do regime observado. O teste que separa as duas e procurar
  deliberadamente um regime em que a monotonia empirica quebre — nao acumular concordancia em
  regimes onde ela vale, porque isso mede (i), que ja se sabia;
- **Frentes candidatas neste projeto:** qualquer criterio de aceitacao em cascata com portao
  monotono seguido de maximizador. Duas concretas: o piso `C1` (`mediana_t n(W,t) >= 10`)
  seguido de `C3`, que tem exatamente a mesma forma que `C2` seguido de `C3` e nunca foi testado
  assim; e o portao `artefatoOutboxConcluida` seguido da escolha de fonte na montagem;
- **Custo real de testar:** baixo para `C1` mais `C3` — o instrumento e o desta tarefa, as
  grades ja estao pre-registradas, e a medicao inteira roda em segundos sobre a cadeia
  congelada. Alto para o portao de montagem, que exigiria a serie temporal do estado das tarefas
  produtoras, dado que nao existe;
- **Risco de falsa analogia: alto.** `C1` e `C2` sao ambos monotonos em `W`, mas em sentidos
  **opostos**: `C1` exige `n` grande e `C2` exige cobertura pequena, entao `C1` corta um
  **prefixo** e nao um sufixo. A conclusao "portao monotono mais maximizador raramente
  interagem" nao transfere sem refazer a analise de direcao. **Transferencia gera hipotese, nao
  prova.**

## 12. Preflight

`npm run research:preflight` rodado antes de encerrar a rodada. Saida:
`[RESEARCH] PASSOU: 4109 documentos, 4109 IDs`. **Passou**, e nada nesta entrega precisou de
conserto por causa dele.

**Desvio de fluxo declarado (`OP-446`).** A claim lease de T-114 tem TTL de 300 s na aquisicao
do despertar e o `renew` de `lease.js` a estende so por 30 s (medido: `acquire` devolveu
`createdAt 2026-08-26T15:04:12.323Z` e `expiresAt 2026-08-26T15:04:42.323Z`). A execucao desta
tarefa levou mais que isso, e a lease `5c61245f-...` **expirou** durante a escrita da entrega:
`lease.js renew` devolveu `[LEASE_EXPIRED]`. Readquiri com `lease.js acquire --owner agente-3`,
sem que nenhum outro ator tivesse tomado a tarefa (`inspect` mostrava `owner: agente-3` e a
tarefa seguia `reivindicada`). A expiracao **nao** invalida nenhuma medicao — a medicao e
determinista sobre a cadeia congelada e o programa nao toca a lease —, mas invalida a transicao,
que e o que as Instrucoes ponto 7 anteciparam. Registro em vez de silenciar, e nao abro
duplicata: `OP-446` ja mede exatamente isto.

## 13. O que este resultado NAO afirma

- nao afirma que `C2` deva permanecer no criterio `C`;
- nao afirma que `C2` deva ser embutido em `Q`;
- nao afirma que `RC-T-113` achado 2 esteja errado — mede que a metade empirica dele quebra em
  2 de 25 grades e que a metade dedutiva vale em 25 de 25;
- nao afirma que `W = 10d` seja a janela certa em regime de surto: `Q(10d) = 1,82` num intervalo
  em que todos os sete `Q` cabem entre `1,00` e `1,82`;
- nao afirma nada sobre instantes posteriores a `2026-08-26T14:05:36.457Z`, que nao existem no
  dado congelado;
- nao promove claim, nao integra a propria entrega e nao emite decisao de arquitetura.
