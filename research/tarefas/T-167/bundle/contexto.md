---
id: bundle:5163bbaa-3c47-4a36-97e2-89edd0779889:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:5163bbaa-3c47-4a36-97e2-89edd0779889
---

# Contexto — T-167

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
atualizado_em: 2026-08-31
---

# Protocolo do ciclo de tarefa

Fluxo autorizado:

`criada → contexto_pendente → montando_contexto → contexto_pronto → reivindicada →
executando → resultado_entregue → em_revisao → em_conformidade → concluida|falhou|cancelada`.

Há uma autoaresta operacional guardada: `montando_contexto → montando_contexto` registra a
nova posse quando a anterior expirou após 4 horas. Ela preserva o estado e o bundle parcial,
mas cria evento append-only com o retomador; dentro da janela é recusada. Assim quem assina
`contexto_pronto` continua sendo quem montou, inclusive depois de abandono e retomada.

`em_revisao` também vai direto a `falhou`: mérito reprovado encerra na hora, e não há por que
conferir o rito de uma entrega cuja conclusão não se sustenta.

**Desvio de defeito formal** (`return_for_formal_fix` do `revisor-integrador`): o núcleo da
entrega está intacto e falta conserto de forma. A rota é

`em_conformidade → devolvida → reivindicada → executando → resultado_entregue → em_revisao …`

e o ponto dela é que `devolvida` é servida ao **executor**: consertar defeito formal é
trabalho de quem entrega, não de quem julga. A reentrega compara o digest da `outbox/`
gravado no evento da devolução e recusa se nenhum byte mudou — a devolução se desfaz por
conserto, nunca por transição.

**Três atores distintos, e cada exclusão tem razão própria.** Quem executou não julga o
mérito nem atesta o rito do que produziu; quem deu o parecer de mérito não atesta a
conformidade — dois pareceres do mesmo ator são um parecer escrito duas vezes; e quem julgou
não volta a executar, o que inclui **montar** o bundle do conserto. As duas primeiras mantêm
mérito e rito em atores diferentes, como pedem as condições 3 e 4 de `AGENTS.md` §2.5. O
fluxo confere nas duas pontas: na transição e na seleção do despertar.

**A exclusão montador × executor não existe mais**, e não foi esquecimento: em 2026-08-25 a
montagem virou a etapa 0 do papel que executa, e exigir atores distintos deixaria toda tarefa
sem ninguém que pudesse movê-la — a falha que `bloqueada` existe para não repetir. O que ela
protegia ("escolher a prova antes de fazer o teste") passou a ser garantido por prova escrita
em vez de por separação: o bundle congela por digest antes de a medição começar,
`prova-contexto.md` registra o que ficou de fora, e o crítico julga a seleção de fontes junto
com o resultado. A troca está declarada em `PAPEIS.md` §8.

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
**toda transição o reescreve**. A prova separa por isso dois pins:

- `tarefa_sha256` autentica os bytes da fotografia `bundle/tarefa.md`;
- `tarefa_contrato_sha256` autentica o contrato, excluindo somente `estado_operacional` e
  `atualizado_em`, que são projeção da cadeia e não instrução de trabalho.

Na leitura de bundle antigo, que ainda não declara o segundo campo, a porta autentica primeiro
o `tarefa_sha256` contra a fotografia e então deriva dela o mesmo digest de contrato. Assim uma
segunda volta não exige forjar ou regravar o bundle, mas mudança de identidade, papel, objetivo,
instruções ou critério de morte continua fechando a porta (`OP-157`, `OP-273`, `OP-420`).

Montar logo após `create` continua sendo ordem errada: o manifesto de montagem fixa a
fotografia bruta do estado em que o plano foi produzido, e `build` recusa se essa fotografia
mudar antes da publicação.

Antes da separação dos pins, a transição seguinte também produzia:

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
atualizado_em: 2026-09-01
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
> executa a montagem; o que ela exige está inteiro abaixo. O arquivo antigo fica em
> [[research/governanca/papeis/aposentados/montador-contexto.md]] como registro. A decisão e
> o que a substitui estão em [[research/governanca/PAPEIS.md]] §8.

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

## research/governanca/PAPEIS.md

---
id: research.governanca.papeis.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-31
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
- decompoe ou reescopa tarefa bloqueada; falta de ator chega a ele somente quando as guardas
  de separacao provam esgotamento, nunca pela mera contagem de ordens servidas sem transicao;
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

## 4. Agente cientifico — `agente-cientifico`

Executa a tarefa, e **monta o proprio contexto antes** — a montagem e a etapa 0 do papel,
nao um papel a parte. Ate 2026-08-25 ela era o papel `montador-contexto`, aposentado por
decisao do dono. A etapa continua inteira; o que mudou e quem a executa, e o ganho e uma
rodada de despertar por tarefa em vez de duas.

**A medicao que foi citada na hora da decisao nao a sustentava, e isso esta registrado aqui
de proposito.** Alegou-se "12 tarefas paradas em `contexto_pendente` contra zero em
`contexto_pronto`". As 12 tinham sido despejadas ali por um ato administrativo unico, em 2,2
segundos, duas horas antes da leitura — saida em bloco do congelamento de `OP-378`, nao
espera por montador. E o ledger completo diz o contrario do que se concluiu:
`contexto_pronto`, que E o estado de handoff, tem 100 passagens com **mediana de 24
minutos**; `contexto_pendente` tem mediana de 4 minutos com cauda longa alimentada por
criacao em lote. O zero em `contexto_pronto` e o que uma fila de prioridade estrita produz
por construcao — aquela faixa e drenada antes de qualquer montagem nova comecar.

A decisao fica de pe pelo motivo que sobra: **uma ordem por tarefa em vez de duas**, com
quadro de 4 a 5 atores por dia. O que nao fica de pe e a afirmacao de que o handoff era o
gargalo medido.

### Faz — etapa 0, montagem (era `montador-contexto`)

- resolve IDs, caminhos e propriedade legado/`research` antes de ler qualquer fonte;
- aplica o portao de precedencia normativa por constante e termo exato;
- coleta somente o contexto necessario, e registra conflito e leitura conservadora;
- congela as fontes com digest e emite o bundle que ele mesmo vai consumir;
- **bloqueia** em vez de truncar: conflito, fonte ausente ou teto de contexto param a
  montagem e viram `bloqueada` mais oportunidade.

### Faz — etapa 1, execucao

- valida ID e digest do bundle;
- aceita ou rejeita o contrato antes de executar;
- le apenas fontes e inputs autorizados;
- executa exatamente a tarefa;
- produz outputs, run record, evidencia e manifest;
- relata anomalias, falhas e limitacoes;
- entrega ao revisor-critico.

### Nunca faz

- alargar o bundle depois de congela-lo: falta de fonte devolve ou bloqueia a tarefa;
- omitir conflito para tornar a propria tarefa executavel;
- alterar objetivo, criterio ou escopo;
- promover claim;
- emitir decisao estrategica;
- integrar a propria entrega;
- atualizar fila, estado e documento humano em paralelo.

### Saida

Bundle congelado (`operacao.manifesto_contexto` valido), artefatos classificados na
`outbox/` e entrega ao `revisor-critico`. Detalhe em
[[research/governanca/papeis/agente-cientifico.md]].

## 5. Revisor critico — `revisor-critico`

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
- revisar entrega que produziu — e produzir passou a incluir montar o bundle dela (secao 8);
- exigir experimento novo como condicao de parecer;
- reinterpretar criterio depois de ver o resultado.

### Saida

`avaliacao.revisao_critica` com severidade por achado, entregue ao `revisor-integrador`.
Detalhe em [[research/governanca/papeis/revisor-critico.md]].

## 6. Revisor-integrador — `revisor-integrador`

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

Decisao revisada + evento canonico unico. Detalhe em
[[research/governanca/papeis/revisor-integrador.md]].

## 7. Dono

Guilherme conserva autoria e as decisoes reservadas pelas normas superiores: originalidade
final, publicacao, alteracao de governanca protegida, escrita em `legacy/` e veto — a
qualquer momento, sem justificar. O destino das oportunidades da fila e decisao do
`planejador` (`DEC-004`); o dono pode reverter, e nada espera por ele. Promocao e
retratacao passam pela barra de `AGENTS.md` §2.5, que vale inclusive para ele.

## 8. Segregacao minima

| origem | destino permitido |
|---|---|
| curador | diretor (o lab nasce sem tarefa; quem traca o plano e outro) |
| diretor | agente-cientifico (via tarefa criada, com lab declarado) |
| planejador | agente-cientifico (via tarefa criada, a partir da fila) |
| agente-cientifico | revisor-critico |
| revisor-critico | revisor-integrador |
| revisor-integrador | superficie canonica |
| dono | qualquer papel, como fonte; e revisor-integrador para enacao registrada |

Nenhum papel pula uma etapa por conveniencia. A cadeia perdeu um degrau em 2026-08-25, e
**nao** foi por conveniencia: a etapa continua obrigatoria e no mesmo lugar, mudou de dono.

Um mesmo agente nunca ocupa na mesma tarefa dois papeis que o codigo exclua — e a lista
exata deles esta logo abaixo, em "As exclusoes que o codigo impoe". Em tarefas diferentes,
qualquer combinacao pode. A separacao que importa e por entrega, nao por identidade.

**Os tres primeiros nao entram na cadeia de julgamento, e por isso nao aparecem depois.**
Curador, diretor e planejador decidem **o que perseguir**; nenhum deles julga, classifica ou
promove, e nenhum executa o que criou. As exclusoes que o fluxo confere em codigo
(`SEPARACAO_VIOLADA`, `QUORUM_INSUFICIENTE`) valem sobre executor, critico e integrador —
os tres papeis de criacao ficam fora delas porque criar trabalho nao e julgar entrega.

### As exclusoes que o codigo impoe

| exclusao | onde | por que |
|---|---|---|
| critico != executor | transicao para `em_revisao` | ninguem julga o merito do que produziu |
| integrador != executor | transicao para `concluida` | ninguem atesta o rito do que produziu |
| integrador != critico | transicao para `concluida` | dois pareceres do mesmo ator sao um parecer escrito duas vezes |
| executor != julgador **ja na montagem** | transicao para `montando_contexto` | montar e a etapa 0 de executar, e quem julgou nao escolhe as fontes do conserto do proprio veredito. Quatro julgadores contam: quem abriu o merito, quem o fechou, quem devolveu e quem bloqueou pelo rito |
| quem assina == quem montou | transicao para `contexto_pronto` | sem isto o julgador montava o bundle inteiro em `montando_contexto` e pedia a um terceiro que carimbasse — e `ator_montagem` gravava o carimbador |

### A exclusao aposentada, e o que ficou no lugar

`executor != montador` foi imposta de 2026-08-12 a 2026-08-25, na transicao para
`reivindicada`. Ela caiu junto com o papel: com a montagem virando etapa 0 do executor, ela
barraria toda tarefa e nenhuma andaria — a mesma livelock que `bloqueada` existe para nao
repetir.

O que ela protegia — "quem escolhe as fontes nao mede dentro delas" — deixou de ser
garantido por separacao de atores e passa a ser garantido por **prova escrita**: o bundle e
congelado por digest antes da execucao comecar, `prova-contexto.md` registra o que foi
excluido e por que, e o `revisor-critico` julga a selecao de fontes junto com o resultado.

Esse terceiro item e o unico que exige alguem fazer alguma coisa, e por um dia ele foi
ficcao: a norma o afirmava aqui e o documento do `revisor-critico` nao pedia nada disso. Ele
existe desde 2026-08-26 como a **pergunta 10** de `revisor-critico.md` §2, conferivel contra
a lista de exclusoes de `prova-contexto.md`. Se essa pergunta sair de la, a troca deixa de
existir e esta secao volta a mentir.

A troca e declarada, nao esquecida: perdeu-se um refutador independente, ganhou-se uma etapa
que nao espera por um segundo ator.

As exclusoes montador x critico e montador x integrador deixaram de existir como categoria
— o montador nao existe. O que as substitui e mais forte, e esta na tabela acima: quem
julgou nao pode nem montar.

## 9. Melhoria continua

O `revisor-critico` tem um segundo alvo: o **fluxo**. Sob o protocolo
[[research/governanca/protocolos/melhoria-continua.md]] ele critica o processo com as
mesmas regras com que critica uma entrega — medida antes de diagnostico, e nenhuma
autoridade para mudar o que critica. Propostas vao ao dono; achados viram oportunidade
tipada.

A retrospectiva emite no mesmo ato o `## Pulso da pesquisa`
([[research/governanca/protocolos/pulso-da-pesquisa.md]]): o fluxo e meio, e o pulso
confere o fim.

## 10. Zelador — `zelador`

Criado em 2026-08-26 por decisao do dono, depois de medido que **238 das 240 oportunidades
abertas nunca receberam decisao do planejador**: a oportunidade, que existe para comprar uma
decisao de outro papel, virou o unico lugar onde um agente podia escrever um achado.

### Faz

- drena a fila de `research/zeladoria/` **ate o zero**, toda rodada, sem escolher quantos leva;
- fecha cada item por uma de duas portas — `resolver`, quando o conserto coube na rodada, ou
  `promover`, quando a leitura mostrou que precisa de julgamento de outro papel;
- instancia subagentes quando a fila e grande, respondendo ele proprio por cada ato;
- registra a mudanca no `.log.md` do arquivo que mudou, com o motivo real.

### Nunca faz

- julgar merito — item que pede decidir se um resultado se sustenta, promove;
- mudar norma — `AGENTS.md`, `DEC-*`, papeis e protocolos sao do dono
  (`escalada-ao-dono.md` §1); item cujo conserto muda norma **sempre** promove;
- consertar a propria entrega de outra rodada;
- fechar item sem tocar no arquivo.

### O que roteia para ele

Uma pergunta so — **qual arquivo o conserto muda?** `research/governanca/`, `schemas/`,
`taxonomia/`, `AGENTS.md`, ou texto e consistencia de qualquer documento. Alvo em
`research/ferramentas/*.js`, `lib/`, `brain.js`, `server.js`, `test/`, `research/linhagens/`,
`research/evidencias/` ou REGISTRY e da fila de oportunidades, e `zeladoria.js criar` recusa
sozinho. Sem alvo declarado nao e achado, e suspeita.

### Saida

Fila zerada, com cada item resolvido ou promovido e o ator nomeado. Detalhe em
[[research/governanca/papeis/zelador.md]].

## research/migracao/MAPEAMENTO-LEGADO.md

---
id: research.migracao.mapeamento-legado.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-31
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

## 7. Convenção da coluna `Evidência` do `REGISTRY.md` legado

Medido em `fontes-legadas/brain/REGISTRY.md` (`OP-202`): a coluna `Evidência` do cabeçalho
`| ID | Claim | Status | Evidência | Data |` é usada com **dois sentidos opostos**, e nada
no arquivo declara qual vale onde.

- **Linhas `✅` (aprovadas):** a célula carrega suporte ao texto da coluna `Claim` —
  contagens, nomes de programa, número de testes.
- **Linhas `❌`/`⚠️` (não-aprovadas):** a célula carrega a evidência **do status**, isto é, a
  razão da reprovação ou da ressalva — nunca suporte ao `Claim`. Verbatim, as quatro linhas
  `❌`: `C-004` linha 92 (`Red team: β=1.38, depois k log k`), `C-012` linha 100 (`3 somas
  comparadas em C++ (10⁸); variância trivial O(X/ln X), não sinal GRH`), `C-034` linha 154
  (`Drift ln(x) + confirmation bias`), `C-046` linha 169 (`π-li dominado por zeros`).

Ler a célula de uma linha `❌`/`⚠️` como se fosse suporte ao `Claim` produz leitura invertida:
foi o que aconteceu com a linha 101 (`C-013`, status `⚠️`, célula `Drift residual é
logarítmico`) — lida por engano como citação de suporte que se autoinvalida, quando sob esta
convenção ela é apenas o motivo do `⚠️`. Antes de julgar mérito de uma linha não-aprovada,
confira o `Status` primeiro: a célula `Evidência` responde "por que este status", não "o que
sustenta este claim".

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

Vale para `research/`. Arquivo legado sob `legacy/` recebe cabeçalho **apenas** quando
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

## research/governanca/papeis/aposentados/montador-contexto.md

---
id: research.papel.montador-contexto.v1
tipo_documento: governanca.papel
estado_documental: arquivado
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-26
---

# Papel: montador-contexto — APOSENTADO em 2026-08-25

> **Este papel nao existe mais.** A montagem de contexto virou a **etapa 0 do papel
> `agente-cientifico`**: quem executa a tarefa monta o proprio bundle. O conteudo normativo
> abaixo continua valendo palavra por palavra — mudou quem o executa, nao o que ele exige.
>
> Norma viva: [[research/governanca/papeis/agente-cientifico.md]] §0.
> Motivo da aposentadoria: [[research/governanca/PAPEIS.md]] §8, "A exclusao aposentada".
> Medicao que a motivou: 12 tarefas paradas em `contexto_pendente` esperando um segundo
> ator, contra zero em `contexto_pronto`. O handoff era o gargalo.
>
> O arquivo fica aqui, e nao apagado, porque 30 tarefas terminais gravaram
> `papel: montador-contexto` na propria `tarefa.md`, e registro historico datado nao se
> reescreve (`AGENTS.md` §2.4).

Único papel autorizado a percorrer o projeto completo. Seleciona, resolve e **congela** o
contexto de uma tarefa, para que o executor não precise procurar nada. Não pesquisa, não
conclui, não executa e não integra.

Este arquivo é tudo que você precisa para montar. Não procure norma fora dele.

## 1. Resolva a propriedade antes de ler qualquer fonte

Consulte [[research/migracao/propriedade.md]] e determine **uma** origem autorizada por
entidade:

| fase | quem é autoritativo |
|---|---|
| `legado`, `preparada`, `validada` | `legacy/` |
| `migrada`, `legado_projetado`, `encerrada` | `research/` |

Entidade ausente do manifesto permanece legada. Incluir a mesma entidade pelos dois lados
é dual-write — o defeito que esta arquitetura existe para impedir.

**Ausência resolve só para a raiz legada.** O manifesto é ledger de migração, não lista de
permissão: entidade que não aparece nele nunca começou a migrar, e por isso o legado é
autoritativo com certeza — não há dual-write contra o que proteger. Mas o caminho pedido
tem de estar na raiz legada. Caminho fora de lá, para entidade não registrada, reivindica
autoridade do lado `research/` sem registro algum: aí a referência é **não resolvida** e
bloqueia a montagem. Decidido em `OP-025`, depois de a montagem de `T-032` parar por isto.

Na fase `legado`, o `Hash legado` é marco de quando o snapshot foi tomado, não invariante
vivo: a entidade ainda muda por rotina no repositório antigo. A integridade do bundle vem
do digest que **você** registra na montagem.

**Qual é a raiz legada:** `legacy/`, desde o commit 425706c (2026-08-18), que renomeou
`obsidian/` sem mover conteúdo. `montar-contexto.js` aceita os **dois** prefixos
(`RAIZES_LEGADAS = ["legacy/", "obsidian/"]`) e é deliberado: bundle congelado guarda cópia
sob o caminho antigo, e registro histórico datado não se reescreve (`AGENTS.md` §2.4).
Para caminho novo, use `legacy/`. Quem precisar resolver a raiz em código chama
`lib/legado.js`, que é onde ela é decidida uma vez só (`OP-317`).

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

## research/governanca/papeis/planejador.md

---
id: research.papel.planejador.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-12
atualizado_em: 2026-09-01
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

## 2. As seis perguntas antes de aceitar

1. **Os critérios ainda estão vivos diante da evidência já escrita?** Confronte o critério de
   aceitação e o critério de morte com toda medição que a própria oportunidade e o parecer que
   a originou já fornecem. Se essa evidência já satisfaz o sucesso por construção, ou já torna
   impossível a morte no domínio declarado, devolva para reformulação: executar não vai decidir
   o que o contrato promete decidir. Isso é conferir consistência do contrato, não julgar mérito.
   Quando houver modelo nulo, o contrato também declara antes do congelamento um **limiar de
   vacuidade**: acima de qual probabilidade de sucesso sob o nulo o critério de aceitação perde
   poder discriminante. Se a probabilidade já for conhecida e exceder o limiar, não crie a tarefa.
2. **Existe critério de morte?** Qual medição faria esta tarefa falhar? Se nenhuma faria, não
   é tarefa — é opinião com cronograma. Quando o objeto da tarefa é um claim (`C-NNN`) cujo
   acervo já o declara em estado disputado — retratado em algum sítio (`REGISTRY`, resumo,
   parecer) sem registro correspondente no ledger de retratações —, não escreva um critério
   binário que só preveja "substitui" ou "convive": nomeie também a saída "claim retratado
   sem registro no ledger" como terceiro desfecho possível. Um critério com só as duas
   primeiras saídas não tem onde pousar quando a medição encontra o terceiro estado, e a
   tarefa produz relatório sobre um objeto que o próprio critério não sabia que existia
   (`OP-201`, medido em `T-049`). Ao herdar o `criterio_de_morte` de uma oportunidade para o
   `front matter` da tarefa derivada, confira se ele mede o **escopo da tarefa que você está
   criando**, não o escopo da oportunidade de origem: se a oportunidade descreve um *conserto*
   e a tarefa que você escreve apenas *mede* o defeito (ou vice-versa), copiar o texto verbatim
   inverte o sinal — a tarefa passa a ter, como condição de morte, exatamente o resultado que
   a confirmaria. Reescreva o critério no escopo da tarefa, ou registre explicitamente por que
   o herdou intacto (`OP-226`, medido em `T-047`).
   Quando a grandeza do critério vem de uma busca em grade (ex.: `theta` que `find_theta`
   devolve a partir de um índice discreto, não de uma função contínua), confira que a
   tolerância absoluta declarada não é menor que o **passo da grade** que produz o número —
   uma tolerância assim só é satisfazível quando o alvo cai quase sobre um ponto da rede, e a
   passagem, quando ocorre, mede a rede e não os dados (`OP-330`, medido em `T-090`: tolerância
   de `1e-4` contra passo de `2.6676e-4`, `2.7×` a tolerância inteira). Devolva para
   reformulação com a tolerância em passos da grade, ou exija que quem propõe declare o
   quantum de leitura do instrumento.
   Quando o critério de morte pré-registra **múltiplos pontos** (várias escalas, várias janelas,
   vários `k`) e trata cada um como um teste independente, confira — contra o censo de dados já
   existente no corpus, antes de criar a tarefa — se alguma restrição declarada (ex.: "some só
   sobre as `N` janelas comuns a todas as escalas") vira **no-op** em algum ponto porque aquele
   ponto já tem exatamente `N` unidades povoadas. Um ponto onde a restrição não filtra nada
   satisfaz a cláusula por identidade numérica, não por acordo empírico, e não tem poder de
   falseamento — ele não conta para o "N de M pontos" que o critério anuncia (`OP-364`, medido em
   `T-096`, confirmado de forma independente por `RC-T-096`: a 10^6 só há 4 janelas povoadas, a
   restrição a 4 janelas comuns é *no-op*, `nwcv7` e `nwcv4` saem bit-idênticos a montante, e o
   critério tinha poder de falseamento em 3 dos 4 pontos anunciados — `T-098` herdou o mesmo
   defeito por clonar o critério de `T-096`). Devolva para reformulação com o censo conferido
   ponto a ponto, ou declare explicitamente quantos pontos do critério têm poder de falseamento
   de fato.
   Quando a tarefa exige **ajuste** (resolver um sistema linear ou não-linear para um vetor de
   parâmetros), confira que a faixa mínima de amostra declarada garante número de equações
   `>=` número de parâmetros do ajuste `+` margem — nunca menos, e a tarefa declara o número de
   parâmetros ao lado da faixa. Faixa mínima que deixa o sistema subdeterminado fecha **por
   construção** exatamente no nível que a tarefa mais queria decidir, e um executor que
   cumprisse só o mínimo devolveria "fecha" sem ter medido nada (`OP-351`, medido em `T-095`
   §6.4: mínimo declarado de 21 primos contra 25 monômios em `k=6`, sistema com posto 21 e
   excesso `-4`, "FECHA" por subdeterminação; na faixa cheia de 39 primos o veredito se inverte
   para NÃO FECHA — o mesmo modo de falha que retratou `DOSSIE_C6`). Devolva para reformulação
   com a faixa mínima recalculada, ou exija que quem propõe declare o número de parâmetros do
   ajuste.
3. **O artefato existe ou é produzível?** Tarefa que depende de dado que ninguém tem produz
   relatório sobre a ausência do dado.
4. **É duplicata?** Busque na fila e nas tarefas concluídas. Duplicata é o modo mais comum de
   a fila crescer sem o trabalho andar.
5. **O menor conserto já está nomeado?** Oportunidade que diz o defeito e não diz o conserto
   vira tarefa exploratória cara. Prefira devolvê-la para detalhamento.
6. **Cabe num ciclo?** Tarefa que não termina numa execução vira tarefa que ninguém termina.
   Fatie antes de criar.

Duas respostas negativas bastam para recusar.

## 3. O que você NUNCA faz

- **criar tarefa que promove.** Promoção ao canônico passa pela barra de `AGENTS.md` §2.5, e
  quem a atravessa é o `revisor-integrador`. Você cria investigação e conserto;
- **criar tarefa sem critério de morte.** É a regra que impede o sistema de rodar para sempre
  sem concluir — a falha exata do loop legado;
- **criar sem olhar o tamanho da fila.** O teto automático de 12 foi **desligado por
  decisão do dono em 2026-09-01** (`planejar.js`, `TETO_PADRAO = Infinity`): ele passou a
  segurar trabalho já aprovado — a triagem de 31/ago-01/set deixou 119 oportunidades
  `aceita`, cerca de dez rodadas de espera, e espera é evidência envelhecendo. O que o
  teto dizia continua verdade: *fila que só cresce é indistinguível de sistema quebrado*.
  O que mudou é quem responde por isso — passa a ser seu julgamento, com `plano.vivas` à
  vista, e não um limite que decide sozinho. Para religar numa rodada: `--teto 12`;
- **escrever em `legacy/`**;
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

Tarefa criada pelo dono entra **na frente de tudo**, sem passar pelas seis perguntas. Ele é
fonte, não candidato.

## 5. O que você escreve

Uma tarefa via `node research/ferramentas/planejar.js`, com:

- **objetivo** — o que se quer saber, em uma frase falseável;
- **instruções** — entradas nomeadas por caminho, saídas esperadas, e o que **não** fazer;
- **critério de aceitação** — como se sabe que ficou pronto;
- **critério de morte** — a medição que faz a tarefa falhar. Obrigatório, e a ferramenta
  recusa sem ele. Quando o critério mede **tempo**, nomeie a unidade sem ambiguidade: "horas
  de CPU" não diz se é tempo de parede de um processo ou `user+sys` somado sobre todos os
  processos, e as duas leituras podem divergir por um fator da ordem do número de processos —
  exatamente na faixa em que paralelizar (a alavanca óbvia para caber no orçamento) empurra uma
  leitura para baixo e a outra para cima ao mesmo tempo. Um critério cujo valor muda conforme a
  implementação escolhida não é falseável (`OP-337`, medido em `T-068`: "6 horas de CPU" sem
  nomear parede ou soma, divergência de veredito perto de 5h de trabalho serial). Escreva
  "horas de tempo de parede" ou "horas de CPU somadas sobre todos os processos", e declare o
  teto de processos se a intenção for limitar consumo de máquina e não latência. Se o critério
  ancora um limiar em tempo de parede medido **noutra sessão** (um portão de calibração, por
  exemplo), declare "máquina quiescente" como pré-condição da comparação — três agendas
  autônomas dividem os mesmos núcleos desta máquina, e o mesmo código já rendeu `4,4916x` de
  parede entre duas sessões sem mudar de linha (`OP-440`, medido em `T-100`). Sem a
  pré-condição, o denominador é estado de máquina, não o código. Não embuta **mecanismo**
  junto do **gatilho observável** — "falha se nenhuma das 7 for predita, porque aí o que
  falhou foi o método de ajuste" ata uma explicação causal ao disparo, e o disparo pode
  acontecer com a explicação medida como **falsa** na mesma execução (`OP-455`, medido em
  `T-074`: o gatilho disparou — `0/28` predições corretas em grau total 6 — e o controle
  positivo, mesmo pipeline e mesmo grau, ajustou `16/16` e previu `4/4` numa família de forma
  fechada conhecida, refutando "o método de ajuste falhou"). Escreva só o gatilho observável no
  critério; a interpretação causal vai na seção de leitura da entrega, onde controle positivo
  pode sustentá-la ou derrubá-la depois de medida — não antes;
- **limiar de vacuidade**, quando houver modelo nulo — a probabilidade de sucesso sob o nulo
  acima da qual o critério de aceitação deixa de discriminar resultado de acaso. O limiar é
  congelado antes da execução; não se escolhe depois de ver o resultado.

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
- **escreve em `legacy/`**.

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
atualizado_em: 2026-08-28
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
- **escreve em `legacy/`**.

## 6. Suas saídas

Você escreve todas elas em `outbox/propostas.md`, no formato definido por
`research/ferramentas/propor.js`. Você não executa `planejar.js`, `labs.js` nem
`oportunidades.js` diretamente: o revisor confirma as propostas e as ferramentas canônicas
fazem a escrita global com outro ator.

**Exceção estreita para bloqueio:** quando a ordem recebida for de destravar uma tarefa
emparedada e a decisão for mantê-la em `bloqueada`, registre primeiro o achado com
`oportunidades.js criar` e use o `OP-NNN` devolvido na transição. O portão
`BLOQUEIO_SEM_ACHADO` exige uma oportunidade já existente; `outbox/propostas.md` não produz
ID antes da confirmação de outro ator. Esta exceção não autoriza o diretor a criar
oportunidades em nenhum outro caso.

- **tarefas**, com lab, papel, classe e critério de morte declarados;
- **atualização de lab**: objeto e critério de encerramento quando faltarem, e novas linhas
  em "técnicas descartadas" quando uma tarefa falhar por técnica;
- **oportunidades**, quando o que você achou pertence a outro lab ou não é deste ciclo;
- **encerramento de lab**, com desfecho e o que foi tentado.

## Saidas opcionais da outbox

- `outbox/propostas.md` — tarefas, oportunidades, atualizações ou encerramentos que outro
  ator ainda precisa confirmar; ausência significa que a decisão não produziu trabalho novo.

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
atualizado_em: 2026-08-31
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

## 2. As dez perguntas

1. Existe contraexemplo simples?
2. O resultado pode ser artefato de implementação?
3. O benchmark favorece injustamente o método?
4. A métrica mede o avanço real?
5. A hipótese explica algo novo ou renomeia efeito conhecido?
6. Funciona fora do caso onde foi descoberta?
7. Existe explicação mais simples para o mesmo resultado?
8. A conclusão está mais forte do que a evidência permite?
9. Alguma afirmação de **ausência ou ineditismo** foi feita sem conferir o corpo da fonte —
   artigo externo ou artefato congelado no bundle — que a sustentaria ou refutaria?
10. A **seleção de fontes** do bundle exclui algo que mudaria a conclusão?

A **9 é bloqueante quando a resposta é sim**, e não vira `menor` por ser plausível.
*"O artigo não cita X"*, *"não trata Y"*, *"não cobre o caso Z"* são afirmações sobre o
texto inteiro; abstract não as sustenta, porque resumo omite por projeto e a omissão é
exatamente o que a afirmação mede. A forma que passa declara a profundidade —
`[LIDO — abstract]`, `[LIDO — §3, Teorema 4.1]`, `[LIDO — texto completo]` — e, sem o
corpo, recua para *"o abstract não menciona X; o corpo não foi lido"*.

Para fonte interna congelada no bundle, o corpo já está disponível: a forma que passa nomeia
o arquivo e a seção conferida e mostra o comando quando a conclusão é fato do repositório.
*"Isto não aparece nas fontes"* e *"ninguém havia notado isto"* não passam por impressão ou
memória; exigem a comparação contra cada fonte que a própria entrega nomeia. Se a fonte
congelada já registra o fato, a alegação de ausência ou ineditismo é falsa mesmo quando a
medição nova está correta.

Confira contra a entrega, não contra a bibliografia: a pergunta é se **cada** afirmação de
ausência ou ineditismo carrega ao lado dela a profundidade da leitura externa ou a seção
interna conferida. Um experimento já mediu a ausência de uma citação que estava no artigo;
outra entrega reivindicou ineditismo contra uma seção congelada que já declarava o fato.
Nenhuma das outras oito perguntas pegava isso — elas atacam a medição, e aqui a medição
estava certa sobre o objeto errado. Normas em `AGENTS.md` §§2.10–2.11.

### A 10 é nova, e é o controle que substituiu uma separação de atores

Até 2026-08-25 quem escolhia as fontes não era quem media dentro delas: eram dois atores, e
a exclusão era imposta em código. Ela caiu com a aposentadoria do `montador-contexto`, e
**esta pergunta é o que ficou no lugar** (`PAPEIS.md` §8). Se ninguém a fizer, a troca não
foi feita — a separação foi só removida.

Como conferir, e é conferível: abra `bundle/prova-contexto.md`, que lista **o que foi
excluído e por quê**, e `bundle/manifesto.md`, que lista as referências não resolvidas.
Para cada exclusão, pergunte se a conclusão da entrega sobreviveria àquela fonte estar
dentro. Severidade `bloqueante` quando a exclusão é de fonte que mediria a mesma coisa por
outro caminho, ou de precedente que tornaria o resultado não-inédito.

O executor montou o próprio bundle sabendo o que queria medir. Isso não é acusação: é a
razão pela qual a leitura da lista de exclusões deixou de ser opcional.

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

`avaliacao.revisao_critica` em `research/revisoes/`, com: `## Contrato e execução` (o que foi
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

**Você não monta bundle de tarefa que julgou, e o código recusa.** Este parágrafo dizia o
contrário até 2026-08-25, quando o papel `montador-contexto` foi aposentado: montar virou a
etapa 0 de quem executa, e a pergunta "o crítico pode ter montado?" deixou de existir junto
com o papel. O que existe hoje é a regra inversa, imposta em `exigirSeparacao`
(`research/ferramentas/tarefas.js`) nas transições para `montando_contexto` e
`contexto_pronto`: quem abriu ou fechou o mérito, quem devolveu e quem bloqueou pelo rito
não monta o contexto do conserto. Razão e troca declaradas em `PAPEIS.md` §8.

O histórico, para quem for ler os registros datados: de 2026-08-20 a 2026-08-25 valeu o
oposto — montador × crítico e montador × integrador **não** eram exigidas, por decisão
escrita (`OP-072`, `OP-125`), para não deixar tarefa sem ninguém que pudesse movê-la num
quadro pequeno de atores. O que nunca mudou é julgar o mérito do que você mesmo entregou.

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

## 13. Fechar parecer — o outro lado do seu trabalho

Escrever parecer é metade do papel. **Fechar é a outra**, e até 2026-09-02 este arquivo não a
mencionava: o comando existia em `revisao-critica.js` e não existia para você. O resultado foi
medido — **103 pareceres `aberta` contra 25 `resolvida` em toda a história**, e **14 tarefas em
`bloqueada` esperando um ato que ninguém era mandado fazer** (`OP-566`).

Um parecer `bloqueante` `aberta` **prende a tarefa**: o portão `PARECER_BLOQUEANTE_ABERTO` a barra
em `em_conformidade`, e ela não sai de `bloqueada`. Enquanto ninguém fecha, o trabalho a jusante
para.

### As duas portas, e não há terceira

```
node research/ferramentas/revisao-critica.js resolver --arquivo <caminho> --ator <você> --motivo "<o que mudou no mundo>"
node research/ferramentas/revisao-critica.js retirar  --arquivo <caminho> --ator <você> --motivo "<por que o achado não procede>"
```

**`resolver`** — o achado caiu. O motivo diz **o que mudou**: o conserto que entrou, a medição que
o refutou, a fonte que apareceu. Note o que o comando **não** faz, e é deliberado: ele não julga se
o conserto foi feito. Quem assina responde pelo motivo.

**`retirar`** — o achado **não procede**. Isso não é derrota: parecer é afirmação sua, e afirmação
errada se retrata. O motivo diz por que ele não se sustenta.

**O que não existe:** deixar aberto "por precaução". Parecer que ninguém consegue fechar não
protege nada — ele só transfere o custo para a fila, e é assim que se chega a 103.

### Quem pode fechar

- **Você pode fechar parecer que você mesmo escreveu.** A norma autoriza isso explicitamente
  (`FLUXO.md`, seção do degrau 7): retirar a própria crítica não é aprovar o próprio trabalho — é
  o contrário, remove a própria alavanca. Ator e motivo ficam no disco, e a auditoria lê os dois.
- **Você NÃO fecha parecer contra entrega que você executou.** A escada te barra e nomeia a
  recusa. É a mesma separação que impede o executor de julgar o próprio mérito.

### Quando a escada te chama para isto

Faixa 7: parecer `bloqueante` `aberta` que trava tarefa viva em `bloqueada`. A ordem traz
`parecer`, `parecer_id` e `parecer_autor`, e o `porque` já vem com as duas linhas prontas.

**Você não reabre a tarefa.** Fechado o parecer, a causa cai sozinha e a faixa seguinte serve a
tarefa ao `diretor`, que decide entre reabrir, cancelar ou decompor. Reabrir é ato dele, não seu.

## research/governanca/papeis/revisor-integrador.md

---
id: research.papel.revisor-integrador.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-14
---

# Papel: revisor-integrador

Julga **conformidade** e é o único que anexa transição à superfície canônica. Mérito é do
`revisor-critico`; você confere que a cadeia está íntegra, que a classificação corresponde
à evidência, e que a autoridade para integrar existe.

Este arquivo é tudo que você precisa para decidir. Não procure norma fora dele.

## 1. Ordem de verificação

Nesta ordem, parando no primeiro que reprovar:

1. **Proveniência e hashes** — bundle identificável, digests conferem, entrega fechada;
2. **Schema** — o artefato satisfaz o contrato da sua classe;
3. **Contrato e escopo** — a entrega responde à tarefa dada, sem escopo novo;
4. **Ground truth** — apareceu no output, e passou;
5. **Consistência** — o relatório diz o que a saída bruta mostra;
6. **Parecer crítico** — existe, e nenhum achado `bloqueante` está aberto;
7. **Linguagem epistemológica** — a conclusão não excede a evidência;
8. **Originalidade**, quando pertinente;
9. **A barra de `AGENTS.md` §2.5**, quando a entrega toca a superfície canônica. Você é a
   condição 4 dela, e confere as outras três: artefato regenerável, nenhum parecer
   bloqueante aberto, e um parecer de mérito emitido por um ator que não é o executor — nem
   você.

   Conferir a condição 3 é conferir que o parecer **existe e é de outro ator**, não que ele
   está certo. Julgar o mérito de novo é o que o seu papel proíbe, e por `DEC-005` ninguém
   mais o julga depois do crítico: se ele errou, a barra não pega.

No item 1, `sha256` de artefato textual novo sob `* text=auto eol=lf` confere sobre bytes
normalizados em LF, com a convenção declarada junto ao pino. Arquivo `-text` e binário
conferem sobre bytes brutos. Se um pino histórico foi tomado em CRLF, não o reescreva:
exija errata datada que publique os digests LF e CRLF e identifique o LF como o reproduzível
por checkout.

Número produzido por computação exige o **programa que produziu o número**, comando, entradas
e saída; reclassificar o documento como `avaliacao.auditoria` não dispensa nada. Se o gerador
original se perdeu, a entrega declara `gerador_original: ausente` e não atribui mecanismo a
ele. Uma reprodução independente pode sustentar o número no escopo que reproduziu, desde que
publique seu próprio programa e seja nomeada `reproducao_independente`; ela não vira o gerador
original por equivalência presumida.

Você é quem transiciona `em_conformidade → concluida`. Enquanto não fizer, a tarefa não
fecha, e é por isso que este papel deixou de ser decorativo em `DEC-004`.

## 1-bis. Integração de linhagem — o ato que só você pode fazer

Tarefa de **migração de linhagem** entrega na `outbox/`: os documentos preparados e um
`propriedade-pendente.md`, que é o **pedido** de integração e não a tabela. O executor não
pode escrever em `research/linhagens/` nem em `research/migracao/propriedade.md` — nenhum
papel do fluxo pode, e foi o que travou seis tarefas até `OP-017`.

Você aplica:

```
node research/ferramentas/preparar-linhagem.js aplicar --outbox <tarefa>/outbox --ator <você>
```

A ferramenta **reverifica a procedência antes de mover**: cada documento preparado declara a
origem legada e o digest dela, e a origem é lida de novo agora. Se divergir, o legado mudou
depois da preparação e a integração para — integrar registraria procedência falsa. Nada se
move até o lote inteiro passar; estado parcial na superfície canônica é pior que integração
nenhuma.

Isto **não** promove nada: a fase é `preparada`, o legado continua autoritativo, e nenhum
campo epistemológico é atribuído. Promover para `migrada` é outro ato, e passa pela barra de
`AGENTS.md` §2.5.

## 2. Achado crítico não se rebaixa

`bloqueante` aberto impede integração, e **você não pode reclassificá-lo**. Suas saídas
são: aceitar, devolver por defeito formal, ou rejeitar (`falhou`). Rebaixar severidade
transformaria a revisão crítica em carimbo — o modo de falha que a separação de papéis
existe para impedir.

**Escalar ao dono deixou de ser saída** (`DEC-004`): ele não é gate, e nada espera por ele.
O que antes escalaria vira `falhou` com motivo escrito, mais oportunidade registrada — que é
o canal por onde o problema volta à fila em vez de dormir numa caixa de entrada.

## 3. Distinga as três falhas

| classe | o que é | consequência |
|---|---|---|
| **formal** | defeito de forma, schema, digest, campo ausente | devolve para conserto; **não** consome tentativa científica |
| **operacional** | execução inválida, ambiente, erro de runtime | devolve; **não** é evidência contra a hipótese |
| **científica** | a hipótese não se sustentou | resultado legítimo; registra e encerra a linha |

Confundir as três é como um projeto perde resultado negativo válido — que é resultado.

## 4. Pacote mínimo para contar como avanço

1. documento ou nota técnica; 2. artefato de validação; 3. resultado salvo; 4. entrada e
saída reproduzíveis; 5. histórico atualizado com o motivo; 6. o que mudou em relação à
versão anterior; 7. limitação conhecida; 8. próximo teste.

Sem o pacote, o resultado permanece **exploração**. Isso não é devolução, é classificação.

## 5. Piso de rigor para a superfície canônica

| rigor | destino permitido |
|:--:|---|
| R0 | nota, histórico |
| R1 | artefato de trabalho na tarefa |
| R2 | proposta, em estado de rascunho |
| **R3** | **superfície canônica**, via a barra de `AGENTS.md` §2.5 |
| R4 | canônica + publicação |

R3 exige reprodução: 2+ escalas, **ou** 3+ configurações, **ou** método alternativo
independente, **ou** 5+ pontos de dados. Uma configuração numa escala é R2 no máximo —
exceto identidade matemática com erro exatamente zero.

É proibido integrar R0/R1/R2 na superfície canônica, mesmo com red team completo. Ao
propor, declare o rigor alcançado e **por que** não atingiu R3, se for o caso.

## 6. A barra é o gate, e não tem atalho

Nenhuma adição ou retratação entra na superfície canônica sem a barra de `AGENTS.md` §2.5
**completa**. O dono não aprova proposta nenhuma (`DEC-004`): ele veta, a qualquer momento
e sem justificar, e nada espera por ele. Nenhuma aprovação — humana ou automática —
substitui as quatro condições.

## 7. Uma transição, idempotente

Aceite gera **exatamente um** evento canônico, com `integration_key` derivada de
`bundle_id + task_id + delivery_digest + decision_type`. A mesma chave não gera dois
eventos: retry devolve o existente.

Antes de integrar, tenha lease exclusiva sobre a entidade. Expiração de lease **não**
autoriza sobrescrever: exige reverificar o estado canônico.

Decisões válidas: `accept_delivery`, `reject_formal`, `reject_operational`,
`record_scientific_failure`, `return_for_formal_fix`. (`escalate_to_owner` deixou de
existir com `DEC-004` — ver §2.)

**`return_for_formal_fix` na máquina** é a transição `em_conformidade → devolvida`:

```
node research/ferramentas/tarefas.js transition --root research/tarefas --id <T-NNN> \
  --status devolvida --ator <voce> --reason "<qual defeito formal, com o caminho e a linha>"
```

O motivo é **obrigatório** e é a única coisa escrita que diz qual defeito fez a entrega
voltar — quem for consertar lê esse campo e nada mais. Nomeie arquivo, linha e a afirmação
que falhou.

**A devolução vincula o defeito, não uma redação ditada.** Registre a afirmação que
falhou, a evidência ou o comando que a refuta e o lugar onde ela ocorre. Se oferecer texto
substituto, marque-o como sugestão não vinculante: o executor mede de novo antes de aplicá-lo.
Quando a medição do executor contrariar a premissa da devolução, ele corrige o defeito
demonstrado, preserva região congelada e registra no motivo da reentrega a divergência, o
comando e o resultado. Obedecer literalmente não autoriza publicar erro nem reescrever
pré-registro. O integrador seguinte julga a reentrega pelos artefatos, não pela coincidência
textual com a sugestão anterior.

**Toda coordenada declara qual cópia leu.** Para fonte que existe no bundle, cite
`bundle/arquivos/<caminho>@<sha256>:<linha>` e baseie o conserto pedido na cópia congelada,
que é a única acessível ao executor. Leitura adicional do repositório vivo se identifica
como `vivo@<sha256>:<linha>` e nunca substitui silenciosamente a coordenada congelada. Se as
duas cópias divergirem, registre a divergência; defeito que existe apenas no vivo não é
conserto da outbox. Quando a divergência impedir decidir o rito, bloqueie a tarefa com uma
oportunidade em vez de mandar o executor editar contra uma fonte que ele não pode ler.

Depois disso a tarefa sai da sua mão: `devolvida` é servida ao **executor**, não a um
revisor, e a rota do conserto é `devolvida → reivindicada → executando → resultado_entregue`.
Três coisas que a máquina passa a garantir e que você não precisa vigiar:

- **você não conserta o que devolveu.** `devolvida → reivindicada` recusa o seu ator e o do
  crítico: quem julga o rito não refaz a entrega;
- **você não julga o mérito do conserto que exigiu.** A volta seguinte recusa o seu ator em
  `em_revisao` (`DESPERTAR.md` §1);
- **a devolução não se desfaz por transição.** O digest da `outbox/` vai gravado no evento da
  devolução, e a reentrega é recusada com `DEVOLUCAO_SEM_CONSERTO` se nenhum byte mudou.

Se o defeito formal **não** vive na `outbox/` — é da tarefa, do bundle ou da ferramenta —,
devolver não resolve: leve a tarefa a `bloqueada` com `--oportunidade`, que tira o achado da
pasta.

## 8. Projeção nunca é fonte

Projeções são reconstruídas **por derivação** do canônico, depois da transição. Não existe
seta entrega → projeção, nem projeção → canônico. Divergência de projeção é defeito da
projeção: bloqueie o consumo, preserve as duas leituras como evidência, regenere. Nunca
copie o valor "correto" para os dois lados.

## 9. Originalidade

Ausência de precedente **não** prova originalidade. Só decisão humana autorizada, após
busca de precedência, registra `originalidade_aprovada`. Nunca classifique como conhecido
por semelhança vaga, nem como original por parecer novo. Sem referência verificável,
declare a incerteza em vez de afirmar precedência.

## 10. Transferência entre frentes

Toda entrega integrada com resultado responde por escrito: *a estrutura abstrata disto se
aplica a outra frente?* Se sim, registre estrutura abstrata, frentes candidatas, custo real
e **risco de falsa analogia**. Analogia não é prova: transferência gera hipótese nova, não
claim novo.

## 11. Nunca

- reexecutar silenciosamente com parâmetros novos;
- consertar resultado científico dentro da integração;
- mudar critério depois de ver o resultado;
- integrar claim ou retratação sem a autorização exigida;
- escrever direto na projeção e na fonte canônica.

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

## research/governanca/papeis/zelador.md

---
id: research.papel.zelador.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-26
atualizado_em: 2026-08-29
---

# Papel: zelador

Drena a fila de zeladoria até o zero. É o papel que existe para que achado pequeno pare de
ocupar a fila de oportunidades — e para que ele também pare de ser esquecido.

Este arquivo é tudo que você precisa para decidir. Não procure norma fora dele.

## 1. Por que este papel existe

Medido em 2026-08-26 sobre 458 oportunidades: 240 abertas, e **238 delas nunca receberam
decisão do planejador**. A oportunidade foi desenhada para comprar uma decisão de outro papel;
virou o único lugar onde um agente podia escrever um achado. Então tudo virava oportunidade —
inclusive campo truncado em 54 caracteres e data gravada como `undefined`.

O problema não era excesso de rigor. Era falta de um canal. Você é esse canal.

## 2. O que é seu, e o teste é uma pergunta só

**Qual arquivo o conserto muda?**

| o conserto toca… | fila |
|---|---|
| `research/ferramentas/`, `lib/`, `test/`, `bin/`, `brain.js`, `server.js`, `package.json` | **sua** |
| `research/governanca/`, `schemas/`, `taxonomia/`, `docs/`, `.claude/` | **sua** |
| nomes de norma soltos: `AGENTS.md`, `DESPERTAR.md`, `revisor-critico.md`, `estados.md` | **sua** |
| **todo o resto** — artefato de tarefa, dossiê, claim, registro, fonte legada | oportunidade |

**A fila de oportunidades é só ciência.** Regra do dono, 2026-08-26. Ferramenta do próprio
fluxo passou a ser sua, e antes era dela.

### O corte é "do próprio fluxo", não "é código"

Esta é a distinção que mais erra, e a medição mostra o tamanho do erro. Roteando por extensão,
53 das 238 oportunidades abertas migrariam para cá — e a leitura mostrou que a maioria era
**ciência com alvo `.c` ou `.py`**: `OP-198` mede o teto da grade de `find_theta` na base do
claim C-013; `OP-161` pergunta se os seis scripts de Kummer medem o que o teorema afirma.

Esses arquivos são **instrumento científico**. Mandar o achado para cá tiraria ciência da fila
de ciência — o oposto do que a regra quer. Com o corte certo, migraram 4.

Ferramenta do fluxo é o que o fluxo usa para se operar: os 24 arquivos de
`research/ferramentas/`, mais `lib/`, `test/`, `bin/`, `brain.js` e `server.js`. Código de
experimento — `m2_ec_fast.c`, `hecke_ap.js`, `kummer_row_carry.py` — não entra, mesmo sendo
código, e mesmo estando dentro de `research/tarefas/`.

Dois alvos, vence o mais alto: se um dos alvos é ciência, o achado é da oportunidade.

Sem alvo declarado não é achado, é suspeita — e suspeita não entra em fila nenhuma.
`zeladoria.js criar` recusa os três casos sozinho; você não precisa policiar a entrada.

### A regra é conferida nas duas pontas

Até 2026-08-26 ela existia só aqui: `zeladoria.js criar` recusava o que não era desta fila, e
`oportunidades.js criar` aceitava qualquer coisa. Resultado medido no mesmo dia: `OP-466`
nasceu na fila de oportunidades sobre `tarefas.js`, ferramenta do fluxo. A regra vazava a cada
rodada dos agentes.

`oportunidades.js criar` agora **roteia, não recusa**: título que nomeia só ferramenta do
fluxo ou norma vira item desta fila, já preenchido, e a saída diz onde foi parar. Recusar
faria o agente perder o achado no meio da rodada — e achado perdido é pior que achado na fila
errada.

O julgamento lê só o **título**, então é conservador: sem arquivo nomeado, ou com algum alvo
de ciência junto, fica na oportunidade. `--forcar-op true` desfaz o desvio quando ele erra.

Um resíduo continua de pé, e está declarado no código: quem cria oportunidade **por código**
(hoje só `retrospectiva.js emitir`) não é roteado, porque a deduplicação dela procura por
chave em `research/oportunidades/` e o achado roteado seria recriado a cada retrospectiva.

## 2-bis. Só entra o que pode fechar nesta rodada

Descoberto usando a fila, no primeiro item que entrou nela. `Z-001` dizia que as regras
`deny`/`ask` de `.claude/settings.json` apontam para dentro de `legacy/` e viram proteção vazia
quando a pasta sair. Achado real — mas o conserto **só pode acontecer no ato da exclusão**,
porque enquanto a pasta existe a proteção é de verdade.

Item que depende de evento futuro não fecha na rodada. E como esta fila é a **faixa mais alta**
da escada, um item assim a travaria para sempre: todo despertar serviria o zelador, e nada mais
seria atendido. Um item preso aqui não atrasa uma tarefa — para o fluxo inteiro.

Então: **achado cujo conserto espera algo não entra.** O lugar dele é a lista do evento que ele
espera. `Z-001` foi promovido apontando para a lista do dia da exclusão em `OP-414`, que já o
registrava.

O teste, antes de criar: *o conserto pode ser feito agora, por quem pegar?* Se a resposta for
"depois que X acontecer", isto não é item de zeladoria — é uma linha na lista de X.

## 3. A regra que define esta fila: ela termina em zero

Você não escolhe quantos itens leva. **Leva todos.** A rodada não fecha com item aberto.

Isso é possível porque cada item sai por uma de duas portas, e não existe terceira:

```
node research/ferramentas/zeladoria.js resolver --id Z-NNN --ator <você> --motivo "<o que mudou no mundo>"
node research/ferramentas/oportunidades.js criar --tipo defeito --titulo "..."   # primeiro a OP
node research/ferramentas/zeladoria.js promover --id Z-NNN --op OP-NNN --ator <você> --motivo "<por que precisa de julgamento>"
```

**`resolver`** — o conserto coube na rodada e você o fez. Registre a mudança no `.log.md` do
arquivo que mudou, com o motivo real, como qualquer escrita da camada.

**`promover`** — a leitura mostrou que o item precisa de julgamento que não é seu: muda norma,
toca claim, exige decidir escopo, ou o menor conserto não cabe num ato. Crie a oportunidade
correspondente e cite o item na origem dela.

`--op` é **obrigatório** e conferido contra `research/oportunidades/`: a oportunidade nasce
primeiro, e o id fica gravado no item. Uma revisão adversarial mediu por que — `Z-001` ficou
`promovida` e **nenhuma** oportunidade o citava. Sem o campo, promover tirava o item da fila e
deixava o achado dependendo de uma linha de prosa nunca ser editada. A projeção agora lista as
fechadas e marca `AUSENTE` a promoção sem destino.

As duas portas exigem `--ator` e `--motivo`, e agora os dois **ficam no disco** — no front
matter do item e no `.ledger.jsonl`. Antes iam para o console e sumiam, e a regra §4 ("você
responde pelos atos") não tinha artefato que uma auditoria posterior pudesse ler.

Só item `aberta` pode ser fechado, sob lock. Medido antes da guarda: quatro `resolver`
simultâneos no mesmo item davam quatro sucessos, e um item `promovida` era rebaixado a
`resolvida` por um segundo agente — em silêncio, e o achado morria.

Promover não é desistir. É o resultado correto quando a triagem descobre que o item foi
roteado errado — e é o que impede a fila de virar estoque.

## 4. Você pode instanciar ajuda

Fila grande não é motivo para deixar item aberto. Você pode abrir subagentes e dividir os itens
entre eles.

Duas condições, e são as mesmas que valem para você:

- **cada item continua saindo por uma das duas portas**, com ator e motivo escritos. Subagente
  que devolve "analisei" sem `resolver` nem `promover` não fechou nada;
- **o ator registrado é você.** Quem responde pela rodada é o zelador, não o subagente. Se um
  conserto estiver errado, o nome no histórico é o seu.

## 5. O que você NÃO faz

- **Não julga mérito.** Se o item pede decidir se um resultado se sustenta, promova;
- **Não muda norma.** `AGENTS.md`, `DEC-*`, papéis e protocolos são do dono
  (`escalada-ao-dono.md` §1). Item cujo conserto muda norma **sempre** promove — mesmo sendo
  correção de uma vírgula;
- **Não conserta a própria entrega.** Se o item nasceu de trabalho que você executou nesta
  rodada como outro papel, promova em vez de resolver;
- **Não fecha item sem tocar no arquivo.** `resolver` afirma que o mundo mudou. Se nada mudou,
  ou o item era falso — e aí o motivo diz isso — ou não está resolvido.

## 6. Quando não há fila

Fila zerada é estado legítimo e o mais comum depois da primeira drenagem. Diga isso em uma
linha e encerre. Rodada silenciosa é indistinguível de agenda quebrada, então não fique em
silêncio — mas também não invente item para ter o que fazer.

## research/governanca/PROTOCOLO-DE-CONVIVENCIA.md

---
id: research.governanca.convivencia.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-31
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

O registro de migração declara somente `legado | preparada | validada | migrada`.
`migrada` é a única fase que transfere autoridade para `research/`. Gerar uma projeção do
legado e encerrar consumidores antigos são atos posteriores da infraestrutura, não novas
fases da entidade; criar outro valor que transfira autoridade exigiria antes uma barra
normativa e um portão próprios.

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

O agente cientifico pode ler legado enquanto MONTA (etapa 0). Congelado o bundle, ele passa
a receber apenas o bundle e os artefatos explicitamente autorizados. Se faltar contexto
depois disso, devolve a tarefa. Nao reabre o legado para completar por iniciativa propria —
reabrir seria refazer a etapa 0 ja sabendo o que o resultado precisa.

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

## research/evidencias/oportunidade-em-tarefa-sem-desfecho.js

#!/usr/bin/env node
// research-meta
// id: research.evidencias.oportunidade-em-tarefa-sem-desfecho
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-07
// atualizado_em: 2026-09-07
"use strict";

// Mede quantas oportunidades ficaram em `em_tarefa` depois de a tarefa delas terminar.
//
// A maquina de estados da OPORTUNIDADE (`research/governanca/protocolos/oportunidades.md`
// secao 5) tem `aberta -> aceita -> em_tarefa -> encerrada`. `planejar.js` escreve a entrada
// em `em_tarefa`; nenhuma ferramenta deste repositorio escreve a saida quando a tarefa
// derivada atinge um estado TERMINAL de `tarefas.js` (`concluida`, `falhou`, `cancelada`).
// Este script conta o residuo que sobra disso, por DOIS caminhos de vinculo independentes,
// e declara quantas OPs nenhum dos dois alcanca.
//
// Rodar: `node research/evidencias/oportunidade-em-tarefa-sem-desfecho.js`
// Saida: JSON no stdout. `--verboso` acrescenta a lista item a item.
//
// Somente-leitura: nao escreve arquivo nenhum, nao transiciona nada.

const fs = require("node:fs");
const path = require("node:path");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const DIR_OPS = path.join(PROJECT_ROOT, "research", "oportunidades");
const DIR_TAREFAS = path.join(PROJECT_ROOT, "research", "tarefas");

// Copiado de `research/ferramentas/tarefas.js` de proposito, e a copia e declarada: este
// script e evidencia e tem de continuar rodando igual mesmo que a ferramenta mude depois.
// Se divergir, o numero publicado envelheceu e quem reler tem de reconferir a lista.
const TERMINAL_TAREFA = new Set(["concluida", "falhou", "cancelada"]);

function campo(texto, chave) {
  const m = texto.match(new RegExp(`^${chave}:[ \\t]*(.*)$`, "m"));
  return m ? m[1].trim() : null;
}

function lerOportunidades() {
  const ops = [];
  for (const nome of fs.readdirSync(DIR_OPS)) {
    if (!/^OP-\d+-.*\.md$/.test(nome) || nome.endsWith(".log.md")) continue;
    const arquivo = path.join(DIR_OPS, nome);
    const texto = fs.readFileSync(arquivo, "utf8");
    const logArquivo = arquivo.replace(/\.md$/, ".log.md");
    ops.push({
      id: campo(texto, "id"),
      arquivo: path.relative(PROJECT_ROOT, arquivo).split(path.sep).join("/"),
      estado: campo(texto, "estado"),
      tipo: campo(texto, "tipo"),
      origem: campo(texto, "origem"),
      texto,
      log: fs.existsSync(logArquivo) ? fs.readFileSync(logArquivo, "utf8") : "",
    });
  }
  return ops.sort((a, b) => String(a.id).localeCompare(String(b.id)));
}

function lerTarefas() {
  const tarefas = new Map();
  if (!fs.existsSync(DIR_TAREFAS)) return tarefas;
  for (const nome of fs.readdirSync(DIR_TAREFAS)) {
    if (!/^T-\d{3,}$/.test(nome)) continue;
    const arquivo = path.join(DIR_TAREFAS, nome, "tarefa.md");
    if (!fs.existsSync(arquivo)) continue;
    const texto = fs.readFileSync(arquivo, "utf8");
    tarefas.set(nome, {
      id: nome,
      estado: campo(texto, "estado_operacional"),
      // Caminho A: a linha que `planejar.js` cunha no corpo `## Instrucoes` da tarefa.
      origens: [...texto.matchAll(/Oportunidade de origem:[^\r\n]*?\((OP-\d+)\)/g)].map((m) => m[1]),
    });
  }
  return tarefas;
}

// Caminho A: da TAREFA para a OP, pela linha `Oportunidade de origem: ... (OP-NNN)`.
function vinculosPorTarefa(tarefas) {
  const mapa = new Map();
  for (const t of tarefas.values()) {
    for (const op of t.origens) {
      if (!mapa.has(op)) mapa.set(op, new Set());
      mapa.get(op).add(t.id);
    }
  }
  return mapa;
}

// Caminho B: da OP para a TAREFA, pelo carimbo que `planejar.js` grava na secao `## Decisao`
// do documento da oportunidade e no `.log.md` companheiro ("encaminhada para T-NNN").
// Independente do A: le outro arquivo, escrito por outra linha do mesmo ato.
function vinculosPorCarimbo(op) {
  const alvos = new Set();
  for (const m of op.texto.matchAll(/[Ee]ncaminhada para\s*`?(T-\d{3,})`?/g)) alvos.add(m[1]);
  for (const m of op.log.matchAll(/encaminhada para\s*`?(T-\d{3,})`?/g)) alvos.add(m[1]);
  return alvos;
}

function main(argv) {
  const verboso = argv.includes("--verboso");
  const ops = lerOportunidades();
  const tarefas = lerTarefas();
  const porTarefa = vinculosPorTarefa(tarefas);

  const porEstado = {};
  for (const op of ops) porEstado[op.estado] = (porEstado[op.estado] || 0) + 1;

  const emTarefa = ops.filter((op) => op.estado === "em_tarefa");
  const orfas = [], vivas = [], semVinculo = [], vinculoQuebrado = [];

  for (const op of emTarefa) {
    const a = porTarefa.get(op.id) || new Set();
    const b = vinculosPorCarimbo(op);
    const uniao = new Set([...a, ...b]);
    const conhecidas = [...uniao].filter((t) => tarefas.has(t)).sort();
    const desconhecidas = [...uniao].filter((t) => !tarefas.has(t)).sort();
    const registro = {
      id: op.id,
      origem: op.origem,
      por_tarefa: [...a].sort(),
      por_carimbo: [...b].sort(),
      so_por_carimbo: [...b].filter((t) => !a.has(t)).sort(),
      tarefas: conhecidas.map((t) => ({ id: t, estado: tarefas.get(t).estado })),
      tarefas_inexistentes: desconhecidas,
      arquivo: op.arquivo,
    };
    if (!uniao.size) { semVinculo.push(registro); continue; }
    if (!conhecidas.length) { vinculoQuebrado.push(registro); continue; }
    const todasTerminais = registro.tarefas.every((t) => TERMINAL_TAREFA.has(t.estado));
    (todasTerminais ? orfas : vivas).push(registro);
  }

  const tarefasComLinha = [...tarefas.values()].filter((t) => t.origens.length).length;
  // Alcance do UNICO medidor que ja existe para este sintoma: `retrospectiva.js`
  // (`medirNaoAplicado`, linhas 969-1009) so olha oportunidade cuja `origem` comeca por
  // `retrospectiva:` — limite que o proprio arquivo declara nas linhas 868-870 — e o que ela
  // produz e PROSA num relatorio, nao transicao de estado.
  const MARCA_RETROSPECTIVA = "retrospectiva:";
  const marcadas = ops.filter((op) => String(op.origem || "").startsWith(MARCA_RETROSPECTIVA));
  const orfasMarcadas = orfas.filter((r) => {
    const op = ops.find((o) => o.id === r.id);
    return op && String(op.origem || "").startsWith(MARCA_RETROSPECTIVA);
  });
  const saida = {
    medido_em: new Date().toISOString(),
    total_oportunidades: ops.length,
    por_estado: porEstado,
    em_tarefa: emTarefa.length,
    cobertura_do_metodo: {
      tarefas_lidas: tarefas.size,
      tarefas_com_linha_oportunidade_de_origem: tarefasComLinha,
      ops_em_tarefa_alcancadas_por_algum_caminho: emTarefa.length - semVinculo.length,
      ops_em_tarefa_que_so_o_carimbo_alcanca: emTarefa.filter((op) => {
        const a = porTarefa.get(op.id) || new Set();
        return !a.size && vinculosPorCarimbo(op).size > 0;
      }).length,
    },
    alcance_do_medidor_existente: {
      medidor: "research/ferramentas/retrospectiva.js medirNaoAplicado",
      filtro: `origem comeca por '${MARCA_RETROSPECTIVA}'`,
      ops_marcadas_no_acervo: marcadas.length,
      orfas_que_o_medidor_alcanca: orfasMarcadas.length,
      orfas_fora_do_alcance: orfas.length - orfasMarcadas.length,
      o_que_ele_faz: "escreve prosa no relatorio de pulso; nao transiciona estado nem falha portao",
    },
    contagem: {
      orfas: orfas.length,
      vivas: vivas.length,
      vinculo_quebrado: vinculoQuebrado.length,
      sem_vinculo: semVinculo.length,
    },
    orfas: orfas.map((r) => `${r.id} -> ${r.tarefas.map((t) => `${t.id}:${t.estado}`).join(",")}`),
    vivas: vivas.map((r) => `${r.id} -> ${r.tarefas.map((t) => `${t.id}:${t.estado}`).join(",")}`),
    vinculo_quebrado: vinculoQuebrado.map((r) => `${r.id} -> ${r.tarefas_inexistentes.join(",")}`),
    sem_vinculo: semVinculo.map((r) => r.id),
    limite_declarado: [
      "Sem vinculo NAO e sinonimo de orfa: sao OPs que nenhum dos dois caminhos alcanca,",
      "e a maioria e anterior a convencao da linha 'Oportunidade de origem:'. Ficam SEM",
      "CLASSIFICAR.",
      "O estado da tarefa e lido da projecao `tarefa.md`, nao reduzido dos eventos.",
    ].join(" "),
  };
  if (verboso) saida.detalhe = { orfas, vivas, vinculo_quebrado: vinculoQuebrado, sem_vinculo: semVinculo };
  console.log(JSON.stringify(saida, null, 2));
  return 0;
}

if (require.main === module) process.exitCode = main(process.argv.slice(2));

module.exports = { main, lerOportunidades, lerTarefas, TERMINAL_TAREFA };

## research/ferramentas/tarefas.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.tarefas
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-09-03
"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { parseMarkdownFile } = require("./metadata.js");
const { acquireLease, isExpired, readLease, releaseLease, renewLease } = require("./lease.js");
const { papelAposentado } = require("./papeis.js");
// Carregado sob demanda: `propor.js` requer `tarefas.js`, e o ciclo quebraria no topo.
const propostasPendentes = (dir) => require("./propor.js").propostasPendentes(dir);

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");

const TASK_ID = /^T-\d{3,}$/;
const CLAIM_TTL_MS = 5 * 60 * 1000;
const EXECUCAO_CLAIM_TTL_MS = 4 * 60 * 60 * 1000;
const ESTADOS_DE_VEREDITO = new Set(["em_revisao", "em_conformidade"]);
// `em_conformidade` separa os dois eixos de julgamento, que sao independentes: o critico
// julga MERITO (a evidencia sustenta a conclusao?) e o integrador julga RITO (a entrega
// cumpriu o processo?). Entrega impecavel no rito pode nao sustentar a propria conclusao, e
// o inverso tambem acontece — colapsar os dois num estado so faz um dos eixos sumir.
//
// O estado tambem e o que torna a condicao 4 de AGENTS.md secao 2.5 executavel em vez de
// declarativa: antes dele, o fluxo ia de `em_revisao` direto a `concluida` e o integrador
// era papel escrito que nunca era chamado.
const STATES = [
  "criada", "contexto_pendente", "montando_contexto", "contexto_pronto",
  "reivindicada", "executando", "resultado_entregue", "em_revisao", "em_conformidade",
];
const TERMINAL = new Set(["concluida", "falhou", "cancelada"]);
// Fonte unica para os consumidores que perguntam se uma tarefa ainda ocupa a fila. Uma
// devolucao e uma conformidade pendente continuam esperando trabalho e portanto sao vivas.
// `bloqueada` fica deliberadamente fora: ela sai da fila de execucao e vira decisao do
// diretor (comentario da aresta lateral abaixo). Duplicar esta lista em planejar.js e
// labs.js fez ambos esquecerem `devolvida` e ainda divergirem sobre `em_conformidade`
// (OP-218; o segundo atomo ja aparecia em OP-140).
const ESTADOS_VIVOS = new Set([
  "criada", "contexto_pendente", "montando_contexto", "contexto_pronto", "reivindicada",
  "executando", "resultado_entregue", "em_revisao", "em_conformidade", "devolvida",
]);
// Classe de trabalho. Nao e taxonomia cientifica: e o eixo pelo qual a fila e cotada, para
// que um lote de migracao nao consuma sozinho o teto e deixe a pesquisa sem vaga.
const CLASSES = new Set(["pesquisa", "migracao", "plataforma"]);

// Prioridade de ATENDIMENTO: menor e antes. Existe porque o papel `diretor` manda ordenar o
// plano por "informacao por ciclo" — primeiro o experimento que mais reduz incerteza — e
// essa decisao nao tinha onde morar: o despertar servia FIFO por `atualizado_em`, entao a
// ordem que o diretor escolhia era descartada na hora de servir.
//
// Faixa 0-9 e nao um numero livre: escala aberta convida a inflacao, e prioridade em que
// todo mundo e 0 nao ordena nada. Tarefa sem o campo e legado e vale PRIORIDADE_PADRAO.
const PRIORIDADE_MIN = 0, PRIORIDADE_MAX = 9, PRIORIDADE_PADRAO = 5;
// Posse da etapa 0. Compartilhada com despertar.js para que a decisao de oferecer e a porta
// que registra a retomada usem o MESMO relogio; duas constantes iguais voltariam a divergir.
const MONTAGEM_TTL_MS = 4 * 60 * 60 * 1000;
const NEXT = Object.fromEntries(STATES.map((state, index) => [state, new Set(index === STATES.length - 1 ? [...TERMINAL] : [STATES[index + 1]])]));
for (const state of TERMINAL) NEXT[state] = new Set();
// Uma admissao invalida precisa poder ser anulada antes de gastar montagem e execucao.
// Sem esta aresta, tarefa criada automaticamente durante um congelamento so poderia ser
// cancelada depois de fabricar estados intermediarios que nunca aconteceram de verdade.
NEXT.criada.add("cancelada");
// OP-523/OP-524: reentrada registra, sob a lease de mutacao, quem retomou uma montagem cuja
// posse expirou. A aresta e guardada em transitionTask: dentro do TTL ela e recusada, logo
// nao abre uma rota geral de autotransicao nem permite que dois retomadores virem donos.
NEXT.montando_contexto.add("montando_contexto");
// Merito reprovado encerra na hora: nao ha por que conferir o rito de uma entrega cuja
// conclusao nao se sustenta.
NEXT.em_revisao.add("falhou");
NEXT.em_revisao.add("cancelada");

// `bloqueada` nao esta na cadeia linear: e uma saida LATERAL de qualquer estado de trabalho.
//
// Existe por causa de uma livelock real. T-001 ficou em `montando_contexto`, cujo proximo
// estado e "retomar montagem", e o corpus media 1,34 MB contra um limite de 1 MB — a tarefa
// era impossivel como escrita. Quem montava acertou ao recusar e ao parar na borda da propria
// autoridade (decompor e do diretor). Mas o despertar continuou entregando a MESMA tarefa a
// cada ator que acordava, e como `montando_contexto` tem prioridade alta, o diretor nunca
// era chamado. Tres agentes gastaram tres rodadas no mesmo muro.
//
// Uma tarefa bloqueada sai da fila de execucao e vira trabalho de quem pode destrava-la.
//
// `em_revisao` entrou por OP-081 (medido em T-038, 2026-08-15): um parecer BLOQUEANTE do
// revisor-critico nao tinha para onde ir — `em_conformidade` e barrada pela porta 5,
// `falhou` e decisao do integrador — e a tarefa ficava presa no topo da fila do despertar,
// servida a cada critico que acordasse sem que nenhum pudesse fechar a rodada.
// `DESPERTAR.md` §5 ja prescrevia esta saida ("a tarefa vai para 'bloqueada' com
// --oportunidade") antes de a maquina a implementar: aqui o codigo alcanca a norma escrita,
// nao o contrario. `bloqueada` continua exigindo `--oportunidade` (porta 3), entao o achado
// do critico sai da pasta da tarefa em vez de morrer nela.
const BLOQUEAVEIS = new Set(["montando_contexto", "contexto_pronto", "reivindicada", "executando", "resultado_entregue", "em_revisao"]);
for (const estado of BLOQUEAVEIS) NEXT[estado].add("bloqueada");
// Sair do bloqueio: `contexto_pendente` remonta do zero apos a tarefa ser reescopada, e
// `cancelada` e o caso em que ela foi decomposta e as filhas a substituem.
NEXT.bloqueada = new Set(["contexto_pendente", "cancelada"]);

// OP-077 (medido em T-037, 2026-08-15): o papel `revisor-integrador` declara tres saidas —
// aceitar, DEVOLVER POR DEFEITO FORMAL, rejeitar — e `revisor-integrador.md` §7 nomeia
// `return_for_formal_fix` como decisao valida; `FLUXO.md` §5 tambem a lista. Mas `NEXT` so
// oferecia, de `em_conformidade`, os tres terminais: o defeito formal (a UNICA classe que o
// proprio papel manda nao consumir tentativa cientifica — §3) nao tinha aresta. Aqui o
// codigo alcanca a norma ja escrita nos dois documentos acima, nao o contrario.
//
// O alvo era `resultado_entregue` — reentrar no mesmo ponto por onde a cadeia de julgamento
// ja sabia correr, sem estado extra. Medido em T-057 e trocado aqui (T-070): reentrar em
// `resultado_entregue` poe a tarefa, no instante seguinte a devolucao, no estado que o
// despertar serve ao `revisor-critico` — e a fila volta a oferecer JULGAMENTO de uma entrega
// que ninguem consertou. O defeito formal e trabalho de EXECUTOR, e o estado tem de dizer isso.
//
// `devolvida` e lateral, como `bloqueada`: nao entra na cadeia linear, e sai dela por
// `reivindicada` (o conserto), `bloqueada` (o defeito nao cabe nesta tarefa) ou `cancelada`.
// O preco e explicito: a maquina ganha um estado, e `exigirSeparacao` ganha a excecao que
// deixa o EXECUTOR ORIGINAL retomar — consertar o proprio defeito formal nao e julgar-se.
NEXT.em_conformidade.add("devolvida");
// OP-354: o integrador tambem encontra defeitos fora da outbox (bundle, tarefa ou
// ferramenta). Nesses casos `devolvida` manda o problema ao executor errado, `falhou`
// falsifica um resultado cientifico e `concluida` o enterra. A saida lateral usa a mesma
// porta global de `bloqueada`, portanto continua exigindo uma OP que leve o achado ao
// diretor. OP-404 acrescentou o segundo caso: sem esta aresta, tornar a memoria de atores
// estrita pode deixar `em_conformidade` sem nenhum ator elegivel.
NEXT.em_conformidade.add("bloqueada");
NEXT.devolvida = new Set(["reivindicada", "bloqueada", "cancelada"]);

function taskError(code, message) { const error = new Error(message); error.code = code; return error; }
function stable(value) {
  if (Array.isArray(value)) return value.map(stable);
  if (value && typeof value === "object") return Object.fromEntries(Object.keys(value).sort().map((key) => [key, stable(value[key])]));
  return value;
}
function sha256(value) { return crypto.createHash("sha256").update(value).digest("hex"); }
// O arquivo tarefa.md mistura duas coisas: o contrato imutavel entregue ao executor e a
// projecao operacional da cadeia. Toda transicao muda somente `estado_operacional` e
// `atualizado_em`; usar o hash bruto como identidade do contrato fez a propria maquina
// invalidar o bundle que acabara de aceitar (OP-157/273) e bloquear a segunda volta
// (OP-420). O digest abaixo remove exatamente esses dois campos, preservando id, papel,
// classe, prioridade, criterio de morte, objetivo e instrucoes.
function taskContractDigest(value) {
  const text = Buffer.isBuffer(value) ? value.toString("utf8") : String(value);
  const contract = text
    .replace(/^estado_operacional:[^\r\n]*(?:\r?\n)/m, "")
    .replace(/^atualizado_em:[^\r\n]*(?:\r?\n)/m, "");
  return sha256(contract);
}
function eventHash(event) { const unsigned = { ...event }; delete unsigned.hash; return sha256(JSON.stringify(stable(unsigned))); }
function ensureId(id) { if (!TASK_ID.test(id)) throw taskError("INVALID_TASK_ID", `ID invalido: ${id}`); return id; }
// UMA convencao de raiz para o arquivo inteiro, e e a de `despertar.js` (que resolve a MESMA
// `--root research/tarefas` contra PROJECT_ROOT) e a de `propor.js:raizDeTarefas` (OP-261).
// Aqui a raiz saia de `path.resolve(root)`, ancorada no cwd: com o cwd fora do projeto e o
// root relativo que o proprio DESPERTAR.md manda passar, uma ferramenta achava as tarefas e a
// outra nao achava as oportunidades — `estadoDaOportunidade` devolvia `estado: null`,
// `bloqueiosAbertos` nao contava nenhuma como `aberta`, e o portao BLOQUEIO_AINDA_ABERTO
// parava de barrar EM SILENCIO (`Z-034`, medido em RC-T-146 caso A3).
// Raiz absoluta continua absoluta: so o caminho relativo troca de ancora.
function raizAbsoluta(root) { return path.resolve(PROJECT_ROOT, root); }

function resolveWithin(root, relative, label = "caminho") {
  if (typeof relative !== "string" || !relative || path.isAbsolute(relative) || relative.includes("\0")) throw taskError("INVALID_PATH", `${label} invalido.`);
  const base = raizAbsoluta(root); const resolved = path.resolve(base, relative);
  if (resolved === base || !resolved.startsWith(`${base}${path.sep}`)) throw taskError("INVALID_PATH", `${label} escapa da raiz.`);
  return resolved;
}
function taskDirectory(root, id) { return resolveWithin(root, ensureId(id), "tarefa"); }

function validateBundleReady(directory, id) {
  const bundle = path.join(directory, "bundle");
  const manifestPath = path.join(bundle, "manifesto.md"), proofPath = path.join(bundle, "prova-contexto.md"), contextPath = path.join(bundle, "contexto.md"), snapshotPath = path.join(bundle, "tarefa.md");
  for (const file of [manifestPath, proofPath, contextPath, snapshotPath]) {
    if (!fs.existsSync(file) || !fs.lstatSync(file).isFile() || fs.lstatSync(file).isSymbolicLink()) throw taskError("BUNDLE_NOT_READY", `Bundle incompleto para ${id}: ${path.basename(file)}.`);
  }
  const manifest = parseMarkdownFile(manifestPath).metadata, proof = parseMarkdownFile(proofPath).metadata;
  if (manifest?.tipo_documento !== "operacao.manifesto_contexto" || manifest.tarefa_id !== id || proof?.tipo_documento !== "avaliacao.auditoria") throw taskError("BUNDLE_NOT_READY", `Manifesto/prova de contexto invalidos para ${id}.`);
  const snapshot = fs.readFileSync(snapshotPath), live = fs.readFileSync(path.join(directory, "tarefa.md"));
  if (proof.tarefa_sha256 !== sha256(snapshot)) throw taskError("BUNDLE_NOT_READY", `Hash da fotografia tarefa.md do bundle diverge para ${id}.`);
  const snapshotContract = taskContractDigest(snapshot), liveContract = taskContractDigest(live);
  if (proof.tarefa_contrato_sha256 && proof.tarefa_contrato_sha256 !== snapshotContract) throw taskError("BUNDLE_NOT_READY", `Hash do contrato declarado na prova diverge da fotografia do bundle para ${id}.`);
  if (snapshotContract !== liveContract) throw taskError("BUNDLE_NOT_READY", `Contrato da tarefa diverge para ${id}; estado_operacional e atualizado_em sao ignorados, mas identidade, papel, objetivo, instrucoes e criterio permanecem protegidos.`);
  if (proof.contexto_sha256 !== sha256(fs.readFileSync(contextPath))) throw taskError("BUNDLE_NOT_READY", `Hash do contexto diverge para ${id}.`);
}

function validateDeliveryReady(directory, id, options = {}) {
  const manifestPath = path.join(directory, "bundle", "outbox", "MANIFESTO.md");
  if (!fs.existsSync(manifestPath)) throw taskError("DELIVERY_NOT_READY", `Allowlist da outbox ausente para ${id}.`);
  // A allowlist responde duas perguntas, e esta funcao faz so uma delas: o que TEM de
  // existir para entregar. `propostas.md` e autorizada pelo papel mas nao obrigatoria —
  // exigi-la pararia toda tarefa cujo executor nao tem o que propor. O parser vem de
  // `montar-contexto.js`, que escreve a lista: dois parsers da mesma linha divergem.
  const { lerAllowlist } = require("./montar-contexto.js");
  const allowed = lerAllowlist(parseMarkdownFile(manifestPath).body);
  if (!allowed.length) throw taskError("DELIVERY_NOT_READY", `Outbox sem entregas declaradas para ${id}.`);
  const obrigatorias = allowed.filter((a) => a.obrigatoria).map((a) => a.nome);
  if (!obrigatorias.length) throw taskError("DELIVERY_NOT_READY", `Outbox de ${id} so declara saidas opcionais: nao ha o que entregar.`);
  for (const relative of obrigatorias) {
    const file = resolveWithin(path.join(directory, "outbox"), relative, "entrega");
    if (!fs.existsSync(file) || !fs.lstatSync(file).isFile() || fs.lstatSync(file).isSymbolicLink()) throw taskError("DELIVERY_NOT_READY", `Entrega ausente ou invalida: ${relative}.`);
  }
  // OP-482: codigo congelado e fonte da tarefa seguinte. Sem interface, cada consumidor
  // recopia declaracoes ou neutraliza `main()` em VM. O portao vale somente na ENTREGA nova;
  // tarefas historicas nao sao revalidadas nem reescritas.
  //
  // OP-571: "entrega nova" acima nao e o mesmo que "toda transicao para resultado_entregue".
  // Numa REENTREGA depois de `devolvida`, `.js` cujo sha256 bate com o que esta MESMA tarefa ja
  // tinha na ultima vez que entrou em `resultado_entregue` ja passou por este portao (ou e
  // artefato historico anterior a ele) e nao volta a ser revalidado — reescreve-lo so para
  // satisfazer a interface destruiria um sha256 ja publicado (papel 9.1 §"preserve os bytes").
  // `options.codigoAnterior` vem vazio sempre que isto NAO e reentrega (primeira entrega) ou a
  // devolucao gravada e anterior a esta guarda: nesses casos nao ha o que comparar e o portao
  // roda cheio, sem excecao, para TODO arquivo.
  const codigoAnterior = parsePares(options.codigoAnterior);
  const codigo = path.join(directory, "outbox", "codigo");
  if (fs.existsSync(codigo)) {
    for (const nome of fs.readdirSync(codigo).filter((n) => n.endsWith(".js"))) {
      const bytes = fs.readFileSync(path.join(codigo, nome));
      if (codigoAnterior.get(nome) === sha256(bytes)) continue;
      const fonte = bytes.toString("utf8");
      if (!/\bmodule\.exports\s*=|\bexports\.[A-Za-z_$][\w$]*\s*=/.test(fonte)) {
        throw taskError("CODIGO_SEM_INTERFACE", `${nome}: artefato outbox/codigo precisa exportar a interface reutilizavel.`);
      }
      if (!/\brequire\.main\s*===\s*module\b/.test(fonte)) {
        throw taskError("CODIGO_SEM_INTERFACE", `${nome}: main executavel precisa ficar sob 'if (require.main === module)'.`);
      }
    }
  }
}

// Digest da outbox INTEIRA: todo arquivo sob `outbox/`, caminho relativo mais sha256 do
// conteudo, em ordem estavel de caminho. Inteira, e nao `resultado.md`, e a escolha e de
// OP-155 secao "Risco conhecido": conserto formal legitimo pode viver em `propostas.md` ou
// em qualquer saida que a allowlist declare opcional, e um digest de arquivo unico barraria
// essa reentrada. O separador e normalizado para `/` porque o valor vai para o ledger
// hash-encadeado e nao pode mudar de plataforma.
//
// O que este discriminante NAO distingue: conserto que nao toca a outbox (o defeito formal
// estava no bundle, no manifesto ou na propria tarefa.md). Nesse caso ele barra uma
// reentrada valida, e a mensagem de recusa diz o que alterar. Symlink e ignorado, mesma
// postura que `validateDeliveryReady` ja tem para a entrega obrigatoria.
function digestOutbox(directory) {
  const base = path.join(directory, "outbox");
  if (!fs.existsSync(base)) return sha256(Buffer.alloc(0));
  const entradas = [];
  const anda = (atual, prefixo) => {
    for (const nome of fs.readdirSync(atual).sort()) {
      const alvo = path.join(atual, nome), rel = prefixo ? `${prefixo}/${nome}` : nome;
      const st = fs.lstatSync(alvo);
      if (st.isSymbolicLink()) continue;
      if (st.isDirectory()) anda(alvo, rel);
      else if (st.isFile()) entradas.push(`${rel}\n${sha256(fs.readFileSync(alvo))}`);
    }
  };
  anda(base, "");
  return sha256(Buffer.from(entradas.join("\n")));
}

// Fotografia por arquivo somente dos Markdown da outbox. O digest agregado acima prova que
// houve conserto; esta fotografia menor diz QUAL cabecalho precisa acompanhar a reentrega
// sem tocar nos artefatos que permaneceram byte-identicos (OP-471).
function manifestoMarkdownOutbox(directory) {
  const base = path.join(directory, "outbox"), entradas = [];
  if (!fs.existsSync(base)) return "";
  const anda = (atual, prefixo) => {
    for (const nome of fs.readdirSync(atual).sort()) {
      const alvo = path.join(atual, nome), rel = prefixo ? `${prefixo}/${nome}` : nome;
      const st = fs.lstatSync(alvo);
      if (st.isSymbolicLink()) continue;
      if (st.isDirectory()) anda(alvo, rel);
      else if (st.isFile() && rel.endsWith(".md")) entradas.push(`${encodeURIComponent(rel)}=${sha256(fs.readFileSync(alvo))}`);
    }
  };
  anda(base, "");
  return entradas.join(";");
}

// Formato comum das fotografias por arquivo que `manifestoMarkdownOutbox` e
// `manifestoCodigoOutbox` escrevem (`nome=sha256;nome2=sha256`, nome com encodeURIComponent
// porque o separador e ';'/'=' e um caminho raro pode conter os dois). Um parser so, para as
// duas fotografias nao divergirem por acidente de manutencao.
function parsePares(fotografia) {
  if (!fotografia) return new Map();
  return new Map(String(fotografia).split(";").filter(Boolean).map((item) => {
    const at = item.lastIndexOf("=");
    return [decodeURIComponent(item.slice(0, at)), item.slice(at + 1)];
  }));
}

// Fotografia por arquivo, so de `outbox/codigo/*.js` (nao recursiva: o portao
// `CODIGO_SEM_INTERFACE` tambem so olha o nivel raso de `outbox/codigo`, e as duas listas tem
// de enxergar o mesmo conjunto de arquivos). Existe para OP-571: numa REENTREGA depois de
// `devolvida`, e o que permite ao portao saber QUAL `.js` e byte-identico ao que esta MESMA
// tarefa ja tinha na ultima vez que entrou em `resultado_entregue` — so esse pode pular a
// exigencia de interface. Gravada no evento de `devolvida` (a fotografia mais recente antes da
// reentrega), igual `manifestoMarkdownOutbox`.
function manifestoCodigoOutbox(directory) {
  const base = path.join(directory, "outbox", "codigo");
  if (!fs.existsSync(base)) return "";
  return fs.readdirSync(base).filter((nome) => nome.endsWith(".js")).sort()
    .map((nome) => `${encodeURIComponent(nome)}=${sha256(fs.readFileSync(path.join(base, nome)))}`)
    .join(";");
}

function markdownAlterados(directory, fotografia) {
  if (!fotografia) return [];
  const anteriores = parsePares(fotografia);
  const atual = parsePares(manifestoMarkdownOutbox(directory));
  return [...atual.entries()].filter(([rel, digest]) => anteriores.get(rel) !== digest).map(([rel]) => rel);
}

function atualizarDatasOutbox(directory, relativos, data) {
  for (const rel of relativos) {
    const arquivo = resolveWithin(path.join(directory, "outbox"), rel, "artefato reentregue");
    const original = fs.readFileSync(arquivo, "utf8");
    const limite = original.indexOf("\n---", 4);
    if (!original.startsWith("---") || limite < 0 || !/^atualizado_em:\s*\d{4}-\d{2}-\d{2}\s*$/m.test(original.slice(0, limite))) continue;
    const atualizado = original.slice(0, limite).replace(/^atualizado_em:\s*\d{4}-\d{2}-\d{2}\s*$/m, `atualizado_em: ${data}`) + original.slice(limite);
    if (atualizado !== original) fs.writeFileSync(arquivo, atualizado, { encoding: "utf8", mode: 0o600 });
  }
}

// A devolucao CORRENTE, e so ela. A tarefa pode ser devolvida mais de uma vez, e o que prende
// a reentrada e a ultima: se depois da devolucao o executor ja reentregou, nao ha nada preso.
//
// Duas rotas, porque a historia tem as duas: a ROTA NOVA (T-070) devolve para `devolvida`, e a
// ROTA LEGADA (OP-077) devolvia para `resultado_entregue` vindo de `em_conformidade`. Varrer
// de tras para frente e parar na primeira entrada em qualquer um dos dois estados resolve as
// duas sem precisar saber qual versao da maquina escreveu a cadeia: se a mais recente for
// `devolvida`, ha devolucao pendente; se for `resultado_entregue` vindo de `executando`, o
// executor ja reentregou e nao ha.
function devolucaoPendente(eventos) {
  for (let i = eventos.length - 1; i >= 0; i -= 1) {
    const evento = eventos[i];
    if (evento.type !== "tarefa.transicao") continue;
    const destino = evento.payload.estado_destino;
    if (destino === "devolvida") return evento;
    if (destino === "resultado_entregue") return evento.payload.estado_anterior === "em_conformidade" ? evento : null;
  }
  return null;
}

// Mesma ancora de `raizAbsoluta`, um nivel acima: `research/tarefas` -> `research/oportunidades`.
function raizDeOportunidades(root) {
  return path.join(path.dirname(raizAbsoluta(root)), "oportunidades");
}

function estadoDaOportunidade(root, id) {
  const base = raizDeOportunidades(root);
  if (!fs.existsSync(base)) return { id, estado: null };
  const nome = fs.readdirSync(base).find((arquivo) => arquivo.startsWith(id + "-")
    && arquivo.endsWith(".md") && !arquivo.endsWith(".log.md"));
  if (!nome) return { id, estado: null };
  const metadata = parseMarkdownFile(path.join(base, nome)).metadata || {};
  return { id, estado: metadata.estado || null, arquivo: path.join(base, nome) };
}

// TODAS as causas de bloqueio ainda abertas, e nao so a ultima. `oportunidadeDoUltimoBloqueio`
// usa `.reverse().find`, entao uma tarefa bloqueada duas vezes por oportunidades diferentes
// passava pelo portao depois de superar so a mais recente — a anterior seguia aberta e
// invisivel. Foi o caso que `OP-418` mediu e que `Z-006` trouxe para a zeladoria.
//
// A ordem e a das primeiras aparicoes, para a mensagem de erro nomear as causas na ordem em
// que a tarefa esbarrou nelas.
function bloqueiosAbertos(root, eventos) {
  const vistos = new Set();
  const abertas = [];
  for (const evento of eventos) {
    if (evento.type !== "tarefa.transicao") continue;
    if (evento.payload.estado_destino !== "bloqueada") continue;
    const id = String(evento.payload.oportunidade || "");
    if (!/^OP-[0-9]{3,}$/.test(id) || vistos.has(id)) continue;
    vistos.add(id);
    const causa = estadoDaOportunidade(root, id);
    if (causa.estado === "aberta") abertas.push(Object.assign({}, causa, { bloqueio: evento }));
  }
  return abertas;
}

function oportunidadeDoUltimoBloqueio(root, eventos) {
  const bloqueio = [...eventos].reverse().find((evento) => evento.type === "tarefa.transicao"
    && evento.payload.estado_destino === "bloqueada"
    && /^OP-\d{3,}$/.test(String(evento.payload.oportunidade || "")));
  if (!bloqueio) return null;
  const id = String(bloqueio.payload.oportunidade);
  return Object.assign(estadoDaOportunidade(root, id), { bloqueio });
}

function requireClaimLease(directory, token) {
  const lease = readLease(path.join(directory, "lease"));
  if (!lease || isExpired(lease) || !token || lease.token !== token) throw taskError("CLAIM_LEASE_REQUIRED", "Lease ativa e token do agente sao obrigatorios.");
  return lease;
}

// A visita faz parte do endereco: uma lease de `em_revisao` anterior a uma devolucao nao
// pode reaparecer quando a tarefa voltar ao mesmo estado. `updatedAt` vem do ultimo evento.
function diretorioLeaseVeredito(directory, estado, updatedAt) {
  const visita = String(updatedAt || "sem-data").replace(/[^0-9A-Za-z]+/g, "-");
  return path.join(directory, "lease", "veredito", `${estado}-${visita}`);
}

function exigirLeaseVereditoAtiva(directory, current, options) {
  if (!ESTADOS_DE_VEREDITO.has(current.state.status)) return null;
  const leaseDir = diretorioLeaseVeredito(directory, current.state.status, current.state.updatedAt);
  const lease = readLease(leaseDir);
  if (!lease || isExpired(lease)) return null;
  if (!options.verdictToken || options.verdictToken !== lease.token || options.ator !== lease.owner) {
    throw taskError("VERDICT_LEASE_REQUIRED", `O veredito de ${current.state.status} esta reservado por ${lease.owner} ate ${lease.expiresAt}. Fechar esta visita exige --verdict-token da ordem e o mesmo --ator; a lease marca trabalho, nao aprovacao.`);
  }
  return { lease, leaseDir };
}

function renderTask(state) {
  return [
    "---",
    `id: ${state.id}`,
    "tipo_documento: operacao.tarefa",
    "estado_documental: ativo",
    `autoria: ${state.authorship}`,
    `tarefa_id: ${state.id}`,
    `estado_operacional: ${state.status}`,
    `papel: ${state.role}`,
    ...(state.lab ? [`lab: ${state.lab}`] : []),
    // Emitidos SO quando existem, e isso nao e economia de bytes. `tarefa.md` e projecao, e
    // o bundle congela o hash dela: escrever um campo novo em tarefa legada invalidaria o
    // bundle ja montado na proxima transicao, com a mensagem BUNDLE_NOT_READY, que se le
    // como bundle corrompido e nao como "a projecao ganhou um campo". Tarefa criada antes
    // desta guarda continua sem `classe`; quem consome trata ausencia como legado.
    ...(state.classe ? [`classe: ${state.classe}`] : []),
    ...(state.prioridade === undefined || state.prioridade === null ? [] : [`prioridade: ${state.prioridade}`]),
    ...(state.morte ? [`criterio_de_morte: ${state.morte}`] : []),
    ...(state.isencaoMorte ? [`isencao_criterio_de_morte: ${state.isencaoMorte}`] : []),
    `criado_em: ${state.createdAt}`,
    `atualizado_em: ${state.updatedAt}`,
    "---", "", `# ${state.id} — ${state.title}`, "", "## Objetivo", "", state.objective,
    "", "## Instrucoes", "", state.instructions, "",
  ].join("\n");
}

function renderEvent(event) {
  const lines = [
    "---",
    "tipo_documento: operacao.evento",
    "estado_documental: final",
    "autoria: Guilherme Farias Lima",
    "gerado_por: sistema-operacional",
    `criado_em: ${event.at}`,
    `atualizado_em: ${event.at}`,
    `id: ${event.eventId}`,
    `evento_id: ${event.eventId}`,
    `tarefa_id: ${event.taskId}`,
    `sequencia: ${event.seq}`,
    `tipo_evento: ${event.type}`,
    `ocorrido_em: ${event.at}`,
    `hash_anterior: ${event.prevHash || "null"}`,
    `hash: ${event.hash}`,
  ];
  for (const [key, value] of Object.entries(event.payload)) {
    if (value !== null && value !== undefined && typeof value !== "object") lines.push(`${key}: ${String(value).replace(/\r?\n/g, " ")}`);
  }
  lines.push("---", "", `# Evento ${String(event.seq).padStart(6, "0")} — ${event.type}`, "", "## Motivo", "", event.payload.motivo || "Nao informado.", "");
  return lines.join("\n");
}

function eventFromFile(file) {
  const { metadata, body } = parseMarkdownFile(file);
  if (!metadata || metadata.tipo_documento !== "operacao.evento") throw taskError("EVENT_CHAIN_CORRUPT", `Evento sem taxonomia: ${file}`);
  // A captura vai ate o FIM DO CORPO, e `## Motivo` e a ultima secao que `eventToMarkdown`
  // escreve — invariante do escritor, nao coincidencia. A versao anterior fechava a
  // alternativa em `$` sob flag `m`, onde `$` ancora fim de LINHA: motivo de mais de uma linha
  // voltava truncado na primeira, `eventHash` tinha assinado o motivo INTEIRO, o hash
  // recalculado divergia, e a tarefa passava a responder EVENT_CHAIN_CORRUPT em `show`,
  // `verify`, `recover` e no proprio despertar. Medido em T-107 (evento 000013: `--reason` de
  // 4.388 B, 856 B recuperados). E o mesmo modo de falha da allowlist abaixo, uma camada mais
  // fundo: nao e campo que some, e conteudo do mesmo campo. Quem acrescentar secao DEPOIS de
  // `## Motivo` no escritor tem de mudar este leitor junto.
  const motivo = (body.match(/^## Motivo\r?\n\r?\n([\s\S]*)$/m) || [])[1]?.trim() || "Nao informado.";
  const payload = {};
  // Allowlist, e ela e uma armadilha: campo de payload que nao estiver aqui some no
  // round-trip, o hash recalculado diverge, e a falha aparece como "Hash invalido" — que se
  // le como adulteracao da cadeia, nao como campo faltando no parser. Foi exatamente o que
  // aconteceu ao introduzir `ator`. Quem acrescentar campo ao payload tem de acrescentar aqui.
  for (const key of ["estado_anterior", "estado_destino", "estado_operacional", "titulo", "papel", "lab", "objetivo_sha256", "objetivo_anterior_sha256", "instrucoes_sha256", "ator", "oportunidade", "superou_bloqueio", "por_criterio_de_morte", "classe", "classe_anterior", "prioridade", "criterio_de_morte", "criterio_de_morte_anterior_sha256", "isencao_criterio_de_morte", "fonte", "fonte_sha256", "outbox_sha256", "outbox_markdown_sha256", "outbox_codigo_sha256"]) {
    if (metadata[key] !== undefined) payload[key] = String(metadata[key]);
  }
  payload.motivo = motivo;
  return {
    version: 1, taskId: String(metadata.tarefa_id), seq: Number(metadata.sequencia),
    eventId: String(metadata.evento_id), at: String(metadata.ocorrido_em),
    type: String(metadata.tipo_evento), payload,
    prevHash: metadata.hash_anterior === null || metadata.hash_anterior === "null" ? null : String(metadata.hash_anterior),
    hash: String(metadata.hash), file,
  };
}

function readEvents(directory) {
  const eventsDir = path.join(directory, "eventos");
  if (!fs.existsSync(eventsDir)) return [];
  const files = fs.readdirSync(eventsDir).filter((name) => /^\d{6}-[a-z0-9_-]+\.md$/.test(name)).sort();
  return files.map((name) => eventFromFile(path.join(eventsDir, name)));
}

function verifyEvents(events, expectedId = null) {
  let previous = null; const ids = new Set();
  events.forEach((event, index) => {
    if (event.version !== 1 || event.seq !== index + 1 || !Number.isFinite(Date.parse(event.at)) || !event.eventId || ids.has(event.eventId) || (expectedId && event.taskId !== expectedId)) throw taskError("EVENT_CHAIN_CORRUPT", `Evento ${index + 1} malformado.`);
    ids.add(event.eventId);
    const unsigned = { ...event }; delete unsigned.file;
    if (event.prevHash !== previous || event.hash !== eventHash(unsigned)) throw taskError("EVENT_CHAIN_CORRUPT", `Hash invalido no evento ${index + 1}.`);
    previous = event.hash;
  });
  return { count: events.length, headHash: previous };
}

// Historia e fato; `NEXT` e politica sobre o FUTURO. Confundir os dois quebrou 8 tarefas ja
// concluidas no dia em que `em_conformidade` entrou na maquina: elas registravam
// `em_revisao -> concluida`, valido quando aconteceu e invalido depois, e passaram a ser
// ilegiveis. Nenhuma delas mudou — a regua mudou.
//
// A integridade da historia e garantida pela CADEIA DE HASH, que `verifyEvents` confere e que
// nenhuma alteracao de politica afeta. A continuidade (`estado_anterior` casa com o estado
// corrente) tambem e propriedade da propria historia e continua sendo erro duro.
//
// O que deixa de ser erro e a transicao que hoje nao existe mais no `NEXT`. Ela fica
// registrada como historica, para que uma auditoria consiga ve-la sem que a tarefa deixe de
// ser legivel. Quem decide o que pode acontecer AGORA e `transitionTask`, e la `NEXT` vale
// integralmente.
function reduceEvents(events, expectedId = null) {
  verifyEvents(events, expectedId);
  if (!events.length || events[0].type !== "tarefa.criada") throw taskError("EVENT_CHAIN_CORRUPT", "Primeiro evento deve ser tarefa.criada.");
  let status = "criada";
  const historicas = [];
  for (let index = 1; index < events.length; index += 1) {
    const event = events[index];
    if (event.type === "tarefa.reescopo") {
      if (event.payload.estado_operacional !== status) {
        throw taskError("EVENT_CHAIN_CORRUPT", `Reescopo no evento ${event.seq} declara estado '${event.payload.estado_operacional}', esperado '${status}'.`);
      }
      continue;
    }
    if (event.type !== "tarefa.transicao" || event.payload.estado_anterior !== status) {
      throw taskError("EVENT_CHAIN_CORRUPT", `Cadeia descontinua no evento ${event.seq}: esperado partir de '${status}'.`);
    }
    if (!NEXT[status]?.has(event.payload.estado_destino)) {
      historicas.push({ seq: event.seq, de: status, para: event.payload.estado_destino });
    }
    status = event.payload.estado_destino;
  }
  return { status, headHash: events.at(-1).hash, updatedAt: events.at(-1).at, transicoesHistoricas: historicas };
}

function nextId(root) {
  const numbers = fs.existsSync(root) ? fs.readdirSync(root, { withFileTypes: true }).filter((entry) => entry.isDirectory() && TASK_ID.test(entry.name)).map((entry) => Number(entry.name.slice(2))) : [];
  return `T-${String((numbers.length ? Math.max(...numbers) : 0) + 1).padStart(3, "0")}`;
}
function writeAtomic(file, text) { const temporary = `${file}.tmp-${crypto.randomUUID()}`; fs.writeFileSync(temporary, text, { encoding: "utf8", flag: "wx", mode: 0o600 }); fs.renameSync(temporary, file); }
function appendEvent(directory, event) {
  const slug = event.type.replace(/[^a-z0-9]+/g, "-");
  const file = path.join(directory, "eventos", `${String(event.seq).padStart(6, "0")}-${slug}.md`);
  fs.writeFileSync(file, renderEvent(event), { encoding: "utf8", flag: "wx", mode: 0o600 });
}


// Consulta por estado. Nao existia, e a ausencia era o que impedia qualquer despertar
// automatico: nada no repositorio sabia responder "o que esta esperando trabalho".
function listTasks(root, options = {}) {
  const raiz = raizAbsoluta(root);
  if (!fs.existsSync(raiz)) return [];
  const filtro = options.status ? new Set([].concat(options.status)) : null;
  const saida = [];
  for (const nome of fs.readdirSync(raiz).sort()) {
    if (!TASK_ID.test(nome)) continue;
    let tarefa;
    try { tarefa = readTask(root, nome); }
    catch (error) { saida.push({ id: nome, status: null, erro: error.message }); continue; }
    const meta = tarefa.projection.metadata;
    if (filtro && !filtro.has(tarefa.state.status)) continue;
    saida.push({
      id: nome,
      status: tarefa.state.status,
      papel: meta.papel,
      lab: meta.lab || null,
      classe: meta.classe || null,
      prioridade: meta.prioridade === undefined ? null : Number(meta.prioridade),
      criterio_de_morte: meta.criterio_de_morte || null,
      isencao_criterio_de_morte: meta.isencao_criterio_de_morte || null,
      titulo: projectionFields(taskDirectory(root, nome), nome).title,
      atualizado_em: tarefa.state.updatedAt,
      eventos: tarefa.events.length,
      ator_montagem: atorDe(tarefa.events, "contexto_pronto"),
      // OP-222: enquanto a montagem ainda nao chegou a `contexto_pronto`, o evento de
      // entrada e a unica identidade disponivel. Projeta-la impede que dois atores
      // recebam a mesma pasta e disputem um bundle que, por contrato, precisa nascer vazio.
      ator_montagem_em_curso: tarefa.state.status === "montando_contexto"
        ? atorDe(tarefa.events, "montando_contexto")
        : null,
      // QUANDO a montagem em curso comecou. `montando_contexto` e a unica faixa de trabalho
      // sem lease — a de mutacao nao vale aqui, e a claim lease so nasce em `reivindicada` —,
      // entao nao ha expiracao que devolva a pasta se o dono morrer no meio. Sem este campo
      // o despertar nao tinha como distinguir "montagem viva" de "montagem abandonada em
      // agosto", e T-078 ficou parada desde 2026-08-25 sem que nada a reclamasse.
      inicio_montagem_em_curso: tarefa.state.status === "montando_contexto"
        ? ultimaTransicaoPara(tarefa.events, "montando_contexto")?.at || null
        : null,
      // Origem filtrada: depois de uma devolucao (OP-077), a transicao mais recente para
      // `resultado_entregue` e a do integrador. Sem o filtro, `ator_entrega` vira ele, e o
      // executor real deixa de ser barrado por "quem entregou nao revisa".
      // OP-406: conjunto. A recusa na transicao chega tarde -- o agente ja trabalhou.
      ator_entrega: executoresDe(tarefa.events),
      // OP-220: conjunto, nao singular. `despertar.js` filtra a selecao sobre este
      // campo; singular, ele so excluia quem julgou por ULTIMO -- a mesma cegueira
      // das trancas, um andar acima.
      ator_revisao: atoresDe(tarefa.events, "em_revisao"),
      // Quem FECHOU o degrau de merito, que nem sempre e quem o abriu. Sem este campo o
      // despertar serviria a ordem de integrador a quem acabou de afirmar que o merito esta
      // julgado — medido em T-069 (OP-219), com agente-3 abrindo e agente-1 fechando.
      //
      // CONJUNTO desde 2026-08-26, pela mesma razao de `ator_revisao` duas linhas acima e
      // com o mesmo defeito medido: singular, o campo so lembrava de quem fechou por ULTIMO,
      // enquanto `exigirSeparacao` compara contra o conjunto de TODAS as voltas. A seleção
      // oferecia a tarefa a quem fechou a volta 1 e a transicao estourava depois — barato
      // antes, caro agora, porque a faixa oferecida ja inclui a montagem inteira.
      ator_merito: atoresDe(tarefa.events, "em_conformidade", "em_revisao"),
      // Quem BLOQUEOU o merito tambem julgou, mesmo quando outro ator abriu o degrau.
      // Sem este conjunto T-094 oferecia o proprio conserto a quem acabara de sustentar o
      // bloqueio, e a porta so falhava depois do trabalho (OP-466).
      ator_bloqueio_merito: atoresDe(tarefa.events, "bloqueada", "em_revisao"),
      // Quem devolveu por defeito formal. Sem este campo o despertar serviria a ordem de
      // conserto ao proprio integrador que a devolveu, e a recusa so apareceria na transicao.
      ator_devolucao: atoresDe(tarefa.events, "devolvida"),
      origem_reivindicacao: ultimaTransicaoPara(tarefa.events, "reivindicada")?.payload?.estado_anterior || null,
      transicoes_historicas: tarefa.state.transicoesHistoricas || [],
      lease: leaseAtiva(taskDirectory(root, nome)),
    });
  }
  return saida;
}

// Lease viva significa que alguem esta com a tarefa agora. O despertar precisa saber disso
// para nao entregar a mesma tarefa a dois agentes.
function leaseAtiva(directory) {
  const arquivo = path.join(directory, "lease", "lease.md");
  if (!fs.existsSync(arquivo)) return null;
  const texto = fs.readFileSync(arquivo, "utf8");
  const expira = (texto.match(/^expira_em:\s*(\S+)/m) || [])[1];
  const owner = (texto.match(/^owner:\s*(\S+)/m) || [])[1];
  if (!expira) return null;
  const viva = Date.parse(expira) > Date.now();
  return viva ? { owner, expira_em: expira } : null;
}

// ---------------- item 3: separacao executor x critico ----------------
// O ator de cada transicao fica no evento. Sem isso nao ha como checar a separacao — e a
// checagem e o ponto: rodando sozinho, o mesmo agente executa e aprova a propria entrega,
// que foi exatamente o vicio declarado em research/entregas/REVISAO-T008-T015.md.
// `estadoOrigem` existe porque `resultado_entregue` passou a ter DUAS portas de entrada com
// OP-077: a entrega normal (`executando ->`) e a devolucao por defeito formal
// (`em_conformidade ->`). Varrendo so pelo destino, esta funcao devolve a transicao MAIS
// RECENTE — e depois de uma devolucao essa e a do integrador, nao a do executor.
//
// Medido em 2026-08-15, com o roundtrip completo: sem o filtro, o executor que entregou
// conseguia "devolver" a propria entrega passando-se por integrador, porque a guarda comparava
// o ator contra o INTEGRADOR da devolucao anterior. Mesmo engano em `ator_entrega`, que e o
// campo com que `despertar.js` impede "quem entregou revisa".
function atorDe(eventos, estadoDestino, estadoOrigem = null) {
  for (let i = eventos.length - 1; i >= 0; i -= 1) {
    const e = eventos[i];
    if (e.type !== "tarefa.transicao" || e.payload.estado_destino !== estadoDestino) continue;
    if (estadoOrigem && e.payload.estado_anterior !== estadoOrigem) continue;
    return e.payload.ator || null;
  }
  return null;
}

// OP-220: `atorDe` devolve o ator MAIS RECENTE, e isso e o certo para o EXECUTOR --
// quem entregou por ultimo e quem responde pela entrega viva. Mas e cego para as
// trancas de separacao, que sao POR TAREFA e nao por volta: a partir da segunda
// devolucao, o critico e o integrador da volta 1 saem do escopo e passam a poder
// executar o conserto que eles proprios exigiram. Medido em root temporario: com
// critico B / integrador C na volta 1 e E / F na volta 2, `B` entrava em
// `devolvida -> reivindicada` e a tarefa saia de devolvida.
//
// Mesma varredura, acumulando em vez de retornar no primeiro acerto. A ordem e a
// dos eventos (mais antigo primeiro), e duplicatas somem -- o mesmo ator julgando
// duas voltas conta uma vez.
function atoresDe(eventos, estadoDestino, estadoOrigem = null) {
  const vistos = [];
  for (const e of eventos) {
    if (e.type !== "tarefa.transicao") continue;
    const devolucaoLegada = estadoDestino === "devolvida"
      && !estadoOrigem
      && e.payload.estado_anterior === "em_conformidade"
      && e.payload.estado_destino === "resultado_entregue";
    if (!devolucaoLegada && e.payload.estado_destino !== estadoDestino) continue;
    if (!devolucaoLegada && estadoOrigem && e.payload.estado_anterior !== estadoOrigem) continue;
    const ator = e.payload.ator || null;
    if (ator && !vistos.includes(ator)) vistos.push(ator);
  }
  return vistos;
}

// OP-435/OP-442: a assinatura da entrega pode ser feita por procuracao depois que a lease
// venceu. Nesse caso quem reivindicou continua sendo executor, ainda que outro ator grave
// `executando -> resultado_entregue`. A separacao precisa lembrar ambos; confiar somente no
// assinante permitiria ao autor real julgar o proprio merito e atestar o proprio rito.
function executoresDe(eventos) {
  return [...new Set([
    ...atoresDe(eventos, "reivindicada"),
    ...atoresDe(eventos, "resultado_entregue", "executando"),
  ])];
}

function ultimaTransicaoPara(eventos, estadoDestino) {
  for (let i = eventos.length - 1; i >= 0; i -= 1) {
    const evento = eventos[i];
    if (evento.type === "tarefa.transicao" && evento.payload.estado_destino === estadoDestino) return evento;
  }
  return null;
}

// `contexto_pronto` e `reivindicada` gravam QUEM MONTOU o bundle. Desde a aposentadoria do
// papel `montador-contexto` (2026-08-25) montar deixou de ser papel e virou o passo 0 do
// papel que executa, entao esse ator e, na rota normal, o proprio executor. O registro
// continua: proveniencia nao depende de haver exclusao para defender.
//
// `montando_contexto` entrou na lista no mesmo dia, ao ser medido que sem ele a guarda nova
// era teatro: o congelamento do bundle acontece INTEIRO dentro de `montando_contexto`
// (`agente-cientifico.md` §0.7 -- "so entao a tarefa transiciona"), e barrar so em
// `contexto_pronto` deixava o julgador escolher todas as fontes e um terceiro ator assinar
// por ele. Pior, `ator_montagem` passava a projetar o assinante, e o ledger gravava o
// montador errado.
const EXIGEM_ATOR = new Set(["montando_contexto", "contexto_pronto", "reivindicada", "executando", "resultado_entregue", "em_revisao", "em_conformidade", "devolvida", "concluida", "falhou"]);

// Tres exclusoes, e cada uma tem uma razao propria:
//
//   critico     != executor    ninguem julga o merito do que produziu;
//   integrador  != executor    ninguem atesta o rito do que produziu;
//   integrador  != critico     merito e rito sao eixos independentes e nao saem do mesmo
//                              ator: dois pareceres do mesmo ator sao um parecer escrito
//                              duas vezes. Condicoes 3 e 4 de AGENTS.md secao 2.5.
//
// `executor != montador` foi APOSENTADA junto com o papel, e o que entrou no lugar e a
// regra inversa: **a montagem herda as exclusoes da execucao**. Quem nao pode executar a
// tarefa tambem nao pode montar o bundle dela. Sem esta linha um julgador escolheria as
// fontes do conserto do proprio veredito e so seria barrado um estado depois, com o bundle
// ja congelado — o mesmo vicio de antes, mudado de porta.
//
// O que estas exclusoes NAO dao: um segundo ataque ao merito. O integrador confere rito, e
// o papel dele proibe julgar merito. A condicao 3 e um refutador so — decisao registrada em
// research/governanca/DEC-005-quorum-e-um-refutador-mais-um-auditor.md.
function exigirSeparacao(eventos, status, ator, previous) {
  if (!EXIGEM_ATOR.has(status)) return;
  if (!String(ator || "").trim()) {
    throw taskError("ATOR_OBRIGATORIO", `Transicao para ${status} exige --ator: sem identidade nao ha como conferir a separacao entre executor, critico e integrador.`);
  }
  // OP-220: TODAS as voltas, nao so a corrente. A separacao de AGENTS.md 2.5 e de
  // PAPEIS.md e por TAREFA -- a volta 2 e conserto da volta 1, nao obra nova.
  const devolvedores = atoresDe(eventos, "devolvida");
  const criticoAbriu = atoresDe(eventos, "em_revisao");
  const criticoFechou = atoresDe(eventos, "em_conformidade", "em_revisao");
  // Quem saiu por `em_conformidade -> bloqueada` (a aresta de OP-354) julgou o rito, achou o
  // defeito e o nomeou. Ate esta linha ele nao era registrado como julgador em lugar nenhum:
  // o fluxo lhe oferecia montar e executar o conserto do defeito que ele mesmo apontou, e
  // com a montagem virando etapa 0 isso deixou de ter um segundo ator no meio.
  const bloquearamNoRito = atoresDe(eventos, "bloqueada", "em_conformidade");
  const bloquearamNoMerito = atoresDe(eventos, "bloqueada", "em_revisao");
  const julgadoresDaEntrega = [...devolvedores, ...criticoAbriu, ...criticoFechou,
    ...bloquearamNoRito, ...bloquearamNoMerito];
  // Montar e o passo 0 de executar: quem esta barrado de executar ja e barrado aqui, antes
  // de gastar a montagem. O executor de voltas anteriores NAO e barrado — remontar o
  // contexto do proprio conserto passou a ser exatamente o trabalho dele.
  //
  // As DUAS portas da montagem, e a ordem entre elas e o ponto: `montando_contexto` e onde o
  // trabalho acontece, e e ali que o julgador tem de parar. `contexto_pronto` e so a
  // assinatura, e ali a exigencia extra e de CONTINUIDADE — quem assina e quem montou. Sem
  // a segunda, o julgador montava e pedia a um terceiro que carimbasse.
  if (status === "montando_contexto" || status === "contexto_pronto") {
    if (julgadoresDaEntrega.includes(ator)) {
      throw taskError("SEPARACAO_VIOLADA", `${ator} julgou esta tarefa (abriu ou fechou o merito, devolveu ou bloqueou pelo rito) e nao pode montar o contexto do conserto: montar e o passo 0 de executar, e quem julga nao executa dentro do proprio veredito (research/governanca/PAPEIS.md, segregacao minima).`);
    }
    if (status === "contexto_pronto") {
      const montou = atorDe(eventos, "montando_contexto");
      if (montou && montou !== ator) {
        throw taskError("SEPARACAO_VIOLADA", `${montou} montou este bundle e ${ator} esta assinando por ele. Quem assina 'contexto_pronto' e quem montou: assinatura de terceiro apagaria a proveniencia da selecao de fontes, que e o unico controle que sobrou no lugar de 'executor != montador'.`);
      }
    }
    return;
  }
  // Excecao de separacao da devolucao (T-070), medida antes de ser escrita: com `devolvida`
  // instalada e sem esta excecao, o roundtrip barrou o EXECUTOR ORIGINAL em
  // `devolvida -> reivindicada` com SEPARACAO_VIOLADA e a mensagem "entregou esta tarefa e
  // nao pode julga-la" — que e a regra certa aplicada ao ato errado. Consertar o defeito
  // formal que o integrador nomeou nao e julgar a propria entrega: e refaze-la. Barrar ali
  // deixaria a tarefa devolvida sem ninguem que pudesse move-la, que e o mesmo livelock que
  // `bloqueada` existe para evitar.
  //
  // O que a excecao NAO afrouxa, e a mesma medicao mostrou que sem estas duas linhas ambos
  // passavam: quem DEVOLVEU (integrador) e quem deu o PARECER (critico) continuam barrados.
  // Executar dentro do proprio veredito e o vicio original — o integrador consertaria o
  // defeito que ele mesmo nomeou, e ninguem conferiria o conserto.
  if (status === "reivindicada") {
    if (previous === "contexto_pronto") {
      const montou = atorDe(eventos, "contexto_pronto");
      if (montou && montou !== ator) {
        throw taskError("SEPARACAO_VIOLADA", `${montou} montou e assinou este bundle; ${ator} nao pode reivindicar a execucao. Desde a aposentadoria de montador-contexto, montar e a etapa 0 do mesmo agente-cientifico que executa.`);
      }
    }
    if (julgadoresDaEntrega.includes(ator)) {
      throw taskError("SEPARACAO_VIOLADA", `${ator} julgou esta tarefa (abriu ou fechou o merito, ou devolveu pelo rito) e nao pode reivindicar o conserto. Quem julga nao executa dentro do proprio veredito (research/governanca/PAPEIS.md, segregacao minima).`);
    }
    return;
  }
  if (status === "executando") {
    if (julgadoresDaEntrega.includes(ator)) {
      throw taskError("SEPARACAO_VIOLADA", `${ator} julgou esta tarefa (abriu ou fechou o merito, ou devolveu pelo rito) e nao pode executa-la. A separacao vale tambem depois que outro ator deu o degrau de reivindicacao.`);
    }
    return;
  }
  // A entrada NORMAL em `resultado_entregue` (`executando` -> `resultado_entregue`) e sempre
  // o proprio executor gravando a si mesmo: nao ha quem excluir ainda. Mas OP-077 abriu uma
  // segunda porta de entrada, `em_conformidade` -> `resultado_entregue` (devolucao por
  // defeito formal), e ali `ator` e o revisor-integrador, nao o executor — e o executor da
  // RODADA ANTERIOR e exatamente quem a checagem abaixo tem de barrar: sem isto, o proprio
  // executor poderia "devolver" a propria entrega se passando por integrador.
  if (status === "resultado_entregue" && previous !== "em_conformidade") return;
  // OP-406, medido ao vivo em T-085: com a leitura singular, o executor da rodada 1
  // fechava `em_conformidade -> concluida` -- terminal, e a condicao 4 de AGENTS.md 2.5 --
  // sobre uma entrega cujas secoes 1-3 e 5-7 eram o proprio resultado.md dele, byte a byte.
  // A excecao de T-070 nao e afetada: ela retorna ANTES desta linha, entao o executor
  // continua podendo consertar o que o integrador devolveu. Medido: 71/71 na suite.
  const executores = executoresDe(eventos);
  // O merito tem DOIS degraus, e ate OP-219 a exclusao lia so o primeiro. Quem entra em
  // `em_revisao` abre o parecer; quem fecha `em_revisao -> em_conformidade` AFIRMA que o
  // merito esta julgado — e essa afirmacao e o ato que a condicao 3 de AGENTS.md 2.5 mede.
  // Quando os dois nao coincidem, o segundo carimbava o veredito sem que porta nenhuma o
  // registrasse como critico, e seguia elegivel a receber a ordem de `concluida` da MESMA
  // tarefa: um ator, os dois eixos, quorum de um.
  //
  // Medido em T-069 (OP-219): evento 000008 `resultado_entregue -> em_revisao` por agente-3,
  // evento 000009 `em_revisao -> em_conformidade` por agente-1, `RC-T-069` com
  // `ator: agente-3` — e o despertar seguinte oferecendo `revisor-integrador` a agente-1.
  const juizesDeMerito = [...atoresDe(eventos, "em_revisao"),
                          ...atoresDe(eventos, "em_conformidade", "em_revisao")];
  if (executores.includes(ator)) {
    throw taskError("SEPARACAO_VIOLADA", `${ator} entregou esta tarefa e nao pode julga-la. Merito e conformidade exigem ator distinto do executor (research/governanca/protocolos/revisao-critica.md secao 5).`);
  }
  // So `concluida` exige o terceiro ator. `em_conformidade` e o critico FECHANDO o proprio
  // parecer e passando a bola — proibi-lo ali deixaria a tarefa sem ninguem que pudesse
  // move-la, que foi o que a primeira versao desta regra fez.
  if ((status === "concluida" || status === "devolvida") && juizesDeMerito.includes(ator)) {
    throw taskError("QUORUM_INSUFICIENTE", `${ator} julgou o merito desta tarefa (abriu ou fechou o degrau em_revisao) e nao pode tambem julgar o rito (atestar a conformidade ou devolver por defeito formal). As condicoes 3 e 4 de AGENTS.md secao 2.5 exigem que merito e rito venham de atores distintos, nenhum deles o executor.`);
  }
  // A regra acima corre numa direcao so — impede que o CRITICO vire integrador. A direcao
  // inversa nao tinha guarda nenhuma, e e a que a fila percorre depois de uma devolucao:
  // fechada a volta, os dois papeis sao escolhidos de novo, e nada lembrava quem tinha
  // devolvido. `DESPERTAR.md` secao 1 ja dizia "o critico nunca coincide com o integrador";
  // aqui o codigo alcanca a norma escrita, nao o contrario.
  //
  // Medido tres vezes antes de ser escrito, em tres pares ator/tarefa distintos: agente-3 em
  // T-040 (evento 000012), agente-2 em T-050 (evento 000012, 7m41s depois da propria
  // devolucao) e agente-1 em T-062 (evento 000012, por `despertar --reservar`, que ainda
  // sobrescreveu `ator_revisao`). Nas tres o despertar ofereceu `revisor-critico` a quem
  // acabara de devolver como integrador, e nas tres o agente parou e levou a tarefa a
  // `bloqueada` em vez de carimbar o proprio veredito — a separacao so se manteve porque
  // quem recebeu a ordem a recusou a mao.
  //
  // A peca 1 de `OP-111` pedia um campo `ator_conformidade` para o filtro poder existir.
  // `ator_devolucao` (T-070) ja e esse campo: a unica saida VIVA de `em_conformidade` para
  // um estado nao-terminal e `devolvida`, entao quem devolveu e exatamente quem julgou o
  // rito e continua no jogo. O que faltava era ler o campo.
  //
  // Limite conhecido, declarado e nao silenciado: a guarda tranca `em_revisao`, que e o
  // degrau em que o papel de critico se reivindica e o unico que o `despertar --reservar`
  // atravessa. Um ator que encontrasse a tarefa JA em `em_revisao` por mao de terceiro ainda
  // poderia fecha-la em `em_conformidade`; fechar tambem esse degrau exigiria decidir o que
  // fazer quando o critico da volta anterior e o unico ator restante, e isso nao foi medido.
  // OP-220: quem devolveu em QUALQUER volta nao da o parecer de merito da seguinte.
  // Singular, o integrador da volta 1 podia ser o critico da volta 3.
  const devolveram = atoresDe(eventos, "devolvida");
  if (status === "em_revisao" && devolveram.includes(ator)) {
    throw taskError("SEPARACAO_VIOLADA", `${ator} devolveu esta tarefa por defeito formal (rito) e nao pode dar o parecer de merito da volta seguinte. O critico nunca coincide com o integrador (research/governanca/DESPERTAR.md secao 1): julgar o merito do conserto que voce mesmo exigiu tornaria decorativos o parecer e a propria devolucao. Aguarda ator distinto do executor e de ${ator}.`);
  }
}

// Z-018: `propor.js` e `planejar.js` cortavam o titulo com `.slice(0, 120)` cru. O corte caia
// no meio da palavra e nao deixava marca, entao titulo truncado ficava indistinguivel de
// titulo completo — medido em `T-120`, que perdeu o " A e sob Q" final, exatamente a metade
// que nomeia as duas estatisticas comparadas, enquanto o log de confirmacao de `propor.js`
// registrava o titulo inteiro. Aqui o corte volta ate o ultimo espaco e assina com "…", de
// modo que quem le sabe que ha texto fora. O teto NAO mudou e nao e validado em lugar nenhum:
// `createTask` continua aceitando titulo de qualquer tamanho, e ha tarefas de 121 a 127
// caracteres criadas por outro caminho. Palavra unica maior que o teto cai no corte duro,
// porque nao ha fronteira para respeitar.
function tituloDeTarefa(titulo, max = 120) {
  const t = String(titulo || "").trim();
  if (t.length <= max) return t;
  const janela = t.slice(0, max - 1);
  const corte = janela.lastIndexOf(" ");
  const base = corte > 0 ? janela.slice(0, corte) : janela;
  return `${base.replace(/[\s,;:.\-]+$/, "")}…`;
}

async function createTask(root, input, options = {}) {
  const base = raizAbsoluta(root); fs.mkdirSync(base, { recursive: true });
  const allocatorDir = path.join(base, ".criacao-lease");
  const lease = await acquireLease(allocatorDir, { owner: options.owner, waitMs: options.waitMs ?? 5_000, ttlMs: options.ttlMs });
  try {
    const id = ensureId(input.id || nextId(base)); const directory = taskDirectory(base, id);
    const title = String(input.title || "").trim(), role = String(input.role || "").trim();
    const objective = String(input.objective || input.title || "").trim(), instructions = String(input.instructions || "").trim();
    const authorship = String(input.authorship || "Guilherme Farias Lima").trim();
    if (!title || !role || !objective || !instructions || !authorship) throw taskError("INVALID_ARGUMENT", "title, role, objective, instructions e authorship sao obrigatorios.");
    // O de-para de `research/ferramentas/papeis.js` existe para LER historia, nao para escrever mais dela: as
    // 30 tarefas que gravaram `papel: montador-contexto` sao registro datado e ficam como
    // estao, mas tarefa NOVA nasce com papel vivo. Sem esta porta o validador nao pega —
    // ele passou a aceitar papel aposentado justamente por causa daquelas 30.
    if (papelAposentado(role)) throw taskError("PAPEL_APOSENTADO", `Papel '${role}' foi aposentado e nao recebe tarefa nova. Veja research/ferramentas/papeis.js e research/governanca/PAPEIS.md para o papel que absorveu o trabalho.`);

    // Criterio de morte na PORTA de criacao, e nao so no planejador. Enquanto a exigencia
    // viveu apenas em planejar.js, o caminho direto (`tarefas.js create`) criou 7 tarefas sem
    // criterio nenhum — e os papeis `planejador` e `diretor` afirmavam, por escrito, que "a
    // ferramenta recusa sem". Duas portas, uma tranca.
    //
    // A isencao existe porque trabalho de plataforma as vezes nao tem medicao que o faca
    // falhar: migrar um arquivo verbatim ou consertar um caminho quebrado ou funciona ou nao.
    // Mas ela e NOMEADA e vai para o evento de criacao — isento com motivo e auditavel;
    // isento em silencio e o defeito que esta guarda existe para impedir.
    const classe = String(input.classe || "pesquisa").trim();
    if (!CLASSES.has(classe)) throw taskError("INVALID_ARGUMENT", `classe deve ser ${[...CLASSES].join(" | ")}.`);
    const prioridade = input.prioridade === undefined || input.prioridade === null || input.prioridade === ""
      ? PRIORIDADE_PADRAO
      : Number(input.prioridade);
    if (!Number.isInteger(prioridade) || prioridade < PRIORIDADE_MIN || prioridade > PRIORIDADE_MAX) {
      throw taskError("INVALID_ARGUMENT", `prioridade deve ser inteiro de ${PRIORIDADE_MIN} a ${PRIORIDADE_MAX} (menor e atendida antes).`);
    }
    const morte = String(input.morte || input.deathCriterion || "").trim().split(/\r?\n/).join(" ");
    const isencaoMorte = String(input.isencaoMorte || "").trim().split(/\r?\n/).join(" ");
    if (!morte && !isencaoMorte) {
      throw taskError("SEM_CRITERIO_DE_MORTE", "Toda tarefa declara a medicao que a faz falhar: passe --morte '<medicao>'. Sem isso a tarefa nunca termina, que e a falha do loop legado. Se este trabalho genuinamente nao tem criterio, use --isencao-morte '<por que nao tem>' — a isencao fica no evento de criacao e aparece na retrospectiva.");
    }
    if (isencaoMorte && isencaoMorte.length < 20) throw taskError("SEM_CRITERIO_DE_MORTE", "--isencao-morte precisa dizer POR QUE esta tarefa nao tem medicao que a faca falhar, com ao menos 20 caracteres.");
    fs.mkdirSync(directory);
    for (const subdir of ["bundle", "outbox", "lease", "eventos"]) fs.mkdirSync(path.join(directory, subdir));
    try {
      const at = input.at || new Date().toISOString(); if (!Number.isFinite(Date.parse(at))) throw taskError("INVALID_ARGUMENT", "Timestamp invalido.");
      // `lab` liga a tarefa a uma pesquisa aberta. Tarefa sem lab e legitima — trabalho
      // de plataforma nao pertence a lab nenhum — mas so tarefa COM lab conta para decidir
      // se aquele lab ficou sem trabalho e precisa de diretor.
      const state = { id, title, role, objective, instructions, authorship, lab: input.lab ? String(input.lab).trim() : null, classe, prioridade, morte, isencaoMorte, status: "criada", createdAt: at, updatedAt: at };
      writeAtomic(path.join(directory, "tarefa.md"), renderTask(state));
      // OP-343: `lab` so vivia na projecao (`tarefa.md`), nunca no evento — sem superficie
      // canonica que responda "de que lab e esta tarefa" quando a projecao falta ou diverge.
      // Gravar aqui e aditivo (so entra quando `--lab` foi passado) e nao migra tarefas ja
      // criadas: o vinculo delas, quando ausente, continua sem nascer em lugar nenhum.
      const event = { version: 1, taskId: id, seq: 1, eventId: input.eventId || crypto.randomUUID(), at, type: "tarefa.criada", payload: { titulo: title, papel: role, ...(state.lab ? { lab: state.lab } : {}), classe, prioridade: String(prioridade), ...(morte ? { criterio_de_morte: morte } : {}), ...(isencaoMorte ? { isencao_criterio_de_morte: isencaoMorte } : {}), objetivo_sha256: sha256(objective), instrucoes_sha256: sha256(instructions), motivo: "Tarefa criada." }, prevHash: null };
      event.hash = eventHash(event); appendEvent(directory, event);
      return { directory, event, state };
    } catch (error) { fs.rmSync(directory, { recursive: true, force: true }); throw error; }
  } finally { releaseLease(allocatorDir, lease.token); }
}

function readTask(root, id) {
  const directory = taskDirectory(root, id); const events = readEvents(directory); const reduced = reduceEvents(events, id);
  const parsed = parseMarkdownFile(path.join(directory, "tarefa.md"));
  if (!parsed.metadata || parsed.metadata.tipo_documento !== "operacao.tarefa" || parsed.metadata.tarefa_id !== id || parsed.metadata.estado_operacional !== reduced.status) throw taskError("PROJECTION_MISMATCH", `tarefa.md diverge dos eventos de ${id}.`);
  return { directory, events, state: { ...parsed.metadata, id, status: reduced.status, updatedAt: reduced.updatedAt, transicoesHistoricas: reduced.transicoesHistoricas }, projection: parsed };
}

function projectionFields(directory, id) {
  const projection = parseMarkdownFile(path.join(directory, "tarefa.md"));
  const meta = projection.metadata;
  if (!meta || meta.tipo_documento !== "operacao.tarefa" || meta.tarefa_id !== id) throw taskError("PROJECTION_CORRUPT", `tarefa.md invalida para ${id}.`);
  const title = projection.body.match(/^# .*? — (.*)$/m)?.[1] || id;
  const objective = projection.body.match(/^## Objetivo\r?\n\r?\n([\s\S]*?)\r?\n## Instrucoes/m)?.[1].trim() || "";
  const instructions = projection.body.match(/^## Instrucoes\r?\n\r?\n([\s\S]*)$/m)?.[1].trim() || "";
  if (!objective || !instructions || !meta.papel || !meta.autoria || !meta.criado_em) throw taskError("PROJECTION_CORRUPT", `tarefa.md perdeu campos irrecuperaveis de ${id}.`);
  return { projection, meta, title, objective, instructions };
}

function repairTaskProjection(root, id) {
  const directory = taskDirectory(root, id), events = readEvents(directory), reduced = reduceEvents(events, id);
  const fields = projectionFields(directory, id);
  writeAtomic(path.join(directory, "tarefa.md"), renderTask({ id, title: fields.title, role: fields.meta.papel, objective: fields.objective, instructions: fields.instructions, authorship: fields.meta.autoria, lab: fields.meta.lab, classe: fields.meta.classe, prioridade: fields.meta.prioridade, morte: fields.meta.criterio_de_morte, isencaoMorte: fields.meta.isencao_criterio_de_morte, status: reduced.status, createdAt: fields.meta.criado_em, updatedAt: reduced.updatedAt }));
  return readTask(root, id);
}

async function recoverTask(root, id, options = {}) {
  const directory = taskDirectory(root, id), leaseDir = path.join(directory, "lease", "mutacao");
  const lease = await acquireLease(leaseDir, { owner: options.owner, waitMs: options.waitMs ?? 5_000, ttlMs: options.ttlMs });
  try { return repairTaskProjection(root, id); }
  finally { releaseLease(leaseDir, lease.token); }
}

// OP-452: contrato truncado nao se repara editando a projecao em silencio nem fingindo uma
// transicao de estado. O reescopo e um evento append-only, restrito a tarefa bloqueada, e
// ancora o texto restaurado no digest da proposta congelada que o declarou originalmente.
async function reescoparTask(root, id, input = {}, options = {}) {
  const directory = taskDirectory(root, id), leaseDir = path.join(directory, "lease", "mutacao");
  const lease = await acquireLease(leaseDir, { owner: input.ator || options.owner, waitMs: options.waitMs ?? 5_000, ttlMs: options.ttlMs });
  try {
    const current = readTask(root, id);
    if (current.state.status !== "bloqueada") throw taskError("REESCOPO_FORA_DO_BLOQUEIO", `${id} esta em ${current.state.status}; reescopo de contrato exige estado bloqueada.`);
    const ator = String(input.ator || "").trim(), motivo = String(input.reason || input.motivo || "").trim();
    if (!ator || !motivo) throw taskError("REESCOPO_SEM_RASTRO", "Reescopo exige --ator e --reason.");
    const fonteRel = String(input.fonte || "").trim().split(path.sep).join("/");
    if (!fonteRel) throw taskError("REESCOPO_SEM_FONTE", "Reescopo exige --fonte relativa a raiz de tarefas.");
    const fonte = resolveWithin(root, fonteRel, "fonte do reescopo");
    if (!fs.existsSync(fonte) || !fs.lstatSync(fonte).isFile() || fs.lstatSync(fonte).isSymbolicLink()) throw taskError("REESCOPO_SEM_FONTE", `Fonte ausente ou invalida: ${fonteRel}.`);
    const fonteSha256 = sha256(fs.readFileSync(fonte));
    const esperado = String(input.fonteSha256 || input["fonte-sha256"] || "").trim();
    if (!esperado || esperado !== fonteSha256) throw taskError("REESCOPO_FONTE_DIVERGENTE", `Digest da fonte diverge para ${fonteRel}: esperado '${esperado || "ausente"}', medido '${fonteSha256}'.`);

    const fields = projectionFields(directory, id), meta = fields.meta;
    const objective = String(input.objective === undefined ? fields.objective : input.objective).trim();
    const morte = String(input.morte === undefined ? (meta.criterio_de_morte || "") : input.morte).trim().split(/\r?\n/).join(" ");
    const classe = String(input.classe === undefined ? (meta.classe || "pesquisa") : input.classe).trim();
    if (!objective || !morte) throw taskError("REESCOPO_CONTRATO_INVALIDO", "Reescopo exige objetivo e criterio de morte nao vazios.");
    if (!CLASSES.has(classe)) throw taskError("REESCOPO_CONTRATO_INVALIDO", `classe deve ser ${[...CLASSES].join(" | ")}.`);
    if (objective === fields.objective && morte === String(meta.criterio_de_morte || "") && classe === String(meta.classe || "pesquisa")) {
      throw taskError("REESCOPO_SEM_MUDANCA", `${id} ja possui o contrato informado.`);
    }

    const at = input.at || new Date().toISOString();
    if (!Number.isFinite(Date.parse(at))) throw taskError("INVALID_ARGUMENT", "Timestamp invalido.");
    const event = {
      version: 1, taskId: id, seq: current.events.length + 1, eventId: input.eventId || crypto.randomUUID(), at,
      type: "tarefa.reescopo",
      payload: {
        estado_operacional: current.state.status, ator, fonte: fonteRel, fonte_sha256: fonteSha256,
        objetivo_anterior_sha256: sha256(fields.objective), objetivo_sha256: sha256(objective),
        criterio_de_morte_anterior_sha256: sha256(String(meta.criterio_de_morte || "")), criterio_de_morte: morte,
        classe_anterior: String(meta.classe || "pesquisa"), classe, motivo,
      },
      prevHash: current.events.at(-1).hash,
    };
    event.hash = eventHash(event); appendEvent(directory, event);
    writeAtomic(path.join(directory, "tarefa.md"), renderTask({
      id, title: fields.title, role: meta.papel, objective, instructions: fields.instructions,
      authorship: meta.autoria, lab: meta.lab, classe, prioridade: meta.prioridade, morte,
      isencaoMorte: meta.isencao_criterio_de_morte, status: current.state.status,
      createdAt: meta.criado_em, updatedAt: at,
    }));
    return { event, state: readTask(root, id).state };
  } finally { releaseLease(leaseDir, lease.token); }
}

async function transitionTask(root, id, status, options = {}) {
  const directory = taskDirectory(root, id); const leaseDir = path.join(directory, "lease", "mutacao");
  // Conferencia percorre esta MESMA funcao e para antes do primeiro efeito persistente.
  // Nao adquire nem a lease de mutacao: perguntar se uma porta passa nao pode deixar rastro.
  const lease = options.dryRun ? null : await acquireLease(leaseDir, { owner: options.owner, waitMs: options.waitMs ?? 5_000, ttlMs: options.ttlMs });
  let claimed = null;
  try {
    let current;
    try { current = readTask(root, id); }
    catch (error) {
      if (error.code !== "PROJECTION_MISMATCH") throw error;
      if (options.dryRun) throw error;
      current = repairTaskProjection(root, id);
    }
    const existing = options.eventId && current.events.find((event) => event.eventId === options.eventId);
    if (existing) {
      if (existing.type !== "tarefa.transicao" || existing.payload.estado_destino !== status) throw taskError("EVENT_ID_CONFLICT", `eventId ${options.eventId} ja foi usado para outro evento.`);
      return { event: existing, state: current.state, duplicate: true };
    }
    const previous = current.state.status;
    let bloqueioSuperado = null;
    if (!NEXT[previous]?.has(status)) throw taskError("INVALID_TRANSITION", `${previous} -> ${status} nao permitido.`);
    if (previous === "montando_contexto" && status === "montando_contexto") {
      const ator = String(options.ator || "").trim();
      if (!ator) throw taskError("ATOR_OBRIGATORIO", "Retomar montagem expirada exige --ator: a reentrada existe para registrar a nova posse.");
      const entrada = ultimaTransicaoPara(current.events, "montando_contexto");
      const inicio = Date.parse(entrada?.at || "");
      const agora = Date.parse(options.at || new Date().toISOString());
      // Sem carimbo confiavel a politica existente considera a posse viva. Falhar fechado
      // evita tomar uma pasta antiga de quem talvez ainda esteja trabalhando nela.
      if (!Number.isFinite(inicio) || !Number.isFinite(agora) || agora - inicio < MONTAGEM_TTL_MS) {
        const dono = entrada?.payload?.ator || "ator desconhecido";
        throw taskError("MONTAGEM_AINDA_VIVA", `montagem em curso por ${dono} desde ${entrada?.at || "data desconhecida"}; a posse de ${MONTAGEM_TTL_MS / 3600000}h ainda nao expirou.`);
      }
    }
    // OP-381: se uma rodada reservou este degrau, outro ator nao pode consumir o destino
    // enquanto o primeiro trabalha. Sem lease ativa, a transicao direta continua legal;
    // assim tarefas antigas e operacoes manuais nao ganham dependencia retroativa.
    const verdictLease = exigirLeaseVereditoAtiva(directory, current, options);
    // OP-418: entrar em `bloqueada` exige uma oportunidade; sair por cima da mesma OP ainda
    // aberta apagava a medicao e devolvia a tarefa ao mesmo obstaculo. A excecao existe para
    // reescopo que deliberadamente contorna uma OP cara, mas precisa ficar explicita no
    // evento com ator e motivo -- nao e uma saida silenciosa.
    if (previous === "bloqueada" && status === "contexto_pendente") {
      const abertas = bloqueiosAbertos(root, current.events);
      if (abertas.length) {
        const nomes = abertas.map((c) => c.id);
        const bruto = String(options.superarBloqueio === true ? "true" : (options.superarBloqueio || "")).trim();
        const nomeados = bruto.split(/[,s]+/).filter((v) => /^OP-[0-9]{3,}$/.test(v));
        if (bruto !== "true" && !nomeados.length) {
          throw taskError("BLOQUEIO_AINDA_ABERTO", id + " foi bloqueada por " + nomes.join(", ") + ", que continua(m) aberta(s). Resolva ou retire a(s) oportunidade(s) antes de reescopar; para sair deliberadamente por cima, use --superar-bloqueio com --ator e --reason, deixando a excecao no evento.");
        }
        // Com UMA causa aberta, `true` basta: nomear nao acrescenta informacao. Com duas ou
        // mais, nomear e obrigatorio — e exatamente onde o defeito mordia, porque quem
        // escrevia `true` estava superando tambem a causa que nem sabia existir.
        if (!nomeados.length && nomes.length > 1) {
          throw taskError("SUPERACAO_INCOMPLETA", id + " tem " + nomes.length + " causas de bloqueio abertas (" + nomes.join(", ") + "). Com mais de uma, --superar-bloqueio precisa nomear cada uma: superar em bloco esconderia justamente a causa que voce nao viu.");
        }
        if (nomeados.length) {
          const faltando = nomes.filter((n) => !nomeados.includes(n));
          if (faltando.length) {
            throw taskError("SUPERACAO_INCOMPLETA", "--superar-bloqueio nao cobre " + faltando.join(", ") + ", que continua(m) aberta(s) contra " + id + ". Nomeie todas as causas abertas ou resolva as que faltam.");
          }
        }
        if (!String(options.ator || "").trim() || !String(options.reason || "").trim()) {
          throw taskError("SUPERACAO_SEM_RASTRO", "Superar o(s) bloqueio(s) aberto(s) " + nomes.join(", ") + " exige --ator e --reason: a excecao precisa dizer quem decidiu e por que a(s) causa(s) aberta(s) nao impede(m) o reescopo.");
        }
        bloqueioSuperado = nomes.join(",");
      }
    }
    if (status === "contexto_pronto") validateBundleReady(directory, id);
    if (status === "reivindicada") {
      if (options.dryRun) {
        const ativa = leaseAtiva(directory);
        if (ativa) throw taskError("LEASE_BUSY", `Lease viva de ${ativa.owner || "ator desconhecido"} ate ${ativa.expira_em}.`);
      } else claimed = await acquireLease(path.join(directory, "lease"), { owner: options.owner || options.ator, waitMs: 0, ttlMs: options.claimTtlMs ?? CLAIM_TTL_MS });
    }
    // `resultado_entregue` voltou a ter UMA porta de entrada, `executando ->`, desde que a
    // devolucao passou a apontar para `devolvida` (T-070). A excecao de OP-077 — que dispensava
    // a claim lease quando quem entrava era o integrador devolvendo — deixou de ter o que
    // excetuar: quem entra aqui e sempre o executor, e ele segura a lease.
    let claimLease = status === "executando" || status === "resultado_entregue"
      ? requireClaimLease(directory, options.claimToken)
      : null;
    // OP-571: precisa vir ANTES do portao de interface porque so ele sabe QUAIS `.js` de
    // outbox/codigo pulam a exigencia — os byte-identicos ao que a devolucao pendente gravou.
    // `devolucaoAntesDaEntrega` e computada uma vez e reaproveitada abaixo (linha ~1150), na
    // guarda DEVOLUCAO_SEM_CONSERTO que ja fazia a MESMA consulta: mesmos `current.events`,
    // mesmo instante, resultado identico — reusar em vez de rodar `devolucaoPendente` de novo
    // nao muda comportamento, so evita duas varreduras do mesmo historico.
    const devolucaoAntesDaEntrega = status === "resultado_entregue" && previous === "executando"
      ? devolucaoPendente(current.events)
      : null;
    if (status === "resultado_entregue") validateDeliveryReady(directory, id, { codigoAnterior: devolucaoAntesDaEntrega?.payload?.outbox_codigo_sha256 });
    if (TERMINAL.has(status) && !String(options.reason || "").trim()) throw taskError("REASON_REQUIRED", `Motivo obrigatorio para ${status}.`);
    // Devolucao tambem exige motivo, embora nao seja terminal: e a unica coisa que fica
    // escrita dizendo QUAL defeito formal a fez voltar (revisor-integrador.md §3).
    if (status === "devolvida" && !String(options.reason || "").trim()) {
      throw taskError("REASON_REQUIRED", `Motivo obrigatorio para devolver ${id} por defeito formal.`);
    }
    const atorEfetivo = options.ator || claimLease?.owner;
    exigirSeparacao(current.events, status, atorEfetivo, previous);

    // Porta 1 — proposta sem decisao. O executor pode ter proposto tarefa ou oportunidade na
    // outbox; se a revisao passar por cima, o achado some e o canal de proposta vira teatro.
    // Porta 6 — devolucao desfeita sem conserto. Medido quatro vezes (T-038, T-040, T-056,
    // T-046; OP-155 e OP-211): o integrador devolve por defeito formal, ninguem toca um byte
    // da outbox, e a cadeia de julgamento roda de novo — a devolucao e desfeita por
    // TRANSICAO em vez de por conserto. Em T-046 a guarda estava escrita em prosa no motivo
    // do proprio evento de devolucao e nao teve efeito nenhum, porque nenhuma linha de
    // codigo le motivo de evento. Aqui ela e um digest comparado.
    //
    // Devolucao gravada ANTES desta guarda nao tem `outbox_sha256` e passa: nao ha contra o
    // que comparar, e inventar um digest retroativo seria afirmar sobre bytes que ninguem
    // mediu na hora. Limite conhecido, nao lacuna silenciosa.
    // A guarda de digest (T-069) nasceu em `em_revisao` porque a rota legada devolvia direto
    // para `resultado_entregue`: o proximo degrau da tarefa devolvida era o julgamento, e era
    // ali que a devolucao podia ser desfeita por transicao. Com `devolvida` (T-070) a rota
    // passou a ser `devolvida -> reivindicada -> executando -> resultado_entregue`, e o degrau
    // em que a devolucao se desfaz virou a REENTREGA. Sem mover a guarda junto, ela ficaria
    // orfa na rota nova: em `em_revisao` a devolucao ja nao esta pendente (o executor
    // reentregou), e nada compararia byte nenhum.
    //
    // Ela nao foi MOVIDA e sim DUPLICADA de proposito: o ramo de `em_revisao` continua sendo o
    // unico que cobre cadeia gravada antes desta mudanca, em que a devolucao aponta para
    // `resultado_entregue`. Apagar aquele ramo abriria de novo, para as tarefas legadas, o
    // buraco que T-069 fechou.
    let markdownDaReentrega = [];
    if (status === "resultado_entregue" && previous === "executando") {
      const devolucao = devolucaoAntesDaEntrega;
      const gravado = devolucao?.payload?.outbox_sha256;
      if (gravado && gravado === digestOutbox(directory)) {
        throw taskError("DEVOLUCAO_SEM_CONSERTO", `${id} foi devolvida por defeito formal no evento ${String(devolucao.seq).padStart(6, "0")} (eventId ${devolucao.eventId}, ator ${devolucao.payload.ator || "nao informado"}, em ${devolucao.at}) e nenhum byte da outbox mudou desde entao: digest ${gravado}. Motivo registrado na devolucao: "${devolucao.payload.motivo}". Reentregar agora desfaz a devolucao por transicao em vez de por conserto. Consertar e alterar algum arquivo de outbox/. Se o defeito formal nao vive na outbox, registre ali o que responde a devolucao (propostas.md e uma saida autorizada) ou leve a tarefa a 'bloqueada' com --oportunidade, que devolve o achado a fila.`);
      }
      markdownDaReentrega = markdownAlterados(directory, devolucao?.payload?.outbox_markdown_sha256);
    }

    if (status === "em_revisao") {
      const devolucao = devolucaoPendente(current.events);
      const gravado = devolucao?.payload?.outbox_sha256;
      if (gravado && gravado === digestOutbox(directory)) {
        throw taskError("DEVOLUCAO_SEM_CONSERTO", `${id} foi devolvida por defeito formal no evento ${String(devolucao.seq).padStart(6, "0")} (eventId ${devolucao.eventId}, ator ${devolucao.payload.ator || "nao informado"}, em ${devolucao.at}) e nenhum byte da outbox mudou desde entao: digest ${gravado}. Motivo registrado na devolucao: "${devolucao.payload.motivo}". Reentrar no julgamento agora desfaz a devolucao por transicao em vez de por conserto. Consertar e alterar algum arquivo de outbox/. Se o defeito formal nao vive na outbox, registre ali o que responde a devolucao (propostas.md e uma saida autorizada) ou leve a tarefa a 'bloqueada' com --oportunidade, que devolve o achado a fila.`);
      }
      const pend = propostasPendentes(directory);
      if (pend) {
        throw taskError("PROPOSTAS_PENDENTES", `${pend.total - pend.decididas} proposta(s) sem decisao em ${pend.arquivo}. Rode 'node research/ferramentas/propor.js confirmar --task-dir ${directory} --ator <voce>' antes de revisar.`);
      }
    }

    // Porta 3 — bloqueio sem achado. Tarefa bloqueada E um achado: alguem mediu por que ela
    // nao anda, e essa medicao vale para quem for decompo-la. Sem oportunidade, o achado
    // morre dentro da pasta da tarefa, que foi exatamente o que aconteceu com T-001 — o
    // calculo de 1,34 MB contra 1 MB so existia num arquivo que ninguem fora dali lia.
    if (status === "bloqueada") {
      const op = String(options.oportunidade || "").trim();
      if (!/^OP-\d{3,}$/.test(op)) {
        throw taskError("BLOQUEIO_SEM_ACHADO", "Bloquear exige --oportunidade OP-NNN: registre o achado com 'node research/ferramentas/oportunidades.js criar' antes, para que o motivo do bloqueio saia da pasta da tarefa e chegue a quem pode decompo-la.");
      }
    }

    // Porta 2 — falha que nao realimenta. Tarefa morta pelo PROPRIO criterio e resultado
    // cientifico legitimo e nao gera nada; qualquer outra falha tem de deixar rastro na fila,
    // senao o sistema esquece o que descobriu ao falhar.
    if (status === "falhou") {
      const porCriterio = options.porCriterioDeMorte === true || options.porCriterioDeMorte === "true";
      const op = String(options.oportunidade || "").trim();
      if (!porCriterio && !op) {
        throw taskError("FALHA_SEM_RASTRO", "Falhar exige --por-criterio-de-morte (a tarefa morreu pela medicao que ela mesma declarou, e isso e resultado) OU --oportunidade OP-NNN (a falha achou algo que volta para a fila).");
      }
      if (op && !/^OP-\d{3,}$/.test(op)) throw taskError("FALHA_SEM_RASTRO", `--oportunidade invalida: '${op}'`);
    }

    // Portas 4 e 5 — reservar nao pode ser julgar. Medido em T-033, eventos 8, 9 e 10:
    // `resultado_entregue -> em_revisao -> em_conformidade -> concluida` em 2,917 SEGUNDOS,
    // tres atores distintos, nenhum trabalho entre eles. As tres agendas dispararam no mesmo
    // instante e cada `despertar --reservar` avancou um degrau. A separacao de atores estava
    // satisfeita — e ninguem revisou nada. Quando a tarefa fechou nao existia parecer algum
    // contra ela; o parecer, bloqueante, apareceu 13 minutos DEPOIS do estado terminal.
    //
    // A separacao de atores responde 'quem', e respondia bem. Nao respondia 'o que foi feito',
    // e para os degraus de julgamento a resposta tem de ser um artefato.
    if (status === "em_conformidade" || status === "concluida") {
      const { pareceresEm } = require("./revisao-critica.js");
      const pareceres = pareceresEm(path.resolve(raizAbsoluta(root), ".."), id);

      // Porta 4 — merito aprovado sem parecer. `em_conformidade` AFIRMA que o merito foi
      // julgado; sem artefato a afirmacao nao tem lastro, e o que nao esta escrito ninguem
      // contesta. So `em_conformidade` exige: `concluida` vem depois e ja herda a exigencia.
      if (status === "em_conformidade" && !pareceres.length) {
        throw taskError("PARECER_AUSENTE", `Nenhum parecer 'avaliacao.revisao_critica' com alvo_entidade ${id}. Passar a em_conformidade sem parecer e declarar merito julgado sem julgar: escreva o parecer com 'node research/ferramentas/revisao-critica.js criar --alvo ${id} --severidade bloqueante|maior|menor --titulo "<o que foi medido>"' antes de transicionar.`);
      }

      // Porta 5 — encerrar por cima do bloqueio. Mesma regra que `validar.js` ja aplica a
      // entidade em `propriedade.md`: enquanto houver parecer aberto E bloqueante, nao passa.
      // Levantar o bloqueio exige resolver o parecer, nao contorna-lo. A saida e `bloqueada`,
      // que exige --oportunidade e portanto devolve o achado a fila em vez de enterra-lo.
      const travas = pareceres.filter((p) => p.estado === "aberta" && p.severidade === "bloqueante");
      if (travas.length) {
        throw taskError("PARECER_BLOQUEANTE_ABERTO", `${id} tem parecer bloqueante aberto: ${travas.map((p) => p.arquivo).join(", ")}. Resolva o parecer com 'node research/ferramentas/revisao-critica.js resolver --arquivo <parecer> --ator <voce> --motivo \"<o que mudou no mundo>\"' (ou 'retirar', se o achado nao procede) depois de enactar o menor conserto, ou leve a tarefa a 'bloqueada' com --oportunidade; ${status} por cima do bloqueio apagaria a medicao que o parecer registrou.`);
      }
    }
    if (options.dryRun) return { ok: true, modo: "SEM ESCREVER", id, estado_anterior: previous, estado_destino: status, ator: atorEfetivo || null };
    // OP-426/OP-446: cinco minutos protegem a reivindicacao que ainda nao comecou, mas nao
    // sao o orcamento da execucao. A entrada efetiva renova o MESMO token por quatro horas;
    // tarefa mais longa ainda pode usar `lease.js renew`, sem readquirir identidade.
    if (status === "executando") {
      claimLease = await renewLease(path.join(directory, "lease"), options.claimToken, EXECUCAO_CLAIM_TTL_MS);
    }
    const ocorridoEm = options.at || new Date().toISOString();
    if (markdownDaReentrega.length) atualizarDatasOutbox(directory, markdownDaReentrega, ocorridoEm.slice(0, 10));
    // `outbox_codigo_sha256` so entra quando NAO vazio: o parser de front matter (`metadata.js`)
    // le `chave:` sem valor como CONTAINER `{}`, nao como string vazia, e `String({})` viraria
    // `"[object Object]"` no round-trip -- o hash recalculado divergiria do gravado e TODA
    // devolucao sem `.js` em outbox/codigo (a maioria) passaria a responder EVENT_CHAIN_CORRUPT.
    // Omitir a chave quando nao ha nada a comparar evita a linha vazia por completo.
    const outboxCodigoSha256 = status === "devolvida" ? manifestoCodigoOutbox(directory) : "";
    const event = { version: 1, taskId: id, seq: current.events.length + 1, eventId: options.eventId || crypto.randomUUID(), at: ocorridoEm, type: "tarefa.transicao", payload: { estado_anterior: previous, estado_destino: status, motivo: options.reason || "Transicao operacional.", ...(atorEfetivo ? { ator: atorEfetivo } : {}), ...(options.oportunidade ? { oportunidade: options.oportunidade } : {}), ...(bloqueioSuperado ? { superou_bloqueio: bloqueioSuperado } : {}), ...(options.porCriterioDeMorte ? { por_criterio_de_morte: "sim" } : {}), ...(status === "devolvida" ? { outbox_sha256: digestOutbox(directory), outbox_markdown_sha256: manifestoMarkdownOutbox(directory) } : {}), ...(outboxCodigoSha256 ? { outbox_codigo_sha256: outboxCodigoSha256 } : {}) }, prevHash: current.events.at(-1).hash };
    event.hash = eventHash(event); appendEvent(directory, event);
    const meta = current.projection.metadata;
    const { title, objective, instructions } = projectionFields(directory, id);
    writeAtomic(path.join(directory, "tarefa.md"), renderTask({ id, title, role: meta.papel, objective, instructions, authorship: meta.autoria, lab: meta.lab, classe: meta.classe, prioridade: meta.prioridade, morte: meta.criterio_de_morte, isencaoMorte: meta.isencao_criterio_de_morte, status, createdAt: meta.criado_em, updatedAt: event.at }));
    const result = { event, state: readTask(root, id).state };
    if (claimed) result.claimLease = claimed;
    if (status === "resultado_entregue") releaseLease(path.join(directory, "lease"), options.claimToken);
    if (verdictLease) releaseLease(verdictLease.leaseDir, verdictLease.lease.token);
    return result;
  } catch (error) {
    if (claimed) {
      try { releaseLease(path.join(directory, "lease"), claimed.token); } catch {}
    }
    throw error;
  } finally { if (lease) releaseLease(leaseDir, lease.token); }
}

function parseFlags(argv) {
  const [command, ...rest] = argv, flags = {};
  for (let i = 0; i < rest.length; i += 1) {
    if (!rest[i]?.startsWith("--")) throw taskError("INVALID_ARGUMENT", "Flags invalidas.");
    const key = rest[i].slice(2), next = rest[i + 1];
    if (next !== undefined && !next.startsWith("--")) { flags[key] = next; i += 1; }
    else flags[key] = true;
  }
  return { command, flags };
}
async function main(argv = process.argv.slice(2)) {
  const { command, flags } = parseFlags(argv); if (!flags.root) throw taskError("INVALID_ARGUMENT", "--root e obrigatorio."); let result;
  if (command === "create") result = await createTask(flags.root, { id: flags.id, title: flags.title, role: flags.role, objective: flags.objective, instructions: flags.instructions, lab: flags.lab, classe: flags.classe, prioridade: flags.prioridade, morte: flags.morte, isencaoMorte: flags["isencao-morte"] });
  else if (command === "transition") result = await transitionTask(flags.root, flags.id, flags.status, { reason: flags.reason, ator: flags.ator, oportunidade: flags.oportunidade, superarBloqueio: flags["superar-bloqueio"], porCriterioDeMorte: flags["por-criterio-de-morte"], eventId: flags["event-id"], owner: flags.owner, claimToken: flags["claim-token"], verdictToken: flags["verdict-token"], claimTtlMs: flags["claim-ttl-ms"] ? Number(flags["claim-ttl-ms"]) : undefined, dryRun: flags["dry-run"] === true || flags["dry-run"] === "true" || flags.conferir === true || flags.conferir === "true" });
  else if (command === "list") result = listTasks(flags.root, { status: flags.status ? flags.status.split(",") : undefined });
  else if (command === "recover") result = await recoverTask(flags.root, flags.id);
  else if (command === "reescopo") result = await reescoparTask(flags.root, flags.id, { ator: flags.ator, reason: flags.reason, fonte: flags.fonte, fonteSha256: flags["fonte-sha256"], objective: flags.objective, morte: flags.morte, classe: flags.classe });
  else if (command === "show") result = readTask(flags.root, flags.id);
  else if (command === "verify") { const task = readTask(flags.root, flags.id); result = { ok: true, id: task.state.id, status: task.state.status, events: task.events.length }; }
  else throw taskError("INVALID_ARGUMENT", "Uso: tarefas.js create|transition|recover|reescopo|show|verify --root <dir>.");
  process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
}

// `STATES`, `TERMINAL` e `NEXT` passam a sair daqui porque o painel precisa da ORDEM canonica
// da cadeia para desenhar as colunas do processo, e a alternativa era reescrever a lista de
// estados dentro do painel. Lista de estado repetida ja divergiu nesta arvore: OP-218 mediu
// `planejar.js` e `labs.js` mantendo cada um a sua copia de "estado vivo", ambos esquecendo
// `devolvida` e discordando sobre `em_conformidade`. Exportar e so leitura -- a maquina de
// transicao continua sendo a daqui, e nenhum consumidor muta estes objetos.
module.exports = { CLAIM_TTL_MS, CLASSES, ESTADOS_DE_VEREDITO, ESTADOS_VIVOS, EXECUCAO_CLAIM_TTL_MS, MONTAGEM_TTL_MS, NEXT, PRIORIDADE_MAX, PRIORIDADE_MIN, PRIORIDADE_PADRAO, STATES, TERMINAL, atorDe, atoresDe, createTask, tituloDeTarefa, leaseAtiva, listTasks, bloqueiosAbertos, diretorioLeaseVeredito, estadoDaOportunidade, eventHash, oportunidadeDoUltimoBloqueio, parseFlags, readEvents, readTask, recoverTask, reescoparTask, reduceEvents, resolveWithin, taskContractDigest, transitionTask, validateDeliveryReady, verifyEvents };
if (require.main === module) main().catch((error) => { process.stderr.write(`[${error.code || "ERROR"}] ${error.message}\n`); process.exitCode = 1; });

## research/ferramentas/planejar.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.planejar
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-12
// atualizado_em: 2026-08-26
"use strict";

// Converte oportunidade em tarefa. E a peca que faltava para o ciclo fechar sozinho: antes
// de DEC-004 quem criava tarefa era o dono, e isso fazia dele dependencia — as 15 tarefas
// acabariam e o sistema pararia.
//
// As tres restricoes abaixo nao sao configuracao. Sao o que separa autonomia de fila
// entupida, e por isso vivem no codigo e nao na norma:
//
//   TETO        so cria quando ha vaga. Fila que so cresce e indistinguivel de sistema
//               quebrado, e o custo aparece tres etapas depois, ja pago.
//   MORTE       toda tarefa declara a medicao que a faz falhar. Sem isso o sistema roda
//               para sempre sem concluir nada — a falha exata do loop legado.
//   SEM PROMOVER  o planejador cria investigacao e conserto. Promocao passa pela barra de
//               AGENTS.md secao 2.5, e quem a atravessa e o revisor-integrador.

const fs = require("node:fs");
const path = require("node:path");
const { createTask, ESTADOS_VIVOS, listTasks, tituloDeTarefa } = require("./tarefas");
const { dataLocal, listMarkdownFiles, parseMarkdownFile } = require("./metadata");
const { aferir, resumo } = require("./evidencia");
const { appendHistory } = require("./historico");
const { resolverPapel } = require("./papeis");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const OPORTUNIDADES = path.join(PROJECT_ROOT, "research", "oportunidades");
const RAIZ_TAREFAS = path.join("research", "tarefas");

// Teto da fila: tarefas vivas, isto e, nao concluidas nem canceladas nem falhadas.
//
// DESLIGADO POR DECISAO DO DONO em 2026-09-01. Era 12. O mecanismo continua
// inteiro — `planejar({ teto: N })` e `--teto N` seguem funcionando —, o que
// mudou e o PADRAO: sem numero declarado, nao ha teto.
//
// O que motivou: a varredura de triagem de 31/ago-01/set esvaziou `aberta` (165
// -> 5) e produziu 119 oportunidades `aceita`, todas julgadas boas e esperando
// vaga. Com teto 12, isso e ~10 rodadas de espera, e cada rodada de espera e
// mais evidencia envelhecendo — `aferir` ja acusa 28 das 147 com evidencia
// movida. O teto passou a segurar trabalho ja aprovado em vez de conter fila
// que so cresce.
//
// O QUE O TETO PROTEGIA, e que agora nao esta protegido por ele: a norma do
// planejador dizia "fila que so cresce e indistinguivel de sistema quebrado".
// Isso continua verdade. O que mudou e quem responde por isso: passa a ser
// julgamento de quem planeja, com o numero a vista em `plano.vivas`, e nao um
// limite que decide sozinho. Religar e passar `--teto 12`.
const TETO_PADRAO = Infinity;
// Cota por classe. O teto sozinho nao bastou: em 12/ago as 10 tarefas vivas eram TODAS de
// migracao de linhagem — o legado consumiu a fila inteira e o planejador ficou sem vaga, com
// a fila de oportunidades cheia. Teto compartilhado faz um tipo de trabalho matar o outro
// por ocupacao, sem ninguem decidir isso.
//
// A cota nao limita quem cria migracao; limita quanto da fila a migracao pode ESCONDER do
// planejador. Migracao acima da cota nao conta como vaga ocupada para efeito de planejamento.
const COTA_MIGRACAO = 4;
// Ordem de escolha, por custo de deixar parado — nao por interesse. Espelha a secao 4 do
// papel; mudar aqui sem mudar la deixa a norma mentindo sobre o comportamento.
const PRIORIDADE_TIPO = { defeito: 0, pesquisa: 1, registro: 2 };

// A secao 4 do papel enumera CINCO classes; este arquivo ordenava por tres, e a aproximacao
// tinha consequencia medida. Em 2026-08-15, com o pulso em zero, a triagem encheu as vagas
// com defeitos enquanto 5 oportunidades de pesquisa COM ARTEFATO PRONTO ficavam atras de 11
// defeitos de rastreabilidade (OP-091). `PRIORIDADE_TIPO` fica exportada por compatibilidade
// e para o teste que compara norma e codigo, mas quem ordena agora e `classeDeTriagem`.
const CLASSE = {
  DEFEITO_BLOQUEIA: 1,
  DEFEITO_RASTREABILIDADE: 2,
  PESQUISA_COM_ARTEFATO: 3,
  PESQUISA_SEM_ARTEFATO: 4,
  REGISTRO: 5,
};

// "Defeito que bloqueia" e, nas palavras do papel, "parecer critico aberto contra entidade".
// Isso e mecanico: a oportunidade nomeia entidade que esta no mapa de bloqueios. Classificar
// por `classe_defeito` seria adivinhar — aquela taxonomia descreve o TIPO do defeito, nao se
// ha trabalho a jusante se apoiando no que esta contestado.
//
// A busca cobre TITULO + OPORTUNIDADE, e nao o documento todo. A primeira versao varria
// tambem `porque`, `custo` e `morte`, e ali entidade aparece como PRECEDENTE, nao como alvo:
// revisao adversarial de 2026-08-16 mediu `OP-109` e `OP-112` subindo ao topo absoluto da
// fila porque a secao `Custo estimado` de cada uma cita `T-033` como exemplo de boa pratica
// ("no formato que T-033 ja usa"). Nenhuma das duas e sobre T-033.
//
// Titulo e `## Oportunidade` sao onde mora a afirmacao FALSEAVEL — o que a oportunidade
// declara ser o defeito. Precedente citado no custo nao torna o defeito bloqueante.
const RX_ENTIDADE = /\b([CTRF]-\d{2,3})\b/g;

// "Artefato pronto" (classe 3) contra "sem artefato" (classe 4) NAO e decidivel por maquina
// aqui, e a primeira versao fingiu que era. Ela usava "cita caminho que resolve em disco" e
// declarava, no proprio comentario, que erraria "para o lado de promover pesquisa". A revisao
// adversarial de 2026-08-16 mediu que erra nos DOIS sentidos, na fila real:
//
//   OP-060  promovida a classe 3 citando `research/tarefas/T-034/outbox/propostas.md` — que e
//           a PROVENIENCIA da oportunidade, de onde a ideia veio, e nao dado para a pergunta;
//   OP-076  rebaixada a classe 4 tendo os 4 artefatos prontos e existentes, porque os cita
//           pelo nome (`prova_composicao_j_2u_v1.md`) sem prefixo de diretorio, e o padrao
//           exigia uma barra.
//
// Ajustar o padrao seria afinar um instrumento que mede a coisa errada: presenca de string
// nao e existencia de dado. A distincao passou a ser DECLARADA — `artefato: pronto|ausente`
// no front matter, como `papel_alvo` resolveu o roteamento em OP-028 — e, sem declaracao,
// pesquisa conta como classe 3.
//
// Esse default e escolha, e ela esta do lado do que a regra do vazio existe para fazer:
// quando a ciencia parou, o custo de promover pesquisa que ainda precisa produzir dado e
// menor que o de deixar pesquisa pronta atras de defeito de rastreabilidade. Quem quiser a
// classe 4 declara.
const ARTEFATO = new Set(["pronto", "ausente"]);

// Entidade se procura onde o defeito e AFIRMADO. Ver o comentario de RX_ENTIDADE.
const textoDeAfirmacao = (op) => [op.titulo, op.oportunidade].filter(Boolean).join("\n");

function classeDeTriagem(op, bloqueados) {
  if (op.tipo === "registro") return CLASSE.REGISTRO;
  if (op.tipo === "pesquisa") {
    return ARTEFATO.has(op.artefato) && op.artefato === "ausente"
      ? CLASSE.PESQUISA_SEM_ARTEFATO
      : CLASSE.PESQUISA_COM_ARTEFATO;
  }
  const entidades = [...new Set([...textoDeAfirmacao(op).matchAll(RX_ENTIDADE)].map((m) => m[1]))];
  return entidades.some((e) => bloqueados.has(e)) ? CLASSE.DEFEITO_BLOQUEIA : CLASSE.DEFEITO_RASTREABILIDADE;
}

// A regra do vazio troca 2 e 3, e SO essas duas. A classe 1 continua primeiro, e a frase e do
// proprio protocolo: "pesquisa sobre base contestada nao e pesquisa valida".
function ordemEfetiva(classe, vazioEmVigor) {
  if (!vazioEmVigor) return classe;
  if (classe === CLASSE.DEFEITO_RASTREABILIDADE) return CLASSE.PESQUISA_COM_ARTEFATO;
  if (classe === CLASSE.PESQUISA_COM_ARTEFATO) return CLASSE.DEFEITO_RASTREABILIDADE;
  return classe;
}

// Traducao da ordem de triagem para a prioridade de ATENDIMENTO da tarefa. Sao escalas
// diferentes: a de cima decide o que vira tarefa, esta decide quando a tarefa e servida.
// Espalhadas na faixa 0-9 de proposito, para caber o que o diretor coloca entre elas.
const PRIORIDADE_TAREFA = { defeito: 1, pesquisa: 3, registro: 6 };

// `classe` e cota operacional, mas tambem e a primeira barreira que impede manutencao de
// fluxo de aparecer no pulso como ciencia. O canal do planejador conhece a origem: somente
// oportunidade de pesquisa abre uma tarefa de pesquisa; defeito e registro sao manutencao
// da plataforma de conhecimento. `migracao` continua sendo criada pelo canal proprio.
function classeDaOportunidade(op) {
  return op.tipo === "pesquisa" ? "pesquisa" : "plataforma";
}

// Classe da tarefa. Tarefa criada depois da guarda de classe declara a sua; tarefa anterior
// nao tem o campo, e cai num fallback NOMEADO em vez de virar `pesquisa` por omissao —
// classificar 10 tarefas de migracao como pesquisa zeraria a cota silenciosamente.
function classeDe(tarefa) {
  if (tarefa.classe) return tarefa.classe;
  return /^migrar\b/i.test(String(tarefa.titulo || "").trim()) ? "migracao" : "pesquisa";
}

// A ancora de fim-de-texto era `\Z`, que NAO EXISTE em JavaScript — e o caractere literal
// `Z` (o habito vem de Python, Ruby e PCRE). Com ela o lookahead so fecha quando vem OUTRA
// secao `## `, entao a ULTIMA secao do arquivo nunca casa, e este e um caminho de LEITURA:
// devolve `null` em SILENCIO. Medido em 2026-08-26 nas 475 oportunidades do repositorio:
// hoje nao perde nenhum campo, porque nenhuma das cinco secoes lidas aqui e a ultima de
// algum arquivo — a armadilha esta dormente, nao consertada, e quem move `## Orçamento`
// para o fim do template a acorda sem aviso. `labs.js` carregava o mesmo defeito em duas
// ancoras, e la ele ja estava ATIVO. Aqui `match` sem `replace` deixa `$(?![\s\S])` seguro;
// em `labs.js` nao dava, e por isso la o corte e por linha.
function secao(corpo, titulo) {
  const re = new RegExp(`^##\\s+${titulo}\\s*$([\\s\\S]*?)(?=^##\\s|$(?![\\s\\S]))`, "m");
  const m = corpo.match(re);
  return m ? m[1].replace(/<!--[\s\S]*?-->/g, "").trim() : null;
}

function lerOportunidades() {
  const saida = [];
  if (!fs.existsSync(OPORTUNIDADES)) return saida;
  for (const arquivo of listMarkdownFiles(OPORTUNIDADES)) {
    if (arquivo.endsWith(".log.md")) continue;
    let parsed;
    try { parsed = parseMarkdownFile(arquivo); } catch { continue; }
    const meta = parsed.metadata || {};
    if (meta.tipo_documento !== "investigacao.oportunidade") continue;
    saida.push({
      id: String(meta.id),
      tipo: String(meta.tipo),
      estado: String(meta.estado),
      destino: meta.destino ? String(meta.destino) : "tarefa",
      titulo: (parsed.body.match(/^#\s+\S+\s+—\s+(.+)$/m) || [])[1] || String(meta.id),
      oportunidade: secao(parsed.body, "Oportunidade"),
      porque: secao(parsed.body, "Por que vale"),
      custo: secao(parsed.body, "Custo estimado"),
      morte: secao(parsed.body, "Crit[ée]rio de morte"),
      // Z-004: a oportunidade pode trazer a conta pronta numa secao propria, e ai o
      // planejador nao precisa de --orcamento na linha de comando.
      orcamento: secao(parsed.body, "Or[çc]amento"),
      // `papel_alvo` e a chave que `oportunidades.js` grava. Ate 2026-08-16 esta linha lia
      // `meta.papel`, que nenhuma oportunidade tem: as 60 declaracoes nunca rotearam e toda
      // tarefa do planejador nascia `agente-cientifico`. Medido em T-057 (OP-135).
      // `resolverPapel` traduz papel aposentado para o vivo que o absorveu, e sem ele
      // 56 oportunidades abertas criariam tarefa com `papel: montador-contexto` — papel que
      // nao existe mais desde 2026-08-25 (`research/ferramentas/papeis.js`).
      papel: meta.papel_alvo ? resolverPapel(meta.papel_alvo) : meta.papel ? resolverPapel(meta.papel) : null,
      // `pronto` | `ausente`, opcional. Ausencia nao e erro: significa "nao declarado", e a
      // triagem trata pesquisa nao declarada como classe 3.
      artefato: meta.artefato ? String(meta.artefato) : null,
      caminho: path.relative(PROJECT_ROOT, arquivo).split(path.sep).join("/"),
      // OP-412: a oportunidade e uma MEDICAO, e medicao so vale enquanto o medido nao se
      // mexeu. O veredito e calculado aqui, contra o disco, e nao lido de um campo — campo
      // guardado envelheceria junto com o conteudo que ele deveria vigiar.
      evidencia: aferir(meta),
    });
  }
  return saida;
}

// As cinco perguntas da secao 2 do papel, na parte que da para conferir por maquina. As que
// exigem juizo — duplicata semantica, cabe num ciclo — ficam para o agente que ocupa o papel;
// esta funcao so garante que ele nao consiga pular as verificaveis.
function triar(op, tarefas) {
  const recusas = [];
  if (op.estado !== "aberta" && op.estado !== "aceita") recusas.push(`estado '${op.estado}' nao e candidato`);
  // Marcada para virar lab: nao cabe numa tarefa, entao o planejador a recusaria de qualquer
  // forma — mas em silencio, e ela ficaria parada. Nomear a recusa e o que a encaminha ao
  // curador, que e quem decide se ela vira frente propria.
  if (op.destino === "lab") recusas.push("destino 'lab': cabe ao curador, nao ao planejador");
  if (!op.oportunidade) recusas.push("sem secao 'Oportunidade' preenchida");
  // Vale para TODO tipo, e nao so para pesquisa. Enquanto a triagem exigia apenas de
  // `pesquisa`, uma oportunidade de defeito passava aqui e era recusada logo depois por
  // `criar`, que exige de todas: a candidata aparecia elegivel e nunca virava tarefa. O lado
  // certo da discordancia e o de `criar` — o papel do planejador lista "criar tarefa sem
  // criterio de morte" entre os nunca, sem ressalva por tipo.
  if (!op.morte) recusas.push("sem criterio de morte declarado (obrigatorio em todo tipo)");
  // OP-412: evidencia movida NAO quer dizer afirmacao falsa — quer dizer afirmacao NAO
  // CONFERIDA. Quem conferiu foi quem escreveu, e o arquivo que ele leu ja e outro. Virar
  // tarefa assim gasta um ciclo inteiro de execucao para descobrir no fim que a premissa
  // mudou, que e exatamente o que custou a rodada da `OP-404`: ela afirmava que a aresta
  // `em_conformidade -> bloqueada` nao existia, e `OP-354` a criara no dia anterior.
  //
  // A recusa e reversivel de proposito e por UM comando:
  // `oportunidades.js gravar-medicao --id OP-NNN`, depois de reler. A saida barata e reler;
  // a saida cara e executar contra premissa velha.
  //
  // Sem `medido_em` nao ha recusa. Nao sabemos que envelheceu, e recusar 74 documentos por
  // ausencia de campo novo seria o retroativo obrigatorio que ja mordeu este repositorio
  // duas vezes (`OP-019`, `OP-028`).
  if (op.evidencia && op.evidencia.desatualizada) {
    recusas.push(`${resumo(op.evidencia)} — releia e recertifique com 'oportunidades.js gravar-medicao --id ${op.id}'`);
  }
  const jaTem = tarefas.find((t) => new RegExp(`\\b${op.id}\\b`).test(String(t.titulo || "")));
  if (jaTem) recusas.push(`ja existe tarefa para ${op.id}: ${jaTem.id}`);
  return recusas;
}

function planejar(options = {}) {
  const root = options.root || RAIZ_TAREFAS;
  const teto = Number.isFinite(options.teto) ? options.teto : TETO_PADRAO;
  const ator = String(options.ator || "").trim();
  if (!ator) throw new Error("--ator obrigatorio: quem planeja nao executa, e o fluxo confere.");

  const tarefas = listTasks(root);
  const vivas = tarefas.filter((t) => ESTADOS_VIVOS.has(t.status));
  const migracaoViva = vivas.filter((t) => classeDe(t) === "migracao");
  const cota = Number.isFinite(options.cotaMigracao) ? options.cotaMigracao : COTA_MIGRACAO;
  // Migracao excedente nao ocupa vaga de planejamento. Ela continua na fila e continua sendo
  // executada — o que ela deixa de fazer e bloquear a criacao de trabalho de pesquisa.
  const excedenteMigracao = Math.max(0, migracaoViva.length - cota);
  const ocupadas = vivas.length - excedenteMigracao;
  const vagas = teto - ocupadas;
  const oportunidades = lerOportunidades();

  const candidatas = [];
  const recusadas = [];
  for (const op of oportunidades) {
    const recusas = triar(op, tarefas);
    if (recusas.length) { recusadas.push({ id: op.id, motivos: recusas }); continue; }
    candidatas.push(op);
  }
  // `require` tardio: `despertar.js` ja importa este modulo, e `retrospectiva.js` importa
  // aquele — carregar no topo fecharia o ciclo.
  const { regraDoVazio } = require("./retrospectiva.js");
  const { bloqueios } = require("./revisao-critica.js");
  const vazio = regraDoVazio();
  const bloqueados = new Set(bloqueios(PROJECT_ROOT).keys());

  for (const op of candidatas) op.classe_triagem = classeDeTriagem(op, bloqueados);
  candidatas.sort((a, b) => ordemEfetiva(a.classe_triagem, vazio.emVigor) - ordemEfetiva(b.classe_triagem, vazio.emVigor)
    || a.id.localeCompare(b.id));

  return { vagas, teto, vivas: vivas.length, cota_migracao: cota, migracao_viva: migracaoViva.length, excedente_migracao: excedenteMigracao, regra_do_vazio: vazio, candidatas, recusadas };
}

// Z-004 (migrado de OP-184). O braco 2 do criterio de morte de `T-067` — "falha se a faixa
// aritmetica alcancada nao superar m=4 em nenhum primo novo" — era decidivel por aritmetica
// sobre numeros ja publicados, ANTES de a tarefa rodar: a taxa medida do ponto mais caro ja
// executado dava o piso, e o ponto pedido custava ordens de grandeza a mais. A tarefa rodou
// para confirmar o que a conta ja dizia.
//
// O gatilho e a palavra que a propria norma usa — `faixa` — e nao uma heuristica sobre o
// formato do enunciado. Literal, entao o falso positivo e raro e o falso negativo e honesto:
// quem escreve faixa sem dizer a palavra escapa, e isso e melhor que um portao que recusa
// criterio legitimo no caminho critico do planejador.
//
// O orcamento nao precisa provar que cabe. Precisa EXISTIR e trazer numero: uma conta
// declarada pode ser conferida e refutada; uma faixa sem conta nao pode nem ser discutida.
function exigeOrcamento(morte) {
  return /faixa/i.test(String(morte || ""));
}

function conferirOrcamento(op, options = {}) {
  const morte = op.morte || options.morte;
  if (!exigeOrcamento(morte)) return null;
  const declarado = String(options.orcamento || op.orcamento || "").trim();
  if (!declarado || declarado === "true") {
    throw new Error([
      op.id + ": o criterio de morte nomeia FAIXA e nenhum orcamento foi declarado.",
      "Faixa sem orcamento e decidivel pela aritmetica antes de a tarefa rodar — foi o que",
      "aconteceu em T-067, e a tarefa queimou uma rodada confirmando a conta.",
      "Multiplique a contagem do ponto pela taxa ja publicada e declare o resultado em",
      "--orcamento, ou numa secao '## Orcamento' da oportunidade. Nao precisa provar que",
      "cabe: precisa poder ser conferido.",
    ].join(" "));
  }
  if (!/[0-9]/.test(declarado)) {
    throw new Error(op.id + ": o orcamento declarado nao tem numero nenhum. Um orcamento sem conta nao pode ser conferido nem refutado — diga a contagem do ponto, a taxa usada e o produto.");
  }
  return declarado;
}

// A criacao e um ato separado da triagem, e de proposito: `planejar` inspeciona sem mexer,
// `criar` mexe. Selecionar e agir sao coisas diferentes em todo este fluxo.
async function criar(op, options) {
  const root = options.root || RAIZ_TAREFAS;
  const morte = op.morte || options.morte;
  if (!String(morte || "").trim()) {
    throw new Error(`${op.id}: criterio de morte obrigatorio. Sem a medicao que faz a tarefa falhar, ela nunca termina.`);
  }
  const orcamento = conferirOrcamento(op, options);
  const instrucoes = [
    `Oportunidade de origem: ${op.caminho} (${op.id}).`,
    op.porque ? `Por que vale: ${op.porque.split(/\r?\n/)[0]}` : null,
    op.custo ? `Custo estimado pela oportunidade: ${op.custo.split(/\r?\n/)[0]}` : null,
    "NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador.",
    `CRITERIO DE MORTE: ${String(morte).split(/\r?\n/).join(" ")}`,
    orcamento ? "ORCAMENTO DECLARADO (o criterio nomeia faixa): " + orcamento.split(/[\r\n]+/).join(" ") : null,
    "Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.",
  ].filter(Boolean).join(" ");

  const r = await createTask(root, {
    title: tituloDeTarefa(op.titulo),
    // O papel era fixo em agente-cientifico, e isso produzia tarefa mal-endereçada: uma
    // oportunidade cujo conserto e "o diretor formula o objeto de 16 labs" nao e trabalho de
    // executor, e quem a pegasse bloquearia por falta de autoridade — mais uma rodada
    // queimada pelo mesmo motivo de OP-017. A oportunidade pode declarar `papel:`.
    role: options.papel || op.papel || "agente-cientifico",
    objective: (op.oportunidade || op.titulo).split(/\r?\n/).join(" ").slice(0, 400),
    instructions: instrucoes,
    // O criterio ja vai no texto das instrucoes; aqui vai tambem como CAMPO, porque e assim
    // que a guarda de createTask e a retrospectiva o leem sem parsear prosa.
    morte: String(morte).split(/\r?\n/).join(" "),
    classe: classeDaOportunidade(op),
    prioridade: options.prioridade !== undefined ? options.prioridade : PRIORIDADE_TAREFA[op.tipo],
  });
  // Marcar a origem e o que fecha o laco. Sem isto a OP continua `aberta`, volta a ser
  // candidata na rodada seguinte, e o planejador recria a mesma tarefa indefinidamente — a
  // guarda de duplicata por titulo so atenua, e depende de o titulo casar.
  marcarEmTarefa(op, r.state?.id || r.id);
  return { tarefa: r.state?.id || r.id, oportunidade: op.id };
}

function marcarEmTarefa(op, tarefaId) {
  const arquivo = path.join(PROJECT_ROOT, op.caminho);
  let texto = fs.readFileSync(arquivo, "utf8");
  texto = texto.replace(/^estado: .*$/m, "estado: em_tarefa");
  texto = texto.replace(/^atualizado_em: .*$/m, `atualizado_em: ${dataLocal()}`);
  const i = texto.search(/^## Decis[aã]o\s*$/m);
  const decisao = `\n**Aceita pelo planejador em ${dataLocal()}.** Encaminhada para \`${tarefaId}\`.\n`;
  // Z-033: a versao anterior fazia `texto.slice(0, fim) + decisao` e DESCARTAVA tudo abaixo do
  // titulo — a decisao que o planejador tinha acabado de redigir sumia (medido em OP-564,
  // 2026-09-01). A marca entra logo abaixo do titulo e o resto do documento e preservado.
  if (i === -1) {
    texto = `${texto.replace(/\s*$/, "")}\n\n## Decisão\n${decisao}`;
  } else {
    // Z-038: titulo na ultima linha sem quebra final dava indexOf = -1 e fim = 0 — a marca ia
    // parar antes do front matter. Sem quebra depois do titulo, a marca abre a propria linha.
    const quebra = texto.indexOf("\n", i);
    const fim = quebra === -1 ? texto.length : quebra + 1;
    texto = texto.slice(0, fim) + (quebra === -1 ? "\n" : "") + decisao + texto.slice(fim);
  }
  fs.writeFileSync(arquivo, texto, "utf8");
  try {
    appendHistory(arquivo, {
      motivo: `aceita pelo planejador e encaminhada para ${tarefaId}; sem esta marca a oportunidade voltaria a ser candidata na proxima rodada`,
      // `tipo` faltava, e `appendHistory` nao tem padrao: gravava `tipo_mudanca: undefined`,
      // que o validador recusa. So apareceu quando o planejador criou tarefa pela primeira
      // vez de verdade — ate entao este caminho nunca tinha rodado.
      tipo: "reclassificacao",
      papel: "planejador", origem: "planejar.js", data: dataLocal(), root: PROJECT_ROOT,
    });
  } catch { /* historico ausente nao deve derrubar a criacao da tarefa */ }
}

async function main(argv) {
  const flags = {};
  for (let i = 0; i < argv.length; i += 1) {
    if (!argv[i].startsWith("--")) continue;
    flags[argv[i].slice(2)] = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[(i += 1)] : "true";
  }
  const plano = planejar({ root: flags.root, ator: flags.ator, teto: flags.teto ? Number(flags.teto) : undefined });

  if (flags.criar !== "true") {
    process.stdout.write(`${JSON.stringify({ data: dataLocal(), ...plano, candidatas: plano.candidatas.map((c) => ({ id: c.id, tipo: c.tipo, titulo: c.titulo })) }, null, 2)}\n`);
    return 0;
  }
  if (plano.vagas <= 0) {
    console.log(`fila cheia: ${plano.vivas}/${plano.teto} tarefas vivas. Nada criado — teto existe para isso.`);
    return 0;
  }
  const criadas = [];
  for (const op of plano.candidatas.slice(0, plano.vagas)) {
    try { criadas.push(await criar(op, { root: flags.root, orcamento: flags.orcamento })); }
    catch (e) { console.log(`[recusada] ${e.message}`); }
  }
  console.log(criadas.length ? criadas.map((c) => `${c.tarefa} <- ${c.oportunidade}`).join("\n") : "nenhuma candidata elegivel");
  console.log(`${plano.vivas} vivas antes, ${plano.vagas} vaga(s), ${plano.recusadas.length} oportunidade(s) recusada(s) na triagem`);
  return 0;
}

if (require.main === module) {
  main(process.argv.slice(2))
    .then((c) => { process.exitCode = c; })
    .catch((e) => { console.error(`[PLANEJAR] ${e.message}`); process.exitCode = 1; });
}

module.exports = { conferirOrcamento, exigeOrcamento, CLASSE, PRIORIDADE_TAREFA, PRIORIDADE_TIPO, TETO_PADRAO, classeDaOportunidade, classeDeTriagem, criar, lerOportunidades, ordemEfetiva, planejar, triar };

## research/ferramentas/oportunidades.js

// research-meta
// id: research.ferramentas.oportunidades
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-05
// atualizado_em: 2026-08-14
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { dataLocal, listMarkdownFiles, parseMarkdownFile } = require("./metadata");
const { appendHistory, createHistory } = require("./historico");
const { aferir, digestDe, formatarDeclaracao, resumo } = require("./evidencia");
const { papelAposentado, resolverPapel } = require("./papeis");

const TYPES = new Set(["pesquisa", "defeito", "registro"]);

// Classe do defeito. Nasceu de uma revisao adversarial que mediu 19 achados numa sessao e
// mostrou que eles nao eram 19 problemas: eram poucas formas repetidas. Sem o campo, a
// retrospectiva agrega contagem e nao causa.
//
// As duas primeiras sao os eixos que sobreviveram a revisao — a taxonomia anterior, de cinco
// classes, foi derrubada por mapear os INSTRUMENTOS de descoberta em vez das falhas:
//
//   divergencia-nao-comparada   duas representacoes do mesmo fato que nada comparava, ate o
//                               primeiro exercicio real. Norma x codigo, hash x bytes do git,
//                               documento x documento, codigo x primeira execucao;
//   conclusao-alem-da-amostra   conclusao afirmada sobre universo maior que o medido. Foi o que
//                               reprovou a entrega de T-032, e o que produziu quatro erros de
//                               auditoria na mesma sessao;
//   regressao                   funcionava e parou. NAO e caminho novo — distinguir importa
//                               porque ledger de primeira execucao fica calado aqui;
//   residuo-de-conserto         criado por consertar outra coisa;
//   passivo-cientifico          o registro de pesquisa e fino, e isso nao e defeito do sistema;
//   nao-classificada            declarado, para defeito encerrado antes do campo existir.
//                               Classificar a posteriori seria atribuir causa que ninguem
//                               observou — o erro que `migradoVerbatim` existe para impedir.
const CLASSES_DEFEITO = new Set([
  "divergencia-nao-comparada",
  "conclusao-alem-da-amostra",
  "regressao",
  "residuo-de-conserto",
  "passivo-cientifico",
  "nao-classificada",
]);
const STATES = new Set(["aberta", "aceita", "em_tarefa", "recusada", "encerrada"]);
const LOCK_RETRIES = 50;
const LOCK_WAIT_MS = 40;

function projectRoot() {
  return path.resolve(__dirname, "..", "..");
}

function dirs() {
  const base = path.join(projectRoot(), "research", "oportunidades");
  return { base, ledger: path.join(base, "RESERVAS.jsonl"), lock: path.join(base, ".reserva.lock") };
}

function stripDiacritics(text) {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function slugify(text) {
  return stripDiacritics(String(text))
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
    .slice(0, 60);
}

function readLedger() {
  const { ledger } = dirs();
  if (!fs.existsSync(ledger)) return [];
  return fs.readFileSync(ledger, "utf8").split(/\r?\n/).filter(Boolean).map((line) => JSON.parse(line));
}

// Alocacao atomica: lockfile exclusivo. Ler o maior ID e somar 1 sem lock ja produziu
// dois OP-046 distintos em escritas concorrentes.
function withLock(action) {
  const { lock } = dirs();
  fs.mkdirSync(path.dirname(lock), { recursive: true });
  let handle = null;
  for (let attempt = 0; attempt < LOCK_RETRIES; attempt += 1) {
    try {
      handle = fs.openSync(lock, "wx");
      break;
    } catch (error) {
      if (error.code !== "EEXIST") throw error;
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, LOCK_WAIT_MS);
    }
  }
  if (handle === null) throw new Error("lock de reserva ocupado; tente novamente");
  try {
    fs.writeSync(handle, `${process.pid}`);
    return action();
  } finally {
    fs.closeSync(handle);
    fs.rmSync(lock, { force: true });
  }
}

function reserveId() {
  return withLock(() => {
    const { ledger } = dirs();
    const highest = readLedger().reduce((max, entry) => Math.max(max, entry.numero), 0);
    const numero = highest + 1;
    const record = { numero, id: `OP-${String(numero).padStart(3, "0")}`, reservado_em: new Date().toISOString() };
    fs.appendFileSync(ledger, `${JSON.stringify(record)}\n`, "utf8");
    return record;
  });
}

function listOpportunities() {
  const { base } = dirs();
  if (!fs.existsSync(base)) return [];
  return listMarkdownFiles(base, { exclude: ["_templates"] })
    .filter((file) => !file.endsWith(".log.md"))
    .map((file) => {
      try {
        const { metadata } = parseMarkdownFile(file);
        return metadata && metadata.tipo_documento === "investigacao.oportunidade"
          ? { file, metadata }
          : null;
      } catch { return null; }
    })
    .filter(Boolean)
    .sort((a, b) => String(a.metadata.id).localeCompare(String(b.metadata.id)));
}

// `secoes` preenche o corpo em vez do template. Oportunidade emitida por ferramenta precisa
// nascer preenchida: `planejar.triar` recusa "sem secao 'Oportunidade' preenchida", entao uma
// OP automatica com o template vazio entraria na fila para nunca sair dela.
// `papel_alvo` e OPCIONAL de proposito. A oportunidade que o pediu (`OP-028`) enxergava
// duas rotas — campo novo no schema, migrando as 27 existentes, ou casar por mencao
// literal, barato e ruidoso — e descartava a primeira pelo custo da migracao. O campo
// opcional e a terceira: quem registra declara o papel quando sabe, ausencia significa
// "nao roteada por declaracao", e nenhuma das 27 precisa mudar. Retroativo obrigatorio ja
// mordeu este repositorio uma vez, no `objeto` da OP-019.
function createOpportunity({ titulo, tipo, origem, data, destino, classe, papelAlvo, secoes = {}, motivoHistorico }) {
  if (!TYPES.has(tipo)) throw new Error(`--tipo deve ser ${[...TYPES].join(" | ")}`);
  // Exigido so de `defeito`, e so na CRIACAO. Retroativo obrigatorio ja mordeu este repositorio
  // uma vez: OP-019 exigiu `objeto` de 18 labs migrados, 16 receberam texto vazio, a metrica
  // passou a contar o texto vazio, e virou T-034 — que segue sem executor.
  if (tipo === "defeito") {
    if (!classe) throw new Error(`--classe obrigatoria em tipo 'defeito': ${[...CLASSES_DEFEITO].join(" | ")}`);
    if (!CLASSES_DEFEITO.has(classe)) throw new Error(`--classe invalida '${classe}': ${[...CLASSES_DEFEITO].join(" | ")}`);
  }
  if (!titulo) throw new Error("--titulo e obrigatorio");
  if (!origem) throw new Error("--origem e obrigatorio: nomeie a tarefa ou artefato onde apareceu");
  if (papelAlvo) {
    // Separador de caminho e recusado ANTES do `existsSync`, e nao e paranoia: desde que
    // `papeis/aposentados/` existe, `--papel-alvo aposentados/montador-contexto` encontraria
    // arquivo e a OP nasceria apontando para um papel morto, que `resolverPapel` nao traduz
    // e `planejar` cunharia numa tarefa viva. Papel e nome, nao caminho.
    if (/[\\/]/.test(papelAlvo)) throw new Error(`--papel-alvo '${papelAlvo}' e caminho, nao nome de papel: use o nome simples, sem barra`);
    if (papelAposentado(papelAlvo)) throw new Error(`--papel-alvo '${papelAlvo}' foi aposentado e nao recebe rota nova. Veja research/ferramentas/papeis.js para o papel que absorveu o trabalho.`);
    const doc = path.join(projectRoot(), "research", "governanca", "papeis", `${papelAlvo}.md`);
    if (!fs.existsSync(doc)) throw new Error(`--papel-alvo '${papelAlvo}' nao tem documento em research/governanca/papeis/: papel que nao existe nao recebe rota`);
  }
  const { base } = dirs();
  fs.mkdirSync(base, { recursive: true });
  const record = reserveId();
  const file = path.join(base, `${record.id}-${slugify(titulo)}.md`);
  const secao = (titulo_, valor, placeholder) => [`## ${titulo_}`, "", valor ? String(valor).trim() : placeholder, ""];
  // Secao presente em TODO tipo: `planejar.triar` e `criar` exigem o criterio de qualquer
  // oportunidade, e um template que so o oferece a `pesquisa` produz candidata que passa na
  // triagem e morre na criacao.
  const morte = secao("Critério de morte", secoes.morte, "<!-- obrigatório: a medição que faria a tarefa derivada falhar -->");
  fs.writeFileSync(file, [
    "---",
    `id: ${record.id}`,
    "tipo_documento: investigacao.oportunidade",
    "estado_documental: ativo",
    "autoria: Guilherme Farias Lima",
    `tipo: ${tipo}`,
    ...(classe ? [`classe_defeito: ${classe}`] : []),
    "estado: aberta",
    `origem: ${origem}`,
    ...(destino === "lab" ? ["destino: lab"] : []),
    ...(papelAlvo ? [`papel_alvo: ${papelAlvo}`] : []),
    `criado_em: ${data}`,
    `atualizado_em: ${data}`,
    "---",
    "",
    `# ${record.id} — ${titulo}`,
    "",
    ...secao("Oportunidade", secoes.oportunidade, "<!-- uma frase falseável -->"),
    ...secao("Por que vale", secoes.porque, "<!-- ganho concreto, e o que se perde ao não fazer -->"),
    ...secao("Custo estimado", secoes.custo, "<!-- ordem de grandeza, e o que a torna cara -->"),
    ...morte,
    ...secao("Busca de duplicata", secoes.duplicata, "<!-- o que foi buscado, e o que foi encontrado -->"),
    "## Decisão", "", "<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->", "",
  ].join("\n"), "utf8");

  // Historico no MESMO ato, como manda o protocolo. Ate aqui a criacao so IMPRIMIA o lembrete
  // de criar o log depois, e o esquecimento derrubava o preflight — OP-017 nasceu assim.
  try {
    createHistory(file, {
      motivo: motivoHistorico || `achado em ${origem}: ${titulo}`,
      papel: "sistema", origem, data,
    });
  } catch (error) {
    // Historico e obrigatorio, mas nao pode desfazer a OP ja escrita: quem falha aqui deixa a
    // OP sem log e o preflight avisa, que e melhor que perder o achado.
    console.error(`[OPORTUNIDADES] historico nao criado para ${record.id}: ${error.message}`);
  }
  // OP-134: a projecao e consumida como fila, portanto criar no disco sem projeta-la no
  // mesmo ato escondia os IDs novos ate uma rodada manual de `fila`. Como no historico, uma
  // falha da projecao nao apaga o documento canonico que acabou de nascer.
  try {
    writeQueue();
  } catch (error) {
    console.error(`[OPORTUNIDADES] fila nao regenerada depois de ${record.id}: ${error.message}`);
  }
  return { id: record.id, file };
}

function renderQueue() {
  const items = listOpportunities();
  const byState = (state) => items.filter((item) => item.metadata.estado === state);
  const row = (item) => {
    const meta = item.metadata;
    const name = path.basename(item.file, ".md");
    // OP-412: a coluna existe para a fila se denunciar sozinha. Sem ela, a unica forma de
    // saber que uma linha envelheceu era abrir o documento e reconferir a mao — que e
    // precisamente o que ninguem faz em 267 linhas.
    const v = aferir(meta);
    const idade = v.desatualizada ? "**movida**" : v.declarou ? "ok" : "—";
    return `| ${meta.id} | \`${meta.tipo}\` | ${meta.estado} | ${idade} | ${meta.origem} | ${meta.criado_em} | [[research/oportunidades/${name}]] |`;
  };
  const section = (title, rows) => [
    `## ${title}`, "",
    rows.length ? "| ID | tipo | estado | evidência | origem | criada | documento |" : "_vazio._",
    ...(rows.length ? ["|:--:|:----:|:------:|:---------:|--------|:------:|-----------|", ...rows.map(row)] : []),
    "",
  ];
  return [
    "---",
    "id: research.projecao.fila-oportunidades",
    "tipo_documento: operacao.fila",
    "estado_documental: ativo",
    "autoria: Guilherme Farias Lima",
    `criado_em: ${dataLocal()}`,
    `atualizado_em: ${dataLocal()}`,
    "---",
    "",
    "# Fila de oportunidades — projeção",
    "",
    "**Gerado por** `node research/ferramentas/oportunidades.js fila`. Não editar à mão:",
    "divergência entre esta projeção e os documentos é defeito da projeção.",
    "",
    `Total: ${items.length}.`,
    "",
    "A coluna **evidência** compara os digests de `medido_em` com os arquivos no disco de",
    "hoje: `ok` = intacta, `movida` = o que a oportunidade mediu mudou depois de ela ser",
    "escrita e a afirmação **não foi conferida** contra o estado atual, `—` = sem `medido_em`,",
    "não aferível por declaração. `movida` bloqueia a triagem até alguém reler e rodar",
    "`node research/ferramentas/oportunidades.js gravar-medicao --id OP-NNN`.",
    "",
    ...section("Aguardando triagem do planejador", byState("aberta")),
    ...section("Aceitas", [...byState("aceita"), ...byState("em_tarefa")]),
    ...section("Recusadas", byState("recusada")),
    ...section("Encerradas", byState("encerrada")),
  ].join("\n");
}

function writeQueue(output = path.join(projectRoot(), "research", "projecoes", "fila-oportunidades.md")) {
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, `${renderQueue()}\n`, "utf8");
  return output;
}

// A fila envelhece porque a OP e uma MEDICAO e nada ligava a medicao ao que foi medido.
// `aferir` recalcula na hora, contra o disco: nao guarda veredito, porque veredito guardado
// envelhece igual ao conteudo que ele pretende vigiar.
//
// `--gravar` e a recertificacao, e o verbo importa: gravar e afirmar "reli o arquivo hoje e
// e este". Quem grava sem reler carimba, e o carimbo custa mais caro que a OP velha — a OP
// velha ao menos se denuncia pela data.
function aferirFila({ estados, somenteMovidas } = {}) {
  const alvos = new Set(estados || ["aberta", "aceita", "em_tarefa"]);
  const linhas = [];
  for (const item of listOpportunities()) {
    const meta = item.metadata;
    if (!alvos.has(String(meta.estado))) continue;
    const veredito = aferir(meta);
    if (somenteMovidas && !veredito.desatualizada) continue;
    linhas.push({ id: meta.id, estado: meta.estado, criado: meta.criado_em, file: item.file, veredito });
  }
  return linhas;
}

function gravarMedicao(id, caminhos) {
  const alvo = listOpportunities().find((x) => String(x.metadata.id) === id);
  if (!alvo) throw new Error(`oportunidade '${id}' nao encontrada`);
  const declarar = caminhos && caminhos.length
    ? caminhos
    : aferir(alvo.metadata).movidos.concat(aferir(alvo.metadata).intactos).map((x) => x.caminho);
  if (!declarar.length) throw new Error(`${id}: nada a gravar — passe os caminhos com --arquivos a,b,c`);
  const linhas = [...new Set(declarar)].sort().map((c) => {
    const d = digestDe(c);
    if (d === null) throw new Error(`${id}: '${c}' nao existe ou esta fora do projeto`);
    return `  - ${formatarDeclaracao(c, d)}`;
  });
  const bruto = fs.readFileSync(alvo.file, "utf8");
  const bloco = `medido_em:\n${linhas.join("\n")}`;
  const novo = /^medido_em:(?:\n[ ]+- .*)*$/m.test(bruto)
    ? bruto.replace(/^medido_em:(?:\n[ ]+- .*)*$/m, bloco)
    : bruto.replace(/^(atualizado_em: .*)$/m, `${bloco}\n$1`);
  if (novo === bruto) throw new Error(`${id}: nao consegui ancorar 'medido_em' no front matter`);
  fs.writeFileSync(alvo.file, novo, "utf8");
  return linhas.length;
}

function parseArgs(argv) {
  const options = {};
  for (let index = 0; index < argv.length; index += 1) {
    if (!argv[index].startsWith("--")) continue;
    const key = argv[index].slice(2);
    options[key] = argv[index + 1] && !argv[index + 1].startsWith("--") ? argv[(index += 1)] : "true";
  }
  return options;
}

// Z-003 (migrado de OP-100). Encerrar uma oportunidade NAO era um comando: mudava-se o campo
// `estado` a mao. Sem ato, nao havia onde conferir nada — e o efeito medido foi um parecer
// bloqueante que continuava aberto contra a tarefa de origem depois de a causa que ele mediu
// ter sido consertada fora dela. Ninguem reavaliava, porque ninguem era avisado.
//
// O portao NAO decide: ele recusa em silencio nenhum caso. Ou o parecer e reavaliado antes, ou
// quem encerra diz por escrito por que ele nao impede — e a frase fica no historico.
function pareceresBloqueantesDaOrigem(record, raiz = projectRoot()) {
  const origem = String(record.origem || "");
  const alvo = (origem.match(/T-[0-9]{2,}/) || [])[0];
  if (!alvo) return { alvo: null, pareceres: [] };
  // require tardio: `revisao-critica` nao depende deste modulo, mas carregar em cima ligaria
  // dois modulos que hoje so se encontram no consumidor.
  const { pareceresEm } = require("./revisao-critica");
  const raizResearch = path.join(raiz, "research");
  const pareceres = pareceresEm(raizResearch, alvo, raiz)
    .filter((p) => p.estado === "aberta" && p.severidade === "bloqueante");
  return { alvo, pareceres };
}

function encerrarOportunidade(id, { motivo, papel, mesmoComParecer, raiz = projectRoot() } = {}) {
  if (!new RegExp("^OP-\\d{3,}$").test(String(id || ""))) throw new Error("--id obrigatorio no formato OP-NNN");
  if (!motivo || String(motivo).trim().length < 20) throw new Error("--motivo obrigatorio, minimo 20 caracteres");
  const dir = path.join(raiz, "research", "oportunidades");
  const nome = fs.readdirSync(dir).find((a) => a.startsWith(id + "-") && a.endsWith(".md") && !a.endsWith(".log.md"));
  if (!nome) throw new Error("oportunidade nao encontrada: " + id);
  const arquivo = path.join(dir, nome);
  const record = parseMarkdownFile(arquivo).metadata || {};
  if (record.estado === "encerrada") throw new Error(id + " ja esta encerrada");
  const { alvo, pareceres } = pareceresBloqueantesDaOrigem(record, raiz);
  if (pareceres.length && mesmoComParecer !== true) {
    const lista = pareceres.map((p) => p.id).join(", ");
    throw new Error([
      "ha " + pareceres.length + " parecer(es) bloqueante(s) aberto(s) contra " + alvo,
      "que esta oportunidade cita na origem: " + lista + ".",
      "Reconfira antes de encerrar: se a causa que o parecer mediu foi consertada, o parecer",
      "precisa ser reavaliado, e nao esquecido. Para encerrar assim mesmo, use",
      "--mesmo-com-parecer true e diga no --motivo por que o parecer nao impede.",
    ].join(" "));
  }
  let texto = fs.readFileSync(arquivo, "utf8");
  texto = texto.replace(new RegExp("^estado:\\s*.+$", "m"), "estado: encerrada")
    .replace(new RegExp("^atualizado_em:\\s*.+$", "m"), "atualizado_em: " + dataLocal());
  fs.writeFileSync(arquivo, texto, "utf8");
  const sufixo = pareceres.length ? " [encerrada com " + pareceres.length + " parecer(es) bloqueante(s) aberto(s): " + pareceres.map((p) => p.id).join(", ") + "]" : "";
  try {
    appendHistory(arquivo, { motivo: String(motivo).trim() + sufixo, papel: papel || "sistema", origem: "oportunidades.js encerrar", tipo: "reclassificacao" });
  } catch (error) {
    console.error("[OPORTUNIDADES] historico nao registrado para " + id + ": " + error.message);
  }
  return { id, arquivo: path.relative(raiz, arquivo).split(path.sep).join("/"), alvo, pareceres: pareceres.map((p) => p.id) };
}

// A fila de oportunidades e SO CIENCIA (regra do dono, 2026-08-26). Ferramenta do proprio
// fluxo, norma, processo e texto sao da zeladoria. A regra existia so dentro de
// `zeladoria.js criar` — que recusa o que nao e dela — e nada nesta ponta. Resultado medido no
// mesmo dia: `OP-466` nasceu aqui sobre `tarefas.js`, ferramenta do fluxo. A regra vazava a
// cada rodada dos agentes.
//
// ROTEIA, NAO RECUSA. Recusar faria o agente perder o achado no meio da rodada, e achado
// perdido e pior que achado na fila errada. O item nasce na zeladoria ja preenchido e a saida
// diz onde foi parar.
//
// O julgamento e conservador de proposito, porque so ha o TITULO para ler:
//   - nenhum arquivo nomeado  -> oportunidade (nao da para julgar, e o padrao e nao mexer);
//   - algum alvo de ciencia   -> oportunidade (dois alvos, vence o mais alto);
//   - TODOS de fluxo ou norma -> zeladoria.
// Assim o desvio so acontece quando o titulo e inequivoco.
//
// LIMITE DECLARADO: o desvio vive na CLI, nao em `createOpportunity`. Quem cria por codigo —
// hoje so `retrospectiva.js emitir` — continua produzindo oportunidade. E deliberado:
// `emitir` deduplica procurando por chave em `research/oportunidades/`, entao um achado
// roteado para a zeladoria sumiria da busca e seria recriado a CADA retrospectiva. Trocar a
// fila sem trocar a deduplicacao junto compraria um defeito pior que o que resolve.
//
// Tamanho do residuo, medido em 2026-08-26: das 3 oportunidades ja nascidas por essa via, 1
// seria desviada. Os agentes usam a CLI, que e o caminho que vazava de verdade.
const ARQUIVO_NO_TITULO = /(?:^|[\s`(\[,])((?:[A-Za-z0-9_.-]+\/)*[A-Za-z0-9_.-]+\.(?:js|mjs|cjs|md|json|py|c|h|cpp|cu|sh|tex))(?::\d+)?/g;

// DECLARACAO VENCE HEURISTICA, e ate 2026-09-07 vencia ao contrario. `--papel-alvo
// agente-cientifico` e o autor dizendo, por escrito, que o achado e da fila de ciencia; o
// desvio le so o TITULO, que e heuristica por construcao — e o titulo perdia. A precedencia
// certa ja esta escrita em `DESPERTAR.md` secao 2 para a rota de oportunidades: "as declaradas
// em `papel_alvo` primeiro — alguem as declarou, contra a mencao, que e heuristica".
//
// Medido em `Z-057`/`Z-058`: `agente-3` decidiu a proposta 3 de `T-105` como oportunidade com
// `papel-alvo: agente-cientifico`, e o roteador a mandou para a zeladoria porque o titulo
// nomeia `retrospectiva.js`. O achado so voltou para a fila certa porque um zelador o promoveu
// a mao uma rodada depois.
//
// O CORTE E ESTREITO DE PROPOSITO: so `agente-cientifico` bloqueia o desvio, e nao um
// `--papel-alvo` qualquer. Achado de fluxo tem papel-alvo de fluxo (`diretor`, `planejador`,
// `zelador`), e esses continuam sendo desviados normalmente — a fila de oportunidades e so
// ciencia, e e o papel cientifico que a nomeia.
//
// O QUE ISTO NAO CONSERTA, e a medicao esta em `Z-058`: o roteador continua cego a alvo de
// ciencia sem extensao de arquivo. `RES-T-105` e artefato de tarefa e nao casa
// `ARQUIVO_NO_TITULO`, que exige extensao, entao a clausula "algum alvo de ciencia ->
// oportunidade" nao roda para ele. Medido sobre os 57 itens da zeladoria em 2026-09-07: 20
// citam um `T-NNN` no titulo e 2 citam `RES-T-NNN`, e em ambos os grupos a maioria cita a
// tarefa como ONDE FOI MEDIDO, nao como o que o conserto muda — `Z-050` nomeia `RES-T-148` e e
// legitimamente de fluxo (`montar-contexto.js` cunha bundle_id novo). Alargar o token trocaria
// um desvio errado por outro, e escolher qual erro custa menos e decisao de escopo, que o
// zelador nao toma (papel, secao 5).
const PAPEL_DE_CIENCIA = new Set(["agente-cientifico"]);

function rotaDoTitulo(titulo, papelAlvo) {
  if (papelAlvo && PAPEL_DE_CIENCIA.has(String(papelAlvo).trim())) return null;
  const { filaDoAlvo } = require("./zeladoria");
  const alvos = [];
  let m;
  ARQUIVO_NO_TITULO.lastIndex = 0;
  while ((m = ARQUIVO_NO_TITULO.exec(String(titulo || "")))) alvos.push(m[1]);
  if (!alvos.length) return null;
  const rotas = alvos.map((a) => filaDoAlvo(a)).filter((r) => r !== "SEM_ALVO");
  if (!rotas.length || rotas.some((r) => r === "OP-ciencia")) return null;
  return { fila: "zeladoria", alvo: alvos[0] };
}

function main(argv) {
  const [command, ...rest] = argv;
  const options = parseArgs(rest);

  if (command === "criar") {
    const titulo = options.titulo !== "true" ? options.titulo : null;
    const papelAlvoBruto = options["papel-alvo"] !== "true" ? options["papel-alvo"] : undefined;
    const rota = options["forcar-op"] === "true" ? null : rotaDoTitulo(titulo, papelAlvoBruto);
    if (rota) {
      const { criar: criarZeladoria } = require("./zeladoria");
      const z = criarZeladoria({
        titulo, alvo: rota.alvo,
        origem: options.origem !== "true" ? options.origem : "roteado de oportunidades.js",
      });
      console.log(`${z.id} -> ${z.arquivo}`);
      console.log(`ROTEADO: o titulo nomeia so \`${rota.alvo}\`, que e ferramenta do fluxo ou norma.`);
      console.log("A fila de oportunidades e so ciencia; este achado nasceu na zeladoria, que termina toda rodada em zero.");
      console.log("Se o roteamento estiver errado, refaca com --forcar-op true e diga no corpo por que e ciencia.");
      return 0;
    }
    const created = createOpportunity({
      titulo,
      tipo: options.tipo,
      classe: options.classe !== "true" ? options.classe : undefined,
      origem: options.origem !== "true" ? options.origem : null,
      destino: options.destino !== "true" ? options.destino : undefined,
      papelAlvo: papelAlvoBruto,
      data: options.data && options.data !== "true" ? options.data : dataLocal(),
    });
    console.log(`${created.id} -> ${path.relative(projectRoot(), created.file).replace(/\\/g, "/")}`);
    console.log("historico criado no mesmo ato; preencha o corpo do documento antes de a fila ser triada");
    return 0;
  }

  if (command === "fila") {
    const output = writeQueue();
    console.log(`projecao regenerada: ${path.relative(projectRoot(), output).replace(/\\/g, "/")}`);
    return 0;
  }

  if (command === "aferir") {
    const somenteMovidas = Boolean(options.movidas);
    const linhas = aferirFila({ somenteMovidas });
    for (const l of linhas) {
      const marca = l.veredito.desatualizada ? "MOVIDA " : l.veredito.declarou ? "ok     " : "-      ";
      console.log(`${marca} ${l.id} [${l.estado}] criada ${l.criado} — ${resumo(l.veredito)}`);
    }
    const todas = aferirFila({});
    const movidas = todas.filter((l) => l.veredito.desatualizada).length;
    const semDecl = todas.filter((l) => !l.veredito.declarou).length;
    console.log("");
    console.log(`${todas.length} na fila | ${movidas} com evidencia movida | ${semDecl} sem 'medido_em'`);
    // Sai 0 de proposito: envelhecer nao e erro de build, e um portao vermelho por 83 OPs
    // velhas viraria portao ignorado. O numero e o sinal.
    return 0;
  }

  if (command === "gravar-medicao") {
    const id = options.id !== "true" ? options.id : null;
    if (!id) throw new Error("uso: gravar-medicao --id OP-NNN [--arquivos a,b,c]");
    const arquivos = options.arquivos && options.arquivos !== "true"
      ? String(options.arquivos).split(",").map((x) => x.trim()).filter(Boolean) : null;
    const n = gravarMedicao(id, arquivos);
    console.log(`${id}: ${n} arquivo(s) recertificados contra o disco de hoje`);
    return 0;
  }

  if (command === "encerrar") {
    const r = encerrarOportunidade(options.id, { motivo: options.motivo, papel: options.papel !== "true" ? options.papel : null, mesmoComParecer: options["mesmo-com-parecer"] === "true" || options["mesmo-com-parecer"] === true });
    console.log(r.id + " -> encerrada" + (r.pareceres.length ? " (por cima de " + r.pareceres.join(", ") + ")" : ""));
    return 0;
  }
  if (command === "listar") {
    // Os dois filtros existem porque a ordem do despertar passou a citar este comando: ela
    // cabe 12 oportunidades e diz quantas ficaram de fora, e "veja o resto" so vale se o
    // comando indicado mostrar O RESTO daquela ordem — nao as 460 do arquivo inteiro,
    // encerradas junto. `--papel-alvo` traduz papel aposentado, como o roteador faz.
    const alvo = options["papel-alvo"] ? resolverPapel(options["papel-alvo"]) : null;
    const estado = options.estado ? String(options.estado).trim() : null;
    const items = listOpportunities().filter(({ metadata }) => {
      if (estado && metadata.estado !== estado) return false;
      if (alvo && resolverPapel(metadata.papel_alvo) !== alvo) return false;
      return true;
    });
    items.forEach(({ metadata }) => console.log(`${metadata.id} [${metadata.tipo}/${metadata.estado}] ${metadata.origem}`));
    const filtro = [alvo && `papel-alvo=${alvo}`, estado && `estado=${estado}`].filter(Boolean).join(", ");
    console.log(`${items.length} oportunidade(s)${filtro ? ` (${filtro})` : ""}`);
    return 0;
  }

  console.log("uso: oportunidades.js <criar|fila|listar|encerrar|aferir|gravar-medicao> [--titulo T] [--tipo pesquisa|defeito|registro] [--origem O] [--destino tarefa|lab] [--papel-alvo P] [--estado aberta|em_tarefa|encerrada] [--id OP-NNN] [--motivo M] [--mesmo-com-parecer true]");
  return 1;
}

if (require.main === module) {
  try {
    process.exitCode = main(process.argv.slice(2));
  } catch (error) {
    console.error(`[OPORTUNIDADES] ${error.message}`);
    process.exitCode = 1;
  }
}

module.exports = { rotaDoTitulo, encerrarOportunidade, pareceresBloqueantesDaOrigem, CLASSES_DEFEITO, STATES, TYPES, aferirFila, createOpportunity, gravarMedicao, listOpportunities, main, renderQueue, reserveId, writeQueue };

## research/ferramentas/retrospectiva.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.retrospectiva
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-12
// atualizado_em: 2026-09-01
"use strict";

// Mede o proprio fluxo. E a peca que separa um sistema que RODA de um que MELHORA: sem ela,
// um planejador que formula mal ou um diretor que abre lab sem rota erram indefinidamente, e
// o erro so aparece como fila que nao anda.
//
// A medida central e uma distincao que o resto da arquitetura ja tornou registravel:
//
//   morreu PELO CRITERIO      a tarefa mediu o que prometeu e o efeito nao estava la.
//                             Isso e RESULTADO, e uma taxa saudavel dele e sinal de que os
//                             criterios de morte tem dente.
//   morreu SEM criterio       a tarefa nao chegou a testar o que prometia. Defeito de
//                             formulacao — de quem escreveu a tarefa, nao de quem executou.
//
// `DEC-004` ja avisava: se a taxa de morte pelo criterio for zero, o criterio e decorativo.
// Esta ferramenta e o que torna essa frase verificavel em vez de retorica.
//
// Ela NAO conserta nada. Mede, e registra oportunidade quando o padrao passa do limiar —
// consertar e de quem tem o papel.
//
// Desde 2026-08-14 ela tambem emite o PULSO DA PESQUISA (protocolo pulso-da-pesquisa.md):
// o fluxo e meio, e um sistema pode passar em toda medida de fluxo enquanto zera a ciencia.
// O pulso mede o fim — hipoteses testadas, movimento epistemologico, labs vivos — e a regra
// do vazio do protocolo dispara por ele.

const fs = require("node:fs");
const path = require("node:path");
const { dataLocal, listMarkdownFiles, parseMarkdownFile } = require("./metadata");
const { listTasks, readTask } = require("./tarefas");
const { alvoCobre, bloqueios } = require("./revisao-critica");
const { ler: lerLabs } = require("./labs");
const { createOpportunity, listOpportunities } = require("./oportunidades");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const RAIZ_TAREFAS = path.join("research", "tarefas");
const TERMINAIS = new Set(["concluida", "falhou", "cancelada"]);

// Limiares. Sao julgamento declarado, nao lei — mas ficam no codigo para que mudar a regua
// seja um ato visivel em vez de uma leitura generosa do relatorio.
const LIMIARES = {
  // Nenhuma morte pelo criterio depois de N falhas: os criterios nao estao mordendo.
  falhasSemNenhumaPorCriterio: 3,
  // Maioria das falhas sem chegar a testar: quem formula esta errando.
  fracaoMaFormulacao: 0.5,
  // Parecer bloqueante parado: o trabalho a jusante se acumula sobre algo contestado.
  bloqueiosAbertos: 3,
  // Lab aberto sem objeto: o diretor foi chamado e nao formulou, ou nunca foi chamado.
  labsSemObjeto: 5,
  // FRENTES distintas que subiram desde a retrospectiva anterior — nao medidas soltas. Duas,
  // porque uma frente subindo e ruido de rodada.
  //
  // Z-044: contar MEDIDAS dava falso positivo garantido, porque `op_abertas` e as `def_<classe>`
  // sao colineares: criar UMA oportunidade de defeito sobe as duas, e o menor evento possivel do
  // sistema ja satisfazia o limiar. Pior, a propria emissao da retrospectiva cria oportunidade de
  // defeito, entao a ferramenta armava o proprio gatilho na rodada seguinte.
  //
  // Medido nos tres pares reais de projecao com marcador legivel, depois do conserto do parser:
  //   08-31 -> 08-31-2 : 2 medidas cruas, 1 frente (op_abertas + def_nao-classificada = a mesma OP)
  //   08-31-2 -> 08-31-3: 3 medidas cruas, 1 frente (op_abertas + duas classes de defeito)
  //   08-31-3 -> 09-01  : 3 medidas cruas, 3 frentes (bloqueios 29->37, bloqueadas 13->15, labs 0->2)
  // Contando medidas, 3 de 3 pares disparariam. Contando frentes, so o terceiro — que e o unico
  // em que o passivo cresceu mesmo.
  frentesQuePioraram: 2,
  // Horas paradas no mesmo estado sem transicao. Nao e "tarefa demorada": e tarefa que nao
  // ANDA, que e diferente e e o unico dos dois que a fila consegue ver.
  horasParadaViva: 72,
  // Quantas precisam estar paradas para o padrao deixar de ser azar e virar gargalo.
  tarefasParadas: 3,
  // Janela da espera RECENTE, em dias. `media_horas` e cumulativa vitalicia (OP-225) e nao
  // serve de gatilho: o denominador so cresce, entao ela amortece por construcao. A janela
  // conta so as passagens que FECHARAM nela, e por isso o denominador nao herda a historia.
  // 2d e escolha POS-HOC, e nao calibracao validada. Ela saiu de varrer 0,5/1/2/3/5/7/10d
  // contra os oito pontos de RES-T-047 secao 4 DEPOIS de ver a varredura, sobre os mesmos oito
  // pontos que a validam: W>=5d cobre 40 a 61 das 71 passagens e a serie recai na faixa da
  // cumulativa (amplitude 2,4x contra 3,7x); W=1d cai a n=1 num dos pontos, pequeno demais
  // para media; W=2d mantem n entre 14 e 22 e amplitude 4,4x. A propria entrega que a produziu
  // declara isso como sua limitacao principal (RES-T-072 secao 12 item 1).
  // T-106 tentou refazer a escolha FORA da amostra e o criterio de morte pre-registrado
  // disparou: nos cinco instantes de 12:00Z de 20 a 24/ago, W=0,5d tem mediana de n = 0 e
  // W=1d mediana 6, ambos abaixo do piso de 10 fechamentos por janela exigido.
  // CORRIGIDO 2026-09-01 (OP-375, RC-T-106 achado 1, bloqueante): a causa NAO e "falta de
  // dado" — isso e negado por tres medicoes da propria entrega (RES-T-106 §3 e §7.1,
  // reproduzidas por `agente-1` em RC-T-106). A causa medida e que duas das sete janelas da
  // grade (0,5d e 1d) sao mais curtas que a granularidade em LOTE do fluxo: a grade secundaria
  // com 21 instantes confirma que amostrar mais denso NAO levanta essas duas janelas (mesmos
  // dois `W`, medianas 3 e 6), e a serie de fechamentos de `n(0,5d)` tem dez instantes
  // consecutivos em zero seguidos de um salto para 15 — assinatura de lote, nao de amostra
  // curta. Esperar mais dados nao teria calibrado nada; o valor 2 permanece por ausencia de
  // razao medida para troca-lo, e nao por ter passado em validacao fora da amostra.
  // Medido em T-072 (dentro da amostra) e em T-106 (tentativa fora da amostra, RES-T-106).
  //
  // NAO RECALIBRAR W enquanto OP-371 nao estiver encerrada (ela transporta para fora da pasta
  // de T-072 o achado 1 de RC-T-072; OP-408 e o achado concorrente do mesmo bundle): `W` e a
  // FORMA da grandeza recente (media x mediana) sao uma decisao so, e nao duas. Medido em
  // RES-T-106 §8.2 e reproduzido por `agente-1` em RC-T-106 (`outbox/codigo/replay.js`, grade
  // de 20 a 24/ago): as duas formas ORDENAM os sete `W` candidatos de jeito OPOSTO — a media
  // (forma publicada) tem maximo interior em `W=3d` (`9,1x`); a mediana (forma que o achado 1
  // propoe) e monotona crescente ate `W=7d` (`102x`). Calibrar `W` enquanto a forma da
  // grandeza esta contestada mede a escolha de forma, nao o fluxo (`OP-373`).
  // Z-048, 2026-09-03: esta precondicao era gatilhada pelo ESTADO DO PARECER — dizia "sem
  // antes resolver RC-T-072", o mesmo verbo do comando `revisao-critica.js resolver`. Fechar
  // a faixa 7 por roteamento (remedio (b) de OP-582: `resolver` com motivo que declara o
  // achado vivo) poria `RC-T-072` em `resolvida` e a linha leria como CUMPRIDA sem nada ter
  // sido consertado; o motivo do fechamento fica no historico do parecer, e quem chega aqui
  // checa o `estado:` e segue. O estado da OPORTUNIDADE que carrega o achado sobrevive a
  // qualquer fechamento da faixa 7, entao e ele o gatilho.
  janelaRecenteDias: 2,
  // Gatilho por RAZAO, e nao por hora absoluta: quantas vezes a espera recente supera a
  // cumulativa do mesmo estado. Razao e livre de escala, entao nao precisa ser reajustada
  // quando o repositorio envelhece — que e exatamente o defeito de um corte em horas.
  razaoEsperaRecente: 1.5,
  // Piso de amostra: media sobre menos de 5 fechamentos nao e taxa, e ruido de uma tarefa so.
  passagensRecentesMin: 5,
};

function eventosDe(root, id) {
  try { return readTask(root, id).events; } catch { return []; }
}

const HORA = 3_600_000;
const horas = (ms) => Math.round((ms / HORA) * 10) / 10;
const JANELA_RECENTE_MS = LIMIARES.janelaRecenteDias * 24 * HORA;

// Vazao. Ate aqui a retrospectiva media se o fluxo estava CORRETO — falha por criterio contra
// ma formulacao, lab orfao, parecer parado — e nada sobre se ele estava ANDANDO. Sem isto,
// "o fluxo esta otimizado?" so se respondia lendo codigo, e nao com dado deste repositorio.
//
// A cadeia de eventos ja tinha tudo: cada transicao carrega `at`, entao o tempo em cada
// estado e a diferenca entre transicoes consecutivas. Nao foi preciso instrumentar nada —
// so parar de jogar fora o que a cadeia ja registrava.
//
// Duas medidas distintas, e confundi-las e o erro classico:
//   ESPERA POR ESTADO   quanto tempo o trabalho passou parado em cada estado. Mede gargalo.
//   PARADA AGORA        ha quanto tempo a tarefa viva nao transiciona. Mede o que esta preso.
function contar(itens, chave) {
  const saida = {};
  for (const item of itens) { const k = chave(item); saida[k] = (saida[k] || 0) + 1; }
  return saida;
}

function medirVazao(root, tarefas, agora) {
  const porEstado = new Map();
  const paradas = [];
  const terminais = [];

  for (const t of tarefas) {
    const ev = eventosDe(root, t.id);
    if (!ev.length) continue;
    for (let i = 0; i < ev.length - 1; i += 1) {
      const estado = i === 0 ? "criada" : ev[i].payload?.estado_destino;
      const dt = Date.parse(ev[i + 1].at) - Date.parse(ev[i].at);
      if (!estado || !Number.isFinite(dt) || dt < 0) continue;
      const acc = porEstado.get(estado) || { estado, total_ms: 0, passagens: 0, recente_ms: 0, recentes: 0 };
      acc.total_ms += dt; acc.passagens += 1;
      // Janela por instante de FECHAMENTO: a passagem entra na taxa recente quando terminou
      // de esperar, nao quando comecou. Intervalo aberto de tarefa viva fica de fora de
      // proposito — ele nunca fechou, e incluir acrescimo de intervalo ainda aberto e o
      // defeito que OP-225 mede na serie dhoras/dpassagens. Quem ve tarefa viva presa e o
      // achado 'fila-parada', sobre a populacao disjunta de `paradas` (OP-223).
      const fim = Date.parse(ev[i + 1].at);
      if (fim > agora - JANELA_RECENTE_MS && fim <= agora) { acc.recente_ms += dt; acc.recentes += 1; }
      porEstado.set(estado, acc);
    }
    const ultimo = Date.parse(ev.at(-1).at);
    if (TERMINAIS.has(t.status)) {
      const total = ultimo - Date.parse(ev[0].at);
      // Z-040: a lista guarda DESFECHO e CLASSE porque a mediana de um balde so mentia nas duas
      // pontas — 27 canceladas e 8 falhadas entravam em "concluidas", e `plataforma` (mediana 9,2h)
      // era agregada com `pesquisa` (85,0h), que difere por ordem de grandeza.
      if (Number.isFinite(total) && total >= 0) terminais.push({ id: t.id, horas: horas(total), eventos: ev.length, desfecho: t.status, classe: t.classe || "(sem classe)" });
    } else if (Number.isFinite(ultimo)) {
      // Estado atual conta o tempo aberto: uma tarefa parada ha 5 dias nao aparece na soma
      // por estado se a gente so contar transicoes fechadas, e ela e justamente a que importa.
      const aberto = Math.max(0, agora - ultimo);
      const acc = porEstado.get(t.status) || { estado: t.status, total_ms: 0, passagens: 0, recente_ms: 0, recentes: 0 };
      acc.total_ms += aberto; acc.passagens += 1;
      porEstado.set(t.status, acc);
      paradas.push({ id: t.id, estado: t.status, horas: horas(aberto), eventos: ev.length });
    }
  }

  paradas.sort((a, b) => b.horas - a.horas);
  const espera = [...porEstado.values()]
    .map((x) => ({
      estado: x.estado,
      horas: horas(x.total_ms),
      passagens: x.passagens,
      media_horas: horas(x.total_ms / x.passagens),
      // Espera media das passagens fechadas na janela. `null` quando nada fechou nela: e
      // ausencia de medida, e nao zero — zero diria "esperou 0h", que e outra afirmacao.
      media_recente_horas: x.recentes ? horas(x.recente_ms / x.recentes) : null,
      passagens_recentes: x.recentes,
    }))
    .sort((a, b) => b.horas - a.horas);

  return {
    espera_por_estado: espera,
    gargalo: espera[0] || null,
    paradas,
    parada_mais_antiga: paradas[0] || null,
    terminais: {
      total: terminais.length,
      por_desfecho: contar(terminais, (x) => x.desfecho),
      mediana_horas: mediana(terminais.map((c) => c.horas)),
      mediana_eventos: mediana(terminais.map((c) => c.eventos)),
      concluidas: {
        total: terminais.filter((x) => x.desfecho === "concluida").length,
        mediana_horas: mediana(terminais.filter((x) => x.desfecho === "concluida").map((c) => c.horas)),
      },
      // A pergunta util e "esta tarefa demorou muito?", e ela so tem resposta dentro da classe.
      por_classe: Object.fromEntries([...new Set(terminais.map((x) => x.classe))].sort().map((classe) => {
        const desta = terminais.filter((x) => x.classe === classe);
        const feitas = desta.filter((x) => x.desfecho === "concluida");
        return [classe, { total: desta.length, mediana_horas: mediana(desta.map((c) => c.horas)), concluidas: feitas.length, mediana_horas_concluidas: mediana(feitas.map((c) => c.horas)) }];
      })),
    },
  };
}

// Gargalo AS-OF um instante `t` do passado. Nao reusa `medirVazao` porque ela so limita a
// `agora` o intervalo ABERTO da tarefa viva (linha 136-141) — as passagens FECHADAS somam a
// cadeia inteira ate hoje, nao ate `t`. Chamar `medirVazao(root, tarefas, t)` com `t` no
// passado devolveria o gargalo de HOJE misturado com um intervalo aberto encolhido, nao o
// gargalo verdadeiro de `t`. Este helper filtra os eventos de cada tarefa a `at <= t` antes de
// somar, e so trata como intervalo aberto o que realmente estava aberto em `t` — inclusive
// quando a tarefa so viria a fechar DEPOIS de `t`.
function gargaloComoDe(root, tarefas, t) {
  const porEstado = new Map();
  for (const task of tarefas) {
    const evTudo = eventosDe(root, task.id);
    const ev = evTudo.filter((e) => Date.parse(e.at) <= t);
    if (!ev.length) continue;
    for (let i = 0; i < ev.length - 1; i += 1) {
      const estado = i === 0 ? "criada" : ev[i].payload?.estado_destino;
      const dt = Date.parse(ev[i + 1].at) - Date.parse(ev[i].at);
      if (!estado || !Number.isFinite(dt) || dt < 0) continue;
      const acc = porEstado.get(estado) || { estado, total_ms: 0 };
      acc.total_ms += dt;
      porEstado.set(estado, acc);
    }
    const estadoFinal = ev.length === 1 ? "criada" : ev.at(-1).payload?.estado_destino;
    if (!estadoFinal) continue;
    // So conta como FECHADA (sem intervalo aberto) se `t` ja inclui todo o historico real da
    // tarefa E o estado final observado bate com o status terminal dela — senao, em `t` ela
    // ainda estava aberta nesse estado, mesmo que hoje ja tenha terminado.
    const fechouDeFatoAteT = ev.length === evTudo.length && TERMINAIS.has(task.status) && estadoFinal === task.status;
    if (!fechouDeFatoAteT) {
      const ultimoAt = Date.parse(ev.at(-1).at);
      const aberto = Math.max(0, t - ultimoAt);
      const acc = porEstado.get(estadoFinal) || { estado: estadoFinal, total_ms: 0 };
      acc.total_ms += aberto;
      porEstado.set(estadoFinal, acc);
    }
  }
  const ranking = [...porEstado.values()].sort((a, b) => b.total_ms - a.total_ms);
  return ranking[0]?.estado ?? null;
}

// Detector de troca, por REPLAY: chama `gargaloComoDe` em cada passo entre `desde` e `ate` e
// registra toda vez que o TOP-1 muda de identidade. Existe para validar o marcador de
// execucao-a-execucao (`gargaloAnterior`, acima) contra a serie inteira — e o mesmo metodo que
// `RES-T-072` secao 9.1 e o parecer de `agente-3` usaram para medir a troca de 22/ago (OP-366):
// replay as-of em passo horario. E CARO (uma passagem por todas as tarefas a cada passo) de
// proposito — nao roda em toda chamada da ferramenta, so em diagnostico manual e validacao.
function linhaDoTempoGargalo(root, tarefas, desde, ate, passoMs = HORA) {
  const linha = [];
  let anterior;
  let temAnterior = false;
  for (let t = desde; t <= ate; t += passoMs) {
    const estado = gargaloComoDe(root, tarefas, t);
    if (!temAnterior || estado !== anterior) {
      linha.push({ at: new Date(t).toISOString(), de: temAnterior ? anterior : null, para: estado });
      anterior = estado;
      temAnterior = true;
    }
  }
  return linha;
}

function mediana(valores) {
  if (!valores.length) return null;
  const v = [...valores].sort((a, b) => a - b), m = Math.floor(v.length / 2);
  return v.length % 2 ? v[m] : Math.round(((v[m - 1] + v[m]) / 2) * 10) / 10;
}

const DIA = 24 * HORA;

// Pulso da pesquisa (pulso-da-pesquisa.md). O periodo e "desde o pulso anterior", e o pulso
// anterior vive na propria projecao: a marca legivel por maquina no rodape da secao. Sem
// marca no anterior — primeiro pulso, ou retrospectiva pre-pulso — a regra do vazio nao tem
// como contar dois consecutivos, e nao dispara. Isso e deliberado: a regra exige DOIS zeros
// MEDIDOS, e zero nao-medido nao e zero.
function pulsoAnterior(hoje) {
  const dir = path.join(PROJECT_ROOT, "research", "projecoes");
  if (!fs.existsSync(dir)) return null;
  const datas = fs.readdirSync(dir)
    .map((n) => n.match(/^retrospectiva-(\d{4}-\d{2}-\d{2})\.md$/))
    .filter(Boolean).map((x) => x[1]).filter((d) => d < hoje).sort();
  if (!datas.length) return null;
  let hipoteses = null;
  try {
    const marca = fs.readFileSync(path.join(dir, `retrospectiva-${datas.at(-1)}.md`), "utf8")
      .match(/<!-- pulso hipoteses_testadas=(\d+)/);
    if (marca) hipoteses = Number(marca[1]);
  } catch { /* projecao ilegivel: validar.js reporta */ }
  return { data: datas.at(-1), hipoteses };
}

// Estado do gargalo entre execucoes. `vazao.gargalo` e o TOP-1 por soma vitalicia entre
// estados, e nao um alvo fixo: ele pode trocar de identidade quando a serie se move, e nada
// avisava quando isso acontecia (OP-366, medido em `T-072` secao 9.1 e reproduzido de forma
// independente por `agente-3`: trocou de `criada` para `contexto_pendente` em
// `2026-08-22T16:00Z`, e todo achado calibrado contra a serie antiga — `gargalo-por-estado`,
// `gargalo-espera-recente` — passou a rodar sobre a serie do estado novo em silencio). Mesmo
// padrao de `pulsoAnterior`: le o marcador da projecao anterior em vez de recomputar a serie
// inteira a cada chamada.
function gargaloAnterior(hoje) {
  const dir = path.join(PROJECT_ROOT, "research", "projecoes");
  if (!fs.existsSync(dir)) return null;
  const datas = fs.readdirSync(dir)
    .map((n) => n.match(/^retrospectiva-(\d{4}-\d{2}-\d{2})\.md$/))
    .filter(Boolean).map((x) => x[1]).filter((d) => d < hoje).sort();
  if (!datas.length) return null;
  try {
    const marca = fs.readFileSync(path.join(dir, `retrospectiva-${datas.at(-1)}.md`), "utf8")
      .match(/<!-- vazao gargalo_estado=([^\s>]+)/);
    if (marca) return { data: datas.at(-1), estado: marca[1] === "—" ? null : marca[1] };
  } catch { /* projecao ilegivel: validar.js reporta */ }
  return null;
}

// A regra do vazio (`pulso-da-pesquisa.md` §3) tem consequencia AUTOMATICA na ordem de
// escolha do planejador, entao precisa ser legivel de FORA deste modulo. Mora aqui, e nao em
// `planejar.js`, porque quem sabe ler um pulso e quem os escreve: um segundo leitor do
// marcador divergiria deste na primeira mudanca de formato. Foi exatamente o que aconteceu
// em 2026-08-15 entre `historico.js` e a copia do parser dentro de `validar.js`.
function ultimosPulsos(limite = 2) {
  const dir = path.join(PROJECT_ROOT, "research", "projecoes");
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .map((n) => n.match(/^retrospectiva-(\d{4}-\d{2}-\d{2})\.md$/))
    .filter(Boolean).map((x) => x[1]).sort()
    .map((data) => {
      let hipoteses = null;
      try {
        const marca = fs.readFileSync(path.join(dir, `retrospectiva-${data}.md`), "utf8")
          .match(/<!-- pulso hipoteses_testadas=(\d+)/);
        if (marca) hipoteses = Number(marca[1]);
      } catch { /* projecao ilegivel: validar.js reporta */ }
      return { data, hipoteses };
    })
    .filter((p) => p.hipoteses !== null)
    .slice(-limite);
}

// Em vigor exige DOIS pulsos medidos e consecutivos com zero. Um pulso so nao basta, e
// ausencia de pulso tampouco: a regra inverte a ordem de escolha do planejador, e inverter
// por falta de dado seria a mesma falha que ela existe para acusar.
function regraDoVazio() {
  const pulsos = ultimosPulsos(2);
  const emVigor = pulsos.length === 2 && pulsos.every((p) => p.hipoteses === 0);
  return { emVigor, pulsos };
}

function medirPulso(root, tarefas, oportunidades, agora, hoje, bloqueados = new Set()) {
  const anterior = pulsoAnterior(hoje);
  // A data civil do projeto e -03:00 (metadata.js, FUSO_MINUTOS). Date.parse("YYYY-MM-DD")
  // sozinho daria meia-noite UTC e roubaria 3h da fronteira do periodo.
  const inicio = anterior ? Date.parse(`${anterior.data}T00:00:00-03:00`) : null;

  const noPeriodo = (t) => {
    if (inicio === null) return true; // primeiro pulso: o periodo e toda a historia, e a projecao declara
    const ev = eventosDe(root, t.id);
    const ultimo = ev.length ? Date.parse(ev.at(-1).at) : NaN;
    return Number.isFinite(ultimo) && ultimo >= inicio;
  };

  const terminais = tarefas.filter((t) => TERMINAIS.has(t.status) && noPeriodo(t));
  const porClasse = {};
  for (const t of terminais) {
    const k = t.classe || "sem_classe";
    porClasse[k] = (porClasse[k] || 0) + 1;
  }

  // Hipotese testada: tarefa de classe `pesquisa` terminal que respondeu a propria pergunta —
  // concluida, ou falhou PELO criterio de morte. Resultado negativo e resultado; `cancelada`
  // e ma formulacao nao respondem nada. E terminal com parecer bloqueante aberto NAO conta:
  // resposta em disputa nao e resposta — vira `contestada`, visivel mas fora do numero que a
  // regra do vazio le. A primeira medicao real ja mordeu isto: T-033 contou como testada no
  // mesmo relatorio que a listava entre os quatro bloqueios abertos.
  // OP-114: `classe` e cota operacional (schema de tarefa), nao tipo epistemologico. O
  // planejador antigo carimbou `pesquisa` inclusive nas tarefas vindas de OPs de defeito.
  // Sem reescrever projecoes e bundles historicos, a proveniencia explicita nas instrucoes
  // permite excluir esses consertos. Tarefa de pesquisa criada diretamente, sem OP, conserva
  // o comportamento historico; so uma origem conhecida e nao-cientifica a exclui.
  const tipoPorOp = new Map(oportunidades.map((o) => [o.id, o.tipo]));
  const origemDaTarefa = (t) => {
    try {
      // Z-037: mesma ancora de `listTasks` (PROJECT_ROOT), e nao o cwd.
      const arquivo = path.join(path.resolve(PROJECT_ROOT, root), t.id, "tarefa.md");
      const texto = fs.readFileSync(arquivo, "utf8");
      return texto.match(/Oportunidade de origem:[^\n]*\((OP-\d+)\)/)?.[1] || null;
    } catch { return null; }
  };
  const respondidas = terminais.filter((t) => {
    if (t.classe !== "pesquisa") return false;
    const origem = origemDaTarefa(t);
    if (origem && tipoPorOp.has(origem) && tipoPorOp.get(origem) !== "pesquisa") return false;
    if (t.status === "concluida") return true;
    if (t.status !== "falhou") return false;
    const ev = eventosDe(root, t.id).filter((e) => e.payload?.estado_destino === "falhou").at(-1);
    return ev?.payload?.por_criterio_de_morte === "sim";
  });
  // Cobertura por alvoCobre, nao por igualdade: parecer em lote (T-008..T-015) e formato
  // real deste repositorio, e Set.has nao enxerga faixa.
  const bloqueada = (t) => [...bloqueados].some((alvo) => alvoCobre(alvo, t.id));
  const hipoteses = respondidas.filter((t) => !bloqueada(t));
  const contestadas = respondidas.filter(bloqueada);

  // Movimento epistemologico: cada linha de propriedade.log.md e um lote registrado de
  // mudanca de fase ou estado. Conta-se o registro; intencao sem registro nao conta.
  const movimentos = [];
  let movimentosSemData = 0;
  try {
    const txt = fs.readFileSync(path.join(PROJECT_ROOT, "research", "migracao", "propriedade.log.md"), "utf8");
    for (const linha of txt.split("\n")) {
      const c = linha.split("|").map((x) => x.trim());
      if (c.length < 9 || !/^\d+$/.test(c[1])) continue; // linha completa: 2 bordas + 7 celulas
      // Data ilegivel ("undefined", defeito do escritor) nao se descarta em silencio: sem
      // data nao ha periodo, entao conta a parte, sempre — numero suspeito nunca vira
      // omissao (AGENTS.md 2.4). A primeira medicao publicou 3 onde o log tinha 9.
      if (!/^\d{4}-\d{2}-\d{2}$/.test(c[2])) { movimentosSemData += 1; continue; }
      if (anterior && c[2] < anterior.data) continue; // datas civis comparam como texto
      movimentos.push({ data: c[2], tipo: c[5] });
    }
  } catch { /* sem manifesto de propriedade: nada a contar */ }

  // Atividade de lab: OP-343 mediu que ler a ultima entrada de lab.log.md mede ESCRITA NO
  // ARQUIVO, nao pesquisa — uma correcao de caminho (OP-317) tocou os 18 lab.log.md no mesmo
  // dia e a metrica saltou de 0 para 18 sem nenhum lab avancar um passo. A fonte melhor ja
  // existe: `tarefa.md` carrega `lab` e `classe`, e os eventos de cada tarefa carregam `at`.
  // Lab conta como ativo se tem tarefa em estado NAO-TERMINAL (trabalho em andamento, sem
  // depender de periodo) OU tarefa terminal DENTRO do periodo (reusa `noPeriodo`, que ja
  // ignora qualquer arquivo que a correcao de caminho de OP-317 tocou). Reporta-se as DUAS
  // contagens — pesquisa e qualquer classe — porque lab que so recebeu tarefa de `migracao`
  // nao e lab andando, e essa distincao e exatamente o que a metrica antiga nao sabia fazer.
  const labs = lerLabs();
  const tarefaAtiva = (t) => !TERMINAIS.has(t.status) || noPeriodo(t);
  const labsComTarefa = (filtroClasse) => labs.filter((l) =>
    tarefas.some((t) => t.lab === l.id && (!filtroClasse || t.classe === filtroClasse) && tarefaAtiva(t)));
  const ativos = labsComTarefa("pesquisa");
  const ativosQualquerClasse = labsComTarefa(null);

  const pesquisaOPs = oportunidades.filter((o) => o.tipo === "pesquisa");
  const abertas = pesquisaOPs.filter((o) => o.estado === "aberta");
  const idades = abertas
    .map((o) => (o.criado_em ? Math.round((agora - Date.parse(o.criado_em)) / DIA) : null))
    .filter((x) => Number.isFinite(x));

  return {
    periodo: { inicio: anterior ? anterior.data : null, fim: hoje },
    hipoteses_testadas: hipoteses.map((t) => ({ id: t.id, status: t.status })),
    contestadas: contestadas.map((t) => ({ id: t.id, status: t.status })),
    terminais_por_classe: Object.entries(porClasse).sort((a, b) => b[1] - a[1]).map(([classe, n]) => ({ classe, n })),
    movimentos_epistemologicos: movimentos.length,
    movimentos_sem_data: movimentosSemData,
    labs_ativos: {
      n: ativos.length, total: labs.length, ids: ativos.map((l) => l.id),
      n_qualquer_classe: ativosQualquerClasse.length, ids_qualquer_classe: ativosQualquerClasse.map((l) => l.id),
    },
    oportunidades_pesquisa: {
      abertas: abertas.length,
      aceitas: pesquisaOPs.filter((o) => o.estado === "aceita" || o.estado === "em_tarefa").length,
      idade_mediana_dias: mediana(idades),
    },
    hipoteses_pulso_anterior: anterior ? anterior.hipoteses : null,
  };
}

function medir(options = {}) {
  const root = options.root || RAIZ_TAREFAS;
  const agora = options.agora ? Date.parse(options.agora) : Date.now();
  const tarefas = listTasks(root);
  const porEstado = {};
  for (const t of tarefas) porEstado[t.status] = (porEstado[t.status] || 0) + 1;

  const falhas = [];
  for (const t of tarefas.filter((x) => x.status === "falhou")) {
    const ev = eventosDe(root, t.id).filter((e) => e.payload?.estado_destino === "falhou").at(-1);
    falhas.push({
      id: t.id,
      lab: t.lab || null,
      porCriterio: ev?.payload?.por_criterio_de_morte === "sim",
      oportunidade: ev?.payload?.oportunidade || null,
      motivo: ev?.payload?.motivo || "",
    });
  }
  const porCriterio = falhas.filter((f) => f.porCriterio);
  const maFormulacao = falhas.filter((f) => !f.porCriterio);

  const labs = lerLabs();
  const semObjeto = labs.filter((l) => {
    try { return /Objeto nao declarado/.test(fs.readFileSync(path.join(PROJECT_ROOT, l.arquivo), "utf8")); }
    catch { return false; }
  });

  // Falha absorvida: o lab registrou a tecnica descartada nomeando a tarefa. Falha que nao
  // foi absorvida e conhecimento que o sistema pagou para obter e nao guardou.
  const naoAbsorvidas = falhas.filter((f) => {
    if (!f.lab) return false;
    const lab = labs.find((l) => l.id === f.lab);
    if (!lab) return true;
    try { return !fs.readFileSync(path.join(PROJECT_ROOT, lab.arquivo), "utf8").includes(f.id); }
    catch { return true; }
  });

  const oportunidades = [];
  const dirOP = path.join(PROJECT_ROOT, "research", "oportunidades");
  if (fs.existsSync(dirOP)) {
    for (const a of listMarkdownFiles(dirOP)) {
      if (a.endsWith(".log.md")) continue;
      try {
        const m = parseMarkdownFile(a).metadata || {};
        if (m.tipo_documento === "investigacao.oportunidade") oportunidades.push({ id: String(m.id), estado: String(m.estado), tipo: String(m.tipo || ""), classe: m.classe_defeito ? String(m.classe_defeito) : null, destino: m.destino ? String(m.destino) : "tarefa", criado_em: m.criado_em ? String(m.criado_em) : null, origem: m.origem ? String(m.origem) : "" });
      } catch { /* ignorado: validar.js ja reporta arquivo ilegivel */ }
    }
  }

  const hoje = dataLocal();
  const bloqueiosLista = [...bloqueios(PROJECT_ROOT)].map(([alvo, lista]) => ({ alvo, pareceres: lista.length }));
  const medidas = {
    data: hoje,
    pulso: medirPulso(root, tarefas, oportunidades, agora, hoje, new Set(bloqueiosLista.map((b) => b.alvo))),
    tarefas: { total: tarefas.length, porEstado },
    falhas: {
      total: falhas.length,
      por_criterio: porCriterio.length,
      ma_formulacao: maFormulacao.length,
      nao_absorvidas_pelo_lab: naoAbsorvidas.map((f) => ({ id: f.id, lab: f.lab })),
    },
    // Transicao que era valida quando aconteceu e nao existe mais no `NEXT`. Nao e defeito
    // da tarefa: e a regua tendo mudado depois. Vale medir porque acumular muitas significa
    // que a maquina de estados esta girando mais rapido que o trabalho.
    // `anterior` guarda a identidade do TOP-1 na ultima execucao registrada (OP-366): sem
    // isto, `gargalo-por-estado` e `gargalo-espera-recente` comparam series de estados
    // diferentes como se fossem a mesma sem avisar ninguem.
    vazao: (() => { const v = medirVazao(root, tarefas, agora); v.anterior = gargaloAnterior(hoje); return v; })(),
    nao_aplicado: medirNaoAplicado(oportunidades, root, tarefas, agora),
    transicoes_historicas: tarefas.reduce((n, t) => n + (t.transicoes_historicas || []).length, 0),
    bloqueios: bloqueiosLista,
    labs: { total: labs.length, abertos: labs.filter((l) => l.estado_lab === "aberta" || l.estado_lab === "em_curso").length, sem_objeto: semObjeto.length },
    oportunidades: {
      total: oportunidades.length,
      abertas: oportunidades.filter((o) => o.estado === "aberta").length,
      para_lab: oportunidades.filter((o) => o.destino === "lab" && o.estado !== "encerrada").length,
      // Agregacao por CLASSE, e `nao_classificada` aparece explicito em vez de sumir. Fingir
      // cobertura total sobre defeito encerrado antes do campo existir seria atribuir causa que
      // ninguem observou.
      por_classe: (() => {
        const vivos = oportunidades.filter((o) => o.tipo === "defeito" && !["encerrada", "recusada"].includes(o.estado));
        const m = {};
        // O balde de fallback chamava-se `nao_classificada`, com underscore, e o vocabulario
        // de `oportunidades.js` tem `nao-classificada`, com hifen. As duas coisas apareciam
        // como DUAS LINHAS quase identicas na mesma tabela — e o marcador de medidas, ao
        // nascer em 2026-08-31, exibiu `def_nao-classificada=10` ao lado de
        // `def_nao_classificada=1`, que foi como a colisao ficou visivel.
        //
        // Nao foram fundidas de proposito: significam coisas diferentes. `nao-classificada`
        // e alguem que OLHOU e declarou que nao da para atribuir causa; ausencia de campo e
        // ninguem ter olhado. Fundir apagaria essa distincao, que e a razao de o balde
        // existir. O que muda e so o rotulo, para os dois nao se confundirem na leitura.
        for (const o of vivos) { const k = o.classe || "sem-classe-declarada"; m[k] = (m[k] || 0) + 1; }
        return Object.entries(m).sort((a, b) => b[1] - a[1]).map(([classe, n]) => ({ classe, n }));
      })(),
    },
  };
  // `encerrados` depende dos contadores acima, entao e calculado DEPOIS e anexado. Calcular
  // dentro do literal leria campos ainda nao atribuidos e devolveria NaN em silencio.
  medidas.encerrados = medirEncerrados(medidas, hoje);
  return medidas;
}

// Achado e o que vira acao. Cada um nomeia o limiar que cruzou e QUEM conserta — retrospectiva
// que aponta problema sem dono produz relatorio, nao melhoria.
function achados(m) {
  const saida = [];
  const f = m.falhas;
  if (f.total >= LIMIARES.falhasSemNenhumaPorCriterio && f.por_criterio === 0) {
    saida.push({
      chave: "criterio-decorativo", tipo: "defeito", severidade: "alta", papel_alvo: "planejador", dono: "planejador e diretor",
      texto: `${f.total} tarefas falharam e NENHUMA morreu pelo proprio criterio. O criterio de morte esta decorativo: se ele nunca dispara, nao esta medindo nada. Quem formula tarefa precisa escrever criterio que possa de fato ser atingido.`,
    });
  }
  if (f.total && f.ma_formulacao / f.total >= LIMIARES.fracaoMaFormulacao) {
    saida.push({
      chave: "ma-formulacao", tipo: "defeito", severidade: "alta", papel_alvo: "planejador", dono: "quem formula a tarefa",
      texto: `${f.ma_formulacao} de ${f.total} falhas nao chegaram a testar o que prometiam. Isso e defeito de formulacao, nao de execucao, e cada uma consumiu um ciclo de montagem, execucao e revisao antes de aparecer.`,
    });
  }
  if (f.nao_absorvidas_pelo_lab.length) {
    saida.push({
      chave: "falha-nao-absorvida", tipo: "defeito", severidade: "media", papel_alvo: "diretor", dono: "diretor do lab",
      texto: `${f.nao_absorvidas_pelo_lab.length} falha(s) nao foram absorvidas pelo lab: ${f.nao_absorvidas_pelo_lab.map((x) => `${x.id}->${x.lab}`).join(", ")}. Enquanto a tecnica nao entrar em 'Tecnicas descartadas', o proximo diretor pode repetir a tentativa — o sistema pagou pela informacao e nao guardou.`,
    });
  }
  if (m.bloqueios.length >= LIMIARES.bloqueiosAbertos) {
    saida.push({
      // Z-044: era `revisor-critico`, e estava errado. `revisor-critico.md` nao menciona
      // `resolver` nem `retirar` — o papel sabe ESCREVER parecer, nao FECHAR parecer alheio, e
      // `OP-566` mediu exatamente isso 24h antes ("um ato que ninguem e mandado fazer"). Enquanto
      // `OP-566` estiver aberta, o dono e o `diretor`, que e quem decompoe bloqueio.
      chave: "bloqueios-abertos", tipo: "defeito", severidade: "alta", papel_alvo: "diretor", dono: "diretor, enquanto OP-566 estiver aberta: fechar parecer e ato de revisor-critico, mas nenhum degrau da escada o serve e o arquivo do papel nao ensina o comando",
      texto: `${m.bloqueios.length} entidade(s) com parecer bloqueante aberto: ${m.bloqueios.map((b) => b.alvo).join(", ")}. Trabalho a jusante segue se apoiando no que esta contestado.`,
    });
  }
  // Z-043: o unico achado que le `m.encerrados`, isto e, que compara a rodada de hoje com a
  // anterior em vez de olhar so o estoque de agora. Os outros 12 medem NIVEL; este mede
  // DERIVADA, e era o lado que faltava — `bloqueios-abertos` disparou em 23 de 23
  // retrospectivas com o contador indo de 3 a 37, e nenhuma rodada disse "esta subindo".
  //
  // LIMITE DECLARADO, e ele importa: isto NAO fecha o laco de melhoria. `emitir()` deduplica
  // por chave contra oportunidades nao encerradas, e `OP-018` (de `bloqueios-abertos`, aberta
  // desde 2026-08-12) prova que uma chave travada nunca mais emite. Este achado tem a mesma
  // trava. O que ele faz e nomear, na projecao de toda rodada, a medida que esta crescendo —
  // que hoje e informacao que a ferramenta calcula e joga fora.
  // Guarda: `achados` e chamada por testes e por chamadores que montam medidas parciais, e um
  // achado novo nao pode derrubar os outros 12 por um campo ausente. Sem `encerrados` nao ha
  // rodada anterior para comparar, e a derivada simplesmente nao existe.
  // FRENTE, nao medida: `op_abertas` e a soma que ja inclui as classes de defeito, entao sai do
  // gatilho (continua na tabela); e todas as `def_*` juntas contam como uma frente so.
  const frentesPioraram = (m.encerrados?.pioraram || []).filter((p) => p.chave !== "op_abertas");
  const classesDeDefeito = frentesPioraram.filter((p) => p.chave.startsWith("def_"));
  const frentes = frentesPioraram.filter((p) => !p.chave.startsWith("def_")).length + (classesDeDefeito.length ? 1 : 0);
  if (frentes >= LIMIARES.frentesQuePioraram) {
    const lista = frentesPioraram.map((p) => `${p.rotulo} ${p.antes}->${p.agora}`).join("; ");
    saida.push({
      chave: "passivo-crescendo", tipo: "defeito", severidade: "media", papel_alvo: "planejador", dono: "planejador: e quem converte fila em tarefa, e passivo que cresce e fila que nao vira trabalho",
      texto: `${frentes} frente(s) de passivo subiram desde a retrospectiva de ${m.encerrados.anterior}: ${lista}. Nivel alto e estado; nivel que sobe entre rodadas e passivo, e nenhum outro achado desta ferramenta mede a derivada. Frente, e nao medida: 'oportunidades abertas' fica fora do gatilho por ser a soma que inclui as classes de defeito, e as classes contam como uma so.`,
    });
  }
  if (m.labs.sem_objeto >= LIMIARES.labsSemObjeto) {
    saida.push({
      chave: "labs-sem-objeto", tipo: "registro", severidade: "media", papel_alvo: "diretor", dono: "diretor",
      texto: `${m.labs.sem_objeto} de ${m.labs.total} labs sem objeto declarado. Lab sem objeto nao admite tarefa com escopo conferivel, e o diretor e quem formula na primeira passagem.`,
    });
  }
  // Gargalo nao e "tarefa demorada": e trabalho parado no MESMO estado, que a fila enxerga e
  // ninguem move. A distincao importa porque tarefa longa pode ser tarefa difícil, e tarefa
  // parada e sempre defeito de fluxo — de formulacao, de autoridade ou de falta de ator.
  //
  // Ate T-073 estas eram UMA condicao so: `vazao.gargalo` era lido dentro do `if` de
  // `presas`, e o unico texto que o citava era o de 'fila-parada'. As duas grandezas, porem,
  // olham populacoes DISJUNTAS (OP-223): `paradas` ve so tarefa viva, no estado ATUAL, com o
  // tempo aberto desde o ultimo evento; `espera_por_estado` ve TODA tarefa, em intervalos
  // fechados. Encadea-las fazia a segunda depender do portao da primeira, e o portao
  // `horasParadaViva` (72h) nunca foi cruzado de 12 a 19/ago (OP-224): o gargalo ficava
  // INERTE, nao apenas silencioso. Agora sao dois achados com gatilhos proprios.
  const presas = (m.vazao?.paradas || []).filter((p) => p.horas >= LIMIARES.horasParadaViva);
  if (presas.length >= LIMIARES.tarefasParadas) {
    saida.push({
      chave: "fila-parada", tipo: "defeito", severidade: "alta", papel_alvo: "planejador", dono: "quem cria a tarefa: planejador ou diretor",
      texto: `${presas.length} tarefa(s) viva(s) paradas ha mais de ${LIMIARES.horasParadaViva}h no mesmo estado: ${presas.slice(0, 6).map((p) => `${p.id} em '${p.estado}' ha ${p.horas}h`).join(", ")}. Tarefa parada nao e tarefa dificil: e fila que nao anda, e a causa esta em quem formulou ou em falta de ator com autoridade.`,
    });
  }
  // Gargalo por estado, com gatilho proprio. O gatilho e a EXISTENCIA da medida, e nao um
  // limiar numerico: qual grandeza pesar (soma vitalicia x espera media) e onde cortar e o
  // objeto declarado de T-072, e escolher aqui seria decidir por ela. Por isso severidade
  // `baixa`, que fica FORA de EMITEM ({alta, media}): este achado NOMEIA o estado na
  // projecao e nao abre oportunidade. Os dois numeros vao juntos e rotulados porque medem
  // coisas diferentes — `horas` e soma vitalicia absoluta sobre todas as passagens, e
  // `media_horas` e essa soma dividida pelas passagens, cumulativa e amortecida por
  // construcao, e nao taxa recente (OP-225).
  const g = m.vazao?.gargalo;
  if (g && g.passagens > 0) {
    saida.push({
      chave: "gargalo-por-estado", tipo: "registro", severidade: "baixa", papel_alvo: "planejador", dono: "quem cria a tarefa: planejador ou diretor",
      texto: `O estado que mais acumula espera e '${g.estado}': ${g.horas}h somadas em ${g.passagens} passagens, media cumulativa de ${g.media_horas}h por passagem. A soma e vitalicia e cobre toda tarefa que ja passou pelo estado, viva ou terminal, e nao so as que estao paradas agora; a media e amortecida por construcao e nao e taxa recente. Este achado e registro, nao veredito: o limiar que decidiria se '${g.estado}' e defeito ainda nao existe.`,
    });
  }
  // Gargalo com LIMIAR proprio — o que T-073 deixou explicitamente em aberto. O registro
  // acima nomeia o estado; este decide se ele e defeito, e a decisao nao pode ser tomada
  // sobre `horas` nem sobre `media_horas`:
  //   `horas`        e soma vitalicia monotona (`:95` e `:107` nunca decrementam). Qualquer
  //                  corte nela dispara em toda rodada a partir do dia em que for cruzado.
  //   `media_horas`  e essa soma dividida pelas passagens, cumulativa e amortecida (OP-225).
  //                  Medida nos oito pontos de RES-T-047 secao 4, ela vale 5,7 / 16 / 19,1 /
  //                  19,7 / 18,7 / 20,9 / 19,9 / 19,1: de 14/ago em diante a faixa e
  //                  18,7-20,9, amplitude 1,12x, enquanto a espera por passagem nova variava
  //                  de 2,0 a 34,4 no mesmo periodo. Um corte em ~18h ali dispara em 6 dos 8
  //                  e detecta apenas o degrau unico de 12/ago — passa no criterio e nao mede
  //                  nada. OP-225 previu esse desfecho por escrito, e T-072 o reproduziu.
  // A grandeza deste gatilho e `media_recente_horas`: media das passagens que FECHARAM na
  // janela, contra a cumulativa do mesmo estado. Medida nos mesmos oito pontos, com W=2d ela
  // vale 9,6 / 10,1 / 41,8 / 32 / 26,9 / 27,4 / 20,7 / 14,8 — amplitude 4,4x, e a razao
  // dispara em 3 dos 8 (12, 14 e 15/ago). Controle shuffle com 30 seeds, embaralhando qual
  // dt pertence a cada instante de fechamento: <k> = 1,13 +/- 0,34, max 2. O 3 real fica
  // acima das 30 realizacoes embaralhadas, entao o padrao e dependencia temporal e nao
  // estrutura da marginal.
  const gr = m.vazao?.gargalo;
  if (gr && gr.passagens_recentes >= LIMIARES.passagensRecentesMin
        && gr.media_recente_horas != null && gr.media_horas > 0
        && gr.media_recente_horas / gr.media_horas >= LIMIARES.razaoEsperaRecente) {
    const r = Math.round((gr.media_recente_horas / gr.media_horas) * 100) / 100;
    saida.push({
      chave: "gargalo-espera-recente", tipo: "defeito", severidade: "media", papel_alvo: "planejador", dono: "quem cria a tarefa: planejador ou diretor",
      texto: `A espera recente em '${gr.estado}' esta ${r}x acima da propria media historica: ${gr.media_recente_horas}h por passagem fechada nos ultimos ${LIMIARES.janelaRecenteDias} dia(s) (${gr.passagens_recentes} fechamentos) contra ${gr.media_horas}h de media cumulativa em ${gr.passagens} passagens. As duas grandezas correm sobre o MESMO estado, entao a razao nao depende de escala nem da idade do repositorio; o que ela mede e que quem passou por '${gr.estado}' nesta janela esperou mais do que quem passou por ele na historia inteira. A soma \`horas\` nao serve de gatilho porque so cresce, e a media cumulativa nao serve porque amortece (OP-225): esta e a unica das tres que pode cair.`,
    });
  }
  // Troca de identidade do TOP-1. `vazao.gargalo` e "o estado que mais acumula", nao um alvo
  // fixo: pode trocar quando a serie se move, e os dois achados acima ficam calibrados contra
  // a identidade ANTIGA ate esta comparacao perceber a troca (OP-366, medido em `T-072` secao
  // 9.1 e reproduzido de forma independente por `agente-3`: trocou de `criada` para
  // `contexto_pendente` em `2026-08-22T16:00Z`). Severidade `media`, e nao `baixa`, porque o
  // silencio sobre a troca e o proprio defeito que `T-072`/`RC-T-096`-like leituras sofreriam.
  const ga = m.vazao?.anterior;
  if (ga && ga.estado && g && g.estado && ga.estado !== g.estado) {
    saida.push({
      chave: "vazao-gargalo-trocou", tipo: "registro", severidade: "media", papel_alvo: "planejador", dono: "quem cria a tarefa: planejador ou diretor",
      texto: `O estado com maior espera acumulada trocou de '${ga.estado}' (retrospectiva de ${ga.data}) para '${g.estado}' (agora). Todo achado chaveado no estado anterior - 'gargalo-por-estado' e 'gargalo-espera-recente' - foi calibrado contra a serie de '${ga.estado}' e passa a rodar sobre a serie de '${g.estado}' sem aviso, a nao ser por este achado.`,
    });
  }
  if (m.oportunidades.para_lab) {
    saida.push({
      chave: "op-para-lab", tipo: "registro", severidade: "baixa", papel_alvo: "curador", dono: "curador",
      texto: `${m.oportunidades.para_lab} oportunidade(s) marcada(s) para virar lab e ainda sem lab.`,
    });
  }
  // Regra do vazio (pulso-da-pesquisa.md §3): dois pulsos consecutivos MEDIDOS com zero
  // hipotese testada tem consequencia automatica na ordem do planejador, e o achado e o que
  // a declara em vigor. Um zero so, ou zero contra anterior nao-medido, nao dispara.
  const p = m.pulso;
  if (p && p.hipoteses_testadas.length === 0 && p.hipoteses_pulso_anterior === 0) {
    saida.push({
      chave: "regra-do-vazio", tipo: "defeito", severidade: "alta", papel_alvo: "planejador", dono: "planejador",
      texto: `Dois pulsos consecutivos com ZERO hipotese testada (ate ${p.periodo.fim}). A regra do vazio esta EM VIGOR: oportunidade de pesquisa com artefato pronto passa a frente de defeito de rastreabilidade na ordem de escolha, ate um pulso registrar ao menos uma hipotese testada (planejador.md secao 4). O rito esta andando e a ciencia nao.`,
    });
  }
  if (p && p.hipoteses_testadas.length === 0 && p.oportunidades_pesquisa.abertas === 0) {
    saida.push({
      // Z-044: era `curador`, e o dono em prosa dizia "curador e diretor" — o commit escolheu a
      // metade errada. `curador.md` tem um ato so (`labs.js criar`) e postura de excecao; o que
      // falta aqui e PRODUZIR oportunidade de pesquisa, e `diretor.md` §1 e explicito: "Voce nao
      // filtra: voce produz".
      chave: "funil-de-pesquisa-seco", tipo: "defeito", severidade: "alta", papel_alvo: "diretor", dono: "diretor: quem produz oportunidade de pesquisa quando a fila seca",
      texto: `Zero hipoteses testadas no periodo E zero oportunidades de pesquisa abertas na fila. Nao ha o que o planejador aceite para reverter o quadro: o funil de ideias secou, que o protocolo pulso-da-pesquisa.md secao 3 registra como o achado pior que o vazio simples.`,
    });
  }
  return saida;
}

// A retrospectiva media e escrevia prosa numa projecao — e projecao nao e fila. O achado
// ficava correto e parado: ninguem o consumia, porque o unico caminho que vira trabalho e a
// fila de oportunidades. Em 12/ago a fila estava com ZERO abertas enquanto a retrospectiva
// apontava tres pareceres bloqueantes e 17 labs sem objeto.
//
// `--emitir` fecha esse laco. A execucao deixa de ser a unica fonte de oportunidade, que era
// a fragilidade estrutural: com a execucao parada, o sistema nao gerava mais trabalho.
//
// Dedup por CHAVE, nao por titulo: o titulo carrega numeros que mudam a cada rodada, e
// deduplicar por ele criaria uma OP nova toda vez que o contador mexesse.
// Z-043: cada achado declara `papel_alvo`, e ele e o ENDERECO — `despertar.js` roteia a
// oportunidade ao ator que acorda naquele papel. O `dono` em prosa continua ao lado porque
// explica a escolha, mas prosa nao endereca ninguem: dos 12 achados, 8 tinham dono que era
// frase ("quem consegue produzir o artefato", "quem cria a tarefa: planejador ou diretor"), e a
// oportunidade nascia sem rota.
//
// Onde a prosa nomeia dois papeis, o campo escolhe quem executa o ATO, nao quem tem opiniao:
// fechar parecer e do `revisor-critico` (`revisao-critica.js resolver`/`retirar`), criar tarefa
// a partir da fila e do `planejador`, lab e do `diretor`, abrir lab e do `curador`.
//
// O valor e conferido na origem: `createOpportunity` recusa caminho, papel aposentado e papel
// sem documento em `research/governanca/papeis/`. Achado novo sem `papel_alvo` valido quebra o
// teste "todo achado declara papel_alvo roteavel".
const MARCA = "retrospectiva:";
const EMITEM = new Set(["alta", "media"]);

// Z-043: `criar` e `listar` entram por parametro, com o padrao de producao. Nao e enfeite de
// arquitetura — e a unica forma de exercitar esta funcao sem escrever na fila REAL:
// `createOpportunity` resolve o destino por `path.resolve(__dirname, "..", "..")` e ignora
// qualquer raiz que se passe, entao um teste honesto criaria oportunidade de verdade e queimaria
// um ID (aconteceu uma vez ao escrever este teste, e a fixture teve de ser removida a mao).
//
// E foi a ausencia desse teste que deixou a emissao morta por 20 dias: nada exercitava os
// argumentos, entao ninguem viu que `classe` nunca era passada. O defeito de raiz por constante
// e o mesmo que `zeladoria.js` teve (F11); consertar em `oportunidades.js` mexe na alocacao de
// ID, que e estado compartilhado, e por isso esta registrado em `OP-568` em vez de aqui.
function emitir(achadosLista, data, deps = {}) {
  const criar = deps.criar || createOpportunity;
  const listar = deps.listar || listOpportunities;
  const vivas = listar().filter(({ metadata }) => metadata.estado !== "encerrada" && metadata.estado !== "recusada");
  const jaAberta = new Set(vivas.map(({ metadata }) => {
    const m = String(metadata.origem || "").match(/retrospectiva:([a-z-]+)/);
    return m ? m[1] : null;
  }).filter(Boolean));

  const criadas = [], ignoradas = [];
  for (const achado of achadosLista) {
    try {
    if (!EMITEM.has(achado.severidade)) { ignoradas.push({ chave: achado.chave, motivo: `severidade ${achado.severidade}` }); continue; }
    if (jaAberta.has(achado.chave)) { ignoradas.push({ chave: achado.chave, motivo: "ja ha oportunidade viva com esta chave" }); continue; }
    const titulo = achado.texto.split(".")[0].trim().slice(0, 110);
    const tipo = achado.tipo || "defeito";
    const r = criar({
      titulo, tipo, data,
      papelAlvo: achado.papel_alvo,
      // Z-043: SEM ISTO A EMISSAO ESTAVA MORTA HA 20 DIAS. `createOpportunity` exige `classe`
      // quando o tipo e `defeito` desde 2026-08-13, e `emitir` nunca passou o campo: a chamada
      // lancava, e como o laco nao tem try/catch o PRIMEIRO achado de defeito derrubava a
      // emissao inteira — inclusive os de tipo `registro`, que passariam sozinhos. As duas unicas
      // oportunidades ja nascidas de retrospectiva (`OP-018`, `OP-019`) sao de 2026-08-12, o dia
      // ANTERIOR ao campo virar obrigatorio, e nenhuma nasceu depois.
      //
      // Por que `nao-classificada` e nao uma classe especifica: as seis classes foram derivadas
      // dos INSTRUMENTOS de descoberta de defeito CIENTIFICO (divergencia entre representacoes,
      // conclusao alem da amostra, regressao...). Achado operacional — fila parada, gargalo,
      // passivo crescendo — nao cai em nenhuma, e escolher a menos errada seria atribuir causa
      // que ninguem observou, que e o erro que o proprio comentario de `CLASSES_DEFEITO` diz que
      // o campo existe para impedir. A retrospectiva mede; quem triar classifica — a mesma
      // postura que ela ja declara para `custo`. A lacuna da taxonomia esta em `OP-568`.
      ...(tipo === "defeito" ? { classe: "nao-classificada" } : {}),
      origem: `${MARCA}${achado.chave} (${data})`,
      secoes: {
        oportunidade: achado.texto,
        porque: `Limiar cruzado na retrospectiva de ${data}. Dono nomeado pela medicao: ${achado.dono}. Roteada para \`${achado.papel_alvo}\`, que e quem executa o ato.${tipo === "defeito" ? " Nasce com `classe_defeito: nao-classificada`: a retrospectiva mede e nao diagnostica causa, e as seis classes cobrem defeito cientifico, nao operacional (`OP-568`). Quem triar classifica." : ""}`,
        custo: "Nao estimado pela retrospectiva: ela mede, nao dimensiona. Quem triar estima.",
        duplicata: `Deduplicado por chave \`${achado.chave}\` contra oportunidades nao encerradas. Nenhuma viva com esta chave no momento da emissao.`,
        // Z-044: sem `morte`, a secao fica so com o placeholder e `planejar.triar` RECUSA a
        // oportunidade na entrada — em TODO tipo, nao so em pesquisa. Medido em sandbox com o
        // `createOpportunity` real: as duas OPs emitidas nasciam e as duas eram recusadas por
        // "sem criterio de morte declarado". A emissao criava documento e nao criava trabalho.
        //
        // O criterio e derivavel do proprio achado, e e o mesmo para todos: o limiar que disparou
        // deixou de ser cruzado. Quem triar refina; o que nao pode e nascer sem nenhum.
        morte: `A medida que disparou este achado volta a ficar abaixo do limiar, e a retrospectiva seguinte nao emite \`${achado.chave}\` de novo. Se a tarefa derivada encerrar sem que a medida se mova, ela falhou: o conserto nao atacou o que a medicao apontou. Numero corrente na emissao: ver a secao 'Oportunidade'.`,
      },
      motivoHistorico: `limiar '${achado.chave}' cruzado na retrospectiva de ${data}: o achado precisava virar fila, e projecao nao e fila`,
    });
    criadas.push({ chave: achado.chave, id: r.id });
    } catch (erro) {
      // Z-044: sem isto, UM achado defeituoso derruba a emissao inteira — inclusive os que
      // passariam sozinhos. Foi o formato exato da pane de `classe`: o campo obrigatorio novo
      // apareceu em `createOpportunity`, `emitir` nao o passava, e a chamada lancava. O proximo
      // campo obrigatorio reproduz a pane; com o `catch`, ele custa uma linha em `ignoradas`.
      ignoradas.push({ chave: achado.chave, motivo: `falhou ao criar: ${erro.message}` });
    }
  }
  return { criadas, ignoradas };
}

// `## Nao aplicado`, exigido por `melhoria-continua.md` §4 e ausente desde que esta
// ferramenta existe.
//
// O protocolo nomeia este item, textualmente, como "o sintoma mais grave: o loop de melhoria
// nao fecha" — e era o unico dos cinco que a retrospectiva nao sabia medir. Ou seja: a falha
// principal dela era invisivel para ela mesma. Medido em 2026-08-25 sobre 404 oportunidades:
// duas nasceram de retrospectiva (`OP-018`, `OP-019`), as duas seguem `em_tarefa` treze dias
// depois, e a tarefa de `OP-018` (`T-032`) FALHOU — a fila aponta para o passado e ninguem e
// dono. Nenhuma projecao dizia isso.
//
// O que ela NAO mede, e e limite declarado: so alcanca item que virou oportunidade com a
// marca `retrospectiva:`. Achado que a retrospectiva emitiu antes de a marca existir, ou que
// alguem transcreveu a mao para outra fila, nao aparece aqui. Ausencia nesta secao significa
// "nada marcado esta parado", nunca "tudo foi aplicado".
// `## Encerrados`, o quinto e ultimo item que `melhoria-continua.md` §4 exige: "o que
// melhorou desde a ultima, com a medida que comprova".
//
// Sem ele, o sistema so sabia contar problema. Toda leitura da retrospectiva saia enviesada
// para o pessimismo — nao porque as medidas mentissem, mas porque nenhuma delas podia cair
// visivelmente. Um loop de melhoria que nao consegue exibir melhoria nao fecha nem quando
// funciona.
//
// COMO COMPARA, e por que assim: cada retrospectiva grava um marcador `<!-- medidas ... -->`
// no rodape, no mesmo espirito do `<!-- pulso ... -->` que ja existia. A comparacao le o
// marcador da retrospectiva ANTERIOR e diffa contador a contador. Reparsear o markdown da
// anterior seria acoplar o formato de leitura ao de escrita; marcador e contrato estreito.
//
// O QUE ELE NAO PROVA, e a secao declara isso ao leitor: contador que caiu nao e conserto
// demonstrado. Parecer pode ter sido retirado, tarefa bloqueada pode ter sido cancelada,
// defeito pode ter sido reclassificado. A secao mostra a QUEDA e nomeia a medida; atribuir
// causa e leitura de quem le, e as outras secoes e que carregam o detalhe.
const COMPARAVEIS = [
  ["bloqueios", "pareceres bloqueantes abertos"],
  ["tarefas_bloqueadas", "tarefas em `bloqueada`"],
  ["op_abertas", "oportunidades abertas"],
  ["labs_sem_objeto", "labs sem objeto declarado"],
  ["nao_aplicado", "achados de retrospectiva sem fechar"],
];

function contadores(m) {
  const c = {
    bloqueios: m.bloqueios.length,
    tarefas_bloqueadas: m.tarefas.porEstado.bloqueada || 0,
    op_abertas: m.oportunidades.abertas,
    labs_sem_objeto: m.labs.sem_objeto,
    nao_aplicado: m.nao_aplicado.itens.length,
  };
  for (const d of m.oportunidades.por_classe || []) c[`def_${d.classe}`] = d.n;
  return c;
}

// O marcador da retrospectiva anterior a `hoje`. Anterior de verdade: reescrever a de hoje
// e comparar consigo mesma daria zero em tudo e chamaria isso de estabilidade.
// `dir` entra por parametro (com o default de producao) para o teste poder montar um
// diretorio de projecoes proprio. Sem isso a unica forma de exercitar a comparacao seria
// escrever na projecao real, que e regeneravel mas nao e area de teste.
function medidasAnteriores(hoje, dir = path.join(PROJECT_ROOT, "research", "projecoes")) {
  if (!fs.existsSync(dir)) return null;
  const datas = fs.readdirSync(dir)
    .map((n) => n.match(/^retrospectiva-(\d{4}-\d{2}-\d{2})\.md$/))
    .filter(Boolean).map((x) => x[1]).filter((d) => d < hoje).sort();
  for (const data of datas.reverse()) {
    try {
      // Z-044: era `.match(...)` nao-global, que pega a PRIMEIRA ocorrencia — e a primeira, em
      // tres das quatro projecoes com marcador, e a PROSA que esta propria ferramenta imprime
      // quando nao ha base ("Esta rodada grava o dela; a comparacao comeca na proxima"). O
      // resultado era `valores` vazio e NAO-nulo: nao caia para uma projecao mais antiga, e toda
      // medida era pulada por `!Number.isFinite(antes)`. Consequencia medida: `melhoraram` e
      // `pioraram` NUNCA foram nao-vazios em producao, e a secao "Encerrados" dizia "nenhuma
      // medida comparavel caiu" enquanto `bloqueios` ia de 29 a 37. A ultima ocorrencia e a que
      // a ferramenta grava (`renderizar` a escreve no fim do documento).
      const marcas = [...fs.readFileSync(path.join(dir, `retrospectiva-${data}.md`), "utf8").matchAll(/<!-- medidas ([^>]*)-->/g)];
      const marca = marcas.at(-1);
      if (!marca) continue;
      const valores = {};
      for (const par of marca[1].trim().split(/\s+/)) {
        const i = par.lastIndexOf("=");
        if (i > 0) valores[par.slice(0, i)] = Number(par.slice(i + 1));
      }
      // Marcador presente mas sem par legivel nao e base: seguir para uma projecao mais antiga
      // em vez de declarar "comparei e nada mudou", que foi o efeito do defeito anterior.
      if (!Object.keys(valores).length) continue;
      return { data, valores };
    } catch { /* projecao ilegivel: validar.js reporta */ }
  }
  return null;
}

function medirEncerrados(m, hoje, dir) {
  const agoraC = contadores(m);
  const anterior = medidasAnteriores(hoje, dir);
  if (!anterior) return { anterior: null, contadores: agoraC, melhoraram: [], pioraram: [] };
  const rotulo = (k) => (COMPARAVEIS.find(([c]) => c === k) || [])[1]
    || (k.startsWith("def_") ? `defeitos vivos da classe \`${k.slice(4)}\`` : k);
  const melhoraram = [];
  // Z-043: `pioraram` era um CONTADOR, e a projecao imprimia "N medida(s) subiram" sem dizer
  // quais. A comparacao ja sabia o nome e o numero das duas pontas e jogava fora justamente o
  // lado que importa: `bloqueios-abertos` foi de 3 a 37 em 23 retrospectivas seguidas e nenhuma
  // rodada acusou o crescimento. Agora e lista, com a mesma forma de `melhoraram`.
  const pioraram = [];
  for (const [k, v] of Object.entries(agoraC)) {
    const antes = anterior.valores[k];
    if (!Number.isFinite(antes)) continue;
    if (v < antes) melhoraram.push({ chave: k, rotulo: rotulo(k), antes, agora: v, queda: antes - v });
    else if (v > antes) pioraram.push({ chave: k, rotulo: rotulo(k), antes, agora: v, alta: v - antes });
  }
  melhoraram.sort((a, b) => b.queda - a.queda);
  pioraram.sort((a, b) => b.alta - a.alta);
  return { anterior: anterior.data, contadores: agoraC, melhoraram, pioraram };
}

function medirNaoAplicado(oportunidades, root, tarefas, agora) {
  const TERMINAIS_OP = new Set(["encerrada", "recusada"]);
  const TERMINAIS_T = new Set(["concluida", "cancelada", "falhou"]);
  const nascidas = oportunidades.filter((o) => String(o.origem || "").startsWith(MARCA));
  const paradas = nascidas.filter((o) => !TERMINAIS_OP.has(o.estado));
  if (!paradas.length) return { total_marcadas: nascidas.length, itens: [] };

  // O vinculo oportunidade -> tarefa nao existe em campo: a tarefa cita a OP no corpo. Le uma
  // vez so, e so quando ha item `em_tarefa` para resolver — varrer 100+ tarefas para nada
  // seria custo que a secao nao paga.
  const porOP = new Map();
  if (paradas.some((o) => o.estado === "em_tarefa")) {
    for (const t of tarefas) {
      let corpo = "";
      // `resolve` e nao `join`: em teste o root e um diretorio temporario ABSOLUTO, e
      // `join(PROJECT_ROOT, "/tmp/x")` concatena em vez de respeitar. `resolve` devolve o
      // absoluto quando ele ja e absoluto, e resolve contra a raiz quando e relativo.
      try { corpo = fs.readFileSync(path.resolve(PROJECT_ROOT, root, t.id, "tarefa.md"), "utf8"); } catch { continue; }
      for (const o of paradas) if (corpo.includes(o.id)) porOP.set(o.id, { tarefa: t.id, status: t.status });
    }
  }

  const itens = paradas.map((o) => {
    const marcado = String(o.origem).slice(MARCA.length);
    const corte = marcado.lastIndexOf(" (");
    const chave = corte > 0 ? marcado.slice(0, corte) : marcado;
    const nascida = corte > 0 ? marcado.slice(corte + 2).replace(")", "") : (o.criado_em || "");
    const t = porOP.get(o.id) || null;
    let situacao = "aguarda triagem do planejador";
    if (o.estado === "em_tarefa" && t && TERMINAIS_T.has(t.status)) {
      situacao = `**${t.tarefa} ja e \`${t.status}\` e a oportunidade nao fechou** — a fila aponta para o passado`;
    } else if (o.estado === "em_tarefa" && t) {
      situacao = `${t.tarefa} viva em \`${t.status}\``;
    } else if (o.estado === "em_tarefa") {
      situacao = "declara `em_tarefa` e nenhuma tarefa a cita";
    }
    return { id: o.id, chave, nascida, idade_dias: nascida ? Math.round((agora - Date.parse(nascida)) / DIA) : null, estado: o.estado, situacao };
  });
  itens.sort((x, y) => (y.idade_dias ?? -1) - (x.idade_dias ?? -1));
  return { total_marcadas: nascidas.length, itens };
}

function renderizar(m, a, g = null) {
  const l = [
    "---",
    `id: RETRO-${m.data}`,
    "tipo_documento: avaliacao.retrospectiva",
    "estado_documental: final",
    "autoria: Guilherme Farias Lima",
    `criado_em: ${m.data}`,
    `atualizado_em: ${m.data}`,
    "---",
    "",
    `# Retrospectiva do fluxo — ${m.data}`,
    "",
    // Z-005: a projecao passa a declarar QUAL item do gatilho a produziu e com que numero.
    // Sem isso, seis projecoes congeladas ficaram sem nomear item nenhum, e nao foi possivel
    // excluir que as emissoes de 08-16 e 08-18 tivessem cruzado outro item que nao os
    // terminais.
    ...(g ? [
      "## Gatilho",
      "",
      "> Item da secao 1 de `melhoria-continua.md` que produziu esta emissao. Periodo medido:",
      `> desde **${g.desde || "o início da história"}**.`,
      "",
      ...(g.disparou
        ? g.cruzados.map((c) => `- **${c.chave}** = ${c.numero} (limiar ${c.limiar}) — ${c.texto}${c.declarado ? " — **declarado** por quem emitiu, não inferido dos eventos" : ""}`)
        : ["- **nenhum** — emitida com `--forcar`, fora do gatilho. Não conta como retrospectiva por acúmulo."]),
      "",
      `<!-- gatilho ${g.disparou ? g.cruzados.map((c) => `${c.chave}=${c.numero}`).join(" ") : "nenhum forcada=1"} -->`,
      "",
    ] : []),
    "> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo e, na seção",
    "> `## Pulso da pesquisa`, o fim que o fluxo serve.",
    "",
    "## Pulso da pesquisa",
    "",
    "> Par da retrospectiva (`research/governanca/protocolos/pulso-da-pesquisa.md`): mede a",
    "> **pesquisa**, não o fluxo. Resultado negativo conta como progresso; o que se acusa aqui",
    "> é hipótese **não testada**, nunca hipótese que caiu.",
    "",
    `- período: ${m.pulso.periodo.inicio ? `de **${m.pulso.periodo.inicio}** (pulso anterior)` : "**toda a história** (primeiro pulso)"} até **${m.pulso.periodo.fim}**`,
    `- **hipóteses testadas: ${m.pulso.hipoteses_testadas.length}**${m.pulso.hipoteses_testadas.length ? ` — ${m.pulso.hipoteses_testadas.map((h) => `${h.id} (\`${h.status}\`)`).join(", ")}` : ""} — fonte: eventos das tarefas de classe \`pesquisa\` terminais que responderam à própria pergunta (\`falhou\` só conta pelo critério de morte; parecer bloqueante aberto não conta)`,
    ...(m.pulso.contestadas.length
      ? [`- contestadas, fora da conta: ${m.pulso.contestadas.map((h) => `${h.id} (\`${h.status}\`, bloqueante aberto)`).join(", ")} — resposta em disputa não é resposta`]
      : []),
    `- tarefas terminais no período, por classe: ${m.pulso.terminais_por_classe.map((c) => `\`${c.classe}\` ${c.n}`).join(", ") || "_nenhuma_"} — fonte: campo \`classe\` de \`tarefa.md\``,
    `- movimentos de fase/estado epistemológico: **${m.pulso.movimentos_epistemologicos}** lote(s) no período${m.pulso.movimentos_sem_data ? ` + **${m.pulso.movimentos_sem_data}** com data ilegível no log, contados à parte por não terem período` : ""} — fonte: \`research/migracao/propriedade.log.md\``,
    `- labs com atividade de pesquisa: **${m.pulso.labs_ativos.n}** de ${m.pulso.labs_ativos.total}${m.pulso.labs_ativos.n ? ` — ${m.pulso.labs_ativos.ids.join(", ")}` : ""} (labs com tarefa de qualquer classe: **${m.pulso.labs_ativos.n_qualquer_classe}**${m.pulso.labs_ativos.n_qualquer_classe ? ` — ${m.pulso.labs_ativos.ids_qualquer_classe.join(", ")}` : ""}) — fonte: campo \`lab\`/\`classe\` de \`tarefa.md\`, tarefa não-terminal ou terminal no período (\`OP-343\`: \`lab.log.md\` media escrita no arquivo, não pesquisa)`,
    `- oportunidades de pesquisa: abertas **${m.pulso.oportunidades_pesquisa.abertas}**${m.pulso.oportunidades_pesquisa.idade_mediana_dias != null ? ` (idade mediana ${m.pulso.oportunidades_pesquisa.idade_mediana_dias} dia(s))` : ""}, aceitas/em tarefa ${m.pulso.oportunidades_pesquisa.aceitas} — fonte: front matter em \`research/oportunidades/\``,
    "",
    `<!-- pulso hipoteses_testadas=${m.pulso.hipoteses_testadas.length} periodo=${m.pulso.periodo.inicio || "inicio"}..${m.pulso.periodo.fim} -->`,
    "",
    "## Tarefas",
    "",
    `- total: **${m.tarefas.total}**`,
    ...Object.entries(m.tarefas.porEstado).sort().map(([k, v]) => `- \`${k}\`: ${v}`),
    "",
    "## Falhas — e a distinção que importa",
    "",
    `| | |`, `|---|--:|`,
    `| falhas totais | ${m.falhas.total} |`,
    `| **morreram pelo próprio critério** (resultado) | **${m.falhas.por_criterio}** |`,
    `| morreram sem chegar a testar (formulação) | ${m.falhas.ma_formulacao} |`,
    `| não absorvidas pelo lab | ${m.falhas.nao_absorvidas_pelo_lab.length} |`,
    "",
    "## Labs e fila",
    "",
    `- labs: ${m.labs.total}, abertos ${m.labs.abertos}, sem objeto **${m.labs.sem_objeto}**`,
    `- oportunidades: ${m.oportunidades.total}, abertas ${m.oportunidades.abertas}, marcadas para lab ${m.oportunidades.para_lab}`,
    `- pareceres bloqueantes: **${m.bloqueios.length}**`,
    `- transições históricas (válidas quando ocorreram, fora do \`NEXT\` atual): ${m.transicoes_historicas}`,
    "",
    ...(m.oportunidades.por_classe && m.oportunidades.por_classe.length
      ? ["## Defeitos vivos, por classe",
         "",
         "> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados",
         "> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.",
         "> Defeito encerrado antes de o campo existir aparece como `sem-classe-declarada`, e não como",
         "> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.",
         "",
         "| classe | vivos |",
         "|---|--:|",
         ...m.oportunidades.por_classe.map((c) => `| \`${c.classe}\` | ${c.n} |`),
         ""]
      : []),
    "## Vazão — o fluxo está andando?",
    "",
    "> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada",
    "> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;",
    "> parada agora mede **o que está preso**. São perguntas diferentes.",
    "",
    `- terminais: **${m.vazao.terminais.total}** (${Object.entries(m.vazao.terminais.por_desfecho).map(([k, v]) => `${k} ${v}`).join(", ")}), mediana de **${m.vazao.terminais.mediana_horas ?? "—"}h** e **${m.vazao.terminais.mediana_eventos ?? "—"}** transições da criação ao fim`,
    `- só \`concluida\`: **${m.vazao.terminais.concluidas.total}**, mediana de **${m.vazao.terminais.concluidas.mediana_horas ?? "—"}h**`,
    // Z-040: sem a quebra por classe a mediana geral nao descreve nenhuma populacao real.
    `- mediana por classe (só \`concluida\`): ${Object.entries(m.vazao.terminais.por_classe).map(([c, v]) => `\`${c}\` **${v.mediana_horas_concluidas ?? "—"}h** em ${v.concluidas}`).join(" · ") || "—"}`,
    `- gargalo: **\`${m.vazao.gargalo?.estado ?? "—"}\`** com ${m.vazao.gargalo?.horas ?? 0}h somadas em ${m.vazao.gargalo?.passagens ?? 0} passagens${m.vazao.anterior?.estado && m.vazao.anterior.estado !== (m.vazao.gargalo?.estado ?? null) ? ` — **trocou** desde a retrospectiva de ${m.vazao.anterior.data} (era \`${m.vazao.anterior.estado}\`)` : ""}`,
    `- viva parada há mais tempo: ${m.vazao.parada_mais_antiga ? `**${m.vazao.parada_mais_antiga.id}** em \`${m.vazao.parada_mais_antiga.estado}\` há ${m.vazao.parada_mais_antiga.horas}h` : "_nenhuma_"}`,
    "",
    `<!-- vazao gargalo_estado=${m.vazao.gargalo?.estado ?? "—"} -->`,
    "",
    "> `média` é cumulativa e vitalícia — soma dividida por todas as passagens, amortecida por",
    "> construção (OP-225). `recente` é a média das passagens que **fecharam** na janela de",
    `> ${LIMIARES.janelaRecenteDias} dia(s), e é a única das duas que pode cair. \`—\` é nada fechou na janela, não zero.`,
    "",
    `| estado | espera acumulada | passagens | média | recente (${LIMIARES.janelaRecenteDias}d) | fechamentos |`,
    "|---|--:|--:|--:|--:|--:|",
    ...m.vazao.espera_por_estado.map((e) => `| \`${e.estado}\` | ${e.horas}h | ${e.passagens} | ${e.media_horas}h | ${e.media_recente_horas == null ? "—" : `${e.media_recente_horas}h`} | ${e.passagens_recentes} |`),
    "",
    "## Não aplicado",
    "",
    "> Exigido por `melhoria-continua.md` §4, que chama este item de **\"o sintoma mais grave:",
    "> o loop de melhoria não fecha\"**. Era o único dos cinco que esta ferramenta não media —",
    "> a falha principal dela era invisível para ela mesma.",
    "",
    "> Mede: oportunidade nascida de retrospectiva anterior (`origem: retrospectiva:<chave>`)",
    "> que ainda não chegou a `encerrada` nem `recusada`. **Limite declarado:** só alcança o que",
    "> carrega essa marca. Seção vazia significa *nada marcado está parado*, nunca *tudo foi",
    "> aplicado*.",
    "",
    ...(m.nao_aplicado.itens.length
      ? [`- **${m.nao_aplicado.itens.length}** de ${m.nao_aplicado.total_marcadas} oportunidade(s) nascida(s) de retrospectiva seguem sem fechar`,
         "",
         "| OP | chave do achado | nascida em | idade | estado | situação |",
         "|---|---|---|--:|---|---|",
         ...m.nao_aplicado.itens.map((i) => `| ${i.id} | \`${i.chave}\` | ${i.nascida || "—"} | ${i.idade_dias == null ? "—" : `${i.idade_dias}d`} | \`${i.estado}\` | ${i.situacao} |`),
         ""]
      : [`Nenhuma das ${m.nao_aplicado.total_marcadas} oportunidade(s) marcada(s) como nascida de retrospectiva está parada.`,
         ""]),
    "## Encerrados",
    "",
    "> Exigido por `melhoria-continua.md` §4: *\"o que melhorou desde a última, com a medida",
    "> que comprova\"*. Sem esta seção nenhuma medida podia **cair** visivelmente, e a leitura",
    "> da retrospectiva saía enviesada para o pessimismo mesmo quando o fluxo melhorava.",
    "",
    "> **O que uma queda NÃO prova.** Contador menor não é conserto demonstrado: parecer pode",
    "> ter sido retirado, tarefa bloqueada pode ter sido cancelada, defeito pode ter sido",
    "> reclassificado. A seção exibe a queda e nomeia a medida; a causa está nas outras seções.",
    "",
    ...(m.encerrados.anterior === null
      ? ["_Sem base de comparação:_ nenhuma retrospectiva anterior carrega o marcador",
         "`<!-- medidas ... -->`. Esta rodada grava o dela; a comparação começa na próxima.",
         ""]
      : [`- comparado com a retrospectiva de **${m.encerrados.anterior}**`,
         ...(m.encerrados.melhoraram.length
           ? ["",
              "| medida | antes | agora | queda |",
              "|---|--:|--:|--:|",
              ...m.encerrados.melhoraram.map((e) => `| ${e.rotulo} | ${e.antes} | ${e.agora} | **-${e.queda}** |`)]
           : ["- **nenhuma medida comparável caiu.** Isso não é atestado de parada: as medidas",
              "  cobrem o que se sabia contar, e melhoria fora delas não aparece aqui"]),
         "",
         ...(m.encerrados.pioraram.length
           ? [`> ${m.encerrados.pioraram.length} medida(s) comparável(is) **subiram** desde ${m.encerrados.anterior}. Esta seção mostra o que melhorou; o que piorou vai nomeado abaixo, porque contar sem nomear foi como \`bloqueios-abertos\` passou de 3 a 37 em 23 retrospectivas sem nenhuma acusar o crescimento.`, "",
              "| medida | antes | agora | alta |", "|---|--:|--:|--:|",
              ...m.encerrados.pioraram.map((e) => `| ${e.rotulo} | ${e.antes} | ${e.agora} | **+${e.alta}** |`), ""]
           : []),
        ]),
    "## Achados",
    "",
  ];
  if (!a.length) l.push("Nenhum limiar cruzado nesta rodada. Isso não é atestado de saúde: os limiares cobrem o que se sabia medir.", "");
  for (const x of a) l.push(`### ${x.severidade} — dono: ${x.dono}`, "", x.texto, "");
  // Marcador de contadores, no mesmo espirito do `<!-- pulso ... -->`: e o que a proxima
  // rodada le para montar `## Encerrados`. Contrato estreito de proposito — reparsear a
  // tabela em markdown acoplaria o formato de leitura ao de escrita.
  l.push("", `<!-- medidas ${Object.entries(m.encerrados.contadores).map(([k, v]) => `${k}=${v}`).join(" ")} -->`, "");
  return l.join("\n");
}

// Z-005 (migrado de OP-188). `main()` escrevia a projecao incondicionalmente: o gatilho da
// secao 1 de `melhoria-continua.md` nunca era consultado, entao emissao por gatilho e emissao
// por chamada avulsa eram indistinguiveis depois do fato — e a projecao nunca dizia QUAL dos
// quatro itens disparou.
//
// Dois dos quatro itens sao mecanicos e a ferramenta os mede sozinha. Os outros dois
// (bloqueante reincidente, defeito de norma/ferramenta que travou o fluxo) dependem de
// julgamento e NAO sao inferiveis dos eventos; quem os observou nomeia com `--gatilho`.
//
// A escolha de recusar em vez de emitir mesmo assim e deliberada: retrospectiva emitida sem
// gatilho e exatamente a "retrospectiva vazia em semana parada" que a secao 1 existe para
// evitar. `--forcar` continua disponivel e fica gravado na projecao.
const ITENS_GATILHO = {
  terminais: { limiar: 10, texto: "tarefas terminais desde a ultima retrospectiva" },
  devolucoes: { limiar: 3, texto: "devolucoes ou rejeicoes desde a ultima retrospectiva" },
  bloqueante_reincidente: { limiar: 1, texto: "achado bloqueante que ja tinha aparecido antes", manual: true },
  defeito_de_fluxo: { limiar: 1, texto: "defeito de norma ou ferramenta que travou o fluxo", manual: true },
};

function contarDevolucoes(root, inicio) {
  let n = 0;
  for (const tarefa of listTasks(root)) {
    for (const evento of eventosDe(root, tarefa.id)) {
      if (evento.payload?.estado_destino !== "devolvida") continue;
      if (inicio === null) { n += 1; continue; }
      const quando = Date.parse(evento.at);
      if (Number.isFinite(quando) && quando >= inicio) n += 1;
    }
  }
  return n;
}

function gatilho(m, options = {}) {
  const root = options.root || RAIZ_TAREFAS;
  const desde = m.pulso.periodo.inicio;
  const inicio = desde ? Date.parse(desde + "T00:00:00-03:00") : null;
  const terminais = m.pulso.terminais_por_classe.reduce((s, c) => s + c.n, 0);
  const devolucoes = contarDevolucoes(root, inicio);
  const medido = { terminais, devolucoes };
  const cruzados = [];
  for (const [chave, item] of Object.entries(ITENS_GATILHO)) {
    if (item.manual) continue;
    if (medido[chave] >= item.limiar) cruzados.push({ chave, numero: medido[chave], limiar: item.limiar, texto: item.texto, declarado: false });
  }
  const declarado = String(options.gatilho || "").trim();
  if (declarado && ITENS_GATILHO[declarado]) {
    const item = ITENS_GATILHO[declarado];
    if (!cruzados.some((c) => c.chave === declarado)) {
      cruzados.push({ chave: declarado, numero: medido[declarado] ?? item.limiar, limiar: item.limiar, texto: item.texto, declarado: true });
    }
  }
  return { desde, medido, cruzados, disparou: cruzados.length > 0 };
}

function main(argv) {
  const o = {};
  for (let i = 0; i < argv.length; i += 1) {
    if (!argv[i].startsWith("--")) continue;
    o[argv[i].slice(2)] = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[(i += 1)] : "true";
  }
  const m = medir({ root: o.root });
  const a = achados(m);
  const g = gatilho(m, { root: o.root, gatilho: o.gatilho !== "true" ? o.gatilho : null });
  if (o.json === "true") { process.stdout.write(`${JSON.stringify({ ...m, achados: a, gatilho: g }, null, 2)}
`); return 0; }
  const forcado = o.forcar === "true";
  if (!g.disparou && !forcado) {
    console.log(`[RETROSPECTIVA] nenhum item do gatilho cruzou desde ${g.desde || "o inicio"}: ${g.medido.terminais}/10 terminais, ${g.medido.devolucoes}/3 devolucoes.`);
    console.log("Os outros dois itens dependem de julgamento e nao sao inferiveis dos eventos.");
    console.log("Se um deles ocorreu, nomeie: --gatilho bloqueante_reincidente | --gatilho defeito_de_fluxo.");
    console.log("Para emitir sem gatilho (fica gravado na projecao): --forcar true.");
    return 0;
  }
  // O nome colidia por dia: duas emissoes na mesma data sobrescreviam a primeira em silencio.
  let destino = path.join(PROJECT_ROOT, "research", "projecoes", `retrospectiva-${m.data}.md`);
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  for (let n = 2; fs.existsSync(destino); n += 1) {
    destino = path.join(PROJECT_ROOT, "research", "projecoes", `retrospectiva-${m.data}-${n}.md`);
  }
  fs.writeFileSync(destino, renderizar(m, a, g), "utf8");
  console.log(`gerado: ${path.relative(PROJECT_ROOT, destino).split(path.sep).join("/")}`);
  if (g.disparou) g.cruzados.forEach((c) => console.log(`gatilho: ${c.chave} = ${c.numero} (limiar ${c.limiar})${c.declarado ? " [declarado]" : ""}`));
  else console.log("gatilho: NENHUM — emitida com --forcar");
  a.forEach((x) => console.log(`[${x.severidade}] ${x.dono}: ${x.texto.split(".")[0]}.`));
  console.log(`${a.length} achado(s)`);
  if (o.emitir === "true") {
    const r = emitir(a, m.data);
    r.criadas.forEach((c) => console.log(`emitida ${c.id} para '${c.chave}'`));
    r.ignoradas.forEach((c) => console.log(`nao emitida '${c.chave}': ${c.motivo}`));
    console.log(`${r.criadas.length} oportunidade(s) emitida(s). Rode 'oportunidades.js fila' para regenerar a projecao.`);
  }
  return 0;
}

if (require.main === module) {
  try { process.exitCode = main(process.argv.slice(2)); }
  catch (e) { console.error(`[RETROSPECTIVA] ${e.message}`); process.exitCode = 1; }
}

module.exports = { ITENS_GATILHO, LIMIARES, achados, gatilho, emitir, gargaloAnterior, gargaloComoDe, linhaDoTempoGargalo, medir, medirEncerrados, medirNaoAplicado, medirPulso, medirVazao, regraDoVazio, renderizar, ultimosPulsos };

## research/ferramentas/validar.js

// research-meta
// id: research.ferramentas.validar
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-08-31
"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { listMarkdownFiles, parseMarkdownFile } = require("./metadata");
const { parseOwnershipFile, validateOwnership } = require("./propriedade");
const { findRetiredDatabaseArtifacts } = require("./artefatos-aposentados");
const { bloqueios } = require("./revisao-critica");
const { readEntries: readHistoryEntries } = require("./historico");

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

const HISTORY_SUFFIX = ".log.md";
const HISTORY_CHANGE_TYPES = new Set([
  "criacao", "correcao", "extensao", "reclassificacao", "retratacao", "consolidacao", "migracao", "remocao",
]);
const OPPORTUNITY_TYPES = new Set(["pesquisa", "defeito", "registro"]);
const OPPORTUNITY_STATES = new Set(["aberta", "aceita", "em_tarefa", "recusada", "encerrada"]);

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
function validateCodeHeaders(projectRoot, issues) {
  const root = path.join(projectRoot, "research");
  // "harness" entra pelo mesmo motivo de "bundle": e copia congelada de fonte externa.
  // Acrescentar cabecalho research-meta ali mudaria os bytes, e os bytes de
  // solution_graph.py/independent_audit.py/atom_flow.py SAO o engine_sha256 -- mudar um
  // deles suspende todo veredito ja registrado em research/execucoes/.
  const excluded = new Set(["projecoes", "bundle", "lease", "outbox", "node_modules", "harness"]);
  for (const file of listCodeFiles(root, excluded)) {
    const label = path.relative(projectRoot, file).replace(/\\/g, "/");
    const head = fs.readFileSync(file, "utf8").split(/\r?\n/).slice(0, 12);
    const start = head.findIndex((line) => /^\s*(?:\/\/|#)\s*research-meta\s*$/.test(line));
    if (start === -1) {
      issues.push(`${label}: sem bloco de cabecalho 'research-meta'`);
      continue;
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
  }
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
    const pareceres = abertos.get(record.entidade);
    if (!pareceres) continue;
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

  // Papeis: a listagem de arquivos e a fonte. PAPEIS.md e o schema sao projecoes dela.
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
  const papeisAposentados = listarPapeis(path.join(dirPapeis, "aposentados"));

  // Par 2 — PAPEIS.md contra os arquivos de papel.
  const papeisMd = ler("research/governanca/PAPEIS.md");
  if (papeisMd && papeisReais.size) {
    const declarados = new Set([...papeisMd.matchAll(/^## \d+\. .*— `([a-z-]+)`$/gm)].map((m) => m[1]));
    const soNorma = [...declarados].filter((p) => !papeisReais.has(p));
    const soArquivo = [...papeisReais].filter((p) => !declarados.has(p));
    if (soNorma.length) issues.push(`research/governanca/PAPEIS.md: papel declarado sem arquivo em governanca/papeis/: ${soNorma.join(", ")}`);
    if (soArquivo.length) issues.push(`research/governanca/PAPEIS.md: papel com arquivo e nao declarado na norma: ${soArquivo.join(", ")}`);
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
  validateCriticalReviews(projectRoot, issues);
  validateNormVsCode(projectRoot, issues);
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
  return { ok: issues.length === 0, issues, warnings, files: files.length, ids: ids.size };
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
    console.log(`[RESEARCH] PASSOU: ${result.files} documentos, ${result.ids} IDs${suffix}`);
  }
}

// `normalizeWikiTarget` foi exportada em 2026-08-26 para o painel de leitura. O comportamento
// nao muda; o que muda e que a lista de raizes de projeto (`research|obsidian|legacy|
// fontes-legadas`) passa a ter UM dono. Copia-la para `painel/servidor.js` repetiria o defeito
// que `lib/legado.js:13-15` documenta — raiz do legado escrita a mao em dois lugares, o rename
// de 425706c mudou um so, e `brain.js` leu o grafo de diretorio inexistente por tres dias
// (OP-317). Wikilink que resolve no portao e nao resolve no painel seria a mesma divergencia.
module.exports = { ALLOWED, validateNormVsCode, validateOpportunityReservations, DOCUMENT_TYPES, RELATIONS, STATEMENT_TYPES, SUPPORT_MODES, historyExistsAfterBriefRetry, normalizeWikiTarget, validateResearch };

## research/ferramentas/despertar.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.despertar
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-11
// atualizado_em: 2026-09-01
"use strict";

// Ponto de entrada do fluxo. Responde a UMA pergunta: "acordei — o que eu faco agora?"
//
// Nao ha papel de scheduler nesta arquitetura. O agente acorda ja sabendo que existe uma
// ordem de trabalho a buscar, pega a proxima, e trabalha dentro da pasta da tarefa sem
// conhecer nada fora dela. Este arquivo produz essa ordem.
//
// O que ele NAO faz, de proposito: nao executa a tarefa, nao transiciona alem de reservar,
// e nao decide merito. Ele seleciona e entrega o contrato. Misturar selecao com execucao
// devolveria o scheduler pela porta dos fundos.

const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { ESTADOS_DE_VEREDITO, MONTAGEM_TTL_MS, PRIORIDADE_PADRAO, diretorioLeaseVeredito, estadoDaOportunidade, listTasks, oportunidadeDoUltimoBloqueio, readEvents, readTask, transitionTask } = require("./tarefas");
const { bloqueios: pareceresBloqueantesPorAlvo, pareceresEm } = require("./revisao-critica");
// Z-045: `parseMarkdownFile` le o `ator` do parecer, para a ordem dizer quem o escreveu.
const { parseMarkdownFile } = require("./metadata");
const { planejar } = require("./planejar");
const { ler: lerLabs, semTarefaViva } = require("./labs");
const { lerOportunidades } = require("./planejar");
const { listar: listarZeladoria } = require("./zeladoria");
const { dataLocal } = require("./metadata");
const { resolverPapel } = require("./papeis");
const { acquireLease, isExpired, readLease } = require("./lease");
const { recusasCondicionaisSuperadas } = require("./propor");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const RAIZ_TAREFAS = path.join("research", "tarefas");
const PAPEIS = path.join("research", "governanca", "papeis");

// A `ordem` nao tinha nenhum campo citando oportunidade, e por isso uma oportunidade sobre
// o PROCESSO nao tinha rota ate o papel que poderia aplica-la: `OP-027` — o bundle de
// T-032 omitiu os pareceres que localizavam os artefatos — so chegou a quem montou T-033
// porque o dono a colou no prompt. Um fluxo que so funciona quando o humano transporta o
// achado a mao nao fecha o ciclo que `melhoria-continua.md` descreve.
//
// Tres sinais, e nenhum deles adivinha:
//
// 1. `papel_alvo` declarado na oportunidade bate com o papel da ordem — preciso, e so
//    existe se alguem declarou;
// 2. a oportunidade cita uma FERRAMENTA (`*.js`) ou um caminho que a `tarefa.md` ou o
//    documento do papel tambem citam. Medido: `OP-039` e `OP-042` descrevem defeitos de
//    `preparar-linhagem.js`, que a `tarefa.md` de T-022 manda usar, e as duas casam.
// 3. o TITULO da oportunidade nomeia exatamente o ID da tarefa. O titulo e deliberado:
//    procurar no corpo inteiro faria citacao incidental de outra tarefa virar rota. A
//    igualdade do token inteiro impede T-082 de casar com T-0820.
//
// O sinal 2 NAO pegava `OP-027` para a montagem de T-033: aquela `tarefa.md` nao nomeia
// ferramenta nem artefato que `OP-027` nomeie, e nao ha o que intersectar. Esse caso
// depende do sinal 1, declarado. A rota nao adivinha o que ninguem escreveu.
const RX_FERRAMENTA = /([a-z0-9-]+\.js)/g;
const RX_CAMINHO = /[a-zA-Z0-9_.-]+(?:\/[a-zA-Z0-9_.-]+)+\.md/g;
const RX_TAREFA = /\bT-\d{3,}\b/g;
const chavesDe = (texto) => new Set([
  ...[...texto.matchAll(RX_FERRAMENTA)].map((m) => m[1]),
  ...[...texto.matchAll(RX_CAMINHO)].map((m) => m[0]),
]);

// `raiz` existe para o teste: sem ela a funcao so seria exercitavel contra a fila viva do
// repositorio, e um teste ancorado numa oportunidade especifica quebra no dia em que ela
// for encerrada — foi o que aconteceu com a primeira versao deste teste, escrita e
// quebrada no mesmo turno. Mecanismo se testa com fixture; a fila viva e dado, nao contrato.
function oportunidadesDaOrdem(papel, tarefaDir, raiz = PROJECT_ROOT) {
  const base = path.join(raiz, "research", "oportunidades");
  if (!fs.existsSync(base)) return [];
  const contexto = new Set();
  const tarefaId = tarefaDir && /^T-\d+$/.test(path.basename(tarefaDir)) ? path.basename(tarefaDir) : null;
  for (const doc of [tarefaDir && path.join(tarefaDir, "tarefa.md"), path.join(raiz, PAPEIS, `${papel}.md`)]) {
    if (doc && fs.existsSync(doc)) for (const k of chavesDe(fs.readFileSync(doc, "utf8"))) contexto.add(k);
  }
  const achadas = [];
  for (const nome of fs.readdirSync(base).filter((f) => f.endsWith(".md") && !f.endsWith(".log.md"))) {
    const texto = fs.readFileSync(path.join(base, nome), "utf8");
    if (!/^estado: aberta$/m.test(texto)) continue;
    // `resolverPapel` porque 56 oportunidades ABERTAS declaram `papel_alvo:
    // montador-contexto`, papel aposentado em 2026-08-25. Sem a traducao elas parariam de
    // rotear para sempre, e reescreve-las falsificaria 56 registros datados (`research/ferramentas/papeis.js`).
    const declarado = resolverPapel((texto.match(/^papel_alvo: (.+)$/m) || [])[1]);
    const porDeclaracao = declarado === resolverPapel(papel);
    const titulo = (texto.match(/^# OP-\d+ — (.+)$/m) || [])[1] || "";
    const porTarefa = tarefaId !== null && new Set(titulo.match(RX_TAREFA) || []).has(tarefaId);
    const porMencao = [...chavesDe(texto)].some((k) => contexto.has(k));
    if (!porDeclaracao && !porTarefa && !porMencao) continue;
    achadas.push({
      id: nome.slice(0, 6),
      arquivo: path.join("research", "oportunidades", nome).split(path.sep).join("/"),
      titulo,
      porque: porTarefa
        ? "titulo nomeia explicitamente esta tarefa"
        : porDeclaracao
          ? "papel_alvo declarado"
          : "cita ferramenta ou artefato desta ordem",
    });
  }
  // Ordem estavel: tarefa explicitamente nomeada primeiro, declaracao de papel depois e
  // intersecao heuristica por ultimo. O vinculo com a entidade exata e mais especifico e
  // precisa sobreviver ao teto da ordem. Dentro de cada grupo, ID crescente.
  const prioridadeSinal = new Map([
    ["titulo nomeia explicitamente esta tarefa", 0],
    ["papel_alvo declarado", 1],
    ["cita ferramenta ou artefato desta ordem", 2],
  ]);
  achadas.sort((a, b) => prioridadeSinal.get(a.porque) - prioridadeSinal.get(b.porque) || a.id.localeCompare(b.id));
  return achadas;
}

// Quantas oportunidades cabem numa ordem antes de a lista parar de ser lida.
//
// Sem teto, `agente-cientifico` recebia 109 (medido em 2026-08-26; `revisor-critico` 87,
// `diretor` 73). Uma lista desse tamanho colada em toda ordem nao roteia nada: e a mesma
// falha de "instrumentar tudo e nao olhar nada", so que dentro do JSON que o agente le
// antes de trabalhar. 48 das 109 vieram do de-para de `montador-contexto`, que dobrou a
// lista de um papel so.
//
// O teto NAO trunca em silencio — isso e proibido, e pela mesma razao que um bundle
// truncado e proibido: produz trabalho que parece completo e nao e. O que exceder vira
// contagem explicita mais o comando que lista o resto.
const TETO_OPORTUNIDADES_NA_ORDEM = 12;

function oportunidadesDaOrdemComTeto(papel, tarefaDir, raiz = PROJECT_ROOT) {
  const todas = oportunidadesDaOrdem(papel, tarefaDir, raiz);
  if (todas.length <= TETO_OPORTUNIDADES_NA_ORDEM) return { oportunidades: todas };
  return {
    oportunidades: todas.slice(0, TETO_OPORTUNIDADES_NA_ORDEM),
    oportunidades_omitidas: {
      quantas: todas.length - TETO_OPORTUNIDADES_NA_ORDEM,
      de: todas.length,
      criterio: `as que nomeiam a tarefa no titulo primeiro, depois as declaradas em 'papel_alvo' e por fim as por mencao; ID crescente dentro de cada grupo. Teto de ${TETO_OPORTUNIDADES_NA_ORDEM}`,
      como_ver_todas: `node research/ferramentas/oportunidades.js listar --papel-alvo ${papel} --estado aberta`,
    },
  };
}

function servirReavaliacaoCondicional(root, ator, recusadas = []) {
  const condicionais = recusasCondicionaisSuperadas(path.resolve(PROJECT_ROOT, root));
  if (!condicionais.length) return null;
  return {
    ordem: {
      tarefa: null,
      titulo: `reavaliar ${condicionais.length} proposta(s) recusada(s) por gate encerrado`,
      papel: "diretor",
      arquivo_do_papel: arquivoDePapel("diretor"),
      pasta: root.split(path.sep).join("/"),
      estado_atual: null,
      proximo_estado: null,
      porque: "a recusa era condicional ao estado de uma oportunidade; o gate terminou e o merito ainda nao foi decidido",
      propostas_condicionais_superadas: condicionais.map((item) => ({ tarefa: item.tarefa, n: item.n, titulo: item.titulo, gate: item.gate, estado_gate: item.estado_gate })),
      como: "reavaliar sem criar automaticamente; depois registrar com 'node research/ferramentas/propor.js reavaliar --task-dir <pasta> --n N --ator A --decisao reencaminhada|mantida|descartada --motivo TEXTO'",
      ator,
    },
    recusadas,
  };
}

// Ordem de atendimento. Nao e arbitraria: fila que so cresce na frente nunca fecha nada.
//
// Revisao vem primeiro porque tarefa entregue e trabalho ja pago que ainda nao virou
// resultado — deixa-la esperando enquanto se abre tarefa nova e a forma mais barata de
// acumular estoque em processo. Execucao vem antes de montagem pela mesma razao: contexto
// pronto e investimento feito.
const JULGAMENTO = new Set(["resultado_entregue", "em_revisao", "em_conformidade"]);

// Os dois degraus de VEREDITO — `em_revisao -> em_conformidade` e `em_conformidade ->
// concluida` — tem `proximo: null` de proposito, ao contrario dos degraus de trabalho.
//
// Reservar significa 'peguei isto para fazer'. Nos degraus de trabalho o estado destino
// diz que o trabalho COMECOU, e transicionar ao reservar esta certo. Nos degraus de
// veredito o estado destino diz que o julgamento TERMINOU — e ai reservar vira julgar.
//
// Foi o que aconteceu com T-033: tres agendas dispararam no mesmo instante, cada
// `--reservar` avancou um degrau, e a tarefa foi de `resultado_entregue` a `concluida` em
// 2,917 segundos sem que ninguem lesse nada. A separacao de atores estava satisfeita, os
// tres eram distintos. O que faltava era exigir o artefato, e isso agora e a porta 4 de
// `tarefas.js` — que sem esta mudanca faria todo `--reservar` desta faixa estourar.
//
// Sem `proximo`, a ordem e entregue e o estado fica onde estava: o agente le, escreve, e
// transiciona com `tarefas.js transition`. A tarefa segue no topo da fila ate isso
// acontecer, que e onde uma revisao inacabada deve mesmo estar.
const PRIORIDADE = [
  // Faixa propria, ACIMA de `resultado_entregue`. Ordem de faixa e ordem de atendimento, e
  // tarefa devolvida e o estoque mais caro da fila: ja foi executada, ja foi julgada no
  // merito, e o que falta e um conserto formal nomeado no motivo da devolucao. Servi-la
  // depois de uma entrega nova seria abrir frente enquanto uma quase pronta espera.
  //
  // `papel: (t) => t.papel` e o ponto da mudanca inteira: quem conserta defeito formal e o
  // EXECUTOR, e enquanto o destino da devolucao era `resultado_entregue` a fila oferecia
  // `revisor-critico` — julgamento de uma entrega que ninguem tinha consertado.
  //
  // `proximo: "reivindicada"` porque este e degrau de TRABALHO, nao de veredito: o estado
  // destino diz que o conserto comecou, e reservar aqui nao julga nada. A transicao tambem
  // devolve a claim lease, que `transitionTask` cria ao entrar em `reivindicada`.
  {
    estado: "devolvida",
    papel: (t) => t.papel,
    proximo: "reivindicada",
    porque: "devolvida por defeito formal: o conserto e do executor, nao de um revisor. Leia o motivo do evento de devolucao, conserte na outbox/ e reentregue — a reentrega compara o digest da outbox e recusa se nada mudar",
  },
  {
    estado: "resultado_entregue",
    papel: () => "revisor-critico",
    proximo: "em_revisao",
    porque: "entrega aguardando parecer de merito; fechar o que ja foi feito vem antes de comecar o proximo",
  },
  {
    estado: "em_conformidade",
    papel: () => "revisor-integrador",
    proximo: null,
    porque: "merito ja julgado; falta o atestado de rito, e ele e de um terceiro ator (condicao 4 de AGENTS.md 2.5). Reservar nao encerra nem escolhe o veredito: confira a entrega, o parecer e o criterio de morte, depois use 'tarefas.js transition' com a saida sustentada — concluida; falhou --por-criterio-de-morte; devolvida --reason <defeito formal>; bloqueada --oportunidade OP-NNN; ou cancelada quando houver decisao operacional de abandonar",
  },
  {
    estado: "em_revisao",
    papel: () => "revisor-critico",
    proximo: null,
    porque: "parecer de merito em curso; concluir antes de abrir frente nova. Reservar nao aprova: escreva o parecer com 'revisao-critica.js criar --alvo <tarefa>' e so entao 'tarefas.js transition --status em_conformidade --ator <voce>'",
  },
  // Execucao ABANDONADA vem antes de execucao nova, e as duas faixas abaixo existem por causa
  // de uma orfandade real: em 13/ago o executor de T-033 reservou a ordem e morreu por limite
  // de sessao. A lease expirou, mas o estado continuou `reivindicada` — e como nao havia faixa
  // para esse estado, o despertar passou a PULAR a tarefa e entregar outra. Trabalho pago,
  // contexto montado, e invisivel para o fluxo permanentemente.
  //
  // A lease viva ja e filtrada acima (vai para `recusadas`), entao chegar aqui significa que
  // ninguem segura mais: e retomada, nao roubo. `proximo` e null porque o agente precisa
  // primeiro readquirir a lease — `lease.js acquire` — e so entao seguir com o token.
  {
    estado: "executando",
    papel: (t) => t.papel,
    proximo: null,
    porque: "execucao abandonada: a lease expirou e ninguem segura mais a tarefa; readquira com lease.js acquire e retome de onde a outbox parou",
  },
  // OP-376: a lease expirar so prova que NADA TRANSICIONOU depois disso — nao prova que a
  // execucao nao comecou. Medido em T-104: dois processos do executor seguiram rodando ~1h03m
  // apos a lease expirar e entregaram a outbox inteira, e o despertar seguinte serviu a mesma
  // ordem a outro ator dizendo "antes de a execucao comecar", frase que a cadeia de eventos nao
  // sustenta (ausencia de transicao nao e ausencia de processo). Sem vinculo entre tarefa e
  // processo do sistema operacional, esta ferramenta nao pode saber se ha execucao viva — so
  // pode dizer o que de fato observou.
  {
    estado: "reivindicada",
    papel: (t) => t.papel,
    proximo: null,
    porque: "reivindicada sem transicao registrada apos a lease expirar; pode ser abandono real ou execucao ainda em curso que nao chegou a escrever a outbox (OP-376: ausencia de transicao nao prova ausencia de processo) — confira se ha saida em progresso antes de readquirir com lease.js acquire e comecar do zero",
  },
  {
    estado: "contexto_pronto",
    papel: (t) => t.papel,
    proximo: "reivindicada",
    porque: "contexto montado e investimento feito; executar antes de montar outro",
  },
  // As tres faixas de montagem despacham `t.papel`, e nao um papel proprio: desde
  // 2026-08-25 montar o bundle e o passo 0 do papel que executa, e o papel
  // `montador-contexto` foi aposentado. Uma so rodada leva a tarefa de `criada` a executada,
  // em vez de duas ordens para dois atores — e eram 12 tarefas paradas em
  // `contexto_pendente` esperando o handoff quando a medicao foi feita.
  {
    estado: "montando_contexto",
    papel: (t) => t.papel,
    proximo: null,
    porque: "montagem interrompida no meio; retomar antes de iniciar outra",
  },
  {
    estado: "contexto_pendente",
    papel: (t) => t.papel,
    proximo: "montando_contexto",
    porque: "contexto pendente de montagem: monte o proprio bundle antes de executar",
  },
  // OP-227/OP-327: continuar a montagem iniciada vem antes de abrir outra frente. Quando
  // `criada` precedia esta faixa, duas reservas seguidas do mesmo ator tocavam duas tarefas
  // e o primeiro ciclo produzia apenas um flip administrativo para contexto_pendente.
  {
    estado: "criada",
    papel: (t) => t.papel,
    proximo: "contexto_pendente",
    porque: "tarefa nova, sem contexto: monte o proprio bundle antes de executar",
  },
];

// Montar virou passo 0 de executar, entao as faixas de montagem herdam as exclusoes da
// execucao: sao servidas com as mesmas checagens de julgamento que `contexto_pronto`.
const FAIXAS_DE_EXECUCAO = new Set(["criada", "contexto_pendente", "montando_contexto", "contexto_pronto", "devolvida", "reivindicada", "executando"]);

// Quanto tempo uma montagem em curso continua PERTENCENDO a quem a comecou.
//
// `montando_contexto` e a unica faixa de trabalho sem lease: a de mutacao nao cobre o
// intervalo entre transicoes, e a claim lease so nasce em `reivindicada`. As outras duas
// faixas de trabalho abandonado (`executando`, `reivindicada`) sao retomaveis porque a lease
// expira; esta nao tinha nada, e o dono morto segurava a pasta para sempre. Medido em T-078,
// parada desde 2026-08-25 com dono `agente-3` e nenhuma lease.
//
// 4 horas sai do ledger, nao do gosto: das 158 passagens completas por `montando_contexto`,
// a mediana e 3,6 min, o p95 e 25 min, e apenas TRES passaram de 4h — T-001 (8,7h) e T-048
// (18,4h e 123,0h), que sao exatamente os casos travados que esta regra existe para
// reclamar. O teto cobre 98,1% das montagens legitimas com folga de uma ordem de grandeza.
//
// OP-559: para parecer LEGADO com data sem hora, o commit real do proprio arquivo e a unica
// fonte que separa "escrito antes da entrega" de "escrito depois" quando os dois caem no mesmo
// dia civil -03:00 — medido em T-131, que teve dois pareceres datados `2026-08-31`, um as
// 22:38Z (antes da entrega) e outro as 02:40Z do dia seguinte (depois, so que o campo sem hora
// nao distingue os dois). `atualizado_em`/`criado_em` continuam compatibilidade com o acervo
// antigo (Z-026); isto e a leitura que os torna exatos em vez de so conservadores. Cacheado por
// processo porque o mesmo parecer pode ser consultado para varias tarefas na mesma rodada.
const INSTANTE_REAL_CACHE = new Map();
function instanteRealDoParecer(baseRepo, arquivoRelativo) {
  const chave = `${baseRepo}\u0000${arquivoRelativo}`;
  if (INSTANTE_REAL_CACHE.has(chave)) return INSTANTE_REAL_CACHE.get(chave);
  let instante = null;
  try {
    const r = spawnSync("git", ["-C", baseRepo, "log", "-1", "--format=%aI", "--", arquivoRelativo], { encoding: "utf8" });
    if (r.status === 0) {
      const linha = String(r.stdout || "").trim();
      const parsed = linha ? Date.parse(linha) : NaN;
      if (Number.isFinite(parsed)) instante = parsed;
    }
  } catch {
    // git indisponivel ou arquivo fora de um repositorio (fixtures de teste em tmpdir): cai no
    // fallback conservador do chamador, que e o comportamento de hoje.
  }
  INSTANTE_REAL_CACHE.set(chave, instante);
  return instante;
}

// Expirar NAO rouba: a tarefa volta a ser oferecida, o dono original continua elegivel, e
// nenhum trabalho e apagado — o bundle parcial fica onde esta.
function montagemViva(tarefa, agora) {
  if (!tarefa.ator_montagem_em_curso) return false;
  const inicio = Date.parse(tarefa.inicio_montagem_em_curso || "");
  // Sem carimbo de inicio (tarefa legada, anterior ao campo) a montagem conta como viva: na
  // duvida, nao reclamar a pasta de quem talvez esteja trabalhando nela.
  if (!Number.isFinite(inicio)) return true;
  return agora - inicio < MONTAGEM_TTL_MS;
}

// Falha absorvida = o `lab.md` nomeia a tarefa em "Tecnicas descartadas". Enquanto nao
// nomear, a falha nao virou memoria do lab.
function falhasNaoAbsorvidas(root) {
  const labs = lerLabs();
  return listTasks(root)
    .filter((t) => t.status === "falhou" && t.lab)
    .filter((t) => {
      const lab = labs.find((l) => l.id === t.lab);
      if (!lab) return false;
      try { return !fs.readFileSync(path.join(PROJECT_ROOT, lab.arquivo), "utf8").includes(t.id); }
      catch { return false; }
    });
}

// Quantos atores DISTINTOS podem receber a mesma ordem sem que o estado mude. Dois: o
// segundo confirma o que o primeiro achou, e isso tem valor. O terceiro so repete — foi
// literalmente o que aconteceu, com `agente-3` escrevendo "nada mudou desde a confirmacao de
// agente-2".
const ATORES_ANTES_DE_ESCALAR = 2;
const VEREDITO_TTL_MS = 3_600_000;

function leaseVereditoAtiva(root, tarefa, agora = Date.now()) {
  if (!ESTADOS_DE_VEREDITO.has(tarefa.status)) return null;
  try {
    const directory = path.resolve(PROJECT_ROOT, root, tarefa.id);
    const lease = readLease(diretorioLeaseVeredito(directory, tarefa.status, tarefa.atualizado_em));
    return lease && !isExpired(lease, agora) ? lease : null;
  } catch { return null; }
}

const arquivoTentativas = (dir) => path.join(dir, "tentativas.jsonl");

// Tentativa e "recebi esta ordem e o estado nao mudou". Fica no diretorio da tarefa, fora da
// cadeia de eventos de proposito: evento e ato, e receber ordem sem conseguir agir nao e ato.
function registrarTentativa(dir, ator, estado) {
  try {
    fs.mkdirSync(dir, { recursive: true });
    fs.appendFileSync(arquivoTentativas(dir), `${JSON.stringify({ ator, estado })}\n`, "utf8");
  } catch { /* tentativa e telemetria: nunca deve impedir a ordem de sair */ }
}

// So contam as tentativas no estado ATUAL. Se a tarefa andou, o muro anterior deixou de
// existir e a contagem recomeca — senao uma tarefa longa acabaria escalada por ter passado
// por muitas maos legitimamente.
// OP-220: `ator_revisao` e `ator_devolucao` viraram CONJUNTOS -- eles lembram de
// TODAS as voltas, nao so da corrente. Comparar com === contra um array e sempre
// falso, e o filtro desapareceria em silencio. `ator_merito` virou conjunto em 2026-08-26
// pela mesma razao; `ator_montagem` continua singular de proposito, porque so ha um
// montador por volta e a transicao agora exige que ele seja quem assina.
function envolve(campo, ator) {
  if (!campo || !ator) return false;
  return Array.isArray(campo) ? campo.includes(ator) : campo === ator;
}

// OP-404: `registrarTentativa` so e chamada quando a ordem SAI (linha ~617). Uma tarefa
// recusada na SELECAO -- porque o ator e o executor, ou ja julgou o merito -- nunca grava
// nada, entao `bateram` fica vazio para sempre, o muro nunca dispara e a tarefa some em
// silencio. Medido nas cinco vivas em `em_conformidade` (T-050, T-053, T-059, T-085,
// T-086): zero linhas de tentativa, zero escalada, zero visibilidade para o diretor.
//
// A recusa vai para o MESMO arquivo com marca propria, porque as duas contagens medem
// coisas diferentes e nao podem se somar: `bateram` e "recebeu e nao andou"; `barrados` e
// "nem chegou a receber". O `porque` da escalada precisa dizer qual das duas aconteceu.
function registrarRecusa(dir, ator, estado) {
  try {
    fs.mkdirSync(dir, { recursive: true });
    const anteriores = atoresBarrados(dir, estado);
    if (anteriores.has(ator)) return;  // idempotente: um ator barrado N vezes conta 1
    fs.appendFileSync(arquivoTentativas(dir), `${JSON.stringify({ ator, estado, recusa: true })}\n`, "utf8");
  } catch { /* telemetria: nunca deve impedir a varredura */ }
}

// Z-021: as duas contagens abaixo filtravam por NOME de estado, e o comentario acima
// promete VISITA ("se a tarefa andou, o muro anterior deixou de existir e a contagem
// recomeca"). Uma tarefa que sai de um estado e VOLTA a ele carregava junto as tentativas
// da passagem anterior — a "tarefa longa escalada por ter passado por muitas maos
// legitimamente" que o proprio comentario diz querer evitar, reentrando por outra porta.
//
// Medido em T-117, 2026-08-27: `em_conformidade` foi visitado duas vezes (evento 000009,
// devolucao em 000010, revisita em 000015). A linha de `agente-3` da PRIMEIRA visita
// sobreviveu ao percurso `devolvida -> reivindicada -> executando -> resultado_entregue ->
// em_revisao -> em_conformidade` e somou com UMA linha nova para atingir
// ATORES_ANTES_DE_ESCALAR = 2. T-117 foi murada apos uma unica tentativa real na visita
// corrente. O efeito geral e pior que o caso: toda tarefa que passa por uma devolucao volta
// com o contador ja pela metade, e a segunda devolucao a mura de imediato.
//
// O conserto usa o que o arquivo ja tem, sem gravar campo novo: `tentativas.jsonl` e
// append-only e cada linha grava o `tarefa.status` do momento, entao uma linha de estado
// DIFERENTE prova que a tarefa andou, e tudo que veio antes dela e de outra visita. Contar
// so as linhas posteriores a ultima linha de estado diferente separa as visitas.
function tentativasDaVisitaCorrente(dir, estado) {
  try {
    const linhas = fs.readFileSync(arquivoTentativas(dir), "utf8").split(/\r?\n/).filter(Boolean);
    let visita = [];
    for (const l of linhas) {
      let t;
      try { t = JSON.parse(l); } catch { continue; /* linha truncada */ }
      if (t.estado === estado) visita.push(t);
      else visita = [];  // a tarefa andou: a visita anterior a este estado terminou aqui
    }
    return visita;
  } catch { return []; }
}

function atoresBarrados(dir, estado) {
  const atores = new Set();
  for (const t of tentativasDaVisitaCorrente(dir, estado)) if (t.recusa) atores.add(t.ator);
  return atores;
}

function atoresQueBateram(dir, estado) {
  const atores = new Set();
  for (const t of tentativasDaVisitaCorrente(dir, estado)) if (!t.recusa) atores.add(t.ator);
  return atores;
}

function arquivoDePapel(papel) {
  const alvo = path.join(PROJECT_ROOT, PAPEIS, `${papel}.md`);
  return fs.existsSync(alvo) ? path.join(PAPEIS, `${papel}.md`).split(path.sep).join("/") : null;
}

// NOMEACAO DE SUBATOR (DESPERTAR.md 5.6, item 1: "nunca reaproveite o nome de um subator
// que ja transicionou"). Ate 2026-08-27 essa regra vivia SO em prosa: a string
// `sub-<voce>-<letra>` aparecia uma unica vez no repositorio, dentro do `porque` que o pai
// le, e nenhuma linha de codigo conferia o nome escolhido. O pai tambem nao tinha como
// saber quais letras ja tinham queimado sem varrer o ledger inteiro — entao todo mundo
// chutava `-a`.
//
// MEDIDO no ledger em 2026-08-27, antes deste conserto: 3 dos 13 nomes ja existentes
// cobriam 8 rodadas em tarefas distintas — `sub-agente-2-a` em T-053, T-055, T-074 e T-107;
// `sub-agente-1-a` em T-085 e T-107; `sub-agente-3-c` em T-040 e T-116. Dois contextos sob
// um nome apagam no ledger a unica coisa que a separacao de atores mede.
//
// O conserto e tirar a contabilidade do modelo e devolve-la a quem ja tem o dado. A ordem
// passa a trazer `subator` com o nome pronto, e o `porque` nomeia esse nome em vez de um
// molde. Nao e validacao: e alocacao. Validar na transicao pegaria o erro so DEPOIS da
// rodada inteira do subator, jogando o trabalho fora.
const RX_ATOR_EVENTO = /^ator:\s*(\S+)\s*$/m;

// Sequencia bijetiva base-26: a..z, aa..az, ba.. — nunca reaproveita e nunca acaba. As
// letras ja queimadas do `agente-1` iam de `a` a `h`, entao o alfabeto simples ja estava
// perto do fim e um estouro silencioso voltaria a colidir.
function sufixoDeIndice(n) {
  let s = "";
  for (let i = n; i >= 0; i = Math.floor(i / 26) - 1) s = String.fromCharCode(97 + (i % 26)) + s;
  return s;
}

// Todo nome de subator que o ledger conhece, venha de transicao (eventos/) ou de tentativa
// e recusa (tentativas.jsonl). As duas contam: um subator que rodou e RECUSOU teve contexto
// proprio igual, e reusar o nome dele funde os dois contextos do mesmo jeito. Le o texto cru
// em vez de `readTask` porque so precisa da linha `ator:` e a varredura passa por todas as
// tarefas vivas e mortas.
function subatoresConhecidos(root) {
  const vistos = new Set();
  let dirs = [];
  try {
    dirs = fs.readdirSync(path.resolve(PROJECT_ROOT, root), { withFileTypes: true })
      .filter((d) => d.isDirectory()).map((d) => d.name);
  } catch { return vistos; }
  for (const dir of dirs) {
    const base = path.resolve(PROJECT_ROOT, root, dir);
    const eventos = path.join(base, "eventos");
    try {
      for (const nome of fs.readdirSync(eventos)) {
        if (!nome.endsWith(".md")) continue;
        const m = RX_ATOR_EVENTO.exec(fs.readFileSync(path.join(eventos, nome), "utf8"));
        if (m && m[1].startsWith("sub-")) vistos.add(m[1]);
      }
    } catch { /* tarefa sem eventos ainda: nada a colher */ }
    try {
      for (const l of fs.readFileSync(path.join(base, "tentativas.jsonl"), "utf8").split(/\r?\n/)) {
        if (!l) continue;
        try {
          const ator = JSON.parse(l).ator;
          if (typeof ator === "string" && ator.startsWith("sub-")) vistos.add(ator);
        } catch { /* linha corrompida nao pode calar a varredura inteira */ }
      }
    } catch { /* tarefa sem tentativas: idem */ }
  }
  return vistos;
}

// Devolve o proximo nome livre para o pai, ou `null` quando o pai NAO pode gerar subator.
// `null` nao e falha: e a profundidade 1 de 5.6 ("nao gera subator de subator"). Um ator que
// sempre pode cunhar um juiz novo tem tentativas infinitas de julgamento, e ai a separacao
// vira enfeite — entao um subator emparedado nao recebe nome nenhum, recebe 5.5.
function nomearSubator(root, pai) {
  if (!pai || pai.startsWith("sub-")) return null;
  const usados = subatoresConhecidos(root);
  for (let i = 0; ; i += 1) {
    const nome = `sub-${pai}-${sufixoDeIndice(i)}`;
    if (!usados.has(nome)) return nome;
  }
}

// Quantas horas paradas valem um degrau de prioridade. Sem isto, prioridade nao ordena a
// fila: ela apenas troca quem passa fome. Com a cota de migracao e prioridade fixa, um lote
// de linhagem em prioridade alta nunca mais seria atendido enquanto houvesse pesquisa viva —
// que e exatamente o defeito medido em 12/ago, com o sinal invertido.
//
// A tarefa envelhece ate 0, entao toda tarefa parada tempo suficiente chega na frente. E
// julgamento declarado, nao lei: mudar o numero e um ato visivel.
const ENVELHECIMENTO_HORAS = 24;

// Menor e antes. Legado sem o campo vale o padrao — nao 0, que o poria na frente de tudo por
// nao ter sido classificado, nem 9, que o esconderia pela mesma razao.
function prioridadeEfetiva(tarefa, agora) {
  const base = Number.isInteger(tarefa.prioridade) ? tarefa.prioridade : PRIORIDADE_PADRAO;
  const parada = Date.parse(tarefa.atualizado_em);
  if (!Number.isFinite(parada)) return base;
  const degraus = Math.floor(Math.max(0, agora - parada) / (ENVELHECIMENTO_HORAS * 3_600_000));
  return Math.max(0, base - degraus);
}

function ultimoBloqueio(tarefasRoot, tarefaId) {
  const eventos = readTask(tarefasRoot, tarefaId).events;
  return [...eventos].reverse().find((evento) => evento.type === "tarefa.transicao"
    && evento.payload?.estado_destino === "bloqueada") || null;
}

function congelamentoPesquisaAtivo(tarefasRoot) {
  const base = path.join(path.dirname(path.resolve(PROJECT_ROOT, tarefasRoot)), "oportunidades");
  if (!fs.existsSync(base)) return false;
  const arquivo = fs.readdirSync(base).find((nome) => /^OP-378-.*\.md$/.test(nome) && !nome.endsWith(".log.md"));
  if (!arquivo) return false;
  return /^estado: aberta$/m.test(fs.readFileSync(path.join(base, arquivo), "utf8"));
}

// OP-564 (medido em T-146, 2026-09-01): 14 das 21 tarefas em `bloqueada` esperavam uma
// oportunidade que JA estava `encerrada`, e o degrau das bloqueadas servia `bloqueadas[0]`
// — a primeira por ordem de diretorio, sempre a mesma — com um `porque` generico que nao
// dizia se a causa ainda existia. O bloqueio caiu quando a OP que o justificou fechou
// (`encerrada`) ou foi rejeitada (`recusada`); `aberta`, `aceita` e `em_tarefa` ainda
// prendem, mesmo que so a primeira seja barrada pelo portao BLOQUEIO_AINDA_ABERTO de
// `tarefas.js` (OP-418). A leitura do estado e a de `oportunidadeDoUltimoBloqueio`, que
// `tarefas.js` ja exporta; a raiz e resolvida contra PROJECT_ROOT, a MESMA convencao de
// `congelamentoPesquisaAtivo` logo acima, para que o degrau nao tenha duas ideias de onde
// fica `research/oportunidades`.
const ESTADOS_DE_BLOQUEIO_CAIDO = new Set(["encerrada", "recusada"]);
// Z-035 (achado maior de RC-T-146): `caiu` olhava so a ULTIMA oportunidade, e o portao
// BLOQUEIO_AINDA_ABERTO de tarefas.js olha TODAS as causas de bloqueio da tarefa. Uma tarefa
// bloqueada por OP-A (aberta), superada, e depois por OP-B (encerrada) era servida como "o
// bloqueio caiu, reabra" — e a transicao recusava por OP-A. O bloqueio so caiu quando a
// ultima fechou E nenhuma anterior segue aberta; as anteriores abertas vao na ordem, nomeadas.
function causaDoBloqueio(tarefasRoot, tarefaId, mapaPareceres = null) {
  const raiz = path.resolve(PROJECT_ROOT, tarefasRoot);
  const eventos = readTask(tarefasRoot, tarefaId).events;
  const causa = oportunidadeDoUltimoBloqueio(raiz, eventos);
  if (!causa) return { oportunidade: null, estado: null, caiu: false, ultima_fechou: false, anteriores_abertas: [] };
  const ultimaFechou = ESTADOS_DE_BLOQUEIO_CAIDO.has(String(causa.estado || ""));
  // Z-036: contar so 'aberta' (o que o portao barra) deixava passar causa anterior 'aceita' ou
  // 'em_tarefa' — o planejador ja aceitou, a tarefa do conserto esta a caminho, e a causa NAO
  // caiu; a ordem dizia "reabra" e reabrir reencontrava o obstaculo (4 das 21 bloqueadas reais
  // em 2026-09-01). Viva e toda causa anterior fora de ESTADOS_DE_BLOQUEIO_CAIDO, inclusive a
  // que nao foi localizada no disco (estado nulo): nao se declara caido o que nao se leu.
  const vistas = new Set();
  const anterioresVivas = [];
  for (const evento of eventos) {
    if (evento.type !== "tarefa.transicao" || evento.payload?.estado_destino !== "bloqueada") continue;
    const id = String(evento.payload.oportunidade || "");
    if (!/^OP-[0-9]{3,}$/.test(id) || id === causa.id || vistas.has(id)) continue;
    vistas.add(id);
    const estado = estadoDaOportunidade(raiz, id).estado || null;
    if (!ESTADOS_DE_BLOQUEIO_CAIDO.has(String(estado || ""))) anterioresVivas.push({ id, estado });
  }
  const anterioresAbertas = anterioresVivas.filter((c) => c.estado === "aberta").map((c) => c.id);
  // Z-041: a OP que causou o bloqueio e uma parede; parecer de merito `bloqueante` ainda
  // `aberta` e OUTRA, independente dela. Em 2026-09-01, as CINCO bloqueadas que passavam nas duas
  // primeiras condicoes (T-100, T-126, T-128, T-135, T-138) tinham parecer aberto — cinco de
  // cinco —, e o ato que falta nelas nao e do diretor: e um `revisor-critico` fechar o parecer
  // com `revisao-critica.js resolver`.
  //
  // Z-042 corrige o ARGUMENTO, que estava errado: a porta seguinte NAO nega. `NEXT.bloqueada`
  // inclui `contexto_pendente` e o portao `BLOQUEIO_AINDA_ABERTO` (`tarefas.js`) olha so
  // oportunidades. Quem nega e `PARECER_BLOQUEANTE_ABERTO`, quatro degraus depois, em
  // `em_conformidade`. O motivo da condicao nao e recusa imediata, e desperdicio: reabrir manda a
  // tarefa refazer montagem e execucao inteiras para reencontrar o mesmo parecer.
  //
  // Z-042 tambem tira daqui a varredura: `pareceresEm` le todo `research/` (~10 mil arquivos), e
  // isto roda uma vez POR TAREFA BLOQUEADA, ate 32 vezes por rodada — medido 1,45s contra 17-31s.
  // O mapa vem pronto de `selecionar`, uma varredura por rodada. Sem mapa (chamador antigo),
  // cai no caminho de leitura direta, para a funcao continuar correta sozinha.
  const pareceresBloqueantes = (mapaPareceres
    ? (mapaPareceres.get(tarefaId) || []).map((p) => p.arquivo)
    : pareceresEm(path.resolve(raiz, ".."), tarefaId)
      .filter((p) => p.estado === "aberta" && p.severidade === "bloqueante")
      .map((p) => p.arquivo));
  return {
    oportunidade: causa.id,
    estado: causa.estado || null,
    caiu: ultimaFechou && anterioresVivas.length === 0 && pareceresBloqueantes.length === 0,
    pareceres_bloqueantes: pareceresBloqueantes,
    ultima_fechou: ultimaFechou,
    anteriores_abertas: anterioresAbertas,
    anteriores_vivas: anterioresVivas,
  };
}

// Bloqueio caido primeiro; dentro de cada grupo, a parada ha mais tempo (menor
// `atualizado_em`, desempate por id). Sem o segundo criterio a fila voltaria a servir
// sempre a mesma pasta enquanto ninguem a movesse.
function compararBloqueadas(a, b) {
  if (a.causa.caiu !== b.causa.caiu) return a.causa.caiu ? -1 : 1;
  const ta = Date.parse(a.tarefa.atualizado_em), tb = Date.parse(b.tarefa.atualizado_em);
  const va = Number.isFinite(ta) ? ta : Number.POSITIVE_INFINITY, vb = Number.isFinite(tb) ? tb : Number.POSITIVE_INFINITY;
  if (va !== vb) return va - vb;
  return a.tarefa.id < b.tarefa.id ? -1 : a.tarefa.id > b.tarefa.id ? 1 : 0;
}

function porqueDaBloqueada(causa) {
  const op = causa.oportunidade;
  if (!op) return "tarefa bloqueada sem oportunidade no evento de bloqueio (registro anterior a porta 3): trate como bloqueio vigente — decompor ou reescopar; sair do bloqueio e 'contexto_pendente' (reescopada) ou 'cancelada' (decomposta, filhas a substituem)";
  if (causa.ultima_fechou && !causa.anteriores_vivas?.length && causa.pareceres_bloqueantes?.length) return `${op} esta ${causa.estado} e nenhuma outra oportunidade prende esta tarefa, mas ${causa.pareceres_bloqueantes.join(", ")} continua(m) 'aberta' e 'bloqueante': o muro que sobra e de MERITO, e o ato que falta nao e seu. Um 'revisor-critico' distinto do executor fecha o parecer com 'revisao-critica.js resolver --arquivo <parecer> --ator <ele> --motivo <o que mudou no mundo>' — ou 'retirar', se o achado nao procede. Reabrir agora manda a tarefa refazer montagem e execucao para reencontrar o mesmo parecer`;
  if (causa.ultima_fechou && causa.anteriores_vivas?.length && !causa.anteriores_abertas.length) return `${op} esta ${causa.estado}, mas ${causa.anteriores_vivas.map((c) => `${c.id} (${c.estado || "nao localizada"})`).join(", ")}, causa anterior de bloqueio desta tarefa, ainda nao caiu: o portao BLOQUEIO_AINDA_ABERTO nao barra (so barra 'aberta'), mas reabrir agora reencontra o mesmo obstaculo. Decompor ou reescopar, ou esperar a tarefa dessa oportunidade fechar`;
  if (causa.ultima_fechou && causa.anteriores_abertas.length) return `${op} esta ${causa.estado}, mas ${causa.anteriores_abertas.join(", ")} (causa anterior de bloqueio desta tarefa) segue aberta e o portao BLOQUEIO_AINDA_ABERTO barra a saida: decompor ou reescopar; sair para contexto_pendente exige --superar-bloqueio nomeando ${causa.anteriores_abertas.join(", ")}, com --ator e --reason, ou resolver a causa anterior primeiro`;
  if (causa.caiu) return `${op} esta ${causa.estado}: o bloqueio caiu. Reabrir com 'tarefas.js transition --status contexto_pendente --ator <voce> --reason <o que mudou>' (o portao BLOQUEIO_AINDA_ABERTO nao barra OP fechada), ou cancelar/decompor se a premissa mudou`;
  if (causa.estado === "aberta") return `${op} segue aberta: decompor ou reescopar; sair para contexto_pendente exige --superar-bloqueio true com --ator e --reason (portao BLOQUEIO_AINDA_ABERTO de OP-418)`;
  if (causa.estado === "aceita" || causa.estado === "em_tarefa") return `${op} segue ${causa.estado} (tem tarefa a caminho ou em curso): a causa ainda nao caiu. Decompor ou reescopar; o portao BLOQUEIO_AINDA_ABERTO so barra OP 'aberta', entao a saida para contexto_pendente nao exige --superar-bloqueio, mas reabrir agora reencontra o mesmo obstaculo`;
  return `${op} nao foi localizada em research/oportunidades (estado ${causa.estado === null ? "desconhecido" : `'${causa.estado}'`}): trate como bloqueio vigente — decompor ou reescopar; se a OP existir e estiver aberta, sair exige --superar-bloqueio true`;
}

// Z-056: o freio de Z-042 tira o parecer da faixa 7 depois de ATORES_ANTES_DE_ESCALAR atores sem
// transicao — e a faixa 7 e a UNICA que serve parecer bloqueante ao `revisor-critico`, o unico
// papel autorizado a fecha-lo. Medido em `RC-T-159` (2026-09-06): `agente-3` e `agente-1` na visita
// corrente de `bloqueada`, contador = 2, e nenhum critico voltaria a receber o parecer — enquanto
// ele continua `aberta` e continua bloqueando.
//
// A tarefa NAO fica orfa: a faixa 13 a serve ao `diretor`. O defeito e outro, e e circularidade —
// o menu do diretor (decompor, reescopar, `--superar-bloqueio`) nao contem fechar parecer, e
// `DESPERTAR.md` §4 diz-lhe explicitamente que fechar "nao e ato seu". O unico papel que pode
// fechar deixou de ser servido, e o papel que e servido foi mandado nao fechar.
//
// O conserto e ROTEAR em vez de silenciar (forma (a) do item, a menor): a faixa 13 passa a DIZER
// ao diretor que o parecer ficou sem critico elegivel, quem bateu, e que mover a tarefa para fora
// de `bloqueada` zera `tentativasDaVisitaCorrente` e devolve o parecer ao alcance de um critico.
// Nenhuma aresta nova e nenhum estado novo: dois campos na ordem e uma frase no `porque`.
//
// O freio e propriedade da TAREFA, nao do ator que acorda: `atoresQueBateram` conta a visita
// corrente inteira, entao a leitura aqui e a mesma que `pareceresQueTravam` faz na faixa 7. A
// recusa por execucao propria e por-ator e nao entra nisto — ela nao esfomeia ninguem.
function freioDoParecer(tarefasRoot, tarefaId, causa) {
  if (!causa.pareceres_bloqueantes?.length) return null;
  const atores = [...atoresQueBateram(path.resolve(PROJECT_ROOT, tarefasRoot, tarefaId), "bloqueada")];
  if (atores.length < ATORES_ANTES_DE_ESCALAR) return null;
  return { pareceres: causa.pareceres_bloqueantes, atores };
}

// A frase que a forma (a) de Z-056 acrescenta. Vazia quando o freio nao armou: ordem que avisa
// sempre nao avisa nada, e o diretor deixaria de ler o campo em duas rodadas.
function avisoDoFreio(tarefaId, freio) {
  if (!freio) return "";
  return ` ATENCAO, e isto nao esta no menu acima: ${freio.pareceres.join(", ")} ja foi(ram) servido(s) a ${freio.atores.join(", ")} sem fechar, e o freio de Z-042 tirou o parecer da faixa 7 — a UNICA que o serve ao 'revisor-critico', que e o unico papel autorizado a fecha-lo. Enquanto ${tarefaId} ficar parada em 'bloqueada', nenhum critico volta a receber o parecer e ele nao pode ser fechado por ninguem. Mover ${tarefaId} para fora de 'bloqueada' zera a contagem da visita corrente e devolve o parecer ao alcance de um critico na rodada seguinte; se voce reescopar ou decompor, saiba que a contagem do freio — e nao so o merito — e parte do que essa decisao destrava.`;
}

// Z-041: a selecao das bloqueadas virou funcao porque agora ela e servida em DUAS posicoes da
// escada — as de causa caida na faixa 7 (acima do estoque de montagem, senao nunca sao
// alcancadas) e as de causa viva no antigo degrau, agora 13. Os dois filtros (ator do bloqueio
// e OP-378) ficam aqui, uma vez so: duplica-los era o caminho garantido para as duas faixas
// divergirem no dia em que uma das regras mudasse.
//
// `candidatas` vem do inventario ja filtrado por `excluirTarefas` e por `--tarefa`, e nao de um
// `listTasks` novo: a versao anterior relia o disco aqui e ignorava as duas exclusoes, entao um
// subator vinculado a UMA tarefa podia receber outra bloqueada (o que OP-475 existe para
// impedir), e a candidata perdida de OP-112 voltava pela porta dos fundos.
function bloqueadasElegiveis(root, ator, candidatas, recusadas, mapaPareceres = null) {
  return candidatas.filter((t) => {
    if (t.status !== "bloqueada") return false;
    const bloqueio = ultimoBloqueio(root, t.id);
    if (bloqueio?.payload?.ator === ator) {
      recusadas.push({ id: t.id, motivo: `${ator} produziu o bloqueio vigente e nao pode decidir o proprio reescopo como diretor; aguarda ator distinto` });
      return false;
    }
    if (bloqueio?.payload?.oportunidade !== "OP-378") return true;
    recusadas.push({ id: t.id, motivo: "pesquisa nova congelada por OP-378; nao reconsiderar enquanto o passivo operacional estiver priorizado" });
    return false;
  }).map((tarefa) => {
    const causa = causaDoBloqueio(root, tarefa.id, mapaPareceres);
    return { tarefa, causa, freio: freioDoParecer(root, tarefa.id, causa) };
  }).sort(compararBloqueadas);
}

function servirBloqueada(root, ator, recusadas, { tarefa: b, causa, freio = null }) {
  const rotulo = causa.oportunidade
    ? `${causa.oportunidade} ${causa.caiu ? `ja ${causa.estado}` : `(${causa.estado || "estado desconhecido"})`}${causa.anteriores_vivas?.length ? ` com ${causa.anteriores_vivas.map((c) => `${c.id} ainda ${c.estado || "nao localizada"}`).join(", ")}` : ""}`
    : "sem oportunidade registrada";
  return {
    ordem: {
      tarefa: b.id,
      lab: b.lab || null,
      titulo: causa.caiu
        ? `reabrir, cancelar ou decompor ${b.id}, bloqueada por ${rotulo}`
        : `decompor ou reescopar ${b.id}, bloqueada por ${rotulo}`,
      papel: "diretor",
      arquivo_do_papel: arquivoDePapel("diretor"),
      pasta: `${root.split(path.sep).join("/")}/${b.id}`,
      estado_atual: "bloqueada",
      proximo_estado: null,
      oportunidade: causa.oportunidade,
      estado_da_oportunidade: causa.estado,
      bloqueio_caiu: causa.caiu,
      causas_anteriores_abertas: causa.anteriores_abertas || [],
      causas_anteriores_vivas: causa.anteriores_vivas || [],
      pareceres_bloqueantes: causa.pareceres_bloqueantes || [],
      pareceres_sem_critico_elegivel: freio ? freio.pareceres : [],
      atores_que_esgotaram_a_faixa_do_parecer: freio ? freio.atores : [],
      porque: porqueDaBloqueada(causa) + avisoDoFreio(b.id, freio),
      ator,
    },
    recusadas,
  };
}

// Z-045 (OP-566, ordem do dono em 2026-09-02): o degrau que faltava.
//
// Medido: 14 das 18 tarefas em `bloqueada` estao presas por parecer de merito `bloqueante` ainda
// `aberta`, e NENHUM degrau da escada servia um parecer aberto. Os dois degraus de critico que
// existem sao sobre entrega esperando julgamento; nenhum e sobre julgamento esperando fechamento.
// O ato existia na ferramenta (`revisao-critica.js resolver`/`retirar`) e nao existia para quem o
// executaria: o arquivo do papel nao o mencionava.
//
// RECORTE, e ele e o ponto: serve so parecer que TRAVA TAREFA VIVA em `bloqueada` — 14 hoje, nao
// os 103 abertos. Dos outros 89, 58 apontam para tarefa ja terminal e 24 sao varredura do legado
// de um dia so: nao travam nada, e servi-los faria deste degrau um mutirao que come a escada por
// semanas. Passivo sem bloqueio continua no relatorio da retrospectiva, que e onde ele mora.
//
// SEPARACAO (criterio (a) de OP-566): quem EXECUTOU a entrega julgada nao fecha o parecer contra o
// proprio trabalho. O AUTOR do parecer pode, e a norma autoriza isso explicitamente — retirar a
// propria critica nao e aprovar o proprio trabalho, e o contrario: remove a propria alavanca. Ver
// FLUXO.md, secao do degrau 7.
function pareceresQueTravam(root, ator, recusadas, candidatas, mapaPareceres, raizPareceres) {
  const bloqueadas = candidatas.filter((t) => t.status === "bloqueada");
  const saida = [];
  for (const tarefa of bloqueadas) {
    for (const parecer of mapaPareceres.get(tarefa.id) || []) {
      // A raiz e a MESMA com que `bloqueios()` montou o mapa (`parecer.arquivo` e relativo a ela),
      // e nao `PROJECT_ROOT`: com `--root` de teste os dois divergem, e juntar com o errado
      // procurava o parecer da fixture dentro do repositorio real. Ilegivel nao derruba a escada:
      // sem o autor a ordem sai igual, so sem dizer quem escreveu.
      let meta = {};
      try { meta = parseMarkdownFile(path.join(raizPareceres, parecer.arquivo)).metadata || {}; }
      catch (erro) { recusadas.push({ id: parecer.id, motivo: `parecer ilegivel (${erro.code || erro.message}); servido sem o nome do autor` }); }
      // O executor da entrega julgada nao limpa achado contra o proprio trabalho.
      // Montagem em curso conta como execucao: quem esta montando a tarefa e o executor dela,
      // mesmo antes de assinar `contexto_pronto` (a fixture de teste para em `montando_contexto`, e
      // e onde varias bloqueadas reais tambem param).
      const executores = [].concat(tarefa.ator_entrega || []).concat(tarefa.ator_montagem || []).concat(tarefa.ator_montagem_em_curso || []);
      if (executores.includes(ator)) {
        recusadas.push({ id: parecer.id, motivo: `${ator} executou ${tarefa.id} e nao fecha parecer contra a propria entrega; aguarda ator distinto` });
        continue;
      }
      const dirTarefa = path.resolve(PROJECT_ROOT, root, tarefa.id);
      const bateram = atoresQueBateram(dirTarefa, "bloqueada");
      if (bateram.size >= ATORES_ANTES_DE_ESCALAR) {
        recusadas.push({ id: parecer.id, motivo: `${[...bateram].join(", ")} receberam ${tarefa.id} sem que o parecer fechasse; sai do degrau para nao esfomear a fila` });
        continue;
      }
      saida.push({ tarefa, parecer, autor: meta.ator || null });
    }
  }
  // A parada ha mais tempo primeiro, como o resto da escada.
  return saida.sort((a, b) => String(a.tarefa.atualizado_em).localeCompare(String(b.tarefa.atualizado_em)));
}

function servirParecerQueTrava(root, ator, recusadas, { tarefa, parecer, autor }) {
  return {
    ordem: {
      tarefa: tarefa.id,
      lab: tarefa.lab || null,
      titulo: `fechar ${parecer.id}, que trava ${tarefa.id} em 'bloqueada'`,
      papel: "revisor-critico",
      arquivo_do_papel: arquivoDePapel("revisor-critico"),
      pasta: `${root.split(path.sep).join("/")}/${tarefa.id}`,
      estado_atual: "bloqueada",
      proximo_estado: null,
      parecer: parecer.arquivo,
      parecer_id: parecer.id,
      parecer_autor: autor,
      porque: `${parecer.id} esta 'aberta' e 'bloqueante' contra ${tarefa.id}, e enquanto estiver a tarefa nao sai de 'bloqueada' — o portao PARECER_BLOQUEANTE_ABERTO a barra em 'em_conformidade'. O ato e SEU e tem duas portas, nao tres: 'node research/ferramentas/revisao-critica.js resolver --arquivo ${parecer.arquivo} --ator ${ator} --motivo "<o que mudou no mundo>"' quando o achado caiu, ou '... retirar --arquivo ${parecer.arquivo} --ator ${ator} --motivo "<por que o achado nao procede>"' quando ele nao procede. Nao reabra a tarefa: fechado o parecer, a causa cai e a faixa seguinte a serve ao diretor na rodada seguinte.`,
      ator,
    },
    recusadas,
  };
}

function servirEscalada(root, ator, recusadas, m) {
  // Alocado UMA vez, aqui, e usado tanto no campo quanto na frase — se o `porque` e o campo
  // pudessem divergir, o pai teria de escolher entre os dois e voltariamos ao chute.
  const subator = m.esgotada ? nomearSubator(root, ator) : null;
  return {
    ordem: {
      tarefa: m.tarefa.id,
      lab: m.tarefa.lab || null,
      titulo: m.esgotada
        ? `gerar subator para ${m.tarefa.id}, sem ator elegivel em '${m.tarefa.status}'`
        : `decompor, reescopar ou bloquear ${m.tarefa.id}, emparedada em '${m.tarefa.status}'`,
      papel: "diretor",
      arquivo_do_papel: arquivoDePapel("diretor"),
      pasta: `${root.split(path.sep).join("/")}/${m.tarefa.id}`,
      estado_atual: m.tarefa.status,
      proximo_estado: null,
      tipo_ordem: "escalada_esgotamento",
      // OP-462/OP-463, 2026-08-26: esta string mandava "reescopar, decompor em filhas, ou
      // 'bloqueada'", e as tres foram medidas erradas para a faixa de ESGOTAMENTO. Reescopar
      // fabrica trabalho (o merito ja foi julgado) e barra MAIS atores, agravando a causa;
      // `cancelada` descarta entrega completa; e `NEXT.bloqueada` = {contexto_pendente,
      // cancelada} nao contem `concluida`, entao bloquear GASTA a unica saida barata que
      // ainda existia. Um quadro esgotado nao tem defeito de tarefa: falta ator. Por isso a
      // ordem agora manda gerar um subator (DESPERTAR.md 5.6) e so cai nas outras saidas se
      // o proprio subator recusar. As tres saidas antigas seguem descritas para a faixa de
      // MURO, que e outra coisa e continua sendo problema de escopo.
      porque: m.esgotada
        ? (subator
          ? `${m.bateram.join(", ")} estao barrados por separacao em '${m.tarefa.status}' e nao sobrou ator elegivel: falta ATOR, nao falta trabalho. Gere um subator (DESPERTAR.md 5.6) e desperte-o com --ator ${subator} --tarefa ${m.tarefa.id} --reservar — este nome e esta tarefa, exatamente, sem escolher substituto: o nome e o proximo livre no ledger, e reusar nome ja gasto funde dois contextos sob uma identidade. Entregue a ele so a identidade, a pasta e o papel — nunca o veredito nem a prova escolhida — e deixe que ele meca e decida. Se ele recusar, a recusa vale e a rodada termina; nao gere outro para conseguir outra resposta`
          : `${m.bateram.join(", ")} estao barrados por separacao em '${m.tarefa.status}' e nao sobrou ator elegivel, MAS voce e um subator e a profundidade e 1 (DESPERTAR.md 5.6): voce nao cunha juiz novo. Faca o que 5.5 manda — registre a oportunidade e bloqueie a tarefa`)
        : `${m.bateram.join(", ")} receberam esta ordem em '${m.tarefa.status}' e o estado nao mudou: um terceiro executor produziria a terceira confirmacao do mesmo bloqueio. Saidas: reescopar, decompor em filhas, ou 'bloqueada' com --oportunidade`,
      // O nome ja alocado, fora da prosa, para quem le a ordem como dado e nao como texto.
      // Ausente (null) quando o pai nao pode gerar subator — ver `nomearSubator`.
      subator,
      ator,
      // Z-017, 2026-08-27: esta linha faltava, e a faixa de escalada saia com `oportunidades`
      // E `oportunidades_omitidas` ausentes — corte de 100%, em silencio. DESPERTAR.md proibe
      // as duas coisas: a secao 2 manda ler os achados que alcancam a ordem, e a secao do teto
      // diz que o corte "nunca e silencioso, pela mesma razao que um bundle truncado e
      // proibido: produz trabalho que parece completo e nao e".
      //
      // Doia mais aqui que no caminho normal. O `papel` desta faixa e literal "diretor" (acima),
      // e `papel_alvo: diretor` e justamente o canal de achado sobre o PROCESSO — o tipo que uma
      // escalada recebe. Medido no dia do conserto: 41 abertas para `diretor`, entre elas a
      // `OP-475`, que descreve o defeito de roteamento desta mesma faixa e nao alcancava o
      // agente que a recebia.
      ...oportunidadesDaOrdemComTeto("diretor", path.resolve(PROJECT_ROOT, root, m.tarefa.id)),
    },
    recusadas,
  };
}

// Selecao. Devolve a primeira tarefa atendivel na ordem de prioridade, mais o motivo pelo
// qual as que ficaram para tras ficaram — silencio aqui viraria "nao ha trabalho" quando na
// verdade ha trabalho bloqueado, que sao coisas opostas.
function selecionar(root, ator, options = {}) {
  const tarefaAlvo = options.tarefa ? String(options.tarefa).trim() : null;
  // Uso interno de `despertar`: quando uma agenda perde a corrida entre selecionar e
  // reservar, a candidata perdida nao pode voltar imediatamente sob o estado novo. Sem
  // esta exclusao a "segunda selecao" serviria a mesma pasta outra vez (agora no degrau de
  // julgamento seguinte) e continuaria escondendo o restante da fila. (OP-112)
  const excluidas = new Set([].concat(options.excluirTarefas || []).map(String));
  const inventario = listTasks(root);
  const todas = (tarefaAlvo ? inventario.filter((t) => t.id === tarefaAlvo) : inventario)
    .filter((t) => !excluidas.has(t.id));
  const recusadas = [];

  // OP-475/OP-497/OP-498: o subator nasce por causa de UMA tarefa nomeada. Sem este filtro,
  // ele entrava na fila geral, trabalhava em outra tarefa e deixava intacta a que motivou a
  // cunhagem. Alvo inexistente falha como diagnostico, sem cair silenciosamente na fila geral.
  if (tarefaAlvo && !todas.length) {
    return { ordem: null, recusadas: [{ id: tarefaAlvo, motivo: "tarefa vinculada ao subator nao existe nesta raiz" }] };
  }

  // ZELADORIA, e ela vem ANTES de tudo — inclusive de entrega esperando revisao. A posicao
  // contraria a regra que ordena o resto da escada ("fechar o que ja foi pago vem antes"), e a
  // excecao e deliberada.
  //
  // A fila de zeladoria tem uma propriedade que nenhuma outra tem: **termina toda rodada em
  // zero**. Isso nao e meta, e definicao — o `zelador` leva todos os itens e fecha cada um por
  // `resolver` ou `promover`. Uma faixa mais baixa tornaria a propriedade indefensavel: com 27
  // tarefas vivas medidas em 2026-08-26, a faixa nunca seria alcancada, a fila acumularia, e a
  // regra viraria enfeite.
  //
  // O custo e limitado e pago uma vez: UMA rodada por lote de chegada, nao uma por item. O
  // custo de nao fazer e ilimitado — foi assim que a fila de oportunidades chegou a 240
  // abertas com 238 sem decisao, que e o defeito que criou este papel.
  // A raiz da fila vem de `root`, nao do diretorio real. Sem isto todo teste que se isola com
  // `--root` continuava lendo a fila viva do repositorio, e UM item aberto derrubava 22 dos 107
  // testes de operacao — o instrumento com que se mede qualquer outra regressao.
  //
  // O `try/catch` segue `registrarTentativa`: telemetria e fila nunca devem impedir a ordem de
  // sair. Medido antes da guarda: um diretorio chamado `Z-999-....md` dentro da pasta fazia
  // `[DESPERTAR] EISDIR` e nenhum ator recebia ordem nenhuma.
  let zeladoriaAbertas = [];
  try {
    const raizZeladoria = path.resolve(PROJECT_ROOT, root, "..", "zeladoria");
    zeladoriaAbertas = listarZeladoria({ raiz: raizZeladoria }).filter((z) => z.estado === "aberta");
  } catch (error) {
    console.error(`[DESPERTAR] fila de zeladoria ilegivel, seguindo sem ela: ${error.message}`);
  }
  if (!tarefaAlvo && !options.ignorarZeladoria && zeladoriaAbertas.length) {
    return {
      ordem: {
        tarefa: null,
        titulo: `drenar a fila de zeladoria: ${zeladoriaAbertas.length} item(ns) aberto(s)`,
        papel: "zelador",
        arquivo_do_papel: arquivoDePapel("zelador"),
        pasta: "research/zeladoria",
        estado_atual: null,
        proximo_estado: null,
        porque: "a fila de zeladoria termina toda rodada em zero; leve TODOS os itens, nao escolha quantos. Cada um sai por 'zeladoria.js resolver' ou 'zeladoria.js promover' — nao ha terceira porta",
        itens: zeladoriaAbertas.map((z) => ({ id: z.id, alvo: z.alvo, arquivo: z.arquivo })),
        ator,
      },
      recusadas,
    };
  }

  const pesquisaCongelada = congelamentoPesquisaAtivo(root);
  const agora = options.agora ? Date.parse(options.agora) : Date.now();
  // Z-041, faixa 7 — POSICAO E A REGRA INTEIRA. Tarefa `bloqueada` cuja causa ja caiu e
  // trabalho pago e parado: reabri-la custa UMA transicao, e `tarefas.js` ja nao a barra
  // (BLOQUEIO_AINDA_ABERTO so barra OP `aberta`). Ela entra DEPOIS dos quatro degraus de
  // julgamento e das duas retomadas de lease — que fecham trabalho a um passo do fim, com
  // mediana de 1,5h — e ANTES do estoque de montagem, que e onde a tarefa reaberta vai cair.
  //
  // Abaixo daqui a faixa nao existe na pratica: era o degrau 12, e com 21 tarefas nos estados
  // 1-10 ele nao foi alcancado NENHUMA vez desde 2026-08-31; das 75 saidas de `bloqueada` na
  // historia, 66 vieram de sessoes que escolhem a tarefa direto, fora da escada. Acima daqui
  // ela passaria na frente de entrega esperando julgamento, e a regra da escada e fechar o que
  // esta a um passo do fim primeiro.
  //
  // Ordem do dono em 2026-09-01 (`Z-041`). O degrau das bloqueadas com causa VIVA continua
  // onde estava, agora numerado 13: la o ato e decidir, aqui e so reabrir.
  // Z-042: UMA varredura de pareceres por rodada, preguicosa — so paga quando ha bloqueada na
  // fila. Antes era uma por tarefa bloqueada, dentro de `causaDoBloqueio`, ate 32 por rodada.
  let mapaPareceres = null;
  const pareceresDaRodada = () => {
    if (!mapaPareceres) mapaPareceres = pareceresBloqueantesPorAlvo(path.resolve(PROJECT_ROOT, root, "..", ".."));
    return mapaPareceres;
  };
  let faixaCaidaAvaliada = false;
  for (const faixa of PRIORIDADE) {
    // `!tarefaAlvo`: o modo vinculado nao procura bloqueio (OP-475). A faixa 7 mora DENTRO do
    // laco, entao a guarda que protege o rodape nao a alcanca, e sem esta linha um subator
    // cunhado para um degrau especifico recebia ordem de diretor (Z-042).
    if (!tarefaAlvo && !faixaCaidaAvaliada && faixa.estado === "contexto_pronto") {
      faixaCaidaAvaliada = true;
      // Z-045, degrau 7 — ANTES da faixa de bloqueio caido, e a adjacencia e deliberada: fechar o
      // parecer faz a causa cair, e a faixa seguinte reabre a tarefa. Os dois formam a cadeia.
      // Depois dos quatro degraus de julgamento e das duas retomadas de lease, porque julgamento
      // NOVO tem precedencia sobre fechamento de julgamento velho (criterio (b) de OP-566).
      const travando = pareceresQueTravam(root, ator, recusadas, todas, pareceresDaRodada(), path.resolve(PROJECT_ROOT, root, "..", ".."));
      if (travando.length) return servirParecerQueTrava(root, ator, recusadas, travando[0]);
      // Z-042, FOME: a ordem de bloqueio nao pega lease, nao muda estado e nao grava recusa —
      // nada expira e nada escala. Enquanto a faixa era o degrau 12 isso custava zero, porque
      // nada ficava atras dela; em 7 ela tem a fila de montagem inteira atras, e 8 rodadas
      // medidas com 8 atores distintos serviram todas a MESMA pasta. O freio reusa a telemetria
      // que `registrarTentativa` ja grava: servida a ATORES_ANTES_DE_ESCALAR atores distintos
      // sem que a tarefa ande, ela sai da faixa barata e a rodada segue para a montagem. Ela nao
      // some — continua servivel no degrau 13, onde o ato e decidir.
      const caidas = bloqueadasElegiveis(root, ator, todas, recusadas, pareceresDaRodada()).filter((b) => b.causa.caiu);
      const servivel = caidas.find(({ tarefa }) => {
        const bateram = atoresQueBateram(path.resolve(PROJECT_ROOT, root, tarefa.id), "bloqueada");
        if (bateram.size < ATORES_ANTES_DE_ESCALAR) return true;
        recusadas.push({ id: tarefa.id, motivo: `${[...bateram].join(", ")} receberam a faixa de bloqueio caido e a tarefa nao andou; sai da faixa para nao esfomear a fila e continua servivel no degrau de bloqueio` });
        return false;
      });
      if (servivel) return servirBloqueada(root, ator, recusadas, servivel);
    }
    const candidatas = todas
      .filter((t) => t.status === faixa.estado)
      .sort((a, b) => prioridadeEfetiva(a, agora) - prioridadeEfetiva(b, agora)
        || String(a.atualizado_em).localeCompare(String(b.atualizado_em)));
    for (const tarefa of candidatas) {
      const dirTarefa = path.resolve(PROJECT_ROOT, root, tarefa.id);
      // OP-434: o congelamento vale tambem para o estoque que ja existia. Ausencia de
      // `classe` e o formato legado de pesquisa, igual ao default de `createTask` e ao
      // portao de admissao em `propor.js`. Plataforma e migracao continuam serviveis.
      if (pesquisaCongelada && String(tarefa.classe || "pesquisa") === "pesquisa") {
        recusadas.push({ id: tarefa.id, motivo: "tarefa de pesquisa congelada por OP-378; despacho preservado para plataforma, migracao e consertos operacionais" });
        continue;
      }
      // OP-404: esgotamento e diferente de muro. O muro e reativo -- custa
      // ATORES_ANTES_DE_ESCALAR ciclos servidos em vao. O esgotamento e provavel na hora:
      // quando N atores distintos ja foram BARRADOS por separacao neste mesmo estado, a
      // tarefa nao esta lenta, esta sem quem a mova, e esperar mais rodadas espera por algo
      // que nao vai chegar (os barrados nem chegam a gastar ciclo, entao `bateram` nao cresce).
      // A saida existe e ja e legal: `em_conformidade -> bloqueada` esta em NEXT, e
      // `bloqueada` fica fora de EXIGEM_ATOR, entao a separacao nao a barra. O que faltava
      // era alguem SABER que ela precisa ser usada.
      // O esgotamento so vale contra QUEM ESTA PEDINDO. Enquanto este teste ficou no topo do
      // laco, dois julgadores apenas ACORDANDO e sendo barrados tiravam a tarefa da fila de
      // todo mundo — inclusive do executor elegivel, que recebia "sem ator elegivel" sendo
      // ele proprio o ator elegivel. Antes da aposentadoria do montador isso era inalcancavel
      // nas faixas de montagem, que nao gravavam recusa; agora esta armado exatamente sobre o
      // passivo. O ator corrente tem de estar entre os barrados para a tarefa ser declarada
      // esgotada, e por isso a decisao desce para depois dos filtros de elegibilidade.
      const barrados = atoresBarrados(dirTarefa, tarefa.status);
      // Z-019: ha uma faixa cujo conjunto elegivel e um SINGLETON, e o teste de esgotamento
      // nao sabia disso. Em `contexto_pronto` so o montador pode reivindicar — decidido por
      // codigo nos dois lados (o filtro logo abaixo, e a recusa
      // `contexto_pronto -> reivindicada` de `tarefas.js`). Como nenhum dos barrados jamais
      // poderia ter sido elegivel, `esgotada` virava verdadeiro sem que o unico ator
      // elegivel tivesse sido sequer consultado, e a ordem servida prescrevia o unico
      // remedio que NAO pode funcionar: um subator recem-cunhado nunca e o montador.
      //
      // Medido em T-119, 2026-08-27: duas recusas em `contexto_pronto` (`sub-agente-1-j`,
      // `agente-2`) serviram a `agente-2` a ordem "gerar subator para T-119, sem ator
      // elegivel em 'contexto_pronto'". O subator `sub-agente-2-d` foi cunhado, rodou, e a
      // transicao devolveu `[SEPARACAO_VIOLADA] agente-1 montou e assinou este bundle`.
      // `agente-1` nunca tinha sido consultado nesta tarefa — nao esta barrado e nao aparece
      // em `tentativas.jsonl`. Custo por ocorrencia: duas rodadas gastas, um nome de subator
      // queimado no ledger, e a tarefa parada no mesmo estado.
      //
      // Uma faixa singleton so esgota quando esse unico ator esta barrado.
      const unicoElegivel = faixa.estado === "contexto_pronto" ? tarefa.ator_montagem : null;
      const esgotada = !tarefaAlvo && barrados.size >= ATORES_ANTES_DE_ESCALAR && barrados.has(ator)
        && (!unicoElegivel || barrados.has(unicoElegivel));
      if (esgotada) {
        recusadas.push({ id: tarefa.id, motivo: `${[...barrados].join(", ")} foram barrados por separacao em '${tarefa.status}': sem ator elegivel (esgotamento)` });
        // OP-453: esgotamento ja prova que este ator nao pode executar a aresta. Deixar a
        // ordem para depois da fila servivel matava a escalada enquanto houvesse trabalho
        // novo. O muro comum continua acumulado e servido somente no fim da selecao.
        return servirEscalada(root, ator, recusadas, { tarefa, bateram: [...barrados], esgotada: true });
      }
      if (tarefa.lease && !options.ignorarLease) {
        recusadas.push({ id: tarefa.id, motivo: `lease viva ate ${tarefa.lease.expira_em} (owner ${tarefa.lease.owner})` });
        continue;
      }
      // OP-358: veredito nao muda estado ao reservar, mas ainda e trabalho em curso. Uma
      // lease separada marca posse sem afirmar aprovacao. O mesmo ator pode retomar a ordem;
      // outro segue a fila. A aquisicao atomica acontece em `despertar`, depois da selecao.
      const leaseVeredito = leaseVereditoAtiva(root, tarefa, agora);
      if (leaseVeredito && leaseVeredito.owner !== ator && !options.ignorarLease) {
        recusadas.push({ id: tarefa.id, motivo: `veredito em curso por ${leaseVeredito.owner} ate ${leaseVeredito.expiresAt}; reservar nao julga, apenas impede trabalho duplicado` });
        continue;
      }
      // OP-222: `montando_contexto` nao usa claim lease, mas a entrada na faixa ja grava o
      // ator. Um segundo ator nao pode receber a mesma pasta em montagem; o ator original
      // continua elegivel para retomar depois de uma interrupcao.
      const retomadaMontagemExpirada = faixa.estado === "montando_contexto"
        && Boolean(tarefa.ator_montagem_em_curso) && !montagemViva(tarefa, agora);
      if (faixa.estado === "montando_contexto" && !retomadaMontagemExpirada && montagemViva(tarefa, agora) && tarefa.ator_montagem_em_curso !== ator) {
        recusadas.push({ id: tarefa.id, motivo: `montagem em curso por ${tarefa.ator_montagem_em_curso} desde ${tarefa.inicio_montagem_em_curso || "data desconhecida"}; ${ator} nao pode montar concorrentemente a mesma tarefa. A posse expira em ${MONTAGEM_TTL_MS / 3600000}h e a pasta volta a ser oferecida` });
        // `registrarRecusa` faltava aqui, e era a UNICA das cinco recusas vizinhas sem ele.
        // A consequencia media: `montando_contexto` nao usa claim lease, entao nao ha
        // expiracao que devolva a tarefa; sem recusa gravada, `atoresBarrados` fica em zero e
        // o esgotamento nunca dispara; e a tarefa nao e servida a ninguem, para sempre. T-078
        // ficou orfa assim em 2026-08-25, que e a livelock de `montando_contexto` que T-001
        // produziu e `bloqueada` existe para impedir, reentrando por outra porta.
        registrarRecusa(dirTarefa, ator, tarefa.status);
        continue;
      }
      // A separacao e verificada AQUI, na selecao, e nao so na transicao. Entregar a tarefa
      // ao proprio executor e depois recusar a transicao desperdicaria o ciclo inteiro.
      if (JULGAMENTO.has(faixa.estado) && envolve(tarefa.ator_entrega, ator)) {
        recusadas.push({ id: tarefa.id, motivo: `${ator} entregou esta tarefa e nao pode julga-la; aguarda ator distinto` });
        registrarRecusa(dirTarefa, ator, tarefa.status);
        continue;
      }
      // A montagem entrou nesta lista quando deixou de ser papel: quem esta barrado de
      // executar tambem esta barrado de escolher as fontes com que a execucao sera feita.
      // A colisao com `ator_montagem` saiu junto — montar e executar sao agora o mesmo ator
      // por desenho, e barrar isso deixaria toda tarefa sem quem a movesse.
      if (FAIXAS_DE_EXECUCAO.has(faixa.estado)) {
        const colisoes = [
          ["ator_revisao", tarefa.ator_revisao],
          ["ator_merito", tarefa.ator_merito],
          ["ator_bloqueio_merito", tarefa.ator_bloqueio_merito],
          ["ator_devolucao", tarefa.ator_devolucao],
        ].filter(([, valor]) => envolve(valor, ator)).map(([campo]) => campo);
        if (colisoes.length) {
          recusadas.push({ id: tarefa.id, motivo: `${ator} julgou esta tarefa e nao pode executar o proprio veredito; colisao em ${colisoes.join(", ")}; aguarda executor ou outro ator` });
          registrarRecusa(dirTarefa, ator, tarefa.status);
          continue;
        }
      }
      // OP-460: depois das exclusoes de julgamento, a continuidade da etapa 0. Esta ordem
      // preserva o diagnostico mais especifico (`ator_revisao`) quando as duas guardas
      // valem, sem permitir que outro executor herde um contexto escolhido pelo montador.
      if (faixa.estado === "contexto_pronto" && tarefa.ator_montagem && tarefa.ator_montagem !== ator) {
        recusadas.push({ id: tarefa.id, motivo: `bundle montado e assinado por ${tarefa.ator_montagem}; a etapa 0 pertence ao mesmo ator que executa, e ${ator} nao pode reivindicar contexto escolhido por outro` });
        registrarRecusa(dirTarefa, ator, tarefa.status);
        continue;
      }
      // O integrador tambem nao pode ser o critico: entregar-lhe a tarefa e recusar a
      // transicao depois gastaria o ciclo inteiro por nada.
      // Os DOIS degraus de merito contam, nao so o primeiro: quem entra em `em_revisao` abre o
      // parecer, quem fecha `em_revisao -> em_conformidade` afirma que o merito esta julgado, e
      // nem sempre sao o mesmo ator. Medido em T-069 (OP-219): agente-3 abriu, agente-1 fechou,
      // e o despertar seguinte ofereceu `revisor-integrador` a agente-1 — um ator nos dois eixos.
      if (faixa.estado === "em_conformidade" && (envolve(tarefa.ator_revisao, ator) || envolve(tarefa.ator_merito, ator))) {
        recusadas.push({ id: tarefa.id, motivo: `${ator} julgou o merito desta tarefa (abriu ou fechou o degrau em_revisao) e nao pode atestar a conformidade; aguarda terceiro ator` });
        registrarRecusa(dirTarefa, ator, tarefa.status);
        continue;
      }
      // Mesma economia dos filtros acima: quem devolveu (integrador) e quem deu o parecer
      // (critico) nao consertam o que julgaram, e recusar aqui evita gastar a rodada para
      // estourar na transicao. O EXECUTOR ORIGINAL nao e recusado — retomar o proprio conserto
      // e exatamente o que esta faixa existe para permitir.
      // E a volta SEGUINTE a devolucao: consertada e reentregue, a tarefa reabre a cadeia de
      // julgamento, e quem devolveu como integrador nao pode receber a ordem de critico.
      // `DESPERTAR.md` secao 1 ja dizia isso; o filtro nao existia, e o efeito foi medido em
      // T-040, T-050 e T-062 — tres atores, tres tarefas, todos servidos como `revisor-critico`
      // da entrega que eles mesmos tinham devolvido, todos parando a mao e bloqueando (OP-111
      // peca 1, OP-169). As duas faixas sao as do papel `revisor-critico`; `em_conformidade`
      // fica de fora de proposito, porque ali o papel servido e o de INTEGRADOR e continuar
      // integrando a mesma tarefa e o certo.
      if ((faixa.estado === "resultado_entregue" || faixa.estado === "em_revisao") && envolve(tarefa.ator_devolucao, ator)) {
        recusadas.push({ id: tarefa.id, motivo: `${ator} devolveu esta tarefa por defeito formal e nao pode dar o parecer de merito da volta seguinte; aguarda ator distinto` });
        registrarRecusa(dirTarefa, ator, tarefa.status);
        continue;
      }
      // OP-514: duas ordens servidas sem transicao sao HISTORICO, nao prova de bloqueio.
      // Neste ponto o ator corrente ja atravessou lease, posse e todas as guardas de
      // separacao do seletor. Esconder a ordem normal por causa de tentativas anteriores
      // fazia uma tarefa legal sair apenas como escalada de diretor. O esgotamento acima e
      // a rota que prova falta de ator; este contador continua visivel na ordem para
      // diagnostico, mas nao vence uma aresta atualmente servivel.
      const bateram = atoresQueBateram(dirTarefa, tarefa.status);
      const tentativasSemProgresso = bateram.size >= ATORES_ANTES_DE_ESCALAR ? [...bateram] : [];

      const papel = faixa.papel(tarefa);
      // Parecer JA ESCRITO muda o que a ordem pede. Medido em 2026-08-15 (OP-083): `T-040`
      // estava em `resultado_entregue` com `RC-T-040` ja emitido, e o despertar servia
      // "entrega aguardando parecer de merito" a tres atores seguidos — a fila oferecia
      // trabalho feito, e as tres agendas paravam na mesma entrega sem que nenhuma soubesse
      // que o parecer existia. O ato que falta nao e revisar: e FECHAR a revisao.
      const raizPareceres = path.resolve(PROJECT_ROOT, root, "..");
      const jaEscritos = papel === "revisor-critico"
        ? pareceresEm(raizPareceres, tarefa.id).filter((p) => p.estado === "aberta")
        : [];
      // OP-244: existencia nao e vigencia. Medido em T-046 (2026-08-20) e reproduzido em
      // T-050/T-052/T-059 (OP-384, 2026-08-25): o parecer pode ser ANTERIOR ao reescopo que
      // trocou o objeto da tarefa, e "nao refaca a revisao" manda o ator afirmar merito
      // julgado sobre uma entrega que o parecer nunca viu. Comparamos com a entrada mais
      // recente em `resultado_entregue` (o evento que marca a entrega que pede parecer). Sem
      // data no parecer ou sem evento de entrada, tratamos como vigente — nao inventamos
      // staleness que a evidencia nao sustenta.
      let entradaResultadoEntregue = null;
      if (papel === "revisor-critico") {
        for (const evento of readEvents(dirTarefa)) {
          if (evento.type === "tarefa.transicao" && evento.payload?.estado_destino === "resultado_entregue") {
            const instante = Date.parse(evento.at);
            if (Number.isFinite(instante) && (entradaResultadoEntregue === null || instante > entradaResultadoEntregue)) entradaResultadoEntregue = instante;
          }
        }
      }
      // Z-026 (2026-09-01) media meia-noite UTC contra o instante completo do evento e por isso
      // marcava ANTERIOR todo parecer escrito no MESMO DIA LOCAL da entrega — medido no acervo,
      // 73 de 76 pareceres abertos com evento de entrega. OP-559 (2026-09-01) mediu que a folga
      // de Z-026 tambem erra no sentido oposto: um parecer fechado entre 21h e 24h -03:00 sobre
      // uma entrega da mesma noite ja cai em UTC do dia seguinte, e a comparacao de calendario
      // marcava ANTERIOR o que na verdade era POSTERIOR (5 casos medidos, entre eles T-131 com
      // dois pareceres na mesma data civil, um antes e um depois da entrega). `criar`/`encerrar`
      // de `revisao-critica.js` agora gravam carimbo completo com offset (`agoraLocal`), e um
      // parecer assim cai direto no ramo de instante-contra-instante abaixo. Para o acervo
      // anterior a este conserto — data sem hora — o commit real do arquivo (`git log`) e a
      // fonte que distingue os dois lados sem depender de granularidade de dia; so cai na janela
      // conservadora do dia inteiro quando o arquivo nao esta versionado (fixtures de teste).
      const vigenciaDoParecer = (p) => {
        if (entradaResultadoEntregue === null) return true;
        const bruto = String(p.atualizado_em || p.criado_em || "").trim();
        const data = Date.parse(bruto);
        if (!Number.isFinite(data)) return true;
        const semHora = /^\d{4}-\d{2}-\d{2}$/.test(bruto);
        if (!semHora) return data >= entradaResultadoEntregue;
        const real = instanteRealDoParecer(path.dirname(raizPareceres), p.arquivo);
        return (real ?? data + 24 * 60 * 60 * 1000 - 1) >= entradaResultadoEntregue;
      };
      const pareceresVigentes = jaEscritos.filter(vigenciaDoParecer);
      const pareceresDesatualizados = jaEscritos.filter((p) => !vigenciaDoParecer(p));
      return {
        ordem: {
          tarefa: tarefa.id,
          titulo: tarefa.titulo,
          papel,
          arquivo_do_papel: arquivoDePapel(papel),
          pasta: `${root.split(path.sep).join("/")}/${tarefa.id}`,
          estado_atual: tarefa.status,
          proximo_estado: retomadaMontagemExpirada ? "montando_contexto" : faixa.proximo,
          ...(retomadaMontagemExpirada ? { retomada_montagem_em: new Date(agora).toISOString() } : {}),
          ...(leaseVeredito ? { lease_veredito_token: leaseVeredito.token } : {}),
          ...(jaEscritos.length ? { parecer_ja_escrito: jaEscritos.map((p) => ({ arquivo: p.arquivo, severidade: p.severidade, ...(p.ator ? { ator: p.ator } : {}), ...(pareceresDesatualizados.includes(p) ? { anterior_a_esta_entrega: true } : {}) })) } : {}),
          ...(tentativasSemProgresso.length ? { tentativas_sem_progresso: tentativasSemProgresso } : {}),
          porque: pareceresVigentes.length
            ? `parecer de merito JA ESCRITO (${pareceresVigentes.map((p) => `${p.arquivo} [${p.severidade}]${p.ator ? `, escrito por ${p.ator}` : ""}`).join(", ")}): nao refaca a revisao. O que falta e transicionar — 'em_conformidade' se a severidade permitir, ou 'bloqueada' com --oportunidade se for bloqueante (DESPERTAR.md secao 5)`
            : pareceresDesatualizados.length
              ? `parecer existente e ANTERIOR a esta entrega (${pareceresDesatualizados.map((p) => p.arquivo).join(", ")}): revise — a entrega em 'resultado_entregue' e posterior ao parecer, entao o merito dela ainda nao foi julgado`
              : tarefa.status === "reivindicada" && [].concat(tarefa.ator_devolucao ?? []).length > 0
                ? "conserto formal ja reivindicado e abandonado depois de uma devolucao: leia o evento de devolucao, readquira a lease e retome a outbox existente; nao refaca a tarefa do zero"
                : faixa.porque,
          ator,
          ...oportunidadesDaOrdemComTeto(papel, path.resolve(PROJECT_ROOT, root, tarefa.id)),
        },
        recusadas,
      };
    }
  }
  // O modo vinculado nao procura substituto, lab, bloqueio ou oportunidade. Se a tarefa
  // nomeada foi recusada por uma guarda real (lease, separacao, congelamento), essa recusa e
  // o resultado da rodada; servir outro trabalho recriaria exatamente OP-475.
  if (tarefaAlvo) {
    if (!recusadas.some((r) => r.id === tarefaAlvo)) {
      recusadas.push({
        id: tarefaAlvo,
        motivo: `tarefa vinculada mudou para '${todas[0].status}', estado que nao produz ordem para este subator; o papel e derivado do estado atual, nunca herdado da delegacao do pai`,
      });
    }
    return { ordem: null, recusadas };
  }
  // Nenhuma tarefa pede atencao. Antes de qualquer outra coisa, a pergunta que so passou a
  // existir quando lab virou entidade: ha PESQUISA ABERTA sem trabalho em curso?
  //
  // Isto vem antes do planejador de proposito. Planejador trabalha a partir da fila de
  // oportunidades — reage ao que ja foi achado. Diretor olha o estado da pesquisa e decide
  // o que perseguir, inclusive quando nao ha oportunidade nenhuma na fila. Um lab aberto e
  // parado e o sinal mais forte de que falta direcao, nao de que falta triagem.
  // Falha que o lab ainda nao absorveu vem ANTES de lab parado: o conhecimento produzido ao
  // falhar e perecivel — enquanto a tecnica nao entrar em "Tecnicas descartadas", o proximo
  // diretor pode repetir a tentativa que acabou de custar um ciclo inteiro.
  // Bloqueada sai da fila de execucao: ela ja esta com quem pode destrava-la, e devolve-la
  // aos executores recria a livelock que o estado existe para acabar.
  // OP-378 e uma restricao de despacho, nao um pedido para o diretor reconsiderar a mesma
  // pesquisa a cada rodada. O evento guarda a causa do bloqueio; enquanto ela for OP-378,
  // a tarefa congelada fica nomeada em `recusadas` e a fila segue para bloqueios operacionais.
  // Quando o diretor a reescopar, a nova transicao substitui naturalmente este marcador.
  //
  // OP-564: os dois filtros (ator do bloqueio, OP-378) vem ANTES e ficam como estavam; o que
  // muda e o que sobra deles. Em vez de `bloqueadas[0]`, a fila e ordenada por causa que ja
  // caiu (OP `encerrada`/`recusada`) primeiro e, dentro do grupo, pela parada ha mais tempo;
  // e a ordem diz ao diretor QUAL oportunidade prende a tarefa e em que estado ela esta.
  // Z-041: as de causa CAIDA ja foram servidas na faixa 7; aqui sobram as que exigem decisao
  // de verdade — causa ainda viva, ou sem oportunidade registrada. `recusadas` ja pode conter
  // as recusas da primeira chamada, e repeti-las nao muda o diagnostico: a lista e por motivo,
  // nao por ocorrencia.
  const bloqueadas = bloqueadasElegiveis(root, ator, todas, recusadas, pareceresDaRodada()).filter((b) => !b.causa.caiu);
  if (bloqueadas.length) {
    return servirBloqueada(root, ator, recusadas, bloqueadas[0]);
  }

  const naoAbsorvidas = falhasNaoAbsorvidas(root);
  if (naoAbsorvidas.length) {
    const f = naoAbsorvidas[0];
    return {
      ordem: {
        tarefa: f.id,
        lab: f.lab,
        titulo: `absorver a falha de ${f.id} em ${f.lab}`,
        papel: "diretor",
        arquivo_do_papel: arquivoDePapel("diretor"),
        pasta: `${root.split(path.sep).join("/")}/${f.id}`,
        estado_atual: "falhou",
        proximo_estado: null,
        porque: "tarefa falhou e o lab ainda nao registrou a tecnica descartada; o sistema pagou pela informacao e nao guardou",
        como: `node research/ferramentas/labs.js atualizar --lab <slug> --descartar "<tecnica>, falhou em ${f.id} porque <motivo>"`,
        ator,
      },
      recusadas,
    };
  }

  const orfaos = semTarefaViva({ root });
  if (orfaos.length && !pesquisaCongelada) {
    const lab = orfaos[0];
    return {
      ordem: {
        tarefa: null,
        lab: lab.id,
        titulo: `dirigir ${lab.id}: pesquisa aberta sem tarefa viva`,
        papel: "diretor",
        arquivo_do_papel: arquivoDePapel("diretor"),
        pasta: path.dirname(lab.arquivo),
        estado_atual: lab.estado_lab,
        proximo_estado: null,
        porque: "lab aberto sem tarefa viva: avaliar o estado da pesquisa, tracar o plano e criar as tarefas dele",
        labs_parados: orfaos.length,
        ator,
      },
      recusadas,
    };
  }
  if (orfaos.length && pesquisaCongelada) {
    recusadas.push({ id: "labs-parados", motivo: `${orfaos.length} lab(s) sem tarefa viva nao geram pesquisa nova enquanto OP-378 estiver aberta` });
  }

  // Oportunidade marcada `destino: lab` nao e trabalho do planejador — ela nao cabe numa
  // tarefa, e por isso ele a recusaria em silencio. O curador e quem decide se ela vira
  // frente propria. Vem depois do diretor: dirigir lab que existe custa menos que abrir um.
  const paraLab = lerOportunidades().filter((o) => o.destino === "lab" && (o.estado === "aberta" || o.estado === "aceita"));
  if (paraLab.length && !pesquisaCongelada) {
    return {
      ordem: {
        tarefa: null,
        titulo: `curar ${paraLab.length} oportunidade(s) marcada(s) para virar lab`,
        papel: "curador",
        arquivo_do_papel: arquivoDePapel("curador"),
        pasta: "research/oportunidades",
        estado_atual: null,
        proximo_estado: null,
        porque: "oportunidade nao cabe em tarefa e nao tem lab que a receba",
        candidatas: paraLab.map((o) => ({ id: o.id, titulo: o.titulo })),
        ator,
      },
      recusadas,
    };
  }
  if (paraLab.length && pesquisaCongelada) {
    recusadas.push({ id: "curadoria-lab", motivo: `${paraLab.length} oportunidade(s) para novo lab congelada(s) por OP-378` });
  }

  // Depois do diretor e do curador: verifica se ha o que planejar
  // — e essa e a diferenca entre um sistema que para quando a fila esvazia e um que nao.
  try {
    const plano = planejar({ root, ator, teto: options.teto });
    if (plano.vagas > 0 && plano.candidatas.length) {
      return {
        ordem: {
          tarefa: null,
          titulo: `planejar ${Math.min(plano.vagas, plano.candidatas.length)} tarefa(s) a partir da fila de oportunidades`,
          papel: "planejador",
          arquivo_do_papel: arquivoDePapel("planejador"),
          pasta: "research/oportunidades",
          estado_atual: null,
          proximo_estado: null,
          porque: `fila de tarefas com ${plano.vagas} vaga(s) e ${plano.candidatas.length} oportunidade(s) elegivel(is)`,
          candidatas: plano.candidatas.map((c) => ({ id: c.id, tipo: c.tipo, titulo: c.titulo })),
          ator,
        },
        recusadas,
      };
    }
    recusadas.push({ id: "planejamento", motivo: plano.vagas <= 0
      ? `fila cheia: ${plano.vivas}/${plano.teto} tarefas vivas`
      : `sem oportunidade elegivel: ${plano.recusadas.length} recusada(s) na triagem` });
  } catch (e) {
    recusadas.push({ id: "planejamento", motivo: e.message });
  }
  // OP-470: so depois do estoque operacional e das oportunidades elegiveis. Levantar um
  // gate nao cria pesquisa automaticamente, mas tambem nao pode sepultar a proposta numa
  // tarefa terminal. O diretor recebe o lote e encerra cada alerta por decisao append-only.
  const reavaliacao = servirReavaliacaoCondicional(root, ator, recusadas);
  if (reavaliacao) return reavaliacao;
  return { ordem: null, recusadas };
}

async function despertar(options = {}) {
  const root = options.root || RAIZ_TAREFAS;
  const ator = String(options.ator || "").trim();
  if (!ator) throw new Error("--ator obrigatorio: sem identidade o fluxo nao consegue separar quem executa de quem revisa.");
  if (options.tarefa && !/^sub-agente-[a-z0-9-]+$/i.test(ator)) {
    throw new Error("--tarefa e exclusivo do subator alocado por uma ordem de esgotamento; atores comuns seguem a prioridade global");
  }
  let { ordem, recusadas } = selecionar(root, ator, options);
  if (!ordem) return { data: dataLocal(), ator, ordem: null, recusadas, mensagem: recusadas.length ? "nada atendivel agora: ha trabalho, mas bloqueado" : "fila vazia" };

  // Reservar e opcional: um despertar de inspecao nao deve mexer no estado. Com --reservar,
  // o agente sai do despertar ja dono da tarefa.
  // Ordem sem proximo estado e ordem que nao transiciona nada — o agente recebe trabalho e o
  // estado fica onde estava. E exatamente a situacao em que um muro se esconde, entao ela e
  // registrada como tentativa.
  // A ordem sair e invariante — a telemetria deste mesmo arquivo ja e escrita assim ("nunca
  // deve impedir a ordem de sair"). Antes deste try/catch a reserva nao era: uma porta de
  // `tarefas.js` subia ate o `.catch` de `main` e matava o despertar inteiro. Medido em
  // 2026-08-26 com `--ator agente-3 --reservar`: duas propostas sem `- classe:` em T-053
  // dispararam PROPOSTAS_PENDENTES e o processo saiu com exit 1, stdout vazio, nenhum JSON —
  // nem `ordem: null` com `recusadas`, que e a forma que DESPERTAR.md secao 2 manda o agente
  // interpretar. A porta continua fechada e nada e afrouxado: o que muda e que a recusa vira
  // relato dentro da ordem, com o codigo e a instrucao que a propria porta ja escreve. O
  // agente recebe a ordem sem reserva, resolve o que a porta pede, e reserva. (Z-010)
  const perdidas = new Set([].concat(options.excluirTarefas || []).map(String));
  while (options.reservar && ordem) {
    // OP-477/Z-012: selecionar continua sincrono; a exclusao mutua acontece apenas no ato
    // de reservar. Quem perde a aquisicao atomica volta ao seletor com esta faixa omitida,
    // portanto recebe trabalho inferior em vez da mesma zeladoria ou `ordem: null`.
    if (ordem.papel === "zelador") {
      const leaseDir = path.resolve(PROJECT_ROOT, root, "..", "zeladoria", "lease");
      try {
        const lease = await acquireLease(leaseDir, {
          owner: ator, waitMs: 0, ttlMs: options.ttlMs || 3_600_000,
          ...(options.agora ? { now: () => Date.parse(options.agora) } : {}),
        });
        ordem.lease_zeladoria_token = lease.token;
        ordem.lease_zeladoria_expira_em = lease.expiresAt;
        ordem.como_liberar_lease = `node research/ferramentas/lease.js release --lease ${path.relative(PROJECT_ROOT, leaseDir).split(path.sep).join("/")} --token ${lease.token}`;
        break;
      } catch (e) {
        const codigo = e.code || "ERRO_NA_LEASE_DE_ZELADORIA";
        recusadas.push({ id: "zeladoria", motivo: `faixa ocupada (${codigo}): ${e.message}; seguindo para a proxima faixa` });
        if (codigo !== "LOCK_BUSY") {
          ordem.reserva_recusada = { codigo, motivo: e.message };
          break;
        }
        const proxima = selecionar(root, ator, { ...options, ignorarZeladoria: true });
        recusadas.push(...proxima.recusadas);
        ordem = proxima.ordem;
        continue;
      }
    }
    if (ordem.tarefa && !ordem.proximo_estado) {
      // OP-552: escalada_esgotamento tambem chega aqui com `proximo_estado: null` (a ordem e
      // diretorial, nao um julgamento do proprio pai) — sem esta exclusao, o `--reservar` do
      // PAI cunhava a lease de veredito em nome dele, e essa mesma lease e o que recusa o
      // subator que a ordem manda cunhar para aquele degrau: a escalada nunca terminava.
      // Degrau de veredito NORMAL continua protegido, porque a condicao so muda para o tipo
      // que a propria ordem diretorial se autodeclara.
      if (ordem.tipo_ordem !== "escalada_esgotamento" && ESTADOS_DE_VEREDITO.has(ordem.estado_atual) && !ordem.lease_veredito_token) {
        const tarefa = listTasks(root).find((t) => t.id === ordem.tarefa);
        try {
          const directory = path.resolve(PROJECT_ROOT, root, tarefa.id);
          const lease = await acquireLease(diretorioLeaseVeredito(directory, tarefa.status, tarefa.atualizado_em), {
            owner: ator,
            waitMs: 0,
            ttlMs: options.ttlMs || VEREDITO_TTL_MS,
          });
          ordem.lease_veredito_token = lease.token;
          ordem.lease_veredito_expira_em = lease.expiresAt;
        } catch (e) {
          const codigo = e.code || "ERRO_NA_LEASE_DE_VEREDITO";
          recusadas.push({ id: ordem.tarefa, motivo: `marca de veredito recusada (${codigo}): ${e.message}` });
          // Z-027: LEASE_CORRUPT roteia como LOCK_BUSY. Servir a ordem com `porque` mandando
          // transicionar sobre uma lease ilegivel entrega ao ator um ato que tarefas.js vai
          // negar — custo de uma rodada. Defesa em profundidade: vale mesmo com a janela de
          // 0 byte de lease.js fechada.
          if ((codigo === "LOCK_BUSY" || codigo === "LEASE_CORRUPT") && !options.tarefa) {
            perdidas.add(ordem.tarefa);
            const proxima = selecionar(root, ator, { ...options, excluirTarefas: [...perdidas] });
            recusadas.push(...proxima.recusadas);
            ordem = proxima.ordem;
            continue;
          }
          ordem.reserva_recusada = { codigo, estado_alvo: ordem.estado_atual, motivo: e.message };
          break;
        }
      }
      // OP-514: uma escalada descreve tentativas anteriores; grava-la como NOVA tentativa
      // no mesmo estado fazia o diagnostico alimentar o proprio gatilho. Ordem normal sem
      // transicao continua registrada; escalada por esgotamento, que ja traz os barrados,
      // nao duplica telemetria.
      if (ordem.tipo_ordem !== "escalada_esgotamento") {
        registrarTentativa(path.resolve(PROJECT_ROOT, root, ordem.tarefa), ator, ordem.estado_atual);
      }
      break;
    }
    if (!ordem.proximo_estado) break;
    try {
      const r = await transitionTask(root, ordem.tarefa, ordem.proximo_estado, {
        reason: `despertar de ${ator}: ${ordem.porque}`,
        ator,
        claimTtlMs: options.ttlMs,
        ...(ordem.retomada_montagem_em ? { at: ordem.retomada_montagem_em } : {}),
      });
      ordem.estado_atual = r.state.status;
      if (r.claimLease) ordem.lease_token = r.claimLease.token;
      break;
    } catch (e) {
      const codigo = e.code || "ERRO_NA_TRANSICAO";
      recusadas.push({ id: ordem.tarefa, motivo: `reserva de '${ordem.proximo_estado}' recusada (${codigo}): ${e.message}` });
      // OP-112: INVALID_TRANSITION e o compare-and-swap dizendo que outra agenda moveu a
      // tarefa entre a leitura e a escrita. E fluxo concorrente normal, nao defeito da
      // candidata: exclui apenas a pasta perdida e volta ao seletor, preservando a recusa.
      // Outras portas (PROPOSTAS_PENDENTES, separacao, bundle) continuam devolvendo a ordem
      // original com diagnostico, porque exigem uma acao nela e nao uma candidata diferente.
      if (!new Set(["INVALID_TRANSITION", "MONTAGEM_AINDA_VIVA"]).has(codigo) || options.tarefa) {
        ordem.reserva_recusada = { codigo, estado_alvo: ordem.proximo_estado, motivo: e.message };
        break;
      }
      perdidas.add(ordem.tarefa);
      const proxima = selecionar(root, ator, { ...options, excluirTarefas: [...perdidas] });
      recusadas.push(...proxima.recusadas);
      ordem = proxima.ordem;
    }
  }
  return { data: dataLocal(), ator, ordem, recusadas };
}

async function main(argv) {
  const flags = {};
  for (let i = 0; i < argv.length; i += 1) {
    if (!argv[i].startsWith("--")) continue;
    flags[argv[i].slice(2)] = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[(i += 1)] : "true";
  }
  const r = await despertar({
    root: flags.root,
    ator: flags.ator,
    tarefa: flags.tarefa,
    reservar: flags.reservar === "true",
    ignorarLease: flags["ignorar-lease"] === "true",
    // 5 minutos e o padrao da lease e e curto demais para pesquisa: uma tarefa que passa
    // disso perde o token no meio da execucao. Aqui o padrao e 1 hora.
    ttlMs: flags.ttl ? Number(flags.ttl) : 3_600_000,
  });
  process.stdout.write(`${JSON.stringify(r, null, 2)}\n`);
  return r.ordem ? 0 : 0;
}

if (require.main === module) {
  main(process.argv.slice(2))
    .then((c) => { process.exitCode = c; })
    .catch((e) => { console.error(`[DESPERTAR] ${e.message}`); process.exitCode = 1; });
}

module.exports = { ENVELHECIMENTO_HORAS, MONTAGEM_TTL_MS, PRIORIDADE, TETO_OPORTUNIDADES_NA_ORDEM, VEREDITO_TTL_MS, congelamentoPesquisaAtivo, despertar, nomearSubator, oportunidadesDaOrdem, oportunidadesDaOrdemComTeto, prioridadeEfetiva, selecionar, servirReavaliacaoCondicional, subatoresConhecidos };

## research/ferramentas/propor.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.propor
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-12
// atualizado_em: 2026-09-01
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
      if (!estado || estado === "aberta" || estado === "aceita" || estado === "em_tarefa") continue;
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
//     acidental como rotina duas vezes (`OP-113`, `OP-170`). O irmao `execucoes.js:437` ja
//     recusava a mesma combinacao e cita este defeito pelo nome; aqui ela passa a ser recusada
//     tambem.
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
  "AGENTS.md", "CLAUDE.md", "README.md", "DESPERTAR.md", "PAPEIS.md", "MANIFESTO.md",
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

function listar(opcoes = {}) {
  const { raiz } = dirs(opcoes.raiz);
  if (!fs.existsSync(raiz)) return [];
  let nomes;
  try { nomes = fs.readdirSync(raiz, { withFileTypes: true }); } catch { return []; }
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
    itens.push({
      arquivo: path.relative(projectRoot(), path.join(raiz, e.name)).replace(/\\/g, "/"),
      id: campo("id"), estado: lerEstado(t), alvo: campo("alvo"), op: campo("op"), titulo,
    });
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
      throw new Error(`${id} ja esta '${alvo.estado}'; so item 'aberta' pode ser fechado. `
        + "Reabrir e ato deliberado, nao efeito colateral de um segundo agente.");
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

## research/ferramentas/revisao-critica.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.revisao-critica
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-11
// atualizado_em: 2026-09-01
"use strict";

// Emite e indexa pareceres de merito conforme
// research/governanca/protocolos/revisao-critica.md.
//
// A razao de existir da ferramenta nao e escrever o documento — e AMARRA-LO. Um parecer
// bloqueante que ninguem le e igual a nao ter parecer: foi assim que `C-043` acumulou uma
// auditoria que o contradizia enquanto seguia marcado como confirmado. Aqui o parecer
// aberto com severidade `bloqueante` impede a entidade de chegar a `migrada`, e o validador
// falha enquanto durar. Nao e aviso: e porta.

const fs = require("node:fs");
const path = require("node:path");
const { agoraLocal, listMarkdownFiles, parseMarkdownFile } = require("./metadata");
const { appendHistory, createHistory } = require("./historico");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const DIRETORIO = path.join(PROJECT_ROOT, "research", "revisoes");
const SEVERIDADES = new Set(["bloqueante", "maior", "menor"]);
const ESTADOS = new Set(["aberta", "resolvida", "retirada"]);
const SECOES_PARECER = ["Contrato e execução", "Achados", "Explicação rival", "O que não caiu", "Oportunidades"];

const slug = (texto, tamanho = 60) => texto.normalize("NFD").replace(/[̀-ͯ]/g, "")
  .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, tamanho);

// Varredura unica dos pareceres do repositorio. `bloqueios` e `pareceresDe` liam a mesma
// coisa com filtros diferentes, e a segunda nasceu depois — em vez de duplicar o `exclude`
// (esquecer `outbox` ali faria rascunho de parecer dentro da outbox valer como parecer), as
// duas passaram a chamar isto.
function varrerPareceres(raiz, base) {
  const achados = [];
  for (const arquivo of listMarkdownFiles(raiz, { exclude: ["projecoes", "bundle", "lease", "outbox", "linhagens"] })) {
    let parsed;
    try { parsed = parseMarkdownFile(arquivo); } catch { continue; }
    const meta = parsed.metadata || {};
    if (meta.tipo_documento !== "avaliacao.revisao_critica") continue;
    const alvo = String(meta.alvo_entidade || "").trim();
    if (!alvo) continue;
    achados.push({
      id: meta.id, alvo, estado: meta.estado, severidade: meta.severidade, ator: meta.ator,
      criado_em: meta.criado_em ?? null, atualizado_em: meta.atualizado_em ?? null,
      arquivo: path.relative(base, arquivo).split(path.sep).join("/"),
    });
  }
  return achados;
}

// `REVISAO-T008-T015.md` tem alvo `T-008..T-015` e vale para as oito tarefas que nomeia. Sem
// esta faixa, um parecer de lote nao contaria para nenhuma delas, e a porta em `tarefas.js`
// pediria parecer que ja fora escrito.
//
// Sem regex de proposito: a faixa carrega prefixo e numero, e escrever isso como padrao com
// retrovisor ja custou um bug de escape neste projeto. Fatiar digito do fim e legivel.
function partirId(texto) {
  const t = String(texto).trim();
  let corte = t.length;
  while (corte > 0 && t[corte - 1] >= "0" && t[corte - 1] <= "9") corte -= 1;
  if (corte === t.length || corte === 0) return null;
  return { prefixo: t.slice(0, corte), numero: Number(t.slice(corte)) };
}

function alvoCobre(alvo, id) {
  const a = String(alvo || "").trim(), alvoId = String(id || "").trim();
  if (!a || !alvoId) return false;
  if (a === alvoId) return true;
  const corte = a.indexOf("..");
  if (corte < 0) return false;
  const de = partirId(a.slice(0, corte)), ate = partirId(a.slice(corte + 2)), quem = partirId(alvoId);
  if (!de || !ate || !quem) return false;
  if (ate.prefixo !== de.prefixo || quem.prefixo !== de.prefixo) return false;
  return quem.numero >= de.numero && quem.numero <= ate.numero;
}

// Todos os pareceres que apontam para `alvo`, em qualquer estado e severidade — inclusive os
// de lote que o cobrem por faixa. Quem chama decide o que fazer com estado e severidade.
function pareceresDe(projectRoot, alvo) {
  return pareceresEm(path.join(projectRoot, "research"), alvo, projectRoot);
}

// A variante que recebe a pasta varrida existe porque `tarefas.js` so conhece a raiz das
// TAREFAS, e subir dois niveis dali para adivinhar a raiz do projeto acerta em producao e
// erra em teste — onde o root temporario e `<tmp>/tarefas`, e o avo e o proprio tmpdir.
// Varrer o tmpdir inteiro atras de parecer seria lento e, pior, encontraria parecer de
// outra suite. `path.resolve(root, "..")` da a pasta certa nos dois layouts.
function pareceresEm(raizResearch, alvo, base = path.dirname(raizResearch)) {
  const id = String(alvo || "").trim();
  if (!id || !fs.existsSync(raizResearch)) return [];
  return varrerPareceres(raizResearch, base).filter((p) => alvoCobre(p.alvo, id));
}

// Um parecer so bloqueia enquanto esta aberto E e bloqueante. `maior` e `menor` sao
// registro: entram na projecao e na retrospectiva, nao na porta.
function bloqueios(projectRoot = PROJECT_ROOT) {
  const abertos = new Map();
  for (const p of varrerPareceres(path.join(projectRoot, "research"), projectRoot)) {
    if (p.estado !== "aberta" || p.severidade !== "bloqueante") continue;
    if (!abertos.has(p.alvo)) abertos.set(p.alvo, []);
    abertos.get(p.alvo).push({ id: p.id, arquivo: p.arquivo });
  }
  return abertos;
}

// Fechar o parecer, que ate 2026-08-21 nao tinha lever nenhuma.
//
// Medido nesse dia: 47 pareceres no repositorio, 46 `aberta` e 1 `resolvida` — e o unico
// resolvido foi editado a mao. A ferramenta sabia ABRIR a porta (`criar`) e sabia DIZER que
// ela esta fechada (`bloqueios`), e nao sabia fecha-la. O efeito nao era cosmetico: `C-020`,
// `C-043` e `C-097` passaram dez dias bloqueando promocao, e o diretor que cancelou `T-038`
// registrou no evento 000009, textualmente, "Nao resolvi nem retirei RC-T-038: nao e
// autoridade deste papel". Sem comando, resolver parecer virava ato sem dono.
//
// O que este comando NAO faz, e de proposito: nao julga se o conserto foi feito. Ele exige
// `--motivo` e `--ator` e grava a entrada de historico no mesmo ato, porque um parecer que
// se fecha sem dizer o que mudou e pior do que um parecer que fica aberto.
function encerrar(options, estadoNovo) {
  const arquivo = String(options.arquivo || "").trim();
  if (!arquivo) throw new Error("--arquivo obrigatorio: o caminho do parecer, ex. research/revisoes/RC-C-043-....md");
  const motivo = String(options.motivo || "").trim();
  if (motivo.length < 30) throw new Error("--motivo obrigatorio, com no minimo 30 caracteres: diga O QUE mudou no mundo, nao que o parecer foi fechado");
  const ator = String(options.ator || "").trim();
  if (!ator) throw new Error("--ator obrigatorio: quem responde por este fechamento");
  const alvo = path.resolve(PROJECT_ROOT, arquivo);
  if (!fs.existsSync(alvo)) throw new Error(`parecer nao existe: ${arquivo}`);
  const parsed = parseMarkdownFile(alvo);
  const meta = parsed.metadata || {};
  if (meta.tipo_documento !== "avaliacao.revisao_critica") throw new Error(`${arquivo} nao e avaliacao.revisao_critica`);
  if (meta.estado !== "aberta") throw new Error(`${arquivo} ja esta '${meta.estado}'; parecer encerrado nao reabre por este comando`);
  // OP-559: carimbo completo com offset (`agoraLocal`), nao so a data civil (`dataLocal`).
  // `despertar.js` compara este campo contra o INSTANTE UTC do evento `resultado_entregue`;
  // gravar so a data fazia a comparacao tratar meia-noite UTC como o fim do dia local, e todo
  // parecer fechado entre 21h e 24h -03:00 media curto. Instante contra instante nao tem essa
  // folga.
  const data = options.data && options.data !== "true" ? options.data : agoraLocal();
  let texto = fs.readFileSync(alvo, "utf8");
  texto = texto.replace(/^estado: aberta$/m, `estado: ${estadoNovo}`);
  texto = texto.replace(/^atualizado_em: .*$/m, `atualizado_em: ${data}`);
  fs.writeFileSync(alvo, texto, "utf8");
  appendHistory(alvo, { motivo, papel: options.papel && options.papel !== "true" ? options.papel : "revisor-critico", origem: options.origem && options.origem !== "true" ? options.origem : `parecer ${estadoNovo} por ${ator}`, tipo: "extensao", data });
  return { id: meta.id, alvo_entidade: meta.alvo_entidade, estado: estadoNovo, arquivo, data };
}

function conferirCriacao(options) {
  const alvo = String(options.alvo || "").trim();
  if (!alvo) throw new Error("--alvo obrigatorio: a entidade avaliada, ex. C-043");
  const ator = String(options.ator || "").trim();
  if (!ator || ator === "true") {
    throw new Error("--ator obrigatorio: quem responde por este parecer");
  }
  if (!SEVERIDADES.has(options.severidade)) throw new Error(`--severidade deve ser ${[...SEVERIDADES].join("|")}`);
  const titulo = String(options.titulo || "").trim();
  if (titulo.length < 15) throw new Error("--titulo obrigatorio, com no minimo 15 caracteres");
  // OP-559: mesmo motivo de `encerrar` acima — carimbo completo, nao so a data civil.
  const data = options.data && options.data !== "true" ? options.data : agoraLocal();
  const idBase = `RC-${alvo}`;
  const idsExistentes = new Set(
    fs.existsSync(DIRETORIO)
      ? varrerPareceres(DIRETORIO, PROJECT_ROOT)
        .filter((parecer) => parecer.alvo === alvo)
        .map((parecer) => String(parecer.id || ""))
      : [],
  );
  let id = idBase;
  if (idsExistentes.has(idBase)) {
    let rodada = 2;
    while (idsExistentes.has(`${idBase}-r${rodada}`)) rodada += 1;
    id = `${idBase}-r${rodada}`;
  }
  const destino = path.join(DIRETORIO, `${id}-${slug(titulo)}.md`);
  if (fs.existsSync(destino)) throw new Error(`parecer ja existe: ${path.relative(PROJECT_ROOT, destino)}`);
  return {
    alvo,
    ator,
    titulo,
    data,
    id,
    destino,
    arquivo: path.relative(PROJECT_ROOT, destino).split(path.sep).join("/"),
  };
}

function criar(options) {
  const plano = conferirCriacao(options);
  const { alvo, ator, titulo, data, id, destino } = plano;
  fs.mkdirSync(DIRETORIO, { recursive: true });

  const corpo = [
    "---",
    `id: ${id}`,
    "tipo_documento: avaliacao.revisao_critica",
    "estado_documental: ativo",
    "autoria: Guilherme Farias Lima",
    `alvo_entidade: ${alvo}`,
    `ator: ${ator}`,
    `severidade: ${options.severidade}`,
    "estado: aberta",
    `origem: ${options.origem || "revisao critica avulsa"}`,
    `criado_em: ${data}`,
    `atualizado_em: ${data}`,
    "---",
    "",
    `# ${id} — ${titulo}`,
    "",
    `## ${SECOES_PARECER[0]}`,
    "",
    "<!-- o que a entidade promete afirmar, o que o artefato de fato mede, e a lacuna -->",
    "",
    `## ${SECOES_PARECER[1]}`,
    "",
    "<!-- um item por achado, com severidade e MENOR conserto -->",
    "",
    `## ${SECOES_PARECER[2]}`,
    "",
    "<!-- a alternativa mais barata que produziria o mesmo resultado, e se foi excluída -->",
    "",
    `## ${SECOES_PARECER[3]}`,
    "",
    "<!-- o que sobreviveu à tentativa de refutação; obrigatório, mesmo que seja pouco -->",
    "",
    `## ${SECOES_PARECER[4]}`,
    "",
    "<!-- efeitos laterais, defeitos, registros ou perguntas reveladas pela crítica; encaminhe pelo protocolo de oportunidades -->",
    "",
  ].join("\n");
  fs.writeFileSync(destino, corpo, "utf8");
  try {
    createHistory(destino, {
      motivo: `parecer ${id} criado para ${alvo} por ${ator}`,
      papel: "revisor-critico",
      origem: options.origem && options.origem !== "true" ? options.origem : "revisao critica avulsa",
      data,
      root: PROJECT_ROOT,
    });
  } catch (error) {
    fs.rmSync(destino, { force: true });
    throw error;
  }
  return { id, arquivo: plano.arquivo, data };
}

function main(argv) {
  const [comando, ...resto] = argv;
  const opts = {};
  for (let i = 0; i < resto.length; i += 1) {
    if (!resto[i].startsWith("--")) continue;
    opts[resto[i].slice(2)] = resto[i + 1] && !resto[i + 1].startsWith("--") ? resto[(i += 1)] : "true";
  }
  if (comando === "criar") {
    const r = criar(opts);
    console.log(`${r.id} -> ${r.arquivo}`);
    console.log(`historico criado no mesmo ato: ${r.arquivo.replace(/\.md$/, ".log.md")}`);
    return 0;
  }
  if (comando === "conferir") {
    const r = conferirCriacao(opts);
    console.log(`SEM ESCREVER: ${r.id} -> ${r.arquivo}`);
    return 0;
  }
  if (comando === "resolver" || comando === "retirar") {
    const r = encerrar(opts, comando === "resolver" ? "resolvida" : "retirada");
    console.log(`${r.id} (${r.alvo_entidade}) -> ${r.estado} em ${r.data}`);
    console.log(`historico registrado em ${r.arquivo.replace(/\.md$/, ".log.md")}`);
    return 0;
  }
  if (comando === "bloqueios") {
    const abertos = bloqueios();
    if (!abertos.size) { console.log("nenhum parecer bloqueante aberto"); return 0; }
    for (const [alvo, lista] of [...abertos].sort()) {
      console.log(`${alvo}: ${lista.map((p) => p.arquivo).join(", ")}`);
    }
    console.log(`${abertos.size} entidade(s) bloqueada(s) para 'migrada'`);
    return 0;
  }
  console.log("uso: revisao-critica.js <criar|conferir|resolver|retirar|bloqueios> [opcoes]");
  console.log("  criar    --alvo C-043 --severidade bloqueante|maior|menor --titulo T --ator <voce> [--origem O]");
  console.log("  conferir usa as mesmas opcoes de criar e imprime id/destino sem escrever");
  console.log("  resolver --arquivo <caminho do parecer> --ator <voce> --motivo \"<o que mudou no mundo>\"");
  console.log("  retirar  --arquivo <caminho do parecer> --ator <voce> --motivo \"<por que o achado nao procede>\"");
  console.log("  bloqueios");
  return 1;
}

if (require.main === module) {
  try { process.exitCode = main(process.argv.slice(2)); }
  catch (error) { console.error(`[REVISAO] ${error.message}`); process.exitCode = 1; }
}

module.exports = { ESTADOS, SECOES_PARECER, SEVERIDADES, alvoCobre, bloqueios, conferirCriacao, criar, encerrar, pareceresDe, pareceresEm };

## research/oportunidades/OP-651-nada-na-maquina-move-uma-oportunidade-de-em-tarefa-quando-a-.md

---
id: OP-651
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: em_tarefa
origem: T-159 (fechamento, por sub-zelador-1 no papel zelador, ordem do dono): OP-626 ficou em_tarefa apontando para T-159 concluida e nao pode ir a encerrada porque nada a resolveu
papel_alvo: diretor
criado_em: 2026-09-07
medido_em:
  - research/evidencias/oportunidade-em-tarefa-sem-desfecho.js@b342cdbb9357
  - research/ferramentas/oportunidades.js@1d69b0004e0c
  - research/ferramentas/planejar.js@b3ee4cf2f3ab
  - research/ferramentas/retrospectiva.js@840ed268f04c
  - research/ferramentas/tarefas.js@2c27f29303c9
atualizado_em: 2026-09-07
---

# OP-651 — nada na maquina move uma oportunidade de em_tarefa quando a tarefa dela termina: 15 das 28 em_tarefa apontam para tarefa terminal, e o unico medidor que existe alcanca 1 delas e so escreve prosa

## Oportunidade

A maquina de estados da oportunidade — `aberta -> aceita -> em_tarefa -> encerrada`, declarada
na secao 5 de `research/governanca/protocolos/oportunidades.md` — tem **entrada** automatica em
`em_tarefa` e **nenhuma saida**: nenhum caminho de codigo deste repositorio le o desfecho da
tarefa derivada para mover a oportunidade quando essa tarefa chega a `concluida`, `falhou` ou
`cancelada`, e nenhum portao ou varredura recusa o par inconsistente.

**Falseavel:** o enunciado cai inteiro se existir (a) um caminho que, na transicao terminal de
uma tarefa, escreva o campo `estado` da oportunidade de origem, ou (b) um portao que recuse a
transicao terminal enquanto ela nao for escrita, ou (c) uma varredura de alcance geral que
falhe ou bloqueie por causa do par. Um relatorio em prosa nao satisfaz nenhum dos tres.

## Por que vale

**Quem escreve o campo `estado` de uma oportunidade, medido em 2026-09-07** com
`grep -rn 'estado:' research/ferramentas/*.js | grep -i replace` mais
`grep -rn 'estado: em_tarefa\|estado: encerrada\|estado: aceita\|estado: recusada\|estado: aberta' research/ferramentas/*.js`:

| escrita | onde | disparada por |
|---|---|---|
| `estado: aberta` | `research/ferramentas/oportunidades.js:176` | criacao da OP |
| `estado: em_tarefa` | `research/ferramentas/planejar.js:376` | triagem do planejador |
| `estado: encerrada` | `research/ferramentas/oportunidades.js:365` | **so** alguem digitar `oportunidades.js encerrar` |

As outras duas linhas que o `grep` devolve — `research/ferramentas/revisao-critica.js:143` e
`research/ferramentas/zeladoria.js:301` — escrevem parecer e item de zeladoria, nao oportunidade.
`aceita` e `recusada` **nao aparecem como escrita de nenhuma ferramenta**: os 132 `aceita` e os
31 `recusada` do acervo foram postos a mao.

**O residuo que isso produz**, medido por gerador proprio versionado
(`node research/evidencias/oportunidade-em-tarefa-sem-desfecho.js`, 2026-09-07):

```
647 oportunidades: 389 encerrada, 132 aceita, 67 aberta, 31 recusada, 28 em_tarefa
das 28 em_tarefa, por dois caminhos de vinculo independentes:
  15 ORFAS  — toda tarefa vinculada esta em estado TERMINAL de tarefas.js:38
              OP-004 T-013:concluida  OP-018 T-032:falhou     OP-024 T-042:concluida
              OP-031 T-043:concluida  OP-032 T-044:concluida  OP-053 T-045:concluida
              OP-054 T-046:concluida  OP-056 T-048:concluida  OP-057 T-049:concluida
              OP-085 T-050:concluida  OP-119 T-054:concluida  OP-121 T-055:concluida
              OP-564 T-146:concluida  OP-602 T-151:concluida  OP-626 T-159:concluida
   4 VIVAS   — OP-577 T-158:criada (e T-001:cancelada)  OP-581 T-147:criada
               OP-591 T-148:em_conformidade             OP-598 T-150:bloqueada
   9 SEM CLASSIFICAR — nenhum dos dois caminhos as alcanca (OP-003 007 008 009 010 011
                       012 015 105). NAO sao contadas como orfas.
```

**Os dois caminhos, e por que sao independentes.** O caminho A le a linha
`Oportunidade de origem: ... (OP-NNN)` que `planejar.js:342` cunha no corpo da tarefa; ele
alcanca so **18 das 163** tarefas, porque a convencao e recente. O caminho B le o carimbo
`Encaminhada para T-NNN` que `planejar.js:379` grava na secao `## Decisao` da propria
oportunidade, mais a linha equivalente no `.log.md` companheiro (`planejar.js:395`) — outro
arquivo, escrito por outra linha do mesmo ato. O caminho B sozinho recuperou **5** OPs que o A
nao enxergava (`OP-004`, `OP-053`, `OP-054`, `OP-085`, `OP-121`), e as cinco sao orfas.

**Onde a maquina teria gancho, e o que ela faz com ele hoje.** Medido lendo os arquivos e
conferindo com `grep -rn "em_tarefa" research/ferramentas/*.js`:

- `research/ferramentas/tarefas.js` **ja le** o estado de oportunidade — `estadoDaOportunidade`
  (linha 349), `bloqueiosAbertos` (366) e `oportunidadeDoUltimoBloqueio` (381) — mas **so** para
  a oportunidade **causadora de bloqueio**, e so para leitura. A oportunidade de **origem** nao
  e lida em transicao nenhuma, e `tarefas.js` nao escreve em `research/oportunidades/`;
- `research/ferramentas/retrospectiva.js` tem a **unica** varredura que ja sabe reconhecer o
  sintoma: `medirNaoAplicado` (linhas 969-1009) emite, na linha 999, o texto *"T-NNN ja e
  `<status>` e a oportunidade nao fechou — a fila aponta para o passado"*. **Duas limitacoes
  medidas:** ela filtra por `origem` comecando em `retrospectiva:` (constante `MARCA`, linha
  782; limite declarado nas linhas 868-870), e o acervo tem **2** OPs com essa marca — ela
  alcanca **1** das 15 orfas e **14 ficam fora**. E o que ela produz e **prosa num relatorio**:
  nao transiciona estado, nao falha portao, nao entra em fila;
- `research/ferramentas/oportunidades.js` na projecao (`renderQueue`) junta `aceita` e
  `em_tarefa` na mesma secao "Aceitas", entao a fila legivel nao distingue as 15 do resto;
- `oportunidades.js encerrar` **exige `--motivo` com 20+ caracteres** e nao tem como ser
  chamado por engano: em 389 encerradas, **171** tem `oportunidades.js encerrar` no `.log.md`
  (`grep -l "oportunidades.js encerrar" research/oportunidades/OP-*.log.md | wc -l`). As outras
  218 foram fechadas por outro caminho — a mao, ou por ferramenta anterior a convencao do log.

**O que se perde ao nao fazer, e o caso e vivo hoje.** `OP-626` esta `em_tarefa` apontando para
`T-159`, `concluida` — e **nao pode ir para `encerrada`**, porque a secao 5 do protocolo e a
regra do schema exigem apontar o que a resolveu, e nada a resolveu: `T-159` foi reescopada para
publicar a correcao textual da entrega e o proprio corpo de `research/tarefas/T-159/tarefa.md`
declara que **nao** instala o conserto e **nao** encerra `OP-626`. O achado que `OP-626` nomeia
— a faixa `executando`/`reivindicada` sem freio — segue de pe e hoje so vive em `RC-T-159-r2`
(aberto) e numa nota de triagem em `OP-632`. Com o rotulo errado, a triagem seguinte pode ler
"`em_tarefa`, ja tem dono" e encerrar por cobertura, e a classe fica sem freio.

## Custo estimado

**A medicao e barata; o que e caro e a decisao, e ela nao e de quem registra.** Este item
nomeia tres perguntas em aberto e **nao decide nenhuma** — por isso `papel_alvo: diretor`:

1. **Qual e o estado certo** para uma oportunidade cuja tarefa terminou sem resolve-la?
   `encerrada` mente, porque nada a resolveu e o schema exige apontar o artefato resolvedor.
   Voltar a `aceita` perde o registro de que ja teve tarefa. Voltar a `aberta` perde a decisao
   do planejador. Talvez falte um estado no protocolo; talvez baste uma varredura que reclame.
   Mudar a lista de estados muda norma, e norma e do dono (`zelador.md` secao 5,
   `escalada-ao-dono.md` secao 1);
2. **Quem deveria mover.** O integrador ao concluir? Um portao na transicao terminal de
   `tarefas.js`? A varredura de `retrospectiva.js`, com o filtro `retrospectiva:` retirado? Os
   ganchos medidos acima existem; qual deles carrega o ato e escolha de escopo;
3. **O que fazer com o passivo ja formado.** Sao 15 orfas; lendo `criado_em` de cada documento,
   **12 sao de agosto** (de 2026-08-10 a 2026-08-16) e **3 de setembro** (`OP-564` em 09-01,
   `OP-602` em 09-04, `OP-626` em 09-06). Retroativo obrigatorio ja mordeu este repositorio duas
   vezes (`OP-019`, `OP-028`, citadas em `research/ferramentas/planejar.js:248`), entao "corrigir
   todas" nao e barato nem obviamente certo.

**O que encarece:** qualquer conserto que escreva estado automaticamente precisa decidir o que
fazer com tarefa `falhou` e `cancelada`, que nao sao o mesmo caso de `concluida` — `OP-018`
aponta para `T-032:falhou`, e ali a oportunidade quase certamente **nao** deve fechar.

## Orcamento

O criterio de morte nomeia **faixa** (a contagem de orfas), entao a conta vai declarada.

| item | conta | resultado |
|---|---|---|
| taxa do gerador desta OP | 3 execucoes cronometradas em 2026-09-07: 249, 241, 225 ms | **~0,25 s/rodada** |
| reproducao do numero central | 1 rodada | ~0,25 s |
| reproducao mais leitura dos 15 documentos citados | `15 x ~2 s` de leitura | ~30 s |
| levantamento dos 9 sem classificar por um terceiro caminho | leitura dirigida, 9 documentos | ~5 min |

**Teto declarado para a parte de MEDICAO: 15 minutos de tempo de parede**, em maquina nao
quiescente. Nada aqui exige GPU, rede, Ollama nem execucao de `despertar`. O custo real da
tarefa derivada esta na **decisao** das tres perguntas acima, que nao tem orcamento de relogio.

## Critério de morte

A tarefa derivada **falha** se:

1. a reproducao por caminho proprio **nao** confirmar a faixa: se `orfas` vier abaixo de 10 ou
   se qualquer uma das 15 listadas tiver, no disco daquele dia, tarefa vinculada em estado
   **nao** terminal, a medicao central caiu e o item volta ao diretor em vez de crescer;
2. for encontrado **um** dos tres refutadores do enunciado — escrita automatica do `estado` da
   oportunidade de origem na transicao terminal, portao que a exija, ou varredura de alcance
   geral que falhe por causa do par. Achar qualquer um deles **encerra** este item por engano
   de premissa, e isso e desfecho legitimo;
3. a entrega **decidir** qual estado e o certo em vez de instruir a decisao: escolher entre
   `encerrada`, `aceita`, `aberta` ou estado novo muda a secao 5 de
   `research/governanca/protocolos/oportunidades.md`, que e norma, e norma e do dono. Entrega
   que a altera sem decisao do dono falhou, mesmo que o conserto funcione;
4. a entrega mexer em `OP-626`, `OP-632`, `RC-T-159-r2` ou `T-161` para "arrumar o rotulo" antes
   de a decisao 1 existir. `OP-626` e o caso vivo que este item protege, nao o que ele conserta.

## Busca de duplicata

Buscado em 2026-09-07 com `node research/ferramentas/busca-literal.js buscar` (nunca
`grep -i -F` junto, por `OP-598`; nao ha binario `rg`), sobre `research/oportunidades`,
`research/zeladoria` e `research/revisoes`, pelos termos `em_tarefa` (78 hits, quase todos a
linha de front matter), `aponta para o passado` (0), `encerrar a oportunidade` (0),
`ninguem encerra` (0), `estado da oportunidade` (4), `revalida` (10), `transicao terminal` (4),
`ciclo nao fecha` (0), `fila aponta` (1). Mais `ls research/zeladoria/` inteiro (59 itens) e
`grep` por `oportunidade` nos nomes.

Vizinhas, e **nenhuma e duplicata**:

- **`OP-428`** (`aceita`) — *"entrega cita oportunidade pelo estado e nada revalida o estado na
  hora de escrever"*. Objeto **oposto pelo lado**: la o defeito e do **leitor**, que copia para
  a prosa de uma entrega um estado que envelheceu (`papel_alvo: revisor-critico`); aqui o
  defeito e da **maquina**, que nunca produz o estado novo. Consertar `OP-428` inteiro — obrigar
  toda entrega a revalidar o que cita — deixaria as 15 orfas exatamente onde estao, porque o
  valor revalidado continuaria sendo `em_tarefa`;
- **`Z-003`** (`resolvida`, alvo `research/ferramentas/oportunidades.js`) — *"encerrar
  oportunidade nao olha os pareceres bloqueantes que a citam"*. E sobre o que o ato de encerrar
  **confere quando alguem o executa**; aqui o problema e que ninguem e nada o executa;
- **`OP-477`** — *"a faixa de zelador nao tem transicao terminal"*. Mesma **forma** (entrada sem
  saida), outro objeto: a faixa da escada do despertar, nao a maquina de estados da oportunidade;
- **`OP-564`** (`em_tarefa`, `T-146:concluida` — ela mesma uma das 15) e **`OP-565`** tratam do
  degrau 12 do despertar servir tarefa bloqueada sem olhar se a causa caiu. Consomem o estado da
  OP; nao o escrevem;
- `research/revisoes/`: nenhum parecer aberto encontrado citando `planejar.js:376` ou o par
  `em_tarefa` + tarefa terminal.

### O que NAO se sustenta, e fica declarado

- **Um relato de integrador disse que `OP-577`/`T-141` era uma segunda instancia deste defeito.
  E falso, e foi conferido:** o carimbo de `## Decisao` de `OP-577` diz `T-158`, e
  `research/tarefas/T-158/tarefa.md` esta em `criada` — viva. `OP-577` esta `em_tarefa` com
  razao, e este item **nao** a conta como orfa. `T-141` cita `OP-577` no corpo, mas nao e a
  tarefa de origem dela;
- **`OP-577` traz um segundo achado que eu NAO investiguei.** O `.log.md` dela registra **dois**
  encaminhamentos do `planejar.js` no mesmo dia — linha 24, `T-001`; linha 27, `T-158` — e
  `T-001` esta `cancelada`. Nao sei se foi retomada de plano, colisao ou defeito de
  `planejar.js`, e **nao medi**. Fica anotado como coisa a olhar, nao como afirmacao;
- **As 9 `sem classificar` nao sao orfas, e nao sao negadas como orfas.** Os dois caminhos de
  vinculo que eu implementei nao as alcancam, so isso. Sao antigas (`OP-003` a `OP-015`, mais
  `OP-105`), provavelmente anteriores as duas convencoes. Um terceiro caminho — os eventos de
  tarefa, por exemplo — pode classifica-las; eu tentei os eventos e **descartei**, porque o
  campo `oportunidade:` que eles carregam (103 arquivos) registra a causa de **bloqueio** e nao
  a origem, entao usa-lo produziria vinculo falso;
- **O estado da tarefa foi lido da projecao `tarefa.md`, nao reduzido dos eventos.** Se alguma
  projecao estiver divergindo da cadeia, o rotulo dessa linha esta errado. `tarefas.js:966` tem
  o portao `PROJECTION_MISMATCH`, mas eu **nao o rodei** sobre as 163 tarefas;
- **Nao medi quantas das 389 `encerrada` foram fechadas com a tarefa ainda viva** — o defeito
  simetrico. Uma varredura simetrica e barata e nao foi feita nesta rodada;
- **Nao conferi se o roteamento de fila esta certo para este item.** `zelador.md` secao 2 manda
  achado que muda `research/ferramentas/` ou `research/governanca/` para a fila de zeladoria, e o
  conserto deste toca as duas; ele nasce como oportunidade por **ordem direta do dono** e porque
  `zelador.md` secao 5 manda promover o que muda norma ou exige decidir escopo. `rotaDoTitulo` de
  `oportunidades.js` nao o desviou porque o titulo nao nomeia arquivo com extensao — ou seja, o
  roteador **nao** endossou a escolha, so nao a viu. Quem triar pode discordar;
- **Nao registrei isto por `propor.js`, e a ordem citava essa ferramenta.** Conferido com
  `node research/ferramentas/propor.js --help`: ela escreve proposta na `outbox/` de uma tarefa
  (`--task-dir`) e quem cria de fato e outro ator ao `confirmar`. Nao ha tarefa minha nesta
  rodada e o zelador nao pode confirmar as proprias propostas, entao o registro sairia da rodada
  sem existir. Usei `oportunidades.js criar`, que e o comando que `zelador.md` secao 3 nomeia.

## Decisão

**Aceita pelo planejador em 2026-09-07.** Encaminhada para `T-167`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**ACEITA. Planejador `agente-3`, 2026-09-07.**

### Critério declarado — as seis perguntas da seção 2 de `planejador.md`

Conferidas por comando meu, não herdadas do enunciado.

1. **Os critérios ainda estão vivos diante da evidência já escrita?** *Parcialmente, e a
   fraqueza fica nomeada.* Reproduzi por conta própria:
   `git ls-files research/evidencias/oportunidade-em-tarefa-sem-desfecho.js` devolve o caminho
   (versionado, saída 0), e `node research/evidencias/oportunidade-em-tarefa-sem-desfecho.js`
   em 2026-09-07 (carimbo próprio `medido_em: 2026-09-07T15:43:08.066Z`) devolve **652**
   oportunidades — 389 `encerrada`, 132 `aceita`, 72 `aberta`, 31 `recusada`, 28 `em_tarefa` —
   e, das 28, **16 órfãs**, 3 vivas, 9 sem vínculo, sobre **165** tarefas lidas.
   **O número central do item já envelheceu no mesmo dia, e para cima:** o item registra 15
   órfãs e lista `OP-591` como VIVA com `T-148:em_conformidade`; hoje
   `research/tarefas/T-148/tarefa.md` linha 7 diz `estado_operacional: concluida`, e `OP-591`
   é a 16ª órfã. O critério de morte 1 **não dispara** (16 ≥ 10, e nenhuma das 15 listadas tem
   tarefa vinculada em estado não terminal): a faixa foi confirmada e subiu.
   **O corpus se moveu durante esta própria triagem, e o registro vai com as duas leituras.**
   Uma segunda execução do mesmo gerador, minutos depois, devolveu `total_oportunidades = 653`,
   `por_estado = {"encerrada":389,"em_tarefa":28,"aceita":132,"recusada":31,"aberta":73}`,
   `orfas = 16`, `tarefas_lidas = 166`. Mudaram só `aberta` (+1), o total (+1) e as tarefas
   lidas (+1), por escrita de outro ator na mesma janela. **As grandezas que carregam a decisão
   — 28 `em_tarefa`, 389 `encerrada` e 16 órfãs — não mudaram entre as duas leituras.**
   A fraqueza, declarada: o critério de morte 1, relido contra um gerador versionado,
   determinístico e com os 5 digests de `medido_em` **intactos** (`aferir` devolve
   `desatualizada: false`, 0 movidos, 0 sumidos), tem poder de falseamento quase nulo numa
   reexecução no mesmo dia — reproduzir não é validar. Quem sustenta o contrato é o
   **critério 2**, e só nos caminhos que o próprio item declara **não** ter rodado: o portão
   `PROJECTION_MISMATCH` (`research/ferramentas/tarefas.js:966`) sobre as 165 tarefas, e a
   varredura simétrica das 389 `encerrada` com tarefa ainda viva. A tarefa derivada é escopada
   nesses caminhos, e não na reexecução do gerador.
2. **Existe critério de morte?** Sim, quatro — e, atipicamente, já escritos no escopo da
   **tarefa** e não no da oportunidade ("A tarefa derivada **falha** se"). Herdá-los verbatim
   não inverte o sinal (a armadilha de `OP-226`), e por isso vão verbatim, como o dono pediu.
   Fica registrado o que eles são: **1 e 2 são medição; 3 e 4 são portão de conduta sobre a
   entrega**, não medição.
3. **O artefato existe ou é produzível?** Sim, e conferido: gerador versionado e intacto, mais
   652 documentos de oportunidade e 165 tarefas em disco.
4. **É duplicata?** Não. `planejar.triar` não recusa `OP-651` por duplicata, e **0 de 165**
   títulos de tarefa casam `\bOP-651\b`. Ver o achado abaixo: essa guarda é fraca por
   construção, e isso **não** muda a resposta hoje.
5. **O menor conserto já está nomeado?** **Não — e este é o único "não" estrutural.** Nomeá-lo
   exige escolher entre os três ganchos e entre os quatro estados-alvo, e isso é norma, isto é,
   do dono (`escalada-ao-dono.md` §1.1). A recusa que essa pergunta normalmente produz não se
   aplica porque **a tarefa que estou criando não é o conserto**: é medição, mais dossiê de
   decisão, mais especificação não aplicada, com teto de 15 minutos de tempo de parede
   declarado pelo próprio item. O custo que a pergunta 5 protege — tarefa exploratória cara —
   está capado no contrato.
6. **Cabe num ciclo?** Sim.

**Um "não" (pergunta 5), respondido por estreitamento de escopo, e nenhum segundo "não".** Duas
negativas bastariam para recusar; há uma.

### Motivo de aceitar, em vez de recusar ou deixar parado

`recusada` mataria um defeito real, reproduzido por comando meu, **vivo e crescendo dentro do
próprio dia** (15 → 16 entre o registro e esta triagem). E "deixar `aberta` esperando o dono"
não é saída: `research/governanca/protocolos/escalada-ao-dono.md` §2 diz, literalmente, que
*"aguardando o dono não é estado"* e que, na dúvida entre decidir e escalar, se **decide e se
registra**; a §4 do mesmo protocolo diz que o canal de pergunta ao dono **é a própria fila de
oportunidades**, e `OP-651` já está nela. O documento continua sendo o canal da decisão de
norma, com tarefa ou sem ela — criar a tarefa não a antecipa nem a substitui.

### Achado próprio desta triagem, que restringe o conserto e vai para o contrato

A guarda de duplicata de `planejar.triar` procura o id da oportunidade **no título da tarefa**,
e `tituloDeTarefa` monta o título a partir do texto **depois** do travessão — onde o id nunca
está. Medido: **18 de 165** títulos contêm algum `OP-NNN`, e todos por citação no corpo do
título ("filha de T-001, OP-..."), nenhum por ser a OP de origem. Logo **`estado: em_tarefa` é
hoje o único freio contra a recriação infinita da mesma tarefa** — exatamente o que o
comentário de `marcarEmTarefa` (`research/ferramentas/planejar.js:376`) diz que a marca existe
para impedir. Consequência para a pergunta 1 do item: **qualquer desfecho que mova a OP de
volta a `aceita` ou `aberta` reabre esse laço enquanto a guarda de duplicata não for
consertada** — isso é ordem de operações, não preferência, e é medição, não decisão de norma.

### Escopo da tarefa derivada

**Faz** — teto de **15 minutos de tempo de parede** para a parte de medição, conforme a seção
`## Orcamento` deste item, em máquina não quiescente:

1. reproduzir a faixa por caminho próprio, independente do gerador deste item;
2. rodar o portão `PROJECTION_MISMATCH` (`research/ferramentas/tarefas.js:966`) sobre as 165
   tarefas — o item declara não tê-lo rodado, e sem ele o rótulo de estado de tarefa em que
   toda a contagem se apoia não é confiável;
3. a varredura **simétrica** declarada e não feita: quantas das 389 `encerrada` foram fechadas
   com a tarefa ainda viva;
4. tentar um terceiro caminho de vínculo para as `sem classificar` que o campo `sem_vinculo` do
   gerador lista (`OP-003`, `OP-007`, `OP-008`, `OP-009`, `OP-010`, `OP-011`, `OP-012`,
   `OP-015`, `OP-105`), **sem** usar o campo `oportunidade:` dos eventos, que o item já
   descartou por registrar causa de bloqueio e não origem;
5. escrever o **dossiê de decisão** para o dono: para cada uma das três perguntas em aberto do
   item, as opções, o custo medido de cada uma e quantos documentos cada uma move — **sem
   escolher nenhuma**;
6. **especificar** o conserto sem aplicá-lo: qual gancho carrega o ato, o que acontece com
   tarefa `falhou` e com `cancelada` (que não são o mesmo caso de `concluida`), e um teste que
   falharia hoje. Especificação em texto; nada aplicado.

**Não faz:**

- **não decide** qual estado é o certo para oportunidade órfã — critério de morte 3: isso muda
  a seção 5 de `research/governanca/protocolos/oportunidades.md`, que é norma, e norma é do
  dono (`escalada-ao-dono.md` §1.1). A decisão de norma **não é da tarefa**;
- **não mexe** em `OP-626`, `OP-632`, `RC-T-159-r2` nem `T-161` — critério de morte 4;
- **não aplica** o conserto e **não move** o campo `estado` de oportunidade nenhuma;
- **não promove claim e não classifica** — a barra é `AGENTS.md` §2.5 e quem a atravessa é o
  `revisor-integrador`.

### Sobre o `papel_alvo: diretor`

**Triar isto é ato meu, e não do diretor.** `escalada-ao-dono.md` §2 traz uma tabela **fechada**
em que *"destino de oportunidade (`aceita`/`recusada`)"* é do `planejador`, e `DEC-004` §1 diz o
mesmo. `papel_alvo`, neste repositório, não roteia **quem tria**: roteia **o papel executor da
tarefa derivada** — mecanicamente, `planejar.js` o lê em
`role: options.papel || op.papel || "agente-cientifico"`. E "ir ao diretor sem tarefa" não é
uma saída disponível: a máquina de estados da seção 5 do protocolo não tem essa transição, e a
§2 da escalada proíbe inventar espera.

**Mas o roteamento declarado está errado, e eu o sobrescrevo com registro.**
`research/governanca/papeis/diretor.md` define o diretor como papel **por lab**, chamado quando
*"um lab está aberto e não tem tarefa viva"*, com postura de propor e extrapolar sobre o objeto
do lab, que escreve em `outbox/propostas.md` e **não executa `planejar.js`, `labs.js` nem
`oportunidades.js`**. Esta tarefa não tem lab, não é plano de pesquisa, e a decisão que o item
quer não é do diretor — é do dono. Servi-la ao diretor reproduz o modo de falha que o próprio
comentário de `planejar.js` nomeia (`OP-017`): quem a pegasse bloquearia por falta de
autoridade. Crio com `papel: agente-cientifico`, classe `plataforma` (por
`classeDaOportunidade`, tipo `defeito`). O **front matter do documento fica como está** —
corrigi-lo é reclassificação, não triagem — e a divergência fica registrada aqui em vez de
silenciosa.

O roteamento de **fila**, esse, está certo, ao contrário do que o item deixou em aberto:
`research/governanca/papeis/zelador.md` §5 diz que *item cujo conserto muda norma **sempre**
promove*, e o conserto deste muda norma. O item pertence à fila de oportunidades mesmo tocando
`research/ferramentas/`.

### Sobre a ironia: `OP-651` vira a próxima órfã

Enfrentada, e a resposta é **deixar acontecer, com a previsão registrada agora**.

Ao aceitar, `OP-651` vai a `em_tarefa` por `research/ferramentas/planejar.js:376`. Quando a
tarefa derivada chegar a estado terminal, nada a moverá — pelo próprio defeito que ela
descreve. **Correção de contagem:** já há **16** órfãs medidas hoje, não 15, então `OP-651`
será a **17ª**, não a 16ª.

Isso é **pré-registro, não acidente**, e é o teste mais barato do enunciado:

- se, depois de a tarefa derivada terminar, `OP-651` estiver `em_tarefa` apontando para tarefa
  em estado terminal, o enunciado ganha uma instância auto-observada, datada e **prevista antes
  de acontecer**;
- se ela **não** estiver, existe uma saída que este item afirma não existir — e isso é o
  **critério de morte 2** disparando, desfecho legítimo do item.

Fica explícito o que **não** se pode fazer com isso: encerrar ou reetiquetar `OP-651` à mão para
escapar da própria estatística seria o mesmo ato que o critério de morte 4 proíbe para `OP-626`.
A conferência da previsão é de quem ler a fila **depois** da tarefa — não é entrega da tarefa,
que termina antes da própria transição terminal e portanto não pode observá-la.

### O que eu NÃO conferi, e não estou afirmando

- **não rodei** o portão `PROJECTION_MISMATCH` sobre as 165 tarefas; o estado de tarefa que eu
  cito (`T-148: concluida`) foi lido da projeção `tarefa.md`, não reduzido dos eventos;
- **não fiz** a varredura simétrica das 389 `encerrada`;
- **não investiguei** o duplo encaminhamento de `OP-577` (`T-001` e `T-158` no mesmo dia) que o
  próprio item deixa anotado como não medido;
- **não rodei** `npm run research:preflight`, quebrado hoje por `OP-636`, de outro ator;
- **não julguei mérito** do defeito, **não classifiquei** nada e **não decidi** nenhuma das três
  perguntas de norma;
- **não li** o corpo de `OP-626`, `OP-632`, `RC-T-159-r2` nem `T-161`, de propósito.

## research/oportunidades/OP-651-nada-na-maquina-move-uma-oportunidade-de-em-tarefa-quando-a-.log.md

---
id: research.historico.oportunidades-op-651-nada-na-maquina-move-uma-oportunidade-de-em-tarefa-quando-a-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-651-nada-na-maquina-move-uma-oportunidade-de-em-tarefa-quando-a-.md
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# Histórico — OP-651-nada-na-maquina-move-uma-oportunidade-de-em-tarefa-quando-a-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-07 | sistema | T-159 (fechamento, por sub-zelador-1 no papel zelador, ordem do dono): OP-626 ficou em_tarefa apontando para T-159 concluida e nao pode ir a encerrada porque nada a resolveu | criacao | achado em T-159 (fechamento, por sub-zelador-1 no papel zelador, ordem do dono): OP-626 ficou em_tarefa apontando para T-159 concluida e nao pode ir a encerrada porque nada a resolveu: nada na maquina move uma oportunidade de em_tarefa quando a tarefa dela termina: 15 das 28 em_tarefa apontam para tarefa terminal, e o unico medidor que existe alcanca 1 delas e so escreve prosa | ca2f179e6f69 |
| 2 | 2026-09-07 | zelador | sub-zelador-1, ordem do dono ao fechar T-159 | extensao | corpo preenchido: enunciado falseavel, os tres escritores do campo estado medidos por grep, a faixa de 15 orfas medida pelo gerador research/evidencias/oportunidade-em-tarefa-sem-desfecho.js por dois caminhos de vinculo independentes, e a declaracao do que ficou sem classificar e sem conferir | cc5f6d590f86 |
| 3 | 2026-09-07 | zelador | oportunidades.js gravar-medicao --id OP-651 | extensao | medido_em gravado com os digests dos quatro arquivos de ferramenta que a afirmacao le e do gerador que produziu a faixa: sem isso a fila nao consegue dizer se a medicao envelheceu, e a coluna de evidencia ficaria em '—' na triagem | edb0fc21413f |
| 4 | 2026-09-07 | planejador | planejar.js | reclassificacao | aceita pelo planejador e encaminhada para T-167; sem esta marca a oportunidade voltaria a ser candidata na proxima rodada | eb33701d0654 |

## research/oportunidades/OP-003-duas-causas-distintas-para-o-mesmo-sobreajuste-de-w3.md

---
id: OP-003
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: em_tarefa
origem: inventario sato_tate, 05/ago
criado_em: 2026-08-10
atualizado_em: 2026-08-11
---

# OP-003 — duas causas distintas para o mesmo sobreajuste de W3

## Oportunidade

Dois documentos atribuem **causas materialmente diferentes** ao mesmo fato — a fórmula `W₃`
via ₃F₂/newforms ter sido sobreajuste.

| documento | causa declarada |
|---|---|
| `labs/sato_tate_vertical_cliques/DOSSIE_C6.md` §2 | overfitting estatístico: 34 features para 34 pontos, resíduo ≈ 0 "é álgebra linear", sem holdout nem LOOCV |
| `.../w3_langlands/hipoteses/H-002_genus2_a1_sum_governs_W3.md` | erro de grau polinomial (pool restrito a grau ≤3 para termo de ordem `O(p⁴)`) **e** espaço de Hecke multidimensional, via fórmula do traço de Arthur–Selberg |

O segundo é justamente o arquivo que o primeiro cita como registro do sobreajuste.

## Por que vale

As duas explicações não são equivalentes e implicam correções diferentes: uma manda mudar o
**protocolo de validação** (holdout, LOOCV, razão features/pontos); a outra manda mudar o
**espaço de busca** (grau do pool, dimensão de Hecke). Adotar a errada não conserta o
defeito e dá falsa sensação de conserto.

O piso de rigor para retratações é explícito: *uma retratação declara UMA causa*, e duas
causas materialmente distintas para o mesmo fato é defeito documental que se resolve
**antes** de a retratação contar como confirmada.

Custo real já pago por defeito idêntico: `R-06` tem `RETRACTIONS.md` dizendo "Fabricado"
(má conduta) e `brain/README.md` dizendo "contagem inválida por sobreposição CRT" (erro
honesto de código). Um acusa o autor, o outro acusa o código.

## Custo estimado

Baixo em execução, mas exige **decisão de mérito**: alguém com o contexto precisa dizer qual
causa é a real, ou se ambas operam e em que ordem. Não é conserto redacional.

## Busca de duplicata

Buscado por `W3`, `sobreajuste` e `overfitting` em `research/`: nenhuma ocorrência prévia.
`OP-002` trata de referência morta na mesma família de documentos, mas é outro defeito.

## Decisão

**Decidida em 11/ago pelo arquiteto, por delegação explícita do dono.**

Não decido qual causa é a real — não tenho como, e inventar uma seria pior que deixar em
aberto. O que decido é **como se decide**: as duas causas se separam por experimento, porque
implicam manipulações diferentes (reduzir features com os mesmos pontos × mudar o grau com
as mesmas features).

Encaminhada para **`T-012`**, com critério de morte declarado: se nenhuma das manipulações
alterar o sobreajuste de forma distinguível do nulo, as duas causas estão erradas — e esse é
o achado.

## research/oportunidades/OP-003-duas-causas-distintas-para-o-mesmo-sobreajuste-de-w3.log.md

---
id: research.historico.oportunidades-op-003-duas-causas-distintas-para-o-mesmo-sobreajuste-de-w3
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-003-duas-causas-distintas-para-o-mesmo-sobreajuste-de-w3.md
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Histórico — OP-003-duas-causas-distintas-para-o-mesmo-sobreajuste-de-w3.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-05 | arquiteto | inventario de migracao, 05/ago | criacao | dois documentos atribuem causas nao equivalentes ao mesmo sobreajuste, violando a regra de uma causa por retratacao | 36f6c58294ad |
| 2 | 2026-08-10 | arquiteto | correcao de datas, 10/ago | correcao | data corrigida de 2026-08-05 para 2026-08-10: os artefatos foram datados pela ultima atividade do loop legado em vez do relogio, e o gerador de claims expos a divergencia ao gravar a data real | 41407a085ad6 |
| 3 | 2026-08-11 | arquiteto | decisao das oportunidades abertas, por delegacao do dono | correcao | decisao registrada e estado atualizado; encaminhamento para tarefa ou encerramento por conserto estrutural | c110e598c9c2 |

## research/oportunidades/OP-007-c-020-confirmado-no-registro-sem-evidencia-que-sustente-qual.md

---
id: OP-007
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: em_tarefa
origem: auditoria de claims lote 1, 10/ago
criado_em: 2026-08-10
medido_em:
  - research/migracao/auditorias/claims-lote1-2026-08-10.md@7aa72e192549
atualizado_em: 2026-08-11
---

# OP-007 — C-020 confirmado no registro sem evidencia que sustente qualquer classificacao valida

## Oportunidade

`C-020` está no registro canônico como **CONFIRMED**, mas sua evidência declarada não
sustenta nenhuma combinação de classificação que o validador da camada nova aceite.

## Por que vale

A linha inteira do registro é:

```
| C-020 | Transição NP×CM: Lei Ressonador governa SAT→UNSAT | ✅ | 3 frentes unificadas | 15/mai |
```

**"3 frentes unificadas" é toda a evidência.** Sem script nomeado, sem escala, sem contagem,
sem controle. É leitura interpretativa de resultados de outras frentes, não medição própria.

O enunciado é uma hipótese mecanística falseável — algo *governa* uma transição —, logo o
tipo canônico correto é `hipotese_experimental`. Combinado com o status `CONFIRMED` do
registro, que `prepare-claim` mapeia para `confirmado_no_escopo`, e com o rigor que a
evidência sustenta (R1, no máximo), a combinação **quebra o validador**:

> `hipotese confirmada no escopo exige R3 ou R4` — `research/ferramentas/validar.js:126-130`

Não é problema de ferramenta: é a ferramenta funcionando. A regra existe exatamente para
impedir que hipótese sem evidência circule como confirmada.

**O que torna isto mais que um caso isolado:** durante a classificação, o tipo
`interpretacao` foi atribuído primeiro — e teria passado. O revisor adversarial mostrou que
essa escolha **contornava a guarda**. Ou seja, existe um caminho pelo qual um claim sem
evidência mensurável entra na camada nova sem disparar nada, se quem classificar escolher um
tipo que não tem regra condicional. A guarda depende de o tipo estar certo.

## Custo estimado

A correção não é técnica e não é do arquiteto. Três saídas, todas do dono:

1. **produzir evidência** que sustente R3 — medição própria, com script e escala, do que
   hoje é só "3 frentes unificadas";
2. **rebaixar o estado epistêmico** no registro legado, de confirmado para apoiado ou
   contestado, o que é ato de retratação parcial e segue o rito do §41;
3. **defender outro tipo de enunciado** — mas `interpretacao` não descreve o conteúdo, e
   escolher tipo pela guarda que ele evita é o defeito, não a saída.

Enquanto nenhuma acontecer, `C-020` fica fora da migração. Isso **não** o remove do registro
legado, que continua autoritativo.

## Busca de duplicata

Buscado por `C-020` e `Ressonador` em `research/`: aparece em
`research/migracao/auditorias/claims-lote1-2026-08-10.md` §4, que é a auditoria que originou
esta oportunidade. Nenhuma anterior. `OP-003` também trata de defeito no registro, mas é
sobre duas causas para uma retratação — assunto distinto.

Vale registrar um vizinho não-duplicado: `C-078` ("7 padrões **universais**" a partir de 5
primos) também não sustenta o piso R3, mas **passa** no validador porque
`resultado_computacional` não tem regra condicional. Ficou classificado em R1 e migrou. Se o
dono quiser varrer o registro por claims cuja evidência não sustenta o piso do §42, os dois
são os primeiros candidatos — mas essa varredura é decisão dele, não desta oportunidade.

## Decisão

**Decidida em 11/ago pelo arquiteto, por delegação explícita do dono.**

**Não é retratação e não é troca de tipo.** O enunciado nunca foi levantado — não há o que
derrubar; e escolher tipo pela guarda que ele evita é o defeito, não a saída.

Encaminhada para **`T-009`**: localizar o artefato das três frentes, ou propor rebaixamento
para `nao_testado` mantendo `hipotese_experimental`. Bloqueio ativo: `RC-C-020`, severidade
`bloqueante`.

## research/oportunidades/OP-007-c-020-confirmado-no-registro-sem-evidencia-que-sustente-qual.log.md

---
id: research.historico.oportunidades-op-007-c-020-confirmado-no-registro-sem-evidencia-que-sustente-qual
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-007-c-020-confirmado-no-registro-sem-evidencia-que-sustente-qual.md
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Histórico — OP-007-c-020-confirmado-no-registro-sem-evidencia-que-sustente-qual.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-10 | arquiteto | auditoria de claims lote 1, 10/ago | criacao | claim confirmado no registro cuja evidencia nao sustenta classificacao valida; achado pelo revisor adversarial do lote 1 | dda0fc29cc1f |
| 2 | 2026-08-11 | arquiteto | decisao das oportunidades abertas, por delegacao do dono | correcao | decisao registrada e estado atualizado; encaminhamento para tarefa ou encerramento por conserto estrutural | 2095da913a6c |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 04c5c3a7c260 |

## research/oportunidades/OP-008-c-041-cita-script-que-nao-alcanca-a-escala-que-o-claim-afirm.md

---
id: OP-008
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: em_tarefa
origem: revisao adversarial do lote 2 de claims, 11/ago
criado_em: 2026-08-11
medido_em:
  - research/evidencias/brain/C-041/evidencia.md@59fc02dc3da4
atualizado_em: 2026-08-11
---

# OP-008 — C-041 cita script que nao alcanca a escala que o claim afirma

## Oportunidade

O `C-041` afirma **0 violações em 50,8 milhões de primos** e cita como evidência
`frente_a_nicolas.cpp` — script que varre apenas até 10⁷, cerca de 620 mil primos. O número
de 50,8 milhões vem de outro script, **não mencionado na linha do claim**.

## Por que vale

Achado por auditoria de código durante a revisão adversarial da migração, não por leitura do
registro. O revisor foi ao fonte e encontrou:

- `frente_a_nicolas.cpp` — `LIMIT=10⁷`, ~620K primos. É o citado;
- `validacao_v2.cpp` — 10⁹, crivo segmentado independente. É o que produz 50.847.533 primos.
  **Não aparece na linha do claim.**

**O rigor sobrevive.** Existem de fato duas escalas independentes, o que sustenta R3 — mas
isso só ficou visível auditando o código, não a partir do que o registro declara. Quem
confiar no registro conclui que a evidência é 620K, e aí o número do enunciado fica sem
lastro.

É violação direta da regra de rastreabilidade: todo número nomeia o script que o gera e a
quantidade exata. Aqui o script nomeado **não gera** o número afirmado.

O caso é da mesma família do `OP-006` (veredito citando caminho morto), mas com uma
diferença que o agrava: lá a evidência existia e o caminho estava velho; aqui o caminho
está vivo e aponta para o **artefato errado**. Um leitor cuidadoso que abra
`frente_a_nicolas.cpp` encontra um programa que roda, produz resultado coerente, e mesmo
assim não sustenta o claim.

## Custo estimado

Baixo: acrescentar `validacao_v2.cpp` à evidência do `C-041`, deixando claro qual script
produz qual escala. Não altera rigor, estado nem enunciado — é correção de citação.

Vale o passo adjacente: varrer os demais claims em busca de citação de evidência que não
alcança a escala afirmada. Esta foi achada por acaso, ao investigar outra coisa.

## Busca de duplicata

Buscado por `C-041`, `Nicolas` e `frente_a_nicolas` em `research/`: aparece no dossiê
preparado `research/evidencias/brain/C-041/evidencia.md` e na auditoria do lote 2. Nenhuma
oportunidade anterior. `OP-006` é o vizinho mais próximo — também rastreabilidade — mas por
caminho extinto, não por artefato errado.

## Decisão

**Decidida em 11/ago pelo arquiteto, por delegação explícita do dono.**

Verificado nos dois fontes: `frente_a_nicolas.cpp` varre 10⁷; `validacao_v2.cpp` declara
`NIC_LIMIT = 10⁹`, e `π(10⁹) = 50.847.534` — **o número do claim está certo**, e vem do
script não citado.

Encaminhada para **`T-010`**. O conserto de `C-041` é uma linha; o que vale é a segunda
entrega: varredura dos 79 claims procurando o mesmo padrão. Corrigir um caso é barato;
fechar a classe é o que muda a confiabilidade. Parecer `RC-C-041`, severidade `maior` — não
bloqueia promoção, porque o enunciado se sustenta.

## research/oportunidades/OP-008-c-041-cita-script-que-nao-alcanca-a-escala-que-o-claim-afirm.log.md

---
id: research.historico.oportunidades-op-008-c-041-cita-script-que-nao-alcanca-a-escala-que-o-claim-afirm
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-008-c-041-cita-script-que-nao-alcanca-a-escala-que-o-claim-afirm.md
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# Histórico — OP-008-c-041-cita-script-que-nao-alcanca-a-escala-que-o-claim-afirm.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-11 | arquiteto | revisao adversarial do lote 2, 11/ago | criacao | script citado nao alcanca a escala afirmada pelo claim; achado por auditoria de codigo na revisao adversarial | 059628ab8867 |
| 2 | 2026-08-11 | arquiteto | decisao das oportunidades abertas, por delegacao do dono | correcao | decisao registrada e estado atualizado; encaminhamento para tarefa ou encerramento por conserto estrutural | b4c6590f4f9d |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 5531bac9b789 |

## research/oportunidades/OP-009-c-097-empacota-equivalencia-e-barreira-espectral-num-claim-s.md

---
id: OP-009
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: em_tarefa
origem: revisao adversarial do lote 2 de claims, 11/ago
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# OP-009 — C-097 empacota equivalencia e barreira espectral num claim so

## Oportunidade

O `C-097` afirma, numa linha só, **duas coisas distintas**: uma equivalência algébrica
(`𝒫_k ≡ f(A, A²,…, Aᵏ)`) **e** uma barreira espectral irremovível para SRGs cospectrais.
São enunciados diferentes, com evidências diferentes, e não podem receber um estado
epistemológico comum.

## Por que vale

Um claim é a unidade que recebe status, rigor e retratação. Empacotar dois enunciados num
só torna impossível responder perguntas básicas: se a barreira cair, o que acontece com a
equivalência? Se a equivalência for demonstrada e a barreira não, qual é o rigor da linha?

O efeito prático apareceu na classificação. O tipo `equivalencia` implica relação
demonstrada, mas a evidência disponível (um script e duas seções de um documento de teorema)
não sustenta demonstração, e o rigor honesto é R2. Ficou uma combinação internamente
incoerente: tipo que afirma prova, rigor que diz que não há.

Resolvido na migração classificando como `tese_argumentativa` — que descreve corretamente
uma afirmação sustentada por argumento e verificação parcial, sem alegar demonstração.
**Isso trata o sintoma, não a causa:** o claim continua sendo dois.

É o mesmo defeito de forma que o piso de rigor para retratações nomeia — *uma retratação
declara UMA causa* — aplicado ao lado da adição: **um claim declara UM enunciado**.

## Custo estimado

Baixo em execução, mas **não é ato de migração**. Dividir `C-097` em dois claims altera o
registro canônico e segue o rito de proposta com aprovação do dono. A migração não pode
fazê-lo, e por isso o documento migrou como está, com o defeito registrado aqui.

Se dividido, a numeração precisa preservar o histórico: `C-097` não pode ser renumerado, e
o segundo enunciado recebe ID novo com relação explícita ao original.

## Busca de duplicata

Buscado por `C-097`, `barreira espectral` e `equivalencia algebrica` em `research/`:
aparece no dossiê preparado e na auditoria do lote 2. Nenhuma oportunidade anterior sobre
claims que empacotam enunciados. `OP-003` trata de duas **causas** para uma retratação —
defeito irmão, do outro lado do registro.

## Decisão

**Decidida em 11/ago pelo arquiteto, por delegação explícita do dono.**

**Não é rebaixamento nem retratação: é divisão** — e só se a barreira for resultado próprio.
Encaminhada para **`T-011`**, que primeiro verifica em `TEOREMA_COMPLETUDE.md` §6/§8 se a
barreira é corolário da equivalência; se for, fecha sem dividir.

Fica registrado que a classificação atual como `tese_argumentativa`, feita na migração, é
paliativo — foi o único tipo que acomoda dois enunciados, e por isso mesmo é o que esconde o
defeito. Bloqueio ativo: `RC-C-097`, severidade `bloqueante`.

## research/oportunidades/OP-009-c-097-empacota-equivalencia-e-barreira-espectral-num-claim-s.log.md

---
id: research.historico.oportunidades-op-009-c-097-empacota-equivalencia-e-barreira-espectral-num-claim-s
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-009-c-097-empacota-equivalencia-e-barreira-espectral-num-claim-s.md
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# Histórico — OP-009-c-097-empacota-equivalencia-e-barreira-espectral-num-claim-s.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-11 | arquiteto | revisao adversarial do lote 2, 11/ago | criacao | claim empacota dois enunciados distintos, o que impede estado epistemologico coerente | 4ac3077df4b1 |
| 2 | 2026-08-11 | arquiteto | decisao das oportunidades abertas, por delegacao do dono | correcao | decisao registrada e estado atualizado; encaminhamento para tarefa ou encerramento por conserto estrutural | d942a4ba6f83 |

## research/oportunidades/OP-010-c-043-cita-como-evidencia-um-script-que-refuta-o-proprio-cla.md

---
id: OP-010
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: em_tarefa
origem: revisao adversarial do lote 3 de claims, 11/ago
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# OP-010 — C-043 cita como evidencia um script que refuta o proprio claim

## Oportunidade

O `C-043` afirma **`R_crivo = -0.034`** e está marcado `CONFIRMED`. A única evidência que
ele cita, `auditoria_r_crivo.cpp`, é uma auditoria que **conclui explicitamente que esse
número está errado**.

## Por que vale

Verificado por leitura direta de
`obsidian/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp`. O script:

1. toma os 10 pontos originais — todos negativos, de `-0.153` (x=10⁹) a `-0.048` (x=10¹⁸),
   subindo monotonicamente em direção a zero;
2. ajusta `R_crivo = L + a/ln(x)` e extrapola;
3. refaz o ajuste sem o outlier de 10⁹;
4. imprime, textualmente:

```
Limite x->inf: R_crivo -> %+.6f  <<< POSITIVO!
...
AMBOS contradizem 'R_crivo -> -0.034'
O relatório original tinha ERRO DE SINAL no limite!
```

Nenhuma das duas leituras salva o claim. Como **limite**, o ajuste dá valor positivo — o
oposto do sinal afirmado. Como **valor medido**, `-0.034` não corresponde a nenhum dos 10
pontos (o mais próximo é `-0.048`).

**Correção de 11/ago, ao reproduzir os ajustes:** a redação anterior desta seção dizia que
este era "o achado mais grave da migração" e que o script refutava o claim. **Refuta o
valor, e corrobora o sinal.** Refiz os dois ajustes fora do C++:

| ajuste | L (limite) | RMSE |
|---|---:|---:|
| 10 pontos | **+0,034148** | 0,0195 |
| 9 pontos (sem x=10⁹) | **−0,028887** | 0,00065 |

A conclusão impressa pela auditoria — *"AMBOS contradizem"* — **é falsa para o ajuste de 9
pontos**, que dá o mesmo sinal do claim e ~15% de diferença em magnitude. E o ajuste que
contradiz é o pior dos dois por 30× em RMSE, porque x=10⁹ é um outlier claro.

O que sobra, e continua grave: `|+0,034148| ≈ 0,034` com cinco casas de coincidência — o
número do claim é o limite do ajuste ruim, com o sinal invertido. Segue sendo defeito de
rastreabilidade, deixa de ser caso de retratação, e produz um defeito novo na própria
auditoria (`OP-015`).

O mecanismo provável, e ele importa para a correção: a auditoria foi feita, encontrou o erro
de sinal, e foi arquivada como evidência do claim **em vez de** disparar a correção. O
artefato que deveria ter corrigido o claim virou a citação que o sustenta.

## Custo estimado

A correção **não é de migração** — é decisão do dono sobre o registro canônico, com três
saídas:

1. **retratar** `C-043`, com a auditoria como artefato regenerável da retratação — ela já
   satisfaz o piso de retratação confirmada (script nomeado, comando, saída);
2. **corrigir o enunciado** para o que os dados sustentam: os valores medidos são negativos
   e crescentes, e o limite extrapolado é positivo — o que é uma afirmação diferente, e
   possivelmente mais interessante;
3. **contestar a auditoria**, se houver razão para crer que o ajuste linear em `1/ln(x)` é
   a forma errada de extrapolar. Nesse caso a contra-auditoria é que precisa de artefato.

A saída (1) é a mais barata e a que o piso de rigor já cobre. Nenhuma delas é ato de
migração, e por isso `C-043` ficou **fora** desta leva.

## Busca de duplicata

Buscado por `C-043`, `R_crivo` e `auditoria_r_crivo` em `research/`: aparece na auditoria do
lote 3 e nesta oportunidade. Nenhuma anterior. `OP-008` é o vizinho mais próximo — evidência
que não sustenta o número — mas lá o dado existia noutro script; aqui o script citado
**contradiz** o dado.

## Decisão

**Decidida em 11/ago pelo arquiteto, por delegação explícita do dono** ("decida da melhor
forma sobre as OP abertas").

**Não é retratação.** O sinal negativo sobrevive aos dados; retratar afirmaria que o
enunciado caiu, e ele não caiu — caiu o número. Ver `RC-C-043`, seção "O que não caiu".

Encaminhada para **`T-008`**, com duas entregas: reescrever o enunciado para o que os 10
pontos sustentam (rigor R2, exclusão do outlier declarada), e corrigir a conclusão da
auditoria. Bloqueio ativo: `RC-C-043`, severidade `bloqueante` — `C-043` não chega a
`migrada` enquanto o parecer estiver aberto.

## research/oportunidades/OP-010-c-043-cita-como-evidencia-um-script-que-refuta-o-proprio-cla.log.md

---
id: research.historico.oportunidades-op-010-c-043-cita-como-evidencia-um-script-que-refuta-o-proprio-cla
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-010-c-043-cita-como-evidencia-um-script-que-refuta-o-proprio-cla.md
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# Histórico — OP-010-c-043-cita-como-evidencia-um-script-que-refuta-o-proprio-cla.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-11 | arquiteto | revisao adversarial do lote 3, 11/ago | criacao | script citado como evidencia conclui textualmente que o numero do claim tem erro de sinal; achado por leitura de codigo na revisao adversarial | 9eae6d0cf0be |
| 2 | 2026-08-11 | arquiteto | decisao das oportunidades abertas, por delegacao do dono | correcao | decisao registrada e estado atualizado; encaminhamento para tarefa ou encerramento por conserto estrutural | 768b431aeacd |

## research/oportunidades/OP-011-10-das-13-retratacoes-nao-tem-claim-que-se-declare-retratado.md

---
id: OP-011
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: em_tarefa
origem: fase 1 do plano do brain, 11/ago
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# OP-011 — 10 das 13 retratacoes nao tem claim que se declare retratado por elas

## Oportunidade

O registro tem **13 retratações** e apenas **3 claims** com status `RETRACTED`. Dez
retratações não têm, do outro lado, nenhum claim que declare ter sido derrubado por elas.

## Por que vale

Medido ao construir `prepare-retraction`, que liga cada retratação aos claims a partir do
campo `retraction` do próprio registro — e não do operador. O grafo resultante:

| ligação declarada | |
|---|---|
| `C-004` ← `R-04` | ✅ |
| `C-034` ← `R-08` | ✅ |
| `C-046` ← `R-03` | ✅ |
| **órfãs** | `R-01`, `R-02`, `R-05`, `R-06`, `R-07`, `R-09`, `R-10`, `R-11`, `R-12`, `R-13` |

**A quebra não tem uma causa só, e isso é o ponto.** Pelo menos três categorias distintas
estão misturadas:

**(a) Órfã correta — a blindagem funcionou.** `R-13` retrata a fórmula "exata" de `c₅(Γ)`,
e o próprio registro anota que ela *"Nunca entrou no REGISTRY (blindagem §41 funcionou)"*.
Retratar algo que nunca foi admitido **deve** produzir órfã. Aqui a ausência de ligação é a
prova de que o gate segurou.

**(b) Órfã correta — não era claim.** `R-11` retrata *"Selberg Duplication deve ser submetido
ao arXiv isoladamente"* — decisão editorial, não afirmação sobre o objeto de estudo. Nunca
teve ID de claim porque não era um.

**(c) Órfã que é a pendência conhecida.** `R-09` e `R-10` tratam do estimador M₂, e a
evidência de `R-09` **nomeia `C-012`** — mas `C-012` não se declara retratado. Isso é
exatamente o item de `pendencias.md`: *"C-012/C-013 — alinhar linhas históricas às
retratações R-09/R-10 — bloqueada por revisão científica"*. O mesmo vale para `R-12`, cuja
pendência é *"C-044/R-12 — preservar retratação parcial por cláusula"*.

Sobram **`R-01`, `R-02`, `R-05`, `R-06`, `R-07`** sem explicação declarada em lugar nenhum.

## O que isto significa na prática

Um leitor que chegue por um claim **não descobre** que ele foi contestado, se a ligação não
existe. E um leitor que chegue pela retratação não sabe se a órfã é (a) blindagem que
funcionou, (b) não-era-claim, ou (c) ligação que faltou.

**As três se parecem no registro e significam coisas opostas.** A primeira é prova de rigor;
a terceira é defeito de rastreabilidade.

## Custo estimado

Baixo para classificar, e o trabalho já está meio feito: (a) e (b) somam 2 casos com
justificativa escrita no próprio registro, e (c) são 3 casos já nomeados em
`pendencias.md`. Restam **5** a investigar.

O conserto de (c) **não é migração**: alinhar `C-012`/`C-013`/`C-044` às suas retratações
altera o registro canônico e depende de revisão científica, que é o que `pendencias.md` já
diz estar bloqueado.

Para (a) e (b), a saída barata é **declarar a órfã como intencional** no documento da
retratação — o que a migração já permite, porque o campo de claims atingidos aceita "nenhum
claim aponta" e isso fica registrado.

## Busca de duplicata

Buscado por `retratacao`, `orfa` e `R-0` em `research/`: nenhuma oportunidade anterior sobre
o grafo de ligação. `OP-003` trata de duas causas para uma retratação — defeito de conteúdo,
não de ligação. `pendencias.md` cobre 3 dos 10 casos, sem quantificar o resto.

## Decisão

**Decidida em 11/ago pelo arquiteto, por delegação explícita do dono.**

Encaminhada para **`T-014`**, com a separação preservada: órfã por blindagem que funcionou e
órfã porque não era claim **são resultados corretos** e devem ser declaradas intencionais;
ligação que faltou é defeito. As duas primeiras se resolvem no documento da retratação; a
terceira **não se toca**, porque altera o registro canônico e `pendencias.md` já a registra
como bloqueada por revisão científica — e essa continua sendo a resposta certa.

Alvo principal: `R-01`, `R-02`, `R-05`, `R-06`, `R-07`, que não têm explicação declarada em
lugar nenhum.

## research/oportunidades/OP-011-10-das-13-retratacoes-nao-tem-claim-que-se-declare-retratado.log.md

---
id: research.historico.oportunidades-op-011-10-das-13-retratacoes-nao-tem-claim-que-se-declare-retratado
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-011-10-das-13-retratacoes-nao-tem-claim-que-se-declare-retratado.md
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# Histórico — OP-011-10-das-13-retratacoes-nao-tem-claim-que-se-declare-retratado.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-11 | arquiteto | fase 1 do plano do brain, 11/ago | criacao | grafo de ligacao entre retratacao e claim medido ao construir prepare-retraction; tres causas distintas se parecem no registro | aa317a1908f7 |
| 2 | 2026-08-11 | arquiteto | decisao das oportunidades abertas, por delegacao do dono | correcao | decisao registrada e estado atualizado; encaminhamento para tarefa ou encerramento por conserto estrutural | 5ad63898052b |

## research/oportunidades/OP-012-f-08-tem-7-claims-na-espinha-e-nenhum-documento-de-fronteira.md

---
id: OP-012
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: em_tarefa
origem: fase 3 do plano do brain, comparacao entre projecao da espinha e navegacao legada
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# OP-012 — F-08 tem 7 claims na espinha e nenhum documento de fronteira

## Oportunidade

F-08 e a unica fronteira definida no `REGISTRY.md` que **nao tem documento** em
`obsidian/brain/fronteiras/`.

## Por que vale

Medido na fase 3, comparando a projecao gerada so da espinha
(`research/projecoes/fronteiras.md`) com os documentos de navegacao do legado.

| | |
|---|---|
| definida no REGISTRY | `### F-08: Extensao Estrutural Kummer-Espectral`, linhas 67 e 199 |
| descrita na analise de 30/mai | secao propria, "EM FOCO (Generalizacao)" |
| documento em `fronteiras/` | **nenhum** — existem F-01 a F-07 e F-09 |
| claims apontando para ela | **10**: C-072, C-073, C-090, C-091, C-100, C-101, C-105 na espinha, mais C-092, C-093, C-094 fora da migracao |

Nao e caso de fronteira nova sem conteudo: dez claims a declaram como escopo, e duas outras
fontes a descrevem. O que falta e so o documento.

**O que se perde sem isso:** quem chega pela navegacao nao encontra F-08, e conclui que ela
nao existe. Os dez claims ficam alcancaveis apenas pelo REGISTRY, que e uma tabela — nao
diz o que a fronteira esta tentando estabelecer.

## Custo estimado

Baixo. O material para escrever o documento ja existe em tres lugares: o titulo e o escopo
no REGISTRY, a leitura de maturidade na analise de 30/mai, e os proprios dez claims.

O que **nao** e barato, e nao esta incluido aqui, e decidir o status da fronteira: isso e
juizo sobre a pesquisa, nao sobre a navegacao.

## Busca de duplicata

Buscado por `F-08` em `research/` e em `obsidian/brain/`: nenhuma oportunidade anterior.
`OP-013` trata de documentos de fronteira que existem mas estao defasados — aqui o
documento nao existe, o que tem causa e conserto diferentes.

## Decisão

**Decidida em 11/ago pelo arquiteto, por delegação explícita do dono.**

Dividida em duas partes, e uma delas já está resolvida:

- **a lista de claims de F-08** — resolvida por `research/projecoes/fronteiras.md`, gerada da
  espinha. A projeção mostra os 7 claims de F-08 que migraram, que é mais do que o documento
  ausente mostrava;
- **a prosa** — pergunta da fronteira e critério de encerramento. Isso a projeção não pode
  gerar, porque não está na espinha. Encaminhada para **`T-015`**.

Restrição registrada na tarefa: o documento **não** deve conter lista de claims mantida à
mão — seria recriar `OP-013` exatamente.

## research/oportunidades/OP-012-f-08-tem-7-claims-na-espinha-e-nenhum-documento-de-fronteira.log.md

---
id: research.historico.oportunidades-op-012-f-08-tem-7-claims-na-espinha-e-nenhum-documento-de-fronteira
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-012-f-08-tem-7-claims-na-espinha-e-nenhum-documento-de-fronteira.md
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# Histórico — OP-012-f-08-tem-7-claims-na-espinha-e-nenhum-documento-de-fronteira.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-11 | arquiteto | fase 3 do plano do brain | criacao | registra divergencia medida entre a projecao gerada da espinha e os documentos de navegacao legados | b704e13aa568 |
| 2 | 2026-08-11 | arquiteto | decisao das oportunidades abertas, por delegacao do dono | correcao | decisao registrada e estado atualizado; encaminhamento para tarefa ou encerramento por conserto estrutural | a47eb8423abe |
| 3 | undefined | arquiteto | conserto 1 — classe de defeito | extensao | classe_defeito atribuida no backfill das 9 vivas: F-08 tem 7 claims na espinha e nenhum documento de fronteira: duas representacoes do mesmo escopo que ninguem comparou | 66c82140e6a3 |

## research/oportunidades/OP-015-auditoria-conclui-que-ambos-os-ajustes-contradizem-o-claim-m.md

---
id: OP-015
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: em_tarefa
origem: parecer RC-C-043, ao reproduzir os dois ajustes fora do C++
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# OP-015 — auditoria conclui que ambos os ajustes contradizem o claim, mas so um contradiz

## Oportunidade

`auditoria_r_crivo.cpp` imprime que **ambos** os seus ajustes contradizem `R_crivo = -0.034`.
Só um contradiz — e é o pior dos dois.

## Por que vale

Achado ao reproduzir os dois ajustes fora do C++, com os dados do próprio fonte
(`Rc[]` e `xp[]`, linhas 63-64), ao emitir o parecer `RC-C-043`:

| ajuste | L (limite) | RMSE | contradiz -0,034? |
|---|---:|---:|:--:|
| 10 pontos | +0,034148 | 0,0195 | sim, no sinal |
| 9 pontos (sem x=10⁹) | **-0,028887** | **0,00065** | **não** |

O ajuste de 9 pontos dá o **mesmo sinal** do claim e ~15% de diferença em magnitude. O
script imprime `L2` corretamente — o defeito não está no cálculo, está na **linha de
conclusão** (linha 107): `AMBOS contradizem 'R_crivo -> -0.034'`.

**Por que isso é grave apesar de ser uma linha de `printf`:** a auditoria é o artefato que
tem autoridade para derrubar um claim. Quando ela resume os próprios números para além do
que eles dizem, o erro herda a autoridade. Um leitor que confie na conclusão retrata `C-043`
— e retratar seria errado, porque o sinal negativo sobrevive.

E o defeito é de uma classe específica: **o script está certo e o resumo do script está
errado.** Rodar o artefato não expõe isso; só comparar a saída com a conclusão expõe. É o
tipo de falha que a reprodutibilidade sozinha não pega.

## Custo estimado

Trivial para consertar: a linha 107 passa a distinguir os dois ajustes, e a linha 108 passa
a dizer onde o erro de sinal está (no ajuste de 10 pontos, cujo `|L|` coincide com o número
do claim em cinco casas).

O que vale mais que o conserto, e não está incluído: a auditoria também **não declara** que
excluir x=10⁹ é o que decide o sinal. Reportar os dois ajustes sem dizer qual é o defensável,
e por quê, deixa a conclusão a cargo de quem lê.

## Busca de duplicata

Buscado por `auditoria_r_crivo`, `AMBOS` e `ERRO DE SINAL` em `research/`: aparece em
`OP-010` e no parecer `RC-C-043`, ambos criados hoje. `OP-010` trata do claim; esta trata do
artefato que o audita. São entidades diferentes com consertos diferentes, e por isso não são
a mesma oportunidade — mas fecham juntas, na mesma tarefa.

## Decisão

**Decidida em 11/ago pelo arquiteto, por delegação explícita do dono.**

Encaminhada para **`T-008`**, junto com a reescrita de `C-043` — as duas entregas dependem
dos mesmos dois ajustes, e separá-las obrigaria a refazer a mesma reprodução duas vezes.

## research/oportunidades/OP-015-auditoria-conclui-que-ambos-os-ajustes-contradizem-o-claim-m.log.md

---
id: research.historico.oportunidades-op-015-auditoria-conclui-que-ambos-os-ajustes-contradizem-o-claim-m
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-015-auditoria-conclui-que-ambos-os-ajustes-contradizem-o-claim-m.md
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# Histórico — OP-015-auditoria-conclui-que-ambos-os-ajustes-contradizem-o-claim-m.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-11 | revisor-critico | parecer RC-C-043 | criacao | registra defeito na conclusao da auditoria, achado ao reproduzir os dois ajustes fora do C++ | 15fedd7fb031 |
| 2 | undefined | arquiteto | conserto 1 — classe de defeito | extensao | classe_defeito atribuida no backfill das 9 vivas: a auditoria conclui que ambos os ajustes contradizem o claim medindo menos do que a conclusao afirma | 72147294d8aa |

## research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md

---
id: OP-105
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: em_tarefa
origem: relatorio externo Discovery Harness 2026-08-15 trazido pelo dono; regeneracao local pelo arquiteto
papel_alvo: planejador
criado_em: 2026-08-15
medido_em:
  - research/evidencias/brain/C-081/evidencia.md@b16220c985ff
  - research/labs/ramsey-paley-clique/lab.md@2ed0c39a8483
atualizado_em: 2026-08-15
---

# OP-105 — C-081 registra 1,17 como medida de 95 primos mas o valor vem dos 5 primos de C-078 (p<=41); a medicao exata da mesma amostra da 1,5512 e o script citado nao computa a razao

## Oportunidade

`C-081` deve ser retratado: o número que ele registra é a média de **5** primos (`p ≤ 41`)
apresentada como média de **95** (`p ≤ 1201`), o script que ele cita como evidência não
calcula essa razão, e o rótulo *"consistente com ω = O(log p)"* é **falso por citação**.

## Por que vale

Medido em [[research/evidencias/externas/MED-C081-omega-exato-ate-1493.md]] — `ω(P_p)`
exato (branch and bound com poda por coloração, não heurística) para todo `p ≡ 1 mod 4` até
1493, 2,2 s, com três verificações independentes antes do uso.

**A célula do REGISTRY tem três defeitos, e são distintos:**

1. **A evidência não produz o número.** `complexity_analysis.js` usa 8 primos
   (`[13,17,29,37,41,53,61,73]`, linha 85) e mede tempo de swap. A razão `ω/ln p` não
   aparece no arquivo;
2. **O número existe, mas em outra amostra.** 1,17 é o padrão **P7** do `RESUMO.md`, isto é
   `C-078`, cuja evidência é `pattern_search.js` linha 147: `const PRIMES = [13,17,29,37,41]`.
   **Script executado em 2026-08-16:** a tabela P7 imprime `ω₀/ln(p)` para esses cinco primos,
   com a linha de `p=13` valendo literalmente **1,170** e a média das cinco valendo **1,1741**
   — as duas leituras do 1,17 moram na mesma tabela de 5 primos. `C-081` reescreveu o valor
   como se fosse medida de 95. Migração de escopo entre claims, sem nada que reconcilie a
   amostra;
3. **Sobre a amostra declarada o valor é outro, e não é constante:**

| quantidade | registrado | exato |
|---|:--:|:--:|
| média de `ω/ln p` (95 primos, `p ≤ 1201`) | 1,17 | **1,5512** |
| faixa | — | [1,0589 ; 1,9263] |
| 1ª metade (`p ≤ 557`) → 2ª (`p ≥ 569`) | constante | **1,4123 → 1,6872** |
| `ω(P_1201)` | ~8,3 | **13** |

Nenhum estimador natural dá 1,17: mediana 1,5729, mínimos quadrados pela origem 1,6007,
razão das médias 1,5794.

**O rótulo assintótico é falso por citação:** `{0,…,n(p)-1}` é clique de `P_p` (toda
diferença é menor que o menor não-resíduo, logo resíduo), então `ω(P_p) ≥ n(p)` — verificado
em 116 primos, zero violações. Com Graham–Ringrose (1990), `n(p) = Ω(log p·log log log p)`
para infinitos `p`, e portanto `ω/log p` é **ilimitado**. A conjectura que sobrevive intacta
é `ω(P_p) = O(polylog p)`.

**O que se perde ao não fazer:** o `REGISTRY` é a única fonte de verdade do projeto e a
linha de `C-081` sustenta, no §1, o próximo passo *"provar bound formal ω(P_p) = O(log p)"*
da `F-03` — uma tarefa para provar algo falso. O corte das metades cai em `p = 569`, a
fronteira exata até onde `C-076` declara verificação contra Bron-Kerbosch: a deriva mora
toda na metade que o `LAB-RAMSEY-PALEY-CLIQUE` já descrevia como *"saída do heurístico
contra si mesmo"*.

## Custo estimado

Baixo. A medição está feita e é regenerável em 2,2 s
(`research/evidencias/omega-paley-exato.c`). O que resta é rito: parecer de mérito de ator
distinto, conformidade, `R-14` na §3 do `REGISTRY`, substituição da tabela empírica pela
exata, e recertificação dos digests legados.

## Critério de morte

A tarefa derivada falha se qualquer uma valer:

- alguma execução de `complexity_analysis.js` produzir `ω₀/ln p ≈ 1,17` sobre 95 primos —
  isto é, se a evidência citada de fato sustentar a célula;
- a média exata de `ω/ln p` sobre `13 ≤ p ≤ 1201` cair em `[1,10 ; 1,25]` em qualquer
  implementação exata independente;
- `ω(P_1201) ≠ 13` em implementação exata independente.

## Busca de duplicata

Buscado em `research/` por `C-081`, `1.17`, `1,17`, `ω(P_p)`, `omega.*log p`. Encontrados e
verificados como distintos:

- `research/evidencias/brain/C-081/evidencia.md` — dossiê em fase `preparada`, transcreve o
  valor errado; é **alvo da correção**, não duplicata;
- `research/labs/ramsey-paley-clique/lab.md` — registra a fragilidade da amostra
  (*"os outros 46 são saída do heurístico contra si mesmo"*) mas **não** mede a razão nem
  aponta a origem do 1,17;
- `OP-033`, `OP-034`, `OP-053`, `OP-057` — incoerências do `REGISTRY`, nenhuma sobre `C-081`.

Nenhuma duplicata. Relacionadas nascidas do mesmo achado: [[research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md]] (estado do lab) e
[[research/oportunidades/OP-107-c6-do-lab-paley-reduzido-a-um-unico-lema-nomeado-momentos-to.md]] (c₆).

## Já feito na fonte, sob `AGENTS.md §2.4`

`§2.4` manda sinalizar número que não regenera e clarificar registro histórico com nota, sem
reescrever. Feito, e **só isso**: nota `⚠️` na célula de Evidência de `C-081` e no próximo
passo da `F-03`, apontando para esta oportunidade e para a medição. **A retratação não foi
executada** — é ato de superfície canônica e exige as quatro condições de `§2.5`, e aqui há
um ator só.

## Decisão

**aceita** — 2026-08-15, decisão direta do dono (Guilherme), em resposta à apresentação da
medição.

**Critério declarado:** o número registrado não regenera pela evidência que a própria célula
cita, e a amostra declarada (95 primos) não é a amostra medida (5 primos). Isso é defeito de
registro, não divergência de mérito — não há o que arbitrar, há o que corrigir. A medição que
sustenta a correção é regenerável em 2,2 s e passou por três verificações independentes antes
do uso (§Por que vale).

**Escopo da tarefa derivada:** escrever `R-14` na §3 do `REGISTRY`, substituir a tabela
empírica pela exata, e registrar como claim vivo `ω(P_p) = O(polylog p)`. O rito de
`AGENTS.md §2.5` vale integralmente: a nota `⚠️` já posta na fonte é sinalização de `§2.4` e
**não** é a retratação.

**Tarefa derivada: `T-052`** — criada em 2026-08-15 por ordem direta do dono, classe
`plataforma`, **prioridade 0**, furando o teto de 12 tarefas vivas. O planejador havia
colocado esta oportunidade em 29º de 29 candidatas com 0 vagas: `registro` é a última classe
de triagem, e a fila estava cheia. O dono decidiu que uma correção de registro já medida não
espera atrás de 21 itens de pesquisa e defeito. Precedente da mesma forma: `T-050`.

**O que o dono decidiu não fazer:** escrever a `R-14` por assinatura própria, sem parecer de
mérito. A opção foi oferecida e recusada — o portão vale para ele também.

## research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.log.md

---
id: research.historico.oportunidades-op-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# Histórico — OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-15 | sistema | relatorio externo Discovery Harness 2026-08-15 trazido pelo dono; regeneracao local pelo arquiteto | criacao | achado em relatorio externo Discovery Harness 2026-08-15 trazido pelo dono; regeneracao local pelo arquiteto: C-081 registra 1,17 como medida de 95 primos mas o valor vem dos 5 primos de C-078 (p<=41); a medicao exata da mesma amostra da 1,5512 e o script citado nao computa a razao | d84c0668b731 |
| 2 | 2026-08-15 | arquiteto | MED-C081-omega-exato-ate-1493 | extensao | corpo preenchido: medicao exata, precedencia verificada, criterio de morte e busca de duplicata | 704ded4bff90 |
| 3 | 2026-08-15 | arquiteto | preflight | correcao | wikilinks de OP-105/106/107 reescritos em caminho completo, exigencia do validador de links | 16064980b057 |
| 4 | 2026-08-15 | arquiteto | decisao do dono | reclassificacao | estado aberta -> aceita por decisao direta do dono em 2026-08-15, com criterio declarado; escopo da tarefa derivada e R-14 mais tabela exata | 616807df4a7c |
| 5 | 2026-08-16 | arquiteto | T-052 | reclassificacao | aceita -> em_tarefa: T-052 criada por ordem direta do dono, prioridade 0, furando o teto de 12 vivas | a862eddf65c5 |
| 6 | 2026-08-16 | arquiteto | pergunta de validacao do dono | extensao | proveniencia do 1,17 passa de inferida para executada: tabela P7 impressa pelo pattern_search.js | f0dc865d5671 |
| 7 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 8736cea7daae |
