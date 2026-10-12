---
id: RES-T-091
tipo_documento: investigacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
ator: agente-1
alvo_entidade: T-091
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# RES-T-091 — os dois motores de `a_p` divergem em 6.590 dos 78.498 primos `p <= 10^6`, e o `mu` de `m2_ec_fast.cpp` fica 53 vezes acima do verdadeiro

## 0. Estado de execução e rigor

- **Estado:** `passou` — a execução satisfez o critério pré-registrado. Isto **não** é hipótese
  provada nem claim confirmado.
- **Rigor alcançado:** R2. O instrumento roda, confere contra tabela conhecida antes de produzir,
  e tem um oráculo independente das duas implementações. Não sobe de R2 porque a faixa é uma só
  (`p <= 10^6`) e nenhuma variação de escala foi feita — o objetivo fixou a faixa.
- **Nenhuma cláusula de morte disparou.** Ver §7.
- **Nada aqui promove claim, e nada aqui arbitra `C-013`.** Ver §8, que declara a cerca que a
  montagem impôs e que eu respeitei.

## 1. Hipótese pré-registrada (papel §2)

Escrita antes de rodar, a partir da leitura dos dois fontes congelados.

- **Hipótese:** se `compute_ap_fast` (`m2_ec_fast.cpp:96-127`) e `compute_ap`
  (`m2_ec_detrended.cpp:79-89`) usam listas de candidatos e regras de desempate diferentes,
  então existem primos em que devolvem inteiros diferentes, porque a decisão de qual candidato
  é `a_p` é tomada por um teste que nenhum dos dois faz de forma completa.
- **Predição:** ao portar as duas rotinas 1:1 e rodá-las sobre os mesmos `p <= 10^6`, a contagem
  de `ap_fast != ap_det` é maior que zero, e a diferença entre os dois `mu` é maior que a
  precisão com que `mu` é impresso nos fontes originais (`%.8f` em `m2_ec_fast.cpp:219`).
- **Critério de sucesso:** apoiada se a contagem de divergências for `> 0` e a anatomia dos
  retornos `0` separar falha de resposta legítima.
- **Critério de morte (o da `tarefa.md`, não reescrito):** morre se a contagem for zero em toda
  a faixa; morre também se algum dos dois não puder ser portado sem alterar a semântica dos
  cinco caminhos de retorno `0` que `OP-288` enumera.

## 2. Instrumento e ambiente (papel §5)

| item | valor |
|---|---|
| fonte | `outbox/codigo/divergencia_ap.cpp`, sha256 `1536011459ea0ad7b06741eb791d3cdda1214145b6e0b1ecbadf6abbfd0e8eaf` |
| compilação | `g++ -O2 -std=c++17 -o divap divergencia_ap.cpp` |
| compilador | `g++.exe (MinGW-W64 x86_64-ucrt-posix-seh, r7) 15.2.0` |
| máquina | 13th Gen Intel Core i5-13420H, 12 processadores lógicos |
| threads | 1 (nenhum paralelismo no programa) |
| invocação | `./divap.exe 1000000 100000` |
| entrada | `p <= 10^6`, oráculo até `p <= 10^5` na Fase 1 |
| seed | nenhuma — o programa é determinístico, sem aleatoriedade |
| tempo absoluto | 50,8 s |
| saída bruta | `outbox/tabelas/saida_divergencia.txt` (4.267 B) |
| tabela de divergências | `outbox/tabelas/divergencias.csv` (6.590 linhas de dado + cabeçalho) |

**O porte é 1:1, e a cláusula 2 de morte foi conferida.** As duas rotinas foram copiadas dos
fontes congelados com os prefixos `F_` e `D_`, preservando tipo, ordem das condições,
curto-circuito, `break` e `return`. A única mudança é um parâmetro de saída `why` que **registra**
por qual caminho o retorno saiu, sem criar condição nova nem mover nenhuma existente. O
diagnóstico `n_anula` (quantos dos seis candidatos anulam o ponto) é calculado num laço
**separado**, antes do laço de retorno, exatamente para não interferir no `break` do original.
Portanto os cinco caminhos de retorno `0` de `OP-288` mantêm a semântica, e **a cláusula 2 não
dispara**.

## 3. Ground truth antes de qualquer interpretação (papel §3)

O programa confere o crivo contra tabela conhecida e **aborta** se qualquer linha falhar. Saída
literal:

```
   pi(10^4)    obtido 1229       tabelado 1229       OK
   pi(10^5)    obtido 9592       tabelado 9592       OK
   pi(10^6)    obtido 78498      tabelado 78498      OK
   crivo conferido. 78498 primos em [2,1000000]
```

As três conferem. Além disso, sobre a faixa inteira, **zero** violações do limite de Hasse
(`|a_p| > 2*sqrt(p)`) nos dois motores.

## 4. O oráculo — a peça que separa "divergem" de "quem está errado"

`OP-288` mede que `0` é ambíguo: é o valor certo do primo inerte e é também o que sai de cinco
caminhos de falha. Contar `ap_fast != ap_det` responde *quanto* divergem, e não responde *qual
dos dois erra*. Por isso o instrumento traz um terceiro cálculo, independente das duas
implementações e da decomposição de Eisenstein:

```
a_p = - soma_{x=0}^{p-1} chi(x^3 + 7)        chi = simbolo de Legendre mod p
```

que é a definição de `#E(F_p)` reescrita. Ele não usa `cornacchia`, não usa `eisenstein`, não usa
`find_point` e não usa multiplicação escalar. Custa `O(p)` por primo, e por isso roda integral só
até `p <= 10^5` (Fase 1) e, na faixa inteira, só nos primos em que algum dos dois motores **pode**
errar (Fase 4, §6).

Os primos `2`, `3` e `7` são excluídos do oráculo: a curva `y^2 = x^3 + 7` é singular módulo os
três, e `a_p` não está definido ali. Os dois motores devolvem `0` nesses três, o que é a convenção
dos dois fontes e não uma medida.

**Fase 1 — `p <= 10^5`, 9.589 primos testados um a um:**

| motor | discorda do oráculo | fração da amostra |
|---|---:|---:|
| `compute_ap_fast` (`m2_ec_fast.cpp`) | 811 | 0,084576 |
| `compute_ap` (`m2_ec_detrended.cpp`) | 4 | 0,000417 |

Dos 811 erros de `FAST`, **808 são "devolveu `0` onde o `a_p` verdadeiro não é `0`"**. O mesmo
contador para `DETRENDED` é **0**.

## 5. A contagem que a tarefa pede — `p <= 10^6`

Saída literal da Fase 2:

```
   primos processados: 78498
   concordam (mesmo inteiro devolvido): 71908
   DIVERGEM (inteiro devolvido diferente): 6590   fracao 0.083951

   balde 1 - os dois nao-zero e diferentes ............. 1
   balde 2 - um devolve zero e o outro nao ............. 6589
   balde 3 - os dois devolvem zero por caminhos difs ... 0
```

Os três baldes são os que a nota de montagem pediu. **A resposta ao objetivo é 6.590**, dos quais
6.589 são "um devolve zero e o outro não".

Anatomia dos retornos, saída literal:

```
   caminho                      FAST    DETRENDED
   inerte(p%3==2)              39265        39265
   guarda-pequeno                  2            2
   guarda-ma-reducao               1            1
   decomp-falhou                   0            0
   ponto-falhou                    0            0
   nenhum-candidato             6589            0
   zero-como-sucesso               0            0
   ok                          32641        39230

   soma dos 5 caminhos de FALHA de OP-288 (exclui inerte e ok):
     FAST      6592
     DETRENDED 3
```

**Todas as 6.589 divergências do balde 2 têm a mesma anatomia**, e ela é única. Agregando o CSV
por par de caminhos (`awk -F, 'NR>1{print $3" | "$7}' divergencias.csv | sort | uniq -c`):

```
   6589 nenhum-candidato | ok
      1 ok | ok
```

Isto é: em 6.589 primos `FAST` cai no `return 0` final de `m2_ec_fast.cpp:126` — nenhum candidato
anulou o ponto — enquanto `DETRENDED` devolve um valor não-nulo pelo caminho normal.

### 5.1 Por que `FAST` cai no `return 0`: a regra de pulo de `m2_ec_fast.cpp:122`

`m2_ec_fast.cpp:100` monta `int c[6]={2*s+t,-(2*s+t),s+2*t,-(s+2*t),t-s,-(t-s)}`, de modo que
`c[1]` é, **por construção**, `-c[0]`. `L122` é

```
if(i>0&&(c[i]==c[0]||c[i]==-c[0]))continue;
```

Para `i==1` a condição `c[i]==-c[0]` é verdadeira sempre. **`c[1] = -(2s+t)` nunca é testado.** O
laço testa cinco dos seis candidatos; quando o `a_p` verdadeiro é o sexto, o laço termina sem
achar e `L126` devolve `0`.

Medido, não deduzido. Na subfaixa do oráculo (`p <= 10^5`), dos 811 primos em que `FAST` discorda
do oráculo, **809 têm `a_p` verdadeiro igual a `c[1]`**. O instrumento imprime os que sobram, e
são exatamente dois (§6.2). A primeira linha do CSV mostra o caso mínimo:

```
p,ap_fast,why_fast,s_fast,t_fast,ap_det,why_det,s_det,t_det,balde,n_anula_fast,nr_det
67,0,nenhum-candidato,2,7,-11,ok,2,7,2,1,1
```

`p=67`, `(s,t)=(2,7)` nos dois motores, `c[0]=2*2+7=11`, `c[1]=-11`. `DETRENDED` devolve `-11` e
o oráculo confirma. `FAST` devolve `0`.

`DETRENDED` não tem esse defeito porque `m2_ec_detrended.cpp:84` deduplica por **valor**
(`if(u[j]==c[i])`), e `-c[0]` não é igual a `c[0]`, então sobrevive à filtragem.

## 6. Quanto isso move `mu` (segundo número do objetivo)

`mu` aqui é a média de `a_p/sqrt(p)` sobre **todos** os 78.498 primos da faixa — o mesmo
denominador que `m2_ec_fast.cpp:218` (`S2/total_primes`) e `m2_ec_detrended.cpp:131`
(`sum_apsp / primes.size()`) usam, isto é, primos inertes incluídos. Saída literal:

```
   S2_fast      = 10089.403875      mu_fast      = 0.12853071
   S2_detrended = 195.187136      mu_detrended = 0.00248652
   diferenca absoluta   mu_det - mu_fast = -0.12604419
   drift total mu*pi(X):  fast 10089.4039   detrended 195.1871   dif -9894.2167
   ruido esperado sqrt(pi(X)) = 280.1749
   |dif de drift| / sqrt(pi(X)) = 35.314424
```

Cada número nomeia o que é: `S2_*` é **soma** de `a_p/sqrt(p)` (absoluto); `mu_*` é essa soma
**dividida** por 78.498 (razão); `mu*pi(X)` é o **produto** de volta, e é recomputável dos dois
anteriores com os mesmos algarismos. `35,31` é a razão entre o módulo da diferença de drift e
`sqrt(pi(X))`, ambos absolutos — não é porcentagem.

### 6.1 Contra o ground truth, na mesma faixa

A Fase 3 mede a diferença entre os dois motores, e não diz qual está certo. A Fase 4 chama o
oráculo em todo primo onde algum dos dois **pode** errar — os dois discordam, ou mais de um
candidato anulou o ponto — e toma o valor dos motores nos demais. A premissa é que, quando os
dois concordam **e** exatamente um candidato anula, esse candidato é o `a_p` verdadeiro: o
verdadeiro está na lista dos seis e anula, e é o único que anula. A Fase 1 testa essa premissa
com o oráculo integral em `p <= 10^5` — os 4 erros de `DETRENDED` ali têm todos `nr=2`, e nenhum
tem `nr=1`.

Saída literal:

```
   primos em que o oraculo foi chamado: 6595 de 78498
   nesses, DETRENDED errou 4   FAST errou 6592
   S2_oraculo   = 189.446416      mu_oraculo   = 0.00241339
   mu_fast      - mu_oraculo = +0.12611732   (relativo +52.257296)
   mu_detrended - mu_oraculo = +0.00007313   (relativo +0.030303)
   drift total mu*pi(X) oraculo = 189.4464
   erro de drift de FAST      / sqrt(pi(X)) = 35.334914
   erro de drift de DETRENDED / sqrt(pi(X)) = 0.020490
```

| grandeza | `FAST` | `DETRENDED` | oráculo |
|---|---:|---:|---:|
| `mu` (razão) | 0,12853071 | 0,00248652 | 0,00241339 |
| `mu - mu_oraculo` (razão) | +0,12611732 | +0,00007313 | 0 |
| `mu*pi(X)` (absoluto) | 10089,4039 | 195,1871 | 189,4464 |
| erro de drift / `sqrt(pi(X))` (razão) | 35,334914 | 0,020490 | 0 |

O `mu` de `FAST` fica **52,26 vezes acima** do verdadeiro em termos relativos, isto é, vale 53,26
vezes o verdadeiro. O de `DETRENDED` erra por 0,0303 do verdadeiro. Em unidades do ruído que os
próprios fontes usam como referência (`sqrt(pi(X))`, `m2_ec_fast.cpp:221`), o erro de drift de
`FAST` é 35,33 e o de `DETRENDED` é 0,020.

**Nada disso é acusado na saída de nenhum dos dois programas originais**: os dois imprimem `mu` e
nenhum imprime contador de falha. É a ausência que `OP-288` registrou, medida agora do outro lado.

### 6.2 Anomalias — reportadas antes de interpretadas (papel §7)

**(a) A previsão da montagem sobre o sítio mais provável de divergência falhou.** A nota de
montagem §3 declara que *"a assimetria dos candidatos é a mais provável, e ela é exatamente
`OP-288`"* — a exclusão de `c[i]==0` em `m2_ec_detrended.cpp:84` contra a não-exclusão em
`m2_ec_fast.cpp:121-124`.

- **Esperado:** primos em que `FAST` devolve um candidato de valor `0` como resposta enquanto
  `DETRENDED` cai no `return 0` da `L88` — mesmo inteiro, significado oposto.
- **Observado:** o contador `zero-como-sucesso` é **0 nos dois motores**, e o balde 3 é **0**.
  Nenhum primo `p <= 10^6` produziu um candidato de valor `0`.
- **Por que não é estranho, depois de medido:** `c[i]==0` exige `2s+t=0`, `s+2t=0` ou `t=s`. As
  duas primeiras não têm solução com `s,t >= 1`; a terceira dá `p = 3s^2`, que só é primo em
  `p=3`, e `p=3` já sai pelas guardas. Isto é leitura minha sobre a álgebra, não saída de
  programa; **o que o programa mede é o contador zerado**.
- **Consequência:** o filtro `c[i]!=0` de `m2_ec_detrended.cpp:84` é inerte nesta faixa, e a
  divergência real vem de outro lugar — a regra de pulo de `L122` (§5.1), que a montagem não
  previu.

**(b) Os dois motores erram juntos em 3 primos, e o mecanismo é outro.** O instrumento imprime
todo primo em que `DETRENDED` discorda do oráculo:

```
   [!] DETRENDED != oraculo em p=181   : ap_det=26   ap_ref=-26  ap_fast=26   (s,t)=(4,11)  nr=2 Px=2
   [!] DETRENDED != oraculo em p=11833 : ap_det=122  ap_ref=-122 ap_fast=122  (s,t)=(9,104) nr=2 Px=1
   [!] DETRENDED != oraculo em p=12721 : ap_det=-178 ap_ref=209  ap_fast=209  (s,t)=(49,80) nr=2 Px=1
   [!] DETRENDED != oraculo em p=28807 : ap_det=260  ap_ref=-260 ap_fast=260  (s,t)=(67,126) nr=2 Px=1
```

e todo erro de `FAST` que o pulo de `c[1]` **não** explica:

```
   [!] FAST != oraculo em p=181   : ap_fast=26  ap_ref=-26  c[]={19,-19,26,-26,7,-7}     (s,t)=(4,11)  n_anula=2 idx_dev=2
   [!] FAST != oraculo em p=11833 : ap_fast=122 ap_ref=-122 c[]={217,-217,122,-122,-95,95} (s,t)=(104,9) n_anula=2 idx_dev=2
```

- **Esperado:** que o teste `smul(p+1-c[i], P, p).inf` identificasse um único candidato.
- **Observado:** em 6 primos `p <= 10^6` **mais de um** candidato anula o ponto (`n_anula=2` em
  `FAST`, `nr=2` em `DETRENDED` — os dois contam 6). Nos 4 acima, o candidato escolhido é o
  errado, quase sempre pelo sinal.
- **Por que é estranho:** os dois programas decidem `a_p` com **um único ponto** `P`. Anular `P`
  significa `ord(P) | N`, não `#E = N`. Quando `ord(P)` é pequeno, mais de um `N` passa, e a
  escolha vira ordem de iteração — `FAST` devolve o primeiro que anula (`L124`), `DETRENDED`
  devolve `res[0]` (`L88`).
- **Teste que distingue bug de fenômeno:** já embutido — o oráculo por contagem de pontos, que
  não usa ponto nenhum. Ele mostra que é bug, e localiza os 4 primos onde ele se realiza em
  `p <= 10^6`.
- **Escopo:** isto é defeito dos dois artefatos, não desta tarefa. Registrado como proposta de
  oportunidade em `outbox/propostas.md`, não corrigido aqui.

**(c) `(s,t)` difere entre os dois motores em 5.677 primos**, e isso **não** produz divergência
por si. `cornacchia` devolve um representante e `eisenstein` devolve outro, mas o conjunto dos
seis candidatos é o mesmo — a divergência sobrevive à troca de representante. Registro porque a
nota de montagem §3 apontava `cornacchia` como possível origem: medido, ele não é.

**(d) `decomp-falhou` e `ponto-falhou` são zero nos dois motores em toda a faixa.** Dois dos cinco
caminhos de falha que `OP-288` enumera não se realizam em `p <= 10^6`. O teto de busca de ponto
(`x<200` em `FAST` contra `x<min(p,1000)` em `DETRENDED`), que a nota de montagem lista como
assimetria, **não produziu nenhuma divergência nesta faixa**. Nada diz o que acontece acima dela.

## 7. Critério de morte — nenhuma cláusula disparou

| cláusula | o que ela exige | medido | dispara? |
|---|---|---:|---|
| 1 — contagem de divergências zero em toda a faixa | `0` | **6.590** | **não** |
| 2 — algum dos dois não portável sem alterar a semântica dos 5 caminhos de `OP-288` | porte impossível | os dois portados, `why` é só saída, `n_anula` em laço separado (§2) | **não** |

A tarefa não morre. O resultado é a contagem, a anatomia e o deslocamento de `mu` acima.

## 8. Fronteira — o que esta entrega **não** faz

A nota de montagem §2 e §7 impôs uma cerca, e ela foi respeitada integralmente:

- **não arbitro `C-013`** (`theta_EC = 0.894`, estado de aviso, não retratado). Nada aqui o
  confirma e nada o retrata;
- **não comparo `0.894` com `0.96`**, nem trato os dois como a mesma medida em escalas
  diferentes. Era exatamente essa comparação que a tarefa existia para instrumentar, e fazê-la
  seria supor o que se quer medir;
- **não reexecuto** os dois `main()` nas escalas originais (`10^9` e `10^7`). Portei só as duas
  rotinas de `a_p`, como o objetivo manda;
- **não conserto** `OP-288` nem `OP-152`. Instrumentei para contar, não para corrigir. Os dois
  fontes em `legacy/` estão **inalterados** — o programa desta tarefa é um terceiro arquivo, na
  `outbox`;
- **não escrevi em `obsidian/`** nem fora da `outbox/`;
- **não promovo claim.** Quem julga mérito é o `revisor-critico`; quem integra é o
  `revisor-integrador`.

**Sobre `RES-T-088`, que a montagem §5 declarou não-criticado.** Minha execução **não contradiz**
a §4.1 dele. Ela mede os motores de `a_p`, e `RES-T-088` §4.1 mede a rotina de detrend — objetos
disjuntos. Não toquei em detrend nenhum.

**Sobre `RC-T-061`.** Ele barra a leitura "nenhum dos três `.cpp` implementa `4p = L^2 + 27M^2`",
medindo que os três resolvem `4p = a^2 + 3b^2` e que `(L,M)` sai por mudança de coordenada. Herdo
a barreira e não a contradigo: o que meço é que os dois **testam** os candidatos com um único
ponto, não que lhes falte a decomposição.

## 9. Limitações

1. **Uma faixa só.** `p <= 10^6`. Os dois `main()` originais rodam a `10^9` e `10^7`. A fração
   0,083951 e o fator 53,26 em `mu` são desta faixa e **não** foram medidos em nenhuma outra. A
   fração de divergência depende de como o `a_p` verdadeiro se distribui entre os seis candidatos,
   e nada aqui mede essa distribuição fora de `10^6`.
2. **O oráculo integral vai só até `p <= 10^5`** (9.589 primos). Na faixa inteira ele é chamado em
   6.595 primos, sob a premissa de §6.1 — testada em `p <= 10^5`, não provada em `10^6`.
3. **`a_p` para `p` em `{2,3,7}`** não é medido: curva singular. Os dois motores devolvem `0` por
   convenção, e os três entram no denominador de `mu` nos dois lados igualmente.
4. **Aritmética de ponto flutuante** em `S2`: soma sequencial de 78.498 termos `double`, sem
   compensação. Não medi o erro de arredondamento acumulado. Ele é comum aos três acumuladores
   (`S_f`, `S_d`, `S_r`) e não explica um fator 53.
5. **Nada foi medido sobre `theta`.** O objetivo pediu `mu`; `theta` sai de um ajuste sobre
   janelas que esta tarefa não roda.
6. **Não medi tempo comparativo entre os dois motores.** Corretude era a pergunta; o benchmark de
   velocidade não foi pedido e não foi feito.

## 10. Fontes de cada número

| número | de onde vem |
|---|---|
| 78.498 / 1.229 / 9.592 | Fase 0 de `divergencia_ap.cpp`, conferidos contra tabela |
| 6.590, baldes 1/2/3 | Fase 2, `saida_divergencia.txt`; linha a linha em `divergencias.csv` |
| tabela de caminhos | Fase 2, contadores `whyF[]`/`whyD[]` |
| 811 / 4 / 808 / 809 | Fase 1, oráculo integral em `p <= 10^5` |
| `mu_fast`, `mu_detrended`, `S2_*` | Fase 3 |
| `mu_oraculo`, 6.592 / 4, 52,257296, 35,334914 | Fase 4 |
| `6589 nenhum-candidato \| ok` | `awk -F, 'NR>1{print $3" \| "$7}' divergencias.csv \| sort \| uniq -c` |
| sha256 dos fontes do bundle | `sha256sum` sobre `bundle/arquivos/`, conferidos contra `prova-contexto.md` |
