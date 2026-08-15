---
id: bundle:66d694e2-53f4-4339-9851-6174d28942ba:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:66d694e2-53f4-4339-9851-6174d28942ba
---

# Contexto — T-040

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
atualizado_em: 2026-08-14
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
- aceita, rejeita ou devolve por defeito formal — escalar ao dono deixou de ser saida (`DEC-004`);
- anexa uma unica transicao na superficie canonica;
- aciona/propoe reconstrucao das projecoes.

### Nunca faz

- reexecutar silenciosamente com parametros novos;
- consertar resultado cientifico dentro da integracao;
- mudar criterio pos hoc;
- integrar claim/retratacao sem a barra de `AGENTS.md` §2.5 completa;
- escrever diretamente em projecao e fonte canonica.

### Saida

Decisao revisada + evento canonico unico.

## 8. Dono

Guilherme conserva autoria e as decisoes reservadas pelas normas superiores: originalidade
final, publicacao, alteracao de governanca protegida, escrita em `obsidian/` e veto — a
qualquer momento, sem justificar. O destino das oportunidades da fila e decisao do
`planejador` (`DEC-004`); o dono pode reverter, e nada espera por ele. Promocao e
retratacao passam pela barra de `AGENTS.md` §2.5, que vale inclusive para ele.

## 9. Segregacao minima

| origem | destino permitido |
|---|---|
| curador | diretor (o lab nasce sem tarefa; quem traca o plano e outro) |
| diretor | montador-contexto (via tarefa criada, com lab declarado) |
| planejador | montador-contexto (via tarefa criada, a partir da fila) |
| montador-contexto | agente-cientifico |
| agente-cientifico | revisor-critico |
| revisor-critico | revisor-integrador |
| revisor-integrador | superficie canonica |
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

A retrospectiva emite no mesmo ato o `## Pulso da pesquisa`
([[research/governanca/protocolos/pulso-da-pesquisa.md]]): o fluxo e meio, e o pulso
confere o fim.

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
| SRC-BRAIN-REGISTRY | obsidian | | legado | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-04T00:00:00-03:00 |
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
| C-106 | obsidian | research/evidencias/brain/C-106/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T02:37:16.612Z |
| C-001 | obsidian | research/evidencias/brain/C-001/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T02:37:53.032Z |
| C-002 | obsidian | research/evidencias/brain/C-002/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T02:37:53.167Z |
| C-003 | obsidian | research/evidencias/brain/C-003/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T02:37:53.314Z |
| C-004 | obsidian | research/evidencias/brain/C-004/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T02:37:53.459Z |
| C-010 | obsidian | research/evidencias/brain/C-010/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T02:37:53.567Z |
| C-011 | obsidian | research/evidencias/brain/C-011/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T02:37:53.711Z |
| C-014 | obsidian | research/evidencias/brain/C-014/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T02:37:53.872Z |
| C-015 | obsidian | research/evidencias/brain/C-015/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T02:37:54.000Z |
| C-016 | obsidian | research/evidencias/brain/C-016/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T02:37:54.143Z |
| C-017 | obsidian | research/evidencias/brain/C-017/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T02:37:54.297Z |
| C-018 | obsidian | research/evidencias/brain/C-018/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T02:37:54.454Z |
| C-019 | obsidian | research/evidencias/brain/C-019/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T02:37:54.606Z |
| C-107 | obsidian | research/evidencias/brain/C-107/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T02:37:54.753Z |
| C-108 | obsidian | research/evidencias/brain/C-108/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T02:37:54.861Z |
| C-021 | obsidian | research/evidencias/brain/C-021/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T02:37:54.969Z |
| C-074 | obsidian | research/evidencias/brain/C-074/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T02:37:55.107Z |
| C-075 | obsidian | research/evidencias/brain/C-075/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T02:37:55.247Z |
| C-076 | obsidian | research/evidencias/brain/C-076/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T02:37:55.369Z |
| C-077 | obsidian | research/evidencias/brain/C-077/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T02:37:55.512Z |
| C-078 | obsidian | research/evidencias/brain/C-078/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T02:37:55.650Z |
| C-079 | obsidian | research/evidencias/brain/C-079/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T02:37:55.796Z |
| C-080 | obsidian | research/evidencias/brain/C-080/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T02:37:55.914Z |
| C-081 | obsidian | research/evidencias/brain/C-081/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T03:11:21.361Z |
| C-082 | obsidian | research/evidencias/brain/C-082/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T03:11:21.517Z |
| C-084 | obsidian | research/evidencias/brain/C-084/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T03:11:21.660Z |
| C-085 | obsidian | research/evidencias/brain/C-085/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T03:11:21.873Z |
| C-086 | obsidian | research/evidencias/brain/C-086/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T03:11:22.009Z |
| C-087 | obsidian | research/evidencias/brain/C-087/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T03:11:22.138Z |
| C-088 | obsidian | research/evidencias/brain/C-088/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T03:11:22.261Z |
| C-089 | obsidian | research/evidencias/brain/C-089/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T03:11:22.357Z |
| C-095 | obsidian | research/evidencias/brain/C-095/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T03:11:22.475Z |
| C-096 | obsidian | research/evidencias/brain/C-096/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T03:11:22.588Z |
| C-097 | obsidian | research/evidencias/brain/C-097/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T03:11:22.706Z |
| C-098 | obsidian | research/evidencias/brain/C-098/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T03:11:22.833Z |
| C-099 | obsidian | research/evidencias/brain/C-099/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T03:11:22.958Z |
| C-030 | obsidian | research/evidencias/brain/C-030/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T03:11:23.062Z |
| C-031 | obsidian | research/evidencias/brain/C-031/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T03:11:23.178Z |
| C-032 | obsidian | research/evidencias/brain/C-032/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T03:11:23.311Z |
| C-033 | obsidian | research/evidencias/brain/C-033/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T03:11:23.473Z |
| C-034 | obsidian | research/evidencias/brain/C-034/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T03:11:23.628Z |
| C-109 | obsidian | research/evidencias/brain/C-109/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T03:11:23.767Z |
| C-110 | obsidian | research/evidencias/brain/C-110/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T03:11:23.906Z |
| C-111 | obsidian | research/evidencias/brain/C-111/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T03:11:24.051Z |
| C-040 | obsidian | research/evidencias/brain/C-040/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T03:11:24.188Z |
| C-041 | obsidian | research/evidencias/brain/C-041/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T03:11:24.317Z |
| C-042 | obsidian | research/evidencias/brain/C-042/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T03:11:24.430Z |
| C-045 | obsidian | research/evidencias/brain/C-045/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T14:41:49.160Z |
| C-046 | obsidian | research/evidencias/brain/C-046/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T14:41:49.407Z |
| C-050 | obsidian | research/evidencias/brain/C-050/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T14:41:49.592Z |
| C-051 | obsidian | research/evidencias/brain/C-051/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T14:41:49.768Z |
| C-060 | obsidian | research/evidencias/brain/C-060/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T14:41:49.892Z |
| C-061 | obsidian | research/evidencias/brain/C-061/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T14:41:50.041Z |
| C-062 | obsidian | research/evidencias/brain/C-062/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T14:41:50.174Z |
| C-063 | obsidian | research/evidencias/brain/C-063/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T14:41:50.310Z |
| C-064 | obsidian | research/evidencias/brain/C-064/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T14:41:50.450Z |
| C-065 | obsidian | research/evidencias/brain/C-065/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T14:41:50.590Z |
| C-066 | obsidian | research/evidencias/brain/C-066/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T14:41:50.737Z |
| C-067 | obsidian | research/evidencias/brain/C-067/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T14:41:50.879Z |
| C-068 | obsidian | research/evidencias/brain/C-068/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T14:41:51.025Z |
| C-069 | obsidian | research/evidencias/brain/C-069/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T14:41:51.163Z |
| C-070 | obsidian | research/evidencias/brain/C-070/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T14:41:51.328Z |
| C-071 | obsidian | research/evidencias/brain/C-071/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T14:41:51.457Z |
| C-072 | obsidian | research/evidencias/brain/C-072/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T14:41:51.597Z |
| C-073 | obsidian | research/evidencias/brain/C-073/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T14:41:51.742Z |
| C-090 | obsidian | research/evidencias/brain/C-090/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T14:41:51.897Z |
| C-091 | obsidian | research/evidencias/brain/C-091/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T14:41:52.042Z |
| C-100 | obsidian | research/evidencias/brain/C-100/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T14:41:52.187Z |
| C-101 | obsidian | research/evidencias/brain/C-101/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T14:41:52.331Z |
| C-105 | obsidian | research/evidencias/brain/C-105/evidencia.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T14:41:52.476Z |
| R-01 | obsidian | research/evidencias/brain/R-01/retratacao.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T22:05:24.112Z |
| R-02 | obsidian | research/evidencias/brain/R-02/retratacao.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T22:05:24.241Z |
| R-03 | obsidian | research/evidencias/brain/R-03/retratacao.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T22:05:24.382Z |
| R-04 | obsidian | research/evidencias/brain/R-04/retratacao.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T22:05:24.544Z |
| R-05 | obsidian | research/evidencias/brain/R-05/retratacao.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T22:05:24.689Z |
| R-06 | obsidian | research/evidencias/brain/R-06/retratacao.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T22:05:24.818Z |
| R-07 | obsidian | research/evidencias/brain/R-07/retratacao.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T22:05:24.965Z |
| R-11 | obsidian | research/evidencias/brain/R-11/retratacao.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T22:05:25.115Z |
| R-08 | obsidian | research/evidencias/brain/R-08/retratacao.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T22:05:25.254Z |
| R-09 | obsidian | research/evidencias/brain/R-09/retratacao.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T22:05:25.386Z |
| R-10 | obsidian | research/evidencias/brain/R-10/retratacao.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T22:05:25.495Z |
| R-12 | obsidian | research/evidencias/brain/R-12/retratacao.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T22:05:25.648Z |
| R-13 | obsidian | research/evidencias/brain/R-13/retratacao.md | preparada | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | 2026-08-11T22:05:25.782Z |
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
| KUM-01-TOPOLOGIA-P-ADICA-KUMMER | obsidian | research/linhagens/kum/KUM-01-topologia-p-adica-kummer.md | preparada | obsidian/labs/crivagem_kummer_altas_dimensoes/01_topologia_p_adica_kummer.md | 8dccb7c6a398ed997bf02bbc095988428ffeebc70ee7c67a4b707586ebe27765 | 2026-08-14T00:00:00-03:00 |
| KUM-LOG-PESQUISA | obsidian | research/linhagens/kum/KUM-log-pesquisa.md | preparada | obsidian/labs/crivagem_kummer_altas_dimensoes/LOG_PESQUISA.md | 34efda7f9b2838bfe94a2c3de27baf5053dec67f2d4f30c27513f4a505ae775d | 2026-08-14T00:00:00-03:00 |
| CES-N-001 | obsidian | research/linhagens/ces/CES-N-001.md | preparada | obsidian/labs/curvas_elipticas_schoof/pesquisa/lab/notas/N-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md | 6abde4423378382198996ba0d1b558da9928f695917af56b78fe04bb5faaf00d | 2026-08-14T00:00:00-03:00 |
| CES-AUDITORIA-M2-EC-2026-05-19 | obsidian | research/linhagens/ces/CES-auditoria-m2-ec-2026-05-19.md | preparada | obsidian/labs/curvas_elipticas_schoof/resultados/auditoria_m2_ec_2026-05-19.md | 9d129774652b196561bc01164374e3aab8cd1ec7229d35adba1e156379819dfe | 2026-08-14T00:00:00-03:00 |
| CES-COMPILADO-DESCOBERTAS | obsidian | research/linhagens/ces/CES-compilado-descobertas.md | preparada | obsidian/labs/curvas_elipticas_schoof/COMPILADO_DESCOBERTAS.md | 642c80fedc9b7af5e436340db6019b832f4ba739f145d5263e0e7c689d3ac841 | 2026-08-14T00:00:00-03:00 |
| CES-MOTOR-SEA-CM-KERNEL | obsidian | research/linhagens/ces/CES-motor-sea-cm-kernel.md | preparada | obsidian/labs/curvas_elipticas_schoof/MOTOR_SEA_CM_KERNEL.md | 4bbeb474393d742de200a655bfb6dc79b80d7f485a2e8939575bffa2c851556f | 2026-08-14T00:00:00-03:00 |
| CES-R3-REVIEW | obsidian | research/linhagens/ces/CES-r3-review.md | preparada | obsidian/labs/curvas_elipticas_schoof/R3_REVIEW.md | 47ccf9ec23eb8a44a5a645fcd065a711d44ef910cc74028c1306a754dcbb48e6 | 2026-08-14T00:00:00-03:00 |
| CES-RELATORIO-FINAL-ECDLP-PATTERNS | obsidian | research/linhagens/ces/CES-relatorio-final-ecdlp-patterns.md | preparada | obsidian/labs/curvas_elipticas_schoof/RELATORIO_FINAL_ECDLP_PATTERNS.md | 6f7e2c27b47d8e3918b22376cac33ad16d5dcac7d2cc1c33f767e6b6225fc2e3 | 2026-08-14T00:00:00-03:00 |
| CES-RESULTADOS-CURVE-PROFILES-2026-05-18 | obsidian | research/linhagens/ces/CES-resultados-curve-profiles-2026-05-18.md | preparada | obsidian/labs/curvas_elipticas_schoof/resultados/resultados_curve_profiles_2026-05-18.md | fb036cd1fad64ed0c006396814a1c0c3a0cadb4253516b19deac8576063ff528 | 2026-08-14T00:00:00-03:00 |
| CES-RESULTADOS-NP-CM-TRANSITION-2026-05-15 | obsidian | research/linhagens/ces/CES-resultados-np-cm-transition-2026-05-15.md | preparada | obsidian/labs/curvas_elipticas_schoof/resultados/resultados_np_cm_transition_2026-05-15.md | e8a5dc0dbd87ec597da53fb1a909ac214229e3f7e95a67f21e77e9c4b10c4f4c | 2026-08-14T00:00:00-03:00 |
| CES-RESULTADOS-SCHOOF-256BIT-SECP256K1-2026-05-22 | obsidian | research/linhagens/ces/CES-resultados-schoof-256bit-secp256k1-2026-05-22.md | preparada | obsidian/labs/curvas_elipticas_schoof/resultados/resultados_schoof_256bit_secp256k1_2026-05-22.md | b1fb90bd17cffc5b6ddb5f947df2563f8f47c12ba35c6977609db24526c44a77 | 2026-08-14T00:00:00-03:00 |
| CES-RESULTADOS | obsidian | research/linhagens/ces/CES-resultados.md | preparada | obsidian/labs/curvas_elipticas_schoof/RESULTADOS.md | faeb7f914b21deb82d0286245ff5ca43770c58d4e1761660a2c447b7a0665a4a | 2026-08-14T00:00:00-03:00 |
| CES-SECP256K1-FLINT-256BIT | obsidian | research/linhagens/ces/CES-secp256k1-flint-256bit.md | preparada | obsidian/labs/curvas_elipticas_schoof/resultados/secp256k1_flint_256bit.md | b36e93cd4f048482ec0c69858c7cf0cd3ec554d6eaf3734abf34ba71b4234b95 | 2026-08-14T00:00:00-03:00 |
| CES-SINTESE-E-PROXIMOS-PASSOS | obsidian | research/linhagens/ces/CES-sintese-e-proximos-passos.md | preparada | obsidian/labs/curvas_elipticas_schoof/SINTESE_E_PROXIMOS_PASSOS.md | 84c2fd9e2e2cd0a40cd9969a63ae3ca06b84d446d1b728f1ec3609e39a0efc36 | 2026-08-14T00:00:00-03:00 |
| CES-VERIFY-R09-WALL-RESULTADO | obsidian | research/linhagens/ces/CES-verify-r09-wall-resultado.md | preparada | obsidian/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md | 62a1e2b203458f32eda4da9353ba8fad22d19d2571914f088ab53e36cef34549 | 2026-08-14T00:00:00-03:00 |
| ICG-B-002 | obsidian | research/linhagens/icg/ICG-B-002.md | preparada | obsidian/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-002-hazard-informacional-proximo-primo.md | 51b490d95656dc0becc69f30d94b5ffbdccfc206f7766c91da6f1ecca681748b | 2026-08-14T00:00:00-03:00 |
| ICG-B-003 | obsidian | research/linhagens/icg/ICG-B-003.md | preparada | obsidian/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-003-e6-varredura-y-pipeline-original.md | 17dca15ae7625a37074674028e09949ce4abc6de377070f265e38b4310a59172 | 2026-08-14T00:00:00-03:00 |
| ICG-B-004 | obsidian | research/linhagens/icg/ICG-B-004.md | preparada | obsidian/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-004-e7-primos-versus-p2.md | 12b333c6bc6da6e8c3d18627074364d75bd7a5f6e6811ac214ffcd9dd167bb1e | 2026-08-14T00:00:00-03:00 |
| ICG-B-005 | obsidian | research/linhagens/icg/ICG-B-005.md | preparada | obsidian/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-005-ponte-fatoracao-um-sobre-log.md | 2bf83ebea6f30ed8ef62d75e14f900b54e8a86fbbbc0d9a2275e599b997ec949 | 2026-08-14T00:00:00-03:00 |
| ICG-N-001 | obsidian | research/linhagens/icg/ICG-N-001.md | preparada | obsidian/labs/informacao_crivo_gaps/pesquisa/lab/notas/N-001-precedencia-mask8-informacao-gaps.md | 1cc8ccd74dad4b7f04688f97e89f49ba99d60b22cc3f449dd5db320c0c2aaf9d | 2026-08-14T00:00:00-03:00 |
| ICG-N-002 | obsidian | research/linhagens/icg/ICG-N-002.md | preparada | obsidian/labs/informacao_crivo_gaps/pesquisa/lab/notas/N-002-hazard-informacional-proximo-primo.md | 1f8be012c01665ff39123ccd6deade9bbc5de63973eef896106b86953e636d96 | 2026-08-14T00:00:00-03:00 |
| ICG-N-003 | obsidian | research/linhagens/icg/ICG-N-003.md | preparada | obsidian/labs/informacao_crivo_gaps/pesquisa/lab/notas/N-003-e6-varredura-y-pipeline-original.md | 83af005473e1b9eb957f38abb8d30f11ca6aa51f0fb633b9325d98a094c0cb37 | 2026-08-14T00:00:00-03:00 |
| ICG-N-004 | obsidian | research/linhagens/icg/ICG-N-004.md | preparada | obsidian/labs/informacao_crivo_gaps/pesquisa/lab/notas/N-004-e7-primos-versus-p2.md | 96684e40e4365c87a05c36566d10e57d3181aa75ed0623d735ed016e780bc14c | 2026-08-14T00:00:00-03:00 |
| LGB-GAITSGORY-CONEXAO | obsidian | research/linhagens/lgb/LGB-gaitsgory-conexao.md | preparada | obsidian/labs/langlands_geometric_bridge/gaitsgory_conexao.md | 9666b3abe5133842825fb786ca9111b566434be6b9a460fba68ceef5f063c6fa | 2026-08-14T00:00:00-03:00 |
| LGB-IMPACTO-GAITSGORY-COMPLETO | obsidian | research/linhagens/lgb/LGB-impacto-gaitsgory-completo.md | preparada | obsidian/labs/langlands_geometric_bridge/impacto_gaitsgory_completo.md | 4d79d2dc33088cdde3dd0c38b211d6df9e44c7a506cd614d309fbad251d4aae5 | 2026-08-14T00:00:00-03:00 |
| LGB-LANGLANDS-ROSETTA-STONE | obsidian | research/linhagens/lgb/LGB-langlands-rosetta-stone.md | preparada | obsidian/labs/langlands_geometric_bridge/teorias/langlands_rosetta_stone.md | c4053faa0bb8f025437b880a14be404422b876ef9a46ce0ab378321c6fda9c9a | 2026-08-14T00:00:00-03:00 |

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
atualizado_em: 2026-08-14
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

**A regra do vazio** ([[research/governanca/protocolos/pulso-da-pesquisa.md]]): se o pulso
registrar dois períodos consecutivos com **zero hipótese testada**, a classe 3 passa à
frente da classe 2 até o pulso seguinte registrar ao menos uma. A classe 1 continua
primeiro — pesquisa sobre base contestada não é pesquisa válida. Fluxo é meio; se só o
rito anda, a ordem acima está produzindo a falha que ela existia para evitar.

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
atualizado_em: 2026-08-14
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
rejeita (`falhou`) com motivo escrito — escalar ao dono deixou de ser saída (`DEC-004`).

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
critica. A retrospectiva emite no mesmo ato o `## Pulso da pesquisa`
([[research/governanca/protocolos/pulso-da-pesquisa.md]]): o fluxo é meio, e o pulso
confere o fim.

## 12. Confirmar as propostas do executor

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
atualizado_em: 2026-08-14
---

# Protocolo de melhoria contínua

**Objeto:** o fluxo de trabalho, não a pesquisa. Critica o processo que produz ciência,
com a mesma severidade com que a revisão crítica trata uma entrega.

Executado pelo [[research/governanca/papeis/revisor-critico.md]] — mesmo papel, outro
alvo. Motivo: criticar sem autoridade para mudar é exatamente o contrato que já existe;
criar um quinto papel só para isso duplicaria o contrato sem ganho.

Este protocolo tem um par: [[research/governanca/protocolos/pulso-da-pesquisa.md]], com o
mesmo gatilho e no mesmo ato, mede **a pesquisa**. Fluxo é meio; o par confere o fim.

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

## research/governanca/protocolos/pulso-da-pesquisa.md

---
id: research.protocolo.pulso-da-pesquisa.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# Protocolo do pulso da pesquisa

**Objeto:** a pesquisa, não o fluxo. É o par de
[[research/governanca/protocolos/melhoria-continua.md]] — aquele confere se a engrenagem
gira; este confere se o carro anda. Um sistema pode passar em toda retrospectiva de fluxo
enquanto zera a produção científica: tarefas de rito concluem, a fila mexe, e nenhuma
hipótese é testada. Sem este protocolo, esse estado é invisível — a retrospectiva de
2026-08-14 mediu 41 tarefas e não tinha **nenhum** número sobre ciência.

Fluxo é meio. O fim é a pesquisa, e o fim é quem se mede aqui.

## 1. Gatilho

O mesmo da melhoria contínua, e junto dela: toda retrospectiva de fluxo emite também o
pulso. Não é rito novo com cadência própria — é uma seção a mais no mesmo ato.

## 2. Medidas — todas com fonte nomeada, nenhuma impressão

| medida | fonte |
|---|---|
| **hipóteses testadas** no período: tarefas de pesquisa terminais que responderam à própria pergunta — `concluida` com resultado, **ou** `falhou` pelo próprio critério de morte. Resultado negativo é resultado | eventos das tarefas (`research/tarefas/*/eventos/`) |
| razão **pesquisa/rito**: das tarefas terminais do período, quantas eram pesquisa e quantas eram conserto ou registro | eventos das tarefas + tipo da oportunidade de origem |
| claims que **mudaram de estado epistemológico ou de fase** (promoção, retratação, `preparada → migrada`) | `research/migracao/propriedade.md` + espinha (`projetar-espinha.js`) |
| labs **com atividade** desde o último pulso, e labs prioritários parados | `research/ferramentas/labs.js` |
| oportunidades tipo `pesquisa`: abertas, aceitas, idade | `node research/ferramentas/oportunidades.js fila` |

É proibido abrir pulso com diagnóstico sem número, e cada número nomeia script e
quantidade exata (`AGENTS.md` §2.4).

## 3. A regra do vazio

**Dois pulsos consecutivos com zero hipótese testada** é achado de severidade alta, e tem
consequência automática — não proposta, consequência:

a ordem de escolha do `planejador` inverte no meio: **oportunidade de pesquisa com
artefato pronto passa à frente de defeito de rastreabilidade**, até o pulso seguinte
registrar ao menos uma hipótese testada. Defeito que **bloqueia** continua primeiro —
pesquisa sobre base contestada não é pesquisa válida.

O vazio não se conserta criando tarefa de rito sobre o vazio. Se não há oportunidade de
pesquisa na fila para aceitar, o achado é outro e é pior: o funil de ideias secou, e o
pulso o registra com esse nome.

## 4. Saída

Seção `## Pulso da pesquisa` dentro do mesmo `avaliacao.retrospectiva`, com a tabela do
§2 e, se disparada, a regra do vazio declarada. Achados viram oportunidade tipada pelo
protocolo [[research/governanca/protocolos/oportunidades.md]] — o pulso não mantém fila
própria.

## 5. Limites duros

- **Não altera norma, schema, protocolo ou papel** — a regra do vazio já está na norma; o
  pulso só a dispara e a registra;
- **não julga mérito de entrega** — isso é do `revisor-critico`, por entrega;
- **resultado negativo conta como progresso.** Hipótese refutada com artefato é ciência;
  o que o pulso acusa é hipótese **não testada**, nunca hipótese que caiu;
- **não avalia agentes.** "Ninguém pesquisou" não é achado; "zero tarefas de pesquisa
  terminais em dois pulsos, com N oportunidades de pesquisa abertas na fila" é.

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

## obsidian/labs/sato_tate_vertical_cliques/teorias/ajuste_quinticas_tamanho48_remanescentes_c4_gamma_v1.md

# Ajuste das Orbitas Quinticas Remanescentes de Tamanho 48

## Autor

Guilherme Farias Lima

## Status

Resultado experimental R2 local.

## Nivel de Rigor

R2 computacional local.

## Resumo

As 10 orbitas quinticas de tamanho 48 que nao encaixaram nas familias de borda em S1-264 foram ajustadas contra `p`, `u_p` e `T5`. O ajuste encontrou duas familias simples envolvendo `u_p` e coeficiente observado zero para `T5`:

```txt
A(p) = 2u_p - 4p + 26
B(p) = -2(p-5)(u_p+2)
```

A familia `A` contem 8 orbitas; a familia `B` contem 2 orbitas. As formulas foram ajustadas em `p=13,17,29,37,41` e passaram no holdout `p=53`.

## Hipotese

Se as 10 orbitas remanescentes nao sao bordas puras, entao elas podem depender do invariante quartico `u_p` antes de qualquer termo tipo `T5`.

## Predicao

Ao calcular `u_p` e `T5` nos mesmos primos de S1-264 e em um primo adicional de holdout, os valores das orbitas remanescentes devem se decompor em poucas formulas simples.

## Validacao Computacional

- Arquivo: `validacoes/ajuste_quinticas_tamanho48_remanescentes_c4_gamma.py`
- Resultado: `resultados/auditoria_ajuste_quinticas_tamanho48_remanescentes_c4_gamma.txt`
- Tabela: `resultados/ajuste_quinticas_tamanho48_remanescentes_c4_gamma.csv`
- Status: `PASSOU`

## Formulas Experimentais

Para as 8 orbitas da familia `A`:

```txt
A(p) = 2u_p - 4p + 26.
```

Para as 2 orbitas da familia `B`:

```txt
B(p) = -2(p-5)(u_p+2).
```

## Red Team

**Possivel contraexemplo:** um primo maior pode quebrar o ajuste.

**Risco de artefato:** moderado; a formula foi descoberta por ajuste exato em poucos primos, embora tenha holdout.

**Risco de benchmark injusto:** baixo; a validacao e exata.

**Metrica mede o avanco real?** Parcial. Ela fecha as duas familias remanescentes de tamanho 48 como candidatas R2, mas ainda nao prova simbolicamente as identidades.

**Explicacao alternativa:** as formulas podem ser consequencias de somas de borda quarticas disfarçadas que ainda nao foram decompostas formalmente.

**Conclusao:** manter como R2 e consolidar subtotal de tamanho 48 apenas como formula experimental auditada; nao promover a R3 sem prova por fibras.

## Limitacoes

Esta nota nao fecha o bloco quintico total `B5`, nao deriva prova formal das formulas, nao usa `X_k` e nao valida `W_3`.

## Proximo Passo

Consolidar as 22 orbitas de tamanho 48 combinando as 12 orbitas de borda de S1-264 com as 10 orbitas em `u_p`, e auditar o subtotal contra soma direta dos representantes.

## obsidian/labs/sato_tate_vertical_cliques/teorias/analise_pares_residuais_character_sums_v1_beta.md

# Analise dos Pares Residuais por Monomios de Caracteres - Nota Beta

## Autor

Guilherme Farias Lima

## Status

Diagnostico experimental.

## Nivel de Rigor

R1.

## Resumo

Os dois cancelamentos residuais de `T5_linear`,

```txt
00b7 + 03ff = 0
00bb + 00ff = 0
```

foram decompostos nos monomios de caracteres que restam apos somar as classes.
O objetivo foi testar se o cancelamento Paley ocorre termo a termo ou apenas
por combinacao linear.

## Resultado

### Par `00b7 + 03ff`

O par reduz a apenas 6 monomios:

```txt
5 monomios de grau 6, todos com coeficiente -1/256
1 monomio completo de grau 10, com coeficiente 5/256
```

Interpretacao:

```txt
00b7 + 03ff =
  (5*K5_monomial - soma_dos_5_K4_monomials) / 256
```

na linguagem de suportes de caracteres em 5 vertices.

Nenhum dos 6 monomios soma zero individualmente nos primos testados, mas a
combinacao total soma zero em Paley para `p=13,17,29,37,41,53`.

### Par `00bb + 00ff`

O par reduz a 90 monomios:

```txt
60 monomios de grau 6, coeficiente 1/256
30 monomios de grau 8, coeficiente -1/128
```

Tambem aqui nenhum monomio zera individualmente em todos os primos testados.
O cancelamento ocorre apenas na combinacao linear completa.

## Validacao Computacional

- Arquivo: `validacoes/analise_monomios_pares_residuais.py`
- Resultado: `resultados/analise_monomios_pares_residuais.txt`
- Status: `PASSOU_COMO_COMBINACAO`
- Escala: `p=13,17,29,37,41,53`

## Red Team

- Cancelamento booleano universal: ja refutado em
  `red_team/cancelamentos_residuais_t5_linear_red_team.md`.
- Cancelamento por SRG geral: ja refutado em
  `red_team/identidades_residuais_srg_red_team.md`.
- Cancelamento termo a termo: refutado por esta analise; todos os monomios
  individuais relevantes sao nao nulos nos primos testados.

## Conclusao

O proximo alvo mais acessivel e o par pequeno:

```txt
00b7 + 03ff.
```

Ele parece equivaler a uma identidade Paley entre a soma do monomio completo
em 5 vertices e a soma dos cinco monomios completos em 4 vertices obtidos ao
remover um vertice.

## Proximo Passo

Formalizar e auditar a identidade:

```txt
5*S_K5 = S_K4_total
```

na normalizacao correta de 5-conjuntos/rotulacoes. Se essa identidade for
provada, o primeiro par residual fica fechado.

## obsidian/labs/sato_tate_vertical_cliques/teorias/bloco_quadratico_total_c4_gamma_v1.md

# Bloco Quadratico Total de `c_4(Gamma_e)`

## Autor

Guilherme Farias Lima

## Status

Proposicao local para o grau 2 de `M4`.

## Nivel de Rigor

R2 computacional/formal local.

## Objetivo

Consolidar a contribuicao de todos os `binom(14,2)=91` termos quadraticos da
expansao:

```txt
M4(p)=24*2^14*c_4(Gamma_e)
     = sum_{D4} prod_f (1+chi(f)).
```

Esta nota usa apenas as classes Q1..Q7 ja derivadas em S1-242/S1-243. Nao usa
`W_3`, `3F2`, newforms, regressao ou orbitas `X_k`.

## Hipotese

Se as formulas de Q1..Q7 e suas multiplicidades estao corretas, entao o bloco
quadratico total e:

```txt
B2(p)=4Q1+12Q2+12Q3+24Q4+24Q5+12Q6+3Q7
     =(p-4)(p-5)(234-52p).
```

## Predicao

A soma direta dos 91 termos quadraticos em `D4` deve coincidir exatamente com
`B2(p)` em primos `p == 1 mod 4` testados.

## Derivacao

Das etapas anteriores:

```txt
Q1=Q2=Q4=Q6=-(p-3)(p-4)(p-5),
Q3=Q5=Q7=2(p-4)(p-5).
```

As multiplicidades sao:

```txt
Q1: 4
Q2: 12
Q3: 12
Q4: 24
Q5: 24
Q6: 12
Q7: 3
```

Logo:

```txt
negativos = 4+12+24+12 = 52,
positivos = 12+24+3 = 39.
```

Portanto:

```txt
B2 = -52(p-3)(p-4)(p-5) + 39*2(p-4)(p-5)
   = (p-4)(p-5)(-52(p-3)+78)
   = (p-4)(p-5)(234-52p).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_bloco_quadratico_total_c4_gamma.py`
- Resultado: `resultados/auditoria_bloco_quadratico_total_c4_gamma.txt`
- Status esperado: `PASSOU`

## Red Team

**Possivel contraexemplo:** multiplicidade errada de alguma classe Q1..Q7.

**Risco de artefato:** medio se a consolidacao reutilizar apenas os resultados
por classe; por isso a auditoria tambem soma diretamente os 91 pares em `D4`.

**Metrica mede o avanco real?** Sim para fechar o grau 2 de `M4`; nao para
`W_3`.

**Explicacao alternativa:** `B2` ser polinomial indica que a camada quadratica
e borda/combinatoria. Isso nao prova que graus superiores tambem sejam
polinomiais.

**Conclusao:** o grau 2 de `M4` pode ser tratado como bloco polinomial fechado
antes de investigar termos de grau 3 ou maior.

## Limitacoes

1. Nao cobre graus `>=3`.
2. Nao compara `C0+L+B2` com `M4` completo.
3. Nao valida `W_3`.
4. Nao mapeia para `X_k`.

## Proximo Passo

Comparar o prefixo polinomial:

```txt
C0 + L_total + B2
```

com os valores brutos de `M4` da tabela S1-238 para medir o residuo restante
antes de atacar grau 3.

## obsidian/labs/sato_tate_vertical_cliques/teorias/bloco_sextico_total_c4_gamma_v1.md

# Bloco sextico total `B6`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental.

## Nivel de Rigor

R2 computacional local composicional.

## Resumo

Esta nota consolida o bloco sextico total da expansao de `M4`, apos os
diagnosticos orbitais de tamanhos `48`, `24`, `12` e `8/6/4/1`.

## Hipotese Central

O bloco sextico total e:

```txt
B6 = 6(3p^2u_p + 174p^2 - 99p u_p - 3594p + 792u_p + 14736).
```

Com isso, o novo prefixo e:

```txt
P6 = C0 + L + B2 + B3 + B4 + B5 + B6,
R_ge7 = M4 - P6.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_bloco_sextico_total_c4_gamma.py`
- Comando: `python validacoes/auditoria_bloco_sextico_total_c4_gamma.py`
- Resultado: `resultados/auditoria_bloco_sextico_total_c4_gamma.txt`
- CSV: `resultados/bloco_sextico_total_c4_gamma.csv`
- Status: `PASSOU`.
- Resultado: `B6` coincidiu com a formula em `p=13,17,29,37,41,53`. O novo
  residuo `R_ge7=M4-P6` ficou nao nulo nas 6 linhas auditadas, com gcd `96` e
  sinais mistos.

## Red Team

- Contraexemplo simples: erro de composicao entre acumulado `48+24+12` e as
  orbitas pequenas.
- Risco de artefato: consolidar `B6` como descoberta sobre `W_3`; isto nao e
  permitido.
- Explicacao alternativa: `B6` pode fechar em `p,u_p` e ainda assim o residuo
  `R_ge7` pode conter a estrutura aritmetica relevante.
- Conclusao provisoria: depois de auditar `B6`, testar fatores finos de
  `R_ge7`.

## Evidencia Formal

- Demonstracao: nao.
- Contraexemplos conhecidos: nenhum nos primos auditados.
- Escopo onde a afirmacao vale: composicao dos subtotais orbitais sexticos em
  `p=13,17,29,37,41,53`.

## Limitacoes

Nao prova formulas orbitais, nao valida `X_k`, nao valida `W_3` e nao fecha o
residuo de graus `>=7`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/cadeia_global_512_residuais_fechados_v1.md

# Cadeia Global do Mapa 512 com Residuais Fechados

## Autor

Guilherme Farias Lima

## Status

Consolidacao tecnica validada por auditoria documental.

## Nivel de Rigor

R1 para integracao documental.

As provas locais citadas mantem seus proprios niveis de rigor. Esta nota nao e
uma nova prova independente da formula `S_512`; ela reapresenta a cadeia atual
apos o fechamento dos dois pares residuais.

## Resumo

A cadeia global do mapa de complemento dos `512` masks agora pode ser descrita
por tres componentes centrais fechados:

```txt
classe vertical 01ef -> componente T5,
par residual pequeno 00b7+03ff -> 0,
par residual grande 00bb+00ff -> 0.
```

Com estes blocos, a auditoria final dos `512` masks permanece:

```txt
S_512(p)=p^3 - 54p^2 + 866p - 3579 + 12u_p p - 228u_p + 15T5(p).
```

## Escopo

Esta cadeia vale no formalismo local do lab para:

```txt
p == 1 mod 4.
```

Aqui:

```txt
p=a^2+b^2, a impar, b par, u_p=a^2-b^2.
```

## Bloco 1: Classe Vertical `01ef`

A classe vertical foi reduzida a:

```txt
C_01ef = p(p-1)T5/512
```

na normalizacao externa usada pelo lab.

Dependencias:

```txt
teorias/prova_sublema_01ef_t5_v1.md
resultados/validacao_classe_vertical_01ef.txt
resultados/validacao_reducao_afim_01ef_t5.txt
resultados/auditoria_normalizacao_externa_01ef.txt
resultados/validacao_bordas_diagonais_01ef_t5.txt
```

Ponto critico: a prova `R_01ef=T5` usa simetrias da familia de Legendre,
diagonal e a soma quadratica `sum chi(v(1-v))=-1`.

## Bloco 2: Par Residual Pequeno

O par:

```txt
00b7 + 03ff
```

fecha por:

```txt
R5=(p-4)R4.
```

Na normalizacao afim:

```txt
24S4_all=p(p-1)R4,
120S5_all=p(p-1)R5,
```

e portanto:

```txt
(p-4)S4_all=5S5_all.
```

Logo:

```txt
00b7+03ff=0.
```

Dependencias:

```txt
teorias/prova_r5_r4_via_legendre_lambda_v1.md
resultados/auditoria_fechamento_r5_r4_par_residual.txt
```

Ponto critico: a prova usa parametro de razao cruzada `lambda`, reducao a
tracos Legendre e cancelamento explicito de pontos omitidos/caso cubico.

## Bloco 3: Par Residual Grande

O par:

```txt
00bb + 00ff
```

fecha apos a parametrizacao:

```txt
u=y/x, v=z/x.
```

A decomposicao em `15` nucleos internos em `x` fica:

```txt
6 nucleos zero,
8 nucleos iguais a A_x,
1 nucleo excepcional igual a -8A_x.
```

Como:

```txt
A_x=-6u_p-12,
```

a recomposicao e:

```txt
6*0 + 8A_x - 8A_x = 0.
```

Logo:

```txt
00bb+00ff=0.
```

Dependencias:

```txt
teorias/prova_fechamento_par_residual_grande_v1.md
resultados/auditoria_fechamento_par_residual_grande.txt
```

Ponto critico: o fechamento usa as provas locais dos seis nucleos zero, dos
oito nucleos comuns e do nucleo excepcional.

## Formula Global Mantida

A auditoria final dos `512` masks verifica:

```txt
covered_v12=501,
saldo_v12=11,
total_masks=512,
total_unique=512,
unresolved_total=0,
partition_ok=True.
```

Formula:

```txt
S_512(p)=p^3 - 54p^2 + 866p - 3579 + 12u_p p - 228u_p + 15T5(p).
```

Dependencias:

```txt
teorias/mapa_complemento_512_masks_final_v1.md
validacoes/auditoria_mapa_complemento_512_final.py
resultados/auditoria_mapa_complemento_512_final.txt
```

## Auditoria de Integracao

- Arquivo: `validacoes/auditoria_cadeia_global_512_residuais_fechados.py`
- Resultado: `resultados/auditoria_cadeia_global_512_residuais_fechados.txt`
- Status: `PASSOU`
- Nivel: R1 de integracao documental

A auditoria verifica:

- existencia das teorias exigidas;
- existencia dos resultados exigidos;
- presenca de status `PASSOU` nos resultados;
- presenca de `status_global: PASSOU` na auditoria final dos `512` masks.

Observacao operacional: alguns resultados antigos usam bytes nulos
intercalados; a auditoria normaliza esses bytes antes de procurar marcadores de
status.

## Red Team

- **Conclusao forte demais:** esta nota nao prova originalidade historica.
- **Normalizacao para `c_3(Gamma)`:** continua separada da formula bruta
  `S_512`.
- **Risco de dependencia quebrada:** controlado pela auditoria documental, mas
  se qualquer prova local for retratada, esta cadeia deve ser rebaixada.
- **Escopo:** `p == 1 mod 4`; nao afirma extensao automatica para
  `p == 3 mod 4`.

## Limitacoes

1. A auditoria de integracao nao substitui as provas locais.
2. A precedencia historica segue em aberto.
3. A passagem de `S_512` para uma formula final de clique deve manter o red
   team de normalizacao ja registrado.

## Proximo Passo

Preparar uma nota de normalizacao global:

```txt
S_512 -> c_3(Gamma) -> K_5(P_p)
```

com os fatores combinatorios, dominios e ordenacoes explicitados, usando o red
team de normalizacao existente como checklist.

## obsidian/labs/sato_tate_vertical_cliques/teorias/cancelamentos_residuais_paley_v1_beta.md

# Cancelamentos Residuais de `T5_linear` na Distribuicao Paley - Nota Beta

## Autor

Guilherme Farias Lima

## Status

Resultado experimental exato.

## Nivel de Rigor

R1.

## Resumo

O red team booleano mostrou que os pares residuais:

```txt
00b7 + 03ff
00bb + 00ff
```

nao cancelam como funcoes universais dos `2^10` padroes de arestas em 5 vertices. Esta nota testa a versao mais fraca e mais relevante: se os mesmos pares cancelam quando somados apenas sobre a distribuicao de padroes que ocorre nos 5-conjuntos do grafo de Paley `P_p`.

## Hipotese Testada

Se o cancelamento residual e especifico da aritmetica de Paley, entao:

```txt
sum_{|S|=5} (classe_00b7(S) + classe_03ff(S)) = 0
sum_{|S|=5} (classe_00bb(S) + classe_00ff(S)) = 0
```

para os primos `p == 1 mod 4` testados.

## Validacao Computacional

- Arquivo: `validacoes/validacao_cancelamentos_residuais_paley.py`
- Resultado: `resultados/validacao_cancelamentos_residuais_paley.txt`
- Entrada: primos `13,17,29,37,41,53,61,73,89`
- Metodo: enumeracao exata de todos os 5-conjuntos; agrupamento por padrao de arestas; soma das duas funcoes residuais por padrao.

## Resultado

A validacao passou em todos os primos testados:

```txt
p=13,17,29,37,41,53,61,73,89
sum_00b7_03ff = 0
sum_00bb_00ff = 0
```

O resultado deve ser lido junto com:

- `red_team/cancelamentos_residuais_t5_linear_red_team.md`, que refutou o cancelamento booleano universal;
- `teorias/classificacao_classes_suporte_t5_linear_v1_beta.md`, que identificou os quatro residuais.

## Red Team

**Risco de overclaim:** medio. Mesmo que o cancelamento passe em varios primos, isso ainda nao e prova formal.

**Risco de custo:** medio. A enumeracao exata de 5-conjuntos cresce rapidamente; por isso a validacao para em `p=89`.

**Conclusao permitida:** se passar, registrar como evidencia de cancelamento aritmetico-Paley, nao como identidade booleana.

## Proximo Passo

1. Buscar uma involucao ou simetria de caracteres que explique o cancelamento na distribuicao Paley.
2. Comparar os dois pares com complemento de suporte, dualidade por troca de residuos/nao-residuos, ou translacoes em `F_p`.
3. So depois disso derivar simbolicamente a classe vertical `01ef`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/classe_vertical_01ef_v1_beta.md

# Classe Vertical `01ef` de `T5_linear` - Nota Beta

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor; sublema reduzido provado em nota separada.

## Nivel de Rigor

R2 beta para a cadeia completa `C_01ef -> T5`; R3 para o sublema reduzido
`R_01ef=T5`.

## Resumo

A classe de suporte `01ef` da expansao em caracteres de `T5_linear` foi
isolada. Ela corresponde ao grafo de suporte `K5` com duas arestas disjuntas
removidas, isto e, ao complemento de um matching de tamanho 2.

A validacao indica uma forma mais forte que a classificacao inicial:

```txt
C_01ef(p) = p(p-1)T5(p)/512
```

sem parte polinomial adicional.

## Hipotese Central

Se a classe `01ef` e escrita como soma sobre os 15 matchings rotulados de
tamanho 2 em um conjunto de 5 vertices, entao a normalizacao afim de uma das
arestas ausentes reduz a classe exatamente ao momento vertical torcido `T5(p)`.

## Definicoes

Seja `chi` o caracter quadratico de `F_p`, com `p == 1 mod 4`.

Para um conjunto `S` de 5 vertices, seja `M` um matching de tamanho 2 em
`K_S`. A classe `01ef` e:

```txt
C_01ef(p) =
  1/64 * sum_{|S|=5} sum_{M matching, |M|=2}
    prod_{e in K_S \ M} chi(delta_e).
```

Equivalente, fixando a forma rotulada em que as arestas ausentes sao
`(a,b)` e `(c,d)`:

```txt
C_01ef(p) =
  1/512 * sum_{a,b,c,d,e distintos}
    chi((a-c)(a-d)(a-e)(b-c)(b-d)(b-e)(c-e)(d-e)).
```

O fator `512` vem de `64 * 8`: para cada conjunto nao rotulado com matching,
ha 8 rotulacoes que preservam a escolha das duas arestas ausentes.

## Reducao Afim

Por translacao e escala, tomando `a=0`, `b=1`, `c=x`, `d=y`, `e=z`, a soma
ordenada se reduz a:

```txt
R_01ef(p) =
  sum* chi(x*y*z*(1-x)*(1-y)*(1-z)*(x-z)*(y-z)),
```

onde `sum*` percorre `x,y,z` distintos e fora de `{0,1}`.

Como o produto tem grau 8 nas diferencas, a mudanca afim nao altera o caracter
quadratico para `p == 1 mod 4`. A validacao computacional confirma:

```txt
R_01ef(p) = T5(p)
```

para os primos testados.

O sublema reduzido foi posteriormente demonstrado em:

```txt
teorias/prova_sublema_01ef_t5_v1.md
```

## Validacao Computacional

1. Isolamento direto da classe:

- Arquivo: `validacoes/validacao_classe_vertical_01ef.py`
- Resultado: `resultados/validacao_classe_vertical_01ef.txt`
- Status: `PASSOU`
- Escala: `p = 13,17,29,37,41,53,61,73,89`

Resultado principal:

```txt
classe 01ef = p(p-1)T5/512
parte polinomial = 0
```

2. Reducao afim:

- Arquivo: `validacoes/validacao_reducao_afim_01ef_t5.py`
- Resultado: `resultados/validacao_reducao_afim_01ef_t5.txt`
- Status: `PASSOU`
- Escala: `p = 13..137`, primos `1 mod 4`

Resultado principal:

```txt
R_01ef(p) = T5(p)
```

3. Bordas e diagonais do sublema reduzido:

- Arquivo: `validacoes/validacao_bordas_diagonais_01ef_t5.py`
- Resultado: `resultados/validacao_bordas_diagonais_01ef_t5.txt`
- Status: `PASSOU`
- Escala: `p = 13..149`, primos `1 mod 4`

Resultado principal:

```txt
diagonal = -(p-3)
sum chi(v(1-v))a_v^2 = sum chi(v)a_v^2
R_01ef(p) = T5(p)
```

## Evidencia Formal Parcial

A passagem

```txt
C_01ef = ordered_sum / 512
```

e combinatoria: cada par `(S,M)` tem 8 rotulacoes na forma com arestas ausentes
`(a,b)` e `(c,d)`.

A passagem afim tambem e formal ate a identidade reduzida:

```txt
ordered_sum = p(p-1) R_01ef(p).
```

Logo, a prova de `C_01ef=p(p-1)T5/512` fica reduzida ao sublema:

```txt
R_01ef(p) = T5(p).
```

Esse sublema esta provado em `teorias/prova_sublema_01ef_t5_v1.md`.

## Red Team

- Contraexemplo simples: nenhum nos primos testados.
- Risco de artefato: baixo para o sublema reduzido, agora provado por mudancas
  de variavel e diagonal `-(p-3)`.
- Risco de artefato restante: medio na cadeia externa de normalizacao
  combinatoria `C_01ef -> ordered_sum/512 -> p(p-1)R_01ef/512`.
- Explicacao alternativa: pode ser uma identidade classica de somas de
  caracteres da familia de Legendre, escrita em outra normalizacao.
- Conclusao: manter como R2 beta; nao promover a R3 sem prova das
  diagonais/bordas.

## Limitacoes

Esta nota ainda preserva status beta para a cadeia completa porque a
normalizacao combinatoria global `C_01ef -> ordered_sum/512` deve ser citada
com cuidado quando for incorporada a uma prova final de `T5_linear`.

## Proximo Passo

Auditar a normalizacao combinatoria externa da classe `01ef` como proposicao
independente e depois atacar os cancelamentos residuais Paley.

## obsidian/labs/sato_tate_vertical_cliques/teorias/classes_suporte_t5_linear_v1_beta.md

# Classes de Suporte da Expansao de `T5_linear` - Nota Beta

## Autor

Guilherme Farias Lima

## Status

Analise experimental.

## Nivel de Rigor

R1.

## Resumo

A expansao por caracteres de `T5_linear` produziu `894` monomios nao nulos nos `10` pares de um 5-conjunto. Esta nota agrupa esses monomios por classe de isomorfismo do grafo de suporte em `5` vertices.

O objetivo e transformar a expansao bruta em um mapa de classes combinatorias. Isso e necessario antes de tentar uma prova: somar 894 monomios isoladamente e opaco; somar classes de suporte pode revelar quais partes sao polinomiais e quais carregam `T5`.

## Validacao Computacional

- Arquivo: `validacoes/analise_classes_suporte_t5_linear.py`
- Resultado: `resultados/analise_classes_suporte_t5_linear.txt`
- Entrada: expansao por caracteres validada em `validacoes/validacao_expansao_caracteres_t5_linear.py`
- Metodo:
  1. canonizar cada suporte por todas as permutacoes de `S_5`;
  2. agrupar os monomios pela classe canonica;
  3. contar padroes de aresta de todos os 5-conjuntos em Paley para `p<=53`;
  4. recompor a soma total classe a classe.

## Resultado

A recomposicao por classes passou nos primos testados. Isso confirma que a expansao de `T5_linear` pode ser estudada por classes de suporte, nao apenas por monomios rotulados.

## Red Team

**Risco de overclaim:** alto. A analise ainda nao identifica simbolicamente quais classes sao polinomiais e quais geram `T5`; ela apenas cria a decomposicao correta.

**Risco de escala:** medio. As contribuicoes por classe foram medidas em primos pequenos porque a enumeracao de 5-conjuntos cresce rapidamente.

**Risco de cancelamento oculto:** medio. Classes individuais podem conter cancelamentos internos entre suportes rotulados. A proxima etapa deve agrupar tambem por complemento, numero de arestas e orbitas de `S_5`.

## Proximo Passo

1. Ajustar as contribuicoes de cada classe contra uma base polinomial e contra `p(p-1)T5/512`.
2. Identificar classes cuja contribuicao e zero ou puramente polinomial.
3. Isolar as classes restantes como candidatas a suporte do momento vertical `T5`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/consolidacao_diagnostico_setimo_por_tamanhos_v1.md

# Consolidacao do diagnostico setimo por tamanhos

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local

## Nivel de Rigor

R2 computacional local

## Resumo

Esta nota consolida os diagnosticos das orbitas de grau `7` por tamanhos
`48/24/12/8`. O objetivo e decidir se ja ha informacao suficiente para tentar
um subtotal setimo ou se primeiro e necessario explicar as orbitas
`SEM_AJUSTE_BASELINE` e os residuos modulo `p-5`.

## Resultado da Auditoria

A consolidacao passou:

- `total_orbitas=108`;
- tamanhos conferidos: `48:48`, `24:36`, `12:18`, `8:6`;
- `73/108` orbitas com baseline conservador;
- `35/108` orbitas `SEM_AJUSTE_BASELINE`;
- `78/108` orbitas falham divisibilidade por `p-5` em todos os seis primos;
- `5` vetores `SEM_AJUSTE_BASELINE` recorrentes.

Vetor recorrente dominante:

```txt
(-48, 312, -912, 2112, -600)
```

Ele aparece em `11` classes sem baseline distribuídas por todos os tamanhos:
`48`, `24`, `12` e `8`. Isso sugere uma familia faltante comum ou um
cancelamento transversal que deve ser auditado antes de qualquer subtotal de
grau `7`.

## Hipotese

Se as orbitas sem baseline dos diferentes tamanhos compartilham vetores de
treino recorrentes, entao existe uma familia faltante comum a ser investigada
antes de qualquer subtotal setimo.

## Predicao

A consolidacao deve mostrar:

- total de orbitas por tamanho;
- total com baseline e sem baseline;
- falhas de divisibilidade por `p-5`;
- vetores de treino recorrentes entre classes `SEM_AJUSTE_BASELINE`;
- recomendacao operacional para a proxima tarefa.

## Criterio de Sucesso

O teste passa se agregar exatamente `108` orbitas setimas e se os subtotais por
tamanho coincidirem com a classificacao S1-287:

```txt
48:48, 24:36, 12:18, 8:6
```

## Criterio de Fracasso

Falhar se algum CSV estiver ausente, se o total nao for `108`, ou se os
tamanhos nao coincidirem com o histograma orbital.

## Validacao Computacional

- Arquivo: `validacoes/consolidacao_diagnostico_setimo_por_tamanhos.py`
- Entrada: `resultados/diagnostico_setimas_tamanho{48,24,12,8}_c4_gamma.csv`
- Saida: `resultados/auditoria_consolidacao_diagnostico_setimo_por_tamanhos.txt`
  e `resultados/consolidacao_diagnostico_setimo_por_tamanhos.csv`
- Status: `PASSOU`.
- Resultado: vetores recorrentes sem baseline detectados; subtotal setimo deve
  aguardar auditoria desses vetores.

## Red Team

- Contraexemplo simples: vetores recorrentes podem representar apenas valores
  iguais na amostra, nao familia estrutural.
- Risco de artefato: baseline conservador pode inflar `SEM_AJUSTE_BASELINE`.
- Risco semantico: subtotal setimo nao deve ser chamado de modular ou
  hipergeometrico sem novo gate.
- Conclusao: manter `X_k` e `W_3` bloqueados.

## Proximo Passo

Auditar os vetores recorrentes `SEM_AJUSTE_BASELINE`, começando pelo vetor
dominante `(-48,312,-912,2112,-600)`, e medir residuos modulo `p-5` por vetor.

## obsidian/labs/sato_tate_vertical_cliques/teorias/consolidacao_fechamento_512_masks_v1.md

# Consolidacao do fechamento dos 512 masks

## Autor

Guilherme Farias Lima

## Status

Consolidacao tecnica de resultado R3 local.

## Nivel de Rigor

R3 para a contabilidade dos 512 masks, condicionado a cadeia de provas locais
R3 listada neste documento. Esta consolidacao nao resolve precedencia historica
nem normalizacao final de `c_3(Gamma)`.

## Resultado Consolidado

A expansao em 512 masks no dominio restrito `D` esta fechada por blocos:

```txt
S_512(p) = p^3 - 54p^2 + 866p - 3579 + 12up - 228u + 15T5.
```

com `p=a^2+b^2`, `a` impar, `b` par, `u=a^2-b^2`.

Auditoria final:

- Teoria: `teorias/mapa_complemento_512_masks_final_v1.md`
- Validacao: `validacoes/auditoria_mapa_complemento_512_final.py`
- Resultado: `resultados/auditoria_mapa_complemento_512_final.txt`
- Status: `PASSOU`
- Controles: `total_masks=512`, `total_unique=512`, `unresolved_total=0`,
  `partition_ok=True`, soma por particao igual a soma Hadamard total.

## Arvore de Dependencias

| Bloco | Masks | Formula | Dependencia principal | Status |
| --- | ---: | --- | --- | --- |
| Central `T5` | 36 | `15T5 - 42u - 84` | `prova_ST5_36_monomios_v1.md` | R3 |
| Risco 52 | 52 | `45p - 315 + 2up - 44u` | `prova_agregada_12_orbitas_risco_v1.md` | R3 |
| Triangulo com bordas | 42 | `36p - 252 + 4u(p-10)` | `prova_agregada_triangulo_bordas_v1.md` | R3 |
| L0 `(2,1)/(3,1)` | 105 | `-6p^2 + 198p - 822` | `prova_agregada_l0_21_31_v1.md` | R3 |
| `(4,1)` | 45 | `6up + 30p - 60u - 246` | `prova_agregada_41_v1.md` | R3 |
| `(3,2)` | 60 | `60p - 396 - 24u` | `prova_agregada_32_v1.md` | R3 |
| `(2,2)` | 45 | `-6p^2 + 105p - 369` | `prova_agregada_22_v1.md` | R3 |
| `(3,0)` | 20 | `36p - 156` | `prova_agregada_30_v1.md` | R3 |
| `(1,1)` | 18 | `-12p^2 + 96p - 192` | `prova_agregada_11_v1.md` | R3 |
| `(1,2)` | 18 | `30p - 138` | `prova_agregada_12_v1.md` | R3 |
| `(5,1)` | 18 | `12p - 108 - 12u` | `prova_agregada_51_v1.md` | R3 |
| `(2,0)/(4,0)` | 30 | `-12p^2 + 114p - 282` | `prova_agregada_20_40_v1.md` | R3 |
| `(1,0)/(5,0)` | 12 | `-6p^2 + 48p - 114` | `prova_agregada_10_50_v1.md` | R3 |
| Saldo v12 | 11 | `p^3 - 12p^2 + 56p - 105 - 6u` | `prova_agregada_saldo_v12_v1.md` | R3 |

Soma dos blocos:

```txt
S_512 = p^3 - 54p^2 + 866p - 3579 + 12up - 228u + 15T5.
```

## Dependencias Aritmeticas Criticas

| Dependencia | Onde entra | Arquivo R3 | Risco |
| --- | --- | --- | --- |
| `J(p)=2u` | orbitas `-4-2u`, `-12-6u`, saldo final | `prova_composicao_j_2u_v1.md` | Alto: rebaixar blocos com `u` se retratada |
| Momentos lineares `a_v` | corretivos sem `T5` e blocos com `u` | `prova_momentos_lineares_av_v1.md` | Medio |
| Bloco `15T5` | coeficiente modular principal | `prova_monomios_t5_g1_g2_v1.md`, `prova_monomios_t5_g3_v1.md` | Medio |
| Contagens elementares no dominio `D` | blocos polinomiais | varias auditorias locais | Baixo |

## Separacao Por Tipo de Termo

| Tipo | Coeficiente final | Interpretacao atual | Risco |
| --- | --- | --- | --- |
| `T5` | `15T5` | conteudo Legendre/modular interno | Medio |
| `up` | `12up` | componente quartica com fator livre em `p` | Medio |
| `u` | `-228u` | soma de componentes Jacobsthal/Jacobi e bordas | Alto para precedencia |
| Polinomial | `p^3 -54p^2 +866p -3579` | contabilidade de dominio e bordas | Baixo |

## O Que Esta Fechado

1. A particao dos 512 masks no dominio restrito `D`.
2. A soma de cada bloco por prova local ou agregada.
3. A igualdade entre soma por particao e soma Hadamard total.
4. A formula final `S_512(p)` no escopo `p == 1 mod 4`.

## O Que Ainda Nao Esta Fechado

1. **Normalizacao para `c_3(Gamma)`:** ainda precisa red team separado para
   conferir fator combinatorio, orientacao, dominio e relacao com clique count.
2. **Precedencia historica:** a literatura primaria sobre numeros ciclotomicos,
   Jacobi/Jacobsthal e Paley precisa ser auditada com OCR/transcricao.
3. **Transferencia para `c_6/W_3`:** bloqueada ate passar pelos gates de
   tautologia, normalizacao e mapeamento exato de indices `X_k`.

## Red Team Consolidado

**Contraexemplo simples:** se o dominio `D` for trocado por soma completa sem
preservar fatores `chi(f)^2`, varios blocos com borda mudam de valor. O
fechamento vale para o dominio restrito.

**Artefato de ajuste:** mitigado; o resultado final usa auditoria por particao
e provas locais, nao apenas regressao.

**Benchmark injusto:** nao aplicavel como benchmark; a metrica e identidade de
somas finitas.

**Conclusao forte demais:** proibido afirmar originalidade ou formula final de
`c_3(Gamma)` sem red team de normalizacao e precedencia.

## Proximo Passo Obrigatorio

Executar red team de normalizacao:

```txt
S_512 -> expansao de indicadores -> c_3(Gamma)
```

checando:

1. fator `1/2^9` da expansao;
2. orientacao/ordenacao dos triplos;
3. exclusao de vertices diagonais e valores `0/1`;
4. diferenca entre numero de cliques e clique number;
5. compatibilidade com validacoes exatas pequenas de `c_3/c_4`.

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

## obsidian/labs/sato_tate_vertical_cliques/teorias/contrato_indices_xk_c6_w3_v1.md

# Contrato de Indices `X_k` para `c_6/W_3`

## Autor

Guilherme Farias Lima

## Status

Gate operacional. Nao valida `W_3`.

## Nivel de Rigor

R1 metodologico.

## Objetivo

Definir o formato minimo para qualquer termo hipergeometrico futuro de
`c_6/W_3` antes de aplicar orbitas de McCarthy-Springfield.

Este contrato existe para impedir que uma lista de parametros `3F2`, uma
regressao ou um output antigo de `exploratorio_c6/` seja tratado como mapa
matematico.

## Decisao Atual

Nao ha, no estado atual, formula positiva de `c_6/W_3` admitida para mapa em
`X_k`.

Os artefatos antigos abaixo ficam explicitamente **nao admitidos** como mapa:

```txt
exploratorio_c6/c6_paley_modular_report.md
exploratorio_c6/generalizacao_ck.md
exploratorio_c6/w3_anatomy.md
exploratorio_c6/codigo/stepwise_selection_hyp.py
exploratorio_c6/codigo/test_cross_modular_regression.py
```

Motivo: eles contêm linguagem de ajuste exato, modularidade ou `3F2` antes dos
gates atuais de tautologia, normalizacao propria, contagem bruta e separacao de
features. Eles podem servir como historico de erro, nao como evidencia positiva.

## Definicao de `X_k`

Usar exatamente a definicao ja validada em `teorias/orbitas_3f2_mapa_v1_beta.md`:

```txt
X_k = {(t1,t2,t3,t4,t5) in (Z/kZ)^5 :
       t1,t2,t3 != 0,
       t4,t5 notin {t1,t2,t3},
       t1+t2+t3 != t4+t5}.
```

Cada quintuplo deve representar um termo:

```txt
3F2(t1,t2,t3; t4,t5 | 1)_{q,k}
```

com todos os expoentes reduzidos modulo `k`.

## Checklist de Admissao de Termo

Um termo futuro so entra no mapa se vier com:

```txt
id_termo:
origem_combinatoria:
expressao_bruta:
mudanca_de_variaveis:
k:
quintuplo_Xk:
verificacao_quintuplo_em_Xk:
normalizacao_multiplicativa:
casos_de_borda_removidos:
termos_polinomiais_subtraidos:
relacao_com_c4_Gamma_e:
relacao_com_K6:
status_tautologia:
status_contagem_bruta:
status_red_team:
```

Campos obrigatorios:

1. `origem_combinatoria`: deve apontar para soma em `c_4(Gamma_e)`, nao para
   regressao de `W_3`.
2. `mudanca_de_variaveis`: deve mostrar como a soma bruta vira quintuplo.
3. `quintuplo_Xk`: deve passar no predicado `X_k`.
4. `normalizacao_multiplicativa`: deve declarar o fator entre soma bruta,
   `c_4(Gamma_e)` e `K_6`.
5. `casos_de_borda_removidos`: deve listar diagonais, zeros e termos onde
   caracteres ficam triviais.
6. `status_tautologia`: deve citar detector ou prova de nao-polynomialidade.
7. `status_contagem_bruta`: deve comparar contra contagem direta pequena.

Sem esses campos, o termo permanece R0 e nao pode ser orbitado.

## Mapa Atual

```txt
termos_admitidos: 0
motivo: nenhuma formula futura de c_6/W_3 foi derivada a partir de c_4(Gamma_e)
        com mudanca de variaveis, bordas e normalizacao documentadas.
```

Este resultado negativo e intencional: a infraestrutura `X_k` esta pronta, mas
nao ha termo de `c_6/W_3` que tenha passado pelos gates.

## Controles Obrigatorios Antes de Orbitas

1. Rodar ou citar `validacoes/auditoria_incidencia_k6_fator_60.py`.
2. Rodar ou citar o detector de tautologia para qualquer serie candidata.
3. Separar a parte polinomial em `p` e os termos herdados de `u,T5`.
4. Exigir mais observacoes do que features em qualquer teste exploratorio.
5. Proibir uso de anomalia mod 7 como motivacao ativa.

## Red Team

**Hipotese avaliada:** "um candidato antigo de `W_3` pode ser enviado para
orbitas `X_k`".

**Possivel contraexemplo:** os candidatos antigos ajustam 34 features em 34
primos ou usam newforms/`3F2` como features de regressao; isso nao produz
mudanca de variaveis combinatoria.

**Risco de artefato:** alto se os quintuplos vierem de stepwise regression.

**Metrica mede o avanco real?** Nao, se a metrica for erro de regressao. Sim
apenas se houver igualdade contra contagem bruta de `c_4(Gamma_e)`.

**Explicacao alternativa:** sobreajuste por features demais.

**Conclusao:** manter mapa vazio ate surgir derivacao combinatoria.

## Criterio de Sucesso Futuro

Um primeiro termo sera aceito se:

```txt
quintuplo in X_k: PASSOU
normalizacao /60: PASSOU
contagem bruta: PASSOU
tautologia: PASSOU
red team de sobreajuste: PASSOU
```

## Criterio de Morte

Abandonar uma candidata se:

1. nao houver mudanca de variaveis para quintuplo `X_k`;
2. depender de `features >= observacoes`;
3. sobreviver em `p` nao-primo como identidade formal sem conteudo aritmetico;
4. falhar contra contagem direta pequena de `c_4(Gamma_e)` ou `K_6`.

## Validacao

- Arquivo: `validacoes/auditoria_contrato_indices_xk_c6_w3.py`
- Resultado: `resultados/auditoria_contrato_indices_xk_c6_w3.txt`
- Status esperado: `PASSOU`

## Proximo Passo

Construir uma tabela de `c_4(Gamma_e)` em mais primos, com `K_6` normalizado por
`/60`, antes de derivar qualquer residuo candidato.

## obsidian/labs/sato_tate_vertical_cliques/teorias/decomposicao_nucleos_x_par_grande_v1_beta.md

# Decomposicao por Nucleos em `x` do Par Residual Grande

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor.

## Nivel de Rigor

R1.

## Resumo

A parametrizacao `u=y/x`, `v=z/x` reduziu a soma afim do par residual grande a
15 nucleos em `x`, formados por subconjuntos de:

```txt
x, 1-x, 1-ux, 1-vx.
```

Esta validacao decompôs a soma total por nucleo. O resultado revelou uma
estrutura mais forte do que o esperado:

- 6 nucleos zeram em todos os primos testados;
- 8 nucleos possuem exatamente o mesmo vetor residual `A(p)`;
- 1 nucleo excepcional possui o vetor `-8A(p)`.

Assim, nos primos testados, o cancelamento global tem a forma:

```txt
8A(p) - 8A(p) = 0.
```

## Hipotese

Se o cancelamento do par residual grande nao ocorre por fibras `(u,v)` nem por
classes anharmonicas simples, entao ele pode ocorrer apos decompor a soma pelos
nucleos internos em `x`.

## Predicao

A soma dos 15 nucleos deve recompor o zero global, e a tabela de nucleos deve
identificar quais partes sao realmente residuais.

## Validacao Computacional

- Arquivo: `validacoes/decomposicao_nucleos_x_par_grande.py`
- Resultado: `resultados/decomposicao_nucleos_x_par_grande.txt`
- Entrada: `p=13,17,29,37`
- Status: `PASSOU_COMO_DECOMPOSICAO`

Resumo:

```txt
nucleos=15
zero_kernels=6
nonzero_kernels=9
totais_por_primo=(0, 0, 0, 0)
```

## Classes Efetivas

### Classe zero

Os seguintes nucleos zeraram em todos os primos testados:

```txt
1-ux
1-vx
1-x
1-ux*1-vx
1-x*1-ux
1-x*1-vx
```

### Classe residual comum `A(p)`

Oito nucleos deram o mesmo vetor:

```txt
A(p)=(-42, 78, -138, 198)
```

para `p=(13,17,29,37)`:

```txt
x
x*1-ux
x*1-vx
x*1-x
x*1-ux*1-vx
x*1-x*1-ux
x*1-x*1-vx
x*1-x*1-ux*1-vx
```

### Nucleo excepcional `-8A(p)`

O nucleo:

```txt
1-x*1-ux*1-vx
```

deu:

```txt
(336, -624, 1104, -1584) = -8A(p).
```

## Interpretacao

O cancelamento global do par grande nao e uma soma desorganizada de 15 nucleos.
Nas escalas testadas, ele reduz a uma identidade entre uma classe residual
comum e um nucleo excepcional:

```txt
8 * classe_residual_comum + nucleo_excepcional = 0.
```

Isso sugere que o proximo alvo formal nao deve ser a soma completa de 90
termos, mas sim:

1. provar que os 6 nucleos zero realmente zeram;
2. provar que os 8 nucleos residuais comuns sao iguais;
3. provar que o nucleo excepcional vale `-8` vezes a classe comum.

## Red Team

- Possivel artefato: a igualdade dos vetores pode valer apenas nos quatro
  primos testados.
- Controle executado: a soma por nucleos recompôs exatamente a soma global
  zero.
- Risco remanescente: ainda falta ampliar a escala e produzir uma derivacao
  simbolica das igualdades entre nucleos.

## Limitacoes

Esta nota nao prova o par residual grande. Ela identifica a decomposicao
experimental que torna a prova mais atacavel.

## Proximo Passo

Red-teamar a igualdade entre nucleos em escala maior e, em seguida, tentar
provar as tres classes efetivas por somas de Legendre em `x`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/defeito_r5_r4_razao_cruzada_v1_beta.md

# Defeito de `R5=(p-4)R4` por Classes de Razao Cruzada

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor.

## Nivel de Rigor

R2 beta.

## Resumo

A identidade afim

```txt
R5(p) = (p-4)R4(p)
```

foi refinada por uma decomposicao em classes anharmonicas de razao cruzada.
O defeito

```txt
D(u,v)=K4(u,v)(Q(u,v)-(p-4))
```

nao zera ponto a ponto, mas a validacao indica que ele zera em cada classe
anharmonica do 4-conjunto `{0,1,u,v}`.

Isso troca o alvo de prova: em vez de provar apenas uma soma global, basta
provar uma identidade por orbitas de razao cruzada.

## Definicoes

Para `u,v` distintos e fora de `{0,1}`, defina:

```txt
K4(u,v)=chi(u*v*(u-1)*(v-1)*(u-v))
```

e

```txt
Q(u,v)=sum_{w fora de {0,1,u,v}} chi(w*(w-1)*(w-u)*(w-v)).
```

Entao:

```txt
R5-(p-4)R4 = sum_{u,v} K4(u,v)(Q(u,v)-(p-4)).
```

Para o 4-conjunto `{0,1,u,v}`, considere sua classe anharmonica de razao
cruzada, isto e, a orbita gerada por:

```txt
lambda
1-lambda
1/lambda
1-1/lambda
1/(1-lambda)
lambda/(lambda-1)
```

## Hipotese Localizada

Para cada classe anharmonica `O`, a soma do defeito restrita aos pares
ordenados `(u,v)` cujo 4-conjunto `{0,1,u,v}` tem classe `O` satisfaz:

```txt
sum_{classe(u,v)=O} K4(u,v)(Q(u,v)-(p-4)) = 0.
```

Se essa identidade por classe for provada, entao `R5=(p-4)R4` segue por soma
sobre as classes.

## Validacao Computacional

- Arquivo: `validacoes/analise_defeito_r5_r4_por_razao_cruzada.py`
- Resultado: `resultados/analise_defeito_r5_r4_por_razao_cruzada.txt`
- Status: `PASSOU_COMO_ESTRUTURA_LOCALIZADA`
- Escala: primos `p == 1 mod 4`, `13 <= p <= 149`

Resultado observado:

```txt
defeito_global = 0
classes_com_defeito_nao_zero = 0
```

em todos os primos testados.

## Red Team

- `Q(u,v)` nao e constante; essa rota local simples ja foi refutada.
- O cancelamento nao ocorre ponto a ponto em `(u,v)`.
- O novo sinal positivo e mais fino que a soma global, mas ainda nao e prova.
- A classificacao por razao cruzada depende da implementacao da orbita
  anharmonica; por isso o proximo passo deve derivar a formula explicitamente.

## Limitacoes

Esta nota nao demonstra a identidade por classe. Ela apenas mostra que o
defeito parece localizar exatamente nas classes anharmonicas ate `p=149`.

Tambem nao estabelece precedencia historica; a estrutura pode estar relacionada
a somas de Selberg sobre corpos finitos, somas de Evans/Greene, ou moduli de
quarticas via razao cruzada.

## Proximo Passo

Derivar uma expressao fechada para:

```txt
D_O = sum_{classe(u,v)=O} K4(u,v)(Q(u,v)-(p-4))
```

em termos de um representante `lambda` da classe anharmonica. O primeiro alvo
formal e provar que a soma sobre as seis transformacoes anharmonicas de
`lambda` cancela.

## Refinamento Posterior

A nota `teorias/parametrizacao_classe_razao_cruzada_r5_r4_v1_beta.md`
refinou este alvo: a validacao indica que cada `lambda` fixo ja zera
separadamente, sem precisar somar a orbita anharmonica inteira.

## Referencias Relacionadas

- Ronald Evans, "A character sum for root system G_2", Proc. Amer. Math. Soc.
  114 (1992), 627-635. DOI: `10.1090/S0002-9939-1992-1073525-1`.
- Ronald Evans e William A. Root, "Conjectures for Selberg character sums",
  J. Ramanujan Math. Soc. 3 (1988), 111-128.
- Samuel J. Patterson, "Selberg Sums: A New Perspective", in *From Arithmetic
  to Zeta-Functions*, Springer, 2016. DOI: `10.1007/978-3-319-28203-9_21`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md

# Derivacao Ciclotomica de c3(Gamma) v1 beta

## Autor

Guilherme Farias Lima

## Status

Hipotese tecnica / infraestrutura de precedencia.

## Nivel de Rigor

R1.

## Resumo

Esta nota separa a parte classica de `c_3(Gamma)` que pertence a linguagem de padroes quadraticos/cyclotomic numbers da parte que, na formula validada do lab, aparece como momento vertical de Legendre `T_5`.

O objetivo nao e promover uma descoberta. O objetivo e criar uma ponte auditavel entre:

1. numeros ciclotomicos e Jacobi sums da literatura;
2. contagens de padroes de diferencas quadraticas;
3. a formula beta validada para `c_3(Gamma)` via `T_5`.

## Problema

As referencias de Carlitz, Parnami-Agrawal-Rajwade e Katre-Rajwade mostram que contagens como

```txt
A_ij = #{v in F_q : chi(v)=zeta^i, chi(v+1)=zeta^j}
```

sao classicas e equivalentes a certos Jacobi sums.

Mas `c_3(Gamma)` nao conta apenas uma condicao de dois pontos. Ele conta triangulos no subgrafo induzido por:

```txt
Gamma = {v : chi(v)=1, chi(v-1)=1}.
```

Logo, para vertices `x,y,z`, a configuracao exige:

```txt
chi(x)=chi(x-1)=1
chi(y)=chi(y-1)=1
chi(z)=chi(z-1)=1
chi(x-y)=chi(x-z)=chi(y-z)=1
```

Isso e uma configuracao de diferencas quadraticas de cinco pontos fixando `0` e `1`, nao apenas um numero ciclotomico `A_ij`.

## Hipotese Central

Se `R(t)` e o indicador de quadrado nao nulo em `F_p`, entao:

```txt
R(t) = (chi(t) + chi(t)^2)/2
```

e

```txt
6 c_3(Gamma)
 = sum_{x,y,z in F_p}
   R(x)R(x-1)R(y)R(y-1)R(z)R(z-1)
   R(x-y)R(x-z)R(y-z).
```

O fator `6` aparece porque a soma conta triangulos ordenados. Os termos `R(x-y)`, `R(x-z)`, `R(y-z)` anulam automaticamente colisões.

## Predicao

Para primos `p == 1 mod 4`, a soma de indicadores acima deve coincidir exatamente com `6 c_3(Gamma)` contado diretamente.

## Criterio de Sucesso

A validacao passa se, para todos os primos testados:

```txt
ordered_indicator_sum / 6 = c3Gamma_direto = c3Gamma_formula_T5.
```

## Criterio de Fracasso

Refutar esta formalizacao se:

- a soma ordenada nao for divisivel por `6`;
- a contagem por indicadores diferir da contagem direta;
- a diferenca persistir apos corrigir convencao de `chi(0)` e `p == 1 mod 4`.

## Validacao Computacional

- Arquivo: `validacoes/validacao_c3_gamma_ciclotomica.py`
- Resultado: `resultados/validacao_c3_gamma_ciclotomica.txt`
- Status esperado: `PASSOU`
- Limite: valida identidade de indicadores, nao prova originalidade nem executa expansao simbolica completa dos `2^9` termos.

## Analise dos 512 Monomios

Como:

```txt
R(f) = (chi(f) + chi(f)^2)/2,
```

a expansao completa contem `2^9 = 512` monomios. Para auditar esses termos sem custo excessivo, foi criada uma analise por padroes de sinais dos 9 fatores:

```txt
x, x-1, y, y-1, z, z-1, x-y, x-z, y-z.
```

Arquivo:

```txt
validacoes/analise_expansao_c3_gamma_monomios.py
```

Resultado:

```txt
resultados/analise_expansao_c3_gamma_monomios.txt
```

Status: `PASSOU`.

Resumo observado para `p = 41, 53, 61, 73`:

- todos os 512 monomios foram nao nulos;
- a soma dos 512 monomios dividida por `512` recuperou exatamente a soma ordenada de indicadores;
- o termo constante domina numericamente, como esperado;
- aparecem monomios de grau alto com assinatura `vertex=4;pair=1`, `vertex=3;pair=3` e `vertex=6;pair=3` entre os maiores termos para alguns primos;
- nenhum bloco foi ainda identificado formalmente como `T_5`.

Interpretacao R1: a expansao numerica fornece um mapa para agrupamento, mas ainda nao substitui uma derivacao simbolica. O proximo passo e comparar grupos de monomios com a parte polinomial, Gaussianos/Jacobsthal, Jacobi sums classicos e o termo `T_5`.

## Comparacao com a Formula Fechada

Uma segunda analise ajustou, para cada assinatura `(vertex_degree, pair_degree)`, uma combinacao linear das features:

```txt
p^3, p^2, p, 1, u*p, u, T5.
```

Arquivo:

```txt
validacoes/analise_grupos_monomios_vs_t5.py
```

Resultado:

```txt
resultados/analise_grupos_monomios_vs_t5.txt
```

Status: `PASSOU` em amostra finita `p = 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`.

O total dos 512 monomios ajustou exatamente:

```txt
p^3 - 54p^2 + 866p - 3579 + 12u*p - 228u + 15T5.
```

Isto coincide com:

```txt
3072 c_3(Gamma)
 = p^3 - 54p^2 + 866p - 3579 + 12u(p-19) + 15T5.
```

Na amostra finita, apenas tres assinaturas tiveram coeficiente de `T5` nao nulo:

```txt
vertex=4;pair=3: T5_coef=6
vertex=5;pair=2: T5_coef=6
vertex=6;pair=2: T5_coef=3
```

Somando os coeficientes: `6 + 6 + 3 = 15`, exatamente o coeficiente global de `T5`.

Interpretacao R1: o termo Legendre parece concentrado em grupos de monomios com muitos fatores de vertices e pares. Isso e uma pista forte para a derivacao simbolica, mas ainda nao e prova, pois o ajuste foi verificado em amostra finita.

## Validacao Direta do Bloco Candidato T5

Para reduzir o risco de que o ajuste por assinatura fosse apenas artefato de regressao, foi criada uma validacao direta do bloco candidato:

```txt
validacoes/validacao_bloco_t5_assinaturas.py
```

O script testa, em primos independentes ate `193`, se:

```txt
S_T5 := S(vertex=4;pair=3) + S(vertex=5;pair=2) + S(vertex=6;pair=2)
      = 15T5 - 42u - 84.
```

Tambem testa se o complemento dos 512 monomios fica sem `T5`:

```txt
S_complemento
 = p^3 - 54p^2 + 866p - 3495 + 12u*p - 186u.
```

Resultado:

```txt
resultados/validacao_bloco_t5_assinaturas.txt
status_global: PASSOU
```

Interpretacao R1: esta e uma evidencia experimental mais forte de que o bloco `T5` esta concentrado nessas tres assinaturas. Ainda nao e prova simbolica.

## Monomios Individuais Candidatos ao Bloco T5

Uma terceira analise ajustou cada um dos 512 monomios individualmente contra a mesma base:

```txt
p^3, p^2, p, 1, u*p, u, T5.
```

Arquivo:

```txt
validacoes/analise_monomios_individuais_vs_t5.py
```

Resultado:

```txt
resultados/analise_monomios_individuais_vs_t5.txt
```

Status: `PASSOU` na amostra finita `p = 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`.

Resultado principal:

- todos os 512 monomios ajustaram exatamente na base testada;
- exatamente 15 monomios tiveram coeficiente `T5` nao nulo;
- cada um desses 15 monomios teve coeficiente `T5=1`;
- a soma dos coeficientes e `15`, recuperando o termo global `15T5`.

Os 15 monomios candidatos sao:

```txt
x*y*y-1*z*z-1*x-y*x-z
x-1*y*y-1*z*z-1*x-y*x-z
x*x-1*y*y-1*z*z-1*x-y*x-z
x*x-1*y*z*z-1*x-y*y-z
x*x-1*y-1*z*z-1*x-y*y-z
x*x-1*y*y-1*z*z-1*x-y*y-z
x*x-1*y*y-1*z*x-z*y-z
x*x-1*y*y-1*z-1*x-z*y-z
x*x-1*y*y-1*z*z-1*x-z*y-z
x*x-1*y-1*z*x-y*x-z*y-z
x-1*y*y-1*z*x-y*x-z*y-z
x*x-1*y*z-1*x-y*x-z*y-z
x*y*y-1*z-1*x-y*x-z*y-z
x-1*y*z*z-1*x-y*x-z*y-z
x*y-1*z*z-1*x-y*x-z*y-z
```

Interpretacao R1: a prova simbolica agora pode focar nesses 15 termos, em vez de nos 512 monomios. A simetria por permutacao dos vertices `x,y,z` sugere que eles formam orbitas pequenas sob `S_3`, mas isso ainda precisa ser formalizado.

## Orbitas S3 dos 15 Monomios T5

Uma analise combinatoria agrupou os 15 monomios candidatos sob as permutacoes das variaveis `x,y,z`.

Arquivo:

```txt
validacoes/analise_orbitas_15_monomios_t5.py
```

Resultado:

```txt
resultados/analise_orbitas_15_monomios_t5.txt
```

Status: `PASSOU`.

Os 15 monomios se fecham sob `S_3` e se decompoem em 4 orbitas:

```txt
orbita_1: tamanho 3
representante: x*y*y-1*z*z-1*x-y*x-z

orbita_2: tamanho 3
representante: x-1*y*y-1*z*z-1*x-y*x-z

orbita_3: tamanho 3
representante: x*x-1*y*y-1*z*z-1*x-y*x-z

orbita_4: tamanho 6
representante: x*x-1*y-1*z*x-y*x-z*y-z
```

Interpretacao R1: a reducao de 15 termos para 4 representantes torna a prova simbolica mais tratavel. Esta analise valida apenas a simetria combinatoria dos candidatos; ainda nao prova que a soma das orbitas e `15T5 - 42u - 84`.

## Decomposicao por Orbitas e Correcao sem T5

Uma validacao posterior separou o suporte `T5` puro da correcao ciclotomica que aparece no bloco agregado das tres assinaturas.

Arquivo:

```txt
validacoes/analise_orbitas_t5_vs_formula.py
```

Resultado:

```txt
resultados/analise_orbitas_t5_vs_formula.txt
```

Status: `PASSOU`.

As 4 orbitas dos 15 monomios explicam exatamente:

```txt
orbita_1 = 3T5
orbita_2 = 3T5
orbita_3 = 3T5
orbita_4 = 6T5
```

Logo:

```txt
soma_15_monomios = 15T5.
```

Isto corrige uma expectativa inicial forte demais: os termos `-42u - 84` nao pertencem aos 15 monomios com coeficiente `T5` nao nulo. Eles aparecem nos outros 21 monomios das mesmas tres assinaturas agregadas:

```txt
correcao_sem_T5 = -42u - 84.
```

Assim, o agregado das tres assinaturas candidatas satisfaz experimentalmente:

```txt
soma_36_monomios = 15T5 - 42u - 84.
```

Interpretacao R1: a prova simbolica deve ser dividida em duas partes independentes:

1. provar que os 15 monomios em 4 orbitas produzem `15T5`;
2. provar que os 21 monomios restantes das mesmas assinaturas produzem `-42u - 84`.

Esta separacao reduz o risco de misturar termo Legendre vertical com correcao ciclotomica classica.

## Orbitas dos 21 Monomios Corretivos

Os 21 monomios corretivos sem `T5` tambem foram agrupados por `S_3`.

Arquivo:

```txt
validacoes/analise_orbitas_21_corretivos.py
```

Resultado:

```txt
resultados/analise_orbitas_21_corretivos.txt
```

Status: `PASSOU`.

Eles se fecham em 5 orbitas:

```txt
orbita_corretiva_1: tamanho 6, formula -24 - 12u
orbita_corretiva_2: tamanho 6, formula -24 - 12u
orbita_corretiva_3: tamanho 3, formula -12 - 6u
orbita_corretiva_4: tamanho 3, formula -12 - 6u
orbita_corretiva_5: tamanho 3, formula -12 - 6u
```

Portanto:

```txt
soma_21_corretivos = -84 - 42u.
```

Interpretacao R1: a parte corretiva parece completamente ciclotomica/Gaussiana, sem `T5`, e se reduz a 5 representantes de orbitas. A prova simbolica da correcao pode ser atacada por identidades quadraticas/Jacobsthal, independentemente da prova do suporte `15T5`.

## Reparametrizacao da Orbita Corretiva 3

A primeira reparametrizacao foi feita para a orbita corretiva 3:

```txt
x*x-1*y*y-1*x-y*x-z*y-z
x*x-1*z*z-1*x-y*x-z*y-z
y*y-1*z*z-1*x-y*x-z*y-z
```

Arquivo:

```txt
validacoes/validacao_reparam_orbita_corretiva_3.py
```

Resultado:

```txt
resultados/validacao_reparam_orbita_corretiva_3.txt
```

Status: `PASSOU`.

Para o representante:

```txt
S = sum_{x,y,z} chi(x(x-1)y(y-1)(x-y)(x-z)(y-z))
```

a soma completa em `z` usa:

```txt
sum_z chi((z-x)(z-y)) = -1, se x != y.
```

Mas a expansao dos indicadores contem fatores `chi(f)^2` para os fatores nao selecionados. Nesta orbita, isso tambem exclui `z=0,1`. Portanto a soma interna correta e:

```txt
sum_{z != 0,1} chi((z-x)(z-y))
  = -1 - chi(xy) - chi((x-1)(y-1)).
```

O controle ingenuo sem essas restricoes validou:

```txt
J = sum_{x,y} chi(x(x-1)y(y-1)(x-y)) = 2u
representante_ingenuo = -2u
orbita_ingenua = -6u
```

A soma monomial correta validou:

```txt
representante_restrito = -4 - 2u
orbita_corretiva_3 = -12 - 6u.
```

Interpretacao R1: esta e a primeira reducao estrutural de uma orbita corretiva. Ela mostra que o termo constante `-12` vem de bordas excluidas por `chi^2`, nao do nucleo Jacobsthal `J=2u`. A prova formal restante deve justificar `J=2u` por Jacobi/Jacobsthal e tratar os termos de borda.

## Reparametrizacao da Orbita Corretiva 4

A orbita corretiva 4 tem representante:

```txt
x*x-1*y*z*x-y*x-z*y-z
```

Arquivo:

```txt
validacoes/validacao_reparam_orbita_corretiva_4.py
```

Resultado:

```txt
resultados/validacao_reparam_orbita_corretiva_4.txt
```

Status: `PASSOU`.

Aqui a troca `y=xv` transforma a soma cubica em `z` em traco de Legendre:

```txt
sum_z chi(z(z-x)(z-xv)) = -chi(x)a_v.
```

Depois de aplicar as restricoes dos fatores `chi^2`, a soma do representante se separa em:

```txt
parte_linear_em_a_v = -2 - 2u
borda = -2
representante = -4 - 2u
orbita_corretiva_4 = -12 - 6u.
```

Interpretacao R1: embora a reparametrizacao passe por tracos de Legendre, a contribuicao e linear em `a_v` e colapsa para uma expressao ciclotomica em `u`; nao aparece `T5`. A prova formal deve explicar a identidade linear `sum_v peso(v)a_v = -2 - 2u` e a borda constante `-2`.

## Reparametrizacao da Orbita Corretiva 5

A orbita corretiva 5 tem representante:

```txt
x*x-1*y-1*z-1*x-y*x-z*y-z
```

Arquivo:

```txt
validacoes/validacao_reparam_orbita_corretiva_5.py
```

Resultado:

```txt
resultados/validacao_reparam_orbita_corretiva_5.txt
```

Status: `PASSOU`.

Com `X=x-1`, `Y=y-1`, `Z=z-1`, o representante vira:

```txt
chi((X+1) X Y Z (X-Y)(X-Z)(Y-Z)).
```

Esta e a forma transladada da orbita corretiva 4. A troca `Y=Xv` leva a mesma decomposicao:

```txt
parte_linear_em_a_v = -2 - 2u
borda = -2
representante = -4 - 2u
orbita_corretiva_5 = -12 - 6u.
```

Interpretacao R1: as orbitas corretivas 4 e 5 compartilham a mesma estrutura por translacao em torno de `0` e `1`. Ambas passam por uma soma linear em `a_v`, mas o resultado final e ciclotomico de ordem baixa, sem termo `T5`.

## Reparametrizacao da Orbita Corretiva 1

A orbita corretiva 1 tem representante:

```txt
x*x-1*y*y-1*z*x-y*x-z
```

Arquivo:

```txt
validacoes/validacao_reparam_orbita_corretiva_1.py
```

Resultado:

```txt
resultados/validacao_reparam_orbita_corretiva_1.txt
```

Status: `PASSOU`.

Com `y=xv` e `z=xt`, a soma interna em `x` fica:

```txt
sum_x chi(x(x-1)(xv-1))
  - chi((1/t)(1/t-1)(v/t-1)).
```

A soma completa e:

```txt
sum_x chi(x(x-1)(xv-1)) = -chi(v)a_{1/v}.
```

O segundo termo e a borda removida por `z-1 != 0`, isto e, `x != 1/t`.

A validacao encontrou a mesma decomposicao dos representantes das orbitas 4 e 5:

```txt
parte_linear_em_a_{1/v} = -2 - 2u
borda = -2
representante = -4 - 2u
orbita_corretiva_1 = -24 - 12u.
```

Interpretacao R1: a orbita 1, apesar de ter tamanho 6, nao introduz uma nova constante nem um termo `T5`; ela e seis copias simetricas de um representante com a mesma decomposicao linear/borda observada nas orbitas 4 e 5.

## Reparametrizacao da Orbita Corretiva 2

A orbita corretiva 2 tem representante:

```txt
x*x-1*y*y-1*z-1*x-y*x-z
```

Arquivo:

```txt
validacoes/validacao_reparam_orbita_corretiva_2.py
```

Resultado:

```txt
resultados/validacao_reparam_orbita_corretiva_2.txt
```

Status: `PASSOU`.

Ela e a companheira da orbita 1 obtida trocando o fator selecionado `z` por `z-1`. Com `y=xv` e `z=xt`, a soma interna em `x` envolve:

```txt
(x-1)(xv-1)(xt-1).
```

A validacao confirmou:

```txt
parte_cubica = -2 - 2u
borda = -2
representante = -4 - 2u
orbita_corretiva_2 = -24 - 12u.
```

Tambem confirmou:

```txt
mesma_decomposicao_da_orbita_1 = True.
```

Interpretacao R1: a orbita 2 nao e uma copia literal da orbita 1, mas e equivalente no nivel da reparametrizacao e da decomposicao `parte cubica + borda`. Com isso, as 5 orbitas corretivas ja possuem formulas-alvo reparametrizadas.

## Red Team

**Possivel contraexemplo:** colisões `x=y`, `x=z`, `y=z` poderiam contaminar a soma.

**Resposta:** `R(0)=0`, logo `R(x-y)`, `R(x-z)` e `R(y-z)` anulam colisões.

**Risco de artefato:** usar `(1+chi(t))/2` em vez de `R(t)` incluiria indevidamente zeros, especialmente `v=0,1`.

**Explicacao alternativa:** a formula `c_3(Gamma)/T_5` pode ser uma identidade classica de character sums escrita em outra linguagem. Esta nota nao resolve isso; ela apenas mostra onde a linguagem ciclotomica basica deixa de ser suficiente.

**Conclusao:** manter beta. Proximo passo e tentar expandir/algebrizar a soma para isolar quais termos reduzem a Jacobi sums/cyclotomic numbers e quais termos reorganizam como `T_5`.

## Relacao com Precedencia

- `A_ij` de Parnami-Agrawal-Rajwade e Katre-Rajwade cobre condicoes simultaneas `chi(v)` e `chi(v+1)`.
- `Gamma` e exatamente uma condicao desse tipo para um vertice.
- `c_3(Gamma)` adiciona tres condicoes entre pares de vertices, portanto sai da tabela `A_ij` simples.
- A parte potencialmente nova do lab, se houver, esta na reorganizacao dessa configuracao multivariada como momento vertical `T_5`, nao no uso de indicadores quadraticos.

## Proximos Testes

1. Reparametrizar os 4 representantes de orbitas e provar que sua soma equivale a `15T5`.
2. Provar formalmente as identidades auxiliares `J=2u`, `sum_v peso(v)a_v=-2-2u` e as somas cubicas em `v,t` por linguagem ciclotomica/Jacobsthal.
3. Provar que o complemento reduz a termos polinomiais e Gaussianos/Jacobsthal.
4. Repetir a mesma metodologia para o caso condicionado de `c_6` antes de qualquer comparacao modular.
5. Antes de `c_6/W_3`, repetir o mesmo processo para evitar classificar termo ciclotomico classico como residuo modular novo.

## Referencias

- `referencias/PRECEDENCIA_C5_T5.md`
- `referencias/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers.pdf`
- `referencias/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus.pdf`
- `referencias/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal.pdf`

## obsidian/labs/sato_tate_vertical_cliques/teorias/dupla_contagem_t5_linear_tipos_v1_beta.md

# Dupla Contagem de `T5_linear` por Tipos Induzidos - Nota Beta

## Autor

Guilherme Farias Lima

## Status

Resultado experimental/combinatorio validado.

## Nivel de Rigor

R2 beta.

## Resumo

A coordenada

```txt
T5_linear = E + 2A + 4B
```

foi encontrada na transformacao linear dos tres parametros livres de Kovacikova em Paley. Esta nota da o primeiro passo de dupla contagem: reescrever `T5_linear` como uma soma ponderada sobre todos os subconjuntos de 5 vertices de `P_p`, usando apenas o tipo induzido.

## Definicoes

Para um 5-conjunto `S` de vertices de `P_p`, defina `H=P_p[S]`.

Use:

```txt
A = numero de copias induzidas de K1,4
E = numero de copias induzidas de K1,4 com uma aresta extra entre folhas
B = numero de copias induzidas de K2,3
```

Cada um desses tipos tem assinatura de graus distinta:

| Tipo induzido | Numero de arestas | Sequencia de graus |
| --- | ---: | --- |
| `K1,4` | 4 | `(1,1,1,1,4)` |
| `K1,4+edge` | 5 | `(1,1,2,2,4)` |
| `K2,3` | 6 | `(2,2,2,3,3)` e zero triangulos |

## Formula de Dupla Contagem

Defina o peso:

```txt
w(H) = 2, se H ~= K1,4
w(H) = 1, se H ~= K1,4 com uma aresta extra
w(H) = 4, se H ~= K2,3
w(H) = 0, caso contrario
```

Entao:

```txt
T5_linear = E + 2A + 4B = sum_{|S|=5} w(P_p[S]).
```

Esta identidade e combinatoria: ela nao usa ainda a estrutura de Paley alem da classificacao dos subgrafos induzidos.

## Validacao Computacional

- Arquivo: `validacoes/validacao_dupla_contagem_t5_linear_tipos.py`
- Resultado: `resultados/validacao_dupla_contagem_t5_linear_tipos.txt`
- Entrada: primos `p == 1 mod 4` ate `53`, enumerando todos os `5`-conjuntos.
- Controle independente: compara a soma por tipos induzidos com as contagens estruturadas `A,E,B` usadas em `validacao_kovacikova_parametros_paley.py`.
- Status: `PASSOU`

## Relacao com `T5`

A validacao anterior mostrou:

```txt
T5 = 512*(T5_linear - P_T(p))/(p*(p-1))
```

onde:

```txt
P_T(p) = 13p/512 - 113p^2/1536 + 23p^3/384 - 19p^4/1536 + p^5/1536.
```

Combinando:

```txt
sum_{|S|=5} w(P_p[S]) = P_T(p) + p(p-1)T5/512.
```

## Red Team

**Risco de overclaim:** alto se esta nota for chamada de prova da formula `T5`. Ela prova apenas a primeira reparametrizacao combinatoria.

**Risco de normalizacao:** baixo para os tres tipos, porque as assinaturas de graus distinguem os tipos e a validacao enumerou `5`-conjuntos diretamente.

**Explicacao alternativa:** a combinacao pode ser uma coordenada conveniente sem ainda revelar o mecanismo aritmetico. Para virar prova, e necessario expandir `w(P_p[S])` por indicadores de arestas quadraticas e mostrar que a parte nao polinomial e exatamente `p(p-1)T5/512`.

**Conclusao:** manter R2 beta. A proxima etapa e uma derivacao por caracteres da soma ponderada.

## Proximo Passo

1. Escrever `w(H)` como funcao dos 10 indicadores de aresta do 5-conjunto.
2. Expandir esses indicadores via `(1+chi(x_i-x_j))/2`.
3. Separar os termos polinomiais de grau baixo dos termos que reorganizam como `T5`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/estrutura_par_residual_grande_wedges_arvores_v1_beta.md

# Estrutura Compacta do Par Residual Grande `00bb+00ff`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor.

## Nivel de Rigor

R1.

## Resumo

O par residual grande:

```txt
00bb + 00ff
```

que antes aparecia como 90 monomios, foi comprimido para uma forma simetrica
em 5 vertices:

```txt
K5 * (soma_brooms - 2*soma_wedges).
```

Aqui `K5` e o produto dos 10 fatores de diferencas do 5-conjunto.

## Definicoes

Em `K_5` rotulado com 5 vertices:

- `wedge`: subgrafo de 2 arestas adjacentes, grau `(0,0,1,1,2)`;
- `broom`: arvore de 4 arestas com grau `(1,1,1,2,3)`.

Existem:

```txt
30 wedges
60 brooms
```

O par residual grande, escalado por `256`, fica:

```txt
F(B)
=
K5(B)
*
(
  sum_{T broom} chi(T)
  - 2 sum_{W wedge} chi(W)
).
```

Equivalentemente:

- os 60 termos de grau 6 sao complementos dos `brooms`;
- os 30 termos de grau 8 sao complementos dos `wedges`, com coeficiente `-2`
  na escala comum de denominador `256`.

## Validacao Computacional

- Arquivo: `validacoes/estrutura_par_residual_grande_wedges_arvores.py`
- Resultado: `resultados/estrutura_par_residual_grande_wedges_arvores.txt`
- Status: `PASSOU_COMO_COMPRESSAO`
- Escala direta: `p=13,17,29,37`

Resultado:

```txt
brooms=60
wedges=30
compact_sum=0
```

para todos os primos testados.

## Red Team

- Esta nota nao prova o cancelamento.
- A escala direta foi limitada por custo, pois a soma ainda percorre
  5-conjuntos e 90 subestruturas por conjunto.
- A validacao anterior `analise_monomios_pares_residuais.py` ja conferia a
  combinacao agregada ate `p=53`; esta nota acrescenta interpretacao compacta.

## Proximo Passo

Normalizar por uma coordenada projetiva, como na prova do par pequeno. O teste
minimo e fixar dois vertices em `0,1`, parametrizar os tres restantes por
invariantes de razao cruzada e verificar se a combinacao compacta separa em
orbitas Legendre ou em uma soma degenerada simples.

## obsidian/labs/sato_tate_vertical_cliques/teorias/expansao_afim_par_grande_compacto_v1_beta.md

# Expansao Afim do Par Residual Grande Compacto

## Autor

Guilherme Farias Lima

## Status

Resultado experimental beta.

## Nivel de Rigor

R1.

## Resumo

A forma compacta do par residual grande,

```txt
F(B)=K5(B)*(sum_brooms chi(T) - 2 sum_wedges chi(W)),
```

foi normalizada em coordenadas afins fixando dois vertices em `0,1`.
Para `B=(0,1,x,y,z)`, a expressao se expande em caracteres quadraticos dos
nove fatores:

```txt
x, y, z, 1-x, 1-y, 1-z, x-y, x-z, y-z.
```

Como `p == 1 mod 4`, a aresta fixa `(0,1)` contribui `chi(-1)=1` e desaparece
da expressao.

## Hipotese

Se a compressao por brooms e wedges esta correta, entao `F(0,1,x,y,z)` deve ser
reescrita exatamente como uma soma finita de suportes de fatores lineares
afins. Essa expansao deve concordar ponto a ponto com a avaliacao direta da
forma compacta.

## Predicao

A expansao por suportes deve:

1. recuperar os `60` termos de brooms com coeficiente `+1`;
2. recuperar os `30` termos de wedges com coeficiente `-2`;
3. coincidir com a avaliacao direta para toda tripla ordenada distinta
   `(x,y,z)`;
4. preservar o cancelamento da soma afim nas escalas pequenas.

## Validacao Computacional

- Arquivo: `validacoes/expansao_afim_par_grande_compacto.py`
- Resultado: `resultados/expansao_afim_par_grande_compacto.txt`
- Entrada: `p=13,17,29,37`
- Status: `PASSOU`

Resumo da expansao:

```txt
brooms=60 wedges=30
suportes_nao_nulos=90
classes_s3=21
graus={5: 36, 6: 24, 7: 24, 8: 6}
coeficientes={-2: 30, 1: 60}
```

A validacao ponto a ponto passou:

```txt
p= 13 match=True affine_sum=0 ok=True
p= 17 match=True affine_sum=0 ok=True
p= 29 match=True affine_sum=0 ok=True
p= 37 match=True affine_sum=0 ok=True
```

## Estrutura Encontrada

A expansao ainda tem `90` termos, mas eles se organizam em `21` classes sob
permutacao das variaveis `x,y,z`. Isso reduz o proximo problema de uma lista de
monomios soltos para classes afins simetricas.

Distribuicao por grau:

- grau 5: `36` suportes;
- grau 6: `24` suportes;
- grau 7: `24` suportes;
- grau 8: `6` suportes.

## Red Team

- Possivel contraexemplo: erro de sinal vindo de fatores como `0-x`, `x-y` ou
  da aresta fixa `(0,1)`.
- Controle executado: a expansao foi comparada ponto a ponto contra a forma
  compacta original em todas as triplas ordenadas nas escalas testadas.
- Risco remanescente: a organizacao em 21 classes `S_3` ainda nao prova
  cancelamento; ela pode apenas tornar visivel uma simetria global.
- Conclusao: manter R1 beta.

## Limitacoes

Esta nota nao fornece ainda uma variavel de razao cruzada, nao reduz a soma a
uma familia univariada e nao prova `00bb+00ff=0`. O ganho e estrutural:
substitui a expressao compacta por uma expansao afim auditada.

## Proximo Passo

Agrupar as 21 classes por invariantes projetivos. O teste minimo e aplicar uma
mudanca de variaveis como:

```txt
u = y/x,  v = z/x
```

ou uma coordenada de razao cruzada derivada de `(0,1,x,y,z)`, e verificar se as
classes se separam em somas univariadas ou em blocos com cancelamento por
Legendre.

## obsidian/labs/sato_tate_vertical_cliques/teorias/expansao_caracteres_t5_linear_v1_beta.md

# Expansao por Caracteres de `T5_linear` - Nota Beta

## Autor

Guilherme Farias Lima

## Status

Resultado experimental/computacional.

## Nivel de Rigor

R2 beta.

## Resumo

A nota anterior reescreveu:

```txt
T5_linear = E + 2A + 4B
```

como soma ponderada por tipos induzidos de 5 vertices. Esta nota valida o proximo passo: o peso `w(P_p[S])` pode ser escrito como polinomio multilinear nos 10 indicadores de aresta do 5-conjunto e, depois, expandido por:

```txt
e_ij = (1 + chi(x_i-x_j))/2.
```

## Hipotese Testada

Se `T5_linear` e uma coordenada aritmetica natural, entao a soma ponderada por tipos deve admitir uma expansao por caracteres que recupere o mesmo valor e, apos subtracao do polinomio `P_T(p)`, recupere `T5`.

## Validacao Computacional

- Arquivo: `validacoes/validacao_expansao_caracteres_t5_linear.py`
- Resultado: `resultados/validacao_expansao_caracteres_t5_linear.txt`
- Entrada: todos os `2^10` padroes de arestas e todos os 5-conjuntos para `p<=53`
- Metodo:
  1. construir a funcao booleana `w` nos 10 bits de aresta;
  2. aplicar transformada de Mobius para obter o polinomio multilinear em indicadores;
  3. substituir cada indicador por `(1+chi)/2`;
  4. comparar a expansao com o peso por tipo em todos os `2^10` padroes de arestas;
  5. somar sobre 5-conjuntos de Paley e recuperar `T5` por `512*(T5_linear-P_T(p))/(p(p-1))`.

## Resultado

A validacao passou nos primos testados. Ela confirma computacionalmente que:

```txt
sum_{|S|=5} w(P_p[S])
```

tem uma expansao finita em monomios de caracteres quadraticos dos 10 pares de `S`, e que essa expansao recupera `T5` apos a subtracao polinomial ja validada.

## Red Team

**Risco de overclaim:** alto se a validacao for tratada como prova formal. Ela demonstra a expansao booleana e a substituicao por caracteres em casos finitos, mas ainda nao avalia simbolicamente as somas de caracteres.

**Risco de performance:** baixo na versao corrigida. A expansao e verificada nos `2^10` padroes de arestas, e a soma Paley usa a classificacao por tipo.

**Risco de tautologia:** medio. Como qualquer funcao booleana em 10 bits tem expansao multilinear, a parte inovadora nao e a existencia da expansao, mas a recuperacao de `T5` apos a soma e a subtracao de `P_T(p)`.

**Conclusao:** manter R2 beta. O proximo passo precisa avaliar ou agrupar os monomios de caracteres, separando quais somas sao polinomiais e quais colapsam no momento `T5`.

## Proximo Passo

1. Agrupar os monomios de caracteres por grafo de suporte nos 5 vertices.
2. Somar cada classe de suporte sobre 5-conjuntos de `F_p`.
3. Identificar quais classes geram apenas polinomios em `p` e quais geram o termo `p(p-1)T5/512`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/explicacao_elementar_e7_e8_por_padroes_v1.md

# Explicacao elementar para o fechamento e7 + e8 por padroes

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local

## Nivel de Rigor

R2 computacional local

## Resumo

A S1-299 mostrou que a soma dos graus `7+8` dos `14` fatores fecha modulo
`p-5` nos seis primos auditados. Esta nota testa uma explicacao elementar:
expressar `e_7+e_8` apenas pela contagem de padroes de sinais
`(zeros, negativos)` em cada ponto de `D_4`.

## Hipotese

Se o fechamento `grau7+grau8` e elementar, entao a contribuicao de
`e_7+e_8` deve ser explicavel por coeficientes combinatorios dos padroes
`(zeros, negativos)`, sem usar orbitas, familias baseline, `X_k` ou `W_3`.

## Predicao

Para cada primo auditado:

- agrupar pontos de `D_4` pelo par `(z,n)`, onde `z` e o numero de fatores
  nulos e `n` o numero de fatores negativos;
- calcular o coeficiente local `K_{z,n}=e_7+e_8` para qualquer vetor de sinais
  com esse padrao;
- somar `count(z,n) * K_{z,n}`;
- testar se cada padrao fecha individualmente modulo `p-5` ou se ha
  cancelamento entre padroes.

## Criterio de Sucesso

A auditoria passa se reproduzir o fechamento `e_7+e_8 == grau7+grau8` nos seis
primos e classificar o mecanismo como padrao-a-padrao ou cancelamento entre
padroes.

## Criterio de Fracasso

Falhar se a soma por padroes divergir dos totais por grau da S1-299, se algum
sanity check de `D_4` falhar, ou se uma formula for promovida sem prova.

## Validacao Computacional

- Arquivo: `validacoes/explicacao_elementar_e7_e8_por_padroes.py`
- Entrada: definicoes locais dos `14` fatores e dominio `D_4`
- Saida: `resultados/explicacao_elementar_e7_e8_por_padroes.txt` e
  `resultados/e7_e8_por_padroes.csv`
- Status: `PASSOU`.

## Resultado da Auditoria

A validacao reproduziu `e_7+e_8` nos seis primos auditados e classificou o
mecanismo:

- `e7e8_all=True`;
- `patternwise_all=False`;
- resultado: `fechamento_por_cancelamento_entre_padroes`.

Por primo:

```txt
p=13: padrao_a_padrao
p=17: padrao_a_padrao
p=29: padrao_a_padrao
p=37: cancelamento_entre_padroes
p=41: cancelamento_entre_padroes
p=53: cancelamento_entre_padroes
```

Conclusao conservadora: o fechamento de `e_7+e_8` modulo `p-5` e visivel
apenas com dados elementares de sinais `(zeros, negativos)`, sem orbitas,
baseline, `X_k` ou `W_3`. Contudo, para `p=37,41,53`, ele nao fecha padrao a
padrao; depende de cancelamento entre contagens de padroes. O proximo passo e
tentar provar a congruencia dessas contagens modulo `p-5`.

## Red Team

- Mesmo se fechar por padroes em seis primos, isso nao prova uma lei geral.
- Como o fechamento depende de cancelamento entre padroes em parte da amostra,
  a explicacao ainda e experimental.
- `X_k` e `W_3` continuam bloqueados.

## obsidian/labs/sato_tate_vertical_cliques/teorias/explicacao_soma_positiva_produto_sinais_v1.md

# Explicacao da Soma Positiva Total por Produto de Sinais

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local.

## Nivel de Rigor

R2 computacional local.

## Hipotese

O agregado sobrevivente apos o contraexemplo `p=61` nao e `e7+e8`, mas a soma de todos os graus positivos:

```txt
sum_{d>=1} e_d(s_1,...,s_14).
```

Como

```txt
sum_{d>=1} e_d = prod_i(1+s_i)-1,
```

o fechamento modulo `p-5` pode ser uma identidade elementar de sinais, nao um fenomeno modular.

## Predicao

Estratificando os pontos de `D4` por `(zeros, negativos)`:

- se `negativos > 0`, entao algum fator `1+s_i` e zero, logo a contribuicao e `-1`;
- se `negativos = 0`, entao todos os sinais nao nulos sao `+1`, e a contribuicao e `2^(14-zeros)-1`.

Essa regra deve reproduzir `all_positive_res=0` em `p=61,73,89`.

## Criterio de Sucesso

A validacao passa se a soma estratificada por essa regra reproduzir residuo zero modulo `p-5` em `p=61,73,89`.

## Criterio de Fracasso

A hipotese falha se a decomposicao por produto global nao reproduzir `all_positive_res=0` nos CSVs ja auditados.

## Validacao Computacional

- Arquivo: `validacoes/explicacao_soma_positiva_produto_sinais.py`
- Saida: `resultados/explicacao_soma_positiva_produto_sinais.txt`
- CSV: `resultados/explicacao_soma_positiva_produto_sinais.csv`

## Resultado

```txt
p=61: total=-10923024, total_res=0
p=73: total=-23319240, total_res=0
p=89: total=-53421480, total_res=0
```

Em todos os tres primos auditados, todos os padroes observados tinham:

```txt
zeros = 0
negativos > 0
```

Como o dominio `D4` remove `0`, `1` e diagonais, os 14 fatores nao zeram. Como ainda nao ha tuplas com todos os 14 sinais positivos nesses primos, cada ponto contribui:

```txt
prod_i(1+s_i)-1 = -1.
```

Logo:

```txt
sum_{d>=1} e_d = -|D4| = -(p-2)(p-3)(p-4)(p-5),
```

e o fechamento modulo `p-5` e tautologico nesses primos.

Conclusao: a soma positiva total nao e um novo sinal modular em `p=61,73,89`; e uma identidade elementar de dominio enquanto `c4(Gamma_e)=0`.

## Red Team

**Risco de artefato:** a etapa usa CSVs de padroes ja auditados; nao reenumera `D4`.

**Risco semantico:** explicar `sum_{d>=1} e_d` por produto de sinais pode ser tautologico. Isso e aceitavel aqui: o objetivo e justamente separar identidade elementar de qualquer claim modular.

**Conclusao permitida:** a soma positiva total e explicada pela avaliacao global `prod_i(1+s_i)-1` nos primos testados.

**Conclusao proibida:** promover formula modular, `X_k`, `W_3` ou originalidade.

## Proximo Passo

Testar a primeira escala com tuplas all-positive (`c4(Gamma_e)>0`, registrada anteriormente em `p=97`) por formula de incidencia/contagem existente, antes de qualquer nova interpretacao modular.

## obsidian/labs/sato_tate_vertical_cliques/teorias/fatores_finos_R_ge7_c4_gamma_v1.md

# Fatores finos do residuo R_ge7

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local

## Nivel de Rigor

R2 computacional local

## Resumo

Esta nota registra a auditoria de fatores finos do residuo
`R_ge7 = M4 - P6`, obtido apos remover o bloco sextico total `B6`.
O objetivo e testar se o salto de normalizacao observado em S1-284
(`gcd=96`) vem de um fator de borda simples antes de iniciar qualquer
classificacao de grau `7` ou comparacao com `X_k`/`W_3`.

## Resultado da Auditoria

A auditoria passou como gate computacional local:

- `gcd_global(R_ge7)=96`;
- no range de borda `0..14`, o unico fator linear universal encontrado foi
  `p-5`;
- no range amplo `[-20,80]`, tambem aparecem `p-33`, `p-49` e `p-77`, mas
  estes devem ser tratados como aliases frageis de seis pontos ate ampliacao
  de amostra;
- nenhum par `(p-a)(p-b)` dividiu todos os residuos no range `[-20,80]`;
- apos dividir por `p-5`, o gcd remanescente cai para `8`.

Conclusao operacional: reparametrizar `R_ge7/(p-5)` antes de classificar grau
`7`. Este resultado nao valida `X_k` nem `W_3`.

## Hipotese

Se `R_ge7` ainda contem somente uma obstrucao de borda simples, entao os
valores nao nulos devem compartilhar, alem do gcd global, algum fator
linear `p-a`, algum par `(p-a)(p-b)` ou uma potencia universal pequena.

## Predicao

Ao executar a auditoria sobre `resultados/bloco_sextico_total_c4_gamma.csv`,
espera-se separar:

- a divisibilidade global por potencias pequenas;
- os gcds por sinal;
- fatores `p-a` e pares `(p-a)(p-b)` que dividem todos os residuos nao
  nulos;
- possiveis fatores que so aparecem por causa da amostra curta.

## Criterio de Sucesso

A auditoria passa se:

1. reproduzir o gcd global de `R_ge7`;
2. listar fatores candidatos e explicitamente declarar quando nenhum fator
   universal sobrevive;
3. salvar a tabela normalizada para reproducao.

## Criterio de Morte da Hipotese

Abandonar a hipotese de fator de borda simples se nenhum `p-a` ou
`(p-a)(p-b)` dividir todos os residuos nao nulos e se os gcds por sinal nao
forem estaveis para explicar a anomalia.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_fatores_finos_R_ge7.py`
- Entrada: `resultados/bloco_sextico_total_c4_gamma.csv`
- Saida: `resultados/auditoria_fatores_finos_R_ge7.txt` e
  `resultados/fatores_finos_R_ge7.csv`
- Resultado: `PASSOU`
- Status: fator `p-5` detectado; pares universais ausentes

## Red Team

- Contraexemplo simples: amostra de apenas seis primos pode criar fatores
  acidentais.
- Risco de artefato: alto para fatores condicionais por sinal; medio para
  gcd global.
- Explicacao alternativa: o `gcd=96` pode ser apenas normalizacao
  combinatoria da expansao apos remover `B6`, nao estrutura modular nova.
- Conclusao: nao promover `X_k` ou `W_3` com esta auditoria; usar apenas como
  gate para decidir se a proxima tarefa deve classificar grau `7`.

## Limitacoes

A auditoria usa os seis primos ja presentes na tabela sextica. Ela nao prova
ausencia de fatores assintoticos e nao substitui uma derivacao simbolica.

## Proximo Passo

Reparametrizar `R_ge7/(p-5)`, testar se a divisao corresponde a uma borda
combinatoria do prefixo ou a uma componente residual genuina, e so depois
decidir se a proxima etapa deve classificar as orbitas de grau `7`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/fatores_residuo_ge3_c4_gamma_v1.md

# Fatores Simples do Residuo `R_ge3` de `c_4(Gamma_e)`

## Autor

Guilherme Farias Lima

## Status

Diagnostico local de divisibilidade.

## Nivel de Rigor

R1/R2 computacional local.

## Objetivo

Testar fatores simples do residuo:

```txt
R_ge3(p)=M4(p)-(C0+L_total+B2),
```

onde:

```txt
M4=24*2^14*c_4(Gamma_e),
P2=C0+L_total+B2=(p-4)(p-5)(p^2-65p+276).
```

Esta nota nao usa `W_3`, `3F2`, newforms, regressao, LLL ou orbitas `X_k`.

## Hipotese

Se o residuo de graus `>=3` ainda contem uma camada de borda comum, entao
`R_ge3` deve ser divisivel por algum fator simples em todas as linhas da tabela
S1-245, por exemplo:

```txt
p-a,  a in {1,2,3,4,5},
(p-a)(p-b),
pequenas potencias de 2 ou 3.
```

## Predicao

A auditoria deve separar fatores que passam em todas as 38 linhas daqueles que
falham. Fatores que falham nao devem ser usados como normalizacao futura.

## Criterio de Sucesso

O teste e informativo se:

1. lista todos os fatores testados;
2. informa quantas linhas passam;
3. salva contraexemplos minimos para fatores que falham;
4. identifica o maior fator universal encontrado, se houver.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_fatores_residuo_ge3_c4_gamma.py`
- Resultado: `resultados/auditoria_fatores_residuo_ge3_c4_gamma.txt`
- CSV: `resultados/fatores_residuo_ge3_c4_gamma.csv`
- Status esperado: `PASSOU` se a auditoria executar e classificar os fatores.

## Red Team

**Possivel contraexemplo:** zeros iniciais podem fazer fatores parecerem
universais se o teste nao tratar `R_ge3=0` com cuidado.

**Risco de artefato:** medio; por isso a auditoria reporta tambem fatores em
linhas nao nulas de `R_ge3`.

**Metrica mede o avanco real?** Parcial. Divisibilidade nao prova estrutura
modular, mas evita normalizacoes falsas.

**Explicacao alternativa:** ausencia de fator simples pode significar apenas
mistura de graus `>=3`, nao ausencia de estrutura.

**Conclusao:** usar os fatores sobreviventes como guia para escolher entre
classificar grau 3 diretamente ou primeiro separar novo bloco polinomial.

## Limitacoes

1. Nao deriva grau 3.
2. Nao identifica formulas de `R_ge3`.
3. Nao valida `W_3`.
4. Nao prova originalidade ou modularidade.

## Proximo Passo

Se nao houver fator universal forte, iniciar classificacao cubica por
incidencia. Se houver fator universal, normalizar `R_ge3` por esse fator e
repetir o diagnostico.

## obsidian/labs/sato_tate_vertical_cliques/teorias/fatores_residuo_ge4_c4_gamma_v1.md

# Fatores Simples do Residuo `R_ge4`

## Autor

Guilherme Farias Lima

## Status

Diagnostico computacional local.

## Nivel de Rigor

R1/R2 computacional local.

## Objetivo

Testar se o residuo:

```txt
R_ge4 = M4 - (C0+L_total+B2+B3)
```

tem algum fator simples de borda antes de expandir os `binom(14,4)=1001`
termos quarticos.

Esta nota nao usa `X_k`, `W_3`, regressao, `3F2` ou formas modulares.

## Hipotese

Se o fechamento do grau 3 removeu a parte polinomial dominante, entao poderia
aparecer algum fator de borda universal, como:

```txt
p-a
```

ou pares:

```txt
(p-a)(p-b).
```

## Predicao

A auditoria deve classificar quais fatores passam em todas as linhas nao nulas
de `R_ge4`.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_fatores_residuo_ge4_c4_gamma.py`
- Resultado: `resultados/auditoria_fatores_residuo_ge4_c4_gamma.txt`
- CSV: `resultados/fatores_residuo_ge4_c4_gamma.csv`
- Status esperado: `PASSOU` como diagnostico

## Red Team

**Possivel contraexemplo:** zeros iniciais de `R_ge4` podem mascarar fator falso.

**Controle:** a auditoria separa linhas totais e linhas com residuo nao nulo.

**Risco de artefato:** medio. O teste so ve divisibilidade, nao deriva o grau 4.

**Conclusao permitida:** se nenhum fator de borda passa, nao usar normalizacao
por `(p-a)` ou `(p-a)(p-b)` antes da classificacao quartica.

## Limitacoes

1. Nao deriva termos quarticos.
2. Nao prova ausencia de estrutura.
3. Nao valida `X_k` nem `W_3`.

## Proximo Passo

Classificar termos quarticos por incidencia ou ampliar a tabela bruta se a
normalizacao fina exigir mais primos.

## obsidian/labs/sato_tate_vertical_cliques/teorias/fatores_residuo_ge5_c4_gamma_v1.md

# Fatores simples do residuo `R_ge5`

## Autor

Guilherme Farias Lima

## Status

Diagnostico computacional.

## Nivel de Rigor

R1/R2 computacional local.

## Resumo

Esta nota testa se o residuo

```txt
R_ge5 = M4 - (C0 + L_total + B2 + B3 + B4)
```

tem fator simples universal antes da classificacao dos termos de grau 5.

## Hipotese

Se a remocao dos graus `0..4` revelou uma borda estrutural, entao algum fator
`p-a`, par `(p-a)(p-b)` ou normalizacao constante deve dividir todas as linhas
nao nulas de `R_ge5`.

## Predicao

A auditoria deve separar:

- gcd global dos residuos nao nulos;
- gcd por sinal;
- gcd por `c4=0` e `c4!=0`;
- fatores `p-a`, pares e potencias de `2`/`3` que passam ou falham.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_fatores_residuo_ge5_c4_gamma.py`
- Comando: `python validacoes/auditoria_fatores_residuo_ge5_c4_gamma.py`
- Resultado: `resultados/auditoria_fatores_residuo_ge5_c4_gamma.txt`
- CSV: `resultados/fatores_residuo_ge5_c4_gamma.csv`
- Status: `PASSOU`.
- Resultado: gcd global, por sinal e por `c4=0/naozero` igual a `24`; nenhum
  fator `p-a` ou par `(p-a)(p-b)` passa em todas as linhas nao nulas.

## Red Team

- Contraexemplo simples: fator aceito por causa de linhas de residuo zero, mas
  falhando em linhas nao nulas.
- Risco de artefato: interpretar gcd de subgrupo como fator universal.
- Explicacao alternativa: divisibilidade por constante pode vir da escala
  `24*2^14`, nao de estrutura aritmetica.
- Conclusao: se nao houver fator universal, classificar grau 5 por orbitas.

## Limitacoes

Divisibilidade nao deriva formulas de grau 5 e nao valida `X_k` ou `W_3`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/fatores_residuo_ge6_c4_gamma_v1.md

# Fatores finos do residuo `R_ge6`

## Autor

Guilherme Farias Lima

## Status

Diagnostico computacional.

## Nivel de Rigor

R1/R2 computacional local.

## Resumo

Esta nota testa se o residuo

```txt
R_ge6 = M4 - (C0 + L_total + B2 + B3 + B4 + B5)
```

tem fatores universais ou fatores por estrato depois da remocao do prefixo
quintico. O teste e propositalmente negativo: ele deve impedir que um fator
aparente, visto em poucas linhas, seja promovido a estrutura de `c_6` ou `W_3`.

## Hipotese

Se `R_ge6` contem apenas uma borda simples remanescente, entao algum fator
`p-a`, par `(p-a)(p-b)` ou normalizacao constante deve dividir todas as linhas
nao nulas, globalmente ou em um estrato robusto.

## Predicao

A auditoria deve separar:

- gcd global dos residuos nao nulos;
- gcd por sinal;
- gcd por `c4=0` e `c4!=0`;
- fatores `p-a`, pares e potencias de `2`/`3` que passam ou falham;
- fatores aparentes em estratos pequenos.

## Criterio de Sucesso

O diagnostico passa se salvar a tabela de fatores e identificar quais
divisibilidades sao globais, quais sao estratificadas e quais sao fracas por
baixo numero de linhas nao nulas.

## Criterio de Morte da Hipotese

Abandonar a hipotese de fator de borda simples se nenhum fator `p-a` ou par
`(p-a)(p-b)` sobreviver em todas as linhas nao nulas de um estrato com pelo
menos cinco amostras.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_fatores_residuo_ge6_c4_gamma.py`
- Comando: `python validacoes/auditoria_fatores_residuo_ge6_c4_gamma.py`
- Resultado: `resultados/auditoria_fatores_residuo_ge6_c4_gamma.txt`
- CSV: `resultados/fatores_residuo_ge6_c4_gamma.csv`
- Status: `PASSOU`.
- Resultado: gcd global, por sinal e por `c4=0/naozero` igual a `24`,
  exceto o subestrato pequeno `c4=0` e negativo, com gcd `72`. Nenhum fator
  de borda `p-a` ou par `(p-a)(p-b)` passou em todas as linhas nao nulas de
  estratos robustos. A divisibilidade global maxima detectada foi `24`; `48`
  falhou em `p=17`.

## Red Team

- Contraexemplo simples: fator que passa apenas porque o estrato tem uma ou duas
  linhas nao nulas.
- Risco de artefato: interpretar a divisibilidade por `24` como estrutura nova,
  quando ela pode vir da normalizacao da expansao.
- Explicacao alternativa: `R_ge6` mistura cancelamentos de inclusao-exclusao que
  aparecem mesmo quando `c4=0`.
- Conclusao provisoria: nao promover `X_k` nem `W_3`; usar o diagnostico apenas
  para decidir se a proxima tarefa deve classificar termos sexticos.

## Evidencia Formal

- Demonstracao: nao.
- Contraexemplos conhecidos: `p-4` falha em `p=17`; `p-5` falha em `p=61`
  globalmente e em `p=97` no estrato `c4!=0`; `48` falha em `p=17`.
- Escopo onde a afirmacao vale: tabela local de 38 primos em
  `resultados/prefixo_quintico_c4_gamma.csv`.

## Limitacoes

Este teste nao deriva os termos de grau `6`, nao prova formula fechada para
`R_ge6`, nao valida `X_k` e nao valida `W_3`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/gates_c6_w3_v1.md

# Gates Operacionais para `c_6/W_3`

## Autor

Guilherme Farias Lima

## Status

Checklist operacional bloqueante.

## Nivel de Rigor

R1 metodologico.

## Objetivo

Impedir que `c_6/W_3` avance por regressao, LLL, orbitas ou narrativa modular
antes de passar por controles minimos.

## Decisao Atual

`c_6/W_3` continua bloqueado para claims positivos.

Permitido:

```txt
preparar indices;
auditar dados;
rodar detector de tautologia;
definir normalizacao;
contar casos pequenos diretamente;
registrar resultados R0/R1.
```

Proibido:

```txt
declarar W_3 confirmado;
usar formula modular/newform como evidencia positiva;
usar anomalia mod 7 como motivacao ativa;
promover regressao/LLL como formula;
editar README/compilado com claims de c_6.
```

## Gate 0: Estado da Frente

Antes de qualquer experimento:

1. `S_512 -> c_3(Gamma) -> K_5` deve estar normalizado localmente.
2. Precedencia deve estar consolidada como conservadora.
3. Anomalia mod 7 nao deve estar ativa como motivacao.

Estado atual:

```txt
normalizacao v2: PASSOU
precedencia conservadora: PASSOU
anomalia mod 7: abandonada como motivacao ativa
```

## Gate 1: Tautologia

Antes de regressao, LLL ou busca orbital:

```txt
node validacoes/detector_tautologia_polinomial.js
```

Obrigatorio:

1. auto-teste do detector deve passar;
2. qualquer candidato polinomial puro em `p` deve ser excluido;
3. candidatos devem ser testados em `p` nao-primo quando isso fizer sentido.

Estado atual:

```txt
resultados/detector_tautologia_w3.txt: PASSOU
u,T5,I1,I2,I3: aritmeticos reais
0 campos tautologicos no dataset W3 auditado
```

Limite: isso nao valida `W_3`; apenas descarta a classe de erro do `c_7`.

## Gate 2: Indices `X_k`

Qualquer termo hipergeometrico interno deve ser mapeado explicitamente para os
indices `X_k` antes de aplicar compressao por orbitas.

Obrigatorio registrar:

```txt
termo bruto;
mudanca de variaveis;
indice X_k correspondente;
simetrias usadas;
fator de normalizacao;
casos de borda removidos;
```

Sem esse mapa, orbitas `3F2` sao apenas infraestrutura, nao evidencia.

## Gate 3: Normalizacao Propria

Nao reutilizar normalizacao de `K_5`.

Para `K_6(P_p)`, a incidencia esperada deve ser provada novamente:

```txt
K_6(P_p) = |E(P_p)| * c_4(Gamma_e) / binom(6,2)
         = p(p-1)c_4(Gamma_e)/60
```

se `Gamma_e` for a vizinhanca comum de uma aresta e `c_4` contar 4-cliques nao
orientadas na estrutura ancorada.

Esse fator precisa de prova e auditoria propria antes de comparar com qualquer
residuo `W_3`.

## Gate 4: Contagem Bruta Independente

Antes de interpretar `W_3`:

1. contar diretamente `K_6(P_p)` ou `c_4(Gamma_e)` em primos pequenos;
2. imprimir entrada, saida esperada, saida obtida e `PASSOU/FALHOU`;
3. comparar com a normalizacao proposta;
4. manter a escala pequena se a contagem for cara, mas separar custo de
   conclusao.

## Gate 5: Baselines Aritmeticos

Antes de comparar com formas nao-CM ou newforms:

1. regredir contra base CM/herdada:

```txt
1, p, p^2, u, u^2, alpha(p)
```

onde `alpha(p)` e o coeficiente da forma CM `16.3.c.a`;

2. remover termos ja explicados por `p,u,T5` quando o alvo herdar informacao de
`c_5`;
3. usar treino/teste ou LOOCV com mais observacoes que features.

Regra operacional:

```txt
features >= observacoes  =>  sobreajuste presumido, R0.
```

## Gate 6: Criterio de Promocao

`c_6/W_3` so pode sair de R1 se houver pelo menos:

```txt
documento teorico beta;
validacao computacional;
resultado salvo;
contagem bruta independente;
detector de tautologia PASSOU;
normalizacao propria;
red team contra sobreajuste;
limite declarado.
```

R3 exige uma das formas de reprodutibilidade do protocolo:

```txt
2+ escalas,
3+ configuracoes,
metodo alternativo,
ou 5+ pontos de dados com teste fora da amostra real.
```

## Proximo Passo Desbloqueado

O proximo passo permitido e:

```txt
provar/auditar a incidencia K_6(P_p)=p(p-1)c_4(Gamma_e)/60
```

ou, se for mais barato:

```txt
contar diretamente c_4(Gamma_e) e K_6(P_p) para primos pequenos e verificar o fator /60.
```

Isso ainda nao testa `W_3`; apenas fixa a normalizacao combinatoria.

## Validacao

- Arquivo: `validacoes/auditoria_gates_c6_w3.py`
- Resultado: `resultados/auditoria_gates_c6_w3.txt`
- Status esperado: `PASSOU`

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

## obsidian/labs/sato_tate_vertical_cliques/teorias/identidade_linear_tipos_residuais_paley_v1_beta.md

# Identidades Lineares de Tipos para os Residuais de `T5_linear` - Nota Beta

## Autor

Guilherme Farias Lima

## Status

Resultado experimental exato.

## Nivel de Rigor

R1.

## Resumo

Os pares residuais da expansao de `T5_linear`:

```txt
00b7 + 03ff
00bb + 00ff
```

nao cancelam como funcoes booleanas universais, mas cancelam sobre a distribuicao de 5-conjuntos de Paley. Esta nota reescreve esse fenomeno como identidades lineares entre contagens induzidas de tipos nao rotulados de grafos em 5 vertices.

## Hipotese Testada

Se o cancelamento residual e aritmetico-Paley, entao a funcao residual, que e constante em cada tipo nao rotulado, deve gerar uma combinacao linear de contagens induzidas de tipos de 5 vertices que soma zero para `P_p`.

## Validacao Computacional

- Arquivo: `validacoes/identidade_linear_tipos_residuais_paley.py`
- Resultado: `resultados/identidade_linear_tipos_residuais_paley.txt`
- Entrada: tipos canonicos de 5 vertices e primos `13,17,29,37,41,53,61,73,89`
- Status: `PASSOU`

## Resultado

A validacao extraiu duas tabelas de coeficientes por tipo canonico:

```txt
L_00b7_03ff: 27 tipos com coeficiente nao nulo
L_00bb_00ff: 23 tipos com coeficiente nao nulo
```

As duas combinacoes lineares somaram zero para:

```txt
p=13,17,29,37,41,53,61,73,89
```

Isso reduz a busca por simetria a um problema mais concreto:

```txt
provar duas identidades lineares entre contagens induzidas de tipos de 5 vertices em Paley.
```

## Red Team

**Risco de overclaim:** medio. A identidade passou em varios primos, mas ainda nao foi derivada formalmente.

**Risco de explicacao incompleta:** medio. A identidade pode ser consequencia de propriedades gerais de grafos fortemente regulares, de auto-complementaridade de Paley, ou de uma relacao ciclotomica especifica.

**Conclusao:** manter R1. Usar a tabela de coeficientes como alvo para derivacao.

## Proximo Passo

1. Testar se as duas identidades lineares valem em qualquer grafo fortemente regular com parametros de Paley pequenos, quando houver exemplos disponiveis.
2. Comparar as identidades com as equacoes de Kovacikova para subgrafos induzidos de ordem 5 em SRG.
3. Se elas forem especificas de Paley, derivar por character sums/cyclotomic numbers.

## obsidian/labs/sato_tate_vertical_cliques/teorias/irregularidade_gamma_kovacikova_v1_beta.md

# Irregularidade de Gamma versus Coordenadas de Kovacikova - Nota Beta

## Autor

Guilherme Farias Lima

## Status

Inconclusivo.

## Nivel de Rigor

R1.

## Resumo

Depois que o red team refutou a rota direta "`Gamma=N(0) cap N(1)` e fortemente regular", a proxima pergunta natural era se a falha de regularidade forte podia ser medida por invariantes simples e explicada pelos mesmos termos aritmeticos `p,u,T5`, ou pela direcao transversal dos parametros livres de Kovacikova.

Esta nota registra o primeiro teste. Foram medidos:

```txt
variancia numeradora dos graus internos de Gamma
variancia numeradora de vizinhos comuns em pares adjacentes de Gamma
variancia numeradora de vizinhos comuns em pares nao-adjacentes de Gamma
suporte das tres distribuicoes acima
coordenada transversal K14 + 6*K14_plus_edge - 2*K23
```

Nenhuma dessas metricas fechou exatamente na base `p,u,T5` fora da amostra.

## Hipotese Testada

Se a obstrucao que faz `Gamma` nao ser SRG for a mesma informacao aritmetica capturada por `u` e `T5`, entao uma metrica simples de irregularidade de `Gamma` deve ajustar exatamente em uma base pequena:

```txt
1, p, p^2, p^3, p^4, p^5,
u, p*u, p^2*u,
T5, p*T5, p^2*T5.
```

Tambem foi testada a coordenada transversal:

```txt
transversal_K = K14 + 6*K14_plus_edge - 2*K23.
```

Ela e transversal ao plano de combinacoes lineares que ja separou `u` e `T5`.

## Validacao Computacional

- Arquivo: `validacoes/validacao_irregularidade_gamma_vs_kovacikova.py`
- Resultado: `resultados/validacao_irregularidade_gamma_vs_kovacikova.txt`
- Entrada: 23 primos `p == 1 mod 4`, de `13` a `241`
- Metodo: contagem direta de `Gamma`, graus internos, vizinhos comuns e parametros induzidos de Kovacikova; ajuste racional treinado nos 12 primeiros primos e validado nos 11 restantes.
- Status: `INCONCLUSIVO`

## Resultado

Todas as metricas testadas falharam no teste fora da amostra:

```txt
degree_var_numer: falhou
edge_common_var_numer: falhou
nonedge_common_var_numer: falhou
degree_support: falhou
edge_common_support: falhou
nonedge_common_support: falhou
transversal_K: falhou
```

Portanto, a falha de regularidade forte de `Gamma` nao foi explicada por esta primeira bateria de metricas simples.

## Red Team

**Contraexemplo simples:** ja em `p=37`, `Gamma` nao e regular, mas a variancia de graus nao fecha na base aritmetica testada.

**Risco de artefato:** baixo para a conclusao negativa local. As metricas sao contagens inteiras diretas. O risco principal e a escolha da metrica, nao a implementacao.

**Explicacao alternativa:** a obstrucao de `Gamma` pode nao ser uma estatistica agregada simples. Pode estar em uma distribuicao completa, em uma soma ponderada por caracteres, ou em uma coordenada de associacao ainda nao identificada.

**Conclusao:** nao promover a rota "irregularidade simples de Gamma explica `u/T5`". Manter a busca por uma metrica canonicamente derivada.

## Limitacoes

1. O teste usa apenas agregados grosseiros; distribuicoes completas nao foram comparadas por transformadas.
2. A coordenada transversal `K14+6E-2B` pode conter parte polinomial de grau maior ou outro invariante nao incluido na base.
3. O teste nao prova que `Gamma` nao tem uma estatistica aritmetica explicativa; apenas refuta esta bateria simples.

## Proximo Passo

1. Comparar as distribuicoes completas de graus/vizinhos comuns por transformada de momentos, nao apenas variancias.
2. Testar uma base ampliada que inclua a direcao transversal residual como variavel independente, em vez de tentar explicá-la por `p,u,T5`.
3. Procurar dupla contagem para `T5_linear = E + 2A + 4B`, pois essa rota sobreviveu melhor que a rota de irregularidade agregada de `Gamma`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/kernel_quartico_legendre_v1_beta.md

# Kernel Quartico como Soma de Legendre

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor.

## Nivel de Rigor

R2 beta.

## Resumo

O kernel quartico obtido na reducao com `lambda` fixo foi identificado como
uma soma de Legendre com quatro raizes lineares em `u`, mais um ponto excluido
explícito. Isso transforma a prova restante em avaliar uma familia de curvas
quarticas/Legendre parametrizada por `(lambda,w)`.

## Definicoes

Da reducao anterior:

```txt
A(u)=lambda+(1-lambda)u
```

e o kernel em `u,w` e:

```txt
chi(lambda(1-lambda)w(w-1)u(u-1)(w-u)(wA(u)-u)).
```

O ponto:

```txt
u0 = -lambda/(1-lambda)
```

deve ser excluido porque `A(u0)=0`.

## Raiz Movel

Escreva:

```txt
wA(u)-u = beta*u + delta
```

com:

```txt
beta = w(1-lambda)-1
delta = w*lambda.
```

Se `beta != 0`, a quarta raiz e:

```txt
r = -delta/beta = -w*lambda/(w(1-lambda)-1).
```

Assim, a parte interna do kernel e uma soma de quatro raizes:

```txt
sum_{u != u0} chi(beta*u(u-1)(w-u)(u-r)).
```

Equivalente:

```txt
sum_u chi(beta*u(u-1)(w-u)(u-r)) - E(lambda,w),
```

onde o termo excluido simplifica para:

```txt
E(lambda,w)=chi(w(1-lambda)+lambda).
```

para `p == 1 mod 4`.

## Caso Cubico

Quando:

```txt
beta=0
```

isto e:

```txt
w = 1/(1-lambda),
```

o fator `wA(u)-u` fica constante e a soma vira cubica:

```txt
sum_{u != u0} chi(delta*u(u-1)(w-u)).
```

Esse caso precisa ser tratado separadamente na prova.

## Validacao Computacional

- Arquivo: `validacoes/analise_kernel_quartico_legendre.py`
- Resultado: `resultados/analise_kernel_quartico_legendre.txt`
- Status: `PASSOU`
- Escala: todos `lambda != 0,1` e `w in F_p` para primos `p == 1 mod 4`, `13 <= p <= 113`

A validacao confere:

1. a coincidencia entre o kernel direto e a forma com raiz movel `r`;
2. o caso cubico `beta=0`;
3. a identidade global ja esperada apos somar em `w`;
4. a necessidade do ponto excluido `A(u)=0`.

Controle adicional conferiu que:

```txt
E(lambda,w)=chi(w(1-lambda)+lambda).
```

## Red Team

- O termo excluido e frequentemente nao nulo; ignorá-lo muda a identidade.
- O caso cubico aparece uma vez para cada `lambda`; nao pode ser absorvido
  sem justificativa.
- A forma Legendre ainda nao e uma prova de `R5=(p-4)R4`; ela apenas identifica
  a geometria da soma restante.

## Proximo Passo

Mapear a soma quartica completa:

```txt
sum_u chi(u(u-1)(w-u)(u-r))
```

para o traco de uma curva Legendre com parametro de razao cruzada das quatro
raizes `{0,1,w,r}`. Depois, somar em `w` incluindo a correcao linear
`E(lambda,w)` e o caso cubico.

## Refinamento Posterior

A nota `teorias/parametro_legendre_kernel_quartico_v1_beta.md` executou esse
mapeamento. O parametro Legendre e `lambda/(lambda-1)` e a mudanca de variavel
exige subtrair um ponto omitido; uma formula sem esse ponto foi refutada pela
validacao.

## obsidian/labs/sato_tate_vertical_cliques/teorias/normalizacao_afim_par_grande_compacto_v1_beta.md

# Normalizacao Afim do Par Residual Grande Compacto

## Autor

Guilherme Farias Lima

## Status

Resultado experimental beta.

## Nivel de Rigor

R1.

## Resumo

A forma compacta do par residual grande `00bb+00ff`,

```txt
F(B) = K5(B) * (sum_brooms chi(T) - 2 sum_wedges chi(W)),
```

foi testada contra a normalizacao afim que fixa dois vertices em `0,1`.
Como `F` e simetrica em 5 vertices e invariante por transformacoes afins em
`p == 1 mod 4`, a soma nao ordenada sobre 5-conjuntos deve satisfazer:

```txt
120 * S_unordered(p) = p(p-1) * R_affine_ordered(p),
```

onde `R_affine_ordered` soma `F(0,1,x,y,z)` sobre triplas ordenadas distintas
`x,y,z notin {0,1}`.

## Hipotese

Se a compressao `K5*(sum_brooms - 2*sum_wedges)` representa corretamente o par
residual grande e preserva simetria afim, entao a normalizacao por dois pontos
fixos deve fechar exatamente pelo fator `120/(p(p-1))`.

## Predicao

Para primos `p == 1 mod 4`, espera-se:

```txt
120*S_unordered - p(p-1)*R_affine_ordered = 0.
```

Como as validacoes anteriores indicam cancelamento do par residual grande nas
escalas pequenas, tambem se espera `S_unordered=0` e `R_affine_ordered=0` nos
primos testados.

## Validacao Computacional

- Arquivo: `validacoes/normalizacao_afim_par_grande_compacto.py`
- Resultado: `resultados/normalizacao_afim_par_grande_compacto.txt`
- Entrada: `p=13,17,29,37`
- Status: `PASSOU`

Resultado observado:

```txt
p= 13 unordered=     0 affine_ordered=      0 rel=    0 ok=True
p= 17 unordered=     0 affine_ordered=      0 rel=    0 ok=True
p= 29 unordered=     0 affine_ordered=      0 rel=    0 ok=True
p= 37 unordered=     0 affine_ordered=      0 rel=    0 ok=True
```

## Red Team

- Possivel contraexemplo: erro de fator por mistura entre subconjuntos nao
  ordenados, pares afins ordenados e triplas ordenadas.
- Risco de artefato: baixo para o fator, pois a relacao e uma contagem de
  orbitas afins; medio para o cancelamento, pois ainda foi testado em escala
  pequena.
- Explicacao alternativa: a soma pode zerar por simetria global sem admitir uma
  reducao univariada do tipo Legendre.
- Conclusao: manter como R1 beta. A normalizacao esta auditada, mas o par
  grande ainda nao esta provado.

## Limitacoes

Esta nota nao reduz a soma em `x,y,z`, nao identifica razao cruzada efetiva e
nao fornece prova formal do cancelamento de `00bb+00ff`. Ela apenas fixa o
fator correto para a proxima parametrizacao.

## Proximo Passo

Expandir `F(0,1,x,y,z)` em coordenadas afins, agrupar por invariantes
projetivos e testar se alguma troca de variaveis reduz a soma a uma familia
univariada, como ocorreu no par residual pequeno.

## obsidian/labs/sato_tate_vertical_cliques/teorias/normalizacao_global_s512_c3_gamma_k5_v1.md

# Normalizacao Global `S_512 -> c_3(Gamma) -> K_5(P_p)`

## Autor

Guilherme Farias Lima

## Status

Resultado de normalizacao local validado.

## Nivel de Rigor

R2 local para normalizacao.

Herda a cadeia R3 local do fechamento dos `512` masks. Esta nota nao resolve
precedencia historica.

## Resumo

A normalizacao correta da soma bruta dos `512` masks e:

```txt
c_3(Gamma)=S_512/3072.
```

Consequentemente:

```txt
K_5(P_p)=p(p-1)S_512/122880.
```

Com:

```txt
S_512(p)=p^3 - 54p^2 + 866p - 3579 + 12u_p p - 228u_p + 15T5(p).
```

## Definicoes

Seja `P_p` o grafo de Paley para `p == 1 mod 4`.

Fixando a aresta ordenada/ancorada `{0,1}`, defina `Gamma` como o subgrafo
induzido pela vizinhanca comum:

```txt
Gamma = {v in F_p : chi(v)=1 e chi(v-1)=1}.
```

O valor `c_3(Gamma)` conta triangulos nao orientados em `Gamma`.

## Indicador Quadratico

Para quadrado nao nulo:

```txt
R(t)=(chi(t)+chi(t)^2)/2.
```

O produto dos nove indicadores:

```txt
R(x)R(x-1)R(y)R(y-1)R(z)R(z-1)R(x-y)R(x-z)R(y-z)
```

seleciona triplos ordenados `(x,y,z)` que formam um triangulo em `Gamma`.

Como cada triangulo nao orientado tem `6` ordenacoes:

```txt
soma_ordenada_indicadores = 6c_3(Gamma).
```

## Fator `512`

Cada indicador `R(f)` contribui um fator `1/2`. Como ha nove fatores:

```txt
2^9=512.
```

Logo a soma bruta dos `512` monomios satisfaz:

```txt
S_512 = 512 * soma_ordenada_indicadores.
```

Combinando com o fator de ordenacao:

```txt
S_512 = 512 * 6 * c_3(Gamma) = 3072c_3(Gamma).
```

Portanto:

```txt
c_3(Gamma)=S_512/3072.
```

## Incidencia para `K_5(P_p)`

Cada `K_5` nao orientado em `P_p` tem:

```txt
binom(5,2)=10
```

arestas. Cada aresta nao orientada pode ser enviada a `{0,1}` por uma
transformacao afim que preserva a estrutura de Paley; no protocolo do lab, a
contagem de incidencias usa o fator:

```txt
K_5(P_p)=p(p-1)c_3(Gamma)/40.
```

Substituindo `c_3(Gamma)=S_512/3072`:

```txt
K_5(P_p)=p(p-1)S_512/(40*3072)
        =p(p-1)S_512/122880.
```

## Formula Fechada

Substituindo a formula de `S_512`:

```txt
c_3(Gamma)=
(p^3 - 54p^2 + 866p - 3579 + 12u_p p - 228u_p + 15T5(p))/3072.
```

e:

```txt
K_5(P_p)=
p(p-1)(p^3 - 54p^2 + 866p - 3579 + 12u_p p - 228u_p + 15T5(p))/122880.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_normalizacao_global_s512_k5.py`
- Resultado: `resultados/auditoria_normalizacao_global_s512_k5.txt`
- Status: `PASSOU`
- Escala: 15 primos `p == 1 mod 4` ate `149`

A auditoria verifica:

- `ordered = 6c_3(Gamma)`;
- `S_512 = 512 ordered`;
- `S_512 = 3072c_3(Gamma)`;
- divisibilidade por `3072` e por `122880` na formula de `K_5`;
- compatibilidade com `K_5` direto nos primos `29,37,41,53`;
- refutacao dos fatores errados `S_512/512` como `c_3`, incidencia `/20` e uso
  da soma ordenada como se fosse nao orientada.

Resumo da auditoria:

```txt
status_global: PASSOU
alternativa_S512_div_512_como_c3_refutada: 11
alternativa_K5_fator20_refutada: 11
alternativa_soma_ordenada_como_c3_refutada: 11
```

## Red Team

- **Erro de fator 6:** `S_512/512` e a soma ordenada, nao `c_3(Gamma)`.
- **Erro de incidencia:** o fator `/20` dobra `K_5` nos casos nao nulos.
- **Erro de usar soma ordenada como nao orientada:** superconta por fator `6`.
- **Escopo:** `p == 1 mod 4`.
- **Dependencia:** se a formula `S_512` for rebaixada, esta normalizacao deve ser
  rebaixada junto.

## Limitacoes

1. Normalizacao local nao prova precedencia historica.
2. A contagem direta de `K_5` foi executada apenas nos primos pequenos viaveis.
3. A extensao para `c_6/W_3` continua bloqueada pelos gates de tautologia e
   mapeamento exato de indices.

## Proximo Passo

Criar uma nota curta de status global da frente, separando:

```txt
fechado localmente,
validado por normalizacao,
pendente de precedencia,
bloqueado para c_6/W_3.
```

## obsidian/labs/sato_tate_vertical_cliques/teorias/normalizacao_global_s512_c3_gamma_k5_v2.md

# Normalizacao Global `S_512 -> c_3(Gamma) -> K_5(P_p)` v2

## Autor

Guilherme Farias Lima

## Status

Resultado de normalizacao e composicao local.

## Nivel de Rigor

R3 local para a cadeia:

```txt
S_512 -> c_3(Gamma) -> K_5(P_p)
```

Este status e local ao escopo `p == 1 mod 4` e depende dos artefatos
auditados abaixo. Ele nao resolve precedencia historica e nao autoriza
linguagem de originalidade.

## Resumo

Com:

```txt
S_512(p)=p^3 - 54p^2 + 866p - 3579 + 12u_p p - 228u_p + 15T5(p),
```

a normalizacao correta e:

```txt
c_3(Gamma)=S_512/3072,
```

e a composicao com a incidencia de arestas fornece:

```txt
K_5(P_p)=p(p-1)S_512/122880.
```

## Escopo

Seja `P_p` o grafo de Paley para `p == 1 mod 4`, com adjacencia:

```txt
a ~ b <=> chi(a-b)=1.
```

Fixando a aresta `{0,1}`, defina:

```txt
Gamma = {v in F_p : chi(v)=1 e chi(v-1)=1}.
```

O valor `c_3(Gamma)` conta triangulos nao orientados em `Gamma`. Esses
triangulos sao exatamente as extensoes da aresta fixa `{0,1}` para um
`K_5(P_p)`.

## Lema 1: Soma Ordenada

Use o indicador de quadrado nao nulo:

```txt
R(t)=(chi(t)+chi(t)^2)/2.
```

O produto:

```txt
R(x)R(x-1)R(y)R(y-1)R(z)R(z-1)R(x-y)R(x-z)R(y-z)
```

seleciona triplos ordenados `(x,y,z)` que formam um triangulo em `Gamma`.
Cada triangulo nao orientado tem `3! = 6` ordenacoes. Portanto:

```txt
soma_ordenada = 6c_3(Gamma).
```

## Lema 2: Fator `512`

Cada um dos nove indicadores `R(f)` contribui um fator `1/2`. Assim, a
expansao total tem denominador:

```txt
2^9=512.
```

O objeto bruto `S_512` e a soma dos `512` monomios antes da divisao por
`512`. Logo:

```txt
S_512 = 512*soma_ordenada.
```

Combinando com o Lema 1:

```txt
S_512 = 512*6*c_3(Gamma) = 3072c_3(Gamma).
```

Assim:

```txt
c_3(Gamma)=S_512/3072.
```

## Lema 3: Incidencia `/40`

Conte incidencias:

```txt
I = {(e,C) : e e aresta de P_p, C e K_5(P_p), e subset C}.
```

Como `P_p` tem:

```txt
|E(P_p)| = p(p-1)/4
```

arestas e cada aresta esta contida em `c_3(Gamma)` copias de `K_5`, pela
transitividade afim sobre arestas de Paley:

```txt
|I| = p(p-1)c_3(Gamma)/4.
```

Por outro lado, cada `K_5` tem `binom(5,2)=10` arestas:

```txt
|I| = 10K_5(P_p).
```

Logo:

```txt
K_5(P_p)=p(p-1)c_3(Gamma)/40.
```

Substituindo `c_3(Gamma)=S_512/3072`:

```txt
K_5(P_p)=p(p-1)S_512/(40*3072)
        =p(p-1)S_512/122880.
```

## Formula Normalizada

```txt
c_3(Gamma)=
(p^3 - 54p^2 + 866p - 3579 + 12u_p p - 228u_p + 15T5(p))/3072.
```

```txt
K_5(P_p)=
p(p-1)(p^3 - 54p^2 + 866p - 3579 + 12u_p p - 228u_p + 15T5(p))/122880.
```

## Evidencia Computacional

### Fechamento bruto dos `512` masks

- Documento: `teorias/mapa_complemento_512_masks_final_v1.md`
- Validacao: `validacoes/auditoria_mapa_complemento_512_final.py`
- Resultado: `resultados/auditoria_mapa_complemento_512_final.txt`
- Status: `PASSOU`
- Rigor local declarado: R3 de contabilidade global

Auditoria:

```txt
total_masks=512
total_unique=512
unresolved_total=0
partition_ok=True
status_global: PASSOU
```

### Normalizacao `S_512 -> c_3(Gamma)`

- Documento anterior: `teorias/normalizacao_global_s512_c3_gamma_k5_v1.md`
- Red team: `red_team/normalizacao_s512_c3_gamma_red_team.md`
- Validacoes:
  - `validacoes/auditoria_normalizacao_global_s512_k5.py`
  - `validacoes/red_team_normalizacao_s512_c3_gamma.py`
- Resultados:
  - `resultados/auditoria_normalizacao_global_s512_k5.txt`
  - `resultados/red_team_normalizacao_s512_c3_gamma.txt`
- Status: `PASSOU`

As validacoes conferem:

```txt
ordered = 6c_3(Gamma)
S_512 = 512*ordered
S_512 = 3072c_3(Gamma)
```

e refutam os erros:

```txt
S_512/512 como c_3(Gamma)
soma ordenada como se fosse nao orientada
```

### Incidencia `c_3(Gamma) -> K_5(P_p)`

- Documento: `teorias/prova_incidencia_k5_fator_40_v1.md`
- Validacao: `validacoes/auditoria_incidencia_k5_fator_40.py`
- Resultado: `resultados/auditoria_incidencia_k5_fator_40.txt`
- Status: `PASSOU`
- Rigor local declarado: R3 combinatorio local

O fator `/20` foi refutado nos casos nao nulos; ele dobra `K_5(P_p)`.

## Validacao v2

- Arquivo: `validacoes/auditoria_normalizacao_global_s512_k5_v2.py`
- Resultado: `resultados/auditoria_normalizacao_global_s512_k5_v2.txt`
- Status esperado: `PASSOU`

A auditoria v2 verifica simultaneamente:

1. os tres arquivos de resultado-base contem `PASSOU`;
2. `ordered = 6c_3(Gamma)`;
3. `S_512 = 512*ordered`;
4. `S_512 = 3072c_3(Gamma)`;
5. `K_5(P_p)=p(p-1)S_512/122880`;
6. compatibilidade com contagem direta de `K_5` em primos pequenos;
7. refutacao de `/512`, `/20` e soma ordenada como `c_3`;
8. esta propria nota evita claim de originalidade.

## Red Team

**Possivel contraexemplo simples:** primos pequenos `p=41,53` ja tem
`c_3(Gamma)>0` e separam os fatores errados.

**Risco de artefato:** reduzido por tres validacoes independentes: fechamento
dos `512` masks, normalizacao por contagem direta de `Gamma`, e dupla contagem
de incidencias.

**Risco de benchmark injusto:** nao se trata de benchmark; a validacao mede
igualdades exatas.

**Metrica mede o avanco real?** Sim para normalizacao local. Nao mede
precedencia historica.

**Explicacao alternativa:** os fatores errados podem surgir de misturar soma
ordenada com triangulos nao orientados, ou de contar arestas orientadas onde a
prova usa arestas nao orientadas.

**Conclusao:** promover a normalizacao/composicao local para R3; manter
precedencia historica como aberta.

## Originalidade

Verificacao externa: parcial.

Conclusao permitida:

```txt
Nao foi encontrado precedente direto no corpus auditado do lab.
```

Conclusao proibida:

```txt
Formula original.
```

Nao encontrar precedente direto nao prova originalidade. As fontes de Dickson
1935 `T/D` seguem sem texto integral local, e a busca historica permanece
separada desta nota de normalizacao.

## Limitacoes

1. Escopo restrito a `p == 1 mod 4`.
2. A contagem direta de `K_5` foi executada apenas em primos pequenos viaveis.
3. A nota nao resolve precedencia historica.
4. A extensao para `c_6/W_3` nao segue automaticamente: precisa passar pelos
   gates de tautologia e por uma normalizacao propria.

## Proximos Testes

1. Buscar precedencia externa para `K_4(G_2(q))` e cliques em subgrafo de
   residuos quadraticos.
2. Converter a normalizacao em um lema reutilizavel para futuras cadeias
   `c_k -> K_{k+2}` somente apos verificar a orientacao de cada incidencia.
3. Manter `c_6/W_3` bloqueado ate haver normalizacao independente.

## obsidian/labs/sato_tate_vertical_cliques/teorias/orbitas_3f2_mapa_v1_beta.md

# Mapa de Orbitas 3F2 v1 beta

## Autor

Guilherme Farias Lima

## Status

Infraestrutura de validacao, nao descoberta.

## Nivel de Rigor

R1.

## Objetivo

Construir uma implementacao local da acao de orbitas de McCarthy-Springfield sobre os indices de termos hipergeometricos `3F2` que aparecem em formulas de `K_4(G_k(q))`.

Esta infraestrutura sera usada no futuro para comprimir termos de somas `3F2` antes de qualquer comparacao com `W_3(p)` ou formas modulares.

## Contexto

Dawsey-McCarthy 2020 reduzem `K_4(G_k(q))` a somas de termos:

```txt
3F2(t | 1)_{q,k},  t in X_k.
```

McCarthy-Springfield 2024 mostram que transformacoes conhecidas de `3F2( . | 1)` geram uma acao de grupo maior sobre `X_k`, com grupo isomorfo a `S5`, reduzindo o numero de representantes de orbitas.

## Definicao de X_k

```txt
X_k = {(t1,t2,t3,t4,t5) in (Z/kZ)^5 :
       t1,t2,t3 != 0,
       t4,t5 notin {t1,t2,t3},
       t1+t2+t3 != t4+t5}.
```

## Transformacoes implementadas

A validacao implementa os mapas:

```txt
T1(t1,t2,t3,t4,t5) = (t2-t4, t1-t4, t3-t4, -t4, t5-t4)
T2(t1,t2,t3,t4,t5) = (t1, t1-t4, t1-t5, t1-t2, t1-t3)
T3(t1,t2,t3,t4,t5) = (t2-t4, t2, t2-t5, t2-t1, t2-t3)
T4(t1,t2,t3,t4,t5) = (t1, t2, t5-t3, t1+t2-t4, t5)
T5(t1,t2,t3,t4,t5) = (t1, t4-t2, t3, t4, t1+t3-t5)
T6(t1,t2,t3,t4,t5) = (t4-t1, t2, t3, t4, t2+t3-t5)
T7(t1,t2,t3,t4,t5) = (t4-t1, t4-t2, t3, t4, t4+t5-t1-t2)
T8(t1,t2,t3,t4,t5) = (t1, t3, t2, t5, t4)
```

McCarthy-Springfield mostram que Dawsey-McCarthy usam `T_k = <T1,...,T7>` e que a inclusao de `T8` amplia a acao para:

```txt
G_k = <T_k, T8>
```

O primeiro rascunho do script aplicava apenas `T1`, `T2`, `T8` e falhou em `k=2`, porque a definicao de `X_k` estava incompleta. A versao validada aplica a restricao `t4,t5 notin {t1,t2,t3}` e calcula o fechamento por `T1..T8`.

## Validacao

- Script: `validacoes/validacao_orbitas_3f2.py`
- Resultado: `resultados/validacao_orbitas_3f2.txt`

O teste compara:

```txt
k    |X_k|    orbitas esperadas G_k
2    1        1
3    12       1
4    93       6
5    424      12
6    1425     33
7    3876     63
8    9037     131
```

Resultado de 2026-06-08: `status_global: PASSOU`.

## Criterio de Sucesso

Passar se `|X_k|` e o numero de orbitas calculado coincidirem com a tabela de McCarthy-Springfield 2024 para `k=2..8`.

## Limites

- Esta validacao nao avalia valores numericos de `3F2`.
- Esta validacao nao prova modularidade.
- Esta validacao nao desbloqueia `c_6/W_3` sozinha.
- Para uso futuro em `c_6/W_3`, sera necessario mapear os termos internos da formula do lab para indices exatamente no formato `X_k`.

## Red Team

Possivel falha: os geradores implementados podem reproduzir a tabela para `k<=8` por coincidencia, mas divergir em `k` maior. Mitigacao futura: calcular ordem do grupo gerado como permutacao de `X_k`, comparar com a formula fechada de Burnside e validar representantes contra valores numericos de `3F2`.

Conclusao: infraestrutura aprovada apenas como R1.

## obsidian/labs/sato_tate_vertical_cliques/teorias/orbitas_anharmonicas_uv_par_grande_v1_beta.md

# Classes Anharmonicas em `uv` do Par Residual Grande

## Autor

Guilherme Farias Lima

## Status

Resultado experimental negativo.

## Nivel de Rigor

R1.

## Resumo

Apos a falha do cancelamento por orbitas `S_3` simples em `(u,v)`, foi testado
um agrupamento maior pela classe anharmonica da razao cruzada:

```txt
lambda = cr(0,1;u,v) = u(1-v)/(v(1-u)).
```

Esse agrupamento reduz drasticamente o numero de blocos, mas ainda nao zera
localmente.

## Hipotese

Se o cancelamento global do par residual grande dependesse apenas da classe
projetiva de `0,1,u,v`, entao a soma das fibras deveria zerar em cada classe
anharmonica de `lambda`.

## Validacao Computacional

- Arquivo: `validacoes/orbitas_anharmonicas_uv_par_grande.py`
- Resultado: `resultados/orbitas_anharmonicas_uv_par_grande.txt`
- Status: `REFUTOU_CLASSE_ANHARMONICA_SIMPLES`

Resumo:

```txt
p= 13 classes=3 total=0 nonzero_classes=3 max_abs_class=960
p= 17 classes=3 total=0 nonzero_classes=3 max_abs_class=2112
p= 29 classes=5 total=0 nonzero_classes=5 max_abs_class=1920
p= 37 classes=7 total=0 nonzero_classes=5 max_abs_class=4800
```

## Anomalia Detectada

**Contexto:** agrupamento por classe anharmonica de `cr(0,1;u,v)`.

**O que era esperado:** a classe anharmonica poderia ser a unidade local de
cancelamento, como no par pequeno a razao cruzada foi decisiva.

**O que foi observado:** a soma total zera, mas as classes anharmonicas
permanecem nao nulas.

**Por que isso e estranho:** a reducao para poucas classes e forte, mas o
cancelamento ainda exige interacao entre classes.

**Possiveis explicacoes:**

1. A variavel correta envolve os cinco pontos originais, nao apenas `0,1,u,v`;
2. O cancelamento vem de uma identidade de soma dupla em `u,v`;
3. A ordem correta e somar primeiro em `x` por nucleo e so depois buscar uma
   transformacao de Legendre.

**Teste para distinguir:** decompor a contribuicao total pelos 15 nucleos em
`x` e verificar quais nucleos ja zeram, quais cancelam em pares e quais exigem
soma dupla.

## Red Team

- A rota "fibra `(u,v)` -> classe anharmonica simples -> zero local" foi
  refutada.
- O resultado nao refuta uma prova por troca de ordem da soma nem por uma
  razao cruzada de cinco pontos.

## Proximo Passo

Analisar os 15 nucleos em `x` separadamente. A pergunta testavel e:

```txt
quais nucleos contribuem para a soma total, e quais cancelam antes da soma em
u,v?
```

## obsidian/labs/sato_tate_vertical_cliques/teorias/orbitas_s3_uv_par_grande_v1_beta.md

# Orbitas `S_3` das Fibras `uv` do Par Residual Grande

## Autor

Guilherme Farias Lima

## Status

Resultado experimental negativo.

## Nivel de Rigor

R1.

## Resumo

A parametrizacao `u=y/x`, `v=z/x` separou a soma afim do par residual grande em
15 nucleos internos em `x`. O passo seguinte testou se o cancelamento global
ocorre localmente nas orbitas da acao `S_3` que permuta os tres vertices moveis
`x,y,z`.

O resultado foi negativo: as orbitas `S_3` simples nao zeram localmente.

## Acao Testada

As seis permutacoes de `(x,y,z)` induzem as seguintes transformacoes em
`(u,v)`:

```txt
(u,v)
(v,u)
(1/u, v/u)
(v/u, 1/u)
(u/v, 1/v)
(1/v, u/v)
```

Cada par `(u,v)` valido foi agrupado pela orbita gerada por essas
transformacoes.

## Validacao Computacional

- Arquivo: `validacoes/orbitas_s3_uv_par_grande.py`
- Resultado: `resultados/orbitas_s3_uv_par_grande.txt`
- Status: `REFUTOU_ESTRATEGIA_LOCAL_S3`

Resumo:

```txt
p= 13 orbitas=  19 total=0 nonzero_orbits= 17 max_abs_orbit= 384
p= 17 orbitas=  35 total=0 nonzero_orbits= 35 max_abs_orbit= 480
p= 29 orbitas= 117 total=0 nonzero_orbits=107 max_abs_orbit= 720
p= 37 orbitas= 199 total=0 nonzero_orbits=175 max_abs_orbit=1728
```

## Interpretacao

O cancelamento global do par residual grande permanece verdadeiro nas escalas
testadas, mas nao se explica por somas locais sobre orbitas `S_3` de `(u,v)`.

Isto elimina a rota mais simples:

```txt
fixar (u,v) -> somar em x -> agrupar por S3 -> zero local
```

## Limitacoes

O resultado nao refuta uma prova por:

- classes anharmonicas maiores;
- razao cruzada envolvendo tambem os pontos fixos `0,1`;
- troca de ordem da soma;
- identidade de soma dupla em `u,v`.

## Proximo Passo

Testar agrupamentos projetivos maiores. O candidato minimo e usar uma
invariante de razao cruzada para pares de pontos moveis em relacao a `0,1`,
ou agrupar orbitas pela acao anharmonica gerada por:

```txt
t, 1-t, 1/t, 1/(1-t), t/(t-1), (t-1)/t.
```

O criterio de sucesso deve ser mais fraco que "orbita `S_3` zera": procurar
blocos que reduzam o numero de somas nao nulas ou revelem uma variavel
univariada.

## obsidian/labs/sato_tate_vertical_cliques/teorias/par_residual_pequeno_s4_s5_v1_beta.md

# Par Residual Pequeno `00b7+03ff` e a Identidade `S4/S5`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor.

## Nivel de Rigor

R2 beta.

## Resumo

O par residual pequeno

```txt
00b7 + 03ff
```

foi reduzido a uma identidade entre somas completas de caracteres em 4 e 5
vertices.

Defina:

```txt
S4_all(p) = sum_{|A|=4} prod_{a<b in A} chi(a-b)
S5_all(p) = sum_{|B|=5} prod_{a<b in B} chi(a-b)
```

A auditoria indica:

```txt
(p-4)S4_all(p) = 5S5_all(p).
```

Essa identidade e exatamente o cancelamento do par `00b7+03ff`.

## Origem da Identidade

Da decomposicao dos monomios:

```txt
00b7 + 03ff =
  (5*K5_monomial - soma_dos_5_K4_monomials) / 256.
```

Somando sobre todos os 5-conjuntos:

```txt
pair_sum =
  (1/256) sum_{|B|=5}
    (5*K5(B) - sum_{A subset B, |A|=4} K4(A)).
```

Como cada 4-conjunto `A` aparece em exatamente `p-4` 5-conjuntos `B`, a soma
dos termos `K4(A)` embutidos em 5-conjuntos e:

```txt
(p-4)S4_all(p).
```

Logo:

```txt
pair_sum = (1/256)(5S5_all(p) - (p-4)S4_all(p)).
```

Portanto, provar o cancelamento do par pequeno equivale a provar:

```txt
(p-4)S4_all(p) = 5S5_all(p).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_par_residual_pequeno_s4_s5.py`
- Resultado: `resultados/auditoria_par_residual_pequeno_s4_s5.txt`
- Status: `PASSOU`
- Escala: `p=13,17,29,37,41,53,61,73,89`

Resultado:

```txt
(p-4)S4_all - 5S5_all = 0
pair_sum = 0
```

em todos os primos testados.

## Red Team

- Cancelamento termo a termo: refutado; os 6 monomios individuais nao zeram.
- Cancelamento por complemento simples: refutado em teste rapido; a funcao nao
  e anti-invariante por complemento.
- Cancelamento por SRG geral: refutado no red team com Petersen, Rook(4,4) e
  Shrikhande.

## Limitacoes

Esta nota ainda nao prova a identidade global:

```txt
(p-4)S4_all = 5S5_all.
```

Ela apenas reduz o par residual pequeno a esse alvo formal e valida a igualdade
em escala finita.

## Proximo Passo

Provar a identidade `S4/S5` por uma das rotas:

1. soma de discriminantes de polinomios split squarefree;
2. dupla contagem por 4-conjuntos e soma quartica
   `sum_z chi(prod_{a in A}(z-a))`;
3. relacao ciclotomica/Jacobi ja conhecida para somas completas de
   discriminantes.

Se essa identidade for demonstrada, o par residual `00b7+03ff` fica fechado.

## obsidian/labs/sato_tate_vertical_cliques/teorias/parametrizacao_classe_razao_cruzada_r5_r4_v1_beta.md

# Parametrizacao por `lambda` do Defeito de `R5=(p-4)R4`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor.

## Nivel de Rigor

R2 beta.

## Resumo

A decomposicao por classes de razao cruzada foi refinada para uma identidade
com `lambda` fixo. Para cada `lambda` fora de `{0,1}`, a validacao indica que:

```txt
sum_u K4(u,v_lambda(u))*(Q(u,v_lambda(u))-(p-4)) = 0.
```

Isto e mais forte que o cancelamento por classe anharmonica: nao e necessario
somar as seis transformacoes de `lambda`.

## Definicoes

Para `lambda != 0,1`, defina:

```txt
A_lambda(u) = lambda + (1-lambda)u
v_lambda(u) = u / A_lambda(u).
```

Essa parametrizacao e obtida da razao cruzada:

```txt
lambda = u(1-v)/(v(1-u)).
```

Resolvendo para `v`, obtemos:

```txt
v = u / (lambda + (1-lambda)u).
```

O dominio exclui:

```txt
u = 0, 1, -lambda/(1-lambda).
```

## Peso Simplificado

Com:

```txt
K4(u,v)=chi(u*v*(u-1)*(v-1)*(u-v)),
```

a substituicao `v=v_lambda(u)` da:

```txt
v-1 = lambda(u-1)/A_lambda(u)
u-v = u(1-lambda)(u-1)/A_lambda(u).
```

Logo:

```txt
u*v*(u-1)*(v-1)*(u-v)
  = lambda(1-lambda)u^3(u-1)^3 / A_lambda(u)^3.
```

Como `chi(x^3)=chi(x)` para `x != 0`, segue:

```txt
K4(u,v_lambda(u))
  = chi(lambda(1-lambda)u(u-1)/A_lambda(u)).
```

## Hipotese Univariada

Para todo primo `p == 1 mod 4` e todo `lambda` fora de `{0,1}`:

```txt
sum_{u fora de {0,1,-lambda/(1-lambda)}}
  chi(lambda(1-lambda)u(u-1)/A_lambda(u))
  *
  (Q(u,v_lambda(u))-(p-4))
= 0.
```

onde:

```txt
Q(u,v)=sum_{w fora de {0,1,u,v}} chi(w(w-1)(w-u)(w-v)).
```

Provar esta identidade fecha a identidade por classes de razao cruzada e, por
soma sobre `lambda`, fecha `R5=(p-4)R4`.

## Validacao Computacional

- Arquivo: `validacoes/parametrizacao_classe_razao_cruzada_r5_r4.py`
- Resultado: `resultados/parametrizacao_classe_razao_cruzada_r5_r4.txt`
- Status: `PASSOU`
- Escala: primos `p == 1 mod 4`, `13 <= p <= 149`

Resultado observado:

```txt
cada soma com lambda fixo zera
```

e a uniao das lambdas anharmonicas cobre exatamente a classe de razao cruzada
correspondente.

## Red Team

- A identidade nao zera ponto a ponto em `u`.
- A soma por 4-conjunto individual tambem nao zera; a parametrizacao por
  `lambda` e uma estrutura diferente.
- A validacao ainda depende de soma finita; falta demonstracao simbolica da
  soma em `u,w`.
- O proximo teste deve tentar eliminar a soma interna `Q` ou trocar a ordem
  das somas `u,w`.

## Proximo Passo

Atacar a soma dupla:

```txt
sum_u chi(lambda(1-lambda)u(u-1)/A_lambda(u))
      Q(u,v_lambda(u))
```

por troca de ordem com a soma em `w`, buscando uma transformacao racional em
`u` que reduza a uma soma de Jacobi ou a uma soma quadratica conhecida.

## obsidian/labs/sato_tate_vertical_cliques/teorias/parametrizacao_uv_par_grande_compacto_v1_beta.md

# Parametrizacao `u=y/x`, `v=z/x` do Par Residual Grande

## Autor

Guilherme Farias Lima

## Status

Resultado experimental beta.

## Nivel de Rigor

R1.

## Resumo

A expansao afim do par residual grande foi reparametrizada por:

```txt
u = y/x,   v = z/x.
```

Com `B=(0,1,x,y,z)`, isto transforma os fatores afins em:

```txt
y   = xu
z   = xv
x-y = x(1-u)
x-z = x(1-v)
y-z = x(u-v)
```

e mantem como fatores lineares em `x`:

```txt
x, 1-x, 1-ux, 1-vx.
```

Assim, cada termo da expansao passa a ter a forma:

```txt
chi(outer(u,v)) * chi(kernel_x(x;u,v)).
```

## Hipotese

Se a rota projetiva do par grande for analoga ao par pequeno, entao a mudanca
`u=y/x`, `v=z/x` deve separar uma parte externa em `u,v` e uma familia pequena
de nucleos em `x`.

## Predicao

A reparametrizacao deve:

1. coincidir exatamente com a soma afim anterior;
2. preservar o cancelamento global;
3. revelar se o cancelamento ocorre fibra a fibra em `(u,v)` ou exige orbitas
   maiores.

## Validacao Computacional

- Arquivo: `validacoes/parametrizacao_uv_par_grande_compacto.py`
- Resultado: `resultados/parametrizacao_uv_par_grande_compacto.txt`
- Entrada: `p=13,17,29,37`
- Status: `PASSOU`

Resumo estrutural:

```txt
termos_uv=90
nucleos_x=15
```

Os 15 nucleos em `x` sao subconjuntos de:

```txt
x, 1-x, 1-ux, 1-vx.
```

Resultado por primo:

```txt
p= 13 uv_sum=0 direct=0 nonzero_fibers=  98 max_abs_fiber=  64 ok=True
p= 17 uv_sum=0 direct=0 nonzero_fibers= 210 max_abs_fiber=  80 ok=True
p= 29 uv_sum=0 direct=0 nonzero_fibers= 642 max_abs_fiber= 120 ok=True
p= 37 uv_sum=0 direct=0 nonzero_fibers=1046 max_abs_fiber= 288 ok=True
```

## Anomalia Detectada

**Contexto:** teste da possibilidade de cancelamento local por fibra `(u,v)`.

**O que era esperado:** se a rota fosse diretamente univariada, muitas fibras
`(u,v)` poderiam zerar individualmente.

**O que foi observado:** a soma total zera, mas a maioria das fibras e nao nula.
Para `p=37`, houve `1046` fibras nao nulas, com valor absoluto maximo `288`.

**Por que isso e estranho:** a reparametrizacao separa bem os nucleos em `x`,
mas nao produz cancelamento local simples.

**Possiveis explicacoes:**

1. O cancelamento ocorre apenas apos somar orbitas de `(u,v)`;
2. A variavel correta nao e simplesmente `(u,v)`, mas uma razao cruzada ou
   classe anharmonica;
3. Ha uma identidade de soma dupla que nao se decompoe fibra a fibra.

**Teste para distinguir:** agrupar os valores das fibras pela acao de
permutacao dos tres vertices moveis e por invariantes de razao cruzada.

**Nivel:** anomalia significativa para a estrategia de prova local.

## Red Team

- Possivel contraexemplo: erro de dominio por pontos proibidos `x=0,1,1/u,1/v`.
- Controle executado: a soma em `u,v,x` foi comparada contra a soma afim direta.
- Resultado do controle: `direct == uv_sum == 0` em todos os primos testados.
- Conclusao: a parametrizacao esta correta como mudanca de variaveis, mas a
  prova nao deve buscar cancelamento fibra a fibra em `(u,v)`.

## Limitacoes

Esta nota nao prova o cancelamento do par residual grande. Ela apenas identifica
uma forma intermediaria:

- `90` termos continuam presentes;
- os nucleos em `x` caem para `15`;
- o cancelamento e global, nao local em `(u,v)`.

## Proximo Passo

Agrupar as fibras `(u,v)` por simetrias projetivas. O teste minimo e calcular a
acao induzida pelas permutacoes de `x,y,z` sobre `(u,v)` e medir se as somas
por orbitas zeram ou reduzem a uma variavel de razao cruzada.

## obsidian/labs/sato_tate_vertical_cliques/teorias/parametro_legendre_kernel_quartico_v1_beta.md

# Parametro Legendre do Kernel Quartico

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor.

## Nivel de Rigor

R2 beta.

## Resumo

A quartica completa com raizes `{0,1,w,r}` reduz por transformacao de Mobius a
um traco de curva Legendre. A surpresa util e que o parametro Legendre nao
depende de `w`: ele e uma transformacao anharmonica fixa de `lambda`.

## Definicoes

Na nota anterior:

```txt
beta = w(1-lambda)-1
delta = w*lambda
r = -delta/beta = -w*lambda/(w(1-lambda)-1).
```

Para `beta != 0`, `w notin {0,1}` e raizes distintas, a soma quartica completa
e:

```txt
Q4(lambda,w)=sum_u chi(beta*u(u-1)(w-u)(u-r)).
```

## Transformacao de Mobius

Use:

```txt
y = u(1-w)/(u-w).
```

Essa transformacao envia:

```txt
0 -> 0
1 -> 1
w -> infinity
r -> t
```

onde:

```txt
t = r(1-w)/(r-w).
```

Substituindo `r=-w*lambda/(w(1-lambda)-1)`, obtemos:

```txt
t = lambda/(lambda-1).
```

Logo `t` pertence a orbita anharmonica de `lambda` e independe de `w`.

## Fator e Ponto Omitido

A mudanca de variavel omite o ponto:

```txt
y0 = 1-w.
```

O fator escalar remanescente e:

```txt
chi(beta*(w-r)).
```

Como:

```txt
beta*(w-r)=w(1-lambda)(w-1),
```

temos:

```txt
Q4(lambda,w)
 =
chi(w(1-lambda)(w-1))
*
(L_p(t)-chi(y0(y0-1)(y0-t))),
```

onde:

```txt
L_p(t)=sum_y chi(y(y-1)(y-t)).
```

## Interacao com o Fator Externo

No kernel original aparece o fator externo:

```txt
chi(lambda(1-lambda)w(w-1)).
```

Multiplicando pelo fator da quartica:

```txt
chi(lambda(1-lambda)w(w-1))
*
chi(w(1-lambda)(w-1))
= chi(lambda),
```

pois `w`, `w-1` e `1-lambda` aparecem ao quadrado.

Assim, nos casos nao degenerados:

```txt
I(lambda,w)
=
chi(lambda)
*
(L_p(lambda/(lambda-1))-chi((1-w)(-w)(1-w-lambda/(lambda-1)))).
```

## Validacao Computacional

- Arquivo: `validacoes/parametro_legendre_kernel_quartico.py`
- Resultado: `resultados/parametro_legendre_kernel_quartico.txt`
- Status: `PASSOU`
- Escala: todos `lambda != 0,1`, todos `w` nao degenerados, primos
  `p == 1 mod 4`, `13 <= p <= 113`

A validacao confere a igualdade:

```txt
Q4(lambda,w)
=
chi(beta*(w-r))*(L_p(t)-ponto_omitido)
```

e verifica que `t` esta na orbita anharmonica de `lambda`.

## Red Team

- Uma formula anterior com fator `chi(beta*w*(w-1)*(w-r))` falhou; `w(w-1)`
  entra ao quadrado e desaparece em `chi`.
- A transformacao de Mobius omite um ponto finito; sem essa correcao a formula
  falha por diferencas pequenas mas sistematicas.
- Falta tratar separadamente `beta=0`, isto e, `w=1/(1-lambda)`.

## Proximo Passo

Somar em `w`:

```txt
chi(lambda)*(L_p(lambda/(lambda-1))-chi((1-w)(-w)(1-w-t)))
```

incluindo os pontos `w=0,1` e o caso cubico `w=1/(1-lambda)`. Essa soma deve
reconstruir `(p-4)S0(lambda)`.

## Refinamento Posterior

A nota `teorias/soma_w_legendre_lambda_v1_beta.md` executou a soma em `w`
computacionalmente. O caso cubico nao zera; ele cancela exatamente a correcao
dos pontos excluidos `A(u)=0` nos valores nao degenerados de `w`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/parametros_kovacikova_paley_v1_beta.md

# Parametros Livres de Kovacikova em Paley - Nota Beta

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor.

## Nivel de Rigor

R1.

## Resumo

Kovacikova 2018 mostra que, para SRG geral, contagens induzidas de ordem 5 dependem de tres parametros livres adicionais, apos conhecidos os subgrafos de ordem 4. Esta nota testa esses tres parametros em grafos de Paley `P_p`:

```txt
K1,4
K1,4 com uma aresta extra
K2,3
```

O teste indica que os tres parametros individuais nao colapsam, na base testada, em uma expressao simples de `p,u,T5`. Contudo, combinacoes lineares naturais entre eles colapsam exatamente fora da amostra.

## Validacao Computacional

- Arquivo: `validacoes/validacao_kovacikova_parametros_paley.py`
- Resultado: `resultados/validacao_kovacikova_parametros_paley.txt`
- Entrada: 23 primos `p == 1 mod 4`, de `13` a `241`
- Metodo: contagem exata de subgrafos induzidos por bitsets; ajuste racional treinado nos 12 primeiros primos e validado nos 11 restantes.

## Hipotese Testada

Se os graus livres de ordem 5 destacados por Kovacikova especializam-se bem em Paley, entao devem aparecer coordenadas expressaveis por uma base aritmetica pequena:

```txt
1, p, p^2, p^3, p^4, p^5,
u, p*u, p^2*u,
T5, p*T5, p^2*T5.
```

## Resultado

Os parametros individuais falharam fora da amostra:

```txt
K14: falhou
K14_plus_edge: falhou
K23: falhou
```

Mas as seguintes combinacoes passaram com residuo zero em todos os 23 primos:

```txt
K14_plus_edge - 6*K14
K23 + 2*K14
K14_plus_edge + 3*K23
```

Isso mostra que a informacao `p,u,T5` captura certas coordenadas lineares do espaco de parametros livres de ordem 5, mas nao os tres parametros brutos na base escolhida.

## Formulas Experimentais das Combinacoes

Na base testada, o ajuste racional encontrou:

```txt
K14_plus_edge - 6*K14
= (-5p)/64 + (31p^2)/256 - (3p^3)/64 + p^4/256
  + (p*u)/64 - (p^2*u)/64
  - (p*T5)/256 + (p^2*T5)/256.
```

```txt
K23 + 2*K14
= (53p)/2048 - (299p^2)/6144 + (41p^3)/1536
  - (25p^4)/6144 + p^5/6144
  - (p*u)/256 + (p^2*u)/256
  + (p*T5)/2048 - (p^2*T5)/2048.
```

```txt
K14_plus_edge + 3*K23
= -p/2048 - (51p^2)/2048 + (17p^3)/512
  - (17p^4)/2048 + p^5/2048
  + (p*u)/256 - (p^2*u)/256
  - (5p*T5)/2048 + (5p^2*T5)/2048.
```

## Red Team

**Risco de overfitting:** medio. A base tem 12 termos e o treino usa 12 pontos. A protecao parcial e a verificacao fora da amostra em 11 primos.

**Risco de base nao-minimal:** alto. As formulas podem simplificar por uma base mais natural, talvez em termos de contagens induzidas complementares ou orbitas de 5 vertices.

**Risco de parametro mal identificado:** medio. Kovacikova usa `P2,P3,P4` como uma escolha de parametros livres; outras escolhas lineares podem ser mais naturais para Paley. O resultado sugere exatamente isso.

**Conclusao:** manter como R1 promissor. Nao promover os parametros individuais. Investigar as combinacoes lineares como coordenadas aritmeticas naturais.

## Interpretacao

O resultado apoia a ideia de que `T5` nao e apenas um artefato da expansao de 512 masks: ele tambem aparece em combinacoes de parametros livres de ordem 5 na linguagem de SRG.

Mas a falha dos parametros individuais indica que a base `K1,4`, `K1,4+edge`, `K2,3` nao e a coordenada Paley correta. A coordenada correta provavelmente e uma transformacao linear desses parametros, ou uma contagem local com aresta fixa.

## Proximo Passo

1. Identificar a transformacao linear que separa uma coordenada puramente polinomial, uma coordenada `u` e uma coordenada `T5`.
2. Comparar essas combinacoes com `K_5(P_p)` e com `c_3(Gamma)` para ver se uma delas e a sombra global da formula local.
3. Repetir o ajuste com base derivada por teoria, nao por regressao.

## obsidian/labs/sato_tate_vertical_cliques/teorias/pivot_e7_produto_global_pos_p97_v1.md

# Pivot apos Falha de `e7+e8` e Produto Global

## Autor

Guilherme Farias Lima

## Status

Pivot experimental.

## Nivel de Rigor

R2 computacional local.

## Resumo

As duas rotas testadas apos o diagnostico do grau `7` nao sobrevivem aos holdouts maiores:

1. `e7+e8` falha em `p=61,73,89`.
2. `sum_{d>=1} e_d = prod_i(1+s_i)-1` fecha em `p=61,73,89` apenas porque `c4(Gamma_e)=0`, e falha em `p=97`, primeiro caso com `c4(Gamma_e)>0`.

Portanto, nenhuma das duas deve ser usada como alvo de prova, formula ou ponte para `X_k/W_3`.

## Evidencia

### Rota `e7+e8`

```txt
p=61: e7+e8_res=40 mod 56
p=73: e7+e8_res=40 mod 68
p=89: e7+e8_res=60 mod 84
```

Arquivos:

```txt
resultados/contra_auditoria_p61_e7_e8.txt
resultados/classificacao_excecoes_agregados_e7.txt
```

### Rota Produto Global

Em `p=61,73,89`:

```txt
sum_{d>=1}e_d = -|D4|
```

porque todos os padroes observados tinham `zeros=0` e `negs>0`.

Em `p=97`:

```txt
c4(Gamma_e)=70
N_all_positive=24*c4=1680
2^14*N_all_positive-|D4| = 8 mod 92
```

Arquivos:

```txt
resultados/explicacao_soma_positiva_produto_sinais.txt
resultados/produto_global_primeiro_c4_nao_zero.txt
```

## Pivotagem Necessaria

**Abordagem atual:** procurar fechamento modular em agregados de graus `e7+e8` ou em `sum_{d>=1}e_d`.

**Problema detectado:** `e7+e8` nao fecha em primos maiores; `sum_{d>=1}e_d` so fecha na faixa vazia `c4=0`.

**Evidencia:** contraexemplos `p=61,73,89` para `e7+e8`; contraexemplo `p=97` para produto global.

**Conclusao:** pivotar. Essas quantidades ficam marcadas como refutadas/tautologicas no estado atual.

**Novo caminho recomendado:** antes de nova busca de formula, definir um criterio estrutural que:

- sobreviva a `p=97`;
- nao seja apenas fator de dominio;
- nao dependa de `c4(Gamma_e)=0`;
- tenha interpretacao combinatoria independente de `X_k/W_3`.

## Gate para Proximas Tentativas

Qualquer novo agregado candidato deve ser testado no minimo em:

```txt
p = 61, 73, 89, 97
```

e deve declarar:

- valor modulo `p-5`;
- se usa ou remove explicitamente `|D4|`;
- dependencia de `c4(Gamma_e)`;
- status em `p=97`.

Se falhar em `p=97`, a rota deve ser marcada como `PIVOT` ou `R0`, nao como hipotese promissora.

## Red Team

**Contraexemplo simples:** `p=97` para qualquer agregado que so funcionava por `c4=0`.

**Risco de artefato:** parte da analise usa tabelas ja auditadas, nao reenumera todos os pontos para `p=97`; isso e suficiente para pivot operacional, mas nao para prova formal.

**Explicacao alternativa:** os fechamentos anteriores eram efeitos de dominio e faixa vazia, nao aritmetica nova.

**Conclusao:** manter `X_k/W_3` bloqueados e retornar a criterios estruturais mais fortes.

## Proximo Passo

Auditar candidatos simples que removem explicitamente contribuicoes triviais (`|D4|`, massa all-positive) e verificar se sobra algo nao tautologico em `p=97`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/ponte_legendre_cliques_v1_beta.md

# Ponte Legendre-Cliques v1 beta

## Autor

Guilherme Farias Lima

## Status

Hipotese / resultado experimental parcial.

## Nivel de Rigor

R1.

## Resumo

Esta nota organiza a primeira ponte testavel entre contagens de cliques em `P_p` e momentos verticais de tracos de Frobenius da familia de Legendre

```txt
E_v: y^2 = x(x-1)(x-v),  v in F_p \ {0,1}.
```

A etapa validada aqui nao prova a teoria geral. Ela isola o primeiro bloco verificavel para `c_5`: a contagem de 5-cliques e reduzida a triangulos na vizinhanca comum de uma aresta, e esses triangulos sao expressos por uma formula envolvendo

```txt
T_5(p) = sum_{v != 0,1} chi(v) a_v^2 + p - 3.
```

## Problema

Validar uma ponte minima entre:

1. `K_5(P_p)`, numero de 5-cliques no grafo de Paley;
2. `c_3(Gamma)`, numero de triangulos na vizinhanca comum de uma aresta;
3. `T_5(p)`, momento vertical torcido dos tracos da familia de Legendre.

## Hipotese Central

Se a expansao por caracteres de cliques em Paley e reorganizada fixando uma aresta normalizada `{0,1}`, entao o termo nao puramente polinomial de `c_3(Gamma)` aparece como momento vertical torcido `T_5(p)`, porque o traco de Legendre

```txt
a_v = - sum_{x in F_p} chi(x(x-1)(x-v))
```

e uma soma quadratica de caracteres sobre a mesma geometria de tres pontos `0,1,v`.

## Definicoes

- `p`: primo com `p == 1 mod 4`.
- `chi`: simbolo de Legendre modulo `p`, com `chi(0)=0`.
- `P_p`: grafo de Paley com vertices `F_p`, onde `a~b` se `chi(a-b)=1`.
- `Gamma`: subgrafo induzido pela vizinhanca comum de `0` e `1`:

```txt
Gamma = {v in F_p \ {0,1}: chi(v)=1 e chi(v-1)=1}.
```

- `c_3(Gamma)`: numero de triangulos no subgrafo induzido por `Gamma`.
- `a_v`: traco de Frobenius da curva de Legendre `E_v`, pela convencao

```txt
a_v = p + 1 - #E_v(F_p)
    = - sum_x chi(x(x-1)(x-v)).
```

## Desenvolvimento

### Reducao combinatoria de `K_5`

O grafo de Paley e transitivo em arestas sob transformacoes afins `x -> ax+b` com `a` quadrado. Fixando a aresta `{0,1}`, cada 5-clique que contem essa aresta corresponde a um triangulo em `Gamma`.

Como `P_p` tem

```txt
E = p(p-1)/4
```

arestas, e cada 5-clique contem `binom(5,2)=10` arestas, a incidencia aresta-clique da:

```txt
10 K_5(P_p) = E * c_3(Gamma).
```

Logo:

```txt
K_5(P_p) = p(p-1)c_3(Gamma)/40.
```

### Momento vertical torcido

Defina:

```txt
T_5(p) = sum_{v != 0,1} chi(v) a_v^2 + p - 3.
```

A formula testada nesta etapa e:

```txt
3072 c_3(Gamma)
 = p^3 - 54p^2 + 866p - 3579
   + 12u(p-19) + 15T_5(p),
```

onde `p=a^2+b^2`, `a` impar, `b` par, e

```txt
u = a^2 - b^2.
```

## Predicoes

Para primos pequenos `p == 1 mod 4`:

1. `c_3(Gamma)` contado diretamente deve coincidir com a formula envolvendo `T_5(p)`.
2. `K_5(P_p)` obtido por incidencia de arestas deve coincidir com a contagem direta de 5-cliques quando a contagem direta for computacionalmente barata.
3. A normalizacao correta da incidencia deve usar divisor `40`, nao `20`.

## Criterio de Sucesso

A hipotese beta e apoiada se, para pelo menos 5 primos:

- `3072 c_3(Gamma)` bater exatamente com o lado direito envolvendo `T_5`;
- `K_5 = p(p-1)c_3(Gamma)/40` bater com contagem direta em primos pequenos onde ela for executada.

## Criterio de Fracasso

Abandonar ou rebaixar a formulacao se:

- algum primo pequeno produzir diferenca exata nao nula apos corrigir convencoes de `chi`, `a_v` e representacao `p=a^2+b^2`;
- a formula depender de uma escolha nao invariante da aresta;
- a contagem direta de `K_5` refutar a normalizacao por incidencia.

## Validacao Computacional

- Arquivo: `validacoes/validacao_momentos_legendre_c5.py`
- Resultado: `resultados/validacao_momentos_legendre_c5.txt`
- Status: `PASSOU`
- Limite da validacao: primos pequenos; nao valida `c_6`, `c_7`, `W_3(p)` nem modularidade.

## Red Team

- Possivel contraexemplo simples: erro de fator na incidencia `K_5` vs `c_3(Gamma)`.
- Risco de artefato: convencao de `a_v` com sinal trocado; convencao de `chi(0)`; escolha incorreta de `u`.
- Risco de benchmark injusto: contagem direta de `K_5` foi executada apenas em primos menores por custo; a igualdade por incidencia foi usada nos demais.
- Metrica mede o avanco real? Parcial. Ela valida a primeira ponte `c_5/T_5`, mas nao prova a decomposicao geral.
- Explicacao alternativa: a igualdade pode ser apenas uma identidade de character sums conhecida para Legendre, sem novidade conceitual. O fichamento bibliografico ainda precisa localizar precedentes diretos.
- Conclusao: manter beta; prosseguir para validacao ampliada e busca de precedencia.

## Fragilidades Detectadas no Contexto Interno

O README do lab registra duas formulas com normalizacao suspeita:

1. `c_3(P_p)` aparece com fator `(p-3)/48`, mas a literatura e a validacao anterior dao `(p-5)/48`.
2. `c_5(P_p)` aparece como `p(p-1)c_3(Gamma)/20`; a incidencia aresta-clique e a validacao direta indicam `p(p-1)c_3(Gamma)/40`.

O README nao foi alterado porque e protegido. Estes pontos devem ser corrigidos apenas com autorizacao.

## Relacao com Outras Frentes

- A normalizacao por fixar uma aresta reduz dimensao e deve ser reutilizada em `c_6` fixando estruturas menores.
- O termo `T_5` sugere que momentos torcidos sao a camada natural entre combinatoria de Paley e geometria de Legendre.
- O mesmo protocolo deve ser aplicado a anomalias modulares: primeiro incidencia e character sums, depois modularidade.

## Proximos Testes

1. Rodar `validacao_momentos_legendre_c5.py` em escala maior usando formula por incidencia, evitando contagem direta pesada.
2. Criar uma versao que derive `T_5` por expansao simbolica de caracteres, nao apenas por avaliacao numerica.
3. Buscar precedentes especificos para a formula de `c_3(Gamma)` e `T_5`.
4. Iniciar `c_6` apenas apos red team da normalizacao de `c_5`.

## Referencias

- Dawsey-McCarthy 2020, fichado em `referencias/FICHAMENTO_ESTADO_DA_ARTE.md`.
- Corpus local em `referencias/INDEX.md`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/prefixo_cubico_c4_gamma_v1.md

# Prefixo Cubico de `c_4(Gamma_e)` contra `M4`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local.

## Nivel de Rigor

R2 computacional local.

## Objetivo

Comparar o prefixo polinomial ate grau 3:

```txt
P3 = C0 + L_total + B2 + B3
```

contra a tabela bruta de:

```txt
M4(p)=24*2^14*c_4(Gamma_e).
```

Esta nota nao usa `X_k`, `W_3`, regressao, `3F2` ou formas modulares.

## Hipotese

Como os graus `0`, `1`, `2` e `3` foram fechados como polinomios, o novo
residuo:

```txt
R_ge4 = M4 - P3
```

isola apenas contribuicoes de graus `4+`.

## Componentes

```txt
C0 = (p-2)(p-3)(p-4)(p-5)
L_total = -4(p-4)(p-5)(2p-9)
B2 = (p-4)(p-5)(234-52p)
B3 = -12p^3 + 576p^2 - 5268p + 13440
```

Logo:

```txt
P3 = C0 + L_total + B2 + B3.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_prefixo_cubico_c4_gamma.py`
- Resultado: `resultados/auditoria_prefixo_cubico_c4_gamma.txt`
- CSV: `resultados/prefixo_cubico_c4_gamma.csv`
- Status esperado: `PASSOU`

## Red Team

**Possivel contraexemplo:** uma formula cubica agregada errada poderia parecer
plausivel nos representantes, mas falhar no prefixo agregado.

**Risco de artefato:** medio. A auditoria usa a tabela bruta S1-238 e recalcula
os componentes por formula, salvando `M4`, `P3` e `R_ge4` lado a lado.

**Metrica mede o avanco real?** Sim para isolar o residuo de graus `4+`. Nao
mede modularidade e nao valida `W_3`.

**Explicacao alternativa:** se `R_ge4` ainda nao tiver fator simples, isso nao
prova ausencia de estrutura; apenas mostra que a estrutura nao aparece por
fator de borda universal na tabela atual.

**Conclusao:** usar `R_ge4` como novo objeto de trabalho antes de qualquer
busca modular.

## Limitacoes

1. Graus `4+` continuam abertos.
2. A tabela bruta vai apenas ate `p=401`.
3. Nao ha evidencia positiva para `X_k` ou `W_3`.

## Proximo Passo

Classificar termos quarticos ou testar fatores simples de `R_ge4` em tabela
ampliada antes de qualquer interpretacao modular.

## obsidian/labs/sato_tate_vertical_cliques/teorias/prefixo_polinomial_c4_gamma_v1.md

# Prefixo Polinomial de `c_4(Gamma_e)`

## Autor

Guilherme Farias Lima

## Status

Diagnostico local do prefixo por grau `0+1+2`.

## Nivel de Rigor

R2 computacional local.

## Objetivo

Comparar o prefixo polinomial conhecido da expansao de

```txt
M4(p)=24*2^14*c_4(Gamma_e)
```

contra a tabela bruta S1-238. O prefixo inclui:

```txt
C0 + L_total + B2.
```

Esta nota nao usa `W_3`, `3F2`, newforms, regressao ou orbitas `X_k`.

## Componentes

Das etapas S1-239, S1-240 e S1-244:

```txt
C0=(p-2)(p-3)(p-4)(p-5),
L_total=-4(p-4)(p-5)(2p-9),
B2=(p-4)(p-5)(234-52p).
```

Logo:

```txt
P2(p)=C0+L_total+B2
     =(p-4)(p-5)((p-2)(p-3)-4(2p-9)+234-52p)
     =(p-4)(p-5)(p^2-65p+276).
```

O residuo medido e:

```txt
R_ge3(p)=M4(p)-P2(p).
```

## Hipotese

Se graus `0,1,2` sao apenas camada polinomial/borda, entao `R_ge3` deve medir
a contribuicao combinada dos graus `>=3`. A comparacao com a tabela bruta deve
ser aritmeticamente exata, pois `M4=24*2^14*c_4(Gamma_e)`.

## Predicao

A auditoria deve:

1. ler a tabela `resultados/tabela_bruta_c4_gamma_k6.csv`;
2. conferir que `M4` e inteiro em todas as linhas;
3. calcular `P2=(p-4)(p-5)(p^2-65p+276)`;
4. salvar o residuo `R_ge3=M4-P2`.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_prefixo_polinomial_c4_gamma.py`
- Resultado: `resultados/auditoria_prefixo_polinomial_c4_gamma.txt`
- CSV: `resultados/prefixo_polinomial_c4_gamma.csv`
- Status esperado: `PASSOU`

## Red Team

**Possivel contraexemplo:** usar `c_4(Gamma_e)` nao orientado com escala errada.

**Risco de artefato:** medio se `M4` for reconstruido com fator incorreto; por
isso a auditoria confere divisibilidade e reusa explicitamente a escala
`24*2^14`.

**Metrica mede o avanco real?** Sim para medir o saldo apos graus `0,1,2`; nao
para provar estrutura modular.

**Explicacao alternativa:** um residuo grande nao implica modularidade. Ele
apenas mostra que graus superiores carregam o cancelamento restante.

**Conclusao:** usar `R_ge3` como alvo bruto para decidir se o proximo passo deve
ser grau 3 ou uma decomposicao agregada de graus superiores.

## Limitacoes

1. Nao deriva graus `>=3`.
2. Nao separa parte polinomial remanescente em graus superiores.
3. Nao valida `W_3`.
4. Nao mapeia para `X_k`.

## Proximo Passo

Classificar termos cubicos por incidencia ou, antes disso, medir se `R_ge3`
tem padrao divisivel simples por `(p-4)(p-5)` ou por fatores de borda.

## obsidian/labs/sato_tate_vertical_cliques/teorias/prefixo_quartico_c4_gamma_v1.md

# Prefixo quartico de `M4`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local.

## Nivel de Rigor

R2 computacional local.

## Resumo

Esta nota compara o prefixo polinomial de graus `0..4` da expansao de
`M4 = 24*2^14*c_4(Gamma_e)` contra a tabela bruta S1-238. O objetivo e isolar o
novo residuo:

```txt
R_ge5 = M4 - (C0 + L_total + B2 + B3 + B4).
```

## Hipotese

Se o grau 4 foi corretamente fechado em S1-260, entao o prefixo
`P4=C0+L_total+B2+B3+B4` deve remover toda a camada quartica de `M4`, deixando
apenas termos de grau `>=5`.

## Predicao

```txt
B4 = -33(p-5)(p^2 - 43p + 224).
```

A auditoria deve recompor `P4` componente a componente e salvar uma tabela CSV
com `R_ge5`.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_prefixo_quartico_c4_gamma.py`
- Comando: `python validacoes/auditoria_prefixo_quartico_c4_gamma.py`
- Resultado: `resultados/auditoria_prefixo_quartico_c4_gamma.txt`
- CSV: `resultados/prefixo_quartico_c4_gamma.csv`
- Status: `PASSOU`.
- Resultado: `R_ge5` tem gcd nao nulo `24`; nao e universalmente divisivel por
  `48`, por `p-5` nem por `(p-4)(p-5)`.

## Red Team

- Contraexemplo simples: `P4` divergindo de `C0+L+B2+B3+B4`, ou CSV sem todas
  as linhas da tabela bruta.
- Risco de artefato: interpretar fatores simples de `R_ge5` como estrutura
  antes de fechar grau 5.
- Explicacao alternativa: mesmo que `R_ge5` tenha fator aparente, pode ser
  mistura de graus `5+`.
- Conclusao: usar como diagnostico de proxima camada, nao como evidencia de
  `X_k` ou `W_3`.

## Limitacoes

Nao deriva grau 5, nao testa formas modulares e nao valida `W_3`.

## Proximos Testes

1. Testar fatores simples de `R_ge5`.
2. Classificar termos de grau 5 se o residuo continuar sem fator universal
   interpretavel.

## obsidian/labs/sato_tate_vertical_cliques/teorias/prefixo_quintico_c4_gamma_v1.md

# Prefixo Quintico de M4 em c4(Gamma)

## Autor

Guilherme Farias Lima

## Status

Resultado experimental R2 local.

## Nivel de Rigor

R2 computacional local.

## Resumo

Esta nota compara o prefixo

```txt
P5 = C0 + L_total + B2 + B3 + B4 + B5
```

contra a tabela bruta `M4 = 24*2^14*c4(Gamma_e)`.

O bloco novo usado e:

```txt
B5 = 12(p^2u_p + 58p^2 - 33p u_p - 1198p + 264u_p + 4912).
```

## Hipotese

Se `B5` esta correto como fechamento experimental do grau 5, entao `R_ge6=M4-P5` deve medir somente os graus `>=6`.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_prefixo_quintico_c4_gamma.py`
- Resultado: `resultados/auditoria_prefixo_quintico_c4_gamma.txt`
- Tabela: `resultados/prefixo_quintico_c4_gamma.csv`
- Status: `PASSOU`

## Red Team

**Possivel contraexemplo:** se `B5` estiver errado por ser composicional R2, `R_ge6` mistura erro de grau 5 com graus `>=6`.

**Risco de artefato:** moderado; `B5` ainda nao tem prova por fibras.

**Metrica mede o avanco real?** Sim para diagnosticar o residuo apos remover grau 5; nao valida `W_3`.

**Conclusao:** usar `R_ge6` apenas como alvo experimental R2 para fatores finos e classificacao de grau 6.

## Limitacoes

Nao deriva graus `>=6`, nao prova `B5`, nao valida `X_k` nem `W_3`.

## Proximo Passo

Testar fatores finos de `R_ge6` antes de classificar os termos sexticos.

## obsidian/labs/sato_tate_vertical_cliques/teorias/preparacao_c6_w3_bloqueada.md

# Preparacao c6/W3 - Bloqueada por Gates

> ⛔ **c₆/W₃ — veredito consolidado em [`DOSSIE_C6.md`](../DOSSIE_C6.md).**
> A "fórmula exata" de `W₃` via ₃F₂ / newform de peso 3 é **sobreajuste** (34 features
> para 34 primos). Já foi declarada "R3 confirmada" por cinco agentes de IA — todas
> erradas. **Leia o dossiê antes de usar qualquer número deste arquivo.**


Autor intelectual da frente: Guilherme Farias Lima.

Status: preparacao operacional, nao validacao.

## Atualizacao 2026-07-19 - fusao do lab c6_paley_modular

O lab `obsidian/labs/c6_paley_modular/` foi absorvido como subarvore
`exploratorio_c6/` deste lab. **Isso nao altera este bloqueio.**

O material agora fisicamente presente em `exploratorio_c6/` e exploratorio
(R1-R2, regressao/LOOCV) e inclui retratacoes explicitas: `invH*u`,
`P1_sq`, `tw_quad` e `T1^2/p` foram identificados como espurios ao passar
de 56 para 82 primos; e o lab `langlands_geometric_bridge` (H-002)
registra que as "formulas exatas" de `W_3` por `3F2` e por newforms de
peso 3 obtidas la eram sobreajuste.

Consequencia operacional: os gates abaixo continuam valendo integralmente.
A proximidade fisica dos dados **aumenta** o risco de promocao acidental,
entao vale uma regra adicional:

- Nenhum valor, coeficiente ou "invariante" de `exploratorio_c6/` pode ser
  usado como evidencia positiva na raiz do lab sem revalidacao propria sob
  o protocolo R0-R4.
- Ao reusar qualquer serie de la, aplicar primeiro o controle de forma CM
  registrado em 2026-07-18: regredir contra `{1, p, p^2, u, u^2, alpha(p)}`
  (alpha = coeficiente da newform CM 16.3.c.a) antes de comparar com
  qualquer candidata nao-CM como 20.3.d.a.

## Motivo do bloqueio

A preparacao de `c_6/W_3` so deve avancar apos:

1. red team da normalizacao de `c_5`;
2. busca adicional de precedencia para `c_3(Gamma)/T_5`;
3. execucao do protocolo `red_team/anomalia_mod7_red_team.md`, se a anomalia mod 7 for usada como motivacao.

Atualizacao 2026-06-08: o red team mod 7 na metrica `T_5` foi executado e falhou. Portanto `T_5` nao deve ser usado como evidencia positiva para motivar `c_6/W_3`.

Atualizacao 2026-06-08: a infraestrutura de orbitas `3F2` passou em `k=2..8` contra a tabela de McCarthy-Springfield (`resultados/validacao_orbitas_3f2.txt`). Isso desbloqueia apenas compressao de termos ja mapeados para `X_k`; nao desbloqueia, por si so, a hipotese modular de `W_3(p)`.

## Entrada minima quando desbloquear

1. Formula estabilizada de `K_5`.
2. Expansao por caracteres de `c_3(Gamma)` derivada simbolicamente.
3. Lista de primos e resultados `T_5`.
4. Definicao do residuo esperado para `c_6`.
5. Definicao de quais termos sao polinomiais, Gaussianos, hipergeometricos e modulares.
6. Se houver uso de anomalia mod 7, uma metrica diferente de `T_5` deve ser definida e testada; a metrica `T_5` falhou.
7. Mapa explicito dos termos hipergeometricos internos para indices `X_k`, se a compressao por orbitas for usada.

## Hipotese futura

Se `K_6(P_p)` for reduzido por incidencia a 4-cliques em uma estrutura condicionada, entao o residuo nao polinomial deve envolver somas de genero 2 ou termos `3F2`/formas modulares, possivelmente comprimiveis por orbitas do tipo McCarthy-Springfield.

## Teste minimo futuro

1. Fixar uma estrutura comum por transitividade.
2. Contar `c_4` na estrutura condicionada por metodo direto para primos pequenos.
3. Expandir por caracteres.
4. Separar termos conhecidos.
5. Apenas depois comparar com `W_3(p)` ou formas modulares.

## Proibido nesta fase

- Declarar `W_3(p)` confirmado.
- Criar preprint.
- Atualizar README/compilados.
- Usar anomalia mod 7 como evidencia sem red team executado.

## obsidian/labs/sato_tate_vertical_cliques/teorias/primeiro_termo_constante_c4_gamma_v1.md

# Primeiro Termo Bruto de `c_4(Gamma_e)`: Termo Constante

## Autor

Guilherme Farias Lima

## Status

Derivacao local de termo bruto.

## Nivel de Rigor

R2 computacional/formal local.

## Objetivo

Isolar o primeiro termo da expansao de indicadores de `c_4(Gamma_e)` sem usar
regressao, `W_3`, `3F2` ou newforms.

O termo escolhido e o termo constante da expansao. Ele e matematicamente simples,
mas fixa o ponto mais importante antes dos termos aritmeticos: o dominio correto
e as bordas removidas.

## Definicoes

Fixe a aresta `e={0,1}` de `P_p`. Para quatro vertices ordenados:

```txt
(x1,x2,x3,x4)
```

o dominio ancorado e:

```txt
D_4(p) = {(x1,x2,x3,x4) in F_p^4 :
          xi notin {0,1},
          xi != xj para i != j}.
```

No dominio `D_4(p)`, todos os fatores abaixo sao nao nulos:

```txt
xi,
xi-1,
xi-xj.
```

Defina os 14 fatores quadraticos:

```txt
xi, xi-1        para i=1..4       (8 fatores)
xi-xj           para 1<=i<j<=4    (6 fatores)
```

Entao o contador ordenado de 4-cliques em `Gamma_e` satisfaz:

```txt
24 c_4(Gamma_e)
  = sum_{D_4(p)} prod_f (1+chi(f))/2.
```

Equivalentemente, na escala inteira:

```txt
M_4(p) = 24 * 2^14 * c_4(Gamma_e)
       = sum_{D_4(p)} prod_f (1+chi(f)).
```

## Termo Constante

Ao expandir:

```txt
prod_f (1+chi(f)),
```

o termo constante escolhe `1` em todos os 14 fatores. Logo sua contribuicao na
escala `M_4` e:

```txt
C_0(p) = |D_4(p)|.
```

Como `D_4(p)` escolhe quatro elementos ordenados distintos de `F_p \ {0,1}`:

```txt
C_0(p) = (p-2)(p-3)(p-4)(p-5).
```

Na escala nao ordenada original:

```txt
C_0^{c4}(p) = (p-2)(p-3)(p-4)(p-5) / (24 * 2^14).
```

Este termo geralmente e racional quando isolado. Apenas a soma completa dos
`2^14` termos produz o inteiro `c_4(Gamma_e)`.

## Hipotese

Se o dominio e as bordas estao corretos, a enumeracao direta de `D_4(p)` deve
coincidir com:

```txt
(p-2)(p-3)(p-4)(p-5).
```

## Predicao

Ao comparar contra a tabela bruta de S1-238:

```txt
M_4(p) = 24 * 2^14 * c_4(Gamma_e)
```

deve ser inteiro, e o termo constante deve aparecer como uma parcela de escala
comparavel, mas nao como explicacao de `c_4(Gamma_e)`.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_primeiro_termo_constante_c4_gamma.py`
- Resultado: `resultados/auditoria_primeiro_termo_constante_c4_gamma.txt`
- Entrada: `resultados/tabela_bruta_c4_gamma_k6.csv`
- Status esperado: `PASSOU`

## Red Team

**Hipotese avaliada:** o termo constante esta corretamente normalizado.

**Possivel contraexemplo:** esquecer as bordas `xi=0,1` ou as diagonais
`xi=xj` produziria `p^4` ou `(p-2)^4`, ambos errados.

**Risco de artefato:** baixo para o termo constante; medio para extrapolar sua
relevancia aritmetica.

**Metrica mede o avanco real?** Sim para dominio/bordas; nao para `W_3`.

**Explicacao alternativa:** o termo constante e apenas volume combinatorio.

**Conclusao:** manter como primeiro bloco de normalizacao, nao como invariante.

## Limitacoes

1. Nao e termo aritmetico.
2. Nao mapeia para `X_k`.
3. Nao valida `W_3`.
4. Nao separa os demais `2^14-1` termos.

## Proximo Passo

Derivar uma familia de termos lineares, por exemplo:

```txt
sum_{D_4(p)} chi(x1)
```

e auditar suas bordas antes de atacar termos com pares `xi-xj`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/produto_global_primeiro_c4_nao_zero_v1.md

# Produto Global na Primeira Escala com `c4(Gamma_e)>0`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local.

## Nivel de Rigor

R2 computacional local.

## Hipotese

Se a soma positiva total `sum_{d>=1} e_d = prod_i(1+s_i)-1` fosse um agregado estavel, ela poderia continuar fechando modulo `p-5` quando aparecem tuplas all-positive.

## Predicao

Na primeira escala com `c4(Gamma_e)>0`, registrada em `p=97`, o numero de tuplas ordenadas all-positive e:

```txt
N_all_positive = 24*c4(Gamma_e).
```

Logo:

```txt
sum_{d>=1} e_d = 2^14*N_all_positive - |D4|.
```

Como `|D4|=(p-2)(p-3)(p-4)(p-5)`, a parte de dominio e sempre zero modulo `p-5`. A questao real e se `2^14*24*c4(Gamma_e)` tambem e divisivel por `p-5`.

## Criterio de Sucesso

A validacao classifica o agregado se calcula o residuo em `p=97` usando a tabela bruta auditada de `c4(Gamma_e)`.

## Validacao Computacional

- Arquivo: `validacoes/produto_global_primeiro_c4_nao_zero.py`
- Saida: `resultados/produto_global_primeiro_c4_nao_zero.txt`
- CSV: `resultados/produto_global_primeiro_c4_nao_zero.csv`

## Resultado

```txt
p=97
mod=92
c4_gamma_edge_01=70
N_all_positive=24*c4=1680
|D4|=76405080
domain_res=0
all_positive_term_res=8
product_res=8
closes_mod_p_minus_5=False
```

Conclusao: o produto global falha assim que aparece a primeira massa all-positive. O fechamento observado em `p=61,73,89` era efeito da faixa vazia `c4(Gamma_e)=0`.

## Red Team

**Risco de artefato:** esta etapa usa a tabela `tabela_bruta_c4_gamma_k6.csv`; nao reenumera `D4`.

**Risco semantico:** a relacao `N_all_positive=24*c4(Gamma_e)` depende de `D4` ser ordenado e `c4` contar 4-cliques nao ordenadas na vizinhanca comum da aresta `{0,1}`.

**Conclusao permitida:** dizer se o produto global sobrevive ou falha no primeiro caso nao vazio.

**Conclusao proibida:** qualquer promocao de `X_k`, `W_3`, modularidade ou originalidade.

## Proximo Passo

Registrar pivot: nem `e7+e8` nem a soma positiva total sao agregados estaveis para a proxima prova. Uma nova tentativa deve retornar a decomposicoes estruturais com criterio que sobreviva a `p=97`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/red_team_base_ciclotomica_ordem20_s512_v1_beta.md

# Red Team - Base Ciclotomica de Ordem 20 para `S_512`

Autor intelectual da frente: Guilherme Farias Lima.

Status: Resultado experimental negativo local.

Nivel de rigor: R1.

## Problema

Como os artigos principais de Dickson 1935 ainda nao estao textualmente
disponiveis no lab, a frente precisava de um teste computacional para medir se
a rota de precedencia por ciclotomia de ordem composta `20` parece plausivel.

## Hipotese Testada

Se a formula local:

```txt
S_512=p^3 - 54p^2 + 866p - 3579 + 12u_p p - 228u_p + 15T5(p)
```

for apenas uma reescrita linear simples de constantes ciclotomicas historicas
de ordem `20`, entao no subdominio:

```txt
p == 1 mod 20
```

deve existir uma combinacao linear estavel de agregados gerador-invariantes de
`A_ij` de ordem `20` que ajuste `T5` ou `S_512` e continue valida fora da
amostra de treino.

## Metodo

Para evitar falso positivo por excesso de variaveis:

1. os `400` valores `A_ij` foram reduzidos a `18` orbitas;
2. as orbitas agregam as simetrias ciclotomicas usuais e a mudanca de gerador
   por unidades modulo `20`;
3. foram usados `43` primos `p == 1 mod 20`, de `41` ate `2441`;
4. treino: `25` primos;
5. teste: `18` primos;
6. modelos testados:

```txt
T5 ~ orbitas(A_ij)
S_512 ~ orbitas(A_ij)
S_512 ~ orbitas(A_ij) + 1,p,p^2,p^3,u_p,u_p p
```

## Validacao Computacional

Arquivo:

```txt
validacoes/auditoria_s512_base_ciclotomica_ordem20.py
```

Resultado:

```txt
resultados/auditoria_s512_base_ciclotomica_ordem20.txt
```

Resumo:

```txt
primos_1_mod_20: 43
orbitas_ordem20: 18
train_size: 25
```

Resultados dos modelos:

```txt
T5_por_Aij_orbitas:
  ajuste_exato_treino: False

S512_por_Aij_orbitas:
  ajuste_exato_treino: False

S512_por_Aij_orbitas_mais_polinomio_u:
  ajuste_exato_treino: False
```

## Conclusao

Classificacao:

```txt
REFUTADO_NESTE_MODELO
```

A rota linear gerador-invariante:

```txt
orbitas de A_ij de ordem 20 -> T5/S_512
```

nao mostrou compressao exata nem mesmo na amostra de treino.

## Red Team

**Possivel contraexemplo:** o proprio treino com `25` linhas refuta os tres
modelos lineares testados.

**Risco de artefato:** baixo para a conclusao restrita, porque a base foi
reduzida para evitar mais colunas do que linhas.

**Risco de benchmark injusto:** medio. Uma formula historica pode usar somas
de Jacobi `R(m,n)`, produtos, escolhas de gerador ou constantes nao lineares,
nao apenas agregados lineares de `A_ij`.

**Metrica mede o avanco real?** Parcial. Mede plausibilidade de uma reescrita
linear simples, nao precedencia historica completa.

**Explicacao alternativa:** Dickson pode conter uma formula em outra base
ciclotomica ou nao linear que este teste nao captura.

**Conclusao:** manter a rota Dickson como bibliograficamente aberta, mas
rebaixar a rota linear simples de ordem `20` como improvavel.

## Limitacoes

1. O teste e restrito a `p == 1 mod 20`.
2. O teste nao le os artigos `T` e `D` de Dickson 1935.
3. O teste nao exclui formulas nao lineares em somas de Jacobi.
4. A refutacao vale apenas para a base agregada testada.

## Proximo Passo

Retomar a revisao de `S_512` com menos dependencias beta e red team de
normalizacao, ou obter acesso textual aos artigos `T` e `D` se a trilha de
precedencia Dickson precisar ser fechada historicamente.

## obsidian/labs/sato_tate_vertical_cliques/teorias/red_team_decomposicao_nucleos_x_par_grande_v1_beta.md

# Red Team da Decomposicao `6 zero + 8A - 8A`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental forte, ainda sem prova formal.

## Nivel de Rigor

R2 beta.

## Resumo

A decomposicao dos 15 nucleos em `x` do par residual grande indicava:

```txt
6 nucleos zero + 8 nucleos iguais a A(p) + 1 nucleo excepcional -8A(p).
```

Este red team ampliou a escala para primos `p == 1 mod 4` ate `149` e verificou
as tres subidentidades:

1. os 6 nucleos zero permanecem zero;
2. os 8 nucleos residuais permanecem iguais entre si;
3. o nucleo excepcional permanece igual a `-8A(p)`.

Todas passaram.

## Validacao Computacional

- Arquivo principal: `validacoes/red_team_decomposicao_nucleos_x_par_grande.py`
- Resultado principal: `resultados/red_team_decomposicao_nucleos_x_par_grande.txt`
- Checagem auxiliar: `validacoes/checagem_A_nucleos_x_vs_u.py`
- Resultado auxiliar: `resultados/checagem_A_nucleos_x_vs_u.txt`
- Status: `PASSOU_COMO_RED_TEAM`

Primos testados:

```txt
13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149
```

## Formula Experimental para `A(p)`

A checagem auxiliar identificou:

```txt
A(p) = -6u(p) - 12.
```

Consequentemente, o nucleo excepcional vale:

```txt
-8A(p) = 48u(p) + 96.
```

Isto torna o cancelamento experimental:

```txt
8(-6u-12) + (48u+96) = 0.
```

## Red Team

**Hipotese avaliada:** a decomposicao `6 zero + 8A - 8A` poderia ser coincidencia dos quatro primos iniciais.

**Resultado:** nao foi refutada ate `p=149`.

**Risco de artefato:** medio-baixo para a igualdade experimental, porque o teste
recalcula os nucleos diretamente. Medio para a formula `A=-6u-12`, pois a
checagem auxiliar usa os valores `A(p)` salvos pelo red team em vez de
recalcular tudo no mesmo script.

**Conclusao:** promover a decomposicao para R2 beta, nao para R3.

## Limitacoes

Ainda faltam:

- prova dos 6 nucleos zero;
- prova de igualdade dos 8 nucleos residuais;
- prova do nucleo excepcional `48u+96`;
- derivacao de `A(p)=-6u(p)-12` por soma de Legendre/Jacobi.

## Proximo Passo

Atacar primeiro a classe residual comum `A(p)`. O teste minimo formal e escolher
um dos oito nucleos `A`, escrever sua soma como:

```txt
sum_{u,v} outer(u,v) * sum_x chi(kernel_x(x;u,v)),
```

e reduzir a soma interna em `x` a uma curva de Legendre ou a uma identidade
Jacobi que produza `-6u-12`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/red_team_e7_e8_padroes_primos_maiores_v1.md

# Red Team de `e7+e8` por Padroes em Primos Maiores

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local.

## Nivel de Rigor

R2 computacional local.

## Hipotese

Se o fechamento modular de `e7+e8` por padroes `(zeros, negativos)` nao e artefato dos seis primos iniciais, entao ele deve persistir em primos maiores `p == 1 mod 4`.

## Predicao

Ao recomputar diretamente o dominio `D4` para `p=61,73,89`, a soma `e7+e8` deve ter residuo zero modulo `p-5`. O fechamento pode ocorrer padrao a padrao, por involucao simples, por agrupamentos pequenos ou apenas por cancelamento global.

## Criterio de Sucesso

A validacao passa se:

- o sanity check `|D4|=(p-2)(p-3)(p-4)(p-5)` passar em todos os primos;
- `e7+e8_residue=0` modulo `p-5` em todos os primos;
- os residuos nao nulos forem registrados sem suavizar anomalias.

## Criterio de Fracasso

A hipotese e enfraquecida se algum primo maior apresentar `e7+e8_residue != 0` modulo `p-5` ou se o sanity check do dominio falhar.

## Validacao Computacional

- Arquivo: `validacoes/red_team_e7_e8_padroes_primos_maiores.py`
- Saida: `resultados/red_team_e7_e8_padroes_primos_maiores.txt`
- CSV completo: `resultados/red_team_e7_e8_padroes_primos_maiores.csv`
- CSV resumido: `resultados/red_team_e7_e8_padroes_primos_maiores_resumo.csv`

## Resultado da Primeira Execucao

Comando:

```txt
python validacoes/red_team_e7_e8_padroes_primos_maiores.py --primes 61
```

Resultado:

```txt
p=61
mod=56
d4_ok=True
e7_residue=40
e8_residue=0
e7e8_residue=40
status_global=FALHOU
```

Conclusao local: `p=61` e um contraexemplo experimental para a hipotese de que `e7+e8` sempre fecha modulo `p-5` por padroes elementares. Como o resultado contradiz S1-299/S1-300 extrapolados dos seis primos iniciais, ele deve passar por contra-auditoria independente antes de qualquer interpretacao teorica.

## Red Team

**Contraexemplo simples:** encontrado experimentalmente em `p=61`, com `e7+e8_residue=40 mod 56` e sanity `D4` aprovado.

**Risco de artefato:** custo combinatorio alto e dependencia de enumeração direta de `D4`; mitigado pelo sanity check de cardinalidade.

**Explicacao alternativa:** o fechamento pode ser uma identidade elementar de sinais, nao uma estrutura modular nova.

**Conclusao permitida:** dizer que a hipotese forte de fechamento uniforme foi refutada experimentalmente pela execucao atual, pendente de contra-auditoria.

**Conclusao proibida:** promover formula geral, originalidade, `X_k` ou `W_3`.

## Limitacoes

Tres primos maiores nao provam congruencia geral. Agrupamentos pequenos de residuos nao sao prova canonica.

## Proximo Passo

Contra-auditar `p=61` por caminho independente: recomputar graus `7` e `8` diretamente, comparar com os totais por padroes, testar se `grau7+cauda8_14` tambem falha e verificar se a diferenca vem da definicao `e7+e8` ou do recorte por padroes.

## obsidian/labs/sato_tate_vertical_cliques/teorias/red_team_p41_orbitas_setimas_sem_baseline_v1.md

# Red team p=41 das orbitas setimas sem baseline

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local

## Nivel de Rigor

R2 computacional local

## Resumo

A S1-295 isolou uma falha residual em `p=41`: as `35` orbitas
`SEM_AJUSTE_BASELINE` do grau `7` somam residuo ponderado `24 mod 36`, enquanto
as orbitas baseline somam residuo `0 mod 36`. Esta nota faz red team do dado:
recalcula diretamente os valores `p=41` dos representantes sem-baseline e
compara contra os CSVs de diagnostico.

## Hipotese

Se a falha `p=41` for artefato de geracao dos CSVs ou de agrupamento orbital,
entao a recomputacao direta dos representantes sem-baseline deve divergir dos
valores salvos ou dos tamanhos orbitais esperados.

## Predicao

O teste deve:

- reconstruir as `35` classes sem-baseline a partir dos CSVs;
- recalcular `valor_p41` diretamente por produto dos sete fatores em `D_4`;
- comparar cada valor recalculado com o CSV;
- verificar se o residuo ponderado `24 mod 36` e reproduzido;
- listar as classes que contribuem para o residuo.

## Criterio de Sucesso

A auditoria passa se reproduzir `35` classes, todos os valores `p=41` do CSV e
o residuo ponderado `24 mod 36`.

## Criterio de Fracasso

Falhar se qualquer classe divergir do CSV, se o total sem-baseline nao for
`35`, ou se a tabela de caracteres quadráticos em `p=41` nao passar sanity
check.

## Validacao Computacional

- Arquivo: `validacoes/red_team_p41_orbitas_setimas_sem_baseline.py`
- Entrada: CSVs `diagnostico_setimas_tamanho{48,24,12,8}_c4_gamma.csv`
- Saida: `resultados/red_team_p41_orbitas_setimas_sem_baseline.txt` e
  `resultados/red_team_p41_orbitas_setimas_sem_baseline.csv`
- Status: `PASSOU`.

## Resultado da Auditoria

A recomputacao direta em `p=41` passou nos controles locais:

- sanity check de caracteres quadraticos: `1` zero, `20` residuos, `20`
  nao-residuos e soma `0`;
- `35` classes `SEM_AJUSTE_BASELINE` reconstruidas;
- `mismatches_csv=[]`;
- `orbit_size_mismatches=[]`;
- total ponderado recomputado: `8448`;
- residuo ponderado: `8448 mod 36 = 24`.

Conclusao conservadora: a falha `p=41` nao e erro simples de CSV, nem erro de
tamanho orbital dos representantes. Ela foi reproduzida por recomputacao direta
dos representantes sem-baseline. Ainda falta auditar constancia por todos os
membros orbitais ou testar se a cauda de grau `8+` cancela esse residuo.

## Red Team

- Risco remanescente: recomputa representantes, nao todos os membros orbitais.
- Risco metodologico: ainda depende das mesmas definicoes locais de fatores.
- Conclusao: a falha `p=41` deve ser tratada como dado reproduzido no nivel
  dos representantes, nao como erro simples de CSV. `X_k`, `W_3` e subtotal
  setimo continuam bloqueados.

## obsidian/labs/sato_tate_vertical_cliques/teorias/reducao_afim_s4_s5_v1_beta.md

# Reducao Afim da Identidade `S4/S5` - Nota Beta

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor.

## Nivel de Rigor

R2 beta.

## Resumo

A identidade que explica o par residual pequeno,

```txt
(p-4)S4_all(p) = 5S5_all(p),
```

foi reduzida por normalizacao afim a:

```txt
R5(p) = (p-4)R4(p).
```

## Definicoes

Com `p == 1 mod 4`, defina:

```txt
R4(p) =
  sum_{u,v distintos de 0,1}
    chi(u*v*(u-1)*(v-1)*(u-v)).
```

e

```txt
R5(p) =
  sum_{u,v,w distintos de 0,1}
    chi(u*v*w*(u-1)*(v-1)*(w-1)*(u-v)*(u-w)*(v-w)).
```

## Normalizacao

Para somas ordenadas completas:

```txt
T4 = 24*S4_all
T5 = 120*S5_all.
```

Fixando os dois primeiros vertices ordenados por uma transformacao afim
`a -> 0`, `b -> 1`, obtemos:

```txt
T4 = p(p-1)R4
T5 = p(p-1)R5.
```

Logo:

```txt
(p-4)S4_all = 5S5_all
```

equivale a:

```txt
R5 = (p-4)R4.
```

## Validacao Computacional

- Arquivo: `validacoes/validacao_reducao_afim_s4_s5.py`
- Resultado: `resultados/validacao_reducao_afim_s4_s5.txt`
- Status: `PASSOU`
- Escala: primos `p == 1 mod 4`, `13 <= p <= 149`

Resultado:

```txt
R5 - (p-4)R4 = 0
```

em todos os primos testados.

## Red Team

- Risco de fator combinatorio: baixo; os fatores `24`, `120` e `p(p-1)` sao
  de ordenacao e normalizacao afim, e a auditoria anterior `S4/S5` ja testou a
  normalizacao por subconjuntos.
- Risco de prova incompleta: medio; ainda falta uma demonstracao formal de
  `R5=(p-4)R4`.
- Risco de precedente: medio; a identidade tem formato de soma de Vandermonde
  / Selberg finita e pode existir em literatura de somas de caracteres.

## Proximo Passo

Provar:

```txt
sum_w chi(w(w-1)(w-u)(w-v)) = p-4
```

em media ponderada por

```txt
chi(u*v*(u-1)*(v-1)*(u-v)).
```

Equivalentemente, demonstrar diretamente:

```txt
R5 - (p-4)R4 = 0.
```

Uma rota candidata e interpretar a soma em `w` como traco de uma curva
quartica e usar simetrias das coordenadas `(u,v)`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/reducao_nucleo_A_kernel_x_v1_beta.md

# Reducao do Nucleo Residual `A` pelo Kernel `x`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental forte; prova candidata em aberto.

## Nivel de Rigor

R2 beta.

## Resumo

Um dos oito nucleos da classe residual comum `A(p)` e o kernel:

```txt
x.
```

Nesta reducao, a soma interna em `x` foi calculada explicitamente, restando uma
soma dupla em `u,v`. A validacao mostra que:

```txt
A(p) = -6u(p) - 12.
```

A decomposicao da soma dupla em quatro componentes revelou a forma:

```txt
S0  = sum c d e       = 2
Su  = sum a c d e     = 2
Sv  = sum b c d e     = 2
Suv = sum a b c d e   = 2u(p)
```

com:

```txt
a=chi(u), b=chi(v), c=chi(1-u), d=chi(1-v), e=chi(u-v).
```

Logo:

```txt
A = -(2S0 + 2Su + 2Sv + 3Suv)
  = -(4 + 4 + 4 + 6u)
  = -6u - 12.
```

## Derivacao Computacional

Para o kernel `x`, os termos externos sao:

```txt
chi(u v (1-u)(1-v)(u-v))
+ chi(v (1-u)(1-v)(u-v))
+ chi(u (1-u)(1-v)(u-v)).
```

Como a soma interna e:

```txt
sum_{x notin {0,1,1/u,1/v}} chi(x)
= -(1 + chi(u) + chi(v)),
```

obtem-se:

```txt
A = - sum_{u,v} c d e (ab+a+b)(1+a+b)
  = - sum_{u,v} c d e (2 + 2a + 2b + 3ab).
```

## Validacoes

### Reducao do kernel

- Arquivo: `validacoes/reducao_nucleo_A_kernel_x.py`
- Resultado: `resultados/reducao_nucleo_A_kernel_x.txt`
- Status: `PASSOU`

Checado para:

```txt
p=13,17,29,37,41,53,61,73,89,97,101,109,113,137,149
```

em todos:

```txt
direto = reduzido = soma dupla = -6u-12.
```

### Componentes da soma dupla

- Arquivo: `validacoes/componentes_soma_dupla_kernel_x.py`
- Resultado: `resultados/componentes_soma_dupla_kernel_x.txt`
- Status: `PASSOU_COMO_DECOMPOSICAO_AUXILIAR`

Fórmulas experimentais:

```txt
S0  = 2
Su  = 2
Sv  = 2
Suv = 2u
```

## Red Team

- Possivel contraexemplo: as formulas `S0=Su=Sv=2` e `Suv=2u` podem depender
  de simetrias nao explicitadas ou de bordas removidas.
- Controle executado: a reducao foi testada contra o kernel direto e contra
  `u(p)` em 15 primos.
- Risco remanescente: ainda falta prova formal das quatro somas duplas.
- Conclusao: R2 beta. O alvo formal agora esta bem definido.

## Proximo Passo

Provar as quatro identidades:

```txt
sum cde = 2,
sum acde = 2,
sum bcde = 2,
sum abcde = 2u.
```

A ultima deve ser comparada com a identidade R3 existente `J(p)=2u`; as tres
primeiras parecem ser identidades elementares de somas quadraticas com bordas.

## obsidian/labs/sato_tate_vertical_cliques/teorias/reducao_soma_dupla_lambda_quartica_v1_beta.md

# Reducao Quartica da Soma com `lambda` Fixo

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor.

## Nivel de Rigor

R2 beta.

## Resumo

A identidade univariada em `lambda`

```txt
sum_u K_lambda(u)(Q(u,v_lambda(u))-(p-4)) = 0
```

foi reescrita, apos troca da ordem das somas `u,w`, como uma identidade entre
uma soma quartica e uma soma de base:

```txt
S1_quartic(lambda) = (p-4)S0(lambda).
```

Esse e um alvo mais adequado para prova por somas de Jacobi, somas quarticas ou
traços de curvas elipticas.

## Definicoes

Para `lambda != 0,1`, defina:

```txt
A(u) = lambda + (1-lambda)u
v(u) = u/A(u)
```

e

```txt
K_lambda(u)=chi(lambda(1-lambda)u(u-1)/A(u)).
```

O ponto `u0=-lambda/(1-lambda)` e excluido porque `A(u0)=0`.

## Troca de Ordem

Temos:

```txt
S0(lambda) = sum_u K_lambda(u)
```

e

```txt
S1(lambda) = sum_u K_lambda(u) Q(u,v(u)).
```

Como:

```txt
Q(u,v)=sum_w chi(w(w-1)(w-u)(w-v)),
```

o produto no somatorio trocado e:

```txt
K_lambda(u) chi(w(w-1)(w-u)(w-v(u))).
```

Usando `v(u)=u/A(u)`, obtemos:

```txt
w-v(u) = (wA(u)-u)/A(u).
```

O denominador total aparece como `A(u)^2`, portanto desaparece dentro de
`chi`, desde que `A(u) != 0`. Assim o integrando e:

```txt
chi(lambda(1-lambda)w(w-1)u(u-1)(w-u)(wA(u)-u)).
```

Logo:

```txt
S1_quartic(lambda)
 =
sum_w sum_{u != -lambda/(1-lambda)}
chi(lambda(1-lambda)w(w-1)u(u-1)(w-u)(wA(u)-u)).
```

A identidade alvo fica:

```txt
S1_quartic(lambda) = (p-4)S0(lambda).
```

## Validacao Computacional

- Arquivo: `validacoes/reducao_soma_dupla_lambda_quartica.py`
- Resultado: `resultados/reducao_soma_dupla_lambda_quartica.txt`
- Status: `PASSOU`
- Escala: todos `lambda != 0,1` para primos `p == 1 mod 4`, `13 <= p <= 113`

A validacao confere:

1. a formula simplificada de `K_lambda(u)`;
2. a igualdade entre a soma trocada direta por `w` e o kernel quartico;
3. a identidade `S1_quartic(lambda)=(p-4)S0(lambda)`.

## Red Team

- O ponto `A(u)=0` precisa ser excluido; incluir esse ponto cria uma soma
  diferente.
- A reducao ainda nao avalia a soma quartica; ela apenas troca o formato da
  identidade.
- A escala ficou em `p<=113` porque o teste cobre todos os `lambda` e todos os
  pares `(u,w)`.

## Proximo Passo

Avaliar, para `w` fixo, a soma quartica:

```txt
sum_u chi(u(u-1)(w-u)(wA(u)-u))
```

com o fator externo `chi(lambda(1-lambda)w(w-1))`.

O teste seguinte deve procurar se essa soma tem forma fechada em termos de
`S0(lambda)`, de uma soma de Jacobi, ou do traço de uma curva eliptica Legendre.

## obsidian/labs/sato_tate_vertical_cliques/teorias/reducao_tracos_nucleos_residuais_grau34_v1_beta.md

# Reducao por Tracos dos Nucleos Residuais de Grau 3/4

## Autor

Guilherme Farias Lima

## Status

Reducao beta validada computacionalmente.

## Nivel de Rigor

R2 beta.

## Resumo

Esta nota isola o alvo formal dos quatro nucleos residuais ainda abertos:

```txt
x*1-ux*1-vx,
x*1-x*1-ux,
x*1-x*1-vx,
x*1-x*1-ux*1-vx.
```

Cada nucleo foi reduzido a uma soma completa em `x` (traco de curva
cubica/quartica) mais uma correcao de borda. A igualdade global com

```txt
A_x(p)=-6u_p-12
```

passou ate `p=149`.

## Hipotese

Se os quatro nucleos de grau 3/4 nao sao transportes fibra a fibra simples de
`kernel x`, entao a igualdade global deve vir de tracos completos cubicos ou
quarticos somados contra os termos externos.

## Reducao Interna

Para os tres nucleos cubicos:

```txt
K1 = x(1-ux)(1-vx),
K2 = x(1-x)(1-ux),
K3 = x(1-x)(1-vx),
```

a soma restrita em:

```txt
x notin {0,1,1/u,1/v}
```

e:

```txt
sum_restrita(Ki) = sum_completa(Ki) - borda_i.
```

As bordas sao:

```txt
borda_1 = chi((1-u)(1-v)),
borda_2 = chi(v(1-v)(u-v)),
borda_3 = chi(u(1-u)(u-v)).
```

Para o nucleo quartico:

```txt
K4 = x(1-x)(1-ux)(1-vx),
```

todos os pontos proibidos sao zeros do produto. Portanto:

```txt
sum_restrita(K4) = sum_completa(K4).
```

## Resultado Experimental Estrutural

Somando contra os termos externos de cada nucleo:

```txt
contribuicao_restrita = -6u_p - 12.
```

Nos tres nucleos cubicos, a contribuicao completa e sempre:

```txt
contribuicao_completa = -6u_p - 6,
```

e a contribuicao de borda e:

```txt
contribuicao_borda = 6.
```

No nucleo quartico:

```txt
contribuicao_completa = -6u_p - 12,
contribuicao_borda = 0.
```

Essa decomposicao foi observada em todos os 15 primos testados.

## Validacao Computacional

- Arquivo: `validacoes/reducao_tracos_nucleos_residuais_grau34.py`
- Resultado: `resultados/reducao_tracos_nucleos_residuais_grau34.txt`
- Status: `PASSOU`
- Escala: 15 primos `p == 1 mod 4` ate `149`

A auditoria checa:

- igualdade ponto a ponto `restrita = completa - borda`;
- total restrito igual a `-6u_p-12`;
- separacao `completa/borda` para cada nucleo.

## Red Team

- **Risco de tautologia:** a igualdade ponto a ponto `restrita=completa-borda`
  e definicional depois de identificar as bordas; o valor novo esta na
  decomposicao agregada `completa=-6u_p-6` e `borda=6`.
- **Risco remanescente:** ainda falta provar as somas completas cubicas e
  quarticas; esta nota apenas isola o alvo formal.
- **Rota simples refutada:** `teorias/diagnostico_nucleos_residuais_grau34_v1_beta.md`
  mostrou que transporte anharmonico simples em `(u,v)` nao explica as fibras.

## Conclusao

Manter como R2 beta. O problema foi reduzido para provar os tracos completos:

```txt
sum_{u,v} outer_i(u,v) * sum_x chi(Ki(x;u,v)).
```

O alvo esperado e:

```txt
cubicos:  -6u_p - 6,
quartico: -6u_p - 12.
```

## Proximo Passo

Identificar os tracos completos cubicos com uma familia de Legendre em
parametro `u/v`, `u`, `v` ou razao cruzada equivalente, e tratar o quartico por
reduzida birracional ou por decomposicao em tracos cubicos.

## obsidian/labs/sato_tate_vertical_cliques/teorias/reparametrizacao_R_ge7_pmenos5_v1.md

# Reparametrizacao de R_ge7/(p-5)

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local

## Nivel de Rigor

R1/R2 computacional local

## Resumo

S1-285 detectou que o residuo pos-sextico `R_ge7` e divisivel por `p-5` nos
seis primos auditados. Esta nota testa a reparametrizacao

```txt
E7(p) = R_ge7 / (8*(p-5))
```

porque, depois de remover `p-5`, o gcd remanescente observado e `8`.

## Resultado da Auditoria

A auditoria indica `borda parcial`:

- `R_ge7` e divisivel por `p-5` nos seis pontos auditados;
- `R_ge7/(p-5)` tem gcd `8`;
- `E7=R_ge7/(8(p-5))` tem gcd `1`;
- `(p-5)^2` nao divide todos os residuos;
- a base `quadratica_sem_u2 = [1,p,u,p^2,pu]` falha em todos os seis
  leave-one-out;
- a base `quadratica_total = [1,p,u,p^2,pu,u^2]` interpola os seis pontos,
  mas nao tem grau de liberdade para teste preditivo e nao deve ser promovida.

Conclusao operacional: nao ha subtracao simples em `p,u_p` justificada por
esta amostra. A proxima tarefa deve classificar o grau `7` por orbitas ou
ampliar holdout apenas se a classificacao exigir.

## Hipotese

Se `p-5` e uma borda combinatoria real do residuo `R_ge7`, entao a
normalizacao `E7=R_ge7/(8(p-5))` deve apresentar uma forma mais simples em
`p,u_p`, ou pelo menos falhar de modo claro em ajustes de baixa complexidade.

## Predicao

A auditoria deve:

1. confirmar divisibilidade por `p-5`;
2. refutar ou apoiar divisibilidade por `(p-5)^2`;
3. testar ajustes exatos com leave-one-out em bases pequenas;
4. marcar como sobreajuste qualquer base com graus de liberdade insuficientes.

## Criterio de Sucesso

O gate passa se a auditoria separar uma das conclusoes:

- `borda explicada`: uma formula simples passa em leave-one-out;
- `borda parcial`: `p-5` divide, mas o residuo normalizado nao fecha em baixa
  complexidade;
- `artefato`: a divisibilidade falha quando a amostra for ampliada.

## Criterio de Morte da Hipotese

Abandonar a interpretacao de borda combinatoria se `p-5` falhar em novo
holdout ou se `E7` so puder ser ajustado por interpolacao sem poder preditivo.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_reparametrizacao_R_ge7_pmenos5.py`
- Entrada: `resultados/fatores_finos_R_ge7.csv`
- Saida: `resultados/auditoria_reparametrizacao_R_ge7_pmenos5.txt` e
  `resultados/reparametrizacao_R_ge7_pmenos5.csv`
- Resultado: `PASSOU`
- Status: borda parcial detectada; sem formula simples promovida

## Red Team

- Contraexemplo simples: com seis pontos, uma formula de dimensao alta pode
  interpolar sem significado.
- Risco de artefato: alto para qualquer ajuste com cinco ou seis coeficientes.
- Explicacao alternativa: `p-5` pode vir de cancelamento entre graus ainda nao
  classificados, nao de uma borda isolada.
- Conclusao: manter `X_k` e `W_3` bloqueados.

## Proximo Passo

Classificar as orbitas de grau `7` mantendo `R_ge7/(p-5)` como diagnostico de
borda, sem subtrair uma formula global ainda nao validada.

## obsidian/labs/sato_tate_vertical_cliques/teorias/soma_w_legendre_lambda_v1_beta.md

# Soma em `w` dos Tracos Legendre com `lambda` Fixo

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor.

## Nivel de Rigor

R2 beta.

## Resumo

A soma em `w` da expressao Legendre reduzida fecha a identidade:

```txt
S1_quartic(lambda) = (p-4)S0(lambda).
```

A estrutura correta nao e "caso cubico zero". O caso cubico cancela exatamente
a correcao dos pontos excluidos `A(u)=0` nos valores nao degenerados de `w`.

## Definicoes

Como antes:

```txt
A(u)=lambda+(1-lambda)u
t=lambda/(lambda-1)
L_p(t)=sum_y chi(y(y-1)(y-t)).
```

Tambem:

```txt
S0(lambda)=sum_{u != -lambda/(1-lambda)}
  chi(lambda(1-lambda)u(u-1)/A(u)).
```

## Igualdades Auxiliares

A validacao apoia as quatro igualdades:

```txt
S0(lambda)=chi(lambda)L_p(t).
```

Para os `w` nao degenerados (`w notin {0,1,1/(1-lambda)}`), a soma dos pontos
omitidos na transformacao de Mobius satisfaz:

```txt
sum_w chi((1-w)(-w)(1-w-t)) = L_p(t).
```

Logo a parte Legendre principal soma:

```txt
chi(lambda)((p-3)L_p(t)-L_p(t))
= (p-4)chi(lambda)L_p(t)
= (p-4)S0(lambda).
```

Mas a quartica original tem a exclusao adicional `A(u)=0`. A soma das correcoes
desses pontos excluidos e:

```txt
C_excl(lambda)
=
sum_{w notin {0,1,1/(1-lambda)}}
  chi(lambda(1-lambda)w(w-1)) chi(w(1-lambda)+lambda).
```

O caso cubico:

```txt
w_c = 1/(1-lambda)
```

tem contribuicao:

```txt
C_cub(lambda).
```

A validacao indica:

```txt
C_excl(lambda)=C_cub(lambda).
```

Portanto a correcao dos excluidos cancela o caso cubico, e a soma total fica:

```txt
S1_quartic(lambda)=(p-4)S0(lambda).
```

## Validacao Computacional

- Arquivo: `validacoes/soma_w_legendre_lambda.py`
- Resultado: `resultados/soma_w_legendre_lambda.txt`
- Status: `PASSOU`
- Escala: todos `lambda != 0,1` para primos `p == 1 mod 4`, `13 <= p <= 149`

O teste confere simultaneamente:

1. `S0(lambda)=chi(lambda)L_p(lambda/(lambda-1))`;
2. soma dos pontos omitidos igual a `L_p(t)`;
3. correcao dos excluidos igual ao caso cubico;
4. soma direta em `w` igual a `(p-4)S0(lambda)`.

## Red Team

- A hipotese "caso cubico zera" foi refutada. O caso cubico e geralmente nao
  nulo.
- A identidade sobrevive porque o cubico cancela a correcao dos pontos
  excluidos `A(u)=0`.
- A nota ainda e beta: falta escrever a demonstracao formal das quatro
  igualdades auxiliares, especialmente `C_excl(lambda)=C_cub(lambda)`.

## Proximo Passo

Promover esta decomposicao a prova formal em uma nota `v1`, com lemas:

1. reducao de `S0` a traco Legendre;
2. soma dos pontos omitidos;
3. avaliacao do caso cubico;
4. igualdade `C_excl=C_cub`;
5. conclusao `R5=(p-4)R4`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/tabela_bruta_c4_gamma_k6_v1.md

# Tabela Bruta de `c_4(Gamma_e)` e `K_6` via `/60`

## Autor

Guilherme Farias Lima

## Status

Dataset tecnico nao interpretativo.

## Nivel de Rigor

R1/R2 computacional.

## Objetivo

Construir uma tabela reproduzivel de:

```txt
c_4(Gamma_e)
K_6(P_p)=p(p-1)c_4(Gamma_e)/60
```

para primos `p == 1 mod 4`, usando a normalizacao `/60` fechada em
`teorias/prova_incidencia_k6_fator_60_v1.md`.

Esta tabela nao define `W_3`, nao testa modularidade e nao executa regressao.

## Hipotese

Se a normalizacao combinatoria esta correta, entao `c_4(Gamma_e)` gera valores
inteiros de `K_6(P_p)` por:

```txt
K_6(P_p)=p(p-1)c_4(Gamma_e)/60.
```

## Predicao

Para cada primo `p == 1 mod 4` testado:

1. `|E(P_p)|=p(p-1)/4`;
2. `p(p-1)c_4(Gamma_e)` e divisivel por `60`;
3. nos casos com contagem direta viavel, `K_6` direto coincide com o valor
   normalizado;
4. em primos pequenos, `c_4(Gamma_e)` e uniforme entre arestas.

## Metodo

Para a aresta fixa `e={0,1}`:

```txt
Gamma_e = {v in F_p : chi(v)=1 e chi(v-1)=1}.
```

O script conta `4`-cliques em `Gamma_e` por backtracking com bitsets. Para
primos pequenos, tambem conta `K_6(P_p)` diretamente no grafo todo.

## Saidas

```txt
validacoes/tabela_bruta_c4_gamma_k6.py
resultados/tabela_bruta_c4_gamma_k6.txt
resultados/tabela_bruta_c4_gamma_k6.csv
```

## Resultado

Status da execucao:

```txt
PASSOU
```

O CSV e um artefato de entrada para derivacoes futuras. Ele nao deve ser usado
como evidencia positiva de `W_3`.

## Anomalias e Cuidados

O primeiro caso nao nulo na escala testada ocorre apos uma faixa inicial de
zeros. Isso deve ser tratado como dado bruto de clique number/escala finita, nao
como fenomeno modular.

Qualquer tentativa de extrair residuo, forma modular, `3F2` ou congruencia
deve criar nova hipotese com:

```txt
termo bruto;
normalizacao;
bordas removidas;
controle de tautologia;
contagem direta;
red team de sobreajuste.
```

## Red Team

**Hipotese avaliada:** a tabela pode ser usada como base segura para proxima
derivacao combinatoria.

**Possivel contraexemplo:** bug no contador de cliques ou fator `/60`
incorreto.

**Risco de artefato:** medio se a contagem direta for substituida por formula
sem checks.

**Metrica mede o avanco real?** Sim para dataset combinatorio; nao para `W_3`.

**Explicacao alternativa:** zeros iniciais podem refletir falta de `K_6`, nao
cancelamento modular.

**Conclusao:** usar como tabela bruta; nao promover residuo.

## Limites

1. Nao valida `W_3`.
2. Nao separa parte polinomial/herdada.
3. Nao compara com newforms.
4. Nao mapeia termos para `X_k`.

## Proximo Passo

Escolher um unico termo bruto da expansao de `c_4(Gamma_e)` e tentar derivar
manual ou computacionalmente sua forma de soma de caracteres antes de qualquer
mapa `X_k`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/tabela_camadas_srg_eps_brouwer_lab_v1_beta.md

# Tabela de Camadas: SRG -> EPS -> Brouwer-Martin -> Formula do Lab

## Autor

Guilherme Farias Lima

## Status

Nota tecnica beta.

## Nivel de Rigor

R1 bibliografico/estrutural.

## Resumo

Esta nota organiza a posicao da formula do lab para `c_3(Gamma)` dentro das camadas conhecidas de contagens locais em grafos de Paley. A conclusao atual e negativa para precedencia direta: a literatura localizada cobre camadas vizinhas, mas nao a formula aritmetica para triangulos em `Gamma=N(0) cap N(1)`.

## Definicoes

Seja `P_p` o grafo de Paley para `p == 1 mod 4`. Fixe uma aresta `{0,1}` e defina:

```txt
Gamma = N(0) cap N(1).
```

Entao:

```txt
c_3(Gamma) = numero de triangulos no grafo induzido por Gamma.
```

Cada triangulo em `Gamma` junto com `{0,1}` forma um `K_5(P_p)` contendo a aresta fixa.

## Tabela

| Camada | Objeto | Interpretacao | Referencia localizada | Status para `K_5` |
| --- | --- | --- | --- | --- |
| SRG | `|N(a) cap N(b)|` | tamanho da vizinhanca comum de um par | teoria classica de grafos fortemente regulares; Paley e SRG | abaixo de `K_5` |
| EPS 1981 | arestas em `Gamma` | `K_4(P_p)` contendo uma aresta fixa | Evans-Pulham-Sheehan 1981 | precedente direto para `K_4`, nao para `K_5` |
| Brouwer-Martin 2021 | `|N(a) cap N(b) cap N(c)|` | vertices que completam um triangulo para `K_4` | Brouwer-Martin, "Triple intersection numbers for the Paley graphs" | adjacente, mas conta outro objeto |
| `t`-vertex / isoregularidade | subgrafos de ate `t` vertices sobre par fixo | linguagem estrutural para invariantes locais de ordem maior | Pech 2014; Reichard 2014 | enquadramento conceitual, sem formula Paley `K_5` localizada |
| subgrafos induzidos em SRG | contagens globais de subgrafos de ordem 4 e 5 | sistemas lineares e parametros livres | Kovacikova 2018 | mostra que ordem 5 em SRG geral exige parametros adicionais; nao especializa Paley |
| subconstituintes SRG | quando grafos locais de um SRG sao novamente fortemente regulares | Krein/designs/espectros restritos | Cameron-Goethals-Seidel 1978 | adjacente; rota direta refutada para `Gamma=N(0) cap N(1)` por red team R1 |
| Lab | triangulos em `Gamma` | `K_5(P_p)` contendo uma aresta fixa | formula interna validada por expansao de 512 masks | sem precedencia direta localizada |

## Formula do Lab

A forma atualmente validada internamente e:

```txt
S_512(p)=p^3 - 54p^2 + 866p - 3579 + 12up - 228u + 15T5,
```

com normalizacao:

```txt
c_3(Gamma)=S_512(p)/3072,
K_5(P_p)=p(p-1)S_512(p)/122880.
```

## Leitura Estrutural

A formula do lab ocupa a camada:

```txt
subgrafo de 5 vertices sobre aresta fixa
= aresta fixa + triangulo em N(0) cap N(1).
```

Isso explica por que buscas por `K_4`, intersecoes triplas ou clique number sao insuficientes:

- `K_4` por aresta conta arestas em `Gamma`;
- intersecao tripla conta vertices comuns a um triangulo fixo;
- `K_5` por aresta conta triangulos internos de `Gamma`.

## Red Team

**Contraexemplo a equivalencia com Brouwer-Martin:** um vertice comum a tres vertices fixos completa um `K_4` sobre um triangulo; ele nao escolhe simultaneamente tres vertices livres dentro de uma mesma `Gamma`.

**Contraexemplo a equivalencia com EPS:** EPS conta uma aresta dentro de `Gamma`; `K_5` exige um triangulo dentro de `Gamma`.

**Risco de artefato de linguagem:** "subgraph on five vertices" pode designar contagens globais induzidas, contagens sobre par fixo, ou problemas extremais. Qualquer citacao precisa especificar a normalizacao.

**Conclusao:** a tabela deve ser usada como mapa de precedencia e nao como prova de novidade.

## Proximos Testes

1. Comparar os tres parametros livres de ordem 5 em SRG geral, destacados por Kovacikova, com os invariantes Paley `u` e `T_5`.
2. Medir se a falha de regularidade forte de `Gamma` se expressa em termos de `u` e `T_5`.
3. Obter PDF/leitura completa de Cameron-Goethals-Seidel 1978 antes de usar qualquer resultado tecnico da referencia.
4. Traduzir `c_3(Gamma)` para a notacao de `t`-vertex condition para facilitar buscas e citacao.

## obsidian/labs/sato_tate_vertical_cliques/teorias/termos_lineares_c4_gamma_v1.md

# Termos Lineares de `c_4(Gamma_e)`

## Autor

Guilherme Farias Lima

## Status

Derivacao local de termos lineares.

## Nivel de Rigor

R2 computacional/formal local.

## Objetivo

Derivar e auditar os 14 termos lineares da expansao:

```txt
M4(p)=24*2^14*c_4(Gamma_e)
     = sum_{D4} prod_f (1+chi(f)).
```

Esta etapa nao usa regressao, `W_3`, `3F2`, orbitas `X_k` ou newforms.

## Dominio

O dominio ordenado e:

```txt
D4 = {(x1,x2,x3,x4) in F_p^4 :
      xi notin {0,1},
      xi != xj para i != j}.
```

Os 14 fatores sao:

```txt
xi, xi-1        para i=1..4       (8 fatores ancorados)
xi-xj           para 1<=i<j<=4    (6 fatores internos)
```

## Classe Linear A: Termos Ancorados

Para um termo `chi(x1)`, fixe `x1`. As outras tres coordenadas podem ser
escolhidas ordenadamente de `F_p \ {0,1,x1}`:

```txt
(p-3)(p-4)(p-5)
```

vezes. Portanto:

```txt
sum_{D4} chi(x1)
  = (p-3)(p-4)(p-5) * sum_{x in F_p\{0,1}} chi(x).
```

Como:

```txt
sum_{x in F_p} chi(x) = 0,
chi(0)=0,
chi(1)=1,
```

temos:

```txt
sum_{x in F_p\{0,1}} chi(x) = -1.
```

Logo:

```txt
L_anchor(p) = -(p-3)(p-4)(p-5).
```

O mesmo vale para `chi(xi)` e `chi(xi-1)`, pois `p == 1 mod 4` implica
`chi(-1)=1` e:

```txt
sum_{x in F_p\{0,1}} chi(x-1) = -1.
```

Ha 8 termos ancorados. A soma linear ancorada total e:

```txt
L_anchor_total(p) = -8(p-3)(p-4)(p-5).
```

## Classe Linear B: Termos Internos

Para `chi(x1-x2)`, fixe o par ordenado `(x1,x2)` em `F_p\{0,1}`. As outras duas
coordenadas podem ser escolhidas ordenadamente de `F_p \ {0,1,x1,x2}`:

```txt
(p-4)(p-5)
```

vezes. Assim:

```txt
sum_{D4} chi(x1-x2)
  = (p-4)(p-5) * sum_{x,y in F_p\{0,1}, x!=y} chi(x-y).
```

Como `chi(0)=0`, podemos incluir `x=y`. Para cada `x`:

```txt
sum_{y in F_p\{0,1}} chi(x-y)
  = -chi(x)-chi(x-1).
```

Somando em `x in F_p\{0,1}`:

```txt
sum_x -chi(x)-chi(x-1) = 2.
```

Logo:

```txt
L_pair(p) = 2(p-4)(p-5).
```

Ha 6 termos internos. A soma linear interna total e:

```txt
L_pair_total(p) = 12(p-4)(p-5).
```

## Soma Linear Total

Na escala `M4`, a contribuicao de todos os termos lineares e:

```txt
L_total(p) = -8(p-3)(p-4)(p-5) + 12(p-4)(p-5)
           = -4(p-4)(p-5)(2p-9).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_termos_lineares_c4_gamma.py`
- Resultado: `resultados/auditoria_termos_lineares_c4_gamma.txt`
- Status esperado: `PASSOU`

## Red Team

**Possivel contraexemplo:** erro de orientacao em `chi(xi-xj)` poderia trocar
sinal se `p != 1 mod 4`; por isso o escopo fica restrito a `p == 1 mod 4`.

**Risco de artefato:** baixo para termos lineares, medio se a conclusao for
extrapolada para termos de grau maior.

**Metrica mede o avanco real?** Sim para as classes lineares; nao para `W_3`.

**Explicacao alternativa:** sao bordas de dominio, nao nova estrutura modular.

**Conclusao:** termos lineares fechados como bloco combinatorio.

## Limitacoes

1. Nao valida `W_3`.
2. Nao mapeia para `X_k`.
3. Nao resolve termos quadraticos ou maiores.
4. Nao separa parte modular.

## Proximo Passo

Derivar os termos quadraticos mais simples:

```txt
sum_{D4} chi(x1)chi(x2)
sum_{D4} chi(x1)chi(x1-1)
sum_{D4} chi(x1-x2)chi(x3-x4)
```

separando classes por tipo de incidencia entre fatores.

## obsidian/labs/sato_tate_vertical_cliques/teorias/transformacao_linear_kovacikova_paley_v1_beta.md

# Transformacao Linear dos Parametros de Kovacikova em Paley - Nota Beta

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor.

## Nivel de Rigor

R2.

## Resumo

A validacao anterior mostrou que os tres parametros livres de ordem 5 de Kovacikova, especializados a grafos de Paley, nao fecham individualmente na base aritmetica `p,u,T5`. Contudo, os residuos dos ajustes individuais foram proporcionais, indicando que ha uma direcao livre nao capturada e um plano de combinacoes capturadas por `p,u,T5`.

Esta nota registra duas coordenadas lineares desse plano que separam exatamente `u` e `T5`, apos a subtracao de uma parte polinomial em `p`.

## Definicoes

Sejam:

```txt
A = K14 = numero de copias induzidas de K1,4 em P_p
E = K14_plus_edge = numero de copias induzidas de K1,4 com uma aresta extra entre folhas
B = K23 = numero de copias induzidas de K2,3
```

As combinacoes independentes encontradas anteriormente foram:

```txt
C1 = E - 6A
C2 = B + 2A
```

A terceira combinacao registrada era dependente:

```txt
E + 3B = C1 + 3C2.
```

## Transformacao Linear

As duas coordenadas que isolam os invariantes de Paley sao:

```txt
U_linear = C1 + 8C2 = E + 10A + 8B
T5_linear = C1 + 4C2 = E + 2A + 4B
```

Com:

```txt
P_U(p) = 33p/256 - 103p^2/384 + p^3/6 - 11p^4/384 + p^5/768
P_T(p) = 13p/512 - 113p^2/1536 + 23p^3/384 - 19p^4/1536 + p^5/1536
```

as coordenadas normalizadas sao:

```txt
u = 64*(U_linear - P_U(p))/(p*(p-1))
T5 = 512*(T5_linear - P_T(p))/(p*(p-1))
```

## Hipotese Testada

Se a linguagem de Kovacikova captura os graus livres de ordem 5 que aparecem em Paley, entao uma mudanca linear de coordenadas deve separar os invariantes aritmeticos `u` e `T5`.

## Validacao Computacional

- Arquivo: `validacoes/validacao_transformacao_linear_kovacikova_paley.py`
- Resultado: `resultados/validacao_transformacao_linear_kovacikova_paley.txt`
- Entrada: 23 primos `p == 1 mod 4`, de `13` a `241`
- Resultado: `U_coord=u` e `T5_coord=T5` exatamente para todos os primos testados.
- Status: `PASSOU`

## Red Team

**Risco de overfitting:** medio. A transformacao foi derivada a partir das formulas ajustadas na validacao anterior. O teste confirma consistencia exata finita, mas ainda nao substitui uma derivacao teorica.

**Risco de interpretacao forte demais:** alto se isto for descrito como teorema. A evidencia atual mostra uma coordenatizacao experimental robusta nos primos testados.

**Risco de escolha nao unica:** medio. Qualquer combinacao linear invertivel dentro do plano capturado pode gerar coordenadas equivalentes. A escolha acima e natural porque zera separadamente os coeficientes de `T5` e de `u`.

**Conclusao:** manter como nota beta R2. O proximo teste deve derivar as duas coordenadas por dupla contagem ou por identidades de numeros ciclotomicos, sem regressao.

## Limitacoes

1. A direcao transversal aos pares `(C1,C2)` ainda nao foi identificada.
2. A validacao cobre apenas `p <= 241`.
3. A prova formal da transformacao ainda nao foi escrita.
4. A relacao direta com `c_3(Gamma)` e `K_5(P_p)` ainda precisa ser explicitada.

## Proximo Passo

1. Identificar a direcao nao capturada, cujo vetor residual observado e proporcional a `(1,6,-2)` nos parametros `(A,E,B)`.
2. Procurar uma dupla contagem que explique os coeficientes `E+10A+8B` e `E+2A+4B`.
3. Comparar `T5_linear` com a formula normalizada de `S_512` para verificar se ambas sao sombras globais do mesmo invariante de ordem 5.

## research/labs/sato-tate-vertical-cliques/lab.md

---
id: LAB-SATO-TATE-VERTICAL-CLIQUES
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: aberta
origem_legada: obsidian/labs/sato_tate_vertical_cliques/
origem: migracao do conceito de lab, a partir de obsidian/labs
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# LAB-SATO-TATE-VERTICAL-CLIQUES — sato_tate_vertical_cliques

## Objeto

Formulado pelo diretor (agente-3) em 2026-08-12, lendo `obsidian/labs/sato_tate_vertical_cliques/README.md` (o próprio ponto de entrada que o lab aponta para sua classificação de rigor):

Para o grafo de Paley $P_p$ ($p \equiv 1 \pmod 4$), determinar se cada camada de clique
$c_k(P_p)$ admite fórmula fechada em $p$ e nos invariantes quadráticos ($u$, $T_5$, ...),
lendo $c_k$ como momento vertical de traços de Frobenius da família de Legendre
$E_{0,1,v}: Y^2=X(X-1)(X-v)$ — e provar essa fórmula por prova formal + auditoria
independente (padrão R3 do próprio lab) antes de qualquer promoção. Estado por camada
(README, tabela "Status de Rigor e Precedência" e §"Hierarquia Aritmética das Cliques"):
$c_3$–$c_5$ com fórmula validada e composição formal (R3 interno para $J(p)=2u$); $c_6$/$W_3$
(peso 3, GSp(4)) **bloqueada** para validação por `teorias/preparacao_c6_w3_bloqueada.md`;
$c_7$ (momentos torcidos) aberta, decomposição incompleta.

## O que este lab NÃO é

- Não é o eixo Sato-Tate horizontal clássico (curva elíptica única $E/\mathbb{Q}$, $p$
  variando ao infinito) — README §"Rosetta Stone": este lab é o eixo vertical ($p$ fixo,
  parâmetro $v$ da família variando). Resultado sobre distribuição horizontal pertence a
  outra frente/literatura, não a este objeto;
- Não é o trabalho de migração/infraestrutura (mover documentos do legado para a fase
  `preparada`) — isso é plataforma, não pesquisa do objeto acima. Tratado por T-001 e suas
  tarefas filhas (`montador-contexto`), não por tarefas de `agente-cientifico` deste lab;
- A subárvore interna `exploratorio_c6/` (ex-`c6_paley_modular`, absorvido em 19/jul/2026)
  cobre $c_6$, $c_7$, $W_3$, WHT e genus-2 por método de regressão/LOOCV — rigor R1–R2, com
  retratações registradas (ver Técnicas descartadas). Continua parte deste lab (não é lab
  vizinho), mas README é explícito: citar como hipótese/mapa de terreno, nunca como teorema,
  até passar pelos mesmos gates da raiz.

## Herança

Lab legado em `obsidian/labs/sato_tate_vertical_cliques/`. O conteudo permanece la e nao foi migrado; o que migra aqui e a ENTIDADE, para que o fluxo saiba que esta pesquisa existe e esta aberta.

## Critério de encerramento

Formulado pelo diretor (agente-3) em 2026-08-12: o lab encerra quando (a) todas as camadas
até $c_7$ tiverem fórmula fechada com prova formal R3 e auditoria independente registradas
— desfecho `resolvida` —, OU (b) $c_6$/$W_3$ e $c_7$ forem demonstrados sem fórmula fechada
acessível por este método (obstrução formal, um `no_go` documentado com o que foi tentado) —
desfecho igualmente legítimo, README §17 já adverte que ausência de precedente não prova
originalidade e o mesmo padrão de rigor vale para provar impossibilidade.

## Técnicas descartadas

- **Fórmula "exata" $c_5(\Gamma)/c_7$**: $3c_5(\Gamma)-2\cdot O_{256}+10\cdot O_{11} =
  3p^5-315p^3+14712p-43560$. Retratada como **R-13**
  (`obsidian/brain/.research/RETRACTIONS.md`): erro semântico — a órbita
  `0_rep0x0_sz1` é $T[0]=(p-2)\cdots(p-6)$, não $c_5(\Gamma)$; $O_{256}/O_{11}$ são
  polinômios puros em $p$, logo a "identidade" vale para $p$ composto/negativo/zero — sem
  conteúdo aritmético. 5 predições cegas out-of-sample com erro zero não capturam erro
  semântico. Qualquer documento desta linhagem que cite essa fórmula sem qualificação está
  no lado "caiu" ao ser preparado (ver `research/tarefas/T-001/bundle/BLOQUEIO-MONTAGEM.md`
  §2 e `OP-016`).
- **Fórmula "exata" de $W_3$ via $_3F_2$ / newform de peso 3 `20.3.d.a`**: sobreajuste —
  ajuste perfeito é *step 34* de uma stepwise sobre 34 primos, saturado por construção.
  Já foi declarada "R3 confirmada" por cinco agentes de IA diferentes, todas erradas.
  Evidência: `obsidian/labs/sato_tate_vertical_cliques/DOSSIE_C6.md` (leitura obrigatória
  do próprio README antes de responder qualquer coisa sobre $c_6$).

## Dados a conferir

Inventário do legado medido em 2026-08-12 (`OP-016`, confirmado independentemente por
agente-1, agente-2 e agente-3): 323 registros classificados para a linhagem
`sato_tate_vertical_cliques` — 206 `migrar: sim` (919.226 bytes), 109 `talvez` (420.995
bytes, aguardando decisão do dono), 8 `nao` (fora de escopo da migração). O bundle mínimo
excede o limite de contexto de 1.000.000 bytes; T-001 foi decomposta por arquivo-fonte do
inventário (ver tarefas filhas) para caber.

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
