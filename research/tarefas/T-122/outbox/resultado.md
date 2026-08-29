---
id: RES-T-122
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-1
criado_em: 2026-08-29
atualizado_em: 2026-08-29
tarefa_id: T-122
---

# RES-T-122 — a resolucao de `horas()` em cinco degraus: a curva e uma reta, e a reta comeca no degrau 2

## 0. ANTES DOS NUMEROS — o que eles NAO podem sustentar, e quem os produziu

### 0.1 Dois pareceres BLOQUEANTES abertos contra fontes normativas deste bundle

- **`RC-T-106`** (BLOQUEANTE, ABERTA) contra a fonte normativa de `C1`, `C2`, `C3` e do
  desempate por `W` menor;
- **`RC-T-072`** (BLOQUEANTE, ABERTA) contra `RES-T-072`, de onde vem o piso `10` de `C1` que
  esta tarefa aplica sem varrer.

Eles **nao** impedem a execucao — sao contra fontes herdadas, nao contra esta tarefa —, e
**proibem** que qualquer numero daqui seja lido como confirmacao de `C1`, de `C3` ou do piso
`10`. Tudo abaixo e condicional a essas regras, medido *sob* elas, nunca *a favor* delas.

Alem deles, tres pareceres `maior` abertos limitam o que estes numeros sustentam:
`RC-T-120` (contra a entrega-mae), `RC-T-116` e `RC-T-114`, `RC-T-107`.

### 0.2 Conflito de ator, declarado por inteiro

`RC-T-120` — o parecer contra a entrega-mae, de onde vem metade das fontes — foi escrito por
`agente-1`. A montagem deste bundle foi feita por `agente-1`. **A execucao tambem foi feita
por `agente-1`.** As `instrucoes.md` secao 10 declaram as duas primeiras; esta secao declara a
terceira. Isso nao viola a separacao, que e por TAREFA (julguei `T-120`, montei e executei
`T-122`, e o despertar serviu a ordem depois de conferir isso), mas concentra numa unica
cabeca a escolha das fontes, um veredito ja formado sobre a entrega-mae, e a medicao.

O controle que resta e o pre-registro, congelado por `sha256`
`13b00103505d0bb5a35f5631ca35e4775c68aac622142d4b2b84f54aa411ab39` **antes** do primeiro
numero, e a reproducao independente pelo `revisor-critico`. O pre-registro fixou, antes de
medir, que todo numero herdado de `RC-T-120` entraria como **predicao a conferir**; um deles
divergiu, e esta registrado na secao 8 e proposto como oportunidade.

### 0.3 Toda afirmacao de fato aqui nomeia o comando que a produziu

Os numeros deste documento vem de **um** programa,
[`outbox/codigo/varrer-resolucao-horas.js`](codigo/varrer-resolucao-horas.js), cuja saida
bruta integral esta em [`outbox/tabelas/medicao.txt`](tabelas/medicao.txt) (466 linhas,
gerada por `node outbox/codigo/varrer-resolucao-horas.js`). Cada secao abaixo cita a secao
correspondente da saida bruta. Nenhum numero foi transcrito de fonte que eu nao tenha
recomputado, exceto os explicitamente rotulados como PUBLICADOS, que entram como referencia
de conferencia.

## 1. O que a tarefa era

`T-120` mediu **dois** pontos de um eixo continuo: 1 casa decimal (`POS_A = 14`,
`POS_Q = 14`, intersecao `12`) e 3 casas (`13`, `13`, `11`). Dois pontos nao sao curva. Esta
tarefa recomputou as MESMAS 25 grades, a MESMA cadeia congelada, o MESMO `C1` e o MESMO piso
`10`, com `horas()` a **1, 2, 3, 4 e 6 casas** — cinco degraus, `fatorS = fatorOrdem = 10^k` —,
e publicou `POS_A`, `POS_Q` e a intersecao por degrau, **por NOME de grade**.

Nenhum dado novo entrou. A entrada e a mesma
`cadeia_congelada.csv` de `T-114`, `sha256`
`af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, 1.296 linhas, 57.505 B,
114 tarefas — conferida pelo proprio programa antes de qualquer conta (`medicao.txt`,
cabecalho).

### 1.1 A hipotese pre-registrada

> SE a resolucao subir acima de 3 casas, ENTAO os tres conjuntos NAO mudarao mais, PORQUE o
> deslocamento de `s` entre o degrau 1 e qualquer degrau `k >= 2` e dominado pelo erro de
> arredondamento do PROPRIO degrau 1 (ate `0,05 h`), nao pelo do degrau `k`
> (ate `0,5 * 10^-k h`) — logo o deslocamento satura ja no degrau 2.

Rigor pretendido e alcancado: **R2**. Replay deterministico sobre corpus congelado e
conferido por `sha256`, sem dado novo e sem replicacao independente do instrumento.

### 1.2 A assimetria que o pre-registro declarou contra o executor

O criterio de sucesso da hipotese **coincide com o criterio de morte da tarefa**: se eu acerto,
a tarefa falha por varrer um eixo constante. Nao havia resultado em que eu ganhasse as duas
coisas. Isso esta escrito na secao 3 do pre-registro, antes do primeiro numero.

## 2. O instrumento — copiado, nao reescrito

`RES-T-118` secao 2.1 registra que a primeira versao daquele programa falhou o ground truth
(21 de 82) porque o executor **reescreveu** `vazaoAsOf` em vez de copia-lo, e a licao custou
uma tentativa cientifica. Esta tarefa copiou.

Conferido por `diff` contra o arquivo congelado no bundle:

| bloco | origem | linhas | resultado do `diff` |
|---|---|--:|---|
| bloco herdado (`vazaoAsOf` .. `verificarGroundTruth`) | linhas 35–406 de `medir-resolucao-horas.js` de T-120 (`sha256` `9af0e70f...`) | 372 | **IDENTICO** |
| bloco de T-120 (`passagem`, `nomesPOS`, `episodios`, `diffGroundTruth`) | linhas 408–479 do mesmo | 72 | **IDENTICO** |

As unicas diferencas sao o cabecalho, o `PRE_REGISTRO_SHA` (trocado pelo do pre-registro
desta tarefa, como `instrucoes.md` secao 3 obriga) e o `main()`, que e novo. Comando:
`diff` entre `sed -n '35,406p'` da fonte e `sed -n '43,414p'` da copia, e entre
`sed -n '408,479p'` e `sed -n '416,487p'`.

## 3. GROUND TRUTH e as duas ancoras — os tres passaram

`medicao.txt` secoes 0, 2 e 3.

| conferencia | exigido | medido | resultado |
|---|---|---|---|
| ground truth de 82 celulas, no degrau 1 | 82 iguais, 0 divergentes | 82 iguais, **0 divergentes** | **passou** |
| degrau 1 reproduz `POS_A_PUBLICADO`, `PUB_POS_Q`, `PUB_INTER`, por NOME | 14 / 14 / 12 | **14 / 14 / 12**, zero nomes so num lado | **passou** |
| degrau 3 reproduz `RES-T-120` secao 3, por NOME | 13 / 13 / 11 | **13 / 13 / 11**, zero nomes so num lado | **passou** |
| colisao das 25 grades com o conjunto DEFINIDOR | nenhuma | **nenhuma** (25 grades, 21 instantes definidores) | **passou** |

As duas ancoras sao o que separa *"o eixo e constante"* de *"o instrumento esta quebrado"*.
As duas seguraram, e por isso os degraus novos podem ser lidos.

## 4. A CURVA — o resultado

`medicao.txt` secao 4. Por NOME de grade, nao por contagem.

| `k` | `F = 10^k` | grade | `POS_A` | `POS_Q` | intersecao |
|--:|--:|---|--:|--:|--:|
| 1 | 10 | 360.000 ms = 6 min | **14** | **14** | **12** |
| 2 | 100 | 36.000 ms = 36 s | **13** | **13** | **11** |
| 3 | 1.000 | 3.600 ms = 3,6 s | **13** | **13** | **11** |
| 4 | 10.000 | 360 ms = 0,36 s | **13** | **13** | **11** |
| 6 | 1.000.000 | 3,6 ms | **13** | **13** | **11** |

E os nomes, que sao o que o criterio mede:

- `POS_A`, degraus 2 a 6: `S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S22`
  — o degrau 1 tinha estas 13 **mais `G3`**;
- `POS_Q`, degraus 2 a 6: `G3, S1, S6, S7, S8, S11, S12, S13, S14, S15, S16, S17, S22`
  — o degrau 1 tinha estas 13 **mais `S5`**;
- intersecao, degraus 2 a 6: `S6, S7, S8, S11, S12, S13, S14, S15, S16, S17, S22`
  — o degrau 1 tinha estas 11 **mais `G3`**.

**Diferenca por nome entre cada degrau e o degrau 3: VAZIO, VAZIO, VAZIO, nos degraus 2, 4 e
6, nos tres conjuntos.** Toda a mudanca do eixo acontece entre o degrau 1 e o degrau 2, e ela
e a mesma que `T-120` ja tinha visto entre 1 e 3: `G3` sai de `POS_A`, `S5` sai de `POS_Q`,
`G3` sai da intersecao.

A leitura (b) de `POS_Q` (`C1` + guarda) da os mesmos 13 nomes nos degraus 2 a 6 e os mesmos
14 no degrau 1 — nao separa nada aqui.

## 5. O CRITERIO DE MORTE DISPAROU

`medicao.txt` secao 5.

A leitura foi **fixada na montagem, antes de qualquer numero** (`instrucoes.md` secao 4),
porque o `criterio_de_morte` como escrito se contradiz — o antecedente diz *"os cinco
degraus"* e o consequente diz *"acima de 1 casa"*, e sob a leitura literal-cinco o criterio
**nao podia disparar**, ja que o degrau 1 difere de `13/13/11` por construcao. A leitura
fixada, que e a unica sob a qual existe criterio, corre sobre os degraus **acima de 1 casa**;
com o degrau 3 coincidindo por definicao, o conteudo vivo sao os degraus **2, 4 e 6**.

| `k` | `POS_A` == as 13 | `POS_Q` == as 13 | intersecao == as 11 | degrau constante |
|--:|:-:|:-:|:-:|:-:|
| 2 | SIM | SIM | SIM | **SIM** |
| 4 | SIM | SIM | SIM | **SIM** |
| 6 | SIM | SIM | SIM | **SIM** |

**O criterio de morte DISPARA.** A resolucao nao tem curva nenhuma, ao nivel dos conjuntos
publicados, acima de 1 casa; `T-120` ja tinha medido tudo que havia nesse eixo.

**A hipotese do pre-registro foi APOIADA e a tarefa FALHOU, e as duas coisas sao o mesmo
numero.** Isso estava declarado na secao 3 do pre-registro.

`RC-T-120` achado 3 vale igual aqui, e eu o repito contra o meu proprio criterio: as tres
condicoes **nao** sao tres graus de liberdade. A intersecao e funcao dos outros dois e as
mesmas trocas de argmax movem os tres. Sao **dois**.

**Eu nao transiciono a tarefa para `falhou`.** A entrega vai para `resultado_entregue` e a
transicao terminal com `--por-criterio-de-morte` e do `revisor-critico`. Resultado negativo
tambem passa por revisao.

## 6. O RESULTADO NULO TEM PODER? — a medicao que decide isso

Esta e a secao que `RC-T-120` achado 2 / `OP-505` tornou obrigatoria, e sem ela um resultado
constante e ambiguo entre *"a resolucao nao decide"* e *"o deslocamento nunca alcancou margem
nenhuma"*.

### 6.1 O dado MUDOU em todos os degraus — o eixo nao e constante por falta de movimento

`medicao.txt` secao 8. Celulas de `s`: 25 grades x 7 `W` x instantes = **1.029**, das quais
**125** sao nulas em toda passagem e **904** tem valor.

| `k` | celulas identicas ao degrau 1 | diferentes | desvio min | mediana | p95 | max |
|--:|--:|--:|--:|--:|--:|--:|
| 2 | 182 | **722** | 0,000000% | 0,185529% | 2,564103% | **25,000000%** |
| 3 | 0 | **904** | 0,003597% | 0,214746% | 2,979903% | 20,481928% |
| 4 | 0 | **904** | 0,002857% | 0,207573% | 2,965404% | 20,481928% |
| 6 | 0 | **904** | 0,003049% | 0,208864% | 2,963354% | 20,499349% |

A linha do degrau 3 reproduz `RES-T-120` secao 5.1 (1.029 celulas, 125 nulas, 904 com valor,
`0` identicas, mediana `0,002147`) **por medicao propria**.

E os degraus nao sao copias uns dos outros: o degrau 2 difere do degrau 3 em **831** celulas,
o degrau 4 difere do 3 em **757**, e o degrau 6 difere do 3 em **904** — todas as que tem
valor (`medicao.txt` secao 8.1). **O dado continua se movendo em todo o eixo; os conjuntos e
que nao.** Esta e a diferenca entre um nulo com poder e um nulo vazio.

### 6.2 Quantos argmax estavam ao ALCANCE, e quantos se moveram

`medicao.txt` secoes 9.1 e 9.2. Margem relativa `(1o - 2o) / 1o` na forma CHEIA da
estatistica, 25 grades x 2 estatisticas = **50 pares**, todos com segundo colocado definido.

Reproducao do degrau 1 contra `RC-T-120` achado 2, que o pre-registro (`P-MARG`) exigiu:

| limiar | medido de 50 | `RC-T-120` publica | confere |
|---|--:|--:|:-:|
| `0,21%` (mediana do deslocamento 1→3) | **1** | 1 | SIM |
| `2,98%` (p95 do deslocamento 1→3) | **3** | 3 | SIM |
| `20,5%` (deslocamento maximo 1→3) | **12** | 12 | SIM |

E a exposicao contra a consequencia, por degrau:

| `k` | pares expostos ao p95 do proprio deslocamento | desses, trocaram | trocas no total dos 50 | trocas que mudaram o status sob `C1` |
|--:|--:|--:|--:|--:|
| 2 | 3 | **2** | **3** | 2 |
| 3 | 3 | **2** | 2 | 2 |
| 4 | 3 | **2** | 2 | 2 |
| 6 | 3 | **2** | 2 | 2 |

**Lido com o denominador certo: em todos os degraus, o deslocamento moveu 2 dos 3 argmax que
conseguia mover.** Nao e *"48 de 50 nao se moveram"*; e *"nas 3 grades onde a resolucao podia
decidir, ela decidiu em 2"*, e o terceiro par (`S2` sob `A`, margem `1,321%`) tem margem
MENOR que a de `S5` sob `Q` (`1,339%`), que trocou.

**Ressalva que herdo de `RC-T-120` e repito contra mim:** margem pequena e condicao
**necessaria** para a troca, **nao suficiente** para mudar `POS_A` ou `POS_Q` — a troca so
move a grade de conjunto se o novo argmax mudar de status sob `C1`. A coluna da direita mede
a consequencia, e por isso as duas colunas vao lado a lado.

## 7. ANOMALIA — reportada antes de interpretada (papel, secao 7)

**O que era esperado:** que o argmax de cada par fosse monotono no eixo da resolucao — que
uma vez trocado, ficasse trocado, porque cada degrau so refina o anterior.

**O que foi observado** (`medicao.txt` secoes 9.3 e 16): o argmax de `A` na grade `S16` vale
`2` no degrau 1, **`3` no degrau 2**, e **volta a `2`** nos degraus 3, 4 e 6.

**Por que e estranho:** e uma troca **nao monotona**. O degrau 2 tem **3** trocas de argmax
contra o degrau 1; os degraus 3, 4 e 6 tem **2**. A terceira troca aparece e desaparece. O
mesmo aparece na contagem `argmax_Q == argmax_A`, que vale `20` em todos os degraus **menos**
no 2, onde vale `19` (`medicao.txt` secao 14). O deslocamento maximo tambem nao e monotono:
`25,000%` no degrau 2 contra `20,482%` no degrau 3.

**Por que ela nao muda o veredito:** `S16` tem `admissiveis {5, 7, 10}`, entao tanto `W = 2`
quanto `W = 3` sao reprovados por `C1`. `S16` esta em `POS_A` nos cinco degraus de qualquer
maneira. A troca tem **exposicao e nenhuma consequencia** — e por isso ela nao aparece em
conjunto nenhum.

**O teste que distingue bug de fenomeno:** a margem de `S16` sob `A` e `18,672%` no degrau 1,
cai para **`1,571%`** no degrau 2, e sobe para `6,961%`, `6,863%` e `6,835%` nos degraus 3, 4
e 6. O par passa perto do empate exatamente no degrau 2 e se afasta depois; nao ha
descontinuidade, ha uma margem que encolhe e volta a crescer conforme os valores se
aproximam do limite. Isso e **fenomeno da grade de arredondamento**, nao bug: o degrau 2
(grade de `36 s`) e grosso o bastante para colar dois valores que os degraus finos separam.

**Consequencia declarada:** a frase *"a resolucao nao tem curva nenhuma acima de 1 casa"* — o
consequente do proprio `criterio_de_morte` — e **verdadeira ao nivel dos conjuntos publicados
e falsa ao nivel do argmax**. A linhagem inteira publica so o primeiro nivel. Isso virou
proposta de oportunidade (`propostas.md`, segunda).

## 8. Os controles herdados, todos rodados

`medicao.txt` secoes 6, 7, 10, 11, 12, 14 e 15.

| controle | predicao do pre-registro | medido | veredito |
|---|---|---|---|
| **`M2`** — troca de gargalo contra o degrau 1, por degrau | 0 instantes em todos | **0 de 147** instantes em `k` = 1, 2, 3, 4, 6 e no proxy `k = 12` | **P-M2 apoiada.** M2 nao ocorreu: nenhum numero desta tarefa mistura `M1` com `M2`, e o controle `(fatorS = 10^k, fatorOrdem = 10)` nao precisou ser rodado |
| **`C1` invariante** — `admissiveis` por degrau | identico nas 25 | **0 grades** com `admissiveis` diferente do degrau 1, em todos os degraus | **P-C1 apoiada.** O que se moveu e atribuivel so ao argmax |
| **`N1`** — nulo por permutacao de rotulo, 200 seeds, por degrau | `theta` medio move < 0,01 | `theta` medio `0,2544` / `0,2532` / `0,2536` / `0,2536` / `0,2536`; sigma `0,1830`..`0,1824`; min `0,000`, max `0,585`. Maior movimento contra o degrau 1: **`0,0012`** | **P-N1 apoiada.** O proprio nulo nao e sensivel a resolucao |
| **bordas** — `Q = Infinity` (`p25 = 0`) | continua sem uso | **0 pares** em todos os cinco degraus e no proxy. `Q` nulo (`m = 0`): 8 pares em 5 grades, identico nos seis | **P-INF apoiada** |
| **saturadas sob `C1`** | `G1, S18, S19, S20, S21` | as mesmas 5, em todos os degraus | confere com `RES-T-116` secao 3 |
| **conferencia dedutiva** — `S19`/`S20` em `POS_Q` | nunca | **nao**, nos cinco degraus | passou |
| **grade primaria como diferenca no degrau 6** | 68 invariantes identicas, 14 livres | **68 iguais, 0 diferentes**; livres: 5 iguais, 9 diferentes | passou: `n`, cobertura, `m`, `medN`, `C1` e estados nao dependem de `horas()`, e `A`/`Q` dependem |
| **forma do admissivel** | contiguo e sufixo, 25 de 25 | 25/25 contiguo e 25/25 sufixo, em todos os degraus | conferencia, nao achado (`RES-T-116` secao 4 e ENTRADA fixa) |

**Divergencia contra o meu proprio parecer, registrada como o pre-registro mandou.** As tres
CONTAGENS de `RC-T-120` achado 2 reproduzem exatas, e `G3` sob `A` da `0,000%` como
publicado. Tres valores divergem na terceira casa: `S2` sob `A` — publicado `1,320%`, medido
`1,321%`; `S5` sob `Q` — publicado `1,341%`, medido `1,339%`; e o topo da faixa dos outros 47
— publicado `99,6%`, medido `99,517%`. A leitura qualitativa do achado **nao cai** (`S2`
continua com margem menor que a de `S5`, que trocou), mas tres numeros publicados estao
errados no ultimo digito. Virou proposta de oportunidade (`propostas.md`, terceira).

### 8.1 O `delta` de `N1` — recuo obrigatorio (`RC-T-116` achado 2)

O `delta` medio (real menos `theta`) vale `0,3056` no degrau 1 e `0,2664`–`0,2668` nos
demais. **Ele NAO discrimina** entre *`C1` interage com a selecao* e *a regua quebra onde `C1`
corta*, porque `N1` destroi a associacao entre `W` e `s` que e justamente o artefato de
`horas()`. Quem separa as duas leituras nesta tarefa e a **variavel manipulada** — o degrau —,
nao o nulo. Registro isso porque `RC-T-116` obriga e porque continua verdadeiro.

Ressalva adicional (`RC-T-107` achado 1, `RC-T-114` achado 2): as 25 grades **nao sao
independentes**; `S1`..`S22` sao janelas deslizantes de `G3` com 4 de 5 instantes comuns as
vizinhas. Cinco grades sao nao informativas sob `N1` em todos os degraus (`G1`, `S18`, `S19`,
`S20`, `S21`).

## 9. EPISODIOS, nao janelas

`medicao.txt` secao 12. **Convencao declarada** (pre-registro secao 9, e a que o `episodios()`
herdado implementa): um episodio e um bloco maximal de indices `S` **consecutivos**; `G1`,
`G2` e `G3` contam como episodios proprios; `G3` e **absorvido** quando ha ao menos um bloco
`S`, porque `G3` contem todas as janelas `S`.

| `k` | `POS_A` | `POS_Q` | intersecao |
|--:|---|---|---|
| 1 | 14 janelas / **2** episodios | 14 / **4** | 12 / **3** |
| 2, 3, 4, 6 | 13 janelas / **2** episodios | 13 / **4** | 11 / **3** |

`OP-503` mede que `RES-T-118` e `RES-T-120` contam a MESMA intersecao de 12 janelas como `2` e
como `3` episodios, por duas convencoes nao declaradas. **Nao corrijo nenhuma das duas** — nao
e desta tarefa. Declaro a minha e reporto sempre o par (janelas, episodios).

## 10. `OP-504` NAO foi decidida, e digo isso em vez de deixar implicito

`RES-T-120` secao 5.5 registra que a borda `Q = Infinity` ficou sem uso nas duas resolucoes
de la, e que por isso a medicao **nao decide** a proposta 3 de `PROP-T-118` (*"resolucao mais
fina torna `p25 = 0` MAIS provavel"*). Medido agora em cinco degraus mais o proxy: a borda
ocorre **`0` vezes em todos os seis**.

**Isto nao resolve `OP-504`, e eu nao a declaro resolvida por ausencia.** Ausencia em seis
resolucoes nao prova impossibilidade. O que o resultado adiciona e que o **eixo da resolucao
esta esgotado** como caminho para decidir `OP-504`: quem quiser decidi-la precisa de outro
eixo, nao de mais casas decimais. Registrado como proposta de oportunidade
(`propostas.md`, quarta).

## 11. Diagnostico opcional — o degrau 6 ja tinha convergido

`medicao.txt` secao 13. `instrucoes.md` secao 3.2 corrigiu o `objetivo` num ponto de fato, e
a correcao vale: *"6 casas e o limite do dado"* e **falso**. A grade de 6 casas e `3,6 ms`, a
granularidade da entrada e `1 ms`, e a serie `s` e mais fina ainda (media de `n` duracoes
inteiras, um racional de denominador `n`). Em 6 casas ha arredondamento residual de ate
`+-1,8 ms`. **6 casas e o ponto mais fino PRE-REGISTRADO, nao o limite do dado.**

Eu **nao** implementei a identidade literal, e digo por que: trocar `Math.round` por
identidade exige editar `horasS`, que esta no bloco herdado, e `instrucoes.md` secao 3 proibe
toca-lo. No lugar dela rodei, declarado no pre-registro secao 7 **antes de medir**, um
**proxy**: `k = 12`, grade de `3,6` nanossegundos, seis ordens de grandeza abaixo da
granularidade de `1 ms` da entrada. **E uma grade finita, nao a identidade**, e eu o chamo de
proxy porque e o que ele e.

| conjunto | `k = 6` | proxy `k = 12` | coincidem por NOME |
|---|--:|--:|:-:|
| `POS_A` | 13 | 13 | **SIM** |
| `POS_Q` | 13 | 13 | **SIM** |
| intersecao | 11 | 11 | **SIM** |

**A curva ja tinha convergido quando o eixo pre-registrado acabou.** O degrau 6 nao era o fim
por sorte de recorte.

## 12. Classificacao

**Estado de execucao: `falhou`.** O criterio de morte pre-registrado disparou: os degraus 2, 4
e 6 deram, os tres, exatamente os mesmos nomes do degrau 3.

**Rigor alcancado: `R2`.**

`falhou` aqui significa o que o papel diz e nada mais: a execucao mediu o que prometia e o
efeito nao estava la. **Nao e `erro`** — o ground truth de 82 celulas passou, as duas ancoras
reproduziram, e nenhuma conferencia dedutiva quebrou. O programa fez o que devia; o eixo e que
e constante.

E a hipotese do executor foi **apoiada** pelo mesmo numero que matou a tarefa. As duas coisas
sao compativeis e estavam declaradas antes.

## 13. Limitacoes e o que ficou fora

- **os dois BLOQUEANTES da secao 0.1**: nada aqui confirma `C1`, `C3` ou o piso `10`;
- **conflito de ator da secao 0.2**: uma unica cabeca montou, julgou a mae e executou;
- **as 25 grades nao sao independentes**: `S1`..`S22` sao janelas deslizantes de `G3`;
- **um corpus so**: 114 tarefas, uma fila, uma janela de tempo. Nada aqui generaliza para
  outra fila;
- **o degrau 5 e o degrau 7 nao entram**: `k = 5` nao foi pre-registrado, e `k = 7` — o
  primeiro cuja grade (`0,36 ms`) desce abaixo da granularidade de `1 ms` — tambem nao.
  Alargar a varredura depois de aceitar e o que o papel secao 10 proibe;
- **o piso de `C1` ficou fixo em 10**: varre-lo era `T-119`, `bloqueada`, e a variavel e
  ortogonal a esta;
- **o proxy `k = 12` nao e a identidade**, e o digo em toda mencao;
- **`T-115` e `T-117`** perturbaram `s` por **ruido aleatorio** na escala do arredondamento;
  isto aqui e **desquantizacao deterministica** — especies diferentes. `RES-T-115`, `RC-T-115`
  e `T-117` estao FORA do bundle e **nao cito numero nenhum deles**;
- **a contagem de trocas de argmax e sempre contra o degrau 1**, nunca entre degraus vizinhos,
  porque era isso que o criterio pedia. Por construcao ela nao ve movimento entre vizinhos —
  que e exatamente onde `S16` se moveu e voltou. Virou proposta de tarefa.

## 14. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim.**

**A estrutura abstrata:** *quando o resultado publicado de um eixo varrido e a pertinencia a
um CONJUNTO produzido por um filtro, e nao a estatistica bruta, um resultado constante e
ambiguo por construcao — o filtro absorve movimento real da estatistica sem deixar rastro no
conjunto. Medir so a saida filtrada faz um nulo parecer forte quando ele pode ser apenas
cego.* O antidoto e publicar, lado a lado, tres coisas: quanto o dado se moveu (deslocamento),
quantos candidatos estavam ao alcance desse movimento (margem, a exposicao) e quantos
efetivamente cruzaram o filtro (a consequencia). Esta tarefa mediu as tres e por isso pode
dizer que o nulo tem poder; `S16` e o caso que mostra a diferenca entre exposicao e
consequencia dentro do mesmo dado.

**Frentes candidatas:**

1. **a varredura do piso de `C1`** (era `T-119`, `bloqueada`). E a frente mais proxima e a
   mais exposta: la o filtro E a variavel manipulada, entao "o conjunto nao mudou" tem uma
   segunda leitura ainda mais barata que aqui;
2. **qualquer portao deste repositorio que publique um veredito de pertinencia** — um gate que
   diz "N artefatos passaram" sem publicar a distancia de cada um ate a barra tem a mesma
   anatomia. `medicao.txt` secao 9.2 e o formato: exposicao ao lado da consequencia.

**Custo real de testar:** na frente 1, uma tarefa de replay com o mesmo instrumento e o mesmo
corpus congelado, com o piso como parametro — a mesma ordem de custo desta (execucao abaixo de
1 segundo, nenhum dado novo). Na frente 2, o custo e maior e nao e de execucao: exige que cada
portao passe a computar a margem de cada item ate a barra, o que e mudanca de implementacao em
codigo vivo, de outra tarefa e de outro papel.

**Risco de falsa analogia:** alto na frente 2 e moderado na 1. Aqui o filtro (`C1`) e
**independente** da variavel manipulada (a resolucao de `horas()`), e foi medido que
`admissiveis` nao muda em nenhuma das 25 grades em nenhum degrau — e isso que autoriza dizer
que o que se moveu foi so o argmax. Num portao onde o filtro e a variavel, ou onde os dois se
correlacionam, a decomposicao exposicao/consequencia **nao se separa**, e transportar a
receita sem essa conferencia produziria exatamente a confianca falsa que ela existe para
evitar. **Transferencia gera hipotese, nao prova.**
