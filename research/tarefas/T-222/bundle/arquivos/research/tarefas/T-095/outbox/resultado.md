---
id: RES-T-095
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-095
ator: agente-1
lab: LAB-SATO-TATE-VERTICAL-CLIQUES
bundle_id: bundle:743a4829-7ee4-4630-89ef-67ba1f31da2a
criado_em: 2026-08-21
atualizado_em: 2026-08-24
---

# RES-T-095 — o falsificador do ansatz de Jacobi, executado neste repositório

**Estado de execução: `passou`.** No sentido do §8 do papel, e só nesse: a execução
satisfez o critério pré-registrado. Não é hipótese provada nem claim confirmado. Não
promovo nada, não classifico nada, e a barra de `AGENTS.md` §2.5 é de outro ator.

**Rigor alcançado: R2.** Medição própria, exata, reproduzível por terceiro a partir do
código e dos dados nesta outbox. Não R3: não há prova formal aqui, só contagem exata e
álgebra linear exata.

---

## 1. Uma frase

Contei `c_3..c_6(P_p)` nos **39 primos `p ≡ 1 mod 4` com `p ≤ 409`** por três métodos
independentes: os sistemas ajustados fecham em `k=3` e `k=4` e são inconsistentes em `k=5`
e `k=6`, mas o ramo (d) pré-registrado **descarta as duas candidatas que fecharam**, porque
ambas continuam valendo em `q` não-primo. Assim, esta execução não valida o desfecho de
OP-107, embora a contagem de excesso reproduza **exatamente** 22 e 13 sobre 38 primos. Os
controles mostram ainda que a inconsistência em `k=5` já estava contida em `C-075` e não é
informação nova sobre `c_5`.

---

## 2. Pré-registro — escrito e gravado antes de rodar qualquer contagem

Esta seção foi redigida antes da primeira execução de `codigo-contagem.cpp`. Nada nela foi
ajustado depois de ver número. As seções 3–7 são medição; a seção 9 é leitura.

### 2.1 Hipótese

- **Hipótese.** Se, para `p ≡ 1 mod 4` com `p = a²+b²`, a quantidade `c_k(P_p)/(p(p−1))`
  for polinômio em `(p, a)`, então existe um vetor de coeficientes racionais que satisfaz
  **todas** as equações simultaneamente na faixa medida, porque o mecanismo proposto é que a
  expansão de caracteres de `c_k` feche sobre o único invariante quadrático
  `J(χ,χ) = a + bi` da soma de Jacobi.
- **Predição.** Montando o sistema sobredeterminado `A x = y`, uma linha por primo e uma
  coluna por monômio, e resolvendo em aritmética racional exata: `k=3` e `k=4` consistentes;
  `k=5` e `k=6` inconsistentes se OP-107 estiver certa.
- **Critério de sucesso** (do ansatz, não da tarefa): apoiado no nível `k` se o sistema for
  consistente **e** a solução reproduzir os `c_k` medidos com resíduo exatamente zero.
- **Critério de morte:** os quatro ramos da `tarefa.md`, com veredito na seção 8.
- **Rigor pretendido:** R2.

### 2.2 Convenção de sinal de `a` — declarada antes do ajuste

`p = a² + b²`, com **`a` ímpar**, **`b` par**, e **o sinal de `a` fixado por `a ≡ 1 (mod 4)`**.
Como `a` é ímpar, exatamente um de `+a`, `−a` satisfaz isso: `a` é um inteiro **com sinal**
univocamente determinado. `b ≥ 0`, mas **nenhum monômio da base usa `b`** — `b² = p − a²` é
redundante e potência ímpar de `b` não é invariante.

O preprint congelado usa `a > 0`. As duas convenções coincidem em `a²` e diferem em potência
ímpar de `a`. Escolhi `a ≡ 1 mod 4` porque é a normalização que faz de `a` a parte real
canônica de `J(χ,χ)`, e porque monômio de grau ímpar em `a` só é bem definido com `a` com
sinal — com `a > 0` eles mediriam `|a|`, que não é a quantidade aritmética.

### 2.3 Base de monômios — declarada antes do ajuste

A base sai de contagem de graus, não de tentativa e erro. `c_k(P_p) ~ C(p,k)·2^−C(k,2)`,
logo `c_k/(p(p−1)) ~ p^(k−2)`. Como `a = O(√p)`, atribuo **peso 1 a `p` e peso ½ a `a`** e
tomo todos os monômios de peso `≤ k−2`:

> `B_k = { p^i · a^j : i ≥ 0, j ≥ 0, 2i + j ≤ 2(k−2) }`, com `|B_k| = (k−1)²`.

| k | `2(k−2)` | monômios `|B_k|` |
|---|---|---|
| 3 | 2 | 4 |
| 4 | 4 | 9 |
| 5 | 6 | 16 |
| 6 | 8 | 25 |

**Conferência da própria base, feita antes de rodar:** as duas formas fechadas conhecidas
têm de caber nela. `c_3/(p(p−1)) = (p−5)/48` usa `{1, p}` ⊂ `B_3`.
`c_4/(p(p−1)) = [(p−9)² − 4b²]/1536 = [p² − 22p + 81 + 4a²]/1536` usa `{1, p, p², a²}` ⊂ `B_4`.
Ambas cabem. Se não coubessem, uma falha do ajuste seria escolha minha e não do objeto.

### 2.4 Método de contagem e o seu controle

Três implementações da **mesma** quantidade, para que o portão de instrumento não dependa
de uma só:

| | redução | o que assume |
|---|---|---|
| **M0** | nenhuma; enumera no grafo inteiro | nada |
| **M1** | `c_k = (p/k)·K_{k−1}(N(0))` | só `x ↦ x+t` é automorfismo |
| **M2** | `c_k = [p(p−1)/4]·K_{k−2}(N(0)∩N(1))/C(k,2)` | também `x ↦ s·x`, `s ∈ QR` |

**Declarado antes: `M2` não pode servir de portão para `c_3`.** Por construção ele devolve
`c_3 = [p(p−1)/4]·|N(0)∩N(1)|/3`; conferir isso contra `p(p−1)(p−5)/48` só testaria
`|N(0)∩N(1)| = (p−5)/4`. O portão do passo 2 é lido em **M0 e M1**, que não embutem essa
estrutura. Registro isto para não me conferir com o próprio espelho.

---

## 3. Faixa alcançada e custo — por `k`

**Faixa alcançada: todo `p ≡ 1 mod 4` com `p ≤ 409`. São 39 primos, para `k = 3, 4, 5 e 6`,
os quatro pelos três métodos.** Isto é o alvo do passo 3 da tarefa, não o mínimo: o mínimo
exigido (`p ≤ 200`, 21 primos) está contido e reportado à parte, porque a seção 6 mostra que
**parar nele teria produzido a conclusão oposta em `k=6`**.

O custo é do método M0 (direto), que é o mais caro dos três e o que não assume nada. Tempo de
parede por primo, medido pelo próprio binário (coluna `ms` de `dados-contagens.csv`),
`g++ 15.2.0 -O2`, 12 threads, os 39 primos em paralelo:

| primo | M0 (ms) | | primo | M0 (ms) |
|---|---|---|---|---|
| 97 | 3,0 | | 313 | 1 041,5 |
| 197 | 102,1 | | 353 | 2 087,6 |
| 257 | 406,3 | | 397 | 5 108,6 |
| 293 | 798,3 | | **409** | **5 836,8** |

**Corrida inteira: 6,706 s de parede** (`time ./contagem 409 409`), 39 primos, 4 níveis, 3
métodos. `c_6` é o gargalo, como a tarefa antecipa, mas não foi o limite: a faixa parou em
409 porque é a faixa que o relatório externo declara, não por orçamento. Não houve devolução
por orçamento — a falha formal prevista na `tarefa.md` (não alcançar os 21 primos `p ≤ 200`)
não ocorreu.

---

## 4. Portão de instrumento — passo 2, antes de qualquer ajuste

| conferência | resultado |
|---|---|
| `c_3 = p(p−1)(p−5)/48` em **M0**, todos os 39 primos | **39/39**, igualdade exata em inteiros |
| `c_3 = p(p−1)(p−5)/48` em **M1**, todos os 39 primos | **39/39** |
| **M0 = M1** em `k=3,4,5,6`, todos os 39 primos | **39/39** |
| **M0 = M2** em `k=3,4,5,6`, todos os 39 primos | **39/39** |
| Reimplementação **independente em JS** (critério de Euler + laços, sem bitset e sem tabela de QR) `p ≤ 113` | **14/14 primos, 0 divergências** |
| Limite de Hasse `\|a_x\| ≤ 2√p` para todo `x` e todo `p` (instrumento de `T_5`) | **0 falhas** |

Nenhuma divergência em nenhum primo medido. **O ramo (a) do critério de morte não disparou.**

A conferência de `c_3` é reproduzida por aritmética inteira exata em `python` a partir do CSV
(comando em `como-regenerar.md`), independente do binário que gerou os números.

---

## 5. CONFLITO 1 resolvido — qual grafia de `c_4` a minha contagem sustenta

As notas da montagem congelam três grafias divergentes e mandam usar a minha contagem como
árbitro. Testadas em aritmética inteira exata contra os **39** primos:

| grafia | fonte congelada | reproduz |
|---|---|---|
| `c_4 = p(p−1)/1536·[(p−9)² − 4b²]` | preprint, Teorema (Evans–Pulham–Sheehan 1981) | **39/39** |
| `c_4 = p·[(p−1)(p²−20p+81) + 2u(p−1)]/1536` | `c4_corrected.js` | **39/39** |
| `c_4 = p(p−1)/384·[(p−5)(p−9) + 12u]` | `FORMULA_C5_FROBENIUS.md` linha 169 | **0/39** |

Confirma `OP-240` e estende a medição dela de 11 para 39 primos. A linha 169 continua sendo
a grafia que não reproduz; o preprint e `c4_corrected.js` são a mesma fórmula escrita de dois
jeitos. **Não editei nenhuma das fontes** — as três estão congeladas e intactas.

`C-075` também foi conferida, contra a **minha** contagem de `c_5` e o **meu** `T_5`:
`3072·c_3(Γ) = p³−54p²+866p−3579 + 12u(p−19) + 15·T_5` com `c_5 = p(p−1)/40·c_3(Γ)` reproduz
**39/39 primos**. É teste independente do meu ajuste, e passou.

---

## 6. Ajuste e contagem de equações — o resultado primário

Sistema resolvido por eliminação de Gauss com frações `BigInt`: **sem ponto flutuante, sem
limiar, sem "resíduo < 1e−9"**. Um sistema ou fecha ou não fecha. Consistência é
`posto(A) = posto([A|y])`.

### 6.1 Sobre os 39 primos (`p ≤ 409`)

| k | monômios | equações | excesso | sobredeterminado | posto | veredito |
|---|---|---|---|---|---|---|
| 3 | 4 | 39 | 35 | sim | 4 | **FECHA**, reproduz 39/39 exato |
| 4 | 9 | 39 | 30 | sim | 9 | **FECHA**, reproduz 39/39 exato |
| 5 | 16 | 39 | 23 | sim | 16 | **NÃO FECHA** |
| 6 | 25 | 39 | 14 | sim | 25 | **NÃO FECHA** |

As duas soluções exatas, recuperadas do ajuste e não copiadas de fonte alguma:

```
c_3/(p(p-1)) = -5/48 + (1/48)·p                                    [a-livre]
c_4/(p(p-1)) = 27/512 + (1/384)·a^2 - (11/768)·p + (1/1536)·p^2    [usa a]
```

A segunda é `[p² − 22p + 81 + 4a²]/1536`, isto é, **`C-074` / o teorema EPS1981 recuperado
termo a termo**. Pela seção 1 das notas da montagem, para `k=4` esta tarefa é
**validação numérica de `C-074`**, e não descoberta; para `k=5`, **validação numérica de
`C-075`** (seção 5). Não reivindico novidade em `k=3`, `k=4` nem `k=5`.

### 6.2 Reconciliação com os "22 em excesso" e "13 em excesso" de OP-107

| conjunto | k=5 excesso | k=6 excesso |
|---|---|---|
| 39 primos (`p ≤ 409`) | 23 | 14 |
| **38 primos (um removido)** | **22** | **13** |

**Os números publicados são reproduzidos exatamente** — pela base declarada na seção 2.3
(16 e 25 monômios) sobre **38** equações. O relatório externo declara 38 primos, e o alvo
`p ≤ 409` tem 39: a diferença de um, que a tarefa manda reconciliar e não ignorar, é
**consistente com um único primo removido**.

**O que isto NÃO decide, e digo porque é tentador ler a mais:** a contagem de excesso depende
só de *quantos* primos entraram, não de *quais*. Que `p=5` seja o candidato natural (`P_5` é
um 5-ciclo, `c_3 = c_4 = c_5 = c_6 = 0`) é leitura plausível e é a que a `tarefa.md` sugere,
mas **os números 22 e 13 sozinhos não identificam qual primo foi removido**. Reporto a
reconciliação como aritmética de contagem, não como identificação.

### 6.3 Robustez — a inconsistência é do objeto, não de um primo atípico

Se a falha viesse de um primo esquisito, quase toda janela de primos fecharia. Toda janela
contígua de `|B_k| + 1` primos é o **menor** sistema sobredeterminado possível (excesso 1):

| k | janela | janelas que FECHAM |
|---|---|---|
| 3 | 5 primos | **35/35** |
| 4 | 10 primos | **30/30** |
| 5 | 17 primos | **0/23** |
| 6 | 26 primos | **0/14** |

Separação total. E o sistema **morre na primeira equação excedente que existe**: com
exatamente `|B_k|` primos ele é quadrado e sempre solúvel; ao acrescentar **um**, morre. O
ansatz não é "quase" polinomial em `k=5`/`k=6` — ele não tem folga nenhuma. Isto é mais
informativo do que "22 equações em excesso", que sugere uma margem que não existe.

Removidos os zeros degenerados (`só c_k > 0`), o veredito não muda: `k=5` não fecha com 34
equações, `k=6` não fecha com 28.

### 6.4 A armadilha do mínimo — por que `p ≤ 200` teria produzido a conclusão oposta

| k | equações (`p ≤ 200`) | monômios | excesso | veredito |
|---|---|---|---|---|
| 5 | 21 | 16 | 5 | NÃO FECHA |
| 6 | 21 | 25 | **−4** | **"FECHA"** |

Na faixa **mínima exigida pela tarefa**, `k=6` tem **menos equações que monômios**: o sistema
é **subdeterminado**, com 4 graus de liberdade, e "fecha" por construção, com 21 coeficientes
não nulos de denominadores como `1307993702400`. Isto **não é evidência de nada** — é o modo
de falha que o próprio lab registra como causa das retratações (`DOSSIE_C6.md`: ajuste
perfeito como *step 34* de uma stepwise sobre 34 primos, "saturado por construção"; declarado
"R3 confirmado" por cinco agentes, todas erradas).

Registro isto como o achado de processo mais reutilizável desta rodada: **o mínimo de faixa
que a tarefa exigia era insuficiente para o nível que ela mais queria decidir**, e um executor
que parasse nele entregaria "o ansatz fecha em `k=6`" com ajuste exato e 21 primos de apoio.

---

## 7. Gate de tautologia — passo 5, rodado ANTES de escrever conclusão

Rodado antes desta seção e antes da seção 8, como o passo 5 manda e como `OP-286` mede que
três entregas seguidas desta linha não fizeram.

### 7.1 A ferramenta v2 do repositório, saída como veio

`node detector-tautologia-v2.js <nosso dataset>` (cópia congelada), 11 campos:

```
11 campo(s): 0 com veredito DECISIVO, 11 apenas INTERPOLADO.
```

`c3` e `c3_norm` saem `suspeito_tautologico`; `c4`, `c5`, `c6`, `T5`, `a`, `u` e os
normalizados saem `conteudo_aritmetico_aparente`. **Todos com `decisivo: false`**, porque
nenhum campo nosso está no dicionário `FORMULAS_FECHADAS` (linhas 87–91) e editá-lo seria
escrita fora da outbox. Isto é o que a ferramenta sabe, não falha dela nem minha — é
exatamente o que `T-013` estabeleceu e o que as notas da montagem previram. A saída literal
está em `saida-bruta.txt`, bloco 4.

Registro em nome de `OP-346`: a ferramenta que a `tarefa.md` nomeia (a **legada**) mede
polinomialidade de coluna em `p`, que é outra pergunta; usei a v2, como a montagem instruiu,
e cito as duas.

### 7.2 O teste do ramo (d), que é código meu

O ramo (d) pergunta se a candidata continua valendo em `p` **não-primo**. Avaliar o polinômio
em `n` composto qualquer **não é teste**: não existe `c_k(P_n)` contra o que comparar, porque
`P_n` não existe. Preciso de um domínio não-primo onde o **objeto exista**.

Ele existe: **o grafo de Paley está definido sobre todo corpo finito `GF(q)` com `q ≡ 1 mod 4`,
e `q = r^e` com `e ≥ 2` não é primo.** Implementei `GF(q)` (polinômios sobre `F_r` módulo um
irredutível) e contei `c_3` e `c_4` de verdade em 8 corpos não-primos:

| q | `r^e` | reps `q = a²+b²` | `c_3` contado | candidata | `c_4` contado | candidata |
|---|---|---|---|---|---|---|
| 9 | 3² | (−3,0) | 6 | 6 ✓ | 0 | 0 ✓ |
| 25 | 5² | (5,0) **(−3,4)** | 250 | 250 ✓ | 75 | 100 \| **75** ✓ |
| 49 | 7² | (−7,0) | 2 156 | 2 156 ✓ | 2 450 | 2 450 ✓ |
| 81 | 3⁴ | (9,0) | 10 260 | 10 260 ✓ | 21 870 | 21 870 ✓ |
| 121 | 11² | (−11,0) | 35 090 | 35 090 ✓ | 118 580 | 118 580 ✓ |
| 169 | 13² | (13,0) **(5,12)** | 97 006 | 97 006 ✓ | 462 553 | 473 200 \| **462 553** ✓ |
| 289 | 17² | (17,0) **(−15,8)** | 492 456 | 492 456 ✓ | 4 234 428 | 4 248 300 \| **4 234 428** ✓ |
| 361 | 19² | (−19,0) | 963 870 | 963 870 ✓ | 10 483 440 | 10 483 440 ✓ |

### 7.3 O que decide o ramo (d): a candidata é função de `q` sozinho?

Em `q = 25`, `169` e `289` a decomposição `q = a²+b²` tem **duas** soluções com `a` ímpar. A
candidata de `c_4` devolve **valores diferentes** em cada uma, e **só uma bate com a contagem
verdadeira** — a que **não** é `a = r, b = 0`:

- `q=25`: candidata dá `100` ou `75`; contagem verdadeira `75` (a representação `a=−3, b=4`);
- `q=169`: `473 200` ou `462 553`; verdadeira `462 553` (`a=5, b=12`);
- `q=289`: `4 248 300` ou `4 234 428`; verdadeira `4 234 428` (`a=−15, b=8`).

**Uma identidade polinomial vazia em `q` não pode fazer isso.** Ela devolveria um valor só,
porque não teria onde ler a representação. A candidata de `c_4` lê, e lê **certo**.

### 7.4 Veredito do ramo (d), por regime — as duas metades, declaradas

Sigo o padrão que `T-013` estabeleceu e que as notas da montagem exigem: nenhum veredito sem
regime.

- **`c_4` — regime DIRETO: o ramo (d) DISPARA e a candidata é descartada.** O domínio se
  estende a `GF(q)` não-primo, o teste rodou lá e a candidata continua valendo nos 8 corpos
  medidos. A dependência medida de `a` (§7.3), com 3 pares de valores distintos em 3 corpos,
  sugere conteúdo aritmético, mas não altera retroativamente o critério: pela letra
  pré-registrada, continuar valendo em não-primo basta para o descarte.
- **`c_3` — regime DIRETO, e a candidata é `a`-livre**: é polinômio em `p` sozinho, logo
  avaliável em qualquer inteiro, e vale nos 8 corpos não-primos. Pela **letra** do ramo (d)
  isso é "continua valendo em não-primo": o ramo (d) **DISPARA e a candidata é descartada**.
  A candidata de `c_3` de fato não codifica símbolo de Legendre nem traço de Frobenius, e a
  tarefa também a usa como portão de instrumento; isso não cria exceção no texto do ramo (d).
- **`k=5` e `k=6` — sem candidata.** Nada fechou, logo não há polinômio a submeter ao gate.
  O ramo (d) é **vazio** nesses dois níveis, não "passou".

### 7.5 Anomalia, reportada antes de interpretada (§7 do papel)

**Esperado:** que o teste em não-primo separasse identidade vazia de conteúdo aritmético, como
em `R-13`. **Observado:** as duas candidatas **continuam valendo** em `q` não-primo, e para
`c_4` esse "continuar valendo" é evidência de **mais** conteúdo, não de menos — porque o valor
correto exige a representação aritmeticamente correta, não a trivial. **Por que é estranho:**
sob a leitura literal do ramo (d), a fórmula que mais claramente carrega aritmética
(`c_4`, que o preprint chama de "a primeira aparição da aritmética de `p`") seria classificada
como tautologia. **Teste que distingue bug de fenômeno, e que rodei:** a dependência da
representação (§7.3). Se fosse bug meu, a candidata daria o mesmo valor nas duas representações
ou erraria as duas; ela dá valores distintos e acerta a não-trivial em 3 de 3 corpos.

Leitura, e é leitura: o ramo (d) foi escrito para o modo de falha de `R-13`, em que os dois
lados eram polinômios puros em `p`. Nesta classe o objeto **existe** fora dos primos, e "vale
em não-primo" pode deixar de ser sintoma de vacuidade. Essa objeção está proposta para uma
mudança futura do critério; nesta tarefa, porém, ela não substitui o pré-registro nem preserva
as candidatas depois de observado o resultado.

---

## 8. Veredito, ramo por ramo do critério de morte

| ramo | enunciado | veredito medido |
|---|---|---|
| **(a) FALHA DE INSTRUMENTO** | `c_3` diverge de `p(p−1)(p−5)/48` em qualquer primo | **NÃO DISPAROU.** 39/39 em M0 e em M1; M0=M1=M2 em `k=3..6`; reimplementação independente 14/14 |
| **(b) A ÂNCORA CAI** | o ansatz não fecha em `k=3` ou `k=4` | **NÃO DISPAROU.** Fecha nos dois, resíduo exatamente zero em 39/39, e a solução de `k=4` é `C-074` recuperada termo a termo |
| **(c) O FALSIFICADOR É FALSO** | o ansatz **fecha** em `k=5` ou `k=6` | **NÃO DISPAROU.** Não fecha em nenhum dos dois, em 4 conjuntos de primos, e 0/23 e 0/14 janelas mínimas fecham. **Ressalva registrada:** na faixa mínima da tarefa (`p ≤ 200`) `k=6` "fecha" por subdeterminação — ver §6.4 |
| **(d) TAUTOLOGIA** | candidata continua valendo em `p` não-primo | **DISPAROU para `k=3` e `k=4`; as duas candidatas são descartadas**, pois ambas continuam valendo nos 8 corpos não-primos medidos. **`k=5`/`k=6`: vazio**, não há candidata |
| **falha formal por orçamento** | `c_6` não alcançar 21 primos `p ≤ 200` | **NÃO OCORREU.** 39 primos alcançados, `p ≤ 409`, 6,706 s de parede |

**Desfecho: a execução não valida a afirmação de OP-107 sob o critério pré-registrado.** Os
sistemas ajustados fecham para `c_3`/`c_4` e são inconsistentes para `c_5`/`c_6`, com excesso
22/13 sobre 38 primos; porém, o ramo (d) descarta exatamente as duas candidatas que fecharam.
O possível refinamento do gate fica para trabalho futuro e não altera este veredito.

---

## 9. Leitura — o que a inconsistência em `k=5`/`k=6` significa, e o que não significa

Esta seção é **leitura**, não veredito. `RC-T-055` é leitura obrigatória antes de escrevê-la,
e ela mede que o ansatz "fecha onde a resposta é conhecida e falha onde ela é desconhecida" —
controle **negativo**, não o controle **positivo** que a definição de falsificador executado
exige. Sem esse controle, *"o ansatz é rígido demais"* e *"o lema é falso"* não se separam.
Rodei os dois controles que faltavam. **Eles não estavam no pré-registro; foram acrescentados
depois de ver o resultado primário, e estão rotulados como tal no código e aqui.**

### 9.1 Controle positivo — o falsificador consegue produzir falha onde a falha é a resposta sabida?

Empobreço a base de propósito, removendo `a` e deixando só `p^i`. A resposta é conhecida por
fonte independente **antes** de rodar: `c_3` é polinômio em `p` sozinho, logo **tem de fechar**;
`c_4` depende de como `p` se decompõe (preprint, congelado), logo **tem de não fechar**.

| k | base só-`p` | esperado | medido |
|---|---|---|---|
| 3 | 2 colunas, 39 eq. | FECHA | **FECHA** ✓ |
| 4 | 3 colunas, 39 eq. | NÃO FECHA | **NÃO FECHA** ✓ |

**É o controle positivo que `RC-T-055` mede como ausente nesta linha.** O instrumento produz
`FECHA` e `NÃO FECHA` em dois casos cujo veredito é conhecido de antemão por fonte externa, e
acerta os dois. Isso não prova que o veredito em `k=5`/`k=6` está certo; remove a objeção de
que o instrumento só sabe dizer "não fecha".

### 9.2 A inconsistência em `k=5` já estava contida em `C-075`

`C-075` dá `c_5/(p(p−1))` como polinômio em `(p, u)` **mais** o termo elíptico `15·T_5`, com
`u = 2a² − p` (polinômio em `(p,a)`). Logo `c_5/(p(p−1))` é polinômio em `(p,a)`
**se e somente se `T_5` também for**. Testei `T_5` diretamente com a mesma máquina:

| alvo | base | equações | excesso | veredito |
|---|---|---|---|---|
| `T_5` | monômios peso ≤ 4 (9 col.) | 39 | 30 | NÃO FECHA |
| `T_5` | monômios peso ≤ 6 (16 col.) | 39 | 23 | NÃO FECHA |
| `T_5` | monômios peso ≤ 8 (25 col.) | 39 | 14 | NÃO FECHA |

E, ao acrescentar `T_5` como coordenada:

| k | base | veredito |
|---|---|---|
| 5 | `B_5 + {T_5}` (17 col.) | **FECHA** |
| 5 | `B_5 + {T_5, p·T_5}` | FECHA |
| 5 | `B_5 + {T_5, p·T_5, a·T_5, T_5²}` | FECHA |
| 6 | `B_6 + {T_5}` (26 col.) | **NÃO FECHA** |
| 6 | `B_6 + {T_5, p·T_5}` | NÃO FECHA |
| 6 | `B_6 + {T_5, p·T_5, a·T_5, T_5²}` (29 col.) | NÃO FECHA |

**A leitura que as notas da montagem (§4) anteciparam está medida:** a falha do ansatz em
`k=5` **é previsível a partir de `C-075`** e não é achado sobre a existência de forma fechada
para `c_5` — `c_5` **tem** forma fechada (39/39, §5), só não em `(p,a)`. A coordenada que falta
tem nome, é `T_5`, e acrescentá-la fecha `k=5`.

**Portanto: "o ansatz é rígido demais" e "o lema é falso" separam-se aqui, e o resultado é o
primeiro.** Em `k=5` o ansatz falha por rigidez da base, com a coordenada ausente identificada.

### 9.3 `k=6` — o que eu **não** afirmo

Em `k=6` o ansatz não fecha, e acrescentar `T_5` (em quatro formas) também não fecha. **Isto é
um negativo relativo a bases declaradas, e nada mais.**

Não afirmo que `c_6` não tem forma fechada. Não afirmo que ela precise de gênero 2, de `W_3`
ou de qualquer objeto nomeado. Não escrevo "falta só um passo", que mede a forma da ignorância
e não a direção. `OP-107` declara `no_verified_path` **relativo ao corpus que ela mesma
declarou**, e a cautela de redação dela vale aqui: **ausência de caminho verificado não é
evidência de inexistência**, e o passo que falta pode ser impossível.

O que a medição sustenta, e só isto: *nas bases `B_6` e `B_6 + {T_5, p·T_5, a·T_5, T_5²}`,
sobre 39 primos `p ≤ 409`, o sistema é inconsistente*.

### 9.4 Precedência — o que aqui não é novo

- `k=3`: forma fechada clássica. Portão de instrumento, não achado.
- `k=4`: **`C-074` / Evans–Pulham–Sheehan 1981**, claim já confirmado. Esta tarefa é
  **validação numérica de `C-074`**. Pelas notas da montagem (§1) e por `OP-247`, o ansatz
  fechar em `k=4` **não é informação nova**: `u = 2a² − p`, logo polinômio em `(p,u)` e
  polinômio em `(p,a²)` vivem no mesmo módulo — é `C-074` reescrito.
- `k=5`: **`C-075`**, claim já confirmado. Esta tarefa é **validação numérica de `C-075`**.
- **Ausência de precedente não prova originalidade** (MANIFESTO princípio 9). `K5+` seguir
  aberto na literatura não é reivindicação minha e não está sendo usado como uma.

O contorno do lab é respeitado: nada aqui toca o eixo Sato–Tate horizontal, nenhum número de
`exploratorio_c6/` foi usado, nenhuma fonte foi editada.

---

## 10. Limitações, e o que ficou fora

1. **Faixa.** `p ≤ 409`, 39 primos. Um sistema inconsistente permanece inconsistente ao
   acrescentar equações, então ampliar a faixa **não pode** reverter o negativo de `k=5`/`k=6`;
   mas o positivo de `k=3`/`k=4` é verificação empírica em 39 pontos, **não prova**.
2. **A base é uma escolha.** `B_k` está declarada e justificada por contagem de graus (§2.3),
   e as duas formas conhecidas cabem nela. Ainda assim, "não fecha em `B_k`" é negativo
   **relativo a `B_k`**. Uma base de peso maior fecharia por saturação, e seria o defeito de
   §6.4, não um resultado.
3. **`T_5` como coordenada é controle, não teoria.** Mostrei que acrescentá-la fecha `k=5`.
   Não derivei nada; `C-075` já dá a fórmula, e eu a conferi.
4. **Ramo (d)** (§7.4) — aplicado literalmente: as candidatas de `c_3` e `c_4` são
   descartadas. A objeção de que o gate confunde extensão aritmética com identidade vazia é
   proposta de mudança futura e não altera esta execução.
5. **A identificação do primo removido** em 38 vs 39 (§6.2) não é decidida pelos dados.
6. **Fora do escopo por instrução, e não tentado:** os artefatos externos de `OP-107`
   (`claim_c6.py`, `c6_report.json`, commits `cdd5790` e `5ae771b`) — não existem neste
   repositório e não foram procurados; a *cadeia citável* do relatório externo, que continua
   sendo de `OP-107` e exige o artefato; `exploratorio_c6/`, `LOG.md` e `SCHEDULER_PESQUISA.md`,
   excluídos do bundle.
7. **Lacuna da allowlist:** nenhuma. Todos os nomes que precisei estavam na lista ampliada.
   O JSON temporário que a v2 consome foi escrito no diretório temporário do SO (fora do
   repositório) e removido em seguida — nenhuma escrita fora da outbox.

---

## 11. Arquivos desta entrega

| arquivo | o que é |
|---|---|
| `resultado.md` | este documento |
| `codigo-contagem.cpp` | contagem exata, M0/M1/M2 |
| `codigo-contagem.js` | reimplementação independente (cross-check) + `T_5` + conferência de `C-075` |
| `codigo-ajuste.js` | ajuste racional exato, análise primária e controles |
| `codigo-gate-tautologia.js` | gate do ramo (d): `GF(q)` não-primo + teste de representação |
| `dados-contagens.csv` | saída bruta do binário, 39 primos × 3 métodos |
| `dados-contagens.json` | mesmas contagens + `a`, `b`, `u`, `T_5` |
| `dados-ansatz.json` | todo veredito de consistência, com postos e coeficientes |
| `saida-bruta.txt` | stdout literal das quatro corridas, com ambiente e comandos |
| `como-regenerar.md` | linha de compilação e ordem exata dos comandos |
| `propostas.md` | 2 tarefas e 3 oportunidades propostas (não criadas — §9.5 do papel) |

Todo número deste documento vem de um dos quatro programas acima e é regenerável por terceiro
seguindo `como-regenerar.md`. Nenhum número foi transcrito de fonte legada ou de relatório
externo: as fórmulas do legado aparecem apenas como **alvo de conferência** (§5), nunca como
valor.
