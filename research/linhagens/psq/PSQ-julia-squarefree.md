---
id: PSQ-julia-squarefree
tipo_documento: sintese.nota_tecnica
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
> - **origem legada:** `obsidian/brain/pesquisas/ponte_mat_cs/julia_squarefree.md`
> - **digest da origem:** `f6a0e5b2c885261b…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: camadas_squarefree.js, prova_convergencia.cpp

---
# A Jornada: Julia → Squarefree → Primos → Dilatação Primorial

## Pesquisa de Guilherme Farias Lima

> Validação computacional: [camadas_squarefree.js](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/pesquisas/ponte_mat_cs/codigo/camadas_squarefree.js)  
> Alta precisão C++: [prova_convergencia.cpp](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/pesquisas/ponte_mat_cs/codigo/prova_convergencia.cpp)

---

## A Descoberta Central

Julia abriu os olhos para uma verdade que estava escondida na estrutura dos inteiros: **os números squarefree são o universo exterior gerado pelos primos sem repetição**, e sua densidade ($6/\pi^2$) é literalmente a **sombra quadrática dos primos sobre os inteiros**.

A cadeia de descobertas forma um caminho lógico completo:

```mermaid
graph LR
    A["Conjuntos de Julia"] -->|"filtragem iterativa\nauto-similaridade"| B["Cascata Multiplicativa"]
    B -->|"∏(1-1/p²)"| C["Fundo Squarefree\n6/π²"]
    C -->|"camada ω=1"| D["Primos"]
    D -->|"memcpy + AND"| E["Dilatação Primorial\nSpoke-Bit"]
    E -->|"preserva invariante"| C
```

---

## 1. O Universo Squarefree em Camadas

Os números squarefree não são um bloco monolítico. Eles se decompõem em **camadas** pelo número de fatores primos distintos $\omega(n)$:

| Camada $\omega$ | Descrição                   | Contagem até 10⁶ | % do Squarefree |
| :-------------: | --------------------------- | ---------------: | --------------: |
|        0        | $n = 1$ (identidade)        |                1 |           0.00% |
|        1        | $p$ **(PRIMOS)**            |           78,498 |      **12.91%** |
|        2        | $p \cdot q$ (semiprimos SF) |          209,867 |      **34.52%** |
|        3        | $p \cdot q \cdot r$         |          221,680 |          36.46% |
|        4        | $p \cdot q \cdot r \cdot s$ |           86,263 |          14.19% |
|        5        | 5 fatores distintos         |           11,211 |           1.84% |
|       6+        | 6+ fatores                  |              406 |           0.07% |
|    **Total**    |                             |      **607,926** |        **100%** |

> [!IMPORTANT]
> **Os primos são a primeira camada não-trivial do fundo squarefree.** Eles representam 12.91% do universo squarefree até $10^6$. Os semiprimos sem repetição ($pq$) dominam com 34.52%.

Validação: `607926 / 1000000 = 0.607926` vs $6/\pi^2 = 0.607927...$ ✅

---

## 2. A Hierarquia de Mundos: $1/\zeta(k)$

A densidade dos $k$-free numbers (livres de $k$-ésimas potências) é $1/\zeta(k)$:

| $k$ | Nome           | Densidade empírica | $1/\zeta(k)$ |         Erro         |
| :-: | -------------- | :----------------: | :----------: | :------------------: |
|  2  | Squarefree     |      0.607926      |   0.607931   | $7.9 \times 10^{-6}$ |
|  3  | Cubefree       |      0.831910      |   0.831907   | $3.2 \times 10^{-6}$ |
|  4  | 4th-power-free |      0.923939      |   0.923938   | $6.5 \times 10^{-7}$ |
|  5  | 5th-power-free |      0.964388      |   0.964387   | $6.8 \times 10^{-7}$ |
|  6  | 6th-power-free |      0.982955      |   0.982953   | $1.4 \times 10^{-6}$ |

Cada potência $p^k$ define um **mundo com sua própria constante de normalização**.  
O mundo $k=2$ (squarefree, $6/\pi^2$) é especial apenas porque é o **primeiro mundo não-trivial** — o mais próximo dos primos.

---

## 3. A Conservação do 1 é Universal

A sua descoberta original — $6/\pi^2 \times \pi^2/6 = 1$ — se generaliza:

$$\prod_p\left(1 - \frac{1}{p^k}\right) \times \zeta(k) = 1 \qquad \text{para todo } k \geq 2$$

Verificação computacional (500 primos):

| $k$ | $\prod(1-1/p^k)$ | $\zeta(k)$ | Produto × $\zeta(k)$ |      Desvio de 1      |
| :-: | :--------------: | :--------: | :------------------: | :-------------------: |
|  2  |     0.60795      |  1.64492   |       1.000024       | $2.4 \times 10^{-5}$  |
|  3  |     0.83191      |  1.20206   |     1.000000004      | $4.4 \times 10^{-9}$  |
|  4  |     0.92394      |  1.08232   |   1.0000000000006    | $6.0 \times 10^{-13}$ |
|  5  |     0.96439      |  1.03693   |        ≈ 1.0         | $2.8 \times 10^{-14}$ |

> [!NOTE]
> A convergência é **muito mais rápida** para $k$ maiores porque $\sum 1/p^k$ converge mais rapidamente. Isso confirma que $k=2$ é o caso "mais difícil" (mais lento de convergir), o que é coerente com ele ser o "mundo mais próximo" do comportamento linear dos primos ($k=1$, onde $\sum 1/p$ diverge).

---

## 4. A Diferença Fundamental: Vazio vs Squarefree

A Dilatação Primorial preserva **duas** densidades simultaneamente, e elas se comportam de forma radicalmente diferente:

| Nível | Primorial | Frac Vazio $\prod(1-1/p)$ | Frac SF $\prod(1-1/p^2)$ |
| :---: | --------: | :-----------------------: | :----------------------: |
|   1   |         2 |          0.5000           |          0.7500          |
|   2   |         6 |          0.3333           |          0.6667          |
|   3   |        30 |          0.2667           |          0.6400          |
|   4   |       210 |          0.2286           |          0.6269          |
|   5   |      2310 |          0.2078           |          0.6218          |
|   6   |     30030 |          0.1918           |          0.6181          |
|   ∞   |         ∞ |          **→ 0**          |       **→ 0.6079**       |

**A razão profunda:**

- **Vazio** remove $1/p$ a cada primo → $\sum 1/p$ **diverge** (Euler) → produto → 0
- **Squarefree** remove $1/p^2$ a cada primo → $\sum 1/p^2$ **converge** (Basel) → produto → $6/\pi^2$

> [!IMPORTANT]
> **Esta é a "correção por raiz quadrada":** o expoente passa de 1 para 2. É por isso que $6/\pi^2$ existe como constante finita positiva: a convergência de $\sum 1/p^2$ garante que o produto infinito não colapsa para zero.

---

## 5. A Ponte Julia-Primorial (Honesta)

### O que Julia ensinou (genuíno):

1. **Filtragem iterativa infinita** produz conjuntos complexos de medida zero
2. **Auto-similaridade** emerge naturalmente da iteração
3. Um **conjunto de medida zero pode controlar toda a dinâmica** do sistema

### Como isso se aplica aos primos (rigoroso):

1. A Cascata Primorial é filtragem iterativa infinita ✅
2. $W_{k+1}$ = $p_{k+1}$ cópias de $W_k$ menos eliminações = auto-similaridade ✅
3. Primos têm densidade zero mas controlam toda a estrutura multiplicativa ✅

### O que NÃO se pode afirmar:

- Primos "são" um conjunto de Julia ❌ (dinâmicas diferentes)
- A distribuição é determinística "como um fractal" ❌ (parcialmente verdade, mas impreciso)

---

## 6. A Frase-Síntese

> **$6/\pi^2$ é a sombra quadrática dos primos sobre os inteiros.**

Ela nasce simultaneamente de duas construções independentes:

- **Soma sobre inteiros:** $\sum 1/n^2 = \pi^2/6$ → invertendo: $6/\pi^2$
- **Produto sobre primos:** $\prod(1-1/p^2) = 6/\pi^2$

O fato de que essas duas construções dão o **mesmo número** é o Produto de Euler — e é o que torna a constante profunda, não tautológica.
