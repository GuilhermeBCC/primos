---
id: bundle:62b4f7e3-d438-44fb-a84c-90102465aae4:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:62b4f7e3-d438-44fb-a84c-90102465aae4
---

# Contexto — T-050

## obsidian/brain/REGISTRY.md

# 📋 RESEARCH REGISTRY — Single Source of Truth
> **Última atualização**: 20/jul/2026 | **Claims**: 79 | **Retrações**: 13 | **Frentes**: 9 ativas

> [!IMPORTANT]
> Este é o **ÚNICO** documento de status da pesquisa. Todos os outros (ROADMAP, README, RESUMO)
> devem REFERENCIAR este arquivo por ID de claim. **Antes de pesquisar qualquer tema, consulte aqui.**

---

## §1. Fronteiras de Pesquisa

### F-01: Uniformidade Tensorial Vaughan
- **Status**: ✅ MADURA — pronta para publicação
- **Claims confirmados**: C-001, C-002, C-003
- **Claims retratados**: C-004 (R-04)
- **Próximos passos**: converter preprint para LaTeX final
- **Artefatos**: `pesquisas/uniformidade_tensorial_vaughan/`

### F-02: Curvas Elípticas & CM (Primos × Curvas)
- **Status**: ✅ MADURA — preprint CM Resonance pronto + L(E,s) zeros R3
- **Claims confirmados**: C-010–C-019 (exceto C-012, C-013 retratados), **C-106, C-107** (P-009 Claim 1 — Hecke/Eisenstein CM + engine sêxtupla), **C-108** (muro R-09 verificado — obstrução M₂-EC)
- **Claims retratados**: C-012, C-013 (R-09, R-10) — **mecanismo agora explicado por C-108**
- **Próximos passos**: ~~Hecke L-factorization~~ ✅ avançado (C-106 verificou Hecke/Eisenstein p/ secp256k1); escalar zeros γ>50; Schoof ℓ≥3 puro
- **Artefatos**: `pesquisas/primos_curva_eliptica/`

### F-03: Complexidade NP × Bacias CRT
- **Status**: 🟢 EM FOCO — isomorfismo crivo↔clique + álgebra aritmética de cliques
- **Claims confirmados**: C-020, C-021, C-074 a C-081
- **Claims retratados**: nenhum
- **Próximos passos**: derivar c₆ (superfícies abelianas?); compilar paper unificado Paley-Clique-Ramsey; provar bound formal ω(P_p) = O(log p)
- **Artefatos**: `pesquisas/complexidade_np_bacias_crt/`, `labs/ramsey_paley_clique/`

### F-09: Álgebra Aritmética de Cliques em Grafos de Paley (Ramsey)
- **Status**: 🟢 EM FOCO — fórmulas c₂ a c₅ derivadas, c₆ aberta; P-013 Hierarquia verificada, 𝒫_k completo para n≤10
- **Claims confirmados**: C-074 a C-081, C-082, C-083, C-084, C-085, C-086, C-087, C-088, C-089, C-095, C-096, C-097, C-098, C-099
- **Claims retratados**: nenhum
- **Próximos passos**: derivar c₆ via formas modulares peso 3; compilar preprint unificado Paley-Clique-Ramsey + FWL; investigar se pipeline c_k→Ramsey melhora bounds; prova formal da completude 𝒫₂ para n≤ 8
- **Artefatos**: `labs_archive/ramsey_paley_clique/`, `labs_archive/ramsey_isomorfismo_5v/`, `propostas_arquivadas/P-011_isomorfismo_fractal_wl_hash_perfeito/`, `propostas_arquivadas/P-013_hierarquia_algebrica_completude_Pk/`

### F-04: Ponte Matemática ↔ Ciência da Computação
- **Status**: 🔒 **RESOLVIDA POR TEOREMA (2026-07-20)** — o gap formal **não** é contingente: C-109 (no-go de Parseval) prova que a rota de variância sobre resíduos **contém** RH ∧ GRH. A ponte entrega equidistribuição entre spokes (sabor GRH) e nunca toca $\Delta(x)$
- **Claims confirmados**: C-030, C-031, C-032, C-033, **C-109** (teorema R4), **C-110** (CUN Forte refutada), **C-111** (redução condicional $x^{2/3}$)
- **Claims retratados**: C-034 (R-08)
- **Próximos passos**: nenhum na rota de variância (fechada por C-109). Sobrevive como **mapa de obstruções** → paper 10
- **Artefatos**: `pesquisas/ponte_mat_cs/`

### F-05: Teoria RH (Framework Condicional)
- **Status**: 🟢 EM FOCO — 6 equivalências validadas
- **Claims confirmados**: C-040 a C-045
- **Claims retratados**: C-046 (R-03)
- **Próximos passos**: preprint LaTeX do framework condicional
- **Artefatos**: `pesquisas/teoria_rh/`

### F-06: Primos Gaps / Bacias Compostas
- **Status**: ✅ MADURA
- **Claims confirmados**: C-050, C-051
- **Próximos passos**: integrar com pair correlation S₂(d)
- **Artefatos**: `pesquisas/primos_gaps/`

### F-07: ECDLP / Bitcoin Puzzle / Motor V58
- **Status**: ✅ MADURA — Puzzle 66 resolvido, pesquisa de padrões encerrada (25 exp)
- **Claims confirmados**: C-060, C-061, C-062, C-063, C-064, C-065, C-066, C-067
- **Claims retratados**: nenhum
- **Próximos passos**: V58 → cluster distribuído Puzzle 135; preprint Abel discreta
- **Artefatos**: `propostas_arquivadas/P-003_investigacao_ecdlp_orbita/`, `propostas_arquivadas/P-004_motor_v58_estado_atual/`

### F-08: Extensão Estrutural Kummer-Espectral (Generalização Artigos 1+2)
- **Status**: 🟢 EM FOCO — inclui estruturação espectral da coprimalidade (P-005, enactada 16/jul)
- **Claims confirmados**: C-072, C-073, **C-090** (verificação), **C-091** (constante exata), C-100, C-101, C-105 (P-005)
- **Claims 🟡 sub-R3 (auditoria P-012)**: C-092 (não-falseável → R1), C-093 (itens 1–4 = Kummer/Legendre conhecidos), C-094 (fit empírico → R2) — pendentes de reescrita/atribuição; não promover sem forma fechada
- **Próximos passos**: prova formal da truncagem N→∞ (P-005, Preprint 1 §3.1) + verificação exaustiva de originalidade do espectro de coprimalidade (§17); prova formal da multiplicatividade em Z[i]; derivar constante de ruído exata para C(mn,n); investigar taxa de decaimento exata em D≥3
- **Artefatos**: `propostas_arquivadas/P-005_estruturacao_espectral_coprimalidade/`, `propostas_arquivadas/P-006_generalizacao_espectral_gauss/`, `propostas/P-007_ruido_multinomial_linear/`, `propostas_arquivadas/P-008_densidade_nula_multidimensional/`, `labs_archive/relacao_primo_quadrado_avancado/`, `propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/`

### O-01: Geração de Primos / Atkin CRT
- **Status**: 🟡 ATIVA — claims formais de representação, sem claim de performance
- **Claims confirmados**: C-068, C-069, C-070, C-071
- **Claims retratados**: nenhum
- **Próximos passos**: gerar `qpair64` agregadamente ou encontrar projeção menor exata
- **Artefatos**: `objetivos/obj_1_geracao_primos/`

---

## §2. Registro de Claims

### Fronteira F-01: Uniformidade Tensorial

| ID | Claim | Status | Evidência | Data |
|----|-------|:------:|-----------|------|
| C-001 | R_k → 2 no regime subcrítico (N < √P_k#) | ✅ | `prova_quarto_momento_2026-05-14.md` | 14/mai |
| C-002 | OFF_k = 0 para todo k=2..9 testado | ✅ | Programas CRT decorrelação | 14/mai |
| C-003 | Cadeia CRT→Gaussiano→Exp→C_k~k·log(k) | ✅ | R_k=1.9958 (gap 0.4% em k=8) | 14/mai |
| C-004 | ~~C_k = O(k) (bound linear forte)~~ | ❌ R-04 | Red team: β=1.38, depois k log k | mai |

### Fronteira F-02: Curvas Elípticas & CM

| ID | Claim | Status | Evidência | Data |
|----|-------|:------:|-----------|------|
| C-010 | Lei do Ressonador: (-D/q)=+1 → excesso 1.80 | ✅ | 664K primos, 0 falhas | 14/mai |
| C-011 | K_crit(R)=4, K_crit(N)=3, Δ=1 universal | ✅ | `np_cm_transition.cpp`, 46 primos | 15/mai |
| C-012 | ~~Σa_p/√p é soma correta para M₂ EC~~ | ❌ R-09 | 3 somas comparadas em C++ (10⁸); variância trivial O(X/ln X), não sinal GRH | 16/mai |
| C-013 | θ_EC(Σa_p/√p, detrend linear) = 0.894 | ⚠️ | Drift residual é logarítmico | 14/mai |
| C-014 | Schoof puro O(log⁵p) sem fallback (CM + genéricas) | ✅ | 15.390/15.390, 3 curvas, p≤50K | 13→21/mai |
| C-015 | Sato-Tate: genéricas → semicírculo perfeito | ✅ | `deep_generic.js`, p~10¹⁰ | 13/mai |
| C-016 | Motor CM O(log³p): Cornacchia + Legendre mod 3 | ✅ | 14.351/14.351 testes, 0 falhas, 700× speedup | 21/mai |
| C-017 | 33/33 zeros L(E,s) secp256k1 vs LMFDB (GRH γ≈19.7) | ✅ | `zeros_LE_v11.cpp`, N=21168, ε=+1, erro<6e-3 | 21/mai |
| C-018 | Sato-Tate CM d=-3: arco-seno 1/(π√(1-x²)), NÃO uniforme | ✅ | 664K primos, match 3 casas decimais | 21/mai |
| C-019 | Schoof 256-bit secp256k1: 26/26 resíduos CRT vs ordem publicada | ✅ | `schoof_bigint.py`, ℓ=2..97, ~6h Python puro | 22/mai |
| C-106 | Assinatura CM de Hecke/Eisenstein para y²=x³+7 (secp256k1, d=−3, Z[ω]): p≡2 mod 3 ⟹ a_p=0; p≡1 mod 3 (split) ⟹ 4p−a_p²=3b², com a_p=−2Re(π̄·χ₆(4D)) e primário π≡2 mod 3. Má redução: {2,3,7} | ✅ | Contagem direta p≤3000: inertes **221/221**, split **206/206**, 0 violações (verif. independente). Teorema clássico (Deuring; Ireland–Rosen cap.18) — reivindicação é só a **verificação computacional** p/ secp256k1. *ID reatribuído: proposta pedia C-075 (ocupado por c₅ Paley)* | 16/jul |
| C-107 | Engine algébrica do resíduo sêxtuplo: computa a_p via Z[ω] sem contagem de pontos | ✅ | Motor por trás de C-106; correção herdada da verificação de C-106. Medido: 455M primos em 389s (~60×). ⚠️ **figura de speedup pendente de protocolo §20** (ambiente/flags/baseline). Habilita M₂ >10¹² e Sato-Tate CM em escala | 16/jul |
| C-108 | **Muro R-09 (obstrução, resultado negativo):** o estimador $S(X)=\sum_{p\le X}a_p/\sqrt p$ para M₂ de $L(E,s)$ mede a **variância trivial diagonal** $\sum a_p^2/p\sim X/\ln X$ (Sato-Tate), que é **invariante à ordem**; logo $\|S(X)\|\sim\sqrt{X/\ln X}$ força $\theta\to0.5^-$ (medido ≈0.44) **com ou sem GRH**. O termômetro M₂ **não transfere** de ζ para $L(E,s)$ sem subtrair o termo diagonal | ✅ | `labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md`: $E(X)=\sum a_p^2/p \to \pi(X)$ — média de $a_p^2/p \to 1$, o 2º momento de Sato-Tate: medido $0.9415 \to 0.9976$ em 9 escalas até $X=10^6$ (78.495 primos). A razão $E/(X/\ln X)$ **não** é constante (1.084 → 1.107 em $5\cdot10^4$ → 1.082 em $10^6$): a estabilidade aparente em $[2\cdot10^3, 2\cdot10^4]$ é cancelamento de dois drifts opostos, com $\pi(X)/(X/\ln X)$ caindo de 1.1515 a 1.0845. Invariância à ordem confirmada por shuffle (§27). Verificado (não suposto por analogia) a pedido do Guilherme. **Encerra P-009 Claim 2** (pedia "C-076", ID ocupado) como obstrução citável — ⛔ **NÃO é evidência de GRH**. Explica R-09/R-10. Base da §3.1 do paper 10 | 20/jul |

### Fronteira F-03: NP × Bacias CRT

| ID | Claim | Status | Evidência | Data |
|----|-------|:------:|-----------|------|
| C-020 | Transição NP×CM: Lei Ressonador governa SAT→UNSAT | ✅ | 3 frentes unificadas | 15/mai |
| C-021 | Isomorfismo Crivo-Primos ↔ Crivo-Cliques: mesmo problema, curvatura k(k-1)/((k-2)(k-3)) | ✅ | 4 pilares (espectral, roda, curvatura, Ihara PNT), 8 Paley Ramanujan | 19/mai |

### Fronteira F-09: Álgebra Aritmética de Cliques (Paley-Ramsey)

| ID | Claim | Status | Evidência | Data |
|----|-------|:------:|-----------|------|
| C-074 | Fórmula fechada c₄(P_p) via Somas de Jacobi: polinomial em (p, u) onde p=a²+b² | ✅ | Evans+1981 reproduzido, `c5_frobenius_verify.js`, 147 primos | 23/mai |
| C-075 | Fórmula fechada c₅(P_p) via Frobenius de curvas de Legendre: c₅=p(p-1)/40·c₃(Γ), T₅=Σχ(x)·aₓ² | ✅ | `c5_final_verify.js`, **147/147 primos** (p≤1997), concordância inteira exata | 24/mai |
| C-076 | Algoritmo O(p^1.88) polinomial (condicional) para ω(P_p): BacktrackGreedy com budget B=⌈log₂p⌉ | ✅ | 95 primos (p≤1201), verificado exato vs BK para 49 primos (p≤569) | 24/mai |
| C-077 | Poda de Decaimento Cinético: 80% redução vs BBMC clássico (21 vs 112 steps em P₁₇) | ✅ | `bbmc_decaimento.cpp`, P₁₇ como benchmark | 19/mai |
| C-078 | 7 padrões universais na transição Paley→K_m: P1(1 swap quebra ω)..P7(ω₀∝ln(p)) | ✅ | `pattern_search.js`, 5 primos (P₁₃..P₄₁) | 22/mai |
| C-079 | Lei dimensional: amplificação R_k = 2^{k(k-2)/2} (expoente quadrático em k) | ✅ | `dimensional_law.js`, k=2..6, P₅ resolvido R₃→2√2 (78 primos, erro<0.2%) | 22/mai |
| C-080 | Fórmula de atualização incremental: C(G±e) = C(G) ± t²·C(G[N(u)∩N(v)]), O(p³)/swap | ✅ | `clique_poly_update.js`, 10 swaps verificados, 749× vs brute force em P₇₃ | 22/mai |
| C-081 | Conjectura polilogarítmica empírica: ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201) | ✅ | `complexity_analysis.js`, consistente com ω=O(log p) | 24/mai |
| C-082 | Identidade da Variância de Extensão Multiescala: excess_k = M_k/(M_k-1)·(1+C_V(M_{k+1})²) - |Cand_k|/(M_k-1)(ω-k-2) | ✅ | `src/e2e_excess_multiscale.js`, erro absoluto < 1e-15 para 5 primos em todas as escalas | 30/mai |
| C-083 | Conjectura de Repulsão de Cliques: C_V(M_1)² ≤ C·ω(P_p), limitando o excesso | ✅ | `docs/CONJECTURA_REPULSAO_FORMAL.md` | 30/mai |
| C-084 | Cancelamento de Fase Aleatória (RPC) em somas de Legendre para termos cruzados (U₁≠U₂) | ✅ | `docs/ANALISE_TEORICA_SOMA_M1.md` | 30/mai |
| C-085 | Varredura empírica de excesso corrigida até p=2381 (excess_0 ≈ 1.15, fit excess_0 ≈ 0.53 + 0.09ω) | ✅ | `src/e2d_excess_huge_primes.js`, BK com poda corrigida | 30/mai |
| C-086 | SAT + FWL para R(3,10): busca esgotada com 500k iterações com quebra de simetria row-lex e 1-WL | ✅ | `src/r3_10_sat_fwl.py` | 30/mai |
| C-087 | Geração Construtiva de Grafos Não-Isomorfínicos via Havel-Hakimi (N=5, 34 órbitas em 34 passos) | ✅ | `generate_constructive.py` | 30/mai |
| C-088 | Invariante Local e Hash Perfeito por Primos (M ≤ 8, colisão zero para 12.346 classes) | ✅ | `perfect_hash.py`, `perfect_hash_m8.py` | 30/mai |
| C-089 | Weisfeiler-Lehman Fractal (FWL) com Egonet M=8 resolve isomorfismo para M=9 em T=3 passos | ✅ | `fractal_wl_m8.py` | 30/mai |
| C-095 | Completude de 𝒫₂ para n≤8: verificação exaustiva de 12.346 grafos, 76.208.835 pares, colisões=0 (OEIS A000088 ✓) | ✅ | `proof_phase1_n8.py`, `proof_phase1_exhaustive.py`, `TEOREMA_COMPLETUDE.md` §3 | 30/mai |
| C-096 | FWL supera barreira 1-WL: distingue Rook L₂(4) de Shrikhande SRG(16,6,2,2) com egonet-5 e egonet-8 | ✅ | `test_srg.py`, `TEOREMA_COMPLETUDE.md` §8 | 30/mai |
| C-097 | Equivalência algébrica 𝒫_k ≡ f(A, A²,…, Aᵏ) + barreira espectral irremovível para SRGs cospectrais | ✅ | `algebraic_hierarchy.py`, `TEOREMA_COMPLETUDE.md` §6,§8 | 30/mai |
| C-098 | 𝒫₃ completo para n≤10: 12.005.168 grafos (OEIS A000088 ✓), colisões=0, 2.56h | ✅ | `find_cubic_threshold.py`, `verify_fast.py`, `TEOREMA_COMPLETUDE.md` §7 | 30/mai |
| C-099 | Limiar n*₃=11: 𝒫₃ falha em 16 pares cospectrais (todos resolvidos por 𝒫₄); 1.018.997.864 grafos verificados em 84min | ✅ | geng + `verify_fast.py` (C nativo), `TEOREMA_COMPLETUDE.md` §7 | 30/mai |

### Fronteira F-04: Ponte Mat ↔ CS (Gap de Circularidade)

| ID | Claim | Status | Evidência | Data |
|----|-------|:------:|-----------|------|
| C-030 | Simpson Paradox: faixa [0,10M] infla dispersão | ✅ | `test_simpson.exe` revalidado 16/mai | 15/mai |
| C-031 | Sub-Poisson a X fixo (>10M) para todo H até 500K | ✅ | `moeda.exe`, 3 faixas | 15/mai |
| C-032 | Dispersão decresce monotonicamente com H | ✅ | `dispersao_v2.cpp` (drift corrigido) | 16/mai |
| C-033 | Pair correlation S₂(d): cancelamento par/ímpar 99.8% | ✅ | `conexao_teorica.cpp` | 15/mai |
| C-034 | ~~disp_min = 1-6/π² = 0.3921~~ | ❌ R-08 | Drift ln(x) + confirmation bias | 15→16/mai |
| C-109 | **Teorema — No-Go de Parseval (R4; ⚠️ resultado CONHECIDO — ver evidência).** Para $q$ fixo e $V_q(x)=\sum^*_a\|\psi(x;q,a)-x/\varphi(q)\|^2$ vale a identidade **exata** $V_q=\frac{(\Delta-\delta_q)^2}{\varphi(q)}+\frac{1}{\varphi(q)}\sum_{\chi\ne\chi_0}\|\psi(x,\chi)\|^2$. Logo $V_q\ll x\log^Bx \iff$ **RH ∧ GRH(mod q)** — estritamente mais forte que RH. Como a base resíduos↔caracteres é **unitária**, nenhuma reorganização primorial/CRT reduz $V_q$: $\sigma_{\text{eff}}(\text{PRIM})=\sigma_{\text{eff}}(\text{GEN})$ é **forçado**, não coincidência | ✅ | Prova completa: `artigos/10_rh_primorial_obstructions/theorem1_proof.md` (Plancherel em $(\mathbb Z/q\mathbb Z)^*$; Cor. 1 von Koch, Cor. 2 equivalência, Cor. 3 unitariedade). Validação `exp04_parseval_identity.js`: erro relativo <1e-9 em $q=30/210/2310$; a fração de $V_q$ no termo $\chi_0$ (único que vê RH) **colapsa** 6.98%→0.325%→**0.016%** — é GRH disfarçada. ⚠️ **REBAIXADO no mesmo dia por varredura de literatura** (`artigos/10_.../literatura_17.md`): o objeto é a **variância de Hooley**, e tanto a identidade quanto a consequência são **publicadas** — Fiorilli–Martin, *Disproving Hooley's Conjecture* (arXiv 2008.05837) enunciam a mesma identidade como *"Parseval's identity"* (p. 2) e provam "upper bound ⟹ GRH" como **passo de rotina do §2**, observando que funciona bem para módulo fixo. Logo **C-109 NÃO é contribuição original**: vale como **verificação/reconstrução independente** (prova completa + validação numérica) e como diagnóstico interno que fecha a rota primorial. Sabe-se ainda mais: F–M Thm 1.2 dá, incondicionalmente, $G(x;q)=\Omega(x(\log_3x)^2)$ para todo $q$ fixo | 20/jul |
| C-110 | **CUN Forte é FALSA** (resultado negativo): a hipótese $\hat V(k,x)\le(k\ln k)^2/\varphi(q)$ — necessária para o expoente $1/2$ exato via CUN — é refutada numericamente, com o gap **crescendo** em $k$ | ✅ | Red team do próprio autor (P-014 §3): $k$=5: 1546 vs 64.8 (24×); $k$=6: 30300 vs 115.6 (262×); $k$=7: 722013 vs 185.5 (**3892×**). Refutação limpa (ordens de magnitude, não marginal). Consequência: a rota CUN simples **não** alcança $1/2$ | 20/jul |
| C-111 | **Redução condicional BTT (R3, condicional).** Sob CUN ($\hat V\le k\ln k$) e C-003 ($C_k\le k\ln k$), para $q=P_k\#$ e $x\ge q^2$: $\max_{\chi\ne\chi_0}\|\psi(x,\chi)\|\le k\ln k\sqrt{\varphi(q)\,x}$; em particular $q\le x^{1/3}\Rightarrow \max\|\psi\|\le k\ln k\cdot x^{2/3}$ | ✅ | Prova formal correta **sob as hipóteses** (P-014 §3–4). ⚠️ **Enunciado corrigido na enação:** a Tese original omitia o fator $\sqrt{\varphi(q)}$ (o que lhe daria força de GRH); o fator consta da própria prova e do §4 da proposta. **Escopo honesto:** CUN verificada in-regime ($x\ge q^2$) só para $k\le5$; $R(k)$ cresce 0.045→0.80 (margem evaporando), assintótico **em aberto**. Melhor que trivial $O(x)$, mais fraco que GRH. ⚠️ Por **C-109** a hipótese CUN carrega peso de GRH — **não é rota não-circular para RH** | 20/jul |

### Fronteira F-05: Teoria RH

| ID | Claim | Status | Evidência | Data |
|----|-------|:------:|-----------|------|
| C-040 | θ_Riemann(ψ-x) ≈ 0.503 (M₂, 5 décadas) | ✅ | `termometro_m2.cpp` | mai |
| C-041 | Nicolas: 0 violações em 50.8M primos | ✅ | `frente_a_nicolas.cpp` | mai |
| C-042 | 100K zeros Odlyzko reconstrução espectral | ✅ | `formula_650_zeros.cpp` | mai |
| C-043 | R_crivo = -0.034 (assinatura GUE) | ✅ | `auditoria_r_crivo.cpp` | mai |
| C-044 | 4 Leis Termodinâmicas Primorial | ✅ | Framework completo; **4ª lei corrigida H·T~(ln ln X)²** (era ³) — retratação parcial R-12 | mai |
| C-045 | 6 equivalências RH validadas sem violações | ✅ | Compilação de testes | mai |
| C-046 | ~~CLT → |π-li| bounded → RH~~ | ❌ R-03 | π-li dominado por zeros | mai |

### Fronteira F-06: Primos Gaps

| ID | Claim | Status | Evidência | Data |
|----|-------|:------:|-----------|------|
| C-050 | Bacias compostas seguem Poisson × S₂ | ✅ | Artigo 799 linhas | mai |
| C-051 | Σ²(L) linear (não log) → não-GUE | ✅ | Refuta GUE para gaps | mai |

### Fronteira F-07: ECDLP / Bitcoin Puzzle

| ID | Claim | Status | Evidência | Data |
|----|-------|:------:|-----------|------|
| C-060 | Equação de Abel discreta: λ_{k+1} = -λ_k + c_k (reformulação original ECDLP no espaço de slopes) | ✅ | `n1_ck_vs_bits.py`, `n5_padic.py`, 3+ curvas, erro=0 | 24/mai |
| C-061 | Mapa ECDLP é simplético: det(J) = 1 (demonstração algébrica) | ✅ | `n3_jacobian.py`, prova fechada det=1 | 24/mai |
| C-062 | Motor SEA CM-Elkies: 3000× speedup para j=0, secp256k1 em 7.18s Python | ✅ | `schoof_256.py`, t=432420386565659656852420866390673177327 | 22/mai |
| C-063 | 10 barreiras definitivas contra atalho ECDLP em secp256k1 (25 exp) | ✅ | 15 scripts Python, 3+ curvas por barreira | 24/mai |
| C-064 | Segurança secp256k1 verificada: n primo, t≠0,1, emb.deg≈n, Lyap>0 | ✅ | `n6_prime_structure.py`, `n9_spectral.py` | 24/mai |
| C-065 | Bitcoin Puzzle 66 resolvido: k=0x2832ED74F2B5E35EE, 96min, 89M j/s | ✅ | `v58_kangaroo_glv.cu`, k×G==Q verificado | 22/mai |
| C-066 | Arquitetura V58: Kangaroo+GLV+BatchInv K=8+DP+NegMap (6 técnicas integradas) | ✅ | 789 linhas CUDA, 5 bugs críticos V30→V58 | 22/mai |
| C-067 | Viabilidade Puzzle 135: O(√n) ótimal, ~56 anos/GPU, ~600 GPUs×1mês | ✅ | Análise quantitativa + P-003 prova otimalidade | 24/mai |

### Objetivo O-01: Geração de Primos / Atkin CRT

| ID | Claim | Status | Evidência | Data |
|----|-------|:------:|-----------|------|
| C-068 | `qpair64 = paridade(x² mod 64, y² mod 64)` dobra linearmente para o `lane_mask` das formas de Atkin | ✅ | `validar_atkin_crt_claims_qpair64_r3_v1.py`, mismatches=0 | 26/mai |
| C-069 | Em `x=x0+kL`, formas 2/3 não comprimem por família de `k` em bandas `B < 3L²` | ✅ | prova por diferença quadrática + validação L=960/6720 | 26/mai |
| C-070 | `qpair64 -> lane_mask` restrito a resíduos quadráticos tem posto 65 para formas 2+3 e 79 para formas 1+2+3 | ✅ | `validar_atkin_crt_qpair64_rank_kernel_v1.py`, rank/kernel exatos | 26/mai |
| C-071 | Com as regras base-12 reais do Atkin, formas 2+3 observadas ocupam só 32 lanes (`n≡3 mod 4`) | ✅ | `validar_atkin_crt_qpair64_base65_observada_v1.py`, ranks 32 em 10⁵–10⁷ | 26/mai |

### Fronteira F-08: Extensão Estrutural Kummer-Espectral

| ID | Claim | Status | Evidência | Data |
|----|-------|:------:|-----------|------|
| C-072 | Produto de Euler espectral generaliza para Z[i]: C_spec^{Z[i]} ≈ 0.726241 via ramificação/inércia/decomposição | ✅ | `23_espectral_gauss.py`, 3 escalas (M=500,1000,2000), erro<0.002 | 26/mai |
| C-073 | Densidade squarefree de trinomiais (D=3) converge a zero de forma sub-exponencial rápida $O(N^{-1.44})$: $41.6\% \to 1.53\%$ em 12 escalas monotônicas | ✅ | `25_densidade_nula_3d.py`, 302.621 elementos em N=120 | 26/mai |
| C-090 | Ressonâncias de Riemann na FFT do resíduo de crivo squarefree normalizado $x^{-1/4}$ | ✅ | `generate_plots.py`. **Tipo: verificação numérica** (freq. γ/2 preditas a priori pela estrutura ζ(s)/ζ(2s) = fórmula de Weil), **não teorema novo**. Risco de artefato baixo (freq. não-ajustadas). Promovido a R3 como verificação (auditoria P-012) | 30/mai |
| C-091 | Fatoração Bipartida do Coeficiente Binomial Central $\binom{2n}{n} = A_n B_n$; ruído exato $C = \tfrac12+\eta(\tfrac12) = (1-\sqrt2)\zeta(\tfrac12) = 1.1048986$ | ✅ | `06_central_binomial_factorization.py`. Constante **exata (analítica)**. ⚠️ Numérica $\ln A_n/\sqrt{2n}\approx 1.14$ (n≤3M) converge **devagar** — extrapolação 1/ln bracketa 1.1049 (lab `p007_lei_parabolica_r3`); confirmação numérica só a ~4%. Reconciliado com P-007 (mesma quantidade) | 30/mai |
| C-092 | Limites Super-Chebyshev baseados no bloco suave squarefree $B_n$ com menor variância | 🟡 | `08_super_chebyshev_bounds.py`. **Auditoria P-012:** enunciado **não-falseável** ("mais estável", "menor variância" sem métrica) — reescrever com desigualdade/métrica precisa **ou rebaixar a R1** | 30/mai |
| C-093 | Sete Teoremas Analíticos de Carries e Valorações de Kummer mod $p^2$ no Pascal | 🟡 | `16_kummer_cumulative_valuation.py`. **Auditoria P-012 (atribuição):** itens 1–2 = **Teorema de Kummer (1852)**, 3–4 = Legendre [conhecidos]; só 5–7 candidatos a originalidade real (ex.: 7 ~ 2·ln2·π(n)). Citar `[Teorema conhecido]` no preprint | 30/mai |
| C-094 | Teorema da Densidade Nula de Binomiais Squarefree decaindo como $O(N^{-0.415})$ | 🟡 | `19_squarefree_binomial_density.py`. **Auditoria P-012:** expoente $-0.415$ é **fit empírico sem forma fechada** → "lei de potência empírica **R2**", não "Teorema Provado". Lit. próxima: Sárközy; Granville–Ramaré | 30/mai |
| C-100 | Limite espectral da coprimalidade: λ₁(A_N)/N → C_spec ≈ **0.67846226** (produto de Euler); autovetor principal **multiplicativo** sobre radicais, pesos w_p = raiz⁺ de w²+(p−1)w−(p−1)=0 | ✅ | `20_coprime_eigenvector_weights.py`; verificação independente (8 casas). Contexto: grafo de coprimalidade (Erdős 1962) — **distinto** de Banerjee arXiv 2506.10583 (espectro finito). Originalidade não-verificada exaustivamente (§17); R4 formal aguarda truncagem N→∞ (Preprint 1 §3.1) | 16/jul |
| C-101 | Estruturação Espectral: λ_S/N → P_S = ∏_p(1−(1−u_p)/p), sinal (−1)^\|S\|. Identidades por-primo f_p+g_p=1−1/p, f_p·g_p=−(p−1)/p² ⟹ traço→0 e energia→∏(1−1/p²)=**6/π²** (exatas) | ✅ | `22_coprime_spectral_structuring.py`; energia=6/π² confirmada (8 casas). R3 numérico; R4 aguarda truncagem | 16/jul |
| C-105 | Limite analítico do gap espectral: Δ_N/N → C_spec − P_{2,3} = **0.60902335** (≠ 6/π²=0.6079271), resolvendo a "conjectura de tamanho finito" | ✅ | Verif. independente. **Correção P-005:** valor era 0.60902864 (P_{2,3} truncado) → recomputado em alta precisão | 16/jul |

---

## §3. Retratações (append-only — NUNCA deletar)

| ID | Claim Original | Data | Motivo | Evidência |
|----|---------------|------|--------|-----------|
| R-01 | "δ>0 é viés de seleção" | mai | δ_seleção = 0 exato; viés é floor() + p ímpar | — |
| R-02 | "Conjectura: δ→0 ⟹ Cramér" | mai | δ→0 é trivial (convergência floor) | — |
| R-03 | "CLT → \|π-li\| bounded → RH" | mai | π-li dominado por zeros, não por CLT | C-046 |
| R-04 | "C_k = O(k)" (bound linear forte) | mai | Red team: β=1.38 → O(k^{1.4}), depois k log k | C-004 |
| R-05 | "Coord. Multiplicativas I.M. 67×" | mai | 99.8% artefato de discretização | — |
| R-06 | "5.38M primos em 10¹²" | mai | Fabricado — correto: 3.62M | — |
| R-07 | "Gaps seguem GUE" | mai | Σ²(L) linear, não log → Poisson × S₂ | C-051 |
| R-08 | "disp_min = 1-6/π² = 0.3921" | 16/mai | Drift ln(x) + confirmation bias | C-034, `dispersao_v2.cpp` |
| R-09 | "Σa_p/√p é soma correta para M₂ EC" | 17/mai | Variância trivial O(X/ln X), não sinal GRH | C-012, m2_generic_run.cpp |
| R-10 | "θ_S1=0.363 confirma GRH via soma convergente" | 17/mai | Artefato: residual S1(X)-S1(Xmax) decai por construção | m2_generic_run.cpp |
| R-11 | "Selberg Duplication deve ser submetido ao arXiv isoladamente" | 30/mai | Identidade trivial de Fourier (substituição de variável em 2 linhas), sem resultado aritmético novo | `artigos/07_selberg_duplication/` |
| R-12 | "4ª lei de C-044: H·T ~ (ln ln X)³" (parcial) | 16/jul | Duplicação do fator assintótico na substituição 115→119 (`horizonte_eventos_primos.md`): log₂(1/p)~ln ln X contado 2×. Expoente correto = 2 (3 vias: leis 1ª+2ª; eq. de estado linha 115; código). Leis 1ª–3ª e fenomenologia intactas. | P-015; §29 |
| R-13 | "Fórmula 'exata' de c₅(Γ)/c₇ (R3, 01/jun): 3·c₅(Γ) − 2·O₂₅₆ + 10·O₁₁ = 3p⁵ − 315p³ + 14712p − 43560" | 06/jun (registro 20/jul) | Erro **semântico**: a órbita `0_rep0x0_sz1` é T[0]=(p-2)(p-3)(p-4)(p-5)(p-6), não c₅(Γ); O₂₅₆ e O₁₁ são polinômios puros em p. Logo a relação é **identidade formal em ℤ[p]** — verificada = 0 em p composto/negativo/zero/racional (1/2) — sem traços de Frobenius nem símbolos de Legendre. Sobreviveu a 5 predições cegas out-of-sample com erro zero; nenhum controle estatístico pega erro semântico (origem do gate AGENTS.md §44). Nunca entrou no REGISTRY (blindagem §41 funcionou) | `labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/c7_independent_audit.py` (8 camadas, reconfirmado 20/jul); contra-auditoria §29 (5 camadas BigInt) + verificação de identidade em não-primos; P-016 |

> **Retratações registradas**: 13 (R-01..R-13) — rigor científico documentado (append-only).

---

## §4. Próximos Passos (ordenados por prioridade)

| # | Ação | Frente | Esforço | Bloqueador? |
|:-:|------|:------:|:-------:|:-----------:|
| 1 | arXiv: submeter **CM Resonance** (compilar PDF) + **Uniformidade Tensorial** | F-02, F-01 | ~1 sessão | Não |
| 2 | **Paper Paley-Clique-Ramsey (c₂→c₅ + isomorfismo + algoritmo O(p^1.88))** | **F-09** | **~3–4 sessões** | **Não** |
| 3 | **Derivar c₆: formas modulares peso 3 / superfícies abelianas** | **F-09** | **~2–3 sessões** | **Não** |
| 4 | Hecke L-factorization L(E,s)=L(ψ,s) | F-02 | ~1 sessão | Não |
| 5 | LaTeX: preprint Uniformidade Tensorial | F-01 | ~2 sessões | Não |
| 6 | LaTeX: preprint Framework RH Condicional | F-05 | ~2 sessões | Não |
| 7 | ~~Schoof ℓ≥3: Frobenius no anel quociente~~ | F-02 | ✅ FEITO | ~~Sim~~ Resolvido |
| 8 | ~~M₂ EC: detrend logarítmico + escala 10¹⁰~~ | F-02 | ❌ RETRATADO | Abordagem abandonada |
| 9 | V58 → cluster distribuído para Puzzle 135 | F-07 | ~2 sessões | Não |
| 10 | Preprint: Abel discreta + simplético ECDLP | F-07 | ~2 sessões | Não |

---

## §5. Métricas Globais

| Métrica | Valor |
|---------|:-----:|
| Frentes ativas | **9** |
| Programas C++/JS/CUDA/Python | **140+** |
| Claims registrados | **77+** |
| Claims confirmados | **60+** |
| Claims retratados | **9** |
| Preprints prontos | **2** (CM Resonance, Uniformidade Tensorial) |
| Zeros Odlyzko | **100.000** |
| Zeros L(E,s) secp256k1 | **33** (LMFDB validados) |
| Primos testados (Nicolas) | **50.847.533** |
| Primos testados (Motor CM) | **14.351** (3 curvas, 0 falhas) |
| Primos testados (c₅ Frobenius) | **147** (p≤1997, concordância inteira) |
| Escala máxima | **10¹⁸** |
| Experimentos ECDLP | **25** (10 barreiras, 0 atalhos) |
| Bitcoin Puzzles resolvidos | **Puzzle 66** (89M j/s, RTX 3050) |
| Throughput V58 | **89M jumps/s** |
| Fórmulas fechadas c_k Paley | **c₂, c₃, c₄, c₅** (c₆ aberta, excesso R3) |

---

## §6. Regras de Manutenção

1. **REGISTRY.md é a ÚNICA fonte de verdade** — outros docs referenciam por ID
2. **Claims são imutáveis** — retratações são ADIÇÕES (§3), nunca deleções
3. **Antes de pesquisar**: "Este claim já tem ID? Qual é o status?"
4. **Todo resultado novo recebe ID** na sessão em que é obtido
5. **Format**: Claims = `C-NNN`, Retratações = `R-NN`, Fronteiras = `F-NN`, Oportunidades = `O-NN`

## obsidian/brain/.research/RETRACTIONS.md

# RETRACTIONS — Append-Only (NUNCA deletar linhas)
# Formato: R-NN | data | claim original | motivo | evidência

R-01 | mai/2026 | "δ>0 é viés de seleção" | δ_seleção = 0 exato; viés é floor() + p ímpar
R-02 | mai/2026 | "δ→0 ⟹ Cramér" | δ→0 é trivial (convergência floor)
R-03 | mai/2026 | "CLT → |π-li| bounded → RH" | π-li dominado por zeros, não CLT | C-046
R-04 | mai/2026 | "C_k = O(k) forte" | Red team: β=1.38 → O(k^{1.4}), depois k·log(k) | C-004
R-05 | mai/2026 | "Coord. Multiplicativas I.M. 67×" | 99.8% artefato de discretização
R-06 | mai/2026 | "5.38M primos em 10¹²" | Fabricado — correto: 3.62M
R-07 | mai/2026 | "Gaps seguem GUE" | Σ²(L) linear, não log → Poisson × S₂ | C-051
R-08 | 16/mai/2026 | "disp_min = 1-6/π² = 0.3921" | Drift ln(x) + confirmation bias | C-034, dispersao_v2.cpp

# Taxa de sobrevivência Red Team: 8/35 = 23%
R-09 | 17/mai/2026 | "Σa_p/√p é soma correta para M₂ EC" | Variância trivial O(X/ln X), não sinal GRH | C-012, m2_generic_run.cpp
R-10 | 17/mai/2026 | "θ_S1=0.363 confirma GRH via soma convergente" | Artefato: residual S1(X)-S1(Xmax) decai por construção | m2_generic_run.cpp

# Taxa atualizada: 8/37 = 22%
R-11 | 30/mai/2026 | "Selberg Duplication deve ser submetido ao arXiv como paper independente" | Identidade trivial de Fourier: a prova de (Ê₂h)(r)=2h(2r) é uma substituição de variável u=v/2 em 2 linhas — a Fórmula de Weil é válida para qualquer par de Fourier admissível, logo aplicá-la a uma função escalada não traz resultado aritmético novo sobre zeros ou primos | artigos/07_selberg_duplication/preprint_selberg_duplication.tex
# REGRA: Para adicionar, APENAS adicionar nova linha no final. NUNCA editar linhas existentes.
R-12 | 16/jul/2026 | "4ª lei de C-044: H·T ~ (ln ln X)³" (parcial) | Duplicação do fator assintótico (log₂(1/p)~ln ln X contado 2×); expoente correto = 2. Leis 1ª–3ª intactas | P-015; §29 (espelhado 20/jul — havia ficado só no REGISTRY §3)
R-13 | 06/jun/2026 (registro 20/jul) | "Fórmula 'exata' de c₅(Γ)/c₇: 3·c₅(Γ)−2·O₂₅₆+10·O₁₁ = 3p⁵−315p³+14712p−43560 (R3, 01/jun)" | Erro semântico: órbita 0_rep0x0_sz1 é T[0]=(p-2)...(p-6), não c₅(Γ); O₂₅₆/O₁₁ são polinômios puros em p → identidade formal em Z[p] (vale composto/negativo/zero), sem conteúdo aritmético. 5 predições cegas out-of-sample com erro zero não pegam erro semântico | exploratorio_c6/codigo/c7_independent_audit.py; contra-auditoria §29 (5 camadas BigInt); P-016; gate AGENTS §44

## obsidian/brain/.research/STATE.md

# STATE — Snapshot Completo do Laboratório
# Última atualização: 2026-05-17
# Autor: Guilherme Farias Lima
# Agente: LER ESTE ARQUIVO PRIMEIRO.

## Projeto
- Laboratório de Pesquisa em Teoria dos Números e Criptografia
- 6 objetivos, 6+ fronteiras ativas, 7 pesquisas concluídas, 11 artigos
- 100+ programas C++/JS, escalas 10⁶–10¹⁸
## Regras Críticas

- §1: LER STATE.md ANTES de pesquisar
- §R3: IA trabalha APENAS em obsidian/labs/ — brain/ é santuário R3
- §SSoT: REGISTRY.md é a fonte única de verdade → sync automático com brain.db
- §OP: Ao detectar oportunidade → registrar em ROADMAP.md com próximo ID (OP-NNN)
- §33: Red Team ANTES de artefatos permanentes

obsidian/
├── brain/          ← 🧠 Conhecimento consolidado (R3). SSoT = REGISTRY.md
├── artigos/        ← 📝 Preprints/arXiv (consumidores do brain)
├── labs/           ← 🧪 Zona quente — sandbox da IA (R1/R2)
├── data/brain.db   ← 💾 SQLite — grafo sincronizado com REGISTRY.md
└── index.html      ← 🌐 Dashboard visual (Segundo Cérebro)

## Objetivos do Projeto

O-01 GERAÇÃO_PRIMOS         ✅ MADURA    → brain/objetivos/O-01_geracao_primos.md
O-02 VERIFICAÇÃO_PRIMALIDADE  ✅ CONCLUÍDA → brain/objetivos/O-02_verificacao_primalidade.md
O-03 FATORAÇÃO_SEMIPRIMOS    🔍 EXPLORADO → brain/objetivos/O-03_fatoracao_semiprimos.md
O-04 ECDLP_CURVAS           🟢 ATIVA     → brain/objetivos/O-04_ecdlp_curvas.md
O-05 FÍSICA_TERMODINÂMICA    ✅ MADURA    → brain/objetivos/O-05_fisica_termodinamica.md
O-06 RIEMANN_HYPOTHESIS      🟢 EM FOCO  → brain/objetivos/O-06_riemann_hypothesis.md

## Fronteiras de Pesquisa (ativas)

F-01 UNIFORMIDADE_TENSORIAL  ✅ MADURA  → brain/fronteiras/F-01_uniformidade_tensorial.md
F-02 CURVAS_ELIPTICAS_CM     ✅ MADURA  → brain/fronteiras/F-02_curvas_elipticas.md
F-03 NP_BACIAS_CRT           🟡 ATIVA   → brain/fronteiras/F-03_np_bacias_crt.md
F-04 PONTE_MAT_CS            ⚠️ PARCIAL → brain/fronteiras/F-04_ponte_mat_cs.md
F-05 TEORIA_RH               🟢 EM FOCO → brain/fronteiras/F-05_teoria_rh.md
F-06 PRIMOS_GAPS              ✅ MADURA  → brain/fronteiras/F-06_primos_gaps.md

## Pesquisas Concluídas (7)
→ brain/concluidas/INDEX.md

## Artigos/Preprints (11, 2 prontos para arXiv)
→ artigos/INDEX.md

## Retratações ATIVAS (verificar antes de usar)

R-04: C_k = O(k) forte → era k·log(k)
R-08: ~~disp_min = 1-6/π²~~ → drift ln(x) + confirmation bias
(lista completa em .research/RETRACTIONS.md)

## Próximos 3 Passos

1. M₂ EC: detrend logarítmico + escala 10¹⁰ → θ → 0.5
2. LaTeX: preprint Uniformidade Tensorial
3. arXiv: submeter Selberg + CM Resonance

## Arquitetura do Ecossistema

obsidian/
├── brain/          ← 🧠 Conhecimento consolidado (R3). SSoT = REGISTRY.md
│   ├── ROADMAP.md  ← 🎯 Registro de Oportunidades (OP-NNN) — agente atualiza
│   └── descobertas/PESQUISA.md ← Documento mestre de descobertas
├── artigos/        ← 📝 Preprints/arXiv (consumidores do brain)
├── labs/           ← 🧪 Zona quente — sandbox da IA (R1/R2)
├── data/brain.db   ← 💾 SQLite — grafo sincronizado com REGISTRY.md
└── index.html      ← 🌐 Dashboard visual (Segundo Cérebro)

## obsidian/labs/sato_tate_vertical_cliques/README.md

# 🧪 Lab: Sato-Tate Vertical & Espectro de Cliques (Escada de Paley)

> ## ⛔ c₆ / W₃ — leia [`DOSSIE_C6.md`](DOSSIE_C6.md) ANTES de responder qualquer coisa sobre c₆
>
> A "fórmula exata" de `W₃` via ₃F₂ / newform de peso 3 `20.3.d.a` **é sobreajuste**
> e já foi declarada "R3 confirmada" por cinco agentes de IA diferentes — todas erradas.
> O ajuste perfeito é *step 34* de uma stepwise sobre **34 primos**: saturado por
> construção. Veredito, evidência e o que faltaria estão no dossiê.

> ## 🔀 Lab unificado (19 Jul 2026)
>
> Este lab absorveu `obsidian/labs/c6_paley_modular/`, que passou a ser a
> subárvore **[`exploratorio_c6/`](exploratorio_c6/)**. Os dois eram o mesmo
> programa — contagens de $k$-cliques em $P_p$ como momentos verticais de
> famílias de Legendre — investigados por métodos diferentes.
>
> **Divisão de rigor (a coisa mais importante a entender aqui):**
>
> | | Raiz deste lab | `exploratorio_c6/` |
> |---|---|---|
> | Método | prova formal + auditoria independente | regressão, LOOCV, busca de features |
> | Escopo | $c_3$–$c_5$, cadeia Selberg, $J=2u$ | $c_6$, $c_7$, $W_3$, WHT, genus-2 |
> | Rigor | **R3** nos elos fechados | **R1–R2**, com retratações registradas |
> | Como citar | teorema | hipótese / mapa de terreno |
>
> A fusão preservou os 240 arquivos byte-a-byte (renames R100); nenhum
> conteúdo foi editado. **$c_6/W_3$ permanece bloqueado** por
> [`teorias/preparacao_c6_w3_bloqueada.md`](teorias/preparacao_c6_w3_bloqueada.md)
> — aproximar o material não promove seu status.

> **Status:** 🟡 Em Andamento (Fronteira F-09)  
> **Conexão:** Teoria dos Números ↔ Teoria de Grafos ↔ Formas Modulares (Programa de Langlands)  
> **Foco:** Decomposição espectral de primos $p$ por meio do cálculo de momentos verticais de famílias de curvas elípticas Legendre / superfícies abelianas correspondentes a contagens de cliques em Grafos de Paley $P_p$.

## Status de Rigor e Precedencia (23 Jul 2026)

Autor intelectual da frente: Guilherme Farias Lima.

Este README resume a frente, mas a classificacao formal dos resultados deve seguir `SCHEDULER_PESQUISA.md`, `LOG.md` e os arquivos em `validacoes/`, `resultados/`, `red_team/` e `referencias/`.

Estado atual dos pontos centrais:

| Item | Status interno | Precedencia localizada |
| --- | --- | --- |
| `K_3(P_p)` e `K_4(P_p)` | Validacoes pequenas e literatura consolidada | Conhecido; Dawsey-McCarthy, EPS 1981 e extensoes por somas de caracteres |
| `J(p)=2u` | R3 interno, com validacao e composicao formal no lab | Valor conhecido via Jacobi/Jacobsthal; contribuicao interna e a rota de prova/auditoria |
| `c_3(Gamma)` / `K_5(P_p)` por aresta | Formula exata computacionalmente validada e normalizacao red-teamada; **validacao numerica de C-075; derivacao formal segue pendente** | **Precedente interno: claim `C-075` do `REGISTRY.md`** (fronteira F-09, `labs_archive/ramsey_paley_clique/`, confirmado 24/mai/2026) — mesma formula. Na literatura **externa**, EPS/Wage/Atanasov param em `K_4` ou em triangulos no subgrafo dos quadrados |
| `c_6/W_3` | Bloqueado | Nao promover antes dos gates em `teorias/preparacao_c6_w3_bloqueada.md` |

Formula normalizada atualmente validada para a camada `K_5`:

```txt
S_512(p) = p^3 - 54p^2 + 866p - 3579 + 12u(p-19) + 15T5
c_3(Gamma) = S_512(p)/3072
K_5(P_p) = p(p-1)S_512(p)/122880
```

Arquivos de auditoria principais:

- `teorias/mapa_complemento_512_masks_final_v1.md`
- `validacoes/auditoria_mapa_complemento_512_final.py`
- `resultados/auditoria_mapa_complemento_512_final.txt`
- `red_team/normalizacao_s512_c3_gamma_red_team.md`
- `referencias/PRECEDENCIA_C5_T5.md`

Limite de linguagem: esta cadeia **tem** precedente direto — `C-075` no `REGISTRY.md` interno, confirmado em 24/mai/2026. A formulacao obrigatoria e **"validacao numerica de C-075, com notacao propria do lab"**. A ausencia de precedente **externo** localizado segue sem provar originalidade (§17) e **nao pode ser invocada para esta cadeia**.

---

## ⚖️ A Rosetta Stone: Sato-Tate Horizontal vs. Sato-Tate Vertical

A descoberta central deste laboratório reside em inverter a clássica análise horizontal da distribuição de traços de Frobenius, estabelecendo um canal vertical onde os momentos combinatórios de um grafo revelam informações irredutíveis e profundas sobre a aritmética do primo $p$.

| Característica | Sato-Tate Horizontal (Clássica) | Sato-Tate Vertical (Nossa Descoberta) |
| :--- | :--- | :--- |
| **O que varia** | O primo $p$ (primos variam tendendo ao infinito) | O parâmetro $v$ da família de curvas (sobre $\mathbb{F}_p$ fixo) |
| **O que é fixo** | Uma curva elíptica $E/\mathbb{Q}$ | O primo $p$ (com corpo finito $\mathbb{F}_p$) |
| **Família/Objeto** | Única curva elíptica $E_0$ | Família de Legendre $E_{0,1,v}: Y^2 = X(X-1)(X-v)$ |
| **Distribuição** | Semicircular (Sato-Tate clássico para curvas sem CM) | Perfis de momentos governados por cliques do grafo $P_p$ |
| **Aritmética Revelada** | Comportamento global assintótico de L-funções | Decomposição em camadas espectrais de $F_p$ ($c_k$ cliques) |

---

## 📐 Hierarquia Aritmética das Cliques ($c_k$)

Para um primo $p \equiv 1 \pmod 4$ fixado, o grafo de Paley $P_p$ codifica a aritmética de $\mathbb{F}_p$. As contagens de $k$-cliques ($c_k$) correspondem a **momentos verticais** de traços de Frobenius $a_v$ da família de curvas de Legendre:

### 1. Camada $c_3$ e $c_4$ (Abeliana / GL(1))
* **Fórmula base validada para 3-cliques ($c_3$)**:
  $$c_3(P_p) = \frac{p(p-1)(p-5)}{48}$$
  **Status:** validado em `validacoes/validacao_c3_c4_character_sums.py` e `validacoes/validacao_c3_c4_character_expansion.py`.
* **Decomposição Gaussiana**:
  Representação quadrática clássica $p = a^2 + b^2$, fornecendo o termo $u = a^2 - b^2$ ($a$ ímpar, $b$ par).

### 2. Camada $c_5$ (Peso 2 / GL(2))
* **Conexão**: O número de 5-cliques decompõe-se usando o segundo momento da distribuição de Frobenius das curvas elípticas de Legendre.
* **Fórmula de redução validada por incidência**:
  $$c_5(P_p) = \frac{p(p-1)}{40} c_3(\Gamma)$$
  onde `Gamma=N(0) cap N(1)` e o número de triângulos nessa vizinhança comum satisfaz:
  $$c_3(\Gamma)=\frac{p^3 - 54p^2 + 866p - 3579 + 12u(p-19) + 15 T_5}{3072}.$$
  Equivalentemente:
  $$c_5(P_p)=\frac{p(p-1)}{122880}\left(p^3 - 54p^2 + 866p - 3579 + 12u(p-19) + 15T_5\right).$$
  **Status:** formula `S_512 -> c_3(Gamma) -> K_5(P_p)` validada em `validacoes/auditoria_mapa_complemento_512_final.py` e red-teamada em `validacoes/red_team_normalizacao_s512_c3_gamma.py`. As normalizacoes alternativas `/512`, `/20` e soma ordenada como triangulos foram refutadas para a convencao nao orientada deste lab.
* **Precedencia historica:** EPS 1981 e seus desenvolvimentos posteriores fornecem precedente direto para `K_4(P_p)`/arestas em `Gamma`, e Wage 2006/Atanasov et al. reforcam a cadeia `K_4(P_p) <-> triangulos em G_2(q) <-> 64 somas`. A busca registrada em `referencias/PRECEDENCIA_C5_T5.md` cobriu apenas literatura **externa** e nao localizou formula direta ate 23 Jul 2026; ela **nao** verificou o `REGISTRY.md` interno. Em 27 Jul 2026 constatou-se que o claim **`C-075`** (F-09, confirmado 24/mai/2026) ja contem exatamente esta formula.
* **Segundo Momento (Traço de Frobenius $T_5$)**:
  $$T_5 = \sum_{v \neq 0, 1} \chi(v) a_v^2 + p - 3$$
  Onde $a_v$ é o traço da curva elíptica $E_v$. Por ser uma família de genus 1, esta camada sugere uma leitura modular de peso 2; a documentacao formal deve distinguir essa interpretacao da identidade combinatoria validada.

### 3. Camada $c_6$ (Peso 3 / GSp(4))
> **Status:** bloqueada para validação. Ver `teorias/preparacao_c6_w3_bloqueada.md`. Esta camada deve permanecer como hipótese até passar pelos gates de normalização, precedência e red team.

* **Conexão**: A contagem de 6-cliques necessita de momentos superiores e produtos cruzados (correlações 2D de Frobenius).
* **Fórmula de redução**:
  $$c_6(P_p) = \frac{p(p-1)}{60} c_4(\Gamma)$$
* **O Invariante $W_3(p)$**:
  Subtraindo o componente puramente polinomial das 64 somas de caracteres Walsh-Hadamard de $c_4(\Gamma)$, resta o invariante modular $W_3(p)$, que representa a soma de traços de superfícies abelianas (Jacobianos de curvas de genus 2):
  $$C_{x,y,z} : Y^2 = w(w-1)(x-w)(y-w)(z-w)$$
* **Hipótese modular a testar**:
  A hipótese atual é que $W_3(p)$ possa ser expresso como combinação linear de valores de funções hipergeométricas $_3F_2$ com parâmetros modulares (potencialmente relacionados a coeficientes de Fourier de formas modulares de peso 3, ex: a forma modular de nível 20 **`20.3.d.a`** do LMFDB):
  $$a_p(\text{20.3.d.a}) = S_{20}(p) \cdot {}_3F_2\left( \left. \begin{array}{ccc} 1/2, & 1/10, & 9/10 \\ & \epsilon, & \epsilon \end{array} \right| 1 \right)_p$$
* **Infraestrutura `3F2` validada:** A acao de orbitas de McCarthy-Springfield foi reproduzida para `k=2..8` em `validacoes/validacao_orbitas_3f2.py`, com `status_global: PASSOU`. Isso serve apenas para compressao de termos hipergeometricos ja mapeados para `X_k`; nao valida `W_3(p)`.

### 4. Camada $c_7$ (Momentos Torcidos)
* **Conexão**: Acoplamento de alta dimensão (Gauss $\times$ Frobenius).
* **Estrutura**:
  $$c_7 = f(...) + u \cdot \sum_v \chi(v+1)a_v^2 + u \cdot \sum_{x<y} \text{prefix} \cdot a_x a_y$$
  Introduz o segundo momento duplamente torcido e termos cruzados escalados pela parte quadrática $u$.

---

## 🕸️ O Circuito de Auto-Espelhamento do Primo

A beleza profunda deste "caminho" está na retroalimentação do primo sobre si mesmo:

```
   [ Primo p ] ──> Define o Grafo de Paley P_p
        ▲                                │
        │ (L-funções, distribuição)      ▼ (Contagem de Cliques)
   [ Fórmulas ]                      [ Espectro de Cliques {c_k} ]
        ▲                                │
        │ (Geometria de Langlands)       ▼ (Identidade de Caracteres)
   [ Formas Automorfas ] ◄─────── [ Momentos de Frobenius Verticais ]
                                 (Famílias de Curvas de Legendre)
```

> [!IMPORTANT]
> **O primo $p$ se vê no espelho:** O grafo associado a $p$ codifica contagens combinatórias de cliques que são, na verdade, os momentos de uma família de curvas sobre o próprio corpo finito de $p$. A regência desses momentos é ditada por formas modulares e funções L cujos coeficientes governam a própria distribuição global de primos.

---

## 🔮 Direções de Pesquisa Ativas (Fronteiras)

1. **A Anomalia Mod 7:**
   * Hipótese em red team: certos primos ($p = 701, 1093, 1289, 1373$) podem apresentar desvios estatísticos em uma métrica vertical. A anomalia ainda não está validada; ver `red_team/anomalia_mod7_red_team.md`.
2. **Decomposição Completa de $c_7$:**
   * Isolar e provar os termos de acoplamento quadrático-modular de $c_7$.
3. **Generalização em $\mathbb{Z}[i]$:**
   * Estender a Sato-Tate Vertical de grafos de Paley para grafos de Paley Gaussianos.

## obsidian/labs/sato_tate_vertical_cliques/LOG_PESQUISA.md

# LOG DE PESQUISA — Sato-Tate Vertical & Espectro de Cliques (Escada de Paley)

> **Regra:** todo agente DEVE ler este arquivo ANTES de propor qualquer
> experimento neste lab (`AGENTS.md` §1 e §45.3).
> **Relação com os outros arquivos:** `LOG.md` é o diário cronológico (572 KB);
> `SCHEDULER_PESQUISA.md` é a fila operacional e os bloqueios; `README.md` é a
> exposição teórica. **Este arquivo é o índice curado**: o que já sabemos, o que
> não repetir, e por quê. Com 990 arquivos no lab, ele é o ponto de entrada.
> **Autor intelectual da frente:** Guilherme Farias Lima.

---

## O objeto

Para `p ≡ 1 (mod 4)`, as contagens de `k`-cliques em `P_p` são **momentos
verticais** dos traços de Frobenius `a_v` da família de Legendre
`E_v: Y² = X(X−1)(X−v)`. Inverte-se o Sato-Tate clássico: em vez de variar `p`
com a curva fixa, fixa-se `p` e varre-se a família sobre `F_p`.

**Divisão de rigor — a coisa mais importante deste lab:**

| | raiz do lab | `exploratorio_c6/` |
|---|---|---|
| método | prova formal + auditoria independente | regressão, LOOCV, busca de features |
| escopo | `c₃`–`c₅`, cadeia Selberg, `J=2u` | `c₆`, `c₇`, `W₃`, WHT, genus-2 |
| rigor | **R3** nos elos fechados | **R1–R2**, com retratações registradas |
| como citar | teorema | hipótese / mapa de terreno |

Aproximar fisicamente os arquivos (fusão de 19/jul) **não promoveu status**.

---

## Escada por camada — estado real

| camada | fórmula / objeto | status | precedência |
|---|---|:---:|---|
| `c₃`, `c₄` | `c₃(P_p) = p(p−1)(p−5)/48` | ✅ validado | **CONHECIDO** — Dawsey–McCarthy, EPS 1981 |
| `J(p)` | `J(p) = 2u` | ✅ **R3 interno** (6 elos R3 + lema de paridade, 18/jul) | valor conhecido via Jacobi/Jacobsthal; a contribuição é a **rota de prova**, não o valor |
| `c₅` | `S_512 = p³ − 54p² + 866p − 3579 + 12u(p−19) + 15T₅`<br>`c₃(Γ) = S_512/3072`<br>`K₅(P_p) = p(p−1)·S_512/122880` | **fórmula:** ✅ confirmada como **C-075**<br>**derivação formal deste lab:** 🟡 beta | **precedente interno direto: `C-075`** (`REGISTRY.md`, F-09, `labs_archive/ramsey_paley_clique/`, ✅ 24/mai/2026) — **mesma fórmula**, verificada termo a termo em `pesquisa/lab/notas/N-001-*` (12 termos, 0 divergências; erro absoluto 0 em 15 primos). Na literatura **externa**, EPS/Wage/Atanasov param em `K₄`. Ver item 9 e item 10 |
| `c₆` / `W₃` | `c₆ = p(p−1)c₄(Γ)/60`; `W₃` como soma de traços de genus-2 | ⛔ **BLOQUEADA** | não promover antes dos gates |
| `c₇` | momentos duplamente torcidos | ⚠️ histórico de **retratação** (P-016/R-13) | ver "O que NÃO fazer" |

**Claims promovidos:** 1 — `R5 = (p−4)R4` e o fechamento do par residual pequeno
`00b7 + 03ff = 0` para `p ≡ 1 mod 4`, via prova por Legendre + auditoria final.

---

## O que NÃO fazer

1. **⛔ Não desbloquear `c₆`/`W₃` por aproximação de arquivos.** A fusão de
   19/jul preservou 240 arquivos byte-a-byte justamente para deixar claro que
   mover não promove. Os gates estão em
   `teorias/preparacao_c6_w3_bloqueada.md` e são a única porta.

2. **⛔ Não usar `T₅` como evidência positiva da anomalia mod 7.** O red team R1
   **falhou**: o efeito mod 7 não superou o shuffle
   (`red_team/anomalia_mod7_red_team.md`). Se a anomalia for reusada como
   motivação, exige-se uma métrica **não-`T₅`** — é o item 4 da fila atual.
   *Custo real:* uma direção de pesquisa inteira ficou sem base empírica.

3. **⛔ Não rodar regressão/LLL/busca orbital em `c₆`/`W₃`/`c₇` sem o gate de
   tautologia.** Foi exatamente assim que nasceu a fórmula falsa do `c₇`:
   declarada R3 com **erro absoluto zero em 35 primos, incluindo 5 predições
   cegas out-of-sample**, e era uma identidade polinomial em `Z[p]` — a
   quantidade medida não era `c₅(Γ)`, era `T[0] = (p−2)(p−3)(p−4)(p−5)(p−6)`.
   *Custo real:* um R3 retratado (P-016/R-13) e ~6 semanas de perda, porque o
   lab foi arquivado no mesmo período. Deu origem ao `AGENTS.md` §44.
   - ferramenta: `validacoes/detector_tautologia_polinomial.js`
   - pré-filtro validado: das **12208 órbitas, 1062 são polinômio puro em `p`
     (excluir), 11146 têm conteúdo aritmético**
   - ⚠️ o rótulo gravado no dado, `orbitsFittingPoly=513`, usa classificação
     diferente — **usar 1062**
   - auditoria por contagem bruta: `exploratorio_c6/codigo/c7_independent_audit.py`
   - já verificado (positivo): o dataset `W₃` (34 primos) passou no detector,
     0 tautológicos. **Isso descarta a classe de erro do `c₇`; NÃO valida `W₃(p)`.**

4. **⛔ Não reabrir normalizações já refutadas do `c₅`.** As alternativas `/512`,
   `/20` e soma ordenada como triângulos **falham** na convenção não-orientada
   deste lab; `/40` passou (`red_team/normalizacao_c5_red_team.md`,
   `red_team/normalizacao_s512_c3_gamma_red_team.md`). E **não editar o README**
   para "corrigir" a divergência sem autorização — está registrada de propósito.

5. **⛔ Não perseguir rotas já refutadas do par residual grande.** Já caíram: a
   rota direta de subconstituinte via `Γ` SRG (`red_team/gamma_srg_red_team.md`),
   as órbitas `S_3` em `uv`, e as classes anarmônicas simples em `uv`. O par
   grande foi fechado por outro caminho: 6 núcleos zero, 8 cópias de
   `A_x = −6u_p − 12` e um excepcional `−8A_x`.

6. **⛔ Não tratar "sem precedente localizado" como originalidade.** §17. A regra
   geral continua valendo para qualquer cadeia deste lab, e quatro fontes
   primárias fortes seguem **sem OCR pesquisável**: Parnami–Agrawal–Rajwade 1982,
   Katre–Rajwade 1985 e 1987, Carlitz 1956 — ressalva bibliográfica **externa**
   ainda válida.
   ⚠️ **`K₅(P_p)`/`c₃(Γ)`/`S_512` deixaram de ser exemplo desta regra:** para
   essa cadeia **há precedente direto**, interno — o claim **C-075** (ver item 9).
   A formulação obrigatória para ela é *"validação numérica de C-075, com notação
   própria do lab"*, **nunca** "sem precedente direto localizado". Este item
   contradizia o item 9 desde 27/jul; corrigido em 29/jul pelo diretor do loop,
   após a nota `N-001` confirmar a identidade termo a termo.

7. **⛔ Não confundir `ω(P_p)` (clique number) com `K_k(P_p)` (número de
   k-cliques).** São problemas distintos e a literatura mistura os dois; marcar
   explicitamente em todo fichamento.

8. **⛔ Não usar as órbitas `3F2` como validação de modularidade.** A
   infraestrutura reproduz a tabela de órbitas para `k=2..8`
   (`validacoes/validacao_orbitas_3f2.py`, PASSOU), mas **não avalia `3F2` nem
   prova modularidade** — serve só como compressão quando já existem termos
   internos mapeados para `X_k`.

9. **⛔ Não declarar "sem precedente direto localizado" para `c₅`/`S_512`/`K₅`
   sem checar o `REGISTRY.md` interno.** A busca de precedência desta cadeia
   (`referencias/AUDITORIA_PRECEDENCIA_FINAL_K5_C3_T5_PLANO.md`,
   `referencias/BUSCA_EXTERNA_PRECEDENCIA_K5_C3_2026-07-23.md`) verificou só
   literatura **externa** (Katre-Rajwade, Dickson, Carlitz). O claim
   **C-075** do `REGISTRY.md` (fronteira F-09, `labs_archive/ramsey_paley_clique/`,
   confirmado 24/mai/2026) já contém **exatamente** esta fórmula —
   `c₅(P_p)=p(p-1)/40·c₃(Γ)`, `3072·c₃(Γ)=p³−54p²+866p−3579+12u(p−19)+15T₅` —
   mesmas constantes, mesma construção via traço de Frobenius de
   `E_x: Y²=z(z-1)(z-x)`, verificado em 147/147 primos (p≤1997). *Custo real:*
   dezenas de itens da fila (`S1-146`–`S1-227`, ~2 meses de trabalho) trataram
   como "beta, sem precedente" algo que já era R3 confirmado no próprio
   projeto — achado só em 27/jul, no portão do brain de um ciclo do diretor.
   O trabalho computacional continua correto; só a linguagem de originalidade
   estava errada (AGENTS.md §17). Qualquer formalização futura desta cadeia
   deve citar C-075 e enquadrar como "validação numérica" (Artigo 5.3), nunca
   descoberta. Ver `pesquisa/estado.md` ("Achado do portão do brain") e
   `obsidian/brain/ROADMAP.md` `OP-034`.

10. **⛔ Não citar `147/147 PASS` de `c5_final_verify.js` como validação da
    cadeia inteira.** O script **calcula** `c5_formula` (linha 48) mas o critério
    de aprovação compara **apenas** `c3_formula` contra `d.c3`. Logo o "147/147,
    p≤1997" é concordância inteira exata em **`c₃(Γ)` e só nela** — o elo
    `c₅ = p(p−1)/40 · c₃(Γ)` **não entra no teste**. Quem valida esse elo é
    `validacoes/auditoria_incidencia_k5_fator_40.py` deste lab, por dupla
    contagem de incidências com `K₅` direto, em `p ∈ {29,37,41,53}` — quatro
    primos, não 147. **Enunciado correto:** *"`c₃(Γ)` verificada em 147 primos
    (p≤1997); o fator de incidência `/40` verificado por contagem direta em 4
    primos"*. Os dois lados juntos cobrem a cadeia; nenhum dos dois sozinho.
    *Custo real: zero até agora* — pego pela ressalva §43 da nota `N-001`
    (29/jul), **antes** de virar frase de proposta ou de README. O custo evitado
    é o de reivindicar cobertura 147 para um elo verificado em 4 pontos, que é
    exatamente o tipo de alegação que uma auditoria externa desmonta.
    Generalizado em `_governanca/LICOES-TRANSFERIVEIS.md` `LT-014`.

11. **⛔ Não deixar a trilha T1 (precedência) rodar sem o achado do portão do
    brain.** As tarefas `S1-229`–`S1-233` do `SCHEDULER_PESQUISA.md` (27–28/jul)
    continuaram procurando precedência **externa** para `K₄(G₂(q))`/`K₅` e
    fecharam em `referencias/CONSOLIDACAO_PRECEDENCIA_K5_C3_T5_2026-07-28.md`
    com *"originalidade não provada"* — documento que **não cita C-075**, embora
    o precedente interno já estivesse registrado em `pesquisa/estado.md` desde
    27/jul. Não invalida as buscas (o objeto externo é legítimo e a colisão de
    notação `G₂(q)` achada em `S1-231` é um resultado real), mas o enquadramento
    ficou errado: para esta cadeia a originalidade não está "não provada", está
    **resolvida negativamente** por C-075.
    *Custo real:* pelo menos as 3 tarefas de 28/jul (`S1-231`–`S1-233`) foram
    enquadradas sob uma pergunta já respondida no dia anterior. **Regra:** achado
    do portão do brain do loop entra no `SCHEDULER_PESQUISA.md` **e** aqui no
    mesmo ciclo — o scheduler manda na agenda (regra de convivência), mas não lê
    `pesquisa/estado.md` sozinho.

12. **⛔ Não reabrir `e7+e8` nem `sum_{d≥1} e_d` como fechamento modular de
    `c₄(Γ_e)`.** Os dois caíram, por mecanismos diferentes, entre 31/jul e 03/ago:
    - `e7+e8 ≡ 0 (mod p−5)` foi estabelecido em `S1-298`/`S1-299` nos seis primos
      `{13,17,29,37,41,53}` e **refutado na primeira extensão genuína** — `p=61`,
      `S1-302`: `e7_res=40`, `e8_res=0`, `e7+e8_res=40 mod 56`, com `d4_ok=True`.
      A contra-auditoria P0 `S1-303` **confirmou** o contraexemplo
      (`direct_pattern_match=True`, `previous_csv_mismatches=[]`); `S1-304`
      reproduziu em `p=73` (`40 mod 68`) e `p=89` (`60 mod 84`);
    - `sum_{d≥1} e_d` é **tautológico** (`S1-305`,
      `validacoes/explicacao_soma_positiva_produto_sinais.py`): em `p=61,73,89`
      todo padrão tem `zeros=0` e `negs>0`, logo `prod_i(1+s_i)−1 = −1` ponto a
      ponto e a soma é `−|D4|` — divisível por `p−5` por escala finita, não por
      aritmética. E em `p=97` (primeiro primo com `c₄>0`, `c4=70`) ele **falha**:
      resíduo `8 mod 92` (`S1-306`). `S1-308` está `PIVOT`; `S1-309` reprovou cinco
      agrupamentos por `(zeros,negs)` em `29/29` linhas.

    *Custo real:* **nove tarefas do scheduler** (`S1-300`–`S1-308`) para estabelecer,
    estender e desmontar a rota. A coluna que decidiu a questão — a distribuição de
    `(zeros, negs)` sobre os pontos medidos — já era computável na primeira delas.
    **Gate herdado de `S1-307`, e ele vale para qualquer candidato futuro:** deve
    sobreviver a `p = 61, 73, 89, 97` **e** declarar dependência de `|D4|`/`c₄(Γ_e)`.
    Generalizado em `_governanca/LICOES-TRANSFERIVEIS.md` `LT-021` e registrado como
    `OP-052`; a `D-003` de `pesquisa/direcoes.md` está morta na forma enunciada
    porque o pré-requisito dela (`R_ge7 → 0`) foi refutado, não adiado.

---

## Bloqueios conhecidos (do `SCHEDULER_PESQUISA.md`)

| bloqueio | impacto | desbloqueio |
|---|---|---|
| 4 fontes primárias sem OCR (PAR 1982, KR 1985/1987, Carlitz 1956) | auditoria de precedência incompleta | páginas PNG já extraídas; falta OCR/transcrição seletiva |
| `STATE.md`/`CLAIMS.md` globais ausentes no início | sem auditoria contra registry | tratar README como hipótese interna, não promover |
| anomalia mod 7 em `T₅` | red team falhou | definir métrica alternativa |
| órbitas `3F2` sem valores hipergeométricos | não prova modularidade | usar só como compressão |

---

## Fila atual (resumo — a autoritativa é `SCHEDULER_PESQUISA.md`)

> **Atualizado em 04/ago** (antes: 29/jul). Este resumo envelhece a ~10
> tarefas/dia e **já mandou um ciclo do loop para uma linha fechada** — por isso é
> refrescado a cada ciclo do diretor, e por isso a autoritativa continua sendo a
> "Fila atual priorizada" do `SCHEDULER_PESQUISA.md`. Espelho de 04/ago
> (ponteiro do scheduler: **`S1-311`, `READY`**):

1. Testar graus/caudas com gate completo após falha por `negs` simples (`S1-311`, **READY**).
2. Se graus/caudas falharem, pivotar para órbitas ou decomposições que **não**
   dependam apenas de contagem de negativos.
3. Manter `e7+e8`, `sum_{d≥1} e_d`, correções globais óbvias e agrupamentos
   simples por `negs` como recortes **refutados/tautológicos** (ver item 12 de
   "O que NÃO fazer").
4. Manter `X_k`/`W₃` bloqueados até haver prova local e validação além de seis primos.
5. Desbloquear `c₆`/`W₃` **apenas** após os gates.

**Onde o loop está nisto: em lugar nenhum, de propósito.** Os itens 1-2 estão
sendo executados pelo próprio lab; os 3-5 são bloqueios. Pela regra de
convivência, o diretor do loop não despacha aqui. Ver `pesquisa/direcoes.md`,
observação de 04/ago.

**Itens de 29/jul e onde foram parar:** `S1-248` (classes cúbicas por fibra)
**DONE**; a tabela bruta não precisou ser ampliada; `c₆`/`W₃` seguem bloqueados.

**Itens antigos deste resumo, e onde foram parar** (não reabrir sem motivo novo):

| item antigo | desfecho |
|---|---|
| normalização global `S_512 → c₃(Γ) → K₅` | **encerrada** — `S1-228` DONE; é o claim `C-075` (ver itens 6, 9 e 10) |
| `S_512` com menos dependências beta | `S1-227` DONE |
| buscar `K₄(G₂(q))` / "four cliques…" | `S1-229`–`S1-233` DONE — sem fórmula fechada externa; achada a **colisão de notação** `G₂(q)` |
| métrica **não-`T₅`** para a anomalia mod 7 | `S1-234` DONE — **nenhuma métrica admissível fixada; anomalia mod 7 abandonada como motivação ativa** |
| mapear `c₆`/`W₃` para índices `X_k` antes das órbitas | `S1-237` DONE — contrato `X_k` PASSOU, `termos_admitidos=0` |

---

## Estado atual (2026-07-29)

**Correção de fato:** o parágrafo abaixo dizia "Lab **não inscrito** no loop
autônomo" — isso deixou de ser verdade em **26/jul/2026**, quando o dono
inscreveu `IPR` e `STV` (`_governanca/LABS-INSCRITOS.md`). O lab **está
inscrito**, com prefixo `STV` e script de veredito compartilhado
(`_governanca/ferramentas/veredito.js`). A convivência com o
`SCHEDULER_PESQUISA.md` foi resolvida, não pendente: **o scheduler manda na
agenda; o loop manda no rito de promoção** (pré-registro → revisão adversarial →
confirmação → veredito), e o diretor do loop **não inventa agenda nem desbloqueia
`c₆`/`W₃`**. Contadores do loop começaram em zero — as 178 validações, 7 red
teams e 1 claim promovido são anteriores e não entram neles.
Ciclos do loop até aqui: **1** (`B-001` → `N-001`, encerrado em 29/jul).

### Registro histórico (redigido em 2026-07-26)

Pelo scheduler: **R1** para a base combinatória `K₃/K₄(P_p)` e para a ponte beta
`c₅/T₅`; **R3** para `J(p) = 2u`; `c₆+` e `W₃(p)` em **R0/R1 e bloqueados**;
anomalia mod 7 falhou na métrica `T₅`.

Métricas acumuladas: 16 PDFs fichados · 178 validações exatas pequenas · 7 red
teams formais · 1 claim promovido.

Lab **não inscrito** no loop autônomo (`_governanca/LABS-INSCRITOS.md`, prefixo
sugerido `STV`). Tem `SCHEDULER_PESQUISA.md` próprio, com estados, trilhas e
fila incompatíveis com o modelo de tarefa do loop — inscrever exigiria conciliar
os dois modelos, decisão do dono. A cultura de rigor já existe aqui e é, em
vários aspectos, mais madura que a do loop: red teams nomeados, gates de
bloqueio, e uma retratação assumida que virou regra global do projeto.

## obsidian/labs/sato_tate_vertical_cliques/SCHEDULER_PESQUISA.md

# Scheduler de Pesquisa - Sato-Tate Vertical & Cliques

Autor intelectual da frente: Guilherme Farias Lima.

Status: gerenciamento operacional da pesquisa.

Data de inicio: 2026-06-06.

Regra de escopo: todos os artefatos deste scheduler devem permanecer em `obsidian/labs/sato_tate_vertical_cliques/`, salvo autorizacao explicita.

Fusao 2026-07-19: o lab `c6_paley_modular` foi absorvido como subarvore
`exploratorio_c6/`. Ela **nao** e governada por este scheduler: e material
exploratorio R1-R2 preservado como esta, com retratacoes proprias. Tarefas
deste scheduler que consumirem dados de la devem declarar isso explicitamente
e revalidar sob o protocolo R0-R4. Ver `README.md` e
`teorias/preparacao_c6_w3_bloqueada.md`.

## Objetivo do scheduler

Gerenciar a pesquisa para maximizar extracao de informacao da relacao proposta entre:

- contagens de cliques em grafos de Paley `P_p`;
- momentos verticais de tracos de Frobenius da familia de Legendre;
- somas de caracteres, funcoes hipergeometricas finitas e formas modulares;
- anomalias residuais, em especial a hipotese mod 7.

Este arquivo nao valida claims. Ele controla fila, prioridade, bloqueios, criterios de rigor e proximas entregas.

## Regras de operacao

1. Uma tarefa so entra em `R1+` se tiver hipotese testavel, predicao e criterio de morte.
2. Nenhuma tarefa gera documento final antes de validacao minima e red team.
3. Toda tarefa que produzir resultado tecnico deve atualizar `LOG.md`.
4. Toda formula nova deve ter um caminho de validacao: prova, computacao exata, benchmark ou contraexemplo.
5. Toda comparacao estatistica deve incluir controles do protocolo: shuffle, jitter ou sensibilidade de bins quando aplicavel.
6. Toda alegacao de originalidade deve ser comparada com `referencias/INDEX.md` e fichamentos futuros.

## Estados das tarefas

| Estado | Significado | Saida exigida |
| --- | --- | --- |
| `BACKLOG` | Tarefa identificada, ainda sem execucao | Hipotese ou motivo claro |
| `READY` | Pode iniciar sem nova informacao externa | Entrada, metodo e criterio de sucesso |
| `WIP` | Em execucao | Atualizacao curta no LOG se durar mais de uma sessao |
| `BLOCKED` | Bloqueada por referencia, ferramenta, dado ou decisao | Motivo e proximo desbloqueio |
| `REVIEW` | Resultado precisa de checagem/red team | Perguntas de red team respondidas |
| `DONE` | Entrega concluida sem pendencia imediata | Arquivo, status e limitacao |
| `PIVOT` | Caminho deve mudar | Razao e novo caminho |

## Prioridades

| Prioridade | Uso |
| --- | --- |
| `P0` | Necessario para nao repetir erro ou validar base da frente |
| `P1` | Desbloqueia derivacoes centrais |
| `P2` | Aumenta cobertura, robustez ou estado da arte |
| `P3` | Exploratorio ou especulativo |

## Trilhas paralelas

### T1 - Estado da arte e precedencia

Objetivo: fichar literatura e separar o que ja e conhecido do que e hipotese interna.

Saidas:

- `referencias/FICHAMENTO_ESTADO_DA_ARTE.md`
- lista de formulas conhecidas para `K_3`, `K_4`, generalized Paley e Peisert
- lista de referencias primarias pendentes

Gate de conclusao: cada PDF baixado deve ter definicoes, formulas aplicaveis, normalizacoes e relacao com a frente.

### T2 - Validacao combinatoria pequena

Objetivo: reproduzir contagens diretas de cliques e formulas por character sums para `p == 1 mod 4`.

Saidas:

- `validacoes/validacao_c3_c4_character_sums.py`
- `resultados/validacao_c3_c4_character_sums.txt`

Gate de conclusao: pelo menos 5 primos pequenos com diferenca exata zero por dois caminhos.

### T3 - Ponte Legendre-Frobenius

Objetivo: derivar e validar a igualdade entre somas de cliques e momentos verticais/torcidos.

Saidas:

- `teorias/ponte_legendre_cliques_v1_beta.md`
- `validacoes/validacao_momentos_legendre_c5.py`
- `resultados/validacao_momentos_legendre_c5.txt`

Gate de conclusao: `c_5` ou subexpressao equivalente validada em 5 primos por contagem direta e por tracos `a_v`.

### T4 - Residuo modular e `W_3(p)`

Objetivo: isolar o residuo de `c_6`, comparar com `3F2`/formas modulares e evitar match numerico espurio.

Saidas:

- `teorias/residuo_w3_c6_v1_beta.md`
- `validacoes/validacao_residuo_w3_c6.py`
- `resultados/residuo_w3_c6.csv`

Gate de conclusao: normalizacao explicita, comparacao em multiplos primos, e controle contra constantes escolhidas por proximidade.

### T5 - Red Team da anomalia mod 7

Objetivo: testar se os primos desviantes refletem estrutura aritmetica real ou artefato estatistico/congruencial.

Saidas:

- `red_team/anomalia_mod7_red_team.md`
- `validacoes/red_team_mod7_controles.py`
- `resultados/red_team_mod7_controles.txt`

Gate de conclusao: controles por classes aleatorias, congruencias alternativas e multiplas faixas.

### T6 - Compressao por orbitas hipergeometricas

Objetivo: aplicar a abordagem de orbitas de McCarthy-Springfield para reduzir somas redundantes.

Saidas:

- `teorias/orbitas_3f2_c6_v1_beta.md`
- `validacoes/validacao_orbitas_3f2.py`

Gate de conclusao: reducao reproduzivel do numero de termos sem alterar o valor das somas.

## Sprint inicial

### Sprint 0 - 2026-06-06 a 2026-06-09

| ID | Trilha | Prioridade | Estado | Tarefa | Entrega |
| --- | --- | --- | --- | --- | --- |
| S0-01 | T1 | P0 | DONE | Fichar Dawsey-McCarthy 2020 com foco em `K_3`, `K_4`, `3F2`, normalizacao de caracteres e caso `k=2` | `referencias/FICHAMENTO_ESTADO_DA_ARTE.md` |
| S0-02 | T1 | P0 | DONE | Fichar McCarthy-Springfield 2024 com foco em orbitas e reducao de termos | `referencias/FICHAMENTO_ESTADO_DA_ARTE.md` |
| S0-03 | T2 | P0 | DONE | Criar subpastas `validacoes/` e `resultados/` e validar contagem direta de `c_3`, `c_4` para primos pequenos | `validacoes/validacao_c3_c4_character_sums.py` + `resultados/validacao_c3_c4_character_sums.txt` |
| S0-04 | T2 | P0 | DONE | Implementar formula independente de `K_4(P_p)` a partir da literatura | `validacoes/validacao_c3_c4_character_expansion.py` + `resultados/validacao_c3_c4_character_expansion.txt` |
| S0-05 | T3 | P1 | DONE | Escrever derivacao beta de `a_v` e momentos verticais | `teorias/ponte_legendre_cliques_v1_beta.md` |
| S0-06 | T5 | P1 | DONE | Formalizar hipotese mod 7 com criterio de morte | `red_team/anomalia_mod7_red_team.md` |

### Sprint 1 - 2026-06-10 a 2026-06-16

| ID | Trilha | Prioridade | Estado | Tarefa | Entrega |
| --- | --- | --- | --- | --- | --- |
| S1-01 | T2 | P0 | DONE | Expandir validacao para `c_5` por contagem direta e formula intermediaria | `validacoes/validacao_momentos_legendre_c5.py` + `resultados/validacao_momentos_legendre_c5.txt` |
| S1-02 | T3 | P1 | DONE | Comparar `sum chi(v) a_v^2` com termo de `c_5` | `status_global: PASSOU` em `validacao_momentos_legendre_c5.txt` |
| S1-03 | T1 | P1 | REVIEW | Localizar referencias historicas primarias e precedencia para `c_5/T_5` | `referencias/PRECEDENCIA_C5_T5.md`; Parnami 1982 e Katre-Rajwade 1985/1987 baixados/renderizados; sem precedente direto na leitura visual minima |
| S1-04 | T6 | P2 | DONE | Construir mapa de indices/orbitas `3F2` para `k=2..8` | `teorias/orbitas_3f2_mapa_v1_beta.md` + `resultados/validacao_orbitas_3f2.txt` |
| S1-05 | T3 | P1 | DONE | Formalizar `c_3(Gamma)` como soma de indicadores quadraticos/ciclotomicos e validar contra `T_5` | `teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md` + `resultados/validacao_c3_gamma_ciclotomica.txt` |
| S1-06 | T3 | P1 | DONE | Expandir numericamente os 512 monomios da soma de indicadores de `c_3(Gamma)` | `validacoes/analise_expansao_c3_gamma_monomios.py` + `resultados/analise_expansao_c3_gamma_monomios.txt` |
| S1-07 | T3 | P1 | DONE | Ajustar grupos dos 512 monomios contra `p,u,T5` e localizar assinaturas que carregam `T5` | `validacoes/analise_grupos_monomios_vs_t5.py` + `resultados/analise_grupos_monomios_vs_t5.txt` |
| S1-08 | T3 | P1 | DONE | Validar diretamente o bloco candidato `S_T5 = 15T5 - 42u - 84` | `validacoes/validacao_bloco_t5_assinaturas.py` + `resultados/validacao_bloco_t5_assinaturas.txt` |
| S1-09 | T3 | P1 | DONE | Localizar os 15 monomios individuais que carregam `T5` | `validacoes/analise_monomios_individuais_vs_t5.py` + `resultados/analise_monomios_individuais_vs_t5.txt` |
| S1-10 | T3 | P1 | DONE | Agrupar os 15 monomios `T5` por orbitas de `S_3` em `x,y,z` | `validacoes/analise_orbitas_15_monomios_t5.py` + `resultados/analise_orbitas_15_monomios_t5.txt` |
| S1-11 | T3 | P1 | DONE | Separar o suporte `T5` puro das 4 orbitas e a correcao sem `T5` das tres assinaturas | `validacoes/analise_orbitas_t5_vs_formula.py` + `resultados/analise_orbitas_t5_vs_formula.txt` |
| S1-12 | T3 | P1 | DONE | Listar e agrupar os 21 monomios corretivos sem `T5` por orbitas de `S_3` | `validacoes/analise_orbitas_21_corretivos.py` + `resultados/analise_orbitas_21_corretivos.txt` |
| S1-13 | T3 | P1 | DONE | Reparametrizar a orbita corretiva 3 e isolar o papel das restricoes `chi^2` | `validacoes/validacao_reparam_orbita_corretiva_3.py` + `resultados/validacao_reparam_orbita_corretiva_3.txt` |
| S1-14 | T3 | P1 | DONE | Reparametrizar a orbita corretiva 4 por `y=xv` e separar parte linear em `a_v` da borda | `validacoes/validacao_reparam_orbita_corretiva_4.py` + `resultados/validacao_reparam_orbita_corretiva_4.txt` |
| S1-15 | T3 | P1 | DONE | Reparametrizar a orbita corretiva 5 como transladada da orbita 4 | `validacoes/validacao_reparam_orbita_corretiva_5.py` + `resultados/validacao_reparam_orbita_corretiva_5.txt` |
| S1-16 | T3 | P1 | DONE | Reparametrizar a orbita corretiva 1 por `y=xv,z=xt` e separar parte linear em `a_{1/v}` da borda | `validacoes/validacao_reparam_orbita_corretiva_1.py` + `resultados/validacao_reparam_orbita_corretiva_1.txt` |
| S1-17 | T3 | P1 | DONE | Reparametrizar a orbita corretiva 2 e comparar com a decomposicao da orbita 1 | `validacoes/validacao_reparam_orbita_corretiva_2.py` + `resultados/validacao_reparam_orbita_corretiva_2.txt` |
| S1-18 | T3 | P1 | DONE | Consolidar nota de prova beta das 5 orbitas corretivas e identidades auxiliares pendentes | `teorias/prova_beta_orbitas_corretivas_c3_gamma.md` |
| S1-19 | T3 | P1 | DONE | Validar e isolar a identidade auxiliar `J=2u` como momento linear torcido de Legendre | `teorias/prova_beta_j_2u.md` + `validacoes/validacao_identidade_j_2u.py` + `resultados/validacao_identidade_j_2u.txt` |
| S1-20 | T1/T3 | P1 | DONE | Transcrever seletivamente Katre-Rajwade 1987 para ancorar `u` em Jacobsthal de ordem 4 | `referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md` |
| S1-21 | T3 | P1 | DONE | Comparar `J=2u` com `Phi_2(a;p^2)` em classes de ordem 4 de `F_{p^2}` | `validacoes/validacao_j_vs_phi2_p2.py` + `resultados/validacao_j_vs_phi2_p2.txt` |
| S1-22 | T3 | P1 | DONE | Isolar a combinacao de soma de Jacobi quartica que reproduz `J=2u` | `validacoes/validacao_j_quartic_jacobi.py` + `resultados/validacao_j_quartic_jacobi.txt` + `teorias/prova_beta_j_2u.md` |
| S1-23 | T3 | P1 | DONE | Separar a ponte quartica global `J=S4+conj(S4)` e refutar o caminho linha-a-linha | `validacoes/validacao_ponte_quartica_global_j.py` + `resultados/validacao_ponte_quartica_global_j.txt` + `teorias/prova_beta_j_2u.md` |
| S1-24 | T3 | P1 | DONE | Red team dos caminhos locais para a ponte global: fibra, diagonal e involucao `x -> 1-x` | `validacoes/validacao_red_team_ponte_global_j.py` + `resultados/validacao_red_team_ponte_global_j.txt` |
| S1-25 | T3 | P1 | DONE | Validar a rota Fourier-Gauss para reescrever `J` como soma global `G(chi)^-1 sum chi(t)H(t)H(-t)` | `validacoes/validacao_rota_fourier_ponte_j.py` + `resultados/validacao_rota_fourier_ponte_j.txt` |
| S1-26 | T3 | P1 | DONE | Reduzir `H(t)` por transformada multiplicativa e colapsar a soma em `t` para uma soma unidimensional em caracteres | `validacoes/validacao_reducao_multiplicativa_Ht.py` + `resultados/validacao_reducao_multiplicativa_Ht.txt` |
| S1-27 | T3 | P1 | DONE | Red team da hipotese de suporte esparso quartico na soma unidimensional em `A` | `validacoes/validacao_red_team_soma_A_nao_esparsa.py` + `resultados/validacao_red_team_soma_A_nao_esparsa.txt` |
| S1-28 | T3 | P1 | DONE | Validar a involucao natural `A -> chi A^{-1}` na soma unidimensional e seu limite | `validacoes/validacao_involucao_soma_A.py` + `resultados/validacao_involucao_soma_A.txt` |
| S1-29 | T3 | P1 | DONE | Validar que o grupo gerado por conjugacao `A -> A^{-1}` e involucao `A -> chi A^{-1}` torna as orbitas reais | `validacoes/validacao_grupo_conjugacao_soma_A.py` + `resultados/validacao_grupo_conjugacao_soma_A.txt` |
| S1-30 | T3 | P1 | DONE | Medir o perfil dos valores reais por orbita e refutar formulas apenas por tamanho/excepcionais | `validacoes/validacao_perfil_valores_orbitas_A.py` + `resultados/validacao_perfil_valores_orbitas_A.txt` |
| S1-31 | T3 | P1 | DONE | Validar conjugacao termo a termo `T(A^{-1})=conjugado(T(A))` e reduzir orbitas genericas a `4Re(T(A))` | `validacoes/validacao_conjugacao_termos_A.py` + `resultados/validacao_conjugacao_termos_A.txt` |
| S1-32 | T3 | P1 | DONE | Reduzir `Re(T(A))` a traco real de unidade de fase `U(A)=T(A)/|T(A)|` e refutar raiz da unidade simples | `validacoes/validacao_unidade_fase_ReTA.py` + `resultados/validacao_unidade_fase_ReTA.txt` |
| S1-33 | T3 | P1 | DONE | Decompor `U(A)` como produto normalizado de fases de Gauss/Jacobi | `validacoes/validacao_decomposicao_fase_UA.py` + `resultados/validacao_decomposicao_fase_UA.txt` |
| S1-34 | T3 | P1 | DONE | Simplificar `U(A)` para uma expressao apenas em somas de Gauss usando `J(C,D)=G(C)G(D)/G(CD)` | `validacoes/validacao_simplificacao_UA_por_gauss.py` + `resultados/validacao_simplificacao_UA_por_gauss.txt` |
| S1-35 | T3 | P1 | DONE | Reduzir `U(A)` por reflexao de Gauss ao cubo do par misto `M(A)=gamma(A^{-1})gamma(chi A)` e red-teamar Hasse-Davenport direto | `validacoes/validacao_reflexao_gauss_mixed_pair_UA.py` + `resultados/validacao_reflexao_gauss_mixed_pair_UA.txt` |
| S1-36 | T3 | P1 | DONE | Medir orbitas do par misto e refutar formulas por tamanho, ordem de `A`, ordem de `A^2` ou classe quartica isolada | `validacoes/validacao_orbitas_par_misto_MA.py` + `resultados/validacao_orbitas_par_misto_MA.txt` |
| S1-37 | T3 | P1 | DONE | Parametrizar a soma orbital de `V(A)` como cosseno da fase mista cubica e red-teamar fases isoladas | `validacoes/validacao_parametrizacao_trig_orbital_VA.py` + `resultados/validacao_parametrizacao_trig_orbital_VA.txt` |
| S1-38 | T3 | P1 | DONE | Validar a decomposicao global `J=T(1)+T(chi)+p^(3/2)/(p-1)gamma(chi)sum V(A)` e a parte excepcional `-2/(p-1)` | `validacoes/validacao_momento_cubico_global_VA.py` + `resultados/validacao_momento_cubico_global_VA.txt` |
| S1-39 | T3 | P1 | DONE | Isolar e validar o sublema excepcional `T(1)=T(chi)=-1/(p-1)` por fatores `G(1)`, `J(chi,chi)` e `J(1,chi)` | `validacoes/validacao_sublema_excepcionais_T1_Tchi.py` + `resultados/validacao_sublema_excepcionais_T1_Tchi.txt` |
| S1-40 | T3 | P1 | DONE | Expandir `sum_A V(A)` por ortogonalidade multiplicativa e obter a restricao `x1x2x3=-y1y2y3` | `validacoes/validacao_expansao_ortogonal_sumVA.py` + `resultados/validacao_expansao_ortogonal_sumVA.txt` |
| S1-41 | T3 | P1 | DONE | Reduzir a soma restrita `x1x2x3=-y1y2y3` por `y_i=-x_i t_i` para uma soma torica dupla de Legendre | `validacoes/validacao_reducao_torica_sumVA.py` + `resultados/validacao_reducao_torica_sumVA.txt` |
| S1-42 | T3 | P1 | DONE | Identificar a soma torica `Q(p)` como soma afim `sum chi(a(1-a)b(1-b)(ab-1))` e como momento torcido de Legendre `-sum chi(v(v-1))a_v=2u` | `validacoes/validacao_Qp_superficie_legendre.py` + `resultados/validacao_Qp_superficie_legendre.txt` |
| S1-43 | T3 | P1 | DONE | Red team formal da cadeia `sum_A V(A) -> Q(p) -> J(p)`, auditando sinais, dominios e termos excepcionais | `red_team/red_team_cadeia_sumV_Qp_J.md` |
| S1-44 | T3/T1 | P1 | DONE | Validar a normalizacao quartica `J(rho,rho)=A+Bi`, `A^2+B^2=p`, `A == -1 mod 4`, e registrar limite de OCR historico | `validacoes/validacao_normalizacao_jacobi_quartica_A_mod4.py` + `resultados/validacao_normalizacao_jacobi_quartica_A_mod4.txt` |
| S1-45 | T3 | P1 | DONE | Redigir a prova formal beta de `J(p)=2u` a partir de `J=2Re(J(rho,rho)^2)` e da normalizacao `A == -1 mod 4` | `teorias/prova_formal_beta_j_2u_v1.md` |
| S1-46 | T3 | P1 | REVIEW | Isolar o sublema global como avaliacao Selberg/Dixon finita `S(chi,chi,chi)=J(rho,rho)^2+J(rho^-1,rho^-1)^2` e validar a forma candidata | `teorias/prova_beta_lema_global_selberg_dixon_j_v1.md` + `validacoes/validacao_sublema_selberg_dixon_j.py` + `resultados/validacao_sublema_selberg_dixon_j.txt` |
| S1-47 | T1/T3 | P1 | DONE | Red-teamar se a Selberg sum total de Evans/Patterson prova diretamente o lema global de `J` | `referencias/AUDITORIA_SELBERG_DIXON_LEMA_J.md` + `validacoes/red_team_selberg_split_vs_full.py` + `resultados/red_team_selberg_split_vs_full.txt` |
| S1-48 | T3 | P1 | DONE | Provar condicionalmente a passagem Selberg total -> locus split -> `J=2Re(Jrho^2)` e validar a decomposicao split/irredutivel | `teorias/prova_beta_split_selberg_j_v1.md` superada; elo promovido a R3 em S1-63 |
| S1-49 | T3 | P1 | REVIEW | Reduzir a Selberg total a soma explicita `sum_AB chi(AB)rho^-1((B-A-1)^2-4A)` e validar contra `J(rho^-1,rho^-1)^2` | `teorias/prova_beta_avaliacao_total_selberg_j_v1.md` + `validacoes/validacao_reducao_total_selberg_por_ab.py` + `resultados/validacao_reducao_total_selberg_por_ab.txt` |
| S1-50 | T3 | P1 | REVIEW | Reduzir a soma `A,B` por fibras de discriminante e red-teamar se `N_D` depende apenas de `chi(D)` | `teorias/prova_beta_fibras_discriminante_selberg_j_v1.md` + `validacoes/validacao_fibras_discriminante_selberg_ab.py` + `resultados/validacao_fibras_discriminante_selberg_ab.txt` |
| S1-51 | T3 | P1 | REVIEW | Avaliar `N_D=sum_u chi((u^2-D)((u+2)^2-D))` como traco de Legendre torcido e validar a soma transformada contra `J(rho^-1,rho^-1)^2` | `teorias/prova_beta_ND_legendre_v1.md` + `validacoes/validacao_ND_legendre_transform.py` + `resultados/validacao_ND_legendre_transform.txt` |
| S1-52 | T3 | P1 | REVIEW | Expandir a identidade transformada e isolar o sublema Dixon/Jacobi `U=B(-1)(J(B,B)^2+1)` | `teorias/prova_beta_identidade_transformada_dixon_jacobi_v1.md` + `validacoes/validacao_identidade_transformada_dixon_jacobi.py` + `resultados/validacao_identidade_transformada_dixon_jacobi.txt` |
| S1-53 | T3 | P1 | REVIEW | Reparametrizar o sublema `U` como soma Appell `sum_xy B(x)chi(1-x)B(y)chi(1-y)B(1-xy)` | `teorias/prova_beta_reparam_appell_sublema_U_v1.md` + `validacoes/validacao_reparam_appell_sublema_U.py` + `resultados/validacao_reparam_appell_sublema_U.txt` |
| S1-54 | T3/T1 | P1 | REVIEW | Identificar a soma Appell como momento ponderado de `2F1(rho,rho^-1;rho)` de Greene usando Fuselier 2007 | `teorias/prova_beta_appell_para_greene_2f1_v1.md` + `validacoes/validacao_appell_para_greene_2f1.py` + `resultados/validacao_appell_para_greene_2f1.txt` |
| S1-55 | T3/T1 | P1 | PIVOT | Interpretacao v1 `U=p^2 3F2(chi,chi,chi;epsilon,B|1)` invalidada: (3.6) foi transcrita com `C*bar(E)` em vez de `bar(C)*E` | Artefatos v1 preservados com aviso; nao reutilizar os quintuplos v1 |
| S1-56 | T3/T1 | P1 | PIVOT | Auditoria de Greene 4.37 executada sobre o quintuplo v1 incorreto | A transcricao de 4.37 permanece valida; a conclusao orbital nao se aplica ao `U` corrigido |
| S1-57 | T3/T1 | P1 | DONE | Corrigir (3.6), identificar `U=p^2 3F2(chi,chi,epsilon;epsilon,B|1)` e provar por Greene (3.8), (3.18), 4.9 e Jacobi | `teorias/prova_3f2_sublema_U_v2.md` + validacao v2 em 15 primos |
| S1-58 | T3/T1 | P1 | DONE | Auditar independentemente o `3F2` pela Definicao 3.10 no anel ciclotomico, sem usar (3.6), (3.8) ou 4.9 | `teorias/auditoria_independente_definicao_3_10_U_v1.md` + `validacoes/auditoria_definicao_3_10_U.py` + `resultados/auditoria_definicao_3_10_U.txt`; 8/8 primos, quatro controles exatos por escala |
| S1-59 | T3 | P1 | DONE | Auditar termo a termo `Se=-1+B(-1)U` e combinar com o sublema R3 | `teorias/prova_identidade_transformada_para_U_v1.md` + `validacoes/auditoria_identidade_transformada_para_U.py` + `resultados/auditoria_identidade_transformada_para_U.txt`; zero falhas por `lambda` em 15 primos |
| S1-60 | T3 | P1 | DONE | Provar `N_D -> Se` por decomposicao quadratica, 2-isogenia e transformacoes de Legendre, com singulares separados | `teorias/prova_ND_para_identidade_transformada_v1.md` + `validacoes/auditoria_ND_para_identidade_transformada.py` + `resultados/auditoria_ND_para_identidade_transformada.txt`; zero falhas por `D` em 13 primos |
| S1-61 | T3 | P1 | DONE | Auditar exaustivamente a bijecao `(A,B)<->(D,u)` e a preservacao de `chi(AB)` | `teorias/prova_fibras_discriminante_AB_v1.md` + `validacoes/auditoria_fibras_discriminante_AB.py` + `resultados/auditoria_fibras_discriminante_AB.txt`; todos os `p^2` pares em 13 primos |
| S1-62 | T3 | P1 | DONE | Auditar ponto a ponto a reducao da soma de Selberg total para a soma em coordenadas `(A,B)`, incluindo `D=0` | `teorias/prova_selberg_total_para_AB_v1.md` + auditoria exaustiva em todos os `p^2` pares para 14 primos; zero falhas |
| S1-63 | T3 | P1 | DONE | Auditar e promover a R3 a passagem split/irredutivel `J_ordered = 2 Se_split = 2 Re(Se_full)`, com cobertura 2:1 fibra a fibra e imaginaridade termo a termo do locus irredutivel | `teorias/prova_split_irred_selberg_j_v1.md` + `teorias/auditoria_split_irred_selberg_j_v1.md` + `validacoes/auditoria_split_irred_selberg_j.py` + `resultados/auditoria_split_irred_selberg_j.txt`; 21/21 primos, zero falhas |
| S1-64 | T3 | P1 | DONE | Consolidar a composicao ponta a ponta `J(p)=2u` pelos seis elos R3 e provar internamente o lema de paridade `Jrho == chi(2) mod 2Z[i]` | `teorias/prova_composicao_j_2u_v1.md` + `validacoes/validacao_composicao_j_2u_end_to_end.py` + `resultados/validacao_composicao_j_2u_end_to_end.txt`; 44/44 primos `p<500`; `J=2u` promovida a R3 |
| S1-65 | T3 | P1 | DONE | Fechar as identidades auxiliares das 5 orbitas corretivas: Lema 0 (soma quadratica), momentos lineares `sum a_v=-2`, `sum chi(v)a_v=-2`, `sum chi(v(v-1))a_v=-2u`, bordas `-2`, e involucao afim `orbita_2=orbita_1` | `teorias/prova_momentos_lineares_av_v1.md` + `validacoes/auditoria_momentos_lineares_av.py` + `resultados/auditoria_momentos_lineares_av.txt`; Lema 0 exaustivo em 6 primos, lemas em 20 primos, involucao termo a termo em 5 primos |
| S1-66 | T3 | P1 | DONE | Orbitas do bloco `15T5` sob o grupo afim `G = S3 x {id, t->1-t}`: colapso 4->3 orbitas; descoberta de que CADA monomio vale `T5(p)`; prova formal para as orbitas G1/G2 (9 monomios) via desacoplamento `(sum f)^2 - sum f^2` e twist `a_{1/v}=chi(v)a_v` | `teorias/prova_monomios_t5_g1_g2_v1.md` + `validacoes/validacao_grupo_afim_15_monomios_t5.py` + `validacoes/auditoria_monomios_t5_g1_g2.py` + resultados; 15/15=T5 numerico em 8 primos; 9/15 provados |
| S1-67 | T3 | P1 | DONE | Provar a orbita G3 do bloco `T5` por soma quartica e fibracao de cross-ratio, fechando os 6 monomios restantes e o bloco `15T5` | `teorias/prova_monomios_t5_g3_v1.md` + `validacoes/auditoria_monomios_t5_g3.py` + `resultados/auditoria_monomios_t5_g3.txt`; 11/11 primos, todos os pares `(y,z)`, fibras e soma tripla direta; bloco `15T5` fechado em R3 |
| S1-68 | T3 | P1 | DONE | Formalizar a contabilidade das 21 orbitas corretivas sem `T5`, preservando as bordas `chi(f)^2` e promovendo `soma_21_corretivos = -84 - 42u` a R3 | `teorias/prova_orbitas_corretivas_21_v1.md` + `validacoes/auditoria_contabilidade_21_corretivos.py` + `resultados/auditoria_contabilidade_21_corretivos.txt`; 11/11 primos, orbitas S3, decomposicoes e soma direta dos masks |
| S1-69 | T3 | P1 | DONE | Consolidar a prova `S_T5 = 15T5 - 42u - 84` nas 36 masks centrais das assinaturas `(4,3)`, `(5,2)`, `(6,2)` | `teorias/prova_ST5_36_monomios_v1.md` + `validacoes/auditoria_ST5_36_monomios.py` + `resultados/auditoria_ST5_36_monomios.txt`; 15/15 primos, particao 15+21, subtotais e soma direta agregada |
| S1-70 | T3 | P1 | DONE | Mapear o complemento das 512 masks por assinatura e maquina candidata, verificando ausencia de `T5` fora das 36 masks centrais | `teorias/mapa_complemento_512_masks_v1_beta.md` + `validacoes/mapa_maquinas_complemento_512.py` + `resultados/mapa_maquinas_complemento_512.txt`; 476 masks complementares, zero `T5` fora do bloco central, 52 masks de maior risco priorizadas |
| S1-71 | T3 | P1 | DONE | Refinar por orbitas `S_3` as 52 masks de maior risco no complemento, confirmando formulas por orbita e ausencia de `T5` | `teorias/refino_orbitas_risco_complemento_v1_beta.md` + `validacoes/refino_orbitas_risco_complemento.py` + `resultados/refino_orbitas_risco_complemento.txt`; 12 orbitas, zero ajustes falhos, zero orbitas com `T5`; alvo formal minimo: mask 511 = `2u(p-4)` |
| S1-72 | T3 | P1 | DONE | Provar a orbita unica `(6,3)`/mask `511` por soma quartica em `z` e fibras de cross-ratio, promovendo `S_511=2u(p-4)` a R3 | `teorias/prova_mask511_completa_v1.md` + `validacoes/auditoria_mask511_completa.py` + `resultados/auditoria_mask511_completa.txt`; 14/14 primos, soma direta, identidade quartica ponto a ponto, fibras e decomposicao final |
| S1-73 | T3 | P1 | DONE | Provar as duas orbitas `(5,3)` reps `479` e `495` no dominio restrito `D`, separando soma completa e borda nao selecionada | `teorias/prova_orbitas_5_3_479_495_v1.md` + `validacoes/auditoria_orbitas_5_3_479_495.py` + `resultados/auditoria_orbitas_5_3_479_495.txt`; 14/14 primos, reps `-4-2u`, orbitas `-12-6u`, involucao 479->495 sem falhas |
| S1-74 | T3 | P1 | DONE | Provar o bloco `p-7` das orbitas `(4,2)`: O01, O02, O05, O06 e O07 | `teorias/prova_orbitas_4_2_bloco_p7_v1.md` + `validacoes/auditoria_orbitas_4_2_bloco_p7.py` + `resultados/auditoria_orbitas_4_2_bloco_p7.txt`; 14/14 primos, reps-base com componentes `[-2,-2,p-3]`, orbitas `6p-42` ou `3p-21` |
| S1-75 | T3 | P1 | DONE | Provar as orbitas `(4,2)` polinomiais restantes O03 e O09 por componentes bidimensionais | `teorias/prova_orbitas_4_2_polinomiais_restantes_v1.md` + `validacoes/auditoria_orbitas_4_2_polinomiais_restantes.py` + `resultados/auditoria_orbitas_4_2_polinomiais_restantes.txt`; 14/14 primos, O03=`12p-48`, O09=`9p-27` |
| S1-76 | T3 | P1 | DONE | Provar as orbitas `(4,2)` restantes com termo `u`: O04/O08 | `teorias/prova_orbitas_4_2_u_restantes_v1.md` + `validacoes/auditoria_orbitas_4_2_u_restantes.py` + `resultados/auditoria_orbitas_4_2_u_restantes.txt`; 14/14 primos, reps `[-2,-2u,-2]`, orbitas `-24-12u` |
| S1-77 | T3 | P1 | DONE | Consolidar as 12 orbitas de maior risco `((4,2),(5,3),(6,3))` em uma prova agregada R3 | `teorias/prova_agregada_12_orbitas_risco_v1.md` + `validacoes/auditoria_agregada_12_orbitas_risco.py` + `resultados/auditoria_agregada_12_orbitas_risco.txt`; 52 masks unicas, soma `45p-315+2up-44u`, 14/14 primos |
| S1-78 | T3 | P1 | DONE | Refinar por orbitas `S_3` a classe `triangulo_de_diferencas_com_bordas` | `teorias/refino_orbitas_triangulo_bordas_v1_beta.md` + `validacoes/refino_orbitas_triangulo_bordas.py` + `resultados/refino_orbitas_triangulo_bordas.txt`; 42 masks, 13 orbitas, zero ajustes falhos, zero `T5` |
| S1-79 | T3 | P1 | DONE | Provar as orbitas unitarias do refino `triangulo_de_diferencas_com_bordas`: O01, O10 e O13 | `teorias/prova_orbitas_unitarias_triangulo_bordas_v1.md` + `validacoes/auditoria_orbitas_unitarias_triangulo_bordas.py` + `resultados/auditoria_orbitas_unitarias_triangulo_bordas.txt`; 14/14 primos, reps `448=-6`, `469=490=2u(p-4)` |
| S1-80 | T3 | P1 | DONE | Provar as quatro orbitas `-12-6u` do refino `triangulo_de_diferencas_com_bordas`: O05, O08, O11 e O12 | `teorias/prova_orbitas_menos12_menos6u_triangulo_bordas_v1.md` + `validacoes/auditoria_orbitas_menos12_menos6u_triangulo_bordas.py` + `resultados/auditoria_orbitas_menos12_menos6u_triangulo_bordas.txt`; 14/14 primos, reps `453/458/470/474=-4-2u`, orbitas `-12-6u` |
| S1-81 | T3 | P1 | DONE | Provar as seis orbitas polinomiais restantes do refino `triangulo_de_diferencas_com_bordas`: O02/O03/O04 e O06/O07/O09 | `teorias/prova_orbitas_polinomiais_triangulo_bordas_v1.md` + `validacoes/auditoria_orbitas_polinomiais_triangulo_bordas.py` + `resultados/auditoria_orbitas_polinomiais_triangulo_bordas.txt`; 14/14 primos, reps `449/450/451=2p-8`, reps `454/455/459=p-7`, orbitas `6p-24` e `6p-42` |
| S1-82 | T3 | P1 | DONE | Consolidar as 13 orbitas da classe `triangulo_de_diferencas_com_bordas` em prova agregada R3 | `teorias/prova_agregada_triangulo_bordas_v1.md` + `validacoes/auditoria_agregada_triangulo_bordas.py` + `resultados/auditoria_agregada_triangulo_bordas.txt`; 42 masks unicos, soma `36p-252+4u(p-10)`, 14/14 primos |
| S1-83 | T3 | P1 | DONE | Atualizar o mapa complementar dos 512 masks incorporando os blocos R3 central, risco 52 e triangulo com bordas | `teorias/mapa_complemento_512_masks_v2_beta.md` + `validacoes/auditoria_mapa_complemento_512_v2.py` + `resultados/auditoria_mapa_complemento_512_v2.txt`; 130 masks R3 unicos, saldo 382, soma direta `15T5+81p-651+6up-126u`, 14/14 primos |
| S1-84 | T3 | P1 | DONE | Refinar por orbitas `S_3` o bloco L0 nas assinaturas `(2,1)` e `(3,1)` | `teorias/refino_l0_assinaturas_21_31_v1_beta.md` + `validacoes/refino_l0_assinaturas_21_31.py` + `resultados/refino_l0_assinaturas_21_31.txt`; 105 masks, 21 orbitas, zero ajustes falhos, zero `T5`; O03 isolada como anomalia estrutural `-6p^2+42p-72` |
| S1-85 | T3 | P1 | DONE | Provar as tres orbitas constantes `-18` do refino L0: O12, O16 e O19 | `teorias/prova_orbitas_constantes_l0_v1.md` + `validacoes/auditoria_orbitas_constantes_l0.py` + `resultados/auditoria_orbitas_constantes_l0.txt`; 14/14 primos, reps `90/101/112=-6`, componentes `[-2,-2,-2]`, orbitas `-18` |
| S1-86 | T3 | P1 | DONE | Provar as quatro orbitas `6p-42` do refino L0: O07, O09, O14 e O15 | `teorias/prova_orbitas_6p42_l0_v1.md` + `validacoes/auditoria_orbitas_6p42_l0.py` + `resultados/auditoria_orbitas_6p42_l0.txt`; 14/14 primos, reps `81/83/98/99=p-7`, componentes `[p-3,-2,-2]` ou `[-2,p-3,-2]`, orbitas `6p-42` |
| S1-87 | T3 | P1 | DONE | Provar as quatro orbitas `6p-24` do refino L0: O02, O05, O10 e O18 | `teorias/prova_orbitas_6p24_l0_v1.md` + `validacoes/auditoria_orbitas_6p24_l0.py` + `resultados/auditoria_orbitas_6p24_l0.txt`; 14/14 primos, reps `69/74/85/106=2p-8`, orbitas `6p-24` |
| S1-88 | T3 | P1 | DONE | Provar as nove orbitas `12p-48` do refino L0: O01/O04/O06/O08/O11/O13/O17/O20/O21 | `teorias/prova_orbitas_12p48_l0_v1.md` + `validacoes/auditoria_orbitas_12p48_l0.py` + `resultados/auditoria_orbitas_12p48_l0.txt`; 14/14 primos, 9 reps `=2p-8`, orbitas `12p-48` |
| S1-89 | T3 | P1 | DONE | Provar a orbita quadratica O03 do refino L0 `(2,1)` | `teorias/prova_orbita_quadratica_l0_o03_v1.md` + `validacoes/auditoria_orbita_quadratica_l0_o03.py` + `resultados/auditoria_orbita_quadratica_l0_o03.txt`; 14/14 primos, rep `70=-(p-3)(p-4)`, orbita `-6p^2+42p-72`, controle por diferenca passou |
| S1-90 | T3 | P1 | DONE | Consolidar as 21 orbitas do refino L0 `(2,1)/(3,1)` em prova agregada R3 | `teorias/prova_agregada_l0_21_31_v1.md` + `validacoes/auditoria_agregada_l0_21_31.py` + `resultados/auditoria_agregada_l0_21_31.txt`; 105 masks unicos, subtotais `(2,1)=-6p^2+102p-366`, `(3,1)=96p-456`, total `-6p^2+198p-822`, 14/14 primos |
| S1-91 | T3 | P1 | DONE | Atualizar o mapa de cobertura global incorporando o bloco L0 `(2,1)/(3,1)` de 105 masks R3 | `teorias/mapa_complemento_512_masks_v3_beta.md` + `validacoes/auditoria_mapa_complemento_512_v3.py` + `resultados/auditoria_mapa_complemento_512_v3.txt`; 235 masks R3 unicos, saldo 277, soma direta `15T5-6p^2+279p-1473+6up-126u`, 14/14 primos |
| S1-92 | T3 | P1 | DONE | Refinar por orbitas `S_3` o bloco L0 pendente de assinatura `(4,1)` | `teorias/refino_l0_assinatura_41_v1_beta.md` + `validacoes/refino_l0_assinatura_41.py` + `resultados/refino_l0_assinatura_41.txt`; 45 masks, 9 orbitas, zero ajustes falhos, zero `T5`; agregado experimental `6up+30p-60u-246` |
| S1-93 | T3 | P1 | DONE | Provar a orbita O01 do refino `(4,1)`, representante `79=x(x-1)y(y-1)(x-y)` | `teorias/prova_orbita_41_o01_v1.md` + `validacoes/auditoria_orbita_41_o01.py` + `resultados/auditoria_orbita_41_o01.txt`; orbita `[79,179,316]`, cada representante `2u(p-4)`, soma orbital `6u(p-4)`, 14/14 primos |
| S1-94 | T3 | P1 | DONE | Provar as tres orbitas `(4,1)` com formula `-24-12u`: O03, O04 e O06 | `teorias/prova_orbitas_41_menos24_menos12u_v1.md` + `validacoes/auditoria_orbitas_41_menos24_menos12u.py` + `resultados/auditoria_orbitas_41_menos24_menos12u.txt`; reps `91/103/115=-4-2u`, orbitas `-24-12u`, 14/14 primos |
| S1-95 | T3 | P1 | DONE | Provar as cinco orbitas lineares restantes de `(4,1)` | `teorias/prova_orbitas_41_lineares_v1.md` + `validacoes/auditoria_orbitas_41_lineares.py` + `resultados/auditoria_orbitas_41_lineares.txt`; O02/O05/O08 `=6p-42`, O07/O09 `=6p-24`, 14/14 primos |
| S1-96 | T3 | P1 | DONE | Consolidar as 9 orbitas do bloco `(4,1)` em prova agregada R3 | `teorias/prova_agregada_41_v1.md` + `validacoes/auditoria_agregada_41.py` + `resultados/auditoria_agregada_41.txt`; 45 masks unicos, formula `6up+30p-60u-246`, 14/14 primos |
| S1-97 | T3 | P1 | DONE | Atualizar o mapa global de cobertura incorporando o bloco `(4,1)` de 45 masks R3 | `teorias/mapa_complemento_512_masks_v4_beta.md` + `validacoes/auditoria_mapa_complemento_512_v4.py` + `resultados/auditoria_mapa_complemento_512_v4.txt`; 280 masks R3 unicos, saldo 232, formula `15T5-6p^2+309p-1719+12up-186u`, 14/14 primos |
| S1-98 | T3 | P1 | DONE | Refinar por orbitas `S_3` a assinatura pendente `(3,2)` | `teorias/refino_assinatura_32_v1_beta.md` + `validacoes/refino_assinatura_32.py` + `resultados/refino_assinatura_32.txt`; 60 masks, 12 orbitas, zero ajustes falhos, zero `T5`, agregado experimental `60p-396-24u` |
| S1-99 | T3 | P1 | DONE | Provar O03/O04 da assinatura `(3,2)`, representantes `205/206`, formula orbital `-24-12u` | `teorias/prova_orbitas_32_menos24_menos12u_v1.md` + `validacoes/auditoria_orbitas_32_menos24_menos12u.py` + `resultados/auditoria_orbitas_32_menos24_menos12u.txt`; reps `205/206=-4-2u`, orbitas `-24-12u`, 14/14 primos |
| S1-100 | T3 | P1 | DONE | Provar as seis orbitas `(3,2)` com formula `6p-42`: O01/O02/O07/O08/O09/O12 | `teorias/prova_orbitas_32_6p42_v1.md` + `validacoes/auditoria_orbitas_32_6p42.py` + `resultados/auditoria_orbitas_32_6p42.txt`; reps `199/203/217/218/220/236=p-7`, orbitas `6p-42`, 14/14 primos |
| S1-101 | T3 | P1 | DONE | Provar as orbitas pequenas `(3,2)`: O05/O11 `3p-21` e O06/O10 `9p-27` | `teorias/prova_orbitas_32_pequenas_v1.md` + `validacoes/auditoria_orbitas_32_pequenas.py` + `resultados/auditoria_orbitas_32_pequenas.txt`; reps `213/234=p-7`, reps `214/233=3p-9`, 14/14 primos |
| S1-102 | T3 | P1 | DONE | Consolidar as 12 orbitas do bloco `(3,2)` em prova agregada R3 | `teorias/prova_agregada_32_v1.md` + `validacoes/auditoria_agregada_32.py` + `resultados/auditoria_agregada_32.txt`; 60 masks unicos, formula `60p-396-24u`, 14/14 primos |
| S1-103 | T3 | P1 | DONE | Atualizar o mapa global de cobertura incorporando o bloco `(3,2)` de 60 masks R3 | `teorias/mapa_complemento_512_masks_v5_beta.md` + `validacoes/auditoria_mapa_complemento_512_v5.py` + `resultados/auditoria_mapa_complemento_512_v5.txt`; 340 masks R3 unicos, saldo 172, formula `15T5-6p^2+369p-2115+12up-210u`, 14/14 primos |
| S1-104 | T3 | P1 | DONE | Refinar por orbitas `S_3` a assinatura pendente `(2,2)` | `teorias/refino_assinatura_22_v1_beta.md` + `validacoes/refino_assinatura_22.py` + `resultados/refino_assinatura_22.txt`; 45 masks, 9 orbitas, zero ajustes falhos, zero `T5`, agregado experimental `-6p^2+105p-369` |
| S1-105 | T3 | P1 | DONE | Provar as orbitas quadraticas `(2,2)` O07/O09 | `teorias/prova_orbitas_22_quadraticas_v1.md` + `validacoes/auditoria_orbitas_22_quadraticas.py` + `resultados/auditoria_orbitas_22_quadraticas.txt`; reps `212/232=-(p-3)(p-4)`, orbitas `-3p^2+21p-36`, 14/14 primos |
| S1-106 | T3 | P1 | DONE | Provar as orbitas `(2,2)` lineares `12p-48`: O02/O05/O08 | `teorias/prova_orbitas_22_12p48_v1.md` + `validacoes/auditoria_orbitas_22_12p48.py` + `resultados/auditoria_orbitas_22_12p48.txt`; reps `197/202/216=2p-8`, orbitas `12p-48`, 14/14 primos |
| S1-107 | T3 | P1 | DONE | Provar as orbitas lineares finais `(2,2)`: O03/O04/O06 `6p-42` e O01 `9p-27` | `teorias/prova_orbitas_22_lineares_finais_v1.md` + `validacoes/auditoria_orbitas_22_lineares_finais.py` + `resultados/auditoria_orbitas_22_lineares_finais.txt`; rep `195=3p-9`, reps `198/201/204=p-7`, 14/14 primos |
| S1-108 | T3 | P1 | DONE | Consolidar as 9 orbitas do bloco `(2,2)` em prova agregada R3 | `teorias/prova_agregada_22_v1.md` + `validacoes/auditoria_agregada_22.py` + `resultados/auditoria_agregada_22.txt`; 45 masks unicos, formula `-6p^2+105p-369`, 14/14 primos |
| S1-109 | T3 | P1 | DONE | Atualizar o mapa global de cobertura incorporando o bloco `(2,2)` de 45 masks R3 | `teorias/mapa_complemento_512_masks_v6_beta.md` + `validacoes/auditoria_mapa_complemento_512_v6.py` + `resultados/auditoria_mapa_complemento_512_v6.txt`; 385 masks R3 unicos, saldo 127, formula `15T5-12p^2+474p-2484+12up-210u`, 14/14 primos |
| S1-110 | T3 | P1 | DONE | Refinar por orbitas `S_3` a assinatura pendente `(3,0)` | `teorias/refino_assinatura_30_v1_beta.md` + `validacoes/refino_assinatura_30.py` + `resultados/refino_assinatura_30.txt`; 20 masks, 6 orbitas, zero ajustes falhos, zero `T5`, agregado experimental `36p-156` |
| S1-111 | T3 | P1 | DONE | Provar as orbitas `(3,0)` `12p-48`: O01/O02 | `teorias/prova_orbitas_30_12p48_v1.md` + `validacoes/auditoria_orbitas_30_12p48.py` + `resultados/auditoria_orbitas_30_12p48.txt`; reps `7/11=2p-8`, orbitas `12p-48`, 14/14 primos |
| S1-112 | T3 | P1 | DONE | Provar as orbitas pequenas `(3,0)`: O03/O06 `3p-9` e O04/O05 `3p-21` | `teorias/prova_orbitas_30_pequenas_v1.md` + `validacoes/auditoria_orbitas_30_pequenas.py` + `resultados/auditoria_orbitas_30_pequenas.txt`; reps `21/42=3p-9`, reps `22/26=p-7`, 14/14 primos |
| S1-113 | T3 | P1 | DONE | Consolidar as 6 orbitas do bloco `(3,0)` em prova agregada R3 | `teorias/prova_agregada_30_v1.md` + `validacoes/auditoria_agregada_30.py` + `resultados/auditoria_agregada_30.txt`; 20 masks unicos, formula `36p-156`, 14/14 primos |
| S1-114 | T3 | P1 | DONE | Atualizar o mapa global de cobertura incorporando o bloco `(3,0)` de 20 masks R3 | `teorias/mapa_complemento_512_masks_v7_beta.md` + `validacoes/auditoria_mapa_complemento_512_v7.py` + `resultados/auditoria_mapa_complemento_512_v7.txt`; 405 masks R3 unicos, saldo 107, formula `15T5-12p^2+510p-2640+12up-210u`, 14/14 primos |
| S1-115 | T3 | P1 | DONE | Refinar por orbitas `S_3` a assinatura pendente `(1,1)` | `teorias/refino_assinatura_11_v1_beta.md` + `validacoes/refino_assinatura_11.py` + `resultados/refino_assinatura_11.txt`; 18 masks, 4 orbitas, classes `{'quadratica': 2, 'linear_p': 2}`, zero ajustes falhos, zero `T5`, agregado experimental `-12p^2+96p-192` |
| S1-116 | T3 | P1 | DONE | Provar as orbitas quadraticas `(1,1)` O01/O02 | `teorias/prova_orbitas_11_quadraticas_v1.md` + `validacoes/auditoria_orbitas_11_quadraticas.py` + `resultados/auditoria_orbitas_11_quadraticas.txt`; reps `65/66=-(p-3)(p-4)`, orbitas `-6p^2+42p-72`, 14/14 primos |
| S1-117 | T3 | P1 | DONE | Provar as orbitas lineares `(1,1)` O03/O04 | `teorias/prova_orbitas_11_lineares_v1.md` + `validacoes/auditoria_orbitas_11_lineares.py` + `resultados/auditoria_orbitas_11_lineares.txt`; reps `80/96=2p-8`, orbitas `6p-24`, 14/14 primos |
| S1-118 | T3 | P1 | DONE | Consolidar as 4 orbitas do bloco `(1,1)` em prova agregada R3 | `teorias/prova_agregada_11_v1.md` + `validacoes/auditoria_agregada_11.py` + `resultados/auditoria_agregada_11.txt`; 18 masks unicos, formula `-12p^2+96p-192`, 14/14 primos |
| S1-119 | T3 | P1 | DONE | Atualizar o mapa global de cobertura incorporando o bloco `(1,1)` de 18 masks R3 | `teorias/mapa_complemento_512_masks_v8_beta.md` + `validacoes/auditoria_mapa_complemento_512_v8.py` + `resultados/auditoria_mapa_complemento_512_v8.txt`; 423 masks R3 unicos, saldo 89, formula `15T5-24p^2+606p-2832+12up-210u`, 14/14 primos |
| S1-120 | T3 | P1 | DONE | Refinar por orbitas `S_3` a assinatura pendente `(1,2)` | `teorias/refino_assinatura_12_v1_beta.md` + `validacoes/refino_assinatura_12.py` + `resultados/refino_assinatura_12.txt`; 18 masks, 4 orbitas, todas `linear_p`, zero ajustes falhos, zero `u`, zero `T5`, agregado experimental `30p-138` |
| S1-121 | T3 | P1 | DONE | Provar as orbitas `(1,2)` O03/O04 com formula `12p-48` | `teorias/prova_orbitas_12_12p48_v1.md` + `validacoes/auditoria_orbitas_12_12p48.py` + `resultados/auditoria_orbitas_12_12p48.txt`; reps `196/200=2p-8`, orbitas `12p-48`, 14/14 primos |
| S1-122 | T3 | P1 | DONE | Provar as orbitas `(1,2)` O01/O02 com formula `3p-21` | `teorias/prova_orbitas_12_3p21_v1.md` + `validacoes/auditoria_orbitas_12_3p21.py` + `resultados/auditoria_orbitas_12_3p21.txt`; reps `193/194=p-7`, orbitas `3p-21`, 14/14 primos; red team corrigiu componente esperado para `[-2,-2,p-3]` |
| S1-123 | T3 | P1 | DONE | Consolidar a assinatura `(1,2)` em prova agregada R3 | `teorias/prova_agregada_12_v1.md` + `validacoes/auditoria_agregada_12.py` + `resultados/auditoria_agregada_12.txt`; 18 masks unicos, formula `30p-138`, 14/14 primos |
| S1-124 | T3 | P1 | DONE | Atualizar o mapa global de cobertura incorporando o bloco `(1,2)` de 18 masks R3 | `teorias/mapa_complemento_512_masks_v9_beta.md` + `validacoes/auditoria_mapa_complemento_512_v9.py` + `resultados/auditoria_mapa_complemento_512_v9.txt`; 441 masks R3 unicos, saldo 71, formula `15T5-24p^2+636p-2970+12up-210u`, 14/14 primos |
| S1-125 | T3 | P1 | DONE | Refinar por orbitas `S_3` a assinatura pendente `(5,1)` e comparar com `(1,2)` por complemento | `teorias/refino_assinatura_51_v1_beta.md` + `validacoes/refino_assinatura_51.py` + `resultados/refino_assinatura_51.txt`; 18 masks, 4 orbitas, complementos de `(1,2)` todos casam, classes `{'linear_com_u': 2, 'linear_p': 2}`, agregado experimental `12p-108-12u`, zero `T5` |
| S1-126 | T3 | P1 | DONE | Provar as orbitas `(5,1)` O01/O02 com formula `-12-6u` | `teorias/prova_orbitas_51_menos12_menos6u_v1.md` + `validacoes/auditoria_orbitas_51_menos12_menos6u.py` + `resultados/auditoria_orbitas_51_menos12_menos6u.txt`; reps `95/111=-4-2u`, componentes `[-2u,-2,-2]`, orbitas `-12-6u`, 14/14 primos |
| S1-127 | T3 | P1 | DONE | Provar as orbitas `(5,1)` O03/O04 com formula `6p-42` | `teorias/prova_orbitas_51_6p42_v1.md` + `validacoes/auditoria_orbitas_51_6p42.py` + `resultados/auditoria_orbitas_51_6p42.txt`; reps `119/123=p-7`, componentes `[-2,p-3,-2]`, orbitas `6p-42`, 14/14 primos |
| S1-128 | T3 | P1 | DONE | Consolidar a assinatura `(5,1)` em prova agregada R3 | `teorias/prova_agregada_51_v1.md` + `validacoes/auditoria_agregada_51.py` + `resultados/auditoria_agregada_51.txt`; 18 masks unicos, formula `12p-108-12u`, orbitas `2(-12-6u)+2(6p-42)`, 14/14 primos |
| S1-129 | T3 | P1 | DONE | Atualizar o mapa global de cobertura incorporando o bloco `(5,1)` de 18 masks R3 | `teorias/mapa_complemento_512_masks_v10_beta.md` + `validacoes/auditoria_mapa_complemento_512_v10.py` + `resultados/auditoria_mapa_complemento_512_v10.txt`; 459 masks R3 unicos, saldo 53, formula `15T5-24p^2+648p-3078+12up-222u`, 14/14 primos |
| S1-130 | T3 | P1 | DONE | Refinar comparativamente as bordas puras `(2,0)` e `(4,0)` | `teorias/refino_bordas_puras_20_40_v1_beta.md` + `validacoes/refino_bordas_puras_20_40.py` + `resultados/refino_bordas_puras_20_40.txt`; cada assinatura tem 15 masks e 4 orbitas, zero `T5`, complemento de vertices casa todas as orbitas, agregados `S_(2,0)=-9p^2+75p-156`, `S_(4,0)=-3p^2+39p-126` |
| S1-131 | T3 | P1 | DONE | Provar a orbita comum das bordas puras `(2,0)` O03 e `(4,0)` O03 com formula `12p-48` | `teorias/prova_orbitas_20_40_12p48_v1.md` + `validacoes/auditoria_orbitas_20_40_12p48.py` + `resultados/auditoria_orbitas_20_40_12p48.txt`; reps `6/27=2p-8`, rep6 base `2`, rep27 componentes `[-2,p-3,p-3]`, 14/14 primos |
| S1-132 | T3 | P1 | DONE | Provar as orbitas quadraticas puras `(2,0)` O01/O02/O04 e `(4,0)` O01 | `teorias/prova_orbitas_20_40_quadraticas_v1.md` + `validacoes/auditoria_orbitas_20_40_quadraticas.py` + `resultados/auditoria_orbitas_20_40_quadraticas.txt`; reps `3/5/10/15=-(p-3)(p-4)`, orbitas `-3p^2+21p-36`, 14/14 primos |
| S1-133 | T3 | P1 | DONE | Provar as orbitas lineares `(4,0)` O02/O04 com formula `3p-21` | `teorias/prova_orbitas_40_3p21_v1.md` + `validacoes/auditoria_orbitas_40_3p21.py` + `resultados/auditoria_orbitas_40_3p21.txt`; reps `23/43=p-7`, componentes `[-2,-2,p-3]`, orbitas `3p-21`, 14/14 primos |
| S1-134 | T3 | P1 | DONE | Consolidar os agregados `(2,0)` e `(4,0)` em R3 | `teorias/prova_agregada_20_40_v1.md` + `validacoes/auditoria_agregada_20_40.py` + `resultados/auditoria_agregada_20_40.txt`; 30 masks unicos, formulas `S_(2,0)=-9p^2+75p-156`, `S_(4,0)=-3p^2+39p-126`, combinado `-12p^2+114p-282`, 14/14 primos |
| S1-135 | T3 | P1 | DONE | Atualizar o mapa global v11 incorporando `(2,0)/(4,0)` | `teorias/mapa_complemento_512_masks_v11_beta.md` + `validacoes/auditoria_mapa_complemento_512_v11.py` + `resultados/auditoria_mapa_complemento_512_v11.txt`; 489 masks R3 unicos, saldo 23, formula `15T5-36p^2+762p-3360+12up-222u`, 14/14 primos |
| S1-136 | T3 | P1 | DONE | Refinar os extremos restantes `(1,0)/(5,0)` | `teorias/refino_extremos_10_50_v1_beta.md` + `validacoes/refino_extremos_10_50.py` + `resultados/refino_extremos_10_50.txt`; `(1,0)` orbitas `[1,4,16]` e `[2,8,32]` com `-3p^2+21p-36`; `(5,0)` orbitas `[31,55,61]` e `[47,59,62]` com `3p-21`; complemento de vertices casa orbitas, 11/11 primos |
| S1-137 | T3 | P1 | DONE | Provar localmente as quatro orbitas extremas `(1,0)/(5,0)` | `teorias/prova_orbitas_10_50_extremos_v1.md` + `validacoes/auditoria_orbitas_10_50_extremos.py` + `resultados/auditoria_orbitas_10_50_extremos.txt`; reps `1/2=-(p-3)(p-4)`, reps `31/47=p-7`, orbitas `-3p^2+21p-36` e `3p-21`, 14/14 primos |
| S1-138 | T3 | P1 | DONE | Consolidar os agregados `(1,0)` e `(5,0)` em R3 | `teorias/prova_agregada_10_50_v1.md` + `validacoes/auditoria_agregada_10_50.py` + `resultados/auditoria_agregada_10_50.txt`; 12 masks unicos, formulas `S_(1,0)=-6p^2+42p-72`, `S_(5,0)=6p-42`, combinado `-6p^2+48p-114`, 14/14 primos |
| S1-139 | T3 | P1 | DONE | Atualizar o mapa global v12 incorporando `(1,0)/(5,0)` | `teorias/mapa_complemento_512_masks_v12_beta.md` + `validacoes/auditoria_mapa_complemento_512_v12.py` + `resultados/auditoria_mapa_complemento_512_v12.txt`; 501 masks R3 unicos, saldo 11, formula `15T5-42p^2+810p-3474+12up-222u`, 14/14 primos |
| S1-140 | T3 | P1 | DONE | Refinar os 11 masks finais do saldo v12 | `teorias/refino_saldo_v12_11_masks_v1_beta.md` + `validacoes/refino_saldo_v12_11_masks.py` + `resultados/refino_saldo_v12_11_masks.txt`; 5 orbitas, agregado `p^3-12p^2+56p-105-6u`; status `INCONCLUSIVO` porque a hipotese sem `u` foi refutada por `[127,191,319] = -12-6u` |
| S1-141 | T3 | P1 | DONE | Auditar independentemente as formulas do saldo v12 em 14 primos | `validacoes/auditoria_saldo_v12_11_masks_formulas.py` + `resultados/auditoria_saldo_v12_11_masks_formulas.txt`; formulas dos 5 blocos passaram em 14/14 primos; ainda falta prova local, principalmente da orbita com `u` |
| S1-142 | T3 | P1 | DONE | Provar localmente a orbita anomala `(6,1)` `[127,191,319]` | `teorias/prova_orbita_61_u_final_v1.md` + `validacoes/auditoria_orbita_61_u_final.py` + `resultados/auditoria_orbita_61_u_final.txt`; rep `127=-4-2u`, orbita `-12-6u`, reducao a `-J` mais duas bordas `-2`, 14/14 primos |
| S1-143 | T3 | P1 | DONE | Provar localmente as quatro orbitas polinomiais finais do saldo v12 | `teorias/prova_orbitas_polinomiais_saldo_v12_v1.md` + `validacoes/auditoria_orbitas_polinomiais_saldo_v12.py` + `resultados/auditoria_orbitas_polinomiais_saldo_v12.txt`; `[0]`, `[63]`, `[64,128,256]`, `[192,320,384]`, 14/14 primos |
| S1-144 | T3 | P1 | DONE | Consolidar o saldo v12 em R3 agregado | `teorias/prova_agregada_saldo_v12_v1.md` + `validacoes/auditoria_agregada_saldo_v12.py` + `resultados/auditoria_agregada_saldo_v12.txt`; 11 masks unicos, formula `p^3-12p^2+56p-105-6u`, 14/14 primos |
| S1-145 | T3 | P1 | DONE | Auditar o mapa completo dos 512 masks | `teorias/mapa_complemento_512_masks_final_v1.md` + `validacoes/auditoria_mapa_complemento_512_final.py` + `resultados/auditoria_mapa_complemento_512_final.txt`; particao `512/512`, saldo `0`, formula `p^3-54p^2+866p-3579+12up-228u+15T5`, 14/14 primos |
| S1-146 | T3 | P1 | DONE | Consolidar o fechamento dos 512 masks e listar dependencias R3 | `teorias/consolidacao_fechamento_512_masks_v1.md`; separa formula final, arvore de blocos, dependencias aritmeticas criticas, riscos e proximo gate de normalizacao |
| S1-147 | T3 | P1 | DONE | Red-teamar a normalizacao `S_512 -> c_3(Gamma) -> K_5(P_p)` | `red_team/normalizacao_s512_c3_gamma_red_team.md` + `validacoes/red_team_normalizacao_s512_c3_gamma.py` + `resultados/red_team_normalizacao_s512_c3_gamma.txt`; confirma `c_3(Gamma)=S_512/3072`, `K_5=p(p-1)S_512/122880`, e refuta alternativas `/512`, `/20` e soma ordenada como triangulos |
| S1-148 | T1 | P1 | DONE | Localizar metadados primarios de Evans-Pulham-Sheehan 1981 e testar download do PDF | `referencias/AUDITORIA_EVANS_PULHAM_SHEEHAN_1981.md`; DOI `10.1016/0095-8956(81)90054-X`, JCTB 30(3), 364-371, open archive; download direto falhou por conexao encerrada, leitura interna ainda pendente |
| S1-149 | T1/T3 | P1 | DONE | Transcrever e validar Katre-Rajwade 1987 para normalizacao quartica de ordem 4 | `referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md` + `validacoes/validacao_katre_rajwade_ordem4.py` + `resultados/validacao_katre_rajwade_ordem4.txt`; Teoremas 1 e 2 fichados seletivamente, tabelas de ordem 4 validadas em 12 primos no caso `q=p` |
| S1-150 | T1/T3 | P1 | DONE | Transcrever e validar Parnami-Agrawal-Rajwade 1982 para a ponte `A_ij <-> J(i,j)` | `referencias/TRANSCRICAO_PARNAMI_AGRAWAL_RAJWADE_1982_AIJ_JACOBI.md` + `validacoes/validacao_parnami_aij_jacobi.py` + `resultados/validacao_parnami_aij_jacobi.txt`; transformada `J -> A` e simetrias passaram para `l=3,5,7` em 18 primos |
| S1-151 | T1/T3 | P1 | DONE | Transcrever e validar Carlitz 1956 como precedente metodologico de contagens diagonais por classes multiplicativas | `referencias/TRANSCRICAO_CARLITZ_1956_EQUACAO_DIAGONAL.md` + `validacoes/validacao_carlitz_1956_equacao_diagonal.py` + `resultados/validacao_carlitz_1956_equacao_diagonal.txt`; Teorema 1 validado em exemplos pequenos de `GF(p^2)`, sem precedencia direta para `K_5/T_5` |
| S1-152 | T1 | P1 | DONE | Fazer busca externa direta por precedencia de `K_5/c_3(Gamma)/S_512` | `referencias/BUSCA_EXTERNA_PRECEDENCIA_K5_C3_2026-07-23.md`; nenhum precedente direto localizado, resultados relevantes param em `K_3/K_4`, clique number ou reducoes por blow-up |
| S1-153 | T1 | P1 | DONE | Fichar Buchaev-Tsfasman 2026 como estado da arte de padroes quadraticos de comprimento 5 | `referencias/FICHAMENTO_BUCHAEV_TSFASMAN_2026_QR_LENGTH_4_5.md` + PDF/TXT local; precedente adjacente para palavras consecutivas, nao precedencia direta para `K_5(P_p)` |
| S1-154 | T3 | P1 | DONE | Separar formalmente palavras consecutivas `RRRRR` de `K_5(P_p)` | `teorias/mapa_rrrrr_vs_k5_v1_beta.md` + `validacoes/validacao_rrrrr_vs_k5.py` + `resultados/validacao_rrrrr_vs_k5.txt`; `p=41` ja separa `N_RRRRR=0` de `K5=205`, normalizacao `K5=p(p-1)c3/40` rechecada |
| S1-155 | T1/T3 | P1 | DONE | Recuperar EPS 1981 e validar formula `K_4` por aresta | `referencias/FICHAMENTO_EVANS_PULHAM_SHEEHAN_1981_K4.md` + `validacoes/validacao_eps_1981_k4_por_aresta.py` + `resultados/validacao_eps_1981_k4_por_aresta.txt`; PDF obtido via pagina de Ron Evans, formula passou em 12 primos |
| S1-156 | T1 | P1 | DONE | Buscar precedencia por "pairwise square differences" | `referencias/BUSCA_PAIRWISE_SQUARE_DIFFERENCES_2026-07-23.md`; Blokhuis/vLM/Yip/Brouwer-Martin sao precedentes de linguagem e cliques maximas/intersecoes, nao de `K_5` enumerativo |
| S1-157 | T1 | P1 | DONE | Buscar segunda camada: triangulos em vizinhanca comum / quadruple intersections | `referencias/BUSCA_INTERSECOES_ORDEM4_PALEY_2026-07-23.md`; Brouwer-Martin cobre intersecoes triplas/`K_4` sobre triangulo, mas nao triangulos em `Gamma` |
| S1-158 | T1 | P1 | DONE | Atualizar `referencias/INDEX.md` com EPS 1981, Buchaev-Tsfasman 2026 e Brouwer-Martin 2021 | `referencias/INDEX.md`; removido EPS da pendencia de download |
| S1-159 | T1 | P1 | DONE | Buscar camada estrutural por `t`-vertex condition, `k`-isoregularity e subconstituintes | `referencias/BUSCA_CAMADA_ESTRUTURAL_REGULARIDADE_SRG_2026-07-23.md`; Pech 2014 e Reichard 2014 baixados/extraidos; linguagem estrutural localizada, sem formula direta `K_5/c_3(Gamma)` |
| S1-160 | T1/T3 | P1 | DONE | Criar tabela tecnica `SRG -> EPS -> Brouwer-Martin -> lab` | `teorias/tabela_camadas_srg_eps_brouwer_lab_v1_beta.md`; separa `K_4` por aresta, intersecoes triplas e triangulos em `Gamma` |
| S1-161 | T1 | P1 | DONE | Baixar/fichar Kovacikova 2018 sobre subgrafos induzidos em SRG | `referencias/FICHAMENTO_KOVACIKOVA_2018_INDUCED_SUBGRAPHS_SRG.md` + PDF/TXT; sem ocorrencia de `Paley`, mas ordem 5 em SRG geral tem 3 variaveis livres |
| S1-162 | T1 | P1 | DONE | Localizar Cameron-Goethals-Seidel 1978 sobre subconstituintes fortemente regulares | `referencias/AUDITORIA_CAMERON_GOETHALS_SEIDEL_1978_SUBCONSTITUINTES.md` + metadados St Andrews; DOI `10.1016/0021-8693(78)90220-X`; sem PDF aberto direto e sem precedencia direta verificada |
| S1-163 | T3/T1 | P1 | DONE | Red-teamar se `Gamma=N(0) cap N(1)` e fortemente regular | `red_team/gamma_srg_red_team.md` + `validacoes/red_team_gamma_srg.py` + `resultados/red_team_gamma_srg.txt`; rota direta refutada: `p=29` regular mas nao SRG, `p>=37` testados nao regulares |
| S1-164 | T3/T1 | P1 | DONE | Comparar os tres parametros livres de ordem 5 de Kovacikova com invariantes Paley `u` e `T5` | `teorias/parametros_kovacikova_paley_v1_beta.md` + `validacoes/validacao_kovacikova_parametros_paley.py` + `resultados/validacao_kovacikova_parametros_paley.txt`; parametros individuais falham, mas combinacoes lineares passam fora da amostra |
| S1-165 | T3/T1 | P1 | DONE | Identificar a transformacao linear dos parametros de Kovacikova que separa coordenadas `u` e `T5` | `teorias/transformacao_linear_kovacikova_paley_v1_beta.md` + `validacoes/validacao_transformacao_linear_kovacikova_paley.py` + `resultados/validacao_transformacao_linear_kovacikova_paley.txt`; `E+10A+8B` isola `u` e `E+2A+4B` isola `T5` apos subtracao polinomial |
| S1-166 | T3 | P1 | DONE | Medir se a falha de regularidade forte de `Gamma` se expressa por `u`, `T5` ou pela direcao transversal de Kovacikova | `teorias/irregularidade_gamma_kovacikova_v1_beta.md` + `validacoes/validacao_irregularidade_gamma_vs_kovacikova.py` + `resultados/validacao_irregularidade_gamma_vs_kovacikova.txt`; metricas simples e `K14+6E-2B` nao fecham em `p,u,T5` fora da amostra |
| S1-167 | T1 | P1 | DONE | Buscar citacoes de EPS 1981 e termos equivalentes em notacao ciclotomica | `referencias/BUSCA_CITACOES_EPS_CICLOTOMICAS_2026-07-23.md`; Wage 2006 e Atanasov et al. reforcam a camada `K_4` via subgrafo dos quadrados/64 somas, mas nao fornecem `K_5` por aresta |
| S1-168 | T2 | P1 | DONE | Atualizar o README autorizado com formula normalizada e status de precedencia | `README.md`; registra `S_512`, `c_3(Gamma)=S_512/3072`, `K_5=p(p-1)S_512/122880`, e limita a linguagem a formula validada sem precedente direto localizado |
| S1-169 | T3 | P1 | DONE | Primeira dupla contagem de `T5_linear=E+2A+4B` por tipos induzidos de 5 vertices | `teorias/dupla_contagem_t5_linear_tipos_v1_beta.md` + `validacoes/validacao_dupla_contagem_t5_linear_tipos.py` + `resultados/validacao_dupla_contagem_t5_linear_tipos.txt`; soma ponderada `2*K1,4 + 1*(K1,4+edge) + 4*K2,3` passou ate `p=53` |
| S1-170 | T3 | P1 | DONE | Expandir `w(P_p[S])` por indicadores e caracteres quadraticos dos 10 pares | `teorias/expansao_caracteres_t5_linear_v1_beta.md` + `validacoes/validacao_expansao_caracteres_t5_linear.py` + `resultados/validacao_expansao_caracteres_t5_linear.txt`; 191 termos em indicadores, 894 em caracteres, coeficiente constante `5/64`, recupera `T5` ate `p=53` |
| S1-171 | T3 | P1 | DONE | Agrupar os 894 monomios de caracteres por grafo de suporte em 5 vertices | `teorias/classes_suporte_t5_linear_v1_beta.md` + `validacoes/analise_classes_suporte_t5_linear.py` + `resultados/analise_classes_suporte_t5_linear.txt`; 31 classes nao nulas recompõem `T5_linear`, com varias classes zeradas por cancelamento |
| S1-172 | T3 | P1 | REVIEW | Classificar contribuicoes das 31 classes contra base polinomial + vertical | `teorias/classificacao_classes_suporte_t5_linear_v1_beta.md` + `validacoes/classificacao_classes_suporte_t5_linear.py` + `resultados/classificacao_classes_suporte_t5_linear.txt`; 16 zero, 10 polinomiais, 1 vertical (`01ef`), 4 residuais que parecem cancelar em pares; manter R1 inconclusivo |
| S1-173 | T3 | P1 | DONE | Red-teamar se os pares residuais cancelam como identidade booleana universal | `red_team/cancelamentos_residuais_t5_linear_red_team.md` + `validacoes/red_team_cancelamentos_residuais_t5_linear.py` + `resultados/red_team_cancelamentos_residuais_t5_linear.txt`; forma forte refutada: `00b7+03ff` falha em 960/1024 padroes e `00bb+00ff` em 780/1024 |
| S1-174 | T3 | P1 | DONE | Testar se os pares residuais cancelam especificamente na distribuicao Paley | `teorias/cancelamentos_residuais_paley_v1_beta.md` + `validacoes/validacao_cancelamentos_residuais_paley.py` + `resultados/validacao_cancelamentos_residuais_paley.txt`; cancelamento exato passou para `p=13..89`, sugerindo simetria aritmetica de Paley |
| S1-175 | T3 | P1 | DONE | Reescrever os cancelamentos residuais como identidades lineares de tipos induzidos | `teorias/identidade_linear_tipos_residuais_paley_v1_beta.md` + `validacoes/identidade_linear_tipos_residuais_paley.py` + `resultados/identidade_linear_tipos_residuais_paley.txt`; duas identidades com 27 e 23 tipos zeram em Paley para `p=13..89` |
| S1-176 | T3/T1 | P1 | DONE | Red-teamar se as duas identidades residuais sao equacoes gerais de SRG/Kovacikova | `red_team/identidades_residuais_srg_red_team.md` + `validacoes/red_team_identidades_residuais_srg.py` + `resultados/red_team_identidades_residuais_srg.txt`; refutado como identidade SRG geral por Petersen, Rook(4,4) e Shrikhande; controles Paley zeram |
| S1-177 | T3 | P1 | DONE | Isolar e reduzir a classe vertical `01ef` | `teorias/classe_vertical_01ef_v1_beta.md` + `validacoes/validacao_classe_vertical_01ef.py` + `resultados/validacao_classe_vertical_01ef.txt` + `validacoes/validacao_reducao_afim_01ef_t5.py` + `resultados/validacao_reducao_afim_01ef_t5.txt`; `01ef` e `K5` menos matching de tamanho 2, e valida `C_01ef=p(p-1)T5/512` sem polinomio |
| S1-178 | T3 | P1 | DONE | Provar o sublema reduzido `R_01ef(p)=T5(p)` por bordas e diagonais | `teorias/prova_sublema_01ef_t5_v1.md` + `validacoes/validacao_bordas_diagonais_01ef_t5.py` + `resultados/validacao_bordas_diagonais_01ef_t5.txt`; diagonal `-(p-3)`, simetrias `a_{1-v}=a_v` e `a_{1/v}=chi(v)a_v`, auditoria ate `p=149` |
| S1-179 | T3 | P1 | DONE | Auditar a normalizacao combinatoria externa da classe `01ef` | `teorias/prova_normalizacao_externa_01ef_v1.md` + `validacoes/auditoria_normalizacao_externa_01ef.py` + `resultados/auditoria_normalizacao_externa_01ef.txt`; prova `C_01ef=ordered_sum/512=p(p-1)R_01ef/512`, logo `C_01ef=p(p-1)T5/512` |
| S1-180 | T3 | P1 | DONE | Diagnosticar os pares residuais por monomios de caracteres | `teorias/analise_pares_residuais_character_sums_v1_beta.md` + `validacoes/analise_monomios_pares_residuais.py` + `resultados/analise_monomios_pares_residuais.txt`; par `00b7+03ff` reduz a 6 monomios, par `00bb+00ff` a 90; cancelamento nao e termo a termo |
| S1-181 | T3 | P1 | DONE | Reduzir o par residual pequeno `00b7+03ff` a identidade `S4/S5` | `teorias/par_residual_pequeno_s4_s5_v1_beta.md` + `validacoes/auditoria_par_residual_pequeno_s4_s5.py` + `resultados/auditoria_par_residual_pequeno_s4_s5.txt`; alvo formal `(p-4)S4_all=5S5_all`, validado para `p=13..89` |
| S1-182 | T3 | P1 | DONE | Reduzir a identidade `S4/S5` por normalizacao afim | `teorias/reducao_afim_s4_s5_v1_beta.md` + `validacoes/validacao_reducao_afim_s4_s5.py` + `resultados/validacao_reducao_afim_s4_s5.txt`; alvo equivalente `R5=(p-4)R4`, validado ate `p=149` |
| S1-183 | T3 | P1 | DONE | Red-teamar provas locais simples de `R5=(p-4)R4` | `red_team/prova_local_r5_r4_red_team.md` + `validacoes/red_team_prova_local_r5_r4.py` + `resultados/red_team_prova_local_r5_r4.txt`; `Q(u,v)` nao e constante, orbitas anharmonicas nao cancelam localmente e busca por involucao racional simples falhou |
| S1-184 | T3 | P1 | DONE | Localizar o defeito de `R5=(p-4)R4` por classes de razao cruzada | `teorias/defeito_r5_r4_razao_cruzada_v1_beta.md` + `validacoes/analise_defeito_r5_r4_por_razao_cruzada.py` + `resultados/analise_defeito_r5_r4_por_razao_cruzada.txt`; defeito zera em cada classe anharmonica ate `p=149` |
| S1-185 | T3 | P1 | DONE | Parametrizar a classe por `lambda` fixo | `teorias/parametrizacao_classe_razao_cruzada_r5_r4_v1_beta.md` + `validacoes/parametrizacao_classe_razao_cruzada_r5_r4.py` + `resultados/parametrizacao_classe_razao_cruzada_r5_r4.txt`; cada soma com `lambda` fixo zera ate `p=149`, alvo reduzido a identidade univariada |
| S1-186 | T3 | P1 | DONE | Trocar as somas `u,w` e reduzir a identidade com `lambda` fixo a kernel quartico | `teorias/reducao_soma_dupla_lambda_quartica_v1_beta.md` + `validacoes/reducao_soma_dupla_lambda_quartica.py` + `resultados/reducao_soma_dupla_lambda_quartica.txt`; `S1_quartic(lambda)=(p-4)S0(lambda)` validado para todos `lambda != 0,1`, `p<=113` |
| S1-187 | T3 | P1 | DONE | Identificar o kernel quartico como soma de Legendre com raiz movel | `teorias/kernel_quartico_legendre_v1_beta.md` + `validacoes/analise_kernel_quartico_legendre.py` + `resultados/analise_kernel_quartico_legendre.txt`; raiz `r=-w*lambda/(w(1-lambda)-1)`, termo excluido `chi(w(1-lambda)+lambda)` e caso cubico isolados |
| S1-188 | T3 | P1 | DONE | Mapear a quartica completa para parametro Legendre | `teorias/parametro_legendre_kernel_quartico_v1_beta.md` + `validacoes/parametro_legendre_kernel_quartico.py` + `resultados/parametro_legendre_kernel_quartico.txt`; parametro `t=lambda/(lambda-1)`, fator correto `chi(beta*(w-r))` e ponto omitido validados |
| S1-189 | T3 | P1 | DONE | Somar em `w` a expressao Legendre reduzida | `teorias/soma_w_legendre_lambda_v1_beta.md` + `validacoes/soma_w_legendre_lambda.py` + `resultados/soma_w_legendre_lambda.txt`; `S0=chi(lambda)L(t)`, omitidos somam `L(t)`, correcao dos excluidos cancela caso cubico, soma total `(p-4)S0` ate `p=149` |
| S1-190 | T3 | P1 | DONE | Formalizar prova candidata de `R5=(p-4)R4` via Legendre | `teorias/prova_r5_r4_via_legendre_lambda_v1_beta.md`; prova candidata encadeia parametrizacao por `lambda`, kernel quartico, traco Legendre, cancelamento cubico/excluidos e conclusao para par residual pequeno |
| S1-191 | T3 | P1 | DONE | Red-teamar prova candidata `R5=(p-4)R4` via Legendre | `red_team/prova_r5_r4_legendre_red_team.md` + `validacoes/red_team_prova_r5_r4_legendre.py` + `resultados/red_team_prova_r5_r4_legendre.txt`; nenhum erro encontrado nos lemas auditados, proximo passo e prova consolidada `v1` |
| S1-192 | T3 | P1 | DONE | Consolidar e auditar prova `R5=(p-4)R4` via Legendre | `teorias/prova_r5_r4_via_legendre_lambda_v1.md` + `validacoes/auditoria_fechamento_r5_r4_par_residual.py` + `resultados/auditoria_fechamento_r5_r4_par_residual.txt`; fechamento `R5/R4 -> S5/S4 -> pair_sum=0` passou, resultado promovido a R3 |
| S1-193 | T3 | P1 | DONE | Comprimir o par residual grande `00bb+00ff` | `teorias/estrutura_par_residual_grande_wedges_arvores_v1_beta.md` + `validacoes/estrutura_par_residual_grande_wedges_arvores.py` + `resultados/estrutura_par_residual_grande_wedges_arvores.txt`; forma compacta `K5*(sum_brooms - 2*sum_wedges)` validada em escala pequena |
| S1-194 | T3 | P1 | DONE | Normalizar afimmente o par residual grande compacto | `teorias/normalizacao_afim_par_grande_compacto_v1_beta.md` + `validacoes/normalizacao_afim_par_grande_compacto.py` + `resultados/normalizacao_afim_par_grande_compacto.txt`; relacao `120*S=p(p-1)R` passou para `p=13,17,29,37`, com soma afim zerando |
| S1-195 | T3 | P1 | DONE | Expandir `F(0,1,x,y,z)` por suportes de caracteres afins | `teorias/expansao_afim_par_grande_compacto_v1_beta.md` + `validacoes/expansao_afim_par_grande_compacto.py` + `resultados/expansao_afim_par_grande_compacto.txt`; 90 suportes agrupados em 21 classes `S_3`, validacao ponto a ponto e soma afim zerando para `p=13,17,29,37` |
| S1-196 | T3 | P1 | DONE | Testar parametrizacao `u=y/x`, `v=z/x` do par residual grande | `teorias/parametrizacao_uv_par_grande_compacto_v1_beta.md` + `validacoes/parametrizacao_uv_par_grande_compacto.py` + `resultados/parametrizacao_uv_par_grande_compacto.txt`; 90 termos separados em 15 nucleos em `x`, soma global zera, mas fibras `(u,v)` nao zeram individualmente |
| S1-197 | T3 | P1 | PIVOT | Red-teamar cancelamento por orbitas `S_3` em `(u,v)` | `teorias/orbitas_s3_uv_par_grande_v1_beta.md` + `red_team/orbitas_s3_uv_par_grande_red_team.md` + `validacoes/orbitas_s3_uv_par_grande.py` + `resultados/orbitas_s3_uv_par_grande.txt`; estrategia local refutada, orbitas `S_3` nao zeram embora a soma total zere |
| S1-198 | T3 | P1 | PIVOT | Red-teamar cancelamento por classes anharmonicas simples em `uv` | `teorias/orbitas_anharmonicas_uv_par_grande_v1_beta.md` + `red_team/orbitas_anharmonicas_uv_par_grande_red_team.md` + `validacoes/orbitas_anharmonicas_uv_par_grande.py` + `resultados/orbitas_anharmonicas_uv_par_grande.txt`; classes de `cr(0,1;u,v)` reduzem blocos mas nao zeram localmente |
| S1-199 | T3 | P1 | DONE | Decompor o par grande pelos 15 nucleos em `x` | `teorias/decomposicao_nucleos_x_par_grande_v1_beta.md` + `validacoes/decomposicao_nucleos_x_par_grande.py` + `resultados/decomposicao_nucleos_x_par_grande.txt`; 6 nucleos zero, 8 nucleos com mesmo residual `A(p)` e 1 nucleo excepcional `-8A(p)` para `p=13,17,29,37` |
| S1-200 | T3 | P1 | DONE | Red-teamar em escala maior a decomposicao dos nucleos `x` | `teorias/red_team_decomposicao_nucleos_x_par_grande_v1_beta.md` + `red_team/decomposicao_nucleos_x_par_grande_red_team.md` + `validacoes/red_team_decomposicao_nucleos_x_par_grande.py` + `resultados/red_team_decomposicao_nucleos_x_par_grande.txt` + checagem `A=-6u-12`; padrao passou ate `p=149`, R2 beta |
| S1-201 | T3 | P1 | DONE | Reduzir o nucleo residual comum `A` pelo kernel `x` | `teorias/reducao_nucleo_A_kernel_x_v1_beta.md` + `validacoes/reducao_nucleo_A_kernel_x.py` + `resultados/reducao_nucleo_A_kernel_x.txt` + `validacoes/componentes_soma_dupla_kernel_x.py` + `resultados/componentes_soma_dupla_kernel_x.txt`; `A=-(2S0+2Su+2Sv+3Suv)`, com `S0=Su=Sv=2`, `Suv=2u`, logo `A=-6u-12` em 15 primos |
| S1-202 | T3 | P1 | DONE | Formalizar prova beta das quatro somas duplas do kernel `x` | `teorias/prova_somas_duplas_kernel_x_v1_beta.md` + `validacoes/auditoria_somas_duplas_kernel_x.py` + `resultados/auditoria_somas_duplas_kernel_x.txt` + `red_team/prova_somas_duplas_kernel_x_red_team.md`; lemas `S0=Su=Sv=2` por soma quadratica, `Suv=J=2u` por elo R3 ja estabelecido; red team textual passou |
| S1-203 | T3 | P1 | DONE | Consolidar prova local do representante `kernel x` | `teorias/prova_nucleo_A_kernel_x_v1.md`; prova local R3 de `A_x(p)=-6u_p-12`, sem promover ainda o par residual grande |
| S1-204 | T3 | P1 | READY | Provar as relacoes entre os 15 nucleos do par grande | Alvo: 6 nucleos zero, 8 nucleos iguais ao representante `kernel x`, e nucleo excepcional igual a `-8A_x`; buscar transformacoes de variaveis/involucoes em `x,r,s` |
| S1-205 | T3 | P1 | DONE | Provar os tres nucleos lineares zero do par grande | `teorias/prova_nucleos_lineares_zero_par_grande_v1.md` + `validacoes/auditoria_nucleos_lineares_zero_par_grande.py` + `resultados/auditoria_nucleos_lineares_zero_par_grande.txt`; `1-ux`, `1-vx`, `1-x` zeram por soma interna linear e auditoria ponto a ponto ate `p=149` |
| S1-206 | T3 | P1 | DONE | Provar os tres nucleos quadraticos zero do par grande | `teorias/prova_nucleos_quadraticos_zero_par_grande_v1.md` + `validacoes/auditoria_nucleos_quadraticos_zero_par_grande.py` + `resultados/auditoria_nucleos_quadraticos_zero_par_grande.txt`; `1-ux*1-vx`, `1-x*1-ux`, `1-x*1-vx` zeram por soma quadratica completa menos bordas, auditado ate `p=149` |
| S1-207 | T3 | P1 | DONE | Provar igualdade dos sete nucleos residuais restantes com `kernel x` | `teorias/prova_nucleos_residuais_grau2_par_grande_v1.md` + `validacoes/auditoria_nucleos_residuais_grau2_par_grande.py` + `resultados/auditoria_nucleos_residuais_grau2_par_grande.txt`; fechados os tres nucleos grau 2 como `A_x=-6u_p-12`; os quatro grau 3/4 foram fechados em S1-209--S1-214 |
| S1-208 | T3 | P1 | DONE | Provar os quatro nucleos residuais de grau 3/4 | Diagnostico `teorias/diagnostico_nucleos_residuais_grau34_v1_beta.md` + `validacoes/diagnostico_nucleos_residuais_grau34.py` + `resultados/diagnostico_nucleos_residuais_grau34.txt`; transporte anharmonico simples refutado, mas rota por tracos completos + bordas fechou os quatro nucleos |
| S1-209 | T3 | P1 | DONE | Reduzir somas internas cubicas/quarticas dos quatro nucleos residuais | `teorias/reducao_tracos_nucleos_residuais_grau34_v1_beta.md` + `validacoes/reducao_tracos_nucleos_residuais_grau34.py` + `resultados/reducao_tracos_nucleos_residuais_grau34.txt`; restrita=completa-borda ponto a ponto, cubicos tem completa `-6u_p-6` e borda `6`, quartico completa `-6u_p-12` |
| S1-210 | T3 | P1 | DONE | Provar os tracos completos cubicos/quarticos dos quatro nucleos residuais | `teorias/diagnostico_tracos_completos_grau34_v1_beta.md` + provas locais S1-211--S1-214; os tres cubicos completos fecham como `-6u_p-6` e o quartico completo como `-6u_p-12`, todos por pesos `W(lambda)` e componentes Legendre |
| S1-211 | T3 | P1 | DONE | Reduzir um traco cubico representante a soma Legendre/Jacobi | `teorias/diagnostico_traco_cubico_representante_legendre_v1_beta.md` + `validacoes/diagnostico_traco_cubico_representante_legendre.py` + `resultados/diagnostico_traco_cubico_representante_legendre.txt`; `inner=chi(u)L(v/u)` ponto a ponto e total agregado `-6u_p-6`, faltando soma simbolica dos pesos `W(lambda)` |
| S1-212 | T3 | P1 | DONE | Avaliar simbolicamente os pesos externos `W(lambda)` do cubico representante | `teorias/prova_pesos_W_lambda_cubico_representante_v1.md` + `validacoes/auditoria_pesos_W_lambda_cubico_representante.py` + `resultados/auditoria_pesos_W_lambda_cubico_representante.txt`; `W=-1-chi(lambda)-chi(1-lambda)-3chi(lambda)chi(1-lambda)`, total completo `-6u_p-6` |
| S1-213 | T3 | P1 | DONE | Transportar a prova do cubico representante para os outros dois cubicos | `teorias/prova_pesos_W_lambda_outros_cubicos_v1.md` + `validacoes/auditoria_pesos_W_lambda_outros_cubicos.py` + `resultados/auditoria_pesos_W_lambda_outros_cubicos.txt`; cubicos `x*1-x*1-ux` e `x*1-x*1-vx` usam o mesmo `W(lambda)` e total completo `-6u_p-6` |
| S1-214 | T3 | P1 | DONE | Provar o traco completo quartico | `teorias/prova_traco_quartico_pesos_W_lambda_v1.md` + `validacoes/auditoria_traco_quartico_pesos_W_lambda.py` + `resultados/auditoria_traco_quartico_pesos_W_lambda.txt`; reducao `lambda=(u-1)/(u-v)`, identidade interna `I4=chi(u-v)L(lambda)-chi(uv)`, mesmo `W(lambda)`, correcao `6`, total `-6u_p-12` |
| S1-215 | T3 | P1 | DONE | Provar o nucleo excepcional do par grande | `teorias/prova_nucleo_excepcional_pesos_W_lambda_v1.md` + `validacoes/auditoria_nucleo_excepcional_pesos_W_lambda.py` + `resultados/auditoria_nucleo_excepcional_pesos_W_lambda.txt`; `lambda=v(u-1)/(u(v-1))`, peso `W_E=-8W`, borda agregada `-48`, restrito `-8A_x=48u_p+96` |
| S1-216 | T3 | P1 | DONE | Consolidar o fechamento do par residual grande | `teorias/prova_fechamento_par_residual_grande_v1.md` + `validacoes/auditoria_fechamento_par_residual_grande.py` + `resultados/auditoria_fechamento_par_residual_grande.txt`; recomposicao final passou: `6*0+8A_x-8A_x=0`, logo `00bb+00ff=0` localmente |
| S1-217 | T3 | P1 | DONE | Reapresentar a cadeia global do mapa `512` com os dois pares residuais fechados | `teorias/cadeia_global_512_residuais_fechados_v1.md` + `validacoes/auditoria_cadeia_global_512_residuais_fechados.py` + `resultados/auditoria_cadeia_global_512_residuais_fechados.txt`; integracao documental passou apos normalizar leitura de resultados antigos com bytes nulos |
| S1-218 | T3 | P1 | DONE | Preparar normalizacao global `S_512 -> c_3(Gamma) -> K_5(P_p)` | `teorias/normalizacao_global_s512_c3_gamma_k5_v1.md` + `validacoes/auditoria_normalizacao_global_s512_k5.py` + `resultados/auditoria_normalizacao_global_s512_k5.txt`; `c_3(Gamma)=S_512/3072`, `K_5=p(p-1)S_512/122880`, fatores errados refutados em 11 casos nao nulos |
| S1-219 | T3/T1 | P1 | DONE | Redigir status global tecnico da frente pos-fechamento `512` | `STATUS_GLOBAL_POS_512.md`; separa fechado localmente, normalizado, pendente de precedencia, bloqueado para `c_6/W_3`, riscos e proxima acao recomendada |
| S1-220 | T3 | P1 | DONE | Provar combinatoriamente o fator de incidencia `/40` em `K_5=p(p-1)c_3(Gamma)/40` | `teorias/prova_incidencia_k5_fator_40_v1.md` + `validacoes/auditoria_incidencia_k5_fator_40.py` + `resultados/auditoria_incidencia_k5_fator_40.txt`; dupla contagem de `(aresta,K_5)`, `|E|=p(p-1)/4`, cada `K_5` tem 10 arestas, fator `/20` refutado |
| S1-221 | T3/T1 | P1 | DONE | Atualizar status global e planejar auditoria de precedencia final para `K_5/c_3(Gamma)` | `referencias/AUDITORIA_PRECEDENCIA_FINAL_K5_C3_T5_PLANO.md` + `validacoes/auditoria_plano_precedencia_final_k5_c3_t5.py` + `resultados/auditoria_plano_precedencia_final_k5_c3_t5.txt`; plano auditavel, dependencias presentes, linguagem de originalidade proibida |
| S1-222 | T1 | P1 | DONE | Transcrever seletivamente Katre-Rajwade 1985 para ordem `5` e buscar equivalencia ciclotomica de `K_5/c_3(Gamma)` | `referencias/TRANSCRICAO_KATRE_RAJWADE_1985_ORDEM5.md` + `validacoes/auditoria_transcricao_katre_rajwade_1985_ordem5.py` + `resultados/auditoria_transcricao_katre_rajwade_1985_ordem5.txt`; sem precedente direto identificado, mas adjacencia ciclotomica/Jacobi relevante |
| S1-223 | T1 | P1 | DONE | Buscar e fichar Dickson 1935 para formulas completas de numeros ciclotomicos de ordem `5` | `referencias/BUSCA_DICKSON_1935_CICLOTOMIA_ORDEM5.md` + `validacoes/auditoria_busca_dickson_1935_cicotomia_ordem5.py` + `resultados/auditoria_busca_dickson_1935_cicotomia_ordem5.txt`; metadados primarios localizados, precedencia parcial ciclotomica reconhecida, sem precedente direto para `K_5/c_3` |
| S1-224 | T1 | P1 | DONE | Obter PDF/texto ou transcrever seletivamente Dickson 1935 | `referencias/TRANSCRICAO_DICKSON_1935_COMPOSITE_E20.md` + `validacoes/auditoria_transcricao_dickson_1935_composite_e20.py` + `resultados/auditoria_transcricao_dickson_1935_composite_e20.txt`; texto acessivel de `Cyclotomy When e Is Composite` transcrito parcialmente, caso `e=20` classificado como adjacencia de ordem composta sem precedente direto |
| S1-225 | T1 | P1 | BLOCKED | Obter texto dos artigos principais `T` e `D` de Dickson 1935 | `referencias/AUDITORIA_ACESSO_DICKSON_1935_T_D.md` + `validacoes/auditoria_acesso_dickson_1935_t_d.py` + `resultados/auditoria_acesso_dickson_1935_t_d.txt`; metadados confirmados, mas texto integral nao localizado no lab; nao concluir precedencia direta nem ausencia global |
| S1-226 | T1/T3 | P1 | DONE | Testar plausibilidade local de expressar `S_512` por constantes ciclotomicas de ordem `20` em `p == 1 mod 20` | `teorias/red_team_base_ciclotomica_ordem20_s512_v1_beta.md` + `validacoes/auditoria_s512_base_ciclotomica_ordem20.py` + `resultados/auditoria_s512_base_ciclotomica_ordem20.txt`; rota linear gerador-invariante por orbitas `A_ij` refutada no treino |
| S1-227 | T3 | P1 | DONE | Revisar se `S_512` pode ser promovido com menos dependencias beta e red team de normalizacao atualizado | `teorias/auditoria_promocao_s512_c3_k5_v1.md` + `validacoes/auditoria_promocao_s512_c3_k5.py` + `resultados/auditoria_promocao_s512_c3_k5.txt`; decisao conservadora: `S_512` bruto R3 local, incidencia `/40` R3 local, normalizacao/composicao final R2/R3 mista ate nota v2 |
| S1-228 | T3 | P1 | DONE | Redigir normalizacao `v2` de `S_512 -> c_3(Gamma) -> K_5` incorporando red teams e incidencia `/40` | `teorias/normalizacao_global_s512_c3_gamma_k5_v2.md` + `validacoes/auditoria_normalizacao_global_s512_k5_v2.py` + `resultados/auditoria_normalizacao_global_s512_k5_v2.txt`; `PASSOU`, R3 local para normalizacao/composicao, precedencia historica permanece aberta |
| S1-229 | T1 | P1 | DONE | Buscar por `K_4(G_2(q))` e `four cliques in quadratic-residue induced subgraph` | `referencias/BUSCA_K4_G2Q_FOUR_CLIQUES_2026-07-27.md` + `validacoes/auditoria_k4_g2q_equivalencia_k5.py` + `resultados/auditoria_k4_g2q_equivalencia_k5.txt`; precedencia estrutural `K_5(P_q)=q/5 K_4(G_2(q))` localizada, formula fechada externa para `K_4(G_2)` ainda nao localizada |
| S1-230 | T1 | P1 | DONE | Buscar formula fechada externa para `K_4(G_2(q))` | `referencias/BUSCA_FORMULA_K4_G2Q_2026-07-27.md` + `validacoes/auditoria_busca_formula_k4_g2q.py` + `resultados/auditoria_busca_formula_k4_g2q.txt`; busca parcial negativa: ABLMP enumera `K_3(G_2)` e portanto `K_4(G)`, mas nao `K_4(G_2)`/`K_5(G)` |
| S1-231 | T1 | P1 | DONE | Varrer citacoes e fontes derivadas de Atanasov-Budden-Lambert-Murphy-Penland para `K_4(G_2(q))` | `referencias/VARREDURA_CITACOES_ABLMP_K4_G2Q_2026-07-28.md` + `validacoes/auditoria_varredura_citacoes_ablmp_k4_g2q.py` + `resultados/auditoria_varredura_citacoes_ablmp_k4_g2q.txt`; nao encontrou formula fechada externa, mas identificou colisao critica de notacao `G_2(q)` |
| S1-232 | T1 | P1 | DONE | Buscar precedencia com termos sem notacao ambigua para o subgrafo induzido nos quadrados | `referencias/BUSCA_TERMOS_SEM_NOTACAO_K4_G2Q_2026-07-28.md` + `validacoes/auditoria_busca_termos_sem_notacao_k4_g2q.py` + `resultados/auditoria_busca_termos_sem_notacao_k4_g2q.txt`; busca textual negativa parcial, sem formula fechada externa para `K_4(G_2)` induzido |
| S1-233 | T1/T3 | P1 | DONE | Consolidar precedencia conservadora de `K_5/c_3/T5` apos buscas negativas parciais | `referencias/CONSOLIDACAO_PRECEDENCIA_K5_C3_T5_2026-07-28.md` + `validacoes/auditoria_consolidacao_precedencia_k5_c3_t5.py` + `resultados/auditoria_consolidacao_precedencia_k5_c3_t5.txt`; precedencia estrutural sim, formula direta nao encontrada no corpus auditado, originalidade nao provada |
| S1-234 | T3 | P1 | DONE | Definir metrica nao-`T_5` para reavaliar a anomalia mod 7 | `red_team/metrica_nao_t5_anomalia_mod7_v1.md` + `validacoes/auditoria_metrica_nao_t5_anomalia_mod7.py` + `resultados/auditoria_metrica_nao_t5_anomalia_mod7.txt`; nenhuma metrica nao-`T5` admissivel foi fixada, anomalia mod 7 abandonada como motivacao ativa |
| S1-235 | T3 | P1 | DONE | Preparar gates de `c_6/W_3` antes de qualquer regressao/LLL/orbitas | `teorias/gates_c6_w3_v1.md` + `validacoes/auditoria_gates_c6_w3.py` + `resultados/auditoria_gates_c6_w3.txt`; gates PASSOU, proximo passo limitado a incidencia `/60` ou contagem bruta pequena, sem validar `W_3` |
| S1-236 | T3 | P1 | DONE | Provar/auditar incidencia `K_6(P_p)=p(p-1)c_4(Gamma_e)/60` | `teorias/prova_incidencia_k6_fator_60_v1.md` + `validacoes/auditoria_incidencia_k6_fator_60.py` + `resultados/auditoria_incidencia_k6_fator_60.txt`; `PASSOU`, contagem direta pequena inclui caso nao nulo `p=97`, fator `/30` refutado em caso nao nulo; nao valida `W_3` |
| S1-237 | T4/T6 | P1 | DONE | Mapear qualquer formula futura de `c_6/W_3` para indices `X_k` antes de aplicar orbitas | `teorias/contrato_indices_xk_c6_w3_v1.md` + `validacoes/auditoria_contrato_indices_xk_c6_w3.py` + `resultados/auditoria_contrato_indices_xk_c6_w3.txt`; contrato PASSOU, `termos_admitidos=0`, candidatos antigos de `exploratorio_c6` bloqueados como evidencia positiva |
| S1-238 | T4 | P1 | DONE | Construir tabela bruta de `c_4(Gamma_e)` e `K_6` normalizado por `/60` em mais primos | `teorias/tabela_bruta_c4_gamma_k6_v1.md` + `validacoes/tabela_bruta_c4_gamma_k6.py` + `resultados/tabela_bruta_c4_gamma_k6.txt` + `resultados/tabela_bruta_c4_gamma_k6.csv`; `PASSOU`, 38 primos ate 401, 11 checks diretos, primeiro `c4` nao zero em `p=97`; sem interpretar `W_3` |
| S1-239 | T4 | P1 | DONE | Derivar um primeiro termo bruto de `c_4(Gamma_e)` como soma de caracteres antes de qualquer `X_k` | `teorias/primeiro_termo_constante_c4_gamma_v1.md` + `validacoes/auditoria_primeiro_termo_constante_c4_gamma.py` + `resultados/auditoria_primeiro_termo_constante_c4_gamma.txt`; termo constante `C0=(p-2)(p-3)(p-4)(p-5)` em `M4=24*2^14*c4`, PASSOU; nao valida `W_3` |
| S1-240 | T4 | P1 | DONE | Derivar termos lineares de `c_4(Gamma_e)`, comecando por `sum_{D4} chi(x1)` | `teorias/termos_lineares_c4_gamma_v1.md` + `validacoes/auditoria_termos_lineares_c4_gamma.py` + `resultados/auditoria_termos_lineares_c4_gamma.txt`; 8 termos ancorados `-(p-3)(p-4)(p-5)`, 6 internos `2(p-4)(p-5)`, PASSOU; sem `W_3` |
| S1-241 | T4 | P1 | DONE | Classificar termos quadraticos de `c_4(Gamma_e)` por tipo de incidencia entre fatores | `teorias/classificacao_quadratica_c4_gamma_v1.md` + `validacoes/auditoria_classificacao_quadratica_c4_gamma.py` + `resultados/auditoria_classificacao_quadratica_c4_gamma.txt`; 91 termos em 7 classes Q1..Q7, `PASSOU`; sem formulas fechadas e sem `W_3` |
| S1-242 | T4 | P1 | DONE | Derivar formulas fechadas para classes quadraticas `Q1/Q2/Q3` por fibras | `teorias/formulas_quadraticas_ancoradas_c4_gamma_v1.md` + `validacoes/auditoria_formulas_quadraticas_ancoradas_c4_gamma.py` + `resultados/auditoria_formulas_quadraticas_ancoradas_c4_gamma.txt`; `Q1=Q2=-(p-3)(p-4)(p-5)`, `Q3=2(p-4)(p-5)`, `PASSOU`; sem `W_3` |
| S1-243 | T4 | P1 | DONE | Derivar formulas fechadas para classes quadraticas com arestas internas `Q4/Q5/Q6/Q7` | `teorias/formulas_quadraticas_internas_c4_gamma_v1.md` + `validacoes/auditoria_formulas_quadraticas_internas_c4_gamma.py` + `resultados/auditoria_formulas_quadraticas_internas_c4_gamma.txt`; `Q4=Q6=-(p-3)(p-4)(p-5)`, `Q5=Q7=2(p-4)(p-5)`, `PASSOU`; grau 2 colapsa em dois polinomios, sem `W_3` |
| S1-244 | T4 | P1 | DONE | Consolidar o bloco quadratico total de `M4` por multiplicidades Q1..Q7 | `teorias/bloco_quadratico_total_c4_gamma_v1.md` + `validacoes/auditoria_bloco_quadratico_total_c4_gamma.py` + `resultados/auditoria_bloco_quadratico_total_c4_gamma.txt`; `B2=(p-4)(p-5)(234-52p)`, `PASSOU`; sem graus >=3 ou `W_3` |
| S1-245 | T4 | P1 | DONE | Comparar o prefixo polinomial `C0+L_total+B2` com `M4` bruto | `teorias/prefixo_polinomial_c4_gamma_v1.md` + `validacoes/auditoria_prefixo_polinomial_c4_gamma.py` + `resultados/auditoria_prefixo_polinomial_c4_gamma.txt` + `resultados/prefixo_polinomial_c4_gamma.csv`; `P2=(p-4)(p-5)(p^2-65p+276)`, `PASSOU`; residuo `R_ge3` nao e sempre divisivel por `(p-4)(p-5)`, sem `W_3` |
| S1-246 | T4 | P1 | DONE | Testar fatores simples e divisibilidades do residuo `R_ge3=M4-(C0+L_total+B2)` | `teorias/fatores_residuo_ge3_c4_gamma_v1.md` + `validacoes/auditoria_fatores_residuo_ge3_c4_gamma.py` + `resultados/auditoria_fatores_residuo_ge3_c4_gamma.txt` + `resultados/fatores_residuo_ge3_c4_gamma.csv`; nenhum fator de borda universal, `gcd=48`, `PASSOU`; sem `W_3` |
| S1-247 | T4 | P1 | DONE | Classificar termos cubicos de `M4` por incidencia entre fatores | `teorias/classificacao_cubica_c4_gamma_v1.md` + `validacoes/auditoria_classificacao_cubica_c4_gamma.py` + `resultados/auditoria_classificacao_cubica_c4_gamma.txt` + `resultados/classificacao_cubica_c4_gamma.csv`; 364 termos em 18 orbitas, `PASSOU`; sem formulas fechadas ou `W_3` |
| S1-248 | T4 | P1 | DONE | Escolher e derivar primeiras classes cubicas maiores por fibra | `teorias/formulas_cubicas_tamanho48_c4_gamma_v1.md` + `validacoes/auditoria_formulas_cubicas_tamanho48_c4_gamma.py` + `resultados/auditoria_formulas_cubicas_tamanho48_c4_gamma.txt`; orbitas C3_07/C3_10/C3_13 fechadas como polinomios de borda, `PASSOU`; sem `X_k` ou `W_3` |
| S1-249 | T4 | P1 | DONE | Derivar orbitas cubicas de tamanho 24 ou consolidar o proximo bloco por impacto | `teorias/formulas_cubicas_tamanho24_c4_gamma_v1.md` + `validacoes/auditoria_formulas_cubicas_tamanho24_c4_gamma.py` + `resultados/auditoria_formulas_cubicas_tamanho24_c4_gamma.txt`; cinco orbitas de tamanho 24 fechadas como polinomios de borda, `PASSOU`; sem `X_k` ou `W_3` |
| S1-250 | T4 | P1 | DONE | Tratar orbitas cubicas restantes ou consolidar subtotal cubico fechado | `teorias/subtotal_cubico_fechado_c4_gamma_v1.md` + `validacoes/auditoria_subtotal_cubico_fechado_c4_gamma.py` + `resultados/auditoria_subtotal_cubico_fechado_c4_gamma.txt`; subtotal fechado de 264 termos cubicos `24(15p^2-156p+405)`, `PASSOU`; sem `X_k` ou `W_3` |
| S1-251 | T4 | P1 | DONE | Derivar orbitas cubicas restantes de tamanho 12 | `teorias/formulas_cubicas_tamanho12_c4_gamma_v1.md` + `validacoes/auditoria_formulas_cubicas_tamanho12_c4_gamma.py` + `resultados/auditoria_formulas_cubicas_tamanho12_c4_gamma.txt`; sete orbitas de tamanho 12 fechadas como polinomios de borda, incluindo C3_09 cubica, `PASSOU`; sem `X_k` ou `W_3` |
| S1-252 | T4 | P1 | DONE | Consolidar subtotal cubico de 348 termos ou derivar orbitas finais 8/4 | `teorias/orbitas_finais_e_bloco_cubico_total_c4_gamma_v1.md` + `validacoes/auditoria_orbitas_finais_e_bloco_cubico_total_c4_gamma.py` + `resultados/auditoria_orbitas_finais_e_bloco_cubico_total_c4_gamma.txt`; grau 3 total fechado como `B3=-12p^3+576p^2-5268p+13440`, `PASSOU`; sem `X_k` ou `W_3` |
| S1-253 | T4 | P1 | DONE | Comparar prefixo `C0+L_total+B2+B3` contra `M4` bruto | `teorias/prefixo_cubico_c4_gamma_v1.md` + `validacoes/auditoria_prefixo_cubico_c4_gamma.py` + `resultados/auditoria_prefixo_cubico_c4_gamma.txt` + `resultados/prefixo_cubico_c4_gamma.csv`; `R_ge4` isolado, gcd `48`, sem fator universal `(p-4)(p-5)`, `PASSOU`; sem `X_k` ou `W_3` |
| S1-254 | T4 | P1 | DONE | Classificar termos quarticos de `M4` ou testar fatores finos de `R_ge4` | `teorias/fatores_residuo_ge4_c4_gamma_v1.md` + `validacoes/auditoria_fatores_residuo_ge4_c4_gamma.py` + `resultados/auditoria_fatores_residuo_ge4_c4_gamma.txt` + `resultados/fatores_residuo_ge4_c4_gamma.csv`; nenhum fator de borda universal, gcd `48`, `PASSOU`; sem `X_k` ou `W_3` |
| S1-255 | T4 | P1 | DONE | Classificar termos quarticos de `M4` por incidencia entre fatores | `teorias/classificacao_quartica_c4_gamma_v1.md` + `validacoes/auditoria_classificacao_quartica_c4_gamma.py` + `resultados/auditoria_classificacao_quartica_c4_gamma.txt` + `resultados/classificacao_quartica_c4_gamma.csv`; `1001` termos em `40` orbitas, histograma `{2:1,3:1,6:2,8:3,12:6,24:17,48:10}`, constancia auditada em `p=5,13,17`, `PASSOU`; sem `X_k` ou `W_3` |
| S1-256 | T4 | P1 | DONE | Derivar formulas das orbitas quarticas de maior impacto | `teorias/formulas_quarticas_tamanho48_c4_gamma_v1.md` + `validacoes/auditoria_formulas_quarticas_tamanho48_c4_gamma.py` + `resultados/auditoria_formulas_quarticas_tamanho48_c4_gamma.txt`; 10 orbitas de tamanho `48` fechadas: 3 valem `(p-5)(p-7)`, 5 valem `2(p-4)(p-5)`, 2 valem `-6(p-5)`, subtotal corrigido `48(p-5)(13p-73)`, `PASSOU`; sem `X_k` ou `W_3` |
| S1-257 | T4 | P1 | DONE | Derivar formulas das orbitas quarticas de tamanho 24 | `teorias/formulas_quarticas_tamanho24_c4_gamma_v1.md` + `validacoes/auditoria_formulas_quarticas_tamanho24_c4_gamma.py` + `resultados/auditoria_formulas_quarticas_tamanho24_c4_gamma.txt`; 17 orbitas de tamanho `24` fechadas: 7 valem `(p-5)(p-7)`, 6 valem `2(p-4)(p-5)`, 3 valem `-6(p-5)`, 1 vale `-(p-3)(p-4)(p-5)`, subtotal `-24(p-5)(p^2-26p+127)`, `PASSOU`; sem `X_k` ou `W_3` |
| S1-258 | T4 | P1 | DONE | Consolidar subtotal quartico `48+24` | `teorias/subtotal_quartico_48_24_c4_gamma_v1.md` + `validacoes/auditoria_subtotal_quartico_48_24_c4_gamma.py` + `resultados/auditoria_subtotal_quartico_48_24_c4_gamma.txt`; cobertura `27` orbitas e `888/1001` termos, subtotal corrigido `-24(p-5)(p^2-52p+273)`, `PASSOU`; corrigiu erro previo em `S4_48`; sem `X_k` ou `W_3` |
| S1-259 | T4 | P1 | DONE | Derivar formulas das orbitas quarticas de tamanho 12 | `teorias/formulas_quarticas_tamanho12_c4_gamma_v1.md` + `validacoes/auditoria_formulas_quarticas_tamanho12_c4_gamma.py` + `resultados/auditoria_formulas_quarticas_tamanho12_c4_gamma.txt`; 6 orbitas de tamanho `12` fechadas, subtotal `72(p-7)(p-5)`, cobertura acumulada `960/1001`, subtotal acumulado `-24(p-49)(p-6)(p-5)`, `PASSOU`; sem `X_k` ou `W_3` |
| S1-260 | T4 | P1 | DONE | Derivar formulas das orbitas quarticas pequenas restantes | `teorias/bloco_quartico_total_c4_gamma_v1.md` + `validacoes/auditoria_bloco_quartico_total_c4_gamma.py` + `resultados/auditoria_bloco_quartico_total_c4_gamma.txt`; 7 orbitas pequenas fechadas, cobertura `1001/1001`, bloco quartico total `B4=-33(p-5)(p^2-43p+224)`, `PASSOU`; sem `X_k` ou `W_3` |
| S1-261 | T4 | P1 | DONE | Comparar prefixo quartico `P4=C0+L+B2+B3+B4` contra `M4` bruto | `teorias/prefixo_quartico_c4_gamma_v1.md` + `validacoes/auditoria_prefixo_quartico_c4_gamma.py` + `resultados/auditoria_prefixo_quartico_c4_gamma.txt` + `resultados/prefixo_quartico_c4_gamma.csv`; `R_ge5` isolado, gcd nao nulo `24`, sem divisibilidade universal por `48`, `p-5` ou `(p-4)(p-5)`, `PASSOU`; sem `X_k` ou `W_3` |
| S1-262 | T4 | P1 | DONE | Testar fatores finos do residuo `R_ge5` | `teorias/fatores_residuo_ge5_c4_gamma_v1.md` + `validacoes/auditoria_fatores_residuo_ge5_c4_gamma.py` + `resultados/auditoria_fatores_residuo_ge5_c4_gamma.txt` + `resultados/fatores_residuo_ge5_c4_gamma.csv`; gcd global/por sinal/por c4 `24`, nenhum `p-a` ou par `(p-a)(p-b)` universal, `PASSOU`; sem `X_k` ou `W_3` |
| S1-263 | T4 | P1 | DONE | Classificar termos quinticos de `M4` por orbitas | `teorias/classificacao_quintica_c4_gamma_v1.md` + `validacoes/auditoria_classificacao_quintica_c4_gamma.py` + `resultados/auditoria_classificacao_quintica_c4_gamma.txt` + `resultados/classificacao_quintica_c4_gamma.csv`; `2002` termos em `68` orbitas, histograma `{4:2,6:3,8:1,12:4,24:36,48:22}`, constancia auditada em `p=5,13`, `PASSOU`; sem `X_k` ou `W_3` |
| S1-264 | T4 | P1 | REVIEW | Diagnosticar formulas das orbitas quinticas de tamanho 48 | `teorias/diagnostico_quinticas_tamanho48_c4_gamma_v1.md` + `validacoes/diagnostico_quinticas_tamanho48_c4_gamma.py` + `resultados/auditoria_diagnostico_quinticas_tamanho48_c4_gamma.txt`; 12/22 orbitas fecham em familias de borda e 10/22 exigem novo invariante; sem `X_k` ou `W_3` |
| S1-265 | T4 | P1 | DONE | Ajustar as 10 orbitas quinticas remanescentes de tamanho 48 contra `u_p`, `T5` e invariantes de grau 5 | `teorias/ajuste_quinticas_tamanho48_remanescentes_c4_gamma_v1.md` + `validacoes/ajuste_quinticas_tamanho48_remanescentes_c4_gamma.py` + `resultados/auditoria_ajuste_quinticas_tamanho48_remanescentes_c4_gamma.txt`; 8 orbitas `2u-4p+26`, 2 orbitas `-2(p-5)(u+2)`, holdout `p=53`, `PASSOU`; sem `X_k` ou `W_3` |
| S1-266 | T4 | P1 | DONE | Consolidar o subtotal das 22 orbitas quinticas de tamanho 48 | `teorias/subtotal_quintico_tamanho48_c4_gamma_v1.md` + `validacoes/auditoria_subtotal_quintico_tamanho48_c4_gamma.py` + `resultados/auditoria_subtotal_quintico_tamanho48_c4_gamma.txt`; `S5_48=96(3p^2-74p+319-2u_p(p-9))`, `PASSOU`; sem `X_k` ou `W_3` |
| S1-267 | T4 | P1 | DONE | Derivar formulas das orbitas quinticas de tamanho 24 | `teorias/formulas_quinticas_tamanho24_c4_gamma_v1.md` + `validacoes/auditoria_quinticas_tamanho24_c4_gamma.py` + `resultados/auditoria_quinticas_tamanho24_c4_gamma.txt`; 36 orbitas fechadas experimentalmente por borda e `u_p`, `S5_24=96(4p^2-pu_p-71p+11u_p+273)`, `PASSOU`; sem `X_k` ou `W_3` |
| S1-268 | T4 | P1 | DONE | Consolidar subtotal quintico acumulado `48+24` | `teorias/subtotal_quintico_48_24_c4_gamma_v1.md` + `validacoes/auditoria_subtotal_quintico_48_24_c4_gamma.py` + `resultados/auditoria_subtotal_quintico_48_24_c4_gamma.txt`; cobertura `1920/2002`, `S5_48_24=96(7p^2-145p+592-3p u_p+29u_p)`, `PASSOU`; sem `X_k` ou `W_3` |
| S1-269 | T4 | P1 | DONE | Derivar orbitas quinticas de tamanho 12 | `teorias/formulas_quinticas_tamanho12_c4_gamma_v1.md` + `validacoes/auditoria_quinticas_tamanho12_c4_gamma.py` + `resultados/auditoria_quinticas_tamanho12_c4_gamma.txt`; 4 orbitas fechadas por borda e `u_p`, `S5_12=24(p^2-14p+4u_p+57)`, `PASSOU`; sem `X_k` ou `W_3` |
| S1-270 | T4 | P1 | DONE | Consolidar subtotal quintico acumulado `48+24+12` | `teorias/subtotal_quintico_48_24_12_c4_gamma_v1.md` + `validacoes/auditoria_subtotal_quintico_48_24_12_c4_gamma.py` + `resultados/auditoria_subtotal_quintico_48_24_12_c4_gamma.txt`; cobertura `1968/2002`, `S5_48_24_12=24(29p^2-12p u_p-594p+120u_p+2425)`, `PASSOU`; p=53 composicional por limite de tempo; sem `X_k` ou `W_3` |
| S1-271 | T4 | P1 | DONE | Derivar orbitas quinticas pequenas restantes de tamanho 8, 6 e 4 | `teorias/orbitas_pequenas_e_bloco_quintico_total_c4_gamma_v1.md` + `validacoes/auditoria_orbitas_pequenas_e_bloco_quintico_total_c4_gamma.py` + `resultados/auditoria_orbitas_pequenas_e_bloco_quintico_total_c4_gamma.txt`; 6 orbitas finais fechadas e `B5=12(p^2u_p+58p^2-33p u_p-1198p+264u_p+4912)`, `PASSOU`; sem `X_k` ou `W_3` |
| S1-272 | T4 | P1 | DONE | Comparar prefixo quintico `P5=C0+L+B2+B3+B4+B5` contra `M4` bruto | `teorias/prefixo_quintico_c4_gamma_v1.md` + `validacoes/auditoria_prefixo_quintico_c4_gamma.py` + `resultados/auditoria_prefixo_quintico_c4_gamma.txt`; `R_ge6` isolado, gcd nao nulo `24`, divisivel por `24` mas nao por `48`, `p-5` ou `(p-4)(p-5)`, primeiro residual nao zero `p=13`, `PASSOU`; sem `X_k` ou `W_3` |
| S1-273 | T4 | P1 | DONE | Testar fatores finos do residuo `R_ge6` | `teorias/fatores_residuo_ge6_c4_gamma_v1.md` + `validacoes/auditoria_fatores_residuo_ge6_c4_gamma.py` + `resultados/auditoria_fatores_residuo_ge6_c4_gamma.txt`; gcd global/por sinal/por `c4=0/naozero` igual a `24`, exceto subestrato pequeno `c4=0` negativo com gcd `72`; nenhum fator de borda universal `p-a` ou par `(p-a)(p-b)`, `PASSOU`; sem `X_k` ou `W_3` |
| S1-274 | T4 | P1 | DONE | Separar a parte de `R_ge6` explicavel pelo estrato `c4=0` ou iniciar classificacao sextica | `teorias/diagnostico_estrato_c4_zero_residuo_ge6_v1.md` + `validacoes/diagnostico_estrato_c4_zero_residuo_ge6.py` + `resultados/auditoria_diagnostico_estrato_c4_zero_residuo_ge6.txt`; modelos constante/linear/quadratico em `1,p,u,p2,pu,u2` falham em holdout `0/10`, decisao: nao subtrair ajuste por `c4=0`, `PASSOU`; sem `X_k` ou `W_3` |
| S1-275 | T4 | P1 | DONE | Classificar termos sexticos de `M4` por orbitas | `teorias/classificacao_sextica_c4_gamma_v1.md` + `validacoes/auditoria_classificacao_sextica_c4_gamma.py` + `resultados/auditoria_classificacao_sextica_c4_gamma.txt` + `resultados/classificacao_sextica_c4_gamma.csv`; `3003` termos em `96` orbitas, histograma `{1:1,4:1,6:3,8:2,12:11,24:38,48:40}`, constancia auditada em `p=5,13`, `PASSOU`; sem `X_k` ou `W_3` |
| S1-276 | T4 | P1 | DONE | Diagnosticar orbitas sexticas de tamanho 48 | `teorias/diagnostico_sexticas_tamanho48_c4_gamma_v1.md` + `validacoes/diagnostico_sexticas_tamanho48_c4_gamma.py` + `resultados/auditoria_diagnostico_sexticas_tamanho48_c4_gamma.txt` + `resultados/diagnostico_sexticas_tamanho48_c4_gamma.csv`; 40 orbitas em 5 familias baseline: 9 `(p-5)(p-7)`, 14 `-6(p-5)`, 13 `2u-4p+26`, 2 `-2(p-5)(u+2)`, 2 `4u-2p+22`; holdout `p=53` passou; sem `X_k` ou `W_3` |
| S1-277 | T4 | P1 | DONE | Consolidar subtotal sextico das orbitas de tamanho 48 | `teorias/subtotal_sextico_tamanho48_c4_gamma_v1.md` + `validacoes/auditoria_subtotal_sextico_tamanho48_c4_gamma.py` + `resultados/auditoria_subtotal_sextico_tamanho48_c4_gamma.txt` + `resultados/subtotal_sextico_tamanho48_c4_gamma.csv`; `S6_48=48(9p^2-4p u_p-256p+54u_p+1157)`, `PASSOU`; `R_ge7_parcial` ainda tem gcd `24` e sinais mistos; sem `X_k` ou `W_3` |
| S1-278 | T4 | P1 | DONE | Diagnosticar orbitas sexticas de tamanho 24 | `teorias/diagnostico_sexticas_tamanho24_c4_gamma_v1.md` + `validacoes/diagnostico_sexticas_tamanho24_c4_gamma.py` + `resultados/auditoria_diagnostico_sexticas_tamanho24_c4_gamma.txt` + `resultados/diagnostico_sexticas_tamanho24_c4_gamma.csv`; 38 orbitas em 6 familias baseline: 12 `(p-5)(p-7)`, 12 `-6(p-5)`, 3 `2(p-4)(p-5)`, 1 `2u-4p+26`, 5 `-2(p-5)(u+2)`, 5 `4u-2p+22`; holdout `p=53` passou; sem `X_k` ou `W_3` |
| S1-279 | T4 | P1 | DONE | Consolidar subtotal sextico das orbitas de tamanho 24 | `teorias/subtotal_sextico_tamanho24_c4_gamma_v1.md` + `validacoes/auditoria_subtotal_sextico_tamanho24_c4_gamma.py` + `resultados/auditoria_subtotal_sextico_tamanho24_c4_gamma.txt` + `resultados/subtotal_sextico_tamanho24_c4_gamma.csv`; `S6_24=24(18p^2-10p u_p-304p+72u_p+1136)`, `PASSOU`; `R_ge7_parcial_48_24` ainda tem gcd `24` e sinais mistos; sem `X_k` ou `W_3` |
| S1-280 | T4 | P1 | DONE | Consolidar subtotal sextico acumulado `48+24` | `teorias/subtotal_sextico_48_24_c4_gamma_v1.md` + `validacoes/auditoria_subtotal_sextico_48_24_c4_gamma.py` + `resultados/auditoria_subtotal_sextico_48_24_c4_gamma.txt` + `resultados/subtotal_sextico_48_24_c4_gamma.csv`; formula corrigida `S6_48_24=24(36p^2-18p u_p-816p+180u_p+3450)`, `PASSOU`; a formula antiga `+4600` falhou por diff constante `-27600`; sem `X_k` ou `W_3` |
| S1-281 | T4 | P1 | DONE | Diagnosticar orbitas sexticas de tamanho 12 | `teorias/diagnostico_sexticas_tamanho12_c4_gamma_v1.md` + `validacoes/diagnostico_sexticas_tamanho12_c4_gamma.py` + `resultados/auditoria_diagnostico_sexticas_tamanho12_c4_gamma.txt` + `resultados/diagnostico_sexticas_tamanho12_c4_gamma.csv`; 11 orbitas em 5 familias baseline: 3 `(p-5)(p-7)`, 4 `-6(p-5)`, 1 `2(p-4)(p-5)`, 2 `3(p-3)(p-5)`, 1 `4u-2p+22`; holdout `p=53` passou; sem `X_k` ou `W_3` |
| S1-282 | T4 | P1 | DONE | Consolidar subtotal sextico acumulado `48+24+12` | `teorias/subtotal_sextico_48_24_12_c4_gamma_v1.md` + `validacoes/auditoria_subtotal_sextico_48_24_12_c4_gamma.py` + `resultados/auditoria_subtotal_sextico_48_24_12_c4_gamma.txt` + `resultados/subtotal_sextico_48_24_12_c4_gamma.csv`; `S6_48_24_12=12(83p^2-36p u_p-1760p+364u_p+7277)`, `PASSOU`; cobre `2964/3003` termos sexticos, residuo parcial ainda gcd `24` e sinais mistos; sem `X_k` ou `W_3` |
| S1-283 | T4 | P1 | DONE | Diagnosticar orbitas sexticas pequenas de tamanho `8/6/4/1` | `teorias/diagnostico_sexticas_pequenas_c4_gamma_v1.md` + `validacoes/diagnostico_sexticas_pequenas_c4_gamma.py` + `resultados/auditoria_diagnostico_sexticas_pequenas_c4_gamma.txt` + `resultados/diagnostico_sexticas_pequenas_c4_gamma.csv`; 7 orbitas, 39 termos, todas em baseline: 1 `-6(p-5)`, 1 `2(p-4)(p-5)`, 2 `2u(p-4)(p-5)`, 2 `3(p-3)(p-5)`, 1 `4u-2p+22`; holdout `p=53` passou; sem `X_k` ou `W_3` |
| S1-284 | T4 | P1 | DONE | Consolidar bloco sextico total `B6` | `teorias/bloco_sextico_total_c4_gamma_v1.md` + `validacoes/auditoria_bloco_sextico_total_c4_gamma.py` + `resultados/auditoria_bloco_sextico_total_c4_gamma.txt` + `resultados/bloco_sextico_total_c4_gamma.csv`; `B6=6(3p^2u_p+174p^2-99p u_p-3594p+792u_p+14736)`, `PASSOU`; `R_ge7` nao nulo nas 6 linhas auditadas, gcd `96`, sinais mistos; sem `X_k` ou `W_3` |
| S1-285 | T4 | P1 | DONE | Testar fatores finos de `R_ge7` | `teorias/fatores_finos_R_ge7_c4_gamma_v1.md` + `validacoes/auditoria_fatores_finos_R_ge7.py` + `resultados/auditoria_fatores_finos_R_ge7.txt` + `resultados/fatores_finos_R_ge7.csv`; `gcd_global=96`; fator de borda `p-5` detectado no range `0..14`; aliases frageis `p-33,p-49,p-77` no range amplo; nenhum par `(p-a)(p-b)` universal; `gcd(R_ge7/(p-5))=8`; sem `X_k` ou `W_3` |
| S1-286 | T4 | P1 | DONE | Reparametrizar `R_ge7/(p-5)` | `teorias/reparametrizacao_R_ge7_pmenos5_v1.md` + `validacoes/auditoria_reparametrizacao_R_ge7_pmenos5.py` + `resultados/auditoria_reparametrizacao_R_ge7_pmenos5.txt` + `resultados/reparametrizacao_R_ge7_pmenos5.csv`; `R/(p-5)` tem gcd `8`, `E7=R/(8(p-5))` tem gcd `1`, `(p-5)^2` falha, `quadratica_sem_u2` falha em 6/6 LOO, `quadratica_total` e apenas interpolacao de 6 pontos; sem `X_k` ou `W_3` |
| S1-287 | T4 | P1 | DONE | Classificar orbitas de grau `7` | `teorias/classificacao_setima_c4_gamma_v1.md` + `validacoes/auditoria_classificacao_setima_c4_gamma.py` + `resultados/auditoria_classificacao_setima_c4_gamma.txt` + `resultados/classificacao_setima_c4_gamma.csv`; `3432` termos, `108` orbitas, histograma `{8:6,12:18,24:36,48:48}`, orbitas completas e constantes em `p=5,13`; `108/108` classes divisiveis por `p-5` em `p=13` como diagnostico local; sem `X_k` ou `W_3` |
| S1-288 | T4 | P1 | DONE | Diagnosticar orbitas setimas de tamanho `48` | `teorias/diagnostico_setimas_tamanho48_c4_gamma_v1.md` + `validacoes/diagnostico_setimas_tamanho48_c4_gamma.py` + `resultados/auditoria_diagnostico_setimas_tamanho48_c4_gamma.txt` + `resultados/diagnostico_setimas_tamanho48_c4_gamma.csv`; `48` orbitas, `9` vetores de treino, `34` com baseline e holdout `p=53`, `14` `SEM_AJUSTE_BASELINE`, `holdout_failures=[]`; `40/48` falham fator `p-5` em todos os 6 primos, refutando leitura orbital forte do diagnostico em `p=13`; sem `X_k` ou `W_3` |
| S1-289 | T4 | P1 | DONE | Diagnosticar orbitas setimas de tamanho `24` | `teorias/diagnostico_setimas_tamanho24_c4_gamma_v1.md` + `validacoes/diagnostico_setimas_tamanho24_c4_gamma.py` + `resultados/auditoria_diagnostico_setimas_tamanho24_c4_gamma.txt` + `resultados/diagnostico_setimas_tamanho24_c4_gamma.csv`; `36` orbitas, `9` vetores de treino, `24` com baseline e holdout `p=53`, `12` `SEM_AJUSTE_BASELINE`, `holdout_failures=[]`; `23/36` falham fator `p-5` em todos os 6 primos; sem `X_k` ou `W_3` |
| S1-290 | T4 | P1 | DONE | Diagnosticar orbitas setimas de tamanho `12` | `teorias/diagnostico_setimas_tamanho12_c4_gamma_v1.md` + `validacoes/diagnostico_setimas_tamanho12_c4_gamma.py` + `resultados/auditoria_diagnostico_setimas_tamanho12_c4_gamma.txt` + `resultados/diagnostico_setimas_tamanho12_c4_gamma.csv`; `18` orbitas, `6` vetores de treino, `12` com baseline e holdout `p=53`, `6` `SEM_AJUSTE_BASELINE`, `holdout_failures=[]`; `12/18` falham fator `p-5` em todos os 6 primos; sem `X_k` ou `W_3` |
| S1-291 | T4 | P1 | DONE | Diagnosticar orbitas setimas de tamanho `8` | `teorias/diagnostico_setimas_tamanho8_c4_gamma_v1.md` + `validacoes/diagnostico_setimas_tamanho8_c4_gamma.py` + `resultados/auditoria_diagnostico_setimas_tamanho8_c4_gamma.txt` + `resultados/diagnostico_setimas_tamanho8_c4_gamma.csv`; `6` orbitas, `3` vetores de treino, `3` com baseline e holdout `p=53`, `3` `SEM_AJUSTE_BASELINE`, `holdout_failures=[]`; `3/6` falham fator `p-5` em todos os 6 primos; sem `X_k` ou `W_3` |
| S1-292 | T4 | P1 | DONE | Consolidar diagnostico setimo por tamanhos | `teorias/consolidacao_diagnostico_setimo_por_tamanhos_v1.md` + `validacoes/consolidacao_diagnostico_setimo_por_tamanhos.py` + `resultados/auditoria_consolidacao_diagnostico_setimo_por_tamanhos.txt` + `resultados/consolidacao_diagnostico_setimo_por_tamanhos.csv`; `108` orbitas, tamanhos ok `48/36/18/6`, `73` com baseline, `35` `SEM_AJUSTE_BASELINE`, `78` falhas de `p-5`, `5` vetores sem-baseline recorrentes; vetor dominante `(-48,312,-912,2112,-600)` aparece em `11` classes e todos os tamanhos; sem `X_k` ou `W_3` |
| S1-293 | T4 | P1 | DONE | Auditar vetor dominante recorrente `SEM_AJUSTE_BASELINE` do grau `7` | `teorias/auditoria_vetor_dominante_sem_baseline_grau7_v1.md` + `validacoes/auditoria_vetor_dominante_sem_baseline_grau7.py` + `resultados/auditoria_vetor_dominante_sem_baseline_grau7.txt` + `resultados/vetor_dominante_sem_baseline_grau7.csv`; vetor `(-48,312,-912,2112,-600)` em `11` classes, tamanhos `{48:1,24:3,12:4,8:3}`, peso orbital total `192`; valor individual falha `p-5` em `p=41`, mas ponderacao orbital e divisivel por `p-5` nos seis primos; LOO ponderado falha `6/6`; sem formula, sem `X_k` ou `W_3` |
| S1-294 | T4 | P1 | DONE | Auditar os demais vetores recorrentes `SEM_AJUSTE_BASELINE` do grau `7` | `teorias/auditoria_vetores_recorrentes_sem_baseline_grau7_v1.md` + `validacoes/auditoria_vetores_recorrentes_sem_baseline_grau7.py` + `resultados/auditoria_vetores_recorrentes_sem_baseline_grau7.txt` + `resultados/vetores_recorrentes_sem_baseline_grau7.csv`; `35` sem-baseline, `5` vetores recorrentes, peso total `1056`; restauracao ponderada nao e geral: `2/5` vetores fecham, `3/5` falham em `p=41`; agregado sem-baseline ponderado tambem falha em `p=41` com residuo `24 mod 36`; sem formula, sem `X_k` ou `W_3` |
| S1-295 | T4 | P1 | DONE | Isolar a falha ponderada `p=41` dos vetores sem-baseline do grau `7` | `teorias/auditoria_falha_p41_sem_baseline_grau7_v1.md` + `validacoes/auditoria_falha_p41_sem_baseline_grau7.py` + `resultados/auditoria_falha_p41_sem_baseline_grau7.txt` + `resultados/falha_p41_por_familia_grau7.csv`; `108` orbitas reproduzidas; baseline em `p=41` tem residuo `0 mod 36`, sem-baseline tem `24 mod 36`, total grau `7` tambem falha com `24 mod 36`; complemento baseline nao localizado; sem formula, sem `X_k` ou `W_3` |
| S1-296 | T4 | P1 | DONE | Red team do dado `p=41` nas orbitas setimas sem-baseline | `teorias/red_team_p41_orbitas_setimas_sem_baseline_v1.md` + `validacoes/red_team_p41_orbitas_setimas_sem_baseline.py` + `resultados/red_team_p41_orbitas_setimas_sem_baseline.txt` + `resultados/red_team_p41_orbitas_setimas_sem_baseline.csv`; recomputacao direta dos `35` representantes passou, `mismatches_csv=[]`, `orbit_size_mismatches=[]`, sanity Legendre ok, residuo ponderado `8448 mod 36 = 24`; falha `p=41` reproduzida, nao erro simples de CSV; sem subtotal, sem `X_k` ou `W_3` |
| S1-297 | T4 | P1 | DONE | Auditar constancia orbital em `p=41` para sem-baseline setimo | `teorias/auditoria_constancia_orbital_p41_sem_baseline_grau7_v1.md` + `validacoes/auditoria_constancia_orbital_p41_sem_baseline_grau7.py` + `resultados/auditoria_constancia_orbital_p41_sem_baseline_grau7.txt` + `resultados/constancia_orbital_p41_sem_baseline_grau7.csv`; `35` classes, `1056` membros orbitais, `orbit_size_mismatches=[]`, `csv_mismatches=[]`, `constancia_failures=[]`, residuo `8448 mod 36 = 24`; falha `p=41` nao e erro de constancia orbital; sem subtotal, sem `X_k` ou `W_3` |
| S1-298 | T4 | P1 | DONE | Testar cancelamento do residuo setimo `p=41` com grau `8+` | `teorias/auditoria_cancelamento_grau8_cauda_p41_v1.md` + `validacoes/auditoria_cancelamento_grau8_cauda_p41.py` + `resultados/auditoria_cancelamento_grau8_cauda_p41.txt` + `resultados/cancelamento_por_grau_p41.csv`; computacao direta por graus em `p=41`, `grau7` residuo `24 mod 36`, `grau8` residuo `12 mod 36`, `grau7+grau8` fecha, `grau7+cauda8_14` fecha; evidencia local de corte por grau, sem formula, sem `X_k` ou `W_3` |
| S1-299 | T4 | P1 | DONE | Repetir cancelamento `grau7+grau8` em mais primos | `teorias/auditoria_cancelamento_grau7_grau8_multi_primos_v1.md` + `validacoes/auditoria_cancelamento_grau7_grau8_multi_primos.py` + `resultados/auditoria_cancelamento_grau7_grau8_multi_primos.txt` + `resultados/cancelamento_grau7_grau8_multi_primos.csv`; nos seis primos `13,17,29,37,41,53`, `grau7+grau8` fecha modulo `p-5`; so `p=41` tem residuos individuais nao nulos (`g7=24`, `g8=12`); evidencia R2 de corte por grau, sem formula, sem `X_k` ou `W_3` |
| S1-300 | T4 | P1 | DONE | Buscar explicacao elementar para fechamento `grau7+grau8` | `teorias/explicacao_elementar_e7_e8_por_padroes_v1.md` + `validacoes/explicacao_elementar_e7_e8_por_padroes.py` + `resultados/explicacao_elementar_e7_e8_por_padroes.txt` + `resultados/e7_e8_por_padroes.csv`; `e7+e8` fecha nos seis primos por padroes `(zeros, negativos)`, mas `patternwise_all=False`: `p=13,17,29` fecham padrao a padrao, `p=37,41,53` exigem cancelamento entre padroes; explicacao elementar parcial, sem formula, sem `X_k` ou `W_3` |
| S1-301 | T4 | P1 | DONE | Provar ou refutar congruencia das contagens de padroes | `teorias/auditoria_congruencia_contagens_padroes_e7_e8_v1.md` + `validacoes/auditoria_congruencia_contagens_padroes_e7_e8.py` + `resultados/auditoria_congruencia_contagens_padroes_e7_e8.txt` + `resultados/congruencia_contagens_padroes_e7_e8.csv`; soma residual zero reproduzida, mas involucoes simples globais falham: `p=41` fecha por `n->15-n`, `p=37/53` exigem agrupamentos pequenos nao canonicos; explicacao ainda experimental; sem `X_k` ou `W_3` |
| S1-302 | T4 | P1 | DONE | Ampliar primos para red team do fechamento `e7+e8` por padroes | `teorias/red_team_e7_e8_padroes_primos_maiores_v1.md` + `validacoes/red_team_e7_e8_padroes_primos_maiores.py` + `resultados/red_team_e7_e8_padroes_primos_maiores.txt` + `resultados/red_team_e7_e8_padroes_primos_maiores.csv` + `resultados/red_team_e7_e8_padroes_primos_maiores_resumo.csv`; primeira extensao `p=61` refutou o fechamento uniforme: `d4_ok=True`, `e7_res=40`, `e8_res=0`, `e7+e8_res=40 mod 56`; nao rodar `73/89` antes de contra-auditar `p=61`; sem formula, sem `X_k` ou `W_3` |
| S1-303 | T4 | P0 | DONE | Contra-auditar o contraexemplo `p=61` para `e7+e8` | `teorias/contra_auditoria_p61_e7_e8_v1.md` + `validacoes/contra_auditoria_p61_e7_e8.py` + `resultados/contra_auditoria_p61_e7_e8.txt` + `resultados/contra_auditoria_p61_e7_e8_padroes.csv`; contraexemplo confirmado: `d4_ok=True`, `direct_pattern_match=True`, `previous_csv_mismatches=[]`, `grau7_res=40`, `grau8_res=0`, `e7+e8_res=40 mod 56`; soma positiva total fecha `0 mod 56`; pivotar de fechamento uniforme para classificacao de excecoes; sem formula, sem `X_k` ou `W_3` |
| S1-304 | T4 | P1 | DONE | Classificar excecoes e agregados corretos apos `p=61` | `teorias/classificacao_excecoes_agregados_e7_v1.md` + `validacoes/classificacao_excecoes_agregados_e7.py` + `resultados/classificacao_excecoes_agregados_e7.txt` + `resultados/classificacao_excecoes_agregados_e7.csv` + `resultados/classificacao_excecoes_agregados_e7_padroes.csv`; em `p=73`, `e7+e8_res=40 mod 68`, `all_positive_res=0`; em `p=89`, `e7+e8_res=60 mod 84`, `all_positive_res=0`; com S1-303, `all_positive` fecha em `61/73/89`, enquanto `e7+e8` falha; sem formula, sem `X_k` ou `W_3` |
| S1-305 | T4 | P1 | DONE | Explicar a soma positiva total `sum_{d>=1} e_d` por produto de sinais | `teorias/explicacao_soma_positiva_produto_sinais_v1.md` + `validacoes/explicacao_soma_positiva_produto_sinais.py` + `resultados/explicacao_soma_positiva_produto_sinais.txt` + `resultados/explicacao_soma_positiva_produto_sinais.csv`; em `p=61,73,89`, todos os padroes tem `zeros=0` e `negs>0`, logo `prod_i(1+s_i)-1=-1` ponto a ponto e `sum_{d>=1}e_d=-|D4|`, divisivel por `p-5`; fechamento e tautologico/escala finita, nao sinal modular; sem `X_k` ou `W_3` |
| S1-306 | T4 | P1 | DONE | Testar produto global na primeira escala com `c4(Gamma_e)>0` | `teorias/produto_global_primeiro_c4_nao_zero_v1.md` + `validacoes/produto_global_primeiro_c4_nao_zero.py` + `resultados/produto_global_primeiro_c4_nao_zero.txt` + `resultados/produto_global_primeiro_c4_nao_zero.csv`; em `p=97`, `c4=70`, `N_all_positive=1680`, `2^14*N_all_positive-|D4|` tem residuo `8 mod 92`; produto global falha quando `c4>0`; rota `sum_{d>=1}e_d` pivotada; sem `X_k` ou `W_3` |
| S1-307 | T4 | P1 | DONE | Pivotar apos falha de `e7+e8` e produto global | `teorias/pivot_e7_produto_global_pos_p97_v1.md`; consolida que `e7+e8` falha em `61/73/89` e que `sum_{d>=1}e_d` so fecha por `c4=0`, falhando em `p=97`; novo gate: qualquer agregado candidato deve sobreviver a `61/73/89/97` e declarar dependencia de `|D4|`/`c4(Gamma_e)`; sem formula modular, sem `X_k` ou `W_3` |
| S1-308 | T4 | P1 | PIVOT | Auditar agregados corrigidos por partes triviais | `teorias/auditoria_agregados_corrigidos_triviais_v1.md` + `validacoes/auditoria_agregados_corrigidos_triviais.py` + `resultados/auditoria_agregados_corrigidos_triviais.txt`; candidatos globais obvios no gate `p=61,73,89,97`: `sum_positive+|D4|` falha em `p=97` com residuo `8`, `sum_positive+|D4|-2^14*N_all_positive` e tautologico, `sum_positive-2^14*N_all_positive` resta `-|D4|`; nenhum residuo nao trivial; sem `X_k` ou `W_3` |
| S1-309 | T4 | P1 | DONE | Mapear estratos nao globais apos pivot dos agregados triviais | `teorias/mapa_estratos_nao_globais_s1_309_v1.md` + `validacoes/mapa_estratos_nao_globais_s1_309.py` + `resultados/mapa_estratos_nao_globais_s1_309.txt` + `resultados/mapa_estratos_nao_globais_s1_309.csv`; apos S1-310, gate completo `p=61,73,89,97`: cinco agrupamentos simples de `e7+e8` por `(zeros,negs)` falham em `29/29` linhas; nenhum candidato por `negs` simples; sem `X_k` ou `W_3` |
| S1-310 | T4 | P1 | DONE | Gerar tabela granular `p=97` por estratos de sinais | `teorias/granular_p97_estratos_sinais_v1.md` + `validacoes/granular_p97_estratos_sinais.cpp` + `validacoes/granular_p97_estratos_sinais.exe` + `resultados/granular_p97_estratos_sinais.txt` + `resultados/granular_p97_estratos_sinais.csv`; `d4_ok=True`, `pattern_count=15`, `N_all_positive=1680`, `grau7_res=68`, `grau8_res=48`, `e7+e8_res=24`, `sum_positive_res=8`, `produto_formula_res=8`; sem `X_k` ou `W_3` |
| S1-311 | T4 | P1 | READY | Testar graus/caudas com gate completo apos falha por `negs` simples | Usar `p=61,73,89,97` para testar graus individuais e caudas `8..14`; criterio: candidato deve fechar nos quatro primos e declarar se depende de massa all-positive; se falhar ou colapsar para identidade, pivotar para orbitas; sem `X_k` ou `W_3` |

## Fila atual priorizada

1. Testar graus/caudas com gate completo apos falha por `negs` simples.
2. Se graus/caudas falharem, pivotar para orbitas ou decomposicoes que nao dependam apenas de contagem de negativos.
3. Manter `e7+e8`, `sum_{d>=1}e_d`, correcoes globais obvias e agrupamentos simples por `negs` como recortes refutados/tautologicos.
4. Manter `X_k/W_3` bloqueados ate haver prova local e validacao alem de seis primos.
5. Desbloquear `c_6/W_3` apenas depois dos gates em `teorias/preparacao_c6_w3_bloqueada.md` e `teorias/gates_c6_w3_v1.md`.

### GATE DE TAUTOLOGIA (obrigatorio para todo o trabalho de c_6/W_3 em `exploratorio_c6/`)

> Adicionado em 2026-07-20 apos recuperar a retratacao do c_7 (P-016/R-13). AGENTS.md §44.

Antes de QUALQUER regressao/LLL/busca orbital que pretenda identificar invariante
modular em `c_6/W_3/c_7`:

1. Rodar `validacoes/detector_tautologia_polinomial.js` sobre os candidatos; qualquer
   campo com residuo polinomial < 1e-9 e **tautologico** (poly puro em `p`, sem conteudo
   aritmetico) e deve ser **excluido** — foi assim que a formula falsa do c_7 nasceu.
2. Pre-filtro herdado e validado (re-derivado do `exp16_wht5_results.json` cru, 2026-07-20):
   das **12208 orbitas, 1062 sao poly puro em `p` (excluir), 11146 tem conteudo aritmetico**.
   (O rotulo gravado no dado, `orbitsFittingPoly=513`, usa classificacao diferente — usar 1062.)
3. Auditar qualquer formula candidata por contagem bruta com
   `exploratorio_c6/codigo/c7_independent_audit.py` (template 8 camadas, recuperado do c_7)
   e avalia-la em `p` NAO-primo. Se valer para composto/negativo/zero, e identidade formal — R0.
4. Verificacao ja feita (positiva): o dataset `W_3` (34 primos) passou no detector — `u`, `T5`,
   `I1..I3` sao aritmeticos, 0 tautologicos (`validacoes/auditoria_tautologia_c6_resultado.md`).
   Isso descarta a classe de erro do c_7; NAO valida `W_3(p)`.

## Checklist por sessao

Antes de iniciar:

- Verificar `SCHEDULER_PESQUISA.md`.
- Verificar `LOG.md`.
- Verificar se a tarefa esta `READY` ou justificar execucao.
- Declarar nivel de rigor esperado.

Durante:

- Manter artefatos dentro do lab.
- Separar hipotese, evidencia e conclusao.
- Registrar anomalias em vez de suaviza-las.

Antes de concluir:

- Atualizar estado da tarefa.
- Atualizar `LOG.md` se houve pesquisa tecnica.
- Listar arquivos criados/alterados.
- Registrar limitacao e proximo passo.

## Bloqueios conhecidos

| Bloqueio | Impacto | Desbloqueio |
| --- | --- | --- |
| `STATE.md` e `CLAIMS.md` globais ausentes | Nao ha auditoria contra registry de claims/retratacoes | Tratar README como hipotese interna e nao promover claims |
| Referencias historicas primarias ausentes | Risco de atribuir novidade a resultado conhecido | Localizar PDFs ou metadados verificaveis |
| Busca local por `K_5/c_3(Gamma)/T_5` sem precedente direto | Aumenta confianca negativa apenas no corpus local, nao na literatura total | Exige OCR completo de Carlitz e busca externa em cyclotomic numbers/quadratic residue patterns |
| Parnami-Agrawal-Rajwade 1982 sem OCR pesquisavel | Precedente primario forte para `A_ij`/Jacobi sums, mas leitura visual minima nao basta para auditoria completa | Paginas PNG legiveis extraidas; proximo: OCR/transcricao seletiva |
| Katre-Rajwade 1985/1987 sem OCR pesquisavel | Precedentes primarios fortes para problema ciclotomico, ordem 4/Jacobsthal e ordem 5, mas leitura visual minima nao basta para equivalencia com `c_3(Gamma)` | Paginas PNG legiveis extraidas; proximo: OCR/transcricao seletiva |
| Falta validacao `c_3/c_4` local | Resolvido para contagem direta, formulas fechadas e expansao por caracteres em 9 primos | Proximo: usar como baseline para `c_6` |
| Normalizacao `c_5` no README difere da incidencia | Red team R1 concluiu que `/20` falha na normalizacao nao orientada; `/40` passou | Nao editar README sem autorizacao |
| Carlitz 1956 sem OCR pesquisavel | Leitura visual minima nao achou precedente direto, mas a auditoria ainda nao e completa | Paginas PNG legiveis extraidas; proximo: OCR/transcricao seletiva |
| Anomalia mod 7 na camada `T_5` | Red team R1 falhou: efeito mod 7 nao superou shuffle; S1-234 nao fixou metrica nao-`T5` admissivel | Abandonar como motivacao ativa ate surgir metrica independente com predicao testavel |
| Orbitas `3F2` ainda sem valores hipergeometricos | Infraestrutura reproduz a tabela de orbitas para `k=2..8`, mas nao avalia `3F2` nem prova modularidade | Usar apenas como compressao quando houver termos internos mapeados para `X_k` |
| Possivel confusao entre `clique number` e numero de `k`-cliques | Pode misturar problemas distintos | Marcar explicitamente `omega(P_p)` vs `K_k(P_p)` nos fichamentos |

## Metricas de progresso

| Metrica | Alvo minimo |
| --- | --- |
| PDFs fichados | 16; EPS 1981 recuperado/validado; Buchaev-Tsfasman 2026 baixado/fichado; Brouwer-Martin 2021 baixado; Pech 2014 e Reichard 2014 baixados/extraidos como camada estrutural; Kovacikova 2018 baixado/fichado; CGS 1978 com metadados primarios localizados, PDF pendente; Wage 2006/Atanasov/Budden 2012 registrados como fontes externas, PDFs locais pendentes |
| Formulas extraidas com normalizacao | 5 |
| Validacoes exatas pequenas | 195 atingidas; 123 notas beta/consolidadas; 8 red teams formais (`sum_A V(A)->Q(p)->J(p)`, Selberg split/full, prova `R5=(p-4)R4` via Legendre, orbitas `S_3` em `uv` do par grande, classes anharmonicas simples em `uv`, decomposicao dos nucleos `x` do par grande, prova das somas duplas do kernel `x`, metrica nao-`T5` para anomalia mod 7); busca externa direta de precedencia `K_5/c_3` concluida sem precedente encontrado; EPS 1981 validado para `K_4` por aresta; busca EPS/ciclotomica refinou a cadeia `K_4 <-> G_2(q) <-> 64 somas`, ainda sem `K_5` direto; Brouwer-Martin classificado como adjacencia de intersecao tripla; Pech/Reichard/Kovacikova/CGS classificados como adjacencia estrutural; red team `Gamma` SRG refutou rota direta de subconstituinte; parametros de Kovacikova em Paley agora separam exatamente `u` e `T5` via duas combinacoes lineares R2 beta; `T5_linear` reescrito como soma ponderada por tipos induzidos de 5 vertices, expandido em caracteres e reduzido a 31 classes de suporte; classe vertical `01ef` fechada como `K5` menos matching de tamanho 2, com `C_01ef=p(p-1)T5/512`; pares residuais nao cancelam booleanamente, nao sao SRG gerais e nao cancelam termo a termo; par pequeno fechado R3; par grande comprimido como `K5*(sum_brooms - 2*sum_wedges)`, normalizado afimmente, expandido em 90 suportes/21 classes `S_3`, separado em 15 nucleos `x` via `u=y/x,v=z/x`, rotas locais por `S_3`/classe anharmonica simples refutadas, fechado como `6` nucleos zero, `8` copias de `A_x=-6u_p-12` e um excepcional `-8A_x`, portanto `00bb+00ff=0` localmente; cadeia global `512` reapresentada com auditoria documental de dependencias; normalizacao global `c_3(Gamma)=S_512/3072` e `K_5=p(p-1)S_512/122880` promovida localmente por v2 R3 apos auditoria ate `p=149`; equivalencia estrutural externa `K_5(P_q)=q/5 K_4(G_2(q))` localizada e auditada localmente como `K4(G2)=(p-1)S_512/24576`; busca de formula externa para `K_4(G_2)` em ABLMP foi negativa: fonte enumera `K_3(G_2)`/`K_4(G)`, nao `K_4(G_2)`/`K_5(G)`; varredura de citacoes identificou colisao critica de notacao entre `G_2(q)` induzido nos quadrados e `Γ(2,q)`/Paley completo; busca com termos sem notacao ambigua tambem nao localizou formula fechada externa para `K_4(G_2)` induzido; consolidacao de precedencia passou como R2 documental: precedencia estrutural sim, formula direta nao encontrada no corpus auditado, originalidade nao provada; fator de incidencia `/40` provado por dupla contagem independente de `S_512`; gates de `c_6/W_3` preparados e auditados, sem validar `W_3`, proximo passo incidencia `/60`; plano final de auditoria de precedencia `K_5/c_3/T5` auditado documentalmente; Katre-Rajwade 1985 ordem `5` transcrito seletivamente e classificado como adjacencia ciclotomica sem precedente direto; Dickson 1935 localizado como precedencia parcial para ciclotomia de ordem `5`; Dickson `e=20` transcrito parcialmente como adjacencia de ordem composta; acesso aos artigos `T` e `D` bloqueado/auditado sem texto integral local; rota linear por base ciclotomica de ordem `20` refutada neste modelo; auditoria de promocao decidiu R3 bruto + R2/R3 normalizacao + R3 incidencia, resolvida por nota v2; metricas simples de irregularidade de `Gamma` nao explicam a direcao transversal; anomalia mod 7 abandonada como motivacao ativa ate existir metrica independente de `T5` |
| Primos testados por validacao | 9 em cada validacao `c_3/c_4`; 8 na validacao `c_5/T_5` |
| Red teams executados | 6 registrados na metrica historica: normalizacao `c_5`; normalizacao `S_512 -> c_3(Gamma)`; mod 7 em `T_5`; protocolo mod 7 geral formalizado; falha inicial/correcao de dominio em orbitas `3F2`; prova das somas duplas do kernel `x` |
| Claims promovidos | 1: `R5=(p-4)R4` e fechamento do par residual pequeno `00b7+03ff=0` em `p == 1 mod 4`, via prova Legendre + auditoria final |

## Regra de promocao

- `R0`: ideia ou conexao sem teste.
- `R1`: validacao minima em casos pequenos.
- `R2`: sinal positivo com reproducao parcial e documento beta.
- `R3`: prova formal completa ou reproducao independente conforme protocolo.
- `R4`: pronto para artigo, com referencias, red team, reproducao e comparacao rigorosa.

Estado atual da frente pelo scheduler: `R1` para a base combinatoria `K_3/K_4(P_p)` e para a ponte beta `c_5/T_5`; a identidade auxiliar `J(p)=2u` esta em `R3` (composicao de seis elos R3 + lema de paridade interno, 2026-07-18); anomalia mod 7 falhou na metrica `T_5`; `c_6+` e `W_3(p)` permanecem `R0/R1` e bloqueados.

## obsidian/labs/sato_tate_vertical_cliques/STATUS_GLOBAL_POS_512.md

# Status Global Pos-Fechamento 512

Autor intelectual da frente: Guilherme Farias Lima.

Data: 2026-07-26.

## Status Executivo

A frente tem uma cadeia local fechada para:

```txt
S_512 -> c_3(Gamma) -> K_5(P_p)
```

no escopo:

```txt
p == 1 mod 4.
```

O resultado normalizado atual e:

```txt
S_512(p)=p^3 - 54p^2 + 866p - 3579 + 12u_p p - 228u_p + 15T5(p),
```

```txt
c_3(Gamma)=S_512/3072,
```

```txt
K_5(P_p)=p(p-1)S_512/122880.
```

## Fechado Localmente

### Mapa bruto `512`

Status: R3 local de contabilidade global.

Evidencia:

```txt
teorias/mapa_complemento_512_masks_final_v1.md
validacoes/auditoria_mapa_complemento_512_final.py
resultados/auditoria_mapa_complemento_512_final.txt
```

Auditoria:

```txt
total_masks=512
total_unique=512
unresolved_total=0
partition_ok=True
status_global: PASSOU
```

### Classe vertical `01ef`

Status: fechada localmente como componente `T5`.

Resultado:

```txt
C_01ef = p(p-1)T5/512.
```

Evidencia:

```txt
teorias/prova_sublema_01ef_t5_v1.md
resultados/validacao_classe_vertical_01ef.txt
resultados/validacao_reducao_afim_01ef_t5.txt
resultados/auditoria_normalizacao_externa_01ef.txt
resultados/validacao_bordas_diagonais_01ef_t5.txt
```

### Par residual pequeno

Status: R3 local.

Resultado:

```txt
00b7 + 03ff = 0.
```

Mecanismo:

```txt
R5=(p-4)R4.
```

Evidencia:

```txt
teorias/prova_r5_r4_via_legendre_lambda_v1.md
resultados/auditoria_fechamento_r5_r4_par_residual.txt
```

### Par residual grande

Status: R3 local.

Resultado:

```txt
00bb + 00ff = 0.
```

Mecanismo:

```txt
6 nucleos zero + 8A_x - 8A_x = 0.
```

Evidencia:

```txt
teorias/prova_fechamento_par_residual_grande_v1.md
resultados/auditoria_fechamento_par_residual_grande.txt
```

## Normalizado Localmente

Status: R3 local de normalizacao/composicao.

Resultado:

```txt
c_3(Gamma)=S_512/3072,
K_5(P_p)=p(p-1)S_512/122880.
```

Evidencia:

```txt
teorias/normalizacao_global_s512_c3_gamma_k5_v1.md
validacoes/auditoria_normalizacao_global_s512_k5.py
resultados/auditoria_normalizacao_global_s512_k5.txt
teorias/normalizacao_global_s512_c3_gamma_k5_v2.md
validacoes/auditoria_normalizacao_global_s512_k5_v2.py
resultados/auditoria_normalizacao_global_s512_k5_v2.txt
```

Auditoria:

```txt
status_global: PASSOU
alternativa_S512_div_512_como_c3_refutada: 11
alternativa_K5_fator20_refutada: 11
alternativa_soma_ordenada_como_c3_refutada: 11
bases_PASSOU=3/3
decisao: R3 local para normalizacao/composicao; precedencia historica permanece aberta
```

## Pendente

### Precedencia historica

Status: aberta.

Conclusao permitida:

```txt
Nao foi encontrado precedente direto no corpus local auditado.
```

Conclusao proibida:

```txt
Formula original.
```

Motivo: ausencia de precedente encontrado nao prova originalidade. Ainda ha
fontes primarias com OCR/transcricao incompleta.

Arquivos relevantes:

```txt
referencias/AUDITORIA_PRECEDENCIA_FINAL_K5_C3_T5_PLANO.md
validacoes/auditoria_plano_precedencia_final_k5_c3_t5.py
resultados/auditoria_plano_precedencia_final_k5_c3_t5.txt
referencias/PRECEDENCIA_C5_T5.md
referencias/AUDITORIA_EVANS_PULHAM_SHEEHAN_1981.md
referencias/TRANSCRICAO_CARLITZ_1956_EQUACAO_DIAGONAL.md
referencias/TRANSCRICAO_PARNAMI_AGRAWAL_RAJWADE_1982_AIJ_JACOBI.md
referencias/TRANSCRICAO_KATRE_RAJWADE_1985_ORDEM5.md
validacoes/auditoria_transcricao_katre_rajwade_1985_ordem5.py
resultados/auditoria_transcricao_katre_rajwade_1985_ordem5.txt
referencias/BUSCA_DICKSON_1935_CICLOTOMIA_ORDEM5.md
validacoes/auditoria_busca_dickson_1935_cicotomia_ordem5.py
resultados/auditoria_busca_dickson_1935_cicotomia_ordem5.txt
referencias/TRANSCRICAO_DICKSON_1935_COMPOSITE_E20.md
validacoes/auditoria_transcricao_dickson_1935_composite_e20.py
resultados/auditoria_transcricao_dickson_1935_composite_e20.txt
referencias/AUDITORIA_ACESSO_DICKSON_1935_T_D.md
validacoes/auditoria_acesso_dickson_1935_t_d.py
resultados/auditoria_acesso_dickson_1935_t_d.txt
teorias/red_team_base_ciclotomica_ordem20_s512_v1_beta.md
validacoes/auditoria_s512_base_ciclotomica_ordem20.py
resultados/auditoria_s512_base_ciclotomica_ordem20.txt
teorias/auditoria_promocao_s512_c3_k5_v1.md
validacoes/auditoria_promocao_s512_c3_k5.py
resultados/auditoria_promocao_s512_c3_k5.txt
referencias/BUSCA_K4_G2Q_FOUR_CLIQUES_2026-07-27.md
validacoes/auditoria_k4_g2q_equivalencia_k5.py
resultados/auditoria_k4_g2q_equivalencia_k5.txt
referencias/BUSCA_FORMULA_K4_G2Q_2026-07-27.md
validacoes/auditoria_busca_formula_k4_g2q.py
resultados/auditoria_busca_formula_k4_g2q.txt
referencias/VARREDURA_CITACOES_ABLMP_K4_G2Q_2026-07-28.md
validacoes/auditoria_varredura_citacoes_ablmp_k4_g2q.py
resultados/auditoria_varredura_citacoes_ablmp_k4_g2q.txt
referencias/BUSCA_TERMOS_SEM_NOTACAO_K4_G2Q_2026-07-28.md
validacoes/auditoria_busca_termos_sem_notacao_k4_g2q.py
resultados/auditoria_busca_termos_sem_notacao_k4_g2q.txt
referencias/CONSOLIDACAO_PRECEDENCIA_K5_C3_T5_2026-07-28.md
validacoes/auditoria_consolidacao_precedencia_k5_c3_t5.py
resultados/auditoria_consolidacao_precedencia_k5_c3_t5.txt
red_team/metrica_nao_t5_anomalia_mod7_v1.md
validacoes/auditoria_metrica_nao_t5_anomalia_mod7.py
resultados/auditoria_metrica_nao_t5_anomalia_mod7.txt
teorias/gates_c6_w3_v1.md
validacoes/auditoria_gates_c6_w3.py
resultados/auditoria_gates_c6_w3.txt
referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md
```

Proxima acao tecnica:

```txt
Buscar por `K_4(G_2(q))` e `four cliques in quadratic-residue induced
subgraph`, pois isso pode ser equivalente historico a uma normalizacao global
de `K_5(P_p)`.
```

Nota: Katre-Rajwade 1985 foi classificado como adjacencia ciclotomica/Jacobi,
nao como precedente direto. A ordem `5` da fonte e ordem multiplicativa de
classes de quinta potencia, enquanto `K_5` no lab e tamanho de clique.

Nota adicional: Dickson 1935 foi localizado como fonte primaria para ciclotomia
quintica, mas ainda sem transcricao local. Isso e precedencia parcial de
linguagem/metodo, nao precedencia direta de `K_5/c_3(Gamma)`.

Nota sobre ordem composta: `Cyclotomy When e Is Composite` foi transcrito
parcialmente no caso `e=20`. A fonte mostra adjacencia real entre ordens `4` e
`5`, mas ainda nao fornece formula direta para `K_5/c_3(Gamma)`.

Nota de acesso: os artigos principais `T` e `D` de Dickson 1935 foram
confirmados por metadados, mas o texto integral nao esta no lab. A auditoria
nao permite concluir nem precedente direto nem ausencia global.

Nota computacional: a rota linear gerador-invariante por orbitas de `A_ij` de
ordem `20` foi refutada neste modelo para `T5` e `S_512`. Isso enfraquece uma
equivalencia linear simples com ciclotomia de ordem composta, mas nao substitui
a leitura textual de Dickson.

Nota estrutural: Atanasov-Budden-Huyck-Wage foi localizado como precedencia
para a equivalencia `K_5(P_q)=q/5 K_4(G_2(q))`, onde `G_2(q)` e o subgrafo de
Paley induzido nos quadrados nao nulos. A auditoria local confirmou
`K_4(G_2(p))=(p-1)S_512/24576` para 15 primos. Ainda nao foi localizada formula
fechada externa para `K_4(G_2(q))`.

Nota de busca negativa: a leitura seletiva de Atanasov-Budden-Lambert-Murphy-
Penland confirmou que a enumeracao explicita da fonte vai ate `K_3(G_2(q))`,
equivalente a `K_4(G(q))`. Isso nao e a formula necessaria para `K_4(G_2(q))`,
equivalente a `K_5(G(q))`. Proxima busca: citacoes e fontes derivadas.

Nota de notacao: a varredura de citacoes encontrou uma colisao critica. Em
ABLMP, `G_2(q)` e o subgrafo induzido nos quadrados nao nulos; em
Dawsey-McCarthy/Gallo-Videla, `Γ(2,q)` ou `G_2(q)` pode denotar o grafo de Paley
completo em `F_q`. Formulas externas para `K_4(Γ(2,q))` nao sao formulas para
`K_4(G_2(q))` no sentido ABLMP.

Nota de busca textual: a busca com termos sem notacao ambigua (`4-cliques in
the subgraph induced by nonzero squares`, `induced subgraph on quadratic
residues`) tambem nao localizou formula fechada externa para `K_4(G_2(q))`
induzido. Conclusao atual permitida: sem precedente direto encontrado no corpus
auditado. Conclusao proibida: ausencia historica global ou originalidade
provada.

Nota consolidada: a etapa automatica de precedencia foi consolidada como R2
documental. Resultado: precedencia estrutural encontrada para
`K_5(P_q)=q/5 K_4(G_2(q))`; formula fechada direta para `S_512/c_3/T5/K_5` nao
foi encontrada no corpus auditado; originalidade nao esta provada. Proximo passo
tecnico sugerido: sair da busca web repetitiva e definir uma metrica nao-`T5`
para a anomalia mod 7, ou preparar os gates de `c_6/W_3`.

Nota mod 7: S1-234 concluiu que nenhuma metrica nao-`T5` admissivel esta
disponivel no estado atual. `S_512`, `c_3(Gamma)`, `K_5(P_p)` e `K_4(G_2(p))`
sao reparametrizacoes de `T5` apos controlar `p,u`; as metricas simples de
irregularidade de `Gamma` seguem inconclusivas. Decisao operacional: abandonar
a anomalia mod 7 como motivacao ativa ate surgir metrica independente com
predicao testavel.

Nota c6/W3: os gates operacionais foram consolidados e auditados. A frente
continua bloqueada para claims positivos de `W_3`; o unico proximo passo
permitido e combinatorio: provar/auditar a incidencia
`K_6(P_p)=p(p-1)c_4(Gamma_e)/60` ou contar diretamente casos pequenos para
validar esse fator.

Nota incidencia K6: S1-236 provou e auditou a normalizacao
`K_6(P_p)=p(p-1)c_4(Gamma_e)/60` por dupla contagem de incidencias
`(aresta,K_6)`. A auditoria direta passou em 10 primos, com contagem direta de
`K_6` em 9 casos e caso nao nulo `p=97` (`K6=10864`, `c4(Gamma_e)=70`). O fator
alternativo `/30` foi refutado no caso nao nulo. Isso nao valida `W_3`.

Nota Xk c6/W3: S1-237 criou e auditou um contrato de entrada para indices
`X_k`. Resultado: `PASSOU`, `termos_admitidos=0`. Isso significa que a
infraestrutura de orbitas continua disponivel, mas nenhum candidato antigo de
`exploratorio_c6` foi admitido como mapa valido de `c_6/W_3`; qualquer termo
futuro deve nascer de `c_4(Gamma_e)` com mudanca de variaveis, bordas e
normalizacao documentadas.

Nota tabela c4/K6: S1-238 gerou tabela bruta de `c_4(Gamma_e)` e `K_6` por
incidencia `/60` para 38 primos `p == 1 mod 4` ate `401`. Resultado:
`PASSOU`, 11 contagens diretas de `K_6` conferidas, uma delas nao nula
(`p=97`). A primeira linha com `c4(Gamma_e)>0` ocorre em `p=97`; a faixa
inicial de zeros foi registrada como anomalia de escala finita, nao como
motivacao modular.

Nota primeiro termo c4: S1-239 isolou o termo constante da expansao de
`c_4(Gamma_e)`. Na escala inteira `M4=24*2^14*c4(Gamma_e)`, o termo constante e
`C0=(p-2)(p-3)(p-4)(p-5)`, isto e, o tamanho do dominio ordenado `D4` apos
remover `0,1` e diagonais. Resultado `PASSOU`. Isso fixa bordas/dominio, mas
nao e termo aritmetico e nao valida `W_3`.

Nota termos lineares c4: S1-240 fechou os 14 termos lineares de `M4`.
Resultado `PASSOU`: os 8 termos ancorados `chi(x_i)` e `chi(x_i-1)` valem
`-(p-3)(p-4)(p-5)` cada; os 6 termos internos `chi(x_i-x_j)` valem
`2(p-4)(p-5)` cada. A soma linear total e
`-4(p-4)(p-5)(2p-9)`. Isso ainda e combinatorio/borda; `W_3` segue bloqueado.

Nota classificacao quadratica c4: S1-241 classificou os 91 termos quadraticos
de `M4` em 7 classes de incidencia sob `S4` e troca global `0<->1`: Q1, Q2,
Q3, Q4, Q5, Q6, Q7, com multiplicidades `4,12,12,24,24,12,3`. A auditoria
confirmou que as orbitas preservam a classe e que os valores sao constantes
por classe em `p=5,13,17,29`. Resultado `PASSOU`. A etapa classifica os termos,
mas ainda nao deriva formulas fechadas e nao valida `W_3`.

Nota formulas Q1/Q2/Q3: S1-242 derivou e auditou as tres classes quadraticas
apenas ancoradas. Resultado `PASSOU` em 7 primos `p == 1 mod 4` ate `53`:
`Q1=Q2=-(p-3)(p-4)(p-5)` e `Q3=2(p-4)(p-5)`. O controle de diagonal mostrou
que nao remover `x1=x2` daria valores errados para Q2/Q3. Isso fecha apenas o
subbloco ancorado; `Q4/Q5/Q6/Q7` e `W_3` permanecem sem validacao positiva.

Nota formulas Q4/Q5/Q6/Q7: S1-243 derivou e auditou as quatro classes
quadraticas com arestas internas. Resultado `PASSOU` em 7 primos `p == 1 mod 4`
ate `53`: `Q4=Q6=-(p-3)(p-4)(p-5)` e `Q5=Q7=2(p-4)(p-5)`. Junto com S1-242,
todo o grau 2 de `M4` colapsa em dois polinomios:
`Q1=Q2=Q4=Q6` e `Q3=Q5=Q7`. Isso sugere que a camada quadratica ainda e
combinatoria/polinomial; nao ha validacao positiva de `W_3`.

Nota bloco quadratico total c4: S1-244 consolidou as multiplicidades das sete
classes quadraticas e auditou a soma direta dos 91 pares. Resultado `PASSOU` em
7 primos `p == 1 mod 4` ate `53`:
`B2=(p-4)(p-5)(234-52p)`. As multiplicidades efetivas sao `52` no polinomio
negativo `-(p-3)(p-4)(p-5)` e `39` no polinomio positivo `2(p-4)(p-5)`. Isso
fecha o grau 2 como camada polinomial; graus `>=3` e `W_3` seguem sem validacao
positiva.

Nota prefixo polinomial c4: S1-245 comparou `C0+L_total+B2` com a tabela bruta
S1-238. Resultado `PASSOU`: `P2=(p-4)(p-5)(p^2-65p+276)` e a tabela residual
`R_ge3=M4-P2` foi salva em `resultados/prefixo_polinomial_c4_gamma.csv`.
Anomalia operacional: `R_ge3` nao e sempre divisivel por `(p-4)(p-5)` e muda de
sinal na tabela. Isso mostra que o saldo de graus `>=3` tem bordas/diagonais
menos triviais; ainda nao ha validacao positiva de `W_3`.

Nota fatores do residuo ge3: S1-246 testou divisibilidades simples de
`R_ge3`. Resultado `PASSOU`: nenhum fator de borda `p-a` ou par `(p-a)(p-b)`
passou em todas as 37 linhas com residuo nao nulo. A unica normalizacao
constante detectada no conjunto foi `gcd=48` (`2^4*3`). Isso indica que nao ha
fator de borda simples a remover antes da proxima etapa; `W_3` segue sem
validacao positiva.

Nota classificacao quartica c4: S1-255 particionou os `binom(14,4)=1001`
termos quarticos de `M4` em 40 orbitas sob `S4` e troca global `0<->1`.
Resultado `PASSOU`: histograma de tamanhos `{2:1, 3:1, 6:2, 8:3, 12:6,
24:17, 48:10}`; valores constantes por orbita foram auditados em `p=5,13,17`.
A classificacao foi salva em `resultados/classificacao_quartica_c4_gamma.csv`.
Ainda nao ha formulas fechadas para grau 4 e `W_3` segue sem validacao
positiva.

Nota quarticas tamanho 48: S1-256 fechou as 10 orbitas quarticas de tamanho
48, cobrindo 480 dos 1001 termos de grau 4. Resultado `PASSOU`: 3 orbitas
valem `(p-5)(p-7)`, 5 orbitas valem `2(p-4)(p-5)` e 2 orbitas valem
`-6(p-5)`. O subtotal agregado corrigido e `48(p-5)(13p-73)`. A auditoria testou
constancia orbital em `p=5,13,17` e formulas/subtotal em
`p=5,13,17,29,37,41,53`. Ainda nao ha consolidacao do grau 4 total e `W_3`
segue sem validacao positiva.

Nota quarticas tamanho 24: S1-257 fechou as 17 orbitas quarticas de tamanho
24, cobrindo mais 408 termos. Resultado `PASSOU`: 7 orbitas valem
`(p-5)(p-7)`, 6 orbitas valem `2(p-4)(p-5)`, 3 orbitas valem `-6(p-5)` e uma
orbita isolada vale `-(p-3)(p-4)(p-5)`. O subtotal e
`-24(p-5)(p^2-26p+127)`. Junto com S1-256, 888/1001 termos quarticos estao
fechados como polinomios de borda. Ainda nao ha consolidacao do grau 4 total e
`W_3` segue sem validacao positiva.

Nota subtotal quartico 48+24: S1-258 consolidou as 27 orbitas fechadas em
S1-256/S1-257. Resultado `PASSOU`: cobertura `888/1001` termos e subtotal
`-24(p-5)(p^2-52p+273)`. A auditoria capturou e corrigiu um erro algebrico no
registro anterior de `S4_48`: a forma correta e `48(p-5)(13p-73)`, nao
`48(13p^2-158p+485)`. Ainda restam 13 orbitas quarticas e `W_3` segue sem
validacao positiva.

Nota quarticas tamanho 12: S1-259 fechou as 6 orbitas quarticas de tamanho 12,
cobrindo mais 72 termos. Resultado `PASSOU`: `S4_12=72(p-7)(p-5)` e a
cobertura acumulada `48+24+12` chegou a `960/1001` termos, com subtotal
`-24(p-49)(p-6)(p-5)`. Ainda restam 7 orbitas quarticas pequenas, totalizando
41 termos, e `W_3` segue sem validacao positiva.

Nota bloco quartico total: S1-260 fechou as 7 orbitas quarticas pequenas
restantes e consolidou todos os `1001/1001` termos de grau 4. Resultado
`PASSOU`: `B4=-33(p-5)(p^2-43p+224)`. As orbitas pequenas foram auditadas por
constancia em `p=5,13,17`; representantes e bloco total passaram em
`p=5,13,17,29,37,41`. Assim, os graus `0..4` de `M4` estao polinomiais; `W_3`
segue sem validacao positiva e qualquer residuo aritmetico deve ser procurado
em grau `>=5`.

Nota prefixo quartico c4: S1-261 comparou
`P4=C0+L_total+B2+B3+B4` com a tabela bruta S1-238. Resultado `PASSOU`: o novo
residuo `R_ge5=M4-P4` foi salvo em `resultados/prefixo_quartico_c4_gamma.csv`.
O gcd nao nulo caiu para `24`; `R_ge5` nao e universalmente divisivel por `48`,
por `p-5` nem por `(p-4)(p-5)`, e ainda muda de sinal. Isso impede impor uma
normalizacao de borda antes de testar fatores finos. `W_3` segue sem validacao
positiva.

Nota fatores do residuo ge5: S1-262 testou fatores finos de `R_ge5`. Resultado
`PASSOU`: gcd global, por sinal e por `c4=0/naozero` e sempre `24`; os unicos
fatores constantes universais testados sao `2`, `4`, `8`, `3` e `24`.
Nenhum fator de borda `p-a` nem par `(p-a)(p-b)` passa nas 37 linhas nao nulas.
Logo nao ha normalizacao de borda segura antes da classificacao de grau 5.
`W_3` segue sem validacao positiva.

Nota classificacao quintica c4: S1-263 particionou os `binom(14,5)=2002`
termos quinticos de `M4` em 68 orbitas sob `S4` e troca global `0<->1`.
Resultado `PASSOU`: histograma `{4:2, 6:3, 8:1, 12:4, 24:36, 48:22}` e
constancia por classe auditada em `p=5,13`. A classificacao foi salva em
`resultados/classificacao_quintica_c4_gamma.csv`. Ainda nao ha formulas de
grau 5 e `W_3` segue sem validacao positiva.

Nota classificacao cubica c4: S1-247 particionou os `binom(14,3)=364` termos
cubicos de `M4` em 18 orbitas sob `S4` e troca global `0<->1`. Resultado
`PASSOU`: multiplicidades `4:2, 8:1, 12:7, 24:5, 48:3`; valores constantes por
orbita foram auditados em `p=5,13,17`. A classificacao foi salva em
`resultados/classificacao_cubica_c4_gamma.csv`. Ainda nao ha formulas fechadas
para grau 3 e `W_3` segue sem validacao positiva.

Nota de rigor: a auditoria de promocao decidiu nao tratar a cadeia normalizada
como R3 homogenea antes da nota `v2`. A nota `v2` foi criada e validada, entao
o status operacional agora e: `S_512` bruto R3 local, incidencia `/40` R3
local, normalizacao/composicao final R3 local. A precedencia historica continua
aberta e separada.

### Incidencia `/40`

Status: fechada localmente por dupla contagem.

Resultado:

```txt
K_5(P_p)=p(p-1)c_3(Gamma)/40.
```

Evidencia:

```txt
teorias/prova_incidencia_k5_fator_40_v1.md
validacoes/auditoria_incidencia_k5_fator_40.py
resultados/auditoria_incidencia_k5_fator_40.txt
```

Motivo: a prova conta incidencias `(aresta,K_5)` de dois modos. O red team
mostrou que `/20` dobra os casos nao nulos.

### Incidencia `/60`

Status: fechada localmente por dupla contagem.

Resultado:

```txt
K_6(P_p)=p(p-1)c_4(Gamma_e)/60.
```

Evidencia:

```txt
teorias/prova_incidencia_k6_fator_60_v1.md
validacoes/auditoria_incidencia_k6_fator_60.py
resultados/auditoria_incidencia_k6_fator_60.txt
```

Motivo: a prova conta incidencias `(aresta,K_6)` de dois modos. A auditoria
confirmou a igualdade em primos pequenos e incluiu contagem direta nao nula em
`p=97`.

## Bloqueado

### `c_6/W_3`

Status: bloqueado.

Motivo: o material `exploratorio_c6/` contem historico de sobreajuste e
retracoes. Nenhum valor de la deve ser usado como evidencia positiva sem
revalidacao propria.

Gates obrigatorios:

```txt
teorias/preparacao_c6_w3_bloqueada.md
SCHEDULER_PESQUISA.md - GATE DE TAUTOLOGIA
```

Antes de qualquer regressao/LLL/busca orbital:

1. Rodar detector de tautologia.
2. Separar campos polinomiais puros.
3. Auditar contra contagem bruta independente.
4. Mapear termos hipergeometricos para indices `X_k`.
5. Fixar normalizacao de `K_6` antes de comparar com `W_3`.

## Riscos Atuais

1. **Precedencia:** fontes primarias ainda nao estao totalmente auditadas.
2. **Normalizacao combinatoria para cliques maiores:** `/40` esta fechado para
   `K_5` e `/60` esta fechado para `K_6`; fatores para `K_7+` ainda nao estao
   definidos.
3. **Escopo:** resultados valem no lab para `p == 1 mod 4`.
4. **Dependencias:** se `J(p)=2u_p` for rebaixado, varios blocos com `u_p`
   devem ser reavaliados.
5. **Artefatos antigos:** alguns resultados `.txt` contem bytes nulos
   intercalados; scripts documentais devem normalizar leitura.

## Proxima Acao Recomendada

Derivar formulas das orbitas quarticas de maior impacto antes de qualquer
`X_k`, orbitas hipergeometricas e formas modulares. A normalizacao `/60`, a
tabela bruta de S1-238, o termo constante de S1-239, o bloco linear de S1-240,
a classificacao quadratica de S1-241, as formulas Q1..Q7 de S1-242/243, o
bloco `B2` de S1-244, a tabela residual de S1-245, o diagnostico de fatores
S1-246 e o fechamento cubico S1-247..S1-252 agora podem ser usados como gates
combinatorios. S1-253 isolou `R_ge4=M4-(C0+L+B2+B3)`; o novo residuo tem gcd
`48`, muda de sinal e ainda nao tem fator universal `(p-4)(p-5)`. S1-254
confirmou que nenhum fator de borda `p-a` ou par `(p-a)(p-b)` divide todos os
residuos nao nulos; S1-255 reduziu os 1001 termos quarticos a 40 orbitas;
S1-256 fechou as 10 orbitas de tamanho 48 como polinomios de borda; S1-257
fechou as 17 orbitas de tamanho 24; S1-258 consolidou a cobertura quartica de
888/1001 termos e corrigiu a algebra de `S4_48`; S1-259 elevou a cobertura para
960/1001 termos; S1-260 fechou o grau 4 total como
`B4=-33(p-5)(p^2-43p+224)`; S1-261 isolou `R_ge5` com gcd `24` e sem fator de
borda universal; S1-262 confirmou que nao ha fator fino de borda em `R_ge5`.
S1-263 classificou os `binom(14,5)=2002` termos quinticos em 68 orbitas.
S1-264 diagnosticou as 22 orbitas quinticas de tamanho 48: 12 fecham em
familias de borda (`(p-5)(p-7)` e `-6(p-5)`) com subtotal parcial
`288(p-5)(p-13)`. S1-265 ajustou as 10 remanescentes: 8 orbitas seguem
`2u_p-4p+26` e 2 orbitas seguem `-2(p-5)(u_p+2)`, com `p=53` como holdout.
S1-266 consolidou esse bloco como
`S5_48=96(3p^2-74p+319-2u_p(p-9))`, auditado por soma direta dos
representantes em `p=13,17,29,37,41,53`. S1-267 fechou experimentalmente as
36 orbitas quinticas de tamanho 24 por borda e `u_p`, com
`S5_24=96(4p^2-pu_p-71p+11u_p+273)`. S1-268 consolidou
`S5_48_24=96(7p^2-145p+592-3p u_p+29u_p)`, cobrindo `1920/2002` termos
quinticos. S1-269 fechou as 4 orbitas quinticas de tamanho 12 por borda e
`u_p`, com `S5_12=24(p^2-14p+4u_p+57)`. S1-270 passou com
`S5_48_24_12=24(29p^2-12p u_p-594p+120u_p+2425)`, cobrindo `1968/2002`
termos, por soma direta em `p=13,17,29,37,41` e composicao de subtotais
auditados para `p=53` por limite de tempo. S1-271 fechou as 6 orbitas pequenas
finais e consolidou o bloco quintico total:
`B5=12(p^2u_p+58p^2-33p u_p-1198p+264u_p+4912)`. Nenhum termo `T5` foi
necessario no grau 5. S1-272 comparou o prefixo
`P5=C0+L+B2+B3+B4+B5` contra `M4` bruto e isolou `R_ge6`: gcd nao nulo `24`,
divisibilidade por `24` verdadeira, divisibilidade por `48`, `p-5` e
`(p-4)(p-5)` falsa. O primeiro residual nao zero ocorre em `p=13`, enquanto o
primeiro `c4` nao zero da tabela e `p=97`, o que marca uma anomalia de borda a
ser explicada antes de qualquer claim de `W_3`. S1-273 testou fatores finos de
`R_ge6`: gcd global/por sinal/por `c4=0/naozero` igual a `24`, exceto o
subestrato pequeno `c4=0` negativo com gcd `72`; nenhum fator de borda `p-a` ou
par `(p-a)(p-b)` sobreviveu em estratos robustos. O proximo passo e separar a
parte de `R_ge6` explicavel pelo estrato `c4=0` antes de classificar termos
sexticos. S1-274 testou essa rota e decidiu contra uma subtracao ajustada:
modelos constante, linear e quadratico em `1,p,u_p,p^2,pu_p,u_p^2` falharam em
holdout `0/10` no estrato `c4=0`. S1-275 classificou os
`binom(14,6)=3003` termos sexticos por orbitas sob `S4` e troca global
`0<->1`: foram `96` orbitas com histograma
`{1:1,4:1,6:3,8:2,12:11,24:38,48:40}`, e a constancia por classe passou em
`p=5,13`. S1-276 diagnosticou as 40 orbitas sexticas de tamanho `48`: todas
encaixaram em familias baseline com holdout `p=53` (`9` orbitas
`(p-5)(p-7)`, `14` orbitas `-6(p-5)`, `13` orbitas `2u_p-4p+26`, `2` orbitas
`-2(p-5)(u_p+2)`, `2` orbitas `4u_p-2p+22`). Nao apareceu familia nova nesse
bloco. S1-277 consolidou esse subtotal como
`S6_48=48(9p^2-4p u_p-256p+54u_p+1157)`, auditado em
`p=13,17,29,37,41,53`. O residuo parcial `R_ge7_parcial=R_ge6-S6_48` ainda
tem gcd `24` e sinais mistos, entao o bloco de tamanho `48` remove parte do
residuo mas nao isola estrutura nova. S1-278 diagnosticou as 38 orbitas
sexticas de tamanho `24`: todas fecharam em familias baseline com holdout
`p=53` (`12` orbitas `(p-5)(p-7)`, `12` orbitas `-6(p-5)`, `3` orbitas
`2(p-4)(p-5)`, `1` orbita `2u_p-4p+26`, `5` orbitas
`-2(p-5)(u_p+2)`, `5` orbitas `4u_p-2p+22`). S1-279 consolidou
`S6_24=24(18p^2-10p u_p-304p+72u_p+1136)`, auditado em
`p=13,17,29,37,41,53`. O residuo acumulado apos `S6_48+S6_24` ainda tem gcd
`24` e sinais mistos. S1-280 consolidou o subtotal acumulado `48+24`; a
formula inicialmente planejada com constante `+4600` falhou por diferenca
constante `-27600`, e a auditoria corrigiu para
`S6_48_24=24(36p^2-18p u_p-816p+180u_p+3450)`, que passou em
`p=13,17,29,37,41,53`. S1-281 diagnosticou as 11 orbitas sexticas de tamanho
`12`: todas fecharam em baseline com holdout `p=53` (`3` orbitas
`(p-5)(p-7)`, `4` orbitas `-6(p-5)`, `1` orbita `2(p-4)(p-5)`, `2` orbitas
`3(p-3)(p-5)`, `1` orbita `4u_p-2p+22`). S1-282 consolidou
`S6_48_24_12=12(83p^2-36p u_p-1760p+364u_p+7277)`, auditado em
`p=13,17,29,37,41,53`, cobrindo `2964/3003` termos sexticos. O residuo parcial
apos esses blocos ainda tem gcd `24` e sinais mistos. S1-283 diagnosticou as
7 orbitas sexticas pequenas (`39` termos): todas fecharam em baseline com
holdout `p=53` (`1` orbita `-6(p-5)`, `1` orbita `2(p-4)(p-5)`, `2` orbitas
`2u_p(p-4)(p-5)`, `2` orbitas `3(p-3)(p-5)`, `1` orbita `4u_p-2p+22`). O
S1-284 consolidou o bloco sextico total:
`B6=6(3p^2u_p+174p^2-99p u_p-3594p+792u_p+14736)`, auditado em
`p=13,17,29,37,41,53`. O novo residuo `R_ge7=M4-P6` ficou nao nulo nas 6
linhas auditadas, com gcd `96` e sinais mistos. S1-285 testou fatores finos:
o fator de borda `p-5` divide todos os residuos da amostra, nenhum par
`(p-a)(p-b)` sobrevive no range `[-20,80]`, e `gcd(R_ge7/(p-5))=8`. Os
aliases `p-33,p-49,p-77` sao tratados como frageis ate ampliacao. O proximo
passo e reparametrizar `R_ge7/(p-5)`; `W_3` continua sem validacao positiva.
S1-286 executou essa reparametrizacao: `R_ge7/(p-5)` tem gcd `8`, mas
`E7=R_ge7/(8(p-5))` tem gcd `1`; `(p-5)^2` falha; a base
`[1,p,u,p^2,pu]` falha em `6/6` leave-one-out; a quadratica total em
`[1,p,u,p^2,pu,u^2]` e apenas interpolacao de seis pontos. A conclusao e
`borda parcial`, nao formula subtraivel. O proximo passo e classificar grau
`7` por orbitas; `W_3` continua sem validacao positiva.
S1-287 classificou os `3432` termos de grau `7` em `108` orbitas sob `S4` e
troca global `0<->1`, com histograma `{8:6,12:18,24:36,48:48}`; as orbitas
foram completas e constantes em `p=5,13`. Em `p=13`, `108/108` classes foram
divisiveis por `p-5`, mas isso fica como diagnostico local. Proximo passo:
diagnosticar as orbitas setimas de tamanho `48`; `W_3` continua bloqueado.
S1-288 diagnosticou as `48` orbitas setimas de tamanho `48`: `34` encaixaram
em baseline conservador com holdout `p=53`, `14` ficaram
`SEM_AJUSTE_BASELINE`, e `40/48` falharam divisibilidade por `p-5` quando
testadas em todos os seis primos. Portanto, a leitura orbital forte do fator
`p-5` foi refutada nesse bloco; o fator fica como cancelamento agregado, nao
como fator universal por orbita. Proximo passo: tamanho `24`; `W_3` continua
bloqueado.
S1-289 diagnosticou as `36` orbitas setimas de tamanho `24`: `24` encaixaram
em baseline conservador com holdout `p=53`, `12` ficaram
`SEM_AJUSTE_BASELINE`, e `23/36` falharam divisibilidade por `p-5` em todos
os seis primos. Isso reforca que `p-5` nao e fator orbital geral nas camadas
grandes. Proximo passo: tamanho `12`; `W_3` continua bloqueado.
S1-290 diagnosticou as `18` orbitas setimas de tamanho `12`: `12` encaixaram
em baseline conservador com holdout `p=53`, `6` ficaram
`SEM_AJUSTE_BASELINE`, e `12/18` falharam divisibilidade por `p-5` em todos
os seis primos. O padrao confirma baseline parcial e fator `p-5` nao orbital
geral. Proximo passo: tamanho `8`; `W_3` continua bloqueado.
S1-291 diagnosticou as `6` orbitas setimas de tamanho `8`: `3` encaixaram
em baseline conservador com holdout `p=53`, `3` ficaram
`SEM_AJUSTE_BASELINE`, e `3/6` falharam divisibilidade por `p-5` em todos os
seis primos. Todos os tamanhos setimos agora foram diagnosticados; proximo
passo: consolidar por tamanhos antes de qualquer subtotal. `W_3` continua
bloqueado.
S1-292 consolidou os quatro diagnosticos setimos: `108` orbitas totais,
`73` com baseline, `35` `SEM_AJUSTE_BASELINE`, `78` falhas de `p-5`, e `5`
vetores sem-baseline recorrentes. O vetor dominante
`(-48,312,-912,2112,-600)` aparece em `11` classes e em todos os tamanhos.
Proximo passo: auditar esses vetores recorrentes antes de qualquer subtotal
setimo. `W_3` continua bloqueado.
S1-293 auditou o vetor dominante `(-48,312,-912,2112,-600)`: ele aparece em
`11` classes, com distribuicao `{48:1,24:3,12:4,8:3}` e peso orbital total
`192`. O valor individual falha `p-5` em `p=41`, mas a contribuicao ponderada
por tamanho orbital e divisivel por `p-5` nos seis primos auditados. O ajuste
LOO dos valores ponderados normalizados falhou em `6/6`, entao nao ha formula
promovida. Proximo passo: auditar os demais vetores recorrentes sem baseline.
`W_3` continua bloqueado.
S1-294 auditou todos os `5` vetores recorrentes `SEM_AJUSTE_BASELINE` do grau
`7`: o total sem-baseline e `35` classes, peso orbital total `1056`, e a
restauracao ponderada de `p-5` nao e geral. Apenas `2/5` vetores fecham em
todos os seis primos; `3/5` falham em `p=41`, e o agregado ponderado
sem-baseline tambem falha em `p=41` com residuo `24 mod 36`. Proximo passo:
isolar a falha `p=41` e testar cancelamento com baseline antes de subtotal
setimo. `W_3` continua bloqueado.
S1-295 isolou a falha `p=41`: as `73` orbitas baseline somadas tem residuo
`0 mod 36`, as `35` sem-baseline tem residuo `24 mod 36`, e o total das `108`
orbitas setimas tambem falha com residuo `24 mod 36`. Portanto nao ha
complemento baseline no diagnostico atual. Proximo passo: red team do dado
`p=41`, recomputando diretamente as classes responsaveis antes de qualquer
subtotal setimo. `W_3` continua bloqueado.
S1-296 fez red team direto de `p=41` nos `35` representantes sem-baseline:
sanity Legendre passou, nao houve divergencia contra CSVs, os tamanhos
orbitais dos representantes bateram, e o residuo ponderado `8448 mod 36 = 24`
foi reproduzido. Logo a falha nao e erro simples de CSV. Proximo passo:
auditar constancia por membros orbitais em `p=41`; se passar, testar
cancelamento com grau `8+`. `W_3` continua bloqueado.
S1-297 auditou constancia orbital em `p=41`: os `1056` membros das `35`
orbitas sem-baseline foram avaliados por padroes de sinais, sem divergencias
de tamanho, CSV ou valor por membro. O residuo `8448 mod 36 = 24` foi
reproduzido. Portanto a falha nao e erro de constancia orbital; o proximo passo
e testar se grau `8+` cancela o residuo setimo. `W_3` continua bloqueado.
S1-298 mediu diretamente os graus em `p=41`: `grau7=-147648` tem residuo
`24 mod 36`, `grau8=-129192` tem residuo `12 mod 36`, e `grau7+grau8` fecha
modulo `36`. A cauda `8..14` tambem tem residuo `12`, entao
`grau7+cauda8_14` fecha. Isso apoia a leitura local de corte por grau, mas nao
prova padrao geral. Proximo passo: repetir em `p=13,17,29,37,41,53`.
`W_3` continua bloqueado.
S1-299 repetiu a decomposicao por grau em `p=13,17,29,37,41,53`: `grau7+grau8`
fecha modulo `p-5` em todos os seis primos, assim como `grau7+cauda8_14` e a
soma de todos os graus positivos. Apenas `p=41` apresentou residuos
individuais nao nulos (`grau7=24`, `grau8=12` modulo `36`). Proximo passo:
buscar explicacao elementar por graus/complementos antes de qualquer formula.
`W_3` continua bloqueado.
S1-300 expressou `e_7+e_8` por padroes elementares `(zeros, negativos)`: o
fechamento modulo `p-5` foi reproduzido nos seis primos sem usar CSVs ou
orbitas. Em `p=13,17,29` o fechamento ocorre padrao a padrao; em
`p=37,41,53` depende de cancelamento entre padroes. Proximo passo: provar ou
refutar a congruencia das contagens de padroes. `W_3` continua bloqueado.
S1-301 testou explicacoes simples para os cancelamentos entre padroes: a soma
residual zero foi reproduzida, mas involucoes simples globais sao
insuficientes. `p=41` fecha por `n -> 15-n`; `p=37` e `p=53` exigem
agrupamentos pequenos nao canonicos. Proximo passo: ampliar a amostra de
primos antes de tentar prova de congruencia das contagens. `W_3` continua
bloqueado.
S1-302 ampliou a amostra para o primeiro primo maior planejado e encontrou um
contraexemplo experimental: em `p=61`, com sanity `D4` aprovado, `e7_res=40`,
`e8_res=0` e `e7+e8_res=40 mod 56`. Portanto o fechamento uniforme de
`e7+e8` modulo `p-5`, inferido dos seis primos iniciais, nao pode ser usado
como fato. Proximo passo: contra-auditar `p=61` por caminho independente antes
de interpretar a falha ou testar `73/89`. `W_3` continua bloqueado.
S1-303 contra-auditou `p=61` por soma direta dos coeficientes elementares:
`d4_count=10923024`, `d4_ok=True`, `direct_pattern_match=True` e
`previous_csv_mismatches=[]`. O contraexemplo foi confirmado:
`grau7_res=40`, `grau8_res=0`, `e7+e8_res=40 mod 56`. Tambem foi observado
que a soma de todos os graus positivos fecha `0 mod 56`, enquanto
`e7+cauda8_14` nao fecha (`24 mod 56`). Portanto o problema e o recorte por
grau, nao a massa total. Proximo passo: classificar excecoes e agregados
corretos em `73/89` incrementalmente. `W_3` continua bloqueado.
S1-304 mediu `p=73` e `p=89`: o recorte `e7+e8` falhou de novo
(`40 mod 68` e `60 mod 84`), mas a soma positiva total fechou em ambos
(`all_positive_res=0`). Com S1-303, o agregado sobrevivente nos primos maiores
e `sum_{d>=1} e_d`, nao `e7+e8`. Proximo passo: testar a identidade elementar
`sum_{d>=1} e_d=prod_i(1+s_i)-1` por estratos de zeros/negativos. `W_3`
continua bloqueado.
S1-305 explicou esse agregado sobrevivente como tautologico na faixa testada:
em `p=61,73,89`, todos os padroes tem `zeros=0` e `negs>0`, entao
`prod_i(1+s_i)-1=-1` ponto a ponto e
`sum_{d>=1}e_d=-|D4|=-(p-2)(p-3)(p-4)(p-5)`. Portanto o fechamento da soma
positiva total tambem nao e sinal modular nesses primos; e efeito de dominio
enquanto `c4(Gamma_e)=0`. Proximo passo: testar `p=97`, primeira escala com
`c4(Gamma_e)>0`, usando contagem/incidencia ja existente. `W_3` continua
bloqueado.
S1-306 testou `p=97`, primeira escala com `c4(Gamma_e)>0`: `c4=70`,
`N_all_positive=24*c4=1680`, `|D4|=76405080`, e
`2^14*N_all_positive-|D4|` tem residuo `8 mod 92`. Logo o produto global
falha quando ha tuplas all-positive. Conclusao operacional: `e7+e8` falha em
primos maiores e `sum_{d>=1}e_d` so fechava por faixa vazia. Proximo passo:
pivotar e definir novo criterio estrutural que sobreviva a `p=97`. `W_3`
continua bloqueado.
S1-307 consolidou o pivot em `teorias/pivot_e7_produto_global_pos_p97_v1.md`.
Novo gate operacional: qualquer agregado futuro deve ser testado em
`p=61,73,89,97` e declarar dependencia de `|D4|` e `c4(Gamma_e)`. `e7+e8`
fica refutado nos holdouts maiores; `sum_{d>=1}e_d` fica classificado como
tautologico em `c4=0` e falso em `p=97`. Proximo passo: auditar apenas
agregados corrigidos por partes triviais, sem `X_k/W_3`.
S1-308 auditou as correcoes globais obvias em
`teorias/auditoria_agregados_corrigidos_triviais_v1.md`. Resultado: PIVOT.
`sum_positive+|D4|` falha em `p=97` com residuo `8`; remover tambem a massa
all-positive zera por identidade; remover so a massa all-positive resta
`-|D4|`, divisivel por construcao. Nenhum candidato global corrigido produz
residuo nao trivial. A fila passa para estratos/graus nao globais (S1-309);
`X_k/W_3` continuam bloqueados.
S1-310 gerou a tabela granular `p=97` em
`resultados/granular_p97_estratos_sinais.csv`: `d4_ok=True`, `pattern_count=15`,
`N_all_positive=1680`, `grau7_res=68`, `grau8_res=48`, `e7+e8_res=24`,
`sum_positive_res=8` e `produto_formula_res=8`. Com isso, S1-309 foi
reexecutada no gate completo `61/73/89/97`: os cinco agrupamentos simples por
`(zeros,negs)` falham em `29/29` linhas. Proximo passo: testar graus/caudas
no gate completo (S1-311), ainda sem `X_k/W_3`.

## obsidian/labs/sato_tate_vertical_cliques/pesquisa/estado.md

# Estado do loop — Sato-Tate Vertical & Cliques (STV)

Atualizado em: 2026-08-04 (diretor — **ocioso**; a condicao pre-registrada em 01/ago respondeu **contra** o briefing)
Prefixo de proposta: `STV` (registrado em `_governanca/LABS-INSCRITOS.md`)
Fase atual: **sem trabalho em andamento no loop** — nenhuma tarefa, nenhuma proposta
Briefing ativo: nenhum (`B-001` encerrado em 29/jul; entregou `N-001`)

Governanca: `obsidian/labs/_governanca/` (`constituicao.md` v2.0.0, `protocolo.md`).
Nao ha copia local dessas regras. Historico datado em `estado-historico.md`
(**o diretor nao le esse arquivo** — existe so para respeitar o teto de 150 linhas).

---

## ⚠️ CONVIVENCIA COM O `SCHEDULER_PESQUISA.md` — leia antes de agir

Este lab tem fluxo proprio, **anterior e mais maduro** que o loop, em
`../SCHEDULER_PESQUISA.md` (fila priorizada, bloqueios, checklist por sessao). A
inscricao no loop **nao o substitui e nao o revoga.** O scheduler manda na
**agenda** (o que investigar, em que ordem, o que esta bloqueado; prioridade e
escopo); o loop manda no **rito de promocao** (pre-registro → revisao
adversarial → confirmacao → veredito) e so nele.

**Vinculante para o diretor do loop:**

1. **Nao inventa agenda.** Todo briefing/proposta deve sair de um item ja
   priorizado na "Fila atual" do scheduler, **citando o item**.
2. **Nao desbloqueia nada.** Os bloqueios (em especial `c₆`/`W₃`) so saem pelos
   gates de `teorias/preparacao_c6_w3_bloqueada.md`.
3. Conflito sobre **o que pesquisar** → vale o scheduler; sobre **o que pode ser
   promovido** → vale a constituicao. O `GATE DE TAUTOLOGIA` (§44) e pre-requisito
   de todo trabalho em `c₆`/`W₃`/`c₇`.

---

## Onde este lab esta (fontes reais: `../LOG_PESQUISA.md`, `../SCHEDULER_PESQUISA.md`)

| camada | status |
|---|---|
| `c₃`, `c₄` | ✅ validado — **conhecido** (Dawsey–McCarthy, EPS 1981) |
| `J(p) = 2u` | ✅ **R3 interno** (6 elos R3 + lema de paridade) |
| `c₅` / `c₃(Γ)` / `S_512` | formula = **C-075** ✅ (precedente interno, 24/mai); derivacao formal do lab 🟡 beta. **Linha encerrada como objeto do loop** em 29/jul |
| `c₄(Γ_e)` | 🔵 **em derivacao pelo scheduler** — `B2`…`B6` fechados, mas o **grau 7 NAO fechou**: `e7+e8` refutado em `p=61/73/89`, agregado sobrevivente tautologico e falho em `p=97`; scheduler pivotou (`S1-308` PIVOT, `S1-311` READY). `D-003` morta na forma enunciada — ver `direcoes.md` |
| `c₆` / `W₃` | ⛔ **BLOQUEADA** pelos gates |
| `c₇` | ⚠️ **retratacao** historica (P-016/R-13) — origem do §44 |

Claims promovidos: 1 (`R5 = (p−4)R4` + fechamento do par residual pequeno).
Anomalia mod 7 em `T₅`: red team **falhou**. Nao usar `T₅` como evidencia positiva
(e abandonada como motivacao ativa pelo proprio scheduler em `S1-234`).

## Portao do brain (AGENTS.md §1 — uma linha por ciclo)

| ciclo | termos buscados | IDs achados | ausencias |
|---|---|---|---|
| 27/jul | `Paley`, `clique`, `c3.*gamma`, `K_5`, `S_512` | **C-075** (F-09, ✅ 24/mai) — precedente interno direto da cadeia `c₅`; R-01..R-13 nao a tocam | — |
| 01/ago | `c4`, `c_4`, `Gamma_e`, `M4`, `c₄` | **C-074** (`c₄(P_p)` via somas de Jacobi, 23/mai) — objeto **vizinho**, nao o mesmo; **R-13** (a retratacao do elo `c₇` deste lab) delimita a classe de erro a evitar | `c₄(Γ_e)` **nao aparece** no REGISTRY sob nenhum nome — ausencia registrada, nao prova originalidade (§17, `LT-008`) |
| 04/ago | **portao nao exigido** — sem briefing e sem proposta neste ciclo. Lido do `brain/`: `ROADMAP.md` §1 e §4 | `OP-043` atualizada; `OP-052` registrada; `OP-039` (§4, deste lab) **intacta** pela excecao `STV` do Passo 4-bis — linha encaminhada ao `STV` e recomendacao ao dono, nao se converte nem se recusa | `STATE.md`/`RETRACTIONS.md`/`REGISTRY.md` **nao** varridos, declarado de proposito: nao houve tema novo. O proximo briefing refaz o portao completo |

## Contadores

- ciclos concluidos: 1   (B-001 → N-001, encerrado em 29/jul)
- ciclos ociosos: 3   (26/jul, 01/ago, 04/ago — nao contam em nada)
- ciclos sem ganho consecutivos: 0   (gatilho do Artigo 7.4 = 5)
- exploracoes desde a ultima confirmacao: 1
- confirmacoes concluidas: 0
- ciclos nao-ociosos gastos nesta semana: 2   (**informativo** — nao ha mais teto
  de ritmo desde 30/jul; ver `protocolo.md`)

> Nota: as 178 validacoes, 7 red teams e 1 claim promovido sao anteriores a
> inscricao (rito do scheduler) e **nao** entram nestes contadores.

## Tarefa delegada

- id:
- tipo:
- referencia:
- instrucoes:
- status:
- resultado:

> Nenhuma tarefa viva, e isso e **decisao**, nao esquecimento — ver "Ultimo ciclo".
> Historico de tarefas processadas: `estado-historico.md`.

---

## Ultimo ciclo — 2026-08-04, OCIOSO (condicao pre-registrada respondeu CONTRA)

O ciclo de 01/ago condicionou este: *se o subtotal setimo tiver fechado
(`R_ge7 → 0`), a `D-003` vira candidata a briefing/pre-parecer; se nao, ocioso
com throttle.*

**Verificado: nao fechou — foi REFUTADO.** O scheduler avancou de `S1-296` para
`S1-311` (**15 tarefas**) e derrubou a rota: `S1-302` refutou `e7+e8 ≡ 0 (mod p−5)`
na primeira extensao (`p=61`: `e7_res=40`, `e8_res=0`, `e7+e8_res=40 mod 56`,
`d4_ok=True`), `S1-303` (P0) **confirmou** o contraexemplo e `S1-304` reproduziu em
`p=73`/`p=89`; o agregado sobrevivente e **tautologico** (`S1-305`) e **falha** em
`p=97`, primeiro primo com `c₄>0` (`8 mod 92`, `S1-306`). `S1-308` = `PIVOT`;
ponteiro atual **`S1-311` `READY`**.

**Consequencia, pela regra de convivencia:** itens 1-2 da fila estao sendo
executados pelo proprio lab; itens 3-5 sao bloqueios (`c₆`/`W₃`). Nada que o loop
possa tomar sem refazer trabalho (`OP-034`). **Ciclo ocioso, sem briefing.**
Throttle nao se aplica (ultima contribuicao ha 3 dias; estado mudou).

**Contribuicoes entregues:**

1. **`direcoes.md`, bloco de 04/ago na `D-003`** — morta na forma enunciada (o
   criterio de morte (a) de 01/ago esta satisfeito). Sobrevive o **criterio de
   cobertura**, reforcado: `p=61,73,89` sao **tambem** degenerados (`c₄=0`), logo a
   refutacao ocorreu dentro do estrato do treino, e o unico ponto nao-degenerado
   tocado (`p=97`) tambem reprovou.
2. **`LT-021`** (`_governanca/LICOES-TRANSFERIVEIS.md`) — *imprima a distribuicao
   do ingrediente sobre o conjunto medido; regularidade em estrato degenerado e
   identidade, nao sinal.* Custo real: 9 tarefas (`S1-300`–`S1-308`).
3. **`ROADMAP.md`** — `OP-043` atualizada sem apagar o anterior; **`OP-052`** nova
   em §1 (o gate do §44 nao alcanca formula com ingrediente aritmetico; o teste de
   constancia de estrato alcanca e custa uma coluna — §44.b e decisao do dono).
4. **`LOG_PESQUISA.md`** — resumo de fila refrescado (29/jul → 04/ago) e item **12**
   em "O que NAO fazer": nao reabrir `e7+e8` nem `sum_{d≥1} e_d` (gate de `S1-307`).

### Proximo passo sugerido ao diretor

1. **Reler a "Fila atual priorizada" do scheduler primeiro** — ela muda ~5-15
   itens/dia; plano com mais de um dia esta velho.
2. **Nao redespachar a `D-003`** na forma antiga: o pre-requisito foi refutado,
   nao adiado.
3. **Gatilho novo para o loop agregar sem competir:** se `S1-311` (graus/caudas)
   ou o pivot para orbitas produzir agregado que **sobreviva ao gate de `S1-307`**
   (`p=61,73,89,97`, com dependencia de `|D4|`/`c₄` declarada), ha objeto maduro
   para pre-parecer/pre-registro — e o loop entra com o que o scheduler nao faz
   sozinho: o rito de promocao.
4. **Senao:** ocioso com **throttle** (nada mudou em 24h ⟹ uma linha no diario).
5. **Proibido sempre:** tocar `c₆`/`W₃`/`c₇`, inventar agenda fora da fila do
   scheduler, reabrir `c₅`/`S_512`/`K₅` como pesquisa.

## Pendencias de escalada ao usuario

Duas pendencias ✅ **RESOLVIDAS** (precedencia interna `C-075`, 27/jul; edicao
autorizada de 3 trechos do `README.md`, 29/jul) foram movidas na integra para
`estado-historico.md` em 04/ago, para respeitar o teto de 150 linhas. **Uma
continua aberta:**

- **2026-07-29 — informativo, nao bloqueante: loop e scheduler trabalham em
  paralelo sem se ver.** Continua **aberto e continua se agravando**: entre 29/jul
  e 04/ago o scheduler executou mais **63 tarefas** (`S1-248`→`S1-311`) sem
  consultar este arquivo — e neste intervalo chegou, por conta propria, ao mesmo
  criterio de cobertura que a `D-003` registrara tres dias antes (`S1-307`),
  duplicando raciocinio. Nao e gatilho do Artigo 7. Fica para o dono decidir se
  quer uma superficie de status compartilhada; hoje o `STV` e o unico lab com
  fluxo duplo, entao o custo de nao decidir e local. `LOG_PESQUISA.md` item 11,
  `OP-034`.

## obsidian/labs/sato_tate_vertical_cliques/pesquisa/direcoes.md

# Backlog de direcoes — STV

Mantido pelo diretor nos ciclos ociosos. **Nada aqui e briefing oficial nem
proposta.** Rascunho aqui NAO conta no teto de exploracao.

> ⚠️ **A agenda deste lab e do `../SCHEDULER_PESQUISA.md`, nao deste arquivo.**
> O diretor do loop nao inventa agenda para o `STV` (ver regra de convivencia em
> `pesquisa/estado.md`). O que entra aqui sao candidatos que ja correspondem a
> um item da "Fila atual" do scheduler, ou **ferramentas** que protegem o
> trabalho — nunca uma linha de pesquisa nova por conta propria.

> **Origem desta primeira leva (2026-07-26):** revisao externa feita a pedido do
> dono, a partir de `../README.md`, `../SCHEDULER_PESQUISA.md`, `../LOG_PESQUISA.md`
> e das listas de `red_team/`, `teorias/` e `referencias/`. Nenhum experimento
> rodado.

## Candidatos a briefing/proposta

### D-001. O gate de tautologia NAO RODA na classe de formula que mais importa aqui ⭐ ferramenta

**Classe: ferramenta/metodologia** (nao e hipotese cientifica; nao consome
exploracao). **Custo: baixo.** **Prioridade: alta** — protege todo o resto.

O `AGENTS.md` §44 manda avaliar a formula em `p` **nao-primo** e mata como
tautologica se ela continuar valendo. Isso funciona para polinomio puro — foi
assim que o `c₇` caiu.

**Mas a formula central viva deste lab nao pode ser avaliada assim:**

```
S_512(p) = p³ − 54p² + 866p − 3579 + 12u(p−19) + 15T₅
```

`u` vem de `p = a² + b²` e `T₅` e um momento de Frobenius: **nenhum dos dois
esta definido em `p` composto, negativo ou zero.** O gate, como escrito, nao tem
onde pisar exatamente na classe de formula onde o lab ja perdeu um R3.

**Proposta de generalizacao — randomizacao do ingrediente aritmetico.** E o
controle *shuffle* do §27 aplicado ao termo aritmetico em vez de aos dados:

1. substituir `u` por valor aleatorio com a **mesma distribuicao marginal**
   (`u` tem estatistica conhecida a partir de `p = a² + b²`), mantendo a parte
   polinomial intacta;
2. reajustar e medir a qualidade do ajuste;
3. repetir com `T₅` randomizado, e com ambos.

**Leitura:** se a formula continua ajustando bem com o ingrediente aritmetico
randomizado, entao **ele nao carrega conteudo** — a parte polinomial faz todo o
trabalho, e voce tem uma tautologia disfarcada de formula aritmetica. Se o
ajuste desaba, o ingrediente e essencial e a formula sobrevive ao gate.

**Por que isto e o buraco que o `c₇` explorou:** o `detector_tautologia_polinomial.js`
pega *polinomio puro*. Uma formula "polinomio + termo aritmetico decorativo"
passa nele e falha aqui. `S_512` contem `u` e `T₅` genuinamente aritmeticos —
espera-se que **passe** — mas hoje isso e expectativa, nao teste.

**Ligacao com a fila do scheduler:** itens 1 e 2 ("normalizacao global
`S_512 → c₃(Γ) → K₅(P_p)`" e "revisar se `S_512` pode ser promovido com menos
dependencias beta"). Este gate e pre-requisito honesto para qualquer promocao
de `S_512`.

**Reuso:** se funcionar, vira ferramenta de projeto — candidata a virar §44.b no
`AGENTS.md`, cobrindo formulas que nao podem ser avaliadas fora do dominio.

---

### D-002. `S_512` como primeira proposta pre-registrada do lab (`STV-P-001`)

**Classe provavel: D2** (aperta o status de um resultado ja existente).
**Custo: medio.** **Depende de D-001.**

O item mais maduro da fila do scheduler para virar pre-registro. `S_512` esta
validada computacionalmente e red-teamada, travada em "beta ate derivacao formal
publicavel". Uma proposta `STV-P-001` pre-registraria **exatamente o que faltaria
para promove-la**, com criterios escritos por revisor adversarial em contexto
limpo — que e o que o lab ainda nao tem para essa camada.

**Cautela obrigatoria, nao opcional:** por ser formula fechada sobre quantidade
aritmetica, cai direto no Artigo 3.4 (§44). A proposta **deve** declarar como a
formula se distingue de identidade formal e passar tanto pelo
`validacoes/detector_tautologia_polinomial.js` quanto pelo teste de D-001. Foi
essa exata classe de erro que custou o R3 do `c₇`, com **5 predicoes cegas
out-of-sample e erro zero**.

**Nao confundir com desbloqueio de `c₆`/`W₃`:** aquilo continua travado pelos
gates de `teorias/preparacao_c6_w3_bloqueada.md` e o diretor do loop nao pode
desbloquear.

### D-003. Os 27 primos que ja estao em disco e nunca entraram em nenhum ajuste ⭐

**Classe provavel: D3** (pode refutar a decomposicao inteira de `c₄(Γ_e)` num
teste unico). **Custo: baixo** — avaliacao polinomial sobre 38 linhas de CSV,
zero enumeracao orbital. **Bloqueado ate** o grau 7 fechar (`R_ge7 → 0`).
**Registrado em 2026-08-01, ciclo ocioso do diretor.**

**O achado, com as fontes (§43).** A trilha `S1-245`–`S1-296` do scheduler
decompoe `M4` (o numerador de `c₄(Γ_e)`) em blocos fechados `B2`…`B6` por grau,
ajustando cada orbita contra uma biblioteca fixa de familias baseline. Toda essa
derivacao — treino **e** holdout — usa os primos `p ∈ {13,17,29,37,41,53}`
(`teorias/diagnostico_setimas_tamanho48_c4_gamma_v1.md`, secao "Predicao"; mesmo
conjunto em `S1-265`, `S1-276`, `S1-278`, `S1-281`, `S1-283`, `S1-288`–`S1-292`).

Mas a tabela bruta tem mais do que isso. Em
`resultados/tabela_bruta_c4_gamma_k6.csv` (38 linhas de dados, `p` de 5 a 401),
a coluna `c4_gamma_edge_01` vale **0 em 11 primos** — `p ∈ {5, 13, 17, 29, 37,
41, 53, 61, 73, 89, 101}` — e e nao-nula nos outros **27** (`p=97` e o primeiro,
`c₄ = 70`). E `validacoes/auditoria_prefixo_quintico_c4_gamma.py` define
`m4 = SCALE_M4 * c4` com `SCALE_M4 = 24·2¹⁴ = 393216`, logo `M4 = 0` exatamente
onde `c₄ = 0`.

**Os seis primos de treino+holdout da derivacao orbital inteira estao todos
dentro do conjunto onde o alvo agregado e identicamente zero.** Os 27 primos onde
o objeto e nao-degenerado nunca entraram em nenhum ajuste nem em nenhum holdout
orbital — e ja estao em disco.

**O que isto NAO e, para nao superestimar.** Nao e defeito das auditorias de
prefixo: `S1-253`/`S1-261`/`S1-272` rodam sobre as 38 linhas
(`linhas=38` em `resultados/auditoria_prefixo_quintico_c4_gamma.txt`), entao o
residuo **agregado** ja e avaliado fora do regime degenerado. O vao e no nivel
**orbital**, onde as formulas de familia foram escolhidas. Tambem nao e alegacao
de erro: os valores por orbita sao nao-nulos mesmo quando a soma e zero, logo os
ajustes sao genuinamente restringidos. O ponto e de **cobertura**, nao de sinal.

**O teste, quando o grau 7 fechar.** Pre-registrar: o prefixo fechado
`P_total(p, u_p)` reproduz `M4 = 393216·c4_gamma_edge_01` **exatamente**, em
inteiros, nos 27 primos com `c₄ ≠ 0` (`p = 97…401`)? Nenhum deles participou da
escolha de familia de nenhuma orbita. E o unico teste disponivel hoje que separa
*"a decomposicao e uma identidade"* de *"a decomposicao e um ajuste em 6 pontos
onde o alvo e zero"* — e ele custa uma passada de aritmetica.

**Fraqueza que o diretor levanta contra a propria ideia** (pre-mortem, Passo 5.3):
o teste pode ser **vacuamente forte**. Se os blocos `B_k` forem identidades
algebricas derivadas termo a termo (e boa parte deles e: `S1-250`, `S1-260`,
`S1-271` fecham por soma de orbitas, nao por regressao), acertar em `p=97…401` e
consequencia da algebra, nao evidencia sobre `c₄(Γ_e)`. A proposta tem de separar,
orbita a orbita, **o que foi derivado** do **o que foi ajustado contra a
biblioteca baseline** — e so as ajustadas contam como teste. As `35`
`SEM_AJUSTE_BASELINE` do grau 7 (`S1-292`) sao o marcador honesto disso.

**Cautelas herdadas, todas aplicaveis:**
- **§44 / `LT-003`** — `P_total` contem `u_p`, ingrediente aritmetico: **nao** e
  avaliavel em `p` composto/negativo/zero. O gate de tautologia como escrito nao
  tem onde pisar; e exatamente o vao que a `D-001` deste arquivo propoe fechar.
  Foi essa classe de erro que custou o R3 do `c₇` (R-13).
- **`LT-007`** — contar features contra pontos **antes** de olhar residuo: 5
  primos de treino por familia, biblioteca de ~6 familias, ~100 orbitas por grau.
- **`LT-014`** — o `PASSOU` de cada auditoria cobre so a quantidade que entra na
  assercao; escrever uma linha por elo, com a faixa de cada um.
- **`OP-034`** — nao reabrir o que o scheduler ja fez; conferir a tabela de
  tarefas antes de qualquer despacho.

**Ligacao com a fila do scheduler:** hoje **nenhuma direta** — a "Fila atual
priorizada" esta nos itens do red team de `p=41` (`S1-296`, READY) e adia o
subtotal setimo. Pela regra de convivencia, o loop **nao pode** emitir briefing
sobre isto agora. O momento natural e quando o item 3 da fila (`"adiar subtotal
setimo ate explicar se a falha e artefato"`) fechar: ai o grau 7 tem subtotal e a
decomposicao esta completa. Ate la isto fica aqui, como backlog, sem consumir
nada. Registrado tambem em `obsidian/brain/ROADMAP.md` como `OP-043` — quem
decide se vale e o curador, nao o diretor.

**[+2026-08-04 — atualizacao de estado, §43: clarificacao, nao reescrita. O
pre-requisito desta `D-003` NAO chegou; ele foi refutado.]** O texto acima
condiciona o teste a `R_ge7 → 0`. Entre 01/ago e 04/ago o scheduler avancou de
`S1-296` para `S1-311` e o grau 7 **nao fechou**: `S1-298`/`S1-299` estabeleceram
`grau7+grau8 ≡ 0 (mod p−5)` nos mesmos seis primos `{13,17,29,37,41,53}`
(`validacoes/auditoria_cancelamento_grau7_grau8_multi_primos.py`), `S1-302`
**refutou** o fechamento uniforme na primeira extensao (`p=61`: `e7_res=40`,
`e8_res=0`, `e7+e8_res=40 mod 56`, `d4_ok=True`), `S1-303` (P0) **confirmou** o
contraexemplo (`direct_pattern_match=True`, `previous_csv_mismatches=[]`) e
`S1-304` reproduziu a falha em `p=73` (`40 mod 68`) e `p=89` (`60 mod 84`).
`S1-308` esta `PIVOT`, `S1-309` reprovou cinco agrupamentos em `29/29` linhas.

**Leitura conservadora, e ela e contra esta propria `D-003`:** o criterio de
morte (a) que o diretor escreveu em 01/ago — *"encerrada se o grau 7 nao
fechar"* — esta satisfeito ao pe da letra. A `D-003` **como enunciada** esta
morta; nao ha prefixo fechado `P_total` para avaliar nos 27 primos, porque a
decomposicao nao fechou.

**O que sobrevive, e ficou mais forte, nao mais fraco:**

- `p=61`, `73` e `89` sao **tambem degenerados** (`c4_gamma_edge_01 = 0`), logo a
  refutacao de `S1-302`–`S1-304` aconteceu **ainda dentro** do estrato onde o alvo
  e zero — nao e o teste que a `D-003` propunha, e sim mais evidencia de que a
  rota foi construida inteira dentro dele;
- o unico ponto nao-degenerado ja tocado, `p=97` (`c4=70`), **tambem reprovou**:
  `S1-306` mediu `2^14·N_all_positive − |D4|` com residuo `8 mod 92`
  (`N_all_positive=1680`), e o proprio scheduler concluiu *"produto global falha
  quando `c4>0`"*;
- `S1-307` fixou um gate novo — *"todo agregado candidato deve sobreviver a
  `p=61,73,89,97` e declarar dependencia de `|D4|`/`c4(Gamma_e)`"* — que e, sem
  cita-la, **o principio desta `D-003`**, alcancado de forma independente pelo
  lado do scheduler tres dias depois. Convergencia, nao coincidencia: e o sinal
  de que a observacao de cobertura estava certa.

**Consequencia pratica:** nao redespachar esta `D-003` na forma atual. Se a
decomposicao de `c4(Gamma_e)` for retomada por outra rota, o que se reaproveita e
o **criterio de cobertura** (nenhum ajuste pode ser lido sem tocar os primos com
`c4 ≠ 0`), nao o teste especifico. `OP-043` atualizada no `ROADMAP.md` com esta
evidencia; a estrutura abstrata foi promovida a `LT-021`.

## Observacoes de acompanhamento

- **2026-07-26** — lab inscrito no loop (`STV`) com regra de convivencia
  explicita: o `SCHEDULER_PESQUISA.md` manda na agenda, o loop manda no rito de
  promocao. Contadores comecam em zero (o historico de 178 validacoes, 7 red
  teams e 1 claim promovido e anterior ao protocolo). Nenhuma tarefa delegada.

- **2026-08-01** — **verificado antes de gastar, como o ciclo de 29/jul pediu.**
  A saida (b) recomendada em `estado.md` condicionava o proximo ciclo a conferir
  se `S1-248` continuava `READY`. **Nao continua: esta `DONE`**, e o scheduler
  avancou de `S1-248` para `S1-296` (48 tarefas entre 29/jul e 01/ago) — fechou
  os blocos `B3`, `B4`, `B5`, `B6` de `c₄(Γ_e)` e esta no diagnostico do grau 7,
  com uma anomalia aberta em `p=41` (residuo `24 mod 36` nas orbitas
  sem-baseline, `S1-295`). A condicao da saida (b) esta satisfeita ao pe da
  letra: **ciclo ocioso**, sem briefing, sem competir na agenda. A contribuicao
  deste ciclo e a `D-003` acima.

- **2026-08-04** — **verificado antes de gastar, de novo.** O ciclo de 01/ago
  condicionou o proximo a duas coisas: (i) reler a "Fila atual priorizada" do
  scheduler; (ii) se o subtotal setimo tivesse fechado, a `D-003` viraria
  candidata a briefing/pre-parecer; se nao, ocioso com throttle. **Verificado:
  nao fechou — foi refutado** (`S1-302`/`S1-303`/`S1-304`; detalhe no bloco de
  04/ago da `D-003`). O scheduler avancou de `S1-296` para `S1-311` (**15
  tarefas**) e esta em `S1-311` `READY` ("testar graus/caudas com gate completo
  apos falha por `negs` simples"), com `S1-308` marcada `PIVOT`. O throttle **nao**
  se aplica: a ultima contribuicao ociosa foi ha 3 dias e o estado mudou
  materialmente. **Logo: ciclo ocioso de novo, sem briefing.** As contribuicoes
  deste ciclo sao (a) o bloco de atualizacao da `D-003`, que a declara morta na
  forma enunciada e preserva o que sobrevive; (b) `LT-021` em
  `_governanca/LICOES-TRANSFERIVEIS.md`; (c) `OP-043` atualizada e `OP-052`
  registrada no `ROADMAP.md`; (d) o refresh do resumo de fila no `LOG_PESQUISA.md`,
  que estava em 29/jul e ja mandou um ciclo do loop para linha fechada uma vez.
  **Nao emiti briefing** e **nao rodei nada** — os itens 1 e 2 da fila do
  scheduler estao sendo executados pelo proprio lab, e os itens 3-5 sao os
  bloqueios de `c₆`/`W₃`.

- **Ressalva de linguagem (01/ago), §43 — clarificacao, nao reescrita.** A ultima
  frase da secao "Levantamentos bibliograficos" abaixo ainda manda formular como
  *"sem precedente direto localizado"*. Isso **deixou de valer para a cadeia
  `c₅`/`S_512`/`K₅`** desde 27/jul: ha precedente interno direto, o claim
  **C-075** (ver `LOG_PESQUISA.md` itens 6 e 9). O bloqueio de OCR das quatro
  fontes externas continua real; o que caiu foi a conclusao de originalidade que
  se tirava dele para aquela cadeia.

## Levantamentos bibliograficos

Bloqueio herdado do scheduler, ainda aberto: **quatro fontes primarias fortes
sem OCR pesquisavel** — Parnami–Agrawal–Rajwade 1982, Katre–Rajwade 1985 e 1987,
Carlitz 1956. Paginas PNG ja extraidas; falta OCR/transcricao seletiva. Enquanto
isso, a formulacao obrigatoria continua sendo *"formula do lab validada
computacionalmente e sem precedente direto localizado"* (§17).

## obsidian/labs/sato_tate_vertical_cliques/teorias/mapa_estratos_nao_globais_s1_309_v1.md

# Mapa de estratos nao globais apos pivot dos agregados triviais

## Autor

Guilherme Farias Lima

## Status

Resultado experimental negativo

## Nivel de Rigor

R1/R2 operacional

## Resumo

Depois da auditoria S1-308, os agregados globais derivados de
`sum_positive` foram classificados como refutados ou tautologicos. Esta nota
testa a proxima alternativa: procurar candidatos por estrato de sinais, sem
colapsar para `|D4|` ou massa all-positive.

O resultado inicial era bloqueado por falta de `p=97` granular. Apos S1-310,
o mapa foi reexecutado com `p=61,73,89,97`. O resultado final e negativo:
os cinco agrupamentos simples por `(zeros, negs)` falham em `29/29` linhas.
Portanto a rota por contagem simples de negativos nao produz candidato.

## Hipotese

Se existir sinal residual nao global depois da remocao das partes triviais,
entao algum agrupamento por estrato deve fechar em `p=61,73,89` e sobreviver a
`p=97` sem ser identidade de dominio.

## Predicao

Agrupamentos simples como estrato individual `negs=n`, paridade, metades,
pares complementares `n <-> 15-n` ou faixa central podem sugerir candidatos,
mas qualquer candidato deve ser bloqueado se faltar decomposicao granular em
`p=97`.

## Validacao Computacional

- Arquivo: `validacoes/mapa_estratos_nao_globais_s1_309.py`
- Resultado: `resultados/mapa_estratos_nao_globais_s1_309.txt`
- Tabela: `resultados/mapa_estratos_nao_globais_s1_309.csv`
- Entrada: CSVs auditados de padroes para `p=61,73,89,97`
- Status: `PASSOU_NEGATIVO`

## Resultado

O script consolida agrupamentos simples de `e7+e8` por:

- estrato individual `negs=n`;
- paridade de `negs`;
- metade `n<=7` versus `n>=8`;
- par complementar `n` com `15-n`;
- faixa central `6<=n<=9` versus borda.

Nenhum agrupamento simples fecha no gate completo. O novo estrato `negs=0`
aparece apenas em `p=97` e ja falha individualmente, com residuo `64 mod 92`
para `e7+e8`.

## Red Team

**Possivel contraexemplo:** `p=97` refuta qualquer fechamento por contagem
simples de negativos nesta bateria.

**Risco de artefato:** alto se o candidato for escolhido apenas porque fecha
em `61,73,89`.

**Metrica mede avanco real?** Sim para rejeitar esta familia simples. Nao
mede caudas, graus individuais ou orbitas.

**Conclusao:** abandonar agrupamentos simples por `negs` como rota ativa.

## Limitacoes

Esta nota testa apenas agrupamentos simples de `e7+e8`; nao cobre caudas
`8..14`, graus individuais como familia independente, nem orbitas.

## Proximo Passo

Testar graus/caudas no gate completo. Se falharem, pivotar para orbitas ou
outra decomposicao estrutural. `X_k/W_3` continuam bloqueados.

## obsidian/labs/sato_tate_vertical_cliques/validacoes/mapa_estratos_nao_globais_s1_309.py

import csv
from collections import defaultdict
from pathlib import Path


LAB = Path(__file__).resolve().parents[1]
RESULTADOS = LAB / "resultados"


def read_rows(path: Path) -> list[dict[str, str]]:
    with path.open(newline="", encoding="utf-8") as f:
        return list(csv.DictReader(f))


def load_pattern_rows() -> list[dict[str, int]]:
    rows: list[dict[str, int]] = []
    sources = [
        RESULTADOS / "contra_auditoria_p61_e7_e8_padroes.csv",
        RESULTADOS / "classificacao_excecoes_agregados_e7_padroes.csv",
        RESULTADOS / "granular_p97_estratos_sinais.csv",
    ]
    for source in sources:
        if not source.exists():
            continue
        for row in read_rows(source):
            if "contribution_e7e8" in row:
                contribution = int(row["contribution_e7e8"])
                residue = int(row["residue_e7e8"])
            elif "contribution" in row:
                contribution = int(row["contribution"])
                residue = int(row["residue"])
            else:
                contribution = int(row["coeff_sum_e7e8"])
                residue = int(row["residue_e7e8"])
            rows.append(
                {
                    "p": int(row["p"]),
                    "mod": int(row["mod"]),
                    "zeros": int(row["zeros"]),
                    "negs": int(row["negs"]),
                    "count": int(row["count"]),
                    "contribution": contribution,
                    "residue": residue,
                }
            )
    return rows


def group_key(name: str, negs: int) -> str:
    if name == "individual":
        return f"n={negs}"
    if name == "paridade":
        return "negs_par" if negs % 2 == 0 else "negs_impar"
    if name == "metade":
        return "n<=7" if negs <= 7 else "n>=8"
    if name == "complemento":
        return f"pair={min(negs, 15 - negs)}"
    if name == "faixa_central":
        return "central_6_9" if 6 <= negs <= 9 else "borda"
    raise ValueError(name)


def summarize_grouping(rows: list[dict[str, int]], grouping: str) -> list[dict[str, str]]:
    acc: dict[tuple[str, int], dict[str, int]] = defaultdict(lambda: {"sum": 0, "mod": 0})
    for row in rows:
        key = group_key(grouping, row["negs"])
        item = acc[(key, row["p"])]
        item["sum"] += row["contribution"]
        item["mod"] = row["mod"]

    by_group: dict[str, list[tuple[int, int]]] = defaultdict(list)
    for (key, p), item in acc.items():
        by_group[key].append((p, item["sum"] % item["mod"]))

    out = []
    for key, residues in sorted(by_group.items()):
        residues = sorted(residues)
        all_zero = all(residue == 0 for _, residue in residues)
        out.append(
            {
                "grouping": grouping,
                "group": key,
                "residues_gate": ";".join(f"{p}:{residue}" for p, residue in residues),
                "status_gate": "FECHA" if all_zero else "FALHA",
            }
        )
    return out


def write_csv(rows: list[dict[str, str]]) -> None:
    path = RESULTADOS / "mapa_estratos_nao_globais_s1_309.csv"
    with path.open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(
            f,
            fieldnames=["grouping", "group", "residues_gate", "status_gate"],
        )
        writer.writeheader()
        writer.writerows(rows)


def main() -> None:
    rows = load_pattern_rows()
    primes = sorted({row["p"] for row in rows})
    groupings = ["individual", "paridade", "metade", "complemento", "faixa_central"]
    summary_rows: list[dict[str, str]] = []
    for grouping in groupings:
        summary_rows.extend(summarize_grouping(rows, grouping))
    write_csv(summary_rows)

    closes = [row for row in summary_rows if row["status_gate"] == "FECHA"]
    failures = [row for row in summary_rows if row["status_gate"] == "FALHA"]

    print("[VALIDACAO]")
    print("hipotese: estratos nao globais podem conter candidato residual apos pivot dos agregados triviais")
    print("arquivo_teorico: teorias/mapa_estratos_nao_globais_s1_309_v1.md")
    print("arquivo_teste: validacoes/mapa_estratos_nao_globais_s1_309.py")
    print("entrada: padroes e7+e8 auditados para p=61,73,89,97")
    print("criterio_sucesso: identificar candidatos que fecham no gate completo")
    print("nivel_rigor: R1/R2 operacional")
    print()
    print("[COBERTURA]")
    print(f"primos_com_estratos={primes}")
    print(f"p97_granular_disponivel={97 in primes}")
    print(f"gate_completo={set([61, 73, 89, 97]).issubset(set(primes))}")
    print()
    print("[RESUMO_ESTRATOS]")
    print(f"agrupamentos_testados={len(groupings)}")
    print(f"linhas_resumo={len(summary_rows)}")
    print(f"fecham_no_gate={len(closes)}")
    print(f"falham_no_gate={len(failures)}")
    if closes:
        print("candidatos_que_fecham_no_gate:")
        for row in closes:
            print(f"- {row['grouping']}::{row['group']} -> {row['residues_gate']}")
    else:
        print("candidatos_que_fecham_no_gate=[]")
    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU_NEGATIVO' if not closes and 97 in primes else 'INCONCLUSIVO'}")
    print("resultado_obtido: agrupamentos simples de e7+e8 nao produzem candidato no gate completo")
    print("limite_da_validacao: usa e7+e8 por padroes; nao valida caudas, X_k ou W_3")
    print("proximo_passo: pivotar para graus/caudas ou orbitas, nao para agrupamentos simples por negs")


if __name__ == "__main__":
    main()

## obsidian/labs/sato_tate_vertical_cliques/resultados/mapa_estratos_nao_globais_s1_309.csv

grouping,group,residues_gate,status_gate
individual,n=0,97:64,FALHA
individual,n=1,61:0;73:36;89:0;97:60,FALHA
individual,n=10,61:0;73:8;89:36;97:36,FALHA
individual,n=11,61:16;73:8;89:72;97:36,FALHA
individual,n=12,61:24;73:60;89:48;97:48,FALHA
individual,n=13,61:8;73:44;89:60;97:76,FALHA
individual,n=14,61:40;73:56;89:48;97:24,FALHA
individual,n=2,61:24;73:48;89:12;97:80,FALHA
individual,n=3,61:40;73:36;89:24;97:8,FALHA
individual,n=4,61:16;73:56;89:72;97:76,FALHA
individual,n=5,61:0;73:16;89:72;97:72,FALHA
individual,n=6,61:24;73:8;89:72;97:24,FALHA
individual,n=7,61:0;73:28;89:0;97:44,FALHA
individual,n=8,61:0;73:16;89:0;97:4,FALHA
individual,n=9,61:16;73:28;89:48;97:16,FALHA
paridade,negs_impar,61:24;73:60;89:24;97:36,FALHA
paridade,negs_par,61:16;73:48;89:36;97:80,FALHA
metade,n<=7,61:48;73:24;89:0;97:60,FALHA
metade,n>=8,61:48;73:16;89:60;97:56,FALHA
complemento,pair=0,97:64,FALHA
complemento,pair=1,61:40;73:24;89:48;97:84,FALHA
complemento,pair=2,61:32;73:24;89:72;97:64,FALHA
complemento,pair=3,61:8;73:28;89:72;97:56,FALHA
complemento,pair=4,61:32;73:64;89:60;97:20,FALHA
complemento,pair=5,61:0;73:24;89:24;97:16,FALHA
complemento,pair=6,61:40;73:36;89:36;97:40,FALHA
complemento,pair=7,61:0;73:44;89:0;97:48,FALHA
faixa_central,borda,61:0;73:28;89:24;97:28,FALHA
faixa_central,central_6_9,61:40;73:12;89:36;97:88,FALHA

## obsidian/labs/sato_tate_vertical_cliques/teorias/granular_p97_estratos_sinais_v1.md

# Tabela granular `p=97` por estratos de sinais

## Autor

Guilherme Farias Lima

## Status

Resultado experimental

## Nivel de Rigor

R2 computacional local

## Hipotese

Se a rota por estratos nao globais ainda puder produzir informacao, entao o
primeiro caso nao vazio `p=97` deve ser decomposto por `(zeros, negs)` e graus
`e7/e8` antes de qualquer nova normalizacao.

## Predicao

A enumeracao direta deve satisfazer:

- `|D4|=(p-2)(p-3)(p-4)(p-5)`;
- a soma de todos os graus positivos deve reproduzir o residuo `8 mod 92`;
- o valor tambem deve coincidir com `2^14*N_all_positive-|D4|`.

## Validacao Computacional

- Arquivo: `validacoes/granular_p97_estratos_sinais.cpp`
- Saida: `resultados/granular_p97_estratos_sinais.txt`
- Tabela: `resultados/granular_p97_estratos_sinais.csv`
- Escopo: `p=97`, 14 fatores de `c4(Gamma_e)`, dominio `D4`

## Red Team

Esta tabela nao valida `X_k`, `W_3` ou formula modular. Ela e apenas insumo
para reexecutar o mapa de estratos S1-309 no gate completo. Se a soma global
nao reproduzir `8 mod 92`, nenhum dado granular desta execucao deve ser usado.

## Proximo Passo

Reexecutar o mapa de estratos nao globais incluindo `p=97` e classificar se os
agrupamentos simples permanecem todos refutados.

## obsidian/labs/sato_tate_vertical_cliques/validacoes/granular_p97_estratos_sinais.cpp

#include <array>
#include <fstream>
#include <iostream>
#include <string>
#include <vector>

using i64 = long long;

struct Factor {
    char kind;
    int a;
    int b;
};

static std::vector<Factor> all_factors() {
    std::vector<Factor> factors;
    for (int i = 0; i < 4; ++i) {
        factors.push_back({'A', i, 0});
        factors.push_back({'A', i, 1});
    }
    for (int i = 0; i < 4; ++i) {
        for (int j = i + 1; j < 4; ++j) {
            factors.push_back({'E', i, j});
        }
    }
    return factors;
}

static int mod_norm(int x, int p) {
    x %= p;
    if (x < 0) x += p;
    return x;
}

static int factor_value(const Factor& f, const std::array<int, 4>& xs, int p) {
    if (f.kind == 'A') {
        return mod_norm(f.b == 0 ? xs[f.a] : xs[f.a] - 1, p);
    }
    return mod_norm(xs[f.a] - xs[f.b], p);
}

static std::array<i64, 15> elementary_coeffs(const std::array<int, 14>& signs) {
    std::array<i64, 15> coeff{};
    coeff[0] = 1;
    int max_degree = 0;
    for (int sign : signs) {
        if (sign == 0) continue;
        ++max_degree;
        for (int degree = max_degree; degree >= 1; --degree) {
            coeff[degree] += sign * coeff[degree - 1];
        }
    }
    return coeff;
}

int main() {
    const int p = 97;
    const int mod = p - 5;
    const auto factors = all_factors();
    const i64 expected_d4 = 1LL * (p - 2) * (p - 3) * (p - 4) * (p - 5);

    std::array<int, 97> chi{};
    chi[0] = 0;
    for (int x = 1; x < p; ++x) {
        int v = 1;
        for (int e = 0; e < (p - 1) / 2; ++e) v = (v * x) % p;
        chi[x] = (v == p - 1) ? -1 : v;
    }

    std::array<std::array<i64, 15>, 15> count{};
    std::array<std::array<i64, 15>, 15> e7{};
    std::array<std::array<i64, 15>, 15> e8{};
    std::array<i64, 15> totals{};
    i64 d4_count = 0;

    std::vector<int> values;
    for (int x = 0; x < p; ++x) {
        if (x != 0 && x != 1) values.push_back(x);
    }

    for (int x1 : values) {
        for (int x2 : values) {
            if (x2 == x1) continue;
            for (int x3 : values) {
                if (x3 == x1 || x3 == x2) continue;
                for (int x4 : values) {
                    if (x4 == x1 || x4 == x2 || x4 == x3) continue;
                    std::array<int, 4> xs{x1, x2, x3, x4};
                    std::array<int, 14> signs{};
                    int zeros = 0;
                    int negs = 0;
                    for (int i = 0; i < 14; ++i) {
                        signs[i] = chi[factor_value(factors[i], xs, p)];
                        if (signs[i] == 0) ++zeros;
                        if (signs[i] == -1) ++negs;
                    }
                    auto coeff = elementary_coeffs(signs);
                    ++count[zeros][negs];
                    e7[zeros][negs] += coeff[7];
                    e8[zeros][negs] += coeff[8];
                    for (int d = 0; d <= 14; ++d) totals[d] += coeff[d];
                    ++d4_count;
                }
            }
        }
    }

    const std::string base = "obsidian/labs/sato_tate_vertical_cliques/";
    const std::string csv_path = base + "resultados/granular_p97_estratos_sinais.csv";
    const std::string txt_path = base + "resultados/granular_p97_estratos_sinais.txt";

    std::ofstream csv(csv_path);
    csv << "p,mod,zeros,negs,count,coeff_sum_e7,coeff_sum_e8,coeff_sum_e7e8,residue_e7,residue_e8,residue_e7e8\n";
    int pattern_count = 0;
    for (int z = 0; z <= 14; ++z) {
        for (int n = 0; n <= 14; ++n) {
            if (count[z][n] == 0) continue;
            ++pattern_count;
            i64 both = e7[z][n] + e8[z][n];
            csv << p << "," << mod << "," << z << "," << n << "," << count[z][n] << ","
                << e7[z][n] << "," << e8[z][n] << "," << both << ","
                << mod_norm(static_cast<int>(e7[z][n] % mod), mod) << ","
                << mod_norm(static_cast<int>(e8[z][n] % mod), mod) << ","
                << mod_norm(static_cast<int>(both % mod), mod) << "\n";
        }
    }

    i64 all_positive = 0;
    for (int d = 1; d <= 14; ++d) all_positive += totals[d];
    const i64 n_all_positive_ordered = count[0][0];
    const i64 product_formula = (1LL << 14) * n_all_positive_ordered - d4_count;

    std::ofstream txt(txt_path);
    auto write = [&](const std::string& s) {
        txt << s << "\n";
        std::cout << s << "\n";
    };
    write("[VALIDACAO]");
    write("hipotese: p=97 granular por estratos de sinais completa o gate para candidatos nao globais");
    write("arquivo_teorico: teorias/granular_p97_estratos_sinais_v1.md");
    write("arquivo_teste: validacoes/granular_p97_estratos_sinais.cpp");
    write("entrada: p=97, 14 fatores de c4(Gamma_e), dominio D4");
    write("criterio_sucesso: D4 correto e soma global reproduz residuo 8 mod 92");
    write("nivel_rigor: R2 computacional local");
    write("");
    write("p=97");
    write("mod=92");
    write("d4_count=" + std::to_string(d4_count));
    write("expected_d4=" + std::to_string(expected_d4));
    write(std::string("d4_ok=") + (d4_count == expected_d4 ? "True" : "False"));
    write("pattern_count=" + std::to_string(pattern_count));
    write("n_all_positive_ordered=" + std::to_string(n_all_positive_ordered));
    write("grau7_res=" + std::to_string(mod_norm(static_cast<int>(totals[7] % mod), mod)));
    write("grau8_res=" + std::to_string(mod_norm(static_cast<int>(totals[8] % mod), mod)));
    write("grau7_plus_8_res=" + std::to_string(mod_norm(static_cast<int>((totals[7] + totals[8]) % mod), mod)));
    write("todos_graus_positivos_res=" + std::to_string(mod_norm(static_cast<int>(all_positive % mod), mod)));
    write("produto_formula_res=" + std::to_string(mod_norm(static_cast<int>(product_formula % mod), mod)));
    write("");
    write("[RESUMO]");
    const bool ok = (d4_count == expected_d4) && (all_positive % mod + mod) % mod == 8 && (product_formula % mod + mod) % mod == 8;
    write(std::string("status_global: ") + (ok ? "PASSOU" : "FALHOU"));
    write("resultado_obtido: tabela_granular_p97_gerada");
    write("limite_da_validacao: nao valida X_k/W_3; tabela serve apenas para reexecutar S1-309 no gate completo");
    write("proximo_passo: reexecutar mapa de estratos nao globais incluindo p=97");
    return ok ? 0 : 1;
}

## obsidian/labs/sato_tate_vertical_cliques/resultados/granular_p97_estratos_sinais.txt

[VALIDACAO]
hipotese: p=97 granular por estratos de sinais completa o gate para candidatos nao globais
arquivo_teorico: teorias/granular_p97_estratos_sinais_v1.md
arquivo_teste: validacoes/granular_p97_estratos_sinais.cpp
entrada: p=97, 14 fatores de c4(Gamma_e), dominio D4
criterio_sucesso: D4 correto e soma global reproduz residuo 8 mod 92
nivel_rigor: R2 computacional local

p=97
mod=92
d4_count=76405080
expected_d4=76405080
d4_ok=True
pattern_count=15
n_all_positive_ordered=1680
grau7_res=68
grau8_res=48
grau7_plus_8_res=24
todos_graus_positivos_res=8
produto_formula_res=8

[RESUMO]
status_global: PASSOU
resultado_obtido: tabela_granular_p97_gerada
limite_da_validacao: nao valida X_k/W_3; tabela serve apenas para reexecutar S1-309 no gate completo
proximo_passo: reexecutar mapa de estratos nao globais incluindo p=97

## obsidian/labs/sato_tate_vertical_cliques/resultados/granular_p97_estratos_sinais.csv

p,mod,zeros,negs,count,coeff_sum_e7,coeff_sum_e8,coeff_sum_e7e8,residue_e7,residue_e8,residue_e7e8
97,92,0,0,1680,5765760,5045040,10810800,28,36,64
97,92,0,1,31920,0,-13693680,-13693680,0,60,60
97,92,0,2,265200,-70012800,-43758000,-113770800,28,52,80
97,92,0,3,1339968,0,132656832,132656832,0,8,8
97,92,0,4,4231656,304679232,114254712,418933944,72,4,76
97,92,0,5,9179280,0,-413067600,-413067600,0,72,72
97,92,0,6,14281920,-571276800,-71409600,-642686400,52,64,24
97,92,0,7,16557696,0,579519360,579519360,0,44,44
97,92,0,8,14487984,579519360,-72439920,507079440,44,52,4
97,92,0,9,9521280,0,-428457600,-428457600,0,16,16
97,92,0,10,4589640,-330454080,123920280,-206533800,76,52,36
97,92,0,11,1538784,0,152339616,152339616,0,36,36
97,92,0,12,334992,88437888,-55273680,33164208,36,12,48
97,92,0,13,40800,0,-17503200,-17503200,0,76,76
97,92,0,14,2280,-7824960,6846840,-978120,8,16,24

## obsidian/labs/sato_tate_vertical_cliques/resultados/contra_auditoria_p61_e7_e8_padroes.csv

p,mod,zeros,negs,count,coeff_e7,coeff_e8,coeff_e7_e8,contribution_e7e8,residue_e7e8
61,56,0,1,1680,0,-429,-429,-720720,0
61,56,0,2,27456,-264,-165,-429,-11778624,24
61,56,0,3,163392,0,99,99,16175808,40
61,56,0,4,563376,72,27,99,55774224,16
61,56,0,5,1287216,0,-45,-45,-57924720,0
61,56,0,6,2071656,-40,-5,-45,-93224520,24
61,56,0,7,2417856,0,35,35,84624960,0
61,56,0,8,2115624,40,-5,35,74046840,0
61,56,0,9,1381104,0,-45,-45,-62149680,16
61,56,0,10,643608,-72,27,-45,-28962360,0
61,56,0,11,204864,0,99,99,20281536,16
61,56,0,12,40848,264,-165,99,4043952,24
61,56,0,13,4224,0,-429,-429,-1812096,8
61,56,0,14,120,-3432,3003,-429,-51480,40

## obsidian/labs/sato_tate_vertical_cliques/validacoes/contra_auditoria_p61_e7_e8.py

#!/usr/bin/env python3
"""Contra-audita o contraexemplo p=61 para e7+e8."""

from __future__ import annotations

import csv
from collections import Counter
from math import comb
from pathlib import Path

from auditoria_classificacao_quadratica_c4_gamma import FACTORS, chi, factor_value


BASE = Path(__file__).resolve().parents[1]
RESULTS = BASE / "resultados"
OUT_TXT = RESULTS / "contra_auditoria_p61_e7_e8.txt"
OUT_CSV = RESULTS / "contra_auditoria_p61_e7_e8_padroes.csv"
P = 61
NFACTORS = len(FACTORS)
PREVIOUS_CSV = RESULTS / "red_team_e7_e8_padroes_primos_maiores.csv"


def expected_d4_count(p: int) -> int:
    return (p - 2) * (p - 3) * (p - 4) * (p - 5)


def elementary_coeff(nonzero: int, negs: int, degree: int) -> int:
    positives = nonzero - negs
    total = 0
    for j in range(max(0, degree - positives), min(negs, degree) + 1):
        total += (-1) ** j * comb(negs, j) * comb(positives, degree - j)
    return total


def direct_coefficients(signs: list[int]) -> list[int]:
    coeffs = [0] * (NFACTORS + 1)
    coeffs[0] = 1
    max_degree = 0
    for sign in signs:
        if sign == 0:
            continue
        max_degree += 1
        for degree in range(max_degree, 0, -1):
            coeffs[degree] += sign * coeffs[degree - 1]
    return coeffs


def read_previous_rows() -> dict[tuple[int, int], tuple[int, int, int]]:
    if not PREVIOUS_CSV.exists():
        return {}
    rows: dict[tuple[int, int], tuple[int, int, int]] = {}
    with PREVIOUS_CSV.open(encoding="utf-8", newline="") as f:
        for row in csv.DictReader(f):
            if int(row["p"]) != P:
                continue
            key = (int(row["zeros"]), int(row["negs"]))
            rows[key] = (
                int(row["count"]),
                int(row["coeff_e7_e8"]),
                int(row["residue"]),
            )
    return rows


def main() -> int:
    p = P
    mod = p - 5
    values = [x for x in range(p) if x not in (0, 1)]
    chi_table = [chi(x, p) for x in range(p)]
    pattern_counts: Counter[tuple[int, int]] = Counter()
    direct_totals = {degree: 0 for degree in range(NFACTORS + 1)}
    d4_count = 0

    for x1 in values:
        for x2 in values:
            if x2 == x1:
                continue
            for x3 in values:
                if x3 == x1 or x3 == x2:
                    continue
                for x4 in values:
                    if x4 == x1 or x4 == x2 or x4 == x3:
                        continue
                    xs = (x1, x2, x3, x4)
                    signs = [chi_table[factor_value(factor, xs, p) % p] for factor in FACTORS]
                    zeros = signs.count(0)
                    negs = signs.count(-1)
                    pattern_counts[(zeros, negs)] += 1
                    coeffs = direct_coefficients(signs)
                    for degree, coeff in enumerate(coeffs):
                        direct_totals[degree] += coeff
                    d4_count += 1

    pattern_totals = {degree: 0 for degree in range(NFACTORS + 1)}
    pattern_rows: list[dict[str, object]] = []
    previous_rows = read_previous_rows()
    previous_mismatches: list[str] = []
    for zeros, negs in sorted(pattern_counts):
        count = pattern_counts[(zeros, negs)]
        nonzero = NFACTORS - zeros
        contribution_e7e8 = count * (
            elementary_coeff(nonzero, negs, 7)
            + elementary_coeff(nonzero, negs, 8)
        )
        residue = contribution_e7e8 % mod
        for degree in range(nonzero + 1):
            pattern_totals[degree] += count * elementary_coeff(nonzero, negs, degree)
        previous = previous_rows.get((zeros, negs))
        if previous is not None:
            prev_count, prev_coeff, prev_residue = previous
            coeff = elementary_coeff(nonzero, negs, 7) + elementary_coeff(nonzero, negs, 8)
            if (prev_count, prev_coeff, prev_residue) != (count, coeff, residue):
                previous_mismatches.append(
                    f"(z={zeros},n={negs}) anterior={(prev_count, prev_coeff, prev_residue)} atual={(count, coeff, residue)}"
                )
        pattern_rows.append(
            {
                "p": p,
                "mod": mod,
                "zeros": zeros,
                "negs": negs,
                "count": count,
                "coeff_e7": elementary_coeff(nonzero, negs, 7),
                "coeff_e8": elementary_coeff(nonzero, negs, 8),
                "coeff_e7_e8": elementary_coeff(nonzero, negs, 7)
                + elementary_coeff(nonzero, negs, 8),
                "contribution_e7e8": contribution_e7e8,
                "residue_e7e8": residue,
            }
        )

    with OUT_CSV.open("w", encoding="utf-8", newline="") as f:
        fieldnames = [
            "p",
            "mod",
            "zeros",
            "negs",
            "count",
            "coeff_e7",
            "coeff_e8",
            "coeff_e7_e8",
            "contribution_e7e8",
            "residue_e7e8",
        ]
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(pattern_rows)

    d4_ok = d4_count == expected_d4_count(p)
    direct_pattern_match = all(direct_totals[d] == pattern_totals[d] for d in range(NFACTORS + 1))
    g7 = direct_totals[7]
    g8 = direct_totals[8]
    tail_8_14 = sum(direct_totals[d] for d in range(8, NFACTORS + 1))
    all_positive = sum(direct_totals[d] for d in range(1, NFACTORS + 1))
    confirmed_counterexample = d4_ok and direct_pattern_match and ((g7 + g8) % mod == 40)

    lines = [
        "[VALIDACAO]",
        "hipotese: o contraexemplo p=61 para e7+e8 e real, nao artefato da agregacao por padroes",
        "arquivo_teorico: teorias/contra_auditoria_p61_e7_e8_v1.md",
        "arquivo_teste: validacoes/contra_auditoria_p61_e7_e8.py",
        "entrada: p=61, 14 fatores de c4(Gamma_e), dominio D4",
        "criterio_sucesso: soma direta por coeficientes elementares confirma ou refuta e7+e8_res=40 mod 56",
        "nivel_rigor: R2 computacional local",
        "",
        f"p={p}",
        f"mod={mod}",
        f"d4_count={d4_count}",
        f"expected_d4={expected_d4_count(p)}",
        f"d4_ok={d4_ok}",
        f"pattern_count={len(pattern_counts)}",
        f"direct_pattern_match={direct_pattern_match}",
        f"previous_csv_mismatches={previous_mismatches}",
        "",
        "[GRAUS_DIRETOS]",
        f"grau7={g7}",
        f"grau7_res={g7 % mod}",
        f"grau8={g8}",
        f"grau8_res={g8 % mod}",
        f"grau7_plus_8={g7 + g8}",
        f"grau7_plus_8_res={(g7 + g8) % mod}",
        f"cauda8_14={tail_8_14}",
        f"cauda8_14_res={tail_8_14 % mod}",
        f"grau7_plus_cauda8_14={g7 + tail_8_14}",
        f"grau7_plus_cauda8_14_res={(g7 + tail_8_14) % mod}",
        f"todos_graus_positivos={all_positive}",
        f"todos_graus_positivos_res={all_positive % mod}",
        "",
        "[RESUMO]",
        f"status_global: {'PASSOU' if d4_ok and direct_pattern_match else 'FALHOU'}",
        f"resultado_obtido: {'contraexemplo_confirmado' if confirmed_counterexample else 'contraexemplo_nao_confirmado'}",
        f"confirmed_counterexample={confirmed_counterexample}",
        "limite_da_validacao: cobre apenas p=61; nao classifica todas as excecoes; nao valida X_k/W_3",
        "proximo_passo: pivotar para classificacao de excecoes por classes congruenciais e testar p=73/89 incrementalmente apenas depois de definir custo",
    ]
    OUT_TXT.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("\n".join(lines))
    return 0 if d4_ok and direct_pattern_match else 1


if __name__ == "__main__":
    raise SystemExit(main())

## obsidian/labs/sato_tate_vertical_cliques/teorias/contra_auditoria_p61_e7_e8_v1.md

# Contra-Auditoria de `p=61` para `e7+e8`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local.

## Nivel de Rigor

R2 computacional local.

## Hipotese

Se o contraexemplo `p=61` observado em S1-302 e real, entao uma recomputacao direta dos coeficientes elementares dos 14 sinais deve confirmar `e7+e8_res=40 mod 56`, independentemente da agregacao por padroes.

## Predicao

Ao enumerar diretamente `D4` para `p=61` e acumular os coeficientes do polinomio

```txt
prod_i (1 + s_i t)
```

devemos obter:

```txt
grau7_res + grau8_res = 40 mod 56.
```

## Criterio de Sucesso

A contra-auditoria passa se:

- `|D4|=(p-2)(p-3)(p-4)(p-5)`;
- a soma direta por coeficientes coincide com a soma reconstruida por padroes;
- o resultado anterior `e7+e8_res=40 mod 56` e reproduzido.

## Criterio de Fracasso

A anomalia deve ser tratada como artefato se a soma direta divergir da soma por padroes, se `D4` falhar, ou se `e7+e8_res` nao for `40 mod 56`.

## Validacao Computacional

- Arquivo: `validacoes/contra_auditoria_p61_e7_e8.py`
- Saida: `resultados/contra_auditoria_p61_e7_e8.txt`
- CSV auxiliar: `resultados/contra_auditoria_p61_e7_e8_padroes.csv`

## Resultado

```txt
p=61
mod=56
d4_count=10923024
expected_d4=10923024
d4_ok=True
direct_pattern_match=True
previous_csv_mismatches=[]
grau7_res=40
grau8_res=0
grau7_plus_8_res=40
cauda8_14_res=40
grau7_plus_cauda8_14_res=24
todos_graus_positivos_res=0
resultado_obtido=contraexemplo_confirmado
```

Conclusao: o contraexemplo `p=61` foi confirmado por soma direta dos coeficientes elementares. A falha nao vem da agregacao por padroes nem de erro de cardinalidade do dominio `D4`.

Anomalia adicional: a soma de todos os graus positivos fecha modulo `p-5`, mas os recortes `e7+e8` e `e7+cauda8_14` nao fecham. Logo a quantidade correta, se existir, nao e simplesmente o pareamento `7+8`.

## Red Team

**Risco de artefato:** a auditoria ainda usa os mesmos 14 fatores estruturais de `c4(Gamma_e)`, mas nao usa o CSV anterior como fonte de verdade.

**Risco semantico:** mesmo confirmada, a falha pode significar apenas que o recorte `e7+e8` era artificial; nao implica objeto modular novo.

**Conclusao permitida:** confirmar ou refutar o contraexemplo `p=61`.

**Conclusao proibida:** promover formula geral, `X_k`, `W_3` ou originalidade.

## Proximo Passo

Pivotar de prova de fechamento uniforme para classificacao de excecoes e testar quais agregados ainda fecham em primos maiores: `e7+e8`, `e7+cauda8_14`, caudas alternativas e soma positiva total.

## obsidian/labs/sato_tate_vertical_cliques/resultados/classificacao_excecoes_agregados_e7_padroes.csv

p,mod,zeros,negs,count,coeff_e7_e8,contribution_e7e8,residue_e7e8
73,68,0,1,5040,-429,-2162160,36
73,68,0,2,68328,-429,-29312712,48
73,68,0,3,378816,99,37502784,36
73,68,0,4,1249776,99,123727824,56
73,68,0,5,2767920,-45,-124556400,16
73,68,0,6,4365216,-45,-196434720,8
73,68,0,7,5136000,35,179760000,28
73,68,0,8,4494000,35,157290000,16
73,68,0,9,2910144,-45,-130956480,28
73,68,0,10,1383960,-45,-62278200,8
73,68,0,11,454464,99,44991936,8
73,68,0,12,94704,99,9375696,60
73,68,0,13,10512,-429,-4509648,44
73,68,0,14,360,-429,-154440,56
89,84,0,1,18480,-429,-7927920,0
89,84,0,2,179712,-429,-77096448,12
89,84,0,3,918144,99,90896256,24
89,84,0,4,2950992,99,292148208,72
89,84,0,5,6360960,-45,-286243200,72
89,84,0,6,9999504,-45,-449977680,72
89,84,0,7,11634816,35,407218560,0
89,84,0,8,10180464,35,356316240,0
89,84,0,9,6666336,-45,-299985120,48
89,84,0,10,3180480,-45,-143121600,36
89,84,0,11,1073088,99,106235712,72
89,84,0,12,229536,99,22724064,48
89,84,0,13,27648,-429,-11860992,60
89,84,0,14,1320,-429,-566280,48

## obsidian/labs/sato_tate_vertical_cliques/validacoes/classificacao_excecoes_agregados_e7.py

#!/usr/bin/env python3
"""Classifica excecoes e agregados por grau apos o contraexemplo p=61."""

from __future__ import annotations

import argparse
import csv
from collections import Counter
from math import comb
from pathlib import Path

from auditoria_classificacao_quadratica_c4_gamma import FACTORS, chi, factor_value


BASE = Path(__file__).resolve().parents[1]
RESULTS = BASE / "resultados"
OUT_TXT = RESULTS / "classificacao_excecoes_agregados_e7.txt"
OUT_CSV = RESULTS / "classificacao_excecoes_agregados_e7.csv"
PATTERN_CSV = RESULTS / "classificacao_excecoes_agregados_e7_padroes.csv"
NFACTORS = len(FACTORS)


def expected_d4_count(p: int) -> int:
    return (p - 2) * (p - 3) * (p - 4) * (p - 5)


def elementary_coeff(nonzero: int, negs: int, degree: int) -> int:
    positives = nonzero - negs
    total = 0
    for j in range(max(0, degree - positives), min(negs, degree) + 1):
        total += (-1) ** j * comb(negs, j) * comb(positives, degree - j)
    return total


def pattern_counts(p: int) -> Counter[tuple[int, int]]:
    counts: Counter[tuple[int, int]] = Counter()
    values = [x for x in range(p) if x not in (0, 1)]
    chi_table = [chi(x, p) for x in range(p)]
    for x1 in values:
        for x2 in values:
            if x2 == x1:
                continue
            for x3 in values:
                if x3 == x1 or x3 == x2:
                    continue
                for x4 in values:
                    if x4 == x1 or x4 == x2 or x4 == x3:
                        continue
                    xs = (x1, x2, x3, x4)
                    zeros = 0
                    negs = 0
                    for factor in FACTORS:
                        value = chi_table[factor_value(factor, xs, p) % p]
                        if value == 0:
                            zeros += 1
                        elif value < 0:
                            negs += 1
                    counts[(zeros, negs)] += 1
    return counts


def degree_totals(counts: Counter[tuple[int, int]]) -> dict[int, int]:
    totals = {degree: 0 for degree in range(NFACTORS + 1)}
    for (zeros, negs), count in counts.items():
        nonzero = NFACTORS - zeros
        for degree in range(nonzero + 1):
            totals[degree] += count * elementary_coeff(nonzero, negs, degree)
    return totals


def row_for_prime(p: int) -> tuple[dict[str, object], list[dict[str, object]]]:
    mod = p - 5
    counts = pattern_counts(p)
    totals = degree_totals(counts)
    d4_count = sum(counts.values())
    tail_residues = {
        f"tail_{start}_14_res": sum(totals[d] for d in range(start, NFACTORS + 1)) % mod
        for start in range(8, NFACTORS + 1)
    }
    e7_tail_residues = {
        f"e7_plus_tail_{start}_14_res": (totals[7] + sum(totals[d] for d in range(start, NFACTORS + 1))) % mod
        for start in range(8, NFACTORS + 1)
    }
    all_positive = sum(totals[d] for d in range(1, NFACTORS + 1))
    summary: dict[str, object] = {
        "p": p,
        "mod": mod,
        "d4_count": d4_count,
        "expected_d4": expected_d4_count(p),
        "d4_ok": d4_count == expected_d4_count(p),
        "pattern_count": len(counts),
        "e7_res": totals[7] % mod,
        "e8_res": totals[8] % mod,
        "e7_plus_e8_res": (totals[7] + totals[8]) % mod,
        "e7_plus_e8_div": (totals[7] + totals[8]) % mod == 0,
        "all_positive_res": all_positive % mod,
        "all_positive_div": all_positive % mod == 0,
        "nonzero_degree_residues": str([(d, totals[d] % mod) for d in range(NFACTORS + 1) if totals[d] % mod != 0]),
    }
    summary.update(tail_residues)
    summary.update(e7_tail_residues)

    pattern_rows: list[dict[str, object]] = []
    for zeros, negs in sorted(counts):
        count = counts[(zeros, negs)]
        nonzero = NFACTORS - zeros
        coeff_e7_e8 = elementary_coeff(nonzero, negs, 7) + elementary_coeff(nonzero, negs, 8)
        pattern_rows.append(
            {
                "p": p,
                "mod": mod,
                "zeros": zeros,
                "negs": negs,
                "count": count,
                "coeff_e7_e8": coeff_e7_e8,
                "contribution_e7e8": count * coeff_e7_e8,
                "residue_e7e8": (count * coeff_e7_e8) % mod,
            }
        )
    return summary, pattern_rows


def write_outputs(rows: list[dict[str, object]], pattern_rows: list[dict[str, object]], lines: list[str]) -> None:
    if rows:
        with OUT_CSV.open("w", encoding="utf-8", newline="") as f:
            fieldnames = list(rows[0].keys())
            writer = csv.DictWriter(f, fieldnames=fieldnames)
            writer.writeheader()
            writer.writerows(rows)
    if pattern_rows:
        with PATTERN_CSV.open("w", encoding="utf-8", newline="") as f:
            fieldnames = list(pattern_rows[0].keys())
            writer = csv.DictWriter(f, fieldnames=fieldnames)
            writer.writeheader()
            writer.writerows(pattern_rows)
    OUT_TXT.write_text("\n".join(lines) + "\n", encoding="utf-8")


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--primes", nargs="+", type=int, required=True)
    args = parser.parse_args()

    rows: list[dict[str, object]] = []
    all_pattern_rows: list[dict[str, object]] = []
    lines = [
        "[VALIDACAO]",
        "hipotese: apos p=61, o fechamento correto pode estar em outro agregado de graus",
        "arquivo_teorico: teorias/classificacao_excecoes_agregados_e7_v1.md",
        "arquivo_teste: validacoes/classificacao_excecoes_agregados_e7.py",
        "entrada: primos informados por --primes, 14 fatores de c4(Gamma_e), dominio D4",
        "criterio_sucesso: medir residuos por grau e agregados com sanity D4 por primo",
        "nivel_rigor: R2 computacional local",
        "",
        f"primos={args.primes}",
        "",
        "[POR_PRIMO]",
    ]

    for p in args.primes:
        row, pattern_rows = row_for_prime(p)
        rows.append(row)
        all_pattern_rows.extend(pattern_rows)
        lines.append(
            "p={p} mod={mod} d4_ok={d4_ok} pattern_count={pattern_count} "
            "e7_res={e7_res} e8_res={e8_res} e7+e8_res={e7_plus_e8_res} "
            "all_positive_res={all_positive_res} nonzero_degree_residues={nonzero_degree_residues}".format(**row)
        )
        lines.append(
            "  caudas="
            + str([(start, row[f"tail_{start}_14_res"], row[f"e7_plus_tail_{start}_14_res"]) for start in range(8, NFACTORS + 1)])
        )
        write_outputs(rows, all_pattern_rows, lines)
        print(lines[-2], flush=True)

    d4_all = all(bool(row["d4_ok"]) for row in rows)
    e7e8_all = all(bool(row["e7_plus_e8_div"]) for row in rows)
    all_positive_all = all(bool(row["all_positive_div"]) for row in rows)
    lines.extend(
        [
            "",
            "[RESUMO]",
            f"status_global: {'PASSOU' if d4_all else 'FALHOU'}",
            f"e7e8_all={e7e8_all}",
            f"all_positive_all={all_positive_all}",
            "resultado_obtido: classificacao_incremental_de_agregados",
            "limite_da_validacao: nao prova identidade; nao valida X_k/W_3; custo cresce rapidamente com p",
            "proximo_passo: se all_positive continuar fechando, buscar identidade elementar para prod(1+s_i)-1 por estratos de zeros",
        ]
    )
    write_outputs(rows, all_pattern_rows, lines)
    print("\n".join(lines))
    return 0 if d4_all else 1


if __name__ == "__main__":
    raise SystemExit(main())

## obsidian/labs/sato_tate_vertical_cliques/teorias/classificacao_excecoes_agregados_e7_v1.md

# Classificacao de Excecoes e Agregados Apos `p=61`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local.

## Nivel de Rigor

R2 computacional local.

## Hipotese

Se `p=61` refuta apenas o recorte artificial `e7+e8`, entao algum agregado mais natural dos graus elementares pode continuar fechando modulo `p-5` em primos maiores.

## Predicao

Ao medir `p=73/89` incrementalmente, devemos comparar:

- `e7+e8`;
- `e7+cauda_m_14` para `m=8..14`;
- caudas `m..14`;
- soma de todos os graus positivos `sum_{d>=1} e_d`.

O alvo mais plausivel, apos S1-303, e a soma positiva total.

## Criterio de Sucesso

Esta etapa passa como classificacao se:

- o sanity `D4` passa para cada primo executado;
- os residuos por grau e agregados sao salvos por primo;
- a conclusao fica limitada a classificacao experimental, sem formula e sem `X_k/W_3`.

## Criterio de Fracasso

Falha se `D4` nao bater ou se a execucao nao produzir artefatos por primo.

## Validacao Computacional

- Arquivo: `validacoes/classificacao_excecoes_agregados_e7.py`
- Saida: `resultados/classificacao_excecoes_agregados_e7.txt`
- CSV resumo: `resultados/classificacao_excecoes_agregados_e7.csv`
- CSV padroes: `resultados/classificacao_excecoes_agregados_e7_padroes.csv`

## Resultado

Execucao consolidada:

```txt
python validacoes/classificacao_excecoes_agregados_e7.py --primes 73 89
```

Resumo:

```txt
p=73: d4_ok=True, e7_res=44, e8_res=64, e7+e8_res=40 mod 68, all_positive_res=0
p=89: d4_ok=True, e7_res=60, e8_res=0,  e7+e8_res=60 mod 84, all_positive_res=0
```

Junto com S1-303:

```txt
p=61: e7+e8_res=40 mod 56, all_positive_res=0
```

Conclusao experimental: `e7+e8` nao e o agregado correto em primos maiores. A soma de todos os graus positivos `sum_{d>=1} e_d` sobreviveu em `p=61,73,89`.

Isto sugere que a proxima hipotese deve mirar a identidade elementar

```txt
sum_{d>=1} e_d = prod_i(1+s_i) - 1
```

estratificada por padroes `(zeros, negativos)`.

## Red Team

**Risco de artefato:** a medicao ainda usa os mesmos 14 fatores estruturais. Ela classifica agregados, nao valida uma formula nova.

**Risco semantico:** uma soma positiva total pode ser uma identidade elementar do produto dos sinais, sem conteudo modular.

**Conclusao permitida:** identificar quais agregados sobrevivem aos primos testados.

**Conclusao proibida:** promover lei geral, originalidade, `X_k` ou `W_3`.

## Proximo Passo

Procurar uma identidade elementar para `prod_i(1+s_i)-1`, possivelmente estratificada por numero de zeros, antes de qualquer retorno a orbitas, `X_k` ou `W_3`.

## obsidian/labs/sato_tate_vertical_cliques/resultados/explicacao_soma_positiva_produto_sinais.csv

p,mod,zeros,negs,count,product_coeff,contribution,residue
61,56,0,1,1680,-1,-1680,0
61,56,0,2,27456,-1,-27456,40
61,56,0,3,163392,-1,-163392,16
61,56,0,4,563376,-1,-563376,40
61,56,0,5,1287216,-1,-1287216,0
61,56,0,6,2071656,-1,-2071656,8
61,56,0,7,2417856,-1,-2417856,0
61,56,0,8,2115624,-1,-2115624,0
61,56,0,9,1381104,-1,-1381104,24
61,56,0,10,643608,-1,-643608,0
61,56,0,11,204864,-1,-204864,40
61,56,0,12,40848,-1,-40848,32
61,56,0,13,4224,-1,-4224,32
61,56,0,14,120,-1,-120,48
73,68,0,1,5040,-1,-5040,60
73,68,0,2,68328,-1,-68328,12
73,68,0,3,378816,-1,-378816,12
73,68,0,4,1249776,-1,-1249776,64
73,68,0,5,2767920,-1,-2767920,20
73,68,0,6,4365216,-1,-4365216,44
73,68,0,7,5136000,-1,-5136000,40
73,68,0,8,4494000,-1,-4494000,52
73,68,0,9,2910144,-1,-2910144,52
73,68,0,10,1383960,-1,-1383960,44
73,68,0,11,454464,-1,-454464,48
73,68,0,12,94704,-1,-94704,20
73,68,0,13,10512,-1,-10512,28
73,68,0,14,360,-1,-360,48
89,84,0,1,18480,-1,-18480,0
89,84,0,2,179712,-1,-179712,48
89,84,0,3,918144,-1,-918144,60
89,84,0,4,2950992,-1,-2950992,12
89,84,0,5,6360960,-1,-6360960,24
89,84,0,6,9999504,-1,-9999504,24
89,84,0,7,11634816,-1,-11634816,24
89,84,0,8,10180464,-1,-10180464,0
89,84,0,9,6666336,-1,-6666336,72
89,84,0,10,3180480,-1,-3180480,12
89,84,0,11,1073088,-1,-1073088,12
89,84,0,12,229536,-1,-229536,36
89,84,0,13,27648,-1,-27648,72
89,84,0,14,1320,-1,-1320,24

## obsidian/labs/sato_tate_vertical_cliques/validacoes/explicacao_soma_positiva_produto_sinais.py

#!/usr/bin/env python3
"""Explica sum_{d>=1} e_d por prod_i(1+s_i)-1 usando estratos de padroes."""

from __future__ import annotations

import csv
from pathlib import Path


BASE = Path(__file__).resolve().parents[1]
RESULTS = BASE / "resultados"
INPUTS = [
    RESULTS / "contra_auditoria_p61_e7_e8_padroes.csv",
    RESULTS / "classificacao_excecoes_agregados_e7_padroes.csv",
]
OUT_TXT = RESULTS / "explicacao_soma_positiva_produto_sinais.txt"
OUT_CSV = RESULTS / "explicacao_soma_positiva_produto_sinais.csv"
NFACTORS = 14


def product_coeff(zeros: int, negs: int) -> int:
    if negs > 0:
        return -1
    return 2 ** (NFACTORS - zeros) - 1


def read_pattern_rows() -> list[dict[str, int]]:
    rows: list[dict[str, int]] = []
    seen: set[tuple[int, int, int]] = set()
    for path in INPUTS:
        with path.open(encoding="utf-8", newline="") as f:
            for row in csv.DictReader(f):
                p = int(row["p"])
                zeros = int(row["zeros"])
                negs = int(row["negs"])
                key = (p, zeros, negs)
                if key in seen:
                    continue
                seen.add(key)
                rows.append(
                    {
                        "p": p,
                        "mod": int(row["mod"]),
                        "zeros": zeros,
                        "negs": negs,
                        "count": int(row["count"]),
                    }
                )
    return rows


def main() -> int:
    rows = read_pattern_rows()
    primes = sorted({row["p"] for row in rows})
    out_rows: list[dict[str, object]] = []
    lines = [
        "[VALIDACAO]",
        "hipotese: sum_{d>=1} e_d fecha porque e prod_i(1+s_i)-1 estratificado por sinais",
        "arquivo_teorico: teorias/explicacao_soma_positiva_produto_sinais_v1.md",
        "arquivo_teste: validacoes/explicacao_soma_positiva_produto_sinais.py",
        "entrada: CSVs de padroes para p=61,73,89",
        "criterio_sucesso: reproduzir all_positive_res=0 e decompor contribuicoes por zeros/negs",
        "nivel_rigor: R2 computacional local",
        "",
        f"primos={primes}",
        "",
        "[POR_PRIMO]",
    ]

    all_positive_all = True
    all_only_negative_plus_positive = True
    for p in primes:
        group = [row for row in rows if row["p"] == p]
        mod = group[0]["mod"]
        total = 0
        negs_positive_total = 0
        negs_zero_total = 0
        zero_free_total = 0
        zero_present_total = 0
        pattern_residues = []
        for row in sorted(group, key=lambda r: (r["zeros"], r["negs"])):
            coeff = product_coeff(row["zeros"], row["negs"])
            contribution = row["count"] * coeff
            residue = contribution % mod
            total += contribution
            if row["negs"] > 0:
                negs_positive_total += contribution
            else:
                negs_zero_total += contribution
            if row["zeros"] == 0:
                zero_free_total += contribution
            else:
                zero_present_total += contribution
            pattern_residues.append((row["zeros"], row["negs"], row["count"], coeff, residue))
            out_rows.append(
                {
                    "p": p,
                    "mod": mod,
                    "zeros": row["zeros"],
                    "negs": row["negs"],
                    "count": row["count"],
                    "product_coeff": coeff,
                    "contribution": contribution,
                    "residue": residue,
                }
            )
        total_res = total % mod
        all_positive_all = all_positive_all and total_res == 0
        # This is a diagnostic, not a required theorem: most mass is in negs>0 with coefficient -1.
        all_only_negative_plus_positive = all_only_negative_plus_positive and (
            (negs_positive_total + negs_zero_total) == total
        )
        lines.append(
            f"p={p} mod={mod} total={total} total_res={total_res} "
            f"negs_positive_res={negs_positive_total % mod} negs_zero_res={negs_zero_total % mod} "
            f"zero_free_res={zero_free_total % mod} zero_present_res={zero_present_total % mod}"
        )
        lines.append(f"  padroes={pattern_residues}")

    with OUT_CSV.open("w", encoding="utf-8", newline="") as f:
        fieldnames = [
            "p",
            "mod",
            "zeros",
            "negs",
            "count",
            "product_coeff",
            "contribution",
            "residue",
        ]
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(out_rows)

    lines.extend(
        [
            "",
            "[RESUMO]",
            f"status_global: {'PASSOU' if all_positive_all else 'FALHOU'}",
            "resultado_obtido: soma_positiva_explicada_por_produto_global_de_sinais",
            f"all_positive_all={all_positive_all}",
            f"decomposition_consistent={all_only_negative_plus_positive}",
            "identidade_pontual: se negs>0, coeff=-1; se negs=0, coeff=2^(14-zeros)-1",
            "limite_da_validacao: explica avaliacao global, mas nao prova formula fechada para contagens de estratos; nao valida X_k/W_3",
            "proximo_passo: derivar ou auditar congruencia das contagens de estratos que zera a soma modulo p-5",
        ]
    )
    OUT_TXT.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("\n".join(lines))
    return 0 if all_positive_all else 1


if __name__ == "__main__":
    raise SystemExit(main())

## obsidian/labs/sato_tate_vertical_cliques/teorias/prova_composicao_j_2u_v1.md

# Prova por Composicao de `J(p) = 2u`

## Autor

Guilherme Farias Lima

## Status

Composicao de elos R3 auditados isoladamente, com lema de paridade interno novo.
Promovido a R3 como identidade global.

## Nivel de Rigor

R3

## Enunciado

Seja `p == 1 mod 4`, `chi` o caractere quadratico de `F_p` (`chi(0)=0`),
`p = a^2 + b^2` com `a` impar, `b` par, e `u = a^2 - b^2`. Entao:

```txt
J(p) = sum_{x,y in F_p} chi(x(x-1)y(y-1)(x-y)) = 2u.
```

Observacao de convencao: `chi(x(x-1)y(y-1)) = chi(x(1-x)y(1-y))` porque os
sinais trocados aparecem em numero par e `chi(-1)=1` para `p == 1 mod 4`;
portanto `J(p) = J_ordered` das notas Selberg.

## Cadeia de elos, todos R3

Seja `rho` um caractere quartico com `rho^2 = chi` e `Jrho = J(rho,rho)`.

| # | Elo | Prova R3 | Auditoria |
| --- | --- | --- | --- |
| 1 | `J_ordered = 2 Se_split = 2 Re(Se_full)` | `teorias/prova_split_irred_selberg_j_v1.md` | `teorias/auditoria_split_irred_selberg_j_v1.md`; 21 primos, ponto a ponto |
| 2 | `Se_full = sum_{A,B} chi(AB) rho^-1((B-A-1)^2-4A)` | `teorias/prova_selberg_total_para_AB_v1.md` | exaustiva em todos os `p^2` pares, 14 primos |
| 3 | `(A,B) <-> (D,u')` e reducao por fibras de discriminante | `teorias/prova_fibras_discriminante_AB_v1.md` | exaustiva, 13 primos |
| 4 | `N_D -> Se` por 2-isogenia com singulares `D=0,1` separados | `teorias/prova_ND_para_identidade_transformada_v1.md` | por fibra `D`, 13 primos |
| 5 | `Se = -1 + B(-1)U` termo a termo em `lambda` | `teorias/prova_identidade_transformada_para_U_v1.md` | por fibra `lambda`, 15 primos |
| 6 | `U = p^2 3F2(chi,chi,epsilon;epsilon,B|1) = B(-1)(J(B,B)^2+1)` | `teorias/prova_3f2_sublema_U_v2.md` | `teorias/auditoria_independente_definicao_3_10_U_v1.md`; anel ciclotomico, 8 primos |

Composicao dos elos 2-6 (com `B = rho^-1` na notacao das notas 5-6):

```txt
Se_full = J(rho^-1,rho^-1)^2 = conjugado(Jrho^2).
```

Com o elo 1:

```txt
J(p) = 2 Re(Se_full) = 2 Re(conjugado(Jrho^2)) = 2 Re(Jrho^2).
```

## Lema de paridade (interno, novo)

**Enunciado.** `Jrho = A + Bi` com `A` impar e `B` par. Consequentemente
`|A| = a`, `|B| = b` e `Re(Jrho^2) = A^2 - B^2 = a^2 - b^2 = u`.

**Prova.** Na soma `Jrho = sum_x rho(x)rho(1-x)`, os termos `x=0,1` anulam.
A involucao `x -> 1-x` de `F_p \ {0,1}` preserva cada termo
(`rho(x)rho(1-x)` e simetrico) e tem unico ponto fixo `x = 1/2`. Logo:

```txt
Jrho = 2S + rho(1/4),   S em Z[i].
```

O termo do ponto fixo e:

```txt
rho(1/4) = rho(4)^-1 = rho(2^2)^-1 = chi(2)^-1 = chi(2) = +-1.
```

Portanto `Jrho == +-1 (mod 2 Z[i])`, ou seja `A` impar e `B` par. Como
`A^2 + B^2 = |Jrho|^2 = p` e a representacao de `p` como soma de dois
quadrados com parte impar e unica a menos de sinais, `|A| = a` e `|B| = b`.
O sinal de `A` e de `B` nao afeta `A^2 - B^2`. QED.

Este lema elimina a dependencia externa que a nota beta
`teorias/prova_formal_beta_j_2u_v1.md` registrava para o valor de `J(p)`:
a congruencia mais fina `A == -1 mod 4` (Gauss/Katre-Rajwade) **nao e
necessaria** para `J = 2u`; ela so importa para normalizacoes com sinal.

## Conclusao

```txt
J(p) = 2 Re(Jrho^2) = 2(A^2 - B^2) = 2u.
```

## Validacao ponta a ponta

Arquivo: `validacoes/validacao_composicao_j_2u_end_to_end.py`
Resultado: `resultados/validacao_composicao_j_2u_end_to_end.txt`

`PASSOU` para todos os 44 primos `p == 1 mod 4` com `p < 500`, checando:
contagem direta de `J(p)`, igualdade com `2 Re(Jrho^2)`, igualdade com `2u`,
paridade `A` impar/`B` par, e o mecanismo do lema (`rho(1/4) = chi(2)` e
`Jrho - chi(2)` divisivel por 2 em `Z[i]`).

## Red Team

- **A composicao poderia esconder incompatibilidade de convencoes entre
  elos?** Cada elo foi auditado com a mesma convencao (`chi(0)=rho(0)=0`,
  `rho^2=chi`), e a validacao ponta a ponta compara a contagem direta de
  `J(p)` com o valor fechado `2u`, o que detectaria qualquer descasamento
  de normalizacao acumulado.
- **A escolha de `rho` vs `rho^-1` importa?** Nao: troca `Se_full` pelo
  conjugado e fixa `Re`; verificado no check F da auditoria do elo 1.
- **O lema de paridade depende de literatura?** Nao; a prova acima e
  autocontida (emparelhamento + unicidade de dois quadrados). A unicidade da
  representacao por dois quadrados e classica e elementar (Fermat/Euler).

## Limitacoes

- Escopo `p == 1 mod 4` (intrinseco: existencia de `rho`).
- A congruencia `A == -1 mod 4` segue validada computacionalmente (44 primos)
  mas ancorada apenas parcialmente em transcricao seletiva de Katre-Rajwade
  1987; ela nao e usada nesta prova.
- Precedencia (rodada 2026-07-18, ver `referencias/PRECEDENCIA_C5_T5.md`):
  o VALOR `2Re(J(chi4,chi4)^2) = 2x^2-2y^2` e conhecido (Katre-Rajwade 1987,
  Props 1 & 2, via Dawsey-McCarthy 2020 Lemma 3.5(2)), e `2u = alpha(p)` e o
  p-esimo coeficiente da newform CM de peso 3 `eta(4z)^6` (LMFDB 16.3.c.a).
  A ponte soma-dupla `J_ordered = 2Re(Jrho^2)` provavelmente e lema interno
  de Evans-Pulham-Sheehan 1981 (fonte primaria ainda nao obtida). Portanto:
  tratar `J=2u` como resultado conhecido; a contribuicao interna desta nota e
  a ROTA de prova (Selberg quadratica + split/irredutivel + lema de paridade
  por ponto fixo), reutilizavel em `c_6/W_3`.

## Papel na frente

`J = 2u` era a identidade auxiliar pendente das orbitas corretivas de
`c_3(Gamma)` (`teorias/prova_beta_orbitas_corretivas_c3_gamma.md`). Com ela
fechada em R3, o proximo gargalo da rota `c_5/T_5 -> c_6/W_3` volta a ser:

1. fechar simbolicamente as demais identidades das orbitas corretivas;
2. os gates de `teorias/preparacao_c6_w3_bloqueada.md` para `c_6/W_3`.

## Referencias Internas

- `teorias/prova_formal_beta_j_2u_v1.md` (versao beta condicional, superada)
- `teorias/prova_split_irred_selberg_j_v1.md`
- `teorias/prova_selberg_total_para_AB_v1.md`
- `teorias/prova_fibras_discriminante_AB_v1.md`
- `teorias/prova_ND_para_identidade_transformada_v1.md`
- `teorias/prova_identidade_transformada_para_U_v1.md`
- `teorias/prova_3f2_sublema_U_v2.md`
- `teorias/auditoria_independente_definicao_3_10_U_v1.md`
- `validacoes/validacao_composicao_j_2u_end_to_end.py`
- `resultados/validacao_composicao_j_2u_end_to_end.txt`

## obsidian/labs/sato_tate_vertical_cliques/teorias/prova_formal_beta_j_2u_v1.md

# Prova Formal Beta de `J(p)=2u`

> Atualizacao de 2026-07-18: superada por `teorias/prova_composicao_j_2u_v1.md`.
> O Lema 1 (ponte quartica global) foi fechado pela cadeia Selberg de seis elos
> R3, e a dependencia externa do Lema 2 foi eliminada por um lema de paridade
> interno (`Jrho == chi(2) mod 2Z[i]` via emparelhamento `x <-> 1-x`).
> `J(p)=2u` esta promovida a R3. Esta nota permanece como registro historico.

## Autor

Guilherme Farias Lima

## Status

Superada. Ver `teorias/prova_composicao_j_2u_v1.md` (R3).

## Nivel de Rigor

R2-beta.

## Resumo

Para `p == 1 mod 4`, escreva:

```txt
p=a^2+b^2,
a > 0 impar,
b > 0 par,
u=a^2-b^2.
```

Esta nota organiza a cadeia beta:

```txt
J(p)
= sum_{x,y in F_p} chi(x(x-1)y(y-1)(x-y))
= 2 Re(J(rho,rho)^2)
= 2u.
```

O segundo igual usa a ponte quartica global validada computacionalmente, mas ainda nao demonstrada por uma prova simbolica completa. O terceiro igual segue da normalizacao quartica `J(rho,rho)=A+Bi`, `A == -1 mod 4`.

## Definicoes

Seja `chi` o caracter quadratico de `F_p`, estendido por `chi(0)=0`.

Seja `rho` um caracter quartico de `F_p^*`, estendido por `rho(0)=0`, tal que:

```txt
rho^2 = chi.
```

Defina a soma de Jacobi:

```txt
J(C,D)=sum_{x in F_p} C(x)D(1-x).
```

Defina:

```txt
J_p = sum_{x,y in F_p} chi(x(x-1)y(y-1)(x-y)).
```

## Lema 1 - Ponte Quartica Global

**Enunciado beta.**

```txt
J_p = J(rho,rho)^2 + conjugado(J(rho,rho)^2)
    = 2 Re(J(rho,rho)^2).
```

**Status.** Validado computacionalmente; prova formal completa ainda pendente.

**Evidencia.**

```txt
validacoes/validacao_j_quartic_jacobi.py
resultados/validacao_j_quartic_jacobi.txt
validacoes/validacao_ponte_quartica_global_j.py
resultados/validacao_ponte_quartica_global_j.txt
```

**Red team conhecido.** A ponte e global. Tentativas de prova por fibra em `x`, por diagonal `x-y=d` ou por involucao `x -> 1-x` foram refutadas:

```txt
validacoes/validacao_red_team_ponte_global_j.py
resultados/validacao_red_team_ponte_global_j.txt
```

Portanto, uma prova final deve explicar cancelamento global. Nao basta provar identidades locais.

## Lema 2 - Normalizacao de `J(rho,rho)`

**Enunciado beta.**

Escreva:

```txt
J(rho,rho)=A+Bi.
```

Entao, na normalizacao classica:

```txt
A^2+B^2=p,
A == -1 mod 4.
```

Com `p=a^2+b^2`, `a > 0` impar, `b > 0` par:

```txt
|A|=a,
|B|=b.
```

Mais precisamente:

```txt
A = a,  se a == 3 mod 4,
A = -a, se a == 1 mod 4.
```

O sinal de `B` depende da escolha de `rho`; esse sinal nao afeta a parte real do quadrado.

**Evidencia.**

```txt
validacoes/validacao_normalizacao_jacobi_quartica_A_mod4.py
resultados/validacao_normalizacao_jacobi_quartica_A_mod4.txt
```

**Precedencia estrutural.**

Katre-Rajwade 1987 trata a ambiguidade de sinal em numeros ciclotomicos de ordem 4 e a soma de Jacobsthal correspondente:

```txt
referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md
```

Limite: a transcricao atual e seletiva; ainda falta OCR/transcricao completa da formula primaria que fixa exatamente a convencao de `J(rho,rho)=A+Bi`.

## Proposicao Beta

Assumindo o Lema 1 e a normalizacao do Lema 2:

```txt
J_p = 2u.
```

## Demonstracao

Pelo Lema 1:

```txt
J_p = 2 Re(J(rho,rho)^2).
```

Escreva, pelo Lema 2:

```txt
J(rho,rho)=A+Bi.
```

Entao:

```txt
J(rho,rho)^2 = (A+Bi)^2 = A^2-B^2+2ABi.
```

Logo:

```txt
Re(J(rho,rho)^2)=A^2-B^2.
```

Como `A^2=a^2` e `B^2=b^2`, segue:

```txt
Re(J(rho,rho)^2)=a^2-b^2=u.
```

Portanto:

```txt
J_p = 2 Re(J(rho,rho)^2) = 2u.
```

Isto prova a proposicao beta sob o Lema 1.

## Red Team

**Hipotese avaliada:** a cadeia `J_p -> 2Re(J(rho,rho)^2) -> 2u` fecha a identidade auxiliar.

**Possivel contraexemplo:** erro de sinal em `A` ou `B`.

**Resposta:** `A` foi fixado por `A == -1 mod 4`; `B` pode trocar de sinal com `rho -> conjugado(rho)`, mas `B^2` e `Re(J(rho,rho)^2)` nao mudam.

**Risco de artefato:** a ponte global `J_p=2Re(J(rho,rho)^2)` ainda esta validada computacionalmente, nao demonstrada formalmente.

**Risco de conclusao forte demais:** alto se esta nota for lida como teorema R3. A conclusao correta e beta condicional: a normalizacao fecha o valor quando a ponte global e aceita.

**Conclusao:** manter beta / testar mais.

## Limitacoes

- A prova final ainda exige demonstrar o Lema 1 por uma identidade global de caracteres.
- A prova final tambem deve ancorar textualmente a normalizacao `A == -1 mod 4` em uma referencia primaria com OCR/transcricao suficiente.
- O escopo e `p == 1 mod 4`.
- A soma `Q(p)` das etapas anteriores nao fornece prova independente de `J=2u`; ela retorna ao mesmo momento `J_p`.

## Proximos Testes

1. Provar simbolicamente o Lema 1 por expansao global de caracteres quarticos ou por rota Fourier-Gauss.
2. Fazer OCR/transcricao seletiva da formula de Katre-Rajwade/Parnami que fixa `J(rho,rho)=A+Bi`.
3. Aplicar a mesma disciplina de normalizacao nas somas lineares `-2-2u` das outras orbitas corretivas.

## Referencias Locais

- `teorias/prova_beta_j_2u.md`
- `validacoes/validacao_j_quartic_jacobi.py`
- `resultados/validacao_j_quartic_jacobi.txt`
- `validacoes/validacao_ponte_quartica_global_j.py`
- `resultados/validacao_ponte_quartica_global_j.txt`
- `validacoes/validacao_red_team_ponte_global_j.py`
- `resultados/validacao_red_team_ponte_global_j.txt`
- `validacoes/validacao_normalizacao_jacobi_quartica_A_mod4.py`
- `resultados/validacao_normalizacao_jacobi_quartica_A_mod4.txt`
- `referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md`

## obsidian/labs/sato_tate_vertical_cliques/teorias/prova_beta_j_2u.md

# Prova Beta da Identidade J = 2u

> **Atualizacao 2026-06-30:** o sublema hipergeometrico `U=B(-1)(J(B,B)^2+1)` foi demonstrado em R3 e auditado pela Definicao 3.10. A cadeia global permanece beta porque as passagens Selberg/fibras anteriores ainda precisam de auditoria formal consolidada. Ver `teorias/prova_3f2_sublema_U_v2.md`.

## Autor

Guilherme Farias Lima

## Status

Nota de prova beta / identidade auxiliar ainda nao demonstrada formalmente.

## Nivel de Rigor

R1.

## Resumo

Esta nota isola a identidade auxiliar:

```txt
J(p) = sum_{x,y in F_p} chi(x(x-1)y(y-1)(x-y)) = 2u,
```

onde `p == 1 mod 4`, `p=a^2+b^2`, `a` impar, `b` par, e:

```txt
u = a^2 - b^2.
```

Esta identidade aparece na reparametrizacao da orbita corretiva 3 de `c_3(Gamma)`.

## Problema

A orbita corretiva 3 reduz, apos preservar as restricoes `chi(f)^2`, a:

```txt
representante = -4 - 2u
orbita = -12 - 6u.
```

O nucleo sem borda e:

```txt
J = sum_{x,y} chi(x(x-1)y(y-1)(x-y)).
```

O objetivo e provar `J=2u` por uma identidade classica de somas de Jacobi/Jacobsthal.

## Hipotese Central

A soma `J` e um avatar de uma soma de Jacobsthal de ordem 4. O valor `2u` sugere que ela esta ligada ao parametro `u=a^2-b^2` dos numeros ciclotomicos de ordem 4, nao a um momento vertical novo.

## Desenvolvimento

Reescreva `J` agrupando por `y=v`:

```txt
J
= sum_v chi(v(v-1)) sum_x chi(x(x-1)(x-v)).
```

Pela definicao:

```txt
a_v = - sum_x chi(x(x-1)(x-v)).
```

Logo:

```txt
J = - sum_v chi(v(v-1)) a_v.
```

Assim, `J=2u` e equivalente ao momento linear torcido:

```txt
sum_v chi(v(v-1)) a_v = -2u.
```

## Validacao Computacional

Arquivo:

```txt
validacoes/validacao_identidade_j_2u.py
```

Resultado:

```txt
resultados/validacao_identidade_j_2u.txt
```

Status: `PASSOU`.

O teste validou dois caminhos:

```txt
J_direto = sum_{x,y} chi(x(x-1)y(y-1)(x-y))
J_legendre = -sum_v chi(v(v-1))a_v
```

e confirmou:

```txt
J_direto = J_legendre = 2u
```

para primos `p == 1 mod 4` de `5` ate `241` na amostra testada.

## Red Team

**Possivel contraexemplo:** a igualdade poderia depender da convencao de `u`.

**Resposta:** a validacao usa `p=a^2+b^2`, `a` impar e `b` par. Alterar essa convencao muda o sinal esperado.

**Risco de artefato:** `J` pode parecer momento de Legendre, mas o valor `2u` indica uma soma ciclotomica classica.

**Conclusao:** manter como identidade auxiliar beta, nao como descoberta.

## Evidencia Formal

Demonstracao completa: nao.

Reducao formal ja obtida:

```txt
J = -sum_v chi(v(v-1))a_v.
```

Identidade pendente:

```txt
sum_v chi(v(v-1))a_v = -2u.
```

## Caminho de Prova Sugerido

1. Expressar `a_v` como soma cubica de Legendre.
2. Trocar as somas em `v` e `x`.
3. Identificar a soma resultante como uma soma de Jacobi/Jacobsthal de ordem 4.
4. Usar a normalizacao classica para `p=a^2+b^2`, `a` impar, `b` par.
5. Comparar com Katre-Rajwade 1987, onde `u` aparece na resolucao de ambiguidade de sinal de ordem 4/Jacobsthal.

## Ancora de Precedencia em Katre-Rajwade 1987

Foi criada uma transcricao seletiva:

```txt
referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md
```

Ponto relevante: Katre-Rajwade 1987 trabalham com `q=p^n == 1 mod 4` e parametros:

```txt
q = s^2 + t^2,  s == 1 mod 4.
```

Quando `p == 1 mod 4` e `q=p^2`, a formula deles para `s` implica:

```txt
s = s0^2 - t0^2.
```

Isto tem a mesma forma do parametro do lab:

```txt
u = a^2 - b^2.
```

A mesma referencia define a soma de Jacobsthal:

```txt
Phi_2(a;q) = sum_x chi(x(x^2+a)).
```

Interpretacao: isso e precedencia forte para o aparecimento de parametros do tipo `u` em somas de Jacobsthal de ordem 4. Ainda nao e prova de que `J` coincide com uma `Phi_2` especifica.

## Comparacao Computacional com Phi_2 em F_{p^2}

Foi criada uma validacao direta da soma de Jacobsthal:

```txt
Phi_2(a;q) = sum_x chi_q(x(x^2+a))
```

no corpo `F_{p^2}`.

Arquivo:

```txt
validacoes/validacao_j_vs_phi2_p2.py
```

Resultado:

```txt
resultados/validacao_j_vs_phi2_p2.txt
```

Status: `PASSOU`.

O teste escolhe representantes das classes multiplicativas:

```txt
fourth
square_nonfourth
nonsquare
```

e calcula `Phi_2` para cada uma. Para os primos testados, observou:

```txt
Phi_2(square_nonfourth; p^2) = 2u = J(p).
```

Tambem apareceu:

```txt
Phi_2(fourth; p^2) = -2u.
```

Interpretacao R1: isto transforma a precedencia estrutural em uma comparacao computacional direta. Ainda nao constroi um isomorfismo formal entre a soma `J` sobre `F_p^2` e uma soma `Phi_2(a;p^2)`, mas identifica a classe correta em `F_{p^2}`: quadrado que nao e quarta potencia.

## Reducao por Soma de Jacobi Quartica

Seja `rho` um caractere quartico de `F_p^*`, com:

```txt
rho^2 = chi.
```

A validacao computacional indica a identidade intermediaria:

```txt
J(p) = J(rho,rho)^2 + conjugado(J(rho,rho)^2)
     = 2 Re(J(rho,rho)^2).
```

Como a normalizacao classica de ordem 4 escreve:

```txt
J(rho,rho) = A + Bi,
```

com:

```txt
A^2 + B^2 = p,
```

temos:

```txt
2 Re(J(rho,rho)^2) = 2(A^2 - B^2).
```

Na convencao usada pelo lab, isto e exatamente:

```txt
2u = 2(a^2-b^2).
```

Validacao:

```txt
validacoes/validacao_j_quartic_jacobi.py
resultados/validacao_j_quartic_jacobi.txt
```

Status: `PASSOU` para `p = 5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`.

Interpretacao R1: esta e uma reducao mais limpa que a comparacao por `F_{p^2}`. Ela identifica a combinacao exata de soma de Jacobi quartica que produz `J=2u`. O passo ainda pendente e demonstrar formalmente:

```txt
sum_{x,y} chi(x(x-1)y(y-1)(x-y))
= J(rho,rho)^2 + conjugado(J(rho,rho)^2).
```

Uma prova desse passo, somada a avaliacao classica de `J(rho,rho)`, fecharia a identidade auxiliar `J=2u` em nivel formal.

## Ponte Global Separavel e Red Team

A combinacao quartica acima pode ser separada em uma soma bidimensional sem o fator diagonal `x-y`:

```txt
S4 = sum_{x,y in F_p} rho(x(1-x)y(1-y)).
```

Como a soma e separavel:

```txt
S4
= (sum_x rho(x(1-x)))^2
= J(rho,rho)^2.
```

A validacao computacional indica a ponte global:

```txt
sum_{x,y} chi(x(x-1)y(y-1)(x-y))
= S4 + conjugado(S4).
```

ou seja:

```txt
J = 2 Re(S4) = 2 Re(J(rho,rho)^2).
```

Validacao:

```txt
validacoes/validacao_ponte_quartica_global_j.py
resultados/validacao_ponte_quartica_global_j.txt
```

Status: `PASSOU` para `p = 5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113`.

Red team importante: a validacao tambem testa uma prova candidata mais forte, linha a linha em `x`, e encontra contraexemplos. Portanto, o caminho formal correto nao deve tentar provar:

```txt
chi(x(1-x)) sum_y chi(y(1-y)(x-y))
= 2 Re(rho(x(1-x)) J(rho,rho))
```

para cada `x`. Essa igualdade e falsa em geral. O cancelamento que remove o fator `x-y` deve ocorrer apenas apos somar globalmente em `x,y`.

## Red Team dos Caminhos Locais

Foi criado um red team especifico para evitar tres provas locais falsas:

```txt
validacoes/validacao_red_team_ponte_global_j.py
resultados/validacao_red_team_ponte_global_j.txt
```

O teste confirma, para `p = 13, 17, 29, 37, 41, 53, 61, 73`:

1. a ponte global `J=S4+conjugado(S4)` continua passando;
2. a igualdade por fibra em `x` falha, embora a soma dos erros por fibra seja zero;
3. a igualdade por diagonal `d=x-y` falha, embora a soma dos erros por diagonal seja zero;
4. o erro por fibra e simetrico por `x -> 1-x`, nao anti-simetrico.

Consequencia metodologica: uma prova formal deve explicar uma ortogonalidade/cancelamento global dos erros locais. Nao basta particionar por fibras, diagonais ou pela involucao `x -> 1-x`.

## Rota Fourier-Gauss para a Prova Global

Uma forma mais estrutural de atacar a ponte global e expandir o fator diagonal por Fourier aditivo. Fixe um caractere aditivo nao trivial `psi` e escreva:

```txt
G(chi) = sum_t chi(t) psi(t).
```

Para `z in F_p`, vale a expansao usual:

```txt
chi(z) = G(chi)^(-1) sum_{t != 0} chi(t) psi(tz).
```

Defina:

```txt
H(t) = sum_x chi(x(1-x)) psi(tx).
```

Substituindo a expansao de `chi(x-y)` em:

```txt
J = sum_{x,y} chi(x(1-x)y(1-y)(x-y)),
```

obtemos a identidade formal:

```txt
J = G(chi)^(-1) sum_{t != 0} chi(t) H(t)H(-t).
```

Foi criada a validacao:

```txt
validacoes/validacao_rota_fourier_ponte_j.py
resultados/validacao_rota_fourier_ponte_j.txt
```

Status: `PASSOU` para `p = 5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97`.

Interpretacao R1: a etapa Fourier em si e uma identidade padrao de Gauss. O ponto ainda nao demonstrado e a avaliacao global:

```txt
G(chi)^(-1) sum_{t != 0} chi(t) H(t)H(-t)
= 2 Re(J(rho,rho)^2).
```

Essa e agora a forma preferida do problema, pois evita as particoes locais refutadas. O proximo passo deve ser avaliar `H(t)` ou a soma ponderada em `t` por Hasse-Davenport, Greene hypergeometric sums ou identidades classicas de Jacobi.

## Reducao Multiplicativa de H(t)

A etapa Fourier pode ser reduzida mais uma vez por transformada multiplicativa. Para `t != 0`, a inversao multiplicativa do caractere aditivo da:

```txt
psi(tx)
= 1/(p-1) sum_A G(A^{-1}) A(tx),
```

onde `A` percorre os caracteres multiplicativos de `F_p^*`. Logo:

```txt
H(t)
= 1/(p-1) sum_A G(A^{-1}) A(t) J(chi A, chi).
```

Substituindo em:

```txt
J = G(chi)^(-1) sum_{t != 0} chi(t)H(t)H(-t),
```

e usando ortogonalidade multiplicativa em `t`, obtemos uma soma unidimensional. Se `B = chi A^{-1}`, entao:

```txt
J
= 1/((p-1)G(chi))
   sum_A
     G(A^{-1})G(B^{-1})
     J(chi A, chi)J(chi B, chi)
     B(-1),

B = chi A^{-1}.
```

Foi criada a validacao:

```txt
validacoes/validacao_reducao_multiplicativa_Ht.py
resultados/validacao_reducao_multiplicativa_Ht.txt
```

Status: `PASSOU` para `p = 5, 13, 17, 29, 37, 41, 53, 61`.

Interpretacao R1: esta reducao remove as variaveis livres `x,y,t`; o problema restante e avaliar a soma unidimensional de produtos de Gauss e Jacobi e provar que ela colapsa para:

```txt
2 Re(J(rho,rho)^2).
```

Esta e uma forma adequada para aplicar Hasse-Davenport ou identidades de produto de Jacobi. Ainda nao e prova final, pois a validacao usa numeros complexos aproximados e nao simplifica simbolicamente a soma em `A`.

## Red Team: A Soma em A Nao e Esparsa Quartica

Uma hipotese tentadora apos a reducao multiplicativa seria que apenas caracteres quarticos contribuem de forma relevante. Essa leitura foi testada e refutada.

Validacao:

```txt
validacoes/validacao_red_team_soma_A_nao_esparsa.py
resultados/validacao_red_team_soma_A_nao_esparsa.txt
```

Resultado: `PASSOU` como red team para `p = 13, 17, 29, 37, 41, 53, 61, 73`.

O teste mostra que, apos a normalizacao da soma em `A`:

```txt
A = 1 e A = chi: modulo 1/(p-1)
demais caracteres: modulo p^(3/2)/(p-1)
```

e existem muitos caracteres nao quarticos com contribuicao grande. Portanto, o colapso para:

```txt
J(rho,rho)^2 + conjugado(J(rho,rho)^2)
```

nao vem de suporte esparso nos caracteres quarticos. Ele deve vir de cancelamento global de fases na soma de todos os caracteres.

## Involucao Natural da Soma em A

Na soma unidimensional, para cada caractere `A` aparece naturalmente:

```txt
B = chi A^{-1}.
```

O termo:

```txt
T(A)
= G(A^{-1})G(B^{-1})J(chi A,chi)J(chi B,chi)B(-1)/((p-1)G(chi))
```

e simetrico em `A` e `B`. Foi criada a validacao:

```txt
validacoes/validacao_involucao_soma_A.py
resultados/validacao_involucao_soma_A.txt
```

Status: `PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73`.

Resultado:

```txt
T(A) = T(chi A^{-1})
```

dentro do erro numerico. Isto reduz a soma em `A` por orbitas da involucao `A -> chi A^{-1}`.

Red team: os pares nao sao, em geral, pares conjugados. As somas de orbitas ainda possuem parte imaginaria grande. Portanto, essa involucao reduz o numero de termos, mas nao explica sozinha o valor real final nem o colapso para `J(rho,rho)^2 + conjugado`.

## Grupo de Conjugacao e Involucao

A proxima simetria natural combina:

```txt
A -> A^{-1}
A -> chi A^{-1}
```

Em indices multiplicativos `k mod p-1`, isto e:

```txt
k -> -k
k -> chi-k.
```

Foi criada a validacao:

```txt
validacoes/validacao_grupo_conjugacao_soma_A.py
resultados/validacao_grupo_conjugacao_soma_A.txt
```

Status: `PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73`.

Resultado: as orbitas do grupo gerado por essas duas involucoes tem tamanhos `2` ou `4`, e a soma de `T(A)` em cada orbita e real dentro do erro numerico.

Interpretacao R1: essa simetria explica a realidade da soma por orbitas. O que ainda falta e avaliar as contribuicoes reais dessas orbitas e provar que sua soma total e:

```txt
J(rho,rho)^2 + conjugado(J(rho,rho)^2).
```

## Perfil dos Valores Reais por Orbita

Foi criada uma validacao para medir as somas reais por orbita do grupo conjugacao-involucao:

```txt
validacoes/validacao_perfil_valores_orbitas_A.py
resultados/validacao_perfil_valores_orbitas_A.txt
```

Status: `PASSOU` para `p = 13, 17, 29, 37, 41, 53`.

O red team testou duas simplificacoes:

1. os valores dependem apenas do tamanho da orbita;
2. as orbitas excepcionais de tamanho 2 dominam a soma.

Ambas falham. As orbitas de tamanho 4 possuem valores reais muito variados, e a contribuicao generica e relevante. Exemplo registrado para `p=29`:

```txt
excepcional = 4.571429
generico    = 37.428571
range_tam4  = 41.325605
```

Conclusao R1: a prova ainda precisa de uma identidade de fase/traco para as orbitas genericas. Classificar por tamanho de orbita ou isolar orbitas excepcionais nao basta.

## Conjugacao Termo a Termo

Foi validada a simetria:

```txt
T(A^{-1}) = conjugado(T(A)).
```

Arquivo:

```txt
validacoes/validacao_conjugacao_termos_A.py
resultados/validacao_conjugacao_termos_A.txt
```

Status: `PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73`.

Consequencia: se a orbita generica tem os quatro termos:

```txt
A, A^{-1}, chi A^{-1}, chi A,
```

entao sua contribuicao e:

```txt
4 Re(T(A)).
```

Isto explica a fase imaginaria das orbitas genericas. O problema formal restante fica mais preciso: avaliar `Re(T(A))` e somar esses valores reais nas orbitas genericas, alem dos termos excepcionais.

## Unidade de Fase para Re(T(A))

Para termos genericos, ja foi observado que:

```txt
|T(A)| = p^(3/2)/(p-1).
```

Defina:

```txt
U(A) = T(A) / |T(A)|.
```

Foi criada a validacao:

```txt
validacoes/validacao_unidade_fase_ReTA.py
resultados/validacao_unidade_fase_ReTA.txt
```

Status: `PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73`.

Conclusao R1:

```txt
orbita_generica(A) = 4 p^(3/2)/(p-1) Re(U(A)).
```

O red team tambem mostrou que `U(A)` nao e, em geral, uma raiz da unidade simples de ordem `p-1`. Portanto, `Re(T(A))` deve ser tratado como traco real de uma unidade de fase de Jacobi/Gauss, nao como avaliacao elementar de caractere.

## Decomposicao Explícita de U(A)

Para `A` generico e `B=chi A^{-1}`, foi validado que:

```txt
U(A)
= gamma(A^{-1}) gamma(B^{-1})
  j(chi A, chi) j(chi B, chi)
  B(-1) / gamma(chi),
```

onde:

```txt
gamma(C) = G(C)/sqrt(p)
j(C,D) = J(C,D)/sqrt(p)
```

nos casos em que os caracteres envolvidos sao nao triviais. A validacao:

```txt
validacoes/validacao_decomposicao_fase_UA.py
resultados/validacao_decomposicao_fase_UA.txt
```

passou para `p = 13, 17, 29, 37, 41, 53, 61, 73`.

Interpretacao R1: o alvo formal agora e uma identidade de traco para o produto normalizado de fases acima. Essa forma e adequada para aplicar Hasse-Davenport ou formulas de produto de Jacobi.

## Simplificacao de U(A) por Gauss Sums

Aplicando a identidade:

```txt
J(C,D)=G(C)G(D)/G(CD)
```

na decomposicao de `U(A)`, e usando:

```txt
B = chi A^{-1}
B^{-1} = chi A
chi B = A^{-1},
```

obtemos, para `A` generico:

```txt
U(A)
= G(A^{-1})^2 G(chi A)^2 G(chi) B(-1)
  / (G(A)G(B)p^(3/2)).
```

Validacao:

```txt
validacoes/validacao_simplificacao_UA_por_gauss.py
resultados/validacao_simplificacao_UA_por_gauss.txt
```

Status: `PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73`.

Interpretacao R1: a fase `U(A)` pode ser estudada inteiramente como produto/razao de somas de Gauss. O proximo passo formal e aplicar Hasse-Davenport ou identidades de produto de Gauss para avaliar o traco real de `U(A)` em orbitas.

## Reflexao de Gauss e Par Misto

A expressao somente em Gauss sums ainda pode ser reduzida por reflexao:

```txt
G(C)G(C^{-1}) = C(-1)p.
```

Como:

```txt
B = chi A^{-1}
B^{-1} = chi A,
```

temos:

```txt
G(A)G(A^{-1}) = A(-1)p
G(B)G(B^{-1}) = B(-1)p.
```

Substituindo na forma:

```txt
U(A)
= G(A^{-1})^2 G(chi A)^2 G(chi) B(-1)
  / (G(A)G(B)p^(3/2)),
```

obtemos:

```txt
U(A) = gamma(chi) M(A)^3 / A(-1),
M(A) = gamma(A^{-1}) gamma(chi A).
```

Validacao:

```txt
validacoes/validacao_reflexao_gauss_mixed_pair_UA.py
resultados/validacao_reflexao_gauss_mixed_pair_UA.txt
```

Status: `PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73, 89, 97`.

Red team: a identidade quadratica de Hasse-Davenport foi validada como controle para pares da forma `G(C)G(chi C)`, mas a substituicao ingenua no par misto `G(A^{-1})G(chi A)` falha genericamente. Logo, o proximo alvo nao e aplicar Hasse-Davenport diretamente a `M(A)`, mas encontrar uma transformacao adicional, uma avaliacao orbital ou uma identidade especifica para esse par misto.

## Orbitas do Par Misto

Definindo:

```txt
V(A) = M(A)^3 / A(-1),
U(A) = gamma(chi)V(A),
M(A) = gamma(A^{-1})gamma(chi A),
```

a validacao orbital confirmou as simetrias:

```txt
M(chi A^{-1}) = M(A)
V(chi A^{-1}) = V(A)
V(A^{-1}) = conjugado(V(A)).
```

Consequentemente, as orbitas geradas por:

```txt
A -> A^{-1}
A -> chi A^{-1}
```

tem soma real em `V(A)`, e portanto tambem em `U(A)`.

Validacao:

```txt
validacoes/validacao_orbitas_par_misto_MA.py
resultados/validacao_orbitas_par_misto_MA.txt
```

Status: `PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73, 89, 97`.

Red team: os valores orbitais nao sao determinados apenas por tamanho da orbita, ordem de `A`, ordem de `A^2` ou classe quartica isolada. Isso bloqueia formulas rasas do tipo "valor orbital = funcao de ordem/classe". O alvo formal deve ser uma identidade para a soma orbital de `V(A)`, nao uma avaliacao individual simples de `M(A)`.

## Parametrizacao Trigonometrica da Soma Orbital

Escrevendo:

```txt
M(A) = exp(i theta_A),
A(-1) = exp(i epsilon_A),  epsilon_A em {0, pi},
V(A) = M(A)^3 / A(-1),
```

a soma orbital fica:

```txt
S_orb(A) = |Orb(A)| Re(V(A))
         = |Orb(A)| cos(3 theta_A - epsilon_A).
```

Validacao:

```txt
validacoes/validacao_parametrizacao_trig_orbital_VA.py
resultados/validacao_parametrizacao_trig_orbital_VA.txt
```

Status: `PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73, 89, 97`.

Red team: fases isoladas de `gamma(A^{-1})` ou `gamma(chi A)` nao explicam a soma orbital. A fase relevante e a fase mista:

```txt
theta_A = arg(gamma(A^{-1})gamma(chi A)).
```

Interpretacao R1: a soma orbital foi reduzida a uma forma trigonometrica exata, mas isso ainda nao e uma avaliacao fechada. O objeto dificil foi deslocado para `theta_A`.

## Momento Cubico Global das Fases Mistas

A parametrizacao orbital permite reescrever a parte generica da soma em `A` como um momento cubico global. Para:

```txt
V(A) = M(A)^3/A(-1),
M(A) = gamma(A^{-1})gamma(chi A),
```

a identidade validada e:

```txt
J = T(1) + T(chi)
    + p^(3/2)/(p-1) gamma(chi) sum_{A != 1,chi} V(A).
```

Os dois termos excepcionais satisfazem:

```txt
T(1) + T(chi) = -2/(p-1).
```

Sublema dos excepcionais. Com caracteres multiplicativos estendidos por zero:

```txt
G(1) = -1
chi(-1) = 1, pois p == 1 mod 4
J(chi,chi) = -1
J(1,chi) = -1.
```

Para `A=1`, temos `B=chi`; para `A=chi`, temos `B=1`. Substituindo na formula de `T(A)`:

```txt
T(A)=G(A^{-1})G(B^{-1})J(chi A,chi)J(chi B,chi)B(-1)
     /((p-1)G(chi)),
```

obtemos:

```txt
T(1) = -1/(p-1)
T(chi) = -1/(p-1).
```

Validacao do sublema:

```txt
validacoes/validacao_sublema_excepcionais_T1_Tchi.py
resultados/validacao_sublema_excepcionais_T1_Tchi.txt
```

Como `J=2u`, a parte generica equivale a:

```txt
p^(3/2)/(p-1) gamma(chi) sum_{A != 1,chi} V(A)
= 2u + 2/(p-1).
```

Validacao:

```txt
validacoes/validacao_momento_cubico_global_VA.py
resultados/validacao_momento_cubico_global_VA.txt
```

Status: `PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113`.

Interpretacao R1: a prova pode mirar a avaliacao global de `sum V(A)`, em vez de tentar fechar `arg M(A)` termo a termo. O sublema excepcional ja tem derivacao curta por identidades padrao de Gauss/Jacobi; o bloco aberto e a parte generica.

## Expansao Ortogonal da Parte Generica

Como:

```txt
V(A)=p^{-3}G(A^{-1})^3G(chi A)^3A(-1),
```

a soma em todos os caracteres `A` pode ser expandida por ortogonalidade multiplicativa. Escrevendo:

```txt
G(A^{-1})^3 = sum_{x1,x2,x3 != 0} A^{-1}(x1x2x3) psi(x1+x2+x3)
G(chi A)^3 = sum_{y1,y2,y3 != 0} chi(y1y2y3)A(y1y2y3) psi(y1+y2+y3),
```

e usando `A(-1)`, a soma em `A` impoe a restricao:

```txt
x1 x2 x3 = - y1 y2 y3.
```

Assim:

```txt
sum_A V(A)
= (p-1)/p^3
  sum_{x_i,y_i != 0, x1x2x3=-y1y2y3}
    chi(y1y2y3) psi(x1+x2+x3+y1+y2+y3).
```

Removendo os dois termos `A=1,chi`, recuperamos a parte generica:

```txt
p^(3/2)/(p-1) gamma(chi) sum_{A != 1,chi} V(A)
= 2u + 2/(p-1).
```

Validacao:

```txt
validacoes/validacao_expansao_ortogonal_sumVA.py
resultados/validacao_expansao_ortogonal_sumVA.txt
```

Status: `PASSOU` para `p = 5, 13, 17, 29, 37, 41, 53, 61, 73`.

Interpretacao R1: o problema agora foi convertido para uma soma restrita por produto em seis variaveis. Ainda nao e uma avaliacao fechada, mas a dependencia de fases individuais foi removida.

## Reducao Torica da Soma Generica

Na expansao ortogonal, aplique a mudanca de variaveis:

```txt
y_i = -x_i t_i.
```

A restricao:

```txt
x1 x2 x3 = - y1 y2 y3
```

passa a ser:

```txt
t1 t2 t3 = 1.
```

Como `p == 1 mod 4`, temos `chi(-1)=1`, logo:

```txt
chi(y1 y2 y3) = chi(x1 x2 x3).
```

Para `t_i` fixo, a soma em cada `x_i` e:

```txt
sum_{x != 0} chi(x) psi(x(1-t_i))
= 0, se t_i = 1,
= chi(1-t_i) G(chi), se t_i != 1.
```

Portanto:

```txt
sum_A V(A)
= (p-1)G(chi)^3/p^3
  sum_{t1,t2 != 0, t3=(t1t2)^-1, t_i != 1}
    chi((1-t1)(1-t2)(1-t3)).
```

Validacao:

```txt
validacoes/validacao_reducao_torica_sumVA.py
resultados/validacao_reducao_torica_sumVA.txt
```

Status: `PASSOU` para `p = 5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137`.

Interpretacao R1: a soma de seis variaveis colapsa para uma soma torica dupla de Legendre. Isso ainda nao fecha `J=2u`; o novo alvo e avaliar ou identificar geometricamente:

```txt
Q(p)=sum_{t1,t2 != 0, t3=(t1t2)^-1, t_i != 1}
       chi((1-t1)(1-t2)(1-t3)).
```

## Identificacao de Q(p) por Fibras de Legendre

Escrevendo `a=t1`, `b=t2` e `t3=(ab)^-1`, temos:

```txt
1 - (ab)^-1 = (ab-1)/(ab).
```

Como `chi(z^-1)=chi(z)` para `z != 0`, segue:

```txt
chi((1-a)(1-b)(1-(ab)^-1))
= chi(a(1-a)b(1-b)(ab-1)).
```

Os casos excluidos `a=0`, `b=0`, `a=1`, `b=1` e `ab=1` viram zeros do polinomio. Portanto a soma restrita se estende para:

```txt
Q(p)=sum_{a,b in F_p} chi(a(1-a)b(1-b)(ab-1)).
```

Fibrando em `a`:

```txt
Q(p)=sum_a chi(a(1-a)) sum_b chi(b(1-b)(ab-1)).
```

Para `a != 0`, a fibra interna e uma curva de Legendre. De fato:

```txt
b(1-b)(ab-1) = -a b(b-1)(b-a^-1).
```

Com a normalizacao:

```txt
a_v = - sum_x chi(x(x-1)(x-v)),
```

obtemos:

```txt
sum_b chi(b(1-b)(ab-1)) = -chi(a) a_{a^-1}.
```

Como `p == 1 mod 4`, isso reduz:

```txt
Q(p)
= -sum_{a != 0} chi(a(1-a))chi(a)a_{a^-1}
= -sum_{a != 0} chi(1-a)a_{a^-1}.
```

Substituindo `v=a^-1`:

```txt
chi(1-a)=chi(1-v^-1)=chi((v-1)/v)=chi(v(v-1)).
```

Logo:

```txt
Q(p) = -sum_v chi(v(v-1)) a_v = J(p) = 2u.
```

Validacao:

```txt
validacoes/validacao_Qp_superficie_legendre.py
resultados/validacao_Qp_superficie_legendre.txt
```

Status: `PASSOU` para `p = 5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`.

Interpretacao R1/R2-beta: a reducao torica nao apenas simplifica a soma generica; ela retorna exatamente ao momento linear torcido de Legendre que define `J(p)`. Isso fecha um ciclo interno da derivacao, mas ainda deve ser revisado em forma de prova limpa e com normalizacoes de sinais auditadas.

## Red Team da Cadeia `sum_A V(A) -> Q(p) -> J(p)`

A cadeia nova foi auditada em:

```txt
red_team/red_team_cadeia_sumV_Qp_J.md
```

Conclusao da auditoria: o trecho:

```txt
sum_A V(A) -> Q(p) -> J(p)
```

passou na revisao de sinal, dominio e termos excepcionais. O sinal negativo em:

```txt
Q(p)=-sum_v chi(v(v-1))a_v
```

vem da normalizacao:

```txt
a_v=-sum_x chi(x(x-1)(x-v)).
```

A auditoria tambem conclui que a soma torica `Q(p)` nao deve ser tratada como objeto novo independente: ela e uma reparametrizacao do momento linear torcido `J(p)`.

Status: manter beta. Nao promover a R3 ate redigir a prova formal independente de `J(p)=2u`, com normalizacao de `J(rho,rho)`/Jacobsthal auditada contra a literatura primaria.

## Normalizacao Quartica de `J(rho,rho)`

Para a soma de Jacobi quartica:

```txt
J(rho,rho)=sum_x rho(x)rho(1-x)=A+Bi,
```

a normalizacao classica esperada e:

```txt
A^2+B^2=p,
A == -1 mod 4.
```

No lab, a representacao usada para `u` e:

```txt
p=a^2+b^2,  a > 0 impar,  b > 0 par,
u=a^2-b^2.
```

A auditoria computacional mostra que:

```txt
A = a,  se a == 3 mod 4,
A = -a, se a == 1 mod 4,
|B|=b.
```

Logo:

```txt
Re(J(rho,rho)^2)=A^2-B^2=a^2-b^2=u,
```

e portanto:

```txt
2Re(J(rho,rho)^2)=2u.
```

O sinal de `B` depende da escolha entre os dois caracteres quarticos conjugados; ele nao afeta `Re(J(rho,rho)^2)`.

Validacao:

```txt
validacoes/validacao_normalizacao_jacobi_quartica_A_mod4.py
resultados/validacao_normalizacao_jacobi_quartica_A_mod4.txt
```

Status: `PASSOU` para `p = 5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149, 157, 173, 181, 193, 197, 229, 233, 241`.

Interpretacao R1/R2-beta: a normalizacao interna agora esta compativel com a convencao classica `A == -1 mod 4`. Ainda falta transcrever/OCRar a formula primaria exata de Katre-Rajwade/Parnami que fixa a mesma normalizacao no texto historico.

## Prova Formal Beta Consolidada

Foi criada uma versao limpa da prova beta em:

```txt
teorias/prova_formal_beta_j_2u_v1.md
```

A proposicao registrada e:

```txt
J(p)=2u
```

sob o lema beta:

```txt
J(p)=2Re(J(rho,rho)^2).
```

A parte final da avaliacao e formal:

```txt
J(rho,rho)=A+Bi,
A^2+B^2=p,
A == -1 mod 4,
Re(J(rho,rho)^2)=A^2-B^2=u.
```

Status: R2-beta. A nota nao promove o resultado para R3 porque o lema global `J(p)=2Re(J(rho,rho)^2)` ainda precisa de demonstracao simbolica completa.

## Limitacoes

- Ainda falta a prova por referencia ou derivacao completa.
- O resultado vale no escopo `p == 1 mod 4`.
- A validacao computacional nao substitui uma prova geral.
- A reducao quartica isola a formula de Jacobi esperada, mas ainda falta expandir os caracteres quarticos e provar o cancelamento dos termos nao quadraticos.
- A ponte quartica e global; uma prova por fibras em `x` foi refutada pela validacao.
- A prova por diagonais `x-y=d` tambem foi refutada; o cancelamento e mais global que essas particoes naturais.
- A rota Fourier foi validada numericamente com complexos aproximados; a demonstracao final precisa ser escrita em somas de Gauss/Jacobi exatas.
- A reducao multiplicativa ainda deixa uma soma sobre todos os caracteres `A`; falta demonstrar o colapso para caracteres quarticos.
- O caminho "somente caracteres quarticos sobrevivem" foi refutado; a prova deve explicar cancelamento de fases de muitos termos.
- A involucao `A -> chi A^{-1}` reduz a soma, mas nao torna os pares reais; ainda resta cancelamento entre orbitas.
- O grupo gerado por `A -> A^{-1}` e `A -> chi A^{-1}` explica a realidade por orbitas, mas ainda nao avalia os valores reais dessas orbitas.
- Os valores reais por orbita nao dependem apenas do tamanho da orbita; falta uma identidade mais fina de fase/traco.
- A conjugacao termo a termo reduz orbitas genericas a `4 Re(T(A))`, mas ainda nao fornece formula fechada para `Re(T(A))`.
- A unidade de fase `U(A)` nao e raiz da unidade simples; a prova precisa lidar com fases de Jacobi/Gauss.
- A decomposicao de `U(A)` foi validada numericamente e simplificada por reflexao de Gauss, mas ainda nao ha avaliacao formal do traco real.
- A forma apenas em Gauss sums nao colapsa por Hasse-Davenport quadratico direto; falta uma identidade para o par misto.
- A reflexao de Gauss reduz `U(A)` ao cubo do par misto `M(A)=gamma(A^{-1})gamma(chi A)`, mas Hasse-Davenport quadratico nao se aplica diretamente a esse par.
- As orbitas do par misto sao reais, mas seus valores nao sao determinados por invariantes simples testados.
- A parametrizacao trigonometrica orbital e exata numericamente, mas ainda depende de `arg M(A)`; nao fecha `J=2u`.
- O momento cubico global foi validado numericamente; os termos excepcionais tem sublema curto, mas ainda falta derivacao formal da parte generica `sum V(A)`.
- A expansao ortogonal remove a fase individual, mas ainda deixa uma soma restrita de seis variaveis a ser reduzida.
- A reducao torica transforma a soma restrita em uma soma dupla `Q(p)` e a validacao por fibras mostra `Q(p)=J(p)=2u`; ainda falta transformar a cadeia inteira em prova formal revisada.
- O red team da cadeia `sum_A V(A) -> Q(p) -> J(p)` passou, mas mostrou que `Q(p)` nao e uma nova avaliacao independente; a ancora final ainda e `J(p)=2u`.
- A normalizacao `J(rho,rho)=A+Bi` foi validada com `A == -1 mod 4`, mas a checagem historica ainda e parcial porque os PDFs antigos seguem sem OCR confiavel.
- A prova formal beta consolidada fecha a avaliacao de `2Re(J(rho,rho)^2)`, mas ainda depende do lema global `J(p)=2Re(J(rho,rho)^2)`.
- O lema global foi isolado como sublema Selberg/Dixon candidato em `teorias/prova_beta_lema_global_selberg_dixon_j_v1.md`; a forma passou em validacao exata, mas ainda falta prova/citacao primaria.
- A passagem da Selberg total para o locus split foi formalizada condicionalmente em `teorias/prova_beta_split_selberg_j_v1.md`: se `Se_full=conjugado(J(rho,rho)^2)`, entao `J=2Re(J(rho,rho)^2)`.

## Proximos Testes

1. Buscar ou demonstrar a avaliacao Selberg total `sum_c mu(c)chi(c(0)c(1))rho(D(c))=conjugado(J(rho,rho)^2)`.
2. Fazer OCR/transcricao seletiva adicional de Katre-Rajwade/Parnami para ancorar textualmente `J(rho,rho)=A+Bi`.
3. Depois atacar a soma linear ponderada `sum_v peso(v)a_v=-2-2u`.

## Referencias

- `teorias/prova_beta_orbitas_corretivas_c3_gamma.md`
- `validacoes/validacao_identidade_j_2u.py`
- `resultados/validacao_identidade_j_2u.txt`
- `validacoes/validacao_j_vs_phi2_p2.py`
- `resultados/validacao_j_vs_phi2_p2.txt`
- `validacoes/validacao_j_quartic_jacobi.py`
- `resultados/validacao_j_quartic_jacobi.txt`
- `validacoes/validacao_ponte_quartica_global_j.py`
- `resultados/validacao_ponte_quartica_global_j.txt`
- `validacoes/validacao_red_team_ponte_global_j.py`
- `resultados/validacao_red_team_ponte_global_j.txt`
- `validacoes/validacao_rota_fourier_ponte_j.py`
- `resultados/validacao_rota_fourier_ponte_j.txt`
- `validacoes/validacao_reducao_multiplicativa_Ht.py`
- `resultados/validacao_reducao_multiplicativa_Ht.txt`
- `validacoes/validacao_red_team_soma_A_nao_esparsa.py`
- `resultados/validacao_red_team_soma_A_nao_esparsa.txt`
- `validacoes/validacao_involucao_soma_A.py`
- `resultados/validacao_involucao_soma_A.txt`
- `validacoes/validacao_grupo_conjugacao_soma_A.py`
- `resultados/validacao_grupo_conjugacao_soma_A.txt`
- `validacoes/validacao_perfil_valores_orbitas_A.py`
- `resultados/validacao_perfil_valores_orbitas_A.txt`
- `validacoes/validacao_conjugacao_termos_A.py`
- `resultados/validacao_conjugacao_termos_A.txt`
- `validacoes/validacao_unidade_fase_ReTA.py`
- `resultados/validacao_unidade_fase_ReTA.txt`
- `validacoes/validacao_decomposicao_fase_UA.py`
- `resultados/validacao_decomposicao_fase_UA.txt`
- `validacoes/validacao_simplificacao_UA_por_gauss.py`
- `resultados/validacao_simplificacao_UA_por_gauss.txt`
- `validacoes/validacao_reflexao_gauss_mixed_pair_UA.py`
- `resultados/validacao_reflexao_gauss_mixed_pair_UA.txt`
- `validacoes/validacao_orbitas_par_misto_MA.py`
- `resultados/validacao_orbitas_par_misto_MA.txt`
- `validacoes/validacao_parametrizacao_trig_orbital_VA.py`
- `resultados/validacao_parametrizacao_trig_orbital_VA.txt`
- `validacoes/validacao_momento_cubico_global_VA.py`
- `resultados/validacao_momento_cubico_global_VA.txt`
- `validacoes/validacao_sublema_excepcionais_T1_Tchi.py`
- `resultados/validacao_sublema_excepcionais_T1_Tchi.txt`
- `validacoes/validacao_expansao_ortogonal_sumVA.py`
- `resultados/validacao_expansao_ortogonal_sumVA.txt`
- `validacoes/validacao_reducao_torica_sumVA.py`
- `resultados/validacao_reducao_torica_sumVA.txt`
- `validacoes/validacao_Qp_superficie_legendre.py`
- `resultados/validacao_Qp_superficie_legendre.txt`
- `red_team/red_team_cadeia_sumV_Qp_J.md`
- `validacoes/validacao_normalizacao_jacobi_quartica_A_mod4.py`
- `resultados/validacao_normalizacao_jacobi_quartica_A_mod4.txt`
- `teorias/prova_formal_beta_j_2u_v1.md`
- `teorias/prova_beta_lema_global_selberg_dixon_j_v1.md`
- `validacoes/validacao_sublema_selberg_dixon_j.py`
- `resultados/validacao_sublema_selberg_dixon_j.txt`
- `teorias/prova_beta_split_selberg_j_v1.md`
- `validacoes/validacao_decomposicao_split_irred_selberg_j.py`
- `resultados/validacao_decomposicao_split_irred_selberg_j.txt`
- `referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md`
- `referencias/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal.pdf`
- `referencias/PRECEDENCIA_C5_T5.md`

## obsidian/labs/sato_tate_vertical_cliques/red_team/red_team_cadeia_sumV_Qp_J.md

# Red Team - Cadeia `sum_A V(A) -> Q(p) -> J(p) -> 2u`

## Autor

Guilherme Farias Lima

## Status

Revisao critica beta.

## Nivel de Rigor

R1/R2-beta.

## Hipotese Avaliada

A cadeia formal:

```txt
sum_A V(A) -> Q(p) -> -sum_v chi(v(v-1))a_v -> J(p) -> 2u
```

nao contem erro de sinal, dominio ou termo excepcional no trecho novo `sum_A V(A) -> Q(p) -> J(p)`.

## Escopo

Esta auditoria revisa apenas o trecho novo criado pela expansao ortogonal, reducao torica e identificacao por fibras de Legendre.

Ela nao prova independentemente a identidade final `J(p)=2u`; essa ancora continua dependendo da reducao quartica/Jacobsthal registrada em `teorias/prova_beta_j_2u.md` e das validacoes associadas.

## Cadeia Revisada

### 1. Expansao ortogonal

Definindo:

```txt
V(A)=p^-3 G(A^-1)^3 G(chi A)^3 A(-1),
```

a soma em todos os caracteres `A` impoe:

```txt
A((-y1y2y3)/(x1x2x3)) = 1
```

somente quando:

```txt
x1x2x3 = -y1y2y3.
```

Assim:

```txt
sum_A V(A)
= (p-1)/p^3
  sum_{x_i,y_i != 0, x1x2x3=-y1y2y3}
    chi(y1y2y3) psi(sum x_i + sum y_i).
```

**Resultado do red team:** passou. O sinal `-` vem de `A(-1)` e esta coerente com a validacao `validacoes/validacao_expansao_ortogonal_sumVA.py`.

### 2. Mudanca torica

Com:

```txt
y_i=-x_i t_i,
```

a restricao vira:

```txt
t1t2t3=1.
```

Como `p == 1 mod 4`, `chi(-1)=1`, entao:

```txt
chi(y1y2y3)=chi(x1x2x3).
```

Para cada `t`:

```txt
sum_{x != 0} chi(x) psi(x(1-t))
= 0, se t=1,
= chi(1-t)G(chi), se t != 1.
```

Logo:

```txt
sum_A V(A)
= (p-1)G(chi)^3/p^3 Q(p),
```

onde:

```txt
Q(p)=sum_{t1,t2 != 0, t3=(t1t2)^-1, t_i != 1}
       chi((1-t1)(1-t2)(1-t3)).
```

**Resultado do red team:** passou. O caso `t_i=1` nao foi descartado arbitrariamente; ele contribui zero pela soma de Gauss degenerada.

### 3. Extensao afim de `Q(p)`

Escrevendo `a=t1`, `b=t2`:

```txt
1-(ab)^-1 = (ab-1)/(ab).
```

Como `chi(z^-1)=chi(z)`:

```txt
chi((1-a)(1-b)(1-(ab)^-1))
= chi(a(1-a)b(1-b)(ab-1)).
```

Os pontos excluidos:

```txt
a=0, b=0, a=1, b=1, ab=1
```

viram zeros de:

```txt
a(1-a)b(1-b)(ab-1).
```

Portanto:

```txt
Q(p)=sum_{a,b in F_p} chi(a(1-a)b(1-b)(ab-1)).
```

**Resultado do red team:** passou. A extensao para `F_p^2` nao adiciona contribuicao espuria.

### 4. Identificacao das fibras

Fibrando em `a`:

```txt
Q(p)=sum_a chi(a(1-a)) sum_b chi(b(1-b)(ab-1)).
```

Para `a != 0`:

```txt
b(1-b)(ab-1) = -a b(b-1)(b-a^-1).
```

Como `chi(-1)=1`, e usando:

```txt
a_v = -sum_x chi(x(x-1)(x-v)),
```

obtemos:

```txt
sum_b chi(b(1-b)(ab-1)) = -chi(a)a_{a^-1}.
```

Entao:

```txt
Q(p)
= -sum_{a != 0} chi(a(1-a))chi(a)a_{a^-1}
= -sum_{a != 0} chi(1-a)a_{a^-1}.
```

Substituindo `v=a^-1`:

```txt
chi(1-a)=chi(1-v^-1)=chi((v-1)/v)=chi(v(v-1)).
```

Os termos `v=0` e `v=1` sao zero pelo fator `chi(v(v-1))`. Portanto:

```txt
Q(p)=-sum_v chi(v(v-1))a_v = J(p).
```

**Resultado do red team:** passou. O sinal negativo vem da definicao de `a_v` e nao deve ser removido.

## Perguntas Obrigatorias de Red Team

**Existe contraexemplo simples?**  
Nao encontrado nos primos testados. As validacoes exatas cobrem `p = 5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`.

**O resultado pode ser artefato de implementacao?**  
Risco reduzido, porque `Q_tor`, `Q_aff`, `Q_fib`, `Q_trace` e `2u` foram calculados por caminhos separados em `validacoes/validacao_Qp_superficie_legendre.py`.

**A metrica mede o avanco real?**  
Sim, parcialmente. Ela mede coerencia exata da reparametrizacao. Nao mede originalidade historica nem substitui prova final de `J(p)=2u`.

**Existe explicacao mais simples?**  
Sim. A soma torica nao e um novo objeto: ela e uma reparametrizacao do momento linear torcido de Legendre `J(p)`.

**A conclusao esta mais forte que a evidencia?**  
Nao, desde que a conclusao seja limitada ao trecho `sum_A V(A) -> Q(p) -> J(p)`. Promover `J=2u` a teorema final ainda exige a prova quartica/Jacobsthal limpa.

## Fragilidades Restantes

1. A cadeia `sum_A V(A) -> Q(p) -> J(p)` fecha um ciclo interno, mas nao fornece nova prova independente de `J=2u`.
2. A etapa anterior que reduz `J` a `2u` ainda precisa ser redigida em forma formal completa com normalizacao de `J(rho,rho)`.
3. A normalizacao de `G(chi)` depende do caractere aditivo canonico; qualquer mudanca de `psi` exige repetir as validacoes.
4. O escopo continua sendo `p == 1 mod 4`.

## Conclusao

Conclusao: **manter beta / testar mais**.

O trecho novo passou no red team algébrico e computacional. Ele deve ser usado como prova beta da reparametrizacao:

```txt
sum_A V(A) -> Q(p) -> J(p).
```

Ainda nao promover para R3 enquanto a ancora:

```txt
J(p)=2u
```

nao estiver escrita como prova formal independente, com sinal de `u` auditado contra Katre-Rajwade/Parnami.

## obsidian/labs/sato_tate_vertical_cliques/validacoes/auditoria_gates_c6_w3.py

from pathlib import Path


LAB = Path(__file__).resolve().parents[1]
DOC = LAB / "teorias" / "gates_c6_w3_v1.md"

BASES = {
    "normalizacao_v2": LAB / "resultados" / "auditoria_normalizacao_global_s512_k5_v2.txt",
    "precedencia_conservadora": LAB / "resultados" / "auditoria_consolidacao_precedencia_k5_c3_t5.txt",
    "mod7_nao_t5": LAB / "resultados" / "auditoria_metrica_nao_t5_anomalia_mod7.txt",
    "tautologia_w3": LAB / "resultados" / "detector_tautologia_w3.txt",
}


def read_text_any(path):
    raw = path.read_bytes()
    for encoding in ("utf-8", "utf-16", "latin-1"):
        try:
            return raw.decode(encoding)
        except UnicodeDecodeError:
            continue
    return raw.decode("utf-8", errors="replace")


def main():
    doc = read_text_any(DOC)
    base_texts = {name: read_text_any(path) for name, path in BASES.items()}

    required_doc = [
        "Gate 1: Tautologia",
        "Gate 2: Indices `X_k`",
        "Gate 3: Normalizacao Propria",
        "Gate 4: Contagem Bruta Independente",
        "Gate 5: Baselines Aritmeticos",
        "features >= observacoes  =>  sobreajuste presumido, R0",
        "K_6(P_p) = |E(P_p)| * c_4(Gamma_e) / binom(6,2)",
        "p(p-1)c_4(Gamma_e)/60",
        "provar/auditar a incidencia K_6(P_p)=p(p-1)c_4(Gamma_e)/60",
    ]
    missing = [item for item in required_doc if item not in doc]

    base_ok = {
        "normalizacao_v2": "status_global: PASSOU" in base_texts["normalizacao_v2"],
        "precedencia_conservadora": "status_global: PASSOU" in base_texts["precedencia_conservadora"],
        "mod7_nao_t5": "status_global: PASSOU" in base_texts["mod7_nao_t5"]
        and "abandonar anomalia mod 7 como motivacao ativa" in base_texts["mod7_nao_t5"],
        "tautologia_w3": "status_global: PASSOU" in base_texts["tautologia_w3"]
        or "status_global: PASSOU" in (LAB / "validacoes" / "auditoria_tautologia_c6_resultado.md").read_text(encoding="utf-8", errors="ignore"),
    }

    forbidden_before_allowed = doc.split("Permitido:", 1)[0]
    dangerous_w3_claim = "W_3 confirmado" in forbidden_before_allowed

    print("[VALIDACAO]")
    print("hipotese: os gates c6/W3 impedem regressao/LLL/orbitas antes de normalizacao, tautologia e contagem bruta")
    print("arquivo_teorico: teorias/gates_c6_w3_v1.md")
    print("arquivo_teste: validacoes/auditoria_gates_c6_w3.py")
    print("entrada: normalizacao v2, precedencia consolidada, mod7 nao-T5, detector de tautologia W3")
    print("criterio_sucesso: gates documentados, bases PASSOU, proximo passo limitado a incidencia/contagem bruta")
    print("nivel_rigor: R1 metodologico")
    print()
    print(f"missing_required={missing}")
    for name, ok in base_ok.items():
        print(f"base_{name}_ok={ok}")
    print(f"dangerous_w3_positive_claim={dangerous_w3_claim}")
    print()

    ok = not missing and all(base_ok.values()) and not dangerous_w3_claim

    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if ok else 'FALHOU'}")
    print("decisao: gates c6/W3 preparados; proximo passo permitido e incidencia /60 ou contagem bruta pequena")
    print("limite: nao valida W3 nem formula modular")
    print("proximo_passo: provar/auditar K6=p(p-1)c4(Gamma_e)/60")
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
