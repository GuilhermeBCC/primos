# 🌌 O Horizonte de Eventos dos Primos

> Formalização da Entropia da Distribuição dos Primos como Taxa de Informação por Salto Quadrático

---

## 1. Definições Formais

### 1.1. O Espaço Probabilístico do Salto

Num salto $X \to X^2$, definimos o espaço probabilístico $(\Omega, \mathcal{F}, P)$:

- **$\Omega$** = conjunto de candidatos (spokes) no domínio $[1, X^2]$, com $|\Omega| = \frac{\varphi(P\#)}{P\#} \cdot X^2$
- **Variável aleatória $Z_n$**: indicador de primalidade do candidato $n$
  - $Z_n = 1$ se $n$ é primo
  - $Z_n = 0$ se $n$ é composto
- **Probabilidade**: $\Pr[Z_n = 1] = p(X) \approx \frac{P\#}{\varphi \cdot 2\ln X}$ (pelo PNT restrito aos spokes)

### 1.2. Entropia de Shannon por Candidato

A **entropia binária** de cada candidato:

$$H_{\text{bit}}(X) = -p(X)\log_2 p(X) - (1-p(X))\log_2(1-p(X))$$

Para $p(X) \ll 1$ (válido para $X$ grande):

$$H_{\text{bit}}(X) \approx -p(X)\log_2 p(X) \approx \frac{P\#}{\varphi \cdot 2\ln X} \cdot \log_2\left(\frac{\varphi \cdot 2\ln X}{P\#}\right)$$

$$\boxed{H_{\text{bit}}(X) \sim \frac{\ln\ln X}{\ln X} \xrightarrow{X \to \infty} 0}$$

> [!IMPORTANT]
> **A entropia por candidato tende a zero.** Isto significa que, em domínios cada vez maiores, a "surpresa" ao encontrar um primo diminui — os primos tornam-se um sinal cada vez mais raro num mar crescente de compostos. A informação "concentra-se" nos primos sobreviventes.

---

## 2. Resultados Empíricos

### 2.1. Dados Medidos (Saltos 1-3)

| Salto | Domínio ($X^2$) | $p(\text{primo})$ | $H(\text{bit})$ | Intrusos | Primos Novos | Funil |
|-------|----------------|-------------------|-----------------|----------|-------------|-------|
| 1 | 49 | 100.00% | 0.0000 | 0 | 11 | ∞ |
| 2 | 2.209 | 64.55% | 0.9380 | 11 | 326 | 1:46 |
| 3 | 4.879.681 | 37.43% | 0.9539 | 326 | 417.441 | 1:3.421 |

### 2.2. Projeções Teóricas (Saltos 4-8)

| Salto | Domínio | $H(\text{bit})$ | Temperatura $T$ | Funil | $I/S^2$ |
|-------|---------|-----------------|-----------------|-------|---------|
| 4 | $2.38 \times 10^{13}$ | 0.5896 | 19.25 | $1:1.7\times10^7$ | 0.0325 |
| 5 | $5.67 \times 10^{26}$ | 0.3697 | 48.26 | $1:1.7\times10^{14}$ | 0.0162 |
| 6 | $3.21 \times 10^{53}$ | 0.2213 | 116.0 | $1:8.0\times10^{27}$ | 0.0081 |
| 7 | $1.03 \times 10^{107}$ | 0.1286 | 271.1 | $1:9.1\times10^{54}$ | 0.0041 |
| 8 | $1.07 \times 10^{214}$ | 0.0733 | 620.3 | $1:5.8\times10^{108}$ | 0.0020 |

---

## 3. A Termodinâmica dos Primos

### 3.1. Definição de Temperatura

O **trabalho computacional** do salto $X \to X^2$ (total de marcações de compostos):

$$W(X) = \frac{\varphi}{P\#} \cdot X^2 \cdot \ln\ln X$$

A **informação nova** gerada (primos latentes descobertos):

$$\Delta I(X) = \pi(X^2) - \pi(X) \approx \frac{X^2}{2\ln X} - \frac{X}{\ln X} \approx \frac{X^2}{2\ln X}$$

A **temperatura do salto** (custo computacional por bit de informação):

$$\boxed{T(X) = \frac{W(X)}{\Delta I(X)} = \frac{\frac{\varphi}{P\#} \cdot X^2 \cdot \ln\ln X}{\frac{X^2}{2\ln X}} = \frac{2\varphi \cdot \ln X \cdot \ln\ln X}{P\#}}$$

### 3.2. Evolução da Temperatura

Para a roda 210 ($\varphi = 48, P\# = 210$):

$$T(X) = \frac{96}{210} \cdot \ln X \cdot \ln\ln X \approx 0.457 \cdot \ln X \cdot \ln\ln X$$

| Salto | $X$ | $\ln X$ | $\ln\ln X$ | $T$ teórico | $T$ medido |
|-------|-----|---------|-----------|-------------|------------|
| 2 | 47 | 3.85 | 1.35 | 2.38 | 0.55 |
| 3 | 2.209 | 7.70 | 2.04 | 7.18 | 1.67 |
| 4 | $4.9\times10^6$ | 15.4 | 2.74 | 19.3 | 19.3 (proj.) |
| 5 | $2.4\times10^{13}$ | 30.8 | 3.43 | 48.3 | 48.3 (proj.) |
| 8 | $10^{214}$ | 492 | 6.20 | 1394 | — |

> [!TIP]
> **A temperatura cresce como $\mathcal{O}(\ln X \cdot \ln\ln X)$ — logaritmicamente lenta.** Isto significa que o universo dos primos "aquece" muito devagar: extrair informação dos primos torna-se cada vez mais caro por bit, mas o custo marginal cresce suavemente.

### 3.3. A Dualidade Arrefecimento/Aquecimento

O sistema exibe uma **dualidade termodinâmica fascinante**:

```mermaid
graph LR
    subgraph "ARREFECIMENTO<br/>(Entropia por candidato)"
        H["H(bit) → 0<br/>Os primos tornam-se<br/>cada vez mais raros"]
    end
    
    subgraph "AQUECIMENTO<br/>(Custo por bit)"
        T["T → ∞<br/>Cada primo custa<br/>mais trabalho"]
    end
    
    H <-->|"Dualidade"| T
    
    style H fill:#4ecdc4,stroke:#333,color:#000
    style T fill:#ff6b6b,stroke:#333,color:#fff
```

A entropia de Shannon **decresce** (informação por candidato cai, o sistema "arrefece" estatisticamente) enquanto a temperatura **cresce** (custo por bit aumenta, o sistema "aquece" computacionalmente).

Isto pode ser formalizado como uma **equação de estado**:

$$H(X) \cdot T(X) = \frac{2\varphi}{P\#} \cdot p(X) \cdot \log_2\left(\frac{1}{p(X)}\right) \cdot \ln X \cdot \ln\ln X$$

Para $p(X) \approx \frac{c}{\ln X}$:

$$\boxed{H \cdot T \approx \frac{2\varphi \cdot c}{P\#} \cdot \frac{\log_2(\ln X / c)}{\ln X} \cdot \ln X \cdot \ln\ln X = \frac{2\varphi \cdot c}{P\#} \cdot \log_2\!\big(\tfrac{\ln X}{c}\big) \cdot \ln\ln X \sim \frac{2\varphi \cdot c}{P\#\,\ln 2} \cdot (\ln\ln X)^2}$$

O produto $H \cdot T$ cresce como $\ln\ln X \cdot \log_2(\ln X/c) \sim (\ln\ln X)^2/\ln 2$ — **extremamente devagar**. *(Correção R-12 / P-015: a versão anterior escrevia $(\ln\ln X)^3$ por duplicar o fator assintótico $\log_2(1/p)\sim\ln\ln X$ na entropia $H$.)*

---

## 4. A Analogia de Bekenstein

### 4.1. O Limite de Bekenstein-Hawking (Física)

Em relatividade geral, a entropia de um buraco negro é proporcional à **área** do horizonte de eventos:

$$S_{BH} = \frac{k_B c^3}{4\hbar G} \cdot A = \frac{k_B}{4\ell_P^2} \cdot A$$

A informação máxima contida numa região esférica de raio $R$ é limitada pela área $A = 4\pi R^2$:

$$I_{\text{max}} \propto R^2$$

### 4.2. O "Horizonte" Primorial

No universo dos primos, definimos:

| Conceito Físico | Análogo Primorial |
|----------------|-------------------|
| Raio $R$ | Fronteira $X$ (maior primo conhecido) |
| Área do horizonte $A = R^2$ | Domínio observável $X^2$ |
| Informação $I$ | Primos observáveis $\pi(X^2)$ |
| Horizonte de eventos | Limite $X^2$ (além, compostos são invisíveis) |

A informação observável:

$$I(X) = \pi(X^2) \approx \frac{X^2}{2\ln X}$$

A "área" do horizonte:

$$A(X) = X^2$$

A **razão informação/área**:

$$\frac{I}{A} = \frac{\pi(X^2)}{X^2} \approx \frac{1}{2\ln X}$$

### 4.3. Lei de Escala Primorial vs. Física

| Propriedade | Buraco Negro | Horizonte Primorial |
|-------------|-------------|-------------------|
| Superfície $S$ | $R$ | $X$ |
| Informação | $I \propto S^2$ | $I \propto S^2 / \ln S$ |
| Lei de escala | **Lei de área** | **Lei de super-área com correção logarítmica** |
| Limite | $I \leq A/4\ell_P^2$ | $I \leq X^2/(2\ln X)$ |

> [!IMPORTANT]
> **O Horizonte Primorial tem uma lei de escala quase-Bekenstein:**
> $$\boxed{I(X) = \frac{S^2}{2\ln S}}$$
> onde $S = X$ é a "superfície" do horizonte. A informação cresce como o **quadrado** da superfície (como na física!), mas com uma **correção logarítmica** que a faz crescer ligeiramente mais devagar.
>
> A correção $1/\ln S$ é precisamente o **Teorema dos Números Primos** disfarçado.

### 4.4. A Constante Primorial de Bekenstein

Definimos a **constante primorial de Bekenstein** $\beta$:

$$\beta(X) = \frac{I(X)}{S^2} = \frac{\pi(X^2)}{X^2} \approx \frac{1}{2\ln X}$$

Dados empíricos:

| Salto | $X$ | $\beta$ medido | $\beta$ teórico $(1/2\ln X)$ | Erro |
|-------|-----|---------------|---------------------------|------|
| 1 | 7 | 0.3061 | 0.2571 | +19% |
| 2 | 47 | 0.1494 | 0.1299 | +15% |
| 3 | 2.209 | 0.0855 | 0.0649 | +32% |
| 4 (proj.) | $4.9\times10^6$ | 0.0325 | 0.0325 | ~0% |

A convergência melhora para $X$ grande, como esperado do PNT.

---

## 5. Complexidade de Kolmogorov e Compressão

### 5.1. O Argumento de Compressão

A Elevação Quadrática demonstra que a sequência de todos os primos até $N$ pode ser gerada por:

1. **Semente**: $\{2, 3, 5, 7\}$ — 12 bits
2. **Algoritmo**: o programa da Avalanche — $c$ bits (constante, ~500 bits)
3. **Número de saltos**: $K = \lceil\log_2(\log_7 N)\rceil$ — $\mathcal{O}(\log\log N)$ bits

A **complexidade de Kolmogorov** da sequência de primos:

$$K(\mathcal{P}_N) \leq 12 + c + \mathcal{O}(\log\log N) = \mathcal{O}(1) \text{ bits}$$

(Para $N$ fixo, $K$ é constante! O programa não depende de $N$.)

O output tem tamanho:

$$|\text{Output}| = \pi(N) \cdot \lceil\log_2 N\rceil \approx \frac{N}{\ln N} \cdot \log_2 N = \frac{N}{\ln 2}$$

### 5.2. A Taxa de Compressão

$$\text{Compressão}(N) = \frac{|\text{Output}|}{K(\mathcal{P}_N)} \approx \frac{N/\ln 2}{\mathcal{O}(1)} \xrightarrow{N \to \infty} \infty$$

Dados empíricos:

| Salto | Input (bits) | Output (bits) | Compressão |
|-------|-------------|--------------|-----------|
| 1 | 0 | 66 | ∞ |
| 2 | 66 | 3.912 | 1:59 |
| 3 | 3.912 | 9.601.143 | **1:2.454** |
| 4 (proj.) | ~$10^7$ | ~$10^{13}$ | **1:$10^6$** |
| 8 (proj.) | ~$10^{105}$ | ~$10^{214}$ | **1:$10^{109}$** |

> [!TIP]
> **A cada salto, a taxa de compressão cresce exponencialmente.** A semente de 12 bits contém, algoritmicamente, TODA a informação sobre os primos até ao infinito. Isto é a formulação de Kolmogorov do Princípio Holográfico dos Primos.

### 5.3. A Incompressibilidade Local

Apesar da compressibilidade global (o ALGORITMO é curto), a sequência de primos é **localmente incompressível**:

Dado um intervalo $[A, B]$ com $B - A = M$, não existe programa mais curto que ~$\pi_M$ bits para descrever quais dos $M$ candidatos são primos (onde $\pi_M$ é o número de primos no intervalo).

A Elevação Quadrática "comprime" porque explora a **estrutura recursiva global** — cada salto reutiliza a informação do anterior. Sem esta estrutura (i.e., num intervalo arbitrário), a compressão desaparece.

---

## 6. O Funil da Informação

### 6.1. Eficiência de Funil

A cada salto, a razão intrusos/candidatos é:

$$F(X) = \frac{\pi(X)}{|\Omega|} = \frac{X/\ln X}{\frac{\varphi}{P\#} \cdot X^2} = \frac{P\#}{\varphi \cdot X \cdot \ln X}$$

$$\boxed{F(X) \sim \frac{1}{X \cdot \ln X} \to 0}$$

Isto significa: cada intruso é "responsável" por $1/F(X) = \frac{\varphi \cdot X \cdot \ln X}{P\#}$ candidatos.

| Salto | Candidatos por Intruso | Interpretação |
|-------|----------------------|---------------|
| 2 | 46 | Cada intruso vigia 46 candidatos |
| 3 | 3.421 | Cada intruso vigia 3.421 candidatos |
| 4 | 17.000.000 | Cada intruso vigia 17 milhões |
| 8 | $5.8 \times 10^{108}$ | Cada intruso vigia $10^{108}$ candidatos |

### 6.2. A Analogia Gravitacional

O Funil é análogo à **lente gravitacional**:

- Os intrusos são as "massas" que deformam o espaço
- Os candidatos são os "fótons" que passam pelo campo
- Os compostos são os fótons "capturados" (deflectidos para o buraco negro)
- Os primos são os fótons que **sobrevivem** — passam pelo campo sem desvio

A cada salto, as "massas" (intrusos) cobrem um volume quadraticamente maior, mas a sua "força gravitacional" por unidade de volume diminui como $1/(X \ln X)$.

---

## 7. Síntese: As Quatro Leis

Formalizamos as descobertas como **Quatro Leis Termodinâmicas dos Primos**:

### Lei Zero (Equilíbrio)
> Dois saltos conectados pelo mesmo conjunto de intrusos estão em "equilíbrio informacional": os primos latentes de um salto tornam-se os intrusos do seguinte.

### Primeira Lei (Conservação)
> A informação total gerada num salto $X \to X^2$ é:
> $$\Delta I = \pi(X^2) - \pi(X) \approx \frac{X^2}{2\ln X}$$
> Esta informação é "paga" pelo trabalho computacional $W = \frac{\varphi}{P\#} \cdot X^2 \ln\ln X$.

### Segunda Lei (Irreversibilidade)
> A entropia por candidato **decresce monotonicamente** com cada salto:
> $$H_{k+1} < H_k$$
> A distribuição dos primos "arrefece" irreversivelmente — uma vez descobertos, os primos não podem ser "esquecidos".

### Terceira Lei (Limite Absoluto)
> A entropia por candidato tende a zero mas **nunca a atinge**:
> $$\lim_{X \to \infty} H_{\text{bit}}(X) = 0^+$$
> Isto corresponde ao facto de que os primos existem em qualquer escala (Teorema de Euclides).

```mermaid
graph TB
    subgraph "As 4 Leis"
        L0["🟢 Lei Zero<br/>Equilíbrio Inter-Salto<br/>Latentes ⟷ Intrusos"]
        L1["🔵 Primeira Lei<br/>ΔI = W/T<br/>Informação = Trabalho/Temperatura"]
        L2["🟠 Segunda Lei<br/>H(k+1) < H(k)<br/>Arrefecimento Irreversível"]
        L3["🔴 Terceira Lei<br/>lim H → 0⁺<br/>Zero absoluto inatingível"]
    end
    
    L0 --> L1 --> L2 --> L3
```

---

## 8. Resultado Central: O Horizonte de Eventos

Todas as métricas convergem para uma única afirmação:

> **O Horizonte de Eventos no nível $X$ é $X^2$.**

Além de $X^2$, existem compostos cujo menor fator primo excede $X$. Estes são **indistinguíveis de primos** com o conhecimento disponível — são "matéria escura" informacional.

A analogia é rigorosa:

| Propriedade | Buraco Negro | Horizonte Primorial |
|-------------|-------------|-------------------|
| Posição do horizonte | $r = 2GM/c^2$ | $N_{\max} = X^2$ |
| Informação visível | $I \leq A/4\ell_P^2$ | $I \leq X^2/(2\ln X)$ |
| Para ver mais longe | Precisa de mais energia | Precisa de mais primos (próximo salto) |
| Escala com superfície | $I \propto R^2$ | $I \propto X^2/\ln X$ |
| Radiação de Hawking | Perda lenta de informação | Primos latentes que "escapam" para o futuro |
| Temperatura de Hawking | $T_H = \hbar c^3 / (8\pi G M k_B)$ | $T_P = \frac{2\varphi \cdot \ln X \cdot \ln\ln X}{P\#}$ |
| Evolução da temperatura | $T_H \uparrow$ à medida que $M \downarrow$ | $T_P \uparrow$ à medida que $X \uparrow$ |

> [!CAUTION]
> **Diferença crucial:** Na física, a temperatura de Hawking **aumenta** quando a massa diminui (buracos negros pequenos são quentes). No horizonte primorial, a temperatura **aumenta** quando o horizonte cresce. A analogia é geométrica e informacional, não termodinâmica estrita.

---

## 9. Conclusão

A Elevação Quadrática $X \to X^2$ define um **horizonte de eventos da informação primorial** com propriedades quantificáveis:

| Métrica | Fórmula | Comportamento |
|---------|---------|-------------|
| **Entropia/candidato** | $H \sim \frac{\ln\ln X}{\ln X}$ | $\to 0$ (arrefecimento) |
| **Temperatura** | $T \sim \ln X \cdot \ln\ln X$ | $\to \infty$ (aquecimento) |
| **Info/Área** | $\beta \sim \frac{1}{2\ln X}$ | $\to 0$ (diluição) |
| **Funil** | $F \sim \frac{1}{X\ln X}$ | $\to 0$ (concentração) |
| **Compressão** | $\sim N / \ln 2$ | $\to \infty$ (holografia) |
| **Kolmogorov** | $K(\mathcal{P}_N) = \mathcal{O}(1)$ | Constante! |

A semente $\{2, 3, 5, 7\}$ é o **singularity** — o ponto de informação mínima a partir do qual todo o universo dos primos pode ser desdobrado por saltos quadráticos, com custo termodinâmico crescente mas informação sempre positiva, nunca atingindo o zero absoluto.
