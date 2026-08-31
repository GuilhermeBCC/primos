---
id: CCL-relacao-quadrado-primo
tipo_documento: investigacao.tese_argumentativa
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
> - **origem legada:** `obsidian/brain/concluidas/relacao_quadrado_primo/relacao_quadrado_primo.md`
> - **digest da origem:** `2ad0b32829e189f1…`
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
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# A Relação Quadrado–Primo

> **Pesquisa: Por que os primos se manifestam primeiro na escala quadrática?**
> 2026-05-09
> Documentos base: [constante_quadratica_6_pi2.md](constante_quadratica_6_pi2.md) · [binomio_primorial.md](binomio_primorial.md)

---

## Tese

> **Os primos não têm relação direta com os inteiros na escala linear.**
> **O primeiro invariante convergente dos primos é quadrático.**
> **Precisamos passar pelos quadrados para chegar nos primos.**

$$\prod_p\left(1-\frac{1}{p}\right) = 0 \qquad \text{(linear — diverge)}$$

$$\prod_p\left(1-\frac{1}{p^2}\right) = \frac{6}{\pi^2} \qquad \text{(quadrática — primeira convergência)}$$

A constante $6/\pi^2$ é a **sombra quadrática dos primos sobre os inteiros**.

---

## Parte I — O Crivo Quadrático

### 1. Squarefree = Primalidade sem Repetição

Um inteiro $n = p_1^{a_1} p_2^{a_2} \cdots p_k^{a_k}$ é **squarefree** se e somente se:

$$a_1 = a_2 = \cdots = a_k = 1$$

Ou seja, $n$ é um **produto de primos distintos**. Isso define uma hierarquia:

| Camada $\omega(n)$ | Forma | Nome | Exemplo |
|---|---|---|---|
| 0 | $1$ | Unidade | $1$ |
| 1 | $p$ | Primo | $7$ |
| 2 | $pq$ | Semiprimo squarefree | $15 = 3 \cdot 5$ |
| 3 | $pqr$ | Triplo squarefree | $30 = 2 \cdot 3 \cdot 5$ |
| $k$ | $p_1 p_2 \cdots p_k$ | $k$-squarefree | $2310 = 2\cdot3\cdot5\cdot7\cdot11$ |

> **Os primos são a primeira camada não trivial do universo squarefree.**

O conjunto squarefree é:

$$\text{squarefree} = \bigcup_{k \geq 0} \{n : \omega(n) = k, \; \text{todos } a_i = 1\}$$

### 2. Dois Crivos, Duas Perguntas

| Crivo | Elimina | Pergunta | Fundo |
|---|---|---|---|
| **Eratóstenes** | Múltiplos de $p$ | "O número é primo?" | $\to 0$ (primos raros) |
| **Squarefree** | Múltiplos de $p^2$ | "Algum primo se repetiu?" | $\to 6/\pi^2$ (squarefree densos) |

O crivo de Eratóstenes opera na escala $1/p$ — remove $1/p$ dos candidatos para cada primo.
O crivo squarefree opera na escala $1/p^2$ — remove $1/p^2$ dos candidatos para cada primo.

O segundo é quadraticamente mais fraco. Por isso **sobrevivem ~60.79%** em vez de ~0%.

### 3. A Correção por Raiz Quadrada

No crivo de primalidade, para testar até $x$ precisamos de primos até $\sqrt{x}$, porque todo composto $n \leq x$ tem um fator $\leq \sqrt{n}$.

No crivo squarefree, para contar squarefree até $x$ precisamos de primos $p$ com $p^2 \leq x$, ou seja:

$$p \leq \sqrt{x}$$

> **O fundo squarefree até $x$ é controlado pelos primos até $\sqrt{x}$.**

Ambos os crivos param em $\sqrt{x}$, mas por razões diferentes:
- Primalidade: todo composto tem um fator pequeno
- Squarefree: só $p^2 \leq x$ pode contaminar

---

## Parte II — A Constante Dupla

### 4. As Duas Faces de $\zeta(2)$

A função zeta em $s = 2$ tem duas representações:

$$\zeta(2) = \underbrace{\sum_{n=1}^{\infty} \frac{1}{n^2}}_{\text{face aditiva (inteiros)}} = \underbrace{\prod_p \frac{1}{1-p^{-2}}}_{\text{face multiplicativa (primos)}} = \frac{\pi^2}{6}$$

A **mesma constante** conecta o mundo aditivo dos inteiros com o mundo multiplicativo dos primos. Invertendo:

$$\frac{1}{\zeta(2)} = \sum_{n=1}^{\infty}\frac{\mu(n)}{n^2} = \prod_p\left(1-\frac{1}{p^2}\right) = \frac{6}{\pi^2}$$

### 5. O Detector de Möbius

A função de Möbius $\mu(n)$ classifica completamente os inteiros:

$$\mu(n) = \begin{cases} 1 & n = 1 \\ (-1)^k & n = p_1 p_2 \cdots p_k \text{ (primos distintos)} \\ 0 & p^2 \mid n \text{ (não squarefree)} \end{cases}$$

Portanto $\mu(n)^2$ é o **detector squarefree**:

$$\mu(n)^2 = \begin{cases} 1 & n \text{ é squarefree} \\ 0 & n \text{ não é squarefree} \end{cases}$$

E a contagem:

$$\sum_{n \leq x} \mu(n)^2 \sim \frac{6}{\pi^2} \cdot x$$

> A função de Möbius é o operador de inversão do crivo. Sua norma quadrática produz exatamente $6/\pi^2$.

### 6. As Dualidades Completas

#### 6.1. Dualidade Sobrevivência × Contaminação

| $6/\pi^2 \approx 0.6079$ | $\pi^2/6 \approx 1.6449$ |
|---|---|
| Prob. de **zero** contaminações quadráticas | **Intensidade média** de contaminações quadráticas |
| $\prod_p(1 - 1/p^2)$ — sobrevivência | $\prod_p 1/(1-1/p^2)$ — acumulação |
| Densidade (entre 0 e 1) | Multiplicador ($\geq 1$) |
| $\sum \mu(n)/n^2$ — cancelamento | $\sum 1/n^2$ — acumulação |

#### 6.2. Dualidade Aditiva × Multiplicativa

| Lado Aditivo (Inteiros) | Lado Multiplicativo (Primos) |
|---|---|
| $\sum 1/n^2 = \pi^2/6$ | $\prod_p p^2/(p^2-1) = \pi^2/6$ |
| $\sum \mu(n)/n^2 = 6/\pi^2$ | $\prod_p (1-1/p^2) = 6/\pi^2$ |
| Soma sobre **todos** os inteiros | Produto sobre **apenas** primos |

> A igualdade $\sum = \prod$ é o **Teorema Fundamental da Aritmética em forma analítica**.

#### 6.3. Dualidade Interno × Externo (Cesàro)

| Squarefree | Coprimalidade (Cesàro) |
|---|---|
| Primo $p$ colide **consigo mesmo** dentro de $n$ | Primo $p$ colide **entre** $a$ e $b$ |
| $p$ aparece $\geq 2$ vezes em $n$ | $p$ divide $a$ **e** $b$ |
| Prob. por primo: $1/p \times 1/p = 1/p^2$ | Prob. por primo: $1/p \times 1/p = 1/p^2$ |
| Produto: $\prod(1-1/p^2) = 6/\pi^2$ | Produto: $\prod(1-1/p^2) = 6/\pi^2$ |

> **São geometricamente idênticos.** O $p^2$ não vem de "quadrados perfeitos" — vem de **pares de interações** do mesmo primo. Duas ocorrências de $p$, seja "dentro" de um número ou "entre" dois números.

---

## Parte III — A Hierarquia de Potências

### 7. Mundos por Potência

Para cada $k \geq 2$, os números **$k$-free** (livres de $k$-ésimas potências) têm densidade $1/\zeta(k)$:

| $k$ | Condição | Densidade $1/\zeta(k)$ | Valor |
|---|---|---|---|
| 2 | $p^2 \nmid n$ (squarefree) | $6/\pi^2$ | $\approx 0.6079$ |
| 3 | $p^3 \nmid n$ (cubefree) | $1/\zeta(3)$ | $\approx 0.8319$ |
| 4 | $p^4 \nmid n$ | $90/\pi^4$ | $\approx 0.9239$ |
| 5 | $p^5 \nmid n$ | $1/\zeta(5)$ | $\approx 0.9640$ |
| $k \to \infty$ | Quase nada eliminado | $\to 1$ | Quase todos sobrevivem |

E o caso $k=1$ (seria "1-free", ou seja, não divisível por nenhum $p^1$):

| 1 | $p \nmid n$ (nenhum fator primo) | $\prod(1-1/p) = 0$ | Só $n=1$ sobrevive |

> O salto $k=1 \to k=2$ é **qualitativo**: de zero para $6/\pi^2$. É a transição entre divergência e convergência.

### 8. A Transição $s=1$ como Barreira

No produto de Euler $\prod_p(1-p^{-s})$:

- Para $s \leq 1$: o produto diverge a zero (cada fator contribui "demais")
- Para $s > 1$: o produto converge (cada fator contribui "pouco o suficiente")

O ponto $s = 1$ é a **barreira de convergência** — é onde $\zeta(s)$ tem seu polo. A série $\sum 1/p$ diverge, mas $\sum 1/p^2$ converge.

O valor $s = 2$ é o **primeiro inteiro acima da barreira**, e produz a primeira constante fechada: $\pi^2/6$.

> Medir primos diretamente ($s=1$) é como medir a velocidade instantânea — flutua demais. Medir seus quadrados ($s=2$) é como medir a energia cinética ($\propto v^2$) — estabiliza.

---

## Parte IV — Conexão com o Binômio Primorial

### 9. Binômio Primorial¹ vs Binômio Primorial²

O [Binômio Primorial](binomio_primorial.md) estabeleceu que $\prod(1-1/p_i)$ é o Multinomial de Newton com $x_i = 1/p_i$. Agora vemos dois níveis:

**Binômio¹** — variáveis $x_i = 1/p_i$:

$$\prod_{p \leq P_k}\left(1-\frac{1}{p}\right) = \frac{\varphi(P_k\#)}{P_k\#} \xrightarrow{k \to \infty} 0$$

**Binômio²** — variáveis $x_i = 1/p_i^2$:

$$\prod_{p \leq P_k}\left(1-\frac{1}{p^2}\right) \xrightarrow{k \to \infty} \frac{6}{\pi^2}$$

| Propriedade | Binômio¹ $\prod(1-1/p)$ | Binômio² $\prod(1-1/p^2)$ |
|---|---|---|
| Variáveis | $x_i = 1/p_i$ | $x_i = 1/p_i^2$ |
| Limite | $0$ (singular) | $6/\pi^2$ (estável) |
| Inverso | $\sim e^\gamma \ln P_k$ (diverge) | $\pi^2/6$ (estável) |
| Crivo | Múltiplos de $p$ → primos | Múltiplos de $p^2$ → squarefree |
| Inclusão-Exclusão | $\sum \mu(d)(P\#/d)$ | $\sum \mu(d)\lfloor N/d^2\rfloor$ |

### 10. Toda Estrutura do Binômio Primorial Tem Análogo Quadrático

| Estrutura (Binômio¹) | Análogo Quadrático (Binômio²) | Status |
|---|---|---|
| Inclusão-Exclusão: $\varphi(P\#)$ | Contagem squarefree por Möbius | ✅ Clássico |
| Convolução = Goldbach no vazio | Convolução squarefree: $\#\{a+b=n\}$ | 🔍 A explorar |
| Simetria espelho $s \leftrightarrow P\# - s$ | Simetria squarefree? | 🔍 A explorar |
| Hockey Stick (último nível domina) | Análogo com $\mu^2$? | 🔍 A explorar |
| Negativo = $\zeta(1)$ (polo) | Negativo = $\zeta(2) = \pi^2/6$ | ✅ |

---

## Parte V — Aparições de $6/\pi^2$ e $\pi^2/6$

### 11. Mapa Completo de $6/\pi^2$

| # | Aparição | Mecanismo |
|---|---|---|
| 1 | Densidade dos squarefree | $\prod(1-1/p^2)$ — crivo por $p^2$ |
| 2 | Prob. de coprimalidade (Cesàro) | Colisão de pares: $1/p \times 1/p$ |
| 3 | Visibilidade reticular | $\gcd(a,b)=1$ na grade $\mathbb{Z}^2$ |
| 4 | Frações de Farey | $\|F_N\| \sim 3N^2/\pi^2$ |
| 5 | Soma de Möbius quadrática | $\sum \mu(n)/n^2 = 6/\pi^2$ |
| 6 | Prob. $k$-coprimalidade ($k=2$) | $1/\zeta(2)$ |
| 7 | Polinômios squarefree | Densidade sobre $\mathbb{Z}[x]$ |
| 8 | Matrizes inteiras com determinante coprimo | Generalização de Cesàro |

### 12. Mapa Completo de $\pi^2/6$

| # | Aparição | Mecanismo |
|---|---|---|
| 1 | Problema de Basileia | $\sum 1/n^2$ |
| 2 | Nº médio de divisores quadrados | $\lim \frac{1}{N}\sum \#\{d: d^2 \mid n\}$ |
| 3 | Produto de Euler em $s=2$ | $\prod p^2/(p^2-1)$ |
| 4 | Integral de Bose-Einstein | $\int_0^\infty x/(e^x-1)\,dx$ |
| 5 | Integral dupla de Euler | $\int_0^1\int_0^1 1/(1-xy)\,dx\,dy$ |
| 6 | Integral logarítmica | $-\int_0^1 \ln(x)/(1-x)\,dx$ |
| 7 | Energia do vácuo (Casimir) | Modos de oscilação $\propto 1/n^2$ |
| 8 | Radiação do corpo negro | Fator na lei de Stefan-Boltzmann |

---

## Parte VI — Implicações para a Teoria dos Primos

### 13. Os Primos São "Demais" para Medição Direta

O produto $\prod(1-1/p) \to 0$ significa que os primos, coletivamente, são **densos demais** na escala linear para produzir uma medida finita. Toda informação é perdida — o produto colapsa a zero.

Mas na escala quadrática, a "pressão" dos primos enfraquece o suficiente para produzir um número finito: $6/\pi^2$. Isso é análogo à renormalização em física — precisamos "regularizar" a escala para obter uma medida finita.

### 14. Constantes de Hardy-Littlewood e o Fundo $6/\pi^2$

As constantes conjecturais para padrões de primos (gêmeos, constelações) são da forma $\prod_p f(p)$. Muitas contêm $6/\pi^2$ como **fator de fundo**:

- **Primos gêmeos**: $C_2 = 2\prod_{p\geq 3} p(p-2)/(p-1)^2$
- O fator $1/(p-1)^2$ é uma deformação de $1/p^2$, e o fundo squarefree está implícito

> As constantes de Hardy-Littlewood são construídas **sobre** o fundo $6/\pi^2$.

### 15. O Espectro de $\zeta$ como Mapa dos Primos

| $s$ | $\zeta(s)$ | $1/\zeta(s)$ | Revela |
|---|---|---|---|
| $1$ | $\infty$ | $0$ | Primos são infinitos (polo) |
| $2$ | $\pi^2/6$ | $6/\pi^2$ | Sombra quadrática — squarefree |
| $3$ | Apéry ≈ 1.202 | ≈ 0.832 | Sombra cúbica — cubefree |
| $1/2+it$ | Zeros? | — | **RH**: toda informação fina |

> Os zeros na linha $s = 1/2$ codificam a estrutura **sub-linear** dos primos — mais profunda que a quadrática.

### 16. A Formulação Final

$$\boxed{6/\pi^2 = \prod_p\left(1-\frac{1}{p^2}\right)}$$

Esta identidade diz: **para cada primo $p$, remova a fração $1/p^2$ dos inteiros contaminados por $p^2$. O produto de todas essas sobrevivências é $6/\pi^2$.**

É a **ação coletiva de todos os primos na camada quadrática** — a primeira camada onde essa ação é mensurável.

Os primos como blocos fundamentais: $n = \prod p^{a_p}$.
Os squarefree como produto sem repetição: $a_p \in \{0, 1\}$.
Os primos como caso $\omega = 1$ do squarefree.

> **Em uma frase**: $6/\pi^2$ é a sombra quadrática dos primos sobre os inteiros — a primeira medida estável que os primos nos dão.

---

## Parte VII — Programa de Pesquisa

### Questões Abertas

| ID | Questão | Abordagem |
|---|---|---|
| Q1 | **Goldbach quadrático**: $R_{sq}(n) = \#\{a+b=n : a,b \text{ squarefree}\}$ — qual o comportamento? | Computacional: calcular $R_{sq}(n)$ para $n \leq 10^6$ |
| Q2 | **Triângulo Primorial²**: existe análogo da estrutura binomial para $\prod(1-1/p^2)$? | Teórico: expandir como Inclusão-Exclusão |
| Q3 | **Taxa de convergência**: $\prod_{p \leq P_k}(1-1/p^2) \to 6/\pi^2$ — a velocidade revela algo sobre distribuição dos primos? | Computacional: medir erro vs $P_k$ |
| Q4 | **Simetria espelho quadrática**: o conjunto squarefree tem alguma simetria análoga a $s \leftrightarrow P\# - s$? | Teórico + computacional |
| Q5 | **Fator de normalização em gaps**: gaps entre primos precisam ser normalizados por $6/\pi^2$? | Conectar com pesquisa de [primos_gaps](../primos_gaps/) |
| Q6 | **Mundo fictício com $k$ primos**: $\prod_{i=1}^{k}(1-1/p_i^2)$ — como essa constante parcial se comporta? | Computacional: tabela de valores parciais |

### Verificações Computacionais Propostas

1. **Verificar Cesàro empiricamente**: gerar $N$ pares aleatórios, contar $\gcd=1$, confirmar convergência para $6/\pi^2$
2. **Contar squarefree até $N$**: verificar que $Q(N)/N \to 6/\pi^2$
3. **Calcular produto parcial**: $\prod_{p \leq P_k}(1-1/p^2)$ para $k = 1, \ldots, 100$ e medir convergência
4. **Goldbach squarefree**: contar representações $a+b=n$ com ambos squarefree
5. **Divisores quadrados médios**: verificar que a média converge para $\pi^2/6$

---

## Referências

### Internas
- [constante_quadratica_6_pi2.md](constante_quadratica_6_pi2.md) — Mapa de todas as aparições
- [binomio_primorial.md](binomio_primorial.md) — O Multinomial de Newton aplicado aos primos
- [duas_forcas_padrao_N.md](../teorias/duas_forcas_padrao_N.md) — Framework F⁺ vs F⁻

### Externas
- Euler, L. (1734) — $\zeta(2) = \pi^2/6$ (Problema de Basileia)
- Cesàro, E. (1881) — Probabilidade de coprimalidade
- Mertens, F. (1874) — $\prod(1-1/p) \sim e^{-\gamma}/\ln N$
- Hardy, G.H. & Wright, E.M. — *An Introduction to the Theory of Numbers*, Cap. 18
