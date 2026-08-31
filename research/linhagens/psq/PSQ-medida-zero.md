---
id: PSQ-medida-zero
tipo_documento: formal.modelo_teorico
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
> - **origem legada:** `obsidian/brain/pesquisas/ponte_mat_cs/medida_zero.md`
> - **digest da origem:** `9bca2da16fb93333…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `tese_argumentativa`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `demonstracao_formal`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Formalização: Conjuntos de Medida Zero como Controladores de Dinâmica Aritmética

## Pesquisa de Guilherme Farias Lima

### Uma Ponte entre Cascatas Multiplicativas e Sistemas Dinâmicos

---

## 1. Definições Formais

### Definição 1.1 (Cascata Multiplicativa Primorial)

Seja $\mathcal{P} = \{p_1, p_2, p_3, \ldots\}$ a sequência dos números primos em ordem crescente. Defina a **roda primorial de nível $k$** como:

$$W_k = \{n \in \mathbb{Z} : 1 \leq n \leq P_k\#, \; \gcd(n, P_k\#) = 1\}$$

onde $P_k\# = \prod_{i=1}^{k} p_i$ é o **primorial** de nível $k$.

A **Cascata Multiplicativa Primorial** é a sequência de operações:

$$W_0 \xrightarrow{\text{filtro por } p_1} W_1 \xrightarrow{\text{filtro por } p_2} W_2 \xrightarrow{\text{filtro por } p_3} \cdots$$

### Definição 1.2 (Auto-Similaridade Multiplicativa)

A transição $W_k \to W_{k+1}$ satisfaz a seguinte propriedade de auto-similaridade:

$$W_{k+1} = \bigcup_{j=0}^{p_{k+1}-1} (W_k + j \cdot P_k\#) \;\setminus\; \{n : p_{k+1} \mid n\}$$

Em palavras: $W_{k+1}$ consiste em $p_{k+1}$ cópias transladadas de $W_k$, das quais se removem os múltiplos de $p_{k+1}$.

### Proposição 1.3 (Fator de Sobrevivência)

$$|W_{k+1}| = |W_k| \cdot p_{k+1} \cdot \left(1 - \frac{1}{p_{k+1}}\right) = |W_k| \cdot (p_{k+1} - 1)$$

**Prova.** Das $p_{k+1} \cdot |W_k|$ posições candidatas, exatamente $|W_k|$ são múltiplos de $p_{k+1}$ (pela equidistribuição dos resíduos módulo $p_{k+1}$ no sistema coprimo a $P_k\#$). □

---

## 2. O Invariante Multiplicativo

### Teorema 2.1 (Conservação Uninorm)

Defina o **invariante de Euler** no nível $k$ como:

$$I_k = \left(\prod_{i=1}^{k} \left(1 - \frac{1}{p_i^2}\right)\right) \cdot \zeta(2)$$

onde $\zeta(2) = \pi^2/6$. Então:

$$\lim_{k \to \infty} I_k = 1$$

**Prova.** Este é o Produto de Euler para $\zeta(s)$ avaliado em $s = 2$:

$$\zeta(s) = \prod_{p \text{ primo}} \frac{1}{1 - p^{-s}}$$

Portanto:

$$\prod_{p} (1 - p^{-s}) = \frac{1}{\zeta(s)}$$

Em $s = 2$:

$$\prod_{p} (1 - p^{-2}) = \frac{1}{\zeta(2)} = \frac{6}{\pi^2}$$

Multiplicando ambos os lados por $\zeta(2)$:

$$\prod_{p} (1 - p^{-2}) \cdot \zeta(2) = 1 \qquad \square$$

### Corolário 2.2 (Taxa de Convergência)

O erro do produto parcial é:

$$\left|I_k - 1\right| = \zeta(2) \cdot \prod_{i=1}^{k}(1-p_i^{-2}) \cdot \left|\prod_{i>k}(1-p_i^{-2})^{-1} - 1\right|$$

Para $k$ grande, o fator dominante é $\sim p_{k+1}^{-2}$, dando:

$$|I_k - 1| \sim \frac{1}{p_{k+1}^2} \sim \frac{1}{(k \ln k)^2}$$

**Verificação computacional (C++, long double, 5.761.455 primos):**

| $k$       | $p_k$      | $I_k - 1$              |
| --------- | ---------- | ---------------------- |
| 100       | 541        | $2.55 \times 10^{-4}$  |
| 1.000     | 7.919      | $1.27 \times 10^{-5}$  |
| 10.000    | 104.729    | $7.63 \times 10^{-7}$  |
| 100.000   | 1.299.709  | $5.12 \times 10^{-8}$  |
| 1.000.000 | 15.485.863 | $3.69 \times 10^{-9}$  |
| 5.761.455 | 99.999.989 | $5.16 \times 10^{-10}$ |

---

## 3. Os Primos como Conjunto de Medida Zero Controlador

### Definição 3.1 (Densidade Natural)

A **densidade natural** (ou densidade assintótica) de um conjunto $A \subseteq \mathbb{N}$ é:

$$d(A) = \lim_{N \to \infty} \frac{|A \cap [1, N]|}{N}$$

### Teorema 3.2 (Medida Zero dos Primos)

O conjunto dos primos $\mathcal{P}$ tem densidade natural zero:

$$d(\mathcal{P}) = \lim_{N \to \infty} \frac{\pi(N)}{N} = 0$$

pelo Teorema dos Números Primos ($\pi(N) \sim N/\ln N$).

### Definição 3.3 (Controle Multiplicativo Completo)

Dizemos que um conjunto $S \subseteq \mathbb{N}$ exerce **controle multiplicativo completo** sobre $\mathbb{N}$ se a decomposição multiplicativa de todo $n \in \mathbb{N}$ é determinada unicamente por elementos de $S$. Formalmente, se $\mathbb{N} \setminus \{1\}$ é o monoide livre gerado por $S$ sob multiplicação.

### Teorema 3.4 (Primos como Controladores)

O conjunto $\mathcal{P}$ é o único conjunto minimal com controle multiplicativo completo sobre $\mathbb{N}$, com $d(\mathcal{P}) = 0$.

**Prova.** É o Teorema Fundamental da Aritmética. □

### Corolário 3.5 (Determinação da Estrutura Squarefree)

Seja $Q(N) = |\{n \leq N : n \text{ é livre de quadrados}\}|$. Então:

$$\lim_{N \to \infty} \frac{Q(N)}{N} = \prod_{p \in \mathcal{P}} \left(1 - \frac{1}{p^2}\right) = \frac{6}{\pi^2}$$

A estrutura interna de $\mathbb{N}$ (quais números são livres de quadrados) é **completamente determinada** pelo conjunto de medida zero $\mathcal{P}$.

---

## 4. Analogia Formal com Sistemas Dinâmicos

### 4.1 O Quadro Dinâmico Abstrato

Podemos formalizar a analogia entre o crivo primorial e os conjuntos de Julia através de um **quadro dinâmico abstrato**:

- **Espaço de estados** $X$: Julia usa $\mathbb{C}$ (plano complexo); Primorial usa $\mathbb{N}$ (números naturais)
- **Iteração** $f$: Julia aplica $z \mapsto z^2 + c$; Primorial aplica $W_k \mapsto W_{k+1}$ (filtragem por $p_{k+1}$)
- **Conjunto de escape** $E$: Julia: pontos onde a norma escapa ao infinito; Primorial: compostos ($\exists\, p_i$ tal que $p_i \mid n$)
- **Conjunto de sobrevivência** $K$: Julia: Filled Julia set $K_c$; Primorial: $\{1\}$ ∪ primos que sobrevivem a todas as iterações
- **Fronteira** $\partial K$: Julia: conjunto de Julia $J_c$; Primorial: os primos $\mathcal{P}$
- **Propriedade de medida**: Julia: $\text{Leb}(J_c) = 0$ (para $c$ genérico); Primorial: $d(\mathcal{P}) = 0$
- **Dimensão fractal**: Julia: $1 < \dim_H(J_c) < 2$; Primorial: $\mathcal{P}$ tem "dimensão logarítmica" $= 1$
- **Invariante conservado**: Julia: norma limitada $\Leftrightarrow z \in K_c$; Primorial: $\prod(1-p^{-2}) \cdot \zeta(2) = 1$

### 4.2 Onde a Analogia É Precisa

**Propriedade compartilhada (rigorosa):** Em ambos os sistemas, o **conjunto de medida zero** ($J_c$ ou $\mathcal{P}$) é o locus geométrico que:

1. **Separa** o espaço em regiões de comportamento qualitativamente diferente (escape vs. captura; composto vs. primo)
2. **É auto-similar** sob a operação fundamental (iteração de $f$ / expansão primorial)
3. **Tem complexidade infinita** apesar de ter medida zero (dimensão de Hausdorff $> 1$ / distribuição logarítmica com flutuações controladas pelos zeros de $\zeta$)
4. **Controla a dinâmica global** — toda a estrutura do complemento é determinada pela fronteira

### 4.3 Onde a Analogia Falha (Honestidade Matemática)

> **Diferença fundamental:** O sistema de Julia opera por iteração de uma **única função** $f$ aplicada repetidamente ao mesmo ponto. O crivo primorial opera por **composição de filtros distintos** ($p_1, p_2, p_3, \ldots$), cada um com sua própria periodicidade. Isso torna o crivo um sistema de **dinâmica heterogênea**, enquanto Julia é **dinâmica homogênea**.

> **Consequência topológica:** $J_c$ é tipicamente um conjunto conexo ou totalmente desconexo (dependendo de $c$), com estrutura topológica rica (curvas de Jordan, dendrites, etc.). O conjunto dos primos em $\mathbb{N}$ não tem essa estrutura topológica — sua "forma" é puramente aritmética, não geométrica no sentido clássico.

> **Não se pode afirmar:** Que existe um isomorfismo formal entre o sistema dinâmico de Julia e a cascata primorial. A analogia é **funcional** (ambos são sistemas de filtragem iterativa com fronteira de medida zero), não **categórica** (não existe um funtor que os identifique).

---

## 5. A Contribuição Original: Dilatação Primorial como Cascata Computável

### Teorema 5.1 (Computabilidade da Cascata)

A transição $W_k \to W_{k+1}$ na Dilatação Primorial é computável em tempo $O(P_{k+1}\#)$ e espaço $O(P_k\#)$ por meio de:

1. **Replicação:** `memcpy` de $p_{k+1}$ cópias do bitmap de $W_k$
2. **Filtragem:** Operação `AND` bit-a-bit com a máscara complementar de $p_{k+1}$

### Proposição 5.2 (Preservação do Invariante por Construção)

A operação `memcpy + AND` preserva o invariante multiplicativo por construção:

$$\frac{|W_{k+1}|}{P_{k+1}\#} = \frac{|W_k| \cdot (p_{k+1} - 1)}{P_k\# \cdot p_{k+1}} = \frac{|W_k|}{P_k\#} \cdot \left(1 - \frac{1}{p_{k+1}}\right)$$

Cada operação de `AND` remove exatamente a fração $1/p_{k+1}$ dos sobreviventes, preservando a estrutura multiplicativa do produto de Euler.

### Observação 5.3 (Significado Computacional)

A eficiência da arquitetura Spoke-Bit é uma **consequência direta** da auto-similaridade da cascata. O fato de que `memcpy` funciona (cópia fiel do padrão anterior) é equivalente à Proposição 1.3. O fato de que `AND` funciona (filtragem uniforme) é equivalente à equidistribuição dos resíduos primos.

---

## 6. Conexão com a Hipótese de Riemann

### Teorema 6.1 (Fórmula Explícita de von Mangoldt)

A distribuição fina dos primos é controlada pelos zeros não-triviais de $\zeta(s)$:

$$\psi(x) = x - \sum_{\rho} \frac{x^\rho}{\rho} - \ln(2\pi) - \frac{1}{2}\ln(1 - x^{-2})$$

onde a soma percorre os zeros $\rho$ de $\zeta(s)$ na faixa crítica $0 < \text{Re}(\rho) < 1$.

### Conjectura (Hipótese de Riemann)

Se todos os zeros não-triviais satisfazem $\text{Re}(\rho) = 1/2$, então o erro na distribuição dos primos é:

$$|\pi(x) - \text{Li}(x)| = O(\sqrt{x} \ln x)$$

### Conexão com o Invariante

A **convergência** de $I_k \to 1$ é garantida para qualquer $s > 1$ (pelo Produto de Euler). A **taxa** de convergência, entretanto, está intimamente ligada à distribuição dos primos, que por sua vez é controlada pelos zeros de $\zeta$.

Se a Hipótese de Riemann for verdadeira, a convergência de $I_k$ para 1 é "tão suave quanto possível" — não há flutuações anômalas na distribuição dos fatores $(1 - p_k^{-2})$.

---

## 7. Resumo e Status Epistemológico

| Afirmação                                  | Status          | Base                                    |
| ------------------------------------------ | --------------- | --------------------------------------- |
| $\prod_p(1-p^{-2}) = 6/\pi^2$              | **Teorema**     | Euler (1735)                            |
| $I_k \to 1$ quando $k \to \infty$          | **Teorema**     | Convergência do Produto de Euler        |
| $W_{k+1}$ é auto-similar a $W_k$           | **Teorema**     | Proposição 1.3 (provada acima)          |
| Primos têm medida zero e controle total    | **Teorema**     | TFA + TNP                               |
| Analogia funcional com Julia é válida      | **Proposição**  | Quadro 4.1 (formal mas não isomorfismo) |
| Primos "são" um conjunto de Julia          | **Falso**       | Diferenças em 4.3                       |
| Dilatação Primorial captura a cascata      | **Teorema**     | Seção 5 (construtivo)                   |
| RH implica suavidade ótima da convergência | **Condicional** | Depende de RH (não provada)             |

> **Tese central formalizável:** A distribuição dos números primos constitui uma cascata multiplicativa com invariante conservado ($I = 1$), auto-similaridade exata, e a propriedade de que um conjunto de densidade natural zero exerce controle multiplicativo completo sobre $\mathbb{N}$. Estas propriedades são funcionalmente análogas — mas não formalmente isomorfas — às de conjuntos de Julia em sistemas dinâmicos complexos.
