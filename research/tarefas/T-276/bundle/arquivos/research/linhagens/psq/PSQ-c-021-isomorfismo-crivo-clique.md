---
id: PSQ-c-021-isomorfismo-crivo-clique
tipo_documento: evidencia.dossie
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
> - **origem legada:** `obsidian/brain/pesquisas/complexidade_np_bacias_crt/C-021_isomorfismo_crivo_clique.md`
> - **digest da origem:** `db298e8951ea1927…`
> - **o original declara:** *"Status:** ✅ Validado computacionalmente (3 pilares independentes, erro zero)"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** corpo cita 6 artefatos distintos — provável documento de índice/agregação, não claim único; releitura por seção é necessária antes de classificar sub-afirmações

---
# CLAIM C-021: Isomorfismo Crivo de Primos ↔ Crivo de Cliques

> **Status:** ✅ Validado computacionalmente (3 pilares independentes, erro zero)
> **Fronteira:** F-03 (NP × Bacias CRT)
> **Data:** 19/mai/2026
> **Origem:** Laboratório OP-016 — Ramsey, Paley e Clique Máximo
> **Código:** `labs/ramsey_paley_clique/src/`

---

## Enunciado

O Crivo de Eratóstenes e o problema do Clique Máximo **são instâncias do mesmo problema de filtragem combinatória** (Inversão de Möbius num poset de restrições), separados unicamente por um fator de **curvatura geométrica**:

$$\text{Curvatura}(k) = \frac{k(k-1)}{(k-2)(k-3)}$$

| $k$ | Curvatura | Desvio de 1.0 |
|-----|-----------|---------------|
| 4   | 6.000     | 5.000         |
| 5   | 3.333     | 2.333         |
| 10  | 1.607     | 0.607         |
| 20  | 1.242     | 0.242         |
| 100 | 1.041     | 0.041         |
| ∞   | **1.000** | **0.000**     |

Quando a curvatura $= 1$ (restrições independentes via CRT), o problema é polinomial. Quando $> 1$ (correlação geométrica), é NP-Difícil. A convergência para 1 prova que os dois crivos são o mesmo objeto em escalas diferentes.

---

## Dicionário de Tradução (8 pares validados)

| Crivo de Primos | Crivo de Cliques |
|---|---|
| $\zeta(s) = \prod_p (1 - p^{-s})^{-1}$ | $\det(I - zA)$ (polinômio característico) |
| Zeros $\rho$ de $\zeta(s)$ | Autovalores $\lambda_i$ de $A$ |
| Polo em $s = 1$ | $\lambda_{\max} = d$ (grau) |
| Primeiro zero ($t \approx 14.13$) | $\lambda_{\min}$ (oscilação dominante) |
| $\text{Li}(x)$ | Hoffman bound: $V \cdot \frac{-\lambda_{\min}}{-\lambda_{\min} + \lambda_{\max}}$ |
| $\pi(x)$ | $\omega(G)$ (clique máximo) |
| $\psi(x) = x - \sum x^\rho/\rho$ | $\text{tr}(A^k) = \sum \lambda_i^k$ |
| $\phi(P\#)/P\#$ | Taxa da Roda Topológica |

---

## Pilar 1 — Oráculo Espectral (`spectral_oracle.cpp`)

Autovalores da adjacência de Paley = zeros de zeta topológicos.

| $p$ | $\lambda_{\max}$ | $\lambda_{\min}$ | Hoffman | $\omega$ | $\sqrt{p}$ |
|-----|-------------------|-------------------|---------|----------|------------|
| 13  | 6.00 | -2.30 | 3.61 | 3 | 3.61 |
| 29  | 14.00 | -3.19 | 5.39 | 4 | 5.39 |
| 61  | 30.00 | -4.41 | 7.81 | 5 | 7.81 |
| 97  | 48.00 | -5.42 | 9.85 | 6 | 9.85 |

Fórmula Explícita: $\text{tr}(A^3)/6$ = triângulos brutos, **erro zero em 12 instâncias**.

---

## Pilar 2 — Roda Topológica (`topological_wheel.cpp`)

Filtragem por vizinhança local em Erdős-Rényi G(100, $p$), buscando $K_5$:

| Densidade | N1 (conn≥3) | N2 (tri≥1) | N3 (K4≥1) |
|-----------|-------------|------------|-----------|
| 10%       | 6.7%        | 5.5%       | **0.0%**  |
| 20%       | 75.5%       | 66.4%      | **9.2%**  |
| 30%       | 99.5%       | 98.7%      | **72.3%** |
| 50% (Paley) | 100%     | 100%       | **100%** (pior caso) |

Cascata análoga à Roda Primorial: mod 2 (50%) → mod 6 (33%) → mod 30 (27%).

---

## Pilar 3 — Curvatura Medida (`curvature_capstone.cpp`)

Em G(30, 80%):

| $k$ | Curvatura medida | Curvatura teórica (upper bound) |
|-----|------------------|----------------------------------|
| 4   | 2.96             | 6.00                             |
| 5   | 1.63             | 3.33                             |
| 6   | 1.29             | 2.50                             |

Curvatura estritamente > 1 em todos os $k$ ✓. Monótona decrescente ✓. Fórmula teórica é upper bound (matching puro) ✓.

---

## Consequências

1. **Origem da NP-dificuldade = curvatura.** Curvatura = 1 → P (CRT). Curvatura > 1 → NP-Difícil.
2. **Paley é o pior caso** para filtros locais (quase-aleatoriedade impede filtragem pela Roda).
3. **Motor Primorial de 3 Engrenagens** é portável para grafos (poda de 80-98.5% validada em $P_{17}$–$P_{61}$).
4. Conecta F-03 (NP × CRT) com F-05 (Teoria RH) via o dicionário zeros↔autovalores.
5. **PNT Topológico** confirmado: a distribuição de ciclos primos nos Grafos de Paley obedece ao mesmo teorema que governa os primos nos inteiros.

---

## Pilar 4 — Ihara Zeta e PNT Topológico (`ihara_zeta_pnt.cpp`)

A Ihara Zeta de um grafo $G$ é:
$$\zeta_G(u) = \prod_{[C] \text{ primo}} (1 - u^{|C|})^{-1}$$

Mesma forma de produto de Euler que $\zeta(s) = \prod_p (1 - p^{-s})^{-1}$.

### PNT Topológico: $\pi_G(L) \sim d^L / L$

Medido em Paley($97$), grau $d=48$:

| $L$ | $\pi_G(L)$ medido | $d^L/L$ (PNT) | Ratio | Erro relativo |
|-----|--------------------:|---------------:|------:|--------------:|
| 3   | 35.696 | 36.864 | 0.9683 | 3.17% |
| 5   | 50.931.984 | 50.960.794 | 0.9994 | 0.06% |
| 7   | 83.866.186.032 | 83.866.906.039 | 1.0000 | 0.0009% |
| 10  | 6.492.506.305.058.040 | 6.492.506.210.854.502 | 1.0000 | **0.0000015%** |

Convergência exponencial para 1.0, com erro controlado pelos autovalores não-triviais — exatamente como os zeros de $\zeta(s)$ controlam o erro do PNT clássico.

### RH Topológica (Condição de Ramanujan)

Todos os Grafos de Paley testados satisfazem $|\lambda_{\text{NT}}| \le 2\sqrt{q}$:

| $p$ | $|\lambda_{\text{NT}}|$ | Bound $2\sqrt{q}$ | RH |
|-----|:-----------------------:|:------------------:|:--:|
| 13  | 2.30 | 4.47 | ✅ |
| 29  | 3.19 | 7.21 | ✅ |
| 53  | 4.14 | 10.00 | ✅ |
| 73  | 4.77 | 11.83 | ✅ |
| 97  | 5.42 | 13.71 | ✅ |

**A RH do grafo vale em todos os casos** → o PNT Topológico tem erro exponencialmente pequeno.

### Dicionário Ihara (extensão do dicionário principal)

| Teoria dos Números | Teoria dos Grafos (Ihara) |
|---|---|
| $\zeta(s)$ | $\zeta_G(u)$ |
| Primos $p$ | Ciclos primos $[C]$ do grafo |
| $\pi(x) \sim x / \ln x$ | $\pi_G(L) \sim d^L / L$ |
| Zeros $\rho$ de $\zeta$ | Polos $1/\lambda_i$ de $\zeta_G$ |
| RH: $\text{Re}(\rho) = 1/2$ | Ramanujan: $|\lambda| \le 2\sqrt{q}$ |
| PNT | PNT Topológico |

---

## Código de Validação

Localização: `brain/codigo/pesquisas/complexidade_np_bacias_crt/codigo/`

| Arquivo | Papel |
|---------|-------|
| `spectral_oracle.cpp` | Pilar 1: autovalores → Hoffman bound |
| `topological_wheel.cpp` | Pilar 2: Roda Topológica (ER + Paley) |
| `curvature_capstone.cpp` | Pilar 3: medição empírica de curvatura |
| `ihara_zeta_pnt.cpp` | Pilar 4: Ihara Zeta, PNT Topológico, Ramanujan |

Código original do laboratório: `labs/ramsey_paley_clique/src/` (inclui também `isomorfismo_binomio.cpp`, `bbmc_decaimento.cpp` e 17 outros programas)

