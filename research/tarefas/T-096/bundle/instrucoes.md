---
id: bundle:f47142eb-9a80-4f67-8614-91ae0c555988:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:f47142eb-9a80-4f67-8614-91ae0c555988
---

# Instrucoes

Proposta pelo executor de T-094, confirmada por agente-3. Motivo declarado: T-094 mediu `ambas - baseline = -3.050803e-3` a 10^7 (`outbox/tabelas/saida_ambas_1e7.txt` e `saida_baseline_1e7.txt`, linhas `REFINO LINEAR`) contra `+6.638792e-4` a 10^6 e `+4.989895e-4` a 10^9, com `vv = 4, 5, 6, 7` respectivamente: as quatro medicoes nao vem da mesma funcao objetivo, e nenhum documento do corpus separa as duas causas CRITERIO DE MORTE: morre se a separacao restrita as 4 janelas comuns reproduzir o padrao de sinal das janelas livres (`+` a 10^6, `-` a 10^7, `-` a 10^8, `+` a 10^9) com cada ponto dentro de `1e-5` do valor de janelas livres, porque entao a contagem de janelas nao explica nada e a nao-monotonia e dos dados NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto,
registre a lacuna sem pesquisar por conta propria.

### O objetivo completo, e o que `tarefa.md` corta

`tarefa.md` traz o objetivo inteiro nesta tarefa — nao houve corte. O verbatim da proposta 1 de
`research/tarefas/T-094/outbox/propostas.md` (congelada neste bundle), aceita por `agente-3` no
papel de `revisor-critico` em 2026-08-21 (`RC-T-094`, secao *Propostas do executor — decisao*,
tambem congelado):

> **objetivo:** medir `ambas - baseline` refinado a 10^6, 10^7, 10^8 e 10^9 com `CV` calculado
> sobre as 4 janelas comuns as quatro escalas (`[500,5K]`, `[5K,50K]`, `[50K,500K]`,
> `[500K,5M]`), para decidir se a nao-monotonia medida em T-094 sobrevive quando a funcao
> objetivo deixa de mudar com a escala

> **morte:** morre se a separacao restrita as 4 janelas comuns reproduzir o padrao de sinal das
> janelas livres (`+` a 10^6, `-` a 10^7, `-` a 10^8, `+` a 10^9) com cada ponto dentro de
> `1e-5` do valor de janelas livres, porque entao a contagem de janelas nao explica nada e a
> nao-monotonia e dos dados

**Leia as duas secoes seguintes antes de rodar qualquer coisa.** Elas medem dois problemas do
enunciado acima. Nenhum dos dois e opiniao do montador, nenhum dos dois te autoriza a reescrever
o criterio, e os dois mudam o que voce tem de anexar.

### Defeito 1 — o parentese do criterio de morte nomeia um padrao que nenhuma medicao do acervo produz

O criterio diz que o padrao de sinal das janelas livres e `(+ a 10^6, - a 10^7, - a 10^8,
+ a 10^9)`. **O sinal a 10^8 esta errado.** As linhas `REFINO LINEAR` das duas saidas de 10^8 de
T-094 dao `ambas - baseline = +1.833662e-3`, **positivo**:

| fonte | o que diz sobre 10^8 |
|---|---|
| `saida_baseline_1e8.txt:37` | `REFINO LINEAR   0.336409102276 0.336419592733` |
| `saida_ambas_1e8.txt:37` | `REFINO LINEAR   0.338312770924 0.338253254687` |
| subtracao dos `alpha_refinado` (2a coluna) | `0.338253254687 - 0.336419592733 = +1.833662e-3` |
| `T-094:resultado` §11 (congelado) | tabela da serie: `+1.833662e-3`, `vv = 6` |
| `T-094:resultado` §11 (congelado) | *"a sequencia **nao e monotona** e **troca de sinal duas vezes** (`+`, `-`, `+`, `+`)"* |
| `T-094:resultado` §12 (congelado) | *"A 10⁸, `+1.833662e-3`: positivo de novo"* |
| `PROP-T-094`, material para `OP-332`, item 1 (congelado) | `+1.833662e-3` (10^8, `vv=6`) |
| evento `000007` de T-094 | *"Quarto ponto a 10⁸, fora do criterio: `+1.833662e-3`"* |
| `RC-T-094` Achado 1, tabela por modo | linha `10^8`, coluna `LINEAR`: `+1.833662e-3` |

Isto e, **o padrao livre sob `LINEAR` e `+ - + +`, e nao `+ - - +`.** O parentese do criterio
contradiz o proprio documento que o gerou, na mesma pagina: a linha `morte:` de `PROP-T-094` diz
`-` a 10^8 e o item 1 do material para `OP-332`, dezoito linhas abaixo no mesmo arquivo, diz
`+1.833662e-3`. E erro de copia do proponente, propagado literal para `tarefa.md` por
`planejar.js`.

**Como o criterio se le, e por que esta leitura nao e escolha do montador.** O criterio tem duas
clausulas, ligadas por `com`:

1. reproduzir **o padrao de sinal das janelas livres**;
2. **cada ponto dentro de `1e-5` do valor de janelas livres**.

A clausula 2 e numerica, nao tem ambiguidade, e **implica** a clausula 1: se cada ponto restrito
esta a menos de `1e-5` do ponto livre correspondente, e os pontos livres valem
`6.64e-4`, `-3.05e-3`, `1.83e-3`, `4.99e-4` — todos com modulo `>= 4.9e-4`, isto e `49x` a
tolerancia — entao o sinal e forcosamente o mesmo. **A clausula 2 governa; o parentese e uma
glosa, e a glosa esta errada numa das quatro entradas.** *"O padrao de sinal das janelas
livres"* e o padrao que as janelas livres de fato tem, que esta medido e conferido, e nao o que
o parentese diz que elas tem.

Voce **nao reescreve** o criterio: pre-registro alterado depois de ver o resultado nao e
criterio (`montador-contexto.md` §4, e foi o defeito que `OP-330` mediu). O que voce faz e:
**aplicar a clausula 2 literalmente, ponto a ponto, contra a tabela de janelas livres
congelada abaixo**, e reportar o veredito das duas leituras lado a lado — a do parentese como
escrito (que nao pode disparar, porque nenhum dado produz `-` a 10^8) e a da clausula 2. Se elas
divergirem, a divergencia e o resultado e vai em `resultado.md`, nao um problema seu para
resolver. Esta montagem registrou o defeito como achado proprio; ver *Conflitos registrados*.

### Defeito 2 — a tarefa controla um confundidor e ha dois, e o segundo tem parecer bloqueante aberto

`RC-T-094` (severidade `bloqueante`, estado `aberta`, congelado neste bundle) mediu, sobre as
**mesmas** corridas de T-094, sem corrida nova, que o sinal de `ambas - baseline` **inverte com
o modo de detrending**. A tabela, reconferida por esta montagem a partir das linhas `REFINO` das
saidas anexadas de T-094 (`.txt` fora do bundle por `OP-174`; ver *O que ficou de fora*):

| escala | `LINEAR` (o modo do criterio) | `LOG` | `LOGFIT` | fonte |
|---|---|---|---|---|
| 10^6 | **`+6.638792e-4`** | **nao medido no acervo** | **nao medido no acervo** | `T-093:resultado` §12 |
| 10^7 | **`-3.050803e-3`** | `+4.659000e-4` | `+3.173213e-3` | linhas `REFINO` de `saida_{baseline,ambas}_1e7.txt`, via `RC-T-094` Achado 1 |
| 10^8 | **`+1.833662e-3`** | `-5.635755e-4` | `+1.644192e-3` | idem, saidas de 10^8 |
| 10^9 | **`+4.989895e-4`** | `-5.103873e-4` | `+9.429141e-4` | `T-093:resultado` §7.1 (`LINEAR`) e §11 (`LOG`, `LOGFIT`) |

Sob `LINEAR` o padrao e `+ - + +`; sob `LOG`, `? + - -`; sob `LOGFIT`, `? + + +`. **A escala em
que a serie troca de sinal e propriedade do par (modo, escala)**, e os dados a montante sao
bit-identicos entre os modos — `ds` e comum aos quatro (`T-094:resultado` §6, conferido por
`RC-T-094`).

`RC-T-094`, na secao *Propostas do executor — decisao*, declarou a ressalva ao confirmar esta
tarefa, verbatim:

> **Ressalva declarada, e nao e recusa:** as duas nascem citando a leitura de §0 que o Achado 2
> mede como fora de escopo, e nenhuma delas controla o eixo do Achado 1 (o modo de detrending).
> Quem planejar depois deste parecer deve saber disso.

**Esta montagem e o "quem planejar depois", e a resposta e barata: o programa ja imprime os
quatro modos em toda corrida.** Nao custa corrida nenhuma reportar os quatro. Por isso os
criterios de aceitacao abaixo **exigem** a tabela `ambas - baseline` por modo, nas quatro escalas
e nas duas configuracoes de janela — o que fecha o eixo que `RC-T-094` diz nao controlado, e
preenche a unica celula que falta no acervo (10^6, `LOG` e `LOGFIT`) com uma corrida de `2.6s`.

**O criterio de morte continua sendo de `LINEAR`**, porque e em `LINEAR` que os quatro pontos
livres estao pre-registrados. Os outros tres modos sao **reportagem** — ver fronteira 4.

### O que ja esta medido, e que voce **nao** remede

Congelado neste bundle e conferido por parecer de merito. Nao rerode para conferir; rode so o
que a secao *As corridas* pede.

| numero | valor | onde esta congelado | conferido por |
|---|---|---|---|
| `theta_ref(baseline)` a 10^6, janelas livres, `LINEAR` | `0.914918165457` | `T-093:resultado` §12 | `RC-T-093`; reproduzido a 12 digitos por `T-094:resultado` §4 |
| `theta_ref(ambas)` a 10^6, janelas livres, `LINEAR` | `0.915582044617` | `T-093:resultado` §12 | idem |
| `ambas - baseline` a 10^9, janelas livres, `LINEAR` | `+4.989895e-4` | `T-093:resultado` §7.1 | `RC-T-093` |
| `theta_ref` a 10^9 por modo, quatro variantes | tabela de `T-093:resultado` §11 | `T-093:resultado` §11 | `RC-T-093` |
| `theta_ref` a 10^7 e 10^8, quatro variantes, quatro modos | linhas `REFINO` das seis saidas de T-094 | transcritas abaixo | `RC-T-094` (*"bate, aos 12 digitos"*) |
| `vv` e as sete contagens de janela por corrida | tabela de `T-094:resultado` §10 | `T-094:resultado` §10 | `RC-T-094` (*"celula a celula"*) |
| custo por corrida a 10^6, 10^7, 10^8 | `2.6s`; `18.7s` a `22.7s`; `208.7s` a `223.0s` | `PROP-T-094`, material para `OP-341` | `RC-T-094` |
| custo por corrida a 10^9 | `2754.2s` a `2758.0s` (T-090); `3322.6s` a `3339.0s` (T-093) | `T-090:resultado` §2; `OP-341` | `RC-T-090`, `RC-T-093` |

**A tabela de janelas livres contra a qual o criterio de morte mede.** Estes sao os quatro
numeros da clausula 2, modo `LINEAR`, e o `vv` de cada um:

| escala | `ambas - baseline`, janelas livres, `LINEAR` | `vv` livre | faixa de aceitacao do criterio (`+/- 1e-5`) |
|---|---|---|---|
| 10^6 | `+6.638792e-4` | 4 | `[+6.538792e-4, +6.738792e-4]` |
| 10^7 | `-3.050803e-3` | 5 | `[-3.060803e-3, -3.040803e-3]` |
| 10^8 | `+1.833662e-3` | 6 | `[+1.823662e-3, +1.843662e-3]` |
| 10^9 | `+4.989895e-4` | 7 | `[+4.889895e-4, +5.089895e-4]` |

**O criterio morre se e somente se os quatro pontos restritos cairem, cada um, dentro da faixa
da sua linha.** Um ponto fora ja basta para nao morrer, e ai a contagem de janelas explica
alguma coisa — quanto, e o seu produto.

**As linhas `REFINO` de 10^7 e 10^8, verbatim das saidas de T-094** (`.txt` nao entra em bundle,
`OP-174`; transcritas por `grep -n REFINO` sobre os quatro arquivos, nao a mao). Formato:
`REFINO <modo> <alpha_grade> <alpha_refinado> <bracket_final> <iters> <estado>`; `theta` e
`alpha_refinado + 0.5`.

```
saida_baseline_1e7.txt:37:  REFINO LINEAR   0.466691672918 0.466684837411 1.110223e-16    60 refinado
saida_baseline_1e7.txt:38:  REFINO LOG      0.047836959240 0.047925915559 1.387779e-16    60 refinado
saida_baseline_1e7.txt:39:  REFINO LOGFIT   0.152363090773 0.152394818948 1.665335e-16    60 refinado
saida_ambas_1e7.txt:37:    REFINO LINEAR   0.463687895965 0.463634034457 1.110223e-16    60 refinado
saida_ambas_1e7.txt:38:    REFINO LOG      0.048349449817 0.048391815528 1.526557e-16    60 refinado
saida_ambas_1e7.txt:39:    REFINO LOGFIT   0.155585195065 0.155568032435 1.665335e-16    60 refinado
saida_baseline_1e8.txt:37:  REFINO LINEAR   0.336409102276 0.336419592733 1.110223e-16    60 refinado
saida_baseline_1e8.txt:38:  REFINO LOG      0.053588397099 0.053680843672 1.387779e-16    60 refinado
saida_baseline_1e8.txt:39:  REFINO LOGFIT   0.139859964991 0.139799918077 1.665335e-16    60 refinado
saida_ambas_1e8.txt:37:    REFINO LINEAR   0.338312770924 0.338253254687 1.110223e-16    60 refinado
saida_ambas_1e8.txt:38:    REFINO LOG      0.053151050350 0.053117268168 1.526557e-16    60 refinado
saida_ambas_1e8.txt:39:    REFINO LOGFIT   0.141447149050 0.141444110291 1.665335e-16    60 refinado
```

`REFINO RAW` sai `SATURADO-NAO-REFINADO` com `iters = 0` nas seis: fronteira 3.

**As contagens de janela das corridas livres** (`T-094:resultado` §10, e `T-093`/`RC-T-090` para
10^9). Sao elas que definem *quais* janelas sao as comuns, e voce vai reconferir as suas:

| corrida | `[500,5K]` | `[5K,50K]` | `[50K,500K]` | `[500K,5M]` | `[5M,50M]` | `[50M,500M]` | `[500M,1G]` | `vv` |
|---|---|---|---|---|---|---|---|---|
| `baseline` 10^6 | 295 | 363 | 363 | 109 | 0 | 0 | 0 | 4 |
| `ambas` 10^6 | 260 | 303 | 302 | 91 | 0 | 0 | 0 | 4 |
| `baseline` 10^7 | 242 | 279 | 279 | 279 | 83 | 0 | 0 | 5 |
| `ambas` 10^7 | 212 | 232 | 232 | 233 | 69 | 0 | 0 | 5 |
| `baseline` 10^8 | 208 | 226 | 226 | 226 | 226 | 68 | 0 | 6 |
| `ambas` 10^8 | 179 | 188 | 189 | 188 | 189 | 56 | 0 | 6 |

As quatro primeiras colunas sao as **janelas comuns** do objetivo: as unicas com `n > 0` nas
quatro escalas. A 10^9 as sete estao povoadas (`vv = 7`, conferido por `RC-T-090`).

### A edicao — como restringir `CV` as 4 janelas comuns

`CV` e calculado dentro de `find_theta` (fonte congelado `m2_ec_logdetrend.cpp:257-279`), sobre
as janelas com `cc[w] > 0`, e `NW` vale `7`. A **mesma** constante `NW` governa tambem a tabela
`M2` de censo (`m2_ec_logdetrend.cpp:301`), que e a evidencia de quantas janelas estao povoadas.

**Nao mexa em `NW`.** Se voce baixar `NW` para `4`, a tabela `M2` passa a imprimir 4 linhas e
voce perde exatamente a evidencia que precisa anexar. A edicao correta introduz uma **segunda**
constante, usada so na funcao objetivo:

1. aplicar `codigo/find_theta_refinado.patch` (o refinador de T-093/T-094, transcrito integral
   abaixo) sobre o fonte congelado;
2. inserir a constante nova logo depois de `int NW=7;`;
3. trocar `NW` por `NW_CV` **so** nos tres lacos de `cv_at` — o alvo `w<NW;w++` casa os tres e
   **nao** casa `wi<NW;wi++` da tabela `M2`, porque a variavel de laco tem nome diferente.

Os dois comandos, exatos:

```
sed -i 's|^    int NW=7;$|    int NW=7;\n    int NW_CV=4;  // T-096: janelas comuns as quatro escalas|' "$F"
sed -i 's/w<NW;w++/w<NW_CV;w++/g' "$F"
```

**Verificacao nos dois sentidos** (constante nova presente **e** antiga ausente, no padrao dos
passos 3 e 6 do script de T-094). Os numeros esperados foram medidos por esta montagem sobre o
fonte congelado ja com o patch aplicado:

| marca | antes da edicao | depois da edicao |
|---|---|---|
| `w<NW;w++` | **3** | **0** |
| `w<NW_CV;w++` | 0 | **3** |
| `wi<NW;wi++` (tabela `M2`) | **1** | **1** — tem de continuar 1 |
| `int NW=7;` | **1** | **1** |
| `int NW_CV=4;` | 0 | **1** |

**Esta montagem aplicou a cadeia inteira e compilou**, com o mesmo `g++` das tres tarefas
anteriores (`g++.exe (MinGW-W64 x86_64-ucrt-posix-seh, built by Brecht Sanders, r7) 15.2.0`) e a
mesma linha do cabecalho do fonte: `g++ -O3 -march=native -std=c++17 -o m2log <fonte> -lm`.
Compila limpo. **Nao rodei o binario** — medir e seu, nao meu. Se a compilacao falhar na sua
maquina, isso e falha desta montagem e nao sua: registre e devolva.

**Para a configuracao de janelas livres, use a mesma cadeia com `NW_CV=7`** — nao volte ao fonte
sem a segunda constante. Assim a unica diferenca entre as duas configuracoes e um digito, e o
controle de reproducao abaixo mede exatamente isso.

**O ramo `if(vv<4)`.** Com `NW_CV = 4` e as quatro janelas povoadas, `vv` vale `4` em toda
escala e o ramo nunca dispara — ele devolveria `1e30` e o `alpha` seria descartado. **Confira**,
em cada corrida, que as quatro primeiras linhas da tabela `M2` tem `n > 0`; se alguma vier `0`,
pare e reporte, porque ai o minimizador estaria escolhendo entre pontos todos descartados.


### As corridas — o que rodar, e por que cada uma

Tres blocos. O bloco A e barato e vem **primeiro**, porque e ele que autoriza a leitura do resto.

**Bloco A — controle de reproducao (`NW_CV = 7`), `~25s` no total.** Tres corridas:

| corrida | o que tem de reproduzir, e a que digito | fonte congelada |
|---|---|---|
| `baseline` 10^6 | `theta_ref LINEAR = 0.914918165457` — **12 digitos** | `T-093:resultado` §12 |
| `ambas` 10^6 | `theta_ref LINEAR = 0.915582044617` — **12 digitos** | `T-093:resultado` §12 |
| `baseline` 10^7 | `REFINO LINEAR ... 0.466684837411` — **12 digitos** | transcrito acima |

Se as tres baterem, a cadeia inteira (patch, os dois `sed` novos, `sed` das trocas, `sed` do
`MAX_P`, compilacao) esta provada inerte quando `NW_CV = 7`, e **toda diferenca do bloco B e da
restricao de janelas**. Se alguma nao bater, **pare**: nao ha o que medir, e o que voce tem e um
defeito da cadeia. Este e o passo que `agente-cientifico.md` §5 manda fazer e que a allowlist de
T-094 recusou anexar (`OP-344`); aqui ele e **obrigatorio e esta na allowlist**.

Estas tres corridas dao de graca a celula que falta no acervo: **`ambas - baseline` a 10^6 sob
`LOG` e `LOGFIT`, com janelas livres**, que nenhum documento traz. Reporte-a.

**Bloco B — o produto (`NW_CV = 4`), 8 corridas.** `baseline` e `ambas` a 10^6, 10^7, 10^8 e
10^9. Sao estas que produzem os quatro pontos restritos que o criterio de morte mede.

**Bloco C — os nulos na funcao objetivo nova (`NW_CV = 4`), 2 corridas, `~40s`.** `grade` e
`amostras` a 10^7. Com eles voce fecha os dois pares bit-identicos a montante:

| par | o que mede | limiar herdado | valor com janelas livres a 10^7 |
|---|---|---|---|
| `baseline` vs `grade` | grades de busca diferentes sobre dados identicos | `1e-6` | `4.458e-9` |
| `amostras` vs `ambas` | idem | `1e-6` | `2.963e-9` |
| `baseline` vs `amostras` (sanidade) | **tem de diferir** — senao as trocas nao pegaram | — | difere (`1162` vs `978` amostras) |

**O nulo e obrigatorio e nao e formalidade:** restringir as janelas muda a funcao minimizada, e
sem ele voce nao sabe se o refinador ainda resolve `~3e-9` na bacia nova. Se os nulos subirem
para a ordem do efeito que voce esta medindo, **o efeito nao pode ser lido** — reporte isso como
resultado, e nao como fracasso.

A bit-identidade a montante confere-se por `diff`, com os comandos de `T-094:resultado` §6:
`sed -n '/OP-011/,/RESULTADO: theta_EC/p'` e `sed -n '/M2 tabela/,/\[500M,1G\]/p'`, removendo a
linha `Tempo:` com `grep -v` antes do `diff -q`.

**Nulo a 10^9 nao e pedido** — custaria mais duas corridas de `~50min` cada. Declare a ausencia
em *Limitacoes*; nao a silencie.

### Custo, com a aritmetica para voce nao ter de adivinhar

Ambiente: Windows 11 Home 10.0.26200, 12 nucleos, `g++ (MinGW-W64 x86_64-ucrt-posix-seh) 15.2.0`.
Todos os custos abaixo sao **medidos**, nao extrapolados — foi T-094 quem fechou as duas linhas
do meio que o bundle dele declarava como estimativa.

| escala | por corrida | corridas nesta tarefa | subtotal |
|---|---|---|---|
| 10^6 | `2.6s` | 2 (bloco A) + 2 (bloco B) | `~10s` |
| 10^7 | `18.7s` a `22.7s` | 1 (bloco A) + 2 (bloco B) + 2 (bloco C) | `~110s` |
| 10^8 | `208.7s` a `223.0s` | 2 (bloco B) | `~430s` |
| 10^9 | `2754.2s` a `3339.0s` | 2 (bloco B) | `~5500s` a `6700s` |

**Total: `~1h45m` a `~2h`, dominado pelas duas corridas de 10^9.** Compilacao medida por esta
montagem: `3.7s` por variante. O refinamento acrescenta `120` avaliacoes de `CV` por modo sobre
as `4000` (ou `3000`) da varredura, e a varredura densa de `CURVA_CV` custa `1201` avaliacoes de
um modo so: custo marginal de no maximo `0.1s` (`T-093` §13). Restringir de 7 para 4 janelas
**reduz** o trabalho por avaliacao, e nao aumenta.

**Cronometre cada corrida** com `date +%s.%N` em volta da execucao e imprima
`tempo_de_parede_s` no rodape de cada saida, como fez T-094. As duas corridas de 10^9 sao dado
para `OP-341`, que registra `1.21x` de diferenca entre T-090 e T-093 sem causa atribuida, e o
seu par e o terceiro ponto dessa comparacao.

### O que a restricao a 4 janelas **nao** iguala

Esta e a limitacao central da tarefa e ela tem de estar em `resultado.md`. O objetivo diz *"a
funcao objetivo deixa de mudar com a escala"*. Restringir `CV` as 4 janelas comuns remove **uma**
das direcoes em que ela mudava — a contagem `vv = 4,5,6,7`. **Sobram tres**, todas mensuraveis
com os dados que voce ja vai ter:

1. **A quarta janela comum, `[500K,5M]`, esta truncada a 10^6.** Os alvos de amostragem sao
   log-espacados em `[500, MAX_P]` (`m2_ec_logdetrend.cpp:156-158`), entao a 10^6 essa janela so
   recebe pontos ate `10^6`, e nao ate `5x10^6`. Medido: `n = 109` contra `363` da vizinha
   (`T-094:resultado` §10). A 10^7 e acima ela esta cheia (`279`, `226`). **A 10^6 a quarta
   janela comum nao e a mesma janela**, e isso nao e consertavel sem mudar o dominio;
2. **A densidade de amostras por janela muda com a escala.** Sao `1200` alvos para
   `log10(MAX_P/500)` decadas: `~360` por decada a 10^6 contra `~190` a 10^9. As mesmas quatro
   janelas recebem numeros de pontos diferentes em cada escala — leia a coluna `n` da tabela
   `M2`, ela mede isso diretamente;
3. **Os coeficientes de detrending sao ajustados sobre a faixa inteira, nao sobre as 4 janelas.**
   `mu` (`mu_linear`) e o `Log fit: S2 ~ A*ln(X) + B` sao calculados sobre **todas** as amostras
   ate `MAX_P` (`m2_ec_logdetrend.cpp:228-248`), inclusive as das janelas altas que `CV` agora
   ignora. Entao `lin`, `logg` e `logfit` continuam sendo funcoes da escala. **Imprima
   `mu_linear`, `C_log`, `B` e o `R2` do ajuste de cada corrida** — as saidas ja os trazem no
   cabecalho — e ponha os quatro numeros por escala na entrega.

**Reporte os tres, com numero, e nao conclua sobre eles.** Se o criterio de morte nao disparar,
estes tres sao candidatos de explicacao rival que a sua tarefa nao exclui, e dize-lo e o que
separa medicao de tese. Sao material para `OP-332`, ver fronteira 5.


### Portao de precedencia — o que esta montagem procurou, e o que achou

Busca por **constante e termo tecnico exato**, nao por tema, e com as grafias corrigidas em nome
de `OP-074`, `OP-093` e `OP-253` (unicode, ASCII e LaTeX).

```
grep -rlE '6\.638792|3\.050803|1\.833662|4\.989895' legacy/ research/
grep -rniE 'janelas? comuns|janela comum|NW_CV|restrit[ao] as (4|quatro) janelas' legacy/ research/
grep -niE 'theta_EC|C-013|logdetrend' legacy/brain/.research/RETRACTIONS.md
grep -nE 'C-013' legacy/brain/REGISTRY.md
```

**As quatro constantes da serie** aparecem **so** dentro desta linhagem: `T-093`, `T-094`, os
pareceres `RC-T-093` e `RC-T-094`, `OP-342`, `OP-345`, as quatro tarefas filhas e os bundles
congelados. **Nenhuma corrida de `m2_ec_logdetrend` com `CV` restrito existe no acervo** — o
numero que esta tarefa produz nao esta em lugar nenhum. Ausencia de precedente **nao** prova
originalidade; prova so que ninguem restringiu as janelas.

**O metodo tem precedente e ele desconta a novidade metodologica.** "Comparacao justa em janelas
comuns" — restringir a intersecao das janelas para comparar configuracoes de tamanhos diferentes
— e tecnica do proprio acervo, em outra linha de pesquisa:
`legacy/brain/concluidas/coordenadas_primoriais/resultados/c40_horizonte_memoria_temporal_200m_2026-05-13.md`,
secao *Comparacao Justa em Janelas Comuns* (janelas `15..19`), congelado neste bundle. A
contribuicao desta tarefa e a medicao, nao a tecnica.

**O tema toca claim retratado, e por isso a secao de fronteiras abaixo e obrigatoria.**
`REGISTRY.md:22` lista `C-013` entre os **claims retratados** (`R-09`, `R-10`);
`REGISTRY.md:101` registra o valor `θ_EC(Σa_p/√p, detrend linear) = 0.894` com marca `⚠️` e
*"Drift residual é logarítmico"*; `F-02_curvas_elipticas.md:7` traz `retracted: [C-012, C-013]` e
`:30` retrata a **interpretacao** (*"θ_EC = 0.894 mede GRH"*). O ledger `RETRACTIONS.md` tem as
duas linhas: `R-09` (a soma) e `R-10` (o `theta_S1`).

Na divergencia entre `REGISTRY.md:101` (afirma o valor) e `F-02:30` (retrata a interpretacao),
**prevalece a leitura conservadora, a que nao promove**: o valor e um numero que um programa
imprime, a interpretacao esta morta, e esta tarefa mede **deslocamento de minimizador entre duas
definicoes de funcao objetivo** — pergunta que sobrevive a retratacao e nao a reabre.

**Nao ha retratacao que alcance a pergunta desta tarefa.** Registro que olhei, e registro que a
ausencia nao e prova de nada.

### As fronteiras que voce nao atravessa

1. **`R-09` retratou a soma.** `RETRACTIONS.md` linha 14 (17/mai/2026) retrata *"Σa_p/√p é soma
   correta para M₂ EC"*, com evidencia `C-012, m2_generic_run.cpp`. Todo `theta` desta tarefa e
   calculado sobre essa soma. **Restringir as janelas nao promove nada:** nem menos janelas nem
   mais escalas transformam um `theta` sobre soma retratada em medida de GRH. Nada aqui conclui
   que a soma e a certa, que `theta_lin` perto de `0.89` mede GRH, ou que `0.503` esta ao
   alcance;
2. **`C-013` esta retratado e nao volta a valer aqui.** Ver o portao acima. Voce mede
   deslocamento de minimizador, e so;
3. **`theta` RAW nao e desta tarefa.** `1.10` e `1.200` sao teto de grade (`OP-318`, congelada
   aqui, e `OP-198`), e quantifica-los e `T-089`, na fila. O refinador vai marcar
   `SATURADO-NAO-REFINADO` com `iters = 0`, e **nao pode inventar digito**. Registre a marca e
   siga. Se a saturacao mudar de comportamento com `NW_CV = 4`, isso e **reportagem** e vai para
   `outbox/propostas.md` como material para `T-089`;
4. **`LOG` e `LOGFIT` sao contexto — e desta vez a reportagem e obrigatoria.** `cv_at` e a mesma
   funcao para os quatro modos, entao os quatro serao refinados de graca. **Voce reporta a tabela
   por modo** (defeito 2 acima), e **nao conclui** qual modo e o certo: isso e `OP-304`, `T-087`
   e fronteira alheia. A diferenca em relacao a T-094 e exatamente esta: reportar, que ele nao
   fez, sem concluir, que ele tambem nao podia;
5. **A dependencia de escala e `OP-332`**, congelada aqui e `aberta`, `papel_alvo` `curador`.
   Todo numero seu sobre comparacao entre escalas — a serie restrita, os tres residuos da secao
   anterior, a curvatura — e **material para `OP-332`** e vai por `outbox/propostas.md`. **Nao
   abra oportunidade nova sobre a dependencia de escala.** Sobre o modo de detrending,
   `OP-345` ja esta aberta pelo mesmo motivo: e material dela, nao oportunidade nova;
6. **Nao ajuste lei de escala.** Quatro pontos nao sustentam `s ~ N^-g`, e propor formula fechada
   aciona o gate de tautologia, que nesta tarefa nao tem objeto e deve continuar sem ter;
7. **Nao promova claim.** A barra e `AGENTS.md` §2.5 e quem a atravessa e o `revisor-integrador`,
   nao voce;
8. **Nao escreva em `legacy/`.** O `obsidian/` que a instrucao herdada de `planejar.js` cita
   **nao existe mais**: o commit `425706c` (2026-08-18) o renomeou para `legacy/` sem mover
   conteudo (`OP-170`, `OP-233`, as duas ja abertas — **nao registre de novo**). A proibicao vale
   para o caminho novo. Escreva **so** na `outbox/`.

### Criterios de aceitacao

A entrega e recusavel se faltar qualquer um destes. Todos sao produziveis com as 13 corridas
acima e nada mais.

1. **O bloco A bate a 12 digitos nas tres corridas**, com as saidas anexadas. Se nao bater, a
   entrega e o relato do defeito da cadeia, e nada de theta e lido;
2. **A serie restrita, quatro pontos, modo `LINEAR`**, cada um com o `sha256` das duas saidas que
   o produzem e o `vv` medido da tabela `M2`;
3. **O veredito do criterio de morte, ponto a ponto, contra a tabela de faixas** desta secao,
   dizendo para cada escala se `|restrito - livre| <= 1e-5`. E, separadamente, o veredito da
   leitura literal do parentese (defeito 1) — as duas lado a lado, sem escolher por conta propria
   qual vale;
4. **A tabela `ambas - baseline` por modo** (`LINEAR`, `LOG`, `LOGFIT`), quatro escalas, nas
   **duas** configuracoes de janela — a livre (do acervo, mais a celula nova de 10^6 que o bloco
   A produz) e a restrita. Custa zero corrida extra e e o eixo que `RC-T-094` declarou nao
   controlado;
5. **Os dois nulos a 10^7 com `NW_CV = 4`**, contra o limiar `1e-6`, e os tres `diff` de
   bit-identidade (dois identicos, um que **tem de** diferir);
6. **A tabela `M2` de censo das 13 corridas**, sete colunas — provando que `NW` continua `7` na
   impressao e que as quatro janelas comuns tem `n > 0` em toda escala;
7. **Os tres residuos** da secao *O que a restricao a 4 janelas nao iguala*, com numero:
   `n` da quarta janela por escala; `n` por janela nas quatro; e `mu_linear`, `C_log`, `B` e
   `R2` por corrida;
8. **`tempo_de_parede_s` de cada corrida**, para `OP-341`;
9. **A barra de erro pela curvatura, nao pela largura do bracket.** `bracket_final` vai sair
   `~1.1e-16` — epsilon do `double`, e **nao** e barra de erro (`OP-339`). Vale so como
   diagnostico de que a secao aurea rodou (`iters = 60`, `estado = refinado`). A resolucao vem da
   curvatura da bacia, pela receita de `T-094:resultado` §7, com **janela fixa em `alpha`**
   (`RC-T-093` Achado 1); o `curvatura.js` esta publicado no corpo de `T-094:resultado` §7,
   congelado aqui. `OP-340` (60 iteracoes sem criterio de parada) e **herdada sem conserto**, de
   proposito, para manter comparabilidade com T-093 e T-094 — nao a conserte e nao a registre de
   novo;
10. **Limitacoes declaradas**, incluindo a ausencia de nulo a 10^9 e os tres residuos como
    explicacoes rivais nao excluidas.


### A outbox, e por que ela e larga

`OP-344` mediu que a allowlist de T-094 enumerava saidas **por escala** e por isso recusou
justamente o controle de reproducao que o executor fez por conta propria — o passo que a propria
entrega chamou de *"o controle mais forte deste relatorio"* ficou sem `stdout` conferivel, e o
`curvatura.js` teve de ser embutido no corpo do relatorio. **Esta montagem nao repete isso.** A
allowlist cobre as 13 corridas das tres blocos, as duas configuracoes de janela, o codigo e os
patches. A ampliacao por `outbox_opcional` e prerrogativa do montador (`OP-251`) e esta usada
aqui de proposito.

**Se ainda assim faltar uma saida que voce precisa anexar, isso e falha desta montagem.**
Registre em `resultado.md` e em `outbox/propostas.md`. **Nao renomeie a saida para caber na
allowlist** — o nome passaria e a proveniencia se perderia.

Confira cada escrita com
`node research/ferramentas/montar-contexto.js validate-outbox --bundle <bundle> --path <saida>`
antes de gravar.

### Dois defeitos de rito que voce herda, e que nao sao seus

Declarados para que voce nao os leia como corrupcao do bundle nem gaste rodada neles.

1. **`bundle/papel.md` e um ponteiro curto, nao o arquivo do papel integral** (`OP-143`, aberta).
   Mitigado aqui: `research/governanca/papeis/agente-cientifico.md` entra como fonte congelada na
   tabela de *Arquivos*, e o texto integral esta em `bundle/contexto.md` e em `bundle/arquivos/`.
   **O papel que vale para voce e esse**;
2. **`prova-contexto.md` traz um `tarefa_sha256` que pode nao bater com o `sha256(tarefa.md)`
   vivo.** A transicao `montando_contexto -> contexto_pronto` reescreve `atualizado_em` de
   `tarefa.md` **depois** de `validateBundleReady` conferir o pin, e nenhum degrau posterior
   reconfere (`OP-157`, `OP-273`, `OP-328`, todas ja registradas — **nao registre a proxima
   ocorrencia**). Os `sha256` das **fontes** em `prova-contexto.md` batem e sao o que garante a
   integridade do bundle; confira esses.

### Conflitos registrados por esta montagem

`montador-contexto.md` §5: conflito e objeto, nao obstaculo. Nenhum destes bloqueia a montagem, e
nenhum foi omitido para destrava-la.

1. **O parentese do criterio de morte da o sinal errado a 10^8.** Medido acima contra seis fontes
   independentes, todas concordando em `+1.833662e-3`. Sob a leitura literal do parentese o
   criterio e **insatisfazivel por construcao** — nenhum dado do acervo produz `-` a 10^8 — e a
   tarefa nunca poderia morrer. A clausula numerica (`1e-5`) governa e torna o parentese
   redundante; a leitura adotada aqui e a conservadora, e o executor reporta as duas. Registrado
   como oportunidade propria desta montagem (`papel_alvo`: `revisor-critico`), e **nao** como
   correcao de `tarefa.md`, que o montador nao pode reescrever;
2. **A tarefa herda a conclusao que `RC-T-094` mede como fora de escopo.** A tarefa nasce citando
   *"a nao-monotonia medida em T-094"* — e `RC-T-094` Achado 2 mede que T-094 nao tinha base para
   predicar monotonia de nada, porque os quatro pontos nao vem da mesma funcao objetivo. Nao e
   contradicao fatal: **e exatamente esta tarefa que remove a causa que invalidava a predicacao**.
   Fica registrado para que o executor nao repita a frase de §0 de T-094 como se fosse achado
   estabelecido;
3. **A fonte principal deste bundle esta congelada de tarefa `bloqueada`.**
   `research/tarefas/T-094/outbox/resultado.md` vem de tarefa cujo estado e `bloqueada`, com
   `RC-T-094` `bloqueante` e `aberta` contra ela (classe de `OP-336`, ja aberta — nao registrei
   duplicata). **Congelei mesmo assim, e a distincao importa:** o que `RC-T-094` derruba sao as
   **conclusoes** de §0 e a frase de §12; as **medicoes** foram reconferidas pelo proprio revisor
   e batem *"aos 12 digitos"*. Use `T-094:resultado` como fonte de **numero**, nunca de tese, e
   leia sempre o parecer ao lado — os dois estao congelados;
4. **Duas tarefas identicas foram criadas a partir da mesma proposta.** `T-098` tem `objetivo`,
   `criterio_de_morte` e titulo **byte a byte iguais** aos de `T-096`, e `T-099` idem contra
   `T-097`: `propor.js confirmar` rodou duas vezes sobre a mesma `propostas.md` (blocos
   *Decisao de agente-3* e *Decisao de agente-2*, 4m28s de intervalo). **Nao bloqueia esta
   montagem** — `T-096` esta bem formada —, mas `T-098` custa `~2h` de corrida repetida se for
   servida. Registrado como oportunidade propria desta montagem;
5. **Nao ha estimativa de deslocamento tipico de `theta` sob reamostragem arbitraria.**
   `RC-T-094` Achado 2 registra que a resolucao `~2.9e-9` e numerica (localizacao do minimo) e
   nao estatistica, e que sem uma barra estatistica *"4.6x"* e *"sinal oposto"* sao grandes em
   relacao a nada. Esta tarefa **nao** a produz e **nao** e pedida a produzir; declare a ausencia
   em *Limitacoes*.

### O que ficou de fora do bundle, e por que

- **as sete saidas `.txt` de T-094 e as cinco de T-093** — `montar-contexto.js` so resolve fonte
  cujo `parseMarkdownFile` devolva `id`, e `.txt` nao tem front matter (`OP-174`, ja aberta; nao
  registrei duplicata). Somam `661 KB` (T-094) e `589 KB` (T-093), o que sozinho estouraria o
  teto. **As doze linhas `REFINO` de que voce precisa estao transcritas verbatim acima**, extraidas
  por `grep -n`, e as contagens de janela tambem;
- **`codigo/medir-terceira-escala.sh` e `codigo/find_theta_refinado.patch` de T-094** — idem,
  `.sh` e `.patch` sem front matter. **O patch esta transcrito integral abaixo** e a ordem dos
  nove passos do script esta descrita em *A edicao* e em *As corridas*;
- **`zeros_LE_v2.cpp`** — precedente de metodo da secao aurea, ja congelado no bundle de T-094 e
  ja transcrito dentro do proprio patch (`estagio 2`, com a citacao `:176-190` no comentario). O
  padrao que interessa esta no patch;
- **`research/linhagens/ccl/CCL-c40-horizonte-memoria-temporal-200m-2026-05-13.md`** — projecao em
  `research/` do documento de precedente de metodo que entra pelo lado legado (`propriedade.md`
  registra a entidade em fase `validada`, logo `legacy/` e autoritativo). Incluir os dois lados
  seria dual-write;
- **`research/tarefas/T-089/`** — a tarefa do eixo RAW, que a fronteira 3 declara fora do escopo.
  Congela-la convidaria a executa-la;
- **`T-087:resultado`, `RC-T-087`, `m2_ec_logdetrend_v3.cpp`, `m2_ec_psiE.cpp`,
  `m2_ec_detrended.cpp`, `m2_ec_logdetrend_v2.cpp`, `m2_ec_logdetrend_scale10.cpp`** — ancoras de
  atribuicao do `0.894`/`0.8934`, pergunta ja respondida por `T-087` e reconfirmada por `T-090`,
  ou variantes que nenhuma das trocas toca;
- **`research/tarefas/T-098/`** — a tarefa duplicada. Congela-la seria convidar a executa-la duas
  vezes.

### O patch do refinador, integral

Aplique-o com `patch --no-backup-if-mismatch -s <copia do fonte> < <este patch>`. Ele e o mesmo
que T-093 escreveu e T-094 reaplicou sem edicao, e vem daqui **para nao ser transcrito a mao** —
grave o bloco abaixo como `codigo/find_theta_refinado.patch` (extraia por `awk` sobre as cercas
de codigo, nao copie por leitura). O `sha256` do fonte alvo, conferido antes de aplicar, e
`bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a`.


```diff
--- m2_ec_logdetrend.cpp	2026-08-21 12:08:18.294912900 -0300
+++ m2_ec_logdetrend_refinado.cpp	2026-08-21 12:09:22.560475100 -0300
@@ -254,44 +254,122 @@
                 {5e8,1e9,"[500M,1G]"}};
     int NW=7;
 
-    // Find theta for each method
-    auto find_theta = [&](int mode) -> pair<double,double> {
+    // === FUNCAO OBJETIVO EXTRAIDA (T-093) ===
+    // Corpo verbatim do laco original de find_theta (linhas 262-276 do fonte
+    // congelado bcedb551...), agora funcao de (alpha, mode). O ramo `vv<4`
+    // devolve 1e30, que reproduz exatamente o `continue` original: com bc
+    // iniciando em 1e30 e comparacao estrita `d<bc`, o ponto nunca e escolhido.
+    auto cv_at = [&](double alpha, int mode) -> double {
+        double mv[7]={};int cc[7]={};
+        for(auto&s:ds){
+            double val;
+            switch(mode){case 0:val=s.raw;break;case 1:val=s.lin;break;
+                         case 2:val=s.logg;break;default:val=s.logfit;}
+            val=val*val/pow(s.X,2*alpha);
+            for(int w=0;w<NW;w++)if(s.X>=wins[w].lo&&s.X<=wins[w].hi){mv[w]+=val;cc[w]++;}
+        }
+        double m=0;int vv=0;
+        for(int w=0;w<NW;w++)if(cc[w]>0){mv[w]/=cc[w];m+=mv[w];vv++;}
+        if(vv<4)return 1e30;
+        m/=vv;
+        double d=0;for(int w=0;w<NW;w++)if(cc[w]>0)d+=(mv[w]-m)*(mv[w]-m);
+        d=sqrt(d/vv)/(m+1e-30);
+        return d;
+    };
+
+    // === REFINAMENTO LOCAL (T-093) ===
+    // Estagio 1: a varredura original, intacta, produz o bracket.
+    // Estagio 2: secao aurea sobre [alpha_{i-1}, alpha_{i+1}], padrao de
+    //            legacy/labs/curvas_elipticas_schoof/codigo/zeros_LE_v2.cpp:176-190.
+    // Argmin no extremo da varredura NAO tem bracket: marcado saturado e
+    // devolvido com o valor da grade, sem refinar (OP-318 / OP-198).
+    struct ThetaRes {
+        double theta, cv;        // valores publicados
+        double a_grid, a_ref;    // alpha vencedor da grade, alpha refinado
+        double bracket, step;    // largura final do bracket, passo da grade
+        int iters; bool saturated;
+    };
+    auto find_theta = [&](int mode) -> ThetaRes {
         // mode: 0=raw, 1=lin, 2=log, 3=logfit
-        double ba=0, bc=1e30;
+        double ba=0, bc=1e30; int bi=-1;
+        vector<double> ga, gc;
         for(int ti=0;ti<4000;ti++){
             double alpha=-0.3+1.0*ti/3999.0;
-            double mv[7]={};int cc[7]={};
-            for(auto&s:ds){
-                double val;
-                switch(mode){case 0:val=s.raw;break;case 1:val=s.lin;break;
-                             case 2:val=s.logg;break;default:val=s.logfit;}
-                val=val*val/pow(s.X,2*alpha);
-                for(int w=0;w<NW;w++)if(s.X>=wins[w].lo&&s.X<=wins[w].hi){mv[w]+=val;cc[w]++;}
-            }
-            double m=0;int vv=0;
-            for(int w=0;w<NW;w++)if(cc[w]>0){mv[w]/=cc[w];m+=mv[w];vv++;}
-            if(vv<4)continue;m/=vv;
-            double d=0;for(int w=0;w<NW;w++)if(cc[w]>0)d+=(mv[w]-m)*(mv[w]-m);
-            d=sqrt(d/vv)/(m+1e-30);
-            if(d<bc){bc=d;ba=alpha;}
+            double d=cv_at(alpha,mode);
+            ga.push_back(alpha); gc.push_back(d);
+            if(d<bc){bc=d;ba=alpha;bi=ti;}
+        }
+        int NT=(int)ga.size();
+        double step=(NT>1)?(ga[1]-ga[0]):0.0;
+        if(bi<=0||bi>=NT-1){
+            // saturado: sem ponto a direita (ou a esquerda) para fechar o intervalo
+            return {ba+0.5, bc, ba, ba, step*2.0, step, 0, true};
         }
-        return {ba+0.5, bc};
+        double lo=ga[bi-1], hi=ga[bi+1];
+        double gr=(sqrt(5.0)-1)/2;
+        int iter=0;
+        for(;iter<60;iter++){
+            double d=hi-lo;
+            double t1=hi-gr*d, t2=lo+gr*d;
+            double f1=cv_at(t1,mode), f2=cv_at(t2,mode);
+            if(f1<f2)hi=t2;else lo=t1;
+        }
+        double aref=(lo+hi)/2;
+        double cref=cv_at(aref,mode);
+        return {aref+0.5, cref, ba, aref, hi-lo, step, iter, false};
     };
 
-    auto [t_raw,cv_raw] = find_theta(0);
-    auto [t_lin,cv_lin] = find_theta(1);
-    auto [t_log,cv_log] = find_theta(2);
-    auto [t_logfit,cv_logfit] = find_theta(3);
+    ThetaRes r_raw    = find_theta(0);
+    ThetaRes r_lin    = find_theta(1);
+    ThetaRes r_log    = find_theta(2);
+    ThetaRes r_logfit = find_theta(3);
+    double t_raw=r_raw.theta,       cv_raw=r_raw.cv;
+    double t_lin=r_lin.theta,       cv_lin=r_lin.cv;
+    double t_log=r_log.theta,       cv_log=r_log.cv;
+    double t_logfit=r_logfit.theta, cv_logfit=r_logfit.cv;
 
     printf("============================================================\n");
     printf("  RESULTADO: theta_EC por metodo de detrending\n");
     printf("============================================================\n");
-    printf("  %-18s  theta     CV\n","Metodo");
-    printf("  %-18s  %.4f    %.4f\n","RAW (nenhum)",t_raw,cv_raw);
-    printf("  %-18s  %.4f    %.4f\n","LINEAR (mu*pi)",t_lin,cv_lin);
-    printf("  %-18s  %.4f    %.4f\n","LOG (C*lnX)",t_log,cv_log);
-    printf("  %-18s  %.4f    %.4f\n","LOGFIT (A*lnX+B)",t_logfit,cv_logfit);
-    printf("  %-18s  %.4f    (referencia)\n\n","theta_Riemann",0.503);
+    printf("  %-18s  theta           CV\n","Metodo");
+    printf("  %-18s  %.10f    %.10f\n","RAW (nenhum)",t_raw,cv_raw);
+    printf("  %-18s  %.10f    %.10f\n","LINEAR (mu*pi)",t_lin,cv_lin);
+    printf("  %-18s  %.10f    %.10f\n","LOG (C*lnX)",t_log,cv_log);
+    printf("  %-18s  %.10f    %.10f\n","LOGFIT (A*lnX+B)",t_logfit,cv_logfit);
+    printf("  %-18s  %.10f    (referencia)\n\n","theta_Riemann",0.503);
+
+    // --- T-093: diagnostico do refinamento, por modo ---
+    // Sem estes quatro numeros nao ha como distinguir "convergiu no mesmo ponto"
+    // de "nao mexeu em nada", nem conferir que o refinamento convergiu.
+    {
+        const char* nm[4]={"RAW","LINEAR","LOG","LOGFIT"};
+        ThetaRes rr[4]={r_raw,r_lin,r_log,r_logfit};
+        printf("  REFINO  passo_da_grade = %.12e\n", r_lin.step);
+        printf("  %-8s %-18s %-18s %-14s %-6s %s\n",
+               "modo","alpha_grade","alpha_refinado","bracket_final","iters","estado");
+        for(int i=0;i<4;i++){
+            printf("  REFINO %-8s %.12f %.12f %.6e %5d %s\n",
+                   nm[i], rr[i].a_grid, rr[i].a_ref, rr[i].bracket, rr[i].iters,
+                   rr[i].saturated ? "SATURADO-NAO-REFINADO" : "refinado");
+        }
+        printf("  REFINO  deslocamento LINEAR (refinado - grade) = %.12e\n",
+               r_lin.a_ref - r_lin.a_grid);
+        printf("\n");
+    }
+
+    // --- T-093: varredura densa de CV(alpha) na bacia do theta LINEAR ---
+    // argmin da grade +/- 3 passos, 200 pontos por passo (1201 pontos).
+    // Unica evidencia que separa "a grade mudou a funcao objetivo" de
+    // "a bacia nao e unimodal". Custo: 1201 avaliacoes de um modo so.
+    {
+        printf("  CURVA_CV_HEADER modo=LINEAR argmin_grade=%.12f passo=%.12e pontos=1201 raio=3passos\n",
+               r_lin.a_grid, r_lin.step);
+        for(int j=-600;j<=600;j++){
+            double alpha=r_lin.a_grid + j*(r_lin.step/200.0);
+            printf("  CURVA_CV %+5d %.15f %.15e\n", j, alpha, cv_at(alpha,1));
+        }
+        printf("  CURVA_CV_END\n\n");
+    }
 
     // Print M2 table for LOGFIT (the theoretically correct one)
     double alphas[]={0.00,0.10,0.20,0.30,0.40,0.50};
```

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
