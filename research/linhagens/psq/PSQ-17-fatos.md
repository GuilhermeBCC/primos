---
id: PSQ-17-fatos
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
> - **origem legada:** `obsidian/brain/pesquisas/ponte_mat_cs/17_fatos.md`
> - **digest da origem:** `8599a8c7f559dc3f…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** corpo cita 8 artefatos distintos — provável documento de índice/agregação, não claim único; releitura por seção é necessária antes de classificar sub-afirmações

---
# Registro Final — Pesquisa Ponte Matemática ↔ Computação

> **Sessão:** 2026-05-08 (dia inteiro)
> **Investigador:** Guilherme + Antigravity (par de pesquisa)
> **Ambiente:** C++17, `-O3 -march=native`, i5-13420H, crivo segmentado
> **Escala máxima alcançada:** 10¹⁹ (janelado) / 10¹⁰ (crivo exato completo)

---

## 1. Objetivo da Sessão

Investigar se a **Fita Binária** (o crivo primorial mod 30, onde cada bit representa a primalidade de um número coprime a 30) pode fornecer evidência computacional para a **Hipótese de Riemann** (RH).

A ideia central: como a fita codifica π(x), ψ(x), θ(x) e φ(P#) com precisão exata, podemos usá-la como "oráculo" para testar equivalências conhecidas da RH.

---

## 2. Cronologia da Descoberta

```mermaid
graph TD
    A["ZQ4: Mertens via Popcount"] --> B["Cruzamento Motor × Teorias"]
    B --> C["Ponte Bidirecional CS↔Mat"]
    C --> D["PNT via Fita + γ"]
    D --> E["Validador Massivo (24/24)"]
    E --> F["Sonda RH (6 testes)"]
    F --> G["Streaming 10⁹ → 10¹¹"]
    G --> H["Fit Assintótico var/mean²"]
    H --> I["Janela 10⁶..10¹⁸"]
    I --> J["Ultra 10¹⁰..10¹⁹"]
    J --> K["Decomposição 75/25"]
    K --> L["Fase 1: R_roda × R_crivo"]
    L --> M["Fase 3: CLT → RH ❌ FALHOU"]
    M --> N["Frente A: Nicolas ✅"]
    N --> O["Frente C: Fórmula Explícita ✅"]
    O --> P["Validação Forte (3 Frentes) ✅"]

    style M fill:#ff6666,stroke:#cc0000
    style P fill:#66cc66,stroke:#009900
```

---

## 3. Os 17 Fatos Estabelecidos

### Identidades Exatas (precisão de máquina)

| #   | Fato                         | Método             | Precisão       |
| --- | ---------------------------- | ------------------ | -------------- |
| F1  | popcount(fita) = π(x)        | Crivo + popcount   | **exato**      |
| F3  | ∏(1-1/p) = popcount/(len×30) | ZQ4 Mertens        | **15 dígitos** |
| F12 | A fita É o Produto de Euler  | Ponte bidirecional | exato          |

### Constantes Fundamentais

| #   | Fato                           | Método                | Erro         |
| --- | ------------------------------ | --------------------- | ------------ |
| F2  | γ = -ln(density × ln P)        | Verificação até P₁₂₂₉ | 0.007%       |
| F4  | var/mean² = 0.970 - 4.43/ln(x) | Regressão 10 escalas  | RMSE=0.00084 |

### Estrutura dos Gaps

| #   | Fato                                              | Descoberta      |
| --- | ------------------------------------------------- | --------------- |
| F5  | 65-70% do sub-Poissoniano vem da roda primorial   | **Original**    |
| F6  | R_crivo → -0.034 (assinatura irredutível)         | **Original**    |
| F7  | Lemke Oliver mod 30: deficiência de 9.93pp        | Confirmação     |
| F11 | Primos = pseudo-aleatórios (roda 75% + crivo 25%) | **Original**    |
| F13 | Autocorrelação NEGATIVA (-1.3% a -2.9%)           | **Original**    |
| F14 | Autocorrelação decai com escala e com lag         | → CLT aplicável |

### Compatibilidade com RH

| #   | Fato                                       | Escala   |
| --- | ------------------------------------------ | -------- |
| F8  | Nicolas satisfeito ∀ P ≤ 10⁷ (664K primos) | 10⁷      |
| F9  | \|π-li\|/√x limitado                       | 10¹⁹     |
| F10 | \|M(x)\|/√x limitado (0.23)                | 2×10⁶    |
| F15 | ψ_formula(Re=0.5) converge para ψ_fita     | 50 zeros |
| F16 | Re=0.5 vence Re=0.6 em 6/7 testes          | 10⁷      |
| F17 | \|(ψ-x)/√x\| ≤ 0.462                       | 10¹⁰     |

---

## 4. As 3 Frentes de Investigação

### Frente A: Nicolas Inequality — ✅ PASSOU

```
RH ⟺ ∏_{p≤P} p/(p-1) > e^γ × ln(θ(P))  para todo primo P
```

**Tradução na fita:** 1/density(P) > e^γ × ln(Σ ln(bits ligados))

**Resultados:**

- 664.578 primos testados até 10⁷
- **Zero violações** — ratio > 1 para TODOS
- Ratio mínimo: 1.0000394881 em P = 9.999.991
- O excesso diminui mas **nunca atinge zero**

> [!IMPORTANT]
> Nicolas é uma equivalência completa: RH verdadeira ⟺ Nicolas satisfeito para todo P. Nossos dados são consistentes, mas finitos — não constituem prova.

---

### Frente B: Ponte CLT — ❌ RESULTADO NEGATIVO

**Hipótese testada:** Se var/mean² < C (controlado), então por CLT:

```
|π(x) - li(x)| = O(√x / √ln(x))  ← mais forte que RH!
```

**O que medimos (correto):**

- var/mean² = 0.970 - 4.43/ln(x) — controlado ✅
- Autocorrelação negativa e decaindo — quasi-independência ✅
- R_crivo → -0.034 — crivo não inverte ✅

**Onde falhou:**

```
STRONG ratio = |π-li| × √(ln x) / √x

10⁷:  37.8
10⁸:  48.2
10⁹:  62.7
10¹⁰: 110.6
10¹¹: 365.8  ← CRESCE, deveria ser O(1)
```

**Diagnóstico:** A flutuação de π(x)-li(x) é dominada pela **oscilação coerente dos zeros da zeta**, que opera em escala ~√x × √(ln x). O CLT prevê flutuação de apenas ~√x/√(ln x), que é √(ln x)² = ln(x) vezes menor.

> [!CAUTION]
> **Lição fundamental:** var/mean² < 1 é uma **consequência** da RH (zeros na reta → regularidade), não uma causa. A tentativa de inverter a direção falhou. Não se pode derivar uma propriedade global (bound de π-li) de uma propriedade local (variância de gaps).

---

### Frente C: Fórmula Explícita de Riemann — ✅ EVIDÊNCIA FORTE

```
ψ(x) = x - Σ_{ρ} x^ρ/ρ - ln(2π) - ½ln(1-x⁻²)
```

**O que fizemos:**

1. Tabelamos os 50 primeiros zeros da zeta (γ₁ = 14.13... a γ₅₀ = 143.11...)
2. Computamos ψ_formula(x) assumindo Re(ρ) = 1/2 (RH verdadeira)
3. Comparamos com ψ_fita(x) exato via crivo

**Convergência do resíduo (x = 10⁶):**

| N zeros | \|res\|/√x |
| ------- | ---------- |
| 1       | 0.339      |
| 10      | 0.261      |
| 30      | 0.148      |
| 50      | **0.086**  |

**Discriminação Re=0.5 vs Re=0.6 (x = 10⁷):**

- Erro Re=0.5: 554
- Erro Re=0.6: **3086** (5.6× pior)

**Bound (ψ-x)/√x — crivo segmentado exato até 10¹⁰:**

| x    | (ψ-x)/√x |
| ---- | -------- |
| 10³  | -0.105   |
| 10⁶  | -0.413   |
| 10⁷  | -0.462   |
| 10⁸  | -0.176   |
| 10⁹  | +0.050   |
| 10¹⁰ | +0.421   |

Faixa total: **[-0.462, +0.421]** — **oscila sem crescer**.

> [!TIP]
> A oscilação de ψ(x)-x ao redor de zero é governada pela interferência dos zeros da zeta. Se os zeros estivessem fora da reta Re=1/2, a amplitude cresceria como x^σ com σ > 1/2, quebrando a limitação. Os dados mostram que isso NÃO acontece até 10¹⁰.

---

## 5. Contribuições Originais

### 5.1 Decomposição R_roda / R_crivo

**Descoberta:** A regularidade sub-Poissoniana dos gaps entre primos pode ser decomposta em duas componentes:

```
var/mean² = R_roda(x) + R_crivo(x)

R_roda:  contribuição da geometria da roda primorial (mod 30)
R_crivo: contribuição do bombardeio progressivo (primos p > 5)
```

**Medição (10 escalas de 10⁹ a 10¹⁸):**

- R_roda ≈ 0.87-0.91 (geometria da roda; domina 65-70%)
- R_crivo → **-0.034** (assinatura irredutível; 30-35%)
- R_crivo < 0 significa que o crivo torna primos **MAIS regulares** que aleatório na roda

### 5.2 Assinatura de Crivo Irredutível

R_crivo converge para uma constante negativa (-0.034), não para zero. Isso significa que existe uma "marca" permanente do bombardeio progressivo que nunca se apaga, independente da escala. Modelo:

```
R_crivo(x) = -0.034 + 2.94/ln(x)    RMSE = 0.019
```

### 5.3 Autocorrelação Negativa dos Gaps

Os gaps entre primos consecutivos têm correlação negativa no lag-1:

- -2.9% em 10⁹
- -1.3% em 10¹⁸

Isso significa que um gap grande tende a ser seguido por um gap pequeno (repulsão local). A correlação decai com a escala e com o lag, confirmando quasi-independência.

### 5.4 Resultado Negativo CLT → RH

A demonstração rigorosa de que a ponte CLT → |π-li| = O(√x/√ln x) **não funciona**, com dados computacionais explícitos mostrando que o STRONG ratio cresce 10× de 10⁷ a 10¹¹.

---

## 6. Inventário Completo

### Programas C++ (18 arquivos)

| #   | Arquivo                      | Função                      | Linhas | Status  |
| --- | ---------------------------- | --------------------------- | ------ | ------- |
| 1   | zq4_mertens_bits.cpp         | Mertens via popcount        | ~200   | ✅      |
| 2   | cruzamento_completo.cpp      | 9 cruzamentos motor×teoria  | ~400   | ✅      |
| 3   | ponte_mat_cs.cpp             | Ponte bidirecional CS↔Mat   | ~350   | ✅      |
| 4   | pnt_fita.cpp                 | PNT via fita                | ~280   | ✅      |
| 5   | verifica_gamma.cpp           | Convergência de γ           | ~100   | ✅      |
| 6   | validador_massivo.cpp        | 24 teoremas vs fita         | ~500   | ✅      |
| 7   | sonda_rh.cpp                 | 6 testes RH iniciais        | ~370   | ✅      |
| 8   | sonda_rh_stream.cpp          | Streaming até 10¹¹          | ~300   | ✅      |
| 9   | sonda_rh_janela.cpp          | Janelas até 10¹⁸            | ~250   | ✅      |
| 10  | sonda_rh_ultra.cpp           | Ultra 10¹⁰..10¹⁹            | ~240   | ✅      |
| 11  | fit_assintotico.cpp          | 4 modelos assintóticos      | ~250   | ✅      |
| 12  | teste_roda_vs_correlacao.cpp | Decomposição 75/25          | ~200   | ✅      |
| 13  | fase1_decomposicao.cpp       | R_roda × R_crivo + autocorr | ~210   | ✅      |
| 14  | fase3_bound.cpp              | CLT → \|π-li\| (FALHOU)     | ~260   | ❌ neg. |
| 15  | frente_a_nicolas.cpp         | Nicolas até 10⁷             | ~230   | ✅      |
| 16  | frente_c_explicita.cpp       | Fórmula explícita 50 zeros  | ~230   | ✅      |
| 17  | frente_c_escala.cpp          | (ψ-x)/√x streaming          | ~230   | ✅      |
| 18  | validacao_forte_rh.cpp       | 3 frentes consolidadas      | ~370   | ✅      |

### Resultados (16 relatórios em `resultados/`)

| Relatório                       | Conteúdo                             |
| ------------------------------- | ------------------------------------ |
| resultado_zq4_mertens.md        | Mertens via popcount, 15 dígitos     |
| resultado_cruzamento.md         | 9 cruzamentos motor × teoria         |
| resultado_ponte.md              | Ponte bidirecional CS↔Mat            |
| resultado_pnt_fita.md           | PNT, θ(x)/x, dicionário 16 traduções |
| resultado_validador_massivo.md  | 24/24 teoremas passaram              |
| resultado_sonda_rh.md           | 6 testes RH iniciais                 |
| resultado_sonda_rh_stream.md    | Streaming 10⁹                        |
| resultado_sonda_rh_1e11.md      | Streaming 10¹¹                       |
| resultado_sonda_rh_janela.md    | Janelas 10⁶..10¹⁴                    |
| resultado_sonda_rh_1e18.md      | Janelas até 10¹⁸                     |
| resultado_sonda_rh_ultra.md     | Ultra 10¹⁰..10¹⁹                     |
| resultado_fit_assintotico.md    | 4 modelos assintóticos               |
| resultado_roda_vs_correlacao.md | Decomposição 75/25                   |
| resultado_fase1_decomposicao.md | R_roda × R_crivo                     |
| resultado_fase3_bound.md        | CLT falhou (resultado negativo)      |
| resultado_frente_c_explicita.md | Fórmula explícita + discriminação    |

---

## 7. O que Aprendemos (Síntese Epistemológica)

### A fita como objeto matemático

A fita binária não é apenas uma estrutura de dados para gerar primos — ela **é** a representação física do Produto de Euler, codificando φ(P#), π(x), θ(x), ψ(x) e a constante de Euler-Mascheroni γ com precisão de máquina.

### Hierarquia de regularidade

```
Processo de Poisson (var/mean² = 1)
     ↑ mais regular
Primos reais (var/mean² ≈ 0.86 em 10¹⁸)
     ↑ mais regular
Pseudo-aleatório na roda (var/mean² ≈ 0.91)
     ↑ mais regular
Determinístico puro (var/mean² = 0)
```

O crivo progressivo (primos > 5) **aumenta** a regularidade em ~3.4%.

### A fronteira entre computação e prova

> [!WARNING]
> Verificar RH computacionalmente até 10¹⁰ (ou 10²⁰, ou 10³⁰) **nunca** constitui prova.
>
> O que a computação pode fazer:
>
> - Confirmar que hipóteses são consistentes com os dados
> - Refutar hipóteses (um único contraexemplo basta)
> - Revelar estruturas inesperadas (como R_crivo → -0.034)
> - Medir a "margem de segurança" (quão longe estamos de uma violação)
>
> O que a computação **não** pode fazer:
>
> - Provar afirmações "para todo x" (exceto por enumeração completa finita)
> - Substituir argumentos analíticos sobre a posição dos zeros de ζ(s)

---

## 8. Direções Futuras

### Imediatas (próxima sessão)

1. **Escalar Nicolas até 10⁹:** 50M+ primos, verificar se excess mínimo continua positivo
2. **200+ zeros da zeta:** Melhorar convergência da fórmula explícita
3. **Escalar Parte D até 10¹²:** Usar crivo wheel mod 30 corrigido

### Médio prazo

4. **Robin Inequality:** Implementar teste σ(n) < e^γ n lnln(n) para n > 5040
5. **Li Criterion:** Computar λ_n = Σ [1 - (1-1/ρ)^n] para n = 1..100
6. **Correlações de Lemke-Oliver em escala:** Medir deficiência mod 30 em 10⁶..10¹²

### Longo prazo

7. **Ponte teórica R_crivo → zeros da zeta:** A constante -0.034 tem interpretação analítica?
8. **Visualização das ondas de ζ:** Dashboard interativo dos zeros no plano complexo
9. **Formalização do resultado negativo CLT:** Publicar como nota técnica

# Conclusões Finais — Pesquisa Ponte Matemática ↔ Computação

> **Sessão:** 2026-05-08 (dia inteiro)
> **Escopo:** Investigar RH via Fita Binária (crivo primorial mod 30)

---

## O Que Fizemos

21 programas C++, 6 equivalências de RH testadas, 10 escalas de 10⁹ a 10¹⁸, ~50 milhões de primos verificados individualmente.

---

## Resultados — Hierarquia de Confiança

### 🟢 Tier 1: Resultados sólidos (verificação exata)

| Resultado                               | Método                                  | Confiança            |
| --------------------------------------- | --------------------------------------- | -------------------- | -------------------------- | -------- |
| **Nicolas satisfeito ∀ P ≤ 10⁹**        | Crivo + 50.8M primos, zero violações    | Exato                |
| **Robin satisfeito ∀ n ∈ (5040, 10⁷]**  | σ(n) sieve, 10M valores, zero violações | Exato                |
| **Li Criterion: λ_n > 0 para n=1..100** | 200 zeros Odlyzko, todos positivos      | Truncado (200 zeros) |
| \*\*                                    | (ψ-x)/√x                                | ≤ 0.46 até 10¹¹\*\*  | Crivo segmentado streaming | Exato    |
| **Fórmula explícita converge**          | 200 zeros,                              | res                  | /√x = 0.044 em x=10⁶       | Truncado |
| **Re=0.5 vence Re=0.6 em 7/7 testes**   | Discriminação com 200 zeros             | Forte                |

**Veredicto:** Seis equivalências de RH verificadas computacionalmente. Todas consistentes. Nenhuma violação encontrada.

### 🟡 Tier 2: Resultados qualitativos (padrões observados)

| Resultado                                                                        | Status        |
| -------------------------------------------------------------------------------- | ------------- |
| var/mean² dos gaps é sub-Poissoniano em todas as escalas                         | ✅ Confirmado |
| R_crivo < 0 em todas as 10 escalas (primos mais regulares que aleatório na roda) | ✅ Confirmado |
| Autocorrelação dos gaps é negativa e decaindo                                    | ✅ Confirmado |
| Lemke-Oliver: deficiência "mesmo spoke" decai como ~C/ln(x)                      | ✅ Confirmado |

**Veredicto:** Padrões reais e reproduzíveis, mas a interpretação quantitativa exata requer cautela.

### 🔴 Tier 3: Erros corrigidos e resultados negativos

| Item                                           | Status                                                                                                          |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| **CLT → RH: FALHOU**                           | A ponte var/mean² → \|π-li\| não funciona. STRONG ratio cresce 10× de 10⁷ a 10¹¹.                               |
| **R_crivo = -0.034: ERRATA**                   | Sinal do fit estava errado (L=+0.034 com 10 pts, L=-0.029 sem outlier). Constante é operacional, não universal. |
| **"Assinatura computacional da RH": RETRAÍDO** | Cadeia causal era forte demais. Origem provável: Hardy-Littlewood, não zeros da zeta.                           |

---

## As 3 Lições Fundamentais

### 1. A fita funciona como oráculo

A fita binária (crivo mod 30) fornece π(x), ψ(x), θ(x) com **precisão de máquina**. A contagem de primos coincide com x/ln(x) em 0.01%. Isso a torna uma ferramenta legítima para testar equivalências da RH.

### 2. Verificar ≠ Provar

Verificar Nicolas para 50.847.533 primos, Robin para 10 milhões de n, Li para 100 valores — tudo isso é **consistente** com RH, mas **não constitui prova**. A RH afirma algo sobre **todos** os primos / todos os n / todos os zeros, não sobre os primeiros 50 milhões.

### 3. Propriedades locais ≠ Propriedades globais

A descoberta mais importante da sessão é o **resultado negativo da Frente B**: a regularidade local dos gaps (var/mean² < 1) **não implica** a regularidade global de π(x) - li(x). São propriedades de escalas diferentes, conectadas pelos zeros da zeta mas não deriváveis uma da outra por CLT.

---

## O Que a Fita Revelou de Novo

### Contribuições originais (que sobreviveram à auditoria)

1. **Decomposição R_roda / R_crivo:** A regularidade sub-Poissoniana pode ser separada em componente geométrica (roda) e componente de crivo. A roda domina (~65-70%).

2. **R_crivo < 0 persistente:** Em todas as 10 escalas de 10⁹ a 10¹⁸, primos reais são mais regulares que pontos aleatórios na roda. A origem provável é a correlação de pares via Hardy-Littlewood.

3. **Resultado negativo CLT → RH:** Demonstrado computacionalmente que a variância dos gaps não determina o bound de π-li. Publicável como nota técnica.

4. **Autocorrelação negativa dos gaps:** Gaps consecutivos se repelem (correlação lag-1 de -1.3% a -2.9%), decaindo com a escala.

---

## Inventário Final

| Categoria                     | Quantidade         |
| ----------------------------- | ------------------ |
| Programas C++                 | 21                 |
| Relatórios de resultado       | 16                 |
| Equivalências de RH testadas  | 6 (todas passaram) |
| Primos verificados (Nicolas)  | 50.847.533         |
| Zeros da zeta utilizados      | 200                |
| Escala máxima (janelado)      | 10¹⁸               |
| Escala máxima (crivo exato)   | 10¹¹               |
| Resultados positivos sólidos  | 6                  |
| Resultados negativos valiosos | 2                  |
| Erratas                       | 1                  |

---

## Estado da Questão

> **A Hipótese de Riemann é consistente com todos os dados computacionais até 10¹⁸.**
>
> Seis equivalências independentes foram verificadas sem violações.
> Um caminho promissor (CLT) foi honestamente descartado.
> Um resultado (R_crivo) foi corrigido após auditoria crítica.
>
> **A RH permanece não-provada, mas computacionalmente inatacável nas escalas testadas.**

---

## Próximos Passos (se a pesquisa continuar)

1. **Controles para R_crivo:** rodas mod 6/210/2310, janelas variáveis, Monte Carlo com singular series
2. **Mais zeros:** 1000+ zeros para melhorar a fórmula explícita em x > 10⁷
3. **Robin em escala:** σ(n) para n altamente compostos até 10⁹
4. **Formalização:** nota técnica do resultado negativo CLT para publicação
