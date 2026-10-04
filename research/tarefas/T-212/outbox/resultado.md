---
id: T-212-resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-212
papel: agente-cientifico
ator: agente-4
estado_execucao: falhou
rigor_alcancado: R2
criado_em: 2026-10-04
atualizado_em: 2026-10-04
---

# T-212 — resultado

> **Leitura do cabecalho.** `estado_execucao` e `rigor_alcancado` nascem `inconclusivo` e `R0`
> e sao preenchidos ao fim. As secoes 0 e 1 foram escritas **antes** de existir qualquer
> codigo; a secao 2 (pre-registro da grade) foi escrita depois do programa que calcula `E` e
> `V` e **antes** de existir o programa de contagem; as secoes 3 em diante, depois da contagem.
> Toda a autoria intelectual e de Guilherme Farias Lima; este documento registra o teste
> computacional de uma heuristica de `RES-T-082` secao 2.3.

## 0. Aceite e hipotese — escritos antes de qualquer codigo

**Aceite** (papel secao 1). As 48 fontes de `bundle/arquivos/` conferem com a coluna `sha256`
de `manifesto-montagem.md` (`sha256sum -c` sobre as 48 linhas da tabela `## Arquivos`, 0
falhas) e `bundle/tarefa.md` confere com `tarefa_sha256: 617a342c...` do mesmo manifesto
(`sha256sum bundle/tarefa.md`). Objetivo unico, criterio de morte presente, outbox declarada,
nenhum conflito bloqueante aberto nas instrucoes. Transicao `reivindicada -> executando` por
`tarefas.js transition ... --ator agente-4`.

**Objeto** (das instrucoes congeladas). Para `(n, m = 1, k)`, `N = nk`, `M = k`, `R = (n-1)k`,
os primos `p <= sqrt(N)` (`p*p <= N`, em inteiro). Por ponto:

- `obs` = numero desses primos que dividem `C(N, M)` (condicao (K) de `RES-T-082` 2.1, por
  Legendre em inteiro exato, conferida contra Kummer digito a digito);
- `E = soma P(p)`, com `P(p) = 1 - 2^{-(J-1)} (1 - f(k/p^J))`, `J = J(p)` o maior inteiro com
  `p^J <= N` (comparacao inteira), `f(t) = floor(nt) - floor(mt) - floor(rt)` avaliada em
  inteiro exato como `floor(N/p^J) - floor(M/p^J) - floor(R/p^J)`;
- `V = soma P(p)(1 - P(p))` (Poisson-binomial: Bernoulli independentes de parametro `P(p)`,
  que e a hipotese do proprio modelo — aceito a leitura das instrucoes, sem alteracao);
- `z = (obs - E)/sqrt(V)`. **Convencao de sinal: `obs - modelo`** (o bloco D5 de `T-082`
  publica `modelo - obs`; `z < 0` aqui corresponde a D5 positivo).

**Hipotese** (de `RES-T-082` 7.2, origem da tarefa): se `n` cresce com `m = 1`, entao o desvio
padronizado `z` de `obs` em relacao ao modelo `P` cresce em modulo, com sinal consistente,
porque a premissa da secao 2.3 — `k/p^j` atravessa muitos periodos de `f` entre primos
vizinhos nas posicoes `j < J` — enfraquece quando `k/p^2` perto de `sqrt(N)` vale `~1/n`.

**Predicao.** Na grade da secao 2, `|z|` maior em `n` grande do que em `n` pequeno, em pelo
menos dois dos tres `k`, com o mesmo sinal do ponto de `T-082` (`obs < E`, `z < 0`), e algum
ponto com `|z| >= 2`.

**Criterio de sucesso.** Hipotese apoiada (na grade, nao provada) se **nenhum** dos dois ramos
do criterio de morte disparar sob a leitura fixada na secao 1.

**Criterio de morte (verbatim do cabecalho de `tarefa.md`):** "falha (o ponto de T-082 era
flutuacao) se o desvio padronizado ficar abaixo de 2 em modulo em todos os pontos medidos, ou
se nao houver tendencia monotona com n em pelo menos dois dos tres valores de k".

**Rigor pretendido:** R2 (medicao exata numa grade finita, com nulo simulado do proprio modelo;
nao e prova).

## 1. Leitura do criterio — fixada antes de contar

Dois ramos, cada um testado sobre os 12 pontos da grade pre-registrada (secao 2):

- **Ramo A (modulo).** Dispara se `max |z| < 2` sobre **todos** os pontos da grade. Sem
  ambiguidade de texto. **Ressalva declarada antes:** a grade inclui o ponto `n = 50, k = 10^6`
  (exigido pelas instrucoes), que e o proprio ponto que motivou a tarefa; ele sozinho pode
  impedir o ramo A de disparar. Por isso publico tambem, como leitura auxiliar (nao substitui a
  fixada), o ramo A **sem** esse ponto.
- **Ramo B (tendencia).** Dispara se o numero de valores de `k` com tendencia monotona em `n`
  for **menor que 2**.

**Leitura FIXADA (primaria):** (a) a grandeza e `z` **com sinal**; (b) "monotona" e
**estritamente monotona, em qualquer das duas direcoes, sobre os quatro `n` da grade** daquele
`k` (`z(n1) < z(n2) < z(n3) < z(n4)` ou `>` em toda a cadeia). Razao, escrita antes de ver
numero: um desvio sistematico do modelo, que e o que o ramo pretende separar de flutuacao, tem
direcao; `z` com sinal e a grandeza que o objetivo mede ("desvio padronizado"), e a monotonia
estrita sobre a grade inteira e a leitura mais literal de "tendencia monotona com n".

**Leitura ALTERNATIVA (publicada ao fim, sem trocar):** (a) `|z|`; (b) **nao-decrescente**
em `n` (`|z(n1)| <= |z(n2)| <= |z(n3)| <= |z(n4)|`), que e a leitura mais literal de "o desvio
cresce com n". Ao fim publico tambem as outras duas combinacoes (`z` nao-estrito e `|z|`
estrito) numa tabela, como informacao; o veredito oficial e o da leitura fixada.

Com `obs` inteiro e `E`, `V` reais, empate exato entre `z` de pontos distintos so ocorre com
probabilidade desprezivel; a diferenca estrito × nao-estrito e, na pratica, nula, e a diferenca
real entre as leituras e `z` × `|z|`.

**Discriminacao esperada sob o nulo, declarada antes (o numero oficial e o do ato 5):** com `z`
de quatro pontos independentes e de mesma lei continua, a chance de monotonia estrita em
alguma direcao e `2/4! = 1/12` por `k`; ramo B sobrevive ao nulo com chance da ordem de
`3(1/12)^2 ~ 0,02`. Ramo A: com 12 pontos e `P(|z|<2) ~ 0,954` cada, o nulo sozinho evita o
ramo A com chance da ordem de `1 - 0,954^12 ~ 0,43`. Isto e conta de bolso para saber o que o
criterio discrimina; a simulacao do ato 5 e quem mede.

## 2. Pre-registro da grade — escrito antes de existir o programa de contagem

Grade: `m = 1`, `n in {10, 50, 200, 1000}`, `k in {10^5, 10^6, 10^7}` — 12 pontos, quatro `n`
por `k`, `n = 50` nos tres `k` (em `k = 10^6` e o ponto de `T-082`), `n` acima de 100 em dois
valores (`200`, `1000`). Espacamento geometrico (`x5`, `x4`, `x5`) para que uma deriva com `n`
tenha espaco de aparecer contra o ruido. O maior `N` e `10^10 < 2^53`: tudo em `Number`
inteiro, com aborto se sair da faixa (`modelo.js`, `conferirFaixa`).

Programa: `codigo/grade.js`, que usa `codigo/modelo.js` e **nao conta divisor nenhum**. Comando,
de dentro de `outbox/`:

    node codigo/grade.js --saida tabelas/grade_pre_registrada.json

Saida (unica linha):

    sha256_LF(tabelas/grade_pre_registrada.json) = e02b97084f767f88fb88153e5047e58db8cf4cef2fad9814ad20f079d0c6ef2f

**`sha256` (convencao LF) do pre-registro: `e02b97084f767f88fb88153e5047e58db8cf4cef2fad9814ad20f079d0c6ef2f`.**
Ate este ponto nao existe `obs` em ponto nenhum da grade, nem programa que o calcule. O
programa de contagem recebera o caminho do arquivo, imprimira este digest na primeira linha e
abortara se `E`, `V` ou `pi(sqrt N)` recalculados divergirem do arquivo.

`E`, `sqrt(V)` e `pi(sqrt N)` gravados (lidos do JSON, arredondados aqui so para leitura):

| k | n | N | pi(sqrt N) | E | sqrt(V) |
|---|---|---|---|---|---|
| 10^5 | 10 | 10^6 | 168 | 122,039 | 4,864 |
| 10^5 | 50 | 5·10^6 | 331 | 210,121 | 7,868 |
| 10^5 | 200 | 2·10^7 | 607 | 345,381 | 11,566 |
| 10^5 | 1000 | 10^8 | 1229 | 656,026 | 17,066 |
| 10^6 | 10 | 10^7 | 446 | 316,648 | 8,130 |
| 10^6 | 50 | 5·10^7 | 908 | 560,948 | 13,296 |
| 10^6 | 200 | 2·10^8 | 1663 | 934,808 | 19,222 |
| 10^6 | 1000 | 10^9 | 3401 | 1808,669 | 28,378 |
| 10^7 | 10 | 10^8 | 1229 | 875,543 | 13,393 |
| 10^7 | 50 | 5·10^8 | 2502 | 1528,271 | 22,201 |
| 10^7 | 200 | 2·10^9 | 4648 | 2614,046 | 32,051 |
| 10^7 | 1000 | 10^10 | 9592 | 5099,604 | 47,584 |

[relato: colunas `pi_raiz_N`, `E`, `sqrtV` de `tabelas/grade_pre_registrada.json`, gerado pelo
comando acima]

**Tolerancias declaradas antes da contagem** (ground truth do ato 4):

- `pi(10^6) = 78498`, `pi(10^7) = 664579`, `pi(10^8) = 5761455`: igualdade exata. O maior
  `sqrt(N)` da grade e `10^5`; confiro tambem `pi(10^4) = 1229` e `pi(10^5) = 9592`, igualdade
  exata;
- `omega_p<=raiz obs` dos oito pontos dos dois blocos de diagnostico (i) de `RES-T-082` 7.2:
  igualdade exata;
- D5, colunas `pi(sqrt N)` (igualdade exata) e `pequeno: modelo_com_pi_exato-obs` (dez pontos):
  reproduzida pelo `eprev.omegaPrevisto` congelado com o meu `pi` exato, tolerancia `0,05` [juizo] (a
  coluna publicada tem uma casa decimal);
- a minha soma direta `E - obs` contra a mesma coluna de D5: tolerancia `|diferenca| <= 2`
  (fronteiras em ponto flutuante nos extremos de faixa de `eprev.js`, e o primo `2`, que a
  faixa `(2, x]` do `eprev.js` nao conta quando `x_lo = 2` — leitura de `omegaPrevisto`,
  `F(xhi) - F(xlo)` com `xlo = max(2, ...)`); publico a diferenca maxima;
- BigInt: `p | C(N,M)` por divisao do inteiro exato contra Legendre, para todo `p <= sqrt(N)`,
  igualdade exata em todos.

## 3. Execucao — comando e primeiras linhas

Programa: `codigo/contagem.js` (usa `codigo/modelo.js`; escrito depois da secao 2). Comando, de
dentro de `outbox/`:

    node codigo/contagem.js --grade tabelas/grade_pre_registrada.json --t082 ../bundle/arquivos/research/tarefas/T-082/outbox --sementes 1000 > tabelas/contagem_saida.txt

Saiu com `rc=0`, em `1.388s` de parede (`time`, sessao unica; numero informativo, nao portao).
**Primeira linha da saida**, igual ao digest registrado na secao 2 antes de existir o programa:

    sha256_LF(tabelas/grade_pre_registrada.json) = e02b97084f767f88fb88153e5047e58db8cf4cef2fad9814ad20f079d0c6ef2f

Linhas seguintes: `sha256_LF(codigo/modelo.js) = 6f609cb8...`, `sha256_LF(codigo/contagem.js) =
5c2f1d28...`, `node v26.7.0`, e o digest do `eprev.js` congelado de `T-082`
(`960e6355...`, igual ao que `RES-T-082` secao 4 imprime). Todos os numeros das secoes 4 a 7
saem de `tabelas/contagem_saida.txt`; o bloco de onde cada um sai esta nomeado ao lado.

## 4. Ground truth — na saida, antes de qualquer ponto da grade

- **GT1** (`pi` tabelado; o crivo vai ate `10^8` e o maior `sqrt(N)` da grade e `100000`):
  `pi(10000)=1229`, `pi(100000)=9592`, `pi(1000000)=78498`, `pi(10000000)=664579`,
  `pi(100000000)=5761455`, todos `OK` [relato: bloco `GT1`].
- **GT2** (`omega_p<=raiz obs` de `RES-T-082` 7.2, lido pelo programa do `contagem_saida.txt`
  congelado, nao digitado): os oito pontos da secao 7.2 e os dois extras do mesmo arquivo — 10
  pontos, `pi(sqrt N)` e `obs` iguais em todos [relato: bloco `GT2`, `pontos conferidos: 10`].
- **GT3** (D5): `pi(sqrt N)` igual nos 10 pontos; a coluna `pequeno: modelo_com_pi_exato-obs`
  reproduzida pelo `eprev.omegaPrevisto` congelado com o meu `pi` exato dentro de `0.05` nos 10
  (o ponto `50 1 1000000`: publicado `26.9`, obtido `26.948`) [relato: bloco `GT3`].
  **A forma direta `E = soma P(p)` e o `eprev` diferem em `1.0000` nos 10 pontos**
  (`max |E_direta - pequeno_eprev(piExato)| = 1.0000`). Leitura: e o primo `2`, que a faixa
  `(2, x]` do `eprev.js` exclui quando `x_lo = 2`; nesses 10 pontos `P(2)` vale entre
  `0.9999990463256836` e `1` [relato: `node -e` com `modelo.Pmodelo(N, M, R, 2)`, nesta
  sessao]. Consequencia, declarada: o D5 de `T-082` registra o desvio `modelo - obs` com o primo
  `2` fora do modelo e dentro de `obs`; pela forma direta, o ponto `n = 50` vale `27.948`, nao
  `26.948`. Fica dentro da tolerancia `2` declarada antes.
- **GT4** (mecanismo independente): `C(N,M)` montado em `BigInt` e `p | C` testado por divisao,
  contra Legendre, em 30 casos `(n,m,k)` com `N` ate `4000` — 202 pares (caso, primo), zero
  divergencias; em toda contagem do programa, Legendre e Kummer sao comparados primo a primo e
  o programa aborta em divergencia (nao abortou) [relato: bloco `GT4`].
- Reconferencia: `E`, `V`, `pi(sqrt N)` recalculados = grade nos 12 pontos (tolerancia
  relativa `1e-9`) [relato: bloco `Reconferencia`].

`GROUND TRUTH: TODAS AS CONFERENCIAS OK`. O ancoramento exercita `obs` (GT2, GT4) e a soma do
modelo (GT3) — as duas grandezas de que `z` depende; `V` e funcao dos mesmos `P(p)` que GT3
confere.

## 5. Nulo — o proprio modelo simulado, 1000 sementes

Para cada semente `s = 1..1000` (`mulberry32(s)`) e cada ponto, `obs*` = soma de Bernoulli
independentes de parametro `P(p)` nos mesmos primos; `z* = (obs* - E)/sqrt(V)`; os dois ramos
aplicados a cada realizacao. Por ponto, `<z*>` fica entre `-0.035` e `0.066` e `sigma(z*)`
entre `0.966` e `1.038` (todas as sementes); nas sementes `1..20`, `<z*>` entre `-0.339` e
`0.431` [relato: bloco `NULO`, 12 linhas; min e max por ponto estao la].

**Com que frequencia o nulo sozinho atravessa cada ramo** [relato: bloco `NULO`, linhas
`frequencia ...`]:

| ramo | 1000 sementes | sementes 1..20 |
|---|---|---|
| A (`max abs(z*) < 2` nos 12) | 556/1000 | 10/20 |
| A auxiliar, sem `n=50,k=10^6` | 590/1000 | 12/20 |
| B, leitura fixada (`z`, estrita) | 985/1000 | 20/20 |
| B, leitura alternativa (`abs(z)`, nao-decrescente) | 994/1000 | 18/20 |
| morte (A ou B), leitura fixada | 995/1000 | 20/20 |
| morte (A ou B), leitura alternativa | 998/1000 | 19/20 |

**Leitura do nulo.** O criterio, como escrito, **dispara quase sempre quando o modelo e
verdadeiro**: so 5 em 1000 realizacoes do nulo escapariam da morte sob a leitura fixada
(`1-995/1000 = 0.005`, `node -e` nesta sessao). Logo disparar e o esperado sob a hipotese nula
("o ponto de T-082 era flutuacao"), e **nao** disparar e que seria evidencia forte contra o
nulo. O ramo B e quem decide; o ramo A sozinho discrimina pouco (o nulo o atravessa em
556/1000). Com 1000 sementes o percentil extremo resolvivel e `1 - 1/1000`.

## 6. Contagem e decisao (convencao `z = (obs - E)/sqrt(V)`, `obs - modelo`)

| n | k | N | pi(sqrt N) | obs | E | obs - E | sqrt(V) | z |
|---|---|---|---|---|---|---|---|---|
| 10 | 100000 | 1000000 | 168 | 126 | 122.039 | 3.961 | 4.864 | 0.814 |
| 50 | 100000 | 5000000 | 331 | 205 | 210.121 | -5.121 | 7.868 | -0.651 |
| 200 | 100000 | 20000000 | 607 | 367 | 345.381 | 21.619 | 11.566 | 1.869 |
| 1000 | 100000 | 100000000 | 1229 | 622 | 656.026 | -34.026 | 17.066 | -1.994 |
| 10 | 1000000 | 10000000 | 446 | 312 | 316.648 | -4.648 | 8.130 | -0.572 |
| 50 | 1000000 | 50000000 | 908 | 533 | 560.948 | -27.948 | 13.296 | -2.102 |
| 200 | 1000000 | 200000000 | 1663 | 936 | 934.808 | 1.192 | 19.222 | 0.062 |
| 1000 | 1000000 | 1000000000 | 3401 | 1808 | 1808.669 | -0.669 | 28.378 | -0.024 |
| 10 | 10000000 | 100000000 | 1229 | 876 | 875.543 | 0.457 | 13.393 | 0.034 |
| 50 | 10000000 | 500000000 | 2502 | 1514 | 1528.271 | -14.271 | 22.201 | -0.643 |
| 200 | 10000000 | 2000000000 | 4648 | 2645 | 2614.046 | 30.954 | 32.051 | 0.966 |
| 1000 | 10000000 | 10000000000 | 9592 | 5086 | 5099.604 | -13.604 | 47.584 | -0.286 |

[relato: bloco `CONTAGEM` de `tabelas/contagem_saida.txt`]

**Ramo A** — `max abs(z) = 2.102` (no ponto `n = 50, k = 10^6`, o de `T-082`): **nao dispara**.
Sem esse ponto, `max abs(z) = 1.994` e o ramo **dispararia** (leitura auxiliar declarada na
secao 1). O unico ponto da grade com `abs(z) >= 2` e o que motivou a tarefa.

**Ramo B** — `z` por `k`, em `n = 10, 50, 200, 1000`:

- `k = 100000`: `0.814 , -0.651 , 1.869 , -1.994` — nao monotona;
- `k = 1000000`: `-0.572 , -2.102 , 0.062 , -0.024` — nao monotona;
- `k = 10000000`: `0.034 , -0.643 , 0.966 , -0.286` — nao monotona.

`k` com tendencia = **0 de 3** sob as quatro leituras (`z` estrita, `z` nao-estrita, `abs(z)`
nao-decrescente, `abs(z)` estritamente crescente) [relato: linhas `RAMO B [...]`]. O sinal de
`z` alterna em `n` nos tres `k`.

**Veredito do criterio de morte:**

- **leitura fixada** (`z` com sinal, estritamente monotona em qualquer direcao): ramo A nao
  dispara, **ramo B dispara** (0 de 3 `k`; o minimo para nao disparar e 2) → **o criterio de
  morte DISPARA**;
- **leitura alternativa** (`abs(z)` nao-decrescente): ramo A nao dispara, **ramo B dispara** (0
  de 3) → **o criterio de morte DISPARA**;
- as duas combinacoes informativas dao o mesmo (0 de 3).

*(Paragrafo original da entrega, preservado como registro; a leitura dele esta corrigida pela
errata logo abaixo.)* O veredito nao depende da leitura. Pelo texto do criterio: **"o ponto de T-082 era
flutuacao"** — o teste computacional nao sustenta a hipotese de que o desvio do modelo de
`p <= sqrt(nk)` cresca com `n` nesta grade. O resultado contraria a hipotese, e isso e o
resultado.

> **Errata de 2026-10-04 (reentrega apos devolucao formal, evento `000010`; parecer `RC-T-212`
> achado 1).** O paragrafo acima excede a evidencia. O que se sustenta:
>
> - **o criterio de morte disparou**, como escrito (ramo B, 0 de 3 `k`), e o desfecho
>   `falhou` por criterio de morte nao muda. "O ponto de T-082 era flutuacao" e o **rotulo**
>   que o criterio pre-registrado da a esse desfecho, nao uma conclusao que o disparo prove;
> - **o disparo quase nao discrimina.** Sob o nulo e sob deriva real da media de `z`, o
>   criterio dispara quase sempre: com `z_{i,k} ~ N(-delta*i, 1)` independentes, 3 `k` x 4 `n`,
>   20000 realizacoes, a morte pela leitura fixada ocorre com `0.9913` em `delta = 0`,
>   `0.9321` em `delta = 0.5` e `0.6929` em `delta = 1` sigma por passo de `n` [comando:
>   `node codigo/errata_poder.js tabelas/contagem_saida.txt`, bloco (2), saida em
>   `tabelas/errata_poder_saida.txt`; o parecer mediu `0.9919`, `0.9313`, `0.6924` com outra
>   ordem de sorteio, relato: `RC-T-212`]. O nulo exato da secao 5 da o mesmo quadro
>   (`995/1000`). Logo o disparo, por si, e esperado tanto sem efeito quanto com deriva de ate
>   ~1 sigma por passo, e nao contraria a hipotese;
> - **o que limita a hipotese e outra medicao, fora do criterio:** a inclinacao comum de `z`
>   por passo de `n` (intercepto por `k`, sigma 1) sobre os mesmos 12 pontos vale `-0.0482`
>   com ep `0.2582`, IC95 `[-0.554, 0.458]` [comando: o mesmo, bloco (1)]. Ela e compativel
>   com zero e exclui, nesta grade, deriva da media de `z` maior que ~0,5 sigma por passo [juizo: arredondamento dos extremos do IC95]; **nao
>   tem poder** para deriva menor;
> - **"flutuacao" nao e a unica leitura do ponto de T-082, e a rival mais barata e selecao:**
>   o ponto entrou na tarefa por ser o que destoava entre os dez de D5; com `max |z| = 2.102`
>   nos dez [relato: `RC-T-212`, `rival.js` bloco (1)], `P(max de 10 |z| independentes >=
>   2.102) = 0.3037` [comando: o mesmo, bloco (3)]. Selecao sozinha explica o ponto sem efeito
>   nenhum; a medicao nao separa "flutuacao do modelo" de "ponto escolhido por ser o extremo".

## 7. Tentativas de refutar o proprio veredito (diagnosticos, fora do criterio)

Todos escritos no programa antes da execucao; nenhum muda o criterio.

**(i) Sensibilidade a `k` com `n` fixo** (`n = 50` e `n = 1000`, `k = k0 x {0.8, 0.9, 1, 1.1,
1.25}`) [relato: bloco `DIAG (i)`]. O `z` troca de sinal entre `k` vizinhos em cinco dos seis casos; no sexto (`n = 1000`, `k` de `8000000` a `12500000`) os cinco `z` sao negativos e pequenos: `-0.900, -0.781, -0.286, -0.387, -0.320`.
`n = 50` em `k = 800000, 900000, 1000000, 1100000, 1250000`: `0.337, 0.450, -2.102, -0.290,
1.580`; `n = 1000` em `k = 80000 .. 125000`: `-0.718, -0.406, -1.994, 0.824, -1.494`. O
`-2.102` de `T-082` e propriedade daquele `k`: a 10% de distancia `z` vale `0.450` e `-0.290`.
Ha um ponto fora da grade com `abs(z) >= 2` de sinal oposto (`n = 50, k = 12500000`: `2.023`).

**(i-b) Varredura em `k`** (30 `k` log-espacados em `[3*10^5, 3*10^6]`, por `n`) [relato:
bloco `DIAG (i-b)`]:

| n | <z> | sigma(z) | min | max | #(z<0)/30 | #(abs(z)>=2)/30 |
|---|---|---|---|---|---|---|
| 10 | -0.195 | 0.993 | -2.663 | 1.572 | 18 | 2 |
| 50 | 0.105 | 0.995 | -1.830 | 1.707 | 12 | 0 |
| 200 | 0.066 | 0.777 | -1.312 | 2.184 | 13 | 1 |
| 1000 | 0.033 | 0.772 | -1.803 | 1.453 | 13 | 0 |

Erro padrao de `<z>` (`sigma/sqrt(30)`): `0.181, 0.182, 0.142, 0.141`; `<z>/ep` =
`-1.08, 0.58, 0.47, 0.23` [relato: `node -e` com os valores da tabela, nesta sessao]. Nenhum
`<z>` se afasta de zero, e nao ha deriva com `n`. Ressalva: os 30 `k` nao sao independentes por
construcao (fator `10^(1/29)` entre vizinhos); o erro padrao e indicativo.

**(ii) Onde o desvio vive** [relato: bloco `DIAG (ii)`]: a faixa `J = 2` concentra os primos e
os maiores `abs(obs - E)` (`n = 1000, k = 100000`: `J = 2` com `-37.00`, `z = -2.221`; `J >= 3`
com `2.97`); em `J >= 3` o maior `abs(z)` e `1.753`. Os sinais em `J = 2` tambem alternam com
`n`.

**(iii) A premissa da secao 2.3, medida** [relato: bloco `DIAG (iii)`]. Na faixa `J = 2`:

- periodos de `f` atravessados na posicao 1 entre primos consecutivos (mediana de `dt1 =
  k/p_i - k/p_{i+1}`): de `2.064` a `3.024` em `n = 10`, de `0.03024` a `0.04123` em
  `n = 1000` — **a premissa "muitos periodos entre primos vizinhos" falha de fato em `n`
  grande**, como a origem da tarefa previa. Em celulas da estrutura fina de `f` (`n*dt1`) a
  mediana fica entre `20.64` e `41.23` em todos os pontos;
- mas a **media** que o modelo usa sobrevive: entre os primos com `f_2 = 0`, a fracao com carry
  na posicao 1 fica entre `0.4612` e `0.5632` (modelo: `0.5`), sem deriva com `n` (`n = 1000`:
  `0.4667`, `0.5011`, `0.4988`);
- **o que muda com `n` e a independencia, nao a media**: a fracao de pares de vizinhos com
  `f_2 = 0` e o mesmo `d1` vale de `0.4767` a `0.5142` em `n = 10, 50`, de `0.5220` a `0.5528` em
  `n = 200` e de `0.6073` a `0.6177` em `n = 1000` (independencia: `0.5`).

**Anomalia, reportada antes de interpretada.** Esperado: com correlacao positiva entre
vizinhos, a variancia de `obs` deveria ficar **acima** da Poisson-binomial `V`. Observado: na
varredura (i-b), `sigma(z)` sobre `k` vale `0.777` e `0.772` em `n = 200` e `n = 1000`, **abaixo**
de 1, enquanto em `n = 10, 50` vale `0.993` e `0.995`. Por que e estranho: a premissa medida em
(iii) piora exatamente onde a dispersao encolhe. Teste que separa bug de fenomeno: medir a
variancia empirica de `obs - E` sobre muitos `k` bem separados, por `n`, contra `V` e contra um
nulo que reproduza a correlacao de vizinhos medida — proposto em `propostas.md`. Hipotese (nao
testada): a correlacao curta entre vizinhos vem com anticorrelacao em escala maior (a estrutura
de `f` e periodica), o que reduz a variancia da soma. Nada disso move a media, que e o que o
criterio desta tarefa mede.

## 8. Controles do papel secao 4

- **Dado simulado:** o nulo usa 1000 sementes (piso: 20), com `<z*> +- sigma`, min e max por
  ponto, e o subconjunto `1..20` publicado ao lado (secao 5).
- **Shuffle, jitter, binning:** nao se aplicam — nao ha medida de dependencia entre variaveis
  continuas nem histograma; `obs` e contagem exata e `z` e padronizacao por ponto. A fracao de
  `d1` igual entre vizinhos em (iii) e diagnostico comparado ao valor de independencia `0.5`, e
  nao entra em criterio.
- **Constante numerica:** nao se aplica (nada e casado com constante).

## 9. Estado de execucao e rigor

**Estado de execucao: `falhou`**, no sentido do papel secao 8: a execucao mediu o que
prometia e o **criterio de morte pre-registrado disparou** (ramo B, 0 de 3 `k`, sob a leitura
fixada e sob a alternativa). Nao e `erro`: o ground truth passou inteiro. Pelas instrucoes do
bundle, o executor **nao** leva a tarefa a `falhou`: entrega em `resultado_entregue`, declara
aqui que a medicao disparou, e a transicao terminal com `--por-criterio-de-morte` e do
`revisor-critico`.

**Rigor alcancado: R2** — medicao exata em 12 pontos pre-registrados com digest, nulo de 1000
sementes, 120 pontos de varredura fora da grade (30 `k` x 4 `n`) e 24 pontos de sensibilidade fora da grade
(bloco `DIAG (i)`). Nao e prova de que a heuristica vale para todo `n`; e a ausencia, nesta grade
e nesta varredura, do desvio sistematico que a tarefa procurava. *(Frase original preservada; a
ultima oracao esta corrigida pela errata abaixo.)*

> **Errata de 2026-10-04 (reentrega apos devolucao formal, evento `000010`; parecer `RC-T-212`
> achado 1).** "A ausencia ... do desvio sistematico" excede a evidencia. Leia-se: **nenhuma
> deriva da media de `z` acima de ~0,5 sigma por passo de `n` [juizo: arredondamento dos extremos do IC95], nesta grade, e sem poder para
> deriva menor** — inclinacao comum `-0.048 +- 0.258`, IC95 `[-0.554, 0.458]` [comando: `node
> codigo/errata_poder.js tabelas/contagem_saida.txt`, bloco (1)], com a varredura (i-b) (secao
> 7) tambem sem deriva de `<z>` com `n`. O disparo do criterio nao acrescenta a essa ausencia
> (secao 6, errata). No paragrafo seguinte, "compativel com flutuacao do proprio modelo" vale
> como compatibilidade, nao como explicacao escolhida: a selecao do ponto como o extremo de dez
> (`P = 0.3037`, mesmo comando, bloco (3)) explica-o igualmente.

**O que o resultado diz e o que nao diz.** Diz: o ponto `n = 50, m = 1, k = 10^6` de `T-082` e
compativel com flutuacao do proprio modelo (`z = -2.102`; a 10% em `k`, `z` vale `0.450` e
`-0.290`; o nulo de 12 pontos produz algum `abs(z*) >= 2` em 444/1000 realizacoes, o
complemento de 556/1000). Diz tambem que a premissa literal da secao 2.3 (muitos periodos entre
vizinhos) **falha** em `n` grande, e que isso aparece como correlacao entre vizinhos, nao como
vies da media. **Nao** diz que o modelo de `p <= sqrt(nk)` acerta a variancia, nem nada sobre
`m > 1`. `C-093` segue amarelo; nada e promovido.

## 10. Limitacoes

- grade de 4 `n` x 3 `k` com `m = 1`; `n` ate `1000`, `N` ate `10^10`. Um efeito que so
  apareca em `n >> 1000` ou em `m > 1` nao foi testado;
- o criterio como escrito tem pouco poder contra efeito pequeno: o nulo dispara a morte em
  995/1000 realizacoes (secao 5). O veredito "flutuacao" vem do criterio; a evidencia mais forte
  contra desvio sistematico na media e a varredura (i-b), que e diagnostico e nao criterio;
- `V` e a variancia do modelo de independencia; (iii) mostra que a independencia falha em `n`
  grande, entao `z` em `n = 200, 1000` e padronizado por uma variancia que o proprio dado
  contradiz (anomalia da secao 7). Isso nao muda o sinal nem a media de `obs - E`;
  *errata de 2026-10-04 (`RC-T-212` achado 2):* o vies tem sentido — com `sigma(z)` empirico
  `0.777` e `0.772` em `n = 200` e `1000`, padronizar por `V` **encolhe** `abs(z)` justamente
  onde a hipotese preve crescimento; reescalados, os `z` da grade viram `2.405, 0.080, 1.243`
  (`n = 200`) e `-2.583, -0.031, -0.370` (`n = 1000`) [comando: `node codigo/errata_poder.js
  tabelas/contagem_saida.txt`, bloco (4)]. O ramo B continua 0 de 3; o ramo A auxiliar deixaria
  de disparar. Nao muda o veredito, mas o vies esconde, nao fabrica, crescimento de `abs(z)`;
- o D5 de `T-082` difere da soma direta em `1.0000` (primo `2`, secao 4); nao altera o veredito
  desta tarefa (o ponto `n = 50` tem `abs(z) >= 2` nas duas formas), e o efeito sobre `T-082` nao
  foi medido aqui;
- tempo de parede de uma sessao so, maquina compartilhada; informativo.

## 11. Transferencia — a estrutura abstrata se aplica a outra frente?

**Sim.** Estrutura: um modelo "posicoes de digito equidistribuidas e independentes" para uma
soma de indicadores sobre primos, cuja premissa (muitos periodos entre primos vizinhos) falha
numa faixa; a falha aparece como correlacao serial entre vizinhos, nao como vies da media.
Frentes candidatas: (a) o termo de primos pequenos de previsoes de `omega` de coeficientes
multinomiais (mesma condicao de Kummer com mais parcelas); (b) previsoes por "probabilidade
independente por primo" em contagens de divisores de outras sequencias definidas por
Legendre/Kummer. Custo real: o mesmo programa, trocando `f` — horas, nao dias. Risco de falsa
analogia: em (b) a periodicidade que gera a correlacao pode nao existir; a transferencia gera
hipotese sobre a **variancia**, nao sobre a media, e nao prova nada.

## 12. Regeneracao

De dentro de `outbox/`, com o bundle congelado de `T-212` ao lado:

    node codigo/grade.js --saida tabelas/grade_pre_registrada.json   # recusa se ja existir
    node codigo/contagem.js --grade tabelas/grade_pre_registrada.json --t082 ../bundle/arquivos/research/tarefas/T-082/outbox --sementes 1000 > tabelas/contagem_saida.txt

`contagem.js` imprime o digest da grade na primeira linha e aborta se `E`, `V` ou `pi(sqrt N)`
divergirem do arquivo. A saida e deterministica, exceto as linhas de data/hora e de tempo.
