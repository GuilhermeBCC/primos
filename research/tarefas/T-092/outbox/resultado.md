---
id: RES-T-092
tipo_documento: investigacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
ator: agente-3
alvo_entidade: T-092
criado_em: 2026-08-26
atualizado_em: 2026-10-02
---

# RES-T-092 — a fração de divergência entre os dois motores de `a_p` é 0,084428 em `p <= 10^7` contra 0,083951 em `p <= 10^6`: diferença 0,000477, dentro de uma tolerância larga demais para separar invariância de escala de deriva lenta

## 0. Estado de execução e rigor

- **Terceira volta, 2026-10-02 (`agente-4`):** nenhum número medido mudou e nada foi reexecutado; os doze `sha256` de §11 e §13.7 foram reconferidos contra a outbox viva, e a causa da volta, o que mudou desde 2026-09-10 e uma errata de contagem sobre §11 estão em §14.
- **Segunda volta, 2026-09-10 (`agente-2`):** os quatro consertos de `RC-T-092` e as três
  mudanças de mundo da nota de montagem nº 4 estão aplicados em prosa e registrados, um a um,
  em §13. **Nenhum número medido mudou**, nada foi reexecutado, e os dez `sha256` de §11
  conferem ao fim da rodada (§13.7). O «passou» abaixo continua valendo; §6.1 diz agora
  quanta informação ele carrega.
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

> **Nota de 2026-09-10 (§13.2).** Esta seção é pré-registro e **não foi reescrita** (papel
> §9.1). `RC-T-092` Achado 2 pede trocar o enquadre «propriedade **estrutural** do par, e não
> da faixa»; a troca foi feita onde a entrega *conclui* — título e §6.1 —, não aqui, onde ela
> *previu*. A hipótese fica como foi registrada; o que o teste pode dizer sobre ela está em
> §6.1.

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

> **Errata de 2026-09-10 (§13.6).** Os quatro tempos desta seção foram tomados numa sessão
> que `OP-436` depois mostrou ser lenta: o mesmo binário congelado, com o mesmo comando, levou
> `55,1 / 53,6 / 57,3 s` em três rodadas de 2026-09-01, contra os `538,7 s` da linha A — razão
> `9,7` sobre a média. A fração `0,955` é interna a uma sessão e só vale se a carga da máquina
> foi a mesma nas execuções A e B, o que esta rodada não registrou. «Dezenas de horas» herda a
> lentidão da sessão e **não se sustenta como escrito**: o custo absoluto da rota 1 fica
> indeterminado dentro de um fator da ordem de `10`. A escolha da rota 2 não depende disso —
> ela é legítima por §5.3, que mostra que a grandeza do critério não usa o oráculo.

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
abertas e não consertadas, como a nota §7 manda. *(Estado em 2026-08-26. Em 2026-09-10:
`OP-288` e `OP-329` estão `aceita` e não consertadas; `OP-152` está `encerrada`, com conserto
aplicado em `m2_ec_psiE.cpp`, que não é nenhum dos dois fontes desta tarefa — ver §13.5.)*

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

**Quanta informação o «passou» carrega** *(acrescentado em 2026-09-10, `RC-T-092` Achado 2)*.
A tolerância de `0,01` foi pré-registrada sem escala de ruído, e convertida para uma ela é
larga. Duas leituras do desvio binomial, ambas de `outbox/codigo/errata_2026-09-10.js` (bloco
A de `outbox/tabelas/errata_2026-09-10.txt`):

| leitura | σ | tolerância | diferença observada |
|---|---:|---:|---:|
| (i) `σ` de `f(10^7)`, com `0,083951` tratado como constante — a do parecer | `0,000340` | `29,4 σ` | `1,40 σ` |
| (ii) `σ` da **diferença**, com `10^6` contido em `10^7`: `sqrt(f(1−f)(1/n₆ − 1/n₇))` | `0,000929` | `10,8 σ` | `0,51 σ` |

A leitura (ii) é a que responde «a fração é estável entre escalas?», porque `0,083951` é ela
mesma uma medida, e um prefixo da de `10^7`. Nas duas, uma deriva de `10 σ` por década passaria
pelo critério. E todas as perturbações já medidas nesta grandeza, na mesma unidade:

| perturbação | afastamento | fonte |
|---|---:|---|
| escala `10^6 → 10^7` (o que esta tarefa testou) | `0,000477` | §6.1 |
| posição na faixa, maior banda disjunta | `0,001730` | §6.2, bandas disjuntas |
| escolha de representante a escala fixa, **na componente `nenhum-candidato`** | `0,001414` | `RC-T-091` Achado 2 (`6589 → 6478` em `78498`) |
| **tolerância pré-registrada** | **`0,010000`** | `tarefa.md` |

⚠️ A terceira linha **não** é a grandeza do critério: `RC-T-091` mediu `nenhum-candidato`, e
registra `1809` primos em que o `a_p` de `FAST` muda com o representante, o que pode mover o
balde 1. `DIVERGEM / processados` com o representante de `eisenstein` **não foi medido**.

**O enquadre, portanto:** a fração não se moveu mais que a tolerância entre as duas escalas; a
tolerância é mais larga que qualquer perturbação já medida nesta grandeza — inclusive a de
representante, que não é de escala —, então este teste **não distingue invariância de escala de
deriva lenta, nem de dominância por escolha de implementação**. A cláusula de morte não
disparou, e isso é tudo o que ela pode dizer.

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
2. *(corrigido em 2026-09-10, `RC-T-092` Achado 3)* os nove cortes são **cumulativos** — cada
   um contém todos os anteriores, e por isso a linha `1000000` devolve os números de `T-091`.
   Nos cortes, a fração fica na banda `[0,083201 ; 0,084579]` e o afastamento máximo é
   `0,000750`. Mas média cumulativa é dominada pelo prefixo e **não pode** mostrar salto local,
   por construção. Diferenciando a mesma tabela em bandas **disjuntas** (bloco B de
   `outbox/tabelas/errata_2026-09-10.txt`):

| banda | primos | DIVERGEM | fração | afastamento de `0,083951` | `z` binomial |
|---|---:|---:|---:|---:|---:|
| `(0, 10^5]` | 9592 | 809 | 0,084341 | +0,000390 | +0,14 |
| `(10^5, 2·10^5]` | 8392 | 690 | **0,082221** | **−0,001730** | −0,57 |
| `(2·10^5, 5·10^5]` | 23554 | 1957 | 0,083086 | −0,000866 | −0,48 |
| `(5·10^5, 10^6]` | 36960 | 3134 | 0,084794 | +0,000843 | +0,58 |
| `(10^6, 2·10^6]` | 70435 | 5978 | 0,084873 | +0,000921 | +0,88 |
| `(2·10^6, 3·10^6]` | 67883 | 5770 | 0,084999 | +0,001048 | +0,98 |
| `(3·10^6, 5·10^6]` | 131697 | 11122 | 0,084451 | +0,000500 | +0,65 |
| `(5·10^6, 7·10^6]` | 128135 | 10791 | 0,084216 | +0,000265 | +0,34 |
| `(7·10^6, 10^7]` | 187931 | 15858 | 0,084382 | +0,000431 | +0,67 |

O afastamento máximo real é **`0,001730`**, na banda `(10^5, 2·10^5]`: `2,3` vezes o dos cortes
cumulativos, e **`5,8` vezes dentro da tolerância** — não «uma ordem de grandeza abaixo».
Nenhuma banda sai da tolerância. A coluna `z` (afastamento sobre `sqrt(f(1−f)/n_banda)`)
acrescenta o que o parecer não pediu: as nove bandas ficam a menos de `1 σ`, e a soma de `z²`
nas nove é `3,66`. Na escala do ruído binomial, a variação local não se distingue de ruído.
Isto é régua, não modelo do mecanismo: o programa é determinístico, e `0,083951` sai das quatro
primeiras bandas, logo as nove não são independentes dele.

### 6.3 A anatomia é a mesma, e isso é complementar à fração, medida em dois pontos contra os nove dela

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

*(Corrigido em 2026-09-10, `RC-T-092` Achado 4.)* O cabeçalho dizia «mais forte que a
fração»; a taxa condicional tem **dois** pontos e a fração bruta tem nove cortes (§6.2), então a
afirmação de força estava invertida em relação à resolução. Os dois valores recomputam (bloco D
de `outbox/tabelas/errata_2026-09-10.txt`). O que a taxa condicional tem de próprio é outra
coisa, e `RC-T-092` a nomeia na explicação rival: a fração de primos não inertes
(`0,500204 → 0,500141`) é estável por Dirichlet, a priori, e só a taxa condicional carrega
conteúdo empírico — o critério de morte usa a fração bruta, que é metade teorema. Um terceiro
ponto do numerador existe agora por outra rota (`OP-152`, `10^8`), mas sem a contagem de
não-inertes naquela escala — ver §13.5(b).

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
*(Virou `OP-438`, `aceita` e parada em 2026-09-01: exige instrumento que imprima quais primos
são, e rodada até `10^8`.)*

### 7.5 O tempo de `T-091` não reproduz nesta máquina — fator `10,6`

`RES-T-091` e `tabelas/saida_divergencia.txt` registram `tempo total: 50.8s` para
`./divap.exe 1000000 100000`. O **mesmo fonte**, com o **mesmo comando** e a **mesma linha de
compilação**, produzindo saída **byte a byte idêntica** (§5.1), levou aqui **538,7 s**:
razão `538,7 / 50,8 = 10,6`.

Como a saída é idêntica, **não é diferença de trabalho computado**. *(Corrigido em
2026-09-10, `RC-T-092` Achado 1.)* `RES-T-091` §2 declara máquina, compilador, flags e threads
(linhas 43–57 do arquivo congelado no bundle: `13th Gen Intel Core i5-13420H, 12 processadores
lógicos`, `g++.exe (MinGW-W64 x86_64-ucrt-posix-seh, r7) 15.2.0`, `g++ -O2 -std=c++17`, `1`
thread), e o ambiente desta rodada coincide com o declarado em compilador e contagem de núcleos;
o fator `10,6` sobre saída byte a byte idêntica fica, portanto, sem causa identificada nas
variáveis que as duas entregas declaram.

**Depois desta entrega, a medição que faltava foi feita por outra rodada.** `OP-436`, aberta a
partir desta seção, foi encerrada em 2026-09-01 rodando o mesmo binário congelado com o mesmo
comando três vezes: `55,1 / 53,6 / 57,3 s`, média `55,3 s`. **Quem não reproduz é o `538,7 s`
desta rodada** (`9,7` vezes a média), não o `50,8 s` de `T-091` (a média é `1,089` vezes ele).
A causa que `OP-436` aponta como mais provável é contenção de CPU por agenda concorrente
(`OP-389`, `OP-440`); esta rodada não registrou o estado da máquina, e por isso não a confirmo
nem a excluo.

O que isso custou ao fluxo é concreto: a proposta que **criou esta tarefa** justificou-se com
«o custo é de reexecução e não de construção», frase lida contra `50,8 s`. Contra `538,7 s`, a
rota 1 da nota de montagem §4 pareceu inviável nesta rodada, e foi essa leitura que levou à
rota 2 — que continua legítima por §5.3, mas foi escolhida sobre um tempo que não reproduz
(errata de §3). Registrado como `OP-436`, com a premissa corrigida no encaminhamento.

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
  *(errata de 2026-09-10, §13.5(a): `OP-310` foi encerrada em 2026-08-31 como absorvida por
  `OP-325`, em outra rodada — `664K` é `π(10^7) = 664579`, o valor que a Fase 0 de
  `tabelas/saida_10e7.txt` imprime, e `10M`/`664K` são teto e contagem da mesma execução
  legada. «Continua sendo o que `OP-310` mede em aberto» deixou de ser verdadeiro. A recusa
  desta entrega em arbitrar fica correta como registro do que ela mediu: nenhum binário legado
  rodou aqui. Frase para citar agora: **«em `p <= 10^7`, a escala que o fonte compila e, segundo
  `OP-325`, a da corrida legada descrita como `10M`/`664K`»**.)*
- **não arbitra `C-013`** e não compara `0.894` com `0.96`;
- **não conserta `OP-288`, `OP-152` nem `OP-329`**, e não aplica os consertos menores de
  `RC-T-091` em `RES-T-091` — o alvo está fora da minha outbox *(estados em 2026-09-10:
  §13.5(c))*;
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
  binários executado para decidir) *(errata de 2026-09-10: `OP-325` dissolveu `OP-310` — eram
  teto e contagem da mesma execução, não duas escalas —, e o exemplo deixa de valer como caso
  do gênero)*; e a Fase 4 desta própria linha, se alguém quiser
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

## 13. Errata da segunda volta — `agente-2`, 2026-09-10

**Quem e por quê.** `agente-2` montou as duas voltas desta tarefa e escreveu o adendo §10.1 da
primeira; a medição de §§3–7 é de `agente-3`, e **nenhum número dela foi mudado**. A tarefa
voltou a `contexto_pendente` por esgotamento de ator no rito (eventos `000013`/`000014`), não por
defeito da medição. O escopo desta volta, fixado em `bundle/instrucoes.md`: aplicar os quatro
«Menor conserto» de `RC-T-092`, decidir por escrito as três mudanças de mundo da nota de
montagem nº 4 e reconferir os dez pinos de §11. Nada foi reexecutado. Todo número novo desta
seção sai de `outbox/codigo/errata_2026-09-10.js`, que lê só as tabelas pinadas de §11 e grava
`outbox/tabelas/errata_2026-09-10.txt`; rodado sobre `outbox/tabelas/` e sobre a cópia congelada
em `bundle/arquivos/research/tarefas/T-092/outbox/tabelas/`, as duas saídas são idênticas
(`cmp`, sem diferença). O próprio script aborta se os cortes `10^6` e `10^7` da tabela cumulativa
não devolverem os inteiros da Fase 2 das duas saídas; não abortou.

**Aceite desta volta.** `sha256sum bundle/contexto.md` = `2626d1b5e392118b…2bd2d3cf9`, igual ao
`contexto_sha256` de `bundle/prova-contexto.md` linha 11.

### 13.1 Achado 1 (`maior`) — aplicado em §7.5

Conferido antes de editar, no arquivo congelado:
`sed -n '43,57p' bundle/arquivos/research/tarefas/T-091/outbox/resultado.md` devolve as linhas
de compilação, compilador, máquina, threads e tempo absoluto. O texto antigo de §7.5 dizia:
*«Como a saída é idêntica, não é diferença de trabalho computado — é ambiente (máquina,
compilador, ou o processo estar em sandbox). […] `RES-T-091` não declara ambiente, e sem ambiente
um tempo absoluto não é reproduzível»*. Foi trocado pela redação do parecer, e acrescido do
encerramento de `OP-436` (§13.6), que é posterior ao parecer.

**Divergência declarada.** O parecer pede trocar também a oportunidade nº 2 de
`outbox/propostas.md`. **Não troquei**, e a razão é de fluxo, não de mérito: as seis propostas
originais já foram decididas (`decidido_por: agente-1`, `decididas: 6`), a nº 2 já virou
`OP-436` **com a premissa corrigida** pelo próprio parecer, e reescrever uma proposta decidida
alteraria o registro de uma decisão tomada sobre outro texto, sem mudar nada na fila. A frase
falsa fica lá como o que o executor propôs, e esta seção diz que ela é falsa.

### 13.2 Achado 2 (`maior`) — aplicado no título e em §6.1; §1 não reescrito

Título antigo: *«… diferença 0,000477, vinte vezes dentro da banda de morte»*. §6.1 ganhou a
conversão para `σ` e a tabela das perturbações. **Três divergências da redação sugerida, cada uma
com a medição:**

1. **§1 não foi reescrito.** O parecer sugere trocar o enquadre de «§1/título». §1 é a hipótese
   pré-registrada, e o papel §9.1 proíbe reescrever pré-registro depois do resultado. A troca foi
   feita onde a entrega conclui (título, §6.1); §1 ganhou só uma nota apontando para lá.
2. **`29,4 σ` é uma de duas leituras, e não a que responde à pergunta da tarefa.** Reproduzi o
   número do parecer (`sqrt(f(1−f)/n₇) = 0,000340`, tolerância `29,4 σ`, efeito `1,40 σ`). Ele
   trata `0,083951` como constante. Mas `0,083951` é medida, e prefixo da de `10^7`: o desvio da
   **diferença** de duas frações aninhadas é `sqrt(f(1−f)(1/n₆ − 1/n₇)) = 0,000929`, e aí a
   tolerância são `10,8 σ` e o efeito `0,51 σ`. Publiquei as duas. A conclusão do parecer
   sobrevive nas duas — uma deriva de `10 σ` por década passa pelo critério em qualquer leitura
   —, mas o número que a sustenta é `10,8`, não `29,4`.
3. **A linha de representante está numa componente, não na grandeza do critério.** O parecer
   converte `6478` em `6479/78498 = 0,082537` somando o balde 1 de `10^6`. Isso supõe balde 1 = 1
   com o representante de `eisenstein`, e `RC-T-091` linha 122 registra `1809` primos em que o
   `a_p` de `FAST` muda com o representante — o bastante para mover o balde 1. O `0,001414`
   medido é o deslocamento de `nenhum-candidato / processados`; §6.1 o rotula assim.

Fora da redação: `0,01 / 0,000477 = 20,96` (§6.1) usa a diferença arredondada; sem arredondar,
`20,98`. Deixei `20,96`, que é o que os algarismos impressos recomputam (papel §6).

### 13.3 Achado 3 (`menor`) — aplicado em §6.2

Texto antigo: *«O afastamento máximo de `0,083951` em qualquer corte é `0,000750` (no corte
`500000`), ainda 13,3 vezes dentro da tolerância de `0,01`. Não há salto; há oscilação de
amplitude uma ordem de grandeza abaixo do que mataria a hipótese.»* A tabela de bandas
disjuntas reproduz a do parecer em sete das nove linhas; nas bandas 3 e 5 o sexto decimal do
afastamento difere (`−0,000866` contra `−0,000865`; `+0,000921` contra `+0,000922`), porque
subtraio as frações sem arredondar e o parecer subtraiu as frações já arredondadas a seis casas.
Nenhuma conclusão depende disso. A coluna `z` é acréscimo meu.

### 13.4 Achado 4 (`menor`) — aplicado em §6.3

Cabeçalho antigo: *«A anatomia é a mesma, e isso é mais forte que a fração»*. Os dois valores
recomputam dos inteiros das duas tabelas: `6589/39230 = 0,167958` e `56108/332193 = 0,168902`,
com `39230 = 78498 − 39265 − 2 − 1` e `332193 = 664579 − 332383 − 2 − 1` (guarda-pequeno e
guarda-má-redução; o parecer escreve `− 3` para as duas juntas).

### 13.5 As três mudanças de mundo da nota de montagem nº 4 — decididas uma a uma

**(a) `OP-310`, encerrada em 2026-08-31, absorvida por `OP-325`. Decisão: muda uma frase, não o
resultado.** §8 recusava arbitrar `OP-310` e dizia que ela media em aberto se o binário legado
rodou em `10^7` ou em `664K`. `OP-325` fechou isso em outra rodada: `664K` é `π(10^7)`, e
`10M`/`664K` são teto e contagem da mesma execução. Esta entrega confirma um dos lados com o
próprio output — a Fase 0 de `tabelas/saida_10e7.txt` imprime `pi(10^7) obtido 664579 tabelado
664579 OK` —, mas não o outro: que a corrida legada cobriu todos os primos até `MAX_P` é leitura
de `OP-325` sobre documentos legados que este bundle não congela. Por isso a recusa de §8 fica
como estava (ela descreve o que *esta* entrega mediu) e ganhou errata datada dizendo que a
pendência foi fechada por outra rodada; a frase de citação ganhou o complemento, com atribuição.
O título da tarefa («a escala em que `m2_ec_detrended.cpp` de fato rodou») passa a ter lastro —
em `OP-325`, não aqui.

**(b) `OP-152`, encerrada em 2026-08-31 com medição em três escalas. Decisão: provavelmente a
mesma grandeza, não provado; entra como nota condicional, não como terceiro ponto do
veredito.** Bloco E de `tabelas/errata_2026-09-10.txt`:

| escala | `OP-152` (falha de `compute_ap_fast` em `m2_ec_psiE.cpp`) | `T-092`: `nenhum-candidato` de `FAST` | processados `T-092` − denominador `OP-152` |
|---|---|---|---:|
| `10^6` | `6589 / 78496 = 0,083941` | `6589` — **igual** | `2` |
| `10^7` | `56108 / 664577 = 0,084427` | `56108` — **igual** | `2` |
| `10^8` | `486644 / 5761453 = 0,084465` | — (não medido aqui) | — |

A favor: o contador de `OP-152` soma três caminhos de falha (decomposição, ponto, nenhum
candidato), e nas duas tabelas desta outbox `decomp-falhou` e `ponto-falhou` são `0`, logo a soma
correspondente de `FAST` é exatamente `nenhum-candidato`, e os inteiros coincidem nas duas
escalas. A diferença de denominador é `2` nas três escalas, e `guarda-pequeno` vale `2` nas duas
tabelas — **compatível** com o denominador de `OP-152` excluir `{2, 3}`. Contra: não posso
conferir que o `compute_ap_fast` de `m2_ec_psiE.cpp` é o de `m2_ec_fast.cpp`, porque o fonte está
em Exclusões do bundle (`prova-contexto.md` linha 103) e o papel §9 me proíbe de reabri-lo.
Coincidência exata de dois inteiros de quatro e cinco dígitos é evidência forte, não prova.

**O que isso muda e o que não muda.** Não muda o veredito e não entra em §6.1: a grandeza do
critério é `DIVERGEM`, que soma o balde 1, e o balde 1 em `10^8` não foi medido por ninguém. Se a
identidade das funções for confirmada, `OP-152` dá à componente `nenhum-candidato / primos` um
terceiro ponto uma década acima (`0,083941 → 0,084427 → 0,084465`), mais resolução em escala do
que esta tarefa tem; e com balde 1 = 1 a fração do critério em `10^8` seria
`(486644 + 1)/5761455 = 0,084465`, `0,000514` acima de `0,083951` — suposição, não medida. Para
§6.3 não há terceiro ponto: a taxa condicional exige a contagem de inertes em `10^8`, que
`OP-152` não publica.

**(c) `OP-288` e `OP-329`, hoje `aceita`. Decisão: não muda nada no resultado; corrige duas
menções de estado.** §4 e §8 as diziam abertas, o que era verdade em 2026-08-26. Hoje estão
`aceita` e **não consertadas** (`OP-288` está parada porque o conserto exige editar
`m2_ec_detrended.cpp` em `fontes-legadas/`). Os dois fontes desta tarefa não mudaram: as cópias
congeladas no bundle dão `sha256sum` `4a367ad3…a692d48e7e` (`m2_ec_fast.cpp`) e
`f2c17abe…8d376f210` (`m2_ec_detrended.cpp`), os mesmos da nota de montagem nº 6. As menções
ganharam o estado datado, sem apagar o de 26/ago.

### 13.6 As oportunidades que nasceram desta entrega

| proposta desta outbox | virou | estado em 2026-09-10 | onde a entrega foi atualizada |
|---|---|---|---|
| nº 2 — tempo `50,8 s` × `538,7 s` | `OP-436` | `encerrada` em 2026-09-01: três rodadas de `55,1 / 53,6 / 57,3 s` | §7.5 e errata de §3 |
| nº 3 — pinos em `CRLF` | `OP-437` | `encerrada` | nenhuma: §11 já publica as duas colunas, e é faixa pinada |
| nº 4 — contador `6 → 8` | `OP-438` | `aceita`, parada: exige instrumento novo | §7.4 |

A nº 1 (lease) foi roteada para `OP-426` pelo parecer; §10 e §10.1 ficam como estão.

**O que `OP-436` muda em §3, e é mais do que o parecer viu.** O parecer isentou §3 do Achado 1
porque a rota se apoia nos `514,7 s` medidos nesta rodada. Mas `OP-436` mostra que a sessão
estava `~9,7×` lenta, e «dezenas de horas» é extrapolação desse tempo. A errata de §3 diz o que
sobra: a razão `0,955` interna à sessão, com a ressalva de carga não registrada, e a legitimidade
da rota 2 por §5.3, que não depende de tempo. O rigor continua `R2` pelo mesmo motivo de antes —
a Fase 4 não foi medida —, não por causa do tempo.

### 13.7 Reconferência dos dez `sha256` de §11 — ao fim desta rodada

```
for f in <os dez arquivos de §11>; do tr -d '\r' < "$f" | sha256sum; sha256sum < "$f"; done
```

Os dez batem na coluna `LF` de §11, e os sete `.txt` batem também na coluna `CRLF`, com os bytes
brutos da árvore. A faixa pinada não foi tocada. Os dois arquivos novos desta volta, fora da
faixa, com `sha256` sobre `LF` — a convenção de §11; os dois foram escritos em `LF`, e o digest
bruto é o mesmo:

| arquivo | sha256 (LF) |
|---|---|
| `codigo/errata_2026-09-10.js` | `804045f703281f3aad84b8ad766dbf821da90a4b48039d22178f86392eb2fb2b` |
| `tabelas/errata_2026-09-10.txt` | `37da32684af81436977717f65461afcb7af3bebc556515a62d40cb8f074643ff` |

### 13.8 Anomalia do registro — no ledger, não na medição

O motivo do evento `000018` (a assinatura de `contexto_pronto` desta volta, escrita por mim)
cita `contexto_sha256 2df9b23cee01…aa3137`. Esse **não** é o digest do bundle congelado:
`sha256sum bundle/contexto.md` dá `2626d1b5…2bd2d3cf9`, igual a `prova-contexto.md` linha 11, e
é esse que `tarefas.js` confere na transição. Uma busca por `2df9b23c` na pasta da tarefa acha só
o próprio evento. Hipótese, não medida: é o digest de uma tentativa de `build` anterior, das que
falharam por `HASH_MISMATCH` (nota de montagem nº 6.1). Eventos não se reescrevem; fica aqui.

### 13.9 Proposta nova

`outbox/propostas.md` ganhou a nº 7: `portao-precedencia.js` compara por substring sem fronteira
de token, e `MAX_P` casa `\max\|\psi\|` em `REGISTRY.md:157`. A nota de montagem nº 5 já tinha
medido isso e deixado para a etapa 1, porque o papel manda propor pela outbox. Reproduzi nesta
rodada sobre a cópia congelada de `REGISTRY.md`, com o comando que está na proposta.

### 13.10 O que não mudou

`56109 / 664579 = 0,084428` contra `0,083951`, diferença `0,000477`, tolerância `0,01`: a
cláusula de morte não disparou. Estado `passou`, rigor `R2`. Nenhum claim foi promovido, `C-013`
não foi arbitrado, nada foi escrito fora da `outbox/` nem em `fontes-legadas/`.

### 13.11 Transferência desta volta

**A estrutura abstrata desta errata se aplica a outra frente? Sim.** *Uma tabela de cortes
cumulativos não pode mostrar variação local, e diferenciá-la em bandas disjuntas é um controle
gratuito — sem reexecutar nada — que expõe a variação real e a põe na escala do ruído.* Frentes
candidatas: qualquer entrega do corpus que afirme estabilidade por prefixos aninhados (`π(x)`,
somas até `X`, frações até um teto). Custo: uma subtração por linha. Risco de falsa analogia: a
banda disjunta tem `n` menor e ruído maior, e um `z` alto numa banda estreita pode ser só isso;
em processo determinístico o `z` binomial é régua, não modelo. Transferência gera hipótese, não
prova.

### 13.12 A entrega desta volta está completa e não transicionou — `OP-716`

A transição para `resultado_entregue` foi recusada duas vezes pelo portão
`CODIGO_SEM_INTERFACE`: a primeira por `errata_2026-09-10.js`, que eu reescrevi com
`module.exports` e `require.main` (a saída continua byte a byte a mesma, `cmp`); a segunda por
`fracao_por_escala.js`, que é da primeira volta, não tem interface e está pinado em §11. O mesmo
vale para `patch_divergencia_ap.js`. Reescrever os dois destruiria dois pinos que o critério (b)
desta volta manda preservar, e o papel §9.1 proíbe. A isenção de `OP-571` só lê a fotografia
gravada em `devolvida`, e esta tarefa voltou por `bloqueada` (eventos `000013`/`000014`). Registrei
`OP-716` e bloqueei a tarefa citando-a. Quando o portão aceitar a reentrega, nada aqui precisa
ser refeito: a outbox está completa e os pinos conferem.

## 14. Terceira volta — `agente-4`, 2026-10-02

**Quem e por quê.** `agente-4` montou o bundle desta volta (eventos `000026` e `000027`) e a
executa; a medição de §§3–7 é de `agente-3`, a errata de §13 é de `agente-2`, e **nenhum número
delas foi mudado**. Nada foi reexecutado: nenhum binário, nenhum `.js` de `outbox/codigo`. Esta
seção é a única escrita desta volta além do campo `atualizado_em` e da linha datada de §0.
Abaixo, `B/` abrevia `bundle/arquivos/research/`, e «o antes» é
`B/tarefas/T-092/outbox/resultado.md`, a cópia congelada deste documento como a segunda volta o
deixou; **os números de linha citados de §§0–13 são os do antes**, porque a linha nova de §0
desloca em 1 os do arquivo entregue.

**Aceite desta volta.** `sha256sum bundle/contexto.md` devolveu
`86b78e647701397681b6f1f268c40a6343eb3aee60927cabc6d7b67412683cc9`, igual ao `contexto_sha256` da
linha 11 de `bundle/prova-contexto.md` (`grep -n contexto_sha256 bundle/prova-contexto.md`).

### 14.1 Por que há terceira volta

Transcrito da tabela da nota de montagem nº 1 de `bundle/instrucoes.md` (linhas 92 a 103), que
é leitura dos eventos feita na montagem; os eventos não estão no bundle e não os reli nesta
etapa. A única entrega da cadeia é o evento `000010` (2026-08-26). O mérito foi julgado em
`000012` (`RC-T-092`), e `000013` bloqueou por esgotamento de ator no rito, não por defeito de
medição. A segunda volta montou em `000018` e teve a reentrega recusada em `000021` por
`CODIGO_SEM_INTERFACE`, com `OP-716`. `000022` destravou depois do conserto de `OP-716`;
`000024` bloqueou de novo por `OP-773`; `000025` destravou depois do conserto de `OP-773`; e
`000026` abriu esta montagem. Nenhum desses eventos devolveu a entrega por defeito de medição.

### 14.2 O que mudou no mundo depois de 2026-09-10 e toca frases de §13

Comando de todos os estados abaixo: `grep -n -m1 '^estado:'` em cada arquivo de
`B/oportunidades/` e, para os dois pareceres, `grep -n -m3 '^estado:\|^severidade:'` em
`B/revisoes/`. O número é a linha do campo na cópia congelada.

| entidade | arquivo congelado (prefixo do nome) | linha | `estado` hoje | o que §13 escreveu em 10/set | contradiz? |
|---|---|---:|---|---|---|
| `OP-310` | `B/oportunidades/OP-310-…` | 8 | `encerrada` | §13.5(a): encerrada em 2026-08-31, absorvida por `OP-325` | não — linha 62 do arquivo traz a mesma frase |
| `OP-325` | `B/oportunidades/OP-325-…` | 8 | `encerrada` | §13.5(a): fechou a pendência | não |
| `OP-152` | `B/oportunidades/OP-152-…` | 8 | `encerrada` | §13.5(b): encerrada em 2026-08-31, três escalas | não — linha 79 traz `6589/78496`, `56108/664577`, `486644/5761453` |
| `OP-288` | `B/oportunidades/OP-288-…` | 8 | `aceita` | §13.5(c): `aceita`, não consertada | não |
| `OP-329` | `B/oportunidades/OP-329-…` | 8 | `aceita` | §13.5(c): `aceita`, não consertada | não |
| `OP-309` | `B/oportunidades/OP-309-…` | 8 | `encerrada` | não citada em §13 | — |
| `OP-436` | `B/oportunidades/OP-436-…` | 8 | `encerrada` | §13.6: encerrada em 2026-09-01, `55,1 / 53,6 / 57,3 s` | não — linha 114 traz os três tempos |
| `OP-437` | `B/oportunidades/OP-437-…` | 8 | `encerrada` | §13.6: `encerrada` | não |
| `OP-438` | `B/oportunidades/OP-438-…` | 7 | `aceita` | §13.6: `aceita`, parada | não |
| `OP-716` | `B/oportunidades/OP-716-…` | 8 | `encerrada` | §13.12: «Registrei `OP-716` e bloqueei» | **mudou** — ver abaixo |
| `OP-773` | `B/oportunidades/OP-773-…` | 8 | `encerrada` | não existia em 10/set (`criado_em: 2026-09-24`, linha 11) | — |
| `OP-800` | `B/oportunidades/OP-800-…` | 8 | `aberta` | não existia (`criado_em: 2026-10-01`, linha 11) | — |
| `OP-801` | `B/oportunidades/OP-801-…` | 8 | `aberta` | não existia (`criado_em: 2026-10-01`, linha 11) | — |
| `RC-T-092` | `B/revisoes/RC-T-092-…` | 9 (severidade: 8) | `aberta`, `maior` | §13 aplica os quatro achados | não: aplicar o conserto não fecha o parecer, e fechá-lo não é ato deste papel |
| `RC-T-091` | `B/revisoes/RC-T-091-…` | 8 (severidade: 7) | `aberta`, `menor` | §0 e §8: consertos menores não aplicados aqui | não |

Os literais das linhas 62, 79 e 114 saíram de `grep -n` pelos próprios termos nos três arquivos
(`absorvid`, `486644`, `55,1`). **Não achei, nas nove oportunidades que §13.5 e §13.6 nomeiam,
um campo `estado` que contradiga o que §13 escreveu.** Limite do que procurei: comparei o campo
`estado` e os literais citados acima; não reli o corpo inteiro das nove oportunidades contra
cada frase de §13. `OP-426`, para onde §13.6 diz que a proposta nº 1 foi roteada, **não está no
bundle** (`ls bundle/arquivos/research/oportunidades/` lista 13 arquivos e nenhum é `OP-426`);
o estado dela não foi conferido nesta volta.

**O que mudou de fato é o portão, e alcança duas frases de §13.12** (linhas 898–901 do antes):

1. *«A isenção de `OP-571` só lê a fotografia gravada em `devolvida`»* era o estado de
   2026-09-10 e deixou de valer. Lendo `B/oportunidades/OP-716-…` (linhas 8 e 84) e
   `B/oportunidades/OP-773-…` (linhas 8 e 79): `OP-716` foi encaminhada para `T-194` e está
   `encerrada`; `OP-773` foi encaminhada para `T-210` e está `encerrada`. Lendo
   `B/tarefas/T-210/outbox/resultado.md` linhas 160 e 165–168: a referência derivada do git para
   `T-092` contém `fracao_por_escala.js=c74b8dc3...2d08` e `patch_divergencia_ap.js=146ea243...c4e3`
   e não contém `errata_2026-09-10.js`; com referência vazia o portão devolveu
   `CODIGO_SEM_INTERFACE` em `fracao_por_escala.js`, e com a do git, «passa». Isso é medição de
   `T-210` sobre `validateDeliveryReady`, **sem transição** (linha 231 do mesmo arquivo: «Nao
   medido: nenhuma transicao real de T-066 ou T-092»). A transição real é a desta volta, e a
   resposta da porta fica no motivo do evento que fecha esta rodada, não aqui: esta seção é
   escrita antes dela.
2. *«Quando o portão aceitar a reentrega, nada aqui precisa ser refeito: a outbox está completa
   e os pinos conferem»* — tentei torná-la falsa por três rotas, e registro o que cada uma deu:
   - **os pinos**: os doze conferem hoje (§14.3). Não refuta;
   - **`OP-800`** (`aberta`): a referência é o estado de `outbox/codigo` no *commit* que
     acrescentou o evento, e um `.js` escrito depois do evento e antes do commit entraria nela
     sem ter sido entregue. Para esta cadeia a pergunta é se os dois `.js` isentos existiam antes
     do evento `000010`. Evidência a favor, de três fontes: (i) os dois `sha256` estão pinados em
     §11 (linhas 645 e 646 do antes), dentro do documento que o evento `000010` entregou; (ii)
     §10.1, escrita por `agente-2` antes daquela transição, registra «as 20 células da tabela de
     §11 batem»; (iii) `ls -la --time-style=full-iso` sobre a outbox viva dá
     `2026-08-26 04:14:31 -0300` e `04:14:49 -0300` para os dois arquivos, isto é `07:14Z`,
     contra `criado_em: 2026-08-26T07:31:12.292Z` do evento `000010` como transcrito em
     `B/oportunidades/OP-773-…` linha 38. Limite: data de modificação é evidência fraca (um
     checkout a reescreve), e (i) e (ii) são texto deste documento, não registro independente.
     Com esse limite escrito, não achei sinal de que a janela de `OP-800` alcance os dois
     arquivos desta cadeia. O arquivo que **foi** escrito depois do evento,
     `errata_2026-09-10.js`, está fora da referência (`OP-773` linha 71: «ausente no commit»)
     e tem interface (mesma linha, coluna *exporta*: «sim»), então passa pelo portão pela
     regra comum, não pela isenção;
   - **`OP-801`** (`aberta`): pasta de tarefa renomeada por `git mv`. A própria oportunidade
     registra, na linha 27, que a contagem de renomeações de `eventos/` no acervo deu `0` em
     2026-10-01. É leitura do arquivo congelado; não rodei `git` nesta etapa. Não refuta.

   O que a frase não previu, e é mais estreito que «falsa»: a reentrega pediu esta seção e a
   reconferência de §14.3, que são trabalho novo. O que ela afirma sobre a faixa pinada e sobre
   os números continua de pé.

**Um fato desta rodada que toca §10 e §10.1.** As duas seções dizem que nada renova a claim
lease durante a execução. Nesta rodada, `lease.js acquire --ttl-ms 14400000` devolveu
`expiresAt: 2026-10-02T16:37:56.840Z`, e depois da transição para `executando`
`grep -n expira_em lease/lease.md` devolveu `2026-10-02T16:38:08.917Z`, com o mesmo token: a
transição regravou a validade. O que isso mostra é só que a validade mudou neste caso; qual
regra a produz é norma do fluxo, que este bundle não congela. §10 e §10.1 ficam como registro
datado de 2026-08-26.

### 14.3 Reconferência dos doze `sha256` — ato 1, ao fim desta rodada

```
cd research/tarefas/T-092/outbox
for f in <os dez de §11 e os dois de §13.7>; do
  tr -d '\r' < "$f" | sha256sum    # coluna LF
  sha256sum < "$f"                 # bytes brutos
  grep -c <digest> resultado.md    # o digest calculado aparece no documento?
done
```

| arquivo | sha256 calculado hoje sobre `LF` | bytes brutos | confere com |
|---|---|---|---|
| `codigo/divergencia_ap_escala.cpp` | `c1301f7d53310f3bbac215da6368ce8c2a4f970d71b85308462a8578a1129996` | igual ao `LF` | §11 linha 644 |
| `codigo/fracao_por_escala.js` | `c74b8dc3a5443659d61cae08c8c468ce3e4b16d07402de233b79127e80cb2d08` | igual ao `LF` | §11 linha 645 |
| `codigo/patch_divergencia_ap.js` | `146ea243d2957187b873bf5b1c17cf3e82b53301740c7e9338e806f0debbc4e3` | igual ao `LF` | §11 linha 646 |
| `tabelas/fracao_por_escala_10e7.txt` | `080725dad0b9439ac454081bfa66f2484b68c6bed4e8e2acf4a67fa1f142c124` | igual ao `LF` | §11 linha 647 |
| `tabelas/saida_10e6_controle_congelado.txt` | `f12ea82354d62aad7eb8f2edf8d7b9437f31cb3ccf05f21f2f9e3351c976d05b` | `4a7f14059433ab132078145ab2de0a2b3490b73fc04cb48d15f82edb8ebcc134` | §11 linha 648, as duas colunas |
| `tabelas/saida_10e6_sem_oraculo.txt` | `27c56b9e0610d16775e066da6b5889f286ac0eb4e800eeb88c2a0bd9dc04b6d1` | `15eb92c9a1d8c27324fe7fe21cd1020bd4a6626c6adcb37eefaf18ec64c7acf8` | §11 linha 649, as duas colunas |
| `tabelas/saida_10e6_sem_oraculo_sem_fase1.txt` | `4ba6e8b7d4986dd016644c66e79b5a1d32f02de192bbad52afc197c839e6d2b9` | `096dbe89334d0ef07f779d4ba38f0a3db5f8ffd3cd4cc2dc927327df7d80077b` | §11 linha 650, as duas colunas |
| `tabelas/saida_10e7.txt` | `b2a2f356854f84f028f4aecade7513659578f0de4aeb3bff7af7ada94f27126d` | `1a3b7b3affcedb52eb4e2a52162a574622ca477b5c78936068eaa0f32e203408` | §11 linha 651, as duas colunas |
| `tabelas/saida_3e5_congelado.txt` | `91447bd7aecf7e249f9890c3ca70035ce31d76810c95713c9f29b6d2d15d49cd` | `1985766d30f1c65aa16f85cc577fc636f7619113fb2b00e95d05ab1cb02f6bee` | §11 linha 652, as duas colunas |
| `tabelas/saida_3e5_escala.txt` | `8000add44b2399cdb5815128aef7426243b8ba8dbeca0a885cd5ac60841b7f2a` | `a1b425965e1aa75768ecf640f7580bcff414e2be8accfb7f506da2eaa5a86ebc` | §11 linha 653, as duas colunas |
| `codigo/errata_2026-09-10.js` | `804045f703281f3aad84b8ad766dbf821da90a4b48039d22178f86392eb2fb2b` | igual ao `LF` | §13.7 linha 855 |
| `tabelas/errata_2026-09-10.txt` | `37da32684af81436977717f65461afcb7af3bebc556515a62d40cb8f074643ff` | igual ao `LF` | §13.7 linha 856 |

**Os doze batem.** Cada digest da coluna `LF` e cada digest bruto foi buscado no antes por
`grep -c`, e todos aparecem (contagem `1`, e `2` para `divergencia_ap_escala.cpp`, que §4 também
cita). Nenhum pino foi recalculado para caber: a tabela acima é saída do laço, e a comparação é
a busca do digest calculado no texto de 10/set. A faixa pinada não foi aberta para escrita.

Conferência cruzada contra o bundle: `cmp -s` de cada um dos 14 arquivos de `outbox/` contra
`bundle/arquivos/research/tarefas/T-092/outbox/`, feito antes de qualquer edição desta volta,
deu `IGUAL` em oito (os quatro de `codigo/`, `errata_2026-09-10.txt`,
`fracao_por_escala_10e7.txt`, `resultado.md` e `propostas.md`) e `DIFERE` nas seis `saida_*.txt`.
A diferença nessas seis é só o fim de linha: `sha256sum` de cada cópia congelada devolve
exatamente o digest da coluna `LF` da tabela acima, e os arquivos vivos têm `CRLF`. O bundle
congela em `LF`; a outbox viva guarda os bytes que o programa escreveu.

**Errata de contagem sobre §11, achada pela coluna «bytes brutos» acima.** A linha 656 do antes
diz *«Os sete `.txt` divergem porque saíram de `printf` em Windows»*. Medido hoje por
`tr -cd '\r' < arquivo | wc -c` nos oito `.txt` de `outbox/tabelas/`: `78`, `75`, `68`, `75`,
`78` e `80` retornos de carro nas seis `saida_*.txt` (um por linha, conferido contra `wc -l`), e
`0` em `fracao_por_escala_10e7.txt` e em `errata_2026-09-10.txt`. **Divergem seis, não sete.**
A própria tabela de §11 já dizia isso — a linha 647 marca `fracao_por_escala_10e7.txt` como
«(igual)» —, e a causa é a que §6.2 descreve: esse arquivo é saída de
`fracao_por_escala.js`, escrito por Node, não de `printf`. A frase de §13.7 (linha 848, *«os sete
`.txt` batem também na coluna `CRLF`»*) continua verdadeira no sentido em que a tabela a define,
porque para o sétimo a coluna `CRLF` é «(igual)». Nenhum digest muda; a errata é da frase, que
fica como está em §11 por ser registro datado.

### 14.4 Critério (b): onde a diferença contra o antes está confinada

```
diff bundle/arquivos/research/tarefas/T-092/outbox/resultado.md outbox/resultado.md
```

`diff … | grep '^[0-9]'` devolve **três** blocos e nenhum outro: `10c10` (o campo
`atualizado_em`, `2026-09-10` → `2026-10-02`), `16a17` (a linha datada nova de §0) e um bloco
`901a903,…` que vai da linha 903 até o fim do arquivo (esta seção, mais a linha em branco que a
separa de §13.12). `diff … | grep -c '^<'` devolve `1`, a linha antiga de `atualizado_em`: nenhuma
outra linha do antes foi removida ou alterada. **Linhas alteradas, acrescentadas ou removidas
fora das três regiões: `0`**, contadas como o número de blocos do `diff` além desses três. A
medição foi feita com esta seção já no arquivo e repetida depois de este parágrafo ser escrito;
como o parágrafo está dentro da região (3), ele não altera a contagem que relata.

`outbox/propostas.md` e os doze arquivos de `codigo/` e `tabelas/` não foram alterados nesta
volta: `cmp -s` de `propostas.md` e dos seis arquivos em `LF` contra o bundle dá `IGUAL`, e as
seis `saida_*.txt` conferem pela tabela de §14.3.

### 14.5 O que não mudou

`node -e "console.log((56109/664579).toFixed(6), (56109/664579-0.083951).toFixed(6))"` devolveu
`0.084428 0.000477`: é a recomputação da fração dos inteiros de §6.1, não medição nova.
Tolerância `0,01`; a cláusula de morte não disparou. Estado `passou`, rigor `R2`, pelos motivos
de §0 e §7.3. Nenhum claim foi promovido, `C-013` não foi arbitrado, `OP-288`, `OP-329`,
`OP-438`, `OP-800` e `OP-801` não foram consertadas, nada foi escrito fora da `outbox/` nem em
`fontes-legadas/`. O campo `ator: agente-3` do cabeçalho fica: nomeia quem mediu.

Esta volta não acrescentou proposta a `outbox/propostas.md`. A nº 7, da segunda volta, continua
lá para quem decidir.

### 14.6 Transferência desta volta

**A estrutura abstrata desta volta se aplica a outra frente? Não.** Esta volta não produziu
resultado científico: reconferiu digests e registrou o estado de um portão do fluxo. A errata de
§14.3 (uma frase-resumo que contradiz a tabela que ela resume) é caso da regra que o projeto já
tem — todo número cita o comando que o produz —, e não estrutura nova a transferir.
