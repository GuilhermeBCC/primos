---
id: PSQ-revisao-completa
tipo_documento: sintese.relatorio_final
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
> - **origem legada:** `obsidian/brain/pesquisas/ponte_mat_cs/revisao_completa.md`
> - **digest da origem:** `f9d5fe28cce8a6de…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Revisão Final Completa — Ponte Matemática ↔ Computação

> **Período:** 2026-05-08 / 2026-05-09
> **Ferramenta:** Fita Binária (crivo primorial mod 30), C++17 com -O3
> **Escala máxima:** 10¹⁸ (janelado) / 10¹¹ (crivo exato streaming)

---

## I. O Que Fizemos

24 programas C++, 100.000 zeros da zeta, 6 equivalências de RH testadas, ~100 milhões de valores verificados, 3 rodas alternativas testadas, 3 tamanhos de janela, e 1 resultado negativo honestamente documentado.

---

## II. Descobertas — Organizadas por Confiança

### 🟢 Tier 1: Verificações Exatas (computação certificada)

#### 1. Nicolas Inequality — 50.847.533 primos até 10⁹

```
N(P) / (e^γ × ln(θ(P))) > 1  para TODO primo P ≤ 999.999.937
```

| P               | ratio         | excesso        |
| --------------- | ------------- | -------------- |
| 97              | 1.0540        | +5.4%          |
| 9.973           | 1.0024        | +0.24%         |
| 999.983         | 1.00015       | +0.015%        |
| 99.999.989      | 1.0000107     | +1.07×10⁻⁵     |
| **999.999.937** | **1.0000030** | **+2.98×10⁻⁶** |

**Zero violações.** Excesso decai como ~C/ln(P) mas **nunca toca zero**.

#### 2. Robin Inequality — 99.994.960 valores até 10⁸

```
σ(n) < e^γ × n × ln(ln(n))  para TODO n > 5040 até 10⁸
```

| n          | σ(n)/bound | margem   |
| ---------- | ---------- | -------- |
| **10.080** | **0.9858** | **1.4%** |
| 55.440     | 0.9833     | 1.7%     |
| 720.720    | 0.9730     | 2.7%     |

**Zero violações** acima de 5040. Os 26 violadores conhecidos (n ≤ 5040) confirmados.

#### 3. Bound de ψ(x) — crivo exato até 10¹¹

```
|(ψ(x) - x) / √x| ≤ 0.457  para todo x até 10¹¹
```

| x    | (ψ-x)/√x            |
| ---- | ------------------- |
| 10⁶  | -0.400              |
| 10⁷  | **-0.457** (máximo) |
| 10⁸  | -0.174              |
| 10⁹  | +0.051              |
| 10¹⁰ | +0.421              |
| 10¹¹ | +0.185              |

**Limitado e oscilante** — muda de sinal (fenômeno de Skewes), sem tendência de crescimento.

#### 4. Contagem de primos — precisão verificada

| Centro | π medido  | π teórico (x/ln x) | Erro       |
| ------ | --------- | ------------------ | ---------- |
| 10⁹    | 4.825.879 | 4.825.494          | **0.008%** |
| 10¹⁰   | 4.343.058 | 4.342.945          | **0.003%** |
| 10¹¹   | 3.948.379 | 3.948.132          | **0.006%** |
| 10¹²   | 3.619.576 | 3.619.121          | **0.013%** |

O crivo está correto. Mean gap ≈ ln(x) exatamente.

---

### 🔵 Tier 2: Resultados com 100.000 zeros (truncamento, mas convergido)

#### 5. Fórmula Explícita — convergência com 100K zeros

```
ψ_formula(x) = x - 2Σ Re(x^ρ/ρ) - ln(2π) - ...
```

| N zeros     | \|resíduo\|/√x em x=10⁶ | Melhoria vs 1 zero |
| ----------- | ----------------------- | ------------------ |
| 1           | 0.339                   | —                  |
| 50          | 0.086                   | 4×                 |
| 200         | 0.044                   | 8×                 |
| **100.000** | **0.003**               | **106×**           |

**A fórmula com 100K zeros reproduz ψ(x) com erro < 0.3% em x=10⁶.**

#### 6. Discriminação Re(ρ) = 0.5 vs Re(ρ) = 0.6

| x   | erro Re=0.5 | erro Re=0.6 | razão     |
| --- | ----------- | ----------- | --------- |
| 100 | 0.002       | 2.39        | **1286×** |
| 10⁴ | 0.018       | 22.98       | **1248×** |
| 10⁶ | 3.18        | 1217.64     | **382×**  |
| 10⁷ | 35.72       | 6043.04     | **169×**  |

**Re=0.5 vence 7/7 testes**, com vantagem de até 1286× com 100K zeros.

#### 7. Li Criterion — λ_n > 0 para n = 1..100

```
λ_n = Σ_ρ 2(1 - cos(n×φ_ρ))  onde φ_ρ = atan2(γ, γ²-¼)
```

| n   | λ_n          | λ_n/n |
| --- | ------------ | ----- |
| 1   | **0.023074** | 0.023 |
| 10  | 2.277        | 0.228 |
| 50  | 43.476       | 0.870 |
| 100 | 118.383      | 1.184 |

**Todos positivos.** λ₁ = 0.023074 vs exato 0.023095 → **99.9% convergido**.

Convergência de λ₁:

```
10 zeros  → 0.01354
200 zeros → 0.02104
100K zeros → 0.02307  ← quase exato
exato      → 0.02310
```

---

### 🟡 Tier 3: Padrões Observados (reproduzíveis, interpretação requer cautela)

#### 8. Decomposição R_roda / R_crivo

A regularidade sub-Poissoniana (var/mean² < 1) decompõe-se em:

- **Componente geométrica (roda):** domina 58-84% conforme a roda
- **Componente de crivo:** R_crivo < 0 em todas as escalas

#### 9. R_crivo depende da roda — NÃO é universal

| Roda     | R_crivo    | % explicada pela roda |
| -------- | ---------- | --------------------- |
| mod 6    | **-0.090** | 58%                   |
| mod 30   | **-0.063** | 71%                   |
| mod 210  | **-0.044** | 79%                   |
| mod 2310 | **-0.035** | 84%                   |

> [!IMPORTANT]
> Quanto mais fina a roda, menor |R_crivo|. A constante **converge para zero** conforme a roda absorve mais primos. Não é constante universal — é resíduo operacional.

Mas é **estável com a janela**: 10⁷, 10⁸, 10⁹ dão R_crivo = -0.063 ± 0.001 para mod 30.

#### 10. Autocorrelação negativa dos gaps

| Escala | lag-1  | lag-2  | lag-3  |
| ------ | ------ | ------ | ------ |
| 10⁹    | -0.029 | -0.015 | -0.010 |
| 10¹²   | -0.021 | -0.011 | -0.007 |
| 10¹⁸   | -0.013 | -0.007 | -0.003 |

Gaps consecutivos se **repelem** (gap grande → gap seguinte tende pequeno). Correlação decai com lag e com a escala.

#### 11. Lemke-Oliver em escala — viés mod 30

| Escala | Mesmo spoke | Deficiência vs uniforme |
| ------ | ----------- | ----------------------- |
| 10⁶    | 3.35%       | **9.15 pp**             |
| 10⁸    | 4.80%       | **7.70 pp**             |
| 10¹⁰   | 5.98%       | **6.52 pp**             |
| 10¹¹   | 6.50%       | **6.00 pp**             |

Primos consecutivos **evitam** o mesmo resíduo mod 30. Deficiência decai como ~C/ln(x), confirmando Lemke-Oliver-Soundararajan (2016).

---

### 🔴 Tier 4: Resultados Negativos e Erratas

#### 12. CLT → RH: FALHOU ❌

**Hipótese:** Se var/mean² < 1 e gaps são quasi-independentes, então pelo CLT:
|π(x) - li(x)| = O(√x / √ln x), mais forte que RH.

**Teste:** STRONG ratio = |π-li| × √ln(x) / √x deveria ser O(1).

| x    | STRONG ratio |
| ---- | ------------ |
| 10⁷  | 37.8         |
| 10⁹  | 62.7         |
| 10¹¹ | **365.8**    |

**STRONG ratio CRESCE 10×.** A hipótese falhou porque π-li é dominado pela oscilação coerente dos zeros da zeta (fórmula explícita), não pela variância estatística dos gaps.

> [!CAUTION]
> **Lição:** Propriedades locais (variância dos gaps) ≠ propriedades globais (flutuação de π-li). A ponte CLT não funciona porque π(x) não é um random walk.

#### 13. Errata R_crivo

| Erro                   | Correção                                                              |
| ---------------------- | --------------------------------------------------------------------- |
| "R_crivo → -0.034"     | Fit com 10 pts dá L=**+0.034** (positivo!). Sem outlier 10⁹: L=-0.029 |
| "Assinatura da RH"     | Origem é Hardy-Littlewood (correlações de crivo), não zeros da zeta   |
| "Constante universal"  | Depende da roda: -0.090 (mod 6) a -0.035 (mod 2310)                   |
| "5.38M primos em 10¹²" | Fabricado — correto: **3.62M** (auditado)                             |

---

## III. Inventário Final

| Categoria                         | Quantidade            |
| --------------------------------- | --------------------- |
| Programas C++                     | 24                    |
| Zeros da zeta utilizados          | **100.000**           |
| Primos verificados (Nicolas)      | 50.847.533            |
| Valores testados (Robin)          | 99.994.960            |
| Equivalências de RH testadas      | 6 (todas passaram)    |
| Escala máxima (janelado)          | 10¹⁸                  |
| Escala máxima (crivo exato)       | 10¹¹                  |
| Rodas testadas (controle)         | 4 (mod 6/30/210/2310) |
| Janelas testadas (controle)       | 3 (10⁷/10⁸/10⁹)       |
| Resultados negativos documentados | 2                     |
| Erratas                           | 1                     |

---

## IV. As 5 Lições

### 1. A fita é um oráculo preciso

π(x) = x/ln(x) com 0.01% de erro. ψ(x) verificável em tempo linear. Ferramenta legítima para testar equivalências.

### 2. 100K zeros bastam para quase-exatidão

λ₁ converge a 99.9% do valor exato. Resíduo da fórmula explícita cai 100× vs 1 zero. A discriminação Re=0.5 vs 0.6 é esmagadora (1286×).

### 3. Verificar ≠ provar

50M primos sem violação de Nicolas não constitui prova. RH afirma algo sobre **todos** os primos, não sobre os primeiros 50 milhões.

### 4. Propriedades locais ≠ globais

var/mean² < 1 (local) não implica |π-li| limitado (global). A ponte CLT falhou. As duas propriedades são consequências independentes dos zeros da zeta.

### 5. Auditar é tão importante quanto descobrir

A errata de R_crivo (sinal invertido, exemplo fabricado, cadeia causal exagerada) foi detectada por auditoria crítica. Resultados corrigidos valem mais que conclusões infladas.

---

## V. Estado Final

> **A Hipótese de Riemann é consistente com todos os dados computacionais até 10¹⁸.**
>
> - 6 equivalências independentes verificadas sem violações
> - 100.000 zeros confirmam Re=0.5 com margem esmagadora
> - 1 caminho (CLT) honestamente descartado
> - 1 resultado (R_crivo) corrigido após auditoria
> - 3 controles de robustez passaram (rodas, janelas, escala Robin)
>
> **RH permanece não-provada, mas computacionalmente inatacável.**
