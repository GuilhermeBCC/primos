---
id: RES-T-083
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-083
papel: agente-cientifico
ator: agente-2
criado_em: 2026-08-20
atualizado_em: 2026-08-25
---

# T-083 — o piso de detecção do comparador de carries: nenhum mutante de uma edição no laço fica abaixo de 1% nos cinco primos, e o piso medido está 70 vezes acima da barra

Todo número deste documento vem de `outbox/enumeracao-mutantes.py`, rodado de
`research/tarefas/T-083/` com `python outbox/enumeracao-mutantes.py`. Os rótulos entre
colchetes — `[0]` a `[6]` — são as etiquetas da própria saída do programa. A seção 9 traz
os números de custo, que vêm de um segundo modo do **mesmo** arquivo,
`python outbox/enumeracao-mutantes.py --custo`, que roda sozinho e não repete a passada
principal.

## 0. Estado de execução e rigor

- **Estado: `falhou`, e `falhou` aqui é resultado.** O ramo de falha do critério de morte foi
  acionado: entre **66** mutantes enumerados, **nenhum** produz taxa de divergência
  estritamente positiva e abaixo de 0,01 simultaneamente nos cinco primos. `[5]`.
- **O que isso entrega, porque é o que o critério manda entregar nesse ramo:** o piso é
  `if val == p`, com taxa máxima sobre os cinco primos de **0,696592** — **70 vezes** a barra
  de 0,01. A declaração que o critério pede está na seção 6.
- **`falhou` é a classificação científica da execução (papel §8), não o estado da tarefa.**
  A tarefa vai para `resultado_entregue`. Quem julga mérito é o `revisor-critico`; `falhou`
  como estado operacional só é alcançável de `em_revisao`, e não é decisão minha.
- **Rigor alcançado: R3** — validado no escopo, reproduzido contra medição independente
  (seção 3), e com as duas implementações do mesmo mutante conferidas uma contra a outra
  `[3]`. Não sobe a R4: a enumeração é um **catálogo sob gramática declarada**, não o
  universo das mutações de uma edição (seção 8), e a faixa continua finita.
- **Critério de morte: ACIONADO.** Era a expectativa pré-registrada pela montagem, e o
  resultado a confirma na faixa inteira e a reforça — o piso subiu, não desceu (seção 7.1).
- **Pares comparados: 1.982.700 por primo, nos cinco primos, 9.913.500 no total.** Conferido
  pelo programa contra `sum_{n=201}^{2000}(n+1) = (202+2001) x 1800/2 = 1.982.700`. `[4]`.
- **Ambiente:** Python 3.14.7 (`sys.version`, impresso pelo programa), processo único, sem
  dependência externa — só `math`, `os`, `re`, `sys`, `time`, da biblioteca padrão.
- **Custo de parede: 1.404,8 s** (23,4 min) para o programa inteiro, dos quais **1.379,5 s**
  são a passada principal. Método: `time.perf_counter()`. Seção 9.
- **Reprodutibilidade:** o programa foi rodado **duas** vezes, a segunda depois de eu
  acrescentar a etapa da seção 6.1. As duas tabelas de divergências absolutas, saídas
  distintas e estouros são **idênticas linha a linha** nos 66 mutantes; só os tempos de
  parede diferem (1.372,0 s e 1.379,5 s). Os números deste documento são os da segunda.

## 1. Hipótese pré-registrada

- **Hipótese:** se o comparador de `verificacao-kummer-estendida.py` tem poder de detecção
  contra erro sutil e não só contra erro grosseiro, então existe ao menos um mutante de uma
  edição no laço de `12_kummer_single_carry.py` que diverge de `v_p(binom(n,k))` em menos de
  1% dos pares nos cinco primos e ainda assim é detectado — porque um comparador cujo menor
  erro detectável é grande só demonstra poder contra a classe grande.
- **Predição:** ao enumerar as mutações de uma edição nos cinco loci e medir a taxa de cada
  uma na faixa `n` de 201 a 2000, espera-se encontrar ao menos um mutante com
  `0 < taxa < 0,01` nos cinco primos.
- **Critério de sucesso:** apoiada se existir tal mutante.
- **Critério de morte:** abandonada se nenhuma mutação de uma edição produzir taxa abaixo de
  1% simultaneamente nos cinco primos — e nesse caso o resultado é a menor taxa alcançada, o
  mutante que a alcançou, e a declaração de que a detecção de erro sutil **não** é
  demonstrável com mutante de uma edição neste laço.
- **Rigor pretendido:** R3.

## 2. A definição de "apto" que usei, e por quê

**Critério de aceitação 5.** A definição usada é:

> **apto = `0 < taxa < 0,01` simultaneamente nos cinco primos.**

A guarda `> 0` **não está na letra** do critério de morte, e é `OP-292` que a exige. Sem ela,
um mutante **equivalente** — que não difere do original em par nenhum, e que portanto o
comparador não detecta em coisa alguma — satisfaz o critério e permitiria declarar `passou`
sobre nada. O enunciado do objetivo tem a guarda que falta ao critério: ele diz *"e o
comparador de `verificacao-kummer-estendida.py` o detecta"*.

**O critério não foi reescrito; foi apertado.** As duas leituras são reportadas lado a lado
em `[5]` e na seção 5, para que o revisor julgue as duas. E a diferença entre elas não é
teórica nesta rodada:

| leitura | mutantes que satisfazem | o que são |
|---|---:|---|
| `taxa < 0,01` nos cinco (a letra) | **13** | todos com taxa **exatamente 0** — são os equivalentes |
| `0 < taxa < 0,01` nos cinco (a usada) | **0** | nenhum, com uma edição ou com duas |

O programa confere e imprime que o conjunto apto-literal é **exatamente** o conjunto dos
equivalentes (`[5]`: `-> o conjunto apto-LITERAL e exatamente o conjunto dos EQUIVALENTES:
True`). Ou seja: sob a letra, os 13 "aprovados" são 13 programas que não têm erro nenhum.

## 3. Aferição contra medição independente — `[2]`

Antes de qualquer número próprio, o programa reproduz os números **congelados** das duas
sondas da montagem, na faixa delas (`n` de 201 a 400, 60.300 pares por primo), lendo
`bundle/arquivos/montagem/sonda-saida.txt` e `sonda-saida-2.txt` e comparando **inteiro
contra inteiro** — divergências absolutas, saídas distintas e estouros do teto.

- **premissa da sonda conferida, não suposta:** o laço original é igual a `v_p` nesta faixa —
  **0** divergências em 301.500 comparações;
- **49 de 49 mutantes reproduzem exatos**, nos três campos.

Isso afere duas coisas de uma vez, e as duas importam:

1. **o teto de 64 iterações deste programa não muda número nenhum** contra o teto de 200 das
   sondas (seção 8.2);
2. **as funções deste programa concordam com as das sondas**, que foram escritas de outra
   forma — composição por `lambda` lá, molde especializado por locus aqui.

**Segunda aferição, contra `RES-T-064`, na faixa inteira.** Dois mutantes desta enumeração
são medições publicadas de `T-064`, e reproduzem exatas nos 1.982.700 pares por primo:

| mutante | `RES-T-064` | medido aqui `[5]` |
|---|---|---|
| `val = rx + ry` (V1), divergências | 1.417.526 / 931.230 / 479.610 / 227.143 / 154.880 | **idênticas** |
| `val = rx + ry` (V1), saídas distintas | 10 / 7 / 5 / 4 / 4 | **idênticas** |
| `carry = 1` (C1), divergências | 0 / 0 / 0 / 0 / 0 | **idênticas** |
| `carry = 1` (C1), saídas distintas | 11 / 7 / 5 / 4 / 4 | **idênticas** |

A linha de `C1` é a **âncora de equivalência** que o briefing exige como segunda classe de
ground truth: se `carry = 1` acusasse qualquer divergência, o comparador de mutantes estaria
errado e nenhum número da rodada valeria. O programa aborta com `erro` nesse caso; não
disparou.

## 4. Ground truth no output — `[1]`

14 âncoras, todas **OK**. O esperado de cada uma vem da **fatoração declarada**, e o programa
confere que a fatoração reconstrói o binomial — a âncora se justifica no próprio output, não
por afirmação neste texto. Copiadas de `verificacao-kummer-estendida.py` (`T-064`).

- 2 herdadas de `T-062`: `v_2(binom(4,2)) = v_2(6) = 1`, `v_5(binom(10,5)) = v_5(252) = 0`;
- **12 com `n` dentro da faixa** `201..2000`, incluindo o topo (`v_2(binom(2000,1)) = 4`);
- **os primos novos 7 e 11 cobertos** — `v_7(binom(343,1)) = 3`, `v_11(binom(1331,1)) = 3`,
  e as duas de `binom(1001,2) = 500500`.

Cada âncora é conferida pelas **duas** vias — divisão inteira do `math.comb` e contagem de
carries — e as duas têm de bater com a fatoração.

## 5. A enumeração — `[5]`

**Critério de aceitação 4.** 66 mutantes: os **49** da montagem (obrigatórios: "pode conter
mais, nunca menos") mais **17** acrescentados por esta tarefa, escolhidos dentro da mesma
gramática e de propósito para disparar raro. `ed` é o número de edições; `ed=2` são os cinco
que a montagem incluiu para mostrar que nem afrouxando a regra o piso desce, e estão
**excluídos** do veredito estrito.

As taxas são razões, recomputáveis das divergências absolutas da tabela seguinte com o mesmo
denominador (1.982.700 por primo): `1.042.624 / 1.982.700 = 0,525861`.

| id | locus | edição | ed | p=2 | p=3 | p=5 | p=7 | p=11 |
|---|---|---|:--:|--:|--:|--:|--:|--:|
| W1 | while | `while x > 0 or y > 0` | 1 | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| W2 | while | `while (x > 0 and y > 0) or carry > 0` | 1 | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| W3 | while | `while x > 0 or y > 0 or carry > 1` | 1 | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| W4 | while | `while x > 1 or y > 0 or carry > 0` | 1 | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| W5 | while | `while x > 0 or (y > 0 and carry > 0)` | 1 | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| V1 | val | `val = rx + ry` | 1 | 0,714947 | 0,469678 | 0,241897 | 0,114562 | 0,078116 |
| V2 | val | `val = rx + carry` | 1 | 0,922977 | 0,893518 | 0,843055 | 0,792414 | 0,785208 |
| V3 | val | `val = ry + carry` | 1 | 0,922977 | 0,893518 | 0,843055 | 0,792414 | 0,785208 |
| V4 | val | `val = rx - ry + carry` | 1 | 0,922977 | 0,893518 | 0,843055 | 0,792414 | 0,785208 |
| V5 | val | `val = rx + ry - carry` | 1 | 0,787594 | 0,603174 | 0,352054 | 0,200609 | 0,143305 |
| V6 | val | `val = rx * ry + carry` | 1 | 0,922977 | 0,788507 | 0,344007 | 0,290019 | 0,443905 |
| V7 | val | `val = rx + ry + carry + 1` † | 1 | 1,000000 | 0,955620 | 0,583886 | 0,341523 | 0,233404 |
| V8 | val | `val = rx + ry + carry - 1` | 1 | 0,922977 | 0,788507 | 0,534404 | 0,322615 | 0,225516 |
| V9 | val | `val = ry + rx + carry` | 1 | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| V10 | val | `val = rx + ry + carry * carry` | 1 | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| V11 | val | `val = rx + ry + carry + p` † | 1 | 1,000000 | 1,000000 | 1,000000 | 1,000000 | 1,000000 |
| T1 | limiar | `if val > p` | 1 | 0,922977 | 0,788507 | 0,534404 | 0,322615 | 0,225516 |
| T2 | limiar | `if val >= p - 1` | 1 | 1,000000 | 0,943146 | 0,579846 | 0,340729 | 0,233154 |
| T3 | limiar | `if val >= p + 1` | 1 | 0,922977 | 0,788507 | 0,534404 | 0,322615 | 0,225516 |
| T4 | limiar | `if val > p - 1` | 1 | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| T5 | limiar | `if val <= p` | 1 | 0,974001 | 0,934757 | 0,889905 | 0,840885 | 0,885596 |
| T6 | limiar | `if val >= 2*p` | 1 | 0,922977 | 0,893518 | 0,843055 | 0,792414 | 0,785208 |
| **T7** | limiar | **`if val == p`** | 1 | **0,525861** | 0,627571 | 0,654357 | 0,664582 | **0,696592** |
| T8 | limiar | `if val >= 2*p - 1` | 1 | 0,922977 | 0,893518 | 0,843055 | 0,792414 | 0,785208 |
| T9 | limiar | `if val > 2*p - 2` | 1 | 0,922977 | 0,893518 | 0,843055 | 0,792414 | 0,785208 |
| T10 | limiar | `if val >= p and val < 2*p - 1` ‡ | 2 | 0,525861 | 0,183061 | 0,044409 | 0,014023 | 0,003329 |
| T11 | limiar | `if val >= p and rx > 0` ‡ | 2 | 0,533211 | 0,207348 | 0,055630 | 0,017319 | 0,007379 |
| T12 | limiar | `if val >= p and carry == 0` ‡ | 2 | 0,787594 | 0,641940 | 0,471478 | 0,363737 | 0,331937 |
| T13 | limiar | `if val >= p or rx == p - 1` ‡ | 2 | 0,810794 | 0,382704 | 0,104131 | 0,040233 | 0,016304 |
| C1 | carry | `carry = 1` | 1 | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| C2 | carry | `carry = 0` | 1 | 0,714947 | 0,469678 | 0,241897 | 0,114562 | 0,078116 |
| C3 | carry | `carry = val % p` | 1 | 0,714947 | 0,357671 | 0,214342 | 0,232941 | 0,170147 |
| C4 | carry | `carry = val // p + 1` † | 1 | 0,922977 | 0,682084 | 0,240263 | 0,105651 | 0,074315 |
| C5 | carry | `carry = val` † | 1 | 0,922977 | 0,893518 | 0,843055 | 0,792414 | 0,785208 |
| C6 | carry | `carry = p` † | 1 | 0,922977 | 0,893518 | 0,843055 | 0,792414 | 0,785208 |
| C7 | carry | `else: carry = 1` † | 1 | 1,000000 | 1,000000 | 1,000000 | 1,000000 | 1,000000 |
| C8 | carry | `else: carry = val` † | 1 | 1,000000 | 1,000000 | 1,000000 | 1,000000 | 1,000000 |
| C9 | carry | `carry = val // p if val < 2*p-1 else 0` ‡ | 2 | 0,269842 | 0,053572 | 0,007389 | 0,001112 | 0,000305 |
| C10 | carry | `carry = 1 - val // p` | 1 | 0,714947 | 0,469678 | 0,241897 | 0,114562 | 0,078116 |
| R1 | rx/ry | `rx = x % (p + 1)` | 1 | 0,902405 | 0,814361 | 0,702104 | 0,640135 | 0,560557 |
| R2 | rx/ry | `ry = y % (p + 1)` | 1 | 0,902405 | 0,814361 | 0,702104 | 0,640135 | 0,560557 |
| R3 | rx/ry | `rx = x % (p * p)` | 1 | 0,984281 | 0,964916 | 0,910940 | 0,891892 | 0,816845 |
| R4 | rx/ry | `rx = x // p` | 1 | 0,990877 | 0,950852 | 0,851383 | 0,777767 | 0,622787 |
| S1 | passo | `x //= p + 1` | 1 | 0,828244 | 0,728159 | 0,623116 | 0,510897 | 0,413199 |
| S2 | passo | `y //= p + 1` | 1 | 0,828244 | 0,728159 | 0,623116 | 0,510897 | 0,413199 |
| S3 | passo | `x //= p * p` | 1 | 0,824996 | 0,735660 | 0,623798 | 0,504525 | 0,486986 |
| S4 | passo | `y //= p * p` | 1 | 0,824996 | 0,735660 | 0,623798 | 0,504525 | 0,486986 |
| S5 | passo | `x //= p - 1` † | 1 | 0,999092 | 0,796574 | 0,635200 | 0,556052 | 0,431486 |
| S6 | passo | `x, y = y // p, x // p` | 1 | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| E1 | limiar | `if val >= p - 2` | 1 | 1,000000 | 1,000000 | 0,847932 | 0,714151 | 0,409981 |
| E2 | limiar | `if val > 0` | 1 | 1,000000 | 1,000000 | 1,000000 | 1,000000 | 1,000000 |
| E3 | limiar | `if rx + ry >= p` | 1 | 0,714947 | 0,469678 | 0,241897 | 0,114562 | 0,078116 |
| E4 | limiar | `if val < p` | 1 | 0,936608 | 0,896346 | 0,876739 | 0,753989 | 0,921583 |
| E5 | val | `val = rx + ry + carry * p` † | 1 | 0,922977 | 0,893518 | 0,843055 | 0,792414 | 0,785208 |
| E6 | val | `val = rx + ry + 2*carry` † | 1 | 0,922977 | 0,702746 | 0,253175 | 0,109284 | 0,074537 |
| E7 | val | `val = rx + ry * carry` | 1 | 0,922977 | 0,893518 | 0,843055 | 0,792414 | 0,785208 |
| **E8** | val | **`val = rx * rx + ry + carry`** | 1 | **0,000000** | 0,553861 | 0,687954 | 0,800255 | 0,706073 |
| E9 | carry | `carry = val // (p + 1)` | 1 | 0,714947 | 0,347423 | 0,103541 | 0,033522 | 0,014453 |
| E10 | carry | `carry = val // (p - 1)` † | 1 | 0,922977 | 0,441936 | 0,036060 | 0,006718 | 0,001861 |
| E11 | carry | `carry = val % 2` | 1 | 0,714947 | 0,206482 | 0,106905 | 0,051013 | 0,036339 |
| E12 | carry | `else: carry = val // p` | 1 | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| E13 | while | `while x > 0 and y > 0 or carry > 0` | 1 | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| E14 | while | `while x > 0 or y > 1 or carry > 0` | 1 | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| E15 | rx/ry | `ry = y % (p * p)` | 1 | 0,984281 | 0,964916 | 0,910940 | 0,891892 | 0,816845 |
| E16 | rx/ry | `ry = y // p` | 1 | 0,990877 | 0,950852 | 0,851383 | 0,777767 | 0,622787 |
| E17 | passo | `y //= p - 1` † | 1 | 0,999092 | 0,796574 | 0,635200 | 0,556052 | 0,431486 |

† **estoura o teto de iterações** em parte ou em todo o domínio — seção 8.2, e a contagem
está na tabela abaixo. ‡ são **duas** edições e estão fora do veredito estrito.

### 5.1 Divergências absolutas, saídas distintas e estouros

As cinco taxas de cada linha acima são estes inteiros divididos por 1.982.700.

**A divergência soma resposta errada e não-terminação**, e é por isso que a coluna de
estouros está aqui: a taxa publicada na seção 5 é `(resposta errada + não terminou) / pares`,
e subtrair os estouros da coluna de divergências decompõe as duas populações. O veredito foi
conferido também sob essa exclusão, sem mudança (`RC-T-083`, achado 2). Ver seção 8.2.

| id | divergências (p=2,3,5,7,11) | saídas distintas | estouros do teto |
|---|---|---|---|
| W1 | 0,0,0,0,0 | 11,7,5,4,4 | 0,0,0,0,0 |
| W2 | 0,0,0,0,0 | 11,7,5,4,4 | 0,0,0,0,0 |
| W3 | 0,0,0,0,0 | 11,7,5,4,4 | 0,0,0,0,0 |
| W4 | 0,0,0,0,0 | 11,7,5,4,4 | 0,0,0,0,0 |
| W5 | 0,0,0,0,0 | 11,7,5,4,4 | 0,0,0,0,0 |
| V1 | 1417526,931230,479610,227143,154880 | 10,7,5,4,4 | 0,0,0,0,0 |
| V2 | 1829986,1771578,1671525,1571119,1556832 | 1,1,1,1,1 | 0,0,0,0,0 |
| V3 | 1829986,1771578,1671525,1571119,1556832 | 1,1,1,1,1 | 0,0,0,0,0 |
| V4 | 1829986,1771578,1671525,1571119,1556832 | 1,1,1,1,1 | 0,0,0,0,0 |
| V5 | 1561562,1195914,698018,397747,284130 | 6,7,5,4,4 | 0,0,0,0,0 |
| V6 | 1829986,1563372,682062,575021,880130 | 1,7,5,5,4 | 0,0,0,0,0 |
| V7 | 1982700,1894707,1157670,677138,462770 | 0,8,5,4,4 | **1982700**,0,0,0,0 |
| V8 | 1829986,1563372,1059562,639649,447130 | 1,7,5,4,4 | 0,0,0,0,0 |
| V9 | 0,0,0,0,0 | 11,7,5,4,4 | 0,0,0,0,0 |
| V10 | 0,0,0,0,0 | 11,7,5,4,4 | 0,0,0,0,0 |
| V11 | 1982700,1982700,1982700,1982700,1982700 | 0,0,0,0,0 | **1982700,1982700,1982700,1982700,1982700** |
| T1 | 1829986,1563372,1059562,639649,447130 | 1,7,5,4,4 | 0,0,0,0,0 |
| T2 | 1982700,1869975,1149660,675563,462275 | 11,8,5,4,4 | 0,0,0,0,0 |
| T3 | 1829986,1563372,1059562,639649,447130 | 1,7,5,4,4 | 0,0,0,0,0 |
| T4 | 0,0,0,0,0 | 11,7,5,4,4 | 0,0,0,0,0 |
| T5 | 1931151,1853343,1764414,1667223,1755872 | 8,8,6,5,5 | 0,0,0,0,0 |
| T6 | 1829986,1771578,1671525,1571119,1556832 | 1,1,1,1,1 | 0,0,0,0,0 |
| **T7** | **1042624,1244286,1297393,1317667,1381132** | 11,7,5,4,4 | 0,0,0,0,0 |
| T8 | 1829986,1771578,1671525,1571119,1556832 | 1,1,1,1,1 | 0,0,0,0,0 |
| T9 | 1829986,1771578,1671525,1571119,1556832 | 1,1,1,1,1 | 0,0,0,0,0 |
| T10 | 1042624,362955,88050,27804,6600 | 11,7,5,4,4 | 0,0,0,0,0 |
| T11 | 1057197,411108,110298,34339,14630 | 11,7,5,4,4 | 0,0,0,0,0 |
| T12 | 1561562,1272774,934800,721182,658132 | 6,4,3,3,3 | 0,0,0,0,0 |
| T13 | 1607561,758787,206460,79769,32325 | 11,7,5,4,4 | 0,0,0,0,0 |
| C1 | 0,0,0,0,0 | 11,7,5,4,4 | 0,0,0,0,0 |
| C2 | 1417526,931230,479610,227143,154880 | 10,7,5,4,4 | 0,0,0,0,0 |
| C3 | 1417526,709154,424975,461853,337350 | 10,8,6,5,4 | 0,0,0,0,0 |
| C4 | 1829986,1352367,476370,209475,147345 | 1,8,5,4,4 | **1829986**,0,0,0,0 |
| C5 | 1829986,1771578,1671525,1571119,1556832 | 1,1,1,1,1 | **1829986,1771578,1671525,1571119,1556832** |
| C6 | 1829986,1771578,1671525,1571119,1556832 | 1,1,1,1,1 | **1829986,1771578,1671525,1571119,1556832** |
| C7 | 1982700,1982700,1982700,1982700,1982700 | 0,0,0,0,0 | **1982700,1982700,1982700,1982700,1982700** |
| C8 | 1982700,1982700,1982700,1982700,1982700 | 0,0,0,0,0 | **1982700,1982700,1982700,1982700,1982700** |
| C9 | 535016,106218,14650,2205,605 | 11,7,5,4,4 | 0,0,0,0,0 |
| C10 | 1417526,931230,479610,227143,154880 | 10,7,5,4,4 | 0,0,0,0,0 |
| R1 | 1789198,1614634,1392061,1269195,1111416 | 12,8,5,4,4 | 0,0,0,0,0 |
| R2 | 1789198,1614634,1392061,1269195,1111416 | 12,8,5,4,4 | 0,0,0,0,0 |
| R3 | 1951533,1913139,1806120,1768354,1619559 | 12,8,6,5,4 | 0,0,0,0,0 |
| R4 | 1964612,1885255,1688038,1542079,1234800 | 14,8,5,4,4 | 0,0,0,0,0 |
| S1 | 1642160,1443720,1235452,1012956,819250 | 11,7,5,4,4 | 0,0,0,0,0 |
| S2 | 1642160,1443720,1235452,1012956,819250 | 11,7,5,4,4 | 0,0,0,0,0 |
| S3 | 1635720,1458594,1236805,1000321,965547 | 11,7,5,4,4 | 0,0,0,0,0 |
| S4 | 1635720,1458594,1236805,1000321,965547 | 11,7,5,4,4 | 0,0,0,0,0 |
| S5 | 1980900,1579368,1259412,1102484,855508 | 1,11,6,5,4 | **1980900**,0,0,0,0 |
| S6 | 0,0,0,0,0 | 11,7,5,4,4 | 0,0,0,0,0 |
| E1 | 1982700,1982700,1681195,1415948,812870 | 4,7,6,5,4 | 0,0,0,0,0 |
| E2 | 1982700,1982700,1982700,1982700,1982700 | 11,7,5,4,4 | 0,0,0,0,0 |
| E3 | 1417526,931230,479610,227143,154880 | 10,7,5,4,4 | 0,0,0,0,0 |
| E4 | 1857013,1777185,1738310,1494933,1827222 | 12,8,6,5,5 | 0,0,0,0,0 |
| E5 | 1829986,1771578,1671525,1571119,1556832 | 1,1,1,1,1 | **1829986,1771578,1671525,1571119,1556832** |
| E6 | 1829986,1393335,501970,216678,147785 | 1,8,6,5,4 | **1829986**,0,0,0,0 |
| E7 | 1829986,1771578,1671525,1571119,1556832 | 1,1,1,1,1 | 0,0,0,0,0 |
| **E8** | **0**,1098141,1364007,1586666,1399930 | 11,8,6,5,4 | 0,0,0,0,0 |
| E9 | 1417526,688836,205290,66465,28655 | 10,7,5,4,4 | 0,0,0,0,0 |
| E10 | 1829986,876227,71496,13320,3690 | 1,8,5,4,4 | **1829986**,0,0,0,0 |
| E11 | 1417526,409392,211960,101143,72050 | 10,7,5,4,4 | 0,0,0,0,0 |
| E12 | 0,0,0,0,0 | 11,7,5,4,4 | 0,0,0,0,0 |
| E13 | 0,0,0,0,0 | 11,7,5,4,4 | 0,0,0,0,0 |
| E14 | 0,0,0,0,0 | 11,7,5,4,4 | 0,0,0,0,0 |
| E15 | 1951533,1913139,1806120,1768354,1619559 | 12,8,6,5,4 | 0,0,0,0,0 |
| E16 | 1964612,1885255,1688038,1542079,1234800 | 14,8,5,4,4 | 0,0,0,0,0 |
| E17 | 1980900,1579368,1259412,1102484,855508 | 1,11,6,5,4 | **1980900**,0,0,0,0 |

## 6. O piso, e a declaração que o critério de morte pede — `[5]`

**Critério de aceitação 6.** "Menor taxa" é ambíguo em cinco números, então a métrica de
ordenação vai declarada:

> **Métrica: a MÁXIMA das cinco taxas.** É a que o critério mede — ele pede taxa abaixo da
> barra **simultaneamente** nos cinco primos, e o vínculo simultâneo é exatamente o máximo.

A menor taxa em `p = 2` isolada também é reportada, porque é a outra leitura possível.

### Piso com UMA edição — o que o critério pede

**47** mutantes de uma edição acusam (taxa > 0) nos cinco primos. O piso é:

| | mutante | p=2 | p=3 | p=5 | p=7 | p=11 | **máx** |
|---|---|--:|--:|--:|--:|--:|--:|
| **piso por taxa máxima** | **`if val == p`** (T7) | 0,525861 | 0,627571 | 0,654357 | 0,664582 | 0,696592 | **0,696592** |
| **piso por taxa em `p=2`** | **`if val == p`** (T7) | **0,525861** | 0,627571 | 0,654357 | 0,664582 | 0,696592 | 0,696592 |

**As duas leituras dão o mesmo mutante.** A barra do critério é 0,01; o piso está
**70 vezes** acima dela (`0,696592 / 0,01 = 69,66`). Não é perto, não é um ajuste de
distância.

As cinco menores taxas máximas, com uma edição: `if val == p` (0,696592), `val = rx + ry`
(0,714947), `carry = 0` (0,714947), `carry = val % p` (0,714947), `carry = 1 - val // p`
(0,714947).

### Piso admitindo duas edições — mesmo afrouxando, não desce até a barra

52 mutantes acusam nos cinco primos. O piso passa a ser
`carry = val // p if val < 2*p-1 else 0` (C9), com máxima **0,269842** — ainda **27 vezes**
a barra. Ele chega a 0,000305 em `p = 11` e a 0,007389 em `p = 5`, mas prende em 0,269842
em `p = 2`.

### 6.1 Qual metade do critério é que é inalcançável: "uma edição" ou "nos cinco primos"?

O critério pede **duas** coisas ao mesmo tempo. O veredito diz que o conjunto é vazio, mas
não diz qual das duas exigências o esvazia — e a declaração do ramo de falha precisa nomear
isso, senão "não é demonstrável" fica maior do que o medido.

Medi, para **cada um dos 31 subconjuntos não vazios** dos cinco primos, se existe mutante de
**uma edição** com `0 < taxa < 0,01` em todo primo do subconjunto. `[5]`.

| subconjunto | mutante | pior taxa no subconjunto |
|---|---|--:|
| `{7, 11}` | `carry = val // (p - 1)` (E10) | 0,006718 |
| `{7}` | `carry = val // (p - 1)` (E10) | 0,006718 |
| `{11}` | `carry = val // (p - 1)` (E10) | 0,001861 |

- **28 dos 31 subconjuntos não admitem nenhum;**
- **o maior que admite tem 2 primos de 5;**
- **nenhum subconjunto que contenha `p = 2` admite algum — 0 de 16.**

**A leitura, e ela muda a forma da conclusão:** a exigência que esvazia o conjunto é **"nos
cinco primos"**, não **"uma edição"**. Com uma única edição, `carry = val // (p - 1)` já é um
erro raro — 13.320 pares em 1.982.700 em `p = 7`, 3.690 em `p = 11` — e o comparador o
detecta. O que não existe é um mutante que seja raro **simultaneamente** em base 2, onde o
limite inferior da seção 7.3 impede, e nas bases maiores.

**Consequência para o poder do comparador**, e é mais favorável a ele do que o veredito
sozinho sugere: contra erro de taxa abaixo de 0,01, o comparador tem poder **demonstrável** em
`p = 7` e `p = 11`. O que fica sem demonstração é o poder em `p = 2`, `p = 3` e `p = 5` — e
em `p = 2` a seção 7.3 mostra que a demonstração é impossível ao alcance de uma edição, não
apenas ausente.

O comparador de `verificacao-kummer-estendida.py` não foi executado nesta tarefa; E10 foi
medido por `outbox/enumeracao-mutantes.py`. O que está demonstrado é a existência de um alvo
de taxa rara em `p = 7` e `p = 11`, e é `T-086` que converte isso em poder medido.

### A declaração que o critério de morte pede, verbatim do que ele manda declarar

> **A detecção de erro sutil NÃO é demonstrável com mutante de uma edição neste laço.** Entre
> os 66 mutantes enumerados sob a gramática da seção 8 — os 49 da montagem mais 17
> acrescentados de propósito para disparar raro —, nenhum produz taxa de divergência
> estritamente positiva e abaixo de 0,01 simultaneamente nos cinco primos `{2,3,5,7,11}` na
> faixa `n` de 201 a 2000. O piso é `if val == p`, com máxima 0,696592 sobre os cinco primos
> e 0,525861 em `p = 2`. **O poder demonstrado do comparador de
> `verificacao-kummer-estendida.py` fica, portanto, limitado a erro grosseiro** — a classe
> cuja taxa por par é de ordem 0,1 a 1,0 —, e o `passou` de `T-064` sustenta *"o laço não tem
> erro grosseiro nesta faixa"*, não *"o laço não tem erro sutil nesta faixa"*.

**O que esta declaração NÃO diz**, e as distinções são o ponto da tarefa:

- ela **não** diz que o comparador é fraco, nem que erro sutil existe e passou. Ela diz que
  **este experimento não consegue produzir a evidência** no vínculo dos cinco primos — o laço
  não admite, ao alcance de uma edição, um erro raro em base 2 contra o qual medir. É um
  limite do método de aferição, não um defeito medido no comparador;
- ela **não** diz que o comparador não tem poder contra erro raro em primo nenhum. A seção
  6.1 mede o contrário: em `p = 7` e `p = 11` o poder contra taxa abaixo de 0,01 está
  **demonstrável**, por `carry = val // (p - 1)`. O que o critério exige, e não se obtém, é a
  simultaneidade nos cinco.

## 7. Anomalias — reportadas antes de interpretar

### 7.1 O piso SUBIU ao estender a faixa, e isso é o contrário do risco esperado

**Esperado:** que a faixa maior, com mais pares e mais posições de dígito, desse a algum
mutante a chance de disparar raro que a sonda de 200 linhas não dava.

**Observado:** o piso piorou. Na sonda da montagem (`n` 201 a 400), `if val == p` tinha
máxima **0,567297**; na faixa inteira tem **0,696592**. A taxa em `p = 2` do mesmo mutante
foi de 0,403731 para 0,525861.

**Por que é estranho:** intuitivamente, mais pares deveriam diluir. Não diluem porque a taxa
não é por dígito, é por **par**, e um par diverge se **qualquer** uma das suas posições de
dígito disparar. `n` maior tem mais posições, então mais chances de divergir. A faixa maior
**amplifica** a taxa em vez de atenuá-la.

**Teste que distingue bug de fenômeno:** a seção 7.3 mede a taxa por **dígito**, que não
depende da faixa, e ela é constante e igual a `1/8` no piso — enquanto a taxa por par cresce
com `n`. As duas medições são consistentes com amplificação e inconsistentes com bug de
contagem. Além disso, `[2]` reproduz exatos os números da montagem na faixa dela.

### 7.2 O mutante que realiza o piso é o ÚNICO em que `p = 2` não prende

A montagem declarou, como leitura: *"`p = 2` é sempre quem prende"*. Medido `[5]`: entre os
52 mutantes que acusam nos cinco primos, **`p = 2` realiza a taxa máxima em 51**. A exceção
é **`if val == p` (T7)**, onde quem prende é `p = 11` — e T7 é exatamente o piso.

**Por que é estranho:** a leitura estrutural da montagem prevê que a barreira esteja em
`p = 2`, e o mutante que mais se aproxima da barra é justamente aquele em que ela não está.

**Leitura, declarada como leitura e não como medição:** `if val == p` troca `val >= p` por
`val == p`, e portanto perde o ramo em `val > p`, isto é `val` em `[p+1, 2p-1]`. Esse
intervalo é **vazio em `p = 2`** (onde `val` só pode ser 2 ou 3, e `[3,3]` tem um ponto) e
cresce com `p` — daí a taxa crescer com `p` neste mutante, ao contrário de todos os outros.
**Não medi essa causa isoladamente**, e ela não sustenta conclusão: o fato medido é a tabela
de quem prende.

**O que isso não muda:** a leitura "`p = 2` prende" continua correta como descrição de 51 de
52, e continua sendo o que impede os mutantes de taxa decrescente (T10, T11, C9, E10) de
cruzarem a barra. A exceção não abre caminho para a barra — T7 está 70 vezes acima dela em
todos os cinco primos.

### 7.3 A causa estrutural, medida em vez de herdada — `[3]`

A montagem pediu que eu confirmasse ou não a leitura *"não existe evento raro em base 2 ao
alcance de uma edição"*. Medi por enumeração exaustiva do espaço de estados do dígito, e a
leitura **se confirma, com um limite inferior exato**.

O estado de um passo do laço é `(rx, ry, carry)` com `rx, ry` em `[0, p-1]` e `carry` em
`{0,1}`: são `2p²` estados — **8** em `p = 2`. Para cada mutante do **corpo**, `delta_p` é a
fração desses estados em que o par `(incrementa?, próximo carry)` difere do original.

**O resultado é aritmético, não amostral:** `delta_2` é uma fração com denominador 8, logo
**qualquer mutante de corpo não equivalente tem `delta_2 >= 1/8 = 0,125`**. Medido: o mínimo
não nulo é exatamente 0,125, atingido por T7, T10, T11, T13 e C9 — os cinco que mais se
aproximam da barra.

Isso vale para **todo** mutante cujo comportamento por dígito seja função de
`(rx, ry, carry)`, e não só para os 46 do catálogo — é o espaço inteiro daquele locus. Não
vale para mutantes do `while`, do passo, e da extração de `rx`/`ry`, que mudam a estrutura do
laço e não a função de transição do dígito; esses estão fora desta conta e marcados como tal.

**Da taxa por dígito à taxa por par:** um par `(n,k)` com `n <= 2000` tem `~log_2(n) = 11,0`
posições de dígito em base 2, e diverge se qualquer uma disparar. Se as posições fossem
independentes, a taxa por par seria `1 - (1 - 0,125)^11 = 0,7698`. **As posições não são
independentes** — o `carry` acopla dígitos vizinhos — e o valor medido no piso é 0,525861,
não 0,7698. A conta entra como **ordem de grandeza que explica por que 0,01 não está ao
alcance**, e não como predição ajustada.

### 7.4 Três mutantes equivalentes que a montagem não tinha, e um equivalente só em `p = 2`

A montagem mediu 10 equivalentes. Medi **13** nos mesmos loci; os três novos são meus
acréscimos:

- **`else: carry = val // p` (E12)** — equivalente porque no ramo `else` vale `val < p`, logo
  `val // p == 0`, que é o que o original atribui. `delta = 0` nos cinco primos `[3]`;
- **`while x > 0 and y > 0 or carry > 0` (E13)** e **`while x > 0 or y > 1 or carry > 0`
  (E14)** — equivalentes, como os cinco do `while` que a montagem já tinha.

Com isso, **7 de 7 mutações testadas no locus do `while` são equivalentes**, o que confirma e
estende o "terceiro ganho" de `OP-292`: aquele locus não contém mutante detectável nenhum, e
enumerá-lo é trabalho com zero pré-conhecido.

**E um achado que não é equivalência nem detecção:** **`val = rx * rx + ry + carry` (E8)**
tem taxa **exatamente 0 em `p = 2`** e 0,55 a 0,80 nos outros quatro primos. É equivalente
**apenas em `p = 2`**, porque ali `rx` só vale 0 ou 1 e `rx² = rx`. É o único mutante dos 66
que não é nem equivalente nem acusador nos cinco.

**Por que isto importa para o critério:** ele mostra que o vínculo "nos cinco primos" pode
falhar por **dois** motivos opostos — taxa alta demais (o caso de 51 mutantes, `p = 2`
prende) e taxa **exatamente zero** (o caso de E8, equivalência dependente do primo). Um
critério que só olhasse o teto trataria E8 como candidato; ele não é.

### 7.5 O custo real ficou 2,77 vezes acima da estimativa da montagem escalada

Reportado antes de interpretar, e medido na seção 9. Não invalida número nenhum — é tempo de
parede, não resultado — mas a estimativa que a montagem entregou para desenhar o programa
estava otimista por um fator que vale registrar.

### 7.6 O que esta tarefa NÃO resolve, e é fácil ler errado

`RES-T-062` seção 6.4 e `RES-T-064` seção 7.5 **continuam de pé**. Medir o piso de detecção
responde *"o comparador só pega erro de taxa alta"*. **Não** responde à circularidade: se os
dois lados comparados são a mesma identidade clássica, erro zero era garantido de antemão.
**Um piso de detecção alto não é evidência contra a circularidade, e um piso baixo também não
seria** — são perguntas diferentes. Nada neste documento deve ser lido como se reduzisse
aquele problema.

## 8. O que a enumeração NÃO cobre

**Critério de aceitação 10.** "Todas as mutações de uma edição" não é conjunto finito sem uma
gramática de operadores declarada. **Esta enumeração é um catálogo, não um universo.**

### 8.1 A gramática usada

Uma edição = uma alteração pontual em **um** locus. Os cinco do critério de morte, mais o
locus da extração de dígito que a rodada 2 da montagem abriu:

| locus | linhas | operadores admitidos |
|---|---|---|
| L1 condição do `while` | 12 | remover um disjunto; `or` → `and`; deslocar um limiar em ±1; reagrupar parênteses |
| L2 termos de `val` | 15 | remover um termo; inverter sinal; `+` → `*`; ±1; somar `p`; permutar; elevar ao quadrado; multiplicar por constante ou por `p` |
| L3 limiar do `if` | 16 | trocar o operador relacional; deslocar a fronteira para `p±1`, `p-2`, `2p`, `2p-1`, `2p-2`, 0 ou 1; inverter o sentido; igualdade; remover um termo do lado esquerdo |
| L4 expressão do `carry` | 18 e 20 | constante; `%` no lugar de `//`; ±1; trocar o divisor; condicional sobre o topo do codomínio |
| L5 passo de `x` e `y` | 21-22 | divisor `p+1`, `p-1` ou `p*p`; trocar `x` por `y` |
| L6 extração de `rx`/`ry` | 13-14 | módulo `p+1` ou `p*p`; `//` no lugar de `%` |

**Fica de fora, e portanto NÃO está medido:**

- inserção ou remoção de statements — o corpo tem sempre os mesmos comandos;
- alteração de `carries += 1`, o incremento em si (linha 17);
- alteração da inicialização (`x = k`, `y = n - k`, `carries = 0`, `carry = 0`);
- alteração do valor de retorno (linha 23);
- reordenação de statements dentro do corpo;
- edição que atravesse **dois** loci ao mesmo tempo — com a exceção dos cinco marcados
  `ed=2`, que estão excluídos do veredito estrito;
- mutação de operador em posição que a gramática não lista (por exemplo `>>` no lugar de
  `//`), e qualquer mutação de tipo (`int` → `float`).

**A consequência honesta:** a afirmação da seção 6 é *"nenhum mutante desta gramática"*, não
*"nenhum mutante concebível"*. O limite inferior da seção 7.3 é mais forte que o catálogo —
ele cobre o espaço inteiro do locus do corpo — mas também não cobre L1, L5 e L6.

### 8.2 O teto de iterações, e por que 64

**Critério de aceitação 8.** Mutantes que não terminam não são mutantes de taxa 1,000, e a
diferença aparece na tabela 5.1 em coluna própria.

**Composição da taxa publicada, e a tabela 5.1 permite decompô-la:** a taxa publicada é
`(resposta errada + não terminou) / pares` — as duas populações entram no mesmo numerador. A
coluna de estouros da tabela 5.1 permite decompô-la, e o veredito foi conferido também sob
exclusão dos não-terminantes, sem mudança: essa reconferência está em `RC-T-083`, achado 2,
que recomputou os 12 mutantes que estouram com `div - estouros` sobre o mesmo denominador e
não encontrou nenhum apto. Leitura do parecer, não execução desta tarefa.

**Teto declarado: 64 iterações por par.** A escolha é minha e a justificativa é esta: o laço
original termina em no máximo `ceil(log_p(n)) + 1` iterações, e o passo mais lento ao alcance
da gramática divide por 2. Um mutante cujo passo não reduz `x` e `y` entra em laço
**genuinamente infinito**, não lento. Logo 64 separa "termina" de "não termina" sem truncar
computação válida.

**Conferido por duas vias, no output:**

1. `[4]` mede as iterações que o laço original gasta, máximo observado por primo:
   `p=2:11, p=3:7, p=5:5, p=7:4, p=11:4`. O teto está **6 vezes** acima do pior caso
   terminante;
2. `[2]` reproduz **exatos** os números das sondas da montagem, que usaram teto **200**. Se
   64 truncasse alguma computação que 200 deixava terminar, os inteiros divergiriam. Não
   divergiram em nenhum dos 49 mutantes.

**12 dos 66 mutantes estouram o teto** em ao menos um par:

| mutante | onde |
|---|---|
| `val = rx + ry + carry + p` (V11) | **todo** o domínio, nos cinco primos |
| `else: carry = 1` (C7) | **todo** o domínio, nos cinco primos |
| `else: carry = val` (C8) | **todo** o domínio, nos cinco primos |
| `carry = val` (C5), `carry = p` (C6), `val = rx + ry + carry * p` (E5) | parte do domínio, nos cinco primos (1.829.986 / 1.771.578 / 1.671.525 / 1.571.119 / 1.556.832) |
| `val = rx + ry + carry + 1` (V7) | só `p = 2`, todos os 1.982.700 pares |
| `carry = val // p + 1` (C4), `val = rx + ry + 2*carry` (E6), `carry = val // (p-1)` (E10) | só `p = 2`, 1.829.986 pares |
| `x //= p - 1` (S5), `y //= p - 1` (E17) | só `p = 2`, 1.980.900 pares |

A causa é a mesma em todos: `carry` deixa de ser limitado a `{0,1}` (ou o passo deixa de
reduzir, em `p = 2`, onde `p - 1 = 1`), e a condição `carry > 0` do `while` nunca fecha.

## 9. Custo real medido — `[6]` e modo `--custo`

**Critério de aceitação 7.** Método: `time.perf_counter()` em volta da passada principal
inteira; tempo de parede, máquina única, sem concorrência declarada, Python 3.14.7,
interpretador único, sem threads.

| trecho | medido |
|---|--:|
| programa inteiro, início ao fim | **1.404,8 s** (23,4 min) |
| passada principal (66 mutantes + lado A, 9.913.500 comparações) | **1.379,5 s** |
| etapas [1] a [3] (âncoras, aferição cruzada, auditoria de estados) | 25,3 s |

**Contra a estimativa da montagem.** Ela estimou 381 s para 49 mutantes mais o lado (A)
(41,9 + 339). Escalada por mutante para 66: `41,9 + 339 x 66/49 = 498,5 s`. Medido: 1.379,5 s.
**Razão 2,77.**

**A causa, medida e não suposta** (`python outbox/enumeracao-mutantes.py --custo`, amostra de
18 linhas `n = 250, 350, ..., 1950`, todos os `k`, cinco primos):

| o que | µs por par | projeção na faixa inteira |
|---|--:|--:|
| os 66 mutantes | 612,4 | 1.214,2 s |
| só os 54 que **terminam** | 261,4 | 518,2 s |
| lado (A) sozinho | 25,3 | 50,1 s |

- **os 12 mutantes que estouram o teto respondem por 695,9 s de 1.214,2 s — 57% do lado (B),
  sendo 18% dos mutantes.** Cada um custa 29,250 µs por par contra 4,840 µs de um mutante que
  termina: razão **6,0**, contra o `CAP/iterações_do_original = 64/7 = 9,1` que seria o teto
  dessa razão;
- **o modelo da montagem usou o laço ORIGINAL como substituto de todo mutante.** `custo.py`
  chama `val_p` — o laço correto — 49 vezes por par. O original nunca estoura o teto, e custa
  3,489 µs por par nos cinco primos, contra 4,840 µs medidos aqui para um mutante que termina.
  Os dois fatores compõem: 1,39 do mutante médio ser mais caro que o original, e o resto de
  57% do trabalho ser feito por mutantes que rodam 64 iterações;
- projeção total do modelo corrigido: `50,1 + 1.214,2 = 1.264,3 s`, contra 1.379,5 s medidos —
  **8% abaixo**, que é a folga esperada de uma extrapolação por amostragem de 18 linhas.

**A decisão de desenho da montagem continua certa mesmo com o custo maior:** não usei funil.
`math.comb(n,k)` é calculado **uma vez por par** e compartilhado pelos cinco primos, e o lado
(A) inteiro custa 50,1 s dos 1.379,5 s — 3,6% do total. Um funil que rodasse a sonda barata
contra o laço original e só promovesse sobreviventes seria mais rápido e **mais fraco**,
porque a pergunta é a taxa contra `v_p`, não contra o laço.

## 10. Portão de precedência — o que a montagem já varreu, e o que eu não varri

A varredura de precedência foi feita **pela montagem** e está em `bundle/instrucoes.md`
item (5); não a refiz, e não tenho autoridade nem bundle para refazê-la. O que ela registra:
zero ocorrências das 16 grafias buscadas em `RETRACTIONS.md`; em `REGISTRY.md`, `kummer`
devolve 5 linhas (fronteira `F-08`, auditoria `P-012`, claim `C-093`) e
`mutant|controle positivo|mutation` devolve **zero**.

**Esta tarefa não afirma novidade matemática.** Ela mede uma propriedade metodológica — o
poder de detecção de um comparador — sobre código que já é conferência interna. **Nada aqui
promove nem rebaixa `C-093` ou `F-08`.**

Limites daquela varredura, declarados por ela e repetidos aqui porque continuam valendo: ela
mede **símbolo**, não **forma** (`OP-247`); Kummer (1852) e Legendre são referências externas
sem cópia congelada e sem hash (`OP-265`); e a literatura de *mutation testing*
(Lipton/DeMillo/Sayward, 1978, e o conceito de **equivalent mutant**) **não** foi varrida
(`OP-266`). O conceito de mutante equivalente que este documento usa foi **medido aqui**, não
importado — mas ele tem nome na literatura, e quem for promover qualquer coisa desta linha
precisa saber disso.

## 11. Critérios de aceitação — conferência item a item

| # | critério | onde | estado |
|---|---|---|---|
| 1 | pares comparados por primo, recomputável da faixa, no output do programa | seção 0, `[4]` | **OK** — 1.982.700 por primo, 9.913.500 total, conferido pelo programa contra a fórmula |
| 2 | veredito entre os quatro, com o rigor alcançado | seção 0 | **OK** — `falhou`, R3 |
| 3 | âncoras no output, ≥1 na faixa e nos primos 7 e 11, mais a âncora de `carry = 1` | seção 4, seção 3, `[1]` `[4]` | **OK** — 14 âncoras, 12 na faixa, primos 7 e 11 cobertos, `carry = 1` com 0 divergências |
| 4 | tabela com uma linha por mutante: locus, edição, cinco taxas, cinco absolutos, saídas distintas, estouros; contendo os 49 | seções 5 e 5.1 | **OK** — 66 mutantes, os 49 da montagem entre eles (aferidos em `[2]`) |
| 5 | definição de "apto" declarada, `0 < taxa < 1%` ou mais rigorosa | seção 2 | **OK** — `0 < taxa < 0,01` nos cinco, com as duas leituras lado a lado |
| 6 | o piso reportado, com o mutante e a métrica de ordenação declarada | seção 6 | **OK** — `if val == p`, máxima 0,696592, métrica = máxima sobre os cinco primos |
| 7 | custo real medido, com o método, contra as estimativas | seção 9 | **OK** — 1.379,5 s, razão 2,77 contra a estimativa, causa atribuída por medição |
| 8 | mutantes que não terminam identificados, teto declarado, estouros contados | seção 8.2, tabela 5.1 | **OK** — teto 64 justificado e conferido por duas vias, 12 mutantes, contagem por primo |
| 9 | todo número nomeia o script que o gerou | cabeçalho e seção 9 | **OK** — `outbox/enumeracao-mutantes.py`, modo normal e modo `--custo` |
| 10 | o que a enumeração não cobre; gramática de operadores declarada | seção 8.1 | **OK** — gramática em tabela, e a lista do que fica fora |

## 12. Fora de escopo — não feito, deliberadamente

- **não promovi claim nenhum**, e não escrevi em `legacy/` (nem no antigo `obsidian/`, que o
  commit `425706c` renomeou — `OP-233`);
- **não julguei o próprio mérito.** A tarefa vai para `resultado_entregue`;
- **não medi os outros arquivos do laço.** `13`, `14`, `15` e `16` carregam o mesmo laço sob
  outros nomes, e o briefing diz que o que eu medir vale para as quatro cópias. **Não conferi
  isso** — seria uma afirmação sobre arquivos que não mutei;
- **não estendi a faixa nem os primos.** A pergunta é sobre a faixa de `T-064`;
- **não investiguei a causa de 7.2** (por que `p = 11` prende em `if val == p`) além da
  leitura declarada como leitura;
- **não varri a literatura de mutation testing** — sem cópia no repositório, e sem autoridade
  de rede (`OP-266`).

## 13. Propostas — `outbox/propostas.md`

Escritas no canal do papel (§9.5). **Eu não as confirmo**: quem cria é o revisor.

1. **oportunidade / defeito / `divergencia-nao-comparada`, alvo `montador-contexto`** —
   `custo.py` da montagem usa o laço **original** como substituto de todo mutante e por isso
   subestima o custo em 2,77 vezes. Medição na seção 9;
2. **oportunidade / defeito / `passivo-cientifico`, alvo `planejador`** — equivalência
   **dependente do primo** (`val = rx*rx + ry + carry`, taxa 0 só em `p = 2`): o vínculo "nos
   cinco primos" tem duas formas opostas de falhar, e `OP-282` e `OP-292` só nomearam a do
   teto. Medição na seção 7.4;
3. **tarefa** — usar `carry = val // (p - 1)` como controle positivo de **taxa baixa** em
   `p = 7` e `p = 11` dentro do comparador de `verificacao-kummer-estendida.py`, com critério
   de morte. É a consequência direta da seção 6.1: o poder contra erro raro **é** demonstrável
   nesses dois primos, e hoje não está demonstrado em lugar nenhum.

Ambas as oportunidades declaram `classe` no bloco, porque `oportunidades.js` recusa
`--tipo defeito` sem `--classe` e `propostas.md` não tem esse campo no molde (`OP-291`) — sem
isso, a classe acabaria escolhida por quem admite, e não por quem mediu.

## 14. Conserto formal aplicado — antes/depois

Rodada de conserto de 2026-08-25, `agente-2`, sob o reescopo de `tarefa.md` e o evento
`000010`. **Nenhuma medição nova, nenhuma reexecução, nenhum programa desta tarefa foi
rodado.** O veredito `falhou`, o piso `0,696592` e os 9.913.500 pares não foram tocados. As
cinco edições são de texto, e as duas asserções de reconferência que elas introduzem (seções
5.1 e 8.2) são declaradas como **leitura de `RC-T-083`**, não como execução desta tarefa.

O alvo foi conferido antes de editar: `sha256sum outbox/resultado.md` devolveu
`fd72ee4b259d565ed402de7d25c4beaa1a9b2fdf5d4c7d7ecd8a85ed6b2acba6`, igual ao digest que
`bundle/instrucoes.md` registrou na montagem.

| # | edição | antes | depois |
|---|---|---|---|
| 1 | seção 6.1, primeira troca da palavra | linha 355 | linha 360 |
| 2 | seção 6.1, segunda troca da palavra | linha 380 | linha 389 |
| 3 | seção 6.1, ressalva sobre qual programa rodou | ausente | linhas 365-367 |
| 4 | seção 7.3, a fração, nas duas grafias | linhas 447 e 449 | linhas 456 e 458 |
| 5 | composição da taxa publicada | ausente | seção 8.2 (540-545) e seção 5.1 (226-229) |

A edição 4 é recomputação da aritmética que o próprio documento já traz, e não medição nova:
`node -e "console.log((1-Math.pow(1-0.125,11)).toFixed(16))"` devolve `0.7698088708566502`,
que arredonda a `0,7698`. É a mesma conta de `RC-T-083`, achado 3.

**Comandos textuais de verificação, rodados neste diretório depois das edições.** Todos
recortam o corpo do documento — `sed -n '1,687p'`, isto é, tudo até antes desta seção 14 —
porque esta seção cita as próprias palavras procuradas, e um `grep` sobre o arquivo inteiro
casaria com o registro em vez de com o texto registrado. O recorte começa na linha 1, logo os
números que o `grep -n` imprime são os números de linha do arquivo.

- `sed -n '1,687p' outbox/resultado.md | grep -n "demonstrado"` — `exit=0`, três linhas: 366
  (a ressalva nova, onde `demonstrado` é o termo correto, porque o que está demonstrado é a
  **existência do alvo**), 376 (dentro do bloco citado verbatim da declaração que o critério
  de morte pede, que o reescopo não autoriza alterar) e 683 (seção 13, que já dizia o certo
  antes desta rodada). As duas passagens que o evento `000010` nomeia — 355 e 380 na
  numeração anterior — não aparecem mais;
- `sed -n '1,687p' outbox/resultado.md | grep -n "demonstrável"` — `exit=0`, seis linhas: 64,
  338, 360, 371, 389 e 682. As duas consertadas são 360 e 389; as outras quatro já existiam;
- `sed -n '1,687p' outbox/resultado.md | grep -n "0,7688"` — nenhuma linha, `exit=1`;
- `sed -n '1,687p' outbox/resultado.md | grep -n "0,7698"` — `exit=0`, linhas 456 e 458.

**O que a contradição era, e por que ela deixa de existir:** a seção 6.1 afirmava que o poder
do comparador estava demonstrado, e a seção 13 afirmava que ele não estava demonstrado em
lugar nenhum. Ambas falavam do mesmo objeto. Com a palavra corrigida na 6.1 e a ressalva
nomeando qual programa foi de fato executado, as duas passam a dizer a mesma coisa: existe um
alvo de taxa rara medido em `p = 7` e `p = 11`, e o poder do instrumento contra ele é o que
`T-086` mede.
