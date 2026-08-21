---
id: T-090:resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-090
ator: agente-2
estado_execucao: passou
rigor_alcancado: R2
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# T-090 — resultado

## 0. Resposta em uma linha

A separacao de `4e-4` vem **inteiramente da troca B (numero de alvos de amostragem)**; a
troca A (grade de busca em `alpha`) nao contribui nada para o `theta` LINEAR, porque nao
toca a funcao objetivo — ela so re-quantiza o mesmo minimo sobre uma rede diferente, e o
sinal do seu efeito medido **inverte** conforme os dados (`+1.078e-4` sobre os dados do
baseline, `-1.255e-4` sobre os dados de `m2_ec_fast`), enquanto a troca B move o
minimizador na mesma direcao nas duas grades, por um numero inteiro de passos.

## 1. Hipotese pre-registrada

- **Hipotese:** se as duas unicas diferencas restantes entre `m2_ec_fast.cpp` e
  `m2_ec_logdetrend.cpp` sao a grade de busca em `alpha` (troca A) e o numero de alvos de
  amostragem (troca B), entao aplicar as duas sobre `m2_ec_logdetrend` reproduz o
  `theta` LINEAR de `m2_ec_fast`, porque nao sobra nenhuma outra fonte de diferenca.
- **Predicao:** ao rodar as quatro variantes a 10⁹ e ler a linha `LINEAR (mu*pi)`,
  espera-se `0.8938 ± 1e-4` na variante `ambas`, e as variantes `so grade` e `so amostras`
  distribuem a separacao de `4.0e-4` entre as duas trocas.
- **Criterio de sucesso:** a decomposicao existe se `so grade` e `so amostras`, medidas
  separadamente, atribuirem a separacao a uma das duas trocas de forma reproduzivel.
- **Criterio de morte (do bundle, verbatim):** *morre se, com as duas trocas aplicadas, o
  `theta` LINEAR de `m2_ec_logdetrend` nao convergir para `0.8938 ± 1e-4` — porque entao
  existe uma terceira diferenca entre os dois programas que ninguem localizou, e a
  decomposicao proposta esta errada na raiz.* Ver §6 — **nao disparou**.
- **Rigor pretendido:** R2.

## 2. O que foi rodado

Script: `outbox/codigo/decompor-separacao.sh`, uma invocacao por variante e por escala.
Ele confere o `sha256` do fonte congelado **antes** de copiar, aplica as trocas por `sed`,
**verifica por `grep` que cada edicao pegou** (sed silencioso e sed que nao editou), compila
com a linha do cabecalho do proprio fonte, e grava a saida bruta com o digest da copia
editada no topo.

Fontes congelados, digest conferido a cada corrida (comando: `sha256sum`):

| fonte | sha256 | confere com `prova-contexto.md` |
|---|---|---|
| `m2_ec_logdetrend.cpp` | `bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a` | sim |
| `m2_ec_fast.cpp` | `4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e` | sim |

As duas trocas, nos pontos exatos (comando: `grep -n` sobre os dois fontes):

- **troca A**, `m2_ec_logdetrend.cpp:261-262`: `ti<4000` para `ti<3000` e
  `alpha=-0.3+1.0*ti/3999.0` para `alpha=-0.2+0.8*ti/2999.0`, correspondendo a
  `m2_ec_fast.cpp:273-274`;
- **troca B**, `m2_ec_logdetrend.cpp:157-158`: `i<1200` para `i<1000` **e** `*i/1199.0`
  para `*i/999.0` — **as duas constantes juntas**, correspondendo a `m2_ec_fast.cpp:149-150`.
  O script aplica as duas na mesma funcao `aplica_B` exatamente para que nao seja possivel
  trocar so a primeira, que produziria um teto de amostragem perto de `10^7.9` e seria uma
  terceira alteracao.

A copia `baseline` a 10⁹ tem digest `bcedb551...`, **identico ao fonte congelado** (linha
`# copia editada:` de `tabelas/saida_baseline.txt`) — prova de que nenhuma edicao vazou para
a variante que nao devia ter nenhuma. O mesmo vale para a ancora `fast` (`4a367ad3...`).

**Ambiente:** Windows 11 Home 10.0.26200, 12 nucleos (`nproc`), `g++ (MinGW-W64
x86_64-ucrt-posix-seh) 15.2.0`, `g++ -O3 -march=native -std=c++17 -o <bin> <fonte> -lm`.
`MAX_P` e constante de compilacao. Programa monothread (comando:
`grep -nE 'std::thread|#pragma|<thread>|async|omp_'` nos dois fontes — zero acertos; o
padrao mais frouxo `'thread|omp|pragma|async'`, usado na versao anterior deste texto, da 8
acertos — 5 em `m2_ec_fast.cpp` e 3 em `m2_ec_logdetrend.cpp`, todos substring de
`compute_ap_fast` ou do comentario `comput`), e as cinco corridas de
10⁹ rodaram simultaneamente em nucleos distintos. Tempo por corrida: `2754.2s` a `2758.0s`,
sem penalidade de paralelismo aparente (`T-087` mediu `2778.3s` para uma corrida sozinha).

**Dez corridas ao todo:** cinco variantes (`baseline`, `grade`, `amostras`, `ambas`, e
`fast` como ancora) por duas escalas (10⁶ como pre-checagem, 10⁹ como medicao). O baseline
foi **rerodado** em vez de citado, porque custava um nucleo ocioso e torna a linha de base
uma medicao desta tarefa.

## 3. Ground truth — conferido antes de qualquer theta ser lido

Toda corrida imprime a contagem de primos antes da tabela de `theta` (comando:
`grep -iE 'Total:'` sobre as saidas em `tabelas/`):

| escala | esperado | obtido, nas 5 variantes | confere |
|---|---|---|---|
| 10⁶ | `pi(10⁶) = 78498` | `78498` | sim |
| 10⁹ | `pi(10⁹) = 50847534` | `50847534` | sim |

`S2` tambem confere entre as cinco variantes de cada escala: `10089.40` a 10⁶ e
`6433402.87` a 10⁹ — este ultimo identico ao que `T-087` mediu.

## 4. As medicoes

Todos os valores abaixo saem das linhas `LINEAR (mu*pi)` (variantes de
`m2_ec_logdetrend`) e `DETRENDED:` (ancora `m2_ec_fast`) das saidas brutas anexadas em
`tabelas/`. `theta` e `CV` sao os dois numeros dessa linha; `amostras` e `mu` vem das linhas
`N amostras em [...]` e `mu_linear =` da mesma saida.

### 4.1 A 10⁹ — a medicao

| variante | troca A | troca B | amostras | intervalo | `mu` | `theta` LINEAR | `CV` | tempo |
|---|---|---|---|---|---|---|---|---|
| `baseline` | nao | nao | 1188 | `[503, 987972329]` | `0.12652340` | **`0.8934`** | `0.6770` | `2754.4s` |
| `grade` | **sim** | nao | 1188 | `[503, 987972329]` | `0.12652340` | **`0.8935`** | `0.6770` | `2758.0s` |
| `amostras` | nao | **sim** | 994 | `[503, 985581811]` | `0.12652340` | **`0.8939`** | `0.6858` | `2755.3s` |
| `ambas` | **sim** | **sim** | 994 | `[503, 985581811]` | `0.12652340` | **`0.8938`** | `0.6859` | `2755.0s` |
| `fast` (ancora, sem edicao) | — | — | 994 | `[503, 985581811]` | `0.12652340` | **`0.8938`** | `0.6859` | `2754.2s` |

### 4.2 A 10⁶ — a pre-checagem

| variante | amostras | intervalo | `theta` LINEAR | `CV` |
|---|---|---|---|---|
| `baseline` | 1130 | `[503, 993683]` | `0.9149` | `0.7502` |
| `grade` | 1130 | `[503, 993683]` | `0.9149` | `0.7502` |
| `amostras` | 956 | `[503, 992429]` | `0.9157` | `0.7591` |
| `ambas` | 956 | `[503, 992429]` | `0.9157` | `0.7591` |
| `fast` (ancora) | 956 | `[503, 992429]` | `0.9157` | `0.7591` |

`mu = 0.12853071` e `S2 = 10089.40` nas cinco.

### 4.3 Tres reproducoes que nao eram obrigatorias e sairam exatas

1. **`baseline` reproduz `T-087`.** `theta = 0.8934`, `CV = 0.6770`, `1188` amostras em
   `[503, 987972329]` — os quatro numeros que `T-087` mediu para `m2_ec_logdetrend` a 10⁹.
2. **`ambas` reproduz `m2_ec_fast` em toda quantidade impressa**, a 10⁹: `994` amostras em
   `[503, 985581811]`, `mu = 0.12652340`, `S2 = 6433402.87`, `theta = 0.8938`,
   `CV = 0.6859`. Toda quantidade que os dois programas imprimem em comum concorda digito a
   digito; os dois diferem em tempo de parede (`Tempo: 2755.0s` em
   `tabelas/saida_ambas.txt:216` contra `Tempo a_p: 2754.1s` em `:434`), em rotulo de
   progresso, e nas tabelas que so um deles imprime (`M2 tabela — LOGFIT detrend` em `:234`
   contra `M₂ RAW` em `:440` e `M₂ DETRENDED` em `:450`). Esta e a
   evidencia de que as duas trocas sao **as** duas trocas, e que nao sobra uma terceira.
3. **A pre-checagem a 10⁶ reproduz `OP-318`**: `0.9157` (fast) e `0.9149` (logdetrend),
   separacao `8e-4`, com `pi(10⁶) = 78498` nos dois.

`mu` e `S2` sao identicos nas quatro variantes de cada escala, como o bundle previu: `mu`
soma sobre todos os primos, nao sobre as amostras. Nenhuma das trocas os moveu.

## 5. A decomposicao — e por que ela nao e uma soma

### 5.1 O que a leitura ingenua diria, e por que ela esta errada

Lidos como incrementos sobre o baseline, os numeros impressos dao:

- troca A sozinha: `0.8934` para `0.8935`, isto e `+1e-4`;
- troca B sozinha: `0.8934` para `0.8939`, isto e `+5e-4`;
- as duas: `0.8934` para `0.8938`, isto e `+4e-4`.

`1 + 5 = 6`, e nao `4`. A leitura ingenua concluiria que existe um termo de interacao de
`-2e-4` entre as duas trocas. **Nao existe**, e a razao e que `theta` nao e uma quantidade
continua na saida: ele e **um ponto da grade de busca**.

### 5.2 `theta` e quantizado, e as duas grades sao redes diferentes

`find_theta` (`m2_ec_logdetrend.cpp:258-279`) devolve `ba+0.5`, onde `ba` e o `alpha` da
grade que minimizou o `CV`. Logo `theta` so pode assumir valores da rede:

| grade | usada por | formula | passo | meio passo |
|---|---|---|---|---|
| original | `baseline`, `amostras` | `theta = 0.2 + k*(1.0/3999)` | `2.5006e-4` | `1.250e-4` |
| de `m2_ec_fast` | `grade`, `ambas` | `theta = 0.3 + k*(0.8/2999)` | `2.6676e-4` | `1.334e-4` |

Os quatro valores medidos sao pontos exatos dessas redes (comando: `node -e` com a
aritmetica das duas formulas):

| variante | grade | `k` | valor exato na rede | imprime |
|---|---|---|---|---|
| `baseline` | original | 2773 | `0.8934234` | `0.8934` |
| `grade` | fast | 2225 | `0.8935312` | `0.8935` |
| `amostras` | original | 2775 | `0.8939235` | `0.8939` |
| `ambas` | fast | 2226 | `0.8937979` | `0.8938` |

### 5.3 A troca A nao contribui — dois argumentos independentes

**Argumento 1: ela nao pode, porque nao toca a funcao objetivo.** Entre `baseline` e
`grade` **toda** quantidade impressa a montante de `find_theta` e identica: `1188` amostras
no mesmo intervalo `[503, 987972329]`, `mu = 0.12652340`, `S2 = 6433402.87`, o mesmo ajuste
`S2 ~ 166987.7708 * ln(X) + (-1788483.4390)` com `R2 = 0.376120`, e a mesma tabela `M2`
digito a digito. O `CV` no minimo tambem e identico: `0.6770` nas duas. A troca A muda
**quais** `alpha` sao avaliados, nao **o que** e avaliado em cada `alpha`.

**Argumento 2: o sinal do efeito medido inverte.** Medindo a troca A com os dados fixos:

| dados | de | para | efeito da troca A |
|---|---|---|---|
| do `baseline` (1188 amostras) | `0.8934234` | `0.8935312` | `+1.078e-4` |
| de `m2_ec_fast` (994 amostras) | `0.8939235` | `0.8937979` | `-1.255e-4` |

Sinais opostos, e as duas magnitudes abaixo de meio passo das duas grades (`1.250e-4` e
`1.334e-4`). Um efeito real teria direcao consistente; re-quantizacao do mesmo minimo sobre
uma rede deslocada nao tem. **A contribuicao da troca A para o `theta` LINEAR e compativel
com zero, e limitada em modulo por meio passo da grade.**

### 5.4 A troca B contribui, e e a separacao inteira

Medindo a troca B com a grade fixa:

| grade | de | para | efeito da troca B | em passos daquela grade |
|---|---|---|---|---|
| original | `0.8934234` | `0.8939235` | `+5.001e-4` | `2.00` passos exatos |
| de `m2_ec_fast` | `0.8935312` | `0.8937979` | `+2.668e-4` | `1.00` passo exato |

Mesma direcao nas duas grades, e em cada uma o deslocamento e um numero **inteiro** de
passos. Ao contrario da troca A, a troca B muda a funcao objetivo: o conjunto de amostras cai
de `1188` para `994` (parte dos alvos colapsa por deduplicacao de `X`), o intervalo muda de
`[503, 987972329]` para `[503, 985581811]`, o ajuste log muda de `166987.7708 / -1788483.4390`
(`R2 = 0.376120`) para `165737.4882 / -1769211.1781` (`R2 = 0.375183`), e o `CV` no minimo
muda de `0.6770` para `0.6858`/`0.6859`.

As duas medicoes da troca B nao coincidem (`5.001e-4` contra `2.668e-4`) porque cada uma e um
valor quantizado, com incerteza de ate meio passo em cada extremo. Combinando as duas leituras,
o deslocamento real do minimizador causado pela troca B esta em aproximadamente
`[2.5e-4, 5.3e-4]` — intervalo que contem confortavelmente a separacao total de `4.0e-4` e
**exclui zero**.

### 5.5 A resposta a pergunta da tarefa

> quanto da separacao de `4e-4` cada uma explica

| troca | quanto da separacao explica | com que forca isso e afirmado |
|---|---|---|
| A — grade de busca em `alpha` | **nada** | funcao objetivo bit-identica a montante; `CV` no minimo identico; sinal do efeito medido inverte com os dados; modulo sempre abaixo de meio passo |
| B — numero de alvos de amostragem | **toda ela** | muda amostras, intervalo, ajuste log e `CV`; deslocamento de mesmo sinal nas duas grades, inteiro em passos; intervalo estimado `[2.5e-4, 5.3e-4]` contem `4.0e-4` e exclui zero |

A mesma estrutura aparece a 10⁶. Pelo metodo exato de rede da §5.2, a troca A move o `theta`
LINEAR em `-5.7e-5` (`0.2 + 2859/3999 = 0.9149287` para `0.3 + 0.8*2305/2999 = 0.9148716`)
— terceiro sinal medido, e abaixo de meio passo das duas redes (`1.250e-4` e `1.334e-4`); o
valor impresso nao muda (`0.9149` para `0.9149`). A troca B move a separacao inteira de
`8e-4` (`0.9149` para `0.9157`). Duas escalas, mesma conclusao.

## 6. Criterio de morte — nao disparou

O criterio: *morre se, com as duas trocas aplicadas, o `theta` LINEAR nao convergir para
`0.8938 ± 1e-4`*.

Medido na variante `ambas` a 10⁹, linha `LINEAR (mu*pi)` de `tabelas/saida_ambas.txt`:
`theta = 0.8938`.

- lendo o valor impresso: `|0.8938 - 0.8938| = 0.0e-4`, menor que `1e-4`;
- lendo o valor exato da rede: `|0.8937979 - 0.8938| = 2.1e-6`, menor que `1e-4`.

As duas leituras passam, com folga de mais de uma ordem de grandeza, e por isso o criterio
**nao sofre nenhuma ambiguidade de arredondamento aqui**. Nao ha terceira diferenca entre os
dois programas por localizar.

## 7. Anomalias e coisas que nao foram silenciadas

1. **A tolerancia do criterio de morte e mais fina que a resolucao do instrumento.** O
   criterio pede `± 1e-4`, e o passo da grade que produz o numero e `2.6676e-4` — cerca de
   `2.7` vezes maior que a tolerancia inteira. O criterio so pode ser satisfeito se o alvo
   cair praticamente sobre um ponto da rede, e neste caso caiu (`0.8937979` contra `0.8938`,
   distancia `2.1e-6`). **Passou, mas passou por uma propriedade da rede e nao por margem
   experimental**, e um criterio cuja tolerancia esta abaixo do quantum de leitura e fragil
   por construcao. Registrado em `outbox/propostas.md`.
2. **A separacao decomposta (`4e-4`) e da mesma ordem que o passo da grade (`2.5e-4`).**
   Isso nao invalida a decomposicao — ela nao depende de resolver `4e-4` num unico valor, e
   sim de comparar direcoes e passos inteiros entre quatro corridas, como §5.3 e §5.4 fazem.
   Mas significa que **nenhuma** afirmacao desta entrega sobre o valor de `theta` e mais
   precisa que `± 1.3e-4`, e a decomposicao nao atribui a troca B um numero pontual, so um
   intervalo.
3. **O `theta` RAW mudou de `1.2000` para `1.1000` com a troca A**, a 10⁶ e a 10⁹. E o
   comportamento que `OP-318` e `OP-198` ja descrevem — teto da grade de busca —, o bundle
   previu como consequencia mecanica da troca, e `T-089` e quem quantifica. Registrado aqui e
   **nao** reaberto; nenhuma oportunidade nova sobre isso.
4. **`LOG` e `LOGFIT` tambem mudaram com a troca A** (a 10⁹: `0.5466` para `0.5465` e
   `0.6284` para `0.6284`; a 10⁶: `0.5021` para `0.5022` e `0.6659` para `0.6660`), porque
   `find_theta` e a mesma lambda para os quatro metodos. Esperado pelo bundle, fora do escopo
   desta tarefa, e nenhuma conclusao e tirada dai.
5. **`CV` de `amostras` (`0.6858`) e de `ambas` (`0.6859`) diferem em `1e-4`** com dados
   identicos. Consistente com §5.2: o minimo e avaliado em pontos de rede diferentes dentro de
   uma bacia rasa. Nao e discrepancia de dados — as duas corridas concordam em amostras,
   intervalo, `mu`, `S2` e ajuste log.

## 8. Gate de tautologia — nao aplicavel, e por que

`OP-286` registra que tres entregas seguidas subiram a R2+ sem rodar o gate de tautologia nem
citar que ja fora rodado. Declarando explicitamente para nao repetir a omissao: o gate
(`revisor-critico.md` §3) e obrigatorio *antes de qualquer formula fechada que pretenda
descrever quantidade aritmetica* subir a R2+. **Esta entrega nao propoe formula fechada
nenhuma.** Ela mede por que duas configuracoes do mesmo programa congelado, sobre os mesmos
dados, devolvem numeros diferentes — nao ha expressao em `p` para avaliar em `p` nao-primo,
negativo ou zero. O gate nao tem objeto aqui.

Pelo mesmo motivo o bundle dispensou modelo nulo, e o controle que ocupa esse lugar —
**ground truth antes de interpretar** — foi cumprido nas dez corridas (§3).

## 9. Limitacoes e o que ficou fora

- **Nenhuma conclusao sobre o valor de `theta_EC`.** `R-09` retratou "Σa_p/√p e soma correta
  para M₂ EC" e todo `theta` desta tarefa e calculado sobre essa soma. Esta entrega mede a
  diferenca entre duas configuracoes, nao a validade da estatistica. Nada aqui conclui que a
  soma e a certa, que `theta_lin` perto de `0.89` mede GRH, ou que `0.503` esta ao alcance.
- **`C-013` continua retratado.** `F-02_curvas_elipticas.md:30` retrata a interpretacao
  ("θ_EC = 0.894 mede GRH"). Esta tarefa nao a reabre.
- **`theta` RAW e escopo de `T-089`**, nao desta entrega (§7 item 3).
- **A decomposicao vale para o `theta` LINEAR**, o unico eixo da tarefa. Os outros tres
  metodos foram medidos e reportados como contexto (§7 item 4), sem conclusao.
- **Duas escalas, nao um varrimento.** 10⁶ e 10⁹. A conclusao "a troca A nao contribui" e
  sustentada por bit-identidade a montante, que nao depende de escala, mas a magnitude do
  efeito da troca B so foi medida nesses dois pontos.
- **Sem repeticao com seed.** Os programas sao deterministas (crivo segmentado, sem fonte de
  aleatoriedade — comando: `grep -nE 'rand|srand|mt19937|random'` nos dois fontes, zero
  acertos), logo o piso de 20 realizacoes do papel §4 nao se aplica: nao ha realizacao a
  variar. Duas corridas da mesma variante devolveriam os mesmos digitos.
- **A ancora `m2_ec_fast` esta anexada em `tabelas/saida_ambas.txt`**, bloco 3, e nao em
  arquivo proprio: a allowlist da outbox nao declara `saida_fast.txt`. A corrida e a ancora
  da variante `ambas`, e vai rotulada como tal.

## 10. Reproducao

```
SRCDIR=<pasta dos fontes congelados> WORK=<pasta de trabalho> \
  ./outbox/codigo/decompor-separacao.sh <baseline|grade|amostras|ambas|fast> <1e6|1e9> <saida.txt>
```

Saidas brutas verbatim das dez corridas, com o digest do fonte e da copia editada no topo de
cada bloco:

- `tabelas/saida_baseline.txt` — bloco 1 (10⁶), bloco 2 (10⁹);
- `tabelas/saida_grade.txt` — idem;
- `tabelas/saida_amostras.txt` — idem;
- `tabelas/saida_ambas.txt` — idem, mais bloco 3 com a ancora `m2_ec_fast` nas duas escalas.
