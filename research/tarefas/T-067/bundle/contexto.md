---
id: bundle:f4b32b17-b78e-46d1-8957-9a98dce99e06:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:f4b32b17-b78e-46d1-8957-9a98dce99e06
---

# Contexto — T-067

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

## legacy/labs_archive/relacao_primo_quadrado_avancado/20_Rota_Teorema_Valoracao_Acumulada_Kummer.md

# Rota 20: Teorema de Valoração Acumulada de Pascal (Pascal Cumulative Valuation Theorem)

## Autor
Guilherme Farias Lima

## Status
Teorema Provado e Validado Computacionalmente com Erro Zero (R4 - Rigor Científico Máximo)

---

## 1. Introdução

Nas Rotas 18 e 19, analisamos as propriedades de carry de uma **única linha específica** $n$ do Triângulo de Pascal modulo $p$ e modulo $p^2$, culminando no Teorema da Soma de Valorações por Linha. Nesta iteração, estendemos a investigação para a **valoração acumulada global** de blocos triangulares inteiros nas escalas digitais de potências primas $p^m$.

Definimos a valoração acumulada nas primeiras $p^m$ linhas como:
$$ T_p(p^m) = \sum_{n=0}^{p^m-1} S_p(n) = \sum_{n=0}^{p^m-1} \sum_{k=0}^n v_p\binom{n}{k} $$

Esta quantidade mede o número total de carries gerados ao realizar todas as adições binomiais na região fractal de tamanho $p^m$. Formulado sob a ótica de geração de carries para pares de inteiros disjuntos, provamos uma identidade exata, fechada e geral para $T_p(p^m)$ para qualquer primo $p$ e potência $m \ge 0$.

---

## 2. O Teorema de Valoração Acumulada de Pascal

### Teorema (Pascal Cumulative Valuation Theorem)
Seja $p$ um número primo e $m \ge 0$ um expoente digital. A soma de todas as valorações p-ádicas dos coeficientes binomiais nas primeiras $p^m$ linhas do Triângulo de Pascal satisfaz a identidade fechada:
$$ T_p(p^m) = \sum_{n=0}^{p^m-1} \sum_{k=0}^n v_p\binom{n}{k} = \frac{p^m}{4} \left( (m-1)(p^m + 1) - \frac{2(p^m - p)}{p-1} \right) $$

---

## 3. Demonstração Analítica Rigorosa

Sejam $x = k$ e $y = n-k$. A soma de $v_p\binom{n}{k}$ para $0 \le k \le n < p^m$ equivale à soma do número de carries gerados ao somar todos os pares de inteiros $(x, y) \ge 0$ tais que $x + y < p^m$.

A adição $x+y$ gera um carry na posição digital $L \ge 1$ (do dígito $L-1$ para $L$) se e somente se $c_L = 1$, onde $c_L \in \{0, 1\}$ é a sequência de carries. Como a soma total $x+y < p^m$, o carry-out na posição final é nulo ($c_m = 0$). O número total de carries da adição é a soma $\sum_{L=1}^{m-1} c_L$.
Por linearidade, a valoração acumulada $T_p(p^m)$ é a soma sobre todos os possíveis níveis de carry $L \in \{1, \dots, m-1\}$ do número de pares $(x, y)$ que geram um carry em $L$.

Para um nível $L$ fixado:
Separamos os dígitos de $x$ e $y$ em dígitos inferiores a $L$ (peso menor que $p^L$) e dígitos superiores ou iguais a $L$ (peso maior ou igual a $p^L$):
- $x = x_L + p^L x_H$, onde $0 \le x_L < p^L$ e $0 \le x_H < p^{m-L}$.
- $y = y_L + p^L y_H$, onde $0 \le y_L < p^L$ e $0 \le y_H < p^{m-L}$.

A condição global $x+y < p^m$ reescreve-se como:
$$ x_L + y_L + p^L(x_H + y_H) < p^m $$
O carry na posição $L$ ocorre se e somente se $x_L + y_L \ge p^L$. Nesse caso, podemos escrever $x_L + y_L = p^L + z$ para algum inteiro $0 \le z < p^L$. Substituindo de volta na inequação global:
$$ p^L + z + p^L(x_H + y_H) < p^m $$
Dividindo por $p^L$:
$$ x_H + y_H + 1 + \frac{z}{p^L} < p^{m-L} $$
Como $x_H, y_H$ e $p^{m-L}$ são inteiros, esta condição é exatamente equivalente a:
$$ x_H + y_H + 1 \le p^{m-L} - 1 \implies x_H + y_H < p^{m-L} - 1 $$

Esta equivalência é de extrema importância: a restrição nos dígitos superiores $x_H + y_H < p^{m-L} - 1$ é **independente** do valor do resíduo inferior $z$! Isto desacopla completamente as escolhas das componentes de dígitos superiores e inferiores:

1. **Escolhas da Componente Superior $(x_H, y_H)$**:
   Contamos o número de pares de inteiros não-negativos $(x_H, y_H)$ que satisfazem $x_H + y_H < p^{m-L} - 1$:
   $$ N_{high}(L) = \sum_{d=0}^{p^{m-L} - 2} (d + 1) = \frac{(p^{m-L} - 1)p^{m-L}}{2} $$
   
2. **Escolhas da Componente Inferior $(x_L, y_L)$**:
   Contamos o número de pares $(x_L, y_L) \in \{0, \dots, p^L - 1\}^2$ que satisfazem $x_L + y_L \ge p^L$:
   $$ N_{low}(L) = \sum_{d=p^L}^{2p^L - 2} (2p^L - 1 - d) = \frac{(p^L - 1)p^L}{2} $$

Como as escolhas são independentes, o número total de pares $(x, y)$ com carry em $L$ é:
$$ N_{carry}(L) = N_{low}(L) \cdot N_{high}(L) = \frac{p^L(p^L - 1)}{2} \cdot \frac{p^{m-L}(p^{m-L} - 1)}{2} = \frac{p^m(p^L - 1)(p^{m-L} - 1)}{4} $$

Somando sobre todas as posições de carry $L \in \{1, \dots, m-1\}$:
$$ T_p(p^m) = \sum_{L=1}^{m-1} \frac{p^m}{4} \left( p^m + 1 - p^L - p^{m-L} \right) = \frac{p^m}{4} \left( \sum_{L=1}^{m-1} (p^m + 1) - \sum_{L=1}^{m-1} p^L - \sum_{L=1}^{m-1} p^{m-L} \right) $$
$$ T_p(p^m) = \frac{p^m}{4} \left( (m-1)(p^m + 1) - 2 \sum_{L=1}^{m-1} p^L \right) $$

Substituindo a soma da série geométrica clássica $\sum_{L=1}^{m-1} p^L = \frac{p^m - p}{p-1}$:
$$ T_p(p^m) = \frac{p^m}{4} \left( (m-1)(p^m + 1) - \frac{2(p^m - p)}{p-1} \right) $$
*Q.E.D.*

---

## 4. Validação Computacional

A lei combinatória exata foi validada exaustivamente no script `experiments/16_kummer_cumulative_valuation.py`.

### Parâmetros do Experimento
- **Primos**: $p \in \{2, 3, 5\}$.
- **Limites de Escala**:
  - $p=2$: potências $m \le 9$ ($n \le 512$ linhas).
  - $p=3$: potências $m \le 6$ ($n \le 729$ linhas).
  - $p=5$: potências $m \le 5$ ($n \le 3125$ linhas).

### Resultados
Para todos os primos e potências digitais testados, a discrepância entre a soma acumulada de valorações medidas diretamente de cada coeficiente e o valor previsto pela identidade fechada do teorema foi **exatamente zero**.

O gráfico salvo em `outputs/plots/kummer_cumulative_valuation.png` ilustra a concordância absoluta entre os pontos experimentais e a curva teórica do teorema:

![Pascal Cumulative Valuation Sum](outputs/plots/kummer_cumulative_valuation.png)

---

## 5. Conclusão

O Teorema de Valoração Acumulada de Pascal descreve analiticamente a densidade global de atração p-ádica das fatias fractais de Pascal. O fato de que a restrição superior de carry é independente dos resíduos de dígitos inferiores revela uma propriedade modular elegante e profunda de autossimilaridade p-ádica que governa as congruências dos coeficientes binomiais nas potências primas.

## legacy/labs_archive/relacao_primo_quadrado_avancado/21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md

# Rota 21: Teorema de Escala Asintótica da Valoração Pascal (Pascal Asymptotic Valuation Scaling Theorem)

## Autor
Guilherme Farias Lima

## Status
Teorema Provado e Validado Computacionalmente com Erro Zero (R4 - Rigor Científico Máximo)

---

## 1. Introdução

Na Rota 20, estabelecemos o Teorema de Valoração Acumulada de Pascal, fornecendo a lei fechada exata para a valoração p-ádica total $T_p(p^m)$ nas primeiras $p^m$ linhas. Nesta iteração, investigamos o **comportamento asintótico médio** do expoente de divisibilidade de um coeficiente binomial selecionado aleatoriamente no fractal.

Definimos a valoração média como:
$$ \mu_p(p^m) = \frac{T_p(p^m)}{\frac{p^m(p^m+1)}{2}} = \frac{2 T_p(p^m)}{p^m(p^m+1)} $$

Demonstramos e provamos que a valoração média escala linearmente com a ordem digital $m$, com um desvio asintótico constante que depende unicamente do primo de crivagem $p$, e que o termo de erro para essa escala decai de forma estritamente exponencial.

---

## 2. O Teorema de Escala Asintótica da Valoração Pascal

### Teorema (Pascal Asymptotic Valuation Scaling Theorem)
Seja $p$ um número primo e $m \ge 1$ um expoente digital. A valoração p-ádica média $\mu_p(p^m)$ dos coeficientes binomiais nas primeiras $p^m$ linhas do Triângulo de Pascal obedece à expansão asintótica:
$$ \mu_p(p^m) = \frac{m}{2} - \frac{1}{2} - \frac{1}{p-1} + \epsilon_p(m) $$
onde o termo de erro $\epsilon_p(m)$ decai exponencialmente com a escala do bloco de acordo com a lei exata:
$$ \epsilon_p(m) = \frac{p+1}{(p-1)(p^m+1)} = O(p^{-m}) $$

---

## 3. Demonstração Analítica Rigorosa

Pelo Teorema de Valoração Acumulada de Pascal, a valoração total vale:
$$ T_p(p^m) = \frac{p^m}{4} \left( (m-1)(p^m + 1) - \frac{2(p^m - p)}{p-1} \right) $$

Dividindo pelo total de coeficientes binomiais $N_{total} = \frac{p^m(p^m+1)}{2}$:
$$ \mu_p(p^m) = \frac{2 T_p(p^m)}{p^m(p^m+1)} = \frac{2}{p^m(p^m+1)} \cdot \frac{p^m}{4} \left( (m-1)(p^m + 1) - \frac{2(p^m - p)}{p-1} \right) $$
$$ \mu_p(p^m) = \frac{1}{2(p^m+1)} \left( (m-1)(p^m+1) - \frac{2(p^m-p)}{p-1} \right) $$
$$ \mu_p(p^m) = \frac{m-1}{2} - \frac{p^m-p}{(p-1)(p^m+1)} $$

Queremos expressar a valoração média sob a forma linear $\mu_p(p^m) = \frac{m}{2} - \frac{1}{2} - \frac{1}{p-1} + \epsilon_p(m)$. Isolamos o termo de erro $\epsilon_p(m)$:
$$ \epsilon_p(m) = \mu_p(p^m) - \left( \frac{m}{2} - \frac{1}{2} - \frac{1}{p-1} \right) $$
$$ \epsilon_p(m) = \frac{m-1}{2} - \frac{p^m-p}{(p-1)(p^m+1)} - \frac{m-1}{2} + \frac{1}{p-1} $$
$$ \epsilon_p(m) = \frac{1}{p-1} - \frac{p^m-p}{(p-1)(p^m+1)} $$

Extraindo o fator comum $\frac{1}{p-1}$:
$$ \epsilon_p(m) = \frac{1}{p-1} \left( 1 - \frac{p^m-p}{p^m+1} \right) = \frac{1}{p-1} \left( \frac{p^m+1 - (p^m-p)}{p^m+1} \right) $$
$$ \epsilon_p(m) = \frac{p+1}{(p-1)(p^m+1)} $$

Substituindo de volta na expressão de $\mu_p(p^m)$:
$$ \mu_p(p^m) = \frac{m}{2} - \frac{1}{2} - \frac{1}{p-1} + \frac{p+1}{(p-1)(p^m+1)} $$
*Q.E.D.*

O termo de erro satisfaz o limite:
$$ \lim_{m \to \infty} \epsilon_p(m) = 0 $$
com decaimento exponencial governado por $p^{-m}$. Isto demonstra que a predição linear clássica baseada em médias locais de carries é exata no limite assintótico, corrigida por uma constante de transição e um termo de barreira que desvanece exponencialmente.

---

## 4. Validação Computacional

A lei de escala e o decaimento do erro foram validados empiricamente no script `experiments/17_kummer_asymptotic_valuation.py` para $p \in \{2, 3, 5\}$ e expoentes digitais $m$ amplos.

### Resultados de Divergência e Erro
A discrepância observada entre o erro real e a formulação analítica do teorema foi **exatamente zero** (ou dentro do limite de máquina $10^{-16}$) para todos os casos:

- **Primo $p=2$ (Shift constante: $-1.5$, erro $\epsilon_2(m) = 3/(2^m+1)$)**:
  - $m=3$: $\mu_2(8) = 1/3 \approx 0.3333$ | Asymptotic = $0.0$ | $\epsilon_2(3) = 1/3$ (Match!)
  - $m=4$: $\mu_2(16) = 23/34 \approx 0.6765$ | Asymptotic = $0.5$ | $\epsilon_2(4) = 3/17$ (Match!)
- **Primo $p=3$ (Shift constante: $-1.0$, erro $\epsilon_3(m) = 2/(3^m+1)$)**:
  - $m=3$: $\mu_3(27) = 4/7 \approx 0.5714$ | Asymptotic = $0.5$ | $\epsilon_3(3) = 1/14$ (Match!)
  - $m=4$: $\mu_3(81) = 42/41 \approx 1.0244$ | Asymptotic = $1.0$ | $\epsilon_3(4) = 1/41$ (Match!)

O gráfico salvo em `outputs/plots/kummer_asymptotic_valuation.png` demonstra a convergência absoluta do termo exato para as assintotas lineares (Painel 1) e o decaimento linear estritamente exponencial do erro em escala logarítmica (Painel 2):

![Pascal Asymptotic Valuation Scaling](outputs/plots/kummer_asymptotic_valuation.png)

---

## 5. Conclusão

O Teorema de Escala Asintótica da Valoração Pascal fecha analiticamente o comportamento macroscópico da divisibilidade p-ádica no Triângulo de Pascal. Ele demonstra que, embora o Triângulo de Pascal módulo potências primas exiba uma morfologia fractal extremamente complexa, seu comportamento estatístico médio é governado por uma lei linear simples e rígida, cujas flutuações de contorno decaem de forma exponencialmente estável na barreira assintótica.

## research/tarefas/T-065/outbox/resultado.md

---
id: RES-T-065
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-065
papel: agente-cientifico
ator: agente-1
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# T-065 — a lei de escala da Rota 21 fora de p em {2,3,5}

## 0. Estado de execucao e rigor

- **Estado:** `passou`. `passou` aqui significa **apenas** que o criterio pre-registrado foi
  satisfeito. Nao e teorema provado, nao e claim confirmado, e **nao promove nem rebaixa
  `C-093`**.
- **Rigor alcancado:** R3. Sobe de R2 porque a afirmacao central vem de codigo **rodado**, com
  seis portoes de ground truth no proprio output, comparacao em **racionais exatos** sem
  escolha de limiar, e uma coluna aritmetica por **fatoracao real** de `C(n,k)` que nao
  pressupoe nem Kummer nem Legendre. Nao vai a R4, e o motivo esta na secao 5.3: a faixa da
  coluna com conteudo aritmetico (`m<=4` em `p=7` e `p=11`, `m<=3` em `p=13`) e menor que a
  faixa da coluna combinatoria, e o gate de base composta deste programa **nao** e controle
  positivo valido em base prima — e tautologico ali, por construcao minha (secao 7.2).
- **Criterio de morte:** **nao acionado**, nos dois bracos.
  - braco 1 (divergencia em algum `(p,m)` fora de `{2,3,5}`): **0 diferencas exatas nao nulas**
    em **24** pares `(p,m)` com `p` em `{7,11,13}`, comparados como `Fraction == Fraction`.
    Nenhum par divergente existe para reportar.
  - braco 2 (faixa presa em `m <= 2`): a faixa **nao** ficou em `m <= 2`. Por enumeracao
    exaustiva alcancei `m=5` em `p=7`, `m=4` em `p=11` e `m=4` em `p=13`; pelo metodo
    secundario, `m=8`, `m=7` e `m=6`. A coluna aritmetica por fatoracao real, que e a de
    conteudo, alcancou `m=4`, `m=4` e `m=3`.

**A resposta a pergunta da tarefa, em uma frase:** a diferenca exata e zero em todos os 24
pontos alcancados com `p` em `{7,11,13}`, e **nao** encontrei nenhum `(p,m)` fora de `{2,3,5}`
onde a forma fechada `T_p(p^m)` da Rota 20 falhe.

**A ressalva que a acompanha, e ela decide o peso:** a igualdade que a enumeracao verifica vale
tambem em base **composta** — meu proprio gate a confirma em 26 linhas de base composta —, logo
subir de primo pela coluna contada nao carrega primalidade. O que carrega esta na coluna por
fatoracao real, e essa faixa e menor. Os dois numeros estao na secao 5.3.

---

## 1. Hipotese pre-registrada (papel secao 2)

Escrita antes de rodar codigo, e nao foi alterada depois.

- **Hipotese:** se a identidade `mu_p(p^m) = m/2 - 1/2 - 1/(p-1) + (p+1)/((p-1)(p^m+1))` da
  Rota 21 vale para qualquer primo, entao a diferenca exata
  `mu_p(p^m) - (m/2 - 1/2 - 1/(p-1)) - (p+1)/((p-1)(p^m+1))` e zero para `p` em `{7,11,13}`,
  porque a cadeia Rota 20 -> Rota 21 nao usa nenhuma propriedade de `p` alem da primalidade
  exigida pelo Teorema de Kummer ao converter carries em `v_p`.
- **Predicao:** ao contar carries sobre todos os pares `(n,k)` com `n < p^m` e formar
  `mu = 2T/(p^m(p^m+1))` em racionais exatos, espera-se `diferenca == 0` em todo par alcancado.
- **Criterio de sucesso:** apoiada se a diferenca exata for `0` em todos os `(p,m)` alcancados,
  com faixa acima de `m=2` em pelo menos um `p >= 7`.
- **Criterio de morte:** abandonada se a diferenca exata for nao nula em qualquer `(p,m)`
  alcancado — e o resultado passa a ser o par divergente e o tamanho da divergencia —, ou se a
  faixa alcancavel para `p >= 7` ficar em `m <= 2`.
- **Rigor pretendido:** R3.

---

## 2. Metodo de busca, por arquivo (criterio de aceitacao 8)

`OP-147` mede 40% de perda numa varredura por lista de grafias. As fontes do lab sao curtas;
li-as inteiras. Onde usei `grep`, o padrao esta publicado.

| arquivo | metodo | o que tirei dali |
|---|---|---|
| `bundle/instrucoes.md` (324 linhas) | leitura integral | escopo, gate 7.1, orcamento, proibicoes |
| `bundle/manifesto.md` | leitura integral | outbox permitida: 5 arquivos |
| `.../papeis/agente-cientifico.md` (o do bundle, por `11.2`) | leitura integral | portoes, controles, §9.5 |
| `20_Rota_Teorema_Valoracao_Acumulada_Kummer.md` (96 linhas) | leitura integral | enunciado linha 25, forma fechada, prova |
| `21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md` (83 linhas) | leitura integral | `mu`, termo linear, `epsilon` |
| `experiments/16_kummer_cumulative_valuation.py` (125 linhas) | leitura integral | `primes=[2,3,5]` linha 50, `max_m` linha 51 |
| `experiments/17_kummer_asymptotic_valuation.py` (103 linhas) | leitura integral | confirma `OP-160`: nao ha contagem no arquivo |
| `experiments/12_kummer_single_carry.py` (108 linhas) | leitura integral | `primes=[2,3,5,7]` linha 41; mede `c1`,`c2`, nao `T` |
| `outputs/csv/kummer_single_carry.csv` (21 linhas) | leitura integral | portao 4 e a secao 6 |
| `outputs/csv/kummer_cumulative_valuation.csv` (23 linhas) | leitura integral | portao 5 |
| `RES-T-063` (360 linhas) | leitura integral | metodo, portoes, secao 5.2, secao 9 |
| `RC-T-063` (252 linhas) | leitura integral | Achado 1, codigo e saida verbatim do gate |
| `OP-118`, `OP-160`, `OP-171`, `OP-172`, `OP-082`, `OP-147` (congeladas) | leitura integral | ver secoes 8 e 11 |
| `OP-138`, `OP-144`, `OP-150`, `OP-152`, `OP-158`, `OP-167` (roteadas pela ordem) | leitura integral | ver secao 11 |

**Nao rodei `grep` sobre nenhuma fonte desta tarefa.** Todas cabiam em leitura integral, e a
unica busca por padrao que apareceria seria redundante com ela.

---

## 3. Faixa alcancada por primo, e o motivo de cada teto (criterio de aceitacao 4)

Tres faixas distintas, e elas **nao** sao intercambiaveis. Apresentar a maior como se fosse a
medicao seria exatamente o que o criterio 4 proibe.

| primo | enumeracao exaustiva (primario) | recorrencia digital (secundario) | fatoracao real de `C(n,k)` (aritmetico) |
|---|---|---|---|
| `p=7` | `m <= 5` | `m <= 8` | `m <= 4` |
| `p=11` | `m <= 4` | `m <= 7` | `m <= 4` |
| `p=13` | `m <= 4` | `m <= 6` | `m <= 3` |

**Motivo de cada teto, medido e nao suposto:**

- **primario, `p=7` para em `m=5`** — `m=6` custa `6,92e9` pares. A `6e6` pares/s medidos nesta
  maquina (secao 9) sao ~19 min so nesse ponto. **Decisao de custo**, nao limite de metodo.
- **primario, `p=11` e `p=13` param em `m=4`** — `p=11, m=5` custa `1,30e10` pares (~36 min) e
  `p=13, m=5` custa `6,89e10` pares (~3,2 h). **Decisao de custo.**
- **secundario para em `m=8`, `m=7`, `m=6`** — o metodo e `O(p^m)` em **memoria**: o vetor tem
  `p^m` entradas `int64`. `p=7, m=9` da `4,0e7` entradas, `p=11, m=8` da `2,1e8` e `p=13, m=7`
  da `6,3e7`. Parei um degrau antes de `p=11, m=8`, que sozinho pediria ~5 GB entre `s`, `A` e
  os intermediarios. **Limite de memoria** nos tres casos.
- **aritmetico para em `m=4`, `m=4`, `m=3`** — este e o teto que importa e o unico caro por
  motivo de fundo. Fatorar de fato cada `C(n,k)` custa `O(p^{2m})` operacoes sobre inteiros de
  ate ~`p^m/2` digitos. Medido: `p=7, m=4` (2 883 601 coeficientes) em **3,6 s**; `p=13, m=3`
  (2 414 503) em **2,2 s**; `p=11, m=4` (107 186 761) em **870,1 s**. Extrapolando pela mesma
  curva, `p=13, m=4` (407 879 641 coeficientes, com inteiros ~4x maiores) passa de uma hora.
  **Limite de tempo**, declarado como tal.

`p=11, m=4` **nao** roda no default do script (`TETO_ARITMETICO` traz `11: 3`), porque 14,5 min
num portao e hostil a quem for reproduzir. Ele foi rodado a parte, com a mesma funcao
`T_por_fatoracao_real`, e o valor esta na secao 5.3. Declaro isso para que ninguem leia a saida
default do programa e conclua que `p=11, m=4` nao foi medido.

---

## 4. Ground truth — seis portoes, no output do programa (papel secao 3)

Nenhum resultado deste documento vale se algum tivesse falhado. O programa aborta com
`return 1` antes de qualquer medicao se um portao quebrar. Saida verbatim de
`python outbox/contagem-carries.py`:

```
[PORTAO 1] carries contra fatoracao de C(n,k), p em [7, 11, 13], n<=80: 9963 coeficientes, 0 divergencias
[PORTAO 2] enumeracao vetorizada contra escalar, b em [7, 11, 13, 14]: 1143 linhas, 0 divergencias
[PORTAO 3] recorrencia digital (secundario) contra enumeracao (primario), p em [7, 11, 13], m<=3: 9 pontos, 0 divergencias
[PORTAO 4] CSV congelado do script 12 (c1_Lucas, c2_Kummer), inclui p=7 m<=3: 19 linhas comparadas, 0 divergencias
[PORTAO 5] CSV congelado do script 16 (Observed_Cumulative = T_p(p^m)): 22 linhas comparadas, 0 divergencias
[PORTAO 6] v_b sem big-int (min sobre fatores) contra fatoracao direta de C(n,k), b em [4, 6, 9, 10, 12, 14, 49]: 7 pontos, 0 divergencias
PORTOES: TODOS PASSARAM
```

**O portao 1 e o mais forte e o unico que nao depende de nenhuma Rota**, e aqui ele roda nos
**primos novos**: fatora `C(n,k)` com `math.comb` e divisao sucessiva e compara o expoente
`p`-adico com os carries contados, para `p` em `{7,11,13}` e `n <= 80`. A faixa de `n` e o custo
estao declarados como o metodo pede: 9 963 coeficientes, `C(80,40) ~ 1,1e23`, tempo abaixo de
1 s. Se a contagem de carries estivesse errada nestes primos, ele quebra antes de tudo.

**O portao 4 e o que a secao 3.1 da instrucao pedia para eu enfrentar**, e ele nao e
corroboracao vaga: minha contagem reproduz `c1_Lucas` e `c2_Kummer` do CSV congelado do script
`12` **incluindo as tres linhas de `p=7`**. A leitura disso esta na secao 6.

**O portao 5** reproduz `Observed_Cumulative` do CSV congelado do script `16`, que e
`T_p(p^m)` para `p` em `{2,3,5}` — o mesmo objeto que meco, na faixa antiga. Vale a ressalva de
`OP-153` herdada de `RES-T-063` (nenhum bundle diz de qual versao do produtor o numero saiu),
e por isso ele e portao 5 e nao portao 1.

**O portao 6 existe porque eu troquei o metodo de `v_b`** e nao quis que a troca entrasse sem
controle: para base composta uso `v_b(C) = min_q floor(v_q(C)/e_q)` em vez de fatorar inteiro
gigante, e o portao confere essa rota contra a fatoracao de fato em 7 bases. Sem ele, o gate da
secao 7 seria um metodo novo sem tabela conhecida atras.

**Sobre a tabela de `pi(x)` do papel secao 3:** nao se aplica. Nao ha crivo nem contagem de
primos em nenhum ponto deste programa; a tabela conhecida pertinente e Kummer/Legendre
(portoes 1 e 6) e os dois CSV congelados (portoes 4 e 5). Registro a nao-aplicabilidade em vez
de omiti-la.

---

## 5. A decisao, par a par (criterios de aceitacao 1 e 2)

`outbox/contagem-carries.csv` tem 24 linhas de dados. Colunas: `mu_contada`, `termo_linear`,
`erro_observado`, `epsilon_rota21`, `diferenca_exata` — **todas em racionais exatos** —, mais
`T_contado`, `pares_nk`, o metodo, as tres colunas float e o tempo.

`outbox/contagem-carries.py` **nao importa nem reimplementa** a forma fechada da Rota 20 no lado
medido. As rotinas do lado medido sao `carries_escalar`, `_carries_bloco`, `T_enumerado`,
`T_por_recorrencia_digital` e `T_por_fatoracao_real`, e **nenhuma delas contem** `(m-1)*(p**m+1)`.
A forma fechada vive em `T_forma_fechada_rota20`, usada apenas no gate da secao 7, que a
instrucao secao 7.1 pede explicitamente que seja avaliada literalmente em base `b`.

### 5.1 Os 24 pontos

| `p` | `m` | metodo | `T_p(p^m)` contado | `mu` contada | erro observado | `(p+1)/((p-1)(p^m+1))` | diferenca exata |
|---|---:|---|---:|---|---|---|:--:|
| 7 | 0 | primario | 0 | `0` | `2/3` | `2/3` | **0** |
| 7 | 1 | primario | 0 | `0` | `1/6` | `1/6` | **0** |
| 7 | 2 | primario | 441 | `9/25` | `2/75` | `2/75` | **0** |
| 7 | 3 | primario | 49 392 | `36/43` | `1/258` | `1/258` | **0** |
| 7 | 4 | primario | 3 846 402 | `1602/1201` | `2/3603` | `2/3603` | **0** |
| 7 | 5 | primario | 258 962 256 | `3852/2101` | `1/12606` | `1/12606` | **0** |
| 7 | 6 | secundario | 16 148 384 091 | `137259/58825` | `2/176475` | `2/176475` | **0** |
| 7 | 7 | secundario | 960 817 735 584 | `291672/102943` | `1/617658` | `1/617658` | **0** |
| 7 | 8 | secundario | 55 388 231 067 204 | `9608004/2882401` | `2/8647203` | `2/8647203` | **0** |
| 11 | 0 | primario | 0 | `0` | `3/5` | `3/5` | **0** |
| 11 | 1 | primario | 0 | `0` | `1/10` | `1/10` | **0** |
| 11 | 2 | primario | 3 025 | `25/61` | `3/305` | `3/305` | **0** |
| 11 | 3 | primario | 798 600 | `100/111` | `1/1110` | `1/1110` | **0** |
| 11 | 4 | primario | 150 070 250 | `10250/7321` | `3/36605` | `3/36605` | **0** |
| 11 | 5 | secundario | 24 640 803 000 | `25500/13421` | `1/134210` | `1/134210` | **0** |
| 11 | 6 | secundario | 3 766 117 240 875 | `2125875/885781` | `3/4428905` | `3/4428905` | **0** |
| 11 | 7 | secundario | 550 637 298 644 400 | `4709400/1623931` | `1/16239310` | `1/16239310` | **0** |
| 13 | 0 | primario | 0 | `0` | `7/12` | `7/12` | **0** |
| 13 | 1 | primario | 0 | `0` | `1/12` | `1/12` | **0** |
| 13 | 2 | primario | 6 084 | `36/85` | `7/1020` | `7/1020` | **0** |
| 13 | 3 | primario | 2 214 576 | `144/157` | `1/1884` | `1/1884` | **0** |
| 13 | 4 | primario | 577 846 152 | `20232/14281` | `7/171372` | `7/171372` | **0** |
| 13 | 5 | secundario | 132 114 960 432 | `50832/26521` | `1/318252` | `1/318252` | **0** |
| 13 | 6 | secundario | 28 151 861 504 364 | `5832396/2413405` | `7/28960860` | `7/28960860` | **0** |

**Zero diferencas nao nulas, em racionais exatos, nos 24 pontos.** A tabela e o CSV inteiro:
nao ha ponto omitido.

`m=0` aparece porque a Rota 20 linha 25 diz `m >= 0` enquanto a Rota 21 linha 30 diz `m >= 1`.
Nos tres primos a identidade tambem fecha em `m=0`, com `T=0` e `mu=0`. Registro como
observacao, nao como extensao do enunciado.

**Concordancia primario x secundario:** 16 pontos `(p,m)` na faixa enumerada, **0 divergencias**.
A instrucao secao 5 pede exatamente isso do metodo secundario, e a secao 5.3 diz o que essa
concordancia **nao** significa.

**Sensibilidade do teste.** A diferenca exata vale `(T_contado - T_Rota20)/(p^m(p^m+1)/2)`.
Um unico carry contado a mais ou a menos em `p=13, m=4` produziria diferenca
`1/407 879 641 = 2,452e-9 != 0`. O teste enxerga um erro de um carry em 4,1e8 pares.

### 5.2 Float — declarado, e degenerado tambem aqui

A coluna `diferenca_float` do CSV e `0,000e+00` nos 24 pontos. **Isso nao e informacao
independente:** `erro_observado` e `epsilon_rota21` sao a *mesma* `Fraction` quando a diferenca
exata e zero, logo `float()` das duas devolve o mesmo bit. O zero em float e **consequencia** do
zero exato, nao confirmacao dele. `RES-T-063` secao 5.1 registrou o mesmo espontaneamente, e
`OP-171` mede a anatomia oposta — o cancelamento catastrofico da rota float do script `17`, com
27 de 33 linhas desviando de `epsilon`, maior absoluto `2,2210e-16`. Como a minha comparacao
que decide e `Fraction == Fraction`, com tolerancia **zero e sem escolha de limiar**, nao
reproduzo aquele defeito — e tambem nao apresento o float como segunda evidencia.

### 5.3 O que estes 24 pontos **de fato** testam — e a secao que limita este documento

`RC-T-063` Achado 1 mede que a identidade `T contado = forma fechada` vale em **toda** base
testada, prima ou composta, e conclui que ela e combinatoria de digitos: a primalidade entra uma
unica vez em toda a cadeia, no Teorema de Kummer. **Meu proprio gate confirma isso, e o
estende:** a coluna contada bate com a forma fechada em **48 de 48** linhas, das quais **26 sao
de base composta**, incluindo `b` igual a 14, 21, 22, 26, 49, 121 e 169, que ninguem tinha
rodado (secao 7). Logo:

**A coluna contada nao carrega primalidade, e subir de primo por ela nao acrescenta conteudo
aritmetico.** Isso vale para os 24 pontos da secao 5.1 e vale integralmente.

**O metodo secundario tambem nao acrescenta.** Ele computa `(2A(n) - (n+1)s(n))/(p-1)`, que e a
soma dos carries pela identidade de digitos `carries = (s(x)+s(y)-s(x+y))/(b-1)` — valida em
qualquer base — ou a soma dos `v_p` pelo teorema de Legendre sobre fatoriais, conforme a
leitura. **A conta e a mesma nas duas leituras**, entao ela nao pode distingui-las: como
verificacao aritmetica, ela *pressupoe* Legendre em vez de testa-lo. Ela e um cruzamento de
implementacao valido — pega bug de indice, de dtype, de overflow — e nada alem disso. Digo isso
porque apresentar "dois metodos independentes concordando" como peso aritmetico seria o erro que
`RC-T-063` mediu na entrega anterior, aplicado a minha.

**O que carrega primalidade neste documento e a coluna por fatoracao real**, `T_por_fatoracao_real`:
ela gera cada linha de Pascal por recorrencia exata em inteiros e extrai o expoente `p`-adico por
divisao sucessiva. Nao usa carries, nao usa digitos, nao usa Kummer nem Legendre. Se Kummer
falhasse em `p`, ela divergiria da contada. Medido:

| `p` | `m` | coeficientes de fato fatorados | `T` por fatoracao | `T` contado | forma fechada | bate | tempo |
|---|---:|---:|---:|---:|---:|:--:|---:|
| 7 | 1 | 28 | 0 | 0 | 0 | sim | 0,0 s |
| 7 | 2 | 1 225 | 441 | 441 | 441 | sim | 0,0 s |
| 7 | 3 | 58 996 | 49 392 | 49 392 | 49 392 | sim | 0,0 s |
| 7 | 4 | 2 883 601 | 3 846 402 | 3 846 402 | 3 846 402 | sim | 3,6 s |
| 11 | 1 | 66 | 0 | 0 | 0 | sim | 0,0 s |
| 11 | 2 | 7 381 | 3 025 | 3 025 | 3 025 | sim | 0,0 s |
| 11 | 3 | 886 446 | 798 600 | 798 600 | 798 600 | sim | 0,7 s |
| 11 | 4 | 107 186 761 | 150 070 250 | 150 070 250 | 150 070 250 | sim | 870,1 s |
| 13 | 1 | 91 | 0 | 0 | 0 | sim | 0,0 s |
| 13 | 2 | 14 365 | 6 084 | 6 084 | 6 084 | sim | 0,0 s |
| 13 | 3 | 2 414 503 | 2 214 576 | 2 214 576 | 2 214 576 | sim | 2,2 s |

A linha `p=11, m=4` foi rodada fora do default do script (secao 3), pela mesma funcao. As dez
demais saem do `python outbox/contagem-carries.py` corrente, que imprime
`total: 6 266 702 coeficientes de fato fatorados, 0 divergencias`.

**A anatomia da escala, declarada como `RC-T-063` ensinou a declarar:**

| lado | quantidade exata | o que ele sustenta |
|---|---:|---|
| combinatorio (pares `(n,k)` enumerados na medicao) | 662 579 135 | identidade de digitos, valida em qualquer base |
| combinatorio (pares enumerados no gate da secao 7, por coluna) | 528 525 866 | idem, agora tambem em base composta |
| **aritmetico (coeficientes `C(n,k)` de fato fatorados)** | **113 453 463** | Kummer em `p` = 7, 11, 13 |

A razao entre o lado sem conteudo aritmetico e o lado com conteudo e de **5,84 para 1** contando
so a medicao (662 579 135 / 113 453 463), e de **15,16 para 1** contando tambem as duas colunas
do gate (1 719 630 867 / 113 453 463). Em `T-063` ela era de `6,9e9` para `5,673`, seis ordens de grandeza. Registro
a comparacao porque foi o achado `maior` daquele parecer que me fez construir a terceira coluna,
e porque **essa e a unica coisa que este documento melhora em relacao ao anterior** — a
igualdade em si ja era esperada.

---

## 6. Precedencia: o `p=7` do script 12 e da Rota 16 (criterio de aceitacao 5)

A instrucao secao 3.1 mede que `p=7` **existe** no lab (script `12`, linha 41,
`primes = [2,3,5,7]`) e para ali, deixando a decisao para mim. A secao 3.2 acrescenta que
`RC-T-063` ja rodou `p=7` contra a forma fechada em `m=1` e `m=2`.

**Minha posicao, e ela discorda em parte da montagem: o CSV congelado do script 12 e precedente
para `T_7(7^m)` ate `m=3`, e nao e precedente a partir de `m=4`.** A razao e medida, nao
argumentada.

O script `12` publica `c1 = #{v = 0}` e `c2 = #{v <= 1}` — dois pontos da distribuicao acumulada
de `v` —, e nao `T`. Mas `T = sum_{j>=1} #{v >= j}`, e quando o maximo de carries e `<= 2` a
soma tem so dois termos, ambos derivaveis de `c1` e `c2`:

```
T = (N_pares - c1) + (N_pares - c2),   valido enquanto max v <= 2
```

com `N_pares = p^m(p^m+1)/2`. O maximo de carries com `n < p^m` e exatamente `m-1`. Medido
(saida verbatim do programa):

```
  p  m | max v | c1 (CSV) | c2 (CSV) | T recuperado de c1,c2 | T contado | bate
  7  1 |     0 |       28 |       28 |                     0 |         0 | SIM
  7  2 |     1 |      784 |     1225 |                   441 |       441 | SIM
  7  3 |     2 |    21952 |    46648 |                 49392 |     49392 | SIM
  7  4 | max v sobre n < 7^4 = 3 (= m-1), pares com v>=3: 345,744 -> c1,c2 NAO determinam T; o CSV do script 12 nem tem a linha p=7 m=4
  7  5 | max v sobre n < 7^5 = 4 (= m-1), pares com v>=3: 39,933,432 -> c1,c2 NAO determinam T; o CSV do script 12 nem tem a linha p=7 m=5
```

**Consequencia para o escopo desta tarefa, dita sem suavizar:** o que `T-065` acrescenta em
`p=7` comeca em `m=4`, e nao em `m=3` como a instrucao secao 3.2 sugere ao dizer que a faixa
existente e `m <= 2`. Tres dos meus 24 pontos (`p=7`, `m` de 1 a 3) sao **reconferencia** de
numero ja derivavel de artefato congelado, e nao medicao nova. Digo isso porque o criterio 9 da
instrucao proibe apresentar faixa parcial como completa, e apresentar reconferencia como
novidade e o mesmo defeito virado do avesso.

O novo, ponto a ponto: `p=7` em `m` de 4 a 8 (5 pontos), `p=11` em `m` de 2 a 7 (6 pontos),
`p=13` em `m` de 2 a 6 (5 pontos). **16 pontos novos** dos 24, contando `m=0` e `m=1` como
triviais (`T=0` identicamente em qualquer primo).

**O que eu NAO afirmo:** que `c2_Kummer` do script `12` "seja" `T`. Nao e — a recuperacao usa
`N_pares`, que o CSV nao publica, e depende do teto `max v <= 2`, que o script `12` nem menciona.
A Rota 16 nao faz essa afirmacao em lugar nenhum, e a recuperacao acima e minha, nao dela.

---

## 7. Gate de base composta (criterio de aceitacao 3, instrucao secao 7.1)

`outbox/gate-base-composta.csv` traz 48 linhas: base `b`, se `b` e primo, sua fatoracao, `m`,
`T` contado por carries, `T` por soma de `v_b(C(n,k))`, a forma fechada da Rota 20 avaliada
literalmente em `b`, e o veredito de cada coluna.

Cobertura pedida e entregue: **`b = 49`** (potencia do primo sob teste), **compostos com fator
do primo sob teste** — `14 = 2*7`, `21 = 3*7`, `22 = 2*11`, `26 = 2*13`, alem de `121 = 11^2` e
`169 = 13^2` —, e **os tres primos novos** `7`, `11`, `13` como controle positivo. Incluí ainda
`b` em `{2,3,4,5,6,8,9,10,12}` para reproduzir com codigo proprio o gate do Achado 1 de
`RC-T-063`.

### 7.1 O resultado, e ele confirma o que o parecer previu — com uma excecao

- **coluna contada** (`T` por carries na base `b`) contra a forma fechada: bate em **48 de 48**
  linhas, prima e composta. **0 falhas.**
- **coluna aritmetica** (`T` por soma de `v_b(C(n,k))`) contra a forma fechada: bate em toda
  base prima e **falha em toda base composta com `m >= 2`**.

**Reproduzi o gate de `RC-T-063` com codigo proprio e bati em todas as 10 bases dele.** Valores
identicos aos da saida verbatim daquele parecer, incluindo `b=4, m=3: 1440 / 1216`,
`b=6, m=3: 18900 / 26147`, `b=12, m=2: 4356 / 6350` e `b=7, m=2: 441 / 441`. Isso e
corroboracao independente do Achado 1, e registro que ela **passou**.

As bases novas, que ninguem tinha rodado:

| `b` | fatoracao | `m` | `T` contado | `T` soma `v_b` | contado bate | `v_b` bate |
|---|---|---:|---:|---:|:--:|:--:|
| 14 | 2*7 | 1 | 0 | 15 | sim | **nao** |
| 14 | 2*7 | 2 | 8 281 | 11 865 | sim | **nao** |
| 14 | 2*7 | 3 | 3 478 020 | 5 257 785 | sim | **nao** |
| 21 | 3*7 | 2 | 44 100 | 83 119 | sim | **nao** |
| 22 | 2*11 | 2 | 53 361 | 83 841 | sim | **nao** |
| 26 | 2*13 | 2 | 105 625 | 166 134 | sim | **nao** |
| 49 | 7^2 | 1 | 0 | 0 | sim | **sim** |
| 49 | 7^2 | 2 | 1 382 976 | 1 231 713 | sim | **nao** |
| 121 | 11^2 | 1 | 0 | 0 | sim | **sim** |
| 121 | 11^2 | 2 | 52 707 600 | 48 681 325 | sim | **nao** |
| 169 | 13^2 | 1 | 0 | 0 | sim | **sim** |
| 169 | 13^2 | 2 | 201 526 416 | 188 159 868 | sim | **nao** |

A instrucao secao 7.1 diz: *"O resultado que o parecer preve e que a coluna contada bata em toda
base e a coluna aritmetica falhe em toda base composta — se ela nao falhar, isso e o achado."*
**Ela nao falhou em 6 das 26 linhas de base composta.** Esse e o achado, e esta na secao 7.3.

### 7.2 O limite do meu proprio gate, e ele e serio o bastante para segurar o R4

**O controle positivo em base prima deste gate e tautologico na minha implementacao.** Calculo
`v_b(C) = min_q floor(v_q(C)/e_q)` com `v_q` obtido por **contagem de carries na base `q`**
(Kummer). Quando `b` e primo, a fatoracao e `[(b,1)]`, e a expressao colapsa em `v_b = carries`:
as duas colunas passam a ser **a mesma conta**, e concordarem nao mede nada. `RC-T-063` nao tem
esse problema — o gate deles fatora `C(n,k)` de fato com `math.comb`.

Registro isto como defeito do meu artefato, nao como nota de rodape. Ele nao contamina o
resultado porque (i) o portao 6 confere a rota `min`-sobre-fatores contra a fatoracao real em 7
bases, e (ii) o controle positivo com conteudo aritmetico existe e esta na secao 5.3, feito por
fatoracao real em 113 453 463 coeficientes. Mas ele **e** o motivo pelo qual nao declaro R4, e
esta proposto como oportunidade (secao 11), porque qualquer reimplementacao "mais rapida" deste
gate herda o defeito em silencio.

### 7.3 Anomalia — reportada antes de interpretada (papel secao 7)

**O que era esperado.** `RC-T-063`, no bloco "O que isso mede" do Achado 1, escreve verbatim:
*"A coluna aritmetica — `T valuacao` contra `T fechada` — da `False` em **toda** base composta e
`True` em toda base prima."* A instrucao secao 7.1 repete a previsao.

**O que foi observado.** A coluna aritmetica bate com a forma fechada em `m=1` para `b` em
`{4, 8, 9, 49, 121, 169}` — **todas potencias de um unico primo** — enquanto ja falha em `m=1`
para `{6, 10, 12, 14, 21, 22, 26}`, que tem dois primos distintos.

**Por que e estranho.** Nao e ruido de implementacao meu: **tres dessas linhas estao na saida
verbatim do proprio `RC-T-063`**, impressas com `True` na coluna aritmetica:

```
    4  False  1              0              0   True |            0   True
    8  False  1              0              0   True |            0   True
    9  False  1              0              0   True |            0   True
```

Ou seja, a frase de resumo daquele parecer e **falseada pela tabela que a acompanha**, em 3 das
10 bases que ele rodou. O paragrafo seguinte do parecer chega perto — nota que `b=6`, `b=10` e
`b=12` ja sao nao nulos em `m=1` — mas generaliza na direcao errada e nao volta.

**O teste que distingue bug de fenomeno, e o resultado dele.** Se a causa for `v_b = 0`
identicamente, entao o maximo de `v_q(C(n,k))` sobre `n < q^e` tem de valer `e-1`, nunca `e`,
e portanto `floor(v_q/e) = 0` para **todo** coeficiente — e isso tem de valer para qualquer
potencia de primo, inclusive as que o gate nao rodou. Medido (saida verbatim):

```
  b=q^e | e | max v_q(C(n,k)), n<q^e | e-1 | T soma v_b | T fechada
      4=2^2 | 2 |  1 |  1 |     0 | 0  (bate)
      8=2^3 | 3 |  2 |  2 |     0 | 0  (bate)
     32=2^5 | 5 |  4 |  4 |     0 | 0  (bate)
      9=3^2 | 2 |  1 |  1 |     0 | 0  (bate)
     27=3^3 | 3 |  2 |  2 |     0 | 0  (bate)
     25=5^2 | 2 |  1 |  1 |     0 | 0  (bate)
     49=7^2 | 2 |  1 |  1 |     0 | 0  (bate)
    343=7^3 | 3 |  2 |  2 |     0 | 0  (bate)
    121=11^2 | 2 |  1 |  1 |     0 | 0  (bate)
    169=13^2 | 2 |  1 |  1 |     0 | 0  (bate)
```

**E fenomeno, nao bug.** A predicao acertou nas 10 potencias de primo, incluindo `32`, `25`,
`27` e `343`, que nenhum gate tinha rodado. O maximo bate exatamente em `e-1` — e um encaixe
justo, nao folgado.

**Interpretacao, agora que a medicao esta acima.** A concordancia e **degenerada**: os dois
lados sao identicamente zero, e nao ha nada de aritmetico acontecendo ali. Ela **nao** enfraquece
o Achado 1 de `RC-T-063` — a conclusao de que a Rota 20 tem conteudo aritmetico continua de pe,
sustentada pelas 20 linhas de base composta em que a coluna aritmetica de fato falha. O que ela
mostra e que a **frase** e larga demais para a tabela, e que um gate de tautologia que rodasse
so `m=1` em base potencia-de-primo concluiria o contrario do que o parecer concluiu. Essa e a
razao de eu registra-la como oportunidade e nao engolir.

---

## 8. Familias de decaimento rivais (criterio de aceitacao 6, instrucao secao 7.2)

Cada familia recebeu o **melhor ajuste que ela consegue** (minimos quadrados em `log`), nos
**mesmos pontos** `(p,m)` medidos, com `m >= 1` (a familia `c*m^-a` nao esta definida em `m=0`).
Desvio relativo maximo contra o erro medido:

| familia | livres | `p=7` (m=1..8) | `p=11` (m=1..7) | `p=13` (m=1..6) | veredito |
|---|---:|---:|---:|---:|---|
| **A** `(p+1)/((p-1)(p^m+1))` — a lei declarada | 0 | `0` | `0` | `0` | **nao excluida** |
| **B** `c*p^-m` | 1 | 1,206e-01 | 7,604e-02 | 6,257e-02 | **excluida** |
| **C** `c*q^-m`, `q` ajustado | 2 | 7,289e-02 | 4,444e-02 | 3,348e-02 | **excluida** |
| **D** `c*m^-a` (lei de potencia) | 2 | 5,928e+00 | 5,730e+00 | 3,731e+00 | **excluida** |
| **E** `c*p^-2m` | 1 | 1,016e+03 | 1,431e+03 | 6,465e+02 | **excluida** |

A base ajustada de **C** cai perto de `p` mas nao nele: `q = 6,913473` para `p=7`
(`|q-p|/p = 1,236e-02`), `q = 10,891233` para `p=11` (`9,888e-03`), `q = 12,856443` para `p=13`
(`1,104e-02`).

**O que a faixa exclui:** a classe de potencia (`D`), o decaimento `p^-2m` (`E`), a geometrica
pura na propria base `p` (`B`) e a geometrica com base livre (`C`). Nenhuma reproduz os pontos
dentro de melhor que 3,3e-02 de desvio relativo, contra `0` exato de **A**.

**O que a faixa NAO exclui:** qualquer familia que contenha **A** como caso particular, e
qualquer familia de dois ou mais parametros que eu nao tenha escrito. O teste e de igualdade
ponto a ponto e nao de selecao entre um espaco de modelos; com `epsilon` sendo identidade exata
de **zero** parametros livres, a comparacao entre familias e aritmetica sobre valores que ja
sairam iguais a uma funcao fechada. A nota da instrucao secao 7.2 esta certa e eu a subscrevo:
**o teste forte e a igualdade exata, e a separacao de familias e o teste fraco.**

**O poder do teste, medido e nao suposto (`OP-118`).** A rival mais proxima de **A** e **B** com
`c = (p+1)/(p-1)`, que e o limite assintotico exato de **A**. A separacao relativa vale
`|A-B|/A = p^-m` **exatamente** — derivavel, nao ajustada:
`(B-A)/A = (p^m+1)/p^m - 1 = 1/p^m`. Por ponto:

| `p` | `m=1` | `m=2` | `m=3` | `m=4` | topo da faixa |
|---|---:|---:|---:|---:|---:|
| 7 | 1,429e-01 | 2,041e-02 | 2,915e-03 | 4,165e-04 | 1,735e-07 (`m=8`) |
| 11 | 9,091e-02 | 8,264e-03 | 7,513e-04 | 6,830e-05 | 5,132e-08 (`m=7`) |
| 13 | 7,692e-02 | 5,917e-03 | 4,552e-04 | 3,501e-05 | 2,072e-07 (`m=6`) |

**A leitura, e ela limita o resultado.** `OP-172` mede em `{2,3,5}` que o poder discriminante
vive no `m` pequeno e cai como `p^-m`. Meus tres primos **confirmam a lei e agravam a
consequencia**: como a separacao vale `p^-m` exatamente, subir de primo **reduz** o poder
disponivel ja no ponto mais barato — em `m=1` a separacao e `5,000e-01` para `p=2` (valor de
`OP-172`) e apenas `7,692e-02` para `p=13`, sete vezes menor. O primo grande custa mais por
ponto e entrega menos poder por ponto. Isso e aritmetica sobre a definicao de `A` e `B`, nao
ajuste, e **contraria a intuicao de que ir a primos maiores fortalece a evidencia de decaimento**.
Registro como achado que alimenta `OP-172` e nao como conclusao desta tarefa.

---

## 9. Ambiente e benchmark (papel secao 5)

- **Ambiente:** Windows-11-10.0.26200-SP0, CPython 3.14.7, numpy 2.4.4, `cpu_count = 12`.
  Sem paralelismo explicito: o primario e numpy vetorizado em thread unica, e o aritmetico e
  Python puro.
- **Comando:** `python outbox/contagem-carries.py` (medicao + gates + anomalia + coluna
  aritmetica) e `python outbox/contagem-carries.py --bench` (taxa).
- **Corretude antes de tempo:** os seis portoes rodam antes de qualquer medicao e o programa
  aborta se algum falhar.

**Taxa do metodo primario**, mesma entrada, mesma maquina, mesma metrica (pares `(n,k)` por
segundo), saida de `--bench`:

| `(b,m)` | pares | tempo | taxa |
|---|---:|---:|---:|
| `7, 4` | 2 883 601 | 0,41 s | 7,07e+06 pares/s |
| `11, 4` | 107 186 761 | 17,12 s | 6,26e+06 pares/s |
| `13, 4` | 407 879 641 | 60,82 s | 6,71e+06 pares/s |
| `7, 5` | 141 246 028 | 24,55 s | 5,75e+06 pares/s |

A faixa `5,75e6` a `7,07e6` pares/s cai dentro da faixa `4,0e6` a `7,8e6` que a instrucao secao 6
cita como medida em `T-063`. Remeci antes de orcar, como a instrucao pede; nao repito o numero
dela como meu.

**Taxa do metodo aritmetico** (coeficientes `C(n,k)` de fato fatorados por segundo), e ela cai
com `m` porque o tamanho do inteiro cresce: `8,0e5/s` em `p=7, m=4`; `1,1e6/s` em `p=13, m=3`;
`1,2e5/s` em `p=11, m=4`. A queda de um fator 8,9 entre `p=13, m=3` e `p=11, m=4` e o que torna
`p=13, m=4` proibitivo, e e a medida que sustenta o teto da secao 3.

**Nenhum resultado surpreendente de tempo.** As tres rotas escalam como o previsto
(`O(p^{2m})` no primario e no aritmetico, `O(p^m)` no secundario), e nao houve caso em que a
medida contradissesse a ordem esperada a ponto de exigir investigacao de benchmark injusto.

---

## 10. O que eu NAO medi (criterio de aceitacao 7)

Explicito, e sem suavizar:

1. **`p >= 17`.** Nenhum primo fora de `{7,11,13}` foi tocado. A generalidade "para qualquer
   primo `p`" da Rota 20 linha 25 continua verificada em **seis** primos, nao em todos.
2. **`p=13, m=4` pela coluna aritmetica.** Nao foi tentado. A extrapolacao da secao 3 diz mais
   de uma hora; nao rodei, entao nao afirmo o tempo como medido — afirmo como extrapolacao da
   taxa medida.
3. **`p=7, m>=6`, `p=11, m>=5` e `p=13, m>=5` por enumeracao.** Cobertos so pelo metodo
   secundario, que pela secao 5.3 nao acrescenta conteudo aritmetico.
4. **A corretude matematica das provas** das Rotas 16, 20 e 21. Nao li as demonstracoes como
   auditor; li o enunciado e a forma fechada para implementar o lado esperado.
5. **Se `epsilon` tem lastro independente da Rota 20.** `RES-T-063` secao 6 mede que nao tem, e
   eu nao refiz essa medicao: os meus 24 pontos testam a cadeia inteira de uma vez, e um zero
   ali nao separa a Rota 20 da Rota 21.
6. **Base composta com `m >= 3` fora de `{4,6,14}`**, e `b=49`, `121`, `169` com `m >= 3`. Teto
   de custo: `49^3` da `1,2e11` pares.
7. **Qualquer coisa sobre `C-093`.** Nao promovi, nao rebaixei, nao avaliei as quatro condicoes
   do `revisor-integrador`. A auditoria `P-012` classifica os itens 1 e 2 como Kummer (1852) e
   os 3 e 4 como Legendre, e nada aqui move isso.
8. **Os graficos** `outputs/plots/*.png`. Nao estao no bundle (instrucao 11.7) e nao gerei
   nenhum: a outbox nao autoriza binario.
9. **Se o defeito de `montar-contexto.js` da instrucao 11.3** (fonte sem `id` no frontmatter
   nao resolve, e por isso o `.py` e o `.csv` de `T-063` ficaram fora) reproduz. Li a declaracao
   da montagem e nao rodei a ferramenta; herdei a consequencia — reescrevi o contador do zero.
10. **`OP-144`, `OP-152`, `OP-158`, `OP-167`**, que a ordem roteou para mim. Li as quatro
    integralmente e **nenhuma toca o objeto desta tarefa**: `OP-144` e sobre a Rota 22 e
    `Omega_small`, `OP-152` sobre `m2_ec_psiE.cpp` e `a_p`, `OP-158` sobre `preparar-linhagem.js`,
    `OP-167` sobre o criterio de morte de `T-062` contra `RES-T-060`. Chegaram pelo sinal
    "cita ferramenta ou artefato desta ordem", que casou por caminho e nao por objeto. Registro
    a leitura e o nao-uso, porque silenciar uma oportunidade roteada seria indistinguivel de
    nao te-la lido.
11. **`OP-150`** (`propor.js confirmar` grava `recusada` para proposta do tipo oportunidade
    mesmo quando aceita). Nao reproduzi — nao confirmo as minhas proprias propostas, entao o
    caminho de codigo nao passa por mim. Fica como aviso a quem confirmar a secao 11.

**`OP-138` mudou como escrevi `outbox/propostas.md`**, e essa e a unica oportunidade roteada que
mordeu esta rodada: ela mede que `propor.js` le cada campo com regex de uma linha e trunca no
primeiro `newline`. Escrevi todos os campos `- objetivo:` e `- morte:` em **linha unica**, longas
como precisassem ser, em vez de quebra-las para caber na coluna. Registro para que ninguem
"conserte" a formatacao depois e mutile o criterio de morte.

---

## 11. Propostas registradas

Escritas em `outbox/propostas.md`, uma tarefa e tres oportunidades. Nao as julgo e nao as
confirmo — pelo papel secao 9.5, quem cria e o revisor.

- **tarefa** — estender a coluna por fatoracao real (a unica com conteudo aritmetico) a
  `p=13, m=4` e a `p=17` e `p=19`, com criterio de morte no par divergente;
- **oportunidade** — a frase de resumo do Achado 1 de `RC-T-063` e falseada pela tabela verbatim
  que a acompanha, em 3 das 10 bases (secao 7.3);
- **oportunidade** — o gate de base composta reimplementado com `min` sobre fatores perde o
  controle positivo em base prima por tautologia, e o meu perdeu (secao 7.2);
- **oportunidade** — as secoes 4 das Rotas 20 e 21 declaram a faixa empirica como
  `p` em `{2,3,5}` enquanto o enunciado da linha 25 diz "seja `p` um numero primo"; apos esta
  tarefa a faixa medida e `{2,3,5,7,11,13}` e os dois documentos ficaram desatualizados.

---

## 12. Reproducao

```
cd research/tarefas/T-065
python outbox/contagem-carries.py          # portoes, 24 pontos, gate, anomalia, coluna aritmetica
python outbox/contagem-carries.py --bench  # taxa do primario
```

Tempo total do primeiro comando nesta maquina: ~4,5 min, dominado por `p=13, m=4` (60,0 s),
`p=7, m=5` (23,7 s), `p=11, m=4` (15,6 s) e as linhas `b=169` e `b=121` do gate. `p=11, m=4` pela
coluna aritmetica (870,1 s) esta **fora** do default; para reproduzi-lo, troque
`TETO_ARITMETICO[11]` de `3` para `4`.

O programa e determinista: nao ha seed, nao ha amostragem, nao ha dado sintetico ou aleatorio em
ponto nenhum. Por isso o piso de 20 seeds do papel secao 4 **nao se aplica** — registro a
nao-aplicabilidade em vez de omiti-la. Pelo mesmo motivo nao ha shuffle, jitter nem
sensibilidade a binning: nao ha medicao de dependencia neste documento.

## research/revisoes/RC-T-065-o-braco-1-do-criterio-de-morte-era-infalsificavel-na-quantid.md

---
id: RC-T-065
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-065
severidade: menor
estado: aberta
origem: T-065, revisor-critico agente-2
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# RC-T-065 — o braco 1 do criterio de morte era infalsificavel na quantidade que ele proprio nomeia, e 94,5% do lastro aritmetico declarado nao tem saida verbatim; os 24 zeros sao reais e sobrevivem a p=17, 19 e 23

## Contrato e execução

**O que a tarefa prometeu.** Decidir se a diferença exata
`mu_p(p^m) - (m/2 - 1/2 - 1/(p-1)) - (p+1)/((p-1)(p^m+1))`, com `mu` obtido **por contagem de
carries**, é zero também para `p` em `{7,11,13}` na faixa alcançável — ou exibir um `(p,m)` fora
de `{2,3,5}` onde a forma fechada `T_p(p^m)` da Rota 20 falhe. Critério de morte em dois braços:
divergência em qualquer par alcançado, ou faixa presa em `m <= 2` para `p >= 7`.

**O que a entrega de fato mediu.** 24 pares `(p,m)` em racionais exatos, comparados como
`Fraction == Fraction`, com faixa `m<=5` (`p=7`) e `m<=4` (`p=11`, `p=13`) por enumeração e
`m<=8/7/6` pelo método secundário; mais uma terceira coluna por **fatoração real** de cada
`C(n,k)` em 11 pontos; mais um gate de base composta de 48 linhas; mais seis portões de ground
truth que abortam o programa antes de qualquer medição.

**Reproduzi a entrega inteira antes de julgá-la.** `python outbox/contagem-carries.py` roda nesta
máquina e imprime, verbatim, os seis portões, as 24 linhas, as 48 do gate, as 10 potências de
primo da anomalia e as 10 linhas da coluna aritmética. Todos os números do documento batem com a
saída do programa. Além disso reescrevi `T` por fatoração real em **código independente**
(`math.comb` + divisão sucessiva, sem tocar no artefato da entrega) e confirmei `T` em `p=7`
`m=2,3`, `p=11` `m=2,3` e `p=13` `m=2,3`, com diferença exata zero em todos.

**A lacuna, e ela é de contrato e não de execução.** O critério de morte pré-registrado nomeia
`mu` **obtido por contagem de carries**. Para essa quantidade a diferença é identicamente zero
como identidade na base — não como resultado empírico. O braço 1 do critério, portanto, não podia
disparar em nenhum dos 24 pontos. A execução é limpa; o que não se sustenta é ler "critério de
morte não acionado" como evidência a favor no braço 1.

## Achados

### Achado 1 — `menor` — o braço 1 do critério de morte era infalsificável na quantidade que ele próprio nomeia

**O que medi.** A prova da Rota 20 (seção 3 do próprio documento) converte `v_p(C(n,k))` em
contagem de carries **uma única vez**, via Kummer, e daí em diante é combinatória de dígitos pura:
nada depois usa primalidade. Portanto `T` contado por carries iguala a forma fechada em
**qualquer** base, e a diferença exata da Rota 21 — que é álgebra dessa mesma forma fechada — é
identicamente zero.

Isso não é inferência minha sobre a prova. O gate da própria entrega mede: a coluna contada bate
em **48 de 48** linhas, das quais 26 de base composta. Estendi com código independente a quatro
bases que a entrega não rodou:

```
b=15 m=2: contada=11.025  = fechada   (aritmetica=18.126,  falha)
b=33 m=2: contada=278.784 = fechada   (aritmetica=462.157, falha)
b=35 m=2: contada=354.025 = fechada   (aritmetica=668.958, falha)
b=8  m=3: contada=112.896 = fechada   (aritmetica=92.232,  falha)
```

52 de 52 linhas, e nenhuma delas exige `b` primo.

**Consequência.** Dos 24 pontos da seção 5.1, **zero** podiam falsificar o braço 1. O conteúdo
falsificável do braço 1 vive inteiramente na coluna da seção 5.3 — 11 linhas, das quais 3 são
`m=1` com `T=0` identicamente, sobrando **8 pontos não triviais** (`p=7` em `m=2,3,4`; `p=11` em
`m=2,3,4`; `p=13` em `m=2,3`).

**Reconheço o que funciona.** A entrega declara, já na seção 0, que a coluna contada não carrega
primalidade e que *"o que carrega está na coluna por fatoração real, e essa faixa é menor"*. A
seção 5.3 desenvolve isso com honestidade incomum, e chega a dizer que apresentar "dois métodos
independentes concordando" como peso aritmético seria o erro que `RC-T-063` mediu na entrega
anterior. O defeito é que a mesma seção 0 lista "**Critério de morte: não acionado**, nos dois
braços" entre os itens do estado `passou`, sem dizer que o braço 1 tinha poder zero na quantidade
pré-registrada. Um critério que não pode disparar, reportado como não tendo disparado, é lido como
evidência e não é.

**Menor conserto (textual, sem experimento novo).** Na seção 0, trocar o braço 1 por: *"braço 1:
não acionado, e declaro que ele não podia sê-lo na quantidade que o critério nomeia — `mu` por
contagem de carries satisfaz a forma fechada como identidade na base, confirmado em 48/48 linhas
do gate. O braço 1 só é falsificável na coluna por fatoração real da seção 5.3: 11 pontos, 8 não
triviais, e ali também não disparou."*

**Alcance.** Não invalida a conclusão. Invalida o peso de 24 dos pontos **como teste do braço 1**
— peso que a seção 5.3 já não reivindica.

### Achado 2 — `menor` — 94,5% do lastro aritmético declarado não tem saída verbatim

**O que medi.** A tabela "anatomia da escala" (seção 5.3) publica **113 453 463** coeficientes
`C(n,k)` de fato fatorados como o lado com conteúdo aritmético, e é dela que saem as duas razões
do documento — `5,84 : 1` e `15,16 : 1`. Recomputei as duas do zero:
`662 579 135 / 113 453 463 = 5,8401` e `1 719 630 867 / 113 453 463 = 15,157`; e recomputei
`528 525 866` pares por coluna do gate somando `b^m(b^m+1)/2` sobre as 48 linhas do CSV. Batem
exatamente, os três.

Mas o programa distribuído imprime `total: 6 266 702 coeficientes de fato fatorados`. A diferença
— **107 186 761 coeficientes, 94,5% do total declarado** — vem de uma única linha (`p=11, m=4`,
870,1 s) que `TETO_ARITMETICO = {7: 4, 11: 3, 13: 3}` deixa fora do default. Todo o resto do
documento tem saída verbatim; esta não tem.

**Reconheço o que funciona.** A entrega declara a linha como rodada fora do default em dois
lugares (seções 3 e 5.3), dá a receita de reprodução (`TETO_ARITMETICO[11]` de `3` para `4`) e
escreve *"declaro isso para que ninguém leia a saída default do programa e conclua que `p=11,
m=4` não foi medido"*. Isso é o oposto de esconder, e a linha entrou na tabela **declarada**, não
contrabandeada.

**Verificação que eu mesmo rodei.** Reimplementei a linha em código independente (mesma
recorrência de Pascal em inteiros exatos, expoente por divisão sucessiva, sem tocar no artefato):

```
p=11 m=4 T_por_fatoracao_real = 150070250  (1369,3 s)
entrega afirma 150070250 -> bate=True
coeficientes = 107186761 (entrega afirma 107186761)
```

**O número está certo**, e o custo declarado também é da ordem medida (870,1 s na máquina da
entrega, 1369,3 s na minha, que roda o `p=7, m=4` da entrega em 6,6 s contra os 3,6 s dela — fator
compatível). O achado é sobre o **rastro**, não sobre o valor: com a verificação acima ele passa a
existir, mas fora do documento que o publica.

**Menor conserto.** Colar no documento a saída verbatim da linha `p=11, m=4` (uma linha de
`print`), ou marcar as duas razões da "anatomia da escala" como dependentes de medição fora do
default. Custo: minutos.

## Explicação rival

**A rival mais barata:** *"os 24 zeros não aparecem porque a Rota 20 vale em `{7,11,13}`, mas
porque os dois lados da comparação descendem da mesma identidade de dígitos, que é identidade
polinomial na base e não pode falhar."*

**Ela é verdadeira para 24 dos 24 pontos da seção 5.1**, e eu a confirmei em quatro bases novas
(Achado 1). A entrega a constrói sozinha e não a esconde.

**Ela é excluída onde importa, e por medição.** `T_por_fatoracao_real` gera cada linha de Pascal
por recorrência exata em inteiros (`c = c*(n-k)//(k+1)`, exata em `Z`) e extrai o expoente
`p`-ádico por divisão sucessiva. Auditei a função linha a linha: não contém carries, dígitos,
Kummer nem Legendre. Se Kummer falhasse em `p`, ela divergiria da contada. Não diverge em 11
pontos. E como confiar no artefato da entrega seria carimbo e não parecer, reescrevi a rotina do
zero e bati nos seis pontos que testei.

**Uma segunda rival, que a entrega declara e eu subscrevo.** O encadeamento medido é
`forma fechada ↔ carries` (combinatória de dígitos, qualquer base) **e** `carries ↔ v_p` (Kummer,
1852). Ambos os elos são teoremas provados. Logo os 24 + 11 pontos testam a composição de dois
resultados conhecidos e a corretude da implementação — não uma questão matemática aberta. A
entrega diz isso com todas as letras: *"a igualdade em si já era esperada"*, e nomeia como sua
única melhoria sobre `T-063` a razão entre lado sem conteúdo e lado com conteúdo. Registro que a
rival existe, que é a leitura correta do que foi feito, e que **não** foi vendida como outra
coisa.

## O que não caiu

- **Os 24 zeros são reais.** Reproduzi o programa inteiro; a diferença exata é `0` nas 24 linhas,
  em racionais exatos, com tolerância zero e sem escolha de limiar.
- **A coluna com conteúdo aritmético é genuína.** Auditei o código e a reimplementei: fatora de
  fato, sem Kummer nem Legendre no lado medido.
- **O gate de tautologia do meu papel (seção 3) passou.** A instanciação honesta da fórmula em
  base não-prima é a coluna aritmética, e ela **falha** em toda base composta com dois primos
  distintos e em toda base composta com `m >= 2` — 20 das 26 linhas. As 6 exceções são `m=1` em
  potência de primo, e a entrega mediu o mecanismo (`max v_q(C(n,k)) = e-1` sobre `n < q^e`, logo
  ambos os lados são identicamente zero) em 10 potências. **Testei em quatro que nenhum gate
  rodou** — `b=64=2^6`, `b=81=3^4`, `b=125=5^3`, `b=128=2^7` — e o máximo bateu em `e-1` nas
  quatro, com as duas colunas em zero. É degenerescência do ponto de teste, não identidade sem
  conteúdo aritmético: o gate **não** rebaixa a R0.
- **A entrega sobrevive a primos que ela não tocou.** A seção 10 item 1 declara `p >= 17` como não
  medido. Rodei a coluna por **fatoração real** em `p=17`, `p=19` e `p=23`, em `m=2` e `m=3`, com
  código meu:

  ```
  p=17 m=2: T=18.496      = fechada   diferenca_exata=0
  p=17 m=3: T=11.319.552  = fechada   diferenca_exata=0
  p=19 m=2: T=29.241      = fechada   diferenca_exata=0
  p=19 m=3: T=22.223.160  = fechada   diferenca_exata=0
  p=23 m=2: T=64.009      = fechada   diferenca_exata=0
  p=23 m=3: T=70.665.936  = fechada   diferenca_exata=0
  ```

  A tentativa de refutação mais direta que restava falhou.
- **A seção 8 (famílias rivais) resiste a verificação analítica.** Recalculei o desvio relativo
  máximo da família **B** (`c*p^-m`) à mão, pelo ajuste de mínimos quadrados em `log`:
  `1,206e-01` (`p=7`), `7,604e-02` (`p=11`), `6,257e-02` (`p=13`) — os três valores publicados, ao
  dígito. A ressalva da própria seção, de que a separação de famílias é o teste **fraco** e a
  igualdade exata é o forte, está correta e é declarada antes de eu perguntar.
- **A leitura de `OP-172` está certa e é contraintuitiva.** A separação `|A-B|/A = p^-m` é
  derivada, não ajustada — conferi a álgebra —, e a consequência que a entrega tira dela (subir de
  primo **reduz** o poder discriminante por ponto, `5,000e-01` em `p=2` contra `7,692e-02` em
  `p=13` no `m` mais barato) é o oposto do que a intuição sugere. Registrada como achado que
  alimenta `OP-172`, e não inflada em conclusão da tarefa.
- **A recuperação de `T` a partir de `c1,c2` do script 12 (seção 6) está certa**, e o limite
  `max v <= 2` também: conferi `p=7 m=3` à mão (`37 044 + 12 348 = 49 392`). A entrega usa isso
  para **reduzir** a própria novidade de 24 para 16 pontos, e para discordar da montagem sobre
  onde `p=7` começa a acrescentar. Declaração contra o próprio interesse, e ela se sustenta.
- **Aritmética de todos os agregados.** `662 579 135`, `528 525 866`, `113 453 463`, `5,84`,
  `15,16` e a comparação de seis ordens de grandeza contra `T-063`: recomputei os seis, batem.
- **As não-aplicabilidades foram declaradas em vez de omitidas** — piso de 20 seeds, shuffle,
  jitter, binning e tabela de `pi(x)` não se aplicam a um programa determinista sem amostragem, e
  a entrega registra isso em vez de calar. O papel exige controles "quando houver medição de
  dependência"; não há.
- **Nenhuma promoção de claim.** A entrega não move `C-093`, não avalia as quatro condições do
  integrador, e diz isso explicitamente. Nada foi escrito em `obsidian/`.

## Menor conserto

O parecer é `menor` e **não bloqueia integração**. Os dois consertos são textuais e cabem em um
parágrafo cada:

1. na seção 0, declarar que o braço 1 do critério de morte não podia disparar na quantidade que
   ele próprio nomeia, e apontar as 8 linhas não triviais da seção 5.3 como o conteúdo
   falsificável real;
2. colar a saída verbatim da linha `p=11, m=4` da coluna aritmética, ou marcar as duas razões da
   "anatomia da escala" como dependentes de medição fora do default.

## Oportunidades

Confirmei as quatro propostas da outbox (papel seção 12). Todas passaram as três perguntas — têm
critério de morte onde é exigido, são desta pesquisa, e cada uma aponta o que no resultado a
pediu. Encaminhadas:

- **T-067** — estender a coluna por fatoração real (a única com conteúdo aritmético) a `p=13 m=4`,
  `p=17` e `p=19`, com critério de morte no par divergente e na faixa. Registro que os meus
  `p=17`, `p=19` e `p=23` em `m<=3` já são um piso medido para ela, e que o segundo braço do
  critério de morte dela — "não superar `m=4` em nenhum primo novo" — é o que de fato tem poder.
- **OP-180** — a frase de resumo do Achado 1 de `RC-T-063` é falseada pela tabela verbatim do
  próprio parecer, em 3 das 10 bases que ele rodou.
- **OP-181** — gate de base composta com `v_b = min_q floor(v_q/e_q)` obtido por carries perde o
  controle positivo em base prima por tautologia, e nada no output acusa. Irmã de `OP-164`, com
  mecanismo distinto.
- **OP-182** — as seções 4 das Rotas 20 e 21 declaram faixa empírica `{2,3,5}` enquanto o enunciado
  da linha 25 não restringe primo; a faixa medida hoje é maior. Conserto é ato do dono (vive em
  `legacy/`).

**`OP-150` reproduzida pela segunda vez, agora em `T-065`.** `propor.js confirmar` gravou
`recusada` em `propostas.md` para as três oportunidades que eu **aceitei**, e mandou encaminhá-las
à mão — foi o que fiz, e é de onde saem `OP-180`, `OP-181` e `OP-182`. O registro permanente da
outbox agora afirma rejeição onde houve aceitação. `RES-T-065` seção 10 item 11 previu isto e
deixou "como aviso a quem confirmar"; confirmo que o aviso estava certo. Não abri oportunidade
nova: `OP-150` já está aberta e cobre o defeito.

## research/revisoes/RC-T-063-o-gate-de-tautologia-do-papel-secao-3-nao-foi-rodado-e-rodad.md

---
id: RC-T-063
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-063
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# RC-T-063 — o gate de tautologia do papel secao 3 nao foi rodado, e rodado ele mostra que a identidade medida sobrevive em base composta: os 6,9e9 pares exercitam combinatoria de digitos sem conteudo aritmetico, e a ponte de Kummer fica nos 5.673 coeficientes do portao 1

## Contrato e execução

**O que a entrega promete.** `RES-T-063` declara estado `passou`, rigor **R3**, e criterio de
morte **nao acionado nos dois bracos**: zero divergencias em 33 pontos `(p,m)` comparados em
racionais exatos, e faixa suficiente para separar `O(p^-m)` de quatro familias rivais.

**O que o artefato de fato mede.** Recontei por conta propria, sem usar o script da entrega,
com contador de carries e forma fechada escritos do zero:

| `(p,m)` | `T` recontado | forma fechada Rota 20 | `mu` | erro | `epsilon` | diferenca |
|---|---:|---:|---|---|---|:--:|
| 2, 9 | 394 752 | 394 752 | `514/171` | `1/171` | `1/171` | **0** |
| 3, 6 | 532 899 | 532 899 | `731/365` | `1/365` | `1/365` | **0** |
| 5, 5 | 8 550 000 | 8 550 000 | `912/521` | `1/2084` | `1/2084` | **0** |

Os tres pontos que recontei batem **caractere a caractere** com a tabela da secao 5. A
identidade central da secao 6 — `erro_observado - epsilon = (T_contado - T_Rota20)/N` —
tambem se confirma no meu codigo para `(p,m)` em `{2,3,5} x {1,4,9}` e para desvios `delta`
em `{0,1,7}`. A sensibilidade declarada na secao 5.1 confere: `1/N = 4,657e-10` em
`p=2, m=16`, contra os `4,66e-10` publicados. **Nao encontrei um unico numero errado nesta
entrega.**

**A lacuna.** Ela nao esta nos numeros — esta no que os numeros testam. O papel secao 3 torna
**obrigatorio**, antes de qualquer forma fechada que pretenda descrever quantidade aritmetica
subir a R2+, avaliar a formula fora do dominio primo e verificar que ela **falha** ali. A
entrega declara R3 e **nao rodou esse gate**: `grep -i -E "tautolog|nao.primo|composto"` sobre
`RES-T-063` retorna so a citacao de `RC-T-060` na linha 218. A secao 5.2 roda modelos nulos,
que sao outra coisa — comparam familias de decaimento entre si, nao testam o dominio.

## Achados

### Achado 1 — `maior` — o gate de tautologia nao foi rodado, e rodado ele separa a entrega em duas metades de peso muito diferente

**Medicao antes do diagnostico.** Rodei o gate que o papel secao 3 exige. A forma fechada da
Rota 20 (bundle linha 4275) e

```
T_p(p^m) = (p^m/4) * ( (m-1)(p^m+1) - 2(p^m-p)/(p-1) )
```

Avaliei-a literalmente em base `b` composta, contra **duas** definicoes do lado medido: `T`
por **contagem de carries** na base `b` (o que a entrega mede) e `T` por **soma de
`v_b(C(n,k))`** (o objeto aritmetico que a Rota 20, linha 4275 do bundle, afirma igualar).

Codigo integral, escrito do zero e sem importar nada da entrega (`python gate.py`):

```python
from fractions import Fraction as F
from math import comb

def carries(x, y, b):
    c = 0; carry = 0
    while x or y or carry:
        d = x % b + y % b + carry
        carry = 1 if d >= b else 0
        c += carry
        x //= b; y //= b
    return c

def T_contado(b, m):                      # o que a entrega mede: carries na base b
    N = b ** m
    return sum(carries(k, n - k, b) for n in range(N) for k in range(n + 1))

def T_valuacao(b, m):                     # o objeto aritmetico: soma de v_b(C(n,k))
    N = b ** m; tot = 0
    for n in range(N):
        for k in range(n + 1):
            c = comb(n, k); e = 0
            while c % b == 0:
                c //= b; e += 1
            tot += e
    return tot

def T_fechada(b, m):                      # a forma fechada da Rota 20, avaliada em b
    return F(b ** m, 4) * (F(m - 1) * (b ** m + 1) - F(2 * (b ** m - b), b - 1))

for b in [2, 3, 4, 5, 6, 7, 8, 9, 10, 12]:
    for m in ([1, 2, 3] if b <= 6 else [1, 2]):
        tc, tv, tf = T_contado(b, m), T_valuacao(b, m), T_fechada(b, m)
        print(b, m, tc, tf, tc == tf, "|", tv, tv == tf)
```

Saida verbatim, **integral**:

```
 base  primo  m      T contado      T fechada  bate? |   T valuacao  bate?
    2   True  1              0              0   True |            0   True
    2   True  2              1              1   True |            1   True
    2   True  3             12             12   True |           12   True
    3   True  1              0              0   True |            0   True
    3   True  2              9              9   True |            9   True
    3   True  3            216            216   True |          216   True
    4  False  1              0              0   True |            0   True
    4  False  2             36             36   True |           28  False
    4  False  3           1440           1440   True |         1216  False
    5   True  1              0              0   True |            0   True
    5   True  2            100            100   True |          100   True
    5   True  3           6000           6000   True |         6000   True
    6  False  1              0              0   True |            1  False
    6  False  2            225            225   True |          329  False
    6  False  3          18900          18900   True |        26147  False
    7   True  1              0              0   True |            0   True
    7   True  2            441            441   True |          441   True
    8  False  1              0              0   True |            0   True
    8  False  2            784            784   True |          568  False
    9  False  1              0              0   True |            0   True
    9  False  2           1296           1296   True |         1053  False
   10  False  1              0              0   True |            4  False
   10  False  2           2025           2025   True |         2690  False
   12  False  1              0              0   True |            7  False
   12  False  2           4356           4356   True |         6350  False
```

Duas leituras do `m=1` que registro para nao serem lidas como ruido: em base **prima** o
`m=1` e nulo nos dois lados (nao ha carry possivel numa unica posicao digital), enquanto em
`b=6`, `b=10` e `b=12` a coluna aritmetica ja e **nao nula** em `m=1` (`1`, `4` e `7`) — porque
`C(n,k)` pode ser divisivel por um `b` composto sem que a adicao gere carry algum. A separacao
entre as duas colunas aparece, portanto, no menor caso nao trivial que existe.

**O que isso mede.** A coluna que a entrega exercitou — `T contado` contra `T fechada` — da
`True` em **toda** base testada, prima ou composta (4, 6, 8, 9, 10, 12). A coluna aritmetica —
`T valuacao` contra `T fechada` — da `False` em **toda** base composta e `True` em toda base
prima.

**O diagnostico, e ele e o motivo da severidade.** A prova da Rota 20 nas linhas 4283 a 4318 do
bundle conta pares `(x,y)` que geram carry no nivel `L` e soma uma serie geometrica. **A
primalidade nao entra em passo nenhum dessa prova.** Ela entra uma unica vez em toda a cadeia:
no Teorema de Kummer, que converte carries em `v_p(C(n,k))`. Logo a identidade que os
**6 942 735 016 pares** enumerados verificaram e combinatoria de digitos que vale em qualquer
base, e estava garantida antes de qualquer execucao — enquanto **todo** o conteudo aritmetico
da entrega esta na ponte de Kummer, que aparece so no portao 1: `5 673 coeficientes, n <= 60`.

Sao seis ordens de grandeza entre o numero que a entrega publica como escala (`6,9e9`) e o
numero que sustenta a parte com conteudo aritmetico (`5,7e3`).

**Por que `maior` e nao `bloqueante`.** Porque o gate, na leitura que importa para o teorema,
**passa**: a coluna `T valuacao` falha em toda base composta, entao a Rota 20 como enunciado
aritmetico tem conteudo e nao e identidade vazia. O papel secao 3 rebaixaria a R0 uma formula
que continuasse valendo fora do dominio — e a formula, no seu enunciado aritmetico, nao
continua. Nenhuma conclusao da entrega e falsa. O que nao se sustenta e a **atribuicao de
peso**: o R3 e justificado por escala (secao 0: "codigo rodado", "dois metodos independentes",
33 pontos), e a escala esta quase toda do lado que nao tem conteudo aritmetico. Isso e
exatamente "sobrevive, mas com escopo menor que o declarado".

**Por que nao `menor`.** Porque nao e detalhe de redacao: o numero `6,9e9` e a evidencia
central do documento e a base declarada do rigor, e ele mede a metade sem conteudo aritmetico.
Quem ler a secao 0 sem o gate vai atribuir ao resultado aritmetico uma escala que ele nao tem.

**Menor conserto.** Uma secao curta em `RES-T-063` — nao um experimento novo, porque a medicao
ja esta acima e e regeneravel pelo bloco de codigo reproduzido neste parecer — declarando que
(i) a identidade `T contado = forma fechada` vale tambem em base composta e portanto e
combinatoria de digitos, (ii) o conteudo aritmetico da cadeia esta no portao 1 e na sua faixa
`n <= 60`, e (iii) o R3 e sobre a extensao da faixa verificada, nao sobre a escala como
evidencia aritmetica. **Nenhum numero da entrega precisa mudar.**

## Explicação rival

A explicacao mais barata que produziria "diferenca exata `0` em 33 de 33 pontos" e: *a
igualdade e uma identidade de combinatoria de digitos, verdadeira por construcao em qualquer
base, e portanto o zero estava garantido antes de a maquina ligar.*

**Ela existe, e nao foi excluida pela entrega** — mas tambem nao foi ignorada por ela, e essa
distincao decide a severidade. A secao 6 chega a **um passo** desta rival: mede que
`erro_observado == epsilon` se e somente se `T_contado == T_Rota20`, conclui que o testado e a
Rota 20 e nao a Rota 21, e diz que `epsilon` "nao adquire lastro independente". O passo que
falta e perguntar se a propria Rota 20, do jeito que foi exercitada, tem lastro aritmetico — e
a resposta medida acima e que a forma exercitada nao tem.

**O que exclui a rival de derrubar tudo:** o portao 1. Ele fatora `C(n,k)` de fato via
`math.comb` e divisao sucessiva, e compara com os carries contados — 5 673 coeficientes, 0
divergencias. A rival "e so combinatoria de digitos" nao explica o portao 1, porque ali o lado
direito e uma fatoracao de inteiro, nao um digito. Por isso o achado e de escopo e nao de
validade.

## O que não caiu

Obrigatorio, e aqui e bastante:

- **os numeros, todos.** Recontei `T` em `(2,9)`, `(3,6)` e `(5,5)` com codigo proprio e bati
  exatamente, incluindo `mu`, `erro` e `epsilon` em racionais exatos;
- **a identidade da secao 6**, confirmada no meu codigo em 9 pares `(p,m)` e 3 valores de
  desvio;
- **a independencia do lado medido.** Confirmei por leitura que `contagem-carries.py` nao
  importa nem reimplementa a forma fechada no lado medido: as rotinas sao `carries_scalar`,
  `row_sum_scalar`, `row_sums_enumerated` e `row_sums_legendre`, e a forma fechada vive so em
  `termo_linear` / `epsilon_rota21`, do lado esperado. **Nao ha circularidade de
  implementacao** — a circularidade que o achado 1 aponta e matematica, nao de codigo;
- **a honestidade do documento.** A secao 5.1 declara espontaneamente que o zero em float e
  degenerado e "consequencia do zero exato, nao confirmacao dele"; a secao 5.2 declara que o
  poder do nulo nao e independente do primeiro resultado; a secao 3 declara que `p=5` ficou um
  degrau **abaixo** da faixa que o script `17` publica; a secao 9 lista nove coisas nao
  medidas, entre elas `p` fora de `{2,3,5}`. **Nada foi silenciado, e a secao 6 se autolimita
  sem que ninguem a obrigasse.** Isto e o oposto do defeito que `OP-160` mede no artefato
  original;
- **o teste de linguagem** (papel secao 5): `grep -i -E "trivial|obvio|claramente|consequencia
  direta|basta ver|evidentemente"` sobre `RES-T-063` retorna **vazio**;
- **o criterio de morte nao foi reinterpretado.** A secao 1 o reproduz e declara que nao foi
  mexido depois do resultado; comparei com o `criterio_de_morte` do `tarefa.md` e do evento
  `000001`, e e o mesmo texto;
- **a integridade do bundle**: 45 fontes, 45 digests conferem, declarado na secao 2 e
  consistente com o evento `000006`.

**Nao encontrei contraexemplo, nem artefato de implementacao, nem metrica desalinhada, nem
conclusao mais forte que a evidencia** — salvo a atribuicao de escala do achado 1. As oito
perguntas do papel secao 2 foram todas passadas; a que mordeu foi a 7 (explicacao mais
simples), e ela mordeu o escopo, nao o resultado.

## Oportunidades

- **`OP-171`** (`defeito`, `divergencia-nao-comparada`, `papel_alvo: revisor-critico`) — criada
  nesta rodada ao confirmar as propostas da entrega. **Reproduzi a medicao antes de admiti-la**:
  lendo o CSV congelado do bundle contra `epsilon` em racionais exatos obtive `27 de 33` linhas
  com desvio nao nulo, maior absoluto `2,2210e-16`, maior relativo `5,6074e-11` em `p=5, m=8` —
  identico ao que a secao 7.1 publica. Registro aqui que ela **corrige em parte `OP-162`**, que
  ao separar as Rotas afirma que "a Rota 21 tambem qualifica, na linha 66" e a trata como caso
  sadio;
- **`OP-172`** (`pesquisa`, `papel_alvo: planejador`) — criada nesta rodada, tambem por proposta
  do executor: o poder discriminante do teste vive no `m` pequeno e cai como `p^-m`, enquanto o
  orcamento e feito pelo teto de `m`;
- **`T-065`** — tarefa criada nesta rodada da proposta 1 do executor: estender a verificacao a
  `p` em `{7, 11, 13}`. Registro como **observacao** e nao como achado, pelo papel secao 10
  (exigir experimento novo vira oportunidade, nunca bloqueio): o gate do achado 1 sugere que a
  extensao mais informativa para essa tarefa nao e so subir de primo, mas incluir **base
  composta como controle negativo** — e a unica configuracao em que a coluna aritmetica pode
  falhar. Fica como sugestao para quem for montar `T-065`, sem forca de condicao.

## Menor conserto

Acrescentar a `RES-T-063` a secao curta descrita no achado 1: declarar que a identidade medida
sobrevive em base composta e portanto e combinatoria de digitos; nomear o portao 1 e sua faixa
`n <= 60` como o unico lugar onde a primalidade e carregada; e reescrever a justificativa do R3
da secao 0 para que a escala de `6,9e9` seja apresentada como extensao de faixa verificada, e
nao como peso de evidencia aritmetica.

**Este parecer e `maior`, portanto nao impede integracao** — exige reescrita de escopo. Nenhum
numero muda, nenhum experimento novo e condicao, e o codigo do gate esta reproduzido acima para
quem quiser regenera-lo.

## legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/16_kummer_cumulative_valuation.py

import numpy as np
import matplotlib.pyplot as plt
import os
import pandas as pd

def sum_valuations_brute(n, p):
    total = 0
    for k in range(n + 1):
        x, y = k, n - k
        carries = 0
        carry = 0
        while x > 0 or y > 0 or carry > 0:
            rx, ry = x % p, y % p
            val = rx + ry + carry
            if val >= p:
                carries += 1
                carry = val // p
            else:
                carry = 0
            x //= p
            y //= p
        total += carries
    return total

def get_cumulative_valuation_sum_expected(m, p):
    if m == 0:
        return 0
    term1 = (m - 1) * (p**m + 1)
    term2 = 2 * (p**m - p) // (p - 1)
    return (p**m) * (term1 - term2) // 4

def main():
    print("=== EXPERIMENT 16: PASCAL CUMULATIVE VALUATION THEOREM ===")
    
    # Path independent resolution
    script_dir = os.path.dirname(os.path.abspath(__file__))
    base_dir = os.path.dirname(script_dir)
    plots_dir = os.path.join(base_dir, "outputs", "plots")
    csv_dir = os.path.join(base_dir, "outputs", "csv")
    images_dir = os.path.join(base_dir, "images")
    
    os.makedirs(plots_dir, exist_ok=True)
    os.makedirs(csv_dir, exist_ok=True)
    os.makedirs(images_dir, exist_ok=True)
    
    csv_path = os.path.join(csv_dir, "kummer_cumulative_valuation.csv")
    
    records = []
    
    primes = [2, 3, 5]
    max_m = {2: 9, 3: 6, 5: 5}
    
    for p in primes:
        print(f"Validating cumulative valuations for p={p} up to m={max_m[p]}...")
        # To make it fast, we can compute row valuation sums iteratively
        row_sums = []
        for n in range(p**max_m[p]):
            row_sums.append(sum_valuations_brute(n, p))
            
        cumulative_sum = 0
        for m in range(max_m[p] + 1):
            limit = p**m
            obs = sum(row_sums[:limit])
            exp = get_cumulative_valuation_sum_expected(m, p)
            
            discrepancy = obs - exp
            if discrepancy != 0:
                raise ValueError(f"DISCREPANCY DETECTED at p={p}, m={m}: Obs={obs}, Exp={exp}")
                
            records.append({
                "Prime": p,
                "Power_m": m,
                "Limit_pm": limit,
                "Observed_Cumulative": obs,
                "Expected_Cumulative": exp,
                "Discrepancy": discrepancy
            })
            
    df = pd.DataFrame(records)
    df.to_csv(csv_path, index=False)
    print(f"Validation successful! Discrepancy is EXACTLY ZERO for all tested powers.")
    print(f"Saved CSV results to {csv_path}")
    
    # Plot results
    plt.style.use('dark_background')
    fig, axes = plt.subplots(1, 3, figsize=(18, 5))
    
    colors = {2: '#00E5FF', 3: '#FF9100', 5: '#00E676'}
    markers = {2: 'o', 3: 's', 5: '^'}
    
    for idx, p in enumerate(primes):
        ax = axes[idx]
        df_p = df[df["Prime"] == p]
        
        m_vals = df_p["Power_m"]
        obs_vals = df_p["Observed_Cumulative"]
        exp_vals = df_p["Expected_Cumulative"]
        
        # Plot line for expected
        ax.plot(m_vals, exp_vals, color=colors[p], linestyle='-', linewidth=1.5, label='Theoretical T_p(p^m)')
        # Plot scatter for observed
        ax.scatter(m_vals, obs_vals, color=colors[p], s=80, facecolors='none', edgecolors=colors[p], marker=markers[p], label='Observed')
        
        ax.set_title(f'Prime p = {p}')
        ax.set_xlabel('Power m')
        ax.set_ylabel(f'Cumulative Valuation Sum T_{p}(p^m)')
        ax.set_yscale('log') if p != 2 or max_m[p] > 4 else None
        ax.grid(True, color='#333333', linestyle='--')
        ax.legend()
        
    plt.suptitle("Pascal Cumulative Valuation Sum: Multi-Scale Scaling Laws", fontsize=16)
    plt.tight_layout()
    
    plot_path = os.path.join(plots_dir, "kummer_cumulative_valuation.png")
    image_dest = os.path.join(images_dir, "kummer_cumulative_valuation.png")
    
    plt.savefig(plot_path, dpi=300, facecolor='black')
    plt.savefig(image_dest, dpi=300, facecolor='black')
    plt.close()
    
    print(f"Saved plot to {plot_path}")
    print(f"Saved image to {image_dest}")

if __name__ == "__main__":
    main()

## legacy/labs_archive/relacao_primo_quadrado_avancado/outputs/csv/kummer_cumulative_valuation.csv

Prime,Power_m,Limit_pm,Observed_Cumulative,Expected_Cumulative,Discrepancy
2,0,1,0,0,0
2,1,2,0,0,0
2,2,4,1,1,0
2,3,8,12,12,0
2,4,16,92,92,0
2,5,32,576,576,0
2,6,64,3216,3216,0
2,7,128,16704,16704,0
2,8,256,82624,82624,0
2,9,512,394752,394752,0
3,0,1,0,0,0
3,1,3,0,0,0
3,2,9,9,9,0
3,3,27,216,216,0
3,4,81,3402,3402,0
3,5,243,44712,44712,0
3,6,729,532899,532899,0
5,0,1,0,0,0
5,1,5,0,0,0
5,2,25,100,100,0
5,3,125,6000,6000,0
5,4,625,245000,245000,0
5,5,3125,8550000,8550000,0

## research/oportunidades/OP-174-montar-contexto-js-nao-congela-py-nem-csv-de-outbox-de-taref.md

---
id: OP-174
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-065 (agente-3, montador-contexto)
papel_alvo: montador-contexto
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# OP-174 — montar-contexto.js nao congela .py nem .csv de outbox de tarefa concluida: o bundle de T-065 nao pode carregar o contador que T-063 escreveu, e o executor filho reescreve do zero

## Oportunidade

`montar-contexto.js` resolve fonte do lado `research/` por `researchFrameworkSource` (linhas 114
a 121), que compara a entidade pedida com o campo `id` do **frontmatter** do arquivo. Arquivo sem
frontmatter devolve `id` nulo, a fonte vira **referencia nao resolvida**, e o papel
`montador-contexto` secao 5 manda a irresolucao **bloquear a montagem**. Como consequencia,
nenhum bundle consegue congelar o **codigo** ou os **dados** que uma tarefa anterior produziu na
propria `outbox/`, embora esses sejam exatamente os artefatos que uma tarefa filha herda.

## Por que vale

**Medido nesta montagem**, chamando `parseMarkdownFile` diretamente sobre os quatro artefatos da
`outbox/` de `T-063`:

| arquivo | `id` devolvido | congelavel? |
|---|---|---|
| `research/tarefas/T-063/outbox/contagem-carries.py` | **nulo** | nao |
| `research/tarefas/T-063/outbox/contagem-carries.csv` | **nulo** | nao |
| `research/tarefas/T-063/outbox/resultado.md` | `RES-T-063` | sim |
| `research/revisoes/RC-T-063-...md` | `RC-T-063` | sim |

`T-065` e filha direta de `T-063`: a proposta que a criou cita o **metodo secundario** de
`T-063` (`recorrencia de digitos, O(p^m)`) como a razao de o custo ser baixo. O arquivo que
implementa esse metodo — `contagem-carries.py`, 21.761 B, com os cinco portoes de ground truth
que `RES-T-063` secao 4 publica — **nao pode entrar no bundle**. O executor de `T-065` recebe a
descricao em prosa e reescreve o contador.

**O que se perde ao nao fazer:** a assimetria e silenciosa e cara. O `.md` que **descreve** o
experimento atravessa; o `.py` que **e** o experimento nao. Cada tarefa filha desta linha paga a
reimplementacao inteira, e a comparabilidade entre faixas passa a depender de duas
implementacoes que ninguem diffou. Pior: o papel do montador promete que *"tudo que voce precisa
esta em `pasta/`"*, e o executor nao tem como saber que o codigo da tarefa mae existia — a
ausencia so aparece se a montagem a declarar, como esta declarou (`T-065`, manifesto de
montagem, secoes 4.1 e 11.3).

**Nao e duplicata de `OP-141`, e a diferenca importa para o conserto.** `OP-141` mede a mesma
causa (`parseMarkdownFile` nao le metadado que nao esteja em frontmatter YAML) numa superficie
diferente: as 21 ferramentas de `research/ferramentas/`, cujo metadado vive em comentario
`// research-meta`. Ali o metadado **existe** e o parser nao o le. Aqui o metadado **nao existe**
— artefato de outbox nasce sem cabecalho, porque a allowlist da outbox nomeia o arquivo e nao
pede frontmatter. Consertar `OP-141` ensinando o parser a ler `// research-meta` **nao** resolve
este caso: continuaria faltando de onde tirar o `id` de um `.csv`.

## Custo estimado

Baixo para medir, e a medicao ja esta acima. Caro e decidir **por qual porta** o artefato de
outbox entra, e essa decisao nao e do montador:

- **por caminho**, como ja acontece com `legacy/` (`entidadeLegada`, linhas 141 a 146): um
  arquivo sob `research/tarefas/T-NNN/outbox/` de tarefa **concluida** e imutavel por
  construcao, e o digest do proprio manifesto de montagem ja garante a integridade — que e o
  argumento que `entidadeLegada` usa;
- **por declaracao**, exigindo cabecalho de metadado em artefato de outbox — muda o contrato do
  papel `agente-cientifico` e alcanca `.csv` mal;
- **nao consertar**, e escrever no papel do montador que codigo de tarefa anterior nao se herda.
  E uma escolha legitima, desde que deixe de ser silenciosa.

Ordem de grandeza: uma tarefa para a primeira opcao. A terceira e paragrafo de norma.

## Critério de morte

A tarefa derivada **falha** se:

1. depois do conserto, montar um bundle pedindo `research/tarefas/T-063/outbox/contagem-carries.py`
   ainda produzir referencia nao resolvida — o que significaria que a causa nao e a que este
   documento mede;
2. o conserto abrir caminho para congelar arquivo de `outbox/` de tarefa **nao concluida**, isto
   e, mutavel: o digest do manifesto deixaria de ser garantia e o bundle poderia divergir da
   fonte entre a montagem e a execucao;
3. a medicao acima nao reproduzir — `parseMarkdownFile` devolvendo `id` nao nulo para os dois
   arquivos hoje, o que indicaria que alguem ja consertou e esta OP morre por isso.

## Busca de duplicata

| busca | achado |
|---|---|
| `OP-141` lida integralmente | mesma causa raiz, **superficie diferente** (ver acima); nao e duplicata |
| `outbox` em `research/oportunidades/` | `OP-070` (allowlist de `validate-outbox` divergindo de `validateDeliveryReady`) — sobre **escrita** na outbox, nao sobre leitura dela por outro bundle |
| `congelar`, `arquivos/` em oportunidades abertas | `OP-151` e `OP-153` (bundle congela documento sem congelar produtores / sem proveniencia de versao) — **adjacentes e da mesma familia de consequencia**, mas ambas tratam de artefato do lado `legacy/`, que o resolvedor alcanca |
| `parseMarkdownFile` | so `OP-141` |

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-171-a-coluna-difference-do-csv-de-17-desvia-da-lei-exata-ate-2-2.md

---
id: OP-171
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-063
papel_alvo: revisor-critico
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# OP-171 — a coluna Difference do CSV de 17 desvia da lei exata ate 2,2e-16 absoluto e 5,6e-11 relativo, e o "exatamente zero" da Rota 21 linha 66 e falso em 27 das 33 linhas do proprio CSV

## Oportunidade

A linha 66 da Rota 21 afirma verbatim que a discrepancia foi "**exatamente zero** (ou dentro do
limite de maquina $10^{-16}$) para todos os casos"; comparada em racionais exatos contra
`epsilon`, a coluna `Difference` de `kummer_asymptotic_valuation.csv` e diferente de zero em
**27 das 33 linhas**, e portanto a metade forte da frase — o "exatamente zero" — e falsa por
medicao, restando defensavel apenas o parenteses do limite de maquina.

## Por que vale

Medido em `T-063` (secao 7.1 de `RES-T-063`), lendo o CSV congelado integralmente e comparando
contra `epsilon` em racionais exatos: 33 linhas, 27 com desvio diferente de zero, maior desvio
absoluto `2,221e-16`, maior relativo `5,607e-11` em `p=5, m=8`.

A causa foi testada e decide por fenomeno, nao por bug de contagem: e cancelamento catastrofico
na linha 43 de `17` (`avg_val ~ m/2` menos `asymp_val ~ m/2` para obter `epsilon ~ p^-m`). A
predicao que distingue as duas hipoteses e que o desvio **relativo** cresça como `p^m`, e ela se
confirma. Confirmacao independente: o `T` contado por `T-063`, passado pelo **mesmo pipeline
float das linhas 37 a 43 de `17`**, reproduz a mesma anatomia — maior desvio relativo `1,115e-11`
em `p=5, m=7`, `4,619e-12` em `p=3, m=10`, `6,066e-13` em `p=2, m=13` — com uma contagem cuja
correcao esta atestada por cinco portoes de ground truth.

Isto e **adjacente a `OP-160` e nao e ela**: `OP-160` mede que a comparacao **nao existe** no
artefato; esta mede o que a comparacao **daria** se existisse. O que se perde ao nao registrar:
quem for consertar o texto da Rota 21 por `OP-160` vai reescrever a linha 66 sem saber que a
metade forte dela e falsa por medicao, e trocara uma frase sem lastro por outra sem lastro.

## Custo estimado

Muito baixo para a parte de medicao: ela **ja esta feita** e congelada em `RES-T-063` secao 7.1
com os numeros acima, e este documento so a transporta para fora da pasta da tarefa.

O conserto em si e de texto — reescrever a linha 66 da Rota 21 para a unica leitura que a
medicao sustenta (erro absoluto ate `~2,2e-16`, com erro **relativo** crescendo como `p^m`, e
nao "exatamente zero") — mas **toca `obsidian/`, entao nao e ato de agente: e do dono**, pela
mesma razao que `OP-160` e `OP-162` ja declaram nos seus proprios custos. O que resta a este
papel e o julgamento de merito: se o `Status` R4 da linha 7 da Rota 21 sobrevive a esta medicao
somada a de `OP-160`.

## Critério de morte

A tarefa derivada falha se, relendo `kummer_asymptotic_valuation.csv` contra `epsilon` em
racionais exatos, o numero de linhas com desvio diferente de zero **nao** for 27 de 33, ou se o
maior desvio absoluto divergir de `2,221e-16` alem do ultimo bit — nesse caso o defeito aqui
afirmado nao existe como medido e o achado e o proprio erro de medicao de `T-063`. Falha tambem
se o desvio relativo **nao** crescer como `p^m` ao longo do CSV, porque entao a causa nao e o
cancelamento da linha 43 e a explicacao registrada esta errada.

## Busca de duplicata

Buscado na fila com `grep -l -i -E "rota 21|kummer_asymptotic|script .?17|cancelamento|catastrof"`
sobre `research/oportunidades/*.md`. Alcancou `OP-021`, `OP-024`, `OP-031`, `OP-160`, `OP-162`,
`OP-166` e `OP-168`. As tres vizinhas reais foram lidas **integralmente**, nao por trecho:

- **`OP-160`** — a mais proxima, e **nao e esta**. Ela mede que a comparacao **nao existe** no
  artefato (`17_kummer_asymptotic_valuation.py` avalia uma identidade contra ela mesma); esta
  mede o que a comparacao **daria** se existisse. `OP-160` ate antecipa o vazio, dizendo que
  "`T-063` ja existe para produzir a validacao que falta" — este documento e parte do que
  `T-063` produziu. As duas sao do mesmo `papel_alvo` e devem ser resolvidas juntas; esta existe
  para que a linha 66 nao seja reescrita sem o numero que a corrige;
- **`OP-162`** — mesmo `classe_defeito` e mesmo genero de achado, mas **noutro artefato**: ela e
  sobre a linha 65 da **Rota 17** e sobre `kummer_general_carry.csv` (18 linhas nao nulas de 85).
  Alem de nao ser esta, **esta a corrige em parte**: `OP-162` afirma, ao separar quem qualifica
  de quem nao qualifica, que *"A Rota 21 tambem qualifica, na linha 66"*, e a trata como caso
  sadio. A medicao de `T-063` mostra que a linha 66 qualifica **so pela metade** — o parenteses
  do limite de maquina se sustenta, o "exatamente zero" da mesma linha nao —, o que move a Rota
  21 da lista das sadias para a lista das que afirmam exatidao sem lastro. Quem triar `OP-162`
  precisa ver esta;
- **`OP-166`** — trata de quais erros zero entre as Rotas 16 e 21 tem **conteudo empirico** e
  quais eram garantidos por circularidade. Pergunta diferente: a dela e sobre o estatuto do
  teste, a desta e sobre um numero publicado que nao bate. Nao e esta.

`OP-021`, `OP-024`, `OP-031` e `OP-168` casaram so pelo termo generico e foram descartadas na
leitura do titulo e do bloco `## Oportunidade`: nenhuma nomeia a Rota 21, o script `17` nem o
CSV `kummer_asymptotic_valuation.csv`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-172-o-poder-de-um-teste-de-decaimento-vive-no-extremo-barato-da-.md

---
id: OP-172
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: T-063
papel_alvo: planejador
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# OP-172 — o poder de um teste de decaimento vive no extremo barato da faixa, e o acervo orca contagem sempre pelo extremo caro

## Oportunidade

Num teste de lei de decaimento, o poder de excluir a rival mais proxima **cai** com `m`, de modo
que a capacidade discriminante inteira vive no `m` pequeno — que custa quase nada — e nenhuma
vive no `m` grande, que domina o orcamento. Afirmacao falseavel: existe alguma tarefa de escala
no acervo cuja faixa cara (`m` alto) contribua mais poder discriminante do que a faixa barata; se
nao existir, o criterio de orcamento por teto de `m` esta invertido em toda a familia.

## Por que vale

Medido em `T-063` (secao 5.2 de `RES-T-063`). A lei declarada e
`A = (p+1)/((p-1)(p^m+1))` e a rival mais proxima e a geometrica pura
`B = ((p+1)/(p-1)) * p^-m`, que e o limite assintotico exato de `A`. A separacao relativa
`|A-B|/A`, por ponto:

| `p` | separacao em `m=1` | separacao no topo da faixa |
|---|---:|---:|
| 2 | `5,000e-01` | `1,526e-05` (`m=16`) |
| 3 | `3,333e-01` | `1,694e-05` (`m=10`) |
| 5 | `2,000e-01` | `1,280e-05` (`m=7`) |

Quatro ordens de grandeza de poder perdidas ao subir a faixa, e a queda continua como `p^-m`.
Toda a exclusao de `B` vem do bloco pequeno; o topo de cada faixa e onde os 20 minutos de CPU e
os `6.942.735.016` pares enumerados de `T-063` foram gastos, e e exatamente onde a medicao **nao
tem poder**. Uma medicao restrita ao `m` grande — que e para onde a palavra "assintotico" empurra
o orcamento — teria poder desprezivel contra a rival.

Isto **generaliza `OP-118`**, que foi lida antes deste registro: `OP-118` mede que um nulo entra
como controle sem que ninguem confira se ele *podia* rejeitar — poder agregado do teste. Esta
mede o passo seguinte, que `OP-118` nao cobre: **onde na faixa** o poder esta. As duas se
distinguem por um caso — um nulo pode ter poder agregado alto (`OP-118` satisfeita) e ainda assim
concentra-lo todo numa regiao que o orcamento nao prioriza, que e o caso medido aqui.

O que se perde ao nao fazer: tarefas de escala continuarao sendo orcadas pelo teto de `m` — como
a secao 3.3 das instrucoes de `T-063` orca, e como `17_kummer_asymptotic_valuation.py` linha 32
declara — quando o teto de `m` e justamente a regiao de menor poder discriminante, e faixas
curtas e baratas seriam decisivas. O custo disso e pago em CPU por tarefa e se repete a cada
Rota nova da familia.

## Custo estimado

Baixo, e menor que o da tarefa que ele economiza. Para quem ja roda um modelo nulo, o custo e
**uma coluna a mais na saida**: a separacao relativa entre a lei e a rival, por ponto, que ja e
calculavel com os valores em memoria. Para a retrospectiva sobre o acervo, o custo e reler as
secoes de modelo nulo das tarefas de escala ja entregues e recomputar a mesma coluna nos pontos
que elas publicaram — sem reexecutar contagem nenhuma, porque as leis sao fechadas.

## Critério de morte

A tarefa derivada falha se, ao computar a separacao relativa por ponto nas tarefas de escala do
acervo, a separacao **nao** for decrescente em `m` em pelo menos uma delas — porque entao a
generalizacao "o poder vive no extremo barato" e falsa como regra e o achado se reduz ao caso
particular de `T-063`. Falha tambem se for decrescente em todas mas a faixa barata **nao** bastar
para excluir as rivais que a faixa cara exclui: nesse caso o `m` grande esta comprando algo real,
o orcamento por teto de `m` se justifica, e a recomendacao aqui implicada seria errada.

## Busca de duplicata

Buscado com `grep -l -i -E "poder|modelo nulo|orcamento|faixa"` sobre
`research/oportunidades/*.md`. O padrao e generico e retornou **33 arquivos**, o que nao e uma
lista de vizinhos — foi triado pelo titulo e pelo bloco `## Oportunidade`, e tres foram lidos por
inteiro:

- **`OP-118`** (*"nulo entra como controle sem que ninguem meca o poder dele contra os candidatos
  que deveria testar"*, origem `T-050 / RC-T-050`, `papel_alvo: agente-cientifico`) — a matriz
  desta. Ela e sobre a **existencia** da medicao de poder; esta e sobre a **distribuicao** dele ao
  longo da faixa, e so faz sentido depois que a primeira for satisfeita. As duas se distinguem por
  um caso concreto: um nulo pode ter poder agregado alto — `OP-118` satisfeita — e ainda assim
  concentra-lo todo numa regiao que o orcamento nao prioriza, que e exatamente o caso medido em
  `T-063`. Nao e esta, e esta depende dela;
- **`OP-164`** (*"controle positivo entra como prova de poder sem que ninguem meca se o mutante e
  degenerado"*, origem `T-062`) — **irma, nao duplicata**. Mesma linhagem de `OP-118` e o proprio
  documento se declara "uma terceira encarnacao" da forma, mas do lado do **controle positivo**
  (o mutante e degenerado?), nao do lado do nulo, e sobre a qualidade do controle, nao sobre onde
  na faixa o poder esta. Anotada aqui porque quem triar a linhagem deve ver as tres juntas;
- **`OP-132`** (*criterio de morte com ramos insatisfaziveis por construcao*, origem `T-044`,
  `papel_alvo: planejador`) — toca poder de teste, mas pelo lado do **criterio pre-registrado**
  (ramos que nao podiam falhar), nao pelo lado do orcamento de faixa. Mesmo `papel_alvo` que esta,
  e provavelmente a mesma triagem. Nao e esta.

**Nenhuma das tres mede onde na faixa o poder esta**, que e o conteudo unico deste registro.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-118-nulo-entra-como-controle-sem-que-ninguem-meca-o-poder-dele-c.md

---
id: OP-118
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-050 / RC-T-050
papel_alvo: agente-cientifico
criado_em: 2026-08-16
atualizado_em: 2026-08-16
---

# OP-118 — nulo entra como controle sem que ninguem meca o poder dele contra os candidatos que deveria testar

## Oportunidade

Um modelo nulo e reportado como controle — e contado no rigor declarado — sem que nada
compare a distribuicao que ele produz contra os candidatos que ele deveria ser capaz de
rejeitar. Quando o poder e zero, o numero sai bonito e o teste nao testou nada.

## Por que vale

**Medido em T-050, e a medida cabe em duas linhas.**

O nulo de emparelhamento de T-050 permuta a coluna `count` entre estratos e reaplica o gate,
200 vezes. O resultado foi reportado como controle medido (`resultado.md` §0: "dois controles
pre-registrados medidos") e lido como corroboracao ("o nulo confirma o diagnostico por via
independente", §6.1).

Conferido em `RC-T-050`: a probabilidade de fechamento sob o nulo e **1 para cada um dos 13
fechamentos observados**.

- 11 deles tem coeficientes identicamente zero — a entrega reconhece que permutar `count`
  nao os move;
- os **2 restantes** fecham sse `N ≡ 0 mod 4` (de `92 = 4·23` dividindo `N·23·151`), e
  **57 de 57** counts das quatro tabelas do gate sao divisiveis por 4. Logo fecham sob
  qualquer permutacao tambem. Esta parte a entrega nao calculou.

Toda a variancia observada (`sigma = 0,140`, `min 13`, `max 14`) vem de candidatos que nao
fecham no dado real. O teste nao tinha como produzir outra resposta.

**A forma, que e o que importa fora desta tarefa:** o criterio de sucesso pre-registrado
exigia que o candidato "feche com frequencia baixa sob o nulo". Para o conjunto de
candidatos realizado, essa conjuncao era insatisfazivel por construcao. Um pre-registro pode
conter uma condicao que nenhum resultado possivel satisfaria, e nada no fluxo percebe —
porque ninguem compara o nulo com os candidatos, so se reporta a media e o desvio.

O que se perde ao nao fazer: nulos continuam entrando na contagem de controles que sustenta
o rigor declarado, e a distincao entre "o controle nao rejeitou" e "o controle nao podia
rejeitar" fica invisivel para o revisor que nao refizer a conta a mao.

## Custo estimado

Baixo. Nao exige nulo novo: exige uma linha a mais na saida de quem ja roda um. Para cada
candidato que fecha no dado real, reportar em que fracao das permutacoes ele fecha. Fracao
igual a 1 e a bandeira. O caso de T-050 sai da CSV que a tarefa ja produziu.

## Critério de morte

Varrer as entregas do acervo que reportam modelo nulo e medir, em cada uma, a fracao de
permutacoes em que os candidatos observados fecham. Se em todas as outras a fracao for
estritamente menor que 1, o poder-zero foi especifico do gate de T-050 — cujos candidatos
eram identidades formais, um caso degenerado — e nao ha forma que se repita. O conserto
generico nao se paga, e basta a nota em T-050.

## Busca de duplicata

Buscado `nulo`, `controle`, `permuta` e `poder` em `research/oportunidades/`. As
oportunidades vizinhas do acervo tratam de montagem de bundle (OP-043, OP-095, OP-101,
OP-104, OP-113), de rota de parecer (OP-100, OP-108, OP-111, OP-112) e de conclusao alem da
amostra em entrega especifica (OP-097). Nenhuma trata do poder de um modelo nulo. Sem
duplicata. Relacionada, mas distinta: [[research/oportunidades/OP-097-entrega-de-t-012-afirma-na-linha-60-e-nega-na-linha-70-que-3.md]] mede afirmacao alem da amostra no texto;
esta mede um instrumento que nao podia contrariar o texto.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-149-manifesto-de-t-054-secao-8-nomeia-o-cross-check-legendre-x-c.md

---
id: OP-149
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aberta
origem: T-054
papel_alvo: montador-contexto
criado_em: 2026-08-17
atualizado_em: 2026-08-17
---

# OP-149 — manifesto de T-054 secao 8 nomeia o cross-check Legendre x carries de Kummer como fazendo o papel do modelo nulo, e ele e a mesma identidade de base computada duas vezes: vale em base composta (45/45 testes), logo nao pode falhar por erro de modelo

## Oportunidade

A secao 8 do manifesto de `T-054` nomeia o cross-check Legendre contra carries de Kummer como fazendo o papel do modelo nulo, e ele nao pode falhar: e a mesma identidade de base computada por dois caminhos.

## Por que vale

Medido por `agente-3` no parecer `RC-T-054`. A identidade `(2 s_b(n) - s_b(2n))/(b-1)` = numero de carries ao somar `n+n` na base `b` vale em **qualquer** base: testei 45 pares `(base, n)` com bases **compostas** — 4, 6, 8, 9, 10, 12, 15, 100, 1000 contra `n` em {7, 123, 4567, 99999, 1234567} — e obtive **0 falhas**. Alem disso, em `omega-central-binomial.c` os dois caminhos sao computados **dentro do mesmo laco** (linhas 70-78), sobre o mesmo `primes[]` do mesmo crivo.

Logo `if (om != om2)` (linha 79) so dispara por bug de implementacao num dos dois trechos de digitos — nunca por erro de modelo, de crivo, de fronteira de regiao ou de enumeracao de primos. "Zero divergencias em 6 degraus" e tautologia, nao evidencia.

O que se perde ao nao fazer: a frase do manifesto foi herdada pelo executor (`resultado.md` secao 1.2) e migrou para o texto proposto para o `REGISTRY` e para a Rota 22 (secao 10.2, *"verificada por dois mecanismos independentes"*) — isto e, uma moldura errada de montagem chegou a beira de uma superficie canonica em uma unica tarefa. O defeito nasce na montagem, nao na execucao.

## Custo estimado

Baixo. O conserto e de linguagem no manifesto e nos papeis: separar **checagem de implementacao** (dois caminhos para a mesma formula) de **modelo nulo** (hipotese alternativa que poderia vencer). O que custa e a varredura: quantos manifestos ja chamaram de controle o que e identidade.

## Critério de morte

A tarefa derivada falha se existir algum par `(n, base composta)` em que os dois caminhos divirjam — isto e, se a identidade tiver conteudo aritmetico e o cross-check for de fato um teste independente.

## Busca de duplicata

Busquei `modelo nulo` na fila. Alcanca `OP-118` (*"nulo entra como controle sem que ninguem meca o poder dele contra os candidatos que deveria testar"*, `aberta`) e `OP-132`. **Nao e duplicata, e a distincao importa:** `OP-118` trata de nulo cujo **poder** nao foi medido; aqui nao ha nulo nenhum a medir — o objeto chamado de nulo e uma identidade, e o poder e exatamente zero por construcao. `papel_alvo: montador-contexto`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-181-gate-de-base-composta-que-calcula-v-b-como-min-sobre-fatores.md

---
id: OP-181
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aberta
origem: T-065
papel_alvo: revisor-critico
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# OP-181 — gate de base composta que calcula v_b como min sobre fatores via contagem de carries perde o controle positivo: em base prima as duas colunas viram a mesma conta e concordarem nao mede nada, e nada no output acusa

## Oportunidade

Um gate de base composta que calcula `v_b(C(n,k)) = min_q floor(v_q(C)/e_q)` com `v_q` obtido por
contagem de carries (Kummer) perde o controle positivo em base prima: quando `b` e primo a
fatoracao e `[(b,1)]` e a expressao colapsa em `v_b = carries`, entao as duas colunas do gate
passam a ser a **mesma conta** e concordarem nao mede nada.

## Por que vale

A substituicao e a otimizacao obvia — 10 a 100 vezes mais rapida que fatorar o inteiro de fato —
e apaga o controle **em silencio**: a coluna continua imprimindo `OK` em toda base prima e nada
no output acusa. `RC-T-063` nao tem o defeito porque fatora `C(n,k)` com `math.comb` e divisao
sucessiva; `T-065` trocou a rota, declarou o defeito no proprio artefato (`RES-T-065` secao 7.2)
e por ele nao declarou R4.

Verifiquei nesta revisao que a estrutura do gate de `T-065` reproduz o efeito: nas 48 linhas do
`gate-base-composta.csv`, a coluna `v_b` falha em 0 linhas de base prima — resultado que, pela
construcao acima, era garantido antes de rodar.

O que se perde ao nao registrar: o proximo agente que reescrever este gate "mais rapido" herda o
defeito sem aviso, e um gate de tautologia sem controle positivo valido nao distingue
"a formula tem conteudo aritmetico" de "minha implementacao concorda consigo mesma".

## Custo estimado

Baixo. O conserto e manter uma linha de controle por fatoracao real (`math.comb` + divisao
sucessiva) em pelo menos um ponto de base prima por gate, ou fazer o gate abortar quando detectar
que as duas colunas compartilham a rotina de `v_q`. Em `T-065` o custo dessa linha e da ordem de
segundos ate `m=3`.

## Critério de morte

Falha se, num gate assim construido, existir base prima em que as duas colunas divirjam — o que
mostraria que o colapso `v_b = carries` nao e total e que o controle ainda tem conteudo. Falha
tambem se a insercao do controle por fatoracao real nao mudar o veredito de nenhum gate ja
rodado **e** custar mais que a propria medicao, caso em que o registro nao paga o conserto.

## Busca de duplicata

Buscadas as 179 oportunidades existentes. `OP-164` ("controle positivo entra como prova de poder
sem que ninguem meca se o mutante e degenerado", origem `T-062`) e irma: mesma familia — controle
positivo degenerado —, mas outro artefato e outro mecanismo (la o mutante e a funcao constante
zero em `p=2`; aqui e o colapso da fatoracao trivial de um primo). Registro separado e cito
`OP-164`. Nenhuma duplicata exata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-180-a-frase-de-resumo-do-achado-1-de-rc-t-063-diz-que-a-coluna-a.md

---
id: OP-180
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aberta
origem: T-065
papel_alvo: revisor-critico
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# OP-180 — a frase de resumo do Achado 1 de RC-T-063 diz que a coluna aritmetica da False em toda base composta, e a tabela verbatim do proprio parecer mostra True em b=4, b=8 e b=9 com m=1: 3 das 10 bases que ele rodou

## Oportunidade

`RC-T-063` escreve verbatim que a coluna aritmetica — `T valuacao` contra `T fechada` — da
`False` em **toda** base composta, e a saida verbatim impressa no mesmo parecer mostra `True`
para `b=4`, `b=8` e `b=9` com `m=1`. A frase de resumo e falseada pela tabela que a acompanha,
em 3 das 10 bases que aquele parecer rodou.

## Por que vale

O mecanismo foi medido, nao suposto: para `b = q^e`, o maximo de `v_q(C(n,k))` sobre `n < q^e`
vale exatamente `e-1`, nunca `e`, logo `floor(v_q/e) = 0` para todo coeficiente e os dois lados
sao identicamente zero. `T-065` confirmou a predicao em 10 potencias de primo (`4, 8, 32, 9, 27,
25, 49, 343, 121, 169`); nesta revisao critica reproduzi com codigo independente em `b=64=2^6`,
`b=81=3^4`, `b=125=5^3` e `b=128=2^7` — quatro potencias que nenhum gate havia rodado — e o
maximo bateu em `e-1` nas quatro, com as duas colunas em zero.

Nao derruba o Achado 1 de `RC-T-063`, que continua sustentado pelas 20 linhas de base composta
em que a coluna aritmetica de fato falha. O que se perde ao nao registrar: quem rodar um gate de
tautologia so em `m=1` sobre base potencia-de-primo vai ler "bate em base composta" e concluir o
oposto do que aquele parecer concluiu, porque a concordancia ali e degenerada (`0 = 0`) e nao
aritmetica.

## Custo estimado

Baixo, e textual. O conserto e reescrever uma frase de `RC-T-063` para "falha em toda base
composta com dois primos distintos, e em toda base composta com `m >= 2`; em base potencia de
primo com `m=1` a concordancia e degenerada". Nenhum experimento novo e necessario: a medicao
que sustenta a correcao ja existe em `RES-T-065` secao 7.3 e foi reproduzida aqui.

## Critério de morte

Falha se existir alguma potencia de primo `b = q^e` com `m=1` em que o maximo de `v_q(C(n,k))`
sobre `n < q^e` seja igual a `e` (e nao `e-1`), ou em que a coluna aritmetica e a forma fechada
divirjam — nesse caso a explicacao mecanica esta errada e a frase de `RC-T-063` pode estar
certa por outro motivo. Falha tambem se alguma base composta com dois primos distintos concordar
em `m=1`, o que quebraria a separacao entre os dois casos.

## Busca de duplicata

Buscadas as 179 oportunidades existentes por titulo. `OP-166` ("separar rota a rota entre 16 e 21
quais erros zero tem conteudo") toca o mesmo acervo mas pergunta outra coisa: la o objeto sao as
Rotas, aqui e uma frase de um parecer contra a propria tabela dele. `OP-162` fala de discrepancia
zero na Rota 17, artefato diferente. Nenhuma duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-182-as-secoes-4-das-rotas-20-e-21-declaram-faixa-empirica-p-em-2.md

---
id: OP-182
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: T-065
papel_alvo: diretor
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# OP-182 — as secoes 4 das Rotas 20 e 21 declaram faixa empirica p em {2,3,5} enquanto o enunciado da linha 25 nao restringe primo; apos T-065 a faixa medida e {2,3,5,7,11,13} e os dois documentos de legacy ficaram desatualizados

## Oportunidade

`20_Rota_Teorema_Valoracao_Acumulada_Kummer.md` linha 25 enuncia "Seja `p` um numero primo e
`m >= 0`" sem restricao, e a secao 4 do mesmo arquivo declara a validacao com "Primos: `p` em
{2,3,5}"; `21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md` repete na secao 4. Apos `T-065`
a faixa empirica e `{2,3,5,7,11,13}`, e os dois documentos ficaram desatualizados.

## Por que vale

A faixa medida por `T-065` sao 24 pontos `(p,m)` em racionais exatos com `p` em `{7,11,13}`, dos
quais 11 tem conteudo aritmetico (coluna por fatoracao real de `C(n,k)`, sem Kummer e sem
Legendre no lado medido). Nesta revisao critica estendi a coluna aritmetica por conta propria a
`p=17`, `p=19` e `p=23` em `m=2` e `m=3` com codigo independente, e a diferenca exata e zero nos
seis pontos — a faixa aritmetica de fato conhecida hoje e maior que `{2,3,5,7,11,13}`.

O conserto e textual e vive em `legacy/`, portanto e ato do dono e nao de nenhum papel do fluxo.
O que se perde ao nao registrar: a unica medicao de `p` fora de `{2,3,5}` do acervo fica so na
pasta de `T-065`, e quem ler as Rotas 20 e 21 continuara vendo uma faixa declarada tres vezes
menor que a medida.

## Custo estimado

Baixo, e textual: duas secoes 4, dois arquivos. Nao exige rodar nada — os numeros ja estao em
`RES-T-065` secao 5.1 e 5.3. O que a torna nao-trivial e a cerca: `legacy/` nao recebe escrita de
agente, entao o ato depende do dono.

## Critério de morte

Falha se as secoes 4 das Rotas 20 e 21 nao declararem faixa empirica alguma (nesse caso nao ha
texto desatualizado a corrigir, e o defeito e outro), ou se a faixa que elas declaram ja incluir
primos fora de `{2,3,5}` — o que tornaria o achado uma leitura errada minha e nao um documento
estagnado.

## Busca de duplicata

Buscadas as 179 oportunidades existentes. `OP-160` ("Rota 21 declara validacao empirica num script
que nao mede nada") cobre a Rota 21 por defeito **diferente**: la a validacao declarada nao
existe; aqui a faixa declarada existe e ficou menor que a medida. `OP-166` separa rota a rota
quais erros zero tem conteudo, pergunta distinta. Registro separado, citando `OP-160`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
