---
id: SHD-fatoracao-sistema-booleano-gf2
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
> - **origem legada:** `obsidian/brain/shared/teorias/fatoracao_sistema_booleano_gf2.md`
> - **digest da origem:** `0b6a725f95a1e0e2…`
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
# Fatoração como Sistema de Equações Booleanas (Colapso Algébrico)

A Fatoração Primorial — especificamente o modelo do semiprimo $N$ na Base-30 expresso como:

$$M = 30ab + O_q a + O_p b$$

pode ser transcrita como um **Sistema de Equações Simultâneas** sobre a base bi-radix no corpo de Galois de dois elementos ($\text{GF}(2)$). Isso permite enquadrar o problema em termos de álgebra linear booleana e solvers de satisfiabilidade (SAT).

---

## 1. A Desconstrução dos Termos para Binário

Convertendo os coeficientes da Base-30 para representação binária pura:

$$a = \sum_{i=0}^{k} a_i 2^i \quad \text{onde } a_i \in \{0, 1\}$$

$$b = \sum_{j=0}^{k} b_j 2^j \quad \text{onde } b_j \in \{0, 1\}$$

O alvo $M$ é uma matriz constante de bits conhecidos:

$$M = [M_0, M_1, M_2, \dots, M_K]$$

Para cada termo da nossa equação, analisamos a contribuição bit a bit, representando a adição como $\oplus$ (XOR) e a multiplicação como $\land$ (AND).

### O Termo Linear $(O_q \cdot a + O_p \cdot b)$

Como a roda primorial mod 30 pula múltiplos de 2, 3 e 5, os offsets $O_p, O_q$ são estritamente **ímpares** ($O_p, O_q \equiv 1 \bmod 2$). Portanto, o bit menos significativo (LSB) de ambos os offsets é 1.

Para qualquer bit de índice $k$, esta parcela contribui na equação de forma linear:

$$\text{Termo}_k = (a_k \oplus b_k) \oplus \text{carries\_secundarios}(a_{<k}, b_{<k})$$

### O Termo de Explosão Não-Linear $(30ab)$

O primorial 30 em binário é $11110_2$. Ele atua como um multiplicador que desloca e replica (via bit-shift) o sub-produto não-linear $a \cdot b$:

$$30 \cdot (a \cdot b) = (2^4 + 2^3 + 2^2 + 2^1) \cdot (a \cdot b)$$

Seja $P = a \cdot b$. A coordenada $P_k$ é formada pela convolução AND:

$$P_k = \bigoplus_{i+j=k} (a_i \land b_j)$$

Ao multiplicar por 30, o resultado contribui para os bits de $M$ assim:
- No bit 0: Contribuição é **$0$** (pois 30 é par, não afeta o bit 0).
- No bit 1: Contribui com $P_0$ ($a_0 \land b_0$).
- No bit 2: Contribui com $P_1 \oplus P_0$.
- No bit 3: Contribui com $P_2 \oplus P_1 \oplus P_0$.

---

## 2. A Malha do Sistema Linear de Fatoração

Se chamarmos $C_k$ de função de Carry (vai-um) que herda as contagens do bit anterior, a fatoração se resume ao seguinte sistema exato sobre $\text{GF}(2)$:

**Ao Nível do Bit 0:**

$$M_0 = a_0 \oplus b_0 \quad (\text{100% Linear})$$

**Ao Nível do Bit 1:**

$$M_1 = a_1 \oplus b_1 \oplus (a_0 \land b_0) \oplus C_1$$

*(Onde $C_1$ provém dos shifts constantes de $O_p$ e $O_q$. Se $O_p = 7 = 0111_2$, seus bits superiores vazam aqui).*

**Ao Nível do Bit 2:**

$$M_2 = a_2 \oplus b_2 \oplus (a_1 \land b_0 \oplus a_0 \land b_1) \oplus (a_0 \land b_0) \oplus C_2$$

---

## 3. Estratégias de Resolução

A fatoração bit a bit revela que a árvore de decisões do Lifting 2-ádico é a resolução iterativa dessa malha. Para colapsar essa malha algebricamente sem busca iterativa, duas abordagens principais são viáveis:

1. **Linearização e Bases de Gröbner (Algoritmo XL):**
   Linearizar os termos cruzados tratando cada produto não-linear $a_i b_j$ como uma nova variável independente $V_{ij}$. Isso converte o sistema quadrático booleano em um macro-sistema linear $AX = Z$, resolvível via Eliminação Gaussiana em tempo polinomial $O(v^3)$, cruzando as dependências de volta via restrições de consistência ($V_{ij} = a_i \land b_j$).

2. **Resolução via SAT Solvers:**
   Como a lógica de circuitos XOR, AND e OR é completamente representável em Forma Normal Conjuntiva (CNF), a equação pode ser codificada em formato DIMACS CNF. SAT solvers modernos (utilizando CDCL - *Conflict-Driven Clause Learning*) conseguem resolver esse tipo de estrutura triangular forçada rapidamente por propagação de unit-clauses e aprendizagem de conflitos, deduzindo bits das folhas para a raiz e eliminando ramos inconsistentes de forma dedutiva em vez de computacional.
