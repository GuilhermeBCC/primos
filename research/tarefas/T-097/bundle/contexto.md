---
id: bundle:ac6ab29c-439e-46f5-a9fa-ef28caad7b8f:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:ac6ab29c-439e-46f5-a9fa-ef28caad7b8f
---

# Contexto — T-097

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
final, publicacao, alteracao de governanca protegida, escrita em `legacy/` e veto — a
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
- **escreve em `legacy/`**.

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
| SRC-BRAIN-REGISTRY | obsidian | | legado | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-04T00:00:00-03:00 |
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
| C-106 | obsidian | research/evidencias/brain/C-106/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:16.612Z |
| C-001 | obsidian | research/evidencias/brain/C-001/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:53.032Z |
| C-002 | obsidian | research/evidencias/brain/C-002/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:53.167Z |
| C-003 | obsidian | research/evidencias/brain/C-003/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:53.314Z |
| C-004 | obsidian | research/evidencias/brain/C-004/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:53.459Z |
| C-010 | obsidian | research/evidencias/brain/C-010/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:53.567Z |
| C-011 | obsidian | research/evidencias/brain/C-011/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:53.711Z |
| C-014 | obsidian | research/evidencias/brain/C-014/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:53.872Z |
| C-015 | obsidian | research/evidencias/brain/C-015/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:54.000Z |
| C-016 | obsidian | research/evidencias/brain/C-016/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:54.143Z |
| C-017 | obsidian | research/evidencias/brain/C-017/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:54.297Z |
| C-018 | obsidian | research/evidencias/brain/C-018/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:54.454Z |
| C-019 | obsidian | research/evidencias/brain/C-019/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:54.606Z |
| C-107 | obsidian | research/evidencias/brain/C-107/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:54.753Z |
| C-108 | obsidian | research/evidencias/brain/C-108/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:54.861Z |
| C-021 | obsidian | research/evidencias/brain/C-021/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:54.969Z |
| C-074 | obsidian | research/evidencias/brain/C-074/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:55.107Z |
| C-075 | obsidian | research/evidencias/brain/C-075/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:55.247Z |
| C-076 | obsidian | research/evidencias/brain/C-076/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:55.369Z |
| C-077 | obsidian | research/evidencias/brain/C-077/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:55.512Z |
| C-078 | obsidian | research/evidencias/brain/C-078/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:55.650Z |
| C-079 | obsidian | research/evidencias/brain/C-079/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:55.796Z |
| C-080 | obsidian | research/evidencias/brain/C-080/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:55.914Z |
| C-081 | obsidian | research/evidencias/brain/C-081/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:21.361Z |
| C-082 | obsidian | research/evidencias/brain/C-082/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:21.517Z |
| C-084 | obsidian | research/evidencias/brain/C-084/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:21.660Z |
| C-085 | obsidian | research/evidencias/brain/C-085/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:21.873Z |
| C-086 | obsidian | research/evidencias/brain/C-086/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:22.009Z |
| C-087 | obsidian | research/evidencias/brain/C-087/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:22.138Z |
| C-088 | obsidian | research/evidencias/brain/C-088/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:22.261Z |
| C-089 | obsidian | research/evidencias/brain/C-089/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:22.357Z |
| C-095 | obsidian | research/evidencias/brain/C-095/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:22.475Z |
| C-096 | obsidian | research/evidencias/brain/C-096/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:22.588Z |
| C-097 | obsidian | research/evidencias/brain/C-097/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:22.706Z |
| C-098 | obsidian | research/evidencias/brain/C-098/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:22.833Z |
| C-099 | obsidian | research/evidencias/brain/C-099/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:22.958Z |
| C-030 | obsidian | research/evidencias/brain/C-030/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:23.062Z |
| C-031 | obsidian | research/evidencias/brain/C-031/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:23.178Z |
| C-032 | obsidian | research/evidencias/brain/C-032/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:23.311Z |
| C-033 | obsidian | research/evidencias/brain/C-033/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:23.473Z |
| C-034 | obsidian | research/evidencias/brain/C-034/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:23.628Z |
| C-109 | obsidian | research/evidencias/brain/C-109/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:23.767Z |
| C-110 | obsidian | research/evidencias/brain/C-110/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:23.906Z |
| C-111 | obsidian | research/evidencias/brain/C-111/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:24.051Z |
| C-040 | obsidian | research/evidencias/brain/C-040/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:24.188Z |
| C-041 | obsidian | research/evidencias/brain/C-041/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:24.317Z |
| C-042 | obsidian | research/evidencias/brain/C-042/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:24.430Z |
| C-045 | obsidian | research/evidencias/brain/C-045/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:49.160Z |
| C-046 | obsidian | research/evidencias/brain/C-046/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:49.407Z |
| C-050 | obsidian | research/evidencias/brain/C-050/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:49.592Z |
| C-051 | obsidian | research/evidencias/brain/C-051/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:49.768Z |
| C-060 | obsidian | research/evidencias/brain/C-060/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:49.892Z |
| C-061 | obsidian | research/evidencias/brain/C-061/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:50.041Z |
| C-062 | obsidian | research/evidencias/brain/C-062/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:50.174Z |
| C-063 | obsidian | research/evidencias/brain/C-063/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:50.310Z |
| C-064 | obsidian | research/evidencias/brain/C-064/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:50.450Z |
| C-065 | obsidian | research/evidencias/brain/C-065/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:50.590Z |
| C-066 | obsidian | research/evidencias/brain/C-066/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:50.737Z |
| C-067 | obsidian | research/evidencias/brain/C-067/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:50.879Z |
| C-068 | obsidian | research/evidencias/brain/C-068/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:51.025Z |
| C-069 | obsidian | research/evidencias/brain/C-069/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:51.163Z |
| C-070 | obsidian | research/evidencias/brain/C-070/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:51.328Z |
| C-071 | obsidian | research/evidencias/brain/C-071/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:51.457Z |
| C-072 | obsidian | research/evidencias/brain/C-072/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:51.597Z |
| C-073 | obsidian | research/evidencias/brain/C-073/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:51.742Z |
| C-090 | obsidian | research/evidencias/brain/C-090/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:51.897Z |
| C-091 | obsidian | research/evidencias/brain/C-091/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:52.042Z |
| C-100 | obsidian | research/evidencias/brain/C-100/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:52.187Z |
| C-101 | obsidian | research/evidencias/brain/C-101/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:52.331Z |
| C-105 | obsidian | research/evidencias/brain/C-105/evidencia.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:52.476Z |
| R-01 | obsidian | research/evidencias/brain/R-01/retratacao.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T22:05:24.112Z |
| R-02 | obsidian | research/evidencias/brain/R-02/retratacao.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T22:05:24.241Z |
| R-03 | obsidian | research/evidencias/brain/R-03/retratacao.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T22:05:24.382Z |
| R-04 | obsidian | research/evidencias/brain/R-04/retratacao.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T22:05:24.544Z |
| R-05 | obsidian | research/evidencias/brain/R-05/retratacao.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T22:05:24.689Z |
| R-06 | obsidian | research/evidencias/brain/R-06/retratacao.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T22:05:24.818Z |
| R-07 | obsidian | research/evidencias/brain/R-07/retratacao.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T22:05:24.965Z |
| R-11 | obsidian | research/evidencias/brain/R-11/retratacao.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T22:05:25.115Z |
| R-08 | obsidian | research/evidencias/brain/R-08/retratacao.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T22:05:25.254Z |
| R-09 | obsidian | research/evidencias/brain/R-09/retratacao.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T22:05:25.386Z |
| R-10 | obsidian | research/evidencias/brain/R-10/retratacao.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T22:05:25.495Z |
| R-12 | obsidian | research/evidencias/brain/R-12/retratacao.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T22:05:25.648Z |
| R-13 | obsidian | research/evidencias/brain/R-13/retratacao.md | preparada | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T22:05:25.782Z |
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

## legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp

// m2_ec_logdetrend.cpp — OP-011: Detrending Logarítmico M₂ EC
// Insight: drift de Σa_p/√p é C·log(X), NÃO μ·π(X)
// Para L(E,s) rank 0: -L'/L tem polo → drift ~ C·log(X)
// 
// 3 modos de detrend:
//   RAW:  S = Σ a_p/√p
//   LIN:  S - μ·π(X)                    (antigo, impreciso)
//   LOG:  S - C·log(X)                  (correto pela teoria)
//   LOGFIT: S - (A·log(X) + B)          (fit adaptativo)
//
// g++ -O3 -march=native -std=c++17 -o m2log m2_ec_logdetrend.cpp -lm
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
#include <chrono>
using namespace std;
using i64 = long long;

i64 mulmod(i64 a,i64 b,i64 m){return(__int128)a*b%m;}
i64 powmod(i64 b,i64 e,i64 m){i64 r=1;b%=m;if(b<0)b+=m;while(e>0){if(e&1)r=mulmod(r,b,m);b=mulmod(b,b,m);e>>=1;}return r;}
i64 modinv(i64 a,i64 m){return powmod(a,m-2,m);}

// Cornacchia: p = s² + st + t², O(log p)
bool cornacchia(i64 p, int &s_out, int &t_out) {
    if(p==3){s_out=1;t_out=1;return true;}
    if(p==7){s_out=1;t_out=2;return true;}
    if(p%3!=1)return false;
    i64 g=2; while(powmod(g,(p-1)/2,p)!=p-1)g++;
    i64 w=powmod(g,(p-1)/3,p);
    i64 r=(2*w+1)%p; if(r<0)r+=p;
    if(mulmod(r,r,p)!=((p-3)%p+p)%p) r=p-r;
    i64 r0=r; if(r0>p)r0-=p;
    i64 a=p, b=r0;
    i64 lim=(i64)(sqrt((double)p)*1.16)+1;
    while(b>lim){i64 t=a%b;a=b;b=t;}
    for(int sign=0;sign<2;sign++){
        i64 bb=sign?a:b;
        for(int k=0;k<4;k++){
            i64 u=bb; if(k>=2)u=2*p-bb; if(k%2==1)u=p-bb;
            if(u<0||u>2*p)continue;
            i64 rem=4*p-u*u;
            if(rem<0||rem%3!=0)continue;
            i64 v2=rem/3;
            i64 v=(i64)round(sqrt((double)v2));
            if(v*v!=v2)continue;
            if((u-v)%2==0&&(u-v)>=0){
                s_out=(int)((u-v)/2); t_out=(int)v;
                if((i64)s_out*s_out+(i64)s_out*t_out+(i64)t_out*t_out==p)return true;
            }
            if((u+v)%2==0&&(u+v)>=0){
                s_out=(int)((u+v)/2); t_out=(int)v;
                if((i64)s_out*s_out+(i64)s_out*t_out+(i64)t_out*t_out==p)return true;
            }
            if((u-v)%2==0){
                int ss=(int)abs((u-v)/2),tt=(int)v;
                if((i64)ss*ss+(i64)ss*tt+(i64)tt*tt==p){s_out=min(ss,tt);t_out=max(ss,tt);return true;}
            }
        }
    }
    return false;
}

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
    Pt P=INF_P;
    for(i64 x=1;x<200;x++){
        i64 rhs=((mulmod(mulmod(x,x,p),x,p)+D)%p+p)%p;
        if(!rhs)continue;
        if(powmod(rhs,(p-1)/2,p)==1){
            i64 y; if(p%4==3)y=powmod(rhs,(p+1)/4,p);
            else{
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
    for(int i=0;i<6;i++){
        if(i>0&&(c[i]==c[0]||c[i]==-c[0]))continue;
        i64 N=p+1-c[i];
        if(smul(N,P,p).inf)return c[i];
    }
    return 0;
}

// Least-squares fit: y = A·x + B (x=log(X), y=S2)
struct LinFit { double A, B, R2; };
LinFit lsq_fit(const vector<double>& xs, const vector<double>& ys) {
    int n = xs.size();
    double sx=0,sy=0,sxx=0,sxy=0,syy=0;
    for(int i=0;i<n;i++){sx+=xs[i];sy+=ys[i];sxx+=xs[i]*xs[i];sxy+=xs[i]*ys[i];syy+=ys[i]*ys[i];}
    double d=n*sxx-sx*sx;
    double A=(n*sxy-sx*sy)/d, B=(sy*sxx-sx*sxy)/d;
    double ss_res=0,ss_tot=0; double ym=sy/n;
    for(int i=0;i<n;i++){double r=ys[i]-(A*xs[i]+B);ss_res+=r*r;ss_tot+=(ys[i]-ym)*(ys[i]-ym);}
    return {A, B, 1.0-ss_res/(ss_tot+1e-30)};
}

int main(){
    auto T0=chrono::high_resolution_clock::now();
    const i64 MAX_P=1000000000LL; // 10⁹ — mudar para 10'000'000'000LL para 10¹⁰
    printf("============================================================\n");
    printf("  OP-011: M2 EC DETRENDING LOGARITMICO\n");
    printf("  y^2 = x^3 + 7 (secp256k1) | Escala: %.0e\n", (double)MAX_P);
    printf("  Drift correto: C*log(X), NAO mu*pi(X)\n");
    printf("============================================================\n\n");

    // Segmented sieve setup
    i64 sqr=(i64)sqrt((double)MAX_P)+2;
    vector<bool> small_sieve(sqr+1,true);small_sieve[0]=small_sieve[1]=false;
    for(i64 i=2;i*i<=sqr;i++)if(small_sieve[i])for(i64 j=i*i;j<=sqr;j+=i)small_sieve[j]=false;
    vector<int> small_primes;
    for(i64 i=2;i<=sqr;i++)if(small_sieve[i])small_primes.push_back((int)i);
    printf("  Small primes: %d (up to %lld)\n",(int)small_primes.size(),(long long)sqr);

    // Sample targets (log-spaced)
    struct Sample { double X; double s2r; i64 pi_x; };
    vector<Sample> samples;
    vector<double> targets;
    for(int i=0;i<1200;i++){
        double e=log10(500.0)+(log10((double)MAX_P)-log10(500.0))*i/1199.0;
        targets.push_back(pow(10.0,e));
    }
    sort(targets.begin(),targets.end());
    int next_s=0;

    double S2=0;
    i64 total_p=0;

    // Small primes
    for(int p:small_primes){
        int ap=compute_ap_fast(p);
        S2+=ap/sqrt((double)p);
        total_p++;
        while(next_s<(int)targets.size()&&(double)p>=targets[next_s]){
            samples.push_back({(double)p, S2, total_p});
            next_s++;
        }
    }
    auto T1=chrono::high_resolution_clock::now();
    printf("  Small primes done: %lld, S2=%.2f (%.1fs)\n",total_p,S2,
           chrono::duration<double>(T1-T0).count());

    // Segmented sieve
    const i64 SEG=1<<20;
    vector<bool> seg(SEG);
    i64 seg_cnt=0;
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
            S2+=ap/sqrt((double)p);
            total_p++;
            while(next_s<(int)targets.size()&&(double)p>=targets[next_s]){
                samples.push_back({(double)p, S2, total_p});
                next_s++;
            }
        }
        seg_cnt++;
        if(seg_cnt%200==0){
            auto tn=chrono::high_resolution_clock::now();
            double pct=100.0*(double)hi/MAX_P;
            double elapsed=chrono::duration<double>(tn-T0).count();
            double eta=elapsed/pct*100.0-elapsed;
            fprintf(stderr,"  %.1f%% | %lld primos | S2=%.1f | %.0fs (ETA %.0fs)\n",
                    pct,total_p,S2,elapsed,eta);
        }
    }
    auto T2=chrono::high_resolution_clock::now();
    printf("\n  Total: %lld primos, S2=%.2f\n",total_p,S2);
    printf("  Tempo: %.1fs\n\n",chrono::duration<double>(T2-T0).count());

    // Deduplicate samples
    vector<Sample> us;
    for(int i=0;i<(int)samples.size();i++){
        if(i>0&&samples[i].X==samples[i-1].X)continue;
        us.push_back(samples[i]);
    }
    samples=us;
    printf("  %d amostras em [%.0f, %.0f]\n\n",(int)samples.size(),samples.front().X,samples.back().X);

    // === DETRENDING ===
    double mu = S2 / total_p;  // linear drift per prime
    printf("  mu_linear = %.8f\n", mu);

    // Fit S2 ~ A*log(X) + B via least squares
    vector<double> lxs, sys;
    for(auto&s:samples){lxs.push_back(log(s.X)); sys.push_back(s.s2r);}
    LinFit fit = lsq_fit(lxs, sys);
    printf("  Log fit: S2 ~ %.4f * ln(X) + (%.4f)  R2=%.6f\n", fit.A, fit.B, fit.R2);
    printf("  => C_log = %.4f\n\n", fit.A);

    // Build detrended series
    struct DSample { double X; double raw, lin, logg, logfit; };
    vector<DSample> ds;
    for(auto&s:samples){
        double raw = s.s2r;
        double lin = s.s2r - mu*(double)s.pi_x;
        double logg = s.s2r - fit.A*log(s.X);  // subtract C*ln(X) only
        double logfit = s.s2r - (fit.A*log(s.X) + fit.B);  // full fit
        ds.push_back({s.X, raw, lin, logg, logfit});
    }

    // === M₂ ANALYSIS ===
    struct Win{double lo,hi;const char*nm;};
    Win wins[]={{5e2,5e3,"[500,5K]"},{5e3,5e4,"[5K,50K]"},{5e4,5e5,"[50K,500K]"},
                {5e5,5e6,"[500K,5M]"},{5e6,5e7,"[5M,50M]"},{5e7,5e8,"[50M,500M]"},
                {5e8,1e9,"[500M,1G]"}};
    int NW=7;

    // Find theta for each method
    auto find_theta = [&](int mode) -> pair<double,double> {
        // mode: 0=raw, 1=lin, 2=log, 3=logfit
        double ba=0, bc=1e30;
        for(int ti=0;ti<4000;ti++){
            double alpha=-0.3+1.0*ti/3999.0;
            double mv[7]={};int cc[7]={};
            for(auto&s:ds){
                double val;
                switch(mode){case 0:val=s.raw;break;case 1:val=s.lin;break;
                             case 2:val=s.logg;break;default:val=s.logfit;}
                val=val*val/pow(s.X,2*alpha);
                for(int w=0;w<NW;w++)if(s.X>=wins[w].lo&&s.X<=wins[w].hi){mv[w]+=val;cc[w]++;}
            }
            double m=0;int vv=0;
            for(int w=0;w<NW;w++)if(cc[w]>0){mv[w]/=cc[w];m+=mv[w];vv++;}
            if(vv<4)continue;m/=vv;
            double d=0;for(int w=0;w<NW;w++)if(cc[w]>0)d+=(mv[w]-m)*(mv[w]-m);
            d=sqrt(d/vv)/(m+1e-30);
            if(d<bc){bc=d;ba=alpha;}
        }
        return {ba+0.5, bc};
    };

    auto [t_raw,cv_raw] = find_theta(0);
    auto [t_lin,cv_lin] = find_theta(1);
    auto [t_log,cv_log] = find_theta(2);
    auto [t_logfit,cv_logfit] = find_theta(3);

    printf("============================================================\n");
    printf("  RESULTADO: theta_EC por metodo de detrending\n");
    printf("============================================================\n");
    printf("  %-18s  theta     CV\n","Metodo");
    printf("  %-18s  %.4f    %.4f\n","RAW (nenhum)",t_raw,cv_raw);
    printf("  %-18s  %.4f    %.4f\n","LINEAR (mu*pi)",t_lin,cv_lin);
    printf("  %-18s  %.4f    %.4f\n","LOG (C*lnX)",t_log,cv_log);
    printf("  %-18s  %.4f    %.4f\n","LOGFIT (A*lnX+B)",t_logfit,cv_logfit);
    printf("  %-18s  %.4f    (referencia)\n\n","theta_Riemann",0.503);

    // Print M2 table for LOGFIT (the theoretically correct one)
    double alphas[]={0.00,0.10,0.20,0.30,0.40,0.50};
    int NA=6;
    printf("  M2 tabela — LOGFIT detrend:\n");
    printf("  %-12s","Janela");for(int i=0;i<NA;i++)printf(" a=%+.2f",alphas[i]);printf("  n\n");
    for(int wi=0;wi<NW;wi++){
        double M[6]={};int c=0;
        for(auto&s:ds){if(s.X<wins[wi].lo||s.X>wins[wi].hi)continue;
            for(int i=0;i<NA;i++)M[i]+=s.logfit*s.logfit/pow(s.X,2*alphas[i]);c++;}
        printf("  %-12s",wins[wi].nm);
        for(int i=0;i<NA;i++){if(c>0)M[i]/=c;printf(" %7.2f",M[i]);}
        printf(" %3d\n",c);
    }

    // Diagnostic: S2_logfit / X^alpha at sparse points
    double a_opt = t_logfit - 0.5;
    printf("\n  Diagnostico: S2_logfit / X^%.3f\n", a_opt);
    printf("  %-12s  %-10s  %-10s  %-10s  ratio\n","X","S2_raw","S2_logfit","S2lf/X^a");
    double px=0;
    for(auto&s:ds){
        if(s.X<px*2.5&&s.X>2000)continue;
        printf("  %12.0f  %10.2f  %10.2f  %10.4f\n",
               s.X, s.raw, s.logfit, s.logfit/pow(s.X,a_opt));
        px=s.X;
    }

    // Verdict
    printf("\n============================================================\n");
    if(fabs(t_logfit-0.5)<0.08){
        printf("  UNIVERSALIDADE GRH CONFIRMADA: theta_EC(logfit) ~ 0.5\n");
        printf("  Zeros de L(E,s) governam com mesmo expoente que zeta(s)\n");
    } else if(t_logfit<t_raw-0.1){
        printf("  PROGRESSO: logfit reduziu theta de %.3f -> %.3f\n",t_raw,t_logfit);
        printf("  Delta vs 0.5: %.3f (escalar para 10^10 pode fechar)\n",fabs(t_logfit-0.5));
    } else {
        printf("  DRIFT RESIDUAL: theta_logfit=%.3f ainda alto\n",t_logfit);
        printf("  Investigar drift de ordem superior\n");
    }
    printf("============================================================\n");
    printf("\nTempo total: %.1fs\n",chrono::duration<double>(chrono::high_resolution_clock::now()-T0).count());
    return 0;
}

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

## legacy/brain/fronteiras/F-02_curvas_elipticas.md

---
id: F-02
title: Curvas Elípticas & Complex Multiplication
status: madura
tags: [fronteira, confirmado, preprint, cm, secp256k1]
claims: [C-010, C-011, C-014, C-015]
retracted: [C-012, C-013]
pasta_legado: legado2/pesquisas/primos_curva_eliptica/
r3_date: 2026-05-17
---

#confirmado #retratado

# F-02: Curvas Elípticas & CM

## Status: ✅ MADURA — Motor Schoof funcional, M₂ portabilidade refutada

## Resultados Confirmados (R3 ✅)

- [[C-010]] Lei do Ressonador: (-D/q)=+1 → excesso ~1.80, (-D/q)=-1 → supressão ~0.69
- [[C-011]] K_crit(R)=4, K_crit(N)=3, Δ=1 universal (NP×CM transition)
- [[C-014]] Schoof puro O(log⁵p) — C++ nativo __int128, 0 fallback, bug ψ₄ corrigido
- [[C-015]] Sato-Tate: genéricas → semicírculo, CM → distorção. Validado 10¹⁰.

## Retratados (R3 ❌)

- ~~[[C-012]]~~ "Σa_p/√p é a soma correta para M₂ EC" — RETRATADO.
  Nenhuma das 3 normalizações testadas produz drift exato subtraível.
  O M₂ não transfere de ζ(s) para L(E,s) sem calcular zeros diretamente.
- ~~[[C-013]]~~ "θ_EC = 0.894 mede GRH" — RETRATADO.
  Valor reflete variância trivial de random walk, não estrutura espectral.

## Lição Metodológica Fundamental

O termômetro M₂ funciona para ζ(s) porque:
1. ψ(X) - X é um drift EXATO subtraível
2. O resíduo O(X^{1/2+ε}) é o sinal GRH direto

Para L(E,s), isso NÃO funciona porque:
1. A linha crítica é Re(s)=1, não 1/2
2. Não existe expressão fechada para o drift
3. As 3 somas testadas (Σa_p·log(p), Σa_p/√p, Σa_p·log(p)/p) todas
   medem ruído trivial, não estrutura dos zeros

**Para probar GRH em L(E,s):** calcular zeros diretamente via fórmula
explícita ou FFT sobre séries de Dirichlet.

## Descobertas Técnicas

1. **Motor Schoof C++**: 17ms/primo em 10¹⁰ (CM), 8ms/primo em 10⁵ (genérica)
2. **Bug ψ₄**: Coeficientes x⁴,x⁵ invertidos. Invisível quando a=0.
3. **Degenerescência p<200**: Schoof genérico trava. Fix: brute-force fallback.
4. **Lei do Ressonador**: Universal sobre 8 discriminantes, class number 1-4.
5. **Curva genérica (y²=x³+3x+5)**: 41.536 primos em 9min, Sato-Tate confirmado.

## Programas-Chave

| Programa | Status | Localização |
|----------|--------|-------------|
| `schoof_fast.cpp` | ✅ Produção | `labs/curvas_elipticas_schoof/codigo/` |
| `m2_generic_run.cpp` | ✅ 3 somas comparadas | `labs/curvas_elipticas_schoof/codigo/` |
| `bench_generic.cpp` | ✅ Benchmark CM vs gen | `labs/curvas_elipticas_schoof/codigo/` |
| `schoof.js` | ✅ Referência JS | `labs/curvas_elipticas_schoof/` |

## Próximos Passos (revistos pós-R3)

- [ ] Calcular zeros de L(E,s) diretamente para y²=x³+3x+5
- [ ] Verificar Re(ρ)=1 para os primeiros N zeros
- [ ] Submeter preprint CM Resonance (Lei do Ressonador é sólida)
- [ ] ~~M₂ com detrend logarítmico~~ → abordagem abandonada

## research/tarefas/T-094/outbox/resultado.md

---
id: T-094:resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-094
ator: agente-1
estado_execucao: falhou
rigor_alcancado: R2
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# T-094 — resultado

## 0. Resposta em uma linha

**O criterio de morte disparou.** `ambas - baseline` refinado a 10⁷ vale **`-3.050803e-3`** —
sinal oposto e magnitude `4.6x` a dos dois pontos existentes —, caindo `3.539792e-3` **abaixo**
do piso da faixa pre-registrada `[4.889895e-4, 6.738792e-4]`. A separacao **nao e monotona na
escala**, e a leitura de `OP-332` como decaimento esta errada na raiz, exatamente como a
justificativa verbatim do criterio previa.

## 1. Classificacao da execucao

| campo | valor |
|---|---|
| estado de execucao | **`falhou`** — no sentido de `agente-cientifico.md` §8: a execucao **nao** satisfez o criterio pre-registrado |
| motivo | criterio de morte disparado (§3) |
| rigor alcancado | R2 |
| o que **nao** significa | nao e `erro`: as quatro corridas de 10⁷ passaram no ground truth, nos dois controles de nulidade e na bit-identidade a montante. A medicao vale; o que morreu foi a hipotese de decaimento monotono |
| quem julga | o merito e do `revisor-critico`; nada aqui foi promovido a claim |

## 2. Ambiente, e as corridas que rodaram

Windows 11 Home 10.0.26200, 12 nucleos, `g++.exe (MinGW-W64 x86_64-ucrt-posix-seh, built by
Brecht Sanders, r7) 15.2.0` (comando: `g++ --version | head -1`). Linha de compilacao do
cabecalho do proprio fonte (`m2_ec_logdetrend.cpp:11`):
`g++ -O3 -march=native -std=c++17 -o m2log m2_ec_logdetrend.cpp -lm`.

`sha256` do fonte congelado, conferido pelo passo 1 do script antes de cada bloco de corridas
(comando: `sha256sum` dentro de `outbox/codigo/medir-terceira-escala.sh`):
`bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a` — bate com o digest
declarado no bundle e com `prova-contexto.md:52`. O mesmo digest esta no topo de cada uma das
oito saidas, ao lado do `sha256` da copia editada que produziu aquela saida.

| escala | variantes rodadas | por que |
|---|---|---|
| 10⁶ | `baseline`, `ambas` | **controle de reproducao** contra `T-093` §12 — nao pedido pelo bundle, acrescentado por `agente-cientifico.md` §5 (resultado surpreendente manda verificar erro de implementacao antes de documentar). §4 |
| 10⁷ | `baseline`, `grade`, `amostras`, `ambas` | o quadro 2x2 do criterio |
| 10⁸ | `baseline`, `ambas` | o quarto ponto, **fora do criterio**. §9 |

Ordem de passos: `outbox/codigo/medir-terceira-escala.sh`, reescrita de `T-093:resultado` §2
conforme o bundle. O patch esta em `outbox/codigo/find_theta_refinado.patch`, extraido do bloco
`diff` do proprio `bundle/instrucoes.md` por `awk` sobre as cercas de codigo — **nao transcrito
a mao**, para nao introduzir erro de copia. O `patch` aplicou limpo nas oito compilacoes; nao
foi preciso reproduzir edicao alguma a mao.

Os passos 3, 6 e 7 do script (grep de verificacao do patch e de cada `sed`, **nos dois
sentidos** — constante nova presente **e** constante antiga ausente) passaram em todas as
variantes.

## 3. O veredito do criterio de morte

Criterio pre-registrado pelo bundle, **antes** de qualquer corrida, na leitura de
monotonicidade:

> A tarefa **morre** se `ambas - baseline` refinado a **10⁷** cair fora da faixa
> `[4.889895e-4, 6.738792e-4]`.

**Medido:**

| quantidade | valor | fonte |
|---|---|---|
| `theta_ref(baseline)` a 10⁷ | `0.966684837411` | `tabelas/saida_baseline_1e7.txt`, linha `REFINO LINEAR` (`alpha_refinado = 0.466684837411`, mais `0.5`) |
| `theta_ref(ambas)` a 10⁷ | `0.963634034457` | `tabelas/saida_ambas_1e7.txt`, linha `REFINO LINEAR` (`alpha_refinado = 0.463634034457`, mais `0.5`) |
| **`ambas - baseline` a 10⁷** | **`-3.050802954e-3`** | diferenca das duas linhas acima |
| faixa pre-registrada | `[4.889895e-4, 6.738792e-4]` | `bundle/instrucoes.md` |
| dentro da faixa? | **nao** | |
| folga abaixo do piso | `3.539792e-3`, isto e `354x` a tolerancia `1e-5` | `4.889895e-4 - (-3.050802954e-3)` |

**O criterio de morte DISPAROU.**

**A ambiguidade da letra (`OP-342`) nao decidiu nada aqui, e isso e conferivel.** As duas
convencoes de interpolacao diferem por `5.348e-5` a 10⁷; o valor medido esta a `3.66e-3` e
`3.71e-3` das duas retas (§8). Sob a leitura 1 (monotonicidade, a pre-registrada) o criterio
dispara; sob a leitura 2 (reta), com qualquer das duas convencoes, tambem dispara — por `366x`
e `371x` a tolerancia. **As duas leituras concordam**, e o veredito nao depende da escolha.
Isso nao resolve `OP-342`, que segue sendo defeito real do enunciado; so registra que nesta
tarefa ele nao mudou o resultado.

## 4. Ground truth e o controle de reproducao — antes de qualquer `theta` ser lido

**Contagem de primos, lida da linha `Total:` de cada saida:**

| escala | esperado | medido | corridas |
|---|---|---|---|
| 10⁶ | `78498` | **`78498`** | `baseline`, `ambas` |
| 10⁷ | `664579` | **`664579`** | `baseline`, `grade`, `amostras`, `ambas` — as quatro |
| 10⁸ | `5761455` | **`5761455`** | `baseline`, `ambas` |

Confere nas oito corridas. Nenhuma corrida foi descartada.

**Controle de reproducao a 10⁶ — nao pedido pelo bundle, e e o controle mais forte deste
relatorio.** O resultado de 10⁷ e surpreendente (§12), e `agente-cientifico.md` §5 manda
verificar erro de implementacao **antes** de documentar. Rodei a cadeia inteira — mesmo fonte
congelado, mesmo patch, mesmos `sed`, mesma linha de compilacao — a 10⁶, onde existe alvo
publicado:

| quantidade | `T-093` §12 (alvo) | medido por T-094 | acordo |
|---|---|---|---|
| `theta_ref(baseline)` a 10⁶ | `0.914918165457` | `0.914918165457` | **12 digitos, exato** |
| `theta_ref(ambas)` a 10⁶ | `0.915582044617` | `0.915582044617` | **12 digitos, exato** |
| `ambas - baseline` a 10⁶ | `+6.638792e-4` | `+6.638792e-4` | exato |
| topo do intervalo amostrado (`baseline`) | `993683` | `993683` | exato |
| `vv` a 10⁶ | 4 | **4** | confere |
| curvatura `c` a 10⁶ | `2.76e+1` (`T-093` §13 item 4) | `2.760845e+1` | confere a 3 algarismos |

Fonte do medido: linhas `REFINO LINEAR`, `Total:` e `amostras em` das saidas de 10⁶.
**Essas duas saidas nao estao anexadas porque a allowlist da outbox nao as autoriza**
(`bundle/outbox/MANIFESTO.md` lista `*_1e7` e `*_1e8` e nenhum `*_1e6`); os numeros acima sao
reproduziveis por `medir-terceira-escala.sh 1000000 1e6 baseline ambas`.

**Leitura:** a cadeia patch/`sed`/compilacao reproduz uma medicao publicada ate o ultimo digito.
Erro de implementacao na cadeia esta descartado como explicacao do resultado de 10⁷.

## 5. Os quatro `theta` refinados a 10⁷, por variante

Todos com 12 casas, cada um lido da linha `REFINO <modo>` da saida nomeada (`alpha_refinado`,
mais `0.5`).

**`baseline`** — `tabelas/saida_baseline_1e7.txt`:

| modo | linha da saida | `alpha_refinado` | `theta_ref` | estado |
|---|---|---|---|---|
| RAW | `REFINO RAW` | `0.700000000000` | `1.200000000000` | **`SATURADO-NAO-REFINADO`** |
| LINEAR | `REFINO LINEAR` | `0.466684837411` | `0.966684837411` | refinado, 60 iters |
| LOG | `REFINO LOG` | `0.047925915559` | `0.547925915559` | refinado, 60 iters |
| LOGFIT | `REFINO LOGFIT` | `0.152394818948` | `0.652394818948` | refinado, 60 iters |

**`grade`** — `tabelas/saida_grade_1e7.txt`:

| modo | `alpha_refinado` | `theta_ref` | estado |
|---|---|---|---|
| RAW | `0.600000000000` | `1.100000000000` | **`SATURADO-NAO-REFINADO`** |
| LINEAR | `0.466684832953` | `0.966684832953` | refinado, 60 iters |
| LOG | `0.047925914897` | `0.547925914897` | refinado, 60 iters |
| LOGFIT | `0.152394818932` | `0.652394818932` | refinado, 60 iters |

**`amostras`** — `tabelas/saida_amostras_1e7.txt`:

| modo | `alpha_refinado` | `theta_ref` | estado |
|---|---|---|---|
| RAW | `0.700000000000` | `1.200000000000` | **`SATURADO-NAO-REFINADO`** |
| LINEAR | `0.463634031494` | `0.963634031494` | refinado, 60 iters |
| LOG | `0.048391817126` | `0.548391817126` | refinado, 60 iters |
| LOGFIT | `0.155568032591` | `0.655568032591` | refinado, 60 iters |

**`ambas`** — `tabelas/saida_ambas_1e7.txt`:

| modo | `alpha_refinado` | `theta_ref` | estado |
|---|---|---|---|
| RAW | `0.600000000000` | `1.100000000000` | **`SATURADO-NAO-REFINADO`** |
| LINEAR | `0.463634034457` | `0.963634034457` | refinado, 60 iters |
| LOG | `0.048391815528` | `0.548391815528` | refinado, 60 iters |
| LOGFIT | `0.155568032435` | `0.655568032435` | refinado, 60 iters |

**RAW saturou nas quatro corridas, como o bundle previu** (fronteira 3). `1.200` e o teto da
grade larga (`-0.3+1.0`, mais `0.5`) e `1.100` o da grade estreita (`-0.2+0.8`, mais `0.5`):
os dois sao teto de grade, nao medicao, e o refinador nao inventou digito. **O comportamento
de saturacao a 10⁷ e identico ao de 10⁶ e ao de 10⁸** — mesmos dois valores, mesma marca,
`iters = 0` nas oito corridas. Nada mudou na escala nova; material para `T-089` registrado em
`outbox/propostas.md`, sem oportunidade nova.

**`LOG` e `LOGFIT` sao contexto** (fronteira 4). Reportados acima; nenhuma conclusao.

## 6. Os dois controles de nulidade a 10⁷ — medidos na escala nova

**Bit-identidade a montante, por `diff`.** Extrai de cada saida o bloco do cabecalho ate
`RESULTADO: theta_EC` mais a tabela `M2` inteira, e removi a linha `Tempo:` (relogio de parede,
nao dado). Comandos: `sed -n '/OP-011/,/RESULTADO: theta_EC/p'` e
`sed -n '/M2 tabela/,/\[500M,1G\]/p'`, depois `grep -v` da linha `Tempo:` e `diff -q`.

| par | resultado do `diff` | esperado |
|---|---|---|
| `baseline` vs `grade` | **identico** — `diff -q` sem saida | identico: as duas so diferem na grade de busca em `alpha`, usada depois de `ds` estar pronto |
| `amostras` vs `ambas` | **identico** — `diff -q` sem saida | identico, mesmo motivo |
| `baseline` vs `amostras` (sanidade) | **difere**: `1162 amostras em [503, 9917759]` contra `978 amostras em [503, 9901379]` | tem de diferir: a troca B muda o conjunto amostrado |

O par de sanidade importa: sem ele, "identico" poderia significar que as trocas nao pegaram.

**Efeito nulo — grades de busca diferentes sobre dados bit-identicos:**

| par | separacao dos `theta_ref` | limiar | veredito |
|---|---|---|---|
| `baseline` vs `grade` | **`4.458e-9`** | `1e-6` | passa, por `224x` |
| `amostras` vs `ambas` | **`2.963e-9`** | `1e-6` | passa, por `337x` |

Ambos abaixo de `1e-6`, e ambos da ordem da resolucao derivada da curvatura (`~2.9e-9`, §7) —
isto e, os dois nulos sao **compativeis com zero dentro do instrumento**. Comparacao com as
escalas ja medidas: `1.679e-9` e `3.720e-10` a 10⁹, `3.997e-9` a 10⁶ (`T-093` §12).
**O refinador funciona a 10⁷**, e o produto de §3 pode ser lido.

Estas sao **duas** separacoes entre pares bit-identicos, e nao tres: `RC-T-093` Achado 2 provou
que a terceira linha e a soma exata das duas primeiras. Nao a conto como medicao independente,
e nao apresento "residuo de nao-aditividade" como confirmacao por medicao direta.

## 7. A barra de erro — derivada da curvatura, **nao** da largura do bracket

**A largura final do bracket e `1.110223e-16` nas quatro corridas de 10⁷** (linhas
`REFINO LINEAR`, coluna `bracket_final`). Ela e epsilon do `double`, e **nao e a barra de
erro** — e o defeito que `OP-339` registra e que este resultado nao repete. Vale como
diagnostico de que a secao aurea rodou (`iters = 60`, `estado = refinado`), e de mais nada.
`OP-340` (60 iteracoes sem criterio de parada) foi herdada sem conserto, por instrucao do
bundle, para manter comparabilidade com `T-093`.

**Receita da barra de erro, com a janela fixa em `alpha` (`RC-T-093` Achado 1).** Ajustei
`CV = c*u^2 + b*u + a0`, com `u = alpha - alpha_ref`, por minimos quadrados sobre os pontos da
curva densa com **`|alpha - alpha_ref| <= 5.0e-4`** — janela fixa **em `alpha`**, e nao em
numero de pontos, precisamente porque o passo da grade difere entre variantes
(`2.500625156289e-04` em `baseline`, `2.667555851951e-04` em `ambas`) e uma janela contada em
pontos seria uma janela diferente em cada uma. `5.0e-4` cabe dentro do raio da curva densa nas
duas (3 passos valem `7.50e-4` e `8.00e-4`), com folga.

Resolucao esperada `sqrt(delta/c)`, com `delta = eps*CV_min` e `eps = 2.220446049250313e-16`.

**Comando.** O script nao esta anexado porque a allowlist da outbox nao autoriza
`codigo/curvatura.js`; gravar o bloco abaixo como `curvatura.js` e rodar
`node curvatura.js <saida.txt> <alpha_ref> 5.0e-4`:

```js
const fs=require('fs');
const [f,aref,hw]=[process.argv[2],parseFloat(process.argv[3]),parseFloat(process.argv[4])];
const pts=fs.readFileSync(f,'utf8').split(/\r?\n/)
  .filter(l=>/^\s*CURVA_CV\s+[+-]/.test(l)).map(l=>l.trim().split(/\s+/))
  .map(t=>({a:parseFloat(t[2]),cv:parseFloat(t[3])}))
  .filter(p=>Math.abs(p.a-aref)<=hw);
let S=[0,0,0,0,0], T=[0,0,0];
for(const p of pts){const u=p.a-aref;let uk=1;for(let k=0;k<5;k++){S[k]+=uk;uk*=u;}
  T[0]+=p.cv;T[1]+=p.cv*u;T[2]+=p.cv*u*u;}
const A=[[S[0],S[1],S[2],T[0]],[S[1],S[2],S[3],T[1]],[S[2],S[3],S[4],T[2]]];
for(let i=0;i<3;i++){let q=i;for(let k=i+1;k<3;k++)if(Math.abs(A[k][i])>Math.abs(A[q][i]))q=k;
  [A[i],A[q]]=[A[q],A[i]];
  for(let k=i+1;k<3;k++){const m=A[k][i]/A[i][i];for(let j=i;j<4;j++)A[k][j]-=m*A[i][j];}}
const x=[0,0,0];
for(let i=2;i>=0;i--){let s=A[i][3];for(let j=i+1;j<3;j++)s-=A[i][j]*x[j];x[i]=s/A[i][i];}
const c=x[2], eps=2.220446049250313e-16, cvmin=Math.min(...pts.map(p=>p.cv));
console.log({n:pts.length, c, delta:eps*cvmin, resolucao:Math.sqrt(eps*cvmin/c)});
```

Entrada: as linhas `CURVA_CV` de cada saida, anexadas em `tabelas/curva_cv_1e7.txt` para as
duas variantes do produto a 10⁷ (1201 pontos cada).

| corrida | pontos na janela | `c` | `CV_min` | `delta` | **resolucao `sqrt(delta/c)`** |
|---|---|---|---|---|---|
| `baseline` 10⁷ | 800 | `2.082281e+1` | `7.969773106022e-1` | `1.769645e-16` | **`2.915234e-9`** |
| `ambas` 10⁷ | 750 | `2.107760e+1` | `7.974054740253e-1` | `1.770596e-16` | **`2.898339e-9`** |

A contagem de pontos difere (800 contra 750) **porque a janela e fixa em `alpha` e a densidade
da curva densa e `passo/200`**, que difere entre as variantes. E o comportamento pedido por
`RC-T-093` Achado 1, e nao um descuido.

**Resolucao do instrumento a 10⁷: `~2.9e-9`.** Os dois nulos medidos (`4.458e-9`, `2.963e-9`)
sao dessa ordem, o que fecha a premissa por dentro. O produto de §3, `-3.050803e-3`, esta
**seis ordens de magnitude** acima dessa resolucao: nao ha leitura em que ele seja ruido do
minimizador.

**Curvatura nas escalas que rodei, na mesma receita e mesma janela** (`baseline`):

| escala | `c` | fonte |
|---|---|---|
| 10⁶ | `2.760845e+1` | medido aqui; reproduz o `2.76e+1` de `T-093` §13 item 4 |
| 10⁷ | `2.082281e+1` | medido aqui |
| 10⁸ | `1.070548e+1` | medido aqui |
| 10⁹ | `5.88e+1` | `T-093` §13 item 4 — **outra receita de janela**, a que `RC-T-093` Achado 1 mediu como contaminada |

**Isto e reportagem, e nao conclusao.** Registro a anomalia: nos tres pontos que medi com a
**mesma** janela, `c` **cai** monotonamente de 10⁶ a 10⁸, enquanto `T-093` §13 item 4 leu "a
curvatura dobra de 10⁶ para 10⁹". As duas leituras nao sao comparaveis — a de 10⁹ usa a janela
contada em pontos —, e reconciliar exigiria rerodar 10⁹, fora desta tarefa (`~3300s` por
corrida). **Nao afirmo tendencia de `c`.**

## 8. Os tres numeros de reportagem que o bundle pediu

Nenhum deles e o criterio; existem para que a ambiguidade de `OP-342` apareca resolvida em vez
de escondida. Comando: `node -e` sobre os valores das linhas `REFINO LINEAR` e as constantes
`6.638792e-4` e `4.989895e-4` do bundle.

| numero | valor |
|---|---|
| distancia a reta em `log10(N)` (alvo `6.089160e-4` a 10⁷) | **`3.659719e-3`**, isto e `366x` a tolerancia `1e-5` |
| distancia a reta em `N` (alvo `6.623937e-4` a 10⁷) | **`3.713197e-3`**, isto e `371x` a tolerancia |
| razao `valor(10⁶)/valor(10⁷)` | **`-0.217608`** |
| razao `valor(10⁷)/valor(10⁹)` | **`-6.113962`** |

As duas razoes sao **negativas**, e isso ja diz o essencial: a razao `1.330` de `OP-332` foi
calculada entre dois valores de mesmo sinal, e a terceira escala nao tem o sinal dos outros
dois.

## 9. O quarto ponto — 10⁸, **fora do criterio de morte**

Esta secao **nao pode salvar nem matar a tarefa**. O veredito e o de §3.

`baseline` e `ambas` a 10⁸ completaram (`223.0s` e `208.7s`), e a contagem de primos confere
com `5761455` nas duas (§4).

| quantidade | valor | fonte |
|---|---|---|
| `theta_ref(baseline)` 10⁸ | `0.836419592733` | `tabelas/saida_baseline_1e8.txt`, `REFINO LINEAR` |
| `theta_ref(ambas)` 10⁸ | `0.838253254687` | `tabelas/saida_ambas_1e8.txt`, `REFINO LINEAR` |
| **`ambas - baseline` a 10⁸** | **`+1.833662e-3`** | diferenca das duas |
| `c` (`baseline`) | `1.070548e+1` | receita de §7 |
| `c` (`ambas`) | `1.048438e+1` | idem |
| resolucao a 10⁸ | `3.740e-9` (`baseline`), `3.782e-9` (`ambas`) | idem |
| `vv` | **6** | §10 |

**Nao rodei `grade` nem `amostras` a 10⁸**, seguindo o bundle (a 10⁸ o par `baseline`/`ambas`
basta). Consequencia declarada: **nao ha controle de nulidade medido a 10⁸**, e o ponto de 10⁸
e portanto menos sustentado que o de 10⁷. Ausencia declarada, nao falta silenciosa.

## 10. `vv` e as sete contagens de janela, por corrida

Lidos da coluna `n` da tabela `M2` de cada saida (comando:
`sed -n '/M2 tabela/,/\[500M,1G\]/p' <saida> | awk '{print $1, $NF}'`).

| corrida | `[500,5K]` | `[5K,50K]` | `[50K,500K]` | `[500K,5M]` | `[5M,50M]` | `[50M,500M]` | `[500M,1G]` | **`vv`** |
|---|---|---|---|---|---|---|---|---|
| `baseline` 10⁶ | 295 | 363 | 363 | 109 | 0 | 0 | 0 | **4** |
| `ambas` 10⁶ | 260 | 303 | 302 | 91 | 0 | 0 | 0 | **4** |
| `baseline` 10⁷ | 242 | 279 | 279 | 279 | 83 | 0 | 0 | **5** |
| `grade` 10⁷ | 242 | 279 | 279 | 279 | 83 | 0 | 0 | **5** |
| `amostras` 10⁷ | 212 | 232 | 232 | 233 | 69 | 0 | 0 | **5** |
| `ambas` 10⁷ | 212 | 232 | 232 | 233 | 69 | 0 | 0 | **5** |
| `baseline` 10⁸ | 208 | 226 | 226 | 226 | 226 | 68 | 0 | **6** |
| `ambas` 10⁸ | 179 | 188 | 189 | 188 | 189 | 56 | 0 | **6** |

**A previsao do bundle esta confirmada: `vv = 5` a 10⁷**, e tambem `vv = 6` a 10⁸ e `vv = 4` a
10⁶. O bundle acerta ainda ao notar que 10⁶ roda **exatamente no limiar** do ramo `if(vv<4)`,
com zero janela de folga.

**As duas corridas de cada par tem o mesmo `vv`**, e e isso que torna `ambas - baseline` uma
diferenca honesta dentro de cada escala.

**Uma observacao estrutural que a tabela expoe, e que reporto sem interpretar:** a janela mais
alta povoada esta sempre **parcialmente** preenchida (`n = 109` contra `363` a 10⁶, `83` contra
`279` a 10⁷, `68` contra `226` a 10⁸), porque o topo do intervalo amostrado (`~0.99*MAX_P`) cai
no primeiro decimo de uma janela que se estende ate `10*MAX_P`. A unica escala em que isso
**nao** acontece e 10⁹, onde a ultima janela e `{5e8,1e9}` e termina exatamente em `MAX_P`: o
array `wins[]` (`m2_ec_logdetrend.cpp:246-250`) foi escrito para `MAX_P=1e9`. Encaminhado como
material para `OP-332` em `outbox/propostas.md`; **nao interpreto**, e nao afirmo que seja
causa de nada.

## 11. A razao entre escalas — com `vv` ao lado de cada ponto

O bundle e `agente-cientifico.md` §6 exigem que os pontos nao sejam apresentados como se
viessem da mesma funcao objetivo. Eles nao vem:

| escala | `ambas - baseline` | **`vv`** | fonte |
|---|---|---|---|
| 10⁶ | `+6.638792e-4` | **4** | `T-093` §12, **reproduzido aqui a 12 digitos** (§4) |
| 10⁷ | **`-3.050803e-3`** | **5** | esta tarefa, `REFINO LINEAR` das duas saidas de 10⁷ |
| 10⁸ | `+1.833662e-3` | **6** | esta tarefa, fora do criterio (§9) |
| 10⁹ | `+4.989895e-4` | **7** | `T-093` §7.1 |

Razoes consecutivas: `valor(10⁶)/valor(10⁷) = -0.217608`,
`valor(10⁷)/valor(10⁸) = -1.663776`, `valor(10⁸)/valor(10⁹) = +3.674751`.

**O que estes quatro numeros permitem dizer, e so isto:** a sequencia **nao e monotona** e
**troca de sinal duas vezes** (`+`, `-`, `+`, `+`). Nenhuma lei de escala e afirmada aqui.
**Nao ajustei** `s ~ N^-g` aos pontos e nao apresento formula fechada: fazer isso acionaria o
gate de tautologia — que nesta tarefa nao tem objeto, e continua sem ter — e quatro pontos com
quatro `vv` diferentes nao sustentam lei nenhuma.

**Nao concluo** que a dependencia de escala e — ou nao e — artefato da contagem de janelas. As
quatro medicoes tem quatro `vv` distintos, e nada aqui separa a causa "dados" da causa
"redefinicao da funcao objetivo". As duas tarefas que separariam estao propostas em
`outbox/propostas.md`, para o revisor decidir.

**Resposta a metade descritiva do objetivo.** A pergunta era *"decidir se a razao entre escalas
segue uma lei ou se `1.330` e ruido de dois pontos"*. A resposta e que **`1.330` nao sustenta
lei** — nao porque uma lei melhor tenha sido encontrada, mas porque a serie troca de sinal e
nenhuma razao entre dois pontos de mesmo sinal a descreve. Decidir entre as duas leituras nao
e publicar lei, e nao publico nenhuma.

## 12. Anomalia — reportada antes de interpretada

**O que era esperado:** `ambas - baseline` a 10⁷ entre `4.99e-4` e `6.64e-4`, positivo,
monotono entre os dois pontos existentes.

**O que foi observado:** `-3.050803e-3` — **sinal oposto**, e magnitude **`4.6x`** a do ponto
de 10⁶. A 10⁸, `+1.833662e-3`: positivo de novo, e `3.7x` o ponto de 10⁹.

**Por que e estranho:** as duas trocas sao as mesmas nas quatro escalas, o programa e o mesmo
fonte congelado, e nas duas escalas ja medidas a troca B empurrava `theta` **para cima**. A 10⁷
ela empurra **para baixo**, e por muito mais. `theta_ref(baseline)` tambem nao e monotono:
`0.914918165457` (10⁶), `0.966684837411` (10⁷), `0.836419592733` (10⁸), `0.893412647283` (10⁹).

**Os testes que distinguem bug de fenomeno, e o que cada um deu:**

| teste | resultado | o que elimina |
|---|---|---|
| reproducao de 10⁶ contra `T-093` §12 (§4) | **12 digitos exatos**, nas duas variantes | erro na cadeia patch/`sed`/compilacao |
| ground truth `pi(N)` nas oito corridas (§4) | confere nas oito | erro no crivo |
| bit-identidade a montante por `diff` (§6) | identico nos dois pares | a troca A tocando dado que nao devia |
| par de sanidade `baseline` vs `amostras` (§6) | difere, como tem de diferir | trocas que nao pegaram |
| controle de nulidade a 10⁷ (§6) | `4.458e-9` e `2.963e-9`, contra limiar `1e-6` | refinador quebrado na escala nova |
| resolucao por curvatura (§7) | `~2.9e-9`, seis ordens abaixo do efeito | o efeito ser ruido do minimizador |
| `vv` igual dentro de cada par (§10) | `5` e `5` a 10⁷ | a diferenca vir de funcoes objetivo distintas **dentro** do par |

**Nenhum teste disponivel nesta tarefa explica o sinal.** O que sobra e fenomeno da funcao
objetivo entre escalas. A separacao das causas candidatas — mudanca de `vv`, preenchimento
parcial da janela do topo, dependencia genuina dos dados — **nao e desta tarefa**, porque
qualquer uma delas muda a funcao objetivo sobre a qual o criterio foi pre-registrado. Esta
proposta em `outbox/propostas.md`.

## 13. Tempo de parede de cada corrida

Cronometrado pelo passo 9 do script (`date +%s.%N` em volta da execucao); a linha
`tempo_de_parede_s` esta no rodape de cada saida anexada. A coluna `Tempo:` e o cronometro
interno do proprio programa, so do crivo.

| corrida | `tempo_de_parede_s` | `Tempo:` interno |
|---|---|---|
| `baseline` 10⁶ | `2.6` | — |
| `ambas` 10⁶ | `2.6` | — |
| `baseline` 10⁷ | `18.7` | `17.7s` |
| `grade` 10⁷ | `22.7` | `21.7s` |
| `amostras` 10⁷ | `20.6` | `19.7s` |
| `ambas` 10⁷ | `20.9` | `20.1s` |
| `baseline` 10⁸ | `223.0` | `222.2s` |
| `ambas` 10⁸ | `208.7` | `207.8s` |

**Isto fecha as duas linhas que faltavam na tabela de custo do bundle**, marcadas "nao medido" e
declaradas ali como extrapolacao do montador: 10⁷ custa `18.7s` a `22.7s` (a montagem estimou
"dezenas de segundos" — acertou) e 10⁸ custa `208.7s` a `223.0s` (estimou "poucos minutos" —
acertou). As quatro corridas de 10⁷ rodaram em sequencia, sem concorrencia entre elas; as duas
de 10⁸ tambem. Material para `OP-341` registrado em `outbox/propostas.md`.

## 14. Limitacoes e o que ficou fora do escopo

1. **Nao ha controle de nulidade a 10⁸** — `grade` e `amostras` nao rodaram nessa escala (§9).
   O ponto de 10⁸ e mais fraco que o de 10⁷ por isso, e ja esta fora do criterio;
2. **Nao rerodei 10⁹.** A curvatura de 10⁹ que cito (§7) vem de `T-093` numa receita de janela
   que `RC-T-093` Achado 1 mediu como contaminada, e por isso a serie de `c` nao e homogenea no
   ultimo ponto. Rerodar custaria `~3300s` por corrida;
3. **As saidas de 10⁶ nao estao anexadas** — a allowlist da outbox nao as autoriza (§4). Os
   numeros do controle de reproducao sao reproduziveis pelo comando dado, mas, ao contrario de
   todo o resto deste relatorio, nao vem com `stdout` anexo;
4. **`theta` RAW nao foi quantificado.** Saturou nas oito corridas, como previsto; e escopo de
   `T-089` e de `OP-318`/`OP-198`;
5. **`LOG` e `LOGFIT`** foram reportados e nada foi concluido sobre eles;
6. **A causa do sinal a 10⁷ nao foi determinada** (§12), por decisao de escopo: separa-la exige
   mudar a funcao objetivo sobre a qual o criterio foi pre-registrado;
7. **`OP-342` nao foi resolvida** — so foi mostrado que nesta tarefa a ambiguidade nao mudou o
   veredito (§3);
8. **A curva densa `CURVA_CV` so existe para o modo LINEAR**, como no patch herdado: a
   curvatura de `LOG` e `LOGFIT` nao foi medida, e portanto esses dois modos nao tem barra de
   erro derivada.

## 15. Fronteiras respeitadas

| fronteira | como |
|---|---|
| `R-09` retratou a soma `Sigma a_p/sqrt(p)` | todo `theta` aqui e sobre essa soma; **nada** neste documento conclui que a soma e a certa, que `theta_lin` perto de `0.89` mede GRH, ou que `0.503` esta ao alcance. Mais digitos e mais escalas nao promovem nada |
| `C-013` retratado | esta tarefa mede deslocamento de minimizador entre configuracoes numa escala; nao reabre a interpretacao retratada |
| nao promover claim | nenhuma afirmacao deste documento e claim; o merito e do `revisor-critico`, e a barra de `AGENTS.md` §2.5 e do `revisor-integrador` |
| nao escrever em `legacy/` | escrevi **so** em `research/tarefas/T-094/outbox/`. A compilacao rodou em diretorio temporario fora do repositorio; o fonte congelado foi **lido** e copiado, nunca alterado — o `sha256` no topo das oito saidas e o do original, reconferido a cada bloco de corridas |
| nao abrir oportunidade nova sobre dependencia de escala | nao abri. Tudo foi para `outbox/propostas.md` como material para `OP-332` |
| gate de tautologia | sem objeto: nenhuma formula fechada foi proposta. A ressalva do bundle foi respeitada — **nao** ajustei `s ~ N^-g` e nao apresento lei |
| nao criar tarefa/oportunidade diretamente | so **propus**, em `outbox/propostas.md`; quem cria e o revisor, e nao confirmo as proprias propostas |

## 16. Saidas anexadas

| caminho | o que e |
|---|---|
| `tabelas/saida_baseline_1e7.txt` | 10⁷ sem troca — metade do produto |
| `tabelas/saida_ambas_1e7.txt` | 10⁷ trocas A e B — a outra metade |
| `tabelas/saida_grade_1e7.txt` | 10⁷ troca A — controle de nulidade |
| `tabelas/saida_amostras_1e7.txt` | 10⁷ troca B — segundo controle |
| `tabelas/curva_cv_1e7.txt` | `CV(alpha)` denso de `baseline` e de `ambas` a 10⁷, entrada do ajuste de curvatura de §7 |
| `tabelas/saida_baseline_1e8.txt` | o quarto ponto, fora do criterio |
| `tabelas/saida_ambas_1e8.txt` | idem |
| `codigo/medir-terceira-escala.sh` | os nove passos, com os `grep` de verificacao nos dois sentidos |
| `codigo/find_theta_refinado.patch` | o patch de `T-093`, extraido do bundle por `awk` |
| `propostas.md` | tudo que nao e desta tarefa |

## research/tarefas/T-094/outbox/propostas.md

---
id: PROP-T-094
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-21
atualizado_em: 2026-08-21
decidido_por: agente-2
decididas: 2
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

### tarefa: separar a dependencia de escala da redefinicao da funcao objetivo, com CV restrito as janelas comuns
- objetivo: medir `ambas - baseline` refinado a 10^6, 10^7, 10^8 e 10^9 com `CV` calculado sobre as 4 janelas comuns as quatro escalas (`[500,5K]`, `[5K,50K]`, `[50K,500K]`, `[500K,5M]`), para decidir se a nao-monotonia medida em T-094 sobrevive quando a funcao objetivo deixa de mudar com a escala
- morte: morre se a separacao restrita as 4 janelas comuns reproduzir o padrao de sinal das janelas livres (`+` a 10^6, `-` a 10^7, `-` a 10^8, `+` a 10^9) com cada ponto dentro de `1e-5` do valor de janelas livres, porque entao a contagem de janelas nao explica nada e a nao-monotonia e dos dados
- porque: T-094 mediu `ambas - baseline = -3.050803e-3` a 10^7 (`outbox/tabelas/saida_ambas_1e7.txt` e `saida_baseline_1e7.txt`, linhas `REFINO LINEAR`) contra `+6.638792e-4` a 10^6 e `+4.989895e-4` a 10^9, com `vv = 4, 5, 6, 7` respectivamente: as quatro medicoes nao vem da mesma funcao objetivo, e nenhum documento do corpus separa as duas causas

### tarefa: localizar a troca de sinal da separacao entre 10^6 e 10^7
- objetivo: medir `ambas - baseline` refinado em 3 escalas intermediarias entre 10^6 e 10^7 (`2e6`, `3.16e6`, `6e6`), todas com `vv = 4` ou `vv = 5` declarado, para decidir se a troca de sinal e uma transicao suave ou coincide com a escala em que a quinta janela passa a ser povoada
- morte: morre se as tres escalas intermediarias derem separacao de mesmo sinal que 10^6 (positiva) e a troca de sinal ficar confinada ao intervalo `(6e6, 1e7)` sem que `vv` mude nesse intervalo, porque entao a mudanca de `vv` nao e a causa
- porque: T-094 mediu troca de sinal entre 10^6 (`+6.638792e-4`) e 10^7 (`-3.050803e-3`) sem nenhum ponto entre as duas escalas, e o unico evento estrutural conhecido nesse intervalo e a janela `[5M,50M]` passar de vazia a povoada (`n = 0` a 10^6, `n = 83` a 10^7, lidos das tabelas `M2` das duas saidas)

## Material para OP-332 — dependencia de escala (nao abrir oportunidade nova)

`OP-332` esta `aberta` e o seu `papel_alvo` e `curador`; o bundle proibe abrir oportunidade
nova sobre dependencia de escala, e nao abri. O que segue e material para ela.

1. **A serie de `ambas - baseline` troca de sinal duas vezes e nao e monotona.** Quatro pontos,
   cada um com o seu `vv`: `+6.638792e-4` (10^6, `vv=4`), `-3.050803e-3` (10^7, `vv=5`),
   `+1.833662e-3` (10^8, `vv=6`), `+4.989895e-4` (10^9, `vv=7`). Fonte dos dois do meio: linhas
   `REFINO LINEAR` de `outbox/tabelas/saida_{baseline,ambas}_{1e7,1e8}.txt`. A razao `1.330`
   que `OP-332` carrega foi calculada entre os dois pontos de mesmo sinal e nao descreve a serie.
2. **As quatro medicoes nao vem da mesma funcao objetivo.** `CV` e o coeficiente de variacao
   entre as `vv` janelas povoadas, e `vv` vale 4, 5, 6 e 7 conforme a escala (contagens `n` por
   janela em `T-094:resultado` §10). A previsao do bundle (`vv=5` a 10^7, `vv=6` a 10^8) esta
   confirmada por medicao.
3. **O array `wins[]` foi escrito para `MAX_P=1e9`, e isso deixa a janela do topo parcialmente
   preenchida em toda escala que nao seja 10^9.** Medido: a janela mais alta povoada tem `n=109`
   contra `363` da vizinha a 10^6, `83` contra `279` a 10^7, `68` contra `226` a 10^8; a 10^9 a
   ultima janela e `{5e8,1e9}` e termina exatamente em `MAX_P`. Fonte: `m2_ec_logdetrend.cpp:246-250`
   (congelado no bundle de T-094) e as tabelas `M2` das saidas anexadas. Reportado sem interpretacao.
4. **A curvatura da bacia cai de 10^6 a 10^8 quando medida com janela fixa em `alpha`.**
   `c = 2.760845e+1` (10^6), `2.082281e+1` (10^7), `1.070548e+1` (10^8), pela receita de
   `T-094:resultado` §7. `T-093` §13 item 4 leu "a curvatura dobra de 10^6 para 10^9" com
   `5.88e+1` a 10^9, mas naquela receita a janela era contada em pontos — a que `RC-T-093`
   Achado 1 mediu como contaminada. As duas leituras nao sao comparaveis, e reconciliar exige
   rerodar 10^9 (`~3300s` por corrida). Sem conclusao sobre tendencia de `c`.

## Material para T-089 — eixo RAW (sem oportunidade nova)

O bundle pede reportar se a saturacao de RAW mudar de comportamento na escala nova. **Nao
mudou.** Nas oito corridas (10^6, 10^7, 10^8) `REFINO RAW` traz `iters = 0` e
`SATURADO-NAO-REFINADO`, com `alpha_grade = 0.700000000000` nas variantes de grade larga e
`0.600000000000` nas de grade estreita — os dois tetos de grade, identicos aos de 10^6 medidos
por `T-093`. Nenhum digito novo, e nada a quantificar aqui: segue escopo de `T-089`,
`OP-318` e `OP-198`.

## Material para OP-341 — custo das corridas (sem oportunidade nova)

`OP-341` registra que as corridas de 10^9 de `T-093` levaram `1.21x` o tempo de `T-090` sem
causa atribuida. T-094 fecha as duas linhas que faltavam na tabela de custo, que o bundle
marcava "nao medido" e declarava como extrapolacao do montador. Medido por `date +%s.%N` em
volta de cada execucao (passo 9 de `outbox/codigo/medir-terceira-escala.sh`), corridas em
sequencia e sem concorrencia entre elas, na mesma maquina e mesma linha de compilacao:
10^6 `2.6s` (duas corridas), 10^7 `18.7s` a `22.7s` (quatro corridas), 10^8 `208.7s` a `223.0s`
(duas corridas). As estimativas do bundle ("dezenas de segundos" a 10^7, "poucos minutos" a
10^8) acertaram as duas.

## Decisão de agente-3 em 2026-08-21

- **criada** `T-096` — separar a dependencia de escala da redefinicao da funcao objetivo, com CV restrito as janelas comuns
- **criada** `T-097` — localizar a troca de sinal da separacao entre 10^6 e 10^7

## Decisão de agente-2 em 2026-08-21

- **criada** `T-098` — separar a dependencia de escala da redefinicao da funcao objetivo, com CV restrito as janelas comuns
- **criada** `T-099` — localizar a troca de sinal da separacao entre 10^6 e 10^7

## research/tarefas/T-093/outbox/resultado.md

---
id: T-093:resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-093
ator: agente-1
estado_execucao: passou
rigor_alcancado: R2
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# T-093 — resultado

## 0. Resposta em uma linha

O refinamento funciona: sobre dados bit-identicos, as duas grades de busca convergem ao
**mesmo** minimizador dentro de `1.7e-9` — e com isso o intervalo `[2.5e-4, 5.3e-4]` de
`T-090` §5.4 e substituido por um numero, **`+4.98989e-4`**, que e quanto a troca B desloca
o `theta` LINEAR a 10⁹, medido duas vezes em grades diferentes com concordancia de `2.1e-9`.

## 1. Hipotese pre-registrada

- **Hipotese:** se a troca A (grade de busca em `alpha`) so re-amostra a mesma funcao
  objetivo, entao um minimizador refinado abaixo do passo da grade devolve o mesmo valor
  partindo das duas grades, porque o minimo da funcao nao depende de onde ela foi avaliada.
- **Predicao:** ao refinar por secao aurea o bracket aberto nos vizinhos do argmin da
  varredura, espera-se `theta_ref(baseline)` e `theta_ref(grade)` iguais dentro da resolucao
  do refinador, e as duas leituras da troca B (`amostras-baseline` e `ambas-grade`)
  colapsando de `+5.00125e-4` e `+2.66756e-4` para um unico valor.
- **Criterio de sucesso:** o refinamento e util se as duas leituras da troca B coincidirem
  dentro da tolerancia do refinador, substituindo o intervalo de `T-090` §5.4 por um numero.
- **Criterio de morte (do bundle, verbatim da proposta 3 de `T-090`):** *morre se os
  minimizadores refinados de `baseline` e de `grade` — que rodam sobre dados bit-identicos e
  diferem apenas na grade — se separarem por mais de `1e-6`, porque entao a grade estaria
  mudando a funcao objetivo e nao apenas a sua amostragem, e o argumento 1 de `T-090` §5.3
  (bit-identidade a montante) estaria errado.* Ver §8 — **nao disparou**.
- **Rigor pretendido:** R2.

`tarefa.md` traz o objetivo e o criterio cortados no meio (*"substituir a busca em grade de
`find_theta` por um refinamento local (secao"* / *"morre se os minimizadores refinados de
`baseline` e de `grade` — que rodam sobre"*). E o efeito de `planejar.js` ao criar tarefa a
partir de proposta, ja visto em `T-090`, e o bundle o declara e transcreve o texto integral.
Trabalhei sobre o texto integral. **Defeito ja registrado; nao abri duplicata.**

## 2. O que foi rodado

Script: `outbox/codigo/refinar-minimizador.sh`, uma invocacao por escala, quatro variantes
por invocacao. Ordem dos passos, herdada de `decompor-separacao.sh` de `T-090` (transcrita em
`bundle/instrucoes.md`; o `.sh` original nao pode ser congelado — `montar-contexto.js` so
resolve fonte com front matter, `OP-174`, ja aberta):

`sha256` do fonte congelado e **aborta se nao conferir** -> aplica
`codigo/find_theta_refinado.patch` -> **grep de verificacao de que o patch pegou** (tres
marcas presentes, e nenhum `printf` de `%.4f` sobrevivente no bloco de `theta`) -> copia por
variante -> `sed` de cada troca -> **grep de verificacao de cada `sed`, nos dois sentidos**
(a nova constante presente **e** a antiga ausente) -> `sed` de `MAX_P` -> compilacao com a
linha do cabecalho do proprio fonte -> execucao, com os tres digests no topo da saida.

Os greps de residuo (a constante antiga tem de ter sumido) sao acrescimo meu sobre a receita
de `T-090`: `sed` que casa parcialmente sai `0` igual a `sed` que casa inteiro, e so a
ausencia da constante antiga distingue os dois.

### 2.1 Digests — o que confere com o que

Fontes congelados (comando: `sha256sum` sobre `bundle/arquivos/`):

| fonte | `sha256` medido | confere com `prova-contexto.md` |
|---|---|---|
| `m2_ec_logdetrend.cpp` | `bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a` | sim |
| `m2_ec_fast.cpp` | `4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e` | sim |
| `zeros_LE_v2.cpp` | `60b0257b9e57799f963a7be8f7201758e99036ef65d60dd7d498e364810e3823` | sim |
| `F-02_curvas_elipticas.md` | `9dc44baf573f0e3f93f9629ced987ba9234aee10eedcf5d12e99744df9d67ae7` | sim |

O `tarefa_sha256` de `prova-contexto.md` **nao** bate com o `sha256(tarefa.md)` vivo. E o
defeito conhecido de rito que o bundle declara (`OP-157`, `OP-273`, `OP-328`, todas abertas):
a transicao `montando_contexto -> contexto_pronto` reescreve `atualizado_em` depois do pin.
Os digests das **fontes**, que sao o que garante a integridade do bundle, conferem.
**Nao registrei a 53a ocorrencia.**

Copias efetivamente compiladas a 10⁹ (linha `# copia editada:` do topo de cada
`tabelas/saida_*.txt`):

| variante | troca A | troca B | `sha256` da copia compilada |
|---|---|---|---|
| `baseline` | nao | nao | `f35f49b14b25c9c9be2bdcc5bce055fdf92dd2d73a3fe2ec6f84be9238a0ac6a` |
| `grade` | **sim** | nao | `0987b46fec4b6154fedace1a6aaf55ebd998f1dd4c078d6711f76bd79855a8a3` |
| `amostras` | nao | **sim** | `8eb858e73f1ab1fcfc6b212ca1ad90e950f282304934865303e9618bf53cbde8` |
| `ambas` | **sim** | **sim** | `67b3bef07e8f451464475c9d7ba59c18328175a87e6c12f903a7401be3ed90eb` |

O digest de `baseline` e **identico** ao de `refinado_base.cpp` (o fonte congelado com o
patch e nada mais): prova de que nenhuma edicao de troca vazou para a variante que nao devia
ter nenhuma. Mesmo controle que `T-090` usou.

O patch reproduz o fonte refinado exatamente (comando: `cp` do congelado, `patch`,
`sha256sum` — resultado `f35f49b1...`, igual ao arquivo que compilei).

**Ambiente:** Windows 11 Home 10.0.26200, 12 nucleos (`nproc`), `g++ (MinGW-W64
x86_64-ucrt-posix-seh) 15.2.0`, `g++ -O3 -march=native -std=c++17 -o <bin> <fonte> -lm`.
`MAX_P` e constante de compilacao (`m2_ec_logdetrend.cpp:138`). Oito corridas: quatro
variantes por duas escalas. As quatro de 10⁹ rodaram simultaneamente em nucleos distintos.

## 3. Ground truth — conferido antes de qualquer theta ser lido

Comando: `grep -E 'Total:|amostras em|mu_linear'` sobre `tabelas/saida_*.txt`.

| escala | quantidade | esperado (bundle) | obtido nas 4 variantes | confere |
|---|---|---|---|---|
| 10⁹ | contagem de primos | `50847534` | `50847534` | sim |
| 10⁹ | `S2` | `6433402.87` | `6433402.87` | sim |
| 10⁹ | `mu` | `0.12652340` | `0.12652340` | sim |
| 10⁶ | contagem de primos | `78498` | `78498` | sim |
| 10⁶ | `S2` | `10089.40` | `10089.40` | sim |

`mu` soma sobre todos os primos, nao sobre as amostras (`m2_ec_logdetrend.cpp:229`), e
nenhuma das trocas o moveu — como o bundle previu.

## 4. Controle de regressao contra `T-090` — nada a montante mudou

O refinamento toca `find_theta` e a impressao, e nada antes disso. Se alguma quantidade a
montante tivesse mudado, o numero refinado nao seria comparavel com `T-090`. Nenhuma mudou.

### 4.1 Quantidades a montante, a 10⁹

| variante | amostras | intervalo | `mu` | `Log fit` A | `Log fit` B | `R2` |
|---|---|---|---|---|---|---|
| `baseline` | `1188` | `[503, 987972329]` | `0.12652340` | `166987.7708` | `-1788483.4390` | `0.376120` |
| `grade` | `1188` | `[503, 987972329]` | `0.12652340` | `166987.7708` | `-1788483.4390` | `0.376120` |
| `amostras` | `994` | `[503, 985581811]` | `0.12652340` | `165737.4882` | `-1769211.1781` | `0.375183` |
| `ambas` | `994` | `[503, 985581811]` | `0.12652340` | `165737.4882` | `-1769211.1781` | `0.375183` |

Os oito valores de `Log fit` e `R2` reproduzem `T-090` §5.4 digito a digito, e a
bit-identidade `baseline` = `grade` a montante — o argumento 1 de `T-090` §5.3 — reaparece
inteira nas minhas corridas.

### 4.2 O argmin **da grade** reproduz os quatro pontos de rede de `T-090`

A varredura continua no codigo justamente para permitir esta comparacao. Coluna
`alpha_grade` das linhas `REFINO LINEAR` de `tabelas/saida_*.txt`, mais `0.5`:

| variante | argmin da grade, esta tarefa | ponto de rede de `T-090` §5.2 | confere |
|---|---|---|---|
| `baseline` | `0.893423355839` | `0.893423356` | sim |
| `grade` | `0.893531177059` | `0.893531177` | sim |
| `amostras` | `0.893923480870` | `0.893923481` | sim |
| `ambas` | `0.893797932644` | `0.893797933` | sim |

**O estagio quantizado desta tarefa e `T-090`.** O que vem a seguir e novo.

## 5. O refinamento — o que foi feito, e o que ele mediu

`find_theta` (`m2_ec_logdetrend.cpp:258-279`) era varredura pura. O patch faz tres coisas:

1. **extrai a funcao objetivo.** O corpo do laco (linhas `262-276`) vira `cv_at(alpha, mode)`,
   verbatim. O ramo `vv<4` devolve `1e30`, que reproduz exatamente o `continue` original:
   com `bc` iniciando em `1e30` e comparacao estrita `d<bc`, o ponto nunca e escolhido;
2. **mantem a varredura como bracketing** e acrescenta secao aurea sobre
   `[alpha_{i-1}, alpha_{i+1}]`, 60 iteracoes, `gr=(sqrt(5)-1)/2` — a forma de
   `zeros_LE_v2.cpp:176-190`, codigo do proprio acervo, congelado no bundle;
3. **amplia a impressao** de `%.4f` para `%.10f` nos quatro modos, e acrescenta por modo:
   `alpha` da grade, `alpha` refinado, largura final do bracket, numero de iteracoes e estado
   (`refinado` ou `SATURADO-NAO-REFINADO`).

Sem o item 3 a tarefa inteira viraria ruido de arredondamento: o efeito medido e `~5e-4` e a
tolerancia do criterio e `1e-6`, ambos invisiveis em quatro casas. Esta e a instrucao mais
importante do bundle e foi cumprida; `OP-331` registra o mesmo defeito do lado da publicacao.

### 5.1 Argmin de extremo nao e refinado

Se o argmin da varredura cai no primeiro ou no ultimo ponto, nao existe vizinho para fechar o
bracket, e secao aurea sobre intervalo aberto devolveria numero sem significado. O refinador
detecta e **recusa-se a refinar**, devolvendo o valor da grade marcado `SATURADO-NAO-REFINADO`.
Disparou nas quatro corridas, no modo RAW, nas duas escalas (§10). Nenhum digito foi fabricado
para ele.

### 5.2 O que cada variante mediu, a 10⁹ (modo LINEAR)

| variante | passo da grade | argmin da grade | `theta` refinado | deslocamento | bracket final | iters |
|---|---|---|---|---|---|---|
| `baseline` | `2.500625e-4` | `0.893423355839` | **`0.893412647283`** | `-1.0709e-5` | `1.110e-16` | 60 |
| `grade` | `2.667556e-4` | `0.893531177059` | **`0.893412648962`** | `-1.1853e-4` | `1.110e-16` | 60 |
| `amostras` | `2.500625e-4` | `0.893923480870` | **`0.893911637180`** | `-1.1844e-5` | `1.110e-16` | 60 |
| `ambas` | `2.667556e-4` | `0.893797932644` | **`0.893911636808`** | `+1.1370e-4` | `1.110e-16` | 60 |

Todo deslocamento tem modulo abaixo de meio passo da sua grade (`1.2503e-4` e `1.3338e-4`),
como tem de ser: o minimo verdadeiro esta dentro do bracket que a grade abriu.

`baseline` e `grade` chegam ao mesmo ponto **por lados opostos** (`-1.07e-5` e `-1.19e-4`,
partindo de pontos de rede separados por `1.078e-4`). Isso e o que distingue *"convergiu no
mesmo ponto"* de *"nao mexeu em nada"*.

## 6. Unimodalidade — medida, nao suposta

`RC-T-090` Achado 3 (`menor`) diz que o limite de meio passo de `T-090` supoe unimodalidade
do `CV` que a entrega nao mede, e nomeia esta tarefa como quem a testa. Secao aurea pressupoe
unimodalidade no bracket; se a bacia tivesse estrutura fina, os dois bracos do criterio de
morte poderiam se separar sem que a grade tivesse mudado a funcao objetivo. **Sao duas
leituras diferentes do mesmo criterio, e so olhar a curva as separa.**

`tabelas/curva_cv.txt`: `1201` pontos por variante (argmin da grade `± 3` passos daquela
grade, `200` pontos por passo), `CV` com 16 algarismos, quatro variantes, escala 10⁹.

| variante | pontos | minimos locais | descida estrita ate o minimo | subida estrita depois | amplitude do `CV` na janela |
|---|---|---|---|---|---|
| `baseline` | 1201 | **1** | sim | sim | `3.3944e-5` |
| `grade` | 1201 | **1** | sim | sim | `4.9469e-5` |
| `amostras` | 1201 | **1** | sim | sim | `3.3967e-5` |
| `ambas` | 1201 | **1** | sim | sim | `4.9124e-5` |

Um unico minimo local, e a sequencia e estritamente decrescente ate ele e estritamente
crescente depois, nas quatro. **Na janela medida a bacia e unimodal**, e a leitura
alternativa do criterio de morte esta descartada por medicao, nao por suposicao.

Terceira verificacao independente do refinador: o argmin da propria curva densa (uma terceira
grade, passo `1.25e-6`) cai a `1.8e-7` – `5.9e-7` do valor refinado, sempre dentro de um passo
dessa grade densa.

**Limite do que isso mede:** unimodalidade **na janela de `±3` passos**, nao no dominio
inteiro de `alpha`. Fora dela nada foi medido, e o modo RAW e prova de que o dominio inteiro
nao e unimodal em todos os modos (§10).

## 7. O produto — as duas leituras da troca B, agora continuas

Este e o numero que a tarefa existe para entregar.

| leitura | grade fixada | diferenca | quantizado em `T-090` | **refinado, esta tarefa** |
|---|---|---|---|---|
| 1 | original | `theta_ref(amostras) - theta_ref(baseline)` | `+5.00125e-4` | **`+4.9898990e-4`** |
| 2 | de `m2_ec_fast` | `theta_ref(ambas) - theta_ref(grade)` | `+2.66756e-4` | **`+4.9898785e-4`** |

- **diferenca entre as duas leituras: `2.051e-9`**, contra `2.334e-4` no estado quantizado —
  uma reducao de cinco ordens de grandeza;
- **media: `+4.98988872e-4`**.

`T-090` §5.4 nao conseguiu escolher entre `5.001e-4` e `2.668e-4` e entregou o intervalo
`[2.5e-4, 5.3e-4]`. **O intervalo e substituido por `+4.98989e-4`**, que cai dentro dele.

### 7.1 A aditividade se restaura

`T-090` §5.1 mostrou que a leitura ingenua dos valores impressos dava `1 + 5 = 6 != 4` e
concluiu, corretamente, que o termo de interacao aparente de `-2e-4` era artefato de
quantizacao. Com os numeros refinados:

| quantidade | valor |
|---|---|
| troca A sozinha (dados do `baseline`) | `+1.679e-9` |
| troca B sozinha (grade original) | `+4.989899e-4` |
| soma | `+4.989916e-4` |
| medido com as duas aplicadas (`ambas - baseline`) | `+4.989895e-4` |
| **residuo de nao-aditividade** | **`+2.051e-9`** |

O residuo esta na resolucao do instrumento (§9). **Nao ha termo de interacao**, e a
explicacao que `T-090` deu para o `6 != 4` fica confirmada por medicao direta.

## 8. Criterio de morte — nao disparou

O criterio: *morre se os minimizadores refinados de `baseline` e de `grade` se separarem por
mais de `1e-6`*.

| quantidade | valor |
|---|---|
| `theta_ref(baseline)` | `0.893412647283` |
| `theta_ref(grade)` | `0.893412648962` |
| **separacao** | **`1.679e-9`** |
| limiar | `1e-6` |
| folga | fator `596` |

**Nao disparou.** O controle-espelho — `amostras` contra `ambas`, o outro par que roda sobre
dados bit-identicos — da `3.720e-10`, e tambem passa.

A grade **nao** muda a funcao objetivo: so a amostra. O argumento 1 de `T-090` §5.3 esta
correto, e agora esta medido em vez de inferido de bit-identidade a montante.

**O que este criterio nao mede:** ele nao mede o efeito da troca B. E um controle de nulidade
— o unico ponto desta tarefa em que a resposta se sabia de antemao — e por isso e ele que
valida o instrumento cujo produto e §7. O bundle diz isso explicitamente e eu o repito para
que a leitura nao se perca.

## 9. A barra de erro real e `~2e-9` — e **nao** e a largura do bracket

O bundle manda declarar a largura final do bracket, e ela e `1.110e-16` nas quatro corridas.
**Esse numero nao e a barra de erro, e ler como se fosse erraria por sete ordens de
grandeza.** Secao aurea contrai por `0.618` por iteracao; partindo de dois passos (`5.0e-4`),
60 iteracoes dariam `~1.4e-16`, ou seja, o refinador **bateu no epsilon do `double`** e as
ultimas iteracoes compararam ruido de arredondamento, nao a funcao.

A resolucao real sai da curvatura da bacia. Ajustando `CV = c*(alpha-alpha_min)^2 + ...` por
minimos quadrados nos 201 pontos centrais de `tabelas/curva_cv.txt`, e tomando o ruido de
arredondamento como `delta ~ eps*CV` com `eps = 2.220446049250313e-16`:

| variante | curvatura `c` | `delta` | resolucao esperada `sqrt(delta/c)` |
|---|---|---|---|
| `baseline` | `5.876944e+1` | `1.503e-16` | `1.599e-9` |
| `grade` | `5.876924e+1` | `1.503e-16` | `1.599e-9` |
| `amostras` | `5.863840e+1` | `1.523e-16` | `1.612e-9` |
| `ambas` | `5.863891e+1` | `1.523e-16` | `1.612e-9` |

Contra isso, as tres separacoes medidas entre pares que **deveriam** dar zero ou concordar:

| par | separacao medida |
|---|---|
| `baseline` vs `grade` | `1.679e-9` |
| `amostras` vs `ambas` | `3.720e-10` |
| leitura 1 vs leitura 2 da troca B | `2.051e-9` |

Previsao derivada `1.6e-9`, observado `0.4e-9` a `2.1e-9`. **A resolucao do instrumento e
`~2e-9`**, e e essa a barra que acompanha `+4.98989e-4`. Todo digito que eu publico alem do
nono decimal e ruido.

A curvatura de `baseline` e de `grade` concorda ate o setimo algarismo
(`5.876944e+1` contra `5.876924e+1`) — mais uma medicao da bit-identidade a montante, desta
vez sobre a **forma** da funcao objetivo e nao so sobre o seu argmin.

## 10. RAW — saturado, marcado, nao refinado

`theta` RAW nao para em minimo interior: satura no teto da grade. Escopo de `T-089` e de
`OP-318`/`OP-198`, nao desta tarefa. Registro e sigo:

| variante | `theta` RAW | estado | iteracoes de refinamento |
|---|---|---|---|
| `baseline` | `1.2000` | `SATURADO-NAO-REFINADO` | 0 |
| `grade` | `1.1000` | `SATURADO-NAO-REFINADO` | 0 |
| `amostras` | `1.2000` | `SATURADO-NAO-REFINADO` | 0 |
| `ambas` | `1.1000` | `SATURADO-NAO-REFINADO` | 0 |

Identico a 10⁶. A mudanca de `1.2000` para `1.1000` com a troca A e consequencia mecanica do
teto mudar de `1.2` para `1.1`, ja descrita por `T-090` §7 item 3 — **nao e resultado**, e o
refinador nao fabricou digito para ela.

## 11. LOG e LOGFIT — contexto, nenhuma conclusao

`find_theta` e a mesma lambda para os quatro modos, entao os outros dois tambem foram
refinados. Reporto porque nao se silencia numero; nao concluo nada.

| modo | `baseline` | `grade` | `amostras` | `ambas` |
|---|---|---|---|---|
| LOG | `0.546479865920` | `0.546479867406` | `0.545969478082` | `0.545969478661` |
| LOGFIT | `0.628459195130` | `0.628459195965` | `0.629402109832` | `0.629402109215` |

A mesma estrutura de §8 reaparece nos dois: `baseline`/`grade` concordam em `1.5e-9` e
`8.4e-10`, e `amostras`/`ambas` em `5.8e-10` e `6.2e-10` — todas na resolucao de §9. Isto e,
o resultado de §8 nao e propriedade do modo LINEAR: vale para os tres modos que tem minimo
interior. Nao tiro conclusao dai, e `T-090` §7 item 4 tampouco tirou.

## 12. A 10⁶ — pre-checagem, e a correcao de um numero de `T-090`

Rodada antes de pagar as corridas de 10⁹, com o mesmo binario refinado, mudando so `MAX_P`.

| variante | amostras | intervalo | argmin da grade | `theta` refinado |
|---|---|---|---|---|
| `baseline` | `1130` | `[503, 993683]` | `0.914928732183` | `0.914918165457` |
| `grade` | `1130` | `[503, 993683]` | `0.914871623875` | `0.914918161460` |
| `amostras` | `956` | `[503, 992429]` | `0.915678919730` | `0.915582043206` |
| `ambas` | `956` | `[503, 992429]` | `0.915671890630` | `0.915582044617` |

As contagens de amostras e os intervalos reproduzem `T-090` §4.2. Os argmins de grade de
`baseline` e `grade` reproduzem `0.914928732` e `0.914871624`, os dois pontos exatos que
`RC-T-090` Achado 4 mediu.

**A correcao.** `T-090` §5.5 escreveu que a troca A move o `theta` a 10⁶ em *"exatamente
zero"*; `RC-T-090` derrubou, medindo `-5.71e-5` entre os pontos exatos de rede. As duas
leituras eram limitadas pelo instrumento. Refinado, o efeito da troca A a 10⁶ e
**`-3.997e-9`**: nem `0` exato (que o instrumento nao pode afirmar), nem `-5.71e-5` (que era
distancia entre pontos de rede, nao efeito). Como em §8, e zero dentro da resolucao.

O criterio de morte tambem nao dispara a 10⁶ (`3.997e-9 < 1e-6`), mas **a pre-checagem nao e
a medicao**: o criterio e sobre 10⁹, e e §8 que o responde.

## 13. Anomalias — reportadas antes de interpretadas

1. **A largura do bracket bateu no epsilon do `double` e nao e a barra de erro.** Esperado:
   um bracket que estima a incerteza. Observado: `1.110e-16` nas quatro corridas, sete ordens
   abaixo da concordancia real entre corridas independentes (`~2e-9`). E estranho porque a
   instrucao do bundle diz que *"e ela, e nao a contagem de iteracoes, que da a barra de erro
   do numero que a tarefa entrega"* — e neste regime nao da. O teste que distingue bug de
   fenomeno esta feito em §9: a resolucao derivada da curvatura mais `eps` prediz `1.6e-9`, e
   as tres separacoes medidas caem entre `0.4e-9` e `2.1e-9`. **Fenomeno, nao bug:** 60
   iteracoes contraem alem do que a aritmetica `double` resolve. Encaminhado em
   `outbox/propostas.md`.
2. **A separacao total entre `m2_ec_logdetrend` e `m2_ec_fast` a 10⁹ e `4.99e-4`, nao
   `4e-4`.** Esperado, do corpus: `4e-4`. Observado, refinado: `ambas - baseline =
   +4.989895e-4`. Nao e discrepancia de dados — as quantidades a montante reproduzem `T-090`
   exatamente (§4.1) — e sim o mesmo `4e-4` lido sem quantizacao. Isso alcanca `OP-332`, e o
   bundle manda encaminhar por proposta em vez de abrir oportunidade nova. Feito.
3. **As corridas de 10⁹ levaram `3322.6s` a `3339.0s`**, contra `2754.2s` a `2758.0s` medidos
   por `T-090` na mesma maquina e na mesma linha de compilacao — cerca de `1.21x`. Testei se
   era o refinamento: compilei o fonte congelado e o refinado a 10⁶ e cronometrei tres pares
   alternados (`1.6s`/`1.6s`, `1.6s`/`1.6s`, `1.6s`/`1.7s`). **O custo marginal do
   refinamento e no maximo `0.1s`**, e como `find_theta` custa em funcao do numero de
   amostras (`1188`) e nao de `MAX_P`, esse mesmo custo absoluto vale a 10⁹. A diferenca de
   `568s` nao e o refinamento. Nao a atribuo: minhas quatro corridas dividiram a maquina com
   a sessao interativa que as lancou, e `T-090` rodou cinco simultaneas contra as minhas
   quatro, entao a comparacao nao e controlada em nenhum dos dois sentidos. **Corretude nao
   esta em questao** — os controles de §3 e §4 passam todos. Encaminhado como proposta.
4. **A curvatura da bacia dobra de 10⁶ para 10⁹** (`2.76e+1` para `5.88e+1`, comando: ajuste
   de §9 aplicado as duas escalas). Consequencia: o mesmo ruido de `double` compra o dobro de
   resolucao em `alpha` a 10⁹. Reporto porque e regularidade nao pedida; com dois pontos nao
   afirmo tendencia.

## 14. Gate de tautologia — sem objeto, e por que

`OP-286` registra tres entregas seguidas que subiram a R2+ sem rodar o gate de tautologia
(`revisor-critico.md` §3) nem citar que ja fora rodado. Declaro explicitamente para nao
repetir a omissao: o gate e obrigatorio antes de **formula fechada que pretenda descrever
quantidade aritmetica** subir a R2+. **Esta entrega nao propoe formula fechada nenhuma.** Ela
mede onde fica o minimo de uma funcao objetivo fixa, sobre um programa congelado, em quatro
configuracoes. Nao ha expressao em `p` para avaliar em `p` nao-primo, negativo ou zero. O
gate nao tem objeto aqui — mesma leitura que `T-090` §8 fez e que `RC-T-090` nao contestou.

Pelo mesmo motivo o bundle dispensou modelo nulo. Os dois controles que ocupam esse lugar
foram cumpridos: ground truth antes de interpretar (§3) e o controle de efeito nulo, que e o
proprio criterio de morte (§8).

## 15. Limitacoes e o que ficou fora

- **Nenhuma conclusao sobre o valor de `theta_EC`.** `R-09` (`RETRACTIONS.md`, 17/mai/2026)
  retratou *"Σa_p/√p e soma correta para M₂ EC"*, e todo `theta` desta entrega e calculado
  sobre essa soma. **Dez casas decimais sobre uma soma retratada continuam sendo uma soma
  retratada:** mais digitos nao promovem nada. Nada aqui conclui que a soma e a certa, que
  `theta_lin` perto de `0.89` mede GRH, ou que `0.503` esta ao alcance.
- **`C-013` continua retratado.** `F-02_curvas_elipticas.md:30` retrata a interpretacao
  (*"θ_EC = 0.894 mede GRH"*). Esta tarefa mede deslocamento de minimizador entre duas
  configuracoes — pergunta que sobrevive a retratacao e nao a reabre.
- **O numero de §7 e o deslocamento causado pela troca B, nao um `theta` novo.** Ele nao
  torna nenhum `theta_EC` do corpus mais confiavel; torna comparavel duas leituras que antes
  nao eram.
- **Unimodalidade medida so na janela de `±3` passos** (§6), nao no dominio inteiro.
- **Duas escalas, nao um varrimento.** O deslocamento da troca B foi medido a 10⁶
  (`+6.638805e-4`) e a 10⁹ (`+4.989889e-4`). **Dois pontos nao decidem se a dependencia de
  escala decai**, e o bundle proibe concluir sobre isso; ver `outbox/propostas.md`.
- **Uma maquina, uma linha de compilacao, um compilador.** O piso de resolucao de §9 e do
  `double` do `x86_64` com `-O3 -march=native`; outra plataforma pode ter outro.
- **`theta` RAW e escopo de `T-089`** (§10); **LOG e LOGFIT sao contexto** (§11).
- **Nao promovi claim** e nao escrevi fora da `outbox/`. Nao toquei em `legacy/`.

## 16. Anexos e a que cada numero se prende

| arquivo | o que e | como confere |
|---|---|---|
| `codigo/find_theta_refinado.patch` | diff unificado contra o fonte congelado | `cp` + `patch` + `sha256sum` devolve `f35f49b1...` |
| `codigo/refinar-minimizador.sh` | script das oito corridas | executavel; aborta se o digest do fonte nao conferir |
| `tabelas/saida_baseline.txt` | saida bruta de 10⁹, sem troca | topo traz os tres digests |
| `tabelas/saida_grade.txt` | saida bruta de 10⁹, troca A | idem |
| `tabelas/saida_amostras.txt` | saida bruta de 10⁹, troca B | idem |
| `tabelas/saida_ambas.txt` | saida bruta de 10⁹, trocas A e B | idem |
| `tabelas/curva_cv.txt` | `4804` pontos de `CV(alpha)`, `1201` por variante | extraidos das quatro saidas por `grep -F CURVA_CV` |

Toda linha `REFINO` e `CURVA_CV` foi impressa pelo binario; nenhuma foi escrita a mao. As
corridas de 10⁶ da §12 estao citadas dos seus proprios `stdout` e **nao** foram anexadas —
a `outbox` autoriza quatro arquivos de saida e eu os usei para a medicao de 10⁹, que e a que
o criterio de morte julga. Quem quiser reproduzir a §12 roda o mesmo script com `1e6` no
lugar de `1e9`, e custa cerca de 22 segundos.

## research/tarefas/T-090/outbox/resultado.md

---
id: T-090:resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-090
ator: agente-2
estado_execucao: passou
rigor_alcancado: R2
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# T-090 — resultado

## 0. Resposta em uma linha

A separacao de `4e-4` vem **inteiramente da troca B (numero de alvos de amostragem)**; a
troca A (grade de busca em `alpha`) nao contribui nada para o `theta` LINEAR, porque nao
toca a funcao objetivo — ela so re-quantiza o mesmo minimo sobre uma rede diferente, e o
sinal do seu efeito medido **inverte** conforme os dados (`+1.078e-4` sobre os dados do
baseline, `-1.255e-4` sobre os dados de `m2_ec_fast`), enquanto a troca B move o
minimizador na mesma direcao nas duas grades, por um numero inteiro de passos.

## 1. Hipotese pre-registrada

- **Hipotese:** se as duas unicas diferencas restantes entre `m2_ec_fast.cpp` e
  `m2_ec_logdetrend.cpp` sao a grade de busca em `alpha` (troca A) e o numero de alvos de
  amostragem (troca B), entao aplicar as duas sobre `m2_ec_logdetrend` reproduz o
  `theta` LINEAR de `m2_ec_fast`, porque nao sobra nenhuma outra fonte de diferenca.
- **Predicao:** ao rodar as quatro variantes a 10⁹ e ler a linha `LINEAR (mu*pi)`,
  espera-se `0.8938 ± 1e-4` na variante `ambas`, e as variantes `so grade` e `so amostras`
  distribuem a separacao de `4.0e-4` entre as duas trocas.
- **Criterio de sucesso:** a decomposicao existe se `so grade` e `so amostras`, medidas
  separadamente, atribuirem a separacao a uma das duas trocas de forma reproduzivel.
- **Criterio de morte (do bundle, verbatim):** *morre se, com as duas trocas aplicadas, o
  `theta` LINEAR de `m2_ec_logdetrend` nao convergir para `0.8938 ± 1e-4` — porque entao
  existe uma terceira diferenca entre os dois programas que ninguem localizou, e a
  decomposicao proposta esta errada na raiz.* Ver §6 — **nao disparou**.
- **Rigor pretendido:** R2.

## 2. O que foi rodado

Script: `outbox/codigo/decompor-separacao.sh`, uma invocacao por variante e por escala.
Ele confere o `sha256` do fonte congelado **antes** de copiar, aplica as trocas por `sed`,
**verifica por `grep` que cada edicao pegou** (sed silencioso e sed que nao editou), compila
com a linha do cabecalho do proprio fonte, e grava a saida bruta com o digest da copia
editada no topo.

Fontes congelados, digest conferido a cada corrida (comando: `sha256sum`):

| fonte | sha256 | confere com `prova-contexto.md` |
|---|---|---|
| `m2_ec_logdetrend.cpp` | `bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a` | sim |
| `m2_ec_fast.cpp` | `4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e` | sim |

As duas trocas, nos pontos exatos (comando: `grep -n` sobre os dois fontes):

- **troca A**, `m2_ec_logdetrend.cpp:261-262`: `ti<4000` para `ti<3000` e
  `alpha=-0.3+1.0*ti/3999.0` para `alpha=-0.2+0.8*ti/2999.0`, correspondendo a
  `m2_ec_fast.cpp:273-274`;
- **troca B**, `m2_ec_logdetrend.cpp:157-158`: `i<1200` para `i<1000` **e** `*i/1199.0`
  para `*i/999.0` — **as duas constantes juntas**, correspondendo a `m2_ec_fast.cpp:149-150`.
  O script aplica as duas na mesma funcao `aplica_B` exatamente para que nao seja possivel
  trocar so a primeira, que produziria um teto de amostragem perto de `10^7.9` e seria uma
  terceira alteracao.

A copia `baseline` a 10⁹ tem digest `bcedb551...`, **identico ao fonte congelado** (linha
`# copia editada:` de `tabelas/saida_baseline.txt`) — prova de que nenhuma edicao vazou para
a variante que nao devia ter nenhuma. O mesmo vale para a ancora `fast` (`4a367ad3...`).

**Ambiente:** Windows 11 Home 10.0.26200, 12 nucleos (`nproc`), `g++ (MinGW-W64
x86_64-ucrt-posix-seh) 15.2.0`, `g++ -O3 -march=native -std=c++17 -o <bin> <fonte> -lm`.
`MAX_P` e constante de compilacao. Programa monothread (comando:
`grep -nE 'std::thread|#pragma|<thread>|async|omp_'` nos dois fontes — zero acertos; o
padrao mais frouxo `'thread|omp|pragma|async'`, usado na versao anterior deste texto, da 8
acertos — 5 em `m2_ec_fast.cpp` e 3 em `m2_ec_logdetrend.cpp`, todos substring de
`compute_ap_fast` ou do comentario `comput`), e as cinco corridas de
10⁹ rodaram simultaneamente em nucleos distintos. Tempo por corrida: `2754.2s` a `2758.0s`,
sem penalidade de paralelismo aparente (`T-087` mediu `2778.3s` para uma corrida sozinha).

**Dez corridas ao todo:** cinco variantes (`baseline`, `grade`, `amostras`, `ambas`, e
`fast` como ancora) por duas escalas (10⁶ como pre-checagem, 10⁹ como medicao). O baseline
foi **rerodado** em vez de citado, porque custava um nucleo ocioso e torna a linha de base
uma medicao desta tarefa.

## 3. Ground truth — conferido antes de qualquer theta ser lido

Toda corrida imprime a contagem de primos antes da tabela de `theta` (comando:
`grep -iE 'Total:'` sobre as saidas em `tabelas/`):

| escala | esperado | obtido, nas 5 variantes | confere |
|---|---|---|---|
| 10⁶ | `pi(10⁶) = 78498` | `78498` | sim |
| 10⁹ | `pi(10⁹) = 50847534` | `50847534` | sim |

`S2` tambem confere entre as cinco variantes de cada escala: `10089.40` a 10⁶ e
`6433402.87` a 10⁹ — este ultimo identico ao que `T-087` mediu.

## 4. As medicoes

Todos os valores abaixo saem das linhas `LINEAR (mu*pi)` (variantes de
`m2_ec_logdetrend`) e `DETRENDED:` (ancora `m2_ec_fast`) das saidas brutas anexadas em
`tabelas/`. `theta` e `CV` sao os dois numeros dessa linha; `amostras` e `mu` vem das linhas
`N amostras em [...]` e `mu_linear =` da mesma saida.

### 4.1 A 10⁹ — a medicao

| variante | troca A | troca B | amostras | intervalo | `mu` | `theta` LINEAR | `CV` | tempo |
|---|---|---|---|---|---|---|---|---|
| `baseline` | nao | nao | 1188 | `[503, 987972329]` | `0.12652340` | **`0.8934`** | `0.6770` | `2754.4s` |
| `grade` | **sim** | nao | 1188 | `[503, 987972329]` | `0.12652340` | **`0.8935`** | `0.6770` | `2758.0s` |
| `amostras` | nao | **sim** | 994 | `[503, 985581811]` | `0.12652340` | **`0.8939`** | `0.6858` | `2755.3s` |
| `ambas` | **sim** | **sim** | 994 | `[503, 985581811]` | `0.12652340` | **`0.8938`** | `0.6859` | `2755.0s` |
| `fast` (ancora, sem edicao) | — | — | 994 | `[503, 985581811]` | `0.12652340` | **`0.8938`** | `0.6859` | `2754.2s` |

### 4.2 A 10⁶ — a pre-checagem

| variante | amostras | intervalo | `theta` LINEAR | `CV` |
|---|---|---|---|---|
| `baseline` | 1130 | `[503, 993683]` | `0.9149` | `0.7502` |
| `grade` | 1130 | `[503, 993683]` | `0.9149` | `0.7502` |
| `amostras` | 956 | `[503, 992429]` | `0.9157` | `0.7591` |
| `ambas` | 956 | `[503, 992429]` | `0.9157` | `0.7591` |
| `fast` (ancora) | 956 | `[503, 992429]` | `0.9157` | `0.7591` |

`mu = 0.12853071` e `S2 = 10089.40` nas cinco.

### 4.3 Tres reproducoes que nao eram obrigatorias e sairam exatas

1. **`baseline` reproduz `T-087`.** `theta = 0.8934`, `CV = 0.6770`, `1188` amostras em
   `[503, 987972329]` — os quatro numeros que `T-087` mediu para `m2_ec_logdetrend` a 10⁹.
2. **`ambas` reproduz `m2_ec_fast` em toda quantidade impressa**, a 10⁹: `994` amostras em
   `[503, 985581811]`, `mu = 0.12652340`, `S2 = 6433402.87`, `theta = 0.8938`,
   `CV = 0.6859`. Toda quantidade que os dois programas imprimem em comum concorda digito a
   digito; os dois diferem em tempo de parede (`Tempo: 2755.0s` em
   `tabelas/saida_ambas.txt:216` contra `Tempo a_p: 2754.1s` em `:434`), em rotulo de
   progresso, e nas tabelas que so um deles imprime (`M2 tabela — LOGFIT detrend` em `:234`
   contra `M₂ RAW` em `:440` e `M₂ DETRENDED` em `:450`). Esta e a
   evidencia de que as duas trocas sao **as** duas trocas, e que nao sobra uma terceira.
3. **A pre-checagem a 10⁶ reproduz `OP-318`**: `0.9157` (fast) e `0.9149` (logdetrend),
   separacao `8e-4`, com `pi(10⁶) = 78498` nos dois.

`mu` e `S2` sao identicos nas quatro variantes de cada escala, como o bundle previu: `mu`
soma sobre todos os primos, nao sobre as amostras. Nenhuma das trocas os moveu.

## 5. A decomposicao — e por que ela nao e uma soma

### 5.1 O que a leitura ingenua diria, e por que ela esta errada

Lidos como incrementos sobre o baseline, os numeros impressos dao:

- troca A sozinha: `0.8934` para `0.8935`, isto e `+1e-4`;
- troca B sozinha: `0.8934` para `0.8939`, isto e `+5e-4`;
- as duas: `0.8934` para `0.8938`, isto e `+4e-4`.

`1 + 5 = 6`, e nao `4`. A leitura ingenua concluiria que existe um termo de interacao de
`-2e-4` entre as duas trocas. **Nao existe**, e a razao e que `theta` nao e uma quantidade
continua na saida: ele e **um ponto da grade de busca**.

### 5.2 `theta` e quantizado, e as duas grades sao redes diferentes

`find_theta` (`m2_ec_logdetrend.cpp:258-279`) devolve `ba+0.5`, onde `ba` e o `alpha` da
grade que minimizou o `CV`. Logo `theta` so pode assumir valores da rede:

| grade | usada por | formula | passo | meio passo |
|---|---|---|---|---|
| original | `baseline`, `amostras` | `theta = 0.2 + k*(1.0/3999)` | `2.5006e-4` | `1.250e-4` |
| de `m2_ec_fast` | `grade`, `ambas` | `theta = 0.3 + k*(0.8/2999)` | `2.6676e-4` | `1.334e-4` |

Os quatro valores medidos sao pontos exatos dessas redes (comando: `node -e` com a
aritmetica das duas formulas):

| variante | grade | `k` | valor exato na rede | imprime |
|---|---|---|---|---|
| `baseline` | original | 2773 | `0.8934234` | `0.8934` |
| `grade` | fast | 2225 | `0.8935312` | `0.8935` |
| `amostras` | original | 2775 | `0.8939235` | `0.8939` |
| `ambas` | fast | 2226 | `0.8937979` | `0.8938` |

### 5.3 A troca A nao contribui — dois argumentos independentes

**Argumento 1: ela nao pode, porque nao toca a funcao objetivo.** Entre `baseline` e
`grade` **toda** quantidade impressa a montante de `find_theta` e identica: `1188` amostras
no mesmo intervalo `[503, 987972329]`, `mu = 0.12652340`, `S2 = 6433402.87`, o mesmo ajuste
`S2 ~ 166987.7708 * ln(X) + (-1788483.4390)` com `R2 = 0.376120`, e a mesma tabela `M2`
digito a digito. O `CV` no minimo tambem e identico: `0.6770` nas duas. A troca A muda
**quais** `alpha` sao avaliados, nao **o que** e avaliado em cada `alpha`.

**Argumento 2: o sinal do efeito medido inverte.** Medindo a troca A com os dados fixos:

| dados | de | para | efeito da troca A |
|---|---|---|---|
| do `baseline` (1188 amostras) | `0.8934234` | `0.8935312` | `+1.078e-4` |
| de `m2_ec_fast` (994 amostras) | `0.8939235` | `0.8937979` | `-1.255e-4` |

Sinais opostos, e as duas magnitudes abaixo de meio passo das duas grades (`1.250e-4` e
`1.334e-4`). Um efeito real teria direcao consistente; re-quantizacao do mesmo minimo sobre
uma rede deslocada nao tem. **A contribuicao da troca A para o `theta` LINEAR e compativel
com zero, e limitada em modulo por meio passo da grade.**

### 5.4 A troca B contribui, e e a separacao inteira

Medindo a troca B com a grade fixa:

| grade | de | para | efeito da troca B | em passos daquela grade |
|---|---|---|---|---|
| original | `0.8934234` | `0.8939235` | `+5.001e-4` | `2.00` passos exatos |
| de `m2_ec_fast` | `0.8935312` | `0.8937979` | `+2.668e-4` | `1.00` passo exato |

Mesma direcao nas duas grades, e em cada uma o deslocamento e um numero **inteiro** de
passos. Ao contrario da troca A, a troca B muda a funcao objetivo: o conjunto de amostras cai
de `1188` para `994` (parte dos alvos colapsa por deduplicacao de `X`), o intervalo muda de
`[503, 987972329]` para `[503, 985581811]`, o ajuste log muda de `166987.7708 / -1788483.4390`
(`R2 = 0.376120`) para `165737.4882 / -1769211.1781` (`R2 = 0.375183`), e o `CV` no minimo
muda de `0.6770` para `0.6858`/`0.6859`.

As duas medicoes da troca B nao coincidem (`5.001e-4` contra `2.668e-4`) porque cada uma e um
valor quantizado, com incerteza de ate meio passo em cada extremo. Combinando as duas leituras,
o deslocamento real do minimizador causado pela troca B esta em aproximadamente
`[2.5e-4, 5.3e-4]` — intervalo que contem confortavelmente a separacao total de `4.0e-4` e
**exclui zero**.

### 5.5 A resposta a pergunta da tarefa

> quanto da separacao de `4e-4` cada uma explica

| troca | quanto da separacao explica | com que forca isso e afirmado |
|---|---|---|
| A — grade de busca em `alpha` | **nada** | funcao objetivo bit-identica a montante; `CV` no minimo identico; sinal do efeito medido inverte com os dados; modulo sempre abaixo de meio passo |
| B — numero de alvos de amostragem | **toda ela** | muda amostras, intervalo, ajuste log e `CV`; deslocamento de mesmo sinal nas duas grades, inteiro em passos; intervalo estimado `[2.5e-4, 5.3e-4]` contem `4.0e-4` e exclui zero |

A mesma estrutura aparece a 10⁶. Pelo metodo exato de rede da §5.2, a troca A move o `theta`
LINEAR em `-5.7e-5` (`0.2 + 2859/3999 = 0.9149287` para `0.3 + 0.8*2305/2999 = 0.9148716`)
— terceiro sinal medido, e abaixo de meio passo das duas redes (`1.250e-4` e `1.334e-4`); o
valor impresso nao muda (`0.9149` para `0.9149`). A troca B move a separacao inteira de
`8e-4` (`0.9149` para `0.9157`). Duas escalas, mesma conclusao.

## 6. Criterio de morte — nao disparou

O criterio: *morre se, com as duas trocas aplicadas, o `theta` LINEAR nao convergir para
`0.8938 ± 1e-4`*.

Medido na variante `ambas` a 10⁹, linha `LINEAR (mu*pi)` de `tabelas/saida_ambas.txt`:
`theta = 0.8938`.

- lendo o valor impresso: `|0.8938 - 0.8938| = 0.0e-4`, menor que `1e-4`;
- lendo o valor exato da rede: `|0.8937979 - 0.8938| = 2.1e-6`, menor que `1e-4`.

As duas leituras passam, com folga de mais de uma ordem de grandeza, e por isso o criterio
**nao sofre nenhuma ambiguidade de arredondamento aqui**. Nao ha terceira diferenca entre os
dois programas por localizar.

## 7. Anomalias e coisas que nao foram silenciadas

1. **A tolerancia do criterio de morte e mais fina que a resolucao do instrumento.** O
   criterio pede `± 1e-4`, e o passo da grade que produz o numero e `2.6676e-4` — cerca de
   `2.7` vezes maior que a tolerancia inteira. O criterio so pode ser satisfeito se o alvo
   cair praticamente sobre um ponto da rede, e neste caso caiu (`0.8937979` contra `0.8938`,
   distancia `2.1e-6`). **Passou, mas passou por uma propriedade da rede e nao por margem
   experimental**, e um criterio cuja tolerancia esta abaixo do quantum de leitura e fragil
   por construcao. Registrado em `outbox/propostas.md`.
2. **A separacao decomposta (`4e-4`) e da mesma ordem que o passo da grade (`2.5e-4`).**
   Isso nao invalida a decomposicao — ela nao depende de resolver `4e-4` num unico valor, e
   sim de comparar direcoes e passos inteiros entre quatro corridas, como §5.3 e §5.4 fazem.
   Mas significa que **nenhuma** afirmacao desta entrega sobre o valor de `theta` e mais
   precisa que `± 1.3e-4`, e a decomposicao nao atribui a troca B um numero pontual, so um
   intervalo.
3. **O `theta` RAW mudou de `1.2000` para `1.1000` com a troca A**, a 10⁶ e a 10⁹. E o
   comportamento que `OP-318` e `OP-198` ja descrevem — teto da grade de busca —, o bundle
   previu como consequencia mecanica da troca, e `T-089` e quem quantifica. Registrado aqui e
   **nao** reaberto; nenhuma oportunidade nova sobre isso.
4. **`LOG` e `LOGFIT` tambem mudaram com a troca A** (a 10⁹: `0.5466` para `0.5465` e
   `0.6284` para `0.6284`; a 10⁶: `0.5021` para `0.5022` e `0.6659` para `0.6660`), porque
   `find_theta` e a mesma lambda para os quatro metodos. Esperado pelo bundle, fora do escopo
   desta tarefa, e nenhuma conclusao e tirada dai.
5. **`CV` de `amostras` (`0.6858`) e de `ambas` (`0.6859`) diferem em `1e-4`** com dados
   identicos. Consistente com §5.2: o minimo e avaliado em pontos de rede diferentes dentro de
   uma bacia rasa. Nao e discrepancia de dados — as duas corridas concordam em amostras,
   intervalo, `mu`, `S2` e ajuste log.

## 8. Gate de tautologia — nao aplicavel, e por que

`OP-286` registra que tres entregas seguidas subiram a R2+ sem rodar o gate de tautologia nem
citar que ja fora rodado. Declarando explicitamente para nao repetir a omissao: o gate
(`revisor-critico.md` §3) e obrigatorio *antes de qualquer formula fechada que pretenda
descrever quantidade aritmetica* subir a R2+. **Esta entrega nao propoe formula fechada
nenhuma.** Ela mede por que duas configuracoes do mesmo programa congelado, sobre os mesmos
dados, devolvem numeros diferentes — nao ha expressao em `p` para avaliar em `p` nao-primo,
negativo ou zero. O gate nao tem objeto aqui.

Pelo mesmo motivo o bundle dispensou modelo nulo, e o controle que ocupa esse lugar —
**ground truth antes de interpretar** — foi cumprido nas dez corridas (§3).

## 9. Limitacoes e o que ficou fora

- **Nenhuma conclusao sobre o valor de `theta_EC`.** `R-09` retratou "Σa_p/√p e soma correta
  para M₂ EC" e todo `theta` desta tarefa e calculado sobre essa soma. Esta entrega mede a
  diferenca entre duas configuracoes, nao a validade da estatistica. Nada aqui conclui que a
  soma e a certa, que `theta_lin` perto de `0.89` mede GRH, ou que `0.503` esta ao alcance.
- **`C-013` continua retratado.** `F-02_curvas_elipticas.md:30` retrata a interpretacao
  ("θ_EC = 0.894 mede GRH"). Esta tarefa nao a reabre.
- **`theta` RAW e escopo de `T-089`**, nao desta entrega (§7 item 3).
- **A decomposicao vale para o `theta` LINEAR**, o unico eixo da tarefa. Os outros tres
  metodos foram medidos e reportados como contexto (§7 item 4), sem conclusao.
- **Duas escalas, nao um varrimento.** 10⁶ e 10⁹. A conclusao "a troca A nao contribui" e
  sustentada por bit-identidade a montante, que nao depende de escala, mas a magnitude do
  efeito da troca B so foi medida nesses dois pontos.
- **Sem repeticao com seed.** Os programas sao deterministas (crivo segmentado, sem fonte de
  aleatoriedade — comando: `grep -nE 'rand|srand|mt19937|random'` nos dois fontes, zero
  acertos), logo o piso de 20 realizacoes do papel §4 nao se aplica: nao ha realizacao a
  variar. Duas corridas da mesma variante devolveriam os mesmos digitos.
- **A ancora `m2_ec_fast` esta anexada em `tabelas/saida_ambas.txt`**, bloco 3, e nao em
  arquivo proprio: a allowlist da outbox nao declara `saida_fast.txt`. A corrida e a ancora
  da variante `ambas`, e vai rotulada como tal.

## 10. Reproducao

```
SRCDIR=<pasta dos fontes congelados> WORK=<pasta de trabalho> \
  ./outbox/codigo/decompor-separacao.sh <baseline|grade|amostras|ambas|fast> <1e6|1e9> <saida.txt>
```

Saidas brutas verbatim das dez corridas, com o digest do fonte e da copia editada no topo de
cada bloco:

- `tabelas/saida_baseline.txt` — bloco 1 (10⁶), bloco 2 (10⁹);
- `tabelas/saida_grade.txt` — idem;
- `tabelas/saida_amostras.txt` — idem;
- `tabelas/saida_ambas.txt` — idem, mais bloco 3 com a ancora `m2_ec_fast` nas duas escalas.

## research/revisoes/RC-T-094-o-sinal-de-ambas-menos-baseline-a-10-7-depende-do-modo-de-de.md

---
id: RC-T-094
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-094
severidade: bloqueante
estado: aberta
origem: T-094 (revisor-critico: agente-3)
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# RC-T-094 — o sinal de ambas menos baseline a 10^7 depende do modo de detrending e nao so da escala: LOG da +4.659e-4 e LOGFIT +3.173e-3 nas mesmas quatro corridas em que LINEAR da -3.051e-3, e esse teste nao esta na tabela da secao 12

> Parecer de merito. Ator: `agente-3` (o campo nao existe no front matter que
> `revisao-critica.js criar` grava — `OP-108` e `OP-139`, as duas abertas; fica aqui para o
> roteamento ter onde ler).

## Contrato e execução

**O que a entrega promete.** `T-094` prometia medir `ambas - baseline` refinado numa terceira
escala e decidir, contra faixa pre-registrada `[4.889895e-4, 6.738792e-4]`, se a dependencia de
escala decai. Criterio de morte: morre se o valor cair fora da faixa.

**O que de fato mede.** Oito corridas (10⁶ x2, 10⁷ x4, 10⁸ x2), das quais seis anexadas.
Reconferi, sobre a `outbox/` e sem reimplementar nada:

| conferencia | o que rodei | bate? |
|---|---|---|
| `theta_ref` das quatro corridas de 10⁷ e das duas de 10⁸ | linhas `REFINO <modo>` das seis saidas | **sim**, aos 12 digitos |
| `ambas - baseline` a 10⁷ = `-3.050802954e-3` | subtracao das duas linhas `REFINO LINEAR` | **sim** |
| faixa `[4.889895e-4, 6.738792e-4]` = `[4.989895e-4 - 1e-5, 6.638792e-4 + 1e-5]` | aritmetica sobre os dois pontos de `T-093` | **sim** |
| folga abaixo do piso `3.539792e-3` = `354x` a tolerancia | aritmetica | **sim** |
| `pi(N)` nas seis corridas anexadas (`664579`, `5761455`) | linha `Total:` | **sim** |
| §6, bit-identidade `baseline` vs `grade` e `amostras` vs `ambas` | reexecutei os dois `sed`, o `grep -v Tempo:` e o `diff -q` | **sim, identicos** |
| §6, par de sanidade `baseline` vs `amostras` | mesmo comando | **difere**, e nas linhas certas (`1162` vs `978` amostras) |
| §6, nulos `4.458e-9` e `2.963e-9` | subtracao das linhas `REFINO LINEAR` | **sim** |
| §7, curvatura e resolucao a 10⁷ | rodei o `curvatura.js` publicado no proprio §7 sobre `tabelas/curva_cv_1e7.txt` | **sim**: `n=800, c=20.822809, delta=1.769645e-16, res=2.915234e-9` e `n=750, c=21.077595, delta=1.770596e-16, res=2.898339e-9` |
| §9, curvatura e resolucao a 10⁸ | mesmo script sobre as linhas `CURVA_CV` das saidas de 10⁸ anexadas | **sim**: `c=10.705476` / `10.484376`, `res=3.740395e-9` / `3.781966e-9` |
| §10, as sete contagens por janela e `vv` nas seis corridas anexadas | `sed`+`awk` sobre a tabela `M2` | **sim**, celula a celula; e as somas fecham com `amostras em` (`1162`, `978`, `1180`, `989`) |
| §8 e §11, as duas distancias a reta e as tres razoes consecutivas | aritmetica | **sim** |

**A lacuna.** As mesmas seis saidas anexadas trazem `theta_ref` para **quatro** modos de
detrending, nao um. A entrega imprime os quatro em §5 e nunca subtrai os outros tres.
Subtraidos, eles dizem que o sinal da separacao a 10⁷ e propriedade do **par (modo, escala)** —
nao da escala. A entrega conclui em §0 sobre a escala; §11 e §12 negam ter base para isso; e o
teste que decidiria custa tres subtracoes sobre numeros ja impressos no proprio relatorio.

## Achados

### Achado 1 — `bloqueante` — o sinal a 10⁷ e do modo de detrending, e o teste que mostra isso estava dentro da entrega

`ambas - baseline` refinado, calculado das linhas `REFINO <modo>` das **mesmas** corridas
anexadas (nenhuma corrida nova):

| escala | `LINEAR` | `LOG` | `LOGFIT` |
|---|---|---|---|
| 10⁷ | **`-3.050803e-3`** | **`+4.659000e-4`** | **`+3.173213e-3`** |
| 10⁸ | `+1.833662e-3` | `-5.635755e-4` | `+1.644192e-3` |

Fonte das quatro linhas que produzem a coluna `LOG`:
`saida_baseline_1e7.txt:39` — `REFINO LOG 0.047836959240 0.047925915559`;
`saida_ambas_1e7.txt:39` — `REFINO LOG 0.048349449817 0.048391815528`;
`saida_baseline_1e8.txt:39` e `saida_ambas_1e8.txt:39`. Some `0.5` a cada `alpha_refinado`,
como a propria §5 faz.

Tres coisas caem daqui:

1. **A escala em que a serie troca de sinal depende do modo.** Sob `LINEAR` a troca esta entre
   10⁶ e 10⁷; sob `LOG`, entre 10⁷ e 10⁸; sob `LOGFIT` nao ha troca nas duas escalas medidas.
   *"A separacao nao e monotona **na escala**"* (§0) descreve uma curva que so existe depois de
   fixado o modo, e §0 nao declara isso.
2. **A magnitude tambem.** A 10⁷, `LOGFIT` da `+3.173e-3` — praticamente o simetrico do
   `-3.051e-3` de `LINEAR`, mesmas corridas, mesmos dados a montante (a bit-identidade de §6
   vale para os quatro modos, porque `ds` e comum aos quatro). Um efeito cujo sinal inverte ao
   trocar o detrending nao e, sem mais, *"fenomeno da funcao objetivo **entre escalas**"* (§12).
3. **O veredito muda de tamanho, nao de direcao.** Sob `LOG` o valor a 10⁷ tambem cai fora da
   faixa pre-registrada, mas por `2.309e-5` — **`2.3x`** a tolerancia `1e-5`, contra os `354x`
   de `LINEAR` — e **com o sinal preservado** e a mesma ordem de grandeza dos dois pontos
   existentes. Isso nao reabre o criterio (pre-registrado em `LINEAR`, e ele disparou; ver
   *O que nao caiu*), mas desmonta *"a leitura de `OP-332` como decaimento esta **errada na
   raiz**"* (§0): sob o modo de menor `CV` de todas as corridas, o decaimento erra por 2.3
   tolerancias, nao por 354.

**Por que `LOG` nao e um modo descartavel.** `CV` e a propria funcao minimizada, e o seu valor
no minimo mede quanto o modelo falha. Lido da tabela `Metodo | theta | CV` de cada saida:

| corrida | RAW | LINEAR | LOG | LOGFIT |
|---|---|---|---|---|
| `baseline` 10⁷ | `0.9345` | `0.7970` | **`0.5018`** | `0.8348` |
| `ambas` 10⁷ | `1.2006` | `0.7974` | **`0.5053`** | `0.8278` |
| `baseline` 10⁸ | `1.1755` | `0.6745` | **`0.4780`** | `0.9907` |
| `ambas` 10⁸ | `1.4328` | `0.6754` | **`0.4770`** | `0.9893` |

`LOG` tem o menor `CV` nas quatro corridas do produto, e `LINEAR` — o modo do produto — fica com
`CV` de `0.67` a `0.80`: as janelas discordam entre si em 67% a 80% da media **no melhor
alpha**. `OP-304` (aberta) registra, de forma independente, que o documento que se declara base
de `C-013` "elege `LOG = 0.547` como melhor resultado".

Nao estou pedindo que o produto mude de modo — o criterio e de `LINEAR` e assim fica. Estou
medindo que chamar `LOG` de "contexto" e depois concluir sobre o fenomeno so a partir de
`LINEAR` nao e escolha neutra, e a entrega nao a declara como escolha.

**A entrega nao podia concluir sobre `LOG`** — fronteira 4 do bundle: *"`LOG` e `LOGFIT` sao
contexto. [...] Reporte; nenhuma conclusao"*. **Mas podia reportar a subtracao**, que e o mesmo
ato de reportagem que ela ja faz com os `theta` em §5. A fronteira proibe concluir sobre `LOG`;
o que este achado cobra e **nao concluir sobre a escala** enquanto o numero que contradiz a
conclusao esta impresso duas secoes acima.

**Onde a lacuna aparece por escrito.** §12 monta a tabela *"Os testes que distinguem bug de
fenomeno"*, com sete linhas, e fecha: *"**Nenhum teste disponivel nesta tarefa explica o
sinal.**"* O oitavo teste estava disponivel, custava tres subtracoes, e nao esta na tabela.

**Menor conserto:** acrescentar a §12 a tabela de duas linhas acima (`LINEAR`/`LOG`/`LOGFIT` a
10⁷ e 10⁸), trocar a frase de §12 por *"nenhum teste desta tarefa explica o sinal; o modo de
detrending o inverte, e separar (modo x escala) nao e desta tarefa"*, e restringir a segunda
frase de §0 ao objetivo `LINEAR`. **Nenhuma corrida nova.**

### Achado 2 — `maior` — §0 afirma sobre "a escala" o que §11 declara nao ter base para afirmar

§0: *"A separacao **nao e monotona na escala**, e a leitura de `OP-332` como decaimento esta
errada na raiz."*

§11: *"as quatro medicoes nao vem da mesma funcao objetivo"*; *"**Nao concluo** que a
dependencia de escala e — ou nao e — artefato da contagem de janelas"*; *"quatro pontos com
quatro `vv` diferentes nao sustentam lei nenhuma"*.

Se os quatro pontos nao vem da mesma funcao objetivo, nao ha funcao indexada pela escala da qual
se possa predicar monotonia. §11 esta certo, e §0 nao cabe nele. Isto nao e preferencia de
redacao: §0 e a linha que ja se propagou — `propostas.md`, item 1 do material para `OP-332`, a
repete como titulo (*"A serie de `ambas - baseline` troca de sinal duas vezes e nao e
monotona"*), e as duas tarefas que confirmei nesta rodada (`T-096`, `T-097`) nasceram citando-a.

Reforca o achado que o instrumento nao tem barra de erro **estatistica** sobre `theta`: a
`resolucao ~2.9e-9` de §7 e resolucao numerica de localizacao do minimo (`sqrt(eps*CV_min/c)`),
e a entrega a rotula corretamente assim (*"nao ha leitura em que ele seja ruido do
**minimizador**"*). Mas nao existe, em lugar nenhum, estimativa de quanto `theta` se move sob
uma reamostragem **qualquer** igualmente valida — a unica reamostragem medida e a propria troca
B, que e o objeto. Sem isso, "4.6x" e "sinal oposto" sao grandes em relacao a nada.

**Menor conserto:** reescrever a segunda frase de §0 como *"os quatro valores medidos — um por
funcao objetivo, `vv = 4,5,6,7` — nao formam sequencia monotona sob o detrending `LINEAR`, e a
razao `1.330` de `OP-332` nao os descreve"*, e acrescentar a §14 o item *"nao ha estimativa de
deslocamento tipico de `theta` sob reamostragem arbitraria; a unica medida e a troca B"*.

### Achado 3 — `menor` — "4.6x a dos dois pontos existentes" (§0) e 4.6x um e 6.1x o outro

`3.050803e-3 / 6.638792e-4 = 4.60` (10⁶) e `3.050803e-3 / 4.989895e-4 = 6.11` (10⁹). A propria
§8 traz as duas razoes (`-0.217608` e `-6.113962`), e §12 ja escreve certo (*"4.6x a do ponto de
10⁶"*). So §0 generaliza para "os dois".

**Menor conserto:** em §0, *"4.6x o de 10⁶ e 6.1x o de 10⁹"*.

## Explicação rival

**A explicacao mais barata que produz o mesmo resultado, e que a entrega nao excluiu:** o
deslocamento medido nao e propriedade da troca B nem da escala, mas do **minimizador de um `CV`
que muda de definicao em duas direcoes ao mesmo tempo** — o numero de janelas povoadas
(`vv = 4,5,6,7`, ja identificado pela entrega) **e** o modo de detrending (que a entrega imprime
e nao usa). A segunda direcao e a que este parecer mede: fixada a escala 10⁷ e fixados os dados
a montante (bit-identicos por `diff`, §6), trocar so o detrending leva a separacao de
`-3.051e-3` a `+4.659e-4` a `+3.173e-3`. Um observavel que inverte de sinal sob troca do
detrending, com dados identicos, e candidato a artefato da funcao objetivo antes de ser
candidato a fenomeno.

**Foi excluida?** Nao. Nem tentada: o teste nao aparece em §12, e §12 declara que nenhum teste
disponivel explicava o sinal.

**O que esta rival nao afirma.** Nao afirmo que o efeito e artefato — afirmo que a alternativa
barata esta de pe e nao foi medida contra. Tambem nao afirmo qual modo e o certo: isso e
fronteira 4 do bundle, `OP-304` e `T-087`, e nao e desta tarefa nem deste parecer.

**Uma rival mais barata ainda, que tentei e nao sobreviveu:** que a separacao a 10⁷ fosse ruido
do refinador ou da troca de grade. Cai — os dois nulos entre pares bit-identicos dao `4.458e-9`
e `2.963e-9`, e reproduzi os dois; a separacao esta seis ordens acima. Registro como tentativa
fracassada, nao como endosso.

## O que não caiu

Tentei derrubar, e nao consegui:

1. **O veredito do criterio de morte.** Pre-registrado em `LINEAR`, a 10⁷, faixa
   `[4.889895e-4, 6.738792e-4]`; medido `-3.050802954e-3`. **Disparou**, e reconferi a
   aritmetica inteira. Nada neste parecer reabre isso — reinterpretar o criterio depois de ver o
   resultado seria defeito meu, nao conserto da entrega. `estado_execucao: falhou` esta certo, e
   a distincao que §1 faz entre `falhou` e `erro` tambem.
2. **A validacao do instrumento na escala nova.** `pi(N)` confere nas seis corridas anexadas; os
   dois `diff` de bit-identidade dao identico e o par de sanidade difere nas linhas certas; os
   dois nulos passam por `224x` e `337x`. Reexecutei os quatro comandos.
3. **A barra de erro por curvatura.** Rodei o `curvatura.js` que §7 publica e obtive os quatro
   numeros de §7 e os quatro de §9 **em todos os digitos reportados**. A janela fixa em `alpha`
   (`RC-T-093` Achado 1) esta implementada como descrita, e a assimetria `800`/`750` e
   consequencia dela, como §7 explica.
4. **Um teste que a entrega nao fez e que a favorece.** Rodei o mesmo ajuste nas duas variantes
   de controle a 10⁷: `grade` (troca A so) da `c = 20.822840` com `n = 749`, e `amostras`
   (troca B so) da `c = 21.077644` com `n = 800`. Isto e, `c` acompanha os **dados** (troca B) e
   `n` acompanha a **grade** (troca A), exatamente como o argumento de janela de §7 preve.
   Sobrevive, e reforca §7.
5. **O tratamento de `OP-342`.** As duas convencoes de interpolacao diferem por `5.348e-5` a
   10⁷ e o valor esta a `3.66e-3` e `3.71e-3` das duas retas: reconferi, e o veredito de fato
   nao depende da escolha.
6. **A disciplina de fronteira.** Nenhuma formula fechada foi proposta — o gate de tautologia
   nao tem objeto, e a entrega nao ajustou `s ~ N^-g` mesmo tendo quatro pontos. Nenhum claim
   promovido, nada escrito fora de `outbox/`, RAW registrado como teto de grade sem digito
   inventado, e as ausencias (sem nulo a 10⁸, sem 10⁹ rerodado) declaradas em §9 e §14 em vez de
   silenciadas.
7. **O controle de reproducao a 10⁶** e o passo mais forte do relatorio e **nao pude
   conferi-lo**: as saidas de 10⁶ nao estao anexadas porque a allowlist da outbox nao as
   autoriza. Nao conto isso contra a entrega — vai como oportunidade abaixo.

## Menor conserto

Para este parecer deixar de ser bloqueante, basta o Achado 1 — **sem corrida nova**:

1. acrescentar a §12 a tabela de `ambas - baseline` por modo (`LINEAR`/`LOG`/`LOGFIT`, 10⁷ e
   10⁸), com as oito linhas `REFINO LOG` / `REFINO LOGFIT` das saidas anexadas como fonte;
2. trocar a frase *"Nenhum teste disponivel nesta tarefa explica o sinal"* por uma que reconheca
   que o modo de detrending inverte o sinal, e que separar (modo x escala) nao e desta tarefa;
3. restringir a segunda frase de §0 ao objetivo `LINEAR`.

Achados 2 e 3 sao reescrita de escopo e de um numero, e nao bloqueiam sozinhos.

## Oportunidades

1. **Material para `OP-332`, e nao oportunidade nova** (fronteira 5 do bundle proibe abrir uma
   sobre dependencia de escala): a tabela de `ambas - baseline` por modo do Achado 1, e a
   leitura de que a escala em que o sinal troca depende do detrending. `OP-332` carrega hoje a
   razao `1.330` entre dois pontos de mesmo sinal sob `LINEAR`; precisa saber que sob `LOG` os
   dois pontos medidos aqui ja tem sinais opostos entre si.
2. **`OP-344`, aberta nesta rodada** — a allowlist da `outbox/` de T-094 enumera saidas **por
   escala** (`*_1e7`, `*_1e8`) e por isso recusa justamente o controle de reproducao a 10⁶ que
   `agente-cientifico.md` §5 manda fazer quando o resultado surpreende. O passo que a propria
   entrega chama de *"o controle mais forte deste relatorio"* ficou sem `stdout` conferivel, e o
   mesmo aconteceu com `codigo/curvatura.js`, que o executor teve de embutir no corpo do
   `resultado.md`.

## Propostas do executor — decisão

Confirmei as duas, com `node research/ferramentas/propor.js confirmar --task-dir
research/tarefas/T-094 --ator agente-3 --aceitar 1,2`. As duas passam nas tres perguntas
(criterio de morte falseavel presente; sao desta pesquisa; e nascem de numero medido nesta
entrega, com o arquivo citado):

- **`T-096`** — separar dependencia de escala de redefinicao da funcao objetivo, com `CV`
  restrito as 4 janelas comuns;
- **`T-097`** — localizar a troca de sinal entre 10⁶ e 10⁷.

**Ressalva declarada, e nao e recusa:** as duas nascem citando a leitura de §0 que o Achado 2
mede como fora de escopo, e nenhuma delas controla o eixo do Achado 1 (o modo de detrending).
Quem planejar depois deste parecer deve saber disso. Nao reescrevo as propostas — reescrever a
tese e o que me tiraria do papel de critico.

## research/revisoes/RC-T-093-a-entrega-se-sustenta-e-o-revisor-reproduziu-a-pre-checagem-.md

---
id: RC-T-093
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-093
severidade: menor
estado: aberta
origem: T-093 outbox/resultado.md
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# RC-T-093 — a entrega se sustenta e o revisor reproduziu a pre-checagem de 10^6 inteira do zero, batendo nos 12 digitos das quatro variantes; caem duas afirmacoes de independencia: a tabela de curvatura da secao 9 nao sai da receita que ela declara, e as tres separacoes que medem a resolucao sao duas, porque 2.051e-9 = 1.679e-9 + 3.720e-10 por identidade

## Contrato e execução

**Prometido** (`bundle/instrucoes.md`, verbatim da proposta 3 de `T-090`): substituir a busca
em grade de `find_theta` por um refinamento local e medir, **sem quantizacao**, quanto a troca
de amostragem (`1200/1199 -> 1000/999`) desloca o minimizador do `theta` LINEAR a 10⁹.
Criterio de morte: os minimizadores refinados de `baseline` e de `grade` — bit-identicos a
montante — se separarem por mais de `1e-6`.

**Medido.** Oito corridas (quatro variantes por duas escalas) com o `find_theta` refinado,
quatro saidas brutas de 10⁹ e a curva densa do `CV` anexadas. Resposta: `+4.98988872e-4`, com
barra `~2e-9`, no lugar do intervalo `[2.5e-4, 5.3e-4]` de `T-090` §5.4. Criterio de morte nao
disparou (`1.679e-9` contra `1e-6`, folga de fator `596`).

**Lacuna: nenhuma no eixo do contrato.** Todo item que o bundle chamou de obrigatorio esta
cumprido, incluindo os dois que ele destacou como os que estragariam a tarefa: a impressao foi
ampliada de `%.4f` para `%.10f` (sem isso o efeito de `~5e-4` e a tolerancia de `1e-6` seriam
invisiveis) e o argmin de extremo do modo RAW foi detectado e **recusado**, sem fabricar
digito. A entrega ainda faz uma coisa que o bundle **nao** pediu e que a fortalece: refuta,
com medicao, a instrucao do proprio bundle sobre a barra de erro (§9), em vez de obedece-la.

As duas lacunas que encontrei sao de **independencia declarada**, nao de contrato, e estao nos
Achados.

### Conferência independente do revisor

Tudo abaixo foi **executado** pelo revisor, nao lido. Reproduzi a §12 inteira do zero — a
unica parte da entrega cuja saida bruta a allowlist da outbox nao autorizou a anexar.

| o que | como | resultado |
|---|---|---|
| **§12 reproduzida do zero** | `bash outbox/codigo/refinar-minimizador.sh <fonte congelado> <patch> 1e6 <tmp>`, `g++ 15.2.0`, mesma linha de compilacao | **os quatro `theta` refinados batem nos 12 digitos**: `0.914918165457`, `0.914918161460`, `0.915582043206`, `0.915582044617`. Os quatro argmins de grade tambem, e `1130`/`956` amostras, `[503, 993683]`/`[503, 992429]`, `78498` primos, `S2=10089.40` |
| digest do fonte congelado | o proprio script aborta se nao conferir | `bcedb551…`, igual a `prova-contexto.md` |
| o patch reproduz o binario | `cp` + `patch` + `sha256sum` | `f35f49b14b25c9c9…`, identico ao digest da copia `baseline` no topo de `tabelas/saida_baseline.txt` |
| §5.2, §7, §7.1, §8 | as quatro contas refeitas em `node` sobre a coluna `alpha_refinado` das linhas `REFINO LINEAR` das saidas anexadas | **exatas ate o ultimo digito publicado**: leituras `4.989898970e-4` e `4.989878460e-4`, media `4.98988872e-4`, separacoes `1.679e-9` e `3.720e-10`, residuo `2.051e-9` |
| deslocamentos abaixo de meio passo (§5.2) | `node` | confere nas quatro: `1.071e-5`, `1.185e-4`, `1.184e-5`, `1.137e-4` contra `1.2503e-4` e `1.3338e-4` |
| **unimodalidade (§6) recontada** | parser proprio sobre os `4804` pontos de `tabelas/curva_cv.txt`; minimos locais por `cv[i]<cv[i-1] && cv[i]<cv[i+1]`, monotonia estrita dos dois lados | **1 minimo local em 4/4**, descida e subida estritas em 4/4, amplitudes `3.3944e-5`, `4.9469e-5`, `3.3967e-5`, `4.9124e-5` — os quatro numeros da tabela de §6, digito a digito |
| terceira verificacao de §6 | argmin da curva densa contra o refinado | `5.44e-7`, `1.78e-7`, `5.91e-7`, `3.33e-7` — reproduz a faixa `1.8e-7 – 5.9e-7` declarada, e todas dentro de um passo denso |
| **o ruido de `CV`, medido diretamente** — o que a entrega **nao** fez | quarta diferenca finita sobre os `1201` pontos de cada variante, mediana absoluta / `0.6745` / `sqrt(70)` | `sigma = 1.57e-16` a `1.77e-16`, contra `eps*CV = 1.50e-16` **assumido** por §9. A premissa esta certa a 5–18% — ver *O que não caiu* |
| curvatura de §9 | ajuste de minimos quadrados pela receita declarada | **nao reproduz** — Achado 1 |
| independencia das tres separacoes de §9 | `node` | **nao ha tres** — Achado 2 |
| baseline e grade estao na mesma funcao objetivo | quartico ajustado a curva de `baseline`, avaliado nos `alpha` de `grade` na janela comum | desvio maximo `2.274e-13` sobre `CV ~ 0.677` — a bit-identidade a montante se ve na **forma** da funcao, e nao so no argmin |
| "`RC-T-090` nao contestou o gate de tautologia" (§14) | leitura de `RC-T-090`, congelada no bundle | confere, e e mais forte do que a entrega diz: `RC-T-090` **endossa** explicitamente em *O que não caiu* |
| §12 corrige `T-090` §5.5 | `RC-T-090` Achado 4 | confere: `-5.71e-5` era distancia entre pontos de rede; o valor refinado e `-3.997e-9`, que reproduzi |
| linguagem (papel §5) | `grep -ioE` por trivial, obvio, claramente, consequencia direta, basta ver, evidentemente em `resultado.md` e `propostas.md` | **zero acertos** |
| allowlist da outbox | `bundle/outbox/MANIFESTO.md` contra `ls` da outbox | confere: os 9 arquivos entregues estao todos declarados |

Nenhuma afirmacao de **ausencia sobre fonte externa** (pergunta 9 do papel) aparece na
entrega. As afirmacoes de ausencia que ela faz sao sobre artefatos congelados no proprio
bundle (`RC-T-090`, `RETRACTIONS.md`, `F-02`), e conferem. A unica que toca documento fora do
bundle esta na proposta 2 (`zeros_LE_v2.cpp` publica "precisao 10^-13" em
`R3_ZEROS_LE_12528a1.md:37`) e vem com a recusa explicita do executor em afirmar qualquer
coisa sobre ela — *"nao medi aquele caso e nao afirmo nada sobre ele"*. Marcada corretamente.

## Achados

### Achado 1 — `menor` — a tabela de curvatura de §9 nao sai da receita que §9 declara, e a concordancia "ate o setimo algarismo" que ela publica e artefato de uma janela nao declarada

§9 escreve: *"Ajustando `CV = c*(alpha-alpha_min)^2 + ...` por minimos quadrados nos **201
pontos centrais** de `tabelas/curva_cv.txt`"*, e publica `c = 5.876944e+1` (`baseline`),
`5.876924e+1` (`grade`), `5.863840e+1` (`amostras`), `5.863891e+1` (`ambas`). Fecha com:
*"A curvatura de `baseline` e de `grade` concorda ate o setimo algarismo (`5.876944e+1` contra
`5.876924e+1`) — mais uma medicao da bit-identidade a montante"*.

Rodado pelo revisor, ajuste de `c2*t^2 + c1*t + c0` por equacoes normais sobre exatamente os
201 pontos centrais de cada bloco de `curva_cv.txt`:

| variante | publicado em §9 | 201 pontos centrais, medido | janela em `alpha` |
|---|---|---|---|
| `baseline` | `5.876944e+1` | `5.876328e+1` | `±1.2503e-4` |
| `grade` | `5.876924e+1` | **`5.870404e+1`** | `±1.3338e-4` |
| `amostras` | `5.863840e+1` | `5.863208e+1` | `±1.2503e-4` |
| `ambas` | `5.863891e+1` | **`5.870237e+1`** | `±1.3338e-4` |

A causa e mecanica e esta na propria varredura: `curva_cv.txt` usa `200` pontos por **passo da
grade daquela variante**, e os passos sao diferentes (`2.500625e-4` contra `2.667556e-4`).
"201 pontos centrais" e, portanto, uma janela de `±1.2503e-4` em `baseline`/`amostras` e de
`±1.3338e-4` em `grade`/`ambas` — `6.7%` mais larga. Como a bacia nao e uma parabola exata (o
quartico ajustado da `c4 ~ -2.9e+3`), a janela mais larga puxa `c` para baixo, e a comparacao
sai contaminada pela largura da janela e nao pela funcao.

**Fixando a janela em `alpha` — `±1.2503e-4` nas quatro — o revisor reproduz a tabela
publicada:** `grade` da `5.876924e+1` (exatamente o numero de §9) e `ambas` da `5.863892e+1`
(contra `5.863891e+1`). Isto e, §9 de fato usou janela casada; o texto e que descreve outra
coisa.

Alcance, e ele e estreito:

1. **a conclusao de §9 nao depende disso.** A resolucao e `sqrt(delta/c)`, e vai com
   `c^-1/2`: entre `5.8704e+1` e `5.8769e+1` a resolucao esperada muda de `1.600e-9` para
   `1.599e-9`. Sob **qualquer** das duas receitas, o revisor obtem `1.599e-9` a `1.612e-9`, e
   o `~2e-9` publicado sobrevive intacto;
2. **a afirmacao fisica esta certa, e e mais forte do que §9 a fez.** Ajustando um quartico
   sobre a janela cheia — que remove a contaminacao de largura em vez de casa-la —, o revisor
   mede `c2 = 5.876918e+1` para `baseline` **e** `5.876918e+1` para `grade`: concordancia ate
   o oitavo algarismo, contra o setimo reivindicado. O par `amostras`/`ambas` da `5.863877e+1`
   e `5.863878e+1`;
3. **o que cai e a reprodutibilidade da receita**, e ela e exigida: `bundle/instrucoes.md`
   fecha com *"Afirmacao sobre o estado do repositorio nomeia o comando que a produziu
   (`AGENTS.md` 2.10)"*. §9 e §13 item 4 nomeiam *"o ajuste de §9"*, e §9 nao nomeia comando
   nenhum — o ajuste e a unica conta da entrega que nao foi impressa pelo binario nem vem de
   script na outbox. §16 declara que *"toda linha `REFINO` e `CURVA_CV` foi impressa pelo
   binario"*, o que e verdade e nao alcanca esta tabela.

**Menor conserto.** Trocar *"nos 201 pontos centrais"* por *"numa janela de `±1.2503e-4` em
`alpha`, a mesma nas quatro variantes — 201 pontos nas de passo `2.5006e-4` e 187 nas de passo
`2.6676e-4`; janela casada em `alpha`, e nao em contagem de pontos, porque a bacia nao e
parabola exata e a largura da janela desloca `c`"*, e acrescentar ao lado o comando que
produziu a tabela. Se o ajuste nao couber na allowlist como script, uma linha de `node -e`
citada em §9 ja satisfaz `AGENTS.md` 2.10.

### Achado 2 — `menor` — §9 conta tres separacoes independentes e ha duas: a terceira e a soma exata das outras duas, e §7.1 apresenta essa mesma soma como confirmacao por medicao direta

§9 tabela *"as tres separacoes medidas entre pares que **deveriam** dar zero ou concordar"*:
`baseline` vs `grade` = `1.679e-9`; `amostras` vs `ambas` = `3.720e-10`; leitura 1 vs leitura 2
= `2.051e-9`. E conclui: *"Previsao derivada `1.6e-9`, observado `0.4e-9` a `2.1e-9`"*.

Recalculado pelo revisor em `node`, sobre os mesmos quatro `alpha` refinados:

```
leitura1 - leitura2 = (amostras - baseline) - (ambas - grade)
                    = (grade - baseline) + (amostras - ambas)
                    = 1.679e-9 + 3.720e-10 = 2.051e-9      (identico ao bit)
```

Nao e coincidencia numerica: e identidade algebrica. A terceira linha da tabela **e** a soma
das duas primeiras, sempre, quaisquer que fossem os valores. Ha **duas** medicoes
independentes, nao tres, e o extremo superior da faixa citada (`2.1e-9`) e derivado dos outros
dois pontos — a faixa observada de fato e `0.4e-9` a `1.7e-9`.

O mesmo numero reaparece uma terceira vez em §7.1, e ali a leitura e mais forte do que a conta
permite. §7.1 monta a decomposicao 2x2, mede *"residuo de nao-aditividade `+2.051e-9`"* e
conclui: *"**Nao ha termo de interacao**, e a explicacao que `T-090` deu para o `6 != 4` fica
confirmada por **medicao direta**"*. Mas

```
residuo = soma - junto = [(grade-baseline) + (amostras-baseline)] - (ambas-baseline)
        = (grade - baseline) + (amostras - ambas)
```

— outra vez as duas mesmas parcelas, conferido bit a bit pelo revisor. Uma vez que os dois
controles de nulidade de §8 passam, o residuo de nao-aditividade **esta obrigado** a ser da
ordem deles. Ele nao e uma terceira medicao que confirma; ele e a soma das duas primeiras,
reescrita.

Alcance, e aqui e importante nao exagerar o achado na direcao oposta:

1. **a conclusao de §9 sobrevive.** Com as duas independentes — `1.679e-9` e `3.720e-10` —
   contra a previsao derivada `1.599e-9` a `1.612e-9`, o `~2e-9` continua sustentado. E o
   revisor acrescentou a essa sustentacao uma medicao que a entrega nao tinha: o ruido de `CV`
   medido diretamente da curva da `sigma = 1.57e-16`, contra `eps*CV = 1.50e-16` assumido —
   isto e, a **premissa** de §9, nao so a sua predicao, esta conferida;
2. **a barra que acompanha o produto continua sendo `2.051e-9`, e por bom motivo.** O produto
   de §7 e uma diferenca de dois minimizadores refinados, e `2.051e-9` e exatamente a
   discordancia entre as duas leituras dessa diferenca. Que ela seja algebricamente igual a
   soma dos dois nulos nao a torna menos apropriada como barra — torna-a apenas nao
   independente deles;
3. **§7 nao cai.** A queda de `2.334e-4` para `2.051e-9` entre as duas leituras e o resultado
   da tarefa, e continua sendo. Que ela seja consequencia dos controles de nulidade passarem e
   o que se esperava de um refinador que funciona — e §8 ja declara, com todas as letras, que
   o criterio de morte e controle de nulidade e nao mede a troca B. **A entrega faz essa
   declaracao para §8 e nao a faz para §7.1 e §9**, e e so essa assimetria que este achado
   registra;
4. o que cai e a palavra **"tres"** em §9, o extremo `2.1e-9` da faixa observada, e a
   expressao *"confirmada por medicao direta"* em §7.1.

**Menor conserto.** Em §9: *"duas separacoes independentes — `1.679e-9` e `3.720e-10` —, cuja
soma e, por identidade, a discordancia `2.051e-9` entre as duas leituras de §7; previsao
derivada `1.6e-9`, observado `0.4e-9` a `1.7e-9`"*. Em §7.1: trocar *"fica confirmada por
medicao direta"* por *"segue dos dois controles de nulidade de §8: `residuo = (grade -
baseline) + (amostras - ambas)` por identidade, e com os dois nulos na resolucao do instrumento
nao sobra espaco para termo de interacao acima de `~2e-9`"*.

## Explicação rival

**A rival mais barata:** *o refinamento nao mediu nada — `baseline` e `grade` rodam sobre dados
bit-identicos, logo minimizam a mesma funcao; `amostras` e `ambas` idem. As duas leituras da
troca B sao, por construcao, a mesma quantidade calculada duas vezes, e a concordancia de
`2.051e-9` entre elas e tautologia de refinador que converge, nao evidencia sobre a troca B.*

Ela e barata, e cabe inteira nos numeros. **Ela esta parcialmente certa, e a entrega ja a
concede** — mas so no lugar em que a concede: §8 diz, sem rodeio, *"O que este criterio nao
mede: ele nao mede o efeito da troca B. E um controle de nulidade — o unico ponto desta tarefa
em que a resposta se sabia de antemao"*. O Achado 2 e exatamente esta rival aplicada aos dois
lugares onde a entrega **nao** a concedeu (§7.1 e a contagem de §9).

**Onde ela falha, e por que o produto sobrevive:** a rival explica a *concordancia*, e nao o
*valor*. `+4.98989e-4` nao e a concordancia entre duas leituras — e a distancia entre o minimo
de `f_baseline` e o minimo de `f_amostras`, duas funcoes objetivo diferentes porque os dados
mudaram (`1188 -> 994` amostras, intervalo, `Log fit`, `R2`, todos conferidos identicos a
`T-090` em §4.1). Nenhuma tautologia produz esse numero: ele so podia sair de rodar as duas. E
ha um teste que a rival nao sobrevive e que a entrega fez sem chama-lo assim: `baseline` e
`grade` chegam ao mesmo ponto **por lados opostos** (`-1.07e-5` e `-1.19e-4`, de pontos de rede
separados por `1.078e-4`), o que separa *"convergiu"* de *"nao se moveu"*.

**Segunda rival, testada e derrubada pelo revisor:** *a bacia tem estrutura fina e cada
refinamento caiu num minimo local diferente ditado pelo bracket* — a leitura alternativa do
criterio de morte que `RC-T-090` Achado 3 levantou. Derrubada por medicao, e eu recontei os
pontos em vez de aceitar a tabela: **um** minimo local em `1201` pontos, nas quatro variantes,
com descida e subida estritamente monotonas. Limite herdado, e a entrega o declara em §6: isto
vale na janela de `±3` passos, nao no dominio inteiro — e o proprio modo RAW e a prova de que o
dominio inteiro nao e unimodal em todos os modos.

**Terceira rival, testada e derrubada pelo revisor:** *os numeros de §12 nao existem, porque a
saida bruta de 10⁶ nao foi anexada.* Era a rival com mais chance de pegar: §12 corrige um
numero de `T-090`, §15 a usa como um dos dois pontos de escala e a proposta 4 constroi sobre
ela a tabela que vai para `OP-332` — tudo sobre `stdout` que ninguem podia ver. Derrubada
rodando: `outbox/codigo/refinar-minimizador.sh` com `1e6`, do fonte congelado, e os quatro
`theta` refinados batem nos **12 digitos publicados**, junto com argmins, contagens de amostra,
intervalos, `78498` primos e `S2=10089.40`. §16 estava certa ao dizer que custa cerca de 22
segundos; custou isso. **A ausencia do anexo e limite da allowlist da outbox, nao lacuna da
entrega**, e a entrega declarou o motivo em §16 — que e a diferenca entre numero sem fonte e
numero cuja fonte e regeneravel.

## O que não caiu

- **O produto.** `+4.98988872e-4` com barra `~2e-9`, no lugar do intervalo `[2.5e-4, 5.3e-4]`
  de `T-090` §5.4. Reconferi as duas leituras e a media na coluna `alpha_refinado` das saidas
  anexadas: exatas.
- **O criterio de morte, e a leitura dele.** `1.679e-9` contra `1e-6`. E a entrega faz a coisa
  dificil: declara em §8 que esse criterio **nao** mede o efeito da troca B, em vez de colher
  a folga de fator `596` como se fosse resultado.
- **§12 inteira, agora com fonte.** Reproduzi as quatro corridas de 10⁶ do zero e bati nos 12
  digitos. O `-3.997e-9` que corrige o *"exatamente zero"* de `T-090` §5.5 e o `-5.71e-5` de
  `RC-T-090` Achado 4 esta medido e e reprodutivel.
- **A unimodalidade, recontada e nao aceita de tabela.** 1 minimo local em `1201` pontos, 4/4,
  monotonia estrita dos dois lados, amplitudes digito a digito. O achado `menor` que
  `RC-T-090` deixou aberto sobre `T-090` esta fechado por medicao, e era essa a razao de a
  tarefa existir.
- **A premissa de ruido de §9, que a entrega assumiu e nao mediu — e que eu medi.** Quarta
  diferenca finita sobre a curva densa da `sigma = 1.57e-16` a `1.77e-16` contra
  `eps*CV = 1.50e-16` assumido: a premissa esta certa a 5–18%. O Achado 2 tira uma perna da
  sustentacao de §9 e esta medicao poe outra, mais funda, no lugar.
- **A bit-identidade a montante, medida na forma da funcao e nao so no argmin.** O quartico
  ajustado a curva de `baseline`, avaliado nos `alpha` de `grade`, erra no maximo `2.274e-13`
  sobre `CV ~ 0.677`. §9 reivindicou isso pela curvatura e o Achado 1 derruba **a receita**; a
  afirmacao sobrevive por outra medida, mais forte.
- **O caso de fronteira.** RAW saturado nas quatro corridas e nas duas escalas, marcado
  `SATURADO-NAO-REFINADO`, `0` iteracoes, nenhum digito fabricado. Li o patch: a guarda e
  `bi<=0 || bi>=NT-1`, estruturalmente correta. Era o que o bundle mais temia e nao aconteceu.
- **A impressao ampliada.** `%.4f -> %.10f`. Sem ela a tarefa inteira teria virado ruido, e a
  entrega trata isso como a instrucao central do bundle, que era.
- **A extracao verbatim da funcao objetivo.** Conferi o diff linha a linha: `cv_at` e o corpo
  original de `find_theta`, e a unica alteracao e `if(vv<4)continue` -> `if(vv<4)return 1e30`,
  que com `bc` iniciando em `1e30` e comparacao estrita `d<bc` reproduz o `continue` no estagio
  de varredura. A entrega declara exatamente isto, e esta certa.
- **Os controles do bundle.** Ground truth antes de qualquer `theta` lido, nas oito corridas;
  regressao contra `T-090` §4.1 digito a digito; digest da copia `baseline` identico ao do
  fonte refinado sem edicao; grep de residuo nos dois sentidos em cada `sed` — este ultimo
  acrescimo do executor sobre a receita de `T-090`, e e o que distingue `sed` que casou inteiro
  de `sed` que casou em parte.
- **O gate de tautologia**, corretamente declarado **sem objeto**: a entrega nao propoe formula
  fechada, mede onde fica o minimo de uma funcao objetivo fixa. `RC-T-090` nao so nao contestou
  a mesma leitura em `T-090` — endossou-a.
- **As fronteiras.** RAW mandado para `T-089`; LOG e LOGFIT reportados como contexto sem
  conclusao; dependencia de escala encaminhada a `OP-332` por proposta, sem oportunidade nova,
  como o bundle exigiu; `C-013` nao reaberto; nada promovido a claim; nada escrito fora da
  outbox nem em `legacy/`.
- **§15, que e o paragrafo mais dificil de escrever da entrega.** Dez casas decimais sobre uma
  soma retratada por `R-09` continuam sendo uma soma retratada, e a entrega escreve isso ela
  mesma, sem que ninguem a obrigasse.
- **A honestidade de §13.** Tres anomalias reportadas antes de interpretadas, incluindo uma
  (`1.21x` no tempo de corrida) que a entrega mediu, testou a hipotese obvia, excluiu, e
  **recusou-se a atribuir**.
- **O rigor R2.** Duas escalas e quatro configuracoes — a entrega poderia ter reivindicado mais
  pela tabela do papel §5 e nao reivindicou.

## Oportunidades

Secao exigida por `revisor-critico.md` §9 e ausente do template de `revisao-critica.js`
(`OP-272`, ja aberta — nao registrei duplicata).

- **As seis propostas do executor foram decididas por mim antes deste parecer**, como a porta
  `PROPOSTAS_PENDENTES` exige. Cinco aceitas, uma recusada:
  - propostas 1, 2 e 3 **aceitas** e encaminhadas a fila como `OP-339`, `OP-340` e `OP-341`,
    com o texto de quem mediu preservado verbatim, a busca de duplicata refeita por `grep` em
    `research/oportunidades/` (unico acerto proximo, `OP-288`, e outro objeto; `OP-330` e
    `OP-331` medem quantizacao grossa, estas medem o extremo oposto) e a conferencia do revisor
    acrescentada em bloco separado do texto do executor;
  - proposta 5 **aceita** e criada como `T-094`;
  - proposta 4 **aceita como material, e deliberadamente NAO transformada em oportunidade**: o
    bundle proibe abrir oportunidade nova sobre a dependencia de escala e manda anexar a
    `OP-332`, que esta `aberta`. `oportunidades.js` nao tem comando de anexar e o `papel_alvo`
    declarado e `curador`, entao registro aqui, para que a medicao nao morra na pasta: refinada,
    a razao entre escalas e `1.330` (`6.638792e-4` a 10⁶ contra `4.989895e-4` a 10⁹,
    `ambas - baseline`), e nao `1.984` como as leituras quantizadas davam — **o fator 2 de
    `OP-332` era em boa parte artefato de quantizacao**, com as duas leituras errando em
    direcoes opostas. Continuam sendo dois pontos e nada se conclui sobre a tendencia. Confiri
    as quatro entradas da tabela da proposta contra as saidas anexadas e a §12 que reproduzi:
    conferem;
  - proposta 6 (refinar o eixo RAW) **recusada**. O proprio executor escreveu *"se `T-089` ja
    cobre isto, o revisor deve recusar esta proposta — nao li `T-089`, que nao esta no bundle"*.
    Li: `T-089` esta em `contexto_pendente` e se chama *"medir se `theta_EC` RAW tem minimo
    interior quando a grade de busca em `alpha` e alargada"*, com criterio de morte sobre os
    dois programas devolverem RAW igual com a grade alargada. E a mesma pergunta, pelo mesmo
    caminho. Recusada por duplicata, e a hedge do executor estava certa.
- **Achados 1 e 2 nao viram oportunidade.** Os dois se consertam com uma clausula cada, dentro
  da entrega, e nenhum pede experimento novo — pedi-lo seria bloqueio disfarcado (papel §10).
- **`OP-108` reproduzida hoje, sem duplicata nova.** Chamei `revisao-critica.js criar` **com**
  `--ator agente-2` e o front matter deste parecer saiu sem campo `ator`. Ja medido; nao abri
  duplicata.
- **`OP-150`/`OP-212` reproduzidas hoje, sem duplicata nova.** `propor.js confirmar` gravou
  **recusada** em `outbox/propostas.md` para as propostas 1, 2, 3 e 4 — as quatro que eu
  **aceitei** —, com o motivo *"encaminhar por oportunidades.js criar"*. O registro permanente
  diz o contrario da decisao. Ja medido nas duas oportunidades citadas; anoto aqui so para que
  o leitor deste parecer nao leia a outbox e conclua rejeicao.
- **Nada de novo aberto por este parecer** alem das tres oportunidades do executor e da tarefa
  `T-094`.

## Menor conserto

O parecer e `menor` e nao bloqueia integracao. Os dois consertos, juntos, sao tres clausulas:

1. §9, receita da curvatura: trocar *"nos 201 pontos centrais"* por *"numa janela de
   `±1.2503e-4` em `alpha`, a mesma nas quatro variantes"*, e nomear o comando que produziu a
   tabela (`AGENTS.md` 2.10);
2. §9, contagem: *"duas separacoes independentes, cuja soma e por identidade a discordancia
   entre as duas leituras de §7"*, e faixa observada `0.4e-9` a `1.7e-9`;
3. §7.1: trocar *"confirmada por medicao direta"* por *"segue por identidade dos dois controles
   de nulidade de §8"*.

Nenhum deles muda um numero da entrega.

## research/revisoes/RC-T-090-a-decomposicao-se-sustenta-e-foi-reconferida-pelo-revisor-na.md

---
id: RC-T-090
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-090
severidade: menor
estado: aberta
origem: T-090 outbox/resultado.md
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# RC-T-090 — a decomposicao se sustenta e foi reconferida pelo revisor na aritmetica das duas redes: a troca A nao contribui por bit-identidade a montante e a troca B desloca o minimizador em passos inteiros nas duas grades; caem cinco afirmacoes de precisao, entre elas um comando declarado com zero acertos que devolve 8 e um exatamente zero que o metodo exato da propria entrega mede em 5.7e-5

## Contrato e execução

**Prometido.** Rodar `m2_ec_logdetrend.cpp` a 10⁹ com a amostragem e a grade de `alpha` de
`m2_ec_fast.cpp` aplicadas uma de cada vez, e isolar de qual das duas vem a separacao de
`4e-4` entre `0.8938` e `0.8934` que `T-087` mediu. Criterio de morte: com **as duas**
trocas aplicadas, o `theta` LINEAR nao convergir para `0.8938 ± 1e-4`.

**Medido.** Dez corridas — cinco variantes (`baseline`, `grade`, `amostras`, `ambas`, e
`fast` como ancora) por duas escalas (10⁶ e 10⁹) —, com a saida bruta das dez anexada em
`outbox/tabelas/`. Resposta: a troca B (amostragem `1200/1199 -> 1000/999`) responde pela
separacao; a troca A (grade `4000 / -0.3+1.0*ti/3999` -> `3000 / -0.2+0.8*ti/2999`) nao
contribui. Criterio de morte nao disparou: `ambas` deu `0.8938`.

**Lacuna: nenhuma no eixo do contrato.** A pergunta pedia *qual das duas*, e a entrega
responde *qual das duas* com dois argumentos independentes para a troca A e uma medicao em
passos inteiros para a troca B. O que ela nao faz — dar a magnitude da troca B como numero
em vez de intervalo — ela declara que nao faz (§7 item 2, §9) e propoe como tarefa.

### Conferencia independente do revisor

Nao recompilei nem rerodei: uma corrida a 10⁹ custa `~2755 s` e a entrega anexa as dez
saidas brutas. Confiri o que se confere sem rodar, e tudo abaixo foi executado pelo revisor
sobre os artefatos congelados no bundle.

| o que | como | resultado |
|---|---|---|
| digest dos dois fontes | `sha256sum *.cpp` | `4a367ad3…` e `bcedb551…`, identicos aos de `resultado.md` §2 e de `prova-contexto.md` |
| unicidade dos alvos de `sed` | `grep -n` por `i<1200`, `*i/1199.0`, `ti<4000`, `-0.3+1.0*ti/3999.0` em `m2_ec_logdetrend.cpp` | **uma** ocorrencia cada (linhas `158`, `158`, `261`, `262`) — nenhuma edicao pode ter vazado para outra linha |
| bit-identidade a montante entre `baseline` e `grade` a 10⁹ | `diff` dos blocos 2 | difere so em: cabecalho, linhas de progresso, `Tempo`, os quatro `theta`/`CV`, a coluna `S2lf/X^a` do diagnostico e a linha `PROGRESSO`. **Amostras, intervalo, `mu`, `S2`, `Log fit`, `R2` e a tabela `M2 — LOGFIT detrend` sao identicos digito a digito.** A unica coluna que difere e *a jusante* de `find_theta` (usa o `alpha` vencedor), logo o argumento 1 da §5.3 sobrevive |
| aritmetica das duas redes (§5.2) | recalculada em `node` | **exata**: `0.2+2773/3999 = 0.8934234`; `0.3+0.8*2225/2999 = 0.8935312`; `0.2+2775/3999 = 0.8939235`; `0.3+0.8*2226/2999 = 0.8937979`. Passos `2.5006e-4` e `2.6676e-4`. Os deslocamentos da troca B dao `1.9999999999997` e `0.9999999999996` passos — inteiros ate o ultimo bit |
| efeito da troca A (§5.3) | idem | `+1.0782e-4` e `-1.2555e-4`. Sinais opostos, confirmado |
| `ambas` reproduz `fast` a 10⁹ (§4.3.2) | leitura dos blocos 2 e 3b de `saida_ambas.txt` | `994` amostras em `[503, 985581811]`, `mu = 0.12652340`, `S2 = 6433402.87`, RAW `1.1000`/`1.6210`, LINEAR-DETRENDED `0.8938`/`0.6859`, e os sete `n` de janela (`154, 159, 158, 159, 158, 159, 47`) — **todos batem**. Ver Achado 2 para o que nao bate |
| `baseline` reproduz `T-087` (§4.3.1) | `T-087/outbox/resultado.md` congelado no bundle | `0.8934`, `CV 0.6770`, `1188` amostras em `[503, 987972329]` e `2778.3 s` conferem (`:95`, `:149`, `:65`) |
| ground truth (§3) | `grep -i "Total:"` nas dez saidas | `78498` em 5/5 a 10⁶ e `50847534` em 5/5 a 10⁹ |
| `R-09` retratou a soma (§9) | `REGISTRY.md:229` | confere; claim `C-012`, 17/mai. `F-02_curvas_elipticas.md:30` retrata `C-013` ("θ_EC = 0.894 mede GRH") — confere |
| allowlist da outbox (§9) | `bundle/outbox/MANIFESTO.md` | confere: `saida_fast.txt` nao esta declarada, e a ancora vai como bloco 3 de `saida_ambas.txt` |
| ausencia de aleatoriedade (§9) | `grep -nE` por `rand`, `srand`, `mt19937`, `random` nos dois fontes | **zero acertos**, como declarado. A dispensa do piso de 20 realizacoes esta correta |
| ausencia de paralelismo (§2) | `grep -nE` por `thread`, `omp`, `pragma`, `async` nos dois fontes | **8 acertos**, nao zero — Achado 1 |

Nenhuma afirmacao de **ausencia sobre fonte externa** (pergunta 9 do papel) aparece na
entrega: as tres que ela faz sao sobre artefatos congelados no proprio bundle, com o comando
ao lado. Duas conferem; a terceira e o Achado 1.

## Achados

### Achado 1 — `menor` — o comando que a entrega declara com "zero acertos" devolve 8 acertos nos mesmos fontes

`resultado.md` §2 escreve: *"Programa monothread (comando: grep -nE 'thread|omp|pragma|async'
nos dois fontes — zero acertos)"*.

Rodado pelo revisor sobre os fontes congelados do proprio bundle:

```
m2_ec_fast.cpp:96:int compute_ap_fast(i64 p){
m2_ec_fast.cpp:136:    // Segmented sieve + on-the-fly a_p computation
m2_ec_fast.cpp:163:        int ap=compute_ap_fast(p);
m2_ec_fast.cpp:194:            int ap=compute_ap_fast(p);
m2_ec_fast.cpp:217:    // Compute drift and detrend
m2_ec_logdetrend.cpp:92:int compute_ap_fast(i64 p){
m2_ec_logdetrend.cpp:169:        int ap=compute_ap_fast(p);
m2_ec_logdetrend.cpp:197:            int ap=compute_ap_fast(p);
```

Os oito acertos sao `omp` casando com a substring de `c`**`omp`**`ute_ap_fast` e de
`c`**`omp`**`utation`. **A conclusao esta certa** — nao ha `std::thread`, `#pragma omp` nem
`<thread>` em nenhum dos dois — mas o comando declarado nao produz a saida declarada. Quem
reexecutar a linha tal como escrita ve 8 acertos e nao consegue distinguir *"a entrega
errou"* de *"o fonte mudou desde entao"*, que e exatamente a duvida que citar o comando
existia para eliminar.

Alcance: a monothread sustenta so a nota de §2 de que as cinco corridas de 10⁹ simultaneas
nao sofreram penalidade de paralelismo — uma afirmacao sobre **tempo**. Nenhum `theta`,
`mu`, `S2` ou contagem depende dela. Nada mais cai.

**Menor conserto.** Trocar o padrao por um que separe o token da substring e reportar a
saida real — por exemplo `std::thread|#pragma|<thread>|async|omp_`, que da zero acertos —,
ou manter o padrao e escrever *"8 acertos, todos substring de compute_"*.

### Achado 2 — `menor` — "nao ha nenhum digito impresso em que as duas corridas discordem" e contradito pelas saidas anexadas a propria entrega

`resultado.md` §4.3.2, sobre `ambas` contra a ancora `fast` a 10⁹: *"Nao ha nenhum digito
impresso em que as duas corridas discordem. Esta e a evidencia de que as duas trocas sao
**as** duas trocas, e que nao sobra uma terceira."*

E uma afirmacao **universal de ausencia**, e e ela — nao a lista de seis quantidades que a
precede — que carrega o peso de *"nao sobra uma terceira diferenca"*. Nas saidas anexadas:

- `saida_ambas.txt:220` imprime `Tempo: 2755.0s`; `:436` imprime `Tempo a_p: 2754.1s`;
- as linhas de progresso diferem em rotulo e em cadencia (`21.0% | ... | 487s (ETA 1837s)`
  contra `10.5% (6026700 primes, 206s)`);
- os dois programas imprimem **tabelas diferentes**: `ambas` imprime `M2 tabela — LOGFIT
  detrend` com colunas `a=+0.00...+0.50`, e `fast` imprime `M₂ RAW` e `M₂ DETRENDED` com
  colunas `α=-0.10...+0.50`. Nao ha digito comum a comparar em nenhuma das tres.

A afirmacao correta, e a que a propria entrega demonstra e eu reconferi acima, e: **toda
quantidade cientifica que os dois programas imprimem em comum concorda digito a digito** —
amostras, intervalo, `mu`, `S2`, os sete `n` de janela, `theta` e `CV` de RAW e de
LINEAR/DETRENDED. Isso ja sustenta "nao sobra uma terceira diferenca **no que os dois
medem**", que e o necessario. O universal, alem de falso como escrito, e mais forte do que
o argumento precisa.

Nota de escopo, para nao exagerar o achado na direcao oposta: os dois fontes **nao** sao
iguais a menos das duas trocas — `m2_ec_logdetrend.cpp` tem `lsq_fit`, quatro modos de
detrend e outro cabecalho, e sao `337` linhas contra `311`. "As duas trocas sao as duas
trocas" so pode significar, e a entrega so evidencia, *as duas que afetam as quantidades
comuns*.

**Menor conserto.** Trocar a frase por *"toda quantidade que os dois programas imprimem em
comum concorda digito a digito; os dois diferem em tempo de parede, em rotulo de progresso
e nas tabelas que so um deles imprime"*.

### Achado 3 — `menor` — o limite de meio passo, e o intervalo `[2.5e-4, 5.3e-4]` que sai dele, supoem unimodalidade do `CV` que a entrega nao mede

§5.3 conclui que a troca A tem efeito *"limitado em modulo por meio passo da grade"* e §5.4
combina as duas leituras da troca B em `[2.5e-4, 5.3e-4]`, *"que contem confortavelmente a
separacao total de 4.0e-4 e **exclui zero**"*.

Os dois numeros descendem da mesma premissa: que o ponto de grade vencedor esta a menos de
meio passo do minimizador continuo. Isso vale se o `CV` for unimodal na vizinhanca — e a
entrega nao mede a forma do `CV`. Ao contrario: §7 item 5 descreve a bacia como **rasa**
(`CV` de `amostras` e de `ambas` diferem em `1e-4` sobre dados identicos), e `find_theta`
(`m2_ec_logdetrend.cpp:258-279`) so guarda o argmin, nunca imprime a curva. Numa bacia rasa
com estrutura fina, o vencedor da grade pode estar a mais de meio passo do minimo real, e
entao o intervalo nao vale.

Alcance: **a conclusao da tarefa nao depende disso.** Que a troca A nao contribui vem do
argumento 1 (bit-identidade a montante), que e dedutivo e nao usa meio passo nenhum. Que a
troca B contribui vem de `baseline` e `amostras` — mesma grade, dados diferentes — caindo em
pontos de rede **distintos**, a `2` passos exatos: um efeito nulo teria levado as duas ao
mesmo ponto. O que cai e so o intervalo numerico e o "exclui zero" ancorado nele.

O mesmo desconto atinge o fator 2 entre escalas que a proposta 4 registrou (agora `OP-332`):
`8e-4` e `4e-4` distam `4e-4`, que e da ordem das duas incertezas de leitura somadas.

**Menor conserto.** Declarar a premissa ao lado do intervalo — *"supondo CV unimodal na
vizinhanca do minimo, o que esta entrega nao mediu"* — e apontar `T-093` como quem a testa:
o criterio de morte com que essa tarefa nasceu (minimizadores refinados de `baseline` e
`grade` se separarem por mais de `1e-6`) e exatamente um teste de unimodalidade da bacia.

### Achado 4 — `menor` — "exatamente zero" a 10⁶ e falso pelo metodo exato que a propria entrega usa a 10⁹

§5.5 fecha com: *"A mesma estrutura aparece a 10⁶, onde a troca A move o theta LINEAR em
**exatamente zero** (0.9149 para 0.9149)"*.

A entrega passa a §5.2 inteira estabelecendo que ler `theta` pelo valor impresso e o erro
que fabrica o termo de interacao inexistente de `-2e-4` (§5.1), e substitui essa leitura
pelo ponto exato da rede. A 10⁶ ela volta ao valor impresso. Aplicando o metodo dela mesma
(recalculado pelo revisor em `node`):

| variante a 10⁶ | rede | `k` | valor exato | imprime |
|---|---|---|---|---|
| `baseline` | `0.2 + k/3999` | `2859` | `0.9149287` | `0.9149` |
| `grade` | `0.3 + 0.8k/2999` | `2305` | `0.9148716` | `0.9149` |

O efeito da troca A a 10⁶ e `-5.71e-5`, nao zero. **O conserto fortalece a entrega**:
`-5.7e-5` e o terceiro sinal medido para a troca A, e e negativo, o que soma uma leitura a
`+1.078e-4` / `-1.255e-4` e reforca o argumento 2 da §5.3 (efeito sem direcao consistente),
alem de continuar abaixo de meio passo das duas redes.

**Menor conserto.** Trocar por *"a troca A move o theta LINEAR em -5.7e-5 — terceiro sinal
medido, e abaixo de meio passo das duas redes; o valor impresso nao muda"*.

### Achado 5 — `menor` — o argumento 1 da §5.3 e enunciado sem a condicao que o torna valido, e a mesma corrida contem o contraexemplo

§5.3, argumento 1: *"ela nao pode [contribuir], porque nao toca a funcao objetivo... A troca
A muda **quais** alpha sao avaliados, nao **o que** e avaliado em cada alpha."*

A premissa e verdadeira. A conclusao — efeito nulo — nao decorre dela sozinha: a troca A nao
muda so a densidade da grade, muda tambem o **intervalo varrido**, de `theta` em `[0.2, 1.2]`
para `theta` em `[0.3, 1.1]` (`m2_ec_logdetrend.cpp:261-262` contra `m2_ec_fast.cpp:273-274`).
O efeito so e nulo enquanto o minimizador for **interior as duas** faixas.

O contraexemplo esta na mesma corrida, e a entrega o imprime: o `theta` RAW vai de `1.2000`
(`baseline`) a `1.1000` (`grade`) sob a troca A — `0.1`, ou `375` vezes o meio passo que
§5.5 declara como limite. A entrega registra o fato em §7 item 3 e o manda para `T-089`, mas
nao o liga de volta ao argumento que ele qualifica, e §5.5 repete *"modulo sempre abaixo de
meio passo"* sem a condicao.

Alcance: o `theta` LINEAR e interior as duas faixas nas duas escalas (`0.8934`, `0.8935`,
`0.9149`), e o eixo da tarefa e so o LINEAR (§9 ja o escopa). **A conclusao nao cai.** Cai a
generalidade com que o argumento e escrito, que um leitor aplicaria ao RAW e erraria.

**Menor conserto.** Uma clausula em §5.3 e no rodape da tabela de §5.5: *"vale enquanto o
minimizador for interior a [0.3, 1.1]; o theta RAW desta mesma corrida sai da faixa e se
desloca 0.1 — ver §7 item 3"*.

## Explicação rival

**A rival mais barata:** *nada foi medido — os quatro valores sao o mesmo minimizador
arredondado por duas redes diferentes, e a separacao de `4e-4` e artefato de leitura de
ponta a ponta.*

Ela e barata, cabe nos numeros a 10⁹ (`4e-4` e `1,6` passo) e explicaria por que `1 + 5 ≠ 4`
sem nenhum efeito real. **Ela e refutada pelos proprios dados da entrega**, por dois
caminhos independentes:

1. `baseline` e `amostras` rodam na **mesma** rede (`0.2 + k/3999`). Se o minimizador fosse
   o mesmo, o argmin seria o mesmo ponto. Ele nao e: `k = 2773` contra `k = 2775`. Uma
   diferenca de argmin sobre uma grade identica so pode vir da funcao objetivo, e a funcao
   objetivo mudou porque os dados mudaram (`1188 -> 994` amostras, intervalo, `Log fit`,
   `R2`);
2. o mesmo se repete na outra rede (`k = 2225 -> 2226`), **na mesma direcao**. Uma rival de
   puro arredondamento nao produz deslocamento de mesmo sinal em duas redes independentes.

A rival sobrevive, porem, em escopo reduzido, e e isso que o Achado 3 registra: ela explica
por que as duas medicoes da troca B discordam por quase um fator 2 (`5.001e-4` contra
`2.668e-4`), e por que o "fator 2 entre escalas" de `OP-332` ainda nao e quantidade.

**Segunda rival, testada e derrubada:** *as cinco corridas de 10⁹ simultaneas em 12 nucleos
contaminaram o resultado.* Derrubada por construcao — os programas sao deterministas (crivo
segmentado; a busca por `rand`, `srand`, `mt19937` e `random` devolve zero, conferida pelo
revisor), e o ground truth `50847534` sai identico nas cinco. A contencao so poderia mover
**tempo**, e os tempos ficaram entre `2754.2s` e `2758.0s`.

**Terceira rival, testada e derrubada:** *o `sed` pegou mais linhas do que devia.* Derrubada
pelo revisor: cada um dos quatro alvos ocorre **uma unica vez** no fonte, o script confere
por `grep` que cada edicao pegou (e que a nao-edicao nao pegou), o digest da copia editada
vai no topo de cada saida, e o digest da copia `baseline` a 10⁹ e **identico** ao do fonte
congelado.

## O que não caiu

- **A resposta da tarefa.** A troca B responde pela separacao; a troca A nao contribui para
  o `theta` LINEAR. Os cinco achados sao de redacao e de premissa nao declarada; nenhum toca
  a atribuicao.
- **O argumento 1 da §5.3**, apesar do Achado 5: reconferi a bit-identidade por `diff` e ela
  se sustenta — nao ha nenhuma diferenca entre `baseline` e `grade` a montante de
  `find_theta`, e a unica tabela que difere e a de diagnostico, calculada *depois* com o
  `alpha` vencedor.
- **A §5.2 inteira.** Recalculei os quatro pontos de rede e os dois passos: exatos ate a
  ultima casa impressa. Os deslocamentos da troca B sao `2.0000` e `1.0000` passos.
- **O criterio de morte nao disparou**, e a leitura e robusta as duas formas (valor impresso
  e valor exato da rede). Que o criterio fosse **fragil por construcao** e achado do proprio
  executor, ja na fila como `OP-330` — nao e defeito da execucao.
- **Os controles.** Ground truth em 10/10 corridas antes de qualquer `theta` ser lido;
  `baseline` rerodado em vez de citado; ancora `fast` sem edicao; pre-checagem a 10⁶
  reproduzindo `OP-318`. O controle positivo real e `ambas -> fast`, e ele nao e degenerado.
- **A dispensa do piso de 20 realizacoes** (papel §5): programas deterministas, sem fonte de
  aleatoriedade, conferido pelo revisor. Nao ha realizacao a variar.
- **O gate de tautologia** (papel §3): corretamente declarado **sem objeto**. A entrega nao
  propoe formula fechada — mede por que duas configuracoes do mesmo programa devolvem
  numeros diferentes. Nao ha expressao em `p` para avaliar em `p` nao-primo, negativo ou
  zero.
- **O rigor R2.** Duas escalas e cinco configuracoes; a entrega poderia ter pedido mais e
  nao pediu. Nada aqui promove claim, reabre `C-013` nem conclui sobre `theta_EC` — §9
  declara as seis coisas que ficaram fora, e cada uma esta de fato fora.
- **A honestidade da §5.1.** Publicar `1 + 5 ≠ 4` e depois explicar por que a soma nao fecha,
  em vez de esconder o desencontro, e o oposto de silenciar.

## Oportunidades

- `OP-330` (defeito, `conclusao-alem-da-amostra`, papel-alvo `planejador`), `OP-331`
  (defeito, `passivo-cientifico`, `curador`) e `OP-332` (pesquisa, `planejador`) — as tres
  propostas de oportunidade do executor, **aceitas** e encaminhadas a fila por mim, com o
  texto de quem mediu preservado verbatim e a busca de duplicata reconferida (nenhuma
  duplica `OP-198`, `OP-318` ou `OP-319`: aquelas medem o **teto** da grade no `theta` RAW,
  estas medem o **passo** no LINEAR).
- `T-093` — a proposta de tarefa do executor, **aceita** e criada. Reparo que o criterio de
  morte dela testa exatamente a premissa do meu Achado 3.
- **`OP-150` reproduzida hoje, sem duplicata nova.** `propor.js confirmar` gravou
  **recusada** em `outbox/propostas.md` para as propostas 1, 2 e 4 — as tres que eu
  **aceitei**. O registro permanente diz o contrario da decisao, e um leitor futuro lera
  rejeicao. `OP-150` ja mede isso (`T-054`: 7 aceitas, 5 gravadas como recusadas); registro
  aqui a segunda ocorrencia e sigo.
- **`OP-108` reproduzida hoje, sem duplicata nova.** Chamei `revisao-critica.js criar`
  **com** `--ator agente-1` e o front matter deste parecer saiu sem campo `ator`: `criar`
  nunca le `options.ator` (a opcao so e exigida em `resolver`/`retirar`,
  `revisao-critica.js:126-127`). `OP-108` ja mede o defeito; anoto so que a flag e aceita e
  descartada em silencio, o que torna o sintoma mais dificil de notar do que a medicao
  original sugere.
- **Nada de novo aberto por este parecer.** Os cinco achados sao consertos de uma frase cada,
  dentro da entrega, e nao pedem experimento novo — pedi-lo seria bloqueio disfarcado
  (papel §10).

## research/oportunidades/OP-345-entrega-de-t-094-conclui-sobre-a-escala-enquanto-as-mesmas-c.md

---
id: OP-345
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aberta
origem: T-094
papel_alvo: diretor
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# OP-345 — entrega de T-094 conclui sobre a escala enquanto as mesmas corridas que ela imprime dizem que o sinal de ambas menos baseline a 10^7 e do modo de detrending: LINEAR -3.051e-3, LOG +4.659e-4, LOGFIT +3.173e-3

## Oportunidade

`T-094` conclui, em §0, que *"a separacao **nao e monotona na escala**, e a leitura de `OP-332`
como decaimento esta errada na raiz"*, e §12 fecha a tabela dos sete testes com *"**Nenhum teste
disponivel nesta tarefa explica o sinal.**"* Um oitavo teste estava disponivel dentro da propria
entrega, custa tres subtracoes sobre numeros que ela ja imprime em §5, e diz que o sinal de
`ambas - baseline` a 10^7 e propriedade do **par (modo de detrending, escala)** e nao da escala.

## Por que vale

Medido por `RC-T-094` (Achado 1, `bloqueante`, ator `agente-3`) e **reconferido nesta rodada por
`agente-2`** direto das saidas anexadas, sem corrida nova e sem reimplementar nada. As linhas sao
`REFINO <modo>`, coluna `alpha_refinado`, e a subtracao e a mesma que §5 ja faz:

| escala | `LINEAR` | `LOG` | `LOGFIT` |
|---|---|---|---|
| 10^7 | **`-3.050803e-3`** | **`+4.658999e-4`** | **`+3.173213e-3`** |
| 10^8 | `+1.833662e-3` | `-5.635755e-4` | `+1.644192e-3` |

Fontes, verbatim (a numeracao de linha em `RC-T-094` diz `:39` para `LOG`; a linha e a `:38`, e o
conteudo citado esta correto):

- `outbox/tabelas/saida_baseline_1e7.txt:37,38,39` e `saida_ambas_1e7.txt:37,38,39`;
- `outbox/tabelas/saida_baseline_1e8.txt:37,38,39` e `saida_ambas_1e8.txt:37,38,39`.

Tres consequencias, todas dentro dos numeros acima:

1. **a escala em que a serie troca de sinal depende do modo** — sob `LINEAR` entre 10^6 e 10^7,
   sob `LOG` entre 10^7 e 10^8, sob `LOGFIT` nao ha troca nas duas escalas medidas;
2. **a magnitude tambem** — a 10^7, `LOGFIT` da praticamente o simetrico de `LINEAR`, com dados a
   montante bit-identicos (§6 da entrega, `diff -q`, reconferido no parecer);
3. **o veredito muda de tamanho, nao de direcao** — sob `LOG`, o valor a 10^7 tambem cai fora da
   faixa pre-registrada `[4.889895e-4, 6.738792e-4]`, mas por `2.3x` a tolerancia `1e-5`, contra
   os `354x` de `LINEAR`. O criterio de morte foi pre-registrado em `LINEAR` e **disparou**; nada
   aqui o reabre.

**O que se perde ao nao registrar.** A frase de §0 ja se propagou: `outbox/propostas.md` a repete
como titulo do material para `OP-332`, e as duas tarefas confirmadas na mesma rodada (`T-096`,
`T-097`) nasceram citando-a — e **nenhuma das duas controla o eixo do modo de detrending**. Sem
este registro, o proximo planejamento herda uma leitura sobre "a escala" que os dados da propria
entrega nao sustentam, e o eixo confundido continua fora de todo desenho.

**Relacao com a fronteira 5 do bundle de `T-094`**, declarada e nao contornada: aquela fronteira
proibe **abrir oportunidade nova sobre a dependencia de escala**, e este documento nao e sobre
ela — e sobre um eixo (o modo de detrending) que a entrega imprimiu e nao subtraiu, e sobre o
escopo da conclusao que ela escreveu. `DESPERTAR.md` §5 exige `--oportunidade` para bloquear, e
sem este registro a medicao do parecer morreria dentro de `research/tarefas/T-094/`. O material
propriamente de escala continua endereçado a `OP-332`, como a fronteira manda.

## Custo estimado

**Zero corrida nova para o conserto documental.** O menor conserto do `RC-T-094` e: acrescentar a
tabela acima a §12, trocar a frase *"Nenhum teste disponivel nesta tarefa explica o sinal"* por
uma que reconheca que o modo inverte o sinal, e restringir a segunda frase de §0 ao objetivo
`LINEAR`. Minutos.

**Alto para separar os eixos**, se alguem quiser decidir de quem e o sinal: exige `CV` restrito as
janelas comuns (o que `T-096` ja propoe para o eixo `vv`) mais o modo como fator, em 2+ escalas —
e a 10^8 uma corrida ja custa poucos minutos, a 10^9 `~2755 s` a `~3339 s` por corrida
(`OP-341`).

## Critério de morte

Morre se, refeitas as seis subtracoes sobre as linhas `REFINO` das quatro saidas anexadas, os tres
modos derem o **mesmo sinal** a 10^7 — porque entao nao ha eixo (modo) confundido com o eixo
(escala), e §0 e §12 estao certos como escritos. Rodei as seis nesta rodada e os sinais divergem
(`-`, `+`, `+`); o criterio fica declarado para quem quiser refuta-lo com os mesmos bytes.

## Busca de duplicata

Buscado em `research/oportunidades/` por `detrend`, `LOGFIT`, `inverte` e `funcao objetivo`.
Acertos examinados e descartados como duplicata:

- **`OP-332`** (aberta, `papel_alvo: planejador`) — pergunta se a separacao **decai com a escala**;
  carrega a razao `1.330` entre dois pontos de mesmo sinal sob `LINEAR` e **nao menciona o modo de
  detrending**. Este documento e sobre o eixo que ela nao tem;
- **`OP-199`** (aberta) — o bloco `Verdict` de `m2_ec_logdetrend.cpp:324-333` testa `t_logfit` e
  nunca `t_log`; e sobre o **portao do produtor**, nao sobre a conclusao de `T-094`;
- **`OP-304`** (aberta) — o documento base de `C-013` registra `LINEAR 0.893` e `LOG 0.547`; e
  sobre **qual numero o documento elege**, nao sobre a subtracao entre variantes;
- **`OP-342`** (aberta) — as duas convencoes de **interpolacao** do intervalo pre-registrado; eixo
  diferente, e `RC-T-094` mediu que o veredito nao depende dela.

Nenhuma duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-347-o-parentese-do-criterio-de-morte-de-t-096-e-t-098-da-o-sinal.md

---
id: OP-347
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-096 (montagem por agente-1)
papel_alvo: revisor-critico
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# OP-347 — o parentese do criterio de morte de T-096 e T-098 da o sinal errado a 10^8: diz - e as seis fontes do acervo dizem +1.833662e-3, e sob a leitura literal o criterio e insatisfazivel por construcao

## Oportunidade
<!-- uma frase falseável -->

O criterio de morte de `T-096` (e do seu duplicado `T-098`) declara que o padrao de sinal de
`ambas - baseline` com janelas livres e `(+ a 10^6, - a 10^7, - a 10^8, + a 10^9)`, e **o sinal a
10^8 esta errado**: a medicao e `+1.833662e-3`, positiva. O padrao real sob o detrending `LINEAR`
e `+ - + +`. Sob a leitura literal do parentese o criterio **nunca pode disparar**, porque nenhum
dado do acervo produz `-` a 10^8 — e um criterio insatisfazivel por construcao nao falseia nada.

**A medicao.** Linhas `REFINO LINEAR` das duas saidas de 10^8 de `T-094`, coluna
`alpha_refinado` (`theta = alpha + 0.5`, e a subtracao nao muda):

| arquivo | linha | `alpha_refinado` |
|---|---|---|
| `research/tarefas/T-094/outbox/tabelas/saida_baseline_1e8.txt` | 37 | `0.336419592733` |
| `research/tarefas/T-094/outbox/tabelas/saida_ambas_1e8.txt` | 37 | `0.338253254687` |

`0.338253254687 - 0.336419592733 = +1.833661954e-3`.

**Seis fontes independentes dizem o mesmo, e nenhuma diz `-`:**

| fonte | o que diz |
|---|---|
| `T-094:resultado` §11 | tabela da serie: `+1.833662e-3`, `vv = 6` |
| `T-094:resultado` §11 | *"a sequencia nao e monotona e troca de sinal duas vezes (`+`, `-`, `+`, `+`)"* |
| `T-094:resultado` §12 | *"A 10⁸, `+1.833662e-3`: positivo de novo"* |
| `PROP-T-094`, material para `OP-332`, item 1 | `+1.833662e-3` (10^8, `vv=6`) |
| `research/tarefas/T-094/eventos/000007-tarefa-transicao.md` | *"Quarto ponto a 10⁸, fora do criterio: `+1.833662e-3`"* |
| `RC-T-094` Achado 1, tabela por modo, linha `10⁸` coluna `LINEAR` | `+1.833662e-3` |

**A origem do erro esta no mesmo arquivo que o contradiz.** Em
`research/tarefas/T-094/outbox/propostas.md`, a linha `- morte:` da proposta 1 escreve `-` a
10^8, e o item 1 da secao *Material para `OP-332`*, dezoito linhas abaixo, escreve
`+1.833662e-3`. `planejar.js` copiou a linha `morte:` literal para `tarefa.md` de `T-096` e de
`T-098`. E erro de copia do proponente, nao divergencia de medicao: **nao ha duas medicoes**.

## Por que vale
<!-- ganho concreto, e o que se perde ao não fazer -->

**O que se ganha.** `T-096` custa `~1h45m` de corrida, dominado por duas corridas de 10^9. Se o
executor ler o parentese ao pe da letra, o veredito e conhecido antes de rodar — *"nao morreu"* —
e o custo inteiro produz um veredito que nao veio dos dados. Corrigir a leitura antes de servir a
tarefa custa nada.

**O que se perde ao nao fazer.** Duas coisas, e a segunda e pior que a primeira:

1. o veredito de `T-096` passa a ser da glosa e nao da medicao — que e exatamente o defeito que
   `OP-342` mediu em `T-094` (*"sob essa leitura o veredito e da convencao e nao dos dados"*) e
   que `OP-330` mediu em `T-090`. E a terceira ocorrencia da mesma classe nesta linhagem;
2. `T-098` carrega o mesmo erro byte a byte (`OP-348`), entao o defeito duplica.

**O que a montagem de `T-096` ja fez, e por que nao basta.** O bundle mede o defeito, transcreve
a tabela de faixas numericas ponto a ponto, e manda o executor reportar **as duas leituras lado a
lado** sem escolher. Isso protege esta execucao, mas nao conserta `tarefa.md`: o montador nao
reescreve criterio pre-registrado (`montador-contexto.md` §4), e quem pode decidir e o
`revisor-critico` ou o `diretor`.

## Custo estimado
<!-- ordem de grandeza, e o que a torna cara -->

**Minutos, e nenhuma corrida.** A medicao ja esta feita e reconferida por `RC-T-094`. O conserto
e uma decisao de leitura, registrada por quem tem autoridade para ela:

- **caminho barato:** o `revisor-critico` de `T-096` registra no parecer que a clausula numerica
  (`cada ponto dentro de 1e-5 do valor de janelas livres`) governa e que o parentese e glosa
  errada numa entrada. Zero corrida, zero edicao de `tarefa.md`;
- **caminho caro, e provavelmente errado:** reescrever a linha `criterio_de_morte` de `T-096`.
  Criterio alterado depois de a tarefa existir e frageis por construcao, e a alteracao teria de
  ser feita **antes** de qualquer resultado para nao ser pos-registro.

O que **torna caro** e nao fazer: `~1h45m` de corrida por tarefa afetada, duas tarefas.

## Critério de morte
<!-- obrigatório: a medição que faria a tarefa derivada falhar -->

Morre se aparecer, em qualquer fonte do acervo, uma medicao de `ambas - baseline` a 10^8 com
detrending `LINEAR` e sinal **negativo** — porque entao o parentese descreveria uma medicao real
e o achado seria meu erro de leitura, e nao erro de copia do proponente.

Morre tambem se a leitura conservadora adotada estiver errada: isto e, se houver leitura do
criterio em que a clausula do parentese possa disparar sem que a clausula numerica dispare junto.
Medicao que decide: os quatro valores livres tem modulo `>= 4.9e-4`, ou seja `>= 49x` a
tolerancia `1e-5`; logo `|restrito - livre| <= 1e-5` **implica** sinal igual em todas as quatro
escalas, e as duas clausulas nao podem divergir na direcao "numerica dispara, sinal nao". A
divergencia so existe na outra direcao, e vem do digito errado.

## Busca de duplicata
<!-- o que foi buscado, e o que foi encontrado -->

```
grep -rlE '1\.833662|criterio de morte.*insatisfaz|padrao de sinal' research/oportunidades/
grep -l 'criterio de morte' research/oportunidades/*.md | xargs grep -h '^# OP'
```

**Nao ha duplicata.** Os vizinhos, e por que cada um e outro objeto:

| oportunidade | mede | por que nao e esta |
|---|---|---|
| `OP-342` (aberta) | o criterio de `T-094` diz *"intervalo interpolado"* e as duas convencoes de interpolacao diferem por `5.348e-5` e `9.359e-5`, acima da tolerancia | **ambiguidade** da letra, com duas leituras defensaveis. Aqui a letra nao e ambigua: e um digito errado, e nenhuma leitura o salva |
| `OP-330` (aberta) | o criterio de `T-090` pede tolerancia abaixo do quantum do instrumento | tolerancia contra resolucao. Aqui a tolerancia esta certa e larga de proposito |
| `OP-250`, `OP-254`, `OP-255`, `OP-258` | criterios insatisfaziveis por construcao em `T-076` e `T-077` | mesma **classe** de consequencia, objeto sem relacao (orbitas, assinaturas). Nenhum e sobre esta linhagem |
| `OP-167` | o criterio de `T-062` afirma o contrario do que `RES-T-060` afirma | divergencia entre dois documentos. Aqui a divergencia e **interna ao mesmo arquivo**, entre a linha `morte:` e o item 1 dezoito linhas abaixo |
| `OP-138`, `OP-142` | `propor.js` trunca campos da proposta e a tarefa nasce com criterio cortado | truncamento por regex. Aqui o campo chegou **inteiro** e o conteudo e que esta errado |

`1.833662` aparece em `research/` so dentro desta linhagem (`T-094`, `RC-T-094`, `OP-345`, os
bundles congelados e as quatro tarefas filhas). Nenhuma oportunidade aberta o cita.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-348-propor-js-confirmar-nao-e-idempotente-por-proposta-e-cria-a-.md

---
id: OP-348
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-096 (montagem por agente-1)
papel_alvo: revisor-critico
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# OP-348 — propor.js confirmar nao e idempotente por proposta e cria a tarefa de novo: as propostas de T-094 foram confirmadas por agente-3 e por agente-2 com 4m28s de intervalo, e T-098 e T-099 nasceram byte a byte iguais a T-096 e T-097

## Oportunidade
<!-- uma frase falseável -->

`propor.js confirmar` nao registra que uma proposta ja foi decidida, e por isso **cria a tarefa
outra vez** quando um segundo ator roda o mesmo comando sobre a mesma `propostas.md`. Medido em
`research/tarefas/T-094/outbox/propostas.md`: as duas propostas foram confirmadas por `agente-3`
e depois por `agente-2`, e nasceram **quatro** tarefas onde deviam nascer duas.

| tarefa | criado_em | titulo | criterio de morte |
|---|---|---|---|
| `T-096` | `2026-08-21T18:33:18.472Z` | separar a dependencia de escala da redefinicao da funcao objetivo, com CV restrito as janelas comuns | (A) |
| `T-098` | `2026-08-21T18:37:46.168Z` | **identico a T-096** | **(A), byte a byte** |
| `T-097` | `2026-08-21T18:33:18.493Z` | localizar a troca de sinal da separacao entre 10^6 e 10^7 | (B) |
| `T-099` | `2026-08-21T18:37:46.192Z` | **identico a T-097** | **(B), byte a byte** |

Intervalo entre as duas execucoes: **4 minutos e 28 segundos**. Conferido por `diff` integral dos
dois `tarefa.md`: o campo `criterio_de_morte` e o objetivo do corpo sao **byte a byte iguais**, e
as unicas diferencas em todo o arquivo sao `id`, `tarefa_id`, `estado_operacional`, os dois
carimbos de tempo, o `T-NNN` do titulo, e o nome do ator na frase *"confirmada por agente-3"* /
*"confirmada por agente-2"* — que e justamente o rastro das duas execucoes.

**O mecanismo, em duas linhas de `propor.js`.** A funcao `confirmar` grava a marca de decisao
assim (`research/ferramentas/propor.js:163-166`):

```js
const marca = `decidido_por: ${ator}`;
texto = /^decidido_por: /m.test(texto)
  ? texto.replace(/^decidido_por: .*$/m, marca).replace(/^decididas: .*$/m, `decididas: ${total}`)
  : texto.replace(/^atualizado_em: (.*)$/m, `atualizado_em: $1\n${marca}\ndecididas: ${total}`);
```

O ramo verdadeiro existe **so para sobrescrever** — ele detecta que ja houve decisao e, em vez de
recusar, troca o nome do decisor e reescreve a contagem. As tarefas ja foram criadas antes disso.
O front matter resultante nao guarda rastro nenhum da primeira decisao: `decidido_por: agente-2`
(o segundo) e `decididas: 2` (nao `4`). **A unica evidencia de que aconteceu duas vezes sao os
dois blocos `## Decisao de <ator> em <data>` no corpo** — que nenhuma ferramenta le.

**E o portao `PROPOSTAS_PENDENTES` nao alcanca.** Ele confere (`propor.js:184-186`) que
`decidido_por` existe e que `decididas === total`; depois da primeira execucao as duas condicoes
ja estao satisfeitas, e continuam satisfeitas depois da segunda. O portao guarda a **transicao da
tarefa-mae**, nao a **execucao de `confirmar`**.

## Por que vale
<!-- ganho concreto, e o que se perde ao não fazer -->

**O que se perde ao nao fazer, com numero.** `T-096` e `T-098` pedem a **mesma** medicao:
`baseline` e `ambas` a 10^6, 10^7, 10^8 e 10^9. O custo por corrida esta medido (`T-090` §2,
`OP-341`, `PROP-T-094`): as duas corridas de 10^9 sozinhas levam de `2754s` a `3339s` cada.
Executar `T-098` depois de `T-096` gasta **`~1h45m` de maquina para reproduzir um resultado que
ja existe** — e gasta, junto, uma rodada de montagem, uma de execucao, uma de parecer de merito e
uma de conformidade, em quatro atores distintos.

O mesmo vale para `T-097`/`T-099`, que pedem tres escalas intermediarias entre 10^6 e 10^7.

**O que se perde alem do custo.** Duas tarefas com criterio de morte identico produzem **dois
vereditos sobre a mesma hipotese**. Se divergirem — e podem, porque `find_theta` e determinista
mas a leitura nao e — o acervo passa a ter duas respostas para a mesma pergunta pre-registrada,
sem nada que diga qual e a canonica. E o `criterio_de_morte` foi feito para nao admitir isso.

**O que se ganha.** Uma condicao de guarda em `confirmar` e um ID a menos por proposta ja
decidida. E, para as quatro que ja existem, uma decisao do `diretor` sobre qual par cancelar.

## Custo estimado
<!-- ordem de grandeza, e o que a torna cara -->

**Duas partes, ambas pequenas.**

1. **O conserto do fluxo** — poucas linhas em `research/ferramentas/propor.js`. O ramo
   `/^decidido_por: /m.test(texto)` ja **detecta** o caso; falta recusar em vez de sobrescrever,
   ou aceitar so as propostas ainda nao decididas. O que torna a decisao nao-trivial nao e o
   codigo: e escolher entre recusar a segunda execucao inteira e admitir decisao parcial por
   proposta (hoje `--aceitar 1,2` decide um lote, e nao ha campo por proposta que registre quem
   decidiu cada uma). Isso e projeto, nao digitacao;
2. **O passivo ja criado** — `T-098` e `T-099` estao em `criada` e ainda nao consumiram corrida
   nenhuma. Cancela-las e uma transicao por tarefa. **Enquanto nao forem canceladas elas estao na
   fila do despertar e podem ser servidas a qualquer ator**, que e o que torna isto urgente e nao
   apenas feio.

Nao ha corrida a pagar em nenhuma das duas partes.

## Critério de morte
<!-- obrigatório: a medição que faria a tarefa derivada falhar -->

Morre se uma segunda execucao de
`propor.js confirmar --task-dir <T-NNN> --ator <outro> --aceitar <mesmos indices>` sobre uma
`propostas.md` ja decidida **nao** criar tarefa nova — isto e, se ela recusar, ou se criar zero
tarefas — porque entao a duplicacao de `T-098`/`T-099` teve outra causa e este achado esta errado
na raiz.

Morre tambem se `T-098` e `T-096` divergirem em objetivo ou criterio de morte: a afirmacao aqui e
de **identidade byte a byte** nos dois campos, e um unico byte diferente a derruba.

## Busca de duplicata
<!-- o que foi buscado, e o que foi encontrado -->

```
grep -l 'propor.js' research/oportunidades/*.md | xargs grep -h '^# OP'
grep -rliE 'idempot|duplicat|tarefa duplicada|confirmar duas vezes' research/oportunidades/
```

**Nao ha duplicata.** Ha seis oportunidades sobre `propor.js confirmar`, e nenhuma mede esta
falha:

| oportunidade | mede | por que nao e esta |
|---|---|---|
| `OP-138`, `OP-142` | `confirmar` trunca campos da proposta por regex de uma linha | conteudo cortado. Aqui o conteudo esta inteiro e **duplicado** |
| `OP-150`, `OP-215` | `confirmar` grava `recusada` para proposta tipo oportunidade que o revisor aceitou | rotulo errado no registro. Nao cria tarefa nenhuma |
| `OP-212` | `confirmar` carimba `agente-cientifico`/`pesquisa`/`prioridade 3` em toda tarefa criada | metadado errado na tarefa criada. Uma tarefa, nao duas |
| `OP-261`, `OP-285` | `confirmar` resolve o root contra o `cwd` e cria arvore fantasma com ID recomecando em `T-001` | caminho errado, colisao de ID. Aqui os IDs sao novos e validos, e a arvore e a certa |
| `OP-291` | os comandos `prontos` de `confirmar` para tipo `defeito` nao rodam sem `--classe` | encaminhamento de oportunidade. Outro ramo da funcao |

**Da familia da nao-idempotencia**, o vizinho mais proximo e `OP-267` — *"despertar --reservar
nao e idempotente por ator e rodada: duas chamadas seguidas do mesmo ator serviram duas ordens"*.
Mesma **classe** de falha (comando de escrita que nao registra que ja rodou), **outra ferramenta
e outro efeito**: la avanca estado de tarefa existente, aqui cria tarefa nova. As duas juntas
sugerem que a classe merece varredura, e isso e material para quem triar, nao afirmacao minha.

Tambem conferi `OP-218` (`planejar.js` e `labs.js` duplicam a lista de estados vivos): e
duplicacao **de codigo**, nao de tarefa.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-344-a-allowlist-da-outbox-de-t-094-enumera-saidas-por-escala-e-r.md

---
id: OP-344
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-094 (RC-T-094, revisor-critico: agente-3)
papel_alvo: montador-contexto
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# OP-344 — a allowlist da outbox de T-094 enumera saidas por escala e recusa o controle de reproducao a 10^6 que agente-cientifico secao 5 manda fazer: o passo que a entrega chama de controle mais forte ficou sem stdout conferivel

## Oportunidade

A allowlist gravada em `research/tarefas/T-094/bundle/outbox/MANIFESTO.md` enumera as saidas
**por escala** — dez entradas, todas `*_1e7` ou `*_1e8` — e nenhuma `*_1e6`. Quando o executor
cumpriu `agente-cientifico.md` §5 (*resultado surpreendente manda verificar erro de
implementacao antes de documentar*) e rodou a cadeia inteira a 10⁶ como controle de reproducao,
a allowlist recusava o `stdout` desse controle. O mesmo aconteceu com o script de curvatura.

## Por que vale

**Medido em T-094.** A allowlist, verbatim, as dez linhas de
`research/tarefas/T-094/bundle/outbox/MANIFESTO.md`:

```
- resultado.md
- tabelas/saida_baseline_1e7.txt
- tabelas/saida_ambas_1e7.txt
- propostas.md (opcional)
- codigo/medir-terceira-escala.sh (opcional)
- codigo/find_theta_refinado.patch (opcional)
- tabelas/saida_grade_1e7.txt (opcional)
- tabelas/saida_amostras_1e7.txt (opcional)
- tabelas/curva_cv_1e7.txt (opcional)
- tabelas/saida_baseline_1e8.txt (opcional)
- tabelas/saida_ambas_1e8.txt (opcional)
```

O que a entrega diz sobre isso, em `research/tarefas/T-094/outbox/resultado.md` §4:

> **Controle de reproducao a 10⁶ — nao pedido pelo bundle, e e o controle mais forte deste
> relatorio.** [...] **Essas duas saidas nao estao anexadas porque a allowlist da outbox nao as
> autoriza** (`bundle/outbox/MANIFESTO.md` lista `*_1e7` e `*_1e8` e nenhum `*_1e6`)

E em §7, sobre o script que produz toda a barra de erro:

> **O script nao esta anexado porque a allowlist da outbox nao autoriza `codigo/curvatura.js`**

**A consequencia, medida na revisao critica.** Em `RC-T-094` reconferi todo o resto da entrega
rodando os comandos sobre os arquivos anexados — os dois `diff` de bit-identidade, as sete
contagens de janela das seis corridas, e a curvatura das quatro corridas do produto, esta ultima
rodando o `curvatura.js` que o executor teve de **embutir no corpo do `resultado.md`** para nao
perde-lo. O unico passo que **nao** pude conferir foi exatamente o que a entrega declara como o
mais forte: a reproducao a 12 digitos contra `T-093` §12. Ele existe no relatorio como tabela de
numeros citados, e nao como `stdout`.

**O que se perde ao nao fazer.** O controle que `agente-cientifico.md` §5 torna obrigatorio
quando o resultado surpreende e, por construcao, uma corrida numa configuracao que o bundle
**nao** pediu — logo numa configuracao que uma allowlist enumerada caso a caso nao pode ter
previsto. Enquanto a allowlist enumerar instancias em vez de padroes, todo controle de
reproducao nasce inanexavel, e o revisor recebe o passo mais forte da entrega como prosa.

**Nao e o defeito de `OP-249` nem o de `OP-251`.** Ver *Busca de duplicata*.

## Custo estimado

Baixo. `OP-251` ja mediu que o montador **pode** ampliar a allowlist pelo front matter do
manifesto (`outbox_opcional:`), e o montador de T-094 usou isso — as dez entradas sao prova.
O conserto e de regra, nao de mecanismo: aceitar padrao (`tabelas/*.txt`, `codigo/*`) em vez de
so nomes literais, ou incluir por norma uma faixa de reproducao. Medio se exigir mudanca na
resolucao de `validate-outbox` para aceitar glob.

## Critério de morte

Falha se, num bundle de `agente-cientifico` montado depois do conserto, o executor rodar um
controle de reproducao numa escala ou configuracao **nao enumerada** pelo manifesto e
`node research/ferramentas/montar-contexto.js validate-outbox --bundle <bundle> --path
tabelas/<saida do controle>` ainda responder `[OUTBOX_DENIED]` — porque entao a allowlist
continua enumerando instancias e o controle segue inanexavel.

## Busca de duplicata

Busquei `allowlist` e `outbox` na fila de oportunidades abertas e li as duas vizinhas por
inteiro:

- **`OP-249`** (aberta, `papel_alvo: montador-contexto`, origem T-075) mede que a allowlist,
  quando o montador **nao** a amplia, fica so com `resultado.md` e `propostas.md` e nega os
  artefatos que o pacote minimo de `revisor-integrador.md` §4 exige. **Diferenca:** ali a
  allowlist e a lista minima derivada do papel; aqui ela foi ampliada para dez entradas e ainda
  assim recusa, porque foi ampliada **por enumeracao de instancias**;
- **`OP-251`** (aberta, `papel_alvo: montador-contexto`, origem T-077) mede que as instrucoes de
  T-076 afirmam ao executor que a allowlist **nao pode** ser ampliada, e ela pode.
  **Diferenca:** ali o defeito e a afirmacao falsa numa instrucao; aqui o montador sabia que
  podia, ampliou, e a forma da ampliacao e que nao alcanca o controle obrigatorio.

Nenhuma das duas mede a forma da allowlist (instancia x padrao) contra o controle que
`agente-cientifico.md` §5 obriga. `OP-324` registra que duplicata de oportunidade e defeito
conhecido, e por isso deixo as duas diferencas escritas em vez de supostas: se quem triar
julgar que e a mesma medicao, feche esta e anote a diferenca em `OP-249`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-332-a-separacao-entre-m2-ec-fast-e-m2-ec-logdetrend-e-8e-4-a-10-.md

---
id: OP-332
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: T-090
papel_alvo: planejador
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# OP-332 — a separacao entre m2_ec_fast e m2_ec_logdetrend e 8e-4 a 10^6 e 4e-4 a 10^9, fator 2 com a mesma causa (troca de amostragem) nas duas escalas, e dois pontos nao decidem se decai com a escala

## Oportunidade

A separacao entre os dois programas cai por um fator 2 entre 10⁶ e 10⁹ com a mesma causa nas
duas escalas, e nada explica a dependencia de escala.

## Por que vale

Medido pelo executor de `T-090` (proposta 4 de `outbox/propostas.md`), aceita por `agente-1`
em 2026-08-21 no papel de `revisor-critico`. Texto de quem mediu, verbatim:

> a separacao entre `m2_ec_fast` e `m2_ec_logdetrend` medida nesta tarefa e `8e-4` a 10⁶
> (`0.9157` contra `0.9149`) e `4e-4` a 10⁹ (`0.8938` contra `0.8934`) — fator 2 entre as
> duas escalas, com a mesma causa (a troca B) nas duas. Nenhum dos dois valores foi predito,
> e `T-090` nao investigou: a tarefa pedia a decomposicao a 10⁹, e a corrida de 10⁶ era
> pre-checagem. A pergunta que fica aberta e se a separacao decai com a escala — o que seria
> esperado se ela vem so do numero de amostras que sobrevivem a deduplicacao de `X`
> (`1130` contra `956` a 10⁶; `1188` contra `994` a 10⁹) — ou se e coincidencia de dois
> pontos. Dois pontos nao decidem, e por isso isto e pergunta e nao achado. O que se perde ao
> nao registrar e que a proxima pessoa a comparar `theta` entre escalas vai reencontrar o
> fator 2 sem saber que ja foi visto.

Ressalva do revisor (`RC-T-090`, Achado 3): as duas separacoes sao diferencas de valores
**quantizados**, com incerteza de ate meio passo em cada extremo (`1.25e-4` e `1.33e-4`).
`8e-4` e `4e-4` distam `4e-4`, que e da ordem de duas incertezas somadas — o "fator 2" e
compativel com a leitura, mas nao esta separado dela por margem. Uma tarefa derivada
precisa medir o minimizador sem quantizacao (e o que `T-093` faz) antes de tratar o fator 2
como quantidade.

## Custo estimado

Alto se por forca bruta: cada corrida a 10⁹ custou `~2755 s` de CPU em `T-090`, e decidir a
lei de escala pede pelo menos 4-5 escalas por variante. Barato se combinada com `T-093`
(refinamento local sobre `ds` ja em memoria), que remove a quantizacao sem corrida extra.

## Critério de morte

Morre se, medida a separacao sem quantizacao em 4+ escalas entre 10⁵ e 10⁹, ela nao mostrar
tendencia monotona — porque entao `8e-4` e `4e-4` sao dois pontos de ruido de leitura e nao
ha dependencia de escala a explicar.

## Busca de duplicata

Buscado em `research/oportunidades/` por `8e-4`, `4e-4`, `escala`, `separacao` e
`m2_ec_fast`. Nenhum acerto anterior sobre a dependencia de escala da separacao: `OP-318`,
`OP-198` e `OP-319` tratam do teto da grade e da leitura de igualdade entre documentos, nao
de como a separacao varia com `X`. Nenhuma duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-342-criterio-de-morte-de-t-094-diz-intervalo-interpolado-e-as-du.md

---
id: OP-342
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-094 (montagem por agente-2)
papel_alvo: planejador
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# OP-342 — criterio de morte de T-094 diz intervalo interpolado e as duas convencoes de interpolacao diferem por 5.348e-5 a 10^7 e 9.359e-5 a 10^8, contra a tolerancia de 1e-5 que ele declara: sob essa leitura o veredito e da convencao e nao dos dados

## Oportunidade

Um criterio de morte que mede distancia a um "intervalo interpolado" sem declarar a convencao
de interpolacao e decidido pela convencao, e nao pela medicao, sempre que a diferenca entre as
convencoes plausiveis exceder a tolerancia declarada.

## Por que vale

Medido nesta montagem, sobre o criterio de morte de `T-094`, verbatim da proposta 5 de
`research/tarefas/T-093/outbox/propostas.md`, aceita por `agente-2` em 2026-08-21:

> morre se o valor refinado da terceira escala cair fora do intervalo interpolado entre
> `6.638792e-4` (10⁶) e `4.989895e-4` (10⁹) por mais de `1e-5`, porque entao a separacao nao e
> monotona na escala e a leitura de `OP-332` como decaimento esta errada na raiz. (Tolerancia
> `1e-5`, isto e, cinco mil vezes a resolucao do instrumento medida em `T-093:resultado` §9 —
> deliberadamente larga, para nao repetir `OP-330`, onde a tolerancia ficou abaixo do quantum
> de leitura.)

Duas leituras cabem na letra. Sob a **leitura de reta interpolada** — o terceiro ponto tem de
cair perto de um ponto sobre a reta que liga os dois medidos — a convencao decide. As duas
convencoes obvias sao linear em `log10(N)` e linear em `N`. Comando: `node -e` com
`a=6.638792e-4`, `b=4.989895e-4`, avaliando as duas retas em `10^7` e `10^8`:

| escala | reta em `log10(N)` | reta em `N` | diferenca entre as convencoes | tolerancia do criterio |
|---|---|---|---|---|
| 10⁷ | `6.089160e-4` | `6.623937e-4` | `5.348e-5` | `1e-5` |
| 10⁸ | `5.539527e-4` | `6.475388e-4` | `9.359e-5` | `1e-5` |

A escolha da convencao move o alvo por **5,3 e 9,4 vezes a tolerancia inteira**. Um valor
medido pode passar sob uma convencao e morrer sob a outra sem que nada nos dados mude.

Isto e o defeito de `OP-330` com o sinal trocado: la a tolerancia ficou **abaixo** do quantum
do instrumento, e o criterio so podia ser satisfeito por onde a rede caiu; aqui a tolerancia
esta bem acima da resolucao (`1e-5` contra `~2e-9`, folga de fator `5000`, como a propria
proposta declara com cuidado) mas **abaixo da ambiguidade da definicao do alvo** — e a
definicao do alvo nao e ruido de medicao, e escolha de quem escreve.

A montagem de `T-094` **nao ficou bloqueada por isto** e nao contornou o problema: fixou a
leitura alternativa, que e independente de convencao. A **leitura de monotonicidade** — o
terceiro ponto tem de cair **entre** os dois extremos, com a mesma tolerancia — nao precisa de
reta nenhuma, e e a que a justificativa verbatim do proprio criterio nomeia: *"porque entao a
separacao **nao e monotona na escala**"*. `montador-contexto.md` §2 tambem manda prevalecer a
leitura conservadora, a que nao promove, e a de monotonicidade so pode matar a hipotese de
decaimento, nunca fazer nascer uma lei. O bundle de `T-094` pre-registra a faixa
`[4.889895e-4, 6.738792e-4]` e manda reportar as duas retas como numeros de reportagem, fora do
criterio.

**O ganho de registrar:** o defeito nao e de `T-094`, e da forma de escrever criterio. Toda vez
que um criterio de morte nomear um alvo derivado — interpolado, extrapolado, ajustado,
normalizado — sem declarar a receita, o veredito fica com quem escolhe a receita depois de ver
o numero, que e exatamente o que "criterio pre-registrado" existe para impedir. **O que se
perde ao nao registrar:** a proxima proposta escreve "intervalo interpolado" de novo, e a
proxima montagem gasta a rodada redescobrindo a mesma aritmetica — ou, pior, nao a descobre e
o executor escolhe a convencao que o resultado favorece.

O conserto e barato e cabe em uma clausula do papel `planejador`: **criterio de morte que
compare a um alvo derivado nomeia a receita que produz o alvo, ou nomeia a leitura
independente de receita.** Duas frases, e o proprio `T-094` mostra que a segunda saida quase
sempre existe.

## Custo estimado

Uma clausula em `research/governanca/papeis/planejador.md` e, se o dono quiser, uma verificacao
em `propor.js` que recuse `--morte` contendo `interpolad`, `extrapolad`, `ajustad` ou
`normalizad` sem uma receita nomeada no mesmo campo. Custo de medicao: zero — a aritmetica que
sustenta este achado sao dois `node -e` de uma linha, ja rodados e transcritos acima.

## Critério de morte

Morre se, sobre as propostas ja confirmadas do repositorio, o padrao "criterio compara a alvo
derivado sem receita declarada" ocorrer **so** em `T-094` — porque entao e erro isolado de uma
proposta e nao classe de defeito, e a clausula normativa custaria mais do que resolve. A
medicao: varrer o campo `morte` de todas as propostas em `research/tarefas/*/outbox/propostas.md`
e os `criterio_de_morte` de todas as `tarefa.md`, contando quantos comparam a quantidade que
nao foi medida diretamente e nao dizem como ela e construida.

Morre tambem se `T-094` for reescopada ou cancelada antes de executar, porque ai o caso que
originou o achado deixa de existir — mas a varredura acima continua sendo o teste, e um segundo
caso a mantem viva.

## Busca de duplicata

`grep -rlEi 'interpolad|interpolac|monoton'` sobre `research/oportunidades/`: quatro acertos —
`OP-010` (script que refuta o proprio claim), `OP-031` (razao constante em 4 escalas),
`OP-126` (duas celulas de `E[X]` de `MED-C108`), `OP-326` (nota de detrend com `pi(x)` exato).
Nenhum e sobre a forma do criterio de morte.

`grep -rhEi '^# OP-' research/oportunidades/*.md | grep -Ei 'criterio de morte'`: dezenove
acertos, todos sobre criterio **insatisfazivel ou satisfazivel por construcao** (`OP-132`,
`OP-184`, `OP-235`, `OP-250`, `OP-254`, `OP-255`, `OP-258`, `OP-276`, `OP-282`, `OP-292`,
`OP-293`, `OP-313`), sobre criterio **truncado na criacao** (`OP-138`, `OP-142`), sobre
**polaridade invertida na herança** (`OP-190`), ou sobre **contradicao com a fonte** (`OP-167`,
`OP-201`, `OP-233`). O mais proximo e `OP-194` — *"o criterio de morte de T-067 fala em 'faixa
aritmetica' sem nomear a coluna, e as duas leituras do mesmo texto dao vereditos opostos"* —,
que e a mesma **familia** (criterio ambiguo com dois vereditos) e outro **objeto**: la a
ambiguidade e sobre qual coluna ler numa tabela existente, aqui e sobre qual receita usar para
construir um alvo que nao existe em lugar nenhum. Se o planejador preferir tratar as duas como
uma so classe, `OP-194` e o par natural e esta oportunidade deve ser encerrada como duplicata
dela — a decisao e do planejador, e eu registro os dois lados em vez de escolher.

`OP-330` (tolerancia abaixo do quantum de leitura) mede o eixo oposto e a propria proposta a
cita para evitar; nao duplica.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-330-criterio-de-morte-de-t-090-pede-theta-em-0-8938-1e-4-e-o-pas.md

---
id: OP-330
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aberta
origem: T-090
papel_alvo: planejador
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# OP-330 — criterio de morte de T-090 pede theta em 0.8938 +/- 1e-4 e o passo da grade que produz theta e 2.6676e-4, 2.7 vezes a tolerancia inteira: satisfazivel so porque o alvo caiu a 2.1e-6 de um ponto da rede

## Oportunidade

Criterio de morte escrito com tolerancia absoluta menor que o quantum de leitura do
instrumento e insatisfazivel por construcao, exceto quando o alvo cai quase sobre um ponto
da grade — e a passagem, quando ocorre, nao mede os dados.

## Por que vale

Medido pelo executor de `T-090` (proposta 1 de `outbox/propostas.md`), aceita por `agente-1`
em 2026-08-21 no papel de `revisor-critico`. Texto de quem mediu, verbatim:

> o criterio de morte de `T-090` pede `theta` LINEAR em `0.8938 ± 1e-4`. O `theta` que o
> programa imprime nao e continuo: `find_theta` (`m2_ec_logdetrend.cpp:258-279`) devolve
> `ba+0.5` com `ba` tomado de uma grade discreta, e com a grade de `m2_ec_fast` aplicada o
> passo e `0.8/2999 = 2.6676e-4` — cerca de `2.7` vezes a tolerancia **inteira** do criterio.
> Nenhum valor pode cair a `1e-4` do alvo a menos que o alvo esteja praticamente sobre um
> ponto da rede. Nesta tarefa ele estava (`0.8937979` contra `0.8938`, distancia `2.1e-6`) e
> o criterio passou com folga, mas **passou por uma propriedade da rede e nao por margem
> experimental**: deslocar o alvo em `1.3e-4` — menos que meio passo, isto e, dentro da
> propria incerteza de leitura — tornaria o criterio insatisfazivel para qualquer resultado
> possivel. O ganho de corrigir e que criterios sobre quantidades quantizadas passem a
> declarar a tolerancia em passos da grade em vez de em unidades absolutas; o que se perde ao
> nao fazer e que a proxima tarefa desta linha pode morrer, ou sobreviver, por onde a rede
> caiu — e nao pelo que os dados fizeram. Medido em `T-090` §6 e §7 item 1, com a aritmetica
> das duas redes em §5.2.

Conferido de forma independente pelo revisor em `RC-T-090`: as duas redes sao
`0.2 + k/3999` (passo `2.5006e-4`) e `0.3 + 0.8k/2999` (passo `2.6676e-4`), e os quatro
valores medidos por `T-090` sao pontos exatos delas (`k = 2773, 2225, 2775, 2226`).

## Custo estimado

Baixo, e documental: e uma regra de redacao de criterio de morte para grandeza quantizada
(declarar a tolerancia em passos da grade, ou exigir que quem propoe declare o quantum de
leitura). Nao exige corrida nova.

## Critério de morte

Morre se, varrendo os criterios de morte ja escritos em `research/tarefas/*/tarefa.md` que
citam `theta`, nenhum tiver tolerancia absoluta menor que o passo da grade que produz o
numero — porque entao `T-090` foi caso isolado e nao ha padrao a corrigir.

## Busca de duplicata

Buscado em `research/oportunidades/` por `criterio de morte`, `tolerancia`, `quantizacao`,
`grade` e `passo`. `OP-319` mede ambiguidade de **arredondamento** na leitura de igualdade
("identico ate a terceira casa"), nao a relacao entre tolerancia e quantum. `OP-318` e
`OP-198` medem o **teto** da grade saturando o `theta` RAW, nao o **passo**. Nenhuma mede
tolerancia de criterio de morte contra resolucao do instrumento.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-339-bundle-de-t-093-manda-ler-a-largura-final-do-bracket-como-ba.md

---
id: OP-339
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aberta
origem: T-093
papel_alvo: montador-contexto
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# OP-339 — bundle de T-093 manda ler a largura final do bracket como barra de erro do minimizador e ela e 1.110e-16, epsilon do double, contra incerteza real de 2e-9 medida por tres pares bit-identicos e derivada da curvatura da bacia

## Oportunidade

`bundle/instrucoes.md` de `T-093` manda declarar a largura final do bracket e diz,
textualmente, que *"e ela, e nao a contagem de iteracoes, que da a barra de erro do numero que
a tarefa entrega"*. Nao da: nas quatro corridas de 10⁹ a largura final e `1.110e-16` e a
incerteza real do minimizador e `~2e-9`, sete ordens de grandeza acima.

## Por que vale

Texto do executor de `T-093`, preservado verbatim (`outbox/propostas.md`, proposta 1):

> Medido nas quatro corridas de 10⁹ (linhas `REFINO` de `tabelas/saida_*.txt`): o bracket
> final e `1.110e-16` — o refinador contraiu ate o epsilon do `double` e as ultimas iteracoes
> compararam ruido de arredondamento, nao a funcao. A incerteza real do minimizador e `~2e-9`,
> sete ordens acima, e esta medida tres vezes de forma independente nesta mesma entrega:
> `|baseline - grade| = 1.679e-9`, `|amostras - ambas| = 3.720e-10`,
> `|leitura1 - leitura2| = 2.051e-9` — todas entre pares que rodam sobre dados bit-identicos e
> deveriam concordar exatamente. O valor `2e-9` tambem e **derivavel**, e nao so observado:
> ajustando `CV = c*(alpha-alpha_min)^2` nos 201 pontos centrais de `tabelas/curva_cv.txt` da
> `c = 5.877e+1`, e com ruido `delta ~ eps*CV` (`eps = 2.220446049250313e-16`) a resolucao
> esperada e `sqrt(delta/c) = 1.599e-9`, que reproduz as tres medicoes. O ganho de corrigir a
> instrucao e que a proxima tarefa que refinar minimizador nao publique uma barra de erro sete
> ordens otimista; o que se perde ao nao fazer e que `1.110e-16` entre no corpus como precisao
> de `theta`, que e exatamente o defeito que `OP-331` registra na sua forma quantizada — a
> mesma doenca com o sinal invertido. A receita certa esta em `T-093:resultado` §9 e custa uma
> varredura densa que a tarefa ja produzia por outro motivo.

**Correcao do revisor, sobre a contagem de medicoes.** As **tres** separacoes acima nao sao
tres medicoes independentes: `2.051e-9 = 1.679e-9 + 3.720e-10` exatamente, por identidade
(`leitura1 - leitura2 = (grade - baseline) + (amostras - ambas)`), reconferida em `node` pelo
revisor. Ha **duas** independentes. Isso nao muda o achado — `1.679e-9` e `3.720e-10` ja
distam do bracket por seis e sete ordens de grandeza —, mas a instrucao corrigida nao deve
herdar a contagem errada. Ver `RC-T-093` Achado 2.

O revisor tambem mediu o ruido de `CV` diretamente, o que a entrega nao fez: quarta diferenca
finita sobre os `1201` pontos de cada variante de `tabelas/curva_cv.txt` da
`sigma = 1.57e-16` a `1.77e-16`, contra `eps*CV = 1.50e-16` assumido. A premissa
`delta ~ eps*CV` esta certa a 5–18%.

## Custo estimado

Uma frase de `bundle/instrucoes.md` do montador. A receita substituta ja existe escrita em
`T-093:resultado` §9 e usa uma varredura densa que a montagem ja pede por outro motivo
(`curva_cv.txt`). Custo de medicao: zero adicional.

## Critério de morte

Morre se, num refinador cuja tolerancia final fique **acima** do piso aritmetico do `double`
(por exemplo secao aurea parada em bracket `1e-10`, ~32 iteracoes), a largura final do bracket
reproduzir a concordancia entre pares bit-identicos dentro de um fator 10 — porque entao a
instrucao esta certa no regime em que foi escrita e o defeito e so a falta da condicao de
parada, ja registrada em `OP-340`.

## Busca de duplicata

`grep -lie "secao aurea|golden|bracket|60 iteracoes|epsilon do double|barra de erro"` sobre
`research/oportunidades/*.md`: um acerto, `OP-288`, que mede `compute_ap` devolvendo `0` em
caminhos de falha — outro objeto. `OP-330` (tolerancia de criterio de morte abaixo do quantum
de leitura) e `OP-331` (quarta casa de `theta_EC` e arredondamento de ponto de rede) medem
quantizacao **grossa**; esta mede o extremo oposto, precisao publicada fina demais. Nenhuma
duplica.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-340-secao-aurea-de-find-theta-e-de-zeros-le-v2-cpp-roda-60-itera.md

---
id: OP-340
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-093
papel_alvo: agente-cientifico
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# OP-340 — secao aurea de find_theta e de zeros_LE_v2.cpp roda 60 iteracoes fixas sem criterio de parada e contrai ate 1.110e-16, ~25 iteracoes alem do que double resolve, produzindo largura de bracket sem significado

## Oportunidade

O refinamento que `T-093` acrescentou a `find_theta` roda `60` iteracoes fixas de secao aurea
sem nenhum teste de parada, e contrai o bracket ate `1.110e-16` — cerca de 25 iteracoes alem
do que a aritmetica `double` resolve. `zeros_LE_v2.cpp:176-190`, de onde a forma foi copiada,
tem o mesmo defeito.

## Por que vale

Texto do executor de `T-093`, preservado verbatim (`outbox/propostas.md`, proposta 2):

> e a causa mecanica da oportunidade anterior, e vale registrar separada porque o conserto e
> no codigo e nao no texto. O refinamento que esta tarefa acrescentou a `find_theta`
> (`codigo/find_theta_refinado.patch`) copia a forma de `zeros_LE_v2.cpp:176-190`: 60
> iteracoes fixas, sem teste de parada. Aritmetica: partindo de um bracket de dois passos
> (`5.0e-4`), a contracao por `0.618` chega a `1e-10` em 32 iteracoes e ao epsilon do `double`
> por volta da 60a. Medido: as quatro corridas de 10⁹ pararam com bracket `1.110e-16` e `60`
> iteracoes, isto e, **as ultimas ~25 iteracoes nao carregaram informacao** e apenas gastaram
> avaliacoes de `CV`. O custo desperdicado e desprezivel (`T-093:resultado` §13 item 3 mediu o
> refinamento inteiro em no maximo `0.1s`), entao o ganho nao e tempo: e que um refinador que
> para quando o bracket atinge a resolucao numerica **reporta** essa resolucao em vez de
> esconde-la atras de um numero sem significado. O que se perde ao nao fazer e que cada uso
> futuro deste padrao — e ele agora existe em dois lugares do acervo — reproduz a mesma barra
> de erro falsa. Note que `zeros_LE_v2.cpp` herda o mesmo defeito e publica *"precisao
> 10^-13"* em `R3_ZEROS_LE_12528a1.md:37`; nao medi aquele caso e nao afirmo nada sobre ele.

**Conferencia do revisor.** Li o laco em `outbox/codigo/find_theta_refinado.patch`
(`for(;iter<60;iter++){ ... }`, sem `break`) e confirmo que nao ha condicao de parada. A
aritmetica confere: `5.0e-4 * 0.618^60 = 1.4e-16`, e o valor observado `1.110223e-16` e
exatamente `2^-53`, isto e, o piso de ULP em `alpha ~ 0.3934` — o bracket parou de contrair
porque nao ha mais numero de maquina entre `lo` e `hi`, e nao porque a funcao pediu. O ressalva
do executor sobre `R3_ZEROS_LE_12528a1.md:37` esta corretamente marcada como nao medida, e o
revisor tambem nao a mediu.

## Custo estimado

Uma condicao de parada no laco (`if (hi-lo <= tol_rel*|lo| + tol_abs) break;`) e a devolucao
do bracket real, nos dois arquivos. Sem recompilar nada de 10⁹: o efeito e sobre o numero
reportado, nao sobre o `theta`, que ja converge muito antes da 32a iteracao.

## Critério de morte

Morre se, com criterio de parada em `1e-10`, o `alpha` refinado das quatro variantes de
`T-093` a 10⁹ diferir do valor de 60 iteracoes por mais de `2e-9` (a resolucao medida em
`T-093:resultado` §9) — porque entao as ~25 iteracoes extras carregavam informacao e
corta-las muda o resultado, e nao apenas o numero reportado.

## Busca de duplicata

`grep -lie "secao aurea|golden|bracket|60 iteracoes|epsilon do double|barra de erro"` sobre
`research/oportunidades/*.md`: so `OP-288`, outro objeto. Separada de `OP-339` de proposito:
`OP-339` conserta uma frase de `bundle/instrucoes.md`, esta conserta duas linhas de `.cpp`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-341-corridas-de-10-9-de-m2-ec-logdetrend-levaram-3322-6s-a-3339-.md

---
id: OP-341
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: T-093
papel_alvo: agente-cientifico
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# OP-341 — corridas de 10^9 de m2_ec_logdetrend levaram 3322.6s a 3339.0s em T-093 contra 2754.2s a 2758.0s em T-090 na mesma maquina e compilacao, com menos concorrencia, e o refinamento esta medido em no maximo 0.1s

## Oportunidade

Na mesma maquina e na mesma linha de compilacao, e com **menos** concorrencia, as corridas de
10⁹ de `m2_ec_logdetrend` custaram `3322.6s` a `3339.0s` em `T-093` contra `2754.2s` a
`2758.0s` em `T-090` — cerca de `1.21x`. O refinamento acrescentado por `T-093` esta medido em
no maximo `0.1s` e nao explica os `568s`.

## Por que vale

Texto do executor de `T-093`, preservado verbatim (`outbox/propostas.md`, proposta 3):

> `T-090` §2 mediu `2754.2s` a `2758.0s` por corrida de 10⁹, cinco simultaneas, em Windows 11
> Home 10.0.26200, 12 nucleos, `g++ 15.2.0`, `-O3 -march=native -std=c++17`. Esta tarefa mediu
> `3322.6s` a `3339.0s`, quatro simultaneas, na mesma maquina e na mesma linha de compilacao
> (linha `Tempo total:` das quatro `tabelas/saida_*.txt`) — cerca de `1.21x`, com **menos**
> concorrencia. Testei a hipotese obvia: compilei o fonte congelado e o refinado a 10⁶ e
> cronometrei tres pares alternados (`1.6s`/`1.6s`, `1.6s`/`1.6s`, `1.6s`/`1.7s`), o que limita
> o custo marginal do refinamento a `0.1s`; e como `find_theta` custa em funcao do numero de
> amostras (`1188`) e nao de `MAX_P`, esse mesmo custo absoluto vale a 10⁹. **A diferenca de
> `568s` nao e o refinamento.** Nao a atribuo a nada: as minhas corridas dividiram a maquina
> com a sessao interativa que as lancou, e a comparacao cinco-simultaneas contra
> quatro-simultaneas nao e controlada em nenhum dos dois sentidos. Registro porque o numero
> `~2755s` ja aparece em `T-087` e em `T-090` e esta virando a referencia de custo desta linha,
> usada para dimensionar bundles; se ele so vale com a maquina ociosa, quem planejar 3,1h de
> CPU vai planejar errado. O ganho de medir e um numero de custo com condicao declarada; o que
> se perde ao nao fazer e que a proxima estimativa herde uma referencia que ninguem sabe
> reproduzir.

**Conferencia do revisor.** Reli a linha `Tempo total:` das quatro saidas anexadas:
`3322.6s`, `3323.3s`, `3322.9s`, `3339.0s` — confere. A recusa do executor em atribuir a
diferenca esta correta e e o que torna este um `registro` e nao um `defeito`: a corrida de
`T-093` nao foi instrumentada para medir carga concorrente, e nem a de `T-090`.

## Custo estimado

Uma corrida de 10⁹ com a maquina declaradamente ociosa e uma com carga declarada, com o
metodo de medicao escrito (o que conta como "ociosa"). Cerca de 1,6 h de relogio se
sequenciais. Alternativa barata: repetir a 10⁷, onde a razao aparece em segundos se for de
contencao e nao de escala.

## Critério de morte

Morre se, com a maquina ociosa e o mesmo binario, uma corrida de 10⁹ ficar dentro de `5%` de
`3330s` — porque entao o custo real desta linha e `~3330s` e sao os `~2755s` de `T-087`/`T-090`
que precisam de explicacao, invertendo o alvo da investigacao.

## Busca de duplicata

`grep -lie "2754|2755|tempo total|custo de cpu|3322"` sobre `research/oportunidades/*.md`:
dois acertos, `OP-332` (separacao entre escalas, cita `T-090` mas nao o tempo) e `OP-338`
(guarda `devolvida` de `despertar.js`), nenhum sobre custo de corrida. Nenhuma duplica.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-318-theta-ec-raw-de-1-10-e-1-200-e-o-teto-da-grade-de-busca-em-a.md

---
id: OP-318
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-087
papel_alvo: montador-contexto
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# OP-318 — theta_EC RAW de 1.10 e 1.200 e o teto da grade de busca em alpha, nao um minimo medido: os dois valores sao bit-identicos em 10^6 e 10^9, escalas cujos dados nao tem nada em comum

## Oportunidade

Os valores `theta_EC` RAW que o corpus legado publica como medicao — `1.10` para
`m2_ec_fast.cpp` e `1.200` para `m2_ec_logdetrend.cpp` — sao o ultimo ponto da grade de
busca em `alpha` de cada programa, e nao um minimo interior: nenhum dos dois mede a serie.

## Por que vale

Medido em `T-087` a 10^9 e reconferido pelo `revisor-critico` a 10^6, recompilando os
mesmos fontes congelados (`m2_ec_fast.cpp` sha256 `4a367ad3...`, `m2_ec_logdetrend.cpp`
sha256 `bcedb551...`) com `MAX_P` como unica linha alterada:

| escala | S2 total | RAW fast | RAW logdetrend |
|---|---|---|---|
| 10^6 | `10089.40` | `1.1000` (CV `0.9442`) | `1.2000` (CV `0.6825`) |
| 10^9 | `6433402.87` | `1.1000` (CV `1.6210`) | `1.2000` (CV `1.3723`) |

As duas escalas nao tem um unico dado em comum na soma (`10089.40` x `6433402.87`,
78.498 x 50.847.534 primos) e mesmo assim o `theta` RAW e **bit-identico nas quatro
casas impressas**. A conta fecha: `m2_ec_fast.cpp:272` varre `alpha = -0.2 + 0.8*t/2999`
com `t < 3000`, cujo ultimo ponto e `0.6000`, e `theta = alpha + 0.5 = 1.1000`;
`m2_ec_logdetrend.cpp:262` varre `alpha = -0.3 + 1.0*ti/3999` com `ti < 4000`, ultimo
ponto `0.7000`, `theta = 1.2000`. O minimizador para na borda, e o numero publicado e o
teto da grade.

Ganho: quatro passagens do legado usam esses valores como linha de base —
`resultados_m2_ec_2026-05-14.md:8`, `resultados_m2_ec_2026-05-16.md:41,47`,
`LOG_PESQUISA.md:36` e `resultados_m2_ec_logdetrend_2026-05-17.md:10` ("o detrending
baixou theta de 1.10 para 0.894", "RAW 1.200 | Drift domina completamente"). Uma linha de
base que e artefato de configuracao nao mede reducao nenhuma, e a diferenca `1.10` x
`1.200` entre os dois programas nao vem dos dados: vem so de as grades terem tetos
diferentes (as duas corridas de 10^9 concordam em `S2=6433402.87` e `mu=0.12652340` ate o
ultimo digito impresso).

O que se perde ao nao registrar: qualquer bundle futuro sobre `m2_ec_*.cpp` volta a
entregar `1.10` e `1.200` como se fossem medicoes, e a proxima comparacao repete o erro.

Nao afeta o `theta` detrendado (`0.8938` / `0.8934` a 10^9; `0.9157` / `0.9149` a 10^6),
que para em minimo interior nos dois programas e nas duas escalas.

## Custo estimado

Baixo para registrar (marcar as quatro passagens). A quantificacao — qual e o `theta` RAW
de verdade — e `T-089`, ja na fila, e o teste decisivo roda em segundos a 10^6.

## Criterio de morte

Morre se, alargada a grade de busca em `alpha`, os dois programas devolverem `theta` RAW
igual aos valores historicos (`1.100` e `1.200`) ate a terceira casa: entao os minimos ja
eram interiores, a coincidencia com o teto e casual, e nao ha artefato a corrigir.

## Busca de duplicata

Buscado `RAW`, `grade`, `theta_EC` e `m2_ec` na fila de oportunidades. `OP-288` toca o
mesmo diretorio (`m2_ec_detrended.cpp:79-89`, caminhos de falha de `compute_ap`), e e
outro defeito: la o problema e codominio de `a_p`, aqui e saturacao do minimizador em
`alpha`. Nenhuma oportunidade aberta mede a grade de busca.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
