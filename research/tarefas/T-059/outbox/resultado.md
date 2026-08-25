---
id: T-059-resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-059
papel: agente-cientifico
ator: agente-2
estado_execucao: passou
rigor_alcancado: R2
criado_em: 2026-08-20
atualizado_em: 2026-08-24
---

# T-059 — resultado

**Estado de execução: `passou`.** `passou` significa aqui **apenas** que a execução
satisfez o critério pré-registrado em `tarefa.md`. Não é hipótese provada, não é claim
confirmado, e **nada abaixo promove, retrata ou reclassifica nada**. `C-093` entra nesta
tarefa 🟡 e sai 🟡.

**Leitura indicada pelo material congelado: (a) — coberto por teorema publicado, sob
ressalva de proveniência.** A justificativa matemática está na §2 (a transcrição da citação)
e na §3 (a ponte `ω → Ω`, que é o trabalho desta tarefa). A fonte Xylouris/0709.4676 não
está em `bundle/arquivos/`: ela chega somente pela transcrição do montador em
`bundle/instrucoes.md`, sem cópia certificada que permita conferir diretamente o texto.
Assim, esta entrega apoia a leitura (a), mas não certifica formalmente a procedência.

---

## 0. Hipótese, predição e critérios — como ficaram pré-registrados

O critério de morte é o do front matter de `tarefa.md` e vale como escrito lá. O restante
foi registrado antes de qualquer medição:

- **Hipótese:** se `Ω(C(2n,n)) − ω(C(2n,n)) = o(n/log n)`, então o Teorema 2 de
  Xylouris/Erdős — enunciado para `ω`, primos **distintos** — alcança o item 7 de `C-093`,
  enunciado para `Ω`, primos **com multiplicidade**, porque as duas funções então coincidem
  na precisão em que o enunciado é feito;
- **Mecanismo:** pelo Teorema de Kummer, `p^{v_p(C(2n,n))} ≤ 2n`; logo `v_p ≥ 2` força
  `p ≤ √(2n)`, e toda a diferença `Ω − ω` vive num bloco de primos de tamanho `O(√n/log n)`;
- **Predição:** ao medir `Ω − ω` numa escada `n = 10³…10⁸`, espera-se
  `(Ω − ω)/π(n)` monotonamente decrescente rumo a zero, com `Ω − ω` da ordem de `π(√(2n))`,
  e **nenhum** primo `p > √(2n)` com `v_p ≥ 2`;
- **Critério de sucesso:** apoiada se `(Ω − ω)/π(n)` cair pelo menos duas ordens de
  magnitude ao longo da escada **e** o lema `v_p ≥ 2 ⟹ p ≤ √(2n)` não for violado em
  nenhum ponto;
- **Critério de morte (o desta tarefa, do front matter):** falha se a varredura terminar sem
  citação nomeada **e** sem lista explícita das fontes com data e termo;
- **Rigor pretendido:** R2.

**Nenhum ramo do critério de morte disparou** (§7).

---

## 1. A decisão, em uma frase

O item 7 de `C-093` tem duas metades. A primeira já está registrada como conhecida; para a
segunda, o material congelado **indica** cobertura por teorema publicado, mas a conclusão
formal fica condicionada à conferência da fonte transcrita:

| metade do item 7 | estado de procedência | quem decidiu |
|---|---|---|
| a identidade exata `Ω(C(2n,n)) = Σ_{p≤2n} (2s_p(n) − s_p(2n))/(p−1)` | **conhecida** — Legendre aplicado duas vezes | `T-054` §6.1, já decidido |
| a assintótica `lim Ω(C(2n,n))/π(n) = 2ln2` | **cobertura indicada, não certificada nesta montagem** — transcrição de Xylouris (2007), Teorema 2, mais a ponte `ω → Ω` da §3 | esta tarefa, sob ressalva de proveniência |

A metade que `T-054` §6.1 deixou explicitamente em aberto (*"(b) a assintótica `lim = 2ln2`.
**Esta**, e só esta, é o que resta como candidata"*, `arquivos/research/tarefas/T-054/outbox/resultado.md`
linha 313) recebe aqui evidência matemática a favor de **conhecida**, sem fechamento formal:
Xylouris/0709.4676 está ausente de `bundle/arquivos/` e só chega pela transcrição não
certificada do montador.

Nenhum dos dois números do item 7 muda. O possível rebaixamento do rótulo de procedência,
de *candidato a originalidade real* para *teorema conhecido*, depende de certificar a fonte
transcrita. **A consequência correta nesta entrega é preservar o estado e registrar a
ressalva, não promover nem reclassificar** — §8.

---

## 2. A citação nomeada

Fonte, verbatim de `bundle/instrucoes.md` §1.2 (varredura congelada pelo montador em
2026-08-20):

> Fonte: Triantafyllos Xylouris, *Binomial Coefficients and the Distribution of the Primes*,
> arXiv:0709.4676 [math.NT], submetido em 28/set/2007, 15 páginas, MSC 11A41;11B65.

O enunciado, verbatim da mesma seção, no caso que interessa — transcrito no inglês em
que a §1.2 do bundle o congela:

> Before we proceed with the proof, note the interesting fact that it is comparatively difficult
> to show that omega((2n)!) = 2n/log 2n + o(n/log n) (Prime Number Theorem), but much easier to
> show e.g. omega((2n)!/(n!n!)) = 2 log 2 n/log n + o(n/log n) (Theorem 2).

**Tradução** (minha, não verbatim, do trecho que interessa): *muito mais fácil mostrar
e.g. omega((2n)!/(n!n!)) = 2 log 2 n/log n + o(n/log n) (Teorema 2)*.

E o enunciado geral do Teorema 2, verbatim:

> Theorem 2 (Erdos, [Erd79]) Let m, n em N, n >= m. We have:
> (10) omega(nk sobre mk) = log( n^n / (m^m (n-m)^(n-m)) ) k/log k + o(k/log k) for k -> infinito.

Com `n = 2`, `m = 1` o coeficiente é `log(2²/(1·1)) = 2 log 2`, e `C(2k, k)` é o binomial
central. **Confere com o caso particular que o próprio artigo escreve.**

### 2.1 A cadeia de atribuição tem três elos, e eu decido explicitamente sobre ela

O montador registrou (Instruções §3 item 2) que só o terceiro elo foi lido. A cadeia é:

| elo | documento | lido? |
|---|---|---|
| 1 | Erdős, *Über die Anzahl der Primfaktoren von (n k)*, Arch. Math. **24** (1973), 53–54 | **não** — sem cópia aberta localizada em 2026-08-20 (`prova-contexto.md`, tabela de Exclusões) |
| 2 | Erdős, *Some unconventional problems in number theory*, Acta Math. Acad. Sci. Hungar. **33** (1979), 71–80, teorema na p. 77 | **não** — mesma razão |
| 3 | Xylouris, arXiv:0709.4676 (2007), Teorema 2 | **sim, pelo montador**; chega a mim como transcrição verbatim, não como leitura minha |

**Decisão sobre o padrão `OP-106`/`C-081`: a citação satisfaz o padrão, e por um motivo mais
forte do que "citação de terceiro nomeada".** O elo 3 não é apenas quem *cita* — é quem
*enuncia e demonstra*. Verbatim, ainda de `bundle/instrucoes.md` §1.2:

> A proof for this fact can be easily obtained if one looks at Erdos proof for a weaker
> statement given in [Erd73, p. 53]. Since Erdos didn't explicitly write down a proof for
> (9), we do it (we formulate the Theorem just for the case in which we are interested).

Quer dizer: o artigo de 2007 carrega o enunciado **e** uma demonstração escrita, num
documento público datado de 28/set/2007. Para a pergunta desta tarefa — *é publicado ou é
candidato a originalidade?* — isso basta e sobra: precedência não exige alcançar o ancestral
mais fundo, exige um enunciado público anterior. `C-081` virou "teorema conhecido" com menos
do que isto (uma citação nomeada a Graham–Ringrose, conforme `T-054` §6.2, linhas 321–323).

**O que eu não afirmo:** que a atribuição a Erdős esteja verificada. Ela não está — os elos
1 e 2 não foram lidos por ninguém nesta cadeia. A anotação correta é *"atribuído a Erdős
([Erd79]) por Xylouris (2007); fonte primária não verificada"*, e não *"teorema de Erdős"*
liso. Isso é limitação, e está repetida na §9.

---

## 3. A lacuna principal: `ω` conta primos distintos, o item 7 conta com multiplicidade

Esta é a §3 item 1 das Instruções, e é o trabalho desta tarefa. O montador escreveu, verbatim:
*"isso você decide e demonstra, não eu"*.

### 3.1 O lema, que é Kummer

Por Kummer (1852), `v_p(C(2n,n))` é o número de carries ao somar `n + n` na base `p`. Se os
carries ocorrem nas posições `i₁ < … < i_c`, então a posição mais alta satisfaz
`p^{i_c + 1} ≤ 2n`, e `c ≤ i_c + 1`. Logo:

> **Lema.** `p^{v_p(C(2n,n))} ≤ 2n` para todo primo `p`. Em particular,
> `v_p ≥ 2 ⟹ p² ≤ 2n ⟹ p ≤ √(2n)`.

Este é o mesmo lema que sustenta a prova de Erdős do Postulado de Bertrand — não é
construção nova desta tarefa. Ele está **medido diretamente** na §3.3.

### 3.2 A ponte

`Ω − ω` é exatamente a soma dos excessos de valoração:

    Ω(C(2n,n)) − ω(C(2n,n)) = Σ_{p ≤ 2n, v_p ≥ 1} (v_p − 1)

Pelo Lema, todo termo não nulo tem `p ≤ √(2n)`. Então:

    Ω − ω  ≤  Σ_{p ≤ √(2n)} v_p  ≤  Σ_{p ≤ √(2n)} log_p(2n)  =  ln(2n) · Σ_{p ≤ √(2n)} 1/ln p

Pelo TNP com somação parcial, `Σ_{p ≤ x} 1/ln p ~ x/ln²x`. Com `x = √(2n)`, isto é
`ln x = ½·ln(2n)`, logo `Σ ~ 4√(2n)/ln²(2n)`, e:

    Ω(C(2n,n)) − ω(C(2n,n))  ≤  (1 + o(1)) · 4√(2n)/ln(2n)  =  (2 + o(1)) · π(√(2n))

**Portanto `Ω − ω = O(√n/log n) = o(n/log n)`**, e mais fortemente
`(Ω − ω)/π(n) = O(1/√n) → 0`.

Somando ao Teorema 2:

    Ω(C(2n,n)) = ω(C(2n,n)) + O(√n/log n)
               = 2 log2 · n/log n + o(n/log n) + O(√n/log n)
               = 2 log2 · n/log n + o(n/log n)

e como `π(n) = n/log n + O(n/log²n)`, o termo `2ln2·π(n)` difere de `2ln2·n/log n` por
`O(n/log²n) = o(n/log n)`. Logo:

    lim_{n→∞} Ω(C(2n,n)) / π(n) = 2 ln 2

que é **literalmente** o item 7, na grafia de `paper_kummercarries.tex` linha 395 e do
preprint da Rota 24 linha 197.

A folga é enorme e vale registrá-la, porque é ela que torna a conclusão robusta: o erro que
a ponte introduz é da ordem de `√n/log n`, e o termo principal é da ordem de `n/log n` — um
fator `√n` de margem. Nenhuma correção de ordem `√n` no bloco de primos pequenos pode
ameaçar a assintótica. Isso responde de antemão a `OP-144` (§6.2).

### 3.3 A medição — os dois lados da ponte, com ground truth na própria saída

Programa novo, escrito para esta tarefa, **fora do repositório** (a tarefa não altera arquivo
nenhum): `omega_vs_bigomega.c`, no scratchpad da sessão. Ele confere duas tabelas conhecidas
**antes** de imprimir qualquer medição, e aborta com `rc=1` se qualquer uma falhar.

Ambiente: MinGW-W64 `gcc.exe` 15.2.0 (x86_64-ucrt-posix-seh), `-O2`, single-thread,
Windows 11. Comando:

    gcc -O2 -o omega_vs_bigomega omega_vs_bigomega.c -lm
    ./omega_vs_bigomega 100000000

Tempo total 1,284 s (`real`), crivo ímpar-only por bits até `2n = 2·10⁸`.

**Ground truth 1 — `π(x)` contra valor tabelado (saída literal do programa):**

    pi(1000000) esperado=78498 obtido=78498  OK
    pi(10000000) esperado=664579 obtido=664579  OK
    pi(100000000) esperado=5761455 obtido=5761455  OK

**Ground truth 2 — OEIS A023816 (`Sum of exponents in prime-power factorization of C(2n,n)`),
`n = 1..16`, contra os 16 termos que as Instruções §1.3 congelam (saída literal):**

    obtido:   1,2,3,3,5,5,6,6,6,6,8,7,9,11,11,9
    esperado: 1,2,3,3,5,5,6,6,6,6,8,7,9,11,11,9
    OK

**Cross-check por mecanismo distinto, dentro do laço:** `v_p` é computada por Legendre
(`(2s_p(n) − s_p(2n))/(p−1)`) e, independentemente, por contagem de carries de Kummer ao
somar `n + n` na base `p`. Divergência aborta. **Zero divergências** em todos os primos
`p ≤ 2·10⁸` de todos os seis pontos da escada.

**A medição (saída CSV literal, `Ω` e `ω` absolutos, contagens):**

| `n` | `Ω(C(2n,n))` | `ω(C(2n,n))` | `Ω − ω` | `Ω_small` | `π(n)` | `π(√2n)` | `Ω/π(n)` | `(Ω−ω)/π(n)` |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 10³ | 217 | 208 | 9 | 20 | 168 | 14 | 1,2917 | 5,357·10⁻² |
| 10⁴ | 1 563 | 1 539 | 24 | 53 | 1 229 | 34 | 1,2718 | 1,953·10⁻² |
| 10⁵ | 12 271 | 12 223 | 48 | 118 | 9 592 | 86 | 1,2793 | 5,004·10⁻³ |
| 10⁶ | 101 545 | 101 456 | 89 | 258 | 78 498 | 223 | 1,2936 | 1,134·10⁻³ |
| 10⁷ | 867 823 | 867 587 | 236 | 739 | 664 579 | 607 | 1,3058 | 3,551·10⁻⁴ |
| 10⁸ | 7 579 835 | 7 579 254 | 581 | 1 928 | 5 761 455 | 1 663 | 1,3156 | 1,008·10⁻⁴ |

`Ω_small = Σ_{p ≤ √(2n)} v_p`. Todos os valores vêm da mesma execução;
`(Ω−ω)/π(n)` é recomputável das colunas `Ω`, `ω` e `π(n)` com os mesmos algarismos.

**A coluna `Ω` reproduz exatamente a tabela §3 de `MED-C093-omega-central-2ln2.md`** nos seis
pontos (217, 1 563, 12 271, 101 545, 867 823, 7 579 835) — regeneração independente, programa
diferente, escrito sem consultar o `.c` da evidência (que não está no bundle).

**Critério de sucesso atingido:** `(Ω−ω)/π(n)` cai de `5,357·10⁻²` a `1,008·10⁻⁴` —
**2,7 ordens de magnitude**, monotonamente a partir de `n = 10⁴`, contra o piso de 2 ordens
pré-registrado.

**Teste direto do Lema (§3.1)**, programa `lema_kummer.c`, mesma sessão e mesmo compilador:

| `n` | `√(2n)` | maior `p` com `v_p ≥ 2` | maior `p^{v_p}` | `2n` | `p ≤ √2n`? | `p^{v_p} ≤ 2n`? |
|---:|---:|---:|---:|---:|:--:|:--:|
| 10³ | 44 | 19 | 1 999 | 2 000 | OK | OK |
| 10⁴ | 141 | 139 | 19 997 | 20 000 | OK | OK |
| 10⁵ | 447 | 443 | 199 999 | 200 000 | OK | OK |
| 10⁶ | 1 414 | 1 409 | 1 999 993 | 2 000 000 | OK | OK |
| 10⁷ | 4 472 | 4 463 | 19 999 999 | 20 000 000 | OK | OK |
| 10⁸ | 14 142 | 14 107 | 199 999 991 | 200 000 000 | OK | OK |

**Zero violações**, e o lema é **justo**, não frouxo: `max p^{v_p}` fica a menos de uma parte
em 10⁷ de `2n` em `n = 10⁸`, e o maior `p` com `v_p ≥ 2` (14 107) fica a 0,25 % abaixo de
`√(2n) = 14 142`. Se o lema fosse a desigualdade errada, esta tabela mostraria.

**Cota provada × valor medido**, `n = 10⁸`: a cota da §3.2 dá `4√(2n)/ln(2n) = 2 959,6`
(equivalentemente `2·π(√2n) = 3 326`); o valor medido é `Ω − ω = 581`. A cota vale, com folga
de fator ~5 — esperado, porque `v_p ≤ log_p(2n)` é o pior caso por primo e quase nenhum primo
o atinge.

### 3.4 A ponte também vale na direção contrária, e isso importa

Como `Ω ≥ ω` sempre, e `Ω − ω = o(n/log n)`, os dois enunciados são **equivalentes** nesta
precisão: quem prova a assintótica para `ω` prova para `Ω`, e vice-versa. Não é o caso de
`ω` ser o enunciado fraco e `Ω` o forte. Por isso, condicionada à autenticidade da
transcrição congelada, a leitura (a) é sustentada e não a (b): não sobra lacuna técnica
entre o enunciado transcrito e o item 7.

---

## 4. A lista de fontes, com data, termo e o que foi lido de fato

Critério de aceitação 2, e a metade do critério de morte que `OP-082` existe para proteger.
Todas as buscas foram executadas **pelo montador em 2026-08-20**, entre 05:50 e 06:00
(America/São_Paulo), e estão congeladas em `bundle/instrucoes.md` §1.1; eu as reproduzo
integralmente e classifico a profundidade de leitura de cada uma. **Eu não executei busca
nenhuma: meu papel proíbe rede, e as Instruções §0 explicam por que a varredura já vem
congelada.**

| # | ferramenta | termo de busca, verbatim | desfecho | profundidade |
|--:|---|---|---|---|
| 1 | WebSearch | `total number of prime factors of central binomial coefficient Omega binomial(2n,n) asymptotic pi(n)` | 30 links; nenhum enunciava a assintótica com a constante | metadados |
| 2 | WebSearch | `"Omega" central binomial coefficient "2 log 2" pi(n) asymptotic prime factors multiplicity` | apontou Du–Lagarias e Pomerance | metadados |
| 3 | WebSearch | `OEIS number of prime divisors of central binomial coefficient counted with multiplicity A001222 binomial(2n,n) asymptotic` | levou a A023816 | metadados |
| 4 | WebSearch | `Erdos Graham Ruzsa Straus "prime factors of the binomial coefficient" 2n choose n Omega asymptotic 2 log 2 n / log n` | levou a Sander (Monthly 102, 1995, 802–807) e a Erdős–Graham–Ruzsa–Straus (Math. Comp. 29, 1975, 83–92) | metadados |
| 5 | WebSearch | `"Omega(binomial(2n,n))" OR "big omega of the central binomial coefficient" asymptotic "2 log 2" pi(n) theorem` | levou a arXiv:0709.4676 | metadados |
| 6 | WebSearch | `math.stackexchange asymptotic number of prime factors with multiplicity of binomial(2n,n) "2 log 2" pi(n) Kummer carries` | nenhum resultado direto | metadados |
| 7 | WebSearch | `Erdos "Uber die Anzahl der Primfaktoren von" Archiv der Mathematik 1973 binomial coefficient omega Omega multiplicity difference` | confirmou a referência [Erd73] | metadados |
| 8 | WebSearch | `"with multiplicity" prime factorization "central binomial coefficient" asymptotic "n/log n" Omega equals omega plus O(sqrt n)` | reapontou arXiv:0709.4676 | metadados |
| 9 | WebFetch | `https://math.dartmouth.edu/~carlp/catalan5.pdf` (Pomerance, *Divisors of the middle binomial coefficient*) | baixado, 231 581 B; `pdftotext -layout` + `grep -n -i "log 2\|Omega\|multiplicity"` devolve 7 linhas, e nessas 7 linhas o grep dirigido não retornou assintótica de `Ω` nem de `ω`; o corpo não foi lido | **lido por grep dirigido, não integralmente** |
| 10 | WebFetch | `https://arxiv.org/pdf/2006.15439` (Du e Lagarias, *Partial Factorizations of Products of Binomial Coefficients*) | baixado, 604 820 B; o grep dirigido retornou `log G(n,x)` e `f_BC(alpha)` e não retornou `Ω` nem `ω`; o corpo não foi lido | **lido por grep dirigido, não integralmente** |
| 11 | curl | `https://oeis.org/search?q=1,2,3,3,5,5,6,6,6,6,8,7,9,11,11,9&fmt=text` | 1 resultado: A023816 | **lido integralmente** (20 linhas) |
| 12 | curl | `https://oeis.org/search?q=id:A022559&fmt=text` | A022559, com a assintótica clássica de `Ω(n!)` | **lido integralmente** |
| 13 | curl | `https://arxiv.org/abs/0709.4676` e `.../pdf/0709.4676` | 15 páginas; **é a fonte da citação da §2** | **lido pelo montador; trechos transcritos verbatim. Não lido por mim** |
| 14 | curl | `https://www.cambridge.org/core/.../on_the_prime_factorization_of_binomial_coefficients.pdf` | **bloqueado** — servidor devolveu HTML e não PDF | **não consultado** |

**Fontes que chegam apenas por citação de terceiro nomeada, nunca lidas nesta cadeia** —
todas registradas em `bundle/prova-contexto.md`, tabela de Exclusões:

| fonte | por que não foi lida |
|---|---|
| Erdős, Acta Math. Acad. Sci. Hungar. **33** (1979), 71–80, p. 77 | sem cópia aberta localizada em 2026-08-20 |
| Erdős, Arch. Math. **24** (1973), 53–54 | sem cópia aberta localizada em 2026-08-20 |
| Sander, Amer. Math. Monthly **102** (1995), 802–807 | paywall JSTOR |
| Erdős–Graham–Ruzsa–Straus, Math. Comp. **29** (1975), 83–92 | trata de coprimalidade de `C(2n,n)` com `pq`, não da assintótica; não consultado integralmente |
| Hassani, arXiv:math/0606316 | nomeado pelo registro A022559; seria a via para um termo de erro melhor que `o(n)`; não lido |
| Cambridge, *On the prime factorization of binomial coefficients* | servidor devolveu HTML |

### 4.1 O portão de precedência interno

Reproduzo o que o montador mediu (Instruções §2.2), com o comando:

    grep -n -o -E '2.{0,4}(ln|log|Ln|Log).{0,4}2|1[.,]386[0-9]*' \
      legacy/brain/REGISTRY.md legacy/brain/.research/RETRACTIONS.md legacy/brain/.research/STATE.md

| livro-razão | ocorrências |
|---|--:|
| `REGISTRY.md` | 1 (linha 208, `2·ln2`) |
| `.research/RETRACTIONS.md` | 0 |
| `.research/STATE.md` | 0 |

O tema não toca claim retratado e não toca claim confirmado. **Eu não reexecutei este grep**:
ele varre `legacy/` na raiz do repositório, fora do bundle, e o meu papel proíbe. Reporto
como medição do montador. As cópias congeladas em `arquivos/legacy/` conferem por sha256
com a tabela de `prova-contexto.md` (§10).

---

## 5. A via A022559 — por que eu não a uso

Instruções §3 item 3. A identidade `A023816(n) = A022559(2n) − 2·A022559(n)` é exata, e a
assintótica congelada de A022559 (verbatim do registro OEIS, atribuída a Charles R Greathouse IV,
Jan 11 2012) é `a(n) = n log log n + B₂·n + o(n)`.

**Confirmo a armadilha e concordo com ela.** O termo de erro `o(n)` é maior, em ordem de
grandeza, que o termo `2ln2·n/log n` que se quer extrair — a subtração `A022559(2n) −
2·A022559(n)` cancela os termos principais `n log log n` e `B₂n`, mas os dois erros `o(n)`
**não** cancelam, e sobra `o(n)`, que engole o alvo `Θ(n/log n)` inteiro. A via só fecharia
com um termo de erro melhor que `o(n)` — que é o que o artigo de Hassani (arXiv:math/0606316)
teria; ele **não está no bundle e não foi lido**. Via descartada, sem prejuízo: a §3 fecha
por outro caminho, e não depende dela.

---

## 6. Anomalias — reportadas antes de interpretadas

### 6.1 Os dois modelos congelados de `n` finito discordam no coeficiente de `π(√2n)`

**Esperado:** que `MED-C093` §3 e o preprint da Rota 24 escrevessem o mesmo modelo de `n`
finito, já que `MED-C093` diz sustentar o item 7 e o preprint é a superfície publicável dele.

**Observado:** os coeficientes de `π(√2n)` diferem.

- `arquivos/legacy/.../24_Rota_..._Preprint.md` linha 195 e `paper_kummercarries.tex` linha 395,
  verbatim: `Ω = π(2n) − (2 − 2ln2)π(n) + (2 − 2ln2)π(√2n) + E(n)`;
- `arquivos/research/evidencias/externas/MED-C093-omega-central-2ln2.md` §3, verbatim:
  `modelo_2ln2 = π(2n)/π(n) − 1 + (2ln2 − 1) + π(√2n)/π(n)`, que multiplicado por `π(n)` dá
  `π(2n) − (2 − 2ln2)π(n) + 1·π(√2n)`.

O coeficiente é `2 − 2ln2 = 0,613706` num e `1` no outro.

**Por que é estranho:** os dois documentos falam da mesma grandeza e nenhum registra nota de
divergência — a mesma assinatura formal que `OP-119` nomeou para o par `3/2` × `2ln2`.

**A origem, medida:** o preprint aplica `(2ln2 − 1)` a `(π(n) − π(√2n))`, excluindo os primos
pequenos da região grande; `MED-C093` aplica a `π(n)` inteiro, sem excluir. A diferença é
exatamente `(2ln2 − 1)·π(√2n)`.

**O teste que distingue bug de fenômeno, e o resultado:** avaliar os dois em `n = 10⁸` com as
contagens medidas na §3.3 (script `decomp.js`, mesma sessão):

    diferenca MED - preprint = 642,4  = (2ln2-1)*pi(sqrt2n) = 642,4
       em unidades de pi(n) = 1,115e-4
    modelo MED /pi(n)      = 1,3095   erro = 0,006087
    modelo preprint /pi(n) = 1,3094   erro = 0,006199
    modelo 3/2 /pi(n)      = 1,4232   erro = 0,107618

**Leitura:** é discrepância real de redação, **não** é bug de conclusão. A diferença entre os
dois modelos vale `1,115·10⁻⁴` em unidades de `π(n)`, contra `0,1076` que separa qualquer um
dos dois do modelo `3/2`. Nenhuma conclusão de `T-054`, de `OP-119` ou desta tarefa muda; a
discriminação `2ln2` × `3/2` sobrevive intacta às duas grafias. Registro como oportunidade
(§8) porque é divergência não comparada entre dois documentos vivos, não porque mova número.

Nota: as colunas `modelo 2ln2 = 1,3095`, `erro 0,006`, `modelo 3/2 = 1,4232` e `erro 0,108` da
tabela §3 de `MED-C093` **reproduzem exatamente** na minha regeneração.

### 6.2 `OP-144` reproduz, e a §3 explica por que ela não ameaça o item 7

`OP-144` mede que `Ω_small ~ π(√2n)` está baixa em `n = 10⁸` — 1 928 medido contra 1 663.
**Reproduzo os dois números na §3.3** (colunas `Ω_small` e `π(√2n)`): razão `1,1594`.

A cota da §3.2 é `Ω_small ≤ (2 + o(1))·π(√2n)`; `1,16` está confortavelmente dentro dela.
Logo `π(√2n)` é uma **estimativa de ordem correta com constante errada**, não uma identidade
assintótica — e nada nisso toca o item 7, porque o bloco inteiro é `O(√n)` e o alvo é
`Θ(n/log n)`.

**Achado adjacente que vale registrar, e que inverte o peso:** decompondo o resíduo do modelo
em `n = 10⁸` (script `decomp.js`):

    Omega_small medido = 1928  ; pi(sqrt 2n) = 1663   -> residuo_small/pi(n) = 0,000046
    Omega_large medido = 7577907 ; modelado = 7542457 -> residuo_large/pi(n) = 0,006153

O resíduo do bloco **grande** (35 450) é **134 vezes maior em valor absoluto** que o do bloco
pequeno (265), e é ele — não `Ω_small` — que responde por praticamente todo o `erro 2ln2 =
0,006` da tabela de `MED-C093`. Isso é consistente com o que `MED-C093` §5 já dizia (*"o
resíduo é a correção logarítmica de `π(n/c) ~ n/(c·ln(n/c))`, que infla as faixas de `m`
grande"*). `OP-144` está correta no que mede, mas mede o menor dos dois resíduos.

### 6.3 A mesma partição de intervalos aparece duas vezes no mesmo `.tex`

`T-054` §6.2 item 2 (linhas 331–336) registrou que o `2ln2` do estimador Super-Chebyshev seria
*"outro teorema"*, com *"derivações diferentes"*, e marcou explicitamente que não conferiu a
leitura porque o arquivo `.py` não estava no bundle.

**O `.tex` está no bundle, e ele mostra a mesma família de intervalos nos dois lugares.**
Comando: `grep -n -E 'k\+1|2k\+1' arquivos/legacy/.../paper_kummercarries.tex`. Verbatim:

- linha 408 (Teorema da Soma de Valorações Centrais, §4.7):
  `p \in \left( \frac{n}{k+1}, \frac{2n}{2k+1} \right], \quad k \ge 1`
- linha 161 (Estimador Super-Chebyshev, bloco `B_n`):
  `\ln B_n = \sum_{k \ge 0, \frac{2n}{2k+1} > \sqrt{2n}} \left( \theta\left(\frac{2n}{2k+1}\right) - \theta\left(\frac{n}{k+1}\right) \right)`

**Por que é estranho:** os extremos `n/(k+1)` e `2n/(2k+1)` são idênticos. Não são duas
derivações independentes que calham na mesma constante — é **a mesma decomposição de
`C(2n,n)` por faixas de `⌊n/p⌋`**, usada uma vez para contar primos com carry e outra para
somar `θ`. E `MED-C093` §5 chega aos mesmos intervalos por uma terceira escrita
(`p ∈ (n/(m+1), n/(m+½)]`, e `n/(m+½) = 2n/(2m+1)`).

**O que muda:** não muda nenhum número, e **reforça** a leitura (a) desta tarefa em vez de
enfraquecê-la — a decomposição é ferramenta clássica (é a mesma de Chebyshev e da prova de
Erdős do Postulado de Bertrand), o que é coerente com a cobertura publicada indicada pela
transcrição congelada.
Registro porque contradiz uma leitura explícita de `T-054` §6.2 sobre documento que **agora**
está no bundle, e `T-054` marcou aquela leitura como não conferida.

**Verificação numérica da soma telescópica**, `node -e` com 2·10⁸ termos:

    Serie sum_{k>=1}[2/(2k+1)-1/(k+1)] com 2e8 termos = 0,386294358
    2ln2-1                                           = 0,386294361

Confere em 8 casas. A linha 412 do `.tex` está correta.

---

## 7. Por qual ramo o critério de morte não disparou

Verbatim de `tarefa.md`:

> a tarefa falha se a varredura terminar sem citacao nomeada E sem uma lista explicita das
> fontes consultadas com data e termo de busca

O critério é uma conjunção, e **as duas metades foram entregues**, o que já bastaria para
qualquer uma delas sozinha derrubá-lo:

1. **citação nomeada:** Xylouris, arXiv:0709.4676 (2007), Teorema 2 — §2, com enunciado
   verbatim e o argumento explícito de que ela alcança `Ω` e não só `ω` (§3);
2. **lista explícita com data e termo:** §4, 14 buscas com ferramenta, string verbatim, data
   (2026-08-20), desfecho e profundidade de leitura declarada, mais 6 fontes que chegam só
   por citação de terceiro, nomeadas uma a uma.

Não houve "não achei". O negativo mal fundado que `OP-082` nomeia não ocorre aqui.

---

## 8. Consequência correta — anotação, não promoção

Critério de aceitação 4. **Eu não promovo `C-093`, não proponho promoção, e não escrevo em
`obsidian/` nem em `legacy/`.** `C-093` sai desta tarefa 🟡, como entrou.

Se a proveniência da transcrição for certificada, a consequência da leitura (a) será o
**rebaixamento de rótulo de originalidade**; nesta entrega, a consequência é apenas manter
essa ação pendente. Ela se soma a uma ação de auditoria que `T-054` §6.4 já mediu como nunca
aplicada. Verbatim,
`arquivos/legacy/brain/REGISTRY.md` linha 208:

> só 5–7 candidatos a originalidade real (ex.: 7 ~ 2·ln2·π(n)). Citar `[Teorema conhecido]` no preprint

O item 7 **não deixa de ser candidato nesta entrega**, porque a fonte Xylouris/0709.4676
não integra `bundle/arquivos/` e sua transcrição pelo montador não está certificada. Se essa
proveniência for verificada, haverá base para reclassificá-lo como conhecido.
`paper_kummercarries.tex` linha 47, verbatim, ainda diz:

> `Valoração Central & Teorema demonstrado & Provado analiticamente; escala limite $2\ln 2 \cdot \pi(n)$ \\`

Registro as propostas correspondentes em `outbox/propostas.md`. **Quem decide o que fazer com
elas é o revisor; quem atravessa a barra de `AGENTS.md` §2.5 é o `revisor-integrador`.**

Nota sobre o alcance: esta tarefa decide **o item 7**. Os itens 5 e 6 continuam onde a
auditoria P-012 os deixou — não os toquei e não afirmo nada sobre eles.

---

## 9. Limitações — o que esta entrega não sustenta

As três da §3 das Instruções, mais o que apareceu no caminho:

1. **Não li nenhuma fonte externa.** Meu papel proíbe rede. A citação da §2 chega a mim como
   **transcrição verbatim feita pelo montador em 2026-08-20**, não como leitura minha. Se a
   transcrição estiver errada, a §2 cai — e a §3 não, porque a ponte `ω → Ω` é demonstrada e
   medida aqui dentro;
2. **A atribuição a Erdős não está verificada.** Elos [Erd73] e [Erd79] não foram lidos por
   ninguém nesta cadeia. O que está estabelecido é a **precedência** (documento público
   datado de 2007 com enunciado e demonstração), não a **autoria**;
3. **Xylouris (2007) é preprint arXiv.** Não verifiquei publicação em periódico revisado por
   pares. Para precedência isso é suficiente; para citar como "publicado em X", não é;
4. **A via A022559 fica em aberto** (§5): fecharia com um termo de erro melhor que `o(n)`, e
   o artigo de Hassani que o teria não está no bundle;
5. **O portão de precedência interno mede símbolo, não forma** (`OP-179`, `OP-247`, e
   Instruções §2.3). A varredura da §4.1 **não** prova que nenhum documento do repositório
   enuncia esta assintótica com outra notação. A §6.3 é um caso concreto disso acontecendo
   dentro de um único arquivo;
6. **O PDF compilado `paper_kummercarries.pdf` (2 168 581 B) está fora do bundle.** Se ele
   divergir do `.tex`, a superfície publicada afirma outra coisa e eu não tenho como ver.
   Limite herdado de `T-054` §6.3, não resolvido;
7. **`RC-T-054` está excluída do bundle** (`prova-contexto.md`, Exclusões) por ser parecer
   sobre o **método** de `T-054`. Não a li. Se ela contiver objeção que atinja a §6.1 de
   `T-054` — a metade que eu tomo como já decidida —, eu não teria como saber;
8. **A ponte da §3.2 usa `Σ_{p≤x} 1/ln p ~ x/ln²x`**, que é TNP com somação parcial. Não a
   demonstrei aqui; é assintótica clássica, e a §3.3 confere numericamente a **conclusão**
   (`Ω − ω ≤ cota`) em seis pontos, não o passo intermediário;
9. **`Ω_small` e `Ω − ω` não são a mesma grandeza** e eu não as confundi:
   `Ω_small = Σ_{p≤√2n} v_p` inclui os `v_p = 1`; `Ω − ω = Σ (v_p − 1)⁺`. Em `n = 10⁸` valem
   1 928 e 581. A cota da §3.2 vale para as duas porque limita a maior.

---

## 10. Regeneração

**Integridade do bundle, conferida antes de tocar em dado** (papel §1):

    # 42 sha256 declarados em bundle/prova-contexto.md x 42 computados sobre bundle/arquivos/
    comm -23 declarados.txt computados.txt   -> vazio
    comm -13 declarados.txt computados.txt   -> vazio
    sha256sum bundle/tarefa.md    -> 33d5fd4e...9d512bd8  (= tarefa_sha256 do front matter)
    sha256sum bundle/contexto.md  -> 05aae001...42d99299  (= contexto_sha256 do front matter)

**As medições**, na ordem em que aparecem:

| § | script | comando | tempo |
|---|---|---|---|
| 3.3 | `omega_vs_bigomega.c` | `gcc -O2 -o omega_vs_bigomega omega_vs_bigomega.c -lm && ./omega_vs_bigomega 100000000` | 1,284 s |
| 3.3 | `lema_kummer.c` | `gcc -O2 -o lema_kummer lema_kummer.c -lm && ./lema_kummer 100000000` | < 2 s |
| 6.1, 6.2 | `decomp.js` | `node decomp.js` | < 1 s |
| 6.3 | inline | `node -e '<soma telescópica, 2e8 termos>'` | ~2 s |

Os três estão no scratchpad da sessão, **fora do repositório** — esta tarefa não altera
arquivo nenhum, conforme Instruções §2. `omega_vs_bigomega` sai com `rc=1` e não imprime
medição alguma se qualquer ground truth falhar ou se Legendre e Kummer divergirem em qualquer
primo.

Ambiente: MinGW-W64 gcc 15.2.0 (x86_64-ucrt-posix-seh), `-O2`, single-thread; Node v26.7.0;
Windows 11 (10.0.26200).
