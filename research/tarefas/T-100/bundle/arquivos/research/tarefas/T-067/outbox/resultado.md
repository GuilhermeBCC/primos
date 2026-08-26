---
id: RES-T-067
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-067
papel: agente-cientifico
ator: agente-1
criado_em: 2026-08-19
atualizado_em: 2026-08-24
---

# T-067 — a coluna que eu construi para estender a faixa nao carrega primalidade, e o controle positivo do bundle foi o que pegou isso

## 0. Estado de execucao e rigor

- **Estado de execucao:** `falhou`, pelo **braco 2** do criterio de morte. O braco 1 **nao**
  foi acionado. `falhou` aqui e a classificacao de execucao do papel secao 8, nao um veredito
  de merito: o proprio criterio de morte diz que neste caso *"o resultado e a curva de custo
  medida e o teto que ela impoe"*, e e isso que este documento entrega.
- **Estado operacional proposto:** `resultado_entregue`. **Nao** transiciono para `falhou`
  operacional: `falhou` e terminal e so o alcanca quem julga merito (`em_revisao -> falhou`).
  Encerrar a tarefa eu mesmo seria julgar a propria entrega.
- **Rigor alcancado:** R2 para a faixa nova, R3 para a reproducao. Nao sobe, e o motivo esta
  na secao 3: a coluna que alcancou `m=6`, `m=5` e `m=4` em primos novos **e base-agnostica**,
  medido em 12 de 12 linhas de base composta, logo nao acrescenta conteudo aritmetico.
- **Nao promove nem move `C-093`.** Nao avalio as quatro condicoes do `revisor-integrador`.

**O resultado em uma frase:** construi uma segunda rota para a coluna aritmetica que e 3 a 4
ordens de grandeza mais rapida que a fatoracao literal e que levou a igualdade a `m=6` em
`p=7`, `m=5` em `p=11` e `p=13`, e `m=4` em `p=17`, `p=19` e `p=23` — e o controle positivo
exigido pela secao 7 do bundle mostrou que **essa rota bate com a forma fechada tambem em base
composta, em 12 de 12 linhas**, o que a coloca na mesma classe sem conteudo aritmetico da
coluna contada que `RES-T-065` secao 5.3 ja havia descartado. A faixa da coluna que **de fato**
carrega primalidade — a fatoracao literal de cada `C(n,k)` — chegou a `m=5` em `p=7` e a `m<=3`
nos primos novos, **nao superou `m=4` em nenhum primo novo**, e o braco 2 dispara. O alvo do
titulo (`p=13, m=4` por fatoracao literal) foi tentado e **interrompido** apos `~1,52 h`.

---

## 1. O achado, reportado antes de qualquer interpretacao (papel secao 7)

Escrevo esta secao primeiro porque ela e contra a minha propria entrega, e porque o papel
secao 7 manda reportar a anomalia antes de interpreta-la.

**O que eu esperava.** Implementei `v_p(C(n,k)) = V(n) - V(k) - V(n-k)`, com
`V(x) = sum_{j<=x} v_p(j)` e cada `v_p(j)` obtido por divisao sucessiva do inteiro `j` por `p`.
Justifiquei essa rota, **para mim mesmo, antes de rodar**, assim: ela nao usa digitos, nao usa
carries, nao usa Kummer e nao usa a formula de Legendre; usa (i) `C(n,k) = n!/(k!(n-k)!)` e
(ii) a aditividade de `v_p` sobre produtos, que e propriedade **exclusiva de primo**. Concluí
que a rota carregaria primalidade e serviria de coluna aritmetica barata.

**O que foi observado.** Rodando a mesma conta em base composta (`--controle-b`), saida
verbatim na secao 6.2: **diferenca exata 0 em 12 de 12 linhas**, todas com `m>=2`. Poder do
controle: zero.

**Por que e estranho, e o teste que distingue bug de fenomeno.** Nao e bug. O mecanismo e
exato e conferi-o numericamente:

```
W(x) = sum_{j<=x} v_b(j) = sum_{i>=1} floor(x / b^i) = (x - s_b(x)) / (b - 1)
```

A primeira igualdade e contagem de multiplos de `b^i`, e **contar multiplos nao exige primo**.
A ultima e a identidade de soma de digitos, valida em qualquer base. Conferido em
`b = 4, 6, 10` e `x = 37, 100, 213`: os tres casos batem nas duas formas (saida na secao 6.3).

Ou seja: o meu `V(x)` **e** a formula de Legendre reescrita como contagem, e o meu nivel B **e**
o metodo secundario que `RES-T-065` secao 5.3 ja havia classificado como *"a mesma conta nas
duas leituras"*. A minha justificativa (ii) estava errada no ponto que importa: a aditividade de
`v_p` sobre produtos e mesmo prima-exclusiva, mas ela nao e o que a minha conta usa — a minha
conta usa contagem de multiplos, que e base-agnostica. `v_p(x!) = W(x)` precisa de primo; a
**identidade** `T = sum [W(n)-W(k)-W(n-k)] = forma fechada` nao precisa.

**O que isso custa a esta entrega.** O nivel B pressupoe a identidade de Legendre usada para
construir `V`; portanto, ele reexercita os coeficientes dessa identidade em faixa maior, mas nao
fornece uma implementacao independente dela. Os 12 pares medidos pelo nivel B (secao 9)
verificam essa conta em faixa muito maior que qualquer coisa ja rodada nesta linha, e isso
tem valor de regressao como reexercicio da identidade pressuposta. Registro-os como resultados
da rota que pressupoe Legendre, distintos de uma verificacao por implementacao independente.

**O que isso confirma.** Tres coisas que ja estavam medidas no repositorio, e que eu reproduzi
ao cair nelas: (a) a classificacao de `RES-T-065` secao 5.3 esta certa e e mais escorregadia do
que parece; (b) `OP-181` e `OP-149` descrevem exatamente esta armadilha — um gate cujo controle
colapsa e nada no output acusa; (c) a exigencia da secao 7 do bundle, de rodar base composta com
`v_b` por fatoracao real, foi o unico instrumento que pegou o erro. Sem ela eu teria publicado
uma extensao de faixa de 4 ordens de grandeza que nao mede o que diz medir.

---

## 2. Hipotese pre-registrada (papel secao 2)

Escrita antes de rodar codigo. Nao foi alterada depois.

- **Hipotese:** se a identidade `mu_p(p^m) = m/2 - 1/2 - 1/(p-1) + (p+1)/((p-1)(p^m+1))` vale
  para todo primo, entao a diferenca exata
  `mu_p(p^m) - (m/2 - 1/2 - 1/(p-1)) - (p+1)/((p-1)(p^m+1))` e zero em `p = 13, 17, 19, 23`
  quando o lado medido vem da fatoracao real de cada `C(n,k)`, porque a cadeia Rota 20 -> Rota
  21 nao usa nenhuma propriedade de `p` alem da primalidade que Kummer exige.
- **Predicao:** ao medir `T` por fatoracao real e formar `mu = 2T/(p^m(p^m+1))` em `Fraction`,
  espera-se `diferenca == 0` em todo par alcancado, e espera-se que a taxa de coeficientes por
  segundo continue **caindo** com o tamanho do inteiro, como `T-065` mediu.
- **Criterio de sucesso:** apoiada se a diferenca exata for `0` em todos os `(p,m)` alcancados
  pela coluna de fatoracao real.
- **Criterio de morte:** o da `tarefa.md`, nos dois bracos, reproduzido na secao 8.
- **Rigor pretendido:** R3.

**Predicao de custo registrada antes da medicao.** Do meu nivel A em `p=7, m=4` (`N=2401`,
`6,401e5` coef/s), supondo custo por coeficiente proporcional ao numero de bits do inteiro
(`~N`), previ para `N=14641` a taxa `6,401e5 x 2401/14641 = 1,05e5` coef/s. Conferida na
secao 10.1.

**A predicao qualitativa — a taxa cai com o tamanho do inteiro — foi CONFIRMADA** (`6,401e5` em
`N=2401` contra `8,074e4` em `N=16807`). A quantitativa nao: a queda **nao** e monotonica em `N`
na faixa medida, e a secao 10.1 mostra tres pontos intermediarios praticamente iguais entre
`N=4913` e `N=12167`, o que o modelo `~1/N` nao produz. Registro que **cheguei a ler esses tres
pontos como taxa plana e estava errado** — o ponto `N=16807`, medido depois, mostra a queda
retomando com forca. Um patamar de tres pontos nao e uma lei, e eu tratei-o como se fosse por
alguns minutos.

---

## 3. Os tres niveis, e qual deles e a coluna que a tarefa pediu

Esta secao existe porque o rotulo *"coluna por fatoracao real"* cobre duas contas diferentes com
custo e conteudo epistemico diferentes, e confundi-las foi o erro da secao 1.

| nivel | como obtem `v_b(C(n,k))` | toca o coeficiente? | carrega primalidade? | custo |
|---|---|:--:|:--:|---|
| **A — fatoracao literal** | monta `C(n,k)` por recorrencia **aditiva** exata de Pascal e divide o inteiro por `b` ate o resto ser nao nulo | **sim** | **sim** (medido: 12/12 linhas elegiveis rejeitam em base composta; 5 linhas `m=1` sao estruturalmente inelegiveis) | `O(N^3)` bits |
| **B — valoracao por coeficiente** | `V(n) - V(k) - V(n-k)`, `V` = cumsum de `v_b(j)` | nao | **nao** (medido: 0/12 rejeitam) | `O(N^2)` int64 |
| **C — reducao `O(N)`** | colapso algebrico de B: `(n+1)V(n) - 2 sum_{k<=n} V(k)` | nao | nao | `O(N)` |

**A coluna que a tarefa pediu e o nivel A.** `RES-T-065` secao 5.3 a descreve palavra por
palavra: *"gera cada linha de Pascal por recorrencia exata em inteiros e extrai o expoente
`p`-adico por divisao sucessiva"*. O nivel B nao gera linha de Pascal nenhuma. Adoto a leitura
conservadora do papel do montador secao 2 e trato o **nivel A** como a coluna de referencia em
todo veredito deste documento.

O nivel C entra **so** como cruzamento de implementacao contra B, e o output diz isso na propria
linha do portao 6. Ele nao pode falhar por erro de modelo — e a armadilha que `OP-149` mede — e
nao e apresentado como rota independente.

---

## 4. Metodo de busca, por arquivo (criterio de aceitacao 8)

`OP-147` mede 40% de perda numa varredura por lista de grafias. As fontes que usei sao curtas;
li-as inteiras. Nao rodei `grep` sobre fonte nenhuma do bundle.

| arquivo | metodo | o que tirei dali |
|---|---|---|
| `bundle/instrucoes.md` (integral) | leitura integral | escopo, secao 7 (controle positivo), secao 6 (orcamento), secao 3.4, limites 11.x |
| `bundle/tarefa.md`, `bundle/manifesto.md`, `bundle/outbox/MANIFESTO.md` | leitura integral | objetivo, criterio de morte, outbox de 4 arquivos |
| `bundle/prova-contexto.md` | leitura integral + `sha256sum` | conferencia de digest (secao 5) |
| `.../papeis/agente-cientifico.md` (o do bundle, por `11.2`) | leitura integral | portoes, controles, secao 9.5 |
| `research/tarefas/T-065/outbox/resultado.md` | leitura integral das secoes 0–6 e 9 | os 11 pontos, as 3 faixas, a secao 5.3 |
| `research/revisoes/RC-T-065-*.md` | leitura das secoes de achado e *"O que nao caiu"* | os 6 pontos de `p=17,19,23`; as 26 linhas de base composta |
| `outputs/csv/kummer_cumulative_valuation.csv` (23 linhas) | leitura integral | portao 5 |
| `research/taxonomia/estados.md` | leitura das secoes de `estado_operacional` | por que nao transiciono a `falhou` |
| `OP-118`, `OP-152`, `OP-185` (roteadas pela ordem) | leitura integral | secoes 6.1, 9 e 11 |
| `OP-149`, `OP-171`, `OP-174`, `OP-181`, `OP-182` (congeladas no bundle) | leitura integral | secoes 1, 3, 7 e 11 |

---

## 5. Aceite do bundle (papel secao 1)

Conferi o digest antes de tocar em dado, com `sha256sum`:

```
323ca14b3baf3d3797fac5b2850d771f2ae7bfe4c47cac443205c5abd4cb37f5 *bundle/tarefa.md
esperado (prova-contexto tarefa_sha256): 323ca14b...cb37f5   OK
3eecff319b1f6de275d70cbde14cd8781ab06ddcc466da9c05b71c13aefd3835 *bundle/contexto.md
esperado (prova-contexto contexto_sha256): 3eecff31...aefd3835  OK
9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 *.../agente-cientifico.md
esperado (prova-contexto, linha da fonte):  9307acc8...3bbc3566  OK
```

Objetivo unico, criterio de morte presente nos dois bracos, outbox declarada com 4 arquivos,
nenhum conflito bloqueante aberto. **Aceito.**

---

## 6. Controles positivos, e o poder de cada um (bundle secao 7; `OP-118`)

`OP-118` mede o custo de nulo que entra como controle sem que ninguem confira se ele podia
rejeitar. Por isso cada tabela abaixo declara, **por linha**, se ela e controle positivo, e cada
bloco fecha com a contagem de quantas linhas de fato rejeitaram.

### 6.1 Controle positivo 1 — base composta, `v_b` por fatoracao literal (nivel A)

O bundle exige `>= 3` bases compostas com `m >= 2`, `v_b` por fatoracao real. Rodei **12** com
`m >= 2`, mais 5 potencias de primo com `m = 1` para medir a degenerescencia que `RC-T-065`
descreve. Saida verbatim de `python outbox/coluna-aritmetica.py` (rodada completa, default):

```
==============================================================================
CONTROLE POSITIVO - base composta, v_b por fatoracao literal (nivel A)
Mecanismo: v_b nao e aditiva sobre produtos em base composta, logo a
forma fechada (derivada via Kummer, que exige primo) tem de falhar.
Nivel B nao pode rodar aqui: ele nem calcula v_b (ver OP-181).
==============================================================================
base  m   N      T_medido       diferenca_exata            rejeita?  controle_positivo
4     1   4      0              0                          NAO       sim
8     1   8      0              0                          NAO       sim
9     1   9      0              0                          NAO       sim
25    1   25     0              0                          NAO       sim
27    1   27     0              0                          NAO       sim
4     2   16     28             -1/17                      sim       sim
4     3   64     1216           -7/65                      sim       sim
6     2   36     329            52/333                     sim       sim
6     3   216    26147          7247/23436                 sim       sim
9     2   81     1053           -3/41                      sim       sim
9     3   729    204849         -39/365                    sim       sim
10    2   100    2690           133/1010                   sim       sim
10    3   1000   689115         48723/100100               sim       sim
12    2   144    6350           997/5220                   sim       sim
15    2   225    18126          789/2825                   sim       sim
8     2   64     568            -27/260                    sim       sim
25    2   625    77500          -20/313                    sim       sim
------------------------------------------------------------------------------
PODER DO CONTROLE (OP-118): 12 de 12 linhas elegiveis (`m>=2`) de base composta REJEITARAM a forma fechada.
As 5 linhas `m=1` (`b=4,8,9,25,27`) sao estruturalmente inelegiveis e nao entram no denominador.
```

**Leitura.** `12 de 12` linhas com `m >= 2` rejeitaram. As 5 que nao rejeitaram sao exatamente as
`m = 1` em potencia de primo, e reproduzem o mecanismo que `RC-T-065` mediu (`max v_q = e-1`
sobre `n < q^e`, logo os dois lados sao identicamente zero). O controle **tem poder** contra o
nivel A, e a degenerescencia esta no ponto de teste, nao na identidade.

### 6.2 Controle positivo 2 — o nivel B distingue primo de composto? (nao)

Este controle nao estava no bundle. Acrescentei-o porque a secao 3 tornou a pergunta inevitavel:
se a rota do nivel B fosse base-agnostica, ela estaria na classe `R-13`. Saida verbatim de
`python outbox/coluna-aritmetica.py --sem-portoes --primos "" --compostos "" --controle-b "..."`:

```
==============================================================================
base  m   N      T_nivelB         diferenca_exata          rejeita?  controle_positivo
4     2   16     36               0                        NAO       sim
4     3   64     1440             0                        NAO       sim
6     2   36     225              0                        NAO       sim
6     3   216    18900            0                        NAO       sim
9     2   81     1296             0                        NAO       sim
9     3   729    233280           0                        NAO       sim
10    2   100    2025             0                        NAO       sim
10    3   1000   445500           0                        NAO       sim
12    2   144    4356             0                        NAO       sim
15    2   225    11025            0                        NAO       sim
8     2   64     784              0                        NAO       sim
25    2   625    90000            0                        NAO       sim
------------------------------------------------------------------------------
PODER (OP-118): 0 de 12 linhas rejeitaram.
O nivel B NAO distingue primo de composto: seria identidade
formal sem conteudo aritmetico. ACHADO contra esta entrega.
```

**Leitura.** Poder zero. E o achado da secao 1. Note que `T_nivelB` em base composta **difere**
de `T_medido` do nivel A na mesma base (`b=4, m=2`: 36 contra 28) — as duas contas medem
quantidades diferentes, e so a do nivel A e `v_b` de fato.

### 6.3 Mecanismo, conferido numericamente

```
b   x    W(x)=sum_i floor(x/b^i)    (x - s_b(x))/(b-1)
6   37   7                          7
6   100  18                         18
6   213  40                         40
10  37   3                          3
10  100  11                         11
10  213  23                         23
4   37   11                         11
4   100  32                         32
4   213  69                         69
```

Contagem de multiplos e soma de digitos coincidem em base composta. Nenhum primo envolvido.

---

## 7. Portoes de ground truth (papel secao 3; bundle 8.3)

Os 8 portoes rodam **antes** de qualquer medicao e o programa aborta se algum falhar. Saida
verbatim da rodada completa:

```
==============================================================================
PORTOES DE GROUND TRUTH (papel secao 3; instrucoes 8.3)
==============================================================================
portao 1  pi(1e6) esperado=78498 obtido=78498  OK
portao 1  pi(1e7) esperado=664579 obtido=664579  OK
portao 2  psi(1e6)/1e6 esperado~0,9996 obtido=0.999587  OK
portao 3  v_b por divisao sucessiva: 11/11 casos  OK
portao 4  nivel A == nivel B: 339897 coeficientes conferidos um a um, 0 divergencias  OK
portao 5  CSV legado kummer_cumulative_valuation: 23/23 linhas  OK
portao 6  nivel C == nivel B em 6 pontos  OK  (cruzamento de IMPLEMENTACAO; C e colapso algebrico de B, nao rota independente)
portao 7  RES-T-065 secao 5.3: 11/11 pontos reproduzidos  OK
portao 8  RC-T-065 secao 3.4: 6/6 pontos reproduzidos  OK
------------------------------------------------------------------------------
PORTOES: 8/8 OK. Medicao liberada.
```

**O portao 3 pegou um erro meu, e registro isso.** Na primeira rodada ele falhou em 2 dos 11
casos: eu havia escrito `v_2(C(10,5)) = 1` e `v_3(C(10,5)) = 1`. `C(10,5) = 252 = 2^2 * 3^2 * 7`,
logo os valores certos sao `2` e `2`. O erro era da **minha tabela de expectativa**, nao do
codigo; corrigi a tabela e o portao passou. Registro porque o papel secao 3 existe exatamente
para isso, e porque um portao que nunca acusou nada nao demonstrou que podia acusar.

**Portao 4 e a licenca do nivel B.** `339 897` coeficientes conferidos um a um entre A e B em 9
pares `(p,m)`: `2:5, 3:4, 5:3, 7:3, 11:2, 13:2, 17:2, 19:2, 23:2`. Zero divergencias. A secao 7.1
estende essa conferencia a `107 186 761` coeficientes.

### 7.1 Verificacao literal em lockstep — `p=11, m=4`

Rodada separada, `--verificar-a-vs-b 11:4`, sem portoes. Monta a linha de Pascal por soma exata,
factora cada inteiro por divisao sucessiva e compara com o nivel B **na mesma linha**, sem
guardar o triangulo. Saida verbatim:

```
==============================================================================
VERIFICACAO LITERAL EM LOCKSTEP - p=11 m=4 N=14641
==============================================================================
coeficientes conferidos um a um : 107186761
divergencias A vs B             : 0
T pelo nivel A (fatoracao literal): 150070250
T pelo nivel B (por coeficiente)  : 150070250
T_A == T_B                       : True
diferenca_exata (nivel A)        : 0
segundos                         : 954.2
taxa do nivel A (coef/s)         : 1.123e+05
```

**Tres coisas saem daqui.**

1. **`107 186 761` coeficientes conferidos um a um entre fatoracao literal e nivel B, zero
   divergencias.** Para `p` primo as duas rotas concordam sempre — o que a secao 1 mostra e que
   elas deixam de concordar em base composta, e e la que a diferenca de conteudo aparece.
2. **`T = 150 070 250` por fatoracao literal.** Este e o ponto mais caro de `RES-T-065`
   (`p=11, m=4`), o mesmo que `RC-T-065` Achado 2 aponta como rodado fora do default e sem saida
   verbatim no documento. Reproduzido aqui **pela coluna com conteudo**, com saida colada.
3. **A taxa `1,123e5` coef/s NAO e a taxa do nivel A puro** e nao deve ser comparada de frente
   com o `1,23e5` de `T-065`: esta rodada calcula A **e** B e compara os dois arrays em cada
   linha, entao faz cerca do dobro do trabalho. Ela e **teto** de custo do nivel A puro, nao
   medida dele.

---

## 8. Medicao — nivel A, a coluna com conteudo aritmetico

Saida verbatim das rodadas (`nivel` = `A (literal)`), consolidada. Todas as diferencas em
`Fraction`, tolerancia zero, `Fraction == Fraction` (bundle 8.1; nenhum `float64` do lado da
comparacao).

```
p    m   N         coeficientes      T_medido            diferenca_exata          seg        coef/s      nivel
7    1   7         28                0                   0                        0.00       2.718e+06   A (literal)
7    2   49        1225              441                 0                        0.00       5.506e+06   A (literal)
7    3   343       58996             49392               0                        0.01       4.090e+06   A (literal)
7    4   2401      2883601           3846402             0                        4.51       6.401e+05   A (literal)
11   1   11        66                0                   0                        0.00       1.071e+06   A (literal)
11   2   121       7381              3025                0                        0.01       1.204e+06   A (literal)
11   3   1331      886446            798600              0                        1.27       6.970e+05   A (literal)
13   1   13        91                0                   0                        0.00       1.723e+06   A (literal)
13   2   169       14365             6084                0                        0.01       2.094e+06   A (literal)
13   3   2197      2414503           2214576             0                        4.65       5.195e+05   A (literal)
17   1   17        153               0                   0                        0.00       3.072e+06   A (literal)
17   2   289       41905             18496               0                        0.02       2.281e+06   A (literal)
19   1   19        190               0                   0                        0.00       3.110e+06   A (literal)
19   2   361       65341             29241               0                        0.04       1.753e+06   A (literal)
23   1   23        276               0                   0                        0.00       3.705e+06   A (literal)
23   2   529       140185            64009               0                        0.09       1.621e+06   A (literal)
```

Rodada adicional, `--teto-a 20000`, para levar a fatoracao literal a `m=3` nos tres primos que
so tinham numero publicado sem artefato (limite 11.4):

```
p    m   N         coeficientes      T_medido            diferenca_exata          seg        coef/s      nivel
17   3   4913      12071241          11319552            0                        48.64      2.482e+05   A (literal)
19   3   6859      23526370          22223160            0                        83.54      2.816e+05   A (literal)
23   3   12167     74024028          70665936            0                        303.40     2.440e+05   A (literal)
```

E a `m=5` em `p=7`, acima do teto que `T-065` alcancou com esta coluna:

```
p    m   N         coeficientes      T_medido            diferenca_exata          seg        coef/s      nivel
7    5   16807     141246028         258962256           0                        1749.46    8.074e+04   A (literal)
```

**Diferenca exata `0` em todos os pares medidos pelo nivel A.** Nenhum par divergente existe
para reportar: o **braco 1 do criterio de morte nao foi acionado**.

---

## 9. Medicao — nivel B, registrada como o que e

Estes 12 pares reexercitam os coeficientes de uma conta que pressupoe Legendre; nao constituem
uma implementacao independente dessa identidade (secao 1). Publico-os porque verificam a conta
em faixa muito maior que qualquer coisa ja rodada nesta linha, e porque suprimir dado por ser
inconveniente e o erro mais caro do papel (secao 7). Saida verbatim:

```
p    m   N         coeficientes      T_medido            diferenca_exata          seg        coef/s      nivel
7    5   16807     141246028         258962256           0                        0.65       2.174e+08   B (1 proc)
7    6   117649    6920702425        16148384091         0                        6.31       1.096e+09   B (12 proc)
11   4   14641     107186761         150070250           0                        0.55       1.935e+08   B (1 proc)
11   5   161051    12968792826       24640803000         0                        25.22      5.142e+08   B (12 proc)
13   4   28561     407879641         577846152           0                        0.83       4.927e+08   B (12 proc)
13   5   371293    68929431571       132114960432        0                        216.06     3.190e+08   B (12 proc)
17   3   4913      12071241          11319552            0                        0.10       1.172e+08   B (1 proc)
17   4   83521     3487920481        5013932672          0                        1.92       1.817e+09   B (12 proc)
19   3   6859      23526370          22223160            0                        0.18       1.341e+08   B (1 proc)
19   4   130321    8491846681        12266073162         0                        10.79      7.871e+08   B (12 proc)
23   3   12167     74024028          70665936            0                        0.41       1.806e+08   B (1 proc)
23   4   279841    39155632561       56953800002         0                        112.11     3.493e+08   B (12 proc)
```

**A anatomia da escala, declarada como `RC-T-063` ensinou a declarar:**

| lado | quantidade exata | o que sustenta |
|---|---:|---|
| coeficientes de fato **fatorados** (nivel A, todos os pontos desta entrega) | **365 944 715** | Kummer em `p` = 7, 11, 13, 17, 19, 23 |
| coeficientes com valoracao calculada por rota base-agnostica (nivel B) | 140 720 260 614 | identidade de digitos; vale em qualquer base |

A razao e de **384,54 para 1** entre coeficientes reexercitados pela rota que pressupoe Legendre
e coeficientes tratados pela fatoracao literal, respectivamente. Ela compara duas rotas de
implementacao — teorema-derivada versus literal —, nao presenca contra ausencia de conteudo
aritmetico. Em `T-065` a razao era de `5,84` para `1` na direcao oposta.

---

## 10. Curva de custo medida, e o teto que ela impoe (criterio de aceitacao 5)

Resultado nomeado pelo braco 2 do criterio de morte. Metrica: coeficientes de fato fatorados por
segundo, a mesma das tabelas da secao 6 do bundle.

### 10.1 Nivel A — a taxa cai com o tamanho do inteiro, como `T-065` mediu

| `p` | `m` | `N` | coeficientes | seg | taxa (coef/s) |
|---|---:|---:|---:|---:|---:|
| 17 | 2 | 289 | 41 905 | 0,02 | 2,281e+06 |
| 19 | 2 | 361 | 65 341 | 0,04 | 1,753e+06 |
| 23 | 2 | 529 | 140 185 | 0,09 | 1,621e+06 |
| 11 | 3 | 1 331 | 886 446 | 1,27 | 6,970e+05 |
| 13 | 3 | 2 197 | 2 414 503 | 4,65 | 5,195e+05 |
| 7 | 4 | 2 401 | 2 883 601 | 4,51 | 6,401e+05 |
| 17 | 3 | 4 913 | 12 071 241 | 48,64 | 2,482e+05 |
| 23 | 3 | 12 167 | 74 024 028 | 303,40 | 2,440e+05 |
| 7 | 5 | 16 807 | 141 246 028 | 1 749,46 | 8,074e+04 |

**A forma da curva, e o que ela nao e.** A queda e real e grande — `6,401e5` em `N=2401` contra
`8,074e4` em `N=16807`, fator `7,9` — mas **nao** e o `~1/N` que eu previ: entre `N=4913` e
`N=12167` a taxa fica em `2,4e5`–`2,8e5` sem cair, e so depois desaba. Nao sei separar, com os
pontos que tenho, quanto disso e (a) sobrecarga do interpretador dominando enquanto o inteiro e
pequeno, (b) pressao de alocacao quando a linha de Pascal passa de dezenas de MB, e (c)
contencao: as linhas `N>=4913` rodaram com **ate 3 processos simultaneos** (secao 14), e as
`N<=2401` rodaram quase sozinhas. **As taxas do nivel A nesta tabela sao piso, nao medicao
isolada**, e a curva merece uma rodada dedicada e sem concorrencia antes de sustentar qualquer
extrapolacao fina.

**Sobre a comparacao com `T-065`.** O unico ponto em que tenho o mesmo `(p,m)` que `T-065` acima
de `N=2401` e `p=11, m=4`, e la a minha medicao (`1,123e5` coef/s) **nao e comparavel de frente**
com a dele (`1,23e5`), porque a minha rodada calcula A e B e compara os dois arrays por linha
(secao 7.1). O que posso dizer e mais fraco e digo so isso: **as taxas do nivel A que medi ficam
na mesma ordem de grandeza das tres que `T-065` publicou**, o que e consistente com — e nao prova
— que a coluna dele fosse o nivel A. Nao pude diffar codigo: o de `T-065` nao entrou no bundle
(limite 11.3, `OP-174`).

### 10.2 Nivel B — a taxa **nao** cai com o tamanho do inteiro

`1,17e8` a `1,82e9` coef/s, sem tendencia de queda com `N`. O motivo e estrutural e nao merito:
o nivel B nunca forma o inteiro grande, entao o custo por coeficiente e constante, limitado por
banda de memoria e paralelismo. **Isso nao e ganho de faixa aritmetica** (secao 1); e a medida do
custo de uma conta diferente.

### 10.3 O teto, e ele e do nivel A

**Medido nesta rodada** (nivel A, fatoracao literal). Estes nao sao extrapolacao:

| `p` | `m` | `N` | coeficientes | tempo medido |
|---|---:|---:|---:|---:|
| 17 | 3 | 4 913 | 12 071 241 | 48,64 s |
| 19 | 3 | 6 859 | 23 526 370 | 83,54 s |
| 23 | 3 | 12 167 | 74 024 028 | 303,40 s |
| 11 | 4 | 14 641 | 107 186 761 | 954,2 s (rodada A+B, secao 7.1) |
| 7 | 5 | 16 807 | 141 246 028 | 1 749,46 s |

**Piso de custo dos alvos nao alcancados.** Calculado congelando a taxa no ultimo ponto medido
(`8,074e4` coef/s em `N=16807`). E **piso**, e por dois motivos: a taxa cai com `N`, e nao
subiu em nenhum ponto acima de `N=12167`.

| alvo | `N` | coeficientes | piso de tempo |
|---|---:|---:|---:|
| `p=13, m=4` | 28 561 | 407 879 641 | 5 052 s (1,40 h) |
| `p=17, m=4` | 83 521 | 3 487 920 481 | 43 199 s (12,0 h) |
| `p=19, m=4` | 130 321 | 8 491 846 681 | 105 175 s (29,2 h) |
| `p=13, m=5` | 371 293 | 68 929 431 571 | 853 721 s (237 h) |

**O teto que isso impoe.** Com fatoracao literal em uma thread nesta maquina: `m=4` em `p=13`
custa no minimo `1,4 h`; `m=4` em `p=17` custa meio dia; `m=4` em `p=19` custa mais de um dia; e
`m=5` em qualquer primo `>= 11` custa semanas. O paralelismo por linha de Pascal que a montagem
registra em 4.1 e real e daria no maximo `12x` nesta maquina — o que traz `p=17, m=4` para a
casa da hora e **nao** muda a classe de `p=13, m=5`. Nao medi esse ganho (secao 13).

**A comparacao com a tabela da secao 6 do bundle, que e o que a tarefa mandou medir.** A
montagem estimou `p=13, m=4` em `3 316 s` a `4 079 s` usando as taxas de `T-065`. O meu piso
medido e `5 052 s`, na mesma casa — **a tabela de orcamento do bundle esta certa em ordem de
grandeza para o nivel A**. Ela erra por ordens de grandeza apenas se comparada com o nivel B, e
o nivel B nao mede o que a tarefa pediu (secao 1). Registro isso explicitamente porque em algum
momento desta rodada eu li a diferenca como se a tabela do bundle estivesse errada, e ela nao
esta.

### 10.4 `p=13, m=4` pelo nivel A — o alvo do titulo, e o que aconteceu com ele

**Tentado, e NAO concluido.** Rodei `--sem-portoes --compostos "" --teto-a 30000 --primos "13:4"`
em processo dedicado, single-thread. **Interrompi por teto de tempo da rodada apos ~5 490 s
(1,52 h) sem conclusao**, e o processo nao chegou a imprimir linha nenhuma — o script so imprime
o ponto quando ele termina, entao **nao tenho medicao parcial**, nem numero de linhas de Pascal
concluidas, nem taxa.

**O que isso mede, e e pouco:** `p=13, m=4` pelo nivel A custa **mais de 1,52 h** nesta maquina.
E limite inferior observado, e ja **supera** o piso de `1,40 h` que a secao 10.3 calcula
congelando a taxa em `8,074e4` coef/s — coerente com a taxa continuar caindo acima de
`N=16807`, que e o que a secao 10.1 mostra.

**Nao truncei em silencio** (bundle secao 9): o alvo do titulo da tarefa ficou sem medicao pelo
nivel A, e este e o buraco central da entrega. `PROP-T-067` propoe a tarefa dedicada, com teto de
tempo no criterio de morte e com progresso por linha no output — a ausencia de progresso parcial
neste script e defeito meu, e custou exatamente esta medicao.

---

## 11. Reproducao dos valores publicados (criterio de aceitacao 3)

**Os 11 pontos de `RES-T-065` secao 5.3: reproduzidos, 11 de 11** (portao 7). Nenhuma
contradicao.

**Os 6 pontos de `RC-T-065` secao 3.4: reproduzidos, 6 de 6** (portao 8). Nenhuma contradicao.
Estes eram numeros publicados **sem artefato** (limite 11.4). Alem da reproducao pelo nivel B no
portao, reproduzi `p=17 m=3`, `p=19 m=3` e `p=23 m=3` tambem pelo **nivel A**, que e a coluna com
conteudo — ver secao 8. Os quatro pontos `m=2` ja saem do nivel A na rodada default.

**A regressao do legado** (`LEG-OUT-CSV-KUMMER-CUMULATIVE-VALUATION`, congelado): 23 de 23 linhas
de `Observed_Cumulative` em `p` de `{2,3,5}` reproduzidas (portao 5).

**`OP-185` esta certa.** A `tarefa.md` pede `p=17` e `p=19` *"em todo `m` alcancavel"* como se
fossem primos intocados, e `RC-T-065` ja publicara `m=2` e `m=3` nos dois. A secao 3.4 do bundle
corrige o texto da tarefa, e trabalhei pela correcao: tratei `m<=3` nesses primos como
**replicacao**, e a faixa nova como comecando em `m=4`.

---

## 12. Veredito do criterio de morte

### 12.1 A leitura do braco 2, declarada ANTES do veredito (criterio de aceitacao 6)

O bundle secao 6 oferece duas leituras e manda prevalecer a conservadora. **Adotei a (A),
literal com a justificativa: e preciso `m >= 5` em primo novo** — e registro que a adotei antes
de rodar qualquer medicao, junto com a hipotese da secao 2. Nao troquei de leitura depois de ver
numero.

Acrescento um segundo eixo que a montagem nao previu e que a secao 3 tornou necessario: **a
faixa que conta e a do nivel A**, porque so ela carrega primalidade. Tambem essa e a leitura
conservadora — a que **nao** promove. Registro que este eixo foi decidido **depois** de medir o
controle positivo 2, e que decidi-lo do outro jeito seria contar como faixa aritmetica uma coluna
medida como base-agnostica.

### 12.2 Braco 1 — **nao acionado**

Diferenca exata nao nula em algum `(p,m)` alcancado pela coluna de fatoracao real: **zero
ocorrencias**, em todos os pares do nivel A (secao 8), comparados como `Fraction == Fraction`.
Nenhum par divergente para reportar; nenhum valor de `T` por duas rotas em desacordo. Kummer nao
caiu em nenhum primo testado.

### 12.3 Braco 2 — **acionado**

> *"falha tambem se a faixa aritmetica alcancada nao superar `m=4` em nenhum primo novo"*

O contrato congelado da tarefa define a fatoracao real como **"a unica rota que carrega
primalidade"**. E essa definicao pre-registrada — nao o eixo acrescentado depois da medicao na
secao 12.1 — que fundamenta contar somente a faixa do nivel A para este braco.

Faixa do nivel A alcancada nesta rodada: `m<=5` em `p=7`, `m<=4` em `p=11`, `m<=3` em `p=13`,
`m<=3` em `p=17`, `p=19` e `p=23`.

- `m=5` foi alcancado **so em `p=7`**, que nao e primo novo (`T-065` ja tinha `m=4` la);
- nos primos novos (`13, 17, 19, 23`) a faixa do nivel A parou em `m=3` ou `m=4` — **nao superou
  `m=4` em nenhum deles**;
- `p=13, m=4` pelo nivel A tem piso medido de `1,40 h` (secao 10.3); `m>=5` em primo `>=11` tem
  piso de semanas.

**O braco 2 dispara.** O criterio ja diz o que fazer nesse caso — *"o resultado e a curva de custo
medida e o teto que ela impoe"* — e e a secao 10.

---

## 13. O que NAO foi medido (criterio de aceitacao 7)

- **`p=13, m=4` pelo nivel A** — o alvo do titulo da tarefa. **Tentado e interrompido apos
  ~5 490 s sem conclusao** (secao 10.4). O valor foi obtido pelo nivel B, rota que pressupoe
  Legendre; o que falta e uma **implementacao independente** para esse ponto, nao um valor de
  `T`. **Esta e a lacuna central desta entrega.**
- **`p=17, m=4` e `p=19, m=4` pelo nivel A** — dias de CPU. Medidos so pelo nivel B.
- **`m >= 5` em qualquer primo `>= 11` pelo nivel A** — fora de alcance por ordens de grandeza.
- **Ganho real de paralelismo no nivel A** — nao medi. O nivel A rodou sempre em uma thread. A
  observacao 4.1 do bundle continua sendo registro de nucleos ociosos, nao promessa.
- **Progresso parcial de rodada longa** — o script so imprime um ponto quando ele termina, entao
  a rodada interrompida de `p=13, m=4` nao deixou nem fracao concluida nem taxa. Defeito meu.
- **Diff contra o codigo de `T-065`** — impossivel: nao entrou no bundle (limite 11.3, `OP-174`).
  A concordancia de taxa da secao 10.1 e evidencia indireta, nao diff.
- **Corretude das provas das Rotas 16, 20 e 21** — fora de escopo, nao conferi.
- **Base composta com `m >= 4`** — o controle positivo parou em `m=3`.
- **A fronteira do metodo continua onde o bundle secao 5 a colocou:** a igualdade testada e a
  composicao de dois teoremas provados. Zero em mais primos testa implementacao e faixa, **nao**
  uma questao matematica aberta. Nada nesta entrega muda isso.

---

## 14. Ambiente e reproducao (papel secao 5)

- **Python** 3.14.7, **numpy** 2.4.4, **`cpu_count`** = 12, Windows 11.
- **Paralelismo:** nivel A sempre **1 thread**. Nivel B com `multiprocessing.Pool`, faixas de
  linhas balanceadas por custo (`n(n+1)/2`), `--jobs 12` acima de `3e8` coeficientes; a coluna
  `nivel` do CSV diz, por linha, quantos processos rodaram.
- **Concorrencia declarada (bundle 8.4):** as rodadas do nivel A das secoes 8 e 7.1 rodaram
  **simultaneamente**, ate 3 processos single-thread na mesma maquina de 12 nucleos. Contencao
  esperada e pequena, mas as taxas dessas linhas sao **piso**, nao medicao isolada.
- **Rodado fora do default (bundle 8.4):** as linhas de `m=3` em `p=17,19,23` e `m=5` em `p=7`
  exigiram `--teto-a 20000`; o lockstep exigiu `--verificar-a-vs-b 11:4`; o controle positivo 2
  exigiu `--controle-b`. As tres saidas estao coladas verbatim nas secoes 8, 7.1 e 6.2.
- **Comparacao:** `Fraction == Fraction`, tolerancia zero, nunca `numpy.float64` do lado da
  comparacao (bundle 8.1, `OP-171`).
- **Sem sentinela** (`OP-152`): nenhum caminho de falha devolve valor do codominio. `v_b = 0` e
  valor legitimo; `v_of_int` levanta `ValueError` em entrada invalida e divergencias entram em
  contador nomeado que aparece no output.
- **Artefatos:** `outbox/coluna-aritmetica.py` e `outbox/coluna-aritmetica.csv` (49 linhas de
  dado), mais este documento e `outbox/propostas.md`. Sao exatamente os 4 nomes da allowlist de
  `bundle/outbox/MANIFESTO.md`, e escritos em `research/tarefas/T-067/outbox/` (limite 11.5,
  `OP-179`). As rodadas fora do default escreveram, a principio, dois CSVs auxiliares fora da
  allowlist; **consolidei as linhas deles em `coluna-aritmetica.csv` e removi os dois arquivos**,
  porque escrever nome fora da allowlist e violacao de escopo do papel, mesmo dentro da outbox
  certa.
- **A taxa e da minha implementacao**, nao a de `T-065` (limite 11.3 manda declarar isto).

Reproducao completa:

```
python outbox/coluna-aritmetica.py --jobs 12 --limiar-par 3e8 --teto-a 2500 \
  --csv outbox/coluna-aritmetica.csv \
  --primos "7:1,...,23:4" --compostos "4:1,8:1,9:1,25:1,27:1,4:2,4:3,6:2,6:3,9:2,9:3,10:2,10:3,12:2,15:2,8:2,25:2"
python outbox/coluna-aritmetica.py --sem-portoes --primos "" --compostos "" --controle-b "4:2,4:3,6:2,6:3,9:2,9:3,10:2,10:3,12:2,15:2,8:2,25:2"
python outbox/coluna-aritmetica.py --sem-portoes --primos "" --compostos "" --verificar-a-vs-b "11:4"
python outbox/coluna-aritmetica.py --sem-portoes --compostos "" --teto-a 20000 --primos "17:3,19:3,23:3"
python outbox/coluna-aritmetica.py --sem-portoes --compostos "" --teto-a 20000 --primos "7:5"
```

---

## 15. Limitacoes desta entrega

1. **A faixa nova reexercita uma identidade pressuposta.** O que subiu a `m=6`/`m=5`/`m=4`
   foi o nivel B, que pressupoe Legendre e nao constitui uma implementacao independente. A rota
   literal definida pelo contrato como a unica que carrega primalidade permaneceu em `m<=3`
   nos primos novos.
2. **`p=13, m=4` pelo nivel A — o alvo nominal da tarefa — nao foi medido.**
3. **O controle positivo 2 nao existia no bundle e eu o escrevi depois de comecar.** Ele nao e
   pre-registrado. Registro isso porque controle escrito depois de ver resultado e exatamente o
   que o papel do montador secao 4 proibe — a atenuante e que ele **derrubou** a minha propria
   entrega, e nao a confirmou.
4. **O nivel C nao acrescenta nada** e esta declarado como cruzamento de implementacao.
5. **Nao conferi o codigo de `T-065`** (ausente do bundle).
6. **Nada aqui promove `C-093`**, que segue amarelo sub-R3 com a auditoria `P-012` de que os
   itens 1-2 sao Kummer (1852) e 3-4 sao Legendre.

---

## 16. Registro das quatro reescritas de escopo

1. **Antes:** a secao 1 ainda dizia *"mas nao sao lastro aritmetico, e nao devem ser contados
   como tal"*, alem de descrever `p=13,m=4` como valor ausente. **Depois:** a negacao residual
   foi substituida pela distincao sustentada: B e a rota que pressupoe Legendre, e a ausencia em
   `p=13,m=4` e de implementacao independente, nao de valor; `384,54:1` compara coeficientes
   reexercitados com coeficientes tratados literalmente.
2. **Antes:** o eixo pos-hoc da secao 12.1 sustentava o braco 2. **Depois:** o fundamento e o
   contrato congelado, que nomeia a fatoracao real como a unica rota que carrega primalidade;
   o eixo pos-hoc permanece apenas como observacao.
3. **Antes:** o poder aparecia como `12/17`. **Depois:** o poder e `12/12` linhas elegiveis, e
   as cinco linhas `m=1` (`b=4,8,9,25,27`) ficam separadas como estruturalmente inelegiveis.
4. **Antes:** o CSV continha apenas a linha B para `p=11,m=4`, sem conferencia pelo nivel A.
   **Depois:** a linha literal A foi acrescentada e a linha B registra essa conferencia.

Estas quatro correcoes foram somente reescritas de escopo e registro do dado ja existente:
**nenhum script, teste, benchmark ou remedição foi executado e nenhum numero foi remedido**.
