---
id: CCL-constante-quadratica-6-pi2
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
> - **origem legada:** `obsidian/brain/concluidas/relacao_quadrado_primo/constante_quadratica_6_pi2.md`
> - **digest da origem:** `d0bc1a23ee0dd023…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `tese_argumentativa`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `demonstracao_formal`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# A Constante Quadrática dos Primos — $6/\pi^2$ e $\pi^2/6$

> **Documento de Pesquisa — Formalização e Mapa de Relações**
> 2026-05-09
> Conexão com: [binomio_primorial.md](binomio_primorial.md)

---

## 0. Tese Central

> **Os primos não se manifestam diretamente na escala linear dos inteiros.**
> **O primeiro invariante convergente dos primos é quadrático: $6/\pi^2$.**
> **Precisamos passar pelos quadrados para chegar nos primos.**

A constante $6/\pi^2 \approx 0.607927$ é o **primeiro número finito** que o produto de Euler produz:

$$\prod_p\left(1-\frac{1}{p}\right) = 0 \quad \text{(diverge — Mertens)}$$
$$\prod_p\left(1-\frac{1}{p^2}\right) = \frac{6}{\pi^2} \quad \text{(converge — primeiro invariante estável)}$$

Sua recíproca, $\pi^2/6 = \zeta(2) \approx 1.6449$, é o **Problema de Basileia** de Euler e carrega a informação complementar.

---

## 1. Definições Fundamentais

### 1.1. A Função Zeta e o Produto de Euler

$$\zeta(s) = \sum_{n=1}^{\infty}\frac{1}{n^s} = \prod_p \frac{1}{1-p^{-s}} \qquad (s > 1)$$

Em $s = 2$:

$$\zeta(2) = \frac{\pi^2}{6} = \prod_p \frac{p^2}{p^2-1}$$

### 1.2. A Dualidade Multiplicativa

$$\underbrace{\frac{6}{\pi^2}}_{\text{sobrevivência}} \times \underbrace{\frac{\pi^2}{6}}_{\text{contaminação}} = 1$$

Não são complementos aditivos ($A + B = 1$). São **recíprocos multiplicativos** ($A \times B = 1$).

### 1.3. Número Squarefree

$n$ é **squarefree** (livre de quadrados) se $\mu(n) \neq 0$, ou equivalentemente, se nenhum $p^2$ divide $n$.

---

## 2. Todas as Aparições de $6/\pi^2$

### 2.1. Densidade dos Squarefree

$$\lim_{N\to\infty} \frac{\#\{n \leq N : n \text{ é squarefree}\}}{N} = \frac{6}{\pi^2}$$

**Mecanismo**: A prob. de $p^2 \nmid n$ é $(1-1/p^2)$. Por independência (fatoração única):

$$\prod_p\left(1-\frac{1}{p^2}\right) = \frac{1}{\zeta(2)} = \frac{6}{\pi^2}$$

> **Interpretação**: ~60.79% dos inteiros não têm nenhum fator primo repetido.

### 2.2. Probabilidade de Coprimalidade (Teorema de Cesàro)

$$\Pr[\gcd(a,b) = 1] = \frac{6}{\pi^2}$$

**Mecanismo**: $\gcd(a,b) > 1$ ⟺ existe $p$ tal que $p|a$ **e** $p|b$. A prob. de $p$ dividir ambos é $1/p \times 1/p = 1/p^2$. Sobreviver a todos os primos:

$$\prod_p\left(1-\frac{1}{p^2}\right) = \frac{6}{\pi^2}$$

> **Conexão profunda com 2.1**: Squarefree = primo não colide *consigo mesmo* dentro de $n$. Coprime = primo não colide *entre dois números*. Ambos são eventos $1/p^2$.

### 2.3. Visibilidade Reticular

Um ponto $(a,b) \in \mathbb{Z}^2$ é **visível** da origem sse $\gcd(a,b) = 1$.

$$\text{Fração de pontos visíveis} = \frac{6}{\pi^2}$$

> **Interpretação geométrica**: Se você está na origem de uma grade infinita e olha em todas as direções, ~60.79% dos postes são visíveis (não bloqueados por postes mais próximos).

### 2.4. Frações de Farey

O número de frações irredutíveis $a/b$ com $0 < a/b \leq 1$ e $b \leq N$:

$$|F_N| \sim \frac{3N^2}{\pi^2} = \frac{N^2}{2} \cdot \frac{6}{\pi^2}$$

> **Interpretação**: Das $N^2/2$ frações possíveis, a fração $6/\pi^2$ são irredutíveis.

### 2.5. Série de Möbius Quadrática

$$\sum_{n=1}^{\infty} \frac{\mu(n)}{n^2} = \frac{1}{\zeta(2)} = \frac{6}{\pi^2}$$

> **Interpretação**: A "oscilação média" da função de Möbius na escala quadrática é $6/\pi^2$. Isso codifica o cancelamento entre $\mu(n) = +1$ e $\mu(n) = -1$ pesados por $1/n^2$.

### 2.6. Probabilidade de $k$ Inteiros Serem Coprimos

$$\Pr[\gcd(a_1, a_2, \ldots, a_k) = 1] = \frac{1}{\zeta(k)}$$

Para $k = 2$: $1/\zeta(2) = 6/\pi^2$. Para $k = 3$: $1/\zeta(3) \approx 0.8319$.

> A coprimalidade de **pares** ($k=2$) é o caso mais informativo — e dá $6/\pi^2$.

### 2.7. Determinante de Matrizes Aleatórias em $\mathbb{Z}$

Para uma matriz $2 \times 2$ com entradas inteiras aleatórias:

$$\Pr[\gcd(\text{minors}) = 1] \propto \frac{6}{\pi^2}$$

### 2.8. Polinômios Squarefree sobre $\mathbb{Z}$

A densidade de polinômios mônicos de grau $d$ com coeficientes em $\{-H,\ldots,H\}$ que são squarefree converge para $6/\pi^2$ quando $H \to \infty$.

---

## 3. Todas as Aparições de $\pi^2/6$

### 3.1. Problema de Basileia (Euler, 1734)

$$\sum_{n=1}^{\infty}\frac{1}{n^2} = 1 + \frac{1}{4} + \frac{1}{9} + \frac{1}{16} + \cdots = \frac{\pi^2}{6}$$

> A soma dos inversos dos quadrados perfeitos. Resolvido por Euler, conectando aritmética a $\pi$.

### 3.2. Número Médio de Divisores Quadrados

$$\lim_{N\to\infty}\frac{1}{N}\sum_{n=1}^{N}\#\{d \geq 1 : d^2 | n\} = \frac{\pi^2}{6}$$

> Cada inteiro tem, em média, $\approx 1.6449$ divisores quadrados (incluindo $d=1$).

### 3.3. O Produto de Euler Invertido

$$\prod_p \frac{p^2}{p^2-1} = \prod_p \frac{1}{1-p^{-2}} = \frac{\pi^2}{6}$$

Cada primo $p$ contribui um fator de inflação $p^2/(p^2-1)$:
- Primo 2 → $4/3 \approx 1.333$
- Primo 3 → $9/8 = 1.125$
- Primo 5 → $25/24 \approx 1.042$
- Primos grandes → $\approx 1 + 1/p^2$ (quase nenhum efeito)

### 3.4. Representações como Integrais

$$\frac{\pi^2}{6} = \int_0^{\infty} \frac{x}{e^x - 1}\,dx \qquad \text{(distribuição de Bose-Einstein)}$$

$$\frac{\pi^2}{6} = -\int_0^1 \frac{\ln x}{1-x}\,dx$$

$$\frac{\pi^2}{6} = \int_0^1\int_0^1 \frac{1}{1-xy}\,dx\,dy \qquad \text{(integral dupla de Euler)}$$

### 3.5. Física — Radiação Térmica

$\pi^2/6$ aparece na energia do corpo negro (Stefan-Boltzmann) e no efeito Casimir (energia do vácuo quântico). A soma $\sum 1/n^2$ emerge naturalmente ao quantizar modos de oscilação.

> **Conexão física**: Os modos $1/n^2$ são as "frequências quadráticas" de um sistema — a mesma estrutura que governa a contaminação quadrática dos primos.

### 3.6. Série de Ramanujan e Funções Aritméticas

$$\sum_{q=1}^{\infty}\frac{c_q(n)}{q^2}$$

envolve $\pi^2/6$ como fator de normalização, onde $c_q(n)$ é a soma de Ramanujan.

---

## 4. A Dualidade — Tabela de Espelhos

| $6/\pi^2 \approx 0.6079$ | $\pi^2/6 \approx 1.6449$ |
|---|---|
| Prob. de **zero** contaminações quadráticas | **Intensidade média** de contaminações |
| Fração dos squarefree | Soma $\sum 1/n^2$ (Basel) |
| Prob. de dois inteiros serem coprimos | Fator de inflação dos divisores quadrados |
| Fração de pontos reticulares visíveis | Curvatura total da grade quadrática |
| $\prod(1-1/p^2)$ — produto de **sobrevivência** | $\prod 1/(1-1/p^2)$ — produto de **acumulação** |
| $\sum \mu(n)/n^2$ — cancelamento de Möbius | $\sum 1/n^2$ — acumulação harmônica |
| Densidade (entre 0 e 1) | Multiplicador (≥ 1) |

> Tudo que $6/\pi^2$ mede como **probabilidade de escape**, $\pi^2/6$ mede como **carga acumulada**.

---

## 5. Conexão com o Binômio Primorial

### 5.1. A Hierarquia de Potências

O Binômio Primorial (ver [binomio_primorial.md](binomio_primorial.md)) opera com $\prod(1-1/p_i)$. Agora vemos a hierarquia completa:

| Potência $s$ | Produto $\prod(1-1/p^s)$ | Valor | Status |
|---|---|---|---|
| $s = 1$ | $\prod(1-1/p)$ | $\to 0$ | **Diverge** (Mertens: $\sim e^{-\gamma}/\ln P_k$) |
| $s = 2$ | $\prod(1-1/p^2)$ | $6/\pi^2$ | **Primeiro convergente** |
| $s = 3$ | $\prod(1-1/p^3)$ | $1/\zeta(3)$ | Convergente |
| $s = 4$ | $\prod(1-1/p^4)$ | $90/\pi^4$ | Convergente |

**O salto de $s=1$ para $s=2$ é qualitativo**: passa de divergência para convergência.

### 5.2. Binômio Primorial¹ vs Binômio Primorial²

| Propriedade | Binômio¹ $\prod(1-1/p)$ | Binômio² $\prod(1-1/p^2)$ |
|---|---|---|
| Variáveis | $x_i = 1/p_i$ | $x_i = 1/p_i^2$ |
| Base finita | $\varphi(P_k\#)/P_k\#$ | $\prod_{p \leq P_k}(1-1/p^2)$ |
| Limite $k \to \infty$ | $0$ (singular) | $6/\pi^2$ (estável) |
| Negativo (inverso) | $\sim e^\gamma \ln P_k$ (diverge) | $\pi^2/6$ (estável) |
| Uso no crivo | Elimina múltiplos de $p$ → primos | Elimina múltiplos de $p^2$ → squarefree |
| Inclusão-Exclusão | $\sum \mu(d)(P\#/d)$ | $\sum \mu(d)\lfloor N/d^2\rfloor$ |

### 5.3. O Crivo como Produto de Euler

Do documento do Binômio Primorial (Seção 7):

> *"Cada tile AND no crivo é um fator do Produto de Euler — a projeção AND é o produto de Euler finitizado em hardware."*

Isso vale também para o produto quadrático. O crivo de Eratóstenes é o Binômio¹ materializado. Um crivo que elimina $\{4, 9, 25, 49, \ldots\}$ seria o **Binômio² materializado** — e seu fundo converge para $6/\pi^2$.

---

## 6. A Tese: "Passar pelos Quadrados para Chegar nos Primos"

### 6.1. Por que $s=1$ falha

O produto $\prod(1-1/p)$ diverge porque $\sum 1/p$ diverge. Os primos são "densos demais" na escala linear para produzir uma constante finita. Isso é o conteúdo do **Teorema de Mertens**: a única informação extraível é a *taxa de divergência* ($e^{-\gamma}/\ln N$), não um valor fixo.

### 6.2. Por que $s=2$ funciona

$\sum 1/p^2$ converge ($\approx 0.4522$). A "sombra" dos primos nos quadrados é suficientemente rarefeita para produzir uma constante finita: $6/\pi^2$.

### 6.3. A Implicação

Os primos são objetos **lineares** ($p$ divide $n$ com probabilidade $1/p$), mas seu **primeiro invariante coletivo estável** é **quadrático** ($1/p^2$).

Isso significa que medir primos diretamente é como medir a velocidade — flutua demais. Medir seus quadrados é como medir a energia cinética ($\propto v^2$) — estabiliza.

### 6.4. Por que Cesàro = Squarefree?

A identidade entre as Seções 2.1 e 2.2 revela que:

- **Fator primo repetido em $n$** = primo colide consigo mesmo → evento de prob. $1/p^2$
- **Fator primo compartilhado entre $a,b$** = primo colide entre dois números → evento de prob. $1/p^2$

**São a mesma geometria.** "Dentro de um número" e "entre dois números" são topologicamente equivalentes na escala $1/p^2$. O $p^2$ não vem de "quadrados perfeitos" — vem de **pares de interações**.

---

## 7. Implicações para o Conhecimento sobre Primos

### 7.1. O Espectro de $\zeta(s)$ como Mapa dos Primos

Cada valor de $s$ revela uma camada diferente da estrutura dos primos:

| $s$ | $\zeta(s)$ | $1/\zeta(s)$ | O que revela |
|---|---|---|---|
| 1 | $\infty$ (polo) | 0 | Primos são infinitos |
| 2 | $\pi^2/6$ | $6/\pi^2$ | Densidade squarefree / coprimalidade |
| 3 | $\zeta(3)$ ≈ 1.202 | ≈ 0.832 | Densidade cubefree |
| 4 | $\pi^4/90$ | $90/\pi^4$ | Densidade 4th-power-free |
| $1/2 + it$ | Zeros? | | **Hipótese de Riemann** |

> Os zeros de $\zeta$ na linha $s = 1/2$ seriam o nível **sub-linear** — mais profundo que o quadrático. RH diz que toda a informação fina dos primos está nessa linha.

### 7.2. Constantes de Hardy-Littlewood e o Fundo $6/\pi^2$

As conjecturas de primos gêmeos, de Goldbach, etc., usam constantes da forma:

$$C = \prod_p f(p)$$

Muitas dessas constantes incluem $6/\pi^2$ como **fator de fundo**. Exemplo — a constante dos primos gêmeos:

$$C_2 = 2\prod_{p \geq 3}\frac{p(p-2)}{(p-1)^2} \approx 1.3203$$

Essa constante pode ser reescrita como $C_2 = 2 \cdot \prod_{p \geq 3}(1 - 1/(p-1)^2)$, e o fator $1/(p-1)^2$ é uma deformação de $1/p^2$. O fundo squarefree $6/\pi^2$ é a **base** sobre a qual essas constantes são construídas.

### 7.3. Normalização em Contagens de Primos

Se $\pi_2(N)$ conta primos gêmeos até $N$:

$$\pi_2(N) \sim C_2 \cdot \frac{N}{(\ln N)^2}$$

O $C_2$ contém implicitamente a informação de $6/\pi^2$ como fundo. Qualquer contagem de padrões sobre primos precisa ser **normalizada** pela taxa de sobrevivência squarefree.

### 7.4. A Função de Möbius como Detector

$\mu(n) \neq 0$ sse $n$ é squarefree. Portanto:

$$\frac{6}{\pi^2} = \sum_{n=1}^{\infty}\frac{\mu(n)}{n^2} = \text{soma ponderada do detector squarefree}$$

A função de Möbius é o **operador de inversão** no crivo. Sua média quadrática dá $6/\pi^2$, confirmando que a escala natural de $\mu$ é quadrática.

### 7.5. Implicação para o Binômio Primorial

O Binômio Primorial na potência 1 é a ferramenta de **crivo finito** — funciona para bases $\{2,3,5,\ldots,P_k\}$. Mas:

$$\text{Binômio}^1 \xrightarrow{k \to \infty} 0 \qquad \text{Binômio}^2 \xrightarrow{k \to \infty} \frac{6}{\pi^2}$$

Isso sugere que o "Binômio Primorial Quadrático" $\prod(1-1/p_i^2)$ é o objeto mais natural para estudo assintótico. Toda a estrutura do Binômio Primorial (convolução = Goldbach, simetria espelho, Hockey Stick) pode ter **análogos quadráticos** com convergência garantida.

---

## 8. Perguntas Abertas — Direções de Pesquisa

### P1. Goldbach Quadrático
Se $R(n) = \#\{(s_1,s_2) : s_1 + s_2 = n\}$ no vazio primorial é o "Goldbach no vazio", qual é o análogo quando o vazio é substituído pelos **squarefree**?

### P2. Convolução dos Squarefree
O que é $\#\{(a,b) : a+b = n, \; a,b \text{ squarefree}\}$? Qual é seu comportamento assintótico e como $6/\pi^2$ aparece como fator?

### P3. Triângulo Primorial Quadrático
Existe um "Triângulo Primorial" na escala $1/p^2$ com propriedades análogas ao da escala $1/p$?

### P4. Relação com os Zeros de $\zeta$
Os zeros de $\zeta(s)$ na linha crítica $s = 1/2 + it$ codificam flutuações dos primos. Essas flutuações são "moduladas" por $6/\pi^2$ de alguma forma? A fórmula explícita $\psi(x) = x - \sum_\rho x^\rho/\rho - \ldots$ tem termos onde $\zeta(2)$ aparece?

### P5. Convergência do Produto Finito
Para $k$ primos, $\prod_{i=1}^{k}(1-1/p_i^2)$ converge para $6/\pi^2$. Quão rápido? A taxa de convergência carrega informação sobre a distribuição dos primos?

### P6. Interpretação Física
Se $\pi^2/6$ aparece na energia do vácuo (Casimir) e na radiação do corpo negro, existe uma **analogia física** entre primos e modos de oscilação de um campo?

---

## 9. Resumo Compacto

$$\boxed{\frac{6}{\pi^2} = \prod_p\left(1-\frac{1}{p^2}\right) = \Pr[\text{squarefree}] = \Pr[\text{coprime}] = \frac{1}{\zeta(2)}}$$

- É o **primeiro invariante finito** que o espectro dos primos produz
- Mede a **sombra quadrática** coletiva de todos os primos
- Funciona como **normalizador de fundo** para qualquer contagem aritmética
- Conecta a aritmética dos primos ($\prod_p$) à geometria ($\pi$)
- É o **piso de convergência** do Binômio Primorial

> **Em uma frase**: $6/\pi^2$ é a primeira medida estável que os primos nos dão — e ela é quadrática.

---

## Referências Internas

- [binomio_primorial.md](binomio_primorial.md) — O Multinomial de Newton aplicado aos primos
- [duas_forcas_padrao_N.md](duas_forcas_padrao_N.md) — Framework F⁺ vs F⁻
- [serie_geometrica_primorial_v3.md](serie_geometrica_primorial_v3.md) — Série geométrica e convergência

## Referências Externas

- Euler, L. (1734) — Solução do Problema de Basileia: $\zeta(2) = \pi^2/6$
- Cesàro, E. (1881) — Probabilidade de coprimalidade
- Mertens, F. (1874) — Terceiro Teorema: $\prod(1-1/p) \sim e^{-\gamma}/\ln N$
- Hardy & Wright, *An Introduction to the Theory of Numbers*, Cap. 18
