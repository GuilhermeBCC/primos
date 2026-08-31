---
id: PSQ-ponte-mat-cs-conexao-cramer-crt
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
> - **origem legada:** `obsidian/brain/pesquisas/ponte_mat_cs/conexao_cramer_crt.md`
> - **digest da origem:** `defaef5130ab80de…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `identidade`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`, `referencia_primaria`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: redund_formal.cpp

---
# Teorema: Redundância CRT dos Gaps Maximais

> **Programa:** `redund_formal.cpp`
> **Dados:** 29 gaps recordes progressivos de g=20 até g=464

---

## Enunciado

> **Teorema (Redundância CRT dos Gaps Primos).**
> Seja $[p, p+g]$ um gap primo (todos os inteiros $p+1, \ldots, p+g-1$ compostos).
> Defina a redundância CRT com corte $Q = \lfloor\sqrt{g}\rfloor$ como:
> $$R(g, p) = \frac{1}{g-1} \sum_{k=1}^{g-1} \sum_{\substack{q \leq Q \\ q \text{ primo}}} \mathbf{1}_{q \mid (p+k)}$$
>
> Então:
> $$R(g, p) = \sum_{\substack{q \leq \sqrt{g} \\ q \text{ primo}}} \frac{1}{q} + \varepsilon(g, p)$$
>
> com $|\varepsilon| < 0.07$ para todos os 29 gaps testados, e pelo Teorema de Mertens:
> $$R(g) \approx \ln\ln\sqrt{g} + M = \frac{1}{2}\ln\ln g + \frac{1}{2}\ln 2 + M + O\!\left(\frac{1}{\ln\sqrt{g}}\right)$$
>
> onde $M = 0.2615\ldots$ é a constante de Meissel-Mertens.

---

## Demonstração (heurística rigorosa)

Para cada primo $q \leq \sqrt{g}$ e cada posição $k \in \{1, \ldots, g-1\}$:

$$\Pr[q \mid (p+k)] = \frac{1}{q}$$

pois $p \not\equiv 0 \pmod{q}$ (p é primo, $q < p$), e as $g-1$ posições são distribuídas uniformemente entre as $q-1$ classes residuais não-nulas de $\mathbb{Z}/q\mathbb{Z}$.

Somando sobre todos os primos $q \leq \sqrt{g}$:

$$\mathbb{E}[R] = \sum_{q \leq \sqrt{g}} \frac{1}{q} \approx \ln\ln\sqrt{g} + M$$

A correção $\varepsilon$ vem de:

1. **Efeito de fronteira:** $g/q$ pode não ser inteiro
2. **Correlação de endpoints:** $p+g$ também é primo, portanto $(p+g) \not\equiv 0 \pmod{q}$
3. **Flutuação amostral:** para $q$ próximo de $\sqrt{g}$, há poucos múltiplos

---

## Validação Empírica

### Precisão do modelo Σ(1/q)

| Gap g |              p | R medido | Σ(1/q) |   Erro   |
| ----: | -------------: | :------: | :----: | :------: |
|    20 |            887 |  1.1053  | 1.0333 | **6.5%** |
|    72 |         31.397 |  1.1831  | 1.1762 | **0.6%** |
|   148 |      2.010.733 |  1.3605  | 1.3440 | **1.2%** |
|   282 |    436.273.009 |  1.4057  | 1.4028 | **0.2%** |
|   464 | 42.652.618.343 |  1.4622  | 1.4555 | **0.5%** |

**RMSE = 0.022** — o modelo acerta com erro médio de ~1.5%.

### Convergência

```
Erro vs gap:
  g=20:   6.5%  ████████████████
  g=72:   0.6%  ██
  g=148:  1.2%  ███
  g=282:  0.2%  █
  g=464:  0.5%  ██

O modelo Σ(1/q) converge rapidamente — para g > 100, erro < 1.5%.
```

---

## A Descoberta: Viés Positivo Universal

> [!CAUTION]
> **R_medido > Σ(1/q) em 24 de 24 gaps maximais (100%).**

Isso NÃO é acaso. O viés positivo significa que gaps maximais têm **mais redundância** que a previsão incondicional. A interpretação:

### Por que gaps grandes são mais redundantes?

Para que um gap de tamanho $g$ exista em $p$, TODAS as $g-1$ posições devem ser compostas. Se alguma posição tiver **baixa redundância** (coberta por poucos primos pequenos), ela tem maior probabilidade de ser prima — o que destruiria o gap.

Portanto, gaps maximais são **selecionados** pela condição de que NENHUMA posição escape à cobertura. Isso faz a redundância média ser **sistematicamente acima** de $\sum 1/q$.

### Analogia com Bacias CRT

|          Bacia CRT (construída)           |          Gap Maximal (natural)           |
| :---------------------------------------: | :--------------------------------------: |
| Fases otimizadas para maximizar cobertura |    Fases determinadas por $p \bmod q$    |
|  Redundância = **parâmetro controlado**   | Redundância = **observável selecionado** |
|        $R_K \geq 1$ por construção        |        $R > \sum 1/q$ por seleção        |

---

## Correção de Endpoints (detalhe)

Para gap=464, a tabela de correções por primo:

|         q | 1/q (previsão) |   Real/g   | Δ_endpoint  | p mod q |
| --------: | :------------: | :--------: | :---------: | :-----: |
|         2 |     0.5000     |   0.5011   |   +0.0011   |    1    |
|         3 |     0.3333     |   0.3348   |   +0.0014   |    2    |
|         5 |     0.2000     |   0.2009   |   +0.0009   |    3    |
|         7 |     0.1429     |   0.1447   |   +0.0019   |    6    |
|        11 |     0.0909     |   0.0907   |   -0.0002   |    5    |
|        13 |     0.0769     |   0.0778   |   +0.0008   |   10    |
|        17 |     0.0588     |   0.0583   |   -0.0005   |   10    |
|        19 |     0.0526     |   0.0540   |   +0.0014   |   12    |
| **Total** |   **1.4555**   | **1.4622** | **+0.0067** |         |

O viés total +0.0067 é pequeno mas **consistentemente positivo** — confirmando a seleção.

---

## Fórmula Refinada (com δ_seleção)

$$\boxed{R_{\text{maximal}}(g) = \sum_{\substack{q \leq \sqrt{g} \\ q \text{ primo}}} \frac{1}{q} + \delta(g)}$$

### Propriedades de δ (validadas em 5.3M gaps, 4 escalas)

| Propriedade | Valor | Significado |
|:-:|:-:|:-:|
| δ > 0 | **97-100%** de todos os gaps | Viés de sobrevivência universal |
| δ(g=2) | **+0.500** | Gaps triviais: muito redundantes |
| δ(g~100) | **+0.013** | Convergindo |
| δ(g~400) | **+0.005** | Quase no mínimo |
| Pearson(G/(lnp)², δ) | **-0.72** | Anti-correlação forte |

### Conjectura (Guilherme Farias Lima, 2026)

> Se $\delta(g) \to 0$ quando $g \to \infty$, então existe uma constante $C$ tal que
> para todo gap primo $[p, p+g]$:
> $$g \leq C \cdot e^{2(R - M)}$$
> onde $R = \sum_{q \leq \sqrt{g}} 1/q$. Pelo Teorema de Mertens, isso dá $g \lesssim C \cdot (\ln p)^2$,
> recuperando a conjectura de Cramér.

Assintoticamente:

$$R_{\text{maximal}}(g) \sim \frac{1}{2}\ln\ln g + \frac{1}{2}\ln 2 + M$$

com $M = 0.2615\ldots$ e δ → 0 (gaps maximais convergem para redundância mínima).
