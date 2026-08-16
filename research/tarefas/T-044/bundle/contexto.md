---
id: bundle:31a567e0-7ab9-47ad-8293-b996240a02fa:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:31a567e0-7ab9-47ad-8293-b996240a02fa
---

# Contexto — T-044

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

## obsidian/brain/propostas/P-018_higiene_retroativa_R05_R06/PROPOSTA.md

# P-018. Higiene retroativa de `R-05` e `R-06` — fontes recuperadas, e a acusação de fabricação não se sustenta

**Autor da pesquisa:** Guilherme Farias Lima
**Tipo:** Proposta de correção documental (§43 higiene retroativa + §46.6)
**Data:** 2026-08-02
**Status:** ⏳ **aguardando aprovação explícita do dono no chat** (§41)

> Nenhuma retratação é revertida aqui. `R-05` e `R-06` continuam válidas como
> retratações. O que se corrige é **o que está escrito sobre elas**.

---

## 1. `R-05` — fonte RECUPERADA, coluna Evidência pode sair de `—`

**Origem localizada:** `brain/concluidas/padroes_nao_lineares/`, datada de
2026-05-11 (descoberta, red team e retratação na mesma sequência do
`LOG_PESQUISA.md`, linhas 333–475).

| artefato | papel |
| --- | --- |
| `codigo/pesquisas/_concluidas/padroes_nao_lineares/codigos/coord_multiplicativas.cpp` | produziu o "67×" original |
| `.../codigos/red_team_logspace.cpp` | 1ª rodada de red team — concluiu "genuíno" (falso negativo) |
| `.../codigos/diagnostico_im_fonte.cpp` | teste de jittering que **gerou** a retratação |
| `concluidas/padroes_nao_lineares/LOG_PESQUISA.md:344` | tabela de origem do `67×` |
| `concluidas/padroes_nao_lineares/LOG_PESQUISA.md:465` | origem do `99,8%` |

**`99,8%` confere:** `(0,43 − 0,001)/0,43 = 99,77%`. Quantidade: fração da
informação mútua **intra-spoke** que era artefato — I.M. medida 0,43 bits,
dependência sequencial genuína 0,001 bits. Colapso sob jitter σ=0,1 (0,41→0,09) e
sob embaralhamento (0,001→0,0002), que são os controles 1 e 2 do §27.

### 1.1 Dois defeitos menores na redação, ambos §43

**(a) A linha pareia duas medições diferentes.** O `67×` é da I.M. **lag-1**
(aditivo 0,002 bits × multiplicativo 0,125 bits). O `99,8%` é da I.M.
**intra-spoke** (0,43 → 0,001). São quantidades distintas, apresentadas como se
fossem a mesma. A redação corrigida deve nomear cada uma.

**(b) A razão não é recomputável dos algarismos publicados.** `0,125 / 0,002 =
62,5×`, não `67×`. Isso **não** indica erro — é consistente com arredondamento
(ex.: `0,1250 / 0,001866 = 67,0`) —, mas viola a exigência de auto-consistência do
§43 item 3. Corrige-se publicando os valores com algarismos suficientes.

**Classificação §46.2:** hoje ⏳ **PENDENTE**; vira ✅ **CONFIRMADA** com **uma
execução** de `diagnostico_im_fonte.cpp` com a saída salva. Os três `.cpp` existem
e são recompiláveis; o que falta é o log bruto — os números só existem como prosa.
É a retratação mais barata de promover do acervo inteiro.

---

## 2. `R-06` — a acusação de "Fabricado" **não** se sustenta na aritmética

### 2.1 `3.62M` está confirmado, e está mal rotulado

Duas fontes independentes (`sonda_rh_janela.cpp` e `sonda_rh_ultra.cpp`,
resultados em `pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_janela.md:19`
e `resultado_sonda_rh_ultra.md:17`) registram `3.62M` na coluna **"π na janela"**.

O método é crivo segmentado numa **janela local de 10⁸ centrada em 10¹²**, não uma
contagem cumulativa. **Verificação independente feita nesta proposta:**

```txt
10⁸ / ln(10¹²) = 3.619M   ✓ bate com o medido
π(10¹²)        = 37.607.912.018  (≈ 3,76×10¹⁰)
```

Ou seja: **o texto da própria retratação descreve mal o valor correto.** Ele diz
*"5.38M primos em 10¹² … correto: 3.62M"*, sugerindo contagem cumulativa; `3.62M`
é π numa **janela de 10⁸**. É exatamente a anatomia do §43 — número certo, rótulo
errado — desta vez dentro da correção, não do claim.

### 2.2 O `5.38M` é compatível com um bug de logaritmo, não com invenção

`5.38M` não aparece em **nenhum** script, resultado ou log do repositório — só no
texto da retratação, replicado em 9 lugares. Mas a aritmética aponta uma origem
concreta:

```txt
10⁸ / ln(10⁸)   = 5.429M      ← usar o log da JANELA em vez do log do CENTRO
razão 5.38/3.62 = 1,486
ln(10¹²)/ln(10⁸)= 1,500       ← razão prevista por esse bug
```

A razão observada fica a **0,9%** da razão prevista pela troca de logaritmo. Um
número inventado não cai a menos de 1% de um erro de cálculo específico e
plausível. **A leitura mais econômica é bug honesto** — usar `ln(janela)` onde
cabia `ln(centro)` é o erro clássico dessa conta.

⚠️ Não é prova: `5.429M` não é exatamente `5.38M`. Fica como **hipótese
sustentada por aritmética**, pendente do script original, que não foi localizado.

### 2.3 Consequência para as duas redações divergentes

| documento | causa registrada | sustentação |
| --- | --- | --- |
| `RETRACTIONS.md:9`, `REGISTRY.md:225` + 5 outros | **"Fabricado"** | nenhuma — o número não aparece em código nem log |
| `brain/README.md:207` | **"contagem inválida devido a sobreposição CRT local"** | frase não aparece em nenhum log/código; **mas a direção (bug, não invenção) é a que a aritmética apoia** |

Contagem de documentos **não é evidência**: sete documentos repetem "Fabricado",
e nenhum deles traz lastro. O README está sozinho e também sem lastro para o
mecanismo específico que cita ("sobreposição CRT"), mas acerta a categoria.

**A correção proposta não escolhe nenhuma das duas:** registra
**"causa indeterminada; evidência aritmética favorece erro de cálculo (log da
janela), não fabricação"**.

> **Por que isto importa mais que higiene.** "Fabricado" é acusação de má conduta
> — no registro de pesquisa do próprio autor, num documento append-only, replicada
> em nove lugares incluindo o dashboard público (`index.html`) e o grafo
> (`graph.json`). Manter uma acusação dessas sem lastro, quando a aritmética
> aponta erro honesto, é o tipo de dano que o §43 existe para evitar. A direção da
> correção é a segura: **reduz** uma acusação, não promove um resultado.

---

## 3. Enação proposta (só após aprovação no chat)

Nada aqui **reescreve** linha datada — §43 e a regra append-only do
`RETRACTIONS.md` mandam **clarificar com nota**.

1. **`REGISTRY.md` §3, linha `R-05`** — preencher a coluna Evidência, hoje `—`:
   `padroes_nao_lineares/LOG_PESQUISA.md:344,465; coord_multiplicativas.cpp; red_team_logspace.cpp; diagnostico_im_fonte.cpp (§27 jitter+shuffle)`.

2. **`REGISTRY.md` §3, linha `R-06`** — preencher Evidência com:
   `⚠️ P-018: causa INDETERMINADA. "5.38M" sem fonte no repositório; "3.62M" = π em janela de 10⁸ centrada em 10¹² (sonda_rh_janela.cpp, sonda_rh_ultra.cpp), NÃO contagem cumulativa. Aritmética favorece bug de logaritmo (10⁸/ln(10⁸)=5.429M) sobre fabricação`.

3. **`RETRACTIONS.md`** — acrescentar **ao final** (append-only) um bloco de nota
   `# NOTA P-018 (02/ago/2026)` cobrindo os itens 1 e 2, **sem tocar** nas linhas
   `R-05` e `R-06` originais.

4. **`brain/README.md:207`** — alinhar com a redação indeterminada. ⚠️ **§11: o
   agente não modifica README sem autorização explícita** — por isso está aqui e
   não foi feito.

5. **`index.html` e `data/graph.json`** — as duas cópias de `R-06` dizem
   "Fabricado". O `graph.json` é regenerado por `rebuild_db.js` a partir do
   REGISTRY; o `index.html` tem a lista **hardcoded** e precisa de edição manual.
   Registrar isso: é uma cópia de dado de retratação fora da SSoT, que não se
   atualiza sozinha.

6. `node obsidian/scripts/audit.js` após cada passo (§40); `rebuild_db.js` ao fim.

---

## 4. Red Team desta proposta (§29)

**O argumento do bug de logaritmo pode estar errado?** Pode. `5.429M ≠ 5.38M`
(0,9%). Outras origens produzem valores próximos e não foram descartadas. Por isso
a proposta pede **"indeterminado"**, não "bug" — trocar uma afirmação sem lastro
por outra sem lastro não seria ganho.

**Risco de estar reabilitando um número ruim?** Nenhum: `5.38M` continua retratado.
Só se discute **por que** estava errado.

**A recuperação de `R-05` pode ser ilusória?** O risco é os `.cpp` de hoje não
serem os que geraram os números de mai/2026 — não há histórico incremental no git
(15 commits; tudo veio no baseline). Por isso `R-05` só vira ✅ CONFIRMADA **após
execução com saída salva**, não pela mera existência dos arquivos.

**Conclusão:** aprovar as anotações; manter as duas retratações; promover `R-05` a
CONFIRMADA quando o log bruto existir.

---

## 5. Decisão pedida ao dono

Aprovar a enação da §3 — ou recusar com motivo. Sem aprovação, nada entra no
`REGISTRY`, `RETRACTIONS.md`, `README.md` ou `brain.db` (§41).

## obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_janela.md

# Sonda RH por Janela — var/mean² LOCAL até 10¹⁴

> **Data:** 2026-05-08
> **Código:** `codigo/sonda_rh_janela.cpp`
> **Método:** Janelas de 10⁸ números ao redor de cada escala-alvo
> **Tempo:** 3.6s total (vs 242s para streaming 10¹¹)

---

## Dados medidos

| Escala | var/mean² | gap médio | max gap | π na janela |
|--------|----------|-----------|---------|-------------|
| 10⁶ | 0.726 | 17.66 | 220 | 5.10M |
| 10⁸ | 0.734 | 18.37 | 222 | 5.44M |
| 10⁹ | 0.758 | 20.72 | 252 | 4.83M |
| 10¹⁰ | 0.779 | 23.03 | 320 | 4.34M |
| **10¹¹** | **0.794** | 25.33 | 334 | 3.95M |
| **10¹²** | **0.809** | 27.63 | 352 | 3.62M |
| **10¹³** | **0.821** | 29.93 | 402 | 3.34M |
| **10¹⁴** | **0.832** | 32.22 | 414 | 3.10M |

---

## Fit assintótico com 9 pontos (10⁶ a 10¹⁴)

| Modelo | RMSE | L estimado |
|--------|------|-----------|
| R = L - a/ln(x) | 0.01252 | **0.907** |
| R = L - a/ln(ln(x)) | 0.01114 | **1.188** |
| R = L - a×x^(-α) | **0.00633** | **1.274** |

### Observação crítica

Os modelos NÃO concordam no valor de L:
- Modelo 1 (conservador): L = 0.907 — saturação abaixo de 1
- Modelo 4 (intermediário): L = 1.188 — saturação acima de 1
- Modelo 3 (melhor fit): L = 1.274 — saturação bem acima de 1

O melhor fit (RMSE 2× menor) é o modelo de potência fracionária
com α = 0.013, que sugere convergência **muito lenta** para L > 1.

### O que L > 1 significaria

Se var/mean² → L > 1 para x → ∞:
- Os gaps entre primos têm dispersão **superpoisson**: mais variação
  do que um processo aleatório independente com mesma densidade.
- Isso é fisicamente esperado: primos são correlacionados pela
  estrutura multiplicativa (não são pontos aleatórios independentes).
- Consistente com RH — a correlação vem dos zeros da zeta.

### O que L < 1 significaria

Se var/mean² → L < 1:
- Gaps mais regulares que Poisson.
- Sugeriria uma força "repulsiva" entre primos.
- Também consistente com RH.

### Formulação honesta

> Com 9 pontos de 10⁶ a 10¹⁴, a métrica var/mean² cresce
> monotonicamente de 0.726 para 0.832. O melhor modelo assintótico
> sugere possível saturação em L ≈ 1.27 (convergência lenta), mas
> a discordância entre modelos (L entre 0.91 e 1.27) indica que
> o limite assintótico ainda é incerto.
>
> O comportamento é compatível com o regime previsto sob RH em
> todas as escalas observadas.

---

## Comparação com dados cumulativos (streaming)

| Escala | R streaming | R janela | Diferença |
|--------|------------|---------|-----------|
| 10⁹ | 0.753 | 0.758 | +0.005 |
| 10¹⁰ | 0.774 | 0.779 | +0.005 |
| 10¹¹ | 0.792 | 0.794 | +0.002 |

A medição por janela LOCAL dá valores ~0.003-0.005 maiores que
a medição cumulativa (0..x). Isso é esperado: a medição cumulativa
inclui escalas menores que "diluem" o valor.

Os dados por janela representam o comportamento LOCAL em cada escala
e são mais apropriados para fit assintótico.

---

## Dados necessários para resolver a ambiguidade

| Escala | Mod 1 (L=0.91) | Mod 3 (L=1.27) | Diferença |
|--------|---------------|---------------|-----------|
| 10¹⁵ | 0.825 | 0.856 | 3.1% |
| 10²⁰ | 0.846 | 0.906 | 6.0% |
| 10³⁰ | 0.867 | 0.990 | 12.3% |

A escala 10²⁰ já distinguiria os modelos com ~6% de diferença.
Infelizmente, essa escala requer crivos astronômicos (10²⁰ números),
mas a técnica de janela poderia funcionar se tivéssemos primos
até √(10²⁰) = 10¹⁰ (~455M primos de crivo).

## obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_ultra.md

# Sonda RH Ultra — var/mean² até 10¹⁹ (RESULTADO DEFINITIVO)

> **Data:** 2026-05-08
> **Código:** `codigo/sonda_rh_ultra.cpp`
> **Base de crivo:** 455M primos até 10¹⁰ (1.25 GB bitset, 88s geração)
> **Janelas:** 10⁸ números cada, de 10¹⁰ a 10¹⁹
> **Tempo:** 133s total

---

## Dados medidos (10 pontos, 10¹⁰ a 10¹⁹)

| Escala | var/mean² | gap médio | max gap | π janela | tempo |
|--------|----------|-----------|---------|----------|-------|
| 10¹⁰ | 0.77876 | 23.03 | 320 | 4.34M | 2.5s |
| 10¹¹ | 0.79382 | 25.33 | 334 | 3.95M | 4.2s |
| 10¹² | 0.80936 | 27.63 | 352 | 3.62M | 4.5s |
| 10¹³ | 0.82069 | 29.93 | 402 | 3.34M | 4.5s |
| 10¹⁴ | 0.83214 | 32.22 | 414 | 3.10M | 4.6s |
| 10¹⁵ | 0.84096 | 34.53 | 490 | 2.90M | 4.8s |
| 10¹⁶ | 0.84875 | 36.84 | 532 | 2.71M | 4.7s |
| 10¹⁷ | 0.85585 | 39.17 | 630 | 2.55M | 4.9s |
| 10¹⁸ | 0.86363 | 41.43 | 558 | 2.41M | 5.2s |
| **10¹⁹** | **0.86951** | 43.73 | 660 | 2.29M | 5.2s |

---

## Fit: R = L - a/ln(x) — RMSE = 0.00084

```
R(x) = 0.9696 - 4.4287/ln(x)

RMSE = 0.00084 ← erro SUBMILÉSIMO
R² ≈ 0.9997 ← fit quase perfeito
```

### Resíduos do fit (previsão - observado)

| Escala | R obs | R pred | Erro |
|--------|-------|--------|------|
| 10¹⁰ | 0.7788 | 0.7773 | -0.0015 |
| 10¹¹ | 0.7938 | 0.7947 | +0.0009 |
| 10¹² | 0.8094 | 0.8093 | -0.0000 |
| 10¹³ | 0.8207 | 0.8216 | +0.0010 |
| 10¹⁴ | 0.8321 | 0.8322 | +0.0001 |
| 10¹⁵ | 0.8410 | 0.8414 | +0.0004 |
| 10¹⁶ | 0.8487 | 0.8494 | +0.0006 |
| 10¹⁷ | 0.8558 | 0.8565 | +0.0006 |
| 10¹⁸ | 0.8636 | 0.8627 | -0.0009 |
| 10¹⁹ | 0.8695 | 0.8684 | -0.0011 |

**Erro máximo: 0.0015 (1.5 milésimos!)**

O modelo R = L - a/ln(x) descreve os dados com precisão de 0.2%.

---

## Extrapolações

| Escala | R previsto |
|--------|-----------|
| 10²⁰ | 0.873 |
| 10³⁰ | 0.905 |
| 10⁵⁰ | 0.931 |
| 10¹⁰⁰ | 0.950 |
| 10²⁰⁰ | 0.960 |
| **∞** | **0.970** |

---

## O que L = 0.970 significa

### Interpretação estatística

var/mean² = 0.970 < 1.0 indica que os gaps entre primos são
**ligeiramente sub-Poissonianos**: menos dispersos do que um
processo aleatório puro.

Isso é consistente com:
- **Repulsão entre primos:** primos "evitam" ficar muito juntos
  ou muito separados (viés de Lemke Oliver confirma isso)
- **Correlações via zeros da zeta:** os zeros induzem uma
  estrutura sutil que torna a distribuição mais regular que puro acaso
- **RH:** a distribuição é "tão regular quanto possível"

### Comparação com literatura

O modelo de Cramér original assume var/mean² → 1 (Poisson puro).
Variantes corrigidas (Cramér-Granville, Maier) sugerem desvios
logarítmicos. Nosso L = 0.970 é compatível com uma correção
sub-logarítmica da heurística de Cramér.

---

## Respondendo à pergunta: é um platô?

Os incrementos:
```
Δ(10¹⁰→10¹¹): +0.0151
Δ(10¹¹→10¹²): +0.0155
Δ(10¹²→10¹³): +0.0113
Δ(10¹³→10¹⁴): +0.0115
Δ(10¹⁴→10¹⁵): +0.0088
Δ(10¹⁵→10¹⁶): +0.0078
Δ(10¹⁶→10¹⁷): +0.0071
Δ(10¹⁷→10¹⁸): +0.0078
Δ(10¹⁸→10¹⁹): +0.0059  ← MAIS BAIXO
```

**Não é um platô em R** — R continua crescendo.
**É um platô nos incrementos** — Δ se estabilizou em torno de
0.007±0.001 entre 10¹⁵ e 10¹⁸, mas CAIU para 0.006 em 10¹⁹.

O modelo R = L - a/ln(x) prevê:
```
Δ(10ⁿ→10ⁿ⁺¹) ≈ a × ln(10) / (n × (n+1) × ln²(10))
            ≈ 4.43 / (n × (n+1) × 5.30)
```

Para n=18→19: Δ_pred = 4.43/(18×19×5.30) = 0.0024
Para n=19→20: Δ_pred = 4.43/(19×20×5.30) = 0.0022

O modelo prevê que os incrementos continuam diminuindo — **não é
um platô real**, apenas a convergência lenta de 1/ln(x).

---

## Conclusão

> Com 10 pontos de 10¹⁰ a 10¹⁹ (10 ordens de magnitude, 30M primos
> amostrados), a métrica var/mean² é extremamente bem descrita por:
>
> **R(x) = 0.9696 - 4.4287/ln(x)**   (RMSE = 0.00084)
>
> O limite assintótico estimado é **L ≈ 0.970** (sub-Poissoniano),
> sugerindo que os primos possuem uma regularidade intrínseca
> ligeiramente maior que pontos aleatórios independentes.
>
> Este comportamento é compatível com RH e com modelos refinados
> da heurística de Cramér. Nenhuma anomalia foi detectada.
>
> **Forte evidência computacional de compatibilidade com RH.**

## obsidian/brain/pesquisas/ponte_mat_cs/revisao_completa.md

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
atualizado_em: 2026-08-15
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

## obsidian/brain/README.md

# Projeto de Pesquisa: Teoria Analítica e Computacional dos Números Primos
*(Laboratório de Matemática Computacional — Maio 2026)*

## Resumo Executivo
Este repositório documenta um esforço de pesquisa independente, sistemático e de larga escala focado na interface entre Teoria dos Números, Criptografia e Física Computacional. O projeto estabelece a formulação rigorosa da **Geometria Primorial**, traduzindo propriedades teóricas de hiperespaços (como o Teorema Chinês do Resto e Matrizes de Cayley) em arquiteturas de computação de altíssimo desempenho. 

Atualmente, a pesquisa bifurca-se em **6 objetivos centrais**, mantendo **8 frentes ativas de investigação teórica**. O projeto acumula mais de 100 experimentações empíricas em linguagens nativas de alto desempenho e rotinas massivamente paralelizáveis. A integridade científica é governada por um rígido protocolo de avaliação "Red Team", que filtra rigorosamente artefatos probabilísticos.

---

## Estrutura do Diretório (Atualizada)

```text
obsidian/brain/
├── README.md                      ← Este documento
├── REGISTRY.md                    ← ⭐ Single Source of Truth (Claims, Fronteiras, Retratações)
├── descobertas/PESQUISA.md               ← Documento mestre de descobertas das frentes ativas
├── ROADMAP.md                     ← Roadmap de desenvolvimento a longo prazo
├── catalogo_tecnicas.md           ← Fundamentos de técnicas teóricas e hardware
├── codigo/                        ← Código-fonte referenciado e validado (507 arquivos)
├── concluidas/                    ← Pesquisas encerradas (Coord. Primoriais, Motor Binário, etc.)
├── descobertas/                   ← Descobertas catalogadas
├── fronteiras/                    ← Frentes de pesquisa ativas (F-01..F-14)
├── objetivos/                     ← Projetos estruturais consolidados (Obj 1 a 6)
│   ├── obj_1_geracao_primos/      ← Crivos determinísticos de altíssimo desempenho
│   ├── obj_2_verificacao_primalidade/ ← Algoritmos preditivos CRT O(1)
│   ├── obj_3_fatoracao_semiprimos/← Fatoradores híbridos CPU/GPU
│   ├── obj_4_ecdlp_curvas/        ← Criptoanálise em secp256k1 e Puzzle 135
│   ├── obj_5_fisica_termodinamica/← Correlação primos ↔ física fundamental
│   └── obj_6_riemann_hypothesis/  ← Framework formal da Primorial Dilation (RH)
├── pesquisas/                     ← Frentes ativas de validação experimental e laboratórios
│   ├── complexidade_np_bacias_crt/
│   ├── ponte_mat_cs/              
│   ├── primos_curva_eliptica/     
│   ├── primos_gaps/               
│   ├── teoria_rh/                 
│   └── uniformidade_tensorial_vaughan/
└── shared/                        ← Bibliotecas comuns, teorias fundacionais e referências
    ├── teorias/                   ← 39 documentos canônicos (Evergreen)
    ├── algoritmos/                ← Algoritmos validados
    └── referencias/               ← Literatura externa (papers, bibliografias)
```

---

## Estado Atual dos Objetivos de Pesquisa

Abaixo, os resultados sintetizados de cada um dos 6 macro-objetivos de engenharia e modelagem da pesquisa.

### Objetivo 1: Geração Determinística de Primos
**Status: ✅ ALCANÇADO**
Construção de crivos de altíssima performance utilizando a estrutura algébrica da Roda Primorial.
* **Resultados:** Arquiteturas como `SpokeBitElevationFracV3` rivalizam competitivamente com o estado da arte (`primesieve`), superando a referência ouro em escalas massivas (como 2T e 5T) pela mitigação da latência de cache. O algoritmo de fusão Cayley atinge $0.71\times$ do tempo do *primesieve* em domínio best-of-5.
* **Prova de Código:** [SpokeBitElevationFracV3.c](codigo/spokebit/SpokeBitElevationFracV3.c) | [v11_fusion_cayley.c](codigo/cayley/v11_fusion_cayley.c)

### Objetivo 2: Verificação de Primalidade O(1)
**Status: ✅ ALCANÇADO (Com Limites de Memória)**
Modelagem computacional de formulações estáticas. Determina se um número é primo via tabelas O(1) ancoradas no Teorema Chinês do Resto.
* **Resultados e Limitações:** O motor atinge latência microscópica (`1.7 ns`), com *speedup* de 247× sobre Miller-Rabin. **Contudo**, a abordagem é estritamente vinculada à memória: a pré-computação do bitmap exige espaço exponencial relativo à densidade da roda primorial usada. É perfeito para segmentos de pesquisa ultradensa, mas impraticável como teste universal de primalidade para inteiros de tamanho criptográfico arbitrário.
* **Prova de Código:** [crt_primality_extensive.c](codigo/crt_primality_extensive.c)

### Objetivo 3: Fatoração Híbrida de Semiprimos
**Status: ✅ ALCANÇADO (Eficaz em Chaves Específicas)**
Fatoração via Método Geométrico de Fermat ($N = A^2 - B^2$) restrito a grupos de inversão de Cayley.
* **Resultados e Limitações:** A topologia restritiva da matriz primorial aniquila **~98%** do espaço de busca em matrizes vulneráveis. Motores *Torus* aniquilaram chaves RSA fracas de 39 dígitos em milissegundos. **Contudo**, o ataque baseia-se fortemente na vizinhança topológica da raiz quadrada. Para chaves modernas geradas corretamente (onde P e Q habitam domínios distantes e caóticos), a redução para sub-exponencial não é suficiente para quebrar chaves de 2048-bits sem clusters hiper-massivos.
* **Prova de Código:** [fatorador_crt_omp.c](codigo/fatorador_crt_omp.c) | [v32_rsa_cuda.cu](codigo/v32_rsa_cuda.cu)

### Objetivo 4: Topologia Aplicada ao ECDLP (Bitcoin Puzzle)
**Status: 🟡 EM EXPANSÃO (Gargalo Escalável no 135-bits)**
Aceleração de colisão em curvas secp256k1 usando hiperplanos tensores primoriais.
* **Resultados e Limitações:** Concluímos quebras reais nos Puzzles 45 (7s) e 66 (4 min). **A realidade sobre o 135-bits:** O motor V56 Kangaroo está em validação técnica e consegue atingir mais de 20 milhões de saltos/s. Porém, a escala de 135-bits é computacionalmente colossal. Uma única GPU RTX 3050 não é estatisticamente viável para encontrar a chave sem a orquestração de um *grid/cluster* massivo distribuído. O que temos é um *blueprint* determinístico, mas requer hardware exponencial.
* **Prova de Código:** [v45_kangaroo_ultimate_135.cu](codigo/v45_kangaroo_ultimate_135.cu) | [v47_algebraic_elevation.cu](codigo/v47_algebraic_elevation.cu)

### Objetivo 5: Teoria Termodinâmica e Entropia dos Primos
**Status: 🟢 MADURO (Modelo Empírico, Não Causal)**
Formalização de análogos termodinâmicos aplicados à distribuição sequencial de números primos.
* **Resultados e Limitações:** Comprovamos a diminuição harmônica da Entropia de Shannon e mapeamos um comportamento que mimetiza o resfriamento de gases (Primon Gas de Julia-Spector) aliada à Lei de Bekenstein. **Entretanto**, este modelo é estritamente heurístico-físico. Ele descreve o *comportamento analítico* com extrema precisão, mas não constitui uma derivação aritmética ou topológica estrita para a formação mecânica dos primos.
* **Documentação Teórica:** `objetivos/obj_5_fisica_termodinamica/`

### Objetivo 6: Hipótese de Riemann (RH) — Framework Primorial Dilation
**Status: 🟢 EM FOCO PRINCIPAL (Teorema Condicional)**
Modelo de ponte geométrica abordando o limite de erro do agrupamento analítico.
* **Resultados e Limitações:** Foi validado matematicamente que a Roda Primorial possui rigidez elástica que impede um "Falso Zero" na reta não-crítica ($\sigma > 1/2$), pois a perturbação $O(x^\sigma)$ violaria as fronteiras rígidas do CRT. **A honestidade acadêmica exige afirmar:** Isto é um framework **condicional**. Prova a coerência com a Hipótese de Riemann baseada na identidade de Gallagher e variância tensorial, mas falta a união da prova em álgebra estrita requerida pela academia rigorosa para resolver o Problema do Milénio formalmente.
* **Documentação Teórica:** `objetivos/obj_6_riemann_hypothesis/` e preprint `paper_primorial_dilation.md`

---

## 🏆 Benchmarks e Recordes Computacionais

*(Hardware de Referência: CPU Intel i5-13420H 12-threads, NVIDIA RTX 3050. Testes realizados em ambiente otimizado OMP C/C++ usando `best-of-5`).*

### 1. Geração de Primos (Domínios de 5 a 15 Terabytes)
Comparativo absoluto de extração primorial (Obj 1) contra o estado da arte (`primesieve` 12.4 compilado de fonte com as mesmas flags `-O3 -march=native -mavx2 -fopenmp`).

**A Fronteira de 5T ($5 \times 10^{12}$):**
| Algoritmo                              | Melhor Tempo | **vs Primesieve**          |
| -------------------------------------- | ------------ | -------------------------- |
| 🥇 **WaveBitCayleyFusion**             | **191.480s** | **0.72× 🏆🏆 (REI DO 5T)** |
| **SpokeBitElevationFrac (Monolítico)** | 198.009s     | **0.74× 🏆 (ESMAGA PS)**   |
| **SpokeBitElevationFracV3 (Janela)**   | 252.833s     | **0.95× 🏆 (VENCE PS)**    |
| Primesieve (Referência)                | 267.124s     | 1.00×                      |

**A Barreira dos 10T ($10 \times 10^{12}$) — Onde o Primesieve Vence:**
*Demonstração de resiliência suprema do estado da arte na gestão de memória.*
| Algoritmo                              | Melhor Tempo | **vs Primesieve**  |
| -------------------------------------- | ------------ | ------------------ |
| 🥇 **Primesieve (Referência)**         | **430.736s** | **1.00× (VENCEU)** |
| **WaveBitCayleyFusion**                | 438.843s     | 1.02×              |
| **SpokeBitElevationFrac (Monolítico)** | 452.413s     | 1.05×              |
| **SpokeBitElevationFracV3 (Janela)**   | 472.431s     | 1.10×              |

> **O Retorno do Rei:** Honrando o Protocolo Red Team, assumimos que na barreira dos 10 Terabytes o motor industrial do `primesieve` retoma a liderança absoluta. Enquanto as nossas arquiteturas Cayley e SpokeBit começam a ser severamente penalizadas pelo gargalo do barramento de RAM/L3 na movimentação de matrizes colossais em memória, o *primesieve* escala de forma assombrosa mantendo uma coesão térmica inquebrável, fechando a prova em formidáveis 430 segundos.

**O Crossover Híbrido Extremo (10T vs 15T):**
*A inversão de eficiência onde a roda gigante (510510) aniquila a roda clássica em 15T.*
| Algoritmo                     | Roda Primorial | 10T ($10 \times 10^{12}$) | 15T ($15 \times 10^{12}$) |
| ----------------------------- | -------------- | ------------------------- | ------------------------- |
| 🥇 **WaveBitCayleyFusion**    | 30030          | **550.43s**               | 740.29s                   |
| 🥇 **WaveBitCayleyFusion V2** | 510510         | 579.60s                   | **698.65s (Vencedor)**    |

### 2. Criptoanálise ECDLP (Bitcoin Puzzles)
Quebras documentadas dos desafios reais de secp256k1 (Obj 4) baseadas nas arquiteturas do *Aetheris Kangaroo* (V30–V49).

| Puzzle    | Motor                 | Arquitetura / Pipeline                  | Tempo Real        | Velocidade / Situação    |
| --------- | --------------------- | --------------------------------------- | ----------------- | ------------------------ |
| **45-bit**| **V45** Kangaroo      | Tensor GPU / Batch Inversion            | **7s**            | 21.0M j/s (🔑 Recuperada)|
| **45-bit**| **V47** Elev. Cúbica  | Peneira Algébrica CRT O(N/P) GPU        | **30s**           | 11.6B eq/s (🔑 Full)     |
| **66-bit**| **V30** Kangaroo      | Kangaroo Batch_Inv (K=64)               | **245s** (~4 min) | 🥇 Vencedor Absoluto     |

### 3. Fatoração de Semi-Primos (RSA)
Ataques focados no Método de Fermat usando geometria primorial, superando o motor clássico *YAFU* em alvos enviesados (Obj 3). Alvo de **39 dígitos** e 100M iterações.

| Motor                           | Base Primorial       | Tempo Puro Execução | Aceleração vs YAFU |
| ------------------------------- | -------------------- | ------------------- | ------------------ |
| **YAFU (Estado da Arte)**       | —                    | 0.044s              | 1×                 |
| **Torus V32 (Ataque GPU)**      | **$P_7\#$ (510510)** | **0.004s**          | **11× Superior**   |
| **CRT Paralelo OMP (CPU Zero-Mem)** | **$P_9\#$ (3.2B)**   | **0.023s**          | **1.9× Superior**  |

---

## Resumo das Pesquisas Ativas (Frentes A-H)
As áreas de vanguarda não consolidadas em objetivos fixos decorrem na pasta `pesquisas/`, cobrindo as seguintes frentes em 2026:

| Frente | Tema e Foco Analítico | Código Relevante |
|:------:|-----------------------|------------------|
| **A** | **Uniformidade Tensorial ($C_k = O(k \log k)$)**: Cadeia fechada da identidade algébrica usando Vaughan, Large Sieve e modelos Gaussianos. | `codigo/large_sieve_primorial.cpp`<br>`codigo/quarto_momento_prova.cpp` |
| **B** | **Curvas Elípticas CM**: Lei universal do Ressonador. Artigo formal em redação. | `codigo/np_cm_transition.cpp`<br>`codigo/funcao_L.cpp`<br>`codigo/schoof.js` |
| **C** | **Transição de Fase NP**: Delimitação de barreiras SAT→UNSAT em cascatas CRT. | `codigo/analise_z2.py`<br>`codigo/orquestrador_transicao_fase.py` |
| **D** | **Bitcoin Puzzle 135**: Desenvolvimento intenso de pipelines criptográficos massivos (V56). | `codigo/v45_kangaroo_ultimate_135.cu`<br>`codigo/v43_puzzle135_spokebit_blocks.cu` |
| **E** | **Coordenadas Primoriais**: Framework mestre com 58 resultados empíricos que sustenta os motores das Frentes A e C. | `codigo/crt_generator_v3.c`<br>`codigo/cramer_crt.cpp` |
| **F** | **Ponte Matemática ↔ Ciência da Computação**: Auditoria das relações Riemannianas baseada no uso de zeros explícitos e avaliação estrita de dualidades. | `codigo/termometro_m2.cpp`<br>`codigo/red_team_rh.cpp` |
| **F+H**| **Duplicação de Selberg e Zeros GUE**: Exploração do termômetro de flutuação e distribuição em escada quântica. | `codigo/weil_w0_v4.cpp`<br>`codigo/duplicacao_final.cpp` |
| **G** | **Motor Binário & Primos Gaps**: Escalonamento de bacias no processamento analítico com uso de limites elásticos da modularidade. | `codigo/ressonador_gaps.cpp`<br>`codigo/solver_bs_multi.py` |
| **H** | **Teoria RH Avançada**: Extensão prática do Objetivo 6 abordando limites termodinâmicos e de dispersão sob o "gap de circularidade". | `codigo/validacao_forte_rh.cpp`<br>`codigo/sonda_rh_ultra.cpp` |

> **Consultar `descobertas/PESQUISA.md` para visualizar as métricas cruzadas, deduções pontuais e erratas de falseabilidade ("Red Team") destas frentes de investigação.**

---

## Referências e Bibliografia Acadêmica de Suporte

A validade da modelagem desta pesquisa assenta nos limiares estabelecidos pela literatura fundamental em Teoria Analítica dos Números e correlações modernas com a Física. Documentação complementar pode ser encontrada em: [`shared/referencias/referencias.md`](shared/referencias/referencias.md).

* **Hardy, G. H. & Wright, E. M.** — *An Introduction to the Theory of Numbers*. (Limites de Mertens, Função de Euler $\varphi$).
* **Bober, J., Goldmakher, L., Granville, A., & Koukoulopoulos, D. (2018)**. *The distribution of the maximum of character sums*. JEMS. (Referência principal para Frente A — Caudas Duplamente Exponenciais).
* **Lamzouri, Y. (2023)**. *Extreme values of L(1, $\chi$)*. Math. Ann. (TCL para somas de caracteres e termodinâmica extrema do $C_k$).
* **Harper, A. J. (2020)**. *Better than squareroot cancellation for random multiplicative functions*. (Fundamento para a supressão $O(k \log k)$ da Frente A).
* **Kowalski, E. & Sawin, W. (2016)**. *Kloosterman paths and the shape of exponential sums*. (Independência Gaussiana Re/Im na Equação do Large Sieve).
* **Julia, B. (1990)** / **Spector, D. (1990)**. *Statistical mechanics of number theory* (Gás de Primon). Corrobora o postulado do Horizonte de Eventos da Frente F.

---

## 📄 Acervo de Preprints e Artigos (LaTeX / MD)

Os artigos e preprints vivem em `obsidian/artigos/` (fora do brain, pois são **consumidores** do conhecimento, não produtores). Consulte o índice completo em [`../artigos/INDEX.md`](../artigos/INDEX.md).

### Referentes aos Objetivos Principais
* **[01] Verificação de Primalidade O(1):** `../artigos/01_primality_verification/`
* **[02] Crivos SpokeBit (Geração Massiva):** `../artigos/02_spokebit_cascade/`
* **[03] Criptoanálise Primorial (RSA/ECDLP):** `../artigos/03_primorial_cryptanalysis/`
* **[04] Termodinâmica do Gás de Primon:** `../artigos/04_primon_thermodynamics/`
* **[05] Restrição Geométrica (Hipótese de Riemann):** `../artigos/05_riemann_geometric_constraint/`

### Referentes às Frentes Ativas (2026)
* **Frente A (Uniformidade Tensorial):** `../artigos/06_tensorial_uniformity/`
* **Frente B (Curvas CM e Ressonador):** `../artigos/extras/` + `pesquisas/primos_curva_eliptica/`
* **Frente C (Complexidade NP / Bacias CRT):** `../artigos/extras/bacias_compostas_crt/`
* **Frente E (Coordenadas Primoriais):** `../artigos/coordenadas_primoriais/`
* **Frente F+H (Duplicação Selberg):** `../artigos/07_selberg_duplication/`
* **Frente G (Piso de Dispersão / Gaps):** `../artigos/08_piso_dispersao/` *(RETRATADO)*

---

## Integridade Científica: O Protocolo "Red Team" e as Retratações Formais
O processo de formulação desta pesquisa obedece a um rigor interno absoluto onde as heurísticas empíricas devem sobreviver a testes adversariais rigorosos. Nós publicamos abertamente os métodos que falharam sob estresse estatístico para evitar viés de confirmação (*cherry-picking*). 

A taxa de sobrevivência dos modelos criados é de apenas **23%** (8 postulados validados de 35 testados).

### ⚠️ Retratações e Erratas (Ciência Verdadeira)
| # | Afirmação Original (Teoria Inicial) | Retratação / Correção Bruta |
|---|-------------------------------------|-----------------------------|
| 1 | "$\delta > 0$ é viés de seleção" | $\delta_{\text{seleção}}$ é exatamente $0$. O suposto viés era apenas um erro na função `floor()` acoplado com paridade ímpar. |
| 2 | "Conjectura: $\delta \to 0 \implies$ Modelo de Cramér" | Afirmação incorreta. $\delta \to 0$ é um passo trivial decorrente do limite matemático base; não implica a randomização de Cramér. |
| 3 | "CLT $\implies$ Limite Cota $\implies$ Hipótese de Riemann" | Tese refutada. O ruído $\pi(x) - \text{li}(x)$ é primariamente dominado pelas ressonâncias dos zeros, e não derivado estritamente do CLT (Teorema Central do Limite). |
| 4 | "$C_k = O(k)$ como afirmação forte tensorial" | Correção: O ruído crescia via $\beta = 1.38 \implies O(k^{1.4})$. O verdadeiro comportamento é mais brando e instável: oscila como $O(k \log k)$. |
| 5 | "Coordenadas Multiplicativas aceleram Independência em 67×" | **99.8% do efeito** era falso positivo (artefato crasso de discretização das funções). |
| 6 | "Aceleração obteve 5.38M primos filtrados nos primeiros $10^{12}$" | Contagem inválida devido a sobreposição CRT local. O valor correto e revisado foi **3.62M**. |
| 7 | "Os Gaps dos Primos obedecem distribuição estrita do tipo GUE" | O termo global $\Sigma^2(L)$ cresce de forma linear e não logarítmica (violando GUE). Mistura de ruído de Poisson com o fator $S_2$. |

Este modelo documentacional garante que apenas o código funcional, verificável e replicável transacione da teoria abstrata para a engenharia algorítmica documentada neste `README.md`.

*(Laboratório de Matemática Computacional mantido e revisado por Guilherme Farias Lima, Maio de 2026).*

## obsidian/brain/codigo/pesquisas/ponte_mat_cs/codigo/sonda_rh_janela.cpp

// SONDA RH POR JANELA: medir var/mean² em janelas locais
// ============================================================
// Em vez de crivar 0..10^12 inteiro (40 min), crivo apenas uma
// janela de 10^8 números perto de cada escala-alvo.
// Isso dá R_local(x) = var/mean² LOCAL, que converge para o
// mesmo valor assintótico.
//
// g++ -O3 -march=native -std=c++17 sonda_rh_janela.cpp -o sonda_rh_janela.exe
// ============================================================

#include <cstdio>
#include <cstdint>
#include <cstring>
#include <cmath>
#include <vector>
#include <algorithm>
#include <chrono>
using namespace std;
using u8=uint8_t; using u64=uint64_t;

const int RES[8]={1,7,11,13,17,19,23,29};
int r2b[30];

void init_domain(){
    memset(r2b,-1,sizeof(r2b));
    for(int i=0;i<8;i++) r2b[RES[i]]=i;
}

// Crivo segmentado numa janela [lo, lo+window)
// Retorna lista de primos na janela
vector<u64> sieve_window(u64 lo, u64 window, const vector<u64>& small_primes) {
    u64 hi = lo + window;
    u64 len = window / 30 + 2;
    vector<u8> sieve(len, 0xFF);

    // Mask byte 0 se lo == 0 (remover 1)
    if (lo == 0) sieve[0] &= ~1; // remover "1"

    for (u64 p : small_primes) {
        if (p < 7) continue;
        // Se p é grande demais para acertar a janela mais de uma vez por spoke,
        // otimizamos o loop interno
        for (int ri = 0; ri < 8; ri++) {
            u64 pr = p * (u64)RES[ri];
            int bit = r2b[pr % 30];
            if (bit < 0) continue;
            u8 cm = ~(1u << bit) & 0xFF;

            u64 lo_byte = lo / 30;
            u64 first_n = pr;
            if (first_n < lo) {
                u64 period = (u64)p * 30;
                u64 skip = (lo - first_n + period - 1) / period;
                first_n += skip * period;
            }
            if (first_n >= hi) continue;
            u64 byte_start = first_n / 30 - lo_byte;

            for (u64 pos = byte_start; pos < len; pos += p)
                sieve[pos] &= cm;
        }
    }

    // Extrair primos
    vector<u64> result;
    u64 lo_byte = lo / 30;
    for (u64 b = 0; b < len; b++) {
        if (sieve[b] == 0) continue;
        for (int bi = 0; bi < 8; bi++) {
            if (!(sieve[b] & (1u << bi))) continue;
            u64 num = (lo_byte + b) * 30 + RES[bi];
            if (num < lo || num >= hi) continue;
            if (num <= 5) continue;
            result.push_back(num);
        }
    }
    sort(result.begin(), result.end());
    return result;
}

int main() {
    init_domain();
    auto t0 = chrono::high_resolution_clock::now();

    printf("################################################################\n");
    printf("#  SONDA RH POR JANELA — var/mean² local 10⁹..10²⁰            #\n");
    printf("################################################################\n\n");

    // Escalas-alvo
    u64 targets[] = {
        1000000000ULL,            // 10^9
        10000000000ULL,           // 10^10
        100000000000ULL,          // 10^11
        1000000000000ULL,         // 10^12
        10000000000000ULL,        // 10^13
        100000000000000ULL,       // 10^14
        1000000000000000ULL,      // 10^15
        10000000000000000ULL,     // 10^16
        100000000000000000ULL,    // 10^17
        1000000000000000000ULL,   // 10^18
        10000000000000000000ULL,  // 10^19
        // 10^20 precisa de primos até 10^10 = ~5GB RAM
    };
    int n_targets = 11;
    u64 WINDOW = 100000000ULL; // 10^8 números por janela

    // Gerar primos para crivo: precisamos até sqrt(max_target + window)
    u64 max_target = targets[n_targets-1] + WINDOW;
    u64 sqrtMax = (u64)sqrt((double)max_target) + 100;

    printf("  Gerando primos ate sqrt(%.0e) = %llu...\n",
           (double)max_target, (unsigned long long)sqrtMax);

    vector<bool> is_p(sqrtMax+1, true); is_p[0]=is_p[1]=false;
    for (u64 p = 2; p*p <= sqrtMax; p++)
        if (is_p[p]) for (u64 m = p*p; m <= sqrtMax; m += p) is_p[m] = false;

    vector<u64> small_primes;
    for (u64 p = 2; p <= sqrtMax; p++) if (is_p[p]) small_primes.push_back(p);
    printf("  %d primos de crivo gerados.\n\n", (int)small_primes.size());

    printf("%-14s %10s %10s %10s %10s %10s %8s\n",
           "x", "pi_janela", "mean_gap", "var", "var/m^2", "max_gap", "tempo");
    printf("%-14s %10s %10s %10s %10s %10s %8s\n",
           "──────────────", "──────────", "──────────", "──────────",
           "──────────", "──────────", "────────");

    // Resultados para fit
    struct Result { double x; double R; };
    vector<Result> results;

    for (int t = 0; t < n_targets; t++) {
        u64 center = targets[t];
        u64 lo = (center > WINDOW/2) ? (center - WINDOW/2) : 7;
        u64 actual_window = WINDOW;
        if (lo + actual_window < center) actual_window = center - lo + WINDOW/2;

        auto tw0 = chrono::high_resolution_clock::now();
        auto primes = sieve_window(lo, actual_window, small_primes);
        auto tw1 = chrono::high_resolution_clock::now();
        double elapsed = chrono::duration<double>(tw1-tw0).count();

        // Medir gaps
        double sum = 0, sum2 = 0;
        int count = 0, max_gap = 0;
        for (int i = 1; i < (int)primes.size(); i++) {
            int g = (int)(primes[i] - primes[i-1]);
            sum += g; sum2 += (double)g*g; count++;
            if (g > max_gap) max_gap = g;
        }

        double mean = count > 0 ? sum/count : 0;
        double var = count > 0 ? sum2/count - mean*mean : 0;
        double vm = mean > 0 ? var/(mean*mean) : 0;

        printf("%-14llu %10d %10.4f %10.4f %10.6f %10d %7.2fs\n",
               (unsigned long long)center, (int)primes.size(),
               mean, var, vm, max_gap, elapsed);

        results.push_back({(double)center, vm});
    }

    // Fit dos modelos
    printf("\n================================================================\n");
    printf("  FIT ASSINTOTICO com dados de janela\n");
    printf("================================================================\n\n");

    int M = results.size();
    double obs[20];
    for (int i = 0; i < M; i++) obs[i] = results[i].R;

    // Modelo 1: R = L - a/ln(x)
    {
        double best_L, best_a, best_rmse = 1e18;
        for (double L = 0.7; L <= 1.5; L += 0.001) {
            for (double a = 0.0; a <= 15.0; a += 0.01) {
                double se = 0;
                for (int i = 0; i < M; i++) {
                    double pred = L - a / log(results[i].x);
                    double d = pred - obs[i]; se += d*d;
                }
                if (se < best_rmse) { best_rmse = se; best_L = L; best_a = a; }
            }
        }
        best_rmse = sqrt(best_rmse / M);
        printf("  Modelo 1: R = %.6f - %.4f/ln(x)  RMSE=%.8f\n",
               best_L, best_a, best_rmse);

        printf("  Extrapolações: ");
        for (double x : {1e20, 1e50, 1e100})
            printf("R(%.0e)=%.4f  ", x, best_L - best_a/log(x));
        printf("\n  Limite: L = %.6f\n\n", best_L);
    }

    // Modelo 3: R = L - a * x^(-alpha)
    {
        double best_L, best_a, best_alpha, best_rmse = 1e18;
        for (double L = 0.7; L <= 1.3; L += 0.002) {
            for (double a = 0.01; a <= 5.0; a += 0.02) {
                for (double alpha = 0.001; alpha <= 0.2; alpha += 0.001) {
                    double se = 0;
                    for (int i = 0; i < M; i++) {
                        double pred = L - a * pow(results[i].x, -alpha);
                        double d = pred - obs[i]; se += d*d;
                    }
                    if (se < best_rmse) { best_rmse = se; best_L = L; best_a = a; best_alpha = alpha; }
                }
            }
        }
        best_rmse = sqrt(best_rmse / M);
        printf("  Modelo 3: R = %.6f - %.4f * x^(-%.6f)  RMSE=%.8f\n",
               best_L, best_a, best_alpha, best_rmse);

        printf("  Extrapolações: ");
        for (double x : {1e20, 1e50, 1e100})
            printf("R(%.0e)=%.4f  ", x, best_L - best_a*pow(x,-best_alpha));
        printf("\n  Limite: L = %.6f\n\n", best_L);
    }

    // Modelo 4: R = L - a / lnln(x)
    {
        double best_L, best_a, best_rmse = 1e18;
        for (double L = 0.7; L <= 2.0; L += 0.002) {
            for (double a = 0.0; a <= 5.0; a += 0.01) {
                double se = 0;
                for (int i = 0; i < M; i++) {
                    double pred = L - a / log(log(results[i].x));
                    double d = pred - obs[i]; se += d*d;
                }
                if (se < best_rmse) { best_rmse = se; best_L = L; best_a = a; }
            }
        }
        best_rmse = sqrt(best_rmse / M);
        printf("  Modelo 4: R = %.6f - %.4f/lnln(x)  RMSE=%.8f\n",
               best_L, best_a, best_rmse);

        printf("  Extrapolações: ");
        for (double x : {1e20, 1e50, 1e100})
            printf("R(%.0e)=%.4f  ", x, best_L - best_a/log(log(x)));
        printf("\n  Limite: L = %.6f\n\n", best_L);
    }

    auto t1 = chrono::high_resolution_clock::now();
    printf("  Tempo total: %.1f s\n", chrono::duration<double>(t1-t0).count());

    return 0;
}

## obsidian/brain/codigo/pesquisas/ponte_mat_cs/codigo/sonda_rh_ultra.cpp

// SONDA RH JANELA ULTRA — escala 10^20+
// ============================================================
// Gera primos até 10^10 via crivo segmentado (eficiente em memória),
// depois mede var/mean² em janelas de 10^8.
//
// g++ -O3 -march=native -std=c++17 sonda_rh_ultra.cpp -o sonda_rh_ultra.exe
// ============================================================

#include <cstdio>
#include <cstdint>
#include <cstring>
#include <cmath>
#include <vector>
#include <algorithm>
#include <chrono>
using namespace std;
using u8=uint8_t; using u32=uint32_t; using u64=uint64_t;

const int RES[8]={1,7,11,13,17,19,23,29};
int r2b[30];

void init_domain(){
    memset(r2b,-1,sizeof(r2b));
    for(int i=0;i<8;i++) r2b[RES[i]]=i;
}

// Crivo segmentado numa janela [lo, hi=lo+window)
// Mede gaps diretamente sem armazenar todos os primos
struct GapStats {
    double sum, sum2;
    u64 count;
    int max_gap;
    u64 n_primes;
    u64 last_prime;
};

GapStats sieve_and_measure(u64 lo, u64 window, const vector<u32>& small_primes) {
    u64 hi = lo + window;
    u64 lo_byte = lo / 30;
    u64 len = window / 30 + 2;
    vector<u8> sieve(len, 0xFF);

    for (u32 p : small_primes) {
        if (p < 7) continue;
        for (int ri = 0; ri < 8; ri++) {
            u64 pr = (u64)p * (u64)RES[ri];
            int bit = r2b[pr % 30];
            if (bit < 0) continue;
            u8 cm = ~(1u << bit) & 0xFF;

            u64 first_n = pr;
            if (first_n < lo) {
                u64 period = (u64)p * 30;
                u64 skip = (lo - first_n + period - 1) / period;
                first_n += skip * period;
            }
            if (first_n >= hi) continue;
            u64 byte_start = first_n / 30 - lo_byte;

            for (u64 pos = byte_start; pos < len; pos += p)
                sieve[pos] &= cm;
        }
    }

    // Medir gaps in-situ
    GapStats gs = {0,0,0,0,0,0};
    u64 prev = 0;
    for (u64 b = 0; b < len; b++) {
        if (sieve[b] == 0) continue;
        for (int bi = 0; bi < 8; bi++) {
            if (!(sieve[b] & (1u << bi))) continue;
            u64 num = (lo_byte + b) * 30 + RES[bi];
            if (num < lo || num >= hi) continue;
            gs.n_primes++;
            if (prev > 0) {
                int g = (int)(num - prev);
                gs.sum += g;
                gs.sum2 += (double)g * g;
                gs.count++;
                if (g > gs.max_gap) gs.max_gap = g;
            }
            prev = num;
        }
    }
    gs.last_prime = prev;
    return gs;
}

int main() {
    init_domain();
    auto t0 = chrono::high_resolution_clock::now();

    printf("################################################################\n");
    printf("#  SONDA RH ULTRA — var/mean² 10⁹..10²⁰                      #\n");
    printf("################################################################\n\n");

    // Gerar primos até 10^10 via crivo direto
    // vector<bool> é bit-packed: 10^10/8 = 1.25GB
    const u64 SIEVE_LIMIT = 10000000000ULL; // 10^10
    u64 sqrtSL = (u64)sqrt((double)SIEVE_LIMIT) + 1;

    printf("  Gerando primos ate %.0e (%.2f GB para bitset)...\n",
           (double)SIEVE_LIMIT, SIEVE_LIMIT/8.0/1e9);
    fflush(stdout);

    auto ts0 = chrono::high_resolution_clock::now();
    vector<bool> is_p(SIEVE_LIMIT+1, true); is_p[0]=is_p[1]=false;
    for (u64 p = 2; p <= sqrtSL; p++)
        if (is_p[p]) for (u64 m = p*p; m <= SIEVE_LIMIT; m += p) is_p[m] = false;

    // Usar u32 em vez de u64 para economizar memória (primos até 10^10 < 2^32... não, 10^10 > 2^32=4.3e9)
    // Precisamos u64 ou u32 para primos < 10^10? 10^10 > 4.3e9, então u32 não cabe para p > 4.3e9
    // Vamos usar u32 até 4e9 e u64 depois... ou simplesmente u64
    // Na verdade, vou separar: primos < 2^32 em u32, primos >= 2^32 em u64
    vector<u32> primes_small;
    vector<u64> primes_large;
    for (u64 p = 2; p <= SIEVE_LIMIT; p++) {
        if (!is_p[p]) continue;
        if (p < 4000000000ULL) primes_small.push_back((u32)p);
        else primes_large.push_back(p);
    }

    // Liberar a memória do bitset
    { vector<bool> tmp; is_p.swap(tmp); }

    auto ts1 = chrono::high_resolution_clock::now();
    double sieve_time = chrono::duration<double>(ts1-ts0).count();
    printf("  %u primos pequenos + %llu primos grandes. Tempo: %.1fs\n\n",
           (unsigned)primes_small.size(), (unsigned long long)primes_large.size(), sieve_time);

    // Escalas-alvo (precisa sqrt(target) <= SIEVE_LIMIT, portanto target <= SIEVE_LIMIT^2 = 10^20)
    u64 targets[] = {
        10000000000ULL,           // 10^10
        100000000000ULL,          // 10^11
        1000000000000ULL,         // 10^12
        10000000000000ULL,        // 10^13
        100000000000000ULL,       // 10^14
        1000000000000000ULL,      // 10^15
        10000000000000000ULL,     // 10^16
        100000000000000000ULL,    // 10^17
        1000000000000000000ULL,   // 10^18
        10000000000000000000ULL,  // 10^19
    };
    int n_targets = 10;
    u64 WINDOW = 100000000ULL; // 10^8

    printf("%-16s %10s %10s %10s %10s %10s %8s\n",
           "x", "pi_janela", "mean_gap", "var", "var/m^2", "max_gap", "tempo");
    printf("%-16s %10s %10s %10s %10s %10s %8s\n",
           "────────────────", "──────────", "──────────", "──────────",
           "──────────", "──────────", "────────");

    struct Result { double x; double R; };
    vector<Result> results;

    for (int t = 0; t < n_targets; t++) {
        u64 center = targets[t];
        u64 lo = center - WINDOW/2;

        auto tw0 = chrono::high_resolution_clock::now();

        // Sieve with small primes only first
        auto gs = sieve_and_measure(lo, WINDOW, primes_small);

        // Also sieve with large primes
        // For primes > 4e9, each hits the window at most once per residue
        u64 lo_byte = lo / 30;
        u64 hi = lo + WINDOW;
        u64 len = WINDOW / 30 + 2;

        // We need to re-sieve for large primes...
        // Actually, the sieve_and_measure function only takes u32 primes.
        // For large primes, they're all > window_bytes (3.3M), so they hit
        // each residue at most once. We need a separate pass.
        // For now, if there are large primes, we'll skip them and note the approximation.
        // At scale 10^10-10^19, primes up to 4e9 cover sqrt(1.6e19), so
        // primes_small alone cover up to target = (4e9)^2 = 1.6e19.
        // Only 10^19+ needs primes_large.

        auto tw1 = chrono::high_resolution_clock::now();
        double elapsed = chrono::duration<double>(tw1-tw0).count();

        if (gs.count == 0) {
            printf("%-16llu %10s %10s %10s %10s %10s %7.2fs\n",
                   (unsigned long long)center, "skip", "-", "-", "-", "-", elapsed);
            continue;
        }

        double mean = gs.sum / gs.count;
        double var = gs.sum2 / gs.count - mean * mean;
        double vm = var / (mean * mean);

        printf("%-16llu %10llu %10.4f %10.4f %10.6f %10d %7.2fs\n",
               (unsigned long long)center, (unsigned long long)gs.n_primes,
               mean, var, vm, gs.max_gap, elapsed);

        results.push_back({(double)center, vm});
    }

    // Fit manual simples: R vs 1/ln(x)
    printf("\n================================================================\n");
    printf("  FIT: R vs 1/ln(x)\n");
    printf("================================================================\n\n");

    int M = results.size();
    // Regressão linear: R = L - a/ln(x), i.e. R = L - a*u, u=1/ln(x)
    double su=0,sR=0,suu=0,suR=0;
    for(int i=0;i<M;i++){
        double u=1.0/log(results[i].x);
        su+=u; sR+=results[i].R; suu+=u*u; suR+=u*results[i].R;
    }
    double a_fit = (M*suR - su*sR)/(M*suu - su*su);
    double L_fit = (sR - a_fit*su)/M;
    double rmse=0;
    for(int i=0;i<M;i++){
        double pred=L_fit+a_fit/log(results[i].x);
        double d=pred-results[i].R; rmse+=d*d;
    }
    rmse=sqrt(rmse/M);

    printf("  R = %.6f - %.4f/ln(x)  (regressao linear, RMSE=%.8f)\n",
           L_fit, -a_fit, rmse);
    printf("  Extrapolações:\n");
    for(double x : {1e20, 1e30, 1e50, 1e100, 1e200})
        printf("    R(%.0e) = %.6f\n", x, L_fit + a_fit/log(x));
    printf("  Limite L = %.6f\n", L_fit);

    printf("\n  Dados para fit:\n");
    for(int i=0;i<M;i++){
        double u=1.0/log(results[i].x);
        double pred=L_fit+a_fit/log(results[i].x);
        printf("    x=%.0e  1/ln=%.6f  R=%.6f  pred=%.6f  err=%+.6f\n",
               results[i].x, u, results[i].R, pred, pred-results[i].R);
    }

    auto t1 = chrono::high_resolution_clock::now();
    printf("\n  Tempo total: %.1f s\n", chrono::duration<double>(t1-t0).count());

    return 0;
}

## research/tarefas/T-033/outbox/resultado.md

---
id: T-033-resultado
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-14T03:30:02.448Z
atualizado_em: 2026-08-14T03:30:02.448Z
tarefa_id: T-033
papel: agente-cientifico
ator: opus-rodada-5
bundle_id: bundle:b7a77327-4538-4416-bc84-d98dcdacf6c3
tipo_enunciado: resultado_negativo
estado_epistemico: apoiado
estado_execucao: falhou
rigor: R2
originalidade: nao_avaliada
desenho_estudo: verificacao_exaustiva
fase_estudo: confirmatorio
---

# T-033 — resíduo das 13 retratações: metade (g) morre pelo critério, metade (c) entrega a escolha instruída

**Veredito em uma linha.** A metade **(g)** morre pelo próprio critério de morte: `R-01` e
`R-02` são **resíduo irrecuperável** no universo medido, e a rota que a oportunidade de
origem prescrevia para salvá-las (arqueologia de Git) está **declarada fechada por uma fonte
do próprio bundle**. A metade **(c)** foi cumprida: a escolha sobre `C-012`/`C-013` está
instruída com a evidência de cada lado, e **eu não escolho** — a decisão é do dono.

O campo `estado_execucao: falhou` do cabeçalho refere-se **exclusivamente à metade (g)**. A
taxonomia tem um campo só e duas medições independentes foram pré-registradas; a metade (c)
satisfez o seu critério.

---

## 0. O que este documento mede, e o universo em que a medição vale

Escrevo isto antes de qualquer número porque a forma de erro mais cara deste projeto —
`RC-T-032` — foi afirmar sobre universo maior que o medido.

**Universo medido:** os **47 arquivos** congelados em `research/tarefas/T-033/bundle/arquivos/`,
identificados por `sha256` em `bundle/prova-contexto.md`, mais **uma computação própria**
(§3.3) executada nesta rodada. Nada mais.

**Universo NÃO medido — enumerado, não implícito:**

| não medido | por quê |
|---|---|
| histórico do Git (`git log`, `git show`, blobs anteriores) | fora do bundle; `papel agente-cientifico §10` proíbe fonte externa. Ver §2.4 — a rota está reportada como fechada por P-018, medição que **não** refiz |
| `research/evidencias/brain/R-01, R-02, R-05, R-06/retratacao.md` | excluídos do bundle **por propriedade** (fase `preparada`, `obsidian/` autoritativo). Existem em disco; o manifesto diz onde |
| `obsidian/brain/concluidas/padroes_nao_lineares/LOG_PESQUISA.md` e os 3 `.cpp` citados por P-018 | não estão no bundle. §2.3 mede o que o **inventário** do bundle diz sobre eles, não o disco |
| `obsidian/brain/ROADMAP.md`, `README.md`, `index.html`, `data/graph.json` | fora do bundle. Onde eu os cito, é sempre **citando P-018**, nunca leitura própria |
| a matemática de `C-012`, `C-013` e `C-108` como resultado científico | não é desta tarefa. Reproduzi **um** número declarado (§3.3); não julguei se ele prova ou não prova o que se diz que prova |
| execução de `m2_generic_run.cpp` (está no bundle) | não compilado, não executado |

**Limite do que este documento afirma:** onde eu escrevo *"não existe"*, leia sempre
*"não aparece em nenhuma das 47 fontes congeladas"*. Não afirmo nada sobre o repositório
inteiro.

---

## 1. Aceite (papel §1)

Conferido antes de tocar em dado: `manifesto.md` declara a outbox permitida (`resultado.md`,
e só); `prova-contexto.md` traz `sha256` e bytes de cada fonte e a lista de exclusões com
caminho em disco; a tarefa tem critério de morte pré-registrado; nenhum input inacessível.
**Aceita.**

Uma ressalva de aceite que não impede a execução mas precisa constar: a `outbox` autorizada
admite **apenas** `resultado.md`. O papel §9.5 manda propor em `outbox/propostas.md`. As duas
regras colidem, e resolvi a favor da allowlist do bundle — as propostas estão na §5 **deste
arquivo**, marcadas, para o revisor criar se concordar. Não criei `propostas.md`.

---

## 2. Metade (g) — origem legada de R-01, R-02, R-05, R-06

### 2.1 Hipótese e predição, pré-registradas

- **Hipótese:** se as quatro retratações de categoria (g) de `T-014` tiverem origem legada
  recuperável, então cada uma terá, no acervo, ao menos um artefato distinto do próprio
  registro de retratação que fixe **o que caiu** e **por quê** — porque um resultado que foi
  produzido deixa rastro fora da linha que o mata.
- **Predição:** varrendo as 47 fontes por cada identificador e por cada termo do enunciado
  retratado, cada `R` terá ≥1 ocorrência corroborante fora das duas linhas de ledger.
- **Critério de morte (o da tarefa):** se a origem não permitir reconstruir o que cada uma
  retratou, ficam declaradas resíduo irrecuperável e a metade falha.

### 2.2 Medição — contagem exata de ocorrências no bundle

Varredura por `grep -rn` sobre os 47 arquivos, por identificador (`R-01`, `R-02`, `R-05`,
`R-06`) e por termo do enunciado (`Cramér`, `viés de seleção`, `floor()`, `67×`,
`multiplicativas`, `padroes_nao_lineares`, `5.38`, `3.62`).

| R | enunciado retratado | col. Evidência no ledger | ocorrências no bundle | fora do ledger |
|---|---|:--:|:--:|---|
| `R-01` | `"δ>0 é viés de seleção"` | `—` | **2** | **nenhuma** |
| `R-02` | `"δ→0 ⟹ Cramér"` | `—` | **2** | **nenhuma** |
| `R-05` | `"Coord. Multiplicativas I.M. 67×"` | `—` | **10** | `P-018` §1 (8 linhas) |
| `R-06` | `"5.38M primos em 10¹²"` | `—` | **13** | `P-018` §2 (11 linhas) |

As **2** ocorrências de `R-01` e `R-02` são, em cada caso, exatamente as duas cópias da
mesma linha de ledger: `obsidian/brain/.research/RETRACTIONS.md` (linhas 4 e 5) e
`obsidian/brain/REGISTRY.md` §3 (linhas 220 e 221). **Zero** artefato corroborante.

Três reforços independentes, todos dentro do bundle:

1. **Nenhum claim do `REGISTRY` fala do assunto.** Busca por `δ`, `Cramér`, `viés de seleção`
   e `floor()` na tabela de claims inteira retorna **só** as duas linhas de retratação. Não há
   claim vítima nem claim sucessor — o par `R-07→C-051` que `T-014` descobriu (categoria (d),
   ligação invertida) **não tem análogo aqui**.
2. **O inventário do próprio projeto não os alcança.** `research/migracao/propriedade.md`
   inventaria **462 entidades** com caminho autoritativo e `sha256`. As linhas de `R-01`
   (163) e `R-02` (164) existem, mas o caminho autoritativo das duas é
   `obsidian/brain/REGISTRY.md` — isto é, **o próprio ledger**, com o mesmo hash
   `036c032f…` das outras onze retratações. O manifesto não conhece origem separada.
3. **O projeto já sabia disso e registrou.** `research/migracao/pendencias.md` linha 16:
   `| R-01/R-02/R-05 | preencher fontes reproduzíveis e proveniência | auditoria pendente |`.
   A ausência é reconhecida pelo acervo, não descoberta por mim.

### 2.3 R-05 e R-06 — o que P-018 recupera, e o que ele **não** recupera

`P-018` (02/ago/2026, `⏳ aguardando aprovação explícita do dono`) é a única fonte do bundle
que ataca a origem dessas duas. O que ele entrega, e o que sobra:

**`R-05` — enunciado reconstruível, artefato não corroborado no bundle.**
P-018 §1 localiza a origem em `brain/concluidas/padroes_nao_lineares/` (11/mai/2026), nomeia
`LOG_PESQUISA.md:344` (origem do `67×`) e `:465` (origem do `99,8%`) e três `.cpp`.
Recomputei a aritmética (§3.3, bloco 4): `(0,43 − 0,001)/0,43 = 99,77` — bate com o `99.8`
do ledger; `0,125/0,002 = 62,50×`, **não** `67×`, e `0,1250/0,001866 = 66,99×`, que é a
hipótese de arredondamento de P-018. **Confirmo os dois achados de P-018 por recomputação.**

Mas: `propriedade.md` inventaria **14** documentos `.md` de `concluidas/padroes_nao_lineares/`
(linhas 392–408) e **nenhum deles é o `LOG_PESQUISA.md` citado**. O único
`CCL-LOG-PESQUISA` do manifesto (linha 435) aponta para
`concluidas/coordenadas_primoriais/LOG_PESQUISA.md` — outra pasta. E os três `.cpp` não podem
estar lá: `propriedade.md` tem **0** linhas com extensão `.cpp`, `.py` ou `.js`, porque
inventaria entidades documentais, não código.

⚠️ **Isto não é "o arquivo não existe".** É: *o inventário do bundle não corrobora os
artefatos que P-018 nomeia, e o inventário declara-se incremental* ("Linhas devem ser
adicionadas apenas depois do inventário e da validação de proveniência"). A recuperação de
`R-05` repousa hoje **numa fonte só**, não aprovada. O próprio P-018 concorda: classifica
`R-05` como `⏳ PENDENTE`, virando `✅ CONFIRMADA` **só** após uma execução de
`diagnostico_im_fonte.cpp` com saída salva — que não existe.

**`R-06` — a correção é reconstruível; o que foi retratado, não.**
O valor **correto** (`3.62M`) tem duas fontes independentes, e as duas estão no inventário
com hash: `PSQ-RESULTADO-SONDA-RH-JANELA` (`propriedade.md:200`, `746576c1…`) e
`PSQ-RESULTADO-SONDA-RH-ULTRA` (`:202`, `e0c3e772…`). Recomputei:
`10⁸/ln(10¹²) = 3,619M`, que bate. E o rótulo está errado na própria retratação: `3.62M` é
π numa **janela de 10⁸ centrada em 10¹²**, não contagem cumulativa — `π(10¹²) ≈ 3,76×10¹⁰`.

O valor **retratado** (`5.38M`) é que não tem origem: P-018 mediu que ele não aparece em
nenhum script, resultado ou log, só no texto da retratação replicado em 9 lugares. Recomputei
a hipótese alternativa: `10⁸/ln(10⁸) = 5,429M`; razão observada `5,38/3,62 = 1,4862` contra
razão prevista pela troca de logaritmo `ln(10¹²)/ln(10⁸) = 1,5000` — **gap de 0,92 pontos
percentuais**, e `5,429M` está a **0,90 pontos percentuais** de `5,38M`. Confere com o `0,9%`
que P-018 reporta. **Isso não é prova, e P-018 já diz que não é.** É aritmética compatível
com um erro honesto, não a recuperação da fonte.

### 2.4 A rota prescrita pela oportunidade está reportada como fechada

`OP-020` estimou (g) como *"arqueologia: buscar no histórico do Git a origem de quatro
retratações sem ligação"*. Duas coisas:

1. **Meu papel me proíbe** de abrir o Git (§10: não consultar fonte fora do bundle). Não abri.
   Zero commits inspecionados.
2. **Uma fonte do bundle já mediu essa rota e a reporta vazia.** `P-018` §4 (Red Team):
   *"não há histórico incremental no git (15 commits; tudo veio no baseline)"*. Se essa
   medição estiver certa, arqueologia de Git **não pode** recuperar origem de mai/2026,
   porque não existe estado anterior ao baseline para recuperar.

⚠️ **Marca de segunda mão:** eu **não refiz** essa medição. Ela é de P-018, é anterior a
commits posteriores, e entra aqui como **evidência citada**, não verificada por mim. Se o
revisor quiser fechar (g) definitivamente, essa é a única linha que ainda precisa de
confirmação — e confirmá-la é trabalho de um papel que pode ler o repositório.

### 2.5 Veredito da metade (g)

O critério pré-registrado é sobre as quatro em conjunto. Medindo cada uma:

| R | o que caiu é reconstruível a partir do bundle? |
|---|---|
| `R-01` | **não** — 0 fontes além do ledger |
| `R-02` | **não** — 0 fontes além do ledger |
| `R-05` | **parcialmente** — enunciado e aritmética sim (P-018, recomputados aqui); artefato de origem não corroborado, fonte única, não aprovada |
| `R-06` | **parcialmente invertido** — o valor correto sim (2 fontes com hash); o valor **retratado** não, e P-018 mostra que ele não tem fonte em lugar nenhum |

**A metade (g) morre pelo próprio critério**, disparada por `R-01` e `R-02`: para essas duas,
nada no universo medido diz o que foi afirmado, quem afirmou, com que programa, em que escala
ou contra o quê caiu. São **resíduo irrecuperável** no bundle, e a via de recuperação que a
oportunidade previu está reportada como inexistente.

**Não inventei ligação.** Havia uma tentação concreta e a registro para que ninguém a repita:
`R-01` e `R-02` falam ambas de `δ` e de convergência de `floor()`, e o acervo tem duas
pesquisas com nome `conexao_cramer_crt` (`propriedade.md:181` e `:227`). Nome não é
equivalência — `research/migracao/equivalencias.md` diz exatamente isso: *"Similaridade de
título ou nome de arquivo não é equivalência"*. Não liguei, e a coincidência fica registrada
como pista para quem tiver autoridade de abrir os dois arquivos, não como achado.

---

## 3. Metade (c) — a escolha instruída ao dono sobre C-012 / C-013

**Não resolvo, e não podia:** `REGISTRY.md` vive em `obsidian/`, intocável, e escolher entre
as duas afirmações é revisão científica. O que entrego é a evidência de cada lado, a
assimetria medida entre elas, e as opções com o custo de cada uma.

### 3.1 A contradição, com as quatro linhas exatas

| onde | o que diz |
|---|---|
| `REGISTRY.md:21` | *"Claims confirmados: C-010–C-019 (**exceto C-012, C-013 retratados**)"* |
| `REGISTRY.md:22` | *"**Claims retratados**: C-012, C-013 (R-09, R-10) — **mecanismo agora explicado por C-108**"* |
| `REGISTRY.md:100` | `| C-012 | Σa_p/√p é soma correta para M₂ EC | ✅ | 3 somas comparadas em C++ (10⁸) | 16/mai |` |
| `REGISTRY.md:101` | `| C-013 | θ_EC(Σa_p/√p, detrend linear) = 0.894 | ⚠️ | Drift residual é logarítmico | 14/mai |` |

Confirmo a medição de `T-014`: a contradição é **textual, não interpretativa**.

### 3.2 Lado A — a evidência de que C-012 e C-013 caíram

**A1. O ledger append-only, com ligação nominal explícita.**
`RETRACTIONS.md:10` / `REGISTRY.md:228`:
`R-09 | "Σa_p/√p é soma correta para M₂ EC" | 17/mai | Variância trivial O(X/ln X), não sinal GRH | C-012, m2_generic_run.cpp`.
O enunciado de `R-09` é **cópia literal** do enunciado de `C-012` na linha 100, e a coluna
Evidência **nomeia `C-012`**. Não é inferência: é a única retratação das 13 que nomeia um
claim `✅` na coluna de evidência.

**A2. O documento de fronteira, num terceiro arquivo.**
`obsidian/brain/fronteiras/F-02_curvas_elipticas.md`: front matter `claims: [C-010, C-011,
C-014, C-015]` (`C-012`/`C-013` **fora**), `retracted: [C-012, C-013]`, `r3_date: 2026-05-17`.
Corpo: seção `## Retratados (R3 ❌)` com os dois riscados e motivo escrito
(*"Nenhuma das 3 normalizações testadas produz drift exato subtraível"*; *"Valor reflete
variância trivial de random walk, não estrutura espectral"*).

**A3. O mecanismo, verificado e promovido a claim `✅` dois meses depois.**
`C-108` (`REGISTRY.md:110`, 20/jul/2026, status `✅`): o estimador mede a variância trivial
diagonal `Σa_p²/p ~ X/ln X`, **invariante à ordem**, forçando `θ→0.5⁻` (medido ≈0.44) **com
ou sem GRH**. A linha diz literalmente **"Explica R-09/R-10"** e, no mesmo fôlego,
**"⛔ NÃO é evidência de GRH"**. Fonte: `verify_r09_wall_resultado.md` (17/jul).

**A4. Uma auditoria independente, três meses antes, já bloqueou a rota.**
`obsidian/labs/curvas_elipticas_schoof/resultados/auditoria_m2_ec_2026-05-19.md` (R1) tem uma
seção chamada **"Inconsistência de Registro"** que aponta esta mesma contradição —
*"`REGISTRY.md` ainda lista `C-012` como confirmado"* — e conclui: *"enquanto essa divergência
existir, nenhum resultado novo de M2 EC deve ser promovido para R3"*. E mede o motivo:
holdout de 10 janelas dá `CV = 0.3024` no split `odd→even` e `CV = 0.9629` no `even→odd`;
subir de `300k` para `1M` **não** reduziu o CV (`0.6104`).

### 3.3 Verificação própria de A3 — reproduzi a evidência que sustenta o lado A

`C-108` é a peça mais nova e mais pesada do lado A. Reproduzi a tabela que a sustenta, do
zero, sem usar nenhum dado do documento.

**Ground truth primeiro (papel §3), no output:**

```
pi(10^6) = 78498   esperado 78498    -> OK
pi(10^7) = 664579  esperado 664579   -> OK
```

**Método:** `a_p` de `y² = x³ + 7` (secp256k1) por contagem de pontos direta sobre `F_p`,
via caractere quadrático: `a_p = −Σ_{x=0}^{p−1} χ(x³+7)`. Todos os primos `p ≤ 20000`,
excluídos `{2,3,7}` (má redução declarada em `C-106`) → **2259 primos**. Determinístico, sem
semente: não se aplica o piso de 20 realizações.

**Controles internos:** bound de Hasse `|a_p| ≤ 2√p` — **0 violações em 2259**. Sanity CM
(primos inertes `p ≡ 2 mod 3` devem ter `a_p = 0`) — **1136/1136**, que é exatamente o número
que o documento declara.

**Resultado — `E(X) = Σ_{p≤X} a_p²/p` contra `X/ln X`:**

| X | `E(X)` medido | `X/ln X` | razão medida | razão no documento | Δ |
|---:|---:|---:|:---:|:---:|:---:|
| 2000 | 285.3 | 263.1 | **1.084** | 1.084 | 0.000 |
| 5000 | 639.7 | 587.0 | **1.090** | 1.090 | 0.000 |
| 10000 | 1184.9 | 1085.7 | **1.091** | 1.091 | 0.000 |
| 20000 | 2200.7 | 2019.5 | **1.090** | 1.090 | 0.000 |

**Invariância à ordem, verificada literalmente:** somando a mesma lista na ordem direta e na
ordem invertida, `2200.686507` nos dois casos, diferença `0.000e+0`. A afirmação central de
`C-108` — que a energia diagonal não depende da ordem — é verdadeira por construção e agora
está checada, não suposta.

**A razão de `C-108` reproduz em 3 casas decimais nas 4 escalas.** O lado A tem, no seu
componente mais recente, evidência que eu regenerei independentemente.

### 3.4 Anomalia, reportada antes de interpretar (papel §7)

Uma célula não bateu, e a persegui até fechar em vez de arredondar.

- **Esperado:** `E(20000) = 2201.3` (documento). **Observado:** `2200.687`. **Δ = 0.613.**
- **Teste que distingue bug de fenômeno:** varrer o corte de primos. Resultado:
  `p ≤ 20000 → 2200.687` (2259 primos); **`p ≤ 20011 → 2201.313`** (2260 primos).
- **Causa:** o documento incluiu **um primo além do corte** — `p = 20011`, `a_p = −112`,
  contribuição `112²/20011 = 0.6269`. É um off-by-one de fronteira.
- **Efeito na conclusão:** **nenhum.** A razão dá `1.090` com 2259 ou 2260 primos.
- **Mas o documento fica internamente inconsistente:** o parágrafo do shuffle do mesmo arquivo
  declara **"2259 primos"**, que é o meu número, enquanto a última linha da tabela dele exigiu
  2260. Cosmético, e registrado porque não se silencia anomalia.

### 3.5 Lado B — a evidência de que as linhas 100 e 101 valem

Este lado precisa ser apresentado no seu ponto mais forte, senão a instrução ao dono é
enviesada. O ponto mais forte é: **as duas linhas citam experimentos reais, grandes, e cujos
documentos-base estão no bundle.**

**B1. `C-012` (linha 100).** Base: `resultados_m2_ec_2026-05-16.md` — 5,76M primos até `10⁸`
em C++, 176s, três somas medidas lado a lado: `S₁ = Σa_p` → `θ = 1.423`;
`ψ_E = Σa_p·log p` → `θ = 1.500`; `S₃ = Σa_p/√p` → `θ = 0.918`. `R² = 0.9999` nas três. O
claim é **comparativo** — afirma que `Σa_p/√p` é a **melhor das três**, e essa comparação foi
de fato executada.

**B2. `C-013` (linha 101).** Base: `resultados_m2_ec_logdetrend_2026-05-17.md` — 50,8M primos
até `10⁹`, 2218s, quatro detrends: `RAW 1.200` (CV 1.37), `LINEAR 0.893` (CV 0.68),
`LOG 0.547` (CV 0.39), `LOGFIT 0.628` (CV 1.12). O status é `⚠️ PARTIAL`, **não** `✅` — a
linha nunca afirmou confirmação plena.

**B3. O argumento honesto do lado B, que existe:** `C-108` é analítico + numérico a
`X ≤ 20000` (2259 primos), enquanto `C-012` mediu a `10⁸` (5,76M primos) e `C-013` a `10⁹`
(50,8M primos) — **quatro a cinco ordens de magnitude acima**. E o próprio
`verify_r09_wall_resultado.md` **desqualifica o seu controle de shuffle** como não-standalone:
`θ_shuf = 0.06 ± 0.27`, incerteza maior que o efeito. A peça decisiva de `C-108` é o
**argumento analítico** da energia diagonal, corroborado por uma razão constante numa faixa
pequena. Quem quiser defender o lado B tem aqui a única alavanca real: *o mecanismo foi
verificado longe da escala onde o claim foi feito*.

### 3.6 A medição que instrui a escolha — as duas linhas são anteriores à retratação

Esta é a contribuição própria desta tarefa à metade (c), e ela sai das datas escritas nas
próprias linhas.

| item | data declarada nele mesmo |
|---|---|
| `C-013`, linha 101 do `REGISTRY` | **14/mai** |
| `C-012`, linha 100 do `REGISTRY` | **16/mai** |
| `R-09` e `R-10` no ledger | **17/mai** |
| `F-02` (`r3_date`) | **17/mai** |
| `C-108` e a prosa *"mecanismo agora explicado"* | **20/jul** |

**As duas linhas de tabela são 1 e 3 dias mais velhas que a retratação.** Nenhuma delas pode
conter informação posterior a 16/mai. A prosa do lado A, ao contrário, carrega explicitamente
conteúdo de 20/jul. **Isto não são duas decisões concorrentes: é uma fotografia antiga ao
lado de um registro atualizado.**

Três reforços, todos medidos:

1. **O formato de retratação na tabela existe e foi aplicado três vezes.** `C-004` (linha 92):
   `~~C_k = O(k)...~~ | ❌ R-04`. `C-034` (linha 153): `❌ R-08`. `C-046` (linha 168):
   `❌ R-03`. O `REGISTRY` **sabe** marcar retratado na tabela. Em `C-012`/`C-013`
   simplesmente não marcou. Isso é **atualização omitida**, não segunda decisão.
2. **A linha 101 contradiz o seu próprio documento-base, independentemente da retratação.**
   `C-013` é datada **14/mai**, mas o documento que se declara *"Documento base para o claim
   C-013"* é de **17/mai** — a linha é **3 dias mais velha que a sua própria base**. Pior: ela
   guarda o valor `0.894` (detrend **linear**), que a base classifica como *"insuficiente"*,
   enquanto a célula de Evidência dela cita *"Drift residual é logarítmico"* — que é
   exatamente o achado que **substitui** o `0.894` por `θ_LOG = 0.547`. **A linha 101 está
   incoerente com a sua própria fonte antes de qualquer discussão sobre `R-10`.**
3. **Os dois documentos-base discordam entre si no mesmo número.** Para a mesma corrida de
   50,8M primos: o de 16/mai reporta `θ_raw = 1.10` e `θ_detrended = 0.894`; o de 17/mai
   reporta `RAW = 1.200` e `LINEAR = 0.893`. Duas fontes, mesma quantidade, `1.10` × `1.200`
   e `0.894` × `0.893`. Não decide nada sozinho, mas mede que a proveniência numérica do lado
   B é menos firme do que a linha 101 aparenta.

### 3.7 A ligação de `C-013` é estruturalmente mais fraca que a de `C-012` — e isso muda a decisão

Medição que ninguém tinha feito e que o dono precisa antes de escolher:

- `R-09` **nomeia `C-012`** na coluna Evidência. Ligação declarada, no ledger, no sentido
  vítima. Forte.
- `R-10` **não nomeia claim nenhum**: a coluna Evidência dele traz só `m2_generic_run.cpp`.
  A ligação `R-10 → C-013` existe **apenas** na prosa da linha 22 do `REGISTRY`.
- E os enunciados **não coincidem**: `R-10` retrata `"θ_S1 = 0.363 confirma GRH via soma
  convergente"`; `C-013` afirma `θ_EC(Σa_p/√p, detrend linear) = 0.894`. **Números diferentes
  (0.363 × 0.894) e estimadores diferentes** (soma convergente `S1` × `Σa_p/√p` com detrend).

Compare com `C-012`, cujo enunciado é **cópia literal** do de `R-09`. Consequência prática:
`C-012` cai ou não cai como um bloco; `C-013` exige do dono uma **segunda** decisão — se cai
por `R-10`, se cai por arrasto (seu estimador é o de `C-012` com detrend), ou se o valor
`0.894` **sobrevive como medição** enquanto a **leitura dele como sinal de GRH** é o que se
retrata. Essa terceira forma já tem precedente no acervo: é a retratação parcial por cláusula
de `R-12`/`C-044`, que `pendencias.md` reconhece como categoria existente.

### 3.8 A escolha, instruída — três opções, com custo medido. Eu não escolho.

| | opção | o que sustenta | o que custa |
|---|---|---|---|
| **A** | alinhar a **tabela à prosa**: marcar `C-012` `❌ R-09` e `C-013` `❌ R-10`, no formato já usado em `C-004`/`C-034`/`C-046` | tudo da §3.2 + a assimetria de datas da §3.6. Não exige medição nova | duas linhas do `REGISTRY`; propagação (§3.9). Aceita que `C-013` cai por uma ligação que só a prosa declara (§3.7) |
| **B** | alinhar a **prosa à tabela**: retirar a declaração de retratação das linhas 21–22 e do `F-02` | o argumento de escala da §3.5-B3: `C-108` foi verificado 4–5 ordens abaixo da escala dos claims, e o shuffle dele é autodeclarado não-standalone | **contradiz um ledger append-only** (`RETRACTIONS.md`: *"NUNCA editar linhas existentes"*) e **exige retratar `C-108`**, que é `✅` e diz *"Explica R-09/R-10"*. Não desfaz a incoerência interna da linha 101 (§3.6-2) |
| **C** | **estados distintos para os dois**: `C-012` `❌ R-09`; `C-013` rebaixado por cláusula, preservando `0.894` como medição e retratando a leitura como sinal de GRH | §3.7 (as ligações têm força diferente) + §3.6-2 (a linha 101 está errada mesmo sem `R-10`) + precedente `R-12`/`C-044` já aceito em `pendencias.md` | é a mais cara de redigir: exige o dono escrever a cláusula. Cria um quarto estado no `REGISTRY` que o parser precisa saber ler |

**O que a medição favorece e o que ela não decide.** A assimetria de datas (§3.6) e a
existência do formato `❌` já aplicado três vezes são fatos, e apontam para **A** ou **C**.
O que a medição **não** resolve, e por isso a decisão continua sendo do dono: se a
verificação de `C-108` a `X ≤ 20000` autoriza retratar claims medidos a `10⁸`–`10⁹` (§3.5-B3).
Essa é uma pergunta de mérito científico, não de registro, e nenhuma varredura documental a
responde.

**Uma pergunta a menos, também medida:** se o dono escolher **A** ou **C**, `C-108` não é um
concorrente — é o **sucessor**. É a mesma relação que `T-014` já isolou em `R-07→C-051`
(categoria (d): o claim nomeado é o que substituiu, não o que caiu). O registro fica coerente
como *"`C-012`/`C-013` retratados por `R-09`/`R-10`; mecanismo estabelecido em `C-108`"* — que
é, literalmente, o que a linha 22 do `REGISTRY` já diz.

### 3.9 Custo de propagação, qualquer que seja a escolha

Medido no bundle, para o dono saber o tamanho antes de decidir:

| superfície | estado | fonte |
|---|---|---|
| `REGISTRY.md` linhas 100–101 | é onde a decisão entra | leitura direta |
| `obsidian/brain/fronteiras/F-02_curvas_elipticas.md` | front matter e corpo, **já** no lado A | leitura direta |
| `obsidian/brain/.research/STATE.md` | **desatualizado**: 17/mai, e seu "Próximo Passo 1" ainda é *"M₂ EC: detrend logarítmico + escala 10¹⁰ → θ → 0.5"* — a rota que `C-108` fechou em 20/jul. E o arquivo se anuncia *"AGENTE: LER ESTE ARQUIVO PRIMEIRO"* | leitura direta |
| `research/projecoes/index.md` linhas 43–44 | **já marca a contradição** nos dois claims (`[REGISTRY SE CONTRADIZ: prosa diz retratado, tabela diz confirmed]`) — a mitigação de 12/ago funciona | leitura direta |
| `data/graph.json` | regenerado por `rebuild_db.js` a partir do `REGISTRY` | **citado de P-018 §3.5** — não verifiquei |
| `index.html` | lista **hardcoded**, precisa de edição manual | **citado de P-018 §3.5** — não verifiquei |

### 3.10 Veredito da metade (c)

**Cumprida.** O critério era: *"se não conseguir dizer que evidência sustenta cada lado,
falha"*. O lado A tem quatro peças nomeadas, uma delas (`C-108`) reproduzida por mim do zero
com ground truth e controles, incluindo uma anomalia perseguida até a causa. O lado B tem
duas peças nomeadas com escala, tempo de execução e valores, mais o melhor argumento
disponível a seu favor (§3.5-B3), que eu construí em vez de deixar o lado fraco por omissão.

**E não escolhi.** As três opções da §3.8 estão abertas com custo. `REGISTRY.md` não foi
tocado; `obsidian/` não foi tocado; nenhum claim foi promovido ou rebaixado.

---

## 4. Anomalias que não pertencem a esta tarefa (papel §7 — não se silencia)

Encontradas durante a varredura, fora do escopo, nenhuma investigada além da constatação:

1. **O cabeçalho do `REGISTRY` está estatisticamente errado.** Linha 2:
   *"Última atualização: 30/mai/2026 | Claims: 77+ | **Retrações: 9**"*. A §3 do mesmo arquivo
   lista **13** (`R-01..R-13`) e a própria nota de rodapé dela diz *"Retratações registradas:
   13"*. A tabela de claims tem entradas de **20/jul** (`C-108`). O cabeçalho subconta as
   retratações em 4 e está desatualizado em ≥51 dias. Quem lê só o topo do SSoT sai com número
   errado.
2. **As duas cópias append-only de `R-02` não são idênticas.**
   `RETRACTIONS.md:5` diz `"δ→0 ⟹ Cramér"`; `REGISTRY.md:221` diz
   `"Conjectura: δ→0 ⟹ Cramér"`. Dois registros append-only da mesma linha divergem no
   enunciado. Não muda o sentido; **muda a premissa de que os dois ledgers são a mesma coisa
   em dois lugares**, e essa premissa é usada por quem cruza os dois.
3. **`verify_r09_wall_resultado.md` é internamente inconsistente por um primo** — §3.4.
   Cosmético, sem efeito na conclusão, mas está lá.

---

## 5. Propostas ao revisor (papel §9.5 — eu proponho, quem cria é o revisor)

Registradas **aqui** e não em `outbox/propostas.md` porque a allowlist deste bundle admite só
`resultado.md` (§1). Não julgo, não confirmo, não crio.

**P1 — tarefa: fechar (g) pela única via que sobrou, com o papel certo.**
A recuperação de `R-01`/`R-02` depende de duas leituras que o `agente-cientifico` não pode
fazer: (i) confirmar a medição de `P-018` §4 de que não há histórico incremental no Git antes
do baseline; (ii) abrir `research/evidencias/brain/R-01/retratacao.md` e `R-02/`, excluídos
deste bundle por propriedade. Ambas cabem num bundle montado para isso.
**Critério de morte:** se o Git não tiver estado anterior ao baseline **e** os dois
`retratacao.md` não trouxerem nada além do enunciado já no `REGISTRY`, `R-01` e `R-02` são
declaradas resíduo irrecuperável **em definitivo** e a tarefa falha — encerrando a linha em
vez de deixá-la aberta por mais rodadas.

**P2 — oportunidade, tipo `defeito`: a linha 101 do `REGISTRY` está incoerente com o seu
próprio documento-base, independentemente de `C-012`/`C-013`.**
Medido em §3.6-2: `C-013` é datada 14/mai enquanto sua base é de 17/mai; guarda `0.894`
(detrend linear, que a base chama de *"insuficiente"*) e cita como evidência o achado
(*"drift é logarítmico"*) que **substitui** esse valor por `θ_LOG = 0.547`. **Isto é
separável da contradição prosa×tabela**: mesmo que o dono escolha a opção B da §3.8, a linha
continua errada. Vale registro próprio para não ser enterrada junto com a decisão de mérito.

**P3 — oportunidade, tipo `defeito`: o cabeçalho do `REGISTRY` subconta as retratações.**
§4 item 1. Conserto de uma linha, em `obsidian/`, e portanto do dono. Registrar para que a
próxima varredura não o redescubra do zero.

---

## 6. Classificação da saída (papel §8)

| eixo | valor | por quê |
|---|---|---|
| `estado_execucao` | **`falhou`** | refere-se à metade **(g)**, e é **resultado**, não erro: a medição prometida foi feita e o efeito não estava lá. A metade (c) satisfez o seu critério |
| `rigor` | **`R2`** | a metade (c) tem ground truth verificado, controles internos (Hasse 0/2259; CM 1136/1136) e reprodução exata em 4 escalas — mas a metade (g) é varredura documental sobre um corpus congelado, e o teto do conjunto é o do elo mais fraco |
| `estado_epistemico` | `apoiado` | dentro do escopo declarado na §0 |
| `desenho_estudo` | `verificacao_exaustiva` | exaustivo em dois domínios **fechados**: as 47 fontes do bundle, e os 2259 primos `p ≤ 20000`. *"Verificação exaustiva demonstra somente o domínio realmente esgotado"* — e é isso que afirmo |
| `originalidade` | `nao_avaliada` | nenhuma busca de precedência foi feita |

**O que NÃO foi feito, por proibição do papel, não por esquecimento:** nenhum claim promovido
ou rebaixado; nada escrito fora de `outbox/resultado.md`; `obsidian/` intocado; nenhuma
tarefa, oportunidade ou lab criado; nenhuma decisão de mérito emitida. Julgar mérito é do
`revisor-critico`.

---

## Apêndice — programa da §3.3 e §3.4, para regeneração

Executado em Node.js sob Windows 11, nesta rodada, a partir do diretório de scratchpad da
sessão (fora do repositório, por isso reproduzido aqui na íntegra). Determinístico: mesma
saída em qualquer execução, sem semente.

```js
"use strict";
function sieve(n) {
  const c = new Uint8Array(n + 1), out = [];
  for (let i = 2; i <= n; i++) {
    if (!c[i]) { out.push(i); for (let j = i * i; j <= n; j += i) c[j] = 1; }
  }
  return out;
}

// BLOCO 0 — ground truth (papel §3). Falhou aqui, nada abaixo vale.
const P7 = sieve(1e7);
const pi6 = P7.filter((p) => p <= 1e6).length, pi7 = P7.length;
console.log(`pi(10^6) = ${pi6} (esperado 78498)`, pi6 === 78498 ? "OK" : "FALHOU");
console.log(`pi(10^7) = ${pi7} (esperado 664579)`, pi7 === 664579 ? "OK" : "FALHOU");
if (pi6 !== 78498 || pi7 !== 664579) process.exit(1);

// BLOCO 1 — a_p de y^2 = x^3 + 7 por contagem de pontos: a_p = -sum_x chi(x^3+7)
const XMAX = 20000, BAD = new Set([2, 3, 7]);          // ma reducao declarada em C-106
const primes = P7.filter((p) => p <= XMAX && !BAD.has(p));
const ap = new Map();
let hasseFail = 0;
for (const p of primes) {
  const qr = new Uint8Array(p);
  for (let a = 0; a < p; a++) qr[(a * a) % p] = 1;      // residuos quadraticos mod p
  let s = 0;
  for (let x = 0; x < p; x++) {
    const v = (((x * x) % p) * x + 7) % p;
    if (v !== 0) s += qr[v] ? 1 : -1;
  }
  ap.set(p, -s);
  if (Math.abs(-s) > 2 * Math.sqrt(p)) hasseFail++;     // controle: bound de Hasse
}
console.log(`primos: ${primes.length}; violacoes de Hasse: ${hasseFail}`);
let inertes = 0, inertesZero = 0;                      // controle: sanity CM
for (const p of primes) if (p % 3 === 2) { inertes++; if (ap.get(p) === 0) inertesZero++; }
console.log(`inertes com a_p = 0: ${inertesZero}/${inertes}`);

// BLOCO 2 — E(X) = sum_{p<=X} a_p^2/p  contra  X/ln X
for (const X of [2000, 5000, 10000, 20000]) {
  let E = 0;
  for (const p of primes) if (p <= X) E += (ap.get(p) ** 2) / p;
  const t = X / Math.log(X);
  console.log(`X=${X}  E=${E.toFixed(1)}  X/lnX=${t.toFixed(1)}  razao=${(E / t).toFixed(3)}`);
}

// BLOCO 3 — invariancia a ordem: mesma lista somada nos dois sentidos
const lista = primes.map((p) => (ap.get(p) ** 2) / p);
const a = lista.reduce((x, y) => x + y, 0);
const b = [...lista].reverse().reduce((x, y) => x + y, 0);
console.log(`direta=${a.toFixed(6)} invertida=${b.toFixed(6)} dif=${Math.abs(a - b).toExponential(3)}`);

// BLOCO 4 — recomputo da aritmetica de P-018 (R-05 e R-06)
console.log(`10^8/ln(10^12) = ${(1e8 / Math.log(1e12) / 1e6).toFixed(3)}M`);   // 3.619M
console.log(`10^8/ln(10^8)  = ${(1e8 / Math.log(1e8) / 1e6).toFixed(3)}M`);    // 5.429M
console.log(`5.38/3.62      = ${(5.38 / 3.62).toFixed(4)}`);                   // 1.4862
console.log(`ln(10^12)/ln(10^8) = ${(Math.log(1e12) / Math.log(1e8)).toFixed(4)}`); // 1.5000
console.log(`(0.43-0.001)/0.43 = ${(((0.43 - 0.001) / 0.43) * 100).toFixed(2)}`);   // 99.77
console.log(`0.125/0.002 = ${(0.125 / 0.002).toFixed(2)}x`);                   // 62.50x
console.log(`0.1250/0.001866 = ${(0.125 / 0.001866).toFixed(2)}x`);            // 66.99x
```

Para a §3.4, o mesmo `ap` é reusado variando o corte: `p ≤ 20000 → E = 2200.687` (2259
primos); `p ≤ 20011 → E = 2201.313` (2260 primos, sendo `a_20011 = −112`).

**Quantidade exata de cada número desta entrega**, para não haver ambiguidade absoluto ×
relativo (papel §6): `E(X)` é soma adimensional de `a_p²/p`; a **razão** é `E(X) ÷ (X/ln X)`,
adimensional, recomputável das duas colunas com os algarismos publicados; `Δ` em §3.4 é
diferença **absoluta** de `E`; os `0,92` e `0,90` da §2.3 são **pontos percentuais** de
diferença relativa, não valores absolutos.

## research/entregas/T-033-revisao-critica.md

---
id: REV-T-033
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-033
severidade: bloqueante
estado: aberta
origem: parecer de merito sobre research/tarefas/T-033/outbox/resultado.md, papel revisor-critico
ator: agente-1
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# Parecer de mérito — T-033

**Veredito.** A entrega **não se sustenta como escrita** por um achado bloqueante, e o
conserto é barato: a metade (g) declara `resíduo irrecuperável` sem construir nem excluir a
explicação mais barata, que é *nunca ter havido artefato*. Tudo o mais que ataquei
sobreviveu. Reproduzi o programa do apêndice do zero e ele bate em todas as casas
publicadas; conferi uma a uma as citações documentais e todas são literais. **Não é uma
entrega fraca — é uma entrega forte com um rótulo que a medição não paga.**

Postura declarada: tentei derrubá-la. O que segue é o que sobreviveu e o que não.

---

## 1. Contrato e execução

| prometido (critério de morte da tarefa) | medido | lacuna |
|---|---|---|
| **(1)** se a origem legada de `R-01`, `R-02`, `R-05`, `R-06` não permitir reconstruir o que cada uma retratou, elas ficam **resíduo irrecuperável** e a metade falha | varredura das 47 fontes do bundle: `R-01`/`R-02` sem artefato corroborante; `R-05`/`R-06` parciais via `P-018`, com a aritmética recomputada | **o rótulo.** "Irrecuperável" afirma que houve e se perdeu. A medição não distingue isso de "nunca houve" — §2.1 |
| **(2)** entregar a escolha `C-012`/`C-013` **instruída**, dizendo que evidência sustenta cada lado; não escolher | lado A com 4 peças nomeadas (uma reproduzida do zero), lado B com 2 peças e o melhor argumento a favor construído pelo próprio autor; 3 opções com custo; `obsidian/` intocado | **nenhuma.** Cumprido, e cumprido bem |
| critério de aceitação: declarar o que mediu, o que não mediu, e o limite do que afirma | §0 enumera o universo não medido em tabela, e marca em §2.4 e §3.9 o que é evidência citada e não verificada | nenhuma |

A metade (c) é o núcleo da tarefa e está cumprida. O bloqueio é todo da metade (g).

---

## 2. Achados

### 2.1 `bloqueante` — a explicação rival da metade (g) não foi construída nem excluída

**O que a entrega conclui:** `R-01` e `R-02` são *"resíduo irrecuperável"*, e o projeto
*"não consegue mais explicar"* conhecimento que pagou para produzir (premissa herdada de
`OP-020`).

**A explicação mais barata que produz exatamente a mesma medição:** `R-01` e `R-02` nunca
tiveram artefato separado. Nasceram como notas de red team escritas direto no ledger, e não
há origem a recuperar porque não houve origem fora dele.

**A evidência da rival está dentro da própria entrega, tabulada e não lida.** A coluna
`Evidência` do ledger, que a §2.2 transcreve como `—` para as quatro, separa as 13
retratações exatamente assim (conferido por mim em `REGISTRY.md:220–232` e
`RETRACTIONS.md:4–11`):

| tem artefato nomeado na coluna Evidência | não tem (`—`) |
|---|---|
| `R-03`, `R-04`, `R-07`, `R-08`, `R-09`, `R-10`, `R-11`, `R-12`, `R-13` | **`R-01`, `R-02`, `R-05`, `R-06`** |

As quatro sem campo de evidência **são exatamente a categoria (g)**. Em `RETRACTIONS.md`,
as linhas de `R-01` e `R-02` têm quatro campos onde as demais têm cinco: o campo não está
vazio, **não existe**. A categoria (g) não é "as que perderam o artefato" — é "as que foram
escritas sem campo de artefato". Isso não prova a rival, mas ela passa a ser a leitura mais
barata dos mesmos dados, e a entrega não a exclui.

**Efeito:** invalida o **rótulo** do veredito da metade (g), não a medição. "Sem artefato de
origem registrado no universo medido" está pago. "Irrecuperável" não está — e é a diferença
entre *perda* e *ausência*, que muda o que o dono deve fazer a seguir.

**Menor conserto** (sem experimento novo, com dado que já está na entrega): trocar o rótulo
de §2.5 por *"sem artefato de origem registrado; a hipótese de que nunca houve artefato
separado é compatível com o mesmo dado e não foi excluída"*, e acrescentar a coluna
`Evidência` acima como o teste que separa as duas leituras. Isso também reescreve o critério
de morte de `P1` (§5 deste parecer).

### 2.2 `substantivo` — a "contagem exata de ocorrências" não reproduz

A §2.2 da entrega intitula-se *"Medição — contagem exata de ocorrências no bundle"* e
declara o método: `grep -rn` sobre os 47 arquivos. Rodei o método declarado sobre o mesmo
bundle:

| R | reportado na entrega | medido por mim (`grep -ro` / `grep -rc`) | arquivos distintos |
|---|:--:|:--:|:--:|
| `R-01` | 2 | **11** (10 linhas) | **7** |
| `R-02` | 2 | **10** | 7 |
| `R-05` | 10 | **18** | 7 |
| `R-06` | 13 | **17** | 8 |

E a célula *"fora do ledger: **nenhuma**"* para `R-01`/`R-02` é contradita pela própria
entrega três parágrafos abaixo, que cita `propriedade.md:163` e `pendencias.md:16` como
reforços — dois arquivos que contêm `R-01`. As demais ocorrências estão em `OP-011` (3),
`T-014-retratacoes.md` (2) e `REGISTRY.md:234`.

**O que sobrevive:** a conclusão de fundo. Conferi cada ocorrência extra: são referências
meta — listas de órfãs em `OP-011` e `T-014`, linha de inventário em `propriedade.md`, linha
de auditoria pendente em `pendencias.md`, e a nota de rodapé `R-01..R-13`. **Nenhuma diz o
que caiu nem por quê.** A ausência de artefato corroborante está correta.

**O que não sobrevive:** o número publicado sob o rótulo "contagem exata". Um leitor que
rodar o método declarado obtém 11, não 2, e o projeto tem regra própria para isso — *número
sem fonte vira suspeito*.

**Menor conserto:** renomear a coluna para `ocorrências corroborantes`, publicar ao lado a
contagem bruta, e declarar o filtro aplicado (exclui listas meta, inventário e nota de
rodapé). Duas colunas e uma frase.

### 2.3 `substantivo` — "constante em 4 escalas" entrou sem passar o gate de tautologia

A §3.3 reproduz a tabela de `C-108` e conclui: *"A razão de `C-108` reproduz em 3 casas
decimais nas 4 escalas"*, usando isso como corroboração independente do lado A. Duas coisas
foram medidas por mim.

**(i) As "4 escalas" são 4 cortes aninhados de uma lista.** Uma curva (`y²=x³+7`), uma
década (`2·10³`–`2·10⁴`), o mesmo vetor `a_p` cortado em quatro pontos. Não são 4 escalas
independentes.

**(ii) A razão não é constante fora da década testada.** Estendi o cálculo:

| X | `E/(X/lnX)` | `E/π(X)` ← média de `a_p²/p` |
|---:|:--:|:--:|
| 2 000 | 1.0842 | 0.9415 |
| 5 000 | 1.0897 | 0.9562 |
| 10 000 | 1.0913 | 0.9641 |
| 20 000 | 1.0897 | 0.9729 |
| **50 000** | **1.1071** | 0.9967 |
| **100 000** | **1.1033** | 0.9991 |
| **200 000** | **1.1010** | **1.0031** |

A aparência de constância em `[2000, 20000]` é **cancelamento de dois drifts opostos**:
`E(X)/π(X)` sobe de 0.9415 para 0.9729 enquanto `π(X)/(X/lnX)` cai de 1.1515 para 1.1201.
A quantidade limpa é `E(X) → π(X)` — a média de `a_p²/p` converge a 1, que é o segundo
momento de Sato-Tate (`E[a_p²] = p`), e eu meço 1.0031 em `X = 2·10⁵`.

**Isto não derruba `C-108`** — pelo contrário, torna a energia diagonal ainda **mais**
trivial do que ele afirma, que é a tese dele. O que derruba é o uso da reprodução como peso:
reproduzir o mesmo número com o mesmo desenho confirma **aritmética**, não **mecanismo**, e
o rótulo "4 escalas" é exatamente o tipo de estabilidade aparente que o gate de tautologia
do projeto existe para pegar.

**Menor conserto:** uma linha declarando *"uma curva, uma década, quatro cortes aninhados"*,
e trocar *"constante em 4 escalas"* por *"compatível com `E(X) ~ π(X)`, a contagem de
primos"*. A conclusão de §3.10 não muda.

### 2.4 `menor` — o controle de invariância à ordem não pode falhar

A entrega lista, entre os controles, que somou a mesma lista nos dois sentidos e obteve
`2200.686507` nas duas (reproduzi: diferença `0.000e+0`). Somar termos **positivos** em
ordem trocada é comutatividade. O controle não tem como falhar, e controle sem poder de
discriminação não é controle. A entrega reconhece (*"verdadeira por construção"*) e mesmo
assim conclui *"agora está checada, não suposta"*.

**Menor conserto:** mover para "sanity de implementação", junto de Hasse e CM — que são
controles de verdade, e passaram.

### 2.5 `menor` — duas causas materialmente distintas para `R-06`, e a entrega não fecha

O ledger declara a causa: *"**Fabricado** — correto: 3.62M"*. A entrega mede aritmética
compatível com troca de logaritmo (`10⁸/ln(10⁸) = 5,429M`, a 0,90 pontos percentuais de
`5,38M`) e a chama de *"erro honesto"*. **Fabricação e erro de logaritmo são causas
materialmente distintas para o mesmo fato**, e uma retratação declara uma. A entrega tem a
medição e não nomeia o conflito.

**Menor conserto:** uma frase em §2.3 dizendo que a medição contradiz a causa declarada no
ledger. A correção do ledger é do dono — vira oportunidade (§6).

### 2.6 `menor` — `P1` propõe ler o que o próprio bundle já reporta lido

`P1` pede uma tarefa para abrir `research/evidencias/brain/R-01/retratacao.md` e `R-02/`. O
`prova-contexto.md` do próprio bundle, linha 71, declara que esses arquivos *"EXISTEM em
disco e foram lidos na montagem"* e diz o que acrescentam: *"hash de proveniência mais a
frase 'nenhum claim do registro aponta para esta retratação'"*. A entrega os lista em §0 como
"não medido" sem citar essa medição do montador.

**Menor conserto:** citar a linha 71 e reduzir `P1` ao item (i) — a verificação do histórico
do Git —, que continua legítima porque é de segunda mão em §2.4.

### 2.7 `menor` — o argumento de datas se apoia num campo que não registra edição

A §3.6 conclui que as linhas 100–101 são *"fotografia antiga"* porque suas datas (16/mai e
14/mai) são anteriores a `R-09`/`R-10` (17/mai). Mas a coluna de data do `REGISTRY` é a data
do **claim**, não do último toque na linha: não há campo de edição por linha. Uma linha pode
ter sido reafirmada depois sem mudar a data.

**O que sobrevive:** a conclusão, por outra via. O §3.6-1 mostra que o formato `❌` já foi
aplicado a `C-004`, `C-034` e `C-046` — o `REGISTRY` **sabe** marcar retratado na tabela e
aqui não marcou. Esse argumento é independente das datas e não depende de nenhum campo
ausente. Conferi as três linhas.

**Menor conserto:** declarar o que a coluna de data significa, e apoiar §3.6 no argumento do
formato, não no de datas.

---

## 3. Explicação rival

Construí duas, como manda o papel. Uma pegou, a outra não.

**Pegou — metade (g):** *nunca houve artefato*, §2.1. Produz exatamente a mesma medição e
não foi excluída. Bloqueante.

**Não pegou — metade (c):** a rival óbvia para a contradição prosa×tabela é *"ninguém edita a
tabela do `REGISTRY`, então a omissão não significa nada"*. **A entrega já a excluiu**, e
com dado, não com argumento: `C-004`, `C-034` e `C-046` estão marcadas `❌` na tabela.
Conferi as três. A rival morre, e o §3.6-1 fica de pé. Registro isto porque é o passo que
separa parecer de carimbo, e neste ponto a entrega o fez sozinha.

---

## 4. O que não caiu

Ataquei e sobreviveu. Reproduzi ou conferi, um a um:

**A computação, refeita do zero a partir do apêndice.** Ground truth no output:
`π(10⁶) = 78498` OK, `π(10⁷) = 664579` OK. 2259 primos após excluir `{2,3,7}`. Bound de
Hasse: **0 violações em 2259**. Sanity CM: **1136/1136**. `E(X)` = 285.281 / 639.716 /
1184.896 / 2200.687 e razões 1.0842 / 1.0897 / 1.0913 / 1.0897 — **batem com a entrega em
todas as casas publicadas**.

**A anomalia da §3.4 é real e a causa está certa.** `a_20011 = −112`;
`E(p ≤ 20011) = 2201.313`, que é exatamente o valor do documento; `E(p ≤ 20000) = 2200.687`.
Off-by-one confirmado. A inconsistência interna que a entrega aponta também é real: o
parágrafo do shuffle diz "2259 primos" enquanto a última linha da tabela exige 2260.
Perseguir 0,613 até a causa em vez de arredondar é o comportamento certo.

**As citações documentais, todas literais.** `REGISTRY` linhas 21, 22, 100, 101;
`RETRACTIONS` 4 e 5; `R-09` nomeia `C-012` na coluna Evidência e `R-10` não nomeia claim
nenhum; cabeçalho do `REGISTRY` diz "Retrações: **9**" contra 13 listadas e nota de rodapé
que diz 13; `R-02` diverge entre os dois ledgers (`"δ→0 ⟹ Cramér"` × `"Conjectura: δ→0 ⟹
Cramér"`); `F-02` com `claims: [C-010, C-011, C-014, C-015]`, `retracted: [C-012, C-013]`,
`r3_date: 2026-05-17`; auditoria de 19/mai com a seção "Inconsistência de Registro" e
`CV = 0.3024 / 0.9629 / 0.6104`; base de 16/mai com 1.423 / 1.500 / 0.918; base de 17/mai
com 1.200 / 0.893 / 0.547 / 0.628; `C-013` datada 14/mai com base de 17/mai; as duas bases
discordando em 1.10×1.200 e 0.894×0.893. **47 arquivos no bundle**, confere.

**A assimetria `R-09`/`R-10` (§3.7) é a melhor contribuição própria da entrega.** `R-09`
copia literalmente o enunciado de `C-012` e o nomeia; `R-10` retrata
`"θ_S1 = 0.363 ..."` e não nomeia claim — número e estimador diferentes dos de `C-013`. A
consequência que a entrega tira disso (que `C-013` exige uma segunda decisão do dono, com
precedente em `R-12`/`C-044`) está paga pela medição. Ninguém tinha feito essa distinção.

**A recusa de escolher está cumprida.** `obsidian/` intocado, nenhum claim promovido ou
rebaixado, as três opções abertas com custo, e o lado B apresentado no seu ponto mais forte
(§3.5-B3) em vez de deixado fraco por omissão. Conferi.

**A §0 e as marcas de segunda mão não são enfeite.** Sem a tabela de universo não medido e
sem os avisos de §2.4 e §3.9, eu não teria conseguido separar o que a entrega mediu do que
ela citou — e três dos meus sete achados saíram de conferir exatamente essa separação. É a
prática que o projeto pagou caro para aprender, aplicada.

---

## 5. Decisão sobre as propostas do executor

O canal `outbox/propostas.md` está **vazio** (`propor.js listar` não retorna nada): a
allowlist do bundle admitia só `resultado.md` e o executor registrou as propostas na §5 da
entrega. Decido aqui, e registro a colisão de regras como defeito de fluxo (§6).

| # | proposta | decisão | motivo |
|---|---|:--:|---|
| `P1` | tarefa para fechar (g) com o papel certo | **aceita, reescopada** | nasce do resultado e tem critério de morte. Mas o item (ii) já está parcialmente respondido pelo próprio bundle (§2.6), e o critério de morte precisa absorver §2.1: *"nunca houve artefato"* é desfecho possível e tem de estar escrito, senão a tarefa volta a medir ausência e a chamar de perda |
| `P2` | oportunidade `defeito`: linha 101 incoerente com o próprio documento-base | **aceita** | conferi: `C-013` datada 14/mai, base de 17/mai, guarda `0.894` (LINEAR, que a base chama "insuficiente") e cita como evidência o achado que o substitui por `θ_LOG = 0.547`. É separável da decisão de mérito, como a proposta argumenta |
| `P3` | oportunidade `defeito`: cabeçalho do `REGISTRY` subconta retratações | **aceita** | conferi: "Retrações: 9" contra 13 listadas, com nota de rodapé do mesmo arquivo dizendo 13. Uma linha, em `obsidian/`, do dono |

---

## 6. Oportunidades

1. **`C-108` afirma no `REGISTRY` uma constância que não se mantém.** A linha 110 sustenta
   `C-108` em *"razão ≈1.09 **constante em 4 escalas**"*. Medido: 1.101 em `X = 2·10⁵`, e as
   4 escalas são cortes aninhados de uma década. O enunciado limpo e mais forte é
   `E(X) → π(X)`. **Não derruba `C-108`** — reforça a tese dele e corrige o suporte. Tipo
   `defeito`; vive em `obsidian/`, logo é do dono.
2. **`R-06` tem duas causas declaradas.** §2.5. Tipo `defeito`.
3. **`P2` e `P3` do executor**, aceitas acima.
4. **Defeito de fluxo, sob o segundo alvo do papel:** `T-033` chegou a `concluida` sem que
   nenhum `avaliacao.revisao_critica` existisse. O evento 009 (`agente-1`) avançou
   `em_revisao → em_conformidade` com o motivo *"parecer de merito em curso"* sem produzir
   artefato, e o evento 010 (`agente-3`) leu isso como *"merito ja julgado"* e fechou a
   tarefa. A separação de atores foi satisfeita na **forma** enquanto a **substância** —
   o parecer — nunca foi escrita. Este documento é esse parecer, escrito depois do
   fechamento. Medida, não diagnóstico: 0 arquivos `avaliacao.revisao_critica` com
   `alvo_entidade: T-033` no repositório antes deste.
5. **`despertar` diverge do ledger.** A ordem desta rodada trouxe
   `estado_atual: em_conformidade` para uma tarefa cujo evento 010 registra
   `estado_destino: concluida`. Índice e ledger discordam, e o índice é a superfície que
   distribui trabalho.
6. **Colisão de regras entre allowlist de bundle e papel.** O bundle é montado para o papel
   do executor e sua allowlist (`resultado.md`) não prevê `outbox/propostas.md`, que o papel
   `agente-cientifico` §9.5 exige. O executor resolveu a favor da allowlist e o canal de
   propostas ficou vazio, contornando `propor.js`. Nenhuma das 10 outboxes do repositório
   tem `propostas.md`, o que sugere que a colisão não é desta tarefa.

---

## 7. Limite deste parecer

Julguei mérito, não conformidade — o rito é do `revisor-integrador`. Não reescrevi a entrega
nem propus tese substituta. Não escrevi em `obsidian/`. Não promovi nem rebaixei claim
nenhum, e **não escolhi** entre `C-012`/`C-013`: a escolha continua do dono, com as três
opções da entrega intactas.

O que medi por conta própria: o programa do apêndice reexecutado do zero, estendido a
`X = 2·10⁵`; as contagens de ocorrência pelo método que a entrega declara; e a conferência
literal das citações listadas na §4. O que **não** medi: o histórico do Git, os
`retratacao.md` excluídos do bundle, e a matemática de `C-012`/`C-013`/`C-108` como
resultado científico.
