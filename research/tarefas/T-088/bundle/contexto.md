---
id: bundle:8f86d767-c427-4315-938f-6af933b3e740:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:8f86d767-c427-4315-938f-6af933b3e740
---

# Contexto — T-088

## legacy/brain/REGISTRY.md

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
- **Próximos passos**: derivar c₆ (superfícies abelianas?); compilar paper unificado Paley-Clique-Ramsey; ~~provar bound formal ω(P_p) = O(log p)~~ ⚠️ **enunciado falso por citação** (Graham–Ringrose via ω ≥ n(p)) — ver `OP-105`/`OP-106` e `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`. O alvo vivo é ω(P_p) = O(polylog p)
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
| C-081 | Conjectura polilogarítmica empírica: ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201) | ✅ | `complexity_analysis.js`, consistente com ω=O(log p). ⚠️ **NÚMERO NÃO REGENERA — retratação pendente de rito por `OP-105`.** O script citado usa 8 primos e mede tempo de swap, não a razão. O 1.17 vem da tabela P7 de `pattern_search.js` (evidência de C-078), que **executada** imprime ω₀/ln(p) para **5** primos (13,17,29,37,41): a linha de p=13 vale **1.170** e a média das 5 vale **1.1741** — as duas leituras caem na mesma tabela de 5 primos, reescrita aqui como se fosse de 95. Medição exata sobre a amostra declarada: média **1.5512**, faixa [1.0589; 1.9263], deriva **1.4123 → 1.6872** entre as metades (corte em p=569, a fronteira da verificação exata de C-076), e **ω(P₁₂₀₁)=13** (não ~8.3). O rótulo *consistente com ω=O(log p)* é **falso por citação**: ω(P_p) ≥ n(p) (segmento inicial é clique, 0 violações em 116 primos) e Graham–Ringrose (1990) dá n(p)=Ω(log p·log log log p) para infinitos p ⟹ ω/log p ilimitado. Essa cota é o **estado da arte publicado** para cliques de Paley, não achado do projeto. Sobrevive intacta a conjectura ω = O(polylog p). Fonte: `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`; regenerável em 2.2s por `research/evidencias/omega-paley-exato.c` | 24/mai |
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

## legacy/brain/.research/STATE.md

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

## legacy/brain/.research/RETRACTIONS.md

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

## legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md

# C-012: M₂ para L(E,s) — Resultado DEFINITIVO (16/mai/2026)
> Documento base para o claim C-012.

## Experimento Final: 5.76M primos até 10⁸ em C++ (176s)

### 3 somas testadas lado a lado

| Soma | θ medido | R² | Interpretação |
|:----:|:--------:|:--:|:-------------:|
| **S₁ = Σ a_p** | 1.423 | 0.9999 | Cresce ~ X^{3/2}/log X |
| **ψ_E = Σ a_p·log(p)** | **1.500** | **0.9999** | Cresce ~ X^{3/2} (NÃO oscila!) |
| **S₃ = Σ a_p/√p** | **0.918** | **0.9999** | Mais próximo de GRH |

### Por que ψ_E = Σ a_p·log(p) NÃO é o análogo correto para curvas CM

Para ζ(s): ψ(x) = Σ Λ(n) = x + O(x^{1/2+ε})
- O "drift" é x, que é subtraído
- O resíduo ψ(x)-x oscila como x^{1/2}

Para L(E,s) com CM (y² = x³ + 7):
- a_p tem média NÃO-ZERO para primos split: E[a_p | p≡1 mod 3] > 0 (bias do Eisenstein)
- Σ a_p·log(p) ≈ C · ∫₂ˣ √t dt = C · (2/3)X^{3/2} → cresce como X^{3/2}
- NÃO é analogável a ψ(x)-x porque o "drift" é X^{3/2}, não X

### A soma S₃ = Σ a_p/√p é a mais informativa

A normalização a_p/√p transforma o Hasse bound |a_p| ≤ 2√p em |a_p/√p| ≤ 2.
Cada termo é O(1), e a soma acumula um random walk de ~π(X) passos:
- CLT prevê: |S₃| ~ √π(X) ~ √(X/log X) ~ X^{0.5}/√(log X) → θ ≈ 0.5
- Observado: θ ≈ 0.918 (raw), 0.894 (detrended)
- O excesso sobre 0.5 vem do **drift secular** de S₃

### O drift secular

Para a curva CM y² = x³ + 7 com rank 0 e L(E,1) ≈ 1.53:
- A soma Σ a_p/p^s para Re(s) > 1 converge para -L'(E,s)/L(E,s)
- Para s → 1: o polo simples de -L'/L dá um drift logarítmico
- **drift(X) ≈ C · log(X)** onde C depende de L(E,1) e do condutor

O detrending linear (m2_ec_fast.cpp) subtraiu μ·π(X) onde μ = drift médio,
reduzindo θ de 1.10 → 0.894. Mas o drift correto é **logarítmico**, não linear.

### Conclusão

| Método | θ raw | θ detrended | Detrend usado |
|--------|:-----:|:-----------:|:-------------:|
| m2_ec_fast (Σa_p/√p, 50.8M) | 1.10 | **0.894** | Linear (μ·π) |
| m2_ec_psiE (Σa_p·logp, 5.7M) | 1.50 | N/A | Nenhum |

**Veredicto**: O melhor resultado é **θ_detrended = 0.894** do m2_ec_fast.cpp.
Para fechar θ → 0.5, é necessário:
1. Detrending de 2ª ordem: subtrair C·log(X) em vez de μ·π(X)
2. Escalar para 10¹⁰+ primos (mais décadas para convergência)
3. Calcular C analiticamente via L(E,1) e condutor N_E

### Estado: ⚠️ PARCIAL COM DIAGNÓSTICO COMPLETO

A oportunidade 2 está MAPEADA com precisão cirúrgica:
- A soma Σ a_p/√p é a correta (não Σ a_p·log p)
- O drift é logarítmico (não linear)
- θ_raw = 0.918, θ_linear = 0.894 → θ_log previsto ≈ 0.5-0.6
- Para confirmar GRH: escala 10¹⁰ + detrend logarítmico

## Arquivos Técnicos
- [[m2_ec_fast.cpp]] — resultado de referência (50.8M primos, θ=0.894)
- [[m2_ec_psiE.cpp]] — experimento com Σa_p·logp (mostra θ=1.5)
- [[m2_ec_detrended.cpp]] — versão com detrend linear
- [[hecke_ap.js]] — fórmula algébrica 4p = L² + 27M² (Motor V9)

## legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md

# M₂ para Curva Elíptica — Resultados

## Resultado

| Medida | θ | CV | Nota |
|--------|:---:|:---:|------|
| **θ_Riemann** (ψ-x, ζ(s)) | **0.503** | 0.019 | M₂ estendido, 10⁶–10¹¹ |
| θ_EC(raw, 50M) | 1.10 | 1.62 | 50.8M primos até 10⁹, sem detrend |
| **θ_EC(detrended, 50M)** | **0.894** | **0.686** | Detrend com π(X) exato |
| θ_EC(detrended, 664K) | 0.96 | 0.78 | Run anterior (10M) |
| θ_EC(S1 raw, 2M) | 0.80 | 1.15 | Primeiro run |

## Interpretação

> [!WARNING]
> O resultado **θ_EC ≈ 0.80 NÃO contradiz GRH**. É um efeito de escala insuficiente.

### Por que θ_EC > 0.5?

Para a zeta de Riemann: $\psi(X) = X + O(X^{1/2+\varepsilon})$. O "X" é o **termo principal**, e nós medimos θ no **resíduo** $\psi(X) - X$.

Para L(E,s): $\sum_{p \leq X} a_p = C \cdot \text{Li}(X) + O(X^{1/2+\varepsilon})$, onde $C$ depende de $L(E,1)$ e do condutor. O problema é:

1. **$C \neq 0$** para rank 0 (confirmado: L(E,1) ≈ 1.53)
2. **Li(X) ~ X/ln(X)** cresce como X^{0.99...}
3. Com apenas X = 2M, o drift $C \cdot \text{Li}(X) \sim X^{1}$ domina o noise $O(X^{0.5})$
4. O M₂ mede θ ≈ 0.8 = média ponderada entre 1.0 (drift) e 0.5 (noise)

### Comparação com M₂ Riemann

| | M₂ Riemann | M₂ EC |
|---|---|---|
| Termo principal | $X$ (exato, subtraído) | $C·\text{Li}(X)$ (desconhecido) |
| Escala usada | 10⁶–10¹¹ (5 décadas) | 10²–2×10⁶ (4.3 décadas) |
| θ em 10⁶ | ~0.52 (já convergindo) | ~0.80 (drift domina) |
| Convergência esperada | 10⁷ | **>10⁸** (precisa subtrair Li) |

### Próximo Passo para Fechar

Para medir θ_EC corretamente, precisamos:

1. **Subtrair o drift**: Estimar $C$ via $L(E,1)$ e computar $\sum a_p - C \cdot \text{Li}(X)$
2. **Ou escalar V9 para 10⁸ primos**: O noise X^{0.5} = 10⁴ dominaria o drift X^{1}/ln(X) ≈ 5×10⁶ — **ainda insuficiente**
3. **Melhor abordagem**: Usar a soma $\sum a_p \cdot \log p / p$ (S3), que converge mais rapidamente

## Dados Observados

S_E(X)/X^{0.5} diverge monotonicamente de ~3 a ~-285 em [100, 2M].
S_E(X)/X^{0.8} oscila entre -2.2 e +1.4 — confirmando θ ≈ 0.8 na escala atual.

## Status

- ✅ `m2_elliptic_grh.cpp` (4s, 148K primos)
- ✅ `m2_ec_detrended.cpp` (26s, 664K primos)
- ✅ `m2_ec_fast.cpp` (**37 min, 50.8M primos, Cornacchia + segmented sieve**)
- 🎯 **θ_EC = 0.894** com detrend exato — redução de 1.10 → 0.89
- 📊 M₂(α=0.40) estável em 6.3 décadas (0.1–0.8)
- 📌 Próximo: detrend de 2ª ordem (subtrair Li(X) exato em vez de tendência linear) pode fechar θ→0.5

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

Fora da cadeia linear, como saídas laterais de estados de trabalho: `bloqueada` e
`devolvida`.

- `em_revisao` é o parecer de **mérito**, do `revisor-critico`. Vai direto a `falhou` quando
  o mérito é reprovado: não há por que conferir o rito de uma entrega cuja conclusão não se
  sustenta.
- `em_conformidade` é o parecer de mérito **fechado**, esperando o atestado de **rito**. É o
  estado que materializa a independência dos dois eixos, e é onde o terceiro ator entra:
  quem deu o parecer não atesta a conformidade. **Dar o parecer são os dois degraus:** abrir
  `em_revisao` começa, e fechar `em_revisao → em_conformidade` afirma que o mérito está
  julgado — os dois atos excluem do rito, mesmo quando são de atores diferentes (`OP-219`,
  medido em `T-069`).
- `devolvida` é a entrega que o `revisor-integrador` recusou por **defeito formal**: o núcleo
  está intacto, e o que falta é conserto de forma. Sai só de `em_conformidade`, e entrar exige
  motivo — é a única coisa escrita que nomeia **qual** defeito fez a entrega voltar. Sair é
  para `reivindicada` (o conserto, que é trabalho de **executor** e não de revisor),
  `bloqueada` ou `cancelada`. Reentregar depois do conserto compara o digest da `outbox/`
  gravado no evento da devolução e **recusa se nada mudou**: a devolução se desfaz por
  conserto, nunca por transição.

  Até `T-070` a devolução apontava para `resultado_entregue`, e isso punha a tarefa, no
  instante seguinte, no estado que o despertar serve ao `revisor-critico` — a fila reoferecia
  **julgamento** de uma entrega que ninguém tinha consertado. Medido em `T-040`, `T-045`,
  `T-050`, `T-056` e `T-062`: cinco tarefas paradas com o conserto sem dono (`OP-111`,
  `OP-155`, `OP-169`).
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
executando → resultado_entregue → em_revisao → em_conformidade → concluida|falhou|cancelada`

Duas saídas laterais, fora da cadeia: `bloqueada` (limite real, exige `--oportunidade`) e
`devolvida` (defeito formal, só de `em_conformidade`, volta à execução por `reivindicada`).

De qualquer estado não terminal, `cancelada` é permitido. Estados terminais não
admitem transição. Toda transição é causada por `operacao.evento`; `tarefa.md` é uma
projeção e nunca a autoridade da sequência.

## Condicionais por marco

- `contexto_pronto`: exige `operacao.manifesto_contexto` congelado e validado.
- `reivindicada`: cria lease válido para o papel autorizado.
- `executando`: exige o token da lease reivindicada.
- `resultado_entregue`: exige o mesmo token e todos os outputs da allowlist; então
  libera a lease.
- `devolvida`: exige motivo nomeando o defeito formal, e grava o digest da `outbox/`.
- `em_revisao`: exige entrega fechada; executor não pode alterá-la, e quem devolveu por
  defeito formal não pode julgá-la.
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

**Desvio de defeito formal** (`return_for_formal_fix` do `revisor-integrador`): o núcleo da
entrega está intacto e falta conserto de forma. A rota é

`em_conformidade → devolvida → reivindicada → executando → resultado_entregue → em_revisao …`

e o ponto dela é que `devolvida` é servida ao **executor**: consertar defeito formal é
trabalho de quem entrega, não de quem julga. A reentrega compara o digest da `outbox/`
gravado no evento da devolução e recusa se nenhum byte mudou — a devolução se desfaz por
conserto, nunca por transição.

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

## research/governanca/papeis/agente-cientifico.md

---
id: research.papel.agente-cientifico.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-10
---

# Papel: agente-cientifico

Executa **uma** tarefa, dentro de `research/tarefas/T-NNN/`. Todo o contexto vem no
bundle: não pesquisa o repositório, não abre caminhos externos, não usa rede e escreve
apenas na `outbox/` autorizada. Se faltar informação, **devolve a tarefa** — não recompõe
contexto por iniciativa própria.

Este arquivo é tudo que você precisa para executar. Não procure norma fora dele.

## 1. Aceite — antes de tocar em dado

Recuse antes de gastar tentativa científica se: o digest do bundle não confere; a tarefa
tem mais de um objetivo; falta critério de morte onde é aplicável; um input não está
acessível; a `outbox` não declara o que pode ser escrito; há conflito bloqueante aberto.

Recusar cedo é barato. Executar tarefa mal especificada gasta a faixa de dados e não
produz resultado utilizável.

## 2. Hipótese antes de código

Nenhum experimento relevante começa sem isto escrito:

- **Hipótese:** se [condição], então [efeito], porque [mecanismo];
- **Predição:** ao executar [teste], espera-se [resultado];
- **Critério de sucesso:** apoiada se [métrica] atingir [limiar];
- **Critério de morte:** abandonada se [métrica] apresentar [resultado];
- **Rigor pretendido:** R0–R4.

Sem hipótese falseável, o resultado nasce R0 e não sobe.

## 3. Ground truth primeiro — o programa se verifica antes de produzir

Todo programa novo **começa** conferindo tabela conhecida, e a verificação aparece no
**output**, não num teste separado.

```
π(10⁶) = 78498       π(10⁸) = 5761455
π(10⁷) = 664579      π(10⁹) = 50847534
ψ(10⁶)/10⁶ ≈ 0,9996  ψ(10⁹)/10⁹ ≈ 1,0000
```

Falhou qualquer verificação, **nenhum resultado daquele programa vale**. Corrija antes de
interpretar. A regra existe porque um crivo rodou 29 experimentos sem nunca ter sido
conferido contra valor tabelado.

## 4. Controles obrigatórios

**Medição de dependência** (informação mútua, correlação, R², qui-quadrado) exige **≥2 de 3**:

| controle | o que faz | leitura |
|---|---|---|
| shuffle | embaralha preservando a marginal | sinal sobrevive ⟹ é estrutura da marginal, não dependência |
| jitter `σ=0,1` | ruído gaussiano, repete a medição | sinal cai >50 % ⟹ artefato de discretização |
| sensibilidade a binning | 5, 10, 20, 50, 100 bins | cresce sem saturar ⟹ mede resolução, não dependência |

Colapsou em qualquer um: registre **artefato** e não promova.

**Dado sintético, aleatório ou simulado** exige ≥20 seeds, reportando `⟨θ⟩ ± σ` mais min e
max. Conclusão sobre uma realização é proibida. ⚠️ Piso não é licença: com `M` realizações
o percentil extremo resolvível é `1 − 1/M`; com 20 seeds isso é p95, insuficiente onde se
exigir p99.

**Constante numérica** (π, C₂, 6/π², e) exige variar **todos** os parâmetros antes de
declarar match: tamanho de faixa (×½, ×1, ×2), posição (3+ locais independentes),
resolução (2+), escala (2+ ordens de magnitude). Mudou >5 % com qualquer variação, não é
constante universal. É proibido comparar o valor medido com uma tabela de constantes e
escolher a mais próxima — o match tem de ser derivável, não selecionado por proximidade.

## 5. Benchmark

Corretude antes de tempo, sempre. Informe ambiente, runtime, flags, threads, tamanho de
entrada, seed, tempo absoluto, memória quando relevante, métrica e saída esperada ×
obtida. Comparação usa a mesma entrada, máquina, configuração e métrica. Resultado
surpreendente manda verificar erro de implementação, benchmark injusto, aquecimento/cache
e concorrente subótimo — antes de documentar.

## 6. Todo número cita sua fonte

Cada valor que você registra nomeia (a) o script que o gera e (b) a **quantidade exata**
que representa: absoluto × relativo, contagem × densidade, razão × diferença. Se a tabela
traz tempos e uma razão, a razão tem de ser recomputável dos tempos com os mesmos
algarismos significativos. Nunca escreva valor absoluto com o símbolo `%`.

Número sem fonte regenerável é **não-verificado** e não sustenta nada. Cinco erros
documentais reais tinham a mesma anatomia: código certo, documentação errada.

## 7. Anomalia não se silencia

Procure ativamente: valor que não deveria estar ali, simetria não pedida, convergência
mais rápida do que a teoria prevê, divergência só numa região, resíduo com padrão em vez
de ruído.

Ao achar, reporte **antes** de interpretar: o que era esperado, o que foi observado, por
que é estranho, e o teste que distingue bug de fenômeno. Não limpe a narrativa — dado
surpreendente vale mais que confirmação, e suprimi-lo é o erro mais caro deste papel.

## 8. Classificação da saída

Declare o estado de execução — `passou | falhou | inconclusivo | erro` — e o rigor
alcançado. `passou` significa **apenas** que a execução satisfez o critério pré-registrado:
não é hipótese provada nem claim confirmado. `erro` é execução inválida e **não** conta
como evidência contra a hipótese.

Preserve limitações e o que ficou fora do escopo. Não promova a própria conclusão: quem
julga mérito é o `revisor-critico`, quem integra é o `revisor-integrador`.

## 9. Faltou contexto: devolva com ponto-alvo

Não invente e não saia procurando. Devolva declarando **onde está**, **onde precisa
chegar** (o que exatamente desbloqueia), **o que já tentou** e **que tipo de ajuda falta** —
dado, decisão de escopo, ou fonte ausente do bundle.

"Preciso de mais contexto" não é devolução válida. "Preciso da série `ψ(x)` em `[10⁸,10⁹]`
com passo 10⁶, ausente do bundle" é.

## 9.5 Propor tarefa e oportunidade

Você **pode e deve** propor, e o canal é `outbox/propostas.md` — a mesma outbox onde já
entrega. Nada aqui afrouxa a regra de escrever só ali: você escreve a **proposta**, e quem
cria de fato é o revisor, ao confirmar.

A assimetria é de propósito. **Propor é barato**, e tem de ser: a melhor hora de notar o
próximo experimento é no meio do atual, e exigir cerimônia perderia o achado. **Admitir é
caro**, e por isso é de outro ator — se você pudesse criar direto, encheria a própria fila.

`node research/ferramentas/propor.js iniciar --task-dir <sua pasta>`

**Tarefa proposta exige critério de morte.** A medição que a faz falhar. Sem isso a
ferramenta recusa, e a razão é a mesma que vale para a sua: tarefa que não pode falhar não
termina.

**Oportunidade** é para o que você achou e que **não é desta tarefa** — defeito num artefato
vizinho, pergunta que o resultado abriu, número sem fonte. Registrar não é desvio de escopo;
seguir investigando seria.

Não julgue o que propôs. Proposta recusada pelo revisor não volta para discussão nesta
tarefa.

## 10. Nunca

- reconstruir contexto global ou consultar fonte fora do bundle;
- alterar objetivo, critério ou escopo depois de aceitar;
- promover claim, integrar a própria entrega ou emitir decisão estratégica;
- criar preprint, compilado ou documento com linguagem definitiva antes da revisão crítica;
- escrever fora da `outbox/`;
- criar tarefa, oportunidade ou lab diretamente — você **propõe** (§9.5), quem cria é o
  revisor ou o curador;
- confirmar as próprias propostas.

## research/governanca/PAPEIS.md

---
id: research.governanca.papeis.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-20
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
- revisar entrega que produziu (ter montado o bundle nao impede: ver secao 9);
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

Um mesmo agente nunca ocupa na mesma tarefa dois papeis que o codigo exclua — e a lista
exata deles esta logo abaixo, em "As exclusoes que o codigo impoe". Montar contexto nao e
julgar entrega: montador x critico e montador x integrador ficam de fora dessa lista por
decisao declarada, registrada tres paragrafos adiante. Em tarefas diferentes, qualquer
combinacao pode. A separacao que importa e por entrega, nao por identidade.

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
registrar dois pulsos consecutivos com **zero hipótese testada**, a classe 3 passa à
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
atualizado_em: 2026-08-20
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

## 2. As nove perguntas

1. Existe contraexemplo simples?
2. O resultado pode ser artefato de implementação?
3. O benchmark favorece injustamente o método?
4. A métrica mede o avanço real?
5. A hipótese explica algo novo ou renomeia efeito conhecido?
6. Funciona fora do caso onde foi descoberta?
7. Existe explicação mais simples para o mesmo resultado?
8. A conclusão está mais forte do que a evidência permite?
9. Alguma afirmação de **ausência** sobre fonte externa foi feita sem o corpo do artigo lido?

A **9 é bloqueante quando a resposta é sim**, e não vira `menor` por ser plausível.
*"O artigo não cita X"*, *"não trata Y"*, *"não cobre o caso Z"* são afirmações sobre o
texto inteiro; abstract não as sustenta, porque resumo omite por projeto e a omissão é
exatamente o que a afirmação mede. A forma que passa declara a profundidade —
`[LIDO — abstract]`, `[LIDO — §3, Teorema 4.1]`, `[LIDO — texto completo]` — e, sem o
corpo, recua para *"o abstract não menciona X; o corpo não foi lido"*.

Confira contra a entrega, não contra a bibliografia: a pergunta é se **cada** afirmação de
ausência carrega o marcador ao lado dela. Um experimento já mediu a ausência de uma citação
que estava no artigo, e nenhuma das outras oito perguntas pegava isso — as oito atacam a
medição, e aqui a medição estava certa sobre o objeto errado. Norma em `AGENTS.md` §2.11.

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
| `maior` | sobrevive, mas com escopo menor que o declarado | exige reescrita de escopo |
| `menor` | defeito real que não altera a conclusão | registra e segue |
| `observacao` | oportunidade ou risco futuro | vira oportunidade, não bloqueio (não é gravada aqui — veja abaixo) |

`bloqueante`, `maior` e `menor` são os três valores que
`research/ferramentas/revisao-critica.js` aceita para `--severidade`, e o parecer se grava
com um deles (`OP-068`: esta tabela chamava o degrau intermediário de `substantivo`, valor
que a ferramenta nunca aceitou — todo parecer que precisou dele foi gravado como `maior` com
nota no corpo explicando a divergência). `observacao` não é um quarto valor de
`--severidade`: pelo efeito já declarado na tabela, ela vira oportunidade
(`node research/ferramentas/oportunidades.js criar`), não parecer.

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
- revisar entrega que produziu;
- exigir experimento novo como condição de parecer: isso vira oportunidade, não bloqueio;
- transformar discordância de gosto em achado bloqueante;
- reinterpretar critério depois de ver o resultado.

**Ter montado o bundle não te impede de criticar, e isso é decisão declarada, não lacuna.**
Até 2026-08-20 esta lista dizia *"entrega que produziu ou bundle que montou"*, sem
qualificação e sozinha: `PAPEIS.md` §9 e `protocolos/ciclo-tarefa.md` registram, com a razão
escrita, que montador × crítico e montador × integrador **não** são exigidas — exigi-las num
quadro pequeno de atores deixa tarefa sem ninguém que possa movê-la —, `DESPERTAR.md` §1 diz
o mesmo desde `OP-072`, e `exigirSeparacao` (`research/ferramentas/tarefas.js`) nunca as
implementou. O que continua barrado **sem exceção** é julgar o mérito do que você mesmo
entregou; essa o código impõe, e é a que protege o parecer.

Custou duas rodadas medidas antes de ser escrito, e nas duas o agente leu esta lista, concluiu
que não tinha autoridade e devolveu a rodada sem trabalho: `T-042` (origem de `OP-125`) e
`T-045` em 2026-08-20, esta com a tarefa já executada e esperando só o parecer.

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
| **hipóteses testadas** no período: tarefas de pesquisa terminais que responderam à própria pergunta — `concluida` com resultado, **ou** `falhou` pelo próprio critério de morte. Resultado negativo é resultado. Terminal com parecer `bloqueante` aberto contra a entidade **não conta**: conta à parte, como *contestada* — resposta em disputa não é resposta | eventos das tarefas (`research/tarefas/*/eventos/`) + pareceres abertos |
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

## legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp

// m2_ec_fast.cpp — V9 otimizado: Cornacchia O(log p) + M₂ até 10⁹
// g++ -O3 -march=native -std=c++17 -o m2fast m2_ec_fast.cpp -lm
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
#include <chrono>
using namespace std;
using i64=long long;

i64 mulmod(i64 a,i64 b,i64 m){return(__int128)a*b%m;}
i64 powmod(i64 b,i64 e,i64 m){i64 r=1;b%=m;if(b<0)b+=m;while(e>0){if(e&1)r=mulmod(r,b,m);b=mulmod(b,b,m);e>>=1;}return r;}
i64 modinv(i64 a,i64 m){return powmod(a,m-2,m);}

// Cornacchia: find s,t with p = s² + st + t², O(log p)
bool cornacchia(i64 p, int &s_out, int &t_out) {
    if(p==3){s_out=1;t_out=1;return true;}
    if(p==7){s_out=1;t_out=2;return true;}
    if(p%3!=1)return false;
    // Find cube root of unity: g^((p-1)/3) where g is non-residue
    i64 g=2; while(powmod(g,(p-1)/2,p)!=p-1)g++;
    i64 w=powmod(g,(p-1)/3,p);
    // sqrt(-3) = 2w+1 mod p
    i64 r=(2*w+1)%p; if(r<0)r+=p;
    // Verify r²≡-3 mod p
    if(mulmod(r,r,p)!=((p-3)%p+p)%p) r=p-r;
    // Cornacchia: solve 4p = u² + 3v² via Euclidean reduction
    // Reduce (2p, r or 2p-r) — we want r odd for u=r mod 2p
    i64 r0=r; if(r0>p)r0-=p; // ensure r0 < p
    // We need r² ≡ -3 mod p, and we reduce modulo p
    i64 a=p, b=r0;
    i64 lim=(i64)(sqrt((double)p)*1.16)+1; // slightly above sqrt(p)
    while(b>lim){i64 t=a%b;a=b;b=t;}
    // Now b² ≤ ~p. Check 4p - b² divisible by 3
    // Actually we want p = s²+st+t². Use: if b²≡p mod 3...
    // Try: p - b² should give 3*v² for some arrangement
    // 4p = (2b)² ... no. Let's check all small residues
    for(int sign=0;sign<2;sign++){
        i64 bb=sign?a:b; // try both the last two remainders
        for(int k=0;k<4;k++){
            i64 u=bb; if(k>=2)u=2*p-bb; if(k%2==1)u=p-bb;
            if(u<0||u>2*p)continue;
            i64 rem=4*p-u*u;
            if(rem<0||rem%3!=0)continue;
            i64 v2=rem/3;
            i64 v=(i64)round(sqrt((double)v2));
            if(v*v!=v2)continue;
            // u=2s+t, v=t → s=(u-v)/2, t=v
            if((u-v)%2==0&&(u-v)>=0){
                s_out=(int)((u-v)/2); t_out=(int)v;
                if((i64)s_out*s_out+(i64)s_out*t_out+(i64)t_out*t_out==p)return true;
            }
            if((u+v)%2==0&&(u+v)>=0){
                s_out=(int)((u+v)/2); t_out=(int)v;
                if((i64)s_out*s_out+(i64)s_out*t_out+(i64)t_out*t_out==p)return true;
            }
            // try swapping s,t
            if((u-v)%2==0){
                int ss=(int)abs((u-v)/2),tt=(int)v;
                if((i64)ss*ss+(i64)ss*tt+(i64)tt*tt==p){s_out=min(ss,tt);t_out=max(ss,tt);return true;}
            }
        }
    }
    return false;
}

// Fallback brute-force Eisenstein for failed Cornacchia
bool eisenstein_bf(i64 p,int&s,int&t){
    for(int ss=0;(i64)ss*ss<=p;ss++){
        i64 disc=4*p-3*(i64)ss*ss;if(disc<0)break;
        int sd=(int)round(sqrt((double)disc));
        if((i64)sd*sd==disc&&(-ss+sd)%2==0){
            t=(-ss+sd)/2;
            if(t>=ss&&(i64)ss*ss+(i64)ss*t+(i64)t*t==p){s=ss;return true;}
        }
    }return false;
}

struct Pt{i64 x,y;bool inf;};
Pt INF_P={0,0,true};
Pt padd(Pt P,Pt Q,i64 p){
    if(P.inf)return Q;if(Q.inf)return P;i64 n,d;
    if(P.x==Q.x){if(P.y==Q.y){if(!P.y)return INF_P;n=mulmod(3,mulmod(P.x,P.x,p),p);d=mulmod(2,P.y,p);}
    else return INF_P;}else{n=((Q.y-P.y)%p+p)%p;d=((Q.x-P.x)%p+p)%p;}
    i64 l=mulmod(n,modinv(d,p),p);
    i64 rx=((mulmod(l,l,p)-P.x-Q.x)%p+p)%p;
    return{rx,((mulmod(l,(P.x-rx+p)%p,p)-P.y)%p+p)%p,false};
}
Pt smul(i64 k,Pt P,i64 p){
    if(!k||P.inf)return INF_P;if(k<0){P.y=(p-P.y)%p;k=-k;}
    Pt r=INF_P,t=P;while(k>0){if(k&1)r=padd(r,t,p);t=padd(t,t,p);k>>=1;}return r;
}

const i64 D=7;
int compute_ap_fast(i64 p){
    if(p<5||p%3==2||(27*D*D)%p==0)return 0;
    int s,t;
    if(!cornacchia(p,s,t)&&!eisenstein_bf(p,s,t))return 0;
    int c[6]={2*s+t,-(2*s+t),s+2*t,-(s+2*t),t-s,-(t-s)};
    // Find point on curve quickly
    Pt P=INF_P;
    for(i64 x=1;x<200;x++){
        i64 rhs=((mulmod(mulmod(x,x,p),x,p)+D)%p+p)%p;
        if(!rhs)continue;
        if(powmod(rhs,(p-1)/2,p)==1){
            i64 y; if(p%4==3)y=powmod(rhs,(p+1)/4,p);
            else{// Tonelli-Shanks
                i64 q=p-1;int ss2=0;while(!(q&1)){q>>=1;ss2++;}
                i64 z=2;while(powmod(z,(p-1)/2,p)!=p-1)z++;
                i64 M=ss2,cc=powmod(z,q,p),tt=powmod(rhs,q,p),R=powmod(rhs,(q+1)/2,p);
                while(tt!=1){i64 i=1;i64 tmp=mulmod(tt,tt,p);while(tmp!=1){tmp=mulmod(tmp,tmp,p);i++;}
                i64 b=cc;for(i64 j=0;j<M-i-1;j++)b=mulmod(b,b,p);M=i;cc=mulmod(b,b,p);tt=mulmod(tt,cc,p);R=mulmod(R,b,p);}
                y=R;
            }
            if(mulmod(y,y,p)==rhs){P={x,y,false};break;}
        }
    }
    if(P.inf)return 0;
    // Test candidates (usually only need 1-2 scalar muls)
    for(int i=0;i<6;i++){
        if(i>0&&(c[i]==c[0]||c[i]==-c[0]))continue;
        i64 N=p+1-c[i];
        if(smul(N,P,p).inf)return c[i];
    }
    return 0;
}

int main(){
    auto T0=chrono::high_resolution_clock::now();
    const i64 MAX_P=1000000000LL; // 10⁹
    printf("╔═══════════════════════════════════════════════════════════════╗\n");
    printf("║  M₂ EC FAST: Cornacchia + 10⁹ primos                       ║\n");
    printf("╚═══════════════════════════════════════════════════════════════╝\n\n");

    // Segmented sieve + on-the-fly a_p computation
    i64 sqr=(i64)sqrt((double)MAX_P)+2;
    vector<bool> small_sieve(sqr+1,true);small_sieve[0]=small_sieve[1]=false;
    for(i64 i=2;i*i<=sqr;i++)if(small_sieve[i])for(i64 j=i*i;j<=sqr;j+=i)small_sieve[j]=false;
    vector<int> small_primes;
    for(i64 i=2;i<=sqr;i++)if(small_sieve[i])small_primes.push_back((int)i);
    printf("  Small primes: %d (up to %lld)\n",(int)small_primes.size(),(long long)sqr);

    // Sample points for M₂ (logarithmically spaced)
    struct Sample{double X; double s2r, s2d; i64 pi_x;};
    vector<Sample> samples;
    // We'll sample at ~1000 points
    vector<double> sample_targets;
    for(int i=0;i<1000;i++){
        double e=log10(500.0)+(log10((double)MAX_P)-log10(500.0))*i/999.0;
        sample_targets.push_back(pow(10.0,e));
    }
    sort(sample_targets.begin(),sample_targets.end());
    int next_sample=0;

    // Accumulators
    double S2=0; // raw Σ a_p/√p
    i64 total_primes=0, split_primes=0;
    int corn_ok=0, corn_fail=0;

    // Process small primes first
    for(int p:small_primes){
        int ap=compute_ap_fast(p);
        double v=ap/sqrt((double)p);
        S2+=v;
        total_primes++;
        if(p%3==1)split_primes++;
        while(next_sample<(int)sample_targets.size()&&(double)p>=sample_targets[next_sample]){
            samples.push_back({(double)p,S2,0,total_primes});
            next_sample++;
        }
    }
    auto T1=chrono::high_resolution_clock::now();
    printf("  Small primes done: %lld primes, S2=%.2f (%.1fs)\n",
           total_primes,S2,chrono::duration<double>(T1-T0).count());

    // Segmented sieve for large primes
    const i64 SEG=1<<20; // 1M segment
    vector<bool> seg(SEG);
    i64 processed_segs=0;

    for(i64 lo=sqr+1;lo<=MAX_P;lo+=SEG){
        i64 hi=min(lo+SEG-1,MAX_P);
        i64 len=hi-lo+1;
        fill(seg.begin(),seg.begin()+len,true);
        for(int sp:small_primes){
            i64 start=((lo+sp-1)/sp)*sp;
            if(start==(i64)sp)start+=sp;
            for(i64 j=start;j<=hi;j+=sp)seg[j-lo]=false;
        }
        for(i64 i=0;i<len;i++){
            if(!seg[i])continue;
            i64 p=lo+i;
            int ap=compute_ap_fast(p);
            double v=ap/sqrt((double)p);
            S2+=v;
            total_primes++;
            if(p%3==1)split_primes++;
            while(next_sample<(int)sample_targets.size()&&(double)p>=sample_targets[next_sample]){
                samples.push_back({(double)p,S2,0,total_primes});
                next_sample++;
            }
        }
        processed_segs++;
        if(processed_segs%100==0){
            auto tn=chrono::high_resolution_clock::now();
            double pct=100.0*(double)hi/MAX_P;
            fprintf(stderr,"  %.1f%% (%lld primes, %.0fs)\n",pct,total_primes,
                    chrono::duration<double>(tn-T0).count());
        }
    }

    auto T2=chrono::high_resolution_clock::now();
    printf("\n  Total: %lld primes (%lld split), S2=%.2f\n",total_primes,split_primes,S2);
    printf("  Tempo a_p: %.1fs\n",chrono::duration<double>(T2-T0).count());

    // Compute drift and detrend
    double mu=S2/total_primes;
    printf("  Drift μ = %.8f per primo\n",mu);
    printf("  Drift total: μ×π = %.1f, noise esperado: √π = %.1f\n\n",
           mu*total_primes,sqrt((double)total_primes));

    // Detrend samples using EXACT prime count
    for(int i=0;i<(int)samples.size();i++){
        samples[i].s2d=samples[i].s2r - mu*(double)samples[i].pi_x;
    }

    // Remove duplicate X values
    vector<Sample> unique_samples;
    for(int i=0;i<(int)samples.size();i++){
        if(i>0&&samples[i].X==samples[i-1].X)continue;
        unique_samples.push_back(samples[i]);
    }
    samples=unique_samples;
    printf("  %d amostras unicas em [%.0f, %.0f]\n\n",(int)samples.size(),
           samples.front().X,samples.back().X);

    // M₂ analysis
    struct Win{double lo,hi;const char*nm;};
    Win wins[]={{5e2,5e3,"[500,5K]"},{5e3,5e4,"[5K,50K]"},{5e4,5e5,"[50K,500K]"},
                {5e5,5e6,"[500K,5M]"},{5e6,5e7,"[5M,50M]"},{5e7,5e8,"[50M,500M]"},
                {5e8,1e9,"[500M,1G]"}};
    int NW=7;

    double alphas[]={-0.10,0.00,0.10,0.20,0.30,0.40,0.50};
    int NA=7;

    printf("── M₂ RAW (Σ a_p/√p) ──\n");
    printf("  %-12s","Janela");for(int i=0;i<NA;i++)printf(" α=%+.2f",alphas[i]);printf("  n\n");
    for(int wi=0;wi<NW;wi++){
        double M[7]={};int c=0;
        for(auto&s:samples){if(s.X<wins[wi].lo||s.X>wins[wi].hi)continue;
            for(int i=0;i<NA;i++)M[i]+=s.s2r*s.s2r/pow(s.X,2*alphas[i]);c++;}
        printf("  %-12s",wins[wi].nm);
        for(int i=0;i<NA;i++){if(c>0)M[i]/=c;printf(" %7.1f",M[i]);}
        printf(" %3d\n",c);
    }

    printf("\n── M₂ DETRENDED ──\n");
    printf("  %-12s","Janela");for(int i=0;i<NA;i++)printf(" α=%+.2f",alphas[i]);printf("  n\n");
    for(int wi=0;wi<NW;wi++){
        double M[7]={};int c=0;
        for(auto&s:samples){if(s.X<wins[wi].lo||s.X>wins[wi].hi)continue;
            for(int i=0;i<NA;i++)M[i]+=s.s2d*s.s2d/pow(s.X,2*alphas[i]);c++;}
        printf("  %-12s",wins[wi].nm);
        for(int i=0;i<NA;i++){if(c>0)M[i]/=c;printf(" %7.1f",M[i]);}
        printf(" %3d\n",c);
    }

    // θ_eff global
    auto find_best=[&](bool det)->pair<double,double>{
        double ba=0,bc=1e30;
        for(int t=0;t<3000;t++){
            double a=-0.2+0.8*t/2999.0;
            double mv[7]={};int cc[7]={};
            for(auto&s:samples){
                double v=det?s.s2d*s.s2d:s.s2r*s.s2r;
                v/=pow(s.X,2*a);
                for(int w=0;w<NW;w++)if(s.X>=wins[w].lo&&s.X<=wins[w].hi){mv[w]+=v;cc[w]++;}
            }
            double m=0;int vv=0;
            for(int w=0;w<NW;w++)if(cc[w]>0){mv[w]/=cc[w];m+=mv[w];vv++;}
            if(vv<4)continue;m/=vv;
            double d=0;for(int w=0;w<NW;w++)if(cc[w]>0)d+=(mv[w]-m)*(mv[w]-m);
            d=sqrt(d/vv)/(m+1e-30);
            if(d<bc){bc=d;ba=a;}
        }
        return{ba,bc};
    };

    auto[ar,cr]=find_best(false);
    auto[ad,cd]=find_best(true);

    printf("\n── θ_eff GLOBAL ──\n\n");
    printf("  RAW:       α=%.4f → θ_EC=%.4f (CV=%.4f)\n",ar,ar+0.5,cr);
    printf("  DETRENDED: α=%.4f → θ_EC=%.4f (CV=%.4f)\n\n",ad,ad+0.5,cd);

    printf("╔═══════════════════════════════════════════════════════════════╗\n");
    printf("║  θ_Riemann  (ψ-x, ζ(s)):       0.503 ± 0.019               ║\n");
    printf("║  θ_EC(raw)  (Σ a_p/√p):         %.3f ± %.3f               ║\n",ar+0.5,cr);
    printf("║  θ_EC(det)  (detrended):        %.3f ± %.3f               ║\n",ad+0.5,cd);
    printf("║  Escala: %lld primos até 10⁹                              ║\n",total_primes);
    if(fabs(ad+0.5-0.5)<0.1)
        printf("║  ✅ UNIVERSALIDADE GRH: θ_EC ≈ 0.5                        ║\n");
    else if(ad+0.5<ar+0.5-0.05)
        printf("║  ⬇️ Detrending melhorou: %.3f → %.3f                      ║\n",ar+0.5,ad+0.5);
    printf("╚═══════════════════════════════════════════════════════════════╝\n");

    printf("\nTempo total: %.1fs\n",chrono::duration<double>(chrono::high_resolution_clock::now()-T0).count());
    return 0;
}

## legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_detrended.cpp

// m2_ec_detrended.cpp — M₂ para L(E,s) COM detrending + escala 10M
//
// CORREÇÃO TEÓRICA:
// Para L(E,s) de peso 2, a linha crítica é Re(s)=1.
// Na normalização analítica (a_p/√p), é Re(s)=1/2.
// Sob GRH: Σ a_p/√p = O(√X · log X).
// O drift empírico μ = ⟨a_p/√p⟩ acumula como μ·π(X) ~ μ·X/ln X.
// Para X=2M: drift ~ 500, noise ~ √(74K) ~ 270. Drift domina!
// SOLUÇÃO: Subtrair drift → S2_det = Σ(a_p/√p - μ)
//
// g++ -O3 -march=native -std=c++17 -o m2det m2_ec_detrended.cpp -lm
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
#include <chrono>
using namespace std;
const long long D = 7;

long long mulmod(long long a, long long b, long long m) { return (__int128)a * b % m; }
long long powmod(long long b, long long e, long long m) {
    long long r=1; b%=m; if(b<0)b+=m;
    while(e>0){if(e&1)r=mulmod(r,b,m);b=mulmod(b,b,m);e>>=1;} return r;
}
long long modinv(long long a, long long m) { return powmod(a, m-2, m); }

bool eisenstein(int p, int &s, int &t) {
    for(int ss=0;(long long)ss*ss<=p;ss++){
        long long disc=4LL*p-3LL*ss*ss; if(disc<0)break;
        int sd=(int)round(sqrt((double)disc));
        if((long long)sd*sd==disc&&(-ss+sd)%2==0){
            t=(-ss+sd)/2;
            if(t>=ss&&(long long)ss*ss+(long long)ss*t+(long long)t*t==p){s=ss;return true;}
        }
    } return false;
}

long long sqrt_mod(long long n, long long p) {
    n=((n%p)+p)%p; if(n==0)return 0;
    if(powmod(n,(p-1)/2,p)!=1)return -1;
    if(p%4==3)return powmod(n,(p+1)/4,p);
    long long q=p-1,ss=0; while(q%2==0){q/=2;ss++;}
    long long z=2; while(powmod(z,(p-1)/2,p)!=p-1)z++;
    long long M=ss,c=powmod(z,q,p),t=powmod(n,q,p),R=powmod(n,(q+1)/2,p);
    while(true){if(t==1)return R;long long i=1;long long tmp=mulmod(t,t,p);
    while(tmp!=1){tmp=mulmod(tmp,tmp,p);i++;}long long b=c;
    for(long long j=0;j<M-i-1;j++)b=mulmod(b,b,p);M=i;c=mulmod(b,b,p);t=mulmod(t,c,p);R=mulmod(R,b,p);}
}

struct Pt{long long x,y;bool inf;};
Pt INF_P={0,0,true};
Pt padd(Pt P,Pt Q,long long p){
    if(P.inf)return Q;if(Q.inf)return P;long long lam,num,den;
    if(P.x==Q.x){if(P.y==Q.y){if(P.y==0)return INF_P;num=mulmod(3,mulmod(P.x,P.x,p),p);den=mulmod(2,P.y,p);}
    else return INF_P;}else{num=((Q.y-P.y)%p+p)%p;den=((Q.x-P.x)%p+p)%p;}
    lam=mulmod(num,modinv(den,p),p);
    long long rx=((mulmod(lam,lam,p)-P.x-Q.x)%p+p)%p,ry=((mulmod(lam,(P.x-rx+p)%p,p)-P.y)%p+p)%p;
    return{rx,ry,false};
}
Pt smul(long long k,Pt P,long long p){
    if(k==0||P.inf)return INF_P;if(k<0){P.y=(p-P.y)%p;k=-k;}
    Pt r=INF_P,t=P;while(k>0){if(k&1)r=padd(r,t,p);t=padd(t,t,p);k>>=1;}return r;
}

// OTIMIZADO: find_point com poucos testes (prob 1/2 por tentativa)
Pt find_point(long long DD, long long p) {
    for(long long x=1;x<p&&x<1000;x++){
        long long rhs=((mulmod(mulmod(x,x,p),x,p)+DD)%p+p)%p;
        if(rhs==0)continue;
        if(powmod(rhs,(p-1)/2,p)==1){
            long long y=sqrt_mod(rhs,p);
            if(y>=0&&mulmod(y,y,p)==rhs)return{x,y,false};
        }
    }
    return INF_P;
}

int compute_ap(int p) {
    if(p==2||p==3)return 0; if(p%3==2)return 0; if((27LL*D*D)%p==0)return 0;
    int s,t; if(!eisenstein(p,s,t))return 0;
    int c[6]={2*s+t,-(2*s+t),s+2*t,-(s+2*t),t-s,-(t-s)};
    int u[6];int nc=0;
    for(int i=0;i<6;i++){bool d=false;for(int j=0;j<nc;j++)if(u[j]==c[i]){d=true;break;}if(!d&&c[i]!=0)u[nc++]=c[i];}
    Pt P=find_point(D,p); if(P.inf)return 0;
    int res[6];int nr=0;
    for(int i=0;i<nc;i++){long long N=(long long)p+1-u[i];Pt Q=smul(N,P,p);if(Q.inf)res[nr++]=u[i];}
    if(nr>=1)return res[0]; return 0;
}

int main(){
    auto T0=chrono::high_resolution_clock::now();
    printf("╔══════════════════════════════════════════════════════════════════╗\n");
    printf("║  M₂ DETRENDED para L(E,s): θ_EC com subtração de drift        ║\n");
    printf("║  y² = x³ + 7 (secp256k1)  |  Escala: 10M primos               ║\n");
    printf("╚══════════════════════════════════════════════════════════════════╝\n\n");

    const int MAX_P = 10000000;  // 10M
    printf("── Fase 0: Crivo + a_p (V9) até %dM ──\n\n", MAX_P/1000000);

    vector<bool> is_p(MAX_P+1,true); is_p[0]=is_p[1]=false;
    for(int i=2;(long long)i*i<=MAX_P;i++)if(is_p[i])for(int j=i*i;j<=MAX_P;j+=i)is_p[j]=false;
    vector<int> primes; for(int i=2;i<=MAX_P;i++)if(is_p[i])primes.push_back(i);
    printf("  Primos: %d\n",(int)primes.size());

    vector<int> ap(primes.size());
    int ns=0,ni=0;
    for(int i=0;i<(int)primes.size();i++){
        ap[i]=compute_ap(primes[i]);
        if(primes[i]%3==1)ns++;else ni++;
        if((i+1)%100000==0){
            auto tn=chrono::high_resolution_clock::now();
            fprintf(stderr,"  %d/%d (%.0fs)\n",i+1,(int)primes.size(),
                    chrono::duration<double>(tn-T0).count());
        }
    }
    printf("  Split: %d, Inert: %d\n\n",ns,ni);

    // ── Fase 1: Acumular S2 = Σ a_p/√p e calcular drift ──
    printf("── Fase 1: Acumular e calcular drift ──\n\n");
    vector<double> S2(primes.size());
    S2[0] = ap[0]/sqrt((double)primes[0]);
    double sum_apsp = S2[0];
    int count_nonzero = (ap[0]!=0)?1:0;
    for(int i=1;i<(int)primes.size();i++){
        double v = ap[i]/sqrt((double)primes[i]);
        S2[i]=S2[i-1]+v;
        sum_apsp += v;
        if(ap[i]!=0) count_nonzero++;
    }
    double mu_total = sum_apsp / primes.size();  // drift per primo
    double mu_split = sum_apsp / count_nonzero;  // drift per split primo
    printf("  S2(final) = %.2f\n", S2.back());
    printf("  μ_total = %.6f (por primo)\n", mu_total);
    printf("  μ_split = %.6f (por split primo)\n", mu_split);
    printf("  Drift em X=10M: μ × π(X) = %.1f\n", mu_total * primes.size());
    printf("  Noise esperado: √π(X) = %.1f\n\n", sqrt((double)primes.size()));

    // S2 detrended: subtrair μ × (indice+1)
    vector<double> S2d(primes.size());
    S2d[0] = ap[0]/sqrt((double)primes[0]) - mu_total;
    for(int i=1;i<(int)primes.size();i++)
        S2d[i] = S2d[i-1] + ap[i]/sqrt((double)primes[i]) - mu_total;

    // Amostrar 800 pontos
    struct Sample{double X; double s2, s2d;};
    vector<Sample> samples;
    int pidx=-1;
    for(int si=0;si<800;si++){
        double exp_v = log10(500.0) + (log10((double)MAX_P)-log10(500.0))*si/799.0;
        double tgt = pow(10.0, exp_v);
        auto it = lower_bound(primes.begin(),primes.end(),(int)tgt);
        if(it==primes.end())it--;
        int idx=(int)(it-primes.begin());
        if(idx==pidx)continue; pidx=idx;
        samples.push_back({(double)primes[idx], S2[idx], S2d[idx]});
    }
    printf("  %d amostras em [%.0f, %.0f]\n\n",(int)samples.size(),samples.front().X,samples.back().X);

    // ── Fase 2: M₂ para S2 raw vs detrended ──
    struct Win{double lo,hi;const char*nm;};
    Win wins[]={{5e2,5e3,"[500,5K]"},{5e3,5e4,"[5K,50K]"},{5e4,5e5,"[50K,500K]"},
                {5e5,5e6,"[500K,5M]"},{5e6,1e7,"[5M,10M]"}};
    int NW=5;

    printf("── Fase 2: M₂ COMPARADO: raw vs detrended ──\n\n");

    // Raw S2
    double alphas[]={-0.10, 0.00, 0.10, 0.20, 0.30, 0.40};
    int NA=6;
    printf("  S2 RAW (Σ a_p/√p):\n");
    printf("  %-12s","Janela");for(int i=0;i<NA;i++)printf(" α=%+.2f ",alphas[i]);printf("  n\n");
    for(int wi=0;wi<NW;wi++){
        double M[6]={};int c=0;
        for(auto&s:samples){if(s.X<wins[wi].lo||s.X>wins[wi].hi)continue;
            for(int i=0;i<NA;i++)M[i]+=s.s2*s.s2/pow(s.X,2*alphas[i]);c++;}
        printf("  %-12s",wins[wi].nm);
        for(int i=0;i<NA;i++){if(c>0)M[i]/=c;printf(" %7.2f ",M[i]);}
        printf(" %3d\n",c);
    }

    // Detrended S2
    printf("\n  S2 DETRENDED (Σ a_p/√p - μ):\n");
    printf("  %-12s","Janela");for(int i=0;i<NA;i++)printf(" α=%+.2f ",alphas[i]);printf("  n\n");
    for(int wi=0;wi<NW;wi++){
        double M[6]={};int c=0;
        for(auto&s:samples){if(s.X<wins[wi].lo||s.X>wins[wi].hi)continue;
            for(int i=0;i<NA;i++)M[i]+=s.s2d*s.s2d/pow(s.X,2*alphas[i]);c++;}
        printf("  %-12s",wins[wi].nm);
        for(int i=0;i<NA;i++){if(c>0)M[i]/=c;printf(" %7.2f ",M[i]);}
        printf(" %3d\n",c);
    }

    // ── Fase 3: θ_eff global ──
    printf("\n── Fase 3: θ_eff GLOBAL ──\n\n");

    auto find_theta = [&](bool detrended) -> pair<double,double> {
        double best_a=0,best_cv=1e30;
        for(int ti=0;ti<3000;ti++){
            double alpha=-0.2+0.8*ti/2999.0;
            double mv[5]={};int cc[5]={};
            for(auto&s:samples){
                double val = detrended ? s.s2d*s.s2d : s.s2*s.s2;
                val /= pow(s.X,2*alpha);
                for(int wi=0;wi<NW;wi++)
                    if(s.X>=wins[wi].lo&&s.X<=wins[wi].hi){mv[wi]+=val;cc[wi]++;}
            }
            double mean=0;int v=0;
            for(int wi=0;wi<NW;wi++)if(cc[wi]>0){mv[wi]/=cc[wi];mean+=mv[wi];v++;}
            if(v<3)continue;mean/=v;
            double dev=0;
            for(int wi=0;wi<NW;wi++)if(cc[wi]>0)dev+=(mv[wi]-mean)*(mv[wi]-mean);
            dev=sqrt(dev/v)/(mean+1e-30);
            if(dev<best_cv){best_cv=dev;best_a=alpha;}
        }
        return{best_a,best_cv};
    };

    auto [a_raw, cv_raw] = find_theta(false);
    auto [a_det, cv_det] = find_theta(true);
    double t_raw = a_raw + 0.5;  // θ = α + 1/2 (analytic normalization)
    double t_det = a_det + 0.5;

    printf("  RAW:       α = %.4f → θ_EC = %.4f  (CV=%.4f)\n", a_raw, t_raw, cv_raw);
    printf("  DETRENDED: α = %.4f → θ_EC = %.4f  (CV=%.4f)\n\n", a_det, t_det, cv_det);

    // ── Fase 4: Diagnóstico S2d/X^α ──
    printf("── Fase 4: S2_det(X)/X^α para α=%.2f ──\n\n", a_det);
    printf("| X          | S2_raw   | S2_det   | S2d/X^%.2f | S2r/X^%.2f |\n", a_det, a_raw);
    printf("|------------|----------|----------|-----------|----------|\n");
    double px=0;
    for(auto&s:samples){
        if(s.X<px*3.0&&s.X>2000)continue;
        printf("| %10.0f | %8.2f | %8.2f | %9.4f | %8.4f |\n",
               s.X, s.s2, s.s2d, s.s2d/pow(s.X,a_det), s.s2/pow(s.X,a_raw));
        px=s.X;
    }

    // ── Conclusão ──
    printf("\n╔══════════════════════════════════════════════════════════════════╗\n");
    printf("║                    RESULTADO FINAL                              ║\n");
    printf("╠══════════════════════════════════════════════════════════════════╣\n");
    printf("║                                                                 ║\n");
    printf("║  θ_Riemann    (ψ-x, ζ(s)):          0.503 ± 0.019              ║\n");
    printf("║  θ_EC(raw)    (Σ a_p/√p):            %.3f ± %.3f              ║\n", t_raw, cv_raw);
    printf("║  θ_EC(detr.)  (Σ a_p/√p - μ):       %.3f ± %.3f              ║\n", t_det, cv_det);
    printf("║                                                                 ║\n");
    if(fabs(t_det - 0.5) < 0.15){
        printf("║  ✅ CONSISTENTE COM GRH: θ_EC(detrended) ≈ 0.5               ║\n");
        printf("║     UNIVERSALIDADE: zeros de L(E,s) e ζ(s) governam          ║\n");
        printf("║     o erro com o MESMO expoente θ ≈ 1/2.                     ║\n");
    } else if(t_det < t_raw - 0.05){
        printf("║  ⬇️  Detrending REDUZIU θ: %.3f → %.3f                      ║\n", t_raw, t_det);
        printf("║     Drift secular parcialmente removido.                     ║\n");
        printf("║     Escala pode ainda ser insuficiente para convergir a 0.5. ║\n");
    } else {
        printf("║  ⚠️  Detrending insuficiente. Requer escala > 10⁸.           ║\n");
    }
    printf("║                                                                 ║\n");
    printf("╚══════════════════════════════════════════════════════════════════╝\n");

    auto T1=chrono::high_resolution_clock::now();
    printf("\nTempo total: %.1f s\n",chrono::duration<double>(T1-T0).count());
    return 0;
}

## research/tarefas/T-061/outbox/resultado.md

---
id: T-061/outbox/resultado
tipo_documento: operacao.resultado
estado_documental: final
autoria: Guilherme Farias Lima
tarefa_id: T-061
papel: agente-cientifico
ator: agente-1
criado_em: 2026-08-20
---

# T-061 — resultado

## 0. Saída, em uma linha

**Estado de execução: `passou`. A tarefa MORRE por DUAS das quatro cláusulas do critério de
morte — a segunda e a terceira.** `hecke_ap.js` declara `const LIMIT = 5000n` (`L57`), e
`5 000` está cinco ordens de magnitude abaixo de `9,49e7`; e nenhum dos três `.cpp` que
produzem os números da tabela de `C-012` implementa `4p = L² + 27M²`, a fórmula que o
documento base atribui a `hecke_ap.js`.

**A primeira cláusula NÃO dispara, e a quarta também não.** `hecke_ap.js` multiplica sim dois
resíduos `< p` — em quatro lugares —, mas em **BigInt**, que é exato e não tem teto. Os dois
arquivos existem e conferem por `sha256`.

Rigor alcançado: **R1** — leitura estática de tipo sobre fonte congelada, mais uma execução
diferencial de **uma** função recortada do fonte congelado contra referência exata. Nenhum
claim é promovido, retratado ou enfraquecido. `C-012` sai desta tarefa exatamente como entrou:
**retratado por `R-09`**.

## 1. Hipótese pré-registrada

- **Hipótese:** se `hecke_ap.js` é JavaScript e todo número em JS é IEEE-754 de 53 bits, então
  ele reduz produtos de dois resíduos `< p` em ponto flutuante, e para `p > 94 906 265` o
  produto excede `2^53` e a redução modular erra em silêncio — que é o tipo que `T-056`
  procurou nos `.cpp` e não achou.
- **Predição:** ao ler o tipo da multiplicação no fonte congelado, espera-se encontrar `Number`
  no caminho modular (hipótese viva) ou aritmética exata (hipótese morta).
- **Critério de morte** (transcrito verbatim de `bundle/tarefa.md`, campo `criterio_de_morte`,
  e conferido contra `bundle/arquivos/research/tarefas/T-056/outbox/propostas.md:27`): morre se
  `hecke_ap.js` não multiplicar dois resíduos `< p`; **ou** se ele só rodar abaixo de `9,49e7`;
  **ou** se nenhum número da tabela de `C-012` depender dele; morre também se os dois arquivos
  não existirem mais no repositório.
- **Rigor pretendido:** R1.

## 2. Aceite do bundle, e o instrumento

Conferi os `sha256` dos seis arquivos-fonte contra `bundle/prova-contexto.md` antes de
interpretar qualquer coisa. Rodado com `node research/tarefas/T-061/outbox/codigo/medicao.js`,
saída integral em `outbox/tabelas/saida_medicao.txt`:

```
=== VERIFICACAO 1: fonte congelada confere com prova-contexto.md ===
  hecke_ap.js            sha256=6ece5c5fdbe02062... bytes=8626 OK
  m2_ec_detrended.cpp    sha256=f2c17abe7cdf0489... bytes=12713 OK
  formula_4p.js          sha256=db7164bebba8b572... bytes=3814 OK
  gerador_ap.js          sha256=45cc46901460794c... bytes=3346 OK
  m2_ec_fast.cpp         sha256=4a367ad3ab25bb4b... bytes=13159 OK
  m2_ec_psiE.cpp         sha256=b8b6ea9a7fea1113... bytes=13023 OK
  resultado: OK — os 6 arquivos existem e conferem
```

**Isto já resolve a quarta cláusula: os dois alvos existem, e são os bytes que o bundle
declara. A quarta cláusula não dispara.**

O instrumento é `outbox/codigo/medicao.js`. Ele **não executa** nenhum dos seis arquivos: lê o
texto, remove comentários, resolve o tipo de cada identificador **por escopo** e imprime cada
linha com multiplicação **verbatim**, ao lado do rótulo. A única execução em toda a medição
está em §4, e é de uma função recortada do próprio fonte congelado — não transcrita à mão.

### 2.1 Por que a resolução por escopo não é detalhe de implementação

A primeira versão do instrumento classificava por linha, e errava exatamente onde a resposta
mora: `hecke_ap.js` usa o nome `L` para um `Number` dentro de `decompor4p` (`L47`,
`Math.round`) e para um `BigInt` no laço principal (`L80`, `BigInt(dec.L)`). Um classificador
cego a escopo lê `L * L === rem` (`L48`) como BigInt e conclui o oposto do que o código faz.
Registro porque o rótulo errado teria sobrevivido à revisão — a linha citada seria a certa.

O instrumento imprime as ligações por escopo justamente para que o rótulo seja conferível:

```
    fn decompor4p (L42-L55): BigInt={-} Number/Math={L,M,p4}
```

Onde a heurística não decide, ela escreve `INDEF`/`MISTO?` em vez de chutar. Sobraram quatro
linhas assim, todas por operarem sobre **parâmetros** — que o instrumento deliberadamente não
herda do global de mesmo nome. Resolvo as quatro à mão, pelo sítio de chamada, em §3.3.

### 2.2 Verificação contra tabela conhecida (papel §3)

```
=== VERIFICACAO 2: teto IEEE-754 de 53 bits (valor tabelado 94906265) ===
  floor(sqrt(2^53)) esperado=94906265 obtido=94906265 OK
  p <= teto  p=94906265: 0/820 pares (a,b) proximos de p com a*b inexato em double
  p  > teto  p=94906297: 185/820 pares (a,b) proximos de p com a*b inexato em double
      exemplo: 94906295 * 94906295 double=9007204830627024 exato=9007204830627025

=== VERIFICACAO 3: tabela conhecida de pi(x) (papel agente-cientifico §3) ===
  pi(10^6) esperado=78498 obtido=78498 OK
```

Cada número, e a quantidade exata que ele é:

| número | quantidade | fonte |
|---|---|---|
| `94 906 265` | `floor(sqrt(2^53))`, o maior `p` com `p² < 2^53` — é um **valor**, não contagem de primos | `medicao.js`, `groundTruth()`; bate com `T-056` §4 e `T-043` §2.4 |
| `0/820` e `185/820` | **contagens** de pares `(a,b)` com `p-40 < b ≤ a < p` cujo produto difere entre `double` e exato; o denominador é o total de pares varridos, `820 = 40·41/2` | `medicao.js`, `groundTruth()` |
| `78 498` | `π(10^6)`, **contagem** absoluta — valor tabelado, reproduzido pelo crivo do instrumento | `medicao.js`, `crivo(1000000)` |

`0/820` × `185/820` é o par que dá lastro ao teto: abaixo dele nenhum produto erra, acima dele
erram os que caem fora da grade representável. **Não é estatística e não pede modelo nulo** —
é propriedade determinística e exaustiva da grade IEEE-754 sobre um intervalo fechado, sem
amostragem e sem componente aleatória. Digo isto explicitamente porque `bundle/instrucoes.md`
manda parar e registrar oportunidade se eu produzir número novo sem nulo, e a única leitura
honesta é distinguir "verificação determinística" de "estatística candidata", em vez de deixar
a distinção implícita.

## 3. A medição central — tipo da multiplicação, por arquivo

### 3.1 `hecke_ap.js` — ALVO 1

Quatro lugares multiplicam **dois resíduos `< p`**, e os quatro são BigInt:

| linha | verbatim | por que é "dois resíduos `< p`" |
|---|---|---|
| `L29` | `while (e > 0n) { if (e & 1n) r = (r * b) % m; b = (b * b) % m; e >>= 1n; }` | `powerMod`; `b` é reduzido em `L28` (`b = ((b % m) + m) % m`) e `r` é sempre `% m` |
| `L36` | `let y2 = (x * x * x + D) % p;` | `calcularAp`; `x` percorre `0n..p-1n` (`L35`) |
| `L113` | `let ratio = (L9Mm * modInv(L9Mp, p)) % p;` | ambos os fatores saem de `% p` (`L109-L110`) |
| `L205` | `let ratio = (num * modInv(den, p)) % p;` | ambos os fatores saem de `% p` (`L202-L203`) |

**Logo a primeira cláusula não dispara: ele multiplica dois resíduos `< p`.** Mas a hipótese
que motivou a tarefa morre mesmo assim, e por dentro: o tipo é `BigInt`, que é inteiro de
precisão arbitrária. **O parêntese do critério de morte antecipava a saída errada.** Ele previa
que a fórmula pudesse ser resolvida "só por soma, comparação e raiz verificada por igualdade
inteira" — e é exatamente isso que `decompor4p` faz (§4) —, mas supunha que, se houvesse
multiplicação de resíduos, ela seria em ponto flutuante. Há multiplicação, e não é.

Escala declarada: `L57`, `const LIMIT = 5000n`. **É `const` e não é lido de `argv`** — o
programa congelado não roda acima de `5 000` sem edição de fonte. **A segunda cláusula
dispara.**

### 3.2 `m2_ec_detrended.cpp` — ALVO 2

```
    L  21 [I128  ] long long mulmod(long long a, long long b, long long m) { return (__int128)a * b % m; }
```

Toda multiplicação de dois resíduos passa por `mulmod` ou por `powmod` (`L22-L25`), que chama
`mulmod`: `modinv` (`L26`), `sqrt_mod` (`L41-L48`), `padd` (`L55-L58`), `find_point` (`L69`,
`L71`, `L73`). `smul` (`L61-L64`) não multiplica resíduo diretamente — delega a `padd`, e
chega a `mulmod` por ela. **`__int128` é exato: o teto de `9,49e7` não se aplica**, e o
resultado é o mesmo que `T-056` §3 mediu para os outros três programas.

As `7` linhas `INT` são inteiro de 64 bits sobre quantidades `O(p)` ou `O(√p)` — `eisenstein`
(`L29`, `L30`, `L32`, `L34`) trabalha com `ss, t ≈ √p`. As `10` linhas `FLOAT` são acumulador e
ajuste (`S2`, `S2d`, momentos `M₂`, busca de `α`), a mesma coluna (b) da tabela de `T-056` §3 —
nenhuma delas multiplica dois resíduos.

Escala declarada: `L98`, `const int MAX_P = 10000000;` — `10^7`, também abaixo de `9,49e7`.

### 3.3 As quatro linhas que o instrumento deixou `INDEF`/`MISTO?`

Resolvo pelo sítio de chamada, porque parâmetro não tem tipo declarado em JS:

| arquivo | linha | resolução | por quê |
|---|---|---|---|
| `hecke_ap.js` | `L233` | `Number` | `acertos2`/`total2` são contadores; é formatação de saída, não aritmética sobre resíduo |
| `formula_4p.js` | `L52` (`zmul`) | `Number` | sítio de chamada `L105`, `zmul(W[kD], [Ja, Jb])`: `W` é `const W = [[1,0],[0,1],[-1,-1]]` (`L48`) e `Ja`/`Jb` são contadores `Number` (`L80`) |
| `formula_4p.js` | `L107` | `Number` | `prod` vem de `zmul`, resolvido acima |
| `gerador_ap.js` | `L55` (`powerMod`) | `BigInt` | sítio de chamada `L39`, `powerMod(rhs, (p - 1n) / 2n, p)`: os três argumentos são BigInt |

Nenhuma das quatro muda decisão de cláusula. Registro por completude, e porque deixar `INDEF`
sem resolver seria entregar rótulo em vez de medição.

### 3.4 Os dois vizinhos, que o bundle plantou como contraste

O bundle pediu (`instrucoes.md`, "o que foi congelado") que "quem multiplica dois resíduos
`< p`" fosse respondido contra os vizinhos, e não só contra o arquivo nomeado. Respondo:

- **`formula_4p.js`** multiplica dois resíduos `< p` em BigInt (`L24`, `L37`, `L76`). Seu único
  caminho `Number` é `L96`, `let norm = Ja*Ja - Ja*Jb + Jb*Jb;` — e `Ja`, `Jb` são componentes
  da soma de Jacobi, de módulo `≈ √p`, cujo produto é `≈ p` e **não** `p²`. Escala: `L56`,
  `const LIMIT = 5000n`;
- **`gerador_ap.js`** multiplica dois resíduos `< p` em BigInt (`L31`, `L54`, `L55`, `L70`).
  Seu único `Number` é `L81`, `let hasseLimit = 2 * Math.sqrt(Number(p));`, um limite comparado
  por desigualdade. Escala: `L62`, `const LIMIT = 1000n`. Roda sobre **outra curva** —
  `A = -1n`, `B = 1n`, `y² = x³ - x + 1` (`L11-L12`), sem CM — e não é candidato a produtor de
  `C-012`, que é `y² = x³ + 7`.

**Nenhum dos quatro arquivos JavaScript deste diretório multiplica dois resíduos `< p` em ponto
flutuante.** O tipo que `T-056` procurava não está em nenhum deles.

## 4. O único caminho em `double` de `hecke_ap.js`, e por que o teto dele não é `9,49e7`

`decompor4p` (`L42-L55`) é a implementação de `4p = L² + 27M²`, e é o único bloco do arquivo
inteiramente em `Number`. O instrumento **recortou a função do fonte congelado e a instanciou**
— sem transcrição — e a comparou com uma referência exata em BigInt:

```
=== VERIFICACAO 4: o caminho em double de hecke_ap.js, contra referencia exata ===
  recortado do fonte congelado, L42-L55:
    L  43|     let p4 = Number(4n * p);
    L  45|         let rem = p4 - 27 * M * M;
    L  47|         let L = Math.round(Math.sqrt(rem));
    L  48|         if (L * L === rem) {

  maior produto do caminho: L*L e 27*M*M, ambos <= 4p (pois L^2 + 27M^2 = 4p)
  logo o teto de exatidao NAO e floor(sqrt(2^53))=94906265, e sim 2^53/4 = 2^51 = 2251799813685248

  p             p vs 9,49e7  L,M (double)        L,M (exato)         confere  L^2+27M^2==4p
  4999          abaixo       139,5               139,5               OK       OK
  94906249      abaixo       -1943,3731          -1943,3731          OK       OK
  99999931      ACIMA        19309,1003          19309,1003          OK       OK
  999999937     ACIMA        -47810,7968         -47810,7968         OK       OK
```

**Esta é a medição que fecha a lacuna de `T-056` §6.1, e ela vai além do que o critério de
morte pedia.** O raciocínio que gerou a tarefa era: *JS é 53 bits, logo o risco de `p²` mora
aqui*. Está errado por dois motivos independentes, e cada um bastaria:

1. o caminho modular é BigInt (§3.1) — exato, sem teto;
2. o caminho em `double` **nunca multiplica dois resíduos `< p`**. Os dois produtos são `L·L` e
   `27·M·M`, e a própria identidade `L² + 27M² = 4p` os limita a `4p`. A grandeza é `O(p)`, não
   `O(p²)` — o teto de exatidão é `4p ≤ 2^53`, isto é `p ≤ 2^51 = 2 251 799 813 685 248`, e não
   `p ≤ 94 906 265`. Há **sete ordens de magnitude** entre os dois tetos.

Verificado nos dois lados da fronteira: em `p = 99 999 931` e `p = 999 999 937`, ambos **acima**
de `9,49e7`, o caminho em `double` devolve exatamente o mesmo `(L, M)` que a referência exata, e
`L² + 27M² = 4p` confere nos quatro.

`L48` (`if (L * L === rem)`) é precisamente a "raiz verificada por igualdade inteira" que o
parêntese do critério de morte antecipava — e o parêntese estava certo sobre a forma da
verificação, e errado só sobre a conclusão que tirava dela.

## 5. Terceira cláusula: nenhum número da tabela de `C-012` depende de `hecke_ap.js`

Medido com `grep -nE "27|cornacchia|eisenstein|Motor|V9|L\*L|4\*p|4LL\*p"` sobre os três `.cpp`
congelados. Os três decompõem `p` por outra rota algébrica:

| programa | rota | linha |
|---|---|---|
| `m2_ec_psiE.cpp` | Cornacchia, com `eisenstein_bf` de reserva | `L33`, `L73`, `L105` |
| `m2_ec_fast.cpp` | Cornacchia, com `eisenstein_bf` de reserva | `L17`, `L69`, `L99` |
| `m2_ec_detrended.cpp` | `eisenstein` por força bruta (`s² + st + t² = p`) | `L28`, `L81` |

**Nenhum dos três implementa `4p = L² + 27M²`.** A eles some-se a escala: `hecke_ap.js` roda a
`5 000`, e as linhas da tabela declaram `5.76M` e `50.8M` primos, isto é `10^8` e `10^9`
(`resultados_m2_ec_2026-05-16.md:4`, `:47-48`), que `T-056` §2 casou com `MAX_P` de
`m2_ec_psiE.cpp` e `m2_ec_fast.cpp`.

**A cláusula dispara na leitura mensurável:** nenhum número da tabela pode ter sido *produzido
por* `hecke_ap.js`.

**Ela é indecidível na leitura de proveniência**, e digo isso em vez de escolher a leitura que
fecha melhor. "Depender dele" também pode significar "a fórmula foi validada ali antes de ser
reimplementada" — e isso eu **não posso medir**, pela razão que o próprio bundle declarou: os
bytes congelados são os de hoje, e o baseline versionado é dois meses posterior às corridas de
16/mai/2026 (`instrucoes.md`, seção "Proveniência"; é o que `OP-153` mede). Nada no bundle liga
`hecke_ap.js` a uma corrida, em nenhuma direção.

## 6. Decisão do critério de morte, cláusula por cláusula

| # | cláusula | dispara? | medição |
|---|---|---|---|
| 1 | `hecke_ap.js` não multiplica dois resíduos `< p` | **NÃO** | multiplica em `L29`, `L36`, `L113`, `L205` — em BigInt (§3.1) |
| 2 | ele só roda abaixo de `9,49e7` | **SIM** | `L57`: `const LIMIT = 5000n`, não lido de `argv` (§3.1) |
| 3 | nenhum número da tabela de `C-012` depende dele | **SIM** | nenhum dos três `.cpp` implementa `4p = L² + 27M²` (§5) |
| 4 | os dois arquivos não existem mais | **NÃO** | `sha256` dos dois confere com `prova-contexto.md` (§2) |

**A tarefa morre pelas cláusulas 2 e 3.** Registro que são duas, e não uma, porque escolher uma
delas e omitir a outra seria ajustar o critério ao achado — o mesmo cuidado que `T-056` §4 teve
ao dizer explicitamente qual cláusula *não* disparava.

**Morrer aqui é o resultado bom**, e pela mesma razão que em `T-056`: elimina uma dúvida sobre o
instrumento por leitura de fonte, sem reexecutar nada.

### 6.1 O que isto fecha, e o que não fecha

`T-056` §2 identificou `m2_ec_psiE.cpp` como produtor dos números de `C-012` a `10^8` com
certeza **"alta, não fechada"**, e §6.1 nomeou a razão única da ressalva: dois dos quatro
arquivos técnicos estavam fora do bundle, **e um deles era JavaScript** — o tipo que a hipótese
procurava. Os dois estão agora congelados e medidos, e **nenhum dos dois é ponto flutuante no
caminho modular**.

O que isso faz com o grau de certeza de `T-056` §2 **não é meu para decidir** — é mérito, e
mérito é do `revisor-critico`. Registro só o fato: a lacuna que `T-056` §6.1 declarou como
"a única que impede fechar com certeza total" foi medida, e mediu-se o oposto do que a hipótese
previa.

**O que continua aberto:** `§3.5-B3` (`MED-C108-razao-ate-1e6.md`) segue aberta, exatamente
como `T-056` §5 a deixou. Nada aqui a decide.

## 7. Anomalias — reportadas antes de interpretadas

Cinco, todas propostas como oportunidade em `outbox/propostas.md`, com o comando de
encaminhamento pronto. Resumo do que foi **observado**, sem interpretar:

1. **`hecke_ap.js:216-219` escolhe o candidato comparando com a resposta.** O bloco "TESTE
   SISTEMÁTICO" seleciona entre `v1..v4` testando `Number(v1/2n) === ap_real` — `ap_real` é o
   valor que o bloco deveria prever. *Esperado:* uma taxa de acerto de fórmula. *Observado:*
   `L233` imprime `acertos2/total2` sobre uma seleção que consultou a resposta. *Por que é
   estranho:* o primeiro bloco do mesmo arquivo (`L112-L135`) **não** tem o defeito — decide
   por `ratio === chi3`. *Teste que distingue:* remover `=== ap_real` de `L216-L219` e reexecutar;
   se a taxa cair, a taxa publicada media outra quantidade. **Não reexecutei** — está fora do
   escopo desta tarefa, e é por isso que isto é anomalia registrada e não conclusão;
2. **`m2_ec_detrended.cpp:79-89` repete inteira a anatomia de `OP-152`** — cinco caminhos de
   falha devolvendo `0` num codomínio onde `a_p = 0` é o valor legítimo do primo inerte, sem
   contador na saída. `OP-152` mediu isso em `m2_ec_psiE.cpp` e **alcançou esta ordem por
   `papel_alvo` declarado**: a rota funcionou, e o achado se confirmou no arquivo vizinho;
3. **"Motor V9" nomeia dois algoritmos diferentes.** O documento base (`:68`) o atribui a
   `hecke_ap.js` / `4p = L² + 27M²`; `m2_ec_psiE.cpp:10` o define como "Cornacchia + scalar
   multiplication". Nomes iguais sobre rotas distintas;
4. **`hecke_ap.js:117` tem ramo morto.** `Number.isInteger` sobre resultado de divisão BigInt é
   sempre verdadeiro, porque BigInt trunca; `L119` nunca executa, e o numerador ímpar que `L118`
   diz querer tratar volta truncado em silêncio. `L188-L196`, no mesmo arquivo, testa a paridade
   antes — os dois blocos discordam entre si;
5. **`formula_4p.js` não implementa a fórmula que nomeia.** `grep -nE "4p|4 \* p|4n \* p|27M"`
   sobre ele dá saída vazia: o corpo (`L44-L107`) calcula soma de Jacobi em `Z[ω]`. A
   implementação de `4p = L² + 27M²` está em `hecke_ap.js:42-55`.

**Uma sexta observação, que não virou oportunidade porque é limitação e não defeito:**
`m2_ec_psiE.cpp:135` faz `if (argc > 1) MAX_P = atoll(argv[1]);` — a escala do programa é
**sobrescritível por `argv`**, logo ler `MAX_P` no fonte dá o *padrão*, não a escala da corrida.
Isso não afeta nenhuma cláusula desta tarefa: os dois alvos declaram escala em `const`
(`LIMIT = 5000n`, `MAX_P = 10000000`) e **nenhum dos dois lê `argv`**. Registro porque toca a
leitura de escala que `T-056` §2 fez sobre `m2_ec_psiE.cpp`, e porque omitir seria deixar um
número com fonte mais fraca do que parece.

## 8. Modelo nulo

`bundle/instrucoes.md` dispensa modelo nulo para esta tarefa e condiciona a dispensa: ela cai se
eu produzir "qualquer número novo — uma contagem, uma razão, um ajuste".

**Não produzi estatística candidata.** Os números desta entrega são de três espécies, e nenhuma
delas admite nulo:

- **verificações contra valor tabelado** — `π(10^6) = 78 498`, `floor(sqrt(2^53)) = 94 906 265`,
  os seis `sha256`;
- **verificações determinísticas exaustivas** — `0/820` e `185/820` varrem *todos* os pares de
  um intervalo fechado, sem amostragem; a tabela de §4 compara `double` contra exato em quatro
  primos nomeados;
- **constantes lidas do fonte congelado** — `LIMIT = 5000n`, `MAX_P = 10000000`, e o limite
  derivado `2^51`, que sai da identidade `L² + 27M² = 4p` e não de ajuste a dado.

Nenhum θ, nenhuma correlação, nenhuma razão ajustada, nenhum dado sintético. `OP-118` — nulo
que entra como controle sem que ninguém meça o poder dele — alcança esta ordem por `papel_alvo`
e é a razão de eu dizer isto explicitamente em vez de calar: aqui a resposta não é "o nulo é
fraco", é "não há grandeza estatística a testar".

## 9. Limitações e o que ficou fora do escopo

- **não executei** `hecke_ap.js`, `formula_4p.js` nem `gerador_ap.js` como programas, e **não
  recompilei** nenhum `.cpp`. A única execução foi a de `decompor4p` recortada do fonte
  congelado (§4), e ela está declarada ali;
- **os bytes medidos são os de hoje.** O bundle declara que o baseline versionado é dois meses
  posterior às corridas de `C-012`, e portanto **toda** afirmação de escala desta entrega vale
  "na versão congelada neste bundle" — `hecke_ap.js`, `sha256 6ece5c5f...`; `m2_ec_detrended.cpp`,
  `sha256 f2c17abe...`. Não afirmo nada sobre a versão que produziu a tabela;
- **não medi θ**, não julguei `1.423`, `1.500`, `0.918`, `0.894` nem `1.10`, e **não toquei no
  mérito de `C-012`**. `R-09` sai desta tarefa como entrou;
- **não li nada fora de `bundle/`**, exceto os arquivos das oportunidades que a própria ordem de
  despertar me entregou por caminho;
- **não escrevi em `obsidian/`** e não escrevi fora de `outbox/` — a entrega está em
  `research/tarefas/T-061/outbox/`, irmã de `bundle/`, e não em `bundle/outbox/` (`OP-179`);
- **não promovi claim** e não confirmei nenhuma das minhas próprias propostas.

## 10. Saídas desta tarefa

| arquivo | o que é |
|---|---|
| `outbox/resultado.md` | esta entrega |
| `outbox/propostas.md` | 5 oportunidades + 1 tarefa, todas com campo em linha única (`OP-138`) |
| `outbox/codigo/medicao.js` | o instrumento — leitura estática por escopo, mais a execução diferencial de §4 |
| `outbox/tabelas/saida_medicao.txt` | saída integral, 241 linhas, regenerável por `node research/tarefas/T-061/outbox/codigo/medicao.js` |

## research/tarefas/T-085/outbox/resultado.md

---
id: RES-T-085
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-085
papel: agente-cientifico
ator: agente-2
estado_execucao: passou
motivo_estado: nenhuma das tres clausulas do criterio de morte disparou; a medicao pre-registrada rodou ate o fim e devolveu veredito
nivel_rigor: R2
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# T-085 — resultado

## 0. Saída, em uma linha

**Estado de execução: `passou`. Nenhuma das três cláusulas do critério de morte disparou. A
lista de `## Arquivos Técnicos` (`:64-68`) não é proveniência íntegra nem bibliografia: ela é
mista, e a mistura tem uma fronteira medida — `:65` e `:66` carregam par escala × quantidade
dentro do próprio documento, `:67` só carrega número se você sair do documento, e `:68`
(`hecke_ap.js`) não carrega número atribuível sob nenhuma das duas leituras de escopo.**

O instrumento é `outbox/codigo/medicao.js`, a saída integral é
`outbox/tabelas/saida_medicao.txt`, e todo número abaixo é contagem de ocorrência ou `sha256`
— nenhum é grandeza estatística candidata (§7 da saída).

## 1. Hipótese pré-registrada

- **Hipótese:** se a lista de `:64-68` for proveniência, então cada um dos quatro nomes terá,
  no documento, ao menos um número atribuível pelo cruzamento escala × quantidade, porque uma
  lista de proveniência aponta para quem *produziu* os números que o documento exibe; se for
  bibliografia, a atribuição estará ausente e a lista se sustentará só por parentesco temático.
- **Predição:** ao rodar o cruzamento nome × número linha a linha sobre a cópia autoritativa,
  espera-se um resultado *não* uniforme entre os quatro — foi o que `T-084` §7.3 deixou aberto.
- **Critério de sucesso:** apoiada se a medição classificar os quatro itens sem empate, com a
  regra de atribuição declarada antes de olhar o resultado.
- **Critério de morte:** o pré-registrado em `bundle/tarefa.md`, três cláusulas, aplicadas na
  seção 3 abaixo.
- **Rigor pretendido:** R2.

## 2. Aceite (papel §1) e verificação de âncoras (papel §3)

Aceitei. O digest confere: `sha256` da cópia autoritativa recomputado nesta execução dá
`26ed0e49ac92aa1729288bbd3170e08abdc93c188f5ec87a511ca18715a4d2ae`, 3.038 B, igual ao que
`bundle/prova-contexto.md` registra para a entidade `PSQ-RESULTADOS-M2-EC-2026-05-16`. A cópia
de `labs/` dá `18b482a770cd46e2437b86bd7e0e29bc404da3ba1dac13847fd92bc4c7a54797`, 3.007 B —
esse valor foi recomputado por mim, e **não** herdado do briefing, porque a cópia de `labs/`
não tem entidade em `propriedade.md`.

Este programa não computa aritmética: ele lê texto. Por isso a verificação de §3 do papel não
podia ser π(10⁶) = 78498 — o análogo exato é conferir que os bytes lidos são os bytes
declarados e que as linhas que o objetivo nomeia por número são de fato aquelas. As seis
âncoras de linha conferem (`:64` é o cabeçalho, `:65-68` são os quatro itens na ordem
esperada, `labs:63` é o cabeçalho deslocado em 1). O script aborta com exit 1 se qualquer uma
falhar, antes de imprimir qualquer resultado.

**Não remedi** o crivo de `T-056` nem o cruzamento linha × programa de `T-084`, como o
briefing instrui.

## 3. As três cláusulas do critério de morte

### 3.1 Cláusula 3 — os dois gatilhos seguem citados em `:64-68`? Sim; não dispara

`hecke_ap.js` está em `:68` e `m2_ec_detrended.cpp` em `:67`, medido por `includes` sobre o
bloco `LA[63..67]`. **Não dispara.**

### 3.2 Cláusula 2 — o documento declara que a lista é bibliográfica? Não; não dispara

Testada em duas etapas, e a segunda existe porque a primeira dá falso positivo.

A varredura **ampla** (nove padrões do campo semântico bibliográfico, sobre o documento
inteiro) devolve **1** candidato: `:65`, pelo padrão `/refer[eê]ncia/i`, casando com
"resultado de referência". O teste **estrito** o descarta, por duas condições medidas
independentemente: a ocorrência está dentro da locução de produção `resultado de referência`
(que predica o *resultado de um programa*, não a natureza da lista), e a linha não predica a
lista nem a seção.

Sobrevivem ao estrito: **0**. **Não dispara.**

Registro o candidato descartado com o motivo em vez de calá-lo, porque um leitor que rodasse
só a varredura ampla veria a cláusula disparar. A varredura de produção, pelo contraste,
devolve **4** ocorrências (`:64` "Arquivos Técnicos", `:65` "resultado de referência", `:66`
"experimento com", `:67` "versão com"), todas dentro do próprio bloco da lista.

Refiz esta verificação por conta própria, como o briefing manda; não a herdei da montagem.

### 3.3 Cláusula 1 — os quatro têm número atribuível no documento? Não; não dispara

A regra de atribuição, declarada antes de rodar: um número é atribuível a um arquivo se
aparece **na mesma linha** que nomeia aquele arquivo, e a linha traz **escala** (contagem de
primos, teto de `p`, tempo de run) e **quantidade** (θ, R², L(E,1)). A regra é restritiva de
propósito, e a direção do erro que ela comete é conhecida e declarada: ela subconta
atribuição, nunca sobreconta — o que importa porque o veredito desta tarefa é uma negativa.

Leitura 1, a literal do critério ("no documento"), sobre a cópia autoritativa:

| item | arquivo | menções no doc | escala | quantidade | par? |
|---|---|---:|---:|---:|:--:|
| `:65` | `m2_ec_fast.cpp` | 4 | 2 | 6 | **SIM** |
| `:66` | `m2_ec_psiE.cpp` | 2 | 1 | 2 | **SIM** |
| `:67` | `m2_ec_detrended.cpp` | 1 | 0 | 0 | **NÃO** |
| `:68` | `hecke_ap.js` | 1 | 0 | 0 | **NÃO** |

Leitura 2, o corpus legado congelado (Conflito 3 do briefing), seis documentos varridos:

| arquivo | menções no corpus | escala | quantidade | par? |
|---|---:|---:|---:|:--:|
| `m2_ec_fast.cpp` | 2 | 4 | 0 | NÃO |
| `m2_ec_psiE.cpp` | 0 | 0 | 0 | NÃO |
| `m2_ec_detrended.cpp` | 2 | 3 | 1 | **SIM** |
| `hecke_ap.js` | 2 | 0 | 0 | NÃO |

União das duas — o teste mais generoso que a lista pode receber:

| arquivo | doc | corpus | união |
|---|:--:|:--:|:--:|
| `m2_ec_fast.cpp` | SIM | NÃO | **SIM** |
| `m2_ec_psiE.cpp` | SIM | NÃO | **SIM** |
| `m2_ec_detrended.cpp` | NÃO | SIM | **SIM** |
| `hecke_ap.js` | NÃO | NÃO | **NÃO** |

**Não dispara**, e não dispara pelas duas leituras isoladas nem pela união. Como o briefing
manda, entrego as duas nomeadas em vez de escolher uma e calar a outra — e aqui elas
**concordam** no veredito da cláusula, divergindo apenas em qual item falha: pela leitura 1
falham dois (`:67` e `:68`), pela leitura 2 falham três, e pela união falha exatamente um,
`hecke_ap.js`.

## 4. Decisão: o que a lista afirma

**A lista não é homogênea, e chamá-la de "proveniência" ou de "bibliografia" inteira é uma
escolha que o texto não sustenta.** A medição separa três regimes:

1. **`:65` e `:66` se comportam como proveniência.** O documento não só os nomeia: ele
   atribui a cada um a escala e a quantidade que exibe nas suas próprias tabelas.
   `m2_ec_fast.cpp` aparece em `:40`, `:47`, `:50` e `:65`, e o par (50.8M, θ=0.894) é o mesmo
   em `:47` e em `:65`. `m2_ec_psiE.cpp` aparece em `:48` e `:66`, com o par (5.7M, θ=1.50) —
   grafado `θ=1.5` em `:66` e `1.50` em `:48`, mesma quantidade com um algarismo significativo
   a menos no item.
2. **`:67` se comporta como proveniência só se você sair do documento.**
   `m2_ec_detrended.cpp` é nomeado **uma única vez** no documento inteiro, na própria linha da
   lista, e essa linha não traz número. O número existe — `LOG_PESQUISA.md:34` dá θ_EC ≈ 0.96
   a 10M primos — mas em **outro** documento. Dentro do documento base, a linha `:67` afirma
   um papel (`versão com detrend linear`) que nenhuma tabela dele instancia; é o mesmo achado
   que `T-084` §4.2 mediu pelo lado das tabelas, agora medido pelo lado da lista.
3. **`:68` não se comporta como proveniência sob nenhuma leitura.** `hecke_ap.js` é nomeado
   uma vez no documento e duas no corpus (`RESUMO.md:33` e `:55`), e em nenhuma das três há
   escala ou quantidade. Os únicos algarismos da linha `:68` são `4`, `2` e `27`, coeficientes
   da identidade `4p = L² + 27M²` — constante algébrica, não medição.

O que a lista **afirma**, então, é parentesco temático com um subconjunto de itens em que a
proveniência também é verdadeira. Ela não distingue os dois, e é essa indistinção que faz
`OP-151` procedente pelo lado que `T-084` não alcançava: um leitor que trate `:64-68` como
proveniência íntegra vai atribuir a `hecke_ap.js` uma participação na produção de θ=0.894 que
o documento nunca afirma e que o corpus não sustenta.

**Isto é veredito sobre o que a lista afirma, e sobre nada mais.** Não digo nada sobre o
mérito de `C-012` nem sobre `R-09` estar certo ou errado — o portão de precedência do briefing
é respeitado, e o que a medição sugeriu nessa direção virou proposta de oportunidade (§6), não
conclusão aqui.

## 5. Anomalias (papel §7) — reportadas antes de interpretadas

### 5.1 O documento dá o papel "detrend linear" a dois arquivos e o número a um só

- **Esperado:** que a linha `:67`, ao descrever `m2_ec_detrended.cpp` como "versão com detrend
  linear", fosse a única atribuição desse papel no documento.
- **Observado:** a varredura de `/detrend/i` devolve 7 linhas. Em `:40` o documento escreve
  "O detrending linear (**m2_ec_fast.cpp**) subtraiu μ·π(X)", e em `:47` a coluna "Detrend
  usado" da linha de `m2_ec_fast` diz "Linear (μ·π)". Duas linhas atribuem o detrend linear a
  `m2_ec_fast.cpp`, uma o atribui a `m2_ec_detrended.cpp`, e as duas primeiras são as que
  carregam número.
- **Por que é estranho:** o nome `m2_ec_detrended.cpp` anuncia exatamente a operação que o
  documento credita ao outro programa. Um leitor que procure "quem detrenda" acha dois
  candidatos com a mesma resposta e um só resultado.
- **Teste que distingue engano documental de dois programas distintos:** ler os dois fontes
  congelados e verificar se ambos implementam subtração de μ·π(X) — `m2_ec_fast.cpp`
  (`MAX_P = 1000000000LL`, `L131`) e `m2_ec_detrended.cpp` (`MAX_P = 10000000`, `L98`) têm
  tetos diferentes por três ordens de magnitude, o que é compatível com serem dois programas
  reais e não com um erro de nome. **Não rodei esse teste: ele é outra pergunta** e está
  proposto em `outbox/propostas.md`.

### 5.2 O corpus dá duas escalas incompatíveis para `m2_ec_detrended.cpp`

- **Esperado:** uma escala por programa.
- **Observado:** `LOG_PESQUISA.md:34` diz "`m2_ec_detrended.cpp` (10M primos)";
  `resultados_m2_ec_2026-05-14.md:54` diz "`m2_ec_detrended.cpp` (26s, **664K** primos)".
  10M e 664K diferem por fator ≈ 15.
- **Por que é estranho:** é o único item cujo número só existe fora do documento base, e as
  duas fontes externas discordam sobre qual é o número.
- **Teste que distingue:** `664579` é π(10⁶), valor tabelado (o mesmo que `T-056` verificou),
  o que é compatível com "664K primos" ser um run até 10⁶ e "10M primos" ser um run posterior
  até o `MAX_P = 10000000` do fonte. Isso é **leitura**, não medição: eu não rodei nenhum dos
  dois binários, e não os rodaria dentro desta tarefa.

### 5.3 Duas falhas do meu próprio instrumento, achadas na primeira execução

Registro porque suprimi-las tornaria a saída atual inexplicável para quem rodar o script de
novo, e porque as duas mudavam veredito:

1. **Falso positivo na cláusula 2.** O padrão amplo `/refer[eê]ncia/i` casava com "resultado de
   referência" em `:65`, e a primeira execução imprimiu "cláusula de morte 2 dispara? **SIM**".
   Corrigido pelo teste estrito de duas condições descrito em §3.2. Se eu tivesse aceitado a
   primeira saída, a tarefa teria morrido por uma cláusula que o documento não satisfaz.
2. **Falso positivo de escala em `:68`.** O padrão de "contagem de primos (M)" casava com o
   `27M` de `4p = L² + 27M²`, e `hecke_ap.js` apareceu com `escala=1` na primeira execução.
   Corrigido por lookahead negativo de expoente (`(?![²³⁴^0-9])`). Sem a correção, o item
   `:68` teria entrado na coluna "algum?" como SIM, atribuindo a `hecke_ap.js` uma escala de
   27 milhões de primos que é um coeficiente algébrico.

Ambas as correções estão no script entregue, comentadas no ponto exato, e a saída atual é a da
versão corrigida.

## 6. Propostas

Em `outbox/propostas.md`, conforme papel §9.5. Não as confirmo e não as julgo.

## 7. Limitações e o que ficou fora do escopo

- **Proveniência dos bytes.** Tudo aqui vale para a versão congelada neste bundle, `sha256`
  `26ed0e49…` para a cópia autoritativa e `18b482a7…` para a de `labs/`. O repositório **não**
  prova que são os bytes que estavam em disco quando `:64-68` foi escrita — mtime dos
  congelados é `2026-08-12`, o documento é datado de `16/mai/2026`. É o que `OP-153` mede, e
  alcança esta entrega inteira.
- **A evidência de forma do Conflito 1 não entrou no veredito.** A cópia de `labs/` grafa três
  dos quatro itens como caminho relativo (`codigo/m2_ec_fast.cpp` etc.) e esses caminhos casam
  com a árvore congelada. Isso é comportamento de ponteiro e alcança a pergunta, mas alcança-a
  como evidência **de forma**, não de atribuição de número, e o critério pré-registrado mede
  atribuição de número. Além disso, os caminhos resolvem contra a árvore **de hoje**, o que a
  torna evidência fraca pelo mesmo motivo do item anterior. Registro que ela existe, aponta na
  direção de proveniência, e **não** a usei para decidir.
- **Conflito 2 permanece aberto e não foi decidido aqui.** Os três documentos descrevem
  `hecke_ap.js` de três maneiras (`:68` "fórmula algébrica … (Motor V9)";
  `LOG_PESQUISA.md:22` atribui o Motor V9 a `carater_cubico_v9.js` e `funcao_L.cpp`;
  `RESUMO.md:55` diz "eigenvalues de Hecke"). A natureza da lista **não** dependeu de qual
  delas está certa: `hecke_ap.js` fica sem número atribuível sob as três, porque nenhuma das
  três traz escala ou quantidade. Digo isso explicitamente em vez de escolher uma em silêncio.
- **Regra de mesma linha.** Declarada em §3.3; subconta, e o caso concreto está na saída
  (`LOG_PESQUISA.md:36` atribui 0.894 ao run de 50.8M sem repetir o nome do programa).
- **Não li nem executei os fontes `.cpp`.** As constantes `MAX_P` citadas em §5.1 vêm do
  briefing da montagem, que as mediu; são **leitura de segunda mão** e estão marcadas como tal.
- **`OP-289` e `OP-290`** (defeitos internos de `hecke_ap.js`) foram lidas e **não** usadas
  para decidir a natureza da lista, como o briefing instrui. Não as redescubro como achado novo.
- **Nenhum claim promovido, nada escrito em `obsidian/`, nada escrito fora de
  `research/tarefas/T-085/outbox/`.**

## 8. Classificação

- **Estado de execução:** `passou`. Significa apenas que a execução satisfez o critério
  pré-registrado — não é hipótese provada nem claim confirmado.
- **Rigor alcançado:** R2. Medição determinística e regenerável por um comando
  (`node research/tarefas/T-085/outbox/codigo/medicao.js`) sobre bytes com `sha256` conferido,
  com o critério declarado antes do resultado. Não sobe de R2 porque o veredito depende de uma
  regra de atribuição escolhida por mim (escala × quantidade na mesma linha), e regra escolhida
  pelo executor não é regra validada.
- **Quem julga mérito:** `revisor-critico`. Não promovo esta conclusão.

## research/oportunidades/OP-288-compute-ap-de-m2-ec-detrended-cpp-79-89-devolve-0-em-5-camin.md

---
id: OP-288
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aberta
origem: T-061
papel_alvo: agente-cientifico
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# OP-288 — compute_ap de m2_ec_detrended.cpp:79-89 devolve 0 em 5 caminhos de falha num codominio onde a_p=0 e o valor legitimo do primo inerte, sem contador de falha na saida, e ns/ni de L107-L110 contam split/inerte pelo primo e nao pelo sucesso

## Oportunidade

`compute_ap` de `m2_ec_detrended.cpp:79-89` devolve `0` em cinco caminhos de falha — `p==2||p==3` (L80), `(27*D*D)%p==0` (L80), `!eisenstein(p,s,t)` (L81), `find_point` sem ponto em `x<1000` (L85) e `nr<1` (L88) — dentro de um codominio em que `a_p=0` e tambem o valor CERTO do primo inerte (`p%3==2`, L80), e nenhum contador de falha aparece na saida.

## Por que vale

`L107-L110` contam `ns` (split) e `ni` (inerte) por `primes[i]%3==1`, isto e pelo primo e nao pelo sucesso de `compute_ap`: um primo split cuja decomposicao falhou entra em `S2` como `a_p=0` e segue contado como split. `mu_total` (L131) divide por `primes.size()` e `count_nonzero` (L124, L129) conta `ap!=0`, de modo que a falha silenciosa desloca o drift subtraido em `S2d` (L141-L143). Sem contador, ninguem sabe se o deslocamento e 0 ou material. Nao fazer mantem um numero publicado cuja barra de erro nao existe.

Medido por `OP-152` em `compute_ap_fast` de `m2_ec_psiE.cpp`; `T-061` mediu a mesma anatomia inteira no arquivo vizinho. Admitida por `agente-2` no parecer `RC-T-061`, a partir de `outbox/propostas.md` de `T-061`.

## Custo estimado

Baixo para instrumentar (um contador por caminho de falha, mais uma linha de saida); medio para rodar, porque exige recompilar e reexecutar `m2_ec_detrended.cpp` a `MAX_P = 10^7` (`L98`). O que a encarece e a reexecucao, nao a mudanca.

## Critério de morte

Instrumentar os cinco caminhos com contador separado, recompilar e rodar a `MAX_P=10^7`; morre se a soma dos cinco contadores for `0` (nenhuma falha silenciosa existe na escala congelada), ou se o deslocamento induzido em `mu_total` for menor que a precisao com que `mu_total` e impresso (`%.6f`, L133). Morre tambem se `m2_ec_detrended.cpp` nao existir mais no repositorio.

## Busca de duplicata

Buscado em `research/oportunidades/` pelo arquivo e pelas linhas citadas. `OP-152` cobre a MESMA anatomia em `m2_ec_psiE.cpp` (`compute_ap_fast`), e nao neste arquivo; este e o segundo sitio, com o agravante proprio de `ns`/`ni` em `L107-L110`, que `OP-152` nao mede. Nao e duplicata: mesmo defeito, outro arquivo, e um efeito a mais.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-309-resultados-m2-ec-2026-05-16-md-atribui-o-detrend-linear-a-do.md

---
id: OP-309
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-085 (proposta 1, confirmada por agente-3)
papel_alvo: agente-cientifico
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# OP-309 — resultados_m2_ec_2026-05-16.md atribui o detrend linear a dois arquivos (:40 e :47 a m2_ec_fast.cpp, :67 a m2_ec_detrended.cpp) e so a atribuicao a m2_ec_fast carrega numero (50.8M, theta=0.894)

## Oportunidade

`resultados_m2_ec_2026-05-16.md` (`sha256 26ed0e49`) atribui o papel "detrend linear" a
dois programas diferentes: `:40` escreve "O detrending linear (m2_ec_fast.cpp) subtraiu
mu*pi(X)" e a coluna "Detrend usado" de `:47` diz "Linear (mu*pi)" na linha de `m2_ec_fast`,
enquanto `:67` descreve `m2_ec_detrended.cpp` como "versao com detrend linear". Das tres
atribuicoes, so as duas de `m2_ec_fast.cpp` carregam numero (50.8M primos, theta=0.894).

## Por que vale

Quem for reproduzir o `0.894` hoje tem dois candidatos e nenhuma regra escrita para escolher
entre eles. Ao nao fazer, o proximo leitor repete o cruzamento que `T-084` e `T-085` ja
fizeram — o custo exato que `OP-027` mediu.

## Custo estimado

Baixo. Os dois fontes ja estao congelados em `research/tarefas/T-085/bundle/arquivos/legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/`;
a decisao e de leitura, nao de execucao.

## Critério de morte

Morre se apenas um dos dois fontes contiver subtracao de drift, o que faz da divergencia um
erro de nome e nao uma duplicacao de papel. Morre tambem se o documento passar a nomear, em
alguma linha, qual dos dois produziu o `0.894`. Morre ainda se qualquer um dos dois arquivos
deixar de existir no corpus congelado.

## Busca de duplicata

Buscado em `research/oportunidades/` por `detrend`, `m2_ec_detrended` e `m2_ec_fast`.
`OP-288` cita `m2_ec_detrended.cpp:79-89` (codominio de `compute_ap`) — outro defeito, dentro
do fonte e nao no documento. `OP-151` mede a ausencia de congelamento dos quatro arquivos, nao
a atribuicao do papel. `T-088`, criada no mesmo ato de confirmacao desta proposta, decide qual
dos dois de fato detrenda por leitura dos fontes; **esta oportunidade e sobre o documento**, e
sobrevive a `T-088` mesmo que ela conclua que os dois detrendam.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-151-bundle-congelou-o-documento-base-de-um-claim-sem-congelar-os.md

---
id: OP-151
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aberta
origem: T-056
papel_alvo: montador-contexto
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# OP-151 — bundle congelou o documento base de um claim sem congelar os quatro arquivos que esse documento nomeia como produtores dos numeros

## Oportunidade

Quando um bundle congela o **documento base** de um claim, a secao desse documento que lista
os artefatos produtores e um input obrigatorio da propria montagem; nao segui-la deixa a
evidencia estruturalmente incompleta de um jeito que so o executor descobre, ja dentro da
tarefa e sem autoridade para buscar o que falta.

## Por que vale

Medido em `T-056`: o bundle congelou
`obsidian/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md`,
cuja secao `## Arquivos Tecnicos` (linhas 64-68) nomeia **quatro** produtores —
`m2_ec_fast.cpp`, `m2_ec_psiE.cpp`, `m2_ec_detrended.cpp` e `hecke_ap.js` — e trouxe
**dois**. A varredura de precedencia do montador (`instrucoes.md` §2) buscou termos em
`RETRACTIONS.md` e `REGISTRY.md`, dois ledgers, mas nao seguiu a lista de arquivos do proprio
documento base que estava congelando.

O que se perde ao nao fazer: o executor mede o tipo aritmetico dos programas que recebeu,
conclui corretamente sobre eles, e nao pode fechar a identificacao. A saida de `T-056` §6.1
ficou "certeza alta, nao fechada", e uma tarefa de seguimento (`T-061`) nasceu so para buscar
o que ja estava nomeado numa lista de cinco linhas do arquivo que ja estava no bundle. Os dois
ausentes existem no repositorio (`obsidian/brain/codigo/pesquisas/primos_curva_eliptica/`),
entao nao foi indisponibilidade: foi passo que nenhuma norma pedia.

Isto **nao** e critica ao montador de `T-056`, que declarou o que congelou e por que, arquivo
por arquivo (`instrucoes.md` §4).

## Custo estimado

Baixo. E ler a secao que lista artefatos tecnicos do documento que ja se decidiu congelar, e
resolver cada nome contra o repositorio antes do build — a mesma resolucao de fonte que
`montar-contexto.js` ja faz para os termos de ledger.

## Criterio de morte

Congelar, num bundle de teste cujo documento base seja
`resultados_m2_ec_2026-05-16.md`, e conferir se os quatro nomes de `## Arquivos Tecnicos`
aparecem em `bundle/arquivos/`. Morre se os quatro ja aparecerem sem mudanca nenhuma na
ferramenta (o defeito seria entao de `T-056` e nao do procedimento), ou se a resolucao por
lista de nomes em sintaxe wiki-link (colchete duplo em volta do nome do arquivo, como o
documento base usa) for ambigua a ponto de casar mais de um caminho
real para a maioria dos nomes testados — nesse caso a regra nao e automatizavel como escrita
e a oportunidade morre por inexequibilidade.

## Busca de duplicata

Buscado por `bundle`, `congel`, `montad` e `produtor` nos titulos das 150 oportunidades
existentes. Encontrados vizinhos, nenhum igual: `OP-027` (bundle de `T-032` omitiu pareceres
ja existentes) e sobre ledger de pareceres, nao sobre lista interna do documento base;
`OP-128` (valores de `E(X)` sem programa que os gere no bundle) e o mesmo **sintoma** medido
noutra tarefa, mas nao nomeia a causa nem o input que a evita; `OP-133` (artefato de uma das
causas de `R-06` ausente do bundle) idem. `OP-141` e sobre `research/ferramentas/`, superficie
distinta. Esta oportunidade nomeia o input concreto — a secao de artefatos tecnicos do
documento base — que as outras tres nao nomeiam.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/revisoes/RC-T-061-o-nenhum-dos-tres-cpp-implementa-4p-l-2-27m-2-de-secao-0-e-s.md

---
id: RC-T-061
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-061
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# RC-T-061 — o 'nenhum dos tres .cpp implementa 4p=L^2+27M^2' de secao 0 e secao 5 mede ausencia de string por grep e conclui ausencia de algoritmo: os tres resolvem 4p = a^2 + 3b^2, e o (L,M) sai por mudanca de coordenada elementar em 30672/30672 pares (s,t) testados

## Contrato e execução

**Ator deste parecer: `agente-2`.** Registro no corpo porque `revisao-critica.js criar` recebeu
`--ator agente-2` e não gravou o campo no frontmatter — é a anatomia que `OP-108` e `OP-139` já
medem, e não abro oportunidade nova por ela.

**O que a entrega promete.** `tarefa.md` fixa quatro cláusulas de morte sobre dois arquivos:
(1) `hecke_ap.js` não multiplica dois resíduos `< p`; (2) ele só roda abaixo de `9,49e7`;
(3) nenhum número da tabela de `C-012` depende dele; (4) os dois arquivos não existem mais.

**O que o artefato de fato mede.** Leitura estática de tipo por escopo sobre seis fontes
congelados (`outbox/codigo/medicao.js`), mais uma execução diferencial de `decompor4p` recortada
do fonte, mais um `grep` sobre os três `.cpp`. Reexecutei o instrumento: saída **byte-idêntica**
às 241 linhas de `outbox/tabelas/saida_medicao.txt`.

**A lacuna.** As cláusulas 1, 2 e 4 são decididas por medição direta e a decisão está certa. A
cláusula 3 é decidida por um `grep`, e o `grep` mede ausência de *string*, não ausência de
*algoritmo* — é o Achado 1. Cláusula 3 continua disparando pela escala, e por isso o veredito
final da entrega sobrevive.

**Nota de eixo, não achado.** §0 declara `Estado de execução: passou` enquanto §6 conclui que a
tarefa **morre** por duas cláusulas. Se `passou` é o rótulo certo para uma tarefa cujo critério
de morte disparou é conformidade, não mérito: fica para o `revisor-integrador`, e registro aqui
só para que não passe em silêncio.

## Achados

### Achado 1 — `maior` — a ausência medida é de string, e a conclusão é sobre algoritmo

§0 afirma, em negrito, como uma das duas razões pelas quais a tarefa morre: *"nenhum dos três
`.cpp` que produzem os números da tabela de `C-012` implementa `4p = L² + 27M²`"*. §5 repete
(*"**Nenhum dos três implementa `4p = L² + 27M²`**"*), §5 os classifica como *"outra rota
algébrica"*, e §7 anomalia 3 constrói sobre isso a afirmação de que *"Motor V9" nomeia dois
algoritmos diferentes*.

**O instrumento foi `grep -nE "27|cornacchia|eisenstein|Motor|V9|L\*L|4\*p|4LL\*p"`.** Ele mede
que a forma `L² + 27M²` não está escrita ali. Não mede que a decomposição não seja calculada.

**A evidência contrária estava dentro da própria saída do `grep`.** O padrão `4LL\*p` casa
`m2_ec_detrended.cpp:30`:

```
m2_ec_detrended.cpp:30:        long long disc=4LL*p-3LL*ss*ss; if(disc<0)break;
m2_ec_psiE.cpp:49:            i64 rem = 4 * p - u * u;          (+ rem%3, v2=rem/3, v=sqrt(v2))
m2_ec_fast.cpp:44:            i64 rem=4*p-u*u;                  (idem)
```

Os três resolvem **`4p = a² + 3b²`**. `4p = L² + 27M²` é o mesmo `4p = a² + 3b²` com `b = 3M`.

**Medido, não argumentado.** Recortei `decompor4p` (`hecke_ap.js:42-55`) e `eisenstein`
(`m2_ec_detrended.cpp:28-37`) verbatim do fonte congelado e comparei:

| medição | resultado |
|---|---|
| primos `p ≡ 1 (mod 3)` em `[7, 200 000]` | `8 988` |
| `(s,t)` de `eisenstein` reproduz o `(L,M)` de `decompor4p` | **`8 988/8 988`** |
| `±L` está no vetor `c[6]` que `compute_ap` itera (`m2_ec_detrended.cpp:81`) | **`8 988/8 988`** (0 falhas) |
| **todos** os pares `(s,t)` com `s²+st+t² = p`, `p ≤ 50 000` (qualquer associado que `cornacchia` ou `eisenstein_bf` devolva) | `30 672` pares |
| exatamente um de `{(2s+t, t), (s+2t, s), (t−s, s+t)}` tem `3 \| b` e reproduz `(L, M)` | **`30 672/30 672`**, zero contraexemplos |

Isto é: `m2_ec_detrended.cpp` **calcula** a decomposição que `4p = L² + 27M²` nomeia — `L` é
literalmente um dos seis candidatos que `compute_ap` percorre —, apenas em outra coordenada e sem
o nome. A afirmação de §5 é falsa como escrita.

**Anatomia.** É a pergunta 9 do papel transposta para artefato interno: afirmação de **ausência**
sobre um texto inteiro, sustentada por instrumento que só vê parte dele. Aqui, ao contrário do
caso externo, o corpo estava no bundle e podia ter sido lido.

**Por que `maior` e não `bloqueante`.** O veredito da tarefa sobrevive: a cláusula 2 dispara sem
ambiguidade (`LIMIT = 5000n`, `const`, não lido de `argv` — conferi em `hecke_ap.js:57`), e a
cláusula 3 continua disparando pela escala (`5 000` contra `10^8`/`10^9`), que é argumento
independente do `grep`. O que cai é o escopo: a entrega mede *"a fórmula não está escrita nos
`.cpp`"* e publica *"os `.cpp` usam outra rota algébrica"*.

**Menor conserto.** Trocar, em §0, §5 e na proposta 3, *"nenhum dos três implementa
`4p = L² + 27M²`"* por *"nenhum dos três escreve a forma `L² + 27M²`; os três resolvem
`4p = a² + 3b²`, da qual `(L, M)` sai por mudança de coordenada elementar"*, e apoiar a cláusula
3 apenas na escala. Nenhuma reexecução é necessária.

### Achado 2 — `menor` — §6.1 diz que a lacuna de `T-056` foi medida; §9 recusa afirmar sobre a versão que a lacuna descreve

§6.1: *"a lacuna que `T-056` §6.1 declarou como 'a única que impede fechar com certeza total' foi
medida"*. §9: *"os bytes medidos são os de hoje (…) **não afirmo nada sobre a versão que produziu
a tabela**"*.

A lacuna de `T-056` é sobre o **produtor** de `C-012`, isto é, sobre a versão de maio/2026. O que
foi medido é a versão congelada hoje (`sha256 6ece5c5f…`). As duas frases apontam em direções
opostas sobre o mesmo objeto, e um leitor futuro que só encontrar §6.1 lerá a lacuna como fechada.

A entrega não promove nem retrata claim nenhum com base nisso — `C-012` sai como entrou,
retratado por `R-09` —, e por isso o defeito é documental e não altera conclusão.

**Menor conserto.** Em §6.1, qualificar: *"a lacuna foi medida **na versão congelada neste
bundle**; sobre a versão de maio/2026 nada foi medido"*. Uma linha.

### Achado 3 — `menor` — 3 dos 5 comandos "prontos" de `propostas.md` não rodam

§7 e §10 declaram que as propostas vêm *"com o comando de encaminhamento pronto"*. Rodei os
cinco: os três de `--tipo defeito` falharam com `--classe obrigatoria em tipo 'defeito'`. A
consequência real é que a **classe** — campo pelo qual a fila é triada — acabou escolhida por
mim, que admiti, e não por quem mediu o defeito.

**Menor conserto.** Nada a corrigir nesta entrega além do rótulo "pronto"; a lacuna de ferramenta
está registrada em `OP-291`.

## Explicação rival

A explicação mais barata que produziria a mesma saída: **os bytes congelados não são os bytes que
rodaram.** O baseline versionado é dois meses posterior às corridas de 16/mai/2026 (`OP-153`), e
uma versão de maio de `hecke_ap.js` poderia ter outro `LIMIT` e outro tipo no caminho modular —
o que reabriria exatamente a hipótese que a tarefa declarou morta.

**Ela não foi excluída, e não é excluível com o bundle que existe.** Não é bloqueante porque a
entrega a declara em §9 e escopa *cada* afirmação de escala ao `sha256` congelado, e porque
nenhum claim é promovido, retratado ou enfraquecido a partir dela.

**Mas o Achado 1 empurra essa rival para cima, não para baixo.** O argumento da entrega para
separar `hecke_ap.js` da produção era *"os `.cpp` usam outra rota algébrica"*. Se os `.cpp`
calculam a **mesma** decomposição, a leitura de proveniência que §5 declarou indecidível — *"a
fórmula foi validada ali antes de ser reimplementada"* — fica **mais** plausível, não menos:
protótipo em JS a `5 000` e reimplementação em C++ a `10^8` é exatamente o que se esperaria ver.
Isto não derruba a cláusula 3 na leitura mensurável que a entrega adotou; torna a outra leitura
mais viva, e é a tarefa `T-084` (admitida nesta rodada) que pode decidi-la.

## O que não caiu

Tentei derrubar e não consegui:

- **os quatro sítios de multiplicação de `hecke_ap.js` são BigInt.** Conferi por leitura direta
  do fonte congelado, sem passar pelo instrumento: `L29` (`powerMod`), `L36` (`calcularAp`),
  `L113` e `L205` (`modInv`). A cláusula 1 **não** dispara, e está certo;
- **`LIMIT = 5000n` (`L57`) é `const` e o arquivo não lê `argv`.** Conferido. A cláusula 2
  dispara, e sozinha já mata a tarefa;
- **o teto de `2^51` de §4 é derivação válida, não extrapolação.** `L·L ≤ 4p` e `27·M·M ≤ 4p` pela
  própria identidade `L² + 27M² = 4p`; ambos cabem em `2^53`. A entrega mediu só até `10^9` e
  declara os `2^51` como derivados — leitura honesta do que tem;
- **o instrumento é reprodutível.** `node research/tarefas/T-061/outbox/codigo/medicao.js`
  devolveu saída **byte-idêntica** às 241 linhas congeladas;
- **a correção de escopo de §2.1 é real e foi bem registrada.** `L` é `Number` em `decompor4p` e
  `BigInt` no laço principal; um classificador por linha inverteria a resposta. Reconhecer isso
  em vez de esconder é o que torna o rótulo conferível;
- **§8 está certo ao dispensar modelo nulo.** `0/820` e `185/820` varrem exaustivamente um
  intervalo fechado, sem amostragem: é propriedade determinística da grade IEEE-754, não
  estatística candidata;
- **o gate de tautologia (§3 do papel) não se aplica.** Nenhuma fórmula fechada sobe a R2+ nesta
  entrega, nenhum claim é promovido, e `C-012` sai retratado por `R-09` como entrou. Registro que
  o gate foi conferido e passou por não-aplicabilidade, não por aprovação.

E o achado central da tarefa sobrevive inteiro: **o tipo que `T-056` procurava não está em
`hecke_ap.js`** — não no caminho modular, que é BigInt, e não no caminho em `double`, cujos dois
produtos são `O(p)` e não `O(p²)`. Morrer aqui é o resultado bom, e a entrega está certa nisso.

## Oportunidades

Confirmei as 6 propostas de `outbox/propostas.md` — 5 aceitas, 1 recusada:

| # | tipo | decisão | destino |
|---|---|---|---|
| 1 | oportunidade | **aceita** | `OP-288` (`defeito`/`passivo-cientifico`) |
| 2 | oportunidade | **aceita** | `OP-289` (`defeito`/`passivo-cientifico`) |
| 3 | oportunidade | **recusada** | — |
| 4 | oportunidade | **aceita** | `OP-290` (`defeito`/`residuo-de-conserto`) |
| 5 | oportunidade | **aceita** | `OP-287` (`registro`) |
| 6 | tarefa | **aceita** | `T-084` |

**Motivo da recusa da 3** (*"o rótulo Motor V9 nomeia dois algoritmos diferentes"*): o `porque` da
proposta e o título que ela gravaria na fila afirmam *"NENHUM implementa `4p = L^2 + 27M^2`"* — a
medição refutada pelo Achado 1. A ambiguidade do rótulo "Motor V9" pode muito bem ser real, mas
entraria na fila permanente apoiada numa afirmação falsa, e quem a triasse leria o título como
medição. Não reescrevo a proposta: propor é do executor, e refilá-la exige remedir.

**Aberta por mim nesta rodada:** `OP-291` — `propor.js confirmar` manda encaminhar toda proposta
de tipo `oportunidade` por `oportunidades.js criar`, mas `propostas.md` não tem campo `classe` e
`oportunidades.js` recusa `--tipo defeito` sem ela (Achado 3).

**Não abro oportunidade** para o Achado 1: ele é sobre esta entrega, e o parecer é o veículo. O
Achado 2 é conserto de uma linha. O eixo de conformidade de `passou` × *"a tarefa morre"* fica
para o `revisor-integrador`.

## Menor conserto

Este parecer é `maior`, não bloqueante: **não impede integração**, e exige reescrita de escopo.
Basta, e nesta ordem:

1. **§0, §5 e a proposta 3** — trocar *"nenhum dos três implementa `4p = L² + 27M²`"* por
   *"nenhum dos três escreve a forma `L² + 27M²`; os três resolvem `4p = a² + 3b²`"*, e apoiar a
   cláusula 3 **apenas na escala** (`LIMIT = 5000n` contra `10^8`/`10^9`);
2. **§7 anomalia 3** — recuar de *"nomeia dois algoritmos diferentes"* para *"nomeia duas
   coordenadas do mesmo algoritmo, e a atribuição da fórmula ao arquivo errado permanece"*;
3. **§6.1** — acrescentar *"na versão congelada neste bundle"* à frase sobre a lacuna de `T-056`;
4. **§7/§10** — retirar o adjetivo "pronto" dos comandos de `--tipo defeito`.

Nenhum dos quatro exige reexecutar nada. O veredito da tarefa — morre pelas cláusulas 2 e 3 — não
muda.

## research/revisoes/RC-T-085-a-regua-escala-x-quantidade-nao-distingue-proveniencia-de-re.md

---
id: RC-T-085
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-085
severidade: bloqueante
estado: aberta
origem: T-085, ordem de despertar de 2026-08-20
ator: agente-3
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# RC-T-085 — a regua escala x quantidade nao distingue proveniencia de repeticao de linha de tabela: os dois itens que passam (:65, :66) sao exatamente os dois programas com linha em :47-48, e o par de :66 esta na tabela e nao no item

## Contrato e execução

**O que a entrega promete.** `T-085` prometeu medir, para cada um dos quatro arquivos de
`resultados_m2_ec_2026-05-16.md:64-68`, se existe no documento ao menos um numero atribuivel
pelo cruzamento escala x quantidade, e **decidir se a lista afirma producao ou apenas
parentesco tematico**. Duas coisas, nao uma: uma medicao e uma decisao.

**O que o artefato de fato mede.** `outbox/codigo/medicao.js` mede, por mencao ao nome do
arquivo, se aquela mencao traz escala (contagem de primos, teto de `p`, tempo de run) e
quantidade (theta, R2, L(E,1)), e marca o arquivo como "par SIM" se **alguma** mencao no
documento traz as duas. Conferi a execucao: rodei o script de novo e a saida e byte-identica a
`outbox/tabelas/saida_medicao.txt`, exit 0; os dois `sha256` recomputados batem
(`26ed0e49...`, 3038 B; `18b482a7...`, 3007 B); as seis ancoras de linha conferem; e recontei
as mencoes por arquivo no documento base — 4, 2, 1, 1, exatamente a coluna da entrega.

**A lacuna.** A medicao esta correta e a decisao nao decorre dela. O que o instrumento
classifica nao e "o item da lista atribui numero a este arquivo": e "existe **em algum lugar do
documento** uma mencao a este arquivo que traz escala e quantidade". Os dois lugares que
satisfazem isso sao as duas linhas da tabela de `:47-48`, e por isso a saida do instrumento e
identica a "este programa tem linha na tabela de Conclusao?". A secao 4 da entrega le esse
resultado como tres regimes de comportamento da **lista**, e a lista nao e o objeto que o
instrumento discriminou.

## Achados

### Achado 1 — `bloqueante` — a regua nao distingue proveniencia de repeticao de linha de tabela

**O que foi medido.** Os dois itens que passam sao `:65` (`m2_ec_fast.cpp`) e `:66`
(`m2_ec_psiE.cpp`) — exatamente os dois programas que tem linha nas tabelas de `:47-48`. Os
dois que falham, `:67` (`m2_ec_detrended.cpp`) e `:68` (`hecke_ap.js`), sao exatamente os dois
que **nao** tem linha ali. A coincidencia e total: 4 de 4.

E ela nao e coincidencia de superficie. Em `:66` o par que faz o item passar **nao esta no
item**: `saida_medicao.txt` (secao 3, bloco `:66`) registra `:66` com `escala: (nenhuma)` e so
`quantidade: theta=1.5`, e o par so se fecha porque `:48` — a linha da tabela — traz
`escala: 5.7M` e `quantidade: 1.50`. Ou seja: `m2_ec_psiE.cpp` e classificado como
"se comporta como proveniencia" (secao 4.1 da entrega) por evidencia que esta **fora da
lista**. Em `:65` o item repete o mesmo par que `:47` ja exibe, o que a propria entrega
registra ("o par (50.8M, theta=0.894) e o mesmo em `:47` e em `:65`") sem tirar a consequencia.

**Por que derruba a conclusao como escrita.** A secao 4 conclui que a lista "afirma parentesco
tematico com um subconjunto de itens em que a proveniencia tambem e verdadeira", e que um
leitor que a trate como proveniencia integra "vai atribuir a `hecke_ap.js` uma participacao na
producao de theta=0.894". Essa conclusao exige que a regua separe *proveniencia* de
*nao-proveniencia*. Ela separa *tem linha de tabela* de *nao tem linha de tabela*, e essas duas
particoes coincidem nesta amostra de quatro sem que nada na medicao decida qual delas o
instrumento esta lendo. Com n=4 e coincidencia perfeita, as duas hipoteses sao
observacionalmente indistinguiveis.

**Menor conserto.** Recuar a secao 4 ao que a regua discrimina — "dois dos quatro arquivos tem
numero atribuivel no documento, e sao os dois que tem linha na tabela de `:47-48`" — e declarar
a natureza da lista como **nao decidida** entre as duas leituras. Nao exige experimento novo:
os quatro itens e as duas tabelas ja estao medidos e na saida. A medicao das secoes 1-3
sobrevive inteira, e o veredito das tres clausulas de morte tambem.

### Achado 2 — `maior` — a evidencia de forma aponta contra a conclusao, e foi registrada em vez de excluida

A secao 7 registra que a copia de `labs/` grafa os itens como caminho relativo, diz que isso "e
comportamento de ponteiro", que "aponta na direcao de proveniencia", e que **nao** foi usado
para decidir. Como razao para nao contar no criterio pre-registrado, e legitima — o criterio
mede atribuicao de numero. Como razao para a secao 4 concluir contra essa direcao, nao serve:
contra-evidencia reconhecida e nao excluida nao vira ausencia de contra-evidencia.

Alem disso a frase e incompleta de um jeito que muda a leitura. Ela diz "**tres dos quatro**
itens como caminho relativo (`codigo/m2_ec_fast.cpp` etc.) e esses caminhos casam com a arvore
congelada", o que se le como se o quarto nao casasse. Medi os quatro contra a arvore congelada
do bundle: os tres `.cpp` estao em
`legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/` e casam com o prefixo `codigo/`;
`hecke_ap.js` esta em `legacy/brain/codigo/pesquisas/primos_curva_eliptica/hecke_ap.js` — o
diretorio pai — e casa **sem** prefixo, que e exatamente como `labs:67` o grafa. Os quatro
resolvem. A ausencia de prefixo no quarto item nao o separa dos outros tres; reflete onde ele
mora.

**Menor conserto.** Corrigir a frase para "os quatro caminhos resolvem contra a arvore
congelada", e mover a evidencia de forma para dentro da decisao — como evidencia contraria a
ser excluida ou aceita — em vez de deixa-la registrada ao lado dela.

### Achado 3 — `menor` — a direcao do erro do instrumento e declarada ao contrario

A secao 3.3 diz: "a direcao do erro que ela comete e conhecida e declarada: ela subconta
atribuicao, nunca sobreconta — o que importa porque o veredito desta tarefa e uma negativa."
A relacao e a inversa. Um instrumento que subconta atribuicao torna a **ausencia** mais facil de
achar, e a clausula de morte 1 ("morre se os quatro tiverem ao menos um numero atribuivel")
mais dificil de disparar. O erro do instrumento aponta na mesma direcao do veredito e da
sobrevivencia da tarefa, nao contra ela; para uma negativa, a direcao conservadora seria uma
regua **generosa**, que achasse ausencia apesar de procurar atribuicao com folga.

Testei a relaxacao no ponto que importa: `hecke_ap` aparece 3 vezes no corpus congelado
(`:68`, `RESUMO.md:33`, `RESUMO.md:55`), e nenhuma traz escala ou quantidade — os unicos
numeros de `RESUMO.md:33` sao "8 arquivos" e "460 linhas". **O veredito de `hecke_ap.js`
sobrevive a relaxacao**, e por isso este achado e `menor` e nao `maior`: a frase esta errada, o
numero nao.

**Menor conserto.** Trocar a frase pela direcao medida, e registrar o teste de relaxacao ao
lado dela.

### Achado 4 — `menor` — a secao 5.1 entrega a conclusao da leitura que declara nao ter feito

A secao 5.1 nomeia o teste ("ler os dois fontes congelados e verificar se ambos implementam
subtracao de mu*pi(X)"), diz explicitamente "**Nao rodei esse teste**", e na mesma frase entrega
a conclusao que ele daria: os dois "tem tetos diferentes por tres ordens de magnitude, o que e
compativel com serem dois programas reais e nao com um erro de nome" — a partir de constantes
que a secao 7 marca como "leitura de segunda mao" vinda do briefing. Os dois fontes estao
dentro do bundle desta tarefa.

Confirmei as constantes por leitura direta: `MAX_P=1000000000LL` em `m2_ec_fast.cpp:131` e
`const int MAX_P = 10000000` em `m2_ec_detrended.cpp:98`. **Os numeros estao certos** — o
defeito e de rastro, nao de aritmetica: uma inferencia sobre os fontes carrega procedencia de
segunda mao quando a de primeira mao custava um `grep` dentro da propria pasta.

**Menor conserto.** Ou conferir as duas constantes em primeira mao e dizer isso, ou remover a
frase de compatibilidade e deixar so a anomalia (que e o que a secao 5.1 se propoe a reportar).

## Explicação rival

**"O item de lista repete a linha da tabela quando ela existe."** E a explicacao mais barata que
produz a tabela 4x2 inteira, e nao menciona proveniencia em lugar nenhum: `m2_ec_fast` e
`m2_ec_psiE` tem linha em `:47-48`, `m2_ec_detrended` e `hecke_ap` nao tem, e a saida do
instrumento e essa particao. Ela explica tambem o detalhe que a hipotese de proveniencia nao
explica: por que `:66` passa **sem escala no proprio item**.

Ela **nao foi excluida**. A entrega chega perto — registra que o par de `:65` e o mesmo de `:47`
e que os pares vem "das suas proprias tabelas" — e le isso como confirmacao de proveniencia em
vez de como rival. Distingui-las e possivel com o material ja congelado (a copia de `labs/`
grafa caminhos, e caminho e ponteiro; um item que so repetisse a tabela nao precisaria de
caminho), mas isso e trabalho de outra rodada, nao condicao deste parecer.

Uma segunda rival, mais fraca e tambem nao excluida: **a lista e um indice de diretorio** — os
quatro nomes sao os quatro arquivos da pasta, com uma glosa de uma linha cada. Sob ela,
"proveniencia ou bibliografia" e uma dicotomia falsa, e a ausencia de numero em `:68` nao
afirma nada sobre parentesco tematico. E o Achado 2 pelo outro lado.

## O que não caiu

Muita coisa, e vale dizer com o mesmo cuidado.

- **A execucao e regeneravel e honesta.** Rodei `node research/tarefas/T-085/outbox/codigo/medicao.js`
  do zero: exit 0, saida **byte-identica** ao `saida_medicao.txt` entregue.
- **As ancoras sao reais.** Recomputei os dois `sha256` e conferi `:64` a `:68` linha a linha no
  documento congelado. Batem. O script aborta antes de imprimir resultado se qualquer uma
  falhar, o que e a ordem certa.
- **As tres clausulas de morte foram aplicadas corretamente, e a 2 e o melhor pedaco da
  entrega.** O descarte do candidato `/refer[eê]ncia/i` esta certo: "resultado de referencia"
  predica o resultado de um programa, nao a natureza da lista. E a entrega **registra o
  candidato descartado com o motivo** em vez de cala-lo. A clausula 3 conferi por `grep`: os
  dois gatilhos seguem em `:64-68`.
- **A secao 5.3 e conduta exemplar.** Reportar duas falhas do proprio instrumento, com o ponto
  exato e o efeito que teriam tido no veredito, e o que me permitiu testar a direcao do erro no
  Achado 3. Sem esse registro, o Achado 3 seria invisivel.
- **O gate de tautologia (papel secao 3) nao se aplica, e a entrega disse isso primeiro.** Nao
  ha formula fechada sobre quantidade aritmetica; todo numero e contagem de ocorrencia ou
  `sha256`.
- **A pergunta 9 nao dispara.** As afirmacoes de ausencia sao sobre documentos varridos
  integralmente por programa, nao sobre corpo de artigo externo nao lido.
- **O rigor declarado nao excede a evidencia.** R2, com a razao certa escrita pelo proprio
  executor ("regra escolhida pelo executor nao e regra validada") — que e, ironicamente, o
  Achado 1 visto de longe.
- **Nada foi promovido e nada foi escrito fora da `outbox/`.** A entrega declara, e o portao de
  precedencia (`C-012`, `R-09`) foi respeitado explicitamente.
- **As anomalias 5.1 e 5.2 sao achados reais**, e valem fora desta tarefa. Viraram `OP-309` e
  `OP-310`.

O que cai e a **decisao** da secao 4. A medicao das secoes 1-3 fica de pe.

## Menor conserto

Para este parecer deixar de ser bloqueante basta **um** conserto, e ele e textual:

> Recuar a secao 4 ao que a regua discrimina — "dois dos quatro arquivos tem numero atribuivel
> no documento, e sao exatamente os dois com linha na tabela de `:47-48`; a regua nao separa
> proveniencia de repeticao de tabela nesta amostra" — e declarar a natureza da lista como **nao
> decidida**, nomeando as duas leituras rivais.

Nao exige experimento novo, nao exige rerodar o script, e nao muda uma linha de
`saida_medicao.txt`. Os Achados 2, 3 e 4 tem consertos igualmente textuais, listados em cada um,
e nenhum deles bloqueia sozinho.

## Oportunidades

Decididas antes deste parecer, como o papel manda (secao 12), com `--ator agente-3`:

- **`T-088` criada** — proposta 4 (decidir se os dois `.cpp` implementam o mesmo detrend, por
  leitura dos fontes). Aceita: tem criterio de morte, e desta pesquisa, e nasce da anomalia 5.1.
  Nota para quem a montar: ao conferir o Achado 4 eu ja medi que **ambos** os fontes contem
  subtracao de drift e que os dois `MAX_P` diferem (`10^9` contra `10^7`) — isto e, as duas
  primeiras clausulas de morte dela ja nao disparam. Trate isso como a hipotese a refutar, nao
  como resultado a redescobrir.
- **`OP-309` criada** — o documento atribui o detrend linear a dois arquivos e o numero a um so.
  `defeito` / `divergencia-nao-comparada`, `papel_alvo: agente-cientifico`.
- **`OP-310` criada** — o corpus da duas escalas incompativeis para `m2_ec_detrended.cpp` (10M
  contra 664K). `defeito` / `divergencia-nao-comparada`, `papel_alvo: agente-cientifico`.
  Registrei ali a fronteira com `OP-293`, que cita as mesmas tres linhas medindo outra coisa.
- **`OP-311` criada** — falso positivo de varredura por token unico em teste de natureza
  documental. `registro`, `papel_alvo: montador-contexto`. Conferi os tres simetricos que a
  proposta invoca: `OP-074`, `OP-093` e `OP-253` medem mesmo a direcao oposta.
- **Proposta 5 recusada** (medir se as demais listas do corpus tem a mesma mistura). Motivo, e e
  o Achado 1 pelo lado da fila: ela propoe **escalar para todo o corpus a regua que esta entrega
  declara nao validada** ("regra escolhida pelo executor nao e regra validada", secao 8). Antes
  de rodar o cruzamento em N listas, e preciso saber se ele mede proveniencia ou presenca de
  linha de tabela — senao o resultado em N listas herda a mesma ambiguidade, N vezes. Volta para
  a fila quando a regua estiver validada ou substituida.

Tres observacoes de **processo**, medidas nesta rodada e ja enfileiradas por outros — nao abro
duplicata:

- `OP-150` e `OP-291` estao vivas: `propostas.md` agora registra "**recusada**" para as
  propostas 1, 2 e 3, que eu **aceitei** e encaminhei como `OP-309`, `OP-310` e `OP-311`. O
  arquivo desinforma quem o ler depois; o motivo verdadeiro esta aqui.
- `OP-108` e `OP-139` estao vivas: `revisao-critica.js criar` aceitou `--ator agente-3` e nao
  gravou o campo no front matter. Acrescentei `ator: agente-3` a mao.
- `OP-272` esta viva: o template deste parecer nao traz a secao `## Oportunidades` que o papel
  (secao 9) exige. Acrescentei a mao.
