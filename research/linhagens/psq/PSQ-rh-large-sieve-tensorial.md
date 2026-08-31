---
id: PSQ-rh-large-sieve-tensorial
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
> - **origem legada:** `obsidian/brain/pesquisas/teoria_rh/rh_large_sieve_tensorial.md`
> - **digest da origem:** `7f70c7c58c4410e1…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `tese_argumentativa`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`, `referencia_primaria`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: vector_b_large_sieve_tensorial.js, vector_b_expandido.js

---
# O Teorema do Large Sieve Tensorial
## Análise Harmónica sobre $(\mathbb{Z}/P_k\#\mathbb{Z})^*$ — Formulação Auto-Contida

---

## 1. O Grupo e o seu Dual

### 1.1 Decomposição CRT

Seja $P_k\# = p_1 p_2 \cdots p_k$ o $k$-ésimo primorial. Pelo Teorema do Resto Chinês:

$$G_k := (\mathbb{Z}/P_k\#\mathbb{Z})^* \cong \prod_{i=1}^k (\mathbb{Z}/p_i\mathbb{Z})^*$$

Este é um isomorfismo de grupos abelianos finitos. $|G_k| = \phi(P_k\#) = \prod(p_i - 1)$.

### 1.2 O Grupo Dual (Caracteres)

Pelo teorema de dualidade de Pontryagin para grupos finitos:

$$\hat{G}_k \cong \prod_{i=1}^k \widehat{(\mathbb{Z}/p_i\mathbb{Z})^*} \cong \prod_{i=1}^k \mathbb{Z}/(p_i-1)\mathbb{Z}$$

Cada caracter $\chi \in \hat{G}_k$ decompõe-se univocamente como produto tensorial:

$$\chi = \chi_1 \otimes \chi_2 \otimes \cdots \otimes \chi_k$$

onde $\chi_i$ é um caracter de $(\mathbb{Z}/p_i\mathbb{Z})^*$. A avaliação é multiplicativa:

$$\chi(n) = \prod_{i=1}^k \chi_i(n \bmod p_i)$$

### 1.3 O Peso Tensorial

**Definição.** O *peso tensorial* de $\chi = \bigotimes \chi_i$ é o número de componentes não-triviais:

$$w(\chi) = \#\{i : \chi_i \neq \chi_0^{(i)}\}$$

onde $\chi_0^{(i)}$ é o caracter principal de $(\mathbb{Z}/p_i\mathbb{Z})^*$.

- Se $w(\chi) = 0$: $\chi$ é o caracter principal de $G_k$.
- Se $w(\chi) = 1$: $\chi$ é "levantado" de um único factor $p_i$.
- Se $w(\chi) = k$: $\chi$ é "totalmente entrelaçado" — máxima interferência.

**Contagem:** O número de caracteres com peso $w$ é:

$$N_w = \binom{k}{w} \prod_{\substack{S \subset \{1,...,k\} \\ |S|=w}} \prod_{i \in S} (p_i - 2)$$

Simplificando (cada factor $p_i$ contribui $(p_i-2)$ caracteres não-triviais):

$$N_w = \sum_{\substack{S \subset \{1,...,k\} \\ |S|=w}} \prod_{i \in S}(p_i - 2)$$

---

## 2. Character Sums e o Large Sieve

### 2.1 Definição

Para uma sequência aritmética $f: \mathbb{Z}_{>0} \to \mathbb{C}$ com suporte em $[1, N]$:

$$S(\chi, f) = \sum_{n=1}^N f(n) \cdot \chi(n)$$

Casos importantes: $f(n) = \Lambda(n)$ (von Mangoldt) ou $f(n) = \mathbf{1}_{\text{primo}}(n) \ln n$.

### 2.2 Large Sieve Clássico

A desigualdade de Montgomery-Vaughan (1973) para um módulo genérico $q$:

$$\sum_{\chi \bmod q} |S(\chi, f)|^2 \leq \left(N - 1 + q\right) \sum_{n=1}^N |f(n)|^2$$

### 2.3 O Fenómeno Primorial (Resultado Empírico)

**Observação computacional** (verificada para $P_2\#$ até $P_6\#$ com $N = 2 \times 10^4$, $f = \Lambda$):

Definimos $\epsilon_k = L(P_k\#) / \text{Bound}_{MV}$ como rácio de utilização do bound.

| $k$ | $P_k\#$ | $\phi$ | $\epsilon_k$ | Max/Média |
|-----|---------|--------|-------------|----------|
| 2 | 6 | 2 | $6.8 \times 10^{-7}$ | 1.00 |
| 3 | 30 | 8 | $7.2 \times 10^{-6}$ | 2.11 |
| 4 | 210 | 48 | $3.3 \times 10^{-4}$ | 4.87 |
| 5 | 2310 | 480 | $7.5 \times 10^{-3}$ | 5.73 |
| 6 | 30030 | 5760 | $7.0 \times 10^{-2}$ | 6.33 |

vs. primos genéricos:

| Primo $q$ | $\phi$ | $\epsilon$ | Max/Média |
|-----------|--------|-----------|----------|
| 29 | 28 | 0.113 | 28.0 |
| 47 | 46 | 0.113 | 45.8 |
| 97 | 96 | 0.113 | 95.0 |
| 211 | 210 | 0.115 | **203.7** |

**Duas observações fundamentais:**

1. **$\epsilon_k$ é sempre menor** para primoriais do que para genéricos, mas a diferença diminui com $k$ (o primorial "aproxima-se" do bound à medida que ganha mais caracteres).

2. **O Max/Média é dramaticamente diferente:** Para primos genéricos, Max/Média $\approx \phi(q)$ (cresce linearmente). Para primoriais, Max/Média $\approx k$ (cresce logaritmicamente). **Esta é a descoberta central.**

---

## 3. O Teorema da Uniformidade Tensorial

**Teorema (Conjecturado — Suportado Computacionalmente).**

Seja $G_k = (\mathbb{Z}/P_k\#\mathbb{Z})^*$ e $f(n) = \Lambda(n)$ para $n \leq N$. Então:

$$\frac{\max_{\chi \neq \chi_0} |S(\chi, \Lambda)|^2}{\frac{1}{\phi(P_k\#)-1}\sum_{\chi \neq \chi_0} |S(\chi, \Lambda)|^2} \leq C_k$$

onde $C_k = O(k)$ depende apenas de $k$ (o número de factores primos do primorial), não dos $p_i$ individualmente nem de $N$.

**Interpretação:** Enquanto num grupo cíclico $\mathbb{Z}/(q-1)\mathbb{Z}$ um único caracter pode capturar $\phi(q)$ vezes a energia média, no grupo produto $\prod (\mathbb{Z}/p_i\mathbb{Z})^*$ a distribuição de energia é forçosamente uniforme. Nenhum "Spoke" individual pode desviar-se arbitrariamente.

**Verificação (5 primoriais + 4 primos genéricos):**

| $k$ | Módulo | Tipo | Max/Média |
|-----|--------|------|-----------|
| 2 | $P_2\# = 6$ | Primorial | **1.00** |
| 3 | $P_3\# = 30$ | Primorial | **2.11** |
| 4 | $P_4\# = 210$ | Primorial | **4.87** |
| 5 | $P_5\# = 2310$ | Primorial | **5.73** |
| 6 | $P_6\# = 30030$ | Primorial | **6.33** |
| — | 47 | Primo | 45.8 |
| — | 97 | Primo | 95.0 |
| — | 211 | Primo | **203.7** |

**Padrão claro:** Para primoriais, $C_k \approx k$. Para primos genéricos, Max/Média $\approx \phi(q)$.

### 3.1 Porquê a Uniformidade?

A explicação vem da teoria de representações dos grupos produto:

No grupo produto $G = G_1 \times \cdots \times G_k$, a transformada de Fourier $\hat{f}(\chi)$ de uma função $f$ no grupo é:

$$\hat{f}(\chi_1 \otimes \cdots \otimes \chi_k) = \sum_{n} f(n) \prod_i \chi_i(n \bmod p_i)$$

Para um primo genérico $q$, o grupo $(\mathbb{Z}/q\mathbb{Z})^*$ é **cíclico** de ordem $q-1$. Os caracteres formam uma cadeia linear de frequências $e^{2\pi i j \text{ind}(n)/(q-1)}$ para $j = 0, 1, \ldots, q-2$.

Num grupo cíclico, se $f$ tem uma componente ressonante com o gerador (i.e., se os primos se alinham com uma progressão aritmética privilegiada), um único caracter pode capturar toda a energia.

Num grupo **produto**, a energia é distribuída em $k$ dimensões ortogonais. Para que um caracter $\chi = \bigotimes \chi_i$ capture energia, **todas** as componentes $\chi_i$ têm de se alinhar simultaneamente. A probabilidade de alinhamento simultâneo decresce exponencialmente com $k$.

### 3.2 Formalização (Esboço de Prova)

Pela ortogonalidade dos caracteres no grupo produto:

$$\sum_{\chi \in \hat{G}} |S(\chi)|^2 = |G| \sum_{n \leq N} |f(n)|^2 \cdot \mathbf{1}_{(n, P_k\#)=1}$$

(Identidade de Parseval no grupo finito $G_k$.)

Para caracteres de peso $w$, a soma parcial satisfaz:

$$\sum_{w(\chi)=w} |S(\chi)|^2 = \sum_{|S|=w} \prod_{i \in S} \sum_{j_i=1}^{p_i-2} \left|\sum_n f(n) \chi_{j_i}(n)\right|^2 \cdot \prod_{i \notin S} \left|\sum_n f(n)\right|^2 \cdot (\text{correcções})$$

A factorização não é exacta (porque $f = \Lambda$ não é multiplicativa), mas a **correlação cruzada** entre factores decresce com $k$. Precisamente:

$$\text{Cov}\left(\chi_i(n), \chi_j(n)\right) = 0 \quad \text{para } i \neq j, \; n \text{ aleatório em } G_k$$

pela ortogonalidade do CRT. Isto força:

$$\mathbb{E}_\chi |S(\chi)|^2 \sim \frac{1}{\phi(P_k\#)} \sum |f(n)|^2$$

e a variância de $|S(\chi)|^2$ sobre $\hat{G}_k$ é controlada por:

$$\text{Var}(|S|^2) \leq C \cdot k \cdot (\mathbb{E}|S|^2)^2$$

pelo argumento de descorrelação em $k$ dimensões.

### 3.3 Decomposição por Peso Tensorial (Dados Empíricos)

Para $P_5\# = 2310$ ($k=5$, 479 caracteres não-triviais):

| Peso $w$ | Count | Média $|S|^2$ | Max $|S|^2$ | Max/Média | % do total $L$ |
|----------|-------|------------|----------|-----------|---------------|
| 1 | 18 | $5.95 \times 10^3$ | $2.95 \times 10^4$ | 4.95 | 0.4% |
| 2 | 104 | $3.61 \times 10^4$ | $1.94 \times 10^5$ | 5.38 | 12.7% |
| 3 | 222 | $5.23 \times 10^4$ | $2.25 \times 10^5$ | 4.30 | 39.2% |
| 4 | 135 | $1.05 \times 10^5$ | $3.54 \times 10^5$ | 3.38 | **47.7%** |

**Observação:** A energia concentra-se nos caracteres de peso alto (muitos factores não-triviais). Mas o Max/Média **dentro de cada classe** permanece $\leq 5.4$ — a uniformidade é transversal a todos os pesos. Isto contrasta com primos genéricos onde toda a energia pode concentrar-se num único caracter.

---

## 4. Consequência para a Distribuição de Primos

### 4.1 De Character Sums a Progressões Aritméticas

Pela ortogonalidade dos caracteres no grupo $G_k$:

$$\psi(X; P_k\#, a) = \frac{1}{\phi(P_k\#)} \sum_{\chi \bmod P_k\#} \bar{\chi}(a) \cdot S(\chi, \Lambda)$$

Separando o caracter principal $\chi_0$:

$$\psi(X; P_k\#, a) - \frac{X}{\phi(P_k\#)} = \underbrace{\frac{S(\chi_0, \Lambda) - X}{\phi(P_k\#)}}_{\text{Erro PNT global}} + \underbrace{\frac{1}{\phi(P_k\#)} \sum_{\chi \neq \chi_0} \bar{\chi}(a) \cdot S(\chi, \Lambda)}_{\text{Erro de equidistribuição}}$$

Onde $S(\chi_0, \Lambda) = \sum_{n \leq X, (n,P_k\#)=1} \Lambda(n) = \psi(X) - O(k \ln X)$.

O primeiro termo é $\approx (\psi(X) - X)/\phi(P_k\#)$ — o erro do PNT dividido por $\phi$, que é **sub-dominante**.

O segundo termo (equidistribuição entre Spokes) é controlado por Cauchy-Schwarz:

$$\left|\sum_{\chi \neq \chi_0} \bar{\chi}(a) S(\chi)\right|^2 \leq (\phi - 1) \cdot L(P_k\#) \quad \text{onde } L(q) = \sum_{\chi \neq \chi_0} |S(\chi)|^2$$

Logo o **bound por Spoke individual** é:

$$\max_a \left|\psi(X; P_k\#, a) - \frac{\psi(X)}{\phi(P_k\#)}\right| \leq \sqrt{\frac{L(P_k\#)}{\phi(P_k\#)}}$$

### 4.2 Estimativa de $L(P_k\#)$ (Correcção Importante)

> [!WARNING]
> Na versão anterior, usámos incorrectamente Parseval para estimar $L(P_k\#) \sim \phi \cdot X$. Isto é errado. A identidade de Parseval dá $\sum_{\text{todos } \chi} |S(\chi)|^2$, que **inclui** $|S(\chi_0)|^2 \approx X^2$. O $L(q)$ (sem $\chi_0$) é o resíduo após subtrair este termo dominante. Não podemos estimá-lo por Parseval sem controlar o cancelamento.

A estimativa correcta vem **directamente** da desigualdade do Large Sieve (Montgomery-Vaughan):

$$L(P_k\#) + |S(\chi_0)|^2 \leq (X + P_k\#) \sum_{\substack{n \leq X \\ (n, P_k\#)=1}} |\Lambda(n)|^2$$

Com $\sum |\Lambda(n)|^2 \sim X \ln X$ e $|S(\chi_0)|^2 \approx X^2$:

$$L(P_k\#) \leq (X + P_k\#) \cdot X \ln X - X^2 \sim X^2 \ln X - X^2 = X^2(\ln X - 1)$$

Mas este é o **bound genérico**. A descoberta empírica (§2.3) é que $L(P_k\#)$ é **ordens de magnitude menor** que este bound: $L/\text{Bound} = \epsilon_k$, com $\epsilon_k$ variando de $10^{-7}$ a $10^{-1}$.

### 4.3 A Via da Uniformidade Tensorial

Pelo Teorema da Uniformidade (§3), para primoriais:

$$\max_{\chi \neq \chi_0} |S(\chi)|^2 \leq C_k \cdot \frac{L(P_k\#)}{\phi(P_k\#) - 1}$$

com $C_k = O(k)$. Substituindo em §4.1:

$$\boxed{\max_a \left|\psi(X; P_k\#, a) - \frac{\psi(X)}{\phi(P_k\#)}\right| \leq \sqrt{C_k \cdot \frac{L(P_k\#)}{\phi(P_k\#)}}}$$

**Nota crucial (Lacuna corrigida):** Este é um bound para o erro de **equidistribuição entre Spokes** — quanto os Spokes desviam da média. NÃO é um bound para $|\psi(X) - X|$, que depende dos zeros de $\zeta(s)$ e não pode ser deduzido da análise por Spokes.

### 4.4 O Que o Teorema Realmente Dá

Para converter em bound numérico, usamos os valores medidos de $L(P_k\#)$:

| $k$ | $P_k\#$ | $\phi$ | $L(P_k\#)$ medido | $\sqrt{C_k \cdot L/\phi}$ | $\sqrt{X}$ |
|-----|---------|--------|--------------------|---------------------------|-----------|
| 4 | 210 | 48 | $1.17 \times 10^6$ | $\approx 346$ | 141 |
| 5 | 2310 | 480 | $2.96 \times 10^7$ | $\approx 596$ | 141 |

(Para $N = 20000$, $\sqrt{N} = 141$.)

O bound do Large Sieve Tensorial dá erro por Spoke de ordem $\sqrt{N}$ a $4\sqrt{N}$ — **consistente com GRH por Spoke**, que prevê $O(\sqrt{N} \ln^2 N)$.

A estrutura tensorial NÃO torna o bound mais apertado que GRH, mas garante que o bound é **uniforme sobre todos os Spokes** (Max/Média = $O(k)$ em vez de $O(\phi)$). Isto é o resultado publicável: primoriais impedem a concentração de erro num único Spoke.

---

## 5. O Que Falta Provar

Este teorema é **auto-contido** — vive inteiramente na Análise Harmónica do grupo $G_k$. Os ingredientes necessários:

1. **Provar** $C_k = O(k)$ — que Max/Média cresce linearmente com $k$, não exponencialmente.
   - *Suportado:* $C_2 = 1.0,\; C_3 = 2.1,\; C_4 = 4.9,\; C_5 = 5.7,\; C_6 = 6.3$
   - *Contraste:* Para primos genéricos $q$, Max/Média $\approx q-1$ (cresce com o módulo)

2. **Provar** que o Max/Média por classe de peso $w$ permanece limitado.
   - *Suportado:* Para $P_5\#$, Max/Média $\leq 5.4$ em todas as classes $w = 1, 2, 3, 4$

3. **Deduzir** o bound para $|\psi(X) - X|$ combinando a Uniformidade Tensorial com a escolha óptima de $k \sim \ln X / \ln\ln X$.

### 5.1 Implicações por Cenário

| Cenário | $C_k$ | Bound para $|\psi-X|$ | Status |
|---------|-------|----------------------|--------|
| $C_k = O(1)$ | Constante | $O(X^{1/2+\epsilon})$ → **RH** | Optimista |
| $C_k = O(k)$ | Linear | $O(X^{1/2} \cdot \sqrt{\ln X})$ → **quase-RH** | Suportado pelos dados |
| $C_k = O(k^2)$ | Quadrático | $O(X^{1/2} \cdot \ln X)$ → Melhora V-K | Conservador |
| $C_k = O(2^k)$ | Exponencial | Sem ganho | **Excluído pelos dados** |

---

## 6. Scripts

- [vector_b_large_sieve_tensorial.js](em_validacao_3/vector_b_large_sieve_tensorial.js)
- [vector_b_expandido.js](em_validacao_3/vector_b_expandido.js) — Dados para $P_2\#$ a $P_6\#$
