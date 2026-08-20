---
id: bundle:b6e95384-f0b5-4f46-9bfd-c0629a544c86:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:b6e95384-f0b5-4f46-9bfd-c0629a544c86
---

# Contexto — T-053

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
atualizado_em: 2026-08-18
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
| SRC-BRAIN-REGISTRY | obsidian | | legado | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-04T00:00:00-03:00 |
| SRC-BRAIN-STATE | obsidian | | legado | legacy/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | 2026-08-04T00:00:00-03:00 |
| SRC-BRAIN-RETRACTIONS | obsidian | | legado | legacy/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | 2026-08-04T00:00:00-03:00 |
| SRC-BRAIN-ROADMAP | obsidian | | legado | legacy/brain/ROADMAP.md | bd7f1a0a6b8a38e0fd5e0fa797930a054febcb3cfee695a7c3edd0987cb8aa52 | 2026-08-04T00:00:00-03:00 |
| CTB-ANALISE-CUN | obsidian | research/linhagens/ctb/CTB-analise-asintotica-cun.md | validada | legacy/labs/crivo_tensorial_bridge/analise_asintotica_cun.md | 700b63095a8cd624f109fef9ff916632cef41b4a5fa4778a26903825b7ed16bf | 2026-08-10T00:00:00-03:00 |
| CTB-RELATORIO-C035 | obsidian | research/linhagens/ctb/CTB-relatorio-r3-c035.md | validada | legacy/labs/crivo_tensorial_bridge/crivo_tensorial_bridge_log_beta.md | 38b9cfd0ad0060cc9c3d97c42b333e31a94c166580501b9c0f90ae64b1404f36 | 2026-08-10T00:00:00-03:00 |
| CTB-VERIFICACAO-CUN | obsidian | research/linhagens/ctb/CTB-verificacao-cun-assintotica.md | validada | legacy/labs/crivo_tensorial_bridge/VERIFICACAO_CUN_ASSINTOTICA_2026-06-01.md | 2bab6b2fd57fb3729768cb67ba09e16f2b408035d72bfe76451ff552a8e91e31 | 2026-08-10T00:00:00-03:00 |
| CTB-N-001 | obsidian | research/linhagens/ctb/CTB-N-001.md | validada | legacy/labs/crivo_tensorial_bridge/pesquisa/lab/notas/N-001-cun-enunciavel-omega-fiorilli-martin.md | 952ba265285144401a63e425b83eb360f5e65081e1d7eec765bcba6f8f28e994 | 2026-08-10T00:00:00-03:00 |
| CTB-P-001 | obsidian | research/linhagens/ctb/CTB-P-001.md | validada | legacy/labs/crivo_tensorial_bridge/pesquisa/propostas/CTB-P-001-v-hat-tende-a-O1-nao-a-ln-q.md | 14b803aaf28255e85147f8cddd84fe835c743b463929f69a5f9e8b64149f7364 | 2026-08-10T00:00:00-03:00 |
| IPR-COMPILADO-LITERATURA | obsidian | research/linhagens/ipr/IPR-compilado-literatura.md | validada | legacy/labs/inevitabilidade_estrutural_primos_ramsey/compilado_literatura.md | 646498084c282ef2597ae7e5d7a99c5230649ac7c6ffe3a139adba7c59c94213 | 2026-08-10T00:00:00-03:00 |
| IPR-H5-INDEXACAO-COMBINADIC-CLIQUES | obsidian | research/linhagens/ipr/IPR-h5-indexacao-combinadic-cliques.md | validada | legacy/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5_indexacao_combinadic_cliques.md | 5af7c48bc3397569dd0fde5f665382a34765ad6515939e044a193b3ff83c9362 | 2026-08-10T00:00:00-03:00 |
| IPR-H5B-NULL-GRAU-PRESERVADO-BETA | obsidian | research/linhagens/ipr/IPR-h5b-null-grau-preservado-beta.md | validada | legacy/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5b_null_grau_preservado_beta.md | 7593e6b015bacd2eacfb9fd5db0216afc5a8b5d404c7234e65909c43ca188535 | 2026-08-10T00:00:00-03:00 |
| IPR-H5C-PRESSAO-EXCLUSAO-COLAPSO-BETA | obsidian | research/linhagens/ipr/IPR-h5c-pressao-exclusao-colapso-beta.md | validada | legacy/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5c_pressao_exclusao_colapso_beta.md | 4ad88922ee7e74512a6f709259bcc08809fb0589b5a9addb3adb898631ece884 | 2026-08-10T00:00:00-03:00 |
| IPR-H5D-DEFICIT-LIMITE-PONTUAL-BETA | obsidian | research/linhagens/ipr/IPR-h5d-deficit-limite-pontual-beta.md | validada | legacy/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5d_deficit_limite_pontual_beta.md | 6077470120a83c46f0a48f2e2fbbd462ad444c890bed98b89e0702b316fae258 | 2026-08-10T00:00:00-03:00 |
| IPR-H5E-BETA-MODEL-CORE-BETA | obsidian | research/linhagens/ipr/IPR-h5e-beta-model-core-beta.md | validada | legacy/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5e_beta_model_core_beta.md | 33d31d259d9a8ba462d6c0ff8443693f3724720fd62fd129d900145701444397 | 2026-08-10T00:00:00-03:00 |
| IPR-H5F-COLAPSO-GRAFONICO-BETA | obsidian | research/linhagens/ipr/IPR-h5f-colapso-grafonico-beta.md | validada | legacy/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5f_colapso_grafonico_beta.md | a3baad6e80fd32a5f5dd5f29b1b972f5beb70c4186a62c3cdf3a0e7839a974d3 | 2026-08-10T00:00:00-03:00 |
| IPR-H5G-PALEY-DISCRIMINANTE-BETA | obsidian | research/linhagens/ipr/IPR-h5g-paley-discriminante-beta.md | validada | legacy/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5g_paley_discriminante_beta.md | 3cbb3cf47c8e214dd7f5bd858782972defe14eaeb18a3e56f7693a7f9692efe3 | 2026-08-10T00:00:00-03:00 |
| IPR-LOG-PESQUISA | obsidian | research/linhagens/ipr/IPR-log-pesquisa.md | validada | legacy/labs/inevitabilidade_estrutural_primos_ramsey/LOG_PESQUISA.md | 9ebdc33000b23c436d3ab69444a3506b20b2a361196d5800adf9aa74e0a6be1c | 2026-08-10T00:00:00-03:00 |
| IPR-N-001 | obsidian | research/linhagens/ipr/IPR-N-001.md | validada | legacy/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-001-k4-duas-familias-delta4.md | 877e228c9b549fea01593b11e799a19f1a98b8db9308cc51d3ebb5c1c2be599a | 2026-08-10T00:00:00-03:00 |
| IPR-N-002 | obsidian | research/linhagens/ipr/IPR-N-002.md | validada | legacy/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-002-controle-de-mistura-k5-e-segundo-null.md | 8dd2010e8db8332de0c8e09481e001ac5a2a5cdde49ff30a5b016d97864e2bca | 2026-08-10T00:00:00-03:00 |
| IPR-N-003 | obsidian | research/linhagens/ipr/IPR-N-003.md | validada | legacy/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-003-celula-vazia-do-D001-e-segundo-null-do-TCG.md | 086ff9b75c6a0883022ceeedb279dc940a95eb2092b8117a33af7c01e48f8287 | 2026-08-10T00:00:00-03:00 |
| IPR-N-004 | obsidian | research/linhagens/ipr/IPR-N-004.md | validada | legacy/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-004-calibracao-do-zero-e-celula-do-D001-por-construcao.md | c22da698ca4b1fa70188b5119af6fa8061485159257e3721f22fa63481061ecb | 2026-08-10T00:00:00-03:00 |
| IPR-N-005 | obsidian | research/linhagens/ipr/IPR-N-005.md | validada | legacy/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-005-triagem-tcg-randomizar-aritmetica.md | be598e7032a3fb078b2cdb34f7a74cecdb93ac2d2fb327666fea00777b7df095 | 2026-08-10T00:00:00-03:00 |
| IPR-N-006 | obsidian | research/linhagens/ipr/IPR-N-006.md | validada | legacy/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-006-desconfundir-ensemble-F-degrau-M.md | 2504610546f038fcffae46c993160e6b3caf92218d9a62b713987b630ff471fd | 2026-08-10T00:00:00-03:00 |
| IPR-N-007 | obsidian | research/linhagens/ipr/IPR-N-007.md | validada | legacy/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-007-teto-de-literatura-do-denominador-arestas-proibidas.md | 8bca63653627c8243a943378cb13fbd34a1b6df90aa7940c9d20568d5d058c81 | 2026-08-10T00:00:00-03:00 |
| IPR-N-008 | obsidian | research/linhagens/ipr/IPR-N-008.md | validada | legacy/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-008-portao-de-literatura-e-alvo-de-mistura-convergido.md | fd8525b045791244b31ab578e69a0ba92927dcc49610b2e2d91a1f6c3a1787e0 | 2026-08-10T00:00:00-03:00 |
| IPR-PP-001 | obsidian | research/linhagens/ipr/IPR-PP-001.md | validada | legacy/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/PP-001-pre-parecer-esboco-ipr-p-002.md | 6c161c29e2701070c29d85ba401943395ca33bf0087d573283d99b449dedc838 | 2026-08-10T00:00:00-03:00 |
| IPR-PRIMOS-RAMSEY-INEVITABILIDADE-ESTRUTURAL | obsidian | research/linhagens/ipr/IPR-primos-ramsey-inevitabilidade-estrutural.md | validada | legacy/labs/inevitabilidade_estrutural_primos_ramsey/primos_ramsey_inevitabilidade_estrutural.md | 77ec4de11c9e2923945b059825f20d4d7fe4fa3a12bd5a3c4792dc81d2f79923 | 2026-08-10T00:00:00-03:00 |
| IPR-EXP02 | obsidian | research/linhagens/ipr/IPR-exp02.md | validada | legacy/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp02_tcg_vs_random_20seeds_resultado.md | 1589c77e0539947de05d799b0f5c115f89ba329e17cdb2ea9151c917dd8213ca | 2026-08-10T00:00:00-03:00 |
| IPR-EXP03 | obsidian | research/linhagens/ipr/IPR-exp03.md | validada | legacy/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp03_euler_product_dk_resultado.md | c3b14c3976a606933464b6b924f98e9470a4d8819b3a0dfabeae76126e42a649 | 2026-08-10T00:00:00-03:00 |
| IPR-EXP04 | obsidian | research/linhagens/ipr/IPR-exp04.md | validada | legacy/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp04_null_grau_preservado_resultado.md | efbe0b49d1f1de41ab6ef841f5556e76e4f622079d37ec5885544bd490ec636b | 2026-08-10T00:00:00-03:00 |
| IPR-EXP05 | obsidian | research/linhagens/ipr/IPR-exp05.md | validada | legacy/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp05_pressao_exclusao_resultado.md | e45d1f0077398add2db46a6686c41c56f5067baff1a90a483ebcf0614e760fa9 | 2026-08-10T00:00:00-03:00 |
| IPR-EXP06 | obsidian | research/linhagens/ipr/IPR-exp06.md | validada | legacy/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp06_deficit_triangulos_resultado.md | dc5145216f748780220ad8c18d218843c7fcf46e9850ffd2d06813568a1ca9e5 | 2026-08-10T00:00:00-03:00 |
| IPR-EXP06B | obsidian | research/linhagens/ipr/IPR-exp06b.md | validada | legacy/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp06b_configmodel_denso_resultado.md | fc229ce0951a035ea7b285e79980be9f5bd67f1990530e50f8e09cef163f573f | 2026-08-10T00:00:00-03:00 |
| IPR-EXP07 | obsidian | research/linhagens/ipr/IPR-exp07.md | validada | legacy/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp07_beta_model_core_resultado.md | 7790f03f257c6372bef8646087fa3427869dc51ac301c9afdc187935bd13f92c | 2026-08-10T00:00:00-03:00 |
| IPR-EXP08 | obsidian | research/linhagens/ipr/IPR-exp08.md | validada | legacy/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp08_colapso_grafonico_resultado.md | b694f006fecf42b3b27c0a09e3802d49d1da02c94d5c8047eba91f89a94f6ef1 | 2026-08-10T00:00:00-03:00 |
| IPR-EXP09 | obsidian | research/linhagens/ipr/IPR-exp09.md | validada | legacy/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp09_paley_discriminante_resultado.md | bb7742ee458672c57b8dcb69bc95e40a7e6462fb15201ea65688489b01c06188 | 2026-08-10T00:00:00-03:00 |
| MER-N-001 | obsidian | research/linhagens/mer/MER-N-001.md | validada | legacy/labs/mertens_oscilacao_segunda_ordem/pesquisa/lab/notas/N-001-residuo-segunda-ordem.md | 7ef129ee494cd966d09c98520b1286c1c564c8d83afb89f0db870d67bf0659d7 | 2026-08-10T00:00:00-03:00 |
| MER-N-002 | obsidian | research/linhagens/mer/MER-N-002.md | validada | legacy/labs/mertens_oscilacao_segunda_ordem/pesquisa/lab/notas/N-002-oscilacao-e-erro-de-contagem.md | 4eb3a5e2949ed6c299032db5688bc60b712741f631a09a3a3a9791509c6bb912 | 2026-08-10T00:00:00-03:00 |
| MER-P-001 | obsidian | research/linhagens/mer/MER-P-001.md | validada | legacy/labs/mertens_oscilacao_segunda_ordem/pesquisa/propostas/P-001-expoente-residuo-absoluto.md | 1eface13430b25edb9697b920ce99441b3eb91a266d51f0f88f3a5c7dc74a2b8 | 2026-08-10T00:00:00-03:00 |
| MER-P-002 | obsidian | research/linhagens/mer/MER-P-002.md | validada | legacy/labs/mertens_oscilacao_segunda_ordem/pesquisa/propostas/P-002-expoente-residuo-absoluto-revisada.md | 4c5856b93018b2e2d19664ca69dab5c9d4ce00c60e2a465670ab854fe5d01bb3 | 2026-08-10T00:00:00-03:00 |
| MER-P-003 | obsidian | research/linhagens/mer/MER-P-003.md | validada | legacy/labs/mertens_oscilacao_segunda_ordem/pesquisa/propostas/P-003-erro-de-contagem-carrega-a-oscilacao.md | 9b123c3c1537fdd76eb8a3597cdb8abbb2f4c3590f735b0a45c80e6e144ea81b | 2026-08-10T00:00:00-03:00 |
| MER-P-004 | obsidian | research/linhagens/mer/MER-P-004.md | validada | legacy/labs/mertens_oscilacao_segunda_ordem/pesquisa/propostas/P-004-erro-de-contagem-aninhado.md | 196f8c94b070f4748ba209ec9640070b2c040d5da47b552ea010635c14b90500 | 2026-08-10T00:00:00-03:00 |
| MER-VEREDITO-P-004-2026-07-26T01-12-03-054Z | obsidian | research/linhagens/mer/MER-veredito-p-004-2026-07-26t01-12-03-054z.md | validada | legacy/labs/mertens_oscilacao_segunda_ordem/pesquisa/vereditos/veredito-P-004-2026-07-26T01-12-03-054Z.md | 1db2b43f0688eab7bb3213a9549bca3cd6e042d3146704f24064cd160678f562 | 2026-08-10T00:00:00-03:00 |
| C-106 | obsidian | research/evidencias/brain/C-106/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T02:37:16.612Z |
| C-001 | obsidian | research/evidencias/brain/C-001/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T02:37:53.032Z |
| C-002 | obsidian | research/evidencias/brain/C-002/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T02:37:53.167Z |
| C-003 | obsidian | research/evidencias/brain/C-003/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T02:37:53.314Z |
| C-004 | obsidian | research/evidencias/brain/C-004/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T02:37:53.459Z |
| C-010 | obsidian | research/evidencias/brain/C-010/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T02:37:53.567Z |
| C-011 | obsidian | research/evidencias/brain/C-011/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T02:37:53.711Z |
| C-014 | obsidian | research/evidencias/brain/C-014/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T02:37:53.872Z |
| C-015 | obsidian | research/evidencias/brain/C-015/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T02:37:54.000Z |
| C-016 | obsidian | research/evidencias/brain/C-016/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T02:37:54.143Z |
| C-017 | obsidian | research/evidencias/brain/C-017/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T02:37:54.297Z |
| C-018 | obsidian | research/evidencias/brain/C-018/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T02:37:54.454Z |
| C-019 | obsidian | research/evidencias/brain/C-019/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T02:37:54.606Z |
| C-107 | obsidian | research/evidencias/brain/C-107/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T02:37:54.753Z |
| C-108 | obsidian | research/evidencias/brain/C-108/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T02:37:54.861Z |
| C-021 | obsidian | research/evidencias/brain/C-021/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T02:37:54.969Z |
| C-074 | obsidian | research/evidencias/brain/C-074/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T02:37:55.107Z |
| C-075 | obsidian | research/evidencias/brain/C-075/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T02:37:55.247Z |
| C-076 | obsidian | research/evidencias/brain/C-076/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T02:37:55.369Z |
| C-077 | obsidian | research/evidencias/brain/C-077/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T02:37:55.512Z |
| C-078 | obsidian | research/evidencias/brain/C-078/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T02:37:55.650Z |
| C-079 | obsidian | research/evidencias/brain/C-079/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T02:37:55.796Z |
| C-080 | obsidian | research/evidencias/brain/C-080/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T02:37:55.914Z |
| C-081 | obsidian | research/evidencias/brain/C-081/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T03:11:21.361Z |
| C-082 | obsidian | research/evidencias/brain/C-082/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T03:11:21.517Z |
| C-084 | obsidian | research/evidencias/brain/C-084/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T03:11:21.660Z |
| C-085 | obsidian | research/evidencias/brain/C-085/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T03:11:21.873Z |
| C-086 | obsidian | research/evidencias/brain/C-086/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T03:11:22.009Z |
| C-087 | obsidian | research/evidencias/brain/C-087/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T03:11:22.138Z |
| C-088 | obsidian | research/evidencias/brain/C-088/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T03:11:22.261Z |
| C-089 | obsidian | research/evidencias/brain/C-089/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T03:11:22.357Z |
| C-095 | obsidian | research/evidencias/brain/C-095/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T03:11:22.475Z |
| C-096 | obsidian | research/evidencias/brain/C-096/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T03:11:22.588Z |
| C-097 | obsidian | research/evidencias/brain/C-097/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T03:11:22.706Z |
| C-098 | obsidian | research/evidencias/brain/C-098/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T03:11:22.833Z |
| C-099 | obsidian | research/evidencias/brain/C-099/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T03:11:22.958Z |
| C-030 | obsidian | research/evidencias/brain/C-030/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T03:11:23.062Z |
| C-031 | obsidian | research/evidencias/brain/C-031/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T03:11:23.178Z |
| C-032 | obsidian | research/evidencias/brain/C-032/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T03:11:23.311Z |
| C-033 | obsidian | research/evidencias/brain/C-033/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T03:11:23.473Z |
| C-034 | obsidian | research/evidencias/brain/C-034/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T03:11:23.628Z |
| C-109 | obsidian | research/evidencias/brain/C-109/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T03:11:23.767Z |
| C-110 | obsidian | research/evidencias/brain/C-110/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T03:11:23.906Z |
| C-111 | obsidian | research/evidencias/brain/C-111/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T03:11:24.051Z |
| C-040 | obsidian | research/evidencias/brain/C-040/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T03:11:24.188Z |
| C-041 | obsidian | research/evidencias/brain/C-041/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T03:11:24.317Z |
| C-042 | obsidian | research/evidencias/brain/C-042/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T03:11:24.430Z |
| C-045 | obsidian | research/evidencias/brain/C-045/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T14:41:49.160Z |
| C-046 | obsidian | research/evidencias/brain/C-046/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T14:41:49.407Z |
| C-050 | obsidian | research/evidencias/brain/C-050/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T14:41:49.592Z |
| C-051 | obsidian | research/evidencias/brain/C-051/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T14:41:49.768Z |
| C-060 | obsidian | research/evidencias/brain/C-060/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T14:41:49.892Z |
| C-061 | obsidian | research/evidencias/brain/C-061/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T14:41:50.041Z |
| C-062 | obsidian | research/evidencias/brain/C-062/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T14:41:50.174Z |
| C-063 | obsidian | research/evidencias/brain/C-063/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T14:41:50.310Z |
| C-064 | obsidian | research/evidencias/brain/C-064/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T14:41:50.450Z |
| C-065 | obsidian | research/evidencias/brain/C-065/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T14:41:50.590Z |
| C-066 | obsidian | research/evidencias/brain/C-066/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T14:41:50.737Z |
| C-067 | obsidian | research/evidencias/brain/C-067/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T14:41:50.879Z |
| C-068 | obsidian | research/evidencias/brain/C-068/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T14:41:51.025Z |
| C-069 | obsidian | research/evidencias/brain/C-069/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T14:41:51.163Z |
| C-070 | obsidian | research/evidencias/brain/C-070/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T14:41:51.328Z |
| C-071 | obsidian | research/evidencias/brain/C-071/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T14:41:51.457Z |
| C-072 | obsidian | research/evidencias/brain/C-072/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T14:41:51.597Z |
| C-073 | obsidian | research/evidencias/brain/C-073/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T14:41:51.742Z |
| C-090 | obsidian | research/evidencias/brain/C-090/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T14:41:51.897Z |
| C-091 | obsidian | research/evidencias/brain/C-091/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T14:41:52.042Z |
| C-100 | obsidian | research/evidencias/brain/C-100/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T14:41:52.187Z |
| C-101 | obsidian | research/evidencias/brain/C-101/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T14:41:52.331Z |
| C-105 | obsidian | research/evidencias/brain/C-105/evidencia.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T14:41:52.476Z |
| R-01 | obsidian | research/evidencias/brain/R-01/retratacao.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T22:05:24.112Z |
| R-02 | obsidian | research/evidencias/brain/R-02/retratacao.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T22:05:24.241Z |
| R-03 | obsidian | research/evidencias/brain/R-03/retratacao.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T22:05:24.382Z |
| R-04 | obsidian | research/evidencias/brain/R-04/retratacao.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T22:05:24.544Z |
| R-05 | obsidian | research/evidencias/brain/R-05/retratacao.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T22:05:24.689Z |
| R-06 | obsidian | research/evidencias/brain/R-06/retratacao.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T22:05:24.818Z |
| R-07 | obsidian | research/evidencias/brain/R-07/retratacao.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T22:05:24.965Z |
| R-11 | obsidian | research/evidencias/brain/R-11/retratacao.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T22:05:25.115Z |
| R-08 | obsidian | research/evidencias/brain/R-08/retratacao.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T22:05:25.254Z |
| R-09 | obsidian | research/evidencias/brain/R-09/retratacao.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T22:05:25.386Z |
| R-10 | obsidian | research/evidencias/brain/R-10/retratacao.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T22:05:25.495Z |
| R-12 | obsidian | research/evidencias/brain/R-12/retratacao.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T22:05:25.648Z |
| R-13 | obsidian | research/evidencias/brain/R-13/retratacao.md | preparada | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | 2026-08-11T22:05:25.782Z |
| PSQ-C-021-ISOMORFISMO-CRIVO-CLIQUE | obsidian | research/linhagens/psq/PSQ-c-021-isomorfismo-crivo-clique.md | validada | legacy/brain/pesquisas/complexidade_np_bacias_crt/C-021_isomorfismo_crivo_clique.md | db298e8951ea1927490a696db362ae51ba6a8d3b576e8135952c1ad69f58d7cf | 2026-08-11T00:00:00-03:00 |
| PSQ-COMPLEXIDADE-NP-BACIAS-CRT-RESUMO | obsidian | research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md | validada | legacy/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md | fe498dd27f33be3caf4e1e4a2efd6d5576e0209423a290dfeef9bd894f20d789 | 2026-08-11T00:00:00-03:00 |
| PSQ-17-FATOS | obsidian | research/linhagens/psq/PSQ-17-fatos.md | validada | legacy/brain/pesquisas/ponte_mat_cs/17_fatos.md | 3cc43c39321e417d3d94fb01d348676ec84fcc81dfd5b57b8be636c481eca3c1 | 2026-08-11T00:00:00-03:00 |
| PSQ-PONTE-MAT-CS-README | obsidian | research/linhagens/psq/PSQ-ponte-mat-cs-readme.md | validada | legacy/brain/pesquisas/ponte_mat_cs/README.md | ef6376cadaa0bdd5dcb65dc4fcbef9b67cc2b8f08b2b07ec36bc54e9a9021dac | 2026-08-11T00:00:00-03:00 |
| PSQ-PONTE-MAT-CS-RESUMO | obsidian | research/linhagens/psq/PSQ-ponte-mat-cs-resumo.md | validada | legacy/brain/pesquisas/ponte_mat_cs/RESUMO.md | 4a2d10944d349863e4cb3f7dba7b59c83f7dd28660738123b6861b68c18c02a1 | 2026-08-11T00:00:00-03:00 |
| PSQ-PONTE-MAT-CS-CONEXAO-CRAMER-CRT | obsidian | research/linhagens/psq/PSQ-ponte-mat-cs-conexao-cramer-crt.md | validada | legacy/brain/pesquisas/ponte_mat_cs/conexao_cramer_crt.md | 8ebe4f4746f60f0f7f2a616a5da42230f9b20804c3f57675f5889b9db0db4282 | 2026-08-11T00:00:00-03:00 |
| PSQ-CONSERVACAO-JULIA-PRIMORIAL | obsidian | research/linhagens/psq/PSQ-conservacao-julia-primorial.md | validada | legacy/brain/pesquisas/ponte_mat_cs/conservacao_julia_primorial.md | 0b366d23767811606bd93edebda7ef88c8f6351cac22f8cef498bd0c77a0ffeb | 2026-08-11T00:00:00-03:00 |
| PSQ-JULIA-SQUAREFREE | obsidian | research/linhagens/psq/PSQ-julia-squarefree.md | validada | legacy/brain/pesquisas/ponte_mat_cs/julia_squarefree.md | 7c2813ea0ba367ec951e9c405b961e3d6343eaf803e1757018d2b1c23d952a74 | 2026-08-11T00:00:00-03:00 |
| PSQ-MEDIDA-ZERO | obsidian | research/linhagens/psq/PSQ-medida-zero.md | validada | legacy/brain/pesquisas/ponte_mat_cs/medida_zero.md | 2339e90cff6360780b73e1ede4e9e2a64fda90f2f757b8f450c9bd08818123f2 | 2026-08-11T00:00:00-03:00 |
| PSQ-ANALISE-GAP-CIRCULARIDADE-COMPLETA-2026-05-15 | obsidian | research/linhagens/psq/PSQ-analise-gap-circularidade-completa-2026-05-15.md | validada | legacy/brain/pesquisas/ponte_mat_cs/resultados/analise_gap_circularidade_completa_2026-05-15.md | 426a044999905f21ae9d65dc823383e82a7ea089984fcd3f01e057eefe6a6407 | 2026-08-11T00:00:00-03:00 |
| PSQ-DESCOBERTA-PISO-PI2-2026-05-15 | obsidian | research/linhagens/psq/PSQ-descoberta-piso-pi2-2026-05-15.md | validada | legacy/brain/pesquisas/ponte_mat_cs/resultados/descoberta_piso_pi2_2026-05-15.md | 358a5d28e6a7a3fe9906b171e837ab92b697e9e43fdf0474deadf3487df8bf99 | 2026-08-11T00:00:00-03:00 |
| PSQ-PROVA-CONSERVACAO-UNINORM | obsidian | research/linhagens/psq/PSQ-prova-conservacao-uninorm.md | validada | legacy/brain/pesquisas/ponte_mat_cs/resultados/prova_conservacao_uninorm.md | 11e0158e6c02123b6661b73fece82dec9af4465971604213505fdf9af89d149b | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-CRUZAMENTO | obsidian | research/linhagens/psq/PSQ-resultado-cruzamento.md | validada | legacy/brain/pesquisas/ponte_mat_cs/resultados/resultado_cruzamento.md | 05aa7b851b0d132917812a6bbb0d5b4acee4d1fc0a1ea187701d3f266c7b77a5 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-FASE1-DECOMPOSICAO | obsidian | research/linhagens/psq/PSQ-resultado-fase1-decomposicao.md | validada | legacy/brain/pesquisas/ponte_mat_cs/resultados/resultado_fase1_decomposicao.md | aae0cdd9d7978084d3a856b79e984f37b2a1a35ea16a4cf849ed07545d719d39 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-FASE3-BOUND | obsidian | research/linhagens/psq/PSQ-resultado-fase3-bound.md | validada | legacy/brain/pesquisas/ponte_mat_cs/resultados/resultado_fase3_bound.md | 658e275d34b8d40960a09bc722834921f43e85baafbf203f6dd946b7c5247417 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-FIT-ASSINTOTICO | obsidian | research/linhagens/psq/PSQ-resultado-fit-assintotico.md | validada | legacy/brain/pesquisas/ponte_mat_cs/resultados/resultado_fit_assintotico.md | 4ae2b5b07f96929ff1975a74b6590ba4c42e1d8dd422523442a49d8fc93ae0ee | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-FRENTE-C-EXPLICITA | obsidian | research/linhagens/psq/PSQ-resultado-frente-c-explicita.md | validada | legacy/brain/pesquisas/ponte_mat_cs/resultados/resultado_frente_c_explicita.md | 8c6a2c35479e1aaa15d9413c1e74f9e92e575d971c3f563fd7e3711dcabaa12d | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-PERSPECTIVAS-NOVAS | obsidian | research/linhagens/psq/PSQ-resultado-perspectivas-novas.md | validada | legacy/brain/pesquisas/ponte_mat_cs/resultados/resultado_perspectivas_novas.md | 42ecf404faaba074d48c1a5fb8388aa7df4f28beecfaf22d70cba9be097e7725 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-PNT-FITA | obsidian | research/linhagens/psq/PSQ-resultado-pnt-fita.md | validada | legacy/brain/pesquisas/ponte_mat_cs/resultados/resultado_pnt_fita.md | ef06339f5449b90ac1f1b02fdeaa24348e24db98286f649974c41a37dda28953 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-PONTE | obsidian | research/linhagens/psq/PSQ-resultado-ponte.md | validada | legacy/brain/pesquisas/ponte_mat_cs/resultados/resultado_ponte.md | 782853eed8cab5ee9f040d838d40c54f3f9a81b3ca2d5356d8ab4081795668f3 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-RODA-VS-CORRELACAO | obsidian | research/linhagens/psq/PSQ-resultado-roda-vs-correlacao.md | validada | legacy/brain/pesquisas/ponte_mat_cs/resultados/resultado_roda_vs_correlacao.md | 6030453fe9c69a2c3de0b419fb93b2b6d455e0f838865dea5fa212fc07a61f26 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-SONDA-RH | obsidian | research/linhagens/psq/PSQ-resultado-sonda-rh.md | validada | legacy/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh.md | ee0fbe5d9744f850748f2220230bd2c3cf908bc643336619e8b01d7c3008c3a6 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-SONDA-RH-1E11 | obsidian | research/linhagens/psq/PSQ-resultado-sonda-rh-1e11.md | validada | legacy/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_1e11.md | a5f638a553bc630713d738e244cbece40e6626b16fcd81444466066cec252a5c | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-SONDA-RH-1E18 | obsidian | research/linhagens/psq/PSQ-resultado-sonda-rh-1e18.md | validada | legacy/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_1e18.md | 4f6282fa24baa00cf7b1337f747b6f9457cb78dfcab09fc939b807049076d2d6 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-SONDA-RH-JANELA | obsidian | research/linhagens/psq/PSQ-resultado-sonda-rh-janela.md | validada | legacy/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_janela.md | 746576c1e5c903b69f48807260641a35d5456a909b448ab1e3afc6204f3364a7 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-SONDA-RH-STREAM | obsidian | research/linhagens/psq/PSQ-resultado-sonda-rh-stream.md | validada | legacy/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_stream.md | e952180cbc40eef61e7151d189db45d8422b702158474dc641e6a153fa7ea9f3 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-SONDA-RH-ULTRA | obsidian | research/linhagens/psq/PSQ-resultado-sonda-rh-ultra.md | validada | legacy/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_ultra.md | e0c3e7723d381056c2747b8fd4780e7381067cf456b9fbcd7ea3afa8583130eb | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-VALIDADOR-MASSIVO | obsidian | research/linhagens/psq/PSQ-resultado-validador-massivo.md | validada | legacy/brain/pesquisas/ponte_mat_cs/resultados/resultado_validador_massivo.md | 5d543f7d5b985e19ff83b01cce7a66ae80701c15719fe3f395d9c827b63eb3d8 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-VARIANCIA-CRT-GAP-2026-05-15 | obsidian | research/linhagens/psq/PSQ-resultado-variancia-crt-gap-2026-05-15.md | validada | legacy/brain/pesquisas/ponte_mat_cs/resultados/resultado_variancia_crt_gap_2026-05-15.md | 67d44812fce7f24696e8a003be16ee8e85fa17dcfb64f0921e936132cc11aca3 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-ZQ4-MERTENS | obsidian | research/linhagens/psq/PSQ-resultado-zq4-mertens.md | validada | legacy/brain/pesquisas/ponte_mat_cs/resultados/resultado_zq4_mertens.md | 7e73915006a8738b4c1a29d243633b341fdb75fc37d3927a5785a194728215ca | 2026-08-11T00:00:00-03:00 |
| PSQ-REVISAO-COMPLETA | obsidian | research/linhagens/psq/PSQ-revisao-completa.md | validada | legacy/brain/pesquisas/ponte_mat_cs/revisao_completa.md | bb822e0a540fce3283736cff7e21424b62407e3c50ca1378aefb7b4ebdf3f834 | 2026-08-11T00:00:00-03:00 |
| PSQ-ROADMAP-RH | obsidian | research/linhagens/psq/PSQ-roadmap-rh.md | validada | legacy/brain/pesquisas/ponte_mat_cs/roadmap_rh.md | 386b6655ab416f2c116cc7e9d7e25f263c84ca309001c8b64eded316768e8cd9 | 2026-08-11T00:00:00-03:00 |
| PSQ-FITA-BINARIA-OBJETO-FUNDAMENTAL-V1 | obsidian | research/linhagens/psq/PSQ-fita-binaria-objeto-fundamental-v1.md | validada | legacy/brain/pesquisas/ponte_mat_cs/teoria/fita_binaria_objeto_fundamental_v1.md | 6a6ad3184aab0acc3c70dd353c0c63a8247bf497f602233b657a56ecd81b01e2 | 2026-08-11T00:00:00-03:00 |
| PSQ-COMPILADO-DESCOBERTAS | obsidian | research/linhagens/psq/PSQ-compilado-descobertas.md | validada | legacy/brain/pesquisas/primos_curva_eliptica/COMPILADO_DESCOBERTAS.md | 642c80fedc9b7af5e436340db6019b832f4ba739f145d5263e0e7c689d3ac841 | 2026-08-11T00:00:00-03:00 |
| PSQ-CONSOLIDADO-FASE7-SCHOOF | obsidian | research/linhagens/psq/PSQ-consolidado-fase7-schoof.md | validada | legacy/brain/pesquisas/primos_curva_eliptica/CONSOLIDADO_FASE7_SCHOOF.md | 55ca0a202e68e01a4f39b4919e58fced50ce7677a7782caa13df881745060767 | 2026-08-11T00:00:00-03:00 |
| PSQ-PREPRINT-SCHOOF-M2 | obsidian | research/linhagens/psq/PSQ-preprint-schoof-m2.md | validada | legacy/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md | 1cb0139d06fa6aad65565262851fd03428db5a42f83925e00e4cd4b072a69bb6 | 2026-08-11T00:00:00-03:00 |
| PSQ-R3-MOTOR-CM-E-ZEROS-SECP256K1 | obsidian | research/linhagens/psq/PSQ-r3-motor-cm-e-zeros-secp256k1.md | validada | legacy/brain/pesquisas/primos_curva_eliptica/R3_MOTOR_CM_E_ZEROS_SECP256K1.md | 28bdb24b8435de08052dbe91b9da9da18589f2439653a67b536edb8ba2ba2a49 | 2026-08-11T00:00:00-03:00 |
| PSQ-R3-REVIEW | obsidian | research/linhagens/psq/PSQ-r3-review.md | validada | legacy/brain/pesquisas/primos_curva_eliptica/R3_REVIEW.md | 47ccf9ec23eb8a44a5a645fcd065a711d44ef910cc74028c1306a754dcbb48e6 | 2026-08-11T00:00:00-03:00 |
| PSQ-R3-ZEROS-LE-12528A1 | obsidian | research/linhagens/psq/PSQ-r3-zeros-le-12528a1.md | validada | legacy/brain/pesquisas/primos_curva_eliptica/R3_ZEROS_LE_12528a1.md | fe29a7802258657a77ac93662557b84a3096d041e646c4bb4e9fa0b917e62d35 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADOS | obsidian | research/linhagens/psq/PSQ-resultados.md | validada | legacy/brain/pesquisas/primos_curva_eliptica/RESULTADOS.md | faeb7f914b21deb82d0286245ff5ca43770c58d4e1761660a2c447b7a0665a4a | 2026-08-11T00:00:00-03:00 |
| PSQ-PRIMOS-CURVA-ELIPTICA-RESUMO | obsidian | research/linhagens/psq/PSQ-primos-curva-eliptica-resumo.md | validada | legacy/brain/pesquisas/primos_curva_eliptica/RESUMO.md | 6fef54fa1efe7ceb9daa8eb19f396152a72f2ba6819d166b3d76308fc3a4fa88 | 2026-08-11T00:00:00-03:00 |
| PSQ-SINTESE-E-PROXIMOS-PASSOS | obsidian | research/linhagens/psq/PSQ-sintese-e-proximos-passos.md | validada | legacy/brain/pesquisas/primos_curva_eliptica/SINTESE_E_PROXIMOS_PASSOS.md | 84c2fd9e2e2cd0a40cd9969a63ae3ca06b84d446d1b728f1ec3609e39a0efc36 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADOS-M2-EC-2026-05-14 | obsidian | research/linhagens/psq/PSQ-resultados-m2-ec-2026-05-14.md | validada | legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md | 3bcd27e773f61a61513d76a78b0ad639e151c5a6ae16daa219c0739edc8fd9c8 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADOS-M2-EC-2026-05-16 | obsidian | research/linhagens/psq/PSQ-resultados-m2-ec-2026-05-16.md | validada | legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md | 26ed0e49ac92aa1729288bbd3170e08abdc93c188f5ec87a511ca18715a4d2ae | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADOS-M2-EC-LOGDETREND-2026-05-17 | obsidian | research/linhagens/psq/PSQ-resultados-m2-ec-logdetrend-2026-05-17.md | validada | legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_2026-05-17.md | d0eaecbc0d3ef217b76c504c9edc4b7449298f9b0f2440013981a95a9eb2e3d3 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADOS-M2-EC-LOGDETREND-V2-2026-05-17 | obsidian | research/linhagens/psq/PSQ-resultados-m2-ec-logdetrend-v2-2026-05-17.md | validada | legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_v2_2026-05-17.md | a05e0051a470d48a2ed6c5e44b0b6802a0500fad8fe10caa23a03d6fe16eda1a | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADOS-NP-CM-TRANSITION-2026-05-15 | obsidian | research/linhagens/psq/PSQ-resultados-np-cm-transition-2026-05-15.md | validada | legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md | 39a031f72f649c7a8d992218ab21f67f3b10d08b077c78e4b2bb58a78f553390 | 2026-08-11T00:00:00-03:00 |
| PSQ-ZEROS-LE-HIPOTESE | obsidian | research/linhagens/psq/PSQ-zeros-le-hipotese.md | validada | legacy/brain/pesquisas/primos_curva_eliptica/zeros_LE_hipotese.md | 3cc961fec1f8b28d1fa5a10b15bbdce0fa2c7ff5b715f30b5bf30beee4cfed0d | 2026-08-11T00:00:00-03:00 |
| PSQ-18-COBERTURA-MODULAR | obsidian | research/linhagens/psq/PSQ-18-cobertura-modular.md | validada | legacy/brain/pesquisas/primos_gaps/18_cobertura_modular.md | 80ee209d50a9df540e050a7b7db25ce1cd109ca07521571a2d19a9c75d5bc6fb | 2026-08-11T00:00:00-03:00 |
| PSQ-BACIAS-COMPOSTAS-INDUZIDAS-POR-CRT | obsidian | research/linhagens/psq/PSQ-bacias-compostas-induzidas-por-crt.md | validada | legacy/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md | 23e2fc7e02fe2197d5d0a0109b5dbdb03339aa484dee23129947206b666b2336 | 2026-08-11T00:00:00-03:00 |
| PSQ-PRIMOS-GAPS-RESUMO | obsidian | research/linhagens/psq/PSQ-primos-gaps-resumo.md | validada | legacy/brain/pesquisas/primos_gaps/RESUMO.md | 587bb66fe93ba780fc6ebce3ac48f44487867f49763a99bd43c983136a1bf53e | 2026-08-11T00:00:00-03:00 |
| PSQ-PRIMOS-GAPS-CONEXAO-CRAMER-CRT | obsidian | research/linhagens/psq/PSQ-primos-gaps-conexao-cramer-crt.md | validada | legacy/brain/pesquisas/primos_gaps/conexao_cramer_crt.md | bf77b9593619e4d02683a5f8087c19b088bd7c5ec867b668b008cbc916d48afd | 2026-08-11T00:00:00-03:00 |
| PSQ-LOG-PESQUISA | obsidian | research/linhagens/psq/PSQ-log-pesquisa.md | validada | legacy/brain/pesquisas/teoria_rh/LOG_PESQUISA.md | f762d212eb0ad8cb1f6f069b15504d364b52a4736e28f530af2ffee48fc30e37 | 2026-08-11T00:00:00-03:00 |
| PSQ-TEORIA-RH-RESUMO | obsidian | research/linhagens/psq/PSQ-teoria-rh-resumo.md | validada | legacy/brain/pesquisas/teoria_rh/RESUMO.md | 4254576d7225857d0f4533ef8e403c8680cf88cf91632bfd76dc89a842cbb7f5 | 2026-08-11T00:00:00-03:00 |
| PSQ-APLICACOES-ELEVACAO-FRACCIONAL | obsidian | research/linhagens/psq/PSQ-aplicacoes-elevacao-fraccional.md | validada | legacy/brain/pesquisas/teoria_rh/aplicacoes_elevacao_fraccional.md | 7bb15f1ea6b18d5c57bfa64db36e84fd7ebf29e0cc22194a0a05ca452a35d498 | 2026-08-11T00:00:00-03:00 |
| PSQ-ARTIGO-FINAL-PRIMORIAL-DILATION | obsidian | research/linhagens/psq/PSQ-artigo-final-primorial-dilation.md | validada | legacy/brain/pesquisas/teoria_rh/artigo_final_primorial_dilation.md | c56f85112d0464ff9459ad18da35da5118e254485bbc476cae33a44b0bc7bbc9 | 2026-08-11T00:00:00-03:00 |
| PSQ-COMPILADO-RESULTADOS-TEORIA-RH-2026-05-15 | obsidian | research/linhagens/psq/PSQ-compilado-resultados-teoria-rh-2026-05-15.md | validada | legacy/brain/pesquisas/teoria_rh/compilado_resultados_teoria_rh_2026-05-15.md | c13bf897bd0dacb0c77fc7b7ba13489cc64cdb9bbb50554a39263ce46ed2f5ca | 2026-08-11T00:00:00-03:00 |
| PSQ-CONEXAO-ZETA2-ELEVACAO | obsidian | research/linhagens/psq/PSQ-conexao-zeta2-elevacao.md | validada | legacy/brain/pesquisas/teoria_rh/conexao_zeta2_elevacao.md | 1c6133afd363e55ba8bc2f92cb9d932e1ae11832cca938a46353f3f4745a91a9 | 2026-08-11T00:00:00-03:00 |
| PSQ-ELEVACAO-FRACCIONAL-SELBERG | obsidian | research/linhagens/psq/PSQ-elevacao-fraccional-selberg.md | validada | legacy/brain/pesquisas/teoria_rh/elevacao_fraccional_selberg.md | f6f67def82fd64475ab00222fe6972096b6442b19bdd6418cff9aa8edbc83e35 | 2026-08-11T00:00:00-03:00 |
| PSQ-PROVA-CK-OK | obsidian | research/linhagens/psq/PSQ-prova-ck-ok.md | validada | legacy/brain/pesquisas/teoria_rh/prova_Ck_Ok.md | d483311883ff8517e5be98e1f53c81362b6fdb208e82263e5f26568cf3df6bff | 2026-08-11T00:00:00-03:00 |
| PSQ-RH-C-K-SERIE | obsidian | research/linhagens/psq/PSQ-rh-c-k-serie.md | validada | legacy/brain/pesquisas/teoria_rh/rh_C_k_serie.md | e0b649aca83dd8d091864584680bd31e310d63dfef9509eac8e9ce10f97254cf | 2026-08-11T00:00:00-03:00 |
| PSQ-RH-CONSTANTE-DEBRUIJN-NEWMAN | obsidian | research/linhagens/psq/PSQ-rh-constante-debruijn-newman.md | validada | legacy/brain/pesquisas/teoria_rh/rh_constante_debruijn_newman.md | 0054ac8bb0198b50c76d306732f6304ab1e0b65a427b4f1265012e3582fd71be | 2026-08-11T00:00:00-03:00 |
| PSQ-RH-ELEVACAO-FRACCIONAL-FASES | obsidian | research/linhagens/psq/PSQ-rh-elevacao-fraccional-fases.md | validada | legacy/brain/pesquisas/teoria_rh/rh_elevacao_fraccional_fases.md | 40584140b5c3327e3f1f0ab3c87b6de192888407ada8f3989d787cbbb458b506 | 2026-08-11T00:00:00-03:00 |
| PSQ-RH-LARGE-SIEVE-TENSORIAL | obsidian | research/linhagens/psq/PSQ-rh-large-sieve-tensorial.md | validada | legacy/brain/pesquisas/teoria_rh/rh_large_sieve_tensorial.md | 7f70c7c58c4410e179196c93a05639a9ea8c66ae2063b3c9e744e4b6a0f35f87 | 2026-08-11T00:00:00-03:00 |
| PSQ-RH-PONTO-CRITICO-FORMAL | obsidian | research/linhagens/psq/PSQ-rh-ponto-critico-formal.md | validada | legacy/brain/pesquisas/teoria_rh/rh_ponto_critico_formal.md | 1e2162414dbab540d1fd980880699afeb9d972ea1ff52b193a902e612ce3ec5f | 2026-08-11T00:00:00-03:00 |
| PSQ-RH-QUANTUM-PRIMORIAL-CIRCUIT | obsidian | research/linhagens/psq/PSQ-rh-quantum-primorial-circuit.md | validada | legacy/brain/pesquisas/teoria_rh/rh_quantum_primorial_circuit.md | a2f6137033455adcff0be3fbb76979e3fcd09df97f4790e895ed332c0084c492 | 2026-08-11T00:00:00-03:00 |
| PSQ-RH-TERMOMETRO-ESPECTRAL | obsidian | research/linhagens/psq/PSQ-rh-termometro-espectral.md | validada | legacy/brain/pesquisas/teoria_rh/rh_termometro_espectral.md | 09fc51ac24d54c458622c67b5379a637d38fa45a3d43f90462575ffa428ee823 | 2026-08-11T00:00:00-03:00 |
| PSQ-RH-TRACE-SELBERG-OPERADOR | obsidian | research/linhagens/psq/PSQ-rh-trace-selberg-operador.md | validada | legacy/brain/pesquisas/teoria_rh/rh_trace_selberg_operador.md | cba590684803091a3f9b3a333b136481a715d5ad478f6fe7c29aa030fb3daf75 | 2026-08-11T00:00:00-03:00 |
| PSQ-RH-VALORES-SUPERIORES-ZETA | obsidian | research/linhagens/psq/PSQ-rh-valores-superiores-zeta.md | validada | legacy/brain/pesquisas/teoria_rh/rh_valores_superiores_zeta.md | 3925b20f788ab29e5bff975fc3e28b5a97868f8fd9eb40d4e803f081d5593aa4 | 2026-08-11T00:00:00-03:00 |
| PSQ-SPRINT1-RESULTADOS-VERIFICACAO | obsidian | research/linhagens/psq/PSQ-sprint1-resultados-verificacao.md | validada | legacy/brain/pesquisas/teoria_rh/sprint1_resultados_verificacao.md | 657f54fde6dc91e7a6e4391b8999accf5add239e44bf191d4b001d8e921d8585 | 2026-08-11T00:00:00-03:00 |
| PSQ-TEORIA-FORTE-ELEVACAO-FRACCIONAL | obsidian | research/linhagens/psq/PSQ-teoria-forte-elevacao-fraccional.md | validada | legacy/brain/pesquisas/teoria_rh/teoria_forte_elevacao_fraccional.md | f8ce18a66b3ca10c20d9b6cf4eae98e3904a77ecec9626e20b46e739999c59d5 | 2026-08-11T00:00:00-03:00 |
| PSQ-UNIFORMIDADE-ELLIOTT-HALBERSTAM | obsidian | research/linhagens/psq/PSQ-uniformidade-elliott-halberstam.md | validada | legacy/brain/pesquisas/teoria_rh/uniformidade_elliott_halberstam.md | 7a987a0eb5429886a7072563f822a0a2b4f29ba0ccc7213ead75fd0be680276e | 2026-08-11T00:00:00-03:00 |
| PSQ-UNIFORMIDADE-TENSORIAL-VAUGHAN-README | obsidian | research/linhagens/psq/PSQ-uniformidade-tensorial-vaughan-readme.md | validada | legacy/brain/pesquisas/uniformidade_tensorial_vaughan/README.md | a5eafb0f1509a3b22996a81b9d36c3c4fd1620be7c6e5083250ff5d4247dd3a6 | 2026-08-11T00:00:00-03:00 |
| PSQ-UNIFORMIDADE-TENSORIAL-VAUGHAN-RESUMO | obsidian | research/linhagens/psq/PSQ-uniformidade-tensorial-vaughan-resumo.md | validada | legacy/brain/pesquisas/uniformidade_tensorial_vaughan/RESUMO.md | a8ddd85e8a7f0a1a279a23fb5f7f95f15c2336f2ee4000d99aa3f33666f06dcb | 2026-08-11T00:00:00-03:00 |
| PSQ-PROVA-QUARTO-MOMENTO-2026-05-14 | obsidian | research/linhagens/psq/PSQ-prova-quarto-momento-2026-05-14.md | validada | legacy/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/prova_quarto_momento_2026-05-14.md | 1810d46bed122b53fb5d481234eba3989aa1d8800eeb51f2410a1d2dd181ca15 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-4-CAMINHOS-PROVA-CK | obsidian | research/linhagens/psq/PSQ-resultado-4-caminhos-prova-ck.md | validada | legacy/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_4_caminhos_prova_Ck.md | 4f7a5f6c59936ddb9d96ad2b93796ec6392da1ffbd9e239d155f9c62e4207d19 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-CLT-GAUSSIANIDADE | obsidian | research/linhagens/psq/PSQ-resultado-clt-gaussianidade.md | validada | legacy/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_CLT_gaussianidade.md | 93ca24a73059840c6917f8ed39c6e94740b8c46fb4124ad84ece42b885258824 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-CAMINHO-HIBRIDO | obsidian | research/linhagens/psq/PSQ-resultado-caminho-hibrido.md | validada | legacy/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_caminho_hibrido.md | 583fd9c169a130fe3de200cb37c2ba745a160623c4a02bad474dca18548f800f | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-CANCELAMENTO-FULL-DFT | obsidian | research/linhagens/psq/PSQ-resultado-cancelamento-full-dft.md | validada | legacy/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_cancelamento_full_dft.md | 0654439eaf15fc610ccdeb377786091730fbc0b00a556e3926eda7fbd0d60b2a | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-CK-K11-ESTABILIDADE | obsidian | research/linhagens/psq/PSQ-resultado-ck-k11-estabilidade.md | validada | legacy/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_ck_k11_estabilidade.md | 3ae0f925b268a3fe93f260419198b1ec78c91666157fdf91126c6eb658180590 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-CONEXAO-TEORIA | obsidian | research/linhagens/psq/PSQ-resultado-conexao-teoria.md | validada | legacy/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_conexao_teoria.md | f357ee20c5e4ef92ecabf01db9b982c328f188fe0d10c6b7d3b769e588b2658c | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-DISTRIBUICAO-EXPONENCIAL | obsidian | research/linhagens/psq/PSQ-resultado-distribuicao-exponencial.md | validada | legacy/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_distribuicao_exponencial.md | e8a370654b9bfd0680914a65035998fe9b37d6bb77704f0a0e63df77169515e3 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-INTERFERENCIA-DESTRUTIVA | obsidian | research/linhagens/psq/PSQ-resultado-interferencia-destrutiva.md | validada | legacy/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_interferencia_destrutiva.md | 1aa991db173b6cae1d6ec7e2a054d8c28ed8a752c477f9e675d92151a9504ef8 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-LARGE-SIEVE-GRANVILLE | obsidian | research/linhagens/psq/PSQ-resultado-large-sieve-granville.md | validada | legacy/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_large_sieve_granville.md | 58b6944b3e2c543b0855587f9312685db8ba971d1cb0097348a799952d239099 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-PROVA-RHO-NEGATIVO | obsidian | research/linhagens/psq/PSQ-resultado-prova-rho-negativo.md | validada | legacy/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_prova_rho_negativo.md | a24398c441f8e8faa4b482345659b3a6df7fad276fb828101b5ae9c1af389b64 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-QUARTO-MOMENTO-CLT | obsidian | research/linhagens/psq/PSQ-resultado-quarto-momento-clt.md | validada | legacy/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_quarto_momento_CLT.md | fffd6ff921420ceb4b426764951e1459f46578afdc1fef0f1b28e42d1784db17 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-SOMAS-CARACTERES-CK | obsidian | research/linhagens/psq/PSQ-resultado-somas-caracteres-ck.md | validada | legacy/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_somas_caracteres_ck.md | 326079aa41853806a366173af669594cd037224bf3c2ae0aa0cdebdedcd63cdf | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-VAUGHAN-DECOMP | obsidian | research/linhagens/psq/PSQ-resultado-vaughan-decomp.md | validada | legacy/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_vaughan_decomp.md | 5b2273aba1fd8c4a67930295c938fcf79dd1b3746244f4e9b2e1d0e9b0cc899c | 2026-08-11T00:00:00-03:00 |
| PSQ-PROVA-RHO-NEGATIVO | obsidian | research/linhagens/psq/PSQ-prova-rho-negativo.md | validada | legacy/brain/pesquisas/uniformidade_tensorial_vaughan/teoria/prova_rho_negativo.md | e1f572d86d64817219b46863f688c84cace6d1d94905609af04fffb89fd87472 | 2026-08-11T00:00:00-03:00 |
| PSQ-TEOREMA-CANCELAMENTO-CRUZADO | obsidian | research/linhagens/psq/PSQ-teorema-cancelamento-cruzado.md | validada | legacy/brain/pesquisas/uniformidade_tensorial_vaughan/teoria/teorema_cancelamento_cruzado.md | f3622c8203ce9935593ff2c68ab5a3b0ef3c1f0a40cf1f6a6f77bbf994929c09 | 2026-08-11T00:00:00-03:00 |
| SHD-ORGANIZACAO-TEORIAS-V2 | obsidian | research/linhagens/shd/SHD-organizacao-teorias-v2.md | validada | legacy/brain/shared/teorias/organizacao_teorias_v2.md | ecbe84677406e64b4d5d59c2648aa484eab16b24a422b108f4050cd2f9c34c34 | 2026-08-11T00:00:00-03:00 |
| SHD-RESUMO | obsidian | research/linhagens/shd/SHD-resumo.md | validada | legacy/brain/shared/teorias/RESUMO.md | ea6afe1273c7e44dc98b5dd47ed2b31c0863239549794d90a80956a08812e02a | 2026-08-11T00:00:00-03:00 |
| SHD-CONTRIBUICOES-ORIGINAIS-V1 | obsidian | research/linhagens/shd/SHD-contribuicoes-originais-v1.md | validada | legacy/brain/shared/teorias/contribuicoes_originais_v1.md | fefd8dadbd8ac7ced3a32ada2dbad07cb392ce8606b57418dd9d9cae6255c0ab | 2026-08-11T00:00:00-03:00 |
| SHD-COMPILACAO-TODOS-ACHADOS | obsidian | research/linhagens/shd/SHD-compilacao-todos-achados.md | validada | legacy/brain/shared/teorias/compilacao_todos_achados.md | ae138d760e089090180d6b6ae54042b1556ed6f5f06569511065c2e2245720f1 | 2026-08-11T00:00:00-03:00 |
| SHD-ALGORITMO-GERACAO-LINEAR-PRIMOS | obsidian | research/linhagens/shd/SHD-algoritmo-geracao-linear-primos.md | validada | legacy/brain/shared/teorias/algoritmo_geracao_linear_primos.md | 40e3e43188ca6d98c129f4ec97b40a3722195d30c73c36c8167e3b377d1d9503 | 2026-08-11T00:00:00-03:00 |
| SHD-ALGORITMO-SEM-DIVISAO | obsidian | research/linhagens/shd/SHD-algoritmo-sem-divisao.md | validada | legacy/brain/shared/teorias/algoritmo_sem_divisao.md | 5c794a6a88ef326457388c17cbb15883b3cca73db57ada4d2733c319d7009029 | 2026-08-11T00:00:00-03:00 |
| SHD-ARVORE-GENEALOGICA-11 | obsidian | research/linhagens/shd/SHD-arvore-genealogica-11.md | validada | legacy/brain/shared/teorias/arvore_genealogica_11.md | 18f0904501ded07c8a2e3231d3649297d6fe169a3c57880d3885fe8f61cac029 | 2026-08-11T00:00:00-03:00 |
| SHD-BINOMIO-PRIMORIAL | obsidian | research/linhagens/shd/SHD-binomio-primorial.md | validada | legacy/brain/shared/teorias/binomio_primorial.md | 01ddf55b838d9068686b0da6b9b2199fce90e3bd8965c8178a847490e30df9a5 | 2026-08-11T00:00:00-03:00 |
| SHD-DOMINIOS-PRIMORIAIS-V2 | obsidian | research/linhagens/shd/SHD-dominios-primoriais-v2.md | validada | legacy/brain/shared/teorias/dominios_primoriais_v2.md | 5fa7c076068f29a81667a35efba11144edeb14dd8739a7b828729769c3e9d10e | 2026-08-11T00:00:00-03:00 |
| SHD-DNA-PRIMORIAL-TABELA4-V2 | obsidian | research/linhagens/shd/SHD-dna-primorial-tabela4-v2.md | validada | legacy/brain/shared/teorias/dna_primorial_tabela4_v2.md | c5bde4a0ab60a6229d92229740beb4e089209fb228f28aac77cae7b049236931 | 2026-08-11T00:00:00-03:00 |
| SHD-SERIE-GEOMETRICA-PRIMORIAL-V3 | obsidian | research/linhagens/shd/SHD-serie-geometrica-primorial-v3.md | validada | legacy/brain/shared/teorias/serie_geometrica_primorial_v3.md | 1778b94a2c91630f4e776b2c5f6d12f63099af0737bb9242f7af4ad5a9bceaf5 | 2026-08-11T00:00:00-03:00 |
| SHD-FITA-BINARIA-OBJETO-FUNDAMENTAL-V1 | obsidian | research/linhagens/shd/SHD-fita-binaria-objeto-fundamental-v1.md | validada | legacy/brain/shared/teorias/fita_binaria_objeto_fundamental_v1.md | 6a6ad3184aab0acc3c70dd353c0c63a8247bf497f602233b657a56ecd81b01e2 | 2026-08-11T00:00:00-03:00 |
| SHD-DUALIDADE-INTEIROS-PRIMOS | obsidian | research/linhagens/shd/SHD-dualidade-inteiros-primos.md | validada | legacy/brain/shared/teorias/dualidade_inteiros_primos.md | 714ade3537e17f9b44f0301e0b1fa1d66acdeb7db45e98c032e9c9ed6c1cbfbe | 2026-08-11T00:00:00-03:00 |
| SHD-DUAS-FORCAS-PADRAO-N | obsidian | research/linhagens/shd/SHD-duas-forcas-padrao-n.md | validada | legacy/brain/shared/teorias/duas_forcas_padrao_N.md | 9c68134c125b3ed2cbcc9292e14dee284fd23a0600a86002475b28ebdb462da5 | 2026-08-11T00:00:00-03:00 |
| SHD-EXTRAPOLACOES-RESULTADOS | obsidian | research/linhagens/shd/SHD-extrapolacoes-resultados.md | validada | legacy/brain/shared/teorias/extrapolacoes_resultados.md | 69f8259501e0f95f6b0fa48a96fc348d3856fde88ff3631450efa70e1e788de5 | 2026-08-11T00:00:00-03:00 |
| SHD-FATORACAO-SISTEMA-BOOLEANO-GF2 | obsidian | research/linhagens/shd/SHD-fatoracao-sistema-booleano-gf2.md | validada | legacy/brain/shared/teorias/fatoracao_sistema_booleano_gf2.md | 0b6a725f95a1e0e26ca4ee0082db570172c2514760abcda4ccbf2d1c15e62688 | 2026-08-11T00:00:00-03:00 |
| SHD-FORMULA-CONEXAO-PRIMOS | obsidian | research/linhagens/shd/SHD-formula-conexao-primos.md | validada | legacy/brain/shared/teorias/formula_conexao_primos.md | b0aaeea76141d2a96add08fc45602d8d41477e5316191cfdf6a7df60931a6c8c | 2026-08-11T00:00:00-03:00 |
| SHD-FORMULA-PARA-PRIMOS | obsidian | research/linhagens/shd/SHD-formula-para-primos.md | validada | legacy/brain/shared/teorias/formula_para_primos.md | 4f0dd513187421f39fcde6524dc0eb2d3c79e22bc0bff69adbe9c682caf5cdd6 | 2026-08-11T00:00:00-03:00 |
| SHD-FORMULAS-BASES-PRIMORIAIS | obsidian | research/linhagens/shd/SHD-formulas-bases-primoriais.md | validada | legacy/brain/shared/teorias/formulas_bases_primoriais.md | 64f4cf3342ee512cebc8d774cbe7e572105a11f2fe3dd7f188c6bec3a4fa9c82 | 2026-08-11T00:00:00-03:00 |
| SHD-IMPLICACOES-TEORIA-PRIMOS | obsidian | research/linhagens/shd/SHD-implicacoes-teoria-primos.md | validada | legacy/brain/shared/teorias/implicacoes_teoria_primos.md | 91b166ce846fb0b60c9cb674698122f34ff0113b164aa0831d557eb02098c9dc | 2026-08-11T00:00:00-03:00 |
| SHD-LEGENDRE-ANOMALY | obsidian | research/linhagens/shd/SHD-legendre-anomaly.md | validada | legacy/brain/shared/teorias/legendre_anomaly.md | e91877bc3312243c326323730b5eb0441bb7ae901f6c1a7efc8be0cd1a7bcc57 | 2026-08-11T00:00:00-03:00 |
| SHD-LICOES-GNFS-MATRIOSKA | obsidian | research/linhagens/shd/SHD-licoes-gnfs-matrioska.md | validada | legacy/brain/shared/teorias/licoes_gnfs_matrioska.md | a2744bad540264904d09240a313f50701bd05f0f47209e92a48793c93e0ddac5 | 2026-08-11T00:00:00-03:00 |
| SHD-PREDICAO-SPF-CRT | obsidian | research/linhagens/shd/SHD-predicao-spf-crt.md | validada | legacy/brain/shared/teorias/predicao_spf_crt.md | f377f5b05288850ed808c18a3cdf827d43598990f91c204781bf2730834f0ae7 | 2026-08-11T00:00:00-03:00 |
| SHD-QUADRADOS-PRIMORIAL | obsidian | research/linhagens/shd/SHD-quadrados-primorial.md | validada | legacy/brain/shared/teorias/quadrados_primorial.md | a8b9bd657359df02fa68966306285ab4e12c6c0700bf036bd34c492613b2c398 | 2026-08-11T00:00:00-03:00 |
| SHD-SISTEMA-COORDENADAS-PRIMORIAL | obsidian | research/linhagens/shd/SHD-sistema-coordenadas-primorial.md | validada | legacy/brain/shared/teorias/sistema_coordenadas_primorial.md | c3223bf3dbac32f212ab717fff77ee7e6347fd8a09713335bac7e6cd1a8f8723 | 2026-08-11T00:00:00-03:00 |
| SHD-SPOKE-BIT-ORIGINAL | obsidian | research/linhagens/shd/SHD-spoke-bit-original.md | validada | legacy/brain/shared/teorias/spoke_bit_original.md | b299a03fc8d9655b03879f33c9ccadc33effeced2e441496f1d15a978c9084b3 | 2026-08-11T00:00:00-03:00 |
| SHD-VALIDACAO-PRIMORIAL-FOURIER | obsidian | research/linhagens/shd/SHD-validacao-primorial-fourier.md | validada | legacy/brain/shared/teorias/validacao_primorial_fourier.md | 21b520e5383ffaca5de14f4218be0c96d475f24da7256f0133bbbb011c99bc40 | 2026-08-11T00:00:00-03:00 |
| SHD-VERIFICACOES-ZETA-COMPLETAS | obsidian | research/linhagens/shd/SHD-verificacoes-zeta-completas.md | validada | legacy/brain/shared/teorias/verificacoes_zeta_completas.md | 64f25e8d01e094c3fc29f38d11a2c6a72441635a272ba1028e42a9c8a23d8026 | 2026-08-11T00:00:00-03:00 |
| SHD-BASE-DE-TUDO-HARMONICA-PRIMOS | obsidian | research/linhagens/shd/SHD-base-de-tudo-harmonica-primos.md | validada | legacy/brain/shared/teorias/legado/fundamentos/base_de_tudo_harmonica_primos.md | bfd97496a219c9b69ebc0dafc9c2fe5820682bff9d6e301f2e1f02a8869abbcf | 2026-08-11T00:00:00-03:00 |
| SHD-ODOMETRO-SEGMENTADO | obsidian | research/linhagens/shd/SHD-odometro-segmentado.md | validada | legacy/brain/shared/algoritmos/odometro_segmentado.md | 78a3e13b43078436074955716d88b6a57285d6777ce661b682257f460eaccf6e | 2026-08-11T00:00:00-03:00 |
| SHD-DIAGNOSTICO-CASCATA | obsidian | research/linhagens/shd/SHD-diagnostico-cascata.md | validada | legacy/brain/shared/algoritmos/em_validacao_2/diagnostico_cascata.md | c80e583ccd28e63d56b73e7f5d2c75a8d5a2ae3387ae7752dfbc71ccf6402681 | 2026-08-11T00:00:00-03:00 |
| SHD-AVALANCHE-ANALITICA-EXPLICACAO | obsidian | research/linhagens/shd/SHD-avalanche-analitica-explicacao.md | validada | legacy/brain/shared/algoritmos/em_validacao_3/avalanche_analitica_explicacao.md | f5efefb2715fce512e86559346eb4f4d065398b27488ff56872b181e1d41b198 | 2026-08-11T00:00:00-03:00 |
| SHD-A004080-NUMEROS-HARMONICOS | obsidian | research/linhagens/shd/SHD-a004080-numeros-harmonicos.md | validada | legacy/brain/shared/referencias/A004080_numeros_harmonicos.md | 32f745e0460ed50e75ed6d858bc892ad64375d34307f4cd39c6df102666b1192 | 2026-08-11T00:00:00-03:00 |
| SHD-FATORACAO-HIBRIDA-CRT-VS-SIEVE | obsidian | research/linhagens/shd/SHD-fatoracao-hibrida-crt-vs-sieve.md | validada | legacy/brain/shared/referencias/fatoracao_hibrida_crt_vs_sieve.md | 5d3fef5711b748d4451613fcda0149bcc0ffc13f9ca0c587a9d3f12b4c41ae7a | 2026-08-11T00:00:00-03:00 |
| SHD-REFERENCIAS | obsidian | research/linhagens/shd/SHD-referencias.md | validada | legacy/brain/shared/referencias/referencias.md | 64ed2a4fb093c442a59825aa4f0d48b8d281f749e84ae1ec336a7ebb30691e53 | 2026-08-11T00:00:00-03:00 |
| PRP-PROPOSTAS-P-016-RETRATACAO-C7-GATE-TAUTOLOGIA-PROPOSTA | obsidian | research/linhagens/prp/PRP-propostas-p-016-retratacao-c7-gate-tautologia-proposta.md | validada | legacy/brain/propostas/P-016_retratacao_c7_gate_tautologia/PROPOSTA.md | eabcb3612234aea549c3ab8f9220557b55fab31d59344d2c9fdde706189f32b9 | 2026-08-11T00:00:00-03:00 |
| PRP-PROPOSTAS-P-017-RETRATACAO-PREPRINT-COORDENADAS-PRIMORIAIS-PROPOSTA | obsidian | research/linhagens/prp/PRP-propostas-p-017-retratacao-preprint-coordenadas-primoriais-proposta.md | validada | legacy/brain/propostas/P-017_retratacao_preprint_coordenadas_primoriais/PROPOSTA.md | 5a55516495610475b64d01d4ad5257d167111c508feec13ad9ce8fb6c6b647f0 | 2026-08-11T00:00:00-03:00 |
| PRP-PROPOSTAS-P-018-HIGIENE-RETROATIVA-R05-R06-PROPOSTA | obsidian | research/linhagens/prp/PRP-propostas-p-018-higiene-retroativa-r05-r06-proposta.md | validada | legacy/brain/propostas/P-018_higiene_retroativa_R05_R06/PROPOSTA.md | a81b626ebeddec471fad0bc812d9f08b089f384d56affee66544e304906dcae7 | 2026-08-11T00:00:00-03:00 |
| PRP-RELATORIO-FINAL | obsidian | research/linhagens/prp/PRP-relatorio-final.md | validada | legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/RELATORIO_FINAL.md | 6f7e2c27b47d8e3918b22376cac33ad16d5dcac7d2cc1c33f767e6b6225fc2e3 | 2026-08-11T00:00:00-03:00 |
| PRP-V58-MOTOR-COMPLETO | obsidian | research/linhagens/prp/PRP-v58-motor-completo.md | validada | legacy/brain/propostas_arquivadas/P-004_motor_v58_estado_atual/V58_MOTOR_COMPLETO.md | 68a0e3602290f135a08fa3c254a246061ffd21c79475d1f99cdb620441538855 | 2026-08-11T00:00:00-03:00 |
| PRP-V58-VALIDATION-REPORT | obsidian | research/linhagens/prp/PRP-v58-validation-report.md | validada | legacy/brain/propostas_arquivadas/P-004_motor_v58_estado_atual/v58_validation_report.md | d12115fb73f4af0f76f960221d9e8dec0501baa357eb1a85c6a506ba3736a319 | 2026-08-11T00:00:00-03:00 |
| PRP-PROPOSTA-PROVA | obsidian | research/linhagens/prp/PRP-proposta-prova.md | validada | legacy/brain/propostas_arquivadas/P-006_generalizacao_espectral_gauss/PROPOSTA_PROVA.md | b679a47d949d6fbcaf670b77b8152c20d30f7945163bdafd9c010cf2c1143d2f | 2026-08-11T00:00:00-03:00 |
| PRP-PROPOSTAS-ARQUIVADAS-P-008-DENSIDADE-NULA-MULTIDIMENSIONAL-PROPOSTA | obsidian | research/linhagens/prp/PRP-propostas-arquivadas-p-008-densidade-nula-multidimensional-proposta.md | validada | legacy/brain/propostas_arquivadas/P-008_densidade_nula_multidimensional/PROPOSTA.md | be2232d9a9a42cfd7574d742f0536d4188d6842b5d7c6ee327746d8c0c359e5f | 2026-08-11T00:00:00-03:00 |
| PRP-PROPOSTAS-ARQUIVADAS-P-009-HECKE-EISENSTEIN-M2-SCALE10-PROPOSTA | obsidian | research/linhagens/prp/PRP-propostas-arquivadas-p-009-hecke-eisenstein-m2-scale10-proposta.md | validada | legacy/brain/propostas_arquivadas/P-009_hecke_eisenstein_m2_scale10/PROPOSTA.md | 2931559a0023d787d58e9b9e130eda5d656472912fcf87c3989a715cc5d40b5d | 2026-08-11T00:00:00-03:00 |
| PRP-PROPOSTAS-ARQUIVADAS-P-012-KUMMER-CARRIES-FATORACAO-BIPARTIDA-PROPOSTA | obsidian | research/linhagens/prp/PRP-propostas-arquivadas-p-012-kummer-carries-fatoracao-bipartida-proposta.md | validada | legacy/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/PROPOSTA.md | 3c27edfa8cd1d5ed4cb628a2b12d5ce7a27aee0e461b3e533927dbe93434e13b | 2026-08-11T00:00:00-03:00 |
| PRP-PROPOSTAS-ARQUIVADAS-P-014-PONTE-BTT-CIRCULARIDADE-PROPOSTA | obsidian | research/linhagens/prp/PRP-propostas-arquivadas-p-014-ponte-btt-circularidade-proposta.md | validada | legacy/brain/propostas_arquivadas/P-014_ponte_btt_circularidade/PROPOSTA.md | 1e21583d08e64079bb4651f025525d873039e70bf115a0e9c793ef4c7e979e20 | 2026-08-11T00:00:00-03:00 |
| PRP-PROPOSTAS-ARQUIVADAS-P-015-CORRECAO-C044-GAMMA-NICOLAS-PROPOSTA | obsidian | research/linhagens/prp/PRP-propostas-arquivadas-p-015-correcao-c044-gamma-nicolas-proposta.md | validada | legacy/brain/propostas_arquivadas/P-015_correcao_C044_gamma_nicolas/PROPOSTA.md | a57a5a6174ac6d0c7a4885b37fc6c55cad8812c0b69e146c2db2a3919c8a0392 | 2026-08-11T00:00:00-03:00 |
| CCL-DOMINIO-FATORIAL-BETA | obsidian | research/linhagens/ccl/CCL-dominio-fatorial-beta.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/documentos/00_taxonomia/dominio_fatorial_beta.md | 7e87094cc83bbd70e7eb60cdc289616c39f64961a3c3277e88291b48506725f9 | 2026-08-11T00:00:00-03:00 |
| CCL-TAXONOMIA-PRIMALIDADE-COMPOSICAO-V1 | obsidian | research/linhagens/ccl/CCL-taxonomia-primalidade-composicao-v1.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/documentos/00_taxonomia/taxonomia_primalidade_composicao_v1.md | c47dc76ae3715d6c89117be16f03abe1cd94fa2a964cd169eaa7aa1fc14f7065 | 2026-08-11T00:00:00-03:00 |
| CCL-REANALISE-ELEVACOES-DOMINIOS-ZETA-V1 | obsidian | research/linhagens/ccl/CCL-reanalise-elevacoes-dominios-zeta-v1.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/documentos/10_elevacoes_zeta/reanalise_elevacoes_dominios_zeta_v1.md | 2a53ae9e2c3a5cfd08e9b4acedc1e0378ec9996b4651436ecaf6778186f68457 | 2026-08-11T00:00:00-03:00 |
| CCL-REAVALIACAO-ZETA3-M2310-FUNDO-SQUAREFREE-V1 | obsidian | research/linhagens/ccl/CCL-reavaliacao-zeta3-m2310-fundo-squarefree-v1.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/documentos/10_elevacoes_zeta/reavaliacao_zeta3_m2310_fundo_squarefree_v1.md | 483f34849b9f631690e9db2f0a4b79de56ecf749a3f8289edf02a79cc26aa23d | 2026-08-11T00:00:00-03:00 |
| CCL-TOPO-CUBICO-ZETA3-V1 | obsidian | research/linhagens/ccl/CCL-topo-cubico-zeta3-v1.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/documentos/10_elevacoes_zeta/topo_cubico_zeta3_v1.md | 6a73bf4b6458a25f1031ca98f55cc29670fa20b20f68e5f637e890c6003878bc | 2026-08-11T00:00:00-03:00 |
| CCL-AJUSTE-SUPORTE-ADAPTATIVO-ZETA3-V1 | obsidian | research/linhagens/ccl/CCL-ajuste-suporte-adaptativo-zeta3-v1.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/documentos/20_comparativos_validacoes/ajuste_suporte_adaptativo_zeta3_v1.md | 9af44de1cb5bc5751d02146a3230b4d5c35140ee32a8109f6fc8a9260395640d | 2026-08-11T00:00:00-03:00 |
| CCL-COMPARATIVO-CUBICA-PROPRIA-DOMINIOS-V1 | obsidian | research/linhagens/ccl/CCL-comparativo-cubica-propria-dominios-v1.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/documentos/20_comparativos_validacoes/comparativo_cubica_propria_dominios_v1.md | ad8636c5f7b9eadd0b4d4b91db0dc92d0876173c025c3b7814829ee02361c97d | 2026-08-11T00:00:00-03:00 |
| CCL-EXTRAPOLACAO-CONTROLES-ZETA3-V1 | obsidian | research/linhagens/ccl/CCL-extrapolacao-controles-zeta3-v1.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/documentos/20_comparativos_validacoes/extrapolacao_controles_zeta3_v1.md | adf14c9fc9bd3e25124c0eaf04072c73dd4254150c83bcca7f932511a6b85f85 | 2026-08-11T00:00:00-03:00 |
| CCL-KFOLD-BOLHAS-CUBICA-PROPRIA-V1 | obsidian | research/linhagens/ccl/CCL-kfold-bolhas-cubica-propria-v1.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/documentos/20_comparativos_validacoes/kfold_bolhas_cubica_propria_v1.md | c94b33b23a9b7c92b0f7c74a81dcf741cc97c0e9b3a9b43ac5adbf1150f3a79e | 2026-08-11T00:00:00-03:00 |
| CCL-KFOLD-INTERNO-BOLHA200-CUBICA-V1 | obsidian | research/linhagens/ccl/CCL-kfold-interno-bolha200-cubica-v1.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/documentos/20_comparativos_validacoes/kfold_interno_bolha200_cubica_v1.md | 65de65b8061c1b57f4acb550569a68643c0b51d1c57b815d0ecd38efa6ea2331 | 2026-08-11T00:00:00-03:00 |
| CCL-FRONTEIRA-M30030-COFACTOR-V1 | obsidian | research/linhagens/ccl/CCL-fronteira-m30030-cofactor-v1.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/documentos/30_fronteira_cofactor/fronteira_m30030_cofactor_v1.md | c2156c2f46e445a3b06646e470643e76e6b518305c1aabb38081c809759c06c4 | 2026-08-11T00:00:00-03:00 |
| CCL-MAPA-CLASSES-QUADRATICAS-COFACTOR-M2310-V1 | obsidian | research/linhagens/ccl/CCL-mapa-classes-quadraticas-cofactor-m2310-v1.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/documentos/30_fronteira_cofactor/mapa_classes_quadraticas_cofactor_m2310_v1.md | 97a073c457b4cee659ca94a582a58e808641ade106b0c43942ef97624118c159 | 2026-08-11T00:00:00-03:00 |
| CCL-PORQUE-QUADRATICO-M2310-ZETA3-V1 | obsidian | research/linhagens/ccl/CCL-porque-quadratico-m2310-zeta3-v1.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/documentos/30_fronteira_cofactor/porque_quadratico_m2310_zeta3_v1.md | 1905abb97b7105cf2590396e8f60878342a4a5eabb3995672b0eb1b89aad3a62 | 2026-08-11T00:00:00-03:00 |
| CCL-REAVALIACAO-M2310-FUNDO-SQUAREFREE-V1 | obsidian | research/linhagens/ccl/CCL-reavaliacao-m2310-fundo-squarefree-v1.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/documentos/30_fronteira_cofactor/reavaliacao_m2310_fundo_squarefree_v1.md | 97ad1eba84ede02a8f734ea06b77cf0cc17e120b11b096ed281cc3050acc2c9f | 2026-08-11T00:00:00-03:00 |
| CCL-INDICE-PESQUISA | obsidian | research/linhagens/ccl/CCL-indice-pesquisa.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/INDICE_PESQUISA.md | 2edb8a2d6dc0384cb74cd4cd14c34896f4edc628d5a7813ff908ba4335ada431 | 2026-08-11T00:00:00-03:00 |
| CCL-PESQUISA | obsidian | research/linhagens/ccl/CCL-pesquisa.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/PESQUISA.md | 74983e3b1f0015914ffdd8e723cb8e1bca280acaf98681a5fb23bc6f053db0b0 | 2026-08-11T00:00:00-03:00 |
| CCL-ORGANIZACAO-DOMINIOS-V1 | obsidian | research/linhagens/ccl/CCL-organizacao-dominios-v1.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/documentos/90_decisoes/organizacao_dominios_v1.md | dbe864a170e45141062f5e2d18076ac79435fb6f0220bfdb3d2e384d1ffc8599 | 2026-08-11T00:00:00-03:00 |
| CCL-PRIORIDADES-DOMINIOS-V2 | obsidian | research/linhagens/ccl/CCL-prioridades-dominios-v2.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/documentos/90_decisoes/prioridades_dominios_v2.md | b9982e7808129261152e747977f63b661f22c94ea21b3f4461f6ada489cd1ccd | 2026-08-11T00:00:00-03:00 |
| CCL-RELACAO-DOMINIOS-PRIMORIAIS-V2-COM-AMPLOS-V1 | obsidian | research/linhagens/ccl/CCL-relacao-dominios-primoriais-v2-com-amplos-v1.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/documentos/90_decisoes/relacao_dominios_primoriais_v2_com_amplos_v1.md | 7c61d625cb47fd9e135d4aea060a9f66b29eb3969b85ec2033e72b3137b9a85a | 2026-08-11T00:00:00-03:00 |
| CCL-DOMINIOS-PRIMORIAIS-AMPLOS-DOCUMENTOS-40-ESTRUTURA-NATURAL-COMPARACAO- | obsidian | research/linhagens/ccl/CCL-dominios-primoriais-amplos-documentos-40-estrutura-natural-comparacao-.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/comparacao_relaxamento_squarefree_q210_q2310_q30030_v1.md | c641bda10cd5db525c7774e5ab7c41fef87154772ad5fc9a6e67f8dd4e47e548 | 2026-08-11T00:00:00-03:00 |
| CCL-COMPATIBILIDADE-PRIMOS-PI2-V1 | obsidian | research/linhagens/ccl/CCL-compatibilidade-primos-pi2-v1.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/compatibilidade_primos_pi2_v1.md | 44ec9c725680a1eb0eac3b23035d1b31bebb50d5dd2152dcbe68313c0ac6e1ca | 2026-08-11T00:00:00-03:00 |
| CCL-EXPLICACAO-RESIDUAL-RESTANTE-V1 | obsidian | research/linhagens/ccl/CCL-explicacao-residual-restante-v1.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/explicacao_residual_restante_v1.md | 3e27031e97b632e224ef295098e0610ced8d26eb1f4dab97e8ae287f895ec9a1 | 2026-08-11T00:00:00-03:00 |
| CCL-HIERARQUIA-NATURAL-DOMINIOS-MISTOS-V1 | obsidian | research/linhagens/ccl/CCL-hierarquia-natural-dominios-mistos-v1.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/hierarquia_natural_dominios_mistos_v1.md | 8c6bd31d690e4b07d3245009fc183bc98ddc79e95e6e30d63b090fe8b6c24398 | 2026-08-11T00:00:00-03:00 |
| CCL-HOLDOUT-Q2-COFACTOR-COM-CONTROLES-V1 | obsidian | research/linhagens/ccl/CCL-holdout-q2-cofactor-com-controles-v1.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/holdout_q2_cofactor_com_controles_v1.md | c1efe47cfb66367f3f9cde719109679e3885ae4eb173e7f0c00184493250c7dc | 2026-08-11T00:00:00-03:00 |
| CCL-INTEGRACAO-SQUAREFREE-Q2310-Q30030-V1 | obsidian | research/linhagens/ccl/CCL-integracao-squarefree-q2310-q30030-v1.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/integracao_squarefree_q2310_q30030_v1.md | 021bdcdc46251033bc9375fe4adb2feb4cfec0f9760f1dde1d6e6bb5e53c2c6a | 2026-08-11T00:00:00-03:00 |
| CCL-LUPA-Q30030-CANDIDATAS-V1 | obsidian | research/linhagens/ccl/CCL-lupa-q30030-candidatas-v1.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/lupa_q30030_candidatas_v1.md | c9a1e2329ce69a5c5576651b4749cad73609c111fc5a45925ec2f3569c64e2f8 | 2026-08-11T00:00:00-03:00 |
| CCL-MICROASSINATURAS-Q2310-V1 | obsidian | research/linhagens/ccl/CCL-microassinaturas-q2310-v1.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/microassinaturas_q2310_v1.md | 316e6578ee98a4c4dc570dba7124f18e01db82f6da80f36df3aa0b66777e9b73 | 2026-08-11T00:00:00-03:00 |
| CCL-RELAXAMENTO-SQUAREFREE-Q2310-V1 | obsidian | research/linhagens/ccl/CCL-relaxamento-squarefree-q2310-v1.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/relaxamento_squarefree_q2310_v1.md | 508799393e611908da066f49716158bafe4b621a72caf0d4ff46f441d3e99e9d | 2026-08-11T00:00:00-03:00 |
| CCL-RESIDUAL-CORRIGIDO-P2-CONDICIONADO-V1 | obsidian | research/linhagens/ccl/CCL-residual-corrigido-p2-condicionado-v1.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/residual_corrigido_p2_condicionado_v1.md | 7176f361e5bd3f1b77e1f062ec6c971b7a2e4e809de8bce29cadcaef12b451a0 | 2026-08-11T00:00:00-03:00 |
| CCL-RESIDUAL-CORRIGIDO-P2-V1 | obsidian | research/linhagens/ccl/CCL-residual-corrigido-p2-v1.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/residual_corrigido_p2_v1.md | 74a443e9d559a44c77c8ee9902a135a4f6eda2bb15bc0c9a250b63bc8284a247 | 2026-08-11T00:00:00-03:00 |
| CCL-RESIDUAL-P2-FEATURES-POR-CLASSE-BETA | obsidian | research/linhagens/ccl/CCL-residual-p2-features-por-classe-beta.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/residual_p2_features_por_classe_beta.md | 0276571fec298ec73a03d8fcf1227b329a70431142be68c6022de70f689544ca | 2026-08-11T00:00:00-03:00 |
| CCL-RESPOSTA-QUADRATICA-PRIMOS-V1 | obsidian | research/linhagens/ccl/CCL-resposta-quadratica-primos-v1.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/resposta_quadratica_primos_v1.md | a7b177f900bd11c64a170af15b7137fcb5c17f67567432a70733db19a2935438 | 2026-08-11T00:00:00-03:00 |
| CCL-AJUSTE-SUPORTE-ADAPTATIVO-ZETA3-W8-2026-05-08 | obsidian | research/linhagens/ccl/CCL-ajuste-suporte-adaptativo-zeta3-w8-2026-05-08.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/ajuste_suporte_adaptativo_zeta3_W8_2026-05-08.md | afb0c4a9f0d64409fe39c7a8814b9ead0be0bdfc6a29204dd568393923a99dc3 | 2026-08-11T00:00:00-03:00 |
| CCL-ATLAS-INICIAL-N1000000-2026-05-08 | obsidian | research/linhagens/ccl/CCL-atlas-inicial-n1000000-2026-05-08.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/atlas_inicial_N1000000_2026-05-08.md | dcec684d5f7378101658bc1bef0690068a40f8d54279009cb6db83e66ba88559 | 2026-08-11T00:00:00-03:00 |
| CCL-CLASSIFICADOR-PORTAIS-HOLDOUT-TRAIN5000000-TEST100 | obsidian | research/linhagens/ccl/CCL-classificador-portais-holdout-train5000000-test100.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/classificador_portais_holdout_train5000000_test10000000_2026-05-08.md | 841012445a75dbd3264ca71c953f7c5a2094151a4aac694f5d49ab4b3d323d8b | 2026-08-11T00:00:00-03:00 |
| CCL-DOMINIOS-PRIMORIAIS-AMPLOS-RESULTADOS-COMPARACAO-RELAXAMENTO-SQUAREFRE | obsidian | research/linhagens/ccl/CCL-dominios-primoriais-amplos-resultados-comparacao-relaxamento-squarefre.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/comparacao_relaxamento_squarefree_q210_q2310_q30030_2026-05-10.md | 345a34d45d2e971354e4e750905bdf710263977e2bef688b497514be78aaa3f5 | 2026-08-11T00:00:00-03:00 |
| CCL-COMPARATIVO-CUBICA-PROPRIA-DOMINIOS-MAX10000000-20 | obsidian | research/linhagens/ccl/CCL-comparativo-cubica-propria-dominios-max10000000-20.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/comparativo_cubica_propria_dominios_MAX10000000_2026-05-08.md | 5ab08ad832bda758282d442d5da3b7bcb9188ea9e7440fb3f48f6cc358f2256b | 2026-08-11T00:00:00-03:00 |
| CCL-COMPATIBILIDADE-PRIMOS-PI2-2026-05-09 | obsidian | research/linhagens/ccl/CCL-compatibilidade-primos-pi2-2026-05-09.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/compatibilidade_primos_pi2_2026-05-09.md | 53e5b7345995b2f5d08a64f663cf08df8232be6c6345fe1313d70fc75ecc698b | 2026-08-11T00:00:00-03:00 |
| CCL-CRUZAMENTO-QUADRATICO-PRODUTO-N10000000-2026-05-08 | obsidian | research/linhagens/ccl/CCL-cruzamento-quadratico-produto-n10000000-2026-05-08.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/cruzamento_quadratico_produto_N10000000_2026-05-08.md | 45f1bf929c9d3d29695ceb03b8c958787707ade00049a9d8ed924d3cd2aa74ff | 2026-08-11T00:00:00-03:00 |
| CCL-CRUZAMENTO-QUADRATICO-PRODUTO-N1000000-2026-05-08 | obsidian | research/linhagens/ccl/CCL-cruzamento-quadratico-produto-n1000000-2026-05-08.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/cruzamento_quadratico_produto_N1000000_2026-05-08.md | ec364da0cc7012bd82f7a38b45325c31c2dea7e700720c2e380b42813011d427 | 2026-08-11T00:00:00-03:00 |
| CCL-DOMINIO-FATORIAL-2026-05-11 | obsidian | research/linhagens/ccl/CCL-dominio-fatorial-2026-05-11.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/dominio_fatorial_2026-05-11.md | d3bf8326d8913f254818e40674b8ba5feac7d8702b9abbff093eb05c5b6adf74 | 2026-08-11T00:00:00-03:00 |
| CCL-ELEVACAO-CUBICA-N10000000-2026-05-08 | obsidian | research/linhagens/ccl/CCL-elevacao-cubica-n10000000-2026-05-08.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/elevacao_cubica_N10000000_2026-05-08.md | 1a5eeaa2ed5952ae911af91ab3e042a6446dfa2f6f6d15dfd59d5fc6e7a6bc2f | 2026-08-11T00:00:00-03:00 |
| CCL-ESTABILIDADE-CRUZAMENTO-1M-10M-2026-05-08 | obsidian | research/linhagens/ccl/CCL-estabilidade-cruzamento-1m-10m-2026-05-08.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/estabilidade_cruzamento_1M_10M_2026-05-08.md | 286a8868e1f98573cb80199f19054ba117b8f7520f092b0048c1a69de7f61d45 | 2026-08-11T00:00:00-03:00 |
| CCL-EXTRAPOLACAO-CONTROLES-ZETA3-200-250-2026-05-08 | obsidian | research/linhagens/ccl/CCL-extrapolacao-controles-zeta3-200-250-2026-05-08.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/extrapolacao_controles_zeta3_200_250_2026-05-08.md | 29c472ea05989d23daae582c62e321ebc81baf99520a1ea51978b1f45701c65a | 2026-08-11T00:00:00-03:00 |
| CCL-FIBRAS-QUADRATICAS-TIPOS-N1000000-2026-05-08 | obsidian | research/linhagens/ccl/CCL-fibras-quadraticas-tipos-n1000000-2026-05-08.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/fibras_quadraticas_tipos_N1000000_2026-05-08.md | 51688e9864c5aff4ba15eaf8e61d6b8c7313305b678ed32d9a71bbe17f51a688 | 2026-08-11T00:00:00-03:00 |
| CCL-FRONTEIRA-M30030-COFACTOR-2026-05-09 | obsidian | research/linhagens/ccl/CCL-fronteira-m30030-cofactor-2026-05-09.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/fronteira_m30030_cofactor_2026-05-09.md | 42b9809bd644ee35aeb4d24917775b070278c107a0ce9fc5f1d627df7c52f8f6 | 2026-08-11T00:00:00-03:00 |
| CCL-HIERARQUIA-NATURAL-DOMINIOS-MISTOS-2026-05-10 | obsidian | research/linhagens/ccl/CCL-hierarquia-natural-dominios-mistos-2026-05-10.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/hierarquia_natural_dominios_mistos_2026-05-10.md | f96139a59ef36dd597c70c1f4b18faf02f7819845793b6137f974a9f6288ea2f | 2026-08-11T00:00:00-03:00 |
| CCL-HOLDOUT-Q2-COFACTOR-COM-CONTROLES-2026-05-10 | obsidian | research/linhagens/ccl/CCL-holdout-q2-cofactor-com-controles-2026-05-10.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/holdout_q2_cofactor_com_controles_2026-05-10.md | 8e91cf7c45c5295af79e9c9b1f6046f05455d9b172d5f7dc33801fb15451c1dd | 2026-08-11T00:00:00-03:00 |
| CCL-INTEGRACAO-SQUAREFREE-Q2310-Q30030-2026-05-09 | obsidian | research/linhagens/ccl/CCL-integracao-squarefree-q2310-q30030-2026-05-09.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/integracao_squarefree_q2310_q30030_2026-05-09.md | e550dfd00d6734884236f8d7780729c1464dd991a7f644161b307e7888e4eaba | 2026-08-11T00:00:00-03:00 |
| CCL-INVESTIGACAO-QUADRATICO-M2310-ZETA3-2026-05-09 | obsidian | research/linhagens/ccl/CCL-investigacao-quadratico-m2310-zeta3-2026-05-09.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/investigacao_quadratico_m2310_zeta3_2026-05-09.md | e251e0bf6057573a3c77682d2011af60ada73721138281f39d679a6d7263829d | 2026-08-11T00:00:00-03:00 |
| CCL-KFOLD-BOLHAS-CUBICA-PROPRIA-MAX10000000-2026-05-08 | obsidian | research/linhagens/ccl/CCL-kfold-bolhas-cubica-propria-max10000000-2026-05-08.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/kfold_bolhas_cubica_propria_MAX10000000_2026-05-08.md | 94f180a965228744045e4759fd1cd7abfe852b3be5c80247365c53d3d683690a | 2026-08-11T00:00:00-03:00 |
| CCL-KFOLD-INTERNO-BOLHA200-CUBICA-W8-2026-05-08 | obsidian | research/linhagens/ccl/CCL-kfold-interno-bolha200-cubica-w8-2026-05-08.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/kfold_interno_bolha200_cubica_W8_2026-05-08.md | 7b082c05b99632127ec45a5ca8dc964c2aa2980836bc349823750533276fede8 | 2026-08-11T00:00:00-03:00 |
| CCL-KFOLD-TEMPORAL-DOMINIOS-N10000000-B2000000-2026-05 | obsidian | research/linhagens/ccl/CCL-kfold-temporal-dominios-n10000000-b2000000-2026-05.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/kfold_temporal_dominios_N10000000_B2000000_2026-05-08.md | a5f96da80c495b83cc92c129a4c39ed1ac308d42ff0cc848980acc84543d1bd1 | 2026-08-11T00:00:00-03:00 |
| CCL-LUPA-Q30030-CANDIDATAS-2026-05-10 | obsidian | research/linhagens/ccl/CCL-lupa-q30030-candidatas-2026-05-10.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/lupa_q30030_candidatas_2026-05-10.md | 1a6cc361fd971f9c3db1951043327f6f899df7488ed8b048397f6b6163f3913e | 2026-08-11T00:00:00-03:00 |
| CCL-MAPA-CLASSES-QUADRATICAS-COFACTOR-M2310-2026-05-09 | obsidian | research/linhagens/ccl/CCL-mapa-classes-quadraticas-cofactor-m2310-2026-05-09.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/mapa_classes_quadraticas_cofactor_m2310_2026-05-09.md | 9d6038ca21147956b817313deff332a8f9a514ba243b863f6919fc8762146294 | 2026-08-11T00:00:00-03:00 |
| CCL-MICROASSINATURAS-Q2310-2026-05-10 | obsidian | research/linhagens/ccl/CCL-microassinaturas-q2310-2026-05-10.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/microassinaturas_q2310_2026-05-10.md | 4cdbda9268834938ad1042e169b0e4f948da9adab0d82ba031bd02fe4d34b8a5 | 2026-08-11T00:00:00-03:00 |
| CCL-ORGANIZACAO-DOMINIOS-2026-05-09 | obsidian | research/linhagens/ccl/CCL-organizacao-dominios-2026-05-09.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/organizacao_dominios_2026-05-09.md | f6260db8129444004c56a387adc504442520d7e0725c51e6cc6eee81a6ef173a | 2026-08-11T00:00:00-03:00 |
| CCL-PORQUE-QUADRATICA-CUBICA-N10000000-2026-05-08 | obsidian | research/linhagens/ccl/CCL-porque-quadratica-cubica-n10000000-2026-05-08.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/porque_quadratica_cubica_N10000000_2026-05-08.md | c7db48cfff7f92033e8f62b3926b1ac2df6a3749bce99a915c3c584e8f44acdb | 2026-08-11T00:00:00-03:00 |
| CCL-PRIORIDADES-DOMINIOS-V2-2026-05-09 | obsidian | research/linhagens/ccl/CCL-prioridades-dominios-v2-2026-05-09.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/prioridades_dominios_v2_2026-05-09.md | dd0489d5f885c39ca14ffc6b1e5c0aff85c75f03a33bb0fcf252962abef0550f | 2026-08-11T00:00:00-03:00 |
| CCL-RANKING-PORTAIS-CONDICIONADOS-N10000000-2026-05-08 | obsidian | research/linhagens/ccl/CCL-ranking-portais-condicionados-n10000000-2026-05-08.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/ranking_portais_condicionados_N10000000_2026-05-08.md | bd9a445cdf99d1039290c42f1d74fbf59d5adf96b3353bf50e1b90f6461078aa | 2026-08-11T00:00:00-03:00 |
| CCL-REANALISE-ELEVACOES-DOMINIOS-ZETA-MAX10000000-2026 | obsidian | research/linhagens/ccl/CCL-reanalise-elevacoes-dominios-zeta-max10000000-2026.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/reanalise_elevacoes_dominios_zeta_MAX10000000_2026-05-08.md | 359580db2ec12adaa156efcbdb412f297fb3d671a4561e0ba42d43eb0621457b | 2026-08-11T00:00:00-03:00 |
| CCL-REAVALIACAO-M2310-FUNDO-SQUAREFREE-2026-05-09 | obsidian | research/linhagens/ccl/CCL-reavaliacao-m2310-fundo-squarefree-2026-05-09.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/reavaliacao_m2310_fundo_squarefree_2026-05-09.md | 9a18dfb5b6ac587062d7236ad8bfce29f869995d72a2bea8419b19488f0877b2 | 2026-08-11T00:00:00-03:00 |
| CCL-REAVALIACAO-ZETA3-M2310-FUNDO-SQUAREFREE-2026-05-0 | obsidian | research/linhagens/ccl/CCL-reavaliacao-zeta3-m2310-fundo-squarefree-2026-05-0.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/reavaliacao_zeta3_m2310_fundo_squarefree_2026-05-09.md | 3819b7a95d955133d5a6947664f7f34940e743d6c3105394c748905e04b3a963 | 2026-08-11T00:00:00-03:00 |
| CCL-RELACAO-DOMINIOS-PRIMORIAIS-V2-2026-05-09 | obsidian | research/linhagens/ccl/CCL-relacao-dominios-primoriais-v2-2026-05-09.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/relacao_dominios_primoriais_v2_2026-05-09.md | 8e85caf359a5c5db2b2167f0def3c6549591cfb3979afbca463dea2ba4b84363 | 2026-08-11T00:00:00-03:00 |
| CCL-RELAXAMENTO-SQUAREFREE-Q2310-2026-05-10 | obsidian | research/linhagens/ccl/CCL-relaxamento-squarefree-q2310-2026-05-10.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/relaxamento_squarefree_q2310_2026-05-10.md | f3e6f30bbe06c5ce9bccb57b5e443d10bb2fe9f6c0a94060bc1c1c5b8bfdd09e | 2026-08-11T00:00:00-03:00 |
| CCL-RESIDUAL-CORRIGIDO-P2-2026-05-10 | obsidian | research/linhagens/ccl/CCL-residual-corrigido-p2-2026-05-10.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/residual_corrigido_p2_2026-05-10.md | 44522a6fc00297618c317808b369c69be1d123fd7501a0f7550ebf7ace06a76d | 2026-08-11T00:00:00-03:00 |
| CCL-RESIDUAL-CORRIGIDO-P2-CONDICIONADO-2026-05-10 | obsidian | research/linhagens/ccl/CCL-residual-corrigido-p2-condicionado-2026-05-10.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/residual_corrigido_p2_condicionado_2026-05-10.md | fb45e9768ecc9ca9607d3a91e752e36025a8f5e622fc6bc308a3ec610f778444 | 2026-08-11T00:00:00-03:00 |
| CCL-RESIDUAL-P2-FEATURES-POR-CLASSE-2026-05-10 | obsidian | research/linhagens/ccl/CCL-residual-p2-features-por-classe-2026-05-10.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/residual_p2_features_por_classe_2026-05-10.md | ae156366818f9271deba0dd7aa32bb9978db642e48c7d39699f30a593fbc0cb2 | 2026-08-11T00:00:00-03:00 |
| CCL-RESPOSTA-QUADRATICA-PRIMOS-2026-05-10 | obsidian | research/linhagens/ccl/CCL-resposta-quadratica-primos-2026-05-10.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/resposta_quadratica_primos_2026-05-10.md | ce6b1f4546375672f022880a1d2200153004a143ad0251342f3744884d2c0581 | 2026-08-11T00:00:00-03:00 |
| CCL-SINTESE-EXPLICACAO-RESIDUAL-RESTANTE-2026-05-10 | obsidian | research/linhagens/ccl/CCL-sintese-explicacao-residual-restante-2026-05-10.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/sintese_explicacao_residual_restante_2026-05-10.md | 2f853837cef8c5d70a9f938522e7f22d835b4909feaf26f59df5f945bc9a0020 | 2026-08-11T00:00:00-03:00 |
| CCL-TOPO-CUBICO-ZETA3-MAX10000000-2026-05-08 | obsidian | research/linhagens/ccl/CCL-topo-cubico-zeta3-max10000000-2026-05-08.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/topo_cubico_zeta3_MAX10000000_2026-05-08.md | 25d3cee5fb8643c5fdf7e7f59127d9c96d0d61d5dd076e8ecfff6aedc34c7ff9 | 2026-08-11T00:00:00-03:00 |
| CCL-VALIDACAO-INICIAL-2026-05-08 | obsidian | research/linhagens/ccl/CCL-validacao-inicial-2026-05-08.md | validada | legacy/brain/concluidas/dominios_primoriais_amplos/resultados/validacao_inicial_2026-05-08.md | d3160b08260934e63217442b45347a973c8828afac68252874296b909600e6a5 | 2026-08-11T00:00:00-03:00 |
| CCL-ANALISE-MOTOR-BINARIO | obsidian | research/linhagens/ccl/CCL-analise-motor-binario.md | validada | legacy/brain/concluidas/motor_binario/analise_motor_binario.md | ad05e11620a75b65223a389191833c0ad693880e73be9052db87fbd52f4c5fe6 | 2026-08-11T00:00:00-03:00 |
| CCL-MAPA-TECNICO | obsidian | research/linhagens/ccl/CCL-mapa-tecnico.md | validada | legacy/brain/concluidas/motor_binario/mapa_tecnico.md | b253c73a752d380228154da877605c3ba648d17d602eb9769fd4d173a749ea32 | 2026-08-11T00:00:00-03:00 |
| CCL-MOTOR-PRIMORIAL-V2 | obsidian | research/linhagens/ccl/CCL-motor-primorial-v2.md | validada | legacy/brain/concluidas/motor_binario/motor_primorial_v2.md | d752777765786fcf5701ae1ecd82c919fd6a57671c418336572af4cd0ccb7cc4 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-CRUZAMENTO-COMPLETO | obsidian | research/linhagens/ccl/CCL-resultado-cruzamento-completo.md | validada | legacy/brain/concluidas/motor_binario/resultado_cruzamento_completo.md | 05aa7b851b0d132917812a6bbb0d5b4acee4d1fc0a1ea187701d3f266c7b77a5 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-PNT-FITA | obsidian | research/linhagens/ccl/CCL-resultado-pnt-fita.md | validada | legacy/brain/concluidas/motor_binario/resultado_pnt_fita.md | ef06339f5449b90ac1f1b02fdeaa24348e24db98286f649974c41a37dda28953 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-PONTE-MAT-CS | obsidian | research/linhagens/ccl/CCL-resultado-ponte-mat-cs.md | validada | legacy/brain/concluidas/motor_binario/resultado_ponte_mat_cs.md | 782853eed8cab5ee9f040d838d40c54f3f9a81b3ca2d5356d8ab4081795668f3 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-ZQ4-MERTENS | obsidian | research/linhagens/ccl/CCL-resultado-zq4-mertens.md | validada | legacy/brain/concluidas/motor_binario/resultado_zq4_mertens.md | 7e73915006a8738b4c1a29d243633b341fdb75fc37d3927a5785a194728215ca | 2026-08-11T00:00:00-03:00 |
| CCL-DIAGNOSTICO | obsidian | research/linhagens/ccl/CCL-diagnostico.md | validada | legacy/brain/concluidas/padroes_nao_lineares/diagnostico.md | 2317e951e16b95ab882af767e59c4ed73c657dad60e363265bdd3e7010454bd3 | 2026-08-11T00:00:00-03:00 |
| CCL-CONEXAO-CONTADORES-PRIMORIAIS | obsidian | research/linhagens/ccl/CCL-conexao-contadores-primoriais.md | validada | legacy/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md | 50d541247941e584f1c665e2f76ff6ea7defe66aac91c0c97dd9e755a72c28e5 | 2026-08-11T00:00:00-03:00 |
| CCL-DERIVACAO-S2-HIPERPLANOS | obsidian | research/linhagens/ccl/CCL-derivacao-s2-hiperplanos.md | validada | legacy/brain/concluidas/padroes_nao_lineares/documentos/DERIVACAO_S2_HIPERPLANOS.md | a7c670039890f961cc344a7e1b27265d1c30d665ee2df6febf5c72f1d60a5a78 | 2026-08-11T00:00:00-03:00 |
| CCL-ONDE-ESTA-O-PADRAO | obsidian | research/linhagens/ccl/CCL-onde-esta-o-padrao.md | validada | legacy/brain/concluidas/padroes_nao_lineares/documentos/onde_esta_o_padrao.md | e19a0eb41286972e38a66e22db74ab9747ec2117f5526d2f92f8ccc86d558b47 | 2026-08-11T00:00:00-03:00 |
| CCL-H1-DEPENDENCIA-NAO-LINEAR-GAPS | obsidian | research/linhagens/ccl/CCL-h1-dependencia-nao-linear-gaps.md | validada | legacy/brain/concluidas/padroes_nao_lineares/hipoteses/h1_dependencia_nao_linear_gaps.md | d72858295f71e9512ce9b6614a56ee50970c41da5d883db7da38a70297d527a2 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-100K-ZEROS | obsidian | research/linhagens/ccl/CCL-resultado-100k-zeros.md | validada | legacy/brain/concluidas/padroes_nao_lineares/resultados/resultado_100k_zeros.md | 7975e01825eab180dd2637e346f60c7da7e827c037b519cdc56477913e1c3657 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-F1-F2-HISTOGRAMA2D | obsidian | research/linhagens/ccl/CCL-resultado-f1-f2-histograma2d.md | validada | legacy/brain/concluidas/padroes_nao_lineares/resultados/resultado_f1_f2_histograma2d.md | 3f3986c837b8c8e95e6cfa748bb4b554a9312d4e88c7c70b88bf51b4bc7cd0f7 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-F4F7-MULTIPLICATIVO-MESOSCALA | obsidian | research/linhagens/ccl/CCL-resultado-f4f7-multiplicativo-mesoscala.md | validada | legacy/brain/concluidas/padroes_nao_lineares/resultados/resultado_f4f7_multiplicativo_mesoscala.md | 2a05161728fe4ddd878802cd0da4cdc98baa18d57168636ce412b5f5829b12ae | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-F5-CONTROLE-CIRCULARIDADE | obsidian | research/linhagens/ccl/CCL-resultado-f5-controle-circularidade.md | validada | legacy/brain/concluidas/padroes_nao_lineares/resultados/resultado_f5_controle_circularidade.md | 4dab73e843df61dc65be84d750308feb7c909251f1a8b93f60c658599243b0bf | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-F5-TOMOGRAFIA-CRT | obsidian | research/linhagens/ccl/CCL-resultado-f5-tomografia-crt.md | validada | legacy/brain/concluidas/padroes_nao_lineares/resultados/resultado_f5_tomografia_crt.md | 6374d926653ce3fa575da7705d374f0680bf5f11c0c8425dace38befc2001153 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-F7-CONTROLE-CURTOSE | obsidian | research/linhagens/ccl/CCL-resultado-f7-controle-curtose.md | validada | legacy/brain/concluidas/padroes_nao_lineares/resultados/resultado_f7_controle_curtose.md | 4ddf2d56eae0ba438ac9f216e532590ccdcbc467e9629a6fecd227fc3060d666 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-HARDY-LITTLEWOOD | obsidian | research/linhagens/ccl/CCL-resultado-hardy-littlewood.md | validada | legacy/brain/concluidas/padroes_nao_lineares/resultados/resultado_hardy_littlewood.md | e265a330369e4d4300971f69f8be78fac2e1cb9b4d9da70bccf3cd7ad3f6583c | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-NUMBER-VARIANCE | obsidian | research/linhagens/ccl/CCL-resultado-number-variance.md | validada | legacy/brain/concluidas/padroes_nao_lineares/resultados/resultado_number_variance.md | 233b566ee3bd0576add8d34fe6f655ae06aac431e8df0729e794fdd4ab1311e3 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-RECONSTRUCAO-THETA | obsidian | research/linhagens/ccl/CCL-resultado-reconstrucao-theta.md | validada | legacy/brain/concluidas/padroes_nao_lineares/resultados/resultado_reconstrucao_theta.md | 4d9ddc88c72c8ccc1684c66168b142a3191993fdcdec1ed77235d902c9518b24 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-TESTE-GUE-WIGNER | obsidian | research/linhagens/ccl/CCL-resultado-teste-gue-wigner.md | validada | legacy/brain/concluidas/padroes_nao_lineares/resultados/resultado_teste_gue_wigner.md | 7b3b89a592a3a59320d4859b59de8640f939a6e8c5fac3f51bcaaeef753a3009 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-ZEROS-RIEMANN | obsidian | research/linhagens/ccl/CCL-resultado-zeros-riemann.md | validada | legacy/brain/concluidas/padroes_nao_lineares/resultados/resultado_zeros_riemann.md | 515c679f0829011059716c452f7ffb6a6802c018ad2d228b69a3862e65ff93b1 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-ZEROS-S2-MODULACAO | obsidian | research/linhagens/ccl/CCL-resultado-zeros-s2-modulacao.md | validada | legacy/brain/concluidas/padroes_nao_lineares/resultados/resultado_zeros_s2_modulacao.md | 301b9e83cfb5be0e18c72cd9d6499c61b68b1f6dda01adacfb2a1279bd55dac5 | 2026-08-11T00:00:00-03:00 |
| CCL-BINOMIO-PRIMORIAL | obsidian | research/linhagens/ccl/CCL-binomio-primorial.md | validada | legacy/brain/concluidas/relacao_quadrado_primo/binomio_primorial.md | 84797335bf1e363d997ce514a0b8abfe567dba5bdf18fb68d02ee3fdffdb0e9e | 2026-08-11T00:00:00-03:00 |
| CCL-CONSTANTE-QUADRATICA-6-PI2 | obsidian | research/linhagens/ccl/CCL-constante-quadratica-6-pi2.md | validada | legacy/brain/concluidas/relacao_quadrado_primo/constante_quadratica_6_pi2.md | d0bc1a23ee0dd023db003a715248c71b5ca1bca3e351f06cdb65e4343e4ad30c | 2026-08-11T00:00:00-03:00 |
| CCL-CONTRIBUICAO-CODEX-V1 | obsidian | research/linhagens/ccl/CCL-contribuicao-codex-v1.md | validada | legacy/brain/concluidas/relacao_quadrado_primo/contribuicao_codex_v1.md | 05cc2876ee668238f04131e29d9626e177b759a088b58a4eb98b5661e3c3c7ea | 2026-08-11T00:00:00-03:00 |
| CCL-PROXIMOS-PASSOS | obsidian | research/linhagens/ccl/CCL-proximos-passos.md | validada | legacy/brain/concluidas/relacao_quadrado_primo/proximos_passos.md | e8845122539606025285b6fc25efa94c26edbdfeca3436e65fa10cf5ba03f078 | 2026-08-11T00:00:00-03:00 |
| CCL-Q2310-PRIMOS-SQUAREFREE-V1 | obsidian | research/linhagens/ccl/CCL-q2310-primos-squarefree-v1.md | validada | legacy/brain/concluidas/relacao_quadrado_primo/q2310_primos_squarefree_v1.md | 0f06526a371e98692a5360da640d06fbf4d6e65da4a01270707f47b04da41a47 | 2026-08-11T00:00:00-03:00 |
| CCL-RELACAO-QUADRADO-PRIMO | obsidian | research/linhagens/ccl/CCL-relacao-quadrado-primo.md | validada | legacy/brain/concluidas/relacao_quadrado_primo/relacao_quadrado_primo.md | 2ad0b32829e189f16863ad327ccc55be5edf6ed10d500478812b9b657106bd7e | 2026-08-11T00:00:00-03:00 |
| CCL-RESIDUAL-PROJECOES-QPRIMORIAL-V1 | obsidian | research/linhagens/ccl/CCL-residual-projecoes-qprimorial-v1.md | validada | legacy/brain/concluidas/relacao_quadrado_primo/residual_projecoes_qprimorial_v1.md | 5c6d8aa98e25bb4b89087bd73e96c8335b0eb1724d718f6eb3657db6c7c9dabf | 2026-08-11T00:00:00-03:00 |
| CCL-REVISAO-FINAL | obsidian | research/linhagens/ccl/CCL-revisao-final.md | validada | legacy/brain/concluidas/relacao_quadrado_primo/revisao_final.md | 7680b838cecafe879c7eb45859f21be2ce1a7cdecdb4402732cc23f0c7ca6020 | 2026-08-11T00:00:00-03:00 |
| CCL-BUSCA-DOMINIOS-2026-05-09 | obsidian | research/linhagens/ccl/CCL-busca-dominios-2026-05-09.md | validada | legacy/brain/concluidas/relacao_quadrado_primo/resultados/busca_dominios_2026-05-09.md | b4e7f2fc196e7cab1c49c39786c8ec6843c8a78291ed58f22ecf92f8dfb14b3c | 2026-08-11T00:00:00-03:00 |
| CCL-INVESTIGACAO-RAZAO-2026-05-09 | obsidian | research/linhagens/ccl/CCL-investigacao-razao-2026-05-09.md | validada | legacy/brain/concluidas/relacao_quadrado_primo/resultados/investigacao_razao_2026-05-09.md | 7cc6afc45ffc23c89f4f996bac5776c4db559f6db894d694064c71e18a838b9c | 2026-08-11T00:00:00-03:00 |
| CCL-P10 | obsidian | research/linhagens/ccl/CCL-p10.md | validada | legacy/brain/concluidas/relacao_quadrado_primo/resultados/p10_p17_p18_espectro_resolucao_2026-05-10.md | e71b06607af07040844700237c87b6b080f7acf8b0d40891d5fdfefdd8caa015 | 2026-08-11T00:00:00-03:00 |
| CCL-P11 | obsidian | research/linhagens/ccl/CCL-p11.md | validada | legacy/brain/concluidas/relacao_quadrado_primo/resultados/p11_goldbach_quadratico_2026-05-10.md | 4fc377df7f26eb0f5988754e7c75c460faf831860ee1ec0420c669630a7895e8 | 2026-08-11T00:00:00-03:00 |
| CCL-P13 | obsidian | research/linhagens/ccl/CCL-p13.md | validada | legacy/brain/concluidas/relacao_quadrado_primo/resultados/p13_inversao_p9_2026-05-10.md | b85b81ca4a7e88a0b34da194586eaf23cc47ef730edb39356bb35ce557596426 | 2026-08-11T00:00:00-03:00 |
| CCL-P14 | obsidian | research/linhagens/ccl/CCL-p14.md | validada | legacy/brain/concluidas/relacao_quadrado_primo/resultados/p14_ponte_crt_2026-05-10.md | 3503ae3419c7f496b04e10266af119b7a5eb0984ec04589f3a104421d84d42da | 2026-08-11T00:00:00-03:00 |
| CCL-P15 | obsidian | research/linhagens/ccl/CCL-p15.md | validada | legacy/brain/concluidas/relacao_quadrado_primo/resultados/p15_p16_c2_t3_escala_2026-05-10.md | d8e1067f9e06fa063d2ec309083478dbd670b0e199e475042122c5f0309cd5fa | 2026-08-11T00:00:00-03:00 |
| CCL-P9 | obsidian | research/linhagens/ccl/CCL-p9.md | validada | legacy/brain/concluidas/relacao_quadrado_primo/resultados/p9_deep_gap_sqfree_2026-05-10.md | 8bc13a2546c70aa0c007adf93d927862f0df320ac6b019c4ab60e89873f467c1 | 2026-08-11T00:00:00-03:00 |
| CCL-PROVA-P3-P7-2026-05-09 | obsidian | research/linhagens/ccl/CCL-prova-p3-p7-2026-05-09.md | validada | legacy/brain/concluidas/relacao_quadrado_primo/resultados/prova_p3_p7_2026-05-09.md | a9b729e6c661400d4069be09a6f16e589ffa8b4b5601a493a4578000c4e80902 | 2026-08-11T00:00:00-03:00 |
| CCL-PROVA-P5-P6-2026-05-09 | obsidian | research/linhagens/ccl/CCL-prova-p5-p6-2026-05-09.md | validada | legacy/brain/concluidas/relacao_quadrado_primo/resultados/prova_p5_p6_2026-05-09.md | a46f089ea2ede39f95c7ace08a63c9fc1a975d648fea83655ca604adedeb6cc5 | 2026-08-11T00:00:00-03:00 |
| CCL-PROVA-P9-P12-2026-05-09 | obsidian | research/linhagens/ccl/CCL-prova-p9-p12-2026-05-09.md | validada | legacy/brain/concluidas/relacao_quadrado_primo/resultados/prova_p9_p12_2026-05-09.md | 78bc0e43d06df68936932746245fec18cd8f293aae28be4b5fc7696e639b1679 | 2026-08-11T00:00:00-03:00 |
| CCL-Q2310-PRIMOS-SQUAREFREE-2026-05-09 | obsidian | research/linhagens/ccl/CCL-q2310-primos-squarefree-2026-05-09.md | validada | legacy/brain/concluidas/relacao_quadrado_primo/resultados/q2310_primos_squarefree_2026-05-09.md | c680e8f5f4208f57f59601735a3fa1d5a9e063e7cf426cd7c6138d62154b4690 | 2026-08-11T00:00:00-03:00 |
| CCL-RESIDUAL-PROJECOES-QPRIMORIAL-2026-05-09 | obsidian | research/linhagens/ccl/CCL-residual-projecoes-qprimorial-2026-05-09.md | validada | legacy/brain/concluidas/relacao_quadrado_primo/resultados/residual_projecoes_qprimorial_2026-05-09.md | df7fa2e3b56999a866b20935241003d934d8ea8cde4bf4ebef454c8def261dbf | 2026-08-11T00:00:00-03:00 |
| CCL-SINTESE-EXPERIMENTAL | obsidian | research/linhagens/ccl/CCL-sintese-experimental.md | validada | legacy/brain/concluidas/relacao_quadrado_primo/resultados/sintese_experimental.md | ddb60164137efcf6c8f3071e856756ae1967f9100196e2ffa6125cc1b8d5785d | 2026-08-11T00:00:00-03:00 |
| CCL-VALIDACAO-CONTRIBUICAO-CODEX-QUADRADO-PRIMO-2026-0 | obsidian | research/linhagens/ccl/CCL-validacao-contribuicao-codex-quadrado-primo-2026-0.md | validada | legacy/brain/concluidas/relacao_quadrado_primo/resultados/validacao_contribuicao_codex_quadrado_primo_2026-05-09.md | 26c113d7237f2ffe79ac5d9e78c22f0fe78dadf78ac65a2d0c212f7c1f92d166 | 2026-08-11T00:00:00-03:00 |
| CCL-ANALISE-ADERENCIA-FRAMEWORK | obsidian | research/linhagens/ccl/CCL-analise-aderencia-framework.md | validada | legacy/brain/concluidas/teoria_unificada/analise_aderencia_framework.md | 6a69c56ca01bf65b34b226faccbe0d992c9c4505ffcf4ec046b61ba9748e02b8 | 2026-08-11T00:00:00-03:00 |
| CCL-ANALISE-GAP-RIGIDEZ | obsidian | research/linhagens/ccl/CCL-analise-gap-rigidez.md | validada | legacy/brain/concluidas/teoria_unificada/analise_gap_rigidez.md | 1494eaabf64f642bf3803ba33e5641446d927104a3237cdff0f3c6887fb4f657 | 2026-08-11T00:00:00-03:00 |
| CCL-VALIDACAO-COMPILADO-RH | obsidian | research/linhagens/ccl/CCL-validacao-compilado-rh.md | validada | legacy/brain/concluidas/teoria_unificada/validacao_compilado_rh.md | 0a601d14f821df158f3bffa63ebcc83dca937db201bcf9529e1d7ec62a90f53e | 2026-08-11T00:00:00-03:00 |
| CCL-LOG-PESQUISA | obsidian | research/linhagens/ccl/CCL-log-pesquisa.md | validada | legacy/brain/concluidas/coordenadas_primoriais/LOG_PESQUISA.md | 19c1dccab7435cfc93ab02dc0b40e3e90873dbc42310d82981b9017e9b6713b5 | 2026-08-11T00:00:00-03:00 |
| CCL-RESUMO | obsidian | research/linhagens/ccl/CCL-resumo.md | validada | legacy/brain/concluidas/coordenadas_primoriais/RESUMO.md | 389f1367b7d5f1332c9a56402d687fd0df1393871c1e946e1f852d96f6ded4d5 | 2026-08-11T00:00:00-03:00 |
| CCL-DERIVACAO-PONTE-MULTIPLICATIVA-ADITIVA | obsidian | research/linhagens/ccl/CCL-derivacao-ponte-multiplicativa-aditiva.md | validada | legacy/brain/concluidas/coordenadas_primoriais/derivacao_ponte_multiplicativa_aditiva.md | 35c2ecf4a5ae6b6f6bdb04b0bfa600ee1c2f00a9bde3fd8a93abce65c7cee2ed | 2026-08-11T00:00:00-03:00 |
| CCL-C10-ASSINATURA-HIPERPLANOS-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c10-assinatura-hiperplanos-2026-05-10.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c10_assinatura_hiperplanos_2026-05-10.md | 93034553265261a7f65da550a195e569a08ebaa289791da7e11af3b4099491a4 | 2026-08-11T00:00:00-03:00 |
| CCL-C11-ASSINATURA-PARCIAL-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c11-assinatura-parcial-2026-05-10.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c11_assinatura_parcial_2026-05-10.md | f83a3fac4497d045cc0a4f1afbaa7d3a1436e5adc6ec5083ccbea8cb6a2a0e62 | 2026-08-11T00:00:00-03:00 |
| CCL-C12-ZETA-RESIDUO-CONTROLADO-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c12-zeta-residuo-controlado-2026-05-10.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c12_zeta_residuo_controlado_2026-05-10.md | 839cb18e9bdf0a4d38831b7b38bc04a0407949dd487838bd13934453ce927c91 | 2026-08-11T00:00:00-03:00 |
| CCL-C13-ZETA-JANELAS-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c13-zeta-janelas-2026-05-10.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c13_zeta_janelas_2026-05-10.md | 781d1173a14a669768d5160759c7b70698dca16c19117d9c962d456f5e397452 | 2026-08-11T00:00:00-03:00 |
| CCL-C14-SIGNIFICANCIA-ZETA-RESIDUO-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c14-significancia-zeta-residuo-2026-05-10.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c14_significancia_zeta_residuo_2026-05-10.md | e5b15855bb18364a09425917432677bda8c687b5d36037e5d01d3f956ae766ed | 2026-08-11T00:00:00-03:00 |
| CCL-C15-PREDICAO-PARCIAL-GAPS-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c15-predicao-parcial-gaps-2026-05-10.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c15_predicao_parcial_gaps_2026-05-10.md | 91404a6e3230d83c048d8909e9958ed52f824c1b26b98165297416e91540e99d | 2026-08-11T00:00:00-03:00 |
| CCL-C16-PREDICAO-MULTIESCALA-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c16-predicao-multiescala-2026-05-10.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c16_predicao_multiescala_2026-05-10.md | 8f0819b74c2d4d7f11c5dc1cddc06a4a9534d6cb534fb84a1597a1884921d287 | 2026-08-11T00:00:00-03:00 |
| CCL-C17-HISTOGRAMA-HIERARQUICO-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c17-histograma-hierarquico-2026-05-10.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c17_histograma_hierarquico_2026-05-10.md | e520da648c5d14e75fcc86923365129cb3521f93dac2d5eeed3b53354ebfb701 | 2026-08-11T00:00:00-03:00 |
| CCL-C18-SPOKE-DEAD-5M-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c18-spoke-dead-5m-2026-05-10.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c18_spoke_dead_5m_2026-05-10.md | 6fd53677ea05ce95684c591d3409b2248292ada13bbf1dcbde8fbcd78f28cbdc | 2026-08-11T00:00:00-03:00 |
| CCL-C19-SPOKE-DEAD-10M-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c19-spoke-dead-10m-2026-05-10.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c19_spoke_dead_10m_2026-05-10.md | 36baff9227d2f429b70e0278b358405f573dd628ce0d101f8e10ec032b6addb5 | 2026-08-11T00:00:00-03:00 |
| CCL-C20-CURVA-SATURACAO-10M-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c20-curva-saturacao-10m-2026-05-10.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c20_curva_saturacao_10m_2026-05-10.md | 58d66fd29ca94fd9a77adddd8f06a1758617da907622f25b6347dc8f2f300ea3 | 2026-08-11T00:00:00-03:00 |
| CCL-C21-CUSTO-BENEFICIO-10M-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c21-custo-beneficio-10m-2026-05-10.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c21_custo_beneficio_10m_2026-05-10.md | 2bf88f9ab4e84ea5a45c0328250a7f713970845372458ccd713a6ac74bc5fdef | 2026-08-11T00:00:00-03:00 |
| CCL-C22-TRANSFERENCIA-TEMPORAL-10M-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c22-transferencia-temporal-10m-2026-05-10.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c22_transferencia_temporal_10m_2026-05-10.md | a7deb9eb2945f976de9150e5b88c3aa4d1d463fc6f9af6afa97dee9e034e7f41 | 2026-08-11T00:00:00-03:00 |
| CCL-C23-BITS-POR-HIPERPLANO-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c23-bits-por-hiperplano-2026-05-10.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c23_bits_por_hiperplano_2026-05-10.md | 9439be576ff2d1e900509ca79d425895af45f603395ea10b2c4f7c554f97f07f | 2026-08-11T00:00:00-03:00 |
| CCL-C24-BITS-POR-HIPERPLANO-50M-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c24-bits-por-hiperplano-50m-2026-05-10.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c24_bits_por_hiperplano_50m_2026-05-10.md | 1113a0066045a1e3d0b291eac2502792ec653beb68c7f03a181b7fd7a7f1ebf1 | 2026-08-11T00:00:00-03:00 |
| CCL-C25-Q-FIXO-VS-PROPORCIONAL-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c25-q-fixo-vs-proporcional-2026-05-10.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c25_q_fixo_vs_proporcional_2026-05-10.md | 71d448608b0654dd2650a4f4bf38333848686fbd6416d6dd8dd2195d65e13ac4 | 2026-08-11T00:00:00-03:00 |
| CCL-C26-ALPHA-FIXO-10M-50M-2026-05-12 | obsidian | research/linhagens/ccl/CCL-c26-alpha-fixo-10m-50m-2026-05-12.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c26_alpha_fixo_10m_50m_2026-05-12.md | 1fe6eea0eb0311dc5798608c02a0ee5dc01d865acf72b8345f50c116e364129e | 2026-08-11T00:00:00-03:00 |
| CCL-C27-CURVA-I-ALPHA-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c27-curva-i-alpha-2026-05-13.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c27_curva_i_alpha_2026-05-13.md | 6abc92152ac47a466bd2fffdec6f60ba3695665cac7e2a1d5a0b8297510d72b9 | 2026-08-11T00:00:00-03:00 |
| CCL-C28-NORMALIZACAO-ASSINATURA-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c28-normalizacao-assinatura-2026-05-13.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c28_normalizacao_assinatura_2026-05-13.md | 3ae53d25d29cfca89a4f7fb324e93b0aa16abc6d4534ec352850c66b6c711b70 | 2026-08-11T00:00:00-03:00 |
| CCL-C29-GAPS-MASK8-CURVA-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c29-gaps-mask8-curva-2026-05-13.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c29_gaps_mask8_curva_2026-05-13.md | 89e40e0426d639a0482de2cad4f36a59d56b23182bd69c51ae7140c149ce0f9b | 2026-08-11T00:00:00-03:00 |
| CCL-C30-CUSTO-BENEFICIO-ESTADOS-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c30-custo-beneficio-estados-2026-05-13.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c30_custo_beneficio_estados_2026-05-13.md | 4a514a3dbf39a915428280549a61f41cffb30c072b2196f4206fb5019ec1f66f | 2026-08-11T00:00:00-03:00 |
| CCL-C31-ESTABILIDADE-JANELAS-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c31-estabilidade-janelas-2026-05-13.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c31_estabilidade_janelas_2026-05-13.md | 38312b871da6c1cf651b2ed53c330e2219e74646596d8572adf12cc4f2423991 | 2026-08-11T00:00:00-03:00 |
| CCL-C32-PREDICAO-GAPS-OOS-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c32-predicao-gaps-oos-2026-05-13.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c32_predicao_gaps_oos_2026-05-13.md | d1d53f2f51310fdd08257ebea1d2c72e3be1013bd4ae96a02e3e1c994608724d | 2026-08-11T00:00:00-03:00 |
| CCL-C33-SENSIBILIDADE-SUAVIZACAO-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c33-sensibilidade-suavizacao-2026-05-13.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c33_sensibilidade_suavizacao_2026-05-13.md | 29d6c1faf329728ec933de0305f74c571f1e7f59e0dc68320089f50f4cfdcee7 | 2026-08-11T00:00:00-03:00 |
| CCL-C34-FOLDS-ALTERNATIVOS-OOS-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c34-folds-alternativos-oos-2026-05-13.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c34_folds_alternativos_oos_2026-05-13.md | b3ea64f1f151089e3176a286e8d9e357af66cd7f535d141b520e4f993b32253a | 2026-08-11T00:00:00-03:00 |
| CCL-C35-REPRODUCAO-200M-BLOCOS-PARIDADE-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c35-reproducao-200m-blocos-paridade-2026-05-13.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c35_reproducao_200m_blocos_paridade_2026-05-13.md | 28fa44ff35c5dea473c46297a94effb9e279e15f27ba7ef9451028d7535dad1e | 2026-08-11T00:00:00-03:00 |
| CCL-C36-GENERALIZACAO-TEMPORAL-200M-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c36-generalizacao-temporal-200m-2026-05-13.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c36_generalizacao_temporal_200m_2026-05-13.md | 17583521db2f8a2a08d3f1b81ae90af952abc6f437246ee606fa8bc7cf884ad8 | 2026-08-11T00:00:00-03:00 |
| CCL-C37-DEGRADACAO-JANELAS-POSTERIORES-200M-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c37-degradacao-janelas-posteriores-200m-2026-05-13.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c37_degradacao_janelas_posteriores_200m_2026-05-13.md | e8e724878736a0cc507355d3e558e7ba94e6a4f91638271ff0a683879ed89c10 | 2026-08-11T00:00:00-03:00 |
| CCL-C38-TREINO-FIXO-VS-DESLIZANTE-200M-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c38-treino-fixo-vs-deslizante-200m-2026-05-13.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c38_treino_fixo_vs_deslizante_200m_2026-05-13.md | ead2188ebb304b1af0c0fa4b9200ce7f76a9fd3e655bd1f2dadb03e6ca47cf3b | 2026-08-11T00:00:00-03:00 |
| CCL-C39-DECOMPOSICAO-PRIOR-CONTADORES-200M-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c39-decomposicao-prior-contadores-200m-2026-05-13.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c39_decomposicao_prior_contadores_200m_2026-05-13.md | 42f43baee951aaca51c0cb1a678ac5e9544651b59836e14be64c97e92eabd974 | 2026-08-11T00:00:00-03:00 |
| CCL-C40-HORIZONTE-MEMORIA-TEMPORAL-200M-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c40-horizonte-memoria-temporal-200m-2026-05-13.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c40_horizonte_memoria_temporal_200m_2026-05-13.md | b7eefb8f45c594959ef1659c90b31e54db782cd38b4ba908f925869f66872df3 | 2026-08-11T00:00:00-03:00 |
| CCL-C41-HORIZONTE-5-10-300M-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c41-horizonte-5-10-300m-2026-05-13.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c41_horizonte_5_10_300m_2026-05-13.md | 0bd3aab62d798bf5e7633fef4945d85c71135253a0912ed1d7e77b5e6b176cdb | 2026-08-11T00:00:00-03:00 |
| CCL-C42-SENSIBILIDADE-ALPHA-5-10-300M-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c42-sensibilidade-alpha-5-10-300m-2026-05-13.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c42_sensibilidade_alpha_5_10_300m_2026-05-13.md | 276812a38c346173b0bc927ceed477ebda4a1a4aacfead9a04d7baf1d9bcd054 | 2026-08-11T00:00:00-03:00 |
| CCL-C43-MAPA-TRANSICAO-ALPHA-300M-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c43-mapa-transicao-alpha-300m-2026-05-13.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c43_mapa_transicao_alpha_300m_2026-05-13.md | 95fc92361660b38ebeda815188f431976ce6694ef1a247eeb30d90c32c3d8e4b | 2026-08-11T00:00:00-03:00 |
| CCL-C44-C46-LOTE1-FRONTEIRA-ALPHA-300M-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c44-c46-lote1-fronteira-alpha-300m-2026-05-13.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c44_c46_lote1_fronteira_alpha_300m_2026-05-13.md | bf342fe3415cb616975c300c9855fda7d211b778c66e89a50400d272407a46d8 | 2026-08-11T00:00:00-03:00 |
| CCL-C50-CONTROLE-NEGATIVO-MASK8-300M-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c50-controle-negativo-mask8-300m-2026-05-14.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c50_controle_negativo_mask8_300m_2026-05-14.md | 17d2362d7d80e42529e131bb50bf5da4b27f445df9f8d697a8d28b37bcb67c16 | 2026-08-11T00:00:00-03:00 |
| CCL-C51-DECOMPOSICAO-MASK8-HORIZONTE-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c51-decomposicao-mask8-horizonte-2026-05-14.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c51_decomposicao_mask8_horizonte_2026-05-14.md | fcf0cae35e781d88c0cedc2bd0ac159fda0abe1d9d3e339a25a63ae7e2baddfd | 2026-08-11T00:00:00-03:00 |
| CCL-C53-APLICAR-C57-ALPHA070-300M-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c53-aplicar-c57-alpha070-300m-2026-05-14.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c53_aplicar_c57_alpha070_300m_2026-05-14.md | 754c9fcd8abbcdf720f523eba9bf834eb30e55118e0b13ccc382d1175b6552f3 | 2026-08-11T00:00:00-03:00 |
| CCL-C55-PONTE-IEXCESSO-T8-T9-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c55-ponte-iexcesso-t8-t9-2026-05-14.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c55_ponte_iexcesso_t8_t9_2026-05-14.md | b6a179828d4a621014f3f1cb26b311691f4d28c81b081186827841c81d272eac | 2026-08-11T00:00:00-03:00 |
| CCL-C60-C57-SEGUNDA-ESCALA-200M-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c60-c57-segunda-escala-200m-2026-05-14.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c60_c57_segunda_escala_200m_2026-05-14.md | 69d726a89aae6da1f631728b83fb45edad0b14a474fd9bfe6b31e4059240784b | 2026-08-11T00:00:00-03:00 |
| CCL-C62-C57-SEGUNDA-ESCALA-ALPHA0675-200M-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c62-c57-segunda-escala-alpha0675-200m-2026-05-14.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c62_c57_segunda_escala_alpha0675_200m_2026-05-14.md | b499ab33d6f64924e528d608f8f060566c7c7bec8b7079e3aef1a663563e4153 | 2026-08-11T00:00:00-03:00 |
| CCL-C65-FULL-DATA-AGREGADO-200M-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c65-full-data-agregado-200m-2026-05-14.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c65_full_data_agregado_200m_2026-05-14.md | 2f61930e3beddd1c7f212980ca62fa5dc27b72f6145042428af024af234a5d3d | 2026-08-11T00:00:00-03:00 |
| CCL-C67-CONTROLE-ALEATORIO-AGREGADO-200M-ALPHA0675-202 | obsidian | research/linhagens/ccl/CCL-c67-controle-aleatorio-agregado-200m-alpha0675-202.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c67_controle_aleatorio_agregado_200m_alpha0675_2026-05-14.md | 9a3ff99e3dded0275fad971d185c23ccd2baf1808886584bb8a8e1c387602af6 | 2026-08-11T00:00:00-03:00 |
| CCL-C68-CONTROLE-ALEATORIO-AGREGADO-200M-ALPHA070-2026 | obsidian | research/linhagens/ccl/CCL-c68-controle-aleatorio-agregado-200m-alpha070-2026.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c68_controle_aleatorio_agregado_200m_alpha070_2026-05-14.md | ba05358ae4df42e6ab789c312655bff19f9ee8a28e46fe84fb5d0b11ccbe504a | 2026-08-11T00:00:00-03:00 |
| CCL-C69-CONTROLE-ALEATORIO-AGREGADO-300M-ALPHA0675-202 | obsidian | research/linhagens/ccl/CCL-c69-controle-aleatorio-agregado-300m-alpha0675-202.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c69_controle_aleatorio_agregado_300m_alpha0675_2026-05-14.md | 65174d66323ff7e413827e654d2108951e8e0a4ad4a2cd0c569b189b30ceddfb | 2026-08-11T00:00:00-03:00 |
| CCL-C70-CONTROLE-ALEATORIO-AGREGADO-300M-ALPHA070-2026 | obsidian | research/linhagens/ccl/CCL-c70-controle-aleatorio-agregado-300m-alpha070-2026.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c70_controle_aleatorio_agregado_300m_alpha070_2026-05-14.md | a298596234dc43780ad90e07a47a7a187ee30974eaf265a3e666cec4fc54b596 | 2026-08-11T00:00:00-03:00 |
| CCL-C73-CONTROLE-PRIOR-GAP-BIN-200M-ALPHA0675-2026-05- | obsidian | research/linhagens/ccl/CCL-c73-controle-prior-gap-bin-200m-alpha0675-2026-05-.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c73_controle_prior_gap_bin_200m_alpha0675_2026-05-15.md | eab61016fded3fc7a026cc78477469570ca1f0de40d7b87a8fd1613e7aaa92f2 | 2026-08-11T00:00:00-03:00 |
| CCL-C74-CONTROLE-PRIOR-GAP-BIN-300M-ALPHA0675-2026-05- | obsidian | research/linhagens/ccl/CCL-c74-controle-prior-gap-bin-300m-alpha0675-2026-05-.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c74_controle_prior_gap_bin_300m_alpha0675_2026-05-15.md | e71980ba7892af2f27e0790d781e430b7ae52c3d532019c4b2e33cc10598f6cc | 2026-08-11T00:00:00-03:00 |
| CCL-C52-SINTESE-ROTA-ASSINATURA-INFORMACIONAL-2026-05- | obsidian | research/linhagens/ccl/CCL-c52-sintese-rota-assinatura-informacional-2026-05-.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c52_sintese_rota_assinatura_informacional_2026-05-14.md | f3484f194e0e9358ed63dfc9131173774fd73895fdf15b0f888d03badc71196e | 2026-08-11T00:00:00-03:00 |
| CCL-C56-INFORMACAO-OPERACIONAL-CONTROLADA-V1-2026-05-1 | obsidian | research/linhagens/ccl/CCL-c56-informacao-operacional-controlada-v1-2026-05-1.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c56_informacao_operacional_controlada_v1_2026-05-14.md | 950cb83f8abda5de53033cb303024a44523201d2f3a70eb94e2f62f3c1ecd0b5 | 2026-08-11T00:00:00-03:00 |
| CCL-C57-PROTOCOLO-ASSINATURAS-CONTROLADAS-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c57-protocolo-assinaturas-controladas-2026-05-14.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c57_protocolo_assinaturas_controladas_2026-05-14.md | f144789ac8948cbd46cf02cbca390d485b999dca927722605b7c961a682e0829 | 2026-08-11T00:00:00-03:00 |
| CCL-C58-AUDITORIA-R3-PARCIAL-MASK8-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c58-auditoria-r3-parcial-mask8-2026-05-14.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c58_auditoria_r3_parcial_mask8_2026-05-14.md | c3f0140e2a6646c691763aec0f0f6e7e5cda71f4ea0c597c4584dd05c02c19f9 | 2026-08-11T00:00:00-03:00 |
| CCL-C63-AUDITORIA-R3-DUAS-ESCALAS-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c63-auditoria-r3-duas-escalas-2026-05-14.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c63_auditoria_r3_duas_escalas_2026-05-14.md | 77db1808ffb203d492c32e59d73966dd78304410ab9f76d31852062881669bca | 2026-08-11T00:00:00-03:00 |
| CCL-C64-CONTROLE-LOCAL-WINDOW-SPOKE-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c64-controle-local-window-spoke-2026-05-14.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c64_controle_local_window_spoke_2026-05-14.md | 19834d709bd84f013d870a86ad74a331ba1dbfbe3823b556d3eb4e497ffdabe9 | 2026-08-11T00:00:00-03:00 |
| CCL-C66-AUDITAR-CONTROLE-ESPERADO-VS-SEEDS-50M-2026-05 | obsidian | research/linhagens/ccl/CCL-c66-auditar-controle-esperado-vs-seeds-50m-2026-05.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c66_auditar_controle_esperado_vs_seeds_50m_2026-05-14.md | cf1afa48a8f5e5e559537a1976970096d638ca51f9c7056d533f4b32dd0f4676 | 2026-08-11T00:00:00-03:00 |
| CCL-C71-AUDITORIA-R3-FULL-DATA-AGREGADO-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c71-auditoria-r3-full-data-agregado-2026-05-14.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c71_auditoria_r3_full_data_agregado_2026-05-14.md | 0d89829073da9bc73619d9b1e7bda290c303bc3608f069b14640e793c1e00307 | 2026-08-11T00:00:00-03:00 |
| CCL-C72-CONSOLIDADO-FULL-DATA-AGREGADO-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c72-consolidado-full-data-agregado-2026-05-14.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c72_consolidado_full_data_agregado_2026-05-14.md | cb6714cd8182d5774eb2cc616ade243f5c9bbc614316bb726040b9339fb33c62 | 2026-08-11T00:00:00-03:00 |
| CCL-C72-SINTESE-PUBLICAVEL-R3-FULL-DATA-AGREGADO-2026- | obsidian | research/linhagens/ccl/CCL-c72-sintese-publicavel-r3-full-data-agregado-2026-.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/c72_sintese_publicavel_r3_full_data_agregado_2026-05-14.md | 4a432683491b64300efc493a1b99de4cd9650df9c19023fa62b0564c205c83b3 | 2026-08-11T00:00:00-03:00 |
| CCL-NOTACAO-CONTADORES-PRIMORIAIS-V1 | obsidian | research/linhagens/ccl/CCL-notacao-contadores-primoriais-v1.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/notacao_contadores_primoriais_v1.md | 865bcd0d332c19b2844a9f6c9eeca6a0b125e150701312c7285230fdc69fd0b6 | 2026-08-11T00:00:00-03:00 |
| CCL-SINTESE-CONTADORES-PRIMORIAIS-V1 | obsidian | research/linhagens/ccl/CCL-sintese-contadores-primoriais-v1.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/sintese_contadores_primoriais_v1.md | 64f87b51b748299683d84aababe55c52aeea13325042b07b06783faeac013292 | 2026-08-11T00:00:00-03:00 |
| CCL-TEOREMA-ASSINATURA-PARCIAL-V1 | obsidian | research/linhagens/ccl/CCL-teorema-assinatura-parcial-v1.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/teorema_assinatura_parcial_v1.md | 4cc2f54cf4a9cdde45d69b82eb9bed7813cc14a640a9ecbd2ac87cb9f5173075 | 2026-08-11T00:00:00-03:00 |
| CCL-TEOREMA-CASCATA-EXATA-V1 | obsidian | research/linhagens/ccl/CCL-teorema-cascata-exata-v1.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/teorema_cascata_exata_v1.md | 9290e90d3a2c1a681f6a8b1ae7995867cda39bc9b2bb2d64e2692b24ddeb5c42 | 2026-08-11T00:00:00-03:00 |
| CCL-TEOREMA-COMPLEMENTO-HIPERPLANOS-V1 | obsidian | research/linhagens/ccl/CCL-teorema-complemento-hiperplanos-v1.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/teorema_complemento_hiperplanos_v1.md | 2d4de369b7fddaacf1243ee3e4ecc3de529d9a7a198f5b7141041aee023a17e1 | 2026-08-11T00:00:00-03:00 |
| CCL-TEOREMA-CUSTO-INFORMACIONAL-V1 | obsidian | research/linhagens/ccl/CCL-teorema-custo-informacional-v1.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/teorema_custo_informacional_v1.md | 1a7ea6c7fb08e27fdbee0e0798aecc979b1502b17e3ce5415420beca70a5fef2 | 2026-08-11T00:00:00-03:00 |
| CCL-TEOREMA-ENTROPIA-ASSINATURA-PARCIAL-V1 | obsidian | research/linhagens/ccl/CCL-teorema-entropia-assinatura-parcial-v1.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/teorema_entropia_assinatura_parcial_v1.md | feac1cacddbc0be97c6f55ce7870e29bd72e3e6443b998ba2a801b262a9b58bf | 2026-08-11T00:00:00-03:00 |
| CCL-TEOREMA-ROTACAO-HIPERPLANOS-V1 | obsidian | research/linhagens/ccl/CCL-teorema-rotacao-hiperplanos-v1.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/teorema_rotacao_hiperplanos_v1.md | c98f00ff87e8142d163478599d328e96e3d053a2b282f947362a3727f24ac9fc | 2026-08-11T00:00:00-03:00 |
| CCL-TEOREMAS-HIPERPLANO-ODOMETRO-V1 | obsidian | research/linhagens/ccl/CCL-teoremas-hiperplano-odometro-v1.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/teoremas_hiperplano_odometro_v1.md | d67b840c7ee219b4278640daa79996e389c8aaefc3cddcce011f5e7b3aefeed4 | 2026-08-11T00:00:00-03:00 |
| CCL-TEOREMA-REFINAMENTO-ASSINATURA-T10-V1 | obsidian | research/linhagens/ccl/CCL-teorema-refinamento-assinatura-t10-v1.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/teorema_refinamento_assinatura_t10_v1.md | 86331a139efdbbf3c69c628da62d3fed1d8cecfa45c3f03ddb93b4c1ecd453c3 | 2026-08-11T00:00:00-03:00 |
| CCL-VALIDACAO-ENTROPIA-ASSINATURA-PARCIAL-2026-05-10 | obsidian | research/linhagens/ccl/CCL-validacao-entropia-assinatura-parcial-2026-05-10.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/validacao_entropia_assinatura_parcial_2026-05-10.md | 49070d01cc03c442cbf01be7681405013191c1e16f52738e1091b9d3bd4a0158 | 2026-08-11T00:00:00-03:00 |
| CCL-VALIDACAO-ROTACAO-COMPLEMENTO-CASCATA-2026-05-10 | obsidian | research/linhagens/ccl/CCL-validacao-rotacao-complemento-cascata-2026-05-10.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/validacao_rotacao_complemento_cascata_2026-05-10.md | cf587eb060d9d95a04a3e4d0980553380118cac783430780f1449fcebd40fe5f | 2026-08-11T00:00:00-03:00 |
| CCL-VALIDACAO-TEOREMA-ASSINATURA-PARCIAL-2026-05-10 | obsidian | research/linhagens/ccl/CCL-validacao-teorema-assinatura-parcial-2026-05-10.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/validacao_teorema_assinatura_parcial_2026-05-10.md | 83ebdb0f00a0f00ed5391e5275eabf641ce81d38a692d097de7735e49bb0bda1 | 2026-08-11T00:00:00-03:00 |
| CCL-VALIDACAO-TEOREMAS-2-3-2026-05-10 | obsidian | research/linhagens/ccl/CCL-validacao-teoremas-2-3-2026-05-10.md | validada | legacy/brain/concluidas/coordenadas_primoriais/resultados/validacao_teoremas_2_3_2026-05-10.md | d2f892f9df204a6c34513007669a75a7c0839086ce11c97bf9dc3fe4a39d7e92 | 2026-08-11T00:00:00-03:00 |
| KUM-01-TOPOLOGIA-P-ADICA-KUMMER | obsidian | research/linhagens/kum/KUM-01-topologia-p-adica-kummer.md | preparada | legacy/labs/crivagem_kummer_altas_dimensoes/01_topologia_p_adica_kummer.md | 8dccb7c6a398ed997bf02bbc095988428ffeebc70ee7c67a4b707586ebe27765 | 2026-08-14T00:00:00-03:00 |
| KUM-LOG-PESQUISA | obsidian | research/linhagens/kum/KUM-log-pesquisa.md | preparada | legacy/labs/crivagem_kummer_altas_dimensoes/LOG_PESQUISA.md | 34efda7f9b2838bfe94a2c3de27baf5053dec67f2d4f30c27513f4a505ae775d | 2026-08-14T00:00:00-03:00 |
| CES-N-001 | obsidian | research/linhagens/ces/CES-N-001.md | preparada | legacy/labs/curvas_elipticas_schoof/pesquisa/lab/notas/N-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md | 6abde4423378382198996ba0d1b558da9928f695917af56b78fe04bb5faaf00d | 2026-08-14T00:00:00-03:00 |
| CES-AUDITORIA-M2-EC-2026-05-19 | obsidian | research/linhagens/ces/CES-auditoria-m2-ec-2026-05-19.md | preparada | legacy/labs/curvas_elipticas_schoof/resultados/auditoria_m2_ec_2026-05-19.md | 9d129774652b196561bc01164374e3aab8cd1ec7229d35adba1e156379819dfe | 2026-08-14T00:00:00-03:00 |
| CES-COMPILADO-DESCOBERTAS | obsidian | research/linhagens/ces/CES-compilado-descobertas.md | preparada | legacy/labs/curvas_elipticas_schoof/COMPILADO_DESCOBERTAS.md | 642c80fedc9b7af5e436340db6019b832f4ba739f145d5263e0e7c689d3ac841 | 2026-08-14T00:00:00-03:00 |
| CES-MOTOR-SEA-CM-KERNEL | obsidian | research/linhagens/ces/CES-motor-sea-cm-kernel.md | preparada | legacy/labs/curvas_elipticas_schoof/MOTOR_SEA_CM_KERNEL.md | 4bbeb474393d742de200a655bfb6dc79b80d7f485a2e8939575bffa2c851556f | 2026-08-14T00:00:00-03:00 |
| CES-R3-REVIEW | obsidian | research/linhagens/ces/CES-r3-review.md | preparada | legacy/labs/curvas_elipticas_schoof/R3_REVIEW.md | 47ccf9ec23eb8a44a5a645fcd065a711d44ef910cc74028c1306a754dcbb48e6 | 2026-08-14T00:00:00-03:00 |
| CES-RELATORIO-FINAL-ECDLP-PATTERNS | obsidian | research/linhagens/ces/CES-relatorio-final-ecdlp-patterns.md | preparada | legacy/labs/curvas_elipticas_schoof/RELATORIO_FINAL_ECDLP_PATTERNS.md | 6f7e2c27b47d8e3918b22376cac33ad16d5dcac7d2cc1c33f767e6b6225fc2e3 | 2026-08-14T00:00:00-03:00 |
| CES-RESULTADOS-CURVE-PROFILES-2026-05-18 | obsidian | research/linhagens/ces/CES-resultados-curve-profiles-2026-05-18.md | preparada | legacy/labs/curvas_elipticas_schoof/resultados/resultados_curve_profiles_2026-05-18.md | fb036cd1fad64ed0c006396814a1c0c3a0cadb4253516b19deac8576063ff528 | 2026-08-14T00:00:00-03:00 |
| CES-RESULTADOS-NP-CM-TRANSITION-2026-05-15 | obsidian | research/linhagens/ces/CES-resultados-np-cm-transition-2026-05-15.md | preparada | legacy/labs/curvas_elipticas_schoof/resultados/resultados_np_cm_transition_2026-05-15.md | e8a5dc0dbd87ec597da53fb1a909ac214229e3f7e95a67f21e77e9c4b10c4f4c | 2026-08-14T00:00:00-03:00 |
| CES-RESULTADOS-SCHOOF-256BIT-SECP256K1-2026-05-22 | obsidian | research/linhagens/ces/CES-resultados-schoof-256bit-secp256k1-2026-05-22.md | preparada | legacy/labs/curvas_elipticas_schoof/resultados/resultados_schoof_256bit_secp256k1_2026-05-22.md | b1fb90bd17cffc5b6ddb5f947df2563f8f47c12ba35c6977609db24526c44a77 | 2026-08-14T00:00:00-03:00 |
| CES-RESULTADOS | obsidian | research/linhagens/ces/CES-resultados.md | preparada | legacy/labs/curvas_elipticas_schoof/RESULTADOS.md | faeb7f914b21deb82d0286245ff5ca43770c58d4e1761660a2c447b7a0665a4a | 2026-08-14T00:00:00-03:00 |
| CES-SECP256K1-FLINT-256BIT | obsidian | research/linhagens/ces/CES-secp256k1-flint-256bit.md | preparada | legacy/labs/curvas_elipticas_schoof/resultados/secp256k1_flint_256bit.md | b36e93cd4f048482ec0c69858c7cf0cd3ec554d6eaf3734abf34ba71b4234b95 | 2026-08-14T00:00:00-03:00 |
| CES-SINTESE-E-PROXIMOS-PASSOS | obsidian | research/linhagens/ces/CES-sintese-e-proximos-passos.md | preparada | legacy/labs/curvas_elipticas_schoof/SINTESE_E_PROXIMOS_PASSOS.md | 84c2fd9e2e2cd0a40cd9969a63ae3ca06b84d446d1b728f1ec3609e39a0efc36 | 2026-08-14T00:00:00-03:00 |
| CES-VERIFY-R09-WALL-RESULTADO | obsidian | research/linhagens/ces/CES-verify-r09-wall-resultado.md | preparada | legacy/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md | 62a1e2b203458f32eda4da9353ba8fad22d19d2571914f088ab53e36cef34549 | 2026-08-14T00:00:00-03:00 |
| ICG-B-002 | obsidian | research/linhagens/icg/ICG-B-002.md | preparada | legacy/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-002-hazard-informacional-proximo-primo.md | 51b490d95656dc0becc69f30d94b5ffbdccfc206f7766c91da6f1ecca681748b | 2026-08-14T00:00:00-03:00 |
| ICG-B-003 | obsidian | research/linhagens/icg/ICG-B-003.md | preparada | legacy/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-003-e6-varredura-y-pipeline-original.md | 17dca15ae7625a37074674028e09949ce4abc6de377070f265e38b4310a59172 | 2026-08-14T00:00:00-03:00 |
| ICG-B-004 | obsidian | research/linhagens/icg/ICG-B-004.md | preparada | legacy/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-004-e7-primos-versus-p2.md | 12b333c6bc6da6e8c3d18627074364d75bd7a5f6e6811ac214ffcd9dd167bb1e | 2026-08-14T00:00:00-03:00 |
| ICG-B-005 | obsidian | research/linhagens/icg/ICG-B-005.md | preparada | legacy/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-005-ponte-fatoracao-um-sobre-log.md | 2bf83ebea6f30ed8ef62d75e14f900b54e8a86fbbbc0d9a2275e599b997ec949 | 2026-08-14T00:00:00-03:00 |
| ICG-N-001 | obsidian | research/linhagens/icg/ICG-N-001.md | preparada | legacy/labs/informacao_crivo_gaps/pesquisa/lab/notas/N-001-precedencia-mask8-informacao-gaps.md | 1cc8ccd74dad4b7f04688f97e89f49ba99d60b22cc3f449dd5db320c0c2aaf9d | 2026-08-14T00:00:00-03:00 |
| ICG-N-002 | obsidian | research/linhagens/icg/ICG-N-002.md | preparada | legacy/labs/informacao_crivo_gaps/pesquisa/lab/notas/N-002-hazard-informacional-proximo-primo.md | 1f8be012c01665ff39123ccd6deade9bbc5de63973eef896106b86953e636d96 | 2026-08-14T00:00:00-03:00 |
| ICG-N-003 | obsidian | research/linhagens/icg/ICG-N-003.md | preparada | legacy/labs/informacao_crivo_gaps/pesquisa/lab/notas/N-003-e6-varredura-y-pipeline-original.md | 83af005473e1b9eb957f38abb8d30f11ca6aa51f0fb633b9325d98a094c0cb37 | 2026-08-14T00:00:00-03:00 |
| ICG-N-004 | obsidian | research/linhagens/icg/ICG-N-004.md | preparada | legacy/labs/informacao_crivo_gaps/pesquisa/lab/notas/N-004-e7-primos-versus-p2.md | 96684e40e4365c87a05c36566d10e57d3181aa75ed0623d735ed016e780bc14c | 2026-08-14T00:00:00-03:00 |
| LGB-GAITSGORY-CONEXAO | obsidian | research/linhagens/lgb/LGB-gaitsgory-conexao.md | preparada | legacy/labs/langlands_geometric_bridge/gaitsgory_conexao.md | 9666b3abe5133842825fb786ca9111b566434be6b9a460fba68ceef5f063c6fa | 2026-08-14T00:00:00-03:00 |
| LGB-IMPACTO-GAITSGORY-COMPLETO | obsidian | research/linhagens/lgb/LGB-impacto-gaitsgory-completo.md | preparada | legacy/labs/langlands_geometric_bridge/impacto_gaitsgory_completo.md | 4d79d2dc33088cdde3dd0c38b211d6df9e44c7a506cd614d309fbad251d4aae5 | 2026-08-14T00:00:00-03:00 |
| LGB-LANGLANDS-ROSETTA-STONE | obsidian | research/linhagens/lgb/LGB-langlands-rosetta-stone.md | preparada | legacy/labs/langlands_geometric_bridge/teorias/langlands_rosetta_stone.md | c4053faa0bb8f025437b880a14be404422b876ef9a46ce0ab378321c6fda9c9a | 2026-08-14T00:00:00-03:00 |
| GEA-01-HIPOTESE-ESPECTRAL-ANEIS | obsidian | research/linhagens/gea/GEA-01-hipotese-espectral-aneis.md | preparada | legacy/labs/generalizacao_espectral_algebrica/01_hipotese_espectral_aneis.md | a8c84f9410a00423ea4f63c713daf2014e1f8ca17e256a31a60fbb7b6fc99a15 | 2026-08-15T00:00:00-03:00 |
| GRC-01-MODELO-RUIDO-K-CENTRAL | obsidian | research/linhagens/grc/GRC-01-modelo-ruido-k-central.md | preparada | legacy/labs/generalizacao_ruido_central/01_modelo_ruido_k_central.md | adcffbf209381038b9c3d785b0f846d06492135fa659040d5921227095a8c897 | 2026-08-15T00:00:00-03:00 |
| STV-PROVA-COMPOSICAO-J-2U-V1 | obsidian | research/linhagens/stv/STV-prova-composicao-j-2u-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/prova_composicao_j_2u_v1.md | 97d33199d6d6a8e341a3f4ee1fb29acdd1b1b6101fc4f00e36b2f7362750e21e | 2026-08-15T00:00:00-03:00 |
| STV-PROVA-FIBRAS-DISCRIMINANTE-AB-V1 | obsidian | research/linhagens/stv/STV-prova-fibras-discriminante-ab-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/prova_fibras_discriminante_AB_v1.md | f03ac55118f182679b36bfcf9a0d5c7683bd23039e9e528e0a3ec922bad9d843 | 2026-08-15T00:00:00-03:00 |
| STV-PROVA-MONOMIOS-T5-G1-G2-V1 | obsidian | research/linhagens/stv/STV-prova-monomios-t5-g1-g2-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/prova_monomios_t5_g1_g2_v1.md | 1c6b36cfa91d2db9826c414c8c4c1c39db6fe454c889fbb060715482cb436af7 | 2026-08-15T00:00:00-03:00 |
| STV-PROVA-MONOMIOS-T5-G3-V1 | obsidian | research/linhagens/stv/STV-prova-monomios-t5-g3-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/prova_monomios_t5_g3_v1.md | 7b8a5aaa6a2dd4bed36d964a659b2af64dc5140e8a67685808e5a14b5aaeed36 | 2026-08-15T00:00:00-03:00 |
| STV-NORMALIZACAO-C5-RED-TEAM | obsidian | research/linhagens/stv/STV-normalizacao-c5-red-team.md | preparada | legacy/labs/sato_tate_vertical_cliques/red_team/normalizacao_c5_red_team.md | 1c4dc4f84bf36056962f3b7e528612f59cc74ce0e0f57c3f2b49725eec13c896 | 2026-08-15T00:00:00-03:00 |
| STV-METRICA-MOD7-T5-RESIDUAL | obsidian | research/linhagens/stv/STV-metrica-mod7-t5-residual.md | preparada | legacy/labs/sato_tate_vertical_cliques/red_team/metrica_mod7_t5_residual.md | 3a83acb23b40d40c715805d1098abd3f46338cc01714830ac0764f89c3da6292 | 2026-08-15T00:00:00-03:00 |
| STV-ANOMALIA-MOD7-RED-TEAM | obsidian | research/linhagens/stv/STV-anomalia-mod7-red-team.md | preparada | legacy/labs/sato_tate_vertical_cliques/red_team/anomalia_mod7_red_team.md | ab8f0bafdd93f98f951e1dce45e5daafc83be2e140724715eb372e651c463fba | 2026-08-15T00:00:00-03:00 |
| STV-RED-TEAM-CADEIA-SUMV-QP-J | obsidian | research/linhagens/stv/STV-red-team-cadeia-sumv-qp-j.md | preparada | legacy/labs/sato_tate_vertical_cliques/red_team/red_team_cadeia_sumV_Qp_J.md | c7f26d78b7a10db6e7dcaf1d5feafdcf372f7126d6a1daa44cdb52e869f3bf4f | 2026-08-15T00:00:00-03:00 |
| STV-NORMALIZACAO-S512-C3-GAMMA-RED-TEAM | obsidian | research/linhagens/stv/STV-normalizacao-s512-c3-gamma-red-team.md | preparada | legacy/labs/sato_tate_vertical_cliques/red_team/normalizacao_s512_c3_gamma_red_team.md | 4bf87b67ccad5234171cd2334ef56ddc9ea149286e0edad33c62a8478b0f5a3f | 2026-08-15T00:00:00-03:00 |
| STV-GAMMA-SRG-RED-TEAM | obsidian | research/linhagens/stv/STV-gamma-srg-red-team.md | preparada | legacy/labs/sato_tate_vertical_cliques/red_team/gamma_srg_red_team.md | 42faf0923e114d85a739fea254d919fe40390b2b64b33449aed382e4251b8f3e | 2026-08-15T00:00:00-03:00 |
| STV-CANCELAMENTOS-RESIDUAIS-T5-LINEAR-RED-TEAM | obsidian | research/linhagens/stv/STV-cancelamentos-residuais-t5-linear-red-team.md | preparada | legacy/labs/sato_tate_vertical_cliques/red_team/cancelamentos_residuais_t5_linear_red_team.md | 3a5843e1e734aef6ff58455f288b5c8e0e87bb263324b8e3d6ab4af43133e3bd | 2026-08-15T00:00:00-03:00 |
| STV-IDENTIDADES-RESIDUAIS-SRG-RED-TEAM | obsidian | research/linhagens/stv/STV-identidades-residuais-srg-red-team.md | preparada | legacy/labs/sato_tate_vertical_cliques/red_team/identidades_residuais_srg_red_team.md | a0d472cf18562ec8362f7db076bd30e9d994eb69ccdd8e99c206464c9d6f4aab | 2026-08-15T00:00:00-03:00 |
| STV-PROVA-LOCAL-R5-R4-RED-TEAM | obsidian | research/linhagens/stv/STV-prova-local-r5-r4-red-team.md | preparada | legacy/labs/sato_tate_vertical_cliques/red_team/prova_local_r5_r4_red_team.md | 320aabb8bf634c15799954b5753aeae860bbbb02a7a87bc4912e750f96bd1a83 | 2026-08-15T00:00:00-03:00 |
| STV-PROVA-R5-R4-LEGENDRE-RED-TEAM | obsidian | research/linhagens/stv/STV-prova-r5-r4-legendre-red-team.md | preparada | legacy/labs/sato_tate_vertical_cliques/red_team/prova_r5_r4_legendre_red_team.md | 1cab8239b12b072ecf5f7b390895619ec3eb831dc887dcb36e0bdfa7091a2f7a | 2026-08-15T00:00:00-03:00 |
| STV-ORBITAS-S3-UV-PAR-GRANDE-RED-TEAM | obsidian | research/linhagens/stv/STV-orbitas-s3-uv-par-grande-red-team.md | preparada | legacy/labs/sato_tate_vertical_cliques/red_team/orbitas_s3_uv_par_grande_red_team.md | 409236b0b18c47773e01b2c9536049327dc790a5a1692c86a119637ef265a5dc | 2026-08-15T00:00:00-03:00 |
| STV-ORBITAS-ANHARMONICAS-UV-PAR-GRANDE-RED-TEAM | obsidian | research/linhagens/stv/STV-orbitas-anharmonicas-uv-par-grande-red-team.md | preparada | legacy/labs/sato_tate_vertical_cliques/red_team/orbitas_anharmonicas_uv_par_grande_red_team.md | 7c093b41d01cffe9739fd919036eacbf722214bff39c4cb863b711999657a6c3 | 2026-08-15T00:00:00-03:00 |
| STV-DECOMPOSICAO-NUCLEOS-X-PAR-GRANDE-RED-TEAM | obsidian | research/linhagens/stv/STV-decomposicao-nucleos-x-par-grande-red-team.md | preparada | legacy/labs/sato_tate_vertical_cliques/red_team/decomposicao_nucleos_x_par_grande_red_team.md | b6f8d5f93c200a6335fa43356851044aaa754d440fc1adccd657db8ce9112acc | 2026-08-15T00:00:00-03:00 |
| STV-PROVA-SOMAS-DUPLAS-KERNEL-X-RED-TEAM | obsidian | research/linhagens/stv/STV-prova-somas-duplas-kernel-x-red-team.md | preparada | legacy/labs/sato_tate_vertical_cliques/red_team/prova_somas_duplas_kernel_x_red_team.md | ee7513cb85ab683bad719dba9006d0b3ea0f2da3e07b4a88b9154324a581a663 | 2026-08-15T00:00:00-03:00 |
| STV-METRICA-NAO-T5-ANOMALIA-MOD7-V1 | obsidian | research/linhagens/stv/STV-metrica-nao-t5-anomalia-mod7-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/red_team/metrica_nao_t5_anomalia_mod7_v1.md | 546593bf826f56afe7bb90c302f2ab7c10414085143f8ad970d7c0dfe0fa7b1f | 2026-08-15T00:00:00-03:00 |
| STV-MAPA-COMPLEMENTO-512-MASKS-V1-BETA | obsidian | research/linhagens/stv/STV-mapa-complemento-512-masks-v1-beta.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v1_beta.md | 37ad801c8ac56b0198c2921a6d899bb7d9003acea028321d8a11108544624b09 | 2026-08-15T00:00:00-03:00 |
| STV-MAPA-COMPLEMENTO-512-MASKS-V2-BETA | obsidian | research/linhagens/stv/STV-mapa-complemento-512-masks-v2-beta.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v2_beta.md | 80ed43f5b53a296c222f9d15a05b55ae0a6de9fb6f308b2232d74922d2523225 | 2026-08-15T00:00:00-03:00 |
| STV-MAPA-COMPLEMENTO-512-MASKS-V3-BETA | obsidian | research/linhagens/stv/STV-mapa-complemento-512-masks-v3-beta.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v3_beta.md | b88e1f07bf259872212221257cd5a18085c551841ffbe4097cde68bc4154e387 | 2026-08-15T00:00:00-03:00 |
| STV-MAPA-COMPLEMENTO-512-MASKS-V4-BETA | obsidian | research/linhagens/stv/STV-mapa-complemento-512-masks-v4-beta.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v4_beta.md | a72a357be1276fd730de7b845c8811eee1ce7054d8c21f3aff83d8e838ef6db6 | 2026-08-15T00:00:00-03:00 |
| STV-MAPA-COMPLEMENTO-512-MASKS-V5-BETA | obsidian | research/linhagens/stv/STV-mapa-complemento-512-masks-v5-beta.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v5_beta.md | 0c056914ba8394f9ec418bc6620583f6341cf4e69547f263003df53d9dd7fa00 | 2026-08-15T00:00:00-03:00 |
| STV-MAPA-COMPLEMENTO-512-MASKS-V6-BETA | obsidian | research/linhagens/stv/STV-mapa-complemento-512-masks-v6-beta.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v6_beta.md | 055a8c7dedd490644649b82f31412c502857c692859447d72773cc8a44b997ec | 2026-08-15T00:00:00-03:00 |
| STV-MAPA-COMPLEMENTO-512-MASKS-V7-BETA | obsidian | research/linhagens/stv/STV-mapa-complemento-512-masks-v7-beta.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v7_beta.md | badb91113823da1631f9b29740b4131c7f8d869e14833bfd5dee0f802689cc2a | 2026-08-15T00:00:00-03:00 |
| STV-MAPA-COMPLEMENTO-512-MASKS-V8-BETA | obsidian | research/linhagens/stv/STV-mapa-complemento-512-masks-v8-beta.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v8_beta.md | aea31251c47f0fca11021fb0ac4f666ce92d2781e44ecfff7b2d1c00a19f1ddc | 2026-08-15T00:00:00-03:00 |
| STV-MAPA-COMPLEMENTO-512-MASKS-V9-BETA | obsidian | research/linhagens/stv/STV-mapa-complemento-512-masks-v9-beta.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v9_beta.md | fa21b1955aced36b9abadc3319f8c5f8272c6e76d4b99ea64c22956729058431 | 2026-08-15T00:00:00-03:00 |
| STV-MAPA-COMPLEMENTO-512-MASKS-V10-BETA | obsidian | research/linhagens/stv/STV-mapa-complemento-512-masks-v10-beta.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v10_beta.md | fc1dc820b022f02eb800f4165a6efaa6ceec36d941dcba2b92c6eb1648e801f2 | 2026-08-15T00:00:00-03:00 |
| STV-MAPA-COMPLEMENTO-512-MASKS-V11-BETA | obsidian | research/linhagens/stv/STV-mapa-complemento-512-masks-v11-beta.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v11_beta.md | 3c841ecc6d2be8dc0791f6be20d8fd99c710a687c8882f405f4c17bfb023e4bc | 2026-08-15T00:00:00-03:00 |
| STV-MAPA-COMPLEMENTO-512-MASKS-V12-BETA | obsidian | research/linhagens/stv/STV-mapa-complemento-512-masks-v12-beta.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v12_beta.md | 856f6e7908c4ca8daefc117ef0d16a74c8c67a9c6b5aa39494852654f089feed | 2026-08-15T00:00:00-03:00 |
| STV-MAPA-COMPLEMENTO-512-MASKS-FINAL-V1 | obsidian | research/linhagens/stv/STV-mapa-complemento-512-masks-final-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_final_v1.md | f954dc8eb3edd37e180755464114bf8092cd07f21ee4588b0a68b05fd954ece6 | 2026-08-15T00:00:00-03:00 |
| STV-MAPA-RRRRR-VS-K5-V1-BETA | obsidian | research/linhagens/stv/STV-mapa-rrrrr-vs-k5-v1-beta.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/mapa_rrrrr_vs_k5_v1_beta.md | e055722ab124dba2ef2928ebac1f28db9b76853a642dc5e2f21934effe0bb503 | 2026-08-15T00:00:00-03:00 |
| STV-MAPA-ESTRATOS-NAO-GLOBAIS-S1-309-V1 | obsidian | research/linhagens/stv/STV-mapa-estratos-nao-globais-s1-309-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/mapa_estratos_nao_globais_s1_309_v1.md | 8a6e6d33f0b254189a1590934ca9493f0ad6be7ab6fdc2039fce2925decd9c30 | 2026-08-15T00:00:00-03:00 |
| STV-REFINO-ORBITAS-RISCO-COMPLEMENTO-V1-BETA | obsidian | research/linhagens/stv/STV-refino-orbitas-risco-complemento-v1-beta.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/refino_orbitas_risco_complemento_v1_beta.md | 9f5ade38d95c5483fd12b6682609075de2827fef9fbd59ea74a59e5c77812a69 | 2026-08-15T00:00:00-03:00 |
| STV-REFINO-ORBITAS-TRIANGULO-BORDAS-V1-BETA | obsidian | research/linhagens/stv/STV-refino-orbitas-triangulo-bordas-v1-beta.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/refino_orbitas_triangulo_bordas_v1_beta.md | 0775e97b8c7be4395bb99ca7755e757609f1815f8d7a49c99d0f728a95785da8 | 2026-08-15T00:00:00-03:00 |
| STV-REFINO-L0-ASSINATURAS-21-31-V1-BETA | obsidian | research/linhagens/stv/STV-refino-l0-assinaturas-21-31-v1-beta.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/refino_l0_assinaturas_21_31_v1_beta.md | 9b3ee804b6d778e83088aae429bcd8232c8cc0ee7f66ebc1394d7f44696dc263 | 2026-08-15T00:00:00-03:00 |
| STV-REFINO-L0-ASSINATURA-41-V1-BETA | obsidian | research/linhagens/stv/STV-refino-l0-assinatura-41-v1-beta.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/refino_l0_assinatura_41_v1_beta.md | 86bef74cbbdfb228c736a9e8b3edef2f18829256b2661f6d352b247b3af63dac | 2026-08-15T00:00:00-03:00 |
| STV-REFINO-ASSINATURA-32-V1-BETA | obsidian | research/linhagens/stv/STV-refino-assinatura-32-v1-beta.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_32_v1_beta.md | d396c5157d8f8fd06e90f715eef3fdd73f87b2999ef6c58febd49d40c122f1f2 | 2026-08-15T00:00:00-03:00 |
| STV-REFINO-ASSINATURA-22-V1-BETA | obsidian | research/linhagens/stv/STV-refino-assinatura-22-v1-beta.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_22_v1_beta.md | b4ea1854bfad75ecd4c44d159b146aed986c7f7ddaecd51b675c9e489f70d1e8 | 2026-08-15T00:00:00-03:00 |
| STV-REFINO-ASSINATURA-30-V1-BETA | obsidian | research/linhagens/stv/STV-refino-assinatura-30-v1-beta.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_30_v1_beta.md | 9a2977d4f37b0729580ec957bdf0de12841d6ab56c57a47bd7ec8ebfc04b3441 | 2026-08-15T00:00:00-03:00 |
| STV-REFINO-ASSINATURA-11-V1-BETA | obsidian | research/linhagens/stv/STV-refino-assinatura-11-v1-beta.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_11_v1_beta.md | e6258b3447fb8a391af72691509908e7aebdadc9bd47a044df4c18c6da729387 | 2026-08-15T00:00:00-03:00 |
| STV-REFINO-ASSINATURA-12-V1-BETA | obsidian | research/linhagens/stv/STV-refino-assinatura-12-v1-beta.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_12_v1_beta.md | f005234a65da01d1cb4695464e48a33137313f9195c30a24762746507854b548 | 2026-08-15T00:00:00-03:00 |
| STV-REFINO-ASSINATURA-51-V1-BETA | obsidian | research/linhagens/stv/STV-refino-assinatura-51-v1-beta.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_51_v1_beta.md | 0da2cb391b477b611dee5851a5ef3b1641d4f0249c8d634e0c4fb81347d3b342 | 2026-08-15T00:00:00-03:00 |
| STV-REFINO-BORDAS-PURAS-20-40-V1-BETA | obsidian | research/linhagens/stv/STV-refino-bordas-puras-20-40-v1-beta.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/refino_bordas_puras_20_40_v1_beta.md | 360857e51a9d26edbf4db1fec78d4c72c37448a01f8387ccb9ecb99df5841d6b | 2026-08-15T00:00:00-03:00 |
| STV-REFINO-EXTREMOS-10-50-V1-BETA | obsidian | research/linhagens/stv/STV-refino-extremos-10-50-v1-beta.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/refino_extremos_10_50_v1_beta.md | 0a1372a2a6ba616048f51012595ac4555337327d217bf943a3d312f04fd5ba65 | 2026-08-15T00:00:00-03:00 |
| STV-REFINO-SALDO-V12-11-MASKS-V1-BETA | obsidian | research/linhagens/stv/STV-refino-saldo-v12-11-masks-v1-beta.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/refino_saldo_v12_11_masks_v1_beta.md | 1e11f2bf5870e7cd4e30ba19a61af6e6b804a04ff586871a5df543773a39cdb7 | 2026-08-15T00:00:00-03:00 |
| STV-FORMULAS-QUADRATICAS-ANCORADAS-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-formulas-quadraticas-ancoradas-c4-gamma-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/formulas_quadraticas_ancoradas_c4_gamma_v1.md | af86c7b4ec4c244fc00fe576092450d01f448d98363f0552ca852a7b49f938ba | 2026-08-15T00:00:00-03:00 |
| STV-FORMULAS-QUADRATICAS-INTERNAS-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-formulas-quadraticas-internas-c4-gamma-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/formulas_quadraticas_internas_c4_gamma_v1.md | 05794a267aafa44dac7835134fa14b2124727493ce0f9028e2c0e36d47b9908a | 2026-08-15T00:00:00-03:00 |
| STV-FORMULAS-CUBICAS-TAMANHO48-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-formulas-cubicas-tamanho48-c4-gamma-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho48_c4_gamma_v1.md | 40dacfba21c0203082796dce9df32833563cf85b15d08b4bc39a1c926e8d17ec | 2026-08-15T00:00:00-03:00 |
| STV-FORMULAS-CUBICAS-TAMANHO12-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-formulas-cubicas-tamanho12-c4-gamma-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho12_c4_gamma_v1.md | 3b38608ab00cb4b672ddc65350b3536307f4394e1d7eff9c343a5836dae73c6f | 2026-08-15T00:00:00-03:00 |
| STV-FORMULAS-CUBICAS-TAMANHO24-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-formulas-cubicas-tamanho24-c4-gamma-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho24_c4_gamma_v1.md | f07e3cb6d02f3ce56f588a8fcfa8ae2bd8f8f788f4a055a8d9361ad0d0b01165 | 2026-08-15T00:00:00-03:00 |
| STV-FORMULAS-QUARTICAS-TAMANHO24-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-formulas-quarticas-tamanho24-c4-gamma-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho24_c4_gamma_v1.md | 5789eb6a1b950e29ddbceae205f16d21bbe86d992877031ba1d4cdad4ad36f40 | 2026-08-15T00:00:00-03:00 |
| STV-FORMULAS-QUARTICAS-TAMANHO48-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-formulas-quarticas-tamanho48-c4-gamma-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho48_c4_gamma_v1.md | 18c59c1e35471969b16acfc84e310033c618e2ad6ef1bd2e86356b04d13ad220 | 2026-08-15T00:00:00-03:00 |
| STV-FORMULAS-QUARTICAS-TAMANHO12-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-formulas-quarticas-tamanho12-c4-gamma-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho12_c4_gamma_v1.md | 2805acccef847155c026380d70c80c2c328aa73b1b41cf10ecefbe50913e2623 | 2026-08-15T00:00:00-03:00 |
| STV-FORMULAS-QUINTICAS-TAMANHO24-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-formulas-quinticas-tamanho24-c4-gamma-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/formulas_quinticas_tamanho24_c4_gamma_v1.md | 68ee450efebadf30b0a1e9498433dd0e9db5af674a2e7be6283285ad65648898 | 2026-08-15T00:00:00-03:00 |
| STV-FORMULAS-QUINTICAS-TAMANHO12-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-formulas-quinticas-tamanho12-c4-gamma-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/formulas_quinticas_tamanho12_c4_gamma_v1.md | e57ea1e956e15adccc40e8142f64393e3a171b6f1b15e54e14bf12b54c64b191 | 2026-08-15T00:00:00-03:00 |
| STV-SUBTOTAL-CUBICO-FECHADO-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-subtotal-cubico-fechado-c4-gamma-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/subtotal_cubico_fechado_c4_gamma_v1.md | 46a2a6d98f258251ca6e4caabea15b38958f5f72361c931ba1ebe24f36014d50 | 2026-08-15T00:00:00-03:00 |
| STV-SUBTOTAL-QUARTICO-48-24-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-subtotal-quartico-48-24-c4-gamma-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/subtotal_quartico_48_24_c4_gamma_v1.md | 1a6f4c6c6e9439b8d054d634499bf6d900d03570cd54a849ca2fac099dd363ca | 2026-08-15T00:00:00-03:00 |
| STV-SUBTOTAL-QUINTICO-TAMANHO48-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-subtotal-quintico-tamanho48-c4-gamma-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_tamanho48_c4_gamma_v1.md | c189e55858fa4e9c03e10ae87de5d0ea21eb0e68fd1353f6c567193a86f25585 | 2026-08-15T00:00:00-03:00 |
| STV-SUBTOTAL-QUINTICO-48-24-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-subtotal-quintico-48-24-c4-gamma-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_48_24_c4_gamma_v1.md | 74a1eaf1152e924a0a47501f95bb217f2425c460281b3053762c05695865b222 | 2026-08-15T00:00:00-03:00 |
| STV-SUBTOTAL-QUINTICO-48-24-12-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-subtotal-quintico-48-24-12-c4-gamma-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_48_24_12_c4_gamma_v1.md | 462c5508ecbe812ba7bb429dd47c8b4ab1874765cbae78a45f01f7d131bad662 | 2026-08-15T00:00:00-03:00 |
| STV-SUBTOTAL-SEXTICO-TAMANHO48-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-subtotal-sextico-tamanho48-c4-gamma-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_tamanho48_c4_gamma_v1.md | 1c397430cfeadbfa7822d236413f1eb4abe9b01fb31f24a19cb7bd97562d47ed | 2026-08-15T00:00:00-03:00 |
| STV-SUBTOTAL-SEXTICO-TAMANHO24-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-subtotal-sextico-tamanho24-c4-gamma-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_tamanho24_c4_gamma_v1.md | 6fe9386b23fcade6a77a6d1fdfa880ce8568ddeb56737597279cd3e076ea5351 | 2026-08-15T00:00:00-03:00 |
| STV-SUBTOTAL-SEXTICO-48-24-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-subtotal-sextico-48-24-c4-gamma-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_48_24_c4_gamma_v1.md | 8217f47a05715a8c28240032bd6fe2cc2057596491690c69cd77b29746757d3d | 2026-08-15T00:00:00-03:00 |
| STV-SUBTOTAL-SEXTICO-48-24-12-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-subtotal-sextico-48-24-12-c4-gamma-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_48_24_12_c4_gamma_v1.md | 4d63bd4bb2dc710416f9a0fed6b5c301f8696b2455e6f397d8a9486d0fd5dc0a | 2026-08-15T00:00:00-03:00 |
| STV-CLASSIFICACAO-CLASSES-SUPORTE-T5-LINEAR-V1-BETA | obsidian | research/linhagens/stv/STV-classificacao-classes-suporte-t5-linear-v1-beta.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/classificacao_classes_suporte_t5_linear_v1_beta.md | e073d46b88d78ce50556f29394a33ebd79eb5e5b6dfa2a8680e19c3c0bf0c277 | 2026-08-15T00:00:00-03:00 |
| STV-CLASSIFICACAO-QUADRATICA-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-classificacao-quadratica-c4-gamma-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/classificacao_quadratica_c4_gamma_v1.md | 78370d056f4380ca573d581ca9550e00047f46fcb3bb7de038a2c5f6ed3c2a0a | 2026-08-15T00:00:00-03:00 |
| STV-CLASSIFICACAO-CUBICA-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-classificacao-cubica-c4-gamma-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/classificacao_cubica_c4_gamma_v1.md | bc53914597575cd64d2d47deab2f3b0b80bddc9639c9f5fd594b9d50c427edc7 | 2026-08-15T00:00:00-03:00 |
| STV-CLASSIFICACAO-QUARTICA-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-classificacao-quartica-c4-gamma-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/classificacao_quartica_c4_gamma_v1.md | 4bba288f484ae443714708051d3fa72c473a08d3fedec0572428978e3a93af64 | 2026-08-15T00:00:00-03:00 |
| STV-CLASSIFICACAO-QUINTICA-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-classificacao-quintica-c4-gamma-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/classificacao_quintica_c4_gamma_v1.md | a5216999b1d7a2abee437aa805edd035701d0515c9f81d48a5398fa4d56a9719 | 2026-08-15T00:00:00-03:00 |
| STV-CLASSIFICACAO-SEXTICA-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-classificacao-sextica-c4-gamma-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/classificacao_sextica_c4_gamma_v1.md | e3ff569c540ed5905b539a2293d1c074fab8193618f75095344031371ac4e435 | 2026-08-15T00:00:00-03:00 |
| STV-CLASSIFICACAO-SETIMA-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-classificacao-setima-c4-gamma-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/classificacao_setima_c4_gamma_v1.md | 3d6c27255fc27c801880f5a95e1171e7fc39f4e56efe049d9f5927ec4bce9d19 | 2026-08-15T00:00:00-03:00 |
| STV-CLASSIFICACAO-EXCECOES-AGREGADOS-E7-V1 | obsidian | research/linhagens/stv/STV-classificacao-excecoes-agregados-e7-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/classificacao_excecoes_agregados_e7_v1.md | 24b5fa76f92ac41dc285d6b60a115029c094e23b0eee223813068b9012d2dd0e | 2026-08-15T00:00:00-03:00 |
| STV-DOSSIE-C6 | obsidian | research/linhagens/stv/STV-dossie-c6.md | preparada | legacy/labs/sato_tate_vertical_cliques/DOSSIE_C6.md | 6700f1b4bd9442429000d9d1b4a3760d090ee5f3ba18324379cb64267d00312f | 2026-08-15T00:00:00-03:00 |
| STV-STATUS-GLOBAL-POS-512 | obsidian | research/linhagens/stv/STV-status-global-pos-512.md | preparada | legacy/labs/sato_tate_vertical_cliques/STATUS_GLOBAL_POS_512.md | 0c3cd1b840178d61b61a492f93aa1b47f82aaf1523baf84b03b2f26870b5d029 | 2026-08-15T00:00:00-03:00 |
| STV-SCHEDULER-PESQUISA | obsidian | research/linhagens/stv/STV-scheduler-pesquisa.md | preparada | legacy/labs/sato_tate_vertical_cliques/SCHEDULER_PESQUISA.md | b94408e74da03d6a4e520d10f928e0f77939dc4c2ac8b239af6feab6fef93b51 | 2026-08-15T00:00:00-03:00 |
| STV-PLANEJAMENTO-EXTRACAO-MAXIMA | obsidian | research/linhagens/stv/STV-planejamento-extracao-maxima.md | preparada | legacy/labs/sato_tate_vertical_cliques/PLANEJAMENTO_EXTRACAO_MAXIMA.md | 1993ad3c6a7c8a74aa8b98ca712a756bd7156bb7fe1d9c7c97fe23a2935e9830 | 2026-08-15T00:00:00-03:00 |
| STV-AUDITORIA-TAUTOLOGIA-C6-RESULTADO | obsidian | research/linhagens/stv/STV-auditoria-tautologia-c6-resultado.md | preparada | legacy/labs/sato_tate_vertical_cliques/validacoes/auditoria_tautologia_c6_resultado.md | 42c878b67768c5398538f2b9d40ed7c05f6fb3585a16fb36bc8153c9f2c4c2dd | 2026-08-15T00:00:00-03:00 |
| STV-C6-PALEY-MODULAR-REPORT | obsidian | research/linhagens/stv/STV-c6-paley-modular-report.md | preparada | legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/c6_paley_modular_report.md | 3f870b9a3f5ef7e3d57ab2819164394a15d805def6ad1300c66b96ae31d2846c | 2026-08-15T00:00:00-03:00 |
| STV-AUDITORIA-ACESSO-DICKSON-1935-T-D | obsidian | research/linhagens/stv/STV-auditoria-acesso-dickson-1935-t-d.md | preparada | legacy/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_ACESSO_DICKSON_1935_T_D.md | 659696d4c6f6d6561c56e533252a04e5067a35e6038e5c22b779e5b9d52960a0 | 2026-08-15T00:00:00-03:00 |
| STV-AUDITORIA-CAMERON-GOETHALS-SEIDEL-1978-SUBCONSTITU | obsidian | research/linhagens/stv/STV-auditoria-cameron-goethals-seidel-1978-subconstitu.md | preparada | legacy/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_CAMERON_GOETHALS_SEIDEL_1978_SUBCONSTITUINTES.md | c13d9c628022b03889fb2f34cad8cf30783c9177759a50f164b9f49ef8446039 | 2026-08-15T00:00:00-03:00 |
| STV-AUDITORIA-EVANS-PULHAM-SHEEHAN-1981 | obsidian | research/linhagens/stv/STV-auditoria-evans-pulham-sheehan-1981.md | preparada | legacy/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_EVANS_PULHAM_SHEEHAN_1981.md | e0ff70190484d6fe1dad00eb6be09882d4b90d182b98376eda2311f0eb9a583e | 2026-08-15T00:00:00-03:00 |
| STV-AUDITORIA-PRECEDENCIA-FINAL-K5-C3-T5-PLANO | obsidian | research/linhagens/stv/STV-auditoria-precedencia-final-k5-c3-t5-plano.md | preparada | legacy/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_PRECEDENCIA_FINAL_K5_C3_T5_PLANO.md | f5c7d89dcc904961d35d83a57a33e424b4bd0759d30e3f90778ae71843829c38 | 2026-08-15T00:00:00-03:00 |
| STV-AUDITORIA-SELBERG-DIXON-LEMA-J | obsidian | research/linhagens/stv/STV-auditoria-selberg-dixon-lema-j.md | preparada | legacy/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_SELBERG_DIXON_LEMA_J.md | 2e4adf20763a3f37bdac9c2867dd5cecebd00122af7f29f1d2758048b51d1b93 | 2026-08-15T00:00:00-03:00 |
| STV-BUSCA-CAMADA-ESTRUTURAL-REGULARIDADE-SRG-2026-07-2 | obsidian | research/linhagens/stv/STV-busca-camada-estrutural-regularidade-srg-2026-07-2.md | preparada | legacy/labs/sato_tate_vertical_cliques/referencias/BUSCA_CAMADA_ESTRUTURAL_REGULARIDADE_SRG_2026-07-23.md | 6051bb5565fc40097fb650ecea0a816ada1ed0d7a30e0a72e3c9f7107231ad6f | 2026-08-15T00:00:00-03:00 |
| STV-BUSCA-CITACOES-EPS-CICLOTOMICAS-2026-07-23 | obsidian | research/linhagens/stv/STV-busca-citacoes-eps-ciclotomicas-2026-07-23.md | preparada | legacy/labs/sato_tate_vertical_cliques/referencias/BUSCA_CITACOES_EPS_CICLOTOMICAS_2026-07-23.md | b96e7c42b87914e4b9a9ddb068760855692cf3ad3d642b057186033fce9fcb9e | 2026-08-15T00:00:00-03:00 |
| STV-BUSCA-DICKSON-1935-CICLOTOMIA-ORDEM5 | obsidian | research/linhagens/stv/STV-busca-dickson-1935-ciclotomia-ordem5.md | preparada | legacy/labs/sato_tate_vertical_cliques/referencias/BUSCA_DICKSON_1935_CICLOTOMIA_ORDEM5.md | 8f94298c54c84281887fa80d50cf452f93d9751564e4a5a6c53f2269663390b1 | 2026-08-15T00:00:00-03:00 |
| STV-BUSCA-EXTERNA-PRECEDENCIA-K5-C3-2026-07-23 | obsidian | research/linhagens/stv/STV-busca-externa-precedencia-k5-c3-2026-07-23.md | preparada | legacy/labs/sato_tate_vertical_cliques/referencias/BUSCA_EXTERNA_PRECEDENCIA_K5_C3_2026-07-23.md | 79cdb9f1431a1341fa0f21c8fa46c4c6faa15244b2737ec9bf2453af5143260f | 2026-08-15T00:00:00-03:00 |
| STV-BUSCA-FORMULA-K4-G2Q-2026-07-27 | obsidian | research/linhagens/stv/STV-busca-formula-k4-g2q-2026-07-27.md | preparada | legacy/labs/sato_tate_vertical_cliques/referencias/BUSCA_FORMULA_K4_G2Q_2026-07-27.md | 269858799020f15bf059a0b74c8cddfc0ad12d4154b7de698a741b1fabb16999 | 2026-08-15T00:00:00-03:00 |
| STV-BUSCA-INTERSECOES-ORDEM4-PALEY-2026-07-23 | obsidian | research/linhagens/stv/STV-busca-intersecoes-ordem4-paley-2026-07-23.md | preparada | legacy/labs/sato_tate_vertical_cliques/referencias/BUSCA_INTERSECOES_ORDEM4_PALEY_2026-07-23.md | c6731eb3fc57dfe83a3b650bf7361773a79a163dd78e0ef712bc18a92367973b | 2026-08-15T00:00:00-03:00 |
| STV-BUSCA-K4-G2Q-FOUR-CLIQUES-2026-07-27 | obsidian | research/linhagens/stv/STV-busca-k4-g2q-four-cliques-2026-07-27.md | preparada | legacy/labs/sato_tate_vertical_cliques/referencias/BUSCA_K4_G2Q_FOUR_CLIQUES_2026-07-27.md | 5417ccf52e7a9b3ebcddce194595d63102037a9a9bdba5d68da3017d96ac8c60 | 2026-08-15T00:00:00-03:00 |
| STV-BUSCA-PAIRWISE-SQUARE-DIFFERENCES-2026-07-23 | obsidian | research/linhagens/stv/STV-busca-pairwise-square-differences-2026-07-23.md | preparada | legacy/labs/sato_tate_vertical_cliques/referencias/BUSCA_PAIRWISE_SQUARE_DIFFERENCES_2026-07-23.md | a874b05e3205b73e5a1fb93b47875a065bdd51014668b95e90566bf8bc15c3d7 | 2026-08-15T00:00:00-03:00 |
| STV-BUSCA-TERMOS-SEM-NOTACAO-K4-G2Q-2026-07-28 | obsidian | research/linhagens/stv/STV-busca-termos-sem-notacao-k4-g2q-2026-07-28.md | preparada | legacy/labs/sato_tate_vertical_cliques/referencias/BUSCA_TERMOS_SEM_NOTACAO_K4_G2Q_2026-07-28.md | 6533f9daf2e3cbc09b56deff3a59fd6b91c8eb934170819c346ef97f147595b0 | 2026-08-15T00:00:00-03:00 |
| STV-CONSOLIDACAO-PRECEDENCIA-K5-C3-T5-2026-07-28 | obsidian | research/linhagens/stv/STV-consolidacao-precedencia-k5-c3-t5-2026-07-28.md | preparada | legacy/labs/sato_tate_vertical_cliques/referencias/CONSOLIDACAO_PRECEDENCIA_K5_C3_T5_2026-07-28.md | c6213072fbf9c4488a6e06626526d986d42d5f7f3130fc095a2f6349f66d9efe | 2026-08-15T00:00:00-03:00 |
| STV-FICHAMENTO-BUCHAEV-TSFASMAN-2026-QR-LENGTH-4-5 | obsidian | research/linhagens/stv/STV-fichamento-buchaev-tsfasman-2026-qr-length-4-5.md | preparada | legacy/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_BUCHAEV_TSFASMAN_2026_QR_LENGTH_4_5.md | a952b723884c39877dbed725fa6892c0db084a1e2521f544a36e3937f4546efa | 2026-08-15T00:00:00-03:00 |
| STV-FICHAMENTO-ESTADO-DA-ARTE | obsidian | research/linhagens/stv/STV-fichamento-estado-da-arte.md | preparada | legacy/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_ESTADO_DA_ARTE.md | 1aa7a48bd00570ef53821b2bf0d6c858bc8134f67379c9db9cac6f65b85447f7 | 2026-08-15T00:00:00-03:00 |
| STV-FICHAMENTO-EVANS-PULHAM-SHEEHAN-1981-K4 | obsidian | research/linhagens/stv/STV-fichamento-evans-pulham-sheehan-1981-k4.md | preparada | legacy/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_EVANS_PULHAM_SHEEHAN_1981_K4.md | 70f62a3072a375722b9eb4c04ba34de05c56aa3f44fe679bdad5fc1b4a309574 | 2026-08-15T00:00:00-03:00 |
| STV-FICHAMENTO-KOVACIKOVA-2018-INDUCED-SUBGRAPHS-SRG | obsidian | research/linhagens/stv/STV-fichamento-kovacikova-2018-induced-subgraphs-srg.md | preparada | legacy/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_KOVACIKOVA_2018_INDUCED_SUBGRAPHS_SRG.md | a06e771050a77d03375b1145164fd2f4cab662dd7376b9225ef8c7e507dba5b6 | 2026-08-15T00:00:00-03:00 |
| STV-PRECEDENCIA-C5-T5 | obsidian | research/linhagens/stv/STV-precedencia-c5-t5.md | preparada | legacy/labs/sato_tate_vertical_cliques/referencias/PRECEDENCIA_C5_T5.md | 7fd0c32e925d32eb1429dc251b1bd5ffe4485d0699c6134f456c314ec7a320f8 | 2026-08-15T00:00:00-03:00 |
| STV-TRANSCRICAO-CARLITZ-1956-EQUACAO-DIAGONAL | obsidian | research/linhagens/stv/STV-transcricao-carlitz-1956-equacao-diagonal.md | preparada | legacy/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_CARLITZ_1956_EQUACAO_DIAGONAL.md | 9466288421b3b41e8a861b71e739c615dd9fa2bfb438926f97dd60de4fefdc0b | 2026-08-15T00:00:00-03:00 |
| STV-TRANSCRICAO-DICKSON-1935-COMPOSITE-E20 | obsidian | research/linhagens/stv/STV-transcricao-dickson-1935-composite-e20.md | preparada | legacy/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_DICKSON_1935_COMPOSITE_E20.md | 1b5958dae1f9e8535c3dc0120abbaa71fd40ec6ecf22565b2f9351bd3fd99b4e | 2026-08-15T00:00:00-03:00 |
| STV-TRANSCRICAO-KATRE-RAJWADE-1985-ORDEM5 | obsidian | research/linhagens/stv/STV-transcricao-katre-rajwade-1985-ordem5.md | preparada | legacy/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_KATRE_RAJWADE_1985_ORDEM5.md | 65d485026617fa42f89005fea789be4cedbfdfa34c44f2116704d322c99d1891 | 2026-08-15T00:00:00-03:00 |
| STV-TRANSCRICAO-KATRE-RAJWADE-1987-JACOBSTHAL-ORDEM4 | obsidian | research/linhagens/stv/STV-transcricao-katre-rajwade-1987-jacobsthal-ordem4.md | preparada | legacy/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md | 99c4869b3d091c871cd31c495b07fb89ce08e5dbe504714d3c7d28ca75a9fd94 | 2026-08-15T00:00:00-03:00 |
| STV-TRANSCRICAO-PARNAMI-AGRAWAL-RAJWADE-1982-AIJ-JACOB | obsidian | research/linhagens/stv/STV-transcricao-parnami-agrawal-rajwade-1982-aij-jacob.md | preparada | legacy/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_PARNAMI_AGRAWAL_RAJWADE_1982_AIJ_JACOBI.md | 5ad937c72050d256e0aa45b04eea597586447304c6c879d9285772bf6b115300 | 2026-08-15T00:00:00-03:00 |
| STV-VARREDURA-CITACOES-ABLMP-K4-G2Q-2026-07-28 | obsidian | research/linhagens/stv/STV-varredura-citacoes-ablmp-k4-g2q-2026-07-28.md | preparada | legacy/labs/sato_tate_vertical_cliques/referencias/VARREDURA_CITACOES_ABLMP_K4_G2Q_2026-07-28.md | 9ddcbfc4180f5d9f4e7c00aa8d29a65db344b9fb05ffab7d83228db9a075815b | 2026-08-15T00:00:00-03:00 |
| STV-H-001-GENUS2-A2-GOVERNS-W3 | obsidian | research/linhagens/stv/STV-h-001-genus2-a2-governs-w3.md | preparada | legacy/labs/sato_tate_vertical_cliques/w3_langlands/hipoteses/H-001_genus2_a2_governs_W3.md | 9d1ec7f9fdf85b9140fe4fa0b284360eb08548d49a267a6ee24d75e804316719 | 2026-08-15T00:00:00-03:00 |
| STV-H-002-GENUS2-A1-SUM-GOVERNS-W3 | obsidian | research/linhagens/stv/STV-h-002-genus2-a1-sum-governs-w3.md | preparada | legacy/labs/sato_tate_vertical_cliques/w3_langlands/hipoteses/H-002_genus2_a1_sum_governs_W3.md | c873bba05c5168edfdc4d105cf96d56fb748d4d021ff0849c1d853625aa56681 | 2026-08-15T00:00:00-03:00 |
| STV-AVANCOS | obsidian | research/linhagens/stv/STV-avancos.md | preparada | legacy/labs/sato_tate_vertical_cliques/pesquisa/avancos.md | b1490f0d9a799befac0508c2db3c8a954d76055805fd63dfe1d3f6963479902c | 2026-08-15T00:00:00-03:00 |
| STV-DIARIO | obsidian | research/linhagens/stv/STV-diario.md | preparada | legacy/labs/sato_tate_vertical_cliques/pesquisa/diario.md | 1943dc943f00daa042742532d582c6126a7dbd2bf8b4e3b258d7fd582b0a1525 | 2026-08-15T00:00:00-03:00 |
| STV-DIRECOES | obsidian | research/linhagens/stv/STV-direcoes.md | preparada | legacy/labs/sato_tate_vertical_cliques/pesquisa/direcoes.md | 82aa5e981a75517071b5947cc5df06036b2ee041d8eec18672ec2facb3e3dce1 | 2026-08-15T00:00:00-03:00 |
| STV-ESTADO-HISTORICO | obsidian | research/linhagens/stv/STV-estado-historico.md | preparada | legacy/labs/sato_tate_vertical_cliques/pesquisa/estado-historico.md | ba7d60c60df5bcf7c4195b8ca39d8003d0e84e35ca9a815e2c337de3d9564da7 | 2026-08-15T00:00:00-03:00 |
| STV-ESTADO | obsidian | research/linhagens/stv/STV-estado.md | preparada | legacy/labs/sato_tate_vertical_cliques/pesquisa/estado.md | 640903a2b55f3e82f26833d36961e88c60563b832bcca1890ddebc773ab93227 | 2026-08-15T00:00:00-03:00 |
| STV-FILA | obsidian | research/linhagens/stv/STV-fila.md | preparada | legacy/labs/sato_tate_vertical_cliques/pesquisa/propostas/fila.md | c863aa7a68a2854ccf18eeffa6e5f7030fb7b985340c6ae5035d8ea2b05e97ac | 2026-08-15T00:00:00-03:00 |
| STV-TEMPLATE-PROPOSTA | obsidian | research/linhagens/stv/STV-template-proposta.md | preparada | legacy/labs/sato_tate_vertical_cliques/pesquisa/propostas/TEMPLATE-proposta.md | ec1490ff3cce8443e47e5de225581edf7a0f830990cafba24be4dcd2630ca99a | 2026-08-15T00:00:00-03:00 |
| STV-B-001 | obsidian | research/linhagens/stv/STV-B-001.md | preparada | legacy/labs/sato_tate_vertical_cliques/pesquisa/lab/briefings/B-001-normalizacao-v2-precedente-c075.md | 5818e6fc6f1a874b0fbce82548164cb6c9a1762b28e61262335ae19a9ce26a38 | 2026-08-15T00:00:00-03:00 |
| STV-TEMPLATE-BRIEFING | obsidian | research/linhagens/stv/STV-template-briefing.md | preparada | legacy/labs/sato_tate_vertical_cliques/pesquisa/lab/briefings/TEMPLATE-briefing.md | 8b138556c11083f2105cb6610b21f2d1f0f92d6f0a01bfc85f057dc807358810 | 2026-08-15T00:00:00-03:00 |
| STV-N-001 | obsidian | research/linhagens/stv/STV-N-001.md | preparada | legacy/labs/sato_tate_vertical_cliques/pesquisa/lab/notas/N-001-validacao-numerica-c075-cadeia-s512-c3-k5.md | 014d558fa9edcbef63e5276a20bf6dd0f84555fe163623085e95c1f383d11b39 | 2026-08-15T00:00:00-03:00 |
| STV-TEMPLATE-NOTA | obsidian | research/linhagens/stv/STV-template-nota.md | preparada | legacy/labs/sato_tate_vertical_cliques/pesquisa/lab/notas/TEMPLATE-nota.md | b4f0e79d7d4ce9432c37552d493156b344e58d7e2ac3ce3e097d34d3ed091594 | 2026-08-15T00:00:00-03:00 |
| STV-AUDITORIA-AGREGADOS-CORRIGIDOS-TRIVIAIS-V1 | obsidian | research/linhagens/stv/STV-auditoria-agregados-corrigidos-triviais-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/auditoria_agregados_corrigidos_triviais_v1.md | 808aa1f09c6af83fb0216cfc1d644d25dfb227b52869f9d1531c0084098fe070 | 2026-08-18T00:00:00-03:00 |
| STV-AUDITORIA-BETA-FRONTEIRA-DEGENERADA-3F2-U-V1 | obsidian | research/linhagens/stv/STV-auditoria-beta-fronteira-degenerada-3f2-u-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/auditoria_beta_fronteira_degenerada_3f2_U_v1.md | 6036d2a06541f30f1482ffff71a8cf0d8f7f04c918f86828dcd7353d478a302b | 2026-08-18T00:00:00-03:00 |
| STV-AUDITORIA-BETA-ROTA-DIXON-GREENE-V1 | obsidian | research/linhagens/stv/STV-auditoria-beta-rota-dixon-greene-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/auditoria_beta_rota_dixon_greene_v1.md | 38a9c64f4f85680eba039577843fbe3bd989007fa3f352676cba8a7d66bbb52c | 2026-08-18T00:00:00-03:00 |
| STV-AUDITORIA-CANCELAMENTO-GRAU7-GRAU8-MULTI-PRIMOS-V1 | obsidian | research/linhagens/stv/STV-auditoria-cancelamento-grau7-grau8-multi-primos-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/auditoria_cancelamento_grau7_grau8_multi_primos_v1.md | c9a23bec0d426f66fa67c8b0cb17ddd2e586cfdc85e2659618500e52d7e5f06b | 2026-08-18T00:00:00-03:00 |
| STV-AUDITORIA-CANCELAMENTO-GRAU8-CAUDA-P41-V1 | obsidian | research/linhagens/stv/STV-auditoria-cancelamento-grau8-cauda-p41-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/auditoria_cancelamento_grau8_cauda_p41_v1.md | ca3fdd9e01c88d9ecf784e02b60caa28bc2cd854bd7e6d2e8e4d8abb7e76a5d5 | 2026-08-18T00:00:00-03:00 |
| STV-AUDITORIA-CONGRUENCIA-CONTAGENS-PADROES-E7-E8-V1 | obsidian | research/linhagens/stv/STV-auditoria-congruencia-contagens-padroes-e7-e8-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/auditoria_congruencia_contagens_padroes_e7_e8_v1.md | 42014d1872edf6b9fed0bd2c91afa50afcd26b5fb2990a8c8c9a32698d49f611 | 2026-08-18T00:00:00-03:00 |
| STV-AUDITORIA-CONSTANCIA-ORBITAL-P41-SEM-BASELINE-GRAU | obsidian | research/linhagens/stv/STV-auditoria-constancia-orbital-p41-sem-baseline-grau.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/auditoria_constancia_orbital_p41_sem_baseline_grau7_v1.md | 645770217067d14a715536a03eb5a32a9645f8443df2871308b816cbe4d4e5cd | 2026-08-18T00:00:00-03:00 |
| STV-AUDITORIA-FALHA-P41-SEM-BASELINE-GRAU7-V1 | obsidian | research/linhagens/stv/STV-auditoria-falha-p41-sem-baseline-grau7-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/auditoria_falha_p41_sem_baseline_grau7_v1.md | c2415927c81c1e8cb54a362a4d7bb575077b8b9ba4cc4b6516fe9e15633435f9 | 2026-08-18T00:00:00-03:00 |
| STV-AUDITORIA-PROMOCAO-S512-C3-K5-V1 | obsidian | research/linhagens/stv/STV-auditoria-promocao-s512-c3-k5-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/auditoria_promocao_s512_c3_k5_v1.md | 4dbdcf90c8defd20937e7d70955dba55dbe3cdead1d1ca2347efe841e18b341a | 2026-08-18T00:00:00-03:00 |
| STV-AUDITORIA-SPLIT-IRRED-SELBERG-J-V1 | obsidian | research/linhagens/stv/STV-auditoria-split-irred-selberg-j-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/auditoria_split_irred_selberg_j_v1.md | 3d1aeb5de18d0f80fd017d79b142ca8313b3661faa3ca4bf2abbd73fed9b8059 | 2026-08-18T00:00:00-03:00 |
| STV-AUDITORIA-VETOR-DOMINANTE-SEM-BASELINE-GRAU7-V1 | obsidian | research/linhagens/stv/STV-auditoria-vetor-dominante-sem-baseline-grau7-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/auditoria_vetor_dominante_sem_baseline_grau7_v1.md | 7221904ff3eaf545400e43317d5be310c564a94ab1dfb524c33b6789d76758ca | 2026-08-18T00:00:00-03:00 |
| STV-AUDITORIA-VETORES-RECORRENTES-SEM-BASELINE-GRAU7-V | obsidian | research/linhagens/stv/STV-auditoria-vetores-recorrentes-sem-baseline-grau7-v.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/auditoria_vetores_recorrentes_sem_baseline_grau7_v1.md | 368da3176830abb79b60dda42b08a71bbdb04dbe25fa07837ec9634d9314cade | 2026-08-18T00:00:00-03:00 |
| STV-DIAGNOSTICO-NUCLEOS-RESIDUAIS-GRAU34-V1-BETA | obsidian | research/linhagens/stv/STV-diagnostico-nucleos-residuais-grau34-v1-beta.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/diagnostico_nucleos_residuais_grau34_v1_beta.md | 6a7aa964aa710cc144503a2e21d6aeb65394defe97082d068d1dc5f3f80c2a8a | 2026-08-18T00:00:00-03:00 |
| STV-DIAGNOSTICO-QUINTICAS-TAMANHO48-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-diagnostico-quinticas-tamanho48-c4-gamma-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/diagnostico_quinticas_tamanho48_c4_gamma_v1.md | 0faad9502956c8d3c6130ce350aa790042e95760ffffa37a4cb3baf752e066d4 | 2026-08-18T00:00:00-03:00 |
| STV-DIAGNOSTICO-SETIMAS-TAMANHO12-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-diagnostico-setimas-tamanho12-c4-gamma-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho12_c4_gamma_v1.md | da36c2cea3b66bc5043c197e1ab950b2ee4325c77d0ecc22f04ed97a2ba3bb81 | 2026-08-18T00:00:00-03:00 |
| STV-DIAGNOSTICO-SETIMAS-TAMANHO24-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-diagnostico-setimas-tamanho24-c4-gamma-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho24_c4_gamma_v1.md | 73e47534071e5fe08690161e82aed6f8983dacdf63bedbad52c0f43ae1bc075d | 2026-08-18T00:00:00-03:00 |
| STV-DIAGNOSTICO-SETIMAS-TAMANHO48-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-diagnostico-setimas-tamanho48-c4-gamma-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho48_c4_gamma_v1.md | a7bb42b31f8cdc2b8bce75d0d73b93d9128e6e47ae9d890a0630f031b81987e2 | 2026-08-18T00:00:00-03:00 |
| STV-DIAGNOSTICO-SETIMAS-TAMANHO8-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-diagnostico-setimas-tamanho8-c4-gamma-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho8_c4_gamma_v1.md | 705ca4186e5705a06f28bca758800ef5b5a7e7b846f7b15a28615a21ca0fae28 | 2026-08-18T00:00:00-03:00 |
| STV-DIAGNOSTICO-SEXTICAS-PEQUENAS-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-diagnostico-sexticas-pequenas-c4-gamma-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_pequenas_c4_gamma_v1.md | 2e4ed76e1b5fc239d28a0a63604f508d0f80197479d293355006295eb4974bad | 2026-08-18T00:00:00-03:00 |
| STV-DIAGNOSTICO-SEXTICAS-TAMANHO12-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-diagnostico-sexticas-tamanho12-c4-gamma-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_tamanho12_c4_gamma_v1.md | c13dd52d6116d1f570f458e1794e38b36fed46a3b74c7a872e72def450a4b8e1 | 2026-08-18T00:00:00-03:00 |
| STV-DIAGNOSTICO-SEXTICAS-TAMANHO24-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-diagnostico-sexticas-tamanho24-c4-gamma-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_tamanho24_c4_gamma_v1.md | 64596c1bf64805d11e0fb0c5f47aa8c013ae245178e9b863561e39ff75e2b5c0 | 2026-08-18T00:00:00-03:00 |
| STV-DIAGNOSTICO-TRACO-CUBICO-REPRESENTANTE-LEGENDRE-V1 | obsidian | research/linhagens/stv/STV-diagnostico-traco-cubico-representante-legendre-v1.md | preparada | legacy/labs/sato_tate_vertical_cliques/teorias/diagnostico_traco_cubico_representante_legendre_v1_beta.md | fc1b1af5fad89dd2a3587b9ed7a14168709c034bfb4e3a18c23c2f343c0404b5 | 2026-08-18T00:00:00-03:00 |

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

## legacy/labs/sato_tate_vertical_cliques/README.md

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

## legacy/labs/sato_tate_vertical_cliques/LOG_PESQUISA.md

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

## legacy/labs/sato_tate_vertical_cliques/SCHEDULER_PESQUISA.md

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

## legacy/labs/sato_tate_vertical_cliques/STATUS_GLOBAL_POS_512.md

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

## legacy/labs/sato_tate_vertical_cliques/pesquisa/estado.md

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

## legacy/labs/sato_tate_vertical_cliques/pesquisa/direcoes.md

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

## legacy/labs/sato_tate_vertical_cliques/teorias/mapa_estratos_nao_globais_s1_309_v1.md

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

## legacy/labs/sato_tate_vertical_cliques/teorias/granular_p97_estratos_sinais_v1.md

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

## legacy/labs/sato_tate_vertical_cliques/teorias/contra_auditoria_p61_e7_e8_v1.md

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

## legacy/labs/sato_tate_vertical_cliques/teorias/classificacao_excecoes_agregados_e7_v1.md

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

## legacy/labs/sato_tate_vertical_cliques/teorias/classificacao_quadratica_c4_gamma_v1.md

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

## legacy/labs/sato_tate_vertical_cliques/validacoes/mapa_estratos_nao_globais_s1_309.py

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

## legacy/labs/sato_tate_vertical_cliques/validacoes/contra_auditoria_p61_e7_e8.py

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

## legacy/labs/sato_tate_vertical_cliques/validacoes/classificacao_excecoes_agregados_e7.py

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

## legacy/labs/sato_tate_vertical_cliques/validacoes/auditoria_classificacao_quadratica_c4_gamma.py

#!/usr/bin/env python3
"""Classifica e audita os termos quadraticos de c4(Gamma_e)."""

from __future__ import annotations

from collections import defaultdict
from itertools import combinations, permutations

from tabela_bruta_c4_gamma_k6 import primes_1mod4_until


Factor = tuple[str, int, int | None]


def all_factors() -> list[Factor]:
    factors: list[Factor] = []
    for i in range(4):
        factors.append(("A", i, 0))
        factors.append(("A", i, 1))
    for i in range(4):
        for j in range(i + 1, 4):
            factors.append(("E", i, j))
    return factors


FACTORS = all_factors()


def canonical_edge(i: int, j: int) -> tuple[int, int]:
    return (i, j) if i < j else (j, i)


def transform_factor(f: Factor, perm: tuple[int, ...], swap_anchor: bool) -> Factor:
    kind, a, b = f
    if kind == "A":
        side = int(b)
        if swap_anchor:
            side = 1 - side
        return ("A", perm[a], side)
    i, j = canonical_edge(perm[a], perm[int(b)])
    return ("E", i, j)


def factor_key(f: Factor) -> tuple:
    return f


def pair_key(pair: tuple[Factor, Factor]) -> tuple[Factor, Factor]:
    a, b = pair
    return tuple(sorted((a, b), key=factor_key))  # type: ignore[return-value]


def pair_orbit(pair: tuple[Factor, Factor]) -> set[tuple[Factor, Factor]]:
    out = set()
    for perm in permutations(range(4)):
        for swap in (False, True):
            out.add(pair_key((transform_factor(pair[0], perm, swap), transform_factor(pair[1], perm, swap))))
    return out


def classify_pair(pair: tuple[Factor, Factor]) -> str:
    a, b = pair
    if a[0] == "A" and b[0] == "A":
        if a[1] == b[1]:
            return "Q1_anchor_same_vertex"
        return "Q2_anchor_distinct_same_side" if a[2] == b[2] else "Q3_anchor_distinct_cross"
    if a[0] == "E" and b[0] == "E":
        va = {a[1], int(a[2])}
        vb = {b[1], int(b[2])}
        return "Q6_edge_edge_adjacent" if va & vb else "Q7_edge_edge_disjoint"
    anchor = a if a[0] == "A" else b
    edge = b if a[0] == "A" else a
    edge_vertices = {edge[1], int(edge[2])}
    return "Q4_anchor_edge_incident" if anchor[1] in edge_vertices else "Q5_anchor_edge_disjoint"


def chi(x: int, p: int) -> int:
    x %= p
    if x == 0:
        return 0
    v = pow(x, (p - 1) // 2, p)
    return -1 if v == p - 1 else v


def factor_value(f: Factor, xs: tuple[int, int, int, int], p: int) -> int:
    kind, a, b = f
    if kind == "A":
        return xs[a] if b == 0 else xs[a] - 1
    return xs[a] - xs[int(b)]


def d4_tuples(p: int):
    values = [x for x in range(p) if x not in (0, 1)]
    for x1 in values:
        for x2 in values:
            if x2 == x1:
                continue
            for x3 in values:
                if x3 in (x1, x2):
                    continue
                for x4 in values:
                    if x4 in (x1, x2, x3):
                        continue
                    yield (x1, x2, x3, x4)


def pair_sum(pair: tuple[Factor, Factor], p: int) -> int:
    total = 0
    for xs in d4_tuples(p):
        total += chi(factor_value(pair[0], xs, p), p) * chi(factor_value(pair[1], xs, p), p)
    return total


def pair_sums_many(pairs: list[tuple[Factor, Factor]], p: int) -> dict[tuple[Factor, Factor], int]:
    totals = {pair: 0 for pair in pairs}
    chi_table = [chi(x, p) for x in range(p)]
    for xs in d4_tuples(p):
        vals = {factor: chi_table[factor_value(factor, xs, p) % p] for factor in FACTORS}
        for pair in pairs:
            totals[pair] += vals[pair[0]] * vals[pair[1]]
    return totals


def main() -> int:
    all_pairs = [pair_key(pair) for pair in combinations(FACTORS, 2)]
    classes: dict[str, list[tuple[Factor, Factor]]] = defaultdict(list)
    for pair in all_pairs:
        classes[classify_pair(pair)].append(pair)

    direct_primes = [p for p in primes_1mod4_until(29)]

    print("[VALIDACAO]")
    print("hipotese: os 91 termos quadraticos de M4 se particionam em 7 classes por incidencia")
    print("arquivo_teorico: teorias/classificacao_quadratica_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_classificacao_quadratica_c4_gamma.py")
    print("entrada: 14 fatores de c4(Gamma_e), simetria S4 e troca global 0<->1")
    print("criterio_sucesso: classes somam 91, orbitas respeitam classes, valores constantes por classe em primos pequenos")
    print("nivel_rigor: R1/R2 computacional")
    print()

    expected_sizes = {
        "Q1_anchor_same_vertex": 4,
        "Q2_anchor_distinct_same_side": 12,
        "Q3_anchor_distinct_cross": 12,
        "Q4_anchor_edge_incident": 24,
        "Q5_anchor_edge_disjoint": 24,
        "Q6_edge_edge_adjacent": 12,
        "Q7_edge_edge_disjoint": 3,
    }

    class_ok = sum(len(v) for v in classes.values()) == 91 and {
        k: len(v) for k, v in classes.items()
    } == expected_sizes

    orbit_ok = True
    for name, pairs in classes.items():
        for pair in pairs:
            orbit_names = {classify_pair(q) for q in pair_orbit(pair)}
            orbit_ok = orbit_ok and orbit_names == {name}

    value_ok = True
    sums_by_prime = {p: pair_sums_many(all_pairs, p) for p in direct_primes}
    for name in sorted(classes):
        pairs = classes[name]
        print(f"[{name}] tamanho={len(pairs)} representante={pairs[0]}")
        for p in direct_primes:
            vals = [sums_by_prime[p][pair] for pair in pairs]
            unique = sorted(set(vals))
            ok = len(unique) == 1
            value_ok = value_ok and ok
            print(f"  p={p:2d} valores_unicos={unique} ok={ok}")
        print()

    all_ok = class_ok and orbit_ok and value_ok
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print(f"classes={len(classes)}")
    print(f"tamanho_total={sum(len(v) for v in classes.values())}")
    print(f"class_ok={class_ok}")
    print(f"orbit_ok={orbit_ok}")
    print(f"value_ok={value_ok}")
    print(f"multiplicidades={dict(sorted((k, len(v)) for k, v in classes.items()))}")
    print("resultado_obtido: 91 termos quadraticos classificados em 7 classes de incidencia")
    print("limite_da_validacao: valores por classe foram auditados diretamente apenas em primos pequenos; formulas fechadas ficam para S1-242")
    print("proximo_passo: derivar formulas para Q1/Q2/Q3 por fibras")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())

## legacy/labs/sato_tate_vertical_cliques/validacoes/tabela_bruta_c4_gamma_k6.py

#!/usr/bin/env python3
"""Gera tabela bruta de c4(Gamma_e) e K6(P_p) por incidencia /60.

Nao calcula W3, nao executa regressao e nao compara com newforms.
"""

from __future__ import annotations

import csv
from pathlib import Path

from auditoria_incidencia_k6_fator_60 import (
    count_c4_gamma,
    count_k6_direct,
    edges,
    k6_factor60,
    paley_adjacency_masks,
)


ROOT = Path(__file__).resolve().parents[1]
CSV_PATH = ROOT / "resultados" / "tabela_bruta_c4_gamma_k6.csv"


def is_prime(n: int) -> bool:
    if n < 2:
        return False
    if n % 2 == 0:
        return n == 2
    d = 3
    while d * d <= n:
        if n % d == 0:
            return False
        d += 2
    return True


def primes_1mod4_until(limit: int) -> list[int]:
    return [p for p in range(5, limit + 1) if p % 4 == 1 and is_prime(p)]


def main() -> int:
    primes = primes_1mod4_until(401)
    direct_primes = {p for p in primes if p <= 97}
    uniformity_primes = {p for p in primes if p <= 53}

    print("[VALIDACAO]")
    print("hipotese: tabela bruta c4(Gamma_e) e K6 por /60 e reproduzivel sem W3")
    print("arquivo_teorico: teorias/tabela_bruta_c4_gamma_k6_v1.md")
    print("arquivo_teste: validacoes/tabela_bruta_c4_gamma_k6.py")
    print("saida_csv: resultados/tabela_bruta_c4_gamma_k6.csv")
    print("entrada: primos p==1 mod4 ate 401")
    print("criterio_sucesso: divisibilidade por /60, checks diretos pequenos e uniformidade pequena")
    print("nivel_rigor: R1/R2 computacional")
    print()

    rows = []
    all_ok = True
    direct_checked = 0
    direct_nonzero_checked = 0
    nonzero_rows = 0
    first_nonzero = None
    max_c4 = 0

    for p in primes:
        adj = paley_adjacency_masks(p)
        edge_list = edges(p)
        expected_edges = p * (p - 1) // 4
        c4 = count_c4_gamma(0, 1, p, adj)
        k6 = k6_factor60(p, c4)
        k6_direct = count_k6_direct(p, adj) if p in direct_primes else None
        if k6_direct is not None:
            direct_checked += 1
            if k6_direct > 0:
                direct_nonzero_checked += 1

        uniformity_status = "NAO_EXECUTADO"
        uniformity_min = ""
        uniformity_max = ""
        if p in uniformity_primes:
            vals = [count_c4_gamma(a, b, p, adj) for a, b in edge_list]
            uniformity_min = min(vals)
            uniformity_max = max(vals)
            uniformity_status = "PASSOU" if uniformity_min == uniformity_max == c4 else "FALHOU"

        if c4 > 0 and first_nonzero is None:
            first_nonzero = p
        if c4 > 0:
            nonzero_rows += 1
        max_c4 = max(max_c4, c4)

        ok = (
            len(edge_list) == expected_edges
            and (p * (p - 1) * c4) % 60 == 0
            and (k6_direct is None or k6_direct == k6)
            and uniformity_status != "FALHOU"
        )
        all_ok = all_ok and ok

        row = {
            "p": p,
            "edges": len(edge_list),
            "expected_edges": expected_edges,
            "gamma_vertices": len([v for v in range(p) if v not in (0, 1) and (adj[0] >> v) & 1 and (adj[1] >> v) & 1]),
            "c4_gamma_edge_01": c4,
            "K6_by_factor60": k6,
            "K6_direct": "" if k6_direct is None else k6_direct,
            "uniformity_status": uniformity_status,
            "uniformity_min": uniformity_min,
            "uniformity_max": uniformity_max,
            "ok": ok,
        }
        rows.append(row)

        print(
            f"p={p:3d} c4={c4:8d} K6_60={k6:12d} "
            f"direct={k6_direct if k6_direct is not None else 'NA'} "
            f"uniformity={uniformity_status} ok={ok}"
        )

    with CSV_PATH.open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        writer.writeheader()
        writer.writerows(rows)

    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok and direct_nonzero_checked > 0 else 'FALHOU'}")
    print(f"primos_testados={len(primes)}")
    print(f"diretos_conferidos={direct_checked}")
    print(f"diretos_nao_zero_conferidos={direct_nonzero_checked}")
    print(f"linhas_c4_nao_zero={nonzero_rows}")
    print(f"primeiro_c4_nao_zero={first_nonzero}")
    print(f"max_c4={max_c4}")
    print(f"csv={CSV_PATH.relative_to(ROOT)}")
    print("resultado_obtido: tabela bruta gerada; nenhuma interpretacao de W3 realizada")
    print("anomalia_detectada: faixa inicial com c4=0 ate p=89; tratar como dado bruto, nao como modulo")
    print("limite_da_validacao: nao separa parte polinomial, nao deriva 3F2, nao valida W3")
    print("proximo_passo: escolher um termo bruto de c4(Gamma_e) e derivar soma de caracteres")

    return 0 if all_ok and direct_nonzero_checked > 0 else 1


if __name__ == "__main__":
    raise SystemExit(main())

## legacy/labs/sato_tate_vertical_cliques/validacoes/auditoria_incidencia_k6_fator_60.py

#!/usr/bin/env python3
"""Auditoria da normalizacao K6(P_p)=p(p-1)c4(Gamma_e)/60.

O teste e propositalmente combinatorio e pequeno. Ele nao usa `W_3`, formas
modulares, LLL ou dados exploratorios antigos de `exploratorio_c6/`.
"""

from __future__ import annotations

from itertools import combinations


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97]
DIRECT_K6_PRIMES = {13, 17, 29, 37, 41, 53, 61, 73, 97}
UNIFORMITY_PRIMES = {13, 17, 29, 37, 41, 53}


def is_prime(n: int) -> bool:
    if n < 2:
        return False
    if n % 2 == 0:
        return n == 2
    d = 3
    while d * d <= n:
        if n % d == 0:
            return False
        d += 2
    return True


def chi(x: int, p: int) -> int:
    x %= p
    if x == 0:
        return 0
    value = pow(x, (p - 1) // 2, p)
    return -1 if value == p - 1 else value


def edge(a: int, b: int, p: int) -> bool:
    return chi(a - b, p) == 1


def edges(p: int) -> list[tuple[int, int]]:
    return [(a, b) for a, b in combinations(range(p), 2) if edge(a, b, p)]


def common_neighborhood(a: int, b: int, p: int) -> list[int]:
    return [v for v in range(p) if v not in (a, b) and edge(v, a, p) and edge(v, b, p)]


def paley_adjacency_masks(p: int) -> list[int]:
    masks = []
    for a in range(p):
        mask = 0
        for b in range(p):
            if a != b and edge(a, b, p):
                mask |= 1 << b
        masks.append(mask)
    return masks


def popcount(mask: int) -> int:
    return mask.bit_count()


def count_cliques_from_mask(adj: list[int], candidates: int, k: int) -> int:
    def rec(cand: int, depth: int) -> int:
        remaining = k - depth
        if remaining == 0:
            return 1
        if popcount(cand) < remaining:
            return 0
        total = 0
        while cand:
            bit = cand & -cand
            v = bit.bit_length() - 1
            cand ^= bit
            total += rec(cand & adj[v], depth + 1)
        return total

    return rec(candidates, 0)


def count_c4_gamma(a: int, b: int, p: int, adj: list[int]) -> int:
    candidates = 0
    for v in common_neighborhood(a, b, p):
        candidates |= 1 << v
    return count_cliques_from_mask(adj, candidates, 4)


def count_k6_direct(p: int, adj: list[int]) -> int:
    return count_cliques_from_mask(adj, (1 << p) - 1, 6)


def k6_factor60(p: int, c4_gamma: int) -> int:
    numerator = p * (p - 1) * c4_gamma
    assert numerator % 60 == 0
    return numerator // 60


def k6_factor30(p: int, c4_gamma: int) -> int:
    numerator = p * (p - 1) * c4_gamma
    assert numerator % 30 == 0
    return numerator // 30


def main() -> int:
    print("[VALIDACAO]")
    print("hipotese: K6(P_p)=p(p-1)c4(Gamma_e)/60 por dupla contagem de incidencias (aresta,K6)")
    print("arquivo_teorico: teorias/prova_incidencia_k6_fator_60_v1.md")
    print("arquivo_teste: validacoes/auditoria_incidencia_k6_fator_60.py")
    print("entrada: grafos de Paley p==1 mod4; c4 em vizinhancas comuns de arestas")
    print("criterio_sucesso: |E|=p(p-1)/4, c4(Gamma_e) uniforme em primos pequenos, 15*K6=|E|*c4")
    print("nivel_rigor: R3 combinatorio local se passar com a prova")
    print("controle_negativo: fator /30 deve divergir nos casos com c4(Gamma_e)>0")
    print()

    all_ok = True
    factor30_refuted = 0
    direct_checked = 0
    nonzero_c4 = 0

    for p in PRIMES:
        assert is_prime(p) and p % 4 == 1
        adj = paley_adjacency_masks(p)
        edge_list = edges(p)
        expected_edges = p * (p - 1) // 4
        c4_01 = count_c4_gamma(0, 1, p, adj)
        if c4_01 > 0:
            nonzero_c4 += 1
        k6_60 = k6_factor60(p, c4_01)
        k6_30 = k6_factor30(p, c4_01)
        incidence_from_edges = len(edge_list) * c4_01
        incidence_from_k6 = 15 * k6_60
        k6_direct = count_k6_direct(p, adj) if p in DIRECT_K6_PRIMES else None
        if k6_direct is not None:
            direct_checked += 1

        uniformity = "NAO_EXECUTADO"
        uniformity_min = None
        uniformity_max = None
        if p in UNIFORMITY_PRIMES:
            values = [count_c4_gamma(a, b, p, adj) for a, b in edge_list]
            uniformity_min = min(values)
            uniformity_max = max(values)
            uniformity = "PASSOU" if uniformity_min == uniformity_max == c4_01 else "FALHOU"

        if c4_01 > 0 and k6_30 != k6_60:
            factor30_refuted += 1

        ok = (
            len(edge_list) == expected_edges
            and incidence_from_edges == incidence_from_k6
            and (uniformity != "FALHOU")
            and (k6_direct is None or k6_direct == k6_60)
        )
        all_ok = all_ok and ok
        print(
            f"p={p:3d} edges={len(edge_list):5d}/{expected_edges:5d} "
            f"c4_edge={c4_01:6d} incidence={incidence_from_edges:10d}/{incidence_from_k6:10d} "
            f"K6_60={k6_60:10d} K6_30={k6_30:10d} "
            f"direct={k6_direct if k6_direct is not None else 'NA'} uniformity={uniformity} ok={ok}"
        )
        if uniformity_min is not None:
            print(f"  uniformity_min={uniformity_min} uniformity_max={uniformity_max}")

    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok and factor30_refuted > 0 else 'FALHOU'}")
    print(f"primos_testados={len(PRIMES)}")
    print(f"K6_direto_conferido={direct_checked}")
    print(f"casos_c4_nao_zero={nonzero_c4}")
    print(f"casos_fator30_refutado={factor30_refuted}")
    print("resultado_obtido: fator /60 validado por dupla contagem e contagem direta pequena")
    print("limite_da_validacao: nao valida W3 nem formula fechada para c4(Gamma_e)")
    print("proximo_passo: contar c4(Gamma_e) em escala maior ou mapear termos candidatos para indices X_k")

    return 0 if all_ok and factor30_refuted > 0 else 1


if __name__ == "__main__":
    raise SystemExit(main())

## legacy/labs/sato_tate_vertical_cliques/validacoes/granular_p97_estratos_sinais.cpp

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

## legacy/labs/sato_tate_vertical_cliques/validacoes/auditoria_gates_c6_w3.py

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

## legacy/labs/sato_tate_vertical_cliques/validacoes/explicacao_soma_positiva_produto_sinais.py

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

## legacy/labs/sato_tate_vertical_cliques/resultados/mapa_estratos_nao_globais_s1_309.csv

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

## legacy/labs/sato_tate_vertical_cliques/resultados/granular_p97_estratos_sinais.csv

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

## legacy/labs/sato_tate_vertical_cliques/resultados/granular_p97_estratos_sinais.txt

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

## legacy/labs/sato_tate_vertical_cliques/resultados/contra_auditoria_p61_e7_e8_padroes.csv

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

## legacy/labs/sato_tate_vertical_cliques/resultados/classificacao_excecoes_agregados_e7_padroes.csv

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

## legacy/labs/sato_tate_vertical_cliques/resultados/explicacao_soma_positiva_produto_sinais.csv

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

## research/tarefas/T-050/outbox/resultado.md

---
id: T-050-resultado
tipo_documento: operacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-3
tarefa_id: T-050
papel: agente-cientifico
prefixo: STV
criado_em: 2026-08-16
atualizado_em: 2026-08-16
---

# T-050 — S1-311: graus individuais 7..14 e caudas no gate completo

## 0. Estado de execucao

- **execucao:** `falhou --por-criterio-de-morte` — a metade **cientifica** do criterio
  de morte disparou. Nenhum candidato sobreviveu.
- **rigor alcancado:** R2 (computacional local, reprodutivel, com dois controles
  pre-registrados medidos).
- **metade formal do criterio de morte:** **nao** disparou. Todos os artefatos do gate
  reproduziram; nada foi devolvido.

Isto **nao** e claim promovido, nem classificacao. Quem julga merito e o
`revisor-critico`; quem integra e o `revisor-integrador`.

## 1. Hipotese pre-registrada

- **Hipotese:** se a camada `J(p)=2u` deixa residuo aritmetico em graus mais altos de
  `c₄(Γ_e)`, entao algum grau individual `d ∈ 7..14`, ou alguma cauda `T_s = Σ_{d=s..14} e_d`,
  fecha o gate completo em `p = 61,73,89,97` sob um dos 5 agrupamentos pre-registrados,
  porque o fechamento simultaneo nos quatro modulos `p-5` distintos e improvavel por acaso.
- **Predicao:** ao aplicar o gate congelado com a contribuicao trocada de `e₇+e₈` para cada
  especificacao de grau, espera-se ≥1 candidato com residuo zero nos quatro primos e que
  **sobreviva** aos dois modelos nulos.
- **Criterio de sucesso:** apoiada se ≥1 candidato fecha nos quatro primos **e** nao e
  identidade formal **e** fecha com frequencia baixa sob o nulo de emparelhamento.
- **Criterio de morte:** abandonada se nenhum candidato fecha, **ou** se todo candidato que
  fecha colapsa para identidade pelo teste anti-`R-13`.
- **Rigor pretendido:** R2.

**Resultado: criterio de morte atingido pelo segundo ramo.** Fecharam 11 — e os 11 sao
identidade formal. Detalhe em §5 e §6.

## 2. Rota escolhida (criterio de aceitacao 5)

**Forma fechada**, nao reenumeracao, para o resultado principal. `elementary_coeff(nonzero,
negs, degree)` — congelada em
`bundle/arquivos/obsidian/labs/sato_tate_vertical_cliques/validacoes/contra_auditoria_p61_e7_e8.py`
— depende so de `(nonzero, negs, degree)` e nao de `p`, entao os graus individuais e as caudas
saem das quatro tabelas de estratos sem repetir a enumeracao de `D4`.

Reenumerei `D4` **apenas como controle** (§7), nunca para produzir o resultado. As duas rotas
estao declaradas porque as Instrucoes pedem exatamente isso.

O criterio de gate e reusado verbatim de
`bundle/arquivos/.../validacoes/mapa_estratos_nao_globais_s1_309.py`: somar a contribuicao por
estrato dentro do agrupamento, reduzir `mod (p-5)` em cada primo, `FECHA` sse **todos** os
residuos sao zero. `group_key` e os 5 agrupamentos foram copiados sem alteracao. Nenhum
agrupamento novo foi inventado.

## 3. Ground truth — conferido antes de qualquer interpretacao

Script: `outbox/codigo/gate_graus_caudas_s1_311.py`. Saida integral:
`outbox/tabelas/saida_gate_graus_caudas_s1_311.txt`.

| conferencia | quantidade | divergencias |
|---|--:|--:|
| colunas congeladas das 3 CSVs recomputadas pela forma fechada (celulas) | 244 | **0** |
| `Σ count` por primo contra `\|D4\| = (p-2)(p-3)(p-4)(p-5)` | 4 primos | **0** |
| gate `e₇+e₈` de `S1-309` reproduzido pela rota da forma fechada | 29 linhas | **0** |

Valores de `|D4|`, batidos exatamente: `p=61` → 10.923.024; `p=73` → 23.319.240;
`p=89` → 53.421.480; `p=97` → 76.405.080.

**Consequencia:** as tabelas congeladas sao particao **completa** de `D4` por `negs`, nao
amostra. E a coluna `zeros` e constante igual a 0 nas 57 linhas — coerente com o dominio `D4`,
que exclui `x=0`, `x=1` e repeticoes, de modo que nenhum dos 14 fatores se anula.

A montagem afirmou (item 1) que o gate reproduz; **confirmo, por rota independente**: as 29
linhas de `resultados/mapa_estratos_nao_globais_s1_309.csv` sao reproduzidas uma a uma pela
forma fechada, com os mesmos residuos e o mesmo `status_gate`.

## 4. Multiplicidade — o denominador, antes de qualquer fechamento (criterio 4)

| quantidade | valor |
|---|--:|
| agrupamentos pre-registrados | 5 |
| grupos distintos (uniao dos 5 agrupamentos) | 29 |
| especificacoes de grau declaradas | 16 |
| — graus individuais `E_7..E_14` | 8 |
| — caudas `T_s = Σ_{d=s..14} e_d`, `s = 7..14` | 8 |
| especificacoes redundantes (`T_14 ≡ E_14`) | 1 |
| **candidatos levados ao gate** | **464** |
| candidatos sem a spec redundante | 435 |
| fecham no gate congelado | 13 |
| **fecham nos quatro primos** | **11** |

`T_7` e a spec `grau7 + cauda8_14` que o proprio `contra_auditoria_p61_e7_e8.py` ja computa;
nao e spec inventada. Tabela por candidato: `outbox/tabelas/gate_graus_caudas_s1_311.csv`
(464 linhas).

**Leitura da multiplicidade:** 11 fechamentos em 464 testes e ~2,4 %. Sob a hipotese ingenua de
residuos uniformes e independentes, o esperado seria `464 × Π_p (1/(p-5))` ≈ 464 / 29.399.424 —
ou seja, ~0. Observar 11 ja diz, antes de qualquer nulo, que os fechamentos **nao** vem de
sorte aritmetica. Vem de estrutura — e a estrutura, medida abaixo, e trivial.

## 5. Os 11 fechamentos nos quatro primos sao identidade formal

Os 11 sao:

| spec | agrupamento::grupo | estratos `negs` | soma em cada primo |
|---|---|---|---|
| `E_7` | `individual::n=1` | {1} | 0, 0, 0, 0 |
| `E_7` | `individual::n=3` | {3} | 0, 0, 0, 0 |
| `E_7` | `individual::n=5` | {5} | 0, 0, 0, 0 |
| `E_7` | `individual::n=7` | {7} | 0, 0, 0, 0 |
| `E_7` | `individual::n=9` | {9} | 0, 0, 0, 0 |
| `E_7` | `individual::n=11` | {11} | 0, 0, 0, 0 |
| `E_7` | `individual::n=13` | {13} | 0, 0, 0, 0 |
| `E_7` | `paridade::negs_impar` | {1,3,5,7,9,11,13} | 0, 0, 0, 0 |
| `E_9` | `individual::n=7` | {7} | 0, 0, 0, 0 |
| `E_11` | `individual::n=7` | {7} | 0, 0, 0, 0 |
| `E_13` | `individual::n=7` | {7} | 0, 0, 0, 0 |

Em **todos os 11**, `elementary_coeff(14, n, d) = 0` para **todo** estrato `n` do grupo. A soma
nao e zero *mod* `p-5`: ela e zero **como inteiro**, em cada um dos quatro primos, e continuaria
zero para qualquer atribuicao de `count` e para qualquer `p`.

O mecanismo e visivel na funcao geradora dos coeficientes elementares de um multiconjunto com
`n` sinais `-1` e `14-n` sinais `+1`:

```
(1+x)^(14-n) · (1-x)^n = (1-x²)^n · (1+x)^(14-2n)
```

Para `n = 7` o segundo fator e `1`, sobra `(1-x²)^7`, que so tem potencias pares: **todo grau
impar zera**, o que da `E_7`, `E_9`, `E_11`, `E_13` em `n=7` de uma vez. Para os demais `n`
impares, `E_7` zera pela antissimetria `c(n,d) = (-1)^d · c(14-n,d)` no grau central `d = 7`.
`paridade::negs_impar` fecha porque e a soma dos sete `n` impares, cada um ja zero.

**Isto e literalmente o colapso que `S1-311` manda pivotar** — "se falhar ou colapsar para
identidade, pivotar para orbitas" — e e o mesmo modo de falha de `R-13`, na forma mais completa
possivel: nao apenas identidade em `Z[p]`, mas identidade que nem depende de `p`.

## 6. Os dois modelos nulos, medidos no mesmo conjunto de pontos (criterio 3)

### 6.1 Nulo de emparelhamento

Permutei a coluna `count` entre os estratos, dentro de cada primo — preservando `|D4|` por primo
e a forma fechada dos coeficientes — e reapliquei o gate as 464 combinacoes.

| metrica | ⟨·⟩ ± σ | min | max | M |
|---|---|--:|--:|--:|
| fechamentos por permutacao (gate congelado) | 13,020 ± 0,140 | 13 | 14 | 200 |
| fechamentos por permutacao (exigindo os 4 primos) | 11,020 ± 0,140 | 11 | 12 | 200 |

- observado real: **13** no gate congelado, **11** nos quatro primos;
- permutacoes com ao menos 1 fechamento nos quatro primos: **200/200**;
- 200 permutacoes, acima do piso de 20 exigido. ⚠️ Com `M=200`, o percentil extremo resolvivel
  e `1 − 1/200` = p99,5; nada aqui e afirmado alem disso.

**Leitura:** o valor real (11) e igual a media do nulo (11,02) e igual ao **minimo** observado
em 200 permutacoes. O fechamento nao carrega **nenhuma** informacao sobre o emparelhamento
estrato↔contagem. Isso e o esperado dado §5: se os coeficientes sao identicamente zero, embaralhar
counts nao muda coisa alguma — o nulo confirma o diagnostico por via independente.

### 6.2 Teste de identidade formal (anti-`R-13`)

Script: `outbox/codigo/nulo2_fora_do_gate.py`. Saida: `outbox/tabelas/saida_nulo2_fora_do_gate.txt`.

**Para os 11 de §5:** a soma e zero para qualquer `count` e qualquer `p` — incluindo `p` composto
e `p` negativo, porque `p` nao aparece na expressao. Colapso confirmado, sem necessidade de
avaliacao numerica.

**Para os 2 fechamentos restantes** (§8): sao o mesmo objeto sob dois agrupamentos — `T_9` sobre
o grupo do estrato all-positive, que aparece como `individual::n=0` e `complemento::pair=0`.
Esses **nao** tem coeficientes zero, e foram avaliados fora do gate em primos `p ≡ 1 mod 4` nao
usados no gate:

| p | tipo | `N_all_positive(p)` | `S(p) = N · 3473` | `mod = p−5` | residuo | fecha | massa |
|--:|---|--:|--:|--:|--:|---|---|
| 61 | gate | 0 | 0 | 56 | 0 | sim | **vazia** |
| 73 | gate | 0 | 0 | 68 | 0 | sim | **vazia** |
| 89 | gate | 0 | 0 | 84 | 0 | sim | **vazia** |
| 97 | gate | 1680 | 5.834.640 | 92 | 0 | sim | real |
| 101 | fora do gate | 0 | 0 | 96 | 0 | sim | **vazia** |
| 109 | fora do gate | 1680 | 5.834.640 | 104 | **32** | **nao** | real |
| 113 | fora do gate | 2520 | 8.751.960 | 108 | **72** | **nao** | real |

`3473 = Σ_{d=9..14} C(14,d) = 23 × 151`.

**Mecanismo do fechamento em `p=97`:** `mod = 92 = 4 × 23`. O fator 23 vem do **coeficiente**,
que e constante em `p`; o fator 4 vem de `N_all_positive(97) = 1680 = 4 × 420`, que e especifico
de `p=97`. Nao e identidade formal — e **coincidencia aritmetica de um unico primo**, refutada
por `p=109` e `p=113`, que tem massa all-positive real e nao fecham.

**Braco composto/negativo, declarado e nao simulado:** para `T_9` sobre `negs=0`, `S(p)` contem
`N_all_positive(p)`, que nao tem forma fechada no bundle. O candidato **nao e expressao
polinomial em `p`**, entao o modo de falha exato de `R-13` nao e nem formavel para ele. Nao
avaliei esse braco e **nao afirmo nada sobre ele**; o braco que importava — primos reais fora do
gate — foi avaliado e refutou o candidato.

## 7. Dependencia de massa all-positive — a declaracao que `S1-311` exige textualmente

**Dos 464 candidatos, exatamente 2 dependem de `N_all_positive`** (o estrato `zeros=0, negs=0`),
e sao os dois de §6.2. Os 11 de §5 **nao** dependem: seus grupos nao contem o estrato `negs=0`.

E aqui esta a razao pela qual a dependencia importa, que e uma **anomalia** e nao um detalhe:

```
p       61     73     89     97    101    109    113
N       0      0      0     1680    0     1680   2520
|D4|/2^14  666,7 1423,3 3260,6 4663,4 5514,2 7559,5 8773,0
```

`N_all_positive` e **zero** em `p = 61, 73, 89` e `101`, e nao-zero apenas em `97, 109, 113` — a
ordens de magnitude do heuristico `|D4|/2^14`, que suporia todos os 14 fatores independentes.
Todos os sete primos sao `≡ 1 mod 4`; `p mod 8` e `p mod 32` nao separam os casos.

**O teste que distingue bug de fenomeno, e o resultado dele.** As tabelas de `p=61/73/89` vieram
de um modulo Python (`auditoria_classificacao_quadratica_c4_gamma`) que **nao esta no bundle**, e
a de `p=97` veio do `.cpp` que **esta**. A montagem conferiu as colunas de **coeficiente** contra
a forma fechada (86 linhas, 0 divergencias) mas a coluna **`count` nunca foi conferida entre as
duas implementacoes**. Reenumerei `D4` do zero com `FACTORS`, `chi` e `factor_value` copiados
verbatim do `.cpp` congelado (`outbox/codigo/reenumera_counts_controle.cpp`, parametrizado em `p`,
gravando **fora** de `obsidian/`):

- `d4_count == (p-2)(p-3)(p-4)(p-5)` nos sete primos: **ok**;
- **57 estratos comparados contra as tres CSVs congeladas, 0 divergencias**
  (`outbox/tabelas/saida_controle_counts.txt`), incluindo a ausencia de `negs=0` em 61/73/89.

**Portanto e fenomeno, nao bug de implementacao.** As duas implementacoes independentes
concordam, contagem por contagem. Nao interpreto o fenomeno — esta fora do escopo desta tarefa e
vai como oportunidade em `propostas.md`.

## 8. Achado sobre o proprio gate — reportado antes de interpretar

**Esperado:** cada linha do gate julga os quatro primos. **Observado:** 2 dos 29 grupos —
`individual::n=0` e `complemento::pair=0` — existem em **um** primo so (`p=97`), porque
`N_all_positive = 0` nos outros tres. O gate congelado ignora estrato ausente, entao julga esses
grupos com **um** residuo e ainda assim escreve `FECHA`/`FALHA` na mesma coluna que os grupos
completos.

**Por que e estranho:** `S1-311` diz textualmente que o candidato "deve fechar nos quatro
primos". Um grupo com um residuo so nunca satisfez isso, mas o artefato nao registra a diferenca.

**Por que passou despercebido ate agora:** em `S1-309`, com a spec `e₇+e₈`, esses dois grupos
deram `FALHA` (residuo 64 em `p=97`). O defeito era latente. Sob graus e caudas ele **acorda**:
com `T_9` os dois passam a `FECHA` com um unico residuo.

**Medi as duas leituras, lado a lado:**

| leitura | fecham nos 4 primos |
|---|--:|
| gate congelado (estrato ausente e ignorado) | 11 |
| variante materializada (estrato ausente entra com `count=0`) | 13 |

Na variante materializada os 2 extras fecham em `p=61,73,89` por **soma vazia** — `0 = 0` porque
nao ha massa —, com cancelamento real so em `p=97`. Reportei as duas porque nenhuma e obviamente
a certa, e **nao adotei uma como criterio**: o resultado principal (§0) usa o gate congelado,
como as Instrucoes mandam. Sob qualquer das duas leituras o veredito nao muda, porque §6.2
refuta os dois extras fora do gate.

## 9. O que medi, o que nao medi, e o limite do que afirmo (criterio 1)

**Medi:**
- as 464 combinacoes de 5 agrupamentos pre-registrados × 16 especificacoes de grau, no gate
  completo dos quatro primos, pela forma fechada;
- o nulo de emparelhamento com 200 permutacoes;
- o teste anti-`R-13` fora do gate em `p = 101, 109, 113`;
- a coluna `count` das tres CSVs congeladas contra reenumeracao independente de `D4`.

**Nao medi:**
- agrupamentos fora dos 5 pre-registrados — proibido pelas Instrucoes, e seria inventar familia
  depois de ver o resultado;
- graus `d < 7`, fora da faixa que `S1-311` declara;
- orbitas — `S1-311` manda pivotar para elas **se** o gate reprovar, e o pivo nao e desta tarefa;
- `X_k` e `W_3` — excluidos por escrito;
- o braco composto/negativo do anti-`R-13` para `T_9` (§6.2), nao formavel;
- se o lab avancou depois de 04/ago e ja executou `S1-311` no legado — nao ha fonte no bundle
  que permita, como a propria montagem registrou. **Nao encontrei sinal de que tenha avancado**,
  mas ausencia de sinal num bundle congelado nao e evidencia.

**O limite do que afirmo:** afirmo que, **nas quatro tabelas de estratos congeladas neste
bundle**, nenhuma das 464 combinacoes de grau/cauda × agrupamento produz candidato que fecha nos
quatro primos e sobrevive aos dois controles. Nao afirmo nada sobre graus/caudas em outros
agrupamentos, em outros primos, ou sobre `c₄(Γ_e)` fora da decomposicao por estratos de sinais.
Nao afirmo originalidade: o portao de precedencia da montagem mediu ausencia destes simbolos em
tres arquivos do `brain`, e ausencia de precedente nao prova ineditismo.

## 10. Sobre a montagem (criterio 6)

Conferi os quatro itens medidos na montagem. **Os quatro estao corretos**, e a conferencia foi
mais ampla que a original (244 celulas contra 86 linhas, 0 divergencias em ambas). O item 2 e a
razao pela qual esta tarefa custou minutos em vez de horas: sem ele, eu teria reenumerado `p=97`
por habito.

Um desvio de redacao, nao de medicao: as Instrucoes falam em "as tres CSVs" (item 1) e "as quatro
CSVs de entrada" (itens 2 e 3). Sao **tres arquivos** cobrindo **quatro primos** —
`classificacao_excecoes_agregados_e7_padroes.csv` traz `p=73` e `p=89` juntos. Nao muda nenhum
numero; registro para nao silenciar.

Uma lacuna real, que nao e erro da montagem mas limita a auditoria: o modulo
`auditoria_classificacao_quadratica_c4_gamma` (de onde vem `FACTORS` e `chi` para `p=61/73/89`)
**nao esta no bundle** e nao aparece nas exclusoes de `prova-contexto.md`. Contornei reenumerando
com as definicoes do `.cpp` (§7) e as contagens bateram, entao a lacuna esta fechada **para esta
tarefa** — mas segue aberta para a proxima montagem deste lab. Vai como oportunidade.

## 11. Reproducao

Da raiz do repositorio:

```bash
cd research/tarefas/T-050/outbox && python codigo/gate_graus_caudas_s1_311.py
```

```bash
cd research/tarefas/T-050/outbox && g++ -O2 -o codigo/reenumera_counts_controle.exe codigo/reenumera_counts_controle.cpp && ./codigo/reenumera_counts_controle.exe > tabelas/reenumera_counts_controle.csv && python codigo/confere_counts_controle.py && python codigo/nulo2_fora_do_gate.py
```

Ambiente: Windows 11, Python 3.14.7, g++ (MinGW-W64 UCRT) 15.2.0, `-O2`, monothread. A
reenumeracao dos sete primos leva 12,8 s de relogio; o resto e instantaneo. Nenhum dos scripts
escreve fora de `research/tarefas/T-050/outbox/`; os scripts congelados do legado, que gravam por
caminho hardcoded em `obsidian/`, **nao foram executados**.

Toda tabela desta entrega sai de:
`outbox/codigo/gate_graus_caudas_s1_311.py` (§3–§6.1, §8),
`outbox/codigo/reenumera_counts_controle.cpp` + `confere_counts_controle.py` (§7),
`outbox/codigo/nulo2_fora_do_gate.py` (§6.2, §7).
Entradas: as tres CSVs congeladas em
`bundle/arquivos/obsidian/labs/sato_tate_vertical_cliques/resultados/`, com os sha256 de
`bundle/prova-contexto.md` conferidos no inicio da rodada.

## research/tarefas/T-050/outbox/propostas.md

---
id: PROP-T-050
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-16
atualizado_em: 2026-08-16
decidido_por: agente-1
decididas: 4
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### oportunidade: N_all_positive de c4(Gamma_e) e zero em 4 dos 7 primos medidos
- tipo: pesquisa
- porque: `N_all_positive(p)` — quadruplas de `D4` em que os 14 fatores sao todos residuos quadraticos — mede 0, 0, 0, 1680, 0, 1680, 2520 para `p = 61, 73, 89, 97, 101, 109, 113`, contra o heuristico de independencia `|D4|/2^14` que daria 667 a 8773. Todos os sete sao `p == 1 mod 4`, e nem `p mod 8` nem `p mod 32` separam os casos. Reenumerado do zero em T-050 (`outbox/codigo/reenumera_counts_controle.cpp`), com `d4_count` batendo `(p-2)(p-3)(p-4)(p-5)` nos sete e 57/57 estratos identicos as tabelas congeladas — logo e fenomeno, nao bug de implementacao. Nao investiguei: era fora do escopo de S1-311, que so pedia o gate. O que se perde ao nao fazer: a mesma quantidade e o unico eixo de dependencia all-positive do gate, e uma estrutura que zera exatamente em metade dos primos e o tipo de sinal que a escada de Paley existe para procurar. Os valores nao-zero sao todos divisiveis por 24 = 4! (70 e 105 conjuntos nao-ordenados), o que sugere contagem de orbitas.

### oportunidade: o gate de S1-309 julga grupo presente em um primo so como se fosse gate completo
- tipo: defeito
- papel_alvo: montador-contexto
- porque: `mapa_estratos_nao_globais_s1_309.py` ignora estrato ausente, entao um grupo que existe em um unico primo recebe UM residuo e ainda assim e escrito na coluna `status_gate` junto com os grupos completos. `S1-311` exige textualmente que o candidato "feche nos quatro primos", e o artefato nao registra a diferenca. Em `S1-309` o defeito era latente: os dois grupos afetados (`individual::n=0` e `complemento::pair=0`, que so existem em `p=97` porque `N_all_positive = 0` nos outros tres) deram FALHA e ninguem notou. Sob graus e caudas ele acorda — com `T_9` os dois viram FECHA com residuo unico, e so nao viraram candidato porque T-050 os refutou fora do gate. Correcao barata: emitir `primos_presentes` na CSV e marcar `INCOMPLETO` quando != 4. O que se perde ao nao fazer: a proxima extensao do gate herda o mesmo falso positivo, sem o controle que o pegou desta vez.

### oportunidade: modulo auditoria_classificacao_quadratica_c4_gamma ausente do bundle e das exclusoes
- tipo: defeito
- papel_alvo: montador-contexto
- porque: `contra_auditoria_p61_e7_e8.py` e `classificacao_excecoes_agregados_e7.py` — os dois scripts que produziram as tabelas de `p=61/73/89` — importam `FACTORS`, `chi` e `factor_value` de `auditoria_classificacao_quadratica_c4_gamma`, que nao esta em `arquivos/` nem aparece nas exclusoes de `prova-contexto.md`. Nao e truncamento declarado: e dependencia que a montagem nao seguiu. Em T-050 a lacuna foi contornada reenumerando com as definicoes do `.cpp` (que esta no bundle) e as 57 contagens bateram, mas o contorno so existiu porque havia uma segunda implementacao — nao havera sempre. O que se perde ao nao fazer: a proxima montagem deste lab entrega tabelas cuja definicao de fator o executor nao pode ler, e a auditoria vira confianca.

### tarefa: orbitas de D4 sob o estabilizador dos 14 fatores, o pivo que S1-311 declara
- objetivo: as orbitas de `D4` sob o grupo que permuta os 14 fatores de `c4(Gamma_e)` produzem, no gate completo em `p=61,73,89,97`, algum candidato que fecha e sobrevive ao nulo de emparelhamento e ao teste anti-R-13.
- morte: nenhuma orbita fechar nos quatro primos, ou toda orbita que fecha ter vetor de coeficientes identicamente zero (o mesmo colapso que matou os 11 candidatos de graus/caudas em T-050) — negativo limpo que encerra a linha vertical de S1.
- porque: `S1-311` diz textualmente "se falhar ou colapsar para identidade, pivotar para orbitas". T-050 mediu as duas condicoes de uma vez: 464 candidatos, 11 fecham nos quatro primos, e os 11 sao identidade formal que nem depende de `p`. O pivo esta autorizado pela propria fila e nao foi executado em T-050 porque orbitas nao eram daquela tarefa. Entrada ja disponivel: a decomposicao por estratos so usa `(zeros, negs)`, que e um invariante grosseiro demais — orbitas separam quadruplas que os estratos agregam, e o enumerador parametrizado de T-050 (`outbox/codigo/reenumera_counts_controle.cpp`) ja percorre `D4` para sete primos em 12,8 s.

## Decisão de agente-1 em 2026-08-16

- **criada** `T-053` — orbitas de D4 sob o estabilizador dos 14 fatores, o pivo que S1-311 declara
- **recusada** 1 (N_all_positive de c4(Gamma_e) e zero em 4 dos 7 primos medidos): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 2 (o gate de S1-309 julga grupo presente em um primo so como se fosse gate completo): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 3 (modulo auditoria_classificacao_quadratica_c4_gamma ausente do bundle e das exclusoes): encaminhar por 'node research/ferramentas/oportunidades.js criar'

## research/revisoes/RC-T-050-gate-de-s1-311-mede-o-que-promete-e-o-negativo-se-sustenta-m.md

---
id: RC-T-050
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-050
severidade: maior
estado: aberta
origem: T-050 outbox/resultado.md
ator: agente-1
criado_em: 2026-08-16
atualizado_em: 2026-08-16
---

# RC-T-050 — gate de S1-311 mede o que promete e o negativo se sustenta, mas o nulo de emparelhamento entra como controle sem poder e a robustez entre as duas leituras do gate e afirmada alem do medido

> Campo `ator` escrito a mao: `revisao-critica.js criar` nao o aceita nem o emite
> (`OP-108`, ja registrada). Nao abro duplicata.

## Contrato e execução

**O que a entrega promete afirmar** (§0, §9): que nas quatro tabelas de estratos congeladas
neste bundle, nenhuma das 464 combinacoes grau/cauda × agrupamento produz candidato que
fecha nos quatro primos e sobrevive aos dois controles; e que a metade cientifica do
criterio de morte disparou, pelo ramo do colapso para identidade.

**O que os artefatos de fato medem.** Reexecutei tudo do zero, fora da rota da entrega:

| conferencia | como refiz | resultado |
|---|---|---|
| os 11 coeficientes zero de §5 | implementacao propria de `c(n,d) = [x^d](1+x)^(14-n)(1-x)^n`, sem tocar no codigo da outbox | **bate**: `c(n,7)=0` para todo `n` impar; `c(7,9)=c(7,11)=c(7,13)=0`; 8+3 = 11 |
| `gate_graus_caudas_s1_311.py` | execucao limpa | 244 celulas / 0 divergencias; `abs(D4)` exato nos 4 primos; 29/29 de `S1-309` |
| `reenumera_counts_controle.cpp` | **recompilei** com g++ -O2 e reexecutei | CSV **identica** a entregue, a menos de CRLF |
| `confere_counts_controle.py` | execucao limpa | 57 estratos / 0 divergencias |
| `nulo2_fora_do_gate.py` | execucao limpa | residuos 0 / 32 / 72 em 97 / 109 / 113, como declarado |
| aritmetica avulsa | recalculo direto | `3473 = soma_{d=9..14} C(14,d) = 23·151` ok; `1680·3473 = 5.834.640` ok; `2520·3473 = 8.751.960` ok |

**A lacuna.** Ela nao esta no que foi medido — esta em **quanto peso a entrega atribui ao
que mediu**. Os dois controles anunciados em §0 ("dois controles pre-registrados medidos")
nao tem o mesmo estatuto: um refuta, o outro nao podia refutar nada. E a afirmacao de
robustez de §8 vale para o veredito, nao para o criterio que o produz.

## Achados

### 1. `maior` — o nulo de emparelhamento tem poder **exatamente zero** contra os 13 fechamentos observados, e a entrega so reconhece isso para 11 deles

§6.1 reporta o nulo como controle e conclui que "o nulo confirma o diagnostico por via
independente". Nao e via independente: e consequencia deterministica de §5, e nao apenas
para os 11.

Para os 11 de coeficiente identicamente zero, a propria entrega diz que embaralhar `count`
nao muda nada. Para os **2 restantes** (`T_9` sobre o estrato all-positive) a entrega nao
faz a conta, e ela fecha o argumento. O fechamento em `p=97` exige
`(p-5) | N·3473`, isto e `92 = 4·23` dividindo `N·23·151`, que reduz a **`N ≡ 0 mod 4`**.
Medi a coluna `count` das quatro tabelas do gate:

```
57 de 57 counts divisiveis por 4
p=97: 1680 31920 265200 1339968 4231656 9179280 14281920 16557696
      14487984 9521280 4589640 1538784 334992 40800 2280   -> 15/15
```

Como a permutacao so troca counts **entre estratos do mesmo primo**, qualquer valor que
caia no estrato all-positive e divisivel por 4, e os 2 candidatos fecham em **toda**
permutacao. Somados aos 11 invariantes por construcao, a probabilidade de fechamento sob o
nulo e **1 para cada um dos 13**. Toda a variancia medida (sigma = 0,140; `min 13, max 14`)
vem de candidatos que **nao** fecham no dado real.

Consequencia direta sobre §1: o criterio de sucesso pre-registrado exige que o candidato
"feche com frequencia baixa sob o nulo de emparelhamento". Para o conjunto de candidatos
que de fato fechou, essa terceira conjuncao era **insatisfazivel por construcao** — nenhum
resultado possivel deste experimento poderia te-la satisfeito. Um teste que so pode dar uma
resposta nao e controle, e §0 o conta como um dos dois.

Isto **nao** derruba o negativo: quem matou os candidatos foi o teste de identidade formal,
que refiz e confirmo. Derruba a caracterizacao da evidencia.

**Menor conserto:** em §0 e §6.1, dizer que o nulo de emparelhamento teve poder nulo contra
os fechamentos realizados, com a medida `57/57 counts ≡ 0 mod 4` como razao, e parar de
chama-lo de "via independente". Em §1, registrar que a terceira conjuncao do criterio de
sucesso era insatisfazivel para o conjunto realizado. Nenhum experimento novo: a medida
esta acima e sai da CSV que a propria entrega ja produziu.

### 2. `maior` — "sob qualquer das duas leituras o veredito nao muda" (§8) confunde veredito com criterio

§8 mede as duas leituras do gate (congelada: 11 fecham nos quatro primos; materializada:
13) e diz que o veredito e o mesmo nas duas. O **veredito** e mesmo o mesmo. O **criterio
que o sustenta** nao e:

- na leitura **congelada**, o criterio de morte pre-registrado de §1 fecha sozinho: todo
  candidato que fecha nos quatro primos colapsa para identidade;
- na leitura **materializada**, os 2 extras fecham nos quatro primos e **nao** sao
  identidade (`coeficientes_todos_zero=False`, na saida do proprio script). O ramo
  pre-registrado nao dispara. Pior: a propria §6.2 declara que para `T_9` o teste
  anti-`R-13` "nao e nem formavel", porque o candidato nao e polinomio em `p`. O que os
  refuta e a avaliacao em `p=109` e `p=113` — primos **fora do gate declarado**, escolhidos
  depois de ver quais candidatos sobraram.

A refutacao out-of-gate e boa evidencia — e direta, tem massa real e e reprodutivel; eu a
reproduzi. Mas e um **teste substituto**, introduzido post hoc, e a entrega o apresenta como
se as duas leituras fossem equivalentes tambem em rito. Como a propria §8 diz que "nenhuma
[leitura] e obviamente a certa", a assimetria entre elas precisa aparecer.

**Menor conserto:** trocar a frase por uma que separe as duas coisas — sob o gate congelado
o criterio de morte pre-registrado fecha; sob a variante materializada o veredito e o mesmo,
mas por teste nao pre-registrado (primos fora do gate), porque o anti-`R-13` nao e formavel
para `T_9`. Uma frase, sem medicao nova.

### 3. `menor` — a derivacao de §5 para `n` impar diferente de 7 nao demonstra o que afirma

§5 diz: *"Para os demais `n` impares, `E_7` zera pela antissimetria `c(n,d) = (-1)^d ·
c(14-n,d)` no grau central `d = 7`."*

A antissimetria da apenas `c(n,7) = −c(14-n,7)`. Isso nao forca nenhum dos dois a ser zero.
Contraexemplo ao **raciocinio** (nao ao resultado): a mesma antissimetria vale em `d=7` para
`n=2`, e `c(2,7) = −264 ≠ 0`, com `c(12,7) = +264`. O argumento como escrito nao distingue
`n` par de `n` impar, mas o fenomeno distingue.

O mecanismo correto: para `n` impar **≤ 7**, em `(1−x²)^n (1+x)^(14−2n)` os termos `j` e
`n−j` tem binomios iguais (por `C(14−2n, 7−2j) = C(14−2n, 7−2n+2j)`) e sinais opostos (`n`
impar), e cancelam aos pares; para `n` impar **> 7**, aplica-se a antissimetria para reduzir
a `n' = 14−n < 7`, que ja e zero. Ai sim a antissimetria entra — como segundo passo, nao
como o passo.

O **resultado esta certo**: computei a tabela inteira `c(n,d)` por conta propria e os 11
zeros sao exatamente os declarados. E defeito de prosa demonstrativa, nao de medicao.

**Menor conserto:** substituir a frase pelo argumento de pareamento acima, ou remover a
justificativa e apoiar-se na avaliacao numerica, que o script ja faz.

### 4. `menor` — "duas implementacoes independentes concordam" (§7) nao vale para `p=97`

§7 conclui "e fenomeno, nao bug de implementacao" porque duas implementacoes independentes
concordam nos 57 estratos. Mas o cabecalho do proprio controle declara que `FACTORS`, `chi`
e `factor_value` sao "copia verbatim de `granular_p97_estratos_sinais.cpp`" — o programa que
produziu a tabela congelada de `p=97`. Para `p=97` a concordancia e definicional, nao
independente.

Contei os estratos: 14 + 14 + 14 (61/73/89) + **15** (97) = 57. Ou seja **15 dos 57**
estratos comparados nao sao evidencia de independencia.

O achado **nao morde a conclusao**: os zeros que constituem a anomalia estao em 61/73/89,
exatamente os 42 estratos onde a comparacao e genuinamente cruzada (modulo Python ausente ×
definicoes do `.cpp`). A frase e que cobre mais do que carrega.

**Menor conserto:** qualificar a frase — independencia real nos 42 estratos de 61/73/89,
concordancia definicional nos 15 de `p=97`.

### 5. `menor` — o produto `(p−5)` de §4 esta errado

§4 escreve o esperado ingenuo como `464 / 29.399.424`. O produto correto e
`56 · 68 · 84 · 92 = 29.428.224`. Diferenca de 28.800.

Nao muda nada: a leitura era de ordem de grandeza ("≈ 0", e de fato `1,58 × 10⁻⁵`). Registro
porque numero conferivel errado num documento que sera auditado custa mais depois do que
agora.

**Menor conserto:** trocar `29.399.424` por `29.428.224`.

### 6. `menor` — a ultima linha do artefato principal diz o contrario de §0

`gate_graus_caudas_s1_311.py` encerra com `veredito_do_gate: HA_CANDIDATO`, enquanto §0 diz
"Nenhum candidato sobreviveu". As duas estao certas em estagios diferentes — o gate aprova
11, o teste de identidade os mata — mas quem diffar o artefato contra o texto bate numa
contradicao aparente, e o artefato e a fonte.

**Menor conserto:** nomear o estagio na linha de resumo, p.ex.
`veredito_do_gate=HA_CANDIDATO(11) ; veredito_pos_anti_R13=NENHUM_SOBREVIVENTE`.

## Explicação rival

**A alternativa mais barata que produziria exatamente o mesmo resultado:** o gate nunca teve
acesso a informacao que procurava, e o negativo mede a estratificacao, nao a camada.

O argumento e forte e o construi ate onde da. A coluna `zeros` e constante igual a 0 nas 57
linhas (confirmei), logo o estrato e determinado por `negs` sozinho, e cada primo entrega um
vetor de counts de dimensao no maximo 15. `elementary_coeff(14, n, d)` nao depende de `p`.
Portanto os 464 candidatos sao, todos, funcionais lineares de um vetor de ~15 numeros com
coeficientes independentes de `p`. Tudo que distingue uma quadrupla de `D4` de outra dentro
do mesmo `negs` foi agregado antes de o gate rodar. Um residuo da camada `J(p)=2u` que nao
sobreviva a essa agregacao produz "nenhum candidato" de forma indistinguivel de "nao ha
residuo".

**Por que ela nao e bloqueante aqui:** a rival competiria com a conclusao se a conclusao
falasse da camada. Ela nao fala. §9 restringe por escrito — *"Nao afirmo nada sobre ...
`c₄(Γ_e)` fora da decomposicao por estratos de sinais"* — e a entrega ja aponta o invariante
mais fino como o proximo passo. A rival esta **dentro** do escopo declarado, nao contra ele.
E o que a mantem fora do bloqueio e uma linha de §9, entao ela nao pode ser retirada: se o
escopo de §9 for afrouxado em qualquer reescrita futura, este achado vira bloqueante.

Rival testada e **descartada**: "os 11 zeros sao artefato do codigo da outbox". Reimplementei
`c(n,d)` do zero, sem ler a implementacao da entrega, e obtive os mesmos 11 e nenhum a mais.

## O que não caiu

Tentei derrubar e nao consegui:

- **os 11 fechamentos sao identidade formal.** Verificado por implementacao independente.
  `c(n,7)=0` para os 7 `n` impares (mais `paridade::negs_impar`, que e a soma deles) e
  `c(7,9)=c(7,11)=c(7,13)=0`. Exatamente 11, exatamente os listados;
- **os artefatos reproduzem, e do zero.** Recompilei o `.cpp` e a CSV saiu identica a
  entregue; os tres scripts Python rodaram limpos. A afirmacao de §0 de que a metade
  **formal** do criterio de morte nao disparou esta correta;
- **o ground truth apareceu no output do programa**, como o papel exige, e antes da
  interpretacao: 244 celulas / 0 divergencias, `abs(D4)` exato nos quatro primos, `S1-309`
  reproduzido 29/29 por rota diferente da original;
- **a refutacao out-of-gate e solida.** `p=109` e `p=113` tem massa all-positive real e nao
  fecham (residuos 32 e 72). Reproduzi. O achado 2 e sobre o **estatuto** desse teste, nao
  sobre sua validade;
- **R2 se sustenta**, e por caminho que nao depende do achado 1: quatro primos no gate mais
  tres fora, por duas rotas (forma fechada e reenumeracao). O piso de reprodutibilidade do
  papel esta atendido sem precisar contar o nulo de emparelhamento. O conserto do achado 1
  **nao** deve rebaixar o rigor declarado;
- **a entrega reportou contra o proprio interesse.** §8 documenta um defeito do gate que
  aumenta a contagem de fechamentos de 11 para 13 — quer dizer, o achado que mais poderia
  ter salvado a hipotese foi levantado pelo executor, medido nas duas leituras, e nenhuma
  foi adotada por conveniencia. §7 declara a lacuna do modulo ausente do bundle sem
  esconde-la atras do contorno que funcionou. Isso e o oposto do modo de falha de `OP-097`;
- **nenhuma contradicao interna.** Varri os numeros de §3 a §8 uns contra os outros e contra
  as saidas: batem. O unico numero errado do documento e o de §4 (achado 5), e ele nao e
  usado em lugar nenhum;
- **nenhum claim promovido, nada escrito em `obsidian/`.** Os scripts do legado que gravam
  por caminho hardcoded nao foram executados, e conferi que a outbox e a unica arvore
  tocada.

## Oportunidades

Ja registradas nesta rodada, a partir de `outbox/propostas.md` (papel §12 — confirmei as 4
propostas do executor; `propor.js` criou `T-053` e encaminhou as 3 restantes):

- **`OP-115`** (pesquisa) — `N_all_positive` zera em 4 dos 7 primos medidos;
- **`OP-116`** (defeito, `conclusao-alem-da-amostra`, para `montador-contexto`) — o gate de
  `S1-309` julga grupo presente em um primo so como se fosse gate completo;
- **`OP-117`** (defeito, `divergencia-nao-comparada`, para `montador-contexto`) — modulo
  `auditoria_classificacao_quadratica_c4_gamma` ausente do bundle e das exclusoes;
- **`T-053`** — orbitas de `D4` sob o estabilizador dos 14 fatores.

Nova, nascida do achado 1 e generalizavel para fora desta tarefa:

- **`OP-118`** (defeito, `divergencia-nao-comparada`, para `agente-cientifico`) — nulo entra
  como controle sem que ninguem meca o poder dele contra os candidatos que ele deveria
  testar. Exigir a medida e trabalho novo, entao vai como oportunidade e **nao** como
  condicao deste parecer (papel §10).

## Menor conserto

Este parecer e `maior`, nao `bloqueante`: nao ha nada a refazer e nenhum numero a remedir.
Basta reescrever escopo, com a medida que este parecer ja entrega:

1. **§0 e §6.1** — declarar que o nulo de emparelhamento teve poder nulo contra os 13
   fechamentos realizados (`57/57 counts ≡ 0 mod 4`), remover "via independente", e parar de
   conta-lo como um dos dois controles que sustentam o rigor. **Manter R2**, que se apoia na
   reprodutibilidade;
2. **§1** — registrar que a terceira conjuncao do criterio de sucesso era insatisfazivel
   para o conjunto de candidatos realizado;
3. **§8** — separar veredito de criterio: congelada fecha pelo ramo pre-registrado;
   materializada chega ao mesmo veredito por teste substituto fora do gate;
4. **§5** — trocar a justificativa da antissimetria pelo argumento de pareamento, ou
   apoiar-se na avaliacao numerica;
5. **§7** — qualificar a independencia: real nos 42 estratos de 61/73/89, definicional nos
   15 de `p=97`;
6. **§4** — `29.399.424` para `29.428.224`;
7. **artefato** — nomear o estagio na linha final de `gate_graus_caudas_s1_311.py`.

Os itens 1 a 3 sao o que faz este parecer ser `maior`. Os itens 4 a 7 sao `menor` e
poderiam seguir sem bloquear nada.

## research/oportunidades/OP-115-n-all-positive-de-c4-gamma-e-zera-em-4-dos-7-primos-medidos.md

---
id: OP-115
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: T-050
criado_em: 2026-08-16
atualizado_em: 2026-08-16
---

# OP-115 — N_all_positive de c4(Gamma_e) zera em 4 dos 7 primos medidos

## Oportunidade

`N_all_positive(p)` — o numero de quadruplas de `D4` cujos 14 fatores de `c4(Gamma_e)` sao
todos residuos quadraticos — nao se comporta como o heuristico de independencia previa, e a
regra que separa os primos em que zera dos primos em que nao zera nao e nenhuma congruencia
de `p` ate modulo 32.

## Por que vale

Medido em T-050: `N_all_positive(p) = 0, 0, 0, 1680, 0, 1680, 2520` para
`p = 61, 73, 89, 97, 101, 109, 113`. O heuristico de independencia `|D4|/2^14` daria entre
667 e 8773 — logo os zeros nao sao ruido de amostra pequena. Todos os sete primos sao
`p == 1 mod 4`, e nem `p mod 8` nem `p mod 32` separam os casos.

O numero foi reenumerado do zero dentro de T-050
(`research/tarefas/T-050/outbox/codigo/reenumera_counts_controle.cpp`), com dois controles:
`d4_count` bateu a forma fechada `(p-2)(p-3)(p-4)(p-5)` nos sete primos, e 57/57 estratos
sairam identicos as tabelas congeladas do lab. Logo e fenomeno medido, nao artefato de
implementacao.

Ganho concreto: `N_all_positive` e o unico eixo de dependencia all-positive do gate — e a
quantidade de que os dois unicos fechamentos nao-triviais de T-050 dependiam. Uma estrutura
que zera em exatamente metade dos primos medidos e o tipo de sinal que a escada de Paley
existe para procurar. Os valores nao-zero (1680, 1680, 2520) sao todos divisiveis por
`24 = 4!` — 70, 70 e 105 conjuntos nao-ordenados — o que sugere contagem de orbitas e liga
esta oportunidade diretamente ao pivo de `T-053`.

O que se perde ao nao fazer: o gate continua consumindo `N_all_positive` como entrada opaca,
e qualquer fechamento que dependa dela fica sem explicacao de por que existe em uns primos e
nao em outros.

## Custo estimado

Baixo a medio. O enumerador ja existe e ja e parametrizado por primo: percorre `D4` para os
sete primos em 12,8 s. Estender a faixa de primos e barato; o que pode encarecer e a parte
teorica — decidir qual invariante testar contra a serie de zeros, se as congruencias simples
ja foram descartadas.

## Critério de morte

Estender a medicao a uma faixa maior de primos `p == 1 mod 4` e a serie de `N_all_positive`
nao admitir nenhuma regra alem de "ora zero, ora nao": nem congruencia, nem criterio de
decomposicao, nem contagem de orbitas que reproduza os multiplos de 24 observados. Negativo
limpo — o zero seria coincidencia de amostra de sete e a linha se encerra.

## Busca de duplicata

Buscado `all_positive` e `all-positive` em `research/oportunidades/`: zero ocorrencias fora
desta. Buscado `S1-309` e termos de bundle: os achados vizinhos (OP-095, OP-101, OP-104,
OP-113) sao todos sobre montagem de contexto, nao sobre a quantidade medida. Sem duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-116-gate-de-s1-309-julga-grupo-presente-em-um-primo-so-como-se-f.md

---
id: OP-116
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aberta
origem: T-050
papel_alvo: montador-contexto
criado_em: 2026-08-16
atualizado_em: 2026-08-16
---

# OP-116 — gate de S1-309 julga grupo presente em um primo so como se fosse gate completo

## Oportunidade

`mapa_estratos_nao_globais_s1_309.py` ignora estrato ausente em vez de registra-lo, entao um
grupo que existe em um unico primo recebe UM residuo e mesmo assim e escrito na coluna
`status_gate` lado a lado com os grupos que fecharam nos quatro primos — a coluna afirma
sobre um universo maior que o medido.

## Por que vale

`S1-311` exige textualmente que o candidato "feche nos quatro primos". O artefato nao
registra a diferenca entre "fechou nos quatro" e "fechou no unico em que existe", e o leitor
da CSV nao tem como distinguir.

Em `S1-309` o defeito era latente: os dois grupos afetados — `individual::n=0` e
`complemento::pair=0`, que so existem em `p=97` porque `N_all_positive = 0` nos outros tres
(ver [[research/oportunidades/OP-115-n-all-positive-de-c4-gamma-e-zera-em-4-dos-7-primos-medidos.md]]) — deram FALHA, e ninguem notou que a FALHA tinha vindo de uma amostra de um.
Sob graus e caudas ele acorda: em T-050, com `T_9`, os dois viraram FECHA com residuo unico,
e so nao viraram candidato porque T-050 os refutou fora do gate, em `p=109` e `p=113`.

O que se perde ao nao fazer: a proxima extensao do gate herda o mesmo falso positivo, sem o
controle externo que o pegou desta vez. O controle foi acidental — nao ha nada no gate que o
garanta na proxima.

## Custo estimado

Baixo. A correcao e emitir `primos_presentes` como coluna da CSV e marcar `INCOMPLETO` quando
o valor for diferente de 4. Nao muda o julgamento de nenhum grupo completo, so torna visivel
a amostra sobre a qual cada linha foi julgada.

## Critério de morte

Reexecutar o gate com a coluna `primos_presentes` e todos os grupos sairem com
`primos_presentes = 4` — nenhum grupo do corpus sendo julgado sobre amostra parcial. Isso
tornaria o campo redundante, e o defeito seria especifico dos dois grupos de `p=97` ja
refutados, nao uma forma que se repete.

## Busca de duplicata

Buscado `S1-309` em `research/oportunidades/`: zero ocorrencias fora desta. Buscados os
achados de bundle e montagem (OP-043, OP-095, OP-101, OP-104, OP-113): todos sobre teto,
truncamento ou hash de fonte, nenhum sobre a semantica da coluna de gate. Sem duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-117-modulo-auditoria-classificacao-quadratica-c4-gamma-ausente-d.md

---
id: OP-117
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-050
papel_alvo: montador-contexto
criado_em: 2026-08-16
atualizado_em: 2026-08-16
---

# OP-117 — modulo auditoria_classificacao_quadratica_c4_gamma ausente do bundle e das exclusoes

## Oportunidade

A montagem do bundle nao segue as dependencias de import dos scripts que inclui: um modulo de
que dois scripts do bundle dependem nao esta em `arquivos/` nem aparece nas exclusoes de
`prova-contexto.md`, e nada compara a lista de fontes contra o que os scripts realmente
importam.

## Por que vale

`contra_auditoria_p61_e7_e8.py` e `classificacao_excecoes_agregados_e7.py` — os dois scripts
que produziram as tabelas de `p=61/73/89` — importam `FACTORS`, `chi` e `factor_value` de
`auditoria_classificacao_quadratica_c4_gamma`. Esse modulo nao esta em `arquivos/` do bundle
de T-050 e nao aparece nas exclusoes declaradas em `prova-contexto.md`.

A distincao importa: **nao e truncamento declarado**. Truncamento o executor le e contorna,
porque a montagem disse que truncou. Isto e dependencia que a montagem nao seguiu e nao
declarou — as duas representacoes do que o bundle contem (a lista de fontes e o grafo de
imports dos scripts incluidos) nunca foram comparadas, e a divergencia so apareceu no
primeiro uso real.

Em T-050 a lacuna foi contornada reenumerando com as definicoes do `.cpp`, que estava no
bundle, e as 57 contagens bateram. Mas o contorno so existiu porque havia uma segunda
implementacao do mesmo objeto — nao havera sempre.

O que se perde ao nao fazer: a proxima montagem deste lab entrega tabelas cuja definicao de
fator o executor nao pode ler, e a auditoria vira confianca.

## Custo estimado

Baixo a medio. O caso minimo e incluir o modulo. O conserto que fecha a forma e a montagem
varrer os `import`/`from` dos scripts que inclui e ou trazer o alvo, ou declara-lo nas
exclusoes com motivo — o que transforma a divergencia silenciosa em item lido.

## Critério de morte

Varrer os imports de todos os scripts ja incluidos em bundles montados e nao encontrar
nenhuma outra dependencia nao-declarada. Isso faria de `auditoria_classificacao_quadratica_c4_gamma`
um esquecimento isolado, corrigivel adicionando o arquivo, e nao uma lacuna estrutural da
montagem que valha automatizar.

## Busca de duplicata

Buscado `auditoria_classificacao`, `prova-contexto` e `exclusoes` em `research/oportunidades/`.
Encontrados OP-043 (bundle/instrucoes.md sai truncado), OP-095 e OP-104 (teto e objeto medido
contra o teto), OP-101 (ordem de build e transicao), OP-113 (fonte viva muda entre plan e
build). Todos sobre tamanho, ordem ou hash das fontes ja listadas; nenhum sobre fonte que a
lista nunca contemplou. Sem duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
