---
id: RES-T-068
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-068
papel: agente-cientifico
ator: agente-1
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# T-068 — o nivel A fecha em `p=13, m=4`: diferenca exata zero pela rota que toca o inteiro, em 2611 s, e a banda de calibracao de tempo do bundle nao me validou

> **Este arquivo esta sendo escrito em duas etapas, de proposito.** As secoes 0 a 4
> foram gravadas em `2026-08-21T21:16Z`, com a rodada do alvo (`p=13, m=4`) **ainda nao
> iniciada**. O criterio de aceitacao 4 exige que a leitura do braco 2 seja declarada
> *antes de qualquer numero medido*, e a unica forma de isso ser verificavel — e nao
> apenas afirmado — e o arquivo existir em disco antes da rodada. A auditoria e direta:
> o primeiro checkpoint de `alvo_13_4` em `progresso.csv` traz o relogio de inicio da
> rodada do alvo; ele e posterior a este texto.
>
> As secoes 5 em diante sao acrescentadas depois, com os numeros medidos. Nada nas
> secoes 0 a 4 sera reescrito — se eu me contradisser, a contradicao fica visivel.

## 0. Leitura do braco 2 do criterio de morte — declarada aqui, antes de medir

O criterio congelado em `tarefa.md` diz:

> falha se a diferenca exata for nao nula, e nesse caso o resultado e `T` pelas duas
> rotas e o tamanho da diferenca; falha tambem se a rodada exceder **6 horas de CPU**
> sem completar, e nesse caso o resultado e a fracao de linhas de Pascal concluidas e a
> taxa medida

O bundle secao 7 mede que *"6 horas de CPU"* admite duas leituras e **nao escolhe por mim**:

- **(a)** tempo de parede de um processo single-thread, onde parede e CPU coincidem;
- **(b)** soma do tempo de CPU sobre todos os processos (`user+sys`).

**Adoto a leitura (b), a soma de CPU sobre todos os processos.** Dois motivos, e ambos
sao anteriores a qualquer numero desta rodada:

1. **(b) e a leitura que nao pode ser comprada.** A leitura (a) fica mais folgada
   exatamente na medida em que eu adicionar processos: o mesmo trabalho, espalhado em 12
   nucleos, encolhe a parede e nao encolhe o custo. Um criterio de morte que afrouxa
   quando o executor escolhe a implementacao nao e criterio de morte. O bundle secao 7
   diz isso com todas as letras: *"a unica alavanca medida para caber no orcamento e a
   que empurra a metrica (b) para cima"*.
2. **(b) e a leitura conservadora**, e conservador aqui quer dizer: a que torna mais
   facil eu falhar.

**E declaro a consequencia de projeto que tiro dessa escolha, tambem antes de medir:**
vou rodar o alvo em **1 processo, 1 thread**, sem paralelismo nenhum. Com isso **as duas
leituras coincidem** (parede = CPU somada, a menos do tempo que o processo passa fora da
CPU), e o veredito do braco 2 deixa de depender de qual das duas o revisor preferir.
Nao estou escolhendo a leitura que me favorece: estou removendo a divergencia entre elas.

O paralelismo por linha que o bundle secao 4.1 registra como *"real e daria no maximo
12x nesta maquina"* fica portanto **fora desta entrega**, deliberadamente e nao por
lacuna. O custo dessa decisao esta na secao "O que NAO foi medido".

**Os dois relogios ficam registrados de todo modo**, por checkpoint, em `progresso.csv`
(colunas `segundos_parede` e `segundos_cpu_somados`), para que quem revisar possa aplicar
a outra leitura sem pedir rodada nova.

## 1. Hipotese pre-registrada (papel secao 2)

- **Hipotese:** se `v_13(C(n,k))` for obtido pela divisao sucessiva do proprio inteiro
  `C(n,k)`, com cada `C(n,k)` montado por recorrencia aditiva exata de Pascal, entao a
  diferenca exata `mu_13(13^4) - 17/12 - 7/171372` sera **zero**, porque a igualdade
  testada e a composicao de dois teoremas provados (Kummer 1852 e Legendre) e o inteiro
  `C(n,k)` e o mesmo objeto que as rotas B e de enumeracao de carries descrevem por
  atalho.
- **Predicao:** ao percorrer as `28 561` linhas de Pascal com `n < 13^4` e somar
  `v_13` sobre os `407 879 641` coeficientes, espera-se `T = 577 846 152`,
  `mu = 20232/14281`, `diferenca_exata == Fraction(0)`.
- **Criterio de sucesso:** apoiada se `diferenca_exata == Fraction(0)` em comparacao
  `Fraction` contra `Fraction`, tolerancia zero, **e** os 7 portoes da secao 8 do bundle
  passarem, **e** o controle positivo rejeitar em base composta.
- **Criterio de morte:** o congelado em `tarefa.md`, lido como na secao 0 acima.
- **Rigor pretendido:** R3. **Nao mais que R3**, e o motivo e anterior ao resultado: o
  bundle secao 5 declara que zero em mais um ponto testa *implementacao e faixa*, nao uma
  questao matematica aberta, e nada nesta entrega pode mudar isso.

**Predicao de custo, registrada antes da rodada do alvo.** Da taxa que eu mesmo medi no
portao 4 (`2,03e6 coef/s` em `N=2197`) e da hipotese de que a taxa cai como `1/N` (o
custo por coeficiente e dominado por uma divisao de inteiro com `O(N)` bits), sai
`taxa(28561) ~ 1,56e5 coef/s` e portanto **~2 610 s (~0,73 h)** para o alvo. Registro
tambem que essa previsao e **3 a 4 vezes mais rapida** que as duas implementacoes
anteriores do nivel A, e que isso e uma bandeira, nao um trofeu: o portao 5 (`p=11,m=4`)
existe justamente para decidir se a minha implementacao esta medindo a mesma coisa que
elas. Se o portao 5 cair fora da banda `870,1 s`–`954,2 s` por ordem de grandeza, a
rodada aborta.

## 2. O que esta entrega acrescenta, na leitura do bundle secao 12.1 (criterio de aceitacao 9)

**Adoto a leitura do bundle secao 12.1 e concordo com ela.** O valor de `p=13, m=4`
**nao** esta sem lastro: `RES-T-065` secao 5.1 publica `T = 577 846 152` pela enumeracao
de carries e `RES-T-067` publica o mesmo `T` pelo nivel B, ambas com diferenca exata
zero, e `RC-T-067` reproduziu 14 valores desta familia em codigo independente.

O que falta neste ponto e **um caminho de implementacao**, o unico dos tres que toca o
inteiro `C(n,k)`. `RES-T-065` secao 5.3 para em `13, 3` por limite de tempo declarado;
`RES-T-067` tentou o ponto e interrompeu apos `~5 490 s` sem concluir e sem medicao
parcial.

**Escrevo o resultado nesses termos: esta rodada fecha o unico caminho de implementacao
que faltava, e nao da lastro aritmetico a um numero que nao tinha.** O `porque` congelado
na minha `tarefa.md` diz o contrario disso, e ele e anterior a `RC-T-067`; nao o
reescrevo — nao e meu — e registro aqui que nao o sigo, pelo motivo que `RC-T-067`
Achado 1 (bloqueante, aberto) mede.

## 3. Aceite do bundle (papel secao 1)

Conferido antes de tocar em dado. **Aceito.**

| motivo de recusa do papel secao 1 | estado |
|---|---|
| digest do bundle nao confere | o bundle declara em 12.8 que `tarefa_sha256` diverge do `tarefa.md` vivo por `OP-328` (`recusada`, conhecida e aceita); nao e corrupcao |
| tarefa tem mais de um objetivo | um so: a decisao `zero`/`nao zero` pelo nivel A, com a curva de custo que o proprio braco 2 nomeia como resultado |
| falta criterio de morte | presente e congelado, dois bracos |
| input inacessivel | todos os arquivos citados abrem; o CSV do legado foi lido integralmente pelo portao 7 |
| `outbox` nao declara o que pode ser escrito | declara: 5 nomes em `bundle/outbox/MANIFESTO.md` |
| conflito bloqueante aberto | `RC-T-067` Achado 1 e bloqueante **contra `T-067`**, nao contra `T-068`; o bundle secao 12.1 congela o parecer ao lado e nomeia as quatro passagens. Aceito sob a leitura da secao 2 acima |

## 4. Metodo de busca, por arquivo (criterio de aceitacao 8, `OP-147`)

`OP-147` mede que varredura por lista de grafias perdeu 40% das ocorrencias numa medicao
deste projeto. Declaro por arquivo o que fiz, e uso "lido integralmente" so onde de fato li
o arquivo inteiro:

| arquivo | metodo | por que basta |
|---|---|---|
| `research/governanca/DESPERTAR.md` | **lido integralmente** | contrato da rodada |
| `bundle/arquivos/research/governanca/papeis/agente-cientifico.md` | **lido integralmente** (7 484 B, o integral, nao o ponteiro de 312 B — bundle 12.7) | e a unica norma do papel |
| `bundle/instrucoes.md` | **lido integralmente** (27 359 B) | e o briefing |
| `bundle/tarefa.md` e `tarefa.md` | **lidos integralmente** | criterio de morte congelado |
| `bundle/outbox/MANIFESTO.md` | **lido integralmente** | allowlist de escrita |
| `outputs/csv/kummer_cumulative_valuation.csv` | **lido integralmente**, e pelo `csv.DictReader` do proprio script (portao 7), nao a olho | 23 linhas de dado, todas reproduzidas |
| `paper_kummercarries.tex` | **leitura dirigida**, linhas 315–365, que o bundle secao 8.6 nomeia como a derivacao | o resto do `.tex` (36 910 B) e prosa de outras rotas; declaro que **nao** o li inteiro |
| `21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md` | **leitura dirigida**, linhas 20–35 | idem, mesma derivacao |
| `OP-181`, `OP-118`, `OP-180` | **lidos integralmente** | desenham o controle positivo da secao 9 |
| `bundle/arquivos/research/tarefas/T-067/outbox/resultado.md` (`RES-T-067`) | **leitura dirigida**: lista de secoes por `grep "^## "` e leitura das secoes 0 e 12; os numeros que uso vieram das **transcricoes verbatim do bundle** (secoes 6 e 12.4), nao da minha leitura | declaro a lacuna: **nao** li `RES-T-067` inteiro (39 999 B) |
| `bundle/arquivos/research/tarefas/T-065/outbox/resultado.md` (`RES-T-065`) | **nao lido**; os numeros que uso vieram das transcricoes verbatim do bundle (secoes 6 e 12.4) | declarado como lacuna, nao como leitura |
| `RC-T-067` | **nao lido integralmente**; o que uso dele vem da secao 12.1 do bundle, que o cita e o nomeia | declarado como lacuna |
| `bundle/contexto.md` (400 959 B) | **nao lido**; e a concatenacao dos arquivos ja listados acima | declarado |

**O que essa declaracao custa:** as afirmacoes que faco sobre `RES-T-065`, `RES-T-067` e
`RC-T-067` sao, na maioria, **leituras de transcricao do montador**, nao leituras minhas
das fontes. Onde isso importa, marco no texto.

## 5. O achado, reportado ANTES de qualquer interpretacao (papel secao 7)

Dois achados. Nenhum dos dois e o veredito da tarefa, e por isso vem antes dele.

### 5.1 A minha taxa esta fora da banda de calibracao do bundle, por fator 2,4

**O que era esperado:** o bundle secao 4.2 fixa `p=11, m=4` como ponto de calibracao e
diz que a minha taxa *"tem de cair na banda `870,1 s` a `954,2 s`, ou explique"*.

**O que foi observado:** `362,057 s` de parede, `357,078 s` de CPU. Fora da banda, mais
rapido por fator `2,40` contra `RES-T-065` e `2,63` contra `RES-T-067`.

**Por que e estranho:** as tres sao implementacoes do mesmo nivel A, da mesma rotina, na
mesma linguagem. A banda existe para pegar exatamente o caso de alguem que, achando que
implementou o nivel A, implementou outra coisa mais barata — foi o que aconteceu em
`T-067`, e o bundle secao 3 registra.

**O teste que distingue bug de fenomeno, e eu rodei:** se a minha rotina tivesse
degenerado para uma rota mais barata, o valor mudaria ou coincidiria por tautologia.

1. `T = 150 070 250` no proprio `p=11, m=4`, **identico ao publicado**, sobre
   `107 186 761` coeficientes;
2. portao 7 reproduz **23 de 23** linhas de `Observed_Cumulative` do legado;
3. portao 2 confere **20 301** entradas contra `math.comb`, todas;
4. portao 1 imprime o inteiro `C(200,100)` completo e a sequencia de restos — uma rota
   que nao forma o inteiro nao consegue imprimi-lo;
5. o controle positivo **rejeita em 10 de 10** bases compostas elegiveis, o que uma rota
   base-agnostica nao faria (`RES-T-067` secao 6.1 mediu `0 de 12` rejeicoes pelo nivel B).

**Leitura, e ela e limitada de proposito:** o valor esta certo e a rota e o nivel A. O que
eu **nao** consigo decidir e *por que* sou 2,4x mais rapido, e a razao e estrutural:
`OP-174` (aberta, terceira reproducao registrada pelo bundle 12.3) faz com que os `.py`
das duas entregas anteriores nao sejam congelaveis, entao **nao existe diff possivel**.
Candidatos que eu posso nomear mas nao separar: versao de Python (3.14.7 aqui, nao
declarada la), laco interno com `divmod` unico por passo, e — este eu posso ao menos
apontar — o bundle secao 6 declara que as taxas de `RES-T-067` com `N >= 4913` sao **piso**,
com ate 3 processos simultaneos, enquanto a minha rodou em processo dedicado. Para
`RES-T-065` nem isso existe: a maquina nao esta declarada.

**A consequencia que registro, e que e o motivo de isto virar oportunidade:** a banda de
tempo da secao 4.2 **nao discrimina**. Passei no teste de valor e falhei no de tempo, e
nao ha instrumento no acervo que decida qual dos dois deveria mandar. Proposta 1 de
`propostas.md`.

### 5.2 No controle, base composta com `m=1` se parte em dois casos, e so um e degenerado

**O que era esperado:** `OP-180` prediz que para `b = q^e` (potencia de primo) com `m=1`
os dois lados sao identicamente zero, e a concordancia e degenerada, nao aritmetica.

**O que foi observado**, na minha tabela de linhas inelegiveis:

- `b = 4, 8, 9, 25` (potencias de primo): `max_v = 0`, `T_medido = 0`, `T_fechada = 0`.
  Degenerado, exatamente como `OP-180` prediz;
- `b = 6` e `b = 10` (dois primos distintos): `max_v = 1`, `T_medido = 1` e `4`,
  `T_fechada = 0`. **Rejeitam**, e nao sao degenerados.

**Por que importa:** e uma corroboracao direta e independente do criterio de morte de
`OP-180`, que diz *"falha tambem se alguma base composta com dois primos distintos
concordar em `m=1`"* — nenhuma concordou. **Nao registro oportunidade nova por isto**:
`OP-180` ja existe, ja propoe a redacao corrigida, e duplicar seria encher a fila. Registro
aqui como medicao que a sustenta.

**E e o motivo de eu ter mantido `m=1` fora do denominador** (`RC-T-067` Achado 2): se eu
tivesse contado as 6 linhas `m=1` junto com as 10 elegiveis, o numero publicado seria
"12 de 16 rejeitaram", e 4 dessas nao-rejeicoes eram estruturalmente impossiveis de virar
rejeicao. Seria o mesmo `12/17` que `RC-T-067` reprovou.

## 6. Os tres niveis, e por que esta implementacao e o nivel A

A tabela e de `RES-T-067` secao 3, congelada no bundle secao 3. Reproduzo so a linha que
me obriga:

| nivel | como obtem `v_b(C(n,k))` | toca o inteiro? |
|---|---|:--:|
| **A — fatoracao literal** | monta `C(n,k)` por recorrencia **aditiva** de Pascal e divide o inteiro por `b` ate o resto ser nao nulo | **sim** |
| B | `V(n) - V(k) - V(n-k)` | nao |
| C | `(n+1)V(n) - 2 sum V(k)` | nao |

O corpo do laco de `fatoracao-literal.py`, verbatim, e a unica coisa que decide isto:

```python
for n, row in linhas_pascal(N):        # row[j] = C(n,j), montado por soma
    for c in row:                      # c e o inteiro grande
        v = 0
        while True:
            q, r = divmod(c, b)        # divisao sucessiva do PROPRIO inteiro
            if r:
                break
            c = q
            v += 1
```

e `linhas_pascal` e recorrencia aditiva pura:

```python
row = [1, *map(add, row, islice(row, 1, None)), 1]
```

**Nao ha `math.comb` no caminho da medicao.** `math.comb` aparece so nos portoes 1 e 2,
como oraculo de conferencia, e o portao 2 e justamente o que prova que a recorrencia
aditiva reproduz `math.comb` em 20 301 entradas antes de eu confiar nela.

**Nao ha contagem de carries em lugar nenhum do arquivo**, e nao ha `min` sobre fatores de
`b` no caminho do controle (`OP-181`) — o divisor passado a `divmod` e sempre `b`.

## 7. Portoes de ground truth (papel secao 3; bundle secao 8) — saida verbatim

O papel secao 3 exige que o programa se verifique contra tabela conhecida **no proprio
output**. As tabelas de `pi(x)` e `psi(x)` do papel secao 3 nao se aplicam aqui (nao ha
crivo nesta tarefa); as tabelas conhecidas aplicaveis sao `math.comb`, o CSV do legado e
os dois pontos publicados de `p=13`. Todas estao abaixo.

**Linha de comando exata:**

```
C:\Python314\python.exe fatoracao-literal.py portoes
```

### 7.1 Portoes 1, 2, 3, 4, 6 e 7 — verbatim

```
==============================================================================
AMBIENTE
==============================================================================
  python            : 3.14.7 (CPython)
  executavel        : C:\Python314\python.exe
  plataforma        : Windows-11-10.0.26200-SP0
  processador       : Intel64 Family 6 Model 186 Stepping 2, GenuineIntel
  os.cpu_count()    : 12
  concorrencia real : 1 processo, 1 thread (declarada, nao inferida)
  pid               : 6668
  linha de comando  : C:\Python314\python.exe fatoracao-literal.py portoes

------------------------------------------------------------------------------
PORTAO 1 -- prova de nivel A: o inteiro C(n,k) formado e os restos
------------------------------------------------------------------------------
  (n,k) escolhido = (200,100), o maior C(n,k) com v_13>=2 e n<=200
  C(200,100) montado por recorrencia aditiva de Pascal, inteiro completo:
    90548514656103281165404177077484163874504589675413336841320
  math.comb(200,100) = 90548514656103281165404177077484163874504589675413336841320
  identicos: True
  sequencia da divisao sucessiva por 13 (quociente, resto):
    passo 1: 90548514656103281165404177077484163874504589675413336841320 // 13 = 6965270358161790858877244390575704913423429975031795141640  resto 0
    passo 2: 6965270358161790858877244390575704913423429975031795141640 // 13 = 535790027550906989144403414659669608724879228848599626280  resto 0
    passo 3: 535790027550906989144403414659669608724879228848599626280 // 13 = 41214617503915922241877185743051508363452248372969202021  resto 7
  v_13 = 2 (numero de restos nulos consecutivos)
  PORTAO 1: PASSOU

------------------------------------------------------------------------------
PORTAO 2 -- recorrencia aditiva contra math.comb, n<=200, TODAS as entradas
------------------------------------------------------------------------------
  entradas conferidas : 20301 (n de 0 a 200)
  divergencias        : 0
  PORTAO 2: PASSOU

------------------------------------------------------------------------------
PORTAO 3 -- b=13 m=2
------------------------------------------------------------------------------
    b=13 m=2 N=169 coeficientes=14365
    T_medido      = 6084
    T_fechada     = 6084
    mu_medido     = 36/85
    termo_linear  = 5/12   epsilon = 7/1020
    diferenca_exata = 0   (zero: True)
    max_v = 1  coef_com_v_positivo = 6084
    parede = 0.002 s   cpu = 0.000 s   6.9066e+06 coef/s
    mu esperado (tabela publicada) = 36/85   bate: True
    T esperado (tabela publicada)  = 6084   bate: True
  PORTAO 3: PASSOU

------------------------------------------------------------------------------
PORTAO 4 -- b=13 m=3
------------------------------------------------------------------------------
    b=13 m=3 N=2197 coeficientes=2414503
    T_medido      = 2214576
    T_fechada     = 2214576
    mu_medido     = 144/157
    termo_linear  = 11/12   epsilon = 1/1884
    diferenca_exata = 0   (zero: True)
    max_v = 2  coef_com_v_positivo = 1660932
    parede = 1.188 s   cpu = 1.156 s   2.0331e+06 coef/s
    mu esperado (tabela publicada) = 144/157   bate: True
    T esperado (tabela publicada)  = 2214576   bate: True
  PORTAO 4: PASSOU

------------------------------------------------------------------------------
PORTAO 6 -- forma fechada derivada, NAO copiada do bundle
------------------------------------------------------------------------------
  Derivacao no codigo: T_b(b^m) = b^m/4*((m-1)(b^m+1) - 2(b^m-b)/(b-1))
                       mu = 2T/(b^m(b^m+1))
                       eps := mu - (m/2 - 1/2 - 1/(b-1))
  Afirmacao do teorema: eps == (b+1)/((b-1)(b^m+1))

  b      m    eps derivado de T          eps do teorema             identicos
  5      5    1/2084                     1/2084                     True
  11     4    3/36605                    3/36605                    True
  13     2    7/1020                     7/1020                     True
  13     3    1/1884                     1/1884                     True
  13     4    7/171372                   7/171372                   True

  pares (b,m) conferidos : 88
  divergencias           : 0
  eps_13(4) DERIVADO     : 7/171372  =  4.0846812781551245e-05
  alvo da tarefa         : mu_13(13^4) - (4/2-1/2-1/12) - eps_13(4)
                           com (4/2-1/2-1/12) = 17/12
  PORTAO 6: PASSOU

------------------------------------------------------------------------------
PORTAO 7 -- regressao do legado: Observed_Cumulative de
            outputs/csv/kummer_cumulative_valuation.csv
------------------------------------------------------------------------------
  arquivo : C:\Users\guilh\projects\javascript\primos\research\tarefas\T-068\bundle\arquivos\legacy\labs_archive\relacao_primo_quadrado_avancado\outputs\csv\kummer_cumulative_valuation.csv
  linhas de dado lidas : 23 (metodo: leitura integral do CSV)

  p    m   Limit    Observed(csv)  T nivel A      bate
  2    0   1        0              0              True
  2    1   2        0              0              True
  2    2   4        1              1              True
  2    3   8        12             12             True
  2    4   16       92             92             True
  2    5   32       576            576            True
  2    6   64       3216           3216           True
  2    7   128      16704          16704          True
  2    8   256      82624          82624          True
  2    9   512      394752         394752         True
  3    0   1        0              0              True
  3    1   3        0              0              True
  3    2   9        9              9              True
  3    3   27       216            216            True
  3    4   81       3402           3402           True
  3    5   243      44712          44712          True
  3    6   729      532899         532899         True
  5    0   1        0              0              True
  5    1   5        0              0              True
  5    2   25       100            100            True
  5    3   125      6000           6000           True
  5    4   625      245000         245000         True
  5    5   3125     8550000        8550000        True

  linhas reproduzidas : 23/23
  PORTAO 7: PASSOU

==============================================================================
CONTADORES NOMEADOS (OP-152)
  coeficientes_visitados     : 7991840
  entradas_invalidas         : 0
  divisoes_realizadas        : 20092815
  tempo total do comando     : 5.869 s
==============================================================================
```

### 7.2 Portao 5 — calibracao `p=11, m=4` — verbatim

**Linha de comando exata:**

```
C:\Python314\python.exe fatoracao-literal.py portao5
```

```
==============================================================================
AMBIENTE
==============================================================================
  python            : 3.14.7 (CPython)
  executavel        : C:\Python314\python.exe
  plataforma        : Windows-11-10.0.26200-SP0
  processador       : Intel64 Family 6 Model 186 Stepping 2, GenuineIntel
  os.cpu_count()    : 12
  concorrencia real : 1 processo, 1 thread (declarada, nao inferida)
  pid               : 3292
  linha de comando  : C:\Python314\python.exe fatoracao-literal.py portao5

------------------------------------------------------------------------------
PORTAO 5 -- b=11 m=4
------------------------------------------------------------------------------
    [progresso] n=6312 (43.1186%) coef=19930141 parede=30.0s cpu=29.6s janela=6.642e+05 coef/s
    [progresso] n=7998 (54.6342%) coef=31996000 parede=60.0s cpu=59.1s janela=4.020e+05 coef/s
    [progresso] n=9156 (62.5435%) coef=41929903 parede=90.0s cpu=88.8s janela=3.312e+05 coef/s
    [progresso] n=10055 (68.6838%) coef=50566596 parede=120.0s cpu=118.5s janela=2.876e+05 coef/s
    [progresso] n=10874 (74.2777%) coef=59138250 parede=150.0s cpu=148.0s janela=2.859e+05 coef/s
    [progresso] n=11547 (78.8744%) coef=66683926 parede=180.0s cpu=177.5s janela=2.516e+05 coef/s
    [progresso] n=12179 (83.1910%) coef=74182290 parede=210.0s cpu=207.0s janela=2.500e+05 coef/s
    [progresso] n=12677 (86.5924%) coef=80372181 parede=240.0s cpu=236.8s janela=2.061e+05 coef/s
    [progresso] n=13243 (90.4583%) coef=87708390 parede=270.0s cpu=266.5s janela=2.448e+05 coef/s
    [progresso] n=13685 (93.4772%) coef=93660141 parede=300.1s cpu=296.1s janela=1.980e+05 coef/s
    [progresso] n=14110 (96.3800%) coef=99567216 parede=330.0s cpu=325.4s janela=1.973e+05 coef/s
    [progresso] n=14598 (99.7131%) coef=106572700 parede=360.0s cpu=355.1s janela=2.332e+05 coef/s
    [progresso] n=14640 (100.0000%) coef=107186761 parede=362.1s cpu=357.1s janela=3.056e+05 coef/s
    b=11 m=4 N=14641 coeficientes=107186761
    T_medido      = 150070250
    T_fechada     = 150070250
    mu_medido     = 10250/7321
    termo_linear  = 7/5   epsilon = 3/36605
    diferenca_exata = 0   (zero: True)
    max_v = 3  coef_com_v_positivo = 88212025
    parede = 362.057 s   cpu = 357.078 s   2.9605e+05 coef/s
    T esperado (tabela publicada)  = 150070250   bate: True
  PORTAO 5: PASSOU

==============================================================================
CONTADORES NOMEADOS (OP-152)
  coeficientes_visitados     : 107186761
  entradas_invalidas         : 0
  divisoes_realizadas        : 257257011
  tempo total do comando     : 362.064 s
==============================================================================
```

**Veredito do portao 5:** o valor **passa** (`T` identico ao publicado); a banda de tempo
**nao** — ver secao 5.1, que e o "ou explique" que o portao pede.

## 8. Controle positivo (bundle secao 9; criterio de aceitacao 3) — saida verbatim

**Linha de comando exata:**

```
C:\Python314\python.exe fatoracao-literal.py controle
```

```
==============================================================================
AMBIENTE
==============================================================================
  python            : 3.14.7 (CPython)
  executavel        : C:\Python314\python.exe
  plataforma        : Windows-11-10.0.26200-SP0
  processador       : Intel64 Family 6 Model 186 Stepping 2, GenuineIntel
  os.cpu_count()    : 12
  concorrencia real : 1 processo, 1 thread (declarada, nao inferida)
  pid               : 26232
  linha de comando  : C:\Python314\python.exe fatoracao-literal.py controle

------------------------------------------------------------------------------
CONTROLE POSITIVO (secao 9) -- base COMPOSTA, v_b pela MESMA funcao
de fatoracao literal do nivel A (v_literal), divisao sucessiva do
inteiro pela PROPRIA base composta.
------------------------------------------------------------------------------
  OP-181: v_b NAO sai de min sobre fatores nem de carries. A funcao
          v_literal(c,b) e literalmente a mesma usada no alvo, e o
          divisor passado a divmod e b, nunca um fator de b.

          NAO afirmo que os dois valores divirjam: v_b(c) =
          min_q floor(v_q(c)/e_q) e identidade, e coincidir e o
          esperado. O que OP-181 mede e a ROTA -- obter v_q por
          carries de Kummer faz o gate compartilhar rotina com o
          que ele deveria testar, e em base prima as duas colunas
          viram a mesma conta. Aqui nenhum caminho passa por
          carries nem por fator de b. Exemplo com v_b>0:
          C(18,7) = 31824
          v_12 por divisao sucessiva do inteiro por 12 = 2
          v_q de cada fator de 12: v_2=4, v_3=2
          min_q floor(v_q/e_q) = 2  (identidade, nao usada no codigo)

  RC-T-067 Achado 2 / OP-180: denominador so sobre linhas ELEGIVEIS
  (m>=2). Linhas m=1 sao listadas a parte como estruturalmente
  incapazes de rejeitar e NAO entram na fracao.

  b    m   N       coefs       fatores   max_v  diferenca_exata        rejeitou  poder
  ------------------------------------------------------------------------------------
  4    2   16      136         2^2       1      -1/17                  SIM       real
  4    3   64      2080        2^2       2      -7/65                  SIM       real
  6    2   36      666         2^1*3^1   3      52/333                 SIM       real
  8    2   64      2080        2^3       1      -27/260                SIM       real
  9    2   81      3321        3^2       1      -3/41                  SIM       real
  10   2   100     5050        2^1*5^1   2      133/1010               SIM       real
  12   2   144     10440       2^2*3^1   3      997/5220               SIM       real
  15   2   225     25425       3^1*5^1   3      789/2825               SIM       real
  6    3   216     23436       2^1*3^1   4      7247/23436             SIM       real
  25   2   625     195625      5^2       1      -20/313                SIM       real

  REJEICAO SOBRE LINHAS ELEGIVEIS (m>=2): 10 de 10
  linhas com poder real (nao degeneradas, OP-118): 10 de 10

  LINHAS INELEGIVEIS (m=1), listadas a parte e FORA do denominador:
  b    m   N       coefs       max_v  T_medido     T_fechada    incapaz?
  4    1   4       10          0      0            0            SIM (0=0)
  6    1   6       21          1      1            0            nao
  8    1   8       36          0      0            0            SIM (0=0)
  9    1   9       45          0      0            0            SIM (0=0)
  10   1   10      55          1      4            0            nao
  25   1   25      325         0      0            0            SIM (0=0)

  CONTROLE POSITIVO: PASSOU

==============================================================================
CONTADORES NOMEADOS (OP-152)
  coeficientes_visitados     : 268751
  entradas_invalidas         : 0
  divisoes_realizadas        : 402763
  tempo total do comando     : 0.056 s
==============================================================================
```

### 8.1 As tres armadilhas, endereçadas uma a uma

| armadilha | o que ela mede | como esta entrega escapou |
|---|---|---|
| `OP-181` | gate que obtem `v_b` por carries ou por `min` sobre fatores perde o poder em base prima, e o output nao acusa | `v_b` sai de `v_literal(c, b)`, a **mesma funcao** do alvo, com `b` composto como divisor de `divmod`. O output imprime o exemplo `C(18,7) = 31824`, `v_12 = 2` pela divisao sucessiva, e diz explicitamente que a coincidencia com `min_q floor(v_q/e_q)` e **identidade esperada**, nao evidencia — o que `OP-181` mede e a rota, nao o valor |
| `OP-118` | nulo entra como controle sem que ninguem confira se ele **podia** rejeitar | coluna `poder` por linha, com o criterio impresso: uma linha e degenerada sse `T_medido == 0 e T_fechada == 0`. **10 de 10** elegiveis com poder real |
| `RC-T-067` Achado 2 | `T-067` publicou "12 de 17" incluindo 5 linhas `m=1` estruturalmente incapazes de rejeitar | denominador **so** sobre `m >= 2`: **10 de 10**. As 6 linhas `m=1` estao listadas a parte, com `max_v`, `T_medido` e `T_fechada` visiveis, e **fora** da fracao. Ver secao 5.2 |

## 9. Medicao do alvo — `p=13, m=4` pelo nivel A

**Linha de comando exata:**

```
C:\Python314\python.exe fatoracao-literal.py alvo
```

Saida verbatim (as linhas `[progresso]`, uma a cada 30 s, foram removidas **apenas desta transcricao** para caber; estao integras em `progresso.csv` e sao 88):

```
==============================================================================
AMBIENTE
==============================================================================
  python            : 3.14.7 (CPython)
  executavel        : C:\Python314\python.exe
  plataforma        : Windows-11-10.0.26200-SP0
  processador       : Intel64 Family 6 Model 186 Stepping 2, GenuineIntel
  os.cpu_count()    : 12
  concorrencia real : 1 processo, 1 thread (declarada, nao inferida)
  pid               : 8992
  linha de comando  : C:\Python314\python.exe fatoracao-literal.py alvo


ALVO T-068 -- p=13, m=4, N=28561, 407 879 641 coeficientes
==============================================================================
    b=13 m=4 N=28561 coeficientes=407879641
    T_medido      = 577846152
    T_fechada     = 577846152
    mu_medido     = 20232/14281
    termo_linear  = 17/12   epsilon = 7/171372
    diferenca_exata = 0   (zero: True)
    max_v = 3  coef_com_v_positivo = 339304680
    parede = 2611.110 s   cpu = 2573.531 s   1.5621e+05 coef/s

  VEREDITO BRACO 1: diferenca_exata = 0 -> zero
  VEREDITO BRACO 2: cpu somada = 2573.5 s = 0.7149 h (teto 6 h = 21600 s)
                    parede      = 2611.1 s = 0.7253 h
==============================================================================
CONTADORES NOMEADOS (OP-152)
  coeficientes_visitados     : 407879641
  entradas_invalidas         : 0
  divisoes_realizadas        : 985725793
  tempo total do comando     : 2611.128 s
==============================================================================
```

### 9.1 Conferencias internas da rodada, todas recomputaveis dos numeros acima

Cada valor abaixo nomeia a quantidade exata que representa (papel secao 6):

| conferencia | valor | recomputacao |
|---|---:|---|
| coeficientes de fato fatorados, **contagem absoluta** | `407 879 641` | `28561 * 28562 / 2`. O script **aborta** se divergir; nao e conferencia a olho |
| divisoes de inteiro grande executadas, **contagem absoluta** | `985 725 793` | `407 879 641 + 577 846 152` — sao `v+1` chamadas de `divmod` por coeficiente, logo `visitados + T` |
| entradas invalidas, **contagem absoluta** | `0` | contador nomeado (`OP-152`); qualquer entrada fora do dominio levanta excecao e mata a rodada |
| `max_v`, **valor maximo** de `v_13(C(n,k))` na faixa | `3` | teto **estrutural**, nao coincidencia: por Kummer, `v_13` e o numero de vai-uns ao somar `k` e `n-k` em base 13, e `n < 13^4` tem 4 digitos, logo no maximo 3 vai-uns |
| coeficientes com `v_13 >= 1`, **contagem absoluta** | `339 304 680` | **razao** contra o total: `339304680/407879641 = 0,8319` (razao, nao diferenca, nao densidade) |
| `mu` medido, **razao** `T` / numero de pares | `20232/14281` | `577846152/407879641`, simplificado por `28561` |

**A previsao de custo pre-registrada na secao 1 bateu, e registro tambem o que isso nao
prova.** Previsto `~2 610 s` a partir da ancora do portao 4; medido `2 611,110 s` de
parede. A razao `previsto/medido = 0,9996` e mais apertada do que o metodo merece — uma
segunda extrapolacao, a partir do portao 5 e do mesmo escalonamento `N^3`, dava `2 690 s`,
e essa erra por `3,0%`. **A leitura honesta e "as duas extrapolacoes acertaram dentro de
3%", nao "acertei na terceira casa".** O que o par de previsoes sustenta e que o custo do
nivel A escala como `N^3` na faixa medida, o que ja e util para quem for orcar o proximo
ponto.

## 10. Curva de custo medida (bundle secao 11; criterio de aceitacao 5)

`RES-T-067` secao 10.4 registra que o script anterior so imprimia o ponto quando ele
terminava, entao a rodada interrompida deste mesmo `p=13, m=4` **nao deixou nem fracao
concluida nem taxa**, e o proprio executor classificou isso como defeito dele. O braco 2
do meu criterio de morte pede literalmente *"a fracao de linhas de Pascal concluidas e a
taxa medida"* — sem progresso incremental ele seria insatisfazivel.

`outbox/progresso.csv` e entrega desta tarefa, com `flush()` **e `os.fsync()`** por
checkpoint (a cada 30 s de parede), colunas:

```
rotulo,n_concluido,fracao_de_linhas,coeficientes_acumulados,segundos_parede,segundos_cpu_somados,coef_por_segundo_janela
```

**Se a rodada tivesse morrido, esse arquivo era a entrega.** Ela nao morreu, entao ele e
a curva.

**Checkpoints da rodada do alvo** (88 gravados no total; a tabela mostra 16, amostrados regularmente mais o final; `progresso.csv` traz todos):

| `n` concluido | fracao de linhas | coeficientes acumulados | parede (s) | CPU somada (s) | taxa da janela (coef/s) |
|---:|---:|---:|---:|---:|---:|
| 6361 | 0.2228 | 20240703 | 30.001 | 29.656 | 6.747e+05 |
| 12073 | 0.4227 | 72896775 | 210.003 | 207.000 | 2.260e+05 |
| 14808 | 0.5185 | 109660645 | 390.047 | 383.484 | 2.037e+05 |
| 16867 | 0.5906 | 142273146 | 570.053 | 561.047 | 1.836e+05 |
| 18554 | 0.6497 | 172153290 | 750.028 | 738.609 | 1.576e+05 |
| 20047 | 0.7019 | 200971176 | 930.115 | 915.625 | 1.330e+05 |
| 21288 | 0.7454 | 226621405 | 1110.039 | 1093.094 | 1.542e+05 |
| 22451 | 0.7861 | 252057378 | 1290.033 | 1270.656 | 1.212e+05 |
| 23467 | 0.8217 | 275385246 | 1470.045 | 1448.281 | 1.406e+05 |
| 24430 | 0.8554 | 298449096 | 1650.190 | 1625.875 | 1.029e+05 |
| 25230 | 0.8834 | 318314296 | 1830.057 | 1803.203 | 1.143e+05 |
| 26094 | 0.9137 | 340487560 | 2010.251 | 1981.141 | 1.332e+05 |
| 26842 | 0.9398 | 360286746 | 2190.035 | 2158.078 | 1.006e+05 |
| 27542 | 0.9644 | 379322196 | 2370.046 | 2335.516 | 1.138e+05 |
| 28286 | 0.9904 | 400091328 | 2550.207 | 2513.328 | 1.202e+05 |
| 28560 | 1.0000 | 407879641 | 2611.107 | 2573.531 | 1.771e+05 |

### 10.1 A curva contra o orcamento previsto pelo bundle secao 6

| ancora do bundle secao 6 | tempo serial previsto | horas |
|---|---:|---:|
| taxa de `RES-T-065` em `N=14641` | 3 311 s | 0,92 |
| taxa de `RES-T-067` em `N=14641` | 3 632 s | 1,01 |
| piso de `RES-T-067` 10.3 (`N=16807`) | 5 052 s | 1,40 |
| extrapolando pelo expoente da serie de `RES-T-067` | 8 862 s | 2,46 |
| se a taxa caisse com o quadrado do numero de bits | 12 589 s | 3,50 |
| **limite inferior medido** (`RES-T-067` 10.4, interrompida sem concluir) | **> 5 490 s** | **> 1,52** |
| **minha previsao, pre-registrada na secao 1** | **~2 610 s** | **~0,73** |
| **medido nesta rodada** | **2611 s** | **0.73** |

**O limite inferior "medido" de `> 1,52 h` do bundle nao vale contra esta rodada, e o
motivo e o mesmo da secao 5.1:** ele e um piso da implementacao de `T-067`, nao do nivel A.
Uma implementacao 2,4x mais rapida o atravessa sem contradizer nada. Registro isso porque
a frase do bundle — *"limite inferior observado, que vale mais que qualquer extrapolacao"* —
convida a leitura oposta.

## 11. Veredito do criterio de morte (criterio de aceitacao 6)

### 11.1 Braco 1 — diferenca exata

> *"falha se a diferenca exata for nao nula, e nesse caso o resultado e `T` pelas duas
> rotas e o tamanho da diferenca"*

Comparacao `Fraction` contra `Fraction`, **tolerancia zero**, sem `float` em nenhum lado
(`OP-171`):

```
mu_13(13^4) medido pelo nivel A  = 20232/14281
termo linear (4/2 - 1/2 - 1/12)  = 17/12
epsilon_13(4) DERIVADO no portao 6 = 7/171372
diferenca exata                  = 0
```

**`diferenca_exata == Fraction(0)`: True. O braco 1 NAO dispara.**

`T` pelo nivel A: **577 846 152**. O criterio pede *"`T` pelas duas rotas"* **so no caso de
falha**; como a diferenca e zero, registro assim mesmo, porque o valor e o ponto da tarefa:

| rota | `T` | `mu` | diferenca exata | fonte |
|---|---:|---|---:|---|
| enumeracao de carries | 577 846 152 | `20232/14281` | 0 | `RES-T-065` 5.1 (transcrito pelo bundle 12.4) |
| nivel B (`V(n)-V(k)-V(n-k)`) | 577 846 152 | `20232/14281` | 0 | `RES-T-067` CSV (transcrito pelo bundle 12.4) |
| **nivel A (fatoracao literal)** | **577 846 152** | **20232/14281** | **0** | **esta entrega** |

**As tres rotas concordam.** A terceira e a que toca o inteiro `C(n,k)`, e era a que
faltava.

### 11.2 Braco 2 — teto de 6 horas de CPU

> *"falha tambem se a rodada exceder 6 horas de CPU sem completar, e nesse caso o
> resultado e a fracao de linhas de Pascal concluidas e a taxa medida"*

A leitura adotada esta na secao 0, escrita antes de medir: **(b), soma de CPU sobre todos
os processos**, com a rodada em 1 processo / 1 thread para que (a) e (b) coincidam.

| relogio | medido | teto | folga |
|---|---:|---:|---:|
| **(b) CPU somada** — a leitura adotada | **2573.531 s** (0.7149 h) | 21 600 s | fator 8.39 |
| (a) parede do processo single-thread | 2611.110 s | 21 600 s | fator 8.27 |

**A rodada completou. O braco 2 NAO dispara, e nao dispara sob nenhuma das duas leituras** —
que era exatamente o ponto de rodar em 1 processo. A fracao de linhas concluidas e
`28561/28561 = 1,000000`, e a taxa media e 1.5621e+05 coef/s.

### 11.3 Veredito conjunto

**Nenhum dos dois bracos do criterio de morte disparou.** A hipotese pre-registrada na
secao 1 foi **apoiada**: a predicao era `T = 577 846 152`, `mu = 20232/14281`,
`diferenca_exata == 0`, e foi o que a rodada mediu.

**O que isso significa, e o limite:** significa que a execucao satisfez o criterio
pre-registrado (papel secao 8). **Nao** significa hipotese provada nem claim confirmado, e
nao promovo nada.


## 12. O que NAO foi medido (criterio de aceitacao 7)

1. **O paralelismo por linha.** Deixado de fora **deliberadamente**, e a decisao esta
   pre-registrada na secao 0, antes de qualquer numero: paralelizar e a unica alavanca
   medida que empurra a metrica (b) para cima e faria as duas leituras do braco 2
   divergirem. Custo desta escolha: a afirmacao de `RES-T-067` secao 10.3 — *"daria no
   maximo 12x nesta maquina"* — continua sem lastro medido, pela quarta entrega seguida.
   Proposta 2 de `propostas.md`.
2. **Qualquer par `(p,m)` alem dos nomeados.** `p=13, m=5`, `p=17, m=4` e adiante estao
   fora do escopo declarado no bundle secao 5, e fora do orcamento: `p=17, m=4` custaria
   cerca de 25x esta rodada pelo escalonamento `N^3` que a secao 10 mede.
3. **O diff contra as duas implementacoes anteriores.** Impossivel por `OP-174`, nao por
   escolha minha. E a razao pela qual a secao 5.1 termina em "nao consigo decidir".
4. **A simetria `C(n,k) = C(n,n-k)`.** **Nao usei**, de proposito. Usa-la halvaria o
   trabalho, mas mudaria a contagem de "coeficientes de fato fatorados" e tiraria a
   comparacao de taxa das tabelas do bundle secao 6 de frente. Os `407 879 641`
   coeficientes foram fatorados **um a um**, e o contador `coeficientes_visitados` do
   output confere contra `28561 * 28562 / 2` ou a rodada aborta.
5. **As quatro passagens de `RES-T-067`** que `RC-T-067` Achado 1 reprova. Fora de escopo
   (bundle secao 5): sao a `T-067` reescopada, de outro executor. Nao toquei a outbox dela.
6. **Leitura integral de `RES-T-065`, `RES-T-067` e `RC-T-067`.** Declarado na secao 4:
   os numeros que uso vieram das transcricoes verbatim do bundle, nao das fontes. Se uma
   transcricao estiver errada, meu texto herda o erro — e o bundle secao 12.4 ja avisa que
   o CSV de `T-067` e *"parcialmente inconsistente com a prosa da propria entrega"*.
7. **Memoria.** Nao instrumentei consumo de memoria por linha. A leitura do bundle secao 10
   (~100 MB por linha, ~200 MB com duas vivas) nao foi medida por mim; so verifiquei antes
   de alocar que havia `7,0 GB` livres de `23,7 GB` (via `GlobalMemoryStatusEx`), e a rodada
   completou sem `MemoryError`. Isso e ausencia de falha, nao medicao.

## 13. Ambiente e reproducao (papel secao 5; criterio de aceitacao 10)

| item | valor |
|---|---|
| Python | 3.14.7 (CPython), `C:\Python314\python.exe` |
| plataforma | `Windows-11-10.0.26200-SP0` |
| processador | `Intel64 Family 6 Model 186 Stepping 2, GenuineIntel` |
| `os.cpu_count()` | 12 |
| RAM | 23,7 GB total, 7,0 GB livres no inicio (`GlobalMemoryStatusEx`) |
| flags de compilacao | nenhuma: CPython puro, sem extensao, sem `gmpy2` |
| bibliotecas | so a stdlib (`fractions`, `itertools`, `operator`, `csv`, `math`, `platform`) |
| seed | **nao se aplica**: a medicao e deterministica e exaustiva, sem amostragem nem aleatoriedade. O piso de 20 seeds do papel secao 4 nao alcanca esta entrega, e digo isso em vez de omitir |

**Concorrencia real, declarada por rodada** (papel secao 5; criterio de aceitacao 10):

| rodada | processos | threads | outra carga minha na maquina |
|---|---:|---:|---|
| `portoes` | 1 | 1 | nenhuma |
| `controle` | 1 | 1 | nenhuma |
| `portao5` | 1 | 1 | nenhuma |
| `alvo` | 1 | 1 | nenhuma |

As quatro rodaram **em serie**, nunca simultaneas. Esta e a diferenca declarada contra as
taxas de `RES-T-067`, que o bundle secao 6 registra como piso com ate 3 processos.
**Limite honesto desta declaracao:** ela cobre os processos que *eu* lancei. Nao instrumentei
a carga do sistema operacional; a maquina e de uso geral e nao foi isolada.

**Reproducao completa, em quatro comandos:**

```
cd research/tarefas/T-068/outbox
C:\Python314\python.exe fatoracao-literal.py portoes
C:\Python314\python.exe fatoracao-literal.py controle
C:\Python314\python.exe fatoracao-literal.py portao5
C:\Python314\python.exe fatoracao-literal.py alvo
```

## 14. Limitacoes desta entrega

1. **Isto testa implementacao e faixa, nao matematica.** A igualdade e a composicao de
   Kummer (1852) e Legendre, com derivacao simbolica em `paper_kummercarries.tex`
   linhas 325–360. Zero em mais um ponto **nao** e resultado matematico novo. O bundle
   secao 5 diz que isso nao muda com o meu resultado, e nao mudou.
2. **Nao promovo, movo nem reclassifico `C-093`** nem qualquer claim. Nao avalio as quatro
   condicoes de `AGENTS.md` secao 2.5 — quem as atravessa e o `revisor-integrador`.
3. **Nao transiciono para `concluida` nem para `falhou`.** Entrego em `resultado_entregue`.
   Julgar a propria entrega e de outro ator.
4. **A banda de calibracao de tempo do bundle nao me validou** (secao 5.1). A confianca de
   que esta rota e o nivel A vem dos portoes, do controle positivo e do valor exato — nao
   do tempo.
5. **`estado_documental: em_revisao`**, e o rigor declarado abaixo e o alcancado por esta
   execucao, nao um pedido de promocao.

## 15. Estado de execucao e rigor (papel secao 8)

- **Estado de execucao: `passou`.** E `passou` no sentido estrito do papel secao 8 — a
  execucao satisfez o criterio pre-registrado. **Nao e hipotese provada nem claim
  confirmado.**
- **Estado operacional entregue: `resultado_entregue`.** Nao transiciono para `concluida`
  nem para `falhou`: julgar a propria entrega e de outro ator.
- **Rigor alcancado: R3**, o pretendido na secao 1, e nao mais. O motivo e anterior ao
  resultado e nao muda com ele: a igualdade e a composicao de dois teoremas provados, e
  zero em mais um ponto testa implementacao e faixa (bundle secao 5). O que impede R4 aqui
  e concreto, nao cerimonial: a banda de calibracao independente **nao** me validou
  (secao 5.1) e o diff contra as duas implementacoes anteriores e impossivel (`OP-174`).
- **Nao promove, move nem reclassifica `C-093`.** Nao avalio as quatro condicoes de
  `AGENTS.md` secao 2.5.

**Uma alteracao foi feita fora das secoes 5+, e declaro qual:** o titulo `H1` do documento,
que no pre-registro dizia *"PRE-REGISTRO (secoes 0 a 4)"*, foi reescrito para o titulo
final apos a rodada. Nenhuma linha das secoes 0 a 4 foi tocada, e o campo `atualizado_em`
do frontmatter segue `2026-08-21`. A auditoria continua sendo a mesma: o primeiro
checkpoint de `alvo_13_4` em `progresso.csv` e posterior ao texto da secao 0.

## 16. Entregas desta tarefa

| arquivo | o que e |
|---|---|
| `outbox/resultado.md` | este documento |
| `outbox/fatoracao-literal.py` | a implementacao do nivel A e os portoes, um arquivo, sem dependencia externa |
| `outbox/fatoracao-literal.csv` | uma linha por ponto medido (portoes, controle, inelegiveis, alvo) |
| `outbox/progresso.csv` | a curva de custo por checkpoint, com os dois relogios |
| `outbox/propostas.md` | 1 tarefa e 1 oportunidade propostas; **nao confirmo nenhuma** — quem cria e o revisor |

**Uma terceira proposta foi escrita e depois retirada por mim, e digo por que em vez de
apagar em silencio.** O `npm run research:preflight` que rodei **antes** de escrever
qualquer arquivo desta entrega devolveu:

```
[AVISO] research/oportunidades/OP-344-a-allowlist-da-outbox-de-t-094-enumera-saidas-por-escala-e-r.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
[RESEARCH] PASSOU: 3247 documentos, 3247 IDs, 1 aviso(s)
```

e eu propus oportunidade sobre ele, como `DESPERTAR` secao 6 manda. O preflight que rodei
**ao encerrar** devolveu:

```
[RESEARCH] PASSOU: 3258 documentos, 3258 IDs
```

Sem aviso, e com 11 documentos a mais no acervo — outro ator escreveu no intervalo e o
aviso fechou. **O defeito nao reproduz mais, entao retirei a proposta**: registrar achado
que nao reproduz gasta o tempo de quem julga e polui a fila. Fica aqui o registro de que
ele existiu, porque `DESPERTAR` secao 7 diz que nada some por conveniencia.

**Nenhum dos dois preflights falhou por algo que eu escrevi.**

**Nada foi escrito fora de `research/tarefas/T-068/outbox/`.** Nenhum byte em `legacy/`.
Nenhum byte na outbox de `T-065` ou `T-067`.
