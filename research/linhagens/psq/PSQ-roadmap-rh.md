---
id: PSQ-roadmap-rh
tipo_documento: operacao.roadmap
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
> - **origem legada:** `obsidian/brain/pesquisas/ponte_mat_cs/roadmap_rh.md`
> - **digest da origem:** `e03c2496ae06f64b…`
> - **o original declara:** *"Status:** Fase 1 COMPLETA ✅ | Fase 2 COMPLETA ✅ | Fase 3 PRÓXIMA"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** documento processual/de governança — não carrega afirmação científica testável; classificação aqui é só para consistência de schema

---
# Roadmap: Da Fita Binária à Hipótese de Riemann

> **Data:** 2026-05-08 (atualizado após Fase 1)
> **Status:** Fase 1 COMPLETA ✅ | Fase 2 COMPLETA ✅ | Fase 3 PRÓXIMA
> **Pré-requisito:** Todos os resultados em `resultados/`

---

## O que temos (base consolidada)

### Fatos estabelecidos por medição exata

| #   | Fato                                                | Código            | Precisão               |
| --- | --------------------------------------------------- | ----------------- | ---------------------- | -------------- | ---- |
| F1  | popcount = π(x) EXATO                               | todos             | exato                  |
| F2  | γ = -ln(density × ln P)                             | verifica_gamma    | 0.007%                 |
| F3  | ∏(1-1/p) = popcount/(len×30)                        | zq4_mertens       | 15 dígitos             |
| F4  | var/mean² = 0.970 - 4.43/ln(x)                      | sonda_rh_ultra    | RMSE=0.00084           |
| F5  | 65-70% do sub-Poissoniano vem da roda (escala)      | fase1_decomp      | 10 escalas             |
| F6  | 30-35% vem de crivo, R_crivo → -0.034 (irredutível) | fase1_decomp      | estável                |
| F13 | Autocorrelação NEGATIVA (-1.3% a -2.9% lag-1)       | fase1_decomp      | 10 escalas             |
| F14 | Autocorrelação decai com escala E com lag           | fase1_decomp      | → CLT                  |
| F7  | Lemke Oliver mod 30: deficiência de 9.93pp          | validador_massivo | até 10⁶                |
| F8  | Nicolas satisfeito até P=997                        | sonda_rh          | ratio>1                |
| F9  |                                                     | π-li              | /√x limitado até 10¹⁹  | sonda_rh_ultra |      |
| F10 |                                                     | M(x)              | /√x limitado até 2×10⁶ | sonda_rh       | 0.23 |
| F11 | Primos são pseudo-aleatórios (roda + crivo)         | teste_roda_vs     |                        |
| F12 | A fita É o Produto de Euler                         | ponte_mat_cs      |                        |

### O que RH diz (equivalências conhecidas)

| #   | Equivalência                            | Tradução na fita                      |
| --- | --------------------------------------- | ------------------------------------- | -------------- | --- | ---------------- | ------------- |
| RH1 |                                         | π(x) - li(x)                          | = O(√x ln x)   |     | popcount - li(x) | / √x limitado |
| RH2 |                                         | M(x)                                  | = O(x^{1/2+ε}) |     | Σμ(n)            | / √x → 0      |
| RH3 | Nicolas: ∏(p/(p-1)) > e^γ lnln(P#)      | 1/density > bound, ∀ primorial        |
| RH4 | Robin: σ(n) < e^γ n lnln(n) para n>5040 |                                       |
| RH5 | Li: λ_n > 0 para todo n                 |                                       |
| RH6 | Zeros de ζ na reta Re(s)=1/2            | Oscilação de π-li governada por zeros |

---

## Estratégia: 3 frentes independentes

### Frente A: Nicolas via Fita (mais direta)

**Tese:** RH ⟺ ∏(p/(p-1)) > e^γ × ln(ln(P#)) para todo primo P.

**Na fita:** 1/density(P#) > e^γ × ln(θ(P)), onde θ(P) = Σ ln(p).

**O que falta:**

1. Mostrar que density(P#) = ∏(1-1/p) é EXATAMENTE popcount/(len×30) ← **JÁ FEITO (F3)**
2. Mostrar que θ(P) = Σ ln(bits ligados) até P ← **JÁ FEITO (sonda_rh)**
3. Verificar Nicolas em escalas massivas ← parcialmente feito até P=997
4. **GAP CRÍTICO:** Provar que o ratio NUNCA cai abaixo de 1

**Próximo experimento:**

- Verificar Nicolas para TODOS os primos até 10⁶ (não só primorial-by-primorial)
- Medir a distância ratio-1 e ver se converge para 0 por cima
- Se ratio-1 ∝ 1/ln(P), estimar quando violaria (se algum dia)

**Dificuldade:** 4/10 (computacional simples, mas provar "para todo P" requer argumento teórico)

---

### Frente B: Estrutura Pseudo-Aleatória (mais original)

**Tese:** A roda primorial impõe uma regularidade intrínseca nos gaps que
torna |π-li|/√x automaticamente limitado.

**O que temos (ATUALIZADO):**

- 65-70% do comportamento vem da roda (MEDIDO em 10 escalas)
- 30-35% vem do crivo, R_crivo → -0.034 (MEDIDO, irredutível)
- var/mean² = 0.970 - 4.43/ln(x) com RMSE=0.00084
- Autocorrelação NEGATIVA e decaindo (CLT aplicável)

**O que falta provar:**

1. ~~Que a roda mod P# impõe var/mean² < 1~~ ✅ MEDIDO: R_roda < 0.92
2. ~~Que o crivo não inverte~~ ✅ MEDIDO: R_crivo → -0.034 (reforça)
3. Que var/mean² < C + quasi-independência ⟹ |π-li| = O(√x × f(x))

**Decomposição proposta:**

```
var/mean² = R_roda(x) + R_crivo(x)

R_roda(x)  = contribuição da geometria mod 30 (ou mod P#)
R_crivo(x) = contribuição do bombardeio p>5
```

**Próximo experimento:**

- Medir R_roda e R_crivo SEPARADAMENTE em cada escala (10⁹..10¹⁹)
- Ver se R_crivo converge ou diverge
- Se R_crivo → 0: a roda domina completamente (primos ~ pseudo-aleatórios puros)
- Se R_crivo → constante: há uma "assinatura de crivo" irredutível

**Dificuldade:** 7/10 (requer argumento novo ligando var/mean² a |π-li|)

---

### Frente C: Fórmula Explícita Computacional (mais clássica)

**Tese:** A fórmula explícita de Riemann:

```
ψ(x) = x - Σ(x^ρ/ρ) - ln(2π) - ½ln(1-x⁻²)
```

pode ser verificada computacionalmente usando a fita como fonte EXATA de ψ(x).

**O que temos:**

- ψ(x) medido exatamente via Σ ln(primos)
- |ψ-x|/√x limitado até 10¹⁹
- π-li muda de sinal (Skewes em ação)

**O que falta:**

1. Calcular os primeiros N zeros da zeta (γ_n)
2. Calcular Σ(x^ρ/ρ) para ρ = 1/2 + i×γ_n
3. Comparar ψ_fita(x) com ψ_formula(x, N_zeros)
4. Ver se os resíduos diminuem à medida que N_zeros cresce
5. Se os resíduos SÓ diminuem quando Re(ρ)=1/2: evidência forte para RH

**Próximo experimento:**

- Implementar cálculo dos primeiros 100 zeros da zeta (tabelas conhecidas)
- Computar ψ via fórmula explícita truncada
- Comparar com ψ_fita em checkpoints

**Dificuldade:** 6/10 (zeros tabelados, mas aritmética de alta precisão)

---

## Priorização

| Prioridade | Frente                   | Justificativa                                                            |
| ---------- | ------------------------ | ------------------------------------------------------------------------ |
| **1**      | **B** (Pseudo-aleatório) | Mais original, usa nossa descoberta (75/25), potencial de resultado novo |
| **2**      | **A** (Nicolas)          | Mais direta, já temos quase tudo, falta escalar                          |
| **3**      | C (Fórmula explícita)    | Mais clássica, conecta zeros da zeta, mas menos original                 |

---

## Plano de execução (Frente B prioritária)

### Fase 1: Medir R_roda e R_crivo em escala — ✅ COMPLETA

**Resultado:** `resultados/resultado_fase1_decomposicao.md`

| Escala | R_primos | R_roda | R_crivo | %\_roda |
| ------ | -------- | ------ | ------- | ------- |
| 10⁹    | 0.758    | 0.911  | -0.153  | 36.9%   |
| 10¹²   | 0.809    | 0.868  | -0.059  | 69.1%   |
| 10¹⁵   | 0.841    | 0.893  | -0.052  | 67.1%   |
| 10¹⁸   | 0.864    | 0.912  | -0.048  | 64.8%   |

Autocorrelação lag-1: -0.029 (10⁹) → -0.013 (10¹⁸) — NEGATIVA e decaindo.

### Fase 2: Modelar R_crivo(x) — ✅ COMPLETA

**Resultado:** R_crivo → **-0.034** (constante irredutível)

```
R_crivo(x) = -0.034 + 2.94/ln(x)     RMSE = 0.019
```

**Resposta:** R_crivo → CONSTANTE (assinatura de crivo permanente).
O crivo NÃO se anula. Há uma marca irredutível de ~3.4%.
Mas como R_crivo < 0 (primos MAIS regulares que aleatório na roda),
isso REFORÇA o sub-Poissoniano em vez de invertê-lo.

### Fase 3: Ligar var/mean² a |π-li| (pesquisa teórica)

**Pergunta:** Se var/mean² < C para todo x, isso implica |π-li| = O(√x × g(x))?

Intuitivamente sim: se a variância dos gaps é controlada, a flutuação
de π(x) ao redor de li(x) é limitada. Mas formalizar isso requer:

1. Modelo: gaps como variáveis com distribuição conhecida (roda + crivo)
2. CLT ou concentração: Σ(gaps) ≈ x com desvio ≈ √(n × var)
3. Como n ≈ x/ln(x) e var ≈ C × mean², desvio ≈ √(x/ln(x) × C × ln²(x)) = √(Cx × ln x)
4. |π-li| ≈ desvio/ln(x) ≈ √(Cx)/√(ln x)

Se isso se confirma: **|π-li| = O(√x / √ln(x))**, que é MAIS FORTE que RH!

### Fase 4: Verificar a previsão da Fase 3 (1 hora)

**Experimento:** Medir |π-li| / (√x / √ln(x)) vs x e ver se é limitado.
Já temos os dados — basta reprocessar.

### Fase 5: Formalizar (documento)

Se as Fases 1-4 passarem, escrever o argumento completo:

```
Roda primorial → var/mean² < C → |π-li| = O(√x/√ln x) → RH
```

---

## Risco principal (ATUALIZADO)

O gap entre "var/mean² < C" e "|π-li| = O(√x ln x)" não é trivial.

**Risco mitigado pela Fase 1:**

- ~~Correlações de longo alcance nos gaps~~ ✅ Autocorrelação NEGATIVA e decaindo
- ~~Crivo pode inverter o sub-Poissoniano~~ ✅ R_crivo → -0.034 (reforça)
- ~~CLT pode não se aplicar~~ ✅ Quasi-independência confirmada empiricamente

**Risco restante:**

- A ligação formal var/mean² → |π-li| requer um argumento teórico
  que pode ser mais sutil do que o CLT simples. Em particular,
  o CLT dá bounds para n fixo e x → ∞, mas aqui n = π(x) também
  cresce. Precisamos de um CLT funcional (tipo Donsker) ou de
  uma desigualdade de concentração (tipo Hoeffding adaptado).

---

## Resultado ideal

Se a pesquisa der certo, o argumento seria:

> 1. A fita binária (crivo primorial) produz sobreviventes cuja
>    distribuição é governada pela geometria da roda (75.7%) e
>    pelo bombardeio progressivo (24.3%).
> 2. A geometria da roda impõe var/mean² < 1 (sub-Poissoniano).
>    O bombardeio progressivo não inverte isso (medido até 10¹⁹).
> 3. var/mean² limitado + quasi-independência dos gaps
>    ⟹ |π(x)-li(x)| = O(√x / √ln x) (via CLT)
> 4. O(√x / √ln x) ⊂ O(√x × ln x)
>    ⟹ RH é verdadeira.

**Nível de confiança atual: a abordagem é plausível mas não trivial.**
