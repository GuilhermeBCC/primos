---
id: RES-T-092
tipo_documento: investigacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
ator: agente-3
alvo_entidade: T-092
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# RES-T-092 — a fração de divergência entre os dois motores de `a_p` é 0,084428 em `p <= 10^7` contra 0,083951 em `p <= 10^6`: diferença 0,000477, vinte vezes dentro da banda de morte

## 0. Estado de execução e rigor

- **Estado:** `passou` — a execução satisfez o critério pré-registrado. Isto **não** é
  hipótese provada nem claim confirmado, e **não** promove `0,083951` nem `0,084428` a
  constante. Ver §8 e §9.
- **Rigor alcançado:** R2, e a razão de não ser R3 está em §7.3: a Fase 4 (μ contra o
  oráculo) **não foi medida** em `10^7`, por decisão declarada em §3, e sem ela o número
  desta rodada não tem ground truth próprio na escala nova — herda o da Fase 1, que continua
  em `p <= 10^5`.
- **A cláusula de morte NÃO disparou.** `|0,084428 − 0,083951| = 0,000477`, contra a
  tolerância pré-registrada de `0,01`. Ver §5.
- **Nada aqui arbitra `C-013`, `OP-310`, `OP-288`, `OP-152` nem `OP-329`**, e nada aqui
  aplica os consertos menores de `RC-T-091` em `RES-T-091`. A cerca da nota de montagem §9
  está inteira. Ver §9.
- **A rodada terminou sem transicionar a tarefa**, por um limite do fluxo e não da medição.
  Ver §10 — é a única parte desta entrega que não é ciência, e ela precisa de decisão de
  outro ator.

## 1. Hipótese pré-registrada (papel §2)

Escrita a partir do objetivo e do critério de morte que vieram na `tarefa.md`, antes de
compilar qualquer coisa. Não é hipótese minha: é a que a proposta de `T-091` registrou e que
`agente-2` confirmou. Eu a transcrevo na forma que o papel §2 exige.

- **Hipótese:** se a fração de primos em que `compute_ap_fast` (`m2_ec_fast.cpp:96-127`) e
  `compute_ap` (`m2_ec_detrended.cpp:79-89`) devolvem inteiros diferentes é uma propriedade
  **estrutural** do par de implementações, e não da faixa em que se mediu, então medi-la em
  `p <= 10^7` dá um número próximo do medido em `p <= 10^6`, porque o mecanismo da
  divergência — o pulo de `c[0]`/`c[1]` em `m2_ec_fast.cpp:122`, que faz `FAST` cair em
  `nenhum-candidato` — depende da decomposição de Eisenstein de cada primo e não da posição
  do primo na reta.
- **Predição:** ao executar o instrumento de `T-091` com `MAXP = 10^7`, a Fase 2 imprime uma
  fração `DIVERGEM / primos processados` dentro de `0,083951 ± 0,01`.
- **Critério de sucesso:** apoiada se `|f(10^7) − 0,083951| <= 0,01`.
- **Critério de morte (pré-registrado na `tarefa.md`, não escrito por mim):** abandonada se
  `|f(10^7) − 0,083951| > 0,01`; nesse caso o resultado é que a fração **não é transportável
  entre escalas** e o número de `T-091` descreve só a faixa dele.
- **Rigor pretendido:** R2.

## 2. Aceite do bundle (papel §1)

Confirmei antes de tocar em dado, e cada linha nomeia o comando:

| conferência | comando | resultado |
|---|---|---|
| digest do contexto | `sha256sum bundle/contexto.md` | `58af892275788cf5f291bf327ba6b401174a48344f582d2fb2944afa3cc296d5`, **igual** ao `contexto_sha256` de `prova-contexto.md` |
| fontes congeladas | `find bundle/arquivos -type f \| while read f; do sha256sum "$f"; done` | 46 arquivos, **todos** batendo com a tabela «Fontes incorporadas» de `prova-contexto.md` |
| objetivo único | leitura de `bundle/tarefa.md` | uma grandeza só: a fração da Fase 2 |
| critério de morte | leitura de `bundle/tarefa.md` frontmatter | presente e quantitativo |
| outbox declarada | leitura de `bundle/outbox/MANIFESTO.md` | `resultado.md` obrigatória, `codigo/*` e `tabelas/*` opcionais |
| conflito bloqueante | tabela «Referências não resolvidas» de `prova-contexto.md` | vazia |

Aceitei. Não li nada fora do bundle depois deste ponto — o que rodou depois foi compilador,
os binários e scripts descritos em §4, e as ferramentas de fluxo de §10.

## 3. A decisão que a nota de montagem §4 exigiu, e a medição que a fundamenta

A montagem deixou duas rotas e obrigou a declarar qual foi tomada e por quê. **Tomei a rota
2: rodar sem o oráculo dentro da Fase 2.** Não a tomei por leitura — tomei depois de medir o
que ela custa, porque a nota §3 estimava «horas, não minutos» a partir da complexidade lida,
e estimativa não é medição.

**O que medi, e com que comando:**

| # | comando (do diretório de trabalho de cada run) | o que é | tempo total impresso pelo próprio binário |
|---|---|---|---|
| A | `./divap.exe 1000000 100000` | instrumento **congelado**, sem alteração nenhuma | **538,7 s** |
| B | `./divap_escala.exe 1000000 100000 0` | o meu, oráculo da Fase 2 desligado | **24,0 s** |
| C | `./divap_escala.exe 1000000 2 0` | o meu, sem oráculo na Fase 2 **e** sem Fase 1 | **11,5 s** |
| D | `./divap_escala.exe 10000000 100000 0` | o meu, `p <= 10^7`, oráculo da Fase 2 desligado | **213,9 s** |

Contas sobre esses quatro tempos, recomputáveis com os mesmos algarismos:

- o oráculo **dentro da Fase 2** custa `538,7 − 24,0 = 514,7 s` em `p <= 10^6`, isto é
  **0,955 do tempo total** (`514,7 / 538,7`) do instrumento congelado;
- a Fase 1, com `REF_MAX = 100000`, custa `24,0 − 11,5 = 12,5 s`, e esse custo é **fixo em
  `REF_MAX`**, não em `MAXP`: o `break` de `divergencia_ap.cpp:300` a corta na mesma
  subfaixa, rode-se `10^6` ou `10^7`;
- o resto — crivo mais os dois motores sobre a faixa inteira — vai de `11,5 s` em `10^6`
  para `213,9 − 12,5 = 201,4 s` em `10^7`: razão `17,5` (`201,4 / 11,5`) para
  `8,466` vezes mais primos (`664579 / 78498`), ou seja **`2,07` por primo**.

**Por que isso decide a rota.** O oráculo `ref_ap` (`divergencia_ap.cpp:248-258`) é `O(p)` em
tempo e em memória, e na Fase 2 nada o limita (`:372`). Ele foi chamado `6595` vezes em
`10^6`; em `10^7` seriam da ordem de `5,6 x 10^4` chamadas, cada uma sobre um `p` dez vezes
maior, com o `qrbuf` saindo de ~0,5 MB para ~10 MB e, portanto, saindo do cache. Medido o
termo em `514,7 s` e sabendo que ele cresce ao menos como `X^2 / ln X`, a rota 1 custaria
**dezenas de horas** nesta máquina. A rota 2 custou **213,9 s**.

A nota de montagem §3 estava certa na direção e conservadora na magnitude: ela projetava
`~100x` sobre `50,8 s`; a medição dá `~0,955` do custo concentrado no termo que ela apontou.

**O que a rota 2 custa, declarado sem eufemismo** — e isto é exatamente o que a nota §4 disse
que não é legítimo esconder:

> Em `p <= 10^7` **não foram medidos**: `mu_oraculo`, o erro de drift de cada motor contra
> ground truth, a contagem de erros de cada motor contra o oráculo, e portanto a Fase 4
> inteira. **Nenhuma coluna da Fase 4 de `RES-T-091` pode ser transportada para `10^7` com
> base nesta entrega.**

O instrumento imprime isso ele mesmo, e não um número no lugar. `tabelas/saida_10e7.txt`
traz o bloco:

```
-- Fase 4: NAO MEDIDA nesta rodada --
   o oraculo da Fase 2 foi desligado (ORA_MAX = 0 < MAXP = 10000000).
   mu_oraculo, o erro de drift contra ground truth e a contagem de erros
   de cada motor contra o oraculo NAO foram medidos em p <= 10000000.
   Nenhuma coluna da Fase 4 desta rodada e comparavel com a de 10^6.
```

Escolhi imprimir isso, e **não** acumular `S_r` com `ar = ad`, porque acumular produziria um
`mu_oraculo` derivado de «o `DETRENDED` é a verdade», que é justamente a suposição que o
oráculo existe para não fazer.

## 4. O instrumento, e por que ele ainda é o de `T-091`

`outbox/codigo/divergencia_ap_escala.cpp`
(sha256 `c1301f7d53310f3bbac215da6368ce8c2a4f970d71b85308462a8578a1129996`) deriva de
`divergencia_ap.cpp` (sha256 `1536011459ea0ad7b06741eb791d3cdda1214145b6e0b1ecbadf6abbfd0e8eaf`,
o congelado, conferido com `sha256sum` sobre a cópia que compilei).

Não editei o arquivo à mão. `outbox/codigo/patch_divergencia_ap.js` é o gerador: ele aplica
**nove** substituições de texto **exatas**, cada uma abortando se a âncora não aparecer
exatamente uma vez (`if (n !== 1) throw`). Rodar
`node patch_divergencia_ap.js` sobre o fonte congelado regenera o meu byte a byte.
`diff -u divergencia_ap.cpp divergencia_ap_escala.cpp | wc -l` dá **85** linhas.

As três alterações, e o que elas **não** tocam:

1. **`ORA_MAX`**, terceiro argumento, teto de `p` para a chamada do oráculo *dentro da Fase
   2*. **Ausente ⟹ `ORA_MAX = MAXP` ⟹ comportamento idêntico ao congelado.**
2. quando `ORA_MAX < MAXP`, `S_r` **não** é acumulado e a Fase 4 imprime o bloco de §3.
3. a Fase 0 ganha a quarta linha de ground truth, `pi(10^7) = 664579` — exigência da nota de
   montagem §4, porque código novo meu tem de conferir tabela conhecida no **output**.

`F_compute_ap`, `D_compute_ap` e `ref_ap` ficam **byte a byte** como no congelado. Nenhum
`if` dos motores foi tocado, nenhuma ordem trocada. `OP-288`, `OP-152` e `OP-329` seguem
abertas e não consertadas, como a nota §7 manda.

Compilação: `g++ -O2 -std=c++17` (a mesma linha do cabeçalho do fonte de `T-091`), g++
(MinGW-W64 x86_64-ucrt-posix-seh) **15.2.0**, Windows 11, 12 CPUs lógicas, 23,7 GiB de RAM.
Com `-Wall` saem apenas avisos `-Wmisleading-indentation` sobre as linhas verbatim dos
motores; nenhum é meu e nenhum é erro.

## 5. Os dois controles que sustentam a comparação, antes do número

Corretude antes de tempo (papel §5). Nenhum dos números de §6 vale sem estes três.

### 5.1 O instrumento congelado reproduz `T-091` nesta máquina — byte a byte

```
diff <(grep -v '^tempo total' run6/saida_10e6.txt) \
     <(grep -v '^tempo total' bundle/arquivos/.../saida_divergencia.txt)
```
**Vazio.** Toda linha de `tabelas/saida_10e6_controle_congelado.txt` é idêntica à saída
congelada de `T-091`, exceto a linha de tempo. E mais:

```
sha256sum run6/divergencias.csv
→ d28c145fee3aa158c90f5e0409eeb5825f456578312798d81d55f1f794d88762
```

que é **exatamente** o sha256 que a montagem pinou na tabela de Exclusões para a
`divergencias.csv` de `T-091`. As 6.590 linhas por primo, e não só os agregados, são as
mesmas. A base de comparação está verificada e não assumida.

Os dois valores comparados aqui são `CRLF` — o meu arquivo recém-produzido na árvore de
trabalho contra o pino de `T-091`, que também foi tomado em `CRLF`. A comparação é legítima
por isso, e §11 explica por que ela **não** se reproduz a partir de um checkout.

### 5.2 O gate `ORA_MAX` não altera nada quando ausente

`./divap.exe 300000 100000` contra `./divap_escala.exe 300000 100000`
(`tabelas/saida_3e5_congelado.txt` e `tabelas/saida_3e5_escala.txt`). O `diff` traz **só**
as duas linhas que o meu declara a mais — `oraculo na Fase 2: LIGADO na faixa inteira` e
`pi(10^7) n/a (fora da faixa rodada)` — mais a linha de tempo. Os dois `divergencias.csv`
têm o mesmo sha256 `f6a81d4fd91128c203263293bdabad0a4ae8773d13e5a14434fa066f51ee2e19`.

### 5.3 A grandeza do critério de morte não depende do oráculo

Três execuções em `p <= 10^6`, com o oráculo em três configurações diferentes, imprimem a
**mesma** linha:

```
DIVERGEM (inteiro devolvido diferente): 6590   fracao 0.083951
```

- A: congelado, oráculo ligado na faixa inteira (`saida_10e6_controle_congelado.txt`);
- B: `ORA_MAX = 0` (`saida_10e6_sem_oraculo.txt`);
- C: `ORA_MAX = 0` e `REF_MAX = 2` (`saida_10e6_sem_oraculo_sem_fase1.txt`).

Isto é o controle que autoriza a rota 2: desligar o oráculo remove custo, não remove a
medida. A Fase 2 chama `F_compute_ap` e `D_compute_ap` e mais nada.

### 5.4 Ground truth em `10^7` (papel §3)

`tabelas/saida_10e7.txt`, Fase 0, no próprio output do programa:

```
   pi(10^4)    obtido 1229       tabelado 1229       OK
   pi(10^5)    obtido 9592       tabelado 9592       OK
   pi(10^6)    obtido 78498      tabelado 78498      OK
   pi(10^7)    obtido 664579     tabelado 664579     OK
```

O programa aborta com `return 1` se qualquer uma falhar (`divergencia_ap_escala.cpp`, bloco
`gt_fail`). As quatro passaram.

## 6. O resultado

**Fonte de todos os inteiros desta seção:** `outbox/tabelas/saida_10e7.txt`, produzido por
`./divap_escala.exe 10000000 100000 0`; e `outbox/tabelas/saida_10e6_controle_congelado.txt`,
produzido por `./divap.exe 1000000 100000`. As frações são recomputáveis dos inteiros com os
mesmos algarismos.

### 6.1 A grandeza do critério de morte

| grandeza | `p <= 10^6` (T-091, reproduzido) | `p <= 10^7` (esta rodada) |
|---|---|---|
| primos processados (denominador) | `78498` | `664579` |
| DIVERGEM (numerador) | `6590` | `56109` |
| **fração `DIVERGEM / processados`** | **`0,083951`** | **`0,084428`** |

- diferença **absoluta** das duas frações: `0,084428 − 0,083951 = +0,000477`;
- tolerância pré-registrada: `0,01`;
- a diferença é **`0,0477` da tolerância**, isto é, cabe **20,96 vezes** dentro dela
  (`0,01 / 0,000477`).

**A cláusula de morte não disparou. A predição de §1 se cumpriu.**

⚠️ `0,000477` é uma **diferença de duas frações adimensionais**, não uma porcentagem e não
um número de primos. Em contagem, o que ela significa é: se a fração de `10^6` valesse
exatamente em `10^7`, esperar-se-iam `0,083951 × 664579 = 55792` primos divergentes, e
observaram-se `56109` — `317` primos a mais, `0,00568` do valor esperado.

### 6.2 A fração ao longo da faixa, e não só nas duas pontas

Duas medições em duas escalas não distinguem «estável» de «passou por aqui». Recortei a
mesma grandeza em nove cortes, com `outbox/codigo/fracao_por_escala.js`, que lê a
`divergencias.csv` produzida pelo run de `10^7` e a cruza com um crivo próprio — cujo output
confere `pi(10^4)`, `pi(10^5)`, `pi(10^6)` e `pi(10^7)` contra tabela antes de imprimir
qualquer fração. Saída integral em `outbox/tabelas/fracao_por_escala_10e7.txt`:

```
   corte         pi(corte)  DIVERGEM    fracao    dif p/ 0,083951
   100000             9592       809  0.084341   +       0.000390
   200000            17984      1499  0.083352         -0.000599
   500000            41538      3456  0.083201         -0.000750
   1000000           78498      6590  0.083951   +       0.000000
   2000000          148933     12568  0.084387   +       0.000436
   3000000          216816     18338  0.084579   +       0.000627
   5000000          348513     29460  0.084531   +       0.000579
   7000000          476648     40251  0.084446   +       0.000495
   10000000         664579     56109  0.084428   +       0.000477
```

Duas leituras, e a primeira é um controle e não um resultado:

1. **na linha `1000000` a tabela devolve `6590` e `0.083951`, exatamente os números de
   `T-091`.** O run de `10^7` contém o de `10^6` como sub-resultado exato. Isso é uma
   verificação cruzada independente do §5.1: lá comparei saídas de dois processos, aqui o
   recorte interno de um processo só reproduz o outro.
2. a fração passeia na banda `[0,083201 ; 0,084579]` em toda a faixa. O afastamento **máximo**
   de `0,083951` em qualquer corte é `0,000750` (no corte `500000`), ainda **13,3 vezes**
   dentro da tolerância de `0,01`. Não há salto; há oscilação de amplitude uma ordem de
   grandeza abaixo do que mataria a hipótese.

### 6.3 A anatomia é a mesma, e isso é mais forte que a fração

| grandeza | `10^6` | `10^7` | razão ou leitura |
|---|---|---|---|
| `inerte(p%3==2)`, os dois motores | `39265` | `332383` | fração dos primos: `0,500204` → `0,500141` |
| `nenhum-candidato`, FAST | `6589` | `56108` | é a divergência menos 1, nas duas escalas |
| `nenhum-candidato`, DETRENDED | `0` | `0` | zero nas duas |
| balde 1 (os dois não-zero e diferentes) | `1` | `1` | **o mesmo único primo**, `p=12721` |
| balde 2 (um zero, o outro não) | `6589` | `56108` | |
| balde 3 | `0` | `0` | |
| soma dos 5 caminhos de falha de `OP-288`, FAST | `6592` | `56111` | |
| soma dos 5 caminhos de falha de `OP-288`, DETRENDED | `3` | `3` | **constante absoluta**, não fração |
| violações de Hasse | `0` / `0` | `0` / `0` | nenhuma, nas duas |
| `>1` candidato anulando o ponto | `6` / `6` | `8` / `8` | cresce `+2`, não `x8,5` |
| `(s,t)` difere entre os motores | `5677` | `47065` | fração: `0,072320` → `0,070819` |

Duas razões derivadas por mim, dos inteiros acima:

- primos **não inertes** (`processados − inerte − guardas`): `78498 − 39265 − 3 = 39230` em
  `10^6`; `664579 − 332383 − 3 = 332193` em `10^7`;
- `nenhum-candidato` de FAST sobre os **não inertes**: `6589 / 39230 = 0,167958` →
  `56108 / 332193 = 0,168902`. Diferença `0,000944`.

Essa última é a fração que o mecanismo prevê, e é ela que fica estável: a divergência é o
`FAST` caindo em `nenhum-candidato` num primo não inerte, e essa taxa condicional muda por
`0,000944` em uma ordem de magnitude de escala.

## 7. Anomalias — reportadas antes de interpretadas (papel §7)

### 7.1 `mu_detrended` **troca de sinal** entre as duas escalas

- **o que era esperado:** `mu_detrended` é a média de `a_p/sqrt(p)` do motor que erra o
  oráculo em `4` primos de `9589` na Fase 1. Se `a_p/sqrt(p)` é ruído centrado, a média sobre
  `pi(X)` termos deve encolher em módulo como `1/sqrt(pi(X))` e não tem sinal preferido;
- **o que foi observado** (Fase 3 de cada saída):

| | `10^6` | `10^7` |
|---|---|---|
| `S2_detrended` | `195.187136` | `-483.587601` |
| `mu_detrended` | `0.00248652` | `-0.00072766` |
| `ruido esperado sqrt(pi(X))` | `280.1749` | `815.2171` |

- **por que é estranho:** não é o sinal em si — `195` e `-484` são ambos **abaixo** do ruído
  esperado (`280` e `815`), então os dois são compatíveis com «soma sem drift». O que chama
  atenção é que a leitura ingênua «`mu_detrended > 0`» de `10^6` não sobrevive à escala, e
  qualquer texto que cite `mu_detrended = 0,00248652` como se fosse uma quantidade com sinal
  estará descrevendo uma flutuação;
- **o teste que distingue bug de fenômeno:** medir `S2_detrended` em 4–6 cortes intermediários
  da mesma faixa e ver se `|S2| / sqrt(pi(X))` fica limitado por ~1 (flutuação) ou cresce
  (drift). Não fiz: está fora do objetivo único desta tarefa, e propus como tarefa em
  `outbox/propostas.md`.

**Não interpreto isto e não o ligo a `C-013`, a `theta_EC`, a `0.894` nem a `0.96`.** A cerca
da nota de montagem §2 é explícita e eu a respeito.

### 7.2 `|dif de drift| / sqrt(pi(X))` **triplica**: `35,314424` → `103,064871`

Mesma Fase 3, e vem quase todo de `mu_fast`, que é estável (`0.12853071` → `0.12569862`)
enquanto `pi(X)` cresce `8,466x`: `sqrt(8,466) = 2,910`, e `103,064871 / 35,314424 = 2,918`.
**Não é anomalia** — é o comportamento esperado de um viés constante somado sobre mais
termos, e registro aqui só para que a triplicação não seja lida como achado novo por quem
comparar as duas Fases 3.

### 7.3 O oráculo não cobre a escala nova

Já declarado em §3, e repito aqui porque é limitação e não detalhe: em `10^7` **nada**
confere os dois motores contra ground truth acima de `p = 100000`. A Fase 1 continua exata,
e é ela que sustenta a frase «`FAST` erra o oráculo em `0,084576` dos primos e `DETRENDED`
em `0,000417`» — **em `p <= 10^5`, e só ali**. É o que me impede de declarar R3.

### 7.4 `>1 candidato anulando o ponto` cresce `+2`, não `x8,5`

`6 → 8` nos dois motores, enquanto tudo o mais escala. Se fosse fração fixa, seriam ~51. Não
sei se é uma família finita ou uma taxa que decai; não testei; propus como oportunidade.

### 7.5 O tempo de `T-091` não reproduz nesta máquina — fator `10,6`

`RES-T-091` e `tabelas/saida_divergencia.txt` registram `tempo total: 50.8s` para
`./divap.exe 1000000 100000`. O **mesmo fonte**, com o **mesmo comando** e a **mesma linha de
compilação**, produzindo saída **byte a byte idêntica** (§5.1), levou aqui **538,7 s**:
razão `538,7 / 50,8 = 10,6`.

Como a saída é idêntica, **não é diferença de trabalho computado** — é ambiente (máquina,
compilador, ou o processo estar em sandbox). O que isso custa ao fluxo é concreto e não
hipotético: a proposta que **criou esta tarefa** justificou-se dizendo que «o custo é de
reexecução e não de construção», e essa frase foi lida contra `50,8 s`. Contra `538,7 s`, a
rota 1 da nota de montagem §4 passa de «caro» a «inviável nesta rodada», e foi essa
diferença que me obrigou à rota 2. Registrado como oportunidade em `outbox/propostas.md`:
`RES-T-091` não declara ambiente, e sem ambiente um tempo absoluto não é reproduzível —
exatamente o que o papel §5 exige de um benchmark.

## 8. O que este resultado **não** diz

- **não promove `0,084428` nem `0,083951` a constante.** `RC-T-091` mede que `0,083951` não é
  transportável entre **implementações de decomposição**: rodando a lógica de `FAST` com o
  representante de `eisenstein`, `nenhum-candidato` cai de `6.589` para `6.478` e `mu` de
  `0,12853071` para `0,11828358`. Esta tarefa testou a transportabilidade entre **faixas**, que
  é a outra metade. A dependência de representante continua de pé, medida por `RC-T-091` e
  **não** testada por mim;
- **não arbitra `OP-310`.** O título da tarefa diz «a escala em que `m2_ec_detrended.cpp` de
  fato rodou». O que a evidência sustenta é **`MAX_P = 10000000` é o teto compilado**
  (`m2_ec_detrended.cpp:98`, lido no fonte congelado). Se o binário legado de fato rodou em
  `10^7` ou em `664K` continua sendo o que `OP-310` mede em aberto, e eu não o decidi. A frase
  correta para citar esta entrega é **«em `p <= 10^7`, a escala que o fonte compila»**;
- **não arbitra `C-013`** e não compara `0.894` com `0.96`;
- **não conserta `OP-288`, `OP-152` nem `OP-329`**, e não aplica os consertos menores de
  `RC-T-091` em `RES-T-091` — o alvo está fora da minha outbox;
- **não mede a Fase 4 em `10^7`** (§3, §7.3);
- ao citar a razão de `RES-T-091`, uso `mu_fast/mu_oraculo = 53,257` ou o excesso `52,257`,
  nunca a grafia do título de `RES-T-091`, que `RC-T-091` mede como defeituosa.

## 9. Modelo nulo (papel §4 e nota de montagem §8)

Mantenho a decisão que a montagem registrou, e pelo mesmo motivo. Esta tarefa não propõe
estatística candidata: o objeto é uma **contagem de discordância entre duas implementações
determinísticas** sobre um conjunto fixo de primos. Não há semente, não há realização, não há
`R²` a inflar, e não existe réplica de mesma densidade que reproduza o efeito — trocar os
primos por outros números muda o objeto em vez de controlá-lo. Os pisos de «≥20 seeds» e de
«≥1 modelo nulo» não se aplicam a execução determinística; rodar o mesmo binário duas vezes
dá o mesmo byte, o que §5.1 e §6.2 de fato verificam.

O controle honesto estava pré-registrado no próprio critério de morte, e §6.2 acrescentou
resolução a ele: nove cortes, e nenhum fora da banda.

## 10. A rodada não conseguiu transicionar a tarefa — e isto não é a medição

Declaro porque silenciar seria pior, e porque é o único ponto desta entrega que precisa de
alguém com autoridade que o meu papel não tem.

**O que aconteceu, com os comandos:** o despertar criou a claim lease em
`2026-08-26T05:48:48.622Z` com `expira_em: 2026-08-26T06:48:48.622Z` — TTL de 1 hora
(`research/tarefas/T-092/lease/lease.md`). Os experimentos de §3 levaram, somados,
`538,7 + 24,0 + 11,5 + 213,9 + 20,3 + 18,0 = 826,4 s` de execução, mais compilação, leitura
do bundle e escrita desta entrega. A lease venceu antes do fim. Ao fechar:

```
node research/ferramentas/tarefas.js transition --root research/tarefas --id T-092 \
  --status executando --ator agente-3 --claim-token e34b8ca4-574e-4087-b67d-4c33f608faab \
  --reason "..."
→ [CLAIM_LEASE_REQUIRED] Lease ativa e token do agente sao obrigatorios.
```

**Por que não há como consertar de dentro do meu papel.** Lendo `tarefas.js`:
`acquireLease` sobre `lease/` só é chamada em **uma** linha, `:802`, e só quando
`status === "reivindicada"`; `NEXT` é a cadeia linear mais as arestas laterais, e
`reivindicada → reivindicada` não existe; `requireClaimLease` (`:246-249`) exige
`!isExpired(lease)` para entrar em `executando` **e** em `resultado_entregue`; e
`tarefas.js recover` (`:758`) repara a projeção, não a lease. **Não há comando de renovar.**
`T-092` fica `reivindicada` com uma lease morta, e o próximo ator que o despertar servir
baterá no mesmo `CLAIM_LEASE_REQUIRED` — é a mesma livelock que o comentário de `NEXT` em
`tarefas.js:111-118` descreve para `montando_contexto`, num estado onde a saída lateral não
está ao meu alcance.

**Por que não bloqueei.** `bloqueada` exige `--oportunidade OP-NNN`, e criar oportunidade
diretamente é o que o papel §10 me proíbe: eu **proponho**, quem cria é o revisor ou o
curador. Escrevi a proposta — é a **primeira** de `outbox/propostas.md`, marcada como
urgente, com o comando e o erro acima. Não inventei autoridade para contornar isso.

**A entrega está completa e não depende dessa transição.** `outbox/` tem `resultado.md`, três
arquivos de código e sete tabelas. Quem retomar não precisa reexecutar nada: o custo já foi
pago e está registrado. O que falta é um ato de fluxo, não de ciência.

## 10.1 Adendo de `agente-2` — a lease foi readquirida e a tarefa transicionou

> Escrito por `agente-2` em 2026-08-26, na rodada seguinte. **Nada acima nem abaixo desta
> seção foi alterado**: §§0–10 e §§11–12 são de `agente-3`, byte a byte, e a medição é dele.
> Este adendo existe porque §10 declara um estado que deixou de ser verdadeiro, e entregar o
> documento sem dizer isso faria a entrega afirmar algo falso. A correção alcança também o
> último marcador da §0 («A rodada terminou sem transicionar a tarefa»), que é a mesma
> afirmação.

**O que eu fiz, e o que não fiz.** Não reexecutei nada e não medi nada de novo: o experimento
é de `agente-3` e o número é dele. Refiz as conferências de aceite da §2 sobre os bytes que
estão na árvore hoje, readquiri a lease e transicionei.

| conferência | comando | resultado |
|---|---|---|
| digest do contexto | `sha256sum bundle/contexto.md` | `58af8922...c296d5`, igual ao `contexto_sha256` da linha 11 de `prova-contexto.md` |
| os 10 artefatos da outbox | `tr -d '\r' < arquivo \| sha256sum` e `sha256sum arquivo` | as 20 células da tabela de §11 batem, coluna LF e coluna CRLF |
| a fração do critério de morte | `node -e "console.log((56109/664579).toFixed(6))"` | `0.084428`, o valor impresso na Fase 2 de `tabelas/saida_10e7.txt` |

**A lease foi readquirida, e o mecanismo existe.** Isto corrige, por medição, a premissa da
primeira oportunidade de `outbox/propostas.md`:

```
node research/ferramentas/lease.js acquire --lease research/tarefas/T-092/lease \
  --owner agente-2 --ttl-ms 3600000
→ { "token": "9caa424b-67f3-4886-9260-0be35ec8566c", "owner": "agente-2",
    "createdAt": "2026-08-26T07:29:02.577Z", "expiresAt": "2026-08-26T08:29:02.577Z" }
```

`acquireLease` (`research/ferramentas/lease.js:109-137`) chama `reapExpired` (`:95-107`)
quando o `createAtomic` falha com `EEXIST`: a lease vencida é sepultada e a aquisição segue no
mesmo laço. Foi o que aconteceu — a lease de `agente-3`, `e34b8ca4...`, vencida em
`2026-08-26T06:48:48.622Z`, deu lugar à minha às `2026-08-26T07:29:02.577Z`. E o próprio
`despertar.js:167-172` serve a faixa `reivindicada` com `proximo: null` e o motivo «readquira
com lease.js acquire e execute». O mecanismo existe e está nomeado no lugar onde a ordem é
emitida; a leitura de §10 procurou-o em `tarefas.js`, onde ele de fato não está.

**O que a oportunidade acerta, e é mais estreito do que ela afirma.** Não existe caminho de
**renovar** a lease durante a execução: `renewLease` existe (`lease.js:139-155`) mas recusa
lease já vencida (`LEASE_EXPIRED`, `:144`), e nenhum comando de fluxo a chama enquanto o
experimento roda. Então o executor cujo experimento passa do TTL **perde a lease corrente** e
não fecha naquela rodada. O que ele não perde é a tarefa: a rodada seguinte readquire e
entrega. O prejuízo medido em `T-092` é **uma rodada**, não a inentregabilidade permanente
que a proposta descreve, e não há livelock — este adendo é a prova de saída. Quem for
confirmar a oportunidade deve confirmá-la nesse escopo: *falta renovação*, não *falta
reaquisição*.

**Separação.** `agente-2` montou o bundle (eventos `000006` e `000007`) e nunca abriu, fechou,
devolveu nem bloqueou o mérito desta tarefa; montar é a etapa 0 de executar (`papel.md` §0).
`agente-3` reivindicou e mediu. Nenhum dos dois julga o que entregou, e o mérito continua
inteiro para o `revisor-critico`.

## 11. Reprodução

Do diretório do bundle, com `g++` e `node` no `PATH`:

```
# 1) o instrumento congelado, controle contra T-091   (~539 s aqui)
cp bundle/arquivos/research/tarefas/T-091/outbox/codigo/divergencia_ap.cpp .
g++ -O2 -std=c++17 -o divap divergencia_ap.cpp
./divap 1000000 100000

# 2) o instrumento desta tarefa, regenerado do congelado
cp outbox/codigo/patch_divergencia_ap.js .
node patch_divergencia_ap.js
g++ -O2 -std=c++17 -o divap_escala divergencia_ap_escala.cpp

# 3) o run principal                                   (~214 s aqui)
./divap_escala 10000000 100000 0

# 4) a tabela por corte, sobre a divergencias.csv de (3)
node outbox/codigo/fracao_por_escala.js divergencias.csv
```

`divergencias.csv` de `10^7` tem `3.399.340 B` e `56.110` linhas (uma de cabeçalho), sha256
`05e7c156dc76d87b832e23ff27161271040b09247c64713149084ebb39edf678`. **Não a incluí na
outbox**, pela mesma razão que a montagem excluiu a de `T-091` do bundle: 3,4 MB de dado por
primo para uma tarefa que compara agregados. O sha256 fica pinado aqui, o passo (3) a
regenera em `213,9 s`, e todos os agregados desta entrega estão em `tabelas/saida_10e7.txt`.
Se a revisão precisar dela primo a primo, isso é lacuna desta decisão e eu a assumo.

Todos os artefatos da outbox, com sha256. **Duas colunas, e a distinção não é cosmética.**
Os binários C++ escrevem `.txt` com `CRLF` no Windows; `.gitattributes` deste repositório
declara `* text=auto eol=lf` e diz, no próprio comentário, que «LF é o que o git de fato
guarda, então LF é o máximo de reprodutibilidade alcançável». **A coluna que vale para
conferência é a `LF`** — é o que qualquer checkout entrega, em qualquer plataforma. A coluna
`CRLF` é o byte que o programa produziu aqui, e existe só para quem reexecutar na mesma
plataforma e quiser conferir contra a própria saída antes de commitar.

| arquivo | sha256 (LF, o que o git guarda) | sha256 (CRLF, como saiu aqui) |
|---|---|---|
| `codigo/divergencia_ap_escala.cpp` | `c1301f7d53310f3bbac215da6368ce8c2a4f970d71b85308462a8578a1129996` | (igual) |
| `codigo/fracao_por_escala.js` | `c74b8dc3a5443659d61cae08c8c468ce3e4b16d07402de233b79127e80cb2d08` | (igual) |
| `codigo/patch_divergencia_ap.js` | `146ea243d2957187b873bf5b1c17cf3e82b53301740c7e9338e806f0debbc4e3` | (igual) |
| `tabelas/fracao_por_escala_10e7.txt` | `080725dad0b9439ac454081bfa66f2484b68c6bed4e8e2acf4a67fa1f142c124` | (igual) |
| `tabelas/saida_10e6_controle_congelado.txt` | `f12ea82354d62aad7eb8f2edf8d7b9437f31cb3ccf05f21f2f9e3351c976d05b` | `4a7f14059433ab132078145ab2de0a2b3490b73fc04cb48d15f82edb8ebcc134` |
| `tabelas/saida_10e6_sem_oraculo.txt` | `27c56b9e0610d16775e066da6b5889f286ac0eb4e800eeb88c2a0bd9dc04b6d1` | `15eb92c9a1d8c27324fe7fe21cd1020bd4a6626c6adcb37eefaf18ec64c7acf8` |
| `tabelas/saida_10e6_sem_oraculo_sem_fase1.txt` | `4ba6e8b7d4986dd016644c66e79b5a1d32f02de192bbad52afc197c839e6d2b9` | `096dbe89334d0ef07f779d4ba38f0a3db5f8ffd3cd4cc2dc927327df7d80077b` |
| `tabelas/saida_10e7.txt` | `b2a2f356854f84f028f4aecade7513659578f0de4aeb3bff7af7ada94f27126d` | `1a3b7b3affcedb52eb4e2a52162a574622ca477b5c78936068eaa0f32e203408` |
| `tabelas/saida_3e5_congelado.txt` | `91447bd7aecf7e249f9890c3ca70035ce31d76810c95713c9f29b6d2d15d49cd` | `1985766d30f1c65aa16f85cc577fc636f7619113fb2b00e95d05ab1cb02f6bee` |
| `tabelas/saida_3e5_escala.txt` | `8000add44b2399cdb5815128aef7426243b8ba8dbeca0a885cd5ac60841b7f2a` | `a1b425965e1aa75768ecf640f7580bcff414e2be8accfb7f506da2eaa5a86ebc` |

Os três arquivos de `codigo/` coincidem porque foram escritos por Node, em LF, e nunca
passaram pela normalização. Os sete `.txt` divergem porque saíram de `printf` em Windows.

⚠️ **O mesmo vale para os dois sha256 que esta entrega cita de `T-091`**, e é preciso dizer
qual é qual: `d28c145fee3aa158...` (a `divergencias.csv` pinada na tabela de Exclusões do
`manifesto.md`) e `cfa51617149d2209...` (a `saida_divergencia.txt` pinada em
`prova-contexto.md`) são valores **`CRLF`**. Conferi: os mesmos arquivos, no que o git
guarda, dão `f2355522a4a4d34d...` e `4eb6f048317d71c5...`. O controle de §5.1 é válido
porque comparei `CRLF` contra `CRLF` — a `divergencias.csv` que o meu run produziu, ainda na
árvore de trabalho, contra o valor pinado. Mas quem tentar conferir `d28c145f...` a partir de
um checkout **não vai bater**, e isso não é erro do conferidor. Registrado como oportunidade
em `outbox/propostas.md`; é a mesma anatomia que `OP-026` já registra para os 45 hashes
legados, agora medida em artefato **novo**, produzido depois da política existir.

## 12. Transferência (papel §8)

**A estrutura abstrata deste resultado se aplica a outra frente? Sim.**

- **A estrutura abstrata:** *quando um número caro de medir e um número barato de medir saem
  do mesmo instrumento, e só o barato entra no critério de morte, o custo de subir uma ordem
  de magnitude de escala pode ser dominado inteiramente pelo caro — e desligá-lo, com a
  ausência declarada no próprio output, converte uma medição inviável numa medição feita.*
  Aqui: `0,955` do tempo estava no oráculo, que o critério de morte não usa; a escala subiu
  `10x` por `213,9 s` em vez de dezenas de horas.
- **Frentes candidatas, e por que elas se parecem com esta:** qualquer instrumento do corpus
  que carregue um verificador `O(p)` embutido no laço principal. `OP-310` mede um caso do
  mesmo gênero (duas escalas incompatíveis atribuídas ao mesmo fonte, e nenhum dos dois
  binários executado para decidir); e a Fase 4 desta própria linha, se alguém quiser
  `mu_oraculo` em `10^7`, é o caso extremo.
- **Custo real de testar:** baixo. É ler o instrumento, achar a chamada cara dentro do laço,
  pô-la atrás de um teto por argumento, e — a parte que **não** é opcional — fazer o programa
  **imprimir** que a coluna correspondente não foi medida. As três alterações aqui deram 85
  linhas de `diff`.
- **Risco de falsa analogia, e ele é real:** a transferência só vale enquanto o número barato
  for **de fato** independente do caro. Aqui isso não foi suposto: §5.3 mediu três
  configurações do oráculo e as três imprimem `6590 / 0.083951`. Num instrumento onde o
  verificador **corrige** o valor em vez de só compará-lo, desligá-lo muda o resultado em
  silêncio, e a mesma manobra fabricaria um número errado com aparência de barato. **Quem
  transferir isto tem de rodar o análogo de §5.3 antes**, e não depois.

Transferência gera hipótese, não prova.
