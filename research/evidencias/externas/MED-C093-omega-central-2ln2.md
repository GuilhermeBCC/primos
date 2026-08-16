---
id: MED-C093-omega-central-2ln2
tipo_documento: avaliacao.auditoria
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: OP-119
alvo_entidade: C-093
fonte_avaliada: obsidian/labs_archive/relacao_primo_quadrado_avancado/22_Rota_Teorema_Soma_Valoracoes_Central_Kummer.md (seção 3.2)
origem: adendo externo Discovery Harness 2026-08-16 (claim_c093.py); regeneracao local independente
ator: arquiteto
tipo_enunciado: medicao
estado_epistemico: confirmado_no_escopo
rigor: R1
originalidade: reconstrucao_independente
modo_sustentacao:
  - evidencia_computacional
  - argumento_teorico
criado_em: 2026-08-16
atualizado_em: 2026-08-16
---

# Medição — `Ω(C(2n,n))/π(n)` até `n = 10⁸`: a metade assintótica da Rota 22 é falsa

A **Rota 22** enuncia e "demonstra" (`Q.E.D.` na seção 3.2)

    lim Ω(C(2n,n)) / π(n) = 3/2

O item **7** do próprio `C-093` — o claim que a Rota 22 sustenta — enuncia a **mesma**
grandeza como `2·ln2·π(n)`. `2·ln2 = 1,386294…`, e `3/2 = 1,5`. A contradição não veio de
fora: ela já estava escrita em dois documentos do projeto.

Esta medição decide qual dos dois vale. **É `2·ln2`.**

## 1. A contradição já estava dentro do projeto

| documento | o que diz sobre a mesma grandeza |
|---|---|
| `22_Rota_Teorema_Soma_Valoracoes_Central_Kummer.md`, §2 e §3.2 | `lim = 3/2`, com `Q.E.D.` |
| `propostas_arquivadas/P-012_.../PROPOSTA.md`, item 7 de `C-093` | *"escala **exatamente** como `2 ln 2 · π(n)`"* |
| `obsidian/brain/REGISTRY.md` linha 208 (auditoria P-012) | *"7 ~ `2·ln2·π(n)`"* |

Dois números incompatíveis para uma única quantidade, ambos em superfície canônica ou
adjacente, nenhum com nota de divergência. Nenhuma varredura anterior cruzou os dois — a
auditoria de atribuição da P-012 olhou **origem** (Kummer 1852 / Legendre), não **valor**.

## 2. Método, e por que ele é exato

Nada de simulação. Identidade de Legendre, exata para todo `p`:

    v_p(C(2n,n)) = ( 2·s_p(n) − s_p(2n) ) / (p−1)

onde `s_p(x)` é a soma dos dígitos de `x` na base `p`. Somando sobre `p ≤ 2n` (acima disso a
valoração é 0) sai `Ω(C(2n,n))` **sem aritmética de precisão arbitrária** — nunca se
constrói o binomial, que em `n = 10⁸` tem ~6·10⁷ dígitos.

Essa é a **parte exata** da Rota 22 (seção 3.1), e ela está correta. Não é o que está em
disputa.

**Cross-check por mecanismo distinto, na mesma execução:** `v_p` recomputada como o número
de *carries* ao somar `n + n` na base `p` (Teorema de Kummer, 1852) — laço diferente,
sem divisão por `p−1`. O programa compara os dois totais linha a linha e **aborta** em
qualquer divergência. Zero divergências nos 6 pontos da escada.

## 3. A medição

Escada `n = 10³ … 10⁸`; `2,2 s` no total.

| `n` | `Ω(C(2n,n))` | `Ω/π(n)` medido | modelo **2ln2** | modelo **3/2** | erro 2ln2 | erro 3/2 |
|---:|---:|---:|---:|---:|---:|---:|
| 10³ | 217 | 1,2917 | 1,2732 | 1,3869 | 0,018 | 0,095 |
| 10⁴ | 1 563 | 1,2718 | 1,2545 | 1,3682 | 0,017 | 0,096 |
| 10⁵ | 12 271 | 1,2793 | 1,2702 | 1,3839 | 0,009 | 0,105 |
| 10⁶ | 101 545 | 1,2936 | 1,2864 | 1,4001 | 0,007 | 0,107 |
| 10⁷ | 867 823 | 1,3058 | 1,2991 | 1,4128 | 0,007 | 0,107 |
| 10⁸ | 7 579 835 | 1,3156 | 1,3095 | 1,4232 | 0,006 | 0,108 |

Os "modelos" são a **mesma fórmula da Rota 22 avaliada em `n` finito**, trocando só o termo
em disputa; o termo de primos pequenos (`p ≤ √(2n)`) entra **idêntico** nos dois, para não
favorecer nenhum:

    modelo_2ln2 = π(2n)/π(n) − 1 + (2ln2 − 1) + π(√2n)/π(n)
    modelo_3/2  = π(2n)/π(n) − 0,5           + π(√2n)/π(n)

O erro do modelo `2ln2` **cai** (0,018 → 0,006) e o do `3/2` **cresce** (0,095 → 0,108). Não
é questão de convergência lenta: um modelo está convergindo para a medição e o outro está se
afastando dela.

> Cuidado ao ler a coluna `Ω/π(n)` sozinha: em `n = 10⁸` ela vale 1,3156, longe de 1,3863
> **e** de 1,5, porque `π(2n)/π(n) = 1,9229` ainda não é 2. A convergência é logarítmica. O
> discriminante é a comparação com o modelo, não o valor bruto.

## 4. O passo defeituoso, medido diretamente

Rota 22, §3.2, região 2, primos `p ∈ (√(2n), n]`:

> *"a valoração `v_p = 1` se e somente se o resto `n mod p ≥ p/2`. **Sob hipótese de
> distribuição uniforme de resíduos, a probabilidade é de 1/2**, contribuindo com
> `½(π(n) − π(√2n))` primos."*

O "se e somente se" está certo. A **probabilidade 1/2 não**. A hipótese de uniformidade é
declarada e nunca testada — e é falsa. Medindo a fração diretamente:

| `n` | `#{p ∈ (√2n, n] : n mod p ≥ p/2} / π(n)` |
|---:|---:|
| 10³ | 0,3690 |
| 10⁴ | 0,3881 |
| 10⁵ | 0,3921 |
| 10⁶ | 0,3930 |
| 10⁷ | 0,3928 |
| 10⁸ | 0,3923 |

Estável em ~0,392 por quatro décadas. **Não é 0,5.** Não há décadas em que tenha sido 0,5.

## 5. Por que o valor é `2ln2 − 1`, e não 1/2

`{n/p}` não é uniforme sobre os primos `p ≤ n`: para `p` pequeno `n/p` é grande, e a massa de
primos se concentra nos `p` grandes, onde `n/p` é pequeno. Particionando por `m = ⌊n/p⌋`:

    {n/p} ≥ 1/2  ⟺  n/p ≥ m + 1/2  ⟺  p ≤ n/(m + ½)

logo os `p` bons de cada faixa são `p ∈ ( n/(m+1), n/(m+½) ]`, e a contagem é

    π(n)·Σ_{m≥1} [ 1/(m+½) − 1/(m+1) ]  =  π(n)·[ (ψ(1) − ψ(½)) − 1 ]  =  π(n)·(2ln2 − 1)

com `2ln2 − 1 = 0,386294…`. A medição dá 0,392 e desce lentamente — o resíduo é a correção
logarítmica de `π(n/c) ~ n/(c·ln(n/c))`, que infla as faixas de `m` grande.

Substituindo na conta da Rota 22:

    Ω ≈ (π(2n) − π(n)) + (2ln2 − 1)·π(n)  ~  π(n)·(1 + 2ln2 − 1)  =  2ln2·π(n)

O `1/2` incorreto é exatamente o que transforma `2ln2` em `3/2`: `1 + 0,5 = 1,5`.

## 6. O que cai e o que fica de pé

**Cai:** a metade assintótica da Rota 22 — o `lim = 3/2` do enunciado, o `Q.E.D.` da §3.2, e
a §4 (*"a razão empírica converge estavelmente para o limite teórico de 1,5"*). A §4 declara
convergência para 1,5 sobre dados que, nas escalas alcançáveis, valem 1,27–1,32.

**Fica de pé:**

- a identidade exata `Ω = Σ_p (2s_p(n) − s_p(2n))/(p−1)` (§3.1) — verificada por dois
  mecanismos independentes até `n = 10⁸`, zero divergências;
- o item 7 de `C-093` como está escrito na `P-012` e no `REGISTRY` (`2·ln2·π(n)`) — a
  medição o **sustenta**;
- a atribuição já registrada: a identidade é Legendre/Kummer [Teorema conhecido].

**Não decidido aqui:** se o valor `2ln2` é achado do projeto ou literatura conhecida. A
grandeza `Ω(C(2n,n))` é estudada; a atribuição do item 7 precisa da mesma varredura de
precedência que `OP-105`/`OP-106` fizeram para `C-081`. Fica para a tarefa derivada.

## 7. Regeneração

    gcc -O2 -o omega_central research/evidencias/omega-central-binomial.c -lm
    ./omega_central 100000000

2,2 s, ~200 MB de crivo. Saída CSV com as colunas das tabelas §3 e §4. Divergência entre os
dois caminhos aborta com `rc=1`.
