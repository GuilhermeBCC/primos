---
id: bundle:2dfbc6d6-6000-49fd-bcb6-71f7f3b2fd6c:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:2dfbc6d6-6000-49fd-bcb6-71f7f3b2fd6c
---

# Contexto — T-039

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

## obsidian/labs/sato_tate_vertical_cliques/red_team/normalizacao_c5_red_team.md

# Red Team - Normalizacao de K5

Autor intelectual da frente: Guilherme Farias Lima.

Status: red team executado em validacao computacional.

Nivel de rigor: R1.

## Hipotese avaliada

A normalizacao correta entre `K_5(P_p)` e `c_3(Gamma)` e:

```txt
K_5(P_p) = p(p-1)c_3(Gamma)/40.
```

onde `Gamma` e a vizinhanca comum de uma aresta fixa, tomada como `{0,1}`.

## Formula alternativa testada

O README do lab registra:

```txt
K_5(P_p) = p(p-1)c_3(Gamma)/20.
```

Essa formula foi tratada como hipotese alternativa a tentar salvar por notacao orientada ou contagem diferente.

## Argumento combinatorio

O grafo de Paley `P_p`, para `p == 1 mod 4`, tem:

```txt
|E(P_p)| = p(p-1)/4
```

arestas.

Fixe uma aresta `e`. Por transitividade em arestas, o numero de 5-cliques contendo `e` e constante. Se `Gamma_e` e a vizinhanca comum dos dois extremos de `e`, entao cada 5-clique contendo `e` corresponde a um triangulo em `Gamma_e`. Logo:

```txt
incidencias(aresta, 5-clique) = |E(P_p)| c_3(Gamma).
```

Cada 5-clique tem:

```txt
binom(5,2) = 10
```

arestas. Portanto:

```txt
10 K_5(P_p) = (p(p-1)/4)c_3(Gamma)
```

e:

```txt
K_5(P_p) = p(p-1)c_3(Gamma)/40.
```

## Validacao Computacional

- Script: `validacoes/red_team_normalizacao_c5.py`
- Resultado: `resultados/red_team_normalizacao_c5.txt`

O teste faz:

1. checagem de uniformidade de `c_3(Gamma_e)` em todas as arestas para primos pequenos;
2. comparacao de `/40` e `/20` contra contagem direta de `K_5` quando viavel;
3. comparacao de `/40` e `/20` em primos adicionais por incidencia.

## Resultado

O fator `/40` passou.

O fator `/20` falha sempre que `c_3(Gamma)>0`, porque produz exatamente o dobro de `K_5`.

## Conclusao

Manter:

```txt
K_5(P_p) = p(p-1)c_3(Gamma)/40.
```

Tratar `/20` como erro de normalizacao no contexto atual, salvo se uma futura notacao definir `c_3(Gamma)` como metade da contagem aqui usada ou usar cliques/arestas orientadas de forma explicita.

## Limites

- Red team valida normalizacao combinatoria, nao originalidade da formula `T_5`.
- Carlitz 1956 ainda precisa OCR/leitura.
- README nao foi alterado por regra de protecao.

## obsidian/labs/sato_tate_vertical_cliques/red_team/metrica_mod7_t5_residual.md

# Metrica Mod 7 - Residuo de T5

Autor intelectual da frente: Guilherme Farias Lima.

Status: metrica fixada para primeiro red team executavel.

Nivel de rigor: R1.

## Objetivo

Testar a hipotese mod 7 sem usar `c_6/W_3`, ainda bloqueado, usando apenas a camada `c_5/T_5` ja validada em R1.

## Metrica escolhida

Para cada primo `p == 1 mod 4`, calcular:

```txt
T5(p) = sum_{v != 0,1} chi(v) a_v^2 + p - 3
a_v = -sum_x chi(x(x-1)(x-v))
```

Definir:

```txt
y(p) = T5(p)/p
```

Remover por regressao linear os controles:

```txt
1, 1/p, u/p
```

onde:

```txt
p = a^2 + b^2, a impar, b par
u = a^2 - b^2.
```

A metrica final e:

```txt
residuo_T5_mod7(p) = y(p) - y_hat(p).
```

## Por que esta metrica

- Usa uma camada ja validada (`T_5`).
- Evita usar `c_6/W_3`, que ainda esta bloqueado.
- Remove parte de escala e componente gaussiano simples antes de testar mod 7.
- Nao usa os quatro primos suspeitos como definicao da metrica.

## Predicao

Se houver anomalia mod 7 na camada `T_5`, a classe `p mod 7` deve explicar os residuos melhor que shuffles aleatorios e deve permanecer comparavel a congruencias alternativas.

## Criterio de morte nesta metrica

Refutar ou enfraquecer a hipotese mod 7 nesta camada se:

1. o efeito por `p mod 7` nao superar o envelope de shuffle;
2. congruencias alternativas (`mod 8`, `mod 20`, `mod 28`, `mod 56`) explicarem tanto ou mais;
3. os quatro primos citados nao forem outliers na metrica;
4. o sinal depender de apenas uma faixa de `p`.

## Validacao

- Script: `validacoes/red_team_mod7_t5_residual.py`
- Resultado: `resultados/red_team_mod7_t5_residual.txt`

## Limite

Mesmo se esta metrica falhar, isso nao refuta uma anomalia mod 7 em `c_6/W_3`; refuta apenas a formulacao testada na camada `T_5`.

## obsidian/labs/sato_tate_vertical_cliques/red_team/anomalia_mod7_red_team.md

# Red Team - Anomalia Mod 7

Autor intelectual da frente: Guilherme Farias Lima.

Status: protocolo de red team. Nao executado ainda.

Nivel de rigor esperado: R1 para formulacao; R2 somente apos execucao com controles.

## Hipotese avaliada

Certos primos, inicialmente listados como `701, 1093, 1289, 1373`, apresentam desvios sistematicos em uma metrica vertical associada a Sato-Tate/Cliques, e esses desvios poderiam estar relacionados a uma estrutura residual modulo 7.

## Problema de red team

A anomalia pode ser real, mas tambem pode ser:

1. artefato de normalizacao;
2. efeito de outra congruencia mais forte;
3. selecao posterior de exemplos;
4. efeito de tamanho finito;
5. vazamento de uma forma modular/nivel/conductor nao controlado;
6. consequencia do fator incorreto de incidencia ja detectado em `c_5`.

## Pre-condicao obrigatoria

Antes de testar mod 7, definir a metrica residual exata.

Metricas candidatas:

1. residuo normalizado de `c_3(Gamma)` apos remover parte polinomial, Gaussiana e `T_5`;
2. valor normalizado de `T_5(p)`;
3. residuo futuro de `c_6/W_3(p)`;
4. distancia entre distribuicao vertical empirica de `a_v/(2sqrt(p))` e uma referencia.

Sem metrica fixa, a anomalia permanece R0.

## Predicao

Se a anomalia mod 7 for real, entao a metrica residual predefinida deve separar classes `p mod 7` de forma robusta apos controlar:

- `p mod 4`;
- `p mod 8`;
- `p mod 20`;
- `p mod 28`;
- tamanho de `p`;
- termos `u=a^2-b^2`;
- valores de `T_5(p)`;
- possiveis niveis/conductors de formas modulares candidatas.

## Controles obrigatorios

### Controle 1 - Classes aleatorias pareadas

Para cada classe `p mod 7`, amostrar conjuntos aleatorios de primos com o mesmo tamanho e mesma faixa de `p`.

Sucesso da anomalia: classe mod 7 fica fora do envelope de 95% dos controles aleatorios.

Morte da hipotese: classe mod 7 cai dentro do envelope dos controles.

### Controle 2 - Congruencias alternativas

Comparar poder explicativo de:

```txt
p mod 7
p mod 8
p mod 20
p mod 28
p mod 56
p mod nivel_candidato
```

Sucesso da anomalia: `mod 7` explica residuo apos controlar as outras.

Morte da hipotese: outra congruencia explica melhor e elimina o sinal mod 7.

### Controle 3 - Shuffle control

Embaralhar os valores residuais entre primos preservando a distribuicao marginal.

Sucesso da anomalia: sinal real fica significativamente acima do shuffle.

Morte da hipotese: sinal observado e comum no shuffle.

### Controle 4 - Faixas independentes

Testar pelo menos 3 faixas disjuntas de primos.

Exemplo:

```txt
[100, 1000]
[1000, 5000]
[5000, 20000]
```

Sucesso da anomalia: o sinal aparece com mesmo sentido em todas ou quase todas.

Morte da hipotese: sinal aparece apenas na faixa onde foi descoberto.

### Controle 5 - Normalizacao c5 corrigida

Recalcular qualquer metrica derivada de `K_5` usando:

```txt
K_5(P_p) = p(p-1)c_3(Gamma)/40
```

Morte automatica de resultados antigos: se a anomalia dependia do fator `/20`, ela deve ser reclassificada como artefato de normalizacao.

## Numero minimo de realizacoes

Se houver amostragem aleatoria:

- no minimo 20 seeds;
- reportar media ± desvio padrao;
- reportar minimo e maximo.

## Saida minima esperada

```txt
[RED_TEAM_MOD7]
metrica: ...
primos_testados: ...
faixas: ...
controles: ...
classe_mod7_observada: ...
shuffle_media_sigma: ...
congruencia_alternativa_vencedora: ...
status: PASSOU | FALHOU | INCONCLUSIVO
nivel_rigor: R1 | R2
```

## Criterio de morte da hipotese

Abandonar a formulacao "anomalia mod 7" se qualquer um ocorrer:

1. o sinal desaparecer com a normalizacao `/40` de `K_5`;
2. o sinal nao sobreviver a shuffle control;
3. o sinal aparecer em apenas uma faixa;
4. outra congruencia explicar melhor;
5. a metrica residual ainda contiver componente polinomial/Gaussiano nao removido;
6. a conclusao depender dos quatro primos iniciais sem amostra ampliada.

## Execucao R1 - metrica `T_5`

Metrica fixada em `red_team/metrica_mod7_t5_residual.md`.

Script:

```txt
validacoes/red_team_mod7_t5_residual.py
```

Resultado:

```txt
resultados/red_team_mod7_t5_residual.txt
```

Resumo:

```txt
primos_testados: 116
limite_primos: 1500
eta2_mod7: 0.03261406
shuffle_eta2_range: [0.00468462, 0.09248388]
mod7_acima_shuffle_max: False
congruencia_alternativa_vencedora: mod56
status: FALHOU
motivo: efeito_mod7_nao_superou_shuffle
```

Primos suspeitos na metrica `T_5`:

```txt
p=701:  abs_percentile=0.2586
p=1093: abs_percentile=0.5690
p=1289: abs_percentile=0.7931
p=1373: abs_percentile=0.9741
```

Conclusao limitada:

A hipotese mod 7 falhou nesta metrica `T_5/p` residualizada por `1, 1/p, u/p`. Isso nao refuta uma hipotese mod 7 em `c_6/W_3`, mas impede usar a camada `T_5` como evidencia positiva da anomalia.

## Status atual

Executado parcialmente em R1 para a camada `T_5`.

Conclusao operacional: nao usar a anomalia mod 7 como motivacao para `c_6/W_3` com base em `T_5`. Qualquer nova formulacao deve definir outra metrica antes do teste.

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

## obsidian/labs/sato_tate_vertical_cliques/red_team/normalizacao_s512_c3_gamma_red_team.md

# Red Team da Normalizacao S_512 para c_3(Gamma)

## Autor

Guilherme Farias Lima

## Status

Resultado experimental / red team local

## Nivel de Rigor

R1/R2 local, condicionado ao fechamento R3 dos 512 masks.

## Hipotese Avaliada

A soma total dos 512 monomios da expansao de indicadores satisfaz

```txt
S_512(p) = 512 * soma_ordenada_indicadores
         = 3072 * c_3(Gamma),
```

onde `c_3(Gamma)` conta triangulos nao orientados no grafo `Gamma`, vizinhanca comum da aresta fixa `{0,1}` no grafo de Paley.

Com a normalizacao de incidencia ja red-teamed para `K_5(P_p)`, a ponte completa e:

```txt
c_3(Gamma) = S_512(p)/3072
K_5(P_p) = p(p-1)c_3(Gamma)/40
         = p(p-1)S_512(p)/(40*3072).
```

## Predicao

Para os primos testados:

1. `soma_ordenada_indicadores = 6 c_3(Gamma)`;
2. `S_512 = 512 soma_ordenada_indicadores`;
3. `S_512 = 3072 c_3(Gamma)`;
4. `K_5` obtido por `S_512` coincide com a contagem direta quando ela for executada.

## Alternativas Tentadas

1. **Erro de fator 6:** usar `S_512/512` como se fosse `c_3(Gamma)`.
2. **Erro de incidencia:** usar `p(p-1)c_3(Gamma)/20`.
3. **Erro composto:** usar a soma ordenada no lugar de `c_3(Gamma)` ao calcular `K_5`.

Essas alternativas devem falhar em casos com `c_3(Gamma)>0`.

## Validacao Computacional

- Arquivo: `validacoes/red_team_normalizacao_s512_c3_gamma.py`
- Resultado salvo: `resultados/red_team_normalizacao_s512_c3_gamma.txt`
- Entrada: primos `13,17,29,37,41,53,61,73`
- Status esperado: `PASSOU`

## Criterio de Sucesso

A normalizacao sobrevive se todas as igualdades exatas acima tiverem diferenca zero e se as alternativas erradas forem refutadas em pelo menos um caso nao nulo.

## Criterio de Fracasso

Rebaixar a cadeia se algum dos seguintes ocorrer:

1. `S_512/512` nao coincide com a soma ordenada de indicadores;
2. `S_512/3072` nao coincide com `c_3(Gamma)` direto;
3. `K_5` calculado por `S_512` diverge da contagem direta nos primos pequenos;
4. a alternativa `/20` continuar indistinguivel em casos nao nulos.

## Resultado

A validacao passou nos primos testados. As alternativas `S_512/512 = c_3(Gamma)`, incidencia `/20`, e uso da soma ordenada como triangulos nao orientados foram refutadas nos casos nao nulos.

## Conclusao

A normalizacao local correta para a formula fechada dos 512 masks e:

```txt
c_3(Gamma) =
(p^3 - 54p^2 + 866p - 3579 + 12up - 228u + 15T5)/3072.
```

Portanto,

```txt
K_5(P_p) =
p(p-1)(p^3 - 54p^2 + 866p - 3579 + 12up - 228u + 15T5)/122880.
```

## Limitacoes

Este red team valida normalizacao e compatibilidade computacional local. Ele nao prova originalidade historica, nao substitui a derivacao formal dos blocos internos e herda as dependencias do fechamento `512/512`, em especial os elos que usam `J(p)=2u`.

## Proximo Passo

Buscar precedencia historica direta para a formula normalizada `c_3(Gamma)=S_512/3072`, especialmente em Evans-Pulham-Sheehan, Carlitz, Parnami-Agrawal-Rajwade e Katre-Rajwade.

## obsidian/labs/sato_tate_vertical_cliques/red_team/gamma_srg_red_team.md

# Red Team - Gamma=N(0) cap N(1) como Subconstituinte Fortemente Regular

## Autor

Guilherme Farias Lima

## Status

Red team R1 computacional.

## Nivel de Rigor

R1.

## Hipotese Avaliada

`Gamma=N(0) cap N(1)` em `P_p` poderia ser fortemente regular de modo persistente, permitindo explicar `c_3(Gamma)` por teoria classica de subconstituintes fortemente regulares.

## Predicao

Se a rota "subconstituinte SRG" for direta, entao para primos pequenos `p == 1 mod 4`:

1. todos os vertices de `Gamma` devem ter o mesmo grau dentro de `Gamma`;
2. pares adjacentes em `Gamma` devem ter numero constante de vizinhos comuns dentro de `Gamma`;
3. pares nao-adjacentes em `Gamma` devem ter numero constante de vizinhos comuns dentro de `Gamma`.

## Validacao Computacional

- Arquivo: `validacoes/red_team_gamma_srg.py`
- Resultado: `resultados/red_team_gamma_srg.txt`
- Entrada: primos fixos `p == 1 mod 4` ate `193`
- Status: `PASSOU`

Resumo:

```txt
primos_testados: 20
gammas_srg: 3
falhas_srg: [29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149, 157, 173, 181, 193]
falhas_regularidade: [37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149, 157, 173, 181, 193]
```

Casos diagnosticos:

- `p=29`: `Gamma` e regular, mas nao e SRG; pares nao-adjacentes tem contagens comuns distintas.
- `p=37`: `Gamma` ja nao e regular; graus internos `2` e `4` aparecem.
- `p=41`: `Gamma` nao e regular e ja tem triangulos internos, `c_3(Gamma)=5`.

## Conclusao

A rota direta

```txt
Gamma e fortemente regular -> c_3(Gamma) vem de parametros SRG/subconstituinte
```

foi refutada em R1.

Isso nao invalida a formula do lab. Pelo contrario, explica por que `c_3(Gamma)` precisa de informacao aritmetica adicional: `Gamma` nao tem regularidade forte suficiente para que `c_3` seja determinado por parametros SRG locais simples.

## Risco de Artefato

Baixo para a refutacao basica:

- a lista de primos foi fixa, sem crivo;
- `Gamma` foi definido diretamente por simbolos de Legendre;
- a falha aparece em dois niveis independentes: regularidade e constancia de vizinhos comuns.

Limite:

- O teste nao prova uma classificacao completa dos primos onde `Gamma` pode ser SRG;
- O teste nao relaciona quantitativamente a falha de SRG com `T_5(p)`;
- O teste nao substitui leitura completa de CGS 1978.

## Proximo Teste

Medir invariantes de irregularidade de `Gamma`:

```txt
var_grau(Gamma)
distribuicao de vizinhos comuns em pares adjacentes
distribuicao de vizinhos comuns em pares nao-adjacentes
```

e testar se alguma combinacao simples se correlaciona exatamente com `T_5(p)` ou com os tres parametros livres de Kovacikova.

## obsidian/labs/sato_tate_vertical_cliques/red_team/cancelamentos_residuais_t5_linear_red_team.md

# Red Team - Cancelamentos Residuais de `T5_linear`

## Autor

Guilherme Farias Lima

## Status

Red team computacional: refutou a forma forte.

## Nivel de Rigor

R2.

## Hipotese Avaliada

Na classificacao das `31` classes de suporte da expansao de `T5_linear`, quatro classes ficaram residuais:

```txt
00b7
00bb
00ff
03ff
```

Os dados em primos pequenos sugeriam os cancelamentos:

```txt
00b7 + 03ff = 0
00bb + 00ff = 0
```

O risco era que isso fosse apenas artefato de ajuste em poucos primos.

## Teste

Em vez de testar em grafos de Paley, o red team avaliou as funcoes de classe em todos os `2^10` padroes de arestas possiveis de um grafo rotulado em 5 vertices.

Se o cancelamento vale em todos os padroes, ele e uma identidade da funcao booleana usada na expansao de `T5_linear`, anterior a qualquer soma aritmetica.

## Validacao Computacional

- Arquivo: `validacoes/red_team_cancelamentos_residuais_t5_linear.py`
- Resultado: `resultados/red_team_cancelamentos_residuais_t5_linear.txt`
- Entrada: todos os `2^10` padroes de arestas.
- Status: `FALHOU`

## Resultado

Os dois pares **nao** cancelam como funcoes booleanas em todos os padroes:

```txt
pair=(00b7,03ff): 960 falhas em 1024 padroes
pair=(00bb,00ff): 780 falhas em 1024 padroes
```

Logo, o cancelamento observado nos dados de Paley nao e uma identidade puramente booleana da expansao de `T5_linear`.

## Conclusao

O red team refuta a explicacao simples:

```txt
residuais cancelam por identidade booleana universal
```

Se o cancelamento persistir em grafos de Paley, ele deve depender da distribuicao aritmetica dos padroes de arestas em `P_p`, ou de uma simetria especifica dos residuos quadraticos, nao apenas da forma booleana de `w`.

Depois desse red team, a classificacao efetiva deve ser mantida como:

```txt
16 classes zero
10 classes polinomiais
1 classe vertical: 01ef
4 classes residuais com cancelamento numerico observado em Paley, mas ainda nao explicado
```

## Limite

Este teste nao refuta o cancelamento em Paley; ele refuta apenas que o cancelamento seja uma identidade booleana universal. O proximo teste deve medir diretamente os pares residuais em mais primos Paley, ou derivar a simetria aritmetica que forca a soma zero.

## obsidian/labs/sato_tate_vertical_cliques/red_team/identidades_residuais_srg_red_team.md

# Red Team: identidades residuais versus SRG geral

## Autor

Guilherme Farias Lima

## Status

Resultado experimental negativo.

## Nivel de Rigor

R1.

## Hipotese Avaliada

As duas identidades lineares residuais extraidas de `T5_linear`,

- `L_00b7_03ff = 0`
- `L_00bb_00ff = 0`

poderiam ser consequencias gerais das equacoes de ordem 5 para grafos fortemente regulares, no sentido estrutural de Kovacikova.

## Predicao

Se as identidades fossem universais em SRG, entao deveriam zerar em SRGs classicos nao-Paley, nao apenas em grafos de Paley.

## Teste

- Arquivo: `validacoes/red_team_identidades_residuais_srg.py`
- Resultado: `resultados/red_team_identidades_residuais_srg.txt`
- Exemplos testados:
  - controles Paley: `Paley(13)`, `Paley(17)`
  - SRGs nao-Paley: `C5`, `Petersen`, `Rook(4,4)`, `Shrikhande`

O teste reutiliza diretamente os coeficientes por tipo extraidos em
`validacoes/identidade_linear_tipos_residuais_paley.py` e soma as combinacoes
lineares sobre contagens induzidas canonicas de 5 vertices.

## Resultado

Os controles Paley zeraram as duas identidades:

```txt
Paley(13): L_00b7_03ff=0, L_00bb_00ff=0
Paley(17): L_00b7_03ff=0, L_00bb_00ff=0
```

Mas SRGs nao-Paley deram contraexemplos:

```txt
Petersen:   L_00b7_03ff=105/32, L_00bb_00ff=15/16
Rook(4,4): L_00b7_03ff=-39/2,  L_00bb_00ff=-27
Shrikhande: L_00b7_03ff=9/2,   L_00bb_00ff=-3
```

## Conclusao

A forma forte foi refutada: as identidades residuais nao sao identidades
universais de SRG geral.

Isso nao contradiz Kovacikova. Pelo contrario, e compativel com a leitura de
que a ordem 5 em SRG geral tem graus de liberdade. As identidades observadas
em Paley parecem exigir uma especializacao aritmetica adicional, possivelmente
via caracteres quadraticos/ciclotomia, e nao apenas os parametros SRG.

## Red Team

- Contraexemplo simples: Petersen, Rook(4,4), Shrikhande.
- Risco de artefato: baixo para a refutacao, porque os mesmos coeficientes passam nos controles Paley e falham em SRGs padrao.
- Explicacao alternativa: as identidades podem ser combinacoes de equacoes de Kovacikova mais restricoes especificas de Paley.
- Conclusao: refutar universalidade SRG; manter a hipotese Paley como R1 promissora.

## Limitacoes

Este teste nao prova que as identidades sejam novas, nem prova que sejam
exclusivas de Paley. Ele apenas exclui a explicacao mais simples: "sao
equacoes gerais de SRG".

## Proximo Passo

Derivar simbolicamente a classe vertical `01ef` e, em paralelo, buscar uma
prova por soma de caracteres para os cancelamentos residuais Paley.

## obsidian/labs/sato_tate_vertical_cliques/red_team/prova_local_r5_r4_red_team.md

# Red Team: prova local simples de `R5=(p-4)R4`

## Autor

Guilherme Farias Lima

## Status

Resultado negativo exploratorio.

## Nivel de Rigor

R1.

## Hipotese Avaliada

A identidade afim

```txt
R5=(p-4)R4
```

poderia seguir de um cancelamento local simples na soma interna

```txt
Q(u,v)=sum_w chi(w(w-1)(w-u)(w-v)),
```

por exemplo:

1. `Q(u,v)` ser constante igual a `p-4`;
2. haver cancelamento por orbitas anharmonicas de `(u,v)`;
3. haver uma involucao racional simples que preserva `Q(u,v)` e troca o sinal
   do peso

```txt
K4(u,v)=chi(u*v*(u-1)*(v-1)*(u-v)).
```

## Testes Executados

Validacao reproduzivel:

- `validacoes/red_team_prova_local_r5_r4.py`
- `resultados/red_team_prova_local_r5_r4.txt`

### 1. Constancia de `Q(u,v)`

Falhou. Para `p=13`, por exemplo:

```txt
Q(u,v) em {1, -3, 5, -7}
```

Logo `Q(u,v)` nao e constante.

### 2. Cancelamento por orbitas anharmonicas

Foram testadas orbitas geradas por transformacoes padrao:

```txt
x
1-x
1/x
1-1/x
1/(1-x)
x/(x-1)
```

com troca de `u,v`.

Falhou: as somas ponderadas por orbita nao zeram em geral.

### 3. Involucao racional simples

Foi feita busca exploratoria por transformacoes montadas de expressoes simples
em `u,v`, como:

```txt
u, v, 1-u, 1-v, 1/u, 1/v, u/v, v/u,
(1-u)/(1-v), u/(u-1), v/(v-1)
```

O teste procurou pares `(u',v')` com:

```txt
Q(u',v') = Q(u,v)
K4(u',v') = -K4(u,v).
```

Falhou para muitos pares em `p=13,17,29`.

## Conclusao

A prova de `R5=(p-4)R4` provavelmente nao e uma prova por cancelamento local
simples em `(u,v)`.

O caminho mais plausivel e tratar a identidade como uma soma global de
Vandermonde/Selberg finita ou como uma identidade de discriminantes de
polinomios split squarefree.

## Limitacao

Este red team refuta apenas tres mecanismos locais simples testados:
constancia de `Q`, cancelamento por orbitas anharmonicas padrao e busca
exploratoria por candidatos racionais elementares. Ele nao refuta uma
involucao racional mais sofisticada nem uma prova global.

## Proximo Passo

Buscar/provar uma identidade global do tipo:

```txt
sum_{u,v,w} chi(Delta(0,1,u,v,w))
= (p-4) sum_{u,v} chi(Delta(0,1,u,v)).
```

Rotas candidatas:

1. Selberg finita com todos os expoentes `1/2`;
2. relacao de discriminantes de polinomios split;
3. recorrencia de somas de Vandermonde quadraticas.

## obsidian/labs/sato_tate_vertical_cliques/red_team/prova_r5_r4_legendre_red_team.md

# Red Team: Prova Candidata de `R5=(p-4)R4` via Legendre

## Autor

Guilherme Farias Lima

## Status

Red team computacional passou. Revisao formal consolidada ainda pendente.

## Nivel de Rigor

R2 beta, com evidência forte para consolidacao.

## Hipotese Avaliada

A prova candidata:

```txt
teorias/prova_r5_r4_via_legendre_lambda_v1_beta.md
```

pretende demonstrar:

```txt
R5=(p-4)R4
```

por parametrizacao de razao cruzada, reducao a kernel quartico, tracos
Legendre e cancelamento entre caso cubico e pontos excluidos.

## Pontos Auditados

1. Bijeção entre pares ordenados `(u,v)` e coordenadas `(lambda,u)`.
2. Exclusao correta de `u=t=lambda/(lambda-1)`.
3. Igualdade do peso `K_lambda(u)`.
4. Troca de ordem `u,w` e kernel quartico.
5. Parametro de Mobius `t=lambda/(lambda-1)`.
6. Fator de Mobius sem o falso fator extra `w(w-1)`.
7. Ponto omitido `y0=1-w`.
8. Soma dos pontos omitidos.
9. Cancelamento `C_excl=C_cub`.
10. Normalizacao direta `S4/S5` em escala pequena.

## Validacao Reprodutivel

- Arquivo: `validacoes/red_team_prova_r5_r4_legendre.py`
- Resultado: `resultados/red_team_prova_r5_r4_legendre.txt`
- Status: `PASSOU_COMO_RED_TEAM`

Escopo:

```txt
p <= 53 para lemas locais
p <= 37 para auditoria direta S4/S5
```

Saida:

```txt
p=13 falhas=0
p=17 falhas=0
p=29 falhas=0
p=37 falhas=0
p=41 falhas=0
p=53 falhas=0
```

## Achados

### Achado 1 - Bijeção `lambda,u`

Nenhuma falha encontrada. Para pares ordenados válidos:

```txt
lambda = u(1-v)/(v(1-u))
v = u/(lambda+(1-lambda)u)
```

recupera o par original, e a contagem bate com a parametrizacao por
`lambda != 0,1` e `u notin {0,1,t}`.

### Achado 2 - Peso `K_lambda`

Nenhuma falha encontrada. O peso direto:

```txt
chi(u*v*(u-1)*(v-1)*(u-v))
```

bateu com:

```txt
chi(lambda(1-lambda)u(u-1)/A(u)).
```

### Achado 3 - Mobius e Ponto Omitido

Nenhuma falha encontrada com o fator corrigido:

```txt
chi(beta*(w-r)).
```

O red team confirma que a formula sem ponto omitido ou com fator extra
`w(w-1)` nao deve ser usada.

### Achado 4 - Cancelamento Cubico/Excluidos

Nenhuma falha encontrada. O caso cubico nao zera; ele cancela a correcao dos
pontos excluidos `A(u)=0`.

### Achado 5 - Normalizacao Final

A auditoria direta `S4/S5` passou nos primos pequenos testados dentro deste red
team. A normalizacao ja tinha validacao propria ate escala maior.

## Conclusao

O red team computacional nao encontrou erro na prova candidata.

Conclusao operacional:

```txt
manter como R2 beta forte -> criar prova consolidada v1 -> auditar fechamento
```

Nao promover diretamente para R3 neste arquivo, porque a versao consolidada
ainda precisa remover ambiguidades de sinal, explicitar dominio de cada lema e
referenciar a auditoria final em um unico pacote.

## Proximo Passo

Criar:

```txt
teorias/prova_r5_r4_via_legendre_lambda_v1.md
```

com linguagem consolidada, citando este red team e a validacao associada.

## obsidian/labs/sato_tate_vertical_cliques/red_team/orbitas_s3_uv_par_grande_red_team.md

# Red Team das Orbitas `S_3` em `(u,v)` para o Par Grande

## Autor

Guilherme Farias Lima

## Status

Estrategia local refutada.

## Nivel de Rigor

R1.

## Hipotese Avaliada

Apos a parametrizacao:

```txt
u = y/x,   v = z/x,
```

as fibras do par residual grande poderiam cancelar localmente por orbitas da
acao de permutacao dos tres vertices moveis `(x,y,z)`.

## Possivel Contraexemplo

Para cada primo testado, foram calculadas as somas das fibras sobre as orbitas
da acao `S_3` em `(u,v)`.

Se a hipotese local fosse correta, toda orbita teria soma zero.

## Resultado

O teste refutou essa estrategia:

```txt
p= 13 orbitas=  19 total=0 nonzero_orbits= 17 max_abs_orbit= 384
p= 17 orbitas=  35 total=0 nonzero_orbits= 35 max_abs_orbit= 480
p= 29 orbitas= 117 total=0 nonzero_orbits=107 max_abs_orbit= 720
p= 37 orbitas= 199 total=0 nonzero_orbits=175 max_abs_orbit=1728
```

A soma total continua zerando, mas a maioria das orbitas `S_3` tem soma nao
nula.

## Risco de Artefato

Baixo para a conclusao negativa, porque:

- a parametrizacao `u,v,x` ja foi validada contra a soma afim direta;
- as transformacoes `S_3` usadas sao as seis permutacoes de `(x,y,z)`;
- o total por orbitas recompõe a soma global zero.

O risco remanescente e erro na escolha da acao correta: a simetria que cancela
pode envolver mais do que permutar os tres vertices moveis.

## Metrica Mede o Avanco Real?

Sim, para refutar a prova local por `S_3`. Nao mede ainda a existencia de uma
prova por classe anharmonica maior.

## Explicacao Alternativa

O cancelamento pode depender de uma acao projetiva maior, de uma razao cruzada
que mistura `0,1,x,y,z`, ou de uma identidade de soma dupla que so aparece apos
somar varias orbitas `S_3`.

## Conclusao

Nao insistir na estrategia "fibra `(u,v)` + orbita `S_3`". O proximo teste deve
agrupar por invariantes anharmonicos/razao cruzada ou tentar uma troca de ordem
da soma em `x` antes de procurar Legendre univariado.

## obsidian/labs/sato_tate_vertical_cliques/red_team/orbitas_anharmonicas_uv_par_grande_red_team.md

# Red Team das Classes Anharmonicas em `uv` para o Par Grande

## Autor

Guilherme Farias Lima

## Status

Estrategia local por razao cruzada simples refutada.

## Nivel de Rigor

R1.

## Hipotese Avaliada

As fibras da parametrizacao `u=y/x`, `v=z/x` poderiam cancelar quando agrupadas
pela classe anharmonica da razao cruzada:

```txt
lambda = cr(0,1;u,v) = u(1-v)/(v(1-u)).
```

A classe anharmonica considerada foi:

```txt
lambda, 1-lambda, 1/lambda, 1/(1-lambda),
lambda/(lambda-1), (lambda-1)/lambda.
```

## Resultado

O teste reduziu fortemente o numero de blocos, mas nao produziu cancelamento
local:

```txt
p= 13 classes=3 total=0 nonzero_classes=3 max_abs_class=960
p= 17 classes=3 total=0 nonzero_classes=3 max_abs_class=2112
p= 29 classes=5 total=0 nonzero_classes=5 max_abs_class=1920
p= 37 classes=7 total=0 nonzero_classes=5 max_abs_class=4800
```

## Interpretacao

A classe anharmonica simples organiza a soma melhor que orbitas `S_3` em
`(u,v)`, mas nao explica o cancelamento. Em particular, o total global zera
apenas apos somar varias classes anharmonicas.

## Risco de Artefato

Baixo para a conclusao negativa:

- a parametrizacao `uv` foi validada contra a soma afim direta;
- a razao cruzada usada evita denominadores nulos no dominio testado;
- as somas por classe recompõem o total global zero.

Risco remanescente: a razao cruzada correta pode envolver os pontos originais
`0,1,x,y,z`, nao apenas `0,1,u,v`.

## Conclusao

Pivotar. A prova do par residual grande nao deve buscar cancelamento local por
classe anharmonica simples de `cr(0,1;u,v)`.

Proximo teste recomendado: trocar a ordem da soma e estudar os 15 nucleos em
`x` separadamente, procurando somas de Legendre parametrizadas por `(u,v)` ou
identidades de soma dupla.

## obsidian/labs/sato_tate_vertical_cliques/red_team/decomposicao_nucleos_x_par_grande_red_team.md

# Red Team da Decomposicao dos Nucleos `x`

## Autor

Guilherme Farias Lima

## Hipotese Avaliada

A estrutura observada nos 15 nucleos:

```txt
6 zero + 8A - 8A
```

poderia ser artefato de poucos primos.

## Teste

Foi executado:

```txt
validacoes/red_team_decomposicao_nucleos_x_par_grande.py
```

em 15 primos `p == 1 mod 4` ate `149`.

## Resultado

Todas as checagens passaram:

- os 6 nucleos zero permaneceram zero;
- os 8 nucleos residuais permaneceram iguais;
- o nucleo excepcional permaneceu `-8A(p)`;
- a soma total recompôs zero.

Checagem auxiliar:

```txt
A(p) = -6u(p) - 12.
```

## Conclusao

O red team nao refutou a decomposicao. Ela deve ser tratada como R2 beta:
forte o suficiente para orientar prova, mas insuficiente para promocao R3 sem
derivacao formal.

## obsidian/labs/sato_tate_vertical_cliques/red_team/prova_somas_duplas_kernel_x_red_team.md

# Red Team da Prova das Somas Duplas do Kernel `x`

## Autor

Guilherme Farias Lima

## Status

Red team formal concluido.

## Nivel de Rigor

R3 local para as quatro somas duplas usadas no representante `kernel x`.

## Hipotese Avaliada

Para `p == 1 mod 4`, `chi(0)=0`, e

```txt
a=chi(u), b=chi(v), c=chi(1-u), d=chi(1-v), e=chi(u-v),
```

com soma sobre `u,v notin {0,1}` e `u != v`, valem:

```txt
S0  = sum c d e       = 2
Su  = sum a c d e     = 2
Sv  = sum b c d e     = 2
Suv = sum a b c d e   = 2u_p
```

onde `u_p` e o invariante da representacao `p=a_p^2+b_p^2`,
`u_p=a_p^2-b_p^2`.

## Checagens Criticas

### 1. Pontos de borda no Lema 1

A soma completa

```txt
sum_v chi((1-v)(u-v))
```

tem discriminante nao nulo para `u != 1`, logo vale `-1`. Ao restringir
`v notin {0,1,u}`, o termo `v=0` contribui `chi(u)`; os termos `v=1` e `v=u`
zeram. Portanto a soma restrita e `-1-chi(u)`.

Conclusao: passou. A remocao de bordas esta correta.

### 2. Sinal em `v(1-v)(u-v)`

No caractere quadratico:

```txt
v(1-v)(u-v) = v(v-1)(v-u)
```

como polinomio, pois `(1-v)=-(v-1)` e `(u-v)=-(v-u)`. As duas trocas de sinal
cancelam mesmo antes de usar `chi(-1)=1`.

Conclusao: passou. Nao ha erro de sinal nessa passagem.

### 3. Convencao entre `Suv`, `Q(p)` e `J(p)`

Depois de estender por zeros nos pontos `v=0,1,u`,

```txt
Suv = sum_{u,v} chi(u(1-u)v(1-v)(u-v)).
```

Como os sinais em `x(x-1)y(y-1)(x-y)` e
`x(1-x)y(1-y)(x-y)` aparecem em numero par para os fatores `x,y`, esta e a
mesma soma global `J(p)` usada em `teorias/prova_composicao_j_2u_v1.md`.
Essa prova esta classificada como R3 e valida `J(p)=2u_p`.

Conclusao: passou. O elo correto e mais direto como `Suv=J(p)=2u_p`; a
notacao intermediaria `Q(p)` e compativel, mas nao precisa carregar a prova.

### 4. Dependencia do escopo `p == 1 mod 4`

A prova consolidada deve manter o escopo `p == 1 mod 4`, pois o invariante
`u_p` e a prova R3 de `J(p)=2u_p` foram formalizados nesse dominio.

Conclusao: passou com restricao explicita de dominio.

## Riscos Remanescentes

- Esta revisao prova apenas as quatro somas duplas do representante
  `kernel x`.
- Nao prova os outros sete nucleos residuais iguais a `A(p)`.
- Nao prova os seis nucleos zero.
- Nao prova o nucleo excepcional `-8A(p)`.
- A precedencia historica da forma exata do par grande ainda nao foi
  verificada na literatura externa; este red team e interno/formal.

## Conclusao

Promover localmente:

```txt
S0=Su=Sv=2, Suv=2u_p
```

e, por consequencia, o representante `kernel x` satisfaz:

```txt
A_x(p) = -6u_p - 12.
```

Nao promover ainda o fechamento completo do par residual grande `00bb+00ff`.
O proximo gargalo e provar as relacoes entre os 15 nucleos:

```txt
6 zero, 8 iguais a A_x, 1 excepcional igual a -8A_x.
```

## obsidian/labs/sato_tate_vertical_cliques/red_team/metrica_nao_t5_anomalia_mod7_v1.md

# Metrica nao-`T5` para Anomalia Mod 7

## Autor

Guilherme Farias Lima

## Status

Decisao de red team: nenhuma metrica nao-`T5` admissivel foi fixada nesta
sessao.

## Nivel de Rigor

R1 documental/metodologico.

## Objetivo

Reavaliar se a anomalia mod 7 ainda pode ser usada como motivacao depois que a
metrica:

```txt
residuo_T5_mod7 = T5/p residualizado por OLS(1, 1/p, u/p)
```

falhou no red team:

```txt
eta2_mod7=0.03261406
shuffle_eta2_range=[0.00468462, 0.09248388]
mod7_acima_shuffle_max=False
```

## Restricao Central

Uma metrica alternativa nao pode ser apenas reparametrizacao linear de `T5`
apos controlar `p` e `u`.

As seguintes candidatas sao vetadas:

```txt
S_512
c_3(Gamma)
K_5(P_p)
K_4(G_2(p))
```

Motivo:

```txt
S_512 = p^3 - 54p^2 + 866p - 3579 + 12u_p p - 228u_p + 15T5(p)
c_3(Gamma)=S_512/3072
K_5(P_p)=p(p-1)S_512/122880
K_4(G_2(p))=(p-1)S_512/24576
```

Logo, depois de controlar `p` e `u`, todas preservam a mesma informacao de
`T5`. Usar qualquer uma delas como "nao-`T5`" seria tautologico.

## Candidata Externa Testada

A rota de irregularidade de `Gamma` testou:

```txt
variancia de graus internos
variancia de vizinhos comuns em pares adjacentes
variancia de vizinhos comuns em pares nao-adjacentes
suportes dessas distribuicoes
coordenada transversal K14 + 6*K14_plus_edge - 2*K23
```

Resultado:

```txt
status: INCONCLUSIVO
```

Nenhuma metrica simples fechou exatamente em `p,u,T5` fora da amostra, e a
coordenada transversal segue sem interpretacao. Isso nao fornece uma metrica
mod 7 pronta; fornece apenas uma direcao futura.

## Criterio de Morte Aplicado

**Hipotese avaliada:** existe uma anomalia mod 7 aproveitavel para guiar
`c_6/W_3`.

**Criterio de morte local:** abandonar a anomalia como motivacao ativa se:

1. a unica metrica validada usa `T5` e falha contra shuffle;
2. as candidatas derivadas de `S_512/c_3/K_5/K_4(G_2)` sao equivalentes a `T5`;
3. nao ha metrica independente com predicao testavel e criterio de sucesso.

Os tres itens sao satisfeitos no estado atual do lab.

## Decisao

Conclusao permitida:

```txt
A anomalia mod 7 deve ser abandonada como motivacao ativa no scheduler ate que
surja uma metrica independente de T5 com predicao testavel.
```

Conclusao proibida:

```txt
Nao existe fenomeno mod 7 em nenhuma camada.
```

O red team refuta apenas o uso atual da anomalia como guia de pesquisa. Nao
prova ausencia global de fenomenos mod 7.

## Proximo Passo

Remover a anomalia mod 7 da fila ativa e avançar para os gates de `c_6/W_3`:

```txt
1. Mapear qualquer formula futura para indices `X_k`;
2. aplicar detector de tautologia antes de regressao/LLL/orbitas;
3. exigir contagem bruta independente antes de promover qualquer candidato.
```

## Validacao

- Arquivo: `validacoes/auditoria_metrica_nao_t5_anomalia_mod7.py`
- Resultado: `resultados/auditoria_metrica_nao_t5_anomalia_mod7.txt`
- Status esperado: `PASSOU`

## obsidian/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v1_beta.md

# Mapa beta do complemento das 512 masks

## Autor

Guilherme Farias Lima

## Status

Mapa diagnostico R1 executado. Nao e prova.

## Nivel de Rigor

R1.

## Hipotese

Fora das 36 masks centrais ja fechadas em R3, nao ha componente `T5`; o
complemento das 512 masks deve ser roteavel por maquinas de baixa ordem:
separacao de vertices, Lema 0, momentos lineares, bordas e somas triangulares
sem momento quadratico.

## Predicao

Ao agrupar as 512 masks por assinatura `(vertex,pair)` e ajustar cada grupo na
base

```txt
[p^3, p^2, p, 1, u*p, u, T5],
```

o coeficiente de `T5` deve aparecer apenas nas assinaturas centrais:

```txt
(4,3), (5,2), (6,2).
```

## Validacao Computacional

- Arquivo: `validacoes/mapa_maquinas_complemento_512.py`
- Resultado: `resultados/mapa_maquinas_complemento_512.txt`
- Status: `PASSOU`

Resultado principal:

```txt
total_masks: 512
central_masks_R3: 36
complement_masks: 476
assinaturas_com_ajuste_falho: []
T5_fora_do_bloco_central: []
```

Resumo por maquina candidata:

```txt
L0_soma_quadratica_em_uma_variavel: 192 masks
momentos_lineares_e_bordas: 126 masks
separavel_vertices/Jacobi_baixa_ordem: 64 masks
duas_diferencas_sem_T5_aparente: 45 masks
triangulo_de_diferencas_com_bordas: 42 masks
triangulo_alto_sem_T5_aparente: 7 masks
```

As classes prioritarias para refino por orbitas sao:

```txt
(4,2): 45 masks, formula p=45, 1=-291, u=-24
(5,3): 6 masks,  formula 1=-24, u=-12
(6,3): 1 mask,   formula u*p=2, u=-8
```

## Interpretacao dos rotulos de maquina

Os rotulos sao guias de prova, nao teoremas:

- `separavel_vertices/Jacobi_baixa_ordem`: sem fatores de diferenca; deve
  reduzir por produtos/somas de baixa ordem.
- `L0_soma_quadratica_em_uma_variavel`: uma diferenca; fixando duas variaveis,
  uma soma quadratica completa deve aplicar.
- `momentos_lineares_e_bordas`: duas diferencas mas poucos fatores de vertice;
  candidato a lemas lineares de `a_v` e bordas.
- `triangulo_de_diferencas_com_bordas`: tres diferencas e poucos vertices;
  candidato a Lema 0 mais bordas/Jacobi.
- `duas_diferencas_sem_T5_aparente` e `triangulo_alto_sem_T5_aparente`:
  blocos que podem exigir prova dedicada, mas o teste nao detecta `T5`.

## Red Team

- Ajuste em amostra finita nao prova ausencia de `T5`; apenas torna improvavel
  que a mesma base simples esteja escondendo outro termo `T5` fora do bloco
  central.
- Agrupar por assinatura pode esconder cancelamento entre orbitas distintas.
  Proximo passo deve refinar por orbitas `S_3` dentro das assinaturas de maior
  risco.
- A classificacao por maquina e heuristica. Promocao para R3 exige prova ou
  auditoria independente por orbita.

## Proximo Passo

Refinar as assinaturas de maior risco por orbitas `S_3`, priorizando as 52
masks de `(4,2)`, `(5,3)` e `(6,3)`. O criterio de sucesso e obter formulas por
orbita sem coeficiente `T5` e com roteamento claro para lemas existentes.

## obsidian/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v2_beta.md

# Mapa beta v2 do complemento das 512 masks

## Autor

Guilherme Farias Lima

## Status

Mapa de cobertura atualizado. A contabilidade dos blocos R3 foi auditada; o
saldo complementar permanece diagnostico.

## Nivel de Rigor

R2 para o mapa global de cobertura; R3 apenas para os blocos explicitamente
provados e auditados.

## Resumo

Esta versao atualiza `mapa_complemento_512_masks_v1_beta.md` incorporando:

```txt
bloco central T5/corretivos:        36 masks, R3
bloco risco (4,2),(5,3),(6,3):      52 masks, R3
bloco triangulo com bordas:         42 masks, R3
```

Os tres blocos sao disjuntos e cobrem:

```txt
130 masks dos 512.
```

O saldo ainda nao fechado e:

```txt
382 masks.
```

## Formula dos Blocos Fechados

### Bloco Central

Pela prova `teorias/prova_ST5_36_monomios_v1.md`:

```txt
S_central = 15T5 - 42u - 84.
```

### Bloco de Risco

Pela prova `teorias/prova_agregada_12_orbitas_risco_v1.md`:

```txt
S_risco_52 = 45p - 315 + 2up - 44u.
```

### Bloco Triangular com Bordas

Pela prova `teorias/prova_agregada_triangulo_bordas_v1.md`:

```txt
S_triangulo_bordas = 36p - 252 + 4u(p-10).
```

### Soma Fechada Atual

Somando os tres blocos:

```txt
S_R3_130
= 15T5 + 81p - 651 + 6up - 126u.
```

## Cobertura Auditada

- Arquivo: `validacoes/auditoria_mapa_complemento_512_v2.py`
- Resultado: `resultados/auditoria_mapa_complemento_512_v2.txt`
- Status: `PASSOU`

Controles:

```txt
central_masks=36
risco_masks=52
triangulo_bordas_masks=42
covered_total=130
covered_unique=130
unresolved_total=382
overlap_ok=True
counts_ok=True
```

A auditoria tambem verifica, para 14 primos, que a soma direta dos 130 masks no
dominio `D` coincide com:

```txt
15T5 + 81p - 651 + 6up - 126u.
```

## Saldo por Assinatura

O saldo ainda pendente deve ser tratado como R1/R2, pois vem do mapa diagnostico
por assinatura e ainda nao de prova local:

```txt
sig=(0, 0): 1
sig=(0, 1): 3
sig=(0, 2): 3
sig=(1, 0): 6
sig=(1, 1): 18
sig=(1, 2): 18
sig=(2, 0): 15
sig=(2, 1): 45
sig=(2, 2): 45
sig=(3, 0): 20
sig=(3, 1): 60
sig=(3, 2): 60
sig=(4, 0): 15
sig=(4, 1): 45
sig=(5, 0): 6
sig=(5, 1): 18
sig=(6, 0): 1
sig=(6, 1): 3
```

## Interpretacao

O mapa v2 reduz o complemento aberto de `476` para `382` masks pendentes, sem
introduzir novo `T5` fora do bloco central. O ganho vem de dois blocos externos
ao central:

```txt
risco_52 + triangulo_bordas_42 = 94 masks complementares promovidos a R3.
```

## Red Team

**Risco de dupla contagem:** controlado por `covered_unique=130`.

**Risco de soma agregada incorreta:** controlado por soma direta dos 130 masks
via Hadamard, independente da soma por blocos.

**Risco de promocao indevida:** o mapa global permanece R2; apenas os blocos com
provas dedicadas sao R3.

**Risco de saldo mal interpretado:** os 382 masks restantes nao estao provados;
a ausencia de `T5` neles continua sendo evidencia R1 do mapa por assinatura.

## Proximo Passo

Escolher o proximo bloco pendente com melhor custo-beneficio. Pela contagem do
saldo, os candidatos naturais sao:

```txt
L0_soma_quadratica_em_uma_variavel: 192 masks originais, ainda amplamente aberto
momentos_lineares_e_bordas:         126 masks originais, ainda amplamente aberto
separavel_vertices/Jacobi_baixa:     64 masks originais, ainda amplamente aberto
```

Recomendacao tecnica: atacar primeiro `L0_soma_quadratica_em_uma_variavel`, pois
o mecanismo de prova ja apareceu nas orbitas polinomiais triangulares e tende a
gerar formulas puramente quadraticas.

## obsidian/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v3_beta.md

# Mapa beta v3 do complemento das 512 masks

## Autor

Guilherme Farias Lima

## Status

Mapa de cobertura atualizado. A contabilidade dos blocos R3 foi auditada; o
saldo complementar permanece diagnostico.

## Nivel de Rigor

R2 para o mapa global de cobertura; R3 apenas para os blocos explicitamente
provados e auditados.

## Resumo

Esta versao atualiza `mapa_complemento_512_masks_v2_beta.md` incorporando:

```txt
bloco central T5/corretivos:        36 masks, R3
bloco risco (4,2),(5,3),(6,3):      52 masks, R3
bloco triangulo com bordas:         42 masks, R3
bloco L0 (2,1)/(3,1):              105 masks, R3
```

Os quatro blocos sao disjuntos e cobrem:

```txt
235 masks dos 512.
```

O saldo ainda nao fechado e:

```txt
277 masks.
```

## Formula dos Blocos Fechados

```txt
S_central = 15T5 - 42u - 84
S_risco_52 = 45p - 315 + 2up - 44u
S_triangulo_bordas = 36p - 252 + 4u(p-10)
S_L0(2,1)/(3,1) = -6p^2 + 198p - 822
```

Somando:

```txt
S_R3_235 = 15T5 - 6p^2 + 279p - 1473 + 6up - 126u.
```

## Cobertura Auditada

- Arquivo: `validacoes/auditoria_mapa_complemento_512_v3.py`
- Resultado: `resultados/auditoria_mapa_complemento_512_v3.txt`
- Status: `PASSOU`

Controles:

```txt
central_masks=36
risco_masks=52
triangulo_bordas_masks=42
l0_21_31_masks=105
covered_total=235
covered_unique=235
unresolved_total=277
overlap_ok=True
counts_ok=True
```

A auditoria verifica, para 14 primos, que a soma direta dos 235 masks no
dominio `D` coincide com:

```txt
15T5 - 6p^2 + 279p - 1473 + 6up - 126u.
```

## Saldo por Assinatura

O saldo ainda pendente deve ser tratado como R1/R2:

```txt
sig=(0, 0): 1
sig=(0, 1): 3
sig=(0, 2): 3
sig=(1, 0): 6
sig=(1, 1): 18
sig=(1, 2): 18
sig=(2, 0): 15
sig=(2, 2): 45
sig=(3, 0): 20
sig=(3, 2): 60
sig=(4, 0): 15
sig=(4, 1): 45
sig=(5, 0): 6
sig=(5, 1): 18
sig=(6, 0): 1
sig=(6, 1): 3
```

As assinaturas `(2,1)` e `(3,1)` foram removidas do saldo.

## Interpretacao

O mapa v3 reduz o complemento aberto de `382` para `277` masks pendentes. A
cobertura R3 total passa de `130/512` para `235/512`.

## Red Team

**Risco de dupla contagem:** controlado por `covered_unique=235`.

**Risco de soma agregada incorreta:** controlado por soma direta dos 235 masks
via Hadamard.

**Risco de promocao indevida:** o mapa global permanece R2; apenas os blocos com
provas dedicadas sao R3.

**Risco de saldo mal interpretado:** os 277 masks restantes nao estao provados;
a ausencia de `T5` neles continua sendo evidencia R1 do mapa por assinatura.

## Proximo Passo

Escolher o proximo bloco pendente com melhor custo-beneficio. Pela massa do
saldo, os candidatos naturais agora sao:

```txt
(3,2): 60 masks, momentos_lineares_e_bordas
(2,2): 45 masks, momentos_lineares_e_bordas
(4,1): 45 masks, L0_soma_quadratica_em_uma_variavel
```

Recomendacao tecnica: atacar `(4,1)` se o objetivo for continuar reciclando a
maquina L0; atacar `(3,2)` se o objetivo for reduzir o maior bloco restante.

## obsidian/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v4_beta.md

# Mapa beta v4 do complemento das 512 masks

## Autor

Guilherme Farias Lima

## Status

Mapa de cobertura atualizado. A contabilidade dos blocos R3 foi auditada; o
saldo complementar permanece diagnostico.

## Nivel de Rigor

R2 para o mapa global de cobertura; R3 apenas para os blocos explicitamente
provados e auditados.

## Resumo

Esta versao atualiza `mapa_complemento_512_masks_v3_beta.md` incorporando o
bloco R3 da assinatura `(4,1)`:

```txt
bloco central T5/corretivos:        36 masks, R3
bloco risco (4,2),(5,3),(6,3):      52 masks, R3
bloco triangulo com bordas:         42 masks, R3
bloco L0 (2,1)/(3,1):              105 masks, R3
bloco L0 (4,1):                     45 masks, R3
```

Os cinco blocos sao disjuntos e cobrem:

```txt
280 masks dos 512.
```

O saldo ainda nao fechado e:

```txt
232 masks.
```

## Formula dos Blocos Fechados

```txt
S_central = 15T5 - 42u - 84
S_risco_52 = 45p - 315 + 2up - 44u
S_triangulo_bordas = 36p - 252 + 4u(p-10)
S_L0(2,1)/(3,1) = -6p^2 + 198p - 822
S_L0(4,1) = 6up + 30p - 60u - 246
```

Somando:

```txt
S_R3_280 = 15T5 - 6p^2 + 309p - 1719 + 12up - 186u.
```

## Cobertura Auditada

- Arquivo: `validacoes/auditoria_mapa_complemento_512_v4.py`
- Resultado: `resultados/auditoria_mapa_complemento_512_v4.txt`
- Status: `PASSOU`

Controles:

```txt
central_masks=36
risco_masks=52
triangulo_bordas_masks=42
l0_21_31_masks=105
l0_41_masks=45
covered_total=280
covered_unique=280
unresolved_total=232
overlap_ok=True
counts_ok=True
```

A auditoria verifica, para 14 primos, que a soma direta dos 280 masks no
dominio `D` coincide com:

```txt
15T5 - 6p^2 + 309p - 1719 + 12up - 186u.
```

## Saldo por Assinatura

O saldo ainda pendente deve ser tratado como R1/R2:

```txt
sig=(0, 0): 1
sig=(0, 1): 3
sig=(0, 2): 3
sig=(1, 0): 6
sig=(1, 1): 18
sig=(1, 2): 18
sig=(2, 0): 15
sig=(2, 2): 45
sig=(3, 0): 20
sig=(3, 2): 60
sig=(4, 0): 15
sig=(5, 0): 6
sig=(5, 1): 18
sig=(6, 0): 1
sig=(6, 1): 3
```

As assinaturas `(2,1)`, `(3,1)` e `(4,1)` foram removidas do saldo.

## Interpretacao

O mapa v4 reduz o complemento aberto de `277` para `232` masks pendentes. A
cobertura R3 total passa de `235/512` para `280/512`.

## Red Team

**Risco de dupla contagem:** controlado por `covered_unique=280`.

**Risco de soma agregada incorreta:** controlado por soma direta dos 280 masks
via Hadamard.

**Risco de promocao indevida:** o mapa global permanece R2; apenas os blocos com
provas dedicadas sao R3.

**Risco de saldo mal interpretado:** os 232 masks restantes nao estao provados.

## Proximo Passo

Pelo saldo v4, o maior bloco pendente e:

```txt
(3,2): 60 masks
```

Alternativa de custo potencialmente menor:

```txt
(2,2): 45 masks
```

Recomendacao tecnica: atacar `(3,2)` se o objetivo for reduzir o maior saldo;
atacar `(2,2)` se o objetivo for procurar uma classe mais simples antes do
maior bloco.

## obsidian/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v5_beta.md

# Mapa beta v5 do complemento das 512 masks

## Autor

Guilherme Farias Lima

## Status

Mapa de cobertura atualizado. A contabilidade dos blocos R3 foi auditada; o
saldo complementar permanece diagnostico.

## Nivel de Rigor

R2 para o mapa global de cobertura; R3 apenas para os blocos explicitamente
provados e auditados.

## Resumo

Esta versao atualiza `mapa_complemento_512_masks_v4_beta.md` incorporando o
bloco R3 da assinatura `(3,2)`:

```txt
bloco central T5/corretivos:        36 masks, R3
bloco risco (4,2),(5,3),(6,3):      52 masks, R3
bloco triangulo com bordas:         42 masks, R3
bloco L0 (2,1)/(3,1):              105 masks, R3
bloco L0 (4,1):                     45 masks, R3
bloco (3,2):                        60 masks, R3
```

Os seis blocos sao disjuntos e cobrem:

```txt
340 masks dos 512.
```

O saldo ainda nao fechado e:

```txt
172 masks.
```

## Formula dos Blocos Fechados

```txt
S_central = 15T5 - 42u - 84
S_risco_52 = 45p - 315 + 2up - 44u
S_triangulo_bordas = 36p - 252 + 4u(p-10)
S_L0(2,1)/(3,1) = -6p^2 + 198p - 822
S_L0(4,1) = 6up + 30p - 60u - 246
S_(3,2) = 60p - 396 - 24u
```

Somando:

```txt
S_R3_340 = 15T5 - 6p^2 + 369p - 2115 + 12up - 210u.
```

## Cobertura Auditada

- Arquivo: `validacoes/auditoria_mapa_complemento_512_v5.py`
- Resultado: `resultados/auditoria_mapa_complemento_512_v5.txt`
- Status: `PASSOU`

Controles:

```txt
central_masks=36
risco_masks=52
triangulo_bordas_masks=42
l0_21_31_masks=105
l0_41_masks=45
bloco_32_masks=60
covered_total=340
covered_unique=340
unresolved_total=172
overlap_ok=True
block_32_sig_ok=True
counts_ok=True
```

A auditoria verifica, para 14 primos, que a soma direta dos 340 masks no
dominio `D` coincide com:

```txt
15T5 - 6p^2 + 369p - 2115 + 12up - 210u.
```

## Saldo por Assinatura

O saldo ainda pendente deve ser tratado como R1/R2:

```txt
sig=(0, 0): 1
sig=(0, 1): 3
sig=(0, 2): 3
sig=(1, 0): 6
sig=(1, 1): 18
sig=(1, 2): 18
sig=(2, 0): 15
sig=(2, 2): 45
sig=(3, 0): 20
sig=(4, 0): 15
sig=(5, 0): 6
sig=(5, 1): 18
sig=(6, 0): 1
sig=(6, 1): 3
```

A assinatura `(3,2)` foi removida do saldo.

## Interpretacao

O mapa v5 reduz o complemento aberto de `232` para `172` masks pendentes. A
cobertura R3 total passa de `280/512` para `340/512`.

O maior bloco pendente passa a ser:

```txt
(2,2): 45 masks
```

## Red Team

**Risco de dupla contagem:** controlado por `covered_unique=340`.

**Risco de soma agregada incorreta:** controlado por soma direta dos 340 masks
via Hadamard.

**Risco de promocao indevida:** o mapa global permanece R2; apenas os blocos com
provas dedicadas sao R3.

**Risco de saldo mal interpretado:** os 172 masks restantes nao estao provados.

## Proximo Passo

Pelo saldo v5, o maior bloco pendente e:

```txt
(2,2): 45 masks
```

Recomendacao tecnica: refinar `(2,2)` por orbitas de `S_3`, usando como
controles os padroes elementares ja fechados em `(3,2)`, `(4,1)` e L0.

## obsidian/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v6_beta.md

# Mapa beta v6 do complemento das 512 masks

## Autor

Guilherme Farias Lima

## Status

Mapa de cobertura atualizado. A contabilidade dos blocos R3 foi auditada; o
saldo complementar permanece diagnostico.

## Nivel de Rigor

R2 para o mapa global de cobertura; R3 apenas para os blocos explicitamente
provados e auditados.

## Resumo

Esta versao atualiza `mapa_complemento_512_masks_v5_beta.md` incorporando o
bloco R3 da assinatura `(2,2)`:

```txt
bloco central T5/corretivos:        36 masks, R3
bloco risco (4,2),(5,3),(6,3):      52 masks, R3
bloco triangulo com bordas:         42 masks, R3
bloco L0 (2,1)/(3,1):              105 masks, R3
bloco L0 (4,1):                     45 masks, R3
bloco (3,2):                        60 masks, R3
bloco (2,2):                        45 masks, R3
```

Os sete blocos sao disjuntos e cobrem:

```txt
385 masks dos 512.
```

O saldo ainda nao fechado e:

```txt
127 masks.
```

## Formula dos Blocos Fechados

```txt
S_central = 15T5 - 42u - 84
S_risco_52 = 45p - 315 + 2up - 44u
S_triangulo_bordas = 36p - 252 + 4u(p-10)
S_L0(2,1)/(3,1) = -6p^2 + 198p - 822
S_L0(4,1) = 6up + 30p - 60u - 246
S_(3,2) = 60p - 396 - 24u
S_(2,2) = -6p^2 + 105p - 369
```

Somando:

```txt
S_R3_385 = 15T5 - 12p^2 + 474p - 2484 + 12up - 210u.
```

## Cobertura Auditada

- Arquivo: `validacoes/auditoria_mapa_complemento_512_v6.py`
- Resultado: `resultados/auditoria_mapa_complemento_512_v6.txt`
- Status: `PASSOU`

Controles:

```txt
central_masks=36
risco_masks=52
triangulo_bordas_masks=42
l0_21_31_masks=105
l0_41_masks=45
bloco_32_masks=60
bloco_22_masks=45
covered_total=385
covered_unique=385
unresolved_total=127
overlap_ok=True
block_22_sig_ok=True
counts_ok=True
```

A auditoria verifica, para 14 primos, que a soma direta dos 385 masks no
dominio `D` coincide com:

```txt
15T5 - 12p^2 + 474p - 2484 + 12up - 210u.
```

## Saldo por Assinatura

O saldo ainda pendente deve ser tratado como R1/R2:

```txt
sig=(0, 0): 1
sig=(0, 1): 3
sig=(0, 2): 3
sig=(1, 0): 6
sig=(1, 1): 18
sig=(1, 2): 18
sig=(2, 0): 15
sig=(3, 0): 20
sig=(4, 0): 15
sig=(5, 0): 6
sig=(5, 1): 18
sig=(6, 0): 1
sig=(6, 1): 3
```

A assinatura `(2,2)` foi removida do saldo.

## Interpretacao

O mapa v6 reduz o complemento aberto de `172` para `127` masks pendentes. A
cobertura R3 total passa de `340/512` para `385/512`.

O maior bloco pendente passa a ser:

```txt
(3,0): 20 masks
```

Ha tres blocos empatados em seguida:

```txt
(1,1), (1,2), (5,1): 18 masks cada.
```

## Red Team

**Risco de dupla contagem:** controlado por `covered_unique=385`.

**Risco de soma agregada incorreta:** controlado por soma direta dos 385 masks
via Hadamard.

**Risco de promocao indevida:** o mapa global permanece R2; apenas os blocos com
provas dedicadas sao R3.

**Risco de saldo mal interpretado:** os 127 masks restantes nao estao provados.

## Proximo Passo

Pelo saldo v6, o maior bloco pendente e:

```txt
(3,0): 20 masks
```

Recomendacao tecnica: refinar `(3,0)` por orbitas de `S_3`. Como essa assinatura
nao tem fatores de diferenca, ela deve servir de controle de borda pura antes
dos blocos `(1,1)`, `(1,2)` e `(5,1)`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v7_beta.md

# Mapa beta v7 do complemento das 512 masks

## Autor

Guilherme Farias Lima

## Status

Mapa de cobertura atualizado. A contabilidade dos blocos R3 foi auditada; o
saldo complementar permanece diagnostico.

## Nivel de Rigor

R2 para o mapa global de cobertura; R3 apenas para os blocos explicitamente
provados e auditados.

## Resumo

Esta versao atualiza `mapa_complemento_512_masks_v6_beta.md` incorporando o
bloco R3 da assinatura `(3,0)`:

```txt
bloco central T5/corretivos:        36 masks, R3
bloco risco (4,2),(5,3),(6,3):      52 masks, R3
bloco triangulo com bordas:         42 masks, R3
bloco L0 (2,1)/(3,1):              105 masks, R3
bloco L0 (4,1):                     45 masks, R3
bloco (3,2):                        60 masks, R3
bloco (2,2):                        45 masks, R3
bloco (3,0):                        20 masks, R3
```

Os oito blocos sao disjuntos e cobrem:

```txt
405 masks dos 512.
```

O saldo ainda nao fechado e:

```txt
107 masks.
```

## Formula dos Blocos Fechados

```txt
S_central = 15T5 - 42u - 84
S_risco_52 = 45p - 315 + 2up - 44u
S_triangulo_bordas = 36p - 252 + 4u(p-10)
S_L0(2,1)/(3,1) = -6p^2 + 198p - 822
S_L0(4,1) = 6up + 30p - 60u - 246
S_(3,2) = 60p - 396 - 24u
S_(2,2) = -6p^2 + 105p - 369
S_(3,0) = 36p - 156
```

Somando:

```txt
S_R3_405 = 15T5 - 12p^2 + 510p - 2640 + 12up - 210u.
```

## Cobertura Auditada

- Arquivo: `validacoes/auditoria_mapa_complemento_512_v7.py`
- Resultado: `resultados/auditoria_mapa_complemento_512_v7.txt`
- Status: `PASSOU`

Controles:

```txt
central_masks=36
risco_masks=52
triangulo_bordas_masks=42
l0_21_31_masks=105
l0_41_masks=45
bloco_32_masks=60
bloco_22_masks=45
bloco_30_masks=20
covered_total=405
covered_unique=405
unresolved_total=107
overlap_ok=True
block_30_sig_ok=True
counts_ok=True
```

A auditoria verifica, para 14 primos, que a soma direta dos 405 masks no
dominio `D` coincide com:

```txt
15T5 - 12p^2 + 510p - 2640 + 12up - 210u.
```

## Saldo por Assinatura

O saldo ainda pendente deve ser tratado como R1/R2:

```txt
sig=(0, 0): 1
sig=(0, 1): 3
sig=(0, 2): 3
sig=(1, 0): 6
sig=(1, 1): 18
sig=(1, 2): 18
sig=(2, 0): 15
sig=(4, 0): 15
sig=(5, 0): 6
sig=(5, 1): 18
sig=(6, 0): 1
sig=(6, 1): 3
```

A assinatura `(3,0)` foi removida do saldo.

## Interpretacao

O mapa v7 reduz o complemento aberto de `127` para `107` masks pendentes. A
cobertura R3 total passa de `385/512` para `405/512`.

O maior saldo pendente agora e um triplo empate:

```txt
(1,1), (1,2), (5,1): 18 masks cada.
```

Em seguida aparecem:

```txt
(2,0), (4,0): 15 masks cada.
```

## Red Team

**Risco de dupla contagem:** controlado por `covered_unique=405`.

**Risco de soma agregada incorreta:** controlado por soma direta dos 405 masks
via Hadamard.

**Risco de promocao indevida:** o mapa global permanece R2; apenas os blocos com
provas dedicadas sao R3.

**Risco de saldo mal interpretado:** os 107 masks restantes nao estao provados.

## Proximo Passo

Pelo saldo v7, a proxima tarefa recomendada e refinar a assinatura:

```txt
(1,1): 18 masks
```

Justificativa tecnica: ha empate com `(1,2)` e `(5,1)`, mas `(1,1)` e o menor
caso com um fator de vertice e um fator de diferenca. Ele deve funcionar como
ponte entre as bordas puras ja fechadas e os blocos com maior conectividade.

## obsidian/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v8_beta.md

# Mapa beta v8 do complemento das 512 masks

## Autor

Guilherme Farias Lima

## Status

Mapa de cobertura atualizado. A contabilidade dos blocos R3 foi auditada; o
saldo complementar permanece diagnostico.

## Nivel de Rigor

R2 para o mapa global de cobertura; R3 apenas para os blocos explicitamente
provados e auditados.

## Resumo

Esta versao atualiza `mapa_complemento_512_masks_v7_beta.md` incorporando o
bloco R3 da assinatura `(1,1)`:

```txt
bloco central T5/corretivos:        36 masks, R3
bloco risco (4,2),(5,3),(6,3):      52 masks, R3
bloco triangulo com bordas:         42 masks, R3
bloco L0 (2,1)/(3,1):              105 masks, R3
bloco L0 (4,1):                     45 masks, R3
bloco (3,2):                        60 masks, R3
bloco (2,2):                        45 masks, R3
bloco (3,0):                        20 masks, R3
bloco (1,1):                        18 masks, R3
```

Os nove blocos sao disjuntos e cobrem:

```txt
423 masks dos 512.
```

O saldo ainda nao fechado e:

```txt
89 masks.
```

## Formula dos Blocos Fechados

```txt
S_central = 15T5 - 42u - 84
S_risco_52 = 45p - 315 + 2up - 44u
S_triangulo_bordas = 36p - 252 + 4u(p-10)
S_L0(2,1)/(3,1) = -6p^2 + 198p - 822
S_L0(4,1) = 6up + 30p - 60u - 246
S_(3,2) = 60p - 396 - 24u
S_(2,2) = -6p^2 + 105p - 369
S_(3,0) = 36p - 156
S_(1,1) = -12p^2 + 96p - 192
```

Somando:

```txt
S_R3_423 = 15T5 - 24p^2 + 606p - 2832 + 12up - 210u.
```

## Cobertura Auditada

- Arquivo: `validacoes/auditoria_mapa_complemento_512_v8.py`
- Resultado: `resultados/auditoria_mapa_complemento_512_v8.txt`
- Status: `PASSOU`

Controles:

```txt
central_masks=36
risco_masks=52
triangulo_bordas_masks=42
l0_21_31_masks=105
l0_41_masks=45
bloco_32_masks=60
bloco_22_masks=45
bloco_30_masks=20
bloco_11_masks=18
covered_total=423
covered_unique=423
unresolved_total=89
overlap_ok=True
block_11_sig_ok=True
counts_ok=True
```

A auditoria verifica, para 14 primos, que a soma direta dos 423 masks no
dominio `D` coincide com:

```txt
15T5 - 24p^2 + 606p - 2832 + 12up - 210u.
```

## Saldo por Assinatura

O saldo ainda pendente deve ser tratado como R1/R2:

```txt
sig=(0, 0): 1
sig=(0, 1): 3
sig=(0, 2): 3
sig=(1, 0): 6
sig=(1, 2): 18
sig=(2, 0): 15
sig=(4, 0): 15
sig=(5, 0): 6
sig=(5, 1): 18
sig=(6, 0): 1
sig=(6, 1): 3
```

A assinatura `(1,1)` foi removida do saldo.

## Interpretacao

O mapa v8 reduz o complemento aberto de `107` para `89` masks pendentes. A
cobertura R3 total passa de `405/512` para `423/512`.

O maior saldo pendente agora e um empate:

```txt
(1,2), (5,1): 18 masks cada.
```

Em seguida aparecem:

```txt
(2,0), (4,0): 15 masks cada.
```

## Red Team

**Risco de dupla contagem:** controlado por `covered_unique=423`.

**Risco de soma agregada incorreta:** controlado por soma direta dos 423 masks
via Hadamard.

**Risco de promocao indevida:** o mapa global permanece R2; apenas os blocos com
provas dedicadas sao R3.

**Risco de saldo mal interpretado:** os 89 masks restantes nao estao provados.

## Proximo Passo

Pelo saldo v8, a proxima tarefa recomendada e refinar:

```txt
(1,2): 18 masks
```

Justificativa tecnica: ha empate com `(5,1)`, mas `(1,2)` e o menor caso ainda
pendente com um fator de vertice e dois fatores de diferenca. Deve ser comparado
com `(5,1)` depois do refino para testar relacao por complemento/translacao.

## obsidian/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v9_beta.md

# Mapa beta v9 do complemento das 512 masks

## Autor

Guilherme Farias Lima

## Status

Mapa de cobertura atualizado. A contabilidade dos blocos R3 foi auditada; o
saldo complementar permanece diagnostico.

## Nivel de Rigor

R2 para o mapa global de cobertura; R3 apenas para os blocos explicitamente
provados e auditados.

## Resumo

Esta versao atualiza `mapa_complemento_512_masks_v8_beta.md` incorporando o
bloco R3 da assinatura `(1,2)`:

```txt
bloco central T5/corretivos:        36 masks, R3
bloco risco (4,2),(5,3),(6,3):      52 masks, R3
bloco triangulo com bordas:         42 masks, R3
bloco L0 (2,1)/(3,1):              105 masks, R3
bloco L0 (4,1):                     45 masks, R3
bloco (3,2):                        60 masks, R3
bloco (2,2):                        45 masks, R3
bloco (3,0):                        20 masks, R3
bloco (1,1):                        18 masks, R3
bloco (1,2):                        18 masks, R3
```

Os dez blocos sao disjuntos e cobrem:

```txt
441 masks dos 512.
```

O saldo ainda nao fechado e:

```txt
71 masks.
```

## Formula dos Blocos Fechados

```txt
S_central = 15T5 - 42u - 84
S_risco_52 = 45p - 315 + 2up - 44u
S_triangulo_bordas = 36p - 252 + 4u(p-10)
S_L0(2,1)/(3,1) = -6p^2 + 198p - 822
S_L0(4,1) = 6up + 30p - 60u - 246
S_(3,2) = 60p - 396 - 24u
S_(2,2) = -6p^2 + 105p - 369
S_(3,0) = 36p - 156
S_(1,1) = -12p^2 + 96p - 192
S_(1,2) = 30p - 138
```

Somando:

```txt
S_R3_441 = 15T5 - 24p^2 + 636p - 2970 + 12up - 210u.
```

## Cobertura Auditada

- Arquivo: `validacoes/auditoria_mapa_complemento_512_v9.py`
- Resultado: `resultados/auditoria_mapa_complemento_512_v9.txt`
- Status: `PASSOU`

Controles:

```txt
central_masks=36
risco_masks=52
triangulo_bordas_masks=42
l0_21_31_masks=105
l0_41_masks=45
bloco_32_masks=60
bloco_22_masks=45
bloco_30_masks=20
bloco_11_masks=18
bloco_12_masks=18
covered_total=441
covered_unique=441
unresolved_total=71
overlap_ok=True
block_12_sig_ok=True
counts_ok=True
```

A auditoria verifica, para 14 primos, que a soma direta dos 441 masks no
dominio `D` coincide com:

```txt
15T5 - 24p^2 + 636p - 2970 + 12up - 210u.
```

## Saldo por Assinatura

O saldo ainda pendente deve ser tratado como R1/R2:

```txt
sig=(0, 0): 1
sig=(0, 1): 3
sig=(0, 2): 3
sig=(1, 0): 6
sig=(2, 0): 15
sig=(4, 0): 15
sig=(5, 0): 6
sig=(5, 1): 18
sig=(6, 0): 1
sig=(6, 1): 3
```

A assinatura `(1,2)` foi removida do saldo.

## Interpretacao

O mapa v9 reduz o complemento aberto de `89` para `71` masks pendentes. A
cobertura R3 total passa de `423/512` para `441/512`.

O maior saldo pendente agora e:

```txt
(5,1): 18 masks.
```

Em seguida aparecem:

```txt
(2,0), (4,0): 15 masks cada.
```

## Red Team

**Risco de dupla contagem:** controlado por `covered_unique=441`.

**Risco de soma agregada incorreta:** controlado por soma direta dos 441 masks
via Hadamard.

**Risco de promocao indevida:** o mapa global permanece R2; apenas os blocos com
provas dedicadas sao R3.

**Risco de saldo mal interpretado:** os 71 masks restantes nao estao provados.

## Proximo Passo

Pelo saldo v9, a proxima tarefa recomendada e refinar:

```txt
(5,1): 18 masks
```

Justificativa tecnica: antes de atacar as bordas puras `(2,0)/(4,0)`, `(5,1)`
deve ser comparada com o bloco `(1,2)` recem-fechado para testar se ha relacao
por complemento/translacao ou se o complemento muda a classe da formula.

## obsidian/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v10_beta.md

# Mapa beta v10 do complemento das 512 masks

## Autor

Guilherme Farias Lima

## Status

Mapa de cobertura atualizado. A contabilidade dos blocos R3 foi auditada; o
saldo complementar permanece diagnostico.

## Nivel de Rigor

R2 para o mapa global de cobertura; R3 apenas para os blocos explicitamente
provados e auditados.

## Resumo

Esta versao atualiza `mapa_complemento_512_masks_v9_beta.md` incorporando o
bloco R3 da assinatura `(5,1)`:

```txt
bloco central T5/corretivos:        36 masks, R3
bloco risco (4,2),(5,3),(6,3):      52 masks, R3
bloco triangulo com bordas:         42 masks, R3
bloco L0 (2,1)/(3,1):              105 masks, R3
bloco L0 (4,1):                     45 masks, R3
bloco (3,2):                        60 masks, R3
bloco (2,2):                        45 masks, R3
bloco (3,0):                        20 masks, R3
bloco (1,1):                        18 masks, R3
bloco (1,2):                        18 masks, R3
bloco (5,1):                        18 masks, R3
```

Os onze blocos sao disjuntos e cobrem:

```txt
459 masks dos 512.
```

O saldo ainda nao fechado e:

```txt
53 masks.
```

## Formula dos Blocos Fechados

```txt
S_central = 15T5 - 42u - 84
S_risco_52 = 45p - 315 + 2up - 44u
S_triangulo_bordas = 36p - 252 + 4u(p-10)
S_L0(2,1)/(3,1) = -6p^2 + 198p - 822
S_L0(4,1) = 6up + 30p - 60u - 246
S_(3,2) = 60p - 396 - 24u
S_(2,2) = -6p^2 + 105p - 369
S_(3,0) = 36p - 156
S_(1,1) = -12p^2 + 96p - 192
S_(1,2) = 30p - 138
S_(5,1) = 12p - 108 - 12u
```

Somando:

```txt
S_R3_459 = 15T5 - 24p^2 + 648p - 3078 + 12up - 222u.
```

## Cobertura Auditada

- Arquivo: `validacoes/auditoria_mapa_complemento_512_v10.py`
- Resultado: `resultados/auditoria_mapa_complemento_512_v10.txt`
- Status: `PASSOU`

Controles:

```txt
central_masks=36
risco_masks=52
triangulo_bordas_masks=42
l0_21_31_masks=105
l0_41_masks=45
bloco_32_masks=60
bloco_22_masks=45
bloco_30_masks=20
bloco_11_masks=18
bloco_12_masks=18
bloco_51_masks=18
covered_total=459
covered_unique=459
unresolved_total=53
overlap_ok=True
block_51_sig_ok=True
counts_ok=True
```

A auditoria verifica, para 14 primos, que a soma direta dos 459 masks no
dominio `D` coincide com:

```txt
15T5 - 24p^2 + 648p - 3078 + 12up - 222u.
```

## Saldo por Assinatura

O saldo ainda pendente deve ser tratado como R1/R2:

```txt
sig=(0, 0): 1
sig=(0, 1): 3
sig=(0, 2): 3
sig=(1, 0): 6
sig=(2, 0): 15
sig=(4, 0): 15
sig=(5, 0): 6
sig=(6, 0): 1
sig=(6, 1): 3
```

A assinatura `(5,1)` foi removida do saldo.

## Interpretacao

O mapa v10 reduz o complemento aberto de `71` para `53` masks pendentes. A
cobertura R3 total passa de `441/512` para `459/512`.

Os maiores saldos pendentes agora sao:

```txt
(2,0), (4,0): 15 masks cada.
```

## Red Team

**Risco de dupla contagem:** controlado por `covered_unique=459`.

**Risco de soma agregada incorreta:** controlado por soma direta dos 459 masks
via Hadamard.

**Risco de promocao indevida:** o mapa global permanece R2; apenas os blocos com
provas dedicadas sao R3.

**Risco de saldo mal interpretado:** os 53 masks restantes nao estao provados.

## Proximo Passo

Refinar as assinaturas de borda pura restantes:

```txt
(2,0): 15 masks
(4,0): 15 masks
```

A prioridade tecnica e testar se elas sao duais entre si por complemento,
translacao ou involucao do dominio `D`, antes de tentar uma prova orbital
separada para cada uma.

## obsidian/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v11_beta.md

# Mapa beta v11 do complemento das 512 masks

## Autor

Guilherme Farias Lima

## Status

Mapa de cobertura atualizado. A contabilidade dos blocos R3 foi auditada; o
saldo complementar permanece diagnostico.

## Nivel de Rigor

R2 para o mapa global de cobertura; R3 apenas para os blocos explicitamente
provados e auditados.

## Resumo

Esta versao atualiza `mapa_complemento_512_masks_v10_beta.md` incorporando os
blocos R3 das assinaturas `(2,0)` e `(4,0)`:

```txt
bloco central T5/corretivos:        36 masks, R3
bloco risco (4,2),(5,3),(6,3):      52 masks, R3
bloco triangulo com bordas:         42 masks, R3
bloco L0 (2,1)/(3,1):              105 masks, R3
bloco L0 (4,1):                     45 masks, R3
bloco (3,2):                        60 masks, R3
bloco (2,2):                        45 masks, R3
bloco (3,0):                        20 masks, R3
bloco (1,1):                        18 masks, R3
bloco (1,2):                        18 masks, R3
bloco (5,1):                        18 masks, R3
bloco (2,0):                        15 masks, R3
bloco (4,0):                        15 masks, R3
```

Os treze blocos sao disjuntos e cobrem:

```txt
489 masks dos 512.
```

O saldo ainda nao fechado e:

```txt
23 masks.
```

## Formula dos Blocos Fechados

```txt
S_central = 15T5 - 42u - 84
S_risco_52 = 45p - 315 + 2up - 44u
S_triangulo_bordas = 36p - 252 + 4u(p-10)
S_L0(2,1)/(3,1) = -6p^2 + 198p - 822
S_L0(4,1) = 6up + 30p - 60u - 246
S_(3,2) = 60p - 396 - 24u
S_(2,2) = -6p^2 + 105p - 369
S_(3,0) = 36p - 156
S_(1,1) = -12p^2 + 96p - 192
S_(1,2) = 30p - 138
S_(5,1) = 12p - 108 - 12u
S_(2,0) = -9p^2 + 75p - 156
S_(4,0) = -3p^2 + 39p - 126
```

Somando:

```txt
S_R3_489 = 15T5 - 36p^2 + 762p - 3360 + 12up - 222u.
```

## Cobertura Auditada

- Arquivo: `validacoes/auditoria_mapa_complemento_512_v11.py`
- Resultado: `resultados/auditoria_mapa_complemento_512_v11.txt`
- Status: `PASSOU`

Controles:

```txt
covered_total=489
covered_unique=489
unresolved_total=23
overlap_ok=True
block_20_sig_ok=True
block_40_sig_ok=True
counts_ok=True
```

A auditoria verifica, para 14 primos, que a soma direta dos 489 masks no
dominio `D` coincide com:

```txt
15T5 - 36p^2 + 762p - 3360 + 12up - 222u.
```

## Saldo por Assinatura

O saldo ainda pendente deve ser tratado como R1/R2:

```txt
sig=(0, 0): 1
sig=(0, 1): 3
sig=(0, 2): 3
sig=(1, 0): 6
sig=(5, 0): 6
sig=(6, 0): 1
sig=(6, 1): 3
```

As assinaturas `(2,0)` e `(4,0)` foram removidas do saldo.

## Interpretacao

O mapa v11 reduz o complemento aberto de `53` para `23` masks pendentes. A
cobertura R3 total passa de `459/512` para `489/512`.

O saldo restante e pequeno e concentrado em assinaturas extremas de borda:

```txt
(1,0), (5,0): 6 masks cada
(0,1), (0,2), (6,1): 3 masks cada
(0,0), (6,0): 1 mask cada
```

## Red Team

**Risco de dupla contagem:** controlado por `covered_unique=489`.

**Risco de soma agregada incorreta:** controlado por soma direta dos 489 masks
via Hadamard.

**Risco de promocao indevida:** o mapa global permanece R2; apenas os blocos com
provas dedicadas sao R3.

**Risco de saldo mal interpretado:** os 23 masks restantes nao estao provados.

## Proximo Passo

Refinar o saldo extremo restante, priorizando o par `(1,0)/(5,0)` com 6 masks
cada e testando complemento de vertices antes de atacar os blocos unitarios.

## obsidian/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v12_beta.md

# Mapa complemento 512 masks v12

## Autor

Guilherme Farias Lima

## Status

Resultado experimental / mapa de contabilidade R2, com blocos locais R3.

## Nivel de Rigor

R2/R3. A contabilidade global e auditada computacionalmente; as formulas dos
blocos incorporados herdam provas locais R3. O mapa inteiro ainda permanece
beta ate os 11 masks restantes serem fechados.

## Resumo

O mapa v12 incorpora os blocos extremos `(1,0)` e `(5,0)` ao mapa v11. A
cobertura esperada passa de `489/512` para `501/512`.

## Hipotese Central

Os 12 masks dos blocos `(1,0)/(5,0)` sao disjuntos da cobertura v11 e podem ser
somados pela formula agregada:

```txt
S_(1,0) + S_(5,0) = -6p^2 + 48p - 114.
```

## Formula v12

Somando o bloco extremo a v11:

```txt
v11 = 15T5 - 36p^2 + 762p - 3360 + 12up - 222u
extremos = -6p^2 + 48p - 114
v12 = 15T5 - 42p^2 + 810p - 3474 + 12up - 222u
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_mapa_complemento_512_v12.py`
- Resultado: `resultados/auditoria_mapa_complemento_512_v12.txt`
- Status: `PASSOU`
- Cobertura esperada: `501/512`
- Saldo esperado: `11`

## Saldo Restante

O saldo esperado apos v12 fica concentrado em:

```txt
(0,0): 1
(0,1): 3
(0,2): 3
(6,0): 1
(6,1): 3
```

## Red Team

**Possivel contraexemplo:** sobreposicao dos 12 masks extremos com cobertura
v11. A auditoria checa `overlap_ok=True` e `covered_unique=501`.

**Risco de artefato:** medio para o mapa completo, pois ainda e uma soma de
varios blocos importados. Baixo para os blocos novos `(1,0)/(5,0)`, que ja tem
auditoria local e agregada.

**Metrica mede o avanco real?** Sim para reducao de saldo e contabilidade
global; nao mede originalidade historica nem prova dos 11 masks restantes.

**Conclusao:** manter v12 como mapa beta global; usar como base para refinar os
11 masks finais.

## Limitacoes

Ainda nao ha fechamento total dos 512 masks. As assinaturas restantes incluem
casos unitarios e blocos pequenos que podem ser triviais, mas ainda nao foram
provados nesta versao.

## Proximos Testes

1. Refinar `(0,1)`, `(0,2)` e `(6,1)`, com 3 masks cada.
2. Fechar `(0,0)` e `(6,0)`.
3. Criar mapa v13 ou fechamento completo, conforme o saldo restante.

## obsidian/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_final_v1.md

# Mapa completo dos 512 masks

## Autor

Guilherme Farias Lima

## Status

Proposicao validada por decomposicao em blocos.

## Nivel de Rigor

R3 de contabilidade global, herdando provas locais R3 dos blocos incorporados.

## Resumo

O mapa v12 cobria `501/512` masks. O saldo v12 de 11 masks foi fechado por
cinco orbitas locais. A uniao das duas partes cobre os 512 masks da expansao.

## Formula Total

```txt
S_512(p) =
p^3 - 54p^2 + 866p - 3579 + 12up - 228u + 15T5.
```

onde `p=a^2+b^2`, `a` impar, `b` par, `u=a^2-b^2`.

## Decomposicao

Mapa v12:

```txt
S_v12 = 15T5 - 42p^2 + 810p - 3474 + 12up - 222u.
```

Saldo v12:

```txt
S_saldo = p^3 - 12p^2 + 56p - 105 - 6u.
```

Soma:

```txt
S_v12 + S_saldo =
p^3 - 54p^2 + 866p - 3579 + 12up - 228u + 15T5.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_mapa_complemento_512_final.py`
- Resultado: `resultados/auditoria_mapa_complemento_512_final.txt`
- Status: `PASSOU`
- Controles:
  - `covered_v12=501`;
  - `saldo_v12=11`;
  - `total_masks=512`;
  - `total_unique=512`;
  - `unresolved_total=0`;
  - soma por particao igual a soma Hadamard total.

## Red Team

**Possivel contraexemplo:** retratacao de algum bloco local anterior. Esta nota
depende da cadeia de blocos R3; se um bloco for retratado, o mapa completo deve
ser rebaixado.

**Risco de artefato:** reduzido pela auditoria final, que compara a soma por
particao com a soma total Hadamard dos 512 masks.

**Metrica mede o avanco real?** Sim para fechamento combinatorio da expansao.
Nao mede precedencia historica nem transforma automaticamente a formula em
resultado publicavel.

**Conclusao:** a expansao dos 512 masks esta fechada no escopo computacional e
formal local do lab.

## Limitacoes

1. A precedencia historica ainda precisa ser auditada contra literatura
   primaria.
2. A conexao com `c_3(Gamma)` e normalizacoes de cliques deve permanecer
   explicitamente separada do mapa bruto de masks.
3. `c_6/W_3` continua bloqueado pelos gates especificos do scheduler.

## Proximos Testes

1. Criar um documento de consolidacao do fechamento dos 512 masks com a lista
   de dependencias R3.
2. Fazer red team de normalizacao: conferir como `S_512` entra exatamente na
   formula de `c_3(Gamma)` e no fator combinatorio usado no README.
3. Só depois transferir a tecnica para `c_6/W_3`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/mapa_rrrrr_vs_k5_v1_beta.md

# Mapa estrutural beta - palavras RRRRR versus K_5(P_p)

Autor intelectual da frente: Guilherme Farias Lima.

## Status

Resultado experimental / nota tecnica beta.

## Nivel de Rigor

R1.

## Resumo

Esta nota separa dois objetos que podem ser confundidos na busca bibliografica:

1. palavras consecutivas de residuos quadraticos de comprimento 5;
2. `5`-cliques no grafo de Paley `P_p`.

A referencia Buchaev-Tsfasman 2026 cobre o primeiro objeto. A formula do lab para `c_3(Gamma)` e `K_5(P_p)` cobre o segundo.

## Definicoes

Seja `chi` o simbolo de Legendre modulo um primo `p == 1 mod 4`.

### Palavra consecutiva RRRRR

Conta valores `a` tais que:

```txt
chi(a) = chi(a+1) = chi(a+2) = chi(a+3) = chi(a+4) = 1,
```

com `a,a+1,...,a+4` no intervalo usado para a palavra de residuos em `F_p^*`.

Este e um problema de uma variavel e cinco fatores lineares em progressao aritmetica fixa.

### K_5(P_p)

Conta subconjuntos nao ordenados `{v_1,...,v_5}` tais que:

```txt
chi(v_i - v_j) = 1
```

para todo par `i != j`.

Depois de fixar uma aresta por translacao e escala, o problema usado no lab e:

```txt
Gamma = {x in F_p : chi(x)=1 e chi(x-1)=1}
c_3(Gamma) = numero de triangulos em Gamma.
```

Nesse modelo, as variaveis livres `x,y,z` satisfazem:

```txt
chi(x), chi(x-1), chi(y), chi(y-1), chi(z), chi(z-1),
chi(x-y), chi(x-z), chi(y-z) = 1.
```

Este e um problema de tres variaveis e nove fatores de diferencas.

## Predicao

Se os objetos fossem equivalentes, as contagens pequenas teriam alguma igualdade natural apos normalizacao simples. Espera-se observar diferencas porque:

- `RRRRR` fixa as posicoes relativas como `{0,1,2,3,4}`;
- `K_5(P_p)` soma sobre todas as configuracoes de cinco pontos com todas as diferencas quadraticas;
- `c_3(Gamma)` fixa a aresta `{0,1}` e conta triangulos na vizinhanca comum.

## Validacao Computacional

- Arquivo: `validacoes/validacao_rrrrr_vs_k5.py`
- Resultado: `resultados/validacao_rrrrr_vs_k5.txt`
- Comando:

```txt
python validacoes/validacao_rrrrr_vs_k5.py
```

Saida resumida:

```txt
p | N_RRRRR_consecutivo | K5(P_p) | c3(Gamma)
13 | 0 | 0 | 0
17 | 0 | 0 | 0
29 | 0 | 0 | 0
37 | 0 | 0 | 0
41 | 0 | 205 | 5
53 | 0 | 1378 | 20
61 | 2 | 1830 | 20
73 | 0 | 5256 | 40
```

Status: `PASSOU`.

O teste tambem rechecou a normalizacao:

```txt
K_5(P_p) = p(p-1)c_3(Gamma)/40
```

sem falhas nos primos testados.

## Red Team

**Contraexemplo simples:** `p=41` tem `N_RRRRR=0`, mas `K_5(P_p)=205` e `c_3(Gamma)=5`.

**Risco de artefato:** baixo para a distincao estrutural, pois as duas contagens usam definicoes diretas e a normalizacao `K_5/c_3` ja foi red-teamada em arquivo separado.

**Limite:** o teste nao valida as formulas de Buchaev-Tsfasman 2026 nem a formula fechada `S_512`; ele apenas separa objetos.

**Conclusao:** Buchaev-Tsfasman 2026 deve ser citado como estado da arte adjacente em padroes consecutivos de comprimento 5, nao como precedencia direta para `K_5(P_p)`.

## Proximo Passo

Buscar precedencia por configuracoes de cinco pontos arbitrarios com diferencas par-a-par quadraticas, usando termos:

```txt
five points pairwise square differences
complete graph quadratic residue difference
Paley graph 5-cliques
cyclotomic numbers five pairwise differences
```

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

## obsidian/labs/sato_tate_vertical_cliques/teorias/refino_orbitas_risco_complemento_v1_beta.md

# Refino beta das orbitas de maior risco no complemento

## Autor

Guilherme Farias Lima

## Status

Mapa diagnostico por orbitas `S_3` executado. Nao e prova.

## Nivel de Rigor

R1.

## Hipotese

As 52 masks de maior risco no complemento das 512 masks,

```txt
(4,2): 45 masks
(5,3): 6 masks
(6,3): 1 mask
```

devem se decompor em poucas orbitas `S_3`, com formulas exatas na base
`[p^3,p^2,p,1,u*p,u,T5]` e coeficiente `T5` zero.

## Predicao

O refino por orbita deve apontar representantes concretos para as proximas
provas e confirmar que o momento quadratico `T5` nao reaparece dentro dessas
classes de maior risco.

## Validacao Computacional

- Arquivo: `validacoes/refino_orbitas_risco_complemento.py`
- Resultado: `resultados/refino_orbitas_risco_complemento.txt`
- Status: `PASSOU`

Resumo:

```txt
orbitas: 12
masks_total: 52
ajustes_falhos: []
orbitas_com_T5: []
```

Orbitas encontradas:

```txt
(4,2):
  O01 tamanho 6, rep 207, formula p=6, 1=-42
  O02 tamanho 3, rep 215, formula p=3, 1=-21
  O03 tamanho 6, rep 219, formula p=12, 1=-48
  O04 tamanho 6, rep 221, formula 1=-24, u=-12
  O05 tamanho 6, rep 222, formula p=6, 1=-42
  O06 tamanho 3, rep 235, formula p=3, 1=-21
  O07 tamanho 6, rep 237, formula p=6, 1=-42
  O08 tamanho 6, rep 238, formula 1=-24, u=-12
  O09 tamanho 3, rep 252, formula p=9, 1=-27

(5,3):
  O10 tamanho 3, rep 479, formula 1=-12, u=-6
  O11 tamanho 3, rep 495, formula 1=-12, u=-6

(6,3):
  O12 tamanho 1, rep 511, formula u*p=2, u=-8
```

Atualizacao 2026-07-20: a orbita O12/mask `511` foi promovida a R3 em
`teorias/prova_mask511_completa_v1.md`, com auditoria em
`validacoes/auditoria_mask511_completa.py` e resultado
`resultados/auditoria_mask511_completa.txt`.

Atualizacao 2026-07-20: as orbitas O10/O11, reps `479` e `495`, foram
promovidas a R3 em `teorias/prova_orbitas_5_3_479_495_v1.md`, com auditoria em
`validacoes/auditoria_orbitas_5_3_479_495.py` e resultado
`resultados/auditoria_orbitas_5_3_479_495.txt`.

Nota de dominio: os valores deste refino sao somas no dominio restrito `D`,
isto e, todos os nove fatores nao nulos. Para rep `479`, a soma completa vale
`-2-2u`; a borda nao selecionada `z=1` vale `2`, e por isso a soma restrita
vale `-4-2u`.

Atualizacao 2026-07-20: o bloco `p-7` das orbitas `(4,2)` O01, O02, O05, O06
e O07 foi promovido a R3 em `teorias/prova_orbitas_4_2_bloco_p7_v1.md`, com
auditoria em `validacoes/auditoria_orbitas_4_2_bloco_p7.py` e resultado
`resultados/auditoria_orbitas_4_2_bloco_p7.txt`.

Atualizacao 2026-07-20: as orbitas polinomiais restantes O03 e O09 foram
promovidas a R3 em `teorias/prova_orbitas_4_2_polinomiais_restantes_v1.md`,
com auditoria em `validacoes/auditoria_orbitas_4_2_polinomiais_restantes.py` e
resultado `resultados/auditoria_orbitas_4_2_polinomiais_restantes.txt`.

Atualizacao 2026-07-20: as orbitas O04/O08 com termo `u` foram promovidas a
R3 em `teorias/prova_orbitas_4_2_u_restantes_v1.md`, com auditoria em
`validacoes/auditoria_orbitas_4_2_u_restantes.py` e resultado
`resultados/auditoria_orbitas_4_2_u_restantes.txt`. Com isso, todas as 9
orbitas `(4,2)` de maior risco estao cobertas por provas R3.

Atualizacao 2026-07-20: as 12 orbitas de maior risco foram consolidadas em R3
em `teorias/prova_agregada_12_orbitas_risco_v1.md`, com auditoria em
`validacoes/auditoria_agregada_12_orbitas_risco.py` e resultado
`resultados/auditoria_agregada_12_orbitas_risco.txt`. A soma agregada das 52
masks e `45p-315+2up-44u`.

## Criterio de Sucesso

- Cobrir exatamente 52 masks.
- Nenhuma orbita com ajuste falho.
- Nenhuma orbita com coeficiente `T5` diferente de zero.

## Criterio de Fracasso

Refutar ou rebaixar a hipotese se alguma orbita:

1. nao ajustar na base usada;
2. apresentar coeficiente `T5`;
3. revelar cancelamento por assinatura que desaparece ao separar por orbita.

## Proximo Passo

Escolher primeiro a orbita unica `(6,3)` como teste formal de menor
cardinalidade, pois sua formula esperada e:

```txt
sum_D chi(produto dos 9 fatores) = 2u*p - 8u = 2u(p-4).
```

Essa orbita e um bom alvo porque tem uma unica mask e deve revelar se o fator
`p-4` vem de uma fibra livre sobre o Jacobsthal `J=2u`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/refino_orbitas_triangulo_bordas_v1_beta.md

# Refino beta das orbitas triangulo de diferencas com bordas

## Autor

Guilherme Farias Lima

## Status

Mapa diagnostico por orbitas `S_3`. Nao e prova.

## Nivel de Rigor

R1.

## Hipotese

A classe `triangulo_de_diferencas_com_bordas`, definida por assinaturas
`(v,3)` com `v <= 3`, deve se decompor em poucas orbitas `S_3`, sem coeficiente
`T5`.

## Predicao

O refino deve cobrir exatamente 42 masks:

```txt
(0,3): 1
(1,3): 6
(2,3): 15
(3,3): 20
```

e ajustar cada orbita na base `[p^3,p^2,p,1,u*p,u,T5]` com coeficiente `T5`
igual a zero.

## Validacao Computacional

- Arquivo: `validacoes/refino_orbitas_triangulo_bordas.py`
- Resultado: `resultados/refino_orbitas_triangulo_bordas.txt`
- Status: `PASSOU`

Resumo:

```txt
orbitas: 13
masks_total: 42
ajustes_falhos: []
orbitas_com_T5: []
```

Orbitas encontradas:

```txt
O01 tamanho 1, rep 448, formula 1=-6
O02 tamanho 3, rep 449, formula p=6, 1=-24
O03 tamanho 3, rep 450, formula p=6, 1=-24
O04 tamanho 3, rep 451, formula p=6, 1=-24
O05 tamanho 3, rep 453, formula 1=-12, u=-6
O06 tamanho 6, rep 454, formula p=6, 1=-42
O07 tamanho 6, rep 455, formula p=6, 1=-42
O08 tamanho 3, rep 458, formula 1=-12, u=-6
O09 tamanho 6, rep 459, formula p=6, 1=-42
O10 tamanho 1, rep 469, formula u*p=2, u=-8
O11 tamanho 3, rep 470, formula 1=-12, u=-6
O12 tamanho 3, rep 474, formula 1=-12, u=-6
O13 tamanho 1, rep 490, formula u*p=2, u=-8
```

## Criterio de Sucesso

- Cobrir 42 masks.
- Nenhum ajuste falho.
- Nenhuma orbita com coeficiente `T5`.

## Criterio de Fracasso

Rebaixar ou pivotar se houver ajuste falho, coeficiente `T5` ou divergencia da
soma por assinatura registrada em `mapa_maquinas_complemento_512.txt`.

## Proximo Passo

Provar primeiro as orbitas unitarias:

```txt
O01 rep 448: -6
O10 rep 469: 2u(p-4)
O13 rep 490: 2u(p-4)
```

`O10/O13` parecem ser transladadas da mask completa `511` com tres fatores de
vertice escolhidos de um lado; devem reutilizar a prova de cross-ratio da mask
`511`.

Atualizacao 2026-07-20: as orbitas unitarias O01/O10/O13 foram promovidas a R3
em `teorias/prova_orbitas_unitarias_triangulo_bordas_v1.md`, com auditoria em
`validacoes/auditoria_orbitas_unitarias_triangulo_bordas.py` e resultado
`resultados/auditoria_orbitas_unitarias_triangulo_bordas.txt`.

Atualizacao 2026-07-21: as quatro orbitas `-12-6u` O05/O08/O11/O12 foram
promovidas a R3 em
`teorias/prova_orbitas_menos12_menos6u_triangulo_bordas_v1.md`, com auditoria
em `validacoes/auditoria_orbitas_menos12_menos6u_triangulo_bordas.py` e
resultado `resultados/auditoria_orbitas_menos12_menos6u_triangulo_bordas.txt`.

Atualizacao 2026-07-21: as seis orbitas polinomiais restantes O02/O03/O04 e
O06/O07/O09 foram promovidas a R3 em
`teorias/prova_orbitas_polinomiais_triangulo_bordas_v1.md`, com auditoria em
`validacoes/auditoria_orbitas_polinomiais_triangulo_bordas.py` e resultado
`resultados/auditoria_orbitas_polinomiais_triangulo_bordas.txt`.

Com isso, as 13 orbitas desta classe estao cobertas por provas R3 locais. O
proximo passo e consolidar a classe completa em uma prova agregada e atualizar
o mapa complementar dos 512 masks.

Atualizacao 2026-07-21: a soma agregada das 13 orbitas foi promovida a R3 em
`teorias/prova_agregada_triangulo_bordas_v1.md`, com auditoria em
`validacoes/auditoria_agregada_triangulo_bordas.py` e resultado
`resultados/auditoria_agregada_triangulo_bordas.txt`. A formula agregada e:

```txt
S_triangulo_bordas = 36p - 252 + 4u(p-10).
```

## obsidian/labs/sato_tate_vertical_cliques/teorias/refino_l0_assinaturas_21_31_v1_beta.md

# Refino L0 das assinaturas (2,1) e (3,1)

## Autor

Guilherme Farias Lima

## Status

Diagnostico orbital R1. Nao e prova.

## Nivel de Rigor

R1.

## Resumo

Esta nota refina o bloco pendente `L0_soma_quadratica_em_uma_variavel` nas
assinaturas de maior massa do saldo do mapa v2:

```txt
(2,1): 45 masks
(3,1): 60 masks
```

O objetivo e agrupar os 105 masks por orbitas `S_3`, ajustar cada orbita na base

```txt
[p^3, p^2, p, 1, u*p, u, T5],
```

e verificar se algum coeficiente `T5` aparece.

## Hipotese

Se o rotulo `L0_soma_quadratica_em_uma_variavel` esta correto, entao as orbitas
das assinaturas `(2,1)` e `(3,1)` devem ter formulas sem `T5`, explicaveis por
somas quadraticas completas com remocao de bordas.

## Predicao

O refino deve cobrir exatamente 105 masks, sem ajuste falho e sem orbita com
coeficiente `T5`.

## Validacao Computacional

- Arquivo: `validacoes/refino_l0_assinaturas_21_31.py`
- Resultado: `resultados/refino_l0_assinaturas_21_31.txt`
- Status: `PASSOU`

Controles:

```txt
masks_total=105
masks_cobertos_por_orbitas=105
orbitas=21
ajustes_falhos=[]
orbitas_com_T5=[]
```

## Resultado Orbital

```txt
O01  (2,1) size 6 rep  67: 12p-48
O02  (2,1) size 3 rep  69: 6p-24
O03  (2,1) size 6 rep  70: -6p^2+42p-72
O04  (3,1) size 6 rep  71: 12p-48
O05  (2,1) size 3 rep  74: 6p-24
O06  (3,1) size 6 rep  75: 12p-48
O07  (2,1) size 6 rep  81: 6p-42
O08  (2,1) size 6 rep  82: 12p-48
O09  (3,1) size 6 rep  83: 6p-42
O10  (3,1) size 3 rep  85: 6p-24
O11  (3,1) size 6 rep  86: 12p-48
O12  (3,1) size 3 rep  90: -18
O13  (2,1) size 6 rep  97: 12p-48
O14  (2,1) size 6 rep  98: 6p-42
O15  (3,1) size 6 rep  99: 6p-42
O16  (3,1) size 3 rep 101: -18
O17  (3,1) size 6 rep 102: 12p-48
O18  (3,1) size 3 rep 106: 6p-24
O19  (2,1) size 3 rep 112: -18
O20  (3,1) size 6 rep 113: 12p-48
O21  (3,1) size 6 rep 114: 12p-48
```

Agregados por assinatura:

```txt
(2,1): -6p^2 + 102p - 366
(3,1): 96p - 456
```

## Interpretacao

O refino separa duas familias:

- orbitas lineares em `p`: `12p-48`, `6p-24`, `6p-42`;
- orbitas constantes: `-18`;
- uma unica orbita quadratica: O03, formula `-6p^2+42p-72`.

A orbita O03 e a anomalia estrutural do bloco: apesar de estar em `L0`, ela
carrega termo `p^2`. Isso nao contradiz o mapa por assinatura, mas recomenda
prova separada antes de tentar uma formula universal para todo `L0`.

## Criterio de Sucesso

- `masks_total=105`
- `masks_cobertos_por_orbitas=105`
- `ajustes_falhos=[]`
- `orbitas_com_T5=[]`

## Criterio de Fracasso

Rebaixar o roteamento `L0` se aparecer ajuste falho ou coeficiente `T5` em
alguma orbita.

## Red Team

**Risco de ajuste finito:** mesmo se todos os ajustes passarem, isso nao prova
as formulas.

**Risco de simetria mal codificada:** a acao `S_3` precisa preservar as
assinaturas e tratar `x-y`, `x-z`, `y-z` modulo sinal; como `p == 1 mod 4`,
`chi(-1)=1`, entao o sinal nao altera os valores.

**Risco de promocao indevida:** esta nota deve apenas definir alvos formais para
provas locais futuras.

## Proximo Passo

Escolher as orbitas com formulas mais simples e tentar provar primeiro aquelas
reduziveis diretamente ao Lema 0:

```txt
sum_z chi((z-a)(z-b)) = -1, a != b.
```

Prioridade recomendada:

1. Provar as tres orbitas constantes `-18`: O12, O16 e O19.
2. Provar as orbitas `6p-42`, que devem ser análogas aos blocos `p-7`.
3. Tratar O03 separadamente por causa do termo `-6p^2`.

Atualizacao 2026-07-21: as orbitas constantes O12/O16/O19 foram promovidas a
R3 em `teorias/prova_orbitas_constantes_l0_v1.md`, com auditoria em
`validacoes/auditoria_orbitas_constantes_l0.py` e resultado
`resultados/auditoria_orbitas_constantes_l0.txt`. Cada representante vale `-6`
por componentes `[-2,-2,-2]`, e cada orbita vale `-18`.

Atualizacao 2026-07-21: as orbitas `6p-42` O07/O09/O14/O15 foram promovidas a
R3 em `teorias/prova_orbitas_6p42_l0_v1.md`, com auditoria em
`validacoes/auditoria_orbitas_6p42_l0.py` e resultado
`resultados/auditoria_orbitas_6p42_l0.txt`. Cada representante vale `p-7`, e
cada orbita de tamanho 6 vale `6p-42`.

Atualizacao 2026-07-21: as orbitas `6p-24` O02/O05/O10/O18 foram promovidas a
R3 em `teorias/prova_orbitas_6p24_l0_v1.md`, com auditoria em
`validacoes/auditoria_orbitas_6p24_l0.py` e resultado
`resultados/auditoria_orbitas_6p24_l0.txt`. Cada representante vale `2p-8`, e
cada orbita de tamanho 3 vale `6p-24`.

Atualizacao 2026-07-21: as orbitas `12p-48`
O01/O04/O06/O08/O11/O13/O17/O20/O21 foram promovidas a R3 em
`teorias/prova_orbitas_12p48_l0_v1.md`, com auditoria em
`validacoes/auditoria_orbitas_12p48_l0.py` e resultado
`resultados/auditoria_orbitas_12p48_l0.txt`. Cada representante vale `2p-8`, e
cada orbita de tamanho 6 vale `12p-48`.

Com isso, 20 das 21 orbitas do refino L0 `(2,1)/(3,1)` estao provadas em R3.
Resta apenas a orbita quadratica O03, rep `70`, com formula
`-6p^2+42p-72`.

Atualizacao 2026-07-21: a orbita quadratica O03 foi promovida a R3 em
`teorias/prova_orbita_quadratica_l0_o03_v1.md`, com auditoria em
`validacoes/auditoria_orbita_quadratica_l0_o03.py` e resultado
`resultados/auditoria_orbita_quadratica_l0_o03.txt`. O representante `70` vale
`-(p-3)(p-4)` e a orbita vale `-6p^2+42p-72`.

Com isso, as 21 orbitas do refino L0 `(2,1)/(3,1)` estao cobertas por provas
R3 locais.

Atualizacao 2026-07-21: as 21 orbitas foram consolidadas em R3 em
`teorias/prova_agregada_l0_21_31_v1.md`, com auditoria em
`validacoes/auditoria_agregada_l0_21_31.py` e resultado
`resultados/auditoria_agregada_l0_21_31.txt`. A formula agregada e:

```txt
S_L0(2,1)/(3,1) = -6p^2 + 198p - 822.
```

## obsidian/labs/sato_tate_vertical_cliques/teorias/refino_l0_assinatura_41_v1_beta.md

# Refino L0 da assinatura (4,1) no saldo v3

## Autor

Guilherme Farias Lima

## Status

Resultado experimental / nota beta.

## Nivel de Rigor

R1. O resultado e um diagnostico por ajuste exato em 11 primos; ainda nao e
prova formal das formulas orbitais.

## Resumo

Depois do mapa complementar v3, a assinatura `(4,1)` permanece inteira no saldo
com `45` masks. O refino por orbitas de `S_3` em `x,y,z` separa esses masks em
9 orbitas, todas ajustadas sem termo `T5`.

O agregado experimental da assinatura e:

```txt
S_(4,1) = 6up + 30p - 60u - 246.
```

## Hipotese Central

Se a maquina L0 identificada nos blocos `(2,1)/(3,1)` tambem governa a
assinatura `(4,1)`, entao as 45 masks devem decompor em poucas orbitas `S_3`
com formulas em `p`, `u` e `up`, sem componente `T5`.

## Predicao

Ao somar cada orbita no dominio restrito `D`, esperamos observar ajustes exatos
na base:

```txt
p^3, p^2, p, 1, up, u, T5
```

com coeficiente de `T5` igual a zero.

## Resultado do Refino

```txt
O01 rep=79  tamanho=3  formula=6up-24u  [R3 em prova_orbita_41_o01_v1.md]
O02 rep=87  tamanho=6  formula=6p-42  [R3 em prova_orbitas_41_lineares_v1.md]
O03 rep=91  tamanho=6  formula=-24-12u  [R3 em prova_orbitas_41_menos24_menos12u_v1.md]
O04 rep=103 tamanho=6  formula=-24-12u  [R3 em prova_orbitas_41_menos24_menos12u_v1.md]
O05 rep=107 tamanho=6  formula=6p-42  [R3 em prova_orbitas_41_lineares_v1.md]
O06 rep=115 tamanho=6  formula=-24-12u  [R3 em prova_orbitas_41_menos24_menos12u_v1.md]
O07 rep=117 tamanho=3  formula=6p-24  [R3 em prova_orbitas_41_lineares_v1.md]
O08 rep=118 tamanho=6  formula=6p-42  [R3 em prova_orbitas_41_lineares_v1.md]
O09 rep=122 tamanho=3  formula=6p-24  [R3 em prova_orbitas_41_lineares_v1.md]
```

Somando:

```txt
S_(4,1) = 6up + 30p - 60u - 246.
```

## Validacao Computacional

- Arquivo: `validacoes/refino_l0_assinatura_41.py`
- Resultado: `resultados/refino_l0_assinatura_41.txt`
- Entrada: primos `p == 1 mod 4` em `[41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]`
- Status: `PASSOU`

Controles reportados:

```txt
masks_total=45
masks_cobertos_por_orbitas=45
orbitas=9
classes={'linear_com_up': 1, 'linear_p': 5, 'linear_com_u': 3}
ajustes_falhos=[]
orbitas_com_T5=[]
```

## Red Team

**Possivel contraexemplo:** o ajuste finito pode estar coincidindo para a lista
de 11 primos. A prova local ainda e obrigatoria.

**Risco de artefato:** baixo para a contabilidade orbital, porque as 45 masks
sao enumeradas diretamente por assinatura. Medio para as formulas, pois foram
obtidas por interpolacao contra invariantes conhecidos.

**Explicacao alternativa:** as orbitas podem ser consequencia de identidades
elementares de borda e nao de uma maquina L0 nova.

**Conclusao:** manter como R1/R2 beta. Nao promover ate provar pelo menos os
subblocos `6up-24u`, `-24-12u`, `6p-42` e `6p-24`.

## Limitações

1. Nao ha prova formal das nove formulas orbitais.
2. O termo `6up-24u = 6u(p-4)` aparece em uma unica orbita de tamanho 3 e deve
   ser tratado como alvo prioritario de prova.
3. A classificacao nao testa ainda se as orbitas lineares reciclam exatamente
   as mesmas decomposicoes usadas no bloco L0 `(2,1)/(3,1)`.

## Proximos Testes

1. Provar O01, representante `79=x(x-1)y(y-1)(x-y)`, com fator livre em `z`
   e soma quartica em duas variaveis, visando `6u(p-4)`.
2. Provar as tres orbitas `-24-12u`: O03, O04 e O06.
3. Provar as tres orbitas `6p-42`: O02, O05 e O08.
4. Provar as duas orbitas `6p-24`: O07 e O09.

## Atualizacao 2026-07-21

O01 foi promovida a R3 em `teorias/prova_orbita_41_o01_v1.md`, com auditoria
`validacoes/auditoria_orbita_41_o01.py`. A prova mostra que cada representante
e uma copia de `J(p)=2u` multiplicada pela fibra livre `p-4`.

O03, O04 e O06 foram promovidas a R3 em
`teorias/prova_orbitas_41_menos24_menos12u_v1.md`, com auditoria
`validacoes/auditoria_orbitas_41_menos24_menos12u.py`. Cada representante
decompoe em componentes `[-2,-2,-2u]`, logo vale `-4-2u`; cada orbita de
tamanho 6 vale `-24-12u`.

O02, O05, O07, O08 e O09 foram promovidas a R3 em
`teorias/prova_orbitas_41_lineares_v1.md`, com auditoria
`validacoes/auditoria_orbitas_41_lineares.py`. O bloco completo `(4,1)` foi
consolidado em `teorias/prova_agregada_41_v1.md`, com formula
`6up+30p-60u-246`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_32_v1_beta.md

# Refino da assinatura (3,2) no saldo v4

## Autor

Guilherme Farias Lima

## Status

Resultado experimental / nota beta.

## Nivel de Rigor

R1. O resultado e um diagnostico por ajuste exato em 11 primos; ainda nao e
prova formal das formulas orbitais.

## Resumo

Depois do mapa complementar v4, a assinatura `(3,2)` e o maior bloco pendente,
com `60` masks. O refino por orbitas de `S_3` separa esses masks em 12 orbitas,
todas ajustadas sem termo `T5`.

O agregado experimental da assinatura e:

```txt
S_(3,2) = 60p - 396 - 24u.
```

## Hipotese Central

Se a assinatura `(3,2)` pertence ao setor de somas internas curtas e bordas,
entao suas orbitas devem ter formulas em `p` e `u`, sem termo `T5` e sem termo
quadratico em `p`.

## Resultado do Refino

```txt
O01 rep=199 tamanho=6 formula=6p-42 [R3 em prova_orbitas_32_6p42_v1.md]
O02 rep=203 tamanho=6 formula=6p-42 [R3 em prova_orbitas_32_6p42_v1.md]
O03 rep=205 tamanho=6 formula=-24-12u [R3 em prova_orbitas_32_menos24_menos12u_v1.md]
O04 rep=206 tamanho=6 formula=-24-12u [R3 em prova_orbitas_32_menos24_menos12u_v1.md]
O05 rep=213 tamanho=3 formula=3p-21 [R3 em prova_orbitas_32_pequenas_v1.md]
O06 rep=214 tamanho=3 formula=9p-27 [R3 em prova_orbitas_32_pequenas_v1.md]
O07 rep=217 tamanho=6 formula=6p-42 [R3 em prova_orbitas_32_6p42_v1.md]
O08 rep=218 tamanho=6 formula=6p-42 [R3 em prova_orbitas_32_6p42_v1.md]
O09 rep=220 tamanho=6 formula=6p-42 [R3 em prova_orbitas_32_6p42_v1.md]
O10 rep=233 tamanho=3 formula=9p-27 [R3 em prova_orbitas_32_pequenas_v1.md]
O11 rep=234 tamanho=3 formula=3p-21 [R3 em prova_orbitas_32_pequenas_v1.md]
O12 rep=236 tamanho=6 formula=6p-42 [R3 em prova_orbitas_32_6p42_v1.md]
```

Somando:

```txt
S_(3,2) = 60p - 396 - 24u.
```

## Validacao Computacional

- Arquivo: `validacoes/refino_assinatura_32.py`
- Resultado: `resultados/refino_assinatura_32.txt`
- Entrada: primos `p == 1 mod 4` em `[41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]`
- Status: `PASSOU`

Controles reportados:

```txt
masks_total=60
masks_cobertos_por_orbitas=60
orbitas=12
classes={'linear_p': 10, 'linear_com_u': 2}
ajustes_falhos=[]
orbitas_com_T5=[]
```

## Red Team

**Possivel contraexemplo:** o ajuste finito pode coincidir nos 11 primos
testados. Provas locais ainda sao obrigatorias.

**Risco de artefato:** baixo para a contabilidade orbital; medio para as
formulas ate que sejam provadas por decomposicao interna.

**Explicacao alternativa:** a assinatura pode ser inteiramente explicada por
somas elementares ja usadas no bloco `(4,1)`, sem estrutura nova.

**Conclusao:** manter como R1/R2 beta. Nao promover ate provar as orbitas.

## Limitações

1. Ainda nao ha prova formal das 12 formulas orbitais.
2. O termo `u` esta concentrado nas orbitas O03 e O04.
3. As orbitas O06/O10 com `9p-27` nao apareceram no bloco `(4,1)` e merecem
   atencao separada.

## Proximos Testes

1. Provar O03/O04 com formula `-24-12u`, representantes `205` e `206`.
2. Provar as seis orbitas `6p-42`: O01/O02/O07/O08/O09/O12.
3. Provar as duas orbitas `3p-21`: O05/O11.
4. Provar as duas orbitas `9p-27`: O06/O10.

## Atualizacao 2026-07-21

O03 e O04 foram promovidas a R3 em
`teorias/prova_orbitas_32_menos24_menos12u_v1.md`, com auditoria
`validacoes/auditoria_orbitas_32_menos24_menos12u.py`. Os representantes
`205/206` decompõem em duas componentes `-2` e uma componente `-2u`; cada
representante vale `-4-2u`, e cada orbita vale `-24-12u`.

O01, O02, O07, O08, O09 e O12 foram promovidas a R3 em
`teorias/prova_orbitas_32_6p42_v1.md`, com auditoria
`validacoes/auditoria_orbitas_32_6p42.py`. Cada representante vale `p-7`; cada
orbita de tamanho 6 vale `6p-42`.

O05, O06, O10 e O11 foram promovidas a R3 em
`teorias/prova_orbitas_32_pequenas_v1.md`, com auditoria
`validacoes/auditoria_orbitas_32_pequenas.py`. Os representantes `213/234`
valem `p-7`, produzindo orbitas pequenas `3p-21`; os representantes `214/233`
valem `3p-9`, produzindo orbitas pequenas `9p-27`.

Com as 12 orbitas fechadas, o bloco `(3,2)` foi consolidado em R3 em
`teorias/prova_agregada_32_v1.md`, com auditoria
`validacoes/auditoria_agregada_32.py`. A soma agregada validada e:

```txt
S_(3,2) = 60p - 396 - 24u.
```

## obsidian/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_22_v1_beta.md

# Refino da assinatura (2,2) no saldo v5

## Autor

Guilherme Farias Lima

## Status

Resultado experimental / nota beta.

## Nivel de Rigor

R1. O resultado e um diagnostico por ajuste exato em 11 primos; ainda nao e
prova formal das formulas orbitais.

## Resumo

Depois do mapa complementar v5, a assinatura `(2,2)` e o maior bloco pendente,
com `45` masks. O refino por orbitas de `S_3` separa esses masks em 9 orbitas,
todas ajustadas sem termo `T5`.

O agregado experimental da assinatura e:

```txt
S_(2,2) = -6p^2 + 105p - 369.
```

## Hipotese Central

Se a assinatura `(2,2)` pertence ao setor de bordas degeneradas com dois fatores
de diferenca, entao suas orbitas devem ser explicadas por somas elementares,
sem termo `T5`. O teste adicional e verificar se o termo quadratico fica
concentrado em poucas orbitas pequenas.

## Resultado do Refino

```txt
O01 rep=195 tamanho=3 formula=9p-27 [R3 em prova_orbitas_22_lineares_finais_v1.md]
O02 rep=197 tamanho=6 formula=12p-48 [R3 em prova_orbitas_22_12p48_v1.md]
O03 rep=198 tamanho=6 formula=6p-42 [R3 em prova_orbitas_22_lineares_finais_v1.md]
O04 rep=201 tamanho=6 formula=6p-42 [R3 em prova_orbitas_22_lineares_finais_v1.md]
O05 rep=202 tamanho=6 formula=12p-48 [R3 em prova_orbitas_22_12p48_v1.md]
O06 rep=204 tamanho=6 formula=6p-42 [R3 em prova_orbitas_22_lineares_finais_v1.md]
O07 rep=212 tamanho=3 formula=-3p^2+21p-36 [R3 em prova_orbitas_22_quadraticas_v1.md]
O08 rep=216 tamanho=6 formula=12p-48 [R3 em prova_orbitas_22_12p48_v1.md]
O09 rep=232 tamanho=3 formula=-3p^2+21p-36 [R3 em prova_orbitas_22_quadraticas_v1.md]
```

Somando:

```txt
S_(2,2) = -6p^2 + 105p - 369.
```

## Validacao Computacional

- Arquivo: `validacoes/refino_assinatura_22.py`
- Resultado: `resultados/refino_assinatura_22.txt`
- Entrada: primos `p == 1 mod 4` em `[41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]`
- Status: `PASSOU`

Controles reportados:

```txt
masks_total=45
masks_cobertos_por_orbitas=45
orbitas=9
classes={'linear_p': 7, 'quadratica': 2}
ajustes_falhos=[]
orbitas_com_T5=[]
```

## Red Team

**Possivel contraexemplo:** o ajuste finito pode coincidir nos 11 primos
testados. Provas locais ainda sao obrigatorias.

**Risco de artefato:** baixo para a contabilidade orbital; medio para as
formulas, especialmente as orbitas quadraticas O07/O09.

**Explicacao alternativa:** o termo quadratico pode vir apenas da contagem do
complemento de uma diagonal proibida, sem fenomeno aritmetico novo.

**Conclusao:** manter como R1/R2 beta. Nao promover ate provar as orbitas.

## Limitacoes

1. Ainda nao ha prova formal das 9 formulas orbitais.
2. O termo quadratico esta concentrado em O07 e O09.
3. Nao ha termo `u` nem `T5` no ajuste, mas isso ainda depende de validacao
   por prova local.

## Proximos Testes

1. Provar O07/O09, representantes `212` e `232`, formula orbital
   `-3p^2+21p-36`.
2. Provar as tres orbitas `12p-48`: O02/O05/O08.
3. Provar as tres orbitas `6p-42`: O03/O04/O06.
4. Provar O01 com `9p-27`.
5. Consolidar o bloco `(2,2)` em prova agregada R3.

## Atualizacao 2026-07-22

O07 e O09 foram promovidas a R3 em
`teorias/prova_orbitas_22_quadraticas_v1.md`, com auditoria
`validacoes/auditoria_orbitas_22_quadraticas.py`. Os representantes `212` e
`232` valem `-(p-3)(p-4)`, e cada orbita de tamanho 3 vale:

```txt
-3p^2 + 21p - 36.
```

O02, O05 e O08 foram promovidas a R3 em
`teorias/prova_orbitas_22_12p48_v1.md`, com auditoria
`validacoes/auditoria_orbitas_22_12p48.py`. Os representantes `197`, `202` e
`216` valem `2p-8`, e cada orbita de tamanho 6 vale:

```txt
12p - 48.
```

O01, O03, O04 e O06 foram promovidas a R3 em
`teorias/prova_orbitas_22_lineares_finais_v1.md`, com auditoria
`validacoes/auditoria_orbitas_22_lineares_finais.py`. O representante `195`
vale `3p-9`, produzindo a orbita pequena `9p-27`; os representantes
`198/201/204` valem `p-7`, produzindo orbitas `6p-42`.

Com as 9 orbitas fechadas, o bloco `(2,2)` foi consolidado em R3 em
`teorias/prova_agregada_22_v1.md`, com auditoria
`validacoes/auditoria_agregada_22.py`. A soma agregada validada e:

```txt
S_(2,2) = -6p^2 + 105p - 369.
```

## obsidian/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_30_v1_beta.md

# Refino da assinatura (3,0) no saldo v6

## Autor

Guilherme Farias Lima

## Status

Resultado experimental / nota beta.

## Nivel de Rigor

R1. O resultado e um diagnostico por ajuste exato em 11 primos; ainda nao e
prova formal das formulas orbitais.

## Resumo

Depois do mapa complementar v6, a assinatura `(3,0)` e o maior bloco pendente,
com `20` masks. O refino por orbitas de `S_3` separa esses masks em 6 orbitas,
todas ajustadas por formulas lineares em `p`, sem `u` e sem `T5`.

O agregado experimental da assinatura e:

```txt
S_(3,0) = 36p - 156.
```

## Hipotese Central

Se a assinatura `(3,0)` e um bloco de borda pura sem fatores de diferenca,
entao suas orbitas devem ser explicadas por produtos de somas univariadas e por
exclusoes simples do dominio `D`, sem termos `u`, `T5` ou `p^2`.

## Resultado do Refino

```txt
O01 rep=7  tamanho=6 formula=12p-48 [R3 em prova_orbitas_30_12p48_v1.md]
O02 rep=11 tamanho=6 formula=12p-48 [R3 em prova_orbitas_30_12p48_v1.md]
O03 rep=21 tamanho=1 formula=3p-9 [R3 em prova_orbitas_30_pequenas_v1.md]
O04 rep=22 tamanho=3 formula=3p-21 [R3 em prova_orbitas_30_pequenas_v1.md]
O05 rep=26 tamanho=3 formula=3p-21 [R3 em prova_orbitas_30_pequenas_v1.md]
O06 rep=42 tamanho=1 formula=3p-9 [R3 em prova_orbitas_30_pequenas_v1.md]
```

Somando:

```txt
S_(3,0) = 36p - 156.
```

## Validacao Computacional

- Arquivo: `validacoes/refino_assinatura_30.py`
- Resultado: `resultados/refino_assinatura_30.txt`
- Entrada: primos `p == 1 mod 4` em `[41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]`
- Status: `PASSOU`

Controles reportados:

```txt
masks_total=20
masks_cobertos_por_orbitas=20
orbitas=6
classes={'linear_p': 6}
ajustes_falhos=[]
orbitas_com_T5=[]
```

## Red Team

**Possivel contraexemplo:** o ajuste finito pode coincidir nos 11 primos
testados. Provas locais ainda sao obrigatorias.

**Risco de artefato:** baixo para a contabilidade orbital; medio para as
formulas ate derivacao por somas elementares.

**Explicacao alternativa:** as formulas podem ser apenas contagens de bordas no
dominio `D`, sem nova estrutura aritmetica.

**Conclusao:** manter como R1/R2 beta. Nao promover ate provar as orbitas.

## Limitacoes

1. Ainda nao ha prova formal das 6 formulas orbitais.
2. A ausencia de `u` e `T5` foi testada por ajuste finito, nao demonstrada.
3. O bloco parece simples, mas ainda exige controle explicito das exclusoes
   `0,1,x,y,z`.

## Proximos Testes

1. Provar O01/O02 com `12p-48`, representantes `7` e `11`.
2. Provar O03/O06 com `3p-9`, representantes `21` e `42`.
3. Provar O04/O05 com `3p-21`, representantes `22` e `26`.
4. Consolidar o bloco `(3,0)` em prova agregada R3.

## Atualizacao 2026-07-22

O01 e O02 foram promovidas a R3 em
`teorias/prova_orbitas_30_12p48_v1.md`, com auditoria
`validacoes/auditoria_orbitas_30_12p48.py`. Os representantes `7` e `11`
valem `2p-8`, e cada orbita de tamanho 6 vale:

```txt
12p - 48.
```

O03, O04, O05 e O06 foram promovidas a R3 em
`teorias/prova_orbitas_30_pequenas_v1.md`, com auditoria
`validacoes/auditoria_orbitas_30_pequenas.py`. Os representantes `21/42`
valem `3p-9`; os representantes `22/26` valem `p-7`, produzindo orbitas
`3p-21`.

Com as 6 orbitas fechadas, o bloco `(3,0)` foi consolidado em R3 em
`teorias/prova_agregada_30_v1.md`, com auditoria
`validacoes/auditoria_agregada_30.py`. A soma agregada validada e:

```txt
S_(3,0) = 36p - 156.
```

## obsidian/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_11_v1_beta.md

# Refino beta da assinatura (1,1)

## Autor

Guilherme Farias Lima

## Status

Resultado experimental por orbitas. Nao promover para R3 antes de provas locais
ou auditoria independente das orbitas.

## Nivel de Rigor

R1/R2 beta.

## Resumo

Esta nota registra o refino da assinatura pendente `(1,1)` apos o mapa v7. O
objetivo era testar o menor caso misto com um fator de vertice e um fator de
diferenca.

Resultado principal:

```txt
18 masks
4 orbitas de S_3
2 orbitas quadraticas
2 orbitas lineares
zero T5
zero u
S_(1,1) = -12p^2 + 96p - 192
```

## Hipotese

Se um unico fator de diferenca ainda estiver abaixo do limiar de conectividade
que produz `T5`, entao a assinatura `(1,1)` deve decompor em formulas
polinomiais elementares em `p`, possivelmente com termo quadratico por borda
degenerada, mas sem `u` e sem `T5`.

## Predicao

Ao decompor os 18 masks por orbitas de `S_3` e ajustar contra
`p^3,p^2,p,1,up,u,T5`, esperamos:

- cobertura orbital de `18/18`;
- nenhum ajuste falho;
- nenhuma orbita com `T5`;
- formula agregada polinomial em `p`.

## Validacao Computacional

- Arquivo: `validacoes/refino_assinatura_11.py`
- Resultado: `resultados/refino_assinatura_11.txt`
- Primos: `41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`
- Status: `PASSOU`

Controles:

```txt
masks_total=18
masks_cobertos_por_orbitas=18
orbitas=4
classes={'quadratica': 2, 'linear_p': 2}
ajustes_falhos=[]
orbitas_com_T5=[]
```

## Orbitas

```txt
O01 tamanho=6 rep=65  nome=x*x-y
    masks=[65, 68, 129, 144, 260, 272]
    formula=-6p^2+42p-72

O02 tamanho=6 rep=66  nome=x-1*x-y
    masks=[66, 72, 130, 160, 264, 288]
    formula=-6p^2+42p-72

O03 tamanho=3 rep=80  nome=z*x-y
    masks=[80, 132, 257]
    formula=6p-24

O04 tamanho=3 rep=96  nome=z-1*x-y
    masks=[96, 136, 258]
    formula=6p-24
```

Agregado:

```txt
S_(1,1) = -12p^2 + 96p - 192.
```

## Interpretacao

A primeira assinatura mista `(1,1)` ainda nao carrega `T5` nem `u`. O termo
quadratico aparece nas duas orbitas maiores O01/O02, enquanto as orbitas O03/O04
sao lineares.

Isto apoia a regra de triagem:

```txt
um fator de diferenca isolado nao basta para introduzir T5.
```

Essa regra permanece hipotese operacional, nao teorema.

## Red Team

**Possivel contraexemplo:** uma das orbitas pode falhar fora dos 11 primos
testados.

**Risco de artefato:** baixo para a particao orbital e a soma direta por
Hadamard; medio para a formula fechada, pois ainda e ajuste finito.

**Risco de promocao indevida:** alto se a nota for usada como prova. O status
correto e beta.

**Explicacao alternativa:** o termo quadratico pode ser apenas efeito de
exclusoes `z in {0,1,x,y}` no dominio `D`, como ocorreu em orbitas quadraticas
anteriores.

**Conclusao:** manter beta e provar O01/O02 primeiro.

## Proximo Passo

Provar as orbitas quadraticas O01/O02:

```txt
O01/O02 = -6p^2 + 42p - 72
```

Predicao por representante:

```txt
rep 65 = rep 66 = -p^2 + 7p - 12.
```

Depois, provar O03/O04:

```txt
O03/O04 = 6p - 24
```

## obsidian/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_12_v1_beta.md

# Refino beta da assinatura (1,2)

## Autor

Guilherme Farias Lima

## Status

Resultado experimental por orbitas. Nao promover para R3 antes de provas locais
ou auditoria independente das orbitas.

## Nivel de Rigor

R1/R2 beta.

## Resumo

Esta nota registra o refino da assinatura pendente `(1,2)` apos o mapa v8. O
objetivo era testar se dois fatores de diferenca, junto com um fator de vertice,
ja introduzem `u` ou `T5`.

Resultado principal:

```txt
18 masks
4 orbitas de S_3
4 orbitas lineares em p
zero T5
zero u
S_(1,2) = 30p - 138
```

## Hipotese

Se dois fatores de diferenca ainda estiverem abaixo do limiar de conectividade
que produz `T5`, entao a assinatura `(1,2)` deve decompor em formulas
elementares em `p`, sem `u` e sem `T5`.

## Predicao

Ao decompor os 18 masks por orbitas de `S_3` e ajustar contra
`p^3,p^2,p,1,up,u,T5`, esperamos:

- cobertura orbital de `18/18`;
- nenhum ajuste falho;
- nenhuma orbita com `T5`;
- registrar explicitamente se aparece `u`.

## Validacao Computacional

- Arquivo: `validacoes/refino_assinatura_12.py`
- Resultado: `resultados/refino_assinatura_12.txt`
- Primos: `41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`
- Status: `PASSOU`

Controles:

```txt
masks_total=18
masks_cobertos_por_orbitas=18
orbitas=4
classes={'linear_p': 4}
ajustes_falhos=[]
orbitas_com_u=[]
orbitas_com_T5=[]
```

## Orbitas

```txt
O01 tamanho=3 rep=193 nome=x*x-y*x-z
    masks=[193, 324, 400]
    formula=3p-21

O02 tamanho=3 rep=194 nome=x-1*x-y*x-z
    masks=[194, 328, 416]
    formula=3p-21

O03 tamanho=6 rep=196 nome=y*x-y*x-z
    masks=[196, 208, 321, 336, 385, 388]
    formula=12p-48

O04 tamanho=6 rep=200 nome=y-1*x-y*x-z
    masks=[200, 224, 322, 352, 386, 392]
    formula=12p-48
```

Agregado:

```txt
S_(1,2) = 30p - 138.
```

## Interpretacao

A assinatura `(1,2)` ficou ainda mais simples do que `(1,1)`: nao ha termo
quadratico, `u` ou `T5`. Isto apoia, de forma apenas experimental, que a presenca
de dois fatores de diferenca isolados ainda nao basta para produzir conteudo
quartico.

## Red Team

**Possivel contraexemplo:** uma das formulas lineares pode falhar fora dos 11
primos testados.

**Risco de artefato:** baixo para a particao orbital e medio para as formulas,
pois ainda sao ajustes finitos.

**Risco de promocao indevida:** alto se a nota for usada como prova. O status
correto e beta.

**Explicacao alternativa:** as quatro orbitas podem ser apenas novas instancias
dos mecanismos lineares `p-7` e `2p-8` ja vistos em blocos anteriores.

**Conclusao:** manter beta e provar O03/O04 primeiro, por serem as orbitas
maiores.

## Proximo Passo

Provar as orbitas O03/O04:

```txt
O03/O04 = 12p - 48
```

Predicao por representante:

```txt
rep 196 = rep 200 = 2p - 8.
```

Depois, provar O01/O02:

```txt
O01/O02 = 3p - 21
```

## obsidian/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_51_v1_beta.md

# Refino beta da assinatura (5,1)

## Autor

Guilherme Farias Lima

## Status

Resultado experimental por orbitas. Nao promover para R3 antes de provas locais
ou auditoria independente das orbitas.

## Nivel de Rigor

R1/R2 beta.

## Resumo

Esta nota registra o refino da assinatura pendente `(5,1)` apos o mapa v9. O
objetivo era testar se `(5,1)` e complemento/translacao de `(1,2)` e se essa
relacao preserva a classe linear sem `u`.

Resultado principal:

```txt
18 masks
4 orbitas de S_3
2 orbitas linear_com_u
2 orbitas linear_p
zero T5
S_(5,1) = 12p - 108 - 12u
```

## Hipotese

Se `(5,1)` for apenas o complemento estrutural de `(1,2)` sem alterar a classe
da soma no dominio `D`, entao suas orbitas devem preservar formulas lineares em
`p`, sem `u` e sem `T5`.

## Predicao

Ao decompor os 18 masks por orbitas de `S_3` e ajustar contra
`p^3,p^2,p,1,up,u,T5`, esperamos:

- cobertura orbital de `18/18`;
- nenhum ajuste falho;
- nenhuma orbita com `T5`;
- verificar se os complementos das orbitas de `(1,2)` coincidem com as orbitas
  de `(5,1)`;
- registrar explicitamente se aparece `u`.

## Validacao Computacional

- Arquivo: `validacoes/refino_assinatura_51.py`
- Resultado: `resultados/refino_assinatura_51.txt`
- Primos: `41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`
- Status: `PASSOU`

Controles:

```txt
masks_total=18
masks_cobertos_por_orbitas=18
orbitas=4
classes={'linear_com_u': 2, 'linear_p': 2}
ajustes_falhos=[]
orbitas_com_u=[1, 2]
orbitas_com_T5=[]
complementos_12_em_51=[True, True, True, True]
```

## Comparacao com (1,2)

As quatro orbitas de `(5,1)` sao exatamente os complementos bitwise das quatro
orbitas de `(1,2)`:

```txt
(1,2) O01 [193, 324, 400] -> complemento [111, 187, 318]
(1,2) O02 [194, 328, 416] -> complemento [95, 183, 317]
(1,2) O03 [196, 208, 321, 336, 385, 388] -> complemento [123, 126, 175, 190, 303, 315]
(1,2) O04 [200, 224, 322, 352, 386, 392] -> complemento [119, 125, 159, 189, 287, 311]
```

Portanto a relacao estrutural por complemento existe. A classe da formula,
porem, nao e preservada: `(1,2)` era puramente linear em `p`, enquanto `(5,1)`
introduz termo em `u`.

## Orbitas

```txt
O01 tamanho=3 rep=95 nome=x*x-1*y*y-1*z*x-y
    masks=[95, 183, 317]
    formula=-12-6u

O02 tamanho=3 rep=111 nome=x*x-1*y*y-1*z-1*x-y
    masks=[111, 187, 318]
    formula=-12-6u

O03 tamanho=6 rep=119 nome=x*x-1*y*z*z-1*x-y
    masks=[119, 125, 159, 189, 287, 311]
    formula=6p-42

O04 tamanho=6 rep=123 nome=x*x-1*y-1*z*z-1*x-y
    masks=[123, 126, 175, 190, 303, 315]
    formula=6p-42
```

Agregado:

```txt
S_(5,1) = 12p - 108 - 12u.
```

## Interpretacao

O complemento bitwise de `(1,2)` preserva a particao orbital, mas nao preserva a
classe aritmetica das formulas. O excesso de fatores de vertice em `(5,1)`
parece criar bordas com conteudo Jacobsthal/quartico de ordem 4, capturado por
`u`, sem introduzir `T5`.

## Red Team

**Possivel contraexemplo:** uma das formulas pode falhar fora dos 11 primos
testados.

**Risco de artefato:** baixo para a particao orbital e para a comparacao de
complementos; medio para as formulas, pois ainda sao ajustes finitos.

**Risco de promocao indevida:** alto se a nota for usada como prova. O status
correto e beta.

**Explicacao alternativa:** as orbitas O01/O02 podem reciclar a identidade
`J=2u` ou uma borda ja vista em blocos corretivos, sem representar fenomeno novo.

**Conclusao:** manter beta e provar primeiro O01/O02, pois sao as orbitas que
introduzem `u`.

## Proximo Passo

Provar as orbitas O01/O02:

```txt
O01/O02 = -12 - 6u
```

Depois, provar O03/O04:

```txt
O03/O04 = 6p - 42
```

## obsidian/labs/sato_tate_vertical_cliques/teorias/refino_bordas_puras_20_40_v1_beta.md

# Refino beta das bordas puras (2,0) e (4,0)

## Autor

Guilherme Farias Lima

## Status

Resultado experimental / diagnostico orbital.

## Nivel de Rigor

R1/R2 beta. O resultado abaixo vem de ajuste exato finito em 11 primos e
comparacao estrutural por orbitas; ainda nao e prova formal das formulas.

## Hipotese Central

As assinaturas de borda pura `(2,0)` e `(4,0)`, remanescentes no saldo v10,
devem ser duais por complemento restrito aos seis bits de vertice.

## Predicao

Ao decompor ambas por orbitas de `S_3`, espera-se:

1. cobertura de 15 masks em cada assinatura;
2. ausencia de termo `T5`;
3. casamento das orbitas por complemento dos bits `0..5`;
4. formulas suficientemente simples para orientar provas locais.

## Validacao Computacional

- Arquivo: `validacoes/refino_bordas_puras_20_40.py`
- Resultado: `resultados/refino_bordas_puras_20_40.txt`
- Status: `PASSOU`

Controles executados:

```txt
masks_total=15 em cada assinatura
masks_cobertos_por_orbitas=15 em cada assinatura
ajustes_falhos=[]
orbitas_com_T5=[]
```

## Resultado Experimental

A auditoria confirmou que o complemento restrito aos bits de vertice leva cada
orbita de `(2,0)` a uma orbita de `(4,0)`.

O complemento total nao e a transformacao correta para esta comparacao, pois
tambem troca os bits de diferenca e muda `pair=0` para `pair=3`.

### Assinatura (2,0)

```txt
O01 = [3, 12, 48]                     = -3p^2 + 21p - 36
O02 = [5, 17, 20]                     = -3p^2 + 21p - 36
O03 = [6, 9, 18, 24, 33, 36]          = 12p - 48
O04 = [10, 34, 40]                    = -3p^2 + 21p - 36
```

Agregado:

```txt
S_(2,0) = -9p^2 + 75p - 156.
```

### Assinatura (4,0)

```txt
O01 = [15, 51, 60]                    = -3p^2 + 21p - 36
O02 = [23, 29, 53]                    = 3p - 21
O03 = [27, 30, 39, 45, 54, 57]        = 12p - 48
O04 = [43, 46, 58]                    = 3p - 21
```

Agregado:

```txt
S_(4,0) = -3p^2 + 39p - 126.
```

### Comparacao por Complemento de Vertices

```txt
(2,0) O01 -> (4,0) O01
(2,0) O02 -> (4,0) O04
(2,0) O03 -> (4,0) O03
(2,0) O04 -> (4,0) O02
```

O casamento estrutural e exato, mas a formula nao e preservada para O02/O04:
as orbitas quadraticas correspondentes em `(2,0)` viram orbitas lineares
`3p-21` em `(4,0)`. Isso indica que a dualidade por complemento de vertices
tem termos corretivos de borda no dominio restrito `D`.

### Agregado Combinado

```txt
S_(2,0) + S_(4,0) = -12p^2 + 114p - 282.
```

## Interpretacao

Este refino sugere que `(2,0)` e `(4,0)` devem ser tratados como um par dual.
Isso reduz o risco de duplicar provas: uma prova local para uma orbita de
`(2,0)` deve indicar a prova correspondente em `(4,0)` via complemento de
vertices, desde que os termos de borda removidos do dominio `D` sejam tratados
explicitamente.

## Red Team

**Risco de falso positivo por ajuste finito:** presente; as formulas ainda
precisam de prova local.

**Risco de confundir complemento total com dualidade:** controlado pela
auditoria. O complemento total nao preserva `pair=0`; a dualidade observada usa
apenas os seis bits de vertice.

**Risco de promocao indevida:** este documento nao promove `(2,0)` ou `(4,0)` a
R3. Ele apenas define a proxima rota de prova.

## Proximo Passo

Provar primeiro a orbita comum `O03`, que vale `12p-48` em ambos os blocos, e
depois isolar por que o complemento de vertices transforma duas orbitas
quadraticas de `(2,0)` nas orbitas lineares `3p-21` de `(4,0)`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/refino_extremos_10_50_v1_beta.md

# Refino beta dos extremos (1,0) e (5,0)

## Autor

Guilherme Farias Lima

## Status

Resultado experimental / diagnostico orbital.

## Nivel de Rigor

R1/R2 beta. O resultado vem de ajuste exato finito em 11 primos e comparacao
estrutural por orbitas; ainda nao e prova formal das somas locais.

## Hipotese Central

As assinaturas extremas `(1,0)` e `(5,0)`, remanescentes no saldo v11, devem
ser duais por complemento restrito aos seis bits de vertice.

## Predicao

Ao decompor ambas por orbitas de `S_3`, espera-se:

1. cobertura de 6 masks em cada assinatura;
2. ausencia de termo `T5`;
3. casamento das orbitas por complemento dos bits `0..5`;
4. formulas pequenas, provavelmente lineares ou quadraticas de borda.

## Validacao Computacional

- Arquivo: `validacoes/refino_extremos_10_50.py`
- Resultado: `resultados/refino_extremos_10_50.txt`
- Status: `PASSOU`
- Primos: `41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`

## Resultado Experimental

### Assinatura `(1,0)`

| Orbita | Masks | Formula orbital | Classe |
| --- | --- | --- | --- |
| O01 | `[1, 4, 16]` | `-3p^2 + 21p - 36` | quadratica |
| O02 | `[2, 8, 32]` | `-3p^2 + 21p - 36` | quadratica |

Agregado:

```txt
S_(1,0) = -6p^2 + 42p - 72
```

### Assinatura `(5,0)`

| Orbita | Masks | Formula orbital | Classe |
| --- | --- | --- | --- |
| O01 | `[31, 55, 61]` | `3p - 21` | linear_p |
| O02 | `[47, 59, 62]` | `3p - 21` | linear_p |

Agregado:

```txt
S_(5,0) = 6p - 42
```

### Agregado combinado

```txt
S_(1,0) + S_(5,0) = -6p^2 + 48p - 114
```

### Comparacao por complemento

O complemento restrito aos seis bits de vertice casa as orbitas:

- `[1, 4, 16] -> [47, 59, 62]`;
- `[2, 8, 32] -> [31, 55, 61]`.

O complemento total nao casa `(1,0)` com `(5,0)`: ele envia as orbitas para
assinatura `(5,3)`. A involucao `1-menos` troca as duas orbitas dentro de
`(1,0)`.

## Red Team

**Risco de falso positivo por ajuste finito:** presente; as formulas ainda
precisam de prova local.

**Risco de confundir complemento total com dualidade:** controlado pela
auditoria. O complemento total muda `pair=0` para `pair=3`; a comparacao correta
usa apenas complemento de vertices.

**Risco de promocao indevida:** este documento nao promove `(1,0)` ou `(5,0)` a
R3. Ele apenas define a proxima rota de prova.

**Anomalia estrutural:** a dualidade por complemento de vertices casa as orbitas,
mas nao preserva a classe da formula: `(1,0)` e quadratica enquanto `(5,0)` e
linear. Isso repete a quebra quadratica-linear observada em partes de
`(2,0)/(4,0)` e deve ser explicado por prova local, nao assumido por simetria.

## Proximo Passo

As quatro orbitas identificadas pelo refino foram provadas em
`teorias/prova_orbitas_10_50_extremos_v1.md`. Proximo passo operacional:

1. criar auditoria agregada `(1,0)/(5,0)`;
2. incorporar o par ao mapa global v12, reduzindo o saldo de `23` para
   `11` masks se a contabilidade for disjunta.

## obsidian/labs/sato_tate_vertical_cliques/teorias/refino_saldo_v12_11_masks_v1_beta.md

# Refino beta do saldo v12 de 11 masks

## Autor

Guilherme Farias Lima

## Status

Resultado experimental / diagnostico orbital inconclusivo.

## Nivel de Rigor

R1/R2 beta. O resultado vem de ajuste exato finito em 11 primos e decomposicao
orbital do saldo v12; ainda nao e prova formal.

## Hipotese Central

Os 11 masks restantes do mapa v12 deveriam fechar por orbitas pequenas e
formulas polinomiais elementares, sem termos `u` ou `T5`.

Resultado da validacao: a parte "sem `T5`" sobreviveu; a parte "sem `u`" foi
refutada pela orbita `(6,1)`.

## Predicao

Ao decompor os masks `[0, 63, 64, 127, 128, 191, 192, 256, 319, 320, 384]`
por orbitas de `S_3`, espera-se:

1. cobertura exata dos 11 masks;
2. ausencia de termo `u`;
3. ausencia de termo `T5`;
4. formulas constantes, lineares ou quadraticas elementares.

## Validacao Computacional

- Arquivo: `validacoes/refino_saldo_v12_11_masks.py`
- Resultado: `resultados/refino_saldo_v12_11_masks.txt`
- Status: `INCONCLUSIVO`
- Auditoria independente: `validacoes/auditoria_saldo_v12_11_masks_formulas.py`
- Resultado independente: `resultados/auditoria_saldo_v12_11_masks_formulas.txt`
- Status independente: `PASSOU` em 14/14 primos

## Resultado Experimental

| Orbita | Assinatura | Masks | Formula | Classe |
| --- | --- | --- | --- | --- |
| O01 | `(0,0)` | `[0]` | `p^3 - 9p^2 + 26p - 24` | cubica |
| O02 | `(6,0)` | `[63]` | `3p - 9` | linear_p |
| O03 | `(0,1)` | `[64,128,256]` | `6p - 24` | linear_p |
| O04 | `(6,1)` | `[127,191,319]` | `-12 - 6u` | linear_com_u |
| O05 | `(0,2)` | `[192,320,384]` | `-3p^2 + 21p - 36` | quadratica |

Agregado do saldo v12:

```txt
S_saldo_v12 = p^3 - 12p^2 + 56p - 105 - 6u
```

Controles:

- `masks_total=11`;
- `masks_unicos=11`;
- `masks_cobertos_por_orbitas=11`;
- `ajustes_falhos=[]`;
- `orbitas_com_T5=[]`;
- `orbitas_com_u=[4]`.

## Red Team

**Risco de falso positivo por ajuste finito:** presente; as formulas ainda
precisam de prova local.

**Risco de tautologia polinomial:** parcial nas orbitas O01/O02/O03/O05. A
orbita O04 carrega `u`, portanto nao e puramente polinomial em `p`.

**Anomalia:** a unica orbita com termo aritmetico e a extrema `(6,1)`,
`[127,191,319]`, com formula `-12-6u`. Isso precisa de prova local antes de
qualquer fechamento total.

**Risco de promocao indevida:** este documento nao promove o saldo final a R3.
Ele apenas define a proxima rota de prova.

## Proximo Passo

Provar localmente cada orbita do saldo v12, com prioridade para a anomalia
`[127,191,319] = -12-6u`. Se todas passarem, criar a auditoria final dos
512 masks.

## obsidian/labs/sato_tate_vertical_cliques/teorias/formulas_quadraticas_ancoradas_c4_gamma_v1.md

# Formulas Quadraticas Ancoradas de `c_4(Gamma_e)`

## Autor

Guilherme Farias Lima

## Status

Proposicao local para as classes Q1/Q2/Q3.

## Nivel de Rigor

R2 computacional/formal local.

## Objetivo

Derivar formulas fechadas para as tres classes quadraticas apenas ancoradas da
expansao:

```txt
M4(p)=24*2^14*c_4(Gamma_e)
     = sum_{D4} prod_f (1+chi(f)),
```

no dominio ordenado:

```txt
D4 = {(x1,x2,x3,x4) : xi notin {0,1}, xi != xj}.
```

Esta nota nao usa `W_3`, `3F2`, newforms, regressao ou orbitas `X_k`.

## Classes Tratadas

Da classificacao S1-241:

```txt
Q1: anchor_same_vertex        A_1^0 A_1^1
Q2: anchor_distinct_same_side A_1^0 A_2^0
Q3: anchor_distinct_cross     A_1^0 A_2^1
```

onde:

```txt
A_i^0=x_i,
A_i^1=x_i-1.
```

## Hipotese

Se as classes Q1/Q2/Q3 dependem apenas das somas elementares de Legendre em
`U=F_p\{0,1}`, entao suas formulas devem ser polinomiais em `p`:

```txt
Q1(p)=-(p-3)(p-4)(p-5),
Q2(p)=-(p-3)(p-4)(p-5),
Q3(p)= 2(p-4)(p-5).
```

## Predicao

A enumeracao direta em `D4` deve bater exatamente com essas formulas em todos
os primos `p == 1 mod 4` testados. As multiplicidades globais continuam as de
S1-241:

```txt
Q1: 4,
Q2: 12,
Q3: 12.
```

## Derivacao

Defina:

```txt
U = F_p \ {0,1}.
```

Usamos tres identidades elementares:

```txt
sum_{x in U} chi(x) = -1,
sum_{x in U} chi(x-1) = -1,
sum_{x in U} chi(x(x-1)) = -1.
```

A terceira identidade segue da soma quadratica nao degenerada
`sum_x chi(x(x-1))=-1`; os termos `x=0,1` contribuem zero.

### Q1

Para o representante `A_1^0 A_1^1`, fixe `x1=x`. As escolhas ordenadas de
`x2,x3,x4` em `U\{x}` sao:

```txt
(p-3)(p-4)(p-5).
```

Logo:

```txt
Q1 = (p-3)(p-4)(p-5) sum_{x in U} chi(x(x-1))
   = -(p-3)(p-4)(p-5).
```

### Q2

Para o representante `A_1^0 A_2^0`, as escolhas ordenadas de `x3,x4` apos
fixar `x1 != x2` sao:

```txt
(p-4)(p-5).
```

A soma em `x1,x2` e:

```txt
sum_{x != y in U} chi(x)chi(y)
  = (sum_{x in U} chi(x))^2 - sum_{x in U} chi(x)^2
  = 1 - (p-2)
  = -(p-3).
```

Portanto:

```txt
Q2 = -(p-3)(p-4)(p-5).
```

### Q3

Para o representante `A_1^0 A_2^1`, novamente ha `(p-4)(p-5)` escolhas para
`x3,x4`. A soma em `x1,x2` e:

```txt
sum_{x != y in U} chi(x)chi(y-1)
  = (sum_{x in U} chi(x))(sum_{y in U} chi(y-1))
    - sum_{x in U} chi(x)chi(x-1)
  = 1 - (-1)
  = 2.
```

Logo:

```txt
Q3 = 2(p-4)(p-5).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_formulas_quadraticas_ancoradas_c4_gamma.py`
- Resultado: `resultados/auditoria_formulas_quadraticas_ancoradas_c4_gamma.txt`
- Status esperado: `PASSOU`

## Red Team

**Possivel contraexemplo:** diagonal `x1=x2` removida incorretamente em Q2/Q3.

**Risco de artefato:** baixo para Q1/Q2/Q3, pois a derivacao usa apenas somas
elementares e a auditoria enumera `D4` diretamente.

**Metrica mede o avanco real?** Sim para fechar as tres classes ancoradas; nao
para `W_3`.

**Explicacao alternativa:** a igualdade Q1=Q2 e o colapso Q3 com classes
disjuntas de S1-241 ainda podem ser fenomenos de grau 2; isso nao autoriza
fundir as sete classes sem prova para Q4..Q7.

**Conclusao:** Q1/Q2/Q3 podem ser usadas como bloco fechado na expansao
quadratica de `M4`; classes com arestas internas permanecem pendentes.

## Limitacoes

1. Nao deriva Q4, Q5, Q6 ou Q7.
2. Nao classifica termos de grau maior que 2.
3. Nao valida `W_3`.
4. Nao mapeia termos para `X_k`.

## Proximo Passo

Derivar formulas para as classes com aresta interna `Q4/Q5/Q6/Q7`, comecando
por testar se:

```txt
Q4 = Q6 = Q1,
Q5 = Q7 = Q3
```

por uma identidade de translacao/fibra, sem assumir isso por coincidencia
numerica.

## obsidian/labs/sato_tate_vertical_cliques/teorias/formulas_quadraticas_internas_c4_gamma_v1.md

# Formulas Quadraticas com Arestas Internas de `c_4(Gamma_e)`

## Autor

Guilherme Farias Lima

## Status

Proposicao local para as classes Q4/Q5/Q6/Q7.

## Nivel de Rigor

R2 computacional/formal local.

## Objetivo

Derivar formulas fechadas para as quatro classes quadraticas que envolvem
arestas internas na expansao:

```txt
M4(p)=24*2^14*c_4(Gamma_e)
     = sum_{D4} prod_f (1+chi(f)),
```

com:

```txt
D4 = {(x1,x2,x3,x4) : xi notin {0,1}, xi != xj}.
```

Esta nota nao usa `W_3`, `3F2`, newforms, regressao ou orbitas `X_k`.

## Classes Tratadas

Da classificacao S1-241:

```txt
Q4: anchor_edge_incident A_1^0 E_12
Q5: anchor_edge_disjoint A_1^0 E_23
Q6: edge_edge_adjacent   E_12 E_13
Q7: edge_edge_disjoint   E_12 E_34
```

onde:

```txt
A_i^0=x_i,
E_ij=x_i-x_j.
```

## Hipotese

Se as bordas `0,1` e diagonais sao removidas corretamente, entao as quatro
classes internas colapsam nos mesmos dois polinomios ja vistos em Q1/Q2/Q3:

```txt
Q4(p)=Q6(p)=-(p-3)(p-4)(p-5),
Q5(p)=Q7(p)=2(p-4)(p-5).
```

## Identidades Locais

Escreva:

```txt
U = F_p \ {0,1}.
```

Para `x in U`:

```txt
sum_{y in U, y != x} chi(x-y) = -chi(x)-chi(x-1).
```

Isto vem de `sum_y chi(x-y)=0`, retirando `y=0,1`; o termo `y=x` contribui
zero.

Tambem usamos:

```txt
sum_{x in U} chi(x) = -1,
sum_{x in U} chi(x-1) = -1,
sum_{x in U} chi(x(x-1)) = -1.
```

Como `p == 1 mod 4`, `chi(a-b)=chi(b-a)`.

## Derivacao de Q4

Para `Q4=A_1^0 E_12`, fixe `x1=x`. As escolhas de `x3,x4` dao fator
`(p-4)(p-5)`. A soma interna em `x2` e:

```txt
sum_{x2 in U, x2 != x} chi(x)chi(x-x2)
= chi(x)(-chi(x)-chi(x-1)).
```

Somando em `x`:

```txt
sum_x [-chi(x)^2 - chi(x)chi(x-1)]
= -(p-2) - (-1)
= -(p-3).
```

Logo:

```txt
Q4=-(p-3)(p-4)(p-5).
```

## Derivacao de Q5

Para `Q5=A_1^0 E_23`, fixe `x2,x3`. A variavel `x4` da fator `(p-5)`. A soma
em `x1 in U\{x2,x3}` e:

```txt
sum chi(x1) = -1 - chi(x2) - chi(x3).
```

Entao a base tridimensional e:

```txt
sum_{x2 != x3} chi(x2-x3)(-1-chi(x2)-chi(x3)).
```

Os tres componentes sao:

```txt
sum_{x2 != x3} chi(x2-x3)       = 2,
sum_{x2 != x3} chi(x2-x3)chi(x2)= -(p-3),
sum_{x2 != x3} chi(x2-x3)chi(x3)= -(p-3).
```

Portanto:

```txt
Q5=(p-5)(-2+2(p-3))=2(p-4)(p-5).
```

## Derivacao de Q6

Para `Q6=E_12 E_13`, fixe `x1=x`. A variavel `x4` da fator `(p-5)`. A soma
em pares ordenados distintos `x2,x3 in U\{x}` e:

```txt
T(x)=sum_{x2 != x3} chi(x-x2)chi(x-x3).
```

Pelo quadrado da soma menos a diagonal:

```txt
T(x)=(-chi(x)-chi(x-1))^2-(p-3)
    =5-p+2chi(x)chi(x-1).
```

Somando em `x`:

```txt
sum_x T(x) = (p-2)(5-p)+2(-1)=-(p-3)(p-4).
```

Logo:

```txt
Q6=-(p-3)(p-4)(p-5).
```

## Derivacao de Q7

Para `Q7=E_12 E_34`, fixe o par ordenado `x1,x2` e some sobre pares ordenados
`x3,x4` disjuntos de `x1,x2`. Para `F={x1,x2}`:

```txt
S(F)=sum_{x3 != x4 in U\F} chi(x3-x4).
```

Removendo de `U` as duas bordas `F`, obtem-se:

```txt
S(F)=2
   +2(chi(x1)+chi(x1-1)+chi(x2)+chi(x2-1))
   +2chi(x1-x2).
```

Multiplicando por `chi(x1-x2)` e somando em `x1 != x2`:

```txt
Q7 = 2*2
   + 2*(-4(p-3))
   + 2*(p-2)(p-3)
   = 2(p-4)(p-5).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_formulas_quadraticas_internas_c4_gamma.py`
- Resultado: `resultados/auditoria_formulas_quadraticas_internas_c4_gamma.txt`
- Status esperado: `PASSOU`

## Red Team

**Possivel contraexemplo:** esquecer que `x3,x4` em Q7 devem evitar tambem
`x1,x2`, gerando produto independente falso.

**Risco de artefato:** baixo para grau 2, pois a auditoria enumera diretamente
`D4` e tambem confere identidades de fibra.

**Metrica mede o avanco real?** Sim para fechar todas as sete classes
quadraticas; nao para `W_3`.

**Explicacao alternativa:** o colapso em dois polinomios mostra que grau 2
ainda pode ser inteiramente borda/polinomial. Isso nao prova que grau 3 ou 4
tambem seja polinomial.

**Conclusao:** o bloco quadratico inteiro de `M4` esta reduzido a dois
polinomios por classes de incidencia.

## Limitacoes

1. Nao classifica termos cubicos ou superiores.
2. Nao valida `W_3`.
3. Nao mapeia termos para `X_k`.
4. Nao separa ainda a contribuicao quadratica agregada no valor final de `M4`.

## Proximo Passo

Consolidar o bloco quadratico total:

```txt
4Q1+12Q2+12Q3+24Q4+24Q5+12Q6+3Q7
```

e auditar a contribuicao agregada contra a expansao de grau 2.

## obsidian/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho48_c4_gamma_v1.md

# Formulas Cubicas para Orbitas de Tamanho 48 de `c_4(Gamma_e)`

## Autor

Guilherme Farias Lima

## Status

Proposicao local para as tres classes cubicas de tamanho 48.

## Nivel de Rigor

R2 computacional/formal local.

## Objetivo

Derivar as primeiras formulas fechadas da camada cubica de

```txt
M4(p)=24*2^14*c_4(Gamma_e)=sum_{D4} prod_f (1+chi(f)),
```

sem usar `X_k`, `W_3`, regressao ou interpretacao modular.

## Classes Tratadas

Da classificacao cubica S1-247, as orbitas de tamanho 48 sao:

```txt
C3_07: A10*A20*E13
C3_10: A10*A21*E13
C3_13: A10*E12*E23
```

onde `A10=x1`, `A20=x2`, `A21=x2-1` e `Eij=xi-xj`.

## Hipotese

As tres orbitas maximas sao ainda termos de borda/fibra e colapsam em dois
polinomios:

```txt
C3_07(p)=(p-5)(p-7),
C3_10(p)=C3_13(p)=2(p-4)(p-5).
```

Como cada orbita tem tamanho 48, a contribuicao agregada dessas tres orbitas e:

```txt
48*C3_07 + 48*C3_10 + 48*C3_13 = 48(p-5)(5p-23).
```

## Derivacao por Fibras

Escreva `U=F_p\{0,1}` e trabalhe em `D4`, isto e, com quatro valores distintos
em `U`. Em todas as tres classes, uma variavel livre restante fornece o fator
`p-5`.

### Classe C3_07

Para `A10*A20*E13`, fixe `x1,x3`. A soma em
`x2 in U\{x1,x3}` e:

```txt
sum chi(x2) = -1 - chi(x1) - chi(x3).
```

Portanto a base antes do fator `p-5` e:

```txt
sum_{x1 != x3} chi(x1)chi(x1-x3)(-1-chi(x1)-chi(x3)).
```

A auditoria computa essa base diretamente e verifica:

```txt
base_C3_07(p)=p-7.
```

Logo `C3_07(p)=(p-5)(p-7)`.

### Classe C3_10

Para `A10*A21*E13`, fixe `x1,x3`. Agora:

```txt
sum chi(x2-1) = -1 - chi(x1-1) - chi(x3-1),
```

com `x2 in U\{x1,x3}`. A base e:

```txt
sum_{x1 != x3} chi(x1)chi(x1-x3)(-1-chi(x1-1)-chi(x3-1)).
```

A auditoria verifica:

```txt
base_C3_10(p)=2(p-4),
```

portanto `C3_10(p)=2(p-4)(p-5)`.

### Classe C3_13

Para `A10*E12*E23`, fixe `x1,x2`. A soma em
`x3 in U\{x1,x2}` e:

```txt
sum chi(x2-x3) = -chi(x2)-chi(x2-1)-chi(x2-x1).
```

Assim a base e:

```txt
sum_{x1 != x2} chi(x1)chi(x1-x2)
  (-chi(x2)-chi(x2-1)-chi(x2-x1)).
```

A auditoria verifica:

```txt
base_C3_13(p)=2(p-4),
```

logo `C3_13(p)=2(p-4)(p-5)`.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_formulas_cubicas_tamanho48_c4_gamma.py`
- Resultado: `resultados/auditoria_formulas_cubicas_tamanho48_c4_gamma.txt`
- Status esperado: `PASSOU`

## Red Team

**Possivel contraexemplo:** uma diagonal omitida em `D4` poderia trocar o fator
`p-5` por `p-4` e produzir uma formula falsa.

**Risco de artefato:** medio-baixo. A auditoria confere dois caminhos: soma
direta em `D4` para cada representante e soma reduzida por fibra.

**Metrica mede o avanco real?** Sim para fechar as tres orbitas cubicas de
tamanho 48. Nao mede modularidade nem valida `W_3`.

**Explicacao alternativa:** o resultado sugere que tamanho orbital grande nao
implica conteudo modular; duas orbitas repetem o polinomio positivo de grau 2,
mas C3_07 exibe uma borda diferente `(p-5)(p-7)`.

**Conclusao:** manter como proposicao local R2 e usar como bloco fechado da
camada cubica.

## Limitacoes

1. Nao fecha as outras 15 orbitas cubicas.
2. Nao separa ainda o grau 3 total.
3. Nao valida `X_k` ou `W_3`.
4. A derivacao ainda depende de identidades de fibra auditadas
   computacionalmente, nao de uma prova textual completa para cada soma base.

## Proximo Passo

Derivar as orbitas de tamanho 24 ou auditar se as classes restantes tambem
colapsam em poucos polinomios antes de procurar conteudo modular.

## obsidian/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho12_c4_gamma_v1.md

# Formulas Cubicas para Orbitas de Tamanho 12 de `c_4(Gamma_e)`

## Autor

Guilherme Farias Lima

## Status

Proposicao local para as sete classes cubicas de tamanho 12.

## Nivel de Rigor

R2 computacional/formal local.

## Objetivo

Derivar as orbitas cubicas de tamanho 12 restantes apos os blocos de tamanho
48 e 24. Esta nota nao usa `X_k`, `W_3`, regressao, `3F2` ou formas modulares.

## Classes Tratadas

Da classificacao S1-247:

```txt
C3_02: A10*A11*E12
C3_03: A10*A11*E23
C3_06: A10*A20*E12
C3_08: A10*A20*E34
C3_09: A10*A21*E12
C3_11: A10*A21*E34
C3_18: E12*E13*E24
```

## Hipotese

As sete orbitas de tamanho 12 ainda sao expressas por polinomios de borda:

```txt
C3_02 = C3_06 = 2(p-4)(p-5),
C3_03 = C3_08 = C3_11 = C3_18 = -6(p-5),
C3_09 = -(p-3)(p-4)(p-5).
```

Como cada orbita tem tamanho 12, a contribuicao agregada e:

```txt
S3_12 = 12(C3_02+C3_03+C3_06+C3_08+C3_09+C3_11+C3_18)
      = -12(p-5)(p^2-11p+52).
```

## Derivacao por Fibras

Escreva `U=F_p\{0,1}`. As identidades usadas sao as mesmas dos blocos
anteriores: remover `0`, `1` e diagonais de somas completas de Legendre.

Casos com duas variaveis livres:

```txt
C3_02: base = 2
C3_06: base = 2
C3_09: base = -(p-3)
```

Logo:

```txt
C3_02=C3_06=2(p-4)(p-5),
C3_09=-(p-3)(p-4)(p-5).
```

Casos com uma soma interna de arestas ou uma soma local quadrado-menos-diagonal:

```txt
C3_03=C3_08=C3_11=C3_18=-6(p-5).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_formulas_cubicas_tamanho12_c4_gamma.py`
- Resultado: `resultados/auditoria_formulas_cubicas_tamanho12_c4_gamma.txt`
- Status esperado: `PASSOU`

## Red Team

**Possivel contraexemplo:** `C3_09` tem grau 3, diferente das outras seis
classes de tamanho 12. Agrupar apenas por tamanho ou por valores em poucos
primos esconderia essa classe.

**Risco de artefato:** medio. A auditoria confere cada representante por soma
direta em `D4` e por reducao de fibra.

**Metrica mede o avanco real?** Sim para fechar as sete orbitas de tamanho 12.
Nao mede modularidade e nao valida `W_3`.

**Explicacao alternativa:** a camada cubica ainda parece dominada por bordas;
o termo cubico de `C3_09` e polinomial e nao indica por si conteudo modular.

**Conclusao:** manter como proposicao local R2 e consolidar com os blocos
anteriores antes de atacar as orbitas finais.

## Limitacoes

1. As orbitas de tamanho 8 e 4 continuam abertas.
2. O grau 3 total ainda nao esta fechado.
3. Nao ha evidencia positiva para `X_k` ou `W_3`.

## Proximo Passo

Consolidar o subtotal cubico de 348 termos ou derivar as orbitas finais de
tamanho 8 e 4.

## obsidian/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho24_c4_gamma_v1.md

# Formulas Cubicas para Orbitas de Tamanho 24 de `c_4(Gamma_e)`

## Autor

Guilherme Farias Lima

## Status

Proposicao local para as cinco classes cubicas de tamanho 24.

## Nivel de Rigor

R2 computacional/formal local.

## Objetivo

Derivar o proximo bloco da camada cubica de

```txt
M4(p)=24*2^14*c_4(Gamma_e)
```

apos o fechamento das tres orbitas de tamanho 48 em S1-248. Esta nota nao usa
`X_k`, `W_3`, regressao, `3F2` ou formas modulares.

## Classes Tratadas

Da classificacao S1-247:

```txt
C3_01: A10*A11*A20
C3_05: A10*A20*A31
C3_12: A10*E12*E13
C3_14: A10*E12*E34
C3_15: A10*E23*E24
```

## Hipotese

As cinco orbitas de tamanho 24 ainda sao orbitas de borda/fibra:

```txt
C3_01 = 2(p-4)(p-5),
C3_05 = C3_12 = C3_15 = (p-5)(p-7),
C3_14 = -6(p-5).
```

Como cada orbita tem tamanho 24, a contribuicao agregada e:

```txt
24(C3_01+C3_05+C3_12+C3_14+C3_15)
  = 24(5p^2-60p+175).
```

## Derivacao por Fibras

Escreva `U=F_p\{0,1}`. Para as classes com variaveis livres, a remocao das
diagonais fornece fatores `p-5` ou `(p-4)(p-5)`.

### C3_01

Para `A10*A11*A20`, fixe `x1,x2`; as variaveis restantes dao fator
`(p-4)(p-5)`. A base e:

```txt
sum_{x1 in U} chi(x1)chi(x1-1)
  sum_{x2 in U\{x1}} chi(x2).
```

A auditoria verifica que essa base vale `2`; logo:

```txt
C3_01=2(p-4)(p-5).
```

### C3_05

Para `A10*A20*A31`, fixe `x1,x2,x3`; a quarta variavel da fator `p-5`.
A base auditada e:

```txt
sum_{x1 != x2} chi(x1)chi(x2)
  (-1-chi(x1-1)-chi(x2-1)) = p-7.
```

Logo `C3_05=(p-5)(p-7)`.

### C3_12

Para `A10*E12*E13`, fixe `x1`; a quarta variavel da fator `p-5`. A soma sobre
`x2,x3 in U\{x1}` e o quadrado da soma local menos a diagonal:

```txt
chi(x1)[(-chi(x1)-chi(x1-1))^2-(p-3)].
```

A soma em `x1` vale `p-7`; portanto `C3_12=(p-5)(p-7)`.

### C3_14

Para `A10*E12*E34`, use a soma de arestas sobre `U\{x1,x2}`:

```txt
S({x1,x2}) = 2
 +2(chi(x1)+chi(x1-1)+chi(x2)+chi(x2-1))
 +2chi(x1-x2).
```

A soma reduzida

```txt
sum_{x1 != x2} chi(x1)chi(x1-x2)S({x1,x2})
```

vale `-6(p-5)`. Esta e a unica orbita de tamanho 24 deste bloco que tem grau
linear.

### C3_15

Para `A10*E23*E24`, fixe `x1,x2` e some em `x3,x4` usando quadrado menos
diagonal:

```txt
chi(x1)[(-chi(x2)-chi(x2-1)-chi(x2-x1))^2-(p-4)].
```

A auditoria verifica a soma reduzida como `(p-5)(p-7)`.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_formulas_cubicas_tamanho24_c4_gamma.py`
- Resultado: `resultados/auditoria_formulas_cubicas_tamanho24_c4_gamma.txt`
- Status esperado: `PASSOU`

## Red Team

**Possivel contraexemplo:** tratar C3_14 como produto independente de uma soma
em `x1,x2` e outra em `x3,x4` ignora que os quatro valores devem ser distintos.

**Risco de artefato:** medio-baixo. A auditoria confere soma direta em `D4` e
uma soma reduzida para cada representante.

**Metrica mede o avanco real?** Sim para fechar as cinco orbitas de tamanho 24.
Nao mede modularidade e nao valida `W_3`.

**Explicacao alternativa:** as cinco orbitas ainda sao explicadas por bordas e
diagonais; nenhuma exige conteudo hipergeometrico.

**Conclusao:** manter como proposicao local R2 e incorporar ao subtotal cubico
fechado.

## Limitacoes

1. As orbitas de tamanho 12, 8 e 4 continuam abertas.
2. O grau 3 total ainda nao esta fechado.
3. Nao ha evidencia positiva para `X_k` ou `W_3`.

## Proximo Passo

Tratar as orbitas de tamanho 12/8/4 ou consolidar o subtotal cubico ja fechado
pelos blocos de tamanho 48 e 24.

## obsidian/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho24_c4_gamma_v1.md

# Formulas quarticas das orbitas de tamanho 24 em `M4`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental/formal local.

## Nivel de Rigor

R2 computacional local.

## Resumo

Esta nota fecha as 17 orbitas quarticas de tamanho `24` da classificacao S1-255.
Elas cobrem 408 dos 1001 termos de grau 4 em `M4 = 24*2^14*c_4(Gamma_e)`.

## Hipotese

Se as orbitas de tamanho `24` ainda sao majoritariamente termos de borda, entao
seus representantes devem repetir formulas polinomiais simples. A excecao
esperada e uma familia cubica de borda, ainda sem `X_k` ou `W_3`.

## Predicao

As 17 orbitas se separam em quatro familias:

```txt
7 orbitas: (p-5)(p-7)
6 orbitas: 2(p-4)(p-5)
3 orbitas: -6(p-5)
1 orbita : -(p-3)(p-4)(p-5)
```

O subtotal das 17 orbitas, incluindo multiplicidade `24`, e:

```txt
S4_24 = -24(p-5)(p^2 - 26p + 127).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_formulas_quarticas_tamanho24_c4_gamma.py`
- Comando: `python validacoes/auditoria_formulas_quarticas_tamanho24_c4_gamma.py`
- Resultado: `resultados/auditoria_formulas_quarticas_tamanho24_c4_gamma.txt`
- Status: `PASSOU`.
- Cobertura: 17 orbitas, 408 membros; constancia orbital em `p=5,13,17`;
  formulas dos representantes e subtotal em `p=5,13,17,29,37,41,53`.

## Red Team

- Contraexemplo simples: qualquer representante que falhe a formula em
  `p=5,13,17,29,37,41,53`.
- Risco de artefato: as formulas foram inferidas por valores de representantes;
  a auditoria tambem testa constancia orbital em `p=5,13,17`.
- Explicacao alternativa: a orbita cubica isolada pode ser apenas borda com mais
  diagonais, nao evidencia modular.
- Conclusao: manter como fechamento parcial de grau 4; nao usar para `W_3`.

## Limitacoes

Esta nota fecha apenas as orbitas de tamanho `24`. Somadas as orbitas de tamanho
`48`, ficam fechados `888` dos `1001` termos quarticos. Ainda restam 13 orbitas
de tamanhos menores.

## Proximos Testes

1. Consolidar o subtotal `S4_48 + S4_24`.
2. Derivar as orbitas de tamanho `12`.
3. Auditar separadamente as orbitas pequenas `8`, `6`, `3` e `2`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho48_c4_gamma_v1.md

# Formulas quarticas das orbitas de tamanho 48 em `M4`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental/formal local.

## Nivel de Rigor

R2 computacional local.

## Resumo

Esta nota registra a primeira derivacao operacional da camada quartica de
`M4 = 24*2^14*c_4(Gamma_e)`: as dez orbitas quarticas de tamanho `48`,
identificadas em S1-255, colapsam em tres formulas de borda.

## Hipotese

Se as orbitas quarticas de tamanho maximo ainda representam termos de borda e
nao conteudo modular, entao seus valores devem repetir polinomios simples ja
vistos nos graus menores.

## Predicao

As dez orbitas de tamanho `48` devem se separar em:

```txt
3 orbitas: (p-5)(p-7)
5 orbitas: 2(p-4)(p-5)
2 orbitas: -6(p-5)
```

## Formulas Candidatas

```txt
C4_05 = (p-5)(p-7)
C4_06 = 2(p-4)(p-5)
C4_18 = 2(p-4)(p-5)
C4_19 = -6(p-5)
C4_21 = 2(p-4)(p-5)
C4_26 = 2(p-4)(p-5)
C4_27 = (p-5)(p-7)
C4_32 = -6(p-5)
C4_35 = (p-5)(p-7)
C4_37 = 2(p-4)(p-5)
```

O subtotal das dez orbitas, incluindo multiplicidade `48`, e:

```txt
S4_48 = 48(p-5)(13p-73).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_formulas_quarticas_tamanho48_c4_gamma.py`
- Comando: `python validacoes/auditoria_formulas_quarticas_tamanho48_c4_gamma.py`
- Resultado: `resultados/auditoria_formulas_quarticas_tamanho48_c4_gamma.txt`
- Status: `PASSOU`.
- Cobertura: 10 orbitas, 480 membros; constancia orbital em `p=5,13,17`;
  formulas dos representantes e subtotal em `p=5,13,17,29,37,41,53`.

## Red Team

- Contraexemplo simples: qualquer membro de uma orbita de tamanho 48 com valor
  diferente do representante em `p=5,13,17`, ou qualquer representante que
  falhe a formula em um dos sete primos auditados.
- Risco de artefato: as formulas foram inferidas de `p=13,17`; por isso a
  auditoria testa representantes em mais primos antes de registrar o subtotal.
- Explicacao alternativa: as formulas podem ser apenas camada de borda, sem
  relacao com `X_k` ou `W_3`.
- Conclusao: manter como fechamento parcial do grau 4, nao como evidencia
  modular.

## Limitacoes

Esta nota fecha apenas `480` dos `1001` termos quarticos. As outras `30`
orbitas seguem abertas. O resultado nao valida `X_k`, formas modulares ou
`W_3`.

## Proximos Testes

1. Atacar as orbitas quarticas de tamanho `24`.
2. Consolidar subtotal parcial `48+24`.
3. Recomparar o prefixo quartico parcial contra `R_ge4` somente depois de
   fechar blocos suficientes.

## obsidian/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho12_c4_gamma_v1.md

# Formulas quarticas das orbitas de tamanho 12 em `M4`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental/formal local.

## Nivel de Rigor

R2 computacional local.

## Resumo

Esta nota fecha as 6 orbitas quarticas de tamanho `12` da classificacao S1-255.
Elas cobrem 72 termos adicionais do grau 4. Junto com os blocos de tamanho `48`
e `24`, a cobertura parcial chega a `960/1001` termos quarticos.

## Hipotese

Se as orbitas de tamanho `12` ainda sao termos de borda, entao seus
representantes devem repetir familias polinomiais simples observadas nas
camadas anteriores, possivelmente com uma nova familia quadratica.

## Predicao

```txt
C4_08 = 3(p-3)(p-5)
C4_10 = -6(p-5)
C4_11 = (p-5)(p-7)
C4_22 = -6(p-5)
C4_28 = -6(p-5)
C4_39 = 2(p-4)(p-5)
```

O subtotal das 6 orbitas, incluindo multiplicidade `12`, e:

```txt
S4_12 = 72(p-7)(p-5).
```

Somando com S1-258:

```txt
S4_48_24_12 = -24(p-49)(p-6)(p-5).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_formulas_quarticas_tamanho12_c4_gamma.py`
- Comando: `python validacoes/auditoria_formulas_quarticas_tamanho12_c4_gamma.py`
- Resultado: `resultados/auditoria_formulas_quarticas_tamanho12_c4_gamma.txt`
- Status: `PASSOU`.
- Cobertura: 6 orbitas, 72 membros; constancia orbital em `p=5,13,17`;
  formulas, subtotal `S4_12` e subtotal acumulado `S4_48_24_12` em
  `p=5,13,17,29,37,41,53`.

## Red Team

- Contraexemplo simples: falha de constancia orbital em `p=5,13,17`, formula de
  representante falhando em um dos sete primos, ou subtotal parcial divergindo.
- Risco de artefato: copiar formulas de camadas anteriores sem recompor por
  multiplicidade.
- Explicacao alternativa: `3(p-3)(p-5)` ainda e borda polinomial; nao e sinal de
  componente modular.
- Conclusao: usar apenas como fechamento parcial do grau 4.

## Limitacoes

Restam 7 orbitas quarticas pequenas, totalizando 41 termos. Esta nota nao
valida `X_k`, formas modulares ou `W_3`.

## Proximos Testes

1. Derivar as orbitas de tamanho `8`, `6`, `3` e `2`.
2. Consolidar o grau 4 completo.
3. So depois comparar o prefixo quartico com `R_ge4`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/formulas_quinticas_tamanho24_c4_gamma_v1.md

# Formulas Quinticas de Tamanho 24 em c4(Gamma)

## Autor

Guilherme Farias Lima

## Status

Resultado experimental R2 local.

## Nivel de Rigor

R2 computacional local.

## Resumo

As 36 orbitas quinticas de tamanho 24 de `M4 = 24*2^14*c4(Gamma_e)` foram auditadas por representantes. Todas encaixaram em familias de borda ou em formulas envolvendo `u_p`; nenhum coeficiente de `T5` foi observado nesta camada.

O subtotal com multiplicidade orbital 24 e:

```txt
S5_24 = 96(4p^2 - p u_p - 71p + 11u_p + 273).
```

## Familias

Histograma das 36 orbitas:

```txt
9  orbitas: (p-5)(p-7)
15 orbitas: -6(p-5)
2  orbitas: 2(p-4)(p-5)
1  orbita : 3(p-3)(p-5)
2  orbitas: 2u_p - 4p + 26
2  orbitas: -2(p-5)(u_p+2)
5  orbitas: 4u_p - 2p + 22
```

## Subtotal

A soma dos representantes e:

```txt
16p^2 - 4p u_p - 284p + 44u_p + 1092.
```

Multiplicando pelo tamanho orbital 24:

```txt
S5_24 = 384p^2 - 96p u_p - 6816p + 1056u_p + 26208
       = 96(4p^2 - p u_p - 71p + 11u_p + 273).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_quinticas_tamanho24_c4_gamma.py`
- Resultado: `resultados/auditoria_quinticas_tamanho24_c4_gamma.txt`
- Tabela: `resultados/formulas_quinticas_tamanho24_c4_gamma.csv`
- Status: `PASSOU`

## Red Team

**Possivel contraexemplo:** um primo maior pode quebrar uma das formulas individuais.

**Risco de artefato:** moderado; as formulas foram identificadas por ajuste exato e verificadas em holdout, mas ainda nao foram provadas por fibras.

**Risco de benchmark injusto:** baixo; a auditoria e exata.

**Metrica mede o avanco real?** Sim para a camada de tamanho 24; nao mede o bloco quintico total.

**Conclusao:** manter como R2 e consolidar `48+24` antes de atacar orbitas menores.

## Limitacoes

Nao ha prova simbolica das formulas. A camada nao valida `X_k`, `T5` como necessario, nem `W_3`.

## Proximo Passo

Consolidar o subtotal acumulado das orbitas quinticas de tamanho `48+24` e medir o residuo de grau 5 restante.

## obsidian/labs/sato_tate_vertical_cliques/teorias/formulas_quinticas_tamanho12_c4_gamma_v1.md

# Formulas Quinticas de Tamanho 12 em c4(Gamma)

## Autor

Guilherme Farias Lima

## Status

Resultado experimental R2 local.

## Nivel de Rigor

R2 computacional local.

## Resumo

As 4 orbitas quinticas de tamanho 12 de `M4 = 24*2^14*c4(Gamma_e)` tambem fecham em familias de borda e `u_p`. Nenhum termo `T5` foi observado nesta camada.

## Familias

```txt
1 orbita : 2(p-4)(p-5)
1 orbita : -6(p-5)
2 orbitas: 4u_p - 2p + 22
```

## Subtotal

A soma dos representantes e:

```txt
2(p-4)(p-5) - 6(p-5) + 2(4u_p - 2p + 22)
= 2p^2 - 28p + 8u_p + 114.
```

Multiplicando pelo tamanho orbital 12:

```txt
S5_12 = 24(p^2 - 14p + 4u_p + 57).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_quinticas_tamanho12_c4_gamma.py`
- Resultado: `resultados/auditoria_quinticas_tamanho12_c4_gamma.txt`
- Tabela: `resultados/formulas_quinticas_tamanho12_c4_gamma.csv`
- Status: `PASSOU`

## Red Team

**Possivel contraexemplo:** um primo maior pode quebrar uma formula individual.

**Risco de artefato:** moderado; o resultado e ajuste exato com auditoria computacional, nao prova formal.

**Metrica mede o avanco real?** Sim para a camada de tamanho 12; nao mede o grau 5 completo.

**Conclusao:** manter como R2 e consolidar `48+24+12`.

## Limitacoes

Nao ha prova simbolica. Restam orbitas de tamanho `8`, `6` e `4`. Esta camada nao valida `X_k`, `T5` como necessario, nem `W_3`.

## Proximo Passo

Consolidar `S5_48_24_12` e depois atacar as orbitas pequenas restantes.

## obsidian/labs/sato_tate_vertical_cliques/teorias/subtotal_cubico_fechado_c4_gamma_v1.md

# Subtotal Cubico Fechado de `c_4(Gamma_e)`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental/formal local para o subtotal das orbitas cubicas ja
fechadas.

## Nivel de Rigor

R2 computacional/formal local.

## Objetivo

Consolidar as orbitas cubicas fechadas em S1-248 e S1-249 antes de procurar
conteudo aritmetico nas orbitas restantes. Esta nota nao usa `X_k`, `W_3`,
regressao, `3F2` ou formas modulares.

## Hipotese

As oito orbitas cubicas ja fechadas somam um subtotal polinomial:

```txt
S3_fechado(p)=24(15p^2 - 156p + 405).
```

## Blocos Usados

Orbitas de tamanho 48:

```txt
C3_07=(p-5)(p-7)
C3_10=2(p-4)(p-5)
C3_13=2(p-4)(p-5)
```

Logo:

```txt
S3_48=48(C3_07+C3_10+C3_13)=48(p-5)(5p-23).
```

Orbitas de tamanho 24:

```txt
C3_01=2(p-4)(p-5)
C3_05=(p-5)(p-7)
C3_12=(p-5)(p-7)
C3_14=-6(p-5)
C3_15=(p-5)(p-7)
```

Logo:

```txt
S3_24=24(C3_01+C3_05+C3_12+C3_14+C3_15)
     =24(5p^2-60p+175).
```

Somando:

```txt
S3_fechado=S3_48+S3_24
          =24(15p^2 - 156p + 405).
```

Este bloco cobre:

```txt
3*48 + 5*24 = 264
```

dos `364` termos cubicos. Restam `100` termos nas orbitas de tamanho `12`, `8`
e `4`.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_subtotal_cubico_fechado_c4_gamma.py`
- Resultado: `resultados/auditoria_subtotal_cubico_fechado_c4_gamma.txt`
- Status esperado: `PASSOU`

## Red Team

**Possivel contraexemplo:** uma formula de classe correta mas multiplicidade
errada mudaria o subtotal sem aparecer nas auditorias por representante.

**Risco de artefato:** medio-baixo. A auditoria recomputa cada representante
por soma direta em `D4`, multiplica pelas orbitas `48/24` e compara contra a
formula agregada.

**Metrica mede o avanco real?** Sim para consolidar 264 termos cubicos como
polinomiais. Nao mede o grau 3 total e nao valida `W_3`.

**Explicacao alternativa:** as orbitas de maior impacto podem ser puramente de
borda; se houver conteudo aritmetico no grau 3, ele deve estar entre as orbitas
menores ainda abertas.

**Conclusao:** manter como subtotal fechado R2 e usar como controle antes de
derivar as classes restantes.

## Limitacoes

1. Nao fecha as orbitas de tamanho `12`, `8` e `4`.
2. Nao calcula o bloco cubico total.
3. Nao valida `X_k`, `W_3` ou qualquer interpretacao modular.

## Proximo Passo

Derivar as orbitas cubicas restantes por tamanho crescente ou por repeticao de
valores na classificacao S1-247.

## obsidian/labs/sato_tate_vertical_cliques/teorias/subtotal_quartico_48_24_c4_gamma_v1.md

# Subtotal quartico das orbitas de tamanho 48 e 24

## Autor

Guilherme Farias Lima

## Status

Resultado experimental/formal local.

## Nivel de Rigor

R2 computacional local.

## Resumo

Esta nota consolida os dois maiores blocos orbitais do grau 4 de
`M4 = 24*2^14*c_4(Gamma_e)`: as 10 orbitas de tamanho `48` de S1-256 e as 17
orbitas de tamanho `24` de S1-257. A cobertura total e de `888/1001` termos
quarticos.

## Hipotese

Se as formulas de S1-256 e S1-257 foram contabilizadas corretamente, entao a
soma por multiplicidades deve produzir um subtotal polinomial unico.

## Predicao

```txt
S4_48    =  48(p-5)(13p-73)
S4_24    = -24(p-5)(p^2 - 26p + 127)
S4_48_24 = -24(p-5)(p^2 - 52p + 273)
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_subtotal_quartico_48_24_c4_gamma.py`
- Comando: `python validacoes/auditoria_subtotal_quartico_48_24_c4_gamma.py`
- Resultado: `resultados/auditoria_subtotal_quartico_48_24_c4_gamma.txt`
- Status: `PASSOU`.
- Cobertura: `27` orbitas, `888/1001` membros quarticos; subtotal validado em
  `p=5,13,17,29,37,41,53`.

## Red Team

- Contraexemplo simples: cobertura diferente de `27` orbitas ou `888` membros,
  formula de representante falhando em algum primo, ou subtotal divergindo da
  soma direta por multiplicidade.
- Risco de artefato: erro de sinal no subtotal `S4_24`, pois ele muda de sinal
  ja nos primos testados.
- Anomalia capturada: a primeira forma escrita para `S4_48`,
  `48(13p^2-158p+485)`, estava errada. A auditoria de subtotal refutou essa
  forma e forçou a correcao para `48(p-5)(13p-73)`.
- Explicacao alternativa: o subtotal ser polinomial nao implica que o grau 4
  inteiro seja polinomial.
- Conclusao: usar apenas como gate contábil antes de atacar orbitas menores.

## Limitacoes

Restam 13 orbitas quarticas, totalizando 113 termos. Esta nota nao valida
`X_k`, formas modulares ou `W_3`.

## Proximos Testes

1. Derivar as 6 orbitas de tamanho `12`.
2. Auditar as orbitas pequenas `8`, `6`, `3` e `2`.
3. Consolidar o grau 4 completo antes de recomparar com `R_ge4`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_tamanho48_c4_gamma_v1.md

# Subtotal Quintico das Orbitas de Tamanho 48 em c4(Gamma)

## Autor

Guilherme Farias Lima

## Status

Resultado experimental R2 local.

## Nivel de Rigor

R2 computacional local.

## Resumo

As 22 orbitas quinticas de tamanho 48 de `M4 = 24*2^14*c4(Gamma_e)` foram combinadas a partir das familias de S1-264 e S1-265. O subtotal com multiplicidade orbital e:

```txt
S5_48 = 96(3p^2 - 74p + 319 - 2u_p(p-9)).
```

A formula foi auditada por soma direta dos representantes em `p=13,17,29,37,41,53`.

## Decomposicao

As 12 orbitas de borda contribuem:

```txt
288(p-5)(p-13).
```

As 8 orbitas da familia `A` contribuem:

```txt
48 * 8 * (2u_p - 4p + 26).
```

As 2 orbitas da familia `B` contribuem:

```txt
48 * 2 * (-2(p-5)(u_p+2)).
```

Somando:

```txt
S5_48 = 288(p-5)(p-13)
       + 384(2u_p - 4p + 26)
       - 192(p-5)(u_p+2)
       = 96(3p^2 - 74p + 319 - 2u_p(p-9)).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_subtotal_quintico_tamanho48_c4_gamma.py`
- Resultado: `resultados/auditoria_subtotal_quintico_tamanho48_c4_gamma.txt`
- Tabela: `resultados/subtotal_quintico_tamanho48_c4_gamma.csv`
- Status: `PASSOU`

## Red Team

**Possivel contraexemplo:** primo maior pode quebrar alguma formula individual que entrou no subtotal.

**Risco de artefato:** moderado; a prova ainda e por ajuste e soma direta de representantes.

**Risco de benchmark injusto:** baixo; a validacao e exata.

**Metrica mede o avanco real?** Sim para o subtotal de tamanho 48; nao mede o grau 5 completo.

**Conclusao:** manter como R2; proximo passo e provar por fibras ou expandir para tamanho 24.

## Limitacoes

Este subtotal nao fecha `B5`, nao prova simbolicamente as familias individuais, nao usa `X_k` e nao valida `W_3`.

## Proximo Passo

Derivar formulas das 36 orbitas quinticas de tamanho 24, procurando primeiro se repetem as familias de borda e `u_p` antes de admitir termo `T5`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_48_24_c4_gamma_v1.md

# Subtotal Quintico Acumulado 48+24 em c4(Gamma)

## Autor

Guilherme Farias Lima

## Status

Resultado experimental R2 local.

## Nivel de Rigor

R2 computacional local.

## Resumo

As orbitas quinticas de tamanho 48 e 24 cobrem `1920/2002` termos de grau 5 em `M4 = 24*2^14*c4(Gamma_e)`. Combinando os subtotais de S1-266 e S1-267:

```txt
S5_48 = 96(3p^2 - 74p + 319 - 2u_p(p-9))
S5_24 = 96(4p^2 - p u_p - 71p + 11u_p + 273)
```

obtemos:

```txt
S5_48_24 = 96(7p^2 - 145p + 592 - 3p u_p + 29u_p).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_subtotal_quintico_48_24_c4_gamma.py`
- Resultado: `resultados/auditoria_subtotal_quintico_48_24_c4_gamma.txt`
- Tabela: `resultados/subtotal_quintico_48_24_c4_gamma.csv`
- Status: `PASSOU`

## Interpretacao

O subtotal acumulado dos tamanhos altos ainda nao mostra necessidade de `T5`. A evidencia atual sugere que o grau 5 se estratifica inicialmente em:

```txt
borda pura + u_p
```

antes de qualquer termo genuinamente quintico.

## Red Team

**Possivel contraexemplo:** um primo maior pode quebrar uma formula individual herdada de S1-266 ou S1-267.

**Risco de artefato:** moderado; a consolidacao depende de formulas R2, nao de provas por fibras.

**Risco de benchmark injusto:** baixo; a auditoria e exata.

**Metrica mede o avanco real?** Sim para cobertura `1920/2002`; nao mede o bloco quintico total.

**Conclusao:** manter como R2; atacar orbitas menores antes de qualquer inferencia sobre `T5`, `X_k` ou `W_3`.

## Limitacoes

Nao ha prova simbolica. A cobertura ainda deixa `82` termos quinticos em orbitas de tamanho `12`, `8`, `6` e `4`.

## Proximo Passo

Derivar orbitas quinticas de tamanho 12 e medir se o primeiro termo `T5` aparece nas orbitas menores.

## obsidian/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_48_24_12_c4_gamma_v1.md

# Subtotal Quintico Acumulado 48+24+12 em c4(Gamma)

## Autor

Guilherme Farias Lima

## Status

Resultado experimental R2 local.

## Nivel de Rigor

R2 computacional local.

## Resumo

As orbitas quinticas de tamanho 48, 24 e 12 cobrem `1968/2002` termos de grau 5 em `M4 = 24*2^14*c4(Gamma_e)`. Combinando:

```txt
S5_48_24 = 96(7p^2 - 145p + 592 - 3p u_p + 29u_p)
S5_12    = 24(p^2 - 14p + 4u_p + 57)
```

obtemos:

```txt
S5_48_24_12 = 24(29p^2 - 12p u_p - 594p + 120u_p + 2425).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_subtotal_quintico_48_24_12_c4_gamma.py`
- Resultado: `resultados/auditoria_subtotal_quintico_48_24_12_c4_gamma.txt`
- Tabela: `resultados/subtotal_quintico_48_24_12_c4_gamma.csv`
- Status: `PASSOU`
- Observacao: a soma direta completa incluindo `p=53` excedeu 120s; a auditoria final usa soma direta dos representantes em `p=13,17,29,37,41` e composicao dos subtotais previamente auditados para `p=53`.

## Interpretacao

Com `1968/2002` termos cobertos, ainda nao ha evidencia positiva de `T5` na camada quintica de `M4`. A estrutura observada continua:

```txt
borda pura + u_p
```

## Red Team

**Possivel contraexemplo:** um primo maior pode quebrar uma das formulas individuais herdadas.

**Risco de artefato:** moderado; o subtotal depende de formulas R2 e ainda nao de prova por fibras. A linha `p=53` e composicional, nao uma nova soma direta dos 62 representantes.

**Metrica mede o avanco real?** Sim para cobertura `1968/2002`; nao mede o bloco quintico total.

**Conclusao:** manter como R2. As orbitas finais `8`, `6` e `4` devem ser tratadas antes de qualquer afirmacao sobre ausencia de `T5`.

## Limitacoes

Restam `34` termos quinticos em orbitas de tamanho `8`, `6` e `4`. Esta nota nao valida `X_k` nem `W_3`.

## Proximo Passo

Derivar as orbitas pequenas restantes e consolidar o bloco quintico total `B5`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_tamanho48_c4_gamma_v1.md

# Subtotal sextico das orbitas de tamanho 48

## Autor

Guilherme Farias Lima

## Status

Resultado experimental.

## Nivel de Rigor

R2 computacional local.

## Resumo

Esta nota consolida o subtotal das `40` orbitas sexticas de tamanho `48` de
`M4`, usando as familias baseline diagnosticadas em S1-276.

## Hipotese Central

As orbitas sexticas de tamanho `48` somam

```txt
S6_48 = 48(9p^2 - 4p u_p - 256p + 54u_p + 1157).
```

## Desenvolvimento

Pela classificacao S1-276, as orbitas de tamanho `48` se distribuem como:

- `9` orbitas `(p-5)(p-7)`;
- `14` orbitas `-6(p-5)`;
- `13` orbitas `2u_p-4p+26`;
- `2` orbitas `-2(p-5)(u_p+2)`;
- `2` orbitas `4u_p-2p+22`.

Multiplicando a soma dos representantes pela multiplicidade `48`, obtemos:

```txt
S6_48 = 48(9p^2 - 4p u_p - 256p + 54u_p + 1157).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_subtotal_sextico_tamanho48_c4_gamma.py`
- Comando: `python validacoes/auditoria_subtotal_sextico_tamanho48_c4_gamma.py`
- Resultado: `resultados/auditoria_subtotal_sextico_tamanho48_c4_gamma.txt`
- CSV: `resultados/subtotal_sextico_tamanho48_c4_gamma.csv`
- Status: `PASSOU`.
- Resultado: o subtotal com multiplicidade `48` coincidiu com
  `48(9p^2 - 4p u_p - 256p + 54u_p + 1157)` em
  `p=13,17,29,37,41,53`. O residuo parcial `R_ge7_parcial=R_ge6-S6_48`
  permaneceu nao trivial, com gcd `24` e sinais mistos.

## Red Team

- Contraexemplo simples: erro de multiplicidade orbital `48`.
- Risco de artefato: usar valores de representantes ja calculados sem prova
  simbolica.
- Explicacao alternativa: o subtotal pode estar correto, mas nao explicar as
  orbitas sexticas menores nem validar `W_3`.
- Conclusao provisoria: auditar contra os valores por representantes e medir o
  residuo parcial `R_ge6-S6_48`.

## Evidencia Formal

- Demonstracao: nao.
- Contraexemplos conhecidos: nenhum nos primos auditados.
- Escopo onde a afirmacao vale: valores de representantes da S1-276 e
  comparacao agregada nos primos `13,17,29,37,41,53`.

## Limitacoes

Nao fecha o grau `6` total, nao prova formulas orbitais, nao valida `X_k` e nao
valida `W_3`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_tamanho24_c4_gamma_v1.md

# Subtotal sextico das orbitas de tamanho 24

## Autor

Guilherme Farias Lima

## Status

Resultado experimental.

## Nivel de Rigor

R2 computacional local.

## Resumo

Esta nota consolida o subtotal das `38` orbitas sexticas de tamanho `24` de
`M4`, usando as familias baseline diagnosticadas em S1-278.

## Hipotese Central

As orbitas sexticas de tamanho `24` somam

```txt
S6_24 = 24(18p^2 - 10p u_p - 304p + 72u_p + 1136).
```

## Desenvolvimento

Pela classificacao S1-278, as orbitas de tamanho `24` se distribuem como:

- `12` orbitas `(p-5)(p-7)`;
- `12` orbitas `-6(p-5)`;
- `3` orbitas `2(p-4)(p-5)`;
- `1` orbita `2u_p-4p+26`;
- `5` orbitas `-2(p-5)(u_p+2)`;
- `5` orbitas `4u_p-2p+22`.

Multiplicando a soma dos representantes pela multiplicidade `24`, obtemos:

```txt
S6_24 = 24(18p^2 - 10p u_p - 304p + 72u_p + 1136).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_subtotal_sextico_tamanho24_c4_gamma.py`
- Comando: `python validacoes/auditoria_subtotal_sextico_tamanho24_c4_gamma.py`
- Resultado: `resultados/auditoria_subtotal_sextico_tamanho24_c4_gamma.txt`
- CSV: `resultados/subtotal_sextico_tamanho24_c4_gamma.csv`
- Status: `PASSOU`.
- Resultado: o subtotal com multiplicidade `24` coincidiu com
  `24(18p^2 - 10p u_p - 304p + 72u_p + 1136)` em
  `p=13,17,29,37,41,53`. O residuo parcial acumulado
  `R_ge6-S6_48-S6_24` permaneceu nao trivial, com gcd `24` e sinais mistos.

## Red Team

- Contraexemplo simples: erro de multiplicidade orbital `24`.
- Risco de artefato: depender dos valores por representantes sem prova
  simbolica.
- Explicacao alternativa: o subtotal pode estar correto sem explicar orbitas
  menores nem validar `W_3`.
- Conclusao provisoria: auditar contra os valores por representantes e medir
  `R_ge6-S6_48-S6_24`.

## Evidencia Formal

- Demonstracao: nao.
- Contraexemplos conhecidos: nenhum nos primos auditados.
- Escopo onde a afirmacao vale: valores de representantes da S1-278 e
  comparacao agregada nos primos `13,17,29,37,41,53`.

## Limitacoes

Nao fecha o grau `6` total, nao prova formulas orbitais, nao valida `X_k` e nao
valida `W_3`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_48_24_c4_gamma_v1.md

# Subtotal sextico acumulado `48+24`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental.

## Nivel de Rigor

R2 computacional local composicional.

## Resumo

Esta nota consolida os dois maiores blocos sexticos ja auditados:

- `S6_48 = 48(9p^2 - 4p u_p - 256p + 54u_p + 1157)`;
- `S6_24 = 24(18p^2 - 10p u_p - 304p + 72u_p + 1136)`.

## Hipotese Central

O subtotal acumulado dos blocos de tamanho `48` e `24` e:

```txt
S6_48_24 = 24(36p^2 - 18p u_p - 816p + 180u_p + 3450).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_subtotal_sextico_48_24_c4_gamma.py`
- Comando: `python validacoes/auditoria_subtotal_sextico_48_24_c4_gamma.py`
- Resultado: `resultados/auditoria_subtotal_sextico_48_24_c4_gamma.txt`
- CSV: `resultados/subtotal_sextico_48_24_c4_gamma.csv`
- Status: `PASSOU`.
- Resultado: a primeira execucao detectou erro no termo constante esperado
  (`+4600`). A soma correta de `S6_48+S6_24` e
  `24(36p^2 - 18p u_p - 816p + 180u_p + 3450)`, que passou com diff `0` em
  `p=13,17,29,37,41,53`. O residuo parcial acumulado manteve gcd `24` e sinais
  mistos.

## Red Team

- Contraexemplo simples: erro algébrico ao somar `S6_48` e `S6_24`.
- Risco de artefato: a validacao e composicional; depende dos dois subtotais
  anteriores.
- Explicacao alternativa: o acumulado pode estar correto e ainda assim nao
  explicar os blocos menores.
- Conclusao provisoria: usar como controle antes do diagnostico de tamanho
  `12`.

## Evidencia Formal

- Demonstracao: nao.
- Contraexemplos conhecidos: a formula antiga com constante `+4600` falhou por
  diferenca constante `-27600`; a formula corrigida com `+3450` passou nos
  primos auditados.
- Escopo onde a afirmacao vale: composicao dos subtotais S1-277 e S1-279 em
  `p=13,17,29,37,41,53`.

## Limitacoes

Nao fecha o grau `6` total, nao prova formulas orbitais, nao valida `X_k` e nao
valida `W_3`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_48_24_12_c4_gamma_v1.md

# Subtotal sextico acumulado `48+24+12`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental.

## Nivel de Rigor

R2 computacional local composicional.

## Resumo

Esta nota consolida os tres maiores blocos sexticos ja auditados: tamanhos
`48`, `24` e `12`. Juntos eles cobrem `2964/3003` termos sexticos de `M4`.

## Hipotese Central

O subtotal acumulado dos blocos de tamanho `48`, `24` e `12` e:

```txt
S6_48_24_12 = 12(83p^2 - 36p u_p - 1760p + 364u_p + 7277).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_subtotal_sextico_48_24_12_c4_gamma.py`
- Comando: `python validacoes/auditoria_subtotal_sextico_48_24_12_c4_gamma.py`
- Resultado: `resultados/auditoria_subtotal_sextico_48_24_12_c4_gamma.txt`
- CSV: `resultados/subtotal_sextico_48_24_12_c4_gamma.csv`
- Status: `PASSOU`.
- Resultado: a composicao coincidiu com
  `12(83p^2 - 36p u_p - 1760p + 364u_p + 7277)` em
  `p=13,17,29,37,41,53`. O residuo parcial acumulado
  `R_ge6-S6_48-S6_24-S6_12` permaneceu nao trivial, com gcd `24` e sinais
  mistos.

## Red Team

- Contraexemplo simples: erro algebrico ao somar o bloco de tamanho `12` ao
  acumulado `48+24`.
- Risco de artefato: a validacao e composicional; depende dos subtotais e
  diagnosticos anteriores.
- Explicacao alternativa: o acumulado pode estar correto sem explicar as orbitas
  pequenas.
- Conclusao provisoria: usar como controle antes do diagnostico conjunto das
  orbitas `8/6/4/1`.

## Evidencia Formal

- Demonstracao: nao.
- Contraexemplos conhecidos: nenhum nos primos auditados.
- Escopo onde a afirmacao vale: composicao dos resultados S1-277, S1-279 e
  S1-281 em `p=13,17,29,37,41,53`.

## Limitacoes

Nao fecha o grau `6` total, nao prova formulas orbitais, nao valida `X_k` e nao
valida `W_3`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/classificacao_classes_suporte_t5_linear_v1_beta.md

# Classificacao das Classes de Suporte de `T5_linear` - Nota Beta

## Autor

Guilherme Farias Lima

## Status

Experimental.

## Nivel de Rigor

R1.

## Resumo

A expansao de `T5_linear` foi reduzida de `894` monomios de caracteres para `31` classes de suporte em 5 vertices. Esta nota testa se as contribuicoes dessas classes se separam em:

```txt
zero
polinomial em p
vertical, isto e, com componente p(p-1)T5/512
residual
```

## Hipotese Testada

Se a coordenada `T5_linear` e a soma de uma parte polinomial com `p(p-1)T5/512`, entao cada classe de suporte, ou ao menos combinacoes pequenas de classes, deve ajustar em uma base:

```txt
1, p, p^2, p^3, p^4, p^5, p(p-1)T5/512.
```

## Validacao Computacional

- Arquivo: `validacoes/classificacao_classes_suporte_t5_linear.py`
- Resultado: `resultados/classificacao_classes_suporte_t5_linear.txt`
- Entrada: `31` classes de suporte e primos `13,17,29,37,41,53,61,73`
- Metodo: ajuste racional em 7 pontos e verificacao no oitavo ponto.

## Resultado

A validacao produziu a seguinte classificacao experimental:

```txt
zero: 16 classes
polinomial: 10 classes
vertical: 1 classe
residual: 4 classes
```

A classe vertical encontrada foi:

```txt
canon=01ef
vertical_coeff=1
```

As quatro classes residuais foram:

```txt
canon=00b7
canon=00bb
canon=00ff
canon=03ff
```

Elas nao ajustaram individualmente na base `1,p,...,p^5,p(p-1)T5/512`, mas aparecem em pares com contribuicoes opostas nos primos testados:

```txt
canon=00b7 + canon=03ff = 0
canon=00bb + canon=00ff = 0
```

Red team posterior mostrou que esse cancelamento **nao** e uma identidade booleana universal nos `2^10` padroes de arestas. Assim, no agregado Paley testado, a parte vertical parece concentrada em uma unica classe de suporte, enquanto as classes residuais cancelam por uma razao ainda nao explicada.

Como ha apenas um ponto fora da amostra para o ajuste individual, o resultado e exploratorio e nao deve ser promovido.

## Red Team

**Risco de overfitting:** alto. A base tem 7 termos e a validacao tem apenas um ponto fora da amostra.

**Risco de base insuficiente:** medio. Uma classe individual pode precisar de outra combinacao aritmetica que cancela apenas na soma total.

**Anomalia:** as quatro classes residuais nao fecham individualmente, mas cancelam em pares nos dados Paley. O red team booleano refutou que isso seja uma identidade universal de padroes; portanto o cancelamento, se real, deve usar estrutura aritmetica de Paley.

**Conclusao:** usar esta classificacao como mapa de ataque para prova simbolica, nao como evidencia final.

## Proximo Passo

1. Testar o cancelamento dos pares residuais `(00b7,03ff)` e `(00bb,00ff)` em mais primos Paley e buscar a simetria aritmetica responsavel.
2. Derivar simbolicamente a classe vertical `01ef` e verificar se ela e exatamente `p(p-1)T5/512` mais polinomio.
3. Somar classes polinomiais e comparar com `P_T(p)`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/classificacao_quadratica_c4_gamma_v1.md

# Classificacao Quadratica de `c_4(Gamma_e)`

## Autor

Guilherme Farias Lima

## Status

Classificacao combinatoria local.

## Nivel de Rigor

R1/R2 computacional.

## Objetivo

Classificar os `binom(14,2)=91` termos quadraticos da expansao:

```txt
M4(p)=24*2^14*c_4(Gamma_e)
     = sum_{D4} prod_f (1+chi(f)).
```

A classificacao usa apenas o tipo de incidencia entre fatores. Nao usa
regressao, `W_3`, `3F2`, orbitas `X_k` ou newforms.

## Fatores

No dominio ordenado:

```txt
D4 = {(x1,x2,x3,x4) : xi notin {0,1}, xi != xj}.
```

ha 14 fatores:

```txt
A_i^0 = x_i
A_i^1 = x_i - 1
E_ij  = x_i - x_j, 1 <= i < j <= 4.
```

## Simetria Usada

A classificacao usa:

1. permutacoes dos quatro vertices `S4`;
2. troca global dos pontos ancorados `0 <-> 1`.

Sob `0 <-> 1`, os fatores `A_i^0` e `A_i^1` sao trocados. Como o escopo e
`p == 1 mod 4`, sinais em fatores internos nao alteram `chi`.

## Orbitas Quadraticas Encontradas

A auditoria encontra 7 classes de pares:

```txt
Q1: anchor_same_vertex        A_1^0 A_1^1
Q2: anchor_distinct_same_side A_1^0 A_2^0   ou A_1^1 A_2^1
Q3: anchor_distinct_cross     A_1^0 A_2^1   ou A_1^1 A_2^0
Q4: anchor_edge_incident      A_1^0 E_12
Q5: anchor_edge_disjoint      A_1^0 E_23
Q6: edge_edge_adjacent        E_12 E_13
Q7: edge_edge_disjoint        E_12 E_34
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
total: 91
```

## Hipotese

Se a classificacao por incidencia esta correta, entao:

1. as 7 classes particionam os 91 pares;
2. todos os representantes de uma mesma classe tem a mesma soma em `D4`;
3. a soma direta por classe em primos pequenos e reproduzivel.

## Predicao

Ao enumerar diretamente `D4` para primos pequenos, cada classe deve ter valor
constante dentro da classe. A auditoria deve imprimir os valores por classe,
sem ajustar formula fechada.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_classificacao_quadratica_c4_gamma.py`
- Resultado: `resultados/auditoria_classificacao_quadratica_c4_gamma.txt`
- Status esperado: `PASSOU`

## Red Team

**Possivel contraexemplo:** a troca `0 <-> 1` poderia ser aplicada
indevidamente a apenas um vertice; a auditoria usa apenas troca global.

**Risco de artefato:** medio se a classificacao por incidencia for confundida
com formula fechada dos valores.

**Metrica mede o avanco real?** Sim para particionar termos quadraticos; nao
para `W_3`.

**Explicacao alternativa:** algumas classes podem ter valores iguais em primos
pequenos por coincidencia; isso nao funde classes sem prova adicional.

**Conclusao:** usar as 7 classes como roteiro para derivacoes formais futuras.

## Limitacoes

1. Nao deriva formulas fechadas para as 7 classes.
2. Nao valida `W_3`.
3. Nao mapeia para `X_k`.
4. Nao classifica termos de grau maior que 2.

## Proximo Passo

Derivar formulas para `Q1`, `Q2`, `Q3` por somas de fibras em
`F_p \ {0,1}` antes de atacar classes envolvendo arestas internas.

## obsidian/labs/sato_tate_vertical_cliques/teorias/classificacao_cubica_c4_gamma_v1.md

# Classificacao Cubica de `c_4(Gamma_e)`

## Autor

Guilherme Farias Lima

## Status

Classificacao combinatoria local.

## Nivel de Rigor

R1/R2 computacional.

## Objetivo

Classificar os `binom(14,3)=364` termos cubicos da expansao:

```txt
M4(p)=24*2^14*c_4(Gamma_e)
     = sum_{D4} prod_f (1+chi(f)).
```

A classificacao usa a acao de:

1. permutacoes dos quatro vertices `S4`;
2. troca global dos pontos ancorados `0 <-> 1`.

Nao usa `W_3`, `3F2`, newforms, regressao, LLL ou orbitas `X_k`.

## Fatores

No dominio ordenado:

```txt
D4 = {(x1,x2,x3,x4) : xi notin {0,1}, xi != xj}.
```

ha 14 fatores:

```txt
A_i^0 = x_i,
A_i^1 = x_i - 1,
E_ij  = x_i - x_j, 1 <= i < j <= 4.
```

## Hipotese

Se a classificacao cubica por simetria esta correta, entao os 364 triplos de
fatores se particionam em orbitas sob `S4 x C2`, e os valores por orbita devem
ser constantes em primos pequenos `p == 1 mod 4`.

## Predicao

A auditoria deve:

1. gerar todos os 364 triplos;
2. calcular o representante canonico de cada orbita;
3. reportar multiplicidades;
4. confirmar que cada orbita tem valor constante em primos pequenos.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_classificacao_cubica_c4_gamma.py`
- Resultado: `resultados/auditoria_classificacao_cubica_c4_gamma.txt`
- CSV: `resultados/classificacao_cubica_c4_gamma.csv`
- Status esperado: `PASSOU`

## Red Team

**Possivel contraexemplo:** duas classes com mesma descricao verbal podem ser
orbitas distintas; por isso a classificacao usa representante canonico, nao
rotulo manual.

**Risco de artefato:** medio se a constancia por orbita for confundida com
formula fechada. Esta etapa nao deriva formulas.

**Metrica mede o avanco real?** Sim para reduzir os 364 termos a classes
auditaveis; nao para `W_3`.

**Explicacao alternativa:** orbitas diferentes podem ter os mesmos valores em
primos pequenos. Isso nao autoriza fusao sem prova adicional.

**Conclusao:** usar a tabela de orbitas cubicas como roteiro para escolher as
primeiras formulas cubicas a derivar.

## Limitacoes

1. Nao deriva formulas fechadas para classes cubicas.
2. Nao consolida o bloco cubico total.
3. Nao valida `W_3`.
4. Nao mapeia para `X_k`.

## Proximo Passo

Escolher as maiores orbitas cubicas com valores polinomiais aparentes e tentar
derivar as primeiras formulas por fibra.

## obsidian/labs/sato_tate_vertical_cliques/teorias/classificacao_quartica_c4_gamma_v1.md

# Classificacao quartica de `M4` para `c_4(Gamma_e)`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental estrutural.

## Nivel de Rigor

R1/R2 computacional local.

## Resumo

Esta nota registra a primeira classificacao dos termos quarticos da expansao de
`M4 = 24*2^14*c_4(Gamma_e)`. O objetivo e reduzir os `binom(14,4)=1001` termos
sem repeticao a orbitas sob a simetria `S4` das quatro variaveis e a troca
global dos fatores ancora `0<->1`.

## Problema

Apos fechar os graus `0`, `1`, `2` e `3` como blocos polinomiais, o residuo
`R_ge4` ainda nao apresenta fator de borda universal alem do gcd constante
`48`. Antes de buscar `X_k`, formas modulares ou `W_3`, e necessario separar o
grau quartico em classes orbitais auditaveis.

## Hipotese

Se a acao de `S4 x C2` captura as simetrias naturais dos fatores de
`c_4(Gamma_e)`, entao os 1001 termos quarticos devem se particionar em orbitas
com valores constantes por orbita em somas diretas sobre o dominio `D4`.

## Predicao

Ao executar a auditoria em primos pequenos `p == 1 mod 4`, cada representante
orbital deve ter o mesmo valor que todos os seus transformados.

## Criterio de Sucesso

- total de termos igual a `1001`;
- soma dos tamanhos das classes igual a `1001`;
- cada classe coincide com a orbita gerada do representante;
- cada classe tem valor unico em `p=5,13,17`.

## Criterio de Fracasso

Abandonar esta classificacao se alguma orbita calculada sair da classe
canonizada, se algum termo for perdido/duplicado, ou se dois membros da mesma
orbita tiverem valores diferentes em algum primo de teste.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_classificacao_quartica_c4_gamma.py`
- Comando: `python validacoes/auditoria_classificacao_quartica_c4_gamma.py`
- Resultado: `resultados/auditoria_classificacao_quartica_c4_gamma.txt`
- CSV: `resultados/classificacao_quartica_c4_gamma.csv`
- Status: `PASSOU`.
- Resultado: `1001` termos quarticos particionados em `40` orbitas.
- Histograma de tamanhos: `{2: 1, 3: 1, 6: 2, 8: 3, 12: 6, 24: 17, 48: 10}`.
- Limite da validacao: a classificacao nao fornece formulas fechadas para as
  orbitas, nao consolida o bloco quartico e nao valida `X_k` ou `W_3`.

## Red Team

- Contraexemplo simples: um termo fora da contagem `1001`, uma orbita incompleta
  ou valores diferentes dentro da mesma orbita.
- Risco de artefato: erro na acao da troca global `0<->1` sobre fatores
  ancora; mitigado por reusar `transform_factor` da auditoria quadratica.
- Explicacao alternativa: constancia em primos pequenos pode ser apenas
  consequencia da simetria implementada, nao formula fechada.
- Conclusao: manter como classificacao estrutural ate derivar formulas por
  classe.

## Originalidade

Nao foi feita busca de precedencia nesta sessao. A classificacao e um artefato
interno de decomposicao da expansao de `M4`; nao deve ser descrita como
resultado original sem auditoria historica separada.

## Limitacoes

A auditoria usa apenas primos pequenos e verifica constancia orbital, nao
deriva expressoes em `p`, `u`, `T_5`, `X_k` ou `W_3`.

## Proximos Testes

1. Escolher classes quarticas de maior tamanho ou maior valor absoluto.
2. Derivar formulas por fibras para os representantes selecionados.
3. Consolidar subtotais quarticos antes de qualquer comparacao modular.

## obsidian/labs/sato_tate_vertical_cliques/teorias/classificacao_quintica_c4_gamma_v1.md

# Classificacao quintica de `M4` para `c_4(Gamma_e)`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental estrutural.

## Nivel de Rigor

R1/R2 computacional local.

## Resumo

Esta nota registra a classificacao dos termos quinticos da expansao de
`M4 = 24*2^14*c_4(Gamma_e)`. O objetivo e reduzir os
`binom(14,5)=2002` termos sem repeticao a orbitas sob `S4` e a troca global
dos fatores ancora `0<->1`.

## Problema

Os graus `0..4` de `M4` foram fechados como polinomiais, e o residuo `R_ge5`
nao tem fator de borda universal. Antes de procurar `X_k` ou `W_3`, a camada de
grau 5 deve ser organizada por orbitas.

## Hipotese

Se a acao de `S4 x C2` ainda captura as simetrias naturais dos fatores de
`c_4(Gamma_e)`, entao os 2002 termos quinticos devem se particionar em orbitas
com valores constantes por orbita.

## Predicao

Ao executar a auditoria em primos pequenos, cada representante orbital deve ter
o mesmo valor que todos os seus transformados.

## Criterio de Sucesso

- total de termos igual a `2002`;
- soma dos tamanhos das classes igual a `2002`;
- cada classe coincide com a orbita gerada do representante;
- cada classe tem valor unico em `p=5,13`.

## Criterio de Fracasso

Abandonar esta classificacao se alguma orbita calculada sair da classe
canonizada, se algum termo for perdido/duplicado, ou se dois membros da mesma
orbita tiverem valores diferentes em algum primo de teste.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_classificacao_quintica_c4_gamma.py`
- Comando: `python validacoes/auditoria_classificacao_quintica_c4_gamma.py`
- Resultado: `resultados/auditoria_classificacao_quintica_c4_gamma.txt`
- CSV: `resultados/classificacao_quintica_c4_gamma.csv`
- Status: `PASSOU`.
- Resultado: `2002` termos quinticos particionados em `68` orbitas.
- Histograma de tamanhos: `{4: 2, 6: 3, 8: 1, 12: 4, 24: 36, 48: 22}`.

## Red Team

- Contraexemplo simples: um termo fora da contagem `2002`, uma orbita
  incompleta ou valores diferentes dentro da mesma orbita.
- Risco de artefato: `p=13` ainda e pequeno; a classificacao e estrutural, nao
  formula fechada.
- Explicacao alternativa: constancia orbital decorre da simetria implementada,
  mas nao decide quais orbitas sao polinomiais.
- Conclusao: usar apenas como mapa de grau 5 antes de derivar formulas.

## Limitacoes

A auditoria nao deriva expressoes em `p`, `u`, `T_5`, `X_k` ou `W_3`; tambem
nao consolida o grau 5.

## Proximos Testes

1. Priorizar orbitas de maior tamanho.
2. Auditar representantes em mais primos antes de propor formulas.
3. Consolidar subtotais de grau 5 antes de comparar novo prefixo.

## obsidian/labs/sato_tate_vertical_cliques/teorias/classificacao_sextica_c4_gamma_v1.md

# Classificacao sextica de `M4`

## Autor

Guilherme Farias Lima

## Status

Diagnostico computacional.

## Nivel de Rigor

R1/R2 computacional.

## Resumo

Esta nota classifica os termos de grau `6` na expansao de `M4` usando a mesma
acao aplicada aos graus `3`, `4` e `5`: permutacoes das quatro variaveis por
`S4` e troca global `0<->1`. O objetivo e criar a tabela orbital antes de
qualquer tentativa de ajuste aritmetico ou interpretacao por `X_k`/`W_3`.

## Hipotese

Os `binom(14,6)=3003` termos sexticos se particionam em orbitas sob `S4` e
troca global `0<->1`, e cada orbita tem valor constante por representante para
primos pequenos.

## Predicao

A auditoria deve obter:

- exatamente `3003` termos sexticos;
- orbitas completas sob a acao do grupo;
- constancia de valor por classe em `p=5,13`;
- CSV com representante, tamanho e valores por primo.

## Criterio de Sucesso

O teste passa se a contagem total for `3003`, todas as classes coincidirem com
suas orbitas completas e os valores forem constantes dentro de cada classe nos
primos auditados.

## Criterio de Fracasso

Falhar se alguma classe nao for uma orbita completa, se a contagem total nao
for `3003`, ou se dois membros da mesma classe tiverem valores diferentes em
`p=5` ou `p=13`.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_classificacao_sextica_c4_gamma.py`
- Comando: `python validacoes/auditoria_classificacao_sextica_c4_gamma.py`
- Resultado: `resultados/auditoria_classificacao_sextica_c4_gamma.txt`
- CSV: `resultados/classificacao_sextica_c4_gamma.csv`
- Status: `PASSOU`.
- Resultado: `3003` termos sexticos particionados em `96` orbitas; histograma
  de tamanhos `{1: 1, 4: 1, 6: 3, 8: 2, 12: 11, 24: 38, 48: 40}`. As orbitas
  completas e a constancia por classe foram auditadas em `p=5,13`.

## Red Team

- Contraexemplo simples: classe agrupada por canonicidade, mas menor que a
  orbita real.
- Risco de artefato: constancia em `p=5,13` nao implica formula para todos os
  primos.
- Explicacao alternativa: a classificacao pode ser correta, mas as formulas
  sexticas podem exigir novos invariantes.
- Conclusao provisoria: usar apenas como mapa de trabalho; nao validar `X_k` ou
  `W_3`.

## Evidencia Formal

- Demonstracao: nao.
- Contraexemplos conhecidos: nenhum na auditoria `p=5,13`.
- Escopo onde a afirmacao vale: classificacao combinatoria dos `3003` termos e
  constancia experimental por classe nos primos auditados.

## Limitacoes

Nao deriva formulas de grau `6`, nao consolida `B6`, nao valida `X_k` e nao
valida `W_3`.

## obsidian/labs/sato_tate_vertical_cliques/teorias/classificacao_setima_c4_gamma_v1.md

# Classificacao setima de `M4`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local

## Nivel de Rigor

R1/R2 computacional local

## Resumo

Esta nota classifica os termos de grau `7` na expansao de `M4` usando a
mesma acao aplicada aos graus anteriores: permutacoes das quatro variaveis por
`S4` e troca global `0<->1`. O objetivo e criar o mapa orbital apos a
reparametrizacao parcial de `R_ge7/(p-5)`, sem promover qualquer formula para
`X_k` ou `W_3`.

## Resultado da Auditoria

A classificacao passou como mapa orbital local:

- `total_setimos=3432`;
- `classes=108`;
- histograma de tamanhos `{8: 6, 12: 18, 24: 36, 48: 48}`;
- `total_ok=True`, `orbit_ok=True`, `value_ok=True`;
- em `p=13`, `108/108` classes tiveram valor divisivel por `p-5`.

A divisibilidade por `p-5` em `p=13` deve ser usada apenas como etiqueta
diagnostica para priorizar orbitas. Ela nao prova que cada formula orbital
tem fator `p-5` em geral.

## Hipotese

Os `binom(14,7)=3432` termos de grau `7` se particionam em orbitas sob `S4`
e troca global `0<->1`, com valores constantes por classe nos primos pequenos
auditados.

## Predicao

A auditoria deve obter:

- exatamente `3432` termos;
- orbitas completas sob a acao do grupo;
- constancia de valor por classe em `p=5,13`;
- histograma de tamanhos orbitais;
- etiqueta diagnostica de divisibilidade por `p-5` em `p=13`.

## Criterio de Sucesso

O teste passa se a contagem total for `3432`, todas as classes coincidirem
com suas orbitas completas e os valores forem constantes dentro de cada
classe em `p=5` e `p=13`.

## Criterio de Fracasso

Falhar se alguma classe nao for uma orbita completa, se a contagem total nao
for `3432`, ou se dois membros da mesma classe tiverem valores diferentes nos
primos auditados.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_classificacao_setima_c4_gamma.py`
- Comando: `python validacoes/auditoria_classificacao_setima_c4_gamma.py`
- Resultado: `resultados/auditoria_classificacao_setima_c4_gamma.txt`
- CSV: `resultados/classificacao_setima_c4_gamma.csv`
- Status: `PASSOU`.
- Resultado: `3432` termos de grau `7` particionados em `108` orbitas; todas
  as classes sao orbitas completas e constantes em `p=5,13`.

## Red Team

- Contraexemplo simples: uma classe canonica pode estar menor que a orbita
  real.
- Risco de artefato: constancia em `p=5,13` nao implica formula geral.
- Risco semantico: etiqueta `p-5` em `p=13` nao valida borda assintotica.
- Conclusao: usar apenas como mapa de trabalho; `X_k` e `W_3` continuam
  bloqueados.

## Proximo Passo

Diagnosticar as `48` orbitas de tamanho `48` contra familias baseline e
divisibilidade por `p-5`, mantendo holdout e sem `X_k`/`W_3`.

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
