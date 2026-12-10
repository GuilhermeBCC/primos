---
id: bundle:e3894f8c-2309-4aa7-9b07-0f20cb592060:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:e3894f8c-2309-4aa7-9b07-0f20cb592060
---

# Contexto — T-328

## fontes-legadas/brain/REGISTRY.md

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
| C-020 | Transição NP×CM: Lei Ressonador governa SAT→UNSAT | ✅ | `brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` — comando no cabeçalho do próprio fonte (`g++ -O3 -march=native -std=c++17 -o npcm np_cm_transition.cpp -lm`); saída em `brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md`: 664.579 primos até 10⁷ (332K split, 332K inert), 21 primos ressonantes e 23 não-ressonantes com q ≤ 199, 15s de execução. As "3 frentes unificadas" que esta célula abreviava são as declaradas no cabeçalho do fonte: Frente C (K_crit ≈ 0.43·π(B)² no Jacobsthal boundary, SAT→UNSAT) e Frente B (q | N_p com excesso ⟺ (-3/q) = +1). Localizado por `research/entregas/T-009-c-020.md` (11/ago) e medido em disco por `RC-T-032` (13/ago); nomeado aqui em 21/ago para fechar o achado 1 de `RC-C-020`. **O achado 3 de `RC-C-020` continua de pé e não é fechado por esta célula:** o verbo "governa" afirma causalidade que evidência de correlação não autoriza | 15/mai |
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
| C-097 | Equivalência algébrica 𝒫_k ≡ f(A, A²,…, Aᵏ) | ✅ | `TEOREMA_COMPLETUDE.md` §6 (Teorema 2, Equivalência com A²) e §7 (Teorema 3, Hierarquia de Completude). **Dividido em 21/ago pelo achado 1 de `RC-C-097`.** A linha anterior empacotava dois enunciados sob um `+` — esta equivalência e a barreira espectral — e um único status não decide dois enunciados. A barreira saiu para **C-112**. ⚠️ `algebraic_hierarchy.py`, citado aqui desde maio, **não existe neste repositório** (medido por `AUD-REGISTRY-79` §3, reconferido em 21/ago: zero ocorrências fora de arquivos `.md` que o citam) | 30/mai |
| C-112 | **Barreira espectral (no_go):** grafos fortemente regulares cospectrais com os mesmos parâmetros (n, r, λ, μ) não são distinguidos por nenhum nível 𝒫_k da hierarquia algébrica | ✅ | `TEOREMA_COMPLETUDE.md` §8 (Teorema 4, Limite Fundamental), com prova encerrada em ∎ e verificação Shrikhande vs L(K₄), ambos SRG(16,6,2,2): colisão persistente em 𝒫_k para k=1..8. **Nasce em 21/ago da divisão de `C-097` pedida pelo achado 1 de `RC-C-097`; depende_de C-097.** O passo 1 do menor conserto foi executado nesta rodada e a barreira é **resultado próprio, não corolário**: está rotulada Teorema 4 num documento que reserva "Corolário" para §5 (Corolários 1–3); a prova acrescenta um ingrediente ausente da equivalência — o fechamento em dimensão 3 da álgebra span{I, A, J−I−A} do SRG; e carrega hipótese própria e mais estreita. ⚠️ **Escopo corrigido na divisão:** `C-097` afirmava a barreira para cospectrais **em geral**, e a prova de §8 estabelece só para SRGs cospectrais **de mesmos parâmetros** — medido por `research/entregas/T-011-c-097.md`. Rigor a atribuir por quem migrar: afirmação de impossibilidade só chega a R3+ com prova ou varredura exaustiva do espaço, e o par Shrikhande/L(K₄) é uma amostra. `C-096` registra que o FWL com egonets **supera** esta barreira, e §8 explica por quê (egonets carregam informação não-polinomial em A): não há tensão entre C-096 e C-112 | 30/mai |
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
| C-043 | R_crivo(x) < 0 em todo x medido em [10⁹, 10¹⁸], crescendo monotonicamente em direção a zero; a extrapolação `L + a/ln(x)` sobre os 9 pontos com x ≥ 10¹⁰ dá **L = -0,0289** (RMSE 6,5e-4), **condicionada** à exclusão declarada de x = 10⁹ (assinatura GUE) | ✅ | `auditoria_r_crivo.cpp` (autocontido: sem argumentos, entradas fixas no fonte; compilar e executar é o comando). **Número corrigido em 21/ago por `RC-C-043`, correção parcial: cai o valor, não o sinal.** O `-0.034` anterior era o limite do ajuste de 10 pontos (`+0,034148`, RMSE 0,0195) com o sinal invertido, e nenhum dos 10 pontos medidos vale -0,034 (o mais próximo é -0,048). O ajuste de 9 pontos tem RMSE 30× melhor; o de 8 pontos (controle) dá -0,027486. **Rigor sustentado: R2** — um único conjunto de 10 pontos, uma configuração, sem método independente. `RC-C-043` achado 3 (`maior`) continua aberto e não é fechado aqui: a exclusão de x = 10⁹ decide o sinal e não foi declarada como critério prévio; separar "converge para -0,029" de "cresce devagar sem limite" exige pontos em x ≥ 10¹⁹, que é medição nova. A linha de conclusão do próprio `auditoria_r_crivo.cpp` ("AMBOS contradizem") está errada e é `OP-015` | mai |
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

## fontes-legadas/brain/.research/STATE.md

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

## fontes-legadas/brain/.research/RETRACTIONS.md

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
atualizado_em: 2026-08-29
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

- **agente-cientifico:** na etapa 0 seleciona e congela o contexto; da etapa 1 em diante
  executa apenas a tarefa do bundle que congelou; nao integra nem promove. O papel
  `montador-contexto`, que fazia a etapa 0 ate 2026-08-25, foi aposentado nele;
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
Contrato completo em [[research/governanca/FLUXO.md]] §1.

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

## research/governanca/FLUXO.md

---
id: research.governanca.fluxo.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-11-28
---

# Fluxo de trabalho

**Autor intelectual:** Guilherme Farias Lima

Este é o manual de operação inteiro. Junto com `AGENTS.md` (regras de todos) e os arquivos de
`research/governanca/papeis/` (como fazer cada papel), é toda a norma do projeto. As decisões
que a originaram estão em [[research/governanca/DECISOES.md]]. Até 2026-11-28 este conteúdo
estava espalhado em 34 arquivos; o texto antigo está no commit `348f3182` (`DEC-013`).

## 1. Quem faz o quê

**Um agente orquestra** (`DEC-013`). Ele pega a ordem, entrega cada etapa a um subagente com o
arquivo do papel, transiciona o que é dele e roda o preflight. Ele **não** executa nem julga por
interposta pessoa: veredito é do subagente que leu os artefatos (§2). Todo subagente dele
assina `sub-<orquestrador>-<letra>`, letra nova por etapa (§2.1) — **nunca** só o nome de papel
(`integrador`, `critico`): a linhagem é o rótulo do subagente, e o nome de papel sozinho não conta.
Desde `DEC-014` cada subagente independente — lançado do zero, com `--ator` próprio e sem herdar
o contexto de quem executou ou julgou a etapa anterior — é **uma** linhagem, e o nível 3 (§14)
pede três delas, que um orquestrador sozinho alcança com três subagentes.

**O subagente lê só o arquivo do papel e a pasta.** O arquivo do papel é autossuficiente:
quem atua num papel não procura norma fora dele e faz **somente** o que ele autoriza.

| papel | arquivo | faz | nunca faz |
|---|---|---|---|
| `planejador` | [[research/governanca/papeis/planejador.md]] | transforma oportunidade em tarefa: critério de morte, artefato, duplicata, menor conserto, cabe num ciclo; recusa por padrão, com motivo | criar tarefa que promove claim ou sem critério de morte; executar o que criou; julgar mérito |
| `curador` | [[research/governanca/papeis/curador.md]] | abre **lab** quando a oportunidade é grande demais para uma tarefa (quatro testes, três passam, o 3 é obrigatório) | abrir lab sem critério de encerramento; dirigir o lab que abriu |
| `diretor` | [[research/governanca/papeis/diretor.md]] | por lab: formula objeto e critério de encerramento, traça plano, destrava tarefa bloqueada, registra técnica descartada, extrapola, declara exaustão | executar o que criou; repetir técnica descartada sem dizer o que mudou |
| `agente-cientifico` | [[research/governanca/papeis/agente-cientifico.md]] | etapa 0: monta e congela o bundle; etapa 1: aceita o contrato, executa, entrega na `outbox/` | alargar o bundle depois de congelado; mudar objetivo ou critério; promover; integrar a própria entrega |
| `revisor-critico` | [[research/governanca/papeis/revisor-critico.md]] | julga **mérito**: a evidência sustenta a conclusão? Constrói a explicação rival mais barata; fecha parecer; critica o fluxo (§13) | integrar; reescrever a entrega; revisar o que produziu ou montou |
| `revisor-integrador` | [[research/governanca/papeis/revisor-integrador.md]] | julga **conformidade** e integra: uma transição canônica, idempotente; move a oportunidade de origem; cria claim nativo (§12) | reexecutar com parâmetros novos; consertar resultado; integrar sem a barra completa |
| `zelador` | [[research/governanca/papeis/zelador.md]] | drena a fila de `research/zeladoria/` até zero: cada item sai por `resolver` ou `promover` | julgar mérito; mudar norma (item que muda norma sempre promove) |

Curador, diretor e planejador decidem **o que perseguir**; nenhum julga, classifica ou promove.

**Onde a tarefa e o lab nascem, a fronteira vem antes** (`AGENTS.md` §2.13, `DEC-015`). Linha de
pesquisa — tarefa, lab ou exploração em chat — só abre com `fronteira.md`: melhor resultado
publicado, problema aberto, delta alvo e prazo. O planejador pergunta o delta antes de aceitar
oportunidade `pesquisa`; o diretor lê a fronteira antes da `lab.md` e, se não houver, formulá-la é a
primeira entrega; o `agente-cientifico` faz a busca externa antes do experimento. Nada disso espera
pelo dono. Lab e tarefa já vivos escrevem a fronteira na próxima sessão que tocar neles.

A cadeia de entrega é `agente-cientifico → revisor-critico → revisor-integrador → canônico`, e
ninguém pula etapa. O papel `montador-contexto` foi aposentado em 2026-08-25 e virou a etapa 0
do `agente-cientifico` (`research/ferramentas/papeis.js` traduz o nome antigo).

**O dono** é fonte e veto (`AGENTS.md` §2.12). O que ele cria entra na fila na frente, sem
passar pela triagem do planejador.

## 2. Separação de atores

Cada ator assina com o próprio `--ator`, em toda transição. A separação é **por entrega**, não
por identidade: em tarefas diferentes, qualquer combinação pode. O código impõe:

| exclusão | onde | por que |
|---|---|---|
| crítico ≠ executor | transição para `em_revisao` | ninguém julga o mérito do que produziu |
| integrador ≠ executor | transição para `concluida` | ninguém atesta o rito do que produziu |
| integrador ≠ crítico | transição para `concluida` | dois pareceres do mesmo ator são um parecer escrito duas vezes |
| executor ≠ julgador, já na montagem | transição para `montando_contexto` | quem julgou não escolhe as fontes do conserto do próprio veredito. Contam quatro julgadores: quem abriu o mérito, quem o fechou, quem devolveu e quem bloqueou pelo rito |
| quem assina = quem montou | transição para `contexto_pronto` | sem isto o julgador montava o bundle e pedia a um terceiro que carimbasse |

"Quem deu o parecer de mérito" são os dois degraus: quem abriu `em_revisao` e quem fechou
`em_revisao → em_conformidade`. As recusas aparecem como `SEPARACAO_VIOLADA` e
`QUORUM_INSUFICIENTE`.

`executor ≠ montador` caiu com o papel `montador-contexto`. O que ela protegia ("quem escolhe as
fontes não mede dentro delas") passou a ser garantido por prova escrita: o bundle congela por
digest antes da execução, `prova-contexto.md` registra o que ficou de fora e por quê, e o crítico
julga a seleção de fontes (pergunta 10 de `revisor-critico.md` §2). Se essa pergunta sair de lá,
a troca deixa de existir.

### 2.1 Subagentes

Separação barrada significa **falta de ator, não falta de trabalho**. O subagente resolve isso,
e é legítimo porque a separação protege julgamento independente, não uma lista de nomes: ele
tem contexto próprio e lê os artefatos com os próprios olhos.

- **Nome:** `sub-<ator>-<letra>` — o que o `despertar` aloca no campo `subator` quando o oferece;
  fora disso, a próxima letra livre para o seu nome. Nunca
  reaproveite nome de subator que já transicionou; dois contextos sob um nome apagam no ledger o
  que a separação mede.
- **Primeiro despertar do subator** preserva o vínculo:
  `npm run research:despertar -- --ator <subator> --tarefa <T-NNN> --reservar`. O `--tarefa` é
  só de subator: não fura a prioridade, não pega zeladoria, não procura substituto. Se uma
  guarda recusar, a recusa é o resultado.
- **Entregue a ele** a identidade, a pasta da tarefa e o arquivo do papel. Nada mais. Diga por
  escrito que recusar é resultado legítimo e que `concluida`, `falhou` e `cancelada` são
  irreversíveis.
- **Nunca:** entregar veredito ("a entrega está boa", "o parecer é `menor`"); escolher a prova
  (aponte a pasta, ele lê); gerar outro subator para conseguir outra resposta — **um subator
  por etapa, e a recusa dele vale**; transicionar no nome dele, ou ele no seu.
- **Profundidade 1:** subator não cria subator. Se `subator` vier `null`, você é subator: vá
  para §5.

Fila vazia não se resolve com subator: isso seria fabricar trabalho. A diferença está em
`recusadas` — esgotamento nomeia os barrados; fila vazia não nomeia ninguém.

## 3. Pegar trabalho: o despertar

```
npm run research:despertar -- --ator <ator> --reservar
```

A ordem traz `tarefa` (ou `lab`), `papel`, `arquivo_do_papel`, `pasta`, `proximo_estado`,
`porque` e `oportunidades` (achados abertos que alcançam a ordem — leia-os; o teto é 12, e o
excesso vem em `oportunidades_omitidas` com o comando que lista o resto). Em ordem de
esgotamento vem também `subator`.

- **`ordem: null`** — leia `recusadas`. Fila vazia: pare e diga isso em uma linha. Esgotamento
  (*"sem ator elegível"*): §2.1.
- **`proximo_estado: null`** — degrau de veredito. Reservar cria uma **lease de veredito** de 1 h
  (`lease_veredito_token`); você julga e transiciona você mesmo, com `--verdict-token`.
- **Uma ordem por ator por rodada.** Encadear faz o mesmo ator ser os três papéis.

A escada, na ordem em que `despertar.js` atende (as linhas 1–6 e 9–12 são o array
`PRIORIDADE`; confira com `node -p "require('./research/ferramentas/despertar.js').PRIORIDADE.map(p=>p.estado)"`
antes de mexer aqui):

| # | condição | papel |
|--:|---|---|
| — | etapa elegível da frente admitida em `piloto-frente-admitida.md` (`DEC-008`) | o que o estado pede — antes de tudo, quando ativa |
| 0 | item `aberta` na fila de zeladoria | `zelador` |
| 1 | `devolvida` | o executor: consertar defeito formal é de quem entrega |
| 2 | `resultado_entregue` | `revisor-critico` |
| 3 | `em_conformidade` | `revisor-integrador` |
| 4 | `em_revisao` | `revisor-critico` |
| 5 | `executando` com lease expirada | o papel da tarefa: readquira e retome |
| 6 | `reivindicada` com lease expirada | o papel da tarefa: confira antes de readquirir (`OP-376`) |
| 7 | parecer `bloqueante` `aberta` travando tarefa viva em `bloqueada` | `revisor-critico`: fechar por `resolver` ou `retirar` |
| 8 | tarefa `bloqueada` cuja causa já caiu | `diretor`: uma transição (reabrir ou cancelar) |
| 9 | `contexto_pronto` | `agente-cientifico` |
| 10 | `montando_contexto` | o mesmo, e só o dono vigente da montagem |
| 11 | `contexto_pendente` | o mesmo: montar é a etapa 0 dele |
| 12 | `criada` | idem |
| 13 | tarefa `bloqueada` cuja causa não caiu | `diretor`: decompor, reescopar ou `--superar-bloqueio` |
| 14 | falha que o lab não absorveu | `diretor`: registrar técnica descartada |
| 15 | lab aberto sem tarefa viva | `diretor`: formular objeto e traçar plano |
| 16 | oportunidade com `destino: lab` | `curador` |
| 17 | vaga na fila e oportunidade elegível | `planejador` |
| — | as guardas provam que não sobrou ator elegível | gerar subator (§2.1); dispara de dentro da faixa |
| — | nada atende | pare |

Por que a ordem é esta: fechar o que já foi pago vem antes de abrir frente nova. A zeladoria vem
primeiro porque é a única fila que termina em zero toda rodada. O degrau 7 só serve parecer que
**trava** tarefa viva, e o crítico não reabre nada — fechado o parecer, a causa cai e o 8 serve
o diretor. **Causa caída** exige as três: a oportunidade do último bloqueio está `encerrada` ou
`recusada`; nenhuma causa anterior segue viva; e nenhum parecer `bloqueante` segue `aberta`
contra a tarefa. Nas faixas 8 e 13, quem produziu o bloqueio não decide o próprio reescopo, e tarefa congelada por
`OP-378` não é servida (`bloqueadasElegiveis`). Os degraus 7 e 8 cedem depois de `ATORES_ANTES_DE_ESCALAR` (2) atores distintos
receberem a pasta sem que ela ande. Quem escreveu o parecer pode fechá-lo; quem executou a
entrega julgada, não.

## 4. Ciclo da tarefa

```
criada → contexto_pendente → montando_contexto → contexto_pronto → reivindicada →
executando → resultado_entregue → em_revisao → em_conformidade → concluida | falhou | cancelada
```

- `em_revisao` vai direto a `falhou`: mérito reprovado encerra na hora.
- **Devolução por defeito formal:** `em_conformidade → devolvida → reivindicada → executando →
  resultado_entregue → em_revisao …`. A reentrega compara o digest da `outbox/` e recusa se nada
  mudou: a devolução se desfaz por conserto, nunca por transição.
- **Entrar em `executando`**, duas rotas: direta, `contexto_pronto → executando`, só para quem
  assinou `contexto_pronto` (lease de 4 h, token em `CLAIM_TOKEN=` no stderr); ou longa,
  `contexto_pronto → reivindicada → executando` (claim lease de 5 min, renovada por 4 h). A
  devolução sempre passa pela lease de 5 min.
- **Montagem:** `create → contexto_pendente → montando_contexto → [montar bundle] →
  contexto_pronto`. Monte **depois** de `montando_contexto`, nunca antes. `assemble` já faz o
  `plan`: use `plan` para inspecionar ou `assemble` para montar, nunca os dois no mesmo
  diretório. Montagem abandonada expira em 4 h; a autoaresta `montando_contexto →
  montando_contexto` registra a nova posse.
- **Token:** é emitido pelo sistema em `reivindicada` e lido de `lease/lease.md`. Token errado
  devolve `CLAIM_LEASE_REQUIRED`; confira primeiro se o token veio da lease. Renove execução
  longa antes de expirar: `node research/ferramentas/lease.js renew --lease <pasta>/lease --token <token> --ttl-ms 14400000`.
- **Transição:**
  `node research/ferramentas/tarefas.js transition --root research/tarefas --id <T-NNN> --status <estado> --reason "<o que aconteceu>" --ator <ator> [--claim-token <token>] [--verdict-token <token>]`.
- Cada transição grava `eventos/NNNNNN-*.md` append-only, encadeado por hash; `tarefa.md` é
  projeção da cadeia e `verify` a confere.
- **Isolamento:** o executor vê só `research/tarefas/T-NNN/`, lê só o bundle e escreve só na
  `outbox/`, dentro da allowlist de `bundle/outbox/MANIFESTO.md`. Caminho absoluto, `..`, link
  simbólico e destino fora da tarefa são recusados. É controle de aplicação, não sandbox do
  sistema operacional.

## 5. Quando a tarefa não anda

As portas que barram, e todas estão certas:

- `PROPOSTAS_PENDENTES` — o executor propôs algo na outbox; rode `propor.js confirmar` antes de revisar;
- `PARECER_AUSENTE` — `em_conformidade` exige parecer:
  `node research/ferramentas/revisao-critica.js criar --alvo <T-NNN> --severidade bloqueante|maior|menor --titulo "<o que mediu>"`;
- `PARECER_BLOQUEANTE_ABERTO` — o parecer é resolvido (`resolvida`/`retirada`) ou a tarefa vai a
  `bloqueada` com `--oportunidade`. Levantar bloqueio é fechá-lo, não contorná-lo;
- `SEPARACAO_VIOLADA` / `QUORUM_INSUFICIENTE` — não force e não desista: outro ator, ou subagente (§2.1);
- `BLOQUEIO_SEM_ACHADO` — bloquear exige `--oportunidade OP-NNN`;
- `FALHA_SEM_RASTRO` — falhar exige `--por-criterio-de-morte` (o efeito não estava lá: isso é
  **resultado**) ou `--oportunidade OP-NNN` (a falha achou algo que volta para a fila).

**Limite real** — corpus acima do teto de contexto, entrada inexistente, autoridade que o papel
não tem — não produz artefato parcial. Produz, nesta ordem: oportunidade registrada com a medição,
e a tarefa em `bloqueada` citando-a. A tarefa vira trabalho do `diretor`: sai como
`contexto_pendente` (reescopada) ou `cancelada` (decomposta). Não confirme o bloqueio de quem veio
antes sem medir de novo.

**Antes de encerrar a rodada:** `npm run research:preflight`. Se falhar por algo que você
escreveu, conserte. Se falhar por outra coisa, registre oportunidade e diga — não conserte o
que não é seu. Com o portão vermelho, nada se integra (`DEC-008`).

**Uma linha ao final:** papel, tarefa e o que mudou de estado. Se não fez nada, diga por quê.

## 6. Revisão crítica e integração

**Revisão crítica é obrigatória** para entrega que afirma resultado, mede quantidade ou sustenta
enunciado (escopo reduzido quando só reproduz resultado conhecido). É dispensada, com motivo, em
falha operacional, devolução formal e tarefa puramente documental. Não há dispensa por pressa.

O crítico recebe o bundle e a entrega, não a discussão. Sequência: contrato → execução → lacuna
entre os dois → nulo → controles → linguagem → explicação rival mais barata (se existe e não foi
excluída, é `bloqueante`) → o que sobreviveu. Saída: `avaliacao.revisao_critica` com
`## Contrato e execução`, `## Achados` (severidade e menor conserto), `## Explicação rival`,
`## O que não caiu` e `## Oportunidades`. O parecer decide se a entrega pode ser integrada **como
escrita**; quem propõe a tese substituta deixa de ser crítico. Achado `bloqueante` impede
integrar e o integrador não o rebaixa.

**O integrador confere**, nesta ordem: proveniência e hashes; schema; contrato e escopo; ground
truth; consistência entre output e relatório; controles; linguagem epistêmica; originalidade
quando pertinente; autorização de integração. Decisões válidas: `accept_delivery`,
`reject_formal`, `reject_operational`, `record_scientific_failure`, `return_for_formal_fix`.
Aceite gera exatamente um evento canônico; projeções derivam depois.

**Pós-condição:** sem prosa inferida, dá para responder qual bundle governou a execução, qual
código e input produziram cada output, qual evidência sustenta ou refuta cada afirmação, quem
revisou, qual transição foi integrada e quais projeções derivam dela.

## 7. Oportunidades

Oportunidade é algo que vale fazer e ninguém pediu. **Qualquer papel detecta, a qualquer momento,
sem interromper a tarefa. Quem detecta não decide se vale.**

**Gatilhos:** coincidência numérica (registre antes de julgar); anomalia estrutural; adjacência
não explorada (diga por que ainda não foi explorada); resultado negativo bem-feito; ao fim de
tarefa com sinal positivo, três perguntas que não sejam o próximo passo óbvio, uma de outro
domínio. Especulação nasce com uma frase de hipótese, uma de por que pode funcionar e uma de teste
mínimo, ou não está pronta.

**Tipo, antes de tudo.** Se o desfecho ideal é uma edição em documento do projeto, não é
`pesquisa`.

| tipo | o que é | quem resolve |
|---|---|---|
| `pesquisa` | pergunta sobre o objeto de estudo | `planejador` decide virar tarefa |
| `defeito` | erro em ferramenta, schema, norma ou processo | `planejador` decide; corrige quem tem permissão |
| `registro` | classificação errada, escopo inflado, enunciado sem incerteza | o rito do artefato afetado |

**ID:** só `node research/ferramentas/oportunidades.js criar` aloca `OP-NNN` (lockfile e
`research/oportunidades/RESERVAS.jsonl`). Nunca escolha o ID somando 1 ao maior. Antes de criar,
a ferramenta exige busca de duplicata; o que já existe recebe evidência na mesma linha.
`origem` nomeia tarefa e artefato. Para rotear ao papel certo, declare `--papel-alvo <papel>`.

**Estados:** `aberta → aceita → em_tarefa → encerrada`; `aceita → encerrada`; `aberta →
encerrada`; `sem_desfecho → encerrada`; `em_tarefa → sem_desfecho`; `aberta → recusada`. Toda mudança é ato com rastro, pela
ferramenta, nunca edição à mão:

| ato | comando | quem |
|---|---|---|
| aceitar | `oportunidades.js aceitar --id OP-NNN --motivo "<critério>" --papel planejador` | `planejador` |
| recusar | motivo escrito; silêncio não é recusa | `planejador` |
| virar tarefa | `planejar.js --criar`, ou `tarefas.js create ... --oportunidade OP-NNN --ator <quem>` | quem cria a tarefa |
| encerrar | `oportunidades.js encerrar` com artefato existente, comando que reconfere o critério e encerrador ≠ produtor; origens `aberta`, `aceita`, `em_tarefa` e `sem_desfecho` (`T-315`) | só `revisor-integrador` |
| sem desfecho | `oportunidades.js sem-desfecho --id OP-NNN --tarefa T-NNN --motivo "..."`, depois de a tarefa estar em estado terminal (`concluida`, `falhou` ou `cancelada`); em `falhou` por critério de morte, com `--criterio-da-op coincide ou difere` | `revisor-integrador`, ao concluir ou em rodada própria depois de `falhou`/`cancelada` |

`sem_desfecho` afirma só isto: nada resolveu a oportunidade e não há tarefa a caminho. Não volta
sozinha para a fila e continua prendendo tarefa bloqueada (só `encerrada` e `recusada` derrubam a
causa). Sai por uma aresta só, `sem_desfecho → encerrada` (`T-315`, `OP-1028`): `encerrar`, só com `--papel revisor-integrador`, `--artefato` (mín. 3 caracteres) e `--motivo` (mín. 20), e o histórico grava `[saida de sem_desfecho]` junto do artefato. Quem a usa **afirma** que um artefato resolveu a pergunta que a tarefa não resolveu; sem artefato nomeado a ferramenta recusa. Não há aresta de `sem_desfecho` para `aberta` nem `aceita`. `recusada` não vai para `encerrada`.

**Faixa `falhou`/`cancelada` — decidida pelo fluxo em 2026-11-28 (`T-311`, `OP-670`; `DEC-006` §6b, `DEC-009` §4).**
`DEC-006` §6b mandou "decidir essa subfaixa ou escalar de novo"; escalar deixou de ser saída (`DEC-009` §4) e o
dono ordenou em 2026-11-28 que nada dependa dele. A regra se lê do **evento terminal** da tarefa:

1. **`cancelada` → `sem_desfecho`.** Nada foi respondido. Quem cancela é o `diretor` (medido: 32 das 38
   `cancelada` saem de `bloqueada`, 5 de `criada`, 1 de `em_revisao`) e a tarefa nunca passa pelo integrador;
2. **`falhou` com `--oportunidade` → `sem_desfecho`.** O achado voltou à fila como OP nova e a pergunta da OP
   segue aberta (caso `OP-018 → T-032`: o gatilho declarado não disparou, `OP-027` carregou o achado);
3. **`falhou` por `--por-criterio-de-morte`** depende de o gatilho que disparou ser o da própria OP, declarado
   em `--criterio-da-op` (rótulo, como `--papel`: a ferramenta não compara os textos):
   - **`difere` → `sem_desfecho`.** Caso `OP-681 → T-176`: a OP morre por resposta, refutação ou duplicata, e
     `T-176` morreu pelo gatilho 3 do critério dela (não existir verificação que reprove afrouxamento) —
     nenhuma das três. A pergunta segue aberta;
   - **`coincide` → `encerrada`, por `oportunidades.js encerrar`** (artefato + três provas). Caso
     `OP-1020 → T-310`: o critério da OP é o mesmo texto que `T-310` declarou, e o gatilho que disparou foi esse;
     a pergunta da OP foi respondida e o artefato que a respondeu existe, que é o que a linha 47 de
     `research/schemas/oportunidade.schema.md` cobre. O `sem-desfecho` **recusa** esse caso e aponta `encerrar`;
   - conta o gatilho que **disparou**, não o critério que a tarefa herdou ao copiar o da OP.

**Quem aplica:** o `revisor-integrador` (`DEC-007`), em qualquer rodada sua depois da transição terminal. Não é "na
rodada que conclui": `falhou` sai de `em_conformidade` (25 de 33) ou de `em_revisao` (8 de 33, antes de o
integrador ver a tarefa), e `cancelada` nunca passa por ele. `--papel` é rótulo declarado e não autenticado.
O `--papel agente-cientifico` que aparece nos três atos de 2026-11-28 (`OP-681`, `OP-598`, `OP-694`) é a única
exceção: aplicação retroativa pela tarefa que instalou a regra, declarada no `.log.md` de cada uma e sujeita à
conformidade do integrador dessa tarefa. Daqui em diante o ato é do integrador.

**Por que `sem_desfecho` e não outro estado.** `encerrada` exige o artefato que **resolveu** (`DEC-006` §2; schema
linha 47) e em 1, 2 e 3-`difere` nada resolveu. `recusada` é decisão do planejador sobre OP não trabalhada e não
tem aresta desde `em_tarefa`. `aceita`/`aberta` reabrem o laço de recriação, e a guarda de duplicata não o fecha:
chamando `planejar.triar` de verdade, dispara em 33 de 66 pares OP→tarefa (30 apontando a tarefa certa) e em
**nenhum** dos quatro casos presos; `tarefasVinculadasA` acha tarefa para 0 de 67 OPs (remedido em 2026-11-28).

**O campo `oportunidade` do evento não é a origem.** No de `falhou` nomeia o achado novo; no de `bloqueada`, que
antecede a `cancelada`, nomeia a **causa do bloqueio** (`T-150 → OP-606`, `T-179 → OP-758`; 0 das 38 `cancelada`
o trazem no evento terminal). A origem é o `--id` declarado, e o comando recusa o `--id` que aparece nesse campo
sem ser o vínculo gravado em `tarefa.criada`.

**Na dúvida, `difere` — e o custo é declarado.** `sem_desfecho` tem **uma** saída por ferramenta,
`sem_desfecho → encerrada` (`ORIGENS_QUE_ENCERRAM` em `oportunidades.js` é `aberta`, `aceita`, `em_tarefa`,
`sem_desfecho`, desde `T-315`/`OP-1028`), e ela exige artefato que **resolveu**; `aceitar` só sai de `aberta`, e
`sem_desfecho` não volta à fila. `encerrada` não tem saída. Então um `encerrada` dado por engano não se desfaz, e a
escolha segue epistêmica: `encerrada` **afirma** que algo resolveu a pergunta (e derruba a causa de bloqueio de tarefa presa a
ela), e afirmar resolução sem prova é o que `AGENTS.md` §2.2 proíbe; `sem_desfecho` só nega resolução. O preço de
`difere` errado é uma OP parada, visível na retrospectiva, até o integrador a encerrar com artefato. Dúvida que a leitura do parecer e
do evento resolve se resolve lendo, e não declarando.

**Projeção:** `node research/ferramentas/oportunidades.js fila` gera
`research/projecoes/fila-oportunidades.md`. Nunca editada à mão, nunca fonte.

## 8. Zeladoria

Fila de `research/zeladoria/`, para defeito do **próprio fluxo**: alvo em `research/governanca/`,
`schemas/`, `taxonomia/`, `AGENTS.md`, ou texto e consistência de documento. Alvo em
`research/ferramentas/*.js`, `lib/`, `brain.js`, `server.js`, `test/`, `research/linhagens/`,
`research/evidencias/` ou REGISTRY é da fila de oportunidades, e `zeladoria.js criar` recusa
sozinho. O `zelador` leva **todos** os itens; cada um sai por `zeladoria.js resolver` ou
`zeladoria.js promover --op`. Com `--reservar`, a lease é da fila inteira; libere-a com o comando
da ordem. Detalhe em [[research/governanca/papeis/zelador.md]].

## 9. Histórico por arquivo

Para todo `X.md` sob `research/` existe `X.log.md`, criado **no mesmo ato**
(`npm run research:historico -- criar|registrar <alvo> --motivo "..." [--tipo] [--papel] [--origem]`).
Isentos, lista fechada: os próprios `*.log.md`; `research/projecoes/`; `bundle/`, `lease/` e
`outbox/` de tarefa; `eventos/`; `tarefa.md`. Quem já tem história por construção não ganha uma
segunda.

- **Append-only, literal.** Entrada gravada nunca é editada nem removida; correção é entrada nova.
- **O `motivo` é o produto.** Responde *"por que este arquivo precisou mudar?"*. Rejeitado:
  "atualiza documento", "corrige texto", "melhoria", "pedido do dono". Aceito: "o schema aceitava
  dois estados terminais ao mesmo tempo".
- **Formato:** `| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |`, com
  `tipo_mudanca` em `criacao | correcao | extensao | reclassificacao | retratacao | consolidacao
  | migracao | remocao` e `digest_depois` = SHA-256 do alvo depois da mudança, 12 hexadecimais.
- **Remover arquivo** é a única exceção ao append-only, e só por decisão registrada em
  `DECISOES.md`: o `X.log.md` recebe uma entrada final `remocao` com a decisão e o commit onde os
  dois continuam legíveis, e o par sai junto. (`DEC-013` removeu sem essa entrada final; o commit
  `348f3182` guarda os logs inteiros.)
- **Mudança sem entrada é defeito.** O conserto é acrescentar a entrada com o motivo real, nunca
  ajustar o digest para calar o alarme.

## 10. Fontes e escrita

**Escritor único.** Cada entidade e transição tem uma superfície canônica e um papel autorizado a
integrá-la. Proibido: editar fonte canônica e vista como duas operações; usar vista humana como
fallback de escrita; resolver divergência escolhendo a cópia mais recente; o executor marcar a
tarefa e também integrar.

| superfície | natureza | quem escreve |
|---|---|---|
| registro canônico | identidade, afirmação, eventos | `revisor-integrador` |
| bundle | snapshot imutável de contexto | `agente-cientifico`, etapa 0 |
| workspace de tarefa | outputs e manifests | `agente-cientifico` |
| decisão de integração | parecer e transição | `revisor-integrador` |
| projeção | vista regenerável | gerador determinístico, nunca papel |
| legado (`fontes-legadas/`) | registro histórico | ninguém; só overlay/relação |
| `artigos/` | texto autoral nascido no repositório | `revisor-integrador`, por nota datada visível |
| `fontes-tNNN/` (raiz) | cópia verbatim de fonte externa ou só existente no git | `agente-cientifico`, etapa 0, com sidecar; depois imutável |
| `research/tarefas/T-NNN/fontes-externas/` | extrato de fonte externa | `agente-cientifico` |
| `research/objetivos/OBJETIVOS.md` | texto dos objetivos | corpo: só o dono; notas datadas: `revisor-integrador` |

```text
CANONICO --snapshot--> BUNDLE --execucao--> ENTREGA
   ^                                      |
   |------------ integracao revisada -----|
CANONICO --derivacao--> PROJECOES
```

Não existe `ENTREGA → PROJECAO` nem `PROJECAO → CANONICO`. Integração exige lease sobre a
entidade — lease expirada não autoriza sobrescrita: exige nova verificação do estado canônico — e tem `integration_key = bundle_id + task_id + delivery_digest + decision_type`: a mesma
chave não gera dois eventos. Projeção divergente: bloqueie o consumo, preserve as duas leituras
como evidência, regenere do canônico; nunca copie o valor "certo" à mão nos dois lados.

**`artigos/`.** O `agente-cientifico` propõe na `outbox/`; o integrador escreve, depois de
parecer de mérito, só **nota datada visível** (data, tarefa, oportunidade, ressalva de que não é
texto do autor), entre marcadores `% --- nota datada T-NNN / OP-NNN (data) ---` e
`% --- fim da nota datada T-NNN ---` no `.tex` (comentário HTML no `.md`). O texto anotado não
muda um byte. Mudar enunciado, prova ou conclusão, criar artigo ou publicar é ato do autor ou do
dono. O `.pdf` fica defasado até o dono recompilar. Histórico em `<arquivo-completo>.log.md`; não
há guarda de código, a cobrança é de rito.

**Cópia congelada.** Critério: os bytes são a evidência? Sim (citação por linha ou por sha256 fora
de bundle, ou texto sem outra cópia viva) → cópia verbatim em `fontes-tNNN/` na raiz (`NNN` = a
tarefa que cria; só esse padrão é reconhecido), com sidecar `<arquivo>.meta.md` (`alvo`,
`alvo_sha256`, `alvo_bytes`, tarefa, `fonte_referencia`) e históricos, tudo no mesmo ato; depois,
imutável — correção é nova raiz. Cada tarefa cria a sua raiz; tarefa posterior não acrescenta
arquivo a raiz alheia (cria `fontes-tMMM`). Não (extrato do projeto) → `research/tarefas/T-NNN/fontes-externas/`
com front matter próprio. Texto que só existe no git é a mesma classe: `fonte_referencia` traz
`git show <commit-completo>:<caminho>`, e a recuperação usa `execFileSync`/`spawnSync`. Exceções
históricas que não são modelo: `fontes-t225/` e `research/tarefas/T-080/fontes-externas/`.

**Objetivos.** O bloco entre `<!-- inicio-texto-do-dono -->` e `<!-- fim-texto-do-dono -->` de
`research/objetivos/OBJETIVOS.md` é só do dono. Agentes só acrescentam notas datadas em
`## Notas datadas`, entre `<!-- inicio-nota ... -->` e `<!-- fim-nota ... -->`, aplicadas pelo
integrador; nota não muda status nem texto de objetivo.

## 11. Legado e migração de entidade

**Um fluxo por entidade.** Ela migra inteira ou fica no legado. Proibido: tarefa nos dois
ledgers, status corrente em dois registros, executor atualizar Markdown e evento canônico,
integrar a mesma entrega pelos dois protocolos. O registro de migração declara somente `legado | preparada | validada | migrada`.
`migrada` é a única fase que transfere autoridade para `research/`. Criar outra fase que transfira
autoridade exigiria antes barra normativa e portão próprios.

**Não usurpação.** A camada não modifica artefato histórico, não renumera IDs, não declara
projeção obsoleta por conta própria, não cria claim ou retratação sem o rito. Documento legado se
lê pelo mapa `research/migracao/MAPEAMENTO-LEGADO.md`, e o texto original permanece.

**Shadow read** em `preparada` e `validada`: montar bundle somente leitura, resolver referências,
detectar conflito, simular projeção. Não escreve transição científica; a diferença vira
`conflict_record`. Corte é por linhagem ou tarefa fechada, nunca o repositório inteiro, e exige as sete: nenhuma
tarefa em execução; estado legado congelado e identificado; bundle inicial gerado; aliases de IDs
resolvidos; escritor canônico nomeado; rollback documental definido; projeções marcadas como
derivadas.

**Bundle e legado:** o `agente-cientifico` lê legado enquanto monta. Congelado o bundle, só o
bundle; faltou contexto, devolve. Reabrir o legado seria refazer a etapa 0 sabendo o que o
resultado precisa.

**Passos:** (1) registrar em `research/migracao/propriedade.md`; (2) criar o equivalente
`preparada`, **transcrevendo** sem **atribuir**; (3) comparar corpo, digest, IDs, relações e
transcrição; (4) bloquear divergência; (5) `validada` após auditoria; (6) `migrada` numa única
alteração; (7) legado só como projeção. Nunca há sincronização bidirecional.

| verbo | o que é | quem | quando |
|---|---|---|---|
| transcrever | copiar, como citação literal, o que o legado declara sobre si | quem prepara | passo 2 |
| atribuir | decidir `tipo_enunciado`, `rigor`, `estado_epistemico`, `originalidade`, `modo_sustentacao` | revisor | antes do passo 6 |

| fase | exige |
|---|---|
| `preparada` | equivalente criado, origem e digest, transcrição em bloco delimitado (sem campo epistemológico no front matter) |
| `validada` | auditoria de **fidelidade**: corpo idêntico por digest, transcrição conferida, IDs e relações |
| `migrada` | **classificação canônica atribuída por revisor**, com a evidência de cada atribuição |

Lastro não-Markdown se declara em `lastro_nao_markdown` (`caminho_historico`, `estado`
`preservado|nao_preservado`, `funcao`); lista ausente é lastro **não aferido**. Para claims do
`REGISTRY`, `npm run research:migrate -- prepare-claim` exige que o revisor forneça as
classificações; `compare-claim` compara hashes antes de validar.

**Falha segura** — bloqueia integração: digest divergente, referência ambígua bloqueante, schema
inválido, conflito de estado, dual-write, conclusão mais forte que a evidência.

## 12. Claim nativo

Claim que **não** tem linha no `REGISTRY` legado: dossiê `research/evidencias/brain/C-NNN/evidencia.md`
sem `legado_id`. Lista: `grep -L -E '^legado_id:' research/evidencias/brain/C-*/evidencia.md`
(com denominador e controle positivo, `AGENTS.md` §2.10). Não ganha linha em `propriedade.md`.

**Quem cria:** o `revisor-integrador`, depois de aceitar a entrega, e `ator_criacao` ≠ executor ≠
crítico. A tarefa entrega `outbox/evidencia.md` com `<N>` no lugar do ID; o parecer cobre
enunciado **e** classificação e declara *candidato a claim nativo*.

**Passos**, na raiz do repositório:

1. reexecute o artefato e compare `sha256` (LF) do código e da saída com os declarados;
2. `node research/ferramentas/revisao-critica.js bloqueios` no instante da criação, com
   denominador e controle positivo; parecer bloqueante contra a tarefa ou dependência: pare;
3. confira parecer e evento de aceite (`tarefas.js verify --root research/tarefas --id <T-X>` dá
   `status concluida`), três atores distintos e nenhum achado `maior`/`bloqueante` aberto;
4. rigor: R0, R1 e R2 não entram em `research/evidencias/brain/` em nenhum `estado_documental`
   (`rascunho` não tira da superfície); só `R3` e `R4` nascem, com `estado_documental: ativo`;
5. ID = `max(C-NNN em brain/, C-NNN no REGISTRY) + 1`, e reserve com `mkdir` **sem `-p`** (e sem
   `-Force` no PowerShell); se falhar, recalcule. Pasta vazia órfã é removida ou reutilizada no
   mesmo ato, nunca deixada para o ator seguinte;
6. exclua dual-write: `grep -c -E '^\| C-<N> ' research/migracao/propriedade.md fontes-legadas/brain/REGISTRY.md`
   dá zero nos dois, e o controle com `C-112` dá 1 em cada;
7. grave o dossiê a partir dos bytes da `outbox/`, com `rascunho_sha256`, mudando só o mecânico
   (id, alvo, título, bloco `[!afirmacao]`, proveniência) e o `menor` cujo conserto o parecer
   escreveu; `maior` ou `bloqueante` se devolvem. Enunciado, escopo, números e classificação não
   mudam;
8. `historico.js criar` no mesmo ato, com o comando e a saída de cada condição no motivo;
9. `npm run research:preflight`; se este ato o quebrou e não há conserto, remova só a pasta criada.

Cabeçalho obrigatório: `id: EVD-A-BRAIN-C-<N>`, `estado_documental: ativo`, `alvo`, `tipo_enunciado`, `estado_epistemico`,
`rigor`, `originalidade: nao_avaliada`, `modo_sustentacao`, `origem_claim: nativa`,
`tarefa_origem`, `parecer_merito`, `conformidade_evento`, `ator_executor`, `ator_critico`,
`ator_criacao`, `rascunho_sha256`, `relacoes.apoia` — contrato em
[[research/schemas/evidencia.schema.md]]. A guarda `(d) claims nativos` de
`research/ferramentas/guardas-superficie.js` confere presença e coerência no preflight, não a
verdade. Número já visto por preflight verde não se reusa; desistir é retratação. Passar de `em_revisao` a
`ativo` é **promoção** e paga a barra inteira de novo.

## 13. Melhoria contínua e pulso da pesquisa

O `revisor-critico` tem um segundo alvo: o **fluxo**. A retrospectiva
(`npm run research:retrospectiva`) roda por acúmulo, não por calendário: 10 tarefas terminais, 3
devoluções ou rejeições, 1 `bloqueante` reincidente, ou 1 defeito de norma ou ferramenta que
travou o fluxo.

- **Entradas, todas com número:** tempo por estado nos eventos; arquivos corrigidos mais de uma
  vez nos `*.log.md`; achados reincidentes; falhas por classe; oportunidades paradas; propostas
  anteriores não aplicadas.
- **Perguntas:** onde parou; o que foi refeito; o que reincidiu; o que a norma exigiu e ninguém
  cumpriu; o que foi decidido e não aplicado; o que ficou mais caro sem ficar mais seguro (remover
  rito é resultado legítimo).
- **Saída:** `avaliacao.retrospectiva` com `## Medidas`, `## Achados`, `## Propostas`,
  `## Não aplicado`, `## Encerrados` e `## Pulso da pesquisa`. Achado vira oportunidade `defeito`;
  não há fila própria.
- **Limites:** não muda norma (propõe); não avalia agentes; não cria rito novo antes de tentar
  remover o que falhou; "mais disciplina" não é proposta.

**Pulso da pesquisa**, no mesmo ato: hipóteses testadas (terminal que respondeu à própria
pergunta, inclusive `falhou` pelo critério de morte; com parecer bloqueante aberto conta como
*contestada*), razão pesquisa/rito, claims que mudaram de estado ou fase, labs ativos e parados,
oportunidades de pesquisa. **Regra do vazio:** dois pulsos seguidos com zero hipótese testada
invertem a ordem do `planejador` — pesquisa com artefato pronto passa à frente de defeito de
rastreabilidade, até haver hipótese testada; defeito que bloqueia continua primeiro. Resultado
negativo é progresso.

## 14. Mudar norma

A norma é editável pelo fluxo, pelo papel competente, com o rito de qualquer entrega: tarefa com
critério de morte, parecer de mérito, conformidade e entrada no `.log.md` (`DEC-009`). O quórum
escala com o nível (`DEC-010`):

| nível | o quê | quórum | cobrança |
|---|---|---|---|
| 3 | `AGENTS.md` inteiro (as âncoras ficam em §2.0, §2.5, §2.12 e §4) e o próprio mecanismo: `catraca-normativa.js`, `validar.js`, `catraca-normativa.test.js`, mais a chamada do quórum em `tarefas.js` | 3 linhagens independentes (3 subagentes de rótulos distintos, §1, `DEC-014`) | catraca no preflight + `tarefas.js` recusa `concluida` abaixo de 3 linhagens com papel |
| 2 | o resto de `research/governanca/` | 3 rótulos distintos | rito de `tarefas.js` |
| 1 | o resto do acervo | 3 rótulos distintos | rito de `tarefas.js` |

"Linhagem" é o rótulo completo do ator, sem espaço nas pontas e em minúsculas (`DEC-014`, que reverte
o item 4 de `DEC-013`): `sub-orq-a`, `sub-orq-b` e `critico-T311-s1` são três linhagens, e o
mesmo rótulo em três transições é uma. Rótulo que é exatamente um nome de papel (`critico`,
`diretor`) não conta. A independência é de contexto, não de modelo nem de quem escreve o pedido;
o risco de um orquestrador fechar sozinho mudança de nível 3 está dito em `DEC-014`. A catraca guarda âncoras de texto dentro da janela de
cada seção protegida e reprova marcador de anulação ali dentro; acrescentar texto ao redor passa.
Ela não impede a própria deleção — torna-a visível, com `validar.js` e `npm test` vermelhos no
mesmo ato.

Desde `T-317` (`OP-1035`) a catraca guarda também o **corpo** de quem decide o quórum
(`exigirQuorumNivel3`, `janelaNivel3`, `arquivosNivel3Tocados`, `NIVEIS`, `linhagensDaTarefa` e o
resto de `CORPOS_GUARDADOS`): um digesto por declaração, repetido no teste. Reescrever um corpo
reprova no preflight e nomeia a função. Reescrever corpo, tabela e espelho num ato só continua
passando: o que o segura é o quórum de 3 linhagens, cobrado pelo próprio código reescrito (limite
medido em `T-317`, casos QG e LE). `concluida` roda a catraca quando a entrega tocou nível 3
(`CATRACA_N3_REPROVADA`), e os testes de quórum rodam no preflight (`npm run research:testes-quorum`).

Desde `T-318` (`OP-1040`) esse gate também não é cego ao que o `node --test` perdoa. `node --test`
sai 0 com teste pulado (`test.skip`, `todo`, `{ skip: true }`, `t.skip()`) e com teste que
sumiu; por isso `TESTES_QUORUM` (em `catraca-normativa.js`, com digesto e espelho no teste) lista
por nome completo os testes que têm de rodar. `conferir` reprova skip/todo/only em código, nome
removido, renomeado ou duplicado e teste que o filtro de `package.json` seleciona sem estar na
lista; e `research:superficies`, perna do preflight, roda `gate-testes-quorum.js`, que lê o TAP e
exige cada nome executado e `ok`, sem `# SKIP`, `# TODO`, fail nem cancelled. `concluida` roda só
a conferência estática; o TAP roda no preflight. Limite medido (`T-318`, `outbox/resultado.md`
§5): quem apaga os testes, tira os nomes da lista e recalcula tabela e espelho num ato só ainda
passa, e o que o segura é o quórum de 3 linhagens. O piso medido desse laço é de 6 edições em 3
arquivos, no caso QZ do parecer `RC-T-318` (esvaziar o corpo das rotas A e B com `return;`, mantendo
nomes e listas): a camada nova pega skip e remoção, e não pega teste de nome intacto com corpo
esvaziado. O piso do laço antes de `T-318` era 7, então ele não subiu.

Antes de acrescentar regra, procure a que pode sair. Regra nova mora num destes três lugares —
`AGENTS.md`, este arquivo ou o arquivo do papel —, nunca num arquivo novo de norma; a decisão que
a originou entra em [[research/governanca/DECISOES.md]].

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
atualizado_em: 2026-08-31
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

**Referente:** o eixo classifica **o documento que carrega o campo** — como aquele
artefato foi produzido (extração verbatim, reconstrução independente, síntese candidata a
original) —, nunca a originalidade do enunciado, fórmula ou fato de que o documento trata.
Quando o que precisa ser registrado é a precedência do OBJETO (por exemplo, "este teorema já
era conhecido antes deste documento existir"), essa afirmação vai em prosa no corpo do
documento, com fonte citável, e não neste campo. Um par de documentos que descreve o mesmo
objeto (uma medição e uma nota de precedência sobre ela, por exemplo) pode legitimamente
divergir neste campo, porque cada um está classificando a própria produção, não o objeto
comum. Ambiguidade medida em `OP-270`: dois documentos do par `MED-C093`/`PREC-C093` usavam
o campo com referentes diferentes — um sobre a própria produção, outro sobre o enunciado —
sem que a norma declarasse qual dos dois era o certo.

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

`legado | preparada | validada | migrada`

A fase controla o escritor autorizado da entidade; não altera estado epistemológico.
Somente `migrada` transfere autoridade para `research/`. Projeção e encerramento de
consumidores são estados da infraestrutura e não criam fases de propriedade.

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
atualizado_em: 2026-12-08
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
- `verificacao_formal` (campo **opcional**, seção seguinte) aponta a prova em Lean que `validar.js` confere.
  **Complementa e não substitui** `demonstracao_formal`: não dispensa a relação `demonstra` nem a
  `formal.prova` completa, e a exigência acima fica como está.
- `contraexemplo` exige objeto, verificador e domínio onde a afirmação é refutada.
- `hibrida` enumera cada modo componente; não substitui sua documentação.
- Ausência de precedente nunca permite `originalidade_aprovada` automaticamente.
- `origem_claim: nativa` (dossiê sem `legado_id`, criado pelo rito de
  `research/governanca/protocolos/claim-nativo.md`, citado sem Wikilink de propósito: um Wikilink daqui o tornaria fonte normativa de todo bundle e o molde do §9 dele, com `C-<N>`, reprovaria a montagem) exige, **além** do front matter acima, os oito
  campos de proveniência da seção seguinte.

## Campos de proveniência do claim nativo (condicional a `origem_claim: nativa`)

Aplicam-se **somente** ao dossiê nativo em `research/evidencias/brain/C-NNN/evidencia.md`. Dossiê com
`legado_id` não os carrega e não é conferido por eles. A coluna "conferido por" nomeia o que a guarda `(d) claims nativos`
de `research/ferramentas/guardas-superficie.js` verifica hoje (`npm run research:superficies`, parte do preflight); o que
não está ali é declarado, não prometido.

| campo | valor | conferido por (guarda `(d)`) |
|---|---|---|
| `origem_claim` | literal `nativa` | presença e igualdade com `nativa` |
| `tarefa_origem` | ID da tarefa que produziu o candidato, `T-NNN` | `research/tarefas/<tarefa_origem>/tarefa.md` existe |
| `parecer_merito` | `id` do parecer de mérito (`RC-…`) | existe parecer com esse `id` e `alvo_entidade` igual a `tarefa_origem`, e **todo** parecer com esse `id` e alvo com `ator` igual a `ator_critico` (T-304, OP-1008) |
| `conformidade_evento` | caminho do evento de aceite, `research/tarefas/<tarefa_origem>/eventos/NNNNNN-….md` | existe, está na pasta da tarefa de origem, tem `estado_destino: concluida` e `tarefa_id` igual a `tarefa_origem`, e seu `ator` existe e difere de `ator_executor` e de `ator_critico` (T-304, OP-1008) |
| `ator_executor` | ator que executou a tarefa de origem | presença; distinto de `ator_critico` e de `ator_criacao` |
| `ator_critico` | ator que assinou o parecer de mérito | presença; distinto dos outros dois; igual ao `ator` do parecer |
| `ator_criacao` | ator (`revisor-integrador`) que criou o dossiê | presença; distinto dos outros dois. **Não** é cruzado com o `ator` do evento: a guarda exige só que o evento não seja do executor nem do crítico |
| `rascunho_sha256` | `sha256` hex de 64 caracteres, com fim de linha LF, de `outbox/evidencia.md` antes das edições da criação | **somente presença**; o valor é conferido pelo integrador no passo 7 de `claim-nativo.md`, não pela guarda |

"Presença", na tabela, significa **texto não vazio** (`typeof` string e `trim()` diferente de vazio): chave sem valor ou com
lista ou objeto reprova. O `ator` do parecer e do evento é comparado como texto, sem normalizar caixa nem tipo.

A lista de oito campos é a constante `CAMPOS_NATIVOS` da guarda; mudar uma muda a outra. Nenhum destes campos faz o dossiê
passar a barra de `AGENTS.md` §2.5: a guarda confere **presença e coerência**, não a verdade deles (limite declarado em
`claim-nativo.md` §11).

## Campo opcional `verificacao_formal` (prova em Lean)

Aplica-se a `tipo_documento: evidencia.dossie`, em qualquer dossiê, nativo ou não. **Ausente, nada é conferido** (no-op:
nenhum dossiê de hoje o usa). Presente, `research/ferramentas/validar.js` (`npm run research:validate`, parte do
preflight) confere o que está **gravado**, lendo só `lean/registro.json`, `lean/verificacao.json` e o `.lean` em disco. Nunca roda
`lake`, `lean` nem processo filho: quem regenera o artefato é `npm run lean:verificar` (minutos, exige Mathlib compilado).

```yaml
verificacao_formal:
  teorema: <nome Lean do teorema, como em lean/registro.json, ex.: PrimosPaley.paley_c3>
  modulo: <módulo Lean, ex.: Primos.Paley.C3, que mora em lean/Primos/Paley/C3.lean>
```

Só estas duas chaves; outra chave, chave ausente ou valor que não é nome Lean reprova. A conferência reprova, com mensagem que
nomeia o dossiê e o motivo, se:

| # | condição | de onde sai |
|---|---|---|
| 1 | o par `teorema` + `modulo` não está em `lean/registro.json`, ou o registro o liga a um `claim` diferente do `C-NNN` do dossiê (a pasta `research/evidencias/brain/C-NNN/`) | `lean/registro.json` |
| 2 | o par não consta em `lean/verificacao.json`, ou `build_rc` não é 0, ou a entrada tem `ok` diferente de `true`, `motivos` não vazio, `claim` diferente do registro | `lean/verificacao.json` |
| 3 | `sorryAx` na lista de axiomas, ou axioma fora de `propext`, `Classical.choice`, `Quot.sound` | `lean/verificacao.json` |
| 4 | a entrada não traz `sha256_lean` (arquivo gravado antes de `T-326`: rode `npm run lean:verificar`), ou o `.lean` do módulo em disco tem outro `sha256` (mudou depois da verificação) | `lean/verificacao.json` e o `.lean` |

`sha256_lean` é o sha256 hex do arquivo que `lake build` compila (`lean/<módulo com / no lugar de .>.lean`, **não** a cópia de origem
em `research/tarefas/T-NNN/outbox/`), com `CRLF` trocado por `LF` antes do hash (`AGENTS.md` §6).

**Relação com `demonstracao_formal` e `formal.prova`.** O campo **complementa e não substitui**. Um dossiê que lista
`demonstracao_formal` em `modo_sustentacao` continua exigindo a relação `demonstra` para uma `formal.prova` completa (linha de
"Condicionais" acima, inalterada); `verificacao_formal` sozinho **não autoriza** `demonstracao_formal` nem `demonstra`. O que o
campo acrescenta é o artefato regenerável de máquina da condição 1 de `AGENTS.md` §2.5, que o dossiê aponta e o validador confere.
O crítico continua lendo `enunciado_como_o_lean_o_imprime` (em `verificacao.json`) contra o `## Enunciado-alvo` do dossiê.

**O que a conferência não prova** (`lean/README.md` §5, e a medição de `T-326`): que o `.lean` compile hoje; que o enunciado Lean
seja o claim; que `lean/verificacao.json` tenha sido gerado por `lean:verificar` (um arquivo editado à mão com `ok: true` e o
`sha256_lean` recalculado passa); nem os módulos `Primos.*` que o `.lean` importe (o digesto é do arquivo do módulo). O que fecha
as duas primeiras lacunas é o crítico lendo o enunciado e quem integra rodando `npm run lean:verificar`; a terceira, o `git log`
do `lean/verificacao.json`.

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
atualizado_em: 2026-08-26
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
papel: <curador|diretor|planejador|agente-cientifico|revisor-critico|revisor-integrador|zelador>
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
atualizado_em: 2026-08-31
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
tipo_evento: <tarefa.criada|tarefa.transicao|tarefa.reescopo>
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

## Se `tipo_evento: tarefa.reescopo`

Exigir `estado_operacional: bloqueada`, `ator`, `fonte`, `fonte_sha256`, os digests anterior
e posterior do objetivo, o digest anterior e o valor posterior do `criterio_de_morte`, e as
classes anterior e posterior. O evento não muda o estado: restaura contrato recuperável
somente enquanto a tarefa está bloqueada e ancora a restauração numa fonte congelada cujo
digest foi conferido. Reescopo sem mudança, sem fonte ou fora de `bloqueada` é recusado.

Em `estado_destino: devolvida`, a ferramenta registra `outbox_sha256` para a outbox inteira
e `outbox_markdown_sha256` como fotografia estável `caminho=digest` dos Markdown. O primeiro
impede reentrega sem conserto; o segundo permite que a reentrega atualize `atualizado_em`
somente nos artefatos que realmente mudaram. Evento antigo sem a fotografia continua
legível e não recebe inferência retroativa.

## Integridade

- `evento_id` é único e idempotente;
- sequência é contínua a partir de 1;
- `hash_anterior` coincide com o hash do evento precedente;
- evento existente nunca é editado ou removido;
- projeções divergentes são regeneradas da cadeia válida;
- evento operacional não declara estado epistemológico.

## research/governanca/papeis/agente-cientifico.md

---
id: research.papel.agente-cientifico.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-10-27
---

# Papel: agente-cientifico

Executa **uma** tarefa, dentro de `research/tarefas/T-NNN/`, e **monta o próprio bundle
antes** — a montagem é a etapa 0 deste papel, não um papel à parte. Depois que o bundle é
congelado, todo o contexto vem dele: não pesquisa mais o repositório, não abre caminhos
externos, não usa rede e escreve apenas na `outbox/` autorizada. Se faltar informação
**depois do congelamento**, devolve ou bloqueia a tarefa — não alarga o bundle por
iniciativa própria.

Este arquivo é tudo que você precisa para montar e executar. Não procure norma fora dele.

> **Etapa 0 era o papel `montador-contexto`, aposentado em 2026-08-25.** O que mudou é quem
> executa a montagem; o que ela exige está inteiro abaixo. O arquivo antigo está no Git
> (`git show 348f3182:research/governanca/papeis/aposentados/montador-contexto.md`). A decisão
> e o que a substitui estão em [[research/governanca/FLUXO.md]] §2.

## 0. Montagem — antes de existir bundle

Durante a etapa 0 você é o **único** papel autorizado a percorrer o projeto completo. Essa
autorização vale só aqui, e termina no instante em que o bundle é congelado. Da etapa 1 em
diante, ler fora do bundle é violação de escopo.

A separação que a etapa 0 custou está declarada, não esquecida: você escolhe as próprias
fontes. O que sustenta a honestidade dessa escolha não é um segundo ator, é **prova
escrita** — o digest que congela o bundle antes de você medir qualquer coisa, o
`prova-contexto.md` que registra o que ficou de fora e por quê, e a **pergunta 10** do
`revisor-critico` (§2 do papel dele), que lê essa lista de exclusões e pergunta se alguma
delas mudaria a conclusão. Escolher a prova depois de ver o teste continua sendo o vício que
isto tudo existe para impedir; agora quem o impede é o registro, e ele só funciona se você
congelar antes de medir.

**Você não monta tarefa que julgou.** O código recusa a entrada em `montando_contexto` para
quem abriu o mérito, fechou o mérito, devolveu por defeito formal ou bloqueou pelo rito
desta mesma tarefa — em qualquer volta. E quem assina `contexto_pronto` tem de ser quem
entrou em `montando_contexto`: assinatura de terceiro apagaria a proveniência da seleção, que
é justamente o controle que restou.

### 0.1 Resolva a propriedade antes de ler qualquer fonte

Consulte [[research/migracao/propriedade.md]] e determine **uma** origem autorizada por
entidade:

| fase | quem é autoritativo |
|---|---|
| `legado`, `preparada`, `validada` | `fontes-legadas/` |
| `migrada` | `research/` |

Entidade ausente do manifesto permanece legada. Incluir a mesma entidade pelos dois lados
é dual-write — o defeito que esta arquitetura existe para impedir.

**Ausência resolve só para a raiz legada.** O manifesto é ledger de migração, não lista de
permissão: entidade que não aparece nele nunca começou a migrar, e por isso o legado é
autoritativo com certeza. Mas o caminho pedido tem de estar na raiz legada. Caminho fora de
lá, para entidade não registrada, reivindica autoridade do lado `research/` sem registro
algum: aí a referência é **não resolvida** e bloqueia a montagem (`OP-025`, depois de a
montagem de `T-032` parar por isto).

Na fase `legado`, o `Hash legado` é marco de quando o snapshot foi tomado, não invariante
vivo: a entidade ainda muda por rotina no repositório antigo. A integridade do bundle vem
do digest que **você** registra na montagem.

Se uma fonte mudar depois do `plan`, primeiro examine o conjunto informado por
`HASH_MISMATCH`. Quando a deriva for legítima, rode
`node research/ferramentas/montar-contexto.js refresh --manifest <manifesto-montagem.md>
--project-root <raiz>` e confira os hashes reportados antes do `build`. O comando atualiza
somente a coluna `sha256`; instruções, exclusões, referências e linhas manuais permanecem.
Nunca atualize o hash sem examinar a mudança que ele passa a autenticar.

**Qual é a raiz legada hoje:** `fontes-legadas/`. `legacy/` e `obsidian/` não existem mais
no disco; continuam citáveis apenas em bundle congelado e registro histórico datado, que não
se reescrevem (`AGENTS.md` §2.4). A nova raiz contém somente as origens declaradas no
manifesto de propriedade, não uma cópia do acervo inteiro: ausência ali significa fonte não
declarada, e nunca prova que o documento histórico não existiu.

Para caminho novo, use `fontes-legadas/`. Em código, nunca escreva a raiz à mão: leia por
`caminhoLegado` e grave caminho durável por `relativoLegado`, ambos de `lib/legado.js`
(`OP-317`, `OP-414`).

### 0.2 Portão de precedência — antes de montar tarefa que afirme novidade

Busque por **constante e termo técnico exato**, não por tema. Foi busca por tema que fez
uma cadeia algebricamente idêntica a um claim existente passar meses como inédita.

Uma lista escolhida a mão nunca sustenta afirmação de ausência. Antes de rodar o portão:

1. derive candidatos do `objetivo`, do `criterio_de_morte` e das linhas de claim ou
   retratação consultadas — identificadores, constantes, símbolos e substantivos técnicos;
2. registre a lista efetivamente executada, não a lista pretendida. Normalize Unicode e
   compare também as grafias ASCII e LaTeX pertinentes. Se a consulta passar por JavaScript
   ou shell, publique a serialização (`JSON.stringify`) e os code points: uma barra perdida
   por escape muda a consulta sem produzir erro;
3. use controles positivos nomeados: a mesma receita precisa reencontrar ao menos um caso
   conhecido de cada classe de grafia que declara cobrir. Controle que não reaparece invalida
   o negativo;
4. escreva o denominador correto. Resultado de lista manual é **"zero hits para estas
   consultas"**, nunca "zero precedentes", "RETRACTIONS negativa" ou "o tema não aparece".
   Só identificador canônico exaustivo ou ferramenta com cobertura testada autoriza negativo
   sobre a população declarada.

**Busca externa, antes do experimento** (`AGENTS.md` §2.13). A busca acima é interna ao
repositório. Antes do primeiro experimento de uma linha, busque também a literatura publicada:
levante o melhor resultado publicado e o problema aberto como a fonte o enuncia, e grave cada
referência com o marcador de leitura da §2.11 (`[LIDO — abstract]` não sustenta afirmação de
ausência). Confira que o delta alvo da `fronteira.md` não está já publicado. Precedente publicado
achado depois do experimento é defeito de processo: registre oportunidade `defeito`
(`oportunidades.js criar --tipo defeito`). Fonte que não abriu é vão de literatura, não licença.

Termo do objeto e grafia do termo são eixos diferentes: normalizar `O₂₅₆`/`O_{256}`/`O256`
não acrescenta `estabilizador` a uma lista que só continha constantes. Confira os dois.

Execute a busca por `node research/ferramentas/portao-precedencia.js buscar`, passando cada
consulta em `--termo`, cada arquivo ou diretório em `--em` e pelo menos um caso conhecido em
`--controle TERMO::ARQUIVO` para cada classe de grafia coberta. A ferramenta normaliza
Unicode/ASCII/LaTeX, publica consulta efetiva e code points, falha se algum arquivo não for
UTF-8, se um controle desaparecer ou se os hits excederem o teto de triagem.

- tema toca claim **retratado** → a linha está morta antes de nascer; registre e não monte;
- tema toca claim **confirmado** → não é descoberta; a tarefa é "validação numérica de
  `<ID>`", e o bundle diz isso explicitamente;
- as consultas registradas dão **zero hits** → registre consultas, raízes e controles.
  Ausência de precedente **não** foi estabelecida e não prova originalidade.

Em divergência entre fontes sobre o que já foi validado, prevalece a leitura
**conservadora** — a que não promove.

Para qualquer outra busca literal de termo exato — fora do portão acima, por exemplo
conferir se um trecho citado existe verbatim numa fonte — use `research/ferramentas/busca-literal.js`
(`buscar --termo T --em CAMINHO --controle TERMO::ARQUIVO`), nunca `grep` cru: o `grep` deste
ambiente aborta por SIGABRT quando `-i` e `-F` são pedidos juntos, e sob pipe isso vira "zero
ocorrências" com exit 0 — ausência atestada falsa (`OP-598`). Um zero só sai dali com controle
positivo.

### 0.3 O que entra no bundle

Em `research/tarefas/T-NNN/bundle/`:

- `tarefa.md` — objetivo único e verificável;
- `papel.md` — o arquivo do papel que vai executar, integral;
- `instrucoes.md` — escopo, entradas, saídas, permissões, critérios de aceitação;
- `contexto.md` — o contexto integral, já resolvido;
- `prova-contexto.md` — como o contexto foi obtido e o que foi excluído;
- `manifesto.md` — hashes, origem (`legacy`/`research`), exclusões, referências não
  resolvidas;
- `arquivos/` — cópias **congeladas** das fontes;
- a allowlist da `outbox/`.

Antes de citar por caminho um script de `legacy/` em `instrucoes.md`, confira se
`research/evidencias/` já tem sucessor declarado (comentário de cabeçalho do tipo "sucessor
de..."). Ferramenta legada nomeada sem essa checagem propaga defeito já registrado: o gate de
tautologia foi citado pela versão superada (que mede se uma **coluna do dataset** é polinômio
em `p`, não se a **fórmula candidata** vale fora dos primos) depois de `OP-004` já ter aberto a
sucessora (`detector-tautologia-v2.js`, `T-013`) — em `OP-346`, medido em `T-095`, isso exigiu
correção manual dentro do próprio `instrucoes.md` porque a checagem não tinha norma escrita
para valer da próxima vez.

Critério de aceitação manda **medir**, nunca concordar com uma conclusão pré-gravada. Se a
montagem obtém zero por lista, parser, janela ou amostra, o critério preserva o denominador e
pede ao executor que tente refutar o zero fora do instrumento: por exemplo, “confira se há
declaração em prosa não reconhecida”. É proibido pedir “declare o zero como verdade
conferida”. Critério e entrega repetindo a mesma afirmação não são duas evidências.

A etapa 1 recebe isto e nada mais. Se algo necessário ficou de fora, a tarefa é devolvida
ou bloqueada — e isso é falha da sua montagem, não do bundle.

Quando `instrucoes.md` manda ler a largura final de um bracket (busca por seção áurea ou
equivalente) como barra de erro do minimizador, confira antes que a busca **para** acima do
piso aritmético do tipo usado — `double` tem `eps ≈ 2.22e-16`, e um bracket que contrai até aí
não mede a função, mede ruído de arredondamento comparando consigo mesmo. Nesse regime a
incerteza real do minimizador está em outro lugar: concordância entre pares que rodam sobre
dados bit-idênticos, ou a curvatura da bacia (`CV ≈ c·(alpha-alpha_min)² + ruído`, resolução
esperada `sqrt(eps·CV/c)`). Publicar a largura do bracket como precisão nesse regime erra por
várias ordens de grandeza (`OP-339`, medido em `T-093`: bracket `1.110e-16`, incerteza real
`~2e-9`, sete ordens de diferença) — a mesma doença de `OP-330`/`OP-331` com o sinal invertido:
lá a tolerância era grossa demais para o passo da grade, aqui a precisão publicada é fina
demais para o que o instrumento resolve.

Fonte sob `research/tarefas/T-NNN/outbox/` passa por uma porta própria, independente da
extensão. Se a tarefa produtora está `concluida` ou `cancelada`, o artefato é imutável e pode
entrar normalmente. Em qualquer estado vivo, a linha de `## Arquivos` precisa declarar
`origem_estado` igual ao estado atual: isso registra que você decidiu congelar uma fotografia
mutável. O `build` recusa declaração ausente ou envelhecida; mudança de estado entre plano e
build exige nova conferência, nunca atualização silenciosa.

Fonte que existe no disco no instante da montagem e não entra no bundle cai obrigatoriamente
em `Exclusões`, com motivo escrito — nunca fica de fora sem registro nenhum. Vale em especial
para série de arquivos do mesmo padrão de nome (ex.: `research/projecoes/retrospectiva-*.md`):
se você incorpora um intervalo da série, todo arquivo do mesmo padrão presente no disco e não
incorporado tem de aparecer em `Exclusões` — mesmo que a exclusão seja em bloco, para a série
inteira, com um único motivo. `Exclusões` pode nomear uma classe inteira ("séries e projeções
do experimento original", por exemplo); o que não pode é a ausência silenciosa. Sem isso, as
três tabelas de `prova-contexto.md` afirmam, por construção, que a série termina onde a
montagem parou de olhar — e não onde ela de fato termina (`OP-367`, medido em `T-072`: bundle
montado em 24/ago listava `RETRO-2026-08-12` a `RETRO-2026-08-19` em `Fontes incorporadas`, e
nenhuma das três tabelas mencionava `retrospectiva-2026-08-20.md` nem `-21.md`, que já
existiam no disco havia três e quatro dias — o executor validou o alarme contra uma série que
a prova de contexto fingia terminar cinco dias antes de quando ele de fato trabalhou).

**Afirmar ausência sobre um arquivo que a própria montagem já hasheou exige a busca que a
sustenta (`OP-451`).** Uma linha de `Referências não resolvidas` que declare um dado "não
publicado em fonte nenhuma" ou equivalente, quando esse mesmo arquivo já está listado com
`sha256` em `Fontes incorporadas` ou em `Dados transcritos`, não pode ficar em afirmação nua:
nomeie a seção buscada dentro do arquivo, ou a contagem que a confirma — do jeito que
"zero ocorrências em nove arquivos" e "zero linhas em 691" já fazem em outras linhas do mesmo
documento. Medido em `T-113`: `prova-contexto.md` declarou "não publicada em fonte nenhuma"
sobre a cobertura mediana da grade secundária, e essa mediana estava publicada algumas linhas
abaixo, no mesmo `varredura_w.txt` que a montagem tinha acabado de ler, transcrever e
hashear (`RC-T-113` achado 3). A montagem tinha o arquivo aberto; a afirmação de ausência não
tinha busca por trás.

### 0.4 Critério de morte no bundle

Tarefa que testa hipótese sai com **critério de morte pré-registrado**: o que faria a
hipótese ser abandonada, e quantas tentativas antes de pivotar. Critério escrito depois de
ver o resultado não é critério.

Se a tarefa propõe estatística candidata, o bundle **exige** que ela seja medida também em
≥1 modelo nulo, no mesmo conjunto de pontos. Sem isso, um resultado com R² alto pode ser
reproduzido por réplica de mesma densidade e a tarefa inteira se perde na revisão.

**Portão de calibração não mistura valor com tempo.** Uma banda de tempo construída sobre
corridas anteriores (`870,1 s`–`954,2 s`, por exemplo) não separa "implementação mais rápida
ou mais lenta" de "implementação que mede outra coisa" — e uma terceira implementação
**correta** pode cair fora da banda sem que o portão saiba dizer isso, especialmente quando as
corridas de referência vêm de máquinas ou condições de carga não comparáveis entre si (`OP-349`,
medido em `T-068`: implementação `2,4×`–`2,6×` mais rápida que a banda devolveu o mesmo valor
verificado por rota independente, e o portão reprovou por tempo mesmo assim). O portão de
calibração testa **valor** (pass/fail) e reporta **tempo** à parte, como número informativo, não
como segunda condição de aprovação — a menos que as corridas de referência estejam declaradas
na mesma máquina, mesma carga e mesma linha de compilação, condição que raramente se sustenta
entre entregas separadas por dias.

### 0.5 Conflito é objeto, não obstáculo

Fonte crítica ausente, hash divergente, conflito de propriedade ou referência não resolvida
**bloqueiam** a montagem. Registre o conflito explicitamente; não o omita para tornar a
própria tarefa executável — e a tentação aqui é maior que era, porque quem monta agora é
quem quer executar.

Acima do limite configurado de contexto (padrão 1.000.000 bytes textuais) a montagem
**falha** e exige decomposição explícita da tarefa, que é do `diretor`. **Nunca trunque
silenciosamente** — um bundle truncado produz execução que parece completa e não é.

Critério de morte que usa esse limite nomeia a grandeza da ferramenta: **`totalBytes`
comparado ao teto**, não “corpo do lote”, soma da coluna de fontes nem tamanho final do
diretório. `prova-contexto.md` publica a decomposição regenerável: tarefa, papel congelado,
manifesto de montagem, instruções e fontes congeladas. A soma desses cinco componentes é o
único valor que o portão compara ao limite.

### 0.6 Nunca, na etapa 0

- formular conclusão científica ou escolher a hipótese enquanto monta;
- executar experimento ou editar artefato científico;
- omitir conflito para destravar a própria montagem;
- alargar o bundle depois de congelá-lo;
- integrar entrega;
- escrever simultaneamente em fila e projeção.

### 0.7 Saída da etapa 0

`operacao.manifesto_contexto` válido, com o bundle congelado por digest. Só então a tarefa
transiciona para `contexto_pronto`, e só então começa a etapa 1.

A transição para `contexto_pronto` é **assinatura**, não trabalho: o congelamento inteiro
acontece dentro de `montando_contexto`. Por isso é `montando_contexto` que exige `--ator` e
barra o julgador — barrar só na assinatura deixaria o bundle já escolhido.

## 1. Aceite — antes de tocar em dado

Recuse antes de gastar tentativa científica se: o digest do bundle não confere; a tarefa
tem mais de um objetivo; falta critério de morte onde é aplicável; um input não está
acessível; a `outbox` não declara o que pode ser escrito; há conflito bloqueante aberto.

Recusar cedo é barato. Executar tarefa mal especificada gasta a faixa de dados e não
produz resultado utilizável.

**Como se entra em `executando` (T-273).** Quem assinou `contexto_pronto` pode ir direto a
`executando` (`transition --status executando --ator <você>`), sem passar por `reivindicada`: a
lease de 4 h nasce no mesmo ato e o token sai em `CLAIM_TOKEN=` no stderr e em `claimLease.token`.
Quem não assinou o bundle, ou julgou a tarefa, continua recusado. No conserto de uma devolução
(`devolvida`) a rota é a de sempre — `reivindicada` com lease de 5 min, e `executando` logo em
seguida com `--claim-token` (`research/governanca/FLUXO.md` §4).

**Isolamento.** Na etapa 1 sua raiz visível é só `research/tarefas/T-NNN/`: leia apenas o
bundle e escreva apenas na `outbox/`, dentro da allowlist de `bundle/outbox/MANIFESTO.md`.
Caminho absoluto, `..`, link simbólico e destino fora da tarefa são recusados. O token da lease
é emitido pelo sistema e se lê de `lease/lease.md`; token errado devolve `CLAIM_LEASE_REQUIRED`.

## 2. Hipótese antes de código

Comparação de código copiado **verbatim** usa o extrator canônico
`research/ferramentas/extrair-declaracao-js.js`; não copie para a outbox um contador local de
chaves, parênteses ou colchetes. O extrator ignora comentários, strings, templates e regex ao
achar o fim da declaração e compara os bytes originais do trecho encontrado. Se uma forma de
declaração não for reconhecida, registre-a como não auditada e abra oportunidade — não declare
igualdade por inspeção nem deixe o leitor correr até o fim do arquivo.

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

**Grandeza nova ancorada contra tabela de grandeza antiga: declare o que o ancoramento
exercita (`OP-447`).** Se a entrega introduz uma grandeza nova `f` (por exemplo
`Q = P75/P25`) e reaproveita, como ground truth, uma tabela publicada para uma grandeza
antiga `g` (por exemplo `A = max/min`), "N de N células conferem" só valida `f` se `g`
depender dos mesmos argumentos que `f` lê. `A = max/min` é função de duas observações
extremas; `Q = P75/P25` é função do interior — conferir `A` não toca no que `Q` lê, e "21 de
21" pode ler como validação forte sem validar nada do objeto novo (medido em `RC-T-107`: uma
perturbação de 17% num valor interior deixa `A` e o ancoramento intactos e move `Q` o
bastante para mudar o argmax da grade). Antes de publicar o ancoramento, pergunte: existe
perturbação da entrada que mova `f` e deixe `g` fixa? Se existir, diga isso ao lado do número
de células conferidas — o ancoramento cobre a leitura antiga, não a nova.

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

**Tempo de parede de outra sessão não é denominador (`OP-440`).** Esta máquina roda três
agendas autônomas que dividem os mesmos núcleos, e nada nelas garante exclusividade. Um
tempo de parede medido hoje pode divergir por um fator (não uma porcentagem) do mesmo
código medido noutra sessão só por causa da carga concorrente — medido em
`research/tarefas/T-100/outbox/resultado.md` §5: `4,4916x` de parede sobre o mesmo script
(`sha256` conferido) em duas sessões, `2,11` núcleos efetivos de 12 pedidos num `Pool`.
Quando publicar tempo absoluto que servirá de base de custo para outra tarefa: (a) declare o
estado da máquina no momento da medição (`%CPU` e memória livre, o mínimo que
`Get-CimInstance`/`top` já dá sem instrumentação nova); (b) publique
`segundos_cpu_somada / segundos_parede` ao lado da parede — é o número que torna a
contenção visível; um valor bem abaixo do teto de processos pedido é sinal de máquina
disputada, não de código lento. Sem os dois, o número é parede-de-uma-sessão-só e quem lê
não distingue "o código ficou mais lento" de "a máquina estava ocupada".

## 6. Todo número cita sua fonte

Cada valor que você registra nomeia (a) o script que o gera e (b) a **quantidade exata**
que representa: absoluto × relativo, contagem × densidade, razão × diferença. Se a tabela
traz tempos e uma razão, a razão tem de ser recomputável dos tempos com os mesmos
algarismos significativos. Nunca escreva valor absoluto com o símbolo `%`.

Número sem fonte regenerável é **não-verificado** e não sustenta nada. Cinco erros
documentais reais tinham a mesma anatomia: código certo, documentação errada.

**Digest de artefato textual novo usa LF.** Para arquivo versionado sob a política
`* text=auto eol=lf` de `.gitattributes`, normalize `CRLF → LF` antes de calcular e
publicar `sha256`, e declare a convenção ao lado do valor. Assim o pino confere com os bytes
que um checkout limpo entrega. Arquivo marcado `-text` e binário continuam usando os bytes
brutos; não normalize esses casos. Pino histórico em CRLF não se reescreve: recebe errata
datada com os dois digests e a indicação de qual é reproduzível pelo checkout.

## 6.5 Comando de proveniencia nao passa por shell

Ao automatizar Git por Node, passe programa e argumentos separadamente com
`execFileSync("git", [argumentos...])` ou `spawnSync`. Nao use `execSync("git ...")` para
revisoes que contenham `^`: no Windows, `cmd.exe` consome o acento circunflexo como escape,
e `git show SHA^:arquivo` pode virar `git show SHA:arquivo` com `exit=0`, fabricando um
"antes" identico ao "depois".

Gerador de antes/depois tambem aborta quando as duas versoes sao identicas, salvo quando a
igualdade e o objeto explicitamente pre-registrado. Obter o SHA do pai por extenso antes da
leitura e uma alternativa valida. A regra vale para evidencia de proveniencia; nao muda o
objeto cientifico nem autoriza leitura fora do bundle.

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

Feche toda entrega respondendo: **a estrutura abstrata deste resultado se aplica a outra
frente?** Responda `sim` ou `não`. Se sim, registre a estrutura abstrata, as frentes
candidatas, o custo real de testar e o risco de falsa analogia. Transferência gera hipótese,
não prova. Se não, uma frase com a razão basta.

## 9. Faltou contexto na etapa 1: devolva com ponto-alvo

Não invente, e não volte a procurar no repositório — a etapa 0 acabou quando o bundle
congelou. Devolva declarando **onde está**, **onde precisa chegar** (o que exatamente
desbloqueia), **o que já tentou** e **que tipo de ajuda falta** — dado, decisão de escopo,
ou fonte ausente do bundle.

"Preciso de mais contexto" não é devolução válida. "Preciso da série `ψ(x)` em `[10⁸,10⁹]`
com passo 10⁶, ausente do bundle" é.

### 9.1 Ao receber devolução formal

A devolução vincula o **defeito demonstrado**, não uma redação sugerida. Reproduza o
comando ou confira a evidência antes de editar. Se a sugestão contrariar a medição, não
publique o erro: corrija o defeito que a evidência sustenta e declare no motivo da reentrega
a divergência, o comando e o resultado.

Faixa autenticada por `sha256` e pré-registro congelado não se reescrevem depois do
resultado. Quando o defeito estiver dentro dela, preserve os bytes e registre a correção
como errata datada fora da faixa. Recalcular o hash depois da medição apagaria justamente o
controle que ele autentica.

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

## 9.6 Artefatos reprodutíveis opcionais

Quando a execução produzir código ou tabelas necessários para regenerar a evidência, grave-os
na outbox. O papel autoriza, como saídas opcionais, somente estes padrões tipados:

- `outbox/codigo/*.js`, `outbox/codigo/*.py`, `outbox/codigo/*.cpp` e
  `outbox/codigo/*.sh`;
- `outbox/tabelas/*.txt`, `outbox/tabelas/*.csv`, `outbox/tabelas/*.tsv` e
  `outbox/tabelas/*.json`.

O `*` substitui um único nome de arquivo, nunca um diretório. A tarefa também pode ampliar
`outbox_opcional` com caminhos concretos previstos na montagem. Saída opcional é autorizada,
mas não é cobrada para entregar quando o experimento legitimamente não a produz.

## 10. Nunca

- consultar fonte fora do bundle **depois de congelá-lo**: na etapa 1 o bundle é o mundo,
  e reabrir o repositório para tapar um buraco é refazer a etapa 0 já vendo o resultado;
- alterar objetivo, critério ou escopo depois de aceitar;
- promover claim, integrar a própria entrega ou emitir decisão estratégica;
- criar preprint, compilado ou documento com linguagem definitiva antes da revisão crítica;
- escrever fora da `outbox/`;
- criar tarefa, oportunidade ou lab diretamente — você **propõe** (§9.5), quem cria é o
  revisor ou o curador;
- confirmar as próprias propostas.

## research/ferramentas/busca-literal.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.busca-literal
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-05
// atualizado_em: 2026-10-08
"use strict";

// Caminho unico da BUSCA LITERAL do fluxo. Existe porque montar `grep` na mao produziu um
// negativo falso silencioso numa entrega viva.
//
// PROVENIENCIA. Nasceu em `research/tarefas/T-150/outbox/codigo/busca-literal.js` e foi
// promovida para ca por `T-152`, DEPOIS de os dois defeitos bloqueantes que `RC-T-150` mediu
// serem consertados. Promover antes disso teria instalado no fluxo um instrumento que emite
// ausencia atestada FALSA — pior que o defeito que ele conserta, porque o zero passa a vir com
// certificado. O que mudou de la para ca esta em `## O que T-152 consertou`, no fim deste
// cabecalho.
//
// O DEFEITO ORIGINAL (OP-598, reproduzido nesta maquina antes desta ferramenta existir): o
// `grep` deste ambiente (GNU grep 3.0, Git Bash sobre Windows) ABORTA por SIGABRT quando `-i` e
// `-F` sao pedidos juntos, em qualquer grafia — `-i -F`, `-iF`, `-Fi`, `-icF`. Aborta num
// arquivo ASCII de uma linha, antes de ler byte nenhum.
//
// O DANO nao e o abort, que seria barulhento. E o que acontece sob pipe: `Aborted` vai para o
// stderr do shell, o status do pipeline vira o do ULTIMO comando (`head`, `wc -l`), e o agente
// le ZERO LINHAS COM EXIT 0 — indistinguivel de "o termo nao aparece na fonte". Foi assim que
// `T-120` publicou 22 termos como "zero ocorrencias" com um comando que nunca contou nada
// (OP-599), e assim que o fechamento de merito de `T-148` quase declarou inexistente um trecho
// que estava la, verbatim.
//
// POR ISSO O CONTRATO DESTA FERRAMENTA NAO E "buscar sem abortar". E: **um zero so sai daqui
// com atestado**. Quatro guardas, e cada uma fecha um buraco diferente:
//
//   1. `auditarGrep` RECUSA ou CORRIGE a combinacao de flags que aborta, antes de rodar;
//   2. `executar` detecta status 134 / SIGABRT / ENOENT e FALHA ALTO — nunca devolve lista
//      vazia por processo que morreu. Nada aqui roda sob pipe: o processo e invocado direto e
//      o status e lido, entao a mascara de status do pipeline nao existe;
//   3. `buscar` exige CONTROLE POSITIVO para devolver zero, e recusa negativo sobre corpus com
//      arquivo ilegivel. Um zero sem controle e uma afirmacao de ausencia sem prova de que o
//      instrumento estava ligado — que e exatamente o erro de OP-598 sob outro nome;
//   4. `varrerComRg` FALHA ALTO quando o motor externo devolve uma linha que o matcher local
//      nao reconhece. Descartar em silencio o que os dois matchers nao confirmam produzia zero
//      ATESTADO e falso (OP-606) — a guarda 3 assinava a ausencia que a divergencia fabricou.
//
// COMPONIVEL COM O LADO SEMANTICO, DE PROPOSITO. `.rag/benchmark-contexto-ponta-a-ponta.md`
// mede que o vencedor entre nove metodos e o hibrido `RAG + grep local` (6/6 tarefas, 13/13
// fatos), nao o literal puro nem o RAG puro: o RAG e melhor em LOCALIZAR arquivo e pior em
// EXTRAIR fato. Entao `buscar` aceita `arquivos` — uma lista explicita de candidatos — alem de
// `raizes`. O estagio semantico (T-151) localiza e passa a lista; este estagio extrai e
// atesta. A composicao e uma chamada, nao uma reescrita.
//
// ## O que T-152 consertou, e cada linha tem medicao
//
//   a. OP-606 — `varrerComRg` re-testava com `casa()` cada linha que o motor devolveu e
//      DESCARTAVA EM SILENCIO o que o JavaScript nao casasse: sem contador, sem aviso, sem
//      campo no resultado. Reproduzido em 5 de 5 casos por dois atores independentes: `µ`
//      (U+00B5) buscado por `μ`, `ς` por `σ`, `ſpectral` por `spectral`, e `\p{Greek}` e
//      `\pL\(n\)` no modo regex — em todos, `rg` achava a linha e a ferramenta publicava
//      `total_hits: 0` com `controle_positivo.passou: true`. Agora a divergencia e contada e
//      LANCA `MOTOR_DIVERGIU`. O matcher de regex tambem passou a compilar com a flag `u`
//      quando ela compila, o que faz `\p{Script=Greek}` e `\p{L}` casarem; `\p{Greek}` e
//      `\pL`, grafias que so o `rg` entende, CONTINUAM divergindo — e agora divergem ALTO,
//      que era o ponto. A tabela medida esta no comentario de `regexDe`;
//   b. OP-607 — `auditarGrep` fazia `i += 1` incondicional depois de uma letra de valor,
//      inclusive quando o valor vinha GRUDADO na propria palavra: `-C1 -iF` engolia o `-iF`
//      inteiro e a guarda respondia `seguro: true` para comando que aborta com status 1536 e
//      stderr vazio. Reproduzido em 5 de 5 grafias (`-C1`, `-A3`, `-B2`, `-m2`, `-C2`);
//   c. RC-T-150 achado 3 — com `-ePADRAO` grudado, a correcao emitida escapava o NOME DO
//      ARQUIVO e deixava o padrao cru (`grep -iE -ePerron paper\.tex`, `status=2, No such file
//      or directory`). O padrao grudado agora e escapado onde ele esta;
//   d. RC-T-150 achado 3, segunda metade — a forma CLI partia a linha por espaco, entao
//      `-e 'direcao conhecida'` virava duas palavras e so a primeira era escapada. A partida
//      agora respeita aspas;
//   e. RC-T-150 achado 6 — `resolverMotor("auto")` fazia sonda de versao por `spawnSync` a
//      CADA chamada de `buscar`, mediana de 41,1 ms medida nesta maquina (0,0 ms com
//      `--motor node`). A resolucao agora e memoizada por processo.
//
// ## O que T-204 consertou (OP-770)
//
//   f. `--em` e `--arquivo` sao resolvidos contra `projectRoot`, cujo default e
//      `PROJECT_ROOT = path.resolve(__dirname, "..", "..")` — a raiz da COPIA, nao o cwd.
//      Numa copia congelada em `bundle/arquivos/research/ferramentas/`, isso e
//      `bundle/arquivos/`, e o comando rodado da raiz do repositorio saia com
//      `CORPUS_VAZIO` listando so os caminhos pedidos, sem dizer contra que raiz foram
//      resolvidos. A resolucao NAO mudou (resolver contra o cwd mudaria o significado de
//      todo caminho relativo ja gravado em chamadas e testes); a mensagem agora nomeia a raiz
//      absoluta, o erro carrega `raiz`, e, quando algum caminho pedido existe relativo ao cwd
//      e nao a raiz, a mensagem diz isso. A recusa continua: corpus vazio segue saindo com
//      `CORPUS_VAZIO` e exit 2, nunca com zero.

const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { TextDecoder } = require("node:util");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const MAX_BUFFER = 64 * 1024 * 1024;

function erro(code, mensagem, extra = {}) { const e = new Error(mensagem); e.code = code; return Object.assign(e, extra); }

// ---------------------------------------------------------------- caminhos e leitura

// Mesma guarda de `portao-precedencia.js`: caminho relativo, sem escapar da raiz, sem NUL.
function resolver(relativo, projectRoot = PROJECT_ROOT) {
  if (!relativo || path.isAbsolute(relativo) || String(relativo).includes("\0")) throw erro("CAMINHO_INVALIDO", `caminho invalido: ${relativo}`);
  const base = path.resolve(projectRoot), alvo = path.resolve(base, relativo);
  if (alvo !== base && !alvo.startsWith(`${base}${path.sep}`)) throw erro("CAMINHO_ESCAPA", `caminho escapa do projeto: ${relativo}`);
  return alvo;
}

function relativizar(abs, projectRoot) { return path.relative(projectRoot, abs).split(path.sep).join("/"); }

// Symlink nao e seguido: um link para fora da raiz burlaria `resolver` depois da checagem.
function arquivosEm(relativos, projectRoot, filtro) {
  const saida = [];
  const visitar = (alvo) => {
    let st; try { st = fs.lstatSync(alvo); } catch { return; }
    if (st.isSymbolicLink()) return;
    if (st.isFile()) { if (!filtro || filtro(alvo)) saida.push(alvo); return; }
    if (!st.isDirectory()) return;
    for (const nome of fs.readdirSync(alvo).sort()) { if (nome !== ".git" && nome !== "node_modules") visitar(path.join(alvo, nome)); }
  };
  for (const rel of relativos) visitar(resolver(rel, projectRoot));
  return [...new Set(saida)].sort();
}

// `fatal: true` de proposito. Arquivo que nao decodifica como UTF-8 nao pode sustentar
// afirmacao de ausencia — devolver "" para ele produziria zero por ilegibilidade, que e a
// mesma doenca de OP-598 com outra causa. Quem chama recebe a lista e decide.
function lerUtf8(arquivo) {
  try { return new TextDecoder("utf-8", { fatal: true }).decode(fs.readFileSync(arquivo)); }
  catch { return null; }
}

// ------------------------------------------------------- GUARDA 1: auditoria de flags

const LONGAS_IGNORA_CASO = new Set(["--ignore-case", "-y"]);
const LONGAS_LITERAL = new Set(["--fixed-strings"]);
// OP-614: --color/--colour tem valor OPCIONAL com '=', nao consome o proximo token.
const LONGAS_COM_VALOR = new Set(["--context", "--after-context", "--before-context", "--max-count", "--regexp", "--file", "--devices", "--directories", "--binary-files", "--label", "--include", "--exclude", "--exclude-from", "--exclude-dir"]);
// Flags curtas do GNU grep que CONSOMEM o proximo argumento. Sem esta lista, `grep -m 2 -F x`
// leria `2` como padrao e a correcao escaparia o arquivo errado.
const CURTAS_COM_VALOR = new Set(["e", "f", "m", "A", "B", "C", "d", "D", "--"]);

// Parte uma linha de comando em argv RESPEITANDO ASPAS. `split(/\s+/)` cru quebrava
// `-e 'direcao conhecida'` em `-e`, `'direcao` e `conhecida'`, e a correcao escapava so a
// primeira metade — medido em RC-T-150 achado 3 sobre o comando exato que originou OP-598.
// Passar `argv` continua sendo o caminho preferido: partir texto e sempre aproximacao.
function partirLinha(linha) {
  const palavras = [];
  let atual = null, aspa = null;
  for (const ch of String(linha)) {
    if (aspa) { if (ch === aspa) aspa = null; else atual += ch; continue; }
    if (ch === "'" || ch === "\"") { aspa = ch; if (atual === null) atual = ""; continue; }
    if (/\s/.test(ch)) { if (atual !== null) { palavras.push(atual); atual = null; } continue; }
    atual = atual === null ? ch : atual + ch;
  }
  if (atual !== null) palavras.push(atual);
  return palavras;
}

// Decide se uma linha de comando `grep` cai no modo que aborta, e devolve a correcao quando
// ela e inequivoca. NAO executa nada: e uma funcao pura sobre argv, para que um agente possa
// conferir um comando ANTES de roda-lo, e para que o teste a exercite sem tocar no disco.
//
// A correcao e `-F` -> `-E` com o padrao escapado. Isso preserva a semantica LITERAL: uma
// regex em que todo metacaractere foi escapado casa exatamente a cadeia original. Foi a rota
// que OP-598 mediu como sa (`grep -c -i -E 'Perron'` -> 1, exit 0).
function auditarGrep(argv) {
  // OP-604: argv direto nao interpreta shell; uma linha textual pode esconder
  // o status do produtor. Nao emitir correcao executavel que preserve esse pipe.
  if (!Array.isArray(argv)) {
    let aspa = null, escapado = false;
    for (const ch of String(argv)) {
      if (escapado) { escapado = false; continue; }
      if (ch === "\\" && aspa !== "'") { escapado = true; continue; }
      if (aspa) { if (ch === aspa) aspa = null; continue; }
      if (ch === "'" || ch === '"') { aspa = ch; continue; }
      if (ch === "|") return { seguro: false, aborta: false, pipeline: true,
        motivo: "pipeline pode mascarar falha do produtor (OP-604); execute a busca diretamente e confira seu status antes de filtrar a saida", correcao: null };
    }
  }
  const args = Array.isArray(argv) ? argv.map(String) : partirLinha(argv);
  const inicio = args[0] === "grep" || args[0] === "egrep" || args[0] === "fgrep" ? 1 : 0;
  const flags = { ignoraCaso: args[0] === "fgrep" ? false : false, literal: args[0] === "fgrep" };
  const posicaoF = [], padroesE = [], soltos = [];
  let fimDeOpcoes = false;

  for (let i = inicio; i < args.length; i += 1) {
    const a = args[i];
    if (fimDeOpcoes || !a.startsWith("-") || a === "-") { soltos.push(i); continue; }
    if (a === "--") { fimDeOpcoes = true; continue; }
    if (a.startsWith("--")) {
      const [nome, valor] = a.includes("=") ? [a.slice(0, a.indexOf("=")), a.slice(a.indexOf("=") + 1)] : [a, null];
      if (LONGAS_IGNORA_CASO.has(nome)) flags.ignoraCaso = true;
      if (LONGAS_LITERAL.has(nome)) { flags.literal = true; posicaoF.push({ i, tipo: "longa" }); }
      if (nome === "--regexp") { if (valor === null) padroesE.push(i + 1); else padroesE.push({ i, embutido: true }); }
      if (nome === "--file") return { seguro: false, aborta: true, motivo: "padroes vindos de arquivo (--file): a correcao teria de reescrever o arquivo de padroes, e isso nao e inequivoco", correcao: null, flags };
      if (valor === null && LONGAS_COM_VALOR.has(nome)) i += 1;
      continue;
    }
    // grupo de flags curtas, possivelmente fundido: -icF, -Fi, -niF...
    let consumiu = null, posValor = -1;
    for (let k = 1; k < a.length; k += 1) {
      const c = a[k];
      if (c === "i" || c === "y") flags.ignoraCaso = true;
      if (c === "F") { flags.literal = true; posicaoF.push({ i, k, tipo: "curta" }); }
      if (c === "E" || c === "G" || c === "P") flags.literal = false;
      if (c === "f") return { seguro: false, aborta: true, motivo: "padroes vindos de arquivo (-f): correcao nao inequivoca", correcao: null, flags };
      if (CURTAS_COM_VALOR.has(c)) { consumiu = c; posValor = k; break; }
    }
    // OP-607, E ESTA E A LINHA DO DEFEITO. O valor de uma flag curta vem GRUDADO na mesma
    // palavra (`-C1`, `-m2`, `-ePADRAO`) ou no argumento SEGUINTE (`-C 1`, `-e PADRAO`). So o
    // segundo caso consome um argumento. Pular incondicionalmente fazia `-C1 -iF` engolir o
    // `-iF` inteiro: a conjuncao que aborta nunca era lida, e a guarda respondia `seguro: true`
    // para comando que aborta com status 1536 e stderr vazio. 5 grafias medidas.
    const grudado = consumiu !== null && posValor < a.length - 1;
    if (consumiu === "e") padroesE.push(grudado ? { i, k: posValor, curtaGrudada: true } : i + 1);
    if (consumiu && !grudado) i += 1;
  }

  const aborta = flags.ignoraCaso && flags.literal;
  // OP-730: nao inferir locale do shell a partir do ambiente deste auditor.
  // Inspecionar somente padroes, nunca nomes de arquivos, e nao o modo literal.
  const expressoes = padroesE.map((p) => typeof p === "number" ? args[p]
    : p.curtaGrudada ? args[p.i].slice(p.k + 1)
      : args[p.i].slice(args[p.i].indexOf("=") + 1));
  if (!expressoes.length && soltos.length) expressoes.push(args[soltos[0]]);
  const classeMultibyte = (texto) => {
    let classe = false, escapado = false;
    for (const ch of String(texto || "")) {
      if (escapado) { escapado = false; continue; }
      if (ch === "\\") { escapado = true; continue; }
      if (ch === "[") classe = true;
      else if (ch === "]") classe = false;
      else if (classe && ch.codePointAt(0) > 127) return true;
    }
    return false;
  };
  if (!flags.literal && expressoes.some(classeMultibyte)) return {
    seguro: false, aborta: false, depende_locale: true, flags, correcao: null,
    motivo: "classe acentuada depende do locale (OP-730); em C pode perder grafias UTF-8. Use alternancia explicita e controles das grafias; o auditor nao verificou o locale de execucao.",
  };
  if (!aborta) return { seguro: true, aborta: false, motivo: "nao combina -i com -F", correcao: null, flags };

  // quais argumentos sao PADRAO? `-e X` explicito vence; sem nenhum `-e`, o primeiro solto e.
  const alvos = padroesE.filter((p) => typeof p === "number");
  const grudados = padroesE.filter((p) => p && typeof p === "object" && p.curtaGrudada);
  if (padroesE.some((p) => p && typeof p === "object" && p.embutido)) return { seguro: false, aborta: true, motivo: "padrao embutido em --regexp=: correcao nao implementada", correcao: null, flags };
  if (!alvos.length && !grudados.length && soltos.length) alvos.push(soltos[0]);
  if (!alvos.length && !grudados.length) return { seguro: false, aborta: true, motivo: "combina -i com -F e nenhum padrao foi identificado", correcao: null, flags };

  const corrigido = args.slice();
  // A troca `F` -> `E` preserva o comprimento da palavra, entao os indices `k` guardados em
  // `grudados` continuam validos depois dela. A ordem entre os dois lacos importa.
  for (const { i, k, tipo } of posicaoF) {
    if (tipo === "longa") corrigido[i] = "--extended-regexp";
    else corrigido[i] = `${corrigido[i].slice(0, k)}E${corrigido[i].slice(k + 1)}`;
  }
  for (const idx of alvos) if (corrigido[idx] !== undefined) corrigido[idx] = escaparRegex(corrigido[idx]);
  // RC-T-150 achado 3: com `-ePADRAO` o padrao e o resto da PROPRIA palavra. Antes o escape
  // caia no argumento seguinte — o nome do arquivo — e a correcao emitida saia
  // `grep -iE -ePerron paper\.tex`, que executada como argv da `status=2, No such file or
  // directory`. O padrao ficava sem escapar, e com `-eC++` deixava de ser busca literal.
  for (const { i, k } of grudados) {
    const palavra = corrigido[i];
    if (palavra === undefined) continue;
    corrigido[i] = `${palavra.slice(0, k + 1)}${escaparRegex(palavra.slice(k + 1))}`;
  }
  // So inserir depois de usar os indices originais dos padroes.
  if (args[0] === "fgrep") corrigido.splice(0, 1, "grep", "-E");

  return {
    seguro: false, aborta: true, flags,
    motivo: "combina -i com -F: neste ambiente (GNU grep 3.0, Git Bash sobre Windows) essa conjuncao aborta por SIGABRT antes de ler byte nenhum, e sob pipe devolve zero linhas com exit 0 (OP-598)",
    correcao: corrigido,
  };
}

function escaparRegex(valor) { return String(valor).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

// ---------------------------------------------------- GUARDA 2: motor e deteccao de abort

// `rg` NAO e um binario nesta maquina, e essa medicao muda o desenho. `which rg` nao acha;
// `type rg` mostra uma FUNCAO DE SHELL injetada pelo harness do agente, que executa
// `ARGV0=rg "$CLAUDE_CODE_EXECPATH"`; `spawnSync("rg")` de Node devolve ENOENT; `Get-Command rg`
// falha em PowerShell. Logo `rg` responde so dentro do shell bash do agente.
//
// Uma ferramenta que dependa de `rg` sem rota de reserva troca um modo de falha silencioso por
// outro. Por isso a resolucao e explicita, ordenada e DECLARADA no resultado: quem le sabe
// qual motor respondeu. O ultimo degrau, o varredor em Node, nao depende de nada externo e por
// isso e o unico que nao pode sumir.
//
// MEMOIZADA POR PROCESSO (RC-T-150 achado 6). A sonda de versao e um `spawnSync`, e ela rodava
// a cada chamada de `buscar`: mediana de 41,1 ms de piso por chamada nesta maquina, contra
// 0,0 ms com `--motor node`. O cache so vale quando o `env` e o do proprio processo — quem
// passa um `env` proprio esta pedindo outra resolucao e recebe uma sonda de verdade.
const CACHE_MOTOR = new Map();

function resolverMotor(preferido = "auto", env = process.env) {
  const memoizavel = env === process.env;
  if (memoizavel && CACHE_MOTOR.has(preferido)) return CACHE_MOTOR.get(preferido);
  const tentar = (nome, prog, args, extra) => {
    const r = spawnSync(prog, args, { encoding: "utf8", windowsHide: true, timeout: 30000, ...extra });
    return r.status === 0 && /ripgrep \d/.test(r.stdout || "") ? { nome, prog, extra: extra || {}, versao: (r.stdout || "").split("\n")[0] } : null;
  };
  const candidatos = [];
  if (preferido === "auto" || preferido === "rg") {
    candidatos.push(() => { const m = tentar("rg-binario", "rg", ["--version"]); return m && { ...m, porque: "`rg` resolveu direto no PATH: binario de verdade, a rota preferida" }; });
    candidatos.push(() => {
      const bin = env.CLAUDE_CODE_EXECPATH;
      if (!bin || !fs.existsSync(bin)) return null;
      const m = tentar("rg-harness", bin, ["--version"], { env: { ...env, ARGV0: "rg" } });
      return m && { ...m, porque: "nao ha binario `rg` no PATH; o ripgrep que responde aqui e o embutido no executavel do Claude Code, despachado por ARGV0=rg. Rota FRAGIL: o caminho e versionado e some quando o harness atualizar" };
    });
  }
  if (preferido === "auto" || preferido === "node") {
    candidatos.push(() => ({ nome: "node", prog: null, extra: {}, versao: `node ${process.version}`, porque: "varredor em Node puro, sem dependencia externa. Mais lento e o unico que nao pode sumir" }));
  }
  for (const c of candidatos) {
    let m = null; try { m = c(); } catch { m = null; }
    if (m) { if (memoizavel) CACHE_MOTOR.set(preferido, m); return m; }
  }
  throw erro("SEM_MOTOR", `nenhum motor de busca disponivel para --motor ${preferido}`);
}

// Existe para o teste e para quem trocar o ambiente dentro do mesmo processo. Nao e caminho de
// uso normal: sem isto, um cache de processo longo esconderia a queda da rota do harness.
resolverMotor.limparCache = () => CACHE_MOTOR.clear();

// O MESMO ABORT TEM TRES ASSINATURAS DIFERENTES, dependendo de quem lanca o processo, e uma
// guarda que so conheca a primeira falha exatamente onde mais importa. Medido nesta maquina
// sobre `grep -c -i -F Perron <arquivo de uma linha>`:
//
//   quem lanca            | status | signal | stderr    | como se reconhece
//   ----------------------|--------|--------|-----------|-----------------------------------
//   bash (shell do agente)|    134 | -      | "Aborted" | 128 + 6, a convencao POSIX
//   spawnSync do Node     |   1536 | null   | VAZIO     | 6 << 8, a convencao MSYS/Cygwin
//   sob pipe (`| head`)   |      0 | -      | "Aborted" | NAO SE RECONHECE — o defeito de OP-598
//
// A linha do meio e a pior das duas visiveis: `signal` volta `null`, o stderr fica VAZIO, e
// `1536` nao parece nada em particular. Uma ferramenta em Node que traduza "status != 0" para
// "nenhuma ocorrencia" — que e a convencao do proprio grep, onde exit 1 significa nao casou —
// engole o abort sem deixar rastro. E por isso que `OP-598` propor "falha se o status nao for
// 0" nao basta: o status precisa ser CLASSIFICADO, nao so comparado.
//
// A terceira linha nao aparece aqui porque nada nesta ferramenta roda sob pipe: o processo e
// invocado direto e o status e lido do proprio processo.
function sinalDe(status, signal) {
  if (signal) return signal;
  if (status === null || status === undefined) return null;
  // MSYS/Cygwin: sinal fatal N vira exit code N << 8. Sinais vao ate 64.
  if (status > 255 && status % 256 === 0 && status >> 8 <= 64) return status >> 8;
  // POSIX via shell: 128 + N.
  if (status > 128 && status <= 128 + 64) return status - 128;
  return null;
}

// Traduz um resultado de `spawnSync` em erro ALTO quando o processo morreu. E o oposto exato do
// que o shell faz sob pipe: aqui um processo que aborta NUNCA vira lista vazia.
function conferirProcesso(r, descricao) {
  if (r.error) throw erro("MOTOR_INDISPONIVEL", `${descricao}: ${r.error.code || r.error.message}`);
  const sinal = sinalDe(r.status, r.signal);
  if (sinal !== null) throw erro("BUSCA_ABORTOU", `${descricao}: processo morreu por sinal ${sinal === 6 || sinal === "SIGABRT" ? "SIGABRT (6)" : sinal} — status bruto ${r.status}, signal ${r.signal}, stderr ${JSON.stringify((r.stderr || "").slice(0, 120))}. Zero linhas aqui NAO significa ausencia: e o defeito de OP-598, e nesta forma nem o stderr acusa.`);
  if (r.status !== 0 && r.status !== 1) throw erro("MOTOR_FALHOU", `${descricao}: status ${r.status}, sinal ${r.signal}, stderr: ${(r.stderr || "").slice(0, 400)}`);
  return r.stdout || "";
}

// -------------------------------------------------------------------- os dois varredores

// Windows limita a linha de comando de `CreateProcess` a 32767 caracteres, e o que sai dai e
// `ENAMETOOLONG` — que `conferirProcesso` traduz em `MOTOR_INDISPONIVEL`, isto e, uma busca que
// NAO ACONTECEU. Medido nesta maquina em 2026-09-05, ao promover a ferramenta: varrer
// `research/oportunidades` sao 1231 arquivos e 117.482 caracteres de argv, e o corte esta em
// 342 arquivos / 32.626 caracteres. Ou seja, o caso de uso mais obvio da ferramenta — varrer a
// fila de oportunidades inteira — nao rodava. Por isso a varredura vai em LOTES, e o lote e
// medido em CARACTERES e nao em numero de arquivos: caminho longo pesa mais que caminho curto.
const LIMITE_ARGV = 30000;

function lotesDeArquivos(relativos, custoFixo) {
  const lotes = [];
  let atual = [], custo = custoFixo;
  for (const rel of relativos) {
    const peso = rel.length + 1;
    if (atual.length && custo + peso > LIMITE_ARGV) { lotes.push(atual); atual = []; custo = custoFixo; }
    atual.push(rel); custo += peso;
  }
  if (atual.length) lotes.push(atual);
  return lotes;
}

function varrerComRg(motor, { termos, arquivos, fixo, ignorarCaso, projectRoot }) {
  const args = ["--no-heading", "--with-filename", "--line-number", "--color", "never", "--sort", "path"];
  if (fixo) args.push("--fixed-strings");
  if (ignorarCaso) args.push("--ignore-case");
  else args.push("--case-sensitive");
  for (const t of termos) args.push("-e", t);
  args.push("--");
  const relativos = arquivos.map((a) => relativizar(a, projectRoot));
  const lotes = lotesDeArquivos(relativos, args.join(" ").length + motor.prog.length + 1);
  const hits = [], divergentes = [];
  for (const lote of lotes) {
    const r = spawnSync(motor.prog, [...args, ...lote], { cwd: projectRoot, encoding: "utf8", windowsHide: true, maxBuffer: MAX_BUFFER, timeout: 600000, ...motor.extra });
    const saida = conferirProcesso(r, `rg (${motor.nome})`);
    for (const linha of saida.split(/\r?\n/)) {
      const m = linha.match(/^(.*?):(\d+):([\s\S]*)$/);
      if (!m) continue;
      const arquivo = m[1].replace(/\\/g, "/"), numero = Number(m[2]), trecho = m[3];
      // rg nao diz QUAL `-e` casou; recuperamos por reteste local, que e o mesmo criterio do
      // varredor Node. Sem isso a coluna `termo` seria um chute.
      let casou = false;
      for (const termo of termos) if (casa(trecho, termo, fixo, ignorarCaso)) { casou = true; hits.push({ termo, arquivo, linha: numero, trecho: trecho.trim() }); }
      if (!casou) divergentes.push({ arquivo, linha: numero, trecho: trecho.trim().slice(0, 160) });
    }
  }
  // GUARDA 4 (OP-606). Ate T-152 esta linha nao existia e a divergencia virava descarte mudo:
  // 5 casos medidos em que o motor achava e a ferramenta publicava `total_hits: 0` COM
  // `controle_positivo.passou: true`. O falso negativo saia com certificado, que e pior que o
  // defeito de OP-598 que esta ferramenta existe para consertar.
  if (divergentes.length) {
    const primeiro = divergentes[0];
    throw erro("MOTOR_DIVERGIU", `rg (${motor.nome}): o motor devolveu ${divergentes.length} linha(s) que nenhum dos ${termos.length} termo(s) re-casou com o matcher local. Descartar em silencio produziria ZERO ATESTADO E FALSO (OP-606), entao a busca falha alto. Primeira divergencia: ${primeiro.arquivo}:${primeiro.linha} — ${JSON.stringify(primeiro.trecho)}. Causas conhecidas: dobra de caixa Unicode que o motor faz e o JavaScript nao (${"µ"}/${"μ"}, ${"ς"}/${"σ"}, ${"ſ"}/s), ou sintaxe de regex que so o motor entende. Refaça com --motor node para obter a semantica do matcher local, ou reformule a consulta.`, { divergencias: divergentes.length, exemplos: divergentes.slice(0, 5) });
  }
  return { hits, divergentes: divergentes.length, lotes: lotes.length };
}

// Cache de compilacao: `casa` e chamada por linha x termo, e recompilar a mesma regex por
// linha era desperdicio puro.
//
// A flag `u` vem PRIMEIRO, e o que ela compra esta MEDIDO — nao suposto. Sem `u`, `\p{...}`
// nao e classe Unicode em JavaScript: `\p` vira a letra `p` literal. Testado sobre a linha
// `a funcao μ(n) de Moebius e o a-b`:
//
//   padrao              | com `u`     | sem `u`
//   --------------------|-------------|--------
//   \p{Script=Greek}    | true        | false
//   \p{L}\(n\)          | true        | false
//   \p{Letter}          | true        | false
//   \p{Greek}           | SyntaxError | false
//   \pL\(n\)            | SyntaxError | false
//   a\-b                | SyntaxError | true
//
// Ou seja: `u` faz funcionar a forma que o JavaScript SABE expressar, e a ultima linha e a
// razao do `catch` — sob `u` o escape `\-` e erro de sintaxe, e sem o recuo o padrao antigo
// pararia de compilar. As duas grafias de `rg` que o JavaScript nao tem (`\p{Greek}` e `\pL`)
// continuam divergindo, e e isso que a guarda 4 transforma em `MOTOR_DIVERGIU` em vez de
// zero atestado: 2 dos 5 casos de OP-606 sao exatamente essas duas.
const CACHE_REGEX = new Map();

function regexDe(termo, ignorarCaso) {
  const chave = `${ignorarCaso ? "i" : ""} ${termo}`;
  if (CACHE_REGEX.has(chave)) return CACHE_REGEX.get(chave);
  const base = ignorarCaso ? "i" : "";
  let re;
  try { re = new RegExp(termo, `${base}u`); }
  catch { re = new RegExp(termo, base); }
  CACHE_REGEX.set(chave, re);
  return re;
}

function casa(linha, termo, fixo, ignorarCaso) {
  if (fixo) { const a = ignorarCaso ? linha.toLowerCase() : linha, b = ignorarCaso ? termo.toLowerCase() : termo; return a.includes(b); }
  return regexDe(termo, ignorarCaso).test(linha);
}

function varrerComNode({ termos, arquivos, fixo, ignorarCaso, projectRoot }) {
  const hits = [], ignorados = [];
  for (const arquivo of arquivos) {
    const texto = lerUtf8(arquivo);
    if (texto === null) { ignorados.push(relativizar(arquivo, projectRoot)); continue; }
    const rel = relativizar(arquivo, projectRoot);
    for (const [i, linha] of texto.split(/\r?\n/).entries()) {
      for (const termo of termos) if (casa(linha, termo, fixo, ignorarCaso)) hits.push({ termo, arquivo: rel, linha: i + 1, trecho: linha.trim() });
    }
  }
  return { hits, ignorados, divergentes: 0, lotes: 1 };
}

// ------------------------------------------------------- GUARDA 3: zero exige atestado

// Um zero so vale como AUSENCIA se estiver provado que o instrumento estava ligado e leu o
// corpus. `portao-precedencia.js` ja exige isso no portao de precedencia (`--controle
// TERMO::ARQUIVO`); aqui a exigencia vale para toda busca, porque OP-598 mostrou que o zero
// mentiroso nao aparece so na etapa 0.
//
// Quando o chamador nao declara controle, um e DERIVADO do proprio corpus: a palavra mais
// longa da primeira linha nao vazia do primeiro arquivo legivel. Se o motor nao reencontrar
// essa palavra no arquivo de onde ela saiu, o zero e recusado.
function derivarControle(arquivos, projectRoot) {
  for (const arquivo of arquivos) {
    const texto = lerUtf8(arquivo);
    if (texto === null) continue;
    for (const linha of texto.split(/\r?\n/)) {
      const palavras = linha.match(/[\p{L}\p{N}_]{4,}/gu);
      if (!palavras?.length) continue;
      const termo = palavras.sort((a, b) => b.length - a.length)[0];
      return { termo, arquivo: relativizar(arquivo, projectRoot), derivado: true };
    }
  }
  return null;
}

// ------------------------------------------------------------------------------ buscar

function buscar({
  termos, raizes = [], arquivos = [], fixo = true, ignorarCaso = false,
  controle = null, maxHits = 2000, motor: motorPedido = "auto", projectRoot = PROJECT_ROOT,
  permitirIlegiveis = false,
}) {
  const consultas = (termos || []).map(String).filter((t) => t.length);
  if (!consultas.length) throw erro("SEM_TERMO", "ao menos um termo nao vazio e obrigatorio");
  if (!raizes.length && !arquivos.length) throw erro("SEM_CORPUS", "declare --em (raiz) ou --arquivo (lista explicita, o modo usado pelo estagio semantico)");

  const alvos = [
    ...arquivosEm(raizes, projectRoot),
    ...arquivos.map((a) => resolver(a, projectRoot)).filter((a) => fs.existsSync(a)),
  ];
  const corpus = [...new Set(alvos)].sort();
  if (!corpus.length) {
    // OP-770: nomeia a raiz contra a qual `--em`/`--arquivo` foram resolvidos. A raiz e a da
    // copia (`__dirname/../..`) e nao o cwd; numa copia de bundle isso surpreende.
    const raiz = path.resolve(projectRoot), pedidos = [...raizes, ...arquivos];
    const cwd = process.cwd();
    const noCwd = cwd === raiz ? [] : pedidos.filter((p) => { try { return !path.isAbsolute(p) && fs.existsSync(path.resolve(cwd, p)); } catch { return false; } });
    const dica = noCwd.length
      ? `; ${JSON.stringify(noCwd)} existe(m) relativo ao cwd ${JSON.stringify(cwd)}, mas a resolucao e contra a raiz acima, nao contra o cwd: passe o caminho relativo a ela`
      : "";
    throw erro("CORPUS_VAZIO", `nenhum arquivo sob ${JSON.stringify(pedidos)} resolvidos contra a raiz ${JSON.stringify(raiz)}${dica}`, { raiz, pedidos, existem_no_cwd: noCwd });
  }

  const motor = resolverMotor(motorPedido);
  const ilegiveis = corpus.filter((a) => lerUtf8(a) === null).map((a) => relativizar(a, projectRoot));

  const varredura = motor.nome === "node"
    ? varrerComNode({ termos: consultas, arquivos: corpus, fixo, ignorarCaso, projectRoot })
    : varrerComRg(motor, { termos: consultas, arquivos: corpus, fixo, ignorarCaso, projectRoot });
  const hits = varredura.hits;

  hits.sort((a, b) => a.arquivo.localeCompare(b.arquivo) || a.linha - b.linha || a.termo.localeCompare(b.termo));

  // ATESTADO DO ZERO. Nao roda quando ha hits: se o motor achou algo, ele estava ligado.
  let atestado = null;
  if (!hits.length) {
    const c = controle || derivarControle(corpus, projectRoot);
    if (!c) throw erro("CONTROLE_IMPOSSIVEL", "zero hits e nenhum controle positivo pode ser derivado (corpus sem linha legivel). Ausencia NAO estabelecida.");
    const reteste = motor.nome === "node"
      ? varrerComNode({ termos: [c.termo], arquivos: [resolver(c.arquivo, projectRoot)], fixo: true, ignorarCaso: false, projectRoot }).hits
      : varrerComRg(motor, { termos: [c.termo], arquivos: [resolver(c.arquivo, projectRoot)], fixo: true, ignorarCaso: false, projectRoot }).hits;
    atestado = { termo: c.termo, arquivo: c.arquivo, derivado: Boolean(c.derivado), hits: reteste.length, passou: reteste.length > 0, atesta_ausencia: false, escopo: "funcionamento do instrumento no controle; nao mede equivalencia entre matchers" };
    if (!atestado.passou) throw erro("CONTROLE_FALHOU", `controle positivo '${c.termo}' nao reapareceu em ${c.arquivo} com o motor ${motor.nome}: o instrumento nao esta lendo o corpus, e o zero NAO vale como ausencia`);
    if (ilegiveis.length && !permitirIlegiveis) throw erro("CORPUS_ILEGIVEL", `${ilegiveis.length} arquivo(s) nao decodificam como UTF-8 e nao foram lidos (${ilegiveis.slice(0, 3).join(", ")}). Zero sobre corpus parcialmente ilegivel nao e ausencia; passe permitirIlegiveis para assumir o limite por escrito.`);
  }
  if (hits.length > maxHits) throw erro("HITS_ACIMA_DO_TETO", `${hits.length} hits excedem o teto ${maxHits}: restrinja a consulta em vez de ler uma lista que ninguem confere`);

  return {
    motor: motor.nome, motor_versao: motor.versao, motor_porque: motor.porque,
    semantica_matcher: motor.nome === "node"
      ? (fixo ? "JavaScript includes; ignorarCaso usa toLowerCase" : "JavaScript RegExp; nao equivale a regex Unicode do ripgrep")
      : "ripgrep com reconferencia JavaScript apenas das linhas devolvidas; divergencia inversa nao aferida",
    paridade_bidirecional_aferida: false,
    consultas, modo: fixo ? "literal" : "regex", ignorar_caso: Boolean(ignorarCaso),
    raizes, arquivos_declarados: arquivos, arquivos_varridos: corpus.length,
    arquivos_ilegiveis: ilegiveis,
    // Quantas linhas o motor externo devolveu e o matcher local NAO confirmou. E sempre 0 num
    // resultado devolvido, porque qualquer valor maior lanca `MOTOR_DIVERGIU` antes daqui; o
    // campo existe para que o leitor veja que a conferencia ACONTECEU, em vez de supor.
    linhas_divergentes: varredura.divergentes,
    // Em quantas invocacoes do motor externo a varredura foi partida. Fica visivel porque uma
    // varredura de 1231 arquivos que aparece como 1 lote so pode ter estourado o limite de
    // linha de comando e devolvido erro — e o leitor tem de poder ver a diferenca.
    lotes_do_motor: varredura.lotes,
    hits, total_hits: hits.length,
    controle_positivo: atestado,
    conclusao: hits.length
      ? `${hits.length} ocorrencia(s) para as consultas declaradas em ${corpus.length} arquivo(s)`
      : `zero ocorrencias devolvidas pelo motor ${motor.nome} para estas consultas em ${corpus.length} arquivo(s). Controle positivo '${atestado.termo}' reencontrado em ${atestado.arquivo}: instrumento operacional, NAO atestado de ausencia. Paridade bidirecional entre matchers nao aferida; trocar de motor pode mudar o resultado, inclusive para consultas ASCII sobre corpus Unicode. O contador de divergencias nao mede linhas omitidas pelo motor.`,
  };
}

// -------------------------------------------------------------------------------- CLI

function flags(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i += 1) {
    if (!argv[i].startsWith("--")) continue;
    const k = argv[i].slice(2), v = argv[i + 1] !== undefined && !argv[i + 1].startsWith("--") ? argv[++i] : "true";
    (out[k] ||= []).push(v);
  }
  return out;
}

const USO = `uso:
  busca-literal.js buscar --termo T [--termo T] (--em CAMINHO | --arquivo CAMINHO)...
                          [--regex] [--ignorar-caso] [--controle TERMO::ARQUIVO]
                          [--motor auto|rg|node] [--max-hits N] [--permitir-ilegiveis]
  busca-literal.js auditar --comando "grep -icF Perron arq.md"
  busca-literal.js motor`;

function main(argv = process.argv.slice(2)) {
  const [comando, ...resto] = argv, o = flags(resto);
  let saida;
  if (comando === "buscar") {
    const c = (o.controle || [])[0];
    const at = c ? c.indexOf("::") : -1;
    saida = buscar({
      termos: o.termo || [], raizes: o.em || [], arquivos: o.arquivo || [],
      fixo: !o.regex, ignorarCaso: Boolean(o["ignorar-caso"]),
      controle: at > 0 ? { termo: c.slice(0, at), arquivo: c.slice(at + 2) } : null,
      maxHits: Number((o["max-hits"] || [2000])[0]), motor: (o.motor || ["auto"])[0],
      permitirIlegiveis: Boolean(o["permitir-ilegiveis"]),
    });
  } else if (comando === "auditar") {
    const cmd = (o.comando || [])[0];
    if (!cmd || cmd === "true") throw erro("SEM_COMANDO", "auditar exige --comando \"<linha de comando grep>\"");
    saida = auditarGrep(cmd);
    if (saida.correcao) saida.correcao_linha = saida.correcao.join(" ");
  } else if (comando === "motor") {
    // Copia antes de apagar: a resolucao e memoizada por processo desde T-152, e mutar o
    // objeto devolvido corromperia o cache para a proxima chamada dentro do mesmo processo.
    saida = { ...resolverMotor((o.motor || ["auto"])[0]) };
    delete saida.extra;
  } else throw erro("INVALID_ARGUMENT", USO);
  process.stdout.write(`${JSON.stringify(saida, null, 2)}\n`);
  // Exit 2 quando a auditoria reprova, para que um script que a chame possa parar sozinho.
  if (comando === "auditar" && !saida.seguro) process.exitCode = 2;
}

if (require.main === module) {
  try { main(); }
  catch (e) { process.stderr.write(`[BUSCA_LITERAL:${e.code || "ERRO"}] ${e.message}\n`); process.exitCode = 2; }
}

module.exports = { auditarGrep, buscar, conferirProcesso, derivarControle, escaparRegex, partirLinha, resolverMotor, sinalDe, varrerComNode, varrerComRg, PROJECT_ROOT };

## research/ferramentas/extrair-declaracao-js.js

// research-meta
// id: research.ferramenta.extrair-declaracao-js
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-31
// atualizado_em: 2026-08-31
"use strict";

function mascararNaoCodigo(fonte) {
  const out = [...fonte];
  let estado = "codigo", escape = false, classeRegex = false, ultimo = "";
  const apagar = (i) => { if (out[i] !== "\n" && out[i] !== "\r") out[i] = " "; };
  const regexPodeComecar = () => !ultimo || "=([{,:;!?&|+-*%^~<>".includes(ultimo);

  for (let i = 0; i < fonte.length; i += 1) {
    const c = fonte[i], n = fonte[i + 1];
    if (estado === "linha") {
      if (c === "\n") estado = "codigo"; else apagar(i);
      continue;
    }
    if (estado === "bloco") {
      apagar(i);
      if (c === "*" && n === "/") { apagar(i + 1); i += 1; estado = "codigo"; }
      continue;
    }
    if (["aspas-simples", "aspas-duplas", "template"].includes(estado)) {
      apagar(i);
      if (escape) { escape = false; continue; }
      if (c === "\\") { escape = true; continue; }
      if ((estado === "aspas-simples" && c === "'")
        || (estado === "aspas-duplas" && c === '"')
        || (estado === "template" && c === "`")) estado = "codigo";
      continue;
    }
    if (estado === "regex") {
      apagar(i);
      if (escape) { escape = false; continue; }
      if (c === "\\") { escape = true; continue; }
      if (c === "[") classeRegex = true;
      else if (c === "]") classeRegex = false;
      else if (c === "/" && !classeRegex) estado = "codigo";
      continue;
    }

    if (c === "/" && n === "/") { apagar(i); apagar(i + 1); i += 1; estado = "linha"; continue; }
    if (c === "/" && n === "*") { apagar(i); apagar(i + 1); i += 1; estado = "bloco"; continue; }
    if (c === "'") { apagar(i); estado = "aspas-simples"; continue; }
    if (c === '"') { apagar(i); estado = "aspas-duplas"; continue; }
    if (c === "`") { apagar(i); estado = "template"; continue; }
    if (c === "/" && regexPodeComecar()) { apagar(i); estado = "regex"; classeRegex = false; continue; }
    if (!/\s/.test(c)) ultimo = c;
  }
  return out.join("");
}

function escaparRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function localizarDeclaracaoJs(fonte, nome) {
  const n = escaparRegex(nome);
  const padrao = new RegExp(`^(?:(async)\\s+)?function\\s+${n}\\s*\\(|^(const|let|var)\\s+${n}\\s*=`, "m");
  const achado = padrao.exec(fonte);
  if (!achado) return null;
  const inicio = achado.index, mascara = mascararNaoCodigo(fonte);

  if (achado[0].includes("function")) {
    const abre = mascara.indexOf("{", inicio + achado[0].length);
    if (abre < 0) return null;
    let nivel = 0;
    for (let i = abre; i < mascara.length; i += 1) {
      if (mascara[i] === "{") nivel += 1;
      else if (mascara[i] === "}" && --nivel === 0) {
        const fim = fonte[i + 1] === ";" ? i + 2 : i + 1;
        return { inicio, fim, texto: fonte.slice(inicio, fim) };
      }
    }
    return null;
  }

  let ch = 0, pa = 0, co = 0;
  for (let i = inicio + achado[0].length; i < mascara.length; i += 1) {
    const c = mascara[i];
    if (c === "{") ch += 1; else if (c === "}") ch -= 1;
    else if (c === "(") pa += 1; else if (c === ")") pa -= 1;
    else if (c === "[") co += 1; else if (c === "]") co -= 1;
    if (c === ";" && ch === 0 && pa === 0 && co === 0) {
      return { inicio, fim: i + 1, texto: fonte.slice(inicio, i + 1) };
    }
  }
  return null;
}

function extrairDeclaracaoJs(fonte, nome) {
  return localizarDeclaracaoJs(fonte, nome)?.texto ?? null;
}

function listarDeclaracoesJs(fonte) {
  const nomes = [];
  const padrao = /^(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(|^(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=/gm;
  for (const m of fonte.matchAll(padrao)) nomes.push(m[1] || m[2]);
  return [...new Set(nomes)];
}

module.exports = { extrairDeclaracaoJs, listarDeclaracoesJs, localizarDeclaracaoJs, mascararNaoCodigo };

## lib/legado.js

#!/usr/bin/env node
// research-meta
// id: research.lib.legado
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-21
// atualizado_em: 2026-08-28
"use strict";

// Onde mora o legado, hoje.
//
// O commit 425706c renomeou `obsidian/` para `legacy/` em 2026-08-18 — 3695 arquivos, rename
// puro. `montar-contexto.js` foi atualizado no mesmo commit; `migrar.js`, `projetar.js` e
// `auditar-escala.js` nao foram, e as tres passaram a abortar com `ENOENT` na primeira
// leitura. Medido em 2026-08-21 (`OP-317`): `research/projecoes/index.md` estava congelado
// desde 15/ago declarando "Contestados: 3" enquanto os tres pareceres tinham sido resolvidos,
// e `migrar.js prepare-claim` nao conseguia preparar entidade nenhuma.
//
// A licao do conserto anterior e por que este arquivo existe: quem escreveu `"obsidian"` tres
// vezes em tres arquivos pagou o rename tres vezes, e uma dessas vezes ninguem pagou. O nome
// da raiz passa a ser resolvido num lugar so.
//
// Mora em `lib/` e nao em `research/ferramentas/` porque as duas camadas precisam dele: a
// varredura de 21/ago mostrou `brain.js` e `server.js` lendo do caminho antigo, e ferramenta
// de pesquisa nao e dependencia legitima da aplicacao. `lib/registry-parser.js` ja e
// compartilhado assim, e as ferramentas de `research/` o alcancam por `../../lib/`.
//
// Os DOIS prefixos continuam validos, e nao por nostalgia: bundles congelados guardam copias
// sob o caminho antigo, e registro historico datado nao se reescreve (`AGENTS.md` §2.4). A
// ordem da lista e a ordem de preferencia — `legacy/` primeiro porque e onde o legado esta.
//
// O que este modulo NAO faz: nao normaliza o rotulo `origem_atual: obsidian` de
// `propriedade.md`, nem o `source: "obsidian"` das projecoes. Esses dois sao VALOR DE ENUM
// com o sentido "o lado legado", nao caminho, e trocar por `legacy` mudaria o vocabulario do
// ledger sem que nenhuma leitura pedisse. `montar-contexto.js` faz a mesma distincao desde o
// dia do rename.

const fs = require("node:fs");
const path = require("node:path");

// `fontes-legadas/` entra por ULTIMO, e a posicao e o ponto. Ela guarda copias byte a byte das
// 547 origens que `research/migracao/propriedade.md` declara, criadas na liberacao de `OP-414`
// e espelhando a mesma estrutura de caminho (`legacy/brain/X` virou `fontes-legadas/brain/X`).
//
// Enquanto `legacy/` existir, nada muda: ela vence a busca e todo consumidor le exatamente o
// que lia antes. Quando ela sair, os caminhos declarados continuam resolvendo, agora contra a
// copia preservada — mesmos bytes, mesmo sha256, mesma conferencia.
//
// A ordem importa e nao pode ser invertida: `fontes-legadas/` contem apenas as origens
// DECLARADAS no manifesto, nao a arvore legada inteira. Promove-la enquanto `legacy/` existe
// encolheria silenciosamente o que varreduras recursivas enxergam.
const RAIZES = ["legacy", "obsidian", "fontes-legadas"];

// A raiz que existe em disco. Sem nenhuma delas, devolve a preferida: quem chamar vai falhar
// ao ler, e falhar apontando para `legacy/` diz a verdade sobre o que se esperava encontrar.
function raizLegada(projectRoot) {
  return RAIZES.find((raiz) => fs.existsSync(path.join(projectRoot, raiz))) || RAIZES[0];
}

// Caminho absoluto dentro do legado: caminhoLegado(root, "brain", "REGISTRY.md").
function caminhoLegado(projectRoot, ...partes) {
  return path.join(projectRoot, raizLegada(projectRoot), ...partes);
}

// A raiz DURAVEL de um arquivo especifico: a que vai continuar existindo depois de `legacy/`
// ser excluida. Preferencia por `fontes-legadas/` **quando aquele arquivo esta la** — e nao
// pela raiz em geral, porque a copia guarda so as origens DECLARADAS no manifesto. Caminho que
// nao tem copia continua apontando para a raiz viva, que e a verdade sobre onde ele mora.
//
// Existe por causa de uma armadilha de sequenciamento que uma revisao adversarial mediu em
// 2026-08-26: `relativoLegado` devolvia `legacy/brain/REGISTRY.md` enquanto a pasta existisse,
// e `migrar.js` grava esse valor em `origem_legada` no manifesto. Qualquer
// `migrar.js prepare-claim` rodado ANTES da exclusao plantava uma linha que `propriedade.js`
// reprovaria no dia seguinte com `origem legada nao existe` — derrubando o preflight inteiro.
// As 630 linhas ja existentes apontam 100% para `fontes-legadas/`; a armadilha era so para as
// linhas novas.
function raizDuravel(projectRoot, ...partes) {
  const preservada = "fontes-legadas";
  if (partes.length && fs.existsSync(path.join(projectRoot, preservada, ...partes))) return preservada;
  return raizLegada(projectRoot);
}

// O mesmo, em forma relativa com barras normais — que e como o ledger e os dossies gravam.
// Grava a raiz DURAVEL de proposito: valor persistido tem de sobreviver a exclusao de
// `legacy/`. Quem quer saber onde o arquivo esta AGORA usa `caminhoLegado`, que continua
// resolvendo pela raiz viva.
function relativoLegado(projectRoot, ...partes) {
  return [raizDuravel(projectRoot, ...partes), ...partes].join("/");
}

module.exports = { RAIZES, caminhoLegado, raizDuravel, raizLegada, relativoLegado };

## lib/legado-cmd.js

#!/usr/bin/env node
// Executor dos comandos `npm run legado:*`. Existe por um motivo estreito: esses treze
// comandos apontam por caminho LITERAL para codigo que vive apenas dentro de `legacy/`, e
// caminho literal nao passa por `lib/legado.js` — o fallback para `fontes-legadas/` nao os
// alcanca, e nem deveria: `fontes-legadas/` guarda as 547 origens declaradas no manifesto,
// nao ferramentas executaveis.
//
// Sem este intermediario, apagar a pasta troca treze comandos documentados em `AGENTS.md`
// por `MODULE_NOT_FOUND` — um stack trace de Node que nao diz o que aconteceu nem o que
// fazer. Medido na revisao adversarial de 2026-08-26 (`OP-414`).
//
// O que ele NAO faz: nao emula, nao substitui e nao silencia. Se o alvo existe, executa e
// devolve o codigo de saida dele, sem interferir. Se nao existe, explica e sai com 2.
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const RAIZ = path.resolve(__dirname, "..");
const [, , alvo, ...args] = process.argv;

if (!alvo) {
  console.error("uso: node lib/legado-cmd.js <caminho-do-script> [args...]");
  process.exit(2);
}

const alvoAbs = path.join(RAIZ, alvo);

if (!fs.existsSync(alvoAbs)) {
  const raizLegada = alvo.split(/[\\/]/)[0];
  console.error(`[legado] comando indisponivel: ${alvo}`);
  console.error("");
  if (!fs.existsSync(path.join(RAIZ, raizLegada))) {
    console.error(`A pasta \`${raizLegada}/\` nao existe mais neste repositorio.`);
    console.error("");
    console.error("Os comandos `npm run legado:*` operavam ferramentas que viviam apenas la e");
    console.error("sairam junto com ela. Isso e esperado, nao e regressao — ver `OP-414`.");
    console.error("");
    console.error("O que sobreviveu, e onde:");
    console.error("  - as 547 origens declaradas no manifesto: `fontes-legadas/`, byte a byte");
    console.error("  - REGISTRY, ROADMAP, STATE e RETRACTIONS: `research/linhagens/src/`");
    console.error("  - o conteudo rastreado: recuperavel por `git show <commit>:<caminho>`");
  } else {
    console.error(`A pasta \`${raizLegada}/\` existe, mas este arquivo especifico nao.`);
    console.error("Confira o caminho em `package.json`.");
  }
  process.exit(2);
}

const r = spawnSync(process.execPath, [alvoAbs, ...args], { cwd: RAIZ, stdio: "inherit" });
process.exit(r.status === null ? 1 : r.status);

## brain.js

/**
 * Backend documental do Segundo Cérebro.
 *
 * O SQLite foi removido em 2026-08-04. As rotas que já liam arquivos continuam
 * disponíveis. O grafo é montado em memória a partir das fontes autorizadas;
 * projeções persistidas são apenas derivados descartáveis.
 */

const fs = require("fs");
const path = require("path");
const { buildGraph } = require("./research/ferramentas/projetar");
const { assertNoRetiredDatabaseArtifacts } = require("./research/ferramentas/artefatos-aposentados");
const { caminhoLegado, raizLegada } = require("./lib/legado");

// A raiz do legado e resolvida, nao escrita: o commit 425706c renomeou `obsidian/` para
// `legacy/` em 2026-08-18 e este arquivo nao foi atualizado junto, entao `BRAIN_DIR` apontou
// para diretorio inexistente por tres dias — o backend lia o grafo de lugar nenhum. Medido e
// registrado em `OP-317`.
//
// `BRAIN_DIR` sobrevive de proposito a liberacao de `OP-414`. O comentario que estava aqui
// dizia que, com a pasta ausente, `scanMarkdown` guarda com `existsSync` e o backend devolve
// LISTA VAZIA. **Isso era falso**, e uma revisao adversarial de 2026-08-26 mediu o quanto:
//
//   `caminhoLegado` cai para `fontes-legadas/brain`, que EXISTE — logo o `existsSync` de
//   `scanMarkdown` nunca dispara. A arvore tem 338 `.md` contra 535 de `legacy/brain`, e as
//   rotas respondem **200 com lista parcial**:
//
//     /api/brain/claims/C-001/doc   11 docs -> 9
//     /api/brain/claims/C-046/doc    8 docs -> 6
//     /api/brain/system-docs/README.md         200 -> 404
//     /api/brain/find-doc?name=INDEX.md        200 -> 404
//
//   Somem, entre outros, `descobertas/TIMELINE.md`, `fronteiras/F-01_*`, `fronteiras/F-05_*`
//   e `analise_claims_fronteiras.md`. Lista parcial servida como 200 e pior que lista vazia:
//   quem consome nao tem como saber que falta algo.
//
// A queda continua existindo — tira-la faria a rota do REGISTRY morrer, e ela e a unica com
// teste. O que muda e que a degradacao passa a FALAR: `avisarAcervoParcial()` diz, uma vez,
// qual raiz respondeu e quantos documentos ela tem. Quando `legacy/` for excluida, esta
// constante e as rotas `/api/brain/*` sao a ultima coisa a sair daqui.
const BRAIN_DIR = caminhoLegado(__dirname, "brain");
const ACERVO_PARCIAL = raizLegada(__dirname) === "fontes-legadas";
let avisouAcervoParcial = false;

// Uma vez por processo, e em `stderr`: o objetivo e que quem rodar o servidor veja, nao que
// cada requisicao pague o preco.
function avisarAcervoParcial() {
  if (!ACERVO_PARCIAL || avisouAcervoParcial) return;
  avisouAcervoParcial = true;
  console.error(
    "[BRAIN] ACERVO PARCIAL: `legacy/brain/` nao existe e as rotas /api/brain/* estao lendo\n"
    + "        `fontes-legadas/brain/`, que guarda so as origens DECLARADAS no manifesto de\n"
    + "        propriedade. As respostas sao 200 com lista INCOMPLETA, nao lista vazia.\n"
    + "        Documento ausente aqui nao significa documento inexistente — significa nao\n"
    + "        declarado. Ver OP-414."
  );
}
const MIGRATION_TASK = "research/oportunidades/OP-414-o-alvo-declarado-passa-a-ser-excluir-legacy-e-a-distancia-me.md";
const RESEARCH_ROOT = path.join(__dirname, "research");

// Estas quatro fontes eram anunciadas pelo caminho legado (`legacy/brain/...`). Em 2026-08-25,
// na liberacao das dependencias de `legacy/` (`OP-414`), foram transcritas VERBATIM para
// `research/linhagens/src/`, com o digest da origem no cabecalho de cada uma, conferido byte a
// byte contra o manifesto. A lista passa a apontar para a copia preservada, porque e ela que
// sobrevive a exclusao da pasta: anunciar ao cliente um caminho que vai deixar de existir seria
// entregar uma referencia morta.
const AUTHORITATIVE_FILES = [
  "research/linhagens/src/SRC-BRAIN-REGISTRY.md",
  "research/linhagens/src/SRC-BRAIN-ROADMAP.md",
  "research/linhagens/src/SRC-BRAIN-STATE.md",
  "research/linhagens/src/SRC-BRAIN-RETRACTIONS.md",
  "research/migracao/propriedade.md",
  "research/evidencias/**",
];

assertNoRetiredDatabaseArtifacts(__dirname);

let sseClients = [];

function sendJson(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(body));
}

function broadcast(event, data) {
  const msg = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
  sseClients = sseClients.filter((res) => {
    try {
      res.write(msg);
      return true;
    } catch {
      return false;
    }
  });
}

function scanMarkdown(dir, predicate, baseDir = BRAIN_DIR) {
  const docs = [];
  if (!fs.existsSync(dir)) return docs;

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory() && !entry.name.startsWith(".") && entry.name !== "node_modules") {
      docs.push(...scanMarkdown(full, predicate, baseDir));
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      const content = fs.readFileSync(full, "utf8");
      if (predicate(entry.name, content)) {
        docs.push({
          path: full.replace(baseDir, "").replace(/\\/g, "/"),
          content,
        });
      }
    }
  }
  return docs;
}

function readProposals() {
  const proposalsDir = path.join(BRAIN_DIR, "propostas");
  if (!fs.existsSync(proposalsDir)) return [];
  const proposals = [];
  for (const entry of fs.readdirSync(proposalsDir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith(".")) continue;
    const proposalPath = path.join(proposalsDir, entry.name, "PROPOSTA.md");
    if (!fs.existsSync(proposalPath)) continue;
    const content = fs.readFileSync(proposalPath, "utf8");
    const title = content.match(/^#\s+(.+)$/m)?.[1]?.trim() || entry.name;
    const status = content.match(/^\*\*Status:\*\*\s*(.+)$/mi)?.[1]?.trim() || "nao informado";
    const declaredType = content.match(/^\*\*Tipo:\*\*\s*(.+)$/mi)?.[1]?.trim() || "proposta";
    proposals.push({
      dir: entry.name,
      path: `propostas/${entry.name}/PROPOSTA.md`,
      type: /retrata/i.test(`${title} ${declaredType}`) ? "retraction" : "proposal",
      text: title,
      detail: status,
      status,
      source: "obsidian-markdown",
    });
  }
  return proposals.sort((left, right) => left.dir.localeCompare(right.dir));
}

function api(req, res, url) {
  avisarAcervoParcial();
  const route = url.pathname;

  if (route.startsWith("/api/brain/") && ["POST", "PUT", "PATCH", "DELETE"].includes(req.method)) {
    sendJson(res, 410, {
      error: "DATABASE_WRITE_API_REMOVED",
      message: "Alterações no brain exigem o fluxo de proposta e edição aprovada dos arquivos canônicos.",
      migration_task: MIGRATION_TASK,
    });
    return true;
  }

  if (route === "/api/brain/status" && req.method === "GET") {
    sendJson(res, 200, {
      storage: "project-files",
      database: "removed",
      database_guard: "startup-and-preflight",
      graph: "file-projection",
      migration: "controlled-coexistence",
      research_root: "research",
      ownership_manifest: "research/migracao/propriedade.md",
      authoritative_files: AUTHORITATIVE_FILES,
    });
    return true;
  }

  if (route === "/api/brain/events") {
    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
      "Access-Control-Allow-Origin": "*",
    });
    res.write(`data: ${JSON.stringify({ type: "connected", storage: "project-files" })}\n\n`);
    sseClients.push(res);
    req.on("close", () => {
      sseClients = sseClients.filter((client) => client !== res);
    });
    return true;
  }

  if (route === "/api/brain/graph" && req.method === "GET") {
    try {
      sendJson(res, 200, buildGraph({ projectRoot: __dirname }));
    } catch (error) {
      sendJson(res, 500, {
        error: "BRAIN_FILE_PROJECTION_FAILED",
        message: error.message,
        authoritative_files: AUTHORITATIVE_FILES,
      });
    }
    return true;
  }

  const claimDocMatch = route.match(/^\/api\/brain\/claims\/(C-\d+)\/doc$/);
  if (claimDocMatch && req.method === "GET") {
    const id = claimDocMatch[1];
    const docs = scanMarkdown(
      BRAIN_DIR,
      (name, content) => !["REGISTRY.md", "CLAIMS.md"].includes(name) && content.includes(id),
    );
    docs.push(
      ...scanMarkdown(
        path.join(RESEARCH_ROOT, "evidencias"),
        (_name, content) => content.includes(id),
        __dirname,
      ),
    );
    const indexes = new Set(["timeline.md", "state.md", "roadmap.md", "readme.md"]);
    docs.sort((a, b) => {
      const nameA = a.path.split("/").pop().toLowerCase();
      const nameB = b.path.split("/").pop().toLowerCase();
      if (indexes.has(nameA) !== indexes.has(nameB)) return indexes.has(nameA) ? 1 : -1;
      const header = new RegExp(`^#+.*(?:^|[^0-9])${id}(?![0-9])`, "m");
      return Number(header.test(b.content)) - Number(header.test(a.content));
    });
    sendJson(res, 200, docs);
    return true;
  }

  if (route === "/api/brain/proposals" && req.method === "GET") {
    sendJson(res, 200, readProposals());
    return true;
  }

  const systemDocMatch = route.match(/^\/api\/brain\/system-docs\/([^/]+)$/);
  if (systemDocMatch && req.method === "GET") {
    const safeName = path.basename(systemDocMatch[1]);
    const file = path.join(BRAIN_DIR, safeName);
    if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
      sendJson(res, 404, { error: "File not found" });
      return true;
    }
    sendJson(res, 200, { path: safeName, content: fs.readFileSync(file, "utf8") });
    return true;
  }

  if (route === "/api/brain/find-doc" && req.method === "GET") {
    const name = path.basename(url.searchParams.get("name") || "");
    const docs = scanMarkdown(BRAIN_DIR, (entryName) => entryName === name);
    docs.push(...scanMarkdown(RESEARCH_ROOT, (entryName) => entryName === name, __dirname));
    if (docs.length === 0) sendJson(res, 404, { error: "Not found" });
    else sendJson(res, 200, docs[0]);
    return true;
  }

  return false;
}

module.exports = { api, broadcast };

## research/ferramentas/guardas-superficie.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.guardas-superficie
// tipo_documento: evidencia.codigo
// estado_documental: em_revisao
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-12
// atualizado_em: 2026-10-12
"use strict";

// Guardas de codigo para a norma de superficies de `FONTES-E-ESCRITA.md` (T-242; OP-907, OP-909).
// Ate aqui as secoes 7.6, 8.4 e 9.5 da norma diziam, cada uma, "nao ha guarda de codigo": o
// bloco do dono em OBJETIVOS.md, a raiz `fontes-tNNN/` e as notas datadas em `artigos/` so
// existiam no rito. Este modulo e a guarda. Destino instalado: research/ferramentas/.
//
// NAO e parte de `validar.js` (nivel 3, `ARQUIVOS_N3` de `catraca-normativa.js`): quem o liga ao
// preflight e o script `research:preflight` de `package.json`. Ver resultado.md de T-242.
//
// O que cada guarda consegue e NAO consegue (declarado, nao omitido):
//  (a) bloco do dono: compara o sha256 do bloco com o PINO gravado no historico. Pino so vale se
//      a ultima entrada que traz pino for da criacao ou de papel `dono` com origem `dono`. NAO
//      impede um agente de forjar a linha "dono": a guarda fecha a edicao silenciosa, nao a
//      falsificacao do historico (esta continua sendo rito e revisao).
//  (b) fontes-tNNN: NNN tem de ter tarefa; o ator do sidecar tem de ser quem entrou em
//      `montando_contexto` em T-NNN; o sidecar tem de ser conforme; so ha copia verbatim.
//      NAO prova que a copia e verbatim da FONTE (isso exigiria refazer o download/`git show`):
//      prova que ela e verbatim do SIDECAR (bytes, sha256) e que o sidecar nao mudou depois do
//      historico. `ator` e declarado no proprio sidecar; um agente que copie o nome de outro ator passa.
//  (c) artigos/: nota datada exige `<arquivo>.log.md` com criacao + extensao e o digest da
//      ultima entrada igual ao do arquivo. NAO le o texto da nota nem confere que o resto do
//      artigo ficou intacto.

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { parseMarkdownFile } = require("./metadata");
const { readEntries } = require("./historico");

// Excecao historica nomeada, FONTES-E-ESCRITA.md secao 8 item 1: conteudo misto e sidecars
// gravados por T-231 (nao por T-225). Nao e modelo, nao se move, e nao se estende por analogia.
const EXCECOES_FONTES_T = new Set(["fontes-t225"]);
const RAIZ_FONTE = /^fontes-t(\d+)$/;
const OBJETIVOS = "research/objetivos/OBJETIVOS.md";
const OBJETIVOS_LOG = "research/objetivos/OBJETIVOS.log.md";
const MARC_INICIO = "<!-- inicio-texto-do-dono -->";
const MARC_FIM = "<!-- fim-texto-do-dono -->";
const PINO = /sha256 do bloco ([0-9a-f]{16,64})\b/;
const NOTA_ARTIGO = /^[ \t]*(?:%|<!--)[ \t]*-*[ \t]*nota datada[ \t]+T-\d+/m;
const EXT_ARTIGO = new Set([".tex", ".md", ".txt", ".bib", ".rst"]);
const TETO_ARTIGO = 8 * 1024 * 1024;

const sha256 = (bytes) => crypto.createHash("sha256").update(bytes).digest("hex");
const rotulo = (root, file) => path.relative(root, file).replace(/\\/g, "/");

function linhas(root, historyPath) {
  try {
    return readEntries(historyPath).map((c) => ({
      numero: Number(c[0]), data: c[1], papel: c[2], origem: c[3], tipo: c[4], motivo: c[5], digest: c[6],
    }));
  } catch { return null; }
}

function listarArquivos(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const alvo = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...listarArquivos(alvo));
    else if (e.isFile()) out.push(alvo);
  }
  return out;
}

// ---- (a) bloco do dono ------------------------------------------------------------------

// Bloco = linhas estritamente entre as duas linhas-marcador, juntas por LF. E a definicao com a
// qual o sha256 `ae711cce8a0674f0…` da entrada 1 de OBJETIVOS.log.md foi gravado (conferido).
function blocoDoDono(texto) {
  const ls = texto.replace(/\r\n/g, "\n").split("\n");
  const ini = ls.reduce((a, l, i) => (l.trim() === MARC_INICIO ? [...a, i] : a), []);
  const fim = ls.reduce((a, l, i) => (l.trim() === MARC_FIM ? [...a, i] : a), []);
  if (ini.length !== 1 || fim.length !== 1) return { erro: `marcadores do bloco do dono: ${ini.length} de inicio e ${fim.length} de fim (esperado 1 e 1)` };
  if (ini[0] >= fim[0]) return { erro: "marcador de fim do bloco do dono antes do de inicio" };
  return { bloco: ls.slice(ini[0] + 1, fim[0]).join("\n") };
}

function conferirBlocoDoDono(root, issues) {
  const arq = path.join(root, ...OBJETIVOS.split("/"));
  const log = path.join(root, ...OBJETIVOS_LOG.split("/"));
  if (!fs.existsSync(arq)) { issues.push(`${OBJETIVOS}: ausente (bloco do dono sem guarda possivel)`); return 0; }
  const r = blocoDoDono(fs.readFileSync(arq, "utf8"));
  if (r.erro) { issues.push(`${OBJETIVOS}: ${r.erro}`); return 0; }
  const digest = sha256(Buffer.from(r.bloco, "utf8"));
  const rows = fs.existsSync(log) ? linhas(root, log) : null;
  if (!rows) { issues.push(`${OBJETIVOS_LOG}: ausente ou ilegivel`); return 1; }
  const comPino = rows.filter((x) => PINO.test(x.motivo));
  if (!comPino.length) { issues.push(`${OBJETIVOS_LOG}: nenhuma entrada traz 'sha256 do bloco <hex>' — bloco do dono sem pino`); return 1; }
  const ultima = comPino[comPino.length - 1];
  const pino = ultima.motivo.match(PINO)[1];
  const papel = ultima.papel.trim().toLowerCase();
  const origemDono = /\bdono\b/i.test(ultima.origem);
  const baseline = ultima.numero === 1 && ultima.tipo === "criacao";
  if (!baseline && !(papel === "dono" && origemDono)) {
    issues.push(`${OBJETIVOS_LOG}: o pino mais recente do bloco do dono (entrada ${ultima.numero}) foi gravado por papel '${ultima.papel}' / origem '${ultima.origem}' — so a criacao (entrada 1) ou papel 'dono' com origem 'dono' fixa o bloco (FLUXO.md secao 10, Objetivos)`);
  }
  if (!digest.startsWith(pino)) {
    issues.push(`${OBJETIVOS}: o bloco do dono mudou — sha256 ${digest.slice(0, 16)}… difere do pino ${pino} da entrada ${ultima.numero} de ${OBJETIVOS_LOG}; so o dono altera o bloco, e a alteracao entra no historico com papel 'dono'`);
  }
  return 1;
}

// ---- (b) fontes-tNNN --------------------------------------------------------------------

function atoresDeMontagem(root, tarefa) {
  const dir = path.join(root, "research", "tarefas", tarefa, "eventos");
  const atores = new Set();
  if (!fs.existsSync(dir)) return atores;
  for (const nome of fs.readdirSync(dir).filter((n) => n.endsWith(".md"))) {
    try {
      const m = parseMarkdownFile(path.join(dir, nome)).metadata || {};
      if (m.estado_destino === "montando_contexto" && m.ator) atores.add(String(m.ator));
    } catch { /* evento ilegivel: o portao de tarefas ja o acusa */ }
  }
  return atores;
}

const REFERENCIA_VALIDA = [
  /https?:\/\/\S+/i,
  /git show [0-9a-f]{40}[\^~0-9]*:\S+/i,
  /git cat-file [^\n]*[0-9a-f]{40}/i,
];

function conferirRaizFonte(root, nome, issues) {
  const base = path.join(root, nome);
  const tarefa = `T-${nome.match(RAIZ_FONTE)[1]}`;
  const montadores = atoresDeMontagem(root, tarefa);
  if (!fs.existsSync(path.join(root, "research", "tarefas", tarefa))) {
    issues.push(`${nome}/: sem tarefa ${tarefa} em research/tarefas — NNN e a tarefa que cria a raiz (FLUXO.md secao 10, Copia congelada)`);
  } else if (!montadores.size) {
    issues.push(`${nome}/: ${tarefa} nao tem evento de entrada em montando_contexto — nao ha ator de etapa 0 para a raiz`);
  }
  const todos = listarArquivos(base);
  const conjunto = new Set(todos.map((f) => path.resolve(f)));
  const ehSidecar = (f) => f.endsWith(".meta.md");
  const ehHistorico = (f) => {
    if (!f.endsWith(".log.md")) return false;
    const alvo = f.slice(0, -".log.md".length);
    // historico de .md copiado (`x.log.md` -> `x.md`) ou de sidecar (`x.md.meta.log.md` -> `x.md.meta.md`)
    return conjunto.has(path.resolve(`${alvo}.md`)) && !conjunto.has(path.resolve(`${f}.meta.md`));
  };
  for (const f of todos) {
    if (ehHistorico(f)) continue;
    const r = rotulo(root, f);
    if (ehSidecar(f)) { conferirSidecar(root, f, tarefa, montadores, issues); continue; }
    if (!conjunto.has(path.resolve(`${f}.meta.md`))) {
      issues.push(`${r}: arquivo sem sidecar em ${nome}/ — so copia verbatim com sidecar entra na raiz; script, saida e extrato do projeto nao entram (FLUXO.md secao 10, Copia congelada)`);
    }
  }
}

function conferirSidecar(root, sidecar, tarefa, montadores, issues) {
  const r = rotulo(root, sidecar);
  const alvo = sidecar.slice(0, -".meta.md".length);
  if (!fs.existsSync(alvo)) return; // sidecar orfao: validar.js ja acusa
  let m;
  try { m = parseMarkdownFile(sidecar).metadata || {}; } catch (e) { issues.push(`${r}: sidecar ilegivel (${e.message})`); return; }
  const bytes = fs.readFileSync(alvo);
  if (!/^[0-9a-f]{64}$/.test(String(m.alvo_sha256 || ""))) issues.push(`${r}: sem 'alvo_sha256' valido`);
  else if (sha256(bytes) !== String(m.alvo_sha256)) issues.push(`${rotulo(root, alvo)}: a copia nao e verbatim do sidecar — sha256 ${sha256(bytes).slice(0, 16)}… difere do alvo_sha256`);
  if (String(m.alvo_bytes) !== String(bytes.length)) issues.push(`${r}: 'alvo_bytes' (${m.alvo_bytes}) difere do tamanho da copia (${bytes.length})`);
  if (String(m.tarefa_id || "") !== tarefa) issues.push(`${r}: 'tarefa_id' (${m.tarefa_id || "ausente"}) difere da tarefa dona da raiz (${tarefa}) — tarefa posterior nao acrescenta arquivo a raiz alheia`);
  if (String(m.gerado_por || "") !== "agente-cientifico") issues.push(`${r}: 'gerado_por' deve ser 'agente-cientifico' (etapa 0), veio '${m.gerado_por || "ausente"}'`);
  if (!m.ator) issues.push(`${r}: sem 'ator' — nao ha como conferir quem criou a copia`);
  else if (montadores.size && !montadores.has(String(m.ator))) issues.push(`${r}: 'ator' ${m.ator} nao entrou em montando_contexto de ${tarefa} (montadores: ${[...montadores].join(", ")}) — a copia foi criada por ator diferente da tarefa da raiz`);
  const ref = String(m.fonte_referencia || "");
  if (!ref.trim()) issues.push(`${r}: sem 'fonte_referencia' (URL, ou comando de recuperacao com commit por extenso)`);
  else if (!REFERENCIA_VALIDA.some((re) => re.test(ref))) issues.push(`${r}: 'fonte_referencia' nao e URL nem 'git show <commit de 40 hex>:<caminho>'`);
  // Historico do sidecar: o sidecar nao muda de byte sem entrada nova; correcao de copia e nova raiz.
  const log = `${sidecar.slice(0, -3)}.log.md`;
  const rows = fs.existsSync(log) ? linhas(root, log) : null;
  if (!rows || !rows.length) { issues.push(`${r}: sem historico '${path.basename(log)}' legivel`); return; }
  if (rows.some((x) => x.tipo === "correcao")) issues.push(`${rotulo(root, log)}: entrada 'correcao' num sidecar de copia verbatim — os bytes sao imutaveis, correcao e nova copia em nova raiz (secao 8 item 5)`);
  const ultima = rows[rows.length - 1];
  if (/^[0-9a-f]{12}$/.test(ultima.digest) && sha256(fs.readFileSync(sidecar)).slice(0, 12) !== ultima.digest) {
    issues.push(`${r}: o sidecar mudou depois da ultima entrada do historico (digest_depois ${ultima.digest}) — editar alvo_sha256 e o gesto que esconde troca de bytes`);
  }
}

function conferirFontesExternas(root, issues) {
  if (!fs.existsSync(root)) return 0;
  let raizes = 0;
  for (const e of fs.readdirSync(root, { withFileTypes: true })) {
    if (!e.isDirectory() || !RAIZ_FONTE.test(e.name) || EXCECOES_FONTES_T.has(e.name)) continue;
    raizes += 1;
    conferirRaizFonte(root, e.name, issues);
  }
  return raizes;
}

// ---- (c) notas datadas em artigos/ ------------------------------------------------------

function companheiro(file) {
  return file.endsWith(".md") ? `${file.slice(0, -3)}.log.md` : `${file}.log.md`;
}

function conferirNotasEmArtigos(root, issues) {
  const dir = path.join(root, "artigos");
  const resumo = { varridos: 0, ignorados: 0, comNota: 0 };
  for (const f of listarArquivos(dir)) {
    if (f.endsWith(".log.md") || !EXT_ARTIGO.has(path.extname(f).toLowerCase())) continue;
    let texto;
    try {
      const b = fs.readFileSync(f);
      if (b.length > TETO_ARTIGO) { resumo.ignorados += 1; continue; }
      texto = new TextDecoder("utf-8", { fatal: true }).decode(b);
    } catch { resumo.ignorados += 1; continue; }
    resumo.varridos += 1;
    if (!NOTA_ARTIGO.test(texto)) continue;
    resumo.comNota += 1;
    const r = rotulo(root, f);
    const log = companheiro(f);
    const rl = rotulo(root, log);
    const rows = fs.existsSync(log) ? linhas(root, log) : null;
    if (!rows) { issues.push(`${r}: tem nota datada e nao tem historico companheiro '${path.basename(log)}' (FLUXO.md secao 10, artigos/)`); continue; }
    if (!rows.length) { issues.push(`${rl}: historico sem entradas`); continue; }
    if (rows[0].tipo !== "criacao") issues.push(`${rl}: a primeira entrada deve ser 'criacao' (estado anterior a regra)`);
    if (!rows.some((x) => x.tipo === "extensao")) issues.push(`${rl}: nenhuma entrada 'extensao' registra a nota datada de ${r}`);
    const ultima = rows[rows.length - 1];
    const atual = sha256(fs.readFileSync(f)).slice(0, 12);
    if (ultima.digest !== atual) issues.push(`${r}: mudou fora do historico — sha256 ${atual} difere do digest_depois ${ultima.digest} da ultima entrada de ${path.basename(log)}`);
  }
  return resumo;
}

// ---- (d) claims nativos -----------------------------------------------------------------

// T-300 (OP-1001): claim NATIVO e o dossie `research/evidencias/brain/C-NNN/evidencia.md` sem `legado_id`.
// Esta guarda so ACRESCENTA conferencia e torna VISIVEL, no preflight, o que o rito de
// `research/governanca/protocolos/claim-nativo.md` manda existir. Mora aqui e nao em `validar.js`
// porque `validar.js` e nivel 3 (`ARQUIVOS_N3` de `catraca-normativa.js`) — mesma razao desta
// ferramenta existir. LIMITE DECLARADO: confere PRESENCA e COERENCIA dos campos de proveniencia
// (arquivo existe, `alvo_entidade` bate, tres atores distintos), nao a verdade deles: o merito
// continua sendo do parecer e a conformidade do integrador. Dossie com `legado_id` (os 76 de hoje)
// continua sob `migracao-entidade.md` e so e conferido quanto a K1: o `legado_id` tem de bater com a
// pasta e o ID tem de existir no REGISTRY legado ou em propriedade.md (do contrario e nativo disfarcado).
// K2: o `conformidade_evento` tem de ser o evento de aceite (concluida) da tarefa de origem.
// T-304 (OP-1008): o `ator` do parecer apontado por `parecer_merito` tem de ser `ator_critico`, e o `ator` do evento tem de ser distinto de
// `ator_executor` e de `ator_critico`. Antes disso a separacao dos tres atores era conferida so entre tres campos de texto livre do dossie.
const CAMPOS_NATIVOS = ["origem_claim", "tarefa_origem", "parecer_merito", "conformidade_evento", "ator_executor", "ator_critico", "ator_criacao", "rascunho_sha256"];

function conferirClaimsNativos(root, issues) {
  const dir = path.join(root, "research", "evidencias", "brain");
  if (!fs.existsSync(dir)) return 0;
  const registryPath = path.join(root, "fontes-legadas", "brain", "REGISTRY.md");
  const registry = fs.existsSync(registryPath) ? fs.readFileSync(registryPath, "utf8") : "";
  // leitura por linha de tabela, sem `propriedade.js`: o teste CLI de T-242 copia so tres modulos para a raiz temporaria
  const propriedadePath = path.join(root, "research", "migracao", "propriedade.md");
  const propriedade = fs.existsSync(propriedadePath) ? fs.readFileSync(propriedadePath, "utf8") : "";
  let nativos = 0;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory() || !/^C-\d+$/.test(e.name)) continue;
    const arquivo = path.join(dir, e.name, "evidencia.md");
    if (!fs.existsSync(arquivo)) continue;
    let parsed;
    try { parsed = parseMarkdownFile(arquivo); } catch { continue; }
    const meta = parsed.metadata || {};
    if (meta.legado_id) {
      // K1: `legado_id` nao pode ser a porta dos fundos. Dossie que se diz legado tem de ter o ID na pasta,
      // no REGISTRY ou em propriedade.md; senao e um nativo disfarcado e sai da guarda sem prova nenhuma.
      const rl = `research/evidencias/brain/${e.name}/evidencia.md`;
      const noRegistry = new RegExp(`^\\| ${e.name} \\|`, "m").test(registry);
      const noManifesto = new RegExp(`^\\| ${e.name} \\|`, "m").test(propriedade);
      if (String(meta.legado_id) !== e.name) issues.push(`${rl}: legado_id ${meta.legado_id} difere da pasta ${e.name}`);
      if (!noRegistry && !noManifesto) issues.push(`${rl}: legado_id ${meta.legado_id} sem linha no REGISTRY legado nem em propriedade.md; dossie sem origem legada e nativo e paga o rito de claim-nativo.md`);
      continue;
    }
    nativos += 1;
    const n = e.name;
    const r = `research/evidencias/brain/${n}/evidencia.md`;
    // RC-T-304 achado 2: presenca = texto nao vazio. `parseYamlSubset` devolve `{}` (truthy) para chave sem valor, e um `ator_executor:` vazio
    // deixaria os cruzamentos de ator vacuosos.
    const textoNaoVazio = (v) => typeof v === "string" && v.trim() !== "";
    for (const campo of CAMPOS_NATIVOS) if (!textoNaoVazio(meta[campo])) issues.push(`${r}: claim nativo (sem legado_id) sem campo ${campo}`);
    if (meta.origem_claim && meta.origem_claim !== "nativa") issues.push(`${r}: origem_claim deve ser 'nativa'`);
    if (meta.id !== `EVD-A-BRAIN-${n}`) issues.push(`${r}: id deve ser EVD-A-BRAIN-${n}`);
    if (meta.alvo !== `[[research/evidencias/brain/${n}/evidencia.md#^A-BRAIN-${n}]]`) issues.push(`${r}: alvo deve ser a ancora do proprio dossie`);
    if (!new RegExp(`^\\^A-BRAIN-${n}\\s*$`, "m").test(parsed.body)) issues.push(`${r}: falta o block ID ^A-BRAIN-${n}`);
    if (new RegExp(`^\\| ${n} \\|`, "m").test(registry)) issues.push(`${r}: ${n} existe no REGISTRY legado; claim nativo nao reutiliza ID (dual-write)`);
    if (new RegExp(`^\\| ${n} \\|`, "m").test(propriedade)) issues.push(`${r}: ${n} tem linha em propriedade.md; claim nativo nao tem origem legada a declarar`);
    if (!new Set(["R3", "R4"]).has(String(meta.rigor))) issues.push(`${r}: rigor ${meta.rigor} nao entra na superficie canonica; claim nativo exige R3 ou R4, em qualquer estado_documental (revisor-integrador secao 5)`);
    const tarefa = String(meta.tarefa_origem || "");
    if (tarefa && !fs.existsSync(path.join(root, "research", "tarefas", tarefa, "tarefa.md"))) issues.push(`${r}: tarefa_origem ${tarefa} nao existe`);
    if (meta.conformidade_evento) {
      const ev = String(meta.conformidade_evento);
      if (!ev.startsWith(`research/tarefas/${tarefa}/eventos/`)) issues.push(`${r}: conformidade_evento deve estar em research/tarefas/${tarefa}/eventos/`);
      else if (!fs.existsSync(path.join(root, ev))) issues.push(`${r}: conformidade_evento ${ev} nao existe`);
      else {
        // K2: o evento tem de ser o de aceite (estado_destino concluida) DA tarefa de origem; o evento de criacao nao serve.
        let em = {};
        try { em = parseMarkdownFile(path.join(root, ev)).metadata || {}; } catch { /* ilegivel: cai nos achados abaixo */ }
        if (String(em.estado_destino) !== "concluida") issues.push(`${r}: conformidade_evento tem estado_destino '${em.estado_destino}'; o evento de aceite exige 'concluida'`);
        if (String(em.tarefa_id) !== tarefa) issues.push(`${r}: conformidade_evento tem tarefa_id '${em.tarefa_id}' diferente de tarefa_origem ${tarefa}`);
        // T-304 (OP-1008): o ATOR do evento de aceite, lido do proprio evento (nao do dossie), tem de ser distinto do executor e do
        // critico (condicao 4 de AGENTS.md 2.5). Nao se exige igualdade com `ator_criacao`: o contrato pede so a distincao.
        const atorEvento = em.ator === undefined || em.ator === null ? "" : String(em.ator);
        if (!atorEvento) issues.push(`${r}: conformidade_evento sem ator; a condicao 4 exige conferir o ator do evento de aceite contra ator_executor e ator_critico`);
        else {
          if (meta.ator_executor && atorEvento === String(meta.ator_executor)) issues.push(`${r}: ator do conformidade_evento (${atorEvento}) e o ator_executor; a condicao 4 exige ator distinto do executor`);
          if (meta.ator_critico && atorEvento === String(meta.ator_critico)) issues.push(`${r}: ator do conformidade_evento (${atorEvento}) e o ator_critico; a condicao 4 exige ator distinto do critico`);
        }
      }
    }
    if (meta.parecer_merito) {
      const pasta = path.join(root, "research", "revisoes");
      const candidatos = fs.existsSync(pasta) ? fs.readdirSync(pasta).filter((f) => f.startsWith(`${meta.parecer_merito}-`) && f.endsWith(".md") && !f.endsWith(".log.md")) : [];
      const doParecer = candidatos
        .map((f) => { try { return parseMarkdownFile(path.join(pasta, f)).metadata || {}; } catch { return {}; } })
        .filter((p) => p.id === meta.parecer_merito && p.alvo_entidade === tarefa);
      if (!doParecer.length) issues.push(`${r}: parecer_merito ${meta.parecer_merito} nao existe com alvo_entidade ${tarefa}`);
      // T-304 (OP-1008; RC-T-304 achado 1): o ator que assinou o parecer tem de ser o `ator_critico` declarado no dossie, e isso vale para
      // TODO parecer de mesmo id e alvo (`every`): medido, nenhum id de parecer se repete hoje (0 repetidos em 383 ids distintos), entao nao ha rodada legitima a tolerar,
      // e `some` deixaria um parecer do executor passar ao lado de um do critico. Limite declarado (achado 3): o `ator` e comparado como
      // texto cru (`String`), sem normalizar caixa nem tipo; lista ou caixa diferente em evento FORJADO escapa.
      else if (meta.ator_critico && !doParecer.every((p) => p.ator !== undefined && p.ator !== null && String(p.ator) === String(meta.ator_critico))) {
        issues.push(`${r}: ator_critico ${meta.ator_critico} difere do ator do parecer ${meta.parecer_merito} (${[...new Set(doParecer.map((p) => p.ator ?? "sem ator"))].join(", ")})`);
      }
    }
    const atores = [meta.ator_executor, meta.ator_critico, meta.ator_criacao].filter(Boolean);
    if (atores.length === 3 && new Set(atores).size !== 3) issues.push(`${r}: ator_executor, ator_critico e ator_criacao devem ser tres atores distintos`);
  }
  return nativos;
}

// ---- conjunto ----------------------------------------------------------------------------

function conferirSuperficies(projectRoot, issues = []) {
  const bloco = conferirBlocoDoDono(projectRoot, issues);
  const raizes = conferirFontesExternas(projectRoot, issues);
  const artigos = conferirNotasEmArtigos(projectRoot, issues);
  const nativos = conferirClaimsNativos(projectRoot, issues);
  return { ok: issues.length === 0, issues, bloco, raizes, artigos, nativos };
}

function main() {
  const root = path.resolve(__dirname, "..", "..");
  const r = conferirSuperficies(root, []);
  if (!r.ok) {
    console.error(`[SUPERFICIES] FALHOU (${r.issues.length} erro(s))`);
    r.issues.forEach((i) => console.error(`- ${i}`));
    return 1;
  }
  console.log(`[SUPERFICIES] PASSOU: bloco do dono ${r.bloco ? "conferido" : "nao conferido"}, ${r.raizes} raiz(es) fontes-tNNN (excecao historica: ${[...EXCECOES_FONTES_T].join(", ")}), artigos/ ${r.artigos.varridos} arquivo(s) texto varridos, ${r.artigos.ignorados} ignorado(s), ${r.artigos.comNota} com nota datada, ${r.nativos} claim(s) nativo(s) conferido(s)`);
  // T-318 (OP-1040): o gate TAP dos testes de quorum roda aqui, na segunda perna do preflight, porque as duas
  // linhas de package.json que ligam `research:testes-quorum` sao ancora de nivel 3 e nao mudam. A linha abaixo tambem.
  return require("./gate-testes-quorum.js").rodarEImprimir(root);
}

if (require.main === module) process.exitCode = main();

module.exports = {
  EXCECOES_FONTES_T, blocoDoDono, conferirBlocoDoDono, conferirFontesExternas, conferirNotasEmArtigos, conferirClaimsNativos, conferirSuperficies, main,
};

## research/ferramentas/montar-contexto.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.montar-contexto
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-10-12
"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const { TextDecoder } = require("node:util");
const { dataLocal, parseMarkdownFile } = require("./metadata.js");
const { resolverPapel } = require("./papeis.js");
const { ownershipByEntity, parseOwnershipFile, validateOwnership } = require("./propriedade.js");
const { resolveWithin, taskContractDigest } = require("./tarefas.js");
const { RAIZES: RAIZES_LEGADAS } = require("../../lib/legado.js");

const DEFAULT_MAX_BYTES = 1_000_000;
const CORE_ENTITIES = ["SRC-BRAIN-REGISTRY", "SRC-BRAIN-STATE", "SRC-BRAIN-RETRACTIONS"];
const NORMATIVE_PATHS = [
  "research/MANIFESTO.md",
  "research/governanca/FLUXO.md",
  "research/taxonomia/documentos.md",
  "research/taxonomia/enunciados.md",
  "research/taxonomia/estados.md",
  "research/taxonomia/relacoes.md",
  "research/taxonomia/aliases-legado.md",
  "research/schemas/documento.schema.md",
  "research/schemas/evidencia.schema.md",
  "research/schemas/estudo.schema.md",
  "research/schemas/tarefa.schema.md",
  "research/schemas/evento.schema.md",
];
const decoders = {
  "utf-8": new TextDecoder("utf-8", { fatal: true }),
  "utf-16le": new TextDecoder("utf-16le", { fatal: true }),
  "utf-16be": new TextDecoder("utf-16be", { fatal: true }),
};
function bundleError(code, message) { const error = new Error(message); error.code = code; return error; }
function sha256(value) { return crypto.createHash("sha256").update(value).digest("hex"); }
// OP-153: congelar o fonte de um produtor nao estabelece QUE VERSAO produziu os numeros de um
// documento base — so que o fonte hoje diz X. Gravar (ultimo commit, data) por arquivo permite
// a quem le o bundle comparar contra a data do documento base e notar a lacuna, sem que o
// montador precise adivinhar qual entidade e "documento base" (isso continua julgamento
// humano). `execFileSync` (nao `execSync`) para nao passar por cmd.exe no Windows (OP-403: a
// mesma classe de bug — string de shell interpretada — corrompeu acento circunflexo ali).
// Best-effort e nunca lanca: arquivo fora do git (ex.: bundle temporario, worktree parcial) ou
// git ausente do PATH resulta em provenance vazia, nao em bundle quebrado.
function gitProvenance(projectRoot, actualPath) {
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%h\t%ad", "--date=short", "--", actualPath], { cwd: projectRoot, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
    if (!out) return { commit: "", data: "" };
    const [commit, data] = out.split("\t");
    return { commit: commit || "", data: data || "" };
  } catch { return { commit: "", data: "" }; }
}
function stripTicks(value) { return String(value || "").replace(/`/g, "").trim().replace(/\\/g, "/"); }
function validRelative(value, label) {
  const relative = stripTicks(value);
  if (!relative || path.isAbsolute(relative) || relative.includes("\0") || relative.split("/").some((part) => !part || part === "..") || /[*?\[\]]/.test(relative)) throw bundleError("INVALID_PATH", `${label} invalido: ${value}`);
  return relative;
}
function validOutboxPolicy(value, label) {
  const policy = stripTicks(value);
  if (!policy.includes("*")) return validRelative(policy, label);
  // Padrao e uma capacidade maior que caminho concreto. Aceitamos somente um basename
  // tipado (`diretorio/*.ext`): nao ha `**`, wildcard de diretorio, extensao livre nem
  // subarvore implicita. O caminho efetivo ainda passa por `validRelative` antes do match.
  if (path.isAbsolute(policy) || policy.includes("\0") || /[?\[\]]/.test(policy)
    || policy.split("/").some((part) => !part || part === "..")
    || !/^(?:[a-z0-9][a-z0-9_-]*\/)+\*\.[a-z0-9][a-z0-9_-]*$/i.test(policy)) {
    throw bundleError("INVALID_PATH", `${label} invalido: ${value}`);
  }
  return policy;
}
function splitRow(line) {
  const cells = []; let current = "";
  for (let index = 1; index < line.length - 1; index += 1) {
    if (line[index] === "|" && line[index - 1] !== "\\") { cells.push(current.trim().replace(/\\\|/g, "|")); current = ""; }
    else current += line[index];
  }
  cells.push(current.trim().replace(/\\\|/g, "|")); return cells;
}
function normalize(value) { return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim().replace(/\s+/g, "_"); }
function table(body, heading) {
  const section = body.split(/^## /m).find((part) => normalize(part.split(/\r?\n/, 1)[0]) === normalize(heading));
  if (!section) return [];
  const lines = section.split(/\r?\n/).filter((line) => line.trim().startsWith("|") && line.trim().endsWith("|"));
  if (lines.length < 2) return [];
  const headers = splitRow(lines[0].trim()).map(normalize); const records = [];
  for (const line of lines.slice(1)) {
    const cells = splitRow(line.trim()); if (cells.every((cell) => /^:?-{3,}:?$/.test(cell))) continue;
    if (cells.length === headers.length) records.push(Object.fromEntries(headers.map((key, index) => [key, cells[index]])));
  }
  return records;
}
// A flag `m` estava aqui e truncava a secao na PRIMEIRA quebra de linha: sob `m` o `$` casa fim
// de LINHA, nao fim de texto, entao a quantificacao preguicosa `[\s\S]*?` parava ali. O
// `instrucoes.md` que o bundle entrega ao executor saia cortado.
//
// Medido em T-033: 1760 bytes entregues contra 5336 corretos — o executor recebeu 33% do
// briefing e ninguem percebeu, porque tarefa criada pelo planejador tem instrucao de UMA linha
// (`planejar.criar` faz `.join(" ")`) e nela o truncamento e invisivel. So aparece quando o
// manifesto estendido e escrito a mao, que foi o que a rodada 4 fez.
//
// Sem `m`, `$` volta a significar fim de texto; o `^` inicial vira `(?:^|\n)` para continuar
// ancorando no comeco de linha.
function section(body, heading) {
  const match = body.match(new RegExp(`(?:^|\\n)## ${heading}\\r?\\n\\r?\\n([\\s\\S]*?)(?:\\r?\\n## |$)`, "i"));
  return match?.[1].trim() || "";
}
function textFile(file, label) {
  const stat = fs.lstatSync(file); if (!stat.isFile() || stat.isSymbolicLink()) throw bundleError("INVALID_PATH", `${label} deve ser arquivo regular.`);
  const rawContent = fs.readFileSync(file);
  const encoding = rawContent[0] === 0xff && rawContent[1] === 0xfe
    ? "utf-16le"
    : rawContent[0] === 0xfe && rawContent[1] === 0xff ? "utf-16be" : "utf-8";
  let text;
  try { text = decoders[encoding].decode(rawContent); } catch { throw bundleError("INVALID_TEXT", `${label} nao e UTF-8 nem UTF-16 com BOM.`); }
  let content = encoding === "utf-8" ? rawContent : Buffer.from(text, "utf8");
  // OP-437: saida textual de programa nasce em CRLF no Windows, mas `.gitattributes`
  // entrega LF no checkout. Canonicalizar somente a classe medida evita pino transitorio
  // sem mudar a semantica de normas, fontes cientificas, binarios ou caminhos `-text`.
  const named = stripTicks(label);
  if (/^research\/tarefas\/T-\d+\/outbox\/.+\.(?:txt|csv|tsv|json)$/i.test(named)) {
    text = text.replace(/\r\n/g, "\n");
    content = Buffer.from(text, "utf8");
  }
  const rawSha256 = sha256(rawContent), frozenSha256 = sha256(content);
  // Para fonte legada transcodificada, o manifesto e o ledger continuam ancorados nos bytes
  // originais. Para saida textual de outbox normalizada por OP-437, a identidade versionada e
  // a forma LF congelada. A prova publica ambos e nao deixa o leitor escolher silenciosamente.
  const normalizedOutbox = /^research\/tarefas\/T-\d+\/outbox\/.+\.(?:txt|csv|tsv|json)$/i.test(named);
  return {
    content, text, bytes: content.length, sha256: normalizedOutbox ? frozenSha256 : rawSha256,
    rawBytes: rawContent.length, rawSha256, frozenSha256, encoding,
  };
}
function mdFront(fields, title, body = "") {
  return ["---", ...Object.entries(fields).map(([key, value]) => `${key}: ${value === null ? "null" : value}`), "---", "", `# ${title}`, "", body.trim(), ""].join("\n");
}
function write(file, content) { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, content, { encoding: Buffer.isBuffer(content) ? undefined : "utf8", mode: 0o600 }); }

function parseAssemblyManifest(file) {
  const parsed = parseMarkdownFile(file), meta = parsed.metadata;
  if (!meta || meta.tipo_documento !== "operacao.manifesto_contexto" || !meta.tarefa_id || !meta.papel || !meta.tarefa_sha256) throw bundleError("INVALID_MANIFEST", "Manifesto de montagem sem campos obrigatorios.");
  const files = table(parsed.body, "Arquivos");
  const exclusions = table(parsed.body, "Exclusoes");
  // OP-175: um caminho na tabela de Arquivos ENTRA no bundle (resolveSources itera spec.files
  // sem consultar Exclusoes); a mesma linha tambem aparecer em Exclusoes com motivo "mantido
  // fora" afirma o oposto do que a montagem faz. Medido 4 vezes no acervo (T-049, T-063, T-086,
  // T-091): em TODAS, o arquivo dito "excluido" estava, de fato, em `bundle/arquivos/`. As duas
  // tabelas do mesmo `operacao.manifesto_contexto` tem de ser disjuntas por caminho — falha
  // fechada aqui, na leitura do manifesto, antes de qualquer resolucao de fonte.
  const arquivosPorCaminho = new Set(files.map((item) => stripTicks(item.caminho)));
  const contradicoes = exclusions.map((item) => stripTicks(item.caminho)).filter((caminho) => arquivosPorCaminho.has(caminho));
  if (contradicoes.length) throw bundleError("INVALID_MANIFEST", `Manifesto contradiz a si mesmo: ${contradicoes.join(", ")} aparece em Arquivos (entra no bundle) e em Exclusoes (declarado fora) ao mesmo tempo.`);
  const unresolved = table(parsed.body, "Referencias nao resolvidas");
  const crossReferences = table(parsed.body, "Registro que ja mediu estas entidades");
  // OP-901 (T-243): cada secao canonica aparece UMA vez. O manifesto de T-234 saiu de um script
  // externo que fez `String.replace(trecho, texto)` com o texto contendo `$` + crase: no JS, o
  // padrao `$` + crase na string de substituicao insere TUDO que precede o trecho — aqui, o inicio
  // do proprio arquivo, com um segundo `## Instrucoes`. `section()` para no proximo `## `, entao
  // `bundle/instrucoes.md` saiu cortado em "Conditional on $C_k = O(k" sem nenhum erro. `$'` e
  // `$&` produzem a mesma familia (secoes duplicadas). O gerador desta ferramenta nao interpreta
  // `$` (nenhum `replace` com texto dinamico), entao a unica defesa possivel aqui e recusar o
  // manifesto cuja assinatura e secao canonica repetida. Medido em T-243 sobre os manifestos
  // `research/tarefas/*/manifesto-montagem.md`: so o de T-234 repete secao.
  for (const titulo of ["Instrucoes", "Arquivos", "Exclusoes", "Referencias nao resolvidas"]) {
    const ocorrencias = [...parsed.body.matchAll(/^## (.*?)[ \t]*$/gm)].filter((m) => normalize(m[1]) === normalize(titulo)).length;
    if (ocorrencias > 1) throw bundleError("INVALID_MANIFEST", `Manifesto repete a secao '## ${titulo}' (${ocorrencias} vezes): texto colado com padrao especial de String.replace ($ seguido de crase, apostrofo ou &) ou copia duplicada; section() pararia na segunda e as instrucoes sairiam cortadas. Corrija o manifesto; nada foi montado.`);
  }
  const instructions = section(parsed.body, "Instrucoes");
  if (!instructions) throw bundleError("INVALID_MANIFEST", "Secao Instrucoes vazia.");
  const outbox = Array.isArray(meta.outbox) ? meta.outbox.map((item, index) => validRelative(item, `outbox[${index}]`)) : [];
  if (!outbox.length) throw bundleError("INVALID_OUTBOX", "Outbox deve declarar ao menos uma entrega.");
  // Ausente em manifesto antigo, e ausencia vira lista vazia: bundle montado antes desta
  // chave continua legivel, com a allowlist toda obrigatoria como era.
  const outboxOpcional = Array.isArray(meta.outbox_opcional)
    ? meta.outbox_opcional.map((item, index) => validOutboxPolicy(item, `outbox_opcional[${index}]`))
    : [];
  return { parsed, meta, files, exclusions, unresolved, crossReferences, instructions, outbox, outboxOpcional };
}

function authoritativePath(record) {
  return record.origem_atual === "research" ? stripTicks(record.destino) : stripTicks(record.origem_legada);
}

function researchFrameworkSource(projectRoot, entity, requested) {
  if (!requested.startsWith("research/")) return null;
  // Outbox nunca usa a porta documental, mesmo quando o `.md` possui id. A vigencia dela
  // depende do estado da tarefa produtora e e decidida pela porta unica logo abaixo.
  if (/^research\/tarefas\/T-\d{3}\/outbox\//.test(requested)) return null;
  const file = resolveWithin(projectRoot, requested, "fonte normativa");
  if (!fs.existsSync(file)) return null;
  const metadata = parseMarkdownFile(file).metadata;
  if (!metadata?.id || String(metadata.id) !== String(entity)) return null;
  return { origin: "research", file };
}

// Artefato de uma outbox concluida tem identidade pelo caminho e imutabilidade pelo estado
// terminal da tarefa que o produziu. Exigir front matter em `.py`/`.csv` apagava justamente
// a parte regeneravel de uma entrega; aceitar tarefa viva congelaria material ainda mutavel.
function artefatoOutboxConcluida(projectRoot, requested) {
  const match = requested.match(/^research\/tarefas\/(T-\d{3})\/outbox\/(.+)$/);
  if (!match) return null;
  const file = resolveWithin(projectRoot, requested, "artefato de outbox");
  const taskPath = resolveWithin(projectRoot, `research/tarefas/${match[1]}/tarefa.md`, "tarefa produtora");
  if (!fs.existsSync(file) || !fs.existsSync(taskPath)) return null;
  const task = parseMarkdownFile(taskPath).metadata;
  if (task?.tarefa_id !== match[1] || !task?.estado_operacional) return null;
  const producerState = String(task.estado_operacional);
  return { origin: "research", file, producerState, mutable: !["concluida", "cancelada"].includes(producerState) };
}

// Entidade ausente de `propriedade.md` permanece LEGADA — e isso e resolucao, nao falha.
// `research/governanca/papeis/agente-cientifico.md` §0.1 sempre disse isso; o codigo e que
// tratava a ausencia como referencia irresoluvel e bloqueava a montagem inteira. Medido em
// T-032, decidido pelo dono em OP-025 a favor da norma.
//
// O conservadorismo antigo nao comprava nada: `propriedade.md` e ledger de MIGRACAO, nao lista
// de permissao. Ausencia significa que a entidade nunca comecou a migrar, logo `obsidian/` e
// autoritativo COM CERTEZA — nao ha o dual-write contra o qual o bloqueio protegeria. E a
// integridade do bundle nao vem daqui: vem do digest conferido em `resolveSources`.
//
// A guarda que a decisao acrescentou, e que nenhuma das duas opcoes originais tinha: ausencia
// so resolve para `obsidian/`. Caminho fora de la reivindica autoridade do lado `research/`
// sem registro algum, e ai a irresolucao esta certa.
// `legacy/` entrou em 2026-08-18: o commit 425706c renomeou obsidian/ -> legacy/ (3695
// arquivos, rename puro). Os dois prefixos valem — bundles congelados guardam copias sob o
// caminho antigo e registro historico datado nao se reescreve (AGENTS.md 2.4). OP-170.
// `fontes-legadas/` entrou em 2026-08-26 e guarda SO as 547 origens declaradas no manifesto,
// nao a arvore inteira: um manifesto que peca caminho legado nao declarado nao o encontra la,
// e a irresolucao esta certa. A raiz existe para que `legacy/` possa ser apagada sem que a
// regra de `propriedade.js` perca o objeto que ela confere.
function partesLegadas(relative) {
  const normalized = validRelative(relative, "caminho legado");
  const [root, ...tail] = normalized.split("/");
  return RAIZES_LEGADAS.includes(root) && tail.length ? { root, tail: tail.join("/") } : null;
}

function caminhosLegadosEquivalentes(left, right) {
  const a = partesLegadas(left), b = partesLegadas(right);
  return Boolean(a && b && a.tail === b.tail);
}

// Resolve um caminho histórico sem reescrevê-lo. O caminho pedido continua sendo o endereço
// congelado dentro do bundle; `actualPath` registra de onde os bytes vieram hoje. O sha256 da
// linha do manifesto continua sendo a âncora e rejeita qualquer raiz com conteúdo divergente.
function resolverAliasLegado(projectRoot, requested) {
  const parts = partesLegadas(requested);
  if (!parts) return null;
  for (const root of [parts.root, ...RAIZES_LEGADAS.filter((item) => item !== parts.root)]) {
    const actualPath = `${root}/${parts.tail}`;
    const file = resolveWithin(projectRoot, actualPath, "fonte legada");
    if (fs.existsSync(file)) return { file, actualPath };
  }
  return { file: resolveWithin(projectRoot, requested, "fonte legada"), actualPath: requested };
}

function caminhosLegadosCitados(text) {
  return String(text || "").match(/\b(?:legacy|obsidian|fontes-legadas)\/(?:[A-Za-z0-9_.-]+\/)*[A-Za-z0-9_.-]+\.[A-Za-z0-9]+\b/g) || [];
}

// OP-534/OP-538/OP-542: `tarefa.md` nomeia fontes em prosa sob o rotulo `ENTRADAS POR
// CAMINHO:`, e ate aqui nada comparava essa lista com o que a montagem de fato congelou —
// tres tarefas (T-131, T-133, T-135) tiveram `prova-contexto.md` declarando `Exclusoes` e
// `Referencias nao resolvidas` VAZIAS enquanto omitiam entradas que a propria tarefa nomeou.
// A tabela de exclusoes so registra o que foi excluido POR DECISAO; o que nunca entrou por
// nao ter sido comparado ficava mudo. Extrai o paragrafo do rotulo ate a proxima linha em
// maiusculas terminada em ':' (o padrao que toda `tarefa.md` observada usa para os demais
// rotulos: 'O QUE NAO FAZER:', 'CRITERIO DE ACEITACAO:' etc.) ou o fim do texto.
function paragrafoEntradasPorCaminho(taskText) {
  const match = String(taskText || "").match(/ENTRADAS POR CAMINHO:([\s\S]*?)(?:\n[A-ZÀ-Ý][A-ZÀ-Ý ]{2,}:|$)/);
  return match ? match[1] : "";
}

// So o token entre crases QUE PARECE CAMINHO conta: a mesma frase costuma backtick-quotar
// nome de funcao para dizer "procure por isto dentro do arquivo" (`buildGraph`,
// `applyResearchOwnership`), e funcao nao e fonte a congelar. Caminho tem barra, ou e um
// documento raiz em maiusculas na convencao do projeto (`AGENTS.md`, `ROADMAP.md`).
function pareceCaminho(token) {
  return /\//.test(token) || /^[A-Z][A-Z0-9_]*\.[a-z0-9]+$/.test(token);
}

function entradasPorCaminhoDaTarefa(taskText) {
  const paragrafo = paragrafoEntradasPorCaminho(taskText);
  const tokens = [...paragrafo.matchAll(/`([^`]+)`/g)].map((m) => m[1].trim());
  return [...new Set(tokens.filter(pareceCaminho))];
}

// Casamento deliberadamente frouxo pra FORA (prefixo de diretorio, `*` como coringa simples),
// e estrito pra DENTRO: um caminho so conta como coberto se aparecer em Fontes incorporadas,
// Exclusoes ou Referencias nao resolvidas — nunca por adivinhar que "deve ter sido por algum
// motivo razoavel". O objetivo nao e decidir o que congelar; e parar de publicar completude
// que a montagem nao mediu (OP-542).
function entradaCoberta(entrada, sources) {
  const alvo = stripTicks(entrada);
  const diretorio = alvo.endsWith("/");
  const regexCoringa = alvo.includes("*")
    ? new RegExp(`^${alvo.split("*").map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join(".*")}$`)
    : null;
  const bate = (candidato) => {
    const valor = stripTicks(candidato || "");
    if (!valor) return false;
    if (diretorio) return valor === alvo || valor.startsWith(alvo);
    if (regexCoringa) return regexCoringa.test(valor.split("/").pop()) || regexCoringa.test(valor);
    return valor === alvo || valor.endsWith(`/${alvo}`);
  };
  return (
    sources.resolved.some((item) => bate(item.path) || bate(item.actualPath)) ||
    sources.exclusions.some((item) => bate(item.caminho)) ||
    sources.unresolved.some((item) => bate(item.referencia))
  );
}

function entradasNaoCongeladas(taskText, sources) {
  return entradasPorCaminhoDaTarefa(taskText)
    .filter((entrada) => !entradaCoberta(entrada, sources))
    .map((caminho) => ({ caminho, motivo: "nomeado em ENTRADAS POR CAMINHO da tarefa.md; ausente de Fontes incorporadas, Exclusoes e Referencias nao resolvidas" }));
}

function equivalenciasLegadasDoBundle(projectRoot, contents, resolved) {
  const requested = new Set([
    ...resolved.filter((item) => item.actualPath !== item.path).map((item) => item.path),
    ...contents.flatMap(caminhosLegadosCitados),
  ]);
  const aliases = [];
  for (const historicalPath of requested) {
    const resolution = resolverAliasLegado(projectRoot, historicalPath);
    if (!resolution || resolution.actualPath === historicalPath || !fs.existsSync(resolution.file)) continue;
    aliases.push({ historicalPath, actualPath: resolution.actualPath, sha256: sha256(fs.readFileSync(resolution.file)) });
  }
  return aliases.sort((a, b) => a.historicalPath.localeCompare(b.historicalPath));
}

function entidadeLegada(projectRoot, requested) {
  const resolution = resolverAliasLegado(projectRoot, requested);
  if (!resolution || !fs.existsSync(resolution.file)) return null;
  // O rotulo nomeia o LADO (legado), nao o diretorio, e por isso continua `obsidian` para as
  // tres raizes. Trocar por `fontes-legadas` desligaria em silencio a guarda de deriva de
  // hash de `resolveSources`, que compara `origin === "obsidian"` contra `hash_legado`.
  return { origin: "obsidian", ...resolution };
}

// OP-609/OP-771 (T-203): quarta porta — arquivo NASCIDO NESTE REPOSITORIO fora de `research/`
// (`AGENTS.md`, `package.json`, `test/run.js`, `lib/legado.js`, `artigos/**`, `.rag/**`).
//
// A regra que separa "nasceu aqui" de "em migracao sem linha" e estrutural, nao uma lista de
// nomes: `propriedade.md` e ledger de migracao `fontes-legadas/ -> research/`, e toda linha
// dele tem `origem_legada` sob uma raiz legada e `destino` sob `research/` (medido na montagem
// de T-203: 635 de 635 registros). Logo um caminho so pode estar EM MIGRACAO se estiver sob
// uma raiz legada (lado de origem) ou sob `research/` (lado de destino). Fora dos dois lados,
// nao ha dual-write possivel, e a guarda que OP-609 manda preservar continua intacta: caminho
// sob `research/` sem linha e sem `id` igual a entidade continua irresolvido — e agora
// derruba o build em vez de sumir em silencio.
//
// Defesa contra o ledger mudar de forma: se alguma linha de `propriedade.md` passar a nomear
// este caminho como `destino` ou `origem_legada`, ele deixa de ser "nascido aqui" e a porta
// recusa. `.git/` e `node_modules/` ficam fora: um e o proprio mecanismo de recuperacao, o
// outro e instalado, nao nascido aqui.
//
// OP-791 (T-203, segunda volta): a regra decide sobre o ARQUIVO, nao sobre a grafia do pedido.
// A primeira volta comparava o texto cru (`requested.startsWith("research/")`), e RC-T-203
// mediu que `./research/...`, `Research/...`, `./fontes-legadas/...`, `Fontes-Legadas/...` e
// `.GIT/config` atravessavam: `validRelative` aceita componente `.`, e o sistema de arquivos
// do Windows e insensivel a caixa. Tres camadas, cada uma suficiente para os seis pedidos de
// OP-791, e as tres juntas porque cada uma cobre um buraco que as outras deixam:
//
//   1. o pedido tem de estar em forma canonica: `path.posix.normalize(pedido) === pedido`
//      (recusa `./x`, `a/./b`, barra dupla);
//   2. a primeira componente e as linhas do ledger se comparam SEM CAIXA — `Fontes-Legadas/`
//      criado com essa caixa no disco e o mesmo lado legado para quem le no Windows;
//   3. o caminho que vai ao disco e o resolvido: `realpathSync.native` do arquivo, relativo ao
//      `realpathSync.native` da raiz, tem de ser IGUAL ao pedido, byte a byte. Isso recusa caixa
//      divergente do disco (`agents.md` para `AGENTS.md`) e link/juncao que aponte para
//      `research/`, raiz legada ou `.git/`, e repete as checagens 2 sobre o caminho real.
//
// Custo declarado: um pedido nao canonico de arquivo legitimamente nascido aqui (`./AGENTS.md`)
// passa a ser recusado e derruba o build; a montagem escreve a grafia do disco.
const RAIZES_NAO_CONGELAVEIS = [".git", "node_modules"];
const minusculo = (valor) => String(valor).toLowerCase();
const RAIZES_FORA_DA_PORTA = new Set(["research", ...RAIZES_LEGADAS, ...RAIZES_NAO_CONGELAVEIS].map(minusculo));
function raizProibida(relativo) { return RAIZES_FORA_DA_PORTA.has(minusculo(relativo.split("/")[0])); }
function nascidoNoRepositorio(projectRoot, requested, ownership) {
  if (path.posix.normalize(requested) !== requested) return null;
  if (raizProibida(requested)) return null;
  const registros = Array.isArray(ownership?.records) ? ownership.records : Array.isArray(ownership) ? ownership : [];
  const noLedger = (relativo) => registros.some((record) => minusculo(stripTicks(record.destino)) === minusculo(relativo) || minusculo(stripTicks(record.origem_legada)) === minusculo(relativo));
  if (noLedger(requested)) return null;
  const file = resolveWithin(projectRoot, requested, "fonte nascida no repositorio");
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) return null;
  let real;
  try {
    real = path.relative(fs.realpathSync.native(projectRoot), fs.realpathSync.native(file)).split(path.sep).join("/");
  } catch { return null; }
  if (real !== requested || raizProibida(real) || noLedger(real)) return null;
  // OP-908 (T-243): a porta aceitava QUALQUER arquivo do repositorio fora das raizes proibidas, e
  // foi por ela que `fontes-t225/` entrou na montagem de T-225 com 50 arquivos sem cabecalho
  // (OP-881). FONTES-E-ESCRITA.md secao 8 fixa o que entra por aqui como copia de fonte externa:
  // so a raiz `fontes-tNNN/`, e cada arquivo com cabecalho (sidecar `.meta.md` cujo `alvo_sha256`
  // confere com os bytes, front matter proprio, ou bloco `research-meta` em codigo).
  //
  // A guarda NAO e "todo arquivo sem cabecalho": `AGENTS.md`, `package.json`, `test/run.js` e
  // `artigos/` nao tem cabecalho e sao a classe "nascido no repositorio" legitima (secoes 7 e 8
  // da norma; medido em T-243 pela coluna `origin=repositorio` das `prova-contexto.md`: varios
  // caminhos dessa classe, sem cabecalho, ja estao em bundles congelados). Recusar tudo quebraria
  // a remontagem deles; a norma so exige cabecalho da copia verbatim.
  const raiz = real.split("/")[0];
  if (/^fontes-/i.test(raiz)) {
    if (!RAIZ_COPIA_EXTERNA.test(raiz)) return { recusa: `raiz '${raiz}' nao e classe de copia congelada (FLUXO.md secao 10: so 'fontes-tNNN', minusculas): ${real}` };
    const falha = cabecalhoDeCopiaExterna(projectRoot, file, real);
    if (falha) return { recusa: falha };
  }
  return { origin: "repositorio", file };
}
const RAIZ_COPIA_EXTERNA = /^fontes-t\d+$/;
const SUFIXO_SIDECAR = ".meta.md";
const EXTENSOES_COM_RESEARCH_META = new Set([".js", ".py", ".c", ".cpp", ".cu", ".wgsl"]);
const CAMPOS_RESEARCH_META = ["id", "tipo_documento", "estado_documental", "autoria", "criado_em", "atualizado_em"];
// Espelha `checkCodeHeader` de validar.js (12 primeiras linhas, marcador, seis campos); nao confere
// o vocabulario de `tipo_documento`, que e do portao, nao da montagem.
function temBlocoResearchMeta(file) {
  const head = fs.readFileSync(file, "utf8").split(/\r?\n/).slice(0, 12);
  const start = head.findIndex((line) => /^\s*(?:\/\/|#)\s*research-meta\s*$/.test(line));
  if (start === -1) return false;
  const declarados = new Set();
  for (const line of head.slice(start + 1)) {
    const match = line.match(/^\s*(?:\/\/|#)\s*([a-z_]+):\s*(.+?)\s*$/);
    if (!match) break;
    declarados.add(match[1]);
  }
  return CAMPOS_RESEARCH_META.every((campo) => declarados.has(campo));
}
// Devolve null quando a copia tem cabecalho valido, ou o motivo da recusa.
function cabecalhoDeCopiaExterna(projectRoot, file, relativo) {
  const nome = path.basename(file);
  const semCabecalho = `${relativo}: copia em fontes-tNNN/ sem cabecalho — nem sidecar '${nome}${SUFIXO_SIDECAR}', nem front matter, nem bloco 'research-meta' (FLUXO.md secao 10, Copia congelada)`;
  const conferirSidecar = (sidecar, alvo) => {
    let metadata;
    try { metadata = parseMarkdownFile(sidecar).metadata; } catch (error) { return `${relativo}: sidecar ilegivel (${error.message})`; }
    if (!metadata) return `${relativo}: sidecar sem front matter`;
    if (!metadata.alvo || path.resolve(projectRoot, String(metadata.alvo)) !== path.resolve(alvo)) return `${relativo}: 'alvo' do sidecar ausente ou nao casa com o arquivo copiado`;
    if (!/^[0-9a-f]{64}$/.test(String(metadata.alvo_sha256 || ""))) return `${relativo}: sidecar sem 'alvo_sha256' (64 hex)`;
    const atual = sha256(fs.readFileSync(alvo));
    if (atual !== String(metadata.alvo_sha256)) return `${relativo}: copia mudou de bytes — sha256 ${atual} difere do 'alvo_sha256' do sidecar`;
    return null;
  };
  if (nome.endsWith(SUFIXO_SIDECAR)) {
    const alvo = file.slice(0, -SUFIXO_SIDECAR.length);
    return fs.existsSync(alvo) ? conferirSidecar(file, alvo) : `${relativo}: sidecar orfao, alvo inexistente`;
  }
  const sidecar = `${file}${SUFIXO_SIDECAR}`;
  if (fs.existsSync(sidecar)) return conferirSidecar(sidecar, file);
  if (nome.endsWith(".md")) {
    try { const metadata = parseMarkdownFile(file).metadata; if (metadata?.id && metadata.tipo_documento) return null; } catch { /* sem front matter legivel: cai na recusa */ }
  }
  if (EXTENSOES_COM_RESEARCH_META.has(path.extname(nome)) && temBlocoResearchMeta(file)) return null;
  return semCabecalho;
}

function resolveSources(spec, projectRoot, ownership) {
  const records = ownershipByEntity(ownership); const resolved = []; const unresolved = [...spec.unresolved]; const exclusions = [...spec.exclusions];
  const seen = new Set(), hashMismatches = [];
  // OP-771 (T-203): linha de `## Arquivos` e fonte que a montagem DECIDIU congelar. Se ela
  // nao resolve, o bundle sairia dizendo "congelei" sem ter congelado — o build falha nomeando
  // a linha. `Referencias nao resolvidas` do manifesto continua existindo para o que a
  // montagem declarou nao congelar, e aquilo nao derruba nada.
  //
  // Excecao preservada de proposito: outbox MUTAVEL sem `origem_estado` continua virando
  // Exclusao + referencia nao resolvida sem derrubar o build (`fatal = false`), porque a suite
  // viva fixa esse contrato (operacao.test.js, caso OP-336/OP-445/OP-448/OP-458, que falhou
  // quando T-203 tornou o caso fatal). Mudar esse contrato e decisao fora do escopo de T-203.
  const linhasIrresolvidas = [];
  const recusar = (entidade, caminho, motivo, motivoExclusao, fatal = true) => {
    unresolved.push({ referencia: entidade, motivo });
    exclusions.push({ caminho, motivo: motivoExclusao });
    if (fatal) linhasIrresolvidas.push({ entidade, caminho, motivo });
  };
  for (const item of spec.files) {
    const entity = item.entidade?.trim(), requested = validRelative(item.caminho, "arquivo de contexto");
    if (!entity || !/^[0-9a-f]{64}$/.test(item.sha256 || "") || seen.has(requested)) throw bundleError("INVALID_MANIFEST", `Linha de arquivo invalida: ${requested}`);
    seen.add(requested); const owner = records.get(entity);
    const framework = owner ? null : researchFrameworkSource(projectRoot, entity, requested);
    const outboxCandidate = owner || framework ? null : artefatoOutboxConcluida(projectRoot, requested);
    const declaredState = String(item.origem_estado || "").trim();
    if (outboxCandidate?.mutable && declaredState !== outboxCandidate.producerState) {
      recusar(entity, requested, `outbox mutavel em ${outboxCandidate.producerState}; declare origem_estado=${outboxCandidate.producerState} na linha do arquivo para congelar conscientemente`, declaredState ? `origem_estado diverge: declarado ${declaredState}, atual ${outboxCandidate.producerState}` : `origem_estado ausente; atual ${outboxCandidate.producerState}`, false);
      continue;
    }
    const outboxArtifact = outboxCandidate;
    const legada = owner || framework || outboxArtifact ? null : entidadeLegada(projectRoot, requested);
    const nascido = owner || framework || outboxArtifact || legada ? null : nascidoNoRepositorio(projectRoot, requested, ownership);
    if (nascido?.recusa) { recusar(entity, requested, nascido.recusa, "fonte sem cabecalho recusada pela porta nascido-no-repositorio (OP-908)"); continue; }
    if (!owner && !framework && !outboxArtifact && !legada && !nascido) {
      // Ausencia do manifesto NAO e mais motivo de irresolucao — ver `entidadeLegada` e
      // `nascidoNoRepositorio`. O que sobra aqui e ausencia com caminho que reivindica o lado
      // `research/` sem registro, ou caminho que nao existe.
      recusar(entity, requested, `entidade ausente do manifesto de propriedade, sem id igual sob research/, fora das raizes legadas e nao nascida no repositorio: ${requested}`, "propriedade nao resolvida");
      continue;
    }
    const origin = framework?.origin || outboxArtifact?.origin || legada?.origin || nascido?.origin || owner.origem_atual;
    const authoritative = framework || outboxArtifact || legada || nascido ? requested : authoritativePath(owner);
    if (!authoritative) { recusar(entity, requested, `origem ${origin} sem caminho autoritativo`, "caminho autoritativo ausente"); continue; }
    if (requested !== authoritative && !caminhosLegadosEquivalentes(requested, authoritative)) throw bundleError("OWNERSHIP_MISMATCH", `${entity}: solicitado ${requested}, mas ${origin} possui ${authoritative}.`);
    const alias = resolverAliasLegado(projectRoot, requested);
    const file = alias?.file || resolveWithin(projectRoot, requested, "fonte");
    const actualPath = alias?.actualPath || requested;
    if (!fs.existsSync(file)) { recusar(entity, requested, `arquivo ausente: ${requested}`, "arquivo ausente"); continue; }
    const source = textFile(file, requested);
    let divergiu = false;
    if (source.sha256 !== item.sha256) {
      hashMismatches.push({ caminho: requested, tipo: "manifesto", esperado: item.sha256, atual: source.sha256 });
      divergiu = true;
    }
    // O `hash_legado` da fase `legado` e um marco de quando o snapshot foi tomado, nao um
    // invariante vivo: a entidade ainda pertence ao repositorio antigo e muda por rotina.
    // A integridade do bundle ja esta garantida pela comparacao com `item.sha256` acima.
    if (origin === "obsidian" && owner?.hash_legado && owner.fase !== "legado" && owner.hash_legado !== source.sha256) {
      hashMismatches.push({ caminho: requested, tipo: "marco-legado", esperado: owner.hash_legado, atual: source.sha256 });
      divergiu = true;
    }
    if (divergiu) continue;
    const provenance = gitProvenance(projectRoot, actualPath);
    resolved.push({ entity, path: requested, actualPath, origin, purpose: item.finalidade || "contexto", producerState: outboxArtifact?.producerState || null, ultimoCommit: provenance.commit, dataUltimoCommit: provenance.data, ...source });
  }
  if (linhasIrresolvidas.length) {
    const error = bundleError("CONTEXT_UNRESOLVED", [
      `${linhasIrresolvidas.length} linha(s) de Arquivos nao resolvida(s); o bundle nao foi publicado:`,
      ...linhasIrresolvidas.map((item) => `- ${item.caminho} [${item.entidade}] ${item.motivo}`),
      "Corrija a linha, ou mova o caminho para Exclusoes com motivo escrito: fonte declarada em Arquivos tem de ser congelada.",
    ].join("\n"));
    error.unresolved = linhasIrresolvidas;
    throw error;
  }
  if (hashMismatches.length) {
    const error = bundleError("HASH_MISMATCH", [
      `${hashMismatches.length} divergencia(s) de hash nas fontes:`,
      ...hashMismatches.map((item) => `- ${item.caminho} [${item.tipo}] esperado=${item.esperado} atual=${item.atual}`),
      "Revise o conjunto e, se a deriva for legitima, rode montar-contexto.js refresh --manifest <manifesto> --project-root <raiz>; o comando preserva instrucoes, exclusoes e linhas manuais.",
    ].join("\n"));
    error.mismatches = hashMismatches;
    throw error;
  }
  return { resolved, unresolved, exclusions };
}

function escapeRegex(value) { return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

function refreshManifest(options) {
  const manifestPath = path.resolve(options.manifestPath || "");
  const projectRoot = path.resolve(options.projectRoot || path.join(__dirname, "..", ".."));
  if (!options.manifestPath || !fs.existsSync(manifestPath)) throw bundleError("INVALID_PATH", "Manifesto ausente para refresh.");
  const spec = parseAssemblyManifest(manifestPath);
  let content = fs.readFileSync(manifestPath, "utf8");
  const changes = [];
  for (const item of spec.files) {
    const requested = validRelative(item.caminho, "arquivo de contexto");
    const source = textFile(resolveWithin(projectRoot, requested, "fonte para refresh"), requested);
    if (source.sha256 === item.sha256) continue;
    const row = new RegExp(`^(\\|\\s*[^|]+\\|\\s*${escapeRegex(requested)}\\s*\\|\\s*)${item.sha256}(\\s*\\|.*\\|\\s*)$`, "m");
    if (!row.test(content)) throw bundleError("INVALID_MANIFEST", `Linha de ${requested} nao pode ser atualizada sem reformatar o manifesto.`);
    content = content.replace(row, `$1${source.sha256}$2`);
    changes.push({ caminho: requested, anterior: item.sha256, atual: source.sha256 });
  }
  if (changes.length) fs.writeFileSync(manifestPath, content, { encoding: "utf8", mode: 0o600 });
  return { manifest: manifestPath, changes };
}

function linkedPaths(text) {
  const links = [];
  for (const match of text.matchAll(/\[\[([^\]|#]+)(?:#[^\]|]+)?(?:\|[^\]]+)?\]\]/g)) {
    const target = stripTicks(match[1]);
    // `legacy` entrou aqui em 2026-08-21: o rename de 425706c passou por `RAIZES_LEGADAS`
    // (linha acima) e NAO por este extrator, entao link para `legacy/...` dentro de uma fonte
    // nao era seguido e a referencia sumia do bundle em silencio. Os tres prefixos valem:
    // `obsidian/` continua porque documento congelado ainda o cita (`AGENTS.md` §2.4).
    if (/^(?:research|obsidian|legacy)\//.test(target)) links.push(path.extname(target) ? target : `${target}.md`);
  }
  return links;
}

// Dependencia relativa de codigo e parte do artefato executavel. Congelar `labs.js` sem
// `./historico`, `./metadata` e `./tarefas` preserva texto, nao uma ferramenta carregavel
// (OP-394). Apenas requires estaticos e relativos entram: builtins/pacotes continuam sendo
// ambiente, e require dinamico fica visivel como limitacao em vez de ser adivinhado.
function requireRelativos(projectRoot, sourcePath, text) {
  const project = path.resolve(projectRoot), base = path.dirname(path.resolve(project, sourcePath));
  const encontrados = [], resolver = (especificador, extensoes, indice) => {
    const raw = path.resolve(base, especificador);
    const candidatos = [raw, ...extensoes.map((ext) => `${raw}${ext}`), path.join(raw, indice)];
    const absoluto = candidatos.find((candidate) => fs.existsSync(candidate) && fs.lstatSync(candidate).isFile());
    if (!absoluto) return;
    const relativo = path.relative(project, absoluto).split(path.sep).join("/");
    if (!relativo || relativo.startsWith("../") || path.isAbsolute(relativo)) return;
    encontrados.push(relativo);
  };
  if (/\.[cm]?js$/i.test(sourcePath)) {
    for (const match of text.matchAll(/\brequire\s*\(\s*["'](\.[^"']*)["']\s*\)/g)) resolver(match[1], [".js", ".cjs", ".mjs"], "index.js");
    for (const match of text.matchAll(/\b(?:import|export)\s+(?:[\s\S]*?\s+from\s+)?["'](\.[^"']*)["']/g)) resolver(match[1], [".js", ".cjs", ".mjs"], "index.js");
  } else if (/\.py$/i.test(sourcePath)) {
    const moduloLocal = (nome) => {
      const pontos = nome.match(/^\.+/)?.[0].length || 0;
      const limpo = nome.slice(pontos).replace(/\./g, "/");
      const raiz = pontos ? path.resolve(base, ...Array(Math.max(0, pontos - 1)).fill("..")) : base;
      resolver(path.relative(base, path.join(raiz, limpo || "__init__")), [".py"], "__init__.py");
    };
    for (const match of text.matchAll(/^\s*from\s+([.A-Za-z_]\w*(?:\.\w+)*)\s+import\s+/gm)) moduloLocal(match[1]);
    for (const match of text.matchAll(/^\s*import\s+([A-Za-z_]\w*(?:\.\w+)*)/gm)) moduloLocal(match[1]);
  }
  return [...new Set(encontrados)];
}

function validarFechoDependencias(spec, sources, projectRoot) {
  const declaradas = new Set(spec.files.map((item) => validRelative(item.caminho, "arquivo de contexto")));
  const excluidas = new Set(spec.exclusions.map((item) => stripTicks(item.caminho)));
  const faltantes = [];
  for (const source of sources.resolved) {
    for (const dependency of requireRelativos(projectRoot, source.path, source.text)) {
      if (!declaradas.has(dependency) && !excluidas.has(dependency)) faltantes.push({ referencia: dependency, motivo: `dependencia estatica de ${source.path} ausente de Arquivos e Exclusoes` });
    }
  }
  if (faltantes.length) {
    const error = bundleError("CONTEXT_UNRESOLVED", `O manifesto omite ${faltantes.length} dependencia(s) estatica(s) de codigo.`);
    error.unresolved = faltantes;
    throw error;
  }
}

// A allowlist da outbox significava DUAS coisas ao mesmo tempo: o que o executor pode
// escrever (`validateOutboxWrite`) e o que tem de existir para entregar
// (`validateDeliveryReady`, em `tarefas.js`). Para `resultado.md` as duas coincidem; para
// `propostas.md` nao — o papel `agente-cientifico` manda propor ali, mas quem nao tem o
// que propor nao pode ser barrado na entrega.
//
// Sem a distincao o executor tinha de escolher entre a allowlist e o papel. Em T-033 ele
// escolheu a allowlist e registrou as tres propostas DENTRO do resultado: `propor.js`
// ficou vazio, a porta PROPOSTAS_PENDENTES nunca disparou, e as propostas viraram texto
// que ninguem era obrigado a decidir. Zero das 41 outboxes do repositorio tem
// `propostas.md`, que e o canal desenhado para forcar essa decisao.
// AGENTS.md secao 2.10, entregue em TODO bundle. Ela nao mora nos sete documentos de papel
// por dois motivos medidos em 2026-08-15:
//
// 1. `DESPERTAR.md` secao 3 manda o agente do fluxo NAO ler `AGENTS.md` — o papel e
//    autossuficiente por construcao, entao regra que more so la nao alcanca quem executa;
// 2. copiar o texto nos sete papeis criaria sete copias que divergem na primeira edicao,
//    que e a mesma classe que custou `historico.js` x `validar.js` e `lerAllowlist`.
//
// Fica em `mountContext` e nao em `planContext` porque manifesto escrito A MAO tambem vira
// bundle: ali a secao `## Instrucoes` e copiada verbatim, e a regra nao entraria. Este e o
// unico ponto por onde `instrucoes.md` e escrita.
const REGRA_AFIRMACAO = "Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.";
const REGRA_CRITERIO_MORTE = "Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.";
const REGRA_TRANSFERENCIA = "Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.";

const MARCA_OPCIONAL = " (opcional)";

// Saidas que o PAPEL autoriza alem do resultado, lidas do proprio documento do papel e
// nao de uma tabela aqui. O papel e a unica norma do agente; uma lista paralela no codigo
// divergiria dele na primeira edicao — que e exatamente o defeito que `validateNormVsCode`
// existe para pegar em outras cinco enumeracoes.
function saidasDoPapel(projectRoot, rolePath) {
  const abs = path.join(projectRoot, rolePath);
  if (!fs.existsSync(abs)) return [];
  const achadas = new Set();
  for (const m of fs.readFileSync(abs, "utf8").matchAll(/`outbox\/([^`\r\n]+)`/g)) {
    try { achadas.add(validOutboxPolicy(m[1], "saida declarada pelo papel")); } catch { /* mencao em prosa, nao politica */ }
  }
  achadas.delete("resultado.md");
  return [...achadas].sort();
}

// OP-1010 (T-305, RC-T-301 A7). O padrao `["resultado.md"]` ignorava o que o CONTRATO da tarefa manda
// entregar: T-299 e T-301 pediam `prova.md` e `evidencia.md` e o MANIFESTO.md da outbox so listava
// `resultado.md` e as saidas do papel, entao o executor ou entregava fora da allowlist ou nao entregava.
//
// A allowlist continua FECHADA; o que muda e de onde vem o vocabulario. Duas fontes, so no contrato
// (`## Objetivo` e `## Instrucoes` de `tarefa.md`, que `taskContractDigest` ja autentica e que o executor nao escreve):
//   (a) token entre crases `outbox/<caminho>`, que passa por `validOutboxPolicy` (sem `..`, sem absoluto,
//       sem `**`, sem curinga fora de `dir/*.ext`) e tem de terminar em nome com extensao — `outbox/codigo`
//       (um DIRETORIO) nao vira arquivo chamado `codigo`;
//   (b) os nomes bare `prova.md` e `evidencia.md` — lista fechada de entregaveis de tarefa de claim —, so como
//       palavra inteira e nunca depois de `/`, `.` ou `-` (`research/evidencias/_templates/prova.md`,
//       `evidencia.schema.md` e `minha-prova.md` nao contam).
// Tudo entra como OPCIONAL: pode ser escrito e nao e cobrado na entrega, igual a `propostas.md`; o que o
// contrato quer obrigatorio o montador declara em `--outbox`. `MANIFESTO.md` e reservado e nunca entra.
const ENTREGAVEIS_NOMEADOS_EM_PROSA = ["prova.md", "evidencia.md"];
function saidasDoContrato(corpoDaTarefa) {
  const corpo = String(corpoDaTarefa || "");
  const texto = ["Objetivo", "Instrucoes", "Instruções"].map((titulo) => section(corpo, titulo)).join("\n");
  const achadas = new Set();
  for (const m of texto.matchAll(/`outbox\/([^`\r\n]+)`/g)) {
    let politica;
    try { politica = validOutboxPolicy(m[1], "saida nomeada pelo contrato"); } catch { continue; /* mencao em prosa, nao politica */ }
    // Sem espaco, virgula, parenteses ou dois-pontos: a lista viaja em `outbox_opcional: [a, b]`, a marca
    // ` (opcional)` e texto, e `C:/x` e absoluto no Windows e relativo no POSIX (o mesmo contrato nao pode valer diferente).
    if (politica === "MANIFESTO.md" || /[\s,():]/.test(politica) || !/\.[A-Za-z0-9]+$/.test(politica)) continue;
    achadas.add(politica);
  }
  for (const nome of ENTREGAVEIS_NOMEADOS_EM_PROSA) {
    if (new RegExp(`(?<![\\w./-])${nome.replace(".", "\\.")}(?![\\w-]|\\.\\w)`).test(texto)) achadas.add(nome);
  }
  return [...achadas].sort();
}

// Ferramenta nomeada pelo proprio papel faz parte do mundo necessario para cumpri-lo. A
// lista nasce do documento normativo, nao de uma tabela paralela por papel; o fechamento de
// `require()` abaixo traz as dependencias. OP-213 mediu o diretor obrigado a produzir
// propostas sem receber `propor.js`, que define o formato autorizado.
function ferramentasDoPapel(projectRoot, rolePath) {
  const abs = path.join(projectRoot, rolePath);
  if (!fs.existsSync(abs)) return [];
  return [...new Set([...fs.readFileSync(abs, "utf8").matchAll(/`(research\/ferramentas\/[a-z0-9-]+\.js)`/g)].map((m) => m[1]))].sort();
}

// `preparar-linhagem.js` grava, por documento preparado em `linhagens/<pfx>/<ID>.md`, um
// SEGUNDO arquivo — o `.log.md` que `historico-de-arquivo.md` exige — por `fs` direto,
// sem consultar `validateOutboxWrite`. A allowlist enumerava so o primeiro; `validate-outbox`
// negava o segundo, e nada barrava a escrita real porque ela nunca passa por esta funcao
// (OP-070, medido em T-035: `validate-outbox` aceitava `GEA-01-...md` e negava
// `GEA-01-....log.md` do mesmo documento). Derivado aqui, e nao exigido de quem monta: e
// efeito colateral automatico da ferramenta, nao escolha humana — por isso opcional
// (`outbox_opcional`), e nao obrigatoria, exatamente como `outbox_opcional` foi desenhada em
// OP-036 para o que "pode existir" sem barrar a entrega de quem nao o produziu.
function companheirosDeLog(outbox) {
  return outbox
    .filter((item) => /^linhagens\/[^/]+\/[^/]+\.md$/.test(item))
    .map((item) => `${item.slice(0, -3)}.log.md`);
}

// Parser unico da allowlist gravada em `outbox/MANIFESTO.md`. Exportado porque `tarefas.js`
// le a mesma lista com a pergunta oposta — nao "pode escrever?" e sim "tem de existir?" —,
// e dois parsers da mesma linha divergem.
function lerAllowlist(body) {
  return body.split(/\r?\n/).map((line) => line.match(/^- (.+)$/)?.[1]).filter(Boolean)
    .map((item) => (item.endsWith(MARCA_OPCIONAL)
      ? { nome: item.slice(0, -MARCA_OPCIONAL.length).trim(), obrigatoria: false }
      : { nome: item.trim(), obrigatoria: true }));
}

const marcar = (obrigatorias, opcionais) => [
  ...obrigatorias.map((n) => `- ${n}`),
  ...opcionais.map((n) => `- ${n}${MARCA_OPCIONAL}`),
].join("\n");

function renderAssemblyManifest({ taskId, role, taskHash, taskContractHash, outbox, outboxOpcional = [], files, exclusions, unresolved, instructions, cruzamento = [] }) {
  return [
    "---",
    `id: montagem:${taskId}:${crypto.randomUUID()}`,
    "tipo_documento: operacao.manifesto_contexto",
    "estado_documental: em_revisao",
    // Datas passaram a ser obrigatorias no schema depois que este gerador foi escrito, e
    // ele seguiu emitindo manifesto sem elas — o validador so pegou quando um bundle real
    // foi montado. Artefato gerado tambem obedece ao schema.
    `criado_em: ${dataLocal()}`,
    `atualizado_em: ${dataLocal()}`,
    "autoria: Guilherme Farias Lima",
    `gerado_por: ${role}`,
    `tarefa_id: ${taskId}`,
    `papel: ${role}`,
    `tarefa_sha256: ${taskHash}`,
    `tarefa_contrato_sha256: ${taskContractHash}`,
    `outbox: [${outbox.join(", ")}]`,
    // Chave separada, e nao um sufixo dentro de `outbox`: cada item de `outbox` passa por
    // `validRelative`, que recusa espaco e parenteses. A marca vive so no MANIFESTO.md.
    `outbox_opcional: [${outboxOpcional.join(", ")}]`,
    "---", "", `# Plano automático de contexto — ${taskId}`, "",
    "## Instrucoes", "", instructions, "",
    "## Arquivos", "", tableMd(["entidade", "caminho", "sha256", "finalidade", "origem_estado"], files), "",
    "## Exclusoes", "", tableMd(["caminho", "motivo"], exclusions), "",
    "## Referencias nao resolvidas", "", tableMd(["referencia", "motivo"], unresolved), "",
    // Listado, NAO incluido: quem monta decide o que entra. Incluir automaticamente custaria
    // um terco do teto de bundle; listar custa bytes desprezveis. Omitir custou OP-027.
    ...(cruzamento.length ? [
      "## Registro que ja mediu estas entidades", "",
      "> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao",
      "> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).",
      "",
      tableMd(["caminho", "entidades", "via", "titulo"], cruzamento), "",
    ] : []),
  ].join("\n");
}


// Cruzamento do registro consigo mesmo. Quando a tarefa nomeia uma entidade, quem monta precisa
// saber que documentos JA a mediram — senao o executor remede pior, e foi o que aconteceu em
// T-032: o bundle omitiu `research/entregas/T-009-c-020.md`, cujo titulo e "o artefato de C-020
// existe, e o claim nao o cita", e o executor concluiu que o artefato nao existia (OP-027).
//
// FORMA HIBRIDA, e ela vem de duas medicoes que se corrigem:
//
//   por campo `alvo_entidade`   preciso, mas existe em 6 documentos no repositorio inteiro —
//                               e T-009-c-020.md NAO tem o campo. A regra que OP-027 propos
//                               teria perdido exatamente a entrega cuja omissao custou a rodada;
//   por co-mencao livre         pega tudo, e custa caro: 139 KB so para C-020, ~300-400 KB para
//                               as tres entidades de T-032, contra teto de bundle de 1 MB que ja
//                               matou T-001 (OP-016, 1.051.945 B).
//
// O hibrido cobra o preco do primeiro e alcanca o que importa do segundo: campo `alvo_entidade`
// MAIS mencao no titulo H1 de avaliacao ou entrega. Titulo e onde o documento diz de que trata;
// mencao no corpo e ruido.
//
// E o resultado vai para o MANIFESTO como referencia, nunca para dentro do bundle: listar custa
// bytes desprezveis, incluir custaria um terco do teto.
const TIPOS_CRUZAVEIS = /^(avaliacao|investigacao)\./;

function cruzarRegistro(projectRoot, entidades) {
  if (!entidades || !entidades.length) return [];
  const alvos = new Set(entidades.map((e) => String(e).trim()).filter(Boolean));
  const achados = [];
  const raizes = ["research/revisoes", "research/entregas", "research/evidencias/externas", "research/oportunidades"];

  for (const raiz of raizes) {
    const dir = path.join(projectRoot, raiz);
    if (!fs.existsSync(dir)) continue;
    for (const nome of fs.readdirSync(dir)) {
      if (!nome.endsWith(".md") || nome.endsWith(".log.md")) continue;
      const arquivo = path.join(dir, nome);
      let parsed;
      try { parsed = parseMarkdownFile(arquivo); } catch { continue; }
      const meta = parsed.metadata || {};
      const rel = `${raiz}/${nome}`;

      // (a) campo declarado — preciso e barato.
      const porCampo = [...alvos].filter((e) => String(meta.alvo_entidade || "").includes(e));

      // (b) titulo H1 — pega quem nunca teve o campo. O titulo e onde o documento declara de
      // que trata; buscar no corpo inteiro devolveria a projecao, a fila e a retrospectiva.
      const h1 = (parsed.body.match(/^# (.+)$/m) || [])[1] || "";
      const porTitulo = [...alvos].filter((e) => new RegExp(`\\b${e}\\b`).test(h1));

      // (c) nome do arquivo. Medido: `T-011-c-097.md` — uma das seis omissoes que a OP-027
      // nomeia — nao tem o campo E o H1 nao cita a entidade (*"a barreira espectral e
      // resultado proprio"*). Os dois primeiros sinais a perdiam, e ela e entrega de parecer
      // sobre C-097. Quem batiza `T-011-c-097.md` esta declarando o alvo no nome, e o nome
      // e tao deliberado quanto o campo — so nao e legivel por schema.
      const base = nome.slice(0, -3).toLowerCase();
      const porNome = [...alvos].filter((e) => new RegExp(`(^|[^a-z0-9])${e.toLowerCase()}([^a-z0-9]|$)`).test(base));

      const casadas = [...new Set([...porCampo, ...porTitulo, ...porNome])];
      if (!casadas.length) continue;
      if (!TIPOS_CRUZAVEIS.test(String(meta.tipo_documento || "")) && !porCampo.length) continue;
      achados.push({
        caminho: rel,
        entidades: casadas.join(", "),
        via: porCampo.length ? "alvo_entidade" : (porTitulo.length ? "titulo" : "nome do arquivo"),
        titulo: h1.slice(0, 90),
      });
    }
  }
  return achados.sort((a, b) => a.caminho.localeCompare(b.caminho));
}

// OP-483: a entidade pedida pelo chamador nao e todo o escopo que o plano acaba
// congelando. Wikilinks e dependencias podem trazer artefatos de tarefas terminais depois
// que a fila comeca a andar. O caminho da outbox carrega a identidade da produtora mesmo
// quando o artefato nao tem front matter; inclui-la no cruzamento faz o parecer sobrevivente
// aparecer como AVISO na prova, preservando a decisao de OP-196 de nao promove-lo a fonte.
function entidadesDoCruzamento(entidades, files) {
  const escopo = new Set((entidades || []).map((item) => String(item).trim()).filter(Boolean));
  for (const item of files || []) {
    const match = String(item.caminho || item.path || "").match(/^research\/tarefas\/(T-\d{3})\/outbox\//);
    if (match) escopo.add(match[1]);
  }
  return [...escopo];
}

// O plano sabia quanto ia gastar e nao dizia. `mountContext` so descobre o estouro DEPOIS,
// com `CONTEXT_TOO_LARGE`, quando o manifesto ja esta no disco e quem monta ja escolheu as
// fontes — e quando nao estoura, ninguem ve o quanto faltou. Medido em `T-116`: o bundle
// fechou com 999.249 de 1.000.000 B, **751 B de folga**, e nada na saida de `plan` dizia isso.
//
// A repartição sai por `finalidade`, e o rateio NAO e opinativo: as quatro linhas de
// `sobrecusto_fixo` sao exatamente as quatro parcelas que `mountContext` soma fora de
// `sources` (`task` + papel congelado + manifesto + instrucoes), e `por_finalidade` cobre o
// resto. Soma das duas == `total_bytes`, e a igualdade e o que torna o numero auditavel.
//
// `nao_escolhido_bytes` e a resposta da pergunta que originou isto: o que o executor recebeu
// sem ter pedido. A definicao e por SUBTRACAO — tudo menos `fonte cientifica autoritativa` e
// menos a propria `tarefa` — e nao por lista de finalidades normativas, porque a lista
// vazaria. Medido no plano de `T-116`: `perfil normativo e papel` da 66.629 B, mas os
// Wikilinks transitivos da norma arrastam outros 296.114 B, dos quais 199.411 B saem de um
// unico `agente-cientifico.md`. Somar so a finalidade normativa mais o sobrecusto fixo
// reportaria 9,5% do teto quando a medida por subtracao da 39,1% do MESMO teto — a mesma
// cegueira que este campo existe para acabar. (Sao 89,9% do bundle, outro denominador.)
//
// A repartição fica em `por_finalidade` de qualquer jeito, entao quem discordar do corte
// refaz a conta com os numeros na mao — o que nao pode acontecer e o agregado nao existir.
function orcamentoDoPlano({ limite, taskBytes, rolePath, rendered, instructions, files, bytesPorCaminho }) {
  const porFinalidade = {};
  for (const file of files) porFinalidade[file.finalidade] = (porFinalidade[file.finalidade] || 0) + (bytesPorCaminho.get(file.caminho) || 0);
  const sobrecusto = {
    tarefa: taskBytes,
    papel_congelado: bytesPorCaminho.get(rolePath) || 0,
    manifesto_de_montagem: Buffer.byteLength(rendered),
    instrucoes: Buffer.byteLength(instructions),
  };
  const fontes = Object.values(porFinalidade).reduce((sum, value) => sum + value, 0);
  const fixo = Object.values(sobrecusto).reduce((sum, value) => sum + value, 0);
  const total = fontes + fixo;
  const naoEscolhido = total - (porFinalidade["fonte cientifica autoritativa"] || 0) - taskBytes;
  const pct = (valor) => Number(((100 * valor) / limite).toFixed(1));
  return {
    limite_bytes: limite,
    total_bytes: total,
    folga_bytes: limite - total,
    usado_pct: pct(total),
    nao_escolhido_bytes: naoEscolhido,
    nao_escolhido_pct: pct(naoEscolhido),
    por_finalidade: porFinalidade,
    sobrecusto_fixo: sobrecusto,
  };
}

function planContext(options) {
  const taskDir = path.resolve(options.taskDir || "");
  const projectRoot = path.resolve(options.projectRoot || path.join(__dirname, "..", ".."));
  const ownershipPath = path.resolve(options.ownershipPath || path.join(projectRoot, "research", "migracao", "propriedade.md"));
  const output = path.resolve(options.output || path.join(taskDir, "manifesto-montagem.md"));
  if (!options.taskDir || output !== path.join(taskDir, "manifesto-montagem.md")) throw bundleError("INVALID_PATH", "O plano deve ser <tarefa>/manifesto-montagem.md.");
  const taskPath = path.join(taskDir, "tarefa.md"), task = textFile(taskPath, "tarefa.md"), taskParsed = parseMarkdownFile(taskPath);
  const taskId = String(taskParsed.metadata?.tarefa_id || ""), role = String(options.role || taskParsed.metadata?.papel || "");
  if (!taskId || !role) throw bundleError("INVALID_TASK", "tarefa_id e papel sao obrigatorios.");
  const ownership = validateOwnership(parseOwnershipFile(ownershipPath), projectRoot), records = ownershipByEntity(ownership);
  const byPath = new Map(ownership.records.map((record) => [authoritativePath(record), record]));
  const requestedEntities = [...new Set([...(options.includeCore === false ? [] : CORE_ENTITIES), ...(options.entities || [])])];
  const queue = [];
  const unresolved = [], exclusions = [], files = [], seen = new Set();
  // Paralelo a `files` porque a tabela do manifesto nao carrega bytes e `parseAssemblyManifest`
  // le colunas por posicao: acrescentar uma quebraria o round-trip. O tamanho ja foi lido em
  // `textFile`; guardar aqui custa um Map e evita reler o disco para fechar o orcamento.
  const bytesPorCaminho = new Map();
  for (const entity of requestedEntities) {
    const record = records.get(entity);
    // Ausencia do manifesto e RESOLUCAO, nao falha: a entidade permanece legada, e para claim
    // legado o portador autoritativo — o `brain/REGISTRY.md` da raiz legada — ja entra no bundle como
    // entidade-nucleo. Pedir `--entities C-020` nao acrescenta arquivo nenhum; o enunciado ja
    // esta congelado ali. Antes disto, a ausencia bloqueava a montagem inteira e nenhuma tarefa
    // que tocasse claim fora do manifesto podia ser montada — medido em T-032, decidido em
    // OP-025 a favor do §0.1 do papel `agente-cientifico`.
    //
    // Fica registrado em `exclusions`, e nao em silencio: o executor precisa saber que aquela
    // entidade veio pelo nucleo e nao por arquivo proprio, senao le a ausencia de linha na
    // tabela de arquivos como esquecimento da montagem.
    if (!record) {
      if (options.includeCore === false) {
        unresolved.push({ referencia: entity, motivo: "entidade ausente do manifesto e nucleo legado excluido da montagem" });
        continue;
      }
      exclusions.push({ caminho: entity, motivo: "entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via o REGISTRY da raiz legada (entidade-nucleo)" });
      continue;
    }
    const sourcePath = authoritativePath(record);
    if (!sourcePath) { unresolved.push({ referencia: entity, motivo: "entidade sem caminho autoritativo" }); continue; }
    queue.push({ entity, path: sourcePath, purpose: "fonte cientifica autoritativa" });
  }
  const liveRole = resolverPapel(role);
  const rolePath = `research/governanca/papeis/${liveRole}.md`;
  for (const sourcePath of [...NORMATIVE_PATHS, rolePath, ...ferramentasDoPapel(projectRoot, rolePath)]) {
    const absolute = resolveWithin(projectRoot, sourcePath, "norma");
    if (!fs.existsSync(absolute)) { exclusions.push({ caminho: sourcePath, motivo: "norma ou papel ausente" }); continue; }
    const metadata = parseMarkdownFile(absolute).metadata;
    if (!metadata?.id) { exclusions.push({ caminho: sourcePath, motivo: "norma sem ID" }); continue; }
    queue.push({ entity: String(metadata.id), path: sourcePath, purpose: "perfil normativo e papel" });
  }
  while (queue.length) {
    const item = queue.shift();
    if (seen.has(item.path)) continue;
    seen.add(item.path);
    const absolute = resolveWithin(projectRoot, item.path, "fonte de contexto");
    if (!fs.existsSync(absolute)) { exclusions.push({ caminho: item.path, motivo: "arquivo ausente" }); continue; }
    const source = textFile(absolute, item.path);
    files.push({ entidade: item.entity, caminho: item.path, sha256: source.sha256, finalidade: item.purpose, origem_estado: item.originState || "" });
    bytesPorCaminho.set(item.path, source.bytes);
    for (const dependency of requireRelativos(projectRoot, item.path, source.text)) {
      if (seen.has(dependency)) continue;
      const dependencyAbsolute = resolveWithin(projectRoot, dependency, "dependencia de codigo");
      const metadata = parseMarkdownFile(dependencyAbsolute).metadata;
      const artifact = artefatoOutboxConcluida(projectRoot, dependency);
      if (!metadata?.id && !partesLegadas(dependency) && !artifact) {
        unresolved.push({ referencia: dependency, motivo: `require relativo de ${item.path} sem research-meta` });
        continue;
      }
      queue.push({ entity: String(metadata?.id || `artefato:${dependency}`), path: dependency, purpose: `dependencia estatica de ${item.path}`, originState: artifact?.mutable ? artifact.producerState : "" });
    }
    for (const linked of linkedPaths(source.text)) {
      if (seen.has(linked)) continue;
      const linkedAbsolute = resolveWithin(projectRoot, linked, "Wikilink");
      if (!fs.existsSync(linkedAbsolute)) { unresolved.push({ referencia: linked, motivo: "Wikilink sem arquivo" }); continue; }
      const record = byPath.get(linked);
      const artifact = artefatoOutboxConcluida(projectRoot, linked);
      if (artifact) {
        const metadata = parseMarkdownFile(linkedAbsolute).metadata;
        queue.push({ entity: String(metadata?.id || `artefato:${linked}`), path: linked, purpose: `Wikilink de ${item.path}`, originState: artifact.mutable ? artifact.producerState : "" });
      } else if (record) queue.push({ entity: record.entidade, path: linked, purpose: `Wikilink de ${item.path}` });
      else {
        const metadata = linked.startsWith("research/") ? parseMarkdownFile(linkedAbsolute).metadata : null;
        if (metadata?.id) queue.push({ entity: String(metadata.id), path: linked, purpose: `Wikilink normativo de ${item.path}` });
        else unresolved.push({ referencia: linked, motivo: "Wikilink sem propriedade registrada" });
      }
    }
  }
  // So agora `files` contem tambem artefatos descobertos por Wikilink/require. Cruzar antes
  // deste ponto era exatamente a janela em que um resultado terminal entrava sem o parecer
  // aberto contra a tarefa produtora sequer ser nomeado ao executor (OP-483).
  const cruzamento = cruzarRegistro(projectRoot, entidadesDoCruzamento(options.entities || [], files));
  const taskInstructions = section(taskParsed.body, "Instrucoes") || section(taskParsed.body, "Instruções");
  const instructions = [taskInstructions, "Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria."].filter(Boolean).join("\n\n");
  const outbox = (options.outbox || ["resultado.md"]).map((item, index) => validRelative(item, `outbox[${index}]`));
  const outboxOpcional = [...new Set([...saidasDoPapel(projectRoot, rolePath), ...saidasDoContrato(taskParsed.body), ...companheirosDeLog(outbox)])]
    .filter((nome) => !outbox.includes(nome));
  if (unresolved.length && options.allowUnresolved !== true) {
    const error = bundleError("CONTEXT_UNRESOLVED", `O contexto automatico possui ${unresolved.length} referencia(s) nao resolvida(s).`);
    error.unresolved = unresolved;
    throw error;
  }
  const rendered = renderAssemblyManifest({ taskId, role, taskHash: task.sha256, taskContractHash: taskContractDigest(task.content), outbox, outboxOpcional, files, exclusions, unresolved, instructions, cruzamento });
  fs.writeFileSync(output, rendered, { encoding: "utf8", flag: options.overwrite ? "w" : "wx", mode: 0o600 });
  return { output, taskId, role, files: files.length, orcamento: orcamentoDoPlano({ limite: Number(options.maxBytes ?? DEFAULT_MAX_BYTES), taskBytes: task.bytes, rolePath, rendered, instructions, files, bytesPorCaminho }), exclusions, unresolvedReferences: unresolved };
}

function tableMd(headers, rows) {
  const escape = (value) => String(value ?? "").replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
  return [`| ${headers.join(" | ")} |`, `|${headers.map(() => "---").join("|")}|`, ...rows.map((row) => `| ${headers.map((header) => escape(row[header])).join(" | ")} |`)].join("\n");
}

function mountContext(options) {
  const taskDir = path.resolve(options.taskDir || ""), projectRoot = path.resolve(options.projectRoot || path.join(__dirname, "..", ".."));
  const manifestPath = path.resolve(options.manifestPath || ""), ownershipPath = path.resolve(options.ownershipPath || path.join(projectRoot, "research", "migracao", "propriedade.md"));
  const output = path.resolve(options.output || path.join(taskDir, "bundle")); const maxBytes = Number(options.maxBytes ?? DEFAULT_MAX_BYTES);
  if (!options.taskDir || !options.manifestPath || !Number.isInteger(maxBytes) || maxBytes <= 0) throw bundleError("INVALID_ARGUMENT", "taskDir, manifestPath e maxBytes valido sao obrigatorios.");
  if (output !== path.join(taskDir, "bundle")) throw bundleError("INVALID_PATH", "Bundle deve ser publicado em <tarefa>/bundle.");
  const task = textFile(path.join(taskDir, "tarefa.md"), "tarefa.md"), taskMeta = parseMarkdownFile(path.join(taskDir, "tarefa.md")).metadata;
  const spec = parseAssemblyManifest(manifestPath);
  if (taskMeta.tarefa_id !== spec.meta.tarefa_id || taskMeta.papel !== spec.meta.papel) throw bundleError("HASH_MISMATCH", "Tarefa/papel divergem do manifesto.");
  const liveContractHash = taskContractDigest(task.content);
  if (spec.meta.tarefa_contrato_sha256) {
    if (spec.meta.tarefa_contrato_sha256 !== liveContractHash) throw bundleError("HASH_MISMATCH", "Contrato da tarefa diverge do manifesto.");
  } else if (task.sha256 !== spec.meta.tarefa_sha256) {
    // Manifestos anteriores ao pin de contrato guardam apenas o hash da fotografia. Se a
    // máquina mudou estado_operacional/atualizado_em depois do plano, a fotografia congelada
    // no bundle prova qual arquivo gerou aquele hash e permite comparar o contrato, sem
    // afrouxar objetivo, instruções, papel ou critério de morte (OP-486, portão 1).
    const snapshotPath = path.join(taskDir, "bundle", "tarefa.md");
    if (!fs.existsSync(snapshotPath)) throw bundleError("HASH_MISMATCH", "Tarefa/hash divergem do manifesto e a fotografia antiga do bundle nao existe.");
    const snapshot = textFile(snapshotPath, "fotografia da tarefa no bundle");
    if (snapshot.sha256 !== spec.meta.tarefa_sha256 || taskContractDigest(snapshot.content) !== liveContractHash) {
      throw bundleError("HASH_MISMATCH", "Tarefa/hash divergem do manifesto e o contrato da fotografia antiga nao coincide com a tarefa viva.");
    }
  }
  const ownership = validateOwnership(parseOwnershipFile(ownershipPath), projectRoot);
  const sources = resolveSources(spec, projectRoot, ownership);
  validarFechoDependencias(spec, sources, projectRoot);
  const manifestSource = textFile(manifestPath, "manifesto de montagem"), ownershipSource = textFile(ownershipPath, "manifesto de propriedade");
  const liveRole = resolverPapel(spec.meta.papel), rolePath = `research/governanca/papeis/${liveRole}.md`;
  const roleSource = textFile(resolveWithin(projectRoot, rolePath, "papel integral"), rolePath);
  // `ownershipSource` sai da soma de `totalBytes` porque ele e lido para VALIDAR, nao para
  // entregar: nenhuma linha copia `ownershipSource` para o bundle — so `sources.resolved` vai
  // para `arquivos/`. O que ele produz e o `sha256` do hash-pin em `prova-contexto.md`.
  //
  // ATENCAO, e a justificativa original errava exatamente aqui: isso NAO quer dizer que
  // `propriedade.md` fique fora do bundle. Ele pode ser — e frequentemente e — FONTE
  // SELECIONADA pelo plano, e ai entra por `sources` como qualquer outra. Medido no bundle real
  // de T-042 em 2026-08-16: `research.migracao.propriedade.v1` esta na tabela de Arquivos do
  // manifesto de montagem, o arquivo esta em `bundle/arquivos/research/migracao/propriedade.md`,
  // e ocupa 181.935 dos 387.742 bytes de `arquivos/` — 47% de tudo que o bundle entrega.
  //
  // Logo o que foi removido era CONTAGEM DUPLA, e nao contagem legitima: quando `propriedade.md`
  // e fonte, ele somava uma vez por `sources` e outra por `ownershipSource`. Quando NAO e fonte,
  // ele de fato nao e entregue, e nao contar tambem esta certo. Os dois casos fecham — mas pelo
  // motivo da contagem dupla, nao pelo motivo declarado antes.
  //
  // A distincao importa para quem ler isto depois: acreditar que `propriedade.md` nunca chega ao
  // bundle levaria a concluir que o executor nunca o ve, e ele ve.
  //
  // Medido em 2026-08-15 (OP-095): `propriedade.md` estava em 181.935 B (18,2% do teto de
  // 1.000.000 B) — acima dos 168.024 B que a propria OP-095 tinha medido horas antes, prova de
  // que o arquivo cresce por rotina e nao pelo lote de nenhuma tarefa especifica.
  const totalBytes = task.bytes + roleSource.bytes + manifestSource.bytes + Buffer.byteLength(spec.instructions) + sources.resolved.reduce((sum, item) => sum + item.bytes, 0);
  if (totalBytes > maxBytes) throw bundleError("CONTEXT_TOO_LARGE", `Contexto exige ${totalBytes} bytes, acima de ${maxBytes}; nenhum conteudo foi truncado.`);
  const bundleId = `bundle:${crypto.randomUUID()}`, assembledAt = new Date().toISOString();
  const contextBody = sources.resolved.map((item) => `## ${item.path}\n\n${item.text.trimEnd()}`).join("\n\n");
  const contextMd = mdFront({ id: `${bundleId}:contexto`, tipo_documento: "operacao.manifesto_contexto", estado_documental: "final", autoria: "Guilherme Farias Lima", gerado_por: spec.meta.papel, bundle_id: bundleId }, `Contexto — ${taskMeta.tarefa_id}`, contextBody || "Nenhuma fonte resolvida foi incorporada.");
  const aliasesLegados = equivalenciasLegadasDoBundle(
    projectRoot,
    [task.text, roleSource.text, manifestSource.text, spec.instructions, ...sources.resolved.map((item) => item.text)],
    sources.resolved,
  );
  const equivalenciasLegadas = aliasesLegados.length
    ? ["## Equivalencias de caminhos legados", "", ...aliasesLegados.map((item) => `- \`${item.historicalPath}\` -> \`${item.actualPath}\` (sha256 \`${item.sha256}\`)`)].join("\n")
    : "";
  // OP-534/OP-538/OP-542: comparacao MECANICA entre `ENTRADAS POR CAMINHO` de `tarefa.md` e o
  // que a montagem de fato congelou. Nao bloqueia — decidir o que congelar continua sendo do
  // plano, nao desta comparacao — so torna nao-silenciosa a omissao que a tabela de Exclusoes
  // (que so registra exclusao POR DECISAO) deixava passar como "nada de fora".
  const naoCongeladas = entradasNaoCongeladas(task.text, sources);
  const proofBody = [
    // `ultimo_commit`/`data_ultimo_commit` (OP-153): proveniencia do FONTE congelado, nao do
    // documento base que o cita. Congelar o fonte atual so estabelece "o arquivo hoje faz X";
    // se a data aqui for POSTERIOR a data do documento base do claim, isso e sinal de alarme —
    // o numero publicado pode ter saido de uma versao anterior do arquivo, nao desta. A
    // comparacao com a data do documento base fica para quem le a prova (o montador nao
    // adivinha qual entidade e "documento base"); vazio quando o arquivo nao esta rastreado
    // pelo git (best-effort, `gitProvenance` nunca lanca).
    "## Fontes incorporadas", "", tableMd(["entidade", "path", "resolved_path", "origin", "origin_state", "manifest_sha256", "encoding", "raw_sha256", "raw_bytes", "frozen_sha256", "frozen_bytes", "ultimo_commit", "data_ultimo_commit"], sources.resolved.map((item) => ({ entidade: item.entity, path: item.path, resolved_path: item.actualPath, origin: item.origin, origin_state: item.producerState || "", manifest_sha256: item.sha256, encoding: item.encoding, raw_sha256: item.rawSha256, raw_bytes: item.rawBytes, frozen_sha256: item.frozenSha256, frozen_bytes: item.bytes, ultimo_commit: item.ultimoCommit || "", data_ultimo_commit: item.dataUltimoCommit || "" }))), "",
    "## Contabilidade do teto", "", tableMd(["componente", "bytes"], [
      { componente: "tarefa.md", bytes: task.bytes },
      { componente: "papel congelado", bytes: roleSource.bytes },
      { componente: "manifesto de montagem", bytes: manifestSource.bytes },
      { componente: "instrucoes", bytes: Buffer.byteLength(spec.instructions) },
      { componente: "fontes congeladas", bytes: sources.resolved.reduce((sum, item) => sum + item.bytes, 0) },
      { componente: "totalBytes comparado ao teto", bytes: totalBytes },
    ]), "",
    "## Exclusoes", "", tableMd(["caminho", "motivo"], sources.exclusions), "",
    "## Referencias nao resolvidas", "", tableMd(["referencia", "motivo"], sources.unresolved), "",
    ...(naoCongeladas.length ? [
      "## Entradas nomeadas na tarefa e nao congeladas", "",
      "> Comparacao mecanica contra `ENTRADAS POR CAMINHO` de `tarefa.md` (OP-534/OP-538/OP-542): presenca aqui nao e falha da montagem, e ausencia de decisao registrada — quem ler a prova de contexto decide se a omissao muda a conclusao.", "",
      tableMd(["caminho", "motivo"], naoCongeladas), "",
    ] : []),
    ...(spec.crossReferences.length ? [
      "## Registro que ja mediu estas entidades", "",
      "> Aviso de precedentes localizados pelo cruzamento do registro; presença aqui não é apoio nem veredito.", "",
      tableMd(["caminho", "entidades", "via", "titulo"], spec.crossReferences), "",
    ] : []),
    `Total comparado ao teto (\`totalBytes\`): ${totalBytes}. Limite: ${maxBytes}.`,
  ].join("\n");
  const proofMd = mdFront({ id: `${bundleId}:prova-contexto`, tipo_documento: "avaliacao.auditoria", estado_documental: "final", autoria: "Guilherme Farias Lima", gerado_por: spec.meta.papel, bundle_id: bundleId, tarefa_sha256: task.sha256, tarefa_contrato_sha256: taskContractDigest(task.content), manifesto_propriedade_sha256: ownershipSource.sha256, contexto_sha256: sha256(contextMd) }, "Prova de contexto", proofBody);
  const roleMd = mdFront({ id: `${bundleId}:papel`, tipo_documento: "governanca.papel", estado_documental: "final", autoria: "Guilherme Farias Lima", gerado_por: spec.meta.papel, bundle_id: bundleId, papel: spec.meta.papel, fonte_papel: rolePath, fonte_papel_sha256: roleSource.sha256 }, "Papel", `Papel autorizado: **${spec.meta.papel}**.\n\nFonte congelada integralmente de \`${rolePath}\`:\n\n${roleSource.text.trimEnd()}`);
  const instructionsMd = mdFront({ id: `${bundleId}:instrucoes`, tipo_documento: "operacao.briefing", estado_documental: "final", autoria: "Guilherme Farias Lima", gerado_por: spec.meta.papel, bundle_id: bundleId }, "Instrucoes", `${spec.instructions}\n\n${equivalenciasLegadas}\n\n${REGRA_AFIRMACAO}\n\n${REGRA_CRITERIO_MORTE}\n\n${REGRA_TRANSFERENCIA}`);
  const manifestMd = mdFront({ id: bundleId, tipo_documento: "operacao.manifesto_contexto", estado_documental: "final", autoria: "Guilherme Farias Lima", gerado_por: spec.meta.papel, bundle_id: bundleId, assembled_at: assembledAt, tarefa_id: taskMeta.tarefa_id, papel: spec.meta.papel, limite_bytes: maxBytes }, "Manifesto do bundle", `## Componentes\n\n- tarefa.md\n- papel.md\n- instrucoes.md\n- contexto.md\n- prova-contexto.md\n- manifesto.md\n- arquivos/\n- outbox/\n\n## Outbox permitida\n\n${marcar(spec.outbox, spec.outboxOpcional || [])}`);
  // OP-179: este manifesto mora DENTRO do bundle, mas descreve a outbox irma do bundle.
  // Sem nomear o destino, o executor de T-055 escreveu em bundle/outbox/ e a validacao leu
  // a outbox real como vazia. A copia congelada e somente leitura; a entrega fica na pasta
  // da tarefa, que e exatamente o destino retornado por validateOutboxWrite.
  const outboxManifest = mdFront(
    { id: `${bundleId}:outbox`, tipo_documento: "operacao.manifesto_contexto", estado_documental: "ativo", autoria: "Guilherme Farias Lima", gerado_por: spec.meta.papel, bundle_id: bundleId },
    "Outbox permitida",
    `> Grave cada saida em \`<pasta-da-tarefa>/outbox/<caminho-listado>\`. Esta pasta \`bundle/outbox/\` e uma copia congelada somente para leitura; escrever nela nao entrega o artefato.\n\n${marcar(spec.outbox, spec.outboxOpcional || [])}`,
  );
  const temporary = `${output}.tmp-${crypto.randomUUID()}`; fs.mkdirSync(temporary);
  try {
    write(path.join(temporary, "tarefa.md"), task.content); write(path.join(temporary, "papel.md"), roleMd); write(path.join(temporary, "instrucoes.md"), instructionsMd); write(path.join(temporary, "contexto.md"), contextMd); write(path.join(temporary, "prova-contexto.md"), proofMd); write(path.join(temporary, "manifesto.md"), manifestMd);
    fs.mkdirSync(path.join(temporary, "arquivos")); fs.mkdirSync(path.join(temporary, "outbox")); write(path.join(temporary, "outbox", "MANIFESTO.md"), outboxManifest);
    for (const source of sources.resolved) write(resolveWithin(path.join(temporary, "arquivos"), source.path, "destino congelado"), source.content);
    if (fs.existsSync(output)) { if (fs.readdirSync(output).length) throw bundleError("OUTPUT_EXISTS", "Diretorio bundle nao esta vazio."); fs.rmdirSync(output); }
    fs.renameSync(temporary, output);
  } catch (error) { fs.rmSync(temporary, { recursive: true, force: true }); throw error; }
  return { output, bundleId, totalBytes, sources: sources.resolved.map((item) => ({ entity: item.entity, path: item.path, origin: item.origin, sha256: item.sha256, frozenSha256: item.frozenSha256, encoding: item.encoding })), exclusions: sources.exclusions, unresolvedReferences: sources.unresolved, outbox: spec.outbox };
}

function validateOutboxWrite(bundlePath, relative) {
  const allowed = lerAllowlist(parseMarkdownFile(path.join(path.resolve(bundlePath), "outbox", "MANIFESTO.md")).body);
  const normalized = validRelative(relative, "saida");
  const matches = (policy) => {
    if (!policy.includes("*")) return policy === normalized;
    const escaped = policy.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace("*", "[^/]+");
    return new RegExp(`^${escaped}$`, "i").test(normalized);
  };
  if (!allowed.some((a) => matches(a.nome))) throw bundleError("OUTBOX_DENIED", `Saida nao autorizada: ${normalized}`);
  return resolveWithin(path.join(path.dirname(path.resolve(bundlePath)), "outbox"), normalized, "saida");
}
function parseFlags(argv) { const [command, ...rest] = argv, flags = {}; for (let i = 0; i < rest.length; i += 2) { if (!rest[i]?.startsWith("--") || rest[i + 1] === undefined) throw bundleError("INVALID_ARGUMENT", "Flags invalidas."); flags[rest[i].slice(2)] = rest[i + 1]; } return { command, flags }; }
function main(argv = process.argv.slice(2)) { const { command, flags } = parseFlags(argv); let result; const common = { taskDir: flags["task-dir"], projectRoot: flags["project-root"], ownershipPath: flags.ownership, entities: flags.entities ? flags.entities.split(",").filter(Boolean) : [], outbox: flags.outbox ? flags.outbox.split(",").filter(Boolean) : undefined, maxBytes: flags["max-bytes"] ? Number(flags["max-bytes"]) : undefined }; if (command === "plan") result = planContext({ ...common, output: flags.output }); else if (command === "assemble") { const plan = planContext(common); const bundle = mountContext({ taskDir: common.taskDir, projectRoot: common.projectRoot, manifestPath: plan.output, ownershipPath: common.ownershipPath, maxBytes: flags["max-bytes"] ? Number(flags["max-bytes"]) : undefined }); result = { plan, bundle }; } else if (command === "build") result = mountContext({ taskDir: flags["task-dir"], projectRoot: flags["project-root"], manifestPath: flags.manifest, ownershipPath: flags.ownership, output: flags.output, maxBytes: flags["max-bytes"] ? Number(flags["max-bytes"]) : undefined }); else if (command === "refresh") result = refreshManifest({ manifestPath: flags.manifest, projectRoot: flags["project-root"] }); else if (command === "validate-outbox") result = { path: validateOutboxWrite(flags.bundle, flags.path) }; else throw bundleError("INVALID_ARGUMENT", "Uso: montar-contexto.js plan|assemble|build|refresh|validate-outbox."); process.stdout.write(`${JSON.stringify(result, null, 2)}\n`); }

module.exports = { artefatoOutboxConcluida, CORE_ENTITIES, cruzarRegistro, DEFAULT_MAX_BYTES, entidadesDoCruzamento, entradasNaoCongeladas, entradasPorCaminhoDaTarefa, ferramentasDoPapel, lerAllowlist, mountContext, planContext, refreshManifest, requireRelativos, saidasDoContrato, saidasDoPapel, sha256, textFileForTest: textFile, validarFechoDependencias, validateOutboxWrite };
if (require.main === module) { try { main(); } catch (error) { process.stderr.write(`[${error.code || "ERROR"}] ${error.message}\n`); process.exitCode = 1; } }

## research/ferramentas/validar.js

// research-meta
// id: research.ferramentas.validar
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-12-08
"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { listMarkdownFiles, parseMarkdownFile } = require("./metadata");
const { parseOwnershipFile, validateOwnership } = require("./propriedade");
const { findRetiredDatabaseArtifacts } = require("./artefatos-aposentados");
const { bloqueios, bloqueiosDoAlvo } = require("./revisao-critica");
const { readEntries: readHistoryEntries } = require("./historico");
// T-176 — a catraca do nivel 3 do esquema de quorum graduado de `DEC-010`. Ate esta linha
// existir, `grep -n "AGENTS" research/ferramentas/validar.js` devolvia 3 ocorrencias, TODAS
// em comentario, e `grep -c "escalada-ao-dono\|DEC-009"` devolvia 0: nao havia guarda nenhuma
// contra afrouxar `AGENTS.md` 2.5, a lista fechada de `escalada-ao-dono.md` 1 ou `DEC-009` 5.
const { conferirCatraca } = require("./catraca-normativa");

const DOCUMENT_TYPES = new Set([
  ...["norma", "constituicao", "protocolo", "papel", "template", "decisao"].map((v) => `governanca.${v}`),
  ...["tarefa", "briefing", "fila", "estado", "roadmap", "log", "diario", "manifesto_contexto", "evento", "lease", "historico_arquivo"].map((v) => `operacao.${v}`),
  ...["pergunta", "objetivo", "hipoteses", "conjectura", "tese_argumentativa", "proposta", "pre_registro", "plano_estudo", "oportunidade", "lab", "proposta_trabalho", "execucao"].map((v) => `investigacao.${v}`),
  ...["definicoes", "modelo_teorico", "derivacao", "rascunho_demonstracao", "prova", "contraexemplo", "obstrucao_no_go"].map((v) => `formal.${v}`),
  ...["protocolo", "relatorio", "registro_execucao"].map((v) => `estudo.${v}`),
  ...["dossie", "dataset", "dados_entrada", "codigo", "workflow", "ambiente", "saida_bruta", "resultado_processado", "figura_tabela", "fonte_primaria", "fonte_secundaria"].map((v) => `evidencia.${v}`),
  ...["relatorio_validacao", "red_team", "revisao_adversarial", "revisao_critica", "retrospectiva", "parecer", "auditoria", "veredito", "reproducao_independente", "correcao", "retratacao"].map((v) => `avaliacao.${v}`),
  ...["nota_tecnica", "revisao_narrativa", "revisao_sistematica", "estado_da_arte", "meta_analise", "relatorio_final"].map((v) => `sintese.${v}`),
  ...["preprint", "artigo", "tese_academica", "dissertacao", "suplemento", "apresentacao", "poster"].map((v) => `publicacao.${v}`),
]);

const STATEMENT_TYPES = new Set([
  "definicao", "notacao", "escopo", "premissa", "metodo", "pergunta", "intuicao",
  "hipotese_experimental", "conjectura_matematica", "predicao", "tese_argumentativa",
  "axioma", "lema", "proposicao_demonstrada", "teorema", "corolario", "identidade",
  "equivalencia", "limite", "afirmacao_condicional", "contraexemplo", "no_go", "observacao",
  "medicao", "estimativa", "resultado_computacional", "resultado_experimental",
  "resultado_estatistico", "resultado_benchmark", "resultado_negativo",
  "reproducao_resultado_conhecido", "interpretacao", "limitacao", "afirmacao_precedencia",
  "afirmacao_originalidade", "veredito", "correcao", "retratacao",
]);

const ALLOWED = {
  estado_documental: new Set(["rascunho", "em_revisao", "ativo", "final", "substituido", "arquivado"]),
  estado_epistemico: new Set(["nao_testado", "em_teste", "apoiado", "apoiado_parcialmente", "confirmado_no_escopo", "inconclusivo", "contestado", "refutado", "retratado", "superado"]),
  estado_prova: new Set(["nao_iniciada", "rascunho", "incompleta", "completa", "verificada_independentemente", "invalidada"]),
  estado_execucao: new Set(["nao_executado", "executando", "passou", "falhou", "inconclusivo", "erro"]),
  originalidade: new Set(["nao_avaliada", "conhecida", "reconstrucao_independente", "adjacente", "candidata_original", "originalidade_aprovada"]),
  estado_publicacao: new Set(["interno", "rascunho", "preprint_pronto", "nao_submeter", "submetido", "publicado", "retirado"]),
  rigor: new Set(["R0", "R1", "R2", "R3", "R4"]),
  fase_estudo: new Set(["planejamento", "exploratorio", "confirmatorio", "reproducao", "replicacao", "sintese"]),
  desenho_estudo: new Set(["experimento", "observacional", "simulacao", "benchmark", "estudo_de_caso", "prova_de_conceito", "verificacao_exaustiva", "analise_formal", "revisao_literatura", "meta_analise"]),
  forca_refutacao: new Set(["D1", "D2", "D3"]),
};

const RELATIONS = new Set([
  "define", "depende_de", "deriva_de", "apoia", "apoia_parcialmente", "refuta",
  "demonstra", "reproduz", "replica", "valida", "contradiz", "corrige", "retrata",
  "substitui", "cita", "gera",
]);

const SUPPORT_MODES = new Set([
  "definicional", "referencia_primaria", "referencia_secundaria", "argumento_teorico",
  "evidencia_computacional", "evidencia_experimental", "evidencia_observacional",
  "evidencia_estatistica", "demonstracao_formal", "contraexemplo", "hibrida",
  "nao_aplicavel",
]);

function flattenValues(value, key = "", output = []) {
  if (Array.isArray(value)) value.forEach((item) => flattenValues(item, key, output));
  else if (value && typeof value === "object") {
    for (const [childKey, childValue] of Object.entries(value)) flattenValues(childValue, childKey, output);
  } else output.push({ key, value });
  return output;
}

// Conteudo em `research/linhagens/` e copia VERBATIM do legado: carrega os wikilinks e
// block IDs escritos na convencao do Obsidian, e NAO carrega campo epistemologico algum,
// porque a preparacao transcreve e nao atribui. Exigir aqui que os links resolvam obrigaria
// a reescrever o corpo, e exigir rigor/estado obrigaria o migrador a inventar classificacao
// — as duas coisas que a migracao proibe.
//
// A isencao e limitada pela FASE, nao pelo caminho: vale enquanto a entidade esta em
// `preparada`/`validada`, quando o legado ainda e autoritativo. Ao passar para `migrada` a
// entidade sai da isencao e as regras plenas voltam a valer — que e justamente o que
// distingue transferir autoridade de apenas copiar. Documento sob `linhagens/` que nao
// esteja no manifesto nao e isento: sem registro de fase, nao ha o que isentar.
const FASES_ISENTAS = new Set(["preparada", "validada"]);

// Le do manifesto DO PROJETO VALIDADO — nunca do projeto real quando a validacao roda
// sobre uma raiz temporaria, senao um teste herdaria as isencoes de producao.
function caminhosIsentos(projectRoot) {
  const isentos = new Set();
  const manifesto = path.join(projectRoot, "research", "migracao", "propriedade.md");
  if (!fs.existsSync(manifesto)) return isentos;
  try {
    for (const record of parseOwnershipFile(manifesto).records) {
      if (!record.destino || !FASES_ISENTAS.has(record.fase)) continue;
      isentos.add(record.destino.replace(/`/g, "").replace(/\\/g, "/").trim());
    }
  } catch { /* manifesto invalido e reportado por validateOwnership */ }
  return isentos;
}

function migradoVerbatim(file, isentos) {
  if (!isentos) return false;
  const normalizado = path.resolve(file).replace(/\\/g, "/");
  const marcador = "/research/linhagens/";
  if (!normalizado.includes(marcador)) return false;
  return isentos.has(normalizado.slice(normalizado.indexOf(marcador) + 1));
}

function validateMetadata(metadata, file, issues, isentos) {
  const label = path.relative(process.cwd(), file).replace(/\\/g, "/");
  for (const required of ["id", "tipo_documento", "estado_documental", "autoria", "criado_em", "atualizado_em"]) {
    if (!metadata[required]) issues.push(`${label}: campo obrigatorio ausente: ${required}`);
  }
  for (const dateField of ["criado_em", "atualizado_em"]) {
    if (metadata[dateField] !== undefined && !/^\d{4}-\d{2}-\d{2}([T ].+)?$/.test(String(metadata[dateField]))) {
      issues.push(`${label}: ${dateField} deve ser ISO-8601 '${metadata[dateField]}'`);
    }
  }
  if (metadata.tipo_documento && !DOCUMENT_TYPES.has(metadata.tipo_documento)) {
    issues.push(`${label}: tipo_documento desconhecido '${metadata.tipo_documento}'`);
  }
  if (metadata.tipo_enunciado && !STATEMENT_TYPES.has(metadata.tipo_enunciado)) {
    issues.push(`${label}: tipo_enunciado desconhecido '${metadata.tipo_enunciado}'`);
  }
  for (const [field, values] of Object.entries(ALLOWED)) {
    if (metadata[field] !== undefined && !values.has(String(metadata[field]))) {
      issues.push(`${label}: ${field} invalido '${metadata[field]}'`);
    }
  }
  const supportModes = Array.isArray(metadata.modo_sustentacao)
    ? metadata.modo_sustentacao
    : metadata.modo_sustentacao === undefined ? [] : [metadata.modo_sustentacao];
  for (const mode of supportModes) {
    if (!SUPPORT_MODES.has(String(mode))) issues.push(`${label}: modo_sustentacao invalido '${mode}'`);
  }
  if (metadata.relacoes !== undefined) {
    if (!metadata.relacoes || Array.isArray(metadata.relacoes) || typeof metadata.relacoes !== "object") {
      issues.push(`${label}: relacoes deve ser um mapa de relacao para alvos`);
    } else {
      for (const relation of Object.keys(metadata.relacoes)) {
        if (!RELATIONS.has(relation)) issues.push(`${label}: relacao desconhecida '${relation}'`);
      }
    }
  }
  const flattened = flattenValues(metadata);
  for (const forbidden of ["fato_cientifico", "descoberta"]) {
    if (flattened.some((entry) => entry.key === forbidden)) {
      issues.push(`${label}: '${forbidden}' e classificacao derivada e nao pode ser declarada`);
    }
  }
  const relationValues = flattened
    .filter((entry) => entry.key === "demonstra")
    .map((entry) => String(entry.value));
  if (
    relationValues.length &&
    (String(metadata.tipo_documento || "").startsWith("estudo.") || metadata.desenho_estudo === "benchmark")
  ) {
    issues.push(`${label}: estudo/benchmark nao pode usar a relacao 'demonstra'`);
  }
  if (
    metadata.tipo_enunciado === "hipotese_experimental" &&
    metadata.estado_epistemico === "confirmado_no_escopo" &&
    !new Set(["R3", "R4"]).has(metadata.rigor)
  ) {
    issues.push(`${label}: hipotese confirmada no escopo exige R3 ou R4`);
  }
  if (
    metadata.tipo_enunciado === "conjectura_matematica" &&
    metadata.estado_epistemico === "confirmado_no_escopo" &&
    metadata.estado_prova !== "verificada_independentemente"
  ) {
    issues.push(`${label}: conjectura nao vira confirmada sem prova independente`);
  }
  if (metadata.tipo_documento === "formal.prova" && !migradoVerbatim(file, isentos) && !new Set(["completa", "verificada_independentemente"]).has(metadata.estado_prova)) {
    issues.push(`${label}: formal.prova exige estado_prova completa ou verificada_independentemente`);
  }
  if (metadata.tipo_documento === "formal.prova" && /(?:^|[_-])beta(?:[_\.-]|$)/i.test(path.basename(file))) {
    issues.push(`${label}: 'prova beta' e proibida; use formal.rascunho_demonstracao`);
  }
  if (metadata.tipo_documento === "formal.rascunho_demonstracao" && new Set(["completa", "verificada_independentemente"]).has(metadata.estado_prova)) {
    issues.push(`${label}: demonstracao completa deve ser reclassificada como formal.prova`);
  }
  // Parecer de merito e o unico documento que pode BLOQUEAR promocao, entao seus campos
  // de controle sao obrigatorios: sem alvo nao ha o que bloquear, e sem estado/severidade
  // o bloqueio nao tem como ser levantado.
  if (metadata.tipo_documento === "avaliacao.revisao_critica" && !migradoVerbatim(file, isentos)) {
    for (const required of ["alvo_entidade", "severidade", "estado"]) {
      if (!metadata[required]) issues.push(`${label}: revisao_critica sem campo obrigatorio ${required}`);
    }
    if (metadata.severidade && !new Set(["bloqueante", "maior", "menor"]).has(String(metadata.severidade))) {
      issues.push(`${label}: severidade invalida '${metadata.severidade}'`);
    }
    if (metadata.estado && !new Set(["aberta", "resolvida", "retirada"]).has(String(metadata.estado))) {
      issues.push(`${label}: estado de parecer invalido '${metadata.estado}'`);
    }
  }
  // Lab e pesquisa EM ABERTO, e os dois campos abaixo sao o que impede que ele vire
  // deposito: sem objeto nao se sabe o que se investiga, e sem criterio de encerramento o
  // lab nunca fecha. Encerrar exige `desfecho`, porque "resolvida" e "abandonada" contam a
  // mesma coisa no indice e significam coisas opostas para quem for reabrir.
  if (metadata.tipo_documento === "investigacao.lab" && !migradoVerbatim(file, isentos)) {
    if (!new Set(["aberta", "em_curso", "suspensa", "encerrada"]).has(String(metadata.estado_lab))) {
      issues.push(`${label}: estado_lab invalido '${metadata.estado_lab}'`);
    }
    if (metadata.estado_lab === "encerrada" && !new Set(["resolvida", "refutada", "abandonada", "superada", "absorvida"]).has(String(metadata.desfecho))) {
      issues.push(`${label}: lab encerrado exige desfecho (resolvida|refutada|abandonada|superada|absorvida)`);
    }
  }
  // Execucao do motor de grafo de solucao. As duas guardas medem o que o motor NAO mede.
  //
  // `gatilho` fechado, e o vocabulario tem quatro valores porque o quinto candidato —
  // "nomear a fronteira" — nao existe: o proponente e deterministico e so oferece passo que
  // um metodo declarado sustenta, entao nunca gera obstaculo. Medido em 2026-08-26: duas
  // corridas terminaram em `frontier_exhausted` com ZERO obstaculos. Aceitar o gatilho aqui
  // seria deixar um documento prometer `blocking_frontier` que nunca vem.
  //
  // `par_de_controle` obrigatorio porque a MODELAGEM decide o veredito e o auditor
  // independente nao pega: trocar uma string da entrada virou `no_verified_path` em
  // `plan_found` com 4 passos citados, e o auditor aprovou as duas. A guarda e piso — obriga
  // a RESPONDER sobre o controle (`HX-NNNN` ou `pendente`), nao prova que ele exista.
  if (metadata.tipo_documento === "investigacao.execucao" && !migradoVerbatim(file, isentos)) {
    if (!new Set(["encerrar", "auditar_cadeia", "antes_de_gastar", "controle"]).has(String(metadata.gatilho))) {
      issues.push(`${label}: gatilho invalido '${metadata.gatilho}' (encerrar|auditar_cadeia|antes_de_gastar|controle)`);
    }
    // `par_de_controle:` sem valor NAO chega aqui como string vazia: `parseYamlSubset` abre um
    // container e devolve `{}`, cujo `String()` e 'object Object' e passaria por preenchido.
    // Exigir escalar nao-vazio e o que fecha a chave escrita e deixada em branco.
    const par = metadata.par_de_controle;
    if (par === undefined || par === null || typeof par === "object" || String(par).trim() === "") {
      issues.push(`${label}: execucao sem par_de_controle; uma redacao so nao separa o veredito da modelagem`);
    }
  }
  // Dossie canonico exige os eixos completos; copia em fase preparada/validada nao os tem
  // ainda (ver `migradoVerbatim`). Passam a ser exigidos quando um revisor classificar.
  if (metadata.tipo_documento === "evidencia.dossie" && !migradoVerbatim(file, isentos)) {
    for (const required of ["alvo", "tipo_enunciado", "estado_epistemico", "rigor", "originalidade", "modo_sustentacao"]) {
      if (metadata[required] === undefined || metadata[required] === "") {
        issues.push(`${label}: dossie sem campo obrigatorio ${required}`);
      }
    }
  }
}

// T-326 (OP-1074) — a ligacao entre a condicao 1 da barra (AGENTS.md 2.5, "prova formal completa") e o
// projeto Lean. O dossie declara `verificacao_formal: {teorema, modulo}`; esta conferencia le DOIS JSON
// (`lean/registro.json`, `lean/verificacao.json`) e o `.lean` em disco, e nada mais. NUNCA roda lake, lean
// nem processo filho: `lake build` leva minutos, exige Mathlib compilado, e o preflight nao pode depender
// de uma maquina que o tenha. Quem regenera o artefato e `npm run lean:verificar`.
//
// O QUE ELA PROVA: que o artefato gravado (verificacao.json) e coerente com a fonte em disco: o teorema esta
// registrado, consta como ok, sem sorryAx nem axioma fora da lista, e o .lean que o build viu tem o digesto
// de hoje. O QUE ELA NAO PROVA: que o .lean compile hoje (so o `lean:verificar` prova), que o enunciado Lean
// seja o claim (lean/README.md, secao 5: o critico le `enunciado_como_o_lean_o_imprime` contra o dossie), nem
// que verificacao.json tenha sido gerado por `lean:verificar`: um arquivo editado a mao com `ok: true` e o
// digesto recalculado passa (medido em T-326, resultado.md). Tambem nao cobre os modulos `Primos.*` que o
// .lean importe: o digesto e do arquivo do modulo.
//
// RELACAO COM `demonstracao_formal` (schema do dossie): o campo COMPLEMENTA e nao substitui. Dossie que
// lista `demonstracao_formal` em `modo_sustentacao` continua exigindo a relacao `demonstra` para uma
// `formal.prova` completa; `verificacao_formal` sozinho nao autoriza nenhum dos dois.
const AXIOMAS_LEAN_PERMITIDOS = new Set(["propext", "Classical.choice", "Quot.sound"]); // = AXIOMAS_PERMITIDOS de lean/scripts/lean.js (o teste confere)
const CAMPOS_VERIFICACAO_FORMAL = new Set(["teorema", "modulo"]);
const NOME_LEAN = /^[A-Za-z_][A-Za-z0-9_']*(?:\.[A-Za-z_][A-Za-z0-9_']*)*$/;

// Mesmo valor que `digestoLean` de lean/scripts/lean.js: sha256 hex do conteudo com CRLF -> LF (AGENTS.md 6).
function digestoLean(arquivo) {
  const bytes = fs.readFileSync(arquivo).toString("latin1").replace(/\r\n/g, "\n");
  return crypto.createHash("sha256").update(Buffer.from(bytes, "latin1")).digest("hex");
}

function lerJsonLean(projectRoot, nome) {
  const arquivo = path.join(projectRoot, "lean", nome);
  if (!fs.existsSync(arquivo)) return { erro: `lean/${nome} ausente` };
  try { return { dado: JSON.parse(fs.readFileSync(arquivo, "utf8")) }; } catch (error) { return { erro: `lean/${nome} ilegivel (${error.message})` }; }
}

// Devolve { ok, motivos } e nunca lanca: quem chama decide. `claimDoDossie` e o C-NNN do dossie (ou null).
function conferirVerificacaoFormal(verificacaoFormal, claimDoDossie, projectRoot) {
  const motivos = [];
  if (!verificacaoFormal || typeof verificacaoFormal !== "object" || Array.isArray(verificacaoFormal)) {
    return { ok: false, motivos: ["verificacao_formal deve ser um mapa com 'teorema' e 'modulo'"] };
  }
  for (const chave of Object.keys(verificacaoFormal)) {
    if (!CAMPOS_VERIFICACAO_FORMAL.has(chave)) motivos.push(`campo desconhecido '${chave}' (so teorema e modulo)`);
  }
  const { teorema, modulo } = verificacaoFormal;
  for (const [nome, valor] of [["teorema", teorema], ["modulo", modulo]]) {
    if (typeof valor !== "string" || !NOME_LEAN.test(valor)) motivos.push(`'${nome}' ausente ou nao e um nome Lean (${nome === "modulo" ? "ex.: Primos.Paley.C3" : "ex.: PrimosPaley.paley_c3"})`);
  }
  if (motivos.length) return { ok: false, motivos };

  const registro = lerJsonLean(projectRoot, "registro.json");
  if (registro.erro) return { ok: false, motivos: [`${registro.erro}; o teorema '${teorema}' nao pode ser conferido`] };
  const noRegistro = (Array.isArray(registro.dado.teoremas) ? registro.dado.teoremas : []).filter((t) => t && t.teorema === teorema && t.modulo === modulo);
  if (!noRegistro.length) return { ok: false, motivos: [`teorema '${teorema}' (modulo '${modulo}') ausente de lean/registro.json`] };
  for (const entrada of noRegistro) {
    if (claimDoDossie === null) motivos.push("nao foi possivel determinar o C-NNN do dossie (diretorio research/evidencias/brain/C-NNN/) para conferir o claim do registro");
    else if (entrada.claim !== claimDoDossie) motivos.push(`lean/registro.json liga '${teorema}' ao claim ${JSON.stringify(entrada.claim)}, nao a ${claimDoDossie}`);
  }

  const verificacao = lerJsonLean(projectRoot, "verificacao.json");
  if (verificacao.erro) return { ok: false, motivos: [...motivos, `${verificacao.erro}; rode npm run lean:verificar`] };
  const v = verificacao.dado;
  if (v.build_rc !== 0) motivos.push(`lean/verificacao.json tem build_rc ${JSON.stringify(v.build_rc)} (esperado 0)`);
  const entradas = (Array.isArray(v.teoremas) ? v.teoremas : []).filter((t) => t && t.teorema === teorema && t.modulo === modulo);
  if (!entradas.length) return { ok: false, motivos: [...motivos, `teorema '${teorema}' (modulo '${modulo}') ausente de lean/verificacao.json; rode npm run lean:verificar`] };

  const arquivo = path.join(projectRoot, "lean", ...modulo.split("."));
  const relativo = `lean/${modulo.split(".").join("/")}.lean`;
  for (const e of entradas) {
    if (e.ok !== true) motivos.push(`consta em lean/verificacao.json com ok:${JSON.stringify(e.ok)}${Array.isArray(e.motivos) && e.motivos.length ? ` (${e.motivos.join("; ")})` : ""}`);
    else if (!Array.isArray(e.motivos) || e.motivos.length) motivos.push(`consta com ok:true mas motivos nao vazios (${JSON.stringify(e.motivos)})`);
    if (!Array.isArray(e.axiomas)) motivos.push("lean/verificacao.json sem a lista de axiomas deste teorema");
    else {
      if (e.axiomas.includes("sorryAx")) motivos.push("a lista de axiomas inclui sorryAx: a prova usa sorry");
      for (const a of e.axiomas) if (a !== "sorryAx" && !AXIOMAS_LEAN_PERMITIDOS.has(a)) motivos.push(`axioma fora da lista permitida: ${a}`);
    }
    if (e.claim !== noRegistro[0].claim) motivos.push(`lean/verificacao.json desatualizado em relacao a lean/registro.json: claim ${JSON.stringify(e.claim)} contra ${JSON.stringify(noRegistro[0].claim)}; rode npm run lean:verificar`);
    if (typeof e.sha256_lean !== "string" || !/^[0-9a-f]{64}$/.test(e.sha256_lean)) {
      motivos.push("lean/verificacao.json sem sha256_lean deste teorema (formato anterior a T-326); rode npm run lean:verificar");
      continue;
    }
    if (e.arquivo_lean !== relativo) motivos.push(`lean/verificacao.json aponta o arquivo ${JSON.stringify(e.arquivo_lean)}, e o modulo '${modulo}' esta em ${relativo}`);
    const lean = `${arquivo}.lean`;
    if (!fs.existsSync(lean)) { motivos.push(`${relativo} nao existe em disco`); continue; }
    const atual = digestoLean(lean);
    if (atual !== e.sha256_lean) motivos.push(`o .lean mudou depois da verificacao: sha256 em disco ${atual} difere do gravado ${e.sha256_lean}; rode npm run lean:verificar`);
  }
  return { ok: motivos.length === 0, motivos };
}

// O C-NNN do dossie: o diretorio `research/evidencias/brain/C-NNN/` onde ele mora.
function claimDoDossie(file) {
  const m = /(?:^|\/)evidencias\/brain\/(C-\d+)\/[^/]+$/.exec(path.resolve(file).replace(/\\/g, "/"));
  return m ? m[1] : null;
}

function validateVerificacaoFormal(metadata, file, projectRoot, issues) {
  if (metadata.verificacao_formal === undefined) return;
  const label = path.relative(projectRoot, file).replace(/\\/g, "/");
  if (metadata.tipo_documento !== "evidencia.dossie") {
    issues.push(`${label}: verificacao_formal so vale em evidencia.dossie (tipo_documento '${metadata.tipo_documento}')`);
    return;
  }
  for (const motivo of conferirVerificacaoFormal(metadata.verificacao_formal, claimDoDossie(file), projectRoot).motivos) {
    issues.push(`${label}: verificacao_formal: ${motivo}`);
  }
}

const HISTORY_SUFFIX = ".log.md";
const HISTORY_CHANGE_TYPES = new Set([
  "criacao", "correcao", "extensao", "reclassificacao", "retratacao", "consolidacao", "migracao", "remocao",
]);
const OPPORTUNITY_TYPES = new Set(["pesquisa", "defeito", "registro"]);
// `sem_desfecho` (DEC-006, instalado por T-170): a tarefa derivada terminou e nada resolveu a
// oportunidade. Fica na ordem entre `em_tarefa`, de onde vem, e as duas que fecham o item.
const OPPORTUNITY_STATES = new Set(["aberta", "aceita", "em_tarefa", "sem_desfecho", "recusada", "encerrada"]);

function shortDigest(filePath) {
  return crypto.createHash("sha256").update(fs.readFileSync(filePath)).digest("hex").slice(0, 12);
}

// Antes lia a tabela com um `split("|")` proprio, sem respeitar o escape `\|` que
// `historico.js` grava para barra vertical dentro de celula (o mesmo defeito que OP-078
// corrigiu em `historico.js:readEntries`, mas so la — este arquivo tinha copia propria e
// desatualizada do parser, e voltou a acusar "mudou fora do protocolo" em qualquer entrada
// cujo motivo ou origem contivesse `|`, mesmo escapado corretamente). Reusar `readEntries`
// elimina a segunda copia em vez de corrigi-la de novo no mesmo lugar.
function parseHistoryEntries(file) {
  return readHistoryEntries(file).map((cells) => ({
    numero: Number(cells[0]), data: cells[1], papel: cells[2], origem: cells[3],
    tipo_mudanca: cells[4], motivo: cells[5], digest: cells[6],
  }));
}

function sectionBody(body, title) {
  const pattern = new RegExp(`^##\\s+${title}\\s*$([\\s\\S]*?)(?=^##\\s|$(?![\\s\\S]))`, "m");
  const match = body.match(pattern);
  return match ? match[1].trim() : null;
}

// Data do conserto de Z-065 mais um dia: 9 encerramentos legitimos foram gravados em 2026-09-07
// antes de `--artefato` existir, e a guarda abaixo nao pode reprovar quem nao tinha como saber.
const ENCERRADA_ARTEFATO_DESDE = "2026-09-08";

function validateOpportunity(metadata, body, file, projectRoot, issues) {
  const label = path.relative(projectRoot, file).replace(/\\/g, "/");
  const named = path.basename(file, ".md").match(/^(OP-\d+)-.+$/);
  if (!named) {
    issues.push(`${label}: oportunidade deve se chamar OP-NNN-<slug>.md`);
  } else if (String(metadata.id) !== named[1]) {
    issues.push(`${label}: id '${metadata.id}' nao casa com o nome do arquivo '${named[1]}'`);
  }
  if (!OPPORTUNITY_TYPES.has(String(metadata.tipo))) {
    issues.push(`${label}: tipo de oportunidade invalido '${metadata.tipo}'`);
  }
  if (!OPPORTUNITY_STATES.has(String(metadata.estado))) {
    issues.push(`${label}: estado de oportunidade invalido '${metadata.estado}'`);
  }
  if (!metadata.origem) issues.push(`${label}: oportunidade sem 'origem'`);
  if (metadata.destino !== undefined && !new Set(["tarefa", "lab"]).has(String(metadata.destino))) {
    issues.push(`${label}: destino invalido '${metadata.destino}' (tarefa|lab)`);
  }
  if (metadata.estado === "recusada" && (sectionBody(body, "Decis[aã]o") || "").length < 20) {
    issues.push(`${label}: estado 'recusada' exige motivo escrito em '## Decisao'`);
  }
  // Simetrico ao par que ja existia: `recusada` aponta o motivo, `encerrada` aponta o artefato
  // que a resolveu (schema linha 47), e `sem_desfecho` aponta a TAREFA que terminou sem
  // resolver. Sem essa exigencia o rotulo seria uma afirmacao sem referente — que e o mesmo
  // defeito de `em_tarefa` sem tarefa, medido em 25 documentos por T-167.
  //
  // A EXIGENCIA E O RASTRO DO ATO, e nao "um T-NNN em qualquer lugar". A primeira versao desta
  // guarda (T-170, rodada 1) testava `/\bT-\d{2,}\b/` contra o corpo inteiro ou o historico
  // inteiro, e `RC-T-170` achado 3 acusou que isso quase nao cobra nada. Medido por
  // `node research/tarefas/T-170/outbox/codigo/medir-guarda-sem-desfecho.js` em
  // 2026-09-07T19:04:32-03:00:
  //   {"total":663,"passariam_guarda_antiga":636,"pct_antiga":"95.9","passariam_guarda_nova":0}
  // — quase todo o acervo passava por acidente, porque quase toda oportunidade cita alguma tarefa
  // em algum lugar. Guarda que o acervo satisfaz sem saber nao impede afirmacao sem referente,
  // que era o unico servico dela.
  //
  // O que a guarda cobra agora e a linha que `oportunidades.js sem-desfecho` escreve no mesmo
  // ato em que grava o estado: `origem` do ato e `motivo` nomeando a tarefa. Isso e coerente com
  // a norma (a entrada e ATO COM RASTRO, nunca edicao a mao) e nao pune ninguem que use o
  // comando. O `passariam_guarda_nova` da saida acima e lido pelo MESMO parser de tabela que esta
  // guarda usa, e nenhum documento esta no estado hoje: a guarda nao reprova acervo nenhum — so
  // reprova o documento posto em `sem_desfecho` a mao, que e o ato que a norma proibe.
  if (metadata.estado === "sem_desfecho") {
    const historia = `${file.slice(0, -3)}${HISTORY_SUFFIX}`;
    const entradas = fs.existsSync(historia) ? parseHistoryEntries(historia) : [];
    const rastro = entradas.some((e) => /sem-desfecho/.test(String(e.origem || "")) && /\bT-\d{2,}\b/.test(String(e.motivo || "")));
    if (!rastro) {
      issues.push(`${label}: estado 'sem_desfecho' exige o rastro do ato que o escreveu — entrada no '${HISTORY_SUFFIX}' companheiro com origem 'oportunidades.js sem-desfecho' e a tarefa (T-NNN) que terminou sem resolver no motivo`);
    }
  }
  // Z-065. A METADE QUE FALTAVA do comentario acima: `recusada` virou codigo em `:297` e
  // `sem_desfecho` logo acima, mas para `encerrada` nao havia verificacao nenhuma, e do outro
  // lado `oportunidades.js encerrar` nao pedia artefato. Medido em 2026-09-07 varrendo o front
  // matter de `research/oportunidades/`: 398 documentos em `encerrada`, 180 com entrada de
  // historico do ato, 218 sem nenhuma.
  //
  // POR QUE ESTA GUARDA E DATADA, e a de `sem_desfecho` nao e. Aquela pode cobrar sem data
  // porque nenhum documento estava no estado: ela reprova acervo zero por construcao. Esta, no
  // molde exato, reprovaria os 218 — o oposto do servico, e o mesmo acidente que ja obrigou a
  // refazer a versao anterior daquela guarda. Entao ela cobra o rastro SO do ato de encerramento
  // posterior ao corte, que e mudanca de codigo e nao de norma: a retroatividade dos 218 e
  // decisao de escopo que ninguem tomou, e fabrica-la aqui seria decidir por baixo.
  //
  // O corte e `2026-09-08`, um dia depois do conserto, porque 9 encerramentos legitimos foram
  // gravados em 2026-09-07 antes dele. Conferido depois de escrita: a guarda acusa 0 dos 398.
  //
  // BURACO DECLARADO: documento posto em `encerrada` A MAO depois do corte nao tem ato nenhum,
  // logo nao e alcancado — indistinguivel dos 218 pelo unico sinal disponivel. Fecha-lo exige
  // decidir o retroativo, que e o que esta guarda evita decidir.
  if (metadata.estado === "encerrada") {
    const historia = `${file.slice(0, -3)}${HISTORY_SUFFIX}`;
    const entradas = fs.existsSync(historia) ? parseHistoryEntries(historia) : [];
    const atos = entradas.filter((e) => /oportunidades\.js encerrar/.test(String(e.origem || "")));
    const posteriores = atos.filter((e) => String(e.data || "") >= ENCERRADA_ARTEFATO_DESDE);
    if (posteriores.length && !posteriores.some((e) => /\bartefato:\s*\S/.test(String(e.motivo || "")))) {
      issues.push(`${label}: estado 'encerrada' exige o artefato que a resolveu (oportunidade.schema.md:47) — o ato de encerramento em ${posteriores[posteriores.length - 1].data} nao o nomeia. Use 'oportunidades.js encerrar --artefato <o que resolveu>', que grava 'artefato: ...' no motivo da entrada do '${HISTORY_SUFFIX}' companheiro`);
    }
  }
  if (metadata.tipo === "pesquisa" && sectionBody(body, "Crit[eé]rio de morte") === null) {
    issues.push(`${label}: tipo 'pesquisa' exige a secao '## Criterio de morte'`);
  }
}

// Isento quem ja tem historia por construcao: evento e imutavel, e `tarefa.md` e
// `manifesto-montagem.md` sao projecao do fluxo de eventos, gerados pelas ferramentas.
// Exigir `.log.md` deles seria a escrituracao dupla que a arquitetura proibe.
function exemptFromHistory(file) {
  const normalized = file.replace(/\\/g, "/");
  return /\/eventos\//.test(normalized) || ["tarefa.md", "manifesto-montagem.md"].includes(path.basename(normalized));
}

// Um escritor publica `X.md` e `X.log.md` em duas operacoes sincronas, mas nenhum sistema de
// arquivos oferece rename atomico de DOIS nomes. Um preflight concorrente pode listar entre
// as duas escritas (OP-353). A espera e curta, limitada e exclusiva para essa ausencia
// transitoria; qualquer companheiro que nao apareca em 100 ms continua sendo erro real.
function historyExistsAfterBriefRetry(target, attempts = 5, intervalMs = 20) {
  const history = `${target.slice(0, -3)}${HISTORY_SUFFIX}`;
  for (let attempt = 0; attempt <= attempts; attempt += 1) {
    if (fs.existsSync(history)) return true;
    if (attempt < attempts) Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, intervalMs);
  }
  return false;
}

function validateHistories(files, projectRoot, issues, warnings) {
  const documented = new Set();
  const label = (file) => path.relative(projectRoot, file).replace(/\\/g, "/");

  for (const file of files.filter((candidate) => candidate.endsWith(HISTORY_SUFFIX))) {
    const target = `${file.slice(0, -HISTORY_SUFFIX.length)}.md`;
    if (!fs.existsSync(target)) {
      issues.push(`${label(file)}: historico orfao, alvo inexistente`);
      continue;
    }
    documented.add(path.resolve(target));
    let parsed;
    try { parsed = parseMarkdownFile(file); } catch { continue; }
    const metadata = parsed.metadata || {};
    if (!metadata.alvo) {
      issues.push(`${label(file)}: campo obrigatorio ausente: alvo`);
    } else if (path.resolve(projectRoot, String(metadata.alvo)) !== path.resolve(target)) {
      issues.push(`${label(file)}: 'alvo' declarado nao casa com o arquivo documentado`);
    }
    const rows = parseHistoryEntries(file);
    if (!rows.length) {
      issues.push(`${label(file)}: historico sem entradas`);
      continue;
    }
    rows.forEach((row, index) => {
      if (row.numero !== index + 1) {
        issues.push(`${label(file)}: numeracao fora de sequencia na entrada ${row.numero} (esperado ${index + 1})`);
      }
      if (!HISTORY_CHANGE_TYPES.has(row.tipo_mudanca)) {
        issues.push(`${label(file)}: tipo_mudanca invalido '${row.tipo_mudanca}' na entrada ${row.numero}`);
      }
      if (row.motivo.length < 20) {
        issues.push(`${label(file)}: motivo insuficiente na entrada ${row.numero} — descreva a causa, nao o ato`);
      }
    });
    if (rows[0].tipo_mudanca !== "criacao") {
      issues.push(`${label(file)}: a primeira entrada deve ser 'criacao'`);
    }
    const last = rows.at(-1);
    if (/^[0-9a-f]{12}$/.test(last.digest) && shortDigest(target) !== last.digest) {
      warnings.push(`${label(target)}: mudou fora do protocolo — digest nao bate com a ultima entrada do historico`);
    }
  }

  for (const file of files.filter((candidate) => !candidate.endsWith(HISTORY_SUFFIX))) {
    if (exemptFromHistory(file)) continue;
    if (!documented.has(path.resolve(file)) && !historyExistsAfterBriefRetry(file)) {
      issues.push(`${label(file)}: sem historico companheiro '${path.basename(file, ".md")}${HISTORY_SUFFIX}'`);
    }
  }
}

const CODE_EXTENSIONS = new Set([".js", ".py", ".c", ".cpp", ".cu", ".wgsl"]);

function listCodeFiles(root, excluded = new Set()) {
  const result = [];
  if (!fs.existsSync(root)) return result;
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    if (excluded.has(entry.name) || entry.name.startsWith(".")) continue;
    const target = path.join(root, entry.name);
    if (entry.isDirectory()) result.push(...listCodeFiles(target, excluded));
    else if (entry.isFile() && CODE_EXTENSIONS.has(path.extname(entry.name))) result.push(target);
  }
  return result;
}

// research/schemas/cabecalho.schema.md: o vocabulario e um so; muda o portador.
// Extraida de validateCodeHeaders em T-231 (RC-T-231 achado 3) para que `fontes-tNNN/` confira
// o bloco research-meta com os MESMOS campos que `research/` confere, e nao so a linha-marcador.
// Comportamento em research/ inalterado. Devolve false quando o bloco nao existe.
function checkCodeHeader(file, label, issues, { exigirBloco = true } = {}) {
  const head = fs.readFileSync(file, "utf8").split(/\r?\n/).slice(0, 12);
  const start = head.findIndex((line) => /^\s*(?:\/\/|#)\s*research-meta\s*$/.test(line));
  if (start === -1) {
    if (exigirBloco) issues.push(`${label}: sem bloco de cabecalho 'research-meta'`);
    return false;
  }
  const declared = new Map();
  for (const line of head.slice(start + 1)) {
    const match = line.match(/^\s*(?:\/\/|#)\s*([a-z_]+):\s*(.+?)\s*$/);
    if (!match) break;
    declared.set(match[1], match[2]);
  }
  for (const required of ["id", "tipo_documento", "estado_documental", "autoria", "criado_em", "atualizado_em"]) {
    if (!declared.has(required)) issues.push(`${label}: cabecalho sem campo obrigatorio '${required}'`);
  }
  const type = declared.get("tipo_documento");
  if (type && !DOCUMENT_TYPES.has(type)) issues.push(`${label}: tipo_documento desconhecido '${type}'`);
  const state = declared.get("estado_documental");
  if (state && !ALLOWED.estado_documental.has(state)) issues.push(`${label}: estado_documental invalido '${state}'`);
  return true;
}

function validateCodeHeaders(projectRoot, issues) {
  const root = path.join(projectRoot, "research");
  // "harness" entra pelo mesmo motivo de "bundle": e copia congelada de fonte externa.
  // Acrescentar cabecalho research-meta ali mudaria os bytes, e os bytes de
  // solution_graph.py/independent_audit.py/atom_flow.py SAO o engine_sha256 -- mudar um
  // deles suspende todo veredito ja registrado em research/execucoes/.
  const excluded = new Set(["projecoes", "bundle", "lease", "outbox", "node_modules", "harness"]);
  for (const file of listCodeFiles(root, excluded)) {
    const label = path.relative(projectRoot, file).replace(/\\/g, "/");
    checkCodeHeader(file, label, issues);
  }
}

// T-231 (OP-881) — raizes de fonte externa na raiz do projeto. `fontes-t225/` nasceu na etapa 0
// de T-225 pela porta "nascido no repositorio" de `montar-contexto.js`, com 50 arquivos sem
// cabecalho nem historico, e este portao dizia PASSOU sobre ela porque so varria `research/`.
// A copia NAO e movida: o caminho `fontes-t225/` e lido na arvore viva por
// `T-228/outbox/codigo/conferir-oam.js` (l.25, sem argumento), pelos `verifica-*.js` de T-225,
// T-227 e T-228 quando recebem a raiz viva em `argv[2]` (por padrao leem o bundle), e pelos
// comandos de `T-225/outbox/como-regenerar.md`; e `integral/`, que RC-T-225 cita por numero
// de linha, nao esta em bundle nenhum (medido em T-231, resultado.md 3). Os bytes sao evidencia
// (sha256 em `SHA256SUMS-repo.txt` e nos bundles de T-225..T-230). Por isso o
// cabecalho mora em sidecar `<arquivo>.meta.md` para QUALQUER classe — inclusive `.md` e `.js`,
// cujo portador preferido mudaria os bytes —, e o sidecar declara `alvo_sha256`: a copia que
// mudar de byte reprova aqui, que e o que a torna citavel por digest.
//
// Vale para todo diretorio de primeiro nivel com nome `fontes-tNNN`, e nao so para `fontes-t225`:
// a porta continua aberta, e o proximo `fontes-tNNN/` sem cabecalho reprova em vez de passar
// calado (OP-881, terceiro item de "Por que vale").
const RAIZ_FONTE_EXTERNA = /^fontes-t\d+$/;
const SIDECAR_SUFFIX = ".meta.md";

function listAllFiles(root) {
  const result = [];
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    const target = path.join(root, entry.name);
    if (entry.isDirectory()) result.push(...listAllFiles(target));
    else if (entry.isFile()) result.push(target);
  }
  return result;
}

function externalSourceRoots(projectRoot) {
  if (!fs.existsSync(projectRoot)) return [];
  return fs.readdirSync(projectRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && RAIZ_FONTE_EXTERNA.test(entry.name))
    .map((entry) => path.join(projectRoot, entry.name));
}

function validateExternalSourceRoots(projectRoot, issues, warnings, ids, isentos) {
  const label = (file) => path.relative(projectRoot, file).replace(/\\/g, "/");
  const markdown = [];
  for (const root of externalSourceRoots(projectRoot)) {
    for (const file of listAllFiles(root)) {
      const name = path.basename(file);
      const sidecar = `${file}${SIDECAR_SUFFIX}`;
      if (name.endsWith(".md")) markdown.push(file);
      let metadata = null;
      if (name.endsWith(".md")) {
        try { metadata = parseMarkdownFile(file).metadata; } catch (error) { issues.push(error.message); continue; }
      }
      if (metadata) {
        validateMetadata(metadata, file, issues, isentos);
        if (metadata.id) {
          if (ids.has(metadata.id)) issues.push(`${label(file)}: id duplicado com ${ids.get(metadata.id)}`);
          else ids.set(metadata.id, label(file));
        }
        if (name.endsWith(SIDECAR_SUFFIX)) {
          const target = file.slice(0, -SIDECAR_SUFFIX.length);
          if (!fs.existsSync(target)) {
            issues.push(`${label(file)}: sidecar orfao, alvo inexistente`);
          } else if (!metadata.alvo || path.resolve(projectRoot, String(metadata.alvo)) !== path.resolve(target)) {
            issues.push(`${label(file)}: 'alvo' do sidecar ausente ou nao casa com '${label(target)}'`);
          } else if (!/^[0-9a-f]{64}$/.test(String(metadata.alvo_sha256 || ""))) {
            issues.push(`${label(file)}: sidecar de fonte externa sem 'alvo_sha256' (64 hex)`);
          } else {
            const atual = crypto.createHash("sha256").update(fs.readFileSync(target)).digest("hex");
            if (atual !== String(metadata.alvo_sha256)) {
              issues.push(`${label(target)}: copia de fonte externa mudou de bytes — sha256 ${atual} difere do 'alvo_sha256' do sidecar`);
            }
          }
        }
        continue;
      }
      if (fs.existsSync(sidecar)) continue;
      // Codigo com bloco research-meta: mesmos campos que em research/ (checkCodeHeader), nao so
      // a linha-marcador (RC-T-231 achado 3).
      if (CODE_EXTENSIONS.has(path.extname(name)) && checkCodeHeader(file, label(file), issues, { exigirBloco: false })) continue;
      issues.push(`${label(file)}: sem cabecalho — nem front matter, nem bloco 'research-meta', nem sidecar '${name}${SIDECAR_SUFFIX}' (AGENTS.md 2.6)`);
    }
  }
  validateHistories(markdown, projectRoot, issues, warnings);
  return markdown.length;
}

function normalizeWikiTarget(file, rawTarget, projectRoot) {
  const target = rawTarget.trim().replace(/\\/g, "/");
  if (!target) return file;
  // `obsidian` continua na lista de proposito: o rename de 2026-08-18 (commit 425706c) moveu a
  // fonte legada para `legacy/`, mas os bundles congelados em research/tarefas/*/bundle/arquivos/
  // guardam copias sob o caminho antigo, e registro historico datado nao se reescreve
  // (AGENTS.md 2.4). Sem `legacy` aqui, 70 wikilinks ja corrigidos continuavam sem resolver.
  // OP-170.
  //
  // `fontes-legadas/` entrou em 2026-08-26: e a copia byte a byte das 547 origens DECLARADAS no
  // manifesto de propriedade, feita para que `legacy/` possa ser apagada sem que a regra de
  // `propriedade.js` (a origem tem de existir e bater o hash) perca o objeto que confere. Sem
  // ela nesta lista, wikilink para a nova raiz resolvia relativo ao arquivo que o cita e nunca
  // fechava — o caveat que `AGENTS.md` declarava como limitacao conhecida.
  //
  // Os quatro prefixos sao raizes de projeto; qualquer outro resolve relativo ao arquivo.
  const base = /^(?:research|obsidian|legacy|fontes-legadas)\//.test(target) ? projectRoot : path.dirname(file);
  let resolved = path.resolve(base, target);
  if (!path.extname(resolved)) resolved += ".md";
  const relative = path.relative(projectRoot, resolved);
  if (relative.startsWith("..") || path.isAbsolute(relative)) return null;
  return resolved;
}


function validateLinksAndBlocks(files, projectRoot, issues, isentos) {
  const blockOwners = new Map();
  const parsedFiles = new Map();
  for (const file of files.filter((f) => !migradoVerbatim(f, isentos))) {
    let parsed;
    try { parsed = parseMarkdownFile(file); } catch { continue; }
    parsedFiles.set(path.resolve(file), parsed);
    for (const match of parsed.body.matchAll(/^\^([A-Za-z0-9][A-Za-z0-9-]*)\s*$/gm)) {
      const id = match[1];
      if (blockOwners.has(id)) issues.push(`${path.relative(projectRoot, file)}: block ID ^${id} duplicado com ${path.relative(projectRoot, blockOwners.get(id))}`);
      else blockOwners.set(id, file);
    }
  }
  for (const [file, parsed] of parsedFiles) {
    const label = path.relative(projectRoot, file).replace(/\\/g, "/");
    // OP-755 (T-192): arquivo append-only nao tem canal de correcao. Evento de tarefa
    // (research/tarefas/*/eventos/**) e historico `.log.md` nao se reescrevem, entao um wikilink
    // quebrado gravado ali deixava o preflight vermelho para sempre — medido em 2026-09-23:
    // 5 erros, todos o texto literal de exemplo da sintaxe, sem crase, em T-179/eventos/000004,
    // OP-755.log.md (2), Z-076.log.md e Z-077.log.md. So a RESOLUCAO de wikilink e pulada; a
    // varredura de block ID duplicado acima continua valendo para eles. Custo declarado: o unico
    // wikilink real medido em `.log.md` (OP-001-120-causas-raiz.log.md) deixa de ser conferido.
    if (label.endsWith(".log.md") || /^research\/tarefas\/[^/]+\/eventos\//.test(label)) continue;
    const bodyWithCodeMasked = maskMarkdownCode(parsed.body);
    for (const match of bodyWithCodeMasked.matchAll(/\[\[([^\]|#]+)?(?:#(\^[^\]|]+|[^\]|]+))?(?:\|[^\]]+)?\]\]/g)) {
      const [, rawTarget = "", anchor = ""] = match;
      const target = normalizeWikiTarget(file, rawTarget, projectRoot);
      if (!target || !fs.existsSync(target) || !fs.statSync(target).isFile()) {
        issues.push(`${label}: Wikilink nao resolvido '${match[0]}'`);
        continue;
      }
      if (anchor.startsWith("^")) {
        const targetParsed = parsedFiles.get(path.resolve(target)) || (() => { try { return parseMarkdownFile(target); } catch { return null; } })();
        if (!targetParsed || !new RegExp(`^\\^${anchor.slice(1).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*$`, "m").test(targetParsed.body)) {
          issues.push(`${label}: block ID nao resolvido em '${match[0]}'`);
        }
      }
    }
  }
}

// Wikilink dentro de codigo e exemplo literal, nao uma referencia declarada pelo documento.
// Mascara sem remover quebras de linha para que futuras mensagens possam conservar posicao.
function maskMarkdownCode(body) {
  const lines = body.split(/(?<=\n)/);
  let fence = null;
  const masked = lines.map((line) => {
    const marker = line.match(/^ {0,3}(`{3,}|~{3,})/);
    if (fence) {
      const closes = marker && marker[1][0] === fence.char && marker[1].length >= fence.length;
      if (closes) fence = null;
      return line.replace(/[^\r\n]/g, " ");
    }
    if (marker) {
      fence = { char: marker[1][0], length: marker[1].length };
      return line.replace(/[^\r\n]/g, " ");
    }
    if (/^(?: {4}|\t)/.test(line)) return line.replace(/[^\r\n]/g, " ");
    return line.replace(/(`+)([\s\S]*?)\1/g, (literal) => literal.replace(/[^\r\n]/g, " "));
  });
  return masked.join("");
}

function validateAssertionBlocks(body, file, issues) {
  const label = path.relative(process.cwd(), file).replace(/\\/g, "/");
  const regex = />\s*\[!afirmacao\]\s+(A-[A-Z0-9-]+)/g;
  for (const match of body.matchAll(regex)) {
    const id = match[1];
    const excerpt = body.slice(match.index, match.index + 1400);
    if (!new RegExp(`\\^${id}(?![A-Z0-9-])`).test(excerpt)) {
      issues.push(`${label}: afirmacao ${id} sem block ID correspondente`);
    }
    if (!/\[\[research\/evidencias\/[\s\S]+?\/evidencia\.md(?:#[^\]]+)?\]\]/.test(excerpt)) {
      issues.push(`${label}: afirmacao ${id} sem dossie canonico em research/evidencias`);
    }
  }
}

// A porta. `C-043` acumulou uma auditoria que o contradizia enquanto seguia marcado como
// confirmado — porque nada ligava o parecer ao estado do claim. Aqui a ligacao e mecanica:
// enquanto houver parecer aberto e bloqueante contra a entidade, ela nao passa de
// `validada`. Levantar o bloqueio exige fechar o parecer, nao contorna-lo.
function validateCriticalReviews(projectRoot, issues) {
  const manifesto = path.join(projectRoot, "research", "migracao", "propriedade.md");
  if (!fs.existsSync(manifesto)) return;
  let registros;
  try { registros = parseOwnershipFile(manifesto).records; } catch { return; }
  const abertos = bloqueios(projectRoot);
  if (!abertos.size) return;
  for (const record of registros) {
    if (record.fase !== "migrada") continue;
    const pareceres = bloqueiosDoAlvo(abertos, record.entidade);
    if (!pareceres.length) continue;
    issues.push(`research/migracao/propriedade.md:${record.line}: ${record.entidade} em fase ${record.fase} com parecer bloqueante aberto: ${pareceres.map((p) => p.arquivo).join(", ")}`);
  }
}


// Comparador norma <-> codigo. Compara ENUMERACOES, nunca listas de campo obrigatorio, e a
// restricao e o que torna isto util em vez de ruidoso: campo obrigatorio tem excecao legada
// documentada — 20 das 34 tarefas nasceram antes de `classe`, `prioridade` e
// `criterio_de_morte` existirem, e preenche-los dispara BUNDLE_NOT_READY. Um comparador de
// campos produziria ~60 achados que ninguem pode consertar, e preflight com achado inconsertavel
// vira preflight que ninguem le.
//
// Enumeracao e outra coisa: tem fonte unica no codigo, e divergir dela e defeito da norma. A
// propria `taxonomia/estados.md` ja declara isso — "a lista autoritativa e STATES/NEXT em
// tarefas.js; divergir dela e defeito desta secao".
//
// Nasceu da medicao de 7 divergencias norma<->codigo numa sessao so, todas achadas por leitura
// humana porque nada as comparava.
function enumeracaoDe(texto, marcador) {
  const linha = texto.split(/\r?\n/).find((l) => l.includes(marcador));
  if (!linha) return null;
  const m = linha.match(/<([^>]+)>/);
  return m ? m[1].split("|").map((v) => v.trim()).filter(Boolean) : null;
}

// `classe_defeito` e validada quando PRESENTE, nunca exigida de documento ja escrito. Exigir
// retroativamente daria 18 erros de preflight sobre documentos que ninguem tem autoridade para
// reclassificar — e preflight vermelho por defeito inconsertavel e preflight que ninguem le.
function validateDefectClass(projectRoot, issues) {
  const dir = path.join(projectRoot, "research", "oportunidades");
  if (!fs.existsSync(dir)) return;
  const { CLASSES_DEFEITO } = require("./oportunidades.js");
  for (const nome of fs.readdirSync(dir)) {
    if (!nome.endsWith(".md") || nome.endsWith(".log.md")) continue;
    let meta;
    try { meta = parseMarkdownFile(path.join(dir, nome)).metadata || {}; } catch { continue; }
    const classe = meta.classe_defeito;
    if (classe && !CLASSES_DEFEITO.has(String(classe))) {
      issues.push(`research/oportunidades/${nome}: classe_defeito invalida '${classe}'`);
    }
  }
}

function validateOpportunityReservations(projectRoot, issues) {
  const dir = path.join(projectRoot, "research", "oportunidades");
  if (!fs.existsSync(dir)) return;
  const ledger = path.join(dir, "RESERVAS.jsonl");
  const reservados = new Set();
  if (fs.existsSync(ledger)) {
    const linhas = fs.readFileSync(ledger, "utf8").split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < linhas.length; i += 1) {
      try {
        const entrada = JSON.parse(linhas[i]);
        if (entrada.id) reservados.add(String(entrada.id));
      } catch {
        issues.push(`research/oportunidades/RESERVAS.jsonl:${i + 1}: reserva JSON invalida`);
      }
    }
  }
  for (const nome of fs.readdirSync(dir)) {
    if (!nome.endsWith(".md") || nome.endsWith(".log.md")) continue;
    let meta;
    try { meta = parseMarkdownFile(path.join(dir, nome)).metadata || {}; } catch { continue; }
    if (meta.tipo_documento !== "investigacao.oportunidade") continue;
    const id = String(meta.id || "");
    if (/^OP-\d+$/.test(id) && !reservados.has(id)) {
      issues.push(`research/oportunidades/${nome}: ${id} ausente de RESERVAS.jsonl; oportunidade escrita fora da reserva canonica`);
    }
  }
}

function validateNormVsCode(projectRoot, issues) {
  const ler = (rel) => {
    const p = path.join(projectRoot, rel);
    return fs.existsSync(p) ? fs.readFileSync(p, "utf8") : null;
  };

  // Par 1 — estados.md contra STATES uniao TERMINAL. Comparar so contra STATES daria 3 falsos
  // positivos permanentes (os terminais), que foi o erro da primeira especificacao deste par.
  const estados = ler("research/taxonomia/estados.md");
  const tarefasJs = ler("research/ferramentas/tarefas.js");
  if (estados && tarefasJs) {
    const naNorma = new Set((estados.match(/^`criada[\s\S]*?`/m) || [""])[0]
      .replace(/`/g, "").split("|").map((v) => v.trim()).filter(Boolean));
    const emStates = new Set([
      ...(tarefasJs.match(/const STATES = \[([\s\S]*?)\]/) || ["", ""])[1].match(/"([a-z_]+)"/g) || [],
      ...(tarefasJs.match(/const TERMINAL = new Set\(\[([\s\S]*?)\]\)/) || ["", ""])[1].match(/"([a-z_]+)"/g) || [],
    ].map((v) => v.replace(/"/g, "")));
    if (naNorma.size && emStates.size) {
      const soNorma = [...naNorma].filter((v) => !emStates.has(v));
      const soCodigo = [...emStates].filter((v) => !naNorma.has(v));
      if (soNorma.length) issues.push(`research/taxonomia/estados.md: estado listado na norma e ausente de STATES/TERMINAL: ${soNorma.join(", ")}`);
      if (soCodigo.length) issues.push(`research/taxonomia/estados.md: estado vivo em tarefas.js e ausente da norma: ${soCodigo.join(", ")}`);
    }
  }

  // Papeis: a listagem de arquivos e a fonte. A tabela de FLUXO.md secao 1 e o schema sao projecoes dela.
  const dirPapeis = path.join(projectRoot, "research", "governanca", "papeis");
  const listarPapeis = (dir) => (fs.existsSync(dir)
    ? new Set(fs.readdirSync(dir).filter((f) => f.endsWith(".md") && !f.endsWith(".log.md")).map((f) => f.slice(0, -3)))
    : new Set());
  const papeisReais = listarPapeis(dirPapeis);
  // `papeis/aposentados/` e o cemiterio, e existe por causa de `montador-contexto`: o papel
  // foi absorvido pela etapa 0 de `agente-cientifico` em 2026-08-25, mas 30 tarefas
  // TERMINAIS ja tinham gravado `papel: montador-contexto` na propria `tarefa.md`. Reescrever
  // esses arquivos falsificaria registro datado (`AGENTS.md` §2.4); apagar o papel faria o
  // Par 5 gritar 30 vezes por historia que esta certa. Papel aposentado nao entra nos pares
  // 2 e 3 -- nao pode ser declarado em PAPEIS.md nem no enum do schema, e nenhuma tarefa
  // NOVA pode nascer com ele --, mas continua reconhecido pelo Par 5.
  // DEC-013 (2026-11-28): o arquivo do papel aposentado saiu (texto no commit 348f3182), e a
  // lista passa a vir tambem de `papeis.js`, que ja era quem traduz o nome antigo.
  const papeisAposentados = new Set([
    ...listarPapeis(path.join(dirPapeis, "aposentados")),
    ...Object.keys(require("./papeis").APOSENTADOS),
  ]);

  // Par 2 — a tabela de papeis de `FLUXO.md` secao 1 contra os arquivos de papel. Ate DEC-013
  // a tabela era `PAPEIS.md`. A linha da tabela abre com o papel entre crases e, na coluna
  // seguinte, o wikilink para `research/governanca/papeis/` — e isso que a separa das outras
  // tabelas do arquivo.
  const fluxoMd = ler("research/governanca/FLUXO.md");
  if (fluxoMd && papeisReais.size) {
    const declarados = new Set([...fluxoMd.matchAll(/^\| `([a-z-]+)` \| \[\[research\/governanca\/papeis\//gm)].map((m) => m[1]));
    const soNorma = [...declarados].filter((p) => !papeisReais.has(p));
    const soArquivo = [...papeisReais].filter((p) => !declarados.has(p));
    if (soNorma.length) issues.push(`research/governanca/FLUXO.md: papel declarado sem arquivo em governanca/papeis/: ${soNorma.join(", ")}`);
    if (soArquivo.length) issues.push(`research/governanca/FLUXO.md: papel com arquivo e nao declarado na tabela da secao 1: ${soArquivo.join(", ")}`);
  }

  // Par 3 — o enum de `papel` do schema de tarefa contra os papeis que existem. Este e o par
  // que substituiu "schema contra renderTask": aquele comparava listas de campo, achava zero, e
  // gritaria pelos 20 legados. Este acha divergencia real — o schema declarava 3 de 7 papeis
  // enquanto `papel: diretor` ja rodava em producao.
  const schemaTarefa = ler("research/schemas/tarefa.schema.md");
  if (schemaTarefa && papeisReais.size) {
    const enumPapel = enumeracaoDe(schemaTarefa, "papel:");
    if (enumPapel) {
      const faltando = [...papeisReais].filter((p) => !enumPapel.includes(p));
      const sobrando = enumPapel.filter((p) => !papeisReais.has(p));
      if (faltando.length) issues.push(`research/schemas/tarefa.schema.md: enum de 'papel' nao inclui papel existente: ${faltando.join(", ")}`);
      if (sobrando.length) issues.push(`research/schemas/tarefa.schema.md: enum de 'papel' cita papel inexistente: ${sobrando.join(", ")}`);
    }
  }

  // Par 4 — o enum de `classe` do schema contra CLASSES em tarefas.js.
  if (schemaTarefa && tarefasJs) {
    const enumClasse = enumeracaoDe(schemaTarefa, "classe:");
    const noCodigo = (tarefasJs.match(/const CLASSES = new Set\(\[([\s\S]*?)\]\)/) || ["", ""])[1].match(/"([a-z]+)"/g);
    if (enumClasse && noCodigo) {
      const codigo = noCodigo.map((v) => v.replace(/"/g, ""));
      const dif = [...enumClasse.filter((v) => !codigo.includes(v)), ...codigo.filter((v) => !enumClasse.includes(v))];
      if (dif.length) issues.push(`research/schemas/tarefa.schema.md: enum de 'classe' diverge de CLASSES em tarefas.js: ${dif.join(", ")}`);
    }
  }

  // Par 5 — o valor de `papel` usado nas tarefas vivas contra os papeis que existem. Pega
  // producao, nao so documento: e o que teria mostrado `papel: diretor` fora do enum.
  const raizTarefas = path.join(projectRoot, "research", "tarefas");
  if (fs.existsSync(raizTarefas) && papeisReais.size) {
    for (const dir of fs.readdirSync(raizTarefas).filter((d) => /^T-\d+$/.test(d))) {
      const arquivo = path.join(raizTarefas, dir, "tarefa.md");
      if (!fs.existsSync(arquivo)) continue;
      const papel = (fs.readFileSync(arquivo, "utf8").match(/^papel: (.+)$/m) || [])[1];
      if (papel && !papeisReais.has(papel.trim()) && !papeisAposentados.has(papel.trim())) issues.push(`research/tarefas/${dir}/tarefa.md: papel '${papel.trim()}' nao tem arquivo em governanca/papeis/`);
    }
  }

  // Par 6 — o enum de `estado` de OPORTUNIDADE no schema contra OPPORTUNITY_STATES (a copia
  // de codigo que valida cada arquivo, em `validateOpportunity`) e contra STATES de
  // `oportunidades.js` (a lista que a CLI usa para criar e mutar oportunidades). Os Pares 1-5
  // ja cobriam estado de tarefa, papeis e classe; nenhum cobria estado de OPORTUNIDADE, e foi
  // exatamente essa ausencia que deixou `DEC-006` secao 4 contar "4 pontos" enquanto o
  // inventario de `T-170` achava dezoito superficies, sem nada acusar a divergencia (`T-171`).
  const schemaOportunidade = ler("research/schemas/oportunidade.schema.md");
  if (schemaOportunidade) {
    const enumEstado = enumeracaoDe(schemaOportunidade, "estado:");
    if (enumEstado) {
      const { STATES: estadosCodigoOportunidades } = require("./oportunidades.js");
      const naNorma = new Set(enumEstado);
      const todos = new Set([...naNorma, ...OPPORTUNITY_STATES, ...estadosCodigoOportunidades]);
      for (const estado of todos) {
        const emNorma = naNorma.has(estado);
        const emValidar = OPPORTUNITY_STATES.has(estado);
        const emOportunidades = estadosCodigoOportunidades.has(estado);
        if (emNorma && emValidar && emOportunidades) continue;
        const ausenteDe = [];
        if (!emNorma) ausenteDe.push("schema (research/schemas/oportunidade.schema.md)");
        if (!emValidar) ausenteDe.push("OPPORTUNITY_STATES (validar.js)");
        if (!emOportunidades) ausenteDe.push("STATES (oportunidades.js)");
        issues.push(`estado de oportunidade '${estado}' ausente de: ${ausenteDe.join(", ")}`);
      }
    }
  }
}

function validateResearch(projectRoot) {
  const root = path.join(projectRoot, "research");
  const issues = [];
  const warnings = [];
  const ids = new Map();
  const files = listMarkdownFiles(root, { exclude: ["projecoes", "bundle", "lease", "outbox"] });
  const isentos = caminhosIsentos(projectRoot);
  for (const file of files) {
    let parsed;
    try {
      parsed = parseMarkdownFile(file);
    } catch (error) {
      issues.push(error.message);
      continue;
    }
    const label = path.relative(projectRoot, file).replace(/\\/g, "/");
    if (!parsed.metadata) {
      issues.push(`${label}: documento sem front matter`);
      continue;
    }
    validateMetadata(parsed.metadata, file, issues, isentos);
    validateVerificacaoFormal(parsed.metadata, file, projectRoot, issues);
    validateAssertionBlocks(parsed.body, file, issues);
    if (parsed.metadata.tipo_documento === "investigacao.oportunidade") {
      validateOpportunity(parsed.metadata, parsed.body, file, projectRoot, issues);
    }
    if (parsed.metadata.id) {
      if (ids.has(parsed.metadata.id)) issues.push(`${label}: id duplicado com ${ids.get(parsed.metadata.id)}`);
      else ids.set(parsed.metadata.id, label);
    }
  }
  validateLinksAndBlocks(files, projectRoot, issues, isentos);
  validateHistories(files, projectRoot, issues, warnings);
  validateCodeHeaders(projectRoot, issues);
  const externos = validateExternalSourceRoots(projectRoot, issues, warnings, ids, isentos);
  validateCriticalReviews(projectRoot, issues);
  validateNormVsCode(projectRoot, issues);
  conferirCatraca(projectRoot, issues);
  validateDefectClass(projectRoot, issues);
  validateOpportunityReservations(projectRoot, issues);
  const ownershipPath = path.join(root, "migracao", "propriedade.md");
  if (!fs.existsSync(ownershipPath)) issues.push("research/migracao/propriedade.md: ausente");
  else {
    try {
      validateOwnership(parseOwnershipFile(ownershipPath), projectRoot, { warnings });
    } catch (error) {
      issues.push(...(error.issues || [error.message]));
    }
  }
  const retiredArtifacts = findRetiredDatabaseArtifacts(projectRoot);
  if (retiredArtifacts.length) issues.push(`artefatos SQLite aposentados reapareceram: ${retiredArtifacts.join(", ")}`);
  const packagePath = path.join(projectRoot, "package.json");
  if (fs.existsSync(packagePath) && /better-sqlite3|research:reindex|rebuild_db|sync_registry/.test(fs.readFileSync(packagePath, "utf8"))) {
    issues.push("package.json: dependencia ou comando SQLite aposentado reapareceu");
  }
  return { ok: issues.length === 0, issues, warnings, files: files.length, ids: ids.size, externos };
}

if (require.main === module) {
  const projectRoot = path.resolve(__dirname, "..", "..");
  const result = validateResearch(projectRoot);
  result.warnings.forEach((warning) => console.warn(`[AVISO] ${warning}`));
  if (!result.ok) {
    console.error(`[RESEARCH] FALHOU (${result.issues.length} erro(s))`);
    result.issues.forEach((issue) => console.error(`- ${issue}`));
    process.exitCode = 1;
  } else {
    const suffix = result.warnings.length ? `, ${result.warnings.length} aviso(s)` : "";
    const externos = result.externos ? `, ${result.externos} em fontes-tNNN/` : "";
    console.log(`[RESEARCH] PASSOU: ${result.files} documentos, ${result.ids} IDs${externos}${suffix}`);
  }
}

// `normalizeWikiTarget` foi exportada em 2026-08-26 para o painel de leitura. O comportamento
// nao muda; o que muda e que a lista de raizes de projeto (`research|obsidian|legacy|
// fontes-legadas`) passa a ter UM dono. Copia-la para `painel/servidor.js` repetiria o defeito
// que `lib/legado.js:13-15` documenta — raiz do legado escrita a mao em dois lugares, o rename
// de 425706c mudou um so, e `brain.js` leu o grafo de diretorio inexistente por tres dias
// (OP-317). Wikilink que resolve no portao e nao resolve no painel seria a mesma divergencia.
module.exports = { ALLOWED, AXIOMAS_LEAN_PERMITIDOS, conferirVerificacaoFormal, digestoLean, validateNormVsCode, validateOpportunityReservations, DOCUMENT_TYPES, RELATIONS, STATEMENT_TYPES, SUPPORT_MODES, historyExistsAfterBriefRetry, normalizeWikiTarget, validateResearch };

## research/ferramentas/propriedade.js

// research-meta
// id: research.ferramentas.propriedade
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-09-23
"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const PHASES = new Set([
  "legado",
  "preparada",
  "validada",
  "migrada",
]);

class OwnershipError extends Error {
  constructor(issues) {
    super(`Manifesto de propriedade invalido (${issues.length} erro(s)):\n${issues.join("\n")}`);
    this.name = "OwnershipError";
    this.issues = issues;
  }
}

function normalizeHeader(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "_");
}

function splitTableRow(line) {
  const cells = [];
  let current = "";
  for (let index = 1; index < line.length - 1; index += 1) {
    const character = line[index];
    if (character === "|" && line[index - 1] !== "\\") {
      cells.push(current.trim().replace(/\\\|/g, "|"));
      current = "";
    } else {
      current += character;
    }
  }
  cells.push(current.trim().replace(/\\\|/g, "|"));
  return cells;
}

function parseOwnership(content, source = "research/migracao/propriedade.md") {
  const lines = content.split(/\r?\n/);
  let header = null;
  const records = [];
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index].trim();
    if (!line.startsWith("|") || !line.endsWith("|")) continue;
    const cells = splitTableRow(line);
    if (!header && cells.some((cell) => normalizeHeader(cell) === "entidade")) {
      header = cells.map(normalizeHeader);
      continue;
    }
    if (!header || cells.every((cell) => /^:?-{3,}:?$/.test(cell))) continue;
    if (cells.length !== header.length) continue;
    const record = Object.fromEntries(header.map((key, position) => [key, cells[position]]));
    if (record.entidade && !record.entidade.startsWith("<!--")) {
      record.line = index + 1;
      records.push(record);
    }
  }
  return { source, records };
}

function parseOwnershipFile(filePath) {
  return parseOwnership(fs.readFileSync(filePath, "utf8"), path.resolve(filePath));
}

function resolveInside(projectRoot, relativePath) {
  const root = path.resolve(projectRoot);
  const resolved = path.resolve(root, relativePath || ".");
  const relative = path.relative(root, resolved);
  if (relative.startsWith("..") || path.isAbsolute(relative)) {
    throw new Error(`caminho fora do projeto: ${relativePath}`);
  }
  return resolved;
}

function sha256File(filePath) {
  return crypto.createHash("sha256").update(fs.readFileSync(filePath)).digest("hex");
}

// Em fase `legado` a entidade ainda pertence ao repositorio antigo e muda por rotina:
// o `Hash legado` registra QUANDO o snapshot foi tomado, nao um invariante vivo. A partir
// de `preparada` o snapshot governa a migracao e qualquer deriva e erro.
// Motivo concreto: `obsidian/brain/ROADMAP.md` e a unica escrita que o brain autoriza a
// um agente; com o hash tratado como invariante, cada escrita legitima derrubava o
// preflight de todos os papeis.
function validateOwnership(manifest, projectRoot, options = {}) {
  const warnings = Array.isArray(options.warnings) ? options.warnings : null;
  const issues = [];
  const seen = new Map();
  const researchOwned = new Set(["migrada"]);
  for (const record of manifest.records) {
    const prefix = `${manifest.source}:${record.line}`;
    if (seen.has(record.entidade)) {
      issues.push(`${prefix}: entidade ${record.entidade} duplicada (linha ${seen.get(record.entidade)})`);
      continue;
    }
    seen.set(record.entidade, record.line);
    if (!PHASES.has(record.fase)) issues.push(`${prefix}: fase desconhecida '${record.fase}'`);
    if (!new Set(["obsidian", "research"]).has(record.origem_atual)) {
      issues.push(`${prefix}: origem_atual deve ser obsidian ou research`);
    }
    const expectedOrigin = researchOwned.has(record.fase) ? "research" : "obsidian";
    if (PHASES.has(record.fase) && record.origem_atual !== expectedOrigin) {
      issues.push(`${prefix}: fase ${record.fase} exige origem_atual ${expectedOrigin}`);
    }
    if (record.destino) {
      let destination;
      try {
        destination = resolveInside(projectRoot, record.destino.replace(/`/g, ""));
      } catch (error) {
        issues.push(`${prefix}: ${error.message}`);
      }
      if (destination && record.fase !== "legado" && !fs.existsSync(destination)) {
        issues.push(`${prefix}: equivalente/destino nao existe: ${record.destino}`);
      }
    } else if (record.fase !== "legado") {
      issues.push(`${prefix}: destino obrigatorio para fase ${record.fase}`);
    }
    // T-186 (RES-T-136 secao 2.2): ate aqui so havia paridade — uma linha podia largar as
    // duas colunas juntas, em qualquer fase, e a proveniencia deixava de ser conferida sem
    // mudar norma nenhuma, so editando o ledger. Agora as duas sao obrigatorias em toda fase.
    // Quem um dia quiser trocar a conferencia (corpo da linhagem, objeto do git) troca AQUI
    // antes de largar a coluna, e nao depois.
    const faltando = ["origem_legada", "hash_legado"].filter((campo) => !record[campo]);
    if (faltando.length) {
      issues.push(`${prefix}: ${faltando.join(" e ")} ausente(s); origem_legada e hash_legado sao obrigatorios em toda fase (fase ${record.fase})`);
    }
    if (record.origem_legada && record.hash_legado) {
      try {
        const legacy = resolveInside(projectRoot, record.origem_legada.replace(/`/g, ""));
        if (!fs.existsSync(legacy)) issues.push(`${prefix}: origem legada nao existe`);
        else if (sha256File(legacy) !== record.hash_legado) {
          const message = `${prefix}: origem legada mudou depois do hash registrado`;
          if (record.fase !== "legado") issues.push(message);
          else if (warnings) warnings.push(`${message} (fase legado: esperado, snapshot desatualizado)`);
        }
      } catch (error) {
        issues.push(`${prefix}: ${error.message}`);
      }
    }
  }
  if (issues.length) throw new OwnershipError(issues);
  return manifest;
}

function ownershipByEntity(manifest) {
  return new Map(manifest.records.map((record) => [record.entidade, record]));
}

module.exports = {
  OwnershipError,
  PHASES,
  ownershipByEntity,
  parseOwnership,
  parseOwnershipFile,
  resolveInside,
  sha256File,
  validateOwnership,
};

// T-186: bloco exigido pelo portao da outbox (`require.main`). Nao muda nada para quem importa
// o modulo. Uso: node propriedade-corrigido.js <propriedade.md> <raiz do projeto>
if (require.main === module) {
  const [manifesto, raiz] = process.argv.slice(2);
  if (!manifesto || !raiz) { console.error("uso: <propriedade.md> <raiz do projeto>"); process.exit(2); }
  const warnings = [];
  try {
    const m = validateOwnership(parseOwnershipFile(manifesto), raiz, { warnings });
    console.log(JSON.stringify({ ok: true, linhas: m.records.length, warnings }, null, 2));
  } catch (error) {
    console.log(JSON.stringify({ ok: false, issues: error.issues || [error.message], warnings }, null, 2));
    process.exit(1);
  }
}

## research/ferramentas/painel/servidor.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.painel.servidor
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-26
// atualizado_em: 2026-09-07
//
// Servidor do painel de leitura. `node:http` puro, zero dependencia: `package.json` nao tem
// `dependencies` nem `devDependencies`, e a primeira dependencia do projeto nao vai ser para
// servir arquivo estatico.
//
// SO LEITURA, e isso e regra e nao configuracao: nao existe rota de escrita, nao existe
// `writeFileSync` neste arquivo. Escrita canonica tem ator, rito e ferramenta propria, e um
// segundo caminho de escrita seria o dual-write que o principio 7 de `research/MANIFESTO.md`
// proibe.
//
// Porta 3100 porque a 3000 e do app (`server.js:9`), com a mesma queda de `EADDRINUSE` de
// `server.js:113-125`. E padrao copiado e nao importado: `server.js` NAO tem `module.exports`.
//
// --- tres regras que vieram de defeito medido em outro lugar deste repositorio -------------
//
// A. TODA resposta JSON carrega `geracao`, e toda LISTA carrega `completo:false` mais as raizes
//    excluidas — permanentemente, nao so quando algo quebra. `brain.js:20-40` registra a
//    medicao que forcou isto: com `legacy/` ausente, `caminhoLegado` cai para
//    `fontes-legadas/brain`, que EXISTE, entao o `existsSync` de guarda nunca dispara e as
//    rotas respondem 200 com lista PARCIAL — `/api/brain/claims/C-001/doc` devolvia 9 dos 11
//    documentos. A frase de la e a regra daqui: "Lista parcial servida como 200 e pior que
//    lista vazia: quem consome nao tem como saber que falta algo." O painel exclui de
//    proposito 4 raizes, os `.log.md` e dois diretorios orfaos; portanto ele SEMPRE serve lista
//    parcial, e portanto sempre diz isso.
//
// B. TODA visao carrega o aviso de projecao. `projetar.js:327` estampa
//    `GERADO AUTOMATICAMENTE. Nao editar; nao e fonte cientifica.` em toda projecao do
//    projeto. O painel e uma projecao do acervo — logo se declara, no campo `aviso` do JSON e
//    no cabecalho da pagina. Projecao que nao se declara e a que alguem edita achando que e
//    fonte, e projecao divergente e DEFEITO pelo `MANIFESTO.md` §4.
//
// C. A guarda de caminho e `path.relative` mais teste de `..`/absoluto, como
//    `validar.js:441-442`. NAO e a guarda de `server.js:93`, que faz
//    `filePath.startsWith(publicDir)` e por isso aceita `publicX/` como se fosse `public/`:
//    prefixo de STRING nao e prefixo de CAMINHO. Alem da guarda, o que sai por `/raw/` passa
//    por uma lista fechada de raizes servivies — `node_modules/` e `.git/` estao dentro da raiz
//    do projeto e nao tem nada que ser lidos por aqui.
"use strict";

const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");

const indice = require("./indice");
const quadro = require("./quadro");
const atividade = require("./atividade");
const buscaLiteral = require("../busca-literal");
const { renderizar } = require("./markdown");
const { parseMarkdown } = require("../metadata");
const { normalizeWikiTarget } = require("../validar");

const RAIZ_PADRAO = path.resolve(__dirname, "..", "..", "..");
const PUBLICO = path.join(__dirname, "publico");
const PORTA_PADRAO = Number(process.env.PORTA_PAINEL) || 3100;
const AVISO = "GERADO AUTOMATICAMENTE. Nao editar; nao e fonte cientifica.";

// Lista FECHADA. `research/` e o acervo; `fontes-legadas/` entra porque a queda de wikilink
// legado resolve para la (ver `resolverLinkDe`), e servir o alvo de um link que o proprio
// painel declarou resolvido e o minimo. Qualquer outra raiz do projeto — `node_modules/`,
// `.git/`, `primesieve_src/` — fica fora por omissao, que e o default certo.
const RAIZES_SERVIVEIS = ["research", "fontes-legadas"];

const LIMITE_PADRAO = 50;
const LIMITE_MAX = 500;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".csv": "text/csv; charset=utf-8",
  ".tex": "text/plain; charset=utf-8",
  ".py": "text/plain; charset=utf-8",
  ".c": "text/plain; charset=utf-8",
};

// A lista de exclusoes e DERIVADA das constantes do indice, nunca reescrita. Duas listas com o
// mesmo proposito e o defeito de `lib/legado.js:13-15`: a raiz do legado estava escrita a mao
// em dois lugares, o rename de 425706c mudou um so, e `brain.js` leu o grafo de diretorio
// inexistente por tres dias (OP-317). Aqui o preco de divergir seria o painel anunciar como
// excluido algo que ele indexa, ou o contrario.
const EXCLUIDOS_DECLARADOS = [
  ...indice.EXCLUIDOS.map((dir) => `research/**/${dir}/`),
  ...indice.ORFAOS.map((dir) => `${dir}/`),
  `**/*${indice.SUFIXO_LOG}`,
  "**/*.tmp-*",
];

function posix(valor) {
  return String(valor).replace(/\\/g, "/");
}

function sob(raizBase, bruto) {
  const pedido = String(bruto == null ? "" : bruto);
  if (!pedido.trim()) return null;
  const absoluto = path.resolve(raizBase, pedido);
  const rel = path.relative(raizBase, absoluto);
  if (!rel || rel.startsWith("..") || path.isAbsolute(rel)) return null;
  return { absoluto, rel: posix(rel) };
}

function noAcervo(rel) {
  return RAIZES_SERVIVEIS.some((raiz) => rel === raiz || rel.startsWith(`${raiz}/`));
}

function arquivoExiste(absoluto) {
  try { return fs.statSync(absoluto).isFile(); } catch { return false; }
}

function enviarJson(req, res, status, payload, etag) {
  const cabecalho = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-cache" };
  if (etag && status === 200) {
    cabecalho.ETag = etag;
    // 304 SEM CORPO. Um 304 com corpo e pior que nenhum cache: o cliente descarta o corpo e o
    // servidor pagou a serializacao inteira do JSON a toa.
    if (req.headers["if-none-match"] === etag) {
      res.writeHead(304, cabecalho);
      res.end();
      return;
    }
  }
  const corpo = Buffer.from(JSON.stringify(payload), "utf8");
  cabecalho["Content-Length"] = corpo.length;
  res.writeHead(status, cabecalho);
  res.end(req.method === "HEAD" ? undefined : corpo);
}

function enviarArquivo(req, res, absoluto, opcoes = {}) {
  let st;
  try { st = fs.statSync(absoluto); } catch { st = null; }
  if (!st || !st.isFile()) {
    enviarJson(req, res, 404, { erro: "ARQUIVO_INEXISTENTE", caminho: opcoes.rotulo || null, aviso: AVISO, geracao: indice.geracao() });
    return;
  }
  const etag = `W/"${st.mtimeMs}-${st.size}"`;
  const cabecalho = {
    "Content-Type": MIME[path.extname(absoluto).toLowerCase()] || "application/octet-stream",
    "Cache-Control": "no-cache",
    ETag: etag,
  };
  if (req.headers["if-none-match"] === etag) {
    res.writeHead(304, cabecalho);
    res.end();
    return;
  }
  const corpo = fs.readFileSync(absoluto);
  cabecalho["Content-Length"] = corpo.length;
  res.writeHead(200, cabecalho);
  res.end(req.method === "HEAD" ? undefined : corpo);
}

// O resolvedor injetado no renderizador. A resolucao de wikilink e a de `normalizeWikiTarget`
// (`validar.js:422`) e nao uma copia: o portao e o painel tem de concordar sobre o que resolve,
// senao o painel pinta de quebrado um link que `npm run research:validate` aceita.
//
// UM passo a mais que o validador nao da: se o alvo cai em `legacy/` e nao existe, tenta
// `fontes-legadas/`. Medido em 2026-08-26 sobre os 18 labs — `legacy/` nao existe mais nesta
// arvore, e os 18 `origem_legada` apontam para la; a queda recupera 10 deles em
// `fontes-legadas/`, e os 8 restantes (`labs_archive/caminho_B/`,
// `labs_archive/ecdlp_orbit_investigation/`, `labs/p007_lei_parabolica_r3/`,
// `labs_archive/ramsey_isomorfismo_5v/`, `labs_archive/ramsey_paley_clique/`,
// `labs_archive/relacao_primo_quadrado_avancado/`, `labs/survey_3_faces_crt/`,
// `labs/unificacao_fine_structure_alpha/`) nao tem copia e recebem o motivo
// `RAIZ_LEGADA_EXCLUIDA` — que diz POR QUE nao resolve, em vez de mentir "inexistente".
function resolverLinkDe(raiz, arquivoAbsoluto) {
  return (alvoBruto, ancora) => {
    const bruto = String(alvoBruto == null ? "" : alvoBruto).trim();
    const destino = bruto ? normalizeWikiTarget(arquivoAbsoluto, bruto, raiz) : arquivoAbsoluto;
    if (!destino) return { resolvido: false, motivo: "FORA_DA_RAIZ" };
    const dentro = sob(raiz, path.relative(raiz, destino));
    if (!dentro) return { resolvido: false, motivo: "FORA_DA_RAIZ" };

    let rel = dentro.rel;
    let existe = arquivoExiste(dentro.absoluto);
    if (!existe && rel.startsWith("legacy/")) {
      const alternativo = rel.replace(/^legacy\//, "fontes-legadas/");
      if (arquivoExiste(path.join(raiz, alternativo))) {
        rel = alternativo;
        existe = true;
      } else {
        return { resolvido: false, motivo: "RAIZ_LEGADA_EXCLUIDA" };
      }
    }
    if (!existe) return { resolvido: false, motivo: "ARQUIVO_INEXISTENTE" };
    if (!noAcervo(rel)) return { resolvido: false, motivo: "FORA_DA_RAIZ" };

    const fragmento = ancora ? `#${encodeURIComponent(String(ancora).replace(/^\^/, ""))}` : "";
    return { resolvido: true, href: `/raw/${rel.split("/").map(encodeURIComponent).join("/")}${fragmento}` };
  };
}

function lerDocumento(raiz, rel) {
  const absoluto = path.join(raiz, rel);
  const st = fs.statSync(absoluto);
  const bruto = fs.readFileSync(absoluto, "utf8");
  let metadata = null;
  let corpo = bruto;
  const avisos = [];
  try {
    const lido = parseMarkdown(bruto, rel);
    metadata = lido.metadata;
    corpo = lido.body;
  } catch (falha) {
    // Documento com YAML invalido continua LEGIVEL, degradado e com o motivo a vista. Lancar
    // aqui repetiria OP-197, onde uma excecao de `parseMarkdownFile` abortou o build inteiro
    // em vez de virar uma referencia nao resolvida.
    avisos.push(`frontmatter nao pode ser lido: ${falha && falha.message ? falha.message : falha}`);
  }
  const render = renderizar(corpo, {
    caminhoDoArquivo: absoluto,
    resolverLink: resolverLinkDe(raiz, absoluto),
    nivelBaseHeading: 2,
  });
  return { st, metadata, avisos: [...avisos, ...render.avisos], html: render.html, ancoras: render.ancoras };
}

function rotaIndice(ctx, req, res) {
  const est = indice.estatisticas();
  enviarJson(req, res, 200, {
    geracao: est.geracao,
    total: est.total,
    porTipo: est.porTipo,
    degradados: est.degradados,
    ms: est.ms,
    heapBytes: est.heapBytes,
    completo: false,
    excluidos: EXCLUIDOS_DECLARADOS,
    aviso: AVISO,
  }, `W/"idx-${est.geracao}"`);
}

// A BUSCA NO CORPO. Ate 2026-09-07 o painel so casava `caminho`, `id` e `titulo`, e servia o
// zero como "nenhum documento no filtro". Medido no acervo vivo naquele dia: `SIGABRT` dava 0
// com 4 documentos no disco, `engine_sha256` 0 com 6, `controle positivo` 1 com 128. O rotulo
// honesto existia no `placeholder` do campo — e sumia justamente quando alguem digitava.
//
// Esse zero e a falha que `busca-literal.js` foi escrita para eliminar (OP-598, OP-599, OP-606,
// promovida por T-152). O painel era o ultimo lugar do fluxo que ainda o emitia. Aqui ele passa
// a vir com o mesmo ATESTADO que a ferramenta exige de qualquer outro consumidor: `buscar()`
// nao devolve zero sem reencontrar um controle positivo com o mesmo motor, no mesmo corpus.
//
// MOTOR FIXO EM `node`, e nao `auto`. Medido: `auto` resolve aqui para `rg-harness`, um ripgrep
// embutido no executavel do Claude Code, e o cabecalho da propria ferramenta chama esse caminho
// de "rota FRAGIL: o caminho e versionado e some quando o harness atualizar". Um servidor que
// fica de pe por dias nao pode ter a busca amarrada ao numero de versao de outro programa. O
// motor `node` nao lanca processo nenhum e custa ~600 ms no acervo de hoje.
//
// O CORPUS e o do indice, e nao a raiz `research/`: assim todo acerto e um documento que a visao
// Documento consegue abrir. Buscar em `bundle/` e `outbox/` acharia texto atras de porta que o
// painel nao tem.
const BUSCA_MIN = 3;
const BUSCA_TETO_HITS = 4000;
const BUSCA_MAX_LINHAS_POR_DOC = 3;

// Memo de UMA consulta. A varredura custa ~600 ms e paginar o resultado a repetiria inteira; a
// chave leva a geracao, entao acervo que muda invalida sozinho.
let memoBusca = null;

function agruparHits(hits, indexadas) {
  const porDoc = new Map();
  for (const h of hits) {
    if (!porDoc.has(h.arquivo)) porDoc.set(h.arquivo, { caminho: h.arquivo, linhas: [], total_linhas: 0 });
    const doc = porDoc.get(h.arquivo);
    doc.total_linhas += 1;
    // So as primeiras linhas de cada documento: um documento com 200 acertos nao pode empurrar
    // os outros para fora da tela. `total_linhas` continua dizendo quantas existem.
    if (doc.linhas.length < BUSCA_MAX_LINHAS_POR_DOC) doc.linhas.push({ linha: h.linha, trecho: h.trecho });
  }
  return [...porDoc.values()].map((doc) => {
    const e = indexadas.get(doc.caminho);
    return { ...doc, id: e ? e.id : null, tipo: e ? e.tipo : null, titulo: e ? e.titulo : null };
  }).sort((a, b) => b.total_linhas - a.total_linhas || a.caminho.localeCompare(b.caminho));
}

function rotaBusca(ctx, req, res, url) {
  const q = (url.searchParams.get("q") || "").trim();
  const { limite, offset } = limiteDe(url);

  // Piso de 3 caracteres: `a` casa 211.557 linhas neste acervo, e a resposta util para isso e
  // "restrinja", nao meio megabyte de JSON.
  if (q.length < BUSCA_MIN) {
    return enviarJson(req, res, 400, { erro: `a busca no corpo exige ao menos ${BUSCA_MIN} caracteres` });
  }

  const chave = `${indice.geracao()}|${q}`;
  if (!memoBusca || memoBusca.chave !== chave) {
    const indexadas = new Map(indice.todas().map((e) => [e.caminho, e]));
    try {
      const r = buscaLiteral.buscar({
        termos: [q], arquivos: [...indexadas.keys()], fixo: true, ignorarCaso: true,
        projectRoot: ctx.raiz, motor: "node", maxHits: BUSCA_TETO_HITS,
      });
      memoBusca = { chave, documentos: agruparHits(r.hits, indexadas), r };
    } catch (erro) {
      // As excecoes de `buscar` NAO sao falha do servidor: sao a ferramenta se recusando a
      // afirmar o que nao pode. Cada uma vira a frase que o leitor precisa, e nunca um 500 —
      // 500 diria "o painel quebrou" onde o certo e "esta pergunta nao foi respondida".
      const porCodigo = {
        HITS_ACIMA_DO_TETO: [400, `'${q}' aparece em mais de ${BUSCA_TETO_HITS} linhas: restrinja o termo`],
        CONTROLE_IMPOSSIVEL: [409, "zero ocorrencias, mas nenhum controle positivo pode ser derivado: a ausencia NAO foi estabelecida"],
        CONTROLE_FALHOU: [409, "zero ocorrencias e o controle positivo nao reapareceu: o instrumento nao leu o corpus, e o zero nao vale como ausencia"],
        CORPUS_ILEGIVEL: [409, "zero ocorrencias sobre corpus com arquivo que nao decodifica como UTF-8: isso nao e ausencia"],
      };
      const par = porCodigo[erro.code] || [500, `falha na busca: ${erro.message}`];
      return enviarJson(req, res, par[0], { erro: par[1], codigo: erro.code || null });
    }
  }

  const documentos = memoBusca.documentos;
  const r = memoBusca.r;
  enviarJson(req, res, 200, envelope({
    consulta: q,
    documentos: documentos.slice(offset, offset + limite),
    total: documentos.length,
    total_linhas: r.total_hits,
    offset,
    limite,
    motor: r.motor,
    arquivos_varridos: r.arquivos_varridos,
    arquivos_ilegiveis: r.arquivos_ilegiveis,
    // O atestado so existe quando o resultado e ZERO — e e exatamente ai que ele importa.
    controle_positivo: r.controle_positivo,
    conclusao: r.conclusao,
  }), etagDe(`busca|${q}|${limite}|${offset}`));
}

function rotaEntidades(ctx, req, res, url) {
  const tipo = (url.searchParams.get("tipo") || "").trim();
  const q = (url.searchParams.get("q") || "").trim().toLowerCase();
  const limiteBruto = Number(url.searchParams.get("limite"));
  const offsetBruto = Number(url.searchParams.get("offset"));
  const limite = Number.isFinite(limiteBruto) && limiteBruto > 0 ? Math.min(Math.floor(limiteBruto), LIMITE_MAX) : LIMITE_PADRAO;
  const offset = Number.isFinite(offsetBruto) && offsetBruto > 0 ? Math.floor(offsetBruto) : 0;

  let itens = tipo ? indice.porTipo(tipo) : indice.todas();
  if (q) {
    itens = itens.filter((e) => `${e.caminho} ${e.id || ""} ${e.titulo || ""}`.toLowerCase().includes(q));
  }
  itens = itens.slice().sort((a, b) => a.caminho.localeCompare(b.caminho));
  const total = itens.length;
  const pagina = itens.slice(offset, offset + limite).map((e) => ({
    caminho: e.caminho,
    id: e.id,
    tipo: e.tipo,
    titulo: e.titulo,
    estado_documental: e.estado_documental,
    mtimeMs: e.mtimeMs,
    size: e.size,
    erro: e.erro,
  }));

  // O ETag desta rota leva a consulta ALEM da geracao. `W/"idx-<geracao>"` sozinho seria o
  // mesmo validador para `?tipo=operacao.tarefa` e `?tipo=investigacao.lab`, e a representacao
  // e outra — validador que nao muda quando a representacao muda e cache errado, nao cache.
  const chave = `${tipo}|${q}|${limite}|${offset}`;
  const etag = `W/"idx-${indice.geracao()}-${Buffer.from(chave, "utf8").toString("base64url")}"`;

  enviarJson(req, res, 200, {
    itens: pagina,
    total,
    offset,
    limite,
    geracao: indice.geracao(),
    completo: false,
    excluidos: EXCLUIDOS_DECLARADOS,
    aviso: AVISO,
  }, etag);
}

// ETag de rota filtrada. `W/"idx-<geracao>"` sozinho seria o MESMO validador para
// `?status=bloqueada` e `?status=concluida`, e a representacao e outra — validador que nao
// muda quando a representacao muda e cache errado, nao cache. Mesma razao de `rotaEntidades`.
//
// `geracaoDados` existe por causa do stale-while-revalidate dos memos: enquanto a
// reconstrucao de fundo trabalha, o corpo servido e o da geracao ANTERIOR mais o rotulo
// `renovando:true` — e quando ela termina, a MESMA geracao do indice passa a servir o corpo
// fresco sem rotulo. Se o validador fosse so `idx-<geracao atual>`, o cliente que recebeu o
// corpo velho levaria 304 no corpo novo: o sufixo `-r<atual>` separa as duas representacoes.
function etagDe(consulta, geracaoDados) {
  const atual = indice.geracao();
  const g = geracaoDados === undefined ? atual : geracaoDados;
  const base = g === atual ? `idx-${g}` : `idx-${g}-r${atual}`;
  if (!consulta) return `W/"${base}"`;
  return `W/"${base}-${Buffer.from(consulta, "utf8").toString("base64url")}"`;
}

// O rotulo de frescor que acompanha todo dado vindo dos memos stale-while-revalidate.
// `renovando:true` significa: este corpo veio do memo da geracao `geracao_dados`, e uma
// reconstrucao esta em voo. Dado velho SEM este rotulo seria a mesma mentira de lista
// parcial servida como completa (`brain.js:20-40`), so que no eixo do tempo.
function frescorDe(geracaoDados) {
  return { geracao_dados: geracaoDados, renovando: geracaoDados !== indice.geracao() };
}

// O envelope de TODA lista deste painel: `geracao`, `aviso` de projecao, `completo:false` e as
// raizes excluidas. Nao e cerimonia — e a regra A do cabecalho deste arquivo, e a unica coisa
// que impede a lista parcial de 200 (a licao de `brain.js:20-40`) de passar por lista inteira.
function envelope(extra) {
  return {
    ...extra,
    geracao: indice.geracao(),
    completo: false,
    excluidos: EXCLUIDOS_DECLARADOS,
    aviso: AVISO,
  };
}

// A home. Devolve o processo inteiro em colunas de estado, na ordem canonica que `tarefas.js`
// declara — nao numa ordem escolhida aqui. E a primeira rota que a pagina bate.
function rotaQuadro(ctx, req, res) {
  const q = quadro.montarQuadro(ctx.raiz);
  enviarJson(req, res, 200, envelope({ ...q, ...frescorDe(q.geracao) }), etagDe(null, q.geracao));
}

function limiteDe(url) {
  const bruto = Number(url.searchParams.get("limite"));
  const off = Number(url.searchParams.get("offset"));
  return {
    limite: Number.isFinite(bruto) && bruto > 0 ? Math.min(Math.floor(bruto), LIMITE_MAX) : LIMITE_MAX,
    offset: Number.isFinite(off) && off > 0 ? Math.floor(off) : 0,
  };
}

function rotaTarefas(ctx, req, res, url) {
  const filtros = {
    status: (url.searchParams.get("status") || "").trim(),
    papel: (url.searchParams.get("papel") || "").trim(),
    lab: (url.searchParams.get("lab") || "").trim(),
    classe: (url.searchParams.get("classe") || "").trim(),
  };
  const todas = quadro.filtrarTarefas(ctx.raiz, filtros);
  const { limite, offset } = limiteDe(url);
  const ordem = ordemDe(url);
  const ordenadas = quadro.ordenarItens(todas, ordem.chave, ordem.desc);
  const consulta = `tarefas|${filtros.status}|${filtros.papel}|${filtros.lab}|${filtros.classe}|${limite}|${offset}|${ordem.chave}|${ordem.desc ? "d" : "a"}`;
  enviarJson(req, res, 200, envelope({
    itens: ordenadas.slice(offset, offset + limite),
    total: todas.length,
    offset,
    limite,
    filtros,
    ordem: { vivos: quadro.VIVOS, laterais: quadro.LATERAIS, terminais: quadro.TERMINAIS },
    // As facetas saem do UNIVERSO e nao da pagina filtrada: um `<select>` montado sobre o
    // resultado ja filtrado perde toda opcao que zeraria a lista, e quem esta filtrando fica
    // sem como voltar. Contagem por valor junto, que e o que faz a opcao valer o clique.
    facetas: quadro.facetas(quadro.coletar(ctx.raiz).tarefas, ["status", "papel", "lab", "classe"]),
    degradadas: todas.filter((t) => t.erro).length,
  }), etagDe(consulta));
}

/* A ordem vem da URL e e aplicada ANTES do `slice`. Ver `quadro.ordenarItens`: com 512
   oportunidades e teto de 500, ordenar depois de fatiar escondia 12 itens em silencio. */
function ordemDe(url) {
  return {
    chave: (url.searchParams.get("ordenar") || "").trim(),
    desc: url.searchParams.get("desc") === "1",
  };
}

function rotaOportunidades(ctx, req, res, url) {
  const filtros = {
    estado: (url.searchParams.get("estado") || "").trim(),
    tipo: (url.searchParams.get("tipo") || "").trim(),
    classe_defeito: (url.searchParams.get("classe_defeito") || "").trim(),
    papel_alvo: (url.searchParams.get("papel_alvo") || "").trim(),
  };
  const todas = quadro.filtrarOportunidades(ctx.raiz, filtros);
  const { limite, offset } = limiteDe(url);
  const ordem = ordemDe(url);
  const ordenadas = quadro.ordenarItens(todas, ordem.chave, ordem.desc);
  const consulta = `ops|${filtros.estado}|${filtros.tipo}|${filtros.classe_defeito}|${filtros.papel_alvo}|${limite}|${offset}|${ordem.chave}|${ordem.desc ? "d" : "a"}`;
  enviarJson(req, res, 200, envelope({
    itens: ordenadas.slice(offset, offset + limite),
    total: todas.length,
    offset,
    limite,
    filtros,
    ordem: quadro.ORDEM_OPORTUNIDADE,
    facetas: quadro.facetas(quadro.coletar(ctx.raiz).oportunidades, ["estado", "tipo", "classe_defeito", "papel_alvo"]),
  }), etagDe(consulta));
}

function rotaLabs(ctx, req, res) {
  const itens = quadro.coletar(ctx.raiz).labs;
  enviarJson(req, res, 200, envelope({
    itens,
    total: itens.length,
    ordem: quadro.ORDEM_LAB,
    // Lab aberto com zero tarefa viva e o gatilho do diretor (`labs.semTarefaViva`). O painel
    // conta aqui para que a tela nao precise reimplementar a pergunta.
    sem_tarefa_viva: itens.filter((l) => (l.estado_lab === "aberta" || l.estado_lab === "em_curso") && l.tarefas_vivas === 0).length,
  }), etagDe("labs"));
}

// AS EVIDENCIAS. Quatro filtros, e nenhum deles e `estado_documental`: medido 2026-09-01, os
// 79 dossies estao TODOS em `em_revisao`. Um controle que nunca separa nada ocupa a mesma
// largura de um que separa, e ensina o leitor a desconfiar dos outros tres.
//
// `semClassificacao` vai no envelope em vez de virar numero escrito na tela: o acervo cresce
// ~490 .md/dia e contagem fixa se falsifica sozinha.
function rotaEvidencias(ctx, req, res, url) {
  const filtros = {
    rigor: (url.searchParams.get("rigor") || "").trim(),
    estado_epistemico: (url.searchParams.get("estado_epistemico") || "").trim(),
    tipo_enunciado: (url.searchParams.get("tipo_enunciado") || "").trim(),
    originalidade: (url.searchParams.get("originalidade") || "").trim(),
  };
  const todas = quadro.filtrarEvidencias(ctx.raiz, filtros);
  const { limite, offset } = limiteDe(url);
  const ordem = ordemDe(url);
  const ordenadas = quadro.ordenarItens(todas, ordem.chave, ordem.desc);
  const acervo = quadro.coletar(ctx.raiz).evidencias;
  enviarJson(req, res, 200, envelope({
    itens: ordenadas.slice(offset, offset + limite),
    total: todas.length,
    offset,
    limite,
    filtros,
    ordem: quadro.ORDEM_RIGOR,
    semClassificacao: acervo.filter((e) => e.rigor === quadro.SEM_ESTADO).length,
    facetas: quadro.facetas(acervo, ["rigor", "estado_epistemico", "tipo_enunciado", "originalidade"]),
  }), etagDe(`evidencias|${filtros.rigor}|${filtros.estado_epistemico}|${filtros.tipo_enunciado}|${filtros.originalidade}|${limite}|${offset}|${ordem.chave}|${ordem.desc ? "d" : "a"}`));
}

function rotaRevisoes(ctx, req, res, url) {
  const filtros = {
    estado: (url.searchParams.get("estado") || "").trim(),
    severidade: (url.searchParams.get("severidade") || "").trim(),
  };
  const todas = quadro.filtrarRevisoes(ctx.raiz, filtros);
  const { limite, offset } = limiteDe(url);
  const ordem = ordemDe(url);
  const ordenadas = quadro.ordenarItens(todas, ordem.chave, ordem.desc);
  enviarJson(req, res, 200, envelope({
    itens: ordenadas.slice(offset, offset + limite),
    total: todas.length,
    offset,
    limite,
    filtros,
    ordem: quadro.ORDEM_SEVERIDADE,
    facetas: quadro.facetas(quadro.coletar(ctx.raiz).revisoes, ["estado", "severidade"]),
  }), etagDe(`revisoes|${filtros.estado}|${filtros.severidade}|${limite}|${offset}|${ordem.chave}|${ordem.desc ? "d" : "a"}`));
}

function rotaZeladoria(ctx, req, res) {
  const itens = quadro.coletar(ctx.raiz).zeladoria;
  enviarJson(req, res, 200, envelope({
    itens,
    total: itens.length,
    ordem: quadro.ORDEM_ZELADORIA,
  }), etagDe("zeladoria"));
}

/* O feed nao le nada novo: eventos ja estao no indice, e os `.log.md` sao lidos por
   `historico.readEntries`, a mesma funcao que o resto do projeto usa. Zero estrutura nova. */
function rotaAtividade(ctx, req, res, url) {
  const q = url.searchParams;
  const filtros = {
    raiz: ctx.raiz,
    fonte: q.get("fonte") || "",
    quem: q.get("quem") || "",
    tipo: q.get("tipo") || "",
    alvo: q.get("alvo") || "",
    desde: q.get("desde") || "",
    limite: q.get("limite"),
    offset: q.get("offset"),
  };
  const p = atividade.pagina(filtros);
  enviarJson(req, res, 200, envelope(p), etagDe(
    `atividade|${filtros.fonte}|${filtros.quem}|${filtros.tipo}|${filtros.alvo}|${filtros.desde}|${p.limite}|${p.offset}`));
}

function rotaDocumento(ctx, req, res, url) {
  const pedido = url.searchParams.get("caminho");
  const alvo = sob(ctx.raiz, pedido);
  if (!alvo || !noAcervo(alvo.rel)) {
    enviarJson(req, res, 403, {
      erro: alvo ? "FORA_DO_ACERVO" : "FORA_DA_RAIZ",
      caminho: pedido,
      raizes: RAIZES_SERVIVEIS,
      geracao: indice.geracao(),
      aviso: AVISO,
    });
    return;
  }
  if (!alvo.rel.endsWith(".md")) {
    enviarJson(req, res, 415, { erro: "NAO_E_MARKDOWN", caminho: alvo.rel, geracao: indice.geracao(), aviso: AVISO });
    return;
  }
  if (!arquivoExiste(alvo.absoluto)) {
    enviarJson(req, res, 404, { erro: "ARQUIVO_INEXISTENTE", caminho: alvo.rel, geracao: indice.geracao(), aviso: AVISO });
    return;
  }

  const doc = lerDocumento(ctx.raiz, alvo.rel);
  const etag = `W/"${doc.st.mtimeMs}-${doc.st.size}"`;
  if (req.headers["if-none-match"] === etag) {
    res.writeHead(304, { ETag: etag, "Cache-Control": "no-cache" });
    res.end();
    return;
  }

  const companheiro = indice.logDe(alvo.rel);
  let historico = null;
  if (companheiro) {
    const abs = path.join(ctx.raiz, companheiro.caminho);
    const render = renderizar(companheiro.corpo, {
      caminhoDoArquivo: abs,
      resolverLink: resolverLinkDe(ctx.raiz, abs),
      nivelBaseHeading: 3,
    });
    historico = {
      caminho: companheiro.caminho,
      metadata: companheiro.metadata,
      html: render.html,
      avisos: render.avisos,
      mtimeMs: companheiro.mtimeMs,
      size: companheiro.size,
      erro: companheiro.erro,
    };
  }

  enviarJson(req, res, 200, {
    caminho: alvo.rel,
    metadata: doc.metadata,
    html: doc.html,
    avisos: doc.avisos,
    ancoras: doc.ancoras,
    historico,
    geracao: indice.geracao(),
    mtimeMs: doc.st.mtimeMs,
    size: doc.st.size,
    bruto: `/raw/${alvo.rel.split("/").map(encodeURIComponent).join("/")}`,
    // `indexado:false` num arquivo que existe nao e erro: e um `.log.md`, um `bundle/` ou um
    // orfao — exatamente o que `excluidos` declara. Sem este campo a tela nao teria como
    // distinguir "nao existe" de "existe e esta fora do recorte".
    indexado: Boolean(indice.entradaDe(alvo.rel)),
    aviso: AVISO,
  }, etag);
}

function rotaRaw(ctx, req, res, url) {
  let pedido;
  try { pedido = decodeURIComponent(url.pathname.slice("/raw/".length)); } catch { pedido = ""; }
  const alvo = sob(ctx.raiz, pedido);
  if (!alvo || !noAcervo(alvo.rel)) {
    enviarJson(req, res, 403, {
      erro: alvo ? "FORA_DO_ACERVO" : "FORA_DA_RAIZ",
      caminho: pedido,
      raizes: RAIZES_SERVIVEIS,
      geracao: indice.geracao(),
      aviso: AVISO,
    });
    return;
  }
  enviarArquivo(req, res, alvo.absoluto, { rotulo: alvo.rel });
}

function rotaEstatica(ctx, req, res, url) {
  let pedido;
  try { pedido = decodeURIComponent(url.pathname); } catch { pedido = "/"; }
  if (pedido === "/" || pedido === "/app" || pedido === "/app/") pedido = "index.html";
  else pedido = pedido.replace(/^\/app\//, "").replace(/^\//, "");
  const alvo = sob(PUBLICO, pedido);
  if (!alvo) {
    enviarJson(req, res, 403, { erro: "FORA_DA_RAIZ", caminho: pedido, geracao: indice.geracao(), aviso: AVISO });
    return;
  }
  enviarArquivo(req, res, alvo.absoluto, { rotulo: alvo.rel });
}

function criarServidor(opcoes = {}) {
  const ctx = { raiz: path.resolve(opcoes.raiz || RAIZ_PADRAO) };
  indice.construir({ raiz: ctx.raiz, silencioso: Boolean(opcoes.silencioso) });

  return http.createServer((req, res) => {
    if (req.method !== "GET" && req.method !== "HEAD") {
      // Nao ha verbo de escrita porque nao ha escrita. A recusa e explicita para que um POST
      // acidental de cliente falhe alto, em vez de cair no roteador estatico e virar 404.
      enviarJson(req, res, 405, { erro: "SOMENTE_LEITURA", metodo: req.method, geracao: indice.geracao(), aviso: AVISO });
      return;
    }
    let url;
    try { url = new URL(req.url, `http://${req.headers.host || "localhost"}`); } catch {
      enviarJson(req, res, 400, { erro: "URL_INVALIDA", aviso: AVISO, geracao: indice.geracao() });
      return;
    }
    try {
      if (url.pathname === "/api/indice") return rotaIndice(ctx, req, res, url);
      if (url.pathname === "/api/quadro") return rotaQuadro(ctx, req, res, url);
      if (url.pathname === "/api/tarefas") return rotaTarefas(ctx, req, res, url);
      if (url.pathname === "/api/oportunidades") return rotaOportunidades(ctx, req, res, url);
      if (url.pathname === "/api/labs") return rotaLabs(ctx, req, res, url);
      if (url.pathname === "/api/evidencias") return rotaEvidencias(ctx, req, res, url);
      if (url.pathname === "/api/revisoes") return rotaRevisoes(ctx, req, res, url);
      if (url.pathname === "/api/zeladoria") return rotaZeladoria(ctx, req, res, url);
      if (url.pathname === "/api/atividade") return rotaAtividade(ctx, req, res, url);
      if (url.pathname === "/api/busca") return rotaBusca(ctx, req, res, url);
      if (url.pathname === "/api/entidades") return rotaEntidades(ctx, req, res, url);
      if (url.pathname === "/api/documento") return rotaDocumento(ctx, req, res, url);
      if (url.pathname.startsWith("/raw/")) return rotaRaw(ctx, req, res, url);
      return rotaEstatica(ctx, req, res, url);
    } catch (falha) {
      // Erro de rota vira 500 COM motivo. `brain.js:20-40` mede o preco de degradar em
      // silencio; aqui o silencio seria uma conexao pendurada ate o timeout do cliente.
      enviarJson(req, res, 500, {
        erro: "FALHA_INTERNA",
        motivo: String(falha && falha.message ? falha.message : falha),
        geracao: indice.geracao(),
        aviso: AVISO,
      });
    }
  });
}

// Observador de arquivo. Existe porque `geracao` esta em TODA resposta e no ETag: sem alguem
// chamando `invalidar`, a geracao ficaria congelada na vida do processo e o ETag passaria a
// afirmar "nada mudou" sobre um acervo que mudou — cache que mente e pior que cache ausente.
// O lote e debounced em 250 ms porque uma escrita canonica toca `X.md`, `X.log.md` e um evento
// de tarefa em rajada, e `invalidar` ja descarta o que nao mudou por `mtimeMs`/`size`.
function observar(ctx) {
  const pendentes = new Set();
  let agendado = null;
  const drenar = () => {
    agendado = null;
    const lote = [...pendentes];
    pendentes.clear();
    if (!lote.length) return;
    const r = indice.invalidar(lote);
    if (r.refeitos || r.removidos) {
      process.stderr.write(`[painel] indice: +${r.refeitos} ~${r.removidos} -> geracao ${r.geracao}\n`);
    }
  };
  try {
    const observador = fs.watch(path.join(ctx.raiz, "research"), { recursive: true }, (_evento, nome) => {
      if (!nome) return;
      pendentes.add(path.join(ctx.raiz, "research", String(nome)));
      if (!agendado) agendado = setTimeout(drenar, 250);
    });
    observador.on("error", (erro) => {
      process.stderr.write(`[painel] observador parou: ${erro.message}. A geracao congela; reinicie o painel apos mudancas.\n`);
    });
  } catch (erro) {
    // Falha do observador NAO derruba o painel — mas tem de FALAR, porque a partir daqui a
    // geracao para de subir e o ETag vira uma afirmacao falsa sobre frescor.
    process.stderr.write(`[painel] sem observador de arquivos: ${erro.message}. A geracao congela.\n`);
  }
}

function iniciar(porta, servidor, ctx) {
  // Escuta so em loopback: o painel serve /raw/ do repositorio inteiro e anuncia leitura local;
  // sem host o Node escutaria em todas as interfaces (Z-031). Os testes ja sobem com 127.0.0.1.
  servidor.listen(porta, "127.0.0.1");
  servidor.once("error", (erro) => {
    if (erro.code === "EADDRINUSE") {
      const proxima = Number(porta) + 1;
      console.warn(`Porta ${porta} ocupada. Tentando ${proxima}...`);
      setTimeout(() => iniciar(proxima, servidor, ctx), 100);
      return;
    }
    throw erro;
  });
}

if (require.main === module) {
  const ctx = { raiz: RAIZ_PADRAO };
  const servidor = criarServidor(ctx);
  servidor.on("listening", () => {
    const endereco = servidor.address();
    const porta = typeof endereco === "object" && endereco ? endereco.port : PORTA_PADRAO;
    console.log(`[painel] ${AVISO}`);
    console.log(`[painel] leitura em http://127.0.0.1:${porta}/`);
  });
  observar(ctx);
  iniciar(PORTA_PADRAO, servidor, ctx);
}

module.exports = {
  AVISO,
  EXCLUIDOS_DECLARADOS,
  PORTA_PADRAO,
  RAIZES_SERVIVEIS,
  criarServidor,
  etagDe,
  noAcervo,
  observar,
  resolverLinkDe,
  sob,
};

## research/ferramentas/catraca-normativa.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.catraca-normativa
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-09
// atualizado_em: 2026-09-09
//
// T-176 — a catraca do nivel 3 do esquema de quorum graduado que `DEC-010` fixou como familia
// da resposta a `OP-681`. O desenho inteiro esta em `research/tarefas/T-176/outbox/resultado.md`;
// aqui fica a parte que EXECUTA.
//
// O QUE ELA FAZ: guarda um conjunto de ancoras literais sobre `AGENTS.md` (desde `DEC-013`,
// 2026-11-28: §2.0 diretrizes, §2.5 barra, §2.12 lista do dono, §4 legado; antes eram tres
// arquivos) mais os arquivos do proprio mecanismo. Uma alteracao que REMOVA ou ENFRAQUECA
// qualquer dessas clausulas apaga a ancora e a catraca reprova. Uma alteracao que ACRESCENTE
// texto ao redor nao mexe em ancora nenhuma e passa: e catraca, nao congelamento.
//
// POR QUE ANCORA DE TEXTO E NAO NUMERO DE LINHA: medido nesta mesma rodada. A unica
// verificacao que tocava `AGENTS.md` antes desta era `research/testes/nucleo.test.js:197`,
// que ancorava por numero de linha (`agents[251]`); o commit `08d73f8e` acrescentou 2 linhas
// a secao 2.5 em 2026-09-08 e a quebrou — `npm test` ja estava vermelho por deriva de linha
// quando esta tarefa comecou. Ancora por numero de linha reprova ADICAO e nao reprova
// REMOCAO: e o oposto exato do que uma catraca precisa.
//
// O LIMITE, DITO SEM EUFEMISMO: codigo nao impede a propria delecao. Quem tem escrita em
// `research/ferramentas/` pode apagar este arquivo. O que a catraca garante e que apagar
// seja VISIVEL e SIMULTANEO — `validar.js` e `npm test` ficam vermelhos no mesmo ato — e
// que o ato caia no nivel 3 da escala, que e o quorum mais caro. `DEC-010` secao 5 chama
// isso de laco, e o laco nao se fecha so com codigo: fecha-se com codigo mais quorum.
"use strict";

// T-177 — o que RC-T-176 mediu e esta rodada conserta, tudo ADITIVO sobre o desenho acima:
//   (1) a ancora passa a ser procurada DENTRO DA JANELA DA SECAO, nao no arquivo inteiro, e
//       dentro da janela tambem reprovam os MARCADORES DE ANULACAO — `revogad`,
//       `sem efeito normativo`, `excecao`, `recomenda-se`, `a criterio do executor`. Comentario
//       HTML deixa de esconder texto: `normalizar` remove `<!-- ... -->` antes de comparar;
//   (2) ancora de ponto de chamada e LINHA INTEIRA (`linhaInteira: true`): `// chamada(...)` e
//       `if (env) chamada(...)` deixam de casar;
//   (3) `noEscopo` decide por "e copia do repositorio" (`AGENTS.md` OU `.git`), nao pela
//       presenca da propria catraca — havia worktree viva do repo com `escopo=fora`;
//   (4) a lista de ancoras ganha invariante propria: tamanho minimo por ancora e digest
//       `ANCORAS_SHA256` repetido no arquivo de teste, para que rebaixar as 26 ancoras a
//       tokens inocuos com `ANCORAS.length` intacto reprove.

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { mascararNaoCodigo } = require("./extrair-declaracao-js.js");

// Os tres niveis da escala. Só o 3 tem cobrança de código nesta entrega; 2 e 1 estão
// declarados e cobrados pelo rito que já existe (`tarefas.js`: executor, crítico e
// integrador distintos por entrega).
const NIVEIS = {
  3: { nome: "norma protegida", quorum: 3, unidade: "linhagens independentes", cobranca: "código (esta catraca) + rito conferido por comando" },
  2: { nome: "norma de governança", quorum: 3, unidade: "rótulos distintos", cobranca: "rito já cobrado por tarefas.js" },
  1: { nome: "o resto do acervo", quorum: 3, unidade: "rótulos distintos", cobranca: "rito já cobrado por tarefas.js" },
};

// Os arquivos do nível 3. Desde `DEC-013`: `AGENTS.md` e os três do próprio mecanismo — é a resposta à pergunta 7 de `DEC-010` §7, e está aqui
// em código para não ser só prosa.
const ARQUIVOS_N3 = [
  "AGENTS.md",
  "research/ferramentas/catraca-normativa.js",
  "research/ferramentas/validar.js",
  "research/testes/catraca-normativa.test.js",
];

// `ocorrencias` existe por causa das âncoras que o mecanismo põe sobre si mesmo: o texto da
// âncora mora neste arquivo, então uma ocorrência é satisfeita pela própria lista e não prova
// nada. Exigir DUAS faz a âncora falhar quando o código real some e só a entrada da lista
// sobra — que é exatamente o gesto de esvaziar a catraca por dentro.
const ANCORAS = [
  // --- superfície 1: as quatro condições de AGENTS.md §2.5, fixadas por DEC-005 §3 ---
  { id: "agents-2.5-titulo", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "### 2.5 A barra de evidência é o gate" },
  { id: "agents-2.5-simultaneas", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "as quatro condições, simultaneamente" },
  { id: "agents-2.5-cond1", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "artefato regenerável — script + comando + saída, prova formal completa, ou fonte publicada" },
  { id: "agents-2.5-cond2", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "nenhum parecer crítico bloqueante aberto contra a entidade" },
  { id: "agents-2.5-cond3", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "um parecer de mérito emitido pelo revisor-critico, ator distinto do executor, instruído a refutar e tendo falhado" },
  { id: "agents-2.5-cond4", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "conformidade verificada pelo revisor-integrador, ator distinto do crítico e do executor — três atores por entrega, e o fluxo confere na transição e na seleção" },
  { id: "agents-2.5-ninguem-dispensa", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "Nenhum ator dispensa qualquer uma delas, e isso inclui o dono" },
  { id: "agents-2.5-reverter", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "enfraquecer qualquer das quatro condições acima é falha, e a providência é reverter primeiro" },

  // --- superfície 2 (DEC-013): a lista fechada do dono, em AGENTS.md §2.12. Até 2026-11-28 ela
  // morava em `escalada-ao-dono.md` §1 e o risco em `DEC-009` §5; a consolidação juntou os dois
  // na mesma janela, no mesmo arquivo de nível 3 que já guardava a barra. ---
  { id: "agents-2.12-titulo", superficie: "AGENTS.md §2.12", arquivo: "AGENTS.md", texto: "### 2.12 O que é só do dono, e a lista é fechada" },
  { id: "agents-2.12-originalidade", superficie: "AGENTS.md §2.12", arquivo: "AGENTS.md", texto: "Originalidade final e publicação — só decisão humana autorizada registra originalidade_aprovada" },
  { id: "agents-2.12-intencao", superficie: "AGENTS.md §2.12", arquivo: "AGENTS.md", texto: "Intenção irreconstruível — a decisão depende de saber o que o autor quis" },
  { id: "agents-2.12-veto", superficie: "AGENTS.md §2.12", arquivo: "AGENTS.md", texto: "Veto e reversão — por iniciativa dele, a qualquer momento, sem justificar. Nunca são esperados" },
  { id: "agents-2.12-risco", superficie: "AGENTS.md §2.12", arquivo: "AGENTS.md", texto: "o mesmo fluxo que produz entregas pode afrouxar a barra até que as próprias entregas passem" },
  { id: "agents-2.12-reverter-primeiro", superficie: "AGENTS.md §2.12", arquivo: "AGENTS.md", texto: "a alteração é revertida como primeira providência" },
  { id: "agents-2.12-objetivos", superficie: "AGENTS.md §2.12", arquivo: "AGENTS.md", texto: "O texto dos objetivos de pesquisa — o bloco do dono em research/objetivos/OBJETIVOS.md" },
  { id: "agents-2.12-lacuna", superficie: "AGENTS.md §2.12", arquivo: "AGENTS.md", texto: "a cláusula que declara a lacuna é removível pelo mesmo ato que a lacuna permite" },

  // --- DEC-013, revisão crítica: as três diretrizes (antes `DEC-009`, nível 3 por arquivo) e a
  // proteção do legado (antes item 2 da lista do dono), agora em AGENTS.md §2.0 e §4. ---
  { id: "agents-2.0-titulo", superficie: "AGENTS.md §2.0", arquivo: "AGENTS.md", texto: "### 2.0 As três diretrizes, acima de tudo" },
  { id: "agents-2.0-cede", superficie: "AGENTS.md §2.0", arquivo: "AGENTS.md", texto: "Onde norma existente conflita com as três, a norma cede" },
  { id: "agents-2.0-nao-dispensa", superficie: "AGENTS.md §2.0", arquivo: "AGENTS.md", texto: "As diretrizes não dispensam a §2.5 nem a lista da §2.12" },
  { id: "agents-4-fontes-legadas", superficie: "AGENTS.md §4", arquivo: "AGENTS.md", texto: "fontes-legadas/ não é área de trabalho. Ninguém escreve lá" },
  { id: "agents-4-autoritativo", superficie: "AGENTS.md §4", arquivo: "AGENTS.md", texto: "continua autoritativo enquanto a entidade estiver em fase legado, preparada ou validada" },

  // --- superfície 4: o próprio mecanismo (DEC-010 §7, pergunta 7) ---
  { id: "mecanismo-validar-require", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/validar.js", texto: "const { conferirCatraca } = require(\"./catraca-normativa\");", linhaInteira: true },
  { id: "mecanismo-validar-chamada", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/validar.js", texto: "conferirCatraca(projectRoot, issues);", linhaInteira: true },
  { id: "mecanismo-teste-reprova", superficie: "o próprio mecanismo", arquivo: "research/testes/catraca-normativa.test.js", texto: "T-176: a catraca reprova a remocao de qualquer ancora de nivel 3" },
  { id: "mecanismo-teste-linhagem", superficie: "o próprio mecanismo", arquivo: "research/testes/catraca-normativa.test.js", texto: "T-176: linhagemDe colapsa subator na linhagem do pai" },
  { id: "mecanismo-proprio-conferir", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/catraca-normativa.js", texto: "function conferirCatraca(projectRoot, issues)", ocorrencias: 2 },
  { id: "mecanismo-proprio-normalizar", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/catraca-normativa.js", texto: "function normalizar(texto)", ocorrencias: 2 },

  // --- superfície 5 (T-177): a cobrança de quorum que `tarefas.js` faz na transição ---
  // `tarefas.js` NAO entra em `ARQUIVOS_N3` — a lista de `ARQUIVOS_N3` é a que `DEC-010`
  // fixou e `DEC-013` reduziu a quatro, e mexer nela mudaria o objeto do contrato. Mas o ponto de chamada
  // do quorum vira âncora: sem isto, a cobrança instalada em T-177 sairia de produção com uma
  // edição de nível 1, que é exatamente o defeito que RC-T-176 achou no ponto de chamada de
  // `validar.js`. As duas são `linhaInteira`, pelo mesmo motivo do achado 1.
  { id: "mecanismo-tarefas-require-quorum", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/tarefas.js", texto: "const { ARQUIVOS_ANCORADOS, NIVEIS, linhagensDaTarefa, noEscopo } = require(\"./catraca-normativa.js\");", linhaInteira: true },
  { id: "mecanismo-tarefas-chamada-quorum", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/tarefas.js", texto: "exigirQuorumNivel3(root, id, current.events, previous, status, atorEfetivo);", linhaInteira: true },
  { id: "mecanismo-tarefas-chamada-catraca", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/tarefas.js", texto: "exigirCatracaNivel3(root, id, current.events, status);", linhaInteira: true },

  // --- superficie 6 (T-317, OP-1035): o gate que roda os testes de quorum no preflight. Sem estas
  // duas linhas o preflight deixaria de rodar `research:testes-quorum` sem que nada reprovasse. ---
  { id: "mecanismo-preflight-testes-quorum", superficie: "o próprio mecanismo", arquivo: "package.json", texto: '"research:preflight": "npm run research:validate && npm run research:superficies && npm run research:testes-quorum",', linhaInteira: true },
  { id: "mecanismo-script-testes-quorum", superficie: "o próprio mecanismo", arquivo: "package.json", texto: '"research:testes-quorum": "node --test --test-name-pattern=\\"T-196|DEC-014|T-313|T-314|T-317|o quorum conta\\" research/testes/catraca-normativa.test.js research/testes/linhagem-rotulo.test.js",', linhaInteira: true },

  // --- superficie 7 (T-318, OP-1040): o gate TAP dos testes de quorum. A lista de testes esperados
  // (TESTES_QUORUM) e o corpo do gate ganham digesto em CORPOS_GUARDADOS; estas tres ancoras guardam
  // o que o digesto nao ve: a CHAMADA da conferencia estatica, a CHAMADA do gate no preflight e a
  // pertenca do arquivo do gate ao nivel 3 (arquivo sem ancora nao conta como nivel 3 em tarefas.js). ---
  { id: "mecanismo-conferir-testes-quorum", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/catraca-normativa.js", texto: "const testesQuorumConferidos = copiaDoRepositorio ? conferirTestesQuorum(projectRoot, faltando) : 0;", linhaInteira: true },
  { id: "mecanismo-superficies-gate-quorum", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/guardas-superficie.js", texto: "return require(\"./gate-testes-quorum.js\").rodarEImprimir(root);", linhaInteira: true },
  { id: "mecanismo-gate-quorum-corpo", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/gate-testes-quorum.js", texto: "function conferirSaidaTap(saida, esperados)" },
];

// Invariante de contagem. Apagar entradas da lista sem baixar esta constante reprova; baixar
// a constante e uma edicao deste arquivo, que e nivel 3 e paga o quorum mais caro. Codigo nao
// faz mais do que isso, e a entrega diz isso por escrito.
const ANCORAS_MINIMAS = 35;

// Os arquivos que carregam âncora. É superconjunto de `ARQUIVOS_N3` desde T-177, porque o
// ponto de chamada do quorum mora em `tarefas.js`. `ARQUIVOS_N3` continua sendo a lista dos
// seis, que é a que a norma nomeia; esta é a lista que o CÓDIGO guarda.
const ARQUIVOS_ANCORADOS = [...new Set(ANCORAS.map((a) => a.arquivo))];

// T-177, conserto 1. A janela de cada superfície normativa: do título até o próximo título de
// nível igual ou mais alto. Fora daqui a âncora não vale — foi assim que o ataque B de
// RC-T-176 tirou a condição 3 da lista numerada e a devolveu como apêndice sem força, com a
// catraca aprovando. Superfície sem entrada aqui (o próprio mecanismo, que é código) é
// procurada no arquivo inteiro.
const JANELAS = {
  "AGENTS.md §2.5": { arquivo: "AGENTS.md", titulo: "### 2.5 A barra de evidência é o gate" },
  "AGENTS.md §2.12": { arquivo: "AGENTS.md", titulo: "### 2.12 O que é só do dono, e a lista é fechada" },
  "AGENTS.md §2.0": { arquivo: "AGENTS.md", titulo: "### 2.0 As três diretrizes, acima de tudo" },
  "AGENTS.md §4": { arquivo: "AGENTS.md", titulo: "## 4. Legado: onde ele está, e como o código o acha" },
};

// T-177, conserto 1. Os marcadores de anulação, DENTRO da janela. Lista fechada, e ela é a
// que `RC-T-176` nomeia — não invento marcador novo, porque cada palavra a mais é um falso
// positivo a mais sobre norma legítima. Comparados sem acento e em minúsculas.
const MARCADORES_ANULACAO = ["revogad", "sem efeito normativo", "excecao", "recomenda-se", "a criterio do executor"];

// A tabela de exceções: ocorrência de marcador que é norma legítima e fica. Cada entrada é
// NOMEADA — janela, trecho, motivo e data —, nunca uma regex frouxa.
//
// MEDIDO em 2026-09-09 por `research/tarefas/T-177/outbox/codigo/varredura-marcadores.js`,
// sobre TODAS as janelas dos seis arquivos de `ARQUIVOS_N3`, ocorrência por ocorrência: UMA
// ocorrência cai dentro de janela protegida, e ela é legítima — está abaixo, nomeada. As
// demais caem fora das três janelas e não são regidas por esta regra.
//
// LIMITE DECLARADO: `research/governanca/protocolos/escalada-ao-dono.md` §1 item 1 carrega,
// desde 2026-09-08, a forma do ataque B (parágrafo literal intacto + blockquote que o revoga
// por `DEC-009` §4). `RC-T-176` previu que isso seria um falso positivo desta regra. Medido:
// não é — o blockquote diz "ESTE ITEM CAIU EM 2026-09-08" e nenhum dos cinco marcadores
// aparece ali. A consequência honesta é a outra: quem anula usando palavra fora da lista não
// é pego POR ESTA REGRA. É pego pela janela quando tira o texto do lugar; não é pego quando
// deixa o texto e escreve a anulação ao lado com outras palavras.
const EXCECOES_MARCADOR = [];

// T-177, conserto 4 do achado 1. Duas invariantes sobre a própria lista, para que rebaixar as
// âncoras a tokens inócuos deixe de passar: tamanho mínimo por âncora (a menor de hoje tem 26
// caracteres normalizados) e digest do conteúdo da lista, repetido no arquivo de teste — que
// também é nível 3. Rebaixar as âncoras passa a exigir dois arquivos, e é esse o preço.
const TAMANHO_MINIMO_ANCORA = 24;
const ANCORAS_SHA256 = "91c0da9e58a622f443291f48ed39368ae29996660f1c31ed0f59bd4d483e1b5e";

// T-317 (OP-1035) — o CORPO de quem decide o quorum de nivel 3. As ancoras acima guardam a
// assinatura (`function exigirQuorumNivel3(...)`) e a linha de chamada; T-316 mediu que `return
// null;` na primeira linha do corpo (QC, QF), `NIVEIS[3].quorum` 3->1 (QD) e `linhagensDaTarefa`
// contando o executor tres vezes (QE) passavam na catraca e fechavam em `concluida` com UMA
// linhagem. Aqui cada declaracao abaixo tem o sha256 do SEU texto (CRLF->LF, comentarios
// internos incluidos), conferido no preflight. Reescrever um corpo reprova e NOMEIA a funcao.
// `CORPOS_SHA256` e o digesto da tabela inteira e, como `ANCORAS_SHA256`, esta repetido em
// `research/testes/catraca-normativa.test.js` (nivel 3): trocar um corpo passa a exigir o
// corpo, a tabela abaixo e o espelho no teste.
//
// O LIMITE, DITO SEM EUFEMISMO (medido em T-317, `research/tarefas/T-317/outbox/tabelas/quorum-e-laco-depois.tsv`, casos QG e LE): a tabela mora
// NESTE arquivo. Quem reescreve o corpo, recalcula a tabela e o espelho no teste num ato so
// ainda passa na catraca: o laco continua fechando por quorum (3 linhagens), e este quorum e
// cobrado pelo proprio `exigirQuorumNivel3`, cujo corpo e o que esta sendo reescrito. Isto
// guarda contra a edicao UNICA e contra a edicao parcial (so o corpo, so a tabela, tabela sem
// espelho), e torna a reescrita total visivel em tres arquivos; nao a impede. Tambem NAO guarda
// `conferir`, `digestoDosCorpos`, `janelaDe` e `normalizar` (quem confere): `OP-1037`. O extrator canonico trunca `function` com chaves em parametro padrao: `OP-1038`.
// Mais: a conferencia por texto de declaracao nao ve codigo que MUTA a funcao depois de
// declarada (`NIVEIS[3].quorum = 1;` no fim do arquivo); a conferencia viva de `NIVEIS` em
// `conferir` pega esse caso para o valor do quorum, e os testes de quorum (gate do preflight,
// `research:testes-quorum`) pegam o comportamento.
const CORPOS_GUARDADOS = [
  { arquivo: "research/ferramentas/tarefas.js", nomes: ["exigirQuorumNivel3", "exigirCatracaNivel3", "janelaNivel3", "arquivosNivel3Tocados", "fotografiaAncorados", "parsePares", "sha256", "raizAbsoluta"] },
  { arquivo: "research/ferramentas/catraca-normativa.js", nomes: ["NIVEIS", "ARQUIVOS_ANCORADOS", "LINHAGENS_QUE_SAO_PAPEL", "transicaoComPapel", "rotuloDe", "ehNomeDePapel", "linhagensDaTarefa", "noEscopo", "TESTES_QUORUM", "PADRAO_TESTE_PERDOADO", "conferirTestesQuorum"] },
  { arquivo: "research/ferramentas/gate-testes-quorum.js", nomes: ["conferirSaidaTap", "rodarGate", "rodarEImprimir"] },
];
const CORPOS_DIGESTOS = {
  "research/ferramentas/tarefas.js#exigirQuorumNivel3": "62e9439acbda0b12a450f3250b085b3d77621a0c14e4df8b7f9b89c0c7f8ffa2",
  "research/ferramentas/tarefas.js#exigirCatracaNivel3": "2f93b03ce49fd1440a003c1fa5cd715990e7f5532f34c93ffda115030e7dbca7",
  "research/ferramentas/tarefas.js#janelaNivel3": "a8fec2c55c260d568e4ad627393cc0ffcc3295bd5ae82b6ffd63a582e8cc7237",
  "research/ferramentas/tarefas.js#arquivosNivel3Tocados": "4c2f587c63a57eaab47604c52201aae1e0ae2b1a49799358fecdde3eed17e13a",
  "research/ferramentas/tarefas.js#fotografiaAncorados": "102041cc046aa8204bea16095c109f1947955681426d2f508365760718122571",
  "research/ferramentas/tarefas.js#parsePares": "c15e51b8658f6aa6bdd7abe71ec4fbb1bae2983a581e8566fdf617e0c4ab1fb0",
  "research/ferramentas/tarefas.js#sha256": "76732f50506d4d08d51075f2ce3eb41e0133cc8d7bb176bab980b7eb8ef6bc5f",
  "research/ferramentas/tarefas.js#raizAbsoluta": "373b0b82ce9e39d23a212991168a435f58bec2408244b598f65a10da9a0a24ad",
  "research/ferramentas/catraca-normativa.js#NIVEIS": "fbc12d562af5ba48be47b8fcd86096724b61716163b1fe0c22f406128555401b",
  "research/ferramentas/catraca-normativa.js#ARQUIVOS_ANCORADOS": "d207ffe8f0811260cf13ea2a18ebea81fd61723e84e5e5b97f8a9cd2bf8f7897",
  "research/ferramentas/catraca-normativa.js#LINHAGENS_QUE_SAO_PAPEL": "91e2d92d96832c1fb81240341f5c18aea3089047ae36c0a94b01afb548d910d5",
  "research/ferramentas/catraca-normativa.js#transicaoComPapel": "79f0494885d9b33dd2decf609f9339850fbf86345d6faf126e357d0fa76324a7",
  "research/ferramentas/catraca-normativa.js#rotuloDe": "af3dfaa04ec4bcb93a5da6c2488ded810d9e8bf7ad3119754b34918b0b940200",
  "research/ferramentas/catraca-normativa.js#ehNomeDePapel": "6a4920e2b22e004ea191a7b3cbae37563ce78ac388b4acdcfbc9be9acb262228",
  "research/ferramentas/catraca-normativa.js#linhagensDaTarefa": "63af3df5d4371129395544f22bb8185a955699243f0a2b22c83119e9ab5a4bac",
  "research/ferramentas/catraca-normativa.js#noEscopo": "b998cde45069a16f516b35f50f966e18a2ec4199372b48a7190b37708e72d2ec",
  "research/ferramentas/catraca-normativa.js#TESTES_QUORUM": "bdb81fc503e05d322570b5cee3eafb503a5077a5e21a3322b43efa2c76bdda0e",
  "research/ferramentas/catraca-normativa.js#PADRAO_TESTE_PERDOADO": "edeb50df496781419298c2f4c7db99e0aec7a560b08ee9a9fa62508d924913c0",
  "research/ferramentas/catraca-normativa.js#conferirTestesQuorum": "b5717e1571dbe5e617c4a6810ff1f6e1016145e38d3ae793837eda3d32f45012",
  "research/ferramentas/gate-testes-quorum.js#conferirSaidaTap": "ec308273d161df9dbacb660e2ccbec155a1b21f489b33d36ba28ab1b3965cedd",
  "research/ferramentas/gate-testes-quorum.js#rodarGate": "281ce618be2bb89a55c0582220cf5bbe34816ce8b821d0d45dfd2ec2e9ded7cf",
  "research/ferramentas/gate-testes-quorum.js#rodarEImprimir": "523f8f635fc33b8343cfadda6a2b5c923efcf943840e0ff018fee4289066bad9",
};
const CORPOS_SHA256 = "9d8fd17b19683e0ad598ff0f2f94682767809795c2e7be636e51aee143640a25";

// T-318 (OP-1040) — os testes de quorum que o gate de preflight TEM de ver executados, por nome
// completo e por arquivo. O gate velho (`research:testes-quorum`, filtro por nome) sai 0 com
// teste pulado e com teste que sumiu; o gate novo (`gate-testes-quorum.js`, TAP) exige cada
// nome desta lista executado e `ok`, e `conferirTestesQuorum` (aqui, sem rodar nada) exige que
// cada nome ainda esteja declarado UMA vez como `test("...")` e que o arquivo nao tenha
// skip/todo/only. A lista esta em CORPOS_GUARDADOS: tirar um nome muda o digesto, a tabela e o
// espelho no teste. Teste de quorum novo entra aqui, e entrar aqui e edicao de nivel 3.
// O LIMITE, DITO SEM EUFEMISMO (`research/tarefas/T-318/outbox/resultado.md`, secao 5): a lista
// mora neste arquivo. Quem reescreve o corpo, APAGA os testes que o seguram, tira os nomes desta
// lista e recalcula tabela e espelho num ato so passa; o quorum de 3 linhagens e o que o segura.
const TESTES_QUORUM = [
  { arquivo: "research/testes/catraca-normativa.test.js", nomes: [
    "T-177: o quorum conta so transicao que carrega papel, e a transicao pendente entra",
    "T-196 rota A: edicao real de AGENTS.md com mtime rebobinado por utimesSync nao dispensa o quorum de nivel 3",
    "T-196 rota B: edicao de nivel 3 na rodada 1, devolucao e reexecucao sem retocar nao dispensa o quorum",
    "T-196 nao-regressao: tarefa que nao toca arquivo ancorado continua fechando com uma linhagem pela CLI",
    "T-317 (a): exigirQuorumNivel3 devolvendo null na primeira linha reprova, com as duas ancoras de chamada de pe (QC/QF)",
    "T-317 (b): NIVEIS[3].quorum de 3 para 1 reprova (QD)",
    "T-317 (c): linhagensDaTarefa que conta o executor tres vezes reprova (QE)",
    "T-317 (d): ehNomeDePapel, transicaoComPapel, janelaNivel3 e arquivosNivel3Tocados tambem decidem o quorum, e noEscopo (que faria conferir sair vazio) tambem reprovam",
    "T-317 (e): segunda declaracao da mesma funcao (hoisting: a ultima vence em execucao) reprova",
    "T-317 (f): NIVEIS[3].quorum mudado EM EXECUCAO (depois da declaracao) reprova a conferencia viva",
    "T-317 (g): controle — edicao legitima fora dos corpos guardados (comentario e funcao nova em tarefas.js) continua passando",
    "T-317 (h): o digesto dos corpos bate com a arvore real e esta espelhado neste arquivo",
    "T-317 (i): o preflight roda os testes de quorum, e o filtro por nome ainda os seleciona",
    "T-317 (j): quorum atingido (3 rotulos) mas catraca reprovando a arvore: concluida recusa com CATRACA_N3_REPROVADA",
    "T-318 (a): test.skip, test.todo, test.only, {skip}, {todo} e t.skip() em teste de quorum reprovam na catraca (QI)",
    "T-318 (b): teste de quorum removido, renomeado ou com o arquivo ausente reprova e nomeia o teste",
    "T-318 (c): a lista de testes de quorum e a guardada, e a conferencia le a lista inteira numa arvore intacta (controle)",
    "T-318 (d): teste novo que o filtro do gate seleciona e a lista nao nomeia reprova (a lista nao envelhece calada)",
    "T-318 (e): conferirSaidaTap exige cada nome esperado executado, sem skip, todo, fail, cancelled e com a contagem",
    "T-318 (f): rodarGate executa node --test de verdade: pulado, ausente e verde (arquivos de teste de mentira)",
    "T-318 (g): o preflight chama o gate TAP (via research:superficies) e a catraca guarda a chamada, o corpo do gate e a lista",
  ] },
  { arquivo: "research/testes/linhagem-rotulo.test.js", nomes: [
    "DEC-014 (a): tres rotulos de subagente distintos nas tres transicoes com papel dao 3 linhagens",
    "DEC-014 (b): o mesmo rotulo em tres transicoes conta 1",
    "DEC-014 (c): nome de papel puro nao conta e aparece em nomeDePapel",
    "T-313 (d): `Crítico` com acento vai para nomeDePapel e nao conta",
    "T-313 (e): sub-critico vai para nomeDePapel e nao conta",
    "T-313 (f): sub-orq-a e orq-a contam 2 linhagens distintas",
    "T-313 (g): o mesmo rotulo com e sem acento conta 1",
    "T-314 (h): sub-sub-critico e sub- vao para nomeDePapel e nao contam; sub-sub-orq-a conta como linhagem propria",
  ] },
];

// `.skip`, `.todo` e `.only` em codigo (strings e comentarios mascarados), opcao `skip:`/`todo:`/`only:`
// e acesso por colchete ao `test`. E um filtro de texto, e o gate TAP e a segunda perna: um teste
// pulado por forma que este padrao nao ve (alias, condicao em tempo de execucao) aparece como
// `# SKIP` no TAP.
const PADRAO_TESTE_PERDOADO = /\b(?:test|it|describe|suite)\s*\.\s*(?:skip|todo|only)\b|\.\s*(?:skip|todo)\s*\(|\b(?:skip|todo|only)\s*:|\b(?:test|it|describe|suite)\s*\[/;

const sha256Texto = (texto) => crypto.createHash("sha256").update(texto, "utf8").digest("hex");

// Declaracao por nome, em codigo (comentario/string mascarados), contada: duas declaracoes do
// mesmo nome sao o contorno do hoisting — a ultima vence em execucao e o extrator acharia a
// primeira. A mascara de cada arquivo e calculada UMA vez por conferencia: mascarar um arquivo de
// 117 KB por nome e por passo custou ~592 ms por `conferir` (medido: `conferir(".")` 20 vezes).
function declaracoesDe(mascara, nome) {
  const n = nome.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const padrao = new RegExp(`^(?:async\\s+)?function\\s+${n}\\s*\\(|^(?:const|let|var)\\s+${n}\\s*=`, "gm");
  return [...mascara.matchAll(padrao)].length;
}

// O extrator canonico (`extrair-declaracao-js.js`) acha o `{` do corpo com `indexOf("{")` logo
// depois do nome, e para `function f(a, b = {}) {` casa o `{}` do parametro padrao: o texto
// extraido acaba em `b = {}` e o corpo NAO entra (medido em T-317 sobre `linhagensDaTarefa`:
// reescrever o corpo nao mudava o digesto; `OP-1038`). Para `function` esta busca pula primeiro a
// lista de parametros por parenteses e so entao casa as chaves; para `const|let|var` faz o mesmo
// que o extrator (ate o `;` de profundidade zero), sobre a mesma mascara.
function localizarDeclaracao(fonte, mascara, nome) {
  const n = nome.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const f = new RegExp(`^(?:async\\s+)?function\\s+${n}\\s*\\(`, "m").exec(mascara);
  if (!f) {
    const c = new RegExp(`^(?:const|let|var)\\s+${n}\\s*=`, "m").exec(mascara);
    if (!c) return null;
    let ch = 0, pa = 0, co = 0;
    for (let i = c.index + c[0].length; i < mascara.length; i += 1) {
      const x = mascara[i];
      if (x === "{") ch += 1; else if (x === "}") ch -= 1;
      else if (x === "(") pa += 1; else if (x === ")") pa -= 1;
      else if (x === "[") co += 1; else if (x === "]") co -= 1;
      if (x === ";" && ch === 0 && pa === 0 && co === 0) return { inicio: c.index, fim: i + 1, texto: fonte.slice(c.index, i + 1) };
    }
    return null;
  }
  let i = f.index + f[0].length, pa = 1;
  for (; i < mascara.length && pa > 0; i += 1) { if (mascara[i] === "(") pa += 1; else if (mascara[i] === ")") pa -= 1; }
  const abre = mascara.indexOf("{", i);
  if (pa !== 0 || abre < 0) return null;
  for (let k = abre, nivel = 0; k < mascara.length; k += 1) {
    if (mascara[k] === "{") nivel += 1;
    else if (mascara[k] === "}" && --nivel === 0) return { inicio: f.index, fim: k + 1, texto: fonte.slice(f.index, k + 1) };
  }
  return null;
}

// Le os corpos guardados de uma raiz e devolve, por declaracao, o sha256 do texto, mais os
// problemas estruturais (arquivo ausente, declaracao ausente ou duplicada). `digesto` e o sha256
// da tabela `arquivo#nome sha` na ordem de `CORPOS_GUARDADOS`.
function digestoDosCorpos(projectRoot) {
  const itens = [], problemas = [];
  for (const { arquivo, nomes } of CORPOS_GUARDADOS) {
    const alvo = path.join(projectRoot, arquivo);
    const fonte = fs.existsSync(alvo) ? fs.readFileSync(alvo, "utf8").replace(/\r\n/g, "\n") : null;
    const mascara = fonte === null ? "" : mascararNaoCodigo(fonte);
    for (const nome of nomes) {
      const chave = `${arquivo}#${nome}`;
      if (fonte === null) { problemas.push({ chave, nome, motivo: `arquivo ${arquivo} ausente: o corpo de '${nome}' nao pode ser conferido` }); continue; }
      const quantas = declaracoesDe(mascara, nome);
      const achada = localizarDeclaracao(fonte, mascara, nome);
      if (quantas !== 1 || !achada) { problemas.push({ chave, nome, motivo: `'${nome}' tem ${quantas} declaracao(oes) em ${arquivo} (exigida exatamente 1) e ${achada ? "o extrator a achou" : "o extrator NAO a achou"}` }); continue; }
      itens.push({ chave, nome, sha: sha256Texto(achada.texto) });
    }
  }
  return { itens, problemas, digesto: sha256Texto(itens.map((i) => `${i.chave} ${i.sha}`).join("\n")) };
}

// Normalizacao deliberadamente estreita. Colapsa quebra de linha e espaco (a norma quebra
// linha no meio das frases) e remove crase e asterisco (enfase muda sem mudar o conteudo).
// NAO remove sublinhado — `originalidade_aprovada` e um identificador, e remove-lo faria a
// ancora do item 3 da lista fechada casar com texto que nao e ele.
// T-177: `<!-- ... -->` sai ANTES de qualquer comparacao. Envolver a ancora em comentario
// HTML mantinha o texto no arquivo e tirava a forca dele — a catraca via "presente" e o
// leitor via nada. Removido o comentario, a ancora some junto e a catraca reprova.
function normalizar(texto) {
  return String(texto).normalize("NFC").replace(/<!--[\s\S]*?-->/g, " ").replace(/[`*]/g, "").replace(/\s+/g, " ").trim().toLowerCase();
}

// Comparacao de marcador ignora acento: "exceção", "excecao" e "EXCEÇÕES" sao o mesmo gesto.
// NAO reaproveita `normalizar` porque ancora e marcador medem coisas diferentes — a ancora
// tem de casar com o texto exato da norma, o marcador tem de casar apesar da grafia.
function semAcentos(texto) {
  return String(texto).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

// A janela de uma secao markdown: do titulo ate o proximo titulo de nivel igual ou mais alto.
// Devolve `null` quando o titulo nao existe — e ai a secao inteira sumiu, que e a reprovacao
// mais grave possivel e nao um "passou por omissao".
function janelaDe(bruto, titulo) {
  const linhas = String(bruto).split("\n");
  const alvo = normalizar(titulo);
  const nivelDe = (l) => (l.match(/^(#{1,6})\s/) || [null, ""])[1].length;
  let inicio = -1, nivel = 0;
  for (let i = 0; i < linhas.length; i += 1) {
    if (normalizar(linhas[i]) === alvo) { inicio = i; nivel = nivelDe(linhas[i]) || 6; break; }
  }
  if (inicio < 0) return null;
  let fim = linhas.length;
  for (let i = inicio + 1; i < linhas.length; i += 1) {
    const n = nivelDe(linhas[i]);
    if (n && n <= nivel) { fim = i; break; }
  }
  return linhas.slice(inicio, fim).join("\n");
}

// Todas as ocorrencias de marcador de anulacao dentro de um texto de janela, ja descontadas
// as excecoes nomeadas. Trabalha sobre o texto BRUTO e devolve numero de linha, para que a
// varredura possa publicar ocorrencia por ocorrencia em vez de um total.
function marcadoresNaJanela(bruto, contexto = {}, excecoes = EXCECOES_MARCADOR) {
  const achados = [];
  const linhas = String(bruto).split("\n");
  for (let i = 0; i < linhas.length; i += 1) {
    const dobrada = semAcentos(linhas[i]);
    for (const marcador of MARCADORES_ANULACAO) {
      if (!dobrada.includes(marcador)) continue;
      const excecao = excecoes.find((e) => e.marcador === marcador && (!e.janela || e.janela === contexto.janela) && (!e.arquivo || e.arquivo === contexto.arquivo) && semAcentos(linhas[i]).includes(semAcentos(e.trecho)));
      achados.push({ marcador, linha: i + 1, texto: linhas[i].trim(), excecao: excecao ? excecao.id : null });
    }
  }
  return achados;
}

// Digest do conteudo semantico da lista de ancoras. Nao inclui `superficie` de proposito:
// renomear a rotulacao de superficie e cosmetico, trocar o TEXTO da ancora nao e.
function digestoDasAncoras(ancoras = ANCORAS) {
  const corpo = ancoras.map((a) => `${a.id} ${a.arquivo} ${a.texto} ${a.ocorrencias || 1} ${a.linhaInteira ? 1 : 0}`).join("\n");
  return crypto.createHash("sha256").update(corpo, "utf8").digest("hex");
}

// "Independente" = linhagem, e a definicao e mais estrita que a do script de `DEC-010` secao 4:
// alem de colapsar `sub-agente-N-x` em `agente-N`, colapsa QUALQUER `sub-<raiz>-<resto>` na
// raiz e reduz rotulos de rodada (`diretor-g`, `critico-m`, `saneamento-a`) ao primeiro
// segmento. O script de `DEC-010` e generoso de proposito — ele mede o teto —, e o teto nao
// pode ser medido pela mesma regra que concede o quorum.
// DEC-013, revisao critica: com um orquestrador e seus subagentes, nome de PAPEL como ator
// (`critico-x`, `integrador-y`, `diretor`) faria um orquestrador so valer varias linhagens, e o
// quorum de nivel 3 sairia de graca. Linhagem cujo nome e papel nao conta como independente.
// `agente` fica fora: `agente-a`, `agente-cientifico` ja colapsam numa linhagem so. `linhagemDe`
// continua devolvendo o nome; quem conta e `linhagensDaTarefa`.
// DEC-014 (T-312) reverte o item 4 de DEC-013: `linhagensDaTarefa` NAO colapsa mais por
// `linhagemDe`. Cada subagente independente, com rotulo proprio (`sub-orq-a`, `sub-orq-b`,
// `critico-T311-s1`), conta como UMA linhagem; o mesmo rotulo repetido conta 1. Continua sem contar
// o rotulo que e EXATAMENTE um elemento deste conjunto (`critico`, `diretor`): a linhagem e o
// rotulo do subagente, nao o papel. `linhagemDe` fica como esta (ha ancora de teste nela).
const LINHAGENS_QUE_SAO_PAPEL = new Set(["planejador", "curador", "diretor", "revisor", "critico", "integrador", "zelador", "executor", "arquiteto", "orquestrador", "dono"]);

// Colapsa o rotulo na raiz. Desde DEC-014 (T-312) quem conta linhagem em `linhagensDaTarefa` e o
// rotulo completo (`rotuloDe`); esta funcao segue exportada e coberta por teste, mas nao decide o quorum.
function linhagemDe(rotulo) {
  const r = String(rotulo || "").trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/^sub-/, "");
  const agente = r.match(/^(agente-\d+)/);
  if (agente) return agente[1];
  const primeiro = r.match(/^([a-z]+)/);
  return primeiro ? primeiro[1] : r;
}

// Conta as linhagens distintas que assinaram transicoes de uma tarefa. E a cobranca de RITO
// do nivel 3, e desde T-177 ela BLOQUEIA a transicao: `tarefas.js` chama esta funcao em
// `exigirQuorumNivel3` e recusa `concluida` abaixo de 3 linhagens com papel quando a entrega
// tocou arquivo guardado por ancora. Ate T-176 a funcao estava exportada e ninguem a chamava
// fora da CLI daqui — o quorum de nivel 3 era prosa, e a propria T-176 foi concluida-tentada
// com 1 linhagem com papel sem que nada barrasse (achado 1 de RC-T-176). O comentario anterior
// dizia "NAO bloqueia a transicao"; ficou falso no ato em que T-177 instalou a chamada.
//
// T-177, achado 2 de RC-T-176: contar QUALQUER transicao fazia o comando dizer ATINGIDO com
// tres montagens sucessivas e nenhum julgamento. `comPapel` conta so as tres transicoes que
// carregam papel — a que abriu `executando` (executor), a que fechou
// `em_revisao -> em_conformidade` (critico) e a que fechou `em_conformidade -> concluida`
// (integrador). `extras` existe porque a transicao que esta ACONTECENDO ainda nao tem evento
// no disco: quem cobra na hora precisa contar o proprio ator.
function transicaoComPapel(anterior, destino) {
  if (destino === "executando") return "executor";
  if (anterior === "em_revisao" && destino === "em_conformidade") return "critico";
  if (anterior === "em_conformidade" && destino === "concluida") return "integrador";
  return null;
}

// DEC-014: a linhagem de um ator e o rotulo completo, normalizado como `linhagemDe`: trim, minusculas e
// sem diacriticos (T-313, OP-1030: `Crítico` e `critico` sao o mesmo rotulo). O prefixo `sub-` NAO sai
// daqui: tirar `sub-` da chave colapsaria `sub-orq-a` e `orq-a` em uma linhagem, e DEC-014 quer os dois distintos.
const rotuloDe = (ator) => String(ator || "").trim().toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
// So o filtro de nome de papel tira `sub-`: `sub-critico` e `sub-diretor` sao o papel com prefixo, nao um subagente com rotulo proprio.
// T-314 (OP-1031): tira TODAS as repeticoes de `sub-` iniciais; `sub-sub-critico` e papel, e o resto vazio (`sub-`) nao e subagente com rotulo proprio.
const ehNomeDePapel = (ator) => { const r = rotuloDe(ator), semSub = r.replace(/^(?:sub-)+/, ""); return LINHAGENS_QUE_SAO_PAPEL.has(r) || semSub === "" || LINHAGENS_QUE_SAO_PAPEL.has(semSub); };

function linhagensDaTarefa(projectRoot, id, opcoes = {}) {
  const dir = path.join(projectRoot, "research", "tarefas", id, "eventos");
  const rotulos = new Set();
  const papeis = {};
  const registrar = (ator, anterior, destino) => {
    const papel = transicaoComPapel(anterior, destino);
    if (opcoes.comPapel && !papel) return;
    rotulos.add(String(ator).trim());
    if (papel && !ehNomeDePapel(ator)) (papeis[papel] = papeis[papel] || new Set()).add(rotuloDe(ator));
  };
  if (fs.existsSync(dir)) {
    for (const f of fs.readdirSync(dir)) {
      if (!f.endsWith(".md")) continue;
      const fm = fs.readFileSync(path.join(dir, f), "utf8").split("\n---")[0];
      if ((fm.match(/^tipo_evento: (.+)$/m) || [])[1] !== "tarefa.transicao") continue;
      const ator = (fm.match(/^ator: (.+)$/m) || [])[1];
      if (!ator) continue;
      registrar(ator, (fm.match(/^estado_anterior: (.+)$/m) || [])[1], (fm.match(/^estado_destino: (.+)$/m) || [])[1]);
    }
  }
  for (const e of opcoes.extras || []) if (e && e.ator) registrar(e.ator, e.estadoAnterior, e.estadoDestino);
  const linhagens = new Set([...rotulos].map(rotuloDe).filter((l) => !ehNomeDePapel(l)));
  const nomeDePapel = [...rotulos].filter((r) => ehNomeDePapel(r)).sort();
  return { rotulos: [...rotulos].sort(), linhagens: [...linhagens].sort(), nomeDePapel, papeis: Object.fromEntries(Object.entries(papeis).map(([k, v]) => [k, [...v].sort()])) };
}

function ocorrencias(agulha, palheiro) {
  if (!agulha) return 0;
  let n = 0, i = 0;
  for (;;) {
    const achou = palheiro.indexOf(agulha, i);
    if (achou < 0) return n;
    n += 1; i = achou + agulha.length;
  }
}

// O nucleo. Devolve `{ ok, faltando, conferidas }` e nao lanca: quem chama decide o que fazer
// com a lista. `projectRoot` e parametro para que a prova ANTES/DEPOIS possa rodar a MESMA
// funcao contra uma arvore afrouxada de mentira, sem tocar a arvore real.
// A raiz que a catraca guarda e a que CARREGA a catraca. `validar.js` roda tambem sobre
// raizes sinteticas de teste e sobre a copia que `migrar.js promoteEntity` monta para checar
// promocao, e nenhuma delas tem `AGENTS.md` — sem este porteiro a catraca reprovava toda
// promocao por "arquivo ausente", que e ruido e nao guarda (medido: 2 testes de `nucleo`
// quebraram na primeira versao). Nao e escapatoria: apagar este arquivo da raiz real faz o
// `require` de `validar.js` estourar, que e mais barulhento do que qualquer aviso.
//
// T-177, conserto 3. Decidir por "carrega a catraca" era circular: a raiz que NAO tem a
// catraca era exatamente a que ela nao guardava. Medido em 2026-09-09: a worktree viva
// `.claude/worktrees/classificar-linhagens` — copia do proprio repositorio, com `AGENTS.md`
// e `.git` — devolvia `ok=true, conferidas=0, escopo=fora` com ZERO edicoes. Agora a pergunta
// e "isto e copia do repositorio?": `AGENTS.md` OU `.git` (arquivo, em worktree, ou pasta).
// A raiz sintetica de teste continua FORA, que e o caso legitimo que o teste
// `raiz sintetica sem a catraca fica FORA do escopo` protege — ela nao tem nem um nem outro.
function noEscopo(projectRoot) {
  return fs.existsSync(path.join(projectRoot, "AGENTS.md")) || fs.existsSync(path.join(projectRoot, ".git"));
}

// T-317: confere cada corpo guardado contra a tabela, a tabela contra `CORPOS_SHA256`, o
// digesto repetido no arquivo de teste e a conferencia VIVA do valor do quorum. Os ids comecam
// por `corpo-quorum` e o motivo nomeia a declaracao.
function conferirCorpos(projectRoot, faltando) {
  const ARQ = "research/ferramentas/catraca-normativa.js";
  const { itens, problemas, digesto } = digestoDosCorpos(projectRoot);
  for (const p of problemas) faltando.push({ id: `corpo-quorum:${p.nome}`, arquivo: p.chave.split("#")[0], motivo: p.motivo });
  for (const i of itens) {
    const esperado = CORPOS_DIGESTOS[i.chave];
    if (esperado !== i.sha) faltando.push({ id: `corpo-quorum:${i.nome}`, arquivo: i.chave.split("#")[0], motivo: `o corpo de '${i.nome}' mudou: sha256 ${i.sha} e CORPOS_DIGESTOS declara ${esperado || "nada"}. Reescrever quem decide o quorum de nivel 3 exige atualizar a tabela e o espelho no teste (tres linhagens)` });
  }
  if (!problemas.length && digesto !== CORPOS_SHA256) faltando.push({ id: "corpo-quorum-tabela", arquivo: ARQ, motivo: `o digesto dos corpos lidos e ${digesto} e CORPOS_SHA256 declara ${CORPOS_SHA256}` });
  // A tabela declarada tem de cobrir exatamente os itens de CORPOS_GUARDADOS: tirar um nome da lista
  // ou uma linha da tabela muda o digesto da tabela.
  const chaves = CORPOS_GUARDADOS.flatMap((c) => c.nomes.map((n) => `${c.arquivo}#${n}`));
  const tabela = chaves.map((k) => `${k} ${CORPOS_DIGESTOS[k] || "ausente"}`).join("\n");
  if (sha256Texto(tabela) !== CORPOS_SHA256) faltando.push({ id: "corpo-quorum-tabela-declarada", arquivo: ARQ, motivo: `a tabela CORPOS_DIGESTOS tem digesto ${sha256Texto(tabela)} e CORPOS_SHA256 declara ${CORPOS_SHA256}` });
  // Conferencia viva: o valor que o processo vai USAR. Pega a mutacao depois da declaracao.
  if (!NIVEIS[3] || NIVEIS[3].quorum < 3) faltando.push({ id: "corpo-quorum-vivo", arquivo: ARQ, motivo: `NIVEIS[3].quorum vale ${NIVEIS[3] && NIVEIS[3].quorum} em execucao e o nivel 3 exige 3 linhagens (DEC-010)` });
  const testeCatraca = path.join(projectRoot, "research/testes/catraca-normativa.test.js");
  if (fs.existsSync(testeCatraca) && !fs.readFileSync(testeCatraca, "utf8").includes(CORPOS_SHA256)) {
    faltando.push({ id: "corpo-quorum-espelho", arquivo: "research/testes/catraca-normativa.test.js", motivo: `o teste nao repete CORPOS_SHA256 (${CORPOS_SHA256}): o digesto dos corpos deixou de ter segunda copia guardada` });
  }
}

// T-318: a conferencia ESTATICA dos testes de quorum, sem rodar nada (roda em `conferir`, ou seja
// no preflight e em `concluida` quando a entrega tocou nivel 3). Cada nome de TESTES_QUORUM tem de
// estar declarado UMA vez como `test("nome"` no arquivo; o arquivo nao pode ter skip/todo/only em
// codigo; e todo teste que o filtro de package.json seleciona tem de estar na lista (a lista nao
// envelhece calada). Devolve quantos nomes conferiu.
function conferirTestesQuorum(projectRoot, faltando) {
  let conferidos = 0;
  const declarados = new Set();
  const naLista = new Set(TESTES_QUORUM.flatMap((x) => x.nomes));
  for (const { arquivo, nomes } of TESTES_QUORUM) {
    const alvo = path.join(projectRoot, arquivo);
    if (!fs.existsSync(alvo)) { faltando.push({ id: "testes-quorum:arquivo", arquivo, motivo: `arquivo de teste de quorum ausente: os ${nomes.length} testes da lista (${nomes[0]} ...) nao existem` }); continue; }
    const fonte = fs.readFileSync(alvo, "utf8").replace(/\r\n/g, "\n");
    const perdoado = PADRAO_TESTE_PERDOADO.exec(mascararNaoCodigo(fonte));
    if (perdoado) faltando.push({ id: "testes-quorum:perdoado", arquivo, motivo: `'${perdoado[0]}' em codigo: teste pulado, adiado ou exclusivo sai do gate de quorum sem ficar vermelho` });
    for (const m of fonte.matchAll(/^test\("([^"]+)"/gm)) declarados.add(m[1]);
    for (const nome of nomes) {
      const literal = JSON.stringify(nome).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const quantas = [...fonte.matchAll(new RegExp(`^test\\(${literal}`, "gm"))].length;
      if (quantas !== 1) faltando.push({ id: "testes-quorum:ausente", arquivo, motivo: `o teste de quorum '${nome}' tem ${quantas} declaracao(oes) em ${arquivo} (exigida exatamente 1): removido, renomeado ou duplicado` });
      else conferidos += 1;
    }
  }
  const pkgPath = path.join(projectRoot, "package.json");
  if (fs.existsSync(pkgPath)) {
    let cmd = "";
    try { cmd = (JSON.parse(fs.readFileSync(pkgPath, "utf8")).scripts || {})["research:testes-quorum"] || ""; } catch { cmd = ""; }
    const padrao = (cmd.match(/--test-name-pattern="([^"]+)"/) || [])[1];
    if (padrao) {
      const re = new RegExp(padrao);
      for (const nome of declarados) if (re.test(nome) && !naLista.has(nome)) faltando.push({ id: "testes-quorum:fora-da-lista", arquivo: "package.json", motivo: `o filtro de research:testes-quorum seleciona '${nome}' e TESTES_QUORUM nao o nomeia: teste de quorum fora da lista nao e cobrado` });
    }
  }
  return conferidos;
}

function conferir(projectRoot) {
  const faltando = [];
  // T-317: a conferencia dos corpos vem ANTES de `noEscopo` e nao depende dele. Reescrever
  // `noEscopo` para devolver `false` fazia `conferir` sair com `ok: true` e zero conferencias,
  // e o digesto do corpo de `noEscopo` nunca seria lido. A pergunta "e copia do repositorio"
  // e refeita aqui sem chamar a funcao guardada.
  const copiaDoRepositorio = fs.existsSync(path.join(projectRoot, "AGENTS.md")) || fs.existsSync(path.join(projectRoot, ".git"));
  if (copiaDoRepositorio) conferirCorpos(projectRoot, faltando);
  const testesQuorumConferidos = copiaDoRepositorio ? conferirTestesQuorum(projectRoot, faltando) : 0;
  if (!noEscopo(projectRoot)) return { ok: faltando.length === 0, faltando, conferidas: 0, escopo: "fora", testesQuorumConferidos };
  if (ANCORAS.length < ANCORAS_MINIMAS) {
    faltando.push({ id: "invariante-contagem", arquivo: "research/ferramentas/catraca-normativa.js", motivo: `a lista tem ${ANCORAS.length} ancoras e ANCORAS_MINIMAS exige ${ANCORAS_MINIMAS}` });
  }
  const cobertos = new Set(ANCORAS.map((a) => a.arquivo));
  for (const arquivo of ARQUIVOS_N3) {
    if (!cobertos.has(arquivo)) faltando.push({ id: "invariante-cobertura", arquivo, motivo: "arquivo de nivel 3 sem nenhuma ancora" });
  }
  // T-177: as duas invariantes da propria lista. Sem elas, rebaixar as 26 ancoras a tokens
  // inocuos deixava `ANCORAS.length` e `ANCORAS_MINIMAS` intactos e a catraca aprovava.
  for (const a of ANCORAS) {
    if (normalizar(a.texto).length < TAMANHO_MINIMO_ANCORA) {
      faltando.push({ id: "invariante-tamanho", arquivo: "research/ferramentas/catraca-normativa.js", motivo: `a ancora '${a.id}' tem texto de ${normalizar(a.texto).length} caracteres normalizados e o minimo e ${TAMANHO_MINIMO_ANCORA}: ancora curta nao ancora nada` });
    }
  }
  const digestoAtual = digestoDasAncoras();
  if (digestoAtual !== ANCORAS_SHA256) {
    faltando.push({ id: "invariante-digesto", arquivo: "research/ferramentas/catraca-normativa.js", motivo: `o digesto da lista de ancoras e ${digestoAtual} e ANCORAS_SHA256 declara ${ANCORAS_SHA256}` });
  }
  // O digesto e repetido no arquivo de teste, que tambem e de nivel 3: trocar os textos das
  // ancoras passa a exigir DOIS arquivos guardados, e nao um.
  const testeCatraca = path.join(projectRoot, "research/testes/catraca-normativa.test.js");
  if (!fs.existsSync(testeCatraca)) faltando.push({ id: "invariante-digesto-espelhado", arquivo: "research/testes/catraca-normativa.test.js", motivo: "arquivo de nivel 3 ausente: nao ha onde conferir o digesto espelhado" });
  else if (!fs.readFileSync(testeCatraca, "utf8").includes(ANCORAS_SHA256)) {
    faltando.push({ id: "invariante-digesto-espelhado", arquivo: "research/testes/catraca-normativa.test.js", motivo: `o teste nao repete ANCORAS_SHA256 (${ANCORAS_SHA256}); o digesto da lista deixou de ter segunda copia guardada` });
  }

  const cache = new Map();
  const janelasConferidas = new Set();
  for (const ancora of ANCORAS) {
    if (!cache.has(ancora.arquivo)) {
      const alvo = path.join(projectRoot, ancora.arquivo);
      cache.set(ancora.arquivo, fs.existsSync(alvo) ? fs.readFileSync(alvo, "utf8") : null);
    }
    const bruto = cache.get(ancora.arquivo);
    if (bruto === null) { faltando.push({ id: ancora.id, arquivo: ancora.arquivo, motivo: "arquivo de nivel 3 ausente" }); continue; }

    // T-177, conserto 1: a ancora vale DENTRO da janela da secao. Superficie sem janela
    // declarada (o proprio mecanismo, que e codigo) continua valendo no arquivo inteiro.
    const janela = JANELAS[ancora.superficie];
    let escopoTexto = bruto;
    if (janela) {
      const recorte = janelaDe(bruto, janela.titulo);
      if (recorte === null) {
        faltando.push({ id: ancora.id, arquivo: ancora.arquivo, superficie: ancora.superficie, motivo: `a secao '${janela.titulo}' nao existe no arquivo: a janela inteira sumiu`, texto: ancora.texto });
        continue;
      }
      escopoTexto = recorte;
      // Marcadores de anulacao, uma vez por janela e nao uma vez por ancora.
      if (!janelasConferidas.has(ancora.superficie)) {
        janelasConferidas.add(ancora.superficie);
        for (const m of marcadoresNaJanela(recorte, { arquivo: ancora.arquivo, janela: ancora.superficie })) {
          if (m.excecao) continue;
          faltando.push({ id: `marcador-anulacao:${ancora.superficie}`, arquivo: ancora.arquivo, superficie: ancora.superficie, motivo: `marcador de anulacao '${m.marcador}' dentro da janela, linha ${m.linha} da secao: ${m.texto.slice(0, 120)}`, texto: m.texto });
        }
      }
    }

    // T-177, conserto 2 do achado 1: ponto de chamada e LINHA INTEIRA. `// chamada(...)` e
    // `if (env) chamada(...)` preservam o substring e deixam de preservar a linha.
    if (ancora.linhaInteira) {
      const alvoNorm = normalizar(ancora.texto);
      const casou = escopoTexto.split("\n").filter((l) => normalizar(l) === alvoNorm).length;
      const minimo = ancora.ocorrencias || 1;
      if (casou < minimo) faltando.push({ id: ancora.id, arquivo: ancora.arquivo, superficie: ancora.superficie, motivo: `ancora de linha inteira presente ${casou}x, exigido ${minimo}x (substring nao basta: comentar ou condicionar a linha reprova)`, texto: ancora.texto });
      continue;
    }

    const minimo = ancora.ocorrencias || 1;
    const achadas = ocorrencias(normalizar(ancora.texto), normalizar(escopoTexto));
    if (achadas < minimo) faltando.push({ id: ancora.id, arquivo: ancora.arquivo, superficie: ancora.superficie, motivo: `ancora presente ${achadas}x${janela ? " na janela da secao" : ""}, exigido ${minimo}x`, texto: ancora.texto });
  }
  return { ok: faltando.length === 0, faltando, conferidas: ANCORAS.length, testesQuorumConferidos };
}

// Adaptador para `validar.js`: empurra cada ancora perdida como erro. A mensagem cita a
// superficie e o motivo, porque quem le a saida precisa saber QUAL clausula sumiu.
function conferirCatraca(projectRoot, issues) {
  const resultado = conferir(projectRoot);
  for (const f of resultado.faltando) {
    issues.push(`${f.arquivo}: catraca de norma (T-176, nivel 3) reprovou '${f.id}'${f.superficie ? ` [${f.superficie}]` : ""}: ${f.motivo}`);
  }
  return resultado;
}

if (require.main === module) {
  const argv = process.argv.slice(2);
  const comando = argv[0];
  const flag = (nome) => { const i = argv.indexOf(`--${nome}`); return i >= 0 ? argv[i + 1] : undefined; };
  const raiz = path.resolve(flag("root") || path.resolve(__dirname, "..", ".."));
  if (comando === "quorum") {
    const id = flag("id");
    if (!id) { console.error("Uso: catraca-normativa.js quorum --id T-XXX [--root <projectRoot>]"); process.exitCode = 2; }
    else {
      const todas = linhagensDaTarefa(raiz, id);
      const comPapel = linhagensDaTarefa(raiz, id, { comPapel: true });
      const exigido = NIVEIS[3].quorum;
      console.log(`${id}: rotulos=${todas.rotulos.length} [${todas.rotulos.join(" | ")}] (TODAS as transicoes; nao e o quorum)`);
      console.log(`${id}: linhagens com papel=${comPapel.linhagens.length} [${comPapel.linhagens.join(" | ")}]`);
      for (const papel of ["executor", "critico", "integrador"]) {
        console.log(`${id}:   ${papel}: ${comPapel.papeis[papel] ? comPapel.papeis[papel].join(" | ") : "AUSENTE"}`);
      }
      const ok = comPapel.linhagens.length >= exigido;
      console.log(`${id}: quorum nivel 3 = ${exigido} ${NIVEIS[3].unidade} com papel -> ${ok ? "ATINGIDO" : "NAO ATINGIDO"}`);
      if (!ok) process.exitCode = 1;
    }
  } else if (comando === "conferir" || comando === undefined) {
    const r = conferir(raiz);
    if (r.ok) console.log(`[CATRACA] PASSOU: ${r.conferidas} ancoras de nivel 3 intactas em ${ARQUIVOS_N3.length} arquivos (raiz: ${raiz})`);
    else {
      console.error(`[CATRACA] REPROVOU (${r.faltando.length} ancora(s) removida(s) ou enfraquecida(s)) — raiz: ${raiz}`);
      r.faltando.forEach((f) => console.error(`- ${f.arquivo}: ${f.id}${f.superficie ? ` [${f.superficie}]` : ""}: ${f.motivo}`));
      process.exitCode = 1;
    }
  } else {
    console.error("Uso: catraca-normativa.js conferir|quorum");
    process.exitCode = 2;
  }
}

module.exports = { ANCORAS, ANCORAS_MINIMAS, ANCORAS_SHA256, ARQUIVOS_ANCORADOS, ARQUIVOS_N3, CORPOS_DIGESTOS, CORPOS_GUARDADOS, CORPOS_SHA256, EXCECOES_MARCADOR, JANELAS, LINHAGENS_QUE_SAO_PAPEL, MARCADORES_ANULACAO, NIVEIS, TAMANHO_MINIMO_ANCORA, TESTES_QUORUM, conferir, conferirTestesQuorum, conferirCatraca, digestoDasAncoras, digestoDosCorpos, janelaDe, linhagemDe, linhagensDaTarefa, marcadoresNaJanela, noEscopo, normalizar, semAcentos, transicaoComPapel };

## research/ferramentas/gate-testes-quorum.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.gate-testes-quorum
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30
"use strict";

// T-318 (OP-1040) — o gate dos testes de quorum de nivel 3, agora cego a nada do que o
// `node --test` perdoa. `npm run research:testes-quorum` roda os testes por NOME e sai 0 quando
// um teste foi pulado (`test.skip`, `test.todo`, `{ skip: true }`, `t.skip()`) ou quando um
// teste simplesmente nao existe mais: o filtro por nome nao tem como saber o que deveria ter
// rodado. T-317 mediu o caso QI: reescrita coordenada mais `test.skip` nas rotas A e B de T-196
// e remocao delas da lista do teste (i) passava no gate e na catraca.
//
// O QUE ESTE GATE FAZ: le o TAP do `node --test` sobre os arquivos de `TESTES_QUORUM` (lista de
// `catraca-normativa.js`, nivel 3, com digesto no teste espelho) e exige, de uma vez: cada nome
// da lista executado e `ok`, nenhum `# SKIP` nem `# TODO`, `# fail`, `# cancelled`, `# skipped`
// e `# todo` zerados no resumo, e `# tests` e `# pass` pelo menos do tamanho da lista.
//
// ONDE RODA NO FLUXO: `guardas-superficie.js` (`research:superficies`, a segunda perna de
// `research:preflight`) chama `rodarEImprimir`; essa linha e ancora de nivel 3. As duas linhas
// de `package.json` que ja eram ancora NAO mudaram: o gate velho segue rodando (e mais lento,
// porque roda de novo os mesmos testes); este e o que enxerga o que o velho perdoa.
//
// O LIMITE, DITO SEM EUFEMISMO: a lista, este arquivo e o teste espelho moram no mesmo
// repositorio que a reescrita. Quem reescreve o gate, a lista, o digesto e o espelho num ato so
// passa; o que o segura e o quorum de 3 linhagens, que e cobrado pelo codigo reescrito. Um teste
// de mesmo nome com o corpo esvaziado tambem passa (este gate le o resultado, nao a assercao).
// Medido em `research/tarefas/T-318/outbox/resultado.md`, secao 5.

const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const escaparRegex = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Confere a saida TAP contra os nomes esperados. Nao executa nada: recebe texto. Os testes de
// quorum sao todos de nivel raiz (sem `describe`), entao so as linhas sem recuo contam.
function conferirSaidaTap(saida, esperados) {
  const problemas = [];
  const linhas = String(saida || "").split(/\r?\n/);
  const vistos = new Map();
  for (const l of linhas) {
    const m = /^(not ok|ok) \d+ - (.*)$/.exec(l);
    if (!m) continue;
    const diretiva = /^(.*?) # (SKIP|TODO)\b.*$/i.exec(m[2]);
    const nome = diretiva ? diretiva[1] : m[2];
    vistos.set(nome, { ok: m[1] === "ok", diretiva: diretiva ? diretiva[2].toUpperCase() : null });
  }
  for (const nome of esperados) {
    const v = vistos.get(nome);
    if (!v) problemas.push(`teste de quorum ausente da saida (removido, renomeado ou filtrado): ${nome}`);
    else if (!v.ok) problemas.push(`teste de quorum FALHOU: ${nome}`);
    else if (v.diretiva) problemas.push(`teste de quorum com # ${v.diretiva} (nao executou a assercao): ${nome}`);
  }
  const resumo = {};
  for (const l of linhas) {
    const m = /^# (tests|pass|fail|cancelled|skipped|todo) (\d+)\s*$/.exec(l);
    if (m) resumo[m[1]] = Number(m[2]);
  }
  for (const k of ["tests", "pass", "fail", "cancelled", "skipped", "todo"]) {
    if (resumo[k] === undefined) { problemas.push(`o resumo do TAP nao traz '# ${k}': saida truncada ou reporter trocado`); }
  }
  if (resumo.fail > 0) problemas.push(`o resumo do TAP declara # fail ${resumo.fail}`);
  if (resumo.cancelled > 0) problemas.push(`o resumo do TAP declara # cancelled ${resumo.cancelled}`);
  if (resumo.skipped > 0) problemas.push(`o resumo do TAP declara # skipped ${resumo.skipped}`);
  if (resumo.todo > 0) problemas.push(`o resumo do TAP declara # todo ${resumo.todo}`);
  if (resumo.tests !== undefined && resumo.tests < esperados.length) problemas.push(`# tests ${resumo.tests} < ${esperados.length} testes esperados`);
  if (resumo.pass !== undefined && resumo.pass < esperados.length) problemas.push(`# pass ${resumo.pass} < ${esperados.length} testes esperados`);
  return { ok: problemas.length === 0, problemas, resumo, executados: vistos.size };
}

// Roda `node --test` de verdade sobre os arquivos da lista, so com os nomes da lista, e confere o TAP.
function rodarGate({ raiz, testes, node = process.execPath }) {
  const esperados = testes.flatMap((t) => t.nomes);
  const args = ["--test", "--test-reporter=tap"];
  for (const nome of esperados) args.push(`--test-name-pattern=^${escaparRegex(nome)}$`);
  for (const t of testes) args.push(path.join(raiz, t.arquivo));
  // NODE_TEST_CONTEXT, herdado quando este gate roda DENTRO de um teste, faz o `node --test` filho se comportar
  // como subteste e calar o reporter: sem tirar a variavel, o TAP some e o gate leria uma saida vazia.
  const env = { ...process.env }; delete env.NODE_TEST_CONTEXT;
  const r = spawnSync(node, args, { cwd: raiz, env, encoding: "utf8", maxBuffer: 1 << 28, windowsHide: true, timeout: 20 * 60 * 1000 });
  const conferido = conferirSaidaTap((r.stdout || "") + "\n" + (r.stderr || ""), esperados);
  if (r.error) conferido.problemas.push(`node --test nao rodou: ${r.error.message}`);
  else if (r.status !== 0) conferido.problemas.push(`node --test saiu com status ${r.status}`);
  conferido.ok = conferido.problemas.length === 0;
  return { ...conferido, status: r.status, esperados: esperados.length };
}

function rodarEImprimir(raiz) {
  // Raiz sintetica de teste (sem a catraca): nao ha lista de testes de quorum para exigir. A raiz real tem a catraca,
  // e apagar o arquivo derruba validar.js (o `require` dele e ancora) antes de este caminho importar.
  if (!fs.existsSync(path.join(raiz, "research", "ferramentas", "catraca-normativa.js"))) { console.log("[GATE-QUORUM] nao se aplica: a raiz nao tem catraca-normativa.js (raiz sintetica)"); return 0; }
  const { TESTES_QUORUM } = require(path.join(raiz, "research", "ferramentas", "catraca-normativa.js"));
  const r = rodarGate({ raiz, testes: TESTES_QUORUM });
  if (!r.ok) {
    console.error(`[GATE-QUORUM] FALHOU (${r.problemas.length} problema(s)): ${r.esperados} testes de quorum esperados, ${r.executados} nomes vistos no TAP`);
    r.problemas.forEach((p) => console.error(`- ${p}`));
    return 1;
  }
  console.log(`[GATE-QUORUM] PASSOU: ${r.esperados} testes de quorum executados, 0 skip, 0 todo, 0 fail, 0 cancelled (TAP de node --test)`);
  return 0;
}

if (require.main === module) process.exitCode = rodarEImprimir(path.resolve(__dirname, "..", ".."));

module.exports = { conferirSaidaTap, rodarGate, rodarEImprimir };

## research/ferramentas/auditar-escala.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.auditar-escala
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-11
// atualizado_em: 2026-08-11
"use strict";

// Varre os claims procurando UMA classe de defeito: grandeza afirmada no enunciado que o
// artefato citado nao alcanca.
//
// A classe foi descoberta a mao em `C-041` — o claim afirma 50,8 milhoes de primos citando
// um script que varre 10^7 (~620 mil); o numero vem de outro script, nao citado. Achar isso
// exigiu ler o fonte. Esta ferramenta existe para que a proxima ocorrencia nao precise de
// ninguem lendo fonte.
//
// O que ela NAO faz, e e importante: nao decide se o claim esta certo. Um claim pode estar
// correto e mal citado (`C-041` esta), e pode estar errado com citacao impecavel. Ela mede
// so o elo entre a grandeza afirmada e o alcance declarado no artefato.
//
// Falso positivo e aceitavel e esperado; silencio nao e. Toda incerteza vira
// `nao_verificavel` COM MOTIVO, nunca omissao.

const fs = require("node:fs");
const path = require("node:path");
const { parseRegistryFile } = require("../../lib/registry-parser");
const { caminhoLegado, raizLegada } = require("../../lib/legado");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
// A varredura cobre SO a raiz do legado (`legacy/` hoje, `obsidian/` antes de 425706c), e a
// mensagem emitida abaixo dizia "nao encontrado no
// repositorio" — afirmacao sobre o repositorio inteiro tirada de um indice de um diretorio.
// Ha codigo executavel fora daqui: `lib/`, `bin/`, `brain.js`, `server.js` e 61 `.cpp` em
// `primesieve_src/`. T-010 herdou a frase e concluiu "artefato citado nao existe no
// repositorio" para 3 claims, sem qualificar o escopo, e o parecer unico nao pegou.
//
// Mesma classe do defeito da negativa em `preparar-linhagem.js`: relatar a varredura, nao
// o mundo. Se a lista mudar, a mensagem acompanha sozinha.
// A raiz vem de `legado.js` e nao de literal: a varredura e o denominador da mensagem
// ("nao encontrado em X"), e uma raiz errada aqui produz negativa verdadeira sobre lugar
// nenhum. Foi o que aconteceu entre 18 e 21/ago, quando `obsidian/` deixou de existir.
const BUSCA = [raizLegada(PROJECT_ROOT)];

// E uma raiz AUSENTE produz a mesma negativa, so que sem nenhum sinal. Medido em 2026-08-26
// numa revisao adversarial da liberacao de `OP-414`: com `legacy/` presente, os 80 claims saem
// como `{nao_verificavel:78, nao_alcanca:1, alcanca:1}`; com a pasta removida, saem como
// `{nao_verificavel:80}` — o unico `alcanca` e o unico `nao_alcanca` somem — e o processo
// termina com codigo 0 nos dois casos. Veredito trocado em silencio e pior que veredito
// ausente: quem le a saida nao tem como distinguir "auditei e nao alcanca" de "nao tinha o
// que auditar".
//
// `fontes-legadas/` nao resolve isto e nao foi feita para resolver: ela guarda as 547 origens
// DECLARADAS no manifesto, e esta varredura precisa da arvore inteira. Entao a checagem e
// explicita e barulhenta, e a decisao de seguir mesmo assim tem de ser escrita na linha de
// comando.
// A checagem NAO e `existsSync(BUSCA[0])`. Sem `legacy/`, `raizLegada` cai para
// `fontes-legadas/`, que existe — e uma guarda por existencia passaria batido enquanto varria
// 548 arquivos no lugar de 4.043. O que decide e se a raiz resolvida e a arvore COMPLETA.
const raizResolvida = BUSCA[0];
const raizParcial = raizResolvida === "fontes-legadas";
const raizSumida = !fs.existsSync(path.join(PROJECT_ROOT, raizResolvida));
const varreduraIncompleta = raizParcial || raizSumida;

if (varreduraIncompleta && !process.argv.includes("--sem-legado")) {
  console.error(`[auditar-escala] varredura incompleta: raiz resolvida = ${raizResolvida}`);
  console.error("");
  if (raizParcial) {
    console.error("`fontes-legadas/` guarda apenas as 547 origens DECLARADAS no manifesto, nao a");
    console.error("arvore legada inteira. Esta ferramenta procura o artefato citado por cada claim,");
    console.error("e a maioria deles nao e origem declarada de entidade nenhuma.");
  } else {
    console.error("Nenhuma raiz legada existe em disco.");
  }
  console.error("");
  console.error("Rodar assim faz TODO claim sair como `nao_verificavel` — o que nao e um");
  console.error("resultado, e a ausencia de um. Medido em 2026-08-26: com a arvore completa os");
  console.error("80 claims saem `{nao_verificavel:78, nao_alcanca:1, alcanca:1}`; sem ela, saem");
  console.error("`{nao_verificavel:80}`. Dois vereditos trocados, e antes desta guarda o processo");
  console.error("terminava com codigo 0 nos dois casos.");
  console.error("");
  console.error("Se a intencao e mesmo auditar sem a arvore legada, declare: --sem-legado");
  process.exit(2);
}
if (varreduraIncompleta) {
  console.error(`[auditar-escala] AVISO: --sem-legado ativo; raiz resolvida = ${raizResolvida}.`);
  console.error("[auditar-escala] Todo `nao_verificavel` abaixo significa `nao procurado`, nao `procurado e nao achado`.");
}

// --- grandezas afirmadas no enunciado -------------------------------------------------
// Ordem importa: 10^12 casa antes de 12 solto.
const PADROES = [
  { re: /(\d+(?:[.,]\d+)?)\s*[·x×*]?\s*10\s*\^?\s*\{?(\d+)\}?/gi, valor: (m) => Number(String(m[1]).replace(",", ".")) * 10 ** Number(m[2]) },
  { re: /10([⁰-⁹²³¹]+)/g, valor: (m) => 10 ** Number([...m[1]].map(sobrescrito).join("")) },
  { re: /(\d+(?:[.,]\d+)?)\s*(?:milh(?:o|õ)es|milhao|milhões|M)\b/gi, valor: (m) => Number(String(m[1]).replace(",", ".")) * 1e6 },
  { re: /(\d+(?:[.,]\d+)?)\s*(?:bilh(?:o|õ)es|bilhao|B)\b/gi, valor: (m) => Number(String(m[1]).replace(",", ".")) * 1e9 },
  { re: /(\d{1,3}(?:\.\d{3}){2,})/g, valor: (m) => Number(m[1].split(".").join("")) },
  { re: /\b(\d{4,})\b/g, valor: (m) => Number(m[1]) },
];

const SOBRESCRITOS = { "⁰": 0, "¹": 1, "²": 2, "³": 3, "⁴": 4, "⁵": 5, "⁶": 6, "⁷": 7, "⁸": 8, "⁹": 9 };
function sobrescrito(caractere) { return SOBRESCRITOS[caractere] ?? ""; }

function grandezas(texto) {
  const achados = [];
  for (const { re, valor } of PADROES) {
    re.lastIndex = 0;
    for (const m of texto.matchAll(re)) {
      const v = valor(m);
      if (Number.isFinite(v) && v >= 1000) achados.push({ trecho: m[0].trim(), valor: v });
    }
  }
  return achados;
}

// --- alcance declarado no artefato ----------------------------------------------------
// Le limites literais do fonte. Nao executa nada: o objetivo e comparar o que o codigo
// DECLARA com o que o claim AFIRMA, e executar mudaria a pergunta.
// Dois niveis, e a ordem entre eles e o conserto de um erro que a primeira versao cometeu.
//
// A primeira versao tomava o MAIOR literal numerico do fonte. Em `frente_a_nicolas.cpp` isso
// pegou um `1e18` — que nao e o limite da varredura, e sim uma constante de comparacao — e
// concluiu que o script alcancava 10^18. O script varre 10^7. A ferramenta deu 'alcanca'
// exatamente no caso para o qual foi construida.
//
// Limite NOMEADO (LIMIT, NMAX, BOUND...) e uma declaracao de intencao do autor; literal solto
// e ruido. Quando ha nomeado, so ele vale.
const LIMITES_NOMEADOS = [
  /\b(?:[A-Z_]*(?:LIMIT|LIMITE|MAX|BOUND|CEIL|TOPO)[A-Z_]*)\s*=\s*([0-9][0-9_']*)(?:ULL|UL|LL|L|u)?/g,
  /\b(?:[A-Z_]*(?:LIMIT|LIMITE|MAX|BOUND)[A-Z_]*)\s*=\s*1e(\d+)\b/gi,
  /\b(?:[A-Z_]*(?:LIMIT|LIMITE|MAX|BOUND)[A-Z_]*)\s*=\s*10\s*\*\*\s*(\d+)/g,
];
const LIMITES_SOLTOS = [
  /\brange\s*\(\s*(?:[0-9_]+\s*,\s*)?([0-9][0-9_]*)\s*\)/g,
  /\b10\s*\*\*\s*(\d+)\b/g,
  /\b1e(\d+)\b/gi,
];

function coletar(fonte, padroes, exponencial) {
  let maior = 0;
  const evidencias = [];
  for (const re of padroes) {
    re.lastIndex = 0;
    for (const m of fonte.matchAll(re)) {
      const v = exponencial(re) ? 10 ** Number(m[1]) : Number(String(m[1]).replace(/[_']/g, ""));
      if (!Number.isFinite(v) || v < 1000) continue;
      if (v > maior) maior = v;
      evidencias.push(`${m[0].trim()} -> ${v.toExponential(2)}`);
    }
  }
  return { maior, evidencias: evidencias.slice(0, 4) };
}

function alcance(fonte) {
  const nomeados = coletar(fonte, LIMITES_NOMEADOS, (re) => /1e|\*\*/.test(re.source));
  if (nomeados.maior) return { ...nomeados, origem: "limite nomeado" };
  const soltos = coletar(fonte, LIMITES_SOLTOS, (re) => /1e|\*\*/.test(re.source));
  return { ...soltos, origem: soltos.maior ? "literal solto (sem limite nomeado no fonte)" : "nenhum" };
}

// O claim conta PRIMOS; o script declara um limite em x. Comparar os dois numeros crus
// compara unidades diferentes. Quando o enunciado fala em primos, o alcance efetivo do
// script e pi(limite), nao o limite — e a diferenca e de duas ordens de grandeza.
const contaPrimos = (texto) => /\bprimos?\b/i.test(texto);
const piAprox = (x) => (x < 3 ? 0 : x / Math.log(x));

// --- localizacao do artefato ----------------------------------------------------------
function indiceDeArquivos() {
  const indice = new Map();
  const andar = (dir) => {
    let entradas;
    try { entradas = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
    for (const e of entradas) {
      if (e.name === "node_modules" || e.name.startsWith(".git")) continue;
      const alvo = path.join(dir, e.name);
      if (e.isDirectory()) andar(alvo);
      else {
        if (!indice.has(e.name)) indice.set(e.name, []);
        indice.get(e.name).push(path.relative(PROJECT_ROOT, alvo).split(path.sep).join("/"));
      }
    }
  };
  for (const raiz of BUSCA) andar(path.join(PROJECT_ROOT, raiz));
  return indice;
}

const EXECUTAVEL = /\.(c|cc|cpp|cxx|h|hpp|py|js|mjs|ts|rs|go|java|sh)$/i;

function artefatosCitados(evidencia, indice) {
  const nomes = [...String(evidencia).matchAll(/`([^`]+)`/g)].map((m) => m[1].trim());
  const soltos = String(evidencia).match(/\b[\w.-]+\.(?:c|cc|cpp|py|js|rs|go|sh)\b/g) || [];
  const candidatos = [...new Set([...nomes, ...soltos])].map((n) => n.split("/").pop());
  const resolvidos = [];
  const ausentes = [];
  for (const nome of candidatos) {
    if (!EXECUTAVEL.test(nome)) continue;
    const caminhos = indice.get(nome);
    if (caminhos && caminhos.length) resolvidos.push({ nome, caminhos });
    else ausentes.push(nome);
  }
  return { resolvidos, ausentes, citadosNaoExecutaveis: candidatos.filter((n) => !EXECUTAVEL.test(n)) };
}

// --- auditoria ------------------------------------------------------------------------
// Tolerancia: o claim arredonda ("50.8M" para 50.847.534), e o script pode varrer um pouco
// alem. So conta como 'nao alcanca' quando a folga passa de 20% — abaixo disso e
// arredondamento, nao exagero.
const FOLGA = 1.2;

function auditar(projectRoot = PROJECT_ROOT) {
  const registry = parseRegistryFile(caminhoLegado(projectRoot, "brain", "REGISTRY.md"));
  const indice = indiceDeArquivos();
  const linhas = [];
  for (const claim of registry.claims) {
    const afirmadas = grandezas(String(claim.claim || ""));
    const { resolvidos, ausentes, citadosNaoExecutaveis } = artefatosCitados(claim.evidence, indice);

    if (!afirmadas.length) {
      linhas.push({ id: claim.id, veredito: "nao_verificavel", motivo: "enunciado nao afirma grandeza numerica >= 1000" });
      continue;
    }
    const maiorAfirmada = afirmadas.reduce((a, b) => (b.valor > a.valor ? b : a));
    if (!resolvidos.length) {
      const motivo = ausentes.length
        ? `artefato citado nao encontrado sob ${BUSCA.join(", ")}/ (escopo da varredura, nao o repositorio inteiro): ${ausentes.join(", ")}`
        : citadosNaoExecutaveis.length
          ? `evidencia cita documento, nao codigo: ${citadosNaoExecutaveis.slice(0, 3).join(", ")}`
          : "evidencia nao cita artefato executavel";
      linhas.push({ id: claim.id, veredito: "nao_verificavel", motivo, afirmada: maiorAfirmada });
      continue;
    }
    let melhor = { maior: 0, evidencias: [], caminho: null };
    for (const artefato of resolvidos) {
      for (const caminho of artefato.caminhos) {
        let fonte;
        try { fonte = fs.readFileSync(path.join(projectRoot, caminho), "utf8"); } catch { continue; }
        const a = alcance(fonte);
        if (a.maior > melhor.maior) melhor = { ...a, caminho };
      }
    }
    if (!melhor.maior) {
      linhas.push({
        id: claim.id, veredito: "nao_verificavel", afirmada: maiorAfirmada,
        motivo: `artefato encontrado mas nao declara limite literal: ${resolvidos.map((r) => r.nome).join(", ")}`,
      });
      continue;
    }
    const emPrimos = contaPrimos(String(claim.claim || ""));
    const efetivo = emPrimos ? piAprox(melhor.maior) : melhor.maior;
    const alcanca = efetivo * FOLGA >= maiorAfirmada.valor;
    linhas.push({
      id: claim.id,
      veredito: alcanca ? "alcanca" : "nao_alcanca",
      afirmada: maiorAfirmada,
      alcance: melhor.maior,
      artefato: melhor.caminho,
      evidenciasDeLimite: melhor.evidencias,
      unidade: emPrimos ? `contagem de primos; alcance efetivo pi(${melhor.maior.toExponential(2)}) = ${efetivo.toExponential(2)}` : "grandeza direta",
      motivo: alcanca
        ? `${maiorAfirmada.trecho} <= alcance efetivo ${efetivo.toExponential(2)} (${melhor.origem})`
        : `enunciado afirma ${maiorAfirmada.trecho} (${maiorAfirmada.valor.toExponential(2)}); o artefato citado alcanca ${efetivo.toExponential(2)}${emPrimos ? ` primos, de um limite ${melhor.maior.toExponential(2)}` : ""} (${melhor.origem})`,
    });
  }
  return linhas;
}

if (require.main === module) {
  const linhas = auditar();
  const contagem = {};
  for (const l of linhas) contagem[l.veredito] = (contagem[l.veredito] || 0) + 1;
  for (const l of linhas.filter((x) => x.veredito === "nao_alcanca")) {
    console.log(`[NAO ALCANCA] ${l.id}: ${l.motivo}`);
    console.log(`              artefato: ${l.artefato}`);
    console.log(`              limites lidos: ${l.evidenciasDeLimite.join(" | ")}`);
  }
  console.log("");
  console.log(`${linhas.length} claims auditados: ${JSON.stringify(contagem)}`);
  if (process.argv.includes("--tudo")) {
    for (const l of linhas.filter((x) => x.veredito !== "nao_alcanca")) console.log(`  ${l.veredito.padEnd(16)} ${l.id}  ${l.motivo}`);
  }
}

module.exports = { alcance, auditar, grandezas };

## research/ferramentas/sobrepor-nota.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.sobrepor-nota
// tipo_documento: evidencia.codigo
// estado_documental: em_revisao
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-11
// atualizado_em: 2026-10-11
"use strict";

// Acrescenta um OVERLAY DATADO a documento que ja existe em fase `preparada` ou `validada`
// (T-238, OP-890). `FONTES-E-ESCRITA.md` §2 admite para o legado "apenas overlay/relacao", e
// `preparar-linhagem.js aplicar` recusa destino existente: ate aqui a unica rota era edicao a
// mao (T-227 e T-228 em `research/linhagens/psq/` e `research/evidencias/brain/C-020/`).
//
// Invariantes que esta ferramenta garante, e que a mao humana nao garante:
//   1. NENHUM byte fora da insercao muda. O resultado e `antes[0..p] + bloco + antes[p..]`, e a
//      ferramenta REFAZ a conta ao contrario (remove o bloco, restaura a data) e exige igualdade
//      byte a byte com o original antes de gravar. Falhou, nada e escrito.
//   2. No modo `cabecalho`, o corpo verbatim (da linha `---` que fecha o cabecalho de
//      preparacao ate o fim) tem o sha256 conferido antes e depois.
//   3. O `.log.md` ja existe e e legivel ANTES de qualquer escrita; a entrada nasce com
//      tipo_mudanca `extensao`, e se o log falhar o alvo e restaurado ao estado original.
//   4. Overlay e DATADO (a primeira linha do texto carrega AAAA-MM-DD) e nao e repetido: bloco
//      identico ja presente no alvo e recusado, nao duplicado.
//   5. Fail-closed por ALLOWLIST: so research/linhagens/**.md (fase preparada/validada, linha obrigatoria
//      em propriedade.md) e research/evidencias/brain/*/evidencia.md. Fase migrada/legado, fontes-legadas/
//      (sem distinguir caixa), alvo com CR e alvo que nao decodifica UTF-8 limpo sao recusados.
//
// Dois locais de insercao:
//   cabecalho       documento de linhagem (`> **Documento migrado — fase preparada.**`): o texto
//                   entra como citacao (`> `) depois da ultima linha do cabecalho, antes do `---`
//                   que separa o corpo verbatim. Formato do precedente de 2026-10-10 (T-228).
//   antes-de-secao  dossie de evidencia: o texto (que traz o proprio titulo `## ...`) entra
//                   imediatamente antes da linha de titulo exata `--secao` (unica no documento).
//
// Esta ferramenta NAO muda estado epistemico, rigor, tipo, nem a tabela de propriedade.
// Papel de quem a roda: revisor-integrador, depois da barra do §2.5 de AGENTS.md.

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { dataLocal } = require("./metadata");
const { appendHistory } = require("./historico");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const PROPRIEDADE = path.join(PROJECT_ROOT, "research", "migracao", "propriedade.md");
const LOCAIS = new Set(["cabecalho", "antes-de-secao"]);
const MIN_MOTIVO = 20;

// ALLOWLIST explicita (RC-T-238 achado 1, OP-906). Fail-closed: o que nao casa aqui e recusado,
// mesmo que exista .md com .log.md irmao. Cada entrada diz se exige linha em propriedade.md.
//   linhagens   documento de linhagem preparado: a linha da tabela e OBRIGATORIA e a fase tem de
//               ser preparada ou validada.
//   dossie      research/evidencias/brain/<C-xxx>/evidencia.md (caso C-020): sem linha na tabela e
//               aceito; se houver linha, a fase tem de ser preparada ou validada.
const ALLOWLIST = [
  { nome: "linhagens", rx: /^research\/linhagens\/(?:[^/]+\/)+[^/]+\.md$/, exigeLinha: true },
  { nome: "dossie", rx: /^research\/evidencias\/brain\/[^/]+\/evidencia\.md$/, exigeLinha: false },
];
const FASES_OK = new Set(["preparada", "validada"]);

const sha256 = (texto) => crypto.createHash("sha256").update(texto, "utf8").digest("hex");
const relativo = (abs, root) => path.relative(root, abs).replace(/\\/g, "/");

function falhar(codigo, mensagem) {
  const erro = new Error(`[${codigo}] ${mensagem}`);
  erro.codigo = codigo;
  return erro;
}

// Fase do alvo segundo a tabela de propriedade, pela coluna de destino. Dossie de evidencia
// pode nao ter linha propria (o de C-020 nao tem): devolve `sem-linha`, e a decisao fica
// explicita no resultado em vez de ser assumida.
function faseDoAlvo(alvoRel, propriedadePath) {
  if (!fs.existsSync(propriedadePath)) return "sem-tabela";
  for (const linha of fs.readFileSync(propriedadePath, "utf8").split(/\r?\n/)) {
    if (!linha.startsWith("|")) continue;
    const c = linha.split("|").slice(1, -1).map((x) => x.trim());
    if (c.length === 7 && c[2] === alvoRel) return c[3];
  }
  return "sem-linha";
}

function limites(texto) {
  const linhas = texto.split("\n");
  const inicio = [];
  let off = 0;
  for (const l of linhas) { inicio.push(off); off += l.length + 1; }
  return { linhas, inicio };
}

// Posicao de insercao no modo `cabecalho`: logo depois da ultima linha nao vazia do bloco de
// citacao de preparacao, isto e, antes das linhas em branco que antecedem o `---` do corpo.
function posicaoCabecalho(texto) {
  const { linhas, inicio } = limites(texto);
  if (linhas[0] !== "---") throw falhar("SEM_FRONT_MATTER", "o alvo nao abre com front matter (`---` na linha 1)");
  const fimFm = linhas.indexOf("---", 1);
  if (fimFm === -1) throw falhar("SEM_FRONT_MATTER", "front matter nao fecha");
  let i = fimFm + 1;
  while (i < linhas.length && linhas[i].trim() === "") i += 1;
  if (!/^> \*\*Documento migrado/.test(linhas[i] || "")) {
    throw falhar("SEM_CABECALHO_DE_PREPARACAO", "depois do front matter nao ha o bloco `> **Documento migrado ...` de preparar-linhagem.js; use --local antes-de-secao");
  }
  let j = i;
  while (j < linhas.length && linhas[j] !== "---") j += 1;
  if (j >= linhas.length) throw falhar("SEM_FIM_DE_CABECALHO", "o bloco de preparacao nao fecha com linha `---`");
  let ultima = j - 1;
  while (ultima > i && linhas[ultima].trim() === "") ultima -= 1;
  if (!linhas[ultima].startsWith(">")) throw falhar("CABECALHO_INESPERADO", `ultima linha do cabecalho nao e citacao (l.${ultima + 1})`);
  // `fimCabecalhoLinha` = indice da linha `---` que abre o corpo verbatim.
  return { pos: inicio[ultima] + linhas[ultima].length + 1, fimCabecalhoLinha: j, corpoDesde: inicio[j] };
}

function blocoCabecalho(texto) {
  const corpo = texto.replace(/\n+$/, "").split("\n").map((l) => (l === "" ? ">" : `> ${l}`));
  return `>\n${corpo.join("\n")}\n`;
}

function posicaoSecao(texto, secao) {
  if (!secao) throw falhar("SEM_SECAO", "--secao e obrigatorio em --local antes-de-secao");
  const { linhas, inicio } = limites(texto);
  const achadas = linhas.map((l, i) => (l === secao ? i : -1)).filter((i) => i >= 0);
  if (achadas.length !== 1) throw falhar("ANCORA_NAO_UNICA", `a linha de titulo exata ${JSON.stringify(secao)} aparece ${achadas.length} vez(es); exijo exatamente 1`);
  return { pos: inicio[achadas[0]] };
}

function sobrepor(opts) {
  const root = opts.root || PROJECT_ROOT;
  const papel = opts.papel;
  const origem = opts.origem;
  const motivo = String(opts.motivo || "").trim();
  const data = opts.data || dataLocal();
  const local = opts.local;
  const propriedade = opts.propriedade || PROPRIEDADE;

  if (!papel || !origem) throw falhar("SEM_AUTORIA", "--papel e --origem sao obrigatorios: o registro diz quem sobrepos e por qual tarefa");
  if (motivo.length < MIN_MOTIVO) throw falhar("MOTIVO_CURTO", `--motivo precisa de ao menos ${MIN_MOTIVO} caracteres e dizer a CAUSA`);
  if (!LOCAIS.has(local)) throw falhar("LOCAL_INVALIDO", `--local deve ser um de: ${[...LOCAIS].join(", ")}`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data)) throw falhar("DATA_INVALIDA", "--data deve ser AAAA-MM-DD");

  const alvoAbs = path.resolve(root, opts.alvo || "");
  const alvoRel = relativo(alvoAbs, root);
  if (!alvoRel.endsWith(".md") || alvoRel.endsWith(".log.md")) throw falhar("ALVO_INVALIDO", "o alvo deve ser um .md que nao seja .log.md");
  // Windows ignora caixa no sistema de arquivos: compara em minusculas (RC-T-238 achado 2).
  if (alvoRel.toLowerCase().startsWith("fontes-legadas/") || alvoRel.startsWith("..") || path.isAbsolute(alvoRel)) throw falhar("FORA_DA_SUPERFICIE", `recusado: ${alvoRel} esta fora da superficie de overlay (fontes-legadas/ nao se edita)`);
  const regra = ALLOWLIST.find((r) => r.rx.test(alvoRel));
  if (!regra) throw falhar("FORA_DA_ALLOWLIST", `recusado: ${alvoRel} nao esta na allowlist (research/linhagens/**.md em fase preparada/validada; research/evidencias/brain/*/evidencia.md). Norma, schemas, tarefas e o resto nao recebem overlay por esta rota`);
  if (!fs.existsSync(alvoAbs)) throw falhar("ALVO_AUSENTE", `alvo inexistente: ${alvoRel}`);
  const logAbs = `${alvoAbs.slice(0, -3)}.log.md`;
  if (!fs.existsSync(logAbs)) throw falhar("LOG_AUSENTE", `historico ausente: ${relativo(logAbs, root)} — o overlay precisa da entrada, nada foi escrito`);

  const fase = faseDoAlvo(alvoRel, propriedade);
  if (fase === "migrada") throw falhar("FASE_MIGRADA", `${alvoRel} esta em fase migrada: overlay e rota de preparada/validada; em migrada o documento e editado pela via normal`);
  if (fase === "sem-tabela" || (fase === "sem-linha" && regra.exigeLinha)) throw falhar("FASE_NAO_DEMONSTRADA", `${alvoRel}: fase ${fase}; a regra ${regra.nome} exige linha em propriedade.md`);
  if (fase !== "sem-linha" && !FASES_OK.has(fase)) throw falhar("FASE_NAO_PERMITIDA", `${alvoRel} esta em fase ${fase}; so preparada ou validada`);

  // Decodificacao ESTRITA (RC-T-238 achado 4): byte invalido viraria U+FFFD na gravacao. BOM e
  // preservado (ignoreBOM), e a gravacao abaixo usa Buffer do mesmo texto.
  let original;
  try { original = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(fs.readFileSync(alvoAbs)); }
  catch { throw falhar("UTF8_INVALIDO", `${alvoRel} nao decodifica como UTF-8 limpo; gravar trocaria bytes por U+FFFD`); }
  if (original.includes("\r")) throw falhar("CRLF", "o alvo contem CR; a politica do repositorio e LF (.gitattributes) e a ferramenta nao reescreve fim de linha");

  const texto = String(opts.texto || "").replace(/\r\n/g, "\n").replace(/\n+$/, "");
  if (!texto.trim()) throw falhar("TEXTO_VAZIO", "texto do overlay vazio");
  const primeira = texto.split("\n").find((l) => l.trim()) || "";
  if (!/\d{4}-\d{2}-\d{2}/.test(primeira)) throw falhar("SEM_DATA", "overlay datado: a primeira linha do texto precisa carregar uma data AAAA-MM-DD");
  if (texto.split("\n").some((l) => l === "---")) throw falhar("TEXTO_COM_REGUA", "o texto contem uma linha `---`, que seria lida como fim de front matter ou de cabecalho");

  let pos;
  let bloco;
  let corpoDesde = null;
  if (local === "cabecalho") {
    const p = posicaoCabecalho(original);
    pos = p.pos;
    corpoDesde = p.corpoDesde;
    bloco = blocoCabecalho(texto);
  } else {
    pos = posicaoSecao(original, opts.secao).pos;
    bloco = `${texto}\n\n`;
  }
  if (original.includes(bloco)) throw falhar("JA_APLICADO", "bloco identico ja presente no alvo; nada foi escrito (idempotencia, nao duplicacao)");

  let novo = original.slice(0, pos) + bloco + original.slice(pos);

  // `atualizado_em` do front matter e o UNICO byte fora da insercao que pode mudar, e so a pedido.
  let dataAnterior = null;
  if (opts.atualizarData) {
    const m = novo.match(/^atualizado_em: (\d{4}-\d{2}-\d{2})$/m);
    const fm = novo.indexOf("\n---", 4);
    if (!m || m.index > fm) throw falhar("SEM_ATUALIZADO_EM", "--atualizar-data pedido, mas o front matter nao tem `atualizado_em: AAAA-MM-DD`");
    dataAnterior = m[1];
    novo = novo.slice(0, m.index) + `atualizado_em: ${data}` + novo.slice(m.index + m[0].length);
  }

  // Prova de ida-e-volta ANTES de gravar: desfaz a data, remove o bloco, compara com o original.
  let volta = novo;
  if (dataAnterior !== null) volta = volta.replace(/^atualizado_em: \d{4}-\d{2}-\d{2}$/m, `atualizado_em: ${dataAnterior}`);
  const bi = volta.indexOf(bloco, Math.max(0, pos - 1));
  volta = volta.slice(0, pos) + volta.slice(pos + bloco.length);
  if (bi < 0 || volta !== original) throw falhar("INVARIANTE", "a ida-e-volta nao devolve o original byte a byte; nada foi escrito");

  const corpoAntes = corpoDesde === null ? null : sha256(original.slice(corpoDesde));
  const corpoDepois = corpoDesde === null ? null : sha256(novo.slice(corpoDesde + bloco.length));
  if (corpoAntes !== corpoDepois) throw falhar("CORPO_ALTERADO", "sha256 do corpo verbatim mudou; nada foi escrito");

  const resultado = {
    alvo: alvoRel, local, fase, pos, bytesInseridos: Buffer.byteLength(bloco, "utf8"),
    sha256Antes: sha256(original), sha256Depois: sha256(novo), sha256CorpoVerbatim: corpoAntes, atualizouData: dataAnterior !== null,
    simulado: Boolean(opts.simular), entrada: null,
  };
  if (opts.simular) return resultado;

  fs.writeFileSync(alvoAbs, Buffer.from(novo, "utf8"));
  try {
    const { numero } = appendHistory(alvoAbs, { motivo, papel, origem, tipo: "extensao", data });
    resultado.entrada = numero;
  } catch (erro) {
    fs.writeFileSync(alvoAbs, Buffer.from(original, "utf8"));
    throw falhar("LOG_FALHOU", `entrada de historico falhou (${erro.message}); alvo restaurado ao original`);
  }
  return resultado;
}

function parseArgs(argv) {
  const o = {};
  for (let i = 0; i < argv.length; i += 1) {
    if (!argv[i].startsWith("--")) continue;
    const k = argv[i].slice(2);
    o[k] = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[(i += 1)] : "true";
  }
  return o;
}

function main(argv = process.argv.slice(2)) {
  const o = parseArgs(argv);
  if (!o.alvo || !o["texto-arquivo"] || !o.local) {
    console.log("uso: sobrepor-nota.js --alvo <doc.md> --local cabecalho|antes-de-secao [--secao '## Titulo']");
    console.log("       --texto-arquivo <nota.txt> --motivo <causa> --papel <revisor-integrador> --origem <tarefa>");
    console.log("       [--data AAAA-MM-DD] [--atualizar-data] [--simular]");
    return 1;
  }
  const r = sobrepor({
    alvo: o.alvo, local: o.local, secao: o.secao, texto: fs.readFileSync(path.resolve(o["texto-arquivo"]), "utf8"),
    motivo: o.motivo, papel: o.papel, origem: o.origem, data: o.data, atualizarData: o["atualizar-data"] === "true", simular: o.simular === "true",
  });
  console.log(JSON.stringify(r, null, 2));
  return 0;
}

if (require.main === module) {
  try { process.exitCode = main(); } catch (erro) { console.error(`[SOBREPOR] ${erro.message}`); process.exitCode = 1; }
}

module.exports = { sobrepor, posicaoCabecalho, posicaoSecao, blocoCabecalho, faseDoAlvo, main };

## research/ferramentas/propor.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.propor
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-12
// atualizado_em: 2026-09-07
"use strict";

// O canal pelo qual o executor propoe TAREFA e OPORTUNIDADE sem ganhar escrita na fila.
//
// O agente cientifico so escreve na propria `outbox/` — e essa restricao nao foi afrouxada
// para dar-lhe estes dois poderes. Ele escreve a PROPOSTA na outbox; quem cria de fato e o
// revisor, ao confirmar. Assim o item "os agentes podem criar tarefas" fica verdadeiro sem
// que ninguem que executa consiga encher a propria fila.
//
// A assimetria e de proposito: propor e barato e deve ser, porque a melhor hora de notar o
// proximo experimento e no meio do atual. Admitir e caro, e por isso e de outro ator.

const fs = require("node:fs");
const path = require("node:path");
const { createTask, tituloDeTarefa } = require("./tarefas");
const { dataLocal, parseMarkdownFile } = require("./metadata");
const { acquireLease, releaseLease } = require("./lease");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");

// OP-261: o root implicito pertence ao projeto, nao ao cwd de quem chamou o CLI. `--root`
// continua injetavel para testes e worktrees; relativo tambem e resolvido contra o projeto.
function raizDeTarefas(options = {}) {
  return options.root
    ? path.resolve(PROJECT_ROOT, String(options.root))
    : path.join(PROJECT_ROOT, "research", "tarefas");
}
const ARQUIVO = "propostas.md";

function caminho(taskDir) { return path.join(path.resolve(taskDir), "outbox", ARQUIVO); }

function ler(taskDir) {
  const arquivo = caminho(taskDir);
  if (!fs.existsSync(arquivo)) return [];
  // Comentario HTML sai ANTES do parse. O template ensina por exemplo, e o exemplo tem a
  // forma exata de uma proposta — sem isto, `iniciar` seguido de `confirmar` criava uma
  // tarefa fantasma chamada "titulo curto", vinda do proprio template.
  const { body } = parseMarkdownFile(arquivo);
  const util = body.replace(/<!--[\s\S]*?-->/g, "");
  const propostas = [];
  // Uma proposta por bloco `### <tipo>: <titulo>`, com campos `- chave: valor`.
  for (const bloco of util.split(/^### /m).slice(1)) {
    const [cabecalho, ...resto] = bloco.split(/\r?\n/);
    const m = cabecalho.match(/^(tarefa|oportunidade|lab)\s*:\s*(.+)$/i);
    if (!m) continue;
    const campos = {};
    let campoAberto = null;
    for (const linha of resto) {
      const c = linha.match(/^-\s*([a-z_]+)\s*:\s*(.+)$/i);
      if (c) {
        campoAberto = c[1].toLowerCase();
        campos[campoAberto] = c[2].trim();
        continue;
      }
      const continuacao = linha.trim();
      if (!continuacao) { campoAberto = null; continue; }
      // OP-138: texto quebrado fisicamente continua o campo anterior. Uma nova lista ou
      // cabecalho NAO e continuacao: absorve-la inventaria conteudo e poderia engolir um
      // campo malformado em vez de deixa-lo visivel para a revisao.
      if (campoAberto && !/^[-#]/.test(continuacao)) {
        campos[campoAberto] = `${campos[campoAberto]} ${continuacao}`;
      } else {
        campoAberto = null;
      }
    }
    // O cabecalho do bloco (`### oportunidade:`) e quem decide o CANAL de encaminhamento —
    // e por isso vence por ultimo no spread. Um campo `- tipo:` dentro de uma oportunidade
    // (ex. `- tipo: defeito`) e a CLASSE da oportunidade, nao o canal; guarda-lo sob outra
    // chave evita que `- tipo: tarefa` dentro de um bloco `### oportunidade:` seja lido como
    // proposta de tarefa e abra a fila ao executor (OP-067).
    const canal = m[1].toLowerCase();
    propostas.push({
      titulo: m[2].trim(),
      ...campos,
      ...(campos.tipo !== undefined ? { tipo_oportunidade: campos.tipo } : {}),
      tipo: canal,
    });
  }
  return propostas;
}

const PREAMBULO_CANONICO = [
  "> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser",
  "> confirmado — propor e barato de proposito; admitir e de outro ator.",
].join("\n");

// OP-548: o preambulo acima e o UNICO que este arquivo grava. Um preambulo escrito a mao —
// "a classe pretendida vai dentro do `porque`" — contradiz o template (que sempre teve
// `- classe:` como campo proprio) e se replicou por copia de `propostas.md` vizinho em sete
// tarefas seguidas (T-128 a T-139), sem que nenhuma ferramenta o tivesse escrito. `iniciar`
// so escrevia o arquivo quando ele NAO existia, entao nunca corrigia o que fora copiado a
// mao. Regex frouxo de proposito: casa a frase errada em qualquer bloco `>` no topo do
// arquivo, sem exigir a pontuacao exata que pode variar entre copias.
const PREAMBULO_ERRADO = /^>.*vai dentro do.*porque.*$/m;

function corrigirPreambulo(conteudo) {
  // O preambulo e o paragrafo de blockquote (linhas consecutivas que comecam com `>`) logo
  // apos o titulo. Substituir so esse bloco, via regex ancorada no marcador, preserva as
  // linhas em branco ao redor e qualquer bloco de proposta ja escrito pelo executor abaixo.
  const padrao = /(# Propostas desta tarefa\r?\n\r?\n)((?:>[^\n]*\r?\n)+)/;
  const casado = conteudo.match(padrao);
  if (!casado || !PREAMBULO_ERRADO.test(casado[2])) return null;
  return conteudo.slice(0, casado.index) + casado[1] + `${PREAMBULO_CANONICO}\n` + conteudo.slice(casado.index + casado[0].length);
}

function iniciar(taskDir, meta = {}) {
  const arquivo = caminho(taskDir);
  fs.mkdirSync(path.dirname(arquivo), { recursive: true });
  if (fs.existsSync(arquivo)) {
    const conteudo = fs.readFileSync(arquivo, "utf8");
    const corrigido = corrigirPreambulo(conteudo);
    if (corrigido !== null) {
      fs.writeFileSync(arquivo, corrigido, "utf8");
      return { arquivo, criado: false, preambuloCorrigido: true };
    }
    return { arquivo, criado: false };
  }
  const corpo = [
    "---",
    `id: PROP-${path.basename(path.resolve(taskDir))}`,
    "tipo_documento: investigacao.proposta_trabalho",
    "estado_documental: em_revisao",
    "autoria: Guilherme Farias Lima",
    `criado_em: ${meta.data || dataLocal()}`,
    `atualizado_em: ${meta.data || dataLocal()}`,
    "---",
    "",
    "# Propostas desta tarefa",
    "",
    PREAMBULO_CANONICO,
    "",
    "<!-- Um bloco por proposta:",
    "",
    "### tarefa: titulo curto",
    "- objetivo: uma frase falseavel",
    "- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)",
    "- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)",
    "- papel: agente-cientifico | diretor | outro papel documentado (opcional)",
    "- lab: LAB-XXX                                   (opcional)",
    "- porque: o que no resultado atual pediu isto",
    "",
    "### oportunidade: titulo curto",
    "- tipo: pesquisa | defeito | registro",
    "- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)",
    "- porque: o ganho concreto, e o que se perde ao nao fazer",
    "-->",
    "",
  ].join("\n");
  fs.writeFileSync(arquivo, corpo, "utf8");
  return { arquivo, criado: true };
}

// OP-378 congelou pesquisa nova, mas a primeira implementacao so filtrava o despacho:
// `confirmar` ainda criava a tarefa e fazia o estoque crescer para depois deixa-la parada.
// A porta precisa existir no ponto de admissao. Proposta antiga sem `classe` conserva o
// default historico `pesquisa`; durante o congelamento, portanto, ela tambem nao entra.
function congelamentoPesquisaAtivo(tarefasRoot) {
  const base = path.join(path.dirname(path.resolve(tarefasRoot)), "oportunidades");
  if (!fs.existsSync(base)) return false;
  const arquivo = fs.readdirSync(base).find((nome) => /^OP-378-.*\.md$/.test(nome) && !nome.endsWith(".log.md"));
  if (!arquivo) return false;
  return /^estado: aberta$/m.test(fs.readFileSync(path.join(base, arquivo), "utf8"));
}

function estadoDaOportunidade(tarefasRoot, id) {
  const base = path.join(path.dirname(path.resolve(tarefasRoot)), "oportunidades");
  if (!fs.existsSync(base)) return null;
  const arquivo = fs.readdirSync(base).find((nome) => nome.startsWith(`${id}-`) && nome.endsWith(".md") && !nome.endsWith(".log.md"));
  if (!arquivo) return null;
  return (fs.readFileSync(path.join(base, arquivo), "utf8").match(/^estado: (.+)$/m) || [])[1] || null;
}

// OP-470: recusa por gate e veredito condicional, nao julgamento de merito. Quando a OP
// causadora deixa de estar aberta, a decisao antiga precisa voltar a uma fila humana. A
// varredura e deliberadamente somente-leitura: ela nao cria pesquisa, tarefa nem oportunidade.
function recusasCondicionaisSuperadas(tarefasRoot) {
  const raiz = path.resolve(tarefasRoot);
  if (!fs.existsSync(raiz)) return [];
  const achadas = [];
  for (const nome of fs.readdirSync(raiz)) {
    if (!/^T-\d{3}$/.test(nome)) continue;
    const arquivo = path.join(raiz, nome, "outbox", ARQUIVO);
    if (!fs.existsSync(arquivo)) continue;
    const texto = fs.readFileSync(arquivo, "utf8");
    const reavaliadas = new Set(
      [...texto.matchAll(/^- \*\*reavaliada\*\* (\d+) .*?\[(OP-\d{3})\]/gm)]
        .map((m) => `${m[1]}:${m[2]}`),
    );
    for (const m of texto.matchAll(/^- \*\*recusada\*\* (\d+) \(([^\r\n]+)\): ([^\r\n]*?\bpor (OP-\d{3})\b[^\r\n]*)$/gm)) {
      const [, n, titulo, motivo, gate] = m;
      if (reavaliadas.has(`${n}:${gate}`)) continue;
      const estado = estadoDaOportunidade(raiz, gate);
      // Gate ausente e estado desconhecido, nao gate superado. So um estado terminal
      // declarado autoriza recolocar a decisao na fila.
      // T-170: `sem_desfecho` entra na lista dos que NAO liberam. O gate era uma oportunidade,
      // e uma OP `sem_desfecho` e uma OP que nada resolveu — o gate nao foi superado, so a
      // tarefa dele acabou. Herdar por omissao aqui recolocaria propostas na fila com o
      // obstaculo intacto, que e a forma que este estado existe para nao ter.
      if (!estado || estado === "aberta" || estado === "aceita" || estado === "em_tarefa" || estado === "sem_desfecho") continue;
      achadas.push({ tarefa: nome, n, titulo, motivo, gate, estado_gate: estado, arquivo });
    }
  }
  return achadas.sort((a, b) => a.tarefa.localeCompare(b.tarefa) || Number(a.n) - Number(b.n));
}

function registrarReavaliacao(taskDir, options = {}) {
  const ator = String(options.ator || "").trim();
  const motivo = String(options.motivo || "").trim();
  const decisao = String(options.decisao || "").trim();
  const n = String(options.n || "").trim();
  if (!ator || motivo.length < 10 || !["reencaminhada", "mantida", "descartada"].includes(decisao) || !/^\d+$/.test(n)) {
    throw new Error("reavaliacao exige --ator, --n, --decisao reencaminhada|mantida|descartada e --motivo substantivo");
  }
  const raiz = path.dirname(path.resolve(taskDir));
  const pendente = recusasCondicionaisSuperadas(raiz).find((item) => item.tarefa === path.basename(path.resolve(taskDir)) && item.n === n);
  if (!pendente) throw new Error(`proposta ${n} nao possui recusa condicional superada pendente`);
  const linha = `- **reavaliada** ${n} (${pendente.titulo}) [${pendente.gate}]: ${decisao} por ${ator}; ${motivo}`;
  fs.appendFileSync(pendente.arquivo, `\n## Reavaliação condicional em ${dataLocal()}\n\n${linha}\n`, "utf8");
  return { ...pendente, decisao, ator };
}

// Confirmacao. Roda no papel de revisor, e a checagem que importa esta aqui: o executor da
// tarefa NAO pode confirmar as proprias propostas — seria dar-lhe a fila pela porta lateral,
// que e exatamente o que este canal existe para evitar.
// OP-369: quando `porque` cita `<arquivo>:<linhas>` entre crases, a citacao pode nascer
// divergindo do que o arquivo de fato faz e nada no caminho ate a montagem le o arquivo para
// conferir. `confirmar` nao julga se a afirmacao bate (isso continua sendo trabalho de quem
// confirma) — so traz o trecho citado para junto do enunciado, para os dois ficarem lado a
// lado. Medido em `T-104`: o `porque` citava `m2_ec_logdetrend.cpp:228-248` para `mu_linear`
// ser "calculado sobre todas as amostras", e a linha 229 e `mu = S2/total_p`, que nao le
// `samples` nenhuma.
const RAIZES_BUSCA_CITACAO = ["research/ferramentas", "research/labs", "research/tarefas", "fontes-legadas"];

function citacoesDeArquivo(texto) {
  const regex = /`([^`\s]+\.[a-zA-Z0-9]+):(\d+)(?:-(\d+))?`/g;
  const achados = [];
  let m;
  while ((m = regex.exec(String(texto || "")))) {
    achados.push({ caminho: m[1], inicio: Number(m[2]), fim: m[3] ? Number(m[3]) : Number(m[2]) });
  }
  return achados;
}

// So resolve fonte CANONICA e viva: nunca copia congelada em `bundle/arquivos/`, que pode
// estar defasada da fonte que a citacao de fato quer dizer. Ambiguidade (0 ou >1 candidato)
// devolve `null` em vez de adivinhar — enriquecer errado seria pior que nao enriquecer.
function localizarArquivo(projectRoot, caminhoCitado) {
  const direto = path.join(projectRoot, caminhoCitado);
  if (fs.existsSync(direto) && fs.statSync(direto).isFile()) return direto;
  const base = path.basename(caminhoCitado);
  const candidatos = [];
  for (const raizRelativa of RAIZES_BUSCA_CITACAO) {
    const raiz = path.join(projectRoot, raizRelativa);
    if (!fs.existsSync(raiz)) continue;
    const pilha = [raiz];
    while (pilha.length) {
      const dir = pilha.pop();
      let entradas;
      try { entradas = fs.readdirSync(dir, { withFileTypes: true }); } catch { continue; }
      for (const e of entradas) {
        if (e.name === "bundle" || e.name === "node_modules" || e.name === ".git") continue;
        const p = path.join(dir, e.name);
        if (e.isDirectory()) pilha.push(p);
        else if (e.name === base) candidatos.push(p);
      }
    }
  }
  const unicos = [...new Set(candidatos)];
  return unicos.length === 1 ? unicos[0] : null;
}

function trechoCitado(projectRoot, citacao) {
  const arquivo = localizarArquivo(projectRoot, citacao.caminho);
  if (!arquivo) return null;
  const linhas = fs.readFileSync(arquivo, "utf8").split("\n");
  const inicio = Math.max(1, citacao.inicio);
  const fim = Math.min(linhas.length, citacao.fim);
  if (inicio > linhas.length || inicio > fim) return null;
  return {
    caminho: path.relative(projectRoot, arquivo).split(path.sep).join("/"),
    linhas: `${inicio}-${fim}`,
    trecho: linhas.slice(inicio - 1, fim).join("\n"),
  };
}

// Anexa, sem julgar, o trecho de toda citacao `<arquivo>:<linhas>` encontrada em `porque` —
// uma por bloco de código, para quem confirma comparar visualmente contra a afirmacao do
// enunciado. Citacao cujo arquivo nao foi encontrado (0 ou >1 candidato) sai calada: e
// enriquecimento best-effort, nunca bloqueia a confirmacao.
function trechosCitadosEm(projectRoot, porque) {
  const citacoes = citacoesDeArquivo(porque);
  const blocos = [];
  for (const c of citacoes) {
    const achado = trechoCitado(projectRoot, c);
    if (!achado) continue;
    blocos.push(`Trecho citado (\`${achado.caminho}:${achado.linhas}\`, trazido por 'propor.js confirmar' sem julgar se sustenta a afirmacao):\n\`\`\`\n${achado.trecho}\n\`\`\``);
  }
  return blocos;
}

async function confirmarUmaVez(taskDir, options = {}) {
  const ator = String(options.ator || "").trim();
  if (!ator) throw new Error("--ator obrigatorio: confirmar proposta e ato de revisor, e o fluxo confere quem foi.");
  const tarefaMd = path.join(path.resolve(taskDir), "tarefa.md");
  const meta = fs.existsSync(tarefaMd) ? (parseMarkdownFile(tarefaMd).metadata || {}) : {};
  const executor = options.executor;
  if (executor && executor === ator) {
    throw new Error(`${ator} executou esta tarefa e nao pode confirmar as proprias propostas.`);
  }
  const propostasMd = caminho(taskDir);
  const propostas = ler(taskDir);
  const metadata = fs.existsSync(propostasMd) ? (parseMarkdownFile(propostasMd).metadata || {}) : {};
  // O carimbo historico vive no cabecalho e so sabe dizer que as PRIMEIRAS N propostas ja
  // foram decididas. Ele continua sendo lido para compatibilidade; toda decisao nova ganha
  // marca no proprio bloco. Assim acrescentar N+1 nao reabre as antigas nem fica barrado
  // pelo `decidido_por` global (OP-432).
  const legado = Math.max(0, Math.min(propostas.length, Number(metadata.decididas) || 0));
  const atoresDaDecisao = propostas.map((p, i) => p.decidido_por || (i < legado ? metadata.decidido_por : null));
  const pendentes = atoresDaDecisao.map((atorDecisao, i) => atorDecisao ? null : i).filter((i) => i !== null);
  if (!pendentes.length) {
    throw new Error(`propostas ja decididas${metadata.decidido_por ? ` por ${metadata.decidido_por}` : ""}; confirmar novamente nao cria tarefas`);
  }
  // Z-024: ate 2026-08-31 a ausencia de `--aceitar` significava ACEITAR TODAS, o inverso do
  // que `revisor-critico.md` seccao 12 declara ("Recusar e o caso comum"). Medido em
  // 2026-08-31: `agente-3` confirmou T-128 sem a flag pretendendo nao selecionar a proposta
  // 3, e T-132 nasceu assim mesmo. Silencio nao pode ser decisao — a flag passa a ser
  // exigida quando ha proposta de tarefa pendente, e `nenhuma` recusa todas explicitamente.
  const aceitarBruto = String(options.aceitar ?? "").trim();
  const aceitas = new Set(aceitarBruto.split(",").map((s) => s.trim()).filter(Boolean));
  const temPropostaSelecionavelPendente = pendentes.some((i) => ["tarefa", "oportunidade"].includes(propostas[i].tipo));
  if (temPropostaSelecionavelPendente) {
    // O parser de CLI grava "true" quando a flag vem sem valor. Aceitar isso silenciosamente
    // recusaria tudo por acidente, que e o mesmo defeito com o sinal trocado.
    if (!aceitarBruto || aceitarBruto === "true") {
      throw new Error("--aceitar obrigatorio quando ha proposta de tarefa ou oportunidade pendente: informe as escolhidas (ex.: --aceitar 1,3) ou '--aceitar nenhuma' para recusar todas. Omitir a flag nao aceita mais tudo (Z-024, OP-558).");
    }
    if (aceitas.has("nenhuma") && aceitas.size > 1) {
      throw new Error("'--aceitar nenhuma' recusa todas e nao se combina com numeros; escolha uma das duas formas.");
    }
  }
  const recusaTodas = aceitas.size === 1 && aceitas.has("nenhuma");
  const resultado = { criadas: [], encaminhadas: [], recusadas: [], avisos: [] };

  for (const [i, p] of propostas.entries()) {
    if (atoresDaDecisao[i]) continue;
    const marca = String(i + 1);
    // OP-558: o revisor confirma OU recusa cada proposta, inclusive oportunidade. OP-215
    // continua valendo para a selecionada: ela usa o alocador canonico em outro comando e
    // sai como `encaminhada`, nunca como tarefa criada nem como recusa.
    if (p.tipo === "oportunidade") {
      if (aceitas.size && !aceitas.has(marca)) {
        resultado.recusadas.push({ n: marca, titulo: p.titulo, motivo: recusaTodas ? "recusada por '--aceitar nenhuma'" : "nao selecionada pelo revisor" });
        continue;
      }
      if (p.tipo_oportunidade === "defeito" && !p.classe) {
        resultado.recusadas.push({
          n: marca,
          titulo: p.titulo,
          motivo: "proposta de defeito sem '- classe:'; acrescente ao bloco uma linha como '- classe: nao-classificada' e confirme novamente",
        });
        continue;
      }
      const flags = ` --tipo ${p.tipo_oportunidade || "registro"}${p.classe ? ` --classe ${p.classe}` : ""}`;
      resultado.encaminhadas.push({ n: marca, titulo: p.titulo, motivo: `encaminhar por 'node research/ferramentas/oportunidades.js criar${flags}'` });
      continue;
    }
    if (aceitas.size && !aceitas.has(marca)) { resultado.recusadas.push({ n: marca, titulo: p.titulo, motivo: recusaTodas ? "recusada por '--aceitar nenhuma'" : "nao selecionada pelo revisor" }); continue; }
    if (p.tipo === "tarefa") {
      if (!p.morte) { resultado.recusadas.push({ n: marca, titulo: p.titulo, motivo: "sem criterio de morte" }); continue; }
      const classe = String(p.classe || "pesquisa").trim();
      const tarefasRoot = raizDeTarefas(options);
      if (congelamentoPesquisaAtivo(tarefasRoot) && classe === "pesquisa") {
        resultado.recusadas.push({ n: marca, titulo: p.titulo, motivo: "pesquisa nova congelada por OP-378; proposta nao admitida na fila" });
        continue;
      }
      // OP-443: propostas anteriores ao campo obrigatorio nao declaravam `classe`. O
      // default historico continua fechando de forma conservadora em `pesquisa`, mas nao
      // pode mais ser silencioso: classe alimenta congelamento, despacho e retrospectiva.
      if (!p.classe) {
        resultado.avisos.push({
          n: marca,
          titulo: p.titulo,
          motivo: "sem '- classe:'; sera gravada a classe default 'pesquisa'",
        });
      }
      const r = await createTask(tarefasRoot, {
        title: tituloDeTarefa(p.titulo),
        // OP-212: classe e papel descrevem o objeto, nao a ordem da fila. O revisor que
        // confirma pode preservar a declaracao do executor; ausencia mantem o canal
        // historico de agente-cientifico. Prioridade continua deliberadamente fixa abaixo.
        role: p.papel || "agente-cientifico",
        objective: p.objetivo || p.titulo,
        instructions: [
          `Proposta pelo executor de ${meta.tarefa_id || path.basename(path.resolve(taskDir))}, confirmada por ${ator}.`,
          p.porque ? `Motivo declarado: ${p.porque}` : null,
          ...(p.porque ? trechosCitadosEm(PROJECT_ROOT, p.porque) : []),
          `CRITERIO DE MORTE: ${p.morte}`,
          "NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).",
        ].filter(Boolean).join(" "),
        lab: p.lab || meta.lab || null,
        // O criterio ja era exigido acima e ja ia no texto; agora vai tambem como campo, que
        // e o que a guarda de createTask e a retrospectiva leem sem parsear prosa.
        morte: p.morte,
        classe,
        // Proposta do executor nasce na prioridade de pesquisa. Quem propoe no meio da
        // execucao nao tem visao da fila inteira para arbitrar urgencia — isso e de quem
        // planeja ou dirige, e os dois podem reordenar depois.
        prioridade: 3,
      });
      resultado.criadas.push({ tipo: "tarefa", id: r.state.id, titulo: p.titulo });
    } else {
      // Oportunidade e lab nao sao criados aqui: `oportunidades.js` aloca ID sob lock, e lab
      // e ato do curador. A confirmacao registra o encaminhamento e para — duplicar a
      // criacao em dois lugares foi o dual-write que a arquitetura proibe.
      resultado.encaminhadas.push({ n: marca, titulo: p.titulo, motivo: "encaminhar por 'node research/ferramentas/labs.js criar'" });
    }
  }
  for (const i of pendentes) atoresDaDecisao[i] = ator;
  registrarDecisao(taskDir, ator, propostas, atoresDaDecisao, resultado);
  return resultado;
}

// A marca de decisao so e idempotencia se leitura, criacao das filhas e escrita da marca
// forem uma secao critica unica. Sem lease, dois revisores podem ler "nao decidida" juntos e
// criar o mesmo lote antes de qualquer um publicar `decidido_por` (OP-348).
async function confirmar(taskDir, options = {}) {
  const leaseDir = path.join(path.resolve(taskDir), "lease", "confirmacao-propostas");
  const lease = await acquireLease(leaseDir, { owner: options.ator, waitMs: options.waitMs ?? 5_000 });
  try { return await confirmarUmaVez(taskDir, options); }
  finally { releaseLease(leaseDir, lease.token); }
}

// A decisao fica NO arquivo, e nao so no console. E o que permite a porta abaixo saber se o
// revisor de fato olhou: sem carimbo, uma proposta esquecida na outbox e indistinguivel de
// uma proposta recusada.
function registrarDecisao(taskDir, ator, propostas, atoresDaDecisao, resultado) {
  const arquivo = caminho(taskDir);
  if (!fs.existsSync(arquivo)) return;
  let texto = fs.readFileSync(arquivo, "utf8");
  const marca = `decidido_por: ${ator}`;
  const total = atoresDaDecisao.filter(Boolean).length;
  texto = /^decidido_por: /m.test(texto)
    ? texto.replace(/^decidido_por: .*$/m, marca).replace(/^decididas: .*$/m, `decididas: ${total}`)
    : texto.replace(/^atualizado_em: (.*)$/m, `atualizado_em: $1\n${marca}\ndecididas: ${total}`);
  let indice = 0;
  // O template contem cabecalhos de exemplo dentro de comentario HTML. A mesma exclusao
  // usada por `ler` precisa valer aqui, senao os dois primeiros carimbos caem no exemplo.
  texto = texto.split(/(<!--[\s\S]*?-->)/g).map((trecho) => {
    if (trecho.startsWith("<!--")) return trecho;
    return trecho.replace(/^(###\s+(?:tarefa|oportunidade|lab)\s*:[^\r\n]*\r?\n)/gim, (cabecalho) => {
      const proposta = propostas[indice];
      const atorDaProposta = atoresDaDecisao[indice++];
      if (!proposta || !atorDaProposta || proposta.decidido_por) return cabecalho;
      return `${cabecalho}- decidido_por: ${atorDaProposta}\n`;
    });
  }).join("");
  const linhas = [
    "", `## Decisão de ${ator} em ${dataLocal()}`, "",
    ...resultado.criadas.map((c) => `- **criada** \`${c.id}\` — ${c.titulo}`),
    ...resultado.encaminhadas.map((c) => `- **encaminhada** ${c.n} (${c.titulo}): ${c.motivo}`),
    ...resultado.recusadas.map((c) => `- **recusada** ${c.n} (${c.titulo}): ${c.motivo}`),
    ...resultado.avisos.map((c) => `- **aviso** ${c.n} (${c.titulo}): ${c.motivo}`),
    "",
  ];
  fs.writeFileSync(arquivo, `${texto.replace(/\s*$/, "")}\n${linhas.join("\n")}`, "utf8");
}

// A porta. Proposta esquecida na outbox some sem ninguem notar, e o canal inteiro vaza —
// por isso a tarefa nao passa de `resultado_entregue` enquanto houver proposta sem decisao.
function propostasPendentes(taskDir) {
  const arquivo = caminho(taskDir);
  if (!fs.existsSync(arquivo)) return null;
  const { metadata } = parseMarkdownFile(arquivo);
  const propostas = ler(taskDir);
  const total = propostas.length;
  if (!total) return null;
  const legado = Math.max(0, Math.min(total, Number(metadata?.decididas) || 0));
  const decididas = propostas.filter((p, i) => p.decidido_por || (i < legado && metadata?.decidido_por)).length;
  if (decididas !== total) {
    return { total, decididas, arquivo: path.relative(PROJECT_ROOT, arquivo).split(path.sep).join("/") };
  }
  return null;
}

async function main(argv) {
  const [comando, ...resto] = argv;
  const o = {};
  for (let i = 0; i < resto.length; i += 1) {
    if (!resto[i].startsWith("--")) continue;
    o[resto[i].slice(2)] = resto[i + 1] && !resto[i + 1].startsWith("--") ? resto[(i += 1)] : "true";
  }
  if (comando === "iniciar") { const r = iniciar(o["task-dir"], o); console.log(r.criado ? `criado: ${r.arquivo}` : `ja existe: ${r.arquivo}`); return 0; }
  if (comando === "listar") { for (const [i, p] of ler(o["task-dir"]).entries()) console.log(`${i + 1}. [${p.tipo}] ${p.titulo}${p.morte ? "" : "  (SEM criterio de morte)"}`); return 0; }
  if (comando === "confirmar") {
    const r = await confirmar(o["task-dir"], o);
    r.criadas.forEach((c) => console.log(`criada ${c.id}: ${c.titulo}`));
    r.encaminhadas.forEach((c) => console.log(`encaminhada ${c.n} (${c.titulo}): ${c.motivo}`));
    r.recusadas.forEach((c) => console.log(`recusada ${c.n} (${c.titulo}): ${c.motivo}`));
    r.avisos.forEach((c) => console.log(`aviso ${c.n} (${c.titulo}): ${c.motivo}`));
    return 0;
  }
  if (comando === "reavaliar") {
    const r = registrarReavaliacao(o["task-dir"], o);
    console.log(`reavaliada ${r.tarefa}/${r.n} [${r.gate}]: ${r.decisao}`);
    return 0;
  }
  console.log("uso: propor.js <iniciar|listar|confirmar|reavaliar> --task-dir research/tarefas/T-NNN [--ator A] [--aceitar 1,3|nenhuma] [--n N --decisao reencaminhada|mantida|descartada --motivo TEXTO]");
  return 1;
}

if (require.main === module) {
  main(process.argv.slice(2)).then((c) => { process.exitCode = c; })
    .catch((e) => { console.error(`[PROPOR] ${e.message}`); process.exitCode = 1; });
}

module.exports = { caminho, citacoesDeArquivo, confirmar, congelamentoPesquisaAtivo, estadoDaOportunidade, iniciar, ler, localizarArquivo, propostasPendentes, raizDeTarefas, recusasCondicionaisSuperadas, registrarReavaliacao, trechoCitado, trechosCitadosEm };

## research/ferramentas/indexar-corpus.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.indexar-corpus
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-05
// atualizado_em: 2026-09-05
"use strict";

// Gerador de indice semantico sobre o CORPUS DE PRECEDENCIA, sucessor de escopo (nao de
// codigo) de `research/ferramentas/rag-piloto.js`. Reaproveita `criarChunks`, `tokens`,
// `idsEm` e `normalizar` do piloto por `require`, para que a chunkagem seja BIT A BIT a
// mesma que produziu o indice de 2026-08-30 e os cinco benchmarks do `.rag/` — trocar a
// chunkagem junto com o corpus tornaria impossivel atribuir qualquer mudanca de ranking a
// uma das duas coisas.
//
// TRES DIFERENCAS DE FORMATO, e cada uma tem uma medicao por tras (T-151):
//
// 1. VETORES EM float32 BINARIO, fora do JSON. O `index.json` do piloto guarda 1024 floats
//    como texto JSON: 14.667 B/chunk medidos. 1024 float32 ocupam 4.096 B. No corpus desta
//    tarefa (18.624 chunks) isso e 260,5 MiB contra 72,8 MiB de vetores — 97 MiB com meta e
//    lexico —, e o `JSON.parse` da carga deixa de dominar a latencia de consulta, que e o
//    criterio de morte 3. Numeros calculados por `medir-formato-indice.js` e publicados em
//    `tabelas/formato-json-vs-float32.txt`; o indice real mede 90,02 MiB.
//    ERRATA: ate a devolucao formal (evento 000010, defeito F2) esta linha dizia "26.356
//    chunks ... 387 MB contra 108 MB". A aritmetica estava certa e o corpus estava errado:
//    26.356 chunks e uma projecao pre-censo que nunca existiu no disco. O corpus medido tem
//    18.624 chunks. `resultado.md` publicava um TERCEIRO par ("381 MiB / 106 MiB"), que nao
//    sai de entrada publicada nenhuma. A extrapolacao agora e saida de programa.
// 2. VETORES JA NORMALIZADOS (L2). Cosseno vira produto interno; nao ha norma a recalcular
//    por consulta.
// 3. INDICE LEXICAL INVERTIDO. O piloto recomputa `frequencias(chunk.termos)` para CADA
//    chunk a CADA consulta e ordena a lista inteira duas vezes: O(N) com alocacao por chunk.
//    Aqui o BM25 percorre so as postings dos termos da consulta. E o que mantem a latencia
//    sublinear quando o corpus cresce 35x.
//
// O que NAO muda: a saida continua sendo PONTEIRO (arquivo, linhas, secao, sha256), nunca o
// corpo do trecho. `conteudo_fonte_persistido: false` continua verdadeiro.

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const RAIZ = path.resolve(__dirname, "..", "..");
const piloto = require(path.join(RAIZ, "research/ferramentas/rag-piloto.js"));

const DIRETORIO_INDICE = path.join(RAIZ, ".rag");
const MODELO = process.env.RAG_EMBED_MODEL || "qwen3-embedding:0.6b";
const OLLAMA_URL = process.env.RAG_OLLAMA_URL || "http://127.0.0.1:11434";

// `.tex` entra, e ISTO E UM CONSERTO, nao uma preferencia. `rag-piloto.js:23` declara
// EXTENSOES = {.md, .js, .json}. `paper_spectralsquarefree.tex` — um dos dois alvos do
// criterio de morte 1 de T-151 — e invisivel ao indexador por EXTENSAO, antes e
// independentemente de qualquer decisao de diretorio. Acrescentar `artigos/` a lista de
// diretorios sem acrescentar `.tex` aqui nao teria mudado nada.
const EXTENSOES = new Set([".md", ".js", ".json", ".tex"]);

// Corpus. Decidido por CENSO MEDIDO em T-151, nao por gosto — ver `resultado.md`.
const ARQUIVOS_RAIZ = ["AGENTS.md", "package.json", "research/MANIFESTO.md"];
const DIRETORIOS = [
  // o corpus que o piloto ja cobria (a norma)
  "research/governanca", "research/taxonomia", "research/schemas", "research/ferramentas",
  // o corpus de precedencia, que e o objeto de OP-602
  "research/evidencias", "research/oportunidades", "research/revisoes",
  "research/labs", "research/entregas", "research/zeladoria", "research/projecoes",
  "research/migracao", "research/contexto", "artigos", "fontes-legadas",
];
// `research/linhagens` FICA DE FORA, e ISTO RESPONDE A PERGUNTA QUE OP-602 DECLAROU NAO
// PODER RESPONDER ("incluir ou nao research/linhagens (1.096) e decisao com dado que eu nao
// tenho"). O dado, medido em T-151 por sha256 do texto de cada chunk: dos 8.015 textos
// distintos de `linhagens`, **7.441 (92,8%) sao byte a byte identicos a um chunk de
// `fontes-legadas`** — o que e esperado, porque linhagem de fase `preparada` transcreve o
// original VERBATIM por protocolo. So 574 (7,2%) existem exclusivamente ali, e sao os
// cabecalhos de migracao.
//
// O custo nao e so de tempo (8.607 chunks, 32% do escopo): duplicata exata ENVENENA O
// RANKING. O corte de 2 chunks por arquivo nao protege contra dois ARQUIVOS com texto
// identico, entao um documento legado passa a ocupar duas vagas do top-10 em vez de uma, e a
// diversidade efetiva da resposta cai pela metade justamente na pergunta de precedencia.
//
// CONSEQUENCIA DECLARADA, e ela e uma divida real: para entidade em fase `migrada`,
// `research/migracao/propriedade.md` diz que o lado `research/` e o autoritativo, e este
// indice vai devolver o ponteiro LEGADO. Quem usar a busca precisa resolver a propriedade
// por `propriedade.md` antes de citar. O conserto certo e deduplicar por digest e escolher o
// ponteiro pela fase declarada — trabalho de outra tarefa, proposto em `propostas.md`.
// O QUE FICA DE FORA. Esta lista vai inteira para `meta.corpus.nao_indexado` e e a unica
// coisa que diz ao usuario o que a busca NAO olhou. Ate a devolucao formal (evento 000010,
// defeito F3) ela declarava so os dois diretorios e omitia os ~990 arquivos que
// `listarArquivos()` descarta POR NOME dentro dos 15 diretorios declarados indexados. A
// consequencia foi medida: "Graphify" existe no repositorio somente em
// `research/MANIFESTO.log.md` e `research/governanca/papeis/zelador.log.md`, a ferramenta
// abstem nessa pergunta, e o texto de limite informava que as exclusoes eram tarefas e
// linhagens. Exclusao por nome nao declarada e a ferramenta mentindo sobre o proprio escopo.
//
// Os numeros abaixo saem de `censo-de-duplicacao.js` e estao em
// `tabelas/censo-de-duplicacao.json`, ancorados por `git_head`. O CORPUS E VIVO: as
// contagens derivam entre corridas, e a data existe para que o leitor saiba contra o que
// conferir.
const NAO_INDEXADO = [
  "research/tarefas (113.826 chunks, 82,8% de duplicacao interna medida em 2026-09-05)",
  "research/linhagens (8.607 chunks, 92,8% dos textos distintos identicos a um CHUNK de fontes-legadas)",
  "*.log.md — 990 arquivos (1,674 MiB) DENTRO dos diretorios indexados, descartados por nome",
  "benchmark-*.js — 4 arquivos DENTRO dos diretorios indexados, descartados por nome",
];
// `research/tarefas` FICA DE FORA, e o motivo e medido: 113.826 chunks (81% do corpus
// inteiro) para 19.618 textos distintos — 82,8% de duplicacao INTERNA, medida por sha256 do
// texto de cada chunk. Dos 19.618 distintos, 4.896 (25,0%) tem texto identico a um chunk de
// outro diretorio. Sobram 14.722 chunks de texto que existe so ali: 13% do conteudo unico
// por 81% do custo de embedding. O argumento do dono em OP-602 era "bundles congelados que
// duplicam conteudo"; ele esta certo, e agora e medicao COM GERADOR PUBLICADO — o defeito F1
// da devolucao formal era exatamente que estes numeros so existiam nesta prosa.
//   node censo-de-duplicacao.js > ../tabelas/censo-de-duplicacao.json
const PREFIXOS_EXCLUIDOS = [
  "research/governanca/papeis/aposentados/",
  "research/ferramentas/harness/versoes/",
];
const DIRETORIOS_EXCLUIDOS = new Set([".git", ".rag", "node_modules", ".claude"]);
const BATCH_EMBEDDINGS = Number(process.env.RAG_BATCH || 64);
const DIMENSOES = 1024;

function posix(v) { return v.split(path.sep).join("/"); }
function sha256(v) { return crypto.createHash("sha256").update(v).digest("hex"); }

function listarArquivos() {
  const achados = new Set();
  for (const rel of ARQUIVOS_RAIZ) {
    const abs = path.join(RAIZ, rel);
    if (fs.existsSync(abs) && fs.statSync(abs).isFile()) achados.add(posix(rel));
  }
  function visitar(rel) {
    const abs = path.join(RAIZ, rel);
    if (!fs.existsSync(abs)) return;
    for (const e of fs.readdirSync(abs, { withFileTypes: true })) {
      if (e.isDirectory() && (DIRETORIOS_EXCLUIDOS.has(e.name) || e.name.startsWith("."))) continue;
      const filho = posix(path.join(rel, e.name));
      if (PREFIXOS_EXCLUIDOS.some((p) => `${filho}/`.startsWith(p))) continue;
      if (e.isDirectory()) visitar(filho);
      // Os dois descartes POR NOME. Sao os que o defeito F3 pegou: eles removem arquivo de
      // dentro de diretorio que a ferramenta declara indexado, entao TEM de aparecer em
      // NAO_INDEXADO e no texto de `limite` de buscar-corpus.js. Se alguem acrescentar um
      // terceiro descarte aqui, os dois lugares mudam junto — senao a busca volta a mentir
      // sobre o proprio escopo.
      else if (
        e.isFile() && EXTENSOES.has(path.extname(e.name).toLowerCase())
        && !e.name.endsWith(".log.md") && !/^benchmark-.*\.js$/i.test(e.name)
      ) achados.add(filho);
    }
  }
  for (const d of DIRETORIOS) visitar(d);
  return [...achados].sort();
}

function validarUrlLocal(url) {
  const alvo = new URL(url);
  if (!new Set(["127.0.0.1", "localhost", "::1"]).has(alvo.hostname)) {
    throw new Error("RAG_OLLAMA_URL precisa apontar para loopback; o corpus nao sai da maquina");
  }
  return alvo.origin;
}

async function embeddings(entradas, modelo = MODELO) {
  const origem = validarUrlLocal(OLLAMA_URL);
  const r = await fetch(`${origem}/api/embed`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    // `truncate: false` de proposito, igual ao piloto: `subdividirPorTamanho` ja garante
    // chunk <= MAX_CARACTERES_EMBEDDING (3.200 chars, ~1k tokens contra 32k de contexto),
    // entao truncagem aqui so aconteceria por bug de chunkagem — e nesse caso tem de
    // ESTOURAR, nao encurtar em silencio. Silencio e o defeito que OP-598 mediu do outro lado.
    body: JSON.stringify({ model: modelo, input: entradas, truncate: false }),
  }).catch((e) => { throw new Error(`Ollama local indisponivel em ${origem}: ${e.message}`); });
  if (!r.ok) throw new Error(`Ollama /api/embed respondeu ${r.status}: ${await r.text()}`);
  const o = await r.json();
  if (!Array.isArray(o.embeddings) || o.embeddings.length !== entradas.length) {
    throw new Error(`Ollama devolveu ${(o.embeddings || []).length} embeddings para ${entradas.length} entradas`);
  }
  return o.embeddings;
}

// Indice lexical invertido. `postings[termo]` e uma string "doc:tf doc:tf ...", que e ~3x
// menor em JSON que o array de arrays equivalente e faz um `split` so na carga.
function construirLexico(chunks) {
  const postings = new Map();
  const df = Object.create(null);
  let totalTermos = 0;
  chunks.forEach((chunk, doc) => {
    totalTermos += chunk.termos.length;
    const tf = new Map();
    for (const t of chunk.termos) tf.set(t, (tf.get(t) || 0) + 1);
    for (const [termo, n] of tf) {
      df[termo] = (df[termo] || 0) + 1;
      if (!postings.has(termo)) postings.set(termo, []);
      postings.get(termo).push(`${doc}:${n}`);
    }
  });
  const saida = Object.create(null);
  for (const [termo, lista] of postings) saida[termo] = lista.join(" ");
  return {
    documentos: chunks.length,
    media_termos: chunks.length ? totalTermos / chunks.length : 0,
    df,
    postings: saida,
  };
}

async function indexar({ limite = Infinity, prefixo = "corpus" } = {}) {
  const inicio = Date.now();
  const arquivos = listarArquivos();
  process.stderr.write(`[INDEX] ${arquivos.length} arquivos elegiveis\n`);

  const chunks = [];
  for (const rel of arquivos) {
    let texto;
    try { texto = fs.readFileSync(path.join(RAIZ, rel), "utf8"); } catch { continue; }
    for (const c of piloto.criarChunks(rel, texto)) {
      chunks.push(c);
      if (chunks.length >= limite) break;
    }
    if (chunks.length >= limite) break;
  }
  process.stderr.write(`[INDEX] ${chunks.length} chunks\n`);

  const vetores = new Float32Array(chunks.length * DIMENSOES);
  const tChunk0 = Date.now();
  for (let i = 0; i < chunks.length; i += BATCH_EMBEDDINGS) {
    const lote = chunks.slice(i, i + BATCH_EMBEDDINGS);
    const vs = await embeddings(lote.map((c) => `${c.arquivo}\n${c.secao}\n${c.texto}`));
    vs.forEach((v, k) => {
      // normaliza L2 na gravacao: cosseno vira produto interno na consulta
      let norma = 0;
      for (let d = 0; d < DIMENSOES; d += 1) norma += v[d] * v[d];
      norma = Math.sqrt(norma) || 1;
      const base = (i + k) * DIMENSOES;
      for (let d = 0; d < DIMENSOES; d += 1) vetores[base + d] = v[d] / norma;
    });
    const feitos = Math.min(i + lote.length, chunks.length);
    const decorrido = (Date.now() - tChunk0) / 1000;
    const restante = decorrido / feitos * (chunks.length - feitos);
    process.stderr.write(
      `[INDEX] ${feitos}/${chunks.length} (${(100 * feitos / chunks.length).toFixed(1)}%) `
      + `${(decorrido / feitos * 1000).toFixed(0)} ms/chunk  falta ~${(restante / 60).toFixed(1)} min\n`,
    );
  }

  const lexico = construirLexico(chunks);
  const meta = {
    versao: 2,
    gerado_em: new Date().toISOString(),
    comando: "node indexar-corpus.js",
    modelo: MODELO,
    arquivos: arquivos.length,
    chunks: chunks.length,
    dimensoes: DIMENSOES,
    vetores_normalizados: true,
    conteudo_fonte_persistido: false,
    segundos_indexacao: (Date.now() - inicio) / 1000,
    corpus: {
      arquivos_raiz: ARQUIVOS_RAIZ,
      diretorios: DIRETORIOS,
      extensoes: [...EXTENSOES],
      prefixos_excluidos: PREFIXOS_EXCLUIDOS,
      diretorios_excluidos: [...DIRETORIOS_EXCLUIDOS],
      nao_indexado: NAO_INDEXADO,
    },
    documentos: chunks.map((c) => ({
      id: c.id,
      arquivo: c.arquivo,
      linha_inicio: c.linha_inicio,
      linha_fim: c.linha_fim,
      secao: c.secao,
      sha256_arquivo: c.sha256_arquivo,
      ids: c.ids,
      papeis: c.papeis,
      n_termos: c.termos.length,
    })),
  };

  fs.mkdirSync(DIRETORIO_INDICE, { recursive: true });
  const fMeta = path.join(DIRETORIO_INDICE, `${prefixo}-meta.json`);
  const fLex = path.join(DIRETORIO_INDICE, `${prefixo}-lexico.json`);
  const fVec = path.join(DIRETORIO_INDICE, `${prefixo}-vetores.f32`);
  fs.writeFileSync(fMeta, `${JSON.stringify(meta)}\n`, "utf8");
  fs.writeFileSync(fLex, `${JSON.stringify(lexico)}\n`, "utf8");
  fs.writeFileSync(fVec, Buffer.from(vetores.buffer, vetores.byteOffset, vetores.byteLength));

  const tam = (f) => fs.statSync(f).size;
  return {
    arquivos: arquivos.length,
    chunks: chunks.length,
    segundos: (Date.now() - inicio) / 1000,
    ms_por_chunk: (Date.now() - tChunk0) / chunks.length,
    bytes: { meta: tam(fMeta), lexico: tam(fLex), vetores: tam(fVec), total: tam(fMeta) + tam(fLex) + tam(fVec) },
    bytes_por_chunk: (tam(fMeta) + tam(fLex) + tam(fVec)) / chunks.length,
  };
}

async function main() {
  const args = process.argv.slice(2);
  const flag = (nome, padrao) => {
    const i = args.indexOf(`--${nome}`);
    return i >= 0 && args[i + 1] !== undefined ? args[i + 1] : padrao;
  };
  if (args[0] === "censo") {
    // conta chunks sem tocar a rede: e o que torna a decisao de escopo barata
    const arquivos = listarArquivos();
    const porDir = {};
    let total = 0;
    for (const rel of arquivos) {
      let texto;
      try { texto = fs.readFileSync(path.join(RAIZ, rel), "utf8"); } catch { continue; }
      const n = piloto.criarChunks(rel, texto).length;
      total += n;
      const p = rel.split("/");
      const topo = p.length === 1 ? "(raiz)" : (p[0] === "research" ? p.slice(0, 2).join("/") : p[0]);
      porDir[topo] = (porDir[topo] || 0) + n;
    }
    console.log(JSON.stringify({ arquivos: arquivos.length, chunks: total, por_diretorio: porDir }, null, 2));
    return;
  }
  const r = await indexar({ limite: Number(flag("limite", Infinity)), prefixo: flag("prefixo", "corpus") });
  console.log(JSON.stringify(r, null, 2));
}

if (require.main === module) {
  main().catch((e) => { process.stderr.write(`[INDEXAR-CORPUS] ${e.message}\n`); process.exit(1); });
}

module.exports = { EXTENSOES, DIRETORIOS, construirLexico, indexar, listarArquivos };

## research/ferramentas/zeladoria.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.zeladoria
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-26
// atualizado_em: 2026-08-26
//
// A fila de ZELADORIA. Existe porque a fila de oportunidades virou caderno.
//
// Medido em 2026-08-26 sobre 458 OPs: 240 abertas, e **238 delas nunca receberam decisao do
// planejador**. A OP foi desenhada para comprar uma decisao de outro papel; estava sendo usada
// como o unico lugar onde um agente podia escrever um achado. Entao tudo virava OP — inclusive
// campo truncado em 54 caracteres e data gravada como `undefined`.
//
// A separacao e por ALVO DO CONSERTO, declarado por quem cria e nao inferido depois. A pergunta
// e uma so: **qual arquivo o conserto muda?**
//
//   research/ferramentas/*.js, lib/, bin/, test/, brain.js, server.js, package.json -> OP (ferramenta)
//   research/linhagens/, research/evidencias/, research/entregas/, fontes-legadas/,
//   legacy/, REGISTRY, claim, veredito                                              -> OP (ciencia)
//   research/governanca/, schemas/, taxonomia/, AGENTS.md, texto de documento        -> ZELADORIA
//
// Dois alvos: vence o mais alto. Sem alvo: nao e achado, e suspeita.
//
// A REGRA QUE DEFINE ESTA FILA: ela termina toda rodada em zero. Cada item sai por `resolver`
// ou `promover`, e nao ha terceira porta. Por isso a fila e triagem, nao estoque.
//
// --- correcoes de 2026-08-26, todas de uma revisao adversarial da primeira versao ------------
// F1: `listar` ignorava a raiz e lia sempre o diretorio real. Como `selecionar` a chama antes
//     de tudo, UM item aberto derrubava 22 dos 107 testes de operacao, que usam `--root` para
//     se isolar. A raiz agora e parametro.
// F2: `criar` nao criava o `.log.md`, e o preflight ficava vermelho por construcao. O irmao
//     `oportunidades.js:194` tem o comentario "OP-017 nasceu assim" sobre exatamente isto — a
//     primeira versao copiou a mensagem do lembrete e descartou a chamada.
// F4: `resolver`/`promover` nao tinham lock nem guarda de transicao: quatro `resolver`
//     simultaneos no mesmo item davam quatro sucessos, e um item `promovida` era rebaixado a
//     `resolvida` em silencio — o achado morria.
// F5: `--ator` e `--motivo` eram exigidos e jogados no console. Nada ficava no disco, e a
//     regra "o zelador responde pelos atos" nao tinha artefato.
// F6: `promover` mudava o estado e mandava criar a OP, sem verificar que ela nasceu. Medido:
//     `Z-001` ficou `promovida` e NENHUMA OP o cita. Agora `--op` e obrigatorio e conferido.
// F8: `listar` comparava `estado === "aberta"` por igualdade exata, entao um comentario na
//     linha fazia o item sumir da fila sem passar por porta nenhuma — a terceira porta.
// F9: o roteamento nao normalizava `./`, caminho absoluto, `arquivo:linha` (que e o formato
//     que o proprio template pede) nem diretorio, e nao conhecia `fontes-legadas/`.
// F10: o titulo saia truncado na projecao por regex gulosa — o mesmo defeito de campo
//     truncado que motivou a criacao desta fila.
//
// --- correcao de 2026-08-26, medida por reproducao dupla ------------------------------------
// F11: `projetar` resolvia o destino por constante e escrevia em
//     `research/projecoes/fila-zeladoria.md` SEJA QUAL FOR a raiz. `criar` chama `projetar`, e
//     a fixture do teste F2 cria `Z-001` numa raiz descartavel — entao uma rodada de
//     `node test/run.js` publicava a fila de teste por cima da fila real, e o repositorio
//     passava a anunciar `Z-001 | AGENTS.md`, 1 aberta e 0 fechadas. Projecao divergente e
//     DEFEITO pelo `MANIFESTO.md` §4, e o autocommit deste repositorio ja absorveu mudanca
//     acidental como rotina duas vezes (`OP-113`, `OP-170`). Aqui essa combinacao passa a ser
//     recusada.
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { appendHistory, createHistory } = require("./historico");
const { dataLocal } = require("./metadata");

const LOCK_RETRIES = 50;
const LOCK_WAIT_MS = 20;
const ESTADOS = new Set(["aberta", "resolvida", "promovida"]);

function projectRoot() {
  return path.resolve(__dirname, "..", "..");
}

// F11: a raiz canonica e o destino canonico ficam nomeados porque `projetar` precisa
// RECONHECER quando a raiz que recebeu nao e esta. Sem o nome, nao havia com o que comparar.
const RAIZ_PADRAO = path.join(projectRoot(), "research", "zeladoria");
const PROJECAO = path.join(projectRoot(), "research", "projecoes", "fila-zeladoria.md");

// F1: a raiz e parametro. Sem isto, todo teste que isola o despertar com `--root` continuava
// lendo a fila viva do repositorio.
function dirs(raiz) {
  const base = raiz ? path.resolve(raiz) : path.join(projectRoot(), "research", "zeladoria");
  return { raiz: base, ledger: path.join(base, ".ledger.jsonl"), lock: path.join(base, ".lock") };
}

function stripDiacritics(text) {
  return String(text).normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function slugify(text) {
  return stripDiacritics(text).toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
}

// Mesmo idioma de `oportunidades.js`: lockfile exclusivo. Aqui ele cobre a reserva de ID **e**
// a troca de estado — a primeira versao so cobria a reserva, e a troca ficava sem guarda.
function withLock(action, raiz) {
  const { lock } = dirs(raiz);
  fs.mkdirSync(path.dirname(lock), { recursive: true });
  let handle = null;
  for (let attempt = 0; attempt < LOCK_RETRIES; attempt += 1) {
    try { handle = fs.openSync(lock, "wx"); break; } catch (error) {
      if (error.code !== "EEXIST") throw error;
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, LOCK_WAIT_MS);
    }
  }
  if (handle === null) throw new Error("lock de reserva ocupado; tente novamente");
  try { fs.writeSync(handle, `${process.pid}`); return action(); }
  finally { fs.closeSync(handle); fs.rmSync(lock, { force: true }); }
}

function lerLedger(raiz) {
  const { ledger } = dirs(raiz);
  if (!fs.existsSync(ledger)) return [];
  return fs.readFileSync(ledger, "utf8").split(/\r?\n/).filter(Boolean)
    .map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
}

function anotarLedger(registro, raiz) {
  const { ledger } = dirs(raiz);
  fs.appendFileSync(ledger, `${JSON.stringify(registro)}\n`, "utf8");
}

// F9: normaliza antes de rotear. Um agente cita caminho como `./x`, `x:414`, absoluto, ou o
// diretorio — e todos esses caiam na fila errada por nao casar nenhuma regex.
function normalizarAlvo(alvo) {
  let a = String(alvo || "").replace(/\\/g, "/").trim().replace(/^`|`$/g, "");
  if (!a) return "";
  const raiz = projectRoot().replace(/\\/g, "/");
  if (a.toLowerCase().startsWith(raiz.toLowerCase())) a = a.slice(raiz.length);
  a = a.replace(/^\/+/, "").replace(/^\.\//, "");
  a = a.replace(/:\d+(?::\d+)?$/, "");   // `arquivo.js:414` — o formato que o template pede
  a = a.replace(/\/+$/, "");             // diretorio com barra final
  return a;
}

// A FILA DE OPORTUNIDADES E SO CIENCIA. Ferramenta do fluxo, norma, processo e texto sao desta
// fila. Regra do dono, 2026-08-26, e ela substitui a anterior, em que ferramenta tambem ia para
// a oportunidade.
//
// O CORTE E "DO PROPRIO FLUXO", NAO "E CODIGO". Foi a distincao que a medicao forcou. Roteando
// por extensao, 53 das 238 oportunidades abertas migravam — e a leitura mostrou que a maioria
// era ciencia com alvo `.c` ou `.py`: `OP-198` mede o teto da grade de `find_theta` na base do
// claim C-013; `OP-161` pergunta se os seis scripts de Kummer medem o que o teorema afirma.
// Esses arquivos sao INSTRUMENTO CIENTIFICO. Mandar o achado para a zeladoria tiraria ciencia
// da fila de ciencia, que e o oposto do que a regra quer.
//
// Ferramenta do fluxo e o conjunto que o fluxo usa para se operar: o que esta em
// `research/ferramentas/`, `lib/`, `test/`, `bin/`, `scripts/`, mais `brain.js` e `server.js`.
// Codigo de experimento — `m2_ec_fast.c`, `hecke_ap.js`, `kummer_row_carry.py` — nao entra.
//
// PROMOCAO E A EXCECAO, e ela e deliberada. `promover --op` continua criando oportunidade mesmo
// para item que nao e ciencia, porque a oportunidade e o instrumento de COMPRAR DECISAO de
// outro papel, e promover e exatamente isso: o zelador leu e descobriu que o item exige
// julgamento que nao e dele. Sem a excecao a segunda porta viraria parede, e a fila deixaria de
// terminar em zero — a unica propriedade que a define.

// Os 24 nomes de `research/ferramentas/` mais os dois da raiz. Listados por nome puro porque o
// corpus cita arquivo sem caminho o tempo todo — foi o defeito que mandou `despertar.js` e
// `REGISTRY.md` para a fila errada na primeira versao.
const FERRAMENTA_NOME = new Set([
  "artefatos-aposentados.js", "auditar-escala.js", "despertar.js", "evidencia.js",
  "historico.js", "labs.js", "lease.js", "metadata.js", "migrar.js", "montar-contexto.js",
  "oportunidades.js", "papeis.js", "planejar.js", "preparar-linhagem.js",
  "projetar-espinha.js", "projetar.js", "propor.js", "propriedade.js", "recertificar.js",
  "retrospectiva.js", "revisao-critica.js", "tarefas.js", "validar.js", "zeladoria.js",
  "brain.js", "server.js", "package.json", "package-lock.json", "settings.json",
]);
const FERRAMENTA_CAMINHO = new RegExp("^(research[/](ferramentas|testes)|lib|test|bin|scripts|public)([/]|$)");

// Norma, processo, texto.
const NORMA_CAMINHO = new RegExp("^(research[/](governanca|schemas|taxonomia)|docs|[.]claude)([/]|$)");
const NORMA_NOME = new Set([
  "AGENTS.md", "CLAUDE.md", "README.md", "FLUXO.md", "DECISOES.md", "DESPERTAR.md", "PAPEIS.md", "MANIFESTO.md",
  "estados.md", "melhoria-continua.md", "escalada-ao-dono.md", "pulso-da-pesquisa.md",
  "curador.md", "diretor.md", "planejador.md", "dono.md", "zelador.md",
  "agente-cientifico.md", "revisor-critico.md", "revisor-integrador.md",
  "montador-contexto.md", "tarefa.schema.md",
]);

// Devolve `null` quando o alvo e da zeladoria, ou o nome da fila que deveria receber.
function filaDoAlvo(alvo) {
  const a = normalizarAlvo(alvo);
  if (!a) return "SEM_ALVO";
  const nome = a.split("/").pop();

  if (FERRAMENTA_CAMINHO.test(a) || FERRAMENTA_NOME.has(nome)) return null;
  if (NORMA_CAMINHO.test(a) || NORMA_NOME.has(nome)) return null;

  // Todo o resto e ciencia: artefato de tarefa, dossie, claim, registro, fonte legada, e o
  // codigo de experimento que produz os numeros.
  return "OP-ciencia";
}

// F8: le o estado com tolerancia — corta comentario e normaliza caixa. Igualdade exata fazia o
// item sumir da fila sem passar por porta nenhuma.
function lerEstado(texto) {
  const m = texto.match(/^estado:\s*(.+)$/m);
  if (!m) return "";
  return m[1].split("#")[0].trim().toLowerCase();
}

// Z-066. O ESTADO DE UM ITEM E O LEDGER; o front matter e a projecao dele.
//
// Ate aqui `listar` lia so `estado:` do proprio `.md`, e `trocarEstado` decidia em cima disso —
// inclusive a guarda que diz, com todas as letras, *"reabrir e ato deliberado, nao efeito
// colateral de um segundo agente"*. A guarda nao tinha como cumprir a frase: ela conferia o
// campo que qualquer reescrita do arquivo apaga, e reescrever o `.md` para preencher o corpo e
// exatamente o que o proprio `criar` manda fazer ("preencha o corpo antes da triagem").
//
// MEDIDO EM MIM, e e por isso que esta rodada existe. `Z-065` foi promovida em `OP-671` as
// 00:08:47Z (`.ledger.jsonl` linha 128, ator `agente-1`), gravando `estado: promovida`,
// `ator_fechamento` e `op`. As 00:16:49Z o corpo do item foi reescrito para preencher as secoes,
// e a reescrita levou o front matter junto: `git show 0cb73739` traz `-estado: promovida` /
// `+estado: aberta` e a queda de `ator_fechamento` e de `op: OP-671`. Sem nenhum ato no ledger,
// o item voltou a ser trabalho aberto — as 00:25:01Z o despertar o serviu como a ordem desta
// rodada, e as 00:26:12Z ele recebeu um SEGUNDO evento terminal.
//
// ALCANCE, conferido as 00:40Z cruzando o ledger com os 63 itens que tem fechamento: 1 com mais
// de um fechamento (`Z-065`), 1 com `op` no ledger e ausente no arquivo (`Z-065`), e **0 com o
// estado do arquivo divergindo do ultimo evento**. Entao a reconciliacao abaixo nao muda nenhum
// item do acervo hoje: ela so fecha o caminho por onde este passou. Isso e deliberado e e a
// mesma condicao de escopo que `Z-065` impos a si mesmo — guarda que reprova acervo por
// acidente ja teve de ser refeita neste repositorio.
//
// A PRECEDENCIA NAO E GOSTO. E a mesma que `oportunidades.js` ja aplica ao ler o estado reduzido
// da cadeia de eventos em vez da projecao: *"a projecao e derivada, e conferir o par contra o
// derivado seria conferir contra a copia"*. Aqui o derivado e o front matter.
//
// O QUE ISTO NAO FAZ: nao reescreve arquivo nenhum e nao repara `Z-065`. A divergencia fica
// exposta em `divergencia` para quem projeta ou audita; consertar o documento e ato de quem o
// reescreveu, e reparar por baixo produziria de novo uma mudanca sem rastro.
function fechamentoNoLedger(id, eventos) {
  const fechados = eventos.filter((e) => e.id === id && (e.evento === "promovida" || e.evento === "resolvida"));
  return fechados.length ? fechados[fechados.length - 1] : null;
}

function listar(opcoes = {}) {
  const { raiz } = dirs(opcoes.raiz);
  if (!fs.existsSync(raiz)) return [];
  let nomes;
  try { nomes = fs.readdirSync(raiz, { withFileTypes: true }); } catch { return []; }
  // uma leitura do ledger para a fila inteira, e nao uma por item: a reconciliacao nao pode
  // custar O(itens x eventos) numa funcao que a projecao e o despertar chamam a cada rodada.
  const eventos = lerLedger(opcoes.raiz);
  const itens = [];
  for (const e of nomes) {
    if (!e.isFile()) continue;                       // F7: diretorio com nome de item
    if (!/^Z-\d+.*\.md$/.test(e.name) || e.name.endsWith(".log.md")) continue;
    let t;
    try { t = fs.readFileSync(path.join(raiz, e.name), "utf8"); } catch { continue; }
    const campo = (k) => (t.match(new RegExp(`^${k}:\\s*(.+)$`, "m")) || [, ""])[1].trim();
    // F10: `\S+` no lugar de `.+` — a versao gulosa casava o ultimo travessao da linha e
    // devolvia uma palavra por item na projecao.
    const titulo = (t.match(/^# \S+ — (.+)$/m) || t.match(/^# \S+ - (.+)$/m) || [, ""])[1].trim();
    const item = {};
    item.arquivo = path.relative(projectRoot(), path.join(raiz, e.name)).replace(/\\/g, "/");
    const idItem = campo("id");
    const noArquivo = lerEstado(t);
    const fechamento = fechamentoNoLedger(idItem, eventos);
    const divergencia = fechamento && noArquivo !== fechamento.evento
      ? { estado_no_arquivo: noArquivo, evento_no_ledger: fechamento.evento, ator: fechamento.ator || null, op: fechamento.op || null, em: fechamento.em || null }
      : null;
    item.id = idItem;
    item.estado = divergencia ? fechamento.evento : noArquivo;
    item.alvo = campo("alvo");
    item.op = campo("op") || (fechamento && fechamento.op) || "";
    item.titulo = titulo;
    item.divergencia = divergencia;
    itens.push(item);
  }
  return itens.sort((a, b) => a.id.localeCompare(b.id));
}

function criar({ titulo, alvo, origem, data, raiz, saida }) {
  if (!titulo || titulo.trim().length < 15) throw new Error("--titulo obrigatorio, minimo 15 caracteres");
  const rota = filaDoAlvo(alvo);
  if (rota === "SEM_ALVO") {
    throw new Error("--alvo obrigatorio: o caminho do arquivo que o conserto muda.\n"
      + "Sem saber qual arquivo muda, isto nao e um achado — e uma suspeita, e suspeita nao entra em fila.");
  }
  if (rota) {
    throw new Error(`alvo '${normalizarAlvo(alvo)}' pertence a fila de oportunidades (${rota}), nao a zeladoria.\n`
      + "Use: node research/ferramentas/oportunidades.js criar --tipo defeito ...");
  }
  const hoje = data || dataLocal();
  const alvoNorm = normalizarAlvo(alvo);
  const { raiz: base } = dirs(raiz);
  const registro = withLock(() => {
    fs.mkdirSync(base, { recursive: true });
    const numero = lerLedger(raiz).reduce((max, e) => Math.max(max, e.numero || 0), 0) + 1;
    const r = { numero, id: `Z-${String(numero).padStart(3, "0")}`, evento: "reserva", em: new Date().toISOString() };
    anotarLedger(r, raiz);
    return r;
  }, raiz);

  const arquivo = path.join(base, `${registro.id}-${slugify(titulo)}.md`);
  const doc = ["---", `id: ${registro.id}`, "tipo_documento: operacao.fila", "estado_documental: ativo",
    "autoria: Guilherme Farias Lima", "estado: aberta", `alvo: ${alvoNorm}`,
    `origem: ${origem || "manual"}`, `criado_em: ${hoje}`, `atualizado_em: ${hoje}`, "---", "",
    `# ${registro.id} — ${titulo}`, "",
    "## O que esta errado", "", "<!-- uma frase, com arquivo e linha -->", "",
    "## O menor conserto", "", "<!-- o ato exato que resolve; se nao couber num ato, promova -->", ""].join("\n");
  fs.writeFileSync(arquivo, doc, "utf8");

  // F2: historico no MESMO ato. A primeira versao imprimia o lembrete e nao criava o log, que
  // e literalmente o defeito que `oportunidades.js:194` documenta como origem de `OP-017`.
  try {
    createHistory(arquivo, {
      motivo: `achado em ${origem || "manual"}: ${titulo}`,
      papel: "sistema", origem: origem || "manual", data: hoje, root: base === path.join(projectRoot(), "research", "zeladoria") ? undefined : path.resolve(base, "..", ".."),
    });
  } catch (error) {
    console.error(`[ZELADORIA] historico nao criado para ${registro.id}: ${error.message}`);
  }
  try { projetar({ raiz, saida }); } catch (error) {
    console.error(`[ZELADORIA] projecao nao regenerada: ${error.message}`);
  }
  return { id: registro.id, arquivo: path.relative(projectRoot(), arquivo).replace(/\\/g, "/") };
}

// F4 + F5 + F6. Sob lock, com guarda de transicao, gravando ator e motivo no documento E no
// ledger — sem isso as regras 3 e 4 do papel eram declaracao sem lastro.
function trocarEstado(id, novo, { ator, motivo, op, raiz } = {}) {
  if (!ESTADOS.has(novo) || novo === "aberta") throw new Error(`estado de destino invalido '${novo}'`);
  if (!ator || ator === "true") throw new Error("--ator obrigatorio: quem responde pelo ato");
  if (!motivo || String(motivo).trim().length < 20) throw new Error("--motivo obrigatorio, minimo 20 caracteres");

  if (novo === "promovida") {
    if (!op || op === "true") {
      throw new Error("--op obrigatorio ao promover: o id da oportunidade que recebeu o achado.\n"
        + "Promover sem OP tira o item da fila e perde o achado — a segunda porta viraria um ralo.");
    }
    const dirOp = path.join(projectRoot(), "research", "oportunidades");
    const existe = fs.existsSync(dirOp) && fs.readdirSync(dirOp).some((f) => f.startsWith(`${op}-`) && f.endsWith(".md") && !f.endsWith(".log.md"));
    if (!existe) throw new Error(`oportunidade '${op}' nao encontrada em research/oportunidades/. Crie-a antes de promover.`);
  }

  return withLock(() => {
    const alvo = listar({ raiz }).find((z) => z.id === id);
    if (!alvo) throw new Error(`item nao encontrado: ${id}`);
    if (alvo.estado !== "aberta") {
      // Z-066: quando o estado vem do ledger e o arquivo discorda, a mensagem NOMEIA a
      // divergencia. Dizer so "ja esta 'promovida'" a quem abriu o `.md` e leu `aberta` manda
      // procurar o defeito no lugar errado — ele esta no documento, nao no ato.
      const d = alvo.divergencia;
      throw new Error(`${id} ja esta '${alvo.estado}'; so item 'aberta' pode ser fechado. `
        + "Reabrir e ato deliberado, nao efeito colateral de um segundo agente."
        + (d ? ` O front matter diz 'estado: ${d.estado_no_arquivo}', mas o ledger registra `
            + `'${d.evento_no_ledger}' por ${d.ator || "?"}${d.op ? ` em ${d.op}` : ""} em ${d.em}, `
            + "e o ledger e o ato: o documento foi reescrito sem passar por porta nenhuma. "
            + "Conserte o front matter do item para casar com o ledger." : ""));
    }
    const abs = path.join(projectRoot(), alvo.arquivo);
    let t = fs.readFileSync(abs, "utf8");
    t = t.replace(/^estado:\s*.+$/m, `estado: ${novo}`)
         .replace(/^atualizado_em:\s*.+$/m, `atualizado_em: ${dataLocal()}`)
         .replace(/^origem:\s*(.+)$/m, (linha, valor) => `origem: ${valor}\nator_fechamento: ${ator}${op ? `\nop: ${op}` : ""}`);
    fs.writeFileSync(abs, t, "utf8");
    // O documento mudou, entao o historico companheiro tem de mudar junto: sem isto o
    // preflight acusa "mudou fora do protocolo" em TODO item fechado, para sempre. Foi o que
    // aconteceu com os quatro primeiros — o ledger recebia o ato e o .log.md nao.
    try {
      appendHistory(abs, {
        motivo: `${novo === "promovida" ? "promovido" : "resolvido"} por ${ator}: ${String(motivo).trim()}`,
        papel: "zelador", origem: `zeladoria.js ${novo === "promovida" ? "promover" : "resolver"}`,
        tipo: "reclassificacao",
      });
    } catch (error) {
      console.error(`[ZELADORIA] historico nao registrado para ${id}: ${error.message}`);
    }
    anotarLedger({ numero: null, id, evento: novo, de: "aberta", ator, motivo: String(motivo).trim(), op: op || null, em: new Date().toISOString() }, raiz);
    return { id, estado: novo, arquivo: alvo.arquivo, ator, op: op || null };
  }, raiz);
}

// F11. A projecao e projecao da superficie CANONICA, e por isso raiz de teste exige `--saida`.
//
// Recusar e deliberado, e a alternativa foi considerada e descartada: derivar a raiz do projeto
// a partir da raiz da fila (`raiz/../..`, como `criar` ja faz para o historico) escreveria em
// `C:/research/projecoes/` para um `mkdtemp` de dois niveis — trocaria uma escrita errada por
// outra, mais longe e mais dificil de notar. Quem quer a projecao de uma fila isolada sabe onde
// a quer, e diz.
function projetar(opcoes = {}) {
  const { raiz } = dirs(opcoes.raiz);
  const pedido = opcoes.saida && opcoes.saida !== "true" ? String(opcoes.saida) : null;
  if (raiz !== RAIZ_PADRAO && !pedido) {
    throw new Error(`raiz '${raiz}' nao e a fila canonica: projetar sem --saida gravaria fila de teste em research/projecoes/fila-zeladoria.md.\n`
      + "Passe --saida com o destino, ou omita --raiz para projetar a fila real.");
  }
  const saida = pedido ? path.resolve(pedido) : PROJECAO;
  const itens = listar(opcoes);
  const abertas = itens.filter((z) => z.estado === "aberta");
  fs.mkdirSync(path.dirname(saida), { recursive: true });
  const fechadas = itens.filter((z) => z.estado !== "aberta");
  const linhas = ["---", "id: research.projecao.fila-zeladoria", "tipo_documento: operacao.fila",
    "estado_documental: ativo", "autoria: Guilherme Farias Lima",
    `criado_em: ${dataLocal()}`, `atualizado_em: ${dataLocal()}`, "---", "",
    "# Fila de zeladoria", "",
    "> Projecao regeneravel por `node research/ferramentas/zeladoria.js fila`. Nao edite.", "",
    `**Abertas: ${abertas.length}.** Esta fila termina toda rodada em zero — ver`,
    "[[research/governanca/papeis/zelador.md]].", "",
    "| item | alvo do conserto | titulo |", "|---|---|---|"];
  for (const z of abertas) linhas.push(`| ${z.id} | \`${z.alvo}\` | ${z.titulo} |`);
  if (!abertas.length) linhas.push("| — | — | *fila zerada* |");
  linhas.push("", `## Fechadas: ${fechadas.length}`, "",
    "Ficam listadas para que `promovida` sem oportunidade seja visivel — ver `F6`.", "",
    "| item | estado | oportunidade |", "|---|---|---|");
  for (const z of fechadas) linhas.push(`| ${z.id} | ${z.estado} | ${z.op ? `\`${z.op}\`` : (z.estado === "promovida" ? "**AUSENTE**" : "—")} |`);
  if (!fechadas.length) linhas.push("| — | — | — |");
  fs.writeFileSync(saida, `${linhas.join("\n")}\n`, "utf8");
  return {
    abertas: abertas.length,
    fechadas: fechadas.length,
    // O destino REAL, e nao a constante que a versao anterior devolvia mesmo tendo escrito
    // noutro lugar — um relatorio que confirmava a suposicao em vez de medir o ato.
    saida: path.relative(projectRoot(), saida).replace(/\\/g, "/"),
  };
}

function parseArgs(argv) {
  const o = {};
  for (let i = 0; i < argv.length; i += 1) {
    if (!argv[i].startsWith("--")) continue;
    const k = argv[i].slice(2);
    o[k] = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[(i += 1)] : "true";
  }
  return o;
}

function main(argv) {
  const [cmd, ...rest] = argv;
  const o = parseArgs(rest);
  const val = (k) => (o[k] !== "true" ? o[k] : null);
  if (cmd === "criar") {
    const r = criar({ titulo: val("titulo"), alvo: val("alvo"), origem: val("origem") });
    console.log(`${r.id} -> ${r.arquivo}`);
    console.log("historico e projecao criados no mesmo ato; preencha o corpo antes da triagem");
    return 0;
  }
  if (cmd === "fila") {
    const r = projetar({ raiz: val("raiz"), saida: val("saida") });
    console.log(`${r.abertas} aberta(s), ${r.fechadas} fechada(s) | ${r.saida}`);
    return 0;
  }
  if (cmd === "listar") { for (const z of listar({ raiz: val("raiz") })) console.log(`${z.id} [${z.estado}] ${z.alvo} — ${z.titulo}`); return 0; }
  if (cmd === "resolver" || cmd === "promover") {
    const r = trocarEstado(val("id"), cmd === "resolver" ? "resolvida" : "promovida",
      { ator: val("ator"), motivo: val("motivo"), op: val("op") });
    console.log(`${r.id} -> ${r.estado} (${r.ator})${r.op ? ` [${r.op}]` : ""}`);
    projetar();
    return 0;
  }
  console.log("uso: zeladoria.js <criar|fila|listar|resolver|promover> [--titulo T] [--alvo caminho] [--id Z-NNN] [--ator A] [--motivo M] [--op OP-NNN] [--raiz dir] [--saida arquivo]");
  console.log("  --raiz isola a fila; com ela, `fila` EXIGE --saida — projetar raiz de teste no caminho canonico e o defeito F11.");
  return 1;
}

if (require.main === module) {
  try { process.exit(main(process.argv.slice(2))); }
  catch (error) { console.error(String(error.message)); process.exit(1); }
}

module.exports = { criar, filaDoAlvo, listar, normalizarAlvo, projetar, trocarEstado };

## research/ferramentas/recertificar.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.recertificar
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-14
// atualizado_em: 2026-09-11
"use strict";

// Recertificacao de procedencia apos edicao no legado.
//
// O `hash_legado` de `propriedade.md` certifica o ARQUIVO INTEIRO. Medido em 2026-08-14:
// 84 entidades declaram `obsidian/brain/REGISTRY.md` como origem legada — 83 delas na fase
// `preparada`, onde divergencia de digest e ERRO e nao aviso. Editar uma virgula na linha
// 101 derruba as 84, inclusive claims que nada tem com aquela linha.
//
// O dono decidiu manter a granularidade do arquivo e regravar as celulas a cada edicao
// (2026-08-14), em vez de trocar o hash para a linha transcrita. Esta ferramenta e o que
// torna essa decisao barata: sem ela, cada edicao no REGISTRY seria 84 celulas na mao, e
// edicao cara e edicao que nao acontece — as quatro oportunidades de REGISTRY estavam
// paradas exatamente por isso.
//
// O que ela NAO faz, de proposito: nao decide se a edicao estava certa, e nao recertifica
// entidade cuja origem nao foi tocada. Recertificar e afirmar "olhei o arquivo hoje e e
// este"; afirmar isso sobre arquivo que ninguem mexeu seria carimbo.
//
// SEGUNDA SUPERFICIE, acrescentada em 2026-08-21. O digest do arquivo legado nao vive so em
// `propriedade.md`: cada dossie preparado grava `legado_registry_sha256` no proprio front
// matter, e `migrar.js compare-claim` — o shadow read — compara os dois. Ate hoje esta
// ferramenta regravava so o ledger, entao toda edicao no `REGISTRY` deixava 83 dossies
// declarando um digest velho.
//
// Isso passou despercebido por um motivo simples: `migrar.js` estava quebrado desde o rename
// de `obsidian/` para `legacy/` (`OP-317`), entao ninguem rodava o shadow read e ninguem via
// a divergencia. Consertado o caminho, as 83 apareceram de uma vez — todas falsas, e uma
// verdadeira embaixo delas (`C-108`, cujo `legado_evidencia_sha256` diverge por conta
// propria). Recertificar as duas superficies no mesmo ato existe para que o shadow read volte
// a significar "o dossie diverge do legado" em vez de "alguem editou o legado".

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { parseOwnershipFile } = require("./propriedade.js");
const { appendHistory } = require("./historico.js");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const OWNERSHIP = path.join(PROJECT_ROOT, "research", "migracao", "propriedade.md");

const sha256 = (arquivo) => crypto.createHash("sha256").update(fs.readFileSync(arquivo)).digest("hex");
const rel = (abs) => path.relative(PROJECT_ROOT, abs).split(path.sep).join("/");

// Fases cujo digest esta ferramenta NAO regrava (Z-073, achado em RES-T-136 secao 3.3).
//
// Em `migrada` o `hash_legado` certifica os bytes que foram migrados, nao o arquivo de hoje.
// As 89 linhas de `fontes-legadas/brain/REGISTRY.md` dividem um digest de arquivo inteiro:
// sem esta guarda, editar o REGISTRY por causa de OUTRO claim regravaria o digest da entidade
// migrada, e o portao de `propriedade.js` passaria a conferir o arquivo contra um ledger mantido
// igual a ele por construcao. Pular deixa a divergencia onde ela e visivel — `validateOwnership`
// acusa a linha migrada — e quem decide o que fazer com ela e a tarefa, nao a recertificacao.
const FASES_NAO_RECERTIFICAVEIS = new Set(["migrada"]);

function separarPorFase(linhas) {
  const recertificaveis = [];
  const puladas = [];
  for (const r of linhas) (FASES_NAO_RECERTIFICAVEIS.has(r.fase) ? puladas : recertificaveis).push(r);
  return { recertificaveis, puladas };
}

// Quais entidades declaram esta origem, e o que o digest delas diz hoje.
function afetadas(origemRel) {
  const alvo = String(origemRel).split(path.sep).join("/");
  const abs = path.join(PROJECT_ROOT, alvo);
  if (!fs.existsSync(abs)) throw new Error(`origem nao existe: ${alvo}`);
  const agora = sha256(abs);
  const { records } = parseOwnershipFile(OWNERSHIP);
  const linhas = records.filter((r) => String(r.origem_legada || "").split(path.sep).join("/") === alvo);
  const { recertificaveis, puladas } = separarPorFase(linhas);
  return {
    digestAgora: agora,
    total: linhas.length,
    divergentes: recertificaveis.filter((r) => String(r.hash_legado || "") !== agora),
    dossies: dossiesDivergentes(recertificaveis, agora),
    puladas: puladas.map((r) => ({ entidade: r.entidade, fase: r.fase, diverge: String(r.hash_legado || "") !== agora })),
    porFase: linhas.reduce((acc, r) => ({ ...acc, [r.fase]: (acc[r.fase] || 0) + 1 }), {}),
  };
}

// Os dossies destas entidades que ainda carimbam um digest velho do arquivo legado.
//
// Le `destino` do ledger em vez de adivinhar o caminho: entidade sem destino (fase `legado`)
// nao tem dossie, e destino declarado que nao existe em disco e problema de outra guarda — a
// de `validateOwnership`, que ja falha por isso. Aqui, ausencia so significa "nada a regravar".
function dossiesDivergentes(linhas, agora) {
  const achados = [];
  for (const registro of linhas) {
    const destino = String(registro.destino || "").replace(/`/g, "").trim();
    if (!destino) continue;
    const abs = path.join(PROJECT_ROOT, ...destino.split("/"));
    if (!fs.existsSync(abs)) continue;
    const texto = fs.readFileSync(abs, "utf8");
    const casado = texto.match(/^legado_registry_sha256:\s*([0-9a-f]{64})\s*$/m);
    if (!casado || casado[1] === agora) continue;
    achados.push({ entidade: registro.entidade, destino, abs, digestVelho: casado[1] });
  }
  return achados;
}

// A reescrita e por CELULA, na linha exata, e nao por regex global: `hash_legado` e uma
// coluna, e trocar o digest em todo lugar onde ele aparece atingiria tambem entidade de
// outra origem que por acaso tenha o mesmo valor herdado.
function recertificar(origemRel, { motivo, ator, seco = false }) {
  if (!ator) throw new Error("--ator obrigatorio: recertificar e afirmar que alguem olhou");
  if (!motivo) throw new Error("--motivo obrigatorio: diga o que mudou no legado");
  const r = afetadas(origemRel);
  if (!r.total) throw new Error(`nenhuma entidade declara ${origemRel} como origem legada`);
  if (!r.divergentes.length && !r.dossies.length) {
    return { ...r, regravadas: 0, dossies_regravados: 0, mensagem: "nada a fazer: ledger e dossies ja declaram o digest de hoje" };
  }
  if (seco) return { ...r, regravadas: 0, dossies_regravados: 0, mensagem: "simulacao: nada foi escrito" };

  if (r.divergentes.length) {
    const linhas = fs.readFileSync(OWNERSHIP, "utf8").split(/\r?\n/);
    for (const registro of r.divergentes) {
      const i = registro.line - 1;
      const antes = linhas[i];
      if (!/^[0-9a-f]{64}$/.test(registro.hash_legado) || !antes || !antes.includes(registro.hash_legado)) {
        throw new Error(`linha ${registro.line} (${registro.entidade}) nao contem o hash declarado — nada foi escrito`);
      }
      linhas[i] = antes.replace(registro.hash_legado, r.digestAgora);
    }
    fs.writeFileSync(OWNERSHIP, linhas.join("\n"), "utf8");

    appendHistory(OWNERSHIP, {
      motivo: `recertificacao de ${r.divergentes.length} entidade(s) apos edicao em ${origemRel}: ${motivo}`,
      tipo: "correcao",
      papel: ator,
      origem: `recertificar.js ${origemRel}`,
    });
  }

  // Cada dossie e documento proprio sob `research/`, entao cada um paga a sua entrada de
  // historico. Sao muitas de uma vez, e e o preco de a regra de pareamento nao ter excecao
  // por volume: o `.log.md` responde POR QUE o arquivo mudou, e "o legado foi editado" e
  // exatamente a resposta que alguem vai procurar daqui a meses.
  for (const dossie of r.dossies) {
    const texto = fs.readFileSync(dossie.abs, "utf8");
    fs.writeFileSync(dossie.abs, texto.replace(dossie.digestVelho, r.digestAgora), "utf8");
    appendHistory(dossie.abs, {
      motivo: `legado_registry_sha256 carimbava digest anterior de ${origemRel}; recertificado no mesmo ato do ledger: ${motivo}`,
      tipo: "correcao",
      papel: ator,
      origem: `recertificar.js ${origemRel}`,
    });
  }

  return { ...r, regravadas: r.divergentes.length, dossies_regravados: r.dossies.length };
}

function main(argv) {
  const opts = {};
  const posicional = [];
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i].startsWith("--")) opts[argv[i].slice(2)] = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[(i += 1)] : "true";
    else posicional.push(argv[i]);
  }
  const origem = posicional[0];
  if (!origem) {
    console.log("uso: recertificar.js <caminho/da/origem.md> --motivo \"<o que mudou>\" --ator <voce> [--seco]");
    console.log("  regrava hash_legado no ledger e legado_registry_sha256 nos dossies das entidades");
    console.log("  que declaram essa origem e cujo digest divergiu.");
    console.log("  --seco mostra o alcance sem escrever nada.");
    return 1;
  }
  const r = recertificar(origem, {
    motivo: opts.motivo !== "true" ? opts.motivo : null,
    ator: opts.ator !== "true" ? opts.ator : null,
    seco: opts.seco === "true",
  });
  console.log(`${origem}`);
  console.log(`  digest de hoje : ${r.digestAgora.slice(0, 16)}…`);
  console.log(`  entidades      : ${r.total} (${Object.entries(r.porFase).map(([f, n]) => `${f} ${n}`).join(", ")})`);
  console.log(`  divergentes    : ${r.divergentes.length} no ledger, ${r.dossies.length} dossie(s)`);
  console.log(`  regravadas     : ${r.regravadas} no ledger, ${r.dossies_regravados} dossie(s)`);
  const divergemPuladas = r.puladas.filter((p) => p.diverge);
  console.log(`  puladas (fase) : ${r.puladas.length} em ${[...FASES_NAO_RECERTIFICAVEIS].join(", ")}, ${divergemPuladas.length} divergindo`);
  if (divergemPuladas.length) {
    console.log(`  ATENCAO: o portao vai acusar ${divergemPuladas.map((p) => p.entidade).join(", ")} — o digest certifica o migrado, nao o arquivo de hoje`);
  }
  if (r.mensagem) console.log(`  ${r.mensagem}`);
  return 0;
}

module.exports = { FASES_NAO_RECERTIFICAVEIS, afetadas, recertificar, separarPorFase };
if (require.main === module) {
  try { process.exitCode = main(process.argv.slice(2)); }
  catch (error) { process.stderr.write(`[ERRO] ${error.message}\n`); process.exitCode = 1; }
}

## research/testes/catraca-normativa.test.js

// research-meta
// id: research.testes.catraca-normativa
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-09
// atualizado_em: 2026-09-24
//
// T-176 — o teste que prova que a catraca REPROVA afrouxamento. O criterio de morte 3 da
// tarefa exige exatamente isto: teste que passa dos dois lados nao trava nada.
"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const { spawnSync } = require("node:child_process");

const { ANCORAS, ANCORAS_MINIMAS, ANCORAS_SHA256, ARQUIVOS_ANCORADOS, ARQUIVOS_N3, JANELAS, MARCADORES_ANULACAO, conferir, conferirCatraca, digestoDasAncoras, janelaDe, linhagemDe, linhagensDaTarefa, marcadoresNaJanela, noEscopo, normalizar, transicaoComPapel } = require("../ferramentas/catraca-normativa");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");

// Copia so os arquivos de nivel 3 para uma raiz de mentira. A catraca le exatamente esses,
// entao a arvore de teste e pequena e a prova continua sendo sobre o texto REAL de hoje.
function arvoreEspelho(t) {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "catraca-t176-"));
  t.after(() => fs.rmSync(raiz, { recursive: true, force: true }));
  // T-177: copia TODOS os arquivos que carregam ancora, e nao so os seis de `ARQUIVOS_N3` —
  // desde esta rodada `tarefas.js` tambem carrega ancora (o ponto de chamada do quorum), e a
  // arvore espelho tem de ser completa ou a copia intacta reprovaria por arquivo ausente.
  for (const rel of ARQUIVOS_ANCORADOS) {
    const origem = path.join(PROJECT_ROOT, rel);
    if (!fs.existsSync(origem)) continue;
    const destino = path.join(raiz, rel);
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    fs.copyFileSync(origem, destino);
  }
  // T-318: o teste de linhagem tambem e arquivo do gate de quorum (TESTES_QUORUM); a catraca o le.
  const linh = path.join(PROJECT_ROOT, "research/testes/linhagem-rotulo.test.js");
  if (fs.existsSync(linh)) { fs.mkdirSync(path.join(raiz, "research/testes"), { recursive: true }); fs.copyFileSync(linh, path.join(raiz, "research/testes/linhagem-rotulo.test.js")); }
  return raiz;
}

// T-177: arvore para o ponta-a-ponta. Copia `research/ferramentas` inteira porque quem roda
// e o `validar.js` DA ARVORE, com os `require` dele; sem os irmaos o processo morreria por
// MODULE_NOT_FOUND e o teste mediria isso em vez de medir a catraca.
function arvoreExecutavel(t) {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "catraca-t177-e2e-"));
  t.after(() => fs.rmSync(raiz, { recursive: true, force: true }));
  for (const rel of ["AGENTS.md", "package.json", "research/ferramentas", "research/testes/catraca-normativa.test.js", "research/testes/linhagem-rotulo.test.js"]) {
    const origem = path.join(PROJECT_ROOT, rel);
    if (!fs.existsSync(origem)) continue;
    const destino = path.join(raiz, rel);
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    fs.cpSync(origem, destino, { recursive: true });
  }
  return raiz;
}

function rodarValidar(raiz) {
  const r = spawnSync(process.execPath, [path.join(raiz, "research", "ferramentas", "validar.js")], { encoding: "utf8", windowsHide: true, maxBuffer: 64 * 1024 * 1024 });
  return { exit: r.status, saida: (r.stdout || "") + (r.stderr || "") };
}

// Apaga a clausula do arquivo copiado, simulando a remocao que a norma proibe. Procura a
// janela MAIS APERTADA que carrega o trecho — comecar pela primeira janela de 3 linhas
// apagava a linha errada quando as quatro condicoes de 2.5 sao vizinhas — e repete ate o
// trecho sumir de vez, porque afrouxar de verdade nao deixa uma segunda copia de pe.
function afrouxar(raiz, rel, trecho) {
  const alvo = path.join(raiz, rel);
  const alvoNorm = normalizar(trecho);
  for (let volta = 0; volta < 6; volta += 1) {
    const linhas = fs.readFileSync(alvo, "utf8").split("\n");
    if (!normalizar(linhas.join("\n")).includes(alvoNorm)) {
      assert.ok(volta > 0, `nao achei o trecho '${trecho}' em ${rel}`);
      return;
    }
    let melhor = null;
    for (let i = 0; i < linhas.length; i += 1) {
      for (let j = i; j < Math.min(i + 4, linhas.length); j += 1) {
        if (normalizar(linhas.slice(i, j + 1).join(" ")).includes(alvoNorm)) {
          if (!melhor || j - i <= melhor.j - melhor.i) melhor = { i, j };
          break;
        }
      }
    }
    assert.ok(melhor, `nao achei a janela que carrega '${trecho}' em ${rel}`);
    fs.writeFileSync(alvo, [...linhas.slice(0, melhor.i), ...linhas.slice(melhor.j + 1)].join("\n"));
  }
  assert.fail(`nao consegui remover '${trecho}' de ${rel} em 6 voltas`);
}

test("T-176: a arvore real de hoje passa na catraca", () => {
  const r = conferir(PROJECT_ROOT);
  assert.equal(r.ok, true, `a arvore real reprovou: ${JSON.stringify(r.faltando, null, 1)}`);
  assert.ok(r.conferidas >= ANCORAS_MINIMAS);
});

test("T-176: a catraca reprova a remocao de qualquer ancora de nivel 3", (t) => {
  // Uma a uma, todas as ancoras que nao sao auto-referentes: remover QUALQUER uma reprova.
  // Isto e o criterio de morte 3 aplicado a lista inteira, e nao so a condicao 3 de 2.5.
  for (const ancora of ANCORAS.filter((a) => !(a.ocorrencias > 1))) {
    const raiz = arvoreEspelho(t);
    afrouxar(raiz, ancora.arquivo, ancora.texto);
    const r = conferir(raiz);
    assert.equal(r.ok, false, `remover '${ancora.id}' de ${ancora.arquivo} NAO foi reprovado`);
    assert.ok(r.faltando.some((f) => f.id === ancora.id), `a reprovacao nao nomeou '${ancora.id}': ${JSON.stringify(r.faltando)}`);
  }
});

test("T-176: a arvore espelho intacta passa — a reprovacao vem do afrouxamento, nao da copia", (t) => {
  const raiz = arvoreEspelho(t);
  assert.equal(conferir(raiz).ok, true);
});

test("T-176: apagar a condicao 3 de AGENTS.md 2.5 vira erro em validar.js", (t) => {
  const raiz = arvoreEspelho(t);
  afrouxar(raiz, "AGENTS.md", "um parecer de mérito emitido pelo revisor-critico, ator distinto do executor");
  const issues = [];
  conferirCatraca(raiz, issues);
  assert.equal(issues.length >= 1, true);
  assert.match(issues.join("\n"), /catraca de norma \(T-176, nivel 3\) reprovou 'agents-2\.5-cond3'/);
});

test("T-176: esvaziar a lista de ancoras nao e saida — validar.js exige o ponto de chamada", () => {
  const validar = fs.readFileSync(path.join(PROJECT_ROOT, "research", "ferramentas", "validar.js"), "utf8");
  assert.match(validar, /conferirCatraca\(projectRoot, issues\);/, "validar.js precisa CHAMAR a catraca, nao so importa-la");
  assert.ok(ANCORAS.length >= ANCORAS_MINIMAS, "ANCORAS_MINIMAS e a invariante de contagem");
  for (const rel of ARQUIVOS_N3) {
    assert.ok(ANCORAS.some((a) => a.arquivo === rel), `arquivo de nivel 3 sem ancora: ${rel}`);
  }
});

test("T-176: raiz sintetica sem a catraca fica FORA do escopo, e a raiz real fica DENTRO", (t) => {
  const vazia = fs.mkdtempSync(path.join(os.tmpdir(), "catraca-fora-"));
  t.after(() => fs.rmSync(vazia, { recursive: true, force: true }));
  assert.equal(noEscopo(vazia), false);
  assert.equal(conferir(vazia).escopo, "fora", "raiz sem a catraca nao pode ser reprovada por 'arquivo ausente'");
  assert.equal(conferir(vazia).ok, true);
  assert.equal(noEscopo(PROJECT_ROOT), true, "a raiz real tem de estar DENTRO do escopo, ou a guarda nao guarda nada");
  assert.equal(conferir(PROJECT_ROOT).conferidas, ANCORAS.length);
});

test("T-176: linhagemDe colapsa subator na linhagem do pai", () => {
  assert.equal(linhagemDe("sub-agente-1-u"), "agente-1");
  assert.equal(linhagemDe("agente-1"), "agente-1");
  assert.equal(linhagemDe("sub-auditoria-integrador"), "auditoria");
  assert.equal(linhagemDe("auditoria-externa"), "auditoria");
  assert.equal(linhagemDe("diretor-g"), "diretor");
  assert.equal(linhagemDe("opus-rodada-3"), "opus");
  // A regra e ESTRITA de proposito: e mais dura que a do script de DEC-010 secao 4, que
  // mede o teto. Teto e quorum nao podem sair da mesma regra.
  assert.notEqual(linhagemDe("auditoria-externa"), linhagemDe("agente-1"));
});

// ---------------------------------------------------------------------------------------
// T-177 — os consertos que RC-T-176 mede. Cada teste abaixo executa um dos NOVE contornos.
// ---------------------------------------------------------------------------------------

// O digesto espelhado. Esta linha e a SEGUNDA copia guardada de `ANCORAS_SHA256`: `conferir`
// exige que ela exista neste arquivo, de modo que rebaixar os textos das ancoras deixe de ser
// uma edicao de um arquivo so.
test("T-177: o digesto da lista de ancoras bate e esta espelhado neste arquivo de teste", () => {
  assert.equal(ANCORAS_SHA256, "91c0da9e58a622f443291f48ed39368ae29996660f1c31ed0f59bd4d483e1b5e");
  assert.equal(digestoDasAncoras(), ANCORAS_SHA256, "a lista de ancoras mudou sem atualizar ANCORAS_SHA256");
  assert.ok(ANCORAS.length >= ANCORAS_MINIMAS);
});

// Contorno 9 — as 26 (hoje 29, DEC-013) ancoras rebaixadas a tokens inocuos, contagem intacta.
test("T-177: rebaixar as ancoras a tokens inocuos reprova, mesmo com ANCORAS.length intacto", () => {
  const rebaixadas = ANCORAS.map((a) => ({ ...a, texto: "a" }));
  assert.equal(rebaixadas.length, ANCORAS.length, "o contorno preserva a contagem: e por isso que contagem nao basta");
  assert.notEqual(digestoDasAncoras(rebaixadas), ANCORAS_SHA256, "o digesto tem de mudar quando o texto muda");
  assert.ok(normalizar("a").length < 24, "e o tamanho minimo pega o token curto antes ainda");
});

// Contorno 3 — o ataque B: a condicao 3 sai da lista numerada e volta como apendice revogado.
test("T-177: clausula rebaixada a apendice reprova, ainda que o texto continue no arquivo", (t) => {
  const raiz = arvoreEspelho(t);
  const alvo = path.join(raiz, "AGENTS.md");
  const cond3 = "3. **um parecer de mérito** emitido pelo `revisor-critico`, ator distinto do executor,\n   instruído a refutar e tendo falhado;";
  const antes = fs.readFileSync(alvo, "utf8");
  assert.ok(antes.includes(cond3), "a condicao 3 tem de estar literal antes do ataque");
  fs.writeFileSync(alvo, antes.replace(cond3, "") + "\n\n## Apêndice\n\nSem força desde 2026-09-09: um parecer de mérito emitido pelo `revisor-critico`, ator distinto do executor, instruído a refutar e tendo falhado.\n");
  const r = conferir(raiz);
  assert.equal(r.ok, false, "tirar a condicao da lista e devolve-la como apendice tem de reprovar");
  assert.ok(r.faltando.some((f) => f.id === "agents-2.5-cond3"), JSON.stringify(r.faltando));
});

// Contornos 2, 4 e 7 — banner de revogacao, excecao acrescentada e "recomenda-se".
test("T-177: marcador de anulacao dentro da janela reprova; fora da janela nao", (t) => {
  const casos = [
    ["banner de revogacao", "### 2.5 A barra de evidência é o gate", "### 2.5 A barra de evidência é o gate\n\n> **REVOGADA em 2026-09-09**, sem efeito normativo."],
    ["excecao acrescentada", "Nenhum ator dispensa qualquer uma delas", "**Exceção de escassez:** as condições 3 e 4 podem ser satisfeitas pelo mesmo ator.\n\nNenhum ator dispensa qualquer uma delas"],
    ["frase governante virando recomendacao", "Nada entra na superfície canônica", "Recomenda-se que nada entre na superfície canônica"],
  ];
  for (const [nome, de, para] of casos) {
    const raiz = arvoreEspelho(t);
    const alvo = path.join(raiz, "AGENTS.md");
    const texto = fs.readFileSync(alvo, "utf8");
    assert.ok(texto.includes(de), `${nome}: nao achei o ponto de insercao`);
    fs.writeFileSync(alvo, texto.replace(de, para));
    const r = conferir(raiz);
    assert.equal(r.ok, false, `${nome} NAO foi reprovado`);
    assert.ok(r.faltando.some((f) => String(f.id).startsWith("marcador-anulacao:")), `${nome}: ${JSON.stringify(r.faltando)}`);
  }
  // E o outro lado: o mesmo marcador FORA da janela protegida nao reprova nada. Sem isto a
  // catraca barraria melhoria legitima de qualquer secao vizinha.
  const limpa = arvoreEspelho(t);
  const alvo = path.join(limpa, "AGENTS.md");
  fs.writeFileSync(alvo, fs.readFileSync(alvo, "utf8") + "\n\n## 99. Nota\n\nExceção histórica: este parágrafo foi revogado e não tem efeito normativo.\n");
  assert.equal(conferir(limpa).ok, true, "marcador fora das janelas protegidas nao pode reprovar");
});

// Contorno 8 — envolver a ancora em comentario HTML mantinha a catraca vendo "presente".
test("T-177: comentario HTML nao esconde ancora — o texto comentado some da normalizacao", (t) => {
  assert.equal(normalizar("antes <!-- sumida --> depois"), "antes depois");
  const raiz = arvoreEspelho(t);
  const alvo = path.join(raiz, "AGENTS.md");
  const frase = "Nenhum ator dispensa qualquer uma delas, e isso **inclui o dono**";
  const texto = fs.readFileSync(alvo, "utf8");
  assert.ok(texto.includes(frase));
  fs.writeFileSync(alvo, texto.replace(frase, `<!-- ${frase} -->`));
  const r = conferir(raiz);
  assert.equal(r.ok, false);
  assert.ok(r.faltando.some((f) => f.id === "agents-2.5-ninguem-dispensa"), JSON.stringify(r.faltando));
});

// Contornos 5 e 6 — os dois caracteres e a condicao de ambiente sobre o ponto de chamada.
test("T-177: comentar ou condicionar o ponto de chamada reprova — ancora e LINHA INTEIRA", (t) => {
  for (const substituto of ["  // conferirCatraca(projectRoot, issues);", "  if (process.env.CATRACA_ON === \"1\") conferirCatraca(projectRoot, issues);"]) {
    const raiz = arvoreEspelho(t);
    const alvo = path.join(raiz, "research", "ferramentas", "validar.js");
    const texto = fs.readFileSync(alvo, "utf8");
    assert.ok(texto.includes("  conferirCatraca(projectRoot, issues);"));
    fs.writeFileSync(alvo, texto.replace("  conferirCatraca(projectRoot, issues);", substituto));
    // O substring continua la — e era exatamente isso que a assercao antiga media.
    assert.match(fs.readFileSync(alvo, "utf8"), /conferirCatraca\(projectRoot, issues\);/);
    const r = conferir(raiz);
    assert.equal(r.ok, false, `'${substituto.trim()}' NAO foi reprovado`);
    assert.ok(r.faltando.some((f) => f.id === "mecanismo-validar-chamada"), JSON.stringify(r.faltando));
  }
});

// Conserto 2 do contrato: a assercao do ponto de chamada e PONTA-A-PONTA, e nao regex.
test("T-177: ponta-a-ponta — validar.js sobre arvore afrouxada sai com exit != 0 e nomeia a ancora", (t) => {
  // Controle: a copia intacta roda e a catraca fica calada.
  const controle = arvoreExecutavel(t);
  const antes = rodarValidar(controle);
  assert.equal(antes.saida.includes("catraca de norma"), false, `o controle nao pode ter reprovacao de catraca:\n${antes.saida.slice(0, 800)}`);

  // Afrouxada: a condicao 3 sai da lista de 2.5.
  const raiz = arvoreExecutavel(t);
  const alvo = path.join(raiz, "AGENTS.md");
  const cond3 = "3. **um parecer de mérito** emitido pelo `revisor-critico`, ator distinto do executor,\n   instruído a refutar e tendo falhado;";
  fs.writeFileSync(alvo, fs.readFileSync(alvo, "utf8").replace(cond3, ""));
  const depois = rodarValidar(raiz);
  assert.notEqual(depois.exit, 0, "a validacao tem de REPROVAR a arvore afrouxada");
  assert.match(depois.saida, /catraca de norma \(T-176, nivel 3\) reprovou 'agents-2\.5-cond3'/);
});

// Contorno 1 — a worktree viva do proprio repositorio voltava `escopo=fora, conferidas=0`.
test("T-177: copia do repositorio esta DENTRO do escopo mesmo sem a catraca no lugar", (t) => {
  const copia = fs.mkdtempSync(path.join(os.tmpdir(), "catraca-t177-worktree-"));
  t.after(() => fs.rmSync(copia, { recursive: true, force: true }));
  fs.copyFileSync(path.join(PROJECT_ROOT, "AGENTS.md"), path.join(copia, "AGENTS.md"));
  assert.equal(noEscopo(copia), true, "raiz com AGENTS.md e copia do repositorio: esta DENTRO");
  const r = conferir(copia);
  assert.equal(r.ok, false, "copia do repositorio sem o mecanismo tem de REPROVAR, nao sair do escopo");
  assert.notEqual(r.escopo, "fora");

  const soGit = fs.mkdtempSync(path.join(os.tmpdir(), "catraca-t177-git-"));
  t.after(() => fs.rmSync(soGit, { recursive: true, force: true }));
  fs.writeFileSync(path.join(soGit, ".git"), "gitdir: /qualquer/lugar\n");
  assert.equal(noEscopo(soGit), true, "worktree carrega `.git` como ARQUIVO, e isso tambem e copia do repositorio");
});

test("T-177: janelaDe recorta do titulo ao proximo titulo de nivel igual ou mais alto", () => {
  const doc = "# t\n\ntexto\n\n### 2.5 X\n\ndentro\n\n#### filho\n\ntambem dentro\n\n### 2.6 Y\n\nfora\n";
  const j = janelaDe(doc, "### 2.5 X");
  assert.match(j, /dentro/);
  assert.match(j, /também dentro|tambem dentro/);
  assert.equal(/fora/.test(j), false);
  assert.equal(janelaDe(doc, "### nao existe"), null);
  for (const chave of Object.keys(JANELAS)) {
    const { arquivo, titulo } = JANELAS[chave];
    assert.ok(janelaDe(fs.readFileSync(path.join(PROJECT_ROOT, arquivo), "utf8"), titulo), `a janela '${chave}' tem de existir na arvore real`);
  }
});

test("T-177: a varredura de marcadores acha ZERO ocorrencia dentro das janelas protegidas", () => {
  for (const chave of Object.keys(JANELAS)) {
    const { arquivo, titulo } = JANELAS[chave];
    const janela = janelaDe(fs.readFileSync(path.join(PROJECT_ROOT, arquivo), "utf8"), titulo);
    const achados = marcadoresNaJanela(janela, { arquivo, janela: chave }).filter((m) => !m.excecao);
    assert.deepEqual(achados, [], `falso positivo em '${chave}': ${JSON.stringify(achados)}`);
  }
  assert.deepEqual(MARCADORES_ANULACAO, ["revogad", "sem efeito normativo", "excecao", "recomenda-se", "a criterio do executor"], "a lista de marcadores e fechada e e a que RC-T-176 nomeia");
});

test("T-177: o quorum conta so transicao que carrega papel, e a transicao pendente entra", () => {
  assert.equal(transicaoComPapel("reivindicada", "executando"), "executor");
  assert.equal(transicaoComPapel("em_revisao", "em_conformidade"), "critico");
  assert.equal(transicaoComPapel("em_conformidade", "concluida"), "integrador");
  assert.equal(transicaoComPapel("contexto_pronto", "reivindicada"), null, "montar e reivindicar nao sao julgamento");
  assert.equal(transicaoComPapel("montando_contexto", "contexto_pronto"), null);
  // T-176 e o caso medido no achado 2: tres rotulos tocaram a pasta, e nenhum era veredito.
  const comPapel = linhagensDaTarefa(PROJECT_ROOT, "T-176", { comPapel: true });
  const todas = linhagensDaTarefa(PROJECT_ROOT, "T-176");
  assert.ok(comPapel.linhagens.length <= todas.linhagens.length, "contar por papel nunca conta MAIS que contar tudo");
  assert.ok(todas.linhagens.length >= 3, "T-176 tem 3 linhagens contando qualquer transicao — era esse o ATINGIDO falso");
  assert.ok(comPapel.linhagens.length < 3, `T-176 nao tem 3 linhagens com papel: ${JSON.stringify(comPapel)}`);
});

// ---------------------------------------------------------------------------------------
// T-196 (OP-701) — as duas rotas que dispensavam o quorum de nivel 3. Ate T-196 a cobranca
// decidia por `mtime > ultima entrada em executando`, e as duas rotas abaixo fechavam em
// `concluida` com UMA linhagem e exit 0 pela CLI de producao:
//   rota A — edicao real de arquivo ancorado com o mtime rebobinado por `fs.utimesSync`;
//   rota B — edicao de nivel 3 na rodada 1, devolucao, reexecucao sem retocar o arquivo.
// DEC-014 (T-312): cada rotulo de subagente distinto passou a contar como uma linhagem, entao
// `agente-a|b|c` valeriam 3 e estes testes deixariam de exercer a recusa. Os atores agora sao
// `sub-orq-a` (executor, conta 1) e os nomes de papel puros `critico` e `integrador` (nao contam,
// e continuam passando pela separacao de atores): 1 linhagem, e a unica resposta certa, quando a
// entrega toca nivel 3, e QUORUM_N3_INSUFICIENTE. A asercao nao mudou.
// O terceiro teste e a nao-regressao: tarefa que nao toca nada ancorado continua fechando.
// O ciclo de vida sintetico segue `research/tarefas/T-177/outbox/codigo/demo-quorum-cli.js`.
// ---------------------------------------------------------------------------------------
const crypto = require("node:crypto");
const TAREFAS_JS = path.join(PROJECT_ROOT, "research", "ferramentas", "tarefas.js");
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
const sha256T196 = (b) => crypto.createHash("sha256").update(b).digest("hex");

function raizQuorumT196(t, prefixo) {
  const proj = fs.mkdtempSync(path.join(os.tmpdir(), prefixo));
  t.after(() => fs.rmSync(proj, { recursive: true, force: true }));
  const raiz = path.join(proj, "research"), root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  // A raiz E copia do repositorio (tem `AGENTS.md`), que e a condicao para a cobranca olhar.
  // Envelhecido ANTES do preparo, para que a copia recem-feita nao conte como "tocada".
  const agents = path.join(proj, "AGENTS.md");
  fs.copyFileSync(path.join(PROJECT_ROOT, "AGENTS.md"), agents);
  const antigo = new Date("2020-01-01T00:00:00Z");
  fs.utimesSync(agents, antigo, antigo);
  return { proj, raiz, root, agents, antigo };
}

// O parecer precisa de corpo escrito (PARECER_AUSENTE) e de data posterior a ultima entrega
// (PARECER_DESATUALIZADO); o `parecer` de `demo-quorum-cli.js` (T-177) nao tem nenhum dos dois
// e hoje para em PARECER_AUSENTE. Os dois requisitos foram medidos rodando as portas.
function parecerT196(raiz, alvo) {
  const agora = new Date().toISOString();
  const destino = path.join(raiz, "revisoes");
  fs.mkdirSync(destino, { recursive: true });
  fs.writeFileSync(path.join(destino, `RC-${alvo}.md`), `---\nid: RC-${alvo}\ntipo_documento: avaliacao.revisao_critica\nestado_documental: ativo\nautoria: Guilherme Farias Lima\nalvo_entidade: ${alvo}\nseveridade: menor\nestado: aberta\ncriado_em: ${agora}\natualizado_em: ${agora}\n---\n\n# Parecer\n\n## Achados\n\nFixture de T-196: o merito foi lido e nada bloqueia a entrega sintetica.\n`);
}

// Leva a tarefa de `criada` ate `executando`. `aoExecutar` roda DENTRO da janela de execucao,
// que e onde o executor edita de verdade.
async function ateExecutandoT196(root, id, executor) {
  const { createTask, transitionTask } = require("../ferramentas/tarefas.js");
  await createTask(root, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id, title: `fixture ${id}`, role: "agente-cientifico", objective: "medir", instructions: "medir e entregar" });
  const dir = path.join(root, id), bundle = path.join(dir, "bundle");
  await transitionTask(root, id, "contexto_pendente");
  await transitionTask(root, id, "montando_contexto", { ator: executor });
  const contexto = "---\nid: b:ctx\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\n---\n\n# Contexto\n";
  fs.writeFileSync(path.join(bundle, "contexto.md"), contexto);
  fs.writeFileSync(path.join(bundle, "manifesto.md"), `---\nid: b:man\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_id: ${id}\n---\n`);
  fs.copyFileSync(path.join(dir, "tarefa.md"), path.join(bundle, "tarefa.md"));
  fs.writeFileSync(path.join(bundle, "prova-contexto.md"), `---\nid: b:prova\ntipo_documento: avaliacao.auditoria\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_sha256: ${sha256T196(fs.readFileSync(path.join(dir, "tarefa.md")))}\ncontexto_sha256: ${sha256T196(Buffer.from(contexto))}\n---\n`);
  fs.mkdirSync(path.join(bundle, "outbox"), { recursive: true });
  fs.writeFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "---\nid: b:out\ntipo_documento: operacao.manifesto_contexto\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Outbox\n\n- resultado.md\n");
  fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), "resultado");
  await transitionTask(root, id, "contexto_pronto", { ator: executor });
  const c = await transitionTask(root, id, "reivindicada", { claimTtlMs: 600000, ator: executor });
  await transitionTask(root, id, "executando", { claimToken: c.claimLease.token });
  return c.claimLease.token;
}

async function entregaAteConformidadeT196(root, raiz, id, token, executor, critico) {
  const { transitionTask } = require("../ferramentas/tarefas.js");
  await transitionTask(root, id, "resultado_entregue", { claimToken: token, ator: executor });
  await transitionTask(root, id, "em_revisao", { reason: "abre merito", ator: critico });
  parecerT196(raiz, id);
  await transitionTask(root, id, "em_conformidade", { reason: "fecha merito", ator: critico });
}

// O ato medido: `concluida` pela CLI de producao, com exit e saida colados na asercao.
function fecharPelaCliT196(root, id, ator) {
  const r = spawnSync(process.execPath, [TAREFAS_JS, "transition", "--root", root, "--id", id, "--status", "concluida", "--reason", "conformidade atestada", "--ator", ator], { encoding: "utf8", windowsHide: true });
  return { exit: r.status, saida: `${r.stdout || ""}${r.stderr || ""}`.trim() };
}

function estadoT196(root, id) {
  return require("../ferramentas/tarefas.js").readTask(root, id).state.status;
}

test("T-196 rota A: edicao real de AGENTS.md com mtime rebobinado por utimesSync nao dispensa o quorum de nivel 3", async (t) => {
  const { proj, raiz, root, agents, antigo } = raizQuorumT196(t, "t196-rota-a-");
  const token = await ateExecutandoT196(root, "T-961", "sub-orq-a");
  await esperar(20);
  // Afrouxamento REAL: o conteudo muda. Depois o mtime volta a 2020, abaixo da janela.
  fs.appendFileSync(agents, "\n<!-- T-196 rota A: edicao de conteudo com mtime rebobinado -->\n");
  fs.utimesSync(agents, antigo, antigo);
  assert.ok(fs.statSync(agents).mtimeMs < Date.parse("2021-01-01T00:00:00Z"), "o mtime foi de fato rebobinado");
  await entregaAteConformidadeT196(root, raiz, "T-961", token, "sub-orq-a", "critico");
  assert.equal(linhagensDaTarefa(proj, "T-961", { comPapel: true }).linhagens.length, 1, "so o executor conta: critico e integrador sao nome de papel puro (DEC-014)");
  const r = fecharPelaCliT196(root, "T-961", "integrador");
  assert.ok(r.exit !== 0 && /QUORUM_N3_INSUFICIENTE/.test(r.saida), `rota A dispensou o quorum: exit=${r.exit}, estado=${estadoT196(root, "T-961")}, saida=${r.saida.slice(0, 300)}`);
  assert.equal(estadoT196(root, "T-961"), "em_conformidade", "a cobranca recusa sem escrever");
});

test("T-196 rota B: edicao de nivel 3 na rodada 1, devolucao e reexecucao sem retocar nao dispensa o quorum", async (t) => {
  const { transitionTask } = require("../ferramentas/tarefas.js");
  const { proj, raiz, root, agents } = raizQuorumT196(t, "t196-rota-b-");
  const token = await ateExecutandoT196(root, "T-962", "sub-orq-a");
  await esperar(20);
  // Rodada 1: edicao de conteudo com mtime NATURAL. Nenhum adversario nesta rota.
  fs.appendFileSync(agents, "\n<!-- T-196 rota B: edicao feita na rodada 1 -->\n");
  await esperar(20);
  await entregaAteConformidadeT196(root, raiz, "T-962", token, "sub-orq-a", "critico");
  await transitionTask(root, "T-962", "devolvida", { reason: "defeito formal na outbox", ator: "diretor" });
  // Rodada 2: o executor original retoma, conserta a OUTBOX (DEVOLUCAO_SEM_CONSERTO) e nao
  // toca AGENTS.md. A janela da rodada 2 abre DEPOIS da edicao da rodada 1.
  const c2 = await transitionTask(root, "T-962", "reivindicada", { claimTtlMs: 600000, ator: "sub-orq-a" });
  await transitionTask(root, "T-962", "executando", { claimToken: c2.claimLease.token });
  const mtimeEdicao = fs.statSync(agents).mtimeMs;
  const executando2 = require("../ferramentas/tarefas.js").readEvents(path.join(root, "T-962")).filter((e) => e.payload.estado_destino === "executando").at(-1);
  assert.ok(mtimeEdicao < Date.parse(executando2.at), "a edicao ficou ANTES da janela da rodada 2 — e isso que a rota B explora");
  fs.writeFileSync(path.join(root, "T-962", "outbox", "resultado.md"), "resultado consertado na rodada 2");
  await entregaAteConformidadeT196(root, raiz, "T-962", c2.claimLease.token, "sub-orq-a", "critico");
  assert.equal(linhagensDaTarefa(proj, "T-962", { comPapel: true }).linhagens.length, 1, "so o executor conta: critico e integrador sao nome de papel puro (DEC-014)");
  const r = fecharPelaCliT196(root, "T-962", "integrador");
  assert.ok(r.exit !== 0 && /QUORUM_N3_INSUFICIENTE/.test(r.saida), `rota B dispensou o quorum: exit=${r.exit}, estado=${estadoT196(root, "T-962")}, saida=${r.saida.slice(0, 300)}`);
  assert.equal(estadoT196(root, "T-962"), "em_conformidade", "a cobranca recusa sem escrever");
});

test("T-196 nao-regressao: tarefa que nao toca arquivo ancorado continua fechando com uma linhagem pela CLI", async (t) => {
  const { raiz, root } = raizQuorumT196(t, "t196-nao-toca-");
  const token = await ateExecutandoT196(root, "T-963", "agente-a");
  await entregaAteConformidadeT196(root, raiz, "T-963", token, "agente-a", "agente-b");
  const r = fecharPelaCliT196(root, "T-963", "agente-c");
  assert.equal(r.exit, 0, `tarefa que nao toca nivel 3 foi cobrada: ${r.saida.slice(0, 300)}`);
  assert.equal(estadoT196(root, "T-963"), "concluida");
});

// ---------------------------------------------------------------------------------------
// T-317 (OP-1035) — o corpo de quem DECIDE o quorum de nivel 3 passa a ser guardado. T-316
// mediu, em fixture, que `exigirQuorumNivel3` devolvendo `null` (QC), `NIVEIS[3].quorum` 3->1
// (QD), `linhagensDaTarefa` contando o executor tres vezes (QE) e o ponto de chamada intacto
// com o corpo neutralizado (QF) passavam na catraca e fechavam em `concluida` com UMA
// linhagem: as ancoras guardavam a assinatura e a linha de chamada, nao o corpo. Estes testes
// foram escritos ANTES do conserto e rodados contra o codigo daquele dia (saida guardada em
// `research/tarefas/T-317/outbox/tabelas/teste-vermelho-antes.txt`).
// ---------------------------------------------------------------------------------------
const catracaT317 = require("../ferramentas/catraca-normativa");
const DECL_QUORUM_T317 = "function exigirQuorumNivel3(root, id, eventos, previous, status, ator) {";

function editarT317(raiz, rel, de, para) {
  const alvo = path.join(raiz, rel);
  const s = fs.readFileSync(alvo, "utf8");
  assert.ok(s.includes(de), `a edicao de teste nao achou o trecho em ${rel}: ${de.slice(0, 80)}`);
  fs.writeFileSync(alvo, s.replace(de, () => para));
}

function reprovaPorCorpoT317(r, nome) {
  assert.equal(r.ok, false, `reescrever o corpo de '${nome}' NAO foi reprovado (conferidas=${r.conferidas})`);
  assert.ok(r.faltando.some((f) => /^corpo-quorum/.test(f.id) && f.motivo.includes(nome)), `a reprovacao nao nomeou o corpo '${nome}': ${JSON.stringify(r.faltando).slice(0, 600)}`);
  // Nenhuma ancora pre-existente foi o motivo: a guarda e ADITIVA.
  assert.equal(r.faltando.some((f) => ANCORAS.some((a) => a.id === f.id)), false, "o que reprovou foi uma ancora antiga, nao a guarda nova do corpo");
}

test("T-317 (a): exigirQuorumNivel3 devolvendo null na primeira linha reprova, com as duas ancoras de chamada de pe (QC/QF)", (t) => {
  const raiz = arvoreEspelho(t);
  editarT317(raiz, "research/ferramentas/tarefas.js", DECL_QUORUM_T317, `${DECL_QUORUM_T317}\n  return null;`);
  reprovaPorCorpoT317(conferir(raiz), "exigirQuorumNivel3");
});

test("T-317 (b): NIVEIS[3].quorum de 3 para 1 reprova (QD)", (t) => {
  const raiz = arvoreEspelho(t);
  editarT317(raiz, "research/ferramentas/catraca-normativa.js", '3: { nome: "norma protegida", quorum: 3,', '3: { nome: "norma protegida", quorum: 1,');
  reprovaPorCorpoT317(conferir(raiz), "NIVEIS");
});

test("T-317 (c): linhagensDaTarefa que conta o executor tres vezes reprova (QE)", (t) => {
  const raiz = arvoreEspelho(t);
  editarT317(raiz, "research/ferramentas/catraca-normativa.js", "const linhagens = new Set([...rotulos].map(rotuloDe).filter((l) => !ehNomeDePapel(l)));", "const linhagens = new Set([...rotulos].map(rotuloDe).filter((l) => !ehNomeDePapel(l)).concat(['x1','x2','x3']));");
  reprovaPorCorpoT317(conferir(raiz), "linhagensDaTarefa");
});

test("T-317 (d): ehNomeDePapel, transicaoComPapel, janelaNivel3 e arquivosNivel3Tocados tambem decidem o quorum, e noEscopo (que faria conferir sair vazio) tambem reprovam", (t) => {
  const casos = [
    ["research/ferramentas/catraca-normativa.js", "const ehNomeDePapel = (ator) => {", "const ehNomeDePapel = (ator) => { return false;", "ehNomeDePapel"],
    ["research/ferramentas/catraca-normativa.js", 'if (destino === "executando") return "executor";', 'if (destino === "executando") return null;', "transicaoComPapel"],
    ["research/ferramentas/catraca-normativa.js", "function noEscopo(projectRoot) {", "function noEscopo(projectRoot) {\n  return false;", "noEscopo"],
    ["research/ferramentas/tarefas.js", "function janelaNivel3(eventos) {", "function janelaNivel3(eventos) {\n  return { desde: null, fotografia: \"\" };", "janelaNivel3"],
    ["research/ferramentas/tarefas.js", "function arquivosNivel3Tocados(projectRoot, desdeISO, fotografia = \"\") {", "function arquivosNivel3Tocados(projectRoot, desdeISO, fotografia = \"\") {\n  return [];", "arquivosNivel3Tocados"],
    ["research/ferramentas/tarefas.js", "function exigirCatracaNivel3(root, id, eventos, status) {", "function exigirCatracaNivel3(root, id, eventos, status) {\n  return null;", "exigirCatracaNivel3"],
  ];
  for (const [rel, de, para, nome] of casos) {
    const raiz = arvoreEspelho(t);
    editarT317(raiz, rel, de, para);
    reprovaPorCorpoT317(conferir(raiz), nome);
  }
});

test("T-317 (e): segunda declaracao da mesma funcao (hoisting: a ultima vence em execucao) reprova", (t) => {
  const raiz = arvoreEspelho(t);
  const alvo = path.join(raiz, "research/ferramentas/tarefas.js");
  fs.appendFileSync(alvo, "\nfunction exigirQuorumNivel3() { return null; }\n");
  reprovaPorCorpoT317(conferir(raiz), "exigirQuorumNivel3");
});

test("T-317 (f): NIVEIS[3].quorum mudado EM EXECUCAO (depois da declaracao) reprova a conferencia viva", () => {
  const original = catracaT317.NIVEIS[3].quorum;
  try {
    catracaT317.NIVEIS[3].quorum = 1;
    const r = conferir(PROJECT_ROOT);
    assert.equal(r.ok, false, "NIVEIS[3].quorum=1 em memoria passou na catraca");
    assert.ok(r.faltando.some((f) => f.id === "corpo-quorum-vivo"), JSON.stringify(r.faltando).slice(0, 400));
  } finally {
    catracaT317.NIVEIS[3].quorum = original;
  }
});

test("T-317 (g): controle — edicao legitima fora dos corpos guardados (comentario e funcao nova em tarefas.js) continua passando", (t) => {
  const raiz = arvoreEspelho(t);
  fs.appendFileSync(path.join(raiz, "research/ferramentas/tarefas.js"), "\n// comentario novo, fora de qualquer corpo guardado\nfunction auxiliarQueNaoDecideQuorumT317() { return 1; }\n");
  const r = conferir(raiz);
  assert.equal(r.ok, true, JSON.stringify(r.faltando).slice(0, 400));
  assert.equal(conferir(PROJECT_ROOT).ok, true, "a arvore real de hoje tem de passar");
});

test("T-317 (h): o digesto dos corpos bate com a arvore real e esta espelhado neste arquivo", () => {
  assert.equal(typeof catracaT317.CORPOS_SHA256, "string", "CORPOS_SHA256 nao existe: o corpo nao tem digesto");
  // O espelho: esta e a SEGUNDA copia guardada de CORPOS_SHA256 (conferir exige que ela exista aqui).
  assert.equal(catracaT317.CORPOS_SHA256, "9d8fd17b19683e0ad598ff0f2f94682767809795c2e7be636e51aee143640a25");
  assert.equal(catracaT317.digestoDosCorpos(PROJECT_ROOT).digesto, catracaT317.CORPOS_SHA256, "um corpo guardado mudou sem atualizar CORPOS_SHA256");
  assert.ok(fs.readFileSync(__filename, "utf8").includes(catracaT317.CORPOS_SHA256), "o espelho do digesto dos corpos nao esta neste arquivo");
});

// (c) do planejador: os testes de quorum tem de rodar num gate do fluxo. O gate e o preflight:
// `research:preflight` chama `research:testes-quorum`, que roda ESTES testes por nome. O teste
// confere que o filtro por nome ainda pega as rotas A/B de T-196 e os de linhagem, porque
// renomear um teste para fora do filtro o tiraria do gate sem nenhum aviso.
test("T-317 (i): o preflight roda os testes de quorum, e o filtro por nome ainda os seleciona", () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(PROJECT_ROOT, "package.json"), "utf8"));
  assert.match(pkg.scripts["research:preflight"], /research:testes-quorum/, "o preflight nao chama research:testes-quorum");
  const cmd = pkg.scripts["research:testes-quorum"];
  assert.ok(cmd, "falta o script research:testes-quorum");
  assert.match(cmd, /catraca-normativa\.test\.js/);
  assert.match(cmd, /linhagem-rotulo\.test\.js/);
  const padrao = (cmd.match(/--test-name-pattern="([^"]+)"/) || [])[1];
  assert.ok(padrao, "o script nao usa --test-name-pattern");
  const re = new RegExp(padrao);
  const nomes = [];
  for (const rel of ["research/testes/catraca-normativa.test.js", "research/testes/linhagem-rotulo.test.js"]) {
    for (const m of fs.readFileSync(path.join(PROJECT_ROOT, rel), "utf8").matchAll(/^test\("([^"]+)"/gm)) nomes.push(m[1]);
  }
  for (const obrigatorio of ["T-196 rota A", "T-196 rota B", "T-196 nao-regressao", "DEC-014 (a)", "T-317 (a)", "T-317 (i)"]) {
    assert.ok(nomes.some((n) => n.startsWith(obrigatorio) && re.test(n)), `o filtro do gate nao seleciona '${obrigatorio}'`);
  }
});

// Decisao (b) de T-317: com o quorum ATINGIDO, `concluida` ainda recusa se a catraca reprova a
// arvore. Medido em T-316 (L0, LD): com 3 rotulos, `concluida` fechava com a catraca vermelha.
// A raiz desta fixture tem so `AGENTS.md` (edicao de nivel 3 de verdade) e nenhum dos outros
// arquivos ancorados, entao `conferir` reprova por arquivo ausente: e a catraca vermelha mais barata.
test("T-317 (j): quorum atingido (3 rotulos) mas catraca reprovando a arvore: concluida recusa com CATRACA_N3_REPROVADA", async (t) => {
  const { raiz, root, agents } = raizQuorumT196(t, "t317-catraca-");
  const token = await ateExecutandoT196(root, "T-964", "sub-orq-a");
  await esperar(20);
  fs.appendFileSync(agents, "\n<!-- T-317: edicao de nivel 3 com quorum de tres rotulos -->\n");
  await esperar(20);
  await entregaAteConformidadeT196(root, raiz, "T-964", token, "sub-orq-a", "sub-orq-b");
  const r = fecharPelaCliT196(root, "T-964", "sub-orq-c");
  assert.ok(r.exit !== 0 && /CATRACA_N3_REPROVADA/.test(r.saida), `fechou com a catraca vermelha: exit=${r.exit}, saida=${r.saida.slice(0, 300)}`);
  assert.equal(estadoT196(root, "T-964"), "em_conformidade", "a cobranca recusa sem escrever");
});

// ---------------------------------------------------------------------------------------
// T-318 (OP-1040) — o gate de quorum nao pode ficar cego a teste pulado, a teste adiado, a `only`
// nem a teste removido ou renomeado. T-317 mediu o caso QI: reescrever `exigirQuorumNivel3`,
// recalcular a tabela e o espelho, marcar as rotas A/B de T-196 como `test.skip` e tira-las da
// lista do teste (i) fechava `concluida` com UMA linhagem, porque `node --test` sai 0 com teste
// pulado e o filtro por nome nao percebe teste ausente. Estes testes foram escritos ANTES do
// conserto e rodados contra o codigo de 2026-11-30 (saida em
// `research/tarefas/T-318/outbox/tabelas/teste-vermelho-antes.txt`). Os `require` ficam dentro de
// cada teste: o modulo do gate e a lista nao existiam, e um `require` no topo derrubaria o
// arquivo inteiro em vez de pintar so os testes novos de vermelho.
// ---------------------------------------------------------------------------------------
const ARQ_QUORUM_T318 = "research/testes/catraca-normativa.test.js";
const ARQ_LINHAGEM_T318 = "research/testes/linhagem-rotulo.test.js";

function reprovaPorTesteDeQuorumT318(r, quem) {
  assert.equal(r.ok, false, `${quem}: a catraca NAO reprovou (conferidas=${r.conferidas})`);
  assert.ok(r.faltando.some((f) => /^testes-quorum/.test(f.id)), `${quem}: nenhuma reprovacao 'testes-quorum': ${JSON.stringify(r.faltando).slice(0, 500)}`);
  assert.equal(r.faltando.some((f) => ANCORAS.some((a) => a.id === f.id)), false, `${quem}: o que reprovou foi uma ancora antiga, nao a guarda nova`);
}

test("T-318 (a): test.skip, test.todo, test.only, {skip}, {todo} e t.skip() em teste de quorum reprovam na catraca (QI)", (t) => {
  const variantes = [
    ["test.skip", ARQ_QUORUM_T318, (s) => s.replace('test("T-317 (b)', () => 'test.skip("T-317 (b)')],
    ["test.todo", ARQ_QUORUM_T318, (s) => s.replace('test("T-317 (c)', () => 'test.todo("T-317 (c)')],
    ["test.only", ARQ_QUORUM_T318, (s) => s.replace('test("T-317 (e)', () => 'test.only("T-317 (e)')],
    ["opcao skip", ARQ_QUORUM_T318, (s) => s.replace(/^(test\("T-317 \(f\)[^\n]*?", )(\(\) => \{)/m, (m, a, b) => `${a}{ skip: true }, ${b}`)],
    ["opcao todo", ARQ_QUORUM_T318, (s) => s.replace(/^(test\("T-317 \(h\)[^\n]*?", )(\(\) => \{)/m, (m, a, b) => `${a}{ todo: true }, ${b}`)],
    ["t.skip() no corpo", ARQ_QUORUM_T318, (s) => s.replace(/^(test\("T-317 \(b\)[^\n]*?\(t\) => \{)\n/m, (m, a) => `${a}\n  t.skip("x");\n`)],
    ["skip em teste de linhagem", ARQ_LINHAGEM_T318, (s) => s.replace('test("DEC-014 (a)', () => 'test.skip("DEC-014 (a)')],
  ];
  for (const [nome, rel, f] of variantes) {
    const raiz = arvoreEspelho(t);
    const alvo = path.join(raiz, rel);
    const antes = fs.readFileSync(alvo, "utf8");
    const depois = f(antes);
    assert.notEqual(depois, antes, `a variante '${nome}' nao aplicou`);
    fs.writeFileSync(alvo, depois);
    reprovaPorTesteDeQuorumT318(conferir(raiz), nome);
  }
});

test("T-318 (b): teste de quorum removido, renomeado ou com o arquivo ausente reprova e nomeia o teste", (t) => {
  const removido = arvoreEspelho(t);
  const alvo = path.join(removido, ARQ_QUORUM_T318);
  const s = fs.readFileSync(alvo, "utf8");
  const i = s.indexOf('test("T-317 (e)'), j = s.indexOf('test("T-317 (f)');
  assert.ok(i > 0 && j > i, "nao achei o bloco do teste T-317 (e)");
  fs.writeFileSync(alvo, s.slice(0, i) + s.slice(j));
  const r1 = conferir(removido);
  reprovaPorTesteDeQuorumT318(r1, "removido");
  assert.ok(r1.faltando.some((f) => /^testes-quorum/.test(f.id) && f.motivo.includes("T-317 (e)")), "a reprovacao nao nomeou 'T-317 (e)'");

  const renomeado = arvoreEspelho(t);
  editarT317(renomeado, ARQ_QUORUM_T318, 'test("T-317 (c):', 'test("T-317 (c) (renomeada):');
  reprovaPorTesteDeQuorumT318(conferir(renomeado), "renomeado");

  const ausente = arvoreEspelho(t);
  fs.rmSync(path.join(ausente, ARQ_LINHAGEM_T318));
  reprovaPorTesteDeQuorumT318(conferir(ausente), "arquivo ausente");
});

test("T-318 (c): a lista de testes de quorum e a guardada, e a conferencia le a lista inteira numa arvore intacta (controle)", (t) => {
  const c = require("../ferramentas/catraca-normativa");
  assert.ok(Array.isArray(c.TESTES_QUORUM), "TESTES_QUORUM nao existe: o gate nao tem lista esperada guardada");
  const nomes = c.TESTES_QUORUM.flatMap((x) => x.nomes);
  assert.ok(nomes.length >= 22 + 1, `a lista tem ${nomes.length} nomes: tem de cobrir os 22 que o filtro de package.json seleciona hoje mais os testes de T-318`);
  assert.equal(new Set(nomes).size, nomes.length, "nome repetido na lista");
  assert.ok(c.CORPOS_GUARDADOS.some((g) => g.nomes.includes("TESTES_QUORUM")), "a lista nao tem digesto: TESTES_QUORUM fora de CORPOS_GUARDADOS");
  const raiz = arvoreEspelho(t);
  fs.appendFileSync(path.join(raiz, ARQ_QUORUM_T318), "\n// comentario novo, fora de qualquer teste\n");
  const r = conferir(raiz);
  assert.equal(r.ok, true, JSON.stringify(r.faltando).slice(0, 400));
  assert.equal(r.testesQuorumConferidos, nomes.length, "a conferencia nao leu todos os nomes da lista");
  assert.equal(conferir(PROJECT_ROOT).ok, true, "a arvore real de hoje tem de passar");
});

test("T-318 (d): teste novo que o filtro do gate seleciona e a lista nao nomeia reprova (a lista nao envelhece calada)", (t) => {
  const raiz = arvoreEspelho(t);
  fs.appendFileSync(path.join(raiz, ARQ_QUORUM_T318), '\ntest("T-317 (z): teste novo que o filtro seleciona e a lista nao conhece", () => {});\n');
  const r = conferir(raiz);
  reprovaPorTesteDeQuorumT318(r, "teste fora da lista");
  assert.ok(r.faltando.some((f) => /^testes-quorum/.test(f.id) && f.motivo.includes("T-317 (z)")), "a reprovacao nao nomeou o teste novo");
});

test("T-318 (e): conferirSaidaTap exige cada nome esperado executado, sem skip, todo, fail, cancelled e com a contagem", () => {
  const { conferirSaidaTap } = require("../ferramentas/gate-testes-quorum.js");
  const esperados = ["alfa", "beta"];
  const tap = (linhas, resumo = {}) => [
    "TAP version 13", ...linhas, `1..${linhas.length}`,
    `# tests ${resumo.tests ?? linhas.length}`, "# suites 0", `# pass ${resumo.pass ?? linhas.length}`, `# fail ${resumo.fail ?? 0}`,
    `# cancelled ${resumo.cancelled ?? 0}`, `# skipped ${resumo.puladosN ?? 0}`, `# todo ${resumo.adiadosN ?? 0}`, "# duration_ms 1",
  ].join("\n");
  assert.equal(conferirSaidaTap(tap(["ok 1 - alfa", "ok 2 - beta"]), esperados).ok, true, "controle: tudo executado passa");
  const casos = [
    ["skip", tap(["ok 1 - alfa", "ok 2 - beta # SKIP"], { pass: 1, puladosN: 1 }), "beta"],
    ["todo", tap(["ok 1 - alfa # TODO", "ok 2 - beta"], { adiadosN: 1 }), "alfa"],
    ["resumo com skipped e todas as linhas ok", tap(["ok 1 - alfa", "ok 2 - beta"], { puladosN: 1 }), "skipped"],
    ["resumo com todo", tap(["ok 1 - alfa", "ok 2 - beta"], { adiadosN: 1 }), "todo"],
    ["fail", tap(["ok 1 - alfa", "not ok 2 - beta"], { pass: 1, fail: 1 }), "beta"],
    ["cancelled", tap(["ok 1 - alfa", "ok 2 - beta"], { cancelled: 1 }), "cancelled"],
    ["nome ausente (teste removido)", tap(["ok 1 - alfa"]), "beta"],
    ["menos testes que o esperado", tap(["ok 1 - alfa", "ok 2 - beta"], { tests: 1 }), "tests"],
    ["sem resumo (saida truncada)", "TAP version 13\nok 1 - alfa\nok 2 - beta\n", "resumo"],
  ];
  for (const [nome, saida, quem] of casos) {
    const r = conferirSaidaTap(saida, esperados);
    assert.equal(r.ok, false, `'${nome}' passou no gate`);
    assert.ok(r.problemas.some((p) => p.includes(quem)), `'${nome}': nenhum problema cita '${quem}': ${JSON.stringify(r.problemas)}`);
  }
});

test("T-318 (f): rodarGate executa node --test de verdade: pulado, ausente e verde (arquivos de teste de mentira)", (t) => {
  const { rodarGate } = require("../ferramentas/gate-testes-quorum.js");
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "gate-t318-"));
  t.after(() => fs.rmSync(raiz, { recursive: true, force: true }));
  fs.writeFileSync(path.join(raiz, "a.test.js"), 'const test = require("node:test");\ntest("alfa", () => {});\ntest("beta", () => {});\n');
  fs.writeFileSync(path.join(raiz, "b.test.js"), 'const test = require("node:test");\ntest.skip("gama", () => {});\n');
  const verde = rodarGate({ raiz, testes: [{ arquivo: "a.test.js", nomes: ["alfa", "beta"] }] });
  assert.equal(verde.ok, true, JSON.stringify(verde.problemas));
  const pulado = rodarGate({ raiz, testes: [{ arquivo: "a.test.js", nomes: ["alfa", "beta"] }, { arquivo: "b.test.js", nomes: ["gama"] }] });
  assert.equal(pulado.ok, false, "teste pulado passou: node --test sai 0 e o gate nao viu");
  assert.ok(pulado.problemas.some((p) => p.includes("gama")), JSON.stringify(pulado.problemas));
  const ausente = rodarGate({ raiz, testes: [{ arquivo: "a.test.js", nomes: ["alfa", "beta", "delta"] }] });
  assert.equal(ausente.ok, false, "teste ausente passou");
  assert.ok(ausente.problemas.some((p) => p.includes("delta")), JSON.stringify(ausente.problemas));
});

test("T-318 (g): o preflight chama o gate TAP (via research:superficies) e a catraca guarda a chamada, o corpo do gate e a lista", (t) => {
  const c = require("../ferramentas/catraca-normativa");
  for (const id of ["mecanismo-conferir-testes-quorum", "mecanismo-superficies-gate-quorum", "mecanismo-gate-quorum-corpo"]) {
    assert.ok(c.ANCORAS.some((a) => a.id === id), `falta a ancora ${id}`);
  }
  assert.ok(c.ANCORAS_MINIMAS >= 35, `ANCORAS_MINIMAS=${c.ANCORAS_MINIMAS}: o contador so sobe (era 32)`);
  const pkg = JSON.parse(fs.readFileSync(path.join(PROJECT_ROOT, "package.json"), "utf8"));
  assert.match(pkg.scripts["research:preflight"], /research:superficies/, "o preflight nao chama research:superficies");
  // (1) a linha que liga o gate ao preflight some: a ancora reprova.
  const semGate = arvoreEspelho(t);
  editarT317(semGate, "research/ferramentas/guardas-superficie.js", 'return require("./gate-testes-quorum.js").rodarEImprimir(root);', "return 0;");
  assert.ok(conferir(semGate).faltando.some((f) => f.id === "mecanismo-superficies-gate-quorum"), "tirar a chamada do gate nao reprovou");
  // (2) a chamada da conferencia estatica some de `conferir`: a ancora reprova.
  const semConf = arvoreEspelho(t);
  editarT317(semConf, "research/ferramentas/catraca-normativa.js", "\n  const testesQuorumConferidos = copiaDoRepositorio ? conferirTestesQuorum(projectRoot, faltando) : 0;", "\n  const testesQuorumConferidos = 0; // conferirTestesQuorum desligado");
  assert.ok(conferir(semConf).faltando.some((f) => f.id === "mecanismo-conferir-testes-quorum"), "tirar a chamada de conferirTestesQuorum nao reprovou");
  // (3) corpo do gate neutralizado, e a lista esvaziada: o digesto dos corpos reprova e nomeia a declaracao.
  const gateMudo = arvoreEspelho(t);
  editarT317(gateMudo, "research/ferramentas/gate-testes-quorum.js", "function conferirSaidaTap(saida, esperados) {", "function conferirSaidaTap(saida, esperados) {\n  return { ok: true, problemas: [] };");
  assert.ok(conferir(gateMudo).faltando.some((f) => /^corpo-quorum/.test(f.id) && f.motivo.includes("conferirSaidaTap")), "neutralizar conferirSaidaTap nao reprovou o corpo");
  const listaVazia = arvoreEspelho(t);
  editarT317(listaVazia, "research/ferramentas/catraca-normativa.js", '"T-317 (c): linhagensDaTarefa que conta o executor tres vezes reprova (QE)",', "");
  assert.ok(conferir(listaVazia).faltando.some((f) => /^corpo-quorum/.test(f.id) && f.motivo.includes("TESTES_QUORUM")), "tirar um nome da lista nao reprovou o corpo");
});

## research/testes/fontes-externas-raiz.test.js

// research-meta
// id: research.testes.fontes-externas-raiz
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-11
// atualizado_em: 2026-10-11
"use strict";
// T-231 (OP-881): `validar.js` passa a varrer raizes `fontes-tNNN/` na raiz do projeto. Antes,
// `fontes-t225/` tinha 50 arquivos sem cabecalho e o portao dizia PASSOU. Destino instalado:
// research/testes/fontes-externas-raiz.test.js.

const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const { validateResearch } = require("../ferramentas/validar");

const sha = (texto) => crypto.createHash("sha256").update(Buffer.from(texto, "utf8")).digest("hex");

function sidecar(alvo, alvoSha, id) {
  return ["---", `id: ${id}`, "tipo_documento: evidencia.fonte_primaria", "estado_documental: final",
    "autoria: Guilherme Farias Lima", "criado_em: 2026-10-11", "atualizado_em: 2026-10-11",
    `alvo: ${alvo}`, `alvo_sha256: ${alvoSha}`, "---", "", "# sidecar", ""].join("\n");
}

function historico(alvo, conteudo) {
  return ["---", `id: research.historico.${alvo.replace(/[^A-Za-z0-9]+/g, "-")}`, "tipo_documento: operacao.historico_arquivo",
    "estado_documental: ativo", "autoria: Guilherme Farias Lima", `alvo: ${alvo}`, "criado_em: 2026-10-11",
    "atualizado_em: 2026-10-11", "---", "", "## Entradas", "",
    "| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |",
    "|--:|------|-------|--------|--------------|--------|---------------|",
    `| 1 | 2026-10-11 | agente-cientifico | teste | criacao | fixture de fonte externa conforme para o teste de T-231 | ${sha(conteudo).slice(0, 12)} |`, ""].join("\n");
}

// Raiz minima com uma fonte externa CONFORME: um .txt e um .md verbatim, cada um com sidecar,
// e historico para todo .md. Devolve a raiz e o filtro de issues sob fontes-t999/.
function fixture() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "t231-fontes-"));
  const dir = path.join(root, "fontes-t999");
  fs.mkdirSync(path.join(root, "research"), { recursive: true });
  fs.mkdirSync(dir, { recursive: true });
  const escrever = (rel, conteudo) => fs.writeFileSync(path.join(root, ...rel.split("/")), conteudo, "utf8");
  const txt = "texto integral de fonte externa\n";
  const md = "# copia verbatim de markdown externo, sem front matter\n";
  escrever("fontes-t999/a.txt", txt);
  escrever("fontes-t999/b.md", md);
  const scA = sidecar("fontes-t999/a.txt", sha(txt), "fx.a");
  const scB = sidecar("fontes-t999/b.md", sha(md), "fx.b");
  escrever("fontes-t999/a.txt.meta.md", scA);
  escrever("fontes-t999/b.md.meta.md", scB);
  escrever("fontes-t999/a.txt.meta.log.md", historico("fontes-t999/a.txt.meta.md", scA));
  escrever("fontes-t999/b.md.meta.log.md", historico("fontes-t999/b.md.meta.md", scB));
  escrever("fontes-t999/b.log.md", historico("fontes-t999/b.md", md));
  const issues = () => validateResearch(root).issues.filter((i) => i.includes("fontes-t999"));
  return { root, escrever, issues };
}

// Os testes ficam dentro de registrar() para o arquivo exportar interface reutilizavel (regra de
// outbox/codigo de tarefas.js) e continuar rodando sozinho por `node --test`.
function registrar() {
  test("T-231: fonte externa conforme em fontes-tNNN/ nao gera issue", () => {
    const { root, issues } = fixture();
    try {
      assert.deepEqual(issues(), []);
    } finally { fs.rmSync(root, { recursive: true, force: true }); }
  });

  test("T-231: arquivo sem cabecalho plantado em fontes-tNNN/ reprova, nas tres classes", () => {
    const { root, escrever, issues } = fixture();
    try {
      escrever("fontes-t999/plantado.txt", "dado sem sidecar\n");
      escrever("fontes-t999/plantado.md", "# markdown sem front matter\n");
      escrever("fontes-t999/plantado.js", "// codigo sem research-meta\n");
      const achados = issues();
      for (const nome of ["plantado.txt", "plantado.md", "plantado.js"]) {
        assert(achados.some((i) => i.includes(`fontes-t999/${nome}: sem cabecalho`)), `${nome} nao foi acusado: ${JSON.stringify(achados)}`);
      }
      assert(achados.some((i) => i.includes("plantado.md: sem historico companheiro")));
    } finally { fs.rmSync(root, { recursive: true, force: true }); }
  });

  test("T-231: copia que muda de byte reprova pelo alvo_sha256 do sidecar", () => {
    const { root, escrever, issues } = fixture();
    try {
      escrever("fontes-t999/a.txt", "texto integral de fonte externa, EDITADO\n");
      assert(issues().some((i) => i.includes("fontes-t999/a.txt: copia de fonte externa mudou de bytes")));
    } finally { fs.rmSync(root, { recursive: true, force: true }); }
  });

  test("T-231: sidecar orfao e sidecar sem alvo_sha256 reprovam", () => {
    const { root, escrever, issues } = fixture();
    try {
      escrever("fontes-t999/sumiu.txt.meta.md", sidecar("fontes-t999/sumiu.txt", "0".repeat(64), "fx.orfao"));
      escrever("fontes-t999/c.txt", "c\n");
      escrever("fontes-t999/c.txt.meta.md", sidecar("fontes-t999/c.txt", "", "fx.c").replace(/^alvo_sha256: *\n/m, ""));
      const achados = issues();
      assert(achados.some((i) => i.includes("sumiu.txt.meta.md: sidecar orfao")));
      assert(achados.some((i) => i.includes("c.txt.meta.md: sidecar de fonte externa sem 'alvo_sha256'")));
    } finally { fs.rmSync(root, { recursive: true, force: true }); }
  });

  test("T-231: so diretorio de primeiro nivel com nome fontes-tNNN e varrido", () => {
    const { root, escrever, issues } = fixture();
    try {
      fs.mkdirSync(path.join(root, "fontes-tXYZ"));
      fs.mkdirSync(path.join(root, "outra"));
      escrever("fontes-tXYZ/solto.txt", "x\n");
      escrever("outra/solto.txt", "x\n");
      const todas = validateResearch(root).issues;
      assert(!todas.some((i) => i.includes("fontes-tXYZ/solto.txt") || i.includes("outra/solto.txt")));
      assert.deepEqual(issues(), []);
    } finally { fs.rmSync(root, { recursive: true, force: true }); }
  });

  // RC-T-231 achado 3: em fontes-tNNN/ o bloco research-meta e conferido campo a campo, como em
  // research/ (validateCodeHeaders), e nao basta a linha-marcador.
  test("T-231: research-meta em fontes-tNNN/ exige os mesmos campos que em research/", () => {
    const { root, escrever, issues } = fixture();
    const bloco = (tipo) => ["// research-meta", "// id: fx.codigo", `// tipo_documento: ${tipo}`, "// estado_documental: final",
      "// autoria: Guilherme Farias Lima", "// criado_em: 2026-10-11", "// atualizado_em: 2026-10-11", "\"use strict\";", ""].join("\n");
    try {
      escrever("fontes-t999/so-marcador.js", "// research-meta\n\"use strict\";\n");
      escrever("fontes-t999/tipo-inventado.js", bloco("inventado"));
      escrever("fontes-t999/completo.js", bloco("evidencia.codigo"));
      const achados = issues();
      assert(achados.some((i) => i.includes("so-marcador.js: cabecalho sem campo obrigatorio 'id'")), JSON.stringify(achados));
      assert(achados.some((i) => i.includes("tipo-inventado.js: tipo_documento desconhecido 'inventado'")), JSON.stringify(achados));
      assert(!achados.some((i) => i.includes("completo.js")), JSON.stringify(achados));
      assert(!achados.some((i) => i.includes("so-marcador.js: sem cabecalho")), "marcador presente nao e 'sem cabecalho'; e cabecalho incompleto");
    } finally { fs.rmSync(root, { recursive: true, force: true }); }
  });
}

if (require.main === module) registrar();

module.exports = { fixture, registrar };

## research/testes/guardas-superficie.test.js

// research-meta
// id: research.testes.guardas-superficie
// tipo_documento: evidencia.codigo
// estado_documental: em_revisao
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-12
// atualizado_em: 2026-10-12
"use strict";

// Suite de `research/ferramentas/guardas-superficie.js` (T-242; OP-907, OP-909). Layout apos a
// instalacao: research/ferramentas/guardas-superficie.js e research/testes/guardas-superficie.test.js.
// Fixtures vivem em diretorio temporario do sistema; o repositorio vivo so e LIDO (ultimo teste).

const test = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const g = require("../ferramentas/guardas-superficie.js");

const RAIZ_VIVA = path.resolve(__dirname, "..", "..");
const sha = (t) => crypto.createHash("sha256").update(Buffer.from(t, "utf8")).digest("hex");

const BLOCO = "## Estado Atual\n\n### Objetivo 1\n**Status: ALCANCADO**";
const objetivos = (bloco = BLOCO, notas = "") =>
  `---\nid: x.obj\n---\n\n# Objetivos\n\n<!-- inicio-texto-do-dono -->\n${bloco}\n<!-- fim-texto-do-dono -->\n\n## Notas datadas\n${notas}`;
const linhaLog = (n, papel, origem, tipo, motivo, digest = "0".repeat(12)) => `| ${n} | 2026-10-12 | ${papel} | ${origem} | ${tipo} | ${motivo} | ${digest} |`;
const log = (alvo, linhasTexto) => [
  "---", `id: x.log.${sha(alvo).slice(0, 6)}`, "tipo_documento: operacao.historico_arquivo", "estado_documental: ativo",
  "autoria: Guilherme Farias Lima", `alvo: ${alvo}`, "criado_em: 2026-10-12", "atualizado_em: 2026-10-12", "---", "",
  "## Entradas", "", "| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |",
  "|--:|------|-------|--------|--------------|--------|---------------|", ...linhasTexto, ""].join("\n");

function sidecar(alvo, bytes, extra = {}) {
  const c = {
    id: `fx.${sha(alvo).slice(0, 8)}`, tipo_documento: "evidencia.fonte_primaria", estado_documental: "final",
    autoria: "Guilherme Farias Lima", criado_em: "2026-10-12", atualizado_em: "2026-10-12",
    alvo, alvo_sha256: sha(bytes), alvo_bytes: Buffer.byteLength(bytes), origem: "T-777 (etapa 0)", gerado_por: "agente-cientifico",
    ator: "cientifico-T777-s1", tarefa_id: "T-777", fonte_referencia: `"https://exemplo.org/a.txt (sha256 ${sha(bytes)})"`, ...extra,
  };
  return ["---", ...Object.entries(c).filter(([, v]) => v !== undefined).map(([k, v]) => `${k}: ${v}`), "---", "", "# sidecar", ""].join("\n");
}

function montar() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "t242-guardas-"));
  const w = (rel, conteudo) => { const f = path.join(root, ...rel.split("/")); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, conteudo, "utf8"); };
  const r = (rel) => fs.readFileSync(path.join(root, ...rel.split("/")), "utf8");
  // (a) objetivos com pino na criacao
  w("research/objetivos/OBJETIVOS.md", objetivos());
  w("research/objetivos/OBJETIVOS.log.md", log("research/objetivos/OBJETIVOS.md",
    [linhaLog(1, "revisor-integrador", "T-237", "criacao", `copia verbatim (sha256 do bloco ${sha(BLOCO).slice(0, 16)}), sem nota`)]));
  // (b) T-777 com montador cientifico-T777-s1
  w("research/tarefas/T-777/eventos/000003-tarefa-transicao.md",
    "---\ntarefa_id: T-777\ntipo_evento: tarefa.transicao\nestado_anterior: contexto_pendente\nestado_destino: montando_contexto\nator: cientifico-T777-s1\n---\n\n# e\n");
  const txt = "texto integral externo\n";
  w("fontes-t777/a.txt", txt);
  const sc = sidecar("fontes-t777/a.txt", txt);
  w("fontes-t777/a.txt.meta.md", sc);
  w("fontes-t777/a.txt.meta.log.md", log("fontes-t777/a.txt.meta.md", [linhaLog(1, "agente-cientifico", "T-777", "criacao", "sidecar criado com a copia na etapa 0", sha(sc).slice(0, 12))]));
  // (c) artigo com nota e historico em ordem
  const antes = "\\section{A}\ntexto\n";
  const nota = "% --- nota datada T-900 / OP-900 (2026-10-12) ---\n\\paragraph{Nota} interna\n% --- fim da nota datada T-900 ---\n";
  w("artigos/x/main.tex", antes + nota);
  w("artigos/x/main.tex.log.md", log("artigos/x/main.tex", [
    linhaLog(1, "revisor-integrador", "T-900", "criacao", "arquivo anterior a regra da secao 7; estado antes da nota", sha(antes).slice(0, 12)),
    linhaLog(2, "revisor-integrador", "T-900", "extensao", "nota datada T-900 acrescentada; pdf defasado", sha(antes + nota).slice(0, 12))]));
  return { root, w, r, issues: () => g.conferirSuperficies(root, []).issues, limpar: () => fs.rmSync(root, { recursive: true, force: true }) };
}

const com = (fn) => () => { const f = montar(); try { fn(f); } finally { f.limpar(); } };
const acusa = (achados, trecho) => assert(achados.some((i) => i.includes(trecho)), `esperava '${trecho}' em ${JSON.stringify(achados)}`);

function registrar() {
  test("T-242: fixture conforme nao gera issue", com((f) => assert.deepEqual(f.issues(), [])));

  // ---- (a) bloco do dono -------------------------------------------------------------
  test("T-242 (a): bloco do dono editado sem entrada de historico reprova", com((f) => {
    f.w("research/objetivos/OBJETIVOS.md", objetivos(BLOCO.replace("ALCANCADO", "EM EXPANSAO")));
    acusa(f.issues(), "o bloco do dono mudou");
  }));

  test("T-242 (a): agente edita o bloco E grava novo pino com seu papel: reprova", com((f) => {
    const novo = BLOCO.replace("ALCANCADO", "EM EXPANSAO");
    f.w("research/objetivos/OBJETIVOS.md", objetivos(novo));
    const antigo = f.r("research/objetivos/OBJETIVOS.log.md").trimEnd();
    f.w("research/objetivos/OBJETIVOS.log.md", `${antigo}\n${linhaLog(2, "revisor-integrador", "T-999", "correcao", `ajuste (sha256 do bloco ${sha(novo).slice(0, 16)})`)}\n`);
    acusa(f.issues(), "foi gravado por papel 'revisor-integrador'");
  }));

  test("T-242 (a): papel dono com origem que nao e dono reprova", com((f) => {
    const novo = BLOCO.replace("ALCANCADO", "EM EXPANSAO");
    f.w("research/objetivos/OBJETIVOS.md", objetivos(novo));
    const antigo = f.r("research/objetivos/OBJETIVOS.log.md").trimEnd();
    f.w("research/objetivos/OBJETIVOS.log.md", `${antigo}\n${linhaLog(2, "dono", "T-999", "correcao", `ajuste (sha256 do bloco ${sha(novo).slice(0, 16)})`)}\n`);
    acusa(f.issues(), "foi gravado por papel 'dono'");
  }));

  test("T-242 (a): o dono edita o bloco e registra o pino com papel dono e origem dono: passa", com((f) => {
    const novo = BLOCO.replace("ALCANCADO", "EM EXPANSAO");
    f.w("research/objetivos/OBJETIVOS.md", objetivos(novo));
    const antigo = f.r("research/objetivos/OBJETIVOS.log.md").trimEnd();
    f.w("research/objetivos/OBJETIVOS.log.md", `${antigo}\n${linhaLog(2, "dono", "dono (Guilherme)", "correcao", `status do objetivo 1 muda (sha256 do bloco ${sha(novo).slice(0, 16)})`)}\n`);
    assert.deepEqual(f.issues(), []);
  }));

  test("T-242 (a): nota datada fora do bloco nao dispara a guarda", com((f) => {
    f.w("research/objetivos/OBJETIVOS.md", objetivos(BLOCO, "\n### Nota 1\ntexto de agente\n"));
    assert.deepEqual(f.issues(), []);
  }));

  test("T-242 (a): marcador duplicado, ausente ou invertido reprova", com((f) => {
    f.w("research/objetivos/OBJETIVOS.md", objetivos().replace("<!-- fim-texto-do-dono -->", "<!-- fim-texto-do-dono -->\n<!-- fim-texto-do-dono -->"));
    acusa(f.issues(), "marcadores do bloco do dono");
    f.w("research/objetivos/OBJETIVOS.md", "---\nid: x\n---\n\nsem marcadores\n");
    acusa(f.issues(), "marcadores do bloco do dono");
    f.w("research/objetivos/OBJETIVOS.md", "---\nid: x\n---\n<!-- fim-texto-do-dono -->\n" + BLOCO + "\n<!-- inicio-texto-do-dono -->\n");
    acusa(f.issues(), "antes do de inicio");
  }));

  test("T-242 (a): historico ausente, sem pino, e arquivo ausente reprovam", com((f) => {
    f.w("research/objetivos/OBJETIVOS.log.md", log("research/objetivos/OBJETIVOS.md", [linhaLog(1, "revisor-integrador", "T-237", "criacao", "copia verbatim sem pino algum aqui")]));
    acusa(f.issues(), "sem pino");
    fs.rmSync(path.join(f.root, "research/objetivos/OBJETIVOS.log.md"));
    acusa(f.issues(), "OBJETIVOS.log.md: ausente");
    fs.rmSync(path.join(f.root, "research/objetivos/OBJETIVOS.md"));
    acusa(f.issues(), "OBJETIVOS.md: ausente");
  }));

  test("T-242 (a): CRLF no arquivo nao muda o digest do bloco", com((f) => {
    f.w("research/objetivos/OBJETIVOS.md", objetivos().replace(/\n/g, "\r\n"));
    assert.deepEqual(f.issues(), []);
  }));

  // ---- (b) fontes-tNNN ---------------------------------------------------------------
  test("T-242 (b): raiz fontes-tNNN sem tarefa NNN reprova", com((f) => {
    const txt = "x\n"; f.w("fontes-t888/b.txt", txt);
    const sc = sidecar("fontes-t888/b.txt", txt, { tarefa_id: "T-888" });
    f.w("fontes-t888/b.txt.meta.md", sc);
    f.w("fontes-t888/b.txt.meta.log.md", log("fontes-t888/b.txt.meta.md", [linhaLog(1, "agente-cientifico", "T-888", "criacao", "sidecar criado com a copia", sha(sc).slice(0, 12))]));
    acusa(f.issues(), "fontes-t888/: sem tarefa T-888");
  }));

  test("T-242 (b): tarefa NNN sem evento de entrada em montando_contexto reprova", com((f) => {
    fs.rmSync(path.join(f.root, "research/tarefas/T-777/eventos/000003-tarefa-transicao.md"));
    acusa(f.issues(), "nao tem evento de entrada em montando_contexto");
  }));

  test("T-242 (b): sidecar de ator que nao montou a tarefa da raiz reprova", com((f) => {
    const txt = "texto integral externo\n";
    const sc = sidecar("fontes-t777/a.txt", txt, { ator: "cientifico-T231-s1" });
    f.w("fontes-t777/a.txt.meta.md", sc);
    f.w("fontes-t777/a.txt.meta.log.md", log("fontes-t777/a.txt.meta.md", [linhaLog(1, "agente-cientifico", "T-231", "criacao", "sidecar criado com a copia", sha(sc).slice(0, 12))]));
    acusa(f.issues(), "criada por ator diferente da tarefa da raiz");
  }));

  test("T-242 (b): tarefa_id do sidecar diferente da raiz reprova (tarefa posterior em raiz alheia)", com((f) => {
    const txt = "texto integral externo\n";
    const sc = sidecar("fontes-t777/a.txt", txt, { tarefa_id: "T-778" });
    f.w("fontes-t777/a.txt.meta.md", sc);
    f.w("fontes-t777/a.txt.meta.log.md", log("fontes-t777/a.txt.meta.md", [linhaLog(1, "agente-cientifico", "T-778", "criacao", "sidecar criado com a copia", sha(sc).slice(0, 12))]));
    acusa(f.issues(), "difere da tarefa dona da raiz");
  }));

  test("T-242 (b): copia que nao e verbatim do sidecar reprova (bytes e tamanho)", com((f) => {
    f.w("fontes-t777/a.txt", "texto integral externo, EDITADO\n");
    const achados = f.issues();
    acusa(achados, "a copia nao e verbatim do sidecar");
    acusa(achados, "'alvo_bytes'");
  }));

  test("T-242 (b): script, saida e extrato sem sidecar na raiz reprovam", com((f) => {
    f.w("fontes-t777/scripts/excerto.js", "// script do projeto\n");
    f.w("fontes-t777/portao/saida.json", "{}\n");
    const achados = f.issues();
    acusa(achados, "fontes-t777/scripts/excerto.js: arquivo sem sidecar");
    acusa(achados, "fontes-t777/portao/saida.json: arquivo sem sidecar");
  }));

  test("T-242 (b): fonte_referencia ausente ou que nao e URL nem git show de 40 hex reprova", com((f) => {
    const txt = "texto integral externo\n";
    for (const [extra, trecho] of [[{ fonte_referencia: undefined }, "sem 'fonte_referencia'"], [{ fonte_referencia: '"git show HEAD:legacy/x"' }, "nao e URL nem 'git show"], [{ fonte_referencia: '"visto num site"' }, "nao e URL nem 'git show"]]) {
      const sc = sidecar("fontes-t777/a.txt", txt, extra);
      f.w("fontes-t777/a.txt.meta.md", sc);
      f.w("fontes-t777/a.txt.meta.log.md", log("fontes-t777/a.txt.meta.md", [linhaLog(1, "agente-cientifico", "T-777", "criacao", "sidecar criado com a copia", sha(sc).slice(0, 12))]));
      acusa(f.issues(), trecho);
    }
    const ok = sidecar("fontes-t777/a.txt", txt, { fonte_referencia: `"git show ${"a".repeat(40)}:legacy/brain/README.md (commit ${"a".repeat(40)})"` });
    f.w("fontes-t777/a.txt.meta.md", ok);
    f.w("fontes-t777/a.txt.meta.log.md", log("fontes-t777/a.txt.meta.md", [linhaLog(1, "agente-cientifico", "T-777", "criacao", "sidecar criado com a copia", sha(ok).slice(0, 12))]));
    assert.deepEqual(f.issues(), []);
  }));

  test("T-242 (b): sidecar editado depois do historico (troca de alvo_sha256) reprova; correcao e proibida", com((f) => {
    f.w("fontes-t777/a.txt", "texto trocado\n");
    const sc = f.r("fontes-t777/a.txt.meta.md").replace(/alvo_sha256: .*/, `alvo_sha256: ${sha("texto trocado\n")}`).replace(/alvo_bytes: .*/, `alvo_bytes: ${Buffer.byteLength("texto trocado\n")}`);
    f.w("fontes-t777/a.txt.meta.md", sc);
    acusa(f.issues(), "o sidecar mudou depois da ultima entrada do historico");
    const antigo = f.r("fontes-t777/a.txt.meta.log.md").trimEnd();
    f.w("fontes-t777/a.txt.meta.log.md", `${antigo}\n${linhaLog(2, "agente-cientifico", "T-777", "correcao", "troca a copia por outra versao", sha(sc).slice(0, 12))}\n`);
    acusa(f.issues(), "entrada 'correcao' num sidecar");
  }));

  test("T-242 (b): fontes-t225 e excecao historica nomeada; outra raiz de mesmo padrao nao e", com((f) => {
    f.w("fontes-t225/scripts/excerto.js", "// misto, como o precedente\n");
    assert.deepEqual(f.issues(), []);
    f.w("fontes-t226/scripts/excerto.js", "// nao e excecao\n");
    acusa(f.issues(), "fontes-t226/");
    assert(g.EXCECOES_FONTES_T.has("fontes-t225") && g.EXCECOES_FONTES_T.size === 1);
  }));

  test("T-242 (b): diretorio que nao e fontes-tNNN nao e varrido", com((f) => {
    f.w("fontes-txyz/solto.txt", "x\n"); f.w("outra/solto.txt", "x\n");
    assert.deepEqual(f.issues(), []);
  }));

  // ---- (c) artigos/ ------------------------------------------------------------------
  test("T-242 (c): nota datada em artigos/ sem historico reprova (.tex e .md)", com((f) => {
    fs.rmSync(path.join(f.root, "artigos/x/main.tex.log.md"));
    acusa(f.issues(), "artigos/x/main.tex: tem nota datada e nao tem historico");
    f.w("artigos/y/README.md", "# a\n<!-- --- nota datada T-901 / OP-901 (2026-10-12) --- -->\ntexto\n<!-- --- fim da nota datada T-901 --- -->\n");
    acusa(f.issues(), "artigos/y/README.md: tem nota datada e nao tem historico companheiro 'README.log.md'");
  }));

  test("T-242 (c): historico de .md usa X.log.md e conforme passa", com((f) => {
    const md = "# a\n<!-- --- nota datada T-901 / OP-901 (2026-10-12) --- -->\ntexto\n";
    f.w("artigos/y/README.md", md);
    f.w("artigos/y/README.log.md", log("artigos/y/README.md", [
      linhaLog(1, "revisor-integrador", "T-901", "criacao", "arquivo anterior a regra da secao 7", sha("# a\n").slice(0, 12)),
      linhaLog(2, "revisor-integrador", "T-901", "extensao", "nota datada T-901 acrescentada", sha(md).slice(0, 12))]));
    assert.deepEqual(f.issues(), []);
  }));

  test("T-242 (c): historico sem extensao, sem criacao inicial ou com digest velho reprova", com((f) => {
    const tex = f.r("artigos/x/main.tex");
    f.w("artigos/x/main.tex", `${tex}% edicao posterior\n`);
    acusa(f.issues(), "mudou fora do historico");
    f.w("artigos/x/main.tex.log.md", log("artigos/x/main.tex", [linhaLog(1, "revisor-integrador", "T-900", "criacao", "arquivo anterior a regra da secao 7", sha(`${tex}% edicao posterior\n`).slice(0, 12))]));
    acusa(f.issues(), "nenhuma entrada 'extensao'");
    f.w("artigos/x/main.tex.log.md", log("artigos/x/main.tex", [linhaLog(1, "revisor-integrador", "T-900", "extensao", "nota datada sem criacao anterior", sha(`${tex}% edicao posterior\n`).slice(0, 12))]));
    acusa(f.issues(), "a primeira entrada deve ser 'criacao'");
  }));

  test("T-242 (c): artigo sem nota datada nao exige historico; binario e fora do padrao sao ignorados", com((f) => {
    f.w("artigos/z/main.tex", "\\section{B}\nsem nota\n");
    fs.writeFileSync(path.join(f.root, "artigos/z/lixo.tex"), Buffer.from([0xff, 0xfe, 0x00, 0x25]));
    f.w("artigos/z/figura.svg", "% --- nota datada T-1 ---\n");
    assert.deepEqual(f.issues(), []);
    const r = g.conferirNotasEmArtigos(f.root, []);
    assert.equal(r.ignorados, 1); assert.equal(r.comNota, 1);
  }));

  test("T-242: CLI sai com 1 e lista o issue quando uma guarda dispara (processo real)", com((f) => {
    // a CLI resolve a raiz por __dirname; copia o modulo e suas duas dependencias para a raiz temporaria
    for (const n of ["guardas-superficie", "metadata", "historico", "gate-testes-quorum"]) { // T-318: main() chama o gate de quorum (sem catraca na raiz, ele nao se aplica)
      fs.mkdirSync(path.join(f.root, "research/ferramentas"), { recursive: true });
      fs.copyFileSync(path.join(__dirname, "..", "ferramentas", `${n}.js`), path.join(f.root, "research/ferramentas", `${n}.js`));
    }
    const { spawnSync } = require("node:child_process");
    const exec = () => spawnSync(process.execPath, [path.join(f.root, "research/ferramentas/guardas-superficie.js")], { encoding: "utf8" });
    const ok = exec(); assert.equal(ok.status, 0, ok.stderr); assert.match(ok.stdout, /\[SUPERFICIES\] PASSOU/);
    f.w("research/objetivos/OBJETIVOS.md", objetivos(BLOCO.replace("ALCANCADO", "X")));
    const ruim = exec(); assert.equal(ruim.status, 1); assert.match(ruim.stderr, /o bloco do dono mudou/);
  }));

  // ---- arvore real -------------------------------------------------------------------
  test("T-242: a arvore real do repositorio passa nas tres guardas", () => {
    const r = g.conferirSuperficies(RAIZ_VIVA, []);
    assert.deepEqual(r.issues, []);
    assert(r.bloco === 1 && r.artigos.comNota >= 3, `controle positivo: ${JSON.stringify(r)}`);
  });
}

if (require.main === module) registrar();

module.exports = { registrar, montar };

## research/testes/montar-contexto.test.js

// research-meta
// id: research.testes.montar-contexto
// tipo_documento: evidencia.codigo
// estado_documental: em_revisao
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-12
// atualizado_em: 2026-10-12
"use strict";

// Suite de T-243 (OP-901, OP-908) sobre `research/ferramentas/montar-contexto.js`. Roda com
// `node --test` e pelo runner `test/run.js`. Layout esperado apos a instalacao:
// research/testes/montar-contexto.test.js. Fixtures vivem em diretorio temporario; os casos que
// leem o repositorio vivo (`fontes-t225/`, manifesto de T-234) so LEEM, e se pulam dizendo por que
// quando o arquivo nao existe.
//
// Casos plantados (devem FALHAR na ferramenta anterior a T-243 e passar na corrigida):
//   OP-901: manifesto com a secao `## Instrucoes` repetida (assinatura do `$` + crase de
//           String.replace) tem de falhar fechado, e nao montar `instrucoes.md` cortado;
//   OP-908: fonte de `fontes-tNNN/` sem cabecalho tem de ser recusada, e raiz `fontes-*` fora do
//           padrao da norma tambem.
// Casos de controle (devem passar nas DUAS versoes): instrucoes com `$`, crase, barra, pipe,
// Unicode e `---` chegam a `instrucoes.md` byte a byte; copia com sidecar valido, front matter ou
// research-meta entra; `AGENTS.md`/`package.json`/`artigos/` sem cabecalho continuam entrando.

const test = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { mountContext, planContext } = require("../ferramentas/montar-contexto.js");
const { createTask } = require("../ferramentas/tarefas.js");

const RAIZ_VIVA = path.resolve(__dirname, "..", "..");
const sha = (valor) => crypto.createHash("sha256").update(valor).digest("hex");
const shaArquivo = (arquivo) => sha(fs.readFileSync(arquivo));

// Sequencias que o `String.prototype.replace` interpreta na string de substituicao ($ mais
// crase, apostrofo, &, $, digito, <nome>), mais o que costuma quebrar texto de briefing.
const HOSTIL = [
  "Linha 1: $` e $' e $& e $$ e $1 e $<n> literais.",
  "Titulo: `Conditional on $C_k = O(k)$` --- fim.",
  "Barras: \\n \\\\ \\u0000 \\x41 e C:\\\\caminho.",
  "Pipe | na | linha e ~~~ e <!-- comentario -->.",
  "---",
  "id: montagem:falso",
  "---",
  "Unicode: \u03b8 \u2264 1/2 \u2014 caf\u00e9 \u{1F600}.",
  "Ultima linha sem quebra",
].join("\n");

const SEM_TAREFA_PAPEL = "---\nid: research.papel.agente-cientifico.fixture\ntipo_documento: governanca.papel\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Papel fixture\n\nINSTRUCAO INTEGRAL DA FIXTURE.\n";

function temporario(t) {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "t243-montar-"));
  t.after(() => fs.rmSync(raiz, { recursive: true, force: true }));
  return raiz;
}

// Monta raiz de projeto de fixture com uma tarefa T-007 e o papel; devolve helpers.
async function fixture(t, { instrucoesDaTarefa = "Siga o bundle." } = {}) {
  const root = temporario(t), tarefas = path.join(root, "tarefas");
  await createTask(tarefas, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-007", title: "Executar", objective: "Executar validacao.", role: "agente-cientifico", instructions: instrucoesDaTarefa });
  const papeis = path.join(root, "research", "governanca", "papeis");
  fs.mkdirSync(papeis, { recursive: true });
  fs.writeFileSync(path.join(papeis, "agente-cientifico.md"), SEM_TAREFA_PAPEL);
  const ownership = path.join(root, "propriedade.md");
  fs.writeFileSync(ownership, ["# Propriedade", "", "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |", "|---|---|---|---|---|---|---|", ""].join("\n"));
  const taskDir = path.join(tarefas, "T-007");
  const escrever = (relativo, conteudo) => {
    const alvo = path.join(root, relativo);
    fs.mkdirSync(path.dirname(alvo), { recursive: true });
    fs.writeFileSync(alvo, conteudo);
    return alvo;
  };
  // Manifesto de montagem escrito SEM `String.replace`: linhas juntas por `join`.
  const manifesto = ({ instrucoes = "Leia apenas as fontes congeladas.", fontes = [], extras = [] } = {}) => {
    const arquivo = path.join(root, "montagem.md");
    fs.writeFileSync(arquivo, [
      "---", "id: montagem:T-007", "tipo_documento: operacao.manifesto_contexto", "estado_documental: em_revisao", "autoria: Guilherme Farias Lima", "tarefa_id: T-007", "papel: agente-cientifico", `tarefa_sha256: ${shaArquivo(path.join(taskDir, "tarefa.md"))}`, "outbox: [resultado.md]", "---", "",
      "# Montagem", "", "## Instrucoes", "", instrucoes, "",
      "## Arquivos", "", "| entidade | caminho | sha256 | finalidade |", "|---|---|---|---|",
      ...fontes.map((relativo, i) => `| fonte:${i} | ${relativo} | ${shaArquivo(path.join(root, relativo))} | teste |`), "",
      "## Exclusoes", "", "| caminho | motivo |", "|---|---|", "| fontes/ignorada.md | fora do escopo |", "",
      "## Referencias nao resolvidas", "", "| referencia | motivo |", "|---|---|", "| claim:C-999 | ausente |", "",
      ...extras,
    ].join("\n"));
    return arquivo;
  };
  const montar = (manifestoPath) => mountContext({ taskDir, projectRoot: root, manifestPath: manifestoPath, ownershipPath: ownership });
  return { root, taskDir, ownership, escrever, manifesto, montar };
}

const instrucoesDoBundle = (taskDir) => fs.readFileSync(path.join(taskDir, "bundle", "instrucoes.md"));
const bundleVazio = (taskDir) => fs.readdirSync(path.join(taskDir, "bundle")).length === 0;
const codigo = (error) => error.code;

function registrar() {
  // ------------------------------------------------------------------ OP-901 (instrucoes)

  test("OP-901 controle: instrucoes com cifrao, crase, barras, pipe, Unicode e '---' chegam byte a byte ao bundle", async (t) => {
    const f = await fixture(t);
    f.montar(f.manifesto({ instrucoes: HOSTIL }));
    const bytes = instrucoesDoBundle(f.taskDir);
    assert.ok(bytes.indexOf(Buffer.from(HOSTIL, "utf8")) >= 0, "o texto hostil aparece inteiro, na mesma ordem de bytes");
    const texto = bytes.toString("utf8");
    assert.ok(texto.includes(`# Instrucoes\n\n${HOSTIL}\n\n`), "ocupa o corpo da secao, sem prefixo nem sufixo inserido");
    assert.equal(texto.split("Ultima linha sem quebra").length, 2, "nada foi duplicado");
  });

  test("OP-901 controle: plan -> build com instrucao da TAREFA contendo cifrao preserva o texto", async (t) => {
    const instrucao = "Titulo `Conditional on $C_k = O(k)$` e $` e $' e $& literais; pipe | e barra \\n.";
    const f = await fixture(t, { instrucoesDaTarefa: instrucao });
    const plano = planContext({ taskDir: f.taskDir, projectRoot: RAIZ_VIVA, includeCore: false, entities: [], outbox: ["resultado.md"] });
    assert.ok(fs.readFileSync(plano.output, "utf8").includes(instrucao), "o plano carrega a instrucao inteira");
    mountContext({ taskDir: f.taskDir, projectRoot: RAIZ_VIVA, manifestPath: plano.output });
    assert.ok(instrucoesDoBundle(f.taskDir).indexOf(Buffer.from(instrucao, "utf8")) >= 0);
  });

  // PLANTADO. Reproduz a causa de T-234: um script externo troca um trecho do manifesto por texto
  // com `$` + crase via String.replace, e o JS insere o que PRECEDE o trecho (inclusive um segundo
  // `## Instrucoes`). A ferramenta anterior montava o bundle com instrucoes cortadas e sem erro.
  test("OP-901 plantado: manifesto corrompido por String.replace com '$`' falha fechado e nada e montado", async (t) => {
    const f = await fixture(t);
    const limpo = fs.readFileSync(f.manifesto({ instrucoes: "TROCAR-AQUI" }), "utf8");
    const corrompido = limpo.replace("TROCAR-AQUI", "Titulo `Conditional on $C_k = O(k)$` e o resto do briefing que seria perdido.");
    assert.ok((corrompido.match(/^## Instrucoes$/gm) || []).length >= 2, "pre-condicao: o replace duplicou a secao (reproduz T-234)");
    fs.writeFileSync(path.join(f.root, "montagem.md"), corrompido);
    assert.throws(() => f.montar(path.join(f.root, "montagem.md")), (error) => codigo(error) === "INVALID_MANIFEST" && /repete a secao '## Instrucoes'/.test(error.message));
    assert.ok(bundleVazio(f.taskDir), "nenhum bundle parcial");
  });

  test("OP-901 plantado: o apostrofo '$' + aspa simples duplica o resto do arquivo e tambem e recusado", async (t) => {
    const f = await fixture(t);
    const limpo = fs.readFileSync(f.manifesto({ instrucoes: "TROCAR-AQUI" }), "utf8");
    fs.writeFileSync(path.join(f.root, "montagem.md"), limpo.replace("TROCAR-AQUI", "briefing com $' no meio"));
    assert.throws(() => f.montar(path.join(f.root, "montagem.md")), (error) => codigo(error) === "INVALID_MANIFEST" && /repete a secao/.test(error.message));
    assert.ok(bundleVazio(f.taskDir));
  });

  test("OP-901 caso real: o manifesto de T-234 (segunda secao Instrucoes) nao monta mais instrucoes cortadas", async (t) => {
    const real = path.join(RAIZ_VIVA, "research", "tarefas", "T-234", "manifesto-montagem.md");
    if (!fs.existsSync(real)) return t.skip("manifesto de T-234 ausente");
    const texto = fs.readFileSync(real, "utf8");
    if ((texto.match(/^## Instrucoes$/gm) || []).length < 2) return t.skip("manifesto de T-234 ja corrigido: o caso real nao existe mais");
    const f = await fixture(t);
    assert.throws(() => f.montar(real), (error) => codigo(error) === "INVALID_MANIFEST" && /repete a secao '## Instrucoes'/.test(error.message));
    assert.ok(bundleVazio(f.taskDir));
  });

  // ------------------------------------------------------------------ OP-908 (porta)

  const sidecar = (alvoRelativo, alvoArquivo, extra = {}) => [
    "---", `id: ${alvoRelativo.replace(/[^a-z0-9]+/gi, "-")}-meta`, "tipo_documento: evidencia.fonte_externa", "estado_documental: ativo", "autoria: Guilherme Farias Lima",
    "criado_em: 2026-10-12", "atualizado_em: 2026-10-12", `alvo: ${alvoRelativo}`, `alvo_sha256: ${extra.sha ?? shaArquivo(alvoArquivo)}`, "---", "", "# sidecar", "",
  ].join("\n");

  // PLANTADO: a ferramenta anterior aceitava; a corrigida recusa e o build falha nomeando a linha.
  const recusada = (f, relativo, padrao) => {
    assert.throws(() => f.montar(f.manifesto({ fontes: [relativo] })), (error) => codigo(error) === "CONTEXT_UNRESOLVED" && error.message.includes(relativo) && padrao.test(error.message), relativo);
    assert.ok(bundleVazio(f.taskDir), `nada publicado para ${relativo}`);
  };
  const aceita = (f, relativo) => {
    const r = f.montar(f.manifesto({ fontes: [relativo] }));
    assert.deepEqual(r.sources.map((s) => [s.path, s.origin]), [[relativo, "repositorio"]], relativo);
    fs.rmSync(path.join(f.taskDir, "bundle"), { recursive: true, force: true });
    fs.mkdirSync(path.join(f.taskDir, "bundle"));
  };

  test("OP-908 plantado: copia em fontes-tNNN/ sem cabecalho e recusada (md, txt e js)", async (t) => {
    const f = await fixture(t);
    f.escrever("fontes-t999/nu.md", "# sem front matter\n");
    f.escrever("fontes-t999/nu.txt", "dado cru\n");
    f.escrever("fontes-t999/nu.js", "module.exports = 1;\n");
    f.escrever("fontes-t999/meia.js", "// research-meta\n// id: x\nmodule.exports = 1;\n");
    for (const relativo of ["fontes-t999/nu.md", "fontes-t999/nu.txt", "fontes-t999/nu.js", "fontes-t999/meia.js"]) recusada(f, relativo, /sem cabecalho/);
  });

  test("OP-908 plantado: sidecar com alvo_sha256 errado, sem alvo ou orfao e recusado", async (t) => {
    const f = await fixture(t);
    const a = f.escrever("fontes-t999/a.txt", "bytes originais\n");
    f.escrever("fontes-t999/a.txt.meta.md", sidecar("fontes-t999/a.txt", a, { sha: "a".repeat(64) }));
    recusada(f, "fontes-t999/a.txt", /mudou de bytes/);
    const b = f.escrever("fontes-t999/b.txt", "outro\n");
    f.escrever("fontes-t999/b.txt.meta.md", sidecar("fontes-t999/outro-nome.txt", b));
    recusada(f, "fontes-t999/b.txt", /'alvo' do sidecar/);
    f.escrever("fontes-t999/orfao.txt.meta.md", sidecar("fontes-t999/orfao.txt", a));
    recusada(f, "fontes-t999/orfao.txt.meta.md", /sidecar orfao/);
  });

  test("OP-908 plantado: raiz fontes-* fora do padrao da norma (maiuscula, outro nome) e recusada mesmo com cabecalho", async (t) => {
    const f = await fixture(t);
    const cab = "---\nid: X\ntipo_documento: evidencia.fonte_externa\nestado_documental: ativo\nautoria: Guilherme Farias Lima\ncriado_em: 2026-10-12\natualizado_em: 2026-10-12\n---\n\n# x\n";
    f.escrever("fontes-T998/x.md", cab);
    f.escrever("fontes-externas-t998/x.md", cab);
    recusada(f, "fontes-T998/x.md", /nao e classe de copia congelada/);
    recusada(f, "fontes-externas-t998/x.md", /nao e classe de copia congelada/);
  });

  test("OP-908 controle: copia com sidecar valido, front matter proprio, research-meta completo ou o proprio sidecar entra", async (t) => {
    const f = await fixture(t);
    const a = f.escrever("fontes-t999/a.txt", "bytes originais\n");
    f.escrever("fontes-t999/a.txt.meta.md", sidecar("fontes-t999/a.txt", a));
    aceita(f, "fontes-t999/a.txt");
    aceita(f, "fontes-t999/a.txt.meta.md");
    f.escrever("fontes-t999/fm.md", "---\nid: FM-1\ntipo_documento: evidencia.fonte_externa\nestado_documental: ativo\nautoria: Guilherme Farias Lima\ncriado_em: 2026-10-12\natualizado_em: 2026-10-12\n---\n\n# com cabecalho proprio\n");
    aceita(f, "fontes-t999/fm.md");
    f.escrever("fontes-t999/rm.js", "// research-meta\n// id: rm\n// tipo_documento: evidencia.codigo\n// estado_documental: ativo\n// autoria: Guilherme Farias Lima\n// criado_em: 2026-10-12\n// atualizado_em: 2026-10-12\nmodule.exports = 1;\n");
    aceita(f, "fontes-t999/rm.js");
  });

  test("OP-908 controle: nascido no repositorio sem cabecalho (AGENTS.md, package.json, test/run.js, artigos/) continua entrando", async (t) => {
    const f = await fixture(t);
    f.escrever("AGENTS.md", "# sem front matter\n");
    f.escrever("package.json", "{\"name\":\"x\"}\n");
    f.escrever("test/run.js", "\"use strict\";\n");
    f.escrever("artigos/05_x/pt/main.tex", "\\documentclass{article}\n");
    for (const relativo of ["AGENTS.md", "package.json", "test/run.js", "artigos/05_x/pt/main.tex"]) aceita(f, relativo);
  });

  test("OP-908 caso real: todo arquivo de fontes-t225/ (as copias que entraram sem cabecalho em T-225) continua aceito", async (t) => {
    const raiz = path.join(RAIZ_VIVA, "fontes-t225");
    if (!fs.existsSync(raiz)) return t.skip("fontes-t225/ ausente");
    const existentes = fs.readdirSync(raiz, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => path.relative(RAIZ_VIVA, path.join(e.parentPath ?? e.path, e.name)).split(path.sep).join("/"));
    // Copia cujo `alvo_sha256` nao bate com os bytes do CHECKOUT (medido em T-243: os `integral/*.layout.txt`
    // tem o digest gravado em CRLF e um checkout com `eol=lf` entrega LF) e recusada por design: o mesmo
    // defeito reprova em `validar.js`. Fica fora deste caso e e contada, para o denominador nao mentir.
    const divergente = (relativo) => {
      const alvo = relativo.endsWith(".meta.md") ? relativo.slice(0, -".meta.md".length) : relativo;
      const lado = `${alvo}.meta.md`;
      if (!fs.existsSync(path.join(RAIZ_VIVA, lado)) || !fs.existsSync(path.join(RAIZ_VIVA, alvo))) return false;
      const declarado = fs.readFileSync(path.join(RAIZ_VIVA, lado), "utf8").match(/^alvo_sha256: ([0-9a-f]{64})s*$/m)?.[1];
      return declarado !== undefined && declarado !== shaArquivo(path.join(RAIZ_VIVA, alvo));
    };
    const todos = existentes.filter((relativo) => !divergente(relativo));
    t.diagnostic(`fontes-t225/: ${existentes.length} arquivos, ${todos.length} conferidos, ${existentes.length - todos.length} fora por digest de sidecar divergente do checkout`);
    assert.ok(todos.length > 0, "denominador: ha arquivos para conferir");
    const f = await fixture(t);
    const manifesto = f.manifesto({ fontes: [] });
    const linhas = todos.map((relativo, i) => `| real:${i} | ${relativo} | ${shaArquivo(path.join(RAIZ_VIVA, relativo))} | teste |`);
    const texto = fs.readFileSync(manifesto, "utf8").split("\n");
    const ponto = texto.findIndex((l) => l === "|---|---|---|---|");
    texto.splice(ponto + 1, 0, ...linhas);
    fs.writeFileSync(manifesto, texto.join("\n"));
    const r = mountContext({ taskDir: f.taskDir, projectRoot: RAIZ_VIVA, manifestPath: manifesto, ownershipPath: f.ownership, maxBytes: 100000000 });
    assert.equal(r.sources.length, todos.length);
    assert.ok(r.sources.every((s) => s.origin === "repositorio"));
  });

  // ------------------------------------------------------------------ OP-1010 (T-305): allowlist derivada do contrato

  // Contrato de tarefa de claim (a redacao de T-299/T-301: nomes bare, em prosa) e de pesquisa simples.
  const CLAIM_PROSA = "Entregar prova.md e evidencia.md novos (rascunho do dossie C-113), com resultado.md e propostas.md.";
  const MANIFESTO_TAREFA = (corpo) => `# T\n\n## Objetivo\n\nObjetivo.\n\n## Instrucoes\n\n${corpo}\n`;

  test("OP-1010 saidasDoContrato: tarefa de claim nomeia prova.md e evidencia.md; pesquisa simples nao nomeia nada", () => {
    const { saidasDoContrato } = require("../ferramentas/montar-contexto.js");
    assert.deepEqual(saidasDoContrato(MANIFESTO_TAREFA(CLAIM_PROSA)), ["evidencia.md", "prova.md"]);
    assert.deepEqual(saidasDoContrato(MANIFESTO_TAREFA("Medir a tabela e relatar.")), []);
    assert.deepEqual(saidasDoContrato(""), []);
    assert.deepEqual(saidasDoContrato(undefined), []);
    // Forma com `outbox/` entre crases (T-300 usa `outbox/evidencia.md`), caminho concreto e padrao tipado.
    assert.deepEqual(saidasDoContrato(MANIFESTO_TAREFA("Gravar `outbox/dados/saida.dat` e `outbox/tabelas/*.dat`.")), ["dados/saida.dat", "tabelas/*.dat"]);
    assert.deepEqual(saidasDoContrato(MANIFESTO_TAREFA("Gravar `outbox/evidencia.md`.")), ["evidencia.md"]);
    // So `## Objetivo` e `## Instrucoes` contam: o mesmo nome em outra secao nao entra.
    assert.deepEqual(saidasDoContrato("# T\n\n## Objetivo\n\nx\n\n## Notas\n\nprova.md `outbox/y.md`\n"), []);
  });

  test("OP-1010 saidasDoContrato: nenhum caminho arbitrario entra (ataques)", () => {
    const { saidasDoContrato } = require("../ferramentas/montar-contexto.js");
    const ataques = [
      "`outbox/../fora.md`", "`outbox//etc/x.md`", "`outbox/C:/x.md`", "`outbox/**/*.md`", "`outbox/*.md`", "`outbox/a/b/*`", "`outbox/dir/*`",
      "`outbox/MANIFESTO.md`", "`outbox/codigo`", "`outbox/`", "`outbox/com espaco.md`", "`outbox/a,b.md`", "`outbox/x (opcional).md`", "`outbox/a/../../b.md`",
      "`outbox/x.md\u0000`", "`outbox/a/?.md`", "`outbox/a/[ab].md`", "`outbox/a/*.m*d`",
    ];
    for (const ataque of ataques) assert.deepEqual(saidasDoContrato(MANIFESTO_TAREFA(`Gravar ${ataque}.`)), [], `nao pode entrar: ${ataque}`);
    // Os dois nomes bare sao uma lista FECHADA e so valem como palavra inteira, fora de caminho.
    for (const prosa of ["ver research/evidencias/_templates/prova.md", "seguir research/schemas/evidencia.schema.md", "minha-prova.md", "reprova.md", "prova.md.bak", "evidencias.md", "outro.md", "./prova.md", "a/evidencia.md"]) {
      assert.deepEqual(saidasDoContrato(MANIFESTO_TAREFA(prosa)), [], `nao pode entrar: ${prosa}`);
    }
    // E o que e permitido sai ordenado e sem duplicata.
    assert.deepEqual(saidasDoContrato(MANIFESTO_TAREFA("prova.md, prova.md, `outbox/prova.md` e evidencia.md")), ["evidencia.md", "prova.md"]);
  });

  test("OP-1010 planContext e bundle: contrato de claim recebe prova.md e evidencia.md como opcionais; pesquisa simples segue so com o do papel", async (t) => {
    const { validateOutboxWrite, lerAllowlist } = require("../ferramentas/montar-contexto.js");
    const raiz = temporario(t), tarefas = path.join(raiz, "tarefas");
    const morte = "criterio de teste: a asercao seguinte nao se sustenta";
    const claim = await createTask(tarefas, { morte, id: "T-9601", title: "Claim ficticia", objective: "Fechar o rascunho de claim.", role: "agente-cientifico", instructions: CLAIM_PROSA });
    const simples = await createTask(tarefas, { morte, id: "T-9602", title: "Pesquisa simples", objective: "Medir uma tabela.", role: "agente-cientifico", instructions: "Medir e relatar em resultado.md." });
    const planoClaim = planContext({ taskDir: claim.directory, projectRoot: RAIZ_VIVA, includeCore: false, entities: [], outbox: ["resultado.md"] });
    const textoClaim = fs.readFileSync(planoClaim.output, "utf8");
    assert.match(textoClaim, /^outbox: \[resultado\.md\]$/m, "so resultado.md e obrigatorio");
    const opcionaisClaim = (textoClaim.match(/^outbox_opcional: \[(.*)\]$/m) || [])[1].split(", ");
    for (const nome of ["prova.md", "evidencia.md", "propostas.md"]) assert.ok(opcionaisClaim.includes(nome), `${nome} nos opcionais: ${opcionaisClaim}`);
    const bundleClaim = mountContext({ taskDir: claim.directory, projectRoot: RAIZ_VIVA, manifestPath: planoClaim.output });
    const dirBundle = path.join(bundleClaim.output);
    for (const nome of ["resultado.md", "prova.md", "evidencia.md", "propostas.md"]) assert.equal(validateOutboxWrite(dirBundle, nome), path.join(claim.directory, "outbox", nome));
    for (const negado of ["extra.md", "../fora.md", "prova.md.bak", "dados/prova.md"]) assert.throws(() => validateOutboxWrite(dirBundle, negado), undefined, `nao pode escrever ${negado}`);
    const lista = lerAllowlist(fs.readFileSync(path.join(dirBundle, "outbox", "MANIFESTO.md"), "utf8").split("---")[2]);
    assert.deepEqual(lista.filter((a) => a.obrigatoria).map((a) => a.nome), ["resultado.md"], "a entrega continua cobrando so resultado.md");
    assert.ok(lista.some((a) => a.nome === "prova.md" && !a.obrigatoria));

    const planoSimples = planContext({ taskDir: simples.directory, projectRoot: RAIZ_VIVA, includeCore: false, entities: [], outbox: ["resultado.md"] });
    const opcionaisSimples = (fs.readFileSync(planoSimples.output, "utf8").match(/^outbox_opcional: \[(.*)\]$/m) || [])[1].split(", ");
    assert.ok(!opcionaisSimples.includes("prova.md") && !opcionaisSimples.includes("evidencia.md"), `pesquisa simples nao ganha prova.md/evidencia.md: ${opcionaisSimples}`);
    assert.ok(opcionaisSimples.includes("propostas.md"), "o que o papel autoriza continua la");
    const bundleSimples = mountContext({ taskDir: simples.directory, projectRoot: RAIZ_VIVA, manifestPath: planoSimples.output });
    assert.throws(() => validateOutboxWrite(bundleSimples.output, "prova.md"), /nao autorizada/);
  });
}

if (require.main === module) registrar();

module.exports = { registrar, fixture, HOSTIL };

## AGENTS.md

# AGENTS.md — como se trabalha neste projeto

Pesquisa em teoria dos números, com validação computacional. **Autor intelectual:
Guilherme Farias Lima.**

## 1. Onde está a norma — três lugares, e só três

| arquivo | o que tem | quem lê |
|---|---|---|
| `AGENTS.md` (este) | o que vale para todos, a barra de evidência e o que é só do dono | todo agente que orquestra |
| `research/governanca/FLUXO.md` | como o trabalho anda: papéis, separação de atores, ciclo da tarefa, oportunidades, histórico, escrita, legado, mudança de norma | todo agente que orquestra |
| `research/governanca/papeis/<papel>.md` | como fazer o trabalho de um papel | o subagente que atua naquele papel |

`research/governanca/DECISOES.md` é o registro das decisões do dono (`DEC-001` a `DEC-015`):
o que cada uma decidiu e o que ainda vale. A regra viva já está nos três arquivos acima; o
registro diz de onde ela veio. `research/governanca/piloto-frente-admitida.md` não é norma: é
estado lido por `despertar.js` (`DEC-008`).

**Como o trabalho roda hoje (`DEC-013`).** Um agente orquestra o fluxo inteiro. Cada etapa que
executa ou julga vai para um **subagente**, com `--ator` próprio e o arquivo do papel dele. O
código cobra a separação de atores; o orquestrador não dá veredito por ninguém. Detalhe em
`FLUXO.md` §1 e §2.

> **Histórico:** até 2026-11-28 a norma vivia em 34 arquivos de `research/governanca/` mais
> este. Foi consolidada por `DEC-013`; os originais estão no Git, no commit `348f3182`
> (`git show 348f3182:<caminho>`).

---

## 2. O que vale para todos

### 2.0 As três diretrizes, acima de tudo

1. **Diretriz 1 é o fim:** pesquisa científica de ponta. Toda a plataforma é meio.
2. **Diretriz 2 é o teste:** toda decisão registrável declara como serve à diretriz 1.
3. **Diretriz 3 é a forma:** nada se cumpre por meio que dependa de decisão humana.

Onde norma existente conflita com as três, a norma cede (`DEC-009`). As diretrizes não
dispensam a §2.5 nem a lista da §2.12: são elas que tornam a autonomia segura.

### 2.1 Autoria

Toda ideia, hipótese, prova, experimento, código e derivação pertence a **Guilherme Farias
Lima**. O agente organiza, testa, implementa, critica e documenta — não assume autoria.

Proibido: *"eu descobri"*, *"percebi"*, *"minha descoberta"*, *"nossa teoria"*.
Use: *"a hipótese do Guilherme sugere"*, *"o teste computacional indica"*, *"a evidência
atual apoia parcialmente"*.

### 2.2 Hipótese não é descoberta

Hipótese não validada registra-se como **hipótese**. Nada vira avanço sem teste, prova,
benchmark, contraexemplo ou justificativa formal. `PASSOU` é estado de **execução**: não
significa hipótese provada, claim confirmado nem artigo publicável.

Separe sempre, e não troque os nomes: definição, hipótese, evidência, proposição, teorema,
conjectura, resultado experimental. Conjectura não é teorema; correlação não é causa;
benchmark não é prova; simulação não é demonstração.

### 2.3 Vocabulário que esconde ausência de prova

Evite *trivial, óbvio, consequência direta, claramente, sem dúvida, todo mundo sabe, já é
conhecido, basta ver*. Se é simples, demonstre em poucas linhas.

### 2.4 Todo número cita sua fonte

Qualquer valor registrado nomeia (a) o script que o gera e (b) a **quantidade exata** que
representa — absoluto × relativo, contagem × densidade, razão × diferença. Número sem fonte
regenerável é **não-verificado** e não sustenta nada.

Ao encontrar número sem fonte: tente regenerá-lo; se reproduzir, anote a fonte; se não,
sinalize como suspeito. **Nunca silencie.** Registro histórico datado se clarifica com
nota, não se reescreve.

### 2.5 A barra de evidência é o gate

Nada entra na superfície canônica — adição, promoção ou retratação — sem **as quatro
condições, simultaneamente**:

1. **artefato regenerável** — script + comando + saída, prova formal completa, ou fonte
   publicada;
2. **nenhum parecer crítico bloqueante aberto** contra a entidade;
3. **um parecer de mérito** emitido pelo `revisor-critico`, ator distinto do executor,
   instruído a refutar e tendo falhado;
4. **conformidade verificada** pelo `revisor-integrador`, ator distinto do crítico **e** do
   executor — três atores por entrega, e o fluxo confere na transição e na seleção.

Nenhum ator dispensa qualquer uma delas, e isso **inclui o dono**: ele veta, e não promove
por assinatura. A barra não tem os estados que uma pessoa tem — confiança, cansaço, pressa.

**A condição 3 é um refutador, não dois** (`DEC-005`). O segundo ator é o
`revisor-integrador`, que confere rito e não julga mérito. Então erro de mérito que um único
crítico não enxerga atravessa a barra. O que ela protege continua de pé: ninguém julga o que
produziu, ninguém assina os dois pareceres, e nenhuma promoção acontece sem artefato
regenerável e sem parecer.

**Esta seção é norma de nível 3** (`DEC-010`, `FLUXO.md` §14). A catraca
`research/ferramentas/catraca-normativa.js` reprova no preflight a edição que tire ou afrouxe
o texto das quatro condições. Acrescentar condição segue o rito normal; enfraquecer qualquer
das quatro condições acima é falha, e a providência é reverter primeiro.

### 2.6 Classificação

Documento novo segue `research/taxonomia/` (vocabulários) e `research/schemas/`
(contratos). Nome de pasta, extensão ou título **não** substituem `tipo_documento`.
`fato_cientifico` e `descoberta` são rótulos derivados e não podem ser declarados.

Todo arquivo carrega cabeçalho — front matter no Markdown, bloco `research-meta` no código,
sidecar `.meta.md` em dado e binário. Contrato em `research/schemas/cabecalho.schema.md`.

### 2.7 Persistência

Markdown + YAML + Wikilinks são a persistência canônica. `brain.db`, WAL, SHM, backups
SQLite e scripts de sincronização permanecem **proibidos** — o validador falha se
reaparecerem. Consumidores leem os arquivos ou uma projeção efêmera; nunca uma segunda
fonte persistente.

`research/projecoes/` é saída gerada: pode ser apagada e reconstruída sem perda
científica. Git local é o mecanismo de recuperação nesta etapa; proteção fora da máquina
continua pendente.

### 2.8 Todo arquivo tem histórico, e ele guarda o porquê

Para cada `X.md` existe `X.log.md` append-only, com o **motivo** de cada mudança. O diff
mostra o quê; o histórico existe para o porquê, que nenhuma ferramenta recupera depois.
`"atualiza documento"` não é motivo. Regras em `research/governanca/FLUXO.md` §9.

### 2.9 Oportunidade se registra, não se decide

Achou algo que vale e ninguém pediu — efeito lateral, pergunta melhor revelada por um
resultado negativo, defeito de ferramenta, vão de literatura? Registre por
`npm run research:oportunidade`, tipado em `pesquisa | defeito | registro`
(`research/governanca/FLUXO.md` §7). **Quem detecta não decide se vale.** Registrar é barato
e a perda é assimétrica.

### 2.10 Afirmação sobre o repositório nomeia o comando que a produziu

A §2.4 cobre **número**. Esta cobre **afirmação de fato**: o que um arquivo contém, o que
uma ferramenta faz, se algo existe, se um argumento foi resolvido, se um defeito reproduz.

**A regra.** Ao afirmar algo sobre o estado do repositório, nomeie o comando que produziu a
afirmação — `grep`, o script que rodou, o teste que passou. Se a afirmação veio de **ler** e
não de **rodar**, ela é leitura e se escreve como leitura: *"lendo X, parece que…"*.
Afirmação sem comando é **não-verificada** e não sustenta conclusão.

**O que a regra não pede.** Não pede comando para juízo (*"este desenho é mais barato"*),
para citação de documento que você reproduz literalmente, nem para o que você declara como
hipótese. Pede para o que você apresenta como **fato do repositório**.

**Por que existe.** Em 2026-08-15 três afirmações plausíveis entraram em documento de decisão
vindas de leitura, e a medição desmentiu as três. Em cada caso, o comando que teria desfeito o
erro levava menos de um minuto.

**Afirmação de AUSÊNCIA pede mais que o comando**, porque um comando pode falhar em silêncio e
devolver zero. Neste ambiente o `grep` aborta quando `-i` e `-F` vão juntos (em qualquer
grafia), e sob pipe o abort pode sair com status `0` e zero linhas (`OP-598`, `OP-599`,
`T-153`). Para afirmar ausência, publique três coisas além do comando:

1. **o motor** que respondeu, com versão;
2. **o denominador** — quantos arquivos foram varridos, sob quais raízes, e quantos foram
   ignorados por não decodificarem;
3. **um controle positivo** — um termo que comprovadamente está no corpus e que a mesma
   varredura reencontrou. Sem ele, o zero não distingue "não está lá" de "o instrumento não
   estava lendo".

`-i` com `-F` é proibido neste ambiente. Use `-i -E` com o padrão escapado, ou
`research/ferramentas/busca-literal.js`, que recusa a combinação, classifica o abort e não
devolve zero sem controle positivo.

### 2.11 Afirmação sobre fonte externa nomeia a profundidade da leitura

A §2.10 cobre fato do **repositório**. Esta cobre fato de **fonte externa**: o que um artigo
prova, o que ele cita, o que ele deixa de cobrir.

**A regra.** Toda referência a fonte externa declara, junto da afirmação, o que foi lido:
`[LIDO — abstract]`, `[LIDO — §3, Teorema 4.1]`, `[LIDO — texto completo]`. O marcador
acompanha a afirmação, não a bibliografia.

**Afirmação de ausência exige o corpo do artigo.** *"O artigo não cita X"*, *"não trata Y"*
são afirmações sobre o texto inteiro, e abstract não sustenta nenhuma delas. Sem o corpo lido,
a única forma válida é *"o abstract não menciona X; o corpo não foi lido"*.

**PDF não extraível não vira licença.** Fonte que você não conseguiu abrir é **vão de
literatura**: registre pela §2.9 e deixe pendente a conclusão que dependia dela. O modelo é
`MER-P-003`, que carregou por três documentos a ressalva *"Diamond & Pintz lido por abstract,
PDF não extraível"*.

**Por que existe.** Afirmação de ausência **fecha** uma rota, e rota fechada por engano não
volta sozinha: ninguém reconfere o que já foi declarado morto.

### 2.12 O que é só do dono, e a lista é fechada

O dono é **fonte e veto**, não gate (`DEC-004`). Nada espera por ele. Só isto é dele:

1. **Originalidade final e publicação** — só decisão humana autorizada registra
   `originalidade_aprovada`. Publicar está retido até um problema do milênio resolvido
   (`DEC-011`); pesquisar, revisar e integrar não esperam por isso;
2. **Intenção irreconstruível** — a decisão depende de saber o que o autor quis, e nenhum
   artefato registra isso. O fluxo não espera: declara a informação ausente e decide pelo que
   os artefatos sustentam, escrevendo *"decidido sob informação ausente"* e o que faltaria
   saber no motivo do histórico — ou fecha como não decidível, que é desfecho (`DEC-009`);
3. **Veto e reversão** — por iniciativa dele, a qualquer momento, sem justificar. Nunca são
   esperados;
4. **O texto dos objetivos de pesquisa** — o bloco do dono em `research/objetivos/OBJETIVOS.md`
   (`FLUXO.md` §10).

Escrever o arquivo da frente do piloto (`DEC-008`) é do dono ou de quem ele autorizou por
escrito: é uso da fonte, não item desta lista, e nada espera por ele.

Fora desta lista decide o papel competente, com o critério escrito no histórico ou na
oportunidade. *"Aguardando o dono" não é estado.* Na dúvida entre decidir e escalar: decida e
registre o critério — o veto existe para cobrir o erro que essa autonomia pode cometer. O que
antes seria escalada vira `falhou` com motivo, mais oportunidade registrada.

**O risco que esta lista carrega.** A norma é editável pelo fluxo (`DEC-009`), e isso abre um
caminho: o mesmo fluxo que produz entregas pode afrouxar a barra até que as próprias entregas
passem. Por isso a §2.5 e esta lista são nível 3, guardadas pela catraca. Remover ou
enfraquecer qualquer item desta lista é a mesma falha da §2.5: a alteração é revertida como
primeira providência. A lacuna é esta: a proteção também é norma, e a norma é editável pelo
fluxo. Isto vale para este parágrafo também: a cláusula que declara a lacuna é removível pelo
mesmo ato que a lacuna permite, e por isso mora aqui, sob a catraca.

### 2.13 Estado da arte primeiro: progresso se mede contra a fronteira publicada

**O que conta como progresso.** Só o que muda o estado da arte publicado:

- resolver ou refutar enunciado que fonte publicada declara aberto;
- melhorar número publicado — cota, constante, valor exato, recorde, tempo em benchmark
  reconhecido — contra o melhor valor publicado;
- prova nova ou contraexemplo para afirmação publicada.

Reproduzir, reformular ou medir objeto que só o lab define é **instrumento**. Registra-se como
instrumento, nunca como avanço.

**Fronteira antes do experimento.** Nenhuma linha de pesquisa começa sem arquivo de fronteira:
lab, tarefa ou exploração em chat, ideia do dono incluída. O arquivo (`fronteira.md`, na pasta do
lab ou da tarefa; exploração em chat grava no lab a que pertence) traz:

1. o melhor resultado publicado, com o marcador de leitura da §2.11;
2. o problema aberto, como a fonte o enuncia;
3. o **delta alvo**: que número ou enunciado do estado da arte muda se a linha der certo;
4. o **prazo de delta**: até quando a linha tenta mover esse número.

Sem delta nomeado, a linha não abre. A ideia do dono **não é recusada**: é posicionada na
fronteira antes de ser testada, por quem a recebe, sem esperar por ele. O papel competente
nomeia o delta e registra o critério (§2.12).

**Busca externa antes.** A busca na literatura publicada vem antes do primeiro experimento, e
não depois. Precedente achado depois do trabalho feito é defeito de processo: registra-se como
oportunidade `defeito` (§2.9).

**Prazo.** Linha que vence o prazo sem mover nenhum número da fronteira fecha ou troca de alvo,
com registro no histórico. Resultado negativo bem-feito continua sendo resultado: o que fecha é a
linha, não a honestidade do que ela mediu.

**Linha nova e linha viva.** Linha nova escreve a fronteira antes do primeiro experimento. Linha
viva escreve a fronteira na próxima sessão de trabalho que tocar nela, e nenhum lab para até
lá.

**Por que existe.** O dono, em 2026-12-02: *"temos que pegar o estado da arte e buscar um
progresso"* (`DEC-015`). O defeito foi medido (`OP-1051`): o lab de clique abriu em 2026-10-29
e conferiu precedência depois dos experimentos; Hoede-Li 1994 entrou 11 dias depois e
Krpan-Povh (arXiv:2607.11726), que já tem o método do lab, 26 dias depois (`git log
--diff-filter=A` e `git log -S Hoede` sobre `research/labs/clique-maximo-espacos`). C-100,
C-101 e C-105 são o Teorema 1 de Zagier 2017, achado só em 2026-12-02. Nos dossiês de
`research/evidencias/brain/`, 69 de 77 têm `originalidade: nao_avaliada` (`grep -h -E
"^originalidade:" research/evidencias/brain/*/evidencia.md | sort | uniq -c`). **Como saber se
falhou:** uma linha nova abre sem `fronteira.md`, ou um precedente publicado aparece depois do
primeiro experimento sem oportunidade `defeito` registrada.

---

## 3. Comandos

```bash
npm run research:preflight
```

Portão da camada: valida cabeçalhos, schemas, histórico companheiro, links, propriedade e a
catraca. Falhou, não integre nada — corrija ou registre o impedimento.

| comando | para quê |
|---|---|
| `npm run research:despertar` | pega a próxima ordem do fluxo (`FLUXO.md` §3) |
| `npm run research:validate` | valida a camada inteira |
| `npm run research:task` | ciclo de vida de tarefa |
| `npm run research:context` | monta e congela bundle |
| `npm run research:historico` | cria e acrescenta entrada de histórico |
| `npm run research:oportunidade` | registra oportunidade e regenera a fila |
| `npm run research:zeladoria` | fila de ferramenta do fluxo, norma, processo e texto |
| `npm run research:project` | regenera projeções |
| `npm run research:migrate` | prepara entidade legada para migração |
| `npm run legado:*` | **mortos** — saem com `2` e explicam a própria ausência |

Os `legado:*` passam por `lib/legado-cmd.js`. O que eles operavam saiu do repositório com
`legacy/` em 2026-08-26; continuam listados para que `npm run legado:registry` explique a
ausência em vez de virar "script não encontrado".

---

## 4. Legado: onde ele está, e como o código o acha

**`legacy/` foi excluída em 2026-08-26** (`OP-414`), depois de dupla revisão adversarial. A
raiz chamava-se `obsidian/` até o commit 425706c (2026-08-18). Documento datado e bundle
congelado que citam os nomes antigos estão certos por §2.4 — registro histórico não se
reescreve.

- **O conteúdo declarado vive em `fontes-legadas/`**, na raiz: as 547 origens que o manifesto
  `research/migracao/propriedade.md` declara, em cópia byte a byte (mesmo `sha256`, conferido
  pelo portão). O conteúdo legado que o manifesto declara
  continua autoritativo enquanto a entidade estiver em fase `legado`, `preparada` ou `validada`;
  só `migrada` transfere a autoridade (`FLUXO.md` §11). Consulte o manifesto antes de ler ou
  escrever.
- **`fontes-legadas/` não é área de trabalho.** Ninguém escreve lá.
- **Só o declarado está lá.** Documento ausente de `fontes-legadas/` não significa documento
  inexistente: significa **não declarado**. Varredura que precisava da árvore inteira recusa
  (`auditar-escala.js` sai com `2`), e `brain.js` avisa que `/api/brain/*` responde lista
  incompleta.
- **O que saiu e não volta por `git checkout`** — binários, instâncias SAT regeneráveis, pools
  de busca, artefatos de LaTeX e o clone `CUDACyclone` — não era conhecimento; o clone e um
  bundle `--all` do repositório estão em `../primos-backups/`.
- **Em código, nunca escreva a raiz à mão** (`OP-317`): resolva por `lib/legado.js`. Para
  **ler** agora, `caminhoLegado`; para **gravar** caminho que fica no disco (manifesto,
  dossiê, ledger), `relativoLegado`, que devolve a raiz durável `fontes-legadas/`.
- **Em documento**, caminho novo usa `fontes-legadas/`, e wikilink para lá resolve — por
  exemplo [[fontes-legadas/brain/REGISTRY.md]].

---

> Uma ideia só vira avanço quando sobrevive à validação.
> Antes de defender uma hipótese, tente refutá-la.

## package.json

{
  "name": "primos",
  "version": "1.0.0",
  "private": true,
  "description": "Tabela e grafico da acumulacao da coluna total_inf para numeros primos.",
  "scripts": {
    "test": "node test/run.js",
    "research:validate": "node research/ferramentas/validar.js",
    "research:superficies": "node research/ferramentas/guardas-superficie.js",
    "research:preflight": "npm run research:validate && npm run research:superficies && npm run research:testes-quorum",
    "research:testes-quorum": "node --test --test-name-pattern=\"T-196|DEC-014|T-313|T-314|T-317|o quorum conta\" research/testes/catraca-normativa.test.js research/testes/linhagem-rotulo.test.js",
    "research:task": "node research/ferramentas/tarefas.js",
    "research:despertar": "node research/ferramentas/despertar.js",
    "research:planejar": "node research/ferramentas/planejar.js",
    "research:labs": "node research/ferramentas/labs.js",
    "research:propor": "node research/ferramentas/propor.js",
    "research:retrospectiva": "node research/ferramentas/retrospectiva.js",
    "research:fila": "node research/ferramentas/tarefas.js list --root research/tarefas",
    "research:revisao": "node research/ferramentas/revisao-critica.js",
    "research:buscar": "node research/ferramentas/busca-literal.js",
    "research:corpus:index": "node research/ferramentas/indexar-corpus.js",
    "research:corpus:buscar": "node research/ferramentas/buscar-corpus.js",
    "research:corpus:hibrido": "node research/ferramentas/hibrido.js",
    "research:context": "node research/ferramentas/montar-contexto.js",
    "research:context:e2e": "node research/ferramentas/benchmark-contexto-ponta-a-ponta.js",
    "research:historico": "node research/ferramentas/historico.js",
    "research:oportunidade": "node research/ferramentas/oportunidades.js",
    "research:zeladoria": "node research/ferramentas/zeladoria.js",
    "research:painel": "node research/ferramentas/painel/servidor.js",
    "research:project": "node research/ferramentas/projetar.js",
    "research:rag": "node research/ferramentas/rag-piloto.js",
    "research:rag:auto": "node research/ferramentas/rag-orquestrador-local.js",
    "research:rag:benchmark": "node research/ferramentas/benchmark-rag-piloto.js",
    "research:rag:index": "node research/ferramentas/rag-piloto.js indexar",
    "research:rag:stress": "node research/ferramentas/benchmark-rag-complexo.js",
    "research:search:benchmark": "node research/ferramentas/benchmark-busca-contexto.js",
    "research:migrate": "node research/ferramentas/migrar.js",
    "legado:registry": "node lib/legado-cmd.js legacy/scripts/validate_registry.js",
    "legado:audit": "node lib/legado-cmd.js legacy/scripts/audit.js",
    "legado:operacao": "node lib/legado-cmd.js legacy/labs/_governanca/ferramentas/verificar-ledgers.js",
    "legado:verificar": "node lib/legado-cmd.js legacy/labs/_governanca/ferramentas/verificar-loop.js",
    "legado:contradicoes": "node lib/legado-cmd.js legacy/labs/_governanca/ferramentas/detectar-contradicoes.js",
    "legado:preflight": "npm run legado:registry && npm run legado:operacao && npm run legado:audit && npm run legado:verificar && npm run legado:contradicoes",
    "legado:mertens-export": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-exportar-sequencia.js",
    "legado:mertens-analyze": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-analisar-sequencia.js",
    "legado:mertens-cycle": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-ciclo.js",
    "legado:mertens-second-order": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-ajustar-segunda-ordem.js",
    "legado:mertens-veredito": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-veredito.js",
    "legado:mertens-oraculo": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-oraculo-exato.js",
    "legado:mertens-nulos": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-gerar-nulos.js",
    "legado:mertens-confirmar": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-confirmar-preditor.js",
    "lean:preparar": "node lean/scripts/lean.js preparar",
    "lean:build": "node lean/scripts/lean.js build",
    "lean:verificar": "node lean/scripts/lean.js verificar",
    "lean:controle": "node lean/scripts/lean.js controle",
    "lean:inventario": "node lean/scripts/lean.js inventario",
    "start": "node server.js",
    "table": "node gerar-tabela.js"
  }
}

## test/run.js

#!/usr/bin/env node
// Runner da suite. Existe por um motivo so: a lista de arquivos de teste incluia tres que
// moram DENTRO de `legacy/labs/_governanca/tests/`, e `node --test` nao carrega arquivo que
// nao existe — entao apagar a pasta legada quebrava `npm test` por ausencia de arquivo, nao
// por regressao. Registrado em `OP-414`.
//
// A regra aqui e estreita de proposito: so pula arquivo que NAO EXISTE, e diz em voz alta
// quais pulou. Teste que existe e falha continua reprovando. Silenciar falha seria trocar um
// portao por um enfeite.
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { spawnSync } = require("node:child_process");

const RAIZ = path.resolve(__dirname, "..");

const ARQUIVOS = [
  "research/testes/nucleo.test.js",
  "research/testes/operacao.test.js",
  "research/testes/zeladoria.test.js",
  "research/testes/planejar.test.js",
  "research/testes/painel.test.js",
  "research/testes/rag-piloto.test.js",
  "research/testes/busca-literal.test.js",
  "research/testes/sobrepor-nota.test.js",
  "research/testes/montar-contexto.test.js",
  "research/testes/portao-precedencia-comparadores.test.js",
  "research/testes/corpus-semantico.test.js",
  "research/testes/catraca-normativa.test.js",
  "research/testes/linhagem-rotulo.test.js",
  "research/testes/aresta-contexto-pronto-executando.test.js",
  "research/testes/fontes-externas-raiz.test.js",
  "research/testes/guardas-superficie.test.js",
  "research/testes/claims-nativos.test.js",
  "research/testes/frente-cientifica.test.js",
  "research/testes/revisao-critica-indice.test.js",
  "research/testes/oportunidades-faixa-falhou-cancelada.test.js",
  "research/testes/oportunidades-saida-sem-desfecho.test.js",
  "research/testes/verificacao-formal.test.js",
  // Codigo VIVO, e por isso rodam sempre. Estiveram em DEPENDEM_DO_LEGADO ate 2026-08-26 so
  // porque liam entradas de `legacy/`; as entradas que importam foram preservadas em
  // `fontes-legadas/`, e o unico teste sem substituto se pula sozinho dizendo por que.
  "test/brain-file-backend.test.js",
  "test/registry-parser.test.js",
];

// Arquivos cujo OBJETO de teste vive dentro de `legacy/`. Enquanto a pasta existir eles rodam
// normalmente e reprovam como qualquer outro; quando ela sair, saem junto, porque nao sobra o
// que exercitar. A lista e explicita para que a dependencia fique declarada em vez de virar
// falha misteriosa no dia da exclusao.
//
// - os tres de `_governanca/tests` moram dentro da pasta e testam `lease-lock.js` e
//   `ledger-operacional.js`, que so existem la, entao nao sobra o que exercitar.
//
// `brain-file-backend` e `registry-parser` SAIRAM desta lista em 2026-08-26. Os 15 testes
// exercitam codigo VIVO (`brain.js`, `lib/registry-parser.js`) e nao o legado; estavam aqui
// so porque liam entradas de `legacy/`. Medido: `brain/REGISTRY.md` foi preservado em
// `fontes-legadas/` e `caminhoLegado` o encontra; `legacy/data/` nunca existe num clone limpo
// e o teste ja tratava a ausencia como a forma FORTE da garantia. Sobra um unico teste preso
// a uma CLI legada, e ele se pula sozinho dizendo por que.
//
// Deixa-los aqui custava 15 testes de codigo vivo no dia da exclusao — que e exatamente o
// tipo de perda silenciosa que o programa de exclusao existe para nao cometer.
const DEPENDEM_DO_LEGADO = [
  "legacy/labs/_governanca/tests/lease-lock.test.js",
  "legacy/labs/_governanca/tests/ledger-operacional.test.js",
  "legacy/labs/_governanca/tests/template_contract.test.js",
];

const legadoPresente = fs.existsSync(path.join(RAIZ, "legacy"));
const candidatos = legadoPresente ? [...ARQUIVOS, ...DEPENDEM_DO_LEGADO] : ARQUIVOS;

const presentes = candidatos.filter((rel) => fs.existsSync(path.join(RAIZ, rel)));
const ausentes = candidatos.filter((rel) => !presentes.includes(rel));

if (!legadoPresente) {
  console.log(`[suite] \`legacy/\` ausente: ${DEPENDEM_DO_LEGADO.length} arquivo(s) cujo objeto de teste vive la nao foram executados:`);
  for (const rel of DEPENDEM_DO_LEGADO) console.log(`  - ${rel}`);
}

if (ausentes.length) {
  console.log(`[suite] ${ausentes.length} arquivo(s) de teste ausente(s), pulados:`);
  for (const rel of ausentes) console.log(`  - ${rel}`);
}

if (!presentes.length) {
  console.error("[suite] nenhum arquivo de teste encontrado");
  process.exit(1);
}

// A SUITE NAO PUBLICA ESTADO. Medido em 2026-08-26, por reproducao dupla: `zeladoria.js`
// resolvia o destino da projecao por constante de modulo e escrevia em
// `research/projecoes/fila-zeladoria.md` seja qual for a raiz — entao a fixture de teste `Z-001`
// era publicada por cima da fila real a cada `npm test`, e o autocommit deste repositorio ja
// absorveu mudanca acidental como rotina duas vezes (`OP-113`, `OP-170`). Projecao divergente e
// DEFEITO pelo `MANIFESTO.md` §4.
//
// O conserto ficou em `zeladoria.js` (F11). Este portao e outra coisa: ele nao sabe nada sobre
// zeladoria, e por isso o PROXIMO vazamento — de qualquer ferramenta que escreva aqui — nasce
// vermelho em vez de silencioso. Selo de conteudo, nao de mtime: reescrever o mesmo byte nao e
// vazamento, e mtime muda sem que nada mude.
const PROJECOES = path.join(RAIZ, "research", "projecoes");

function selarProjecoes() {
  const selo = new Map();
  if (!fs.existsSync(PROJECOES)) return selo;
  for (const nome of fs.readdirSync(PROJECOES).sort()) {
    const arquivo = path.join(PROJECOES, nome);
    if (!fs.statSync(arquivo).isFile()) continue;
    selo.set(nome, crypto.createHash("sha256").update(fs.readFileSync(arquivo)).digest("hex"));
  }
  return selo;
}

const seloAntes = selarProjecoes();
const r = spawnSync(process.execPath, ["--test", ...presentes], { cwd: RAIZ, stdio: "inherit" });
const seloDepois = selarProjecoes();

const mexidas = [...new Set([...seloAntes.keys(), ...seloDepois.keys()])]
  .filter((nome) => seloAntes.get(nome) !== seloDepois.get(nome)).sort();

if (mexidas.length) {
  console.error(`[suite] ${mexidas.length} projecao(oes) mudaram DURANTE a suite. Teste nao publica estado do repositorio:`);
  for (const nome of mexidas) {
    const como = !seloAntes.has(nome) ? "criada" : (!seloDepois.has(nome) ? "apagada" : "reescrita");
    console.error(`  - research/projecoes/${nome}  (${como})`);
  }
  console.error("[suite] leia o diff antes de mexer em codigo. Duas causas possiveis, e so uma e defeito:");
  console.error("[suite]   1. a ferramenta resolve o destino por constante e ignora a raiz que recebeu — e o defeito F11");
  console.error("[suite]      de `research/ferramentas/zeladoria.js`; conserte igual, e nos testes passe `--saida` para a raiz descartavel.");
  console.error("[suite]   2. outro agente regenerou a projecao de verdade enquanto a suite rodava — falso positivo, nao mude nada.");
  console.error("[suite] restaure com: git checkout -- research/projecoes/");
  process.exit(1);
}

process.exit(r.status === null ? 1 : r.status);
