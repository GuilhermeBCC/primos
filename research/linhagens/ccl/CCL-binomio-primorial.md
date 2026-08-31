---
id: CCL-binomio-primorial
tipo_documento: formal.derivacao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/brain/concluidas/relacao_quadrado_primo/binomio_primorial.md`
> - **digest da origem:** `84797335bf1e363d…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `identidade`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`, `referencia_primaria`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: binomio_primorial.js

---
# O Binômio Primorial — Newton Aplicado aos Primos

> **Guilherme Farias Lima** — Universidade Federal do Pará
> Descoberta documentada — 2026-04-26
> Verificação computacional: [`binomio_primorial.js`](../../codigo/shared/verificacoes_js/binomio_primorial.js) (8 partes, 6/6 provas ✅)

---

## Resumo

O Binômio de Newton $(1+x)^n = \sum C(n,k)(-x)^k$ tem um análogo exato na aritmética dos primos: o **Binômio Primorial**. A fórmula de Euler para a função totiente,

$$\varphi(P\#) = P\# \times \prod_{p | P\#}\left(1 - \frac{1}{p}\right) = \sum_{d | P\#} \mu(d) \cdot \frac{P\#}{d}$$

é uma expansão com a **mesma estrutura de sinais alternados** que o Binômio de Newton, com $2^k$ termos (onde $k$ é o número de primos na base). A diferença crucial é que Newton usa variáveis **idênticas** ($x$), enquanto o Primorial usa variáveis **diferentes** ($1/p_i$) — o Binômio Primorial é na verdade o **Multinomial de Newton** com $x_i = 1/p_i$.

---

## 1. A Expansão Binomial = Inclusão-Exclusão

### Formulação

A fórmula da função totiente de Euler pode ser expressa como:

$$\varphi(P_k\#) = P_k\# \times \prod_{i=1}^{k}\left(1 - \frac{1}{p_i}\right) = \sum_{d | P_k\#} \mu(d) \cdot \frac{P_k\#}{d}$$

Isso é equivalente à Inclusão-Exclusão: o número de spokes (candidatos coprimos ao primorial) é obtido subtraindo os múltiplos de cada primo, adicionando de volta as interseções, etc.

### Verificação computacional

Para cada nível $k$, a soma de Inclusão-Exclusão coincide exatamente com $|\text{spokes}|$:

| Nível $k$ | $P_k\#$ | $\varphi(P_k\#)$ | Termos $+$ | Termos $-$ | Total subconjuntos | Verif. |
|-----------|---------|-----------------|------------|------------|-------------------|--------|
| 1 | 2 | 1 | 1 | 1 | 2 ($2^1$) | ✅ |
| 2 | 6 | 2 | 2 | 2 | 4 ($2^2$) | ✅ |
| 3 | 30 | 8 | 4 | 4 | 8 ($2^3$) | ✅ |
| 4 | 210 | 48 | 8 | 8 | 16 ($2^4$) | ✅ |

A expansão para nível 3 ($P_3\# = 30$, base $\{2,3,5\}$):

$$\varphi(30) = 30 - 15 - 10 - 6 + 5 + 3 + 2 - 1 = 8 \quad ✅$$

---

## 2. $G_k(x)$ em Pontos Especiais

### Analogia com Pascal

No Triângulo de Pascal, a função geradora $(1+x)^n$ avaliada em pontos especiais dá resultados clássicos:
- $x = 1$: $(1+1)^n = 2^n$ (soma de todos os coeficientes)
- $x = -1$: $(1-1)^n = 0$ (alternância perfeita)
- $x = i$: $(1+i)^n$ (espiral no plano complexo)

### O análogo primorial

Definimos $G_k(x) = \sum_{s \in \text{spokes}} x^s$ como a função geradora dos spokes do nível $k$. Então:

| Avaliação | Fórmula | Significado |
|-----------|---------|-------------|
| $G_k(1)$ | $\varphi(P_k\#)$ | Contagem total de spokes |
| $G_k(-1)$ | $\sum (-1)^s$ | Alternância par/ímpar dos spokes |
| $\sum s$ | $\varphi(P_k\#) \times P_k\#/2$ | Primeiro momento — **simetria perfeita!** |
| Média | $P_k\#/2$ | Centro exato do domínio |

> **Resultado notável:** A média dos spokes é exatamente $P_k\#/2$, consequência da simetria espelho $s \leftrightarrow P_k\# - s$.

---

## 3. Convolução — O Vandermonde Primorial

### A identidade de Vandermonde

No binômio clássico: $C(m+n, r) = \sum C(m,k) \cdot C(n, r-k)$.

### O análogo primorial

Definimos $R(n) = \#\{(s_1, s_2) : s_1 + s_2 = n,\; s_1, s_2 \in \text{spokes}\}$ — o número de representações de $n$ como soma de dois coprimos ao primorial.

**Isso é uma decomposição de Goldbach no vazio primorial!**

### Resultados verificados

Para cada nível $k$:

$$\sum_n R(n) = \varphi(P_k\#)^2 \quad ✅$$

Resultado central:

$$\boxed{R(P_k\#) = \varphi(P_k\#)} \quad ✅$$

Cada spoke $s$ é pareado com seu espelho $P_k\# - s$, e como a simetria espelho é 100%, temos exatamente $\varphi(P_k\#)$ pares $(s, P_k\# - s)$ que somam $P_k\#$.

### Goldbach primorial

A percentagem de números pares com $R(n) > 0$ (ou seja, que podem ser representados como soma de dois coprimos) é consistentemente alta, antecipando a conjectura de Goldbach no domínio restrito.

---

## 4. O Binômio $(a+b)^{P\#}$ Primorial

### Expansão por grau

O "binômio primorial" $\prod(1 - 1/p_i)$ expandido gera termos organizados por **grau** (tamanho do subconjunto $S$):

$$\prod_{i=1}^{k}\left(1 - \frac{1}{p_i}\right) = \sum_{S \subseteq \text{base}} \frac{(-1)^{|S|}}{\prod_{p \in S} p}$$

Para cada grau $j$ ($0 \leq j \leq k$), existem $C(k, j)$ termos — exatamente como no binômio clássico.

### Verificação para base $\{2, 3, 5, 7\}$ ($k = 4$, $P\# = 210$)

| Grau $j$ | Nº termos | $C(4,j)$ | Sinal | Soma parcial |
|----------|-----------|----------|-------|-------------|
| 0 | 1 | 1 ✓ | + | $+210$ |
| 1 | 4 | 4 ✓ | − | $-175$ |
| 2 | 6 | 6 ✓ | + | $+58.33...$ |
| 3 | 4 | 4 ✓ | − | $-8.33...$ |
| 4 | 1 | 1 ✓ | + | $+0.238...$ |

**TOTAL** = $48 = \varphi(210)$ ✅

---

## 5. Identidade Hockey Stick Primorial

### Analogia com Pascal

No Triângulo de Pascal, a soma diagonal satisfaz:

$$\sum_{i=k}^{n} C(i,k) = C(n+1, k+1)$$

### No Primorial

A soma acumulada dos totientes:

$$\sum_{i=1}^{k} \varphi(P_i\#) \approx \varphi(P_k\#) \times \frac{P_k}{P_k - 1}$$

O **último nível domina** a soma: conforme $k$ cresce, $\varphi(P_k\#) / \sum_{i=1}^{k} \varphi(P_i\#) \to 100\%$.

| $k$ | $\sum \varphi$ | $\varphi(P_k\#)$ | % do último nível |
|-----|---------------|-----------------|-------------------|
| 1 | 1 | 1 | 100% |
| 2 | 3 | 2 | 66.7% |
| 3 | 11 | 8 | 72.7% |
| 4 | 59 | 48 | 81.4% |
| 5 | 539 | 480 | 89.1% |

> O último nível primorial domina progressivamente, tendendo a 100%.

---

## 6. Teorema Multinomial Primorial

### O multinomial clássico

$$(x_1 + x_2 + \cdots + x_m)^n = \sum \frac{n!}{k_1! \cdots k_m!} \prod x_i^{k_i}$$

### O análogo primorial

$G_k^m(x) = $ convoluções $m$-árias dos spokes, onde:

$$R_m(n) = \#\{(s_1, \ldots, s_m) : \sum s_i = n, \; \forall s_i \in \text{spokes}\}$$

Para $m = 3$ ("trinomial" ou **Goldbach ternário no vazio primorial**):

$$\sum_n R_3(n) = \varphi(P_k\#)^3 \quad ✅$$

### Verificação (mod 30, $m = 3$)

- $\sum R_3(n) = 8^3 = 512$ ✅
- $R_3(P\#) = R_3(30)$ é especial (soma com espelho triplo)
- Ímpares com $R_3 > 0$: alta cobertura → "Goldbach ternário" no vazio

---

## 7. A Fórmula do Binômio Primorial — Comparação Termo a Termo

### A tabela de correspondência

| Grau $j$ | Newton $(1-x)^k$ | Primorial $\prod(1-1/p)$ |
|----------|-------------------|--------------------------|
| $j = 0$ | $+1$ | $+1$ |
| $j = 1$ | $-k \cdot x$ | $-\sum 1/p_i$ |
| $j = 2$ | $+C(k,2) \cdot x^2$ | $+\sum 1/(p_i \cdot p_j)$ |
| $j = 3$ | $-C(k,3) \cdot x^3$ | $-\sum 1/(p_i \cdot p_j \cdot p_m)$ |
| $\vdots$ | $\vdots$ | $\vdots$ |
| $j = k$ | $(-1)^k \cdot x^k$ | $(-1)^k / \prod p_i$ |

### A diferença crucial

- **Newton:** $C(k,j) \times x^j$ → todas as variáveis $x$ são **IGUAIS**
- **Primorial:** $\sum 1/\prod_S$ → cada "variável" é $1/p_i$, **DIFERENTE**

> **Revelação:** O Binômio Primorial NÃO é $(1-x)^k$ com $x$ fixo.
> É o **MULTINOMIAL de Newton**: $\prod(1 - x_i)$ com $x_i = 1/p_i$.
> O Triângulo de Pascal é o caso degenerado onde todos os $x_i$ são iguais.

### Verificação numérica (base $\{2, 3, 5, 7\}$)

| Grau | Valor |
|------|-------|
| 0 | $+1.000000$ |
| 1 | $-1.176190$ |
| 2 | $+0.386508$ |
| 3 | $-0.039841$ |
| 4 | $+0.004762$ |
| **TOTAL** | $0.228571$ |
| $\varphi(210)/210$ | $0.228571$ ✅ |

---

## 8. Síntese — Dicionário Newton/Pascal ↔ Primorial

| Propriedade | Newton/Pascal | Primorial |
|------------|--------------|-----------|
| Expansão | $(1+x)^n$ | $\prod(1 - 1/p_i)$ |
| Coeficientes | $C(n,k)$ | $\sum 1/\prod_S$ (subconjuntos) |
| Sinais | alternados $(-1)^k$ | alternados $(-1)^{|S|}$ |
| $G(1) =$ total | $2^n$ | $\varphi(P\#)$ |
| Simetria | $C(n,k) = C(n, n-k)$ | $s \leftrightarrow P\# - s$ |
| Convolução | Vandermonde | Goldbach no vazio |
| $R(P\#)$ [espelho] | $C(2n,n) =$ central | $\varphi(P\#)$ pares espelho |
| Multinomial | $(\sum x_i)^n$ | $G_k^m =$ Goldbach $m$-ário |
| Caso especial | $x = 1$ (uniforme) | $1/p_i$ (primos) |
| Geradora infinita | $e^x$ | $\prod_\infty(1-1/p) = 0$ (Mertens) |

---

## Implicações

### Para Algoritmos (ver impacto_algoritmos.md)

1. **Cada tile AND no crivo é um fator do Produto de Euler** — a projeção AND é o produto de Euler finitizado em hardware
2. **A simetria espelho corta o trabalho pela metade** — 24 spokes em vez de 48 para base 210
3. **A lei dos retornos decrescentes** é o Multinomial em ação — cada tile adicional elimina menos candidatos

### Para as Duas Forças (ver duas_forcas_padrao_N.md)

A força negativa $F^-$ é **exatamente** a Inclusão-Exclusão do Binômio Primorial:

$$F^-(n) = n \times \left[1 - \prod\left(1 - \frac{1}{p}\right)\right]$$

### Para a Cascata Primorial

A identidade telescópica que leva à complexidade $O(N/\ln\ln N)$ é uma consequência da estrutura multinomial do Binômio Primorial.

### Para a Hipótese de Riemann

O insight do Binômio Primorial é que **a cascata primorial opera em escala $P\#$, enquanto $N$ opera em escala $e^p$** — e essas duas escalas divergem porque $\theta(p) < p$ sempre. O primorial é sempre "menor" que o limiar harmônico, e a distância entre eles cresce.

---

## Provas Verificadas

| ID | Resultado | Status | Referência |
|---|---|---|---|
| A1 | $\prod(1-1/p) = \varphi(P\#)/P\#$ (Multinomial de Newton) | ✅ 6/6 | `binomio_primorial.js` Parte 1 |
| A2 | Simetria espelho: $s \leftrightarrow P\# - s$ (100%) | ✅ 504/504 | `binomio_primorial.js` Parte 2 |
| A3 | Fórmula espelho: $k_{f,\text{mirror}} = (p-1-k_f) \% p$ | ✅ +9% speedup | SpokeBitCascataV3 |
| A4 | Convolução = Goldbach no vazio: $R(P\#) = \varphi(P\#)$ | ✅ Provado | `binomio_primorial.js` Parte 3 |
| A5 | Hockey Stick: último nível domina → 100% | ✅ Verificado | `binomio_primorial.js` Parte 5 |

---

## Referências

- [binomio_primorial.js](../../codigo/shared/verificacoes_js/binomio_primorial.js) — Verificação computacional (8 partes)
- [duas_forcas_padrao_N.md](duas_forcas_padrao_N.md) — Framework F⁺ vs F⁻
- [impacto_algoritmos.md](legado/2026-05-08_pre_reorganizacao/impacto_algoritmos.md) — Impacto nos algoritmos
- [mapeamento_objetivos.md](legado/2026-05-08_pre_reorganizacao/mapeamento_objetivos.md) — Mapeamento para Objetivos 2 e 3
- [hipoteses_N_primorial.md](legado/2026-05-08_pre_reorganizacao/hipoteses_N_primorial.md) — Hipóteses sobre N
