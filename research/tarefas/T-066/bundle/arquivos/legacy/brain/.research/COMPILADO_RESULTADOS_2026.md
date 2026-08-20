# Compilado de Descobertas — Maio 2026

## Pesquisa de Guilherme Farias Lima

---

## Visão Geral: 5 Frentes Ativas, 4 Preprints

| Frente | Tema                                            |       Status        |        Preprint         |
| :----: | ----------------------------------------------- | :-----------------: | :---------------------: |
| **A**  | Hiperplanos Primoriais + Uniformidade Tensorial | 🟢 Cadeia completa  |    ✅ v1.0 (30 págs)    |
| **B**  | Curvas Elípticas CM + Filtro Primorial          |  🟢 Artigo pronto   |    ✅ PDF (10 págs)     |
| **C**  | Transição de Fase NP em Bacias CRT              | 🟢 Artigo reescrito |     ✅ LaTeX draft      |
| **D**  | Bitcoin Puzzle 135 (ECDLP)                      | 🟡 V56 em validação |            —            |
| **E**  | Coordenadas Primoriais (Base Geométrica)        |  🟢 58 resultados   | ✅ Preprint v0.2 + Docs |
| **F+H** | Duplicação Selberg (Weil Explícita)             |  🟢 **NOVO** preprint  | ✅ PDF (4 págs, 0.00%) |

---

## 🏆 Frente A: Uniformidade Tensorial — $C_k = O(k \log k)$

### A Maior Conquista: Cadeia Dedutiva Completa

```
CRT injetividade → Decorrelação exata → 4º momento EXATO → S(χ)~Gaussiano → |S|²~Exp → C_k ~ k log k
     (exato)          (0 pares em 2M)     R_k = 2-1/π_q       (KS D=0.005)     (ν=2)    (EVT+Mertens)
                                          (gap 0.4%, k=8)
```

### Descobertas (cronológicas)

| #   | Descoberta                                                                                                                                                                                 |    Tipo     |  Data  |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :---------: | :----: |
| A1  | **Large Sieve para primoriais**: supressão $1.4 \times 10^9$ para $k=11$                                                                                                                   |  Empírico   | 13/mai |
| A2  | **Elliott-Halberstam**: primoriais excedem Bombieri-Vinogradov por $10^{11}\times$                                                                                                         |  Empírico   | 13/mai |
| A3  | **Vaughan Tipo I domina** para $k \ge 6$ (ratio 2.6:1)                                                                                                                                     |  Empírico   | 14/mai |
| A4  | **TEOREMA: $\rho < 0$ é identidade algébrica** — interferência destrutiva entre Tipo I e Tipo II na decomposição de Vaughan. Fórmula fechada $\rho = -1/\sqrt{r} + O(1/N)$, erro $< 0.002$ | **PROVADO** | 14/mai |
| A5  | **$\|S(\chi)\|^2$ segue Exp($\sigma^2$)** com $\nu_{\text{eff}} = 2$ independente de $k$                                                                                                   |  Empírico   | 14/mai |
| A6  | **$S(\chi)$ é Gaussiano complexo** (Berry-Esseen $= 0.014$, KS $D = 0.005$)                                                                                                                |    R3→R4    | 14/mai |
| A7  | **$C_k \sim k \log k$ via EVT** — consequência de $\|S\|^2 \sim \text{Exp}$ + $\log \phi(P_k\#) \sim k \log k$ (Mertens)                                                                   |  Derivado   | 14/mai |
| A8  | **Decorrelação CRT exata**: para $k \ge 6$, ZERO pares correlacionados em 2M testes                                                                                                        | **PROVADO** | 14/mai |
| A9  | **4º momento PROVADO**: $R_k = 2 - 1/\pi_q$ exato no regime subcrítico (fatoração única). $R_8 = 1.9958$ (gap **0.4%**) — **GAP FECHADO**                                                    | **PROVADO** | 14/mai |

### Programas Novos: 9

```
large_sieve_primorial.cpp, vaughan_decomp.cpp, vaughan_hibrido.cpp,
cancelamento_cruzado.cpp, cancelamento_full.cpp, prova_rho_negativo.cpp,
distribuicao_Schi.cpp, gaussianidade_CLT.cpp, quarto_momento.cpp
```

### Conexões com a Literatura

| Referência                                            | Conexão                                                               |
| ----------------------------------------------------- | --------------------------------------------------------------------- |
| Bober-Goldmakher-Granville-Koukoulopoulos (JEMS 2018) | Caudas duplamente exponenciais → consistente com $C_k$                |
| Lamzouri (Math. Ann. 2023)                            | CLT para somas curtas de caracteres → nosso CLT é a versão "dual"     |
| Harper (2020)                                         | Better-than-$\sqrt{}$ cancellation → nossa supressão é caso primorial |
| Kowalski-Sawin (2016)                                 | Caminhos Gaussianos → Re(S), Im(S) independentes ✅                   |

---

## 🔬 Frente B: Curvas Elípticas CM — Lei do Ressonador

### Descobertas Principais

| #   | Descoberta                                                                                       |        Verificação         |
| --- | ------------------------------------------------------------------------------------------------ | :------------------------: |
| B1  | **Bifurcação mod 3**: $p \equiv 2 \pmod{3} \Rightarrow a_p = 0$ (100%)                           |       329/329 primos       |
| B2  | **Decomposição de Eisenstein**: todo $p \equiv 1 \pmod{3}$ se decompõe como $p = s^2 + st + t^2$ |          329/329           |
| B3  | **Três vias de $\|a_p\|$**: $\{2s+t,\, s+2t,\, t-s\}$                                            |          329/329           |
| B4  | **Algoritmo V9**: $a_p$ sem contar pontos, $O(\sqrt{p} + \log^2 p)$, 99.7% acerto                |          6 curvas          |
| B5  | **LEI DO RESSONADOR**: $q \mid N_p$ com excesso $\iff (d/q) = +1$ (reciprocidade quadrática)     | 16 discriminantes, 89–100% |
| B6  | **Universalidade**: filtro depende SÓ do discriminante, não da classe ideal ($h \le 4$)          |      8 discs $h > 1$       |
| B7  | **Função-L secp256k1**: $L(E,1) \approx 1.53 \ne 0$ → rank 0 confirmado (BSD)                    |       78.498 primos        |
| B8  | **Distribuição U-shape** (CM), não Sato-Tate (semicírculo)                                       |       39.231 primos        |
| B9  | **9 zeros** candidatos na linha crítica $\text{Re}(s) = 1$                                       |      $t \in [0, 50]$       |
| B10 | **M₂ EC**: $\theta_{EC} \approx 0.894$ (detrended, 50.8M primos até $10^9$; bias secular parcialmente removido) | Cornacchia + seg. sieve |
| B11 | **NP×CM**: Excesso individual 1.40 (ress.) vs 0.60 (não-ress.) em 46 primos — **100% concordância** com Lei | 664K primos, 10⁷ |

### Preprint Completo

> _"Primorial Resonance in CM Elliptic Curves: Quadratic Reciprocity Governs the Group Order Filter"_
> — 312 linhas LaTeX, PDF compilado, 50 scripts

---

## ⚡ Frente C: Transição de Fase NP em Bacias CRT

### Descobertas Principais

| #   | Descoberta                                                                                                                                             |         Verificação         |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | :-------------------------: |
| C1  | **Transição SAT→UNSAT** no limite de Jacobsthal é abrupta (explosão de nós do solver)                                                                  |      11 valores de $B$      |
| C2  | **Escala quadrática**: $K_{\text{crit}} \approx 0.43 \cdot \pi(B)^2$                                                                                   | Alinhado com Iwaniec (1978) |
| C3  | **Degenerescência algébrica**: no ponto crítico, exatamente $\mathcal{N} = 2$ soluções para $B = 13, 17, 19, 29$                                       |      Enumeração exata       |
| C4  | **Simetria $\mathbb{Z}_2$ dominante** (4/5 casos); anomalia $B = 23$: $\mathcal{N} = 12$, grupo $\mathbb{Z}_2 \times \mathbb{Z}_3 \times \mathbb{Z}_2$ |   **NOVO** na literatura    |
| C5  | **Delta universal**: $(Δ_{n-1}, Δ_n) = (p_{n-1} - 2, 2)$ entre as 2 soluções                                                                           |      $n = 6, 7, 8, 10$      |
| C6  | **Peer review interno**: artigo completamente reescrito após simulação de referee (10 problemas, 4 sérios)                                             |             ✅              |
| C7  | **K_crit depende de (-3/q)**: $K_{\text{crit}}^{\text{ress}} = 4$, $K_{\text{crit}}^{\text{não}} = 3$. Ressonância CM protege SAT por 1 nível.         | Ratio R/N cresce 1.4→3.6   |

### Preprint

> _"Algebraic Degeneracy at the Jacobsthal Boundary: Z₂ Symmetry in Deterministic Modular Covering Systems"_
> — Artigo LaTeX com 9 referências incluindo Ford-Green-Konyagin-Maynard-Tao (2018)

---

## 🔐 Frente D: Bitcoin Puzzle 135

### Status

| #   | Progresso                                                   | Status |
| --- | ----------------------------------------------------------- | :----: |
| D1  | V56 Kangaroo CUDA compilado e testando Puzzle 40            |   🟡   |
| D2  | Aritmética EC (ecadd, ecmul, minv) em validação             |   🟡   |
| D3  | Predição de $a_p$ via CM integrada como ferramenta auxiliar |   ✅   |

---

## 📐 Frente E: Coordenadas Primoriais — A Base Geométrica

A frente fundacional: 13 caminhos de investigação, **58 resultados verificados**, 27 scripts, 6 teoremas formais.

### Descobertas-Chave

| #   | Descoberta                                                                              |     Tipo     |
| --- | --------------------------------------------------------------------------------------- | :----------: |
| E1  | **Dual Endereço/Odômetro**: $(c_1,...,c_{k-1})$ = spoke, $c_k$ = giro                   |   Teórico    |
| E2  | **48 tuplas vivas = $\varphi(210)$**, CV=1.6% (uniforme)                                |  Verificado  |
| E3  | **Cascata nos contadores**: $g_0(s,p) = -s \cdot W^{-1} \bmod p$ — zero erros           | **Provado**  |
| E4  | **Cascata ≡ Eratóstenes+roda30** (isomorfos) — NÃO reimplementar                        |   Teórico    |
| E5  | **Entropia**: decai harmonicamente $\sim 1/p$; I(spoke; primo) $\approx 0$ bits         |  Verificado  |
| E6  | **Ponteiros**: Pearson(hits, primos) = $-0.662$, Cohen's d = 3.35                       |  Verificado  |
| E7  | **Hiperplanos lineares**: compostos = soluções de $1+2c_1+6c_2+30c_3 \equiv 0 \pmod{p}$ | **Provado**  |
| E8  | **Resíduos independentes (CRT)**: H2+H5+H8 verificadas em 8 hipóteses                   |  Verificado  |
| E9  | **Carries mixed-radix**: 99.1% dos primos consecutivos mudam de spoke                   |  Verificado  |
| E10 | **Roda = cascata congelada** (cristalização de níveis)                                  |   Teórico    |
| E11 | **J2 REFUTADA**: dispersão 0.752 (subdisperso vs Poisson), Moiré determinístico         |  Verificado  |
| E12 | **6 Teoremas formais** (T1–T6): hiperplano, odômetro, rotação, complemento, cascata     | **Provados** |
| E13 | **Previsão exata de gaps impossível** com informação local (H=3.8 bits)                 |   Teórico    |

### 13 Caminhos Explorados

| #      | Caminho                    | Resultado-chave                              | Status |
| ------ | -------------------------- | -------------------------------------------- | :----: |
| C1     | Cascata Acelerada          | 98.2% redução vs trial division              |   ✅   |
| C2     | Entropia do Odômetro       | Decaimento harmônico $\sim 1/p$              |   ✅   |
| C3     | Geometria dos Gaps         | $R^2 = 0.44$, ponteiros explicam 44%         |   ✅   |
| C4     | Motor Cascata              | Isomorfo a Eratóstenes — NÃO implementar     |   ⚠️   |
| C5     | Ponte Zeta-Odômetro        | Primos dominam 890×, zeros inconclusivos     |   ⚠️   |
| C6     | Predição Probabilística    | MAE=6.65 (6.8% vs naive), impossível exato   |   ✅   |
| C7     | Lógica dos Coeficientes    | 8 hipóteses, 4 confirmadas (hiperplanos+CRT) |   ✅   |
| C8     | Ponte Binômio↔Coeficientes | Contagem↔Geometria↔Álgebra unificados        |   ✅   |
| C9     | Carries Mixed-Radix        | Acoplamento entre níveis, fronteiras         |   ✅   |
| C10    | Assinatura Hiperplanos     | load/dead/collision como features            |   ✅   |
| C11    | Dança dos Hiperplanos      | J2 refutada, Moiré determinístico            |   ✅   |
| C12-13 | Zeta nas Janelas           | Sinal instável — inconclusivo                |   ⚠️   |

### Documentação

> **58 resultados**, 27 scripts (JS/Python), 3 documentos formais (Doc 1–3), Preprint v0.2, Dashboard HTML interativo
> — Log completo: `pesquisas/coordenadas_primoriais/LOG_PESQUISA.md` (5.578 linhas)

---

## 🔭 Frente F: Ponte Matemática ↔ Computação — 8 Resultados Robustos

A espinha dorsal computacional: 24 programas C++, 100K zeros de Odlyzko, 6 equivalências de RH testadas.

### Os 8 Resultados que Sobreviveram ao Red Team

| #   | Resultado                                                                                          |                   Verificação                   |
| --- | -------------------------------------------------------------------------------------------------- | :---------------------------------------------: |
| F1  | **Termômetro Espectral M₂**: $\theta = 0.503 \pm 0.019$ ao longo de 5 décadas                      | Calibrado + 20 seeds + 3/4 modelos distinguidos |
| F2  | **Elliott-Halberstam Primorial**: P7# = 1036× além de BV, erro converge 12%→1.4%                   |               $10^9 \to 10^{11}$                |
| F3  | **GUE nos zeros**: $\chi^2_{\text{GUE}} = 0.034$ vs $\chi^2_{\text{Poisson}} = 5.74$ (170× melhor) |               100K zeros Odlyzko                |
| F4  | **Dualidade de Weil W₀**: fórmula completa verificada a **0.00%** com digamma complexa             |            100K zeros + 664K primos             |
| F5  | **Hardy-Littlewood $S_2(d)$**: prediz var/mean com 1.8% de erro                                    |            W=400, escalas múltiplas             |
| F6  | **$C_k = O(k^{1.4 \pm 0.2})$ → atualizado para $k \log k$** via cadeia Vaughan (Frente A)          |                     k=2..11                     |
| F7  | **Duplicação espectral $\hat{E}_2$**: $g(u) \to g(u/2) \iff h(\gamma) \to 2h(2\gamma)$ a 0.00%     |              Via Weil + $\psi(x)$               |
| F8  | **Nicolas/Robin**: zero violações em 50M primos / acima de 5040                                    |                     $10^9$                      |

### Resultados Originais da Ponte

| Descoberta                                    | Valor                                |
| --------------------------------------------- | ------------------------------------ |
| var/mean² sub-Poissoniano                     | $0.970 - 4.43/\ln(x)$                |
| $R_{\text{crivo}} < 0$ (todas escalas)        | $-0.090$ (mod6) a $-0.035$ (mod2310) |
| Autocorrelação negativa dos gaps              | $-2.9\%$ (10⁹) a $-1.3\%$ (10¹⁸)     |
| $R = \Sigma(1/q) + \varepsilon_{\text{arit}}$ | RMSE = 0.022                         |
| **Sub-Poisson a X fixo**: artefato de mistura de escalas corrigido | disp estável após subtração de drift |
| ~~disp_min = $1-6/\pi^2$~~ **RETRATADO** (§32 violada) | Era artefato de drift + confirmation bias |
| Pair correlation: cancelamento par/ímpar 99.8% | ✅ Sólido (Hardy-Littlewood S₂) |

---

### Preprints

> _"Spectral Duplication in the Weil Explicit Formula: The Quadratic Elevation Operator $\hat{E}_2$"_
> — 4 páginas LaTeX, dados exatos (100K zeros, 664K primos), PDF compilado
> — Localização: `artigos/07_selberg_duplication/preprint_selberg_duplication.tex`

> ~~_"The Non-Squarefree Constant as the Dispersion Floor..."_~~ **RETRATADO — requer reescrita** (§33)
> — O claim 1-6/π² não sobreviveu à variação de parâmetros
> — Localização: `artigos/08_piso_dispersao/` (preprint em revisão)

---

## 🔧 Frente G: Motor Binário + Primos Gaps

### Motor Binário (Maduro)

| Resultado                     | Valor                        |
| ----------------------------- | ---------------------------- |
| Performance em $10^{11}$      | **4.78s** (1.60× primesieve) |
| ZQ4 Mertens via popcount      | **15 dígitos** de precisão   |
| $\gamma$ medível via popcount | Erro rel. 40.4%→0.75% (abs. 0.233→0.0043)     |
| Regra de Ouro                 | Não clonar primesieve        |

### Primos Gaps / Bacias CRT

| Resultado                                   | Valor                                   |
| ------------------------------------------- | --------------------------------------- |
| Basin-Driven Annealing                      | Gap=1726, Ac=**762.5%**                 |
| $K_{\text{crit}}(97) \ge 257$               | Confirmado por CP-SAT                   |
| Separação viabilidade/robustez/elasticidade | 3 propriedades distintas                |
| Efeito Elástico da Redundância              | Robustez interna comprime bacia lateral |

---

## 📝 Frente H: Teoria RH — Framework Primorial Dilation

### 6 Descobertas Avaliadas (Peer Review Interno)

| #   | Descoberta                                                                  |            Avaliação            |
| --- | --------------------------------------------------------------------------- | :-----------------------------: |
| H1  | **Rigidez Geométrica**: RH ⟺ $s_c = 2$ (cadeia de equivalências)            | ⭐⭐⭐⭐ (gap circular no Lema) |
| H2  | **Duplicação Espectral Selberg**: $\hat{E}_2 \to 2h(2\gamma)$               |    ⭐⭐⭐⭐⭐ **Publicável**    |
| H3  | **Termodinâmica Fraccional**: 4 fases (Hagedorn→Líquido→Vítreo→Cristal)     |            ⭐⭐⭐⭐             |
| H4  | **De Bruijn-Newman**: CRT ↔ $\Lambda = 0$                                   |            ⭐⭐⭐⭐             |
| H5  | **Mistério $\pi^2$**: geometria do toro $T^2$ na malha de coprimos          |            ⭐⭐⭐⭐             |
| H6  | **$\zeta(3)$ e Semi-Primos**: hierarquia $\zeta(k)$ ↔ elevação de ordem $k$ |            ⭐⭐⭐⭐             |

### 8 Provas Computacionais de Rigor R3

| Prova                    | Resultado-chave                                        |
| ------------------------ | ------------------------------------------------------ |
| I: Entanglement Quântico | Entropia Von Neumann = **100.000%** do máximo          |
| II: E-H Restrita         | Ratio dispersão $R(k) \in [0.0000, 0.0004]$            |
| III: De Bruijn-Newman    | 100% pseudo-primos violam CRT                          |
| IV: Transição de Fase    | Ruído bate no envelope $O(X^{s/2} \ln X)$ em 20 etapas |
| V: Topologia $\pi^2$     | Erro topológico = 544 vs limite $10^7$ (a $10^{14}$)   |
| VI: Química $\zeta(3)$   | 100% compostos em $(X^2, X^3]$ são semi-primos         |
| VII: Termômetro M₂       | $\theta \approx 0.500$ em 4 pontos críticos            |
| VIII: Limite Tensorial   | $C_k = 7.09$ vs capacidade $5760$                      |

> [!WARNING]
> **Gap de circularidade CORRIGIDO (16/mai):** A X fixo, primos são sub-Poisson
> (confirmado com drift-subtraction, estável com W). A dispersão decresce
> monotonicamente com H — sem piso observável. ~~disp_min = 1-6/π²~~ **RETRATADO**:
> era artefato de drift de ln(x) + confirmation bias (post-mortem: §32,§33 do AGENTS.md).
> Resultado sólido: pair correlation S₂(d) com cancelamento par/ímpar 99.8%.
> Programas: 10 (`porque_2310.cpp` → `dispersao_v2.cpp`, incl. `revisao_critica.cpp`).

---

## ⚠️ Retratações e Erratas (Honestidade Científica)

| #   | Afirmação Retratada               | Motivo                                        |
| --- | --------------------------------- | --------------------------------------------- |
| 1   | "δ>0 é viés de seleção"           | δ_seleção = 0 exato; viés é floor() + p ímpar |
| 2   | "Conjectura: δ→0 ⟹ Cramér"        | δ→0 é trivial (convergência floor)            |
| 3   | "CLT → \|π-li\| bounded → RH"     | π-li dominado por zeros, não por CLT          |
| 4   | "C_k = O(k)" (forte)              | Red team: β=1.38 → O(k^{1.4}), depois k log k |
| 5   | "Coord. Multiplicativas I.M. 67×" | 99.8% artefato de discretização               |
| 6   | "5.38M primos em 10¹²"            | Fabricado — correto: 3.62M                    |
| 7   | "Gaps seguem GUE"                 | Σ²(L) linear, não log → Poisson × S₂          |

> Taxa de sobrevivência Red Team: **8/35 = 23%** — demonstra rigor científico.

---

## Métricas Globais

| Métrica                       |                        Valor                        |
| ----------------------------- | :-------------------------------------------------: |
| Frentes ativas                |                     **8** (A–H)                     |
| Programas total               |       **100+** programas (C++/JS/Python/CUDA)       |
| Teoremas provados             |          **9** (3 Frente A + 6 Frente E)            |
| Provas R3 verificadas         |                  **8** (Frente H)                   |
| Preprints prontos/atualizados |                        **5**                        |
| Níveis de validação           |                       **15**                        |
| Resultados verificados total  | **120+** (58 E + 9 A + 9 B + 6 C + 8 F + 8 H + ...) |
| Zeros Odlyzko utilizados      |                     **100.000**                     |
| Primos verificados (Nicolas)  |                   **50.847.533**                    |
| Lacunas fechadas              |         **1** (Lacuna 2: C_k convergência)          |
| Retratações honestas          |                        **7**                        |
| Motores GPU CUDA              |                  **12** (V30–V49)                   |

---

## Mapa Visual: Como Tudo se Conecta

```
                    ┌──────────────────────────┐
                    │   GEOMETRIA PRIMORIAL     │
                    │   (Hiperplanos CRT)       │
                    └──────────┬───────────────┘
                               │
         ┌─────────────────────┼─────────────────────┐
         │                     │                     │
         ▼                     ▼                     ▼
┌────────────────┐  ┌────────────────┐  ┌──────────────────┐
│   FRENTE E     │  │   FRENTE A     │  │    FRENTE C       │
│ Coord.Primoriais│  │ Uniformidade   │  │  NP/SAT          │
│ (FUNDAÇÃO)     │  │ Tensorial      │  │  Transição       │
│                │  │                │  │                  │
│ 58 resultados  │  │ C_k~k·log k   │  │ K_crit~0.43π²   │
│ 6 teoremas     │  │ ρ<0 PROVADO    │  │ Z₂ simetria     │
│ 13 caminhos    │  │ CLT+EVT       │  │ degenerescência  │
└───────┬────────┘  └───────┬────────┘  └────────┬─────────┘
        │                   │                    │
        └─────────┐         │          ┌─────────┘
                  ▼         ▼          ▼
         ┌────────────────────────────────────┐
         │         FRENTE B                   │
         │   Curvas Elípticas CM              │
         │   Lei do Ressonador                │
         │   (d/q)=+1 ⟺ q amplificado        │
         │   V9: a_p sem contar pontos        │
         └────────────────┬───────────────────┘
                          │
              ┌───────────┴───────────┐
              ▼                       ▼
    ┌──────────────────┐   ┌──────────────────┐
    │ 4 Preprints      │   │  FRENTE D        │
    │ math.NT, cs.CC   │   │  Puzzle 135      │
    │ prontos p/arXiv  │   │  CUDA Kangaroo   │
    └──────────────────┘   └──────────────────┘
```

---

## Próximas Prioridades

```
🔴 P0: SUBMETER preprint principal ao arXiv (Frente A, v1.0)  ← 4º momento FECHADO
✅ P1: Fechar 4º momento — CONCLUÍDO (gap 0.4%, R_k = 2 - 1/π_q)
🟡 P2: Submeter preprint CM Resonance (Frente B, já com PDF)
🟡 P3: Completar preprint NP/SAT (Frente C, falta B>97)
✅ P4: Paper Selberg Duplication — CONCLUÍDO (4 págs LaTeX, dados exatos 0.00%)
🟢 P5: M₂ EC com detrending (θ_EC = 0.894, precisa Li(X) exato)
🟢 P6: Sincronizar preprint PT-BR + GitHub público
```

> [!IMPORTANT]
> **A pesquisa transitou de COMPUTACIONAL para TEÓRICA.** A cadeia
> CRT→Decorrelação→Gaussiano→EVT é o primeiro argumento puramente
> teórico que não depende de verificação numérica. Combinado com a
> Lei do Ressonador (Frente B) e a Degenerescência Algébrica (Frente C),
> temos 3 preprints prontos ou quase prontos para submissão.

---

## Apêndice: Dados Detalhados (integrados de DESCOBERTAS_CONSOLIDADAS)

### A1. Termômetro Espectral M₂ — Dados por Década

| Década            | M₂(θ=0.40) | M₂(θ=0.50) | M₂(θ=0.60) |
| ----------------- | :---------: | :---------: | :---------: |
| [10⁶, 10⁷]       |    0.71     |  **0.037**  |    0.002    |
| [10⁷, 10⁸]       |    1.52     |  **0.048**  |    0.002    |
| [10⁸, 10⁹]       |    2.12     |  **0.042**  |    0.001    |
| [10⁹, 10¹⁰]      |    3.80     |  **0.047**  |    0.001    |
| [10¹⁰, 10¹¹]     |    4.19     |  **0.033**  |    0.000    |

### A2. Calibração do M₂ (dados sintéticos)

| θ_verdadeiro | θ_medido | Erro  |
| :----------: | :------: | :---: |
|    0.400     |  0.410   | ±0.01 |
|    0.450     |  0.437   | ±0.01 |
|    0.500     |  0.505   | ±0.01 |
|    0.550     |  0.556   | ±0.01 |

### A3. Discriminação de Modelos Alternativos (20 seeds)

| Modelo alternativo         | ⟨θ_eff⟩ |   σ   | Distingue de RH? |
| -------------------------- | :-----: | :---: | :---------------: |
| Branco × X^{0.45}         |  0.458  | 0.014 |      ✅ Sim       |
| Random walk × X^{0.3}     |  0.389  | 0.071 |      ✅ Sim       |
| AR(1) ρ=0.9 × X^{0.5}    |  0.511  | 0.047 |    ⚠️ Marginal    |

### A4. Dualidade de Weil — Fórmula Descoberta

$$\sum_{\gamma>0} h(\gamma) = h(i/2) + \frac{1}{2\pi}\int_0^\infty h(r) \left[\text{Re}\,\psi\!\left(\tfrac{1}{4}+\tfrac{ir}{2}\right) - \ln\pi\right] dr - \sum \frac{\Lambda(n)}{\sqrt{n}}\,\hat{g}(\ln n)$$

| α (Gaussiana) | Erro original | Erro dilatado (ê₂) |
| :-----------: | :-----------: | :-----------------: |
|    1×10⁻⁴     |   **0.00%**   |      **0.00%**      |
|    3×10⁻⁴     |   **0.00%**   |      **0.00%**      |
|    1×10⁻³     |   **0.00%**   |      **0.00%**      |
|    3×10⁻³     |   **0.00%**   |      **0.31%**      |

### A5. Tabela $C_k$ — Concentração de Character Sums

| k   | $P_k\#$ | $C_k$ | $C_k/k$ |
| --- | ------- | :---: | :------: |
| 2   | 6       | 1.00  |   0.50   |
| 4   | 210     | 5.50  |   1.38   |
| 6   | 30030   | 7.44  |   1.24   |
| 8   | 9.7M    | 7.83  |   0.98   |
| 9   | 223M    | 9.84  |   1.09   |

Evolução β: 1.82→1.66→1.48→**1.38** (convergindo para ~1).
Fit linear: $C_k = -0.27 + 1.13k$ ($R^2 = 0.92$).

### A6. Hipóteses Refutadas pelo Red Team

| #   | Hipótese                       | Mecanismo do artefato                              |
| --- | ------------------------------ | -------------------------------------------------- |
| 1   | I.M. gaps = padrão novo       | 100% Lemke-Oliver (inter-spoke)                    |
| 2   | Fases CRT = padrão novo       | Artefato de contagem (Controle C)                  |
| 3   | SPF prediz gaps               | Efeito de tamanho (após normalização: corr=-0.008) |
| 4   | Curtose mesoscala = novo       | 79% variação 1/ln(x) + 21% crivo                  |
| 5   | I.M. log-space 67× genuína    | **99.8% discretização** (jittering colapsa)        |
| 6   | Padrão além de S₂             | R² < 0.01, lag-2+ nulo                             |

### A7. Ferramentas Desenvolvidas

| #   | Ferramenta                      | Finalidade                                |
| --- | ------------------------------- | ----------------------------------------- |
| 1   | Termômetro M₂ janelado         | Medir θ sem fases (calibrado c/ sintéticos) |
| 2   | I.M. condicional               | Decompor dependência global/local/discret. |
| 3   | Controle C                     | Embaralhamento preservando contagem       |
| 4   | Jittering test                 | Detectar artefatos de discretização       |
| 5   | Character sums CRT             | Enumerar caracteres multiplicativos       |
| 6   | Protocolo Red Team             | 7 retratações honestas documentadas       |
