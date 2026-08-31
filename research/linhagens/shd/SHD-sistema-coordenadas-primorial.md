---
id: SHD-sistema-coordenadas-primorial
tipo_documento: formal.definicoes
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
> - **origem legada:** `obsidian/brain/shared/teorias/sistema_coordenadas_primorial.md`
> - **digest da origem:** `c3223bf3dbac32f2…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `definicao`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `demonstracao_formal`, `referencia_primaria`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Sistema de Coordenadas Primorial

> **Uma geometrização computacional do crivo primorial**
> Data: 2026-05-10
> Baseado em: 45 resultados verificados (pesquisa contadores_primoriais)

---

## 1. Definição — A Base Mista Primorial

### 1.1. Decomposição

Todo inteiro positivo $N$ possui uma representação única na **base mista primorial**:

$$N = s + c_1 \cdot 2 + c_2 \cdot 6 + c_3 \cdot 30 + c_4 \cdot 210 + c_5 \cdot 2310 + \cdots$$

onde:
- $s \in \{0, 1\}$ é a **semente** (paridade)
- $c_k \in \{0, 1, \ldots, p_{k+2} - 1\}$ é o **k-ésimo contador**
- $P_k\# = \prod_{i=1}^{k} p_i$ é o **k-ésimo primorial**
- As bases são: $P_1\# = 2,\; P_2\# = 6,\; P_3\# = 30,\; P_4\# = 210, \ldots$

### 1.2. Unicidade

A representação é única porque os primorials formam uma cadeia divisível:

$$P_1\# \mid P_2\# \mid P_3\# \mid \cdots$$

e cada dígito $c_k$ é limitado por $p_{k+2} - 1 = P_{k+1}\# / P_k\# - 1$.

Isso é uma **base de numeração mista** (mixed-radix), análoga ao sistema fatorial (factoriadic), mas usando primos como radixes.

### 1.3. Notação compacta

Escrevemos as coordenadas como tupla:

$$N \longleftrightarrow (s;\, c_1, c_2, c_3, c_4, \ldots)$$

Exemplos:
- $7 = 1 + 0 \cdot 2 + 1 \cdot 6 \longleftrightarrow (1;\, 0, 1, 0, 0, \ldots)$
- $31 = 1 + 0 \cdot 2 + 0 \cdot 6 + 1 \cdot 30 \longleftrightarrow (1;\, 0, 0, 1, 0, \ldots)$
- $49 = 1 + 0 \cdot 2 + 3 \cdot 6 + 1 \cdot 30 \longleftrightarrow (1;\, 0, 3, 1, 0, \ldots)$ ← composto!

---

## 2. Estrutura — O Significado Geométrico dos Contadores

### 2.1. Teorema da Separação Funcional

> **Teorema 1.** Dado o nível $k$ do primorial (roda $P_k\#$), os contadores se dividem em dois grupos funcionalmente distintos:
>
> - **Endereço do spoke**: $(c_1, c_2, \ldots, c_{k-1})$ — identifica QUAL spoke da roda $P_k\#$
> - **Volta do odômetro**: $c_k$ — identifica QUAL volta dentro do spoke
>
> Formalmente:
> $$N = \underbrace{s + \sum_{i=1}^{k-1} c_i \cdot P_i\#}_{\text{spoke}} + \underbrace{c_k \cdot P_k\#}_{\text{volta}} + \underbrace{\sum_{i>k} c_i \cdot P_i\#}_{\text{voltas maiores}}$$

**Prova.** O spoke de $N$ na roda $P_k\#$ é $N \bmod P_k\# = s + \sum_{i=1}^{k-1} c_i \cdot P_i\#$, pois $P_j\# \equiv 0 \pmod{P_k\#}$ para $j \geq k$. Os contadores $c_1, \ldots, c_{k-1}$ determinam univocamente o resíduo mod $P_k\#$. $\square$

### 2.2. Exemplos por nível

| Roda | Nível $k$ | Endereço do spoke | Voltas | φ(P_k#) spokes |
|------|-----------|-------------------|--------|-----------------|
| 6 | 2 | $c_1$ | $c_2, c_3, \ldots$ | 2 |
| 30 | 3 | $(c_1, c_2)$ | $c_3, c_4, \ldots$ | 8 |
| 210 | 4 | $(c_1, c_2, c_3)$ | $c_4, c_5, \ldots$ | 48 |
| 2310 | 5 | $(c_1, c_2, c_3, c_4)$ | $c_5, c_6, \ldots$ | 480 |

### 2.3. Corolário: o primeiro contador livre é um odômetro

No nível $k$, $c_k$ funciona como um **odômetro**: incrementa de 1 a cada $P_k\#$ números, com ciclo $p_{k+1}$ (pois $c_k \in \{0, \ldots, p_{k+1}-1\}$). Quando $c_k$ atinge $p_{k+1}-1$ e incrementa, faz $c_k \to 0$ e $c_{k+1} \to c_{k+1}+1$ (carry).

---

## 3. Filtro de Primalidade — A Fórmula da Cascata

### 3.1. Condição necessária para primalidade

> **Teorema 2 (Filtro da Semente).** Se $N > 2$ é primo, então $s = 1$.
> Se $s = 0$, então $2 \mid N$, logo $N$ é composto. $\square$

### 3.2. Restrição de $c_1$

> **Teorema 3 (Filtro de $c_1$).** Se $N > 3$ é primo, então $c_1 \in \{0, 2\}$ (nunca $c_1 = 1$).
> Se $c_1 = 1$, então $N \equiv 3 \pmod{6} \Rightarrow 3 \mid N$, composto. $\square$

### 3.3. Generalização — Resíduos proibidos

> **Teorema 4 (Fórmula dos Resíduos Proibidos).** No nível da roda $P_k\#$, para cada primo $p > p_k$ com $p \leq \sqrt{N}$, o candidato $N = P_k\# \cdot g + r$ (spoke $r$, giro $g$) é divisível por $p$ se e somente se:
>
> $$g \equiv -r \cdot (P_k\#)^{-1} \pmod{p}$$
>
> onde $(P_k\#)^{-1}$ é o inverso multiplicativo de $P_k\#$ módulo $p$.
> O inverso existe porque $\gcd(P_k\#, p) = 1$ (pois $p > p_k$). $\square$

### 3.4. A Fórmula Exata da Primalidade

> **Teorema 5 (Fórmula da Cascata).** Seja $N = P_k\# \cdot g + r$ com $\gcd(r, P_k\#) = 1$. Então:
>
> $$\text{primo}(N) = \prod_{p > p_k}^{p \leq \sqrt{N}} \left(1 - \delta_{g \bmod p,\; h(p,r)}\right)$$
>
> onde $h(p,r) = \left(-r \cdot (P_k\#)^{-1}\right) \bmod p$ e $\delta$ é o delta de Kronecker.

Este é um **produto finito**, sem aproximações. Cada fator é 0 (composto) ou 1 (sobrevive a este primo). O produto é 1 se e somente se $N$ é primo. Verificado computacionalmente: zero falsos positivos em $N \leq 10^6$. ✅

---

## 4. Propriedades Estruturais

### 4.1. Tuplas vivas e o Totiente de Euler

> **Teorema 6.** O número de tuplas $(c_1, \ldots, c_{k-1})$ que produzem spokes vivos na roda $P_k\#$ é exatamente $\varphi(P_k\#)$.
> Uma tupla define o spoke $r = 1 + \sum c_i P_i\#$. O spoke é vivo sse $\gcd(r, P_k\#) = 1$. Verificação na roda 210: $\varphi(210) = 48$ tuplas vivas de 105 possíveis. ✅

### 4.2. Uniformidade assintótica da distribuição de primos

> **Teorema 7 (Democracia Assintótica dos Spokes).** Para $N \to \infty$, a fração de primos em cada spoke converge para $1/\varphi(P_k\#)$, uniformemente.
> Isto decorre do Teorema de Dirichlet para progressões aritméticas. Verificado empiricamente: $I = 0.000001$ bits em $N = 10^6$. ✅

### 4.3. Redução de densidade por nível

> **Proposição 8 (Decaimento Harmônico).** Cada filtro pelo primo $p$ remove uma fração $\sim 1/p$ dos candidatos sobreviventes. A redução acumulada na log-densidade é:
>
> $$\Delta \log(\text{densidade}) = \sum_i \log(1 - 1/p_i) \sim -\sum_i \frac{1}{p_i}$$
>
> Como $\sum 1/p$ diverge, a densidade tende a zero, decaindo como $\sim 1/\ln N$.
> Verificado em C2: redução observada $0.1\% \to 0.5\% \to 0.8\% \to 3.2\%$ para $p = 7, 11, 13, 17$. ✅

---

## 5. A Dualidade — Cascata como Dual do Eratóstenes

### 5.1. Isomorfismo

> **Teorema 9 (Dualidade Crivo-Cascata).** O crivo de Eratóstenes com roda $P_k\#$ e a cascata primorial com roda $P_k\#$ são **algoritmicamente isomorfos**: ambos executam exatamente as mesmas marcações, apenas em ordem diferente.

| Eratóstenes (com roda) | Cascata |
|------------------------|---------|
| Para cada $p$: marcar $P_k\# \cdot g + r$ para $r$ coprimo, $g = g_0, g_0+p, \ldots$ | Para cada $p$ e spoke $r$: marcar giro $g = g_0, g_0+p, \ldots$ |
| Itera sobre $p$, depois $(r,g)$ | Itera sobre $(r,p)$, depois $g$ |
| Trabalho: $\sum_p N/p \times \varphi(P_k\#)/P_k\#$ | Mesmo trabalho |

Verificado computacionalmente: razão cascata/SpokeBit $\approx 0.82\times$ (quase 1:1). ✅

---

## 6. Geometria dos Gaps — Ponteiros e Limites

### 6.1. Modelo de ponteiros

Cada primo $p > p_k$ define um **ponteiro** no odômetro do spoke $r$: o giro $g_0(r,p) = h(p,r)$ é a posição morta periódica. Quando múltiplos ponteiros convergem num giro, muitos spokes morrem, resultando em gaps maiores.

### 6.2. Resultados quantitativos

- **Pearson(#ponteiros, #primos/giro)**: $-0.662$
- **Cohen's d (desertos vs férteis)**: $3.35$
- **R² (modelo linear)**: $0.438$
- **Melhor modelo preditivo (MC5)**: MAE $= 6.65$ (6.8% vs naive)

---

## 7. Conexões com a Função Zeta

### 7.1. Produto de Euler como anti-cascata

A cascata é o produto $\prod(1 - 1/p)$ (filtro). Sua inversa é:

$$\prod_p \frac{1}{1 - 1/p} = \sum_{n=1}^{\infty} \frac{1}{n} = \zeta(1)$$

A base mista primorial é a versão combinatória e finita do Produto de Euler. Cada nível $c_k$ da base corresponde a um fator $(1 - 1/p_{k+1})$ do produto.

---

## 8. Síntese — O Que São os Contadores Primoriais?

Este trabalho apresenta um sistema de coordenadas primoriais para os inteiros no qual os filtros de primalidade aparecem como hiperplanos lineares modulares rotativos. A construção é equivalente ao crivo de Eratóstenes com roda, mas fornece uma interpretação geométrica dos resíduos, dos gaps, dos carries e das convoluções aditivas. O carry na base mista é o mecanismo de acoplamento entre níveis que torna a estrutura não-trivial.

---

## 9. Implementação Algorítmica: O Odômetro Segmentado

> [!NOTE]
> Para a especificação técnica completa de engenharia, contabilidade de operações (comparando Eratóstenes, Odds-only e Odômetro) e benchmarks de evolução, consulte o documento dedicado: [odometro_segmentado.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/shared/algoritmos/odometro_segmentado.md).

O **Odômetro Segmentado** é a realização em software da álgebra de coordenadas primoriais, projetado para contar/gerar primos na casa de bilhões de forma cache-bound (L1).

```
┌─────────────────────────────────────────────────────────┐
│              ODÔMETRO SEGMENTADO                        │
│                                                         │
│  ┌──────────────┐   ┌──────────────┐   ┌─────────────┐ │
│  │  Roda 30030   │   │ Segmentação  │   │ Marcação    │ │
│  │  5760 offsets │   │ Blocos 32KB  │   │ c × d       │ │
│  │  + 5760 gaps  │──▶│ Cache L1     │──▶│ Sem divisão │ │
│  │  (constante)  │   │ ~3050 blocos │   │ Gap-based   │ │
│  │  └──────────────┘   └──────────────┘   └─────────────┘ │
│          │                   │                  │        │
│          ▼                   ▼                  ▼        │
│     Pré-computação      Processamento       Coleta      │
│     (uma vez)           (por segmento)      (primos)    │
└─────────────────────────────────────────────────────────┘
```

### 9.1 Fase 0: Pré-computação da Roda (Uma única vez)

A roda primorial é gerada a partir das sementes fundamentais:

```javascript
const RAIZES = [2, 3, 5, 7, 11, 13];
let primorial = 1;
RAIZES.forEach(r => primorial *= r); // primorial = 2×3×5×7×11×13 = 30.030
```

Calculamos os offsets coprimos e as distâncias (**gaps**) entre eles:

```javascript
const offsets = [];
for (let i = 1; i < primorial; i += 2) {
    let coprimo = true;
    for (const r of RAIZES) {
        if (i % r === 0) { coprimo = false; break; }
    }
    if (coprimo) offsets.push(i);
}
// Resultado: 5.760 offsets coprimos (densidade inicial ~19.18%)

const gaps = new Uint16Array(numOffsets); // 5760 gaps
for (let i = 0; i < numOffsets - 1; i++) {
    gaps[i] = offsets[i + 1] - offsets[i];
}
gaps[numOffsets - 1] = primorial + offsets[0] - offsets[numOffsets - 1];
```

Com os gaps pré-computados, avançar de um candidato a outro custa uma única soma: `d += gaps[gi]`.

### 9.2 Fase 1: Primos Pequenos (Sementes)

Geramos todos os primos sementes até $\sqrt{N}$ usando um crivo simples:

```javascript
const sqrtLimit = Math.sqrt(limit) | 0;
const smComp = new Uint8Array(sqrtLimit + 1);
const smPrimes = [];
for (let p = 2; p <= sqrtLimit; p++) {
    if (!smComp[p]) {
        if (!raizSet.has(p)) smPrimes.push(p); // exclui as 6 raízes da roda
        for (let j = p * p; j <= sqrtLimit; j += p) smComp[j] = 1;
    }
}
```

### 9.3 Fase 2: Inicialização de Ponteiros Persistentes

Para cada primo semente $c$, mantemos um ponteiro $(d, \text{gapIndex})$ persistente para retomar a crivagem entre segmentos sem recalcular o pouso inicial:

```javascript
const nextD  = new Float64Array(numSmall);  // valor de d
const nextGI = new Int32Array(numSmall);    // índice do gap

for (let pi = 0; pi < numSmall; pi++) {
    const c = smPrimes[pi];
    const k = (c / primorial) | 0;
    const rem = c - k * primorial;
    let gi = 0;
    while (gi < numOffsets && offsets[gi] < rem) gi++;
    if (gi >= numOffsets) {
        nextD[pi]  = (k + 1) * primorial + offsets[0];
        nextGI[pi] = 0;
    } else {
        nextD[pi]  = k * primorial + offsets[gi];
        nextGI[pi] = gi;
    }
}
```

### 9.4 Fase 3: Processamento Segmentado (O Loop Principal)

Crivamos por janelas de tamanho `SEG` (32KB, sintonizadas com o cache L1):

```javascript
for (let lo = 0; lo <= limit; lo += SEG) {
    const hi = Math.min(lo + SEG - 1, limit);
    seg.fill(0, 0, hi - lo + 1);

    // Marcação de compostos por multiplicação e soma
    for (let pi = 0; pi < numSmall; pi++) {
        const c = smPrimes[pi];
        let d  = nextD[pi];
        let gi = nextGI[pi];

        if (c * d > hi) continue;

        while (c * d < lo) {
            d += gaps[gi];
            gi = gi + 1 < numOffsets ? gi + 1 : 0;
        }

        while (c * d <= hi) {
            seg[c * d - lo] = 1; // Marcação pura de composto
            d += gaps[gi];
            gi = gi + 1 < numOffsets ? gi + 1 : 0;
        }

        nextD[pi]  = d;
        nextGI[pi] = gi;
    }

    // Coleta de sobreviventes (primos)
    // ... avança no segmento usando gaps[gi] e coleta se seg[N - lo] == 0
}
```

---

## 10. Análise Fisiológica de Hardware: O Cache L1

O crivo de Eratóstenes ingênuo opera sobre arrays gigantescos em RAM (e.g. 100MB para $N=10^8$), causando cache misses sequenciais devido aos saltos de strides na marcação. 

O Odômetro Segmentado utiliza blocos de 32KB. Como esse tamanho está contido na cache L1 do processador, a latência de acesso para as marcações `seg[c*d - lo] = 1` cai de $\sim 60\text{ ns}$ (RAM) para $\sim 1\text{ ns}$ (L1).

### 10.1 Métricas Comparativas (JS, N=100.000.000)

| Métrica | Eratóstenes Naive | Odds-Only Segmentado | Odômetro Segmentado (v2) |
|---|:---:|:---:|:---:|
| **Múltiplos marcados** | 100% | 50% | **19.2%** |
| **Operação interna** | Soma fixa | Soma fixa | Soma + Multiplicação |
| **Custo por passo** | 1 soma | 1 soma | 1 soma + 1 mult |
| **Tempo Médio** | 1.008s | **0.207s** | 0.236s |

O Odômetro Segmentado marca **5x menos compostos** que o Eratóstenes naive, mas o custo computacional de realizar a multiplicação por passo no JIT compiler do JavaScript gera um overhead que o coloca ligeiramente atrás do odds-only puro em JS. Em código compilado C/C++, contudo, o ganho da eliminação de stride é superior.

### 10.2 Evolução Histórica do Odômetro

| Versão | Tempo (N=100M) | Desempenho relativo |
|---|:---:|:---:|
| Original (sem cache, 100MB) | 0.707s | 1.00x (baseline) |
| Segmentado v1 (busca linear de offsets) | 6.041s | 0.11x (catástrofe de loop) |
| **Segmentado v2 (gap-based stepping)** | **0.236s** | **3.00x mais rápido** |
