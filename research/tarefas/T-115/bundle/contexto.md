---
id: bundle:cb5abbb4-719d-4b76-9e13-85b1eb5171fa:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:cb5abbb4-719d-4b76-9e13-85b1eb5171fa
---

# Contexto — T-115

## research/tarefas/T-114/outbox/resultado.md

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

## research/tarefas/T-114/outbox/tabelas/medicao.txt

# T-114 — saida bruta de medir-c2-selecao.js

cadeia congelada: 1296 linhas, 57505 B, 114 tarefas, sha256 af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919 (CONFERIDO contra o valor das Instrucoes)

## 0. GROUND TRUTH — grade primaria ja publicada, celula a celula

estados por instante obtidos: criada / criada / criada / contexto_pendente / contexto_pendente
estados por instante publicados: criada / criada / criada / contexto_pendente / contexto_pendente

| W (d) | n por instante (obtido) | n publicado | cob. med. obtida | publicada | A obtido | publicado | Q obtido | publicado | m obtido | publicado |
|--:|---|---|--:|--:|--:|--:|--:|--:|--:|--:|
| 0.5 | 6/6/0/0/0 | 6/6/0/0/0 | 0.000 | 0.000 | 3.2 | 3.2 | 1.71 | 1.71 | 2 | 2 |
| 1 | 9/14/6/0/0 | 9/14/6/0/0 | 0.059 | 0.059 | 2.7 | 2.7 | 1.74 | 1.74 | 3 | 3 |
| 2 | 18/23/20/6/0 | 18/23/20/6/0 | 0.198 | 0.198 | 8.2 | 8.2 | 3.75 | 3.75 | 4 | 4 |
| 3 | 28/32/29/21/6 | 28/32/29/21/6 | 0.287 | 0.287 | 9.1 | 9.1 | 3.13 | 3.13 | 5 | 5 |
| 5 | 36/47/48/44/36 | 36/47/48/44/36 | 0.450 | 0.450 | 1.8 | 1.8 | 1.07 | 1.07 | 5 | 5 |
| 7 | 56/69/56/54/50 | 56/69/56/54/50 | 0.554 | 0.554 | 2 | 2 | 1.60 | 1.60 | 5 | 5 |
| 10 | 77/91/88/77/76 | 77/91/88/77/76 | 0.871 | 0.871 | 2.5 | 2.5 | 2.15 | 2.15 | 5 | 5 |

**celulas conferidas: 68 | iguais: 68 | divergentes: 0**

## 1. Conferencia das grades contra o conjunto definidor

grades: 25 | G1 6 | G2 5 | G3 26 | S1..S22 de 5 cada
instantes definidores testados (grade primaria + secundaria): 21
colisoes: NENHUMA
G2 contido em G3: SIM (declarado nas Instrucoes)

## 2. Por grade

### G1 — 6 instantes: 2026-08-25T06:00:00Z .. 2026-08-26T12:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 43/28/0/2/8/12 | 45.4/43.2/—/5.9/10.1/11.2 | 5 | 0.064 | ok [vacuo] | ok | 4.28 | 7.7 |
| 1 | 43/43/43/30/8/14 | 45.4/45.4/45.4/40.7/10.1/10.4 | 6 | 0.235 | ok | ok | 2.53 | 4.5 |
| 2 | 43/43/43/45/51/57 | 45.4/45.4/45.4/43.6/39.9/36.8 | 6 | 0.303 | ok | ok | 1.11 | 1.2 |
| 3 | 43/43/43/45/51/57 | 45.4/45.4/45.4/43.6/39.9/36.8 | 6 | 0.303 | ok | ok | 1.11 | 1.2 |
| 5 | 67/64/58/56/58/63 | 33/33.8/35.6/36.3/36.2/34.2 | 6 | 0.386 | ok | ok | 1.06 | 1.1 |
| 7 | 90/87/85/84/88/93 | 27.8/28.8/29.4/29.9/28.5/27.2 | 6 | 0.576 | reprova | ok | 1.05 | 1.1 |
| 10 | 100/100/100/101/105/111 | 25/25/25/24.9/24.6/23.9 | 6 | 0.688 | reprova | ok | 1.01 | 1 |

ordem de Q (desc, empate: W menor): 0.5 > 1 > 2 > 3 > 5 > 7 > 10
argmax = 0.5 (indice 1/7) | segundo = 1 | corte de C2 = 5 (indice 5/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.245

### G2 — 5 instantes: 2026-08-20T15:00:00Z .. 2026-08-24T15:00:00Z

gargalo por instante: criada / criada / criada / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 7/5/0/0/0 | 0.7/1/—/—/— | 2 | 0.000 | ok [vacuo] | reprova | 1.19 | 1.4 |
| 1 | 12/13/4/0/0 | 1/1.4/3.2/—/— | 3 | 0.040 | ok [vacuo] | ok | 1.92 | 3.2 |
| 2 | 19/25/17/4/0 | 3.9/1.2/1.8/0.1/— | 4 | 0.168 | ok [vacuo] | ok | 2.51 | 39 |
| 3 | 31/32/29/18/4 | 12.4/2.9/1.5/8.8/0.1 | 5 | 0.287 | ok | ok | 5.87 | 124 |
| 5 | 39/48/48/43/35 | 14.3/11.1/8.7/12.8/12.4 | 5 | 0.475 | ok | ok | 1.15 | 1.6 |
| 7 | 59/70/56/53/50 | 19.8/16/10.5/10.4/11 | 5 | 0.554 | reprova | ok | 1.52 | 1.9 |
| 10 | 80/93/88/77/75 | 17.1/14.9/15.7/7.2/7.4 | 5 | 0.871 | reprova | ok | 2.12 | 2.4 |

ordem de Q (desc, empate: W menor): 3 > 2 > 10 > 1 > 7 > 0.5 > 5
argmax = 3 (indice 4/7) | segundo = 2 | corte de C2 = 5 (indice 5/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.280

### G3 — 26 instantes: 2026-08-20T03:00:00Z .. 2026-08-26T09:00:00Z

gargalo por instante: criada / criada / criada / criada / criada / criada / criada / criada / criada / criada / criada / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 5/8/7/7/8/7/5/3/4/3/0/0/0/0/0/0/0/0/0/13/17/30/26/0/4/9 | 1.4/0.9/0.7/1.1/1.6/1.5/1/1.3/3.2/4/—/—/—/—/—/—/—/—/—/48.2/50.5/44.2/42/—/8/10.5 | 16 | 0.035 | ok [vacuo] | ok | 14.70 | 72.1 |
| 1 | 6/9/12/15/15/14/13/10/9/6/4/3/0/0/0/0/0/0/0/13/17/43/43/30/30/9 | 1.2/1/1/1/1.2/1.3/1.4/1.4/2/2.7/3.2/0.1/—/—/—/—/—/—/—/48.2/50.5/45.4/45.4/44.2/37.5/10.5 | 19 | 0.095 | ok [vacuo] | ok | 34.04 | 505 |
| 2 | 18/20/19/20/21/23/25/25/24/20/17/13/9/7/4/3/0/0/0/13/17/43/43/43/47/52 | 10.3/4.9/3.9/3.4/1.2/1.2/1.2/1.2/1.5/1.7/1.8/8.8/7.4/9.5/0.1/0.1/—/—/—/48.2/50.5/45.4/45.4/45.4/42.2/39.4 | 23 | 0.236 | ok [vacuo] | ok | 30.22 | 505 |
| 3 | 25/28/31/35/33/34/32/30/30/29/29/33/28/21/18/13/9/7/4/16/17/43/43/43/47/52 | 16.6/13.7/12.4/11.2/6.1/3.4/2.9/2.8/1.4/1.5/1.5/12.4/11.8/10/8.8/8.8/7.4/9.5/0.1/39.2/50.5/45.4/45.4/45.4/42.2/39.4 | 26 | 0.292 | ok | ok | 8.23 | 505 |
| 5 | 37/36/39/43/45/47/48/48/49/48/48/50/47/45/43/41/38/37/35/46/45/64/61/56/56/59 | 15.6/15.4/14.3/13.1/12.4/11.7/11.1/10.5/9.2/8.7/8.7/11/11.7/12.2/12.8/13.4/13.2/12.7/12.4/22.5/26.4/33.8/34.6/36.9/36.6/35.8 | 26 | 0.428 | ok | ok | 1.78 | 4.2 |
| 7 | 52/56/59/63/66/69/70/69/61/56/56/57/55/54/53/52/51/50/50/63/64/88/86/84/85/89 | 22.4/20.8/19.8/18.6/17.5/16.8/16/15.1/10.1/10.5/10.5/9.7/10/10.2/10.4/10.6/10.8/11/11/18.7/22/28.4/29.1/29.8/29.2/28.3 | 26 | 0.554 | reprova | ok | 2.06 | 3.1 |
| 10 | 73/77/80/84/88/91/93/94/97/88/88/88/77/77/77/77/76/76/75/86/79/100/100/100/102/106 | 18.6/17.7/17.1/16.3/15.7/15.2/14.9/14.7/14.4/15.7/15.7/6.3/7.2/7.2/7.2/7.2/7.3/7.3/7.4/13.7/17.8/25/25/25/24.8/24.5 | 26 | 0.704 | reprova | ok | 2.43 | 4 |

ordem de Q (desc, empate: W menor): 1 > 2 > 0.5 > 3 > 10 > 7 > 5
argmax = 1 (indice 2/7) | segundo = 2 | corte de C2 = 5 (indice 5/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.320

### S1 — 5 instantes: 2026-08-20T03:00:00Z .. 2026-08-21T03:00:00Z

gargalo por instante: criada / criada / criada / criada / criada

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 5/8/7/7/8 | 1.4/0.9/0.7/1.1/1.6 | 5 | 0.087 | ok | ok | 1.56 | 2.3 |
| 1 | 6/9/12/15/15 | 1.2/1/1/1/1.2 | 5 | 0.150 | ok | ok | 1.20 | 1.2 |
| 2 | 18/20/19/20/21 | 10.3/4.9/3.9/3.4/1.2 | 5 | 0.239 | ok | ok | 1.44 | 8.6 |
| 3 | 25/28/31/35/33 | 16.6/13.7/12.4/11.2/6.1 | 5 | 0.375 | ok | ok | 1.22 | 2.7 |
| 5 | 37/36/39/43/45 | 15.6/15.4/14.3/13.1/12.4 | 5 | 0.506 | reprova | ok | 1.18 | 1.3 |
| 7 | 52/56/59/63/66 | 22.4/20.8/19.8/18.6/17.5 | 5 | 0.738 | reprova | ok | 1.12 | 1.3 |
| 10 | 73/77/80/84/88 | 18.6/17.7/17.1/16.3/15.7 | 5 | 1.000 | reprova | ok | 1.09 | 1.2 |

ordem de Q (desc, empate: W menor): 0.5 > 2 > 3 > 1 > 5 > 7 > 10
argmax = 0.5 (indice 1/7) | segundo = 2 | corte de C2 = 3 (indice 4/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.375

### S2 — 5 instantes: 2026-08-20T09:00:00Z .. 2026-08-21T09:00:00Z

gargalo por instante: criada / criada / criada / criada / criada

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 8/7/7/8/7 | 0.9/0.7/1.1/1.6/1.5 | 5 | 0.087 | ok | ok | 1.67 | 2.3 |
| 1 | 9/12/15/15/14 | 1/1/1/1.2/1.3 | 5 | 0.154 | ok | ok | 1.20 | 1.3 |
| 2 | 20/19/20/21/23 | 4.9/3.9/3.4/1.2/1.2 | 5 | 0.239 | ok | ok | 3.25 | 4.1 |
| 3 | 28/31/35/33/34 | 13.7/12.4/11.2/6.1/3.4 | 5 | 0.375 | ok | ok | 2.03 | 4 |
| 5 | 36/39/43/45/47 | 15.4/14.3/13.1/12.4/11.7 | 5 | 0.506 | reprova | ok | 1.15 | 1.3 |
| 7 | 56/59/63/66/69 | 20.8/19.8/18.6/17.5/16.8 | 5 | 0.741 | reprova | ok | 1.13 | 1.2 |
| 10 | 77/80/84/88/91 | 17.7/17.1/16.3/15.7/15.2 | 5 | 1.000 | reprova | ok | 1.09 | 1.2 |

ordem de Q (desc, empate: W menor): 2 > 3 > 0.5 > 1 > 5 > 7 > 10
argmax = 2 (indice 3/7) | segundo = 3 | corte de C2 = 3 (indice 4/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.370

### S3 — 5 instantes: 2026-08-20T15:00:00Z .. 2026-08-21T15:00:00Z

gargalo por instante: criada / criada / criada / criada / criada

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 7/7/8/7/5 | 0.7/1.1/1.6/1.5/1 | 5 | 0.082 | ok | ok | 1.50 | 2.3 |
| 1 | 12/15/15/14/13 | 1/1/1.2/1.3/1.4 | 5 | 0.154 | ok | ok | 1.30 | 1.4 |
| 2 | 19/20/21/23/25 | 3.9/3.4/1.2/1.2/1.2 | 5 | 0.239 | ok | ok | 2.83 | 3.3 |
| 3 | 31/35/33/34/32 | 12.4/11.2/6.1/3.4/2.9 | 5 | 0.375 | ok | ok | 3.29 | 4.3 |
| 5 | 39/43/45/47/48 | 14.3/13.1/12.4/11.7/11.1 | 5 | 0.511 | reprova | ok | 1.12 | 1.3 |
| 7 | 59/63/66/69/70 | 19.8/18.6/17.5/16.8/16 | 5 | 0.750 | reprova | ok | 1.11 | 1.2 |
| 10 | 80/84/88/91/93 | 17.1/16.3/15.7/15.2/14.9 | 5 | 1.000 | reprova | ok | 1.07 | 1.1 |

ordem de Q (desc, empate: W menor): 3 > 2 > 0.5 > 1 > 5 > 7 > 10
argmax = 3 (indice 4/7) | segundo = 2 | corte de C2 = 3 (indice 4/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.380

### S4 — 5 instantes: 2026-08-20T21:00:00Z .. 2026-08-21T21:00:00Z

gargalo por instante: criada / criada / criada / criada / criada

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 7/8/7/5/3 | 1.1/1.6/1.5/1/1.3 | 5 | 0.077 | ok | ok | 1.36 | 1.6 |
| 1 | 15/15/14/13/10 | 1/1.2/1.3/1.4/1.4 | 5 | 0.154 | ok | ok | 1.17 | 1.4 |
| 2 | 20/21/23/25/25 | 3.4/1.2/1.2/1.2/1.2 | 5 | 0.253 | ok | ok | 1.00 | 2.8 |
| 3 | 35/33/34/32/30 | 11.2/6.1/3.4/2.9/2.8 | 5 | 0.374 | ok | ok | 2.10 | 4 |
| 5 | 43/45/47/48/48 | 13.1/12.4/11.7/11.1/10.5 | 5 | 0.511 | reprova | ok | 1.12 | 1.2 |
| 7 | 63/66/69/70/69 | 18.6/17.5/16.8/16/15.1 | 5 | 0.750 | reprova | ok | 1.09 | 1.2 |
| 10 | 84/88/91/93/94 | 16.3/15.7/15.2/14.9/14.7 | 5 | 1.000 | reprova | ok | 1.05 | 1.1 |

ordem de Q (desc, empate: W menor): 3 > 0.5 > 1 > 5 > 7 > 10 > 2
argmax = 3 (indice 4/7) | segundo = 0.5 | corte de C2 = 3 (indice 4/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.400

### S5 — 5 instantes: 2026-08-21T03:00:00Z .. 2026-08-22T03:00:00Z

gargalo por instante: criada / criada / criada / criada / criada

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 8/7/5/3/4 | 1.6/1.5/1/1.3/3.2 | 5 | 0.054 | ok | ok | 1.23 | 3.2 |
| 1 | 15/14/13/10/9 | 1.2/1.3/1.4/1.4/2 | 5 | 0.140 | ok | ok | 1.08 | 1.7 |
| 2 | 21/23/25/25/24 | 1.2/1.2/1.2/1.2/1.5 | 5 | 0.253 | ok | ok | 1.00 | 1.3 |
| 3 | 33/34/32/30/30 | 6.1/3.4/2.9/2.8/1.4 | 5 | 0.344 | ok | ok | 1.21 | 4.4 |
| 5 | 45/47/48/48/49 | 12.4/11.7/11.1/10.5/9.2 | 5 | 0.511 | reprova | ok | 1.11 | 1.3 |
| 7 | 66/69/70/69/61 | 17.5/16.8/16/15.1/10.1 | 5 | 0.750 | reprova | ok | 1.11 | 1.7 |
| 10 | 88/91/93/94/97 | 15.7/15.2/14.9/14.7/14.4 | 5 | 1.000 | reprova | ok | 1.03 | 1.1 |

ordem de Q (desc, empate: W menor): 0.5 > 3 > 5 > 7 > 1 > 10 > 2
argmax = 0.5 (indice 1/7) | segundo = 3 | corte de C2 = 3 (indice 4/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.380

### S6 — 5 instantes: 2026-08-21T09:00:00Z .. 2026-08-22T09:00:00Z

gargalo por instante: criada / criada / criada / criada / criada

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 7/5/3/4/3 | 1.5/1/1.3/3.2/4 | 5 | 0.040 | ok | ok | 2.46 | 4 |
| 1 | 14/13/10/9/6 | 1.3/1.4/1.4/2/2.7 | 5 | 0.101 | ok | ok | 1.43 | 2.1 |
| 2 | 23/25/25/24/20 | 1.2/1.2/1.2/1.5/1.7 | 5 | 0.253 | ok | ok | 1.25 | 1.4 |
| 3 | 34/32/30/30/29 | 3.4/2.9/2.8/1.4/1.5 | 5 | 0.303 | ok | ok | 1.93 | 2.4 |
| 5 | 47/48/48/49/48 | 11.7/11.1/10.5/9.2/8.7 | 5 | 0.485 | ok | ok | 1.21 | 1.3 |
| 7 | 69/70/69/61/56 | 16.8/16/15.1/10.1/10.5 | 5 | 0.697 | reprova | ok | 1.52 | 1.7 |
| 10 | 91/93/94/97/88 | 15.2/14.9/14.7/14.4/15.7 | 5 | 0.960 | reprova | ok | 1.03 | 1.1 |

ordem de Q (desc, empate: W menor): 0.5 > 3 > 7 > 1 > 2 > 5 > 10
argmax = 0.5 (indice 1/7) | segundo = 3 | corte de C2 = 5 (indice 5/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.265

### S7 — 5 instantes: 2026-08-21T15:00:00Z .. 2026-08-22T15:00:00Z

gargalo por instante: criada / criada / criada / criada / criada

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 5/3/4/3/0 | 1/1.3/3.2/4/— | 4 | 0.030 | ok [vacuo] | ok | 2.78 | 4 |
| 1 | 13/10/9/6/4 | 1.4/1.4/2/2.7/3.2 | 5 | 0.089 | ok | ok | 1.93 | 2.3 |
| 2 | 25/25/24/20/17 | 1.2/1.2/1.5/1.7/1.8 | 5 | 0.238 | ok | ok | 1.42 | 1.5 |
| 3 | 32/30/30/29/29 | 2.9/2.8/1.4/1.5/1.5 | 5 | 0.297 | ok | ok | 1.87 | 2.1 |
| 5 | 48/48/49/48/48 | 11.1/10.5/9.2/8.7/8.7 | 5 | 0.485 | ok | ok | 1.21 | 1.3 |
| 7 | 70/69/61/56/56 | 16/15.1/10.1/10.5/10.5 | 5 | 0.604 | reprova | ok | 1.44 | 1.6 |
| 10 | 93/94/97/88/88 | 14.9/14.7/14.4/15.7/15.7 | 5 | 0.949 | reprova | ok | 1.07 | 1.1 |

ordem de Q (desc, empate: W menor): 0.5 > 1 > 3 > 7 > 2 > 5 > 10
argmax = 0.5 (indice 1/7) | segundo = 1 | corte de C2 = 5 (indice 5/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.245

### S8 — 5 instantes: 2026-08-21T21:00:00Z .. 2026-08-22T21:00:00Z

gargalo por instante: criada / criada / criada / criada / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 3/4/3/0/0 | 1.3/3.2/4/—/— | 3 | 0.030 | ok [vacuo] | ok | 1.60 | 3.1 |
| 1 | 10/9/6/4/3 | 1.4/2/2.7/3.2/0.1 | 5 | 0.059 | ok | ok | 1.93 | 32 |
| 2 | 25/24/20/17/13 | 1.2/1.5/1.7/1.8/8.8 | 5 | 0.198 | ok | ok | 1.20 | 7.3 |
| 3 | 30/30/29/29/33 | 2.8/1.4/1.5/1.5/12.4 | 5 | 0.287 | ok | ok | 1.87 | 8.9 |
| 5 | 48/49/48/48/50 | 10.5/9.2/8.7/8.7/11 | 5 | 0.475 | ok | ok | 1.21 | 1.3 |
| 7 | 69/61/56/56/57 | 15.1/10.1/10.5/10.5/9.7 | 5 | 0.554 | reprova | ok | 1.04 | 1.6 |
| 10 | 94/97/88/88/88 | 14.7/14.4/15.7/15.7/6.3 | 5 | 0.871 | reprova | ok | 1.09 | 2.5 |

ordem de Q (desc, empate: W menor): 1 > 3 > 0.5 > 5 > 2 > 10 > 7
argmax = 1 (indice 2/7) | segundo = 3 | corte de C2 = 5 (indice 5/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.290

### S9 — 5 instantes: 2026-08-22T03:00:00Z .. 2026-08-23T03:00:00Z

gargalo por instante: criada / criada / criada / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 4/3/0/0/0 | 3.2/4/—/—/— | 2 | 0.000 | ok [vacuo] | reprova | 1.12 | 1.3 |
| 1 | 9/6/4/3/0 | 2/2.7/3.2/0.1/— | 4 | 0.040 | ok [vacuo] | ok | 1.85 | 32 |
| 2 | 24/20/17/13/9 | 1.5/1.7/1.8/8.8/7.4 | 5 | 0.168 | ok | ok | 4.35 | 5.9 |
| 3 | 30/29/29/33/28 | 1.4/1.5/1.5/12.4/11.8 | 5 | 0.287 | ok | ok | 7.87 | 8.9 |
| 5 | 49/48/48/50/47 | 9.2/8.7/8.7/11/11.7 | 5 | 0.475 | ok | ok | 1.26 | 1.3 |
| 7 | 61/56/56/57/55 | 10.1/10.5/10.5/9.7/10 | 5 | 0.554 | reprova | ok | 1.05 | 1.1 |
| 10 | 97/88/88/88/77 | 14.4/15.7/15.7/6.3/7.2 | 5 | 0.871 | reprova | ok | 2.18 | 2.5 |

ordem de Q (desc, empate: W menor): 3 > 2 > 10 > 1 > 5 > 0.5 > 7
argmax = 3 (indice 4/7) | segundo = 2 | corte de C2 = 5 (indice 5/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.285

### S10 — 5 instantes: 2026-08-22T09:00:00Z .. 2026-08-23T09:00:00Z

gargalo por instante: criada / criada / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 3/0/0/0/0 | 4/—/—/—/— | 1 | 0.000 | ok [vacuo] | reprova | 1.00 | 1 |
| 1 | 6/4/3/0/0 | 2.7/3.2/0.1/—/— | 3 | 0.026 | ok [vacuo] | ok | 2.11 | 32 |
| 2 | 20/17/13/9/7 | 1.7/1.8/8.8/7.4/9.5 | 5 | 0.111 | ok | ok | 4.89 | 5.6 |
| 3 | 29/29/33/28/21 | 1.5/1.5/12.4/11.8/10 | 5 | 0.282 | ok | ok | 7.87 | 8.3 |
| 5 | 48/48/50/47/45 | 8.7/8.7/11/11.7/12.2 | 5 | 0.427 | ok | ok | 1.34 | 1.4 |
| 7 | 56/56/57/55/54 | 10.5/10.5/9.7/10/10.2 | 5 | 0.487 | ok | ok | 1.05 | 1.1 |
| 10 | 88/88/88/77/77 | 15.7/15.7/6.3/7.2/7.2 | 5 | 0.752 | reprova | ok | 2.18 | 2.5 |

ordem de Q (desc, empate: W menor): 3 > 2 > 10 > 1 > 5 > 7 > 0.5
argmax = 3 (indice 4/7) | segundo = 2 | corte de C2 = 7 (indice 6/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.155

### S11 — 5 instantes: 2026-08-22T15:00:00Z .. 2026-08-23T15:00:00Z

gargalo por instante: criada / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 0/0/0/0/0 | —/—/—/—/— | 0 | 0.000 | ok [vacuo] | reprova | — | — |
| 1 | 4/3/0/0/0 | 3.2/0.1/—/—/— | 2 | 0.000 | ok [vacuo] | reprova | 2.77 | 32 |
| 2 | 17/13/9/7/4 | 1.8/8.8/7.4/9.5/0.1 | 5 | 0.077 | ok | ok | 4.89 | 95 |
| 3 | 29/33/28/21/18 | 1.5/12.4/11.8/10/8.8 | 5 | 0.239 | ok | ok | 1.34 | 8.3 |
| 5 | 48/50/47/45/43 | 8.7/11/11.7/12.2/12.8 | 5 | 0.402 | ok | ok | 1.11 | 1.5 |
| 7 | 56/57/55/54/53 | 10.5/9.7/10/10.2/10.4 | 5 | 0.470 | ok | ok | 1.04 | 1.1 |
| 10 | 88/88/77/77/77 | 15.7/6.3/7.2/7.2/7.2 | 5 | 0.658 | reprova | ok | 1.00 | 2.5 |

ordem de Q (desc, empate: W menor): 2 > 1 > 3 > 5 > 7 > 10
argmax = 2 (indice 3/7) | segundo = 1 | corte de C2 = 7 (indice 6/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.140

### S12 — 5 instantes: 2026-08-22T21:00:00Z .. 2026-08-23T21:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 0/0/0/0/0 | —/—/—/—/— | 0 | 0.000 | ok [vacuo] | reprova | — | — |
| 1 | 3/0/0/0/0 | 0.1/—/—/—/— | 1 | 0.000 | ok [vacuo] | reprova | 1.00 | 1 |
| 2 | 13/9/7/4/3 | 8.8/7.4/9.5/0.1/0.1 | 5 | 0.060 | ok | ok | 88.00 | 95 |
| 3 | 33/28/21/18/13 | 12.4/11.8/10/8.8/8.8 | 5 | 0.179 | ok | ok | 1.34 | 1.4 |
| 5 | 50/47/45/43/41 | 11/11.7/12.2/12.8/13.4 | 5 | 0.385 | ok | ok | 1.09 | 1.2 |
| 7 | 57/55/54/53/52 | 9.7/10/10.2/10.4/10.6 | 5 | 0.462 | ok | ok | 1.04 | 1.1 |
| 10 | 88/77/77/77/77 | 6.3/7.2/7.2/7.2/7.2 | 5 | 0.658 | reprova | ok | 1.00 | 1.1 |

ordem de Q (desc, empate: W menor): 2 > 3 > 5 > 7 > 1 > 10
argmax = 2 (indice 3/7) | segundo = 3 | corte de C2 = 7 (indice 6/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.120

### S13 — 5 instantes: 2026-08-23T03:00:00Z .. 2026-08-24T03:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 0/0/0/0/0 | —/—/—/—/— | 0 | 0.000 | ok [vacuo] | reprova | — | — |
| 1 | 0/0/0/0/0 | —/—/—/—/— | 0 | 0.000 | ok [vacuo] | reprova | — | — |
| 2 | 9/7/4/3/0 | 7.4/9.5/0.1/0.1/— | 4 | 0.034 | ok [vacuo] | ok | 79.25 | 95 |
| 3 | 28/21/18/13/9 | 11.8/10/8.8/8.8/7.4 | 5 | 0.154 | ok | ok | 1.14 | 1.6 |
| 5 | 47/45/43/41/38 | 11.7/12.2/12.8/13.4/13.2 | 5 | 0.368 | ok | ok | 1.08 | 1.1 |
| 7 | 55/54/53/52/51 | 10/10.2/10.4/10.6/10.8 | 5 | 0.453 | ok | ok | 1.04 | 1.1 |
| 10 | 77/77/77/77/76 | 7.2/7.2/7.2/7.2/7.3 | 5 | 0.658 | reprova | ok | 1.00 | 1 |

ordem de Q (desc, empate: W menor): 2 > 3 > 5 > 7 > 10
argmax = 2 (indice 3/7) | segundo = 3 | corte de C2 = 7 (indice 6/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.110

### S14 — 5 instantes: 2026-08-23T09:00:00Z .. 2026-08-24T09:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 0/0/0/0/0 | —/—/—/—/— | 0 | 0.000 | ok [vacuo] | reprova | — | — |
| 1 | 0/0/0/0/0 | —/—/—/—/— | 0 | 0.000 | ok [vacuo] | reprova | — | — |
| 2 | 7/4/3/0/0 | 9.5/0.1/0.1/—/— | 3 | 0.026 | ok [vacuo] | ok | 48.00 | 95 |
| 3 | 21/18/13/9/7 | 10/8.8/8.8/7.4/9.5 | 5 | 0.111 | ok | ok | 1.08 | 1.4 |
| 5 | 45/43/41/38/37 | 12.2/12.8/13.4/13.2/12.7 | 5 | 0.350 | ok | ok | 1.04 | 1.1 |
| 7 | 54/53/52/51/50 | 10.2/10.4/10.6/10.8/11 | 5 | 0.444 | ok | ok | 1.04 | 1.1 |
| 10 | 77/77/77/76/76 | 7.2/7.2/7.2/7.3/7.3 | 5 | 0.658 | reprova | ok | 1.01 | 1 |

ordem de Q (desc, empate: W menor): 2 > 3 > 5 > 7 > 10
argmax = 2 (indice 3/7) | segundo = 3 | corte de C2 = 7 (indice 6/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.160

### S15 — 5 instantes: 2026-08-23T15:00:00Z .. 2026-08-24T15:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 0/0/0/0/0 | —/—/—/—/— | 0 | 0.000 | ok [vacuo] | reprova | — | — |
| 1 | 0/0/0/0/0 | —/—/—/—/— | 0 | 0.000 | ok [vacuo] | reprova | — | — |
| 2 | 4/3/0/0/0 | 0.1/0.1/—/—/— | 2 | 0.000 | ok [vacuo] | reprova | 1.00 | 1 |
| 3 | 18/13/9/7/4 | 8.8/8.8/7.4/9.5/0.1 | 5 | 0.077 | ok | ok | 1.19 | 95 |
| 5 | 43/41/38/37/35 | 12.8/13.4/13.2/12.7/12.4 | 5 | 0.325 | ok | ok | 1.04 | 1.1 |
| 7 | 53/52/51/50/50 | 10.4/10.6/10.8/11/11 | 5 | 0.436 | ok | ok | 1.04 | 1.1 |
| 10 | 77/77/76/76/75 | 7.2/7.2/7.3/7.3/7.4 | 5 | 0.650 | reprova | ok | 1.01 | 1 |

ordem de Q (desc, empate: W menor): 3 > 5 > 7 > 10 > 2
argmax = 3 (indice 4/7) | segundo = 5 | corte de C2 = 7 (indice 6/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.130

### S16 — 5 instantes: 2026-08-23T21:00:00Z .. 2026-08-24T21:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 0/0/0/0/13 | —/—/—/—/48.2 | 1 | 0.000 | ok [vacuo] | reprova | 1.00 | 1 |
| 1 | 0/0/0/0/13 | —/—/—/—/48.2 | 1 | 0.000 | ok [vacuo] | reprova | 1.00 | 1 |
| 2 | 3/0/0/0/13 | 0.1/—/—/—/48.2 | 2 | 0.000 | ok [vacuo] | reprova | 2.98 | 482 |
| 3 | 13/9/7/4/16 | 8.8/7.4/9.5/0.1/39.2 | 5 | 0.077 | ok | ok | 1.28 | 392 |
| 5 | 41/38/37/35/46 | 13.4/13.2/12.7/12.4/22.5 | 5 | 0.325 | ok | ok | 1.06 | 1.8 |
| 7 | 52/51/50/50/63 | 10.6/10.8/11/11/18.7 | 5 | 0.436 | ok | ok | 1.02 | 1.8 |
| 10 | 77/76/76/75/86 | 7.2/7.3/7.3/7.4/13.7 | 5 | 0.650 | reprova | ok | 1.01 | 1.9 |

ordem de Q (desc, empate: W menor): 2 > 3 > 5 > 7 > 10 > 0.5 > 1
argmax = 2 (indice 3/7) | segundo = 3 | corte de C2 = 7 (indice 6/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): NAO
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.155

### S17 — 5 instantes: 2026-08-24T03:00:00Z .. 2026-08-25T03:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 0/0/0/13/17 | —/—/—/48.2/50.5 | 2 | 0.000 | ok [vacuo] | reprova | 1.02 | 1 |
| 1 | 0/0/0/13/17 | —/—/—/48.2/50.5 | 2 | 0.000 | ok [vacuo] | reprova | 1.02 | 1 |
| 2 | 0/0/0/13/17 | —/—/—/48.2/50.5 | 2 | 0.000 | ok [vacuo] | reprova | 1.02 | 1 |
| 3 | 9/7/4/16/17 | 7.4/9.5/0.1/39.2/50.5 | 5 | 0.077 | ok | ok | 5.30 | 505 |
| 5 | 38/37/35/46/45 | 13.2/12.7/12.4/22.5/26.4 | 5 | 0.325 | ok | ok | 1.77 | 2.1 |
| 7 | 51/50/50/63/64 | 10.8/11/11/18.7/22 | 5 | 0.436 | ok | ok | 1.70 | 2 |
| 10 | 76/76/75/86/79 | 7.3/7.3/7.4/13.7/17.8 | 5 | 0.650 | reprova | ok | 1.88 | 2.4 |

ordem de Q (desc, empate: W menor): 3 > 10 > 5 > 7 > 0.5 > 1 > 2
argmax = 3 (indice 4/7) | segundo = 10 | corte de C2 = 7 (indice 6/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: NAO
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.165

### S18 — 5 instantes: 2026-08-24T09:00:00Z .. 2026-08-25T09:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 0/0/13/17/30 | —/—/48.2/50.5/44.2 | 3 | 0.104 | ok [vacuo] | ok | 1.07 | 1.1 |
| 1 | 0/0/13/17/43 | —/—/48.2/50.5/45.4 | 3 | 0.104 | ok [vacuo] | ok | 1.05 | 1.1 |
| 2 | 0/0/13/17/43 | —/—/48.2/50.5/45.4 | 3 | 0.104 | ok [vacuo] | ok | 1.05 | 1.1 |
| 3 | 7/4/16/17/43 | 9.5/0.1/39.2/50.5/45.4 | 5 | 0.128 | ok | ok | 4.78 | 505 |
| 5 | 37/35/46/45/64 | 12.7/12.4/22.5/26.4/33.8 | 5 | 0.352 | ok | ok | 2.08 | 2.7 |
| 7 | 50/50/63/64/88 | 11/11/18.7/22/28.4 | 5 | 0.500 | ok | ok | 2.00 | 2.6 |
| 10 | 76/75/86/79/100 | 7.3/7.4/13.7/17.8/25 | 5 | 0.650 | reprova | ok | 2.41 | 3.4 |

ordem de Q (desc, empate: W menor): 3 > 10 > 5 > 7 > 0.5 > 1 > 2
argmax = 3 (indice 4/7) | segundo = 10 | corte de C2 = 7 (indice 6/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: NAO
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.170

### S19 — 5 instantes: 2026-08-24T15:00:00Z .. 2026-08-25T15:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 0/13/17/30/26 | —/48.2/50.5/44.2/42 | 4 | 0.133 | ok [vacuo] | ok | 1.12 | 1.2 |
| 1 | 0/13/17/43/43 | —/48.2/50.5/45.4/45.4 | 4 | 0.133 | ok [vacuo] | ok | 1.07 | 1.1 |
| 2 | 0/13/17/43/43 | —/48.2/50.5/45.4/45.4 | 4 | 0.133 | ok [vacuo] | ok | 1.07 | 1.1 |
| 3 | 4/16/17/43/43 | 0.1/39.2/50.5/45.4/45.4 | 5 | 0.133 | ok | ok | 1.16 | 505 |
| 5 | 35/46/45/64/61 | 12.4/22.5/26.4/33.8/34.6 | 5 | 0.368 | ok | ok | 1.50 | 2.8 |
| 7 | 50/63/64/88/86 | 11/18.7/22/28.4/29.1 | 5 | 0.504 | reprova | ok | 1.52 | 2.6 |
| 10 | 75/86/79/100/100 | 7.4/13.7/17.8/25/25 | 5 | 0.688 | reprova | ok | 1.82 | 3.4 |

ordem de Q (desc, empate: W menor): 10 > 7 > 5 > 3 > 0.5 > 1 > 2
argmax = 10 (indice 7/7) | segundo = 7 | corte de C2 = 5 (indice 5/7)
argmax admissivel por C2 (a): NAO | segundo admissivel: NAO
argmax admissivel por C2+guarda (b): NAO
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: NAO
N1 — theta (200 seeds) = 0.270

### S20 — 5 instantes: 2026-08-24T21:00:00Z .. 2026-08-25T21:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 13/17/30/26/0 | 48.2/50.5/44.2/42/— | 4 | 0.133 | ok [vacuo] | ok | 1.12 | 1.2 |
| 1 | 13/17/43/43/30 | 48.2/50.5/45.4/45.4/44.2 | 5 | 0.194 | ok | ok | 1.06 | 1.1 |
| 2 | 13/17/43/43/43 | 48.2/50.5/45.4/45.4/45.4 | 5 | 0.277 | ok | ok | 1.06 | 1.1 |
| 3 | 16/17/43/43/43 | 39.2/50.5/45.4/45.4/45.4 | 5 | 0.277 | ok | ok | 1.00 | 1.3 |
| 5 | 46/45/64/61/56 | 22.5/26.4/33.8/34.6/36.9 | 5 | 0.368 | ok | ok | 1.31 | 1.6 |
| 7 | 63/64/88/86/84 | 18.7/22/28.4/29.1/29.8 | 5 | 0.542 | reprova | ok | 1.32 | 1.6 |
| 10 | 86/79/100/100/100 | 13.7/17.8/25/25/25 | 5 | 0.688 | reprova | ok | 1.40 | 1.8 |

ordem de Q (desc, empate: W menor): 10 > 7 > 5 > 0.5 > 1 > 2 > 3
argmax = 10 (indice 7/7) | segundo = 7 | corte de C2 = 5 (indice 5/7)
argmax admissivel por C2 (a): NAO | segundo admissivel: NAO
argmax admissivel por C2+guarda (b): NAO
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: NAO
N1 — theta (200 seeds) = 0.280

### S21 — 5 instantes: 2026-08-25T03:00:00Z .. 2026-08-26T03:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 17/30/26/0/4 | 50.5/44.2/42/—/8 | 4 | 0.133 | ok [vacuo] | ok | 1.37 | 6.3 |
| 1 | 17/43/43/30/30 | 50.5/45.4/45.4/44.2/37.5 | 5 | 0.194 | ok | ok | 1.03 | 1.3 |
| 2 | 17/43/43/43/47 | 50.5/45.4/45.4/45.4/42.2 | 5 | 0.301 | ok | ok | 1.00 | 1.2 |
| 3 | 17/43/43/43/47 | 50.5/45.4/45.4/45.4/42.2 | 5 | 0.301 | ok | ok | 1.00 | 1.2 |
| 5 | 45/64/61/56/56 | 26.4/33.8/34.6/36.9/36.6 | 5 | 0.361 | ok | ok | 1.08 | 1.4 |
| 7 | 64/88/86/84/85 | 22/28.4/29.1/29.8/29.2 | 5 | 0.545 | reprova | ok | 1.03 | 1.4 |
| 10 | 79/100/100/100/102 | 17.8/25/25/25/24.8 | 5 | 0.654 | reprova | ok | 1.01 | 1.4 |

ordem de Q (desc, empate: W menor): 0.5 > 5 > 7 > 1 > 10 > 2 > 3
argmax = 0.5 (indice 1/7) | segundo = 5 | corte de C2 = 5 (indice 5/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.280

### S22 — 5 instantes: 2026-08-25T09:00:00Z .. 2026-08-26T09:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 30/26/0/4/9 | 44.2/42/—/8/10.5 | 4 | 0.058 | ok [vacuo] | ok | 4.31 | 5.5 |
| 1 | 43/43/30/30/9 | 45.4/45.4/44.2/37.5/10.5 | 5 | 0.194 | ok | ok | 1.21 | 4.3 |
| 2 | 43/43/43/47/52 | 45.4/45.4/45.4/42.2/39.4 | 5 | 0.303 | ok | ok | 1.08 | 1.2 |
| 3 | 43/43/43/47/52 | 45.4/45.4/45.4/42.2/39.4 | 5 | 0.303 | ok | ok | 1.08 | 1.2 |
| 5 | 64/61/56/56/59 | 33.8/34.6/36.9/36.6/35.8 | 5 | 0.378 | ok | ok | 1.06 | 1.1 |
| 7 | 88/86/84/85/89 | 28.4/29.1/29.8/29.2/28.3 | 5 | 0.571 | reprova | ok | 1.03 | 1.1 |
| 10 | 100/100/100/102/106 | 25/25/25/24.8/24.5 | 5 | 0.679 | reprova | ok | 1.01 | 1 |

ordem de Q (desc, empate: W menor): 0.5 > 1 > 2 > 3 > 5 > 7 > 10
argmax = 0.5 (indice 1/7) | segundo = 1 | corte de C2 = 5 (indice 5/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.205

## 3. Sintese

grades medidas: 25 | degeneradas (C2 nao admite nenhum W): 0
grades com argmax INADMISSIVEL por C2 (a, governante): 2 — S19, S20
grades com segundo INADMISSIVEL por C2: 4 — S17, S18, S19, S20
grades com argmax INADMISSIVEL por C2+guarda (b): 3 — S16, S19, S20
argmax distintos entre as 25: 0.5, 3, 1, 2, 10
cortes de C2 distintos entre as 25: 5, 3, 7
familia deslizante S1..S22: janelas DISTINTAS por argmax: 0.5, 2, 3, 1, 10 (NAO sao 22 medicoes independentes — 4 de 5 instantes sao comuns a vizinhas)
N0 — grades em que o admissivel NAO e prefixo: nenhuma
N0 — grades em que a cobertura NAO e monotona em W por instante: nenhuma
N0 — grades em que o corte NAO fica a direita do argmax: S19, S20
N1 — theta medio = 0.2470 +/- 0.0899 | min = 0.110 | max = 0.400 | seeds por grade = 200
N1 — limiar de poder pre-registrado: theta >= 0,100. Atingido? SIM
vacuidade (OP-450) — grades em que algum W admitido por C2 tem n = 0 em algum instante: 19
Q infinito (P25 = 0) — ocorrencias: nenhuma

CRITERIO DE MORTE — veredito literal (todas as 25): nao dispara
CRITERIO DE MORTE — veredito nao-degenerado (GOVERNANTE, pre-registro 1.4): nao dispara

* W = 0,5d marcado em toda tabela em que aparece (RC-T-106 achado 3).

## research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv

T-001,2026-08-11T20:57:50.063Z,
T-001,2026-08-12T05:01:16.971Z,contexto_pendente
T-001,2026-08-12T05:10:34.102Z,montando_contexto
T-001,2026-08-12T13:50:36.652Z,bloqueada
T-001,2026-08-12T13:55:36.778Z,cancelada
T-002,2026-08-11T20:57:50.148Z,
T-002,2026-08-12T15:05:44.415Z,contexto_pendente
T-002,2026-08-12T15:15:03.125Z,montando_contexto
T-002,2026-08-12T15:15:46.502Z,bloqueada
T-002,2026-08-12T22:28:07.632Z,cancelada
T-003,2026-08-11T20:57:50.232Z,
T-003,2026-08-12T15:25:22.924Z,contexto_pendente
T-003,2026-08-12T15:29:30.514Z,montando_contexto
T-003,2026-08-12T15:29:38.438Z,bloqueada
T-003,2026-08-12T22:28:07.671Z,cancelada
T-004,2026-08-11T20:57:50.322Z,
T-004,2026-08-12T22:28:07.727Z,contexto_pendente
T-004,2026-08-12T22:28:07.754Z,montando_contexto
T-004,2026-08-12T22:28:07.782Z,bloqueada
T-004,2026-08-12T22:28:07.809Z,cancelada
T-005,2026-08-11T20:57:50.406Z,
T-005,2026-08-12T22:28:07.862Z,contexto_pendente
T-005,2026-08-12T22:28:07.874Z,montando_contexto
T-005,2026-08-12T22:28:07.900Z,bloqueada
T-005,2026-08-12T22:28:07.918Z,cancelada
T-006,2026-08-11T20:57:50.492Z,
T-006,2026-08-12T22:28:07.972Z,contexto_pendente
T-006,2026-08-12T22:28:07.998Z,montando_contexto
T-006,2026-08-12T22:28:08.021Z,bloqueada
T-006,2026-08-12T22:28:08.050Z,cancelada
T-007,2026-08-11T20:57:50.569Z,
T-007,2026-08-12T22:28:08.095Z,contexto_pendente
T-007,2026-08-12T22:28:08.122Z,montando_contexto
T-007,2026-08-12T22:28:08.147Z,bloqueada
T-007,2026-08-12T22:28:08.178Z,cancelada
T-008,2026-08-12T03:18:31.581Z,
T-008,2026-08-12T03:44:14.772Z,contexto_pendente
T-008,2026-08-12T03:44:38.360Z,montando_contexto
T-008,2026-08-12T03:46:12.887Z,contexto_pronto
T-008,2026-08-12T03:46:12.906Z,reivindicada
T-008,2026-08-12T03:46:12.925Z,executando
T-008,2026-08-12T03:46:24.420Z,resultado_entregue
T-008,2026-08-12T03:55:59.527Z,em_revisao
T-008,2026-08-12T03:55:59.575Z,concluida
T-009,2026-08-12T03:18:31.609Z,
T-009,2026-08-12T03:44:38.415Z,contexto_pendente
T-009,2026-08-12T03:44:38.448Z,montando_contexto
T-009,2026-08-12T03:46:24.797Z,contexto_pronto
T-009,2026-08-12T03:46:24.813Z,reivindicada
T-009,2026-08-12T03:46:24.831Z,executando
T-009,2026-08-12T03:46:24.845Z,resultado_entregue
T-009,2026-08-12T03:55:59.614Z,em_revisao
T-009,2026-08-12T03:55:59.642Z,concluida
T-010,2026-08-12T03:18:31.638Z,
T-010,2026-08-12T03:44:38.503Z,contexto_pendente
T-010,2026-08-12T03:44:38.532Z,montando_contexto
T-010,2026-08-12T03:45:16.735Z,contexto_pronto
T-010,2026-08-12T03:45:16.755Z,reivindicada
T-010,2026-08-12T03:46:24.859Z,executando
T-010,2026-08-12T03:46:24.873Z,resultado_entregue
T-010,2026-08-12T03:55:59.673Z,em_revisao
T-010,2026-08-12T03:55:59.711Z,concluida
T-011,2026-08-12T03:18:31.709Z,
T-011,2026-08-12T03:44:38.593Z,contexto_pendente
T-011,2026-08-12T03:44:38.617Z,montando_contexto
T-011,2026-08-12T03:45:17.055Z,contexto_pronto
T-011,2026-08-12T03:45:17.069Z,reivindicada
T-011,2026-08-12T03:46:24.891Z,executando
T-011,2026-08-12T03:46:24.905Z,resultado_entregue
T-011,2026-08-12T03:55:59.737Z,em_revisao
T-011,2026-08-12T03:55:59.769Z,concluida
T-012,2026-08-12T03:18:31.728Z,
T-012,2026-08-12T03:44:38.672Z,contexto_pendente
T-012,2026-08-12T03:44:38.709Z,montando_contexto
T-012,2026-08-12T03:45:17.430Z,contexto_pronto
T-012,2026-08-12T03:45:17.449Z,reivindicada
T-012,2026-08-12T03:46:24.932Z,executando
T-012,2026-08-12T03:46:24.944Z,resultado_entregue
T-012,2026-08-12T03:55:59.804Z,em_revisao
T-012,2026-08-12T03:55:59.830Z,concluida
T-013,2026-08-12T03:18:31.757Z,
T-013,2026-08-12T03:44:38.757Z,contexto_pendente
T-013,2026-08-12T03:44:38.784Z,montando_contexto
T-013,2026-08-12T03:45:17.780Z,contexto_pronto
T-013,2026-08-12T03:45:17.793Z,reivindicada
T-013,2026-08-12T03:46:24.959Z,executando
T-013,2026-08-12T03:46:24.971Z,resultado_entregue
T-013,2026-08-12T03:55:59.855Z,em_revisao
T-013,2026-08-12T03:55:59.896Z,concluida
T-014,2026-08-12T03:18:31.790Z,
T-014,2026-08-12T03:44:38.838Z,contexto_pendente
T-014,2026-08-12T03:44:38.863Z,montando_contexto
T-014,2026-08-12T03:45:18.105Z,contexto_pronto
T-014,2026-08-12T03:45:18.118Z,reivindicada
T-014,2026-08-12T03:46:24.989Z,executando
T-014,2026-08-12T03:46:25.002Z,resultado_entregue
T-014,2026-08-12T03:55:59.932Z,em_revisao
T-014,2026-08-12T03:55:59.957Z,concluida
T-015,2026-08-12T03:18:31.818Z,
T-015,2026-08-12T03:44:38.917Z,contexto_pendente
T-015,2026-08-12T03:44:38.948Z,montando_contexto
T-015,2026-08-12T03:45:18.402Z,contexto_pronto
T-015,2026-08-12T03:45:18.414Z,reivindicada
T-015,2026-08-12T03:46:25.016Z,executando
T-015,2026-08-12T03:46:25.028Z,resultado_entregue
T-015,2026-08-12T03:55:59.990Z,em_revisao
T-015,2026-08-12T03:56:00.018Z,concluida
T-016,2026-08-12T13:54:51.127Z,
T-016,2026-08-12T22:28:08.227Z,contexto_pendente
T-016,2026-08-12T22:28:08.250Z,montando_contexto
T-016,2026-08-12T22:28:08.279Z,bloqueada
T-016,2026-08-12T22:28:08.301Z,cancelada
T-017,2026-08-12T13:55:08.845Z,
T-017,2026-08-12T22:28:08.355Z,contexto_pendente
T-017,2026-08-12T22:28:08.388Z,montando_contexto
T-017,2026-08-12T22:28:08.411Z,bloqueada
T-017,2026-08-12T22:28:08.440Z,cancelada
T-018,2026-08-12T13:55:08.964Z,
T-018,2026-08-12T22:28:08.494Z,contexto_pendente
T-018,2026-08-12T22:28:08.528Z,montando_contexto
T-018,2026-08-12T22:28:08.550Z,bloqueada
T-018,2026-08-12T22:28:08.583Z,cancelada
T-019,2026-08-12T13:55:28.441Z,
T-019,2026-08-12T22:28:08.634Z,contexto_pendente
T-019,2026-08-12T22:28:08.659Z,montando_contexto
T-019,2026-08-12T22:28:08.684Z,bloqueada
T-019,2026-08-12T22:28:08.709Z,cancelada
T-020,2026-08-12T13:55:28.561Z,
T-020,2026-08-12T22:28:08.757Z,contexto_pendente
T-020,2026-08-12T22:28:08.774Z,montando_contexto
T-020,2026-08-12T22:28:08.799Z,bloqueada
T-020,2026-08-12T22:28:08.824Z,cancelada
T-021,2026-08-12T22:28:07.649Z,
T-021,2026-08-14T13:05:31.977Z,contexto_pendente
T-021,2026-08-14T13:08:40.024Z,montando_contexto
T-021,2026-08-14T13:13:06.388Z,contexto_pronto
T-021,2026-08-14T13:25:22.458Z,reivindicada
T-021,2026-08-14T13:30:08.090Z,executando
T-021,2026-08-14T13:30:15.499Z,resultado_entregue
T-021,2026-08-14T13:48:52.969Z,em_revisao
T-021,2026-08-14T13:58:58.993Z,em_conformidade
T-021,2026-08-14T15:05:33.251Z,concluida
T-022,2026-08-12T22:28:07.706Z,
T-022,2026-08-14T15:25:24.535Z,contexto_pendente
T-022,2026-08-14T15:30:06.951Z,montando_contexto
T-022,2026-08-14T15:34:46.333Z,contexto_pronto
T-022,2026-08-14T15:48:50.864Z,reivindicada
T-022,2026-08-14T15:52:05.989Z,executando
T-022,2026-08-14T15:56:25.929Z,resultado_entregue
T-022,2026-08-14T17:05:40.898Z,em_revisao
T-022,2026-08-14T17:20:22.813Z,em_conformidade
T-022,2026-08-14T17:25:25.490Z,concluida
T-023,2026-08-12T22:28:07.839Z,
T-023,2026-08-14T17:48:53.559Z,contexto_pendente
T-023,2026-08-14T17:53:36.593Z,montando_contexto
T-023,2026-08-14T17:58:31.095Z,contexto_pronto
T-023,2026-08-14T19:05:35.251Z,reivindicada
T-023,2026-08-14T19:06:51.915Z,executando
T-023,2026-08-14T19:11:58.625Z,resultado_entregue
T-023,2026-08-14T19:25:25.060Z,em_revisao
T-023,2026-08-14T19:34:11.351Z,em_conformidade
T-023,2026-08-14T19:48:53.796Z,concluida
T-024,2026-08-12T22:28:07.946Z,
T-024,2026-08-14T21:05:34.351Z,contexto_pendente
T-024,2026-08-14T21:10:29.735Z,montando_contexto
T-024,2026-08-14T21:16:56.264Z,contexto_pronto
T-024,2026-08-14T21:25:27.522Z,reivindicada
T-024,2026-08-14T21:30:15.175Z,executando
T-024,2026-08-14T21:30:25.091Z,resultado_entregue
T-024,2026-08-14T21:48:54.967Z,em_revisao
T-024,2026-08-14T21:57:48.205Z,em_conformidade
T-024,2026-08-14T23:05:36.282Z,concluida
T-025,2026-08-12T22:28:08.073Z,
T-025,2026-08-14T22:51:58.272Z,contexto_pendente
T-025,2026-08-14T22:51:58.290Z,montando_contexto
T-025,2026-08-14T22:51:58.312Z,bloqueada
T-025,2026-08-14T22:51:58.338Z,cancelada
T-026,2026-08-12T22:28:08.201Z,
T-026,2026-08-14T22:51:58.390Z,contexto_pendente
T-026,2026-08-14T22:51:58.412Z,montando_contexto
T-026,2026-08-14T22:51:58.431Z,bloqueada
T-026,2026-08-14T22:51:58.449Z,cancelada
T-027,2026-08-12T22:28:08.331Z,
T-027,2026-08-14T22:51:58.490Z,contexto_pendente
T-027,2026-08-14T22:51:58.508Z,montando_contexto
T-027,2026-08-14T22:51:58.536Z,bloqueada
T-027,2026-08-14T22:51:58.553Z,cancelada
T-028,2026-08-12T22:28:08.472Z,
T-028,2026-08-14T22:51:58.585Z,contexto_pendente
T-028,2026-08-14T22:51:58.604Z,montando_contexto
T-028,2026-08-14T22:51:58.622Z,bloqueada
T-028,2026-08-14T22:51:58.641Z,cancelada
T-029,2026-08-12T22:28:08.611Z,
T-029,2026-08-14T22:51:58.684Z,contexto_pendente
T-029,2026-08-14T22:51:58.720Z,montando_contexto
T-029,2026-08-14T22:51:58.745Z,bloqueada
T-029,2026-08-14T22:51:58.763Z,cancelada
T-030,2026-08-12T22:28:08.735Z,
T-030,2026-08-14T22:51:58.797Z,contexto_pendente
T-030,2026-08-14T22:51:58.820Z,montando_contexto
T-030,2026-08-14T22:51:58.842Z,bloqueada
T-030,2026-08-14T22:51:58.868Z,cancelada
T-031,2026-08-12T22:28:08.850Z,
T-031,2026-08-14T22:51:58.916Z,contexto_pendente
T-031,2026-08-14T22:51:58.933Z,montando_contexto
T-031,2026-08-14T22:51:58.959Z,bloqueada
T-031,2026-08-14T22:51:58.978Z,cancelada
T-032,2026-08-12T22:30:43.820Z,
T-032,2026-08-13T01:02:19.840Z,contexto_pendente
T-032,2026-08-13T01:03:14.537Z,montando_contexto
T-032,2026-08-13T01:04:45.894Z,bloqueada
T-032,2026-08-13T01:16:49.687Z,contexto_pendente
T-032,2026-08-13T01:16:49.796Z,montando_contexto
T-032,2026-08-13T01:16:50.308Z,contexto_pronto
T-032,2026-08-13T01:21:01.905Z,reivindicada
T-032,2026-08-13T01:25:10.321Z,executando
T-032,2026-08-13T01:29:31.176Z,resultado_entregue
T-032,2026-08-13T22:38:18.868Z,em_revisao
T-032,2026-08-13T22:49:46.809Z,falhou
T-033,2026-08-12T22:30:43.860Z,
T-033,2026-08-14T00:30:54.840Z,contexto_pendente
T-033,2026-08-14T00:36:53.848Z,montando_contexto
T-033,2026-08-14T00:41:05.950Z,contexto_pronto
T-033,2026-08-14T01:29:56.215Z,reivindicada
T-033,2026-08-14T03:23:42.596Z,executando
T-033,2026-08-14T03:34:14.476Z,resultado_entregue
T-033,2026-08-14T12:37:53.357Z,em_revisao
T-033,2026-08-14T12:37:55.903Z,em_conformidade
T-033,2026-08-14T12:37:56.274Z,concluida
T-034,2026-08-12T22:30:43.907Z,
T-034,2026-08-14T23:25:26.789Z,contexto_pendente
T-034,2026-08-14T23:39:53.940Z,montando_contexto
T-034,2026-08-14T23:40:45.940Z,contexto_pronto
T-034,2026-08-14T23:48:43.536Z,reivindicada
T-034,2026-08-14T23:49:42.288Z,executando
T-034,2026-08-15T00:07:00.282Z,resultado_entregue
T-034,2026-08-15T03:53:05.751Z,em_revisao
T-034,2026-08-16T13:31:23.087Z,em_conformidade
T-034,2026-08-17T00:51:01.194Z,concluida
T-035,2026-08-14T22:51:58.368Z,
T-035,2026-08-14T23:48:57.027Z,contexto_pendente
T-035,2026-08-14T23:58:03.686Z,montando_contexto
T-035,2026-08-14T23:58:34.685Z,contexto_pronto
T-035,2026-08-15T05:05:38.587Z,reivindicada
T-035,2026-08-15T05:12:02.159Z,executando
T-035,2026-08-15T05:12:12.533Z,resultado_entregue
T-035,2026-08-15T05:25:29.893Z,em_revisao
T-035,2026-08-15T05:32:59.072Z,em_conformidade
T-035,2026-08-15T05:52:46.128Z,concluida
T-036,2026-08-14T22:51:58.472Z,
T-036,2026-08-15T00:53:09.315Z,contexto_pendente
T-036,2026-08-15T00:53:09.424Z,montando_contexto
T-036,2026-08-15T03:55:21.975Z,contexto_pronto
T-036,2026-08-15T07:05:39.026Z,reivindicada
T-036,2026-08-15T07:06:50.407Z,executando
T-036,2026-08-15T07:09:58.732Z,resultado_entregue
T-036,2026-08-15T07:25:30.770Z,em_revisao
T-036,2026-08-15T07:34:18.767Z,em_conformidade
T-036,2026-08-15T07:54:30.416Z,concluida
T-037,2026-08-14T22:51:58.571Z,
T-037,2026-08-15T03:59:15.999Z,contexto_pendente
T-037,2026-08-15T03:59:16.109Z,montando_contexto
T-037,2026-08-15T04:01:29.646Z,contexto_pronto
T-037,2026-08-15T09:05:40.669Z,reivindicada
T-037,2026-08-15T09:07:35.268Z,executando
T-037,2026-08-15T09:12:21.566Z,resultado_entregue
T-037,2026-08-15T09:25:33.801Z,em_revisao
T-037,2026-08-15T09:38:05.879Z,em_conformidade
T-037,2026-08-15T11:53:11.007Z,concluida
T-038,2026-08-14T22:51:58.672Z,
T-038,2026-08-15T04:05:27.003Z,contexto_pendente
T-038,2026-08-15T04:05:27.109Z,montando_contexto
T-038,2026-08-15T04:07:12.177Z,contexto_pronto
T-038,2026-08-15T11:05:59.282Z,reivindicada
T-038,2026-08-15T11:08:53.480Z,executando
T-038,2026-08-15T11:17:57.188Z,resultado_entregue
T-038,2026-08-15T11:25:33.594Z,em_revisao
T-038,2026-08-15T21:54:27.191Z,cancelada
T-039,2026-08-14T22:51:58.785Z,
T-039,2026-08-15T04:08:49.330Z,contexto_pendente
T-039,2026-08-15T04:08:49.451Z,montando_contexto
T-039,2026-08-15T04:10:33.933Z,contexto_pronto
T-039,2026-08-15T13:05:44.782Z,reivindicada
T-039,2026-08-15T13:07:34.647Z,executando
T-039,2026-08-15T13:17:02.069Z,resultado_entregue
T-039,2026-08-15T13:25:34.993Z,em_revisao
T-039,2026-08-15T13:33:50.134Z,em_conformidade
T-039,2026-08-15T13:52:37.648Z,concluida
T-040,2026-08-14T22:51:58.899Z,
T-040,2026-08-15T04:11:20.497Z,contexto_pendente
T-040,2026-08-15T04:11:20.620Z,montando_contexto
T-040,2026-08-15T04:13:23.616Z,contexto_pronto
T-040,2026-08-15T15:05:46.377Z,reivindicada
T-040,2026-08-15T15:11:22.892Z,executando
T-040,2026-08-15T15:14:53.700Z,resultado_entregue
T-040,2026-08-15T15:25:34.881Z,em_revisao
T-040,2026-08-16T01:41:52.225Z,em_conformidade
T-040,2026-08-16T01:50:17.367Z,resultado_entregue
T-040,2026-08-16T13:27:24.652Z,em_revisao
T-040,2026-08-16T13:32:13.355Z,bloqueada
T-040,2026-08-19T12:10:00.155Z,contexto_pendente
T-040,2026-08-24T18:24:06.844Z,montando_contexto
T-040,2026-08-24T18:25:55.811Z,bloqueada
T-040,2026-08-25T04:00:31.389Z,contexto_pendente
T-040,2026-08-25T04:00:44.463Z,montando_contexto
T-040,2026-08-25T04:02:40.775Z,contexto_pronto
T-040,2026-08-25T21:42:44.586Z,reivindicada
T-040,2026-08-25T21:47:51.240Z,executando
T-040,2026-08-25T21:48:17.319Z,resultado_entregue
T-040,2026-08-26T04:33:06.651Z,em_revisao
T-040,2026-08-26T04:39:42.197Z,em_conformidade
T-041,2026-08-14T22:51:59.003Z,
T-041,2026-08-15T04:15:17.253Z,contexto_pendente
T-041,2026-08-15T04:15:17.363Z,montando_contexto
T-041,2026-08-15T04:17:28.858Z,contexto_pronto
T-041,2026-08-15T17:05:46.869Z,reivindicada
T-041,2026-08-15T17:07:33.637Z,executando
T-041,2026-08-15T17:17:46.394Z,resultado_entregue
T-041,2026-08-15T17:25:36.675Z,em_revisao
T-041,2026-08-15T17:38:53.910Z,em_conformidade
T-041,2026-08-15T17:55:31.333Z,concluida
T-042,2026-08-15T16:38:07.459Z,
T-042,2026-08-16T01:05:33.084Z,contexto_pendente
T-042,2026-08-16T01:13:18.617Z,montando_contexto
T-042,2026-08-16T01:13:55.281Z,contexto_pronto
T-042,2026-08-16T19:19:35.029Z,reivindicada
T-042,2026-08-16T19:27:09.422Z,executando
T-042,2026-08-16T19:27:16.793Z,resultado_entregue
T-042,2026-08-16T21:08:25.524Z,em_revisao
T-042,2026-08-16T21:18:23.365Z,em_conformidade
T-042,2026-08-17T00:42:12.535Z,concluida
T-043,2026-08-15T16:38:07.495Z,
T-043,2026-08-16T03:05:12.306Z,contexto_pendente
T-043,2026-08-16T03:09:07.824Z,montando_contexto
T-043,2026-08-16T03:19:19.560Z,contexto_pronto
T-043,2026-08-16T19:48:08.613Z,reivindicada
T-043,2026-08-16T20:07:59.483Z,executando
T-043,2026-08-16T20:08:08.428Z,resultado_entregue
T-043,2026-08-16T21:25:41.733Z,em_revisao
T-043,2026-08-16T21:40:55.604Z,em_conformidade
T-043,2026-08-17T00:47:21.194Z,concluida
T-044,2026-08-15T16:38:07.540Z,
T-044,2026-08-16T13:27:21.667Z,contexto_pendente
T-044,2026-08-16T13:38:39.832Z,montando_contexto
T-044,2026-08-16T13:47:34.435Z,contexto_pronto
T-044,2026-08-16T21:48:10.242Z,reivindicada
T-044,2026-08-16T22:00:29.970Z,executando
T-044,2026-08-16T22:00:37.433Z,resultado_entregue
T-044,2026-08-16T23:29:26.433Z,em_revisao
T-044,2026-08-16T23:43:05.975Z,em_conformidade
T-044,2026-08-17T00:48:43.522Z,concluida
T-045,2026-08-15T16:38:07.582Z,
T-045,2026-08-16T19:01:42.379Z,contexto_pendente
T-045,2026-08-16T19:07:26.994Z,montando_contexto
T-045,2026-08-16T19:11:38.509Z,contexto_pronto
T-045,2026-08-16T23:48:15.830Z,reivindicada
T-045,2026-08-16T23:59:18.092Z,executando
T-045,2026-08-16T23:59:29.702Z,resultado_entregue
T-045,2026-08-17T00:32:38.173Z,em_revisao
T-045,2026-08-17T01:06:35.143Z,em_conformidade
T-045,2026-08-17T01:28:13.955Z,resultado_entregue
T-045,2026-08-17T03:04:58.365Z,em_revisao
T-045,2026-08-17T03:07:11.098Z,bloqueada
T-045,2026-08-19T12:10:00.195Z,contexto_pendente
T-045,2026-08-20T03:48:52.596Z,montando_contexto
T-045,2026-08-20T04:15:13.285Z,contexto_pronto
T-045,2026-08-20T04:25:24.103Z,reivindicada
T-045,2026-08-20T04:33:39.769Z,executando
T-045,2026-08-20T04:33:49.290Z,resultado_entregue
T-045,2026-08-20T04:52:44.440Z,em_revisao
T-045,2026-08-20T04:54:27.337Z,em_conformidade
T-045,2026-08-25T03:54:05.021Z,concluida
T-046,2026-08-15T16:38:07.613Z,
T-046,2026-08-17T01:48:36.059Z,contexto_pendente
T-046,2026-08-19T01:25:12.478Z,montando_contexto
T-046,2026-08-19T01:32:50.980Z,contexto_pronto
T-046,2026-08-19T01:48:38.858Z,reivindicada
T-046,2026-08-19T01:56:01.431Z,executando
T-046,2026-08-19T01:56:09.621Z,resultado_entregue
T-046,2026-08-19T03:06:49.194Z,em_revisao
T-046,2026-08-19T03:15:03.491Z,em_conformidade
T-046,2026-08-19T13:28:02.747Z,resultado_entregue
T-046,2026-08-19T15:25:18.197Z,em_revisao
T-046,2026-08-19T15:31:18.771Z,bloqueada
T-046,2026-08-19T23:21:55.120Z,contexto_pendente
T-046,2026-08-20T05:25:27.320Z,montando_contexto
T-046,2026-08-20T05:33:35.528Z,contexto_pronto
T-046,2026-08-20T06:05:35.028Z,reivindicada
T-046,2026-08-20T06:09:35.129Z,executando
T-046,2026-08-20T06:09:48.086Z,resultado_entregue
T-046,2026-08-20T06:25:25.762Z,em_revisao
T-046,2026-08-20T06:58:30.795Z,em_conformidade
T-046,2026-08-24T16:42:11.146Z,concluida
T-047,2026-08-15T16:38:07.648Z,
T-047,2026-08-17T01:49:02.901Z,contexto_pendente
T-047,2026-08-17T01:51:18.365Z,montando_contexto
T-047,2026-08-17T01:55:26.790Z,bloqueada
T-047,2026-08-18T15:29:31.533Z,contexto_pendente
T-047,2026-08-19T23:48:51.025Z,montando_contexto
T-047,2026-08-19T23:54:16.515Z,contexto_pronto
T-047,2026-08-20T01:01:15.458Z,reivindicada
T-047,2026-08-20T01:10:13.169Z,executando
T-047,2026-08-20T01:10:22.820Z,resultado_entregue
T-047,2026-08-20T01:32:15.993Z,em_revisao
T-047,2026-08-20T01:39:44.756Z,em_conformidade
T-047,2026-08-20T01:52:50.166Z,concluida
T-048,2026-08-15T16:38:07.678Z,
T-048,2026-08-17T03:24:45.433Z,contexto_pendente
T-048,2026-08-17T03:27:06.576Z,montando_contexto
T-048,2026-08-17T21:53:47.599Z,bloqueada
T-048,2026-08-18T15:29:31.650Z,contexto_pendente
T-048,2026-08-20T01:01:55.815Z,montando_contexto
T-048,2026-08-25T03:59:53.035Z,contexto_pronto
T-048,2026-08-25T10:05:13.011Z,reivindicada
T-048,2026-08-25T10:15:47.381Z,executando
T-048,2026-08-25T10:15:57.682Z,resultado_entregue
T-048,2026-08-25T10:30:57.310Z,em_revisao
T-048,2026-08-25T11:25:50.178Z,em_conformidade
T-048,2026-08-25T17:51:47.738Z,devolvida
T-048,2026-08-25T18:05:19.067Z,reivindicada
T-048,2026-08-25T18:09:36.484Z,executando
T-048,2026-08-25T18:09:51.994Z,resultado_entregue
T-048,2026-08-25T18:25:08.058Z,em_revisao
T-048,2026-08-25T18:31:06.002Z,em_conformidade
T-048,2026-08-25T18:50:41.660Z,concluida
T-049,2026-08-15T16:38:07.710Z,
T-049,2026-08-17T21:50:47.403Z,contexto_pendente
T-049,2026-08-19T03:49:23.459Z,montando_contexto
T-049,2026-08-19T04:03:19.005Z,contexto_pronto
T-049,2026-08-19T11:39:09.517Z,reivindicada
T-049,2026-08-19T11:49:00.781Z,executando
T-049,2026-08-19T11:49:08.658Z,resultado_entregue
T-049,2026-08-19T12:05:15.286Z,em_revisao
T-049,2026-08-19T12:13:22.382Z,bloqueada
T-049,2026-08-21T03:13:16.941Z,contexto_pendente
T-049,2026-08-25T03:28:27.909Z,montando_contexto
T-049,2026-08-25T03:29:28.697Z,contexto_pronto
T-049,2026-08-25T09:25:02.199Z,reivindicada
T-049,2026-08-25T09:29:34.638Z,bloqueada
T-050,2026-08-15T16:40:11.655Z,
T-050,2026-08-15T21:05:11.837Z,contexto_pendente
T-050,2026-08-15T21:22:28.934Z,montando_contexto
T-050,2026-08-15T21:22:59.627Z,contexto_pronto
T-050,2026-08-16T13:49:07.217Z,reivindicada
T-050,2026-08-16T14:02:49.078Z,executando
T-050,2026-08-16T14:03:00.556Z,resultado_entregue
T-050,2026-08-16T15:08:26.111Z,em_revisao
T-050,2026-08-16T15:21:25.843Z,em_conformidade
T-050,2026-08-16T19:17:01.955Z,resultado_entregue
T-050,2026-08-16T19:24:42.206Z,em_revisao
T-050,2026-08-16T19:27:08.111Z,bloqueada
T-050,2026-08-19T12:10:00.231Z,contexto_pendente
T-050,2026-08-20T01:02:27.589Z,montando_contexto
T-050,2026-08-20T01:08:13.661Z,bloqueada
T-050,2026-08-21T18:18:50.540Z,contexto_pendente
T-050,2026-08-25T03:37:39.456Z,montando_contexto
T-050,2026-08-25T03:40:08.552Z,contexto_pronto
T-050,2026-08-25T05:24:59.838Z,reivindicada
T-050,2026-08-25T05:33:46.059Z,executando
T-050,2026-08-25T05:33:53.445Z,resultado_entregue
T-050,2026-08-25T05:48:28.334Z,em_revisao
T-050,2026-08-25T06:17:02.581Z,em_conformidade
T-051,2026-08-15T21:54:11.831Z,
T-051,2026-08-18T07:25:01.749Z,contexto_pendente
T-051,2026-08-18T07:37:45.278Z,montando_contexto
T-051,2026-08-18T07:40:15.987Z,contexto_pronto
T-051,2026-08-18T07:48:29.074Z,reivindicada
T-051,2026-08-18T07:50:15.902Z,executando
T-051,2026-08-18T07:57:34.385Z,resultado_entregue
T-051,2026-08-18T09:05:11.150Z,em_revisao
T-051,2026-08-18T09:16:20.252Z,em_conformidade
T-051,2026-08-18T09:29:46.657Z,concluida
T-052,2026-08-16T13:35:58.566Z,
T-052,2026-08-17T22:39:27.595Z,contexto_pendente
T-052,2026-08-19T11:48:45.195Z,montando_contexto
T-052,2026-08-19T11:54:33.255Z,bloqueada
T-052,2026-08-19T12:09:11.644Z,contexto_pendente
T-052,2026-08-19T13:05:26.108Z,montando_contexto
T-052,2026-08-19T13:18:15.574Z,contexto_pronto
T-052,2026-08-19T13:48:46.596Z,reivindicada
T-052,2026-08-19T13:59:13.859Z,executando
T-052,2026-08-19T13:59:26.314Z,resultado_entregue
T-052,2026-08-19T15:06:25.313Z,em_revisao
T-052,2026-08-19T15:20:21.913Z,bloqueada
T-052,2026-08-21T03:13:43.701Z,contexto_pendente
T-052,2026-08-21T10:58:26.309Z,montando_contexto
T-052,2026-08-21T11:26:09.497Z,contexto_pronto
T-052,2026-08-21T12:25:29.848Z,reivindicada
T-052,2026-08-21T12:36:54.243Z,executando
T-052,2026-08-21T12:37:13.204Z,resultado_entregue
T-052,2026-08-21T12:57:14.826Z,em_revisao
T-052,2026-08-21T13:02:12.981Z,bloqueada
T-052,2026-08-25T04:03:30.148Z,contexto_pendente
T-052,2026-08-25T04:03:45.830Z,montando_contexto
T-052,2026-08-25T04:04:34.990Z,contexto_pronto
T-052,2026-08-25T07:05:10.957Z,reivindicada
T-052,2026-08-25T07:07:39.707Z,executando
T-052,2026-08-25T07:07:47.608Z,resultado_entregue
T-052,2026-08-25T07:25:02.583Z,em_revisao
T-052,2026-08-25T07:34:35.472Z,em_conformidade
T-052,2026-08-25T13:55:32.976Z,devolvida
T-052,2026-08-25T14:05:13.901Z,reivindicada
T-052,2026-08-25T14:11:26.982Z,executando
T-052,2026-08-25T14:11:51.825Z,resultado_entregue
T-052,2026-08-25T14:30:11.221Z,em_revisao
T-052,2026-08-25T14:31:01.498Z,em_conformidade
T-052,2026-08-25T16:52:30.522Z,concluida
T-053,2026-08-16T15:06:36.122Z,
T-053,2026-08-17T23:49:03.967Z,contexto_pendente
T-053,2026-08-20T03:15:03.762Z,montando_contexto
T-053,2026-08-20T03:33:34.655Z,contexto_pronto
T-053,2026-08-20T03:34:15.480Z,reivindicada
T-053,2026-08-20T04:18:35.817Z,executando
T-053,2026-08-20T04:18:52.014Z,resultado_entregue
T-053,2026-08-20T04:29:35.949Z,em_revisao
T-053,2026-08-20T05:07:23.123Z,em_conformidade
T-053,2026-08-25T03:54:43.345Z,devolvida
T-053,2026-08-25T04:24:59.811Z,reivindicada
T-053,2026-08-25T04:30:09.931Z,executando
T-053,2026-08-25T04:30:24.241Z,resultado_entregue
T-053,2026-08-25T04:50:27.417Z,em_revisao
T-053,2026-08-25T04:50:52.931Z,em_conformidade
T-054,2026-08-16T19:32:14.013Z,
T-054,2026-08-17T22:39:51.457Z,contexto_pendente
T-054,2026-08-17T22:48:14.420Z,montando_contexto
T-054,2026-08-17T22:54:50.573Z,contexto_pronto
T-054,2026-08-17T23:05:54.416Z,reivindicada
T-054,2026-08-18T01:07:09.704Z,executando
T-054,2026-08-18T01:33:20.958Z,resultado_entregue
T-054,2026-08-18T01:58:50.907Z,em_revisao
T-054,2026-08-18T03:27:18.437Z,em_conformidade
T-054,2026-08-18T05:29:34.147Z,concluida
T-055,2026-08-16T19:32:14.045Z,
T-055,2026-08-18T21:25:35.885Z,contexto_pendente
T-055,2026-08-18T21:26:58.468Z,montando_contexto
T-055,2026-08-18T21:33:47.771Z,contexto_pronto
T-055,2026-08-18T21:49:04.109Z,reivindicada
T-055,2026-08-18T21:59:51.071Z,executando
T-055,2026-08-18T21:59:59.106Z,resultado_entregue
T-055,2026-08-18T22:20:59.870Z,em_revisao
T-055,2026-08-18T23:08:55.284Z,bloqueada
T-055,2026-08-19T12:10:00.265Z,contexto_pendente
T-055,2026-08-25T03:41:13.193Z,montando_contexto
T-055,2026-08-25T03:42:14.326Z,contexto_pronto
T-055,2026-08-25T22:25:09.134Z,reivindicada
T-055,2026-08-25T22:40:56.284Z,executando
T-055,2026-08-25T22:41:19.070Z,resultado_entregue
T-055,2026-08-26T04:05:27.130Z,em_revisao
T-055,2026-08-26T05:13:11.506Z,em_conformidade
T-056,2026-08-16T21:25:36.162Z,
T-056,2026-08-17T23:49:36.093Z,contexto_pendente
T-056,2026-08-17T23:55:25.772Z,montando_contexto
T-056,2026-08-18T00:04:09.919Z,contexto_pronto
T-056,2026-08-18T01:25:37.330Z,reivindicada
T-056,2026-08-18T01:33:45.518Z,executando
T-056,2026-08-18T01:33:53.193Z,resultado_entregue
T-056,2026-08-18T03:07:46.677Z,em_revisao
T-056,2026-08-18T03:17:56.701Z,em_conformidade
T-056,2026-08-18T03:52:57.121Z,resultado_entregue
T-056,2026-08-18T05:05:10.063Z,em_revisao
T-056,2026-08-18T05:06:28.706Z,em_conformidade
T-056,2026-08-18T05:55:19.836Z,resultado_entregue
T-056,2026-08-18T05:55:36.515Z,bloqueada
T-056,2026-08-19T12:10:00.299Z,contexto_pendente
T-056,2026-08-24T19:40:48.765Z,montando_contexto
T-056,2026-08-24T19:54:23.675Z,contexto_pronto
T-056,2026-08-24T19:55:09.745Z,reivindicada
T-056,2026-08-24T19:56:00.949Z,executando
T-056,2026-08-24T19:57:56.371Z,resultado_entregue
T-056,2026-08-24T19:58:29.331Z,em_revisao
T-056,2026-08-24T19:59:54.241Z,em_conformidade
T-056,2026-08-24T20:01:43.233Z,concluida
T-057,2026-08-17T00:19:34.417Z,
T-057,2026-08-17T23:25:39.397Z,contexto_pendente
T-057,2026-08-17T23:28:36.657Z,montando_contexto
T-057,2026-08-17T23:31:33.323Z,bloqueada
T-057,2026-08-18T15:29:31.377Z,contexto_pendente
T-057,2026-08-19T15:48:45.371Z,montando_contexto
T-057,2026-08-19T15:52:26.963Z,contexto_pronto
T-057,2026-08-19T17:05:50.422Z,reivindicada
T-057,2026-08-19T17:15:05.213Z,executando
T-057,2026-08-19T17:15:30.719Z,resultado_entregue
T-057,2026-08-19T17:30:38.284Z,em_revisao
T-057,2026-08-19T17:37:33.859Z,em_conformidade
T-057,2026-08-19T17:54:26.609Z,concluida
T-058,2026-08-17T00:26:15.375Z,
T-058,2026-08-18T07:05:10.135Z,contexto_pendente
T-058,2026-08-18T07:10:50.247Z,montando_contexto
T-058,2026-08-18T07:12:01.918Z,bloqueada
T-058,2026-08-19T12:10:29.650Z,cancelada
T-059,2026-08-18T01:58:30.162Z,
T-059,2026-08-18T09:48:33.687Z,contexto_pendente
T-059,2026-08-20T08:49:29.211Z,montando_contexto
T-059,2026-08-20T09:06:31.339Z,contexto_pronto
T-059,2026-08-20T11:25:28.444Z,reivindicada
T-059,2026-08-20T11:37:50.911Z,executando
T-059,2026-08-20T11:38:10.592Z,resultado_entregue
T-059,2026-08-20T12:00:44.781Z,em_revisao
T-059,2026-08-20T12:06:39.113Z,em_conformidade
T-059,2026-08-24T16:49:19.811Z,devolvida
T-059,2026-08-24T16:49:58.231Z,reivindicada
T-059,2026-08-24T16:52:13.711Z,executando
T-059,2026-08-24T16:54:11.138Z,resultado_entregue
T-059,2026-08-24T16:54:48.074Z,em_revisao
T-059,2026-08-24T16:55:34.361Z,em_conformidade
T-059,2026-08-25T03:55:39.954Z,devolvida
T-059,2026-08-25T04:48:26.966Z,reivindicada
T-059,2026-08-25T06:28:19.007Z,executando
T-059,2026-08-25T06:28:32.485Z,resultado_entregue
T-059,2026-08-25T06:48:28.563Z,em_revisao
T-059,2026-08-25T06:51:46.194Z,em_conformidade
T-060,2026-08-18T01:58:30.189Z,
T-060,2026-08-18T09:48:58.461Z,contexto_pendente
T-060,2026-08-18T09:58:54.202Z,montando_contexto
T-060,2026-08-18T10:00:04.617Z,contexto_pronto
T-060,2026-08-18T11:05:10.167Z,reivindicada
T-060,2026-08-18T11:14:57.018Z,executando
T-060,2026-08-18T11:15:07.420Z,resultado_entregue
T-060,2026-08-18T11:29:47.405Z,em_revisao
T-060,2026-08-18T11:39:09.717Z,em_conformidade
T-060,2026-08-18T11:51:54.654Z,concluida
T-061,2026-08-18T03:06:38.106Z,
T-061,2026-08-18T13:05:15.168Z,contexto_pendente
T-061,2026-08-20T14:48:58.828Z,montando_contexto
T-061,2026-08-20T14:57:17.102Z,contexto_pronto
T-061,2026-08-20T16:05:40.274Z,reivindicada
T-061,2026-08-20T18:23:02.907Z,executando
T-061,2026-08-20T18:23:15.808Z,resultado_entregue
T-061,2026-08-20T18:36:19.106Z,em_revisao
T-061,2026-08-20T18:52:12.924Z,em_conformidade
T-061,2026-08-24T17:03:43.176Z,falhou
T-062,2026-08-18T11:29:35.344Z,
T-062,2026-08-18T13:05:52.431Z,contexto_pendente
T-062,2026-08-18T13:09:25.622Z,montando_contexto
T-062,2026-08-18T13:13:38.410Z,contexto_pronto
T-062,2026-08-18T13:25:06.553Z,reivindicada
T-062,2026-08-18T13:33:45.753Z,executando
T-062,2026-08-18T13:33:53.806Z,resultado_entregue
T-062,2026-08-18T13:50:37.159Z,em_revisao
T-062,2026-08-18T14:01:24.482Z,em_conformidade
T-062,2026-08-18T15:08:53.785Z,resultado_entregue
T-062,2026-08-18T15:15:08.293Z,em_revisao
T-062,2026-08-18T15:21:23.886Z,bloqueada
T-062,2026-08-19T12:10:00.335Z,contexto_pendente
T-062,2026-08-24T20:02:43.693Z,montando_contexto
T-062,2026-08-24T20:06:35.746Z,contexto_pronto
T-062,2026-08-24T20:07:08.548Z,reivindicada
T-062,2026-08-24T20:08:05.271Z,executando
T-062,2026-08-24T20:10:00.889Z,resultado_entregue
T-062,2026-08-24T20:10:32.750Z,em_revisao
T-062,2026-08-24T20:11:34.755Z,em_conformidade
T-062,2026-08-24T20:14:03.539Z,concluida
T-063,2026-08-18T11:29:35.365Z,
T-063,2026-08-18T15:25:06.434Z,contexto_pendente
T-063,2026-08-18T15:32:45.424Z,montando_contexto
T-063,2026-08-18T15:38:41.976Z,contexto_pronto
T-063,2026-08-18T15:48:39.987Z,reivindicada
T-063,2026-08-18T18:24:11.519Z,executando
T-063,2026-08-18T18:24:19.644Z,resultado_entregue
T-063,2026-08-18T19:10:31.354Z,em_revisao
T-063,2026-08-18T19:17:48.255Z,em_conformidade
T-063,2026-08-18T19:32:21.063Z,concluida
T-064,2026-08-18T13:50:32.339Z,
T-064,2026-08-18T19:49:05.659Z,contexto_pendente
T-064,2026-08-20T16:49:21.592Z,montando_contexto
T-064,2026-08-20T17:04:09.138Z,contexto_pronto
T-064,2026-08-20T17:05:39.227Z,reivindicada
T-064,2026-08-20T17:18:04.978Z,executando
T-064,2026-08-20T17:18:14.637Z,resultado_entregue
T-064,2026-08-20T17:37:46.548Z,em_revisao
T-064,2026-08-20T17:50:10.362Z,em_conformidade
T-064,2026-08-24T16:58:09.537Z,devolvida
T-064,2026-08-24T16:58:51.319Z,reivindicada
T-064,2026-08-24T16:59:14.882Z,executando
T-064,2026-08-24T17:00:02.858Z,resultado_entregue
T-064,2026-08-24T17:00:42.297Z,em_revisao
T-064,2026-08-24T17:01:41.984Z,em_conformidade
T-064,2026-08-24T17:40:54.254Z,concluida
T-065,2026-08-18T19:07:01.455Z,
T-065,2026-08-18T19:49:35.655Z,contexto_pendente
T-065,2026-08-18T19:56:59.231Z,montando_contexto
T-065,2026-08-18T20:09:52.427Z,contexto_pronto
T-065,2026-08-18T21:05:45.051Z,reivindicada
T-065,2026-08-18T21:52:30.368Z,executando
T-065,2026-08-18T21:52:37.960Z,resultado_entregue
T-065,2026-08-18T22:53:01.748Z,em_revisao
T-065,2026-08-18T23:00:49.328Z,em_conformidade
T-065,2026-08-19T00:02:34.291Z,concluida
T-066,2026-08-18T22:20:29.352Z,
T-066,2026-08-18T23:25:40.584Z,contexto_pendente
T-066,2026-08-20T22:06:19.606Z,montando_contexto
T-066,2026-08-20T22:24:52.547Z,contexto_pronto
T-066,2026-08-20T22:38:05.731Z,reivindicada
T-066,2026-08-20T22:46:55.450Z,executando
T-066,2026-08-20T22:53:26.772Z,resultado_entregue
T-066,2026-08-20T23:14:40.053Z,em_revisao
T-066,2026-08-21T00:52:11.028Z,bloqueada
T-066,2026-08-21T03:13:43.869Z,contexto_pendente
T-066,2026-08-25T03:35:14.379Z,montando_contexto
T-066,2026-08-25T03:36:14.306Z,contexto_pronto
T-066,2026-08-25T15:05:14.733Z,reivindicada
T-066,2026-08-25T15:16:42.149Z,executando
T-066,2026-08-25T15:16:51.077Z,resultado_entregue
T-066,2026-08-25T15:25:06.559Z,em_revisao
T-066,2026-08-25T15:32:24.670Z,bloqueada
T-067,2026-08-18T22:50:18.243Z,
T-067,2026-08-18T23:26:04.436Z,contexto_pendente
T-067,2026-08-18T23:29:46.318Z,montando_contexto
T-067,2026-08-18T23:39:33.873Z,contexto_pronto
T-067,2026-08-19T01:05:36.978Z,reivindicada
T-067,2026-08-19T03:08:14.832Z,executando
T-067,2026-08-19T03:08:24.054Z,resultado_entregue
T-067,2026-08-19T03:28:44.400Z,em_revisao
T-067,2026-08-19T03:41:56.624Z,bloqueada
T-067,2026-08-19T12:10:00.379Z,contexto_pendente
T-067,2026-08-24T20:14:52.277Z,montando_contexto
T-067,2026-08-24T20:16:35.142Z,contexto_pronto
T-067,2026-08-24T20:17:08.333Z,reivindicada
T-067,2026-08-24T20:19:12.183Z,executando
T-067,2026-08-24T20:20:25.269Z,resultado_entregue
T-067,2026-08-24T20:20:58.395Z,em_revisao
T-067,2026-08-24T20:24:49.036Z,bloqueada
T-067,2026-08-24T20:55:20.236Z,contexto_pendente
T-067,2026-08-24T20:56:22.768Z,montando_contexto
T-067,2026-08-24T20:57:52.938Z,contexto_pronto
T-067,2026-08-24T20:59:19.983Z,reivindicada
T-067,2026-08-24T20:59:27.119Z,executando
T-067,2026-08-24T21:00:35.262Z,resultado_entregue
T-067,2026-08-24T21:03:12.454Z,em_revisao
T-067,2026-08-24T21:04:20.891Z,em_conformidade
T-067,2026-08-24T21:08:54.273Z,concluida
T-068,2026-08-19T03:26:38.600Z,
T-068,2026-08-19T03:48:40.337Z,contexto_pendente
T-068,2026-08-21T14:25:58.868Z,montando_contexto
T-068,2026-08-21T14:51:23.789Z,contexto_pronto
T-068,2026-08-21T18:05:43.103Z,reivindicada
T-068,2026-08-21T22:08:12.601Z,executando
T-068,2026-08-21T22:08:23.125Z,resultado_entregue
T-068,2026-08-21T22:35:42.340Z,em_revisao
T-068,2026-08-21T22:49:56.118Z,em_conformidade
T-068,2026-08-24T17:25:54.569Z,devolvida
T-068,2026-08-24T17:26:37.161Z,reivindicada
T-068,2026-08-24T17:27:13.002Z,executando
T-068,2026-08-24T17:27:13.891Z,resultado_entregue
T-068,2026-08-24T17:27:50.236Z,em_revisao
T-068,2026-08-24T17:28:16.953Z,em_conformidade
T-068,2026-08-24T17:35:10.754Z,devolvida
T-068,2026-08-24T17:36:00.416Z,reivindicada
T-068,2026-08-24T17:36:48.169Z,executando
T-068,2026-08-24T17:36:48.969Z,resultado_entregue
T-068,2026-08-24T17:37:22.496Z,em_revisao
T-068,2026-08-24T17:38:06.869Z,em_conformidade
T-068,2026-08-25T03:56:00.444Z,concluida
T-069,2026-08-19T17:29:57.774Z,
T-069,2026-08-19T19:05:28.227Z,contexto_pendente
T-069,2026-08-19T19:07:36.000Z,montando_contexto
T-069,2026-08-19T19:15:51.790Z,contexto_pronto
T-069,2026-08-19T19:25:23.026Z,reivindicada
T-069,2026-08-19T19:38:29.046Z,executando
T-069,2026-08-19T19:38:39.145Z,resultado_entregue
T-069,2026-08-19T19:57:20.504Z,em_revisao
T-069,2026-08-19T21:07:36.674Z,em_conformidade
T-069,2026-08-19T23:16:24.653Z,concluida
T-070,2026-08-19T17:29:57.787Z,
T-070,2026-08-19T21:25:19.330Z,contexto_pendente
T-070,2026-08-19T21:31:14.453Z,montando_contexto
T-070,2026-08-19T21:31:46.816Z,contexto_pronto
T-070,2026-08-19T21:48:48.286Z,reivindicada
T-070,2026-08-19T22:03:04.134Z,executando
T-070,2026-08-19T22:03:10.454Z,resultado_entregue
T-070,2026-08-19T22:56:13.275Z,em_revisao
T-070,2026-08-19T23:09:04.852Z,em_conformidade
T-070,2026-08-19T23:32:03.206Z,concluida
T-071,2026-08-19T22:55:14.036Z,
T-071,2026-08-19T23:21:11.625Z,contexto_pendente
T-071,2026-08-24T20:24:59.630Z,montando_contexto
T-071,2026-08-24T20:36:13.514Z,contexto_pronto
T-071,2026-08-24T20:48:25.805Z,reivindicada
T-071,2026-08-24T20:51:29.047Z,executando
T-071,2026-08-24T20:55:32.913Z,resultado_entregue
T-071,2026-08-24T21:27:13.787Z,em_revisao
T-071,2026-08-24T21:35:09.035Z,falhou
T-072,2026-08-20T01:32:09.409Z,
T-072,2026-08-20T02:05:35.280Z,contexto_pendente
T-072,2026-08-24T21:48:27.242Z,montando_contexto
T-072,2026-08-24T21:55:31.847Z,contexto_pronto
T-072,2026-08-24T22:05:07.877Z,reivindicada
T-072,2026-08-24T22:22:13.320Z,executando
T-072,2026-08-24T22:22:23.421Z,resultado_entregue
T-072,2026-08-24T22:53:33.989Z,em_revisao
T-072,2026-08-25T00:27:41.965Z,bloqueada
T-072,2026-08-25T04:06:01.346Z,contexto_pendente
T-072,2026-08-25T04:06:22.141Z,montando_contexto
T-072,2026-08-25T04:08:27.367Z,contexto_pronto
T-072,2026-08-25T17:07:03.305Z,reivindicada
T-072,2026-08-25T17:11:57.231Z,bloqueada
T-073,2026-08-20T01:32:09.458Z,
T-073,2026-08-20T02:06:12.217Z,contexto_pendente
T-073,2026-08-20T02:08:04.950Z,montando_contexto
T-073,2026-08-20T02:20:27.227Z,contexto_pronto
T-073,2026-08-20T02:25:26.252Z,reivindicada
T-073,2026-08-20T02:38:00.305Z,executando
T-073,2026-08-20T02:38:10.295Z,resultado_entregue
T-073,2026-08-20T02:55:46.649Z,em_revisao
T-073,2026-08-20T03:07:59.273Z,em_conformidade
T-073,2026-08-24T16:33:28.637Z,concluida
T-074,2026-08-20T04:25:47.996Z,
T-074,2026-08-20T04:43:10.282Z,contexto_pendente
T-074,2026-08-25T01:05:07.144Z,montando_contexto
T-074,2026-08-25T01:10:58.254Z,bloqueada
T-074,2026-08-25T04:09:01.402Z,contexto_pendente
T-074,2026-08-25T04:09:01.504Z,montando_contexto
T-074,2026-08-25T04:09:01.600Z,bloqueada
T-074,2026-08-25T16:34:17.676Z,contexto_pendente
T-074,2026-08-25T22:05:18.350Z,montando_contexto
T-074,2026-08-25T22:10:03.883Z,bloqueada
T-074,2026-08-25T22:33:00.322Z,contexto_pendente
T-074,2026-08-26T13:05:47.556Z,montando_contexto
T-074,2026-08-26T13:14:12.908Z,contexto_pronto
T-074,2026-08-26T13:14:22.173Z,reivindicada
T-074,2026-08-26T13:26:52.503Z,executando
T-074,2026-08-26T13:27:06.310Z,resultado_entregue
T-074,2026-08-26T13:53:38.640Z,em_revisao
T-075,2026-08-20T04:25:48.019Z,
T-075,2026-08-20T04:43:34.718Z,contexto_pendente
T-075,2026-08-20T04:52:45.237Z,montando_contexto
T-075,2026-08-20T05:02:12.985Z,contexto_pronto
T-075,2026-08-20T07:05:33.359Z,reivindicada
T-075,2026-08-20T07:15:55.297Z,executando
T-075,2026-08-20T07:16:08.603Z,resultado_entregue
T-075,2026-08-20T07:33:18.071Z,em_revisao
T-075,2026-08-20T07:40:25.036Z,em_conformidade
T-075,2026-08-20T07:55:30.640Z,concluida
T-076,2026-08-20T07:31:29.631Z,
T-076,2026-08-20T08:05:35.712Z,contexto_pendente
T-076,2026-08-20T08:11:44.603Z,montando_contexto
T-076,2026-08-20T08:19:33.420Z,contexto_pronto
T-076,2026-08-20T08:25:26.600Z,reivindicada
T-076,2026-08-20T09:32:04.721Z,executando
T-076,2026-08-20T09:36:14.318Z,resultado_entregue
T-076,2026-08-20T09:55:58.731Z,em_revisao
T-076,2026-08-20T10:08:10.409Z,bloqueada
T-076,2026-08-21T03:12:58.494Z,contexto_pendente
T-076,2026-08-25T03:27:54.580Z,montando_contexto
T-076,2026-08-25T03:27:54.685Z,bloqueada
T-076,2026-08-25T16:34:17.859Z,contexto_pendente
T-076,2026-08-26T02:25:45.796Z,montando_contexto
T-076,2026-08-26T02:35:41.021Z,bloqueada
T-077,2026-08-20T07:31:29.653Z,
T-077,2026-08-20T08:25:55.577Z,contexto_pendente
T-077,2026-08-20T08:32:01.221Z,montando_contexto
T-077,2026-08-20T08:42:35.531Z,contexto_pronto
T-077,2026-08-20T08:48:55.094Z,reivindicada
T-077,2026-08-20T10:42:37.646Z,executando
T-077,2026-08-20T10:42:46.904Z,resultado_entregue
T-077,2026-08-20T11:01:16.713Z,em_revisao
T-077,2026-08-20T11:07:27.303Z,em_conformidade
T-077,2026-08-25T03:55:05.158Z,devolvida
T-077,2026-08-25T05:05:09.200Z,reivindicada
T-077,2026-08-25T05:11:31.069Z,bloqueada
T-078,2026-08-20T10:56:22.866Z,
T-078,2026-08-20T12:25:30.184Z,contexto_pendente
T-078,2026-08-25T03:05:32.252Z,montando_contexto
T-078,2026-08-25T03:20:28.610Z,contexto_pronto
T-078,2026-08-25T03:27:31.566Z,bloqueada
T-078,2026-08-25T16:34:18.009Z,contexto_pendente
T-078,2026-08-25T22:48:40.727Z,montando_contexto
T-079,2026-08-20T11:57:28.050Z,
T-079,2026-08-20T12:25:50.618Z,contexto_pendente
T-079,2026-08-20T12:29:47.279Z,montando_contexto
T-079,2026-08-20T12:40:07.178Z,contexto_pronto
T-079,2026-08-20T12:48:55.859Z,reivindicada
T-079,2026-08-20T14:02:31.525Z,executando
T-079,2026-08-20T14:02:43.177Z,resultado_entregue
T-079,2026-08-20T14:09:39.093Z,em_revisao
T-079,2026-08-20T14:20:22.641Z,em_conformidade
T-079,2026-08-20T14:31:12.731Z,concluida
T-080,2026-08-20T11:57:28.081Z,
T-080,2026-08-20T12:49:30.107Z,contexto_pendente
T-080,2026-08-20T12:59:57.791Z,montando_contexto
T-080,2026-08-20T13:06:46.274Z,contexto_pronto
T-080,2026-08-20T15:05:40.062Z,reivindicada
T-080,2026-08-20T15:21:44.216Z,executando
T-080,2026-08-20T15:21:57.242Z,resultado_entregue
T-080,2026-08-20T15:28:25.079Z,em_revisao
T-080,2026-08-20T15:51:13.392Z,bloqueada
T-080,2026-08-21T03:13:17.080Z,contexto_pendente
T-080,2026-08-25T03:31:26.816Z,montando_contexto
T-080,2026-08-25T03:33:13.064Z,contexto_pronto
T-080,2026-08-25T12:25:03.820Z,reivindicada
T-080,2026-08-25T12:28:45.605Z,executando
T-080,2026-08-25T12:28:56.870Z,resultado_entregue
T-080,2026-08-25T12:48:33.330Z,em_revisao
T-080,2026-08-25T12:58:40.528Z,bloqueada
T-081,2026-08-20T15:27:01.654Z,
T-081,2026-08-20T16:06:29.275Z,contexto_pendente
T-081,2026-08-20T16:09:05.313Z,montando_contexto
T-081,2026-08-20T16:19:50.786Z,contexto_pronto
T-081,2026-08-20T16:25:30.793Z,reivindicada
T-081,2026-08-25T03:57:25.177Z,bloqueada
T-081,2026-08-25T16:34:18.202Z,contexto_pendente
T-081,2026-08-26T02:48:45.445Z,montando_contexto
T-081,2026-08-26T02:57:05.342Z,contexto_pronto
T-081,2026-08-26T02:57:45.950Z,reivindicada
T-081,2026-08-26T03:06:26.379Z,executando
T-081,2026-08-26T03:06:56.966Z,resultado_entregue
T-081,2026-08-26T03:26:37.374Z,em_revisao
T-081,2026-08-26T03:42:02.726Z,em_conformidade
T-081,2026-08-26T04:10:11.804Z,concluida
T-082,2026-08-20T15:27:01.683Z,
T-082,2026-08-20T16:26:01.099Z,contexto_pendente
T-082,2026-08-20T16:33:42.053Z,montando_contexto
T-082,2026-08-20T16:35:45.422Z,bloqueada
T-082,2026-08-25T04:10:47.365Z,contexto_pendente
T-082,2026-08-25T04:10:47.500Z,montando_contexto
T-082,2026-08-25T04:10:47.590Z,bloqueada
T-082,2026-08-25T16:34:18.400Z,contexto_pendente
T-082,2026-08-26T03:05:25.455Z,montando_contexto
T-082,2026-08-26T03:13:05.466Z,bloqueada
T-083,2026-08-20T17:37:25.834Z,
T-083,2026-08-20T19:25:55.699Z,contexto_pendente
T-083,2026-08-20T19:36:03.653Z,montando_contexto
T-083,2026-08-20T19:46:54.030Z,contexto_pronto
T-083,2026-08-20T19:49:02.062Z,reivindicada
T-083,2026-08-20T21:39:27.712Z,executando
T-083,2026-08-20T22:36:23.007Z,resultado_entregue
T-083,2026-08-20T22:56:14.761Z,em_revisao
T-083,2026-08-20T22:59:33.547Z,em_conformidade
T-083,2026-08-21T00:08:03.219Z,devolvida
T-083,2026-08-21T03:32:33.030Z,bloqueada
T-083,2026-08-25T04:13:07.209Z,contexto_pendente
T-083,2026-08-25T04:13:07.363Z,montando_contexto
T-083,2026-08-25T04:13:52.388Z,contexto_pronto
T-083,2026-08-25T04:14:11.020Z,bloqueada
T-083,2026-08-25T04:14:11.138Z,contexto_pendente
T-083,2026-08-25T04:14:11.280Z,montando_contexto
T-083,2026-08-25T04:14:37.631Z,contexto_pronto
T-083,2026-08-25T19:25:10.462Z,reivindicada
T-083,2026-08-25T20:26:56.196Z,executando
T-083,2026-08-25T20:31:30.022Z,resultado_entregue
T-083,2026-08-25T20:48:36.683Z,em_revisao
T-083,2026-08-25T20:51:34.356Z,em_conformidade
T-083,2026-08-25T21:08:53.073Z,concluida
T-084,2026-08-20T18:30:28.733Z,
T-084,2026-08-20T19:49:28.780Z,contexto_pendente
T-084,2026-08-20T19:57:55.832Z,montando_contexto
T-084,2026-08-20T20:23:02.265Z,contexto_pronto
T-084,2026-08-20T20:25:32.060Z,reivindicada
T-084,2026-08-20T20:42:02.409Z,executando
T-084,2026-08-20T20:42:13.219Z,resultado_entregue
T-084,2026-08-20T20:55:45.414Z,em_revisao
T-084,2026-08-20T21:07:16.103Z,em_conformidade
T-084,2026-08-24T17:05:25.377Z,devolvida
T-084,2026-08-24T17:05:56.482Z,reivindicada
T-084,2026-08-24T17:06:16.496Z,executando
T-084,2026-08-24T17:06:40.218Z,resultado_entregue
T-084,2026-08-24T17:07:08.045Z,em_revisao
T-084,2026-08-24T17:08:13.442Z,em_conformidade
T-084,2026-08-24T17:42:08.370Z,devolvida
T-084,2026-08-24T17:43:13.532Z,reivindicada
T-084,2026-08-24T17:43:53.622Z,executando
T-084,2026-08-24T17:45:02.442Z,resultado_entregue
T-084,2026-08-24T17:45:37.808Z,em_revisao
T-084,2026-08-24T17:46:24.319Z,em_conformidade
T-084,2026-08-24T17:55:57.290Z,devolvida
T-084,2026-08-24T17:56:38.840Z,reivindicada
T-084,2026-08-24T17:57:45.179Z,executando
T-084,2026-08-24T17:57:52.552Z,resultado_entregue
T-084,2026-08-24T17:58:30.294Z,em_revisao
T-084,2026-08-24T17:59:08.294Z,em_conformidade
T-084,2026-08-25T03:57:02.736Z,concluida
T-085,2026-08-20T20:55:34.020Z,
T-085,2026-08-20T21:49:14.969Z,contexto_pendente
T-085,2026-08-20T21:50:42.437Z,montando_contexto
T-085,2026-08-20T22:01:06.822Z,contexto_pronto
T-085,2026-08-20T22:05:42.623Z,reivindicada
T-085,2026-08-20T23:28:58.133Z,executando
T-085,2026-08-20T23:37:16.870Z,resultado_entregue
T-085,2026-08-20T23:54:30.827Z,em_revisao
T-085,2026-08-21T01:08:09.609Z,bloqueada
T-085,2026-08-21T03:13:17.299Z,contexto_pendente
T-085,2026-08-25T03:33:38.036Z,montando_contexto
T-085,2026-08-25T03:34:47.045Z,contexto_pronto
T-085,2026-08-25T13:05:14.397Z,reivindicada
T-085,2026-08-25T13:16:16.194Z,executando
T-085,2026-08-25T13:16:30.498Z,resultado_entregue
T-085,2026-08-25T13:52:14.268Z,em_revisao
T-085,2026-08-25T13:59:07.716Z,em_conformidade
T-086,2026-08-20T22:54:23.669Z,
T-086,2026-08-21T01:35:55.066Z,contexto_pendente
T-086,2026-08-25T03:13:21.995Z,montando_contexto
T-086,2026-08-25T03:16:46.030Z,contexto_pronto
T-086,2026-08-25T03:25:00.571Z,reivindicada
T-086,2026-08-25T03:41:38.565Z,executando
T-086,2026-08-25T03:41:48.797Z,resultado_entregue
T-086,2026-08-25T03:45:00.103Z,em_revisao
T-086,2026-08-25T03:52:29.623Z,em_conformidade
T-086,2026-08-25T05:51:14.946Z,devolvida
T-086,2026-08-25T06:25:01.357Z,reivindicada
T-086,2026-08-25T08:26:40.307Z,executando
T-086,2026-08-25T08:36:48.393Z,resultado_entregue
T-086,2026-08-25T09:08:34.143Z,em_revisao
T-086,2026-08-25T09:12:29.729Z,em_conformidade
T-086,2026-08-26T03:53:45.303Z,concluida
T-087,2026-08-20T23:10:13.178Z,
T-087,2026-08-21T01:36:22.086Z,contexto_pendente
T-087,2026-08-21T01:39:11.696Z,montando_contexto
T-087,2026-08-21T01:47:31.696Z,contexto_pronto
T-087,2026-08-21T01:49:03.480Z,reivindicada
T-087,2026-08-21T02:45:02.781Z,executando
T-087,2026-08-21T02:45:13.446Z,resultado_entregue
T-087,2026-08-21T03:15:56.281Z,em_revisao
T-087,2026-08-21T04:11:34.922Z,em_conformidade
T-087,2026-08-21T04:30:37.435Z,concluida
T-088,2026-08-20T23:52:48.609Z,
T-088,2026-08-21T02:05:43.898Z,contexto_pendente
T-088,2026-08-21T02:07:31.179Z,montando_contexto
T-088,2026-08-21T02:16:12.442Z,contexto_pronto
T-088,2026-08-21T02:46:08.456Z,reivindicada
T-088,2026-08-21T02:58:43.320Z,executando
T-088,2026-08-21T02:59:00.250Z,resultado_entregue
T-088,2026-08-21T04:09:45.264Z,em_revisao
T-088,2026-08-21T05:14:53.138Z,em_conformidade
T-088,2026-08-21T05:29:50.045Z,concluida
T-089,2026-08-21T03:11:30.826Z,
T-089,2026-08-21T03:49:11.113Z,contexto_pendente
T-089,2026-08-25T03:36:38.138Z,montando_contexto
T-089,2026-08-25T03:36:38.246Z,bloqueada
T-089,2026-08-25T16:34:18.622Z,contexto_pendente
T-089,2026-08-26T04:48:45.354Z,montando_contexto
T-089,2026-08-26T04:57:19.582Z,bloqueada
T-090,2026-08-21T03:11:30.855Z,
T-090,2026-08-21T03:49:38.841Z,contexto_pendente
T-090,2026-08-21T04:03:11.867Z,montando_contexto
T-090,2026-08-21T04:04:13.610Z,contexto_pronto
T-090,2026-08-21T10:58:26.311Z,reivindicada
T-090,2026-08-21T11:56:55.917Z,executando
T-090,2026-08-21T11:57:03.830Z,resultado_entregue
T-090,2026-08-21T12:14:32.150Z,em_revisao
T-090,2026-08-21T13:06:47.627Z,em_conformidade
T-090,2026-08-21T13:52:20.856Z,devolvida
T-090,2026-08-21T14:25:31.697Z,reivindicada
T-090,2026-08-21T16:19:25.681Z,executando
T-090,2026-08-21T16:19:47.597Z,resultado_entregue
T-090,2026-08-21T17:05:43.395Z,em_revisao
T-090,2026-08-21T17:08:47.114Z,em_conformidade
T-090,2026-08-21T17:52:51.206Z,concluida
T-091,2026-08-21T04:07:16.676Z,
T-091,2026-08-21T04:49:03.952Z,contexto_pendente
T-091,2026-08-21T04:51:11.665Z,montando_contexto
T-091,2026-08-21T04:58:37.060Z,contexto_pronto
T-091,2026-08-21T10:59:01.144Z,reivindicada
T-091,2026-08-21T11:15:06.866Z,executando
T-091,2026-08-21T11:15:17.296Z,resultado_entregue
T-091,2026-08-21T11:27:07.924Z,em_revisao
T-091,2026-08-21T11:50:10.990Z,em_conformidade
T-091,2026-08-24T17:09:27.685Z,concluida
T-092,2026-08-21T11:27:01.755Z,
T-092,2026-08-21T13:25:30.001Z,contexto_pendente
T-092,2026-08-25T03:37:01.685Z,montando_contexto
T-092,2026-08-25T03:37:01.833Z,bloqueada
T-092,2026-08-25T16:34:18.822Z,contexto_pendente
T-092,2026-08-26T05:25:16.946Z,montando_contexto
T-092,2026-08-26T05:37:21.940Z,contexto_pronto
T-092,2026-08-26T05:48:48.623Z,reivindicada
T-092,2026-08-26T07:30:55.121Z,executando
T-092,2026-08-26T07:31:12.292Z,resultado_entregue
T-092,2026-08-26T08:00:13.923Z,em_revisao
T-092,2026-08-26T08:17:06.543Z,em_conformidade
T-092,2026-08-26T08:53:46.203Z,bloqueada
T-093,2026-08-21T12:12:33.539Z,
T-093,2026-08-21T13:25:59.708Z,contexto_pendente
T-093,2026-08-21T13:28:21.025Z,montando_contexto
T-093,2026-08-21T13:39:56.973Z,contexto_pronto
T-093,2026-08-21T14:05:42.241Z,reivindicada
T-093,2026-08-21T16:20:15.959Z,executando
T-093,2026-08-21T16:20:24.914Z,resultado_entregue
T-093,2026-08-21T16:37:32.048Z,em_revisao
T-093,2026-08-21T16:50:19.242Z,em_conformidade
T-093,2026-08-24T17:10:47.865Z,devolvida
T-093,2026-08-24T17:11:22.648Z,reivindicada
T-093,2026-08-24T17:11:46.526Z,executando
T-093,2026-08-24T17:15:38.152Z,resultado_entregue
T-093,2026-08-24T17:16:13.487Z,em_revisao
T-093,2026-08-24T17:16:53.248Z,em_conformidade
T-093,2026-08-24T17:48:16.616Z,devolvida
T-093,2026-08-24T17:48:49.807Z,reivindicada
T-093,2026-08-24T17:50:48.338Z,executando
T-093,2026-08-24T17:50:55.845Z,resultado_entregue
T-093,2026-08-24T17:51:32.867Z,em_revisao
T-093,2026-08-24T17:52:01.111Z,em_conformidade
T-093,2026-08-25T03:56:27.457Z,concluida
T-094,2026-08-21T16:35:33.790Z,
T-094,2026-08-21T17:25:34.720Z,contexto_pendente
T-094,2026-08-21T17:28:22.516Z,montando_contexto
T-094,2026-08-21T17:42:33.481Z,contexto_pronto
T-094,2026-08-21T18:06:32.271Z,reivindicada
T-094,2026-08-21T18:13:39.592Z,executando
T-094,2026-08-21T18:25:02.194Z,resultado_entregue
T-094,2026-08-21T18:33:54.385Z,em_revisao
T-094,2026-08-21T21:29:18.463Z,bloqueada
T-094,2026-08-25T04:15:22.641Z,contexto_pendente
T-094,2026-08-25T04:15:22.728Z,montando_contexto
T-094,2026-08-25T04:15:58.036Z,contexto_pronto
T-094,2026-08-25T19:26:05.250Z,reivindicada
T-094,2026-08-25T21:28:07.234Z,executando
T-094,2026-08-25T21:32:30.007Z,resultado_entregue
T-094,2026-08-25T21:48:38.125Z,em_revisao
T-094,2026-08-25T21:51:01.976Z,em_conformidade
T-095,2026-08-21T18:18:19.837Z,
T-095,2026-08-21T21:49:23.759Z,contexto_pendente
T-095,2026-08-21T21:52:03.560Z,montando_contexto
T-095,2026-08-21T22:04:40.212Z,contexto_pronto
T-095,2026-08-21T22:05:44.242Z,reivindicada
T-095,2026-08-21T23:26:22.741Z,executando
T-095,2026-08-21T23:26:31.691Z,resultado_entregue
T-095,2026-08-22T00:02:47.414Z,em_revisao
T-095,2026-08-22T00:26:33.907Z,em_conformidade
T-095,2026-08-24T17:18:13.172Z,devolvida
T-095,2026-08-24T17:18:53.757Z,reivindicada
T-095,2026-08-24T17:20:31.595Z,executando
T-095,2026-08-24T17:20:32.385Z,resultado_entregue
T-095,2026-08-24T17:21:14.521Z,em_revisao
T-095,2026-08-24T17:21:49.494Z,em_conformidade
T-095,2026-08-24T17:24:41.527Z,concluida
T-096,2026-08-21T18:33:18.472Z,
T-096,2026-08-21T22:06:23.953Z,contexto_pendente
T-096,2026-08-21T22:13:27.419Z,montando_contexto
T-096,2026-08-21T22:30:53.379Z,contexto_pronto
T-096,2026-08-21T23:25:42.330Z,reivindicada
T-096,2026-08-24T21:51:58.970Z,executando
T-096,2026-08-24T21:52:08.157Z,resultado_entregue
T-096,2026-08-24T22:27:07.541Z,em_revisao
T-096,2026-08-24T23:25:59.087Z,em_conformidade
T-096,2026-08-24T23:55:09.863Z,concluida
T-097,2026-08-21T18:33:18.493Z,
T-097,2026-08-21T23:26:25.372Z,contexto_pendente
T-097,2026-08-21T23:33:49.342Z,montando_contexto
T-097,2026-08-21T23:46:01.246Z,contexto_pronto
T-097,2026-08-22T00:05:44.472Z,reivindicada
T-097,2026-08-22T00:27:39.666Z,executando
T-097,2026-08-22T00:27:46.386Z,resultado_entregue
T-097,2026-08-24T16:30:10.873Z,em_revisao
T-097,2026-08-24T16:33:49.623Z,em_conformidade
T-097,2026-08-24T17:30:48.378Z,devolvida
T-097,2026-08-24T17:31:24.483Z,reivindicada
T-097,2026-08-24T17:32:16.496Z,executando
T-097,2026-08-24T17:32:23.357Z,resultado_entregue
T-097,2026-08-24T17:33:00.607Z,em_revisao
T-097,2026-08-24T17:33:38.079Z,em_conformidade
T-097,2026-08-24T17:54:17.988Z,concluida
T-098,2026-08-21T18:37:46.168Z,
T-098,2026-08-24T17:59:40.847Z,contexto_pendente
T-098,2026-08-24T18:00:08.386Z,montando_contexto
T-098,2026-08-24T18:01:54.189Z,bloqueada
T-098,2026-08-25T04:16:12.353Z,cancelada
T-099,2026-08-21T18:37:46.192Z,
T-099,2026-08-24T18:02:34.762Z,contexto_pendente
T-099,2026-08-24T18:03:46.713Z,montando_contexto
T-099,2026-08-24T18:03:46.824Z,bloqueada
T-099,2026-08-25T04:16:24.130Z,cancelada
T-100,2026-08-21T22:33:39.785Z,
T-100,2026-08-24T18:04:18.404Z,contexto_pendente
T-100,2026-08-24T18:05:12.845Z,montando_contexto
T-100,2026-08-24T18:07:13.441Z,bloqueada
T-100,2026-08-25T04:16:41.164Z,contexto_pendente
T-100,2026-08-25T04:16:41.292Z,montando_contexto
T-100,2026-08-25T04:16:41.404Z,bloqueada
T-100,2026-08-25T16:34:18.945Z,contexto_pendente
T-100,2026-08-26T05:49:26.070Z,montando_contexto
T-100,2026-08-26T05:54:35.870Z,contexto_pronto
T-100,2026-08-26T06:05:28.513Z,reivindicada
T-100,2026-08-26T07:57:00.005Z,executando
T-100,2026-08-26T07:57:11.861Z,resultado_entregue
T-100,2026-08-26T08:34:18.602Z,em_revisao
T-100,2026-08-26T09:28:34.770Z,bloqueada
T-101,2026-08-22T00:01:23.801Z,
T-101,2026-08-24T18:07:49.980Z,contexto_pendente
T-101,2026-08-24T18:09:01.049Z,montando_contexto
T-101,2026-08-24T18:11:57.832Z,contexto_pronto
T-101,2026-08-24T18:12:37.453Z,reivindicada
T-101,2026-08-24T18:14:27.393Z,executando
T-101,2026-08-24T18:18:14.215Z,resultado_entregue
T-101,2026-08-24T18:18:58.375Z,em_revisao
T-101,2026-08-24T18:23:28.278Z,bloqueada
T-101,2026-08-25T04:17:33.888Z,contexto_pendente
T-101,2026-08-25T04:17:34.019Z,montando_contexto
T-101,2026-08-25T04:18:24.969Z,contexto_pronto
T-101,2026-08-25T19:26:13.249Z,reivindicada
T-101,2026-08-25T19:33:31.054Z,executando
T-101,2026-08-25T19:33:42.152Z,resultado_entregue
T-101,2026-08-25T19:48:35.805Z,em_revisao
T-101,2026-08-25T19:56:54.518Z,em_conformidade
T-101,2026-08-25T20:07:25.995Z,concluida
T-102,2026-08-24T19:18:40.407Z,
T-102,2026-08-24T19:19:09.277Z,contexto_pendente
T-102,2026-08-24T19:20:05.931Z,montando_contexto
T-102,2026-08-24T19:21:56.394Z,contexto_pronto
T-102,2026-08-24T19:22:37.302Z,reivindicada
T-102,2026-08-24T19:23:10.019Z,executando
T-102,2026-08-24T19:24:02.723Z,resultado_entregue
T-102,2026-08-24T19:24:39.841Z,em_revisao
T-102,2026-08-24T19:27:04.780Z,em_conformidade
T-102,2026-08-24T19:30:25.467Z,concluida
T-103,2026-08-24T19:35:42.194Z,
T-103,2026-08-24T19:35:59.879Z,contexto_pendente
T-103,2026-08-24T19:36:40.559Z,montando_contexto
T-103,2026-08-24T19:38:13.214Z,contexto_pronto
T-103,2026-08-24T19:39:00.634Z,reivindicada
T-103,2026-08-24T19:43:12.853Z,executando
T-103,2026-08-24T19:46:17.225Z,resultado_entregue
T-103,2026-08-24T19:46:54.491Z,em_revisao
T-103,2026-08-24T19:50:47.103Z,bloqueada
T-103,2026-08-24T20:54:46.660Z,contexto_pendente
T-103,2026-08-24T20:58:43.632Z,montando_contexto
T-103,2026-08-24T21:01:58.439Z,contexto_pronto
T-103,2026-08-24T21:04:47.446Z,reivindicada
T-103,2026-08-24T21:04:54.265Z,executando
T-103,2026-08-24T21:07:20.693Z,resultado_entregue
T-103,2026-08-24T21:10:21.000Z,em_revisao
T-103,2026-08-24T21:11:03.924Z,em_conformidade
T-103,2026-08-24T21:14:27.502Z,concluida
T-104,2026-08-24T22:26:10.509Z,
T-104,2026-08-24T23:05:06.661Z,contexto_pendente
T-104,2026-08-24T23:06:53.872Z,montando_contexto
T-104,2026-08-24T23:21:22.520Z,contexto_pronto
T-104,2026-08-25T00:48:25.610Z,reivindicada
T-104,2026-08-25T03:06:56.164Z,bloqueada
T-104,2026-08-25T04:18:58.017Z,contexto_pendente
T-104,2026-08-25T04:18:58.116Z,montando_contexto
T-104,2026-08-25T04:18:58.219Z,bloqueada
T-104,2026-08-25T16:34:19.115Z,contexto_pendente
T-104,2026-08-26T06:25:19.634Z,montando_contexto
T-104,2026-08-26T06:32:00.626Z,bloqueada
T-105,2026-08-24T22:53:08.604Z,
T-105,2026-08-25T00:05:06.958Z,contexto_pendente
T-105,2026-08-25T03:52:50.816Z,montando_contexto
T-105,2026-08-25T03:52:59.816Z,bloqueada
T-105,2026-08-25T16:34:19.270Z,contexto_pendente
T-105,2026-08-26T09:05:29.596Z,montando_contexto
T-105,2026-08-26T09:14:00.697Z,bloqueada
T-106,2026-08-24T22:53:08.629Z,
T-106,2026-08-25T00:05:34.811Z,contexto_pendente
T-106,2026-08-25T00:10:11.278Z,montando_contexto
T-106,2026-08-25T00:18:21.370Z,contexto_pronto
T-106,2026-08-25T01:24:58.264Z,reivindicada
T-106,2026-08-25T01:40:00.994Z,executando
T-106,2026-08-25T01:40:09.105Z,resultado_entregue
T-106,2026-08-25T02:11:30.725Z,em_revisao
T-106,2026-08-25T02:26:31.303Z,bloqueada
T-107,2026-08-25T02:11:12.134Z,
T-107,2026-08-25T03:05:10.866Z,contexto_pendente
T-107,2026-08-25T03:53:16.329Z,montando_contexto
T-107,2026-08-25T03:53:17.827Z,bloqueada
T-107,2026-08-25T16:34:19.439Z,contexto_pendente
T-107,2026-08-26T09:48:47.766Z,montando_contexto
T-107,2026-08-26T10:02:32.759Z,contexto_pronto
T-107,2026-08-26T10:03:24.981Z,reivindicada
T-107,2026-08-26T10:03:42.168Z,executando
T-107,2026-08-26T10:16:27.326Z,resultado_entregue
T-107,2026-08-26T10:27:43.659Z,em_revisao
T-107,2026-08-26T11:07:13.270Z,em_conformidade
T-108,2026-08-25T03:44:38.501Z,
T-108,2026-08-25T03:44:54.492Z,contexto_pendente
T-108,2026-08-25T03:44:54.567Z,montando_contexto
T-108,2026-08-25T03:44:54.652Z,bloqueada
T-108,2026-08-25T16:34:19.626Z,contexto_pendente
T-108,2026-08-26T10:05:31.959Z,montando_contexto
T-108,2026-08-26T10:07:49.133Z,bloqueada
T-109,2026-08-25T03:44:38.527Z,
T-109,2026-08-25T03:44:54.742Z,contexto_pendente
T-109,2026-08-25T03:44:54.826Z,montando_contexto
T-109,2026-08-25T03:44:54.898Z,bloqueada
T-109,2026-08-25T16:34:19.845Z,contexto_pendente
T-109,2026-08-26T12:25:54.744Z,montando_contexto
T-109,2026-08-26T12:30:03.738Z,bloqueada
T-110,2026-08-25T10:30:47.413Z,
T-110,2026-08-25T16:25:09.780Z,cancelada
T-111,2026-08-25T10:30:47.440Z,
T-111,2026-08-25T16:25:08.776Z,cancelada
T-112,2026-08-26T10:26:25.174Z,
T-112,2026-08-26T10:48:49.536Z,contexto_pendente
T-112,2026-08-26T10:49:55.245Z,montando_contexto
T-112,2026-08-26T10:54:46.571Z,bloqueada
T-113,2026-08-26T10:26:25.214Z,
T-113,2026-08-26T11:25:22.602Z,contexto_pendente
T-113,2026-08-26T11:28:00.952Z,montando_contexto
T-113,2026-08-26T11:40:41.518Z,contexto_pronto
T-113,2026-08-26T11:41:41.092Z,reivindicada
T-113,2026-08-26T11:41:47.701Z,executando
T-113,2026-08-26T11:53:05.339Z,resultado_entregue
T-113,2026-08-26T12:15:51.092Z,em_revisao
T-113,2026-08-26T12:51:07.663Z,em_conformidade
T-114,2026-08-26T12:13:46.746Z,
T-114,2026-08-26T12:25:23.427Z,contexto_pendente
T-114,2026-08-26T14:05:36.457Z,montando_contexto

## research/tarefas/T-114/outbox/codigo/medir-c2-selecao.js

#!/usr/bin/env node
"use strict";
// T-114 — o argmax de Q cai alguma vez ACIMA do corte de C2, fora do conjunto definidor?
//
// Entrada UNICA: a cadeia congelada do bloco `csv` de "Dados transcritos 2" de
// bundle/instrucoes.md, cujo sha256 e conferido aqui dentro antes de qualquer conta.
// Nao le o repositorio vivo, nao usa rede, nao escreve arquivo nenhum (so stdout).
//
// `vazaoAsOf`, `mediana`, `horas` e `GRADE_W` sao COPIA VERBATIM de "Dados transcritos 1"
// (replay.js de T-106, sha256 dd7b0433...). `carregarCadeias`, `grade` e `main` de la NAO
// foram copiados: eles leem `research/tarefas/` vivo, o que e leitura fora do bundle
// (Instrucoes, ponto 3).

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const BUNDLE = path.resolve(__dirname, "..", "..", "bundle");
const SHA_CADEIA = "af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919";

/* ------------------------------------------------------------------ *
 * BLOCO VERBATIM — replay.js de T-106, "Dados transcritos 1"
 * ------------------------------------------------------------------ */
const HORA = 3_600_000;
const DIA = 24 * HORA;
const TERMINAIS = new Set(["concluida", "falhou", "cancelada"]);
const horas = (ms) => Math.round((ms / HORA) * 10) / 10;

function mediana(v) {
  if (!v.length) return null;
  const s = [...v].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

const GRADE_W = [0.5, 1, 2, 3, 5, 7, 10];

function vazaoAsOf(cadeias, T, gradeW = GRADE_W) {
  const janelas = gradeW.map((w) => ({ w, ms: w * DIA }));
  const porEstado = new Map();
  const paradas = [];
  const acc = (estado) => {
    let a = porEstado.get(estado);
    if (!a) {
      a = { estado, total_ms: 0, passagens: 0, aberto_ms: 0, abertas: 0, rec: new Map() };
      for (const j of janelas) a.rec.set(j.w, []);
      porEstado.set(estado, a);
    }
    return a;
  };

  for (const c of cadeias) {
    const ev = c.eventos.filter((e) => Number.isFinite(e.at) && e.at <= T);
    if (!ev.length) continue;
    for (let i = 0; i < ev.length - 1; i += 1) {
      const estado = i === 0 ? "criada" : ev[i].destino;
      const dt = ev[i + 1].at - ev[i].at;
      if (!estado || !Number.isFinite(dt) || dt < 0) continue;
      const a = acc(estado);
      a.total_ms += dt; a.passagens += 1;
      const fim = ev[i + 1].at;
      for (const j of janelas) if (fim > T - j.ms && fim <= T) a.rec.get(j.w).push(dt);
    }
    const status = ev.length === 1 ? "criada" : ev.at(-1).destino;
    const ultimo = ev.at(-1).at;
    if (!status) continue;
    if (!TERMINAIS.has(status)) {
      const aberto = Math.max(0, T - ultimo);
      const a = acc(status);
      a.total_ms += aberto; a.passagens += 1; a.aberto_ms += aberto; a.abertas += 1;
      paradas.push({ id: c.id, estado: status, horas: horas(aberto) });
    }
  }

  paradas.sort((a, b) => b.horas - a.horas);
  const espera = [...porEstado.values()].map((x) => {
    const fechadas = x.passagens - x.abertas;
    const linha = {
      estado: x.estado,
      horas: horas(x.total_ms),
      passagens: x.passagens,
      media_horas: horas(x.total_ms / x.passagens),
      abertas: x.abertas,
      aberto_horas: horas(x.aberto_ms),
      media_horas_fechadas: fechadas > 0 ? horas((x.total_ms - x.aberto_ms) / fechadas) : null,
      janela: {},
    };
    for (const j of janelas) {
      const v = x.rec.get(j.w);
      linha.janela[j.w] = {
        n: v.length,
        cobertura: x.passagens ? v.length / x.passagens : null,
        media_recente_horas: v.length ? horas(v.reduce((s, d) => s + d, 0) / v.length) : null,
        mediana_recente_horas: v.length ? horas(mediana(v)) : null,
        max_recente_horas: v.length ? horas(Math.max(...v)) : null,
      };
    }
    return linha;
  }).sort((a, b) => b.horas - a.horas);

  return { em: new Date(T).toISOString(), espera_por_estado: espera, gargalo: espera[0] || null, paradas };
}
/* ------------------------- fim do bloco verbatim ------------------------- */

/* --------------------------- entrada congelada --------------------------- */
// Extrai o bloco ` ```csv ` de "Dados transcritos 2" e confere o sha256 declarado.
function carregarCadeiaCongelada() {
  const bruto = fs.readFileSync(path.join(BUNDLE, "instrucoes.md"), "utf8");
  const linhas = bruto.split(/\r?\n/);
  const cerca = "`".repeat(3);
  let ini = -1;
  for (let i = 0; i < linhas.length; i += 1) {
    if (linhas[i] === `${cerca}csv`) { ini = i + 1; break; }
  }
  if (ini < 0) throw new Error("bloco csv de Dados transcritos 2 nao encontrado");
  let fim = ini;
  while (fim < linhas.length && linhas[fim] !== cerca) fim += 1;
  const corpo = `${linhas.slice(ini, fim).join("\n")}\n`;
  const sha = crypto.createHash("sha256").update(corpo).digest("hex");
  if (sha !== SHA_CADEIA) throw new Error(`sha256 da cadeia diverge: ${sha}`);

  const porId = new Map();
  for (const l of corpo.trim().split("\n")) {
    const [id, at, destino] = l.split(",");
    if (!porId.has(id)) porId.set(id, { id, eventos: [] });
    porId.get(id).eventos.push({ at: Date.parse(at), destino: destino || null });
  }
  return { cadeias: [...porId.values()], sha, bytes: Buffer.byteLength(corpo), linhas: corpo.trim().split("\n").length };
}

/* ----------------------------- estatistica ------------------------------ */
// Quantil por interpolacao linear tipo 7 — RES-T-107 secao 1.3, formula fechada integral.
function quantil7(valores, p) {
  const s = [...valores].sort((a, b) => a - b);
  const m = s.length;
  if (!m) return null;
  if (m === 1) return s[0];
  const h = (m - 1) * p;
  const f = Math.floor(h);
  if (f + 1 >= m) return s[m - 1];
  return s[f] + (h - f) * (s[f + 1] - s[f]);
}

// Q(W) = P75/P25 sobre os instantes com n >= 1. Pre-registro 1.3 item 3 e 1.4.
function calcularQ(serie) {
  const v = serie.filter((x) => x !== null && x !== undefined);
  if (!v.length) return { Q: null, m: 0, p25: null, p75: null };
  const p25 = quantil7(v, 0.25);
  const p75 = quantil7(v, 0.75);
  return { Q: p25 === 0 ? Infinity : p75 / p25, m: v.length, p25, p75 };
}

// Ordenacao decrescente em Q; empate resolve pelo W MENOR (RES-T-113 sec. 4 / C3).
function ordenar(qPorW) {
  return GRADE_W
    .filter((w) => qPorW[w].Q !== null)
    .sort((a, b) => (qPorW[b].Q - qPorW[a].Q) || (a - b));
}

/* -------------------------------- grades -------------------------------- */
const iso = (ms) => new Date(ms).toISOString().replace(".000Z", "Z");

const G1 = [
  "2026-08-25T06:00:00Z", "2026-08-25T12:00:00Z", "2026-08-25T18:00:00Z",
  "2026-08-26T00:00:00Z", "2026-08-26T06:00:00Z", "2026-08-26T12:00:00Z",
];
const G2 = ["20", "21", "22", "23", "24"].map((d) => `2026-08-${d}T15:00:00Z`);
const G3 = (() => {
  const out = [];
  for (let t = Date.parse("2026-08-20T03:00:00Z"); t <= Date.parse("2026-08-26T09:00:00Z"); t += 6 * HORA) {
    out.push(iso(t));
  }
  return out;
})();
const S = [];
for (let k = 0; k + 5 <= G3.length; k += 1) S.push({ nome: `S${k + 1}`, instantes: G3.slice(k, k + 5) });

const GRADES = [
  { nome: "G1", instantes: G1 },
  { nome: "G2", instantes: G2 },
  { nome: "G3", instantes: G3 },
  ...S,
];

// Conjunto DEFINIDOR (Instrucoes) — instantes proibidos. Conferido em codigo, nao suposto.
const DEFINIDOR = new Set([
  ...["20", "21", "22", "23", "24"].map((d) => `2026-08-${d}T12:00:00Z`),
  ...(() => {
    const o = [];
    for (let t = Date.parse("2026-08-20T00:00:00Z"); t <= Date.parse("2026-08-25T00:00:00Z"); t += 6 * HORA) o.push(iso(t));
    return o;
  })(),
]);

/* --------------------------------- N1 ----------------------------------- */
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function embaralhar(v, rnd) {
  const a = [...v];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ------------------------------- medicao -------------------------------- */
function medirGrade(cadeias, instantes) {
  const saidas = instantes.map((s) => vazaoAsOf(cadeias, Date.parse(s)));
  const gargalos = saidas.map((x) => x.gargalo);
  const porW = {};
  for (const w of GRADE_W) {
    const cel = gargalos.map((g) => (g ? g.janela[w] : { n: 0, cobertura: null, media_recente_horas: null }));
    const n = cel.map((c) => c.n);
    const cobertura = cel.map((c) => c.cobertura);
    const s = cel.map((c) => c.media_recente_horas);
    const covMed = mediana(cobertura.filter((x) => x !== null));
    const q = calcularQ(s);
    const validos = s.filter((x) => x !== null && x > 0);
    porW[w] = {
      w, n, cobertura, s, covMediana: covMed,
      c2: covMed !== null && covMed <= 0.5,
      guarda: q.m >= 3,             // RES-T-106 sec. 1.4: m < 3 => W inadmissivel
      vacuo: n.some((x) => x === 0), // OP-450: admitido com n = 0 em algum instante
      A: validos.length ? Math.round((Math.max(...validos) / Math.min(...validos)) * 10) / 10 : null,
      ...q,
    };
  }
  const ordem = ordenar(porW);
  const admissiveis = GRADE_W.filter((w) => porW[w].c2);
  const corte = admissiveis.length ? admissiveis[admissiveis.length - 1] : null;
  // N0: prefixo? monotonia da cobertura em W, por instante e na mediana.
  const prefixo = admissiveis.length === 0
    || GRADE_W.slice(0, admissiveis.length).every((w, i) => w === admissiveis[i]);
  let monoInstante = true;
  for (let t = 0; t < instantes.length; t += 1) {
    for (let i = 1; i < GRADE_W.length; i += 1) {
      const a = porW[GRADE_W[i - 1]].cobertura[t];
      const b = porW[GRADE_W[i]].cobertura[t];
      if (a !== null && b !== null && b < a) monoInstante = false;
    }
  }
  let monoMediana = true;
  for (let i = 1; i < GRADE_W.length; i += 1) {
    const a = porW[GRADE_W[i - 1]].covMediana;
    const b = porW[GRADE_W[i]].covMediana;
    if (a !== null && b !== null && b < a) monoMediana = false;
  }
  return {
    instantes, gargalos: gargalos.map((g) => (g ? g.estado : null)), porW, ordem,
    admissiveis, corte, prefixo, monoInstante, monoMediana,
    argmax: ordem[0] ?? null,
    segundo: ordem[1] ?? null,
    degenerada: admissiveis.length === 0,
  };
}

function n1(grade, seeds) {
  const { instantes, porW } = grade;
  const reprovados = new Set(GRADE_W.filter((w) => !porW[w].c2));
  // matriz [instante][indice de W] dos s, nulos inclusive (preserva a marginal por instante)
  const M = instantes.map((_, t) => GRADE_W.map((w) => porW[w].s[t]));
  let acertos = 0;
  for (let seed = 1; seed <= seeds; seed += 1) {
    const rnd = mulberry32(seed);
    const perm = M.map((linha) => embaralhar(linha, rnd));
    const q = {};
    for (let i = 0; i < GRADE_W.length; i += 1) {
      q[GRADE_W[i]] = calcularQ(perm.map((linha) => linha[i]));
    }
    const ordem = ordenar(q);
    if (ordem.length && reprovados.has(ordem[0])) acertos += 1;
  }
  return acertos / seeds;
}

/* ---------------------------- ground truth ------------------------------ */
const GT = {
  instantes: ["20", "21", "22", "23", "24"].map((d) => `2026-08-${d}T12:00:00Z`),
  estados: ["criada", "criada", "criada", "contexto_pendente", "contexto_pendente"],
  n: { 0.5: [6, 6, 0, 0, 0], 1: [9, 14, 6, 0, 0], 2: [18, 23, 20, 6, 0], 3: [28, 32, 29, 21, 6], 5: [36, 47, 48, 44, 36], 7: [56, 69, 56, 54, 50], 10: [77, 91, 88, 77, 76] },
  cov: { 0.5: 0.000, 1: 0.059, 2: 0.198, 3: 0.287, 5: 0.450, 7: 0.554, 10: 0.871 },
  A: { 0.5: 3.2, 1: 2.7, 2: 8.2, 3: 9.1, 5: 1.8, 7: 2.0, 10: 2.5 },
  Q: { 0.5: 1.71, 1: 1.74, 2: 3.75, 3: 3.13, 5: 1.07, 7: 1.60, 10: 2.15 },
  m: { 0.5: 2, 1: 3, 2: 4, 3: 5, 5: 5, 7: 5, 10: 5 },
};

function verificarGroundTruth(cadeias, out) {
  const g = medirGrade(cadeias, GT.instantes);
  let ok = 0; let falhas = 0; const detalhe = [];
  const cmp = (rotulo, esperado, obtido) => {
    const bate = esperado === obtido;
    if (bate) ok += 1; else { falhas += 1; detalhe.push(`${rotulo}: esperado ${esperado}, obtido ${obtido}`); }
  };
  GT.estados.forEach((e, i) => cmp(`estado[${i}]`, e, g.gargalos[i]));
  for (const w of GRADE_W) {
    GT.n[w].forEach((e, i) => cmp(`n(${w})[${i}]`, e, g.porW[w].n[i]));
    cmp(`cov(${w})`, GT.cov[w].toFixed(3), g.porW[w].covMediana === null ? "-" : g.porW[w].covMediana.toFixed(3));
    cmp(`A(${w})`, GT.A[w], g.porW[w].A);
    cmp(`Q(${w})`, GT.Q[w].toFixed(2), Number.isFinite(g.porW[w].Q) ? g.porW[w].Q.toFixed(2) : String(g.porW[w].Q));
    cmp(`m(${w})`, GT.m[w], g.porW[w].m);
  }
  out.push("## 0. GROUND TRUTH — grade primaria ja publicada, celula a celula");
  out.push("");
  out.push(`estados por instante obtidos: ${g.gargalos.join(" / ")}`);
  out.push(`estados por instante publicados: ${GT.estados.join(" / ")}`);
  out.push("");
  out.push("| W (d) | n por instante (obtido) | n publicado | cob. med. obtida | publicada | A obtido | publicado | Q obtido | publicado | m obtido | publicado |");
  out.push("|--:|---|---|--:|--:|--:|--:|--:|--:|--:|--:|");
  for (const w of GRADE_W) {
    const p = g.porW[w];
    out.push(`| ${w} | ${p.n.join("/")} | ${GT.n[w].join("/")} | ${p.covMediana.toFixed(3)} | ${GT.cov[w].toFixed(3)} | ${p.A} | ${GT.A[w]} | ${Number.isFinite(p.Q) ? p.Q.toFixed(2) : p.Q} | ${GT.Q[w].toFixed(2)} | ${p.m} | ${GT.m[w]} |`);
  }
  out.push("");
  out.push(`**celulas conferidas: ${ok + falhas} | iguais: ${ok} | divergentes: ${falhas}**`);
  if (falhas) { out.push(""); out.push("DIVERGENCIAS:"); for (const d of detalhe) out.push(`- ${d}`); }
  out.push("");
  return falhas === 0;
}

/* --------------------------------- main --------------------------------- */
function main() {
  const out = [];
  const { cadeias, sha, bytes, linhas } = carregarCadeiaCongelada();
  out.push("# T-114 — saida bruta de medir-c2-selecao.js");
  out.push("");
  out.push(`cadeia congelada: ${linhas} linhas, ${bytes} B, ${cadeias.length} tarefas, sha256 ${sha} (CONFERIDO contra o valor das Instrucoes)`);
  out.push("");

  const gtOk = verificarGroundTruth(cadeias, out);
  if (!gtOk) {
    out.push("GROUND TRUTH FALHOU — nenhum resultado deste programa vale (papel, secao 3). Abortando.");
    process.stdout.write(`${out.join("\n")}\n`);
    process.exitCode = 1;
    return;
  }

  // Conferencia em codigo: nenhuma grade toca o conjunto definidor.
  const colisoes = [];
  for (const gr of GRADES) for (const t of gr.instantes) if (DEFINIDOR.has(t)) colisoes.push(`${gr.nome}:${t}`);
  out.push("## 1. Conferencia das grades contra o conjunto definidor");
  out.push("");
  out.push(`grades: ${GRADES.length} | G1 ${G1.length} | G2 ${G2.length} | G3 ${G3.length} | S1..S${S.length} de 5 cada`);
  out.push(`instantes definidores testados (grade primaria + secundaria): ${DEFINIDOR.size}`);
  out.push(`colisoes: ${colisoes.length ? colisoes.join(", ") : "NENHUMA"}`);
  out.push(`G2 contido em G3: ${G2.every((t) => G3.includes(t)) ? "SIM (declarado nas Instrucoes)" : "NAO"}`);
  out.push("");

  const SEEDS = 200;
  const resultados = [];
  out.push("## 2. Por grade");
  out.push("");
  for (const gr of GRADES) {
    const g = medirGrade(cadeias, gr.instantes);
    const theta = n1(g, SEEDS);
    const iArg = GRADE_W.indexOf(g.argmax);
    const iCorte = g.corte === null ? -1 : GRADE_W.indexOf(g.corte);
    const r = { nome: gr.nome, g, theta, iArg, iCorte };
    resultados.push(r);
    out.push(`### ${gr.nome} — ${gr.instantes.length} instantes: ${gr.instantes[0]} .. ${gr.instantes.at(-1)}`);
    out.push("");
    out.push(`gargalo por instante: ${g.gargalos.join(" / ")}`);
    out.push("");
    out.push("| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |");
    out.push("|--:|---|---|--:|--:|:-:|:-:|--:|--:|");
    for (const w of GRADE_W) {
      const p = g.porW[w];
      const marca = w === 0.5 ? " *" : "";
      const vac = p.vacuo && p.c2 ? " [vacuo]" : "";
      out.push(`| ${w}${marca} | ${p.n.join("/")} | ${p.s.map((x) => (x === null ? "—" : x)).join("/")} | ${p.m} | ${p.covMediana === null ? "—" : p.covMediana.toFixed(3)} | ${p.c2 ? "ok" : "reprova"}${vac} | ${p.guarda ? "ok" : "reprova"} | ${p.Q === null ? "—" : (Number.isFinite(p.Q) ? p.Q.toFixed(2) : "INF")} | ${p.A === null ? "—" : p.A} |`);
    }
    out.push("");
    out.push(`ordem de Q (desc, empate: W menor): ${g.ordem.join(" > ")}`);
    out.push(`argmax = ${g.argmax} (indice ${iArg + 1}/7) | segundo = ${g.segundo} | corte de C2 = ${g.corte === null ? "NENHUM (degenerada)" : `${g.corte} (indice ${iCorte + 1}/7)`}`);
    out.push(`argmax admissivel por C2 (a): ${g.argmax === null ? "—" : (g.porW[g.argmax].c2 ? "SIM" : "NAO")} | segundo admissivel: ${g.segundo === null ? "—" : (g.porW[g.segundo].c2 ? "SIM" : "NAO")}`);
    out.push(`argmax admissivel por C2+guarda (b): ${g.argmax === null ? "—" : ((g.porW[g.argmax].c2 && g.porW[g.argmax].guarda) ? "SIM" : "NAO")}`);
    out.push(`N0 — admissivel e prefixo: ${g.prefixo ? "SIM" : "NAO"} | cobertura monotona em W por instante: ${g.monoInstante ? "SIM" : "NAO"} | na mediana: ${g.monoMediana ? "SIM" : "NAO"} | corte a direita do argmax: ${iCorte >= iArg ? "SIM" : "NAO"}`);
    out.push(`N1 — theta (${SEEDS} seeds) = ${theta.toFixed(3)}`);
    out.push("");
  }

  // Sintese
  out.push("## 3. Sintese");
  out.push("");
  const naoDegeneradas = resultados.filter((r) => !r.g.degenerada);
  const argmaxInadmissivel = naoDegeneradas.filter((r) => r.g.argmax !== null && !r.g.porW[r.g.argmax].c2);
  const segundoInadmissivel = naoDegeneradas.filter((r) => r.g.segundo !== null && !r.g.porW[r.g.segundo].c2);
  const argmaxInadmissivelB = naoDegeneradas.filter((r) => r.g.argmax !== null && !(r.g.porW[r.g.argmax].c2 && r.g.porW[r.g.argmax].guarda));
  const argmaxDistintos = [...new Set(resultados.map((r) => r.g.argmax))];
  const cortesDistintos = [...new Set(resultados.map((r) => r.g.corte))];
  const sFamilia = resultados.filter((r) => r.nome.startsWith("S"));
  const argmaxFamilia = [...new Set(sFamilia.map((r) => r.g.argmax))];
  const thetas = resultados.map((r) => r.theta);
  const media = thetas.reduce((a, b) => a + b, 0) / thetas.length;
  const sigma = Math.sqrt(thetas.reduce((a, b) => a + (b - media) ** 2, 0) / thetas.length);

  out.push(`grades medidas: ${resultados.length} | degeneradas (C2 nao admite nenhum W): ${resultados.length - naoDegeneradas.length}`);
  out.push(`grades com argmax INADMISSIVEL por C2 (a, governante): ${argmaxInadmissivel.length}${argmaxInadmissivel.length ? ` — ${argmaxInadmissivel.map((r) => r.nome).join(", ")}` : ""}`);
  out.push(`grades com segundo INADMISSIVEL por C2: ${segundoInadmissivel.length}${segundoInadmissivel.length ? ` — ${segundoInadmissivel.map((r) => r.nome).join(", ")}` : ""}`);
  out.push(`grades com argmax INADMISSIVEL por C2+guarda (b): ${argmaxInadmissivelB.length}${argmaxInadmissivelB.length ? ` — ${argmaxInadmissivelB.map((r) => r.nome).join(", ")}` : ""}`);
  out.push(`argmax distintos entre as 25: ${argmaxDistintos.join(", ")}`);
  out.push(`cortes de C2 distintos entre as 25: ${cortesDistintos.join(", ")}`);
  out.push(`familia deslizante S1..S${sFamilia.length}: janelas DISTINTAS por argmax: ${argmaxFamilia.join(", ")} (NAO sao 22 medicoes independentes — 4 de 5 instantes sao comuns a vizinhas)`);
  out.push(`N0 — grades em que o admissivel NAO e prefixo: ${resultados.filter((r) => !r.g.prefixo).map((r) => r.nome).join(", ") || "nenhuma"}`);
  out.push(`N0 — grades em que a cobertura NAO e monotona em W por instante: ${resultados.filter((r) => !r.g.monoInstante).map((r) => r.nome).join(", ") || "nenhuma"}`);
  out.push(`N0 — grades em que o corte NAO fica a direita do argmax: ${resultados.filter((r) => r.iCorte < r.iArg).map((r) => r.nome).join(", ") || "nenhuma"}`);
  out.push(`N1 — theta medio = ${media.toFixed(4)} +/- ${sigma.toFixed(4)} | min = ${Math.min(...thetas).toFixed(3)} | max = ${Math.max(...thetas).toFixed(3)} | seeds por grade = ${SEEDS}`);
  out.push(`N1 — limiar de poder pre-registrado: theta >= 0,100. Atingido? ${media >= 0.1 ? "SIM" : "NAO"}`);
  out.push(`vacuidade (OP-450) — grades em que algum W admitido por C2 tem n = 0 em algum instante: ${resultados.filter((r) => GRADE_W.some((w) => r.g.porW[w].c2 && r.g.porW[w].vacuo)).length}`);
  out.push(`Q infinito (P25 = 0) — ocorrencias: ${resultados.flatMap((r) => GRADE_W.filter((w) => r.g.porW[w].Q === Infinity).map((w) => `${r.nome}:W=${w}`)).join(", ") || "nenhuma"}`);
  out.push("");
  const disparaLiteral = resultados.every((r) => r.g.argmax !== null && r.g.porW[r.g.argmax].c2 && r.g.segundo !== null && r.g.porW[r.g.segundo].c2);
  const disparaNaoDeg = naoDegeneradas.every((r) => r.g.argmax !== null && r.g.porW[r.g.argmax].c2 && r.g.segundo !== null && r.g.porW[r.g.segundo].c2);
  out.push(`CRITERIO DE MORTE — veredito literal (todas as 25): ${disparaLiteral ? "DISPARA" : "nao dispara"}`);
  out.push(`CRITERIO DE MORTE — veredito nao-degenerado (GOVERNANTE, pre-registro 1.4): ${disparaNaoDeg ? "DISPARA" : "nao dispara"}`);
  out.push("");
  out.push("* W = 0,5d marcado em toda tabela em que aparece (RC-T-106 achado 3).");

  process.stdout.write(`${out.join("\n")}\n`);
}

main();

## research/tarefas/T-114/outbox/propostas.md

---
id: PROP-T-114
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-26
atualizado_em: 2026-08-26
decidido_por: agente-2
decididas: 3
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### tarefa: medir se o argmax inadmissivel de S19 e S20 sobrevive a perturbacao da ordem do arredondamento de horas()
- decidido_por: agente-2

- objetivo: em S19 e S20 o argmax de Q e W = 10d, reprovado por C2, mas os sete Q cabem entre 1,00 e 1,82 e a margem para o segundo e 1,197x em S19 e 1,061x em S20 (RES-T-114 secoes 3.2 e 7.2); medir se o argmax continua sendo 10d quando cada s(W,t) e perturbado por um ruido uniforme de amplitude 0,05 h — exatamente meio passo do arredondamento que `horas()` de replay.js aplica (`Math.round(ms/HORA*10)/10`) —, sobre >= 200 seeds, reportando a fracao de seeds em que o argmax permanece inadmissivel por C2.
- morte: se em menos de 50% das seeds o argmax de S19 permanecer inadmissivel por C2, entao o unico resultado positivo de T-114 e artefato do arredondamento do instrumento e nao propriedade da serie, e a tarefa **falha** — e esse registro derruba a secao 3.2 de RES-T-114, que e o proposito de a tarefa existir.
- classe: plataforma
- papel: agente-cientifico
- porque: RES-T-114 secao 7.2 declara este teste como "o teste que falta" e explicitamente NAO o faz, porque ele nao estava pre-registrado no bundle e acrescenta-lo depois de ver o resultado seria escolher instrumento vendo o teste — o vicio de R-08. O ganho concreto: T-114 e a unica medicao do projeto em que C2 chega a mudar a selecao, e ela repousa sobre uma diferenca de 0,30 em Q num intervalo de 0,80, com s ja arredondado a 0,1 h na origem. O que se perde ao nao fazer: a secao 3.2 de RES-T-114 vira, por inercia, "existe evidencia de que C2 exerce selecao", sem que ninguem tenha medido se essa evidencia sobrevive ao proprio quantum do instrumento. O bundle precisa da cadeia congelada (sha256 af09e376..., 57.505 B), de outbox/codigo/medir-c2-selecao.js de T-114 e de RES-T-114; nao precisa de replay vivo.

### tarefa: medir se C1 muda a selecao de C3, com a mesma forma com que T-114 mediu C2
- decidido_por: agente-2

- objetivo: C1 (`mediana_t n(W,t) >= 10`, RES-T-106 secao 1.4) e um filtro puro e monotono em W como C2, mas em sentido OPOSTO — corta um prefixo de W pequeno em vez de um sufixo de W grande —, e nunca foi medido contra a selecao; medir, sobre as mesmas 25 grades pre-registradas no bundle de T-114 e com o mesmo instrumento, em quantas delas o argmax de A (a grandeza que C3 maximiza) e reprovado por C1, e em quantas o conjunto admissivel por C1 e de fato um prefixo.
- morte: se em todas as 25 grades o argmax de A for admissivel por C1, e o segundo tambem, entao C1 nunca se exerce sobre a selecao no regime observado e a tarefa **falha** — pela mesma forma do criterio de T-114, e com o mesmo efeito: o registro da falha e o que autoriza discutir se C1 sobrevive como etapa separada.
- classe: plataforma
- papel: agente-cientifico
- porque: RES-T-114 secao 11 nomeia C1+C3 como a frente candidata de custo baixo e risco alto de falsa analogia, e diz por que: C1 e C2 sao ambos monotonos mas em direcoes opostas, entao a conclusao de T-114 NAO transfere sem refazer a analise de direcao. O ganho concreto: as 25 grades, o ground truth e o instrumento ja existem e ja foram conferidos (68 de 68 celulas), entao a medicao custa o replay e nada mais. O que se perde ao nao fazer: o criterio C tem tres etapas e duas nunca foram testadas contra a selecao que elas filtram; C2 ganhou um dado e C1 continua no criterio pela mesma inercia que RC-T-106 achado 5 nomeia. NAO e duplicata de T-114: la o filtro corta a cauda alta e a estatistica e Q; aqui o filtro corta a cauda baixa e a estatistica e A.

### oportunidade: a etapa 0 de T-114 foi executada por agente-1 e a etapa 1 por agente-3, mas o papel agente-cientifico e o DESPERTAR sustentam a aposentadoria de montador-contexto na premissa de que montar e executar sao o mesmo ator por desenho
- decidido_por: agente-2

- tipo: defeito
- classe: divergencia-nao-comparada
- papel-alvo: diretor
- porque: medido na cadeia de eventos de T-114, congelada no proprio bundle. Eventos 000003 (`contexto_pendente -> montando_contexto`) e 000004 (`montando_contexto -> contexto_pronto`) tem `ator: agente-1`; o evento 000005 (`contexto_pronto -> reivindicada`) tem `ator: agente-3`, servido pelo despertar com o motivo "contexto montado e investimento feito; executar antes de montar outro". O papel `agente-cientifico` abre dizendo que ele "executa uma tarefa e **monta o proprio bundle antes** — a montagem e a etapa 0 deste papel", e `DESPERTAR.md` secao 1 diz que a recusa entre montador e executor "caiu junto com o papel: hoje eles sao o mesmo ator por desenho". Em T-114 eles nao foram. O ganho concreto: o controle que substituiu aquela recusa e prova escrita — `prova-contexto.md` mais a pergunta 10 do `revisor-critico` — e esse controle foi calibrado para o caso em que quem escolhe as fontes e quem quer executar; quando os dois sao atores diferentes, o executor herda um bundle cujas exclusoes ele nao pode alargar (papel, secao 10) e cuja escolha ele nao assinou, o que e a situacao do papel aposentado sem a recusa que o protegia. O que se perde ao nao fazer: nao se sabe se isto e desenho (o despertar prefere reaproveitar contexto pronto a deixar tarefa parada) ou deriva, e a decisao de PAPEIS.md secao 8 fica com a premissa "mesmo ator por desenho" nao valendo em pelo menos um caso medido, sem que nada registre isso. Nao proponho o conserto: escolher entre "o despertar so serve `contexto_pronto` a quem montou" e "o texto do papel e do DESPERTAR passa a admitir os dois atores" e decisao de fluxo, e e do `diretor`.

## Decisão de agente-2 em 2026-08-26

- **criada** `T-115` — medir se o argmax inadmissivel de S19 e S20 sobrevive a perturbacao da ordem do arredondamento de horas()
- **criada** `T-116` — medir se C1 muda a selecao de C3, com a mesma forma com que T-114 mediu C2
- **encaminhada** 3 (a etapa 0 de T-114 foi executada por agente-1 e a etapa 1 por agente-3, mas o papel agente-cientifico e o DESPERTAR sustentam a aposentadoria de montador-contexto na premissa de que montar e executar sao o mesmo ator por desenho): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'

## research/revisoes/RC-T-114-as-25-grades-reproduzem-byte-a-byte-sob-implementacao-indepe.md

---
id: RC-T-114
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-114
ator: agente-2
severidade: maior
estado: aberta
origem: T-114 revisao critica de merito
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# RC-T-114 — as 25 grades reproduzem byte a byte sob implementacao independente e a rival do arredondamento cai em 1000 de 1000 seeds, mas o unico episodio positivo e a recuperacao de uma parada de 64,04 h da propria agenda (3x a segunda maior lacuna, com chegadas no minimo de 5 por dia) e nao a inundacao de fila que a secao 7.5 declara

## Contrato e execução

**O que a entrega promete afirmar.** Que existe ao menos uma grade de instantes fora do
conjunto definidor em que o argmax de `Q` sobre os sete `W` é um `W` que `C2` reprova — isto
é, que `C2` chega a mudar a seleção — e, por consequência, que a metade *empírica* da
explicação rival de `RC-T-113` achado 2 ("argmax em `W` pequeno") é regularidade e não
necessidade.

**O que o artefato de fato mede.** Replay determinista de `vazaoAsOf` sobre uma cadeia
congelada de 1.296 eventos, em 25 grades pré-registradas no bundle, com dois controles (N0
estrutural, N1 de permutação com 200 seeds por grade). O critério de morte não dispara: em
`S19` e `S20` o argmax é `W = 10d`, cobertura mediana `0,688`, reprovado por `C2`, com corte
em `5d`.

**Reproduzi a medição inteira por implementação independente**, escrita a partir das
definições de `RES-T-114` §1.3 e dos "Dados transcritos 1/2" das Instruções, sem copiar
`medir-c2-selecao.js`. Ela reproduz o ground truth 68/68 e os valores de `S16` a `S20` célula
a célula. **A execução está correta.** A lacuna não é de medição.

**A lacuna é de caracterização do regime.** A entrega nomeia o episódio positivo como *"uma
inundação da fila"* (§7.5) e *"um surto de fila"* (§10 limitação 1), e é dessa nomeação que
saem a limitação 1, o teste de replicação que a §7.5 propõe (*"o mesmo surto deveria produzir
o mesmo efeito em outro período de inundação da fila"*) e o argumento de transferência da
§11. Medido na própria cadeia congelada, o episódio não é uma inundação: é a **recuperação de
uma parada de 64,04 h da agenda**, e as chegadas naquele período estavam no mínimo da série.

## Achados

### Achado 1 — `maior`. O episódio positivo é a recuperação de uma parada de 64,04 h da própria agenda, não uma inundação de fila; a §7.5 nomeia o regime errado e o teste de replicação que ela propõe mira o objeto errado

**Medido sobre `outbox/tabelas/cadeia_congelada.csv`, a única entrada do replay.**

1. **A maior lacuna da cadeia inteira tem `64,04 h`** — de `2026-08-22T00:27:46.386Z` a
   `2026-08-24T16:30:10.873Z`. A segunda maior tem `21,15 h`. A parada é **3,03x** a segunda
   e é um outlier isolado, não a cauda de uma distribuição;
2. **`2026-08-23` tem ZERO eventos** e `2026-08-22` tem 6, contra 157 em 20/ago e 110 em
   21/ago. Depois: 178 em 24/ago e 211 em 25/ago;
3. **Não houve inundação de chegadas.** Tarefas com primeiro evento: **5** em 24/ago e **5**
   em 25/ago, contra 27 em 12/ago, 17 em 20/ago e 12 em 21/ago. Os 374 eventos da janela do
   episódio são backlog **drenando**, não trabalho **chegando**.

**O mecanismo, e é o que liga a parada ao argmax.** Os instantes de `S19` são
`2026-08-24T15:00Z` a `2026-08-25T15:00Z`. O primeiro deles cai **antes** da retomada
(`16:30:10Z`), e é por isso que `W = 0,5/1/2` têm `n = 0` ali. Depois da retomada, as janelas
estreitas enchem-se só de fechamentos cuja duração é a própria parada — `s = 42 a 50,5 h`,
quase constante, logo `Q ~ 1,07`. `W = 10d` é a janela cujo `media_recente_horas` ainda está
**em trânsito**: vai de `7,4 h` (fechamentos pré-parada) a `25 h`, dispersão `P75/P25 = 1,82`,
a maior das sete. **O argmax em `10d` é a assinatura do transiente de recuperação, e a largura
da janela decide qual `W` ainda não saturou.**

**Por que isto reduz o escopo, e o que sobrevive.** A afirmação determinista — *"em `S19` e
`S20`, `C2` mudaria a seleção de `10d` para `5d`"* — **sobrevive**: eu a reproduzi. A
afirmação de *regime* não sobrevive como escrita, e com ela caem três derivações:

- o teste de distinção da §7.5 (*"outro período de inundação da fila"*) mira um objeto que a
  série não contém e que não é o objeto certo: o certo é **outra parada de duração
  comparável**, e a cadeia congelada não tem nenhuma — a segunda maior é `21,15 h`, um terço;
- a limitação 1 da §10 (*"não há réplica, e o dado congelado não contém outro surto
  comparável"*) está certa na conclusão e errada na razão, e a razão certa é mais forte:
  não é que falte um segundo surto, é que o evento é **único por construção** na série;
- a §11 transfere a "estrutura abstrata" invocando o regime; com o regime renomeado, a
  transferência precisa dizer que a quebra da monotonia empírica foi observada **em um
  transiente de retomada**, não em operação.

**Menor conserto** (não altera nenhuma medição, nem a tabela da §3): reescrever a §7.5 para
declarar a parada de `64,04 h` com as três medições acima; trocar o teste de distinção por
*"outra parada de duração comparável, que a cadeia congelada não contém"*; e acrescentar à
§10 limitação 1 a frase que o dado sustenta — o efeito vive no transiente de recuperação de
uma parada que é 3x a segunda maior lacuna da série.

### Achado 2 — `menor`. O critério de sucesso da §1.5 é satisfeito com probabilidade próxima de 1 sob o próprio modelo nulo da entrega, e a §9 carimba `passou` sem publicar esse número

O critério de sucesso é *"existe **pelo menos uma** das 25 grades ... em que o argmax de `Q`
seja um `W` que `C2` reprova"*. A entrega mede `theta` — a fração de seeds de N1 em que o
argmax cai acima do corte — e publica `theta` grade a grade na tabela da §3.

**A grade que a §3.2 nomeia como o caso de sucesso é `S19`, e a mesma tabela lhe atribui
`theta = 0,270`.** Isto é: sob permutação de rótulo, `S19` sozinha produz um argmax
inadmissível em **27% das realizações**. Esta leitura não depende de independência entre
grades — é uma grade, o seu próprio `theta`.

Tomando as 25 `theta` como independentes (o que **não** são, e a entrega diz isso corretamente
na §5), `P(nenhuma grade inadmissível | nulo) = 0,000693`, logo o critério de sucesso é
satisfeito por acaso em **99,93%** das realizações. Registro o número com a ressalva de
independência que a própria entrega impõe, e por isso o achado é `menor` e repousa no `theta`
de `S19`, que não precisa dela.

**A entrega chega perto e para.** A §5 mede que `2/25 = 0,080` observado é **menor** que
`0,247` esperado sob o nulo e declara que *"a leitura que esse poder autoriza é a oposta da
que parece"*; a §9 diz que `passou` significa *"apenas que a execução satisfez o critério
pré-registrado"*. O que falta é ligar as duas: o critério pré-registrado que `passou`
certifica é um critério que o acaso satisfaz. Por isso é `menor` e não `maior` — a conclusão
já está hedgeada nas §8 e §13, e nenhuma afirmação da entrega depende de o critério
discriminar.

**Menor conserto:** acrescentar uma linha à §9, ao lado de `passou`: *"o critério de sucesso
da §1.5 é satisfeito por `S19` sozinha em 27% das seeds de N1, e portanto satisfazê-lo não é
evidência; o resultado que vale é a afirmação determinista da §3.2, não o carimbo `passou`."*

### Achado 3 — `menor`. A premissa da §7.2 está errada: a proximidade dos `Q` não é imprecisão dos `Q`, e a rival do arredondamento cai em 1000 de 1000 seeds

A §7.2 declara *"o teste que falta"* — perturbar `s` na ordem do arredondamento de `horas()`
(`0,05 h`) — e não o faz, corretamente, por não estar pré-registrado. Mas a razão que ela dá
para o teste importar não se sustenta: ela vai de *"os sete `Q` cabem entre `1,00` e `1,82`"*
(proximidade) para *"a distância entre 'o argmax é inadmissível' e 'o argmax é `5d`' é da
ordem de `0,3` em `Q`"* (fragilidade). São coisas diferentes. Cada `Q` é uma razão de
quantis de valores de `s` entre `7,4` e `50,5 h`; uma incerteza de `0,05 h` propaga para
`Q` na ordem de `0,5%`, isto é, cerca de `0,009` em `Q(10d) = 1,82` — cerca de **30x menor**
que a margem de `0,30` para o segundo colocado.

**Rodei o teste como crítico** (papel §2 pergunta 2 e §6): `s(W,t) + U(-0,05; +0,05)` por
célula, 1.000 seeds, `mulberry32`, sobre os valores de `s` que a minha reimplementação
produziu. **`S19`: argmax permanece `10d` e inadmissível em 1000/1000. `S20`: 1000/1000.** A
explicação rival do arredondamento **não sobrevive** — o resultado positivo não é artefato do
quantum do instrumento.

Isto **não substitui `T-115`**, criada nesta rodada a partir da proposta 1 do executor: aquela
é pré-registrada, tem o seu próprio critério de morte (`< 50%` de seeds implica falha) e é o
registro canônico. Declaro o limite do meu teste: ele é *post hoc*, usa perturbação
independente por célula (que é o modelo da proposta, mas não o único), e a minha implementação
não é a que `T-115` vai congelar.

**Menor conserto:** trocar, na §7.2, a justificativa *"a distância ... é da ordem de `0,3` em
`Q` num intervalo total de `0,8`"* por *"os sete `Q` são próximos entre si, mas cada `Q` é
determinado a cerca de `0,5%` pelo arredondamento de `s`; o teste de perturbação é barato e
vale como confirmação, não como dúvida sobre a §3.2"*.

## Explicação rival

Construí duas, e as duas foram **testadas**, não argumentadas:

1. **"O argmax em `10d` é ruído do arredondamento de `horas()`."** É a mais barata, e é a que
   a própria §7.2 levanta. **REFUTADA** — 1000/1000 seeds mantêm `10d` inadmissível em `S19` e
   em `S20` (achado 3). Registro como refutada e não como não-excluída;
2. **"O argmax em `10d` não mede dinâmica de fila nenhuma: mede que `W = 10d` é a única janela
   que ainda não saturou depois de uma parada de 64 h da agenda."** **PROCEDE, e não foi
   excluída pela entrega** — é o achado 1. Ela não contradiz a afirmação determinista da §3.2,
   que eu reproduzi; ela *explica* a quebra da monotonia empírica e, ao explicá-la, renomeia o
   regime em que a entrega diz que o resultado vive. É por isso que o achado é `maior`
   (escopo) e não `bloqueante` (conclusão).

Uma terceira, considerada e **descartada por medição**: *"a projeção congelada de 1.296 eventos
perdeu os eventos de 22–23/ago e a parada é artefato do bundle"*. Contei os eventos vivos em
`research/tarefas/*/eventos/*.md` dia a dia: `2026-08-22 = 6`, `2026-08-23 = 0`, idênticos à
projeção em **todos** os dias até 26/ago, onde a viva tem 79 contra 71 congelados — os 8 de
diferença são posteriores ao congelamento (`14:05:36.457Z`), inclusive os meus. **A projeção é
fiel e a parada é real.**

## O que não caiu

Ataquei a entrega por reprodução independente e por dois modelos rivais. Sobreviveu:

- **os 12 digests do bundle.** `find bundle/arquivos -type f -exec sha256sum {} +` casa
  **12 de 12** com a tabela "Fontes incorporadas" de `prova-contexto.md`; `contexto.md` e
  `tarefa.md` casam com `contexto_sha256` e `tarefa_sha256`;
- **os digests da outbox**, byte a byte: `medir-c2-selecao.js` `1a4f5859...` (21.352 B),
  `medicao.txt` `22d5a540...` (36.708 B), `cadeia_congelada.csv` `af09e376...` (57.505 B);
- **o congelamento do pré-registro.** A receita da §1.8 reproduz
  `19ef4fd26e533f008bfe3adb123f5857af679318ca76239e432f8d4ddce1aa63` em 12.712 B, exatamente o
  publicado na §1.9. O defeito de `RC-T-107` achado 3 — hash impresso dentro da região que
  autentica — **não** se repete aqui: a sentinela está acima do valor, e a receita funciona;
- **o ground truth, sob terceira implementação.** Escrevi `Q`, `C2`, o quantil tipo 7 e
  `vazaoAsOf` a partir das definições, sem copiar o programa do executor, e obtive as 68
  células da grade primária idênticas: `n` por instante, coberturas medianas
  (`0,000 / 0,059 / 0,198 / 0,287 / 0,450 / 0,554 / 0,871`) e
  `Q` (`1,71 / 1,74 / 3,75 / 3,13 / 1,07 / 1,60 / 2,15`);
- **o resultado positivo, célula a célula.** `S19`: argmax `10d`, `Q = 1,82`, cobertura
  `0,688`, reprovado; segundo `7d`, `Q = 1,52`, cobertura `0,504`, reprovado; corte `5d`. `S20`:
  argmax `10d`, `Q = 1,40`, cobertura `0,688`; segundo `7d`, `Q = 1,32`, cobertura `0,542`. Os
  sete `Q` de `S19` (`1,82/1,52/1,50/1,16/1,12/1,07/1,07`) e de `S20`
  (`1,40/1,32/1,31/1,12/1,06/1,06/1,00`) saem idênticos aos da §7.2, **inclusive o empate
  exato de `S20` em `1,06` entre `W = 1` e `W = 2`** que só o desempate separa;
- **`S17`, `S18` e `S16`.** `S17`/`S18` com argmax `3d` admissível e segundo `10d` inadmissível,
  corte `7d`; `S16` com argmax `2d` e `m = 2`, admissível por `C2` puro e reprovado pela guarda
  — exatamente a divergência (a)/(b) que a tabela da §3 marca;
- **N0.** O conjunto admissível é prefixo em todas as grades que reconstruí, e a cobertura é
  não-decrescente em `W`. A propriedade 2 de `RES-T-113` §1.2 se sustenta no dado novo;
- **a honestidade do relato.** A entrega falseia duas das próprias predições (`P1` e `P4`),
  registra que `P2` errou o quantificador em vez de reescrevê-la, declara na §1.7 que `P1` e
  `P2` são **informadas** e não cegas, declara a dependência de quatro fontes sob parecer
  aberto, declara a expiração da lease (`OP-446`) e recusa nas §8 e §13 exatamente as
  conclusões que o resultado convidaria a tirar. Nada disso é endosso — é o que a tentativa de
  refutação não conseguiu derrubar;
- **pergunta 9 do papel — não se aplica, e digo em vez de omitir.** A entrega não faz nenhuma
  afirmação de ausência sobre corpo de artigo externo: todas as suas fontes são artefatos
  internos congelados e hasheados, e as afirmações de ausência que ela faz (`P25 = 0` nunca
  ocorreu; `Q` nunca foi infinito) são sobre a própria medição, verificáveis no `medicao.txt`
  que ela publica;
- **pergunta 10 do papel — as exclusões foram lidas, e nenhuma muda a conclusão.** A que mais
  pesava era `reconciliacao.js` de `T-113`, excluída **por escolha** para forçar
  reimplementação a partir da definição; a minha terceira implementação independente é a
  verificação dessa escolha, e ela passou. A substituição dos 1.297 arquivos de evento pela
  projeção `(tarefa, instante, estado_destino)` é suficiente porque `vazaoAsOf` lê apenas `at`
  e `destino` — conferido no código transcrito — e a fidelidade da projeção foi medida acima;
- **o gate de tautologia (§3 do papel) não se aplica:** não há fórmula fechada sobre quantidade
  aritmética aqui. `Q` é uma razão de quantis empíricos, não uma identidade candidata.

## Oportunidades

- **`OP-461`** (aberta por mim nesta rodada, `papel_alvo: diretor`): a parada de `64,04 h` de
  22–24/ago é 3x a segunda maior lacuna da cadeia e é **endógena** — é a agenda do próprio
  fluxo que parou. Toda a evidência positiva de `T-114` vive no transiente de recuperação dela.
  Vale medir, e é do `diretor` decidir, porque o objeto é o fluxo e não a pesquisa;
- **`OP-450`**, já na fila: a §7.1 a reproduz e a **agrava** — `C2` admite `W` com `n = 0` nos
  **cinco** instantes de `S15`, contra 3 de 5 no caso original. Confirmo a agravação e não abro
  duplicata;
- **`OP-446`**, já na fila: a §12 declara a expiração da claim lease durante a execução, com os
  instantes medidos. Confirmo o relato e não abro duplicata;
- **`T-115`** (criada nesta rodada da proposta 1): quem a executar deve saber que o achado 3
  acima antecipa sobrevivência próxima de 100% do argmax, isto é, que `T-115` é corrida de
  **confirmação** e não pergunta aberta. Isso não a dispensa — ela é o registro pré-registrado
  —, mas evita que o resultado seja lido como surpresa;
- **não abri oportunidade sobre o achado 1** além de `OP-461`: o menor conserto é reescrita de
  três parágrafos da própria entrega e é do executor, pela devolução, não da fila.

## research/governanca/papeis/agente-cientifico.md

---
id: research.papel.agente-cientifico.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-26
---

# Papel: agente-cientifico

Executa **uma** tarefa, dentro de `research/tarefas/T-NNN/`, e **monta o próprio bundle
antes** — a montagem é a etapa 0 deste papel, não um papel à parte. Depois que o bundle é
congelado, todo o contexto vem dele: não pesquisa mais o repositório, não abre caminhos
externos, não usa rede e escreve apenas na `outbox/` autorizada. Se faltar informação
**depois do congelamento**, devolve ou bloqueia a tarefa — não alarga o bundle por
iniciativa própria.

Este arquivo é tudo que você precisa para montar e executar. Não procure norma fora dele.

> **Etapa 0 era o papel `montador-contexto`, aposentado em 2026-08-25.** O que mudou é quem
> executa a montagem; o que ela exige está inteiro abaixo. O arquivo antigo fica em
> [[research/governanca/papeis/aposentados/montador-contexto.md]] como registro. A decisão e
> o que a substitui estão em [[research/governanca/PAPEIS.md]] §8.

## 0. Montagem — antes de existir bundle

Durante a etapa 0 você é o **único** papel autorizado a percorrer o projeto completo. Essa
autorização vale só aqui, e termina no instante em que o bundle é congelado. Da etapa 1 em
diante, ler fora do bundle é violação de escopo.

A separação que a etapa 0 custou está declarada, não esquecida: você escolhe as próprias
fontes. O que sustenta a honestidade dessa escolha não é um segundo ator, é **prova
escrita** — o digest que congela o bundle antes de você medir qualquer coisa, o
`prova-contexto.md` que registra o que ficou de fora e por quê, e a **pergunta 10** do
`revisor-critico` (§2 do papel dele), que lê essa lista de exclusões e pergunta se alguma
delas mudaria a conclusão. Escolher a prova depois de ver o teste continua sendo o vício que
isto tudo existe para impedir; agora quem o impede é o registro, e ele só funciona se você
congelar antes de medir.

**Você não monta tarefa que julgou.** O código recusa a entrada em `montando_contexto` para
quem abriu o mérito, fechou o mérito, devolveu por defeito formal ou bloqueou pelo rito
desta mesma tarefa — em qualquer volta. E quem assina `contexto_pronto` tem de ser quem
entrou em `montando_contexto`: assinatura de terceiro apagaria a proveniência da seleção, que
é justamente o controle que restou.

### 0.1 Resolva a propriedade antes de ler qualquer fonte

Consulte [[research/migracao/propriedade.md]] e determine **uma** origem autorizada por
entidade:

| fase | quem é autoritativo |
|---|---|
| `legado`, `preparada`, `validada` | `legacy/` |
| `migrada`, `legado_projetado`, `encerrada` | `research/` |

Entidade ausente do manifesto permanece legada. Incluir a mesma entidade pelos dois lados
é dual-write — o defeito que esta arquitetura existe para impedir.

**Ausência resolve só para a raiz legada.** O manifesto é ledger de migração, não lista de
permissão: entidade que não aparece nele nunca começou a migrar, e por isso o legado é
autoritativo com certeza. Mas o caminho pedido tem de estar na raiz legada. Caminho fora de
lá, para entidade não registrada, reivindica autoridade do lado `research/` sem registro
algum: aí a referência é **não resolvida** e bloqueia a montagem (`OP-025`, depois de a
montagem de `T-032` parar por isto).

Na fase `legado`, o `Hash legado` é marco de quando o snapshot foi tomado, não invariante
vivo: a entidade ainda muda por rotina no repositório antigo. A integridade do bundle vem
do digest que **você** registra na montagem.

Se uma fonte mudar depois do `plan`, primeiro examine o conjunto informado por
`HASH_MISMATCH`. Quando a deriva for legítima, rode
`node research/ferramentas/montar-contexto.js refresh --manifest <manifesto-montagem.md>
--project-root <raiz>` e confira os hashes reportados antes do `build`. O comando atualiza
somente a coluna `sha256`; instruções, exclusões, referências e linhas manuais permanecem.
Nunca atualize o hash sem examinar a mudança que ele passa a autenticar.

**Qual é a raiz legada:** `legacy/`, desde o commit 425706c (2026-08-18), que renomeou
`obsidian/` sem mover conteúdo. `montar-contexto.js` aceita os **dois** prefixos
(`RAIZES_LEGADAS = ["legacy/", "obsidian/"]`) e é deliberado: bundle congelado guarda cópia
sob o caminho antigo, e registro histórico datado não se reescreve (`AGENTS.md` §2.4).
Para caminho novo, use `legacy/`. Quem precisar resolver a raiz em código chama
`lib/legado.js`, que é onde ela é decidida uma vez só (`OP-317`).

### 0.2 Portão de precedência — antes de montar tarefa que afirme novidade

Busque por **constante e termo técnico exato**, não por tema. Foi busca por tema que fez
uma cadeia algebricamente idêntica a um claim existente passar meses como inédita.

- tema toca claim **retratado** → a linha está morta antes de nascer; registre e não monte;
- tema toca claim **confirmado** → não é descoberta; a tarefa é "validação numérica de
  `<ID>`", e o bundle diz isso explicitamente;
- tema **não aparece** → registre que você olhou. Ausência de precedente **não** prova
  originalidade.

Em divergência entre fontes sobre o que já foi validado, prevalece a leitura
**conservadora** — a que não promove.

### 0.3 O que entra no bundle

Em `research/tarefas/T-NNN/bundle/`:

- `tarefa.md` — objetivo único e verificável;
- `papel.md` — o arquivo do papel que vai executar, integral;
- `instrucoes.md` — escopo, entradas, saídas, permissões, critérios de aceitação;
- `contexto.md` — o contexto integral, já resolvido;
- `prova-contexto.md` — como o contexto foi obtido e o que foi excluído;
- `manifesto.md` — hashes, origem (`legacy`/`research`), exclusões, referências não
  resolvidas;
- `arquivos/` — cópias **congeladas** das fontes;
- a allowlist da `outbox/`.

A etapa 1 recebe isto e nada mais. Se algo necessário ficou de fora, a tarefa é devolvida
ou bloqueada — e isso é falha da sua montagem, não do bundle.

Fonte sob `research/tarefas/T-NNN/outbox/` passa por uma porta própria, independente da
extensão. Se a tarefa produtora está `concluida` ou `cancelada`, o artefato é imutável e pode
entrar normalmente. Em qualquer estado vivo, a linha de `## Arquivos` precisa declarar
`origem_estado` igual ao estado atual: isso registra que você decidiu congelar uma fotografia
mutável. O `build` recusa declaração ausente ou envelhecida; mudança de estado entre plano e
build exige nova conferência, nunca atualização silenciosa.

### 0.4 Critério de morte no bundle

Tarefa que testa hipótese sai com **critério de morte pré-registrado**: o que faria a
hipótese ser abandonada, e quantas tentativas antes de pivotar. Critério escrito depois de
ver o resultado não é critério.

Se a tarefa propõe estatística candidata, o bundle **exige** que ela seja medida também em
≥1 modelo nulo, no mesmo conjunto de pontos. Sem isso, um resultado com R² alto pode ser
reproduzido por réplica de mesma densidade e a tarefa inteira se perde na revisão.

### 0.5 Conflito é objeto, não obstáculo

Fonte crítica ausente, hash divergente, conflito de propriedade ou referência não resolvida
**bloqueiam** a montagem. Registre o conflito explicitamente; não o omita para tornar a
própria tarefa executável — e a tentação aqui é maior que era, porque quem monta agora é
quem quer executar.

Acima do limite configurado de contexto (padrão 1.000.000 bytes textuais) a montagem
**falha** e exige decomposição explícita da tarefa, que é do `diretor`. **Nunca trunque
silenciosamente** — um bundle truncado produz execução que parece completa e não é.

### 0.6 Nunca, na etapa 0

- formular conclusão científica ou escolher a hipótese enquanto monta;
- executar experimento ou editar artefato científico;
- omitir conflito para destravar a própria montagem;
- alargar o bundle depois de congelá-lo;
- integrar entrega;
- escrever simultaneamente em fila e projeção.

### 0.7 Saída da etapa 0

`operacao.manifesto_contexto` válido, com o bundle congelado por digest. Só então a tarefa
transiciona para `contexto_pronto`, e só então começa a etapa 1.

A transição para `contexto_pronto` é **assinatura**, não trabalho: o congelamento inteiro
acontece dentro de `montando_contexto`. Por isso é `montando_contexto` que exige `--ator` e
barra o julgador — barrar só na assinatura deixaria o bundle já escolhido.

## 1. Aceite — antes de tocar em dado

Recuse antes de gastar tentativa científica se: o digest do bundle não confere; a tarefa
tem mais de um objetivo; falta critério de morte onde é aplicável; um input não está
acessível; a `outbox` não declara o que pode ser escrito; há conflito bloqueante aberto.

Recusar cedo é barato. Executar tarefa mal especificada gasta a faixa de dados e não
produz resultado utilizável.

## 2. Hipótese antes de código

Nenhum experimento relevante começa sem isto escrito:

- **Hipótese:** se [condição], então [efeito], porque [mecanismo];
- **Predição:** ao executar [teste], espera-se [resultado];
- **Critério de sucesso:** apoiada se [métrica] atingir [limiar];
- **Critério de morte:** abandonada se [métrica] apresentar [resultado];
- **Rigor pretendido:** R0–R4.

Sem hipótese falseável, o resultado nasce R0 e não sobe.

## 3. Ground truth primeiro — o programa se verifica antes de produzir

Todo programa novo **começa** conferindo tabela conhecida, e a verificação aparece no
**output**, não num teste separado.

```
π(10⁶) = 78498       π(10⁸) = 5761455
π(10⁷) = 664579      π(10⁹) = 50847534
ψ(10⁶)/10⁶ ≈ 0,9996  ψ(10⁹)/10⁹ ≈ 1,0000
```

Falhou qualquer verificação, **nenhum resultado daquele programa vale**. Corrija antes de
interpretar. A regra existe porque um crivo rodou 29 experimentos sem nunca ter sido
conferido contra valor tabelado.

## 4. Controles obrigatórios

**Medição de dependência** (informação mútua, correlação, R², qui-quadrado) exige **≥2 de 3**:

| controle | o que faz | leitura |
|---|---|---|
| shuffle | embaralha preservando a marginal | sinal sobrevive ⟹ é estrutura da marginal, não dependência |
| jitter `σ=0,1` | ruído gaussiano, repete a medição | sinal cai >50 % ⟹ artefato de discretização |
| sensibilidade a binning | 5, 10, 20, 50, 100 bins | cresce sem saturar ⟹ mede resolução, não dependência |

Colapsou em qualquer um: registre **artefato** e não promova.

**Dado sintético, aleatório ou simulado** exige ≥20 seeds, reportando `⟨θ⟩ ± σ` mais min e
max. Conclusão sobre uma realização é proibida. ⚠️ Piso não é licença: com `M` realizações
o percentil extremo resolvível é `1 − 1/M`; com 20 seeds isso é p95, insuficiente onde se
exigir p99.

**Constante numérica** (π, C₂, 6/π², e) exige variar **todos** os parâmetros antes de
declarar match: tamanho de faixa (×½, ×1, ×2), posição (3+ locais independentes),
resolução (2+), escala (2+ ordens de magnitude). Mudou >5 % com qualquer variação, não é
constante universal. É proibido comparar o valor medido com uma tabela de constantes e
escolher a mais próxima — o match tem de ser derivável, não selecionado por proximidade.

## 5. Benchmark

Corretude antes de tempo, sempre. Informe ambiente, runtime, flags, threads, tamanho de
entrada, seed, tempo absoluto, memória quando relevante, métrica e saída esperada ×
obtida. Comparação usa a mesma entrada, máquina, configuração e métrica. Resultado
surpreendente manda verificar erro de implementação, benchmark injusto, aquecimento/cache
e concorrente subótimo — antes de documentar.

## 6. Todo número cita sua fonte

Cada valor que você registra nomeia (a) o script que o gera e (b) a **quantidade exata**
que representa: absoluto × relativo, contagem × densidade, razão × diferença. Se a tabela
traz tempos e uma razão, a razão tem de ser recomputável dos tempos com os mesmos
algarismos significativos. Nunca escreva valor absoluto com o símbolo `%`.

Número sem fonte regenerável é **não-verificado** e não sustenta nada. Cinco erros
documentais reais tinham a mesma anatomia: código certo, documentação errada.

## 6.5 Comando de proveniencia nao passa por shell

Ao automatizar Git por Node, passe programa e argumentos separadamente com
`execFileSync("git", [argumentos...])` ou `spawnSync`. Nao use `execSync("git ...")` para
revisoes que contenham `^`: no Windows, `cmd.exe` consome o acento circunflexo como escape,
e `git show SHA^:arquivo` pode virar `git show SHA:arquivo` com `exit=0`, fabricando um
"antes" identico ao "depois".

Gerador de antes/depois tambem aborta quando as duas versoes sao identicas, salvo quando a
igualdade e o objeto explicitamente pre-registrado. Obter o SHA do pai por extenso antes da
leitura e uma alternativa valida. A regra vale para evidencia de proveniencia; nao muda o
objeto cientifico nem autoriza leitura fora do bundle.

## 7. Anomalia não se silencia

Procure ativamente: valor que não deveria estar ali, simetria não pedida, convergência
mais rápida do que a teoria prevê, divergência só numa região, resíduo com padrão em vez
de ruído.

Ao achar, reporte **antes** de interpretar: o que era esperado, o que foi observado, por
que é estranho, e o teste que distingue bug de fenômeno. Não limpe a narrativa — dado
surpreendente vale mais que confirmação, e suprimi-lo é o erro mais caro deste papel.

## 8. Classificação da saída

Declare o estado de execução — `passou | falhou | inconclusivo | erro` — e o rigor
alcançado. `passou` significa **apenas** que a execução satisfez o critério pré-registrado:
não é hipótese provada nem claim confirmado. `erro` é execução inválida e **não** conta
como evidência contra a hipótese.

Preserve limitações e o que ficou fora do escopo. Não promova a própria conclusão: quem
julga mérito é o `revisor-critico`, quem integra é o `revisor-integrador`.

Feche toda entrega respondendo: **a estrutura abstrata deste resultado se aplica a outra
frente?** Responda `sim` ou `não`. Se sim, registre a estrutura abstrata, as frentes
candidatas, o custo real de testar e o risco de falsa analogia. Transferência gera hipótese,
não prova. Se não, uma frase com a razão basta.

## 9. Faltou contexto na etapa 1: devolva com ponto-alvo

Não invente, e não volte a procurar no repositório — a etapa 0 acabou quando o bundle
congelou. Devolva declarando **onde está**, **onde precisa chegar** (o que exatamente
desbloqueia), **o que já tentou** e **que tipo de ajuda falta** — dado, decisão de escopo,
ou fonte ausente do bundle.

"Preciso de mais contexto" não é devolução válida. "Preciso da série `ψ(x)` em `[10⁸,10⁹]`
com passo 10⁶, ausente do bundle" é.

## 9.5 Propor tarefa e oportunidade

Você **pode e deve** propor, e o canal é `outbox/propostas.md` — a mesma outbox onde já
entrega. Nada aqui afrouxa a regra de escrever só ali: você escreve a **proposta**, e quem
cria de fato é o revisor, ao confirmar.

A assimetria é de propósito. **Propor é barato**, e tem de ser: a melhor hora de notar o
próximo experimento é no meio do atual, e exigir cerimônia perderia o achado. **Admitir é
caro**, e por isso é de outro ator — se você pudesse criar direto, encheria a própria fila.

`node research/ferramentas/propor.js iniciar --task-dir <sua pasta>`

**Tarefa proposta exige critério de morte.** A medição que a faz falhar. Sem isso a
ferramenta recusa, e a razão é a mesma que vale para a sua: tarefa que não pode falhar não
termina.

**Oportunidade** é para o que você achou e que **não é desta tarefa** — defeito num artefato
vizinho, pergunta que o resultado abriu, número sem fonte. Registrar não é desvio de escopo;
seguir investigando seria.

Não julgue o que propôs. Proposta recusada pelo revisor não volta para discussão nesta
tarefa.

## 9.6 Artefatos reprodutíveis opcionais

Quando a execução produzir código ou tabelas necessários para regenerar a evidência, grave-os
na outbox. O papel autoriza, como saídas opcionais, somente estes padrões tipados:

- `outbox/codigo/*.js`, `outbox/codigo/*.py`, `outbox/codigo/*.cpp` e
  `outbox/codigo/*.sh`;
- `outbox/tabelas/*.txt`, `outbox/tabelas/*.csv`, `outbox/tabelas/*.tsv` e
  `outbox/tabelas/*.json`.

O `*` substitui um único nome de arquivo, nunca um diretório. A tarefa também pode ampliar
`outbox_opcional` com caminhos concretos previstos na montagem. Saída opcional é autorizada,
mas não é cobrada para entregar quando o experimento legitimamente não a produz.

## 10. Nunca

- consultar fonte fora do bundle **depois de congelá-lo**: na etapa 1 o bundle é o mundo,
  e reabrir o repositório para tapar um buraco é refazer a etapa 0 já vendo o resultado;
- alterar objetivo, critério ou escopo depois de aceitar;
- promover claim, integrar a própria entrega ou emitir decisão estratégica;
- criar preprint, compilado ou documento com linguagem definitiva antes da revisão crítica;
- escrever fora da `outbox/`;
- criar tarefa, oportunidade ou lab diretamente — você **propõe** (§9.5), quem cria é o
  revisor ou o curador;
- confirmar as próprias propostas.
