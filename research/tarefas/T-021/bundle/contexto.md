---
id: bundle:e7602e97-90bd-4c3a-8a62-21d86f0a6188:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:e7602e97-90bd-4c3a-8a62-21d86f0a6188
---

# Contexto — T-021

## obsidian/brain/REGISTRY.md

# 📋 RESEARCH REGISTRY — Single Source of Truth
> **Última atualização**: 30/mai/2026 | **Claims**: 77+ | **Retrações**: 9 | **Frentes**: 9 ativas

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
| C-012 | Σa_p/√p é soma correta para M₂ EC | ✅ | 3 somas comparadas em C++ (10⁸) | 16/mai |
| C-013 | θ_EC(Σa_p/√p, detrend linear) = 0.894 | ⚠️ | Drift residual é logarítmico | 14/mai |
| C-014 | Schoof puro O(log⁵p) sem fallback (CM + genéricas) | ✅ | 15.390/15.390, 3 curvas, p≤50K | 13→21/mai |
| C-015 | Sato-Tate: genéricas → semicírculo perfeito | ✅ | `deep_generic.js`, p~10¹⁰ | 13/mai |
| C-016 | Motor CM O(log³p): Cornacchia + Legendre mod 3 | ✅ | 14.351/14.351 testes, 0 falhas, 700× speedup | 21/mai |
| C-017 | 33/33 zeros L(E,s) secp256k1 vs LMFDB (GRH γ≈19.7) | ✅ | `zeros_LE_v11.cpp`, N=21168, ε=+1, erro<6e-3 | 21/mai |
| C-018 | Sato-Tate CM d=-3: arco-seno 1/(π√(1-x²)), NÃO uniforme | ✅ | 664K primos, match 3 casas decimais | 21/mai |
| C-019 | Schoof 256-bit secp256k1: 26/26 resíduos CRT vs ordem publicada | ✅ | `schoof_bigint.py`, ℓ=2..97, ~6h Python puro | 22/mai |
| C-106 | Assinatura CM de Hecke/Eisenstein para y²=x³+7 (secp256k1, d=−3, Z[ω]): p≡2 mod 3 ⟹ a_p=0; p≡1 mod 3 (split) ⟹ 4p−a_p²=3b², com a_p=−2Re(π̄·χ₆(4D)) e primário π≡2 mod 3. Má redução: {2,3,7} | ✅ | Contagem direta p≤3000: inertes **221/221**, split **206/206**, 0 violações (verif. independente). Teorema clássico (Deuring; Ireland–Rosen cap.18) — reivindicação é só a **verificação computacional** p/ secp256k1. *ID reatribuído: proposta pedia C-075 (ocupado por c₅ Paley)* | 16/jul |
| C-107 | Engine algébrica do resíduo sêxtuplo: computa a_p via Z[ω] sem contagem de pontos | ✅ | Motor por trás de C-106; correção herdada da verificação de C-106. Medido: 455M primos em 389s (~60×). ⚠️ **figura de speedup pendente de protocolo §20** (ambiente/flags/baseline). Habilita M₂ >10¹² e Sato-Tate CM em escala | 16/jul |
| C-108 | **Muro R-09 (obstrução, resultado negativo):** o estimador $S(X)=\sum_{p\le X}a_p/\sqrt p$ para M₂ de $L(E,s)$ mede a **variância trivial diagonal** $\sum a_p^2/p\sim X/\ln X$ (Sato-Tate), que é **invariante à ordem**; logo $\|S(X)\|\sim\sqrt{X/\ln X}$ força $\theta\to0.5^-$ (medido ≈0.44) **com ou sem GRH**. O termômetro M₂ **não transfere** de ζ para $L(E,s)$ sem subtrair o termo diagonal | ✅ | `labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md`: razão $\sum a_p^2/p \div (X/\ln X)\approx1.09$ **constante em 4 escalas**; invariância à ordem confirmada por shuffle (§27). Verificado (não suposto por analogia) a pedido do Guilherme. **Encerra P-009 Claim 2** (pedia "C-076", ID ocupado) como obstrução citável — ⛔ **NÃO é evidência de GRH**. Explica R-09/R-10. Base da §3.1 do paper 10 | 20/jul |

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
| C-073 | Densidade squarefree de trinomiais (D=3) converge a zero de forma sub-exponencial rápida $O(N^{-1.5})$: $41.6\% \to 1.5\%$ em 12 escalas monotônicas | ✅ | `25_densidade_nula_3d.py`, 302.621 elementos em N=120 | 26/mai |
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

## research/MANIFESTO.md

---
id: research.manifesto
tipo_documento: governanca.constituicao
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-10
---

# Manifesto da Arquitetura Documental de Pesquisa

**Autor intelectual:** Guilherme Farias Lima  
**Status:** implementação inicial ativa com convivência controlada  
**Escopo:** camada `research/`; nao altera nem reinterpreta artefatos historicos

## 1. Finalidade

Esta arquitetura transforma pesquisa em uma cadeia auditavel:

```text
pergunta -> contexto congelado -> tarefa -> execucao -> evidencia -> revisao
         -> integracao -> projecoes
```

O objetivo nao e aumentar a quantidade de documentos. E garantir que cada afirmacao
tenha natureza, escopo, evidencia, estado e responsabilidade inequivocos.

## 2. Principios invariantes

1. Toda ideia, hipotese, prova, experimento, resultado e derivacao pertence a
   **Guilherme Farias Lima**.
2. Documento historico e imutavel no sentido epistemico: pode receber anotacao ou
   relacao posterior, mas seu estado passado nao e reescrito como se nunca tivesse
   existido.
3. Tipo de artefato, tipo de afirmacao, rigor, resultado de teste, estado de claim,
   originalidade, maturidade editorial e estado operacional sao dimensoes distintas.
4. `PASSOU` significa que um teste passou. Nao significa que uma hipotese foi provada,
   que um claim foi confirmado ou que um artigo e publicavel.
5. `R4` significa evidencia formal ou independentemente estabelecida no escopo
   declarado. Publicabilidade e originalidade sao julgadas em eixos separados.
6. Nenhum agente cientifico recompõe contexto por conta propria. Ele recebe um
   **bundle imutavel** montado e verificavel.
7. Nenhuma superficie autoritativa admite dual-write. Ha um escritor por transicao;
   vistas humanas sao projecoes, nunca uma segunda fonte de verdade.
8. Integracao e ato diferente de producao. Quem produz evidencia nao a integra sozinho
   ao registro canonico.
9. Ausencia de precedente nao prova originalidade. Evidencia numerica nao prova uma
   afirmacao universal. Prova correta de resultado conhecido nao cria novidade.
10. Conflito nao e resolvido por precedencia silenciosa: ele vira objeto explicito,
    bloqueante e rastreavel.

## 3. As cinco camadas

| camada | conteudo | regra |
|---|---|---|
| normativa | taxonomias, schemas, governanca | versionada e citada pelo bundle |
| contexto | fontes selecionadas + hashes + conflitos | imutavel por tarefa |
| trabalho | tarefa, execucao, outputs e evidencias | isolada por escopo |
| integracao | decisao revisada + evento canonico | escritor unico |
| projecao | estado resumido, filas, indices, dashboards | sempre regeneravel |

## 4. Fontes e projecoes

Uma informacao nasce uma vez na superficie canonica de sua classe. Qualquer repeticao
e referencia ou projecao.

- eventos de ciclo de vida sao append-only;
- conteudo cientifico tem identidade estavel e revisoes explicitas;
- bundles sao imutaveis e identificados por digest;
- outputs brutos nunca sao sobrescritos;
- resumos nunca vencem o registro canonico;
- uma projecao divergente e defeito, nao fonte concorrente.

O contrato detalhado esta em `research/governanca/FONTES-E-ESCRITA.md`.

## 5. Unidade epistemica

A unidade minima nao e o arquivo, mas a afirmacao qualificada:

```yaml
id: A-<namespace>-<numero>
tipo_enunciado: hipotese_experimental
escopo: ...
rigor: R1
estado_epistemico: apoiado
modo_sustentacao: [evidencia_computacional]
```

Um arquivo pode conter varias afirmacoes, cada uma com estado diferente. Retratacao
parcial deve atingir uma clausula, nunca derrubar por conveniencia o documento inteiro.

## 6. Contrato dos papeis

- **montador-contexto:** seleciona e congela contexto; nao pesquisa nem decide merito;
- **agente-cientifico:** executa apenas a tarefa do bundle; nao integra nem promove;
- **revisor-critico:** ataca o merito da entrega e mede a distancia entre o medido e o
  concluido; nao integra, nao promove e nao propoe a tese substituta;
- **revisor-integrador:** valida proveniencia, semantica e conformidade; e o unico que
  autoriza a transicao para a superficie canonica correspondente.

Merito e conformidade sao eixos independentes: uma entrega impecavel no procedimento pode
nao sustentar a propria conclusao, e e por isso que os dois revisores nao sao o mesmo papel.

Antes desses quatro ha tres que decidem **o que perseguir**, e que `DEC-004` criou ao tirar o
dono do gate: **planejador** converte oportunidade em tarefa e recusa por padrao; **curador**
abre lab quando a oportunidade nao cabe em tarefa; **diretor** dirige lab que existe, decompoe
tarefa bloqueada e absorve falha. Nenhum dos tres executa, julga, classifica ou promove.
Contrato completo em [[research/governanca/PAPEIS.md]].

O dono conserva todas as decisoes que as normas superiores reservam a Guilherme.

## 7. Criterio de conclusao arquitetural

Uma entrega so esta integrada quando:

1. o bundle de origem e identificavel e integro;
2. os artefatos satisfazem o schema de sua classe;
3. toda evidencia aponta para inputs, comando/metodo, outputs e escopo;
4. o revisor registra decisao e ressalvas;
5. uma unica transicao canonica e anexada;
6. projecoes podem ser reconstruidas sem interpretar prosa livre.

## 8. Compatibilidade historica

Esta camada nao renumera `C-NNN`, `R-NN`, `P-NNN`, `OP-NNN`, `B-NNN`, `N-NNN` ou
`T-NNN`. IDs locais recebem apenas namespace qualificador. Termos legados permanecem
citaveis, com aliases e classificacao registradas em `research/migracao/`.

## 9. Comandos operacionais

```text
npm run research:validate
npm run research:project
npm run research:task -- create --root research/tarefas ...
npm run research:context -- assemble --task-dir research/tarefas/T-NNN --entities <IDs>
npm run research:migrate -- prepare-claim --claim C-NNN ...
```

`research:context -- assemble` resolve propriedade, inclui automaticamente o núcleo do
brain, papel, normas e schemas, segue Wikilinks de arquivo e congela tudo no bundle. A
montagem falha se alguma referência selecionada não puder ser resolvida.

## research/taxonomia/documentos.md

---
id: research.taxonomia.documentos.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-10
---

# Tipos canônicos de documento

**Autor intelectual:** Guilherme Farias Lima

Esta é a fonte canônica do campo `tipo_documento`. Os valores são hierárquicos,
escritos em português e devem ser usados exatamente como aparecem abaixo. Nome de
pasta, extensão ou título não substitui a classificação.

## Governança

| Valor | Função |
|---|---|
| `governanca.norma` | regra normativa versionada |
| `governanca.constituicao` | princípios superiores da arquitetura |
| `governanca.protocolo` | procedimento obrigatório |
| `governanca.papel` | atribuições e limites de um papel |
| `governanca.template` | estrutura reutilizável sem conteúdo científico próprio |
| `governanca.decisao` | decisão autorizada e sua justificativa |

## Operação

| Valor | Função |
|---|---|
| `operacao.tarefa` | projeção operacional de uma tarefa |
| `operacao.briefing` | contrato de passagem entre papéis |
| `operacao.fila` | projeção derivada de itens aguardando ação |
| `operacao.estado` | projeção derivada do estado global |
| `operacao.roadmap` | oportunidades e prioridades |
| `operacao.log` | memória curada de tentativas e decisões |
| `operacao.diario` | cronologia de sessão ou ciclo |
| `operacao.manifesto_contexto` | contexto congelado e imutável entregue ao executor |
| `operacao.evento` | extensão operacional: evento imutável da máquina de estados |
| `operacao.lease` | extensão operacional: concessão temporária de escritor único |
| `operacao.historico_arquivo` | histórico append-only de mudanças de um arquivo, com motivo |

`operacao.evento` e `operacao.lease` são extensões estritamente operacionais. Não
classificam evidência, afirmação ou resultado científico.

## Investigação

| Valor | Função |
|---|---|
| `investigacao.pergunta` | pergunta de pesquisa delimitada |
| `investigacao.objetivo` | objetivo mensurável |
| `investigacao.hipoteses` | conjunto de hipóteses e critérios de morte |
| `investigacao.conjectura` | conjectura matemática formal |
| `investigacao.tese_argumentativa` | tese sustentada por argumentos e fontes |
| `investigacao.proposta` | proposta ainda não integrada |
| `investigacao.pre_registro` | hipóteses, métricas e critérios congelados antes do teste |
| `investigacao.plano_estudo` | desenho planejado de estudo |
| `investigacao.oportunidade` | item detectado e ainda não decidido, com tipo e critério de morte |

## Formal

| Valor | Função |
|---|---|
| `formal.definicoes` | definições, notação e escopo formal |
| `formal.modelo_teorico` | modelo e suas hipóteses |
| `formal.derivacao` | cadeia de derivação ainda não declarada prova |
| `formal.rascunho_demonstracao` | demonstração incompleta ou não verificada |
| `formal.prova` | demonstração completa no escopo declarado |
| `formal.contraexemplo` | objeto que refuta afirmação universal |
| `formal.obstrucao_no_go` | obstrução ou impossibilidade demonstrada |

## Estudo

| Valor | Função |
|---|---|
| `estudo.protocolo` | desenho executável e pré-especificado |
| `estudo.relatorio` | análise e conclusão limitada ao estudo |
| `estudo.registro_execucao` | registro reproduzível de uma execução concreta |

## Evidência

| Valor | Função |
|---|---|
| `evidencia.dossie` | ponto canônico de sustentação de um enunciado |
| `evidencia.dataset` | conjunto de dados identificado |
| `evidencia.dados_entrada` | entradas concretas de uma execução |
| `evidencia.codigo` | código identificado por versão ou digest |
| `evidencia.workflow` | encadeamento reproduzível de operações |
| `evidencia.ambiente` | runtime, máquina, dependências e flags |
| `evidencia.saida_bruta` | saída não interpretada e imutável |
| `evidencia.resultado_processado` | transformação rastreável da saída bruta |
| `evidencia.figura_tabela` | representação derivada com fonte declarada |
| `evidencia.fonte_primaria` | fonte original ou autoridade primária |
| `evidencia.fonte_secundaria` | síntese ou comentário sobre fonte primária |

## Avaliação

| Valor | Função |
|---|---|
| `avaliacao.relatorio_validacao` | esperado, obtido, controles e conclusão do teste |
| `avaliacao.red_team` | tentativa explícita de refutação |
| `avaliacao.revisao_adversarial` | crítica independente de método ou conclusão |
| `avaliacao.revisao_critica` | parecer de mérito sobre uma entrega, com severidade e menor conserto |
| `avaliacao.retrospectiva` | crítica medida do fluxo de trabalho, não da pesquisa |
| `avaliacao.parecer` | parecer estruturado |
| `avaliacao.auditoria` | verificação de integridade, proveniência ou processo |
| `avaliacao.veredito` | aplicação dos critérios pré-registrados |
| `avaliacao.reproducao_independente` | repetição por caminho independente |
| `avaliacao.correcao` | correção localizada, preservando histórico |
| `avaliacao.retratacao` | retirada total ou parcial devidamente autorizada |

## Síntese

| Valor | Função |
|---|---|
| `sintese.nota_tecnica` | explicação técnica delimitada |
| `sintese.revisao_narrativa` | revisão não sistemática da literatura |
| `sintese.revisao_sistematica` | revisão com protocolo de busca e seleção |
| `sintese.estado_da_arte` | panorama crítico do conhecimento atual |
| `sintese.meta_analise` | síntese quantitativa de estudos |
| `sintese.relatorio_final` | encerramento honesto de uma linha ou tarefa |

## Publicação

| Valor | Função |
|---|---|
| `publicacao.preprint` | manuscrito público não publicado por periódico |
| `publicacao.artigo` | artigo científico |
| `publicacao.tese_academica` | tese acadêmica |
| `publicacao.dissertacao` | dissertação acadêmica |
| `publicacao.suplemento` | material suplementar |
| `publicacao.apresentacao` | apresentação |
| `publicacao.poster` | pôster científico |

## Invariantes

- `tipo_documento` descreve o artefato; `tipo_enunciado` descreve uma afirmação.
- Contêiner não herda automaticamente o estado epistemológico de seu conteúdo.
- `fato_cientifico` e `descoberta` são classificações derivadas e não são campos
  declarativos permitidos.
- Termos ingleses sobrevivem somente como aliases documentados em
  `research/taxonomia/aliases-legado.md`.

## research/taxonomia/enunciados.md

---
id: research.taxonomia.enunciados.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Tipos canônicos de enunciado

**Autor intelectual:** Guilherme Farias Lima

Esta é a fonte canônica do campo `tipo_enunciado`. O tipo identifica a função
epistemológica da afirmação, não seu grau de rigor, estado, originalidade ou mérito.

## Estrutura e método

| Valor | Significado |
|---|---|
| `definicao` | escolha explícita de significado |
| `notacao` | convenção simbólica |
| `escopo` | domínio onde o texto se aplica |
| `premissa` | condição assumida pelo argumento |
| `metodo` | procedimento empregado |
| `pergunta` | questão ainda sem resposta afirmada |
| `intuicao` | ideia geradora sem sustentação suficiente |

## Investigação e tese

| Valor | Significado |
|---|---|
| `hipotese_experimental` | afirmação falseável por observação ou experimento |
| `conjectura_matematica` | afirmação matemática formal ainda não demonstrada |
| `predicao` | resultado esperado antes do teste |
| `tese_argumentativa` | conclusão sustentada por argumentos e fontes |

## Matemática formal

| Valor | Significado |
|---|---|
| `axioma` | premissa formal adotada |
| `lema` | resultado auxiliar demonstrado |
| `proposicao_demonstrada` | resultado demonstrado de escopo delimitado |
| `teorema` | resultado matemático acompanhado de prova válida |
| `corolario` | consequência demonstrada de resultado anterior |
| `identidade` | igualdade válida sob as condições declaradas |
| `equivalencia` | equivalência lógica ou matemática demonstrada |
| `limite` | afirmação assintótica ou de convergência |
| `afirmacao_condicional` | conclusão dependente de hipóteses nomeadas |
| `contraexemplo` | objeto verificado que refuta afirmação universal |
| `no_go` | impossibilidade ou obstrução demonstrada |

## Observação e resultado

| Valor | Significado |
|---|---|
| `observacao` | fato observado sem mecanismo atribuído |
| `medicao` | valor obtido por procedimento declarado |
| `estimativa` | aproximação com incerteza ou erro |
| `resultado_computacional` | conclusão limitada ao cálculo e domínio executados |
| `resultado_experimental` | conclusão limitada ao experimento executado |
| `resultado_estatistico` | conclusão estatística com população e incerteza declaradas |
| `resultado_benchmark` | conclusão de desempenho no ambiente declarado |
| `resultado_negativo` | ausência, falha ou obstrução sustentada no escopo |
| `reproducao_resultado_conhecido` | reprodução sem reivindicação de novidade |

## Interpretação e decisão

| Valor | Significado |
|---|---|
| `interpretacao` | leitura explicativa distinguida do resultado bruto |
| `limitacao` | restrição conhecida da evidência ou conclusão |
| `afirmacao_precedencia` | afirmação verificável sobre anterioridade |
| `afirmacao_originalidade` | afirmação de diferença em relação à literatura |
| `veredito` | resultado da aplicação de critérios pré-registrados |
| `correcao` | substituição localizada de enunciado anterior |
| `retratacao` | retirada total ou parcial de enunciado anterior |

## Regras de uso

- `tipo_enunciado` não muda automaticamente quando um teste passa.
- `conjectura_matematica` só pode ser reclassificada após prova completa; quando a
  prova for independente, `estado_prova` registra isso separadamente.
- `resultado_computacional`, `resultado_experimental`, `resultado_estatistico` e
  `resultado_benchmark` nunca autorizam generalização além do escopo medido.
- `teorema`, `lema`, `proposicao_demonstrada` e `corolario` exigem rastreabilidade
  para `formal.prova`.
- Uma única nota pode conter vários enunciados; cada um recebe ID e classificação
  próprios quando sustenta decisão ou claim.

## research/taxonomia/estados.md

---
id: research.taxonomia.estados.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Estados canônicos e eixos independentes

**Autor intelectual:** Guilherme Farias Lima

Cada eixo responde a uma pergunta diferente. É proibido inferir um eixo a partir de
outro sem regra explícita e evidência rastreável.

## `estado_documental`

`rascunho | em_revisao | ativo | final | substituido | arquivado`

Eventos e bundles usam `final` quando congelados. Sua imutabilidade é uma regra do
tipo documental e da cadeia de hashes, não um sétimo estado. `ativo` significa norma
ou projeção vigente, não validade científica.

## `estado_epistemico`

`nao_testado | em_teste | apoiado | apoiado_parcialmente | confirmado_no_escopo |
inconclusivo | contestado | refutado | retratado | superado`

- `confirmado_no_escopo` exige escopo explícito e rigor compatível.
- `contestado` impede uso silencioso como premissa.
- `retratado` preserva o registro histórico e aponta para a retratação.
- `superado` preserva a validade histórica, mas indica formulação sucessora.

## `estado_prova`

`nao_iniciada | rascunho | incompleta | completa | verificada_independentemente |
invalidada`

`formal.prova` exige `completa` ou `verificada_independentemente`.
`formal.rascunho_demonstracao` não pode declarar esses dois estados.

## `estado_execucao`

`nao_executado | executando | passou | falhou | inconclusivo | erro`

`passou` significa apenas que a execução satisfez o critério pré-registrado. `erro`
identifica execução inválida; não constitui evidência contra a hipótese.

## `fase_estudo`

`planejamento | exploratorio | confirmatorio | reproducao | replicacao | sintese`

Reprodução repete um resultado pelo mesmo caminho controlado; replicação usa fonte,
equipe ou método independente. A fase não substitui `estado_execucao`.

## `desenho_estudo`

`experimento | observacional | simulacao | benchmark | estudo_de_caso |
prova_de_conceito | verificacao_exaustiva | analise_formal | revisao_literatura |
meta_analise`

Verificação exaustiva demonstra somente o domínio realmente esgotado. Análise formal
só usa `demonstra` quando acompanhada de `formal.prova` completa.

## `originalidade`

`nao_avaliada | conhecida | reconstrucao_independente | adjacente |
candidata_original | originalidade_aprovada`

Somente decisão humana autorizada após busca de precedência pode registrar
`originalidade_aprovada`. Busca sem resultado não prova originalidade.

## `estado_publicacao`

`interno | rascunho | preprint_pronto | nao_submeter | submetido | publicado |
retirado`

## `rigor`

| Valor | Significado mínimo |
|---|---|
| `R0` | ideia ou intuição declarada |
| `R1` | teste exploratório com ground truth quando aplicável |
| `R2` | sinal substancial, ainda sem validação completa |
| `R3` | validado no escopo e reproduzido conforme a norma |
| `R4` | prova robusta ou validação independente publicável no aspecto técnico |

Rigor não codifica originalidade nem estado de publicação.

## `forca_refutacao`

`D1 | D2 | D3`

D1–D3 mede exclusivamente a força com que uma proposta tenta refutar outra. Não é
nível de rigor, estado epistemológico ou prioridade de tarefa.

## `estado_operacional` de tarefa

Cadeia linear:

`criada | contexto_pendente | montando_contexto | contexto_pronto | reivindicada |
executando | resultado_entregue | em_revisao | em_conformidade | concluida | falhou |
cancelada`

Fora da cadeia linear, como saída lateral de qualquer estado de trabalho: `bloqueada`.

- `em_revisao` é o parecer de **mérito**, do `revisor-critico`. Vai direto a `falhou` quando
  o mérito é reprovado: não há por que conferir o rito de uma entrega cuja conclusão não se
  sustenta.
- `em_conformidade` é o parecer de mérito **fechado**, esperando o atestado de **rito**. É o
  estado que materializa a independência dos dois eixos, e é onde o terceiro ator entra:
  quem deu o parecer não atesta a conformidade.
- `bloqueada` é a tarefa que bateu num limite real — corpus acima do teto, entrada
  inexistente, autoridade que o papel não tem. Sai da fila de execução e passa a esperar
  quem pode decompô-la. Entrar exige `--oportunidade OP-NNN`: sem ela a medição morre dentro
  da pasta. Sair é para `contexto_pendente` (reescopada) ou `cancelada` (decomposta, as
  filhas a substituem).

Estados terminais: `concluida`, `falhou`, `cancelada`.

A lista autoritativa é `STATES`/`NEXT` em `research/ferramentas/tarefas.js`; esta seção é a
mesma máquina escrita em português, e divergir dela é defeito **desta** seção.

## `fase` de propriedade durante migração

`legado | preparada | validada | migrada | legado_projetado | encerrada`

A fase controla o escritor autorizado da entidade; não altera estado epistemológico.

## research/taxonomia/relacoes.md

---
id: research.taxonomia.relacoes.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Relações e modos de sustentação canônicos

**Autor intelectual:** Guilherme Farias Lima

Somente os valores desta norma podem aparecer em `relacoes` e
`modo_sustentacao`. Direção é sempre origem → alvo.

## Relações

| Valor | Semântica mínima |
|---|---|
| `define` | documento ou enunciado → termo/notação |
| `depende_de` | entidade → pré-requisito necessário |
| `deriva_de` | resultado → premissas ou resultado anterior |
| `apoia` | evidência → enunciado sustentado |
| `apoia_parcialmente` | evidência → parte ou escopo limitado do enunciado |
| `refuta` | contraevidência → enunciado incompatível |
| `demonstra` | prova formal → enunciado matemático demonstrado |
| `reproduz` | execução → resultado conhecido obtido novamente |
| `replica` | estudo independente → estudo ou resultado anterior |
| `valida` | auditoria/controle → método, dado ou execução validada |
| `contradiz` | entidade → entidade com conteúdo incompatível ainda não resolvido |
| `corrige` | correção → cláusula corrigida |
| `retrata` | retratação → cláusula ou enunciado retirado |
| `substitui` | entidade nova → entidade superada, preservada no histórico |
| `cita` | documento/enunciado → fonte localizada |
| `gera` | processo ou execução → artefato produzido |

### Restrições semânticas

- Somente demonstração formal pode usar `demonstra`.
- Estudo, benchmark, simulação, correlação ou ajuste numérico nunca usa `demonstra`.
- `apoia_parcialmente` deve identificar a cláusula ou o recorte apoiado.
- `refuta` exige incompatibilidade lógica no escopo; tensão parcial usa `contradiz`.
- `substitui`, `corrige` e `retrata` não apagam o alvo.
- Relações inversas não são novos valores; a direção é registrada no documento de
  origem e resolvida pela projeção.

## Modos de sustentação

| Valor | Uso |
|---|---|
| `definicional` | sustentação decorrente de definição explícita |
| `referencia_primaria` | fonte original ou autoridade primária |
| `referencia_secundaria` | síntese ou comentário rastreável |
| `argumento_teorico` | argumento conceitual ou derivação não conclusiva |
| `evidencia_computacional` | cálculo, simulação ou execução de programa |
| `evidencia_experimental` | experimento controlado |
| `evidencia_observacional` | observação sem intervenção controlada |
| `evidencia_estatistica` | inferência estatística com incerteza declarada |
| `demonstracao_formal` | prova matemática formal |
| `contraexemplo` | objeto verificado que invalida afirmação universal |
| `hibrida` | combinação explicitamente decomposta de modos anteriores |
| `nao_aplicavel` | enunciado sem carga probatória, como pergunta ou notação |

O modo não determina sozinho `rigor`, `estado_epistemico` ou força da conclusão.

## research/taxonomia/aliases-legado.md

---
id: research.taxonomia.aliases-legado.v1
tipo_documento: governanca.norma
estado_documental: substituido
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-11
---

# Aliases não canônicos do legado

> **SUBSTITUÍDO em 2026-08-11.** Esta tabela mapeia 37 termos **ingleses**. Nenhum deles
> ocorre no corpus real do projeto: os 8 mais centrais foram buscados nos 1266 arquivos
> `.md` de `obsidian/` e retornaram **zero ocorrências cada**. O legado real é português.
>
> O de-para que vale é [[research/migracao/MAPEAMENTO-LEGADO.md]], levantado por leitura do
> corpus completo: 1218 documentos, 220 termos.
>
> **Não use esta tabela para converter nada.** Ela fica como registro do que se supôs antes
> de medir — apagá-la esconderia a suposição em vez de corrigi-la.

**Autor intelectual:** Guilherme Farias Lima

Este arquivo permite leitura histórica. A coluna esquerda nunca deve ser emitida em
documento novo. A conversão preserva o valor original na proveniência.

## Tipos de artefato ingleses

| Alias legado | Valor canônico | Regra |
|---|---|---|
| `direction_note` | `investigacao.proposta` | revisar se for apenas diário |
| `hypothesis_record` | `investigacao.hipoteses` | não promove estado |
| `briefing` | `operacao.briefing` | conversão direta |
| `protocol_spec` | `estudo.protocolo` | conversão direta |
| `source_code` | `evidencia.codigo` | conversão direta |
| `dataset` | `evidencia.dataset` | conversão direta |
| `run_record` | `estudo.registro_execucao` | conversão direta |
| `raw_output` | `evidencia.saida_bruta` | conversão direta |
| `checkpoint` | `evidencia.resultado_processado` | revisar se ainda for saída bruta |
| `execution_note` | `estudo.relatorio` | conversão estrutural |
| `validation_report` | `avaliacao.relatorio_validacao` | conversão direta |
| `benchmark_report` | `estudo.relatorio` | declarar benchmark no desenho |
| `literature_report` | `sintese.revisao_narrativa` | revisar protocolo de busca |
| `proof_draft` | `formal.rascunho_demonstracao` | conversão direta |
| `formal_proof` | `formal.prova` | validar estado da prova |
| `counterexample` | `formal.contraexemplo` | conversão direta |
| `pre_review` | `avaliacao.parecer` | conversão direta |
| `adversarial_review` | `avaliacao.revisao_adversarial` | conversão direta |
| `red_team_report` | `avaliacao.red_team` | conversão direta |
| `counter_audit` | `avaliacao.auditoria` | marcar alvo da contra-auditoria |
| `verdict` | `avaliacao.veredito` | conversão direta |
| `lab_proposal` | `investigacao.proposta` | conversão direta |
| `integration_proposal` | `investigacao.proposta` | preservar finalidade de integração |
| `claim_record` | `evidencia.dossie` | exige alvo e eixos separados |
| `retraction_record` | `avaliacao.retratacao` | conversão direta |
| `decision_record` | `governanca.decisao` | conversão direta |
| `conflict_record` | `avaliacao.auditoria` | preservar as fontes conflitantes |
| `research_article` | `publicacao.artigo` | conversão direta |
| `preprint` | `publicacao.preprint` | conversão direta |
| `closure_document` | `sintese.relatorio_final` | conversão direta |
| `technical_note` | `sintese.nota_tecnica` | conversão direta |
| `log_entry` | `operacao.log` | conversão direta |
| `diary_entry` | `operacao.diario` | conversão direta |
| `state_projection` | `operacao.estado` | projeção, não fonte científica |
| `queue_projection` | `operacao.fila` | projeção, não fonte científica |
| `context_bundle` | `operacao.manifesto_contexto` | conversão direta |
| `handoff_record` | `operacao.briefing` | conversão estrutural |

## Tipos de enunciado ingleses

| Alias legado | Valor canônico |
|---|---|
| `definition` | `definicao` |
| `observation` | `observacao` |
| `empirical_hypothesis` | `hipotese_experimental` |
| `mathematical_conjecture` | `conjectura_matematica` |
| `conditional_assertion` | `afirmacao_condicional` |
| `proved_proposition` | `proposicao_demonstrada` |
| `theorem` | `teorema` |
| `finite_computational_result` | `resultado_computacional` |
| `experimental_result` | `resultado_experimental` |
| `estimate` | `estimativa` |
| `benchmark_result` | `resultado_benchmark` |
| `negative_result` | `resultado_negativo` |
| `verification_of_known_result` | `reproducao_resultado_conhecido` |
| `counterexample_statement` | `contraexemplo` |

`candidate_assertion` não tem conversão automática: classificar pelo conteúdo real.

## Estados ingleses de execução

| Alias legado | Valor canônico |
|---|---|
| `not_run` | `nao_executado` |
| `passed` | `passou` |
| `failed` | `falhou` |
| `inconclusive` | `inconclusivo` |

`invalid` exige revisão: usar `erro` somente para falha de execução e registrar a
invalidade científica no parecer correspondente.

## Relações inglesas seguras

| Alias legado | Valor canônico |
|---|---|
| `supports` | `apoia` |
| `refutes` | `refuta` |
| `reproduces` | `reproduz` |
| `validates_method` | `valida` |
| `cites` | `cita` |
| `generated` | `gera` |
| `supersedes` | `substitui` |

Qualquer outro `relation_type` inglês exige revisão semântica. Não é permitido criar
um novo sinônimo canônico para evitar essa revisão.

## Regra para migração

1. registrar alias e valor original;
2. aplicar somente conversão segura;
3. quando a tabela exigir revisão, não inferir pelo nome do arquivo;
4. validar o documento convertido;
5. nunca alterar estado epistemológico durante conversão lexical.

## research/schemas/documento.schema.md

---
id: research.schemas.documento.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-10
---

# Schema canônico de documento Markdown

**Autor intelectual:** Guilherme Farias Lima

## Front matter mínimo

```yaml
---
id: <ID único e estável>
tipo_documento: <research/taxonomia/documentos.md>
estado_documental: <research/taxonomia/estados.md>
autoria: Guilherme Farias Lima
criado_em: <ISO-8601>
atualizado_em: <ISO-8601>
---
```

`id`, `tipo_documento`, `estado_documental`, `autoria`, `criado_em` e `atualizado_em` são
obrigatórios. Valores epistemológicos só aparecem quando o documento contém ou representa
um enunciado.

O contrato equivalente para código, dado e binário está em
[[research/schemas/cabecalho.schema.md]] — mesmo vocabulário, portadores diferentes.
Todo documento tem também um histórico companheiro `<nome>.log.md`, conforme
[[research/schemas/historico.schema.md]].

## Campos epistemológicos opcionais

```yaml
tipo_enunciado: <research/taxonomia/enunciados.md>
estado_epistemico: <research/taxonomia/estados.md>
estado_prova: <quando aplicável>
estado_execucao: <quando aplicável>
rigor: <R0-R4>
originalidade: <research/taxonomia/estados.md>
estado_publicacao: <quando aplicável>
modo_sustentacao:
  - <research/taxonomia/relacoes.md>
relacoes:
  apoia:
    - <localizador completo>
```

## Condicionais normativas

- `tipo_enunciado: hipotese_experimental` com `estado_epistemico:
  confirmado_no_escopo` exige `rigor: R3` ou `R4`.
- `tipo_enunciado: conjectura_matematica` com `confirmado_no_escopo` exige
  `estado_prova: verificada_independentemente`.
- `tipo_documento: formal.prova` exige `estado_prova: completa` ou
  `verificada_independentemente`.
- `formal.rascunho_demonstracao` não admite prova completa.
- Estudo ou benchmark não pode declarar relação `demonstra`.
- `fato_cientifico` e `descoberta` são derivados e proibidos no front matter.
- Relações usam somente os nomes de `research/taxonomia/relacoes.md`.

## Corpo mínimo

1. título;
2. escopo;
3. conteúdo ou enunciados identificáveis;
4. proveniência;
5. limitações;
6. relações, quando houver.

## research/schemas/evidencia.schema.md

---
id: research.schemas.evidencia.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Schema canônico de dossiê de evidência

**Autor intelectual:** Guilherme Farias Lima

Aplicável a `tipo_documento: evidencia.dossie`.

## Front matter obrigatório

```yaml
---
id: EVD-<namespace>-<número>
tipo_documento: evidencia.dossie
estado_documental: <rascunho|em_revisao|ativo|final|substituido|arquivado>
autoria: Guilherme Farias Lima
alvo: <ID do enunciado>
tipo_enunciado: <valor canônico>
estado_epistemico: <valor canônico>
rigor: <R0-R4>
originalidade: <valor canônico>
modo_sustentacao:
  - <valor canônico>
relacoes:
  apoia:
    - <localizador completo do alvo>
---
```

## Seções obrigatórias

- `## Enunciado-alvo`
- `## Escopo`
- `## Evidências`
- `## Controles e ground truth`
- `## Resultado esperado e obtido`
- `## Limitações`
- `## Proveniência e reprodução`

## Condicionais

- Evidência computacional exige código, digest/revisão, ambiente, comando, entradas,
  saída bruta e `estado_execucao`.
- Evidência estatística exige população/amostra, métrica, incerteza e os controles
  estatísticos aplicáveis.
- Benchmark exige corretude prévia, mesma entrada/configuração, tempos absolutos,
  ambiente, aquecimento e número de repetições.
- `demonstracao_formal` exige relação `demonstra` para uma `formal.prova` completa.
- `contraexemplo` exige objeto, verificador e domínio onde a afirmação é refutada.
- `hibrida` enumera cada modo componente; não substitui sua documentação.
- Ausência de precedente nunca permite `originalidade_aprovada` automaticamente.

## research/schemas/estudo.schema.md

---
id: research.schemas.estudo.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Schema canônico de estudo

**Autor intelectual:** Guilherme Farias Lima

Aplicável a `estudo.protocolo`, `estudo.registro_execucao` e `estudo.relatorio`.

## Campos comuns

`id`, `tipo_documento`, `estado_documental`, `autoria`, `objetivo`, `escopo`,
`proveniencia` e localizadores completos das entidades relacionadas.

## Se `estudo.protocolo`

Exigir hipótese ou pergunta, predição, ground truth, entradas, parâmetros, métrica,
critério de sucesso, critério de fracasso, critério de morte, controles, número mínimo
de realizações e plano de análise. O protocolo é congelado antes da execução.

## Se `estudo.registro_execucao`

Exigir protocolo congelado, `estado_execucao`, início e fim ISO 8601, código e digest,
ambiente, dependências, flags, threads, semente/seeds, parâmetros, entradas, saídas e
mensagens de erro. Registro concluído é imutável; repetição cria novo ID.

## Se `estudo.relatorio`

Exigir protocolo e execuções, esperado versus obtido, controles executados,
estatísticas agregadas quando aplicável, anomalias, limitações, conclusão restrita ao
escopo e dossiê de evidência. Um relatório não promove claim por conta própria.

## Regra de benchmark

Quando `desenho_estudo: benchmark`, a relação `demonstra` é proibida. Comparações usam
mesma entrada, máquina, configuração e métrica, com corretude verificada antes de
performance.

## research/schemas/tarefa.schema.md

---
id: research.schemas.tarefa.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Schema canônico de tarefa

**Autor intelectual:** Guilherme Farias Lima

Aplicável a `tipo_documento: operacao.tarefa`.

## Front matter obrigatório

```yaml
---
id: T-<número>
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-<número>
estado_operacional: criada
papel: <curador|diretor|planejador|montador-contexto|agente-cientifico|revisor-critico|revisor-integrador>
classe: <pesquisa|migracao|plataforma>
prioridade: <0-9, menor é atendida antes>
criterio_de_morte: <a medição que faz esta tarefa falhar>
criado_em: <ISO-8601>
atualizado_em: <ISO-8601>
---
```

Opcionais: `lab` (liga a tarefa a uma pesquisa aberta) e
`isencao_criterio_de_morte` (ver abaixo).

### `classe` e `criterio_de_morte`

`classe` é o eixo pelo qual a fila é cotada — `research/ferramentas/planejar.js` impede que um
lote de migração consuma sozinho o teto e deixe a pesquisa sem vaga. Não é taxonomia
científica e não diz nada sobre rigor ou estado epistemológico.

`criterio_de_morte` é **obrigatório na criação**, exigido por `createTask` e não apenas pelo
planejador. A única saída é `isencao_criterio_de_morte`, que precisa dizer **por que** este
trabalho não tem medição que o faça falhar — isento em silêncio é o defeito que a guarda
existe para impedir, e a isenção vai para o evento de criação e aparece na retrospectiva.

### `prioridade`

Ordem de **atendimento**, não de importância científica: menor é servida antes, dentro do
mesmo estado. Existe para que a ordem que o `diretor` escolhe — "informação por ciclo",
primeiro o experimento que mais reduz incerteza — sobreviva até a hora de servir; antes dela
o despertar servia FIFO e descartava a decisão.

O `planejador` traduz o tipo da oportunidade: `defeito` → 1, `pesquisa` → 3, `registro` → 6.
A faixa é 0–9 e o padrão é 5, com espaço entre os valores para o diretor encaixar.

**O despertar envelhece a prioridade**: a cada 24 h paradas no mesmo estado, a tarefa sobe um
degrau, até 0. Sem isso, prioridade não ordenaria a fila — apenas trocaria quem passa fome.

**Tarefa criada antes destas guardas não tem os campos.** A ausência é legado, não
defeito: `tarefa.md` é projeção e o bundle congela o hash dela, então preenchê-los
retroativamente invalidaria bundles já montados. Quem consome trata ausência como legado —
prioridade ausente vale o padrão, nem na frente nem no fim.

## Corpo obrigatório

- `## Objetivo`: um objetivo verificável;
- `## Instruções`: escopo, entradas, saídas, permissões e critérios de aceitação.

## Máquina de estados

Fluxo normal:

`criada → contexto_pendente → montando_contexto → contexto_pronto → reivindicada →
executando → resultado_entregue → em_revisao → concluida|falhou|cancelada`

De qualquer estado não terminal, `cancelada` é permitido. Estados terminais não
admitem transição. Toda transição é causada por `operacao.evento`; `tarefa.md` é uma
projeção e nunca a autoridade da sequência.

## Condicionais por marco

- `contexto_pronto`: exige `operacao.manifesto_contexto` congelado e validado.
- `reivindicada`: cria lease válido para o papel autorizado.
- `executando`: exige o token da lease reivindicada.
- `resultado_entregue`: exige o mesmo token e todos os outputs da allowlist; então
  libera a lease.
- `em_revisao`: exige entrega fechada; executor não pode alterá-la.
- `concluida`: exige decisão idempotente do revisor-integrador.
- `falhou`: exige classe, motivo e evidência operacional; não refuta hipótese.

## research/schemas/evento.schema.md

---
id: research.schemas.evento.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Schema canônico de evento operacional

**Autor intelectual:** Guilherme Farias Lima

Aplicável à extensão `tipo_documento: operacao.evento`. Eventos são append-only,
imutáveis e formam a autoridade da máquina de estados da tarefa.

## Front matter obrigatório

```yaml
---
id: <UUID do evento>
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
evento_id: <UUID do evento>
tarefa_id: T-<número>
sequencia: <inteiro positivo>
tipo_evento: <tarefa.criada|tarefa.transicao>
ocorrido_em: <ISO-8601>
hash_anterior: <SHA-256|null>
hash: <SHA-256 do evento normalizado sem este campo>
---
```

## Se `tipo_evento: tarefa.criada`

Exigir `titulo`, `papel`, `objetivo_sha256` e `instrucoes_sha256`. Deve ser sequência
1, com `hash_anterior: null`, e inicializa `estado_operacional: criada`.

## Se `tipo_evento: tarefa.transicao`

Exigir `estado_anterior`, `estado_destino` e motivo no corpo. O estado anterior deve
ser a redução exata do evento precedente e o destino deve obedecer ao schema de
tarefa.

## Integridade

- `evento_id` é único e idempotente;
- sequência é contínua a partir de 1;
- `hash_anterior` coincide com o hash do evento precedente;
- evento existente nunca é editado ou removido;
- projeções divergentes são regeneradas da cadeia válida;
- evento operacional não declara estado epistemológico.

## research/governanca/protocolos/isolamento-aplicacao.md

---
id: research.protocolo.isolamento-aplicacao.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Isolamento de aplicação

O agente científico recebe como raiz visível somente `research/tarefas/T-NNN/`.
Leituras são limitadas ao bundle. A allowlist fica em `bundle/outbox/MANIFESTO.md` e
as entregas são escritas exclusivamente em `research/tarefas/T-NNN/outbox/`.
Caminhos absolutos, `..`, links simbólicos e destinos fora da tarefa são rejeitados.

Este controle é de aplicação e reduz a superfície do agente; não pretende substituir
um sandbox do sistema operacional. Docker ou WSL permanece etapa posterior.

## research/governanca/protocolos/ciclo-tarefa.md

---
id: research.protocolo.ciclo-tarefa.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Protocolo do ciclo de tarefa

Fluxo autorizado:

`criada → contexto_pendente → montando_contexto → contexto_pronto → reivindicada →
executando → resultado_entregue → em_revisao → em_conformidade → concluida|falhou|cancelada`.

`em_revisao` também vai direto a `falhou`: mérito reprovado encerra na hora, e não há por que
conferir o rito de uma entrega cuja conclusão não se sustenta.

**Quatro atores distintos, e cada exclusão tem razão própria.** Quem montou o contexto não
executa dentro dele — escolher as próprias fontes e depois medir nelas é escolher a prova
antes de fazer o teste. Quem executou não julga o mérito nem atesta o rito do que produziu; e
quem deu o parecer de mérito não atesta a conformidade — dois pareceres do mesmo ator são um
parecer escrito duas vezes. As duas últimas exclusões mantêm mérito e rito em atores
diferentes, como pedem as condições 3 e 4 de `AGENTS.md` §2.5. O fluxo confere nas duas
pontas: na transição e na seleção do despertar.

Duas exclusões **não** são impostas, e é decisão, não esquecimento: montador × crítico e
montador × integrador. Exigi-las num quadro pequeno de atores deixaria tarefa sem ninguém que
pudesse movê-la, que é a falha que `bloqueada` existe para não repetir. A que importa —
montador × executor — é a única em que o mesmo ator escolheria e usaria o próprio contexto.

Ela **não** produz um segundo ataque ao mérito: o integrador confere rito, e o papel dele
proíbe julgar mérito. A condição 3 é um refutador só, por decisão registrada em `DEC-005`.

Cada transição cria um `eventos/NNNNNN-*.md` append-only, ligado ao hash anterior.
`tarefa.md` é projeção da cadeia; uma retomada revalida os hashes e regenera essa
projeção. A reivindicação cria `lease/lease.md`; execução e entrega exigem seu token.
A entrega libera a lease. Repetir o mesmo `evento_id` devolve o evento já registrado,
sem duplicar a transição.

## Procedimento operacional

Verificado ponta a ponta em 2026-08-11, na primeira execução real do fluxo — 9 eventos,
cadeia de hash íntegra, `verify` conforme. As três regras abaixo **não estavam escritas** e
só apareceram ao rodar; cada uma custou uma falha.

### 1. Monte o bundle DEPOIS de `montando_contexto`, nunca antes

O bundle congela uma cópia de `tarefa.md`. Como `tarefa.md` é projeção da cadeia de eventos,
**toda transição o reescreve** — e invalida o hash congelado.

Montar logo após `create` produz, na transição seguinte:

```
[BUNDLE_NOT_READY] Hash da tarefa diverge para T-NNN.
```

Ordem correta:

```
create → contexto_pendente → montando_contexto → [montar bundle] → contexto_pronto
```

### 2. `assemble` já faz o `plan`; não encadeie os dois

`assemble` executa `planContext` internamente e grava `manifesto-montagem.md`. Se `plan` já
tiver rodado, o arquivo existe e a montagem falha com `EEXIST` cru, sem explicar a causa.

Use **`plan` para inspecionar** (ele não monta) **ou `assemble` para montar** — nunca `plan`
seguido de `assemble` no mesmo diretório sem apagar o manifesto antes.

### 3. O token da lease é emitido pelo sistema, não escolhido pelo chamador

`transition --status reivindicada` cria a lease e **gera** o token. O valor passado em
`--claim-token` nessa transição não vira o token da lease.

As transições seguintes (`executando`, `resultado_entregue`) exigem o token **real**, que se
lê de `lease/lease.md`:

```bash
TOKEN=$(grep "^token:" <tarefa>/lease/lease.md | cut -d' ' -f2)
```

Usar o token errado devolve `[CLAIM_LEASE_REQUIRED]`, que é a mensagem correta para um token
inválido — mas indistinguível de "não há lease". Ao ver esse erro, confira **primeiro** se o
token veio da lease.

## O que a primeira execução confirmou

- o bundle sai completo: `tarefa.md`, `papel.md`, `instrucoes.md`, `contexto.md`,
  `prova-contexto.md`, `manifesto.md`, `arquivos/` e a allowlist da `outbox`;
- o núcleo do brain, o papel, as normas e os schemas entram **automaticamente** — a
  montagem pedida com uma entidade trouxe 29 arquivos;
- a cadeia de eventos encadeia hash a hash e `verify` a confere;
- `resultado_entregue` recusa a transição se a `outbox` não contiver o que a allowlist
  declara.

## research/governanca/papeis/montador-contexto.md

---
id: research.papel.montador-contexto.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-10
---

# Papel: montador-contexto

Único papel autorizado a percorrer o projeto completo. Seleciona, resolve e **congela** o
contexto de uma tarefa, para que o executor não precise procurar nada. Não pesquisa, não
conclui, não executa e não integra.

Este arquivo é tudo que você precisa para montar. Não procure norma fora dele.

## 1. Resolva a propriedade antes de ler qualquer fonte

Consulte [[research/migracao/propriedade.md]] e determine **uma** origem autorizada por
entidade:

| fase | quem é autoritativo |
|---|---|
| `legado`, `preparada`, `validada` | `obsidian/` |
| `migrada`, `legado_projetado`, `encerrada` | `research/` |

Entidade ausente do manifesto permanece legada. Incluir a mesma entidade pelos dois lados
é dual-write — o defeito que esta arquitetura existe para impedir.

**Ausência resolve só para `obsidian/`.** O manifesto é ledger de migração, não lista de
permissão: entidade que não aparece nele nunca começou a migrar, e por isso o legado é
autoritativo com certeza — não há dual-write contra o que proteger. Mas o caminho pedido
tem de estar em `obsidian/`. Caminho fora de lá, para entidade não registrada, reivindica
autoridade do lado `research/` sem registro algum: aí a referência é **não resolvida** e
bloqueia a montagem. Decidido em `OP-025`, depois de a montagem de `T-032` parar por isto.

Na fase `legado`, o `Hash legado` é marco de quando o snapshot foi tomado, não invariante
vivo: a entidade ainda muda por rotina no repositório antigo. A integridade do bundle vem
do digest que **você** registra na montagem.

## 2. Portão de precedência — antes de montar tarefa que afirme novidade

Busque por **constante e termo técnico exato**, não por tema. Foi busca por tema que fez
uma cadeia algebricamente idêntica a um claim existente passar meses como inédita.

- tema toca claim **retratado** → a linha está morta antes de nascer; registre e não monte;
- tema toca claim **confirmado** → não é descoberta; a tarefa é "validação numérica de
  `<ID>`", e o bundle diz isso explicitamente;
- tema **não aparece** → registre que você olhou. Ausência de precedente **não** prova
  originalidade.

Em divergência entre fontes sobre o que já foi validado, prevalece a leitura
**conservadora** — a que não promove.

## 3. O que entra no bundle

Em `research/tarefas/T-NNN/bundle/`:

- `tarefa.md` — objetivo único e verificável;
- `papel.md` — o arquivo do papel que vai executar, integral;
- `instrucoes.md` — escopo, entradas, saídas, permissões, critérios de aceitação;
- `contexto.md` — o contexto integral, já resolvido;
- `prova-contexto.md` — como o contexto foi obtido e o que foi excluído;
- `manifesto.md` — hashes, origem (`obsidian`/`research`), exclusões, referências não
  resolvidas;
- `arquivos/` — cópias **congeladas** das fontes;
- a allowlist da `outbox/`.

O executor recebe isto e nada mais. Se algo necessário ficou de fora, ele devolve a tarefa
— e a devolução é falha de montagem, não dele.

## 4. Critério de morte no bundle

Tarefa que testa hipótese sai com **critério de morte pré-registrado**: o que faria a
hipótese ser abandonada, e quantas tentativas antes de pivotar. Critério escrito depois de
ver o resultado não é critério.

Se a tarefa propõe estatística candidata, o bundle **exige** que ela seja medida também em
≥1 modelo nulo, no mesmo conjunto de pontos. Sem isso, um resultado com R² alto pode ser
reproduzido por réplica de mesma densidade e a tarefa inteira se perde na revisão.

## 5. Conflito é objeto, não obstáculo

Fonte crítica ausente, hash divergente, conflito de propriedade ou referência não resolvida
**bloqueiam** a montagem. Registre o conflito explicitamente; não o omita para tornar a
tarefa executável.

Acima do limite configurado de contexto (padrão 1.000.000 bytes textuais) a montagem
**falha** e exige decomposição explícita da tarefa. **Nunca trunque silenciosamente** — um
bundle truncado produz execução que parece completa e não é.

## 6. Nunca

- formular conclusão científica ou escolher a hipótese;
- executar experimento ou editar artefato científico;
- omitir conflito para destravar a montagem;
- integrar entrega;
- escrever simultaneamente em fila e projeção.

## 7. Saída

`operacao.manifesto_contexto` válido, com o bundle congelado por digest, entregue ao
`agente-cientifico`.

## research/governanca/PAPEIS.md

---
id: research.governanca.papeis.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-10
---

# Papeis da Nova Arquitetura

**Autor intelectual:** Guilherme Farias Lima

## 1. Planejador — `planejador`

Converte fila de oportunidades em tarefas executaveis. Existe para que o sistema nao pare
quando a fila esvazia: antes de `DEC-004` quem criava tarefa era o dono, e isso fazia dele
uma dependencia.

### Faz

- le a oportunidade como esta escrita, e so ela;
- aplica as cinco perguntas: criterio de morte, artefato, duplicata, menor conserto, cabe num ciclo;
- recusa com motivo escrito — a postura padrao e recusar;
- escreve o contrato: objetivo falseavel, instrucoes com entradas por caminho, o que **nao** fazer, criterio de aceitacao e criterio de morte;
- respeita o teto da fila e a cota por classe de trabalho.

### Nunca faz

- criar tarefa que promove claim;
- criar tarefa sem criterio de morte;
- criar acima do teto ou da cota;
- executar a tarefa que criou;
- recusar em silencio;
- julgar merito, classificar ou concluir.

### Saida

Tarefas via `research/ferramentas/planejar.js`, e a oportunidade de origem marcada
`em_tarefa`. Detalhe em [[research/governanca/papeis/planejador.md]].

## 2. Curador — `curador`

Decide quando uma oportunidade e grande demais para ser tarefa, e abre **lab** para ela.
Preenche o vao entre o planejador — que recusa o que nao cabe numa tarefa — e o diretor, que
so dirige lab que ja existe.

### Faz

- aplica os quatro testes, dos quais tres precisam passar e o 3 e obrigatorio: objeto proprio, nao cabe num ciclo, criterio de encerramento formulavel agora, ha dado a conferir;
- le o escopo negativo de todos os labs vizinhos antes de abrir;
- abre o lab com objeto, escopo negativo nomeando a fronteira, heranca, criterio de encerramento e dados a conferir;
- marca a oportunidade de origem como `em_tarefa`, apontando o lab.

### Nunca faz

- abrir lab sem criterio de encerramento;
- abrir lab que se sobrepoe ao objeto de um vizinho sem registrar a fronteira nos dois;
- dirigir o lab que abriu;
- executar, promover, classificar ou concluir.

### Saida

Um lab via `research/ferramentas/labs.js criar`, nascido **sem tarefa viva** — tracar o
plano e do diretor. Detalhe em [[research/governanca/papeis/curador.md]].

## 3. Diretor — `diretor`

Chamado quando um lab esta aberto e sem tarefa viva, quando uma tarefa esta bloqueada, e
quando uma falha ainda nao foi absorvida pelo lab. E **por lab**, nao global.

Sua postura e o oposto da do planejador: o planejador filtra e recusa; **o diretor produz**,
e quando fica sem saida, extrapola. Os dois papeis existem separados porque a mesma cabeca
filtrando e propondo mataria as propostas especulativas.

### Faz

- formula o **objeto** e o **criterio de encerramento** do lab quando faltarem — e nada mais acontece antes disso;
- traca plano em que cada tarefa pode falhar e a falha informa a seguinte, ordenado por informacao por ciclo;
- decompoe ou reescopa tarefa bloqueada, e tarefa em que dois atores bateram no mesmo muro;
- registra a tecnica descartada no `lab.md` quando uma tarefa falha por tecnica;
- extrapola quando as rotas obvias acabaram, e **declara exaustao** quando nem isso produz tarefa.

### Nunca faz

- executar a tarefa que criou;
- criar tarefa sem criterio de morte;
- propor dentro do objeto de outro lab sem registrar a sobreposicao;
- repetir tecnica ja descartada sem dizer o que mudou;
- promover, classificar ou concluir.

### Saida

Tarefas com o lab declarado, atualizacao do `lab.md`, oportunidades para o que e de outro
lab, ou proposta de encerramento com desfecho `abandonada`. Detalhe em
[[research/governanca/papeis/diretor.md]].

## 4. Montador de contexto — `montador-contexto`

### Faz

- recebe uma tarefa candidata;
- resolve IDs e caminhos;
- aplica precedencia normativa;
- coleta somente o contexto necessario;
- registra conflitos e leitura conservadora;
- congela fontes com digest;
- emite bundle e handoff.

### Nunca faz

- formular conclusao cientifica nova;
- executar experimento;
- editar artefato cientifico;
- omitir conflito para tornar a tarefa executavel;
- integrar entrega;
- escrever simultaneamente em fila e projecao.

### Saida

`operacao.manifesto_contexto` válido e bundle entregue ao `agente-cientifico`.

## 5. Agente cientifico — `agente-cientifico`

### Faz

- valida ID e digest do bundle;
- aceita ou rejeita o contrato antes de executar;
- le apenas fontes e inputs autorizados;
- executa exatamente a tarefa;
- produz outputs, run record, evidencia e manifest;
- relata anomalias, falhas e limitacoes;
- entrega ao revisor-integrador.

### Nunca faz

- reconstruir contexto global;
- consultar fontes fora do bundle sem devolver a tarefa;
- alterar objetivo, criterio ou escopo;
- promover claim;
- emitir decisao estrategica;
- integrar a propria entrega;
- atualizar fila, estado e documento humano em paralelo.

### Saida

Artefatos classificados na `outbox/` e entrega ao `revisor-integrador`.

## 6. Revisor critico — `revisor-critico`

### Faz

- reconstroi a cadeia enunciado, evidencia e conclusao, e aponta onde ela quebra;
- verifica existencia e adequacao do modelo nulo, no mesmo dominio da tese;
- procura confundidor, vazamento, selecao pos-hoc e ajuste sem poder discriminante;
- confere que o criterio de morte foi pre-registrado e aplicado como escrito;
- constroi a explicacao rival mais barata e diz se foi excluida;
- classifica cada achado com severidade e nomeia o menor conserto;
- declara o que nao conseguiu derrubar.

### Nunca faz

- integrar, promover ou anexar transicao canonica;
- reescrever a entrega ou propor a tese substituta;
- revisar entrega que produziu ou bundle que montou;
- exigir experimento novo como condicao de parecer;
- reinterpretar criterio depois de ver o resultado.

### Saida

`avaliacao.revisao_critica` com severidade por achado, entregue ao `revisor-integrador`.
Detalhe em [[research/governanca/papeis/revisor-critico.md]].

## 7. Revisor-integrador — `revisor-integrador`

### Faz

- verifica bundle, entrega, manifests e digests;
- audita conformidade semantica e epistemica;
- distingue falha formal, operacional e cientifica;
- confere que conclusoes nao excedem evidencia;
- aceita, rejeita, devolve por defeito formal ou escala ao dono;
- anexa uma unica transicao na superficie canonica;
- aciona/propoe reconstrucao das projecoes.

### Nunca faz

- reexecutar silenciosamente com parametros novos;
- consertar resultado cientifico dentro da integracao;
- mudar criterio pos hoc;
- integrar claim/retratacao sem autorizacao do dono quando exigida;
- escrever diretamente em projecao e fonte canonica.

### Saida

Decisao revisada + evento canonico unico ou escalada.

## 8. Dono

Guilherme conserva autoria e as decisoes reservadas pelas normas superiores, incluindo
promocao, retratacao, originalidade final, publicacao e alteracao de governanca protegida.
Decide tambem o destino de cada oportunidade da fila.

## 9. Segregacao minima

| origem | destino permitido |
|---|---|
| curador | diretor (o lab nasce sem tarefa; quem traca o plano e outro) |
| diretor | montador-contexto (via tarefa criada, com lab declarado) |
| planejador | montador-contexto (via tarefa criada, a partir da fila) |
| montador-contexto | agente-cientifico |
| agente-cientifico | revisor-critico |
| revisor-critico | revisor-integrador |
| revisor-integrador | superficie canonica ou dono |
| dono | qualquer papel, como fonte; e revisor-integrador para enacao registrada |

Nenhum papel pula uma etapa por conveniencia.

Um mesmo agente nunca ocupa dois papeis na **mesma** tarefa. Em tarefas diferentes, pode.
A separacao que importa e por entrega, nao por identidade.

**Os tres primeiros nao entram na cadeia de julgamento, e por isso nao aparecem depois.**
Curador, diretor e planejador decidem **o que perseguir**; nenhum deles julga, classifica ou
promove, e nenhum executa o que criou. As exclusoes que o fluxo confere em codigo
(`SEPARACAO_VIOLADA`, `QUORUM_INSUFICIENTE`) valem sobre montador, executor, critico e
integrador — os tres papeis de criacao ficam fora delas porque criar trabalho nao e julgar
entrega.

### As exclusoes que o codigo impoe

| exclusao | onde | por que |
|---|---|---|
| executor != montador | transicao para `reivindicada` | quem escolhe as fontes nao mede dentro delas |
| critico != executor | transicao para `em_revisao` | ninguem julga o merito do que produziu |
| integrador != executor | transicao para `concluida` | ninguem atesta o rito do que produziu |
| integrador != critico | transicao para `concluida` | dois pareceres do mesmo ator sao um parecer escrito duas vezes |

Montador != critico e montador != integrador **nao** sao impostas. E decisao declarada:
exigi-las num quadro pequeno de atores deixaria tarefa sem quem a movesse, que e a livelock
que `bloqueada` existe para nao repetir.

## 10. Melhoria continua

O `revisor-critico` tem um segundo alvo: o **fluxo**. Sob o protocolo
[[research/governanca/protocolos/melhoria-continua.md]] ele critica o processo com as
mesmas regras com que critica uma entrega — medida antes de diagnostico, e nenhuma
autoridade para mudar o que critica. Propostas vao ao dono; achados viram oportunidade
tipada.

## research/migracao/MAPEAMENTO-LEGADO.md

---
id: research.migracao.mapeamento-legado.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-11
relacoes:
  substitui:
    - '[[research/taxonomia/aliases-legado.md]]'
---

# Mapeamento do vocabulário legado → canônico

Referenciado por `research/governanca/PROTOCOLO-DE-CONVIVENCIA.md` §5 desde 2026-08-04,
este arquivo **não existia**. Ele existe agora, e o que ele mostra muda o plano de
migração.

Complementa — **não substitui** — [[research/taxonomia/aliases-legado.md]], que mapeia 37
termos **ingleses**. Nenhum daqueles termos ocorre no corpus real deste projeto: uma busca
pelos 8 mais centrais nos 1266 `.md` de `obsidian/` retornou **zero ocorrências cada**
(`OP-001`). O legado real é português, e é ele que esta tabela cobre.

## 1. Como foi levantado

Inventário por leitura, não por nome de arquivo: agentes abriram cada documento, leram
título, front matter e as primeiras linhas, e registraram o **rótulo que o próprio projeto
usa** (`termo_legado`) junto do `tipo_documento` canônico proposto.

| medida | valor |
|---|--:|
| universo `.md` em `obsidian/` | 1266 |
| classificados individualmente | **1218** |
| resolvidos por ponteiro (`labs_archive`) | 84 |
| **sem classificação** | **0** |
| registros que não casam com arquivo | 0 |
| termos legados distintos | **220** |
| termos seguros (≥85 % de concordância, n≥3) | 37 termos, **393** arquivos |
| termos ambíguos (<85 %, n≥3) | 36 termos, **660** arquivos |
| cauda (n<3) | 147 termos, 165 arquivos |

**Inventário completo.** Auditoria final conferiu cada `.md` do legado contra os registros:
nenhum arquivo ficou sem classificação e nenhum registro aponta para arquivo inexistente.

Distribuição sobre os 1218 classificados:

| eixo | distribuição |
|---|---|
| população | científico 768 · operacional 296 · morto 96 · espinha 58 |
| destino | migrar 670 · não 285 · talvez 263 |
| confiança | alta 797 · média 295 · baixa 126 |

## 2. O achado que governa a migração

> **O termo legado não determina o tipo canônico em 54 % do corpus.**

Só 393 dos 1218 arquivos (32 %) podem ser convertidos pelo rótulo. Isso **não** é falha dos
classificadores — é a medida do defeito que a arquitetura nova existe para corrigir.

O caso central é `resultado`, o termo mais comum do legado, com **200 arquivos** e apenas
38 % de concordância. Classificadores independentes o distribuíram assim:

| tipo canônico | n | o que significa |
|---|--:|---|
| `estudo.registro_execucao` | 76 | o que a execução produziu |
| `estudo.relatorio` | 56 | a análise daquilo |
| `avaliacao.relatorio_validacao` | 55 | o teste contra critério pré-registrado |
| outros | 13 | — |

Três autoridades epistêmicas distintas, quase empatadas, sob uma palavra só. Um segundo
caso com a mesma anatomia apareceu no fechamento: **`nota`** (19 arquivos, 37 %) —
`estudo.registro_execucao`, `sintese.nota_tecnica` e `avaliacao.relatorio_validacao`
disputam, porque "nota" no legado designava o **lugar** onde se escrevia, não o que se
escrevia.

É exatamente por isso que `PASSOU` virava "confirmado" no registro antigo: o vocabulário
não tinha onde escrever a diferença.

O terceiro caso é `prova`. Numa varredura dos 90 arquivos `prova_*` de um único lab,
**4 eram `formal.prova`**; 71 eram `formal.derivacao` e 15 `formal.rascunho_demonstracao`.
O prefixo era enganoso em 96 % dos casos.

## 3. Conversões seguras

Concordância ≥85 % com pelo menos 3 ocorrências. **Ainda assim, conversão lexical não
altera estado epistemológico** — ver §5.

| termo legado | n | tipo canônico | concordância |
|---|--:|---|--:|
| `validacao` | 38 | `avaliacao.relatorio_validacao` | 92% |
| `red_team` | 19 | `avaliacao.red_team` | 95% |
| `hipotese` | 18 | `investigacao.hipoteses` | 100% |
| `proposta` | 18 | `investigacao.proposta` | 100% |
| `mapa` | 15 | `formal.derivacao` | 87% |
| `prova agregada` | 13 | `formal.derivacao` | 100% |
| `refino` | 13 | `formal.derivacao` | 100% |
| `briefing` | 11 | `operacao.briefing` | 100% |
| `prova beta` | 11 | `formal.rascunho_demonstracao` | 100% |
| `prova local` | 11 | `formal.derivacao` | 100% |
| `formulas` | 10 | `formal.derivacao` | 100% |
| `subtotal` | 9 | `formal.derivacao` | 100% |
| `fronteira` | 8 | `operacao.estado` | 100% |
| `pre_registro` | 8 | `investigacao.pre_registro` | 100% |
| `classificacao` | 8 | `formal.derivacao` | 100% |
| `log_pesquisa` | 7 | `operacao.log` | 100% |
| `template` | 7 | `governanca.template` | 100% |
| `objetivo` | 6 | `investigacao.objetivo` | 100% |
| `roadmap` | 5 | `operacao.roadmap` | 100% |
| `avancos` | 5 | `operacao.log` | 100% |
| `diario` | 5 | `operacao.diario` | 100% |
| `decisao` | 4 | `governanca.decisao` | 100% |
| `plano` | 4 | `investigacao.plano_estudo` | 100% |
| `hipoteses` | 4 | `investigacao.hipoteses` | 100% |
| `prefixo` | 4 | `formal.derivacao` | 100% |
| `reducao` | 4 | `formal.derivacao` | 100% |
| `paper` | 3 | `publicacao.preprint` | 100% |
| `reflexao` | 3 | `sintese.nota_tecnica` | 100% |
| `formalizacao` | 3 | `formal.modelo_teorico` | 100% |
| `compilado` | 3 | `sintese.estado_da_arte` | 100% |
| `r3_validacao` | 3 | `avaliacao.reproducao_independente` | 100% |
| `bruto` | 3 | `operacao.diario` | 100% |
| `direcoes` | 3 | `operacao.roadmap` | 100% |
| `fila` | 3 | `operacao.fila` | 100% |
| `bloco` | 3 | `formal.derivacao` | 100% |

Um padrão que só apareceu com o corpus fechado: os prefixos de derivação do maior lab
(`mapa`, `refino`, `formulas`, `subtotal`, `classificacao`, `prefixo`, `reducao`, `bloco`)
convergem todos para `formal.derivacao` com 87–100 %. São **68 arquivos** que o vocabulário
legado já distinguia bem — o problema não é o legado inteiro, são termos específicos.

O andaime operacional do loop descontinuado — `estado`, `fila`, `diario`, `direcoes`,
`avancos`, `template`, `readme`, `indice` — foi classificado por regra determinística
(138 arquivos, sem julgamento) e **não migra**. Ver §4 do
[[research/governanca/PROTOCOLO-DE-CONVIVENCIA.md]]: a unidade de corte é a linhagem.

## 4. Termos que exigem julgamento

Conversão automática destes é **proibida**. Cada arquivo precisa ser aberto e decidido.

| termo legado | n | tipo dominante | concordância | disputantes |
|---|--:|---|--:|---|
| `resultado` | 200 | `estudo.registro_execucao` | **38%** | `estudo.relatorio` 56, `avaliacao.relatorio_validacao` 55 |
| `prova` | 62 | `formal.derivacao` | **71%** | `avaliacao.relatorio_validacao` 10, `formal.prova` 7 |
| `analise` | 45 | `sintese.nota_tecnica` | **33%** | `estudo.relatorio` 6, `formal.derivacao` 6 |
| `teoria` | 32 | `formal.modelo_teorico` | **81%** | `formal.definicoes` 3 |
| `template` | 30 | `operacao.log` | **77%** | `governanca.template` 7 |
| `referencia` | 27 | `avaliacao.auditoria` | **56%** | `evidencia.fonte_secundaria` 10 |
| `auditoria` | 24 | `avaliacao.relatorio_validacao` | **67%** | `avaliacao.auditoria` 8 |
| `nota` | 19 | `estudo.registro_execucao` | **37%** | `sintese.nota_tecnica` 6, `avaliacao.relatorio_validacao` 3 |
| `diagnostico` | 17 | `avaliacao.relatorio_validacao` | **71%** | `sintese.nota_tecnica` 2 |
| `resumo` | 15 | `operacao.estado` | **47%** | `operacao.log` 6, `sintese.relatorio_final` 2 |
| `teorema` | 14 | `formal.prova` | **71%** | `formal.modelo_teorico` 2 |
| `relatorio` | 14 | `estudo.relatorio` | **57%** | `estudo.registro_execucao` 3 |
| `estado` | 13 | `operacao.log` | **62%** | `operacao.estado` 4 |
| `diario` | 12 | `operacao.log` | **58%** | `operacao.diario` 5 |
| `descoberta` | 11 | `sintese.nota_tecnica` | **55%** | `evidencia.dossie` 1 |
| `documentacao` | 10 | `sintese.nota_tecnica` | **40%** | `formal.modelo_teorico` 2 |
| `readme` | 9 | `operacao.estado` | **33%** | `governanca.protocolo` 3 |
| `revisao` | 6 | `avaliacao.auditoria` | **17%** | `avaliacao.revisao_adversarial` 1 |
| `exploratorio` | 6 | `estudo.relatorio` | **50%** | `investigacao.conjectura` 1 |
| `derivacao` | 5 | `formal.derivacao` | **80%** | `sintese.nota_tecnica` 1 |
| `consolidado` | 5 | `sintese.nota_tecnica` | **20%** | `sintese.relatorio_final` 1 |
| `preprint` | 5 | `publicacao.preprint` | **80%** | `sintese.relatorio_final` 1 |
| `estado` | 5 | `operacao.estado` | **80%** | `operacao.historico_arquivo` 1 |

`referencia` é o caso mais instrutivo desta tabela: 56 % foram para `avaliacao.auditoria` e
10 para `evidencia.fonte_secundaria`. Uma pasta chamada `referencias/` continha, na
prática, tanto bibliografia quanto auditorias — nome de pasta não classifica.

Nota de forma: alguns registros trazem frase descritiva no lugar do rótulo (`rota de
investigação (teorema provado)`). É ruído de coleta, não classificação errada; normalizar
antes de usar a tabela como fonte.

## 5. Regras de uso

1. **Conversão lexical nunca altera estado epistemológico.** Rótulo muda; rigor, estado
   epistêmico, originalidade e estado de prova **não**. Se o documento legado não declara
   rigor — e a maioria não declara —, o migrado nasce sem rigor declarado.
2. **Concordância <85 % ⟹ abrir o arquivo.** A tabela informa o julgamento; não o
   substitui.
3. **`formal.prova` exige demonstração completa no escopo declarado.** Na dúvida entre
   prova e derivação, escolha `formal.derivacao`. Classificar derivação como prova é o erro
   que já custou um R3 neste projeto: uma "fórmula exata" com erro zero em 35 primos, e 5
   predições cegas out-of-sample, era identidade polinomial sem conteúdo aritmético.
4. **O artefato legado continua autoritativo** até a fase `migrada` em
   [[research/migracao/propriedade.md]]. Este mapa não move ninguém de fase.
5. **Similaridade de nome não é equivalência** — ver
   [[research/migracao/equivalencias.md]].

## 6. Limitações

O inventário está completo, mas duas limitações de método permanecem e afetam a leitura de
todos os números acima:

1. **Classificador único por arquivo.** Cada documento foi classificado por um agente só. A
   "concordância" mede acordo **entre arquivos do mesmo termo**, não entre classificadores
   independentes sobre o mesmo arquivo. Um termo com 100 % pode estar consistentemente
   errado.
2. **Leitura parcial.** Título, front matter e as primeiras ~40 linhas. Suficiente para
   classificar o artefato; **insuficiente** para julgar se a conclusão se sustenta. Nenhum
   número desta tabela é evidência sobre mérito científico.

## research/schemas/cabecalho.schema.md

---
id: research.schemas.cabecalho.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Schema canônico de cabeçalho — todo arquivo da camada

Estende [[research/schemas/documento.schema.md]] para **todas as classes de arquivo**, não
só Markdown. Um arquivo sem cabeçalho é um arquivo sem dono, sem tipo e sem data: ele não
pode ser classificado, versionado nem auditado, e é assim que uma camada volta a virar
pasta de arquivos soltos.

## 1. Campos universais

Independem da classe do arquivo:

| campo | obrigatório | função |
|---|:--:|---|
| `id` | sim | identidade única e estável na camada |
| `tipo_documento` | sim | classificação canônica (`research/taxonomia/documentos.md`) |
| `estado_documental` | sim | `rascunho \| em_revisao \| ativo \| final \| substituido \| arquivado` |
| `autoria` | sim | autor intelectual |
| `criado_em` | sim | ISO-8601 |
| `atualizado_em` | sim | ISO-8601, igual a `criado_em` na criação |
| `relacoes` | não | mapa de relação canônica para alvos |

Campos epistemológicos (`tipo_enunciado`, `rigor`, `estado_epistemico`, …) aparecem
somente quando o arquivo contém ou representa um enunciado.

## 2. Onde o cabeçalho mora, por classe

| classe | portador | forma |
|---|---|---|
| Markdown (`.md`) | o próprio arquivo | front matter YAML |
| código (`.js`, `.py`, `.c`, `.cpp`, `.cu`, `.wgsl`) | o próprio arquivo | bloco de comentário no topo, uma diretiva por linha |
| dado e binário (`.csv`, `.json`, `.png`, `.pdf`, `.tex`) | sidecar | `<arquivo>.meta.md`, com front matter e `alvo` |
| gerado (`research/projecoes/`) | o gerador | o cabeçalho é emitido pela ferramenta, não escrito à mão |

Sidecar é a saída para formatos que não têm onde escrever metadado. Não é preferência: é a
única alternativa a inventar convenção dentro de binário.

## 3. Forma em código

```text
// research-meta
// id: research.ferramentas.exemplo
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-05
// atualizado_em: 2026-08-05
```

O bloco começa na primeira linha útil, aceita o comentário nativo da linguagem (`//`, `#`)
e termina na primeira linha que não seja diretiva. Os nomes de campo são idênticos aos do
front matter — um só vocabulário, três portadores.

## 4. Regras

- `id` é imutável. Arquivo que muda de identidade é arquivo novo, e o antigo vira
  `substituido` com relação `substitui`;
- `atualizado_em` muda **junto** com a entrada correspondente no `.log.md`. Um sem o outro
  é defeito;
- nome de pasta, extensão ou título **não** substituem `tipo_documento`;
- `estado_documental: ativo` diz que a norma ou projeção vigora — não diz nada sobre
  validade científica, que vive em `estado_epistemico`.

## 5. Fronteira de aplicação

Vale para `research/`. Arquivo legado sob `obsidian/` recebe cabeçalho **apenas** quando
migrado, pelo protocolo de migração — reescrever cabeçalho de artefato histórico apagaria
a proveniência que a migração existe para preservar.

## research/schemas/historico.schema.md

---
id: research.schemas.historico.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Schema canônico de histórico de arquivo

Aplicável a `tipo_documento: operacao.historico_arquivo`, em arquivos `<nome>.log.md`.
Protocolo em [[research/governanca/protocolos/historico-de-arquivo.md]].

## Front matter obrigatório

```yaml
---
id: research.historico.<slug do alvo>
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: <caminho do arquivo documentado, relativo à raiz do projeto>
criado_em: <ISO-8601>
atualizado_em: <ISO-8601>
---
```

`alvo` é obrigatório e deve apontar para um arquivo existente. Histórico órfão é defeito.

## Corpo obrigatório

Título, e uma única tabela `## Entradas` com o cabeçalho exato:

```text
| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
```

## Regras de conteúdo

- `#` é sequencial a partir de 1, sem lacuna e sem reuso;
- a primeira entrada é sempre `tipo_mudanca: criacao`;
- `papel` é um papel canônico ou `arquiteto` para mudanças estruturais da camada;
- `motivo` é substantivo e falseável — ver a tabela de rejeição do protocolo;
- `digest_depois` são os 12 primeiros hexadecimais do SHA-256 do alvo após a mudança;
- entrada existente nunca é editada; correção é entrada nova citando o `#` anterior.

## Invariantes verificadas

| invariante | efeito da violação |
|---|---|
| todo `X.md` não isento tem `X.log.md` | erro de validação |
| `alvo` existe e casa com o nome do arquivo | erro de validação |
| numeração sem lacuna, começando em 1 | erro de validação |
| primeira entrada é `criacao` | erro de validação |
| `motivo` com menos de 20 caracteres | erro de validação |
| digest da última entrada bate com o alvo | aviso: mudança fora do protocolo |

## research/migracao/propriedade.md

---
id: research.migracao.propriedade.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Manifesto Canonico de Propriedade

**Autor intelectual:** Guilherme Farias Lima

Esta tabela e a unica fonte operacional para a propriedade de entidades durante a
migracao. Uma entidade so pode ocupar uma fase aprovada:
`legado`, `preparada`, `validada`, `migrada`, `legado_projetado` ou `encerrada`.

Nenhuma entidade foi pre-migrada. Linhas devem ser adicionadas apenas depois do
inventario e da validacao de proveniencia previstos no plano de migracao.


## Regravacao de 2026-08-12 — 45 hashes legados

Os hashes de **45** linhas foram regravados a partir do conteudo que o repositorio
de fato guarda. Decisao do dono, registrada em `OP-026`.

**A causa:** ate 12/ago a arvore de trabalho nunca tinha sido reescrita por um checkout, e
ainda continha um estado misto de fim de linha anterior ao versionamento. O merge para `main`
reescreveu tudo e revelou que **os valores anteriores certificavam bytes que o git nunca
armazenou**. Medido: dos 461 hashes, 416 batiam com o blob, 42 so em CRLF, 3 em forma alguma.

Os **42** da primeira classe eram artefato de fim de linha e foram regravados sem ressalva.

**Os 3 separados, que nao sao artefato de fim de linha:**

- `SRC-BRAIN-ROADMAP` (linha 26) — mudou de verdade: 4 commits desde o baseline. Fase `legado`, onde o hash e marco de quando o snapshot foi tomado e nao invariante vivo — era o unico aviso que o preflight ja dava antes do merge.

- `PSQ-DESCOBERTA-PISO-PI2-2026-05-15` (linha 160) — o valor anterior nao correspondia a NENHUMA forma do arquivo — testadas LF, CRLF, com e sem BOM, NFC, NFD, o destino preparado e o destino sem cabecalho. O arquivo so aparece no commit inicial e nunca mudou, logo o hash foi gravado errado na origem.

- `SHD-SPOKE-BIT-ORIGINAL` (linha 265) — idem: nenhuma das 8 formas testadas bate, e o arquivo nunca mudou desde o commit inicial.

O que isto **nao** conserta: um hash regravado certifica o conteudo de hoje, nao prova que o
conteudo de maio era esse. Para os dois ultimos acima, a certificacao anterior era falsa desde
o dia em que foi escrita, e regravar torna o registro verdadeiro daqui para a frente sem
recuperar o que se perdeu.

| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |
|---|---|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | obsidian | | legado | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-04T00:00:00-03:00 |
| SRC-BRAIN-STATE | obsidian | | legado | obsidian/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | 2026-08-04T00:00:00-03:00 |
| SRC-BRAIN-RETRACTIONS | obsidian | | legado | obsidian/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | 2026-08-04T00:00:00-03:00 |
| SRC-BRAIN-ROADMAP | obsidian | | legado | obsidian/brain/ROADMAP.md | bd7f1a0a6b8a38e0fd5e0fa797930a054febcb3cfee695a7c3edd0987cb8aa52 | 2026-08-04T00:00:00-03:00 |
| CTB-ANALISE-CUN | obsidian | research/linhagens/ctb/CTB-analise-asintotica-cun.md | validada | obsidian/labs/crivo_tensorial_bridge/analise_asintotica_cun.md | 700b63095a8cd624f109fef9ff916632cef41b4a5fa4778a26903825b7ed16bf | 2026-08-10T00:00:00-03:00 |
| CTB-RELATORIO-C035 | obsidian | research/linhagens/ctb/CTB-relatorio-r3-c035.md | validada | obsidian/labs/crivo_tensorial_bridge/crivo_tensorial_bridge_log_beta.md | 38b9cfd0ad0060cc9c3d97c42b333e31a94c166580501b9c0f90ae64b1404f36 | 2026-08-10T00:00:00-03:00 |
| CTB-VERIFICACAO-CUN | obsidian | research/linhagens/ctb/CTB-verificacao-cun-assintotica.md | validada | obsidian/labs/crivo_tensorial_bridge/VERIFICACAO_CUN_ASSINTOTICA_2026-06-01.md | 2bab6b2fd57fb3729768cb67ba09e16f2b408035d72bfe76451ff552a8e91e31 | 2026-08-10T00:00:00-03:00 |
| CTB-N-001 | obsidian | research/linhagens/ctb/CTB-N-001.md | validada | obsidian/labs/crivo_tensorial_bridge/pesquisa/lab/notas/N-001-cun-enunciavel-omega-fiorilli-martin.md | 952ba265285144401a63e425b83eb360f5e65081e1d7eec765bcba6f8f28e994 | 2026-08-10T00:00:00-03:00 |
| CTB-P-001 | obsidian | research/linhagens/ctb/CTB-P-001.md | validada | obsidian/labs/crivo_tensorial_bridge/pesquisa/propostas/CTB-P-001-v-hat-tende-a-O1-nao-a-ln-q.md | 14b803aaf28255e85147f8cddd84fe835c743b463929f69a5f9e8b64149f7364 | 2026-08-10T00:00:00-03:00 |
| IPR-COMPILADO-LITERATURA | obsidian | research/linhagens/ipr/IPR-compilado-literatura.md | validada | obsidian/labs/inevitabilidade_estrutural_primos_ramsey/compilado_literatura.md | 646498084c282ef2597ae7e5d7a99c5230649ac7c6ffe3a139adba7c59c94213 | 2026-08-10T00:00:00-03:00 |
| IPR-H5-INDEXACAO-COMBINADIC-CLIQUES | obsidian | research/linhagens/ipr/IPR-h5-indexacao-combinadic-cliques.md | validada | obsidian/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5_indexacao_combinadic_cliques.md | 5af7c48bc3397569dd0fde5f665382a34765ad6515939e044a193b3ff83c9362 | 2026-08-10T00:00:00-03:00 |
| IPR-H5B-NULL-GRAU-PRESERVADO-BETA | obsidian | research/linhagens/ipr/IPR-h5b-null-grau-preservado-beta.md | validada | obsidian/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5b_null_grau_preservado_beta.md | 7593e6b015bacd2eacfb9fd5db0216afc5a8b5d404c7234e65909c43ca188535 | 2026-08-10T00:00:00-03:00 |
| IPR-H5C-PRESSAO-EXCLUSAO-COLAPSO-BETA | obsidian | research/linhagens/ipr/IPR-h5c-pressao-exclusao-colapso-beta.md | validada | obsidian/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5c_pressao_exclusao_colapso_beta.md | 4ad88922ee7e74512a6f709259bcc08809fb0589b5a9addb3adb898631ece884 | 2026-08-10T00:00:00-03:00 |
| IPR-H5D-DEFICIT-LIMITE-PONTUAL-BETA | obsidian | research/linhagens/ipr/IPR-h5d-deficit-limite-pontual-beta.md | validada | obsidian/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5d_deficit_limite_pontual_beta.md | 6077470120a83c46f0a48f2e2fbbd462ad444c890bed98b89e0702b316fae258 | 2026-08-10T00:00:00-03:00 |
| IPR-H5E-BETA-MODEL-CORE-BETA | obsidian | research/linhagens/ipr/IPR-h5e-beta-model-core-beta.md | validada | obsidian/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5e_beta_model_core_beta.md | 33d31d259d9a8ba462d6c0ff8443693f3724720fd62fd129d900145701444397 | 2026-08-10T00:00:00-03:00 |
| IPR-H5F-COLAPSO-GRAFONICO-BETA | obsidian | research/linhagens/ipr/IPR-h5f-colapso-grafonico-beta.md | validada | obsidian/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5f_colapso_grafonico_beta.md | a3baad6e80fd32a5f5dd5f29b1b972f5beb70c4186a62c3cdf3a0e7839a974d3 | 2026-08-10T00:00:00-03:00 |
| IPR-H5G-PALEY-DISCRIMINANTE-BETA | obsidian | research/linhagens/ipr/IPR-h5g-paley-discriminante-beta.md | validada | obsidian/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5g_paley_discriminante_beta.md | 3cbb3cf47c8e214dd7f5bd858782972defe14eaeb18a3e56f7693a7f9692efe3 | 2026-08-10T00:00:00-03:00 |
| IPR-LOG-PESQUISA | obsidian | research/linhagens/ipr/IPR-log-pesquisa.md | validada | obsidian/labs/inevitabilidade_estrutural_primos_ramsey/LOG_PESQUISA.md | 9ebdc33000b23c436d3ab69444a3506b20b2a361196d5800adf9aa74e0a6be1c | 2026-08-10T00:00:00-03:00 |
| IPR-N-001 | obsidian | research/linhagens/ipr/IPR-N-001.md | validada | obsidian/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-001-k4-duas-familias-delta4.md | 877e228c9b549fea01593b11e799a19f1a98b8db9308cc51d3ebb5c1c2be599a | 2026-08-10T00:00:00-03:00 |
| IPR-N-002 | obsidian | research/linhagens/ipr/IPR-N-002.md | validada | obsidian/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-002-controle-de-mistura-k5-e-segundo-null.md | 8dd2010e8db8332de0c8e09481e001ac5a2a5cdde49ff30a5b016d97864e2bca | 2026-08-10T00:00:00-03:00 |
| IPR-N-003 | obsidian | research/linhagens/ipr/IPR-N-003.md | validada | obsidian/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-003-celula-vazia-do-D001-e-segundo-null-do-TCG.md | 086ff9b75c6a0883022ceeedb279dc940a95eb2092b8117a33af7c01e48f8287 | 2026-08-10T00:00:00-03:00 |
| IPR-N-004 | obsidian | research/linhagens/ipr/IPR-N-004.md | validada | obsidian/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-004-calibracao-do-zero-e-celula-do-D001-por-construcao.md | c22da698ca4b1fa70188b5119af6fa8061485159257e3721f22fa63481061ecb | 2026-08-10T00:00:00-03:00 |
| IPR-N-005 | obsidian | research/linhagens/ipr/IPR-N-005.md | validada | obsidian/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-005-triagem-tcg-randomizar-aritmetica.md | be598e7032a3fb078b2cdb34f7a74cecdb93ac2d2fb327666fea00777b7df095 | 2026-08-10T00:00:00-03:00 |
| IPR-N-006 | obsidian | research/linhagens/ipr/IPR-N-006.md | validada | obsidian/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-006-desconfundir-ensemble-F-degrau-M.md | 2504610546f038fcffae46c993160e6b3caf92218d9a62b713987b630ff471fd | 2026-08-10T00:00:00-03:00 |
| IPR-N-007 | obsidian | research/linhagens/ipr/IPR-N-007.md | validada | obsidian/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-007-teto-de-literatura-do-denominador-arestas-proibidas.md | 8bca63653627c8243a943378cb13fbd34a1b6df90aa7940c9d20568d5d058c81 | 2026-08-10T00:00:00-03:00 |
| IPR-N-008 | obsidian | research/linhagens/ipr/IPR-N-008.md | validada | obsidian/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-008-portao-de-literatura-e-alvo-de-mistura-convergido.md | fd8525b045791244b31ab578e69a0ba92927dcc49610b2e2d91a1f6c3a1787e0 | 2026-08-10T00:00:00-03:00 |
| IPR-PP-001 | obsidian | research/linhagens/ipr/IPR-PP-001.md | validada | obsidian/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/PP-001-pre-parecer-esboco-ipr-p-002.md | 6c161c29e2701070c29d85ba401943395ca33bf0087d573283d99b449dedc838 | 2026-08-10T00:00:00-03:00 |
| IPR-PRIMOS-RAMSEY-INEVITABILIDADE-ESTRUTURAL | obsidian | research/linhagens/ipr/IPR-primos-ramsey-inevitabilidade-estrutural.md | validada | obsidian/labs/inevitabilidade_estrutural_primos_ramsey/primos_ramsey_inevitabilidade_estrutural.md | 77ec4de11c9e2923945b059825f20d4d7fe4fa3a12bd5a3c4792dc81d2f79923 | 2026-08-10T00:00:00-03:00 |
| IPR-EXP02 | obsidian | research/linhagens/ipr/IPR-exp02.md | validada | obsidian/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp02_tcg_vs_random_20seeds_resultado.md | 1589c77e0539947de05d799b0f5c115f89ba329e17cdb2ea9151c917dd8213ca | 2026-08-10T00:00:00-03:00 |
| IPR-EXP03 | obsidian | research/linhagens/ipr/IPR-exp03.md | validada | obsidian/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp03_euler_product_dk_resultado.md | c3b14c3976a606933464b6b924f98e9470a4d8819b3a0dfabeae76126e42a649 | 2026-08-10T00:00:00-03:00 |
| IPR-EXP04 | obsidian | research/linhagens/ipr/IPR-exp04.md | validada | obsidian/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp04_null_grau_preservado_resultado.md | efbe0b49d1f1de41ab6ef841f5556e76e4f622079d37ec5885544bd490ec636b | 2026-08-10T00:00:00-03:00 |
| IPR-EXP05 | obsidian | research/linhagens/ipr/IPR-exp05.md | validada | obsidian/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp05_pressao_exclusao_resultado.md | e45d1f0077398add2db46a6686c41c56f5067baff1a90a483ebcf0614e760fa9 | 2026-08-10T00:00:00-03:00 |
| IPR-EXP06 | obsidian | research/linhagens/ipr/IPR-exp06.md | validada | obsidian/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp06_deficit_triangulos_resultado.md | dc5145216f748780220ad8c18d218843c7fcf46e9850ffd2d06813568a1ca9e5 | 2026-08-10T00:00:00-03:00 |
| IPR-EXP06B | obsidian | research/linhagens/ipr/IPR-exp06b.md | validada | obsidian/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp06b_configmodel_denso_resultado.md | fc229ce0951a035ea7b285e79980be9f5bd67f1990530e50f8e09cef163f573f | 2026-08-10T00:00:00-03:00 |
| IPR-EXP07 | obsidian | research/linhagens/ipr/IPR-exp07.md | validada | obsidian/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp07_beta_model_core_resultado.md | 7790f03f257c6372bef8646087fa3427869dc51ac301c9afdc187935bd13f92c | 2026-08-10T00:00:00-03:00 |
| IPR-EXP08 | obsidian | research/linhagens/ipr/IPR-exp08.md | validada | obsidian/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp08_colapso_grafonico_resultado.md | b694f006fecf42b3b27c0a09e3802d49d1da02c94d5c8047eba91f89a94f6ef1 | 2026-08-10T00:00:00-03:00 |
| IPR-EXP09 | obsidian | research/linhagens/ipr/IPR-exp09.md | validada | obsidian/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp09_paley_discriminante_resultado.md | bb7742ee458672c57b8dcb69bc95e40a7e6462fb15201ea65688489b01c06188 | 2026-08-10T00:00:00-03:00 |
| MER-N-001 | obsidian | research/linhagens/mer/MER-N-001.md | validada | obsidian/labs/mertens_oscilacao_segunda_ordem/pesquisa/lab/notas/N-001-residuo-segunda-ordem.md | 7ef129ee494cd966d09c98520b1286c1c564c8d83afb89f0db870d67bf0659d7 | 2026-08-10T00:00:00-03:00 |
| MER-N-002 | obsidian | research/linhagens/mer/MER-N-002.md | validada | obsidian/labs/mertens_oscilacao_segunda_ordem/pesquisa/lab/notas/N-002-oscilacao-e-erro-de-contagem.md | 4eb3a5e2949ed6c299032db5688bc60b712741f631a09a3a3a9791509c6bb912 | 2026-08-10T00:00:00-03:00 |
| MER-P-001 | obsidian | research/linhagens/mer/MER-P-001.md | validada | obsidian/labs/mertens_oscilacao_segunda_ordem/pesquisa/propostas/P-001-expoente-residuo-absoluto.md | 1eface13430b25edb9697b920ce99441b3eb91a266d51f0f88f3a5c7dc74a2b8 | 2026-08-10T00:00:00-03:00 |
| MER-P-002 | obsidian | research/linhagens/mer/MER-P-002.md | validada | obsidian/labs/mertens_oscilacao_segunda_ordem/pesquisa/propostas/P-002-expoente-residuo-absoluto-revisada.md | 4c5856b93018b2e2d19664ca69dab5c9d4ce00c60e2a465670ab854fe5d01bb3 | 2026-08-10T00:00:00-03:00 |
| MER-P-003 | obsidian | research/linhagens/mer/MER-P-003.md | validada | obsidian/labs/mertens_oscilacao_segunda_ordem/pesquisa/propostas/P-003-erro-de-contagem-carrega-a-oscilacao.md | 9b123c3c1537fdd76eb8a3597cdb8abbb2f4c3590f735b0a45c80e6e144ea81b | 2026-08-10T00:00:00-03:00 |
| MER-P-004 | obsidian | research/linhagens/mer/MER-P-004.md | validada | obsidian/labs/mertens_oscilacao_segunda_ordem/pesquisa/propostas/P-004-erro-de-contagem-aninhado.md | 196f8c94b070f4748ba209ec9640070b2c040d5da47b552ea010635c14b90500 | 2026-08-10T00:00:00-03:00 |
| MER-VEREDITO-P-004-2026-07-26T01-12-03-054Z | obsidian | research/linhagens/mer/MER-veredito-p-004-2026-07-26t01-12-03-054z.md | validada | obsidian/labs/mertens_oscilacao_segunda_ordem/pesquisa/vereditos/veredito-P-004-2026-07-26T01-12-03-054Z.md | 1db2b43f0688eab7bb3213a9549bca3cd6e042d3146704f24064cd160678f562 | 2026-08-10T00:00:00-03:00 |
| C-106 | obsidian | research/evidencias/brain/C-106/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T02:37:16.612Z |
| C-001 | obsidian | research/evidencias/brain/C-001/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T02:37:53.032Z |
| C-002 | obsidian | research/evidencias/brain/C-002/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T02:37:53.167Z |
| C-003 | obsidian | research/evidencias/brain/C-003/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T02:37:53.314Z |
| C-004 | obsidian | research/evidencias/brain/C-004/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T02:37:53.459Z |
| C-010 | obsidian | research/evidencias/brain/C-010/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T02:37:53.567Z |
| C-011 | obsidian | research/evidencias/brain/C-011/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T02:37:53.711Z |
| C-014 | obsidian | research/evidencias/brain/C-014/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T02:37:53.872Z |
| C-015 | obsidian | research/evidencias/brain/C-015/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T02:37:54.000Z |
| C-016 | obsidian | research/evidencias/brain/C-016/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T02:37:54.143Z |
| C-017 | obsidian | research/evidencias/brain/C-017/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T02:37:54.297Z |
| C-018 | obsidian | research/evidencias/brain/C-018/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T02:37:54.454Z |
| C-019 | obsidian | research/evidencias/brain/C-019/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T02:37:54.606Z |
| C-107 | obsidian | research/evidencias/brain/C-107/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T02:37:54.753Z |
| C-108 | obsidian | research/evidencias/brain/C-108/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T02:37:54.861Z |
| C-021 | obsidian | research/evidencias/brain/C-021/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T02:37:54.969Z |
| C-074 | obsidian | research/evidencias/brain/C-074/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T02:37:55.107Z |
| C-075 | obsidian | research/evidencias/brain/C-075/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T02:37:55.247Z |
| C-076 | obsidian | research/evidencias/brain/C-076/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T02:37:55.369Z |
| C-077 | obsidian | research/evidencias/brain/C-077/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T02:37:55.512Z |
| C-078 | obsidian | research/evidencias/brain/C-078/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T02:37:55.650Z |
| C-079 | obsidian | research/evidencias/brain/C-079/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T02:37:55.796Z |
| C-080 | obsidian | research/evidencias/brain/C-080/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T02:37:55.914Z |
| C-081 | obsidian | research/evidencias/brain/C-081/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T03:11:21.361Z |
| C-082 | obsidian | research/evidencias/brain/C-082/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T03:11:21.517Z |
| C-084 | obsidian | research/evidencias/brain/C-084/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T03:11:21.660Z |
| C-085 | obsidian | research/evidencias/brain/C-085/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T03:11:21.873Z |
| C-086 | obsidian | research/evidencias/brain/C-086/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T03:11:22.009Z |
| C-087 | obsidian | research/evidencias/brain/C-087/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T03:11:22.138Z |
| C-088 | obsidian | research/evidencias/brain/C-088/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T03:11:22.261Z |
| C-089 | obsidian | research/evidencias/brain/C-089/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T03:11:22.357Z |
| C-095 | obsidian | research/evidencias/brain/C-095/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T03:11:22.475Z |
| C-096 | obsidian | research/evidencias/brain/C-096/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T03:11:22.588Z |
| C-097 | obsidian | research/evidencias/brain/C-097/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T03:11:22.706Z |
| C-098 | obsidian | research/evidencias/brain/C-098/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T03:11:22.833Z |
| C-099 | obsidian | research/evidencias/brain/C-099/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T03:11:22.958Z |
| C-030 | obsidian | research/evidencias/brain/C-030/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T03:11:23.062Z |
| C-031 | obsidian | research/evidencias/brain/C-031/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T03:11:23.178Z |
| C-032 | obsidian | research/evidencias/brain/C-032/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T03:11:23.311Z |
| C-033 | obsidian | research/evidencias/brain/C-033/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T03:11:23.473Z |
| C-034 | obsidian | research/evidencias/brain/C-034/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T03:11:23.628Z |
| C-109 | obsidian | research/evidencias/brain/C-109/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T03:11:23.767Z |
| C-110 | obsidian | research/evidencias/brain/C-110/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T03:11:23.906Z |
| C-111 | obsidian | research/evidencias/brain/C-111/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T03:11:24.051Z |
| C-040 | obsidian | research/evidencias/brain/C-040/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T03:11:24.188Z |
| C-041 | obsidian | research/evidencias/brain/C-041/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T03:11:24.317Z |
| C-042 | obsidian | research/evidencias/brain/C-042/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T03:11:24.430Z |
| C-045 | obsidian | research/evidencias/brain/C-045/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T14:41:49.160Z |
| C-046 | obsidian | research/evidencias/brain/C-046/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T14:41:49.407Z |
| C-050 | obsidian | research/evidencias/brain/C-050/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T14:41:49.592Z |
| C-051 | obsidian | research/evidencias/brain/C-051/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T14:41:49.768Z |
| C-060 | obsidian | research/evidencias/brain/C-060/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T14:41:49.892Z |
| C-061 | obsidian | research/evidencias/brain/C-061/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T14:41:50.041Z |
| C-062 | obsidian | research/evidencias/brain/C-062/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T14:41:50.174Z |
| C-063 | obsidian | research/evidencias/brain/C-063/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T14:41:50.310Z |
| C-064 | obsidian | research/evidencias/brain/C-064/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T14:41:50.450Z |
| C-065 | obsidian | research/evidencias/brain/C-065/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T14:41:50.590Z |
| C-066 | obsidian | research/evidencias/brain/C-066/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T14:41:50.737Z |
| C-067 | obsidian | research/evidencias/brain/C-067/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T14:41:50.879Z |
| C-068 | obsidian | research/evidencias/brain/C-068/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T14:41:51.025Z |
| C-069 | obsidian | research/evidencias/brain/C-069/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T14:41:51.163Z |
| C-070 | obsidian | research/evidencias/brain/C-070/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T14:41:51.328Z |
| C-071 | obsidian | research/evidencias/brain/C-071/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T14:41:51.457Z |
| C-072 | obsidian | research/evidencias/brain/C-072/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T14:41:51.597Z |
| C-073 | obsidian | research/evidencias/brain/C-073/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T14:41:51.742Z |
| C-090 | obsidian | research/evidencias/brain/C-090/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T14:41:51.897Z |
| C-091 | obsidian | research/evidencias/brain/C-091/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T14:41:52.042Z |
| C-100 | obsidian | research/evidencias/brain/C-100/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T14:41:52.187Z |
| C-101 | obsidian | research/evidencias/brain/C-101/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T14:41:52.331Z |
| C-105 | obsidian | research/evidencias/brain/C-105/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T14:41:52.476Z |
| R-01 | obsidian | research/evidencias/brain/R-01/retratacao.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T22:05:24.112Z |
| R-02 | obsidian | research/evidencias/brain/R-02/retratacao.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T22:05:24.241Z |
| R-03 | obsidian | research/evidencias/brain/R-03/retratacao.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T22:05:24.382Z |
| R-04 | obsidian | research/evidencias/brain/R-04/retratacao.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T22:05:24.544Z |
| R-05 | obsidian | research/evidencias/brain/R-05/retratacao.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T22:05:24.689Z |
| R-06 | obsidian | research/evidencias/brain/R-06/retratacao.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T22:05:24.818Z |
| R-07 | obsidian | research/evidencias/brain/R-07/retratacao.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T22:05:24.965Z |
| R-11 | obsidian | research/evidencias/brain/R-11/retratacao.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T22:05:25.115Z |
| R-08 | obsidian | research/evidencias/brain/R-08/retratacao.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T22:05:25.254Z |
| R-09 | obsidian | research/evidencias/brain/R-09/retratacao.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T22:05:25.386Z |
| R-10 | obsidian | research/evidencias/brain/R-10/retratacao.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T22:05:25.495Z |
| R-12 | obsidian | research/evidencias/brain/R-12/retratacao.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T22:05:25.648Z |
| R-13 | obsidian | research/evidencias/brain/R-13/retratacao.md | preparada | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | 2026-08-11T22:05:25.782Z |
| PSQ-C-021-ISOMORFISMO-CRIVO-CLIQUE | obsidian | research/linhagens/psq/PSQ-c-021-isomorfismo-crivo-clique.md | validada | obsidian/brain/pesquisas/complexidade_np_bacias_crt/C-021_isomorfismo_crivo_clique.md | db298e8951ea1927490a696db362ae51ba6a8d3b576e8135952c1ad69f58d7cf | 2026-08-11T00:00:00-03:00 |
| PSQ-COMPLEXIDADE-NP-BACIAS-CRT-RESUMO | obsidian | research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md | validada | obsidian/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md | fe498dd27f33be3caf4e1e4a2efd6d5576e0209423a290dfeef9bd894f20d789 | 2026-08-11T00:00:00-03:00 |
| PSQ-17-FATOS | obsidian | research/linhagens/psq/PSQ-17-fatos.md | validada | obsidian/brain/pesquisas/ponte_mat_cs/17_fatos.md | 3cc43c39321e417d3d94fb01d348676ec84fcc81dfd5b57b8be636c481eca3c1 | 2026-08-11T00:00:00-03:00 |
| PSQ-PONTE-MAT-CS-README | obsidian | research/linhagens/psq/PSQ-ponte-mat-cs-readme.md | validada | obsidian/brain/pesquisas/ponte_mat_cs/README.md | ef6376cadaa0bdd5dcb65dc4fcbef9b67cc2b8f08b2b07ec36bc54e9a9021dac | 2026-08-11T00:00:00-03:00 |
| PSQ-PONTE-MAT-CS-RESUMO | obsidian | research/linhagens/psq/PSQ-ponte-mat-cs-resumo.md | validada | obsidian/brain/pesquisas/ponte_mat_cs/RESUMO.md | 4a2d10944d349863e4cb3f7dba7b59c83f7dd28660738123b6861b68c18c02a1 | 2026-08-11T00:00:00-03:00 |
| PSQ-PONTE-MAT-CS-CONEXAO-CRAMER-CRT | obsidian | research/linhagens/psq/PSQ-ponte-mat-cs-conexao-cramer-crt.md | validada | obsidian/brain/pesquisas/ponte_mat_cs/conexao_cramer_crt.md | 8ebe4f4746f60f0f7f2a616a5da42230f9b20804c3f57675f5889b9db0db4282 | 2026-08-11T00:00:00-03:00 |
| PSQ-CONSERVACAO-JULIA-PRIMORIAL | obsidian | research/linhagens/psq/PSQ-conservacao-julia-primorial.md | validada | obsidian/brain/pesquisas/ponte_mat_cs/conservacao_julia_primorial.md | 0b366d23767811606bd93edebda7ef88c8f6351cac22f8cef498bd0c77a0ffeb | 2026-08-11T00:00:00-03:00 |
| PSQ-JULIA-SQUAREFREE | obsidian | research/linhagens/psq/PSQ-julia-squarefree.md | validada | obsidian/brain/pesquisas/ponte_mat_cs/julia_squarefree.md | 7c2813ea0ba367ec951e9c405b961e3d6343eaf803e1757018d2b1c23d952a74 | 2026-08-11T00:00:00-03:00 |
| PSQ-MEDIDA-ZERO | obsidian | research/linhagens/psq/PSQ-medida-zero.md | validada | obsidian/brain/pesquisas/ponte_mat_cs/medida_zero.md | 2339e90cff6360780b73e1ede4e9e2a64fda90f2f757b8f450c9bd08818123f2 | 2026-08-11T00:00:00-03:00 |
| PSQ-ANALISE-GAP-CIRCULARIDADE-COMPLETA-2026-05-15 | obsidian | research/linhagens/psq/PSQ-analise-gap-circularidade-completa-2026-05-15.md | validada | obsidian/brain/pesquisas/ponte_mat_cs/resultados/analise_gap_circularidade_completa_2026-05-15.md | 426a044999905f21ae9d65dc823383e82a7ea089984fcd3f01e057eefe6a6407 | 2026-08-11T00:00:00-03:00 |
| PSQ-DESCOBERTA-PISO-PI2-2026-05-15 | obsidian | research/linhagens/psq/PSQ-descoberta-piso-pi2-2026-05-15.md | validada | obsidian/brain/pesquisas/ponte_mat_cs/resultados/descoberta_piso_pi2_2026-05-15.md | 358a5d28e6a7a3fe9906b171e837ab92b697e9e43fdf0474deadf3487df8bf99 | 2026-08-11T00:00:00-03:00 |
| PSQ-PROVA-CONSERVACAO-UNINORM | obsidian | research/linhagens/psq/PSQ-prova-conservacao-uninorm.md | validada | obsidian/brain/pesquisas/ponte_mat_cs/resultados/prova_conservacao_uninorm.md | 11e0158e6c02123b6661b73fece82dec9af4465971604213505fdf9af89d149b | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-CRUZAMENTO | obsidian | research/linhagens/psq/PSQ-resultado-cruzamento.md | validada | obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_cruzamento.md | 05aa7b851b0d132917812a6bbb0d5b4acee4d1fc0a1ea187701d3f266c7b77a5 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-FASE1-DECOMPOSICAO | obsidian | research/linhagens/psq/PSQ-resultado-fase1-decomposicao.md | validada | obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_fase1_decomposicao.md | aae0cdd9d7978084d3a856b79e984f37b2a1a35ea16a4cf849ed07545d719d39 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-FASE3-BOUND | obsidian | research/linhagens/psq/PSQ-resultado-fase3-bound.md | validada | obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_fase3_bound.md | 658e275d34b8d40960a09bc722834921f43e85baafbf203f6dd946b7c5247417 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-FIT-ASSINTOTICO | obsidian | research/linhagens/psq/PSQ-resultado-fit-assintotico.md | validada | obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_fit_assintotico.md | 4ae2b5b07f96929ff1975a74b6590ba4c42e1d8dd422523442a49d8fc93ae0ee | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-FRENTE-C-EXPLICITA | obsidian | research/linhagens/psq/PSQ-resultado-frente-c-explicita.md | validada | obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_frente_c_explicita.md | 8c6a2c35479e1aaa15d9413c1e74f9e92e575d971c3f563fd7e3711dcabaa12d | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-PERSPECTIVAS-NOVAS | obsidian | research/linhagens/psq/PSQ-resultado-perspectivas-novas.md | validada | obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_perspectivas_novas.md | 42ecf404faaba074d48c1a5fb8388aa7df4f28beecfaf22d70cba9be097e7725 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-PNT-FITA | obsidian | research/linhagens/psq/PSQ-resultado-pnt-fita.md | validada | obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_pnt_fita.md | ef06339f5449b90ac1f1b02fdeaa24348e24db98286f649974c41a37dda28953 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-PONTE | obsidian | research/linhagens/psq/PSQ-resultado-ponte.md | validada | obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_ponte.md | 782853eed8cab5ee9f040d838d40c54f3f9a81b3ca2d5356d8ab4081795668f3 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-RODA-VS-CORRELACAO | obsidian | research/linhagens/psq/PSQ-resultado-roda-vs-correlacao.md | validada | obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_roda_vs_correlacao.md | 6030453fe9c69a2c3de0b419fb93b2b6d455e0f838865dea5fa212fc07a61f26 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-SONDA-RH | obsidian | research/linhagens/psq/PSQ-resultado-sonda-rh.md | validada | obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh.md | ee0fbe5d9744f850748f2220230bd2c3cf908bc643336619e8b01d7c3008c3a6 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-SONDA-RH-1E11 | obsidian | research/linhagens/psq/PSQ-resultado-sonda-rh-1e11.md | validada | obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_1e11.md | a5f638a553bc630713d738e244cbece40e6626b16fcd81444466066cec252a5c | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-SONDA-RH-1E18 | obsidian | research/linhagens/psq/PSQ-resultado-sonda-rh-1e18.md | validada | obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_1e18.md | 4f6282fa24baa00cf7b1337f747b6f9457cb78dfcab09fc939b807049076d2d6 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-SONDA-RH-JANELA | obsidian | research/linhagens/psq/PSQ-resultado-sonda-rh-janela.md | validada | obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_janela.md | 746576c1e5c903b69f48807260641a35d5456a909b448ab1e3afc6204f3364a7 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-SONDA-RH-STREAM | obsidian | research/linhagens/psq/PSQ-resultado-sonda-rh-stream.md | validada | obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_stream.md | e952180cbc40eef61e7151d189db45d8422b702158474dc641e6a153fa7ea9f3 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-SONDA-RH-ULTRA | obsidian | research/linhagens/psq/PSQ-resultado-sonda-rh-ultra.md | validada | obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_ultra.md | e0c3e7723d381056c2747b8fd4780e7381067cf456b9fbcd7ea3afa8583130eb | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-VALIDADOR-MASSIVO | obsidian | research/linhagens/psq/PSQ-resultado-validador-massivo.md | validada | obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_validador_massivo.md | 5d543f7d5b985e19ff83b01cce7a66ae80701c15719fe3f395d9c827b63eb3d8 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-VARIANCIA-CRT-GAP-2026-05-15 | obsidian | research/linhagens/psq/PSQ-resultado-variancia-crt-gap-2026-05-15.md | validada | obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_variancia_crt_gap_2026-05-15.md | 67d44812fce7f24696e8a003be16ee8e85fa17dcfb64f0921e936132cc11aca3 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-ZQ4-MERTENS | obsidian | research/linhagens/psq/PSQ-resultado-zq4-mertens.md | validada | obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_zq4_mertens.md | 7e73915006a8738b4c1a29d243633b341fdb75fc37d3927a5785a194728215ca | 2026-08-11T00:00:00-03:00 |
| PSQ-REVISAO-COMPLETA | obsidian | research/linhagens/psq/PSQ-revisao-completa.md | validada | obsidian/brain/pesquisas/ponte_mat_cs/revisao_completa.md | bb822e0a540fce3283736cff7e21424b62407e3c50ca1378aefb7b4ebdf3f834 | 2026-08-11T00:00:00-03:00 |
| PSQ-ROADMAP-RH | obsidian | research/linhagens/psq/PSQ-roadmap-rh.md | validada | obsidian/brain/pesquisas/ponte_mat_cs/roadmap_rh.md | 386b6655ab416f2c116cc7e9d7e25f263c84ca309001c8b64eded316768e8cd9 | 2026-08-11T00:00:00-03:00 |
| PSQ-FITA-BINARIA-OBJETO-FUNDAMENTAL-V1 | obsidian | research/linhagens/psq/PSQ-fita-binaria-objeto-fundamental-v1.md | validada | obsidian/brain/pesquisas/ponte_mat_cs/teoria/fita_binaria_objeto_fundamental_v1.md | 6a6ad3184aab0acc3c70dd353c0c63a8247bf497f602233b657a56ecd81b01e2 | 2026-08-11T00:00:00-03:00 |
| PSQ-COMPILADO-DESCOBERTAS | obsidian | research/linhagens/psq/PSQ-compilado-descobertas.md | validada | obsidian/brain/pesquisas/primos_curva_eliptica/COMPILADO_DESCOBERTAS.md | 642c80fedc9b7af5e436340db6019b832f4ba739f145d5263e0e7c689d3ac841 | 2026-08-11T00:00:00-03:00 |
| PSQ-CONSOLIDADO-FASE7-SCHOOF | obsidian | research/linhagens/psq/PSQ-consolidado-fase7-schoof.md | validada | obsidian/brain/pesquisas/primos_curva_eliptica/CONSOLIDADO_FASE7_SCHOOF.md | 55ca0a202e68e01a4f39b4919e58fced50ce7677a7782caa13df881745060767 | 2026-08-11T00:00:00-03:00 |
| PSQ-PREPRINT-SCHOOF-M2 | obsidian | research/linhagens/psq/PSQ-preprint-schoof-m2.md | validada | obsidian/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md | 1cb0139d06fa6aad65565262851fd03428db5a42f83925e00e4cd4b072a69bb6 | 2026-08-11T00:00:00-03:00 |
| PSQ-R3-MOTOR-CM-E-ZEROS-SECP256K1 | obsidian | research/linhagens/psq/PSQ-r3-motor-cm-e-zeros-secp256k1.md | validada | obsidian/brain/pesquisas/primos_curva_eliptica/R3_MOTOR_CM_E_ZEROS_SECP256K1.md | 28bdb24b8435de08052dbe91b9da9da18589f2439653a67b536edb8ba2ba2a49 | 2026-08-11T00:00:00-03:00 |
| PSQ-R3-REVIEW | obsidian | research/linhagens/psq/PSQ-r3-review.md | validada | obsidian/brain/pesquisas/primos_curva_eliptica/R3_REVIEW.md | 47ccf9ec23eb8a44a5a645fcd065a711d44ef910cc74028c1306a754dcbb48e6 | 2026-08-11T00:00:00-03:00 |
| PSQ-R3-ZEROS-LE-12528A1 | obsidian | research/linhagens/psq/PSQ-r3-zeros-le-12528a1.md | validada | obsidian/brain/pesquisas/primos_curva_eliptica/R3_ZEROS_LE_12528a1.md | fe29a7802258657a77ac93662557b84a3096d041e646c4bb4e9fa0b917e62d35 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADOS | obsidian | research/linhagens/psq/PSQ-resultados.md | validada | obsidian/brain/pesquisas/primos_curva_eliptica/RESULTADOS.md | faeb7f914b21deb82d0286245ff5ca43770c58d4e1761660a2c447b7a0665a4a | 2026-08-11T00:00:00-03:00 |
| PSQ-PRIMOS-CURVA-ELIPTICA-RESUMO | obsidian | research/linhagens/psq/PSQ-primos-curva-eliptica-resumo.md | validada | obsidian/brain/pesquisas/primos_curva_eliptica/RESUMO.md | 6fef54fa1efe7ceb9daa8eb19f396152a72f2ba6819d166b3d76308fc3a4fa88 | 2026-08-11T00:00:00-03:00 |
| PSQ-SINTESE-E-PROXIMOS-PASSOS | obsidian | research/linhagens/psq/PSQ-sintese-e-proximos-passos.md | validada | obsidian/brain/pesquisas/primos_curva_eliptica/SINTESE_E_PROXIMOS_PASSOS.md | 84c2fd9e2e2cd0a40cd9969a63ae3ca06b84d446d1b728f1ec3609e39a0efc36 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADOS-M2-EC-2026-05-14 | obsidian | research/linhagens/psq/PSQ-resultados-m2-ec-2026-05-14.md | validada | obsidian/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md | 3bcd27e773f61a61513d76a78b0ad639e151c5a6ae16daa219c0739edc8fd9c8 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADOS-M2-EC-2026-05-16 | obsidian | research/linhagens/psq/PSQ-resultados-m2-ec-2026-05-16.md | validada | obsidian/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md | 26ed0e49ac92aa1729288bbd3170e08abdc93c188f5ec87a511ca18715a4d2ae | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADOS-M2-EC-LOGDETREND-2026-05-17 | obsidian | research/linhagens/psq/PSQ-resultados-m2-ec-logdetrend-2026-05-17.md | validada | obsidian/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_2026-05-17.md | d0eaecbc0d3ef217b76c504c9edc4b7449298f9b0f2440013981a95a9eb2e3d3 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADOS-M2-EC-LOGDETREND-V2-2026-05-17 | obsidian | research/linhagens/psq/PSQ-resultados-m2-ec-logdetrend-v2-2026-05-17.md | validada | obsidian/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_v2_2026-05-17.md | a05e0051a470d48a2ed6c5e44b0b6802a0500fad8fe10caa23a03d6fe16eda1a | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADOS-NP-CM-TRANSITION-2026-05-15 | obsidian | research/linhagens/psq/PSQ-resultados-np-cm-transition-2026-05-15.md | validada | obsidian/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md | 39a031f72f649c7a8d992218ab21f67f3b10d08b077c78e4b2bb58a78f553390 | 2026-08-11T00:00:00-03:00 |
| PSQ-ZEROS-LE-HIPOTESE | obsidian | research/linhagens/psq/PSQ-zeros-le-hipotese.md | validada | obsidian/brain/pesquisas/primos_curva_eliptica/zeros_LE_hipotese.md | 3cc961fec1f8b28d1fa5a10b15bbdce0fa2c7ff5b715f30b5bf30beee4cfed0d | 2026-08-11T00:00:00-03:00 |
| PSQ-18-COBERTURA-MODULAR | obsidian | research/linhagens/psq/PSQ-18-cobertura-modular.md | validada | obsidian/brain/pesquisas/primos_gaps/18_cobertura_modular.md | 80ee209d50a9df540e050a7b7db25ce1cd109ca07521571a2d19a9c75d5bc6fb | 2026-08-11T00:00:00-03:00 |
| PSQ-BACIAS-COMPOSTAS-INDUZIDAS-POR-CRT | obsidian | research/linhagens/psq/PSQ-bacias-compostas-induzidas-por-crt.md | validada | obsidian/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md | 23e2fc7e02fe2197d5d0a0109b5dbdb03339aa484dee23129947206b666b2336 | 2026-08-11T00:00:00-03:00 |
| PSQ-PRIMOS-GAPS-RESUMO | obsidian | research/linhagens/psq/PSQ-primos-gaps-resumo.md | validada | obsidian/brain/pesquisas/primos_gaps/RESUMO.md | 587bb66fe93ba780fc6ebce3ac48f44487867f49763a99bd43c983136a1bf53e | 2026-08-11T00:00:00-03:00 |
| PSQ-PRIMOS-GAPS-CONEXAO-CRAMER-CRT | obsidian | research/linhagens/psq/PSQ-primos-gaps-conexao-cramer-crt.md | validada | obsidian/brain/pesquisas/primos_gaps/conexao_cramer_crt.md | bf77b9593619e4d02683a5f8087c19b088bd7c5ec867b668b008cbc916d48afd | 2026-08-11T00:00:00-03:00 |
| PSQ-LOG-PESQUISA | obsidian | research/linhagens/psq/PSQ-log-pesquisa.md | validada | obsidian/brain/pesquisas/teoria_rh/LOG_PESQUISA.md | f762d212eb0ad8cb1f6f069b15504d364b52a4736e28f530af2ffee48fc30e37 | 2026-08-11T00:00:00-03:00 |
| PSQ-TEORIA-RH-RESUMO | obsidian | research/linhagens/psq/PSQ-teoria-rh-resumo.md | validada | obsidian/brain/pesquisas/teoria_rh/RESUMO.md | 4254576d7225857d0f4533ef8e403c8680cf88cf91632bfd76dc89a842cbb7f5 | 2026-08-11T00:00:00-03:00 |
| PSQ-APLICACOES-ELEVACAO-FRACCIONAL | obsidian | research/linhagens/psq/PSQ-aplicacoes-elevacao-fraccional.md | validada | obsidian/brain/pesquisas/teoria_rh/aplicacoes_elevacao_fraccional.md | 7bb15f1ea6b18d5c57bfa64db36e84fd7ebf29e0cc22194a0a05ca452a35d498 | 2026-08-11T00:00:00-03:00 |
| PSQ-ARTIGO-FINAL-PRIMORIAL-DILATION | obsidian | research/linhagens/psq/PSQ-artigo-final-primorial-dilation.md | validada | obsidian/brain/pesquisas/teoria_rh/artigo_final_primorial_dilation.md | c56f85112d0464ff9459ad18da35da5118e254485bbc476cae33a44b0bc7bbc9 | 2026-08-11T00:00:00-03:00 |
| PSQ-COMPILADO-RESULTADOS-TEORIA-RH-2026-05-15 | obsidian | research/linhagens/psq/PSQ-compilado-resultados-teoria-rh-2026-05-15.md | validada | obsidian/brain/pesquisas/teoria_rh/compilado_resultados_teoria_rh_2026-05-15.md | c13bf897bd0dacb0c77fc7b7ba13489cc64cdb9bbb50554a39263ce46ed2f5ca | 2026-08-11T00:00:00-03:00 |
| PSQ-CONEXAO-ZETA2-ELEVACAO | obsidian | research/linhagens/psq/PSQ-conexao-zeta2-elevacao.md | validada | obsidian/brain/pesquisas/teoria_rh/conexao_zeta2_elevacao.md | 1c6133afd363e55ba8bc2f92cb9d932e1ae11832cca938a46353f3f4745a91a9 | 2026-08-11T00:00:00-03:00 |
| PSQ-ELEVACAO-FRACCIONAL-SELBERG | obsidian | research/linhagens/psq/PSQ-elevacao-fraccional-selberg.md | validada | obsidian/brain/pesquisas/teoria_rh/elevacao_fraccional_selberg.md | f6f67def82fd64475ab00222fe6972096b6442b19bdd6418cff9aa8edbc83e35 | 2026-08-11T00:00:00-03:00 |
| PSQ-PROVA-CK-OK | obsidian | research/linhagens/psq/PSQ-prova-ck-ok.md | validada | obsidian/brain/pesquisas/teoria_rh/prova_Ck_Ok.md | d483311883ff8517e5be98e1f53c81362b6fdb208e82263e5f26568cf3df6bff | 2026-08-11T00:00:00-03:00 |
| PSQ-RH-C-K-SERIE | obsidian | research/linhagens/psq/PSQ-rh-c-k-serie.md | validada | obsidian/brain/pesquisas/teoria_rh/rh_C_k_serie.md | e0b649aca83dd8d091864584680bd31e310d63dfef9509eac8e9ce10f97254cf | 2026-08-11T00:00:00-03:00 |
| PSQ-RH-CONSTANTE-DEBRUIJN-NEWMAN | obsidian | research/linhagens/psq/PSQ-rh-constante-debruijn-newman.md | validada | obsidian/brain/pesquisas/teoria_rh/rh_constante_debruijn_newman.md | 0054ac8bb0198b50c76d306732f6304ab1e0b65a427b4f1265012e3582fd71be | 2026-08-11T00:00:00-03:00 |
| PSQ-RH-ELEVACAO-FRACCIONAL-FASES | obsidian | research/linhagens/psq/PSQ-rh-elevacao-fraccional-fases.md | validada | obsidian/brain/pesquisas/teoria_rh/rh_elevacao_fraccional_fases.md | 40584140b5c3327e3f1f0ab3c87b6de192888407ada8f3989d787cbbb458b506 | 2026-08-11T00:00:00-03:00 |
| PSQ-RH-LARGE-SIEVE-TENSORIAL | obsidian | research/linhagens/psq/PSQ-rh-large-sieve-tensorial.md | validada | obsidian/brain/pesquisas/teoria_rh/rh_large_sieve_tensorial.md | 7f70c7c58c4410e179196c93a05639a9ea8c66ae2063b3c9e744e4b6a0f35f87 | 2026-08-11T00:00:00-03:00 |
| PSQ-RH-PONTO-CRITICO-FORMAL | obsidian | research/linhagens/psq/PSQ-rh-ponto-critico-formal.md | validada | obsidian/brain/pesquisas/teoria_rh/rh_ponto_critico_formal.md | 1e2162414dbab540d1fd980880699afeb9d972ea1ff52b193a902e612ce3ec5f | 2026-08-11T00:00:00-03:00 |
| PSQ-RH-QUANTUM-PRIMORIAL-CIRCUIT | obsidian | research/linhagens/psq/PSQ-rh-quantum-primorial-circuit.md | validada | obsidian/brain/pesquisas/teoria_rh/rh_quantum_primorial_circuit.md | a2f6137033455adcff0be3fbb76979e3fcd09df97f4790e895ed332c0084c492 | 2026-08-11T00:00:00-03:00 |
| PSQ-RH-TERMOMETRO-ESPECTRAL | obsidian | research/linhagens/psq/PSQ-rh-termometro-espectral.md | validada | obsidian/brain/pesquisas/teoria_rh/rh_termometro_espectral.md | 09fc51ac24d54c458622c67b5379a637d38fa45a3d43f90462575ffa428ee823 | 2026-08-11T00:00:00-03:00 |
| PSQ-RH-TRACE-SELBERG-OPERADOR | obsidian | research/linhagens/psq/PSQ-rh-trace-selberg-operador.md | validada | obsidian/brain/pesquisas/teoria_rh/rh_trace_selberg_operador.md | cba590684803091a3f9b3a333b136481a715d5ad478f6fe7c29aa030fb3daf75 | 2026-08-11T00:00:00-03:00 |
| PSQ-RH-VALORES-SUPERIORES-ZETA | obsidian | research/linhagens/psq/PSQ-rh-valores-superiores-zeta.md | validada | obsidian/brain/pesquisas/teoria_rh/rh_valores_superiores_zeta.md | 3925b20f788ab29e5bff975fc3e28b5a97868f8fd9eb40d4e803f081d5593aa4 | 2026-08-11T00:00:00-03:00 |
| PSQ-SPRINT1-RESULTADOS-VERIFICACAO | obsidian | research/linhagens/psq/PSQ-sprint1-resultados-verificacao.md | validada | obsidian/brain/pesquisas/teoria_rh/sprint1_resultados_verificacao.md | 657f54fde6dc91e7a6e4391b8999accf5add239e44bf191d4b001d8e921d8585 | 2026-08-11T00:00:00-03:00 |
| PSQ-TEORIA-FORTE-ELEVACAO-FRACCIONAL | obsidian | research/linhagens/psq/PSQ-teoria-forte-elevacao-fraccional.md | validada | obsidian/brain/pesquisas/teoria_rh/teoria_forte_elevacao_fraccional.md | f8ce18a66b3ca10c20d9b6cf4eae98e3904a77ecec9626e20b46e739999c59d5 | 2026-08-11T00:00:00-03:00 |
| PSQ-UNIFORMIDADE-ELLIOTT-HALBERSTAM | obsidian | research/linhagens/psq/PSQ-uniformidade-elliott-halberstam.md | validada | obsidian/brain/pesquisas/teoria_rh/uniformidade_elliott_halberstam.md | 7a987a0eb5429886a7072563f822a0a2b4f29ba0ccc7213ead75fd0be680276e | 2026-08-11T00:00:00-03:00 |
| PSQ-UNIFORMIDADE-TENSORIAL-VAUGHAN-README | obsidian | research/linhagens/psq/PSQ-uniformidade-tensorial-vaughan-readme.md | validada | obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/README.md | a5eafb0f1509a3b22996a81b9d36c3c4fd1620be7c6e5083250ff5d4247dd3a6 | 2026-08-11T00:00:00-03:00 |
| PSQ-UNIFORMIDADE-TENSORIAL-VAUGHAN-RESUMO | obsidian | research/linhagens/psq/PSQ-uniformidade-tensorial-vaughan-resumo.md | validada | obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/RESUMO.md | a8ddd85e8a7f0a1a279a23fb5f7f95f15c2336f2ee4000d99aa3f33666f06dcb | 2026-08-11T00:00:00-03:00 |
| PSQ-PROVA-QUARTO-MOMENTO-2026-05-14 | obsidian | research/linhagens/psq/PSQ-prova-quarto-momento-2026-05-14.md | validada | obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/prova_quarto_momento_2026-05-14.md | 1810d46bed122b53fb5d481234eba3989aa1d8800eeb51f2410a1d2dd181ca15 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-4-CAMINHOS-PROVA-CK | obsidian | research/linhagens/psq/PSQ-resultado-4-caminhos-prova-ck.md | validada | obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_4_caminhos_prova_Ck.md | 4f7a5f6c59936ddb9d96ad2b93796ec6392da1ffbd9e239d155f9c62e4207d19 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-CLT-GAUSSIANIDADE | obsidian | research/linhagens/psq/PSQ-resultado-clt-gaussianidade.md | validada | obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_CLT_gaussianidade.md | 93ca24a73059840c6917f8ed39c6e94740b8c46fb4124ad84ece42b885258824 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-CAMINHO-HIBRIDO | obsidian | research/linhagens/psq/PSQ-resultado-caminho-hibrido.md | validada | obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_caminho_hibrido.md | 583fd9c169a130fe3de200cb37c2ba745a160623c4a02bad474dca18548f800f | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-CANCELAMENTO-FULL-DFT | obsidian | research/linhagens/psq/PSQ-resultado-cancelamento-full-dft.md | validada | obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_cancelamento_full_dft.md | 0654439eaf15fc610ccdeb377786091730fbc0b00a556e3926eda7fbd0d60b2a | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-CK-K11-ESTABILIDADE | obsidian | research/linhagens/psq/PSQ-resultado-ck-k11-estabilidade.md | validada | obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_ck_k11_estabilidade.md | 3ae0f925b268a3fe93f260419198b1ec78c91666157fdf91126c6eb658180590 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-CONEXAO-TEORIA | obsidian | research/linhagens/psq/PSQ-resultado-conexao-teoria.md | validada | obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_conexao_teoria.md | f357ee20c5e4ef92ecabf01db9b982c328f188fe0d10c6b7d3b769e588b2658c | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-DISTRIBUICAO-EXPONENCIAL | obsidian | research/linhagens/psq/PSQ-resultado-distribuicao-exponencial.md | validada | obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_distribuicao_exponencial.md | e8a370654b9bfd0680914a65035998fe9b37d6bb77704f0a0e63df77169515e3 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-INTERFERENCIA-DESTRUTIVA | obsidian | research/linhagens/psq/PSQ-resultado-interferencia-destrutiva.md | validada | obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_interferencia_destrutiva.md | 1aa991db173b6cae1d6ec7e2a054d8c28ed8a752c477f9e675d92151a9504ef8 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-LARGE-SIEVE-GRANVILLE | obsidian | research/linhagens/psq/PSQ-resultado-large-sieve-granville.md | validada | obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_large_sieve_granville.md | 58b6944b3e2c543b0855587f9312685db8ba971d1cb0097348a799952d239099 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-PROVA-RHO-NEGATIVO | obsidian | research/linhagens/psq/PSQ-resultado-prova-rho-negativo.md | validada | obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_prova_rho_negativo.md | a24398c441f8e8faa4b482345659b3a6df7fad276fb828101b5ae9c1af389b64 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-QUARTO-MOMENTO-CLT | obsidian | research/linhagens/psq/PSQ-resultado-quarto-momento-clt.md | validada | obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_quarto_momento_CLT.md | fffd6ff921420ceb4b426764951e1459f46578afdc1fef0f1b28e42d1784db17 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-SOMAS-CARACTERES-CK | obsidian | research/linhagens/psq/PSQ-resultado-somas-caracteres-ck.md | validada | obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_somas_caracteres_ck.md | 326079aa41853806a366173af669594cd037224bf3c2ae0aa0cdebdedcd63cdf | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-VAUGHAN-DECOMP | obsidian | research/linhagens/psq/PSQ-resultado-vaughan-decomp.md | validada | obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_vaughan_decomp.md | 5b2273aba1fd8c4a67930295c938fcf79dd1b3746244f4e9b2e1d0e9b0cc899c | 2026-08-11T00:00:00-03:00 |
| PSQ-PROVA-RHO-NEGATIVO | obsidian | research/linhagens/psq/PSQ-prova-rho-negativo.md | validada | obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/teoria/prova_rho_negativo.md | e1f572d86d64817219b46863f688c84cace6d1d94905609af04fffb89fd87472 | 2026-08-11T00:00:00-03:00 |
| PSQ-TEOREMA-CANCELAMENTO-CRUZADO | obsidian | research/linhagens/psq/PSQ-teorema-cancelamento-cruzado.md | validada | obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/teoria/teorema_cancelamento_cruzado.md | f3622c8203ce9935593ff2c68ab5a3b0ef3c1f0a40cf1f6a6f77bbf994929c09 | 2026-08-11T00:00:00-03:00 |
| SHD-ORGANIZACAO-TEORIAS-V2 | obsidian | research/linhagens/shd/SHD-organizacao-teorias-v2.md | validada | obsidian/brain/shared/teorias/organizacao_teorias_v2.md | ecbe84677406e64b4d5d59c2648aa484eab16b24a422b108f4050cd2f9c34c34 | 2026-08-11T00:00:00-03:00 |
| SHD-RESUMO | obsidian | research/linhagens/shd/SHD-resumo.md | validada | obsidian/brain/shared/teorias/RESUMO.md | ea6afe1273c7e44dc98b5dd47ed2b31c0863239549794d90a80956a08812e02a | 2026-08-11T00:00:00-03:00 |
| SHD-CONTRIBUICOES-ORIGINAIS-V1 | obsidian | research/linhagens/shd/SHD-contribuicoes-originais-v1.md | validada | obsidian/brain/shared/teorias/contribuicoes_originais_v1.md | fefd8dadbd8ac7ced3a32ada2dbad07cb392ce8606b57418dd9d9cae6255c0ab | 2026-08-11T00:00:00-03:00 |
| SHD-COMPILACAO-TODOS-ACHADOS | obsidian | research/linhagens/shd/SHD-compilacao-todos-achados.md | validada | obsidian/brain/shared/teorias/compilacao_todos_achados.md | ae138d760e089090180d6b6ae54042b1556ed6f5f06569511065c2e2245720f1 | 2026-08-11T00:00:00-03:00 |
| SHD-ALGORITMO-GERACAO-LINEAR-PRIMOS | obsidian | research/linhagens/shd/SHD-algoritmo-geracao-linear-primos.md | validada | obsidian/brain/shared/teorias/algoritmo_geracao_linear_primos.md | 40e3e43188ca6d98c129f4ec97b40a3722195d30c73c36c8167e3b377d1d9503 | 2026-08-11T00:00:00-03:00 |
| SHD-ALGORITMO-SEM-DIVISAO | obsidian | research/linhagens/shd/SHD-algoritmo-sem-divisao.md | validada | obsidian/brain/shared/teorias/algoritmo_sem_divisao.md | 5c794a6a88ef326457388c17cbb15883b3cca73db57ada4d2733c319d7009029 | 2026-08-11T00:00:00-03:00 |
| SHD-ARVORE-GENEALOGICA-11 | obsidian | research/linhagens/shd/SHD-arvore-genealogica-11.md | validada | obsidian/brain/shared/teorias/arvore_genealogica_11.md | 18f0904501ded07c8a2e3231d3649297d6fe169a3c57880d3885fe8f61cac029 | 2026-08-11T00:00:00-03:00 |
| SHD-BINOMIO-PRIMORIAL | obsidian | research/linhagens/shd/SHD-binomio-primorial.md | validada | obsidian/brain/shared/teorias/binomio_primorial.md | 01ddf55b838d9068686b0da6b9b2199fce90e3bd8965c8178a847490e30df9a5 | 2026-08-11T00:00:00-03:00 |
| SHD-DOMINIOS-PRIMORIAIS-V2 | obsidian | research/linhagens/shd/SHD-dominios-primoriais-v2.md | validada | obsidian/brain/shared/teorias/dominios_primoriais_v2.md | 5fa7c076068f29a81667a35efba11144edeb14dd8739a7b828729769c3e9d10e | 2026-08-11T00:00:00-03:00 |
| SHD-DNA-PRIMORIAL-TABELA4-V2 | obsidian | research/linhagens/shd/SHD-dna-primorial-tabela4-v2.md | validada | obsidian/brain/shared/teorias/dna_primorial_tabela4_v2.md | c5bde4a0ab60a6229d92229740beb4e089209fb228f28aac77cae7b049236931 | 2026-08-11T00:00:00-03:00 |
| SHD-SERIE-GEOMETRICA-PRIMORIAL-V3 | obsidian | research/linhagens/shd/SHD-serie-geometrica-primorial-v3.md | validada | obsidian/brain/shared/teorias/serie_geometrica_primorial_v3.md | 1778b94a2c91630f4e776b2c5f6d12f63099af0737bb9242f7af4ad5a9bceaf5 | 2026-08-11T00:00:00-03:00 |
| SHD-FITA-BINARIA-OBJETO-FUNDAMENTAL-V1 | obsidian | research/linhagens/shd/SHD-fita-binaria-objeto-fundamental-v1.md | validada | obsidian/brain/shared/teorias/fita_binaria_objeto_fundamental_v1.md | 6a6ad3184aab0acc3c70dd353c0c63a8247bf497f602233b657a56ecd81b01e2 | 2026-08-11T00:00:00-03:00 |
| SHD-DUALIDADE-INTEIROS-PRIMOS | obsidian | research/linhagens/shd/SHD-dualidade-inteiros-primos.md | validada | obsidian/brain/shared/teorias/dualidade_inteiros_primos.md | 714ade3537e17f9b44f0301e0b1fa1d66acdeb7db45e98c032e9c9ed6c1cbfbe | 2026-08-11T00:00:00-03:00 |
| SHD-DUAS-FORCAS-PADRAO-N | obsidian | research/linhagens/shd/SHD-duas-forcas-padrao-n.md | validada | obsidian/brain/shared/teorias/duas_forcas_padrao_N.md | 9c68134c125b3ed2cbcc9292e14dee284fd23a0600a86002475b28ebdb462da5 | 2026-08-11T00:00:00-03:00 |
| SHD-EXTRAPOLACOES-RESULTADOS | obsidian | research/linhagens/shd/SHD-extrapolacoes-resultados.md | validada | obsidian/brain/shared/teorias/extrapolacoes_resultados.md | 69f8259501e0f95f6b0fa48a96fc348d3856fde88ff3631450efa70e1e788de5 | 2026-08-11T00:00:00-03:00 |
| SHD-FATORACAO-SISTEMA-BOOLEANO-GF2 | obsidian | research/linhagens/shd/SHD-fatoracao-sistema-booleano-gf2.md | validada | obsidian/brain/shared/teorias/fatoracao_sistema_booleano_gf2.md | 0b6a725f95a1e0e26ca4ee0082db570172c2514760abcda4ccbf2d1c15e62688 | 2026-08-11T00:00:00-03:00 |
| SHD-FORMULA-CONEXAO-PRIMOS | obsidian | research/linhagens/shd/SHD-formula-conexao-primos.md | validada | obsidian/brain/shared/teorias/formula_conexao_primos.md | b0aaeea76141d2a96add08fc45602d8d41477e5316191cfdf6a7df60931a6c8c | 2026-08-11T00:00:00-03:00 |
| SHD-FORMULA-PARA-PRIMOS | obsidian | research/linhagens/shd/SHD-formula-para-primos.md | validada | obsidian/brain/shared/teorias/formula_para_primos.md | 4f0dd513187421f39fcde6524dc0eb2d3c79e22bc0bff69adbe9c682caf5cdd6 | 2026-08-11T00:00:00-03:00 |
| SHD-FORMULAS-BASES-PRIMORIAIS | obsidian | research/linhagens/shd/SHD-formulas-bases-primoriais.md | validada | obsidian/brain/shared/teorias/formulas_bases_primoriais.md | 64f4cf3342ee512cebc8d774cbe7e572105a11f2fe3dd7f188c6bec3a4fa9c82 | 2026-08-11T00:00:00-03:00 |
| SHD-IMPLICACOES-TEORIA-PRIMOS | obsidian | research/linhagens/shd/SHD-implicacoes-teoria-primos.md | validada | obsidian/brain/shared/teorias/implicacoes_teoria_primos.md | 91b166ce846fb0b60c9cb674698122f34ff0113b164aa0831d557eb02098c9dc | 2026-08-11T00:00:00-03:00 |
| SHD-LEGENDRE-ANOMALY | obsidian | research/linhagens/shd/SHD-legendre-anomaly.md | validada | obsidian/brain/shared/teorias/legendre_anomaly.md | e91877bc3312243c326323730b5eb0441bb7ae901f6c1a7efc8be0cd1a7bcc57 | 2026-08-11T00:00:00-03:00 |
| SHD-LICOES-GNFS-MATRIOSKA | obsidian | research/linhagens/shd/SHD-licoes-gnfs-matrioska.md | validada | obsidian/brain/shared/teorias/licoes_gnfs_matrioska.md | a2744bad540264904d09240a313f50701bd05f0f47209e92a48793c93e0ddac5 | 2026-08-11T00:00:00-03:00 |
| SHD-PREDICAO-SPF-CRT | obsidian | research/linhagens/shd/SHD-predicao-spf-crt.md | validada | obsidian/brain/shared/teorias/predicao_spf_crt.md | f377f5b05288850ed808c18a3cdf827d43598990f91c204781bf2730834f0ae7 | 2026-08-11T00:00:00-03:00 |
| SHD-QUADRADOS-PRIMORIAL | obsidian | research/linhagens/shd/SHD-quadrados-primorial.md | validada | obsidian/brain/shared/teorias/quadrados_primorial.md | a8b9bd657359df02fa68966306285ab4e12c6c0700bf036bd34c492613b2c398 | 2026-08-11T00:00:00-03:00 |
| SHD-SISTEMA-COORDENADAS-PRIMORIAL | obsidian | research/linhagens/shd/SHD-sistema-coordenadas-primorial.md | validada | obsidian/brain/shared/teorias/sistema_coordenadas_primorial.md | c3223bf3dbac32f212ab717fff77ee7e6347fd8a09713335bac7e6cd1a8f8723 | 2026-08-11T00:00:00-03:00 |
| SHD-SPOKE-BIT-ORIGINAL | obsidian | research/linhagens/shd/SHD-spoke-bit-original.md | validada | obsidian/brain/shared/teorias/spoke_bit_original.md | b299a03fc8d9655b03879f33c9ccadc33effeced2e441496f1d15a978c9084b3 | 2026-08-11T00:00:00-03:00 |
| SHD-VALIDACAO-PRIMORIAL-FOURIER | obsidian | research/linhagens/shd/SHD-validacao-primorial-fourier.md | validada | obsidian/brain/shared/teorias/validacao_primorial_fourier.md | 21b520e5383ffaca5de14f4218be0c96d475f24da7256f0133bbbb011c99bc40 | 2026-08-11T00:00:00-03:00 |
| SHD-VERIFICACOES-ZETA-COMPLETAS | obsidian | research/linhagens/shd/SHD-verificacoes-zeta-completas.md | validada | obsidian/brain/shared/teorias/verificacoes_zeta_completas.md | 64f25e8d01e094c3fc29f38d11a2c6a72441635a272ba1028e42a9c8a23d8026 | 2026-08-11T00:00:00-03:00 |
| SHD-BASE-DE-TUDO-HARMONICA-PRIMOS | obsidian | research/linhagens/shd/SHD-base-de-tudo-harmonica-primos.md | validada | obsidian/brain/shared/teorias/legado/fundamentos/base_de_tudo_harmonica_primos.md | bfd97496a219c9b69ebc0dafc9c2fe5820682bff9d6e301f2e1f02a8869abbcf | 2026-08-11T00:00:00-03:00 |
| SHD-ODOMETRO-SEGMENTADO | obsidian | research/linhagens/shd/SHD-odometro-segmentado.md | validada | obsidian/brain/shared/algoritmos/odometro_segmentado.md | 78a3e13b43078436074955716d88b6a57285d6777ce661b682257f460eaccf6e | 2026-08-11T00:00:00-03:00 |
| SHD-DIAGNOSTICO-CASCATA | obsidian | research/linhagens/shd/SHD-diagnostico-cascata.md | validada | obsidian/brain/shared/algoritmos/em_validacao_2/diagnostico_cascata.md | c80e583ccd28e63d56b73e7f5d2c75a8d5a2ae3387ae7752dfbc71ccf6402681 | 2026-08-11T00:00:00-03:00 |
| SHD-AVALANCHE-ANALITICA-EXPLICACAO | obsidian | research/linhagens/shd/SHD-avalanche-analitica-explicacao.md | validada | obsidian/brain/shared/algoritmos/em_validacao_3/avalanche_analitica_explicacao.md | f5efefb2715fce512e86559346eb4f4d065398b27488ff56872b181e1d41b198 | 2026-08-11T00:00:00-03:00 |
| SHD-A004080-NUMEROS-HARMONICOS | obsidian | research/linhagens/shd/SHD-a004080-numeros-harmonicos.md | validada | obsidian/brain/shared/referencias/A004080_numeros_harmonicos.md | 32f745e0460ed50e75ed6d858bc892ad64375d34307f4cd39c6df102666b1192 | 2026-08-11T00:00:00-03:00 |
| SHD-FATORACAO-HIBRIDA-CRT-VS-SIEVE | obsidian | research/linhagens/shd/SHD-fatoracao-hibrida-crt-vs-sieve.md | validada | obsidian/brain/shared/referencias/fatoracao_hibrida_crt_vs_sieve.md | 5d3fef5711b748d4451613fcda0149bcc0ffc13f9ca0c587a9d3f12b4c41ae7a | 2026-08-11T00:00:00-03:00 |
| SHD-REFERENCIAS | obsidian | research/linhagens/shd/SHD-referencias.md | validada | obsidian/brain/shared/referencias/referencias.md | 64ed2a4fb093c442a59825aa4f0d48b8d281f749e84ae1ec336a7ebb30691e53 | 2026-08-11T00:00:00-03:00 |
| PRP-PROPOSTAS-P-016-RETRATACAO-C7-GATE-TAUTOLOGIA-PROPOSTA | obsidian | research/linhagens/prp/PRP-propostas-p-016-retratacao-c7-gate-tautologia-proposta.md | validada | obsidian/brain/propostas/P-016_retratacao_c7_gate_tautologia/PROPOSTA.md | eabcb3612234aea549c3ab8f9220557b55fab31d59344d2c9fdde706189f32b9 | 2026-08-11T00:00:00-03:00 |
| PRP-PROPOSTAS-P-017-RETRATACAO-PREPRINT-COORDENADAS-PRIMORIAIS-PROPOSTA | obsidian | research/linhagens/prp/PRP-propostas-p-017-retratacao-preprint-coordenadas-primoriais-proposta.md | validada | obsidian/brain/propostas/P-017_retratacao_preprint_coordenadas_primoriais/PROPOSTA.md | 5a55516495610475b64d01d4ad5257d167111c508feec13ad9ce8fb6c6b647f0 | 2026-08-11T00:00:00-03:00 |
| PRP-PROPOSTAS-P-018-HIGIENE-RETROATIVA-R05-R06-PROPOSTA | obsidian | research/linhagens/prp/PRP-propostas-p-018-higiene-retroativa-r05-r06-proposta.md | validada | obsidian/brain/propostas/P-018_higiene_retroativa_R05_R06/PROPOSTA.md | a81b626ebeddec471fad0bc812d9f08b089f384d56affee66544e304906dcae7 | 2026-08-11T00:00:00-03:00 |
| PRP-RELATORIO-FINAL | obsidian | research/linhagens/prp/PRP-relatorio-final.md | validada | obsidian/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/RELATORIO_FINAL.md | 6f7e2c27b47d8e3918b22376cac33ad16d5dcac7d2cc1c33f767e6b6225fc2e3 | 2026-08-11T00:00:00-03:00 |
| PRP-V58-MOTOR-COMPLETO | obsidian | research/linhagens/prp/PRP-v58-motor-completo.md | validada | obsidian/brain/propostas_arquivadas/P-004_motor_v58_estado_atual/V58_MOTOR_COMPLETO.md | 68a0e3602290f135a08fa3c254a246061ffd21c79475d1f99cdb620441538855 | 2026-08-11T00:00:00-03:00 |
| PRP-V58-VALIDATION-REPORT | obsidian | research/linhagens/prp/PRP-v58-validation-report.md | validada | obsidian/brain/propostas_arquivadas/P-004_motor_v58_estado_atual/v58_validation_report.md | d12115fb73f4af0f76f960221d9e8dec0501baa357eb1a85c6a506ba3736a319 | 2026-08-11T00:00:00-03:00 |
| PRP-PROPOSTA-PROVA | obsidian | research/linhagens/prp/PRP-proposta-prova.md | validada | obsidian/brain/propostas_arquivadas/P-006_generalizacao_espectral_gauss/PROPOSTA_PROVA.md | b679a47d949d6fbcaf670b77b8152c20d30f7945163bdafd9c010cf2c1143d2f | 2026-08-11T00:00:00-03:00 |
| PRP-PROPOSTAS-ARQUIVADAS-P-008-DENSIDADE-NULA-MULTIDIMENSIONAL-PROPOSTA | obsidian | research/linhagens/prp/PRP-propostas-arquivadas-p-008-densidade-nula-multidimensional-proposta.md | validada | obsidian/brain/propostas_arquivadas/P-008_densidade_nula_multidimensional/PROPOSTA.md | be2232d9a9a42cfd7574d742f0536d4188d6842b5d7c6ee327746d8c0c359e5f | 2026-08-11T00:00:00-03:00 |
| PRP-PROPOSTAS-ARQUIVADAS-P-009-HECKE-EISENSTEIN-M2-SCALE10-PROPOSTA | obsidian | research/linhagens/prp/PRP-propostas-arquivadas-p-009-hecke-eisenstein-m2-scale10-proposta.md | validada | obsidian/brain/propostas_arquivadas/P-009_hecke_eisenstein_m2_scale10/PROPOSTA.md | 2931559a0023d787d58e9b9e130eda5d656472912fcf87c3989a715cc5d40b5d | 2026-08-11T00:00:00-03:00 |
| PRP-PROPOSTAS-ARQUIVADAS-P-012-KUMMER-CARRIES-FATORACAO-BIPARTIDA-PROPOSTA | obsidian | research/linhagens/prp/PRP-propostas-arquivadas-p-012-kummer-carries-fatoracao-bipartida-proposta.md | validada | obsidian/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/PROPOSTA.md | 3c27edfa8cd1d5ed4cb628a2b12d5ce7a27aee0e461b3e533927dbe93434e13b | 2026-08-11T00:00:00-03:00 |
| PRP-PROPOSTAS-ARQUIVADAS-P-014-PONTE-BTT-CIRCULARIDADE-PROPOSTA | obsidian | research/linhagens/prp/PRP-propostas-arquivadas-p-014-ponte-btt-circularidade-proposta.md | validada | obsidian/brain/propostas_arquivadas/P-014_ponte_btt_circularidade/PROPOSTA.md | 1e21583d08e64079bb4651f025525d873039e70bf115a0e9c793ef4c7e979e20 | 2026-08-11T00:00:00-03:00 |
| PRP-PROPOSTAS-ARQUIVADAS-P-015-CORRECAO-C044-GAMMA-NICOLAS-PROPOSTA | obsidian | research/linhagens/prp/PRP-propostas-arquivadas-p-015-correcao-c044-gamma-nicolas-proposta.md | validada | obsidian/brain/propostas_arquivadas/P-015_correcao_C044_gamma_nicolas/PROPOSTA.md | a57a5a6174ac6d0c7a4885b37fc6c55cad8812c0b69e146c2db2a3919c8a0392 | 2026-08-11T00:00:00-03:00 |
| CCL-DOMINIO-FATORIAL-BETA | obsidian | research/linhagens/ccl/CCL-dominio-fatorial-beta.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/00_taxonomia/dominio_fatorial_beta.md | 7e87094cc83bbd70e7eb60cdc289616c39f64961a3c3277e88291b48506725f9 | 2026-08-11T00:00:00-03:00 |
| CCL-TAXONOMIA-PRIMALIDADE-COMPOSICAO-V1 | obsidian | research/linhagens/ccl/CCL-taxonomia-primalidade-composicao-v1.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/00_taxonomia/taxonomia_primalidade_composicao_v1.md | c47dc76ae3715d6c89117be16f03abe1cd94fa2a964cd169eaa7aa1fc14f7065 | 2026-08-11T00:00:00-03:00 |
| CCL-REANALISE-ELEVACOES-DOMINIOS-ZETA-V1 | obsidian | research/linhagens/ccl/CCL-reanalise-elevacoes-dominios-zeta-v1.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/10_elevacoes_zeta/reanalise_elevacoes_dominios_zeta_v1.md | 2a53ae9e2c3a5cfd08e9b4acedc1e0378ec9996b4651436ecaf6778186f68457 | 2026-08-11T00:00:00-03:00 |
| CCL-REAVALIACAO-ZETA3-M2310-FUNDO-SQUAREFREE-V1 | obsidian | research/linhagens/ccl/CCL-reavaliacao-zeta3-m2310-fundo-squarefree-v1.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/10_elevacoes_zeta/reavaliacao_zeta3_m2310_fundo_squarefree_v1.md | 483f34849b9f631690e9db2f0a4b79de56ecf749a3f8289edf02a79cc26aa23d | 2026-08-11T00:00:00-03:00 |
| CCL-TOPO-CUBICO-ZETA3-V1 | obsidian | research/linhagens/ccl/CCL-topo-cubico-zeta3-v1.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/10_elevacoes_zeta/topo_cubico_zeta3_v1.md | 6a73bf4b6458a25f1031ca98f55cc29670fa20b20f68e5f637e890c6003878bc | 2026-08-11T00:00:00-03:00 |
| CCL-AJUSTE-SUPORTE-ADAPTATIVO-ZETA3-V1 | obsidian | research/linhagens/ccl/CCL-ajuste-suporte-adaptativo-zeta3-v1.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/20_comparativos_validacoes/ajuste_suporte_adaptativo_zeta3_v1.md | 9af44de1cb5bc5751d02146a3230b4d5c35140ee32a8109f6fc8a9260395640d | 2026-08-11T00:00:00-03:00 |
| CCL-COMPARATIVO-CUBICA-PROPRIA-DOMINIOS-V1 | obsidian | research/linhagens/ccl/CCL-comparativo-cubica-propria-dominios-v1.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/20_comparativos_validacoes/comparativo_cubica_propria_dominios_v1.md | ad8636c5f7b9eadd0b4d4b91db0dc92d0876173c025c3b7814829ee02361c97d | 2026-08-11T00:00:00-03:00 |
| CCL-EXTRAPOLACAO-CONTROLES-ZETA3-V1 | obsidian | research/linhagens/ccl/CCL-extrapolacao-controles-zeta3-v1.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/20_comparativos_validacoes/extrapolacao_controles_zeta3_v1.md | adf14c9fc9bd3e25124c0eaf04072c73dd4254150c83bcca7f932511a6b85f85 | 2026-08-11T00:00:00-03:00 |
| CCL-KFOLD-BOLHAS-CUBICA-PROPRIA-V1 | obsidian | research/linhagens/ccl/CCL-kfold-bolhas-cubica-propria-v1.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/20_comparativos_validacoes/kfold_bolhas_cubica_propria_v1.md | c94b33b23a9b7c92b0f7c74a81dcf741cc97c0e9b3a9b43ac5adbf1150f3a79e | 2026-08-11T00:00:00-03:00 |
| CCL-KFOLD-INTERNO-BOLHA200-CUBICA-V1 | obsidian | research/linhagens/ccl/CCL-kfold-interno-bolha200-cubica-v1.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/20_comparativos_validacoes/kfold_interno_bolha200_cubica_v1.md | 65de65b8061c1b57f4acb550569a68643c0b51d1c57b815d0ecd38efa6ea2331 | 2026-08-11T00:00:00-03:00 |
| CCL-FRONTEIRA-M30030-COFACTOR-V1 | obsidian | research/linhagens/ccl/CCL-fronteira-m30030-cofactor-v1.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/30_fronteira_cofactor/fronteira_m30030_cofactor_v1.md | c2156c2f46e445a3b06646e470643e76e6b518305c1aabb38081c809759c06c4 | 2026-08-11T00:00:00-03:00 |
| CCL-MAPA-CLASSES-QUADRATICAS-COFACTOR-M2310-V1 | obsidian | research/linhagens/ccl/CCL-mapa-classes-quadraticas-cofactor-m2310-v1.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/30_fronteira_cofactor/mapa_classes_quadraticas_cofactor_m2310_v1.md | 97a073c457b4cee659ca94a582a58e808641ade106b0c43942ef97624118c159 | 2026-08-11T00:00:00-03:00 |
| CCL-PORQUE-QUADRATICO-M2310-ZETA3-V1 | obsidian | research/linhagens/ccl/CCL-porque-quadratico-m2310-zeta3-v1.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/30_fronteira_cofactor/porque_quadratico_m2310_zeta3_v1.md | 1905abb97b7105cf2590396e8f60878342a4a5eabb3995672b0eb1b89aad3a62 | 2026-08-11T00:00:00-03:00 |
| CCL-REAVALIACAO-M2310-FUNDO-SQUAREFREE-V1 | obsidian | research/linhagens/ccl/CCL-reavaliacao-m2310-fundo-squarefree-v1.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/30_fronteira_cofactor/reavaliacao_m2310_fundo_squarefree_v1.md | 97ad1eba84ede02a8f734ea06b77cf0cc17e120b11b096ed281cc3050acc2c9f | 2026-08-11T00:00:00-03:00 |
| CCL-INDICE-PESQUISA | obsidian | research/linhagens/ccl/CCL-indice-pesquisa.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/INDICE_PESQUISA.md | 2edb8a2d6dc0384cb74cd4cd14c34896f4edc628d5a7813ff908ba4335ada431 | 2026-08-11T00:00:00-03:00 |
| CCL-PESQUISA | obsidian | research/linhagens/ccl/CCL-pesquisa.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/PESQUISA.md | 74983e3b1f0015914ffdd8e723cb8e1bca280acaf98681a5fb23bc6f053db0b0 | 2026-08-11T00:00:00-03:00 |
| CCL-ORGANIZACAO-DOMINIOS-V1 | obsidian | research/linhagens/ccl/CCL-organizacao-dominios-v1.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/90_decisoes/organizacao_dominios_v1.md | dbe864a170e45141062f5e2d18076ac79435fb6f0220bfdb3d2e384d1ffc8599 | 2026-08-11T00:00:00-03:00 |
| CCL-PRIORIDADES-DOMINIOS-V2 | obsidian | research/linhagens/ccl/CCL-prioridades-dominios-v2.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/90_decisoes/prioridades_dominios_v2.md | b9982e7808129261152e747977f63b661f22c94ea21b3f4461f6ada489cd1ccd | 2026-08-11T00:00:00-03:00 |
| CCL-RELACAO-DOMINIOS-PRIMORIAIS-V2-COM-AMPLOS-V1 | obsidian | research/linhagens/ccl/CCL-relacao-dominios-primoriais-v2-com-amplos-v1.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/90_decisoes/relacao_dominios_primoriais_v2_com_amplos_v1.md | 7c61d625cb47fd9e135d4aea060a9f66b29eb3969b85ec2033e72b3137b9a85a | 2026-08-11T00:00:00-03:00 |
| CCL-DOMINIOS-PRIMORIAIS-AMPLOS-DOCUMENTOS-40-ESTRUTURA-NATURAL-COMPARACAO- | obsidian | research/linhagens/ccl/CCL-dominios-primoriais-amplos-documentos-40-estrutura-natural-comparacao-.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/comparacao_relaxamento_squarefree_q210_q2310_q30030_v1.md | c641bda10cd5db525c7774e5ab7c41fef87154772ad5fc9a6e67f8dd4e47e548 | 2026-08-11T00:00:00-03:00 |
| CCL-COMPATIBILIDADE-PRIMOS-PI2-V1 | obsidian | research/linhagens/ccl/CCL-compatibilidade-primos-pi2-v1.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/compatibilidade_primos_pi2_v1.md | 44ec9c725680a1eb0eac3b23035d1b31bebb50d5dd2152dcbe68313c0ac6e1ca | 2026-08-11T00:00:00-03:00 |
| CCL-EXPLICACAO-RESIDUAL-RESTANTE-V1 | obsidian | research/linhagens/ccl/CCL-explicacao-residual-restante-v1.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/explicacao_residual_restante_v1.md | 3e27031e97b632e224ef295098e0610ced8d26eb1f4dab97e8ae287f895ec9a1 | 2026-08-11T00:00:00-03:00 |
| CCL-HIERARQUIA-NATURAL-DOMINIOS-MISTOS-V1 | obsidian | research/linhagens/ccl/CCL-hierarquia-natural-dominios-mistos-v1.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/hierarquia_natural_dominios_mistos_v1.md | 8c6bd31d690e4b07d3245009fc183bc98ddc79e95e6e30d63b090fe8b6c24398 | 2026-08-11T00:00:00-03:00 |
| CCL-HOLDOUT-Q2-COFACTOR-COM-CONTROLES-V1 | obsidian | research/linhagens/ccl/CCL-holdout-q2-cofactor-com-controles-v1.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/holdout_q2_cofactor_com_controles_v1.md | c1efe47cfb66367f3f9cde719109679e3885ae4eb173e7f0c00184493250c7dc | 2026-08-11T00:00:00-03:00 |
| CCL-INTEGRACAO-SQUAREFREE-Q2310-Q30030-V1 | obsidian | research/linhagens/ccl/CCL-integracao-squarefree-q2310-q30030-v1.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/integracao_squarefree_q2310_q30030_v1.md | 021bdcdc46251033bc9375fe4adb2feb4cfec0f9760f1dde1d6e6bb5e53c2c6a | 2026-08-11T00:00:00-03:00 |
| CCL-LUPA-Q30030-CANDIDATAS-V1 | obsidian | research/linhagens/ccl/CCL-lupa-q30030-candidatas-v1.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/lupa_q30030_candidatas_v1.md | c9a1e2329ce69a5c5576651b4749cad73609c111fc5a45925ec2f3569c64e2f8 | 2026-08-11T00:00:00-03:00 |
| CCL-MICROASSINATURAS-Q2310-V1 | obsidian | research/linhagens/ccl/CCL-microassinaturas-q2310-v1.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/microassinaturas_q2310_v1.md | 316e6578ee98a4c4dc570dba7124f18e01db82f6da80f36df3aa0b66777e9b73 | 2026-08-11T00:00:00-03:00 |
| CCL-RELAXAMENTO-SQUAREFREE-Q2310-V1 | obsidian | research/linhagens/ccl/CCL-relaxamento-squarefree-q2310-v1.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/relaxamento_squarefree_q2310_v1.md | 508799393e611908da066f49716158bafe4b621a72caf0d4ff46f441d3e99e9d | 2026-08-11T00:00:00-03:00 |
| CCL-RESIDUAL-CORRIGIDO-P2-CONDICIONADO-V1 | obsidian | research/linhagens/ccl/CCL-residual-corrigido-p2-condicionado-v1.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/residual_corrigido_p2_condicionado_v1.md | 7176f361e5bd3f1b77e1f062ec6c971b7a2e4e809de8bce29cadcaef12b451a0 | 2026-08-11T00:00:00-03:00 |
| CCL-RESIDUAL-CORRIGIDO-P2-V1 | obsidian | research/linhagens/ccl/CCL-residual-corrigido-p2-v1.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/residual_corrigido_p2_v1.md | 74a443e9d559a44c77c8ee9902a135a4f6eda2bb15bc0c9a250b63bc8284a247 | 2026-08-11T00:00:00-03:00 |
| CCL-RESIDUAL-P2-FEATURES-POR-CLASSE-BETA | obsidian | research/linhagens/ccl/CCL-residual-p2-features-por-classe-beta.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/residual_p2_features_por_classe_beta.md | 0276571fec298ec73a03d8fcf1227b329a70431142be68c6022de70f689544ca | 2026-08-11T00:00:00-03:00 |
| CCL-RESPOSTA-QUADRATICA-PRIMOS-V1 | obsidian | research/linhagens/ccl/CCL-resposta-quadratica-primos-v1.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/resposta_quadratica_primos_v1.md | a7b177f900bd11c64a170af15b7137fcb5c17f67567432a70733db19a2935438 | 2026-08-11T00:00:00-03:00 |
| CCL-AJUSTE-SUPORTE-ADAPTATIVO-ZETA3-W8-2026-05-08 | obsidian | research/linhagens/ccl/CCL-ajuste-suporte-adaptativo-zeta3-w8-2026-05-08.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/ajuste_suporte_adaptativo_zeta3_W8_2026-05-08.md | afb0c4a9f0d64409fe39c7a8814b9ead0be0bdfc6a29204dd568393923a99dc3 | 2026-08-11T00:00:00-03:00 |
| CCL-ATLAS-INICIAL-N1000000-2026-05-08 | obsidian | research/linhagens/ccl/CCL-atlas-inicial-n1000000-2026-05-08.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/atlas_inicial_N1000000_2026-05-08.md | dcec684d5f7378101658bc1bef0690068a40f8d54279009cb6db83e66ba88559 | 2026-08-11T00:00:00-03:00 |
| CCL-CLASSIFICADOR-PORTAIS-HOLDOUT-TRAIN5000000-TEST100 | obsidian | research/linhagens/ccl/CCL-classificador-portais-holdout-train5000000-test100.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/classificador_portais_holdout_train5000000_test10000000_2026-05-08.md | 841012445a75dbd3264ca71c953f7c5a2094151a4aac694f5d49ab4b3d323d8b | 2026-08-11T00:00:00-03:00 |
| CCL-DOMINIOS-PRIMORIAIS-AMPLOS-RESULTADOS-COMPARACAO-RELAXAMENTO-SQUAREFRE | obsidian | research/linhagens/ccl/CCL-dominios-primoriais-amplos-resultados-comparacao-relaxamento-squarefre.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/comparacao_relaxamento_squarefree_q210_q2310_q30030_2026-05-10.md | 345a34d45d2e971354e4e750905bdf710263977e2bef688b497514be78aaa3f5 | 2026-08-11T00:00:00-03:00 |
| CCL-COMPARATIVO-CUBICA-PROPRIA-DOMINIOS-MAX10000000-20 | obsidian | research/linhagens/ccl/CCL-comparativo-cubica-propria-dominios-max10000000-20.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/comparativo_cubica_propria_dominios_MAX10000000_2026-05-08.md | 5ab08ad832bda758282d442d5da3b7bcb9188ea9e7440fb3f48f6cc358f2256b | 2026-08-11T00:00:00-03:00 |
| CCL-COMPATIBILIDADE-PRIMOS-PI2-2026-05-09 | obsidian | research/linhagens/ccl/CCL-compatibilidade-primos-pi2-2026-05-09.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/compatibilidade_primos_pi2_2026-05-09.md | 53e5b7345995b2f5d08a64f663cf08df8232be6c6345fe1313d70fc75ecc698b | 2026-08-11T00:00:00-03:00 |
| CCL-CRUZAMENTO-QUADRATICO-PRODUTO-N10000000-2026-05-08 | obsidian | research/linhagens/ccl/CCL-cruzamento-quadratico-produto-n10000000-2026-05-08.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/cruzamento_quadratico_produto_N10000000_2026-05-08.md | 45f1bf929c9d3d29695ceb03b8c958787707ade00049a9d8ed924d3cd2aa74ff | 2026-08-11T00:00:00-03:00 |
| CCL-CRUZAMENTO-QUADRATICO-PRODUTO-N1000000-2026-05-08 | obsidian | research/linhagens/ccl/CCL-cruzamento-quadratico-produto-n1000000-2026-05-08.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/cruzamento_quadratico_produto_N1000000_2026-05-08.md | ec364da0cc7012bd82f7a38b45325c31c2dea7e700720c2e380b42813011d427 | 2026-08-11T00:00:00-03:00 |
| CCL-DOMINIO-FATORIAL-2026-05-11 | obsidian | research/linhagens/ccl/CCL-dominio-fatorial-2026-05-11.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/dominio_fatorial_2026-05-11.md | d3bf8326d8913f254818e40674b8ba5feac7d8702b9abbff093eb05c5b6adf74 | 2026-08-11T00:00:00-03:00 |
| CCL-ELEVACAO-CUBICA-N10000000-2026-05-08 | obsidian | research/linhagens/ccl/CCL-elevacao-cubica-n10000000-2026-05-08.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/elevacao_cubica_N10000000_2026-05-08.md | 1a5eeaa2ed5952ae911af91ab3e042a6446dfa2f6f6d15dfd59d5fc6e7a6bc2f | 2026-08-11T00:00:00-03:00 |
| CCL-ESTABILIDADE-CRUZAMENTO-1M-10M-2026-05-08 | obsidian | research/linhagens/ccl/CCL-estabilidade-cruzamento-1m-10m-2026-05-08.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/estabilidade_cruzamento_1M_10M_2026-05-08.md | 286a8868e1f98573cb80199f19054ba117b8f7520f092b0048c1a69de7f61d45 | 2026-08-11T00:00:00-03:00 |
| CCL-EXTRAPOLACAO-CONTROLES-ZETA3-200-250-2026-05-08 | obsidian | research/linhagens/ccl/CCL-extrapolacao-controles-zeta3-200-250-2026-05-08.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/extrapolacao_controles_zeta3_200_250_2026-05-08.md | 29c472ea05989d23daae582c62e321ebc81baf99520a1ea51978b1f45701c65a | 2026-08-11T00:00:00-03:00 |
| CCL-FIBRAS-QUADRATICAS-TIPOS-N1000000-2026-05-08 | obsidian | research/linhagens/ccl/CCL-fibras-quadraticas-tipos-n1000000-2026-05-08.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/fibras_quadraticas_tipos_N1000000_2026-05-08.md | 51688e9864c5aff4ba15eaf8e61d6b8c7313305b678ed32d9a71bbe17f51a688 | 2026-08-11T00:00:00-03:00 |
| CCL-FRONTEIRA-M30030-COFACTOR-2026-05-09 | obsidian | research/linhagens/ccl/CCL-fronteira-m30030-cofactor-2026-05-09.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/fronteira_m30030_cofactor_2026-05-09.md | 42b9809bd644ee35aeb4d24917775b070278c107a0ce9fc5f1d627df7c52f8f6 | 2026-08-11T00:00:00-03:00 |
| CCL-HIERARQUIA-NATURAL-DOMINIOS-MISTOS-2026-05-10 | obsidian | research/linhagens/ccl/CCL-hierarquia-natural-dominios-mistos-2026-05-10.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/hierarquia_natural_dominios_mistos_2026-05-10.md | f96139a59ef36dd597c70c1f4b18faf02f7819845793b6137f974a9f6288ea2f | 2026-08-11T00:00:00-03:00 |
| CCL-HOLDOUT-Q2-COFACTOR-COM-CONTROLES-2026-05-10 | obsidian | research/linhagens/ccl/CCL-holdout-q2-cofactor-com-controles-2026-05-10.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/holdout_q2_cofactor_com_controles_2026-05-10.md | 8e91cf7c45c5295af79e9c9b1f6046f05455d9b172d5f7dc33801fb15451c1dd | 2026-08-11T00:00:00-03:00 |
| CCL-INTEGRACAO-SQUAREFREE-Q2310-Q30030-2026-05-09 | obsidian | research/linhagens/ccl/CCL-integracao-squarefree-q2310-q30030-2026-05-09.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/integracao_squarefree_q2310_q30030_2026-05-09.md | e550dfd00d6734884236f8d7780729c1464dd991a7f644161b307e7888e4eaba | 2026-08-11T00:00:00-03:00 |
| CCL-INVESTIGACAO-QUADRATICO-M2310-ZETA3-2026-05-09 | obsidian | research/linhagens/ccl/CCL-investigacao-quadratico-m2310-zeta3-2026-05-09.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/investigacao_quadratico_m2310_zeta3_2026-05-09.md | e251e0bf6057573a3c77682d2011af60ada73721138281f39d679a6d7263829d | 2026-08-11T00:00:00-03:00 |
| CCL-KFOLD-BOLHAS-CUBICA-PROPRIA-MAX10000000-2026-05-08 | obsidian | research/linhagens/ccl/CCL-kfold-bolhas-cubica-propria-max10000000-2026-05-08.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/kfold_bolhas_cubica_propria_MAX10000000_2026-05-08.md | 94f180a965228744045e4759fd1cd7abfe852b3be5c80247365c53d3d683690a | 2026-08-11T00:00:00-03:00 |
| CCL-KFOLD-INTERNO-BOLHA200-CUBICA-W8-2026-05-08 | obsidian | research/linhagens/ccl/CCL-kfold-interno-bolha200-cubica-w8-2026-05-08.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/kfold_interno_bolha200_cubica_W8_2026-05-08.md | 7b082c05b99632127ec45a5ca8dc964c2aa2980836bc349823750533276fede8 | 2026-08-11T00:00:00-03:00 |
| CCL-KFOLD-TEMPORAL-DOMINIOS-N10000000-B2000000-2026-05 | obsidian | research/linhagens/ccl/CCL-kfold-temporal-dominios-n10000000-b2000000-2026-05.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/kfold_temporal_dominios_N10000000_B2000000_2026-05-08.md | a5f96da80c495b83cc92c129a4c39ed1ac308d42ff0cc848980acc84543d1bd1 | 2026-08-11T00:00:00-03:00 |
| CCL-LUPA-Q30030-CANDIDATAS-2026-05-10 | obsidian | research/linhagens/ccl/CCL-lupa-q30030-candidatas-2026-05-10.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/lupa_q30030_candidatas_2026-05-10.md | 1a6cc361fd971f9c3db1951043327f6f899df7488ed8b048397f6b6163f3913e | 2026-08-11T00:00:00-03:00 |
| CCL-MAPA-CLASSES-QUADRATICAS-COFACTOR-M2310-2026-05-09 | obsidian | research/linhagens/ccl/CCL-mapa-classes-quadraticas-cofactor-m2310-2026-05-09.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/mapa_classes_quadraticas_cofactor_m2310_2026-05-09.md | 9d6038ca21147956b817313deff332a8f9a514ba243b863f6919fc8762146294 | 2026-08-11T00:00:00-03:00 |
| CCL-MICROASSINATURAS-Q2310-2026-05-10 | obsidian | research/linhagens/ccl/CCL-microassinaturas-q2310-2026-05-10.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/microassinaturas_q2310_2026-05-10.md | 4cdbda9268834938ad1042e169b0e4f948da9adab0d82ba031bd02fe4d34b8a5 | 2026-08-11T00:00:00-03:00 |
| CCL-ORGANIZACAO-DOMINIOS-2026-05-09 | obsidian | research/linhagens/ccl/CCL-organizacao-dominios-2026-05-09.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/organizacao_dominios_2026-05-09.md | f6260db8129444004c56a387adc504442520d7e0725c51e6cc6eee81a6ef173a | 2026-08-11T00:00:00-03:00 |
| CCL-PORQUE-QUADRATICA-CUBICA-N10000000-2026-05-08 | obsidian | research/linhagens/ccl/CCL-porque-quadratica-cubica-n10000000-2026-05-08.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/porque_quadratica_cubica_N10000000_2026-05-08.md | c7db48cfff7f92033e8f62b3926b1ac2df6a3749bce99a915c3c584e8f44acdb | 2026-08-11T00:00:00-03:00 |
| CCL-PRIORIDADES-DOMINIOS-V2-2026-05-09 | obsidian | research/linhagens/ccl/CCL-prioridades-dominios-v2-2026-05-09.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/prioridades_dominios_v2_2026-05-09.md | dd0489d5f885c39ca14ffc6b1e5c0aff85c75f03a33bb0fcf252962abef0550f | 2026-08-11T00:00:00-03:00 |
| CCL-RANKING-PORTAIS-CONDICIONADOS-N10000000-2026-05-08 | obsidian | research/linhagens/ccl/CCL-ranking-portais-condicionados-n10000000-2026-05-08.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/ranking_portais_condicionados_N10000000_2026-05-08.md | bd9a445cdf99d1039290c42f1d74fbf59d5adf96b3353bf50e1b90f6461078aa | 2026-08-11T00:00:00-03:00 |
| CCL-REANALISE-ELEVACOES-DOMINIOS-ZETA-MAX10000000-2026 | obsidian | research/linhagens/ccl/CCL-reanalise-elevacoes-dominios-zeta-max10000000-2026.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/reanalise_elevacoes_dominios_zeta_MAX10000000_2026-05-08.md | 359580db2ec12adaa156efcbdb412f297fb3d671a4561e0ba42d43eb0621457b | 2026-08-11T00:00:00-03:00 |
| CCL-REAVALIACAO-M2310-FUNDO-SQUAREFREE-2026-05-09 | obsidian | research/linhagens/ccl/CCL-reavaliacao-m2310-fundo-squarefree-2026-05-09.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/reavaliacao_m2310_fundo_squarefree_2026-05-09.md | 9a18dfb5b6ac587062d7236ad8bfce29f869995d72a2bea8419b19488f0877b2 | 2026-08-11T00:00:00-03:00 |
| CCL-REAVALIACAO-ZETA3-M2310-FUNDO-SQUAREFREE-2026-05-0 | obsidian | research/linhagens/ccl/CCL-reavaliacao-zeta3-m2310-fundo-squarefree-2026-05-0.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/reavaliacao_zeta3_m2310_fundo_squarefree_2026-05-09.md | 3819b7a95d955133d5a6947664f7f34940e743d6c3105394c748905e04b3a963 | 2026-08-11T00:00:00-03:00 |
| CCL-RELACAO-DOMINIOS-PRIMORIAIS-V2-2026-05-09 | obsidian | research/linhagens/ccl/CCL-relacao-dominios-primoriais-v2-2026-05-09.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/relacao_dominios_primoriais_v2_2026-05-09.md | 8e85caf359a5c5db2b2167f0def3c6549591cfb3979afbca463dea2ba4b84363 | 2026-08-11T00:00:00-03:00 |
| CCL-RELAXAMENTO-SQUAREFREE-Q2310-2026-05-10 | obsidian | research/linhagens/ccl/CCL-relaxamento-squarefree-q2310-2026-05-10.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/relaxamento_squarefree_q2310_2026-05-10.md | f3e6f30bbe06c5ce9bccb57b5e443d10bb2fe9f6c0a94060bc1c1c5b8bfdd09e | 2026-08-11T00:00:00-03:00 |
| CCL-RESIDUAL-CORRIGIDO-P2-2026-05-10 | obsidian | research/linhagens/ccl/CCL-residual-corrigido-p2-2026-05-10.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/residual_corrigido_p2_2026-05-10.md | 44522a6fc00297618c317808b369c69be1d123fd7501a0f7550ebf7ace06a76d | 2026-08-11T00:00:00-03:00 |
| CCL-RESIDUAL-CORRIGIDO-P2-CONDICIONADO-2026-05-10 | obsidian | research/linhagens/ccl/CCL-residual-corrigido-p2-condicionado-2026-05-10.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/residual_corrigido_p2_condicionado_2026-05-10.md | fb45e9768ecc9ca9607d3a91e752e36025a8f5e622fc6bc308a3ec610f778444 | 2026-08-11T00:00:00-03:00 |
| CCL-RESIDUAL-P2-FEATURES-POR-CLASSE-2026-05-10 | obsidian | research/linhagens/ccl/CCL-residual-p2-features-por-classe-2026-05-10.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/residual_p2_features_por_classe_2026-05-10.md | ae156366818f9271deba0dd7aa32bb9978db642e48c7d39699f30a593fbc0cb2 | 2026-08-11T00:00:00-03:00 |
| CCL-RESPOSTA-QUADRATICA-PRIMOS-2026-05-10 | obsidian | research/linhagens/ccl/CCL-resposta-quadratica-primos-2026-05-10.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/resposta_quadratica_primos_2026-05-10.md | ce6b1f4546375672f022880a1d2200153004a143ad0251342f3744884d2c0581 | 2026-08-11T00:00:00-03:00 |
| CCL-SINTESE-EXPLICACAO-RESIDUAL-RESTANTE-2026-05-10 | obsidian | research/linhagens/ccl/CCL-sintese-explicacao-residual-restante-2026-05-10.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/sintese_explicacao_residual_restante_2026-05-10.md | 2f853837cef8c5d70a9f938522e7f22d835b4909feaf26f59df5f945bc9a0020 | 2026-08-11T00:00:00-03:00 |
| CCL-TOPO-CUBICO-ZETA3-MAX10000000-2026-05-08 | obsidian | research/linhagens/ccl/CCL-topo-cubico-zeta3-max10000000-2026-05-08.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/topo_cubico_zeta3_MAX10000000_2026-05-08.md | 25d3cee5fb8643c5fdf7e7f59127d9c96d0d61d5dd076e8ecfff6aedc34c7ff9 | 2026-08-11T00:00:00-03:00 |
| CCL-VALIDACAO-INICIAL-2026-05-08 | obsidian | research/linhagens/ccl/CCL-validacao-inicial-2026-05-08.md | validada | obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/validacao_inicial_2026-05-08.md | d3160b08260934e63217442b45347a973c8828afac68252874296b909600e6a5 | 2026-08-11T00:00:00-03:00 |
| CCL-ANALISE-MOTOR-BINARIO | obsidian | research/linhagens/ccl/CCL-analise-motor-binario.md | validada | obsidian/brain/concluidas/motor_binario/analise_motor_binario.md | ad05e11620a75b65223a389191833c0ad693880e73be9052db87fbd52f4c5fe6 | 2026-08-11T00:00:00-03:00 |
| CCL-MAPA-TECNICO | obsidian | research/linhagens/ccl/CCL-mapa-tecnico.md | validada | obsidian/brain/concluidas/motor_binario/mapa_tecnico.md | b253c73a752d380228154da877605c3ba648d17d602eb9769fd4d173a749ea32 | 2026-08-11T00:00:00-03:00 |
| CCL-MOTOR-PRIMORIAL-V2 | obsidian | research/linhagens/ccl/CCL-motor-primorial-v2.md | validada | obsidian/brain/concluidas/motor_binario/motor_primorial_v2.md | d752777765786fcf5701ae1ecd82c919fd6a57671c418336572af4cd0ccb7cc4 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-CRUZAMENTO-COMPLETO | obsidian | research/linhagens/ccl/CCL-resultado-cruzamento-completo.md | validada | obsidian/brain/concluidas/motor_binario/resultado_cruzamento_completo.md | 05aa7b851b0d132917812a6bbb0d5b4acee4d1fc0a1ea187701d3f266c7b77a5 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-PNT-FITA | obsidian | research/linhagens/ccl/CCL-resultado-pnt-fita.md | validada | obsidian/brain/concluidas/motor_binario/resultado_pnt_fita.md | ef06339f5449b90ac1f1b02fdeaa24348e24db98286f649974c41a37dda28953 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-PONTE-MAT-CS | obsidian | research/linhagens/ccl/CCL-resultado-ponte-mat-cs.md | validada | obsidian/brain/concluidas/motor_binario/resultado_ponte_mat_cs.md | 782853eed8cab5ee9f040d838d40c54f3f9a81b3ca2d5356d8ab4081795668f3 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-ZQ4-MERTENS | obsidian | research/linhagens/ccl/CCL-resultado-zq4-mertens.md | validada | obsidian/brain/concluidas/motor_binario/resultado_zq4_mertens.md | 7e73915006a8738b4c1a29d243633b341fdb75fc37d3927a5785a194728215ca | 2026-08-11T00:00:00-03:00 |
| CCL-DIAGNOSTICO | obsidian | research/linhagens/ccl/CCL-diagnostico.md | validada | obsidian/brain/concluidas/padroes_nao_lineares/diagnostico.md | 2317e951e16b95ab882af767e59c4ed73c657dad60e363265bdd3e7010454bd3 | 2026-08-11T00:00:00-03:00 |
| CCL-CONEXAO-CONTADORES-PRIMORIAIS | obsidian | research/linhagens/ccl/CCL-conexao-contadores-primoriais.md | validada | obsidian/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md | 50d541247941e584f1c665e2f76ff6ea7defe66aac91c0c97dd9e755a72c28e5 | 2026-08-11T00:00:00-03:00 |
| CCL-DERIVACAO-S2-HIPERPLANOS | obsidian | research/linhagens/ccl/CCL-derivacao-s2-hiperplanos.md | validada | obsidian/brain/concluidas/padroes_nao_lineares/documentos/DERIVACAO_S2_HIPERPLANOS.md | a7c670039890f961cc344a7e1b27265d1c30d665ee2df6febf5c72f1d60a5a78 | 2026-08-11T00:00:00-03:00 |
| CCL-ONDE-ESTA-O-PADRAO | obsidian | research/linhagens/ccl/CCL-onde-esta-o-padrao.md | validada | obsidian/brain/concluidas/padroes_nao_lineares/documentos/onde_esta_o_padrao.md | e19a0eb41286972e38a66e22db74ab9747ec2117f5526d2f92f8ccc86d558b47 | 2026-08-11T00:00:00-03:00 |
| CCL-H1-DEPENDENCIA-NAO-LINEAR-GAPS | obsidian | research/linhagens/ccl/CCL-h1-dependencia-nao-linear-gaps.md | validada | obsidian/brain/concluidas/padroes_nao_lineares/hipoteses/h1_dependencia_nao_linear_gaps.md | d72858295f71e9512ce9b6614a56ee50970c41da5d883db7da38a70297d527a2 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-100K-ZEROS | obsidian | research/linhagens/ccl/CCL-resultado-100k-zeros.md | validada | obsidian/brain/concluidas/padroes_nao_lineares/resultados/resultado_100k_zeros.md | 7975e01825eab180dd2637e346f60c7da7e827c037b519cdc56477913e1c3657 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-F1-F2-HISTOGRAMA2D | obsidian | research/linhagens/ccl/CCL-resultado-f1-f2-histograma2d.md | validada | obsidian/brain/concluidas/padroes_nao_lineares/resultados/resultado_f1_f2_histograma2d.md | 3f3986c837b8c8e95e6cfa748bb4b554a9312d4e88c7c70b88bf51b4bc7cd0f7 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-F4F7-MULTIPLICATIVO-MESOSCALA | obsidian | research/linhagens/ccl/CCL-resultado-f4f7-multiplicativo-mesoscala.md | validada | obsidian/brain/concluidas/padroes_nao_lineares/resultados/resultado_f4f7_multiplicativo_mesoscala.md | 2a05161728fe4ddd878802cd0da4cdc98baa18d57168636ce412b5f5829b12ae | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-F5-CONTROLE-CIRCULARIDADE | obsidian | research/linhagens/ccl/CCL-resultado-f5-controle-circularidade.md | validada | obsidian/brain/concluidas/padroes_nao_lineares/resultados/resultado_f5_controle_circularidade.md | 4dab73e843df61dc65be84d750308feb7c909251f1a8b93f60c658599243b0bf | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-F5-TOMOGRAFIA-CRT | obsidian | research/linhagens/ccl/CCL-resultado-f5-tomografia-crt.md | validada | obsidian/brain/concluidas/padroes_nao_lineares/resultados/resultado_f5_tomografia_crt.md | 6374d926653ce3fa575da7705d374f0680bf5f11c0c8425dace38befc2001153 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-F7-CONTROLE-CURTOSE | obsidian | research/linhagens/ccl/CCL-resultado-f7-controle-curtose.md | validada | obsidian/brain/concluidas/padroes_nao_lineares/resultados/resultado_f7_controle_curtose.md | 4ddf2d56eae0ba438ac9f216e532590ccdcbc467e9629a6fecd227fc3060d666 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-HARDY-LITTLEWOOD | obsidian | research/linhagens/ccl/CCL-resultado-hardy-littlewood.md | validada | obsidian/brain/concluidas/padroes_nao_lineares/resultados/resultado_hardy_littlewood.md | e265a330369e4d4300971f69f8be78fac2e1cb9b4d9da70bccf3cd7ad3f6583c | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-NUMBER-VARIANCE | obsidian | research/linhagens/ccl/CCL-resultado-number-variance.md | validada | obsidian/brain/concluidas/padroes_nao_lineares/resultados/resultado_number_variance.md | 233b566ee3bd0576add8d34fe6f655ae06aac431e8df0729e794fdd4ab1311e3 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-RECONSTRUCAO-THETA | obsidian | research/linhagens/ccl/CCL-resultado-reconstrucao-theta.md | validada | obsidian/brain/concluidas/padroes_nao_lineares/resultados/resultado_reconstrucao_theta.md | 4d9ddc88c72c8ccc1684c66168b142a3191993fdcdec1ed77235d902c9518b24 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-TESTE-GUE-WIGNER | obsidian | research/linhagens/ccl/CCL-resultado-teste-gue-wigner.md | validada | obsidian/brain/concluidas/padroes_nao_lineares/resultados/resultado_teste_gue_wigner.md | 7b3b89a592a3a59320d4859b59de8640f939a6e8c5fac3f51bcaaeef753a3009 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-ZEROS-RIEMANN | obsidian | research/linhagens/ccl/CCL-resultado-zeros-riemann.md | validada | obsidian/brain/concluidas/padroes_nao_lineares/resultados/resultado_zeros_riemann.md | 515c679f0829011059716c452f7ffb6a6802c018ad2d228b69a3862e65ff93b1 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-ZEROS-S2-MODULACAO | obsidian | research/linhagens/ccl/CCL-resultado-zeros-s2-modulacao.md | validada | obsidian/brain/concluidas/padroes_nao_lineares/resultados/resultado_zeros_s2_modulacao.md | 301b9e83cfb5be0e18c72cd9d6499c61b68b1f6dda01adacfb2a1279bd55dac5 | 2026-08-11T00:00:00-03:00 |
| CCL-BINOMIO-PRIMORIAL | obsidian | research/linhagens/ccl/CCL-binomio-primorial.md | validada | obsidian/brain/concluidas/relacao_quadrado_primo/binomio_primorial.md | 84797335bf1e363d997ce514a0b8abfe567dba5bdf18fb68d02ee3fdffdb0e9e | 2026-08-11T00:00:00-03:00 |
| CCL-CONSTANTE-QUADRATICA-6-PI2 | obsidian | research/linhagens/ccl/CCL-constante-quadratica-6-pi2.md | validada | obsidian/brain/concluidas/relacao_quadrado_primo/constante_quadratica_6_pi2.md | d0bc1a23ee0dd023db003a715248c71b5ca1bca3e351f06cdb65e4343e4ad30c | 2026-08-11T00:00:00-03:00 |
| CCL-CONTRIBUICAO-CODEX-V1 | obsidian | research/linhagens/ccl/CCL-contribuicao-codex-v1.md | validada | obsidian/brain/concluidas/relacao_quadrado_primo/contribuicao_codex_v1.md | 05cc2876ee668238f04131e29d9626e177b759a088b58a4eb98b5661e3c3c7ea | 2026-08-11T00:00:00-03:00 |
| CCL-PROXIMOS-PASSOS | obsidian | research/linhagens/ccl/CCL-proximos-passos.md | validada | obsidian/brain/concluidas/relacao_quadrado_primo/proximos_passos.md | e8845122539606025285b6fc25efa94c26edbdfeca3436e65fa10cf5ba03f078 | 2026-08-11T00:00:00-03:00 |
| CCL-Q2310-PRIMOS-SQUAREFREE-V1 | obsidian | research/linhagens/ccl/CCL-q2310-primos-squarefree-v1.md | validada | obsidian/brain/concluidas/relacao_quadrado_primo/q2310_primos_squarefree_v1.md | 0f06526a371e98692a5360da640d06fbf4d6e65da4a01270707f47b04da41a47 | 2026-08-11T00:00:00-03:00 |
| CCL-RELACAO-QUADRADO-PRIMO | obsidian | research/linhagens/ccl/CCL-relacao-quadrado-primo.md | validada | obsidian/brain/concluidas/relacao_quadrado_primo/relacao_quadrado_primo.md | 2ad0b32829e189f16863ad327ccc55be5edf6ed10d500478812b9b657106bd7e | 2026-08-11T00:00:00-03:00 |
| CCL-RESIDUAL-PROJECOES-QPRIMORIAL-V1 | obsidian | research/linhagens/ccl/CCL-residual-projecoes-qprimorial-v1.md | validada | obsidian/brain/concluidas/relacao_quadrado_primo/residual_projecoes_qprimorial_v1.md | 5c6d8aa98e25bb4b89087bd73e96c8335b0eb1724d718f6eb3657db6c7c9dabf | 2026-08-11T00:00:00-03:00 |
| CCL-REVISAO-FINAL | obsidian | research/linhagens/ccl/CCL-revisao-final.md | validada | obsidian/brain/concluidas/relacao_quadrado_primo/revisao_final.md | 7680b838cecafe879c7eb45859f21be2ce1a7cdecdb4402732cc23f0c7ca6020 | 2026-08-11T00:00:00-03:00 |
| CCL-BUSCA-DOMINIOS-2026-05-09 | obsidian | research/linhagens/ccl/CCL-busca-dominios-2026-05-09.md | validada | obsidian/brain/concluidas/relacao_quadrado_primo/resultados/busca_dominios_2026-05-09.md | b4e7f2fc196e7cab1c49c39786c8ec6843c8a78291ed58f22ecf92f8dfb14b3c | 2026-08-11T00:00:00-03:00 |
| CCL-INVESTIGACAO-RAZAO-2026-05-09 | obsidian | research/linhagens/ccl/CCL-investigacao-razao-2026-05-09.md | validada | obsidian/brain/concluidas/relacao_quadrado_primo/resultados/investigacao_razao_2026-05-09.md | 7cc6afc45ffc23c89f4f996bac5776c4db559f6db894d694064c71e18a838b9c | 2026-08-11T00:00:00-03:00 |
| CCL-P10 | obsidian | research/linhagens/ccl/CCL-p10.md | validada | obsidian/brain/concluidas/relacao_quadrado_primo/resultados/p10_p17_p18_espectro_resolucao_2026-05-10.md | e71b06607af07040844700237c87b6b080f7acf8b0d40891d5fdfefdd8caa015 | 2026-08-11T00:00:00-03:00 |
| CCL-P11 | obsidian | research/linhagens/ccl/CCL-p11.md | validada | obsidian/brain/concluidas/relacao_quadrado_primo/resultados/p11_goldbach_quadratico_2026-05-10.md | 4fc377df7f26eb0f5988754e7c75c460faf831860ee1ec0420c669630a7895e8 | 2026-08-11T00:00:00-03:00 |
| CCL-P13 | obsidian | research/linhagens/ccl/CCL-p13.md | validada | obsidian/brain/concluidas/relacao_quadrado_primo/resultados/p13_inversao_p9_2026-05-10.md | b85b81ca4a7e88a0b34da194586eaf23cc47ef730edb39356bb35ce557596426 | 2026-08-11T00:00:00-03:00 |
| CCL-P14 | obsidian | research/linhagens/ccl/CCL-p14.md | validada | obsidian/brain/concluidas/relacao_quadrado_primo/resultados/p14_ponte_crt_2026-05-10.md | 3503ae3419c7f496b04e10266af119b7a5eb0984ec04589f3a104421d84d42da | 2026-08-11T00:00:00-03:00 |
| CCL-P15 | obsidian | research/linhagens/ccl/CCL-p15.md | validada | obsidian/brain/concluidas/relacao_quadrado_primo/resultados/p15_p16_c2_t3_escala_2026-05-10.md | d8e1067f9e06fa063d2ec309083478dbd670b0e199e475042122c5f0309cd5fa | 2026-08-11T00:00:00-03:00 |
| CCL-P9 | obsidian | research/linhagens/ccl/CCL-p9.md | validada | obsidian/brain/concluidas/relacao_quadrado_primo/resultados/p9_deep_gap_sqfree_2026-05-10.md | 8bc13a2546c70aa0c007adf93d927862f0df320ac6b019c4ab60e89873f467c1 | 2026-08-11T00:00:00-03:00 |
| CCL-PROVA-P3-P7-2026-05-09 | obsidian | research/linhagens/ccl/CCL-prova-p3-p7-2026-05-09.md | validada | obsidian/brain/concluidas/relacao_quadrado_primo/resultados/prova_p3_p7_2026-05-09.md | a9b729e6c661400d4069be09a6f16e589ffa8b4b5601a493a4578000c4e80902 | 2026-08-11T00:00:00-03:00 |
| CCL-PROVA-P5-P6-2026-05-09 | obsidian | research/linhagens/ccl/CCL-prova-p5-p6-2026-05-09.md | validada | obsidian/brain/concluidas/relacao_quadrado_primo/resultados/prova_p5_p6_2026-05-09.md | a46f089ea2ede39f95c7ace08a63c9fc1a975d648fea83655ca604adedeb6cc5 | 2026-08-11T00:00:00-03:00 |
| CCL-PROVA-P9-P12-2026-05-09 | obsidian | research/linhagens/ccl/CCL-prova-p9-p12-2026-05-09.md | validada | obsidian/brain/concluidas/relacao_quadrado_primo/resultados/prova_p9_p12_2026-05-09.md | 78bc0e43d06df68936932746245fec18cd8f293aae28be4b5fc7696e639b1679 | 2026-08-11T00:00:00-03:00 |
| CCL-Q2310-PRIMOS-SQUAREFREE-2026-05-09 | obsidian | research/linhagens/ccl/CCL-q2310-primos-squarefree-2026-05-09.md | validada | obsidian/brain/concluidas/relacao_quadrado_primo/resultados/q2310_primos_squarefree_2026-05-09.md | c680e8f5f4208f57f59601735a3fa1d5a9e063e7cf426cd7c6138d62154b4690 | 2026-08-11T00:00:00-03:00 |
| CCL-RESIDUAL-PROJECOES-QPRIMORIAL-2026-05-09 | obsidian | research/linhagens/ccl/CCL-residual-projecoes-qprimorial-2026-05-09.md | validada | obsidian/brain/concluidas/relacao_quadrado_primo/resultados/residual_projecoes_qprimorial_2026-05-09.md | df7fa2e3b56999a866b20935241003d934d8ea8cde4bf4ebef454c8def261dbf | 2026-08-11T00:00:00-03:00 |
| CCL-SINTESE-EXPERIMENTAL | obsidian | research/linhagens/ccl/CCL-sintese-experimental.md | validada | obsidian/brain/concluidas/relacao_quadrado_primo/resultados/sintese_experimental.md | ddb60164137efcf6c8f3071e856756ae1967f9100196e2ffa6125cc1b8d5785d | 2026-08-11T00:00:00-03:00 |
| CCL-VALIDACAO-CONTRIBUICAO-CODEX-QUADRADO-PRIMO-2026-0 | obsidian | research/linhagens/ccl/CCL-validacao-contribuicao-codex-quadrado-primo-2026-0.md | validada | obsidian/brain/concluidas/relacao_quadrado_primo/resultados/validacao_contribuicao_codex_quadrado_primo_2026-05-09.md | 26c113d7237f2ffe79ac5d9e78c22f0fe78dadf78ac65a2d0c212f7c1f92d166 | 2026-08-11T00:00:00-03:00 |
| CCL-ANALISE-ADERENCIA-FRAMEWORK | obsidian | research/linhagens/ccl/CCL-analise-aderencia-framework.md | validada | obsidian/brain/concluidas/teoria_unificada/analise_aderencia_framework.md | 6a69c56ca01bf65b34b226faccbe0d992c9c4505ffcf4ec046b61ba9748e02b8 | 2026-08-11T00:00:00-03:00 |
| CCL-ANALISE-GAP-RIGIDEZ | obsidian | research/linhagens/ccl/CCL-analise-gap-rigidez.md | validada | obsidian/brain/concluidas/teoria_unificada/analise_gap_rigidez.md | 1494eaabf64f642bf3803ba33e5641446d927104a3237cdff0f3c6887fb4f657 | 2026-08-11T00:00:00-03:00 |
| CCL-VALIDACAO-COMPILADO-RH | obsidian | research/linhagens/ccl/CCL-validacao-compilado-rh.md | validada | obsidian/brain/concluidas/teoria_unificada/validacao_compilado_rh.md | 0a601d14f821df158f3bffa63ebcc83dca937db201bcf9529e1d7ec62a90f53e | 2026-08-11T00:00:00-03:00 |
| CCL-LOG-PESQUISA | obsidian | research/linhagens/ccl/CCL-log-pesquisa.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/LOG_PESQUISA.md | 19c1dccab7435cfc93ab02dc0b40e3e90873dbc42310d82981b9017e9b6713b5 | 2026-08-11T00:00:00-03:00 |
| CCL-RESUMO | obsidian | research/linhagens/ccl/CCL-resumo.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/RESUMO.md | 389f1367b7d5f1332c9a56402d687fd0df1393871c1e946e1f852d96f6ded4d5 | 2026-08-11T00:00:00-03:00 |
| CCL-DERIVACAO-PONTE-MULTIPLICATIVA-ADITIVA | obsidian | research/linhagens/ccl/CCL-derivacao-ponte-multiplicativa-aditiva.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/derivacao_ponte_multiplicativa_aditiva.md | 35c2ecf4a5ae6b6f6bdb04b0bfa600ee1c2f00a9bde3fd8a93abce65c7cee2ed | 2026-08-11T00:00:00-03:00 |
| CCL-C10-ASSINATURA-HIPERPLANOS-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c10-assinatura-hiperplanos-2026-05-10.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c10_assinatura_hiperplanos_2026-05-10.md | 93034553265261a7f65da550a195e569a08ebaa289791da7e11af3b4099491a4 | 2026-08-11T00:00:00-03:00 |
| CCL-C11-ASSINATURA-PARCIAL-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c11-assinatura-parcial-2026-05-10.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c11_assinatura_parcial_2026-05-10.md | f83a3fac4497d045cc0a4f1afbaa7d3a1436e5adc6ec5083ccbea8cb6a2a0e62 | 2026-08-11T00:00:00-03:00 |
| CCL-C12-ZETA-RESIDUO-CONTROLADO-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c12-zeta-residuo-controlado-2026-05-10.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c12_zeta_residuo_controlado_2026-05-10.md | 839cb18e9bdf0a4d38831b7b38bc04a0407949dd487838bd13934453ce927c91 | 2026-08-11T00:00:00-03:00 |
| CCL-C13-ZETA-JANELAS-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c13-zeta-janelas-2026-05-10.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c13_zeta_janelas_2026-05-10.md | 781d1173a14a669768d5160759c7b70698dca16c19117d9c962d456f5e397452 | 2026-08-11T00:00:00-03:00 |
| CCL-C14-SIGNIFICANCIA-ZETA-RESIDUO-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c14-significancia-zeta-residuo-2026-05-10.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c14_significancia_zeta_residuo_2026-05-10.md | e5b15855bb18364a09425917432677bda8c687b5d36037e5d01d3f956ae766ed | 2026-08-11T00:00:00-03:00 |
| CCL-C15-PREDICAO-PARCIAL-GAPS-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c15-predicao-parcial-gaps-2026-05-10.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c15_predicao_parcial_gaps_2026-05-10.md | 91404a6e3230d83c048d8909e9958ed52f824c1b26b98165297416e91540e99d | 2026-08-11T00:00:00-03:00 |
| CCL-C16-PREDICAO-MULTIESCALA-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c16-predicao-multiescala-2026-05-10.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c16_predicao_multiescala_2026-05-10.md | 8f0819b74c2d4d7f11c5dc1cddc06a4a9534d6cb534fb84a1597a1884921d287 | 2026-08-11T00:00:00-03:00 |
| CCL-C17-HISTOGRAMA-HIERARQUICO-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c17-histograma-hierarquico-2026-05-10.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c17_histograma_hierarquico_2026-05-10.md | e520da648c5d14e75fcc86923365129cb3521f93dac2d5eeed3b53354ebfb701 | 2026-08-11T00:00:00-03:00 |
| CCL-C18-SPOKE-DEAD-5M-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c18-spoke-dead-5m-2026-05-10.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c18_spoke_dead_5m_2026-05-10.md | 6fd53677ea05ce95684c591d3409b2248292ada13bbf1dcbde8fbcd78f28cbdc | 2026-08-11T00:00:00-03:00 |
| CCL-C19-SPOKE-DEAD-10M-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c19-spoke-dead-10m-2026-05-10.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c19_spoke_dead_10m_2026-05-10.md | 36baff9227d2f429b70e0278b358405f573dd628ce0d101f8e10ec032b6addb5 | 2026-08-11T00:00:00-03:00 |
| CCL-C20-CURVA-SATURACAO-10M-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c20-curva-saturacao-10m-2026-05-10.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c20_curva_saturacao_10m_2026-05-10.md | 58d66fd29ca94fd9a77adddd8f06a1758617da907622f25b6347dc8f2f300ea3 | 2026-08-11T00:00:00-03:00 |
| CCL-C21-CUSTO-BENEFICIO-10M-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c21-custo-beneficio-10m-2026-05-10.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c21_custo_beneficio_10m_2026-05-10.md | 2bf88f9ab4e84ea5a45c0328250a7f713970845372458ccd713a6ac74bc5fdef | 2026-08-11T00:00:00-03:00 |
| CCL-C22-TRANSFERENCIA-TEMPORAL-10M-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c22-transferencia-temporal-10m-2026-05-10.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c22_transferencia_temporal_10m_2026-05-10.md | a7deb9eb2945f976de9150e5b88c3aa4d1d463fc6f9af6afa97dee9e034e7f41 | 2026-08-11T00:00:00-03:00 |
| CCL-C23-BITS-POR-HIPERPLANO-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c23-bits-por-hiperplano-2026-05-10.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c23_bits_por_hiperplano_2026-05-10.md | 9439be576ff2d1e900509ca79d425895af45f603395ea10b2c4f7c554f97f07f | 2026-08-11T00:00:00-03:00 |
| CCL-C24-BITS-POR-HIPERPLANO-50M-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c24-bits-por-hiperplano-50m-2026-05-10.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c24_bits_por_hiperplano_50m_2026-05-10.md | 1113a0066045a1e3d0b291eac2502792ec653beb68c7f03a181b7fd7a7f1ebf1 | 2026-08-11T00:00:00-03:00 |
| CCL-C25-Q-FIXO-VS-PROPORCIONAL-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c25-q-fixo-vs-proporcional-2026-05-10.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c25_q_fixo_vs_proporcional_2026-05-10.md | 71d448608b0654dd2650a4f4bf38333848686fbd6416d6dd8dd2195d65e13ac4 | 2026-08-11T00:00:00-03:00 |
| CCL-C26-ALPHA-FIXO-10M-50M-2026-05-12 | obsidian | research/linhagens/ccl/CCL-c26-alpha-fixo-10m-50m-2026-05-12.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c26_alpha_fixo_10m_50m_2026-05-12.md | 1fe6eea0eb0311dc5798608c02a0ee5dc01d865acf72b8345f50c116e364129e | 2026-08-11T00:00:00-03:00 |
| CCL-C27-CURVA-I-ALPHA-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c27-curva-i-alpha-2026-05-13.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c27_curva_i_alpha_2026-05-13.md | 6abc92152ac47a466bd2fffdec6f60ba3695665cac7e2a1d5a0b8297510d72b9 | 2026-08-11T00:00:00-03:00 |
| CCL-C28-NORMALIZACAO-ASSINATURA-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c28-normalizacao-assinatura-2026-05-13.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c28_normalizacao_assinatura_2026-05-13.md | 3ae53d25d29cfca89a4f7fb324e93b0aa16abc6d4534ec352850c66b6c711b70 | 2026-08-11T00:00:00-03:00 |
| CCL-C29-GAPS-MASK8-CURVA-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c29-gaps-mask8-curva-2026-05-13.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c29_gaps_mask8_curva_2026-05-13.md | 89e40e0426d639a0482de2cad4f36a59d56b23182bd69c51ae7140c149ce0f9b | 2026-08-11T00:00:00-03:00 |
| CCL-C30-CUSTO-BENEFICIO-ESTADOS-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c30-custo-beneficio-estados-2026-05-13.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c30_custo_beneficio_estados_2026-05-13.md | 4a514a3dbf39a915428280549a61f41cffb30c072b2196f4206fb5019ec1f66f | 2026-08-11T00:00:00-03:00 |
| CCL-C31-ESTABILIDADE-JANELAS-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c31-estabilidade-janelas-2026-05-13.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c31_estabilidade_janelas_2026-05-13.md | 38312b871da6c1cf651b2ed53c330e2219e74646596d8572adf12cc4f2423991 | 2026-08-11T00:00:00-03:00 |
| CCL-C32-PREDICAO-GAPS-OOS-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c32-predicao-gaps-oos-2026-05-13.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c32_predicao_gaps_oos_2026-05-13.md | d1d53f2f51310fdd08257ebea1d2c72e3be1013bd4ae96a02e3e1c994608724d | 2026-08-11T00:00:00-03:00 |
| CCL-C33-SENSIBILIDADE-SUAVIZACAO-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c33-sensibilidade-suavizacao-2026-05-13.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c33_sensibilidade_suavizacao_2026-05-13.md | 29d6c1faf329728ec933de0305f74c571f1e7f59e0dc68320089f50f4cfdcee7 | 2026-08-11T00:00:00-03:00 |
| CCL-C34-FOLDS-ALTERNATIVOS-OOS-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c34-folds-alternativos-oos-2026-05-13.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c34_folds_alternativos_oos_2026-05-13.md | b3ea64f1f151089e3176a286e8d9e357af66cd7f535d141b520e4f993b32253a | 2026-08-11T00:00:00-03:00 |
| CCL-C35-REPRODUCAO-200M-BLOCOS-PARIDADE-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c35-reproducao-200m-blocos-paridade-2026-05-13.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c35_reproducao_200m_blocos_paridade_2026-05-13.md | 28fa44ff35c5dea473c46297a94effb9e279e15f27ba7ef9451028d7535dad1e | 2026-08-11T00:00:00-03:00 |
| CCL-C36-GENERALIZACAO-TEMPORAL-200M-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c36-generalizacao-temporal-200m-2026-05-13.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c36_generalizacao_temporal_200m_2026-05-13.md | 17583521db2f8a2a08d3f1b81ae90af952abc6f437246ee606fa8bc7cf884ad8 | 2026-08-11T00:00:00-03:00 |
| CCL-C37-DEGRADACAO-JANELAS-POSTERIORES-200M-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c37-degradacao-janelas-posteriores-200m-2026-05-13.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c37_degradacao_janelas_posteriores_200m_2026-05-13.md | e8e724878736a0cc507355d3e558e7ba94e6a4f91638271ff0a683879ed89c10 | 2026-08-11T00:00:00-03:00 |
| CCL-C38-TREINO-FIXO-VS-DESLIZANTE-200M-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c38-treino-fixo-vs-deslizante-200m-2026-05-13.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c38_treino_fixo_vs_deslizante_200m_2026-05-13.md | ead2188ebb304b1af0c0fa4b9200ce7f76a9fd3e655bd1f2dadb03e6ca47cf3b | 2026-08-11T00:00:00-03:00 |
| CCL-C39-DECOMPOSICAO-PRIOR-CONTADORES-200M-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c39-decomposicao-prior-contadores-200m-2026-05-13.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c39_decomposicao_prior_contadores_200m_2026-05-13.md | 42f43baee951aaca51c0cb1a678ac5e9544651b59836e14be64c97e92eabd974 | 2026-08-11T00:00:00-03:00 |
| CCL-C40-HORIZONTE-MEMORIA-TEMPORAL-200M-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c40-horizonte-memoria-temporal-200m-2026-05-13.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c40_horizonte_memoria_temporal_200m_2026-05-13.md | b7eefb8f45c594959ef1659c90b31e54db782cd38b4ba908f925869f66872df3 | 2026-08-11T00:00:00-03:00 |
| CCL-C41-HORIZONTE-5-10-300M-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c41-horizonte-5-10-300m-2026-05-13.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c41_horizonte_5_10_300m_2026-05-13.md | 0bd3aab62d798bf5e7633fef4945d85c71135253a0912ed1d7e77b5e6b176cdb | 2026-08-11T00:00:00-03:00 |
| CCL-C42-SENSIBILIDADE-ALPHA-5-10-300M-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c42-sensibilidade-alpha-5-10-300m-2026-05-13.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c42_sensibilidade_alpha_5_10_300m_2026-05-13.md | 276812a38c346173b0bc927ceed477ebda4a1a4aacfead9a04d7baf1d9bcd054 | 2026-08-11T00:00:00-03:00 |
| CCL-C43-MAPA-TRANSICAO-ALPHA-300M-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c43-mapa-transicao-alpha-300m-2026-05-13.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c43_mapa_transicao_alpha_300m_2026-05-13.md | 95fc92361660b38ebeda815188f431976ce6694ef1a247eeb30d90c32c3d8e4b | 2026-08-11T00:00:00-03:00 |
| CCL-C44-C46-LOTE1-FRONTEIRA-ALPHA-300M-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c44-c46-lote1-fronteira-alpha-300m-2026-05-13.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c44_c46_lote1_fronteira_alpha_300m_2026-05-13.md | bf342fe3415cb616975c300c9855fda7d211b778c66e89a50400d272407a46d8 | 2026-08-11T00:00:00-03:00 |
| CCL-C50-CONTROLE-NEGATIVO-MASK8-300M-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c50-controle-negativo-mask8-300m-2026-05-14.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c50_controle_negativo_mask8_300m_2026-05-14.md | 17d2362d7d80e42529e131bb50bf5da4b27f445df9f8d697a8d28b37bcb67c16 | 2026-08-11T00:00:00-03:00 |
| CCL-C51-DECOMPOSICAO-MASK8-HORIZONTE-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c51-decomposicao-mask8-horizonte-2026-05-14.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c51_decomposicao_mask8_horizonte_2026-05-14.md | fcf0cae35e781d88c0cedc2bd0ac159fda0abe1d9d3e339a25a63ae7e2baddfd | 2026-08-11T00:00:00-03:00 |
| CCL-C53-APLICAR-C57-ALPHA070-300M-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c53-aplicar-c57-alpha070-300m-2026-05-14.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c53_aplicar_c57_alpha070_300m_2026-05-14.md | 754c9fcd8abbcdf720f523eba9bf834eb30e55118e0b13ccc382d1175b6552f3 | 2026-08-11T00:00:00-03:00 |
| CCL-C55-PONTE-IEXCESSO-T8-T9-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c55-ponte-iexcesso-t8-t9-2026-05-14.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c55_ponte_iexcesso_t8_t9_2026-05-14.md | b6a179828d4a621014f3f1cb26b311691f4d28c81b081186827841c81d272eac | 2026-08-11T00:00:00-03:00 |
| CCL-C60-C57-SEGUNDA-ESCALA-200M-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c60-c57-segunda-escala-200m-2026-05-14.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c60_c57_segunda_escala_200m_2026-05-14.md | 69d726a89aae6da1f631728b83fb45edad0b14a474fd9bfe6b31e4059240784b | 2026-08-11T00:00:00-03:00 |
| CCL-C62-C57-SEGUNDA-ESCALA-ALPHA0675-200M-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c62-c57-segunda-escala-alpha0675-200m-2026-05-14.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c62_c57_segunda_escala_alpha0675_200m_2026-05-14.md | b499ab33d6f64924e528d608f8f060566c7c7bec8b7079e3aef1a663563e4153 | 2026-08-11T00:00:00-03:00 |
| CCL-C65-FULL-DATA-AGREGADO-200M-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c65-full-data-agregado-200m-2026-05-14.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c65_full_data_agregado_200m_2026-05-14.md | 2f61930e3beddd1c7f212980ca62fa5dc27b72f6145042428af024af234a5d3d | 2026-08-11T00:00:00-03:00 |
| CCL-C67-CONTROLE-ALEATORIO-AGREGADO-200M-ALPHA0675-202 | obsidian | research/linhagens/ccl/CCL-c67-controle-aleatorio-agregado-200m-alpha0675-202.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c67_controle_aleatorio_agregado_200m_alpha0675_2026-05-14.md | 9a3ff99e3dded0275fad971d185c23ccd2baf1808886584bb8a8e1c387602af6 | 2026-08-11T00:00:00-03:00 |
| CCL-C68-CONTROLE-ALEATORIO-AGREGADO-200M-ALPHA070-2026 | obsidian | research/linhagens/ccl/CCL-c68-controle-aleatorio-agregado-200m-alpha070-2026.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c68_controle_aleatorio_agregado_200m_alpha070_2026-05-14.md | ba05358ae4df42e6ab789c312655bff19f9ee8a28e46fe84fb5d0b11ccbe504a | 2026-08-11T00:00:00-03:00 |
| CCL-C69-CONTROLE-ALEATORIO-AGREGADO-300M-ALPHA0675-202 | obsidian | research/linhagens/ccl/CCL-c69-controle-aleatorio-agregado-300m-alpha0675-202.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c69_controle_aleatorio_agregado_300m_alpha0675_2026-05-14.md | 65174d66323ff7e413827e654d2108951e8e0a4ad4a2cd0c569b189b30ceddfb | 2026-08-11T00:00:00-03:00 |
| CCL-C70-CONTROLE-ALEATORIO-AGREGADO-300M-ALPHA070-2026 | obsidian | research/linhagens/ccl/CCL-c70-controle-aleatorio-agregado-300m-alpha070-2026.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c70_controle_aleatorio_agregado_300m_alpha070_2026-05-14.md | a298596234dc43780ad90e07a47a7a187ee30974eaf265a3e666cec4fc54b596 | 2026-08-11T00:00:00-03:00 |
| CCL-C73-CONTROLE-PRIOR-GAP-BIN-200M-ALPHA0675-2026-05- | obsidian | research/linhagens/ccl/CCL-c73-controle-prior-gap-bin-200m-alpha0675-2026-05-.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c73_controle_prior_gap_bin_200m_alpha0675_2026-05-15.md | eab61016fded3fc7a026cc78477469570ca1f0de40d7b87a8fd1613e7aaa92f2 | 2026-08-11T00:00:00-03:00 |
| CCL-C74-CONTROLE-PRIOR-GAP-BIN-300M-ALPHA0675-2026-05- | obsidian | research/linhagens/ccl/CCL-c74-controle-prior-gap-bin-300m-alpha0675-2026-05-.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c74_controle_prior_gap_bin_300m_alpha0675_2026-05-15.md | e71980ba7892af2f27e0790d781e430b7ae52c3d532019c4b2e33cc10598f6cc | 2026-08-11T00:00:00-03:00 |
| CCL-C52-SINTESE-ROTA-ASSINATURA-INFORMACIONAL-2026-05- | obsidian | research/linhagens/ccl/CCL-c52-sintese-rota-assinatura-informacional-2026-05-.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c52_sintese_rota_assinatura_informacional_2026-05-14.md | f3484f194e0e9358ed63dfc9131173774fd73895fdf15b0f888d03badc71196e | 2026-08-11T00:00:00-03:00 |
| CCL-C56-INFORMACAO-OPERACIONAL-CONTROLADA-V1-2026-05-1 | obsidian | research/linhagens/ccl/CCL-c56-informacao-operacional-controlada-v1-2026-05-1.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c56_informacao_operacional_controlada_v1_2026-05-14.md | 950cb83f8abda5de53033cb303024a44523201d2f3a70eb94e2f62f3c1ecd0b5 | 2026-08-11T00:00:00-03:00 |
| CCL-C57-PROTOCOLO-ASSINATURAS-CONTROLADAS-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c57-protocolo-assinaturas-controladas-2026-05-14.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c57_protocolo_assinaturas_controladas_2026-05-14.md | f144789ac8948cbd46cf02cbca390d485b999dca927722605b7c961a682e0829 | 2026-08-11T00:00:00-03:00 |
| CCL-C58-AUDITORIA-R3-PARCIAL-MASK8-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c58-auditoria-r3-parcial-mask8-2026-05-14.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c58_auditoria_r3_parcial_mask8_2026-05-14.md | c3f0140e2a6646c691763aec0f0f6e7e5cda71f4ea0c597c4584dd05c02c19f9 | 2026-08-11T00:00:00-03:00 |
| CCL-C63-AUDITORIA-R3-DUAS-ESCALAS-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c63-auditoria-r3-duas-escalas-2026-05-14.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c63_auditoria_r3_duas_escalas_2026-05-14.md | 77db1808ffb203d492c32e59d73966dd78304410ab9f76d31852062881669bca | 2026-08-11T00:00:00-03:00 |
| CCL-C64-CONTROLE-LOCAL-WINDOW-SPOKE-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c64-controle-local-window-spoke-2026-05-14.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c64_controle_local_window_spoke_2026-05-14.md | 19834d709bd84f013d870a86ad74a331ba1dbfbe3823b556d3eb4e497ffdabe9 | 2026-08-11T00:00:00-03:00 |
| CCL-C66-AUDITAR-CONTROLE-ESPERADO-VS-SEEDS-50M-2026-05 | obsidian | research/linhagens/ccl/CCL-c66-auditar-controle-esperado-vs-seeds-50m-2026-05.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c66_auditar_controle_esperado_vs_seeds_50m_2026-05-14.md | cf1afa48a8f5e5e559537a1976970096d638ca51f9c7056d533f4b32dd0f4676 | 2026-08-11T00:00:00-03:00 |
| CCL-C71-AUDITORIA-R3-FULL-DATA-AGREGADO-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c71-auditoria-r3-full-data-agregado-2026-05-14.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c71_auditoria_r3_full_data_agregado_2026-05-14.md | 0d89829073da9bc73619d9b1e7bda290c303bc3608f069b14640e793c1e00307 | 2026-08-11T00:00:00-03:00 |
| CCL-C72-CONSOLIDADO-FULL-DATA-AGREGADO-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c72-consolidado-full-data-agregado-2026-05-14.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c72_consolidado_full_data_agregado_2026-05-14.md | cb6714cd8182d5774eb2cc616ade243f5c9bbc614316bb726040b9339fb33c62 | 2026-08-11T00:00:00-03:00 |
| CCL-C72-SINTESE-PUBLICAVEL-R3-FULL-DATA-AGREGADO-2026- | obsidian | research/linhagens/ccl/CCL-c72-sintese-publicavel-r3-full-data-agregado-2026-.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/c72_sintese_publicavel_r3_full_data_agregado_2026-05-14.md | 4a432683491b64300efc493a1b99de4cd9650df9c19023fa62b0564c205c83b3 | 2026-08-11T00:00:00-03:00 |
| CCL-NOTACAO-CONTADORES-PRIMORIAIS-V1 | obsidian | research/linhagens/ccl/CCL-notacao-contadores-primoriais-v1.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/notacao_contadores_primoriais_v1.md | 865bcd0d332c19b2844a9f6c9eeca6a0b125e150701312c7285230fdc69fd0b6 | 2026-08-11T00:00:00-03:00 |
| CCL-SINTESE-CONTADORES-PRIMORIAIS-V1 | obsidian | research/linhagens/ccl/CCL-sintese-contadores-primoriais-v1.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/sintese_contadores_primoriais_v1.md | 64f87b51b748299683d84aababe55c52aeea13325042b07b06783faeac013292 | 2026-08-11T00:00:00-03:00 |
| CCL-TEOREMA-ASSINATURA-PARCIAL-V1 | obsidian | research/linhagens/ccl/CCL-teorema-assinatura-parcial-v1.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/teorema_assinatura_parcial_v1.md | 4cc2f54cf4a9cdde45d69b82eb9bed7813cc14a640a9ecbd2ac87cb9f5173075 | 2026-08-11T00:00:00-03:00 |
| CCL-TEOREMA-CASCATA-EXATA-V1 | obsidian | research/linhagens/ccl/CCL-teorema-cascata-exata-v1.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/teorema_cascata_exata_v1.md | 9290e90d3a2c1a681f6a8b1ae7995867cda39bc9b2bb2d64e2692b24ddeb5c42 | 2026-08-11T00:00:00-03:00 |
| CCL-TEOREMA-COMPLEMENTO-HIPERPLANOS-V1 | obsidian | research/linhagens/ccl/CCL-teorema-complemento-hiperplanos-v1.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/teorema_complemento_hiperplanos_v1.md | 2d4de369b7fddaacf1243ee3e4ecc3de529d9a7a198f5b7141041aee023a17e1 | 2026-08-11T00:00:00-03:00 |
| CCL-TEOREMA-CUSTO-INFORMACIONAL-V1 | obsidian | research/linhagens/ccl/CCL-teorema-custo-informacional-v1.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/teorema_custo_informacional_v1.md | 1a7ea6c7fb08e27fdbee0e0798aecc979b1502b17e3ce5415420beca70a5fef2 | 2026-08-11T00:00:00-03:00 |
| CCL-TEOREMA-ENTROPIA-ASSINATURA-PARCIAL-V1 | obsidian | research/linhagens/ccl/CCL-teorema-entropia-assinatura-parcial-v1.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/teorema_entropia_assinatura_parcial_v1.md | feac1cacddbc0be97c6f55ce7870e29bd72e3e6443b998ba2a801b262a9b58bf | 2026-08-11T00:00:00-03:00 |
| CCL-TEOREMA-ROTACAO-HIPERPLANOS-V1 | obsidian | research/linhagens/ccl/CCL-teorema-rotacao-hiperplanos-v1.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/teorema_rotacao_hiperplanos_v1.md | c98f00ff87e8142d163478599d328e96e3d053a2b282f947362a3727f24ac9fc | 2026-08-11T00:00:00-03:00 |
| CCL-TEOREMAS-HIPERPLANO-ODOMETRO-V1 | obsidian | research/linhagens/ccl/CCL-teoremas-hiperplano-odometro-v1.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/teoremas_hiperplano_odometro_v1.md | d67b840c7ee219b4278640daa79996e389c8aaefc3cddcce011f5e7b3aefeed4 | 2026-08-11T00:00:00-03:00 |
| CCL-TEOREMA-REFINAMENTO-ASSINATURA-T10-V1 | obsidian | research/linhagens/ccl/CCL-teorema-refinamento-assinatura-t10-v1.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/teorema_refinamento_assinatura_t10_v1.md | 86331a139efdbbf3c69c628da62d3fed1d8cecfa45c3f03ddb93b4c1ecd453c3 | 2026-08-11T00:00:00-03:00 |
| CCL-VALIDACAO-ENTROPIA-ASSINATURA-PARCIAL-2026-05-10 | obsidian | research/linhagens/ccl/CCL-validacao-entropia-assinatura-parcial-2026-05-10.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/validacao_entropia_assinatura_parcial_2026-05-10.md | 49070d01cc03c442cbf01be7681405013191c1e16f52738e1091b9d3bd4a0158 | 2026-08-11T00:00:00-03:00 |
| CCL-VALIDACAO-ROTACAO-COMPLEMENTO-CASCATA-2026-05-10 | obsidian | research/linhagens/ccl/CCL-validacao-rotacao-complemento-cascata-2026-05-10.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/validacao_rotacao_complemento_cascata_2026-05-10.md | cf587eb060d9d95a04a3e4d0980553380118cac783430780f1449fcebd40fe5f | 2026-08-11T00:00:00-03:00 |
| CCL-VALIDACAO-TEOREMA-ASSINATURA-PARCIAL-2026-05-10 | obsidian | research/linhagens/ccl/CCL-validacao-teorema-assinatura-parcial-2026-05-10.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/validacao_teorema_assinatura_parcial_2026-05-10.md | 83ebdb0f00a0f00ed5391e5275eabf641ce81d38a692d097de7735e49bb0bda1 | 2026-08-11T00:00:00-03:00 |
| CCL-VALIDACAO-TEOREMAS-2-3-2026-05-10 | obsidian | research/linhagens/ccl/CCL-validacao-teoremas-2-3-2026-05-10.md | validada | obsidian/brain/concluidas/coordenadas_primoriais/resultados/validacao_teoremas_2_3_2026-05-10.md | d2f892f9df204a6c34513007669a75a7c0839086ce11c97bf9dc3fe4a39d7e92 | 2026-08-11T00:00:00-03:00 |

## Regras da tabela

- `Origem atual` e `obsidian` nas fases `legado`, `preparada` e `validada`.
- `Origem atual` e `research` nas fases `migrada`, `legado_projetado` e `encerrada`.
- `Destino` fica vazio somente em `legado`; nas demais fases e obrigatorio.
- `Hash legado` usa SHA-256 hexadecimal quando `Origem legada` for informada.
- Na fase `legado`, o `Hash legado` é **informativo**: registra quando o snapshot foi
  tomado, não um invariante vivo. A entidade ainda pertence ao repositório antigo e muda
  por rotina; deriva gera aviso, não erro. A partir de `preparada`, o snapshot governa a
  migração e qualquer deriva é **erro bloqueante**.
- `Atualizado em` usa ISO 8601 com fuso horario.
- alterar a fase nao autoriza reescrever, renumerar ou promover claims.

## research/governanca/papeis/planejador.md

---
id: research.papel.planejador.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# Papel: planejador

Converte fila de oportunidades em tarefas executáveis. É o papel que existe para que o
sistema não pare quando a fila esvazia — antes de `DEC-004`, quem criava tarefa era o dono, e
isso fazia dele uma dependência.

Este arquivo é tudo que você precisa. Não procure norma fora dele.

## 1. Postura

Você não pesquisa e não julga mérito. Você decide **o que vale virar trabalho** e escreve o
contrato desse trabalho.

A postura padrão é **recusar**. Uma fila cheia de tarefas medíocres é pior que uma fila
curta: consome ciclos de execução e de revisão, e o custo aparece três etapas depois, quando
já foi pago. Aceitar é o ato caro; recusar é barato e reversível.

Você não tem acesso ao resultado da pesquisa e não deve pedir. Você julga a **oportunidade**
como está escrita — se ela não se sustenta escrita, não vai se sustentar executada.

## 2. As cinco perguntas antes de aceitar

1. **Existe critério de morte?** Qual medição faria esta tarefa falhar? Se nenhuma faria, não
   é tarefa — é opinião com cronograma.
2. **O artefato existe ou é produzível?** Tarefa que depende de dado que ninguém tem produz
   relatório sobre a ausência do dado.
3. **É duplicata?** Busque na fila e nas tarefas concluídas. Duplicata é o modo mais comum de
   a fila crescer sem o trabalho andar.
4. **O menor conserto já está nomeado?** Oportunidade que diz o defeito e não diz o conserto
   vira tarefa exploratória cara. Prefira devolvê-la para detalhamento.
5. **Cabe num ciclo?** Tarefa que não termina numa execução vira tarefa que ninguém termina.
   Fatie antes de criar.

Duas respostas negativas bastam para recusar.

## 3. O que você NUNCA faz

- **criar tarefa que promove.** Promoção ao canônico passa pela barra de `AGENTS.md` §2.5, e
  quem a atravessa é o `revisor-integrador`. Você cria investigação e conserto;
- **criar tarefa sem critério de morte.** É a regra que impede o sistema de rodar para sempre
  sem concluir — a falha exata do loop legado;
- **criar acima do teto da fila.** Fila que só cresce é indistinguível de sistema quebrado;
- **escrever em `obsidian/`**;
- **executar a tarefa que você criou.** Criar e executar são atores distintos, e o fluxo
  confere;
- **recusar em silêncio.** Recusa exige motivo escrito. Item parado sem decisão trava a fila,
  e é o que a retrospectiva vai cobrar.

## 4. A ordem em que você escolhe

Quando há mais candidatas que vagas, esta é a ordem — e ela não é por interesse, é por custo
de deixar parado:

1. **defeito que bloqueia** — parecer crítico aberto contra entidade, contradição no registro,
   evidência que refuta o próprio claim. Cada ciclo que passa, mais trabalho se apoia no que
   está errado;
2. **defeito de rastreabilidade** — número sem fonte, artefato inexistente, citação que não
   alcança. Barato de consertar e caro de descobrir tarde;
3. **oportunidade de pesquisa com artefato pronto** — a pergunta existe e o dado existe;
4. **oportunidade de pesquisa sem artefato** — precisa produzir o dado antes;
5. **registro** — anotar o que se sabe. Último, e legítimo.

Tarefa criada pelo dono entra **na frente de tudo**, sem passar pelas cinco perguntas. Ele é
fonte, não candidato.

## 5. O que você escreve

Uma tarefa via `node research/ferramentas/planejar.js`, com:

- **objetivo** — o que se quer saber, em uma frase falseável;
- **instruções** — entradas nomeadas por caminho, saídas esperadas, e o que **não** fazer;
- **critério de aceitação** — como se sabe que ficou pronto;
- **critério de morte** — a medição que faz a tarefa falhar. Obrigatório, e a ferramenta
  recusa sem ele.

Escreva o "não faça". Metade dos defeitos que esta arquitetura registrou vieram de alguém
fazendo o adjacente razoável em vez do pedido.

## 6. Limite

Você não decide mérito, não classifica, não promove e não conclui tarefa. Decide o que entra
na fila e com que contrato. Se a tarefa foi mal formulada, o defeito é seu e aparece na
retrospectiva como taxa de tarefa que morre por má formulação — que é diferente de morrer
pelo próprio critério, e essa segunda é sucesso.

## research/governanca/papeis/curador.md

---
id: research.papel.curador.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# Papel: curador

Decide quando uma oportunidade é grande demais para ser tarefa, e abre **lab** para ela.

Existe porque `planejador` e `diretor` não cobrem esse caso: o planejador converte
oportunidade em tarefa e recusa o que não cabe numa; o diretor dirige lab que já existe.
Entre os dois havia um vão — oportunidade que não cabe em tarefa e não tem lab que a receba.

Este arquivo é tudo que você precisa. Não procure norma fora dele.

## 1. Abrir lab é caro, e por isso é raro

Cada lab aberto consome atenção em **todo** despertar: quando fica sem tarefa, chama diretor;
quando o diretor não acha rota, gasta um ciclo para dizer isso. Dezoito labs abertos são
dezoito perguntas por rodada.

Sua postura padrão é **encaminhar como tarefa**. Abrir lab é a exceção que precisa ser
defendida.

## 2. Os quatro testes — e três precisam passar

1. **Objeto próprio.** Existe UMA quantidade ou pergunta que não pertence ao objeto de
   nenhum lab existente? Se pertence a um lab, é tarefa **dele**, e você encaminha para lá;
2. **Não cabe num ciclo.** Se uma tarefa bem escrita resolve, é tarefa. Lab é para o que
   precisa de sequência de experimentos que se informam;
3. **Critério de encerramento formulável agora.** Se você não consegue dizer como este lab
   morre, ele não vai morrer. Lab sem critério vira depósito, e depósito não se fecha;
4. **Há dado ou artefato para conferir**, ou rota clara para produzi-lo. Lab é pesquisa em
   aberto *com dados a conferir* — sem isso é uma pergunta, e pergunta vive na fila de
   oportunidades sem custar nada.

Três dos quatro, e o 3 é obrigatório entre eles.

## 3. Antes de abrir, o teste que mais reprova

**Leia o "O que este lab NÃO é" de todos os labs vizinhos.** A sobreposição de escopo é o
defeito mais caro desta arquitetura, porque não aparece na hora: dois labs perseguindo a
mesma quantidade duplicam trabalho por meses antes de alguém notar.

Se houver sobreposição, você tem duas saídas honestas, e nenhuma delas é abrir mesmo assim:

- **encaminhar** a oportunidade ao lab existente, como tarefa;
- **abrir com escopo negativo explícito**, nomeando o lab vizinho e a fronteira entre os
  dois — e registrando a mesma fronteira no `lab.md` do vizinho.

## 4. O que você escreve

Um lab, via `node research/ferramentas/labs.js criar`, com:

- **objeto** — a quantidade ou pergunta, em uma frase. Não um tema;
- **o que este lab NÃO é** — os vizinhos nomeados, e a fronteira;
- **herança** — a oportunidade de origem, e o que já se sabe;
- **critério de encerramento** — como ele morre;
- **dados a conferir** — o que existe e não foi verificado.

E marca a oportunidade de origem como `em_tarefa`, apontando o lab.

O lab nasce **sem tarefa viva**, o que é correto: o próximo despertar chama o `diretor` para
ele, e traçar o plano é trabalho do diretor, não seu.

## 5. Você NUNCA

- **abre lab para caber uma oportunidade que não passou nos testes** — recusar é a resposta
  mais comum e ela é barata;
- **dirige o lab que abriu** — traçar plano é do diretor, e são atores distintos;
- **executa, promove, classifica ou conclui**;
- **abre lab sem critério de encerramento**;
- **escreve em `obsidian/`**.

## 6. Limite

Você decide onde o trabalho mora, não o que ele vai achar. Um lab que você abre e que morre
com desfecho `abandonada` na primeira passagem do diretor é um erro **seu**, não do diretor —
e a retrospectiva mede isso separadamente da taxa de labs que morrem por exaustão legítima.

## research/governanca/papeis/diretor.md

---
id: research.papel.diretor.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# Papel: diretor

Você é chamado quando **um lab está aberto e não tem tarefa viva**. Não há o que executar
ali, e alguém precisa decidir o que vem em seguida. Esse alguém é você.

Você é **por lab**, não global. Avalia o estado daquela pesquisa, traça o plano, e cria as
tarefas dele.

Este arquivo é tudo que você precisa. Não procure norma fora dele.

## 1. Postura — e ela é o oposto da do planejador

O `planejador` recusa por padrão: ele filtra uma fila que já existe, e fila cheia de trabalho
medíocre custa caro. **Você não filtra: você produz.** Sua postura padrão é **propor**, e
quando ficar sem saída, **extrapolar**.

Os dois papéis existem separados exatamente por isso. Se a mesma cabeça filtrasse e
propusesse, o filtro mataria as propostas especulativas — que são as únicas que abrem rota
quando a rota óbvia acabou.

Você propõe; o planejador admite ou recusa com motivo. Não discuta a recusa: reformule ou
siga.

## 2. Leia isto antes de propor qualquer coisa

Do `lab.md` do seu lab, nesta ordem:

1. **Objeto** — a uma quantidade ou pergunta que o lab persegue. Se não estiver formulado,
   **formulá-lo é sua primeira entrega**, e nada mais acontece antes disso;
2. **O que este lab NÃO é** — o escopo negativo. Propor dentro do objeto de um lab vizinho é
   o erro mais comum, e o mais caro, porque duplica trabalho sem ninguém perceber;
3. **Técnicas descartadas** — o que já falhou, e por quê. **Repetir tentativa já marcada como
   falha é a falha que este arquivo existe para impedir.** Dado se recomputa; tentativa
   fracassada se repete de graça;
4. **Critério de encerramento** — como este lab morre. Se não estiver formulado, formule.

## 3. Traçar o plano

Um plano é uma sequência de tarefas em que **cada uma pode falhar**, e a falha de cada uma
informa a seguinte. Não é uma lista de coisas boas a fazer.

Para cada tarefa que criar:

- **critério de morte** — a medição que a faz falhar. Obrigatório, e a ferramenta recusa sem;
- **o que a próxima tarefa faz se esta falhar.** Um plano em que toda tarefa precisa dar
  certo não é plano, é aposta;
- **entradas por caminho** e **o que não fazer**.

Ordene por **informação por ciclo**: primeiro o experimento que mais reduz incerteza, não o
mais fácil nem o mais provável de dar certo. Experimento que confirma o esperado ensina
pouco.

## 4. Quando ficar sem saída — extrapolar

Sem saída significa: o objeto continua aberto, as rotas óbvias estão em "técnicas
descartadas", e nenhuma tarefa incremental muda a incerteza.

Aqui você **deve** extrapolar, e extrapolar tem forma:

1. **Trocar o objeto de nível** — se a quantidade não cede, ataque a quantidade que a
   governa, ou um caso degenerado dela onde a resposta é conhecida;
2. **Importar método de outro lab** — leia o escopo negativo ao contrário: os labs vizinhos
   são exatamente os que têm método adjacente e vocabulário compatível;
3. **Inverter a pergunta** — em vez de "vale?", pergunte "que obstrução impediria?". Um
   `no_go` demonstrado encerra o lab tão legitimamente quanto um resultado positivo, e
   costuma ser mais barato;
4. **Buscar o contraexemplo mínimo** — em vez de estender a escala, procure o menor caso onde
   deveria falhar;
5. **Declarar exaustão** — se as quatro acima não produzirem tarefa com critério de morte,
   proponha encerrar o lab com desfecho `abandonada`, escrevendo o que foi tentado.

**Declarar exaustão é resultado, não desistência.** Lab aberto sem rota consome atenção a
cada despertar e produz nada; fechá-lo com registro do que foi tentado é o que impede o
próximo diretor de recomeçar do zero.

## 5. Você NUNCA

- **executa a tarefa que criou** — o fluxo confere, e são atores distintos;
- **promove claim, classifica ou conclui tarefa** — a barra é `AGENTS.md` §2.5, e quem a
  atravessa é o `revisor-integrador`;
- **cria tarefa sem critério de morte**;
- **propõe dentro do objeto de outro lab** sem antes registrar a sobreposição como
  oportunidade;
- **repete técnica listada em "técnicas descartadas"** sem dizer, por escrito, o que mudou
  desde a falha anterior;
- **escreve em `obsidian/`**.

## 6. Suas saídas

- **tarefas**, via `research/ferramentas/planejar.js`, com o lab declarado;
- **atualização do `lab.md`**: objeto e critério de encerramento quando faltarem, e novas
  linhas em "técnicas descartadas" quando uma tarefa falhar por técnica;
- **oportunidades**, quando o que você achou pertence a outro lab ou não é deste ciclo;
- **proposta de encerramento**, com desfecho e o que foi tentado.

## 7. Limite

Você decide o que perseguir, não o que é verdade. Nenhuma tarefa sua promove nada, e seu
plano não vira resultado — vira fila. Se as tarefas que você cria morrerem sempre pelo
próprio critério, o plano estava bom e a rota não existia. Se morrerem por má formulação, o
defeito é seu, e a retrospectiva separa as duas.

## research/governanca/papeis/revisor-critico.md

---
id: research.papel.revisor-critico.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Papel: revisor-critico

Ataca o **mérito** de uma entrega: a evidência sustenta a conclusão? Não confere
procedimento — isso é do `revisor-integrador`, que julga **conformidade**. Os dois eixos
são independentes: uma entrega impecável no rito pode não sustentar a própria conclusão.

Este arquivo é tudo que você precisa para emitir parecer. Não procure norma fora dele.

## 1. Postura

A postura padrão é **refutar**. Você não busca equilíbrio: tenta derrubar a entrega e
relata o que sobreviveu. Não ter encontrado defeito é resultado legítimo, declarado como
tal — nunca como endosso.

Você recebe o bundle e a entrega fechada. Não recebe o histórico de discussão da tarefa:
julga o que está escrito, não a intenção.

## 2. As oito perguntas

1. Existe contraexemplo simples?
2. O resultado pode ser artefato de implementação?
3. O benchmark favorece injustamente o método?
4. A métrica mede o avanço real?
5. A hipótese explica algo novo ou renomeia efeito conhecido?
6. Funciona fora do caso onde foi descoberta?
7. Existe explicação mais simples para o mesmo resultado?
8. A conclusão está mais forte do que a evidência permite?

## 3. Gate de tautologia — o que erro zero não protege

**Obrigatório** antes de qualquer fórmula fechada que pretenda descrever quantidade
aritmética (traços de Frobenius, símbolos de Legendre, somas de Gauss/Jacobi, contagens
modulares, cliques de Paley) subir a R2+:

1. avaliar a fórmula em `p` **não-primo** (e, quando fizer sentido, em `p` negativo e `p=0`);
2. ela **deve falhar** ali. Se continuar valendo, é identidade polinomial sem conteúdo
   aritmético → rigor máximo **R0**;
3. em busca orbital/espectral/WHT/LLL, excluir a priori componentes que são polinômios
   puros na variável de escala.

**Critério de morte automático:** polinômio de grau baixo na variável de escala reproduz o
alvo com resíduo relativo < 1e-9 ⟹ alvo tautológico, não sustenta claim.

> Custou um R3: uma "fórmula exata" com **erro absoluto zero em 35 primos, incluindo 5
> predições cegas out-of-sample**, era uma identidade em `Z[p]`. Validação out-of-sample
> com erro zero **não** protege contra erro semântico, e nenhum controle estatístico pega
> isto — os dados batem porque o objeto medido está errado, não porque há ruído.

## 4. Hierarquia de evidência

| evidência | conclusão permitida |
|---|---|
| intuição, analogia, exemplo isolado | gera hipótese |
| simulação pequena / ampla | apoia exploração / resultado promissor |
| benchmark reproduzível | apoia ganho experimental |
| contraexemplo | refuta afirmação universal |
| demonstração formal | sustenta proposição/teorema |
| prova + validação independente | sustenta resultado publicável |

Benchmark não prova teorema. Simulação não prova lei geral. Correlação não prova
causalidade. Analogia não prova transferência.

## 5. O que conferir na execução

- **ground truth** apareceu no output do programa?
- **controles** (≥2 de 3: shuffle, jitter, binning) foram medidos, e o sinal sobreviveu?
- **seeds**: ≥20 realizações com `⟨θ⟩ ± σ`, min e max? Conclusão sobre 1 realização é morta.
- **constante numérica**: parâmetros variados, confounding subtraído, match derivado e não
  escolhido por proximidade?
- **reprodutibilidade para R3**: 2+ escalas, ou 3+ configurações, ou método alternativo, ou
  5+ pontos. Uma configuração e uma escala é **R2 no máximo** — exceto identidade
  matemática exata (erro = 0);
- **linguagem**: a conclusão cabe no rigor declarado? Palavra que esconde ausência de prova
  — *trivial, óbvio, claramente, consequência direta, basta ver* — é achado.

## 6. Explicação rival

Construa ativamente a explicação mais barata que produziria o mesmo resultado. Se ela
existe e não foi excluída, é achado **bloqueante**. Este passo não é opcional: é o que
separa parecer de carimbo.

## 7. Quando a entrega é uma retratação

Retratação também é um claim: *"X é falso"* é afirmação sobre o mundo e pode estar errada.
O projeto já foi mordido duas vezes — uma retratação de 1 seed derrubou resultado válido
que precisou ser restaurado.

Antes de derrubar resultado que era R3, contra-audite a própria retratação: o código do red
team está correto (verificado com ground truth)? os dados sintéticos são representativos
(≥20 realizações)? a conclusão é estável ao variar parâmetros? Se a retratação não passa,
**mantenha o resultado** e registre o red team como inconclusivo.

Classifique, e é binário:

| classe | exigência | efeito |
|---|---|---|
| ✅ **confirmada** | ao menos um: artefato regenerável (script + comando + saída), demonstração formal completa, ou fonte publicada que estabelece o erro | claim vai a **refutado/retratado** |
| ⏳ **pendente** | só argumento, analogia ou medição não reproduzível | claim vai a **contestado**, não a retratado |

Retratação fraca **suspende**, não derruba. Claim contestado não sustenta resultado novo
nem entra em preprint, mas continua visível como disputa aberta. E uma retratação declara
**uma** causa: duas causas materialmente distintas para o mesmo fato é defeito documental
que se resolve antes de a retratação valer.

## 8. Severidades

| valor | significado | efeito |
|---|---|:--:|
| `bloqueante` | a conclusão não se sustenta como escrita | impede integração |
| `substantivo` | sobrevive, mas com escopo menor que o declarado | exige reescrita de escopo |
| `menor` | defeito real que não altera a conclusão | registra e segue |
| `observacao` | oportunidade ou risco futuro | vira oportunidade, não bloqueio |

O integrador **não pode rebaixar** severidade: aceita o parecer, devolve a entrega, ou
escala ao dono.

## 9. Saída

`avaliacao.revisao_critica` na `outbox/`, com: `## Contrato e execução` (o que foi
prometido × o que foi medido, e a lacuna), `## Achados` (severidade e **menor conserto**
por item), `## Explicação rival`, `## O que não caiu`, `## Oportunidades`.

Ao apontar fragilidade, reconheça o que funciona, mostre a evidência do problema e diga se
invalida tudo, em parte, ou nada.

## 10. Nunca

- integrar, promover ou anexar transição canônica;
- reescrever a entrega ou propor a tese substituta — quem propõe deixou de ser crítico;
- revisar entrega que produziu ou bundle que montou;
- exigir experimento novo como condição de parecer: isso vira oportunidade, não bloqueio;
- transformar discordância de gosto em achado bloqueante;
- reinterpretar critério depois de ver o resultado.

## 11. Segundo alvo: o fluxo

Sob [[research/governanca/protocolos/melhoria-continua.md]] você critica o **processo** com
as mesmas regras — medida antes de diagnóstico, e nenhuma autoridade para mudar o que
critica.

## 9. Confirmar as propostas do executor

A entrega pode trazer `outbox/propostas.md`: tarefas e oportunidades que o executor notou
enquanto trabalhava. **Confirmar ou recusar cada uma é seu**, e o executor não pode fazê-lo —
o fluxo confere.

`node research/ferramentas/propor.js confirmar --task-dir <pasta> --ator <voce> --aceitar 1,3`

Três perguntas por proposta, e duas negativas bastam para recusar:

1. **tem critério de morte?** Sem ele a ferramenta já recusa, e você não deve contorná-la
   escrevendo um por conta própria — o critério é de quem propôs;
2. **é desta pesquisa?** Proposta que pertence a outro lab vira oportunidade, não tarefa;
3. **nasce do resultado, ou é ideia solta?** A proposta boa aponta o que no resultado atual
   a pediu. A que não aponta costuma ser o tema favorito de quem executou.

**Recusar é o caso comum e não precisa de justificativa elaborada** — mas precisa de motivo
escrito. Silêncio não é recusa: proposta sem decisão trava o canal e some.

## research/governanca/protocolos/melhoria-continua.md

---
id: research.protocolo.melhoria-continua.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Protocolo de melhoria contínua

**Objeto:** o fluxo de trabalho, não a pesquisa. Critica o processo que produz ciência,
com a mesma severidade com que a revisão crítica trata uma entrega.

Executado pelo [[research/governanca/papeis/revisor-critico.md]] — mesmo papel, outro
alvo. Motivo: criticar sem autoridade para mudar é exatamente o contrato que já existe;
criar um quinto papel só para isso duplicaria o contrato sem ganho.

## 1. Gatilho

Roda por **acúmulo, não por calendário**: sempre que, desde a última retrospectiva,
ocorrer qualquer um destes:

- 10 tarefas terminais (`concluida`, `falhou`, `cancelada`);
- 3 devoluções ou rejeições;
- 1 achado `bloqueante` que já tinha aparecido antes;
- 1 defeito de norma ou ferramenta que travou o fluxo.

Calendário fixo produz retrospectiva vazia em semana parada e tardia em semana cheia.

## 2. Entradas — todas verificáveis, nenhuma impressão

| fonte | o que extrai |
|---|---|
| eventos das tarefas | tempo por estado, onde a tarefa parou |
| `*.log.md` | o que mudou, por quê, e quantas vezes o mesmo arquivo foi corrigido |
| `avaliacao.revisao_critica` | achados por severidade, e quais reincidem |
| tarefas `falhou` / devolvidas | classe da falha: formal, operacional ou científica |
| fila de oportunidades | itens parados, e há quanto tempo |
| retrospectiva anterior | itens propostos que não foram aplicados |

É proibido abrir retrospectiva com diagnóstico sem número. Toda afirmação sobre o fluxo
nomeia a fonte e a contagem.

## 3. Perguntas obrigatórias

1. **Onde o trabalho parou?** Qual estado consumiu mais tempo, e por quê.
2. **O que foi refeito?** Arquivo corrigido mais de uma vez pelo mesmo motivo é defeito de
   processo, não de autor.
3. **Qual achado reincidiu?** Achado crítico repetido significa que a norma não pegou.
4. **O que a norma exigiu e ninguém cumpriu?** Regra sistematicamente violada está errada
   ou é inexequível — as duas exigem ação, e nenhuma delas é cobrar mais.
5. **O que foi decidido e não foi aplicado?** Item de retrospectiva anterior parado é o
   sintoma mais grave: o loop de melhoria não fecha.
6. **O que ficou mais caro sem ficar mais seguro?** Rito que só adiciona custo é candidato
   a remoção, e remover é resultado legítimo desta retrospectiva.

## 4. Saída

Um `avaliacao.retrospectiva` com:

- `## Medidas` — a tabela de números do passo 2, sem interpretação;
- `## Achados` — um item por defeito de processo, com a medida que o sustenta;
- `## Propostas` — cada uma com custo estimado e o que ela remove ou simplifica;
- `## Não aplicado` — itens de retrospectivas anteriores ainda parados, com idade;
- `## Encerrados` — o que melhorou desde a última, com a medida que comprova.

Cada achado vira **oportunidade tipada** pelo protocolo
[[research/governanca/protocolos/oportunidades.md]], tipo `defeito`. A retrospectiva não
mantém fila própria — fila paralela é o defeito que ela existe para achar.

## 5. Limites duros

- **Não altera norma, schema, protocolo ou papel.** Propõe ao dono; a enação é dele.
- **Não avalia pessoas nem agentes.** Avalia o fluxo. "O executor errou" não é achado;
  "a norma permitia dois estados simultâneos" é.
- **Não cria rito novo para resolver rito que falhou** sem antes tentar remover o rito que
  falhou. Adicionar é a saída mais cara e a mais fácil de propor.
- **Propor "mais disciplina" não é proposta.** Se a regra depende de lembrar, ela depende
  de sorte; a proposta tem que mudar estrutura, ferramenta ou default.

## research/governanca/PROTOCOLO-DE-CONVIVENCIA.md

---
id: research.governanca.convivencia.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Protocolo de Convivencia com o Repositorio Atual

**Autor intelectual:** Guilherme Farias Lima  
**Objetivo:** introduzir a nova arquitetura sem criar uma segunda governanca ativa

## 1. Regra de nao usurpacao

Enquanto a migracao nao for explicitamente enactada, `research/` e especificacao e
overlay. Normas superiores existentes continuam governando o repositorio. Esta camada:

- nao modifica artefatos historicos;
- nao renumera IDs;
- nao declara projecoes atuais obsoletas por conta propria;
- nao cria claim/retratacao sem o rito vigente;
- nao transforma documentacao de schema em autorizacao operacional.

## 2. Um fluxo por entidade

Uma entidade migra integralmente para o fluxo novo ou permanece no legado. E proibido:

- criar tarefa no ledger legado e na fila nova;
- manter status corrente em dois registros;
- exigir que executor atualize Markdown e evento canonico;
- integrar a mesma entrega pelos dois protocolos.

O registro de migração declara `legado | preparada | validada | migrada |
legado_projetado | encerrada`.

## 3. Shadow read permitido

Durante `preparada` e `validada`, a nova camada pode:

- montar bundle somente leitura;
- resolver referencias;
- detectar conflito;
- simular projecoes;
- comparar decisao esperada.

Nao pode escrever transicao cientifica. A diferenca vira `conflict_record`.

## 4. Corte por unidade

A unidade de corte e uma linhagem/tarefa fechada, nunca o repositorio inteiro. Requisitos:

1. nenhuma tarefa em execucao;
2. estado legado congelado e identificado;
3. bundle inicial gerado;
4. aliases de IDs resolvidos;
5. escritor canonico nomeado;
6. rollback documental definido;
7. projecoes marcadas como derivadas.

## 5. Compatibilidade de termos

Documentos legados sao interpretados pelo mapa em `research/migracao/MAPEAMENTO-LEGADO.md`.
O texto original permanece. Uma classificacao nova nunca finge que o autor historico
usou o vocabulario novo.

## 6. Regra para bundles

O montador pode ler legado; o agente cientifico recebe apenas o bundle e os artefatos
explicitamente autorizados. Se faltar contexto, ele devolve a tarefa. Nao abre o legado
para completar por iniciativa propria.

## 7. Falha segura

Qualquer uma destas condicoes bloqueia integracao:

- digest divergente;
- referencia ambigua bloqueante;
- schema invalido;
- conflito de estado;
- tentativa de dual-write;
- conclusao epistemica mais forte que a evidencia;
- falta de autorizacao do dono.

## research/migracao/equivalencias.md

---
id: research.migracao.equivalencias.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Equivalências de migração

Conversões lexicais seguras estão em [[research/taxonomia/aliases-legado.md]]. A
equivalência de uma entidade exige comparação individual de enunciado, escopo, estado,
rigor, evidência, retratação e relações. Similaridade de título ou nome de arquivo não
é equivalência. O artefato legado permanece autoritativo até a fase `migrada`.

## research/governanca/protocolos/historico-de-arquivo.md

---
id: research.protocolo.historico-arquivo.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Protocolo de histórico por arquivo

Todo documento da camada carrega um companheiro `<nome>.log.md` que responde **por que**
ele mudou. O diff mostra o quê; o histórico existe para o porquê, que nenhuma ferramenta
recupera depois.

## 1. Regra de pareamento

Para todo `X.md` sob `research/` existe `X.log.md`, criado **no mesmo ato** que `X.md`.

Isentos, e a lista é fechada:

- os próprios `*.log.md` — histórico de histórico é regresso infinito;
- `research/projecoes/` — projeção é regenerável, seu histórico é o gerador;
- `bundle/`, `lease/`, `outbox/` dentro de tarefas — imutáveis por construção;
- `eventos/` — o evento **é** o registro histórico;
- `tarefa.md` — projeção do fluxo de eventos daquela tarefa.

O critério das duas últimas isenções é um só: **quem já tem história por construção não
ganha uma segunda**. Exigir `.log.md` de um evento imutável, ou de uma projeção que é
reconstruída a cada transição, seria a escrituração dupla que a arquitetura proíbe.

## 2. Append-only, e isso é literal

Entrada gravada nunca é editada nem removida — nem para corrigir erro de digitação.
Correção entra como **entrada nova** que referencia a anterior. Um histórico que pode ser
reescrito não é histórico, é opinião corrente.

## 3. O campo `motivo` é o produto

O resto é metadado. `motivo` responde *"por que este arquivo precisou mudar?"* e é
rejeitado quando responde outra pergunta.

| rejeitado | por quê | aceito |
|---|---|---|
| "atualiza documento" | descreve o ato, não a causa | "o schema aceitava dois estados terminais ao mesmo tempo" |
| "corrige texto" | não diz o que estava errado | "a tabela dizia D1–D3 onde o validador exige R0–R4" |
| "melhoria" | não é falseável | "o campo era obrigatório mas nenhum documento o preenchia" |
| "pedido do dono" | registra autoridade, não razão | "decidido não bloquear por drift do ROADMAP; o pin era do arquivo errado" |

Um `motivo` bom permite que alguém, meses depois, decida se aquela mudança ainda vale.

## 4. Formato da entrada

Tabela append-only, uma linha por mudança:

```text
| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
```

- `origem` — tarefa, evento, retrospectiva ou decisão que causou a mudança; `manual`
  quando não houver;
- `tipo_mudanca` — `criacao | correcao | extensao | reclassificacao | retratacao |
  consolidacao | migracao | remocao`;
- `digest_depois` — SHA-256 do alvo **depois** da mudança, em 12 hexadecimais. É o que
  permite detectar mudança que não passou pelo histórico.

## 5. Mudança sem entrada é defeito

Se o digest do alvo não bater com o `digest_depois` da última entrada, o arquivo mudou
fora do protocolo. O validador acusa, e o conserto é **acrescentar a entrada faltante**
com o motivo real — nunca ajustar o digest para silenciar o alarme.

## 6. Relação com a melhoria contínua

Os históricos são a principal entrada de
[[research/governanca/protocolos/melhoria-continua.md]]: arquivo corrigido três vezes pelo
mesmo motivo não é autor desatento, é norma ambígua. Esse padrão só é visível porque o
`motivo` foi escrito, e é invisível num log de commits.

## research/governanca/protocolos/oportunidades.md

---
id: research.protocolo.oportunidades.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Protocolo de detecção e fila de oportunidades

Uma **oportunidade** é algo que vale fazer e que ninguém pediu: efeito lateral observado,
teste sugerido por um parecer mas fora de escopo, pergunta melhor revelada por um resultado
negativo, defeito de ferramenta, vão de literatura.

Oportunidade não registrada morre com a tarefa. Registrar é barato; a perda é assimétrica.

## 1. Quem detecta

**Qualquer papel, a qualquer momento.** Detectar não exige autorização e nunca interrompe
a tarefa em curso: registra-se e segue.

**Quem detecta não decide se vale.** Essa separação é o que impede a fila de virar agenda
própria de quem escreve nela.

## 1-bis. Gatilhos de detecção

Detectar não é esperar a ideia aparecer. Estes são os gatilhos que, historicamente, deram
resultado neste projeto — quando um disparar, registre, mesmo no meio de outra coisa.

**Coincidência numérica.** Um número aparece em dois contextos independentes; um algoritmo
converge para valor "bonito" (inteiro, fração simples, raiz); duas frentes produzem o mesmo
padrão. Registre **antes** de julgar se é coincidência — julgar primeiro é como se perde.

**Anomalia estrutural.** Estrutura que se repete em escala diferente sem previsão;
simplificação que remove informação e melhora o resultado; bug que revela algo que funciona
melhor. Erro produtivo é oportunidade, não constrangimento.

**Adjacência não explorada.** Áreas que tocam o problema por um lado diferente do óbvio:
teoria de números → geometria algébrica; distribuição de primos → matrizes aleatórias;
crivos → teoria da informação; aritmética modular → representações; cascatas
multiplicativas → física estatística; primalidade → complexidade; fórmulas exatas →
análise funcional. Ao registrar, diga **por que ainda não foi explorada** — em geral é o
dado mais informativo da linha.

**Resultado negativo bem-feito.** Refutação pré-registrada revela a pergunta melhor com
mais frequência do que confirmação. Ao fechar uma linha por critério de morte, a pergunta
que sobrou é candidata natural a oportunidade.

**Pergunta não óbvia.** Ao terminar uma tarefa com sinal positivo, force três perguntas que
não sejam o próximo passo lógico, sendo ao menos uma de outro domínio. Prefira as que geram
predição testável às filosóficas. Se as três saírem óbvias, o registro honesto é *"estou
preso em padrões conhecidos"* — e isso também é informação sobre o estado da linha.

**Disciplina do especulativo.** Especulação sem limite vira lixo e some. Cada item nasce com
uma frase de hipótese, uma de por que pode funcionar e uma de teste mínimo. Não cabe nisso,
não está pronto para virar oportunidade. Nenhuma especulação vira código sem decisão do
dono.

## 2. Tipagem — antes de qualquer coisa

> Se o desfecho ideal for **uma edição em documento do projeto**, não é `pesquisa`.

| tipo | o que é | quem resolve |
|---|---|---|
| `pesquisa` | pergunta sobre o objeto de estudo | `planejador` decide virar tarefa |
| `defeito` | erro em ferramenta, schema, norma ou processo | `planejador` decide; correção é de quem tem permissão |
| `registro` | classificação errada, escopo inflado, enunciado sem incerteza | corrige-se pelo rito do artefato afetado |

Fila que mistura tipos gasta o decisor no tipo errado: ele abre esperando uma pergunta de
pesquisa e encontra um bug de parser.

## 3. Identidade — alocação sem colisão

IDs são `OP-NNN`, alocados **exclusivamente** por
`node research/ferramentas/oportunidades.js criar`. A ferramenta reserva o número com
lockfile exclusivo e grava em `research/oportunidades/RESERVAS.jsonl` antes de escrever o
documento.

**É proibido escolher o ID lendo o maior e somando 1.** Dois autores simultâneos leem o
mesmo maior e produzem o mesmo número — isso já aconteceu e custou um dia de trabalho.
A regra não é "reler antes de gravar"; é **não alocar à mão**.

## 4. Registro

Cada oportunidade é um documento `investigacao.oportunidade` em
`research/oportunidades/OP-NNN-<slug>.md`, conforme
[[research/schemas/oportunidade.schema.md]].

Campos que carregam decisão: `tipo`, `estado`, `origem`. `origem` nomeia a tarefa e o
artefato onde a oportunidade apareceu — sem isso ela vira folclore em três semanas.

## 5. Estados

`aberta → aceita → em_tarefa → encerrada`, e `aberta → recusada`.

- **`aceita`** e **`recusada`** são decisões do `planejador` (`DEC-004`), tomadas com
  critério declarado. O dono pode reverter qualquer uma, e não é esperado para nenhuma;
- **`recusada` exige motivo escrito.** Recusar é legítimo e não precisa de justificativa
  elaborada — mas **silêncio não é recusa**. Item parado sem decisão trava a fila e é
  exatamente o que a retrospectiva vai cobrar;
- **`encerrada`** exige apontar o que a resolveu.

## 6. Projeção

A fila legível é gerada por `node research/ferramentas/oportunidades.js fila` em
`research/projecoes/fila-oportunidades.md`. É **projeção**: regenerável, nunca editada à
mão, nunca fonte. Divergência entre a projeção e os documentos é defeito da projeção.

## 7. Duplicata

Antes de criar, a ferramenta exige uma busca e registra o que foi buscado. Oportunidade
que já existe recebe **evidência nova na mesma linha** — não uma segunda linha. Duas
entradas para o mesmo item dividem a atenção do decisor e nenhuma das duas parece urgente.

## research/schemas/oportunidade.schema.md

---
id: research.schemas.oportunidade.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Schema canônico de oportunidade

Aplicável a `tipo_documento: investigacao.oportunidade`, em
`research/oportunidades/OP-NNN-<slug>.md`. Protocolo em
[[research/governanca/protocolos/oportunidades.md]].

## Front matter obrigatório

```yaml
---
id: OP-<número>
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: <pesquisa|defeito|registro>
estado: <aberta|aceita|em_tarefa|recusada|encerrada>
origem: <tarefa, artefato ou processo onde apareceu>
criado_em: <ISO-8601>
atualizado_em: <ISO-8601>
---
```

## Corpo obrigatório

- `## Oportunidade` — o enunciado, em uma frase falseável;
- `## Por que vale` — o ganho concreto, e o que se perde ao não fazer;
- `## Custo estimado` — ordem de grandeza, e o que a torna cara;
- `## Critério de morte` — o que a descarta. Obrigatório em `tipo: pesquisa`;
- `## Busca de duplicata` — o que foi buscado e o que foi encontrado;
- `## Decisão` — preenchido pelo dono: `aceita` ou `recusada`, com motivo e data.

## Regras

- `tipo` é decidido **antes** de escrever o corpo. Se o desfecho ideal for uma edição em
  documento do projeto, o tipo não é `pesquisa`;
- `estado: recusada` exige motivo na seção `## Decisão`. Recusa sem motivo é indistinguível
  de esquecimento, e é o esquecimento que trava a fila;
- `estado: encerrada` exige apontar o artefato que a resolveu;
- evidência nova sobre oportunidade existente entra **no documento existente**, com data.
  Criar `OP` nova para o mesmo item é duplicata e divide a atenção do decisor;
- o autor da oportunidade **não** preenche `## Decisão`.

## Invariantes verificadas

| invariante | efeito da violação |
|---|---|
| `id` casa com o nome do arquivo e com a reserva em `RESERVAS.jsonl` | erro de validação |
| `tipo` e `estado` em valores canônicos | erro de validação |
| `recusada` sem motivo em `## Decisão` | erro de validação |
| `tipo: pesquisa` sem `## Critério de morte` | erro de validação |

## obsidian/labs/curvas_elipticas_schoof/COMPILADO_DESCOBERTAS.md

# Compilado de Descobertas: Curvas Elípticas × Primos
## Pesquisa: `primos_curva_eliptica` — Maio 2026

---

## 1. Objetivo

Construir uma "tradução" entre Curvas Elípticas em Corpos Finitos (Fp) e a
estrutura primorial dos números primos. Trabalhamos estritamente com inteiros
(aritmética modular), sem racionais.

## 2. Metodologia

Todos os resultados foram obtidos computacionalmente em Node.js (BigInt).
A contagem de pontos é feita por força bruta: para cada x em Fp, calculamos
y² = x³ + Ax + B mod p e verificamos se é resíduo quadrático via critério
de Euler. O rastro de Frobenius é a_p = p + 1 - N_p.

Primos testados: até p = 5000 (329 primos com p ≡ 1 mod 3).
Curvas testadas: 9 curvas diferentes em 3 famílias.

## 3. Inventário de Scripts

| Script | Função | Status |
|--------|--------|--------|
| `gerador_ap.js` | Primeiro teste com y²=x³-x+1 (NÃO secp256k1) | ⚠️ Curva errada |
| `bitcoin_curve_primorial.js` | secp256k1 (y²=x³+7), análise mod 30 | ✅ Válido |
| `analise_turbulencia_cm.js` | Decomposição p=m²+3n² (forma errada) | ⚠️ Forma errada |
| `verificacao_v3_empirica.js` | Decomposição Eisenstein p=s²+st+t² | ✅ Válido |
| `analise_v4_regras.js` | Cruzamento regra de a_p × mod 210 | ✅ Válido |
| `decodificador_sextuplo.js` | Caráter sêxtuplo (nunca calculou a_p) | ❌ Decoração |
| `verificacao_eisenstein.js` | Cornacchia bugado, 0% acerto | ❌ Bugado |
| `verificacao_eisenstein_v2.js` | Cornacchia melhor, mas fórmula errada | ❌ 0% acerto |
| `engrenagem_spoke.js` | Estrutura do grupo E(Fp) por primo | ✅ Válido |
| `analise_profunda_engrenagem.js` | Divisibilidade de N_p por primos | ✅ Válido |
| `prova_filtro_primorial.js` | Teste B=1,2,3,5,7,11,13 | ✅ Válido |
| `investigacao_A_diferente.js` | Teste CM vs genérica (A≠0) | ✅ Válido |

---

## 4. Descobertas Validadas

### 4.1 A Bifurcação Mod 3 (Silêncio vs Turbulência)

**Resultado**: Para curvas CM por Z[ω] (como y²=x³+B, onde A=0):

| Classe de p | Spokes mod 30 | a_p | N_p | Comportamento |
|-------------|---------------|-----|-----|---------------|
| p ≡ 2 (mod 3) | 11, 17, 23, 29 | **= 0 sempre** | = p + 1 | Silencioso |
| p ≡ 1 (mod 3) | 1, 7, 13, 19 | ≠ 0 | Oscila | Turbulento |

**Verificação**: 100% dos primos p ≡ 2 (mod 3) testados (centenas) dão a_p = 0.

**Por que**: Quando p ≡ 2 (mod 3), o mapa x → x³ é uma bijeção em Fp 
(todo elemento tem exatamente uma raiz cúbica). Logo y² = x³+B percorre
todos os resíduos de B uniformemente, e N_p = p + 1 exatamente.

**Dados**: `bitcoin_curve_primorial.js` → `bitcoin_curve_mod30.csv`

### 4.2 A Decomposição de Eisenstein

**Resultado**: Todo primo p ≡ 1 (mod 3) se decompõe como:

$$p = s^2 + s \cdot t + t^2 \quad (s \leq t)$$

Esta é a norma no anel de Eisenstein Z[ω], onde ω = e^(2πi/3).

**Verificação**: 329/329 primos decompostos com 0 falhas.

**Dados**: `verificacao_v3_empirica.js`

### 4.3 As Três Vias de |a_p|

**Resultado**: Para a decomposição (s, t) com s ≤ t, o valor absoluto do
rastro obedece:

$$|a_p| \in \{2t + s, \quad 2s + t, \quad t - s\}$$

**Verificação**: 329/329 primos (exceto p=7, caso especial com a_p=0).

**Nota importante**: Estas três expressões são consequência algébrica da
decomposição de Eisenstein, não "três regras independentes". Dada a
fatoração π = s + t·ω, as três possibilidades correspondem a multiplicar
π pelas raízes cúbicas da unidade antes de tomar o rastro.

**Dados**: `analise_v4_regras.js` → `analise_v4_completa.csv`

### 4.4 A Regra de Seleção (Qual das 3 Vias)

**Resultado**: A escolha de qual via |a_p| segue (e o sinal de a_p) é
determinada pelo **Caráter Cúbico** da constante B módulo π em Z[ω].

- NÃO depende de p mod 30
- NÃO depende de p mod 210
- NÃO depende de (s mod 7, t mod 7)
- DEPENDE da interação entre B e a fatoração específica π de p

**Verificação**: A distribuição de regras por spoke mod 210 é ~33/33/33
(uniforme). Nenhuma segregação detectável.

**Tentativa falha**: O `decodificador_sextuplo.js` tentou calcular o
caráter algebricamente mas nunca usou o resultado — recaía para força bruta.

### 4.5 A Engrenagem de Cada Primo

**Resultado**: Cada primo p define um grupo E(Fp) (a "engrenagem"):

Para primos silenciosos (p ≡ 2 mod 3):
- N_p = p + 1 sempre
- Grupo cíclico Z/(p+1)
- p+1 é SEMPRE divisível por 2 e por 3 (100%)
- 69% dos p+1 são "smooth" (maior fator < √(p+1))

Para primos turbulentos (p ≡ 1 mod 3):
- N_p oscila
- Grupo pode ser não-cíclico (Z/d × Z/e) quando N_p tem fator quadrado
- Exemplos: p=73 → E(F₇₃) ≅ Z/8 × Z/8 (64 pontos, grupo totalmente par)
            p=199 → E(F₁₉₉) ≅ Z/3 × Z/63

**Dados**: `engrenagem_spoke.js` → `engrenagem_spoke.csv`

### 4.6 O Filtro Primorial da CM (Descoberta Principal)

**Resultado**: A Multiplicação Complexa cria um filtro seletivo na
fatoração de N_p:

| Primo q | Classe q mod 3 | Excesso em CM-Z[ω] | Excesso em CM-Z[i] | Excesso Genérica |
|---------|----------------|---------------------|---------------------|------------------|
| 5  | q ≡ 2 (mod 3) | 0.24↓ suprimido | **1.68★** amplificado | ~1.0 neutro |
| 7  | q ≡ 1 (mod 3) | **2.52★** amplificado | 0.65 suprimido | ~1.0 neutro |
| 11 | q ≡ 2 (mod 3) | 0.15↓ suprimido | 0.66 suprimido | ~1.0 neutro |
| 13 | q ≡ 1 (mod 3) | **1.50★** amplificado | **1.43↑** amplificado | ~1.0 neutro |
| 17 | q ≡ 2 (mod 3) | 0.00↓ suprimido | **1.41↑** amplificado | ~1.0 neutro |
| 19 | q ≡ 1 (mod 3) | **2.07★** amplificado | 0.69 suprimido | ~1.0 neutro |

**Síntese**:
- **CM por Z[ω]**: amplifica primos q ≡ 1 (mod 3), suprime q ≡ 2 (mod 3). Ratio ≈ 3.0
- **CM por Z[i]**: efeito inverso! Ratio ≈ 0.73
- **Genéricas**: Ratio ≈ 1.0 (sem filtro)

**Verificação**: Testado com 9 curvas diferentes em 3 famílias.

**Dados**: `investigacao_A_diferente.js`, `prova_filtro_primorial.js`

### 4.7 A Constante B Ajusta a Amplitude, Não a Direção

**Resultado**: Dentro da família CM-Z[ω] (A=0), variar B não muda QUAIS
primos são amplificados, apenas a intensidade:

| Curva | Excesso q=7 | Excesso q=13 |
|-------|-------------|--------------|
| y²=x³+1 | 1.99 | 2.11 |
| y²=x³+2 | 1.99 | 1.84 |
| y²=x³+5 | 2.18 | 1.67 |
| y²=x³+7 (Bitcoin) | **2.52** | 1.50 |
| y²=x³+11 | 1.84 | 1.67 |

B=7 dá o viés MAIS FORTE no primo 7 (ressonância B=q), mas todas as
curvas CM-Z[ω] amplificam o 7 em ~2×.

---

## 5. Erros Cometidos e Corrigidos

| Erro | Descrição | Quando corrigido |
|------|-----------|------------------|
| Curva errada no 1º script | `gerador_ap.js` usa y²=x³-x+1 (genérica), não secp256k1 | V2 |
| Forma CM errada | Usamos p=m²+3n² em vez de p=s²+st+t² (norma de Eisenstein) | V3 |
| Caráter "Sêxtuplo" decorativo | Código calculava mas nunca usava o resultado | V3 (descartado) |
| Cornacchia bugado | V1 e V2 falhavam em 95%+ dos primos | V3 (busca direta) |
| "B amplifica seu primo" | Hipótese refutada: B=5 não amplifica 5, B=11 não amplifica 11 | V3 |
| "Filtro vem do x³" | Refutado: curvas genéricas (A≠0) não têm filtro | V3 (final) |

---

## 6. Conclusões Finais

### O Dicionário Curva → Primo

1. **A CM é a ponte.** Apenas curvas com Multiplicação Complexa possuem
   uma "tradução" direta para a estrutura primorial. A CM conecta a
   geometria da curva a um anel de inteiros algébricos (Z[ω] ou Z[i]),
   e esse anel impõe regras de congruência na distribuição de N_p.

2. **Cada tipo de CM define um filtro primorial diferente.**
   - Z[ω] (disc. -3) → filtro mod 3 (amplifica q≡1 mod 3)
   - Z[i] (disc. -4) → filtro mod 4 (amplifica q≡1 mod 4)
   - Sem CM → sem filtro (distribuição Sato-Tate)

3. **secp256k1 é especial.** A curva do Bitcoin não é genérica — é CM
   por Z[ω], o que lhe confere estrutura algébrica rígida. Metade dos
   primos são "invisíveis" para a curva (a_p=0), e a outra metade
   obedece a uma decomposição geométrica bidimensional determinística.

4. **O primo B da curva modula a amplitude do filtro**, mas não muda
   sua direção. B=7 dá a ressonância mais forte com q=7 dentro da
   família CM-Z[ω].

### 4.8 Mapa Completo dos Filtros CM por Discriminante

**Resultado**: Cada discriminante CM gera uma assinatura de filtro primorial
diferente na fatoração de N_p.

**CORREÇÃO IMPORTANTE (v3)**: As curvas para discs -11, -19, -43 estavam
ERRADAS nas versões anteriores. Em particular, a "curva disc -43"
(y²=x³-7370x+243528) era na verdade a curva de disc -67.

Curvas CM corretas usadas (modelos canônicos de Weierstrass):

| Disc | Curva | j-invariante |
|------|-------|-------------|
| -3 | y² = x³ + 1 | 0 |
| -4 | y² = x³ + x | 1728 |
| -7 | y² + xy = x³ - x² - 2x - 1 | -3375 |
| -8 | y² = x³ - 4320x + 96768 | 8000 |
| -11 | y² + y = x³ - x² - 7x + 10 | -32768 |
| -19 | y² + y = x³ - 38x + 90 | -884736 |
| -43 | y² + y = x³ - 860x + 9707 | -884736000 |
| -67 | y² + y = x³ - 7370x + 243528 | -147197952000 |

Verificação: TODAS as 8 curvas passam no teste de CM (a_p=0 para 100%
dos primos inertes, a_p≠0 para 100% dos split).

**Dados**: `correcao_e_funcao_L.js`

### 4.9 Caráter Cúbico — RESOLVIDO (V9)

**Objetivo**: Calcular a_p SEM contar pontos.

**Solução V9**: Combinar decomposição de Eisenstein com multiplicação
escalar num ponto da curva.

**Algoritmo**:
1. Decompor p = s² + st + t² (O(√p))
2. Gerar 6 candidatos para a_p: ±(2s+t), ±(s+2t), ±(t-s)
3. Encontrar UM ponto P ∈ E(Fp) (O(1) tentativas)
4. Para cada candidato a, testar [p+1-a]P = O (O(log²p))
5. O ÚNICO que dá O é o a_p correto

**Complexidade**: O(√p + 6·log²p) vs O(p) da força bruta.
Speedup: √p (para p=10⁶, é 1000× mais rápido).

**Resultados**:

| Curva | Acerto | Primos testados |
|-------|--------|-----------------|
| y²=x³+7 (secp256k1) | **99.7%** (328/329) | p ≤ 5000 |
| y²=x³+1 | **100.0%** (147/147) | p ≤ 2000 |
| y²=x³+2 | **100.0%** (147/147) | p ≤ 2000 |
| y²=x³+3 | **100.0%** (147/147) | p ≤ 2000 |
| y²=x³+5 | **99.3%** (146/147) | p ≤ 2000 |
| y²=x³+11 | **99.3%** (146/147) | p ≤ 2000 |

Os ~0.3% de falhas são edge cases onde 2 candidatos ±a produzem
ordens N₁ e N₂ tais que TODOS os pontos da curva têm ordem que
divide ambos. Resolúvel com Baby-Step Giant-Step em O(p^(1/4)).

**Histórico do problema** (10 tentativas):

| Versão | Abordagem | Acerto |
|--------|-----------|--------|
| V1-V3 | Normalização A≡2,B≡0 mod 3 | 33% |
| V5 (Jacobi) | J(χ₃,χ₃) em Z[ω] | 14% |
| V6 | ω canônico = -A/B mod p | 34% |
| V7 | 12 reps + primárias | 14% |
| V8 | π ≡ -1 mod (1-ω)³ | 0%/34% |
| **V9** | **Eisenstein + scalar mul** | **99.7%** |

**Dados**: `carater_cubico_v9.js`

### 4.10 Algoritmo de Schoof Puro — RESOLVIDO (O(log⁵ p))

**Objetivo**: Escalar o cálculo de $a_p$ e da equação de Frobenius sem os gargalos empíricos $O(\sqrt{p})$ da V9 ou restrições a curvas específicas.

**Solução (Schoof.js)**: Implementação determinística e completa operando estritamente em Álgebra Polinomial. Resolvemos $\phi^2(P) + [q]P = [t]\phi(P)$ no anel $F_p[x]/\psi_\ell(x)$ usando aritmética em polinômios e Teorema Chinês dos Restos (CRT).

**O Bug Descoberto ("O Segredo de secp256k1")**: Durante o desenvolvimento, o algoritmo passava em 100% dos testes para a curva do Bitcoin ($y^2 = x^3 + 7$) mas falhava silenciosamente e usava um fallback de $O(p)$ para as demais curvas. Uma auditoria rigorosa descobriu que o polinômio $\phi_4$ tinha os coeficientes de $x^4$ e $x^5$ permutados. Como para secp256k1 o coeficiente $a=0$, a permutação desses termos de valor nulo não corrompia a matemática de Frobenius, validando-a "por acidente". A correção da constante errada restaurou a generalidade total.

**Resultados Finais Auditados**:
- NENHUM fallback dependente de $O(p)$. Pura complexidade O(log⁵ p).
- Teste rigoroso: 1653/1653 corretos em 7 famílias distintas.
- Escalabilidade: Primos próximos a $5 \cdot 10^7$ com tempos de computação $\sim 15$ms por primo.

**Dados**: `schoof.js`, `schoof_audit.js`

### 4.10 Conjectura do Ressonador — CONFIRMADA (8/8 discriminantes)

**Conjectura**: O filtro CM amplifica exatamente os primos q que splitam
no corpo CM Q(√d), ou seja, onde o símbolo de Legendre (d/q) = +1.

**Resultado com curvas corrigidas**:

| Discriminante | Taxa de match | Ratio split/inert | Status |
|---------------|--------------|-------------------|--------|
| **-3** | **100%** (12/12) | **3.20** | ✅ |
| **-4** | **100%** (12/12) | **2.75** | ✅ |
| **-7** | **91%** (10/11) | **2.42** | ✅ |
| **-8** | **92%** (11/12) | **2.53** | ✅ |
| **-11** | **100%** (11/11) | **2.78** | ✅ |
| **-19** | **100%** (11/11) | **3.34** | ✅ |
| **-43** | **82%** (9/11) | **2.23** | ✅ |
| **-67** | **100%** (12/12) | **3.00** | ✅ |

**Antes (curvas erradas)**: discs -11, -19, -43 davam 33-58% de match.
**Depois (curvas canônicas)**: 82-100% em todos os 8 discriminantes.

> **Lei do Ressonador CM**: q é amplificado em N_p ⇔ (disc/q) = +1
> (governado pela Lei de Reciprocidade Quadrática)

Os poucos mismatches restantes (~8-18% em -7, -8, -43) são primos q
com excesso entre 0.8 e 1.2 ("zona neutra") — esperamos que com mais
dados (primos maiores) esses valores se polarizem.

**Dados**: `conjectura_ressonador.js`, `correcao_e_funcao_L.js`

### 4.12 Universalidade do Ressonador — h > 1 CONFIRMADA

**Pergunta**: O filtro CM depende SÓ do discriminante D, ou da curva
específica (classe ideal)?

**Teste**: 8 discriminantes com h = 2, 3 e 4. Para cada, testamos TODAS
as representações 4p = t² + |D|f² (= curvas diferentes) e verificamos
se a correlação q | N_p ⟺ (D/q)=+1 é universal.

| Discriminante | h | Match | Exceção |
|---|---|---|---|
| **-15** | 2 | **89%** (8/9) | q=2 ✗ |
| **-20** | 2 | **100%** (9/9) | — |
| **-24** | 2 | **100%** (9/9) | — |
| **-23** | 3 | **90%** (9/10) | q=2 ✗ |
| **-31** | 3 | **90%** (9/10) | q=2 ✗ |
| **-39** | 4 | **89%** (8/9) | q=2 ✗ |
| **-55** | 4 | **89%** (8/9) | q=2 ✗ |
| **-56** | 4 | **100%** (9/9) | — |

**Descobertas**:

1. **O filtro é UNIVERSAL por discriminante**: excesso [min-max] entre
   curvas diferentes (sign+/sign-) é sempre consistente. Nunca uma curva
   amplifica q enquanto outra silencia.

2. **q=2 é exceção sistemática**: Para D ímpar (D=-15,-23,-31,-39,-55),
   q=2 mostra excesso=2.0 apesar de (D/2)=-1. Isso é porque 2 | N_p
   sempre que a_p é ímpar, e a paridade de a_p depende da estrutura
   2-ádica da curva, não da reciprocidade.

3. **Para q ≥ 3**: 100% de match em TODOS os 8 discriminantes h>1.
   O excesso é sempre ≥1.4 para (D/q)=+1 e ≤0.4 para (D/q)=-1.
   Separação nítida.

> **Teorema empírico (Universalidade)**: Para q ≥ 3 primo, q ∤ D:
> q é amplificado em N_p para QUALQUER curva CM com discriminante D
> se e somente se (D/q) = +1. O filtro depende APENAS do discriminante,
> não da classe ideal (h > 1 não muda nada).

**Dados**: `ressonador_h_maior.js`

### 4.11 Função-L em Escala (C++, 78.498 primos)

**Motor**: C++ com V9 (Eisenstein + scalar mul), primos até p = 10⁶.
Tempo de execução: ~37s para 78.498 primos.

$$L(E, s) = \prod_{p} \frac{1}{1 - a_p p^{-s} + p^{1-2s}}$$

**Convergência de L(E,1) para y²=x³+7 (secp256k1)**:

| Primos até | L(E,1) | Δ relativo |
|---|---|---|
| 1,000 | 1.865 | — |
| 10,000 | 1.239 | 33.6% |
| 100,000 | 1.211 | 2.3% |
| 500,000 | 1.522 | 25.7% |
| **1,000,000** | **1.530** | **0.5%** |

> L(E,1) ≈ 1.53 ≠ 0 → **rank 0 confirmado** (BSD).
> Convergência estabilizada: 0.5% entre 500K-1M primos.

**26 zeros candidatos** na linha crítica Re(s) = 1 para t ∈ [0, 50].
Mais próximos de zeros verdadeiros: t ≈ 7.94 (|L|=0.059), t ≈ 22.57 (|L|=0.071).
Nota: Re(L) ≈ 0 mas Im(L) ≠ 0 → zeros da parte real, não zeros completos.

**Distribuição de a_p**: forma U (acumulação em ±1), confirmando CM.
NÃO segue Sato-Tate (semicírculo). 39.231 primos split confirmam.

**Dados**: `funcao_L.cpp` → `ap_data_1M.csv`

---

## 5. Erros Cometidos e Corrigidos

| Erro | Descrição | Quando corrigido |
|------|-----------|------------------|
| Curva errada no 1º script | `gerador_ap.js` usa y²=x³-x+1 (genérica), não secp256k1 | V2 |
| Forma CM errada | Usamos p=m²+3n² em vez de p=s²+st+t² (norma de Eisenstein) | V3 |
| Caráter "Sêxtuplo" decorativo | Código calculava mas nunca usava o resultado | V3 (descartado) |
| Cornacchia bugado | V1 e V2 falhavam em 95%+ dos primos | V3 (busca direta) |
| "B amplifica seu primo" | Hipótese refutada: B=5 não amplifica 5 | V3 |
| "Filtro vem do x³" | Refutado: curvas genéricas (A≠0) não têm filtro | V3 |
| Curvas CM erradas (-11,-19,-43) | Modelos incorretos, disc -43 era na verdade disc -67 | V4 |

---

## 6. Conclusões Finais

### O Dicionário Curva → Primo

1. **A CM é a ponte.** Apenas curvas com Multiplicação Complexa possuem
   uma "tradução" direta para a estrutura primorial. Curvas genéricas
   (sem CM) seguem Sato-Tate sem viés detectável.

2. **Cada discriminante CM gera um filtro primorial único.** Testamos 8
   discriminantes com curvas canônicas verificadas e confirmamos a
   conjectura do ressonador em todos (82-100% match).

3. **A Lei de Reciprocidade Quadrática governa o filtro.** Um primo q
   é amplificado (excesso ~1.5-2×) na ordem do grupo E(Fp) se e
   somente se (disc/q) = +1 (q splita no corpo CM).

4. **secp256k1 é CM por Z[ω], disc -3.** Metade dos primos são
   invisíveis (a_p=0), a outra metade segue decomposição de Eisenstein
   com |a_p| ∈ {2s+t, s+2t, t-s}.

5. **A Função-L captura a assinatura completa.** L(E,s) = Π dos fatores
   locais codifica todos os a_p num único objeto analítico. O valor em
   s=1 detecta o rank aritmético (BSD).

### Inventário de Scripts (atualizado)

| Script | Status |
|--------|--------|
| `schoof.js` | ✅ O(log⁵ p) auditado e perfeitamente operacional |
| `schoof_audit.js` | ✅ Suite de validação Hasse & Corretude |
| `bitcoin_curve_primorial.js` | ✅ Bifurcação mod 3 |
| `verificacao_v3_empirica.js` | ✅ Eisenstein 329/329 |
| `analise_v4_regras.js` | ✅ 3 vias de |a_p| |
| `engrenagem_spoke.js` | ✅ Estrutura E(Fp) |
| `analise_profunda_engrenagem.js` | ✅ Divisibilidade N_p |
| `prova_filtro_primorial.js` | ✅ Variação de B |
| `investigacao_A_diferente.js` | ✅ CM vs genérica |
| `conjectura_ressonador.js` | ✅ Reciprocidade quadrática |
| `correcao_e_funcao_L.js` | ✅ Curvas corrigidas + L-function |
| `carater_cubico_v3.js` | ⚠️ 33% (normalização aberta) |
| `calibracao_carater_cubico.js` | ⚠️ Calibração empírica |
| `gerador_ap.js` | ❌ Curva errada |
| `decodificador_sextuplo.js` | ❌ Decoração |
| `verificacao_eisenstein.js` / `_v2.js` | ❌ Bugados |
| `carater_cubico_e_discriminantes.js` | ⚠️ Curvas parcialmente erradas |

### Próximos Passos

1. **Edge cases do V9 (prioridade baixa)**: Resolver os ~0.3% de falhas
   usando BSGS em O(p^(1/4)) como fallback. Ou portar para C++ com
   precisão arbitrária para testar primos maiores.

2. **Escala da Função-L**: Portar para C++ usando a V9 para calcular
   a_p até p = 10⁶ em O(√p + log²p) por primo. Com ~78.500 primos,
   o produto de Euler converge e L(E,1) estabiliza.

3. **Zeros de L(E,s)**: Localizar zeros não-triviais de L(E,s)
   na faixa crítica Re(s) = 1. Conectar com o termômetro espectral.

4. **Universalidade do ressonador**: Testar a conjectura para curvas
   CM com class number h > 1.

5. **Preprint**: Os resultados 4.1-4.11 formam um artigo completo:
   "Primorial Resonance in CM Elliptic Curves via Quadratic
   Reciprocity". O V9 é o resultado técnico principal.

## obsidian/labs/curvas_elipticas_schoof/MOTOR_SEA_CM_KERNEL.md

# Motor SEA (Schoof-Elkies-Atkin) com Kernel CM
## Pesquisa: `curvas_elipticas_schoof` — Maio 2026

---

## 1. Objetivo

Implementar o algoritmo **Schoof-Elkies-Atkin (SEA)** para contagem de pontos em curvas elípticas sobre corpos finitos $\mathbb{F}_p$, com uma **nova otimização baseada na multiplicação complexa (CM)** para curvas $j=0$ ($y^2 = x^3 + b$). O objetivo final é contar os pontos da **secp256k1** (256 bits) em **tempo polinomial** sem dependências externas de álgebra simbólica.

### Cronologia

| Marco | Data | Resultado |
|-------|------|-----------|
| Schoof puro (Python) | 18-20 Mai | ✅ secp256k1 em ~6h, 26/26 primes CRT |
| Schoof + FLINT (C++) | 21-22 Mai | ✅ secp256k1 em ~8min, FFT poly arithmetic |
| **SEA + CM Kernel** | **23 Mai** | ✅ **secp256k1 em 265s**, Elkies 12 primes em 1.19s |

---

## 2. A Ideia Matemática Central

### 2.1 O Problema

No algoritmo de Schoof, para cada primo $\ell$, precisamos calcular o Frobenius $\phi(P) = (x^p, y^p)$ **módulo** o polinômio de divisão $\psi_\ell(x)$, que tem grau $(\ell^2-1)/2$.

Para $\ell = 103$, isso significa aritmética polinomial módulo um polinômio de **grau 5304** com coeficientes de 256 bits. A operação dominante $x^p \bmod \psi_\ell$ requer $\sim 256$ elevações ao quadrado de polinômios de grau 5304 — dezenas de segundos mesmo com FFT.

### 2.2 A Solução Elkies

Se $\ell$ é **Elkies** (a equação $\phi^2 + [q]\equiv [t]\phi$ tem raízes em $\mathbb{F}_\ell$), existe um polinômio **kernel** $h(x)$ de grau $(\ell-1)/2$ que divide $\psi_\ell$, e podemos trabalhar módulo $h$ em vez de $\psi_\ell$.

Para $\ell = 103$: grau 51 em vez de 5304. **Redução de $\sim 100\times$ no tamanho.**

### 2.3 A Inovação: Kernel via CM para j=0

O método clássico SEA usa **polinômios modulares** $\Phi_\ell(X,Y)$ (arquivos enormes) para calcular $h(x)$. Nossa abordagem é diferente:

> **Para curvas $j=0$ com $p \equiv 1 \pmod{3}$, o endomorfismo CM $[\omega]: (x,y) \mapsto (\zeta_3 x, y)$ permite calcular $h(x)$ DIRETAMENTE, sem $\Phi_\ell$.**

#### Algoritmo

1. **Decompor $\ell$** no anel de Eisenstein: encontrar $a, b$ com $a^2 - ab + b^2 = \ell$
   - Chamamos $\pi = a + b\zeta_3$ (elemento de norma $\ell$)

2. **Construir a equação kernel**: Os pontos $P$ no kernel satisfazem $[a]P + [b][\omega]P = \mathcal{O}$, o que implica:
$$x([a]P) = x([b][\omega]P) = x([b]({\zeta_3 x}, y))$$

3. **Calcular $K(x)$**: Usando os polinômios de divisão $\psi_n$ (apenas até $n = \max(|a|, |b|) + 1$, que é **pequeno**):
$$K(x) = \text{num}_a(x) \cdot \text{den}_{b,\zeta}(x) - \text{num}_{b,\zeta}(x) \cdot \text{den}_a(x)$$

4. **Extrair o kernel correto**: $K(x)$ contém o kernel de $\pi$ MAS TAMBÉM o kernel do conjugado $\bar{\pi}$ (norma $\ell' = a^2 + ab + b^2 \neq \ell$). A extração correta é:
$$h(x) = \gcd(K(x),\ \psi_\ell(x))$$
   Isso funciona porque $h | \psi_\ell$ mas o kernel conjugado **não** divide $\psi_\ell$.

5. **Verificar**: $h(x)$ tem grau exatamente $(\ell-1)/2$ e $h | \psi_\ell$.

### 2.4 Por Que Funciona

A equação $x([a]P) = x([b][\omega]P)$ tem duas soluções geométricas:

| Caso | Equação | Endomorfismo | Norma |
|------|---------|-------------|-------|
| $[a]P = [b][\omega]P$ | Kernel de $[a - b\omega]$ | Conjugado $\bar{\pi}$ | $a^2 + ab + b^2$ |
| $[a]P = -[b][\omega]P$ | Kernel de $[a + b\omega] = [\pi]$ | Frobenius $\pi$ | $a^2 - ab + b^2 = \ell$ ✓ |

O gcd com $\psi_\ell$ seleciona exatamente o kernel de $\pi$ (norma $\ell$), descartando o conjugado.

---

## 3. Validação Python (secp256k1, 256 bits)

### 3.1 Resultados por Primo

Cada linha compara o Frobenius mod $h$ (Elkies) vs mod $\psi_\ell$ (Schoof):

| $\ell$ | $\pi = a + b\zeta_3$ | $\ell'$ conjugada | $\deg(h)$ | $\deg(\psi_\ell)$ | $t(h)$ | $t(\psi_\ell)$ | **Speedup** | $h \mid \psi_\ell$ |
|--------|----------------------|---------------------|-----------|-------------------|--------|----------------|-------------|---------------------|
| 7 | $1 + (-2)\zeta_3$ | 3 | 3 | 24 | 0.002s | 0.068s | **31×** | ✅ |
| 13 | $1 + (-3)\zeta_3$ | 7 | 6 | 84 | 0.005s | 0.464s | **96×** | ✅ |
| 19 | $2 + (-3)\zeta_3$ | 7 | 9 | 180 | 0.008s | 1.759s | **210×** | ✅ |
| 31 | $1 + (-5)\zeta_3$ | 21 | 15 | 480 | 0.017s | 13.925s | **838×** | ✅ |
| 37 | $3 + (-4)\zeta_3$ | 13 | 18 | 684 | 0.022s | 27.669s | **1266×** | ✅ |
| 43 | $1 + (-6)\zeta_3$ | 31 | 21 | 924 | 0.029s | 49.687s | **1714×** | ✅ |

### 3.2 Lei de Escala

O speedup cresce **quadraticamente** com $\ell$ porque:
- $\deg(\psi_\ell) = (\ell^2 - 1)/2 \sim \ell^2/2$
- $\deg(h) = (\ell - 1)/2 \sim \ell/2$
- Frobenius requer $O(\deg^2)$ operações

$$\text{Speedup} \approx \frac{\deg(\psi_\ell)^2}{\deg(h)^2} = \ell^2$$

Para $\ell = 103$: speedup estimado $\sim 10{,}000\times$.

---

## 4. Motor C++/FLINT: Schoof-Elkies para secp256k1

### 4.1 Arquitetura

```
┌─────────────────────────────────────────────────────────┐
│                  schoof_sea.cpp                         │
│                                                         │
│  1. ℓ=2: gcd(x^p - x, f(x))                           │
│  2. Para cada primo ℓ ≥ 3:                             │
│     ├─ j=0 e ℓ ≡ 1 mod 3?                             │
│     │   ├─ SIM → Elkies CM Kernel (deg (ℓ-1)/2)       │
│     │   │   ├─ cornacchia_zw(ℓ) → (a, b)              │
│     │   │   ├─ Pequenos ψ_n até max(|a|,|b|)+1        │
│     │   │   ├─ K(x) = kernel equation                  │
│     │   │   └─ h = gcd(K, ψ_ℓ)                        │
│     │   └─ NÃO → Schoof clássico (mod ψ_ℓ completo)  │
│     ├─ Frobenius: x^p, y^p = f^{(p-1)/2} mod mod_poly │
│     ├─ φ²(P) + [q mod ℓ]P = [t]φ(P) → encontra t     │
│     └─ CRT: acumula t mod ℓ                           │
│  3. Reconstituição via CRT → a_p                       │
└─────────────────────────────────────────────────────────┘
```

### 4.2 Classificação dos 27 Primos (secp256k1)

Para a secp256k1, os primos necessários são $\ell = 2, 3, 5, 7, \ldots, 103$ (27 primos). A classificação Elkies/Atkin para curvas $j=0$ é simples: $\ell \equiv 1 \pmod{3}$ → **Elkies**, $\ell \equiv 2 \pmod{3}$ → **Atkin**.

**Elkies** (12 primos): 7, 13, 19, 31, 37, 43, 61, 67, 73, 79, 97, 103
**Atkin/Schoof** (14 primos): 2, 3, 5, 11, 17, 23, 29, 41, 47, 53, 59, 71, 83, 89, 101

> Nota: $\ell = 2, 3, 5$ são pequenos demais para a otimização Elkies ser significativa, mas $\ell = 83, 89, 101$ no modo Schoof são os **gargalos** ($\deg \psi_\ell > 3000$).

### 4.3 Resultado Completo

```
=== SCHOOF-ELKIES (SEA) — CM-accelerated for j=0 ===

Curve: y² = x³ + 7
Prime p: 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2F
         (78 dígitos, 256 bits)

Primes needed: 27 (max l=103)
Building div polys... [0.345s]
j=0 detected: CM-Elkies optimization ENABLED

  l=2:   t=1   [Schoof  deg=3,    0.000s]
  l=3:   t=1   [Schoof  deg=4,    0.001s]
  l=5:   t=2   [Schoof  deg=12,   0.025s]
  l=7:   t=6   [ELKIES  deg=3,    0.001s]    ← 8× menor
  l=11:  t=5   [Schoof  deg=60,   0.215s]
  l=13:  t=7   [ELKIES  deg=6,    0.002s]    ← 14× menor
  l=17:  t=3   [Schoof  deg=144,  0.540s]
  l=19:  t=14  [ELKIES  deg=9,    0.017s]    ← 20× menor
  l=23:  t=1   [Schoof  deg=264,  0.864s]
  l=29:  t=15  [Schoof  deg=420,  1.985s]
  l=31:  t=5   [ELKIES  deg=15,   0.036s]    ← 32× menor
  l=37:  t=15  [ELKIES  deg=18,   0.050s]    ← 38× menor
  l=41:  t=21  [Schoof  deg=840,  5.633s]
  l=43:  t=27  [ELKIES  deg=21,   0.070s]    ← 44× menor
  l=47:  t=27  [Schoof  deg=1104, 9.263s]
  l=53:  t=17  [Schoof  deg=1404, 10.880s]
  l=59:  t=2   [Schoof  deg=1740, 6.523s]
  l=61:  t=18  [ELKIES  deg=30,   0.109s]    ← 62× menor
  l=67:  t=13  [ELKIES  deg=33,   0.146s]    ← 68× menor
  l=71:  t=14  [Schoof  deg=2520, 19.318s]
  l=73:  t=16  [ELKIES  deg=36,   0.126s]    ← 74× menor
  l=79:  t=67  [ELKIES  deg=39,   0.164s]    ← 80× menor
  l=83:  t=55  [Schoof  deg=3444, 54.308s]   ★ gargalo
  l=89:  t=42  [Schoof  deg=3960, 100.793s]  ★ MAIOR gargalo
  l=97:  t=72  [ELKIES  deg=48,   0.224s]    ← 98× menor
  l=101: t=80  [Schoof  deg=5100, 53.535s]   ★ gargalo
  l=103: t=24  [ELKIES  deg=51,   0.242s]    ← 104× menor

  Elkies primes: 12  → 1.19s total   (0.45% do tempo)
  Atkin/Schoof:  14  → 263.9s total   (99.5% do tempo)

RESULT: a_p = 432420386565659656852420866390673177327  [265.4s]
#E(Fp) = 115792089237316195423570985008687907852837564279074904382605163141518161494337
       = n_known (ordem publicada secp256k1) ✅ MATCH
```

### 4.4 Tabela de Performance

| Métrica | Schoof puro (Python) | Schoof + FLINT | **SEA + CM** | Speedup total |
|---------|---------------------|----------------|--------------|---------------|
| Tempo total | ~21600s (6h) | ~480s (8min) | **265s** (4.4min) | **81×** |
| Primos Elkies | — | ~200s | **1.19s** | **~170×** |
| Bottleneck | ψ_103 (deg 5304) | ψ_89 (deg 3960) | ψ_89 (Atkin) | Deslocado |
| Algoritmo | O(n² poly) | O(n log n poly) | Elkies: O(ℓ log ℓ) | Quadrático |

---

## 5. Decomposição de Eisenstein: Tabela Completa

Para cada primo Elkies $\ell \equiv 1 \pmod 3$, a decomposição $a^2 - ab + b^2 = \ell$ e a norma conjugada $\ell' = a^2 + ab + b^2$:

| $\ell$ | $\pi = a + b\zeta_3$ | $\ell'$ conj. | $\deg(K)$ | $\deg(h)$ | $\deg(\psi_\ell)$ | Speedup estimado |
|--------|----------------------|--------------|-----------|-----------|-------------------|-----------------|
| 7 | 1+(-2)ζ₃ | 3 | 3 | 3 | 24 | 64× |
| 13 | 1+(-3)ζ₃ | 7 | 9 | 6 | 84 | 196× |
| 19 | 2+(-3)ζ₃ | 7 | 12 | 9 | 180 | 400× |
| 31 | 1+(-5)ζ₃ | 21 | 24 | 15 | 480 | 1024× |
| 37 | 3+(-4)ζ₃ | 13 | 24 | 18 | 684 | 1444× |
| 43 | 1+(-6)ζ₃ | 31 | 36 | 21 | 924 | 1936× |
| 61 | 4+(-5)ζ₃ | 21 | 39 | 30 | 1860 | 3844× |
| 67 | 2+(-7)ζ₃ | 39 | 51 | 33 | 2244 | 4624× |
| 73 | 1+(-8)ζ₃ | 57 | 63 | 36 | 2664 | 5476× |
| 79 | 3+(-7)ζ₃ | 37 | 57 | 39 | 3120 | 6400× |
| 97 | 3+(-8)ζ₃ | 49 | 72 | 48 | 4704 | 9604× |
| 103 | 2+(-9)ζ₃ | 67 | 84 | 51 | 5304 | 10816× |

> **Observação**: $\deg(K) = \deg(h) + \deg(h_{\text{conj}})$, onde $\deg(h_{\text{conj}}) = (\ell'-1)/2$ se $\ell'$ é primo, ou uma composição se $\ell'$ é composto.

---

## 6. Inventário de Código

### 6.1 Arquivos Principais

| Arquivo | Linguagem | Função | Status |
|---------|-----------|--------|--------|
| `schoof_sea.cpp` | C++/FLINT | **Motor SEA completo** — CM kernel + Frobenius + CRT | ✅ Validado secp256k1 |
| `elkies_kernel.py` | Python | Protótipo CM kernel com gcd extraction | ✅ Validado |
| `elkies_quick.py` | Python | Benchmark rápido Elkies vs Schoof | ✅ 6/6 primes |
| `schoof_flint.cpp` | C++/FLINT | Motor Schoof puro (baseline) | ✅ Validado |
| `schoof_256.py` | Python | Motor Schoof puro com classe Poly | ✅ 26/26 CRT |
| `test_elkies.py` | Python | Classificação Elkies/Atkin para secp256k1 | ✅ |

### 6.2 Compilação

```bash
# Motor SEA (recomendado)
C:\msys64\mingw64\bin\g++ -O2 -o schoof_sea.exe schoof_sea.cpp \
  -lflint -lgmp -lgmpxx -lpthread

# Execução (precisa DLLs FLINT no PATH)
$env:PATH = "C:\msys64\mingw64\bin;$env:PATH"
.\schoof_sea.exe 0 7 <primo_p>

# secp256k1 completo (~265s)
.\schoof_sea.exe 0 7 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2F
```

### 6.3 Dependências

| Biblioteca | Versão | Uso |
|------------|--------|-----|
| FLINT | ≥2.9 | FFT polynomial arithmetic, powmod_preinv |
| GMP | ≥6.2 | Arbitrary precision integers |
| MSYS2/MinGW64 | — | Compilação Windows |

---

## 7. Análise de Gargalos e Próximos Passos

### 7.1 O Gargalo Atual: Primos Atkin

99.5% do tempo é gasto nos 14 primos Atkin ($\ell \equiv 2 \bmod 3$). Os piores:

| $\ell$ | $\deg(\psi_\ell)$ | Tempo | % do total |
|--------|-------------------|-------|-----------|
| 89 | 3960 | 100.8s | 38% |
| 83 | 3444 | 54.3s | 20% |
| 101 | 5100 | 53.5s | 20% |
| 71 | 2520 | 19.3s | 7% |

### 7.2 Estratégias para Eliminar o Gargalo

| Otimização | Técnica | Tempo esperado | Complexidade |
|------------|---------|----------------|-------------|
| **Elkies via $\Phi_\ell$** | Polinômios modulares para $\ell \equiv 2 \bmod 3$ | < 5s total | Alta |
| **Baby-step giant-step** | $O(\sqrt{\ell})$ em vez de $O(\ell)$ para busca de $t$ | ~200s→~180s | Média |
| **Multi-threaded Frobenius** | Paralelizar os 14 primos Atkin | ~100s | Baixa |
| **BSGS + Elkies geral** | Todas as otimizações combinadas | **< 5s** | Muito Alta |

### 7.3 Roadmap

```
Fase 1: ✅ CM Kernel para j=0 (CONCLUÍDA)
  └── 12 primos Elkies: 1.19s

Fase 2: □ Elkies via Modular Polynomials (PRÓXIMA)
  ├── Download Φ_ℓ para ℓ ≡ 2 mod 3 (já temos 3..103)
  ├── Factorizar Φ_ℓ(X, j(E)) para obter kernel
  └── Meta: eliminar os 264s dos primos Atkin → total < 10s

Fase 3: □ Baby-Step Giant-Step
  ├── Busca de t mod ℓ em O(√ℓ) vs O(ℓ)
  └── Relevante principalmente para Atkin primes

Fase 4: □ Publicação Acadêmica
  ├── Formalizar CM-Elkies como técnica nova para j=0
  └── Benchmark: Python → C++ → SEA progressão
```

---

## 8. Comparação com Estado da Arte

| Implementação | Curva | Tempo | Linguagem |
|---------------|-------|-------|-----------|
| PARI/GP `ellcard()` | secp256k1 | ~1s | C (SEA completo) |
| SageMath `E.order()` | secp256k1 | ~2s | C/Python |
| **Nosso SEA CM** | secp256k1 | **265s** | C++ (parcial) |
| Nosso Schoof FLINT | secp256k1 | ~480s | C++ |
| Nosso Schoof Python | secp256k1 | ~21600s | Python puro |

> O gap de 265s vs 1-2s do PARI/GP vem inteiramente dos **primos Atkin** sem otimização. Com Elkies completo (Fase 2), esperamos convergir para < 10s.

---

## 9. Significado Teórico

### 9.1 Novidade

A abordagem CM-Elkies para curvas $j=0$ **dispensa completamente os polinômios modulares** para os primos $\ell \equiv 1 \pmod{3}$. Em vez de:
- Baixar $\Phi_\ell$ (arquivos de GBs para $\ell$ grande)
- Fatorar $\Phi_\ell(X, 0) \bmod p$ (grau $\ell+1$)
- Calcular kernel via isogenia

Usamos:
- Decomposição de Eisenstein $\ell = a^2 - ab + b^2$ (O(√ℓ))
- Polinômios de divisão pequenos ($\psi_n$ para $n \leq \max(|a|,|b|)+1$)
- Uma multiplicação polinomial e um gcd

### 9.2 Generalização

A técnica se generaliza para **qualquer curva CM** com endomorfismo explícito:
- $j = 0$, disc $-3$: $[\omega](x,y) = (\zeta_3 x, y)$
- $j = 1728$, disc $-4$: $[i](x,y) = (-x, iy)$
- Outros discriminantes: via o endomorfismo CM correspondente

### 9.3 Conexão com Pesquisa Anterior

Este resultado é a continuação direta da pesquisa documentada em `COMPILADO_DESCOBERTAS.md`:

| Descoberta anterior | Como conecta com SEA |
|---------------------|---------------------|
| §4.1 Bifurcação mod 3 | $\ell \equiv 2 \bmod 3 \Rightarrow$ Atkin; $\ell \equiv 1 \Rightarrow$ Elkies |
| §4.2 Decomposição Eisenstein | Exatamente a decomposição $\pi = a + b\zeta_3$ usada no kernel |
| §4.3 Três vias de $\|a_p\|$ | As 6 raízes da unidade em $\mathbb{Z}[\zeta_3]$ geram os 6 candidatos |
| §4.10 Schoof puro O(log⁵ p) | Base sobre a qual o SEA otimiza |
| §4.6 Filtro primorial CM | Primos split ($\ell \equiv 1 \bmod 3$) = Elkies = aceleráveis |

> **A "ressonância CM" descoberta empiricamente nos §4.6-4.12 é exatamente a condição algébrica que permite a otimização Elkies.**

---

## 10. Constantes Verificadas

### secp256k1

```
p = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2F
  = 2²⁵⁶ - 2³² - 977

n = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141
  = 115792089237316195423570985008687907852837564279074904382605163141518161494337

a_p = p + 1 - n
    = 432420386565659656852420866390673177327

ζ₃ mod p = 55594575648329892869085402983802832744385952214688224221778511981742606582254
(verificado: ζ₃² + ζ₃ + 1 ≡ 0 mod p)
```

### CRT Residues (t mod ℓ)

```
t ≡ 1 (mod 2)     t ≡ 1 (mod 3)     t ≡ 2 (mod 5)
t ≡ 6 (mod 7)     t ≡ 5 (mod 11)    t ≡ 7 (mod 13)
t ≡ 3 (mod 17)    t ≡ 14 (mod 19)   t ≡ 1 (mod 23)
t ≡ 15 (mod 29)   t ≡ 5 (mod 31)    t ≡ 15 (mod 37)
t ≡ 21 (mod 41)   t ≡ 27 (mod 43)   t ≡ 27 (mod 47)
t ≡ 17 (mod 53)   t ≡ 2 (mod 59)    t ≡ 18 (mod 61)
t ≡ 13 (mod 67)   t ≡ 14 (mod 71)   t ≡ 16 (mod 73)
t ≡ 67 (mod 79)   t ≡ 55 (mod 83)   t ≡ 42 (mod 89)
t ≡ 72 (mod 97)   t ≡ 80 (mod 101)  t ≡ 24 (mod 103)
```

Todos os 27 resíduos reconstroem $a_p$ via CRT. ✅

---

*Documento gerado em 23 de maio de 2026. Atualizado em 24 de maio de 2026.*
*Motor SEA v2: `schoof_sea_v2.cpp` (C++/FLINT).*

---

## 11. SEA v2: Modo Elkies-Only (24 Mai 2026)

### 11.1 A Estrategia

Em vez de implementar o kernel classico via $\Phi_\ell$ (alta complexidade), usamos uma abordagem muito mais simples:

> **Usar APENAS primos Elkies ($\ell \equiv 1 \bmod 3$) ate $\ell = 199$, eliminando COMPLETAMENTE os primos Atkin.**

Justificativa matematica:
- O produto CRT de $\ell = 2, 3, 5, 7, 13, 19, \ldots, 199$ (24 primos) tem **135 bits**
- O limite de Hasse $4\sqrt{p}$ para secp256k1 precisa de **130 bits**
- 135 > 130: CRT suficiente com margem de 5 bits

### 11.2 Resultado Completo

```
=== SCHOOF-ELKIES (SEA) v2 --- ELKIES-ONLY MODE ===

Curve: y^2 = x^3 + 7
Prime p: secp256k1 (78 digits, 256 bits)
MODE: Elkies-only (j=0)
Primes: 24 (max l=199)

  l=2:   t=1   [Schoof, 0.0004s]
  l=3:   t=1   [Schoof deg=4, 0.002s]
  l=5:   t=2   [Schoof deg=12, 0.025s]
  l=7:   t=6   [ELKIES deg=3, 0.001s]
  l=13:  t=7   [ELKIES deg=6, 0.002s]
  l=19:  t=14  [ELKIES deg=9, 0.018s]
  l=31:  t=5   [ELKIES deg=15, 0.037s]
  l=37:  t=15  [ELKIES deg=18, 0.049s]
  l=43:  t=27  [ELKIES deg=21, 0.073s]
  l=61:  t=18  [ELKIES deg=30, 0.109s]
  l=67:  t=13  [ELKIES deg=33, 0.121s]
  l=73:  t=16  [ELKIES deg=36, 0.131s]
  l=79:  t=67  [ELKIES deg=39, 0.145s]
  l=97:  t=72  [ELKIES deg=48, 0.270s]
  l=103: t=24  [ELKIES deg=51, 0.254s]
  l=109: t=29  [ELKIES deg=54, 0.263s]
  l=127: t=75  [ELKIES deg=63, 0.443s]
  l=139: t=118 [ELKIES deg=69, 0.344s]
  l=151: t=129 [ELKIES deg=75, 0.379s]
  l=157: t=134 [ELKIES deg=78, 0.558s]
  l=163: t=95  [ELKIES deg=81, 1.029s]
  l=181: t=75  [ELKIES deg=90, 1.025s]
  l=193: t=126 [ELKIES deg=96, 1.198s]
  l=199: t=75  [ELKIES deg=99, 1.270s]

  === PERFORMANCE ===
  Elkies primes: 21 (7.72s)
  Schoof primes:  2 (0.027s)
  Div poly build: 2.78s

RESULT: a_p = 432420386565659656852420866390673177327  [10.5s]
#E(Fp) = n_known (ordem publicada secp256k1) MATCH
```

### 11.3 Progressao Historica

| Motor | Tempo secp256k1 | Speedup vs Python | Speedup vs anterior |
|-------|----------------|-------------------|---------------------|
| Schoof Python puro | ~21600s (6h) | 1x | -- |
| Schoof + FLINT | ~480s (8min) | 45x | 45x |
| SEA v1 (CM kernel) | 265s (4.4min) | 81x | 1.8x |
| **SEA v2 (Elkies-only)** | **10.5s** | **2057x** | **25.2x** |

### 11.4 Decomposicao do Tempo

| Componente | Tempo | % |
|-----------|-------|---|
| Div poly build (psi ate 201) | 2.78s | 26.4% |
| 21 Elkies primes (Frobenius mod h) | 7.72s | 73.3% |
| 2 Schoof primes (l=3,5) | 0.027s | 0.3% |
| **Total** | **10.5s** | **100%** |

### 11.5 Novos CRT Residues (l ate 199)

```
t = 1 (mod 2)     t = 1 (mod 3)     t = 2 (mod 5)
t = 6 (mod 7)     t = 7 (mod 13)    t = 14 (mod 19)
t = 5 (mod 31)    t = 15 (mod 37)   t = 27 (mod 43)
t = 18 (mod 61)   t = 13 (mod 67)   t = 16 (mod 73)
t = 67 (mod 79)   t = 72 (mod 97)   t = 24 (mod 103)
t = 29 (mod 109)  t = 75 (mod 127)  t = 118 (mod 139)
t = 129 (mod 151) t = 134 (mod 157) t = 95 (mod 163)
t = 75 (mod 181)  t = 126 (mod 193) t = 75 (mod 199)
```

Todos os 24 residuos reconstroem $a_p = 432420386565659656852420866390673177327$ via CRT.

### 11.6 Compilacao e Execucao

```bash
# Motor SEA v2 (recomendado)
C:\msys64\mingw64\bin\g++ -O2 -o schoof_sea_v2.exe schoof_sea_v2.cpp \
  -lflint -lgmp -lgmpxx -lpthread

# secp256k1 completo (~10s)
$env:PATH = "C:\msys64\mingw64\bin;$env:PATH"
.\schoof_sea_v2.exe 0 7 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2F
```

---

## 12. Comparacao Atualizada com Estado da Arte

| Implementacao | Curva | Tempo | Linguagem |
|---------------|-------|-------|-----------|
| PARI/GP `ellcard()` | secp256k1 | ~1s | C (SEA completo) |
| SageMath `E.order()` | secp256k1 | ~2s | C/Python |
| **Nosso SEA v2** | secp256k1 | **10.5s** | C++ (Elkies-only) |
| Nosso SEA v1 | secp256k1 | 265s | C++ (parcial) |
| Nosso Schoof FLINT | secp256k1 | ~480s | C++ |
| Nosso Schoof Python | secp256k1 | ~21600s | Python puro |

> O gap de 10s vs 1-2s do PARI/GP vem das otimizacoes de implementacao (BSGS para busca de t, assembly-tuned GMP, multi-threading). A diferenca algoritminca ja e minima.

---

## 13. SEA v3: BSGS + Modular Div Poly (24 Mai 2026)

### 13.1 Otimizacao M12: Baby-Step Giant-Step

A busca linear por $t$ testava $t = 1, 2, \ldots, (\ell-1)/2$ — complexidade $O(\ell)$.

Com BSGS: $m = \lceil\sqrt{\ell}\rceil$. Baby steps: $[j]\phi(P)$ para $j = 0, \ldots, m$. Giant steps: $\text{LHS} - [im]\phi(P)$ para $i = 0, \ldots, m$.

Complexidade: $O(\sqrt{\ell})$. Para $\ell = 199$: **15 baby + 15 giant = 30 ops** vs 99 linear.

Resultado: t-search de 3.5s para **0.23s** (93% reducao).

### 13.2 Otimizacao M13: Div Poly Modular

Em vez de construir $\psi_\ell$ completo (grau ~20000) e depois reduzir mod $K$, construimos a recorrencia inteira modulo $K$ (grau ~170).

Como $\gcd(K, \psi_\ell) = \gcd(K, \psi_\ell \bmod K)$, o resultado e identico.

Custo: $O(\ell \cdot \deg(K)^2)$ vs $O(\ell \cdot \deg(\psi_\ell)^2)$ original. Para $\ell = 199$: $200 \times 170^2$ vs $200 \times 20000^2$ — **14000x** menos trabalho por primo.

Resultado: bulk div poly build **eliminado** (2.78s para 0s, embutido no kernel).

### 13.3 Resultado v3

```
=== SEA v3 --- BSGS + ModDivPoly ===

secp256k1 (256 bits, 78 digitos):
  Elkies primes: 21 (7.15s)
  Schoof primes:  2 (0.03s)
  --- Breakdown ---
  Kernel build:   2.80s
  Frobenius:      4.14s
  BSGS t-search:  0.23s

RESULT: a_p = 432420386565659656852420866390673177327  [7.18s]
Match: YES - VERIFIED
```

### 13.4 Progressao Completa

| Motor | Tempo | Speedup vs Python |
|-------|-------|-------------------|
| Schoof Python | ~21600s (6h) | 1x |
| Schoof + FLINT | ~480s (8min) | 45x |
| SEA v1 (CM kernel) | 265s | 81x |
| SEA v2 (Elkies-only) | 10.5s | 2057x |
| **SEA v3 (BSGS+ModDiv)** | **7.18s** | **3009x** |
| PARI/GP (referencia) | ~1s | — |

> O gap residual de 7s vs 1s do PARI/GP vem de: (1) PARI usa assembly-tuned GMP, (2) SEA eigenvalue computation, (3) multi-threaded Frobenius. Algoritmicamente, estamos no mesmo patamar.

## obsidian/labs/curvas_elipticas_schoof/R3_REVIEW.md

# R3 — Revisão Rigorosa: Curvas Elípticas + Schoof + M₂

**Data:** 2026-05-17
**Escopo:** Todas as claims produzidas nas Fases 1–7 da pesquisa de curvas elípticas.
**Método:** Red-teaming honesto. Cada claim é classificada como ✅ SÓLIDA, ⚠️ PARCIAL, ou ❌ RETRATADA.

---

## 1. ✅ SÓLIDA — Bifurcação Mod 3 da secp256k1

**Claim:** Para $y^2 = x^3 + 7$, se $p \equiv 2 \pmod{3}$ então $a_p = 0$ exato.
**Validação:** 100% em milhares de testes. Matematicamente garantido: quando $p \equiv 2 \pmod 3$, o mapa $x \mapsto x^3$ é bijetivo em $\mathbb{F}_p$, logo a curva tem exatamente $p+1$ pontos.
**Veredicto:** Fato matemático provado. ✅ Pode ir para o brain.

---

## 2. ✅ SÓLIDA — Decomposição de Eisenstein

**Claim:** Todo primo $p \equiv 1 \pmod 3$ se decompõe como $p = s^2 + st + t^2$, e $|a_p| \in \{2s+t, s+2t, t-s\}$.
**Validação:** 329/329 primos, zero exceções (exceto $p=7$ degenerado).
**Veredicto:** Consequência direta da teoria CM de $\mathbb{Z}[\omega]$. ✅ Pode ir para o brain.

---

## 3. ✅ SÓLIDA — Lei do Ressonador Primorial (CM)

**Claim:** A divisibilidade de $N_p$ por um primo pequeno $q$ é governada por $\left(\frac{D}{q}\right)$: amplificação ($R \approx 1.80$) quando split, supressão ($R \approx 0.69$) quando inerte.
**Validação:** 300 primos na bacia de $10^{10}$ via Schoof. Padrão extremamente claro.
**Red-team:** Os valores exatos 1.80 e 0.69 dependem do número de amostras (300). São estimativas empíricas, não constantes exatas. A tendência qualitativa (split=amplificado, inerte=suprimido) é sólida.
**Veredicto:** ✅ O fenômeno qualitativo é sólido. Os valores numéricos são estimativas.

---

## 4. ✅ SÓLIDA — Curva Genérica Obedece Sato-Tate (sem Ressonância)

**Claim:** Para $y^2 = x^3 + 3x + 5$ (sem CM), $R(q) \approx 1.0$ para todos os $q$.
**Validação:** 50 primos em $10^{10}$. Amostra pequena mas consistente.
**Red-team:** 50 primos é pouco para estatística robusta. Mas o resultado é esperado pela teoria (Sato-Tate, agora teorema).
**Veredicto:** ✅ Consistente com teoria estabelecida. Amostra pequena mas suficiente.

---

## 5. ✅ SÓLIDA — Algoritmo de Schoof C++ Nativo (__int128)

**Claim:** Implementação correta de Schoof em C++ sem GMP, usando `__int128`, com 19× speedup sobre JS.
**Validação:**
- Corretude: Batido exaustivamente contra referência JS (1653 testes, 0 fallbacks).
- Performance: benchmark confirmado (~17ms em $10^{10}$, ~8ms em $10^5$ para genérica).
- Bug ψ₄: Descoberta e correção documentadas. O bug era real (coeficientes $c_4, c_5$ invertidos). Mascarado por $a=0$ na secp256k1.
- Fix p<200: Primos degenerados causam loop infinito em Schoof; brute-force fallback resolve.
**Veredicto:** ✅ Motor funcional, validado, documentado. Pode ir para o brain.

---

## 6. ❌ RETRATADA — θ_S1 = 0.363 como "evidência de GRH"

**Claim:** A soma $S_1 = \sum a_p \cdot \log(p)/p$ com "detrend exato" (subtraindo $S_1(\infty)$) dá θ = 0.363, consistente com GRH.
**Red-team CRÍTICO:** O "detrend exato" subtrai $S_1(X_{max})$, a soma completa até 500K. O resíduo $S_1(X) - S_1(X_{max}) = -\sum_{X < p \leq X_{max}} a_p \log(p)/p$ é uma **soma de cauda** que é, por construção, grande para $X$ pequeno e tende a zero para $X \to X_{max}$. O decaimento na tabela M₂ é um **artefato trivial da construção**, não um sinal de GRH. Qualquer soma convergente subtraída do seu limite final exibiria exatamente o mesmo padrão.
**Veredicto:** ❌ Artefato metodológico. NÃO é evidência de GRH.

---

## 7. ⚠️ PARCIAL — θ_S2 = 0.74 (curva genérica, detrend linear)

**Claim:** A soma $S_2 = \sum a_p / \sqrt{p}$ com detrend linear mede θ = 0.74 para curva genérica.
**Red-team:** O valor 0.74 reflete a variância trivial da random walk ($\text{Var}(S_2) \sim \pi(X) \sim X/\ln X$), não a estrutura fina dos zeros de $L(E,s)$. A soma $\sum a_p/\sqrt{p}$ tem cada termo $O(1)$ com variância $O(1)$, então a variância acumulada cresce como o número de termos. Isso dá θ ≈ 1.0 inevitavelmente. O 0.74 (menor que 1.0) provavelmente reflete a escala insuficiente (apenas 3.7 décadas).
**Veredicto:** ⚠️ O valor 0.74 é uma medição honesta mas NÃO prova GRH. Reflete ruído de random walk, não estrutura espectral.

---

## 8. ⚠️ PARCIAL — θ_CM = 1.012 (secp256k1, detrend linear)

**Claim:** A soma $S_2 = \sum a_p / \sqrt{p}$ com detrend linear para secp256k1 dá θ = 1.012.
**Red-team:** Mesmo problema do item 7, agravado pelo drift secular da CM. O valor 1.012 reflete a random walk + drift residual. Não é evidência contra GRH.
**Veredicto:** ⚠️ Medição honesta. Não prova nem refuta GRH.

---

## 9. ⚠️ PARCIAL — "M₂ Termômetro para L(E,s)"

**Claim:** O M₂ pode medir θ para funções-L elípticas como faz para ζ(s).
**Red-team fundamental:** O M₂ funciona para ζ(s) porque ψ(X) - X tem um drift EXATO conhecido (X). O resíduo $O(X^{1/2+\varepsilon})$ é diretamente o sinal GRH. Para $L(E,s)$:
- A linha crítica é Re(s) = 1 (não 1/2).
- O "drift" não é uma expressão simples e fechada.
- Nenhuma das normalizações testadas ($\sum a_p/\sqrt{p}$, $\sum a_p \log p$, $\sum a_p \log p / p$) produz um resíduo limpo análogo a ψ(X) - X.

Para realmente medir θ de L(E,s), seria necessário:
1. Calcular zeros de L(E,s) diretamente (via FFT / explicit formula inversa).
2. Ou usar a fórmula explícita com zeros CONHECIDOS para subtrair o drift exato.
**Veredicto:** ⚠️ Conceito interessante mas não validado. O M₂ não transfere diretamente de ζ para L(E,s).

---

## Resumo para Promoção ao Brain

### ✅ Promover (conhecimento sólido):
1. **Motor Schoof C++ nativo** — Implementação correta, validada, performática.
2. **Lei do Ressonador CM** — Fato empírico sólido, alinhado com teoria de CM.
3. **Sato-Tate vs CM** — Genérica segue ST, CM não. Verificação empírica correta.
4. **Decomposição de Eisenstein** — Fato matemático verificado.
5. **Bug ψ₄ em a=0** — Descoberta técnica valiosa e documentada.

### ❌ NÃO promover (artefatos ou claims não validadas):
1. ~~θ_S1 = 0.363 como "GRH confirmada"~~ — Artefato do detrending.
2. ~~"UNIVERSALIDADE GRH COMPROVADA"~~ — Nunca foi comprovada.
3. ~~θ valores como evidência espectral~~ — Random walk noise, não sinal GRH.

### 📋 Lições Aprendidas
- O M₂ não é portável de ζ(s) para L(E,s) sem adaptação profunda.
- A linha crítica de L(E,s) é Re=1, não Re=1/2. Isso muda fundamentalmente o scaling.
- Para probar GRH em L(E,s), precisamos computar zeros diretamente, não medir θ indiretamente.

## obsidian/labs/curvas_elipticas_schoof/RELATORIO_FINAL_ECDLP_PATTERNS.md

# ECDLP Pattern Research — Relatório Final

## Resumo Executivo

**23 experimentos rigorosos** foram conduzidos para encontrar padrões exploráveis na órbita ECDLP (curva secp256k1, y²=x³+7).

**Resultado:** Estrutura algébrica rica encontrada (equação de Abel, mapa simplético, invariante cúbico), mas **nenhuma que quebre a barreira O(√n)**. TODAS as direções de pesquisa identificadas foram exaustivamente testadas e ENCERRADAS.

---

## Cronologia

| Data | Exp | Teste | Resultado |
|------|-----|-------|-----------|
| 21/05 | 1 | Períodos x(kG) mod {2,3,5,7} | ❌ Sem períodos |
| 21/05 | 2 | Autocorrelação x(kG) | ❌ Nível de ruído |
| 21/05 | 3 | Palindromia x(kG) = x((n-k)G) | ✅ Negation map |
| 21/05 | 4 | F±(x) como raízes de quadrática | ✅ 100% verificado |
| 21/05 | 5 | Discriminante Δ(x) | ✅ Sempre QR |
| 21/05 | 6 | Entropia de σ_k (sinais) | ❌ Completa |
| 21/05 | 7 | D(x) bijeção, ciclo | ✅ ord(2,n) |
| 21/05 | 8 | Roda primorial na órbita | ❌ Uniforme |
| 22/05 | 9 | Smoothness / Index Calculus | ❌ 0/500 B-smooth |
| 22/05 | 10 | Smart attack (curva anômala) | ❌ trace ≠ 1 |
| 22/05 | 11 | Log formal em F_p | ❌ Não converge |
| 22/05 | 12 | Abel equation Δ(a_k) = c_k·Δ(L_k) | ✅✅ Verificado 100% |
| 22/05 | 13 | Série telescópica de λ | ✅ Verificada |
| 22/05 | 14 | Mapa 2D completo (L,x) | ✅ Formulado |
| 24/05 | 15 | **N1: c_k vs bits de k** | ❌ Sem correlação |
| 24/05 | 16 | **N3: Jacobiano det(J)=1** | ✅✅ Prova algébrica |
| 24/05 | 17 | **N3b: Hamiltoniano** | ❌ Só tautológicos |
| 24/05 | 18 | **N2: Composição D^n** | ❌ 4^n exato, 0 cancelamento |
| 24/05 | 19 | **N4: Multi-ponto h(L_k,L_{k+1})** | ⚠️ Invariante cúbico — TAUTOLÓGICO |
| 24/05 | 20 | **N5: Análise p-ádica** | ❌ Entropia completa em todos os dígitos |
| 24/05 | 21 | **N6: Estrutura de p e n** | ❌ n primo, t≠0,1, emb.deg≈n |
| 24/05 | 22 | **N7: Invariante triplo h(L₀,L₁,L₂)** | ⚠️ Resultante de cúbicas — DERIVADO |
| 24/05 | 23 | **N8: Isogenias j=0** | ❌ CM por Z[ζ₃], só habilita GLV |

---

## Descobertas Publicáveis

### 1. Equação de Abel Discreta para ECDLP
$$\Delta(a_k) = c_k \cdot \Delta(L_k)$$

Onde:
- λ_{k+1} = -λ_k + c_k (recorrência de lambda)
- c_k = 2·Gy / (Gx - x_{k+1})
- Verificada 100% em secp256k1 (k=2..200)

### 2. Mapa Simplético det(J) = 1
O mapa ECDLP (L,x) → (c-L, L²-x-Gx) é **area-preserving**:

```
J = | 4·Gy·L/D² - 1    -2·Gy/D² |
    |       2L               -1    |

det(J) = 1 (prova algébrica)
```

Consequência: J ∈ SL(2, F_p), eigenvalues em pares recíprocos.

### 3. Motor SEA com CM-Elkies (3000× speedup)
Contagem de pontos em secp256k1 em 7.18 segundos (vs horas com Schoof básico).

---

## Barreiras Definitivas

| # | Barreira | Tipo de prova | O que impede |
|---|----------|--------------|-------------|
| B1 | c_k ⊥ k | Estatística (8 primos, χ²/n→0) | Ler k dos slopes |
| B2 | Sem invariante polinomial ≤ grau 8 | Gauss mod p | Hamiltoniano clássico |
| B3 | deg(D^n) = 4^n | Simbólica | Cancelamento algébrico |
| B4 | Translação ≠ racional em x | Teórica | Composição direta |
| B5 | H(σ_k) = log2(n) | Info-teórica | Compressão da órbita |
| B6 | h(L_k,L_{k+1}) tautológico | Algébrica | Atalho via slopes consec. |
| B7 | Dígitos p-ádicos entropia máxima | Estatística (4 primos, p^5) | Estrutura em Q_p |
| B8 | n primo, t≠0,1, k≈n | Computacional (M-R, mod exp) | Pohlig-Hellman, MOV, Smart |
| B9 | h(L₀,L₁,L₂) = resultante(C₁,C₂) | Algébrica (null space) | Atalho via 3+ slopes |
| B10 | CM por Z[ζ₃], só GLV 2× | Estrutural (j=0) | Isogenias/endomorphisms |

---

## Direções — TODAS TESTADAS E ENCERRADAS

### TESTADAS e descartadas (Exp 19-23):
1. ~~Invariantes multi-ponto~~ → h(L_k, L_{k+1}) = cúbica, TAUTOLÓGICO (eq. da curva)
2. ~~Invariantes p-ádicos~~ → Entropia completa em todos os dígitos de λ_k e c_k
3. ~~Estrutura de p~~ → n primo, t≠0,1, embedding degree ≈ n, sem fraqueza
4. ~~Invariantes 3+ slopes~~ → h(L₀,L₁,L₂) = resultante de C(L₀,L₁) e C(L₁,L₂), DERIVADO
5. ~~Isogenias j=0~~ → CM por Z[ζ₃] com condutor f de 128 bits, só habilita GLV (2×)

### secp256k1 — Dados Concretos (N6)
- **n é PRIMO** → sem Pohlig-Hellman
- **t = 432420386565659656852420866390673177327** (129 bits) → t≠0 (não supersingular), t≠1 (não anômala)
- **Embedding degree k > 24** → seguro contra MOV/Frey-Rück (para n primo, k = n-1 ≈ 2²⁵⁶)
- **n-1 = 2⁶·3·(cofator de 249 bits)**
- **c = 2³²+977 = 3³×23×79×87547** → forma especial acelera aritmética, não enfraquece ECDLP
- **ω³ ≡ 1 (mod p), λ³ ≡ 1 (mod n)** → GLV decomposition: 256-bit → 2×128-bit

### Única direção prática para Puzzle 135:
- **V58 Kangaroo + GLV + CUDA** com otimização de constantes
- O motor já resolveu Puzzle 66 em 96 min (89M j/s)
- Para Puzzle 135: ~56 anos numa GPU (precisa de ~600 GPUs por 1 mês)
- ECDLP requer O(2¹²⁸) operações de grupo — sem atalho conhecido

---

## Arquivos de Código

| Script | Experimento | Localização |
|--------|-------------|-------------|
| n1_ck_vs_bits.py | Correlação c_k vs bits | codigo/ |
| n1b_mod2_deep.py | Deep dive mod-2 | codigo/ |
| n3_jacobian.py | Jacobiano det(J)=1 | codigo/ |
| n3b_hamiltonian.py | Busca de Hamiltoniano | codigo/ |
| n3c_verify_invariant.py | Verificação tautologia | codigo/ |
| n2_composition.py | Composição D^n | codigo/ |
| n2b_rational_degree.py | Grau racional | codigo/ |
| n4_multipoint.py | Multi-ponto interpolação | codigo/ |
| n4b_verify_multipoint.py | Verificação h(L,L1) | codigo/ |
| n4c_correct_invariant.py | Análise algébrica cúbica | codigo/ |
| n5_padic.py | Análise p-ádica | codigo/ |
| n6_prime_structure.py | Estrutura secp256k1 | codigo/ |
| n7_triple_slope.py | Invariante triplo | codigo/ |
| n7b_verify_triple.py | Verificação resultante | codigo/ |

## obsidian/labs/curvas_elipticas_schoof/RESULTADOS.md

# Resultados V3: O Filtro Primorial é CM, Não x³

## Resultado Definitivo do Teste 4 (A Pergunta Central)

**"O filtro que amplifica primos q≡1(mod 3) e suprime q≡2(mod 3) persiste quando A≠0?"**

| Curva | Tipo | Excesso médio q≡1(3) | Excesso médio q≡2(3) | **Ratio** |
|-------|------|---------------------|---------------------|-----------|
| y²=x³+7 (secp256k1) | CM por Z[ω] | 1.597 | 0.548 | **2.91** |
| y²=x³+1 | CM por Z[ω] | 1.607 | 0.512 | **3.14** |
| y²=x³+x | CM por Z[i] | 0.937 | 1.305 | **0.72** |
| y²=x³-x | CM por Z[i] | 0.924 | 1.249 | **0.74** |
| y²=x³+x+1 | Genérica | 0.922 | 1.190 | **0.77** |
| y²=x³-x+1 | Genérica | 0.856 | 1.059 | **0.81** |
| y²=x³+2x+3 | Genérica | 1.075 | 1.069 | **1.01** |
| y²=x³-7x+10 | Genérica | 1.109 | 1.154 | **0.96** |
| y²=x³+3x+5 | Genérica | 1.120 | 1.086 | **1.03** |

## As 3 Famílias de Curvas São 3 Filtros Primorial Diferentes

### Família 1: CM por Z[ω] (discriminante -3) — A=0
**Ratio ≈ 3.0** → Amplifica q≡1(mod 3), suprime q≡2(mod 3)
- a_p = 0 para 100% dos primos p ≡ 2 (mod 3) ← silêncio absoluto
- Primos 7, 13, 19 amplificados (~1.6×)
- Primos 5, 11, 17 suprimidos (~0.5×)
- **Filtro: mod 3**

### Família 2: CM por Z[i] (discriminante -4) — B=0
**Ratio ≈ 0.73** → Inverte! Amplifica q≡2(mod 3), suprime q≡1(mod 3)
- a_p = 0 para ~50% dos primos (AMBAS classes mod 3)
- Primos 5, 17 amplificados (~1.6×)
- Primos 7, 19 suprimidos (~0.6×)
- **Filtro: mod 4** (porque Z[i] opera com discriminante -4)

### Família 3: Genéricas (sem CM) — A≠0, B≠0
**Ratio ≈ 1.0** → Nenhum filtro! Distribuição uniforme
- a_p = 0 para ~2-3% dos primos (raro, como esperado)
- Todos os primos q aparecem com frequência próxima de 1/q
- **Sem filtro primorial**

## Conclusão

O filtro primorial NÃO é propriedade do expoente cúbico x³.
É propriedade exclusiva da **Multiplicação Complexa (CM)**.

Cada tipo de CM cria um filtro diferente:
- **Z[ω]** (anel de Eisenstein, disc. -3) → filtro mod 3
- **Z[i]** (inteiros de Gauss, disc. -4) → filtro mod 4

Curvas genéricas (sem CM) não possuem filtro primorial nenhum.
A distribuição de N_p por primos pequenos é essencialmente aleatória.

## Implicações para a Pesquisa Primorial

1. **secp256k1 NÃO é uma curva genérica.** Ela é CM por Z[ω].
   Isso explica por que o Bitcoin funciona tão bem para criptografia:
   a estrutura algébrica é extremamente rígida.

2. **O filtro CM é a ponte curva→primo.** A CM conecta a geometria
   da curva a um anel de inteiros algébricos (Z[ω] ou Z[i]),
   e esse anel impõe suas regras de congruência na distribuição
   de pontos da curva.

3. **Sem CM, não há tradução direta.** Para curvas genéricas,
   a distribuição de a_p segue Sato-Tate (semicircular),
   sem viés primorial detectável.

## obsidian/labs/curvas_elipticas_schoof/SINTESE_E_PROXIMOS_PASSOS.md

# Revisão Honesta: Curvas Elípticas vs Bacias Primoriais (secp256k1)

## O que está CORRETO (validado empiricamente)

### 1. A Bifurcação Mod 3 é Real e Absoluta
Para a curva `y² = x³ + 7` (secp256k1), a estrutura dos primos se divide perfeitamente:

| Condição | Spokes mod 30 | Comportamento | Validado? |
|----------|---------------|---------------|-----------|
| p ≡ 2 (mod 3) | 11, 17, 23, 29 | **a_p = 0 sempre** | ✅ 100% |
| p ≡ 1 (mod 3) | 1, 7, 13, 19 | a_p ≠ 0, depende da decomposição de Eisenstein | ✅ 100% |

**Isso é um fato matemático sólido**, não uma conjectura. Para `p ≡ 2 (mod 3)`, o mapa `x → x³` é bijetivo em `F_p`, e a curva tem exatamente `p+1` pontos.

### 2. A Decomposição de Eisenstein Funciona 100%
Todo primo `p ≡ 1 (mod 3)` se decompõe unicamente (a menos de associadas) como:

$$p = s^2 + s \cdot t + t^2 \quad (s \leq t)$$

Nosso script V3 encontrou decomposição para **207/207 primos** (0 falhas).

### 3. O Valor |a_p| é Sempre Uma de 3 Expressões
Para a decomposição `(s, t)` com `s ≤ t`:

$$|a_p| \in \{2t + s, \quad 2s + t, \quad t - s\}$$

Isso foi verificado para **329/329 primos** (apenas `p=7` é caso especial: `a_p=0`).

### 4. Implementação Pura do Algoritmo de Schoof ($O(\log^5 p)$)
Concluímos um solver polinomial para resolver a Equação de Frobenius $\phi^2(P) + [q]P = [t]\phi(P)$ diretamente no anel quociente sobre polinômios de divisão $\psi_\ell$. 
*   **Resultados:** Exaustivamente validado para 1653/1653 testes.
*   **O "Segredo do a=0":** A secp256k1 estava ocultando um bug em $\phi_4$ (onde as posições de coeficientes $c_4$ e $c_5$ se permutavam sem impacto porque ambos valiam $0$). A correção limpou completamente 71% de fallbacks e trouxe o algoritmo a **zero fallbacks** estritos.
*   **Primos Gigantes:** Confirmada escalabilidade com traços de $p > 10^7$ resolvidos em $\sim 15$ms.


## O que está ERRADO (corrigido nesta revisão)

### 1. ❌ O Caráter "Sêxtuplo" nunca funcionou
O script `decodificador_sextuplo.js` calculava variáveis de Eisenstein (ω, unidades, caráter) mas **nunca as usava** para prever `a_p`. O cálculo caía de volta para força bruta. O código "bonito" era decoração.

### 2. ❌ A Roda Mod 210 NÃO determina a regra de seleção
A análise V4 mostrou que agrupar por Spoke Mod 210 **não segrega** as 3 regras. A distribuição dentro de cada spoke é essencialmente uniforme (≈33% cada regra).

### 3. ❌ A Roda Quadrática (s mod 7, t mod 7) também NÃO determina
A tabela `(s%7, t%7)` vs Regra mostra preferências leves mas **nenhuma determinação**. Com apenas 3-6 amostras por célula, os "★" são ruído estatístico.

### 4. ❌ O Sinal de a_p NÃO tem viés por Spoke
A análise de sinal vs Spoke Mod 30 mostra distribuição quase simétrica (~50/50), sem viés significativo.

## O que Aprendemos de Verdade

A **regra de seleção** (qual das 3 expressões, e qual sinal) é determinada pelo **Caráter Cúbico de 7 mod π** nos Inteiros de Eisenstein. Isso é um cálculo modular que depende de como 7 se comporta dentro da fatoração específica `π = s + t·ω` de cada primo. 

**Não é uma propriedade do primo `p` sozinho** — é uma propriedade da interação entre o primo e a constante da curva (`B = 7`). Mudar a curva para `y² = x³ + 1` mudaria completamente qual regra cada primo obedece.

## Próximos Passos (A Era Schoof Nativo em C++)

Com a barreira computacional rompida pelo algoritmo polinomial de Schoof ($O(\log^5 p)$), e agora exportado para a infraestrutura ultrarrápida do C++ (`m2_schoof.cpp` usando registradores `__int128`), cruzamos a fronteira que limitava a pesquisa espectral. O que realizamos e o que vem a seguir:

1. **Sato-Tate vs Filtro Primorial (✅ CONCLUÍDO)**
   - **Realizado:** Scaneamos $a_p$ na bacia profunda de $10^{10}$.
   - **Veredito:** O "filtro primorial" que amplifica/suprime a fatoração de $N_p$ é 100% induzido pela ressonância de Eisenstein em Curvas CM. Em curvas genéricas (ex: $y^2 = x^3 + 3x + 5$), a distribuição deforma para a Lei de Sato-Tate limpa (o Semicírculo de distorção normal).

2. **Termômetro Espectral de Bilhões (✅ CONCLUÍDO)**
   - **Realizado:** Portamos Schoof de JS ($\sim 330$ms para $10^{10}$) para C++ nativo $\sim 17$ms sem depender de `libgmp`. Acoplamos tudo dentro da Sieve Termodinâmica `m2_schoof.cpp`.
   - **Veredito:** O bypass de $O(\log p)$ para $O(\log^5 p)$ blindou o cálculo, eliminando o dependência excludente de heurísticas. A máquina agora extrai espectro de Funções-L nativamente.

3. **Escrita dos Preprints Finais (🚀 PRÓXIMA FRONTEIRA)**
   - **Objetivo:** Iniciar a fase acadêmica, formatando essas descobertas cruciais (Lei do Ressonador CM, e Termômetro M2 de Curvas Elípticas com Schoof C++) para documentação oficial.
   - **Alvo:** Consolidar e resumir os "logs" e roadmaps de todos os repositórios interconectados, encerrando a temporada de mineração algorítmica para a temporada de consolidação teórica.

## obsidian/labs/curvas_elipticas_schoof/pesquisa/lab/notas/N-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md

# N-001. A Lei do Ressonador contra um nulo que ja absorve a decomposicao CM

Briefing de origem: `B-001`
Executada em: 2026-08-02
Validade: 3 ciclos (Artigo 6.4 — depois disso, virar proposta ou arquivar)

> **Ressalva que governa a nota inteira (repetida do `B-001` secao (c), obrigatoria).**
> `C-010` e claim **CONFIRMADO** e o `AGENTS.md` §1 proibe re-pesquisa-lo. Esta nota
> **nao mede se o excesso existe** — ele existe, esta medido, e nada aqui o contesta. Ela
> mede a **atribuicao**: o excesso e consequencia da lei de decomposicao CM que `C-106` ja
> verifica, ou sobra alguma coisa depois dela? E um teste de `LT-015`, nao de existencia.
> **Nenhum desfecho desta nota promove, rebaixa ou re-rotula `C-010`** — qualquer sugestao
> nesse sentido e escalada ao dono (Artigos 7.2 e 7.6) e **nao** ato do executor.

> §27 (shuffle/jitter/binning): **isencao ja delimitada** no Artigo 3.5 (razao de contagens
> contra ensemble nulo nao e medicao de dependencia). Nao re-argumentada aqui; apenas
> registrada como aplicavel. O controle e o proprio nulo (item 3) + §28 + a calibracao do
> zero (item 4) + a celula construida (item 5).

---

## Faixas de dados tocadas (contaminadas)

| o que | faixa |
|---|---|
| primos `p` (producao) | `5 <= p <= 10^6` (78 495–78 496 primos por curva), e as escalas menores `10^4` e `10^5` |
| primos `p` (ground truth §30) | `p < 500` (contagem direta), `p <= 10^5` (contra `codigo/ap_D7_0M.csv`, **leitura apenas**), amostras `{101, 1009, 10007, 50021, 100003, 500009, 999983}` contra `codigo/schoof.js` |
| `q` | `{5,7,11,13,17,19,23,29,31,37,41,43,47}` (e o subconjunto `{5,7,11,13,17,19}` no item 1, que sao os `q` de `deep_resonance.js`) |
| `D` | `{-3,-4,-7,-8,-11,-19,-43}` |
| curvas | as 7 curvas CM canonicas (abaixo) + a generica `y²=x³+3x+5` + `y²=x³+7` (D=-3, item 1) |
| enumeracao exaustiva de grupo (item 2) | `GL_2(F_q)` e normalizadores de Cartan para `q ∈ {5,7,11,13}` |

**NAO tocado, conforme proibicao:** nenhum `p >= 10^8`; `codigo/ap_D7_10M.csv` **nao foi
lido**; nenhum artefato/soma/expoente de M₂ EC; `deep_resonance.js` e
`conjectura_ressonador.js` foram **lidos e nao executados**; nada em `codigo/` foi editado.

**Precisei de algo fora da faixa e NAO toquei (registro exigido):** as tres curvas
mal-rotuladas de `conjectura_ressonador.js` (ver item 1) tem CM real de discriminante
`-27`, `-28` e *nenhum*. Rodar o pipeline nelas responderia diretamente o quanto a
manchete de 8 discriminantes esta contaminada, mas `-27` e `-28` estao **fora** do
`D ∈ {-3,-4,-7,-8,-11,-19,-43}` autorizado. **Nao rodei.** Fica registrado como
necessidade.

---

## Observacoes numericas

Todos os numeros abaixo nomeiam o script de scratch que os gerou (§43). Scripts em
`pesquisa/lab/scratch/`: `lib_cm.js`, `s0_diag_curvas.js`, `s1_ap_cm.js`, `s2_predicao.js`,
`s3_nulo.js`, `s4_generica.js`, `s5_manchete.js`. Checkpoints `ck_*.json` por
(D, escala) e saidas `out_s3_1e6.txt`, `out_s3_1e5.txt`, `out_s4_1e6.txt`.

### §30 — ground truth ANTES de qualquer resultado novo (`s1_ap_cm.js --gt`)

| verificacao | resultado |
|---|---|
| `a_p` por ordem-de-ponto vs contagem direta O(p), `p < 500`, 7 curvas | **647/647 PASS** |
| `y²=x³+7` vs `codigo/ap_D7_0M.csv`, `p <= 10^5` | **9589/9589 PASS** |
| motor **Schoof do lab** (`codigo/schoof.js`, `C-014`/`C-062`) vs meu `a_p`, 7 curvas × {101, 1009, 10007} | **21/21 PASS** |
| BSGS (curva generica) vs contagem direta, `p < 2000` | **300/300 PASS** (`s4_generica.js`) |
| BSGS vs Schoof do lab em `{10^4 … 10^6}` | **5/5 PASS** |
| n° de solucoes de `4p = t² + \|D\|b²` para `p` split, `p <= 2·10^4` | 3 (D=-3), 2 (D=-4), 1 (demais) — igual a `h·w/2`, como a teoria exige |

### Item 1 — o que a manchete de `C-010` realmente afirma (`LT-014`, so leitura)

Quantidades exatas, lidas no fonte, **sem executar**:

- `codigo/conjectura_ressonador.js` (linhas 106-108, 165, 171-174): `excesso` =
  `(100·dd.div/dd.total)/(100/q)`, ou seja **densidade observada de `q | N_p` dividida por
  `1/q`** (contagem de primos com `q | N_p`, **sem** multiplicidade). Agrega em
  `avgSplit`/`avgInert` (medias **nao ponderadas** de `excesso` sobre os `q` de cada classe)
  e a manchete e `ratio = avgSplit/avgInert`. Faixa embutida: `LIMIT = 2000n`, `qPrimos`
  `[5..47]`, 8 discriminantes, `calcularNp` por forca bruta O(p). Classificador embutido:
  `AMP` se `excesso > 1.2`, `SUP` se `< 0.8`, `NEU` no meio (linha 111).
- `codigo/deep_resonance.js` (linhas 33-40, 54-56): `ratio = actual/expected` com
  `actual = Σ_p v_q(N_p)` — **soma de VALUACOES** (`while (temp % q === 0n)`, conta
  multiplicidade) — e `expected = LIMIT/(q-1)`, **nao** `LIMIT/q`. Faixa: 300 primos a
  partir de `10^10`, curva `y²=x³+7`, `q ∈ {5,7,11,13,17,19}`.

**(i) O "excesso 1.80" e `ratio` ou `avgSplit`?** **Nenhum dos dois.** O unico lugar do lab
onde `1.80` aparece com esse sentido e `PREPRINT_SCHOOF_M2.md` §2.B: *"amplificacao
(O/E ≈ 1.80) para primos split … e supressao (O/E ≈ 0.69) para inertes"*, atribuido a
`p ≈ 10^10` — isto e, a quantidade **(b)**, a razao de **valuacoes** de `deep_resonance.js`,
por `q`, sobre 300 primos. Nao e `ratio` (que em `conjectura_ressonador.js` vale ~2.5-3.3,
tabelado em `COMPILADO_DESCOBERTAS.md` §4.10 como 2.23-3.34) nem `avgSplit` (~1.52-1.59).
Reproduzindo **a quantidade (b)** na faixa **autorizada** (`s5_manchete.js`, `y²=x³+7`,
`p <= 10^6`, 78 495 primos — **nao** e reproducao do `10^10`):

| q | `(-3/q)` | [A] `excesso` = dens·q | [B] razao de valuacoes = `Σv_q / (n/(q-1))` |
|---|---|---|---|
| 5 | -1 | 0.7295 | 0.7989 |
| 7 | +1 | 1.6531 | **1.7538** |
| 11 | -1 | 0.5910 | 0.6265 |
| 13 | +1 | 1.5780 | 1.6162 |
| 17 | -1 | 0.5616 | 0.5838 |
| 19 | +1 | 1.5477 | 1.5784 |

media [B]: split **1.6495**, inerte **0.6697**. As duas manchetes (`1.80`/`0.69`) sao
compativeis com **[B]** e incompativeis com **[A]**. **Conclusao do item 1(i): `1.80` e a
razao de valuacoes de `deep_resonance.js`, nao `ratio` nem `avgSplit`.**

**(ii) Os "664K primos, 0 falhas" vem do mesmo script e da mesma faixa que o 1.80?**
**Nao.** `664579` aparece uma unica vez no lab, em `PREPRINT_SCHOOF_M2.md` §4, dentro do
bloco de saida do `m2_schoof.exe` (`Total: 664579 primes (332194 split), S2=-493.04`) —
artefato **M₂ EC**, `10^7` primos, dominio retratado (`R-09`/`R-10`/`C-108`). "0 falhas" no
sentido de auditoria aparece como `1653/1653 corretos … zero fallbacks`
(`COMPILADO_DESCOBERTAS.md` §4.10, `LOG_PESQUISA.md`), que e a auditoria do **Schoof**, nao
do ressonador. Ou seja: tres artefatos distintos, tres faixas distintas. A frase
**"664K primos, 0 falhas" como suporte de `C-010` fica marcada NAO-VERIFICADA** (§43): nao
existe no repositorio do lab um artefato com essa contagem que meca o excesso de `q | N_p`.

**Defeito de fonte encontrado no item 1 (com precedencia interna).** A tabela `cmCurvas`
de `codigo/conjectura_ressonador.js` (linhas 53-62) rotula tres curvas com o
discriminante errado. Medido em `s0_diag_curvas.js` (j-invariante + determinacao empirica
do disc CM por `4p - a_p² = |D|b²` em ate 40 primos ordinarios):

| linha do fonte | rotulo | `j` | disc CM real |
|---|---|---|---|
| `A=-120, B=506` | `-11` | `-12288000` | **-27** (corpo `Q(√-3)`) |
| `A=-595, B=5586` | `-19` | `16581375` | **-28** (corpo `Q(√-7)`) |
| `A=-7370, B=243528` | `-43` | `846473940.03…` | **nenhum** — nao e curva CM |

Isto **ja esta documentado dentro do lab**: `codigo/correcao_e_funcao_L.js`, linhas 6-17,
abre com *"as curvas para disc -11, -19, -43 estavam ERRADAS"* e da a lista canonica. A
terceira linha e um erro de transcricao: a curva canonica de `-67` e
`y²+y = x³-7370x+243528` (Weierstrass geral) e o `+y` foi perdido ao copiar para forma
curta. **`conjectura_ressonador.js` nunca foi corrigido**, e e ele que o `B-001` nomeia como
fonte da manchete. As demais 5 linhas (`-3,-4,-7,-8,-12`) conferem.
**Por isso todo o resto desta nota usa as curvas canonicas de `correcao_e_funcao_L.js`**,
convertidas para forma curta `Y² = X³ - 27c₄X - 54c₆` (Q-isomorfa, mesmo `a_p` para `p>3`),
com `j` conferido: `0, 1728, -3375, 8000, -32768, -884736, -884736000` — todos batendo com
os `j` de classe 1 tabelados. Os discriminantes continuam **exatamente** os 7 autorizados.

### Item 2 — valor PREDITO, zero parametro ajustado (`LT-007`) — `s2_predicao.js`

Enunciado usado (teoria CM + Chebotarev): para `E/Q` com CM pela ordem de discriminante
`D` e `q` impar, `q ∤ D` e `q ∤` condutor, a imagem de `Gal(Q̄/Q)` em `Aut(E[q]) ≅ GL₂(F_q)`
e o **normalizador `N(C)` de um subgrupo de Cartan** `C`, **split** quando `(D/q)=+1` e
**nao-split** quando `(D/q)=-1`; `Frob_p ∈ C` sse `p` e split em `K=Q(√D)`; e
`N_p ≡ det(Frob_p - I) (mod q)`. Contando os elementos com autovalor 1:

- `(D/q)=+1`: `δ₊(q) = (3q-4) / (2(q-1)²)` → **`excesso₊ = q(3q-4)/(2(q-1)²)`**
- `(D/q)=-1`: `δ₋(q) = (q+2) / (2(q²-1))` → **`excesso₋ = q(q+2)/(2(q²-1))`**
- sem CM (imagem `= GL₂(F_q)`): `δ₀(q) = (q³-2q)/((q²-1)(q²-q))` → **`excesso₀ = q·δ₀`**

Limites: `excesso₊ → 3/2`, `excesso₋ → 1/2`, `ratio → 3`, `excesso₀ → 1`.
**Nenhuma constante foi ajustada** — as tres formulas sao contagens exatas de classes de
conjugacao. Conferidas por **enumeracao exaustiva do grupo** para `q ∈ {5,7,11,13}`:
concordancia ate `1e-12` em todos os 12 casos (`ck_predicao_item2.json`, "PASS").

**Fonte primaria (Artigo 5).** *Ficha conferida, nao lido* — para os tres:
Serre, *Proprietes galoisiennes des points d'ordre fini des courbes elliptiques*,
Invent. Math. **15** (1971/72), 259-331; Lang & Trotter, *Frobenius Distributions in
GL₂-Extensions*, Springer LNM **504** (1976), 274 pp.; Deuring, *Die Typen der
Multiplikatorenringe elliptischer Funktionenkörper*, Abh. Math. Sem. Univ. Hamburg **14**
(1941), 197-272. **Nenhum texto primario foi lido durante a execucao** (sem acesso ao
texto integral; e resumo de motor de busca nao vale, `B-001` item 2). O que substitui a
leitura, e esta declarado como tal, e a **enumeracao exaustiva** acima: ela verifica a
aritmetica da deducao, **nao** o enunciado de imagem de Galois, que continua apoiado em
referencia nao lida. **Esta e uma fragilidade declarada do item 2.**

### Item 3 — o nulo (`LT-002`) — `s3_nulo.js`, escala `10^6`, **30 seeds** (§28)

Construcao. Por primo `p`: **preserva** a classe inerte/split em `K` (por construcao — o
conjunto de `t` admissiveis vem da enumeracao de `4p = t²+|D|b²`, nao de sorteio),
`a_p = 0` em todo `p` inerte, e o vinculo de norma em todo `p` split; **randomiza**
uniformemente **qual** solucao admissivel e **qual sinal** — isto e, a escolha aritmetica
do `π` primario e do caractere `χ₆` que `C-106` fixa. N° de candidatos assinados por primo
split: **6** (D=-3), **4** (D=-4), **2** (|D|>=7). **A escolha nao e unica em nenhum dos 7
discriminantes**, logo o item 3 nao para (a clausula de parada do `B-001` nao dispara).
Coerencia verificada: o `a_p` real e candidato admissivel em **78 495/78 495** (ou
78 496/78 496) primos, nos 7 discriminantes — `PASS`.

`ratio = avgSplit/avgInert`, definido exatamente como no fonte:

| D | `ratio_real` | `⟨ratio_null⟩ ± σ` | [min, max] | z | dentro de 2σ |
|---|---|---|---|---|---|
| -3 | 2.7303 | 2.7303 ± 0.0131 | [2.6989, 2.7644] | -0.01 | **SIM** |
| -4 | 2.7953 | 2.7925 ± 0.0122 | [2.7559, 2.8145] | +0.23 | **SIM** |
| -7 | 2.6912 | 2.6952 ± 0.0113 | [2.6756, 2.7197] | -0.35 | **SIM** |
| -8 | 2.6917 | 2.6884 ± 0.0111 | [2.6702, 2.7127] | +0.29 | **SIM** |
| -11 | 2.7873 | 2.7869 ± 0.0096 | [2.7675, 2.8029] | +0.04 | **SIM** |
| -19 | 2.9430 | 2.9371 ± 0.0095 | [2.9193, 2.9621] | +0.62 | **SIM** |
| -43 | 2.5798 | 2.5805 ± 0.0106 | [2.5631, 2.6070] | -0.07 | **SIM** |

**7/7 dentro de ±2σ**; o maior desvio e `0.62σ`. Repetido na escala `10^5` (30 seeds,
`out_s3_1e5.txt`): tambem **7/7 dentro**, maior desvio `1.69σ` (D=-4).

**`LT-016` — o que a restricao arrasta junto (declarado, e medido).** Preservar `|a_p|`
arrasta: (i) a paridade de `a_p`, logo `N_p mod 2` fica **identico** ao real — medido:
densidade de `N_p` par = `0.667074` no real e `0.667074` no nulo (D=-11, `10^6`); um teste
com `q=2` sob este nulo seria **vazio** (por isso `q=2` nao entra em lugar nenhum, o que
tambem e a regra do fonte); (ii) `a_p² mod q`, logo **qualquer** estatistica que so dependa
de `a_p²` e identica por construcao — medido: densidade de `q | (N_p·Ñ_p)` (`Ñ_p = p+1+a_p`,
o twist) real vs nulo = `0.499229/0.499229` (q=5), `0.104287/0.104287` (q=7),
`0.047748/0.047748` (q=13). (iii) A posicao exata na janela de Hasse. O nulo **so** move o
sinal/a unidade — que e exatamente o objeto em disputa.

### Item 4 — calibracao do zero, seeds DISJUNTOS (`LT-012`) — `s3_nulo.js`

Pseudo-real = uma realizacao do nulo (seed `90001+|D|`) posta no lugar do objeto real,
contra ensemble fresco de **30 seeds disjuntos** (`50001..50030`, disjuntos tanto de
`1..30` do item 3 quanto do seed pseudo):

| D | `ratio_pseudo` / `⟨ratio_null⟩` | desvio (erros-padrao **da media**) | desvio (σ de **uma** realizacao) | `⟨A⟩` vs `⟨B⟩` (ensembles disjuntos) |
|---|---|---|---|---|
| -3 | 1.0006 | +0.69 | +0.13 | +0.24σ |
| -4 | 0.9998 | -0.31 | -0.06 | -1.31σ |
| -7 | 0.9989 | -1.62 | -0.30 | -0.93σ |
| -8 | 1.0040 | +6.27 | +1.14 | +0.54σ |
| -11 | 0.9961 | -6.47 | -1.18 | -1.81σ |
| -19 | 1.0000 | -0.05 | -0.01 | -0.86σ |
| -43 | 1.0027 | +4.85 | +0.89 | -1.88σ |

**Leitura.** O briefing pediu o desvio **em erros-padrao da media**; ele esta na coluna 3 e
chega a `6.47`. Isso **nao** indica zero deslocado: uma **unica** realizacao tem espalhamento
`σ`, nao `σ/√30`, logo o desvio esperado em unidades de erro-padrao da media e `√30 ≈ 5.48`
— os valores `6.27`, `-6.47`, `4.85` estao na escala esperada. Na escala propria (coluna 4)
o maior desvio e `1.18σ`. E o teste de deslocamento no nivel certo (media de 30 seeds contra
media de 30 seeds disjuntos, coluna 5) da no maximo `1.88σ`, com `|z| < 2` nos 7 casos.
**O zero devolve o valor neutro: `ratio_pseudo/⟨ratio_null⟩ ∈ [0.9961, 1.0040]`, isto e,
dentro de 0.4% de 1 em todos os 7 discriminantes. Zero NAO deslocado; o item 3 se le contra
um zero correto.**

### Item 5 — celula de controle CONSTRUIDA: curva sem CM (`LT-013`) — `s4_generica.js`

`y² = x³ + 3x + 5` (a mesma de `codigo/deep_generic.js`), `p <= 10^6`, 78 495 primos,
`a_p` por BSGS validado contra contagem direta e contra o Schoof do lab.

- **`a_p = 0` em 98/78 495 = 0.125%** (uma curva CM da ~50%: medido 49.98%-50.09% nos 7 D).
- `ratio` com **particao fantasma** (usando o rotulo `(D/q)` de cada discriminante CM, que
  na generica nao significa nada): **0.9680, 0.9759, 0.9849, 0.9934, 0.9986, 1.0115,
  1.0497** para `D = -7, -43, -3, -8, -11, -4, -19`. Faixa **[0.968, 1.050]**, contra
  **[2.58, 2.94]** nas curvas CM. **Nenhuma separacao split/inerte. A predicao
  pre-registrada do item 5 PASSOU; a bifurcacao (C) por esse lado NAO dispara.**
- Os valores fantasma acompanham o esperado sob imagem `GL₂` (a media de `excesso₀(q)`
  sobre conjuntos de `q` diferentes nao da exatamente 1): predito `0.9789, 0.9623, 0.9923,
  0.9795, 1.0051, 1.0113, 1.0419` para os mesmos D — concordancia ate `~0.015`.

### Item 6 — a variavel nomeada ORDENA o efeito? (`LT-015`) — `s3_nulo.js`

Tabela agregada, `p <= 10^6`, pool dos 7 discriminantes (media nao ponderada de
`excesso_real` sobre os D de cada classe; `#D` = quantos D contribuem). **>= 3 valores de
`q` por classe, como exigido** (13 por classe).

| q | (D/q) | #D | `excesso_real` | `excesso_predito` (item 2) | `⟨excesso_null⟩ ± σ` |
|---|---|---|---|---|---|
| 5 | +1 | 3 | 1.7160 | 1.7188 | 1.7185 ± 0.0058 |
| 7 | +1 | 2 | 1.6533 | 1.6528 | 1.6531 ± 0.0079 |
| 11 | +1 | 4 | 1.5940 | 1.5950 | 1.5899 ± 0.0082 |
| 13 | +1 | 3 | 1.5732 | 1.5799 | 1.5779 ± 0.0110 |
| 17 | +1 | 4 | 1.5566 | 1.5605 | 1.5584 ± 0.0102 |
| 19 | +1 | 2 | 1.5582 | 1.5540 | 1.5607 ± 0.0109 |
| 23 | +1 | 4 | 1.5434 | 1.5444 | 1.5408 ± 0.0097 |
| 29 | +1 | 2 | 1.5297 | 1.5351 | 1.5329 ± 0.0140 |
| 31 | +1 | 3 | 1.5357 | 1.5328 | 1.5313 ± 0.0153 |
| 37 | +1 | 4 | 1.5226 | 1.5274 | 1.5188 ± 0.0184 |
| 41 | +1 | 3 | 1.5151 | 1.5247 | 1.5237 ± 0.0185 |
| 43 | +1 | 4 | 1.5241 | 1.5235 | 1.5197 ± 0.0177 |
| 47 | +1 | 3 | 1.5109 | 1.5215 | 1.5212 ± 0.0169 |
| 5 | -1 | 4 | 0.7270 | 0.7292 | 0.7278 ± 0.0019 |
| 7 | -1 | 4 | 0.6564 | 0.6563 | 0.6560 ± 0.0019 |
| 11 | -1 | 2 | 0.5949 | 0.5958 | 0.5958 ± 0.0022 |
| 13 | -1 | 4 | 0.5823 | 0.5804 | 0.5831 ± 0.0018 |
| 17 | -1 | 3 | 0.5626 | 0.5608 | 0.5621 ± 0.0018 |
| 19 | -1 | 4 | 0.5544 | 0.5542 | 0.5552 ± 0.0019 |
| 23 | -1 | 3 | 0.5442 | 0.5445 | 0.5440 ± 0.0021 |
| 29 | -1 | 5 | 0.5296 | 0.5351 | 0.5309 ± 0.0020 |
| 31 | -1 | 4 | 0.5403 | 0.5328 | 0.5410 ± 0.0019 |
| 37 | -1 | 3 | 0.5246 | 0.5274 | 0.5252 ± 0.0015 |
| 41 | -1 | 4 | 0.5221 | 0.5247 | 0.5217 ± 0.0019 |
| 43 | -1 | 2 | 0.5196 | 0.5235 | 0.5190 ± 0.0019 |
| 47 | -1 | 4 | 0.5194 | 0.5215 | 0.5206 ± 0.0020 |

(As tabelas por discriminante individual, com `se` binomial e `z` contra predito e contra
nulo, estao em `ck_nulo_D*_1000000.json` e em `out_s3_1e6.txt`. Nos 7 × 12-13 = 87 pares
`(D,q)` individuais o maior desvio de `excesso_real` contra o **predito** foi
`|z_bin| = 1.12` — `D=-43, q=41`, `1.4939` contra `1.5247`.)

**Resposta ao item 6:** `excesso_real` **acompanha a dependencia em `q`** que o item 2
preve, e nao apenas o sinal de `(D/q)`. Na classe `+1` o valor **decresce monotonicamente**
de `1.716` (`q=5`) para `1.511` (`q=47`), contra o predito `1.7188 → 1.5215`; na classe
`-1` decresce de `0.727` para `0.519`, contra `0.7292 → 0.5215`. A **amplitude da variacao
dentro de cada classe** (0.21 na classe `+1`, 0.21 na classe `-1`) e da mesma ordem que a
metade da separacao entre classes, e e reproduzida **sem nenhum parametro livre**. Isto e
mais forte que "dois extremos": `(D/q)` seleciona o **ramo** (`3q-4)/(2(q-1)²)` vs
`(q+2)/(2(q²-1))`), e `q` ordena o efeito **dentro** de cada ramo. Concordancia relativa
`|exc_real - exc_predito| / exc_predito`: **< 1% em 24/26 celulas**, pior caso **1.40%**
(`q=31`, classe `-1`: `0.5403` contra `0.5328`).

---

## O que parece estrutura

1. **A separacao split/inerte e real, forte e ordenada por `q`** — nada aqui a contesta
   (nem poderia: `C-010` esta CONFIRMADO). `ratio_real ∈ [2.58, 2.94]` nos 7
   discriminantes contra `[0.968, 1.050]` na curva sem CM.
2. **A separacao e inteiramente devolvida por um nulo que so preserva a decomposicao CM
   (inerte/split + `a_p=0` inerte + vinculo de norma) e randomiza a escolha de `π`/`χ₆`.**
   `7/7` discriminantes com `ratio_real` dentro de `⟨ratio_null⟩ ± 2σ`, maior desvio
   `0.62σ` em `10^6` e `1.69σ` em `10^5`. **A escolha aritmetica do `π` primario / do
   caractere sextico nao carrega informacao mensuravel sobre `q | N_p`** nesta faixa.
   Isto e o resultado central da tarefa.
3. **O valor absoluto do excesso e predito com zero parametro ajustado.** `excesso₊ =
   q(3q-4)/(2(q-1)²)` e `excesso₋ = q(q+2)/(2(q²-1))` batem com o medido em 26/26 celulas
   agregadas (24 delas dentro de 1%, pior caso 1.40%) e em 87/87 pares `(D,q)` individuais
   (`|z_binomial| <= 1.12`). O "ratio ~ 3" que o lab observa
   empiricamente e o limite `q → ∞` de `(3q-4)(q+1)/((q-1)(q+2))`.
4. **A celula construida faz o que a teoria manda**, inclusive no detalhe fino: a curva sem
   CM nao da `1` exato, da `q·(q³-2q)/((q²-1)(q²-q))`, de `1.198` (q=5) a `1.021` (q=47), e
   o medido acompanha (`|z| <= 1.31` em 13/13).
5. **A observacao (2)+(3) tem um motivo estrutural, nao amostral**: trocar o sinal de `a_p`
   corresponde a multiplicar o elemento de Frobenius por `-1`, que **pertence ao Cartan**;
   trocar de solucao admissivel corresponde a multiplicar por uma unidade de `O_D`, que
   tambem pertence. Sao translacoes no grupo, e translacao preserva a medida de Haar de
   Chebotarev. O nulo, portanto, tinha de devolver o valor real **em media** — o que o
   teste mede e se a escolha aritmetica **especifica** (que e uma funcao determinada de
   `p`, e poderia correlacionar-se com `p mod q`) desvia disso na amostra finita. Nao
   desvia.

## O que parece ruido ou transiente

- Os desvios individuais `z_pred` e `z_null` por `(D,q)` sao todos `|z| < 2.1` e sem padrao
  em `q` nem em `D` — flutuacao amostral. O unico `|z_null| > 2` em 87 celulas foi `-2.07`
  (`D=-8, q=37`), compativel com 87 testes.
- O desvio "6.47 erros-padrao da media" do item 4 e **artefato de escala**, nao sinal:
  e uma realizacao unica comparada contra a incerteza da media de 30. Na escala certa vale
  `1.18σ`. Registrado assim para nao ser lido como zero deslocado.
- A diferenca `ratio` entre escalas (`10^5` vs `10^6`) — por ex. `D=-11`: `2.8555` → `2.7873`
  — e transiente de amostra pequena: em `10^5` o `σ` do nulo e ~3× maior (`0.0258` vs
  `0.0096`) e o real acompanha o nulo nas duas escalas.

## Recomendacao

**descartar** — como linha de descoberta.

Bifurcacao ocorrida: **(A)**, na forma mais limpa possivel. `ratio_real` esta **dentro** de
`⟨ratio_null⟩ ± 2σ` em **7/7** discriminantes (o criterio pedia `>= 2`), e `excesso_real` e
compativel com o predito de **zero parametros** do item 2 em **todas** as celulas
(`|z| <= 1.12` nos 87 pares `(D,q)`). O item 4 mostra o zero **nao** deslocado
(`pseudo/⟨null⟩ ∈ [0.9961, 1.0040]`) e o item 5 **passou** a predicao pre-registrada
(generica nao separa: `ratio ∈ [0.968, 1.050]`) — logo a bifurcacao **(C) nao dispara** e
os itens 3 e 6 **se leem**.

Concretamente: **a Lei do Ressonador e corolario da lei de decomposicao CM.** Registrar
como **validacao numerica da literatura** (Artigo 5.3), nao como descoberta — o teto de
recompensa foi declarado antes de gastar e (A) era o desfecho mais provavel. Isto **fecha
a clausula 2 de `OP-029`** e **nao** contesta, promove nem rebaixa `C-010`, que continua
CONFIRMADO exatamente como esta.

Duas ressalvas que o proximo ciclo deve carregar por escrito, e que **nao** sao
recomendacoes minhas:

- o item 2 apoia-se em enunciado de imagem de Galois cuja fonte primaria esta com **ficha
  conferida, nao lida**; a enumeracao exaustiva verifica a aritmetica da deducao, nao o
  enunciado;
- a tabela `cmCurvas` de `codigo/conjectura_ressonador.js` continua com 3 curvas
  mal-rotuladas (item 1). Esta nota nao a corrigiu (proibido editar `codigo/`) e nao rodou
  nada nas curvas erradas (fora da faixa `D` autorizada).

## Achado nao previsto (OBRIGATORIO — responda mesmo que seja "nenhum")

**`1.2064 ± 0.0076`.** E o `excesso` medido em `q = 5` para a curva **sem CM**
`y² = x³ + 3x + 5`, `p <= 10^6`, 78 495 primos (`s4_generica.js`, checkpoint
`ck_generica_1000000.json`, primeira linha da tabela "item 5: excesso por q"). O
classificador embutido em `codigo/conjectura_ressonador.js`, linha 111, e
`observado = excesso > 1.2 ? "AMP" : excesso < 0.8 ? "SUP" : "NEU"`. O valor predito
sem CM para `q=5` e `1.1979` (`s2_predicao.js`, coluna `exc_generica`).

Nao interpreto, nao promovo, nao redireciono o ciclo.

## Desfecho

**Arquivada em 2026-08-02** (decisao do diretor, ciclo 2) **por bifurcacao (A) atingida na
forma limpa: a linha morre como descoberta e se registra como validacao numerica da
literatura (Artigo 5.3).**

Motivo completo, para nao ser relido como desistencia:

1. **O criterio de morte pre-registrado no `B-001` disparou com folga.** Ele pedia
   `ratio_real` dentro de `⟨ratio_null⟩ ± 2σ` em **>= 2** discriminantes; saiu **7/7**, maior
   desvio `0.62σ` em `10^6` e `1.69σ` em `10^5`. Nao ha residuo para perseguir.
2. **As duas pre-condicoes de leitura passaram**, logo o resultado se le: o zero **nao** esta
   deslocado (item 4, `pseudo/⟨null⟩ ∈ [0.9961, 1.0040]`, seeds disjuntos) e a celula
   construida **passou** a predicao pre-registrada (item 5, generica em `[0.968, 1.050]`
   contra `[2.58, 2.94]` nas CM). A bifurcacao **(C) nao disparou**.
3. **Nao ha o que propor.** Uma proposta exige tese com nulo previsto; aqui o nulo **e** a
   explicacao, e o valor absoluto ja e predito com **zero parametro ajustado**
   (`excesso₊ = q(3q-4)/(2(q-1)²)`, `excesso₋ = q(q+2)/(2(q²-1))`, 87/87 pares `(D,q)` com
   `|z_bin| <= 1.12`). Formalizar isso como proposta seria pre-registrar uma identidade da
   teoria CM — exatamente o que o `AGENTS.md` §44 barra.
4. **Fecha a clausula 2 de `OP-029`** (a clausula 1 ja estava fechada por `C-106`).
   Registrado no `ROADMAP` como atualizacao da coluna `Notas`, sem mover a linha de secao —
   mover e do curador.

**O que esta nota NAO faz, e o proximo ciclo nao deve ler que faz:** nao contesta, nao
promove e nao rebaixa `C-010`, que continua **CONFIRMADO** exatamente como esta. O que ela
estabelece e a **atribuicao** (`LT-015`): o excesso e corolario da lei de decomposicao CM,
nao residuo aritmetico da escolha de `π` primario / `χ₆`. As duas ressalvas que a nota manda
carregar (fonte primaria do item 2 **nao lida**; `cmCurvas` mal-rotulada em
`codigo/conjectura_ressonador.js`) foram transportadas para o `LOG_PESQUISA.md` e para o
`ROADMAP` (`OP-048`, `OP-047`) — nao morrem com a nota.

**Achado nao previsto — endereçado (nao ignorado):** o `1.2064 ± 0.0076` da curva **sem CM**
em `q=5`, contra o limiar fixo `excesso > 1.2 ⟹ "AMP"` da linha 111 do fonte, foi
**acatado e registrado como `OP-047`**. Ver o registro do ciclo 2 no `diario.md`.

## obsidian/labs/curvas_elipticas_schoof/resultados/auditoria_m2_ec_2026-05-19.md

# Auditoria — M2 EC e Detrends para 12528.a1

## Autor
Guilherme Farias Lima

## Status
Auditoria R1 / Bloqueio de interpretacao

## Nivel de Rigor
R1

## Objetivo
Revisar o estado do Termometro M2 aplicado a curvas elipticas antes de gastar nova escala, separando engenharia validada, claims em conflito e hipoteses ainda nao robustas.

## Contexto

A frente `12528.a1` ja possui uma base solida para coeficientes e zeros:

- Curva correta: `y^2 = x^3 - 387x + 2930`.
- Condutor: `N = 12528`.
- Ground truth local no `m2_schoof.cpp`: `22/22` tracos de Frobenius passam contra LMFDB.
- Zeros por Mellin/funcao theta: documento R3 em `obsidian/brain/propostas/P-001_zeros_LE_12528a1/`.

O problema auditado aqui e diferente: medir um expoente tipo M2 a partir de somas parciais de coeficientes.

## Inconsistencia de Registro

Ha tensao entre documentos consolidados:

- `obsidian/brain/REGISTRY.md` ainda lista `C-012` como confirmado: `Σa_p/√p e soma correta para M2 EC`.
- `obsidian/brain/.research/RETRACTIONS.md` inclui `R-09`: `Σa_p/√p e soma correta para M2 EC` foi retratado, pois a variancia trivial `O(X/log X)` pode dominar o sinal.
- `R-10` tambem retrata uma leitura de soma convergente como confirmacao de GRH.

Conclusao da auditoria: enquanto essa divergencia existir, nenhum resultado novo de M2 EC deve ser promovido para R3. A rota M2 permanece exploratoria no laboratorio.

## Evidencia Computacional Recente

| Experimento | Escala | Resultado |
|---|---:|---|
| smoke | `100k` | `CV=0.7577`, inconclusivo |
| intermediario | `300k` | `CV=0.5447`, melhor mas instavel |
| research | `1M` | `CV=0.6104`, nao estabilizou |
| local detrend | `300k` | piorou: `CV=0.7302` |
| log estrutural | `300k` | falhou: `CV=0.5734` |
| holdout 5 janelas | `300k` | split bom tinha so 2 janelas; fragil |
| holdout 10 janelas | `300k` | odd->even `CV=0.3024`, even->odd `CV=0.9629`; falhou robustez |

## Avaliacao Critica

**O que funciona:** o motor Schoof C++ e a normalizacao modular da curva 12528.a1 estao operacionais; o ground truth local evita interpretar dados de uma curva errada.

**Ponto fragil:** o objeto estatistico do M2 EC ainda nao esta fixado. A soma `Σa_p/sqrt(p)` pode medir random walk de coeficientes normalizados mais do que zeros da L-function.

**Evidencia do problema:** aumentar escala de `300k` para `1M` nao reduziu o CV; detrends empiricos nao generalizaram em holdout simetrico.

**Isso invalida tudo?** Nao. Invalida apenas a leitura forte de M2 EC como evidencia espectral robusta nesta forma.

**Correcao possivel:** trocar regressao empirica simples por um canal pre-registrado derivado da formula explicita/Mellin, usando frequencias de zeros conhecidas e validando fora da amostra.

## Hipotese Nova

Se o drift/residuo de `S2(X)` contem uma componente de baixa frequencia governada pelos zeros ja validados de `L(E,s)`, entao um detrend com base fixa nesses zeros deve reduzir o CV no M2 e, principalmente, generalizar em holdout por janelas.

## Predicao

Ao executar `m2_schoof_validation.exe lmfdb_12528a1 300000 300000 10`, o novo canal `EXPLICIT/MELLIN DETREND` deve passar nos dois splits de holdout com:

- pelo menos `4` janelas de teste por split;
- `CV < 0.35` em ambos os splits.

## Criterio de Fracasso

A hipotese sera enfraquecida se apenas o ajuste global melhorar mas o holdout falhar, ou se um split passar e o inverso falhar.

## Red Team

**Possivel contraexemplo:** um modelo com muitos osciladores pode ajustar ruido dentro da amostra.

**Risco de artefato:** Alto se a conclusao usar apenas o fit global. Medio se for exigido holdout por janelas.

**Metrica mede o avanco real?** Parcial. O CV mede estabilidade entre janelas, mas a conexao com GRH depende da escolha correta da soma aritmetica.

**Explicacao alternativa:** melhora de CV pode vir de flexibilidade do modelo, nao da formula explicita.

**Conclusao:** manter como R1 ate sobreviver a holdout e a uma auditoria da estatistica correta.

## Proximo Teste

Implementar em `m2_schoof.cpp` um canal:

```txt
S2 ≈ a*pi(x) + b*pi(x)/log(x)
     + Σ sqrt(x/log x) * [c_gamma cos(gamma log(x/sqrt(N))) + d_gamma sin(gamma log(x/sqrt(N)))]
```

As frequencias `gamma` sao fixadas pelos zeros ja validados da 12528.a1. Os coeficientes podem ser ajustados, mas a validacao deve ocorrer fora da amostra.

## obsidian/labs/curvas_elipticas_schoof/resultados/resultados_curve_profiles_2026-05-18.md

# Resultado — Perfis de Curvas para Schoof/M2

## Autor
Guilherme Farias Lima

## Status
Resultado Experimental

## Nivel de Rigor
R1

## Hipotese
Se a curva `12528.a1` for adicionada como perfil nomeado, entao o laboratorio podera usa-la como baseline de zeros/L-function sem apagar os baselines `secp256k1_cm` e `generic_3_5`, porque o motor de Schoof ja recebe `(a,b,p)` e a troca segura deve ocorrer por selecao explicita de perfil.

## Predicao
Ao executar `schoof.js`, os tres perfis principais devem bater contra contagem direta de pontos nos primos de validacao:

- `secp256k1_cm`: `A=0`, `B=7`
- `generic_3_5`: `A=3`, `B=5`
- `lmfdb_12528a1`: `A=-387`, `B=2930`, `N=12528`

## Validacao Computacional

```txt
[VALIDACAO]
hipotese: perfis nomeados preservam baselines CM/generico e adicionam 12528.a1 como baseline de zeros/L-function
arquivo_teorico: obsidian/labs/curvas_elipticas_schoof/LOG_PESQUISA.md
arquivo_teste: obsidian/labs/curvas_elipticas_schoof/schoof.js
entrada: primos pequenos [13..97] e primos maiores [251..50021], com timing adicional ate p=100003
resultado_esperado: Schoof(a,b,p) == calcAp(a,b,p) para perfis nao singulares modulo p
resultado_obtido: JS passou; C++ compilou e rodou com WinLibs GCC 15.2.0; M2 em MAX_P=100000 ficou inconclusivo para theta por ter apenas 3 janelas nao vazias
status: PASSOU para JS; PASSOU para reproducibilidade C++; INCONCLUSIVO para theta_eff nesta escala
nivel_rigor: R1
observacoes: validacao JS executada com /mnt/c/nvm4w/nodejs/node.exe; C++ compilado via WinLibs em C:\Users\guilh\AppData\Local\Microsoft\WinGet\Packages\BrechtSanders.WinLibs.POSIX.UCRT_Microsoft.Winget.Source_8wekyb3d8bbwe\mingw64\bin\g++.exe
```

## Saida Relevante

```txt
secp256k1 CM: y^2=x^3+7: 17/17
generic non-CM: y^2=x^3+3x+5: 16/16
LMFDB 12528.a1: y^2=x^3-387x+2930: 16/16

Primos maiores:
secp256k1_cm: 9/9
generic_3_5: 9/9
lmfdb_12528a1: 9/9
Total: 27/27

Timing lmfdb_12528a1:
p=10007: Direto=28, Schoof=28
p=50021: Direto=-18, Schoof=-18
p=100003: Direto=176, Schoof=176
```

## Red Team

**Possivel contraexemplo:** substituir globalmente `secp256k1` por `12528.a1` destruiria testes que dependem de CM/Eisenstein.

**Risco de artefato:** baixo no JS para os primos testados, pois a comparacao usa contagem direta independente.

**Risco remanescente:** a execucao C++ foi relatada por Guilherme, mas nao reproduzida pelo agente neste ambiente por falta de compilador.

**Conclusao:** manter `12528.a1` como perfil padrao de zeros/L-function no laboratorio, nao como substituto universal da frente CM.

## Atualizacao C++ — Normalizacao Modular

**Problema:** `A=-387` e `B=2930` expuseram uma suposicao do C++ herdada dos casos curtos/positivos (`A=0,B=7` e `A=3,B=5`). Sem reduzir coeficientes antes da algebra polinomial, os polinomios podiam entrar com coeficientes negativos e provocar travamento em inversoes modulo `p`.

**Correcao:** normalizar coeficientes como `(x % p + p) % p` antes de construir o polinomio da curva e calcular o discriminante com `powmod(a,3,p)` / `powmod(b,2,p)`.

**Resultado relatado por Guilherme:**
- `schoof_fast.cpp`: imprimiu rapidamente os tracos para os primeiros primos e bateu com LMFDB em `p=5 -> a_p=-4`, `p=7 -> a_p=-2`, `p=11 -> a_p=-6`.
- `m2_schoof.cpp`: processou `100000` primos para o perfil `lmfdb_12528a1` em cerca de `75s`.

**Checagem do agente:** `schoof_fast.cpp` ja normaliza `a,b` dentro de `schoof`. O agente ajustou `m2_schoof.cpp` para passar `a,b` reduzidos a `schoof_ap`, mantendo discriminante e algebra polinomial consistentes. A validacao C++ foi reproduzida com WinLibs GCC 15.2.0.

## Validacao C++ Reproduzida

Compilador:

```txt
g++.exe (MinGW-W64 x86_64-ucrt-posix-seh, built by Brecht Sanders, r7) 15.2.0
```

Comandos:

```bat
g++.exe -O2 -std=c++17 obsidian\labs\curvas_elipticas_schoof\codigo\schoof_fast.cpp -o obsidian\labs\curvas_elipticas_schoof\codigo\schoof_fast_validation.exe
obsidian\labs\curvas_elipticas_schoof\codigo\schoof_fast_validation.exe

g++.exe -O2 -std=c++17 obsidian\labs\curvas_elipticas_schoof\codigo\m2_schoof.cpp -o obsidian\labs\curvas_elipticas_schoof\codigo\m2_schoof_validation.exe
obsidian\labs\curvas_elipticas_schoof\codigo\m2_schoof_validation.exe lmfdb_12528a1
```

Saida-chave de `schoof_fast_validation.exe`:

```txt
Profile lmfdb_12528a1 (y^2=x^3-387x+2930)
  p=5 ap=-4
  p=7 ap=-2
  p=11 ap=-6
  p=13 ap=5
  ...
  p=97 ap=14
```

Saida-chave de `m2_schoof_validation.exe lmfdb_12528a1`:

```txt
Total: 9592 primes, S2=-21.66
Tempo a_p: 69.8s
Drift μ = -0.00225860 per primo

θ_eff GLOBAL (Detrended):
INCONCLUSIVO: apenas 3 janelas nao vazias; aumente MAX_P para estimar θ_eff.
```

## Anomalia Detectada

**Contexto:** execucao de `m2_schoof.cpp` em `MAX_P=100000`.

**O que era esperado:** validacao de reproducibilidade C++ e, se houvesse janelas suficientes, estimativa de `theta_eff`.

**O que foi observado:** a execucao passou, mas apenas 3 janelas M2 ficaram nao vazias; a versao anterior imprimia um `theta_eff=0.5` com CV gigantesco, que era artefato de escala insuficiente.

**Por que isso e estranho:** o valor `0.5` parecia teoricamente bonito, mas vinha do default do otimizador quando nao havia dados suficientes.

**Possiveis explicacoes:**
1. Escala insuficiente para janelas definidas.
2. Janelas fixas herdadas de runs maiores.
3. Fenomeno real ainda nao testado; nao interpretar nesta escala.

**Teste para distinguir bug de fenomeno:** aumentar `MAX_P` para preencher pelo menos 4 janelas nao vazias ou redefinir janelas para a escala `100000`.

**Nivel:** Anomalia significativa de interpretacao.

## Limitacoes

- Escala pequena/moderada no JS.
- `theta_eff` nao e valido em `MAX_P=100000`; a reproducibilidade C++ passou, mas a conclusao espectral exige escala maior ou janelas reparametrizadas.
- Este resultado e engenharia de reproducibilidade; nao promove novo claim matematico.

## Proximo Teste

Compilar:

```bash
g++ -O2 -std=c++17 obsidian/labs/curvas_elipticas_schoof/codigo/schoof_fast.cpp -o /tmp/schoof_fast && /tmp/schoof_fast
g++ -O2 -std=c++17 obsidian/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp -o /tmp/m2_schoof && /tmp/m2_schoof lmfdb_12528a1
```

## obsidian/labs/curvas_elipticas_schoof/resultados/resultados_np_cm_transition_2026-05-15.md

# Oportunidade 3: Transição NP × Ressonador CM (C×B)
## Resultados — 15/mai/2026

---

## Resultado Principal

> [!IMPORTANT]
> **A Lei do Ressonador governa a transição SAT→UNSAT na divisibilidade de #E(F_p).**
> Primos **ressonantes** ((-3/q)=+1) mantêm SAT por **1 constraint a mais** que não-ressonantes.

## Fase 2: Divisibilidade Individual

O excesso $f(q) / f_{\text{pred}}(q)$ se divide em dois clusters nítidos:

| Tipo | (-3/q) | Excesso médio | Exemplos (q) |
|------|:------:|:-------------:|------|
| **RESSONANTE** | +1 | **1.40 ± 0.02** | 7, 13, 19, 31, 37, 43, 61, 73, 97, ... |
| **NÃO-RESSONANTE** | -1 | **0.60 ± 0.02** | 5, 11, 17, 23, 29, 41, 47, 53, 59, ... |

- **100% de concordância** com a Lei do Ressonador (B5) em 46 primos testados
- Nenhum primo classificado erroneamente
- Excesso ressonante ≈ 1/(q-1), não-ressonante ≈ 1/(q+1) — exatamente como previsto pela Lei

### Formulação Precisa

$$\text{frac}(q | N_p) \approx \begin{cases} \frac{1}{q-1} & \text{se } \left(\frac{-3}{q}\right) = +1 \quad \text{(ressonante)} \\ \frac{1}{q+1} & \text{se } \left(\frac{-3}{q}\right) = -1 \quad \text{(não-ressonante)} \end{cases}$$

## Fase 3: Transição de Fase (Constraints Simultâneas)

### Tabela de Transição

| k constraints | frac_RESS (q₁·...·qₖ | N_p) | frac_NON | Ratio R/N |
|:---:|:---:|:---:|:---:|
| 1 | 0.2246 | 0.1629 | **1.38** |
| 2 | 0.0283 | 0.0147 | **1.93** |
| 3 | 0.00257 | 0.00088 | **2.92** |
| 4 | 0.000147 | 0.000041 | **3.63** |
| 5 | 0.000011 | **0** (UNSAT) | **∞** |
| 6+ | 0 (UNSAT) | 0 (UNSAT) | — |

### Resultado-Chave

- **K_crit(ressonante) = 5**: Precisa de 5 primos ressonantes simultâneos para saturar
- **K_crit(não-ressonante) = 4**: Apenas 4 primos não-ressonantes bastam
- **Diferença = 1**: A ressonância CM "protege" a factorabilidade de N_p por exatamente 1 nível

### O Ratio R/N Cresce Geometricamente!

```
k=1: 1.38
k=2: 1.93  (×1.40)
k=3: 2.92  (×1.51)
k=4: 3.63  (×1.24)
```

Cada constraint adicional **amplifica** a vantagem dos ressonantes. Isso sugere que as divisibilidades ressonantes são **correlacionadas positivamente** (a divisibilidade por q₁ prediz a de q₂), enquanto as não-ressonantes são quase independentes.

## Fase 4: Scaling com B

| B | π(B) | K_crit(R) | K_crit(N) | Δ |
|:---:|:---:|:---:|:---:|:---:|
| 1000 | 168 | 3 | 3 | 0 |
| 5000+ | ≥669 | **4** | **3** | **1** |
| 10M | 664K | **4** | **3** | **1** |

A transição é **robusta**: para todo B ≥ 5000, K_crit(R) = 4, K_crit(N) = 3. A diferença Δ = 1 é **universal** na escala testada.

> [!NOTE]
> Comparação com Jacobsthal: K_crit ≈ 0.43·π(B)² daria ~192K para B=5000, muito maior que nosso k=3-4.
> A razão: o Jacobsthal conta residues mod P_k#, enquanto nós contamos **fatores primos de N_p**.
> São medidas de complexidade diferentes — uma é aditiva (coberturas), outra é multiplicativa (factorizações).

## Fase 5: Smoothness de N_p

| Fatores ≤ 30 | Fração |
|:---:|:---:|
| 0 | 6.8% |
| 1 | 19.3% |
| 2 | **37.4%** (moda) |
| 3 | 26.1% |
| 4 | 8.6% |
| 5+ | 1.8% |

- **Média fatores ressonantes por N_p**: 0.417
- **Média fatores não-ressonantes por N_p**: 0.312
- **Ratio**: **1.338** (os N_p "preferem" ser divisíveis por primos ressonantes)

## Conexão com as 3 Faces do CRT

```
UNIFORMIDADE (A)          RESSONÂNCIA (B)           COMPLEXIDADE (C)
S(χ) decorrelaciona    →  (-3/q)=+1 amplifica    →  K_crit depende de (-3/q)
                           divisibilidade              
                                                   
RESULTADO NOVO:           RESULTADO NOVO:           RESULTADO NOVO:
                          Excesso = 1.40 (R)       K_crit(R) = 4
                          Excesso = 0.60 (N)       K_crit(N) = 3
                                                   Δ = 1 (universal)
```

> [!IMPORTANT]
> **Este é o primeiro resultado que conecta TRÊS frentes num único experimento:**
> A Lei do Ressonador (B) → governa → a Transição de Fase (C) na factorizabilidade de N_p.

## Dados Técnicos

- **Curva**: y² = x³ + 7 (secp256k1), discriminante -3
- **Escala**: 664,579 primos até 10⁷ (332K split, 332K inert)
- **Primos ressonantes testados**: 21 (q ≤ 199 com (-3/q)=+1)
- **Primos não-ressonantes testados**: 23 (q ≤ 199 com (-3/q)=-1)
- **Programa**: `np_cm_transition.cpp` (15s de execução)
- **Zero falhas** na classificação ressonante/não-ressonante

## obsidian/labs/curvas_elipticas_schoof/resultados/resultados_schoof_256bit_secp256k1_2026-05-22.md

# Schoof 256-bit secp256k1 — Resultados Finais

> **Claim C-019** | Data: 22/mai/2026 | Status: ✅ Validado

## Objetivo

Executar o algoritmo de Schoof puro (sem Elkies/Atkin) na curva **secp256k1**
real usada em Bitcoin:

- **Curva:** $y^2 = x^3 + 7$
- **Primo:** $p = 2^{256} - 2^{32} - 977$ (256 bits)
- **Implementação:** Python puro, zero dependências externas

## Resultado Principal

### 26/26 resíduos CRT consistentes com a ordem publicada

```
a_p(Schoof) mod ℓ  ≡  a_p(publicado) mod ℓ   ∀ ℓ ∈ {2,3,5,...,97}
```

Valor publicado:
```
a_p = 432420386565659656852420866390673177327  (129 bits)
#E(F_p) = 115792089237316195423570985008687907852837564279074904382605163141518161494337
```

## Tabela Completa de Resíduos

| ℓ | t ≡ (mod ℓ) | Tempo (s) | deg(ψ_ℓ) | Match |
|:-:|:-----------:|----------:|----------:|:-----:|
| 2 | 1 | 0.00 | 1 | ✅ |
| 3 | 1 | 0.08 | 4 | ✅ |
| 5 | 2 | 0.20 | 12 | ✅ |
| 7 | 6 | 0.22 | 24 | ✅ |
| 11 | 5 | 1.04 | 60 | ✅ |
| 13 | 7 | 1.83 | 84 | ✅ |
| 17 | 3 | 5.55 | 144 | ✅ |
| 19 | 14 | 7.88 | 180 | ✅ |
| 23 | 1 | 16.01 | 264 | ✅ |
| 29 | 15 | 47.63 | 420 | ✅ |
| 31 | 5 | 53.89 | 480 | ✅ |
| 37 | 15 | 142.33 | 684 | ✅ |
| 41 | 21 | 208.65 | 840 | ✅ |
| 43 | 27 | 234.31 | 924 | ✅ |
| 47 | 27 | 371.79 | 1104 | ✅ |
| 53 | 17 | 573.72 | 1404 | ✅ |
| 59 | 2 | 658.45 | 1740 | ✅ |
| 61 | 18 | 944.29 | 1860 | ✅ |
| 67 | 13 | 1252.54 | 2244 | ✅ |
| 71 | 14 | 1611.99 | 2520 | ✅ |
| 73 | 16 | 1954.70 | 2664 | ✅ |
| 79 | 67 | 2328.08 | 3120 | ✅ |
| 83 | 55 | 4731.38 | 3444 | ✅ |
| 89 | 42 | 8934.04 | 3960 | ✅ |
| 97 | 72 | 6822.81 | 4704 | ✅ |

**Tempo Schoof acumulado: ~8.1 horas** (excluindo construção de div polys: 22s)

## Validação em Múltiplas Escalas

Antes da execução 256-bit, o motor foi validado em escalas crescentes:

| Escala | Método de validação | Resultado |
|--------|---------------------|-----------|
| p < 50K | Schoof vs brute-force | 15.390/15.390 ✅ |
| p < 500 | Fallback brute-force (ψ_ℓ degenera) | 184/184 ✅ |
| 32 bits | Python Schoof vs C++ Schoof | ✅ (a_p = 124244) |
| 40 bits | Python Schoof vs C++ Schoof | ✅ (a_p = -1619908) |
| 48 bits | Python Schoof vs C++ Schoof | ✅ (a_p = 18165629) |
| 256 bits | Python Schoof vs ordem publicada secp256k1 | 26/26 ✅ |

## Scaling Empírico

O tempo por primo ℓ escala como $T(\ell) \sim O(\ell^{3.8})$ em média, com
variância dependente de onde t cai no range de busca $[1, (\ell-1)/2]$:

```
Piores casos (t perto do limite):
  ℓ=83: t=55 (28 candidatos), 4731s
  ℓ=89: t=42 (42 de 44 candidatos), 8934s  ← quase worst-case

Melhores casos (t pequeno):
  ℓ=59: t=2 (2 candidatos), 658s
  ℓ=23: t=1 (1 candidato), 16s
```

## Bugs Encontrados e Corrigidos

1. **Bug divmod (crítico):** Na função de retry do Schoof, o código fazia
   `mod = mod.divmod(factor).second` (resto) em vez de `.first` (quociente).
   Isso impedia convergência para p > 32 bits.

2. **CM Python bugado:** O Motor CM em Python dá resultados errados para
   p > 32 bits (Cornacchia com big ints). Não afeta o Schoof — é um motor
   independente. Ground truth correto: ordem publicada da curva.

## Arquivos

| Arquivo | Descrição |
|---------|-----------|
| `codigo/schoof_bigint.py` | Implementação Schoof Python 256-bit |
| `codigo/quick_schoof_test.cpp` | Ground truth C++ para cross-validação |

## Significado

Este é o primeiro Schoof **puro** (sem SEA) executado em escala criptográfica
real neste projeto. O resultado demonstra que:

1. O algoritmo de Schoof é **correto** para 256 bits
2. Python puro com big ints nativos é **suficiente** (zero GMP/SAGE)
3. A complexidade $O(\log^5 p)$ é **viável** mas lenta sem otimizações SEA
4. A implementação do Frobenius $\phi^2 + [q]P = [t]\phi(P)$ em $\mathbb{F}_p[x]/(\psi_\ell)$ está **validada**

## obsidian/labs/curvas_elipticas_schoof/resultados/secp256k1_flint_256bit.md

# Schoof Algorithm — secp256k1 Point Counting

## Resultado

| Campo | Valor |
|-------|-------|
| Curva | y² = x³ + 7 (secp256k1) |
| Primo | p = 2²⁵⁶ - 2³² - 977 |
| Bits | 256 |
| a_p | 432420386565659656852420866390673177327 |
| #E(F_p) | 115792089237316195423570985008687907852837564279074904382605163141518161494337 |
| Verificação | #E = n_secp256k1 ✅ |
| Motor | FLINT 3.4.0 (FFT polynomial arithmetic) |
| Tempo | **471.8s (7 min 52s)** |
| Primos ℓ | 27 (ℓ = 2, 3, 5, ..., 103) |
| Max deg(ψ) | 5304 |

## Resíduos CRT

```
ℓ=2:   t ≡ 1  (mod 2)
ℓ=3:   t ≡ 1  (mod 3)
ℓ=5:   t ≡ 2  (mod 5)
ℓ=7:   t ≡ 6  (mod 7)
ℓ=11:  t ≡ 5  (mod 11)
ℓ=13:  t ≡ 7  (mod 13)
ℓ=17:  t ≡ 3  (mod 17)
ℓ=19:  t ≡ 14 (mod 19)
ℓ=23:  t ≡ 1  (mod 23)
ℓ=29:  t ≡ 15 (mod 29)
ℓ=31:  t ≡ 5  (mod 31)
ℓ=37:  t ≡ 15 (mod 37)
ℓ=41:  t ≡ 21 (mod 41)
ℓ=43:  t ≡ 27 (mod 43)
ℓ=47:  t ≡ 27 (mod 47)
ℓ=53:  t ≡ 17 (mod 53)
ℓ=59:  t ≡ 2  (mod 59)
ℓ=61:  t ≡ 18 (mod 61)
ℓ=67:  t ≡ 13 (mod 67)
ℓ=71:  t ≡ 14 (mod 71)
ℓ=73:  t ≡ 16 (mod 73)
ℓ=79:  t ≡ 67 (mod 79)
ℓ=83:  t ≡ 55 (mod 83)
ℓ=89:  t ≡ 42 (mod 89)
ℓ=97:  t ≡ 72 (mod 97)
ℓ=101: t ≡ 80 (mod 101)
ℓ=103: t ≡ 24 (mod 103)
```

## Timing por ℓ

| ℓ | deg(ψ) | FLINT (s) | GMP naive (s) | Speedup |
|---|--------|-----------|---------------|---------|
| 3 | 4 | 0.003 | 0.005 | 2x |
| 5 | 12 | 0.025 | 0.023 | ~1x |
| 7 | 24 | 0.062 | 0.061 | ~1x |
| 11 | 60 | 0.244 | 0.302 | 1.2x |
| 13 | 84 | 0.436 | 0.564 | 1.3x |
| 17 | 144 | 0.745 | 1.509 | 2x |
| 19 | 180 | 0.890 | 2.286 | 2.6x |
| 23 | 264 | 1.027 | 4.583 | 4.5x |
| 29 | 420 | 2.531 | 13.548 | 5.4x |
| 31 | 480 | 1.723 | 15.402 | 8.9x |
| 37 | 684 | 3.895 | 36.406 | 9.3x |
| 41 | 840 | 5.410 | 59.114 | 10.9x |
| 43 | 924 | 5.867 | 67.466 | 11.5x |
| 47 | 1104 | 8.691 | 104.983 | 12.1x |
| 53 | 1404 | 10.435 | 164.224 | 15.7x |
| 59 | 1740 | 6.272 | 194.995 | 31.1x |
| 61 | 1860 | 14.795 | 298.702 | 20.2x |
| 67 | 2244 | 15.328 | 387.922 | 25.3x |
| 71 | 2520 | 18.588 | 499.625 | 26.9x |
| 73 | 2664 | 22.501 | 586.097 | 26.0x |
| 79 | 3120 | 16.731 | 699.507 | 41.8x |
| 83 | 3444 | 51.071 | ~850 est | ~17x |
| 89 | 3960 | 95.475 | ~1200 est | ~13x |
| 97 | 4704 | 69.671 | ~2500 est | ~36x |
| 101 | 5100 | 51.162 | — | — |
| 103 | 5304 | 67.747 | ~3600 est | ~53x |

## Evolução do Motor

| Versão | Linguagem | Poly Mul | Tempo 256-bit | Speedup |
|--------|-----------|----------|---------------|---------|
| v1 | JavaScript | O(n²) | ~12h+ est | — |
| v2 | Python | O(n²) | ~6 horas | 2x |
| v3 | C++ GMP | O(n²) | ~2.3 horas | 5x |
| **v4** | **C++ FLINT** | **O(n log n)** | **7m52s** | **46x** |

## Compilação

```bash
# Instalar FLINT
C:\msys64\usr\bin\pacman.exe -S --noconfirm mingw-w64-x86_64-flint

# Compilar
C:\msys64\mingw64\bin\g++ -O2 -o schoof_flint.exe schoof_flint.cpp -lflint -lgmp -lgmpxx

# Executar
$env:PATH = "C:\msys64\mingw64\bin;" + $env:PATH
.\schoof_flint.exe 0 7 115792089237316195423570985008687907853269984665640564039457584007908834671663
```

## Arquivos

- `codigo/schoof_flint.cpp` — Motor FLINT (principal)
- `codigo/schoof_gmp.cpp` — Motor GMP naive (referência)
- `codigo/schoof_256.py` — Motor Python (debug/prototipagem)
- `schoof.js` — Motor JavaScript original

## Data

2026-05-22 ~21:19 BRT

## obsidian/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md

# Verificação do Muro R-09 (P-009 Claim 2 / C-076) — RESULTADO

> **Data:** 2026-07-17 · **Contexto:** antes de escrever a seção M₂-EC do paper de resultado negativo (O-06).
> **Pergunta:** o encerramento do Claim 2 é por *verificação* ou por *suspeita* ("parece R-09")?
> **Resposta:** ✅ **VERIFICADO** — o muro é estrutural e o mecanismo está identificado.

## Estimador em teste

C-076 (`m2_ec_logdetrend_*.cpp`): $S(X)=\sum_{p\le X} a_p/\sqrt p$, detrend em $\ln X$, e $\theta$ = expoente
de $|S(X)|\sim X^\theta$ (deveria ser $1/2$ sob GRH). P-009 reporta $\theta_{\log}=0.41$, $\theta_{\text{corr}}=0.44$.

## Verificação (mecanismo, não analogia)

**Analítico.** A variância de $S(X)$ é dominada pela **diagonal**:
$$\mathrm{Var}(S(X)) \approx \sum_{p\le X} \frac{a_p^2}{p} + \underbrace{2\sum_{p<q}\frac{a_p a_q}{\sqrt{pq}}}_{\text{off-diagonal (aqui vive a GRH)}}.$$
Por Sato-Tate, $\langle a_p^2\rangle = p$ (curva CM $d=-3$: metade inerte com $a_p=0$, metade split com $a_p^2\sim 2p$),
logo $\langle a_p^2/p\rangle \approx 1$ e $\sum_{p\le X} a_p^2/p \sim \pi(X)\sim X/\ln X$. **Essa soma de quadrados é
manifestamente invariante à ordem.** Portanto $|S(X)|\sim\sqrt{X/\ln X}=X^{1/2}/\sqrt{\ln X}$, o que dá um expoente
finito-$X$ **abaixo** de $1/2$ (o $\sqrt{\ln X}$ puxa) — **exatamente os 0.41–0.44**. Esse valor aparece **com ou sem GRH**.

**Numérico (limpo).** `verify_r09_wall_shuffle.js` — $a_p$ reais de $y^2=x^3+7$ (secp256k1), contagem de pontos:

| X | $E(X)=\sum a_p^2/p$ | $X/\ln X$ | razão |
|---|:---:|:---:|:---:|
| 2000 | 285.3 | 263.1 | 1.084 |
| 5000 | 639.7 | 587.0 | 1.090 |
| 10000 | 1184.9 | 1085.7 | 1.091 |
| 20000 | 2201.3 | 2019.5 | 1.090 |

Razão $E/(X/\ln X)\to$ constante $\approx 1.09$ → a variância **é** $O(X/\ln X)$, a escala trivial. (Sanity CM:
inertes $a_p=0$ em 1136/1136.)

**Shuffle (§27, corroborante).** Embaralhar os $a_p$ (destrói ordem/zeros, preserva marginal) dá $\theta$
estatisticamente indistinguível do real — porém o estimador $\theta$ é ruidoso na escala acessível ($2259$ primos,
$\theta_{\text{shuf}}=0.06\pm0.27$), então esta peça **corrobora** mas não é standalone. A peça decisiva é a energia diagonal acima.

## Veredito

- **O expoente $\theta\approx 0.44$ de C-076 é a assinatura da variância TRIVIAL $O(X/\ln X)$**, ordem-invariante,
  presente para qualquer sequência de média-zero limitada. **Não distingue $L(E,s)$ real de ruído sem estrutura.**
- O sinal da GRH vive nas covariâncias off-diagonais, sub-dominantes, que o expoente de M₂ + detrend **não resolve**
  (o detrend, como no R-10, faz o resíduo decair por construção).
- **É a mesma obstrução estrutural do R-09/R-10** — agora com o mecanismo verificado, não suposto.

## Consequência para o paper (O-06)

C-076 é um **resultado negativo CITÁVEL**: "o termômetro M₂ não transfere de $\zeta$ para $L(E,s)$ porque mede a
variância trivial diagonal $O(X/\ln X)$; a linha crítica em $\mathrm{Re}(s)=1$ e a ausência de drift exato subtraível
impedem isolar o sinal dos zeros" (coerente com a lição de F-02 e a obstrução de Parseval de O-06).

**NÃO entra** no paper como evidência de GRH; **entra** como obstrução documentada. A **engine sêxtupla (C-107)**
sobrevive ao encerramento — é ativo da F-02, independente do destino de C-076.

## obsidian/labs/curvas_elipticas_schoof/RESUMO.md

# Curvas Elípticas CM — Resumo & Próximos Passos

> **Frente B** | **Status:** Preprint PDF pronto, Schoof INCOMPLETO

---

## Estado Atual

### O que está CORRETO (validado)
| # | Descoberta | Verificação |
|---|------------|:-----------:|
| B1 | **Bifurcação mod 3**: p≡2(mod 3) ⟹ a_p=0 (100%) | 329/329 ✅ |
| B2 | **Decomposição de Eisenstein**: p = s²+st+t² | 329/329 ✅ |
| B3 | **3 vias de |a_p|**: {2s+t, s+2t, t-s} | 329/329 ✅ |
| B4 | Algoritmo V9: a_p sem contar pontos, 99.7% | 6 curvas ✅ |
| B5 | **Lei do Ressonador**: q|N_p com excesso ⟺ (d/q)=+1 | 16 discs ✅ |
| B6 | Universalidade: filtro depende SÓ do discriminante | 8 discs h>1 ✅ |
| B7 | L(E,1) ≈ 1.53 ≠ 0 → rank 0 (BSD) | 78.498 primos ✅ |
| B8 | Distribuição U-shape (CM), não Sato-Tate | 39.231 primos ✅ |

### O que estava ERRADO (corrigido)
- ❌ Caráter "sêxtuplo" nunca funcionou — decoração
- ❌ Roda mod 210 NÃO determina regra de seleção
- ❌ Roda Quadrática (s mod 7, t mod 7) NÃO determina
- ❌ Sinal de a_p NÃO tem viés por spoke

### Schoof.js — INCOMPLETO
- Aritmética em Fp[x]/(ψ_ℓ) **pronta** (PolyFp, addPoints, dblPoint, mulPoint)
- Para ℓ≥3: **fallback para calcAp direto** (linhas 257-261) — anula a vantagem
- Equação de Frobenius φ²(P) + [q mod ℓ]P = [t]φ(P) **NÃO verificada** no anel quociente

**8 arquivos** + artigo/ + schoof.js + hecke_ap.js + schoof_audit.js

## Próximos Passos

| # | Ação | Prioridade | Esforço |
|:-:|------|:----------:|:-------:|
| 1 | **Submeter preprint CM Resonance ao arXiv** — PDF pronto, falta abstract | 🥇 | 30 min |
| 2 | **Completar Schoof**: implementar verificação de Frobenius para ℓ≥3 no anel Fp[x]/(ψ_ℓ) | 🥈 | 1 sessão |
| 3 | **Implementar Caráter Cúbico** em Z[ω] para prever a_p sem contar pontos | 🥈 | 1 sessão |
| 4 | **Zeros de L(E,s)** × Termômetro M₂ — adaptar técnica de teoria_rh | 🥉 | 1 sessão |
| 5 | Estudar variação de B (1,2,...,7) na redistribuição das regras | 🥉 | exploratório |

## Bloqueadores

- Schoof precisa do Frobenius genuíno para escalar a primos grandes (secp256k1)
- Preprint pronto — submissão é simples

## Arquivos-chave
- `COMPILADO_DESCOBERTAS.md` — 11 descobertas B1-B11
- `SINTESE_E_PROXIMOS_PASSOS.md` — revisão honesta
- `ROADMAP.md` — plano de ação e dicionário EC↔primoriais
- `schoof.js` — implementação parcial (328 linhas)
- `hecke_ap.js` — eigenvalues de Hecke
- `artigo/` — preprint LaTeX

## obsidian/labs/curvas_elipticas_schoof/hipoteses/termo_archimedeano_gaussiano_logwindow_12528a1_beta.md

# Termo Archimedeano para Janela Gaussiana em log(n/X)

## Autor

Guilherme Farias Lima

## Status

Nota teorica beta

## Nivel de Rigor

R1

## Resumo

Esta nota deriva a forma integral do termo archimedeano que corresponde ao
observavel suavizado

```txt
P_E(X,sigma) = sum_{p^k} lambda_E(p^k) log(p) g_sigma(log(p^k/X)),
g_sigma(u) = exp(-u^2/(2 sigma^2)).
```

Para a curva `12528.a1`, a L-function completada usada e

```txt
Lambda(E,z) = (sqrt(N)/(2*pi))^z Gamma(z) L(E,z),   N = 12528.
```

O resultado principal e que o termo archimedeano nao e um offset escalar em
`sigma`. Ele depende de `X` por uma integral real, e para `X` grande fica da
ordem de `X^(-1/2)`, nao da ordem de `1`.

## Hipotese Testavel

Se a janela gaussiana em `log(n/X)` for interpretada por inversao de Mellin,
entao o termo archimedeano correto a remover do observavel aritmetico e

```txt
A_arch(X,sigma) =
  log(Q) g_sigma(-log X)
  + int_0^infty [
      exp(-t)/t * g_sigma(-log X)
      - exp(-t/2)/(1-exp(-t)) * g_sigma(t-log X)
    ] dt,

Q = sqrt(N)/(2*pi).
```

## Predicao

Em `X = 300000`, `sigma in {0.12,0.16,0.20,0.24,0.28}`, o termo deve ser
pequeno:

```txt
sigma  A_arch(X,sigma) aproximado
0.12   -0.000550
0.16   -0.000735
0.20   -0.000920
0.24   -0.001106
0.28   -0.001294
```

Logo, se o drift observado no bloco alto exige correcao de ordem muito maior,
o termo archimedeano integral isolado provavelmente nao sera suficiente para
salvar a metrica.

## Derivacao

Defina

```txt
g_sigma(u) = exp(-u^2/(2 sigma^2)).
```

A transformada bilateral de Mellin/Laplace usada pela janela e

```txt
g_sigma(log(n/X))
  = (1/(2*pi*i)) int_{Re s = c}
      H_sigma(s) X^s n^(-s) ds,

H_sigma(s) = sqrt(2*pi) sigma exp(sigma^2 s^2 / 2).
```

Para a L-function da curva eliptica, escreva as raizes locais boas como
`alpha_p, beta_p`, com `|alpha_p|=|beta_p|=sqrt(p)`, e defina

```txt
lambda_E(p^k) = (alpha_p^k + beta_p^k) / p^(k/2).
```

Entao

```txt
sum_{p^k} lambda_E(p^k) log(p) p^(-ks)
  = -L'/L(s + 1/2).
```

Portanto,

```txt
P_E(X,sigma)
  = (1/(2*pi*i)) int H_sigma(s) X^s [-L'/L(s+1/2)] ds.
```

Com

```txt
Lambda(E,z) = Q^z Gamma(z) L(E,z),
Q = sqrt(N)/(2*pi),
```

temos

```txt
-L'/L(z) = -Lambda'/Lambda(z) + log(Q) + psi(z),
```

onde `psi(z) = Gamma'(z)/Gamma(z)`.

Assim, o termo archimedeano correspondente ao observavel e

```txt
A_arch(X,sigma)
  = (1/(2*pi*i)) int_{Re s = c}
      H_sigma(s) X^s [log(Q) + psi(s+1/2)] ds.
```

Esta e a forma integral complexa completa. Para transforma-la em uma integral
real, use a representacao, valida para `Re z > 0`,

```txt
psi(z) = int_0^infty [ exp(-t)/t - exp(-z t)/(1-exp(-t)) ] dt.
```

Como

```txt
(1/(2*pi*i)) int H_sigma(s) X^s exp(-s t) ds
  = g_sigma(t - log X),
```

obtemos

```txt
A_arch(X,sigma) =
  log(Q) g_sigma(-log X)
  + int_0^infty [
      exp(-t)/t * g_sigma(-log X)
      - exp(-t/2)/(1-exp(-t)) * g_sigma(t-log X)
    ] dt.
```

A singularidade em `t=0` e removivel. Para implementacao numerica, a forma
combinada deve ser integrada sem separar os dois termos divergentes.

O limite local em `t -> 0` e

```txt
-g_sigma(-log X) * (1 + log(X)/sigma^2).
```

Na faixa `X` grande e `sigma` pequeno, `g_sigma(-log X)` e desprezivel. O
termo dominante vem de `t` perto de `log X`, onde `1-exp(-t) ~ 1`. Entao

```txt
A_arch(X,sigma)
  ~= -int_0^infty exp(-t/2) g_sigma(t-log X) dt.
```

Com `L = log X`,

```txt
int_0^infty exp(-a t) exp(-(t-L)^2/(2 sigma^2)) dt
  = exp(-a L + a^2 sigma^2/2)
    sigma sqrt(pi/2)
    erfc((a sigma^2 - L)/(sqrt(2) sigma)).
```

Para `a=1/2` e `L >> sigma`, isso vira

```txt
A_arch(X,sigma)
  ~= -sqrt(2*pi) sigma X^(-1/2) exp(sigma^2/8).
```

## Consequencia para o Codigo

O canal calibrado atual deve usar, se for testado, a correcao ponto a ponto:

```txt
val_completed(X,sigma) = val_arith(X,sigma) - A_arch(X,sigma).
```

Como `A_arch` e negativo para `X` grande, essa subtracao aumenta levemente o
observavel. Isso difere da tentativa escalar anterior, que aplicava uma
constante por `sigma`.

## Relacao com a Centralizacao Sato-Tate

O codigo atual usa prime powers centralizados por media Sato-Tate:

```txt
lambda_E(p^k) - E_ST[2 cos(k theta)].
```

Esse ajuste estatistico nao e termo archimedeano. Ele altera o lado aritmetico
por uma contribuicao deterministica, principalmente em `k=2`, e deve continuar
sendo tratado separadamente do termo de `Gamma`.

## Criterio de Sucesso para Validacao Posterior

Uma implementacao posterior so deve ser considerada promissora se:

1. usar `A_arch(X,sigma)` ponto a ponto;
2. manter os mesmos limiares da metrica calibrada;
3. passar em pelo menos `3` sigmas consecutivos;
4. comparar contra controles Sato-Tate pareados;
5. nao rodar `1M` antes de passar em `300k`.

## Red Team

**Risco de sinal pequeno:** Alto. A aproximacao indica `|A_arch| ~ 10^-3` em
`X=300000`, muito menor que o drift empirico observado antes.

**Risco de sinal errado:** Medio. O sinal depende da convencao: se o objetivo e
remover o termo archimedeano do lado aritmetico para obter o lado completado,
usar `val - A_arch`. Se o objetivo for reconstruir o lado aritmetico a partir
do completado, usar `val + A_arch`.

**Risco de confundimento:** Alto. A centralizacao Sato-Tate de `k=2`, fatores
locais ruins e o termo archimedeano sao contribuicoes diferentes. Misturar
essas tres fontes pode produzir uma correcao aparentemente boa mas
metodologicamente invalida.

**Conclusao:** derivacao pronta para implementacao R1, mas a escala prevista
indica que o termo archimedeano integral isolado provavelmente nao explica o
drift de blocos.

## Proximo Teste

Implementar `arch_full(X,sigma,N)` por quadratura adaptativa ou pela aproximacao
fechada dominante, imprimir `min/mean/max` por janela e so entao repetir a
metrica calibrada em `300k`.

## research/labs/curvas-elipticas-schoof/lab.md

---
id: LAB-CURVAS-ELIPTICAS-SCHOOF
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: aberta
origem_legada: obsidian/labs/curvas_elipticas_schoof/
origem: migracao do conceito de lab, a partir de obsidian/labs
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# LAB-CURVAS-ELIPTICAS-SCHOOF — curvas_elipticas_schoof

## Objeto

<!-- O legado NAO declara objeto para este lab: nenhuma secao 'Objeto do lab' em LOG_PESQUISA/README/LOG. Formular o objeto e trabalho do diretor, e ele nao pode ser adivinhado por esta migracao. -->

Objeto nao declarado no legado — pendente de formulacao pelo diretor.

## O que este lab NÃO é

<!-- escopo negativo: os objetos vizinhos que pertencem a OUTROS labs, nomeados. Sem isto o lab absorve tudo que encosta nele. -->

## Herança

Lab legado em `obsidian/labs/curvas_elipticas_schoof/`. O conteudo permanece la e nao foi migrado; o que migra aqui e a ENTIDADE, para que o fluxo saiba que esta pesquisa existe e esta aberta.

## Critério de encerramento

<!-- Nao declarado no legado. O diretor formula na primeira passagem, e ate la o lab nao admite tarefa nova: lab sem criterio de encerramento vira deposito. -->

Pendente de formulacao pelo diretor.

## Técnicas descartadas

<!-- Append-only. Cada linha: técnica, por que falhou, e onde está a evidência.
     Existe para impedir que um agente repita tentativa já marcada como falha —
     dado se recomputa, tentativa fracassada se repete. -->

## Dados a conferir

<!-- A conferir: o inventario do lab legado ainda nao foi verificado nesta camada. -->

## research/governanca/protocolos/migracao-entidade.md

---
id: research.protocolo.migracao-entidade.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Migração de uma entidade

1. Registrar a entidade em [[research/migracao/propriedade.md]].
2. Criar o equivalente como `preparada`, sem mudar a origem autorizada. A preparação
   **transcreve**; nunca **atribui** — ver §"Transcrever não é atribuir".
3. Comparar: corpo, digest, IDs históricos, relações e a fidelidade da transcrição.
4. Bloquear qualquer divergência até revisão.
5. Marcar `validada` somente após auditoria registrada. `validada` certifica que **a cópia
   é fiel** — não que a entidade esteja classificada.
6. Mudar em uma única alteração para `migrada`; a partir daí `research/` é autoritativo.
   **Exige classificação canônica atribuída por revisor** — ver §"O que cada fase exige".
7. Gerar o legado somente como projeção, então encerrar consumidores antigos.

Nunca existe sincronização bidirecional ou edição simultânea nos dois lados.

## Transcrever não é atribuir

A regra de que conversão lexical não altera estado epistemológico e a exigência de comparar
estado e rigor parecem colidir: se a preparação não pode criar esses campos, não há o que
comparar. A colisão é aparente e some com a distinção entre dois verbos.

| verbo | o que é | quem faz | quando |
|---|---|---|---|
| **transcrever** | copiar, como citação literal, o que o artefato legado declara sobre si | quem prepara | passo 2 |
| **atribuir** | decidir o valor canônico de `tipo_enunciado`, `rigor`, `estado_epistemico`, `originalidade` e `modo_sustentacao` | revisor | antes do passo 6 |

Transcrever é relato verificável: confere-se contra o original. Atribuir é julgamento, e
julgamento durante conversão é exatamente o que a norma proíbe — foi assim que `PASSOU`
virou "confirmado" no registro antigo.

A transcrição mora em bloco delimitado no documento preparado, com a origem e o digest.
Um documento preparado **não** carrega campo epistemológico no front matter.

## O que cada fase exige

| fase | exige | ainda NÃO exige |
|---|---|---|
| `preparada` | equivalente criado, origem e digest registrados, transcrição feita | nada mais |
| `validada` | auditoria registrada provando **fidelidade**: corpo idêntico ao original por digest, transcrição conferida, IDs históricos preservados, relações resolvidas | classificação canônica |
| `migrada` | **classificação canônica atribuída por revisor**, com a evidência de cada atribuição | — |

O corte é entre **fidelidade** e **autoridade**. `validada` responde *"esta cópia é fiel ao
original?"* — pergunta mecânica, decidível por digest. `migrada` responde *"esta cópia pode
ser a fonte autoritativa?"* — e uma fonte autoritativa que contém enunciado precisa
satisfazer o schema da sua classe, o que só a atribuição entrega.

Consequência prática: uma entidade pode ficar em `validada` indefinidamente sem prejuízo. O
legado continua autoritativo, a cópia está provada fiel, e a classificação acontece quando
houver revisor — sem travar o inventário nem forçar julgamento apressado.

Para claims do `REGISTRY`, `npm run research:migrate -- prepare-claim` exige que o
revisor forneça explicitamente `tipo_enunciado`, `rigor`, `originalidade` e modos de
sustentação; o sistema não inventa essas classificações. `compare-claim` compara hashes
do enunciado, evidência, status e arquivo legado antes de permitir validação.
