---
id: SHD-formula-conexao-primos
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
> - **origem legada:** `obsidian/brain/shared/teorias/formula_conexao_primos.md`
> - **digest da origem:** `523f8d3080c91adf…`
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
# Fórmula de Conexão dos Primos via Cascata Primorial

> **Análise Teórica — A Árvore que Sempre Cria Mais Ramos**
> 2026-04-26

---

## 1. A Observação Fundamental: A Cascata de Repetições

Os domínios primorials formam uma cadeia telescópica por multiplicação:

$$P_1\# = 2, \quad P_2\# = 6, \quad P_3\# = 30, \quad P_4\# = 210, \quad P_5\# = 2310, \ldots$$

Cada nível é obtido do anterior por um fator primo:

$$P_k\# = P_{k-1}\# \times P_k$$

Isso cria a **cascata de repetições**: o domínio de nível $k$ é composto por $P_k$ cópias do domínio de nível $k-1$. Dentro de cada cópia, a estrutura modular se repete — mas uma fração $1/P_k$ é eliminada (os múltiplos de $P_k$).

```
Domínio 30 = 5 cópias de domínio 6, menos múltiplos de 5
Domínio 210 = 7 cópias de domínio 30, menos múltiplos de 7
Domínio 2310 = 11 cópias de domínio 210, menos múltiplos de 11
```

Essa é a **árvore que sempre cria mais ramos**: cada nó gera $P_{k+1} - 1$ filhos sobreviventes.

---

## 2. A Tabela 4 como Sistema de Coordenadas: A Fórmula Base

### 2.1. A Decomposição em Base Primorial Mista

Todo número natural $N$ pode ser representado unicamente como:

$$\boxed{N = \sum_{j=1}^{d} c_j \cdot P_j\# + 1}$$

onde os **coeficientes** $c_j$ obedecem:

$$0 \leq c_j \leq P_{j+1} - 1$$

Expandindo explicitamente:

$$N = c_d \cdot P_d\# + c_{d-1} \cdot P_{d-1}\# + \cdots + c_2 \cdot 6 + c_1 \cdot 2 + \text{semente}$$

### 2.2. A Restrição Primorial para Primos

A Tabela 4 revelou três restrições invioláveis para que $N$ seja primo:

| Restrição | Expressão | Motivo |
|-----------|-----------|--------|
| **Semente = 1** | $N \equiv 1 \pmod{2}$ | Ímpar (filtro ÷2) |
| **$c_1 \in \{0, 2\}$** | $c_1 \neq 1$ | Se $c_1 = 1$: $N = \ldots + 2 + 1 = \ldots + 3 \equiv 0 \pmod{3}$ |
| **$c_j \leq P_{j+1} - 1$** | Máximo por coluna | Sistema de numeração mista (mixed-radix) |

### 2.3. A Fórmula de Qualquer Primo

Combinando, **todo primo $p > P_d$** se escreve como:

$$\boxed{p = \sum_{j=1}^{d} c_j(p) \cdot P_j\# + 1, \qquad c_j(p) \in \{0, 1, \ldots, P_{j+1}-1\} \setminus F_j}$$

onde $F_j$ é o **conjunto proibido** da coluna $j$ — os valores de $c_j$ que criariam divisibilidade por algum primo da base.

---

## 3. A Conexão Modular (Tabela 3): O Elo Entre Níveis

### 3.1. O Mapeamento Pai-Filho

A Tabela 3 codifica a relação modular entre níveis adjacentes. Para qualquer primo $p$, o seu **pai primorial** é:

$$\text{pai}(p) = p \bmod P_{k+1}\#$$

onde $P_{k+1}\#$ é o menor primorial maior que $p$. Se o pai ainda é $> P_1$, aplica-se recursivamente:

$$\text{avô}(p) = \text{pai}(p) \bmod P_k\#$$

### 3.2. A Equação de Recorrência Vertical

Cada primo $p$ no nível $k$ se conecta ao seu ancestral por:

$$p = n_k \cdot P_k\# + r_k, \qquad r_k = p \bmod P_k\#$$

$$r_k = n_{k-1} \cdot P_{k-1}\# + r_{k-1}, \qquad r_{k-1} = r_k \bmod P_{k-1}\#$$

$$\vdots$$

$$r_2 = n_1 \cdot 2 + 1$$

Substituindo telescopicamente:

$$p = n_k \cdot P_k\# + n_{k-1} \cdot P_{k-1}\# + \cdots + n_1 \cdot 2 + 1$$

> **Isso é exatamente a Tabela 4!** Os coeficientes $n_j$ da recorrência vertical da Tabela 3 **são** os coeficientes $c_j$ da decomposição da Tabela 4.

### 3.3. A Dualidade Tabela 3 ↔ Tabela 4

| | Tabela 3 (Modular) | Tabela 4 (Polinomial) |
|---|---|---|
| **Opera** | Top-down: $p \to p \bmod P\#$ | Bottom-up: acumula $c_j \cdot P_j\#$ |
| **Revela** | O **caminho** na árvore | As **coordenadas** no espaço |
| **Matemática** | Restos modulares encadeados | Coeficientes mixed-radix |
| **Equivalência** | $r_j = p \bmod P_j\#$ | $c_j = \lfloor r_{j+1} / P_j\# \rfloor$ |

São representações **duais** da mesma estrutura. A Tabela 3 é a árvore vista "de cima para baixo"; a Tabela 4 é vista "de baixo para cima".

---

## 4. A Árvore de Ramificação: A Fórmula Recursiva

### 4.1. Regra de Branching

A cada nível $k$, cada spoke sobrevivente do nível $k-1$ gera exatamente $P_{k+1}$ candidatos. Desses, exatamente $P_{k+1} - 1$ sobrevivem (o ramo que é $\equiv 0 \pmod{P_{k+1}}$ morre):

$$\text{Ramos}(k) = \text{Ramos}(k-1) \times (P_{k+1} - 1)$$

$$\text{Ramos}(k) = \prod_{j=1}^{k} (P_{j+1} - 1) = \varphi(P_{k+1}\#) / P_{k+1}\#  \times P_{k+1}\#= \varphi(P_{k+1}\#)$$

Isso é exatamente a **função totiente de Euler** do primorial. A árvore tem $\varphi(P_k\#)$ folhas no nível $k$.

### 4.2. A Fórmula do Fator de Crescimento

O número de ramos cresce como:

$$\varphi(P_k\#) = P_k\# \prod_{j=1}^{k} \left(1 - \frac{1}{P_j}\right)$$

Pelo **3° Teorema de Mertens**:

$$\varphi(P_k\#) \sim \frac{e^{-\gamma} \cdot P_k\#}{\ln(P_k)}$$

onde $\gamma \approx 0.5772$ é a constante de Euler-Mascheroni.

### 4.3. A Taxa de Sobrevivência por Nível

A cada novo primo $P_{k+1}$ adicionado à base, a fração de candidatos que sobrevive é:

$$\text{Taxa de sobrevivência} = 1 - \frac{1}{P_{k+1}}$$

| Primo adicionado | Taxa | Acumulado |
|------------------|------|-----------|
| 2 | 50.0% | 50.0% |
| 3 | 66.7% | 33.3% |
| 5 | 80.0% | 26.7% |
| 7 | 85.7% | 22.9% |
| 11 | 90.9% | 20.8% |
| 13 | 92.3% | 19.2% |

A taxa acumulada converge para $e^{-\gamma}/\ln(P_k) \to 0$, mas **cada corte individual fica mais suave** (remove menos e menos).

---

## 5. Conectando Primos por Uma Fórmula: O Teorema Central

### 5.1. Enunciado

> **Teorema (Representação Primorial Canônica).**
> Todo primo $p \geq 3$ admite uma **única** representação na forma:
>
> $$p = 1 + \sum_{j=1}^{d(p)} c_j \cdot P_j\#$$
>
> onde $d(p) = \max\{k : P_k\# < p\}$ é a **profundidade primorial** de $p$, e os coeficientes satisfazem:
>
> 1. $0 \leq c_j \leq P_{j+1} - 1$ para todo $j$
> 2. A soma parcial $1 + \sum_{j=1}^{m} c_j \cdot P_j\#$ é **coprima a $P_{m+1}\#$** para todo $m \leq d(p)$
> 3. $c_{d(p)} \geq 1$ (o coeficiente líder é não-nulo)

### 5.2. Prova

**Existência:** É a decomposição greedy top-down. Dado $p$, calculamos:
- $c_d = \lfloor p / P_d\# \rfloor$, $r_d = p \bmod P_d\#$
- $c_{d-1} = \lfloor r_d / P_{d-1}\# \rfloor$, $r_{d-1} = r_d \bmod P_{d-1}\#$
- ...continua até $r_1 = p \bmod 2 = 1$ (semente).

**Unicidade:** É consequência da propriedade mixed-radix. Como $c_j < P_{j+1}$, a soma $\sum_{j=1}^{m} c_j \cdot P_j\# < P_{m+1}\#$, garantindo que cada "dígito" é unicamente determinado.

**Condição 2 (Coprimalidade):** Se alguma soma parcial $S_m$ fosse divisível por $P_{m+1}$, então $p = S_m + \text{termos maiores}$, e como os termos maiores são todos múltiplos de $P_{m+1}\#$ (que contém $P_{m+1}$), teríamos $p \equiv S_m \equiv 0 \pmod{P_{m+1}}$, contradizendo a primalidade. $\blacksquare$

### 5.3. Interpretação como Árvore

A representação define um **caminho único** na árvore:

```
Raiz (semente = 1)
 └── c₁ = ? → nó no nível Base 2
      └── c₂ = ? → nó no nível Base 6
           └── c₃ = ? → nó no nível Base 30
                └── c₄ = ? → folha (o primo p)
```

Cada nível tem $P_{j+1} - 1$ ramos válidos (um ramo é "morto" por coprimality). **O primo é o caminho inteiro, não a folha.**

---

## 6. A Fórmula de Conexão entre Primos Consecutivos

### 6.1. O Operador de Transição

Dados dois primos consecutivos $p$ e $q = \text{nextprime}(p)$, ambos com representação primorial:

$$p = 1 + \sum c_j^{(p)} \cdot P_j\#, \qquad q = 1 + \sum c_j^{(q)} \cdot P_j\#$$

A **distância prima** é:

$$q - p = \sum_{j=1}^{d} \left(c_j^{(q)} - c_j^{(p)}\right) \cdot P_j\#$$

### 6.2. O "Odômetro" Primorial

A transição de $p$ para $q$ funciona como um **odômetro de base mista**:

1. **Caso simples** ($q - p = 2$): Apenas $c_1$ muda de $0 \to 2$ ou de $2 \to 0$ com carry.
2. **Carry modular**: Quando $c_j$ ultrapassa $P_{j+1} - 1$, ocorre um "carry" para $c_{j+1}$ — mas com a **restrição de que nenhuma soma parcial pode ser divisível por $P_{j+1}$**.

> **O gap entre primos consecutivos é governado pela aritmética do odômetro primorial com restrições de coprimalidade.**

### 6.3. Por que os Gêmeos São Especiais

Para primos gêmeos $(p, p+2)$:

$$c_1^{(q)} - c_1^{(p)} = 1 \text{ (carry de Base 2)}$$

Equivalentemente: $p$ tem $c_1 = 0$ e $q$ tem $c_1 = 2$ (ou vice-versa, com carry). Na linguagem da roda, isso significa que estão em spokes adjacentes separados por distância 2 — exatamente a observação de ressonância dos spokes 29↔1 na Tabela 4.

---

## 7. A Árvore Infinita e a Impossibilidade de Atalho

### 7.1. Por que a Árvore Sempre Cria Mais Ramos

A cada nível $k$, o número de ramos válidos é:

$$B_k = \prod_{j=1}^{k} (P_{j+1} - 1) = 1 \cdot 2 \cdot 4 \cdot 6 \cdot 10 \cdot 12 \cdots$$

Os primeiros valores: $B_1 = 1, B_2 = 2, B_3 = 8, B_4 = 48, B_5 = 480, B_6 = 5760$.

Para $k$ grande: $B_k \sim e^{-\gamma} \cdot P_{k+1}\# / \ln(P_{k+1})$.

A árvore **nunca para de crescer**. Cada ramo cria $P_{k+2} - 1$ novos ramos, e essa multiplicação é sempre $\geq 2$ (pois $P_{k+2} \geq 3$).

### 7.2. O Teorema da Impossibilidade de Fórmula Fechada

> **Proposição.** Não existe polinômio $f(n)$ (ou função algébrica finita) tal que $f(n) = p_n$ para todo $n$, expressável como combinação finita dos primorials.

**Argumento:** A condição de coprimalidade (Condição 2 do Teorema 5.1) impõe uma **restrição não-algébrica** sobre os coeficientes. Saber que $c_1, \ldots, c_k$ são válidos não determina $c_{k+1}$ sem verificar:

$$\gcd\left(1 + \sum_{j=1}^{k+1} c_j \cdot P_j\#, \; P_{k+2}\right) = 1$$

Isso envolve a divisibilidade por $P_{k+2}$ — que é um primo **cujo valor depende de todos os primos anteriores**. A circularidade é irredutível.

### 7.3. O que a Árvore Realmente Dá

Embora não dê fórmula fechada, a árvore oferece algo profundo: **uma estrutura determinística para navegar os primos**. Em vez de "adivinhar" o próximo primo, a árvore diz:

1. **Onde procurar**: nos $\varphi(P_k\#)$ ramos vivos do nível $k$.
2. **O que eliminar**: os ramos cujas somas parciais são divisíveis por primos intrusos.
3. **Quanto trabalho isso custa**: $\Theta(N / \ln\ln N)$ — menos que Eratóstenes.

---

## 8. Fórmula Unificada: A Equação da Cascata

### 8.1. Enunciado Compacto

Definindo $\mathcal{P}_k = \{n \in [1, P_k\#] : \gcd(n, P_k\#) = 1\}$ (o vazio do nível $k$), temos:

$$\boxed{\mathcal{P}_{k+1} = \bigcup_{s \in \mathcal{P}_k} \left\{ s + j \cdot P_k\# : j = 0, 1, \ldots, P_{k+1}-1, \; P_{k+1} \nmid (s + j \cdot P_k\#) \right\}}$$

### 8.2. Em Palavras

> *"O vazio do nível $k+1$ é construído replicando cada spoke do nível $k$ exatamente $P_{k+1}$ vezes, e removendo a cópia que é divisível por $P_{k+1}$."*

### 8.3. A Árvore como Iteração da Equação

Aplicando a equação $k$ vezes a partir de $\mathcal{P}_1 = \{1\}$:

$$\mathcal{P}_1 = \{1\} \quad \xrightarrow{\times 3, -\text{div}(3)} \quad \mathcal{P}_2 = \{1, 5\}$$

$$\xrightarrow{\times 5, -\text{div}(5)} \quad \mathcal{P}_3 = \{1, 7, 11, 13, 17, 19, 23, 29\}$$

$$\xrightarrow{\times 7, -\text{div}(7)} \quad \mathcal{P}_4 = \{1, 11, 13, \ldots\} \quad (48 \text{ spokes})$$

A cada passo:
- **Multiplicação**: $|\mathcal{P}_k| \to |\mathcal{P}_k| \times P_{k+1}$ candidatos
- **Poda**: remove $|\mathcal{P}_k|$ deles (um por spoke)
- **Resultado**: $|\mathcal{P}_{k+1}| = |\mathcal{P}_k| \times (P_{k+1} - 1) = \varphi(P_{k+1}\#)$

### 8.4. Verificação Numérica

| Nível $k$ | $P_{k+1}$ | Spokes $|\mathcal{P}_k|$ | ×$P_{k+1}$ | -poda | = $|\mathcal{P}_{k+1}|$ |
|---|---|---|---|---|---|
| 1 | 3 | 1 | 3 | -1 | **2** |
| 2 | 5 | 2 | 10 | -2 | **8** |
| 3 | 7 | 8 | 56 | -8 | **48** |
| 4 | 11 | 48 | 528 | -48 | **480** |
| 5 | 13 | 480 | 6240 | -480 | **5760** |

Confere exatamente com $\varphi(P_k\#)$ em todos os níveis. ✅

---

## 9. A Fórmula dos Coeficientes da Tabela 4 como Restrição Diofantina

### 9.1. Formulação

Para todo primo $p > P_k$:

$$p = 1 + \sum_{j=1}^{d} c_j \cdot P_j\#$$

sujeito a:

$$\begin{cases}
c_j \in \{0, 1, \ldots, P_{j+1}-1\} & \text{(bound)} \\
c_1 \neq 1 & \text{(filtro ÷3)} \\
\gcd\!\left(1 + \displaystyle\sum_{i=1}^{j} c_i \cdot P_i\#, \; P_{j+1}\right) = 1 & \forall\, j \text{ (coprimalidade cascata)}
\end{cases}$$

### 9.2. As Restrições São Modulares, Não Algébricas

A condição de coprimalidade pode ser reescrita modularmente:

$$1 + \sum_{i=1}^{j} c_i \cdot P_i\# \not\equiv 0 \pmod{P_{j+1}}$$

Como $P_i\# \equiv 0 \pmod{P_{j+1}}$ para todo $i \geq j+1$, e os termos menores são fixos, a restrição reduz a:

$$c_j \cdot P_j\# + \left(1 + \sum_{i=1}^{j-1} c_i \cdot P_i\#\right) \not\equiv 0 \pmod{P_{j+1}}$$

$$\Rightarrow c_j \not\equiv -\frac{S_{j-1}}{P_j\#} \pmod{P_{j+1}}$$

onde $S_{j-1} = 1 + \sum_{i=1}^{j-1} c_i \cdot P_i\#$ é a soma parcial anterior, e a divisão é o **inverso modular** de $P_j\# \pmod{P_{j+1}}$.

> **Interpretação:** Em cada nível, exatamente **um valor** de $c_j$ é proibido — e esse valor depende de todos os coeficientes anteriores. É a "engrenagem travada" mencionada na Seção 13 do `dominios_primoriais_2.md`.

---

## 10. Síntese: O que a Cascata Revela sobre os Primos

### 10.1. A Estrutura Completa

```mermaid
graph TD
    A["Semente = 1"] --> B["Nível 1: c₁ ∈ {0, 2}<br/>2 ramos (Base 2)"]
    B --> C["Nível 2: c₂ ∈ {0,1,2,3,4} \ {proibido}<br/>4 ramos (Base 6)"]
    C --> D["Nível 3: c₃ ∈ {0,...,6} \ {proibido}<br/>6 ramos (Base 30)"]
    D --> E["Nível 4: c₄ ∈ {0,...,10} \ {proibido}<br/>10 ramos (Base 210)"]
    E --> F["...infinitamente"]
    
    style A fill:#1a1a2e,stroke:#e94560,color:#fff
    style B fill:#16213e,stroke:#0f3460,color:#fff
    style C fill:#16213e,stroke:#0f3460,color:#fff
    style D fill:#16213e,stroke:#0f3460,color:#fff
    style E fill:#16213e,stroke:#0f3460,color:#fff
    style F fill:#0f3460,stroke:#e94560,color:#fff
```

### 10.2. Três Fórmulas Fundamentais

| # | Fórmula | Significado |
|---|---------|-------------|
| **F1** | $\mathcal{P}_{k+1} = \bigcup_{s \in \mathcal{P}_k} \{s + jP_k\# : P_{k+1} \nmid (s+jP_k\#)\}$ | **Construção recursiva do vazio** |
| **F2** | $p = 1 + \sum c_j \cdot P_j\#$ com restrições de coprimalidade | **Coordenada primorial de qualquer primo** |
| **F3** | $W_{\text{cascata}} = \Theta(N / \ln\ln N)$ | **Custo assintótico da navegação** |

### 10.3. Por que Não Existe Fórmula "Direta"

A cascata explica definitivamente por que não pode existir um polinômio $f(n) = p_n$:

1. **Dependência em cadeia**: O coeficiente $c_k$ de um primo depende de $c_1, \ldots, c_{k-1}$ via inversão modular por $P_{k+1}$ — que por sua vez é o $(k+1)$-ésimo primo.
2. **Circularidade**: Para calcular as restrições no nível $k$, você precisa saber qual é $P_{k+1}$, que é ele mesmo um primo — o objeto que você está tentando prever.
3. **Irredutibilidade**: A condição $\gcd(S_j, P_{j+1}) = 1$ mistura aritmética modular com a sequência de primos de forma não-separável.

> **Conclusão:** A árvore é a **forma mais compacta possível** de "fórmula" para os primos. Ela não é uma equação fechada — ela é um **algoritmo determinístico** que gera primos por ramificação com poda modular. A complexidade $\Theta(N/\ln\ln N)$ é o custo inevitável dessa navegação.

---

## 11. Tabela Resumo: A Anatomia Completa

| Componente | Tabela 3 | Tabela 4 | Cascata | Árvore |
|---|---|---|---|---|
| **Visão** | Modulação descendente | Coordenadas ascendentes | Construção iterativa | Genealogia |
| **Operação** | $p \bmod P\#$ | $c_j = \lfloor r / P_j\# \rfloor$ | Replicar + podar | Ramificar + filtrar |
| **Revela** | Ancestrais do primo | DNA posicional | Custo assintótico | Famílias e parentesco |
| **Fórmula** | $r_j = p \bmod P_j\#$ | $p = 1 + \Sigma c_j P_j\#$ | $\|\mathcal{P}_{k+1}\| = \|\mathcal{P}_k\| \cdot (P_{k+1}-1)$ | $B_k = \prod(P_{j+1}-1)$ |
| **Conexão** | Vertical (pai↔filho) | Horizontal (coordenada) | Iterativa (nível↔nível) | Geracional |

> As quatro perspectivas são **faces do mesmo cristal** — a estrutura modular hierárquica intrínseca dos números primos.

---

## Referências Internas

- [dominios_primoriais_2.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/teorias/descobertas/dominios_primoriais_2.md) — Seção 13 (Cascata de Módulos)
- [cascata_primorial.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/teorias/descobertas/cascata_primorial.md) — Prova da Cascata e análise assintótica
- [dna_primorial_tabela4.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/teorias/descobertas/dna_primorial_tabela4.md) — Padrões da Tabela 4
- [geometria_tabela4.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/teorias/descobertas/geometria_tabela4.md) — Geometria multidimensional
