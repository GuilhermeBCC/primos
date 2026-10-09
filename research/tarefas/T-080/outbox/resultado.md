---
id: T-080-resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-080
papel: agente-cientifico
ator: agente-1
estado_execucao: passou
rigor_alcancado: R2
criado_em: 2026-08-20
atualizado_em: 2026-10-08
---

# T-080 — resultado

**Estado de execução: `passou`.** `passou` significa aqui **apenas** que a execução satisfez
o critério pré-registrado no front matter de `tarefa.md`. Não é hipótese provada, não é claim
confirmado, e **nada abaixo promove, retrata ou reclassifica nada**. `C-093` entra nesta
tarefa 🟡 e sai 🟡. A consequência correta do que segue é **anotação**, não promoção — §8.

**Leitura escolhida: (c) — a fonte primária confirma PARCIALMENTE.** O mapa de qual metade
está na fonte e qual não está é a §1, e é o núcleo desta entrega.

---

## 0. Hipótese, predição e critérios — pré-registrados antes de qualquer medição

O critério de morte é o do front matter de `tarefa.md` e vale exatamente como escrito lá.
O resto foi registrado antes de rodar o programa da §3:

- **Hipótese:** se a forma `(10)` do Teorema 2 de Xylouris for a redução por Stirling do
  enunciado que a p. 77 de `[Erd79]` traz em `log(C(n,k))`, então `(10)` é o enunciado de
  Erdős reescrito e não um enunciado novo, porque Stirling não acrescenta conteúdo aritmético
  — só troca `log(C(nk,mk))` por `k·log(n^n/(m^m(n−m)^{n−m}))`;
- **Predição:** ao medir `log C(nk,mk)/k` numa escada `k = 10³…10⁷` para **quatro** pares
  `(n,m)` distintos, espera-se convergência a `c(n,m) = log(n^n/(m^m(n−m)^{n−m}))`, cada par
  à **sua própria** constante; e ao medir `ω(C(nk,mk))·log(nk)/log C(nk,mk)`, espera-se
  convergência a `1`, que é o enunciado literal da p. 77;
- **Critério de sucesso:** apoiada se `log C/k` bater `c(n,m)` com desvio relativo `< 10⁻⁴`
  em `k = 10⁷` **nos quatro pares**, e se a razão da p. 77 for monótona rumo a `1` nos quatro;
- **Critério de morte** (o desta tarefa, do front matter): falha se terminar sem PDF obtido de
  nenhum dos dois **e** sem lista explícita dos repositórios consultados com data e termo;
- **Rigor pretendido:** R2.

**Nenhum ramo do critério de morte disparou** (§9). O critério de sucesso pré-registrado foi
atingido com folga de duas ordens de grandeza: o pior desvio relativo em `k = 10⁷` é
`9,82·10⁻⁷` (§3.3).

---

## 1. A decisão, e o mapa de quem escreveu o quê

**As duas fontes primárias foram obtidas e lidas.** O que elas sustentam e o que não
sustentam se separa em cinco componentes, e a separação é o resultado desta tarefa:

| # | componente | está na fonte primária? | onde, exatamente |
|--:|---|:--:|---|
| 1 | a assintótica `ω(C(n,k)) = (1+o(1))·log(C(n,k))/log n` para `k > n^{1−o(1)}` | **SIM, verbatim** | `[Erd79]` p. 77, transcrita em `arquivos/.../ERD-1979-23-acta-hungar-33-extrato.md` §3 |
| 2 | uma **demonstração escrita** dessa assintótica em `[Erd79]` | **NÃO** `[LIDO — p. 77; testemunho de Xylouris 2007, extrato §3.2 l. 447-449, transcrito na §2.1; pp. 71-76, 78 e 79 não lidas]` | a p. 77 diz `It is easy to see that`; o próprio Xylouris registra a ausência |
| 3 | o coeficiente explícito `log(n^n/(m^m(n−m)^{n−m}))` da forma `(10)` | **NÃO como grafia; SIM como conteúdo** | é a redução por Stirling do item 1 — medida na §3, desvio `< 10⁻⁶` |
| 4 | a constante `log 4 = 2 log 2` do caso central, **com demonstração escrita** | **SIM** (com a ressalva de faixa da §4.2) | `[Erd73]` Satz `(1)`/`(2)`, pp. 53-54, extrato §3 |
| 5 | a extensão a `Ω` — primos **com multiplicidade**, que é a grandeza do item 7 | **NÃO em `[Erd73]`** `[LIDO — texto integral, pp. 53-56]`; **não medido em `[Erd79]`** `[LIDO — p. 77 e p. 80, 2 de 10 páginas; pp. 71-76, 78 e 79 não lidas]` | §5, item por documento: ausência **medida** em `[Erd73]`, ausência **não medida** em `[Erd79]` |

**Portanto, em uma frase:** o *enunciado* atribuído a Erdős está na fonte primária, na letra
dele, assinado e datado; a *demonstração* de 1979 não está, e Xylouris diz isso; a constante
`2 log 2` do caso central está em 1973 **com** demonstração; e a grandeza do item 7 (`Ω`, não
`ω`) **não está em `[Erd73]`**, lido integralmente, **nem na p. 77 de `[Erd79]`**; o corpo
integral de `[Erd79]` não foi lido, e ali a ausência é **não medida** (§5) — a grandeza
continua repousando, na cadeia documentada, na ponte de Kummer que `T-059` construiu, e a
autoria dessa ponte só está medida nas páginas lidas `[LIDO — [Erd73] integral; [Erd79] pp. 77 e 80; Xylouris, os blocos do extrato §3]`.

**A anotação que se pode escrever hoje mudou.** Antes de T-080 o teto era
*"atribuído a Erdős por Xylouris, fonte primária não verificada"* (`T-059` §2.1). Depois desta
tarefa o teto é maior, e ainda não é *"teorema de Erdős (1979)"* liso. A grafia exata proposta
está na §8.

---

## 2. As duas fontes primárias, verbatim

### 2.1 `[Erd79]` — Acta Math. Acad. Sci. Hungar. 33 (1979), p. 77

Fonte: `bundle/arquivos/research/tarefas/T-080/fontes-externas/ERD-1979-23-acta-hungar-33-extrato.md`
§3 (transcrição integral da folha 7), PDF `sha256 a4703a104adcbbde0ed605c9ff81379adee8b7ceda3714ea455b5b68ae720dfd`.
Copiado sem edição, com os artefatos de OCR preservados:

> ```
>      In a previous paper, I studied the number of prime factors of ( ) . Trivially,
>
> (9)                   v                 > log   (k) I   log n .
>                          l(k)l
>
> It is easy to see that if k > nl-a(1) , then (9) becomes an asymptotic equality and we
> have
>
>                    (k) ((kn)j _                      logn           (k > ni- ° (1))
>      v             (1 + 0(1)) log
> ```

Leitura conservadora, e é a única que sustento: a **prosa** é legível e diz que, para
`k > n^{1−o(1)}`, a desigualdade trivial `(9)` vira **igualdade assintótica**. A **fórmula**
é reconstrução de OCR (`v` ↔ `ν`, binomial empilhado perdido), e o extrato §2 avisa disso.
O conteúdo que eu carrego para a decisão vem da prosa, não do símbolo duvidoso.

### 2.2 `[Erd73]` — Arch. Math. (Basel) 24 (1973), pp. 53-54, o Satz

Fonte: `bundle/arquivos/research/tarefas/T-080/fontes-externas/ERD-1973-29-arch-math-24-extrato.md`
§3, PDF `sha256 2e725a8cda6dcfbbaab54f315d50943c214f7fc8054eb7b0fa44be3aa5fd54f0`:

> ```
>    V(m) sei die Anzahl der verschiedenen Primfaktoren von m .
>
>      Satz . Zu jedem e > 0 und k > ko (e) ist für n > 2 k
>
> (1)       U                   ( ) klog4
>              «n»              1-£          log k
>
>      (1) ist in einem gewissen Sinne . scharf Es gilt nämlich für k > ko (e)
>
> (2)       V(( k))logk
> ```

e, no fim das duas demonstrações (mesma seção, p. 53 e p. 54):

> ```
> für k > ko(e) . Damit ist (1) bewiesen.
> ```
> ```
> womit auch (2) bewiesen ist .
> ```

**O que sustento a partir daqui é só a prosa alemã, que é legível:** existe um `Satz`, ele
entrega a constante `k·log 4/log k` para `V` (= primos **distintos**, definido na primeira
linha), `(1)` é declarado *scharf* ("agudo", isto é, com cota superior casada) e **as duas
partes são demonstradas no artigo**. A faixa exata de `n` em `(2)` é o ponto onde o OCR não
me deixa ir — §4.2.

### 2.3 A fonte de terceiro, para o contraste

`bundle/arquivos/research/tarefas/T-079/fontes-externas/XYL-0709-4676-extrato.md` §3.2,
linhas 445-450 e 465-478, PDF `sha256 7116221a689c32756064db60edc03514249b32b3c054b467bbd4903dd1245495`:

> ```
>  445| A proof for this fact can be easily obtained if one looks at Erd¨
>  446| os’ proof for a
>  447| weaker statement given in [Erd73, p. 53]. Since Erd¨
>  448| os didn’t explicitly write
>  449| down a proof for (9), we do it (we formulate the Theorem just for the case in
>  450| which we are interested).
> ```
> ```
>  465| Theorem 2 (Erd¨
>  466| os, [Erd79]) Let m, n ∈ N, n ≥ m. We have:
>  467| (10) ω
>  ...
>  478| for k −→ ∞.
> ```

O `(9)` de Xylouris (linhas 437-444) é a **igualdade assintótica** da p. 77, não a
desigualdade trivial que Erdős numera `(9)`. Os dois números coincidem e as duas coisas são
diferentes; registro para quem for citar por número — §7, anomalia C.

---

## 3. A lacuna 2 medida: a p. 77 sustenta `(10)`, e não apenas `(9)`

Esta é a lacuna 2 das Instruções §4. Ela é a única das quatro que **se decide por medição**, e
foi medida.

### 3.1 O que precisa ser verdade

`(10)` é sobre `C(nk, mk)` com `n, m` fixos e `k → ∞`. A p. 77 é sobre `C(N,K)` com
`K > N^{1−o(1)}`. Duas coisas têm de valer para `(10)` ser a p. 77 reescrita:

1. **a hipótese da p. 77 cobre o regime de `(10)`.** Com `N = nk`, `K = mk`, a razão `K/N =
   m/n` é constante, logo `K = (m/n)·N > N^{1−ε}` para todo `ε > 0` e `k` grande. **Cobre**;
2. **Stirling leva `log C(nk,mk)/log(nk)` a `c(n,m)·k/log k`**, com
   `c(n,m) = log(n^n/(m^m(n−m)^{n−m}))`. É isto que a §3.3 mede.

### 3.2 Ground truth primeiro — a verificação está na saída do programa

Programa novo, escrito para esta tarefa **fora do repositório** (a tarefa não altera arquivo
nenhum): `erdos_p77_to_10.c`, no scratchpad da sessão. Ele confere **três** tabelas conhecidas
antes de imprimir qualquer medição e aborta com `rc=1` se qualquer uma falhar.

Ambiente: MinGW-W64 `gcc.exe` 15.2.0 (x86_64-ucrt-posix-seh), `-O2`, single-thread,
Windows 11 Home 10.0.26200. Crivo ímpar-only por bits até `10⁸`. Comando:

    gcc -O2 -o erdos_p77_to_10 erdos_p77_to_10.c -lm
    ./erdos_p77_to_10 100000000

Tempo total `real 1,243 s`.

**Ground truth 1 — `π(x)` contra valor tabelado (saída literal):**

    pi(1000000) esperado=78498 obtido=78498  OK
    pi(10000000) esperado=664579 obtido=664579  OK

**Ground truth 2 — OEIS A023816, `Ω(C(2n,n))`, `n = 1..16` (saída literal):**

    obtido:  1,2,3,3,5,5,6,6,6,6,8,7,9,11,11,9
    esperado: 1,2,3,3,5,5,6,6,6,6,8,7,9,11,11,9
    OK

**Ground truth 3 — `ω(C(2n,n))` por MECANISMO INDEPENDENTE.** Este é meu, não de T-059: o
programa monta o inteiro exato `C(2n,n)` para `n = 1..10` e o fatora por divisão sucessiva —
sem usar Legendre em lugar nenhum — e compara com o `ω` que a maquinaria de Legendre produz.
Saída literal:

    n : C(2n,n)  omega_fatoracao  omega_legendre
     1:        2               1               1  OK
     2:        6               2               2  OK
     3:       20               2               2  OK
     4:       70               3               3  OK
     5:      252               3               3  OK
     6:      924               4               4  OK
     7:     3432               4               4  OK
     8:    12870               5               5  OK
     9:    48620               5               5  OK
    10:   184756               5               5  OK

**Regeneração independente da tabela de `T-059`:** a coluna `ω` do par `(n,m) = (2,1)` abaixo
reproduz **exatamente** os cinco valores de `ω(C(2n,n))` da tabela §3.3 de
`arquivos/research/tarefas/T-059/outbox/resultado.md` — `208, 1 539, 12 223, 101 456, 867 587`
— por programa diferente, escrito sem consultar o `.c` daquela tarefa (que não está no bundle).

### 3.3 A medição — quatro pares `(n,m)`, escada `k = 10³…10⁷`

Saída literal do programa. `ω` é contagem absoluta de primos distintos; `c(n,m)` é o
coeficiente **derivado** de Stirling, não escolhido de tabela — §6.

| `(n,m)` | `c(n,m)` predito | `k` | `ω(C(nk,mk))` | `log C/k` medido | `ω·log(nk)/log C` |
|---|---:|---:|---:|---:|---:|
| (2,1) | 1,386294 | 10³ | 208 | 1,382268 | 1,143764 |
| | | 10⁴ | 1 539 | 1,385777 | 1,099850 |
| | | 10⁵ | 12 223 | 1,386231 | 1,076262 |
| | | 10⁶ | 101 456 | 1,386287 | 1,061822 |
| | | 10⁷ | 867 587 | **1,386293** | 1,052102 |
| (5,2) | 3,365058 | 10³ | 442 | 3,360594 | 1,120218 |
| | | 10⁷ | 1 993 673 | **3,365057** | 1,050291 |
| (3,1) | 1,909543 | 10³ | 270 | 1,905372 | 1,134539 |
| | | 10⁷ | 1 169 555 | **1,909542** | 1,054488 |
| (10,3) | 6,108643 | 10³ | 742 | 6,103899 | 1,119624 |
| | | 10⁷ | 3 489 096 | **6,108642** | 1,052141 |

A escada intermediária dos três últimos pares está na saída completa do programa e segue o
mesmo padrão monótono; abrevio aqui e não a escondo.

**Desvio relativo `|log C/k − c(n,m)|/c(n,m)` em `k = 10⁷`**, recomputável das duas colunas:

| `(n,m)` | (2,1) | (5,2) | (3,1) | (10,3) |
|---|---:|---:|---:|---:|
| desvio relativo | 9,82·10⁻⁷ | 3,97·10⁻⁷ | 2,64·10⁻⁷ | 1,67·10⁻⁷ |

**Critério de sucesso pré-registrado (`< 10⁻⁴` nos quatro): atingido**, com folga de duas
ordens de grandeza.

**Leitura.** A coluna `log C/k` bate `c(n,m)` em **seis algarismos significativos** nos quatro
pares, com quatro constantes diferentes (1,39 / 3,37 / 1,91 / 6,11). A coluna
`ω·log(nk)/log C` — que é o enunciado **literal** da p. 77, com o `(1+o(1))` isolado — cai
monotonamente rumo a `1` nos quatro pares, e cai com o **mesmo perfil** nos quatro
(1,12 → 1,05). O `o(1)` é da ordem de `1/log(nk)`, o que explica a lentidão e não a contradiz.

**Conclusão da lacuna 2:** a p. 77 sustenta `(10)`, e não apenas o caso `(9)`. O passo que
separa as duas grafias é Stirling, ele é padrão, e está medido acima. **`(10)` é o enunciado
da p. 77 reescrito, não um enunciado novo.**

### 3.4 Cross-check contra os números que o próprio Xylouris publica

O extrato `XYL-0709-4676` §3.3, linhas 669-673, tabela `ω(C(k,k/2))/(k/log k) → 0.69…`.
Da minha coluna `(2,1)`, com `K = 2k`:

| `K` | `ω(C(K,K/2))` | `ω·log K/K` |
|---:|---:|---:|
| 2·10³ | 208 | 0,790494 |
| 2·10⁵ | 12 223 | 0,745974 |
| 2·10⁷ | 867 587 | 0,729261 |

Limite predito `log 2 = 0,693147`. A sequência é monótona decrescente rumo a ele, e a `2·10⁷`
está 5,2 % acima — compatível com o `0.69…` que o artigo tabela, e **não** um match exato,
porque a convergência é de ordem `1/log K`. Registro a distância, não a arredondo.

---

## 4. As outras três lacunas das Instruções §4

### 4.1 Lacuna 1 — "mentioned, sem prova escrita" satisfaz o padrão `OP-106`/`C-081`?

**Sim, e por uma razão mais forte do que a que T-059 pôde invocar — mas o padrão responde a
uma pergunta que não é a desta tarefa, e digo as duas coisas separadamente.**

O padrão `OP-106`/`C-081` é sobre **precedência**: um enunciado público anterior basta para
tirar um resultado da coluna "candidato a originalidade". `C-081` atravessou com **menos** do
que existe aqui — uma citação nomeada a Graham–Ringrose, sem que ninguém lesse Graham–Ringrose
(`arquivos/legacy/brain/REGISTRY.md` linha 130; `T-059` §2.1). Aqui a fonte primária foi
**baixada, hasheada e lida**, e o enunciado está na letra de Erdős. Precedência: fechada com
sobra.

**Mas esta tarefa não perguntou precedência — T-059 já fechou isso. Perguntou autoria.** E
para autoria "mentioned sem prova escrita" **não é neutro**: separa o autor do *enunciado* do
autor da *demonstração*. Os dois papéis existem e não são o mesmo. A leitura que sustento:

- **do enunciado**, Erdős é autor, e agora isso é verificável na fonte primária, não por
  citação de terceiro;
- **da demonstração da forma geral**, Erdős **não** é autor em `[Erd79]`, e quem diz isso
  primeiro é o próprio Xylouris (`Since Erdős didn't explicitly write down a proof for (9), we
  do it`). Escrever "teorema de Erdős (1979)" liso apaga a distinção que a própria fonte de
  terceiro fez questão de registrar;
- **da demonstração do caso central com a constante `2 log 2`**, `[Erd73]` traz uma, e ela é
  de Erdős — com a ressalva de faixa da §4.2.

### 4.2 Lacuna 4 e a faixa do Satz de 1973 — a divergência de paginação, arbitrada

**A paginação.** Xylouris cita `Arch. Math. 24, 1973, pp. 53-54` e remete a `[Erd73, p. 53]`;
o índice do Erdős Project e a paginação impressa no scan dizem `53-56`, quatro folhas
(extrato `ERD-1973-29` §2, e as quatro páginas transcritas nas §3, §4a e §4b).

**Arbitro assim: é imprecisão bibliográfica de Xylouris, sem carga sobre a atribuição, e a
razão é medível.** O que Xylouris usa de `[Erd73]` é o `Satz` e sua demonstração — e o `Satz`,
o enunciado `(1)`, o enunciado `(2)` e as duas demonstrações cabem **inteiramente** nas
páginas 53 e 54, que é o que o extrato §3 transcreve; `Damit ist (1) bewiesen` fecha na p. 53
e `womit auch (2) bewiesen ist` fecha na p. 54. As páginas 55 e 56 tratam de outra coisa
(comportamento de `V` para infinitos `n`, as funções `f₁`/`f₂`, e o Literaturverzeichnis).
`53-54` é, portanto, exatamente o **intervalo útil** para o uso que ele faz. Somado ao fato de
que título, periódico, volume, ano e página inicial conferem todos, **o artigo citado é este
artigo** — não há ambiguidade de identidade, que era o único risco que essa divergência podia
carregar. Não trato como irrelevante: registro como erro bibliográfico real na fonte de
terceiro, propagável por quem copie a referência (§12, proposta 3).

**A faixa do Satz — e aqui eu paro.** A reconstrução que o texto sugere é que `(1)` é cota
inferior para `n ≥ 2k` e `(2)` é a cota superior casada **no caso `n = 2k`**, o binomial
central. Três coisas apontam para isso: (i) a prosa `(1) ist in einem gewissen Sinne scharf`
introduz `(2)` como demonstração de agudez, que se faz no extremo da faixa; (ii) a
demonstração de `(2)` usa `< 4^k` (`k(i-n) t(k, n) < k < 4k` no OCR), e `C(n,k) < 4^k` exige
`n ≤ 2k`; (iii) a demonstração de `(1)` usa `(k)>4k/2k`, OCR de `C(2k,k) > 4^k/2k`, a cota
central padrão.

**Não sustento essa leitura como medição.** É reconstrução a partir de OCR corrompido — a
linha `(2) V(( k))logk` perdeu o argumento do binomial, que é justamente o símbolo em disputa.
O papel manda não forçar leitura de símbolo duvidoso, e não forço. **O teste que distingue:**
ler a imagem da folha 1-2 do PDF congelado (`ERD-1973-29-arch-math-24.pdf`, `sha256
2e725a8c…`), ou re-OCR com motor diferente. Registro como oportunidade (§12, proposta 2) e
**não ponho carga nenhuma da decisão da §1 sobre ela** — o componente 4 da tabela da §1 é
verdadeiro pela prosa alemã (`Satz`, `klog4/log k`, `scharf`, `bewiesen`) qualquer que seja a
faixa exata; só a especialização ao caso central `n = 2k` é que fica pendente.

---

## 5. Lacuna 3 — `ω` contra `Ω`, que é a lacuna principal, e continua aberta

Critério de aceitação 3 das Instruções: uma entrega que decidisse autoria sem dizer uma
palavra sobre as duas funções estaria incompleta por construção. Digo, e o que digo é
**negativo**.

**O medido, nas duas fontes primárias:**

- `[Erd73]` define seu símbolo na primeira linha do artigo (extrato §3, verbatim):
  `V(m) sei die Anzahl der verschiedenen Primfaktoren von m` — **verschiedenen = distintos**.
  O `V` do Satz é `ω`, sem multiplicidade;
- a **única** menção a multiplicidade em todo o artigo de 1973 é o parêntese
  `((10) bleibt sogar richtig wenn man die Primfaktoren mit Multiplizität zählt)`
  (extrato §4a, p. 55; extrato §5 medições 3 e 4: `grep -c -i -E "Vielfachheit|Multipliz"` = 1,
  na linha 127). Ela se aplica ao `(10)` **de 1973** — a afirmação de que `V(C(n,k)) < c_k`
  para infinitos `n` — e **não** ao Satz `(1)`/`(2)`. São enunciados diferentes;
- `[Erd79]` p. 77 usa o mesmo símbolo, e o extrato §5 medição 6 registra que o OCR não produz
  a letra grega em lugar nenhum (ora `v`, ora `V`), de modo que contagem por grafia não é
  confiável ali — classe de `OP-253`;
- Xylouris define `ω` no resumo, linha 9 do extrato `XYL`: `Let ω(l) = Σ_{p|l} 1` — distintos.

**Portanto, por documento, no limite exato da profundidade de leitura que a §9 declara — e
não além dela:**

- **`[Erd73]`, Arch. Math. 24** (§9 linha 5: `LIDO INTEGRALMENTE`, as 4 páginas 53-56, mais
  medição mecânica sobre o texto integral — `grep -c -i -E "Vielfachheit|Multipliz"` = 1, na
  linha 127, mostrada acima ser sobre o `(10)` de 1973 e não sobre o Satz): **enuncia para
  `ω` e não enuncia para `Ω`.** É a única das três em que a ausência é afirmada sobre o corpo
  inteiro, e é a única em que eu a afirmo;
- **`[Erd79]`, Acta Hungar. 33** (§9 linha 4: `LIDO`, p. 77 e p. 80 integrais — 2 de 10
  páginas): **a p. 77 enuncia para `ω`.** O corpo integral **não foi lido por mim**, e a
  contagem por grafia **não é confiável neste OCR** (extrato §5 medição 6, citada acima:
  o OCR não produz a letra grega em lugar nenhum). **Não afirmo ausência de `Ω`** nas
  páginas 71-76, 78 e 79: o que existe sobre elas é a classificação feita pelo montador
  (extrato §6), que não é leitura minha nem medição mecânica válida;
- **Xylouris 2007, arXiv:0709.4676** (§9 linha 6: `lido em trechos`, os quatro blocos do
  extrato §3): **os blocos lidos enunciam para `ω`.** O corpo integral **não foi lido por
  mim**, e o próprio extrato congelado, na §4, recusa-se explicitamente a sustentar
  conclusão sobre o artigo a partir dos blocos.

Em uma frase, e é a forma que o lastro sustenta: **nenhuma leitura minha encontrou `Ω`, e
duas das três não cobrem o corpo do documento.** O que eu sustento é **ausência medida** em
`[Erd73]` e **ausência não medida** — que não é ausência refutada, e também não é ausência
estabelecida — em `[Erd79]` e em Xylouris 2007. O item 7 de `C-093` é enunciado para `Ω`
(`arquivos/legacy/brain/propostas_arquivadas/P-012_.../PROPOSTA.md` linha 62; preprint da Rota
24 linha 192, `\Omega\binom{2n}{n}`).

**Na cadeia documentada, a ponte `ω → Ω` é do projeto: ela não aparece em `[Erd73]` `[LIDO — texto integral, pp. 53-56]` nem nas pp. 77 e 80 de `[Erd79]` `[LIDO — 2 de 10 páginas]`, e nas pp. 71-76, 78 e 79 de `[Erd79]`, não lidas, a autoria dela não foi medida.** Ela está construída e medida em
`arquivos/research/tarefas/T-059/outbox/resultado.md` §3.1-3.4 — lema de Kummer
`p^{v_p(C(2n,n))} ≤ 2n`, logo `Ω − ω ≤ (2+o(1))·π(√(2n)) = O(√n/log n) = o(n/log n)`, com
`(Ω−ω)/π(n)` medido caindo `5,357·10⁻²` → `1,008·10⁻⁴` de `n = 10³` a `10⁸`. **Eu não
reabro essa ponte e não a contesto** — ela não é objeto desta tarefa, e a medição de T-059
segue de pé. O que eu acrescento é de **procedência**, e é o ponto:

> A ponte é matemática padrão (Kummer, 1852), e **quem a escreveu na cadeia documentada de `C-093` foi `T-059`; ela não está em `[Erd73]` nem nas páginas lidas de `[Erd79]` e de Xylouris** `[LIDO — [Erd73] integral; [Erd79] pp. 77 e 80; Xylouris, os blocos do extrato §3]`, **e no corpo não lido desses dois a autoria não foi medida.** Logo, mesmo depois de T-080, o item 7 na grafia `Ω` **não** é
> atribuível a Erdős sem ressalva. O que é atribuível a Erdős é a forma `ω`.

Uma nota de tamanho, para calibrar quanto isso pesa: `Ω − ω = 581` contra `Ω = 7 579 835` em
`n = 10⁸` (tabela §3.3 de T-059). A diferença é irrelevante para o **valor** e decisiva para a
**atribuição** — são perguntas diferentes e a resposta é diferente em cada uma. Minha própria
execução tocou os dois lados dessa diferença sem contradição: em `k = 10⁷` meço `ω = 867 587`,
e a tabela de T-059 traz `Ω = 867 823` e `ω = 867 587` no mesmo ponto.

---

## 6. Controles — quais se aplicam e quais não

O papel §4 exige controles por classe de medição. Declaro explicitamente:

- **shuffle / jitter / sensibilidade a binning:** **não se aplicam.** Eles são exigidos para
  medição de **dependência** (informação mútua, correlação, R², qui-quadrado). Nada aqui mede
  dependência: a §3 mede uma identidade analítica determinística (`log C/k` contra uma
  constante derivada) e uma contagem exata (`ω` por Legendre). Não há ruído a embaralhar;
- **≥20 seeds:** **não se aplica.** Não há dado sintético, aleatório nem simulado. Todos os
  números da §3 são contagens exatas sobre inteiros determinados; a execução é reprodutível
  bit a bit pelo comando da §3.2;
- **constante numérica (papel §4, terceiro bloco):** **aplica-se, e foi satisfeito.** O papel
  proíbe comparar um valor medido contra tabela de constantes e escolher a mais próxima. Não é
  o caso: `c(n,m) = log(n^n/(m^m(n−m)^{n−m}))` é **derivada** de Stirling **antes** da medição
  (§3.1) e **prediz um valor diferente para cada par**. Variei os parâmetros como o papel
  manda — **quatro** pares `(n,m)` independentes, produzindo quatro constantes distintas
  (1,386294 / 3,365058 / 1,909543 / 6,108643), sobre **cinco** posições de escala cobrindo
  `k = 10³…10⁷`, quatro ordens de magnitude. Um match por proximidade não sobreviveria a isso:
  seria preciso que quatro constantes diferentes caíssem por acaso, cada uma na sua casa, a
  seis algarismos. Nenhuma variação moveu o resultado mais que `9,82·10⁻⁷` relativo.

---

## 7. Anomalias — reportadas antes de interpretadas

O papel §7 manda procurar ativamente e reportar antes de interpretar. Três achados.

### Anomalia A — a p. 77 diz "In a previous paper" e a bibliografia de 1979 não tem esse paper

**Esperado:** que `[Erd79]` resolvesse a própria referência, já que toda a atribuição de
Xylouris depende de ligar 1979 a 1973.
**Observado:** não resolve. O extrato `ERD-1979-23` §5 mede, com comando:
`grep -c -i -E 'Arch\.? *Math' 1979-23.txt` = **0**;
`grep -c -i -E 'Primfaktoren|Anzahl der Prim' 1979-23.txt` = **0**. A seção References da
p. 80 é prosa com quatro itens, **todos** do próprio Erdős, e **nenhum** é `Arch. Math. 24`.
**Por que é estranho:** significa que a identificação de "a previous paper" com `[Erd73]` é
**inferência de Xylouris**, feita de fora, e não afirmação de Erdős feita de dentro. Um elo da
cadeia que eu esperava encontrar carimbado não está carimbado.

**O teste que distingue, e o resultado dele.** Se a identificação for correta, os dois artigos
devem compartilhar conteúdo verificável, não só assunto. Compartilham, e é forte: `[Erd73]`
exibe a desigualdade trivial como

> `(3)       VI( k l)>log(( k ))/logn .`   (extrato `ERD-1973-29` §3, p. 53)

e `[Erd79]` exibe **a mesma desigualdade, na mesma forma**, como sua equação `(9)`:

> `(9)                   v                 > log   (k) I   log n .`   (extrato `ERD-1979-23` §3, p. 77)

`V(C(n,k)) > log(C(n,k))/log n` nos dois, com a mesma justificativa (`Bekanntlich gilt für
jedes p^α: p^α | C(n,k), p^α < n` em 1973; `Trivially` em 1979). **A identificação de Xylouris
é corroborada pelo texto das duas fontes primárias, independentemente da palavra dele.** Isso
não é bug e não é lacuna fatal — é uma referência que Erdős não escreveu e que o conteúdo
fecha. Registro porque quem auditar a cadeia vai bater nela.

### Anomalia B — o sinal do termo de segunda ordem não é o mesmo nos quatro pares

**Esperado:** que `ω·log k/k` se aproximasse de `c(n,m)` do mesmo lado nos quatro pares.
**Observado:** aproxima-se **de cima** em `(2,1)` (1,436813 → 1,398385, limite 1,386294) e
**de baixo** nos outros três — `(5,2)`: 3,053228 → 3,213421, limite 3,365058; `(3,1)`:
1,865094 → 1,885100, limite 1,909543; `(10,3)`: 5,125554 → 5,623758, limite 6,108643.
Todas as quatro sequências são monótonas rumo ao seu limite; o que difere é o lado.
**Por que é estranho:** o enunciado só promete `o(1)` e não promete sinal, então isto não
contradiz nada — mas uma assimetria limpa de sinal entre `(2,1)` e todo o resto pede
explicação, e a taxa também difere muito (a `k = 10⁷` o desvio relativo ao limite é 0,9 % em
`(2,1)` e 8,0 % em `(10,3)`).
**O teste que distingue bug de fenômeno:** o termo de segunda ordem é calculável — vem da
diferença entre `π(x)` e `x/log x` nos blocos de primos que a partição de `(10)` percorre.
Se for fenômeno, o sinal previsto pelo cálculo bate com os quatro sinais observados. Se for
artefato da minha normalização por `k/log k`, ele some ao normalizar por `π(k)` — e **não
some**: a coluna `ω/π(k)` da saída aproxima-se **de baixo** nos quatro, inclusive em `(2,1)`
(1,238095 → 1,305469). Ou seja, o lado depende do normalizador, o que aponta para fenômeno de
segunda ordem e não para erro de contagem. **Não interpreto além disso** e não uso nada disto
na decisão da §1. Encaminho como oportunidade (§12, proposta 4).

### Anomalia C — a numeração `(9)` colide entre as duas fontes, com sentidos diferentes

**Observado:** em `[Erd79]` p. 77, `(9)` é a **desigualdade trivial** `v > log C/log n`. Em
Xylouris, `(9)` é a **igualdade assintótica** (extrato `XYL` §3.2, linhas 437-444). Os dois
numeram `(9)` e os dois `(9)` são objetos diferentes — um é `>`, o outro é `=`.
**Por que importa:** qualquer citação futura da forma "a equação (9) de Erdős" é ambígua entre
as duas leituras, e a leitura errada troca uma cota trivial por uma assintótica não trivial.
Não é defeito de nenhuma das fontes — é colisão de numeração local. Registro para que a
anotação da §8 cite por **página e conteúdo**, nunca por número de equação.

---

## 8. Consequência: anotação, não promoção

Critério de aceitação 4 das Instruções, e papel §10. **`C-093` permanece 🟡. Não proponho
promoção e não promovo nada.** Quem atravessa a barra é o `revisor-integrador`, com as quatro
condições de `AGENTS.md` §2.5, e não é este documento.

A consequência correta é **trocar a anotação de procedência do item 7**, e a grafia que a
medição desta tarefa sustenta — nem mais nem menos — é:

> Item 7 (assintótica). Para `ω` (primos distintos), o enunciado é de **P. Erdős**, *Some
> unconventional problems in number theory*, Acta Math. Acad. Sci. Hungar. **33** (1979),
> 71-80, na p. 77, onde ele o afirma sem demonstração escrita ("It is easy to see"); a
> demonstração da forma geral é de **T. Xylouris**, arXiv:0709.4676 (2007), Teorema 2, que
> registra explicitamente a ausência da prova em Erdős. O caso central, com a constante
> `log 4 = 2 log 2`, é demonstrado em **P. Erdős**, *Über die Anzahl der Primfaktoren von
> (n k)*, Arch. Math. (Basel) **24** (1973), 53-56, Satz (1)/(2). **A passagem de `ω` para
> `Ω` (primos com multiplicidade), que é a grandeza deste item, não está em `[Erd73]`, lido
> integralmente, nem na p. 77 de `[Erd79]`; o corpo integral de `[Erd79]` não foi lido**: ela
> é o lema de Kummer, executado em `T-059` §3. Fontes primárias
> obtidas e lidas em 2026-08-20 (`T-080`); `sha256` dos PDFs em
> `research/tarefas/T-080/fontes-externas/`.

Duas coisas que essa grafia **não** diz, de propósito: não diz "teorema de Erdős (1979)" liso
(apaga a autoria da demonstração, que é de Xylouris, e a procedência da grandeza `Ω`, que na cadeia documentada é de T-059 — não está em `[Erd73]` `[LIDO — texto integral]` nem nas páginas lidas de `[Erd79]` `[LIDO — pp. 77 e 80]`, e nas não lidas não foi medida); e
não diz "fonte primária não verificada" (era o teto de T-059 e deixou de ser verdade hoje).

Não escrevo em `obsidian/` e não edito o preprint: nada nesta tarefa altera arquivo do
repositório. A anotação acima é **proposta** e vai pelo canal da §12.

---

## 9. A lista de repositórios consultados — critério de morte, metade 2

Critério de aceitação 2, e a metade do critério de morte que `OP-082` existe para proteger:
negativo sem rastro não vale, e **positivo sem rastro também não**. Reproduzo integralmente a
varredura congelada em `bundle/instrucoes.md` §1.1, executada **pelo montador (`agente-3`) em
2026-08-20, entre 09:50 e 10:05 (America/São_Paulo), por `curl`**, e classifico a profundidade
de leitura de cada linha. **Eu não executei busca nenhuma: meu papel proíbe rede** (papel §1 e
Instruções §1 item 1), e por isso a varredura vem congelada.

| # | repositório ou URL | data | termo de busca, verbatim | desfecho | profundidade da minha leitura |
|--:|---|---|---|---|---|
| 1 | The Erdős Project — `https://users.renyi.hu/~p_erdos/Erdos.html` | 2026-08-20 | índice completo por `curl -sS -m 40 -A "Mozilla/5.0"` | HTTP **200**, 472.113 B, 1.229 links `href` | **não lido** — só o resultado das linhas 2-3 chega a mim |
| 2 | idem, busca dentro do índice | 2026-08-20 | `grep -i primfaktoren` sobre o índice quebrado por `sed 's/<li >/(quebra)<li >/g'` | **1** entrada: `1973-29`, `Arch. Math. (Basel) 24 (1973), 53--56, MR 47 #8422; Zentralblatt 251.10010` | **lido como resultado transcrito** |
| 3 | idem | 2026-08-20 | mesma técnica com `unconventional` | **5** entradas; **três** de 1979 com título idêntico — `1979-21` (Astérisque 61, 73-82), `1979-22` (Math. Mag. 52, 67-70), `1979-23` (Acta Hungar. 33, 71-80, MR 80b:10001; Zbl 393.10046). **Só a terceira é a citada por Xylouris** | **lido como resultado transcrito** |
| 4 | `https://users.renyi.hu/~p_erdos/1979-23.pdf` | 2026-08-20 | download direto | HTTP **200**, 1.486.185 B, `application/pdf`, 10 páginas, `sha256 a4703a10…` | **LIDO** — p. 77 e p. 80 integrais, via extrato congelado |
| 5 | `https://users.renyi.hu/~p_erdos/1973-29.pdf` | 2026-08-20 | download direto | HTTP **200**, 353.186 B, `application/pdf`, 4 páginas, `sha256 2e725a8c…` | **LIDO INTEGRALMENTE** — as 4 páginas (53-56), via extrato congelado |
| 6 | `https://arxiv.org/pdf/0709.4676` e a mesma URL com sufixo `v1` | 2026-08-20 | download direto da fonte de terceiro que faz a atribuição | HTTP **200**, 184.671 B nas duas, **byte a byte idênticas** (`sha256 7116221a…`); confere com o extrato congelado por `T-079` | **lido em trechos** — os quatro blocos de `XYL-0709-4676-extrato.md` §3 |
| 7 | zbMATH — `https://zbmath.org/?q=an:0393.10046` e `an:0251.10010` | 2026-08-20 | conferência cruzada dos números Zentralblatt lidos no índice | **BLOQUEADO**: HTTP **403**, corpo é desafio interativo de bot do Cloudflare. **Não consultado, e o desafio não foi contornado** | **não consultado** |
| 8 | EuDML — `https://eudml.org/search/page` com `q=sc.general="Some unconventional problems in number theory"` | 2026-08-20 | título exato | **BLOQUEADO**: HTTP **403**, 168 B | **não consultado** |

**Vias nomeadas na `tarefa.md` e NÃO tentadas**, com o motivo declarado pelo montador:

| via | por que não foi tentada |
|---|---|
| biblioteca institucional | nenhuma credencial disponível ao agente |
| Collected Papers de Erdős (impressos) | não acessíveis; as vias 1-6 já entregaram os dois artigos integrais |

**Alguma delas ainda era necessária?** As Instruções §1.1 pedem que eu diga. **Não, para o
objetivo desta tarefa** — os dois artigos foram obtidos integrais e em texto, e a decisão da
§1 foi tomada sobre eles. **Sim, para dois pontos residuais, e nomeio quais:** (i) a faixa do
Satz de 1973 (§4.2), que precisa da **imagem** e não de credencial — o PDF congelado basta,
não a biblioteca; (ii) a conferência **externa** de identidade dos scans, que era o papel das
linhas 7 e 8 e que ficou sem substituto. Nenhuma das duas exige biblioteca institucional.

**Nenhum ramo do critério de morte disparou.** O critério é `sem PDF de nenhum dos dois` **E**
`sem lista de repositórios`. Os dois PDFs foram obtidos com HTTP 200 e estão congelados com
`sha256` em `research/tarefas/T-080/fontes-externas/` — primeiro ramo negado com folga, e é a
primeira vez em toda a cadeia `T-054 → T-059 → T-080` que a fonte primária é efetivamente
lida. A lista está acima com data, termo e desfecho, incluindo as duas linhas bloqueadas e as
duas vias não tentadas — segundo ramo negado.

### 9.1 O portão de precedência interno

Reproduzo o que o montador mediu (Instruções §2), com o comando, rodado em 2026-08-20 na raiz
do repositório:

    grep -n -o -E 'Erd.{0,2}s|Xylouris|Arch.{0,3}Math|Acta Math|0709.4676|unconventional' legacy/brain/.research/RETRACTIONS.md legacy/brain/.research/STATE.md legacy/brain/REGISTRY.md

| livro-razão | ocorrências | onde |
|---|--:|---|
| `legacy/brain/.research/RETRACTIONS.md` | **0** | — |
| `legacy/brain/.research/STATE.md` | **0** | — |
| `legacy/brain/REGISTRY.md` | **1** | linha 210, `Erdos` — linha do claim `C-100` (grafo de coprimalidade, Erdős 1962), **outro assunto** |

O tema não toca claim retratado e não toca claim confirmado. **Confirmo por leitura própria**
que a linha de `C-093` (`arquivos/legacy/brain/REGISTRY.md` linha 208) não contém nenhuma das
grafias: ela cita a constante e a auditoria P-012, não a atribuição.

---

## 10. Limitações — o que esta entrega não sustenta

Critério de aceitação 6, e as quatro que as Instruções nomeiam, mais as minhas.

1. **OCR corrompe fórmula nos dois extratos** (§2 de cada um). Toda fórmula citada aqui é
   reconstrução a partir de camada de OCR sobre digitalização, **não** texto nativo. O que eu
   carrego para a decisão da §1 vem de **prosa legível** — `It is easy to see that`, `Satz`,
   `scharf`, `bewiesen`, `verschiedenen`, `Multiplizität` — e não de símbolo empilhado. Onde a
   fórmula era decisiva e duvidosa, eu **parei**: §4.2;
2. **a autenticação dos scans é apenas interna** (Instruções §1.2): cabeçalhos, paginação
   impressa, dedicatória, datas de recebimento e endereços institucionais conferem dentro do
   próprio PDF. A conferência **externa** — zbMATH `an:0393.10046` e `an:0251.10010`, EuDML —
   foi tentada e devolveu **HTTP 403** nas duas (§9, linhas 7 e 8). **Não afirmo que os PDFs
   do Erdős Project foram cotejados contra catálogo independente**, porque não foram;
3. **o portão de precedência mede símbolo, não forma** (`OP-247`, Instruções §2.1). A varredura
   da §9.1 **não** prova que nenhum documento do repositório enuncia esta atribuição com outra
   notação;
4. **páginas 71-76, 78 e 79 de `[Erd79]` não foram transcritas** (extrato `ERD-1979-23` §6).
   Elas foram lidas na extração integral pelo montador, que as classificou como sem relação com
   o assunto. **Eu não as li.** Se alguma delas contiver a demonstração que a p. 77 omite, a
   §4.1 muda — e essa é a única página não lida que poderia mover a decisão. Nomeio o risco em
   vez de assumir que não existe;
5. **a faixa exata do Satz de 1973 fica pendente** (§4.2). O componente 4 da tabela da §1 vale
   pela prosa; a especialização ao caso central `n = 2k` é reconstrução e está declarada como
   tal;
6. **o `o(1)` é lento e eu não o extrapolo.** Em `k = 10⁷` a razão da p. 77 ainda está 5,2 %
   acima de 1 e a de `(10,3)` está 8,0 % abaixo do limite. A §3 **não** demonstra a assintótica
   — ela testa se a redução por Stirling é a que a p. 77 pede, e essa parte bate a seis
   algarismos. Convergência lenta é compatível com o enunciado e **não é evidência a favor
   dele**;
7. **não reabri a ponte `ω → Ω` de `T-059`** (§5). Uso o resultado dela como está e digo de
   quem ele é; não o auditei, e um defeito lá se propagaria para a §8;
8. **estado `passou` não é hipótese provada.** Nada aqui é claim confirmado; `C-093` sai 🟡.

---

## 11. Fora de escopo

- verificar se `1979-21` (Astérisque 61) ou `1979-22` (Math. Mag. 52) — os dois **homônimos**
  de 1979 que a §9 linha 3 registra — contêm o mesmo enunciado. Xylouris cita `Acta Math.
  Acad. Sc. Hung.`, que é `1979-23`, e é esse que foi lido. Os outros dois não foram abertos;
- auditar a derivação do preprint da Rota 24 (linhas 192-200), que prova o item 7 por partição
  de intervalos. Esta tarefa decide **procedência**, não corretude da prova interna;
- qualquer edição em `T-079`. As Instruções §3 pedem explicitamente que eu não toque, e não
  toquei. Se a leitura (c) muda o texto da ressalva que `T-079` escreve, isso vai pelo canal
  da §12 — proposta 1.

---

## 12. Propostas

Quatro, escritas em `outbox/propostas.md` pelo canal do papel §9.5. **Não as confirmo** — quem
cria é o revisor. Resumo: (1) anotação de procedência do item 7 com a grafia da §8, e o efeito
dela sobre a ressalva que `T-079` está escrevendo; (2) resolver a faixa do Satz de 1973 pela
imagem do PDF congelado, não pelo OCR (§4.2); (3) registrar o erro bibliográfico `53-54`
contra `53-56` na referência `[Erd73]` de Xylouris (§4.2); (4) o sinal do termo de segunda
ordem da anomalia B (§7).

---

## 13. Rodada 2 — o reescopo do evento 000010, e o que exatamente mudou

Esta seção é da **rodada 2** e foi escrita por `agente-2`. As §§0-12 acima são a execução da
rodada 1, por `agente-1`; **nenhuma medição, tabela, `sha256`, comando ou conclusão delas foi
alterada nesta rodada**, com a única exceção nomeada abaixo. Eu não reli fonte externa, não
rodei experimento, não fiz busca e não tratei os achados 2 a 5 de `RC-T-080`.

**O que mudou, e é só isto.** O reescopo vinculante do evento 000010 manda corrigir somente o
achado 1, `bloqueante`, de `RC-T-080`: a §5 afirmava, em negrito, ausência de `Ω` sobre o
**texto inteiro** de três documentos, enquanto a profundidade de leitura que a própria entrega
declara na §9 (linhas 4, 5 e 6) cobre o corpo integral de **um** deles. A frase

> "os três documentos da cadeia — 1973, 1979 e 2007 — enunciam para `ω`. **Nenhum dos três
> enuncia para `Ω`.**"

foi substituída pela forma **por documento**, que recua cada afirmação ao lastro que a §9
declara para ela: `[Erd73]` com corpo integral lido mais medição mecânica sobre o texto todo;
`[Erd79]` com a p. 77 enunciando para `ω`, corpo integral não lido pelo executor e contagem por
grafia não confiável neste OCR; Xylouris 2007 com os blocos lidos enunciando para `ω` e corpo
integral não lido. **Ausência medida** em um, **ausência não medida** nos outros dois.

**O comando local que verifica que a frase forte residual saiu.** *Parágrafo reescrito na
rodada 3 (`agente-4`, sob `OP-397`; ver §14); a forma da rodada 2 está no histórico git deste
arquivo e na cópia congelada do bundle da rodada 3.* A rodada 2 publicou um `grep` sobre o
arquivo inteiro, rodado antes de esta §13 ser anexada; como a §13 cita a frase removida e o
próprio comando, a reexecução verbatim sobre o arquivo entregue devolvia 2 linhas com `exit=0`
e o contra-controle devolvia 3, não "nenhuma linha" e 0 (medição do achado 2 do parecer de
mérito da rodada 2). A forma abaixo mede só o objeto da verificação — as §§0-12 —, cortando o
arquivo no cabeçalho da §13, de modo que a citação e o comando desta seção não entram na busca:

    awk '/^## 13\./{exit} {print}' outbox/resultado.md | grep -n -E "os três documentos da cadeia|Nenhum dos.{0,10}três enuncia"

**Saída sobre o arquivo final da rodada 3: nenhuma linha, `grep` com `exit=1`.** Contra-controle
`awk '/^## 13\./{exit} {print}' outbox/resultado.md | grep -c "Nenhum dos"` devolve **0**.
Controle de que o corte não esvazia a busca: no mesmo recorte, `grep -c "^## 12\."` devolve
**1** e `grep -c "^## 13\."` devolve **0** — o recorte contém as §§0-12 e para exatamente na
§13. Os três foram reexecutados verbatim, da pasta `research/tarefas/T-080/`, depois da última
edição deste arquivo na rodada 3.

**O que foi preservado por instrução explícita, e conferi que está intacto:** a §8 inteira
(cuja grafia diz "não está em nenhuma das **duas fontes primárias**", que o parecer declara
sustentada por `[Erd73]` mais a p. 77) e o componente 5 da tabela da §1 ("**NÃO, em nenhum dos
dois**"). O parecer registra, no *Alcance* do achado 1, que a extensão indevida estava na frase
da §5 e **não é herdada rio abaixo**; consertada aquela frase, nada mais muda. É o que fiz.

*Nota da rodada 3 (`agente-4`):* o parágrafo acima descreve o arquivo da rodada 2. O parecer de
mérito da rodada 2 mediu que, depois do recuo da §5, a §8 e o componente 5 da §1 passaram a
afirmar ausência de `Ω` sem marcador sobre `[Erd79]`, apontando para uma §5 que a recusa; as
duas passagens foram recuadas na rodada 3 sob `OP-396`, e o que mudou está na §14.

**O que esta rodada não decide.** Não julgo nem resolvo `RC-T-080` — o parecer é bloqueante, é
de `agente-3`, e o executor não resolve o próprio parecer. **Solicito a resolução de `RC-T-080`
pelo fluxo**, pelo ator que tiver a ordem de julgamento: o achado 1 está endereçado por recuo
de texto, como o próprio parecer propôs ("é uma frase, não um experimento"), e os achados 2 a 5
seguem abertos e fora do escopo desta rodada por instrução vinculante. `OP-278` carrega o mesmo
achado 1 e é a rota pela qual ele volta à fila, se quem julgar entender que o recuo não basta.

**Estado de execução desta rodada: `passou`** — no sentido estrito do papel §8: a edição
pré-registrada pelo reescopo foi feita e verificada por comando local. Não é hipótese provada,
não promove nada, e `C-093` continua 🟡.

---

## 14. Rodada 3 — o reescopo do evento 000018, e o que exatamente mudou

Esta seção é da **rodada 3** e foi escrita por `agente-4`, sobre o bundle
`bundle:33574442-2448-4787-a226-46b2d25325f5`, montado e assinado pelo mesmo ator. O escopo
vinculante é o motivo do evento 000018 (`agente-2`, diretor): `OP-396` e `OP-397`, e só elas.
Não reli fonte externa, não rodei experimento, não fiz busca fora do bundle e não alterei
medição, tabela, `sha256` nem conclusão das §§0-12 além das passagens nomeadas abaixo.

**O que mudou, e é só isto.**

1. **§1, componente 5** (`OP-396`): a célula que dizia ausência de `Ω` "em nenhum dos dois"
   passou a dizer **NÃO em `[Erd73]`** com o marcador `[LIDO — texto integral, pp. 53-56]` e
   **não medido em `[Erd79]`** com o marcador `[LIDO — p. 77 e p. 80, 2 de 10 páginas; pp.
   71-76, 78 e 79 não lidas]`. A coluna *onde, exatamente* continua apontando para a §5, agora
   para o que a §5 de fato sustenta: ausência **medida** em `[Erd73]`, **não medida** em
   `[Erd79]`.
2. **§1, parágrafo "Portanto, em uma frase"** (`OP-396`, extensão declarada): repetia a mesma
   afirmação da célula, sem marcador, na mesma seção. Não está nomeado no motivo do evento
   000018, que cita a célula; recuei pela mesma regra, porque deixar a frase intacta manteria na
   §1 exatamente a afirmação que o conserto retira da tabela. Se quem julgar entender que isto
   excede o escopo, a forma anterior está na cópia congelada do bundle.
3. **§8, grafia da anotação** (`OP-396`): a frase sobre a passagem `ω → Ω` passou à forma que
   o parecer de mérito da rodada 2 propôs como menor conserto — não está em `[Erd73]`, lido
   integralmente, nem na p. 77 de `[Erd79]`; o corpo integral de `[Erd79]` não foi lido. A
   frase seguinte, que atribui a ponte a `T-059` §3, não mudou.
4. **§13, parágrafo da verificação mecânica** (`OP-397`): o comando passou a cortar o arquivo
   no cabeçalho da §13 antes do `grep`, e a saída publicada é a da reexecução sobre o arquivo
   final. Não apaguei a verificação (critério de morte de `OP-397`); o parágrafo diz por que a
   forma anterior não reproduzia.
5. **§13, nota** apensa ao parágrafo que declarava a §8 e o componente 5 "intactos": registro
   histórico da rodada 2 não se reescreve, então ganhou nota datada em vez de edição.
6. **front matter**: `atualizado_em` passou a 2026-09-25.

**O que não mudou, de propósito.** A afirmação sobre `[Erd73]` não foi enfraquecida: ali a
ausência é medida (corpo integral lido, e a medição mecânica da §5 fica como está). Os achados
3 e 4 do parecer de mérito da rodada 2 (a atribuição do parecer da rodada 1 a `agente-3` na
§13, e o `ator: agente-1` singular do front matter) são `menor` e ficam fora do escopo
vinculante do evento 000018; não os toquei. `OP-278` não pede nova edição, pelo mesmo evento.

**Verificação de `OP-396` — por leitura, que é o que o critério de morte dela pede.** Reli, no
arquivo final, a célula do componente 5, o parágrafo "Portanto, em uma frase" da §1 e a frase
`ω → Ω` da §8: nas três, a afirmação sobre `[Erd79]` vem com a profundidade ao lado ("p. 77",
"corpo integral não foi lido", "não medido"), e a afirmação sobre `[Erd73]` continua forte
com "lido integralmente". Complemento mecânico, escopado às §§0-12 pelo mesmo corte da §13,
para que esta seção não case consigo mesma:

    awk '/^## 13\./{exit} {print}' outbox/resultado.md | grep -c -E "NÃO, em nenhum dos dois|não está em nenhum dos dois|não está em nenhuma das duas"

devolve **0** sobre o arquivo final. Controle positivo da mesma receita, sobre a cópia
congelada que antecede esta rodada:

    awk '/^## 13\./{exit} {print}' bundle/arquivos/research/tarefas/T-080/outbox/resultado.md | grep -c -E "NÃO, em nenhum dos dois|não está em nenhum dos dois|não está em nenhuma das duas"

devolve **3** — as linhas 63, 68 e 517 da cópia congelada: a célula do componente 5, o parágrafo "Portanto, em uma frase" e a frase da §8. A mesma receita encontra a forma antiga onde ela existia, então o zero acima
não é cegueira do instrumento. (A forma antiga da §8 quebra linha entre "nenhuma das duas" e
"fontes primárias", por isso o padrão para no meio.) Os comandos desta seção e o da §13 foram
reexecutados verbatim, da pasta `research/tarefas/T-080/`, depois da última edição deste
arquivo.

**O que esta rodada não decide.** Não julgo nem resolvo parecer, e não promovo nada: `C-093`
continua 🟡 e a grafia da §8 continua **proposta**. Quem julga se o recuo basta é o
`revisor-critico` da próxima etapa.

**A estrutura abstrata deste resultado se aplica a outra frente?** Sim, e já está registrada:
verificação publicada dentro da seção que cita a própria string procurada não reproduz no
artefato final — vale para qualquer rodada de conserto textual, e é `OP-397`. Não abro
oportunidade nova.

**Estado de execução desta rodada: `passou`** — no sentido estrito do papel §8: as duas
edições pré-registradas pelo reescopo foram feitas e verificadas no arquivo final. Não é
hipótese provada e não promove nada.

---

## 15. Rodada 4 — o reescopo do evento 000026, e o que exatamente mudou

Esta seção é da **rodada 4** e foi escrita por `agente-6`, sobre o bundle
`bundle:7f36c491-1ecc-4b09-80cf-b54ab2a7572b`, montado e assinado pelo mesmo ator. O escopo
vinculante é o motivo do evento 000026 (`agente-5`, diretor): o achado 1 de `RC-T-080-r3` /
`OP-797` (quatro passagens e a receita de verificação) e a reconferência dos consertos de
`OP-278` e `OP-396`; opcional, o achado 2 de `RC-T-080-r3`. Não reli fonte externa, não rodei
experimento, não fiz busca fora do bundle e não alterei medição, tabela, `sha256` nem conclusão
das §§0-12 além das passagens nomeadas abaixo.

**O que mudou, e é só isto.** `diff` cópia congelada × final, da pasta `research/tarefas/T-080/`
(`diff bundle/arquivos/research/tarefas/T-080/outbox/resultado.md outbox/resultado.md`): hunks
`12c12`, `60c60`, `70,71c70,71`, `397c397`, `404,405c404`, `526c525` e o acréscimo desta §15.

1. **front matter** (`12c12`): `atualizado_em` passou a 2026-10-08.
2. **§1, componente 2** (`60c60`, opcional, achado 2 de `RC-T-080-r3`): ao lado do "NÃO", o
   marcador `[LIDO — p. 77; testemunho de Xylouris 2007, extrato §3.2 l. 447-449, transcrito na
   §2.1; pp. 71-76, 78 e 79 não lidas]`. Nada mais na célula mudou.
3. **§1, "Portanto, em uma frase"** (`70,71c70,71`, `OP-797` passagem 1): saiu o trecho final
   que atribuía a ponte ao projeto e a negava a Erdős, que a frase anterior do mesmo parágrafo
   recusa; a grandeza continua repousando, **na cadeia documentada**, na ponte de Kummer de
   `T-059`, e a autoria dessa ponte é declarada medida só nas páginas lidas, com o marcador na
   mesma frase.
4. **§5, negrito** (`397c397`, passagem 2): a frase curta em negrito que dava a ponte ao projeto
   e a negava a Erdős virou "na cadeia documentada, a ponte é do projeto: não aparece em
   `[Erd73]` `[LIDO — texto integral]` nem nas pp. 77 e 80 de `[Erd79]` `[LIDO — 2 de 10
   páginas]`, e nas pp. 71-76, 78 e 79, não lidas, a autoria dela não foi medida".
5. **§5, citação em destaque** (`404,405c404`, passagem 3): a frase que dizia quem escreveu a
   ponte "nesta cadeia" e a negava a Erdős e a Xylouris virou "quem a escreveu na cadeia
   documentada de `C-093` foi `T-059`; ela não está em `[Erd73]` nem nas páginas lidas de
   `[Erd79]` e de Xylouris", com marcador, "e no corpo não lido desses dois a autoria não foi
   medida". As duas frases seguintes (o item 7 na grafia `Ω` não é atribuível a Erdős sem
   ressalva; o atribuível é a forma `ω`) não mudaram: a ressalva é necessária com ou sem a
   leitura das páginas restantes.
6. **§8, comentário da grafia** (`526c525`, passagem 4): o parêntese que dava a grandeza `Ω` a
   T-059 sem escopo virou "a procedência da grandeza `Ω`, que na cadeia documentada é de T-059 —
   não está em `[Erd73]` `[LIDO — texto integral]` nem nas páginas lidas de `[Erd79]` `[LIDO —
   pp. 77 e 80]`, e nas não lidas não foi medida". A **grafia proposta da anotação** (o bloco
   citado da §8) não mudou: `RC-T-080-r3` a declara correta.

As formas anteriores das quatro passagens estão na cópia congelada do bundle e em
`RC-T-080-r3`; não as repito aqui por extenso para que esta seção não reintroduza a grafia que
as receitas abaixo procuram (lição de `OP-397`) — as receitas, de todo modo, cortam no
cabeçalho da §13.

**O que não mudou, de propósito.** A ausência em `[Erd73]` continua afirmada como **medida**,
sem recuo: célula do componente 5 (`NÃO em [Erd73]` com `[LIDO — texto integral, pp. 53-56]`,
linha 63), §1 linha 68 ("lido integralmente"), §5 linhas 374-378 ("é a única em que eu a
afirmo") e as passagens novas dos itens 4 a 6, que a repetem com marcador. As §§13 e 14 são
registro datado das rodadas 2 e 3 e não foram editadas. A primeira pessoa da §5 ("não foi lido
por mim") é da rodada 1 e fica fora do escopo.

**Verificação do item (1), por leitura, que é o que o critério de morte de `OP-797` pede.**
Reli no arquivo final as quatro passagens (linhas 70-71, 397, 404 e 525 do final): nas
quatro, a afirmação sobre quem escreveu a ponte vem escopada à "cadeia documentada" e
acompanhada, **na mesma frase**, de marcador `[LIDO — ...]` e de "não foi medida" para o corpo
não lido.

**Verificação do item (2) — a receita de `OP-797`, verbatim, com o `tr` que junta linhas:**

    awk '/^## 13\./{exit} {print}' outbox/resultado.md | tr '\n' ' ' | grep -o -i -E ".{0,80}(não de Erd|não Erd|que é de T-059).{0,80}"

Sobre o arquivo final: **nenhum trecho**, `grep` com `exit=1`. Controle positivo, a mesma
receita sobre `bundle/arquivos/research/tarefas/T-080/outbox/resultado.md`: **4 trechos** — as
passagens de 70-71 (que quebra linha no meio da negação e só é achada por causa do `tr`), 397,
404-405 e 526 da cópia congelada.

**Esse zero sozinho não basta, e digo por quê:** a receita de `OP-797` ainda busca grafia — a
negação com as três formas do padrão. Uma reescrita que trocasse a grafia sem escopar a
proposição também a zeraria, que é a anatomia exata que `RC-T-080-r3` mediu na rodada 3. Por
isso publico uma segunda verificação, **por proposição**,
`outbox/codigo/verificar-ponte-por-proposicao.js`: corta no cabeçalho da §13, junta as linhas
(tirando o `> ` de citação), quebra em frases e seleciona **toda** frase que fala da ponte
(`ponte`, `ω → Ω`, a grandeza `Ω`, a passagem de `ω` para `Ω`) **e** de um agente (`Erd`,
`Xylouris`, `T-059`, `projeto`), informando se a mesma frase traz marcador de profundidade
(`LIDO`, `páginas lidas`, `não lid`, `não foi lid`, `não (foi) medid`).

    node outbox/codigo/verificar-ponte-por-proposicao.js bundle/arquivos/research/tarefas/T-080/outbox/resultado.md
    node outbox/codigo/verificar-ponte-por-proposicao.js outbox/resultado.md

| arquivo | frases selecionadas | sem marcador |
|---|--:|--:|
| cópia congelada (controle positivo) | 7 | 5 |
| final | 7 | 2 |

Na cópia congelada, as 5 sem marcador são as passagens 2, 3 e 4 de `OP-797` e duas frases que
não negam autoria (abaixo). A passagem 1 aparece dentro de uma "frase" longa que começa na
tabela da §1: sem ponto final entre a tabela e o parágrafo, ela herda os marcadores da célula do
componente 5 e a ferramenta a conta como marcada — **limite do recorte por frase, declarado**. A
passagem 1 é coberta pela receita de `OP-797` acima (que a reencontra na cópia congelada) e pela
leitura. No final, as 2 frases sem marcador são, lidas uma a uma:

- §5: "**Eu não reabro essa ponte e não a contesto** — ela não é objeto desta tarefa, e a
  medição de T-059 segue de pé." — declara escopo, não nega autoria a ninguém;
- §10 item 7: "**não reabri a ponte `ω → Ω` de `T-059`** (§5)." — idem; "de `T-059`" nomeia
  onde a ponte foi medida.

Nenhuma das duas afirma que Erdős ou Xylouris não escreveram a passagem. Logo, por leitura das
frases que a ferramenta seleciona, **zero** frases das §§0-12 negam a ponte a Erdős ou a
Xylouris sem marcador na mesma frase. A ferramenta seleciona por tema e agente e não decide
sozinha se uma frase nega autoria: o veredito é a leitura das frases que ela devolve, e as que
ela devolve sem marcador estão todas listadas acima.

**Verificação do item (3) — os consertos anteriores, reexecutados sobre o arquivo final.**

- `OP-397` (§13): o comando da §13, verbatim, devolve **nenhuma linha**, `exit=1`;
  contra-controle de contagem da §13 no recorte = **0**; controles do corte no recorte: §12
  encontrada **1** vez, §13 **0** vezes; no arquivo inteiro, cabeçalho da §13 **1** vez. Segue de
  pé.
- `OP-396` (§14): a receita escopada da §14 devolve **0** sobre o final. Por leitura, a célula do
  componente 5 (linha 63) e a grafia da §8 (bloco citado, linhas 511-522) continuam com o
  marcador por documento e não foram tocadas nesta rodada (nenhum hunk do `diff` cai nelas).
  Segue de pé.
- `OP-278` (§5 recuada à profundidade de leitura): por leitura, a §5 afirma ausência de `Ω` só
  sobre `[Erd73]` (linhas 374-378) e declara que não afirma ausência para as pp. 71-76, 78 e 79
  de `[Erd79]` e que o corpo integral de Xylouris não foi lido; o único hunk desta rodada dentro
  da §5 é o da passagem 2 (linha 397), que recua, não amplia. Segue de pé. Dois registros sobre
  o critério de morte de `OP-278`, sem ação minha: (a) a cláusula da medição mecânica em
  `xyl.txt` não tem correspondente nas §§0-12 (`awk '/^## 13\./{exit} {print}' outbox/resultado.md | grep -c "xyl.txt"` = **0**, GNU grep 3.0; controle positivo pelo mesmo caminho, `grep -c "Xylouris"` no mesmo recorte = **25**; o recorte exclui as §§13-15, que citam o nome);
  como a §5 não afirma ausência sobre Xylouris, a medição não sustentaria nada ali, `xyl.txt` não
  está no bundle desta rodada, e `RC-T-080` foi resolvido sem ela; (b) a cláusula "falha se o
  conserto recuar a §8 ou o componente 5" foi superada pela aceitação de `OP-396` na rodada 3,
  que recuou exatamente essas duas passagens.

Todos os comandos desta seção foram reexecutados verbatim, da pasta `research/tarefas/T-080/`,
depois da última edição deste arquivo.

**O que esta rodada não decide.** Não julgo nem resolvo parecer, e não promovo nada: `C-093`
continua 🟡 e a grafia da §8 continua **proposta**. Quem julga se o recuo basta é o
`revisor-critico` da próxima etapa.

**A estrutura abstrata deste resultado se aplica a outra frente?** Sim, e já está registrada:
verificação de conserto construída a partir das strings do achado anterior mede a grafia, não
a proposição (`OP-797`, segunda parte; classe de `OP-397`). A forma que esta rodada usa —
selecionar por tema e agente, ler cada frase devolvida, com controle positivo na cópia
anterior — vale para qualquer rodada de conserto textual. O custo de testar em outra frente é
reescrever os dois padrões (tema, agente); o risco de falsa analogia é tratar a ferramenta como
juiz, quando ela só seleciona. Não abro oportunidade nova.

**Estado de execução desta rodada: `passou`** — no sentido estrito do papel §8: as quatro
passagens pré-registradas pelo reescopo foram escopadas e verificadas no arquivo final, por
leitura e por duas receitas com controle positivo. Não é hipótese provada e não promove nada.
