---
id: PREC-C093-item7-xylouris-2007
tipo_documento: avaliacao.auditoria
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: OP-119
alvo_entidade: C-093
escopo_do_alvo: item 7 de C-093, e dentro dele as duas metades do enunciado. Esta entidade nao se pronuncia sobre C-093 como claim, nem sobre os itens 1-6, nem sobre a Rota 22
fonte_avaliada: arXiv:0709.4676 (Xylouris, 2007), Teorema 2 — PDF sha256 7116221a689c32756064db60edc03514249b32b3c054b467bbd4903dd1245495
origem: T-079; procedencia decidida em T-059; fonte externa congelada em XYL-0709-4676-extrato (T-079)
ator: agente-3
tipo_enunciado: afirmacao_precedencia
estado_epistemico: apoiado
rigor: R1
originalidade: conhecida
originalidade_objeto: a metade assintotica do item 7 de C-093 (lim Omega(C(2n,n))/pi(n) = 2ln2). O campo NAO classifica esta entidade, NAO classifica C-093 como claim e NAO classifica os itens 1-6
modo_sustentacao:
  - referencia_primaria
  - referencia_secundaria
  - argumento_teorico
  - evidencia_computacional
relacoes:
  cita:
    - research/tarefas/T-079/bundle/arquivos/research/tarefas/T-079/fontes-externas/XYL-0709-4676-extrato.md
    - research/tarefas/T-079/bundle/arquivos/research/tarefas/T-059/outbox/resultado.md
    - research/tarefas/T-079/bundle/arquivos/research/tarefas/T-054/outbox/resultado.md
    - research/tarefas/T-079/bundle/arquivos/legacy/brain/REGISTRY.md
    - research/tarefas/T-079/bundle/arquivos/legacy/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/PROPOSTA.md
  deriva_de:
    - research/tarefas/T-079/bundle/arquivos/research/tarefas/T-059/outbox/resultado.md
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# Procedência — o item 7 de `C-093` é teorema conhecido nas suas duas metades

Esta entidade é o **par de procedência** de `research/evidencias/externas/MED-C093-omega-central-2ln2.md`.
Aquela decidiu o **valor** do item 7 (`2·ln2`, e não `3/2`) e deixou a procedência
explicitamente em aberto. Verbatim, `MED-C093-omega-central-2ln2.md` §6:

> **Não decidido aqui:** se o valor `2ln2` é achado do projeto ou literatura conhecida. A
> grandeza `Ω(C(2n,n))` é estudada; a atribuição do item 7 precisa da mesma varredura de
> precedência que `OP-105`/`OP-106` fizeram para `C-081`. Fica para a tarefa derivada.

Esta entidade registra o que a tarefa derivada encontrou. Ela **transcreve** uma decisão já
tomada em `T-059`; não a redecide.

## 1. O enunciado-alvo

`P-012_kummer_carries_fatoracao_bipartida/PROPOSTA.md` linha 62, verbatim
(`research/tarefas/T-079/bundle/arquivos/legacy/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/PROPOSTA.md:62`):

>   7. **Soma de Valorações Centrais:** A soma de valorações acumuladas no centro escala exatamente como $2\ln 2 \cdot \pi(n)$ no limite.

O item 7 **não é um enunciado, são dois**, e a separação é de `T-054` §6.1, não desta
entidade.

| metade do item 7 | procedência | onde foi decidida |
|---|---|---|
| a identidade exata `Ω(C(2n,n)) = Σ_{p≤2n} (2s_p(n) − s_p(2n))/(p−1)` | **conhecida** — Legendre aplicado duas vezes | `T-054` §6.1 |
| a assintótica `lim Ω(C(2n,n))/π(n) = 2ln2` | **conhecida** — Xylouris (2007) Teorema 2, mais a ponte `ω → Ω` | `T-059` §2 e §3 |

### 1.1 A metade identidade — `T-054` §6.1

Verbatim, `research/tarefas/T-079/bundle/arquivos/research/tarefas/T-054/outbox/resultado.md:308`:

> - **(a) a identidade exata** `Ω(C(2n,n)) = Σ_{p≤2n} (2s_p(n) − s_p(2n))/(p−1)`. Isto é
>   **Legendre aplicado duas vezes** — a própria Rota 22 §3.1 e a Rota 24 linha 200 assim a
>   derivam, e o `REGISTRY` linha 208 já rotula os itens 3–4 como "Legendre [conhecidos]". A
>   identidade do item 7 é o **mesmo teorema conhecido** dos itens 3–4, num ponto particular
>   (`k = n`). Ela não é candidata a originalidade, e isso eu decido pelo bundle;

E, logo abaixo (`:313`), o que ficou aberto e que esta entidade fecha:

> - **(b) a assintótica** `lim = 2ln2`. **Esta**, e só esta, é o que resta como candidata.

## 2. A metade assintótica — a fonte, e a cadeia de custódia dela

### 2.1 A fonte, citável sem este bundle

| campo | valor |
|---|---|
| artigo | Triantafyllos Xylouris, *Binomial Coefficients and the Distribution of the Primes* |
| identificador | arXiv:0709.4676 [math.NT], v1 |
| submetido em | 28 de setembro de 2007 |
| URL baixada | `https://arxiv.org/pdf/0709.4676` |
| data do download | 2026-08-20 (`curl -sS -A "Mozilla/5.0"`, HTTP 200) |
| bytes do PDF | 184.671 |
| **sha256 do PDF** | `7116221a689c32756064db60edc03514249b32b3c054b467bbd4903dd1245495` |
| extração | `pdftotext -raw -enc UTF-8` (poppler) |
| bytes do texto extraído | 26.649 |
| licença declarada pelo arXiv | `assumed-1991-2003` |

Comandos que produziram a cadeia, verbatim do extrato:

    curl -sS -A "Mozilla/5.0" -o xyl.pdf https://arxiv.org/pdf/0709.4676
    sha256sum xyl.pdf
    pdftotext -raw -enc UTF-8 xyl.pdf xyl.txt

**Estes seis campos são o ponto.** Quem ler esta entidade fora de `research/tarefas/T-079/`
baixa a mesma URL, computa o mesmo digest, roda a mesma extração e reencontra os trechos da
§2.2 pelos números de linha. Nenhum passo depende do bundle. Essa reprodutibilidade é o que
`OP-265` mediu como ausente em `T-059`, e é a razão de esta seção existir.

**O PDF integral não está no repositório, e isso é decisão de licença, não descuido.**
`assumed-1991-2003` autoriza o arXiv a distribuir e não autoriza terceiro a redistribuir;
copiar os 26.649 caracteres do texto extraído seria redistribuição integral. O PDF está
declarado na tabela de Exclusões do manifesto de montagem de `T-079`, com o motivo e com o
sha256 acima.

### 2.2 O que a fonte diz, verbatim

Os blocos abaixo são copiados de
`research/tarefas/T-079/bundle/arquivos/research/tarefas/T-079/fontes-externas/XYL-0709-4676-extrato.md`
§3, que por sua vez os copiou mecanicamente de `xyl.txt` com o número de linha da extração à
esquerda. Os artefatos do `pdftotext -raw` — fórmula quebrada em várias linhas, `Erd¨`
seguido de `os` na linha seguinte, ligadura `ﬃ` — são do extrator e estão preservados:
reflow é reescrita, e reescrita não é verbatim.

**O enunciado do Teorema 2 — linhas 465-478 da extração:**

```
 465| Theorem 2 (Erd¨
 466| os, [Erd79]) Let m, n ∈ N, n ≥ m. We have:
 467| (10) ω
 468| nk
 469| mk
 470| = log
 471| nn
 472| mm(n − m)n−m
 473| k
 474| log k
 475| + o
 476| k
 477| log k
 478| for k −→ ∞.
```

Com `n = 2`, `m = 1` o coeficiente é `log(2²/(1¹·1¹)) = 2 log 2`, e `C(2k,k)` é o binomial
central.

**O caso `m=1, n=2` é nomeado pelo próprio artigo, com a constante escrita por extenso —
linhas 451-464:**

```
 451| Before we proceed with the proof, note the interesting fact that it is com-
 452| paratively diﬃcult to show that ω((2n)!) = 2n
 453| log 2n
 454| + o( n
 455| log n
 456| ) (Prime Number
 457| Theorem), but much easier to show e.g. ω((2n)!
 458| n!n!
 459| ) = 2 log 2 n
 460| log n
 461| + o( n
 462| log n
 463| ) (The-
 464| orem 2).
```

**O artigo escreve a demonstração — linhas 445-450:**

```
 445| A proof for this fact can be easily obtained if one looks at Erd¨
 446| os’ proof for a
 447| weaker statement given in [Erd73, p. 53]. Since Erd¨
 448| os didn’t explicitly write
 449| down a proof for (9), we do it (we formulate the Theorem just for the case in
 450| which we are interested).
```

**A função do enunciado é `ω` — primos distintos, definida no resumo, linhas 9-11:**

```
   9| Let ω(l) =
  10| p|l
  11| 1 and m, n ∈ N, n ≥ m. We calculate a formula
```

**As duas referências de Erdős, na seção de referências — linhas 1580-1589:**

```
1580| [Erd73] Erd¨
1581| os P., ¨
1582| Uber die Anzahl der Primfaktoren von n
1583| k
1584| , Arch. Math. 24,
1585| 1973, pp. 53-54
1586| [Erd79] Erd¨
1587| os P., Some unconventional problems in number theory, Acta Math.
1588| Acad. Sc. Hung., t. 33, 1979, p. 71-80 (the theorem referred to in the text is on page
1589| 77 bottom)
```

**O que isto estabelece:** existe documento público datado de 28/set/2007 que **enuncia** a
assintótica e **escreve a demonstração** dela. Para a pergunta de procedência — *é publicado
ou é candidato a originalidade?* — isso é suficiente: precedência exige um enunciado público
anterior, não exige alcançar o ancestral mais fundo.

## 3. A ponte `ω → Ω`, e por que ela é necessária

**Sem esta seção a citação da §2 não alcança o item 7, e ler "coberto por Xylouris" sozinho
seria erro de leitura.** O Teorema 2 é enunciado para `ω`, que conta primos **distintos** (o
próprio resumo o define assim, linha 9 da extração). O item 7 fala de `Ω`, que conta primos
**com multiplicidade**. São grandezas diferentes, e fechar a lacuna entre elas é trabalho de
`T-059` §3 — não do artigo, e não desta entidade.

A ponte, na forma que fecha a lacuna:

    Ω(C(2n,n)) − ω(C(2n,n)) = O(√n / log n)

### 3.1 De onde ela sai

Por Kummer (1852), `v_p(C(2n,n))` é o número de carries ao somar `n + n` na base `p`. Daí o
lema, verbatim de
`research/tarefas/T-079/bundle/arquivos/research/tarefas/T-059/outbox/resultado.md:134`:

> **Lema.** `p^{v_p(C(2n,n))} ≤ 2n` para todo primo `p`. Em particular,
> `v_p ≥ 2 ⟹ p² ≤ 2n ⟹ p ≤ √(2n)`.

A diferença é exatamente a soma dos excessos de valoração (mesmo arquivo, `:144`):

    Ω(C(2n,n)) − ω(C(2n,n)) = Σ_{p ≤ 2n, v_p ≥ 1} (v_p − 1)

Pelo Lema todo termo não nulo tem `p ≤ √(2n)`; majorando `v_p ≤ log_p(2n)` e usando
`Σ_{p ≤ x} 1/ln p ~ x/ln²x` (TNP com somação parcial) sai a cota, e daí (mesmo arquivo,
`:155`):

> **Portanto `Ω − ω = O(√n/log n) = o(n/log n)`**, e mais fortemente
> `(Ω − ω)/π(n) = O(1/√n) → 0`.

Como `Ω ≥ ω` sempre e a diferença é `o(n/log n)`, os dois enunciados são **equivalentes
nesta precisão**: não sobra lacuna técnica entre a citação e o item 7. Somando ao Teorema 2 e
usando `π(n) = n/log n + O(n/log²n)`, o resultado é `lim Ω(C(2n,n))/π(n) = 2 ln 2`, que é
literalmente o item 7.

### 3.2 A ponte foi medida, não só derivada

`T-059` §3.3 mediu os dois lados em seis pontos até `n = 10⁸`, com programa que confere
tabela conhecida **antes** de imprimir medição (`π(10⁶)`, `π(10⁷)`, `π(10⁸)` contra valor
tabelado; OEIS A023816 nos 16 primeiros termos) e que aborta com `rc=1` se qualquer
verificação falhar ou se Legendre e Kummer divergirem em qualquer primo.

| `n` | `Ω(C(2n,n))` | `ω(C(2n,n))` | `Ω − ω` | `π(n)` | `(Ω−ω)/π(n)` |
|---:|---:|---:|---:|---:|---:|
| 10³ | 217 | 208 | 9 | 168 | 5,357·10⁻² |
| 10⁴ | 1 563 | 1 539 | 24 | 1 229 | 1,953·10⁻² |
| 10⁵ | 12 271 | 12 223 | 48 | 9 592 | 5,004·10⁻³ |
| 10⁶ | 101 545 | 101 456 | 89 | 78 498 | 1,134·10⁻³ |
| 10⁷ | 867 823 | 867 587 | 236 | 664 579 | 3,551·10⁻⁴ |
| 10⁸ | 7 579 835 | 7 579 254 | 581 | 5 761 455 | 1,008·10⁻⁴ |

Fonte de todos os números: `omega_vs_bigomega.c`, comando
`gcc -O2 -o omega_vs_bigomega omega_vs_bigomega.c -lm && ./omega_vs_bigomega 100000000`,
1,284 s, registrado em `T-059` §3.3 e §10. `Ω`, `ω`, `Ω − ω` e `π(n)` são **contagens
absolutas**; `(Ω−ω)/π(n)` é **razão adimensional**, recomputável das outras colunas com os
mesmos algarismos. A coluna `Ω` reproduz exatamente os seis valores da tabela §3 de
`MED-C093-omega-central-2ln2.md`, por programa diferente.

`(Ω−ω)/π(n)` cai **2,7 ordens de magnitude** no intervalo medido. A ponte é folgada por um
fator `√n`: o erro que ela introduz é de ordem `√n/log n` e o termo principal é de ordem
`n/log n`.

## 4. A atribuição a Erdős — o que se pode afirmar hoje

**A forma correta da anotação, e ela anda sempre junto da atribuição:**

> **atribuído a Erdős ([Erd79]) por Xylouris (2007); fonte primária não verificada**

O que está estabelecido é **precedência** — documento público de 2007 com enunciado e
demonstração escrita. O que **não** está estabelecido é **autoria**. A cadeia tem três elos e
só o terceiro foi lido:

| elo | documento | lido? |
|---|---|---|
| 1 | Erdős, *Über die Anzahl der Primfaktoren von (n k)*, Arch. Math. **24** (1973), 53–54 | **não** |
| 2 | Erdős, *Some unconventional problems in number theory*, Acta Math. Acad. Sci. Hungar. **33** (1979), 71–80, teorema na p. 77 | **não** |
| 3 | Xylouris, arXiv:0709.4676 (2007), Teorema 2 | **sim** — pelo montador de `T-079`, congelado no extrato com sha256 |

**Ninguém nesta cadeia leu os artigos de Erdős** — nem `T-059`, nem o montador de `T-079`,
nem o executor desta tarefa. O que existe é a citação de terceiro nomeada que a §2.2
congela.

**`T-080` foi criada exatamente para fechar esta pergunta:** obter e ler as duas fontes
primárias de Erdős, ou registrar o negativo com rastro. Esta entidade é o que se pode
afirmar **hoje**; ela não fecha a questão de autoria, e "teorema de Erdős" liso — com ou sem
ano — não é leitura autorizada por ela.

## 5. O portão de precedência interno

Rodado em 2026-08-20 na raiz do repositório pelo montador de `T-079`, sobre os três
livros-razão, com regex de distância cobrindo `2 ln 2` em qualquer grafia, `1,386`,
`Xylouris`, `0709.4676` e `Erdos` com as três acentuações. Saída completa, duas linhas:

    legacy/brain/REGISTRY.md:208:2·ln2
    legacy/brain/REGISTRY.md:210:Erdős

| livro-razão | ocorrências |
|---|--:|
| `legacy/brain/REGISTRY.md` | 2 (linhas 208 e 210) |
| `legacy/brain/.research/RETRACTIONS.md` | 0 |
| `legacy/brain/.research/STATE.md` | 0 |

A linha 208 é a linha do próprio `C-093`. A linha 210 é `C-100` (limite espectral da
coprimalidade) e cita "Erdős 1962" sobre grafo de coprimalidade: **outro objeto**, sem
relação com o item 7.

**A busca por lista de grafias foi deliberadamente não usada.** `OP-074`, `OP-093`, `OP-149`
e `OP-253` mediram, cada uma, a mesma falha: lista literal de termos não alcança a grafia
real (`2·ln2`, com ponto médio U+00B7). Em `T-059` a lista de 17 grafias leu **zero** onde a
regex de distância lê 1.

O portão existe para tarefa que afirma **novidade**, e esta afirma o contrário. É reportado
por completude, não porque decida algo aqui.

## 6. O que esta entidade NÃO faz

**Ela não move `C-093`.** `C-093` é 🟡 antes desta entidade e é 🟡 depois dela. Escrever uma
entidade sobre um claim não promove, não rebaixa e não reclassifica o claim. Esta entidade
**não** afirma que `C-093` deva mudar de estado e **não** propõe que mude. A barra de
promoção é `AGENTS.md` §2.5 e quem a atravessa é o `revisor-integrador`.

**O que ela diz é sobre o item 7, não sobre o claim.** `C-093` agrega sete itens.
`REGISTRY.md` linha 208, verbatim
(`research/tarefas/T-079/bundle/arquivos/legacy/brain/REGISTRY.md:208`), já registra a
auditoria P-012 e a ação que dela decorre:

> **Auditoria P-012 (atribuição):** itens 1–2 = **Teorema de Kummer (1852)**, 3–4 = Legendre [conhecidos]; só 5–7 candidatos a originalidade real (ex.: 7 ~ 2·ln2·π(n)). Citar `[Teorema conhecido]` no preprint

O item 7 deixa de estar entre os candidatos daquela lista. **Anotar `[Teorema conhecido]` no
preprint é proposta, não ato**, e não é ato desta entidade.

**Ela não diz nada sobre os itens 5 e 6.** Eles continuam onde a auditoria P-012 os deixou.
Também não diz nada sobre a Rota 22, cuja metade assintótica (`lim = 3/2`) já foi medida como
falsa em `MED-C093-omega-central-2ln2.md`.

**Ela não é o valor.** O valor `2·ln2` é de `MED-C093-omega-central-2ln2.md`; esta é a
procedência. Nenhum número do item 7 muda aqui.

## 7. Classificação — a justificativa de cada eixo

Os eixos abaixo são leitura do executor, com os vocabulários de
`research/taxonomia/enunciados.md`, `estados.md` e `relacoes.md` como única fonte de valores.

| campo | valor | por quê |
|---|---|---|
| `tipo_enunciado` | `afirmacao_precedencia` | `enunciados.md`: *"afirmação verificável sobre anterioridade"*. É literalmente o que a entidade afirma, e a verificabilidade é a §2.1 |
| `estado_epistemico` | `apoiado` | há fonte pública hasheada (§2.1) mais ponte derivada e medida (§3), e **nenhuma medição feita nesta tarefa** — ela é documental. Ver a divergência declarada abaixo |
| `rigor` | `R1` | `estados.md`: *"teste exploratório com ground truth quando aplicável"*. O ground truth aplicável a uma afirmação de procedência é a reprodutibilidade da fonte (URL + sha256 + números de linha), e ela está na §2.1. Não é `R2` porque nenhuma segunda fonte independente corrobora a atribuição; não é `R3` porque nada foi reproduzido em escopo por caminho independente **dentro desta tarefa** |
| `originalidade` | `conhecida` | as duas metades do item 7 têm enunciado público anterior: Legendre (§1.1) e Xylouris 2007 (§2.2). `originalidade_aprovada` é **proibido** — `estados.md`, verbatim: *"Somente decisão humana autorizada após busca de precedência pode registrar `originalidade_aprovada`. Busca sem resultado não prova originalidade."* — e seria de todo modo a direção contrária |

O campo `originalidade_objeto` do front matter existe porque o vocabulário não diz se
`originalidade` classifica o **documento** ou o **enunciado de que ele trata**. Aqui é o
segundo, e o campo diz isso por escrito para que nenhum leitor futuro precise adivinhar.
Registrei a ambiguidade em `outbox/propostas.md`.

`modo_sustentacao`, decomposto item a item como `relacoes.md` exige:

- `referencia_primaria` — para a **precedência**, Xylouris (2007) é a fonte primária: é o
  documento que enuncia e demonstra, não quem relata que alguém enunciou;
- `referencia_secundaria` — para a **autoria**, o mesmo artigo é fonte secundária: ele
  *relata* a atribuição a Erdős citando `[Erd79]`, e é por isso que a §4 não pode ir além da
  ressalva;
- `argumento_teorico` — a ponte da §3.1, que é derivação (Kummer + TNP com somação parcial),
  não demonstração formal. `relacoes.md` reserva `demonstracao_formal` a prova formal, e esta
  não é;
- `evidencia_computacional` — a medição de seis pontos da §3.2.

**Divergência declarada, porque suprimi-la seria pior que registrá-la.** Um revisor pode
sustentar `confirmado_no_escopo` em vez de `apoiado`, restringindo o escopo à metade `ω`:
para *ela* a fonte hasheada estabelece existência, data, enunciado e demonstração escrita, e
o escopo seria explícito. Escolhi o valor mais conservador porque o enunciado desta entidade
é sobre o **item 7 inteiro**, que só é alcançado pela ponte da §3 — derivada e medida, não
demonstrada formalmente — e porque `estado_epistemico` não deve subir num documento que não
mediu nada. A decisão é do `revisor-critico`, não minha.

## 8. Limitações

1. **A autoria não está verificada.** Elos [Erd73] e [Erd79] não foram lidos por ninguém
   nesta cadeia. Está estabelecida a **precedência**, não a **autoria**. `T-080` existe para
   isso;
2. **Xylouris (2007) é preprint arXiv v1.** Nenhuma verificação de publicação em periódico
   revisado por pares foi feita. Para precedência isso basta; para citar como "publicado em
   X", não;
3. **Ninguém nesta cadeia leu os artigos de Erdős** — nem `T-059`, nem o montador de `T-079`,
   nem o executor desta tarefa. É o item 1 dito do lado das pessoas, e está repetido de
   propósito;
4. **O portão de precedência interno mede símbolo, não forma** (`OP-179`, `OP-247`). A
   varredura da §5 **não** prova que nenhum documento do repositório enuncia esta assintótica
   com outra notação;
5. **O executor desta tarefa não rodou o `pdftotext` nem baixou o PDF.** O papel proíbe rede.
   Os blocos da §2.2 chegam como cópia do extrato congelado; o que sustenta a cadeia é o
   sha256 do PDF, reproduzível por terceiro, não uma leitura minha do artigo;
6. **A ponte da §3.1 usa `Σ_{p≤x} 1/ln p ~ x/ln²x`**, que é TNP com somação parcial, não
   demonstrada em `T-059`. A §3.2 confere numericamente a **conclusão** em seis pontos, não o
   passo intermediário;
7. **A medição da §3.2 vai a `n = 10⁸`.** Nada aqui afirma comportamento além dessa escala:
   a conclusão assintótica vem do Teorema 2 mais a ponte, e a medição é conferência, não
   prova;
8. **Esta entidade não reabre o mérito de `T-059`.** Ela transcreve. Se a leitura de `T-059`
   estiver errada, esta entidade herda o erro — e o eixo que a apanharia é o parecer de
   mérito sobre `T-059`, não este documento.

## 9. Proveniência e reprodução

**Da fonte externa** (independe deste repositório):

    curl -sS -A "Mozilla/5.0" -o xyl.pdf https://arxiv.org/pdf/0709.4676
    sha256sum xyl.pdf      # 7116221a689c32756064db60edc03514249b32b3c054b467bbd4903dd1245495
    pdftotext -raw -enc UTF-8 xyl.pdf xyl.txt

Os blocos da §2.2 estão em `xyl.txt` nas linhas citadas. O PDF tem 184.671 bytes e o texto
extraído 26.649.

**Da cadeia interna** — os documentos que esta entidade transcreve, todos com sha256 em
`research/tarefas/T-079/bundle/prova-contexto.md`:

| documento | papel nesta entidade |
|---|---|
| `research/tarefas/T-079/bundle/arquivos/research/tarefas/T-079/fontes-externas/XYL-0709-4676-extrato.md` | a fonte congelada; §2.1 e §2.2 |
| `research/tarefas/T-079/bundle/arquivos/research/tarefas/T-059/outbox/resultado.md` | a decisão de procedência; §2, §3, §4 |
| `research/tarefas/T-079/bundle/arquivos/research/tarefas/T-054/outbox/resultado.md` | a metade identidade; §1.1 |
| `research/tarefas/T-079/bundle/arquivos/legacy/brain/REGISTRY.md` | linha 208, o item 7 e a ação P-012; §6 |
| `research/tarefas/T-079/bundle/arquivos/legacy/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/PROPOSTA.md` | linha 62, o item 7 como escrito; §1 |

**Conferência de integridade rodada pelo executor** antes de escrever, na raiz do
repositório, comparando os 47 registros da tabela de `bundle/prova-contexto.md` contra os
arquivos de `bundle/arquivos/` (sha256 e bytes):

    node -e "<sha256 de cada linha da tabela x arquivo correspondente>"
    # 47 linhas; 46 arquivos conferem em sha256 E bytes; 0 divergentes
    # 1 linha sem arquivo: o registro de Exclusoes do PDF integral, que por licenca nao entra

**A medição da §3.2** é de `T-059`, não desta tarefa:
`gcc -O2 -o omega_vs_bigomega omega_vs_bigomega.c -lm && ./omega_vs_bigomega 100000000`,
1,284 s, MinGW-W64 gcc 15.2.0 (x86_64-ucrt-posix-seh), `-O2`, single-thread, Windows 11.
