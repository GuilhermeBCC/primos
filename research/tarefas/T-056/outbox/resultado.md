---
id: T-056/outbox/resultado
tipo_documento: operacao.resultado
estado_documental: final
autoria: Guilherme Farias Lima
tarefa_id: T-056
papel: agente-cientifico
ator: agente-2
criado_em: 2026-08-17
---

# T-056 — resultado

## 0. Saída, em uma linha

**Estado de execução: `passou`. A tarefa MORRE pela primeira cláusula do critério de morte:
os três programas congelados reduzem produtos de dois resíduos `< p` em `__int128`, não em
ponto flutuante de 53 bits.** A segunda cláusula **não** dispara — a faixa `9,49e7 < p <= 1e8`
tem `276 857` primos e é efetivamente somada.

Rigor alcançado: R1 (medição estática de tipo sobre fonte congelada, mais uma contagem de
primos verificada contra tabela conhecida). Nenhum claim é promovido ou retratado. `C-012`
sai desta tarefa exatamente como entrou: **retratado por `R-09`**.

## 1. Hipótese pré-registrada, e o que ela previa

- **Hipótese:** se a implementação de `C-012` reduziu produtos de dois resíduos `< p` em ponto
  flutuante de 53 bits, então para `p > 94 906 265` o produto `p^2` excede `2^53` e a redução
  modular erra silenciosamente, atingindo os primos da última década de `[2, 10^8]`.
- **Predição:** ao ler o tipo da multiplicação modular no código congelado, espera-se
  encontrar `double` (hipótese viva) ou aritmética exata (hipótese morta).
- **Critério de morte** (transcrito da proposta, conferido verbatim contra
  `bundle/arquivos/research/tarefas/T-043/outbox/propostas.md:70-74`): morre se o tipo for
  inteiro de 64 bits, `__int128`, Montgomery ou qualquer aritmética exata, ou se o caminho não
  multiplicar dois resíduos; morre também se a contagem de primos na faixa for zero.
- **Rigor pretendido:** R1.

## 2. Qual programa produziu os números de `C-012` a `10^8`

**`m2_ec_psiE.cpp`. Certeza alta, mas não fechada** — as razões estão abaixo, e a limitação
está declarada em §6.1.

Casamento por evidência congelada:

| o que o documento base declara | onde | o que o programa declara | onde |
|---|---|---|---|
| `5.76M primos até 10⁸ em C++ (176s)` | `resultados_m2_ec_2026-05-16.md:4` | `MAX_P = 100000000LL; // 10⁸ default` | `m2_ec_psiE.cpp:134` |
| `S₁ = Σ a_p` | `…:10` | `double S1 = 0;       // Σ a_p` | `m2_ec_psiE.cpp:152` |
| `ψ_E = Σ a_p·log(p)` | `…:11` | `double psiE = 0;     // Σ a_p·log(p)` | `m2_ec_psiE.cpp:151` |
| `S₃ = Σ a_p/√p` | `…:12` | `double S_sqrt = 0;   // Σ a_p/√p` | `m2_ec_psiE.cpp:153` |
| `m2_ec_psiE (Σa_p·logp, 5.7M)` | `…:48` | as três somas no mesmo laço | `m2_ec_psiE.cpp:177-179`, `204-206` |

Os três nomes de soma da tabela de `C-012` são **exatamente** os três acumuladores declarados
em `m2_ec_psiE.cpp:151-153`, e a escala declarada bate com o `MAX_P` padrão da linha 134. Os
outros dois programas do bundle **não** produzem esse trio:

- `m2_ec_fast.cpp` acumula **uma** soma, `double S2=0; // raw Σ a_p/√p` (`m2_ec_fast.cpp:157`),
  a `const i64 MAX_P=1000000000LL; // 10⁹` (`m2_ec_fast.cpp:131`). É a linha `50.8M` da tabela
  de `resultados_m2_ec_2026-05-16.md:47`, não a linha `5.7M`;
- `m2_generic_run.cpp` acumula três somas (`m2_generic_run.cpp:66`), mas duas delas são outras
  quantidades — o comentário das linhas 63-65 declara `S1 = Σ a_p·log(p)/p`, não `Σ a_p` — e
  roda sobre **outra curva** (`y²=x³+3x+5`, sem CM, linha 1) a `MAX_P=500000`
  (`m2_generic_run.cpp:53`). Não pode ser o produtor do `10^8`.

Confirma-se aqui o contraste que o bundle plantou de propósito: `m2_generic_run.cpp`, o
programa que a evidência registrada de `R-09`/`R-10` cita, roda a `5·10^5` — três ordens de
magnitude abaixo da escala de `C-012`.

## 3. Tabela `programa × tipo × linha` — a medição central

A tabela separa as três coisas que a instrução §5.2 manda não confundir: **(a)** o produto
modular de dois resíduos `< p`; **(b)** o acumulador das somas; **(c)** `double` usado como
chute ou limite e depois verificado por igualdade inteira exata.

| programa | (a) produto modular de dois resíduos `< p` | (b) acumulador das somas | (c) `double` como chute/limite, verificado por inteiro |
|---|---|---|---|
| `m2_ec_psiE.cpp` | **`__int128`** — linha 24 | `double` — linhas 151, 152, 153 | linhas 42, 52, 76, 144 — verificadas em 53, 56, 60, 64, 77, 79 |
| `m2_ec_fast.cpp` | **`__int128`** — linha 12 | `double` — linha 157 | linhas 33, 47, 72, 137 — verificadas em 48, 52, 56, 61, 73, 75 |
| `m2_generic_run.cpp` | **`__int128_t`** (`i128`, linha 12) — linhas 14, 29, 30, 32, 47 | `double` — linha 66 | linha 48 (`hasse`, limite de laço) |

### 3.1 As citações verbatim de (a)

`m2_ec_psiE.cpp:24`:

> `i64 mulmod(i64 a, i64 b, i64 m) { return (__int128)a * b % m; }`

`m2_ec_fast.cpp:12`:

> `i64 mulmod(i64 a,i64 b,i64 m){return(__int128)a*b%m;}`

`m2_generic_run.cpp:12` e `:14`:

> `typedef __int128_t i128;`
>
> `i64 powmod(i64 b,i64 e,i64 m){i64 r=1;b%=m;if(b<0)b+=m;while(e>0){if(e&1)r=(i64)(((i128)r*b)%m);b=(i64)(((i128)b*b)%m);e>>=1;}return r;}`

Em `m2_ec_psiE.cpp` e `m2_ec_fast.cpp`, **toda** multiplicação de dois resíduos passa por
`mulmod` ou por `powmod`, que chama `mulmod`: `powmod` (linha 27 / 13), `modinv` (30 / 14),
`cornacchia` (40 / 27), `padd` (89, 91, 92, 93 / 84, 86, 87, 88), `compute_ap_fast` (109, 117,
118, 121 / 104, 112, 113, 116). Em `m2_generic_run.cpp`, o padrão `(i128)x*y%p` aparece
literalmente em `scale` (29), `mul` (30), `divmod` (32), `crt` (47) e `powmod` (14).

`__int128` é aritmética exata de 128 bits: o produto de dois inteiros `< 10^8` cabe com sobra
de mais de 70 bits. **O teto de `9,49e7` não se aplica a nenhum dos três.**

### 3.2 O produto de dois resíduos fora de `i128` no caminho quente, e por que também é exato

`m2_generic_run.cpp:79`, dentro do ramo `if(p<200)` aberto na linha 76:

> `i64 rhs=((x*x%p*x%p+A*x%p+B)%p+p)%p;`

É produto de resíduos em `i64` puro, sem `i128`. Com `p < 200`, o maior produto intermediário
é `199·199 = 39 601`, exato em 64 bits com margem de mais de 14 ordens de magnitude. Registro
por completude: é o único lugar no caminho quente de cálculo de `a_p` onde dois resíduos se
multiplicam fora de `i128`, e ele é exato.

Fora desse caminho quente, `m2_generic_run.cpp` contém três sítios de coeficientes da curva
em `i64` puro: `buildDivPolys` na linha 39 (`a²`, `b²`, `a³` e produtos mistos), o
discriminante de `schoof` na linha 48 e o discriminante do laço principal na linha 73. Eles
também são exatos por magnitude: no pior caso do programa, com coeficiente da ordem de
`p <= 500 000`, o cubo é no máximo `1,25·10^17`, ainda dentro de `i64`; na linha 73 os
coeficientes são as constantes `A=3`, `B=5` declaradas na linha 53.

### 3.3 Por que (c) não reabre o risco

`double` aparece dentro de `sqrt()` em `m2_ec_psiE.cpp:42, 52, 76` e homólogas. Nos três casos
o valor é **chute**, e o resultado é aceito somente após igualdade **inteira** exata:

- linha 52 → linha 53: `i64 v = (i64)round(sqrt((double)v2));` seguido de `if (v * v != v2) continue;`
- linha 76 → linha 77: `int sd = (int)round(sqrt((double)disc));` seguido de `if ((i64)sd * sd == disc …)`
- linhas 56, 60, 64: cada candidato `(s,t)` só retorna após `(i64)s*s + (i64)s*t + (i64)t*t == p`

Nesta escala, a segurança vem da faixa, não da visibilidade de uma falha: os argumentos
inteiros de `sqrt` são `v2 = (4p-u²)/3` e `disc = 4p-3s²`, ambos `<= 4·10^8` para
`p <= 10^8`. Inteiros nessa faixa são exatos em `double`, muito abaixo de `2^53`, e o
`sqrt` corretamente arredondado seguido de `round` recupera o inteiro quadrado correto.
Assim, nenhuma das três saídas de falha é alcançada por erro de arredondamento nesta escala.

Isso não torna uma eventual falha visível: `compute_ap_fast` devolve `0` tanto para o caso
legítimo dos primos inertes (`p % 3 == 2`, linha 103) quanto para três falhas — representação
não encontrada (linha 105), ponto no infinito (linha 124) e nenhum candidato aceito (linha
130). O mesmo `0` segue para os acumuladores das linhas 177-179 e 204-206, sem contador que
distinga sentinela de `a_p = 0` legítimo. A colisão fica registrada também em §6.6.

## 4. A faixa `9,49e7 < p <= 1e8` é somada, e tem 276 857 primos

Ela é somada. `m2_ec_psiE.cpp:190` abre o crivo segmentado com
`for (i64 lo = sqr + 1; lo <= MAX_P; lo += SEG)` e as linhas 202-206 acumulam `psiE`, `S1` e
`S_sqrt` para **todo** primo do segmento, sem corte superior antes de `MAX_P = 10^8`. Não há
salto na última década.

Contagem — programa próprio, fonte integral em `outbox/contador-primos.md`, rodado com
`node contador-primos.js`:

```
=== VERIFICACAO CONTRA TABELA CONHECIDA ===
  pi(10^6) esperado=78498 obtido=78498 OK
  pi(10^7) esperado=664579 obtido=664579 OK
  pi(10^8) esperado=5761455 obtido=5761455 OK

=== CONTAGEM PEDIDA ===
  teto floor(sqrt(2^53)) = 94906265
  pi(94906265) = 5484598
  pi(1e8)         = 5761455
  primos com 94906265 < p <= 1e8 : 276857
  fracao dos primos ate 1e8 : 0.048053 (relativo, nao %)

  tempo: 0.4s
```

Cada número e a quantidade exata que ele representa:

| número | quantidade | fonte |
|---|---|---|
| `94 906 265` | `floor(sqrt(2^53))`, o maior `p` com `p^2 < 2^53` — é um **valor**, não uma contagem de primos | `contador-primos.js`, constante `TETO_2P53`; bate com `T-043` §2.4 (`resultado.md:372`) |
| `5 484 598` | `π(94 906 265)`, **contagem** absoluta de primos `<=` o teto | `contador-primos.js` |
| `5 761 455` | `π(10^8)`, **contagem** absoluta — valor tabelado, e o crivo o reproduz | `contador-primos.js`, bloco de verificação |
| `276 857` | **diferença** de contagens: `5 761 455 − 5 484 598` | recomputável da linha acima |
| `0,048053` | **razão** `276 857 / 5 761 455`, adimensional — **não** é `%` | recomputável das duas contagens |

`276 857 ≠ 0`: **a segunda cláusula do critério de morte não dispara.** Digo isso explicitamente
porque a tarefa morre pela primeira, e trocar uma cláusula pela outra seria ajustar o critério
ao achado.

## 5. Decisão do critério de morte

> «Se ela usa inteiro de 64 bits, `__int128`, Montgomery, ou qualquer aritmética exata — ou se
> a curva é avaliada por um caminho que não multiplica dois resíduos —, o risco não existe e
> esta tarefa morre.»

**Cláusula disparada: a primeira, ramo `__int128`.** `m2_ec_psiE.cpp:24` — o programa
identificado como produtor dos números de `C-012` a `10^8` — reduz em `__int128`. Idem os
outros dois programas congelados, pelas linhas 12 e 14.

**A tarefa morre, e morrer aqui é o resultado bom:** elimina a dúvida sobre o fonte como
versionado no baseline por três linhas de código lidas, sem reexecutar nada.

O que isto responde e o que **não** responde sobre a pergunta aberta `§3.5-B3`
(`MED-C108-razao-ate-1e6.md`): o teto de `9,49e7` medido em `T-043` §2.4 é real e é dos **dois
métodos em ponto flutuante ali discutidos** — exponenciação modular e tabela de resíduos. Ele
**não transfere** para o lado `10^8`, porque o lado `10^8` não é ponto flutuante. Uma
componente de `§3.5-B3` fecha por medição; a pergunta em si **continua aberta**, e nada aqui a
decide.

## 6. Anomalias e limitações — reportadas antes de interpretadas

### 6.1 Dois arquivos que `C-012` nomeia não estão no bundle, e um deles é JavaScript

`resultados_m2_ec_2026-05-16.md:64-68` lista quatro arquivos técnicos. Dois estão congelados
(`m2_ec_fast.cpp`, `m2_ec_psiE.cpp`). **Dois não estão:**

> `- [[m2_ec_detrended.cpp]] — versão com detrend linear`
>
> `- [[hecke_ap.js]] — fórmula algébrica 4p = L² + 27M² (Motor V9)`

- **o que era esperado:** que os produtores dos números de `C-012` estivessem todos no bundle;
- **o que foi observado:** o documento base nomeia quatro, o bundle traz dois;
- **por que é estranho, e é o achado mais importante desta seção:** `hecke_ap.js` é
  **JavaScript**, e todo número em JS é IEEE-754 de 53 bits — exatamente o tipo que a hipótese
  desta tarefa procurava. Os dois `.cpp` congelados declaram nos comentários usar o mesmo
  "Motor V9" (`m2_ec_psiE.cpp:10`, `m2_ec_fast.cpp:1`) que o documento base atribui a
  `hecke_ap.js`. **Não afirmo que `hecke_ap.js` produziu número de `C-012`** — não posso: o
  arquivo não está no bundle e o escopo me proíbe de procurá-lo no repositório;
- **o teste que distingue bug de fenômeno:** congelar `hecke_ap.js` e `m2_ec_detrended.cpp` num
  bundle e repetir esta mesma medição de tipo. É barato e é o mesmo procedimento desta tarefa.
  Proposto em `outbox/propostas.md`.

Isto **não** muda a decisão de §5: os números `S₁`, `ψ_E` e `S₃` a `10^8` casam com os três
acumuladores de `m2_ec_psiE.cpp:151-153`, que é `__int128`. Muda o **grau de certeza** da
identificação, e é por isso que §2 diz "alta, não fechada" em vez de resolver por conveniência.

Há, portanto, dois eixos abertos e distintos: **qual arquivo** produziu cada número e **qual
versão** desse arquivo estava em uso na execução. O bundle permite comparar os fontes como
versionados no baseline; não contém proveniência que ligue essa versão à execução que gerou
os números de `C-012`. A conclusão de §5 fica deliberadamente limitada ao primeiro objeto.

### 6.2 A contagem de primos do programa não é `π(10^8)`, é `π(10^8) − 2`

`m2_ec_psiE.cpp:173-174` abre o laço dos primos pequenos com `for (int p : small_primes)` e
`if (p < 5) continue;`. Os primos `2` e `3` não entram no contador `total` (linha 180). Logo o
`total` que o programa imprimiria é `5 761 453`, não `5 761 455`. O documento base declara
`5.76M` (`:4`), arredondado, e a diferença de `2` não o contradiz. Registro porque é diferença
entre **duas contagens de quantidades diferentes** — primos `>= 5` × primos `>= 2` — e §6 do meu
papel exige nomear qual quantidade cada número é. Não reexecutei o programa: isto é leitura de
código, não medição de saída.

### 6.3 O que ficou fora do escopo, por construção

- **não reexecutei** `m2_ec_psiE.cpp`, `m2_ec_fast.cpp` nem `m2_generic_run.cpp`, e não os
  recompilei. A instrução §3 proíbe, e a proposta original exclui verbatim: *"Nao proponho
  reexecutar `C-012`"*;
- **não medi `θ`**, não julguei se os valores `1.423`, `1.500`, `0.918` de
  `resultados_m2_ec_2026-05-16.md:10-12` estão certos, e não toquei no mérito de `C-012`;
- **não li nada fora de `bundle/arquivos/`**, exceto os dois arquivos de oportunidade que a
  própria ordem de despertar me entregou por caminho (`OP-118`, `OP-138`);
- **não escrevi em `obsidian/`** e não escrevi fora de `outbox/`.

### 6.4 Modelo nulo: não se aplica, e `OP-118` é a razão de eu dizer isto explicitamente

`OP-118` (`papel_alvo: agente-cientifico`) mede uma forma de defeito: nulo que entra na
contagem de controles sem que ninguém meça o poder dele, tornando invisível a distinção entre
*"o controle não rejeitou"* e *"o controle não podia rejeitar"*.

Esta tarefa **não declara nulo nenhum e não conta controle nenhum no rigor declarado.** A
medição é o tipo escrito na linha de código-fonte: ou `__int128` está na linha 24 ou não está,
e não há distribuição a permutar. Declarar um nulo aqui produziria exatamente o artefato que
`OP-118` descreve — um controle de poder zero por construção, somado ao rigor. O R1 de §0 vem
da citação verbatim mais a verificação contra tabela conhecida, **não** de controle estatístico.

Esta tarefa também não propõe estatística candidata alguma. Se alguma proposta de
`outbox/propostas.md` for admitida e propuser uma, ela precisa de nulo com poder medido, no
mesmo conjunto de pontos.

### 6.5 `OP-138`: a `tarefa.md` que recebi está truncada, e trabalhei pelo texto integral

`OP-138` reporta que `propor.js confirmar` lê cada campo com regex de uma linha e trunca no
primeiro newline. Confirmo por leitura, na minha própria `tarefa.md`: o campo `objetivo`
termina na preposição `sobre` e o `criterio_de_morte` termina no `Se` que abriria a condição de
falseamento. Conferi objetivo e critério **integrais** contra a proposta congelada em
`bundle/arquivos/research/tarefas/T-043/outbox/propostas.md:66-74`, e é esse o texto de §1 e
§5. Não consertei nada: `OP-138` não é minha, e a instrução §0 do bundle diz isso.

### 6.6 `0` colide entre sentinela de falha e valor legítimo de `a_p`

O fonte congelado declara `a_p = 0` para primos inertes na linha 11 e devolve o mesmo `0`
nas três falhas das linhas 105, 124 e 130. Como os acumuladores recebem os quatro casos sem
uma marca separada, uma falha eventual seria resposta errada em silêncio, não apenas
"falha em achar". O argumento de faixa de §3.3 mostra por que o arredondamento não aciona
essas falhas até `10^8`; ele não remove a colisão de interface do instrumento.

## 7. Critérios de aceitação — conferência

1. **afirmação sobre código traz arquivo e linha, citação verbatim** — §2, §3.1, §3.2, §3.3;
2. **tabela cobre os três programas e separa produto modular de acumulador** — §3, colunas
   (a)/(b)/(c);
3. **decisão do critério de morte explícita, com a cláusula que disparou** — §5, primeira
   cláusula, ramo `__int128`; §4 declara que a segunda **não** disparou;
4. **nada promove nem retrata claim** — §0 e §5. `C-012` continua retratado por `R-09`;
5. **incerteza declarada em vez de resolvida** — §2 ("alta, não fechada") e §6.1;
6. **número declarado tem fonte** — §4, tabela de quantidades; programa integral em
   `outbox/contador-primos.md`.

## 8. Registro das três reescritas autorizadas

1. **§3.3**
   - antes: «falha em achar, não resposta errada em silêncio» e invocação do fallback;
   - depois: argumento de faixa (`sqrt` sobre inteiros `<= 4·10^8`, exatos em `double`) e
     registro, em §3.3 e §6.6, da colisão entre sentinela `0` e `a_p = 0` legítimo.
2. **§5 e §6.1**
   - antes: «elimina uma dúvida sobre o instrumento», com apenas **qual arquivo** aberto;
   - depois: «elimina a dúvida sobre o fonte como versionado no baseline», com **qual
     versão** registrado como segundo eixo aberto.
3. **§3.2**
   - antes: «o único lugar dos três programas»;
   - depois: «o único lugar no caminho quente de cálculo de `a_p`», seguido dos três sítios
     de coeficientes de curva nas linhas 39, 48 e 73 de `m2_generic_run.cpp`.

Os seis números de §4, suas quantidades e suas fontes **não foram tocados nem remeditos**.
A decisão negativa do critério de morte em §5 também permanece: a primeira cláusula,
ramo `__int128`, continua sendo a que dispara; a segunda continua sem disparar.
