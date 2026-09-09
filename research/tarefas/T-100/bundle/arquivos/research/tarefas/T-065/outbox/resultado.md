---
id: RES-T-065
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-065
papel: agente-cientifico
ator: agente-1
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# T-065 — a lei de escala da Rota 21 fora de p em {2,3,5}

## 0. Estado de execucao e rigor

- **Estado:** `passou`. `passou` aqui significa **apenas** que o criterio pre-registrado foi
  satisfeito. Nao e teorema provado, nao e claim confirmado, e **nao promove nem rebaixa
  `C-093`**.
- **Rigor alcancado:** R3. Sobe de R2 porque a afirmacao central vem de codigo **rodado**, com
  seis portoes de ground truth no proprio output, comparacao em **racionais exatos** sem
  escolha de limiar, e uma coluna aritmetica por **fatoracao real** de `C(n,k)` que nao
  pressupoe nem Kummer nem Legendre. Nao vai a R4, e o motivo esta na secao 5.3: a faixa da
  coluna com conteudo aritmetico (`m<=4` em `p=7` e `p=11`, `m<=3` em `p=13`) e menor que a
  faixa da coluna combinatoria, e o gate de base composta deste programa **nao** e controle
  positivo valido em base prima — e tautologico ali, por construcao minha (secao 7.2).
- **Criterio de morte:** **nao acionado**, nos dois bracos.
  - braco 1 (divergencia em algum `(p,m)` fora de `{2,3,5}`): **0 diferencas exatas nao nulas**
    em **24** pares `(p,m)` com `p` em `{7,11,13}`, comparados como `Fraction == Fraction`.
    Nenhum par divergente existe para reportar.
  - braco 2 (faixa presa em `m <= 2`): a faixa **nao** ficou em `m <= 2`. Por enumeracao
    exaustiva alcancei `m=5` em `p=7`, `m=4` em `p=11` e `m=4` em `p=13`; pelo metodo
    secundario, `m=8`, `m=7` e `m=6`. A coluna aritmetica por fatoracao real, que e a de
    conteudo, alcancou `m=4`, `m=4` e `m=3`.

**A resposta a pergunta da tarefa, em uma frase:** a diferenca exata e zero em todos os 24
pontos alcancados com `p` em `{7,11,13}`, e **nao** encontrei nenhum `(p,m)` fora de `{2,3,5}`
onde a forma fechada `T_p(p^m)` da Rota 20 falhe.

**A ressalva que a acompanha, e ela decide o peso:** a igualdade que a enumeracao verifica vale
tambem em base **composta** — meu proprio gate a confirma em 26 linhas de base composta —, logo
subir de primo pela coluna contada nao carrega primalidade. O que carrega esta na coluna por
fatoracao real, e essa faixa e menor. Os dois numeros estao na secao 5.3.

---

## 1. Hipotese pre-registrada (papel secao 2)

Escrita antes de rodar codigo, e nao foi alterada depois.

- **Hipotese:** se a identidade `mu_p(p^m) = m/2 - 1/2 - 1/(p-1) + (p+1)/((p-1)(p^m+1))` da
  Rota 21 vale para qualquer primo, entao a diferenca exata
  `mu_p(p^m) - (m/2 - 1/2 - 1/(p-1)) - (p+1)/((p-1)(p^m+1))` e zero para `p` em `{7,11,13}`,
  porque a cadeia Rota 20 -> Rota 21 nao usa nenhuma propriedade de `p` alem da primalidade
  exigida pelo Teorema de Kummer ao converter carries em `v_p`.
- **Predicao:** ao contar carries sobre todos os pares `(n,k)` com `n < p^m` e formar
  `mu = 2T/(p^m(p^m+1))` em racionais exatos, espera-se `diferenca == 0` em todo par alcancado.
- **Criterio de sucesso:** apoiada se a diferenca exata for `0` em todos os `(p,m)` alcancados,
  com faixa acima de `m=2` em pelo menos um `p >= 7`.
- **Criterio de morte:** abandonada se a diferenca exata for nao nula em qualquer `(p,m)`
  alcancado — e o resultado passa a ser o par divergente e o tamanho da divergencia —, ou se a
  faixa alcancavel para `p >= 7` ficar em `m <= 2`.
- **Rigor pretendido:** R3.

---

## 2. Metodo de busca, por arquivo (criterio de aceitacao 8)

`OP-147` mede 40% de perda numa varredura por lista de grafias. As fontes do lab sao curtas;
li-as inteiras. Onde usei `grep`, o padrao esta publicado.

| arquivo | metodo | o que tirei dali |
|---|---|---|
| `bundle/instrucoes.md` (324 linhas) | leitura integral | escopo, gate 7.1, orcamento, proibicoes |
| `bundle/manifesto.md` | leitura integral | outbox permitida: 5 arquivos |
| `.../papeis/agente-cientifico.md` (o do bundle, por `11.2`) | leitura integral | portoes, controles, §9.5 |
| `20_Rota_Teorema_Valoracao_Acumulada_Kummer.md` (96 linhas) | leitura integral | enunciado linha 25, forma fechada, prova |
| `21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md` (83 linhas) | leitura integral | `mu`, termo linear, `epsilon` |
| `experiments/16_kummer_cumulative_valuation.py` (125 linhas) | leitura integral | `primes=[2,3,5]` linha 50, `max_m` linha 51 |
| `experiments/17_kummer_asymptotic_valuation.py` (103 linhas) | leitura integral | confirma `OP-160`: nao ha contagem no arquivo |
| `experiments/12_kummer_single_carry.py` (108 linhas) | leitura integral | `primes=[2,3,5,7]` linha 41; mede `c1`,`c2`, nao `T` |
| `outputs/csv/kummer_single_carry.csv` (21 linhas) | leitura integral | portao 4 e a secao 6 |
| `outputs/csv/kummer_cumulative_valuation.csv` (23 linhas) | leitura integral | portao 5 |
| `RES-T-063` (360 linhas) | leitura integral | metodo, portoes, secao 5.2, secao 9 |
| `RC-T-063` (252 linhas) | leitura integral | Achado 1, codigo e saida verbatim do gate |
| `OP-118`, `OP-160`, `OP-171`, `OP-172`, `OP-082`, `OP-147` (congeladas) | leitura integral | ver secoes 8 e 11 |
| `OP-138`, `OP-144`, `OP-150`, `OP-152`, `OP-158`, `OP-167` (roteadas pela ordem) | leitura integral | ver secao 11 |

**Nao rodei `grep` sobre nenhuma fonte desta tarefa.** Todas cabiam em leitura integral, e a
unica busca por padrao que apareceria seria redundante com ela.

---

## 3. Faixa alcancada por primo, e o motivo de cada teto (criterio de aceitacao 4)

Tres faixas distintas, e elas **nao** sao intercambiaveis. Apresentar a maior como se fosse a
medicao seria exatamente o que o criterio 4 proibe.

| primo | enumeracao exaustiva (primario) | recorrencia digital (secundario) | fatoracao real de `C(n,k)` (aritmetico) |
|---|---|---|---|
| `p=7` | `m <= 5` | `m <= 8` | `m <= 4` |
| `p=11` | `m <= 4` | `m <= 7` | `m <= 4` |
| `p=13` | `m <= 4` | `m <= 6` | `m <= 3` |

**Motivo de cada teto, medido e nao suposto:**

- **primario, `p=7` para em `m=5`** — `m=6` custa `6,92e9` pares. A `6e6` pares/s medidos nesta
  maquina (secao 9) sao ~19 min so nesse ponto. **Decisao de custo**, nao limite de metodo.
- **primario, `p=11` e `p=13` param em `m=4`** — `p=11, m=5` custa `1,30e10` pares (~36 min) e
  `p=13, m=5` custa `6,89e10` pares (~3,2 h). **Decisao de custo.**
- **secundario para em `m=8`, `m=7`, `m=6`** — o metodo e `O(p^m)` em **memoria**: o vetor tem
  `p^m` entradas `int64`. `p=7, m=9` da `4,0e7` entradas, `p=11, m=8` da `2,1e8` e `p=13, m=7`
  da `6,3e7`. Parei um degrau antes de `p=11, m=8`, que sozinho pediria ~5 GB entre `s`, `A` e
  os intermediarios. **Limite de memoria** nos tres casos.
- **aritmetico para em `m=4`, `m=4`, `m=3`** — este e o teto que importa e o unico caro por
  motivo de fundo. Fatorar de fato cada `C(n,k)` custa `O(p^{2m})` operacoes sobre inteiros de
  ate ~`p^m/2` digitos. Medido: `p=7, m=4` (2 883 601 coeficientes) em **3,6 s**; `p=13, m=3`
  (2 414 503) em **2,2 s**; `p=11, m=4` (107 186 761) em **870,1 s**. Extrapolando pela mesma
  curva, `p=13, m=4` (407 879 641 coeficientes, com inteiros ~4x maiores) passa de uma hora.
  **Limite de tempo**, declarado como tal.

`p=11, m=4` **nao** roda no default do script (`TETO_ARITMETICO` traz `11: 3`), porque 14,5 min
num portao e hostil a quem for reproduzir. Ele foi rodado a parte, com a mesma funcao
`T_por_fatoracao_real`, e o valor esta na secao 5.3. Declaro isso para que ninguem leia a saida
default do programa e conclua que `p=11, m=4` nao foi medido.

---

## 4. Ground truth — seis portoes, no output do programa (papel secao 3)

Nenhum resultado deste documento vale se algum tivesse falhado. O programa aborta com
`return 1` antes de qualquer medicao se um portao quebrar. Saida verbatim de
`python outbox/contagem-carries.py`:

```
[PORTAO 1] carries contra fatoracao de C(n,k), p em [7, 11, 13], n<=80: 9963 coeficientes, 0 divergencias
[PORTAO 2] enumeracao vetorizada contra escalar, b em [7, 11, 13, 14]: 1143 linhas, 0 divergencias
[PORTAO 3] recorrencia digital (secundario) contra enumeracao (primario), p em [7, 11, 13], m<=3: 9 pontos, 0 divergencias
[PORTAO 4] CSV congelado do script 12 (c1_Lucas, c2_Kummer), inclui p=7 m<=3: 19 linhas comparadas, 0 divergencias
[PORTAO 5] CSV congelado do script 16 (Observed_Cumulative = T_p(p^m)): 22 linhas comparadas, 0 divergencias
[PORTAO 6] v_b sem big-int (min sobre fatores) contra fatoracao direta de C(n,k), b em [4, 6, 9, 10, 12, 14, 49]: 7 pontos, 0 divergencias
PORTOES: TODOS PASSARAM
```

**O portao 1 e o mais forte e o unico que nao depende de nenhuma Rota**, e aqui ele roda nos
**primos novos**: fatora `C(n,k)` com `math.comb` e divisao sucessiva e compara o expoente
`p`-adico com os carries contados, para `p` em `{7,11,13}` e `n <= 80`. A faixa de `n` e o custo
estao declarados como o metodo pede: 9 963 coeficientes, `C(80,40) ~ 1,1e23`, tempo abaixo de
1 s. Se a contagem de carries estivesse errada nestes primos, ele quebra antes de tudo.

**O portao 4 e o que a secao 3.1 da instrucao pedia para eu enfrentar**, e ele nao e
corroboracao vaga: minha contagem reproduz `c1_Lucas` e `c2_Kummer` do CSV congelado do script
`12` **incluindo as tres linhas de `p=7`**. A leitura disso esta na secao 6.

**O portao 5** reproduz `Observed_Cumulative` do CSV congelado do script `16`, que e
`T_p(p^m)` para `p` em `{2,3,5}` — o mesmo objeto que meco, na faixa antiga. Vale a ressalva de
`OP-153` herdada de `RES-T-063` (nenhum bundle diz de qual versao do produtor o numero saiu),
e por isso ele e portao 5 e nao portao 1.

**O portao 6 existe porque eu troquei o metodo de `v_b`** e nao quis que a troca entrasse sem
controle: para base composta uso `v_b(C) = min_q floor(v_q(C)/e_q)` em vez de fatorar inteiro
gigante, e o portao confere essa rota contra a fatoracao de fato em 7 bases. Sem ele, o gate da
secao 7 seria um metodo novo sem tabela conhecida atras.

**Sobre a tabela de `pi(x)` do papel secao 3:** nao se aplica. Nao ha crivo nem contagem de
primos em nenhum ponto deste programa; a tabela conhecida pertinente e Kummer/Legendre
(portoes 1 e 6) e os dois CSV congelados (portoes 4 e 5). Registro a nao-aplicabilidade em vez
de omiti-la.

---

## 5. A decisao, par a par (criterios de aceitacao 1 e 2)

`outbox/contagem-carries.csv` tem 24 linhas de dados. Colunas: `mu_contada`, `termo_linear`,
`erro_observado`, `epsilon_rota21`, `diferenca_exata` — **todas em racionais exatos** —, mais
`T_contado`, `pares_nk`, o metodo, as tres colunas float e o tempo.

`outbox/contagem-carries.py` **nao importa nem reimplementa** a forma fechada da Rota 20 no lado
medido. As rotinas do lado medido sao `carries_escalar`, `_carries_bloco`, `T_enumerado`,
`T_por_recorrencia_digital` e `T_por_fatoracao_real`, e **nenhuma delas contem** `(m-1)*(p**m+1)`.
A forma fechada vive em `T_forma_fechada_rota20`, usada apenas no gate da secao 7, que a
instrucao secao 7.1 pede explicitamente que seja avaliada literalmente em base `b`.

### 5.1 Os 24 pontos

| `p` | `m` | metodo | `T_p(p^m)` contado | `mu` contada | erro observado | `(p+1)/((p-1)(p^m+1))` | diferenca exata |
|---|---:|---|---:|---|---|---|:--:|
| 7 | 0 | primario | 0 | `0` | `2/3` | `2/3` | **0** |
| 7 | 1 | primario | 0 | `0` | `1/6` | `1/6` | **0** |
| 7 | 2 | primario | 441 | `9/25` | `2/75` | `2/75` | **0** |
| 7 | 3 | primario | 49 392 | `36/43` | `1/258` | `1/258` | **0** |
| 7 | 4 | primario | 3 846 402 | `1602/1201` | `2/3603` | `2/3603` | **0** |
| 7 | 5 | primario | 258 962 256 | `3852/2101` | `1/12606` | `1/12606` | **0** |
| 7 | 6 | secundario | 16 148 384 091 | `137259/58825` | `2/176475` | `2/176475` | **0** |
| 7 | 7 | secundario | 960 817 735 584 | `291672/102943` | `1/617658` | `1/617658` | **0** |
| 7 | 8 | secundario | 55 388 231 067 204 | `9608004/2882401` | `2/8647203` | `2/8647203` | **0** |
| 11 | 0 | primario | 0 | `0` | `3/5` | `3/5` | **0** |
| 11 | 1 | primario | 0 | `0` | `1/10` | `1/10` | **0** |
| 11 | 2 | primario | 3 025 | `25/61` | `3/305` | `3/305` | **0** |
| 11 | 3 | primario | 798 600 | `100/111` | `1/1110` | `1/1110` | **0** |
| 11 | 4 | primario | 150 070 250 | `10250/7321` | `3/36605` | `3/36605` | **0** |
| 11 | 5 | secundario | 24 640 803 000 | `25500/13421` | `1/134210` | `1/134210` | **0** |
| 11 | 6 | secundario | 3 766 117 240 875 | `2125875/885781` | `3/4428905` | `3/4428905` | **0** |
| 11 | 7 | secundario | 550 637 298 644 400 | `4709400/1623931` | `1/16239310` | `1/16239310` | **0** |
| 13 | 0 | primario | 0 | `0` | `7/12` | `7/12` | **0** |
| 13 | 1 | primario | 0 | `0` | `1/12` | `1/12` | **0** |
| 13 | 2 | primario | 6 084 | `36/85` | `7/1020` | `7/1020` | **0** |
| 13 | 3 | primario | 2 214 576 | `144/157` | `1/1884` | `1/1884` | **0** |
| 13 | 4 | primario | 577 846 152 | `20232/14281` | `7/171372` | `7/171372` | **0** |
| 13 | 5 | secundario | 132 114 960 432 | `50832/26521` | `1/318252` | `1/318252` | **0** |
| 13 | 6 | secundario | 28 151 861 504 364 | `5832396/2413405` | `7/28960860` | `7/28960860` | **0** |

**Zero diferencas nao nulas, em racionais exatos, nos 24 pontos.** A tabela e o CSV inteiro:
nao ha ponto omitido.

`m=0` aparece porque a Rota 20 linha 25 diz `m >= 0` enquanto a Rota 21 linha 30 diz `m >= 1`.
Nos tres primos a identidade tambem fecha em `m=0`, com `T=0` e `mu=0`. Registro como
observacao, nao como extensao do enunciado.

**Concordancia primario x secundario:** 16 pontos `(p,m)` na faixa enumerada, **0 divergencias**.
A instrucao secao 5 pede exatamente isso do metodo secundario, e a secao 5.3 diz o que essa
concordancia **nao** significa.

**Sensibilidade do teste.** A diferenca exata vale `(T_contado - T_Rota20)/(p^m(p^m+1)/2)`.
Um unico carry contado a mais ou a menos em `p=13, m=4` produziria diferenca
`1/407 879 641 = 2,452e-9 != 0`. O teste enxerga um erro de um carry em 4,1e8 pares.

### 5.2 Float — declarado, e degenerado tambem aqui

A coluna `diferenca_float` do CSV e `0,000e+00` nos 24 pontos. **Isso nao e informacao
independente:** `erro_observado` e `epsilon_rota21` sao a *mesma* `Fraction` quando a diferenca
exata e zero, logo `float()` das duas devolve o mesmo bit. O zero em float e **consequencia** do
zero exato, nao confirmacao dele. `RES-T-063` secao 5.1 registrou o mesmo espontaneamente, e
`OP-171` mede a anatomia oposta — o cancelamento catastrofico da rota float do script `17`, com
27 de 33 linhas desviando de `epsilon`, maior absoluto `2,2210e-16`. Como a minha comparacao
que decide e `Fraction == Fraction`, com tolerancia **zero e sem escolha de limiar**, nao
reproduzo aquele defeito — e tambem nao apresento o float como segunda evidencia.

### 5.3 O que estes 24 pontos **de fato** testam — e a secao que limita este documento

`RC-T-063` Achado 1 mede que a identidade `T contado = forma fechada` vale em **toda** base
testada, prima ou composta, e conclui que ela e combinatoria de digitos: a primalidade entra uma
unica vez em toda a cadeia, no Teorema de Kummer. **Meu proprio gate confirma isso, e o
estende:** a coluna contada bate com a forma fechada em **48 de 48** linhas, das quais **26 sao
de base composta**, incluindo `b` igual a 14, 21, 22, 26, 49, 121 e 169, que ninguem tinha
rodado (secao 7). Logo:

**A coluna contada nao carrega primalidade, e subir de primo por ela nao acrescenta conteudo
aritmetico.** Isso vale para os 24 pontos da secao 5.1 e vale integralmente.

**O metodo secundario tambem nao acrescenta.** Ele computa `(2A(n) - (n+1)s(n))/(p-1)`, que e a
soma dos carries pela identidade de digitos `carries = (s(x)+s(y)-s(x+y))/(b-1)` — valida em
qualquer base — ou a soma dos `v_p` pelo teorema de Legendre sobre fatoriais, conforme a
leitura. **A conta e a mesma nas duas leituras**, entao ela nao pode distingui-las: como
verificacao aritmetica, ela *pressupoe* Legendre em vez de testa-lo. Ela e um cruzamento de
implementacao valido — pega bug de indice, de dtype, de overflow — e nada alem disso. Digo isso
porque apresentar "dois metodos independentes concordando" como peso aritmetico seria o erro que
`RC-T-063` mediu na entrega anterior, aplicado a minha.

**O que carrega primalidade neste documento e a coluna por fatoracao real**, `T_por_fatoracao_real`:
ela gera cada linha de Pascal por recorrencia exata em inteiros e extrai o expoente `p`-adico por
divisao sucessiva. Nao usa carries, nao usa digitos, nao usa Kummer nem Legendre. Se Kummer
falhasse em `p`, ela divergiria da contada. Medido:

| `p` | `m` | coeficientes de fato fatorados | `T` por fatoracao | `T` contado | forma fechada | bate | tempo |
|---|---:|---:|---:|---:|---:|:--:|---:|
| 7 | 1 | 28 | 0 | 0 | 0 | sim | 0,0 s |
| 7 | 2 | 1 225 | 441 | 441 | 441 | sim | 0,0 s |
| 7 | 3 | 58 996 | 49 392 | 49 392 | 49 392 | sim | 0,0 s |
| 7 | 4 | 2 883 601 | 3 846 402 | 3 846 402 | 3 846 402 | sim | 3,6 s |
| 11 | 1 | 66 | 0 | 0 | 0 | sim | 0,0 s |
| 11 | 2 | 7 381 | 3 025 | 3 025 | 3 025 | sim | 0,0 s |
| 11 | 3 | 886 446 | 798 600 | 798 600 | 798 600 | sim | 0,7 s |
| 11 | 4 | 107 186 761 | 150 070 250 | 150 070 250 | 150 070 250 | sim | 870,1 s |
| 13 | 1 | 91 | 0 | 0 | 0 | sim | 0,0 s |
| 13 | 2 | 14 365 | 6 084 | 6 084 | 6 084 | sim | 0,0 s |
| 13 | 3 | 2 414 503 | 2 214 576 | 2 214 576 | 2 214 576 | sim | 2,2 s |

A linha `p=11, m=4` foi rodada fora do default do script (secao 3), pela mesma funcao. As dez
demais saem do `python outbox/contagem-carries.py` corrente, que imprime
`total: 6 266 702 coeficientes de fato fatorados, 0 divergencias`.

**A anatomia da escala, declarada como `RC-T-063` ensinou a declarar:**

| lado | quantidade exata | o que ele sustenta |
|---|---:|---|
| combinatorio (pares `(n,k)` enumerados na medicao) | 662 579 135 | identidade de digitos, valida em qualquer base |
| combinatorio (pares enumerados no gate da secao 7, por coluna) | 528 525 866 | idem, agora tambem em base composta |
| **aritmetico (coeficientes `C(n,k)` de fato fatorados)** | **113 453 463** | Kummer em `p` = 7, 11, 13 |

A razao entre o lado sem conteudo aritmetico e o lado com conteudo e de **5,84 para 1** contando
so a medicao (662 579 135 / 113 453 463), e de **15,16 para 1** contando tambem as duas colunas
do gate (1 719 630 867 / 113 453 463). Em `T-063` ela era de `6,9e9` para `5,673`, seis ordens de grandeza. Registro
a comparacao porque foi o achado `maior` daquele parecer que me fez construir a terceira coluna,
e porque **essa e a unica coisa que este documento melhora em relacao ao anterior** — a
igualdade em si ja era esperada.

---

## 6. Precedencia: o `p=7` do script 12 e da Rota 16 (criterio de aceitacao 5)

A instrucao secao 3.1 mede que `p=7` **existe** no lab (script `12`, linha 41,
`primes = [2,3,5,7]`) e para ali, deixando a decisao para mim. A secao 3.2 acrescenta que
`RC-T-063` ja rodou `p=7` contra a forma fechada em `m=1` e `m=2`.

**Minha posicao, e ela discorda em parte da montagem: o CSV congelado do script 12 e precedente
para `T_7(7^m)` ate `m=3`, e nao e precedente a partir de `m=4`.** A razao e medida, nao
argumentada.

O script `12` publica `c1 = #{v = 0}` e `c2 = #{v <= 1}` — dois pontos da distribuicao acumulada
de `v` —, e nao `T`. Mas `T = sum_{j>=1} #{v >= j}`, e quando o maximo de carries e `<= 2` a
soma tem so dois termos, ambos derivaveis de `c1` e `c2`:

```
T = (N_pares - c1) + (N_pares - c2),   valido enquanto max v <= 2
```

com `N_pares = p^m(p^m+1)/2`. O maximo de carries com `n < p^m` e exatamente `m-1`. Medido
(saida verbatim do programa):

```
  p  m | max v | c1 (CSV) | c2 (CSV) | T recuperado de c1,c2 | T contado | bate
  7  1 |     0 |       28 |       28 |                     0 |         0 | SIM
  7  2 |     1 |      784 |     1225 |                   441 |       441 | SIM
  7  3 |     2 |    21952 |    46648 |                 49392 |     49392 | SIM
  7  4 | max v sobre n < 7^4 = 3 (= m-1), pares com v>=3: 345,744 -> c1,c2 NAO determinam T; o CSV do script 12 nem tem a linha p=7 m=4
  7  5 | max v sobre n < 7^5 = 4 (= m-1), pares com v>=3: 39,933,432 -> c1,c2 NAO determinam T; o CSV do script 12 nem tem a linha p=7 m=5
```

**Consequencia para o escopo desta tarefa, dita sem suavizar:** o que `T-065` acrescenta em
`p=7` comeca em `m=4`, e nao em `m=3` como a instrucao secao 3.2 sugere ao dizer que a faixa
existente e `m <= 2`. Tres dos meus 24 pontos (`p=7`, `m` de 1 a 3) sao **reconferencia** de
numero ja derivavel de artefato congelado, e nao medicao nova. Digo isso porque o criterio 9 da
instrucao proibe apresentar faixa parcial como completa, e apresentar reconferencia como
novidade e o mesmo defeito virado do avesso.

O novo, ponto a ponto: `p=7` em `m` de 4 a 8 (5 pontos), `p=11` em `m` de 2 a 7 (6 pontos),
`p=13` em `m` de 2 a 6 (5 pontos). **16 pontos novos** dos 24, contando `m=0` e `m=1` como
triviais (`T=0` identicamente em qualquer primo).

**O que eu NAO afirmo:** que `c2_Kummer` do script `12` "seja" `T`. Nao e — a recuperacao usa
`N_pares`, que o CSV nao publica, e depende do teto `max v <= 2`, que o script `12` nem menciona.
A Rota 16 nao faz essa afirmacao em lugar nenhum, e a recuperacao acima e minha, nao dela.

---

## 7. Gate de base composta (criterio de aceitacao 3, instrucao secao 7.1)

`outbox/gate-base-composta.csv` traz 48 linhas: base `b`, se `b` e primo, sua fatoracao, `m`,
`T` contado por carries, `T` por soma de `v_b(C(n,k))`, a forma fechada da Rota 20 avaliada
literalmente em `b`, e o veredito de cada coluna.

Cobertura pedida e entregue: **`b = 49`** (potencia do primo sob teste), **compostos com fator
do primo sob teste** — `14 = 2*7`, `21 = 3*7`, `22 = 2*11`, `26 = 2*13`, alem de `121 = 11^2` e
`169 = 13^2` —, e **os tres primos novos** `7`, `11`, `13` como controle positivo. Incluí ainda
`b` em `{2,3,4,5,6,8,9,10,12}` para reproduzir com codigo proprio o gate do Achado 1 de
`RC-T-063`.

### 7.1 O resultado, e ele confirma o que o parecer previu — com uma excecao

- **coluna contada** (`T` por carries na base `b`) contra a forma fechada: bate em **48 de 48**
  linhas, prima e composta. **0 falhas.**
- **coluna aritmetica** (`T` por soma de `v_b(C(n,k))`) contra a forma fechada: bate em toda
  base prima e **falha em toda base composta com `m >= 2`**.

**Reproduzi o gate de `RC-T-063` com codigo proprio e bati em todas as 10 bases dele.** Valores
identicos aos da saida verbatim daquele parecer, incluindo `b=4, m=3: 1440 / 1216`,
`b=6, m=3: 18900 / 26147`, `b=12, m=2: 4356 / 6350` e `b=7, m=2: 441 / 441`. Isso e
corroboracao independente do Achado 1, e registro que ela **passou**.

As bases novas, que ninguem tinha rodado:

| `b` | fatoracao | `m` | `T` contado | `T` soma `v_b` | contado bate | `v_b` bate |
|---|---|---:|---:|---:|:--:|:--:|
| 14 | 2*7 | 1 | 0 | 15 | sim | **nao** |
| 14 | 2*7 | 2 | 8 281 | 11 865 | sim | **nao** |
| 14 | 2*7 | 3 | 3 478 020 | 5 257 785 | sim | **nao** |
| 21 | 3*7 | 2 | 44 100 | 83 119 | sim | **nao** |
| 22 | 2*11 | 2 | 53 361 | 83 841 | sim | **nao** |
| 26 | 2*13 | 2 | 105 625 | 166 134 | sim | **nao** |
| 49 | 7^2 | 1 | 0 | 0 | sim | **sim** |
| 49 | 7^2 | 2 | 1 382 976 | 1 231 713 | sim | **nao** |
| 121 | 11^2 | 1 | 0 | 0 | sim | **sim** |
| 121 | 11^2 | 2 | 52 707 600 | 48 681 325 | sim | **nao** |
| 169 | 13^2 | 1 | 0 | 0 | sim | **sim** |
| 169 | 13^2 | 2 | 201 526 416 | 188 159 868 | sim | **nao** |

A instrucao secao 7.1 diz: *"O resultado que o parecer preve e que a coluna contada bata em toda
base e a coluna aritmetica falhe em toda base composta — se ela nao falhar, isso e o achado."*
**Ela nao falhou em 6 das 26 linhas de base composta.** Esse e o achado, e esta na secao 7.3.

### 7.2 O limite do meu proprio gate, e ele e serio o bastante para segurar o R4

**O controle positivo em base prima deste gate e tautologico na minha implementacao.** Calculo
`v_b(C) = min_q floor(v_q(C)/e_q)` com `v_q` obtido por **contagem de carries na base `q`**
(Kummer). Quando `b` e primo, a fatoracao e `[(b,1)]`, e a expressao colapsa em `v_b = carries`:
as duas colunas passam a ser **a mesma conta**, e concordarem nao mede nada. `RC-T-063` nao tem
esse problema — o gate deles fatora `C(n,k)` de fato com `math.comb`.

Registro isto como defeito do meu artefato, nao como nota de rodape. Ele nao contamina o
resultado porque (i) o portao 6 confere a rota `min`-sobre-fatores contra a fatoracao real em 7
bases, e (ii) o controle positivo com conteudo aritmetico existe e esta na secao 5.3, feito por
fatoracao real em 113 453 463 coeficientes. Mas ele **e** o motivo pelo qual nao declaro R4, e
esta proposto como oportunidade (secao 11), porque qualquer reimplementacao "mais rapida" deste
gate herda o defeito em silencio.

**Fechamento de `OP-181` (2026-08-31).** O conserto que a oportunidade pede — manter uma linha
de controle por fatoração real em pelo menos um ponto de base prima por gate — já existe **neste
mesmo arquivo**: `coluna_aritmetica_real()` (chamada a partir de `main()`, não é código morto)
computa `T` por fatoração de fato de `C(n,k)` para `p ∈ {7,11,13}` e é exatamente o que produziu
os números da §5.3. Reproduzido hoje, do zero: **0 divergências em 6.266.702 coeficientes
fatorados de fato** (`p=7`: `m=1..4`; `p=11`: `m=1..3`; `p=13`: `m=1..3`), ~6 s de CPU. `T-067`
estendeu esse mesmo controle a `p=13,m=4` e a `p=17,19`, também com 0 divergências
(`research/tarefas/T-067/outbox/resultado.md`, "zero divergências", portão 4). O risco estrutural
que a oportunidade nomeia é real — o `min`-sobre-fatores de `gate_base_composta()` de fato
colapsa para a mesma conta em base prima — mas o controle independente que o detectaria já
existe, já rodou e não achou divergência nenhuma.

### 7.3 Anomalia — reportada antes de interpretada (papel secao 7)

**O que era esperado.** `RC-T-063`, no bloco "O que isso mede" do Achado 1, escreve verbatim:
*"A coluna aritmetica — `T valuacao` contra `T fechada` — da `False` em **toda** base composta e
`True` em toda base prima."* A instrucao secao 7.1 repete a previsao.

**O que foi observado.** A coluna aritmetica bate com a forma fechada em `m=1` para `b` em
`{4, 8, 9, 49, 121, 169}` — **todas potencias de um unico primo** — enquanto ja falha em `m=1`
para `{6, 10, 12, 14, 21, 22, 26}`, que tem dois primos distintos.

**Por que e estranho.** Nao e ruido de implementacao meu: **tres dessas linhas estao na saida
verbatim do proprio `RC-T-063`**, impressas com `True` na coluna aritmetica:

```
    4  False  1              0              0   True |            0   True
    8  False  1              0              0   True |            0   True
    9  False  1              0              0   True |            0   True
```

Ou seja, a frase de resumo daquele parecer e **falseada pela tabela que a acompanha**, em 3 das
10 bases que ele rodou. O paragrafo seguinte do parecer chega perto — nota que `b=6`, `b=10` e
`b=12` ja sao nao nulos em `m=1` — mas generaliza na direcao errada e nao volta.

**O teste que distingue bug de fenomeno, e o resultado dele.** Se a causa for `v_b = 0`
identicamente, entao o maximo de `v_q(C(n,k))` sobre `n < q^e` tem de valer `e-1`, nunca `e`,
e portanto `floor(v_q/e) = 0` para **todo** coeficiente — e isso tem de valer para qualquer
potencia de primo, inclusive as que o gate nao rodou. Medido (saida verbatim):

```
  b=q^e | e | max v_q(C(n,k)), n<q^e | e-1 | T soma v_b | T fechada
      4=2^2 | 2 |  1 |  1 |     0 | 0  (bate)
      8=2^3 | 3 |  2 |  2 |     0 | 0  (bate)
     32=2^5 | 5 |  4 |  4 |     0 | 0  (bate)
      9=3^2 | 2 |  1 |  1 |     0 | 0  (bate)
     27=3^3 | 3 |  2 |  2 |     0 | 0  (bate)
     25=5^2 | 2 |  1 |  1 |     0 | 0  (bate)
     49=7^2 | 2 |  1 |  1 |     0 | 0  (bate)
    343=7^3 | 3 |  2 |  2 |     0 | 0  (bate)
    121=11^2 | 2 |  1 |  1 |     0 | 0  (bate)
    169=13^2 | 2 |  1 |  1 |     0 | 0  (bate)
```

**E fenomeno, nao bug.** A predicao acertou nas 10 potencias de primo, incluindo `32`, `25`,
`27` e `343`, que nenhum gate tinha rodado. O maximo bate exatamente em `e-1` — e um encaixe
justo, nao folgado.

**Interpretacao, agora que a medicao esta acima.** A concordancia e **degenerada**: os dois
lados sao identicamente zero, e nao ha nada de aritmetico acontecendo ali. Ela **nao** enfraquece
o Achado 1 de `RC-T-063` — a conclusao de que a Rota 20 tem conteudo aritmetico continua de pe,
sustentada pelas 20 linhas de base composta em que a coluna aritmetica de fato falha. O que ela
mostra e que a **frase** e larga demais para a tabela, e que um gate de tautologia que rodasse
so `m=1` em base potencia-de-primo concluiria o contrario do que o parecer concluiu. Essa e a
razao de eu registra-la como oportunidade e nao engolir.

---

## 8. Familias de decaimento rivais (criterio de aceitacao 6, instrucao secao 7.2)

Cada familia recebeu o **melhor ajuste que ela consegue** (minimos quadrados em `log`), nos
**mesmos pontos** `(p,m)` medidos, com `m >= 1` (a familia `c*m^-a` nao esta definida em `m=0`).
Desvio relativo maximo contra o erro medido:

| familia | livres | `p=7` (m=1..8) | `p=11` (m=1..7) | `p=13` (m=1..6) | veredito |
|---|---:|---:|---:|---:|---|
| **A** `(p+1)/((p-1)(p^m+1))` — a lei declarada | 0 | `0` | `0` | `0` | **nao excluida** |
| **B** `c*p^-m` | 1 | 1,206e-01 | 7,604e-02 | 6,257e-02 | **excluida** |
| **C** `c*q^-m`, `q` ajustado | 2 | 7,289e-02 | 4,444e-02 | 3,348e-02 | **excluida** |
| **D** `c*m^-a` (lei de potencia) | 2 | 5,928e+00 | 5,730e+00 | 3,731e+00 | **excluida** |
| **E** `c*p^-2m` | 1 | 1,016e+03 | 1,431e+03 | 6,465e+02 | **excluida** |

A base ajustada de **C** cai perto de `p` mas nao nele: `q = 6,913473` para `p=7`
(`|q-p|/p = 1,236e-02`), `q = 10,891233` para `p=11` (`9,888e-03`), `q = 12,856443` para `p=13`
(`1,104e-02`).

**O que a faixa exclui:** a classe de potencia (`D`), o decaimento `p^-2m` (`E`), a geometrica
pura na propria base `p` (`B`) e a geometrica com base livre (`C`). Nenhuma reproduz os pontos
dentro de melhor que 3,3e-02 de desvio relativo, contra `0` exato de **A**.

**O que a faixa NAO exclui:** qualquer familia que contenha **A** como caso particular, e
qualquer familia de dois ou mais parametros que eu nao tenha escrito. O teste e de igualdade
ponto a ponto e nao de selecao entre um espaco de modelos; com `epsilon` sendo identidade exata
de **zero** parametros livres, a comparacao entre familias e aritmetica sobre valores que ja
sairam iguais a uma funcao fechada. A nota da instrucao secao 7.2 esta certa e eu a subscrevo:
**o teste forte e a igualdade exata, e a separacao de familias e o teste fraco.**

**O poder do teste, medido e nao suposto (`OP-118`).** A rival mais proxima de **A** e **B** com
`c = (p+1)/(p-1)`, que e o limite assintotico exato de **A**. A separacao relativa vale
`|A-B|/A = p^-m` **exatamente** — derivavel, nao ajustada:
`(B-A)/A = (p^m+1)/p^m - 1 = 1/p^m`. Por ponto:

| `p` | `m=1` | `m=2` | `m=3` | `m=4` | topo da faixa |
|---|---:|---:|---:|---:|---:|
| 7 | 1,429e-01 | 2,041e-02 | 2,915e-03 | 4,165e-04 | 1,735e-07 (`m=8`) |
| 11 | 9,091e-02 | 8,264e-03 | 7,513e-04 | 6,830e-05 | 5,132e-08 (`m=7`) |
| 13 | 7,692e-02 | 5,917e-03 | 4,552e-04 | 3,501e-05 | 2,072e-07 (`m=6`) |

**A leitura, e ela limita o resultado.** `OP-172` mede em `{2,3,5}` que o poder discriminante
vive no `m` pequeno e cai como `p^-m`. Meus tres primos **confirmam a lei e agravam a
consequencia**: como a separacao vale `p^-m` exatamente, subir de primo **reduz** o poder
disponivel ja no ponto mais barato — em `m=1` a separacao e `5,000e-01` para `p=2` (valor de
`OP-172`) e apenas `7,692e-02` para `p=13`, sete vezes menor. O primo grande custa mais por
ponto e entrega menos poder por ponto. Isso e aritmetica sobre a definicao de `A` e `B`, nao
ajuste, e **contraria a intuicao de que ir a primos maiores fortalece a evidencia de decaimento**.
Registro como achado que alimenta `OP-172` e nao como conclusao desta tarefa.

**Fechamento de `OP-172` (2026-08-31), retrospectiva sobre o acervo.** O critério de morte de
`OP-172` tem dois ramos. Testados os dois com `research/evidencias/op172-poder-faixa-barata-vs-cara.py`,
reconstruindo `A(p,m)` pela fórmula fechada (sem reexecutar nenhuma contagem) sobre os seis
primos publicados por `T-063` (2, 3, 5) e por esta tarefa (7, 11, 13):

1. **Ramo 1 — a separação é decrescente em `m` em toda tarefa do acervo?** Sim, nas seis. Nenhum
   contraexemplo achado.
2. **Ramo 2 — a faixa barata sozinha exclui o que a faixa cara exclui?** Sim. Refeito o mesmo
   ajuste de mínimos quadrados em log que produziu a tabela acima, restrito aos **três** pontos
   mais baratos (`m=1,2,3`) de cada primo: os quatro rivais (`B`, `C`, `D`, `E`) continuam
   excluídos por desvio relativo entre `2,1e-2` e `12,6`, muito acima do `0` exato de `A` — a
   mesma conclusão que a faixa completa (`m` até 16) dá, gastando uma fração pequena do
   orçamento. Nenhum dos 24 pares `(p, família)` testados caiu no caso "a faixa cara exclui algo
   que a barata não exclui".

**Nenhum dos dois ramos de morte disparou — `OP-172` está confirmada, não refutada, pela
retrospectiva que seu próprio critério pediu.** A recomendação que a oportunidade implicava —
orçar tarefas de escala desta família pelos `m` baixos, não pelo teto de `m` — fica sustentada
por medição em seis primos, não só no caso original de `T-063`.

---

## 9. Ambiente e benchmark (papel secao 5)

- **Ambiente:** Windows-11-10.0.26200-SP0, CPython 3.14.7, numpy 2.4.4, `cpu_count = 12`.
  Sem paralelismo explicito: o primario e numpy vetorizado em thread unica, e o aritmetico e
  Python puro.
- **Comando:** `python outbox/contagem-carries.py` (medicao + gates + anomalia + coluna
  aritmetica) e `python outbox/contagem-carries.py --bench` (taxa).
- **Corretude antes de tempo:** os seis portoes rodam antes de qualquer medicao e o programa
  aborta se algum falhar.

**Taxa do metodo primario**, mesma entrada, mesma maquina, mesma metrica (pares `(n,k)` por
segundo), saida de `--bench`:

| `(b,m)` | pares | tempo | taxa |
|---|---:|---:|---:|
| `7, 4` | 2 883 601 | 0,41 s | 7,07e+06 pares/s |
| `11, 4` | 107 186 761 | 17,12 s | 6,26e+06 pares/s |
| `13, 4` | 407 879 641 | 60,82 s | 6,71e+06 pares/s |
| `7, 5` | 141 246 028 | 24,55 s | 5,75e+06 pares/s |

A faixa `5,75e6` a `7,07e6` pares/s cai dentro da faixa `4,0e6` a `7,8e6` que a instrucao secao 6
cita como medida em `T-063`. Remeci antes de orcar, como a instrucao pede; nao repito o numero
dela como meu.

**Taxa do metodo aritmetico** (coeficientes `C(n,k)` de fato fatorados por segundo), e ela cai
com `m` porque o tamanho do inteiro cresce: `8,0e5/s` em `p=7, m=4`; `1,1e6/s` em `p=13, m=3`;
`1,2e5/s` em `p=11, m=4`. A queda de um fator 8,9 entre `p=13, m=3` e `p=11, m=4` e o que torna
`p=13, m=4` proibitivo, e e a medida que sustenta o teto da secao 3.

**Nenhum resultado surpreendente de tempo.** As tres rotas escalam como o previsto
(`O(p^{2m})` no primario e no aritmetico, `O(p^m)` no secundario), e nao houve caso em que a
medida contradissesse a ordem esperada a ponto de exigir investigacao de benchmark injusto.

---

## 10. O que eu NAO medi (criterio de aceitacao 7)

Explicito, e sem suavizar:

1. **`p >= 17`.** Nenhum primo fora de `{7,11,13}` foi tocado. A generalidade "para qualquer
   primo `p`" da Rota 20 linha 25 continua verificada em **seis** primos, nao em todos.
2. **`p=13, m=4` pela coluna aritmetica.** Nao foi tentado. A extrapolacao da secao 3 diz mais
   de uma hora; nao rodei, entao nao afirmo o tempo como medido — afirmo como extrapolacao da
   taxa medida.
3. **`p=7, m>=6`, `p=11, m>=5` e `p=13, m>=5` por enumeracao.** Cobertos so pelo metodo
   secundario, que pela secao 5.3 nao acrescenta conteudo aritmetico.
4. **A corretude matematica das provas** das Rotas 16, 20 e 21. Nao li as demonstracoes como
   auditor; li o enunciado e a forma fechada para implementar o lado esperado.
5. **Se `epsilon` tem lastro independente da Rota 20.** `RES-T-063` secao 6 mede que nao tem, e
   eu nao refiz essa medicao: os meus 24 pontos testam a cadeia inteira de uma vez, e um zero
   ali nao separa a Rota 20 da Rota 21.
6. **Base composta com `m >= 3` fora de `{4,6,14}`**, e `b=49`, `121`, `169` com `m >= 3`. Teto
   de custo: `49^3` da `1,2e11` pares.
7. **Qualquer coisa sobre `C-093`.** Nao promovi, nao rebaixei, nao avaliei as quatro condicoes
   do `revisor-integrador`. A auditoria `P-012` classifica os itens 1 e 2 como Kummer (1852) e
   os 3 e 4 como Legendre, e nada aqui move isso.
8. **Os graficos** `outputs/plots/*.png`. Nao estao no bundle (instrucao 11.7) e nao gerei
   nenhum: a outbox nao autoriza binario.
9. **Se o defeito de `montar-contexto.js` da instrucao 11.3** (fonte sem `id` no frontmatter
   nao resolve, e por isso o `.py` e o `.csv` de `T-063` ficaram fora) reproduz. Li a declaracao
   da montagem e nao rodei a ferramenta; herdei a consequencia — reescrevi o contador do zero.
10. **`OP-144`, `OP-152`, `OP-158`, `OP-167`**, que a ordem roteou para mim. Li as quatro
    integralmente e **nenhuma toca o objeto desta tarefa**: `OP-144` e sobre a Rota 22 e
    `Omega_small`, `OP-152` sobre `m2_ec_psiE.cpp` e `a_p`, `OP-158` sobre `preparar-linhagem.js`,
    `OP-167` sobre o criterio de morte de `T-062` contra `RES-T-060`. Chegaram pelo sinal
    "cita ferramenta ou artefato desta ordem", que casou por caminho e nao por objeto. Registro
    a leitura e o nao-uso, porque silenciar uma oportunidade roteada seria indistinguivel de
    nao te-la lido.
11. **`OP-150`** (`propor.js confirmar` grava `recusada` para proposta do tipo oportunidade
    mesmo quando aceita). Nao reproduzi — nao confirmo as minhas proprias propostas, entao o
    caminho de codigo nao passa por mim. Fica como aviso a quem confirmar a secao 11.

**`OP-138` mudou como escrevi `outbox/propostas.md`**, e essa e a unica oportunidade roteada que
mordeu esta rodada: ela mede que `propor.js` le cada campo com regex de uma linha e trunca no
primeiro `newline`. Escrevi todos os campos `- objetivo:` e `- morte:` em **linha unica**, longas
como precisassem ser, em vez de quebra-las para caber na coluna. Registro para que ninguem
"conserte" a formatacao depois e mutile o criterio de morte.

---

## 11. Propostas registradas

Escritas em `outbox/propostas.md`, uma tarefa e tres oportunidades. Nao as julgo e nao as
confirmo — pelo papel secao 9.5, quem cria e o revisor.

- **tarefa** — estender a coluna por fatoracao real (a unica com conteudo aritmetico) a
  `p=13, m=4` e a `p=17` e `p=19`, com criterio de morte no par divergente;
- **oportunidade** — a frase de resumo do Achado 1 de `RC-T-063` e falseada pela tabela verbatim
  que a acompanha, em 3 das 10 bases (secao 7.3);
- **oportunidade** — o gate de base composta reimplementado com `min` sobre fatores perde o
  controle positivo em base prima por tautologia, e o meu perdeu (secao 7.2);
- **oportunidade** — as secoes 4 das Rotas 20 e 21 declaram a faixa empirica como
  `p` em `{2,3,5}` enquanto o enunciado da linha 25 diz "seja `p` um numero primo"; apos esta
  tarefa a faixa medida e `{2,3,5,7,11,13}` e os dois documentos ficaram desatualizados.

---

## 12. Reproducao

```
cd research/tarefas/T-065
python outbox/contagem-carries.py          # portoes, 24 pontos, gate, anomalia, coluna aritmetica
python outbox/contagem-carries.py --bench  # taxa do primario
```

Tempo total do primeiro comando nesta maquina: ~4,5 min, dominado por `p=13, m=4` (60,0 s),
`p=7, m=5` (23,7 s), `p=11, m=4` (15,6 s) e as linhas `b=169` e `b=121` do gate. `p=11, m=4` pela
coluna aritmetica (870,1 s) esta **fora** do default; para reproduzi-lo, troque
`TETO_ARITMETICO[11]` de `3` para `4`.

O programa e determinista: nao ha seed, nao ha amostragem, nao ha dado sintetico ou aleatorio em
ponto nenhum. Por isso o piso de 20 seeds do papel secao 4 **nao se aplica** — registro a
nao-aplicabilidade em vez de omiti-la. Pelo mesmo motivo nao ha shuffle, jitter nem
sensibilidade a binning: nao ha medicao de dependencia neste documento.
