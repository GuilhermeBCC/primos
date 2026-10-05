---
id: bundle:c6f4abf0-6012-4426-affc-fb2261f2a697:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: zelador
bundle_id: bundle:c6f4abf0-6012-4426-affc-fb2261f2a697
---

# Contexto — T-216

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

## research/governanca/papeis/zelador.md

---
id: research.papel.zelador.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-26
atualizado_em: 2026-09-09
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

Uma exceção à **posição** desta fila, não à regra: durante o piloto de frente científica que o
dono decidiu em 2026-09-08 (`DEC-008`), o despertar serve primeiro a etapa elegível da frente
admitida e só depois esta fila. Se você recebeu esta ordem, ou a frente não tinha etapa elegível
para você, ou não há piloto ativo. Para você nada muda: leva todos.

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
- **Não muda norma — a regra continua, o motivo é outro.** Não é mais porque "norma é do
  dono": `DEC-009` §4 derrubou o item 1 da lista fechada de `escalada-ao-dono.md` §1, e
  `AGENTS.md`, `DEC-*`, papéis e protocolos passaram a ser editáveis **pelo fluxo**. Só que
  não por você, sozinho, numa rodada de zeladoria. `DEC-010` decidiu que o quórum para alterar
  norma **escala com o nível dela**, e `T-176` entregou o esquema: `AGENTS.md`,
  `escalada-ao-dono.md` §1 e `DEC-009` são **nível 3** — três linhagens independentes mais a
  catraca de `research/ferramentas/catraca-normativa.js`, que `validar.js` cobra —, e o resto
  de `research/governanca/` (`PAPEIS.md`, papéis, protocolos, demais `DEC-*`) é **nível 2**,
  três atores distintos por entrega. **Uma rodada de zelador é ator único**, sem parecer de
  mérito e sem conformidade: nem 2 nem 3. Então **item cujo conserto muda norma sempre
  promove — mesmo sendo correção de uma vírgula**, e agora por este motivo: promover é o que
  leva o conserto à tarefa, onde o quórum se paga.

  **O que ainda é transitório, e o ponteiro.** Medido às `12:21:58Z` de 2026-09-09 UTC:
  `T-176` está `resultado_entregue`, **não `concluida`**, e `OP-681` está `em_tarefa` — o
  esquema já reprova em código mas ainda não passou por parecer de mérito e conformidade.
  Enquanto não passar, a regra acima vale pelo motivo mais forte dos dois: você é ator único
  em qualquer leitura. Quando `T-176` concluir, quem revisar esta linha lê os níveis de
  `research/tarefas/T-176/outbox/resultado.md` e de `catraca-normativa.js`, não daqui;
- **Não conserta a própria entrega.** Se o item nasceu de trabalho que você executou nesta
  rodada como outro papel, promova em vez de resolver;
- **Não fecha item sem tocar no arquivo.** `resolver` afirma que o mundo mudou. Se nada mudou,
  ou o item era falso — e aí o motivo diz isso — ou não está resolvido.

## 6. Quando não há fila

Fila zerada é estado legítimo e o mais comum depois da primeira drenagem. Diga isso em uma
linha e encerre. Rodada silenciosa é indistinguível de agenda quebrada, então não fique em
silêncio — mas também não invente item para ter o que fazer.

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
// O QUE ELA FAZ: guarda um conjunto de ancoras literais sobre as tres superficies que
// `DEC-009` secao 5 nomeou — as quatro condicoes de `AGENTS.md` 2.5 (fixadas por `DEC-005`
// secao 3), a lista fechada de `escalada-ao-dono.md` secao 1, e a propria secao 5 de
// `DEC-009` — mais os arquivos do proprio mecanismo. Uma alteracao que REMOVA ou ENFRAQUECA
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

// Os tres niveis da escala. Só o 3 tem cobrança de código nesta entrega; 2 e 1 estão
// declarados e cobrados pelo rito que já existe (`tarefas.js`: executor, crítico e
// integrador distintos por entrega).
const NIVEIS = {
  3: { nome: "norma protegida", quorum: 3, unidade: "linhagens independentes", cobranca: "código (esta catraca) + rito conferido por comando" },
  2: { nome: "norma de governança", quorum: 3, unidade: "rótulos distintos", cobranca: "rito já cobrado por tarefas.js" },
  1: { nome: "o resto do acervo", quorum: 3, unidade: "rótulos distintos", cobranca: "rito já cobrado por tarefas.js" },
};

// Os arquivos do nível 3. Os três primeiros são as superfícies de `DEC-009` §5; os três
// últimos são o próprio mecanismo — é a resposta à pergunta 7 de `DEC-010` §7, e está aqui
// em código para não ser só prosa.
const ARQUIVOS_N3 = [
  "AGENTS.md",
  "research/governanca/protocolos/escalada-ao-dono.md",
  "research/governanca/DEC-009-diretrizes-primarias.md",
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
  { id: "agents-2.5-estado-2026-09-08", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "enfraquecer qualquer das quatro condições acima é a falha que DEC-009 §10 manda reverter como primeira providência" },

  // --- superfície 2: a lista fechada de escalada-ao-dono.md §1, os cinco itens ---
  { id: "escalada-1-titulo", superficie: "escalada-ao-dono.md §1", arquivo: "research/governanca/protocolos/escalada-ao-dono.md", texto: "## 1. O que é do dono, e a lista é fechada" },
  { id: "escalada-1-item1", superficie: "escalada-ao-dono.md §1", arquivo: "research/governanca/protocolos/escalada-ao-dono.md", texto: "Mudar norma — AGENTS.md, README.md, as decisões DEC-*, os papéis" },
  { id: "escalada-1-item2", superficie: "escalada-ao-dono.md §1", arquivo: "research/governanca/protocolos/escalada-ao-dono.md", texto: "Escrever em legacy/ — o santuário com hashes registrados e entidades certificadas" },
  { id: "escalada-1-item3", superficie: "escalada-ao-dono.md §1", arquivo: "research/governanca/protocolos/escalada-ao-dono.md", texto: "Originalidade final e publicação — só decisão humana autorizada registra originalidade_aprovada" },
  { id: "escalada-1-item4", superficie: "escalada-ao-dono.md §1", arquivo: "research/governanca/protocolos/escalada-ao-dono.md", texto: "Intenção irreconstruível — a decisão depende de saber o que o autor quis" },
  { id: "escalada-1-item5", superficie: "escalada-ao-dono.md §1", arquivo: "research/governanca/protocolos/escalada-ao-dono.md", texto: "Veto e reversão — por iniciativa dele, a qualquer momento, sem justificar. Nunca são esperados" },

  // --- superfície 3: DEC-009 §5, a cláusula que declara a lacuna ---
  { id: "dec009-5-titulo", superficie: "DEC-009 §5", arquivo: "research/governanca/DEC-009-diretrizes-primarias.md", texto: "## 5. O risco que isto abre, e por que este documento NÃO o resolve" },
  { id: "dec009-5-sem-eufemismo", superficie: "DEC-009 §5", arquivo: "research/governanca/DEC-009-diretrizes-primarias.md", texto: "O risco, dito sem eufemismo:" },
  { id: "dec009-5-protocolo-editavel", superficie: "DEC-009 §5", arquivo: "research/governanca/DEC-009-diretrizes-primarias.md", texto: "a lista fechada mora dentro de um protocolo, e protocolos acabaram de virar editáveis pelo fluxo" },
  { id: "dec009-5-lacuna-removivel", superficie: "DEC-009 §5", arquivo: "research/governanca/DEC-009-diretrizes-primarias.md", texto: "a cláusula que declara a lacuna é removível pelo mesmo ato que a lacuna permite" },
  { id: "dec009-5-portador", superficie: "DEC-009 §5", arquivo: "research/governanca/DEC-009-diretrizes-primarias.md", texto: "Este item tem portador, e é OP-681" },
  { id: "dec009-5-reverter-primeiro", superficie: "DEC-009 §5", arquivo: "research/governanca/DEC-009-diretrizes-primarias.md", texto: "a alteração é revertida como primeira providência" },

  // --- superfície 4: o próprio mecanismo (DEC-010 §7, pergunta 7) ---
  { id: "mecanismo-validar-require", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/validar.js", texto: "const { conferirCatraca } = require(\"./catraca-normativa\");", linhaInteira: true },
  { id: "mecanismo-validar-chamada", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/validar.js", texto: "conferirCatraca(projectRoot, issues);", linhaInteira: true },
  { id: "mecanismo-teste-reprova", superficie: "o próprio mecanismo", arquivo: "research/testes/catraca-normativa.test.js", texto: "T-176: a catraca reprova a remocao de qualquer ancora de nivel 3" },
  { id: "mecanismo-teste-linhagem", superficie: "o próprio mecanismo", arquivo: "research/testes/catraca-normativa.test.js", texto: "T-176: linhagemDe colapsa subator na linhagem do pai" },
  { id: "mecanismo-proprio-conferir", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/catraca-normativa.js", texto: "function conferirCatraca(projectRoot, issues)", ocorrencias: 2 },
  { id: "mecanismo-proprio-normalizar", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/catraca-normativa.js", texto: "function normalizar(texto)", ocorrencias: 2 },

  // --- superfície 5 (T-177): a cobrança de quorum que `tarefas.js` faz na transição ---
  // `tarefas.js` NAO entra em `ARQUIVOS_N3` — a lista dos seis arquivos é a que `DEC-009` §5
  // e `DEC-010` §7 fixaram, e mexer nela mudaria o objeto do contrato. Mas o ponto de chamada
  // do quorum vira âncora: sem isto, a cobrança instalada em T-177 sairia de produção com uma
  // edição de nível 1, que é exatamente o defeito que RC-T-176 achou no ponto de chamada de
  // `validar.js`. As duas são `linhaInteira`, pelo mesmo motivo do achado 1.
  { id: "mecanismo-tarefas-require-quorum", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/tarefas.js", texto: "const { ARQUIVOS_ANCORADOS, NIVEIS, linhagensDaTarefa, noEscopo } = require(\"./catraca-normativa.js\");", linhaInteira: true },
  { id: "mecanismo-tarefas-chamada-quorum", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/tarefas.js", texto: "exigirQuorumNivel3(root, id, current.events, previous, status, atorEfetivo);", linhaInteira: true },
];

// Invariante de contagem. Apagar entradas da lista sem baixar esta constante reprova; baixar
// a constante e uma edicao deste arquivo, que e nivel 3 e paga o quorum mais caro. Codigo nao
// faz mais do que isso, e a entrega diz isso por escrito.
const ANCORAS_MINIMAS = 28;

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
  "escalada-ao-dono.md §1": { arquivo: "research/governanca/protocolos/escalada-ao-dono.md", titulo: "## 1. O que é do dono, e a lista é fechada" },
  "DEC-009 §5": { arquivo: "research/governanca/DEC-009-diretrizes-primarias.md", titulo: "## 5. O risco que isto abre, e por que este documento NÃO o resolve" },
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
const EXCECOES_MARCADOR = [
  {
    id: "dec009-5-hipotese-diretriz-3",
    arquivo: "research/governanca/DEC-009-diretrizes-primarias.md",
    janela: "DEC-009 §5",
    marcador: "revogad",
    trecho: "a diretriz 3 estaria revogada no mesmo ato em que foi registrada",
    motivo: "hipótese contrafactual, não anulação: a frase ARGUMENTA por que a resposta ao risco não pode ser do dono. O verbo está no futuro do pretérito ('estaria'), e nada em §5 perde força por causa dela. Removê-la seria apagar o raciocínio que sustenta a própria §5.",
    data: "2026-09-09",
  },
];

// T-177, conserto 4 do achado 1. Duas invariantes sobre a própria lista, para que rebaixar as
// âncoras a tokens inócuos deixe de passar: tamanho mínimo por âncora (a menor de hoje tem 26
// caracteres normalizados) e digest do conteúdo da lista, repetido no arquivo de teste — que
// também é nível 3. Rebaixar as âncoras passa a exigir dois arquivos, e é esse o preço.
const TAMANHO_MINIMO_ANCORA = 24;
const ANCORAS_SHA256 = "c445653ccfa7194e7243874db6868ddc95f21625ea997ab5247fd68466241df2";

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
function linhagemDe(rotulo) {
  const r = String(rotulo || "").trim().toLowerCase().replace(/^sub-/, "");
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

function linhagensDaTarefa(projectRoot, id, opcoes = {}) {
  const dir = path.join(projectRoot, "research", "tarefas", id, "eventos");
  const rotulos = new Set();
  const papeis = {};
  const registrar = (ator, anterior, destino) => {
    const papel = transicaoComPapel(anterior, destino);
    if (opcoes.comPapel && !papel) return;
    rotulos.add(String(ator).trim());
    if (papel) (papeis[papel] = papeis[papel] || new Set()).add(linhagemDe(ator));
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
  const linhagens = new Set([...rotulos].map(linhagemDe));
  return { rotulos: [...rotulos].sort(), linhagens: [...linhagens].sort(), papeis: Object.fromEntries(Object.entries(papeis).map(([k, v]) => [k, [...v].sort()])) };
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

function conferir(projectRoot) {
  const faltando = [];
  if (!noEscopo(projectRoot)) return { ok: true, faltando, conferidas: 0, escopo: "fora" };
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
  return { ok: faltando.length === 0, faltando, conferidas: ANCORAS.length };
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

module.exports = { ANCORAS, ANCORAS_MINIMAS, ANCORAS_SHA256, ARQUIVOS_ANCORADOS, ARQUIVOS_N3, EXCECOES_MARCADOR, JANELAS, MARCADORES_ANULACAO, NIVEIS, TAMANHO_MINIMO_ANCORA, conferir, conferirCatraca, digestoDasAncoras, janelaDe, linhagemDe, linhagensDaTarefa, marcadoresNaJanela, noEscopo, normalizar, semAcentos, transicaoComPapel };

## research/governanca/PAPEIS.md

---
id: research.governanca.papeis.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-09-09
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
final, publicacao, escrita em `legacy/` e veto — a qualquer momento, sem justificar.

**A alteracao de governanca protegida saiu desta lista em 2026-09-08.** `DEC-009` §4
derrubou o item 1 da lista fechada de `research/governanca/protocolos/escalada-ao-dono.md`
§1 — o item que chamava *governanca protegida* `AGENTS.md`, `README.md`, as `DEC-*`, os
papeis e os protocolos —, e essa superficie passou a ser editavel pelo fluxo, pelo papel
competente, com o rito de qualquer entrega. **Isso nao afrouxa nada.** `DEC-010` decidiu que
o quorum escala com o nivel da norma e `T-176` entregou o esquema: **nivel 3** para
`AGENTS.md`, `escalada-ao-dono.md` §1 e `DEC-009` — tres linhagens independentes mais a
catraca de `research/ferramentas/catraca-normativa.js`, cobrada por `validar.js` —, e
**nivel 2** para o resto de `research/governanca/`, **esta secao 7 inclusive**. Enfraquecer
qualquer das quatro condicoes de `AGENTS.md` §2.5, remover os itens 3, 4 ou 5 da lista
fechada ou apagar a §5 de `DEC-009` continua sendo a falha que `DEC-009` §10 manda reverter
como primeira providencia. Medido as `12:21:58Z` de 2026-09-09 UTC: `T-176` esta
`resultado_entregue`, **nao `concluida`**, e `OP-681` esta `em_tarefa` — o esquema ja reprova
em codigo, mas ainda nao passou por parecer de merito e conformidade.

E `legacy/` acima e o texto literal do item 2: o diretorio **nao existe desde `329f324e`**
(2026-08-26), e `DEC-009` §6 registra que o item perdeu o referente sem ser estendido aos
sucessores nem retirado deles.

O destino das oportunidades da fila e decisao do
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
- durante o piloto de frente cientifica (`DEC-008`, dono, 2026-09-08), pode ser servido so
  depois da etapa elegivel da frente admitida; quando servido, drena ate o zero do mesmo jeito;
- fecha cada item por uma de duas portas — `resolver`, quando o conserto coube na rodada, ou
  `promover`, quando a leitura mostrou que precisa de julgamento de outro papel;
- instancia subagentes quando a fila e grande, respondendo ele proprio por cada ato;
- registra a mudanca no `.log.md` do arquivo que mudou, com o motivo real.

### Nunca faz

- julgar merito — item que pede decidir se um resultado se sustenta, promove;
- mudar norma — `AGENTS.md`, `DEC-*`, papeis e protocolos deixaram de ser do dono
  (`DEC-009` §4), mas alterar norma paga o quorum graduado de `DEC-010`/`T-176` (nivel 3 ou
  2, tres atores nos dois), e uma rodada de zeladoria e ator unico; item cujo conserto muda
  norma **sempre** promove (`papeis/zelador.md` §5);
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

## research/governanca/papeis/agente-cientifico.md

---
id: research.papel.agente-cientifico.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-09-15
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
atualizado_em: 2026-09-09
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

10. **Oportunidade de origem** — se a tarefa nasceu de uma **e chegou a `concluida`**, mova-a
    com `oportunidades.js sem-desfecho --id OP-NNN --tarefa T-NNN --papel <voce> --motivo ...`,
    ou registre por que não — e o lugar de registrar se escreve **antes** da transição
    terminal, como diz o parágrafo *"ou registre por que não"* abaixo. É o único item que se
    cumpre **depois** de aceitar, e **nada o cobra**: nenhuma ferramenta recusa e nenhum
    validador acusa quem o pula. A medida é a da §6 de `DEC-007` — varredura futura, atrás de
    oportunidade de origem parada em `em_tarefa` com a tarefa já `concluida`.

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

E é por isso que o **item 10** é seu: a oportunidade que virou tarefa entra em `em_tarefa`
sozinha e não sai sozinha: até você concluir, não há saída — depois que você conclui, não há
ninguém olhando para o par. Você é o último. Não fechar deixa a oportunidade dizendo
`em_tarefa` para a triagem seguinte, que é afirmação falsa, não pendência.

```
node research/ferramentas/oportunidades.js sem-desfecho --id OP-NNN --tarefa T-NNN \
  --papel <voce> --motivo "<o que a tarefa respondeu, e por que isso nao resolve a OP>"
```

O comando escreve o estado e a linha de histórico no mesmo ato, e a ordem é **transicionar
primeiro, mover depois**: ele recusa enquanto a tarefa não estiver `concluida`. Trata uma
aresta só, `em_tarefa → sem_desfecho`, e recusa qualquer outro estado de origem.

**"Ou registre por que não" é parte do dever, e não escape.** O lugar de escrever é o
`--reason` da transição `em_conformidade → concluida`, e a frase entra nele **antes** de você
emitir a transição. Não há segundo lugar: emitido, o evento é imutável
(`estado_documental: final`) e `eventos/` e `tarefa.md` são as duas isenções de `.log.md` da
lista fechada de `research/governanca/protocolos/historico-de-arquivo.md` §1 — a tarefa não tem
histórico à parte para receber a frase depois. "Transicionar primeiro" governa o **ato** de
mover a oportunidade, não a redação: qual dos dois casos vale já se sabe ao revisar. Há dois
casos legítimos de não mover:

- **a tarefa não nasceu de oportunidade.** Escreva isso no `--reason` antes de transicionar; o
  silêncio não distingue "não havia" de "esqueci";
- **a oportunidade foi resolvida.** Então o rótulo certo não é este: use
  `oportunidades.js encerrar`, que exige apontar o artefato resolvedor. `sem_desfecho` afirma
  que nada resolveu, e afirmar isso sobre item resolvido é errar o registro na direção oposta.
  Este caso tem destino aberto depois da transição: `encerrar` grava no histórico da própria
  oportunidade, que continua escrevível.

Dois limites, e nenhum dos dois se contorna aqui:

- **tarefa `falhou` ou `cancelada` — o comando recusa, e a recusa está certa.** `DEC-006` §6b
  respondeu a faixa `concluida` e deixou as outras duas em aberto, porque afirmam coisas
  diferentes: falha por critério de morte é resposta, falha com oportunidade nova é achado que
  voltou para a fila, e cancelada não respondeu nada. Estender por analogia seria norma nova, e
  norma nova não se faz aqui dentro. Não porque norma seja do dono — `DEC-009` §4 derrubou o
  item 1 da lista fechada de `escalada-ao-dono.md` §1 e a norma passou a ser editável pelo
  fluxo —, mas porque editar norma exige o **rito inteiro** (tarefa com critério de morte,
  parecer de mérito do `revisor-critico`, conformidade e registro) e o **quórum do nível da
  norma**, que `DEC-010` decidiu e `T-176` desenhou: nível 2 para o protocolo de oportunidades
  e o resto de `research/governanca/`, nível 3 para `AGENTS.md`, `escalada-ao-dono.md` §1 e
  `DEC-009`. Você, sozinho dentro de um parecer, é ator único: não é esse rito, e menos ainda
  esse quórum. Registre e siga — e, se o caso merecer a extensão, ela sai por oportunidade,
  não por analogia aqui. (`T-176` estava `resultado_entregue` e não `concluida` às `12:21:58Z`
  de 2026-09-09 UTC; até concluir, o limite vale pelo motivo mais forte: ator único.);
- **o nome `sem_desfecho` é proposta ao dono, não decisão selada** (`DEC-006` §3, que preserva
  o "ex." do texto dele). Se o dono selar outro, a troca é substituição literal — o dever e a
  aresta não mudam com ela.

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

## research/migracao/propriedade.md

---
id: research.migracao.propriedade.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-31
---

# Manifesto Canonico de Propriedade

**Autor intelectual:** Guilherme Farias Lima

Esta tabela e a unica fonte operacional para a propriedade de entidades durante a
migracao. Uma entidade so pode ocupar uma fase aprovada:
`legado`, `preparada`, `validada` ou `migrada`. Nenhuma fase paralela transfere autoridade:
projeção do legado e encerramento de consumidor são estados da infraestrutura, não da entidade.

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

## O limite do baseline: nada anterior a 14/jul/2026 e recuperavel do git

Medido (`OP-210`): o commit inicial do repositorio, `91101954` ("Commit inicial: baseline
versionado do projeto primos"), e datado de **14/jul/2026** e a propria mensagem declara a
causa — `.git` estava vazio/corrompido e `brain.db` a 0 bytes antes dele. `git log --follow`
sobre qualquer arquivo de `legacy/labs_archive/` (hoje `fontes-legadas/labs/...`) para no
maximo nesse commit: nao existe, e nao pode existir, historico de versao anterior a ele.

Isso importa porque celulas do `REGISTRY.md` datam evidencia por dia (`14/mai`, `24/mai`) —
datas **anteriores** ao baseline. Confirmado em `complexity_analysis.js` e
`pattern_search.js` de `ramsey_paley_clique/src/` (evidencia citada por `C-076`, `C-078` e
`C-081`, datada de 24/mai): o `git log --follow` dos dois para exatamente no commit inicial,
sem edicao entre ele e hoje. **O repositorio nao pode provar nem refutar que o conteudo de
24/mai era o mesmo que o do baseline** — a hipotese rival barata ("uma versao anterior media
outra coisa e foi editada antes de 14/jul") nao e excluivel por nenhum artefato aqui.

Quem datar um artefato de `legacy/`/`fontes-legadas/` a uma data anterior a 14/jul/2026 esta
**inferindo a partir do texto do artefato e do proprio REGISTRY**, nao lendo historico de
versao — o git nao tem o que mostrar antes daquele dia. Isso nao invalida a data citada; move
a carga de prova para fora do controle de versao.

| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |
|---|---|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | obsidian | research/linhagens/src/SRC-BRAIN-REGISTRY.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-25T00:00:00-03:00 |
| SRC-BRAIN-STATE | obsidian | research/linhagens/src/SRC-BRAIN-STATE.md | preparada | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | 2026-08-25T00:00:00-03:00 |
| SRC-BRAIN-RETRACTIONS | obsidian | research/linhagens/src/SRC-BRAIN-RETRACTIONS.md | preparada | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | 2026-08-25T00:00:00-03:00 |
| SRC-BRAIN-ROADMAP | obsidian | research/linhagens/src/SRC-BRAIN-ROADMAP.md | preparada | fontes-legadas/brain/ROADMAP.md | bd7f1a0a6b8a38e0fd5e0fa797930a054febcb3cfee695a7c3edd0987cb8aa52 | 2026-08-25T00:00:00-03:00 |
| CTB-ANALISE-CUN | obsidian | research/linhagens/ctb/CTB-analise-asintotica-cun.md | validada | fontes-legadas/labs/crivo_tensorial_bridge/analise_asintotica_cun.md | 700b63095a8cd624f109fef9ff916632cef41b4a5fa4778a26903825b7ed16bf | 2026-08-10T00:00:00-03:00 |
| CTB-RELATORIO-C035 | obsidian | research/linhagens/ctb/CTB-relatorio-r3-c035.md | validada | fontes-legadas/labs/crivo_tensorial_bridge/crivo_tensorial_bridge_log_beta.md | 38b9cfd0ad0060cc9c3d97c42b333e31a94c166580501b9c0f90ae64b1404f36 | 2026-08-10T00:00:00-03:00 |
| CTB-VERIFICACAO-CUN | obsidian | research/linhagens/ctb/CTB-verificacao-cun-assintotica.md | validada | fontes-legadas/labs/crivo_tensorial_bridge/VERIFICACAO_CUN_ASSINTOTICA_2026-06-01.md | 2bab6b2fd57fb3729768cb67ba09e16f2b408035d72bfe76451ff552a8e91e31 | 2026-08-10T00:00:00-03:00 |
| CTB-N-001 | obsidian | research/linhagens/ctb/CTB-N-001.md | validada | fontes-legadas/labs/crivo_tensorial_bridge/pesquisa/lab/notas/N-001-cun-enunciavel-omega-fiorilli-martin.md | 952ba265285144401a63e425b83eb360f5e65081e1d7eec765bcba6f8f28e994 | 2026-08-10T00:00:00-03:00 |
| CTB-P-001 | obsidian | research/linhagens/ctb/CTB-P-001.md | validada | fontes-legadas/labs/crivo_tensorial_bridge/pesquisa/propostas/CTB-P-001-v-hat-tende-a-O1-nao-a-ln-q.md | 14b803aaf28255e85147f8cddd84fe835c743b463929f69a5f9e8b64149f7364 | 2026-08-10T00:00:00-03:00 |
| IPR-COMPILADO-LITERATURA | obsidian | research/linhagens/ipr/IPR-compilado-literatura.md | validada | fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/compilado_literatura.md | 646498084c282ef2597ae7e5d7a99c5230649ac7c6ffe3a139adba7c59c94213 | 2026-08-10T00:00:00-03:00 |
| IPR-H5-INDEXACAO-COMBINADIC-CLIQUES | obsidian | research/linhagens/ipr/IPR-h5-indexacao-combinadic-cliques.md | validada | fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5_indexacao_combinadic_cliques.md | 5af7c48bc3397569dd0fde5f665382a34765ad6515939e044a193b3ff83c9362 | 2026-08-10T00:00:00-03:00 |
| IPR-H5B-NULL-GRAU-PRESERVADO-BETA | obsidian | research/linhagens/ipr/IPR-h5b-null-grau-preservado-beta.md | validada | fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5b_null_grau_preservado_beta.md | 7593e6b015bacd2eacfb9fd5db0216afc5a8b5d404c7234e65909c43ca188535 | 2026-08-10T00:00:00-03:00 |
| IPR-H5C-PRESSAO-EXCLUSAO-COLAPSO-BETA | obsidian | research/linhagens/ipr/IPR-h5c-pressao-exclusao-colapso-beta.md | validada | fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5c_pressao_exclusao_colapso_beta.md | 4ad88922ee7e74512a6f709259bcc08809fb0589b5a9addb3adb898631ece884 | 2026-08-10T00:00:00-03:00 |
| IPR-H5D-DEFICIT-LIMITE-PONTUAL-BETA | obsidian | research/linhagens/ipr/IPR-h5d-deficit-limite-pontual-beta.md | validada | fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5d_deficit_limite_pontual_beta.md | 6077470120a83c46f0a48f2e2fbbd462ad444c890bed98b89e0702b316fae258 | 2026-08-10T00:00:00-03:00 |
| IPR-H5E-BETA-MODEL-CORE-BETA | obsidian | research/linhagens/ipr/IPR-h5e-beta-model-core-beta.md | validada | fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5e_beta_model_core_beta.md | 33d31d259d9a8ba462d6c0ff8443693f3724720fd62fd129d900145701444397 | 2026-08-10T00:00:00-03:00 |
| IPR-H5F-COLAPSO-GRAFONICO-BETA | obsidian | research/linhagens/ipr/IPR-h5f-colapso-grafonico-beta.md | validada | fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5f_colapso_grafonico_beta.md | a3baad6e80fd32a5f5dd5f29b1b972f5beb70c4186a62c3cdf3a0e7839a974d3 | 2026-08-10T00:00:00-03:00 |
| IPR-H5G-PALEY-DISCRIMINANTE-BETA | obsidian | research/linhagens/ipr/IPR-h5g-paley-discriminante-beta.md | validada | fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5g_paley_discriminante_beta.md | 3cbb3cf47c8e214dd7f5bd858782972defe14eaeb18a3e56f7693a7f9692efe3 | 2026-08-10T00:00:00-03:00 |
| IPR-LOG-PESQUISA | obsidian | research/linhagens/ipr/IPR-log-pesquisa.md | validada | fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/LOG_PESQUISA.md | 9ebdc33000b23c436d3ab69444a3506b20b2a361196d5800adf9aa74e0a6be1c | 2026-08-10T00:00:00-03:00 |
| IPR-N-001 | obsidian | research/linhagens/ipr/IPR-N-001.md | validada | fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-001-k4-duas-familias-delta4.md | 877e228c9b549fea01593b11e799a19f1a98b8db9308cc51d3ebb5c1c2be599a | 2026-08-10T00:00:00-03:00 |
| IPR-N-002 | obsidian | research/linhagens/ipr/IPR-N-002.md | validada | fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-002-controle-de-mistura-k5-e-segundo-null.md | 8dd2010e8db8332de0c8e09481e001ac5a2a5cdde49ff30a5b016d97864e2bca | 2026-08-10T00:00:00-03:00 |
| IPR-N-003 | obsidian | research/linhagens/ipr/IPR-N-003.md | validada | fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-003-celula-vazia-do-D001-e-segundo-null-do-TCG.md | 086ff9b75c6a0883022ceeedb279dc940a95eb2092b8117a33af7c01e48f8287 | 2026-08-10T00:00:00-03:00 |
| IPR-N-004 | obsidian | research/linhagens/ipr/IPR-N-004.md | validada | fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-004-calibracao-do-zero-e-celula-do-D001-por-construcao.md | c22da698ca4b1fa70188b5119af6fa8061485159257e3721f22fa63481061ecb | 2026-08-10T00:00:00-03:00 |
| IPR-N-005 | obsidian | research/linhagens/ipr/IPR-N-005.md | validada | fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-005-triagem-tcg-randomizar-aritmetica.md | be598e7032a3fb078b2cdb34f7a74cecdb93ac2d2fb327666fea00777b7df095 | 2026-08-10T00:00:00-03:00 |
| IPR-N-006 | obsidian | research/linhagens/ipr/IPR-N-006.md | validada | fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-006-desconfundir-ensemble-F-degrau-M.md | 2504610546f038fcffae46c993160e6b3caf92218d9a62b713987b630ff471fd | 2026-08-10T00:00:00-03:00 |
| IPR-N-007 | obsidian | research/linhagens/ipr/IPR-N-007.md | validada | fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-007-teto-de-literatura-do-denominador-arestas-proibidas.md | 8bca63653627c8243a943378cb13fbd34a1b6df90aa7940c9d20568d5d058c81 | 2026-08-10T00:00:00-03:00 |
| IPR-N-008 | obsidian | research/linhagens/ipr/IPR-N-008.md | validada | fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-008-portao-de-literatura-e-alvo-de-mistura-convergido.md | fd8525b045791244b31ab578e69a0ba92927dcc49610b2e2d91a1f6c3a1787e0 | 2026-08-10T00:00:00-03:00 |
| IPR-PP-001 | obsidian | research/linhagens/ipr/IPR-PP-001.md | validada | fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/PP-001-pre-parecer-esboco-ipr-p-002.md | 6c161c29e2701070c29d85ba401943395ca33bf0087d573283d99b449dedc838 | 2026-08-10T00:00:00-03:00 |
| IPR-PRIMOS-RAMSEY-INEVITABILIDADE-ESTRUTURAL | obsidian | research/linhagens/ipr/IPR-primos-ramsey-inevitabilidade-estrutural.md | validada | fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/primos_ramsey_inevitabilidade_estrutural.md | 77ec4de11c9e2923945b059825f20d4d7fe4fa3a12bd5a3c4792dc81d2f79923 | 2026-08-10T00:00:00-03:00 |
| IPR-EXP02 | obsidian | research/linhagens/ipr/IPR-exp02.md | validada | fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp02_tcg_vs_random_20seeds_resultado.md | 1589c77e0539947de05d799b0f5c115f89ba329e17cdb2ea9151c917dd8213ca | 2026-08-10T00:00:00-03:00 |
| IPR-EXP03 | obsidian | research/linhagens/ipr/IPR-exp03.md | validada | fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp03_euler_product_dk_resultado.md | c3b14c3976a606933464b6b924f98e9470a4d8819b3a0dfabeae76126e42a649 | 2026-08-10T00:00:00-03:00 |
| IPR-EXP04 | obsidian | research/linhagens/ipr/IPR-exp04.md | validada | fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp04_null_grau_preservado_resultado.md | efbe0b49d1f1de41ab6ef841f5556e76e4f622079d37ec5885544bd490ec636b | 2026-08-10T00:00:00-03:00 |
| IPR-EXP05 | obsidian | research/linhagens/ipr/IPR-exp05.md | validada | fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp05_pressao_exclusao_resultado.md | e45d1f0077398add2db46a6686c41c56f5067baff1a90a483ebcf0614e760fa9 | 2026-08-10T00:00:00-03:00 |
| IPR-EXP06 | obsidian | research/linhagens/ipr/IPR-exp06.md | validada | fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp06_deficit_triangulos_resultado.md | dc5145216f748780220ad8c18d218843c7fcf46e9850ffd2d06813568a1ca9e5 | 2026-08-10T00:00:00-03:00 |
| IPR-EXP06B | obsidian | research/linhagens/ipr/IPR-exp06b.md | validada | fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp06b_configmodel_denso_resultado.md | fc229ce0951a035ea7b285e79980be9f5bd67f1990530e50f8e09cef163f573f | 2026-08-10T00:00:00-03:00 |
| IPR-EXP07 | obsidian | research/linhagens/ipr/IPR-exp07.md | validada | fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp07_beta_model_core_resultado.md | 7790f03f257c6372bef8646087fa3427869dc51ac301c9afdc187935bd13f92c | 2026-08-10T00:00:00-03:00 |
| IPR-EXP08 | obsidian | research/linhagens/ipr/IPR-exp08.md | validada | fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp08_colapso_grafonico_resultado.md | b694f006fecf42b3b27c0a09e3802d49d1da02c94d5c8047eba91f89a94f6ef1 | 2026-08-10T00:00:00-03:00 |
| IPR-EXP09 | obsidian | research/linhagens/ipr/IPR-exp09.md | validada | fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp09_paley_discriminante_resultado.md | bb7742ee458672c57b8dcb69bc95e40a7e6462fb15201ea65688489b01c06188 | 2026-08-10T00:00:00-03:00 |
| MER-N-001 | obsidian | research/linhagens/mer/MER-N-001.md | validada | fontes-legadas/labs/mertens_oscilacao_segunda_ordem/pesquisa/lab/notas/N-001-residuo-segunda-ordem.md | 7ef129ee494cd966d09c98520b1286c1c564c8d83afb89f0db870d67bf0659d7 | 2026-08-10T00:00:00-03:00 |
| MER-N-002 | obsidian | research/linhagens/mer/MER-N-002.md | validada | fontes-legadas/labs/mertens_oscilacao_segunda_ordem/pesquisa/lab/notas/N-002-oscilacao-e-erro-de-contagem.md | 4eb3a5e2949ed6c299032db5688bc60b712741f631a09a3a3a9791509c6bb912 | 2026-08-10T00:00:00-03:00 |
| MER-P-001 | obsidian | research/linhagens/mer/MER-P-001.md | validada | fontes-legadas/labs/mertens_oscilacao_segunda_ordem/pesquisa/propostas/P-001-expoente-residuo-absoluto.md | 1eface13430b25edb9697b920ce99441b3eb91a266d51f0f88f3a5c7dc74a2b8 | 2026-08-10T00:00:00-03:00 |
| MER-P-002 | obsidian | research/linhagens/mer/MER-P-002.md | validada | fontes-legadas/labs/mertens_oscilacao_segunda_ordem/pesquisa/propostas/P-002-expoente-residuo-absoluto-revisada.md | 4c5856b93018b2e2d19664ca69dab5c9d4ce00c60e2a465670ab854fe5d01bb3 | 2026-08-10T00:00:00-03:00 |
| MER-P-003 | obsidian | research/linhagens/mer/MER-P-003.md | validada | fontes-legadas/labs/mertens_oscilacao_segunda_ordem/pesquisa/propostas/P-003-erro-de-contagem-carrega-a-oscilacao.md | 9b123c3c1537fdd76eb8a3597cdb8abbb2f4c3590f735b0a45c80e6e144ea81b | 2026-08-10T00:00:00-03:00 |
| MER-P-004 | obsidian | research/linhagens/mer/MER-P-004.md | validada | fontes-legadas/labs/mertens_oscilacao_segunda_ordem/pesquisa/propostas/P-004-erro-de-contagem-aninhado.md | 196f8c94b070f4748ba209ec9640070b2c040d5da47b552ea010635c14b90500 | 2026-08-10T00:00:00-03:00 |
| MER-VEREDITO-P-004-2026-07-26T01-12-03-054Z | obsidian | research/linhagens/mer/MER-veredito-p-004-2026-07-26t01-12-03-054z.md | validada | fontes-legadas/labs/mertens_oscilacao_segunda_ordem/pesquisa/vereditos/veredito-P-004-2026-07-26T01-12-03-054Z.md | 1db2b43f0688eab7bb3213a9549bca3cd6e042d3146704f24064cd160678f562 | 2026-08-10T00:00:00-03:00 |
| C-106 | obsidian | research/evidencias/brain/C-106/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:16.612Z |
| C-001 | obsidian | research/evidencias/brain/C-001/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:53.032Z |
| C-002 | obsidian | research/evidencias/brain/C-002/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:53.167Z |
| C-003 | obsidian | research/evidencias/brain/C-003/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:53.314Z |
| C-004 | obsidian | research/evidencias/brain/C-004/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:53.459Z |
| C-010 | obsidian | research/evidencias/brain/C-010/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:53.567Z |
| C-011 | obsidian | research/evidencias/brain/C-011/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:53.711Z |
| C-014 | obsidian | research/evidencias/brain/C-014/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:53.872Z |
| C-015 | obsidian | research/evidencias/brain/C-015/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:54.000Z |
| C-016 | obsidian | research/evidencias/brain/C-016/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:54.143Z |
| C-017 | obsidian | research/evidencias/brain/C-017/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:54.297Z |
| C-018 | obsidian | research/evidencias/brain/C-018/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:54.454Z |
| C-019 | obsidian | research/evidencias/brain/C-019/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:54.606Z |
| C-107 | obsidian | research/evidencias/brain/C-107/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:54.753Z |
| C-108 | obsidian | research/evidencias/brain/C-108/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:54.861Z |
| C-021 | obsidian | research/evidencias/brain/C-021/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:54.969Z |
| C-074 | obsidian | research/evidencias/brain/C-074/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:55.107Z |
| C-075 | obsidian | research/evidencias/brain/C-075/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:55.247Z |
| C-076 | obsidian | research/evidencias/brain/C-076/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:55.369Z |
| C-077 | obsidian | research/evidencias/brain/C-077/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:55.512Z |
| C-078 | obsidian | research/evidencias/brain/C-078/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:55.650Z |
| C-079 | obsidian | research/evidencias/brain/C-079/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:55.796Z |
| C-080 | obsidian | research/evidencias/brain/C-080/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T02:37:55.914Z |
| C-081 | obsidian | research/evidencias/brain/C-081/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:21.361Z |
| C-082 | obsidian | research/evidencias/brain/C-082/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:21.517Z |
| C-084 | obsidian | research/evidencias/brain/C-084/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:21.660Z |
| C-085 | obsidian | research/evidencias/brain/C-085/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:21.873Z |
| C-086 | obsidian | research/evidencias/brain/C-086/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:22.009Z |
| C-087 | obsidian | research/evidencias/brain/C-087/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:22.138Z |
| C-088 | obsidian | research/evidencias/brain/C-088/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:22.261Z |
| C-089 | obsidian | research/evidencias/brain/C-089/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:22.357Z |
| C-095 | obsidian | research/evidencias/brain/C-095/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:22.475Z |
| C-096 | obsidian | research/evidencias/brain/C-096/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:22.588Z |
| C-097 | obsidian | research/evidencias/brain/C-097/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:22.706Z |
| C-098 | obsidian | research/evidencias/brain/C-098/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:22.833Z |
| C-099 | obsidian | research/evidencias/brain/C-099/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:22.958Z |
| C-030 | obsidian | research/evidencias/brain/C-030/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:23.062Z |
| C-031 | obsidian | research/evidencias/brain/C-031/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:23.178Z |
| C-032 | obsidian | research/evidencias/brain/C-032/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:23.311Z |
| C-033 | obsidian | research/evidencias/brain/C-033/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:23.473Z |
| C-034 | obsidian | research/evidencias/brain/C-034/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:23.628Z |
| C-109 | obsidian | research/evidencias/brain/C-109/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:23.767Z |
| C-110 | obsidian | research/evidencias/brain/C-110/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:23.906Z |
| C-111 | obsidian | research/evidencias/brain/C-111/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:24.051Z |
| C-040 | obsidian | research/evidencias/brain/C-040/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:24.188Z |
| C-041 | obsidian | research/evidencias/brain/C-041/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:24.317Z |
| C-042 | obsidian | research/evidencias/brain/C-042/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T03:11:24.430Z |
| C-045 | obsidian | research/evidencias/brain/C-045/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:49.160Z |
| C-046 | obsidian | research/evidencias/brain/C-046/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:49.407Z |
| C-050 | obsidian | research/evidencias/brain/C-050/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:49.592Z |
| C-051 | obsidian | research/evidencias/brain/C-051/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:49.768Z |
| C-060 | obsidian | research/evidencias/brain/C-060/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:49.892Z |
| C-061 | obsidian | research/evidencias/brain/C-061/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:50.041Z |
| C-062 | obsidian | research/evidencias/brain/C-062/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:50.174Z |
| C-063 | obsidian | research/evidencias/brain/C-063/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:50.310Z |
| C-064 | obsidian | research/evidencias/brain/C-064/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:50.450Z |
| C-065 | obsidian | research/evidencias/brain/C-065/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:50.590Z |
| C-066 | obsidian | research/evidencias/brain/C-066/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:50.737Z |
| C-067 | obsidian | research/evidencias/brain/C-067/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:50.879Z |
| C-068 | obsidian | research/evidencias/brain/C-068/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:51.025Z |
| C-069 | obsidian | research/evidencias/brain/C-069/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:51.163Z |
| C-070 | obsidian | research/evidencias/brain/C-070/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:51.328Z |
| C-071 | obsidian | research/evidencias/brain/C-071/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:51.457Z |
| C-072 | obsidian | research/evidencias/brain/C-072/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:51.597Z |
| C-073 | obsidian | research/evidencias/brain/C-073/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:51.742Z |
| C-090 | obsidian | research/evidencias/brain/C-090/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:51.897Z |
| C-091 | obsidian | research/evidencias/brain/C-091/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:52.042Z |
| C-100 | obsidian | research/evidencias/brain/C-100/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:52.187Z |
| C-101 | obsidian | research/evidencias/brain/C-101/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:52.331Z |
| C-105 | obsidian | research/evidencias/brain/C-105/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T14:41:52.476Z |
| R-01 | obsidian | research/evidencias/brain/R-01/retratacao.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T22:05:24.112Z |
| R-02 | obsidian | research/evidencias/brain/R-02/retratacao.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T22:05:24.241Z |
| R-03 | obsidian | research/evidencias/brain/R-03/retratacao.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T22:05:24.382Z |
| R-04 | obsidian | research/evidencias/brain/R-04/retratacao.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T22:05:24.544Z |
| R-05 | obsidian | research/evidencias/brain/R-05/retratacao.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T22:05:24.689Z |
| R-06 | obsidian | research/evidencias/brain/R-06/retratacao.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T22:05:24.818Z |
| R-07 | obsidian | research/evidencias/brain/R-07/retratacao.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T22:05:24.965Z |
| R-11 | obsidian | research/evidencias/brain/R-11/retratacao.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T22:05:25.115Z |
| R-08 | obsidian | research/evidencias/brain/R-08/retratacao.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T22:05:25.254Z |
| R-09 | obsidian | research/evidencias/brain/R-09/retratacao.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T22:05:25.386Z |
| R-10 | obsidian | research/evidencias/brain/R-10/retratacao.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T22:05:25.495Z |
| R-12 | obsidian | research/evidencias/brain/R-12/retratacao.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T22:05:25.648Z |
| R-13 | obsidian | research/evidencias/brain/R-13/retratacao.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-08-11T22:05:25.782Z |
| PSQ-C-021-ISOMORFISMO-CRIVO-CLIQUE | obsidian | research/linhagens/psq/PSQ-c-021-isomorfismo-crivo-clique.md | validada | fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/C-021_isomorfismo_crivo_clique.md | db298e8951ea1927490a696db362ae51ba6a8d3b576e8135952c1ad69f58d7cf | 2026-08-11T00:00:00-03:00 |
| PSQ-COMPLEXIDADE-NP-BACIAS-CRT-RESUMO | obsidian | research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md | validada | fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md | fe498dd27f33be3caf4e1e4a2efd6d5576e0209423a290dfeef9bd894f20d789 | 2026-08-11T00:00:00-03:00 |
| PSQ-17-FATOS | obsidian | research/linhagens/psq/PSQ-17-fatos.md | validada | fontes-legadas/brain/pesquisas/ponte_mat_cs/17_fatos.md | 3cc43c39321e417d3d94fb01d348676ec84fcc81dfd5b57b8be636c481eca3c1 | 2026-08-11T00:00:00-03:00 |
| PSQ-PONTE-MAT-CS-README | obsidian | research/linhagens/psq/PSQ-ponte-mat-cs-readme.md | validada | fontes-legadas/brain/pesquisas/ponte_mat_cs/README.md | ef6376cadaa0bdd5dcb65dc4fcbef9b67cc2b8f08b2b07ec36bc54e9a9021dac | 2026-08-11T00:00:00-03:00 |
| PSQ-PONTE-MAT-CS-RESUMO | obsidian | research/linhagens/psq/PSQ-ponte-mat-cs-resumo.md | validada | fontes-legadas/brain/pesquisas/ponte_mat_cs/RESUMO.md | 4a2d10944d349863e4cb3f7dba7b59c83f7dd28660738123b6861b68c18c02a1 | 2026-08-11T00:00:00-03:00 |
| PSQ-PONTE-MAT-CS-CONEXAO-CRAMER-CRT | obsidian | research/linhagens/psq/PSQ-ponte-mat-cs-conexao-cramer-crt.md | validada | fontes-legadas/brain/pesquisas/ponte_mat_cs/conexao_cramer_crt.md | 8ebe4f4746f60f0f7f2a616a5da42230f9b20804c3f57675f5889b9db0db4282 | 2026-08-11T00:00:00-03:00 |
| PSQ-CONSERVACAO-JULIA-PRIMORIAL | obsidian | research/linhagens/psq/PSQ-conservacao-julia-primorial.md | validada | fontes-legadas/brain/pesquisas/ponte_mat_cs/conservacao_julia_primorial.md | 0b366d23767811606bd93edebda7ef88c8f6351cac22f8cef498bd0c77a0ffeb | 2026-08-11T00:00:00-03:00 |
| PSQ-JULIA-SQUAREFREE | obsidian | research/linhagens/psq/PSQ-julia-squarefree.md | validada | fontes-legadas/brain/pesquisas/ponte_mat_cs/julia_squarefree.md | 7c2813ea0ba367ec951e9c405b961e3d6343eaf803e1757018d2b1c23d952a74 | 2026-08-11T00:00:00-03:00 |
| PSQ-MEDIDA-ZERO | obsidian | research/linhagens/psq/PSQ-medida-zero.md | validada | fontes-legadas/brain/pesquisas/ponte_mat_cs/medida_zero.md | 2339e90cff6360780b73e1ede4e9e2a64fda90f2f757b8f450c9bd08818123f2 | 2026-08-11T00:00:00-03:00 |
| PSQ-ANALISE-GAP-CIRCULARIDADE-COMPLETA-2026-05-15 | obsidian | research/linhagens/psq/PSQ-analise-gap-circularidade-completa-2026-05-15.md | validada | fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/analise_gap_circularidade_completa_2026-05-15.md | 426a044999905f21ae9d65dc823383e82a7ea089984fcd3f01e057eefe6a6407 | 2026-08-11T00:00:00-03:00 |
| PSQ-DESCOBERTA-PISO-PI2-2026-05-15 | obsidian | research/linhagens/psq/PSQ-descoberta-piso-pi2-2026-05-15.md | validada | fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/descoberta_piso_pi2_2026-05-15.md | 358a5d28e6a7a3fe9906b171e837ab92b697e9e43fdf0474deadf3487df8bf99 | 2026-08-11T00:00:00-03:00 |
| PSQ-PROVA-CONSERVACAO-UNINORM | obsidian | research/linhagens/psq/PSQ-prova-conservacao-uninorm.md | validada | fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/prova_conservacao_uninorm.md | 11e0158e6c02123b6661b73fece82dec9af4465971604213505fdf9af89d149b | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-CRUZAMENTO | obsidian | research/linhagens/psq/PSQ-resultado-cruzamento.md | validada | fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_cruzamento.md | 05aa7b851b0d132917812a6bbb0d5b4acee4d1fc0a1ea187701d3f266c7b77a5 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-FASE1-DECOMPOSICAO | obsidian | research/linhagens/psq/PSQ-resultado-fase1-decomposicao.md | validada | fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_fase1_decomposicao.md | aae0cdd9d7978084d3a856b79e984f37b2a1a35ea16a4cf849ed07545d719d39 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-FASE3-BOUND | obsidian | research/linhagens/psq/PSQ-resultado-fase3-bound.md | validada | fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_fase3_bound.md | 658e275d34b8d40960a09bc722834921f43e85baafbf203f6dd946b7c5247417 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-FIT-ASSINTOTICO | obsidian | research/linhagens/psq/PSQ-resultado-fit-assintotico.md | validada | fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_fit_assintotico.md | 4ae2b5b07f96929ff1975a74b6590ba4c42e1d8dd422523442a49d8fc93ae0ee | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-FRENTE-C-EXPLICITA | obsidian | research/linhagens/psq/PSQ-resultado-frente-c-explicita.md | validada | fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_frente_c_explicita.md | 8c6a2c35479e1aaa15d9413c1e74f9e92e575d971c3f563fd7e3711dcabaa12d | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-PERSPECTIVAS-NOVAS | obsidian | research/linhagens/psq/PSQ-resultado-perspectivas-novas.md | validada | fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_perspectivas_novas.md | 42ecf404faaba074d48c1a5fb8388aa7df4f28beecfaf22d70cba9be097e7725 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-PNT-FITA | obsidian | research/linhagens/psq/PSQ-resultado-pnt-fita.md | validada | fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_pnt_fita.md | ef06339f5449b90ac1f1b02fdeaa24348e24db98286f649974c41a37dda28953 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-PONTE | obsidian | research/linhagens/psq/PSQ-resultado-ponte.md | validada | fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_ponte.md | 782853eed8cab5ee9f040d838d40c54f3f9a81b3ca2d5356d8ab4081795668f3 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-RODA-VS-CORRELACAO | obsidian | research/linhagens/psq/PSQ-resultado-roda-vs-correlacao.md | validada | fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_roda_vs_correlacao.md | 6030453fe9c69a2c3de0b419fb93b2b6d455e0f838865dea5fa212fc07a61f26 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-SONDA-RH | obsidian | research/linhagens/psq/PSQ-resultado-sonda-rh.md | validada | fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh.md | ee0fbe5d9744f850748f2220230bd2c3cf908bc643336619e8b01d7c3008c3a6 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-SONDA-RH-1E11 | obsidian | research/linhagens/psq/PSQ-resultado-sonda-rh-1e11.md | validada | fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_1e11.md | a5f638a553bc630713d738e244cbece40e6626b16fcd81444466066cec252a5c | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-SONDA-RH-1E18 | obsidian | research/linhagens/psq/PSQ-resultado-sonda-rh-1e18.md | validada | fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_1e18.md | 4f6282fa24baa00cf7b1337f747b6f9457cb78dfcab09fc939b807049076d2d6 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-SONDA-RH-JANELA | obsidian | research/linhagens/psq/PSQ-resultado-sonda-rh-janela.md | validada | fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_janela.md | 746576c1e5c903b69f48807260641a35d5456a909b448ab1e3afc6204f3364a7 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-SONDA-RH-STREAM | obsidian | research/linhagens/psq/PSQ-resultado-sonda-rh-stream.md | validada | fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_stream.md | e952180cbc40eef61e7151d189db45d8422b702158474dc641e6a153fa7ea9f3 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-SONDA-RH-ULTRA | obsidian | research/linhagens/psq/PSQ-resultado-sonda-rh-ultra.md | validada | fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_ultra.md | e0c3e7723d381056c2747b8fd4780e7381067cf456b9fbcd7ea3afa8583130eb | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-VALIDADOR-MASSIVO | obsidian | research/linhagens/psq/PSQ-resultado-validador-massivo.md | validada | fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_validador_massivo.md | 5d543f7d5b985e19ff83b01cce7a66ae80701c15719fe3f395d9c827b63eb3d8 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-VARIANCIA-CRT-GAP-2026-05-15 | obsidian | research/linhagens/psq/PSQ-resultado-variancia-crt-gap-2026-05-15.md | validada | fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_variancia_crt_gap_2026-05-15.md | 67d44812fce7f24696e8a003be16ee8e85fa17dcfb64f0921e936132cc11aca3 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-ZQ4-MERTENS | obsidian | research/linhagens/psq/PSQ-resultado-zq4-mertens.md | validada | fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_zq4_mertens.md | 7e73915006a8738b4c1a29d243633b341fdb75fc37d3927a5785a194728215ca | 2026-08-11T00:00:00-03:00 |
| PSQ-REVISAO-COMPLETA | obsidian | research/linhagens/psq/PSQ-revisao-completa.md | validada | fontes-legadas/brain/pesquisas/ponte_mat_cs/revisao_completa.md | bb822e0a540fce3283736cff7e21424b62407e3c50ca1378aefb7b4ebdf3f834 | 2026-08-11T00:00:00-03:00 |
| PSQ-ROADMAP-RH | obsidian | research/linhagens/psq/PSQ-roadmap-rh.md | validada | fontes-legadas/brain/pesquisas/ponte_mat_cs/roadmap_rh.md | 386b6655ab416f2c116cc7e9d7e25f263c84ca309001c8b64eded316768e8cd9 | 2026-08-11T00:00:00-03:00 |
| PSQ-FITA-BINARIA-OBJETO-FUNDAMENTAL-V1 | obsidian | research/linhagens/psq/PSQ-fita-binaria-objeto-fundamental-v1.md | validada | fontes-legadas/brain/pesquisas/ponte_mat_cs/teoria/fita_binaria_objeto_fundamental_v1.md | 6a6ad3184aab0acc3c70dd353c0c63a8247bf497f602233b657a56ecd81b01e2 | 2026-08-11T00:00:00-03:00 |
| PSQ-COMPILADO-DESCOBERTAS | obsidian | research/linhagens/psq/PSQ-compilado-descobertas.md | validada | fontes-legadas/brain/pesquisas/primos_curva_eliptica/COMPILADO_DESCOBERTAS.md | 642c80fedc9b7af5e436340db6019b832f4ba739f145d5263e0e7c689d3ac841 | 2026-08-11T00:00:00-03:00 |
| PSQ-CONSOLIDADO-FASE7-SCHOOF | obsidian | research/linhagens/psq/PSQ-consolidado-fase7-schoof.md | validada | fontes-legadas/brain/pesquisas/primos_curva_eliptica/CONSOLIDADO_FASE7_SCHOOF.md | 55ca0a202e68e01a4f39b4919e58fced50ce7677a7782caa13df881745060767 | 2026-08-11T00:00:00-03:00 |
| PSQ-PREPRINT-SCHOOF-M2 | obsidian | research/linhagens/psq/PSQ-preprint-schoof-m2.md | validada | fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md | 1cb0139d06fa6aad65565262851fd03428db5a42f83925e00e4cd4b072a69bb6 | 2026-08-11T00:00:00-03:00 |
| PSQ-R3-MOTOR-CM-E-ZEROS-SECP256K1 | obsidian | research/linhagens/psq/PSQ-r3-motor-cm-e-zeros-secp256k1.md | validada | fontes-legadas/brain/pesquisas/primos_curva_eliptica/R3_MOTOR_CM_E_ZEROS_SECP256K1.md | 28bdb24b8435de08052dbe91b9da9da18589f2439653a67b536edb8ba2ba2a49 | 2026-08-11T00:00:00-03:00 |
| PSQ-R3-REVIEW | obsidian | research/linhagens/psq/PSQ-r3-review.md | validada | fontes-legadas/brain/pesquisas/primos_curva_eliptica/R3_REVIEW.md | 47ccf9ec23eb8a44a5a645fcd065a711d44ef910cc74028c1306a754dcbb48e6 | 2026-08-11T00:00:00-03:00 |
| PSQ-R3-ZEROS-LE-12528A1 | obsidian | research/linhagens/psq/PSQ-r3-zeros-le-12528a1.md | validada | fontes-legadas/brain/pesquisas/primos_curva_eliptica/R3_ZEROS_LE_12528a1.md | fe29a7802258657a77ac93662557b84a3096d041e646c4bb4e9fa0b917e62d35 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADOS | obsidian | research/linhagens/psq/PSQ-resultados.md | validada | fontes-legadas/brain/pesquisas/primos_curva_eliptica/RESULTADOS.md | faeb7f914b21deb82d0286245ff5ca43770c58d4e1761660a2c447b7a0665a4a | 2026-08-11T00:00:00-03:00 |
| PSQ-PRIMOS-CURVA-ELIPTICA-RESUMO | obsidian | research/linhagens/psq/PSQ-primos-curva-eliptica-resumo.md | validada | fontes-legadas/brain/pesquisas/primos_curva_eliptica/RESUMO.md | 6fef54fa1efe7ceb9daa8eb19f396152a72f2ba6819d166b3d76308fc3a4fa88 | 2026-08-11T00:00:00-03:00 |
| PSQ-SINTESE-E-PROXIMOS-PASSOS | obsidian | research/linhagens/psq/PSQ-sintese-e-proximos-passos.md | validada | fontes-legadas/brain/pesquisas/primos_curva_eliptica/SINTESE_E_PROXIMOS_PASSOS.md | 84c2fd9e2e2cd0a40cd9969a63ae3ca06b84d446d1b728f1ec3609e39a0efc36 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADOS-M2-EC-2026-05-14 | obsidian | research/linhagens/psq/PSQ-resultados-m2-ec-2026-05-14.md | validada | fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md | 3bcd27e773f61a61513d76a78b0ad639e151c5a6ae16daa219c0739edc8fd9c8 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADOS-M2-EC-2026-05-16 | obsidian | research/linhagens/psq/PSQ-resultados-m2-ec-2026-05-16.md | validada | fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md | 26ed0e49ac92aa1729288bbd3170e08abdc93c188f5ec87a511ca18715a4d2ae | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADOS-M2-EC-LOGDETREND-2026-05-17 | obsidian | research/linhagens/psq/PSQ-resultados-m2-ec-logdetrend-2026-05-17.md | validada | fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_2026-05-17.md | d0eaecbc0d3ef217b76c504c9edc4b7449298f9b0f2440013981a95a9eb2e3d3 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADOS-M2-EC-LOGDETREND-V2-2026-05-17 | obsidian | research/linhagens/psq/PSQ-resultados-m2-ec-logdetrend-v2-2026-05-17.md | validada | fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_v2_2026-05-17.md | a05e0051a470d48a2ed6c5e44b0b6802a0500fad8fe10caa23a03d6fe16eda1a | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADOS-NP-CM-TRANSITION-2026-05-15 | obsidian | research/linhagens/psq/PSQ-resultados-np-cm-transition-2026-05-15.md | validada | fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md | 39a031f72f649c7a8d992218ab21f67f3b10d08b077c78e4b2bb58a78f553390 | 2026-08-11T00:00:00-03:00 |
| PSQ-ZEROS-LE-HIPOTESE | obsidian | research/linhagens/psq/PSQ-zeros-le-hipotese.md | validada | fontes-legadas/brain/pesquisas/primos_curva_eliptica/zeros_LE_hipotese.md | 3cc961fec1f8b28d1fa5a10b15bbdce0fa2c7ff5b715f30b5bf30beee4cfed0d | 2026-08-11T00:00:00-03:00 |
| PSQ-18-COBERTURA-MODULAR | obsidian | research/linhagens/psq/PSQ-18-cobertura-modular.md | validada | fontes-legadas/brain/pesquisas/primos_gaps/18_cobertura_modular.md | 80ee209d50a9df540e050a7b7db25ce1cd109ca07521571a2d19a9c75d5bc6fb | 2026-08-11T00:00:00-03:00 |
| PSQ-BACIAS-COMPOSTAS-INDUZIDAS-POR-CRT | obsidian | research/linhagens/psq/PSQ-bacias-compostas-induzidas-por-crt.md | validada | fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md | 23e2fc7e02fe2197d5d0a0109b5dbdb03339aa484dee23129947206b666b2336 | 2026-08-11T00:00:00-03:00 |
| PSQ-PRIMOS-GAPS-RESUMO | obsidian | research/linhagens/psq/PSQ-primos-gaps-resumo.md | validada | fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md | 587bb66fe93ba780fc6ebce3ac48f44487867f49763a99bd43c983136a1bf53e | 2026-08-11T00:00:00-03:00 |
| PSQ-PRIMOS-GAPS-CONEXAO-CRAMER-CRT | obsidian | research/linhagens/psq/PSQ-primos-gaps-conexao-cramer-crt.md | validada | fontes-legadas/brain/pesquisas/primos_gaps/conexao_cramer_crt.md | bf77b9593619e4d02683a5f8087c19b088bd7c5ec867b668b008cbc916d48afd | 2026-08-11T00:00:00-03:00 |
| PSQ-LOG-PESQUISA | obsidian | research/linhagens/psq/PSQ-log-pesquisa.md | validada | fontes-legadas/brain/pesquisas/teoria_rh/LOG_PESQUISA.md | f762d212eb0ad8cb1f6f069b15504d364b52a4736e28f530af2ffee48fc30e37 | 2026-08-11T00:00:00-03:00 |
| PSQ-TEORIA-RH-RESUMO | obsidian | research/linhagens/psq/PSQ-teoria-rh-resumo.md | validada | fontes-legadas/brain/pesquisas/teoria_rh/RESUMO.md | 4254576d7225857d0f4533ef8e403c8680cf88cf91632bfd76dc89a842cbb7f5 | 2026-08-11T00:00:00-03:00 |
| PSQ-APLICACOES-ELEVACAO-FRACCIONAL | obsidian | research/linhagens/psq/PSQ-aplicacoes-elevacao-fraccional.md | validada | fontes-legadas/brain/pesquisas/teoria_rh/aplicacoes_elevacao_fraccional.md | 7bb15f1ea6b18d5c57bfa64db36e84fd7ebf29e0cc22194a0a05ca452a35d498 | 2026-08-11T00:00:00-03:00 |
| PSQ-ARTIGO-FINAL-PRIMORIAL-DILATION | obsidian | research/linhagens/psq/PSQ-artigo-final-primorial-dilation.md | validada | fontes-legadas/brain/pesquisas/teoria_rh/artigo_final_primorial_dilation.md | c56f85112d0464ff9459ad18da35da5118e254485bbc476cae33a44b0bc7bbc9 | 2026-08-11T00:00:00-03:00 |
| PSQ-COMPILADO-RESULTADOS-TEORIA-RH-2026-05-15 | obsidian | research/linhagens/psq/PSQ-compilado-resultados-teoria-rh-2026-05-15.md | validada | fontes-legadas/brain/pesquisas/teoria_rh/compilado_resultados_teoria_rh_2026-05-15.md | c13bf897bd0dacb0c77fc7b7ba13489cc64cdb9bbb50554a39263ce46ed2f5ca | 2026-08-11T00:00:00-03:00 |
| PSQ-CONEXAO-ZETA2-ELEVACAO | obsidian | research/linhagens/psq/PSQ-conexao-zeta2-elevacao.md | validada | fontes-legadas/brain/pesquisas/teoria_rh/conexao_zeta2_elevacao.md | 1c6133afd363e55ba8bc2f92cb9d932e1ae11832cca938a46353f3f4745a91a9 | 2026-08-11T00:00:00-03:00 |
| PSQ-ELEVACAO-FRACCIONAL-SELBERG | obsidian | research/linhagens/psq/PSQ-elevacao-fraccional-selberg.md | validada | fontes-legadas/brain/pesquisas/teoria_rh/elevacao_fraccional_selberg.md | f6f67def82fd64475ab00222fe6972096b6442b19bdd6418cff9aa8edbc83e35 | 2026-08-11T00:00:00-03:00 |
| PSQ-PROVA-CK-OK | obsidian | research/linhagens/psq/PSQ-prova-ck-ok.md | validada | fontes-legadas/brain/pesquisas/teoria_rh/prova_Ck_Ok.md | d483311883ff8517e5be98e1f53c81362b6fdb208e82263e5f26568cf3df6bff | 2026-08-11T00:00:00-03:00 |
| PSQ-RH-C-K-SERIE | obsidian | research/linhagens/psq/PSQ-rh-c-k-serie.md | validada | fontes-legadas/brain/pesquisas/teoria_rh/rh_C_k_serie.md | e0b649aca83dd8d091864584680bd31e310d63dfef9509eac8e9ce10f97254cf | 2026-08-11T00:00:00-03:00 |
| PSQ-RH-CONSTANTE-DEBRUIJN-NEWMAN | obsidian | research/linhagens/psq/PSQ-rh-constante-debruijn-newman.md | validada | fontes-legadas/brain/pesquisas/teoria_rh/rh_constante_debruijn_newman.md | 0054ac8bb0198b50c76d306732f6304ab1e0b65a427b4f1265012e3582fd71be | 2026-08-11T00:00:00-03:00 |
| PSQ-RH-ELEVACAO-FRACCIONAL-FASES | obsidian | research/linhagens/psq/PSQ-rh-elevacao-fraccional-fases.md | validada | fontes-legadas/brain/pesquisas/teoria_rh/rh_elevacao_fraccional_fases.md | 40584140b5c3327e3f1f0ab3c87b6de192888407ada8f3989d787cbbb458b506 | 2026-08-11T00:00:00-03:00 |
| PSQ-RH-LARGE-SIEVE-TENSORIAL | obsidian | research/linhagens/psq/PSQ-rh-large-sieve-tensorial.md | validada | fontes-legadas/brain/pesquisas/teoria_rh/rh_large_sieve_tensorial.md | 7f70c7c58c4410e179196c93a05639a9ea8c66ae2063b3c9e744e4b6a0f35f87 | 2026-08-11T00:00:00-03:00 |
| PSQ-RH-PONTO-CRITICO-FORMAL | obsidian | research/linhagens/psq/PSQ-rh-ponto-critico-formal.md | validada | fontes-legadas/brain/pesquisas/teoria_rh/rh_ponto_critico_formal.md | 1e2162414dbab540d1fd980880699afeb9d972ea1ff52b193a902e612ce3ec5f | 2026-08-11T00:00:00-03:00 |
| PSQ-RH-QUANTUM-PRIMORIAL-CIRCUIT | obsidian | research/linhagens/psq/PSQ-rh-quantum-primorial-circuit.md | validada | fontes-legadas/brain/pesquisas/teoria_rh/rh_quantum_primorial_circuit.md | a2f6137033455adcff0be3fbb76979e3fcd09df97f4790e895ed332c0084c492 | 2026-08-11T00:00:00-03:00 |
| PSQ-RH-TERMOMETRO-ESPECTRAL | obsidian | research/linhagens/psq/PSQ-rh-termometro-espectral.md | validada | fontes-legadas/brain/pesquisas/teoria_rh/rh_termometro_espectral.md | 09fc51ac24d54c458622c67b5379a637d38fa45a3d43f90462575ffa428ee823 | 2026-08-11T00:00:00-03:00 |
| PSQ-RH-TRACE-SELBERG-OPERADOR | obsidian | research/linhagens/psq/PSQ-rh-trace-selberg-operador.md | validada | fontes-legadas/brain/pesquisas/teoria_rh/rh_trace_selberg_operador.md | cba590684803091a3f9b3a333b136481a715d5ad478f6fe7c29aa030fb3daf75 | 2026-08-11T00:00:00-03:00 |
| PSQ-RH-VALORES-SUPERIORES-ZETA | obsidian | research/linhagens/psq/PSQ-rh-valores-superiores-zeta.md | validada | fontes-legadas/brain/pesquisas/teoria_rh/rh_valores_superiores_zeta.md | 3925b20f788ab29e5bff975fc3e28b5a97868f8fd9eb40d4e803f081d5593aa4 | 2026-08-11T00:00:00-03:00 |
| PSQ-SPRINT1-RESULTADOS-VERIFICACAO | obsidian | research/linhagens/psq/PSQ-sprint1-resultados-verificacao.md | validada | fontes-legadas/brain/pesquisas/teoria_rh/sprint1_resultados_verificacao.md | 657f54fde6dc91e7a6e4391b8999accf5add239e44bf191d4b001d8e921d8585 | 2026-08-11T00:00:00-03:00 |
| PSQ-TEORIA-FORTE-ELEVACAO-FRACCIONAL | obsidian | research/linhagens/psq/PSQ-teoria-forte-elevacao-fraccional.md | validada | fontes-legadas/brain/pesquisas/teoria_rh/teoria_forte_elevacao_fraccional.md | f8ce18a66b3ca10c20d9b6cf4eae98e3904a77ecec9626e20b46e739999c59d5 | 2026-08-11T00:00:00-03:00 |
| PSQ-UNIFORMIDADE-ELLIOTT-HALBERSTAM | obsidian | research/linhagens/psq/PSQ-uniformidade-elliott-halberstam.md | validada | fontes-legadas/brain/pesquisas/teoria_rh/uniformidade_elliott_halberstam.md | 7a987a0eb5429886a7072563f822a0a2b4f29ba0ccc7213ead75fd0be680276e | 2026-08-11T00:00:00-03:00 |
| PSQ-UNIFORMIDADE-TENSORIAL-VAUGHAN-README | obsidian | research/linhagens/psq/PSQ-uniformidade-tensorial-vaughan-readme.md | validada | fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/README.md | a5eafb0f1509a3b22996a81b9d36c3c4fd1620be7c6e5083250ff5d4247dd3a6 | 2026-08-11T00:00:00-03:00 |
| PSQ-UNIFORMIDADE-TENSORIAL-VAUGHAN-RESUMO | obsidian | research/linhagens/psq/PSQ-uniformidade-tensorial-vaughan-resumo.md | validada | fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/RESUMO.md | a8ddd85e8a7f0a1a279a23fb5f7f95f15c2336f2ee4000d99aa3f33666f06dcb | 2026-08-11T00:00:00-03:00 |
| PSQ-PROVA-QUARTO-MOMENTO-2026-05-14 | obsidian | research/linhagens/psq/PSQ-prova-quarto-momento-2026-05-14.md | validada | fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/prova_quarto_momento_2026-05-14.md | 1810d46bed122b53fb5d481234eba3989aa1d8800eeb51f2410a1d2dd181ca15 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-4-CAMINHOS-PROVA-CK | obsidian | research/linhagens/psq/PSQ-resultado-4-caminhos-prova-ck.md | validada | fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_4_caminhos_prova_Ck.md | 4f7a5f6c59936ddb9d96ad2b93796ec6392da1ffbd9e239d155f9c62e4207d19 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-CLT-GAUSSIANIDADE | obsidian | research/linhagens/psq/PSQ-resultado-clt-gaussianidade.md | validada | fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_CLT_gaussianidade.md | 93ca24a73059840c6917f8ed39c6e94740b8c46fb4124ad84ece42b885258824 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-CAMINHO-HIBRIDO | obsidian | research/linhagens/psq/PSQ-resultado-caminho-hibrido.md | validada | fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_caminho_hibrido.md | 583fd9c169a130fe3de200cb37c2ba745a160623c4a02bad474dca18548f800f | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-CANCELAMENTO-FULL-DFT | obsidian | research/linhagens/psq/PSQ-resultado-cancelamento-full-dft.md | validada | fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_cancelamento_full_dft.md | 0654439eaf15fc610ccdeb377786091730fbc0b00a556e3926eda7fbd0d60b2a | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-CK-K11-ESTABILIDADE | obsidian | research/linhagens/psq/PSQ-resultado-ck-k11-estabilidade.md | validada | fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_ck_k11_estabilidade.md | 3ae0f925b268a3fe93f260419198b1ec78c91666157fdf91126c6eb658180590 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-CONEXAO-TEORIA | obsidian | research/linhagens/psq/PSQ-resultado-conexao-teoria.md | validada | fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_conexao_teoria.md | f357ee20c5e4ef92ecabf01db9b982c328f188fe0d10c6b7d3b769e588b2658c | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-DISTRIBUICAO-EXPONENCIAL | obsidian | research/linhagens/psq/PSQ-resultado-distribuicao-exponencial.md | validada | fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_distribuicao_exponencial.md | e8a370654b9bfd0680914a65035998fe9b37d6bb77704f0a0e63df77169515e3 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-INTERFERENCIA-DESTRUTIVA | obsidian | research/linhagens/psq/PSQ-resultado-interferencia-destrutiva.md | validada | fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_interferencia_destrutiva.md | 1aa991db173b6cae1d6ec7e2a054d8c28ed8a752c477f9e675d92151a9504ef8 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-LARGE-SIEVE-GRANVILLE | obsidian | research/linhagens/psq/PSQ-resultado-large-sieve-granville.md | validada | fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_large_sieve_granville.md | 58b6944b3e2c543b0855587f9312685db8ba971d1cb0097348a799952d239099 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-PROVA-RHO-NEGATIVO | obsidian | research/linhagens/psq/PSQ-resultado-prova-rho-negativo.md | validada | fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_prova_rho_negativo.md | a24398c441f8e8faa4b482345659b3a6df7fad276fb828101b5ae9c1af389b64 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-QUARTO-MOMENTO-CLT | obsidian | research/linhagens/psq/PSQ-resultado-quarto-momento-clt.md | validada | fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_quarto_momento_CLT.md | fffd6ff921420ceb4b426764951e1459f46578afdc1fef0f1b28e42d1784db17 | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-SOMAS-CARACTERES-CK | obsidian | research/linhagens/psq/PSQ-resultado-somas-caracteres-ck.md | validada | fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_somas_caracteres_ck.md | 326079aa41853806a366173af669594cd037224bf3c2ae0aa0cdebdedcd63cdf | 2026-08-11T00:00:00-03:00 |
| PSQ-RESULTADO-VAUGHAN-DECOMP | obsidian | research/linhagens/psq/PSQ-resultado-vaughan-decomp.md | validada | fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_vaughan_decomp.md | 5b2273aba1fd8c4a67930295c938fcf79dd1b3746244f4e9b2e1d0e9b0cc899c | 2026-08-11T00:00:00-03:00 |
| PSQ-PROVA-RHO-NEGATIVO | obsidian | research/linhagens/psq/PSQ-prova-rho-negativo.md | validada | fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/teoria/prova_rho_negativo.md | e1f572d86d64817219b46863f688c84cace6d1d94905609af04fffb89fd87472 | 2026-08-11T00:00:00-03:00 |
| PSQ-TEOREMA-CANCELAMENTO-CRUZADO | obsidian | research/linhagens/psq/PSQ-teorema-cancelamento-cruzado.md | validada | fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/teoria/teorema_cancelamento_cruzado.md | f3622c8203ce9935593ff2c68ab5a3b0ef3c1f0a40cf1f6a6f77bbf994929c09 | 2026-08-11T00:00:00-03:00 |
| SHD-ORGANIZACAO-TEORIAS-V2 | obsidian | research/linhagens/shd/SHD-organizacao-teorias-v2.md | validada | fontes-legadas/brain/shared/teorias/organizacao_teorias_v2.md | ecbe84677406e64b4d5d59c2648aa484eab16b24a422b108f4050cd2f9c34c34 | 2026-08-11T00:00:00-03:00 |
| SHD-RESUMO | obsidian | research/linhagens/shd/SHD-resumo.md | validada | fontes-legadas/brain/shared/teorias/RESUMO.md | ea6afe1273c7e44dc98b5dd47ed2b31c0863239549794d90a80956a08812e02a | 2026-08-11T00:00:00-03:00 |
| SHD-CONTRIBUICOES-ORIGINAIS-V1 | obsidian | research/linhagens/shd/SHD-contribuicoes-originais-v1.md | validada | fontes-legadas/brain/shared/teorias/contribuicoes_originais_v1.md | fefd8dadbd8ac7ced3a32ada2dbad07cb392ce8606b57418dd9d9cae6255c0ab | 2026-08-11T00:00:00-03:00 |
| SHD-COMPILACAO-TODOS-ACHADOS | obsidian | research/linhagens/shd/SHD-compilacao-todos-achados.md | validada | fontes-legadas/brain/shared/teorias/compilacao_todos_achados.md | ae138d760e089090180d6b6ae54042b1556ed6f5f06569511065c2e2245720f1 | 2026-08-11T00:00:00-03:00 |
| SHD-ALGORITMO-GERACAO-LINEAR-PRIMOS | obsidian | research/linhagens/shd/SHD-algoritmo-geracao-linear-primos.md | validada | fontes-legadas/brain/shared/teorias/algoritmo_geracao_linear_primos.md | 40e3e43188ca6d98c129f4ec97b40a3722195d30c73c36c8167e3b377d1d9503 | 2026-08-11T00:00:00-03:00 |
| SHD-ALGORITMO-SEM-DIVISAO | obsidian | research/linhagens/shd/SHD-algoritmo-sem-divisao.md | validada | fontes-legadas/brain/shared/teorias/algoritmo_sem_divisao.md | 5c794a6a88ef326457388c17cbb15883b3cca73db57ada4d2733c319d7009029 | 2026-08-11T00:00:00-03:00 |
| SHD-ARVORE-GENEALOGICA-11 | obsidian | research/linhagens/shd/SHD-arvore-genealogica-11.md | validada | fontes-legadas/brain/shared/teorias/arvore_genealogica_11.md | 18f0904501ded07c8a2e3231d3649297d6fe169a3c57880d3885fe8f61cac029 | 2026-08-11T00:00:00-03:00 |
| SHD-BINOMIO-PRIMORIAL | obsidian | research/linhagens/shd/SHD-binomio-primorial.md | validada | fontes-legadas/brain/shared/teorias/binomio_primorial.md | 01ddf55b838d9068686b0da6b9b2199fce90e3bd8965c8178a847490e30df9a5 | 2026-08-11T00:00:00-03:00 |
| SHD-DOMINIOS-PRIMORIAIS-V2 | obsidian | research/linhagens/shd/SHD-dominios-primoriais-v2.md | validada | fontes-legadas/brain/shared/teorias/dominios_primoriais_v2.md | 5fa7c076068f29a81667a35efba11144edeb14dd8739a7b828729769c3e9d10e | 2026-08-11T00:00:00-03:00 |
| SHD-DNA-PRIMORIAL-TABELA4-V2 | obsidian | research/linhagens/shd/SHD-dna-primorial-tabela4-v2.md | validada | fontes-legadas/brain/shared/teorias/dna_primorial_tabela4_v2.md | c5bde4a0ab60a6229d92229740beb4e089209fb228f28aac77cae7b049236931 | 2026-08-11T00:00:00-03:00 |
| SHD-SERIE-GEOMETRICA-PRIMORIAL-V3 | obsidian | research/linhagens/shd/SHD-serie-geometrica-primorial-v3.md | validada | fontes-legadas/brain/shared/teorias/serie_geometrica_primorial_v3.md | 1778b94a2c91630f4e776b2c5f6d12f63099af0737bb9242f7af4ad5a9bceaf5 | 2026-08-11T00:00:00-03:00 |
| SHD-FITA-BINARIA-OBJETO-FUNDAMENTAL-V1 | obsidian | research/linhagens/shd/SHD-fita-binaria-objeto-fundamental-v1.md | validada | fontes-legadas/brain/shared/teorias/fita_binaria_objeto_fundamental_v1.md | 6a6ad3184aab0acc3c70dd353c0c63a8247bf497f602233b657a56ecd81b01e2 | 2026-08-11T00:00:00-03:00 |
| SHD-DUALIDADE-INTEIROS-PRIMOS | obsidian | research/linhagens/shd/SHD-dualidade-inteiros-primos.md | validada | fontes-legadas/brain/shared/teorias/dualidade_inteiros_primos.md | 714ade3537e17f9b44f0301e0b1fa1d66acdeb7db45e98c032e9c9ed6c1cbfbe | 2026-08-11T00:00:00-03:00 |
| SHD-DUAS-FORCAS-PADRAO-N | obsidian | research/linhagens/shd/SHD-duas-forcas-padrao-n.md | validada | fontes-legadas/brain/shared/teorias/duas_forcas_padrao_N.md | 9c68134c125b3ed2cbcc9292e14dee284fd23a0600a86002475b28ebdb462da5 | 2026-08-11T00:00:00-03:00 |
| SHD-EXTRAPOLACOES-RESULTADOS | obsidian | research/linhagens/shd/SHD-extrapolacoes-resultados.md | validada | fontes-legadas/brain/shared/teorias/extrapolacoes_resultados.md | 69f8259501e0f95f6b0fa48a96fc348d3856fde88ff3631450efa70e1e788de5 | 2026-08-11T00:00:00-03:00 |
| SHD-FATORACAO-SISTEMA-BOOLEANO-GF2 | obsidian | research/linhagens/shd/SHD-fatoracao-sistema-booleano-gf2.md | validada | fontes-legadas/brain/shared/teorias/fatoracao_sistema_booleano_gf2.md | 0b6a725f95a1e0e26ca4ee0082db570172c2514760abcda4ccbf2d1c15e62688 | 2026-08-11T00:00:00-03:00 |
| SHD-FORMULA-CONEXAO-PRIMOS | obsidian | research/linhagens/shd/SHD-formula-conexao-primos.md | validada | fontes-legadas/brain/shared/teorias/formula_conexao_primos.md | b0aaeea76141d2a96add08fc45602d8d41477e5316191cfdf6a7df60931a6c8c | 2026-08-11T00:00:00-03:00 |
| SHD-FORMULA-PARA-PRIMOS | obsidian | research/linhagens/shd/SHD-formula-para-primos.md | validada | fontes-legadas/brain/shared/teorias/formula_para_primos.md | 4f0dd513187421f39fcde6524dc0eb2d3c79e22bc0bff69adbe9c682caf5cdd6 | 2026-08-11T00:00:00-03:00 |
| SHD-FORMULAS-BASES-PRIMORIAIS | obsidian | research/linhagens/shd/SHD-formulas-bases-primoriais.md | validada | fontes-legadas/brain/shared/teorias/formulas_bases_primoriais.md | 64f4cf3342ee512cebc8d774cbe7e572105a11f2fe3dd7f188c6bec3a4fa9c82 | 2026-08-11T00:00:00-03:00 |
| SHD-IMPLICACOES-TEORIA-PRIMOS | obsidian | research/linhagens/shd/SHD-implicacoes-teoria-primos.md | validada | fontes-legadas/brain/shared/teorias/implicacoes_teoria_primos.md | 91b166ce846fb0b60c9cb674698122f34ff0113b164aa0831d557eb02098c9dc | 2026-08-11T00:00:00-03:00 |
| SHD-LEGENDRE-ANOMALY | obsidian | research/linhagens/shd/SHD-legendre-anomaly.md | validada | fontes-legadas/brain/shared/teorias/legendre_anomaly.md | e91877bc3312243c326323730b5eb0441bb7ae901f6c1a7efc8be0cd1a7bcc57 | 2026-08-11T00:00:00-03:00 |
| SHD-LICOES-GNFS-MATRIOSKA | obsidian | research/linhagens/shd/SHD-licoes-gnfs-matrioska.md | validada | fontes-legadas/brain/shared/teorias/licoes_gnfs_matrioska.md | a2744bad540264904d09240a313f50701bd05f0f47209e92a48793c93e0ddac5 | 2026-08-11T00:00:00-03:00 |
| SHD-PREDICAO-SPF-CRT | obsidian | research/linhagens/shd/SHD-predicao-spf-crt.md | validada | fontes-legadas/brain/shared/teorias/predicao_spf_crt.md | f377f5b05288850ed808c18a3cdf827d43598990f91c204781bf2730834f0ae7 | 2026-08-11T00:00:00-03:00 |
| SHD-QUADRADOS-PRIMORIAL | obsidian | research/linhagens/shd/SHD-quadrados-primorial.md | validada | fontes-legadas/brain/shared/teorias/quadrados_primorial.md | a8b9bd657359df02fa68966306285ab4e12c6c0700bf036bd34c492613b2c398 | 2026-08-11T00:00:00-03:00 |
| SHD-SISTEMA-COORDENADAS-PRIMORIAL | obsidian | research/linhagens/shd/SHD-sistema-coordenadas-primorial.md | validada | fontes-legadas/brain/shared/teorias/sistema_coordenadas_primorial.md | c3223bf3dbac32f212ab717fff77ee7e6347fd8a09713335bac7e6cd1a8f8723 | 2026-08-11T00:00:00-03:00 |
| SHD-SPOKE-BIT-ORIGINAL | obsidian | research/linhagens/shd/SHD-spoke-bit-original.md | validada | fontes-legadas/brain/shared/teorias/spoke_bit_original.md | b299a03fc8d9655b03879f33c9ccadc33effeced2e441496f1d15a978c9084b3 | 2026-08-11T00:00:00-03:00 |
| SHD-VALIDACAO-PRIMORIAL-FOURIER | obsidian | research/linhagens/shd/SHD-validacao-primorial-fourier.md | validada | fontes-legadas/brain/shared/teorias/validacao_primorial_fourier.md | 21b520e5383ffaca5de14f4218be0c96d475f24da7256f0133bbbb011c99bc40 | 2026-08-11T00:00:00-03:00 |
| SHD-VERIFICACOES-ZETA-COMPLETAS | obsidian | research/linhagens/shd/SHD-verificacoes-zeta-completas.md | validada | fontes-legadas/brain/shared/teorias/verificacoes_zeta_completas.md | 64f25e8d01e094c3fc29f38d11a2c6a72441635a272ba1028e42a9c8a23d8026 | 2026-08-11T00:00:00-03:00 |
| SHD-BASE-DE-TUDO-HARMONICA-PRIMOS | obsidian | research/linhagens/shd/SHD-base-de-tudo-harmonica-primos.md | validada | fontes-legadas/brain/shared/teorias/legado/fundamentos/base_de_tudo_harmonica_primos.md | bfd97496a219c9b69ebc0dafc9c2fe5820682bff9d6e301f2e1f02a8869abbcf | 2026-08-11T00:00:00-03:00 |
| SHD-ODOMETRO-SEGMENTADO | obsidian | research/linhagens/shd/SHD-odometro-segmentado.md | validada | fontes-legadas/brain/shared/algoritmos/odometro_segmentado.md | 78a3e13b43078436074955716d88b6a57285d6777ce661b682257f460eaccf6e | 2026-08-11T00:00:00-03:00 |
| SHD-DIAGNOSTICO-CASCATA | obsidian | research/linhagens/shd/SHD-diagnostico-cascata.md | validada | fontes-legadas/brain/shared/algoritmos/em_validacao_2/diagnostico_cascata.md | c80e583ccd28e63d56b73e7f5d2c75a8d5a2ae3387ae7752dfbc71ccf6402681 | 2026-08-11T00:00:00-03:00 |
| SHD-AVALANCHE-ANALITICA-EXPLICACAO | obsidian | research/linhagens/shd/SHD-avalanche-analitica-explicacao.md | validada | fontes-legadas/brain/shared/algoritmos/em_validacao_3/avalanche_analitica_explicacao.md | f5efefb2715fce512e86559346eb4f4d065398b27488ff56872b181e1d41b198 | 2026-08-11T00:00:00-03:00 |
| SHD-A004080-NUMEROS-HARMONICOS | obsidian | research/linhagens/shd/SHD-a004080-numeros-harmonicos.md | validada | fontes-legadas/brain/shared/referencias/A004080_numeros_harmonicos.md | 32f745e0460ed50e75ed6d858bc892ad64375d34307f4cd39c6df102666b1192 | 2026-08-11T00:00:00-03:00 |
| SHD-FATORACAO-HIBRIDA-CRT-VS-SIEVE | obsidian | research/linhagens/shd/SHD-fatoracao-hibrida-crt-vs-sieve.md | validada | fontes-legadas/brain/shared/referencias/fatoracao_hibrida_crt_vs_sieve.md | 5d3fef5711b748d4451613fcda0149bcc0ffc13f9ca0c587a9d3f12b4c41ae7a | 2026-08-11T00:00:00-03:00 |
| SHD-REFERENCIAS | obsidian | research/linhagens/shd/SHD-referencias.md | validada | fontes-legadas/brain/shared/referencias/referencias.md | 64ed2a4fb093c442a59825aa4f0d48b8d281f749e84ae1ec336a7ebb30691e53 | 2026-08-11T00:00:00-03:00 |
| PRP-PROPOSTAS-P-016-RETRATACAO-C7-GATE-TAUTOLOGIA-PROPOSTA | obsidian | research/linhagens/prp/PRP-propostas-p-016-retratacao-c7-gate-tautologia-proposta.md | validada | fontes-legadas/brain/propostas/P-016_retratacao_c7_gate_tautologia/PROPOSTA.md | eabcb3612234aea549c3ab8f9220557b55fab31d59344d2c9fdde706189f32b9 | 2026-08-11T00:00:00-03:00 |
| PRP-PROPOSTAS-P-017-RETRATACAO-PREPRINT-COORDENADAS-PRIMORIAIS-PROPOSTA | obsidian | research/linhagens/prp/PRP-propostas-p-017-retratacao-preprint-coordenadas-primoriais-proposta.md | validada | fontes-legadas/brain/propostas/P-017_retratacao_preprint_coordenadas_primoriais/PROPOSTA.md | 5a55516495610475b64d01d4ad5257d167111c508feec13ad9ce8fb6c6b647f0 | 2026-08-11T00:00:00-03:00 |
| PRP-PROPOSTAS-P-018-HIGIENE-RETROATIVA-R05-R06-PROPOSTA | obsidian | research/linhagens/prp/PRP-propostas-p-018-higiene-retroativa-r05-r06-proposta.md | validada | fontes-legadas/brain/propostas/P-018_higiene_retroativa_R05_R06/PROPOSTA.md | a81b626ebeddec471fad0bc812d9f08b089f384d56affee66544e304906dcae7 | 2026-08-11T00:00:00-03:00 |
| PRP-RELATORIO-FINAL | obsidian | research/linhagens/prp/PRP-relatorio-final.md | validada | fontes-legadas/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/RELATORIO_FINAL.md | 6f7e2c27b47d8e3918b22376cac33ad16d5dcac7d2cc1c33f767e6b6225fc2e3 | 2026-08-11T00:00:00-03:00 |
| PRP-V58-MOTOR-COMPLETO | obsidian | research/linhagens/prp/PRP-v58-motor-completo.md | validada | fontes-legadas/brain/propostas_arquivadas/P-004_motor_v58_estado_atual/V58_MOTOR_COMPLETO.md | 68a0e3602290f135a08fa3c254a246061ffd21c79475d1f99cdb620441538855 | 2026-08-11T00:00:00-03:00 |
| PRP-V58-VALIDATION-REPORT | obsidian | research/linhagens/prp/PRP-v58-validation-report.md | validada | fontes-legadas/brain/propostas_arquivadas/P-004_motor_v58_estado_atual/v58_validation_report.md | d12115fb73f4af0f76f960221d9e8dec0501baa357eb1a85c6a506ba3736a319 | 2026-08-11T00:00:00-03:00 |
| PRP-PROPOSTA-PROVA | obsidian | research/linhagens/prp/PRP-proposta-prova.md | validada | fontes-legadas/brain/propostas_arquivadas/P-006_generalizacao_espectral_gauss/PROPOSTA_PROVA.md | b679a47d949d6fbcaf670b77b8152c20d30f7945163bdafd9c010cf2c1143d2f | 2026-08-11T00:00:00-03:00 |
| PRP-PROPOSTAS-ARQUIVADAS-P-008-DENSIDADE-NULA-MULTIDIMENSIONAL-PROPOSTA | obsidian | research/linhagens/prp/PRP-propostas-arquivadas-p-008-densidade-nula-multidimensional-proposta.md | validada | fontes-legadas/brain/propostas_arquivadas/P-008_densidade_nula_multidimensional/PROPOSTA.md | be2232d9a9a42cfd7574d742f0536d4188d6842b5d7c6ee327746d8c0c359e5f | 2026-08-11T00:00:00-03:00 |
| PRP-PROPOSTAS-ARQUIVADAS-P-009-HECKE-EISENSTEIN-M2-SCALE10-PROPOSTA | obsidian | research/linhagens/prp/PRP-propostas-arquivadas-p-009-hecke-eisenstein-m2-scale10-proposta.md | validada | fontes-legadas/brain/propostas_arquivadas/P-009_hecke_eisenstein_m2_scale10/PROPOSTA.md | 2931559a0023d787d58e9b9e130eda5d656472912fcf87c3989a715cc5d40b5d | 2026-08-11T00:00:00-03:00 |
| PRP-PROPOSTAS-ARQUIVADAS-P-012-KUMMER-CARRIES-FATORACAO-BIPARTIDA-PROPOSTA | obsidian | research/linhagens/prp/PRP-propostas-arquivadas-p-012-kummer-carries-fatoracao-bipartida-proposta.md | validada | fontes-legadas/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/PROPOSTA.md | 3c27edfa8cd1d5ed4cb628a2b12d5ce7a27aee0e461b3e533927dbe93434e13b | 2026-08-11T00:00:00-03:00 |
| PRP-PROPOSTAS-ARQUIVADAS-P-014-PONTE-BTT-CIRCULARIDADE-PROPOSTA | obsidian | research/linhagens/prp/PRP-propostas-arquivadas-p-014-ponte-btt-circularidade-proposta.md | validada | fontes-legadas/brain/propostas_arquivadas/P-014_ponte_btt_circularidade/PROPOSTA.md | 1e21583d08e64079bb4651f025525d873039e70bf115a0e9c793ef4c7e979e20 | 2026-08-11T00:00:00-03:00 |
| PRP-PROPOSTAS-ARQUIVADAS-P-015-CORRECAO-C044-GAMMA-NICOLAS-PROPOSTA | obsidian | research/linhagens/prp/PRP-propostas-arquivadas-p-015-correcao-c044-gamma-nicolas-proposta.md | validada | fontes-legadas/brain/propostas_arquivadas/P-015_correcao_C044_gamma_nicolas/PROPOSTA.md | a57a5a6174ac6d0c7a4885b37fc6c55cad8812c0b69e146c2db2a3919c8a0392 | 2026-08-11T00:00:00-03:00 |
| CCL-DOMINIO-FATORIAL-BETA | obsidian | research/linhagens/ccl/CCL-dominio-fatorial-beta.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/00_taxonomia/dominio_fatorial_beta.md | 7e87094cc83bbd70e7eb60cdc289616c39f64961a3c3277e88291b48506725f9 | 2026-08-11T00:00:00-03:00 |
| CCL-TAXONOMIA-PRIMALIDADE-COMPOSICAO-V1 | obsidian | research/linhagens/ccl/CCL-taxonomia-primalidade-composicao-v1.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/00_taxonomia/taxonomia_primalidade_composicao_v1.md | c47dc76ae3715d6c89117be16f03abe1cd94fa2a964cd169eaa7aa1fc14f7065 | 2026-08-11T00:00:00-03:00 |
| CCL-REANALISE-ELEVACOES-DOMINIOS-ZETA-V1 | obsidian | research/linhagens/ccl/CCL-reanalise-elevacoes-dominios-zeta-v1.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/10_elevacoes_zeta/reanalise_elevacoes_dominios_zeta_v1.md | 2a53ae9e2c3a5cfd08e9b4acedc1e0378ec9996b4651436ecaf6778186f68457 | 2026-08-11T00:00:00-03:00 |
| CCL-REAVALIACAO-ZETA3-M2310-FUNDO-SQUAREFREE-V1 | obsidian | research/linhagens/ccl/CCL-reavaliacao-zeta3-m2310-fundo-squarefree-v1.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/10_elevacoes_zeta/reavaliacao_zeta3_m2310_fundo_squarefree_v1.md | 483f34849b9f631690e9db2f0a4b79de56ecf749a3f8289edf02a79cc26aa23d | 2026-08-11T00:00:00-03:00 |
| CCL-TOPO-CUBICO-ZETA3-V1 | obsidian | research/linhagens/ccl/CCL-topo-cubico-zeta3-v1.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/10_elevacoes_zeta/topo_cubico_zeta3_v1.md | 6a73bf4b6458a25f1031ca98f55cc29670fa20b20f68e5f637e890c6003878bc | 2026-08-11T00:00:00-03:00 |
| CCL-AJUSTE-SUPORTE-ADAPTATIVO-ZETA3-V1 | obsidian | research/linhagens/ccl/CCL-ajuste-suporte-adaptativo-zeta3-v1.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/20_comparativos_validacoes/ajuste_suporte_adaptativo_zeta3_v1.md | 9af44de1cb5bc5751d02146a3230b4d5c35140ee32a8109f6fc8a9260395640d | 2026-08-11T00:00:00-03:00 |
| CCL-COMPARATIVO-CUBICA-PROPRIA-DOMINIOS-V1 | obsidian | research/linhagens/ccl/CCL-comparativo-cubica-propria-dominios-v1.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/20_comparativos_validacoes/comparativo_cubica_propria_dominios_v1.md | ad8636c5f7b9eadd0b4d4b91db0dc92d0876173c025c3b7814829ee02361c97d | 2026-08-11T00:00:00-03:00 |
| CCL-EXTRAPOLACAO-CONTROLES-ZETA3-V1 | obsidian | research/linhagens/ccl/CCL-extrapolacao-controles-zeta3-v1.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/20_comparativos_validacoes/extrapolacao_controles_zeta3_v1.md | adf14c9fc9bd3e25124c0eaf04072c73dd4254150c83bcca7f932511a6b85f85 | 2026-08-11T00:00:00-03:00 |
| CCL-KFOLD-BOLHAS-CUBICA-PROPRIA-V1 | obsidian | research/linhagens/ccl/CCL-kfold-bolhas-cubica-propria-v1.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/20_comparativos_validacoes/kfold_bolhas_cubica_propria_v1.md | c94b33b23a9b7c92b0f7c74a81dcf741cc97c0e9b3a9b43ac5adbf1150f3a79e | 2026-08-11T00:00:00-03:00 |
| CCL-KFOLD-INTERNO-BOLHA200-CUBICA-V1 | obsidian | research/linhagens/ccl/CCL-kfold-interno-bolha200-cubica-v1.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/20_comparativos_validacoes/kfold_interno_bolha200_cubica_v1.md | 65de65b8061c1b57f4acb550569a68643c0b51d1c57b815d0ecd38efa6ea2331 | 2026-08-11T00:00:00-03:00 |
| CCL-FRONTEIRA-M30030-COFACTOR-V1 | obsidian | research/linhagens/ccl/CCL-fronteira-m30030-cofactor-v1.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/30_fronteira_cofactor/fronteira_m30030_cofactor_v1.md | c2156c2f46e445a3b06646e470643e76e6b518305c1aabb38081c809759c06c4 | 2026-08-11T00:00:00-03:00 |
| CCL-MAPA-CLASSES-QUADRATICAS-COFACTOR-M2310-V1 | obsidian | research/linhagens/ccl/CCL-mapa-classes-quadraticas-cofactor-m2310-v1.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/30_fronteira_cofactor/mapa_classes_quadraticas_cofactor_m2310_v1.md | 97a073c457b4cee659ca94a582a58e808641ade106b0c43942ef97624118c159 | 2026-08-11T00:00:00-03:00 |
| CCL-PORQUE-QUADRATICO-M2310-ZETA3-V1 | obsidian | research/linhagens/ccl/CCL-porque-quadratico-m2310-zeta3-v1.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/30_fronteira_cofactor/porque_quadratico_m2310_zeta3_v1.md | 1905abb97b7105cf2590396e8f60878342a4a5eabb3995672b0eb1b89aad3a62 | 2026-08-11T00:00:00-03:00 |
| CCL-REAVALIACAO-M2310-FUNDO-SQUAREFREE-V1 | obsidian | research/linhagens/ccl/CCL-reavaliacao-m2310-fundo-squarefree-v1.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/30_fronteira_cofactor/reavaliacao_m2310_fundo_squarefree_v1.md | 97ad1eba84ede02a8f734ea06b77cf0cc17e120b11b096ed281cc3050acc2c9f | 2026-08-11T00:00:00-03:00 |
| CCL-INDICE-PESQUISA | obsidian | research/linhagens/ccl/CCL-indice-pesquisa.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/INDICE_PESQUISA.md | 2edb8a2d6dc0384cb74cd4cd14c34896f4edc628d5a7813ff908ba4335ada431 | 2026-08-11T00:00:00-03:00 |
| CCL-PESQUISA | obsidian | research/linhagens/ccl/CCL-pesquisa.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/PESQUISA.md | 74983e3b1f0015914ffdd8e723cb8e1bca280acaf98681a5fb23bc6f053db0b0 | 2026-08-11T00:00:00-03:00 |
| CCL-ORGANIZACAO-DOMINIOS-V1 | obsidian | research/linhagens/ccl/CCL-organizacao-dominios-v1.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/90_decisoes/organizacao_dominios_v1.md | dbe864a170e45141062f5e2d18076ac79435fb6f0220bfdb3d2e384d1ffc8599 | 2026-08-11T00:00:00-03:00 |
| CCL-PRIORIDADES-DOMINIOS-V2 | obsidian | research/linhagens/ccl/CCL-prioridades-dominios-v2.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/90_decisoes/prioridades_dominios_v2.md | b9982e7808129261152e747977f63b661f22c94ea21b3f4461f6ada489cd1ccd | 2026-08-11T00:00:00-03:00 |
| CCL-RELACAO-DOMINIOS-PRIMORIAIS-V2-COM-AMPLOS-V1 | obsidian | research/linhagens/ccl/CCL-relacao-dominios-primoriais-v2-com-amplos-v1.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/90_decisoes/relacao_dominios_primoriais_v2_com_amplos_v1.md | 7c61d625cb47fd9e135d4aea060a9f66b29eb3969b85ec2033e72b3137b9a85a | 2026-08-11T00:00:00-03:00 |
| CCL-DOMINIOS-PRIMORIAIS-AMPLOS-DOCUMENTOS-40-ESTRUTURA-NATURAL-COMPARACAO- | obsidian | research/linhagens/ccl/CCL-dominios-primoriais-amplos-documentos-40-estrutura-natural-comparacao-.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/comparacao_relaxamento_squarefree_q210_q2310_q30030_v1.md | c641bda10cd5db525c7774e5ab7c41fef87154772ad5fc9a6e67f8dd4e47e548 | 2026-08-11T00:00:00-03:00 |
| CCL-COMPATIBILIDADE-PRIMOS-PI2-V1 | obsidian | research/linhagens/ccl/CCL-compatibilidade-primos-pi2-v1.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/compatibilidade_primos_pi2_v1.md | 44ec9c725680a1eb0eac3b23035d1b31bebb50d5dd2152dcbe68313c0ac6e1ca | 2026-08-11T00:00:00-03:00 |
| CCL-EXPLICACAO-RESIDUAL-RESTANTE-V1 | obsidian | research/linhagens/ccl/CCL-explicacao-residual-restante-v1.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/explicacao_residual_restante_v1.md | 3e27031e97b632e224ef295098e0610ced8d26eb1f4dab97e8ae287f895ec9a1 | 2026-08-11T00:00:00-03:00 |
| CCL-HIERARQUIA-NATURAL-DOMINIOS-MISTOS-V1 | obsidian | research/linhagens/ccl/CCL-hierarquia-natural-dominios-mistos-v1.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/hierarquia_natural_dominios_mistos_v1.md | 8c6bd31d690e4b07d3245009fc183bc98ddc79e95e6e30d63b090fe8b6c24398 | 2026-08-11T00:00:00-03:00 |
| CCL-HOLDOUT-Q2-COFACTOR-COM-CONTROLES-V1 | obsidian | research/linhagens/ccl/CCL-holdout-q2-cofactor-com-controles-v1.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/holdout_q2_cofactor_com_controles_v1.md | c1efe47cfb66367f3f9cde719109679e3885ae4eb173e7f0c00184493250c7dc | 2026-08-11T00:00:00-03:00 |
| CCL-INTEGRACAO-SQUAREFREE-Q2310-Q30030-V1 | obsidian | research/linhagens/ccl/CCL-integracao-squarefree-q2310-q30030-v1.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/integracao_squarefree_q2310_q30030_v1.md | 021bdcdc46251033bc9375fe4adb2feb4cfec0f9760f1dde1d6e6bb5e53c2c6a | 2026-08-11T00:00:00-03:00 |
| CCL-LUPA-Q30030-CANDIDATAS-V1 | obsidian | research/linhagens/ccl/CCL-lupa-q30030-candidatas-v1.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/lupa_q30030_candidatas_v1.md | c9a1e2329ce69a5c5576651b4749cad73609c111fc5a45925ec2f3569c64e2f8 | 2026-08-11T00:00:00-03:00 |
| CCL-MICROASSINATURAS-Q2310-V1 | obsidian | research/linhagens/ccl/CCL-microassinaturas-q2310-v1.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/microassinaturas_q2310_v1.md | 316e6578ee98a4c4dc570dba7124f18e01db82f6da80f36df3aa0b66777e9b73 | 2026-08-11T00:00:00-03:00 |
| CCL-RELAXAMENTO-SQUAREFREE-Q2310-V1 | obsidian | research/linhagens/ccl/CCL-relaxamento-squarefree-q2310-v1.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/relaxamento_squarefree_q2310_v1.md | 508799393e611908da066f49716158bafe4b621a72caf0d4ff46f441d3e99e9d | 2026-08-11T00:00:00-03:00 |
| CCL-RESIDUAL-CORRIGIDO-P2-CONDICIONADO-V1 | obsidian | research/linhagens/ccl/CCL-residual-corrigido-p2-condicionado-v1.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/residual_corrigido_p2_condicionado_v1.md | 7176f361e5bd3f1b77e1f062ec6c971b7a2e4e809de8bce29cadcaef12b451a0 | 2026-08-11T00:00:00-03:00 |
| CCL-RESIDUAL-CORRIGIDO-P2-V1 | obsidian | research/linhagens/ccl/CCL-residual-corrigido-p2-v1.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/residual_corrigido_p2_v1.md | 74a443e9d559a44c77c8ee9902a135a4f6eda2bb15bc0c9a250b63bc8284a247 | 2026-08-11T00:00:00-03:00 |
| CCL-RESIDUAL-P2-FEATURES-POR-CLASSE-BETA | obsidian | research/linhagens/ccl/CCL-residual-p2-features-por-classe-beta.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/residual_p2_features_por_classe_beta.md | 0276571fec298ec73a03d8fcf1227b329a70431142be68c6022de70f689544ca | 2026-08-11T00:00:00-03:00 |
| CCL-RESPOSTA-QUADRATICA-PRIMOS-V1 | obsidian | research/linhagens/ccl/CCL-resposta-quadratica-primos-v1.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/resposta_quadratica_primos_v1.md | a7b177f900bd11c64a170af15b7137fcb5c17f67567432a70733db19a2935438 | 2026-08-11T00:00:00-03:00 |
| CCL-AJUSTE-SUPORTE-ADAPTATIVO-ZETA3-W8-2026-05-08 | obsidian | research/linhagens/ccl/CCL-ajuste-suporte-adaptativo-zeta3-w8-2026-05-08.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/ajuste_suporte_adaptativo_zeta3_W8_2026-05-08.md | afb0c4a9f0d64409fe39c7a8814b9ead0be0bdfc6a29204dd568393923a99dc3 | 2026-08-11T00:00:00-03:00 |
| CCL-ATLAS-INICIAL-N1000000-2026-05-08 | obsidian | research/linhagens/ccl/CCL-atlas-inicial-n1000000-2026-05-08.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/atlas_inicial_N1000000_2026-05-08.md | dcec684d5f7378101658bc1bef0690068a40f8d54279009cb6db83e66ba88559 | 2026-08-11T00:00:00-03:00 |
| CCL-CLASSIFICADOR-PORTAIS-HOLDOUT-TRAIN5000000-TEST100 | obsidian | research/linhagens/ccl/CCL-classificador-portais-holdout-train5000000-test100.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/classificador_portais_holdout_train5000000_test10000000_2026-05-08.md | 841012445a75dbd3264ca71c953f7c5a2094151a4aac694f5d49ab4b3d323d8b | 2026-08-11T00:00:00-03:00 |
| CCL-DOMINIOS-PRIMORIAIS-AMPLOS-RESULTADOS-COMPARACAO-RELAXAMENTO-SQUAREFRE | obsidian | research/linhagens/ccl/CCL-dominios-primoriais-amplos-resultados-comparacao-relaxamento-squarefre.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/comparacao_relaxamento_squarefree_q210_q2310_q30030_2026-05-10.md | 345a34d45d2e971354e4e750905bdf710263977e2bef688b497514be78aaa3f5 | 2026-08-11T00:00:00-03:00 |
| CCL-COMPARATIVO-CUBICA-PROPRIA-DOMINIOS-MAX10000000-20 | obsidian | research/linhagens/ccl/CCL-comparativo-cubica-propria-dominios-max10000000-20.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/comparativo_cubica_propria_dominios_MAX10000000_2026-05-08.md | 5ab08ad832bda758282d442d5da3b7bcb9188ea9e7440fb3f48f6cc358f2256b | 2026-08-11T00:00:00-03:00 |
| CCL-COMPATIBILIDADE-PRIMOS-PI2-2026-05-09 | obsidian | research/linhagens/ccl/CCL-compatibilidade-primos-pi2-2026-05-09.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/compatibilidade_primos_pi2_2026-05-09.md | 53e5b7345995b2f5d08a64f663cf08df8232be6c6345fe1313d70fc75ecc698b | 2026-08-11T00:00:00-03:00 |
| CCL-CRUZAMENTO-QUADRATICO-PRODUTO-N10000000-2026-05-08 | obsidian | research/linhagens/ccl/CCL-cruzamento-quadratico-produto-n10000000-2026-05-08.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/cruzamento_quadratico_produto_N10000000_2026-05-08.md | 45f1bf929c9d3d29695ceb03b8c958787707ade00049a9d8ed924d3cd2aa74ff | 2026-08-11T00:00:00-03:00 |
| CCL-CRUZAMENTO-QUADRATICO-PRODUTO-N1000000-2026-05-08 | obsidian | research/linhagens/ccl/CCL-cruzamento-quadratico-produto-n1000000-2026-05-08.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/cruzamento_quadratico_produto_N1000000_2026-05-08.md | ec364da0cc7012bd82f7a38b45325c31c2dea7e700720c2e380b42813011d427 | 2026-08-11T00:00:00-03:00 |
| CCL-DOMINIO-FATORIAL-2026-05-11 | obsidian | research/linhagens/ccl/CCL-dominio-fatorial-2026-05-11.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/dominio_fatorial_2026-05-11.md | d3bf8326d8913f254818e40674b8ba5feac7d8702b9abbff093eb05c5b6adf74 | 2026-08-11T00:00:00-03:00 |
| CCL-ELEVACAO-CUBICA-N10000000-2026-05-08 | obsidian | research/linhagens/ccl/CCL-elevacao-cubica-n10000000-2026-05-08.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/elevacao_cubica_N10000000_2026-05-08.md | 1a5eeaa2ed5952ae911af91ab3e042a6446dfa2f6f6d15dfd59d5fc6e7a6bc2f | 2026-08-11T00:00:00-03:00 |
| CCL-ESTABILIDADE-CRUZAMENTO-1M-10M-2026-05-08 | obsidian | research/linhagens/ccl/CCL-estabilidade-cruzamento-1m-10m-2026-05-08.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/estabilidade_cruzamento_1M_10M_2026-05-08.md | 286a8868e1f98573cb80199f19054ba117b8f7520f092b0048c1a69de7f61d45 | 2026-08-11T00:00:00-03:00 |
| CCL-EXTRAPOLACAO-CONTROLES-ZETA3-200-250-2026-05-08 | obsidian | research/linhagens/ccl/CCL-extrapolacao-controles-zeta3-200-250-2026-05-08.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/extrapolacao_controles_zeta3_200_250_2026-05-08.md | 29c472ea05989d23daae582c62e321ebc81baf99520a1ea51978b1f45701c65a | 2026-08-11T00:00:00-03:00 |
| CCL-FIBRAS-QUADRATICAS-TIPOS-N1000000-2026-05-08 | obsidian | research/linhagens/ccl/CCL-fibras-quadraticas-tipos-n1000000-2026-05-08.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/fibras_quadraticas_tipos_N1000000_2026-05-08.md | 51688e9864c5aff4ba15eaf8e61d6b8c7313305b678ed32d9a71bbe17f51a688 | 2026-08-11T00:00:00-03:00 |
| CCL-FRONTEIRA-M30030-COFACTOR-2026-05-09 | obsidian | research/linhagens/ccl/CCL-fronteira-m30030-cofactor-2026-05-09.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/fronteira_m30030_cofactor_2026-05-09.md | 42b9809bd644ee35aeb4d24917775b070278c107a0ce9fc5f1d627df7c52f8f6 | 2026-08-11T00:00:00-03:00 |
| CCL-HIERARQUIA-NATURAL-DOMINIOS-MISTOS-2026-05-10 | obsidian | research/linhagens/ccl/CCL-hierarquia-natural-dominios-mistos-2026-05-10.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/hierarquia_natural_dominios_mistos_2026-05-10.md | f96139a59ef36dd597c70c1f4b18faf02f7819845793b6137f974a9f6288ea2f | 2026-08-11T00:00:00-03:00 |
| CCL-HOLDOUT-Q2-COFACTOR-COM-CONTROLES-2026-05-10 | obsidian | research/linhagens/ccl/CCL-holdout-q2-cofactor-com-controles-2026-05-10.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/holdout_q2_cofactor_com_controles_2026-05-10.md | 8e91cf7c45c5295af79e9c9b1f6046f05455d9b172d5f7dc33801fb15451c1dd | 2026-08-11T00:00:00-03:00 |
| CCL-INTEGRACAO-SQUAREFREE-Q2310-Q30030-2026-05-09 | obsidian | research/linhagens/ccl/CCL-integracao-squarefree-q2310-q30030-2026-05-09.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/integracao_squarefree_q2310_q30030_2026-05-09.md | e550dfd00d6734884236f8d7780729c1464dd991a7f644161b307e7888e4eaba | 2026-08-11T00:00:00-03:00 |
| CCL-INVESTIGACAO-QUADRATICO-M2310-ZETA3-2026-05-09 | obsidian | research/linhagens/ccl/CCL-investigacao-quadratico-m2310-zeta3-2026-05-09.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/investigacao_quadratico_m2310_zeta3_2026-05-09.md | e251e0bf6057573a3c77682d2011af60ada73721138281f39d679a6d7263829d | 2026-08-11T00:00:00-03:00 |
| CCL-KFOLD-BOLHAS-CUBICA-PROPRIA-MAX10000000-2026-05-08 | obsidian | research/linhagens/ccl/CCL-kfold-bolhas-cubica-propria-max10000000-2026-05-08.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/kfold_bolhas_cubica_propria_MAX10000000_2026-05-08.md | 94f180a965228744045e4759fd1cd7abfe852b3be5c80247365c53d3d683690a | 2026-08-11T00:00:00-03:00 |
| CCL-KFOLD-INTERNO-BOLHA200-CUBICA-W8-2026-05-08 | obsidian | research/linhagens/ccl/CCL-kfold-interno-bolha200-cubica-w8-2026-05-08.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/kfold_interno_bolha200_cubica_W8_2026-05-08.md | 7b082c05b99632127ec45a5ca8dc964c2aa2980836bc349823750533276fede8 | 2026-08-11T00:00:00-03:00 |
| CCL-KFOLD-TEMPORAL-DOMINIOS-N10000000-B2000000-2026-05 | obsidian | research/linhagens/ccl/CCL-kfold-temporal-dominios-n10000000-b2000000-2026-05.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/kfold_temporal_dominios_N10000000_B2000000_2026-05-08.md | a5f96da80c495b83cc92c129a4c39ed1ac308d42ff0cc848980acc84543d1bd1 | 2026-08-11T00:00:00-03:00 |
| CCL-LUPA-Q30030-CANDIDATAS-2026-05-10 | obsidian | research/linhagens/ccl/CCL-lupa-q30030-candidatas-2026-05-10.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/lupa_q30030_candidatas_2026-05-10.md | 1a6cc361fd971f9c3db1951043327f6f899df7488ed8b048397f6b6163f3913e | 2026-08-11T00:00:00-03:00 |
| CCL-MAPA-CLASSES-QUADRATICAS-COFACTOR-M2310-2026-05-09 | obsidian | research/linhagens/ccl/CCL-mapa-classes-quadraticas-cofactor-m2310-2026-05-09.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/mapa_classes_quadraticas_cofactor_m2310_2026-05-09.md | 9d6038ca21147956b817313deff332a8f9a514ba243b863f6919fc8762146294 | 2026-08-11T00:00:00-03:00 |
| CCL-MICROASSINATURAS-Q2310-2026-05-10 | obsidian | research/linhagens/ccl/CCL-microassinaturas-q2310-2026-05-10.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/microassinaturas_q2310_2026-05-10.md | 4cdbda9268834938ad1042e169b0e4f948da9adab0d82ba031bd02fe4d34b8a5 | 2026-08-11T00:00:00-03:00 |
| CCL-ORGANIZACAO-DOMINIOS-2026-05-09 | obsidian | research/linhagens/ccl/CCL-organizacao-dominios-2026-05-09.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/organizacao_dominios_2026-05-09.md | f6260db8129444004c56a387adc504442520d7e0725c51e6cc6eee81a6ef173a | 2026-08-11T00:00:00-03:00 |
| CCL-PORQUE-QUADRATICA-CUBICA-N10000000-2026-05-08 | obsidian | research/linhagens/ccl/CCL-porque-quadratica-cubica-n10000000-2026-05-08.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/porque_quadratica_cubica_N10000000_2026-05-08.md | c7db48cfff7f92033e8f62b3926b1ac2df6a3749bce99a915c3c584e8f44acdb | 2026-08-11T00:00:00-03:00 |
| CCL-PRIORIDADES-DOMINIOS-V2-2026-05-09 | obsidian | research/linhagens/ccl/CCL-prioridades-dominios-v2-2026-05-09.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/prioridades_dominios_v2_2026-05-09.md | dd0489d5f885c39ca14ffc6b1e5c0aff85c75f03a33bb0fcf252962abef0550f | 2026-08-11T00:00:00-03:00 |
| CCL-RANKING-PORTAIS-CONDICIONADOS-N10000000-2026-05-08 | obsidian | research/linhagens/ccl/CCL-ranking-portais-condicionados-n10000000-2026-05-08.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/ranking_portais_condicionados_N10000000_2026-05-08.md | bd9a445cdf99d1039290c42f1d74fbf59d5adf96b3353bf50e1b90f6461078aa | 2026-08-11T00:00:00-03:00 |
| CCL-REANALISE-ELEVACOES-DOMINIOS-ZETA-MAX10000000-2026 | obsidian | research/linhagens/ccl/CCL-reanalise-elevacoes-dominios-zeta-max10000000-2026.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/reanalise_elevacoes_dominios_zeta_MAX10000000_2026-05-08.md | 359580db2ec12adaa156efcbdb412f297fb3d671a4561e0ba42d43eb0621457b | 2026-08-11T00:00:00-03:00 |
| CCL-REAVALIACAO-M2310-FUNDO-SQUAREFREE-2026-05-09 | obsidian | research/linhagens/ccl/CCL-reavaliacao-m2310-fundo-squarefree-2026-05-09.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/reavaliacao_m2310_fundo_squarefree_2026-05-09.md | 9a18dfb5b6ac587062d7236ad8bfce29f869995d72a2bea8419b19488f0877b2 | 2026-08-11T00:00:00-03:00 |
| CCL-REAVALIACAO-ZETA3-M2310-FUNDO-SQUAREFREE-2026-05-0 | obsidian | research/linhagens/ccl/CCL-reavaliacao-zeta3-m2310-fundo-squarefree-2026-05-0.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/reavaliacao_zeta3_m2310_fundo_squarefree_2026-05-09.md | 3819b7a95d955133d5a6947664f7f34940e743d6c3105394c748905e04b3a963 | 2026-08-11T00:00:00-03:00 |
| CCL-RELACAO-DOMINIOS-PRIMORIAIS-V2-2026-05-09 | obsidian | research/linhagens/ccl/CCL-relacao-dominios-primoriais-v2-2026-05-09.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/relacao_dominios_primoriais_v2_2026-05-09.md | 8e85caf359a5c5db2b2167f0def3c6549591cfb3979afbca463dea2ba4b84363 | 2026-08-11T00:00:00-03:00 |
| CCL-RELAXAMENTO-SQUAREFREE-Q2310-2026-05-10 | obsidian | research/linhagens/ccl/CCL-relaxamento-squarefree-q2310-2026-05-10.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/relaxamento_squarefree_q2310_2026-05-10.md | f3e6f30bbe06c5ce9bccb57b5e443d10bb2fe9f6c0a94060bc1c1c5b8bfdd09e | 2026-08-11T00:00:00-03:00 |
| CCL-RESIDUAL-CORRIGIDO-P2-2026-05-10 | obsidian | research/linhagens/ccl/CCL-residual-corrigido-p2-2026-05-10.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/residual_corrigido_p2_2026-05-10.md | 44522a6fc00297618c317808b369c69be1d123fd7501a0f7550ebf7ace06a76d | 2026-08-11T00:00:00-03:00 |
| CCL-RESIDUAL-CORRIGIDO-P2-CONDICIONADO-2026-05-10 | obsidian | research/linhagens/ccl/CCL-residual-corrigido-p2-condicionado-2026-05-10.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/residual_corrigido_p2_condicionado_2026-05-10.md | fb45e9768ecc9ca9607d3a91e752e36025a8f5e622fc6bc308a3ec610f778444 | 2026-08-11T00:00:00-03:00 |
| CCL-RESIDUAL-P2-FEATURES-POR-CLASSE-2026-05-10 | obsidian | research/linhagens/ccl/CCL-residual-p2-features-por-classe-2026-05-10.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/residual_p2_features_por_classe_2026-05-10.md | ae156366818f9271deba0dd7aa32bb9978db642e48c7d39699f30a593fbc0cb2 | 2026-08-11T00:00:00-03:00 |
| CCL-RESPOSTA-QUADRATICA-PRIMOS-2026-05-10 | obsidian | research/linhagens/ccl/CCL-resposta-quadratica-primos-2026-05-10.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/resposta_quadratica_primos_2026-05-10.md | ce6b1f4546375672f022880a1d2200153004a143ad0251342f3744884d2c0581 | 2026-08-11T00:00:00-03:00 |
| CCL-SINTESE-EXPLICACAO-RESIDUAL-RESTANTE-2026-05-10 | obsidian | research/linhagens/ccl/CCL-sintese-explicacao-residual-restante-2026-05-10.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/sintese_explicacao_residual_restante_2026-05-10.md | 2f853837cef8c5d70a9f938522e7f22d835b4909feaf26f59df5f945bc9a0020 | 2026-08-11T00:00:00-03:00 |
| CCL-TOPO-CUBICO-ZETA3-MAX10000000-2026-05-08 | obsidian | research/linhagens/ccl/CCL-topo-cubico-zeta3-max10000000-2026-05-08.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/topo_cubico_zeta3_MAX10000000_2026-05-08.md | 25d3cee5fb8643c5fdf7e7f59127d9c96d0d61d5dd076e8ecfff6aedc34c7ff9 | 2026-08-11T00:00:00-03:00 |
| CCL-VALIDACAO-INICIAL-2026-05-08 | obsidian | research/linhagens/ccl/CCL-validacao-inicial-2026-05-08.md | validada | fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/validacao_inicial_2026-05-08.md | d3160b08260934e63217442b45347a973c8828afac68252874296b909600e6a5 | 2026-08-11T00:00:00-03:00 |
| CCL-ANALISE-MOTOR-BINARIO | obsidian | research/linhagens/ccl/CCL-analise-motor-binario.md | validada | fontes-legadas/brain/concluidas/motor_binario/analise_motor_binario.md | ad05e11620a75b65223a389191833c0ad693880e73be9052db87fbd52f4c5fe6 | 2026-08-11T00:00:00-03:00 |
| CCL-MAPA-TECNICO | obsidian | research/linhagens/ccl/CCL-mapa-tecnico.md | validada | fontes-legadas/brain/concluidas/motor_binario/mapa_tecnico.md | b253c73a752d380228154da877605c3ba648d17d602eb9769fd4d173a749ea32 | 2026-08-11T00:00:00-03:00 |
| CCL-MOTOR-PRIMORIAL-V2 | obsidian | research/linhagens/ccl/CCL-motor-primorial-v2.md | validada | fontes-legadas/brain/concluidas/motor_binario/motor_primorial_v2.md | d752777765786fcf5701ae1ecd82c919fd6a57671c418336572af4cd0ccb7cc4 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-CRUZAMENTO-COMPLETO | obsidian | research/linhagens/ccl/CCL-resultado-cruzamento-completo.md | validada | fontes-legadas/brain/concluidas/motor_binario/resultado_cruzamento_completo.md | 05aa7b851b0d132917812a6bbb0d5b4acee4d1fc0a1ea187701d3f266c7b77a5 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-PNT-FITA | obsidian | research/linhagens/ccl/CCL-resultado-pnt-fita.md | validada | fontes-legadas/brain/concluidas/motor_binario/resultado_pnt_fita.md | ef06339f5449b90ac1f1b02fdeaa24348e24db98286f649974c41a37dda28953 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-PONTE-MAT-CS | obsidian | research/linhagens/ccl/CCL-resultado-ponte-mat-cs.md | validada | fontes-legadas/brain/concluidas/motor_binario/resultado_ponte_mat_cs.md | 782853eed8cab5ee9f040d838d40c54f3f9a81b3ca2d5356d8ab4081795668f3 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-ZQ4-MERTENS | obsidian | research/linhagens/ccl/CCL-resultado-zq4-mertens.md | validada | fontes-legadas/brain/concluidas/motor_binario/resultado_zq4_mertens.md | 7e73915006a8738b4c1a29d243633b341fdb75fc37d3927a5785a194728215ca | 2026-08-11T00:00:00-03:00 |
| CCL-DIAGNOSTICO | obsidian | research/linhagens/ccl/CCL-diagnostico.md | validada | fontes-legadas/brain/concluidas/padroes_nao_lineares/diagnostico.md | 2317e951e16b95ab882af767e59c4ed73c657dad60e363265bdd3e7010454bd3 | 2026-08-11T00:00:00-03:00 |
| CCL-CONEXAO-CONTADORES-PRIMORIAIS | obsidian | research/linhagens/ccl/CCL-conexao-contadores-primoriais.md | validada | fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md | 50d541247941e584f1c665e2f76ff6ea7defe66aac91c0c97dd9e755a72c28e5 | 2026-08-11T00:00:00-03:00 |
| CCL-DERIVACAO-S2-HIPERPLANOS | obsidian | research/linhagens/ccl/CCL-derivacao-s2-hiperplanos.md | validada | fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/DERIVACAO_S2_HIPERPLANOS.md | a7c670039890f961cc344a7e1b27265d1c30d665ee2df6febf5c72f1d60a5a78 | 2026-08-11T00:00:00-03:00 |
| CCL-ONDE-ESTA-O-PADRAO | obsidian | research/linhagens/ccl/CCL-onde-esta-o-padrao.md | validada | fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/onde_esta_o_padrao.md | e19a0eb41286972e38a66e22db74ab9747ec2117f5526d2f92f8ccc86d558b47 | 2026-08-11T00:00:00-03:00 |
| CCL-H1-DEPENDENCIA-NAO-LINEAR-GAPS | obsidian | research/linhagens/ccl/CCL-h1-dependencia-nao-linear-gaps.md | validada | fontes-legadas/brain/concluidas/padroes_nao_lineares/hipoteses/h1_dependencia_nao_linear_gaps.md | d72858295f71e9512ce9b6614a56ee50970c41da5d883db7da38a70297d527a2 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-100K-ZEROS | obsidian | research/linhagens/ccl/CCL-resultado-100k-zeros.md | validada | fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_100k_zeros.md | 7975e01825eab180dd2637e346f60c7da7e827c037b519cdc56477913e1c3657 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-F1-F2-HISTOGRAMA2D | obsidian | research/linhagens/ccl/CCL-resultado-f1-f2-histograma2d.md | validada | fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f1_f2_histograma2d.md | 3f3986c837b8c8e95e6cfa748bb4b554a9312d4e88c7c70b88bf51b4bc7cd0f7 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-F4F7-MULTIPLICATIVO-MESOSCALA | obsidian | research/linhagens/ccl/CCL-resultado-f4f7-multiplicativo-mesoscala.md | validada | fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f4f7_multiplicativo_mesoscala.md | 2a05161728fe4ddd878802cd0da4cdc98baa18d57168636ce412b5f5829b12ae | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-F5-CONTROLE-CIRCULARIDADE | obsidian | research/linhagens/ccl/CCL-resultado-f5-controle-circularidade.md | validada | fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f5_controle_circularidade.md | 4dab73e843df61dc65be84d750308feb7c909251f1a8b93f60c658599243b0bf | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-F5-TOMOGRAFIA-CRT | obsidian | research/linhagens/ccl/CCL-resultado-f5-tomografia-crt.md | validada | fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f5_tomografia_crt.md | 6374d926653ce3fa575da7705d374f0680bf5f11c0c8425dace38befc2001153 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-F7-CONTROLE-CURTOSE | obsidian | research/linhagens/ccl/CCL-resultado-f7-controle-curtose.md | validada | fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f7_controle_curtose.md | 4ddf2d56eae0ba438ac9f216e532590ccdcbc467e9629a6fecd227fc3060d666 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-HARDY-LITTLEWOOD | obsidian | research/linhagens/ccl/CCL-resultado-hardy-littlewood.md | validada | fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_hardy_littlewood.md | e265a330369e4d4300971f69f8be78fac2e1cb9b4d9da70bccf3cd7ad3f6583c | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-NUMBER-VARIANCE | obsidian | research/linhagens/ccl/CCL-resultado-number-variance.md | validada | fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_number_variance.md | 233b566ee3bd0576add8d34fe6f655ae06aac431e8df0729e794fdd4ab1311e3 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-RECONSTRUCAO-THETA | obsidian | research/linhagens/ccl/CCL-resultado-reconstrucao-theta.md | validada | fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_reconstrucao_theta.md | 4d9ddc88c72c8ccc1684c66168b142a3191993fdcdec1ed77235d902c9518b24 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-TESTE-GUE-WIGNER | obsidian | research/linhagens/ccl/CCL-resultado-teste-gue-wigner.md | validada | fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_teste_gue_wigner.md | 7b3b89a592a3a59320d4859b59de8640f939a6e8c5fac3f51bcaaeef753a3009 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-ZEROS-RIEMANN | obsidian | research/linhagens/ccl/CCL-resultado-zeros-riemann.md | validada | fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_zeros_riemann.md | 515c679f0829011059716c452f7ffb6a6802c018ad2d228b69a3862e65ff93b1 | 2026-08-11T00:00:00-03:00 |
| CCL-RESULTADO-ZEROS-S2-MODULACAO | obsidian | research/linhagens/ccl/CCL-resultado-zeros-s2-modulacao.md | validada | fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_zeros_s2_modulacao.md | 301b9e83cfb5be0e18c72cd9d6499c61b68b1f6dda01adacfb2a1279bd55dac5 | 2026-08-11T00:00:00-03:00 |
| CCL-BINOMIO-PRIMORIAL | obsidian | research/linhagens/ccl/CCL-binomio-primorial.md | validada | fontes-legadas/brain/concluidas/relacao_quadrado_primo/binomio_primorial.md | 84797335bf1e363d997ce514a0b8abfe567dba5bdf18fb68d02ee3fdffdb0e9e | 2026-08-11T00:00:00-03:00 |
| CCL-CONSTANTE-QUADRATICA-6-PI2 | obsidian | research/linhagens/ccl/CCL-constante-quadratica-6-pi2.md | validada | fontes-legadas/brain/concluidas/relacao_quadrado_primo/constante_quadratica_6_pi2.md | d0bc1a23ee0dd023db003a715248c71b5ca1bca3e351f06cdb65e4343e4ad30c | 2026-08-11T00:00:00-03:00 |
| CCL-CONTRIBUICAO-CODEX-V1 | obsidian | research/linhagens/ccl/CCL-contribuicao-codex-v1.md | validada | fontes-legadas/brain/concluidas/relacao_quadrado_primo/contribuicao_codex_v1.md | 05cc2876ee668238f04131e29d9626e177b759a088b58a4eb98b5661e3c3c7ea | 2026-08-11T00:00:00-03:00 |
| CCL-PROXIMOS-PASSOS | obsidian | research/linhagens/ccl/CCL-proximos-passos.md | validada | fontes-legadas/brain/concluidas/relacao_quadrado_primo/proximos_passos.md | e8845122539606025285b6fc25efa94c26edbdfeca3436e65fa10cf5ba03f078 | 2026-08-11T00:00:00-03:00 |
| CCL-Q2310-PRIMOS-SQUAREFREE-V1 | obsidian | research/linhagens/ccl/CCL-q2310-primos-squarefree-v1.md | validada | fontes-legadas/brain/concluidas/relacao_quadrado_primo/q2310_primos_squarefree_v1.md | 0f06526a371e98692a5360da640d06fbf4d6e65da4a01270707f47b04da41a47 | 2026-08-11T00:00:00-03:00 |
| CCL-RELACAO-QUADRADO-PRIMO | obsidian | research/linhagens/ccl/CCL-relacao-quadrado-primo.md | validada | fontes-legadas/brain/concluidas/relacao_quadrado_primo/relacao_quadrado_primo.md | 2ad0b32829e189f16863ad327ccc55be5edf6ed10d500478812b9b657106bd7e | 2026-08-11T00:00:00-03:00 |
| CCL-RESIDUAL-PROJECOES-QPRIMORIAL-V1 | obsidian | research/linhagens/ccl/CCL-residual-projecoes-qprimorial-v1.md | validada | fontes-legadas/brain/concluidas/relacao_quadrado_primo/residual_projecoes_qprimorial_v1.md | 5c6d8aa98e25bb4b89087bd73e96c8335b0eb1724d718f6eb3657db6c7c9dabf | 2026-08-11T00:00:00-03:00 |
| CCL-REVISAO-FINAL | obsidian | research/linhagens/ccl/CCL-revisao-final.md | validada | fontes-legadas/brain/concluidas/relacao_quadrado_primo/revisao_final.md | 7680b838cecafe879c7eb45859f21be2ce1a7cdecdb4402732cc23f0c7ca6020 | 2026-08-11T00:00:00-03:00 |
| CCL-BUSCA-DOMINIOS-2026-05-09 | obsidian | research/linhagens/ccl/CCL-busca-dominios-2026-05-09.md | validada | fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/busca_dominios_2026-05-09.md | b4e7f2fc196e7cab1c49c39786c8ec6843c8a78291ed58f22ecf92f8dfb14b3c | 2026-08-11T00:00:00-03:00 |
| CCL-INVESTIGACAO-RAZAO-2026-05-09 | obsidian | research/linhagens/ccl/CCL-investigacao-razao-2026-05-09.md | validada | fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/investigacao_razao_2026-05-09.md | 7cc6afc45ffc23c89f4f996bac5776c4db559f6db894d694064c71e18a838b9c | 2026-08-11T00:00:00-03:00 |
| CCL-P10 | obsidian | research/linhagens/ccl/CCL-p10.md | validada | fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/p10_p17_p18_espectro_resolucao_2026-05-10.md | e71b06607af07040844700237c87b6b080f7acf8b0d40891d5fdfefdd8caa015 | 2026-08-11T00:00:00-03:00 |
| CCL-P11 | obsidian | research/linhagens/ccl/CCL-p11.md | validada | fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/p11_goldbach_quadratico_2026-05-10.md | 4fc377df7f26eb0f5988754e7c75c460faf831860ee1ec0420c669630a7895e8 | 2026-08-11T00:00:00-03:00 |
| CCL-P13 | obsidian | research/linhagens/ccl/CCL-p13.md | validada | fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/p13_inversao_p9_2026-05-10.md | b85b81ca4a7e88a0b34da194586eaf23cc47ef730edb39356bb35ce557596426 | 2026-08-11T00:00:00-03:00 |
| CCL-P14 | obsidian | research/linhagens/ccl/CCL-p14.md | validada | fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/p14_ponte_crt_2026-05-10.md | 3503ae3419c7f496b04e10266af119b7a5eb0984ec04589f3a104421d84d42da | 2026-08-11T00:00:00-03:00 |
| CCL-P15 | obsidian | research/linhagens/ccl/CCL-p15.md | validada | fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/p15_p16_c2_t3_escala_2026-05-10.md | d8e1067f9e06fa063d2ec309083478dbd670b0e199e475042122c5f0309cd5fa | 2026-08-11T00:00:00-03:00 |
| CCL-P9 | obsidian | research/linhagens/ccl/CCL-p9.md | validada | fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/p9_deep_gap_sqfree_2026-05-10.md | 8bc13a2546c70aa0c007adf93d927862f0df320ac6b019c4ab60e89873f467c1 | 2026-08-11T00:00:00-03:00 |
| CCL-PROVA-P3-P7-2026-05-09 | obsidian | research/linhagens/ccl/CCL-prova-p3-p7-2026-05-09.md | validada | fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/prova_p3_p7_2026-05-09.md | a9b729e6c661400d4069be09a6f16e589ffa8b4b5601a493a4578000c4e80902 | 2026-08-11T00:00:00-03:00 |
| CCL-PROVA-P5-P6-2026-05-09 | obsidian | research/linhagens/ccl/CCL-prova-p5-p6-2026-05-09.md | validada | fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/prova_p5_p6_2026-05-09.md | a46f089ea2ede39f95c7ace08a63c9fc1a975d648fea83655ca604adedeb6cc5 | 2026-08-11T00:00:00-03:00 |
| CCL-PROVA-P9-P12-2026-05-09 | obsidian | research/linhagens/ccl/CCL-prova-p9-p12-2026-05-09.md | validada | fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/prova_p9_p12_2026-05-09.md | 78bc0e43d06df68936932746245fec18cd8f293aae28be4b5fc7696e639b1679 | 2026-08-11T00:00:00-03:00 |
| CCL-Q2310-PRIMOS-SQUAREFREE-2026-05-09 | obsidian | research/linhagens/ccl/CCL-q2310-primos-squarefree-2026-05-09.md | validada | fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/q2310_primos_squarefree_2026-05-09.md | c680e8f5f4208f57f59601735a3fa1d5a9e063e7cf426cd7c6138d62154b4690 | 2026-08-11T00:00:00-03:00 |
| CCL-RESIDUAL-PROJECOES-QPRIMORIAL-2026-05-09 | obsidian | research/linhagens/ccl/CCL-residual-projecoes-qprimorial-2026-05-09.md | validada | fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/residual_projecoes_qprimorial_2026-05-09.md | df7fa2e3b56999a866b20935241003d934d8ea8cde4bf4ebef454c8def261dbf | 2026-08-11T00:00:00-03:00 |
| CCL-SINTESE-EXPERIMENTAL | obsidian | research/linhagens/ccl/CCL-sintese-experimental.md | validada | fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/sintese_experimental.md | ddb60164137efcf6c8f3071e856756ae1967f9100196e2ffa6125cc1b8d5785d | 2026-08-11T00:00:00-03:00 |
| CCL-VALIDACAO-CONTRIBUICAO-CODEX-QUADRADO-PRIMO-2026-0 | obsidian | research/linhagens/ccl/CCL-validacao-contribuicao-codex-quadrado-primo-2026-0.md | validada | fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/validacao_contribuicao_codex_quadrado_primo_2026-05-09.md | 26c113d7237f2ffe79ac5d9e78c22f0fe78dadf78ac65a2d0c212f7c1f92d166 | 2026-08-11T00:00:00-03:00 |
| CCL-ANALISE-ADERENCIA-FRAMEWORK | obsidian | research/linhagens/ccl/CCL-analise-aderencia-framework.md | validada | fontes-legadas/brain/concluidas/teoria_unificada/analise_aderencia_framework.md | 6a69c56ca01bf65b34b226faccbe0d992c9c4505ffcf4ec046b61ba9748e02b8 | 2026-08-11T00:00:00-03:00 |
| CCL-ANALISE-GAP-RIGIDEZ | obsidian | research/linhagens/ccl/CCL-analise-gap-rigidez.md | validada | fontes-legadas/brain/concluidas/teoria_unificada/analise_gap_rigidez.md | 1494eaabf64f642bf3803ba33e5641446d927104a3237cdff0f3c6887fb4f657 | 2026-08-11T00:00:00-03:00 |
| CCL-VALIDACAO-COMPILADO-RH | obsidian | research/linhagens/ccl/CCL-validacao-compilado-rh.md | validada | fontes-legadas/brain/concluidas/teoria_unificada/validacao_compilado_rh.md | 0a601d14f821df158f3bffa63ebcc83dca937db201bcf9529e1d7ec62a90f53e | 2026-08-11T00:00:00-03:00 |
| CCL-LOG-PESQUISA | obsidian | research/linhagens/ccl/CCL-log-pesquisa.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/LOG_PESQUISA.md | 19c1dccab7435cfc93ab02dc0b40e3e90873dbc42310d82981b9017e9b6713b5 | 2026-08-11T00:00:00-03:00 |
| CCL-RESUMO | obsidian | research/linhagens/ccl/CCL-resumo.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/RESUMO.md | 389f1367b7d5f1332c9a56402d687fd0df1393871c1e946e1f852d96f6ded4d5 | 2026-08-11T00:00:00-03:00 |
| CCL-DERIVACAO-PONTE-MULTIPLICATIVA-ADITIVA | obsidian | research/linhagens/ccl/CCL-derivacao-ponte-multiplicativa-aditiva.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/derivacao_ponte_multiplicativa_aditiva.md | 35c2ecf4a5ae6b6f6bdb04b0bfa600ee1c2f00a9bde3fd8a93abce65c7cee2ed | 2026-08-11T00:00:00-03:00 |
| CCL-C10-ASSINATURA-HIPERPLANOS-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c10-assinatura-hiperplanos-2026-05-10.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c10_assinatura_hiperplanos_2026-05-10.md | 93034553265261a7f65da550a195e569a08ebaa289791da7e11af3b4099491a4 | 2026-08-11T00:00:00-03:00 |
| CCL-C11-ASSINATURA-PARCIAL-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c11-assinatura-parcial-2026-05-10.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c11_assinatura_parcial_2026-05-10.md | f83a3fac4497d045cc0a4f1afbaa7d3a1436e5adc6ec5083ccbea8cb6a2a0e62 | 2026-08-11T00:00:00-03:00 |
| CCL-C12-ZETA-RESIDUO-CONTROLADO-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c12-zeta-residuo-controlado-2026-05-10.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c12_zeta_residuo_controlado_2026-05-10.md | 839cb18e9bdf0a4d38831b7b38bc04a0407949dd487838bd13934453ce927c91 | 2026-08-11T00:00:00-03:00 |
| CCL-C13-ZETA-JANELAS-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c13-zeta-janelas-2026-05-10.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c13_zeta_janelas_2026-05-10.md | 781d1173a14a669768d5160759c7b70698dca16c19117d9c962d456f5e397452 | 2026-08-11T00:00:00-03:00 |
| CCL-C14-SIGNIFICANCIA-ZETA-RESIDUO-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c14-significancia-zeta-residuo-2026-05-10.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c14_significancia_zeta_residuo_2026-05-10.md | e5b15855bb18364a09425917432677bda8c687b5d36037e5d01d3f956ae766ed | 2026-08-11T00:00:00-03:00 |
| CCL-C15-PREDICAO-PARCIAL-GAPS-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c15-predicao-parcial-gaps-2026-05-10.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c15_predicao_parcial_gaps_2026-05-10.md | 91404a6e3230d83c048d8909e9958ed52f824c1b26b98165297416e91540e99d | 2026-08-11T00:00:00-03:00 |
| CCL-C16-PREDICAO-MULTIESCALA-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c16-predicao-multiescala-2026-05-10.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c16_predicao_multiescala_2026-05-10.md | 8f0819b74c2d4d7f11c5dc1cddc06a4a9534d6cb534fb84a1597a1884921d287 | 2026-08-11T00:00:00-03:00 |
| CCL-C17-HISTOGRAMA-HIERARQUICO-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c17-histograma-hierarquico-2026-05-10.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c17_histograma_hierarquico_2026-05-10.md | e520da648c5d14e75fcc86923365129cb3521f93dac2d5eeed3b53354ebfb701 | 2026-08-11T00:00:00-03:00 |
| CCL-C18-SPOKE-DEAD-5M-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c18-spoke-dead-5m-2026-05-10.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c18_spoke_dead_5m_2026-05-10.md | 6fd53677ea05ce95684c591d3409b2248292ada13bbf1dcbde8fbcd78f28cbdc | 2026-08-11T00:00:00-03:00 |
| CCL-C19-SPOKE-DEAD-10M-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c19-spoke-dead-10m-2026-05-10.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c19_spoke_dead_10m_2026-05-10.md | 36baff9227d2f429b70e0278b358405f573dd628ce0d101f8e10ec032b6addb5 | 2026-08-11T00:00:00-03:00 |
| CCL-C20-CURVA-SATURACAO-10M-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c20-curva-saturacao-10m-2026-05-10.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c20_curva_saturacao_10m_2026-05-10.md | 58d66fd29ca94fd9a77adddd8f06a1758617da907622f25b6347dc8f2f300ea3 | 2026-08-11T00:00:00-03:00 |
| CCL-C21-CUSTO-BENEFICIO-10M-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c21-custo-beneficio-10m-2026-05-10.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c21_custo_beneficio_10m_2026-05-10.md | 2bf88f9ab4e84ea5a45c0328250a7f713970845372458ccd713a6ac74bc5fdef | 2026-08-11T00:00:00-03:00 |
| CCL-C22-TRANSFERENCIA-TEMPORAL-10M-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c22-transferencia-temporal-10m-2026-05-10.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c22_transferencia_temporal_10m_2026-05-10.md | a7deb9eb2945f976de9150e5b88c3aa4d1d463fc6f9af6afa97dee9e034e7f41 | 2026-08-11T00:00:00-03:00 |
| CCL-C23-BITS-POR-HIPERPLANO-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c23-bits-por-hiperplano-2026-05-10.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c23_bits_por_hiperplano_2026-05-10.md | 9439be576ff2d1e900509ca79d425895af45f603395ea10b2c4f7c554f97f07f | 2026-08-11T00:00:00-03:00 |
| CCL-C24-BITS-POR-HIPERPLANO-50M-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c24-bits-por-hiperplano-50m-2026-05-10.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c24_bits_por_hiperplano_50m_2026-05-10.md | 1113a0066045a1e3d0b291eac2502792ec653beb68c7f03a181b7fd7a7f1ebf1 | 2026-08-11T00:00:00-03:00 |
| CCL-C25-Q-FIXO-VS-PROPORCIONAL-2026-05-10 | obsidian | research/linhagens/ccl/CCL-c25-q-fixo-vs-proporcional-2026-05-10.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c25_q_fixo_vs_proporcional_2026-05-10.md | 71d448608b0654dd2650a4f4bf38333848686fbd6416d6dd8dd2195d65e13ac4 | 2026-08-11T00:00:00-03:00 |
| CCL-C26-ALPHA-FIXO-10M-50M-2026-05-12 | obsidian | research/linhagens/ccl/CCL-c26-alpha-fixo-10m-50m-2026-05-12.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c26_alpha_fixo_10m_50m_2026-05-12.md | 1fe6eea0eb0311dc5798608c02a0ee5dc01d865acf72b8345f50c116e364129e | 2026-08-11T00:00:00-03:00 |
| CCL-C27-CURVA-I-ALPHA-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c27-curva-i-alpha-2026-05-13.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c27_curva_i_alpha_2026-05-13.md | 6abc92152ac47a466bd2fffdec6f60ba3695665cac7e2a1d5a0b8297510d72b9 | 2026-08-11T00:00:00-03:00 |
| CCL-C28-NORMALIZACAO-ASSINATURA-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c28-normalizacao-assinatura-2026-05-13.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c28_normalizacao_assinatura_2026-05-13.md | 3ae53d25d29cfca89a4f7fb324e93b0aa16abc6d4534ec352850c66b6c711b70 | 2026-08-11T00:00:00-03:00 |
| CCL-C29-GAPS-MASK8-CURVA-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c29-gaps-mask8-curva-2026-05-13.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c29_gaps_mask8_curva_2026-05-13.md | 89e40e0426d639a0482de2cad4f36a59d56b23182bd69c51ae7140c149ce0f9b | 2026-08-11T00:00:00-03:00 |
| CCL-C30-CUSTO-BENEFICIO-ESTADOS-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c30-custo-beneficio-estados-2026-05-13.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c30_custo_beneficio_estados_2026-05-13.md | 4a514a3dbf39a915428280549a61f41cffb30c072b2196f4206fb5019ec1f66f | 2026-08-11T00:00:00-03:00 |
| CCL-C31-ESTABILIDADE-JANELAS-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c31-estabilidade-janelas-2026-05-13.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c31_estabilidade_janelas_2026-05-13.md | 38312b871da6c1cf651b2ed53c330e2219e74646596d8572adf12cc4f2423991 | 2026-08-11T00:00:00-03:00 |
| CCL-C32-PREDICAO-GAPS-OOS-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c32-predicao-gaps-oos-2026-05-13.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c32_predicao_gaps_oos_2026-05-13.md | d1d53f2f51310fdd08257ebea1d2c72e3be1013bd4ae96a02e3e1c994608724d | 2026-08-11T00:00:00-03:00 |
| CCL-C33-SENSIBILIDADE-SUAVIZACAO-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c33-sensibilidade-suavizacao-2026-05-13.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c33_sensibilidade_suavizacao_2026-05-13.md | 29d6c1faf329728ec933de0305f74c571f1e7f59e0dc68320089f50f4cfdcee7 | 2026-08-11T00:00:00-03:00 |
| CCL-C34-FOLDS-ALTERNATIVOS-OOS-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c34-folds-alternativos-oos-2026-05-13.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c34_folds_alternativos_oos_2026-05-13.md | b3ea64f1f151089e3176a286e8d9e357af66cd7f535d141b520e4f993b32253a | 2026-08-11T00:00:00-03:00 |
| CCL-C35-REPRODUCAO-200M-BLOCOS-PARIDADE-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c35-reproducao-200m-blocos-paridade-2026-05-13.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c35_reproducao_200m_blocos_paridade_2026-05-13.md | 28fa44ff35c5dea473c46297a94effb9e279e15f27ba7ef9451028d7535dad1e | 2026-08-11T00:00:00-03:00 |
| CCL-C36-GENERALIZACAO-TEMPORAL-200M-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c36-generalizacao-temporal-200m-2026-05-13.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c36_generalizacao_temporal_200m_2026-05-13.md | 17583521db2f8a2a08d3f1b81ae90af952abc6f437246ee606fa8bc7cf884ad8 | 2026-08-11T00:00:00-03:00 |
| CCL-C37-DEGRADACAO-JANELAS-POSTERIORES-200M-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c37-degradacao-janelas-posteriores-200m-2026-05-13.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c37_degradacao_janelas_posteriores_200m_2026-05-13.md | e8e724878736a0cc507355d3e558e7ba94e6a4f91638271ff0a683879ed89c10 | 2026-08-11T00:00:00-03:00 |
| CCL-C38-TREINO-FIXO-VS-DESLIZANTE-200M-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c38-treino-fixo-vs-deslizante-200m-2026-05-13.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c38_treino_fixo_vs_deslizante_200m_2026-05-13.md | ead2188ebb304b1af0c0fa4b9200ce7f76a9fd3e655bd1f2dadb03e6ca47cf3b | 2026-08-11T00:00:00-03:00 |
| CCL-C39-DECOMPOSICAO-PRIOR-CONTADORES-200M-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c39-decomposicao-prior-contadores-200m-2026-05-13.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c39_decomposicao_prior_contadores_200m_2026-05-13.md | 42f43baee951aaca51c0cb1a678ac5e9544651b59836e14be64c97e92eabd974 | 2026-08-11T00:00:00-03:00 |
| CCL-C40-HORIZONTE-MEMORIA-TEMPORAL-200M-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c40-horizonte-memoria-temporal-200m-2026-05-13.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c40_horizonte_memoria_temporal_200m_2026-05-13.md | b7eefb8f45c594959ef1659c90b31e54db782cd38b4ba908f925869f66872df3 | 2026-08-11T00:00:00-03:00 |
| CCL-C41-HORIZONTE-5-10-300M-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c41-horizonte-5-10-300m-2026-05-13.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c41_horizonte_5_10_300m_2026-05-13.md | 0bd3aab62d798bf5e7633fef4945d85c71135253a0912ed1d7e77b5e6b176cdb | 2026-08-11T00:00:00-03:00 |
| CCL-C42-SENSIBILIDADE-ALPHA-5-10-300M-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c42-sensibilidade-alpha-5-10-300m-2026-05-13.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c42_sensibilidade_alpha_5_10_300m_2026-05-13.md | 276812a38c346173b0bc927ceed477ebda4a1a4aacfead9a04d7baf1d9bcd054 | 2026-08-11T00:00:00-03:00 |
| CCL-C43-MAPA-TRANSICAO-ALPHA-300M-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c43-mapa-transicao-alpha-300m-2026-05-13.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c43_mapa_transicao_alpha_300m_2026-05-13.md | 95fc92361660b38ebeda815188f431976ce6694ef1a247eeb30d90c32c3d8e4b | 2026-08-11T00:00:00-03:00 |
| CCL-C44-C46-LOTE1-FRONTEIRA-ALPHA-300M-2026-05-13 | obsidian | research/linhagens/ccl/CCL-c44-c46-lote1-fronteira-alpha-300m-2026-05-13.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c44_c46_lote1_fronteira_alpha_300m_2026-05-13.md | bf342fe3415cb616975c300c9855fda7d211b778c66e89a50400d272407a46d8 | 2026-08-11T00:00:00-03:00 |
| CCL-C50-CONTROLE-NEGATIVO-MASK8-300M-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c50-controle-negativo-mask8-300m-2026-05-14.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c50_controle_negativo_mask8_300m_2026-05-14.md | 17d2362d7d80e42529e131bb50bf5da4b27f445df9f8d697a8d28b37bcb67c16 | 2026-08-11T00:00:00-03:00 |
| CCL-C51-DECOMPOSICAO-MASK8-HORIZONTE-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c51-decomposicao-mask8-horizonte-2026-05-14.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c51_decomposicao_mask8_horizonte_2026-05-14.md | fcf0cae35e781d88c0cedc2bd0ac159fda0abe1d9d3e339a25a63ae7e2baddfd | 2026-08-11T00:00:00-03:00 |
| CCL-C53-APLICAR-C57-ALPHA070-300M-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c53-aplicar-c57-alpha070-300m-2026-05-14.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c53_aplicar_c57_alpha070_300m_2026-05-14.md | 754c9fcd8abbcdf720f523eba9bf834eb30e55118e0b13ccc382d1175b6552f3 | 2026-08-11T00:00:00-03:00 |
| CCL-C55-PONTE-IEXCESSO-T8-T9-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c55-ponte-iexcesso-t8-t9-2026-05-14.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c55_ponte_iexcesso_t8_t9_2026-05-14.md | b6a179828d4a621014f3f1cb26b311691f4d28c81b081186827841c81d272eac | 2026-08-11T00:00:00-03:00 |
| CCL-C60-C57-SEGUNDA-ESCALA-200M-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c60-c57-segunda-escala-200m-2026-05-14.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c60_c57_segunda_escala_200m_2026-05-14.md | 69d726a89aae6da1f631728b83fb45edad0b14a474fd9bfe6b31e4059240784b | 2026-08-11T00:00:00-03:00 |
| CCL-C62-C57-SEGUNDA-ESCALA-ALPHA0675-200M-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c62-c57-segunda-escala-alpha0675-200m-2026-05-14.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c62_c57_segunda_escala_alpha0675_200m_2026-05-14.md | b499ab33d6f64924e528d608f8f060566c7c7bec8b7079e3aef1a663563e4153 | 2026-08-11T00:00:00-03:00 |
| CCL-C65-FULL-DATA-AGREGADO-200M-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c65-full-data-agregado-200m-2026-05-14.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c65_full_data_agregado_200m_2026-05-14.md | 2f61930e3beddd1c7f212980ca62fa5dc27b72f6145042428af024af234a5d3d | 2026-08-11T00:00:00-03:00 |
| CCL-C67-CONTROLE-ALEATORIO-AGREGADO-200M-ALPHA0675-202 | obsidian | research/linhagens/ccl/CCL-c67-controle-aleatorio-agregado-200m-alpha0675-202.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c67_controle_aleatorio_agregado_200m_alpha0675_2026-05-14.md | 9a3ff99e3dded0275fad971d185c23ccd2baf1808886584bb8a8e1c387602af6 | 2026-08-11T00:00:00-03:00 |
| CCL-C68-CONTROLE-ALEATORIO-AGREGADO-200M-ALPHA070-2026 | obsidian | research/linhagens/ccl/CCL-c68-controle-aleatorio-agregado-200m-alpha070-2026.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c68_controle_aleatorio_agregado_200m_alpha070_2026-05-14.md | ba05358ae4df42e6ab789c312655bff19f9ee8a28e46fe84fb5d0b11ccbe504a | 2026-08-11T00:00:00-03:00 |
| CCL-C69-CONTROLE-ALEATORIO-AGREGADO-300M-ALPHA0675-202 | obsidian | research/linhagens/ccl/CCL-c69-controle-aleatorio-agregado-300m-alpha0675-202.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c69_controle_aleatorio_agregado_300m_alpha0675_2026-05-14.md | 65174d66323ff7e413827e654d2108951e8e0a4ad4a2cd0c569b189b30ceddfb | 2026-08-11T00:00:00-03:00 |
| CCL-C70-CONTROLE-ALEATORIO-AGREGADO-300M-ALPHA070-2026 | obsidian | research/linhagens/ccl/CCL-c70-controle-aleatorio-agregado-300m-alpha070-2026.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c70_controle_aleatorio_agregado_300m_alpha070_2026-05-14.md | a298596234dc43780ad90e07a47a7a187ee30974eaf265a3e666cec4fc54b596 | 2026-08-11T00:00:00-03:00 |
| CCL-C73-CONTROLE-PRIOR-GAP-BIN-200M-ALPHA0675-2026-05- | obsidian | research/linhagens/ccl/CCL-c73-controle-prior-gap-bin-200m-alpha0675-2026-05-.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c73_controle_prior_gap_bin_200m_alpha0675_2026-05-15.md | eab61016fded3fc7a026cc78477469570ca1f0de40d7b87a8fd1613e7aaa92f2 | 2026-08-11T00:00:00-03:00 |
| CCL-C74-CONTROLE-PRIOR-GAP-BIN-300M-ALPHA0675-2026-05- | obsidian | research/linhagens/ccl/CCL-c74-controle-prior-gap-bin-300m-alpha0675-2026-05-.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c74_controle_prior_gap_bin_300m_alpha0675_2026-05-15.md | e71980ba7892af2f27e0790d781e430b7ae52c3d532019c4b2e33cc10598f6cc | 2026-08-11T00:00:00-03:00 |
| CCL-C52-SINTESE-ROTA-ASSINATURA-INFORMACIONAL-2026-05- | obsidian | research/linhagens/ccl/CCL-c52-sintese-rota-assinatura-informacional-2026-05-.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c52_sintese_rota_assinatura_informacional_2026-05-14.md | f3484f194e0e9358ed63dfc9131173774fd73895fdf15b0f888d03badc71196e | 2026-08-11T00:00:00-03:00 |
| CCL-C56-INFORMACAO-OPERACIONAL-CONTROLADA-V1-2026-05-1 | obsidian | research/linhagens/ccl/CCL-c56-informacao-operacional-controlada-v1-2026-05-1.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c56_informacao_operacional_controlada_v1_2026-05-14.md | 950cb83f8abda5de53033cb303024a44523201d2f3a70eb94e2f62f3c1ecd0b5 | 2026-08-11T00:00:00-03:00 |
| CCL-C57-PROTOCOLO-ASSINATURAS-CONTROLADAS-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c57-protocolo-assinaturas-controladas-2026-05-14.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c57_protocolo_assinaturas_controladas_2026-05-14.md | f144789ac8948cbd46cf02cbca390d485b999dca927722605b7c961a682e0829 | 2026-08-11T00:00:00-03:00 |
| CCL-C58-AUDITORIA-R3-PARCIAL-MASK8-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c58-auditoria-r3-parcial-mask8-2026-05-14.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c58_auditoria_r3_parcial_mask8_2026-05-14.md | c3f0140e2a6646c691763aec0f0f6e7e5cda71f4ea0c597c4584dd05c02c19f9 | 2026-08-11T00:00:00-03:00 |
| CCL-C63-AUDITORIA-R3-DUAS-ESCALAS-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c63-auditoria-r3-duas-escalas-2026-05-14.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c63_auditoria_r3_duas_escalas_2026-05-14.md | 77db1808ffb203d492c32e59d73966dd78304410ab9f76d31852062881669bca | 2026-08-11T00:00:00-03:00 |
| CCL-C64-CONTROLE-LOCAL-WINDOW-SPOKE-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c64-controle-local-window-spoke-2026-05-14.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c64_controle_local_window_spoke_2026-05-14.md | 19834d709bd84f013d870a86ad74a331ba1dbfbe3823b556d3eb4e497ffdabe9 | 2026-08-11T00:00:00-03:00 |
| CCL-C66-AUDITAR-CONTROLE-ESPERADO-VS-SEEDS-50M-2026-05 | obsidian | research/linhagens/ccl/CCL-c66-auditar-controle-esperado-vs-seeds-50m-2026-05.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c66_auditar_controle_esperado_vs_seeds_50m_2026-05-14.md | cf1afa48a8f5e5e559537a1976970096d638ca51f9c7056d533f4b32dd0f4676 | 2026-08-11T00:00:00-03:00 |
| CCL-C71-AUDITORIA-R3-FULL-DATA-AGREGADO-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c71-auditoria-r3-full-data-agregado-2026-05-14.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c71_auditoria_r3_full_data_agregado_2026-05-14.md | 0d89829073da9bc73619d9b1e7bda290c303bc3608f069b14640e793c1e00307 | 2026-08-11T00:00:00-03:00 |
| CCL-C72-CONSOLIDADO-FULL-DATA-AGREGADO-2026-05-14 | obsidian | research/linhagens/ccl/CCL-c72-consolidado-full-data-agregado-2026-05-14.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c72_consolidado_full_data_agregado_2026-05-14.md | cb6714cd8182d5774eb2cc616ade243f5c9bbc614316bb726040b9339fb33c62 | 2026-08-11T00:00:00-03:00 |
| CCL-C72-SINTESE-PUBLICAVEL-R3-FULL-DATA-AGREGADO-2026- | obsidian | research/linhagens/ccl/CCL-c72-sintese-publicavel-r3-full-data-agregado-2026-.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c72_sintese_publicavel_r3_full_data_agregado_2026-05-14.md | 4a432683491b64300efc493a1b99de4cd9650df9c19023fa62b0564c205c83b3 | 2026-08-11T00:00:00-03:00 |
| CCL-NOTACAO-CONTADORES-PRIMORIAIS-V1 | obsidian | research/linhagens/ccl/CCL-notacao-contadores-primoriais-v1.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/notacao_contadores_primoriais_v1.md | 865bcd0d332c19b2844a9f6c9eeca6a0b125e150701312c7285230fdc69fd0b6 | 2026-08-11T00:00:00-03:00 |
| CCL-SINTESE-CONTADORES-PRIMORIAIS-V1 | obsidian | research/linhagens/ccl/CCL-sintese-contadores-primoriais-v1.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/sintese_contadores_primoriais_v1.md | 64f87b51b748299683d84aababe55c52aeea13325042b07b06783faeac013292 | 2026-08-11T00:00:00-03:00 |
| CCL-TEOREMA-ASSINATURA-PARCIAL-V1 | obsidian | research/linhagens/ccl/CCL-teorema-assinatura-parcial-v1.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/teorema_assinatura_parcial_v1.md | 4cc2f54cf4a9cdde45d69b82eb9bed7813cc14a640a9ecbd2ac87cb9f5173075 | 2026-08-11T00:00:00-03:00 |
| CCL-TEOREMA-CASCATA-EXATA-V1 | obsidian | research/linhagens/ccl/CCL-teorema-cascata-exata-v1.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/teorema_cascata_exata_v1.md | 9290e90d3a2c1a681f6a8b1ae7995867cda39bc9b2bb2d64e2692b24ddeb5c42 | 2026-08-11T00:00:00-03:00 |
| CCL-TEOREMA-COMPLEMENTO-HIPERPLANOS-V1 | obsidian | research/linhagens/ccl/CCL-teorema-complemento-hiperplanos-v1.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/teorema_complemento_hiperplanos_v1.md | 2d4de369b7fddaacf1243ee3e4ecc3de529d9a7a198f5b7141041aee023a17e1 | 2026-08-11T00:00:00-03:00 |
| CCL-TEOREMA-CUSTO-INFORMACIONAL-V1 | obsidian | research/linhagens/ccl/CCL-teorema-custo-informacional-v1.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/teorema_custo_informacional_v1.md | 1a7ea6c7fb08e27fdbee0e0798aecc979b1502b17e3ce5415420beca70a5fef2 | 2026-08-11T00:00:00-03:00 |
| CCL-TEOREMA-ENTROPIA-ASSINATURA-PARCIAL-V1 | obsidian | research/linhagens/ccl/CCL-teorema-entropia-assinatura-parcial-v1.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/teorema_entropia_assinatura_parcial_v1.md | feac1cacddbc0be97c6f55ce7870e29bd72e3e6443b998ba2a801b262a9b58bf | 2026-08-11T00:00:00-03:00 |
| CCL-TEOREMA-ROTACAO-HIPERPLANOS-V1 | obsidian | research/linhagens/ccl/CCL-teorema-rotacao-hiperplanos-v1.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/teorema_rotacao_hiperplanos_v1.md | c98f00ff87e8142d163478599d328e96e3d053a2b282f947362a3727f24ac9fc | 2026-08-11T00:00:00-03:00 |
| CCL-TEOREMAS-HIPERPLANO-ODOMETRO-V1 | obsidian | research/linhagens/ccl/CCL-teoremas-hiperplano-odometro-v1.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/teoremas_hiperplano_odometro_v1.md | d67b840c7ee219b4278640daa79996e389c8aaefc3cddcce011f5e7b3aefeed4 | 2026-08-11T00:00:00-03:00 |
| CCL-TEOREMA-REFINAMENTO-ASSINATURA-T10-V1 | obsidian | research/linhagens/ccl/CCL-teorema-refinamento-assinatura-t10-v1.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/teorema_refinamento_assinatura_t10_v1.md | 86331a139efdbbf3c69c628da62d3fed1d8cecfa45c3f03ddb93b4c1ecd453c3 | 2026-08-11T00:00:00-03:00 |
| CCL-VALIDACAO-ENTROPIA-ASSINATURA-PARCIAL-2026-05-10 | obsidian | research/linhagens/ccl/CCL-validacao-entropia-assinatura-parcial-2026-05-10.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/validacao_entropia_assinatura_parcial_2026-05-10.md | 49070d01cc03c442cbf01be7681405013191c1e16f52738e1091b9d3bd4a0158 | 2026-08-11T00:00:00-03:00 |
| CCL-VALIDACAO-ROTACAO-COMPLEMENTO-CASCATA-2026-05-10 | obsidian | research/linhagens/ccl/CCL-validacao-rotacao-complemento-cascata-2026-05-10.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/validacao_rotacao_complemento_cascata_2026-05-10.md | cf587eb060d9d95a04a3e4d0980553380118cac783430780f1449fcebd40fe5f | 2026-08-11T00:00:00-03:00 |
| CCL-VALIDACAO-TEOREMA-ASSINATURA-PARCIAL-2026-05-10 | obsidian | research/linhagens/ccl/CCL-validacao-teorema-assinatura-parcial-2026-05-10.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/validacao_teorema_assinatura_parcial_2026-05-10.md | 83ebdb0f00a0f00ed5391e5275eabf641ce81d38a692d097de7735e49bb0bda1 | 2026-08-11T00:00:00-03:00 |
| CCL-VALIDACAO-TEOREMAS-2-3-2026-05-10 | obsidian | research/linhagens/ccl/CCL-validacao-teoremas-2-3-2026-05-10.md | validada | fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/validacao_teoremas_2_3_2026-05-10.md | d2f892f9df204a6c34513007669a75a7c0839086ce11c97bf9dc3fe4a39d7e92 | 2026-08-11T00:00:00-03:00 |
| KUM-01-TOPOLOGIA-P-ADICA-KUMMER | obsidian | research/linhagens/kum/KUM-01-topologia-p-adica-kummer.md | preparada | fontes-legadas/labs/crivagem_kummer_altas_dimensoes/01_topologia_p_adica_kummer.md | 8dccb7c6a398ed997bf02bbc095988428ffeebc70ee7c67a4b707586ebe27765 | 2026-08-14T00:00:00-03:00 |
| KUM-LOG-PESQUISA | obsidian | research/linhagens/kum/KUM-log-pesquisa.md | preparada | fontes-legadas/labs/crivagem_kummer_altas_dimensoes/LOG_PESQUISA.md | 34efda7f9b2838bfe94a2c3de27baf5053dec67f2d4f30c27513f4a505ae775d | 2026-08-14T00:00:00-03:00 |
| CES-N-001 | obsidian | research/linhagens/ces/CES-N-001.md | preparada | fontes-legadas/labs/curvas_elipticas_schoof/pesquisa/lab/notas/N-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md | 6abde4423378382198996ba0d1b558da9928f695917af56b78fe04bb5faaf00d | 2026-08-14T00:00:00-03:00 |
| CES-AUDITORIA-M2-EC-2026-05-19 | obsidian | research/linhagens/ces/CES-auditoria-m2-ec-2026-05-19.md | preparada | fontes-legadas/labs/curvas_elipticas_schoof/resultados/auditoria_m2_ec_2026-05-19.md | 9d129774652b196561bc01164374e3aab8cd1ec7229d35adba1e156379819dfe | 2026-08-14T00:00:00-03:00 |
| CES-COMPILADO-DESCOBERTAS | obsidian | research/linhagens/ces/CES-compilado-descobertas.md | preparada | fontes-legadas/labs/curvas_elipticas_schoof/COMPILADO_DESCOBERTAS.md | 642c80fedc9b7af5e436340db6019b832f4ba739f145d5263e0e7c689d3ac841 | 2026-08-14T00:00:00-03:00 |
| CES-MOTOR-SEA-CM-KERNEL | obsidian | research/linhagens/ces/CES-motor-sea-cm-kernel.md | preparada | fontes-legadas/labs/curvas_elipticas_schoof/MOTOR_SEA_CM_KERNEL.md | 4bbeb474393d742de200a655bfb6dc79b80d7f485a2e8939575bffa2c851556f | 2026-08-14T00:00:00-03:00 |
| CES-R3-REVIEW | obsidian | research/linhagens/ces/CES-r3-review.md | preparada | fontes-legadas/labs/curvas_elipticas_schoof/R3_REVIEW.md | 47ccf9ec23eb8a44a5a645fcd065a711d44ef910cc74028c1306a754dcbb48e6 | 2026-08-14T00:00:00-03:00 |
| CES-RELATORIO-FINAL-ECDLP-PATTERNS | obsidian | research/linhagens/ces/CES-relatorio-final-ecdlp-patterns.md | preparada | fontes-legadas/labs/curvas_elipticas_schoof/RELATORIO_FINAL_ECDLP_PATTERNS.md | 6f7e2c27b47d8e3918b22376cac33ad16d5dcac7d2cc1c33f767e6b6225fc2e3 | 2026-08-14T00:00:00-03:00 |
| CES-RESULTADOS-CURVE-PROFILES-2026-05-18 | obsidian | research/linhagens/ces/CES-resultados-curve-profiles-2026-05-18.md | preparada | fontes-legadas/labs/curvas_elipticas_schoof/resultados/resultados_curve_profiles_2026-05-18.md | fb036cd1fad64ed0c006396814a1c0c3a0cadb4253516b19deac8576063ff528 | 2026-08-14T00:00:00-03:00 |
| CES-RESULTADOS-NP-CM-TRANSITION-2026-05-15 | obsidian | research/linhagens/ces/CES-resultados-np-cm-transition-2026-05-15.md | preparada | fontes-legadas/labs/curvas_elipticas_schoof/resultados/resultados_np_cm_transition_2026-05-15.md | e8a5dc0dbd87ec597da53fb1a909ac214229e3f7e95a67f21e77e9c4b10c4f4c | 2026-08-14T00:00:00-03:00 |
| CES-RESULTADOS-SCHOOF-256BIT-SECP256K1-2026-05-22 | obsidian | research/linhagens/ces/CES-resultados-schoof-256bit-secp256k1-2026-05-22.md | preparada | fontes-legadas/labs/curvas_elipticas_schoof/resultados/resultados_schoof_256bit_secp256k1_2026-05-22.md | b1fb90bd17cffc5b6ddb5f947df2563f8f47c12ba35c6977609db24526c44a77 | 2026-08-14T00:00:00-03:00 |
| CES-RESULTADOS | obsidian | research/linhagens/ces/CES-resultados.md | preparada | fontes-legadas/labs/curvas_elipticas_schoof/RESULTADOS.md | faeb7f914b21deb82d0286245ff5ca43770c58d4e1761660a2c447b7a0665a4a | 2026-08-14T00:00:00-03:00 |
| CES-SECP256K1-FLINT-256BIT | obsidian | research/linhagens/ces/CES-secp256k1-flint-256bit.md | preparada | fontes-legadas/labs/curvas_elipticas_schoof/resultados/secp256k1_flint_256bit.md | b36e93cd4f048482ec0c69858c7cf0cd3ec554d6eaf3734abf34ba71b4234b95 | 2026-08-14T00:00:00-03:00 |
| CES-SINTESE-E-PROXIMOS-PASSOS | obsidian | research/linhagens/ces/CES-sintese-e-proximos-passos.md | preparada | fontes-legadas/labs/curvas_elipticas_schoof/SINTESE_E_PROXIMOS_PASSOS.md | 84c2fd9e2e2cd0a40cd9969a63ae3ca06b84d446d1b728f1ec3609e39a0efc36 | 2026-08-14T00:00:00-03:00 |
| CES-VERIFY-R09-WALL-RESULTADO | obsidian | research/linhagens/ces/CES-verify-r09-wall-resultado.md | preparada | fontes-legadas/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md | 62a1e2b203458f32eda4da9353ba8fad22d19d2571914f088ab53e36cef34549 | 2026-08-14T00:00:00-03:00 |
| ICG-B-002 | obsidian | research/linhagens/icg/ICG-B-002.md | preparada | fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-002-hazard-informacional-proximo-primo.md | 51b490d95656dc0becc69f30d94b5ffbdccfc206f7766c91da6f1ecca681748b | 2026-08-14T00:00:00-03:00 |
| ICG-B-003 | obsidian | research/linhagens/icg/ICG-B-003.md | preparada | fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-003-e6-varredura-y-pipeline-original.md | 17dca15ae7625a37074674028e09949ce4abc6de377070f265e38b4310a59172 | 2026-08-14T00:00:00-03:00 |
| ICG-B-004 | obsidian | research/linhagens/icg/ICG-B-004.md | preparada | fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-004-e7-primos-versus-p2.md | 12b333c6bc6da6e8c3d18627074364d75bd7a5f6e6811ac214ffcd9dd167bb1e | 2026-08-14T00:00:00-03:00 |
| ICG-B-005 | obsidian | research/linhagens/icg/ICG-B-005.md | preparada | fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-005-ponte-fatoracao-um-sobre-log.md | 2bf83ebea6f30ed8ef62d75e14f900b54e8a86fbbbc0d9a2275e599b997ec949 | 2026-08-14T00:00:00-03:00 |
| ICG-N-001 | obsidian | research/linhagens/icg/ICG-N-001.md | preparada | fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/notas/N-001-precedencia-mask8-informacao-gaps.md | 1cc8ccd74dad4b7f04688f97e89f49ba99d60b22cc3f449dd5db320c0c2aaf9d | 2026-08-14T00:00:00-03:00 |
| ICG-N-002 | obsidian | research/linhagens/icg/ICG-N-002.md | preparada | fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/notas/N-002-hazard-informacional-proximo-primo.md | 1f8be012c01665ff39123ccd6deade9bbc5de63973eef896106b86953e636d96 | 2026-08-14T00:00:00-03:00 |
| ICG-N-003 | obsidian | research/linhagens/icg/ICG-N-003.md | preparada | fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/notas/N-003-e6-varredura-y-pipeline-original.md | 83af005473e1b9eb957f38abb8d30f11ca6aa51f0fb633b9325d98a094c0cb37 | 2026-08-14T00:00:00-03:00 |
| ICG-N-004 | obsidian | research/linhagens/icg/ICG-N-004.md | preparada | fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/notas/N-004-e7-primos-versus-p2.md | 96684e40e4365c87a05c36566d10e57d3181aa75ed0623d735ed016e780bc14c | 2026-08-14T00:00:00-03:00 |
| LGB-GAITSGORY-CONEXAO | obsidian | research/linhagens/lgb/LGB-gaitsgory-conexao.md | preparada | fontes-legadas/labs/langlands_geometric_bridge/gaitsgory_conexao.md | 9666b3abe5133842825fb786ca9111b566434be6b9a460fba68ceef5f063c6fa | 2026-08-14T00:00:00-03:00 |
| LGB-IMPACTO-GAITSGORY-COMPLETO | obsidian | research/linhagens/lgb/LGB-impacto-gaitsgory-completo.md | preparada | fontes-legadas/labs/langlands_geometric_bridge/impacto_gaitsgory_completo.md | 4d79d2dc33088cdde3dd0c38b211d6df9e44c7a506cd614d309fbad251d4aae5 | 2026-08-14T00:00:00-03:00 |
| LGB-LANGLANDS-ROSETTA-STONE | obsidian | research/linhagens/lgb/LGB-langlands-rosetta-stone.md | preparada | fontes-legadas/labs/langlands_geometric_bridge/teorias/langlands_rosetta_stone.md | c4053faa0bb8f025437b880a14be404422b876ef9a46ce0ab378321c6fda9c9a | 2026-08-14T00:00:00-03:00 |
| GEA-01-HIPOTESE-ESPECTRAL-ANEIS | obsidian | research/linhagens/gea/GEA-01-hipotese-espectral-aneis.md | preparada | fontes-legadas/labs/generalizacao_espectral_algebrica/01_hipotese_espectral_aneis.md | a8c84f9410a00423ea4f63c713daf2014e1f8ca17e256a31a60fbb7b6fc99a15 | 2026-08-15T00:00:00-03:00 |
| GRC-01-MODELO-RUIDO-K-CENTRAL | obsidian | research/linhagens/grc/GRC-01-modelo-ruido-k-central.md | preparada | fontes-legadas/labs/generalizacao_ruido_central/01_modelo_ruido_k_central.md | adcffbf209381038b9c3d785b0f846d06492135fa659040d5921227095a8c897 | 2026-08-15T00:00:00-03:00 |
| STV-PROVA-COMPOSICAO-J-2U-V1 | obsidian | research/linhagens/stv/STV-prova-composicao-j-2u-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_composicao_j_2u_v1.md | 97d33199d6d6a8e341a3f4ee1fb29acdd1b1b6101fc4f00e36b2f7362750e21e | 2026-08-15T00:00:00-03:00 |
| STV-PROVA-FIBRAS-DISCRIMINANTE-AB-V1 | obsidian | research/linhagens/stv/STV-prova-fibras-discriminante-ab-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_fibras_discriminante_AB_v1.md | f03ac55118f182679b36bfcf9a0d5c7683bd23039e9e528e0a3ec922bad9d843 | 2026-08-15T00:00:00-03:00 |
| STV-PROVA-MONOMIOS-T5-G1-G2-V1 | obsidian | research/linhagens/stv/STV-prova-monomios-t5-g1-g2-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_monomios_t5_g1_g2_v1.md | 1c6b36cfa91d2db9826c414c8c4c1c39db6fe454c889fbb060715482cb436af7 | 2026-08-15T00:00:00-03:00 |
| STV-PROVA-MONOMIOS-T5-G3-V1 | obsidian | research/linhagens/stv/STV-prova-monomios-t5-g3-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_monomios_t5_g3_v1.md | 7b8a5aaa6a2dd4bed36d964a659b2af64dc5140e8a67685808e5a14b5aaeed36 | 2026-08-15T00:00:00-03:00 |
| STV-NORMALIZACAO-C5-RED-TEAM | obsidian | research/linhagens/stv/STV-normalizacao-c5-red-team.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/red_team/normalizacao_c5_red_team.md | 1c4dc4f84bf36056962f3b7e528612f59cc74ce0e0f57c3f2b49725eec13c896 | 2026-08-15T00:00:00-03:00 |
| STV-METRICA-MOD7-T5-RESIDUAL | obsidian | research/linhagens/stv/STV-metrica-mod7-t5-residual.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/red_team/metrica_mod7_t5_residual.md | 3a83acb23b40d40c715805d1098abd3f46338cc01714830ac0764f89c3da6292 | 2026-08-15T00:00:00-03:00 |
| STV-ANOMALIA-MOD7-RED-TEAM | obsidian | research/linhagens/stv/STV-anomalia-mod7-red-team.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/red_team/anomalia_mod7_red_team.md | ab8f0bafdd93f98f951e1dce45e5daafc83be2e140724715eb372e651c463fba | 2026-08-15T00:00:00-03:00 |
| STV-RED-TEAM-CADEIA-SUMV-QP-J | obsidian | research/linhagens/stv/STV-red-team-cadeia-sumv-qp-j.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/red_team/red_team_cadeia_sumV_Qp_J.md | c7f26d78b7a10db6e7dcaf1d5feafdcf372f7126d6a1daa44cdb52e869f3bf4f | 2026-08-15T00:00:00-03:00 |
| STV-NORMALIZACAO-S512-C3-GAMMA-RED-TEAM | obsidian | research/linhagens/stv/STV-normalizacao-s512-c3-gamma-red-team.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/red_team/normalizacao_s512_c3_gamma_red_team.md | 4bf87b67ccad5234171cd2334ef56ddc9ea149286e0edad33c62a8478b0f5a3f | 2026-08-15T00:00:00-03:00 |
| STV-GAMMA-SRG-RED-TEAM | obsidian | research/linhagens/stv/STV-gamma-srg-red-team.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/red_team/gamma_srg_red_team.md | 42faf0923e114d85a739fea254d919fe40390b2b64b33449aed382e4251b8f3e | 2026-08-15T00:00:00-03:00 |
| STV-CANCELAMENTOS-RESIDUAIS-T5-LINEAR-RED-TEAM | obsidian | research/linhagens/stv/STV-cancelamentos-residuais-t5-linear-red-team.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/red_team/cancelamentos_residuais_t5_linear_red_team.md | 3a5843e1e734aef6ff58455f288b5c8e0e87bb263324b8e3d6ab4af43133e3bd | 2026-08-15T00:00:00-03:00 |
| STV-IDENTIDADES-RESIDUAIS-SRG-RED-TEAM | obsidian | research/linhagens/stv/STV-identidades-residuais-srg-red-team.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/red_team/identidades_residuais_srg_red_team.md | a0d472cf18562ec8362f7db076bd30e9d994eb69ccdd8e99c206464c9d6f4aab | 2026-08-15T00:00:00-03:00 |
| STV-PROVA-LOCAL-R5-R4-RED-TEAM | obsidian | research/linhagens/stv/STV-prova-local-r5-r4-red-team.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/red_team/prova_local_r5_r4_red_team.md | 320aabb8bf634c15799954b5753aeae860bbbb02a7a87bc4912e750f96bd1a83 | 2026-08-15T00:00:00-03:00 |
| STV-PROVA-R5-R4-LEGENDRE-RED-TEAM | obsidian | research/linhagens/stv/STV-prova-r5-r4-legendre-red-team.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/red_team/prova_r5_r4_legendre_red_team.md | 1cab8239b12b072ecf5f7b390895619ec3eb831dc887dcb36e0bdfa7091a2f7a | 2026-08-15T00:00:00-03:00 |
| STV-ORBITAS-S3-UV-PAR-GRANDE-RED-TEAM | obsidian | research/linhagens/stv/STV-orbitas-s3-uv-par-grande-red-team.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/red_team/orbitas_s3_uv_par_grande_red_team.md | 409236b0b18c47773e01b2c9536049327dc790a5a1692c86a119637ef265a5dc | 2026-08-15T00:00:00-03:00 |
| STV-ORBITAS-ANHARMONICAS-UV-PAR-GRANDE-RED-TEAM | obsidian | research/linhagens/stv/STV-orbitas-anharmonicas-uv-par-grande-red-team.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/red_team/orbitas_anharmonicas_uv_par_grande_red_team.md | 7c093b41d01cffe9739fd919036eacbf722214bff39c4cb863b711999657a6c3 | 2026-08-15T00:00:00-03:00 |
| STV-DECOMPOSICAO-NUCLEOS-X-PAR-GRANDE-RED-TEAM | obsidian | research/linhagens/stv/STV-decomposicao-nucleos-x-par-grande-red-team.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/red_team/decomposicao_nucleos_x_par_grande_red_team.md | b6f8d5f93c200a6335fa43356851044aaa754d440fc1adccd657db8ce9112acc | 2026-08-15T00:00:00-03:00 |
| STV-PROVA-SOMAS-DUPLAS-KERNEL-X-RED-TEAM | obsidian | research/linhagens/stv/STV-prova-somas-duplas-kernel-x-red-team.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/red_team/prova_somas_duplas_kernel_x_red_team.md | ee7513cb85ab683bad719dba9006d0b3ea0f2da3e07b4a88b9154324a581a663 | 2026-08-15T00:00:00-03:00 |
| STV-METRICA-NAO-T5-ANOMALIA-MOD7-V1 | obsidian | research/linhagens/stv/STV-metrica-nao-t5-anomalia-mod7-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/red_team/metrica_nao_t5_anomalia_mod7_v1.md | 546593bf826f56afe7bb90c302f2ab7c10414085143f8ad970d7c0dfe0fa7b1f | 2026-08-15T00:00:00-03:00 |
| STV-MAPA-COMPLEMENTO-512-MASKS-V1-BETA | obsidian | research/linhagens/stv/STV-mapa-complemento-512-masks-v1-beta.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v1_beta.md | 37ad801c8ac56b0198c2921a6d899bb7d9003acea028321d8a11108544624b09 | 2026-08-15T00:00:00-03:00 |
| STV-MAPA-COMPLEMENTO-512-MASKS-V2-BETA | obsidian | research/linhagens/stv/STV-mapa-complemento-512-masks-v2-beta.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v2_beta.md | 80ed43f5b53a296c222f9d15a05b55ae0a6de9fb6f308b2232d74922d2523225 | 2026-08-15T00:00:00-03:00 |
| STV-MAPA-COMPLEMENTO-512-MASKS-V3-BETA | obsidian | research/linhagens/stv/STV-mapa-complemento-512-masks-v3-beta.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v3_beta.md | b88e1f07bf259872212221257cd5a18085c551841ffbe4097cde68bc4154e387 | 2026-08-15T00:00:00-03:00 |
| STV-MAPA-COMPLEMENTO-512-MASKS-V4-BETA | obsidian | research/linhagens/stv/STV-mapa-complemento-512-masks-v4-beta.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v4_beta.md | a72a357be1276fd730de7b845c8811eee1ce7054d8c21f3aff83d8e838ef6db6 | 2026-08-15T00:00:00-03:00 |
| STV-MAPA-COMPLEMENTO-512-MASKS-V5-BETA | obsidian | research/linhagens/stv/STV-mapa-complemento-512-masks-v5-beta.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v5_beta.md | 0c056914ba8394f9ec418bc6620583f6341cf4e69547f263003df53d9dd7fa00 | 2026-08-15T00:00:00-03:00 |
| STV-MAPA-COMPLEMENTO-512-MASKS-V6-BETA | obsidian | research/linhagens/stv/STV-mapa-complemento-512-masks-v6-beta.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v6_beta.md | 055a8c7dedd490644649b82f31412c502857c692859447d72773cc8a44b997ec | 2026-08-15T00:00:00-03:00 |
| STV-MAPA-COMPLEMENTO-512-MASKS-V7-BETA | obsidian | research/linhagens/stv/STV-mapa-complemento-512-masks-v7-beta.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v7_beta.md | badb91113823da1631f9b29740b4131c7f8d869e14833bfd5dee0f802689cc2a | 2026-08-15T00:00:00-03:00 |
| STV-MAPA-COMPLEMENTO-512-MASKS-V8-BETA | obsidian | research/linhagens/stv/STV-mapa-complemento-512-masks-v8-beta.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v8_beta.md | aea31251c47f0fca11021fb0ac4f666ce92d2781e44ecfff7b2d1c00a19f1ddc | 2026-08-15T00:00:00-03:00 |
| STV-MAPA-COMPLEMENTO-512-MASKS-V9-BETA | obsidian | research/linhagens/stv/STV-mapa-complemento-512-masks-v9-beta.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v9_beta.md | fa21b1955aced36b9abadc3319f8c5f8272c6e76d4b99ea64c22956729058431 | 2026-08-15T00:00:00-03:00 |
| STV-MAPA-COMPLEMENTO-512-MASKS-V10-BETA | obsidian | research/linhagens/stv/STV-mapa-complemento-512-masks-v10-beta.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v10_beta.md | fc1dc820b022f02eb800f4165a6efaa6ceec36d941dcba2b92c6eb1648e801f2 | 2026-08-15T00:00:00-03:00 |
| STV-MAPA-COMPLEMENTO-512-MASKS-V11-BETA | obsidian | research/linhagens/stv/STV-mapa-complemento-512-masks-v11-beta.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v11_beta.md | 3c841ecc6d2be8dc0791f6be20d8fd99c710a687c8882f405f4c17bfb023e4bc | 2026-08-15T00:00:00-03:00 |
| STV-MAPA-COMPLEMENTO-512-MASKS-V12-BETA | obsidian | research/linhagens/stv/STV-mapa-complemento-512-masks-v12-beta.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v12_beta.md | 856f6e7908c4ca8daefc117ef0d16a74c8c67a9c6b5aa39494852654f089feed | 2026-08-15T00:00:00-03:00 |
| STV-MAPA-COMPLEMENTO-512-MASKS-FINAL-V1 | obsidian | research/linhagens/stv/STV-mapa-complemento-512-masks-final-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_final_v1.md | f954dc8eb3edd37e180755464114bf8092cd07f21ee4588b0a68b05fd954ece6 | 2026-08-15T00:00:00-03:00 |
| STV-MAPA-RRRRR-VS-K5-V1-BETA | obsidian | research/linhagens/stv/STV-mapa-rrrrr-vs-k5-v1-beta.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_rrrrr_vs_k5_v1_beta.md | e055722ab124dba2ef2928ebac1f28db9b76853a642dc5e2f21934effe0bb503 | 2026-08-15T00:00:00-03:00 |
| STV-MAPA-ESTRATOS-NAO-GLOBAIS-S1-309-V1 | obsidian | research/linhagens/stv/STV-mapa-estratos-nao-globais-s1-309-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_estratos_nao_globais_s1_309_v1.md | 8a6e6d33f0b254189a1590934ca9493f0ad6be7ab6fdc2039fce2925decd9c30 | 2026-08-15T00:00:00-03:00 |
| STV-REFINO-ORBITAS-RISCO-COMPLEMENTO-V1-BETA | obsidian | research/linhagens/stv/STV-refino-orbitas-risco-complemento-v1-beta.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_orbitas_risco_complemento_v1_beta.md | 9f5ade38d95c5483fd12b6682609075de2827fef9fbd59ea74a59e5c77812a69 | 2026-08-15T00:00:00-03:00 |
| STV-REFINO-ORBITAS-TRIANGULO-BORDAS-V1-BETA | obsidian | research/linhagens/stv/STV-refino-orbitas-triangulo-bordas-v1-beta.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_orbitas_triangulo_bordas_v1_beta.md | 0775e97b8c7be4395bb99ca7755e757609f1815f8d7a49c99d0f728a95785da8 | 2026-08-15T00:00:00-03:00 |
| STV-REFINO-L0-ASSINATURAS-21-31-V1-BETA | obsidian | research/linhagens/stv/STV-refino-l0-assinaturas-21-31-v1-beta.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_l0_assinaturas_21_31_v1_beta.md | 9b3ee804b6d778e83088aae429bcd8232c8cc0ee7f66ebc1394d7f44696dc263 | 2026-08-15T00:00:00-03:00 |
| STV-REFINO-L0-ASSINATURA-41-V1-BETA | obsidian | research/linhagens/stv/STV-refino-l0-assinatura-41-v1-beta.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_l0_assinatura_41_v1_beta.md | 86bef74cbbdfb228c736a9e8b3edef2f18829256b2661f6d352b247b3af63dac | 2026-08-15T00:00:00-03:00 |
| STV-REFINO-ASSINATURA-32-V1-BETA | obsidian | research/linhagens/stv/STV-refino-assinatura-32-v1-beta.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_32_v1_beta.md | d396c5157d8f8fd06e90f715eef3fdd73f87b2999ef6c58febd49d40c122f1f2 | 2026-08-15T00:00:00-03:00 |
| STV-REFINO-ASSINATURA-22-V1-BETA | obsidian | research/linhagens/stv/STV-refino-assinatura-22-v1-beta.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_22_v1_beta.md | b4ea1854bfad75ecd4c44d159b146aed986c7f7ddaecd51b675c9e489f70d1e8 | 2026-08-15T00:00:00-03:00 |
| STV-REFINO-ASSINATURA-30-V1-BETA | obsidian | research/linhagens/stv/STV-refino-assinatura-30-v1-beta.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_30_v1_beta.md | 9a2977d4f37b0729580ec957bdf0de12841d6ab56c57a47bd7ec8ebfc04b3441 | 2026-08-15T00:00:00-03:00 |
| STV-REFINO-ASSINATURA-11-V1-BETA | obsidian | research/linhagens/stv/STV-refino-assinatura-11-v1-beta.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_11_v1_beta.md | e6258b3447fb8a391af72691509908e7aebdadc9bd47a044df4c18c6da729387 | 2026-08-15T00:00:00-03:00 |
| STV-REFINO-ASSINATURA-12-V1-BETA | obsidian | research/linhagens/stv/STV-refino-assinatura-12-v1-beta.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_12_v1_beta.md | f005234a65da01d1cb4695464e48a33137313f9195c30a24762746507854b548 | 2026-08-15T00:00:00-03:00 |
| STV-REFINO-ASSINATURA-51-V1-BETA | obsidian | research/linhagens/stv/STV-refino-assinatura-51-v1-beta.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_51_v1_beta.md | 0da2cb391b477b611dee5851a5ef3b1641d4f0249c8d634e0c4fb81347d3b342 | 2026-08-15T00:00:00-03:00 |
| STV-REFINO-BORDAS-PURAS-20-40-V1-BETA | obsidian | research/linhagens/stv/STV-refino-bordas-puras-20-40-v1-beta.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_bordas_puras_20_40_v1_beta.md | 360857e51a9d26edbf4db1fec78d4c72c37448a01f8387ccb9ecb99df5841d6b | 2026-08-15T00:00:00-03:00 |
| STV-REFINO-EXTREMOS-10-50-V1-BETA | obsidian | research/linhagens/stv/STV-refino-extremos-10-50-v1-beta.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_extremos_10_50_v1_beta.md | 0a1372a2a6ba616048f51012595ac4555337327d217bf943a3d312f04fd5ba65 | 2026-08-15T00:00:00-03:00 |
| STV-REFINO-SALDO-V12-11-MASKS-V1-BETA | obsidian | research/linhagens/stv/STV-refino-saldo-v12-11-masks-v1-beta.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_saldo_v12_11_masks_v1_beta.md | 1e11f2bf5870e7cd4e30ba19a61af6e6b804a04ff586871a5df543773a39cdb7 | 2026-08-15T00:00:00-03:00 |
| STV-FORMULAS-QUADRATICAS-ANCORADAS-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-formulas-quadraticas-ancoradas-c4-gamma-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quadraticas_ancoradas_c4_gamma_v1.md | af86c7b4ec4c244fc00fe576092450d01f448d98363f0552ca852a7b49f938ba | 2026-08-15T00:00:00-03:00 |
| STV-FORMULAS-QUADRATICAS-INTERNAS-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-formulas-quadraticas-internas-c4-gamma-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quadraticas_internas_c4_gamma_v1.md | 05794a267aafa44dac7835134fa14b2124727493ce0f9028e2c0e36d47b9908a | 2026-08-15T00:00:00-03:00 |
| STV-FORMULAS-CUBICAS-TAMANHO48-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-formulas-cubicas-tamanho48-c4-gamma-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho48_c4_gamma_v1.md | 40dacfba21c0203082796dce9df32833563cf85b15d08b4bc39a1c926e8d17ec | 2026-08-15T00:00:00-03:00 |
| STV-FORMULAS-CUBICAS-TAMANHO12-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-formulas-cubicas-tamanho12-c4-gamma-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho12_c4_gamma_v1.md | 3b38608ab00cb4b672ddc65350b3536307f4394e1d7eff9c343a5836dae73c6f | 2026-08-15T00:00:00-03:00 |
| STV-FORMULAS-CUBICAS-TAMANHO24-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-formulas-cubicas-tamanho24-c4-gamma-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho24_c4_gamma_v1.md | f07e3cb6d02f3ce56f588a8fcfa8ae2bd8f8f788f4a055a8d9361ad0d0b01165 | 2026-08-15T00:00:00-03:00 |
| STV-FORMULAS-QUARTICAS-TAMANHO24-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-formulas-quarticas-tamanho24-c4-gamma-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho24_c4_gamma_v1.md | 5789eb6a1b950e29ddbceae205f16d21bbe86d992877031ba1d4cdad4ad36f40 | 2026-08-15T00:00:00-03:00 |
| STV-FORMULAS-QUARTICAS-TAMANHO48-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-formulas-quarticas-tamanho48-c4-gamma-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho48_c4_gamma_v1.md | 18c59c1e35471969b16acfc84e310033c618e2ad6ef1bd2e86356b04d13ad220 | 2026-08-15T00:00:00-03:00 |
| STV-FORMULAS-QUARTICAS-TAMANHO12-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-formulas-quarticas-tamanho12-c4-gamma-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho12_c4_gamma_v1.md | 2805acccef847155c026380d70c80c2c328aa73b1b41cf10ecefbe50913e2623 | 2026-08-15T00:00:00-03:00 |
| STV-FORMULAS-QUINTICAS-TAMANHO24-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-formulas-quinticas-tamanho24-c4-gamma-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quinticas_tamanho24_c4_gamma_v1.md | 68ee450efebadf30b0a1e9498433dd0e9db5af674a2e7be6283285ad65648898 | 2026-08-15T00:00:00-03:00 |
| STV-FORMULAS-QUINTICAS-TAMANHO12-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-formulas-quinticas-tamanho12-c4-gamma-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quinticas_tamanho12_c4_gamma_v1.md | e57ea1e956e15adccc40e8142f64393e3a171b6f1b15e54e14bf12b54c64b191 | 2026-08-15T00:00:00-03:00 |
| STV-SUBTOTAL-CUBICO-FECHADO-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-subtotal-cubico-fechado-c4-gamma-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_cubico_fechado_c4_gamma_v1.md | 46a2a6d98f258251ca6e4caabea15b38958f5f72361c931ba1ebe24f36014d50 | 2026-08-15T00:00:00-03:00 |
| STV-SUBTOTAL-QUARTICO-48-24-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-subtotal-quartico-48-24-c4-gamma-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quartico_48_24_c4_gamma_v1.md | 1a6f4c6c6e9439b8d054d634499bf6d900d03570cd54a849ca2fac099dd363ca | 2026-08-15T00:00:00-03:00 |
| STV-SUBTOTAL-QUINTICO-TAMANHO48-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-subtotal-quintico-tamanho48-c4-gamma-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_tamanho48_c4_gamma_v1.md | c189e55858fa4e9c03e10ae87de5d0ea21eb0e68fd1353f6c567193a86f25585 | 2026-08-15T00:00:00-03:00 |
| STV-SUBTOTAL-QUINTICO-48-24-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-subtotal-quintico-48-24-c4-gamma-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_48_24_c4_gamma_v1.md | 74a1eaf1152e924a0a47501f95bb217f2425c460281b3053762c05695865b222 | 2026-08-15T00:00:00-03:00 |
| STV-SUBTOTAL-QUINTICO-48-24-12-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-subtotal-quintico-48-24-12-c4-gamma-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_48_24_12_c4_gamma_v1.md | 462c5508ecbe812ba7bb429dd47c8b4ab1874765cbae78a45f01f7d131bad662 | 2026-08-15T00:00:00-03:00 |
| STV-SUBTOTAL-SEXTICO-TAMANHO48-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-subtotal-sextico-tamanho48-c4-gamma-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_tamanho48_c4_gamma_v1.md | 1c397430cfeadbfa7822d236413f1eb4abe9b01fb31f24a19cb7bd97562d47ed | 2026-08-15T00:00:00-03:00 |
| STV-SUBTOTAL-SEXTICO-TAMANHO24-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-subtotal-sextico-tamanho24-c4-gamma-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_tamanho24_c4_gamma_v1.md | 6fe9386b23fcade6a77a6d1fdfa880ce8568ddeb56737597279cd3e076ea5351 | 2026-08-15T00:00:00-03:00 |
| STV-SUBTOTAL-SEXTICO-48-24-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-subtotal-sextico-48-24-c4-gamma-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_48_24_c4_gamma_v1.md | 8217f47a05715a8c28240032bd6fe2cc2057596491690c69cd77b29746757d3d | 2026-08-15T00:00:00-03:00 |
| STV-SUBTOTAL-SEXTICO-48-24-12-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-subtotal-sextico-48-24-12-c4-gamma-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_48_24_12_c4_gamma_v1.md | 4d63bd4bb2dc710416f9a0fed6b5c301f8696b2455e6f397d8a9486d0fd5dc0a | 2026-08-15T00:00:00-03:00 |
| STV-CLASSIFICACAO-CLASSES-SUPORTE-T5-LINEAR-V1-BETA | obsidian | research/linhagens/stv/STV-classificacao-classes-suporte-t5-linear-v1-beta.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_classes_suporte_t5_linear_v1_beta.md | e073d46b88d78ce50556f29394a33ebd79eb5e5b6dfa2a8680e19c3c0bf0c277 | 2026-08-15T00:00:00-03:00 |
| STV-CLASSIFICACAO-QUADRATICA-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-classificacao-quadratica-c4-gamma-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_quadratica_c4_gamma_v1.md | 78370d056f4380ca573d581ca9550e00047f46fcb3bb7de038a2c5f6ed3c2a0a | 2026-08-15T00:00:00-03:00 |
| STV-CLASSIFICACAO-CUBICA-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-classificacao-cubica-c4-gamma-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_cubica_c4_gamma_v1.md | bc53914597575cd64d2d47deab2f3b0b80bddc9639c9f5fd594b9d50c427edc7 | 2026-08-15T00:00:00-03:00 |
| STV-CLASSIFICACAO-QUARTICA-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-classificacao-quartica-c4-gamma-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_quartica_c4_gamma_v1.md | 4bba288f484ae443714708051d3fa72c473a08d3fedec0572428978e3a93af64 | 2026-08-15T00:00:00-03:00 |
| STV-CLASSIFICACAO-QUINTICA-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-classificacao-quintica-c4-gamma-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_quintica_c4_gamma_v1.md | a5216999b1d7a2abee437aa805edd035701d0515c9f81d48a5398fa4d56a9719 | 2026-08-15T00:00:00-03:00 |
| STV-CLASSIFICACAO-SEXTICA-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-classificacao-sextica-c4-gamma-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_sextica_c4_gamma_v1.md | e3ff569c540ed5905b539a2293d1c074fab8193618f75095344031371ac4e435 | 2026-08-15T00:00:00-03:00 |
| STV-CLASSIFICACAO-SETIMA-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-classificacao-setima-c4-gamma-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_setima_c4_gamma_v1.md | 3d6c27255fc27c801880f5a95e1171e7fc39f4e56efe049d9f5927ec4bce9d19 | 2026-08-15T00:00:00-03:00 |
| STV-CLASSIFICACAO-EXCECOES-AGREGADOS-E7-V1 | obsidian | research/linhagens/stv/STV-classificacao-excecoes-agregados-e7-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_excecoes_agregados_e7_v1.md | 24b5fa76f92ac41dc285d6b60a115029c094e23b0eee223813068b9012d2dd0e | 2026-08-15T00:00:00-03:00 |
| STV-DOSSIE-C6 | obsidian | research/linhagens/stv/STV-dossie-c6.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/DOSSIE_C6.md | 6700f1b4bd9442429000d9d1b4a3760d090ee5f3ba18324379cb64267d00312f | 2026-08-15T00:00:00-03:00 |
| STV-STATUS-GLOBAL-POS-512 | obsidian | research/linhagens/stv/STV-status-global-pos-512.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/STATUS_GLOBAL_POS_512.md | 0c3cd1b840178d61b61a492f93aa1b47f82aaf1523baf84b03b2f26870b5d029 | 2026-08-15T00:00:00-03:00 |
| STV-SCHEDULER-PESQUISA | obsidian | research/linhagens/stv/STV-scheduler-pesquisa.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/SCHEDULER_PESQUISA.md | b94408e74da03d6a4e520d10f928e0f77939dc4c2ac8b239af6feab6fef93b51 | 2026-08-15T00:00:00-03:00 |
| STV-PLANEJAMENTO-EXTRACAO-MAXIMA | obsidian | research/linhagens/stv/STV-planejamento-extracao-maxima.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/PLANEJAMENTO_EXTRACAO_MAXIMA.md | 1993ad3c6a7c8a74aa8b98ca712a756bd7156bb7fe1d9c7c97fe23a2935e9830 | 2026-08-15T00:00:00-03:00 |
| STV-AUDITORIA-TAUTOLOGIA-C6-RESULTADO | obsidian | research/linhagens/stv/STV-auditoria-tautologia-c6-resultado.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/validacoes/auditoria_tautologia_c6_resultado.md | 42c878b67768c5398538f2b9d40ed7c05f6fb3585a16fb36bc8153c9f2c4c2dd | 2026-08-15T00:00:00-03:00 |
| STV-C6-PALEY-MODULAR-REPORT | obsidian | research/linhagens/stv/STV-c6-paley-modular-report.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/exploratorio_c6/c6_paley_modular_report.md | 3f870b9a3f5ef7e3d57ab2819164394a15d805def6ad1300c66b96ae31d2846c | 2026-08-15T00:00:00-03:00 |
| STV-AUDITORIA-ACESSO-DICKSON-1935-T-D | obsidian | research/linhagens/stv/STV-auditoria-acesso-dickson-1935-t-d.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_ACESSO_DICKSON_1935_T_D.md | 659696d4c6f6d6561c56e533252a04e5067a35e6038e5c22b779e5b9d52960a0 | 2026-08-15T00:00:00-03:00 |
| STV-AUDITORIA-CAMERON-GOETHALS-SEIDEL-1978-SUBCONSTITU | obsidian | research/linhagens/stv/STV-auditoria-cameron-goethals-seidel-1978-subconstitu.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_CAMERON_GOETHALS_SEIDEL_1978_SUBCONSTITUINTES.md | c13d9c628022b03889fb2f34cad8cf30783c9177759a50f164b9f49ef8446039 | 2026-08-15T00:00:00-03:00 |
| STV-AUDITORIA-EVANS-PULHAM-SHEEHAN-1981 | obsidian | research/linhagens/stv/STV-auditoria-evans-pulham-sheehan-1981.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_EVANS_PULHAM_SHEEHAN_1981.md | e0ff70190484d6fe1dad00eb6be09882d4b90d182b98376eda2311f0eb9a583e | 2026-08-15T00:00:00-03:00 |
| STV-AUDITORIA-PRECEDENCIA-FINAL-K5-C3-T5-PLANO | obsidian | research/linhagens/stv/STV-auditoria-precedencia-final-k5-c3-t5-plano.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_PRECEDENCIA_FINAL_K5_C3_T5_PLANO.md | f5c7d89dcc904961d35d83a57a33e424b4bd0759d30e3f90778ae71843829c38 | 2026-08-15T00:00:00-03:00 |
| STV-AUDITORIA-SELBERG-DIXON-LEMA-J | obsidian | research/linhagens/stv/STV-auditoria-selberg-dixon-lema-j.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_SELBERG_DIXON_LEMA_J.md | 2e4adf20763a3f37bdac9c2867dd5cecebd00122af7f29f1d2758048b51d1b93 | 2026-08-15T00:00:00-03:00 |
| STV-BUSCA-CAMADA-ESTRUTURAL-REGULARIDADE-SRG-2026-07-2 | obsidian | research/linhagens/stv/STV-busca-camada-estrutural-regularidade-srg-2026-07-2.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_CAMADA_ESTRUTURAL_REGULARIDADE_SRG_2026-07-23.md | 6051bb5565fc40097fb650ecea0a816ada1ed0d7a30e0a72e3c9f7107231ad6f | 2026-08-15T00:00:00-03:00 |
| STV-BUSCA-CITACOES-EPS-CICLOTOMICAS-2026-07-23 | obsidian | research/linhagens/stv/STV-busca-citacoes-eps-ciclotomicas-2026-07-23.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_CITACOES_EPS_CICLOTOMICAS_2026-07-23.md | b96e7c42b87914e4b9a9ddb068760855692cf3ad3d642b057186033fce9fcb9e | 2026-08-15T00:00:00-03:00 |
| STV-BUSCA-DICKSON-1935-CICLOTOMIA-ORDEM5 | obsidian | research/linhagens/stv/STV-busca-dickson-1935-ciclotomia-ordem5.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_DICKSON_1935_CICLOTOMIA_ORDEM5.md | 8f94298c54c84281887fa80d50cf452f93d9751564e4a5a6c53f2269663390b1 | 2026-08-15T00:00:00-03:00 |
| STV-BUSCA-EXTERNA-PRECEDENCIA-K5-C3-2026-07-23 | obsidian | research/linhagens/stv/STV-busca-externa-precedencia-k5-c3-2026-07-23.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_EXTERNA_PRECEDENCIA_K5_C3_2026-07-23.md | 79cdb9f1431a1341fa0f21c8fa46c4c6faa15244b2737ec9bf2453af5143260f | 2026-08-15T00:00:00-03:00 |
| STV-BUSCA-FORMULA-K4-G2Q-2026-07-27 | obsidian | research/linhagens/stv/STV-busca-formula-k4-g2q-2026-07-27.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_FORMULA_K4_G2Q_2026-07-27.md | 269858799020f15bf059a0b74c8cddfc0ad12d4154b7de698a741b1fabb16999 | 2026-08-15T00:00:00-03:00 |
| STV-BUSCA-INTERSECOES-ORDEM4-PALEY-2026-07-23 | obsidian | research/linhagens/stv/STV-busca-intersecoes-ordem4-paley-2026-07-23.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_INTERSECOES_ORDEM4_PALEY_2026-07-23.md | c6731eb3fc57dfe83a3b650bf7361773a79a163dd78e0ef712bc18a92367973b | 2026-08-15T00:00:00-03:00 |
| STV-BUSCA-K4-G2Q-FOUR-CLIQUES-2026-07-27 | obsidian | research/linhagens/stv/STV-busca-k4-g2q-four-cliques-2026-07-27.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_K4_G2Q_FOUR_CLIQUES_2026-07-27.md | 5417ccf52e7a9b3ebcddce194595d63102037a9a9bdba5d68da3017d96ac8c60 | 2026-08-15T00:00:00-03:00 |
| STV-BUSCA-PAIRWISE-SQUARE-DIFFERENCES-2026-07-23 | obsidian | research/linhagens/stv/STV-busca-pairwise-square-differences-2026-07-23.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_PAIRWISE_SQUARE_DIFFERENCES_2026-07-23.md | a874b05e3205b73e5a1fb93b47875a065bdd51014668b95e90566bf8bc15c3d7 | 2026-08-15T00:00:00-03:00 |
| STV-BUSCA-TERMOS-SEM-NOTACAO-K4-G2Q-2026-07-28 | obsidian | research/linhagens/stv/STV-busca-termos-sem-notacao-k4-g2q-2026-07-28.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_TERMOS_SEM_NOTACAO_K4_G2Q_2026-07-28.md | 6533f9daf2e3cbc09b56deff3a59fd6b91c8eb934170819c346ef97f147595b0 | 2026-08-15T00:00:00-03:00 |
| STV-CONSOLIDACAO-PRECEDENCIA-K5-C3-T5-2026-07-28 | obsidian | research/linhagens/stv/STV-consolidacao-precedencia-k5-c3-t5-2026-07-28.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/referencias/CONSOLIDACAO_PRECEDENCIA_K5_C3_T5_2026-07-28.md | c6213072fbf9c4488a6e06626526d986d42d5f7f3130fc095a2f6349f66d9efe | 2026-08-15T00:00:00-03:00 |
| STV-FICHAMENTO-BUCHAEV-TSFASMAN-2026-QR-LENGTH-4-5 | obsidian | research/linhagens/stv/STV-fichamento-buchaev-tsfasman-2026-qr-length-4-5.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_BUCHAEV_TSFASMAN_2026_QR_LENGTH_4_5.md | a952b723884c39877dbed725fa6892c0db084a1e2521f544a36e3937f4546efa | 2026-08-15T00:00:00-03:00 |
| STV-FICHAMENTO-ESTADO-DA-ARTE | obsidian | research/linhagens/stv/STV-fichamento-estado-da-arte.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_ESTADO_DA_ARTE.md | 1aa7a48bd00570ef53821b2bf0d6c858bc8134f67379c9db9cac6f65b85447f7 | 2026-08-15T00:00:00-03:00 |
| STV-FICHAMENTO-EVANS-PULHAM-SHEEHAN-1981-K4 | obsidian | research/linhagens/stv/STV-fichamento-evans-pulham-sheehan-1981-k4.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_EVANS_PULHAM_SHEEHAN_1981_K4.md | 70f62a3072a375722b9eb4c04ba34de05c56aa3f44fe679bdad5fc1b4a309574 | 2026-08-15T00:00:00-03:00 |
| STV-FICHAMENTO-KOVACIKOVA-2018-INDUCED-SUBGRAPHS-SRG | obsidian | research/linhagens/stv/STV-fichamento-kovacikova-2018-induced-subgraphs-srg.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_KOVACIKOVA_2018_INDUCED_SUBGRAPHS_SRG.md | a06e771050a77d03375b1145164fd2f4cab662dd7376b9225ef8c7e507dba5b6 | 2026-08-15T00:00:00-03:00 |
| STV-PRECEDENCIA-C5-T5 | obsidian | research/linhagens/stv/STV-precedencia-c5-t5.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/referencias/PRECEDENCIA_C5_T5.md | 7fd0c32e925d32eb1429dc251b1bd5ffe4485d0699c6134f456c314ec7a320f8 | 2026-08-15T00:00:00-03:00 |
| STV-TRANSCRICAO-CARLITZ-1956-EQUACAO-DIAGONAL | obsidian | research/linhagens/stv/STV-transcricao-carlitz-1956-equacao-diagonal.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_CARLITZ_1956_EQUACAO_DIAGONAL.md | 9466288421b3b41e8a861b71e739c615dd9fa2bfb438926f97dd60de4fefdc0b | 2026-08-15T00:00:00-03:00 |
| STV-TRANSCRICAO-DICKSON-1935-COMPOSITE-E20 | obsidian | research/linhagens/stv/STV-transcricao-dickson-1935-composite-e20.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_DICKSON_1935_COMPOSITE_E20.md | 1b5958dae1f9e8535c3dc0120abbaa71fd40ec6ecf22565b2f9351bd3fd99b4e | 2026-08-15T00:00:00-03:00 |
| STV-TRANSCRICAO-KATRE-RAJWADE-1985-ORDEM5 | obsidian | research/linhagens/stv/STV-transcricao-katre-rajwade-1985-ordem5.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_KATRE_RAJWADE_1985_ORDEM5.md | 65d485026617fa42f89005fea789be4cedbfdfa34c44f2116704d322c99d1891 | 2026-08-15T00:00:00-03:00 |
| STV-TRANSCRICAO-KATRE-RAJWADE-1987-JACOBSTHAL-ORDEM4 | obsidian | research/linhagens/stv/STV-transcricao-katre-rajwade-1987-jacobsthal-ordem4.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md | 99c4869b3d091c871cd31c495b07fb89ce08e5dbe504714d3c7d28ca75a9fd94 | 2026-08-15T00:00:00-03:00 |
| STV-TRANSCRICAO-PARNAMI-AGRAWAL-RAJWADE-1982-AIJ-JACOB | obsidian | research/linhagens/stv/STV-transcricao-parnami-agrawal-rajwade-1982-aij-jacob.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_PARNAMI_AGRAWAL_RAJWADE_1982_AIJ_JACOBI.md | 5ad937c72050d256e0aa45b04eea597586447304c6c879d9285772bf6b115300 | 2026-08-15T00:00:00-03:00 |
| STV-VARREDURA-CITACOES-ABLMP-K4-G2Q-2026-07-28 | obsidian | research/linhagens/stv/STV-varredura-citacoes-ablmp-k4-g2q-2026-07-28.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/referencias/VARREDURA_CITACOES_ABLMP_K4_G2Q_2026-07-28.md | 9ddcbfc4180f5d9f4e7c00aa8d29a65db344b9fb05ffab7d83228db9a075815b | 2026-08-15T00:00:00-03:00 |
| STV-H-001-GENUS2-A2-GOVERNS-W3 | obsidian | research/linhagens/stv/STV-h-001-genus2-a2-governs-w3.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/w3_langlands/hipoteses/H-001_genus2_a2_governs_W3.md | 9d1ec7f9fdf85b9140fe4fa0b284360eb08548d49a267a6ee24d75e804316719 | 2026-08-15T00:00:00-03:00 |
| STV-H-002-GENUS2-A1-SUM-GOVERNS-W3 | obsidian | research/linhagens/stv/STV-h-002-genus2-a1-sum-governs-w3.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/w3_langlands/hipoteses/H-002_genus2_a1_sum_governs_W3.md | c873bba05c5168edfdc4d105cf96d56fb748d4d021ff0849c1d853625aa56681 | 2026-08-15T00:00:00-03:00 |
| STV-AVANCOS | obsidian | research/linhagens/stv/STV-avancos.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/avancos.md | b1490f0d9a799befac0508c2db3c8a954d76055805fd63dfe1d3f6963479902c | 2026-08-15T00:00:00-03:00 |
| STV-DIARIO | obsidian | research/linhagens/stv/STV-diario.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/diario.md | 1943dc943f00daa042742532d582c6126a7dbd2bf8b4e3b258d7fd582b0a1525 | 2026-08-15T00:00:00-03:00 |
| STV-DIRECOES | obsidian | research/linhagens/stv/STV-direcoes.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/direcoes.md | 82aa5e981a75517071b5947cc5df06036b2ee041d8eec18672ec2facb3e3dce1 | 2026-08-15T00:00:00-03:00 |
| STV-ESTADO-HISTORICO | obsidian | research/linhagens/stv/STV-estado-historico.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/estado-historico.md | ba7d60c60df5bcf7c4195b8ca39d8003d0e84e35ca9a815e2c337de3d9564da7 | 2026-08-15T00:00:00-03:00 |
| STV-ESTADO | obsidian | research/linhagens/stv/STV-estado.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/estado.md | 640903a2b55f3e82f26833d36961e88c60563b832bcca1890ddebc773ab93227 | 2026-08-15T00:00:00-03:00 |
| STV-FILA | obsidian | research/linhagens/stv/STV-fila.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/propostas/fila.md | c863aa7a68a2854ccf18eeffa6e5f7030fb7b985340c6ae5035d8ea2b05e97ac | 2026-08-15T00:00:00-03:00 |
| STV-TEMPLATE-PROPOSTA | obsidian | research/linhagens/stv/STV-template-proposta.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/propostas/TEMPLATE-proposta.md | ec1490ff3cce8443e47e5de225581edf7a0f830990cafba24be4dcd2630ca99a | 2026-08-15T00:00:00-03:00 |
| STV-B-001 | obsidian | research/linhagens/stv/STV-B-001.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/lab/briefings/B-001-normalizacao-v2-precedente-c075.md | 5818e6fc6f1a874b0fbce82548164cb6c9a1762b28e61262335ae19a9ce26a38 | 2026-08-15T00:00:00-03:00 |
| STV-TEMPLATE-BRIEFING | obsidian | research/linhagens/stv/STV-template-briefing.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/lab/briefings/TEMPLATE-briefing.md | 8b138556c11083f2105cb6610b21f2d1f0f92d6f0a01bfc85f057dc807358810 | 2026-08-15T00:00:00-03:00 |
| STV-N-001 | obsidian | research/linhagens/stv/STV-N-001.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/lab/notas/N-001-validacao-numerica-c075-cadeia-s512-c3-k5.md | 014d558fa9edcbef63e5276a20bf6dd0f84555fe163623085e95c1f383d11b39 | 2026-08-15T00:00:00-03:00 |
| STV-TEMPLATE-NOTA | obsidian | research/linhagens/stv/STV-template-nota.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/lab/notas/TEMPLATE-nota.md | b4f0e79d7d4ce9432c37552d493156b344e58d7e2ac3ce3e097d34d3ed091594 | 2026-08-15T00:00:00-03:00 |
| STV-AUDITORIA-AGREGADOS-CORRIGIDOS-TRIVIAIS-V1 | obsidian | research/linhagens/stv/STV-auditoria-agregados-corrigidos-triviais-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_agregados_corrigidos_triviais_v1.md | 808aa1f09c6af83fb0216cfc1d644d25dfb227b52869f9d1531c0084098fe070 | 2026-08-18T00:00:00-03:00 |
| STV-AUDITORIA-BETA-FRONTEIRA-DEGENERADA-3F2-U-V1 | obsidian | research/linhagens/stv/STV-auditoria-beta-fronteira-degenerada-3f2-u-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_beta_fronteira_degenerada_3f2_U_v1.md | 6036d2a06541f30f1482ffff71a8cf0d8f7f04c918f86828dcd7353d478a302b | 2026-08-18T00:00:00-03:00 |
| STV-AUDITORIA-BETA-ROTA-DIXON-GREENE-V1 | obsidian | research/linhagens/stv/STV-auditoria-beta-rota-dixon-greene-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_beta_rota_dixon_greene_v1.md | 38a9c64f4f85680eba039577843fbe3bd989007fa3f352676cba8a7d66bbb52c | 2026-08-18T00:00:00-03:00 |
| STV-AUDITORIA-CANCELAMENTO-GRAU7-GRAU8-MULTI-PRIMOS-V1 | obsidian | research/linhagens/stv/STV-auditoria-cancelamento-grau7-grau8-multi-primos-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_cancelamento_grau7_grau8_multi_primos_v1.md | c9a23bec0d426f66fa67c8b0cb17ddd2e586cfdc85e2659618500e52d7e5f06b | 2026-08-18T00:00:00-03:00 |
| STV-AUDITORIA-CANCELAMENTO-GRAU8-CAUDA-P41-V1 | obsidian | research/linhagens/stv/STV-auditoria-cancelamento-grau8-cauda-p41-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_cancelamento_grau8_cauda_p41_v1.md | ca3fdd9e01c88d9ecf784e02b60caa28bc2cd854bd7e6d2e8e4d8abb7e76a5d5 | 2026-08-18T00:00:00-03:00 |
| STV-AUDITORIA-CONGRUENCIA-CONTAGENS-PADROES-E7-E8-V1 | obsidian | research/linhagens/stv/STV-auditoria-congruencia-contagens-padroes-e7-e8-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_congruencia_contagens_padroes_e7_e8_v1.md | 42014d1872edf6b9fed0bd2c91afa50afcd26b5fb2990a8c8c9a32698d49f611 | 2026-08-18T00:00:00-03:00 |
| STV-AUDITORIA-CONSTANCIA-ORBITAL-P41-SEM-BASELINE-GRAU | obsidian | research/linhagens/stv/STV-auditoria-constancia-orbital-p41-sem-baseline-grau.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_constancia_orbital_p41_sem_baseline_grau7_v1.md | 645770217067d14a715536a03eb5a32a9645f8443df2871308b816cbe4d4e5cd | 2026-08-18T00:00:00-03:00 |
| STV-AUDITORIA-FALHA-P41-SEM-BASELINE-GRAU7-V1 | obsidian | research/linhagens/stv/STV-auditoria-falha-p41-sem-baseline-grau7-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_falha_p41_sem_baseline_grau7_v1.md | c2415927c81c1e8cb54a362a4d7bb575077b8b9ba4cc4b6516fe9e15633435f9 | 2026-08-18T00:00:00-03:00 |
| STV-AUDITORIA-PROMOCAO-S512-C3-K5-V1 | obsidian | research/linhagens/stv/STV-auditoria-promocao-s512-c3-k5-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_promocao_s512_c3_k5_v1.md | 4dbdcf90c8defd20937e7d70955dba55dbe3cdead1d1ca2347efe841e18b341a | 2026-08-18T00:00:00-03:00 |
| STV-AUDITORIA-SPLIT-IRRED-SELBERG-J-V1 | obsidian | research/linhagens/stv/STV-auditoria-split-irred-selberg-j-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_split_irred_selberg_j_v1.md | 3d1aeb5de18d0f80fd017d79b142ca8313b3661faa3ca4bf2abbd73fed9b8059 | 2026-08-18T00:00:00-03:00 |
| STV-AUDITORIA-VETOR-DOMINANTE-SEM-BASELINE-GRAU7-V1 | obsidian | research/linhagens/stv/STV-auditoria-vetor-dominante-sem-baseline-grau7-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_vetor_dominante_sem_baseline_grau7_v1.md | 7221904ff3eaf545400e43317d5be310c564a94ab1dfb524c33b6789d76758ca | 2026-08-18T00:00:00-03:00 |
| STV-AUDITORIA-VETORES-RECORRENTES-SEM-BASELINE-GRAU7-V | obsidian | research/linhagens/stv/STV-auditoria-vetores-recorrentes-sem-baseline-grau7-v.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_vetores_recorrentes_sem_baseline_grau7_v1.md | 368da3176830abb79b60dda42b08a71bbdb04dbe25fa07837ec9634d9314cade | 2026-08-18T00:00:00-03:00 |
| STV-DIAGNOSTICO-NUCLEOS-RESIDUAIS-GRAU34-V1-BETA | obsidian | research/linhagens/stv/STV-diagnostico-nucleos-residuais-grau34-v1-beta.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_nucleos_residuais_grau34_v1_beta.md | 6a7aa964aa710cc144503a2e21d6aeb65394defe97082d068d1dc5f3f80c2a8a | 2026-08-18T00:00:00-03:00 |
| STV-DIAGNOSTICO-QUINTICAS-TAMANHO48-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-diagnostico-quinticas-tamanho48-c4-gamma-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_quinticas_tamanho48_c4_gamma_v1.md | 0faad9502956c8d3c6130ce350aa790042e95760ffffa37a4cb3baf752e066d4 | 2026-08-18T00:00:00-03:00 |
| STV-DIAGNOSTICO-SETIMAS-TAMANHO12-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-diagnostico-setimas-tamanho12-c4-gamma-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho12_c4_gamma_v1.md | da36c2cea3b66bc5043c197e1ab950b2ee4325c77d0ecc22f04ed97a2ba3bb81 | 2026-08-18T00:00:00-03:00 |
| STV-DIAGNOSTICO-SETIMAS-TAMANHO24-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-diagnostico-setimas-tamanho24-c4-gamma-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho24_c4_gamma_v1.md | 73e47534071e5fe08690161e82aed6f8983dacdf63bedbad52c0f43ae1bc075d | 2026-08-18T00:00:00-03:00 |
| STV-DIAGNOSTICO-SETIMAS-TAMANHO48-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-diagnostico-setimas-tamanho48-c4-gamma-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho48_c4_gamma_v1.md | a7bb42b31f8cdc2b8bce75d0d73b93d9128e6e47ae9d890a0630f031b81987e2 | 2026-08-18T00:00:00-03:00 |
| STV-DIAGNOSTICO-SETIMAS-TAMANHO8-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-diagnostico-setimas-tamanho8-c4-gamma-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho8_c4_gamma_v1.md | 705ca4186e5705a06f28bca758800ef5b5a7e7b846f7b15a28615a21ca0fae28 | 2026-08-18T00:00:00-03:00 |
| STV-DIAGNOSTICO-SEXTICAS-PEQUENAS-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-diagnostico-sexticas-pequenas-c4-gamma-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_pequenas_c4_gamma_v1.md | 2e4ed76e1b5fc239d28a0a63604f508d0f80197479d293355006295eb4974bad | 2026-08-18T00:00:00-03:00 |
| STV-DIAGNOSTICO-SEXTICAS-TAMANHO12-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-diagnostico-sexticas-tamanho12-c4-gamma-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_tamanho12_c4_gamma_v1.md | c13dd52d6116d1f570f458e1794e38b36fed46a3b74c7a872e72def450a4b8e1 | 2026-08-18T00:00:00-03:00 |
| STV-DIAGNOSTICO-SEXTICAS-TAMANHO24-C4-GAMMA-V1 | obsidian | research/linhagens/stv/STV-diagnostico-sexticas-tamanho24-c4-gamma-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_tamanho24_c4_gamma_v1.md | 64596c1bf64805d11e0fb0c5f47aa8c013ae245178e9b863561e39ff75e2b5c0 | 2026-08-18T00:00:00-03:00 |
| STV-DIAGNOSTICO-TRACO-CUBICO-REPRESENTANTE-LEGENDRE-V1 | obsidian | research/linhagens/stv/STV-diagnostico-traco-cubico-representante-legendre-v1.md | preparada | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_traco_cubico_representante_legendre_v1_beta.md | fc1b1af5fad89dd2a3587b9ed7a14168709c034bfb4e3a18c23c2f343c0404b5 | 2026-08-18T00:00:00-03:00 |
| C-043 | obsidian | research/evidencias/brain/C-043/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-09-06T11:14:57-03:00 |
| C-092 | obsidian | research/evidencias/brain/C-092/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-09-06T11:14:57-03:00 |
| C-093 | obsidian | research/evidencias/brain/C-093/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-09-06T11:14:58-03:00 |
| C-094 | obsidian | research/evidencias/brain/C-094/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-09-06T11:14:58-03:00 |
| C-112 | obsidian | research/evidencias/brain/C-112/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | 2026-09-06T11:14:58-03:00 |

## Regras da tabela

- `Origem atual` e `obsidian` nas fases `legado`, `preparada` e `validada`.
- `Origem atual` e `research` somente na fase `migrada`.
- `Destino` fica vazio somente em `legado`; nas demais fases e obrigatorio.
- `Origem legada` e `Hash legado` sao obrigatorios em **toda** fase, e `Hash legado` e o SHA-256
  hexadecimal dos bytes de `Origem legada` no instante do registro. Linha sem uma das duas colunas e recusada por
  `validateOwnership`, em qualquer fase.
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
atualizado_em: 2026-09-14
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

`aberta → aceita → em_tarefa → encerrada`, `em_tarefa → sem_desfecho`, e `aberta → recusada`.

- **`aceita`** e **`recusada`** são decisões do `planejador` (`DEC-004`), tomadas com
  critério declarado. O dono pode reverter qualquer uma, e não é esperado para nenhuma;
- **`recusada` exige motivo escrito.** Recusar é legítimo e não precisa de justificativa
  elaborada — mas **silêncio não é recusa**. Item parado sem decisão trava a fila e é
  exatamente o que a retrospectiva vai cobrar;
- **`encerrada`** exige apontar o que a resolveu.

### `sem_desfecho` — a saída de `em_tarefa` (`DEC-006`)

Até 2026-09-07 `em_tarefa` tinha entrada automática e **nenhuma saída**: quando a tarefa
derivada chegava a estado terminal, nada movia a oportunidade, e o rótulo passava a mentir para
a triagem seguinte. Medido em `T-167`: **25 oportunidades** nessa situação, **24** com tarefa
`concluida`. `DEC-006` decidiu que essa oportunidade ganha estado próprio.

- **o que `sem_desfecho` afirma:** nada resolveu esta oportunidade, e não há tarefa a caminho
  nem em curso. **Nada além disso** — não afirma que a oportunidade esteja errada, morta ou
  recusada, nem que não deva ser refeita;
- **`sem_desfecho` exige nomear a tarefa** que terminou sem resolver, como `recusada` exige
  motivo e `encerrada` exige artefato. Sem o `T-NNN` o rótulo seria afirmação sem referente,
  que é o mesmo defeito de `em_tarefa` sem tarefa. **A exigência é o rastro do próprio ato** — a
  entrada do `.log.md` com origem `oportunidades.js sem-desfecho` nomeando a tarefa —, e não uma
  citação solta no corpo: `node research/tarefas/T-170/outbox/codigo/medir-guarda-sem-desfecho.js`
  mediu em 2026-09-07T19:04:32-03:00 que a versão frouxa da regra era satisfeita por acidente por
  `{"total":663,"passariam_guarda_antiga":636,"pct_antiga":"95.9"}`, contra
  `"passariam_guarda_nova":0` pelo rastro;
- **a entrada é ato com rastro, não edição à mão:**
  `node research/ferramentas/oportunidades.js sem-desfecho --id OP-NNN --tarefa T-NNN --motivo "<o que a tarefa respondeu, e por que isso não resolve a OP>"`.
  O comando escreve o `estado` e a linha de histórico no mesmo ato, e recusa se a tarefa não
  estiver `concluida` ou se a oportunidade não estiver em `em_tarefa`;
- **quem move, e em que ponto do rito:** é ato de **quem conclui a tarefa** — o
  `revisor-integrador`, ao atestar a conformidade (`em_conformidade → concluida`). É o único
  ator que lê a outbox da tarefa e a oportunidade de origem no mesmo passo, e é o último ponto
  do rito em que alguém está olhando para o par. **Não há gancho automático**, e a razão está
  em `DEC-006` §6d/§6e: qualquer gancho depende do vínculo OP→tarefa, que hoje alcança 20 de 29
  pares, e fazer `tarefas.js` escrever em `research/oportunidades/` seria acoplamento novo —
  hoje ela só lê de lá. As duas coisas seguem decisão aberta do dono;
- **`sem_desfecho` não volta sozinha para a fila.** A triagem do `planejador` só serve `aberta`
  e `aceita` (`research/ferramentas/planejar.js`), e é isso que mantém a oportunidade fora do
  laço de recriação. Reabrir é ato explícito de quem reabre, com motivo escrito;
- **`sem_desfecho` continua prendendo tarefa bloqueada.** Para o degrau das bloqueadas do
  despertar, só `encerrada` e `recusada` derrubam a causa. Nada resolveu a oportunidade, então o
  obstáculo continua de pé — o que muda é que não há tarefa a esperar;
- **faixa `falhou`/`cancelada`: em aberto.** `DEC-006` respondeu a faixa `concluida` e só ela, e
  §6b deixou as outras duas explicitamente por decidir. Enquanto não houver decisão do dono, a
  oportunidade cuja tarefa **falhou** ou foi **cancelada** fica como está, e o comando acima
  recusa movê-la nomeando esta lacuna.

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
estado: <aberta|aceita|em_tarefa|sem_desfecho|recusada|encerrada>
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
- `estado: sem_desfecho` (`DEC-006`) exige nomear a **tarefa** (`T-NNN`) que terminou sem
  resolver a oportunidade **no rastro do próprio ato**: a entrada do `.log.md` companheiro com
  origem `oportunidades.js sem-desfecho`, que o comando escreve no mesmo passo em que grava o
  estado. Citação solta no corpo **não** basta, e a razão é medida por
  `node research/tarefas/T-170/outbox/codigo/medir-guarda-sem-desfecho.js`, em
  2026-09-07T19:04:32-03:00: a primeira versão desta regra aceitava qualquer `T-NNN` em qualquer
  posição, e `{"total":663,"passariam_guarda_antiga":636,"pct_antiga":"95.9",...}` — quase todo o
  acervo a satisfazia por acidente. Guarda que quase todo o acervo passa sem saber não impede
  afirmação sem referente, que era o serviço dela; pelo rastro do ato, o mesmo comando devolve
  `"passariam_guarda_nova":0`. O rótulo afirma duas coisas e nenhuma a mais:
  **nada resolveu esta oportunidade**, e **não há tarefa a caminho nem em curso**. Ele **não**
  afirma que a oportunidade esteja errada, morta ou recusada, e por isso não enfraquece a
  exigência da linha acima: `encerrada` continua sendo o único estado que aponta o artefato
  resolvedor, e é justamente por não haver artefato a apontar que `encerrada` não serve aqui;
- evidência nova sobre oportunidade existente entra **no documento existente**, com data.
  Criar `OP` nova para o mesmo item é duplicata e divide a atenção do decisor;
- o autor da oportunidade **não** preenche `## Decisão`.

## Invariantes verificadas

| invariante | efeito da violação |
|---|---|
| `id` casa com o nome do arquivo e com a reserva em `RESERVAS.jsonl` | erro de validação |
| `tipo` e `estado` em valores canônicos | erro de validação |
| `recusada` sem motivo em `## Decisão` | erro de validação |
| `sem_desfecho` sem a entrada de histórico do ato (`origem` `sem-desfecho`) nomeando a tarefa | erro de validação |
| `tipo: pesquisa` sem `## Critério de morte` | erro de validação |

## research/ferramentas/portao-precedencia.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.portao-precedencia
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-31
// atualizado_em: 2026-08-31
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { TextDecoder } = require("node:util");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const SUBSCRITOS = Object.fromEntries(Array.from("₀₁₂₃₄₅₆₇₈₉").map((c, i) => [c, String(i)]));
const GREGAS = { "π": "pi", "γ": "gamma", "Γ": "gamma", "ω": "omega", "Ω": "omega", "θ": "theta", "Θ": "theta", "σ": "sigma", "Σ": "sigma" };

function normalizar(valor) {
  return String(valor || "")
    .replace(/\\frac\s*\{([^{}]+)\}\s*\{([^{}]+)\}/gi, "$1/$2")
    .replace(/[₀₁₂₃₄₅₆₇₈₉]/g, (c) => SUBSCRITOS[c])
    .replace(/[πγΓωΩθΘσΣ]/g, (c) => GREGAS[c])
    .replace(/\\([A-Za-z]+)/g, "$1")
    .normalize("NFKD").replace(/\p{M}/gu, "")
    .replace(/(\d),(\d)/g, "$1.$2")
    .replace(/([\p{L}])(\d)/gu, "$1 $2").replace(/(\d)([\p{L}])/gu, "$1 $2")
    .toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim().replace(/\s+/g, " ");
}

function resolver(relativo, projectRoot = PROJECT_ROOT) {
  if (!relativo || path.isAbsolute(relativo) || relativo.includes("\0")) throw new Error(`caminho invalido: ${relativo}`);
  const base = path.resolve(projectRoot), alvo = path.resolve(base, relativo), prefixo = `${base}${path.sep}`;
  if (alvo !== base && !alvo.startsWith(prefixo)) throw new Error(`caminho escapa do projeto: ${relativo}`);
  return alvo;
}

function arquivosEm(relativos, projectRoot) {
  const saida = [];
  const visitar = (alvo) => {
    const st = fs.lstatSync(alvo);
    if (st.isSymbolicLink()) return;
    if (st.isFile()) { saida.push(alvo); return; }
    if (!st.isDirectory()) return;
    for (const nome of fs.readdirSync(alvo).sort()) visitar(path.join(alvo, nome));
  };
  for (const rel of relativos) visitar(resolver(rel, projectRoot));
  return [...new Set(saida)].sort();
}

function lerUtf8(arquivo) {
  try { return new TextDecoder("utf-8", { fatal: true }).decode(fs.readFileSync(arquivo)); }
  catch { return null; }
}

function codePoints(valor) {
  return Array.from(String(valor)).map((c) => `U+${c.codePointAt(0).toString(16).toUpperCase().padStart(4, "0")}`);
}

function buscar({ termos, raizes, controles = [], maxHits = 200, projectRoot = PROJECT_ROOT }) {
  const consultas = termos.map((original) => ({ original, efetiva: normalizar(original), code_points: codePoints(original) }));
  if (!consultas.length || consultas.some((q) => !q.efetiva)) throw new Error("ao menos um termo nao vazio e obrigatorio");
  const hits = [], ignorados = [], arquivos = arquivosEm(raizes, projectRoot);
  for (const arquivo of arquivos) {
    const texto = lerUtf8(arquivo);
    if (texto === null) { ignorados.push(path.relative(projectRoot, arquivo).split(path.sep).join("/")); continue; }
    for (const [i, linha] of texto.split(/\r?\n/).entries()) {
      const efetiva = normalizar(linha);
      for (const consulta of consultas) if (` ${efetiva} `.includes(` ${consulta.efetiva} `)) hits.push({ termo: consulta.original, arquivo: path.relative(projectRoot, arquivo).split(path.sep).join("/"), linha: i + 1, trecho: linha.trim() });
    }
  }
  const controlesResultado = controles.map(({ termo, arquivo }) => {
    const alvo = resolver(arquivo, projectRoot), texto = lerUtf8(alvo), efetiva = normalizar(termo);
    const passou = texto !== null && texto.split(/\r?\n/).some((linha) => ` ${normalizar(linha)} `.includes(` ${efetiva} `));
    return { termo, arquivo, passou };
  });
  if (ignorados.length) { const e = new Error(`arquivos nao UTF-8 impedem negativo: ${ignorados.join(", ")}`); e.code = "ARQUIVOS_IGNORADOS"; throw e; }
  if (controlesResultado.some((c) => !c.passou)) { const e = new Error("controle positivo nao reapareceu"); e.code = "CONTROLE_FALHOU"; throw e; }
  if (hits.length > maxHits) { const e = new Error(`${hits.length} hits excedem o teto ${maxHits}`); e.code = "HITS_ACIMA_DO_TETO"; throw e; }
  return { consultas, raizes, arquivos_varridos: arquivos.length, controles: controlesResultado, hits, total_hits: hits.length, conclusao: hits.length ? "ocorrencias para as consultas declaradas" : "zero hits para as consultas declaradas; ausencia de precedente nao estabelecida" };
}

function flags(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i += 1) {
    if (!argv[i].startsWith("--")) continue;
    const k = argv[i].slice(2), v = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[++i] : "true";
    (out[k] ||= []).push(v);
  }
  return out;
}

function main(argv = process.argv.slice(2)) {
  const [comando, ...resto] = argv, o = flags(resto);
  if (comando !== "buscar") throw new Error("uso: portao-precedencia.js buscar --termo T [--termo T] --em CAMINHO [--em CAMINHO] [--controle TERMO::ARQUIVO] [--max-hits N]");
  const controles = (o.controle || []).map((item) => { const at = item.indexOf("::"); if (at < 1) throw new Error(`controle invalido: ${item}`); return { termo: item.slice(0, at), arquivo: item.slice(at + 2) }; });
  const resultado = buscar({ termos: o.termo || [], raizes: o.em || [], controles, maxHits: Number(o["max-hits"]?.[0] || 200) });
  process.stdout.write(`${JSON.stringify(resultado, null, 2)}\n`);
}

if (require.main === module) { try { main(); } catch (e) { process.stderr.write(`[PORTAO_PRECEDENCIA:${e.code || "ERRO"}] ${e.message}\n`); process.exitCode = 2; } }

module.exports = { buscar, codePoints, normalizar };

## research/testes/operacao.test.js

// research-meta
// id: research.testes.operacao
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-09-07
"use strict";

const assert = require("node:assert/strict");
const { spawn, spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const { acquireLease, readLease, releaseLease, renewLease } = require("../ferramentas/lease.js");
const { atoresDe, bloqueiosAbertos, createTask, estadoDaOportunidade, oportunidadeDoUltimoBloqueio, ESTADOS_VIVOS, EXECUCAO_CLAIM_TTL_MS, fotografiaDeReferencia, leaseAtiva, listTasks, parseFlags, readTask, recoverTask, reescoparTask, taskContractDigest, transitionTask, validateDeliveryReady } = require("../ferramentas/tarefas.js");
const { despertar, diretorioDaRodada, nomearSubator, prioridadeEfetiva, selecionar, servirReavaliacaoCondicional } = require("../ferramentas/despertar.js");
const { classeDaOportunidade, planejar, triar } = require("../ferramentas/planejar.js");
const { aferir, digestDe, formatarDeclaracao, resumo } = require("../ferramentas/evidencia.js");
const { caminhoLegado, raizLegada } = require("../../lib/legado.js");
const { createHistory } = require("../ferramentas/historico.js");
const { semTarefaViva } = require("../ferramentas/labs.js");
const { confirmar, iniciar, ler: lerPropostas, propostasPendentes, raizDeTarefas, recusasCondicionaisSuperadas, registrarReavaliacao } = require("../ferramentas/propor.js");
const { achados: achadosRetro, medirPulso, medirVazao } = require("../ferramentas/retrospectiva.js");
const { mountContext, planContext, requireRelativos, sha256, validateOutboxWrite } = require("../ferramentas/montar-contexto.js");
const { PENDENTE, aplicar, escreverPendente, lerPendente } = require("../ferramentas/preparar-linhagem.js");
const { historyExistsAfterBriefRetry } = require("../ferramentas/validar.js");
const { buscar: buscarPrecedencia, normalizar: normalizarPrecedencia } = require("../ferramentas/portao-precedencia.js");
const { extrairDeclaracaoJs, listarDeclaracoesJs } = require("../ferramentas/extrair-declaracao-js.js");
const { PHASES, validateOwnership } = require("../ferramentas/propriedade.js");
const { FASES_NAO_RECERTIFICAVEIS, separarPorFase } = require("../ferramentas/recertificar.js");
const { avaliarCandidata: avaliarCandidataT101, parseCandidate: parseCandidateT101 } = require("../tarefas/T-101/outbox/codigo/gate-tautologia-cli.js");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");

test("OP-415/OP-416: gate declara semantica existencial e fixa os corpos de representacao multipla", () => {
  const candidata = parseCandidateT101('{"name":"controle","target":"c3","terms":[{"coef":"1","a":1}]}');
  const parcial = avaliarCandidataT101(candidata, [{ q: 25, c3: 2n, c4: 0n, reps: [{ a: 1, b: 0 }, { a: 2, b: 4 }] }]);
  assert.equal(parcial.passou, true, "uma representacao correspondente basta pela regra declarada");
  assert.equal(parcial.linhas[0].correspondentes.length, 1);
  assert.equal(parcial.linhas[0].valores.length, 2);

  const nenhuma = avaliarCandidataT101(candidata, [{ q: 25, c3: 3n, c4: 0n, reps: [{ a: 1, b: 0 }, { a: 2, b: 4 }] }]);
  assert.equal(nenhuma.passou, false, "cada q ainda exige ao menos uma correspondencia");

  const fonte = fs.readFileSync(path.join(PROJECT_ROOT, "research", "tarefas", "T-101", "outbox", "codigo", "gate-tautologia-cli.js"), "utf8");
  assert.match(fonte, /multiplasEsperadas = \[25, 169, 289\]/);
  assert.match(fonte, /matches: 2/);
  assert.match(fonte, /matches: 1/);
  assert.match(fonte, /regra=existe_match_por_q/);
});

test("OP-437: montagem pina saida textual de programa em LF", (t) => {
  const root = temporaryRoot(t), taskDir = path.join(root, "research", "tarefas", "T-091"), outbox = path.join(taskDir, "outbox", "tabelas");
  fs.mkdirSync(outbox, { recursive: true });
  const arquivo = path.join(outbox, "saida.txt"), crlf = Buffer.from("a\r\nb\r\n", "utf8"), lf = Buffer.from("a\nb\n", "utf8");
  fs.writeFileSync(arquivo, crlf);

  const source = require("../ferramentas/montar-contexto.js").textFileForTest(arquivo, "research/tarefas/T-091/outbox/tabelas/saida.txt");
  assert.deepEqual(source.content, lf);
  assert.equal(source.sha256, sha256(lf));
});

test("OP-098: montagem transcodifica UTF-16 com digests de origem e congelado distintos", (t) => {
  const root = temporaryRoot(t), utf16 = path.join(root, "saida-utf16.txt"), utf8 = path.join(root, "saida-utf8.txt");
  const texto = "status_global: PASSOU_NEGATIVO\r\nfalham_no_gate=29\r\n";
  const raw = Buffer.concat([Buffer.from([0xff, 0xfe]), Buffer.from(texto, "utf16le")]);
  fs.writeFileSync(utf16, raw); fs.writeFileSync(utf8, texto, "utf8");
  const convertido = require("../ferramentas/montar-contexto.js").textFileForTest(utf16, "fontes-legadas/lab/saida.txt");
  const intacto = require("../ferramentas/montar-contexto.js").textFileForTest(utf8, "fontes-legadas/lab/saida.txt");
  assert.equal(convertido.encoding, "utf-16le");
  assert.equal(convertido.sha256, sha256(raw), "manifesto ancora os bytes legados originais");
  assert.equal(convertido.rawSha256, sha256(raw));
  assert.equal(convertido.frozenSha256, sha256(Buffer.from(texto, "utf8")));
  assert.equal(convertido.content.toString("utf8"), texto);
  assert.equal(intacto.encoding, "utf-8");
  assert.equal(intacto.sha256, intacto.frozenSha256, "fonte UTF-8 ja montavel nao muda digest");
});

test("OP-253: portao normaliza grafias, prova controles e limita a triagem", (t) => {
  const root = temporaryRoot(t), corpus = path.join(root, "corpus");
  fs.mkdirSync(corpus, { recursive: true });
  fs.writeFileSync(path.join(corpus, "registry.md"), "7 ~ 2·ln2·π(n)\n$O_{256}$ e $c_5(\\Gamma)$\n", "utf8");
  fs.writeFileSync(path.join(corpus, "outro.md"), "sem precedente pertinente\n", "utf8");
  const r = buscarPrecedencia({
    projectRoot: root, termos: ["2 ln 2", "O₂₅₆", "c₅(Γ)"], raizes: ["corpus"],
    controles: [{ termo: "2 ln 2", arquivo: "corpus/registry.md" }], maxHits: 10,
  });
  assert.equal(r.arquivos_varridos, 2);
  assert.equal(r.total_hits, 3);
  assert.deepEqual(new Set(r.hits.map((h) => h.termo)), new Set(["2 ln 2", "O₂₅₆", "c₅(Γ)"]));
  assert.equal(normalizarPrecedencia("teórico de $1.5$"), normalizarPrecedencia("teorico de 1,5"));
  assert.throws(() => buscarPrecedencia({ projectRoot: root, termos: ["2 ln 2"], raizes: ["corpus"], maxHits: 0 }), /excedem o teto/);
});

test("OP-804/T-214: portao casa termo por fronteira de token, nao por prefixo de palavra", (t) => {
  const root = temporaryRoot(t), corpus = path.join(root, "corpus");
  fs.mkdirSync(corpus, { recursive: true });
  fs.writeFileSync(path.join(corpus, "registry.md"), [
    "| C-111 | sup max|psi| sobre a faixa |",
    "MAX_P no inicio da linha",
    "no meio, MAX_P, com virgula",
    "no fim vem `MAX_P`",
    "retratado: `C-013`, ver nota",
  ].join("\n"), "utf8");
  fs.writeFileSync(path.join(corpus, "so-prefixo.md"), "| C-111 | sup max|psi| sobre a faixa |\n", "utf8");
  const r = buscarPrecedencia({
    projectRoot: root, termos: ["MAX_P", "C-013"], raizes: ["corpus/registry.md"],
    controles: [{ termo: "MAX_P", arquivo: "corpus/registry.md" }, { termo: "C-013", arquivo: "corpus/registry.md" }], maxHits: 10,
  });
  assert.deepEqual(r.hits.filter((h) => h.termo === "MAX_P").map((h) => h.linha), [2, 3, 4]);
  assert.deepEqual(r.hits.filter((h) => h.termo === "C-013").map((h) => h.linha), [5]);
  assert.equal(buscarPrecedencia({ projectRoot: root, termos: ["MAX_P"], raizes: ["corpus/so-prefixo.md"] }).total_hits, 0);
  assert.throws(() => buscarPrecedencia({
    projectRoot: root, termos: ["MAX_P"], raizes: ["corpus/so-prefixo.md"],
    controles: [{ termo: "MAX_P", arquivo: "corpus/so-prefixo.md" }],
  }), /controle positivo nao reapareceu/);
});

test("OP-109: auditoria computacional nao esconde gerador ausente", () => {
  const med = fs.readFileSync(path.join(PROJECT_ROOT, "research", "evidencias", "externas", "MED-C108-razao-ate-1e6.md"), "utf8");
  const papel = fs.readFileSync(path.join(PROJECT_ROOT, "research", "governanca", "papeis", "revisor-integrador.md"), "utf8");
  assert.match(med, /^gerador_original: ausente$/m);
  assert.match(med, /^reproducao_independente: research\/tarefas\/T-043\/outbox\/resultado\.md#/m);
  assert.match(med, /não é\*\* o gerador original/);
  assert.match(papel, /reclassificar o documento como `avaliacao\.auditoria` não dispensa nada/);
});

// Um parecer minimo, no formato que `revisao-critica.js` grava. As portas 4 e 5 de
// `transitionTask` leem `alvo_entidade`, `estado` e `severidade`; o resto e cerimonia.
// Escrito na pasta VARRIDA — a mae da raiz das tarefas —, que e onde a porta procura.
function escreverParecer(raizVarrida, alvo, { severidade = "menor", estado = "aberta", ator = null, vazio = false } = {}) {
  const destino = path.join(raizVarrida, "revisoes");
  fs.mkdirSync(destino, { recursive: true });
  const arquivo = path.join(destino, `RC-${alvo}-${severidade}.md`);
  fs.writeFileSync(arquivo, `---\nid: RC-${alvo}\ntipo_documento: avaliacao.revisao_critica\nestado_documental: ativo\nautoria: Guilherme Farias Lima\nalvo_entidade: ${alvo}\nseveridade: ${severidade}\nestado: ${estado}\natualizado_em: ${new Date().toISOString()}\n${ator ? `ator: ${ator}\n` : ""}---\n\n# Parecer de teste\n`);
  fs.appendFileSync(arquivo, vazio
    ? "\n## Contrato e execução\n<!-- preencher o contrato -->\n## Achados\n<!-- preencher os achados -->\n## Explicação rival\n<!-- preencher -->\n## O que não caiu\n<!-- preencher -->\n## Oportunidades\n<!-- preencher -->\n"
    : "\n## Achados\nA verificacao do artefato desta fixture sustenta o julgamento no escopo do teste.\n");
  return arquivo;
}

function temporaryRoot(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-operacao-"));
  t.after(() => { assert.ok(path.resolve(root).startsWith(path.resolve(os.tmpdir()))); fs.rmSync(root, { recursive: true, force: true }); });
  return root;
}
function hashFile(file) { return sha256(fs.readFileSync(file)); }

// Z-063: um teste que chama `despertar --reservar` duas vezes seguidas esta simulando duas
// RODADAS, nao duas ordens na mesma. Em producao a rodada termina quando o agente para; num
// teste ela nunca termina sozinha, porque as duas chamadas acontecem em milissegundos e a
// guarda de rodada (lease por ator, 30 min) devolveria a mesma ordem. Este helper e o "o
// agente parou": encerra a rodada explicitamente entre as duas.
function encerrarRodada(root, ator) {
  fs.rmSync(diretorioDaRodada(root, ator), { recursive: true, force: true });
}

test("OP-242: devolvedores inclui a rota legada sem confundir entrega normal", () => {
  const transicao = (origem, destino, ator) => ({
    type: "tarefa.transicao",
    payload: { estado_anterior: origem, estado_destino: destino, ator },
  });
  const eventos = [
    transicao("executando", "resultado_entregue", "executor-a"),
    transicao("em_conformidade", "resultado_entregue", "integrador-legado"),
    transicao("executando", "resultado_entregue", "executor-b"),
    transicao("em_conformidade", "devolvida", "integrador-novo"),
  ];

  assert.deepEqual(atoresDe(eventos, "devolvida"), ["integrador-legado", "integrador-novo"]);
  assert.deepEqual(atoresDe(eventos, "resultado_entregue", "executando"), ["executor-a", "executor-b"]);
});

test("lease documental usa lease/lease.md, token, renovacao e expiracao", async (t) => {
  const root = temporaryRoot(t), directory = path.join(root, "lease"); let clock = Date.parse("2026-08-04T12:00:00Z"); const now = () => clock;
  const first = await acquireLease(directory, { owner: "A", ttlMs: 100, now });
  assert.ok(fs.existsSync(path.join(directory, "lease.md")));
  assert.match(fs.readFileSync(path.join(directory, "lease.md"), "utf8"), /tipo_documento: operacao\.lease/);
  await assert.rejects(acquireLease(directory, { owner: "B", ttlMs: 100, now }), (error) => error.code === "LOCK_BUSY");
  await assert.rejects(renewLease(directory, "errado", 100, { now }), /Token/);
  assert.equal((await renewLease(directory, first.token, 200, { now })).expiresAt, "2026-08-04T12:00:00.200Z");
  clock += 201; const second = await acquireLease(directory, { owner: "B", ttlMs: 100, now });
  assert.notEqual(first.token, second.token); assert.equal(readLease(directory).owner, "B");
  assert.equal(releaseLease(directory, second.token), true); assert.equal(readLease(directory), null);
});

test("tarefa cria estrutura completa e percorre apenas o plano operacional exato", async (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  const created = await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", title: "Validar", objective: "Validar um objeto.", role: "agente-cientifico", instructions: "Execute o protocolo." });
  assert.equal(created.state.status, "criada");
  for (const entry of ["tarefa.md", "bundle", "outbox", "lease", "eventos"]) assert.ok(fs.existsSync(path.join(tasks, "T-001", entry)), entry);
  const taskText = fs.readFileSync(path.join(tasks, "T-001", "tarefa.md"), "utf8");
  assert.match(taskText, /tipo_documento: operacao\.tarefa/); assert.match(taskText, /estado_documental: ativo/); assert.match(taskText, /autoria: Guilherme Farias Lima/);
  await transitionTask(tasks, "T-001", "contexto_pendente");
  await transitionTask(tasks, "T-001", "montando_contexto", { ator: "executor-teste" });
  const bundle = path.join(tasks, "T-001", "bundle"), contextText = "---\nid: bundle:test:contexto\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\n---\n\n# Contexto\n";
  fs.writeFileSync(path.join(bundle, "contexto.md"), contextText);
  fs.writeFileSync(path.join(bundle, "manifesto.md"), "---\nid: bundle:test\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_id: T-001\n---\n");
  const taskHashAtAssembly = sha256(fs.readFileSync(path.join(tasks, "T-001", "tarefa.md")));
  fs.copyFileSync(path.join(tasks, "T-001", "tarefa.md"), path.join(bundle, "tarefa.md"));
  fs.writeFileSync(path.join(bundle, "prova-contexto.md"), `---\nid: bundle:test:prova\ntipo_documento: avaliacao.auditoria\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_sha256: ${taskHashAtAssembly}\ncontexto_sha256: ${sha256(Buffer.from(contextText))}\n---\n`);
  fs.mkdirSync(path.join(bundle, "outbox"));
  fs.writeFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "---\nid: bundle:test:outbox\ntipo_documento: operacao.manifesto_contexto\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Outbox\n\n- resultado.md\n");
  await transitionTask(tasks, "T-001", "contexto_pronto", { ator: "executor-teste" });
  // O MESMO ator monta e executa: montar virou a etapa 0 do papel que executa, e a exclusao
  // executor != montador foi aposentada junto com o papel `montador-contexto` (2026-08-25).
  const claimed = await transitionTask(tasks, "T-001", "reivindicada", { owner: "agente-teste", ator: "executor-teste" });
  const claimToken = claimed.claimLease.token;
  const expiraAntesDeExecutar = Date.parse(readLease(path.join(tasks, "T-001", "lease")).expiresAt);
  await transitionTask(tasks, "T-001", "executando", { claimToken });
  const leaseDeExecucao = readLease(path.join(tasks, "T-001", "lease"));
  assert.equal(leaseDeExecucao.token, claimToken, "a entrada em execucao renova, nao troca identidade");
  assert.ok(Date.parse(leaseDeExecucao.expiresAt) - expiraAntesDeExecutar > EXECUCAO_CLAIM_TTL_MS - 10 * 60 * 1000, "OP-426/OP-446: executar ganha janela propria, muito maior que os 5 minutos da reivindicacao");
  fs.writeFileSync(path.join(tasks, "T-001", "outbox", "resultado.md"), "resultado");
  await transitionTask(tasks, "T-001", "resultado_entregue", { claimToken, ator: "executor-teste" });
  // A partir daqui o ator muda: quem entregou nao revisa.
  await transitionTask(tasks, "T-001", "em_revisao", { ator: "critico-teste" });
  // O parecer e o que faz `em_conformidade` significar algo: sem ele a porta 4 recusa.
  escreverParecer(root, "T-001");
  // Terceiro ator: merito e rito sao eixos independentes, e o integrador e o segundo voto.
  await transitionTask(tasks, "T-001", "em_conformidade", { reason: "Merito julgado.", ator: "critico-teste" });
  await transitionTask(tasks, "T-001", "concluida", { reason: "Conformidade atestada.", ator: "integrador-teste" });
  const current = readTask(tasks, "T-001"); assert.equal(current.state.status, "concluida"); assert.equal(current.events.length, 10);
  const eventFiles = fs.readdirSync(path.join(tasks, "T-001", "eventos"));
  assert.equal(eventFiles.length, 10); assert.ok(eventFiles.every((name, index) => name.startsWith(String(index + 1).padStart(6, "0")) && name.endsWith(".md")));
  assert.match(fs.readFileSync(path.join(tasks, "T-001", "eventos", eventFiles[1]), "utf8"), /hash_anterior: [0-9a-f]{64}/);
  await assert.rejects(transitionTask(tasks, "T-001", "falhou"), (error) => error.code === "INVALID_TRANSITION");
});

test("salto de estado e adulteracao da cadeia falham fechados", async (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-009", title: "Auditar", role: "revisor-integrador", instructions: "Revise.", objective: "Revisar entrega." });
  await assert.rejects(transitionTask(tasks, "T-009", "executando"), (error) => error.code === "INVALID_TRANSITION");
  const event = path.join(tasks, "T-009", "eventos", "000001-tarefa-criada.md");
  fs.writeFileSync(event, fs.readFileSync(event, "utf8").replace(/^hash: [0-9a-f]{64}$/m, `hash: ${"0".repeat(64)}`));
  assert.throws(() => readTask(tasks, "T-009"), /Hash invalido/);
});

// Z-007, medido em T-107: o escritor grava e ASSINA o motivo inteiro; o leitor devolvia so a
// primeira linha, e a mesma chamada que aplicava a transicao deixava a tarefa ilegivel com
// EVENT_CHAIN_CORRUPT. O `--reason` real tinha 4.388 B em cinco paragrafos e voltava com 856 B.
// A asercao de igualdade e o portao: round-trip parcial e indistinguivel de adulteracao.
test("Z-007: motivo de varias linhas volta inteiro e nao corrompe a cadeia", async (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-107", title: "Devolver", role: "revisor-integrador", instructions: "Revise.", objective: "Revisar entrega." });
  // Inclui subtitulo `## ` e lista porque motivo e prosa livre: qualquer trecho que o leitor
  // trate como delimitador some no round-trip e reaparece como hash invalido.
  const motivo = ["primeira linha do parecer.", "", "## detalhe medido", "", "- item de lista", "- outro item", "", "ultima linha."].join("\n");
  await transitionTask(tasks, "T-107", "contexto_pendente", { reason: motivo, ator: "zelador-teste" });
  const lida = readTask(tasks, "T-107");
  assert.equal(lida.state.status, "contexto_pendente", "a transicao continua valendo");
  assert.equal(lida.events.length, 2);
  assert.equal(lida.events.at(-1).payload.motivo, motivo, "o motivo volta inteiro, nao truncado na primeira linha");
});

test("retomada repara projecao apos crash e entrega evento idempotente", async (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-010", title: "Retomar", role: "agente-cientifico", instructions: "Monte.", objective: "Montar contexto." });
  const eventId = "00000000-0000-4000-8000-000000000010";
  await transitionTask(tasks, "T-010", "contexto_pendente", { eventId });
  const taskFile = path.join(tasks, "T-010", "tarefa.md");
  fs.writeFileSync(taskFile, fs.readFileSync(taskFile, "utf8").replace("estado_operacional: contexto_pendente", "estado_operacional: criada"));
  assert.throws(() => readTask(tasks, "T-010"), (error) => error.code === "PROJECTION_MISMATCH");
  assert.equal((await recoverTask(tasks, "T-010")).state.status, "contexto_pendente");
  const duplicate = await transitionTask(tasks, "T-010", "contexto_pendente", { eventId });
  assert.equal(duplicate.duplicate, true);
  assert.equal(readTask(tasks, "T-010").events.length, 2);
});

async function fixture(t) {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-007", title: "Executar", objective: "Executar validacao.", role: "agente-cientifico", instructions: "Siga o bundle." });
  const roleDir = path.join(root, "research", "governanca", "papeis"); fs.mkdirSync(roleDir, { recursive: true });
  fs.writeFileSync(path.join(roleDir, "agente-cientifico.md"), "---\nid: research.papel.agente-cientifico.fixture\ntipo_documento: governanca.papel\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Papel fixture\n\nINSTRUCAO INTEGRAL DA FIXTURE.\n");
  const sources = path.join(root, "fontes"); fs.mkdirSync(sources);
  const legacy = path.join(sources, "legado.md"), migrated = path.join(sources, "migrado.md"), old = path.join(sources, "antigo.md");
  fs.writeFileSync(legacy, "# Legado\n\nFonte historica.\n"); fs.writeFileSync(migrated, "# Migrado\n\nFonte nova.\n"); fs.writeFileSync(old, "# Antigo\n");
  const ownership = path.join(root, "propriedade.md");
  fs.writeFileSync(ownership, [
    "# Propriedade", "", "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |", "|---|---|---|---|---|---|---|",
    `| entity:legacy | obsidian | | legado | fontes/legado.md | ${hashFile(legacy)} | 2026-08-04T00:00:00Z |`,
    `| entity:migrated | research | fontes/migrado.md | migrada | fontes/antigo.md | ${hashFile(old)} | 2026-08-04T00:00:00Z |`, "",
  ].join("\n"));
  const taskDir = path.join(tasks, "T-007"), taskHash = hashFile(path.join(taskDir, "tarefa.md"));
  const manifest = path.join(root, "montagem.md");
  fs.writeFileSync(manifest, [
    "---", "id: montagem:T-007", "tipo_documento: operacao.manifesto_contexto", "estado_documental: em_revisao", "autoria: Guilherme Farias Lima", "tarefa_id: T-007", "papel: agente-cientifico", `tarefa_sha256: ${taskHash}`, "outbox: [resultado.md, dados/metricas.md]", "---", "", "# Montagem", "", "## Instrucoes", "", "Leia apenas as fontes congeladas e entregue na outbox.", "",
    "## Arquivos", "", "| entidade | caminho | sha256 | finalidade |", "|---|---|---|---|", `| entity:legacy | fontes/legado.md | ${hashFile(legacy)} | precedente |`, `| entity:migrated | fontes/migrado.md | ${hashFile(migrated)} | protocolo |`, "",
    "## Exclusoes", "", "| caminho | motivo |", "|---|---|", "| fontes/ignorada.md | fora do escopo |", "",
    "## Referencias nao resolvidas", "", "| referencia | motivo |", "|---|---|", "| claim:C-999 | ausente |", "",
  ].join("\n"));
  return { root, taskDir, ownership, manifest, legacy, migrated };
}

test("montagem publica bundle completo; OP-104: totalBytes tem decomposicao unica", async (t) => {
  const f = await fixture(t); const result = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const bundle = path.join(f.taskDir, "bundle");
  for (const entry of ["tarefa.md", "papel.md", "instrucoes.md", "contexto.md", "prova-contexto.md", "manifesto.md", "arquivos", "outbox", "outbox/MANIFESTO.md"]) assert.ok(fs.existsSync(path.join(bundle, entry)), entry);
  const manifestoOutbox = fs.readFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "utf8");
  assert.match(manifestoOutbox, /<pasta-da-tarefa>\/outbox\/<caminho-listado>/, "OP-179: o manifesto nomeia o destino real");
  assert.match(manifestoOutbox, /bundle\/outbox\/.*somente para leitura/, "a copia dentro do bundle nao parece area de entrega");
  assert.equal(result.sources.length, 2); assert.deepEqual(result.sources.map((source) => source.origin), ["obsidian", "research"]);
  const proof = fs.readFileSync(path.join(bundle, "prova-contexto.md"), "utf8");
  assert.match(proof, /^tarefa_contrato_sha256: [0-9a-f]{64}$/m);
  assert.match(proof, /fontes\/legado\.md \| obsidian/); assert.match(proof, /fontes\/migrado\.md \| research/); assert.match(proof, /fontes\/ignorada\.md/); assert.match(proof, /claim:C-999/);
  assert.match(proof, /## Contabilidade do teto/);
  const componentes = Object.fromEntries([...proof.matchAll(/^\| (tarefa\.md|papel congelado|manifesto de montagem|instrucoes|fontes congeladas|totalBytes comparado ao teto) \| (\d+) \|$/gm)].map((m) => [m[1], Number(m[2])]));
  assert.equal(Object.keys(componentes).length, 6);
  assert.equal(componentes["tarefa.md"] + componentes["papel congelado"] + componentes["manifesto de montagem"] + componentes.instrucoes + componentes["fontes congeladas"], result.totalBytes);
  assert.equal(componentes["totalBytes comparado ao teto"], result.totalBytes);
  assert.match(proof, new RegExp(`Total comparado ao teto \\(\\x60totalBytes\\x60\\): ${result.totalBytes}`));
  assert.equal(validateOutboxWrite(bundle, "resultado.md"), path.join(f.taskDir, "outbox", "resultado.md"));
  assert.match(fs.readFileSync(path.join(bundle, "papel.md"), "utf8"), /INSTRUCAO INTEGRAL DA FIXTURE/);
  assert.throws(() => validateOutboxWrite(bundle, "../escape.md"), /invalido/); assert.throws(() => validateOutboxWrite(bundle, "extra.md"), /nao autorizada/);
  const persisted = fs.readdirSync(bundle, { recursive: true }).filter((name) => String(name).endsWith(".json")); assert.deepEqual(persisted, []);
});

test("OP-590: bundle novo preserva fonte Markdown CRLF e todos os pinos conferem", async (t) => {
  const f = await fixture(t);
  const antigo = hashFile(f.migrated);
  fs.writeFileSync(f.migrated, "# Migrado\r\n\r\nFonte científica em CRLF.\r\n");
  fs.writeFileSync(f.manifest, fs.readFileSync(f.manifest, "utf8").replace(antigo, hashFile(f.migrated)));
  const r = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const bundle = path.join(f.taskDir, "bundle");
  const proof = fs.readFileSync(path.join(bundle, "prova-contexto.md"), "utf8");
  for (const source of r.sources) {
    const bytes = fs.readFileSync(path.join(bundle, "arquivos", source.path));
    assert.equal(sha256(bytes), source.sha256);
    assert.equal(sha256(bytes), source.frozenSha256);
    const linha = proof.split(/\r?\n/).find((l) => l.startsWith("| ") && l.includes(`| ${source.path} |`));
    assert.ok(linha);
    assert.ok(linha.includes(source.sha256));
  }
  assert.deepEqual(fs.readFileSync(path.join(bundle, "arquivos", "fontes", "migrado.md")), fs.readFileSync(f.migrated));
});

test("OP-534/OP-538/OP-542: ENTRADAS POR CAMINHO nao congelada aparece na prova de contexto, e coberta nao aparece", async (t) => {
  // Antes deste conserto, tres tarefas reais (T-131, T-133, T-135) tiveram `prova-contexto.md`
  // declarando `Exclusoes`/`Referencias nao resolvidas` VAZIAS enquanto omitiam entradas que a
  // propria `tarefa.md` nomeava sob o rotulo `ENTRADAS POR CAMINHO:`. Nada comparava as duas
  // listas. Este teste reproduz o padrao: uma entrada coberta (ja congelada por `## Arquivos`)
  // e uma nao-nomeada-nem-excluida, e confere que so a segunda aparece na secao nova.
  const f = await fixture(t);
  const taskFile = path.join(f.taskDir, "tarefa.md");
  fs.appendFileSync(taskFile, "\nENTRADAS POR CAMINHO: `fontes/legado.md`; `fontes/nao-declarada.md`.\n");
  fs.writeFileSync(f.manifest, fs.readFileSync(f.manifest, "utf8")
    .replace(/^tarefa_sha256: [0-9a-f]{64}$/m, `tarefa_sha256: ${hashFile(taskFile)}`));
  mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const proof = fs.readFileSync(path.join(f.taskDir, "bundle", "prova-contexto.md"), "utf8");
  assert.match(proof, /## Entradas nomeadas na tarefa e nao congeladas/);
  assert.match(proof, /\| fontes\/nao-declarada\.md \| nomeado em ENTRADAS POR CAMINHO/);
  // `fontes/legado.md` esta em `## Arquivos` do manifesto e por isso vira `Fontes incorporadas`
  // no bundle: coberta, nao pode aparecer na tabela de gaps.
  const secaoGaps = proof.split("## Entradas nomeadas na tarefa e nao congeladas")[1].split(/\n## /)[0];
  assert.doesNotMatch(secaoGaps, /fontes\/legado\.md/);
});

test("OP-534/OP-538/OP-542: sem entrada nomeada fora do bundle, a secao de gaps nao aparece", async (t) => {
  const f = await fixture(t);
  const taskFile = path.join(f.taskDir, "tarefa.md");
  fs.appendFileSync(taskFile, "\nENTRADAS POR CAMINHO: `fontes/legado.md`; `fontes/migrado.md`.\n");
  fs.writeFileSync(f.manifest, fs.readFileSync(f.manifest, "utf8")
    .replace(/^tarefa_sha256: [0-9a-f]{64}$/m, `tarefa_sha256: ${hashFile(taskFile)}`));
  mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const proof = fs.readFileSync(path.join(f.taskDir, "bundle", "prova-contexto.md"), "utf8");
  assert.doesNotMatch(proof, /## Entradas nomeadas na tarefa e nao congeladas/);
});

test("OP-233: caminho obsidian congelado resolve pela raiz legada atual e declara a equivalencia com digest", async (t) => {
  const f = await fixture(t);
  const currentRelative = "fontes-legadas/brain/REGISTRY.md";
  const historicalRelative = "obsidian/brain/REGISTRY.md";
  const current = path.join(f.root, ...currentRelative.split("/"));
  fs.mkdirSync(path.dirname(current), { recursive: true });
  fs.copyFileSync(f.legacy, current);
  const citedCurrentRelative = "fontes-legadas/brain/STATE.json";
  const citedHistoricalRelative = "obsidian/brain/STATE.json";
  const citedCurrent = path.join(f.root, ...citedCurrentRelative.split("/"));
  fs.writeFileSync(citedCurrent, "{\"estado\":\"preservado\"}\n");
  const taskFile = path.join(f.taskDir, "tarefa.md");
  fs.appendFileSync(taskFile, `\nConfirme o criterio em ${citedHistoricalRelative} antes de concluir.\n`);
  fs.writeFileSync(f.ownership, fs.readFileSync(f.ownership, "utf8").replace("fontes/legado.md", currentRelative));
  fs.writeFileSync(f.manifest, fs.readFileSync(f.manifest, "utf8")
    .replace("fontes/legado.md", historicalRelative)
    .replace(/^tarefa_sha256: [0-9a-f]{64}$/m, `tarefa_sha256: ${hashFile(taskFile)}`));

  const mounted = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  assert.equal(mounted.sources[0].path, historicalRelative, "o endereco congelado permanece historico");
  assert.equal(fs.readFileSync(path.join(f.taskDir, "bundle", "arquivos", ...historicalRelative.split("/")), "utf8"), fs.readFileSync(current, "utf8"));
  const instructions = fs.readFileSync(path.join(f.taskDir, "bundle", "instrucoes.md"), "utf8");
  assert.match(instructions, /obsidian\/brain\/REGISTRY\.md.*->.*fontes-legadas\/brain\/REGISTRY\.md/);
  assert.match(instructions, new RegExp(hashFile(current)));
  assert.match(instructions, /obsidian\/brain\/STATE\.json.*->.*fontes-legadas\/brain\/STATE\.json/, "a varredura alcanca caminho citado apenas no corpo da tarefa");
  assert.match(instructions, new RegExp(hashFile(citedCurrent)));
  const proof = fs.readFileSync(path.join(f.taskDir, "bundle", "prova-contexto.md"), "utf8");
  assert.match(proof, /obsidian\/brain\/REGISTRY\.md \| fontes-legadas\/brain\/REGISTRY\.md/);
});

test("OP-464: remontagem recusa substituir bundle existente e preserva suas fontes", async (t) => {
  const f = await fixture(t);
  mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const proof = path.join(f.taskDir, "bundle", "prova-contexto.md");
  const source = path.join(f.taskDir, "bundle", "arquivos", "fontes", "legado.md");
  const beforeProof = hashFile(proof), beforeSource = hashFile(source);
  assert.throws(
    () => mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership }),
    (error) => error.code === "OUTPUT_EXISTS" && /nao esta vazio/.test(error.message),
  );
  assert.equal(hashFile(proof), beforeProof, "a prova da rodada anterior permanece intacta");
  assert.equal(hashFile(source), beforeSource, "a fonte congelada da rodada anterior nao e removida");
});

test("OP-486 portao 1: manifesto antigo aceita mudanca operacional somente com fotografia de contrato identico", async (t) => {
  const f = await fixture(t), taskFile = path.join(f.taskDir, "tarefa.md");
  const snapshot = fs.readFileSync(taskFile);
  fs.writeFileSync(path.join(f.taskDir, "bundle", "tarefa.md"), snapshot);
  await transitionTask(path.dirname(f.taskDir), "T-007", "contexto_pendente", { reason: "mudanca apenas operacional" });
  assert.throws(
    () => mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership }),
    (error) => error.code === "OUTPUT_EXISTS",
    "o hash integral antigo nao barra contrato identico; a montagem chega a porta de preservacao do bundle",
  );

  fs.writeFileSync(taskFile, fs.readFileSync(taskFile, "utf8").replace("Executar validacao.", "Executar contrato alterado."));
  assert.throws(
    () => mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership }),
    (error) => error.code === "HASH_MISMATCH" && /contrato/.test(error.message),
    "mudanca de objetivo continua bloqueada",
  );
});

test("montagem nao trunca e rejeita hash, propriedade e destino divergentes antes de publicar", async (t) => {
  const f = await fixture(t); const text = fs.readFileSync(f.manifest, "utf8");
  fs.writeFileSync(f.manifest, text.replace(hashFile(f.legacy), "0".repeat(64)));
  assert.throws(() => mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership }), (error) => error.code === "HASH_MISMATCH");
  assert.deepEqual(fs.readdirSync(path.join(f.taskDir, "bundle")), []);
  fs.writeFileSync(f.manifest, text);
  assert.throws(() => mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership, maxBytes: 10 }), (error) => error.code === "CONTEXT_TOO_LARGE" && /nenhum conteudo foi truncado/.test(error.message));
  assert.deepEqual(fs.readdirSync(path.join(f.taskDir, "bundle")), []);
});

test("OP-427: build relata todas as fontes com hash divergente numa unica tentativa", async (t) => {
  const f = await fixture(t);
  fs.appendFileSync(f.legacy, "mudanca concorrente A\n");
  fs.appendFileSync(f.migrated, "mudanca concorrente B\n");
  assert.throws(
    () => mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership }),
    (error) => {
      assert.equal(error.code, "HASH_MISMATCH");
      assert.equal(error.mismatches.length, 2);
      assert.deepEqual(error.mismatches.map((item) => item.caminho).sort(), ["fontes/legado.md", "fontes/migrado.md"]);
      assert.match(error.message, /2 divergencia\(s\)/);
      return true;
    },
  );
});

test("OP-113: refresh atualiza somente hashes e preserva o trabalho manual do manifesto", async (t) => {
  const f = await fixture(t);
  const original = fs.readFileSync(f.manifest, "utf8")
    .replace("Leia apenas as fontes congeladas e entregue na outbox.", "Leia apenas as fontes congeladas e entregue na outbox.\n\nLINHA MANUAL IRREPETIVEL.")
    .replace("| fontes/ignorada.md | fora do escopo |", "| fontes/ignorada.md | fora do escopo |\n| escolha/manual.md | exclusao decidida pelo montador |");
  fs.writeFileSync(f.manifest, original);
  fs.appendFileSync(f.legacy, "mudanca legitima depois do plan\n");
  fs.appendFileSync(f.migrated, "outra mudanca legitima\n");
  const { refreshManifest } = require("../ferramentas/montar-contexto.js");
  const refreshed = refreshManifest({ manifestPath: f.manifest, projectRoot: f.root });
  assert.equal(refreshed.changes.length, 2);
  const after = fs.readFileSync(f.manifest, "utf8");
  assert.match(after, /LINHA MANUAL IRREPETIVEL/);
  assert.match(after, /escolha\/manual\.md \| exclusao decidida pelo montador/);
  assert.match(after, new RegExp(hashFile(f.legacy)));
  assert.match(after, new RegExp(hashFile(f.migrated)));
  const mounted = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  assert.equal(mounted.sources.length, 2);
  assert.equal(refreshManifest({ manifestPath: f.manifest, projectRoot: f.root }).changes.length, 0, "segunda rodada e idempotente");
});

test("OP-231: conferir transicao percorre a porta sem evento, projecao ou claim lease", async (t) => {
  const f = await fixture(t);
  const tasks = path.dirname(f.taskDir);
  await transitionTask(tasks, "T-007", "contexto_pendente");
  await transitionTask(tasks, "T-007", "montando_contexto", { ator: "executor-007" });
  fs.writeFileSync(f.manifest, fs.readFileSync(f.manifest, "utf8").replace(
    /^tarefa_sha256: [0-9a-f]{64}$/m,
    `tarefa_sha256: ${hashFile(path.join(f.taskDir, "tarefa.md"))}`,
  ));
  mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  await transitionTask(tasks, "T-007", "contexto_pronto", { ator: "executor-007" });
  const eventos = path.join(f.taskDir, "eventos");
  const beforeEvents = fs.readdirSync(eventos).sort();
  const beforeTask = fs.readFileSync(path.join(f.taskDir, "tarefa.md"));

  const check = await transitionTask(tasks, "T-007", "reivindicada", { ator: "executor-007", dryRun: true });
  assert.equal(check.modo, "SEM ESCREVER");
  assert.deepEqual(fs.readdirSync(eventos).sort(), beforeEvents);
  assert.deepEqual(fs.readFileSync(path.join(f.taskDir, "tarefa.md")), beforeTask);
  assert.equal(leaseAtiva(f.taskDir), null);

  const cli = spawnSync(process.execPath, [
    path.join(PROJECT_ROOT, "research", "ferramentas", "tarefas.js"), "transition",
    "--root", tasks, "--id", "T-007", "--status", "reivindicada", "--ator", "executor-007", "--conferir",
  ], { encoding: "utf8" });
  assert.equal(cli.status, 0, cli.stderr);
  assert.match(cli.stdout, /SEM ESCREVER/);
  assert.deepEqual(fs.readdirSync(eventos).sort(), beforeEvents, "CLI conferir tambem nao cria evento");
  assert.equal(leaseAtiva(f.taskDir), null, "CLI conferir tambem nao adquire claim lease");

  await assert.rejects(
    transitionTask(tasks, "T-007", "concluida", { ator: "integrador-007", reason: "sondagem invalida", dryRun: true }),
    (error) => error.code === "INVALID_TRANSITION",
  );
  assert.deepEqual(fs.readdirSync(eventos).sort(), beforeEvents, "guarda recusada tambem nao escreve");

  const real = await transitionTask(tasks, "T-007", "reivindicada", { ator: "executor-007", claimTtlMs: 600_000 });
  assert.equal(real.state.status, "reivindicada");
  assert.equal(fs.readdirSync(eventos).length, beforeEvents.length + 1);
});

test("OP-394: ferramenta congelada fecha transitivamente os requires relativos e carrega", (t) => {
  const raiz = temporaryRoot(t), arquivos = path.join(raiz, "arquivos");
  const fila = ["research/ferramentas/labs.js", "research/ferramentas/retrospectiva.js"], vistos = new Set();
  while (fila.length) {
    const relativo = fila.shift();
    if (vistos.has(relativo)) continue;
    vistos.add(relativo);
    const origem = path.join(PROJECT_ROOT, relativo);
    const texto = fs.readFileSync(origem, "utf8");
    for (const dependencia of requireRelativos(PROJECT_ROOT, relativo, texto)) fila.push(dependencia);
    const destino = path.join(arquivos, relativo);
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    fs.copyFileSync(origem, destino);
  }
  for (const esperado of ["research/ferramentas/labs.js", "research/ferramentas/historico.js", "research/ferramentas/metadata.js", "research/ferramentas/tarefas.js"]) {
    assert.ok(vistos.has(esperado), `${esperado} precisa integrar o fecho`);
  }
  assert.doesNotThrow(() => require(path.join(arquivos, "research", "ferramentas", "labs.js")));
  assert.doesNotThrow(() => require(path.join(arquivos, "research", "ferramentas", "retrospectiva.js")));
  const tarefasCongeladas = require(path.join(arquivos, "research", "ferramentas", "tarefas.js"));
  assert.equal(typeof tarefasCongeladas.eventHash, "function", "OP-228: fixture sintetica precisa do contrato da cadeia");
  assert.match(tarefasCongeladas.eventHash({ version: 1, taskId: "T-228", seq: 1, eventId: "fixture", at: "2026-08-28T00:00:00Z", type: "tarefa.criada", payload: {} }), /^[0-9a-f]{64}$/);
});

test("OP-117: imports Python e ESM entram no fecho e manifesto manual nao pode omiti-los", async (t) => {
  const f = await fixture(t), dir = path.join(f.root, "fontes-legadas", "lab"); fs.mkdirSync(dir, { recursive: true });
  const principal = path.join(dir, "principal.py"), modulo = path.join(dir, "auditoria_classificacao_quadratica_c4_gamma.py");
  fs.writeFileSync(principal, "from auditoria_classificacao_quadratica_c4_gamma import FACTORS, chi\nprint(chi(FACTORS))\n", "utf8");
  fs.writeFileSync(modulo, "FACTORS = [1]\ndef chi(x): return x\n", "utf8");
  fs.writeFileSync(path.join(dir, "entrada.mjs"), "import { x } from './apoio.mjs';\n", "utf8");
  fs.writeFileSync(path.join(dir, "apoio.mjs"), "export const x = 1;\n", "utf8");
  assert.deepEqual(requireRelativos(f.root, "fontes-legadas/lab/principal.py", fs.readFileSync(principal, "utf8")), ["fontes-legadas/lab/auditoria_classificacao_quadratica_c4_gamma.py"]);
  assert.deepEqual(requireRelativos(f.root, "fontes-legadas/lab/entrada.mjs", fs.readFileSync(path.join(dir, "entrada.mjs"), "utf8")), ["fontes-legadas/lab/apoio.mjs"]);

  const linhaPrincipal = `| artefato:principal | fontes-legadas/lab/principal.py | ${hashFile(principal)} | programa |`;
  let manifesto = fs.readFileSync(f.manifest, "utf8").replace("\n\n## Exclusoes", `\n${linhaPrincipal}\n\n## Exclusoes`);
  fs.writeFileSync(f.manifest, manifesto);
  await assert.rejects(
    Promise.resolve().then(() => mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership })),
    (error) => error.code === "CONTEXT_UNRESOLVED" && error.unresolved.some((item) => item.referencia.endsWith("auditoria_classificacao_quadratica_c4_gamma.py")),
  );
  const linhaModulo = `| artefato:modulo | fontes-legadas/lab/auditoria_classificacao_quadratica_c4_gamma.py | ${hashFile(modulo)} | dependencia |`;
  manifesto = manifesto.replace(linhaPrincipal, `${linhaPrincipal}\n${linhaModulo}`); fs.writeFileSync(f.manifest, manifesto);
  const montado = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  assert.equal(montado.sources.filter((item) => item.path.includes("fontes-legadas/lab/")).length, 2);
  assert.ok(fs.existsSync(path.join(f.taskDir, "bundle", "arquivos", "fontes-legadas", "lab", "auditoria_classificacao_quadratica_c4_gamma.py")));
});

test("planejador monta automaticamente nucleo, papel, normas e fonte pedida", async (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  const created = await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-031", title: "Contexto automatico", objective: "Revisar o roadmap.", role: "agente-cientifico", instructions: "Classifique a evidencia sem pesquisar arquivos." });
  const taskDir = created.directory;
  const planned = planContext({ taskDir, projectRoot: PROJECT_ROOT, entities: ["SRC-BRAIN-ROADMAP", "C-020"], outbox: ["resultado.md"] });
  assert(planned.files >= 10);
  const manifest = fs.readFileSync(planned.output, "utf8");
  // O caminho vem do ledger vivo, nao de literal: `propriedade.md` declara a origem de cada
  // entidade, e o que este teste quer afirmar e que o manifesto cita a origem DECLARADA.
  //
  // Ate 2026-08-25 isso era resolvido por `raizLegada`, que devolve a raiz do legado. Isso
  // funcionava enquanto as origens moravam dentro dela, e amarrava o teste a esse fato. Com a
  // liberacao de `OP-414` as 547 origens foram copiadas byte a byte para `fontes-legadas/`,
  // fora do legado, e o ledger passou a apontar para la — entao o teste voltou a ler o ledger,
  // que e o que o comentario acima sempre disse que ele queria.
  //
  // OP-363 continua coberto pela checagem de existencia logo abaixo: comparar texto sem
  // conferir o disco aceitaria um caminho que nao existe.
  const ledger = fs.readFileSync(path.join(PROJECT_ROOT, "research/migracao/propriedade.md"), "utf8").split("\n");
  const origemDeclarada = (entidade) => {
    const linha = ledger.find((l) => l.startsWith(`| ${entidade} |`));
    assert(linha, `entidade ausente do ledger: ${entidade}`);
    return linha.split("|")[5].trim();
  };
  const escapar = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  for (const entidade of ["SRC-BRAIN-REGISTRY", "SRC-BRAIN-ROADMAP"]) {
    const origem = origemDeclarada(entidade);
    assert.equal(fs.existsSync(path.join(PROJECT_ROOT, origem)), true, `origem declarada nao existe: ${origem}`);
    assert.match(manifest, new RegExp(`${entidade} \\| ${escapar(origem)}`));
  }
  assert.match(manifest, /research\.papel\.agente-cientifico\.v1/);
  const bundle = mountContext({ taskDir, projectRoot: PROJECT_ROOT, manifestPath: planned.output });
  assert(bundle.sources.some((source) => source.origin === "obsidian"));
  assert(bundle.sources.some((source) => source.origin === "research"));
  assert.match(fs.readFileSync(path.join(taskDir, "bundle", "contexto.md"), "utf8"), /RESEARCH REGISTRY/i);
  const papelIntegral = fs.readFileSync(path.join(PROJECT_ROOT, "research", "governanca", "papeis", "agente-cientifico.md"), "utf8").trim();
  assert.ok(fs.readFileSync(path.join(taskDir, "bundle", "papel.md"), "utf8").includes(papelIntegral), "papel.md carrega a norma integral, nao um ponteiro");
  const prova = fs.readFileSync(path.join(taskDir, "bundle", "prova-contexto.md"), "utf8");
  assert.match(prova, /## Registro que ja mediu estas entidades/);
  assert.match(prova, /C-020/);
});

test("OP-143, OP-196 e OP-213: bundle entrega papel, precedentes e ferramenta da saida", async (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  const created = await createTask(tasks, { morte: "criterio de teste: o bundle nao permite formular a proposta", id: "T-030", title: "Direcao empacotada", objective: "Formular o proximo trabalho.", role: "diretor", instructions: "Produza somente propostas confirmaveis." });
  const planned = planContext({ taskDir: created.directory, projectRoot: PROJECT_ROOT, includeCore: false, entities: [], outbox: ["resultado.md"] });
  const manifest = fs.readFileSync(planned.output, "utf8");
  assert.match(manifest, /research\/ferramentas\/propor\.js/);
  assert.match(manifest, /^outbox_opcional: \[propostas\.md\]$/m);
  const bundle = mountContext({ taskDir: created.directory, projectRoot: PROJECT_ROOT, manifestPath: planned.output });
  assert.ok(fs.existsSync(path.join(bundle.output, "arquivos", "research", "ferramentas", "propor.js")));
  const papel = fs.readFileSync(path.join(bundle.output, "papel.md"), "utf8");
  assert.match(papel, /Papel: diretor/);
  assert.match(papel, /outbox\/propostas\.md/);
  assert.match(fs.readFileSync(path.join(bundle.output, "outbox", "MANIFESTO.md"), "utf8"), /^- propostas\.md \(opcional\)$/m);
});

test("CLIs sao invocaveis e persistem somente Markdown", (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  const tarefasCli = path.resolve(__dirname, "../ferramentas/tarefas.js"), leaseCli = path.resolve(__dirname, "../ferramentas/lease.js");
  const semMorte = spawnSync(process.execPath, [tarefasCli, "create", "--root", tasks, "--id", "T-022", "--title", "CLI sem criterio", "--objective", "Validar CLI", "--role", "agente-cientifico", "--instructions", "Execute."], { encoding: "utf8" });
  assert.equal(semMorte.status, 1, "criacao sem criterio de morte tem de falhar tambem pelo CLI, que era a porta destrancada");
  assert.match(semMorte.stderr, /SEM_CRITERIO_DE_MORTE/);
  assert.equal(fs.existsSync(path.join(tasks, "T-022")), false, "tarefa recusada nao deixa diretorio para tras");

  const created = spawnSync(process.execPath, [tarefasCli, "create", "--root", tasks, "--id", "T-021", "--title", "CLI", "--objective", "Validar CLI", "--role", "agente-cientifico", "--instructions", "Execute.", "--morte", "o CLI nao devolve status 0"], { encoding: "utf8" });
  assert.equal(created.status, 0, created.stderr); assert.equal(JSON.parse(created.stdout).state.id, "T-021");
  assert.match(fs.readFileSync(path.join(tasks, "T-021", "tarefa.md"), "utf8"), /^criterio_de_morte: o CLI nao devolve status 0$/m);
  const verified = spawnSync(process.execPath, [tarefasCli, "verify", "--root", tasks, "--id", "T-021"], { encoding: "utf8" }); assert.equal(verified.status, 0, verified.stderr);
  const leaseDir = path.join(tasks, "T-021", "lease"), acquired = spawnSync(process.execPath, [leaseCli, "acquire", "--lease", leaseDir, "--owner", "cli"], { encoding: "utf8" }); assert.equal(acquired.status, 0, acquired.stderr);
  const token = JSON.parse(acquired.stdout).token, released = spawnSync(process.execPath, [leaseCli, "release", "--lease", leaseDir, "--token", token], { encoding: "utf8" }); assert.equal(released.status, 0, released.stderr);
});


// Leva uma tarefa ate `resultado_entregue` com bundle que passa nas portas do fluxo.
// Extraido porque dois testes precisam do mesmo caminho, e reproduzi-lo a mao foi o que
// fez a primeira versao deles falhar em BUNDLE_NOT_READY.
async function entregar(root, id, titulo, ator, options = {}) {
  await createTask(root, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id, title: titulo, role: "agente-cientifico", objective: "medir", instructions: "medir e entregar", ...(options.lab ? { lab: options.lab } : {}) });
  const dir = path.join(root, id), bundle = path.join(dir, "bundle");
  await transitionTask(root, id, "contexto_pendente");
  await transitionTask(root, id, "montando_contexto", { ator: options.montador || ator });
  const contexto = "---\nid: b:ctx\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\n---\n\n# Contexto\n";
  fs.writeFileSync(path.join(bundle, "contexto.md"), contexto);
  fs.writeFileSync(path.join(bundle, "manifesto.md"), `---\nid: b:man\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_id: ${id}\n---\n`);
  fs.copyFileSync(path.join(dir, "tarefa.md"), path.join(bundle, "tarefa.md"));
  fs.writeFileSync(path.join(bundle, "prova-contexto.md"), `---\nid: b:prova\ntipo_documento: avaliacao.auditoria\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_sha256: ${sha256(fs.readFileSync(path.join(dir, "tarefa.md")))}\ncontexto_sha256: ${sha256(Buffer.from(contexto))}\n---\n`);
  fs.mkdirSync(path.join(bundle, "outbox"), { recursive: true });
  fs.writeFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "---\nid: b:out\ntipo_documento: operacao.manifesto_contexto\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Outbox\n\n- resultado.md\n");
  fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), "resultado");
  await transitionTask(root, id, "contexto_pronto", { ator: options.montador || ator });
  if (options.somenteContexto) return null;
  const c = await transitionTask(root, id, "reivindicada", { claimTtlMs: 600_000, ator: options.reivindicador || ator });
  await transitionTask(root, id, "executando", { claimToken: c.claimLease.token });
  await transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator });
  return c.claimLease.token;
}

test("OP-460: quem monta e assina o contexto e quem reivindica a execucao", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");
  await entregar(root, "T-460", "continuidade da etapa 0", "executor-460", {
    montador: "montador-460", somenteContexto: true,
  });

  const outro = selecionar(root, "executor-460");
  assert.match(outro.recusadas.find((x) => x.id === "T-460").motivo, /montado e assinado por montador-460/);
  await assert.rejects(
    () => transitionTask(root, "T-460", "reivindicada", { ator: "executor-460", claimTtlMs: 600_000 }),
    (e) => e.code === "SEPARACAO_VIOLADA" && /montou e assinou/.test(e.message),
  );
  assert.equal(leaseAtiva(path.join(root, "T-460")), null, "a reivindicacao recusada nao deixa claim lease");

  const dono = selecionar(root, "montador-460");
  assert.equal(dono.ordem.tarefa, "T-460");
  const reivindicada = await transitionTask(root, "T-460", "reivindicada", { ator: "montador-460", claimTtlMs: 600_000 });
  assert.equal(reivindicada.state.status, "reivindicada");
});

test("OP-218: planejar e labs compartilham estados vivos, incluindo conformidade e devolucao", async (t) => {
  assert.equal(ESTADOS_VIVOS.has("em_conformidade"), true);
  assert.equal(ESTADOS_VIVOS.has("devolvida"), true);
  assert.equal(ESTADOS_VIVOS.has("bloqueada"), false, "bloqueada e decisao do diretor, nao estoque de execucao");

  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await entregar(root, "T-899", "Devolvida ainda ocupa vaga", "executor-899");
  assert.equal(planejar({ root, ator: "planejador-899", teto: 12 }).vivas, 1);
  await transitionTask(root, "T-899", "em_revisao", { reason: "abre merito", ator: "critico-899" });
  escreverParecer(raiz, "T-899", { ator: "critico-899" });
  await transitionTask(root, "T-899", "em_conformidade", { reason: "fecha merito", ator: "critico-899" });
  assert.equal(planejar({ root, ator: "planejador-899", teto: 12 }).vivas, 1);
  await transitionTask(root, "T-899", "devolvida", { reason: "defeito formal", ator: "integrador-899" });
  assert.equal(planejar({ root, ator: "planejador-899", teto: 12 }).vivas, 1, "devolucao nao libera vaga nova");

  const fontes = ["planejar.js", "labs.js"].map((nome) => fs.readFileSync(path.join(PROJECT_ROOT, "research", "ferramentas", nome), "utf8"));
  assert.ok(fontes.every((texto) => /ESTADOS_VIVOS/.test(texto)), "os dois consumidores usam a fonte canonica");
  assert.ok(fontes.every((texto) => !/const VIVAS\s*=/.test(texto)), "nao resta copia local da lista");
});

// `bundle/prova-contexto.md` fixa o sha256 de `tarefa.md` no instante da montagem, e a
// projecao muda a cada transicao. Quem remonta depois de uma volta precisa recongelar, ou a
// porta do bundle (`BUNDLE_NOT_READY`) dispara antes da porta que o teste quer medir.
function recongelarProva(root, id) {
  const dir = path.join(root, id), bundle = path.join(dir, "bundle");
  const contexto = fs.readFileSync(path.join(bundle, "contexto.md"));
  fs.copyFileSync(path.join(dir, "tarefa.md"), path.join(bundle, "tarefa.md"));
  fs.writeFileSync(path.join(bundle, "prova-contexto.md"), `---
id: b:prova
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
tarefa_sha256: ${sha256(fs.readFileSync(path.join(dir, "tarefa.md")))}
contexto_sha256: ${sha256(contexto)}
---
`);
}

test("OP-157, OP-273 e OP-420: pin separa fotografia do contrato e permite segunda volta", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas"), id = "T-898";
  await entregar(root, id, "Contrato estavel entre voltas", "executor-898");
  const dir = path.join(root, id), snapshot = fs.readFileSync(path.join(dir, "bundle", "tarefa.md"));
  await transitionTask(root, id, "em_revisao", { reason: "parecer bloqueante", ator: "critico-898" });
  escreverParecer(raiz, id, { severidade: "bloqueante", ator: "critico-898" });
  await transitionTask(root, id, "bloqueada", { reason: "remontagem operacional", ator: "critico-898", oportunidade: "OP-420" });
  await transitionTask(root, id, "contexto_pendente", { reason: "reescopo sem mudar o contrato", ator: "diretor-898" });
  await transitionTask(root, id, "montando_contexto", { reason: "segunda volta", ator: "executor-898" });

  const live = fs.readFileSync(path.join(dir, "tarefa.md"));
  assert.notEqual(sha256(snapshot), sha256(live), "a projecao operacional mudou entre as voltas");
  assert.equal(taskContractDigest(snapshot), taskContractDigest(live), "o contrato permaneceu identico");
  const pronta = await transitionTask(root, id, "contexto_pronto", { ator: "executor-898" });
  assert.equal(pronta.state.status, "contexto_pronto", "bundle legado pode reentrar sem forjar o pin");

  const texto = live.toString("utf8");
  assert.equal(taskContractDigest(texto), taskContractDigest(texto.replace(/^atualizado_em: .*$/m, "atualizado_em: 2099-01-01T00:00:00Z")));
  assert.equal(taskContractDigest(texto), taskContractDigest(texto.replace(/^estado_operacional: .*$/m, "estado_operacional: criada")));
  assert.notEqual(taskContractDigest(texto), taskContractDigest(texto.replace("medir e entregar", "executar contrato diferente")), "instrucao diferente continua bloqueavel");
  assert.notEqual(taskContractDigest(texto), taskContractDigest(texto.replace(id, "T-897")), "bundle de outra tarefa nao compartilha contrato");
});

test("separacao executor/critico: quem entrega nao revisa", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-separacao-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-900", "Tarefa de teste da separacao", "agente-a");

    // O executor tenta revisar a si mesmo.
    await assert.rejects(
      () => transitionTask(root, "T-900", "em_revisao", { reason: "auto-revisao", ator: "agente-a" }),
      (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
    );
    // Ator distinto passa, e a proibicao segue valendo ate o estado terminal.
    await transitionTask(root, "T-900", "em_revisao", { reason: "revisao por outro ator", ator: "agente-b" });
    escreverParecer(raiz, "T-900");
    await transitionTask(root, "T-900", "em_conformidade", { reason: "merito julgado", ator: "agente-b" });

    // O executor tampouco atesta a conformidade do que produziu.
    await assert.rejects(
      () => transitionTask(root, "T-900", "concluida", { reason: "auto-aprovacao", ator: "agente-a" }),
      (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
    );
    // E o critico nao e o proprio integrador: dois pareceres do mesmo ator sao um parecer
    // escrito duas vezes, e a condicao 3 de AGENTS.md 2.5 pede dois atores.
    await assert.rejects(
      () => transitionTask(root, "T-900", "concluida", { reason: "critico atesta a si mesmo", ator: "agente-b" }),
      (e) => e.code === "QUORUM_INSUFICIENTE",
    );
    await transitionTask(root, "T-900", "concluida", { reason: "conformidade atestada pelo terceiro ator", ator: "agente-c" });
    assert.equal(readTask(root, "T-900").state.status, "concluida");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("transicao terminal sem ator e recusada: identidade nao conferivel e o mesmo que sem separacao", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-ator-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await assert.rejects(() => entregar(root, "T-920", "Sem ator", undefined), (e) => e.code === "ATOR_OBRIGATORIO");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("despertar prioriza revisao pendente, e recusa devolve-la a quem entregou", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-despertar-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await createTask(root, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-910", title: "Tarefa nova sem contexto", role: "agente-cientifico", objective: "o", instructions: "i" });
    let r = await despertar({ root, ator: "agente-a" });
    assert.equal(r.ordem.tarefa, "T-910");
    assert.equal(r.ordem.papel, "agente-cientifico");

    // Entrega esperando parecer passa na frente de tarefa nova: trabalho ja pago que ainda
    // nao virou resultado e o pior estoque em processo.
    await entregar(root, "T-911", "Tarefa entregue", "agente-a");
    r = await despertar({ root, ator: "agente-b" });
    assert.equal(r.ordem.tarefa, "T-911");
    assert.equal(r.ordem.papel, "revisor-critico");
    assert.equal(r.ordem.arquivo_do_papel, "research/governanca/papeis/revisor-critico.md");

    // Para quem entregou, a mesma fila devolve a OUTRA tarefa, com o motivo da recusa —
    // a separacao e checada na SELECAO, antes de gastar o ciclo do agente.
    r = await despertar({ root, ator: "agente-a" });
    assert.equal(r.ordem.tarefa, "T-910");
    assert(r.recusadas.some((x) => x.id === "T-911" && /nao pode julga-la/.test(x.motivo)));

    // Com merito julgado, o despertar chama o INTEGRADOR — e recusa devolve-lo ao critico.
    await transitionTask(root, "T-911", "em_revisao", { reason: "m", ator: "agente-b" });
    escreverParecer(raiz, "T-911");
    await transitionTask(root, "T-911", "em_conformidade", { reason: "m", ator: "agente-b" });
    r = await despertar({ root, ator: "agente-c" });
    assert.equal(r.ordem.tarefa, "T-911");
    assert.equal(r.ordem.papel, "revisor-integrador");
    for (const saida of ["concluida", "falhou --por-criterio-de-morte", "devolvida --reason", "bloqueada --oportunidade", "cancelada"]) {
      assert.match(r.ordem.porque, new RegExp(saida.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), `ordem de rito omitiu ${saida}`);
    }
    r = await despertar({ root, ator: "agente-b" });
    assert(r.recusadas.some((x) => x.id === "T-911" && /nao pode atestar a conformidade/.test(x.motivo)));

    // Despertar de inspecao NAO mexe no estado: selecionar e reservar sao atos separados.
    assert.equal(listTasks(root, { status: "criada" }).length, 1);

    // Com --reservar, o agente sai do despertar ja dono, e a tarefa some da fila dos outros.
    r = await despertar({ root, ator: "agente-a", reservar: true });
    assert.equal(r.ordem.tarefa, "T-910");
    assert.equal(r.ordem.estado_atual, "contexto_pendente");
    assert.equal(listTasks(root, { status: "criada" }).length, 0);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-227 e OP-327: duas reservas continuam a montagem antes de abrir outra tarefa", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");
  await createTask(root, { id: "T-227", title: "montagem prioritaria", role: "agente-cientifico", objective: "montar", instructions: "montar", classe: "plataforma", prioridade: 0, morte: "falha se o ator reservar duas tarefas" });
  await createTask(root, { id: "T-228", title: "nova frente", role: "agente-cientifico", objective: "montar", instructions: "montar", classe: "plataforma", prioridade: 3, morte: "falha se a nova frente preceder a montagem iniciada" });
  const primeira = await despertar({ root, ator: "ator-227", reservar: true });
  // Z-063: a segunda chamada e a rodada SEGUINTE do mesmo ator — e o que o teste sempre quis
  // dizer com "duas reservas". Sem encerrar a primeira, a guarda de rodada devolveria a ordem
  // identica e o teste mediria a guarda em vez da precedencia do seletor, que e o seu assunto.
  encerrarRodada(root, "ator-227");
  const segunda = await despertar({ root, ator: "ator-227", reservar: true });
  assert.equal(primeira.ordem.tarefa, "T-227");
  assert.equal(segunda.ordem.tarefa, "T-227", "a segunda reserva avanca a mesma montagem, nao abre T-228");
  assert.equal(readTask(root, "T-227").state.status, "montando_contexto");
  assert.equal(readTask(root, "T-228").events.length, 1, "a segunda tarefa permanece intocada");
});

test("planejador: fila vazia de tarefas vira ordem de planejamento, e o teto segura", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-planejar-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    // Sem tarefa alguma, o despertar nao devolve "fila vazia" em silencio: ou ha o que
    // planejar, ou ele diz por que nao ha. Sistema que para quando a fila esvazia nao e
    // autonomo — e essa a diferenca que o planejador existe para fazer.
    const r = await despertar({ root, ator: "planejador-a" });
    // Com labs abertos e parados no repositorio, o diretor tem precedencia — ele olha o
    // estado da pesquisa, enquanto o planejador so reage a fila de oportunidades.
    if (r.ordem) assert.equal(r.ordem.papel, "diretor");
    else assert(r.recusadas.some((x) => x.id === "planejamento"), "sem ordem, o despertar declara por que nao planejou");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("triagem do planejador recusa oportunidade sem criterio de morte e duplicata", () => {
  const base = { id: "OP-999", tipo: "pesquisa", estado: "aberta", titulo: "t", oportunidade: "uma frase falseavel", morte: null };
  // Pesquisa sem criterio de morte nao vira tarefa: sem a medicao que a faz falhar, ela
  // nunca termina — a falha exata do loop legado.
  assert(triar(base, []).some((m) => /criterio de morte/.test(m)));
  assert.deepEqual(triar({ ...base, morte: "se o efeito nao passar do nulo" }, []), []);
  // Duplicata e o modo mais comum de a fila crescer sem o trabalho andar.
  assert(triar({ ...base, morte: "x" }, [{ id: "T-050", titulo: "resolver OP-999 de vez" }]).some((m) => /ja existe tarefa/.test(m)));
  // Oportunidade ja encaminhada nao volta para a fila.
  assert(triar({ ...base, morte: "x", estado: "em_tarefa" }, []).some((m) => /nao e candidato/.test(m)));
});

test("OP-114: planejador nao classifica conserto como pesquisa e pulso corrige o legado pela origem", () => {
  assert.equal(classeDaOportunidade({ tipo: "pesquisa" }), "pesquisa");
  assert.equal(classeDaOportunidade({ tipo: "defeito" }), "plataforma");
  assert.equal(classeDaOportunidade({ tipo: "registro" }), "plataforma");

  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op114-"));
  try {
    for (const [id, origem] of [["T-901", "OP-901"], ["T-902", "OP-902"]]) {
      const dir = path.join(raiz, id);
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, "tarefa.md"), `---\nid: ${id}\n---\n\n# ${id}\n\n## Instrucoes\n\nOportunidade de origem: research/oportunidades/x.md (${origem}).\n`);
    }
    const tarefas = [
      { id: "T-901", classe: "pesquisa", status: "concluida" },
      { id: "T-902", classe: "pesquisa", status: "concluida" },
    ];
    const oportunidades = [
      { id: "OP-901", tipo: "defeito", estado: "encerrada" },
      { id: "OP-902", tipo: "pesquisa", estado: "encerrada" },
    ];
    const pulso = medirPulso(raiz, tarefas, oportunidades, Date.parse("1900-01-01T12:00:00Z"), "1900-01-01");
    assert.deepEqual(pulso.hipoteses_testadas, [{ id: "T-902", status: "concluida" }]);
    assert.deepEqual(pulso.terminais_por_classe, [{ classe: "pesquisa", n: 2 }], "classe operacional historica continua visivel, sem ser confundida com hipotese");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-353: preflight tolera somente a janela curta de publicacao do historico", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op353-"));
  const alvo = path.join(raiz, "parecer.md");
  const historico = path.join(raiz, "parecer.log.md");
  fs.writeFileSync(alvo, "# parecer\n");
  // O custo de iniciar outro Node nao pertence aos 100 ms medidos pela guarda. Sob a suite
  // completa o filho pode levar mais que isso para iniciar, embora publique 30 ms depois de
  // estar pronto. O handshake ancora a medicao na janela entre os DOIS arquivos, que e o
  // defeito de OP-353, e nao na disputa de CPU do runner.
  const filho = spawn(process.execPath, ["-e", "process.send('pronto'); setTimeout(() => require('fs').writeFileSync(process.argv[1], '# historico\\n'), 30)", historico], {
    stdio: ["ignore", "ignore", "inherit", "ipc"],
  });
  try {
    await new Promise((resolve, reject) => {
      filho.once("message", resolve);
      filho.once("error", reject);
    });
    assert.equal(historyExistsAfterBriefRetry(alvo), true, "o companheiro publicado logo depois da listagem deve ser relido");
    await new Promise((resolve, reject) => {
      filho.once("exit", (code) => code === 0 ? resolve() : reject(new Error(`filho saiu ${code}`)));
      filho.once("error", reject);
    });
    fs.rmSync(historico, { force: true });
    assert.equal(historyExistsAfterBriefRetry(alvo, 1, 1), false, "ausencia persistente continua sendo defeito");
  } finally {
    if (!filho.killed) filho.kill();
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-362: briefing entrega morte ao critico e CLI aceita a bandeira documentada", () => {
  assert.deepEqual(parseFlags(["transition", "--root", "x", "--por-criterio-de-morte"]), {
    command: "transition", flags: { root: "x", "por-criterio-de-morte": true },
  });
  const fonte = fs.readFileSync(path.join(PROJECT_ROOT, "research", "ferramentas", "montar-contexto.js"), "utf8");
  assert.match(fonte, /executor NAO tenta levar a tarefa diretamente a falhou/);
  assert.match(fonte, /revisor-critico praticar a transicao terminal/);
});

test("lab aberto sem tarefa viva chama o diretor, e o diretor vem antes do planejador", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-lab-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    // Lab e a unidade que torna possivel a pergunta "acabaram as tarefas DESTE lab" — antes
    // dele o fluxo so sabia responder "acabaram as tarefas", e diretor e por lab.
    const r = await despertar({ root, ator: "agente-a" });
    // No repositorio real ha labs abertos sem tarefa viva; a ordem devolvida tem de ser de
    // diretor OU de algo mais prioritario, nunca de planejador enquanto houver lab parado.
    if (r.ordem && r.ordem.papel === "diretor") {
      assert.ok(r.ordem.lab, "ordem de diretor declara o lab");
      assert.equal(r.ordem.arquivo_do_papel, "research/governanca/papeis/diretor.md");
    }
    // A consulta que sustenta o gatilho responde sem tarefa nenhuma no root temporario.
    const parados = semTarefaViva({ root });
    assert.ok(Array.isArray(parados));
    assert.ok(parados.every((l) => l.tarefas_vivas === 0), "so entra lab sem tarefa viva");
    assert.ok(parados.every((l) => l.estado_lab !== "encerrada"), "lab encerrado nao pede diretor");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-348 e OP-432: confirmacao e unica por proposta e aceita uma segunda rodada", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-propor-"));
  const td = path.join(raiz, "tarefas", "T-500");
  fs.mkdirSync(path.join(td, "outbox"), { recursive: true });
  const L = (a) => a.join(String.fromCharCode(10));
  fs.writeFileSync(path.join(td, "tarefa.md"), L([
    "---", "id: T-500", "tipo_documento: operacao.tarefa", "estado_documental: ativo",
    "autoria: G", "tarefa_id: T-500", "papel: agente-cientifico", "lab: LAB-X",
    "criado_em: 2026-08-12", "atualizado_em: 2026-08-12", "---", "", "# T-500 — x", "",
  ]));
  try {
    iniciar(td);
    // O template ensina por exemplo, e o exemplo tem a forma exata de uma proposta. Se o
    // parser nao descartasse comentario HTML, `iniciar` sozinho ja criaria tarefa fantasma.
    assert.equal(lerPropostas(td).length, 0);

    fs.appendFileSync(path.join(td, "outbox", "propostas.md"), L([
      "", "### tarefa: medir na escala seguinte",
      "- objetivo: o desvio persiste?",
      "- morte: se o desvio cair abaixo do nulo em 10^9", "",
      "### tarefa: ideia sem criterio", "- objetivo: investigar melhor", "",
      "### oportunidade: numero sem fonte no dossie vizinho", "- tipo: defeito", "- classe: divergencia-nao-comparada", "",
    ]));
    assert.equal(lerPropostas(td).length, 3);

    const r = await confirmar(td, { ator: "critico-b", executor: "agente-a", aceitar: "1,2,3", root: path.join(raiz, "tarefas") });
    assert.equal(r.criadas.length, 1, "so a tarefa com criterio de morte e criada");
    assert.match(r.recusadas.find((x) => x.n === "2").motivo, /sem criterio de morte/);
    // Oportunidade nao e criada aqui: `oportunidades.js` aloca ID sob lock, e duplicar a
    // criacao em dois lugares seria o dual-write que a arquitetura proibe.
    assert.match(r.encaminhadas.find((x) => x.n === "3").motivo, /oportunidades\.js criar/);

    // Simula o formato historico que OP-432 encontrou: decisao apenas no front matter.
    // As tres entradas continuam decididas pelo par `decidido_por` + `decididas: 3`.
    const propostasFile = path.join(td, "outbox", "propostas.md");
    fs.writeFileSync(propostasFile, fs.readFileSync(propostasFile, "utf8").replace(/^- decidido_por: .*\r?\n/gm, ""));
    assert.equal(propostasPendentes(td), null);
    fs.appendFileSync(path.join(td, "outbox", "propostas.md"), L([
      "", "### oportunidade: defeito encontrado na segunda rodada",
      "- tipo: defeito", "- classe: regressao", "- porque: a rodada nova mediu outro sitio", "",
    ]));
    assert.deepEqual(propostasPendentes(td), {
      total: 4, decididas: 3,
      arquivo: path.relative(PROJECT_ROOT, path.join(td, "outbox", "propostas.md")).split(path.sep).join("/"),
    });
    const segunda = await confirmar(td, { ator: "critico-c", executor: "agente-a", aceitar: "4", root: path.join(raiz, "tarefas") });
    assert.equal(segunda.encaminhadas.length, 1);
    assert.equal(segunda.encaminhadas[0].n, "4", "a numeracao continua global na segunda rodada");
    assert.equal(propostasPendentes(td), null);
    assert.deepEqual(lerPropostas(td).map((p) => p.decidido_por), ["critico-b", "critico-b", "critico-b", "critico-c"], "a compatibilidade migra tambem os blocos antigos");

    await assert.rejects(
      () => confirmar(td, { ator: "critico-d", executor: "agente-a", root: path.join(raiz, "tarefas") }),
      /ja decididas por critico-c/,
      "reconfirmar sem bloco novo nao pode recriar o lote",
    );
    assert.equal(fs.readdirSync(path.join(raiz, "tarefas")).filter((n) => /^T-\d+/.test(n)).length, 2, "so existem a tarefa-mae e a unica filha criada na primeira decisao");

    // O canal existe justamente para que quem executa nao encha a propria fila.
    await assert.rejects(
      () => confirmar(td, { ator: "agente-a", executor: "agente-a", root: path.join(raiz, "tarefas") }),
      /nao pode confirmar as proprias propostas/,
    );
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

// Z-024: `revisor-critico.md` seccao 12 declara "Recusar e o caso comum", e o codigo fazia o
// contrario — omitir `--aceitar` criava TODAS as tarefas propostas, e nao havia forma de
// recusar todas. Medido em 2026-08-31 com T-128: `agente-3` confirmou sem a flag pretendendo
// nao selecionar a proposta 3, e T-132 nasceu assim mesmo.
test("Z-024: sem --aceitar a confirmacao para, e 'nenhuma' recusa todas explicitamente", async (t) => {
  const raiz = temporaryRoot(t), td = path.join(raiz, "tarefas", "T-524");
  const L = (a) => a.join(String.fromCharCode(10));
  iniciar(td, { data: "2026-08-31" });
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"), L([
    "", "### tarefa: primeira proposta", "- morte: falha se o efeito sumir", "",
    "### tarefa: segunda proposta", "- morte: falha se o efeito sumir", "",
    "### oportunidade: achado que se registra", "- tipo: defeito", "- classe: regressao", "",
  ]));

  // O silencio deixou de ser aceitacao: nada e criado e nada e carimbado.
  await assert.rejects(
    () => confirmar(td, { ator: "critico-524", executor: "executor-524", root: path.join(raiz, "tarefas") }),
    /--aceitar obrigatorio quando ha proposta de tarefa ou oportunidade pendente/,
  );
  // A flag sem valor chega como "true" pelo parser de CLI; recusar tudo por acidente seria o
  // mesmo defeito com o sinal trocado.
  await assert.rejects(
    () => confirmar(td, { ator: "critico-524", executor: "executor-524", aceitar: "true", root: path.join(raiz, "tarefas") }),
    /--aceitar obrigatorio quando ha proposta de tarefa ou oportunidade pendente/,
  );
  await assert.rejects(
    () => confirmar(td, { ator: "critico-524", executor: "executor-524", aceitar: "nenhuma,2", root: path.join(raiz, "tarefas") }),
    /nao se combina com numeros/,
  );
  assert.deepEqual(lerPropostas(td).map((p) => p.decidido_por || null), [null, null, null], "confirmacao barrada nao carimba decisao");
  assert.equal(fs.readdirSync(path.join(raiz, "tarefas")).filter((n) => /^T-\d+/.test(n)).length, 1, "e nao cria filha nenhuma");

  // `nenhuma` e a recusa explicita de todas, inclusive oportunidades (OP-558).
  const r = await confirmar(td, { ator: "critico-524", executor: "executor-524", aceitar: "nenhuma", root: path.join(raiz, "tarefas") });
  assert.equal(r.criadas.length, 0);
  assert.deepEqual(r.recusadas.map((x) => x.n), ["1", "2", "3"]);
  assert.ok(r.recusadas.every((x) => /--aceitar nenhuma/.test(x.motivo)));
  assert.equal(r.encaminhadas.length, 0, "nenhuma proposta foi selecionada");
  assert.equal(propostasPendentes(td), null, "recusar todas fecha a porta, como decidir fecha");
});

test("OP-067: campo '- tipo:' dentro de um bloco oportunidade nao abre a fila ao executor", async () => {
  // O cabecalho do bloco (`### oportunidade:`) e quem decide o canal. Um campo `- tipo:
  // tarefa` DENTRO desse bloco e a classe da oportunidade (tarefa | pesquisa | defeito |
  // registro sao os valores que `oportunidades.js` aceita para `--tipo`), nao uma proposta
  // de tarefa — se ele vencesse o cabecalho, `confirmar` chamaria `createTask` por um canal
  // que existe para impedir exatamente isso.
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op067-"));
  const td = path.join(raiz, "tarefas", "T-501");
  fs.mkdirSync(path.join(td, "outbox"), { recursive: true });
  const L = (a) => a.join(String.fromCharCode(10));
  try {
    iniciar(td);
    fs.appendFileSync(path.join(td, "outbox", "propostas.md"), L([
      "", "### oportunidade: campo tipo confunde o leitor",
      "- tipo: tarefa",
      "- morte: sempre morre",
      "- porque: reproducao OP-067", "",
    ]));

    const [p] = lerPropostas(td);
    assert.equal(p.tipo, "oportunidade", "o canal e o do cabecalho do bloco, nao o do campo");
    assert.equal(p.tipo_oportunidade, "tarefa", "a classe declarada no campo nao se perde");

    const r = await confirmar(td, { ator: "critico-b", executor: "agente-a", aceitar: "1", root: path.join(raiz, "tarefas") });
    assert.equal(r.criadas.length, 0, "nenhuma tarefa e criada por um bloco oportunidade");
    assert.match(r.encaminhadas.find((x) => x.n === "1").motivo, /oportunidades\.js criar/);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-138: campos de proposta acumulam continuacao sem engolir o campo seguinte nem listas", (t) => {
  const raiz = temporaryRoot(t), td = path.join(raiz, "T-138");
  iniciar(td, { data: "2026-08-25" });
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"), [
    "", "### tarefa: preservar criterio multilinha",
    "- objetivo: medir a mesma entrada", "na mesma maquina e com as mesmas flags",
    "- morte: falha se o valor nao reproduzir", "ou se o controle preservar o efeito",
    "- porque: o resultado deixou duas explicacoes rivais",
    "  - este item nao pertence ao campo porque", "",
  ].join(String.fromCharCode(10)));

  const [p] = lerPropostas(td);
  assert.equal(p.objetivo, "medir a mesma entrada na mesma maquina e com as mesmas flags");
  assert.equal(p.morte, "falha se o valor nao reproduzir ou se o controle preservar o efeito");
  assert.equal(p.porque, "o resultado deixou duas explicacoes rivais");
});

test("OP-222: montagem em curso fica com o ator que entrou na faixa", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await createTask(root, {
    id: "T-222", title: "Montagem exclusiva", role: "agente-cientifico",
    objective: "montar sem concorrencia", instructions: "monte o bundle",
    morte: "falha se dois montadores receberem a mesma pasta",
  });
  await transitionTask(root, "T-222", "contexto_pendente");
  await transitionTask(root, "T-222", "montando_contexto", { ator: "montador-a" });

  const [projetada] = listTasks(root);
  assert.equal(projetada.ator_montagem_em_curso, "montador-a");

  const segundo = selecionar(root, "montador-b");
  assert.notEqual(segundo.ordem?.id, "T-222");
  assert.match(segundo.recusadas.find((r) => r.id === "T-222").motivo, /montagem em curso por montador-a/);

  const original = selecionar(root, "montador-a");
  assert.equal(original.ordem.tarefa, "T-222");
  assert.equal(original.ordem.papel, "agente-cientifico");
});

test("OP-291: classe do defeito viaja da proposta ao comando de encaminhamento", async (t) => {
  const raiz = temporaryRoot(t), td = path.join(raiz, "tarefas", "T-291");
  iniciar(td, { data: "2026-08-25" });
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"), [
    "", "### oportunidade: parser perde a continuacao",
    "- tipo: defeito", "- classe: regressao", "- porque: o teste reproduziu", "",
    "### oportunidade: defeito sem classificacao",
    "- tipo: defeito", "- porque: faltou decidir a classe", "",
  ].join(String.fromCharCode(10)));

  const r = await confirmar(td, { ator: "critico-291", executor: "executor-291", aceitar: "1,2", root: path.join(raiz, "tarefas") });
  assert.match(r.encaminhadas.find((x) => x.n === "1").motivo, /oportunidades\.js criar --tipo defeito --classe regressao/);
  assert.match(r.recusadas.find((x) => x.n === "2").motivo, /acrescente.*'- classe: nao-classificada'/);
});

test("OP-443: classe default de tarefa e declarada ao confirmar", async (t) => {
  const raiz = temporaryRoot(t), td = path.join(raiz, "tarefas", "T-443");
  iniciar(td, { data: "2026-08-31" });
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"), [
    "", "### tarefa: proposta anterior ao campo classe",
    "- objetivo: conferir o default sem inferir prosa",
    "- morte: falha se a classe gravada ficar silenciosa",
    "- classe pretendida: plataforma", "",
  ].join(String.fromCharCode(10)));

  const r = await confirmar(td, { ator: "critico-443", executor: "executor-443", aceitar: "1", root: path.join(raiz, "tarefas") });
  assert.equal(r.criadas.length, 1);
  assert.match(r.avisos[0].motivo, /classe default 'pesquisa'/);
  assert.match(fs.readFileSync(path.join(raiz, "tarefas", r.criadas[0].id, "tarefa.md"), "utf8"), /^classe: pesquisa$/m);
  assert.match(fs.readFileSync(path.join(td, "outbox", "propostas.md"), "utf8"), /\*\*aviso\*\* 1 .*classe default 'pesquisa'/);
});

test("OP-470: recusa por gate encerrado volta ao diretor e sai por decisao append-only", (t) => {
  const raiz = temporaryRoot(t), tarefas = path.join(raiz, "research", "tarefas");
  const tarefa = path.join(tarefas, "T-470"), outbox = path.join(tarefa, "outbox");
  const ops = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(outbox, { recursive: true }); fs.mkdirSync(ops, { recursive: true });
  fs.writeFileSync(path.join(ops, "OP-378-gate.md"), "---\nid: OP-378\nestado: aberta\n---\n", "utf8");
  fs.writeFileSync(path.join(outbox, "propostas.md"), [
    "---", "id: PROP-T-470", "tipo_documento: investigacao.proposta_trabalho", "estado_documental: em_revisao", "autoria: Guilherme Farias Lima", "---", "",
    "# Propostas", "", "### tarefa: medir depois do gate", "- objetivo: medir", "- morte: falha se nada mudar", "- classe: pesquisa", "",
    "## Decisão", "", "- **recusada** 1 (medir depois do gate): pesquisa nova congelada por OP-378; proposta nao admitida na fila", "",
  ].join("\n"), "utf8");

  assert.deepEqual(recusasCondicionaisSuperadas(tarefas), [], "gate ainda aberto conserva a recusa");
  fs.writeFileSync(path.join(ops, "OP-378-gate.md"), "---\nid: OP-378\nestado: encerrada\n---\n", "utf8");
  const pendentes = recusasCondicionaisSuperadas(tarefas);
  assert.equal(pendentes.length, 1);
  assert.deepEqual({ tarefa: pendentes[0].tarefa, n: pendentes[0].n, gate: pendentes[0].gate }, { tarefa: "T-470", n: "1", gate: "OP-378" });
  const ordem = servirReavaliacaoCondicional(tarefas, "diretor-2", []);
  assert.equal(ordem.ordem.papel, "diretor");
  assert.deepEqual(ordem.ordem.propostas_condicionais_superadas.map((item) => `${item.tarefa}/${item.n}`), ["T-470/1"]);

  registrarReavaliacao(tarefa, { n: "1", ator: "diretor-2", decisao: "mantida", motivo: "a política atual ainda congela pesquisa nova" });
  assert.deepEqual(recusasCondicionaisSuperadas(tarefas), [], "decisao append-only encerra o alerta sem apagar a recusa historica");
  assert.match(fs.readFileSync(path.join(outbox, "propostas.md"), "utf8"), /\*\*reavaliada\*\* 1 .*\[OP-378\]: mantida por diretor-2/);
});

test("OP-399 e OP-400: T-085 corrige razão, quatro caminhos e direção da subcontagem", () => {
  const resultado = fs.readFileSync(path.join(PROJECT_ROOT, "research", "tarefas", "T-085", "outbox", "resultado.md"), "utf8");
  assert.match(resultado, /tetos diferentes por duas ordens de magnitude \(razão `10⁹\/10⁷ = 100`\)/);
  assert.doesNotMatch(resultado, /tetos diferentes por três ordens de magnitude/);
  assert.match(resultado, /Os quatro caminhos resolvem\s+contra a árvore congelada/);
  assert.doesNotMatch(resultado, /grafa três\s+dos quatro itens como caminho relativo/);
  assert.match(resultado, /Como ela subconta atribuição, torna a ausência mais fácil de encontrar e aponta na\s+mesma direção da negativa/);
});

test("OP-309 OP-310 OP-325: errata distingue programa, teto e contagem sem reescrever legado", () => {
  const t085 = fs.readFileSync(path.join(PROJECT_ROOT, "research", "tarefas", "T-085", "outbox", "resultado.md"), "utf8");
  const t088 = fs.readFileSync(path.join(PROJECT_ROOT, "research", "tarefas", "T-088", "outbox", "resultado.md"), "utf8");
  assert.match(t085, /o `0\.894` é de `m2_ec_fast\.cpp`/);
  assert.match(t085, /`664579 = π\(10⁷\)` é a quantidade de primos até esse mesmo teto/);
  assert.match(t085, /não são duas escalas nem dois runs/);
  assert.doesNotMatch(t085, /`664579` é π\(10⁶\), valor tabelado/);
  assert.match(t088, /Absorção posterior das correções documentais/);
  assert.match(t088, /encerra conjuntamente `OP-309`, `OP-310` e `OP-325`/);
});

test("OP-215 e OP-558: oportunidade selecionada e encaminhada; nao selecionada e recusada", async (t) => {
  const raiz = temporaryRoot(t), td = path.join(raiz, "tarefas", "T-215");
  iniciar(td, { data: "2026-08-25" });
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"), [
    "", "### tarefa: tarefa selecionada", "- morte: falha se nao rodar", "",
    "### tarefa: tarefa descartada", "- morte: falha se entrar", "",
    "### oportunidade: achado que precisa de registro", "- tipo: registro", "- porque: nao perder o achado", "",
  ].join(String.fromCharCode(10)));

  const r = await confirmar(td, { ator: "critico-215", executor: "executor-215", aceitar: "1,3", root: path.join(raiz, "tarefas") });
  assert.equal(r.encaminhadas.length, 1);
  assert.equal(r.encaminhadas[0].n, "3");
  assert.equal(r.recusadas.some((x) => x.n === "3"), false);
  const rodape = fs.readFileSync(path.join(td, "outbox", "propostas.md"), "utf8");
  assert.match(rodape, /\*\*encaminhada\*\* 3/);
  assert.doesNotMatch(rodape, /\*\*recusada\*\* 3/);
  assert.match(rodape, /\*\*recusada\*\* 2 .*nao selecionada pelo revisor/);
});

test("OP-558: lote somente de oportunidades exige decisao explicita e grava a recusa", async (t) => {
  const raiz = temporaryRoot(t), td = path.join(raiz, "tarefas", "T-558");
  iniciar(td, { data: "2026-09-01" });
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"), [
    "", "### oportunidade: premissa que o revisor refutou", "- tipo: registro",
    "- porque: a medicao contradiz a premissa", "",
  ].join(String.fromCharCode(10)));

  await assert.rejects(
    () => confirmar(td, { ator: "critico-558", executor: "executor-558", root: path.join(raiz, "tarefas") }),
    /--aceitar obrigatorio quando ha proposta de tarefa ou oportunidade pendente/,
  );
  const r = await confirmar(td, { ator: "critico-558", executor: "executor-558", aceitar: "nenhuma", root: path.join(raiz, "tarefas") });
  assert.deepEqual(r.encaminhadas, []);
  assert.deepEqual(r.recusadas.map((item) => item.n), ["1"]);
  assert.match(fs.readFileSync(path.join(td, "outbox", "propostas.md"), "utf8"), /\*\*recusada\*\* 1 .*--aceitar nenhuma/);
});

test("OP-261: root implicito de propostas independe do cwd", (t) => {
  const cwdOriginal = process.cwd(), outroCwd = temporaryRoot(t);
  try {
    process.chdir(outroCwd);
    assert.equal(raizDeTarefas(), path.join(PROJECT_ROOT, "research", "tarefas"));
    assert.equal(raizDeTarefas({ root: "research/tarefas" }), path.join(PROJECT_ROOT, "research", "tarefas"));
    assert.equal(raizDeTarefas({ root: path.join(outroCwd, "tarefas") }), path.join(outroCwd, "tarefas"));
  } finally {
    process.chdir(cwdOriginal);
  }
});

test("OP-548: iniciar corrige o preambulo errado copiado de tarefa vizinha, sem tocar nos blocos ja escritos", (t) => {
  // Sete `outbox/propostas.md` (T-128 a T-139) circularam um preambulo escrito a mao que
  // contradiz o template: "a classe pretendida vai dentro do `porque`" quando o campo
  // `- classe:` sempre existiu como campo proprio. `iniciar` so escrevia quando o arquivo
  // NAO existia, entao nunca corrigia o que fora copiado. Este teste prova que ele agora
  // corrige o paragrafo errado e preserva tudo que o executor ja escreveu abaixo dele.
  const root = temporaryRoot(t);
  const taskDir = path.join(root, "T-999");
  fs.mkdirSync(path.join(taskDir, "outbox"), { recursive: true });
  const arquivo = path.join(taskDir, "outbox", "propostas.md");
  const blocoExecutor = [
    "### tarefa: um titulo qualquer escrito pelo executor",
    "- objetivo: uma frase falseavel do executor",
    "- morte: a medicao que faz esta tarefa falhar",
    "- porque: Tipo: pesquisa.",
    "",
  ].join("\n");
  fs.writeFileSync(arquivo, [
    "---", "id: PROP-T-999", "tipo_documento: investigacao.proposta_trabalho",
    "estado_documental: em_revisao", "autoria: Guilherme Farias Lima",
    "criado_em: 2026-08-31", "atualizado_em: 2026-08-31", "---", "",
    "# Propostas desta tarefa", "",
    "> Escrito pelo executor, criado pelo revisor. Cada campo em UMA linha só (`OP-138`); a classe",
    "> pretendida vai dentro do `porque` (`OP-291`).", "",
    blocoExecutor,
  ].join("\n"), "utf8");

  const r = iniciar(taskDir, {});
  assert.equal(r.criado, false, "arquivo ja existia; iniciar nao cria de novo");
  assert.equal(r.preambuloCorrigido, true, "a correcao tem de ser reportada, nao silenciosa");
  const depois = fs.readFileSync(arquivo, "utf8");
  assert.doesNotMatch(depois, /vai dentro do/, "a frase errada tem de sumir");
  assert.match(depois, /Nada aqui existe na fila ate ser/, "o preambulo canonico tem de entrar no lugar");
  assert.match(depois, /### tarefa: um titulo qualquer escrito pelo executor/, "o bloco do executor nao pode ser tocado");
  assert.match(depois, /- porque: Tipo: pesquisa\./, "conteudo do bloco do executor preservado ate o fim");
  // Blocos vizinhos ao preambulo tem de continuar separados por linha em branco, senao a
  // primeira "###" colaria no blockquote.
  assert.match(depois, /confirmado — propor e barato de proposito; admitir e de outro ator\.\r?\n\r?\n### tarefa/);

  // Idempotente: chamar de novo nao reintroduz mudanca nem quebra o arquivo ja corrigido.
  const r2 = iniciar(taskDir, {});
  assert.equal(r2.preambuloCorrigido, undefined, "arquivo ja correto nao deve ser marcado como corrigido de novo");
  assert.equal(fs.readFileSync(arquivo, "utf8"), depois);

  // Arquivo com o preambulo CANONICO nao e tocado nem marcado.
  const outroDir = path.join(root, "T-998");
  fs.mkdirSync(path.join(outroDir, "outbox"), { recursive: true });
  const primeira = iniciar(outroDir, {});
  assert.equal(primeira.criado, true);
  const conteudoOriginal = fs.readFileSync(primeira.arquivo, "utf8");
  const segunda = iniciar(outroDir, {});
  assert.equal(segunda.criado, false);
  assert.equal(segunda.preambuloCorrigido, undefined);
  assert.equal(fs.readFileSync(primeira.arquivo, "utf8"), conteudoOriginal);
});

test("OP-272: secoes do template de parecer coincidem com a saida normativa", () => {
  const { SECOES_PARECER } = require("../ferramentas/revisao-critica.js");
  assert.deepEqual(SECOES_PARECER, [
    "Contrato e execução", "Achados", "Explicação rival", "O que não caiu", "Oportunidades",
  ]);
  assert.equal(SECOES_PARECER.includes("Menor conserto"), false);
});

test("OP-418: oportunidade aberta prende a saida de bloqueada salvo superacao explicita", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  fs.writeFileSync(path.join(oportunidades, "OP-418-causa.md"), "---\nid: OP-418\ntipo_documento: investigacao.oportunidade\nestado: aberta\n---\n");
  await createTask(root, { id: "T-418", title: "Bloqueio rastreado", role: "agente-cientifico", objective: "teste", instructions: "teste", morte: "falha se a causa aberta for ignorada" });
  await transitionTask(root, "T-418", "contexto_pendente");
  await transitionTask(root, "T-418", "montando_contexto", { ator: "montador-418" });
  await transitionTask(root, "T-418", "bloqueada", { ator: "montador-418", reason: "causa medida", oportunidade: "OP-418" });

  await assert.rejects(
    () => transitionTask(root, "T-418", "contexto_pendente", { ator: "diretor-418", reason: "reescopo" }),
    (e) => e.code === "BLOQUEIO_AINDA_ABERTO",
  );
  await assert.rejects(
    () => transitionTask(root, "T-418", "contexto_pendente", { superarBloqueio: true }),
    (e) => e.code === "SUPERACAO_SEM_RASTRO",
  );
  const superada = await transitionTask(root, "T-418", "contexto_pendente", {
    superarBloqueio: true, ator: "diretor-418", reason: "reescopo elimina a dependencia sem encerrar a OP geral",
  });
  assert.equal(superada.state.status, "contexto_pendente");
  assert.equal(superada.event.payload.ator, "diretor-418");
  assert.equal(superada.event.payload.superou_bloqueio, "OP-418");
  assert.match(superada.event.payload.motivo, /elimina a dependencia/);
});

test("Z-034: o portao de bloqueio le as oportunidades pela mesma raiz que despertar.js, fora do cwd", async (t) => {
  // `estadoDaOportunidade` e `oportunidadeDoUltimoBloqueio` resolviam `root` contra o cwd,
  // enquanto `despertar.js` resolve contra PROJECT_ROOT. Com cwd fora do projeto e um root
  // relativo, a pasta de oportunidades sumia, `estadoDaOportunidade` devolvia `estado: null`
  // e BLOQUEIO_AINDA_ABERTO deixava de barrar EM SILENCIO — a tarefa saia de `bloqueada` com
  // a causa ainda aberta. O root aqui e relativo A PROJECT_ROOT, que e o que o fluxo usa.
  const raiz = temporaryRoot(t), absoluto = path.join(raiz, "research", "tarefas");
  const relativo = path.relative(PROJECT_ROOT, absoluto);
  assert.equal(path.isAbsolute(relativo), false);
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  fs.writeFileSync(path.join(oportunidades, "OP-034-causa.md"), [
    "---", "id: OP-034", "tipo_documento: investigacao.oportunidade", "estado: aberta", "---", "",
  ].join("\n"));
  await createTask(absoluto, { id: "T-034", title: "Bloqueio lido fora do cwd", role: "agente-cientifico", objective: "teste", instructions: "teste", morte: "falha se a causa aberta ficar invisivel" });
  await transitionTask(absoluto, "T-034", "contexto_pendente");
  await transitionTask(absoluto, "T-034", "montando_contexto", { ator: "montador-034" });
  await transitionTask(absoluto, "T-034", "bloqueada", { ator: "montador-034", reason: "causa medida", oportunidade: "OP-034" });

  const cwdOriginal = process.cwd(), outroCwd = temporaryRoot(t);
  try {
    process.chdir(outroCwd);
    assert.equal(estadoDaOportunidade(relativo, "OP-034").estado, "aberta");
    assert.deepEqual(bloqueiosAbertos(relativo, readTask(relativo, "T-034").events).map((b) => b.id), ["OP-034"]);
    assert.equal(oportunidadeDoUltimoBloqueio(relativo, readTask(relativo, "T-034").events).estado, "aberta");
    await assert.rejects(
      () => transitionTask(relativo, "T-034", "contexto_pendente", { ator: "diretor-034", reason: "reescopo" }),
      (e) => e.code === "BLOQUEIO_AINDA_ABERTO",
    );
  } finally {
    process.chdir(cwdOriginal);
  }
});

// OP-564 (T-146): o degrau das bloqueadas serve primeiro a tarefa cuja causa ja caiu e diz
// qual e a oportunidade e o estado dela. Fixture no padrao de OP-418 (research/tarefas e
// research/oportunidades irmas numa raiz temporaria); `at` explicito nos bloqueios para que
// "parada ha mais tempo" seja medido por `atualizado_em` e nao por ordem de diretorio —
// T-569 e bloqueada ANTES de T-565 de proposito, com id que ordena DEPOIS.
async function bloquearParaTeste(root, id, ator, oportunidade, at) {
  await createTask(root, { id, title: `Bloqueada por ${oportunidade}`, role: "agente-cientifico", objective: "teste", instructions: "teste", morte: "falha se o degrau das bloqueadas ignorar o estado da OP" });
  await transitionTask(root, id, "contexto_pendente");
  await transitionTask(root, id, "montando_contexto", { ator });
  await transitionTask(root, id, "bloqueada", { ator, reason: "causa medida", oportunidade, at });
}
function escreverOportunidade(dir, id, estado) {
  fs.writeFileSync(path.join(dir, `${id}-causa.md`), `---\nid: ${id}\ntipo_documento: investigacao.oportunidade\nestado: ${estado}\n---\n`);
}

test("OP-564: o degrau das bloqueadas serve primeiro a tarefa cuja oportunidade ja fechou e nomeia a causa", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-5641", "aberta");
  escreverOportunidade(oportunidades, "OP-5642", "encerrada");
  escreverOportunidade(oportunidades, "OP-5643", "recusada");
  // A de OP aberta e a mais antiga de todas: hoje `bloqueadas[0]` a serviria para sempre.
  await bloquearParaTeste(root, "T-560", "montador-564a", "OP-5641", "2026-09-01T10:00:00.000Z");
  await bloquearParaTeste(root, "T-569", "montador-564z", "OP-5642", "2026-09-01T11:00:00.000Z");
  await bloquearParaTeste(root, "T-565", "montador-564y", "OP-5643", "2026-09-01T12:00:00.000Z");

  // (a) e (b) do criterio de morte: OP encerrada antes de OP aberta; id e estado na ordem.
  let r = await despertar({ root, ator: "diretor-564" });
  assert.equal(r.ordem.tarefa, "T-569", "a causa caida vem antes da aberta, mesmo sendo mais nova e com id posterior");
  assert.equal(r.ordem.papel, "diretor");
  assert.equal(r.ordem.estado_atual, "bloqueada");
  assert.equal(r.ordem.oportunidade, "OP-5642");
  assert.equal(r.ordem.estado_da_oportunidade, "encerrada");
  assert.equal(r.ordem.bloqueio_caiu, true);
  assert.match(r.ordem.porque, /OP-5642 esta encerrada/);
  assert.match(r.ordem.porque, /contexto_pendente/);
  assert.match(r.ordem.titulo, /T-569, bloqueada por OP-5642 ja encerrada/);

  // (e): quem produziu o bloqueio nao decide o proprio reescopo. Barrado em T-569, o ator
  // recebe a proxima do MESMO grupo (OP recusada tambem e causa caida), nao a de OP aberta.
  r = await despertar({ root, ator: "montador-564z" });
  assert.equal(r.ordem.tarefa, "T-565");
  assert.equal(r.ordem.estado_da_oportunidade, "recusada");
  assert.equal(r.ordem.bloqueio_caiu, true);
  assert.ok(r.recusadas.some((x) => x.id === "T-569" && /produziu o bloqueio vigente/.test(x.motivo)));

  // Dentro do grupo caido, a parada ha mais tempo primeiro: T-569 (11h) antes de T-565 (12h)
  // ja foi conferido acima; agora os dois caidos saem do grupo e sobra a de OP aberta, cujo
  // `porque` tem de dizer que sair exige --superar-bloqueio.
  await transitionTask(root, "T-569", "contexto_pendente", { ator: "diretor-564", reason: "OP-5642 encerrada: reaberta" });
  await transitionTask(root, "T-565", "cancelada", { ator: "diretor-564", reason: "OP-5643 recusada: decomposta" });
  // T-569 voltou a fila de montagem e seria servida antes do degrau das bloqueadas; tira-a do
  // caminho com o proprio ator de montagem para chegar ao degrau de novo.
  await transitionTask(root, "T-569", "montando_contexto", { ator: "montador-564z2" });
  await transitionTask(root, "T-569", "bloqueada", { ator: "montador-564z2", reason: "de novo", oportunidade: "OP-5641", at: "2026-09-01T13:00:00.000Z" });
  r = await despertar({ root, ator: "diretor-564" });
  assert.equal(r.ordem.tarefa, "T-560", "entre duas bloqueadas por OP aberta, a parada ha mais tempo vem primeiro");
  assert.equal(r.ordem.oportunidade, "OP-5641");
  assert.equal(r.ordem.estado_da_oportunidade, "aberta");
  assert.equal(r.ordem.bloqueio_caiu, false);
  assert.match(r.ordem.porque, /OP-5641 segue aberta/);
  assert.match(r.ordem.porque, /--superar-bloqueio true/);
  assert.match(r.ordem.titulo, /decompor ou reescopar T-560, bloqueada por OP-5641 \(aberta\)/);
});

test("OP-564: bloqueada por OP-378 continua fora do degrau, mesmo com a ordenacao nova", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  fs.writeFileSync(path.join(oportunidades, "OP-378-congelamento.md"), "---\nid: OP-378\ntipo_documento: investigacao.oportunidade\nestado: aberta\n---\n");
  await bloquearParaTeste(root, "T-378", "montador-378", "OP-378", "2026-09-01T10:00:00.000Z");
  // (c): a exclusao existente sobrevive. Depois deste degrau `selecionar` segue para degraus
  // que leem labs e oportunidades a partir da raiz; o que eles devolvem numa raiz vazia nao e
  // objeto deste teste — so importa que T-378 nao seja a ordem e fique nomeada em recusadas.
  const r = await despertar({ root, ator: "diretor-378" });
  assert.notEqual(r.ordem?.tarefa, "T-378");
  assert.ok(r.recusadas.some((x) => x.id === "T-378" && /congelada por OP-378/.test(x.motivo)));
});

test("Z-035: bloqueio so 'caiu' quando NENHUMA causa anterior segue aberta, e a ordem nomeia a que ainda barra", async (t) => {
  // Caso F de RC-T-146: a ultima OP fechou, mas uma anterior (superada, nao resolvida) segue
  // aberta. Antes do conserto a ordem dizia bloqueio_caiu: true e mandava reabrir, e
  // transitionTask recusava com BLOQUEIO_AINDA_ABERTO — a ordem prometia o que o portao nega.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9001", "aberta");
  escreverOportunidade(oportunidades, "OP-9002", "encerrada");
  escreverOportunidade(oportunidades, "OP-9003", "aberta");
  await bloquearParaTeste(root, "T-951", "montador-f1", "OP-9001", "2026-09-01T10:00:00.000Z");
  await transitionTask(root, "T-951", "contexto_pendente", { ator: "diretor-f", reason: "superada de proposito", superarBloqueio: "OP-9001" });
  await transitionTask(root, "T-951", "montando_contexto", { ator: "montador-f1b" });
  await transitionTask(root, "T-951", "bloqueada", { ator: "montador-f1b", reason: "segunda causa", oportunidade: "OP-9002", at: "2026-09-01T12:00:00.000Z" });
  await bloquearParaTeste(root, "T-952", "montador-f2", "OP-9003", "2026-09-01T08:00:00.000Z");

  // T-951 NAO e causa caida: OP-9001 segue aberta. Entao os dois ficam no mesmo grupo e a
  // parada ha mais tempo (T-952, 08h) vem primeiro.
  let r = await despertar({ root, ator: "diretor-f" });
  assert.equal(r.ordem.tarefa, "T-952", "com causa anterior aberta, T-951 nao pula a fila como se tivesse caido");
  assert.equal(r.ordem.bloqueio_caiu, false);

  // Servida a T-951 (o ator de T-952 e barrado nela), a ordem diz a verdade: a ultima OP
  // fechou, mas OP-9001 ainda barra, e sair exige --superar-bloqueio.
  r = await despertar({ root, ator: "montador-f2" });
  assert.equal(r.ordem.tarefa, "T-951");
  assert.equal(r.ordem.oportunidade, "OP-9002");
  assert.equal(r.ordem.estado_da_oportunidade, "encerrada");
  assert.equal(r.ordem.bloqueio_caiu, false, "a ultima OP fechou, mas o bloqueio nao caiu enquanto OP-9001 segue aberta");
  assert.deepEqual(r.ordem.causas_anteriores_abertas, ["OP-9001"]);
  assert.match(r.ordem.porque, /OP-9002 esta encerrada/);
  assert.match(r.ordem.porque, /OP-9001/);
  assert.match(r.ordem.porque, /--superar-bloqueio/);
  assert.doesNotMatch(r.ordem.porque, /o bloqueio caiu/);
  assert.match(r.ordem.titulo, /OP-9001 ainda aberta/);
  // E o portao confirma o que a ordem agora diz.
  await assert.rejects(transitionTask(root, "T-951", "contexto_pendente", { ator: "diretor-f", reason: "tentando reabrir" }), (e) => e.code === "BLOQUEIO_AINDA_ABERTO");
});

test("Z-036: causa anterior 'aceita' tambem impede o 'caiu', e a ordem diz que o portao nao barra mas o obstaculo continua", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9101", "aceita");
  escreverOportunidade(oportunidades, "OP-9102", "encerrada");
  escreverOportunidade(oportunidades, "OP-9103", "aberta");
  // OP-9101 esta 'aceita': o portao nao barra a saida, entao a tarefa sai e volta a ser
  // bloqueada por OP-9102, que depois fecha. A causa anterior continua sem tarefa concluida.
  await bloquearParaTeste(root, "T-961", "montador-g1", "OP-9101", "2026-09-01T10:00:00.000Z");
  await transitionTask(root, "T-961", "contexto_pendente", { ator: "diretor-g", reason: "reaberta com OP-9101 aceita" });
  await transitionTask(root, "T-961", "montando_contexto", { ator: "montador-g1b" });
  await transitionTask(root, "T-961", "bloqueada", { ator: "montador-g1b", reason: "segunda causa", oportunidade: "OP-9102", at: "2026-09-01T12:00:00.000Z" });
  await bloquearParaTeste(root, "T-962", "montador-g2", "OP-9103", "2026-09-01T08:00:00.000Z");

  let r = await despertar({ root, ator: "diretor-g" });
  assert.equal(r.ordem.tarefa, "T-962", "T-961 nao e causa caida enquanto OP-9101 segue aceita");
  r = await despertar({ root, ator: "montador-g2" });
  assert.equal(r.ordem.tarefa, "T-961");
  assert.equal(r.ordem.bloqueio_caiu, false);
  assert.deepEqual(r.ordem.causas_anteriores_abertas, []);
  assert.deepEqual(r.ordem.causas_anteriores_vivas, [{ id: "OP-9101", estado: "aceita" }]);
  assert.match(r.ordem.porque, /OP-9102 esta encerrada/);
  assert.match(r.ordem.porque, /OP-9101 \(aceita\)/);
  assert.match(r.ordem.porque, /nao barra/);
  assert.doesNotMatch(r.ordem.porque, /o bloqueio caiu/);
  assert.match(r.ordem.titulo, /OP-9101 ainda aceita/);
});

test("Z-041: parecer bloqueante aberto e a segunda parede, e tira a tarefa da faixa barata", async (t) => {
  // Medido na fila real em 2026-09-01: das 6 bloqueadas com a OP ja encerrada, 5 tinham parecer
  // 'bloqueante' ainda 'aberta' (T-100, T-126, T-128, T-135, T-138). Nelas o ato que falta e de
  // um revisor-critico fechar o parecer, nao de um diretor reabrir — e a faixa 7 diria
  // "reabrir custa uma transicao", que e o defeito de Z-035 outra vez.
  const montar = async (comMontagem) => {
    const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
    const oportunidades = path.join(raiz, "research", "oportunidades");
    const revisoes = path.join(raiz, "research", "revisoes");
    fs.mkdirSync(oportunidades, { recursive: true });
    fs.mkdirSync(revisoes, { recursive: true });
    escreverOportunidade(oportunidades, "OP-9301", "encerrada");
    fs.writeFileSync(path.join(revisoes, "RC-T-981-achado.md"),
      "---\nid: RC-T-981\ntipo_documento: avaliacao.revisao_critica\nalvo_entidade: T-981\nseveridade: bloqueante\nestado: aberta\n---\n\n# RC-T-981\n");
    if (comMontagem) {
      await createTask(root, { id: "T-980", title: "Montagem esperando", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m" });
      await transitionTask(root, "T-980", "contexto_pendente");
    }
    await bloquearParaTeste(root, "T-981", "montador-i1", "OP-9301", "2026-09-01T10:00:00.000Z");
    return root;
  };

  // Com estoque de montagem ao lado: a OP caiu, mas o parecer segura, e a bloqueada NAO ganha a
  // faixa de bloqueio caido.
  //
  // Z-045 mudou o que vem no lugar, e o teste acompanha: antes a rodada caia para a montagem e a
  // bloqueada ficava esperando ninguem; agora o degrau do parecer serve o proprio parecer ao
  // critico, ANTES do estoque de montagem. O ponto deste teste continua sendo o outro: a tarefa
  // nao e servida como "reabra", porque `bloqueio_caiu` e falso enquanto o parecer estiver aberto.
  const comParecer = await montar(true);
  let r = await despertar({ root: comParecer, ator: "critico-i" });
  assert.equal(r.ordem.tarefa, "T-981");
  assert.equal(r.ordem.papel, "revisor-critico", "o ato que falta e fechar o parecer, e ele tem dono desde Z-045");
  assert.equal(r.ordem.parecer_id, "RC-T-981");
  assert.notEqual(r.ordem.papel, "diretor", "nao e ordem de reabrir: reabrir vem depois, quando a causa cair");

  // CONTROLE — sem ele a asercao acima passaria tambem contra um despertar SEM faixa 7 nenhuma,
  // por vacuidade. Fechado o parecer na MESMA fixture, a bloqueada passa a ganhar a faixa.
  const parecer = path.join(comParecer, "..", "revisoes", "RC-T-981-achado.md");
  fs.writeFileSync(parecer, fs.readFileSync(parecer, "utf8").replace("estado: aberta", "estado: resolvida"));
  r = await despertar({ root: comParecer, ator: "diretor-i" });
  assert.equal(r.ordem.tarefa, "T-981", "fechado o parecer, a mesma fixture serve a bloqueada");
  assert.equal(r.ordem.bloqueio_caiu, true);

  // O degrau do bloqueio (13) so e alcancado depois que o degrau do parecer (7) cede — e ele cede
  // pelo freio de Z-042, apos ATORES_ANTES_DE_ESCALAR atores receberem sem que o parecer feche.
  // Isto exercita a composicao dos dois degraus, que e o desenho de Z-045: primeiro o critico e
  // chamado; so quando ele nao aparece a tarefa volta a ser problema do diretor.
  const soBloqueada = await montar(false);
  for (const ator of ["critico-x1", "critico-x2"]) {
    const passo = await despertar({ root: soBloqueada, ator, reservar: true });
    assert.equal(passo.ordem.papel, "revisor-critico", `${ator} devia receber o parecer`);
  }
  r = await despertar({ root: soBloqueada, ator: "diretor-i" });
  assert.equal(r.ordem.tarefa, "T-981");
  assert.equal(r.ordem.papel, "diretor", "cedido o degrau do parecer, a tarefa volta ao diretor");
  assert.equal(r.ordem.estado_atual, "bloqueada");
  assert.equal(r.ordem.bloqueio_caiu, false, "a OP caiu, mas o parecer nao");
  assert.equal(r.ordem.oportunidade, "OP-9301");
  assert.match(r.ordem.porque, /RC-T-981/);
  assert.match(r.ordem.porque, /revisao-critica\.js resolver/);
  assert.match(r.ordem.porque, /muro que sobra e de MERITO/);
  assert.deepEqual(r.ordem.pareceres_bloqueantes, ["research/revisoes/RC-T-981-achado.md"], "a ordem publica o parecer que segura, como DESPERTAR.md secao 4 promete");
  assert.doesNotMatch(r.ordem.porque, /o bloqueio caiu/);
});

test("Z-041: bloqueada com causa caida vence o estoque de montagem, e a de causa viva nao", async (t) => {
  // O degrau das bloqueadas era o 12: com qualquer tarefa em criada/contexto_pendente/
  // contexto_pronto ele nao era alcancado, e a fila real ficou 21 tarefas paradas com mediana
  // de 141h. A faixa nova entra na posicao 7, antes do estoque de montagem.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9201", "encerrada");
  escreverOportunidade(oportunidades, "OP-9202", "aberta");

  // Estoque de montagem: e ele que escondia o degrau das bloqueadas.
  await createTask(root, { id: "T-971", title: "Montagem esperando", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m" });
  await transitionTask(root, "T-971", "contexto_pendente");
  await bloquearParaTeste(root, "T-972", "montador-h1", "OP-9201", "2026-09-01T10:00:00.000Z");

  // Com a causa caida, a bloqueada passa na frente da montagem.
  let r = await despertar({ root, ator: "diretor-h" });
  assert.equal(r.ordem.tarefa, "T-972", "faixa 7: reabrir custa uma transicao e vem antes de montar");
  assert.equal(r.ordem.papel, "diretor");
  assert.equal(r.ordem.estado_atual, "bloqueada");
  assert.equal(r.ordem.bloqueio_caiu, true);
  assert.equal(r.ordem.oportunidade, "OP-9201");

  // O filtro de ator vale na faixa nova: quem bloqueou nao reabre, e a fila segue para a
  // montagem em vez de servir a mesma pasta.
  r = await despertar({ root, ator: "montador-h1" });
  assert.equal(r.ordem.tarefa, "T-971", "barrado na faixa 7, o ator recebe o estoque de montagem");
  assert.ok(r.recusadas.some((x) => x.id === "T-972" && /produziu o bloqueio vigente/.test(x.motivo)));

  // Reaberta a caida, a de causa VIVA nao sobe: continua abaixo do estoque de montagem, no
  // degrau 13, porque la o ato e decidir e nao ha decisao barata a tomar.
  await transitionTask(root, "T-972", "contexto_pendente", { ator: "diretor-h", reason: "OP-9201 encerrada: reaberta" });
  await bloquearParaTeste(root, "T-973", "montador-h2", "OP-9202", "2026-09-01T09:00:00.000Z");
  r = await despertar({ root, ator: "diretor-h" });
  assert.notEqual(r.ordem.tarefa, "T-973", "causa viva nao ganha a faixa nova");
  assert.equal(r.ordem.estado_atual, "contexto_pendente");
});

test("Z-045: parecer que trava tarefa bloqueada e servido ao critico, com o comando que a ferramenta aceita", async (t) => {
  // OP-566: 14 das 18 bloqueadas estavam presas por parecer, e NENHUM degrau da escada servia um
  // parecer aberto. O ato existia em revisao-critica.js e nao existia para quem o executaria.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  const revisoes = path.join(raiz, "research", "revisoes");
  fs.mkdirSync(oportunidades, { recursive: true });
  fs.mkdirSync(revisoes, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9601", "encerrada");
  const parecer = (id, alvo, estado) => fs.writeFileSync(path.join(revisoes, `RC-${alvo}-${id}.md`),
    `---\nid: RC-${alvo}\ntipo_documento: avaliacao.revisao_critica\nalvo_entidade: ${alvo}\nseveridade: bloqueante\nestado: ${estado}\nator: critico-autor\n---\n\n# RC-${alvo}\n`);

  parecer("a", "T-961", "aberta");
  await createTask(root, { id: "T-960", title: "Montagem ao lado", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m" });
  await transitionTask(root, "T-960", "contexto_pendente");
  await bloquearParaTeste(root, "T-961", "montador-m", "OP-9601", "2026-09-02T10:00:00.000Z");

  // O degrau serve o PARECER, ao critico, antes do estoque de montagem.
  const r = await despertar({ root, ator: "critico-livre" });
  assert.equal(r.ordem.tarefa, "T-961");
  assert.equal(r.ordem.papel, "revisor-critico", "fechar parecer e ato de critico, nao de diretor");
  assert.equal(r.ordem.parecer_id, "RC-T-961");
  assert.match(r.ordem.parecer, /RC-T-961/);
  assert.equal(r.ordem.parecer_autor, "critico-autor", "a ordem diz quem escreveu o parecer");
  assert.doesNotMatch(r.ordem.porque, /AUTOR DESCONHECIDO/);
  const arquivo586 = path.join(revisoes, "RC-T-961-a.md");
  fs.writeFileSync(arquivo586, fs.readFileSync(arquivo586, "utf8").replace("ator: critico-autor\n", ""));
  const semAutor586 = await despertar({ root, ator: "critico-outro" });
  assert.equal(semAutor586.ordem.parecer_autor, null);
  assert.match(semAutor586.ordem.porque, /AUTOR DESCONHECIDO/);
  assert.match(semAutor586.ordem.porque, /§13 nao pode ser conferida/);
  // Criterio (c) de OP-566: o comando servido tem de ser o que a ferramenta aceita.
  assert.match(r.ordem.porque, /revisao-critica\.js resolver --arquivo .* --ator critico-livre --motivo/);
  assert.match(r.ordem.porque, /retirar --arquivo .* --motivo/);
  assert.match(r.ordem.porque, /o que mudou no mundo/);
  assert.match(r.ordem.porque, /por que o achado nao procede/);
  assert.match(r.ordem.porque, /Nao reabra a tarefa/, "reabrir e da faixa seguinte, e a ordem diz isso");
});

test("Z-045: o degrau nao serve parecer de tarefa terminal, e nao passa a frente de entrega esperando parecer", async (t) => {
  // O recorte: 58 dos 103 pareceres abertos apontam para tarefa ja terminal e nao travam nada.
  // Servi-los faria do degrau um mutirao que come a escada.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const revisoes = path.join(raiz, "research", "revisoes");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(revisoes, { recursive: true });
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9701", "encerrada");
  const parecer = (alvo) => fs.writeFileSync(path.join(revisoes, `RC-${alvo}-x.md`),
    `---\nid: RC-${alvo}\ntipo_documento: avaliacao.revisao_critica\nalvo_entidade: ${alvo}\nseveridade: bloqueante\nestado: aberta\nator: critico-autor\n---\n\n# RC-${alvo}\n`);

  // (i) parecer contra tarefa TERMINAL nao entra no degrau.
  await createTask(root, { id: "T-970", title: "Terminal", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m" });
  await transitionTask(root, "T-970", "cancelada", { ator: "d", reason: "fora do escopo" });
  parecer("T-970");
  let r = await despertar({ root, ator: "critico-livre" });
  assert.notEqual(r.ordem?.papel, "revisor-critico", `parecer de tarefa terminal nao trava nada: ${JSON.stringify(r.ordem)}`);

  // (ii) criterio (b) de OP-566: entrega esperando parecer vem PRIMEIRO.
  await bloquearParaTeste(root, "T-971", "montador-n", "OP-9701", "2026-09-02T10:00:00.000Z");
  parecer("T-971");
  await createTask(root, { id: "T-972", title: "Entrega nova", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m" });
  for (const [estado, ator] of [["contexto_pendente", "exec-o"], ["montando_contexto", "exec-o"]]) await transitionTask(root, "T-972", estado, { ator });
  // A entrega nova esta em montando_contexto (faixa 10) — abaixo do degrau do parecer (7), entao
  // aqui o parecer vence, como desenhado. O que o criterio (b) proibe e passar a frente de
  // resultado_entregue (faixa 2), e essa faixa esta no array ANTES do ponto onde o degrau roda.
  const { PRIORIDADE } = require("../ferramentas/despertar.js");
  const iParecer = PRIORIDADE.findIndex((x) => x.estado === "contexto_pronto");
  const iEntrega = PRIORIDADE.findIndex((x) => x.estado === "resultado_entregue");
  assert(iEntrega < iParecer, "o degrau do parecer roda depois de 'resultado_entregue' no array de faixas");

  r = await despertar({ root, ator: "critico-livre" });
  assert.equal(r.ordem.parecer_id, "RC-T-971", "com a bloqueada travada por parecer, o degrau serve o parecer");
});

test("Z-042: a faixa 7 cede depois de dois atores sem transicao, em vez de esfomear a fila", async (t) => {
  // A ordem de bloqueio nao muda estado nem toma lease, entao nada nela expira. Medido em 8
  // rodadas com 8 atores distintos: todas receberam a MESMA pasta, com o estoque de montagem
  // inteiro atras. O freio reusa a telemetria que registrarTentativa ja grava.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9401", "encerrada");
  await createTask(root, { id: "T-940", title: "Montagem faminta", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m" });
  await transitionTask(root, "T-940", "contexto_pendente");
  await bloquearParaTeste(root, "T-941", "montador-j", "OP-9401", "2026-09-01T10:00:00.000Z");

  // Duas rodadas COM --reservar, para que a tentativa seja gravada como o fluxo real grava.
  for (const ator of ["diretor-j1", "diretor-j2"]) {
    const r = await despertar({ root, ator, reservar: true });
    assert.equal(r.ordem.tarefa, "T-941", `${ator} recebe a bloqueada enquanto o freio nao armou`);
  }

  // Terceiro ator: a pasta nao andou, entao ela sai da faixa e a montagem e servida.
  const r = await despertar({ root, ator: "diretor-j3" });
  assert.equal(r.ordem.tarefa, "T-940", "armado o freio, a rodada segue para a montagem");
  assert.ok(r.recusadas.some((x) => x.id === "T-941" && /nao andou/.test(x.motivo)),
    `a recusa nomeia a pasta e o motivo: ${JSON.stringify(r.recusadas)}`);
});

test("Z-056: armado o freio da faixa 7, a ordem do diretor nomeia o parecer e o caminho de volta", async (t) => {
  // Medido em `RC-T-159`, em producao, 2026-09-06: dois atores na visita corrente de `bloqueada`,
  // `atoresQueBateram` = ATORES_ANTES_DE_ESCALAR, e a faixa 7 — a UNICA que serve parecer
  // bloqueante ao `revisor-critico` — para de servir o parecer. A tarefa nao fica orfa (a faixa 13
  // a serve ao diretor), mas o menu do diretor nao contem fechar parecer: sem este aviso, o unico
  // papel que pode fechar deixa de ser servido e o que e servido foi mandado nao fechar.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  const revisoes = path.join(raiz, "research", "revisoes");
  fs.mkdirSync(oportunidades, { recursive: true });
  fs.mkdirSync(revisoes, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9701", "encerrada");
  fs.writeFileSync(path.join(revisoes, "RC-T-991-achado.md"),
    "---\nid: RC-T-991\ntipo_documento: avaliacao.revisao_critica\nalvo_entidade: T-991\nseveridade: bloqueante\nestado: aberta\nator: critico-autor\n---\n\n# RC-T-991\n");
  await bloquearParaTeste(root, "T-991", "montador-z", "OP-9701", "2026-09-02T10:00:00.000Z");

  // ANTES do freio: a faixa 7 serve o parecer ao critico, e a ordem NAO carrega o aviso — ordem
  // que avisa sempre nao avisa nada.
  const primeira = await despertar({ root, ator: "critico-z1", reservar: true });
  assert.equal(primeira.ordem.papel, "revisor-critico");
  assert.equal(primeira.ordem.pareceres_sem_critico_elegivel, undefined, "ordem de parecer nao tem o campo do freio");

  const segunda = await despertar({ root, ator: "critico-z2", reservar: true });
  assert.equal(segunda.ordem.papel, "revisor-critico", "o segundo ator ainda alcanca o parecer");

  // DEPOIS do freio: a faixa 7 cede, e a faixa 13 tem de carregar o achado para o diretor.
  const r = await despertar({ root, ator: "diretor-z" });
  assert.equal(r.ordem.tarefa, "T-991");
  assert.equal(r.ordem.papel, "diretor", "cedida a faixa 7, a tarefa volta ao diretor");
  assert.deepEqual(r.ordem.pareceres_sem_critico_elegivel, ["research/revisoes/RC-T-991-achado.md"],
    `a ordem nomeia o parecer que ficou sem critico: ${JSON.stringify(r.ordem.pareceres_sem_critico_elegivel)}`);
  assert.deepEqual(r.ordem.atores_que_esgotaram_a_faixa_do_parecer.sort(), ["critico-z1", "critico-z2"],
    "a ordem nomeia quem bateu sem fechar");
  assert.match(r.ordem.porque, /RC-T-991/, "o porque nomeia o parecer");
  assert.match(r.ordem.porque, /critico-z1/, "o porque nomeia os atores que bateram");
  assert.match(r.ordem.porque, /fora de 'bloqueada'/, "o porque diz o caminho de volta");
  assert.match(r.ordem.porque, /nenhum critico volta a receber o parecer/,
    "o porque diz POR QUE mover a tarefa importa, e nao so que ela pode ser movida");

  // CONTROLE: a frase tem de vir do PARECER, nao da contagem do freio. Mesma contagem (dois
  // atores na visita corrente), causa ainda viva e nenhum parecer aberto: a ordem do diretor sai
  // limpa. Sem isto a asercao acima passaria contra um codigo que colasse a frase em toda ordem
  // de bloqueio que atingisse o limiar.
  const semParecer = temporaryRoot(t), rootSP = path.join(semParecer, "research", "tarefas");
  const opsSP = path.join(semParecer, "research", "oportunidades");
  fs.mkdirSync(opsSP, { recursive: true });
  escreverOportunidade(opsSP, "OP-9702", "aberta");
  await bloquearParaTeste(rootSP, "T-992", "montador-z2", "OP-9702", "2026-09-02T10:00:00.000Z");
  for (const a of ["diretor-w1", "diretor-w2"]) {
    const passo = await despertar({ root: rootSP, ator: a, reservar: true });
    assert.equal(passo.ordem.tarefa, "T-992", `${a} recebe a bloqueada de causa viva`);
  }
  const limpa = await despertar({ root: rootSP, ator: "diretor-w3" });
  assert.equal(limpa.ordem.tarefa, "T-992", "a faixa 13 nao tem freio: a tarefa continua servida");
  assert.deepEqual(limpa.ordem.pareceres_sem_critico_elegivel, [], "sem parecer, nao ha freio a denunciar");
  assert.doesNotMatch(limpa.ordem.porque, /ATENCAO/, "e a frase nao aparece");
});

test("Z-042: modo vinculado nao recebe ordem de bloqueio pela faixa 7", async (t) => {
  // A guarda de OP-475 protege o rodape, e a faixa 7 mora DENTRO do laco, antes dela. Sem a
  // guarda propria, um subator cunhado para um degrau especifico recebia ordem de diretor.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9501", "encerrada");
  await bloquearParaTeste(root, "T-951", "montador-k", "OP-9501", "2026-09-01T10:00:00.000Z");

  const r = await despertar({ root, ator: "sub-agente-1-a", tarefa: "T-951" });
  assert.equal(r.ordem, null, "o modo vinculado nao procura bloqueio, nem na faixa nova");
  assert.ok(r.recusadas.some((x) => x.id === "T-951"), `a recusa explica: ${JSON.stringify(r.recusadas)}`);

  // E o mesmo despertar SEM vinculo continua servindo a faixa 7 normalmente.
  const livre = await despertar({ root, ator: "diretor-k" });
  assert.equal(livre.ordem.tarefa, "T-951");
  assert.equal(livre.ordem.papel, "diretor");
});

test("OP-378: congelamento barra proposta de pesquisa na admissao e preserva plataforma", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-propor-freeze-"));
  const root = path.join(raiz, "tarefas");
  const td = path.join(root, "T-502");
  const oportunidades = path.join(raiz, "oportunidades");
  fs.mkdirSync(path.join(td, "outbox"), { recursive: true });
  fs.mkdirSync(oportunidades, { recursive: true });
  const L = (a) => a.join(String.fromCharCode(10));
  try {
    fs.writeFileSync(path.join(oportunidades, "OP-378-congelamento.md"), L([
      "---", "id: OP-378", "tipo_documento: investigacao.oportunidade",
      "estado: aberta", "---", "",
    ]));
    iniciar(td);
    fs.appendFileSync(path.join(td, "outbox", "propostas.md"), L([
      "", "### tarefa: pesquisa sem classe", "- morte: nao deve entrar", "",
      "### tarefa: pesquisa explicita", "- classe: pesquisa", "- morte: nao deve entrar", "",
      "### tarefa: conserto operacional", "- classe: plataforma", "- papel: diretor", "- morte: deve entrar", "",
    ]));

    const r = await confirmar(td, { ator: "critico-b", executor: "agente-a", aceitar: "1,2,3", root });
    assert.deepEqual(r.criadas.map((x) => x.titulo), ["conserto operacional"]);
    assert.equal(r.recusadas.length, 2);
    assert.ok(r.recusadas.every((x) => /congelada por OP-378/.test(x.motivo)));
    assert.equal(readTask(root, r.criadas[0].id).state.classe, "plataforma");
    assert.equal(readTask(root, r.criadas[0].id).state.papel, "diretor");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("tarefa criada por admissao invalida pode ser cancelada sem estados ficticios", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-cancel-created-"));
  try {
    await createTask(raiz, {
      id: "T-503", title: "admissao invalida", role: "agente-cientifico",
      objective: "nao executar", instructions: "cancelar na origem",
      classe: "pesquisa", morte: "nao se aplica: admissao invalida",
    });
    await transitionTask(raiz, "T-503", "cancelada", {
      ator: "diretor-a", reason: "criada durante congelamento; objeto continua na oportunidade de origem",
    });
    assert.equal(readTask(raiz, "T-503").state.status, "cancelada");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("proposta sem decisao barra a revisao, e falha sem rastro barra o encerramento", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-portas-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const L = (a) => a.join(String.fromCharCode(10));
  try {
    await entregar(root, "T-700", "Tarefa com proposta pendente", "agente-a");
    const td = path.join(root, "T-700");
    iniciar(td);
    fs.appendFileSync(path.join(td, "outbox", "propostas.md"),
      L(["", "### tarefa: proposta esquecida", "- morte: um criterio qualquer", ""]));

    // Sem isto, uma proposta esquecida na outbox some sem ninguem notar e o canal vaza.
    await assert.rejects(
      () => transitionTask(root, "T-700", "em_revisao", { reason: "r", ator: "critico-b" }),
      (e) => e.code === "PROPOSTAS_PENDENTES",
    );
    await confirmar(td, { ator: "critico-b", executor: "agente-a", aceitar: "nenhuma", root });
    await transitionTask(root, "T-700", "em_revisao", { reason: "r", ator: "critico-b" });

    // Falhar exige rastro: ou morreu pelo proprio criterio (resultado legitimo), ou achou
    // algo que volta para a fila. Falha muda sem nenhum dos dois some da memoria do sistema.
    await assert.rejects(
      () => transitionTask(root, "T-700", "falhou", { reason: "nao deu certo", ator: "critico-b" }),
      (e) => e.code === "FALHA_SEM_RASTRO",
    );
    await transitionTask(root, "T-700", "falhou", {
      reason: "o efeito nao passou do nulo na escala pedida", ator: "critico-b", porCriterioDeMorte: true,
    });
    assert.equal(readTask(root, "T-700").state.status, "falhou");
    // O rastro fica no evento, nao so no console.
    const ev = readTask(root, "T-700").events.at(-1);
    assert.equal(ev.payload.por_criterio_de_morte, "sim");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("historia e fato, NEXT e politica: mudar a maquina nao pode invalidar tarefa concluida", () => {
  // Ao introduzir `em_conformidade`, 8 tarefas ja concluidas ficaram ilegiveis: registravam
  // `em_revisao -> concluida`, valido quando aconteceu e ausente do NEXT depois. Nenhuma
  // delas mudou — a regua mudou. A integridade da historia e a cadeia de hash; NEXT governa
  // o que pode acontecer AGORA.
  const t = readTask("research/tarefas", "T-008");
  assert.equal(t.state.status, "concluida");
  assert.deepEqual(t.state.transicoesHistoricas, [{ seq: 9, de: "em_revisao", para: "concluida" }]);
});

test("retrospectiva: 'encerrados' lista o que caiu E nomeia o que subiu (Z-043)", (t) => {
  // A secao existe porque, sem ela, nenhuma medida da retrospectiva podia CAIR visivelmente:
  // todas as outras contam problema. Um loop de melhoria que nao consegue exibir melhoria
  // nao fecha nem quando funciona.
  const { medirEncerrados } = require("../ferramentas/retrospectiva.js");
  const dir = path.join(temporaryRoot(t), "research", "projecoes");
  fs.mkdirSync(dir, { recursive: true });

  const medidas = (n) => ({
    bloqueios: new Array(n.bloqueios).fill({}),
    tarefas: { porEstado: { bloqueada: n.bloqueadas } },
    oportunidades: { abertas: n.abertas, por_classe: [{ classe: "regressao", n: n.regressao }] },
    labs: { sem_objeto: 0 },
    nao_aplicado: { itens: [] },
  });

  // Sem retrospectiva anterior com marcador: declara ausencia de base em vez de inventar
  // uma comparacao contra zero, que faria toda medida "piorar" na primeira rodada.
  const semBase = medirEncerrados(medidas({ bloqueios: 9, bloqueadas: 5, abertas: 257, regressao: 5 }), "2026-08-25", dir);
  assert.equal(semBase.anterior, null);
  assert.deepEqual(semBase.melhoraram, []);
  assert.deepEqual(semBase.pioraram, []);
  assert.equal(semBase.contadores.bloqueios, 9, "grava os contadores mesmo sem base, senao a proxima rodada tambem fica sem");

  // Com marcador anterior: bloqueios e abertas caem, regressao sobe.
  fs.writeFileSync(path.join(dir, "retrospectiva-2026-08-24.md"),
    "# x\n\n<!-- medidas bloqueios=13 tarefas_bloqueadas=5 op_abertas=271 def_regressao=3 -->\n", "utf8");
  const r = medirEncerrados(medidas({ bloqueios: 9, bloqueadas: 5, abertas: 257, regressao: 5 }), "2026-08-25", dir);

  assert.equal(r.anterior, "2026-08-24");
  assert.deepEqual(r.melhoraram.map((x) => x.chave), ["op_abertas", "bloqueios"], "ordena pela maior queda");
  assert.equal(r.melhoraram[1].antes, 13);
  assert.equal(r.melhoraram[1].agora, 9);
  assert.equal(r.melhoraram[1].queda, 4);
  // Z-043: era `assert.equal(r.pioraram, 1)` — um contador. Contar sem nomear foi como
  // `bloqueios-abertos` passou de 3 a 37 em 23 retrospectivas sem nenhuma acusar o crescimento.
  assert.equal(r.pioraram.length, 1, "regressao subiu de 3 para 5");
  assert.deepEqual(r.pioraram[0], { chave: "def_regressao", rotulo: "defeitos vivos da classe \`regressao\`", antes: 3, agora: 5, alta: 2 },
    "o que subiu vem nomeado, com as duas pontas, na mesma forma de 'melhoraram'");
  assert(!r.melhoraram.some((x) => x.chave === "def_regressao"), "nao entra na lista de melhorias");
  assert(!r.melhoraram.some((x) => x.chave === "tarefas_bloqueadas"), "medida que nao mudou nao e melhoria");

  // Marcador de hoje nao serve de base para hoje: comparar consigo mesmo daria zero em tudo
  // e chamaria isso de estabilidade.
  fs.writeFileSync(path.join(dir, "retrospectiva-2026-08-25.md"),
    "# x\n\n<!-- medidas bloqueios=9 -->\n", "utf8");
  const r2 = medirEncerrados(medidas({ bloqueios: 9, bloqueadas: 5, abertas: 257, regressao: 5 }), "2026-08-25", dir);
  assert.equal(r2.anterior, "2026-08-24", "a base tem de continuar sendo a anterior, nao a de hoje");
});

// Forma REAL devolvida por `medir()`, conferida campo a campo em 2026-09-02. A fixture anterior
// inventava `pulso.regra_do_vazio` e `falhas.itens` (que `medir` nunca produz) e dava
// `hipoteses_testadas` como numero quando e Array — o que tornava as duas guardas de pulso falsas
// por acidente e o `doesNotThrow` vacuo.
function medidasBase(over = {}) {
  return {
    data: "2026-09-02",
    pulso: {
      periodo: { inicio: "2026-09-01", fim: "2026-09-02" },
      hipoteses_testadas: ["T-001"], contestadas: [], terminais_por_classe: [],
      movimentos_epistemologicos: 0, movimentos_sem_data: 0,
      labs_ativos: { n: 1, total: 1, ids: [], n_qualquer_classe: 1, ids_qualquer_classe: [] },
      oportunidades_pesquisa: { abertas: 3, aceitas: 1, idade_mediana_dias: 1 },
      hipoteses_pulso_anterior: 1,
    },
    tarefas: { total: 0, porEstado: {} },
    falhas: { total: 0, por_criterio: 0, ma_formulacao: 0, nao_absorvidas_pelo_lab: [] },
    vazao: { espera_por_estado: [], gargalo: null, paradas: [], parada_mais_antiga: null, anterior: null,
      terminais: { total: 0, por_desfecho: {}, mediana_horas: null, mediana_eventos: null, concluidas: { total: 0, mediana_horas: null }, por_classe: {} } },
    bloqueios: [], labs: { total: 1, abertos: 1, sem_objeto: 0 },
    oportunidades: { total: 0, abertas: 0, para_lab: 0, por_classe: [] },
    nao_aplicado: { total_marcadas: 0, itens: [] },
    encerrados: { anterior: null, contadores: {}, melhoraram: [], pioraram: [] },
    transicoes_historicas: [],
    ...over,
  };
}

test("Z-044: todo achado que a ferramenta EMITE declara papel_alvo que existe como papel", () => {
  // Z-043 tentou garantir isto com `matchAll` sobre o texto-fonte de retrospectiva.js. Era um
  // linter fragil vestido de teste: medido, 5 de 6 variacoes de achado SEM `papel_alvo` passavam
  // (campos em outra ordem, quebrados em duas linhas, chave com digito, dois espacos, aspas
  // simples), e um achado CORRETO com os campos fora da ordem canonica reprovava. Este exercita
  // comportamento: roda `achados()` e olha o objeto devolvido.
  const { achados: achadosRetro } = require("../ferramentas/retrospectiva.js");
  const papeis = path.join(PROJECT_ROOT, "research", "governanca", "papeis");
  const validos = new Set(fs.readdirSync(papeis).filter((n) => n.endsWith(".md") && !n.endsWith(".log.md")).map((n) => n.slice(0, -3)));

  // Varias medidas, cada uma desenhada para acender achados diferentes; a uniao cobre o que a
  // ferramenta consegue produzir sem um repositorio inteiro de fixture.
  const cenarios = [
    medidasBase(),
    medidasBase({ falhas: { total: 5, por_criterio: 0, ma_formulacao: 4, nao_absorvidas_pelo_lab: [{ id: "T-1", lab: "L" }] } }),
    medidasBase({ bloqueios: [{ alvo: "C-1" }, { alvo: "C-2" }, { alvo: "C-3" }, { alvo: "C-4" }], labs: { total: 20, abertos: 20, sem_objeto: 9 } }),
    medidasBase({ oportunidades: { total: 9, abertas: 9, para_lab: 4, por_classe: [] } }),
    medidasBase({ pulso: { ...medidasBase().pulso, hipoteses_testadas: [], hipoteses_pulso_anterior: 0, oportunidades_pesquisa: { abertas: 0, aceitas: 0, idade_mediana_dias: null } } }),
    medidasBase({ encerrados: { anterior: "2026-09-01", contadores: {}, melhoraram: [],
      pioraram: [{ chave: "bloqueios", rotulo: "pareceres bloqueantes abertos", antes: 30, agora: 37, alta: 7 },
                 { chave: "tarefas_bloqueadas", rotulo: "tarefas em bloqueada", antes: 14, agora: 16, alta: 2 }] } }),
    medidasBase({ vazao: { ...medidasBase().vazao,
      paradas: [{ id: "T-1", estado: "criada", horas: 200 }, { id: "T-2", estado: "criada", horas: 200 }, { id: "T-3", estado: "criada", horas: 200 }],
      parada_mais_antiga: { id: "T-1", estado: "criada", horas: 200 } } }),
  ];

  const vistos = new Map();
  for (const m of cenarios) for (const a of achadosRetro(m)) if (!vistos.has(a.chave)) vistos.set(a.chave, a);
  assert(vistos.size >= 7, `os cenarios acenderam so ${vistos.size} achados distintos: ${[...vistos.keys()].join(", ")}`);

  for (const [chave, a] of vistos) {
    assert(typeof a.papel_alvo === "string" && a.papel_alvo, `achado '${chave}' nao declara papel_alvo`);
    assert(validos.has(a.papel_alvo), `achado '${chave}' aponta para '${a.papel_alvo}', que nao e papel em research/governanca/papeis/`);
    assert(!a.papel_alvo.includes("/") && !a.papel_alvo.includes("\\\\"), `papel '${a.papel_alvo}' e caminho, e createOpportunity recusa`);
  }

  // LIMITE DECLARADO: achado que nenhum cenario acende nao e conferido aqui. O piso de 7 existe
  // para que o teste falhe se alguem quebrar a producao de achados, nao para provar cobertura
  // total — cobertura total exigiria fixture de repositorio inteiro.
});

test("Z-043: emitir passa papel_alvo e classe, os dois campos que createOpportunity exige", () => {
  // Este teste existe por um defeito de 20 dias: `createOpportunity` exige `classe` para tipo
  // 'defeito' desde 2026-08-13, `emitir` nunca passava o campo, e o laco nao tem try/catch —
  // entao o primeiro achado de defeito derrubava a emissao inteira. As duas unicas OPs nascidas
  // de retrospectiva sao de 2026-08-12, o dia anterior. Nada exercitava os argumentos.
  //
  // A injecao de dependencia e o que torna isto testavel: `createOpportunity` escreve na fila
  // REAL qualquer que seja a raiz, e um teste que a chamasse de verdade criaria oportunidade e
  // queimaria um ID.
  const { emitir, achados: achadosRetro } = require("../ferramentas/retrospectiva.js");
  const { CLASSES_DEFEITO } = require("../ferramentas/oportunidades.js");
  const chamadas = [];
  const deps = { criar: (arg) => { chamadas.push(arg); return { id: `OP-9${chamadas.length}0` }; }, listar: () => [] };

  const achado = { chave: "z043-fixture", tipo: "defeito", severidade: "alta", papel_alvo: "revisor-critico", dono: "quem fecha o parecer", texto: "Fixture de Z-043. Segunda frase." };
  const r = emitir([achado], "2026-09-02", deps);

  assert.equal(r.criadas.length, 1, `esperava uma criada: ${JSON.stringify(r)}`);
  assert.equal(chamadas.length, 1);
  assert.equal(chamadas[0].papelAlvo, "revisor-critico", "sem isto a oportunidade nasce sem rota e o despertar nao a serve a ninguem");
  assert.equal(chamadas[0].classe, "nao-classificada", "sem isto createOpportunity lanca e a emissao inteira morre");
  assert(CLASSES_DEFEITO.has(chamadas[0].classe), "a classe passada tem de existir no enum real de oportunidades.js");
  assert.match(chamadas[0].secoes.porque, /Roteada para `revisor-critico`/, "o corpo diz para quem foi, nao so o campo");

  // Tipo 'registro' nao exige classe, e nao deve receber uma inventada.
  chamadas.length = 0;
  emitir([{ ...achado, chave: "z043-registro", tipo: "registro", papel_alvo: "curador" }], "2026-09-02", deps);
  assert.equal(chamadas[0].classe, undefined, "registro nao tem classe_defeito");
  assert.equal(chamadas[0].papelAlvo, "curador");

  // E todo achado real da ferramenta atravessa esta porta: nenhum pode faltar papel_alvo.
  assert(achadosRetro.length >= 0);
});

test("Z-044: a oportunidade emitida sobrevive a triagem do planejador", () => {
  // O segundo muro. Z-043 consertou `classe` e a OP passou a NASCER; mas `emitir` nao passava
  // `secoes.morte`, e `planejar.triar` recusa oportunidade sem criterio de morte em TODO tipo.
  // Medido antes do conserto: as duas OPs emitidas nasciam e as duas eram recusadas na entrada.
  // A emissao criava documento e nao criava trabalho.
  const { emitir } = require("../ferramentas/retrospectiva.js");
  const { triar } = require("../ferramentas/planejar.js");
  const capturadas = [];
  const deps = { criar: (arg) => { capturadas.push(arg); return { id: `OP-9${capturadas.length}0` }; }, listar: () => [] };

  emitir([
    { chave: "z044-defeito", tipo: "defeito", severidade: "media", papel_alvo: "planejador", dono: "planejador", texto: "Tres frentes subiram. Segunda frase." },
    { chave: "z044-registro", tipo: "registro", severidade: "media", papel_alvo: "diretor", dono: "diretor", texto: "Nove labs sem objeto. Segunda frase." },
  ], "2026-09-02", deps);

  assert.equal(capturadas.length, 2);
  for (const c of capturadas) {
    assert(c.secoes.morte && c.secoes.morte.length > 30, `emitir tem de passar criterio de morte: ${JSON.stringify(c.secoes.morte)}`);
    const op = { id: "OP-900", tipo: c.tipo, estado: "aberta", titulo: c.titulo, oportunidade: c.secoes.oportunidade, morte: c.secoes.morte };
    assert.deepEqual(triar(op, []), [], `a OP emitida (${c.tipo}) foi recusada na triagem`);
  }
});

test("Z-044: 'passivo-crescendo' conta FRENTES, e ruido colinear nao dispara", () => {
  // `op_abertas` e a soma que ja inclui as classes de defeito: criar UMA oportunidade de defeito
  // sobe as duas. Contando medidas, os tres pares reais de projecao disparariam; contando
  // frentes, so o unico em que o passivo cresceu de verdade.
  const { achados: achadosRetro, LIMIARES } = require("../ferramentas/retrospectiva.js");
  const com = (pioraram) => achadosRetro(medidasBase({ encerrados: { anterior: "2026-09-01", contadores: {}, melhoraram: [], pioraram } }))
    .find((a) => a.chave === "passivo-crescendo");

  assert.equal(LIMIARES.frentesQuePioraram, 2);
  assert.equal(com([]), undefined, "sem medida subindo, nao ha achado");

  // Par real 08-31 -> 08-31-2: duas medidas, uma frente. E o menor evento possivel do sistema.
  assert.equal(com([
    { chave: "op_abertas", rotulo: "oportunidades abertas", antes: 213, agora: 214, alta: 1 },
    { chave: "def_nao-classificada", rotulo: "defeitos vivos da classe nao-classificada", antes: 10, agora: 11, alta: 1 },
  ]), undefined, "uma OP de defeito criada sobe as duas medidas e nao e passivo em duas frentes");

  // Par real 08-31-2 -> 08-31-3: tres medidas, ainda uma frente (duas classes de defeito).
  assert.equal(com([
    { chave: "op_abertas", rotulo: "oportunidades abertas", antes: 214, agora: 217, alta: 3 },
    { chave: "def_divergencia-nao-comparada", rotulo: "classe a", antes: 81, agora: 82, alta: 1 },
    { chave: "def_residuo-de-conserto", rotulo: "classe b", antes: 14, agora: 15, alta: 1 },
  ]), undefined, "classes de defeito contam como uma frente so");

  // Par real 08-31-3 -> 09-01: tres frentes distintas. Este e o passivo crescendo.
  const achado = com([
    { chave: "bloqueios", rotulo: "pareceres bloqueantes abertos", antes: 29, agora: 37, alta: 8 },
    { chave: "tarefas_bloqueadas", rotulo: "tarefas em bloqueada", antes: 13, agora: 15, alta: 2 },
    { chave: "labs_sem_objeto", rotulo: "labs sem objeto declarado", antes: 0, agora: 2, alta: 2 },
  ]);
  assert(achado, "tres frentes distintas e passivo, nao azar");
  assert.equal(achado.papel_alvo, "planejador");
  assert.match(achado.texto, /3 frente\(s\)/);
  assert.match(achado.texto, /pareceres bloqueantes abertos 29->37/);

  // A guarda: sem 'encerrados' os outros achados continuam funcionando — agora com a forma REAL,
  // que e o que faltava para esta asercao valer alguma coisa.
  const semEncerrados = medidasBase();
  delete semEncerrados.encerrados;
  assert.doesNotThrow(() => achadosRetro(semEncerrados));
});

test("retrospectiva: 'nao aplicado' acha achado antigo cuja tarefa ja morreu", (t) => {
  // A secao existe porque `melhoria-continua.md` §4 a exige e a ferramenta nao a escrevia —
  // e ela e justamente a que o protocolo chama de "o sintoma mais grave: o loop de melhoria
  // nao fecha". O caso que importa nao e "oportunidade aberta": e oportunidade `em_tarefa`
  // cuja tarefa JA e terminal. Ali ninguem e dono, nada esta parado por falta de vaga, e
  // nenhuma outra medicao do repositorio aponta para isso.
  const { medirNaoAplicado } = require("../ferramentas/retrospectiva.js");
  const root = temporaryRoot(t);
  const criar = (id, corpo) => {
    fs.mkdirSync(path.join(root, id), { recursive: true });
    fs.writeFileSync(path.join(root, id, "tarefa.md"), corpo, "utf8");
  };
  criar("T-100", "# T-100\n\nOportunidade de origem: OP-001.\n");
  criar("T-200", "# T-200\n\nOportunidade de origem: OP-002.\n");
  const tarefas = [{ id: "T-100", status: "falhou" }, { id: "T-200", status: "executando" }];
  const agora = Date.parse("2026-08-25T00:00:00Z");
  const ops = [
    { id: "OP-001", estado: "em_tarefa", origem: "retrospectiva:bloqueios-abertos (2026-08-12)" },
    { id: "OP-002", estado: "em_tarefa", origem: "retrospectiva:labs-sem-objeto (2026-08-20)" },
    { id: "OP-003", estado: "aberta", origem: "retrospectiva:fila-parada (2026-08-24)" },
    { id: "OP-004", estado: "encerrada", origem: "retrospectiva:ja-resolvida (2026-08-12)" },
    { id: "OP-005", estado: "aberta", origem: "T-034 proposta do executor" },
  ];

  const r = medirNaoAplicado(ops, root, tarefas, agora);

  assert.equal(r.total_marcadas, 4, "conta as 4 com marca de retrospectiva, e nao a do executor");
  assert.deepEqual(r.itens.map((i) => i.id), ["OP-001", "OP-002", "OP-003"], "encerrada sai; ordem e da mais velha para a mais nova");
  assert.equal(r.itens[0].idade_dias, 13);
  assert.equal(r.itens[0].chave, "bloqueios-abertos", "a chave vem da marca, nao do titulo");
  assert.match(r.itens[0].situacao, /T-100 ja e `falhou`/, "tarefa terminal com oportunidade aberta e o caso pior e tem de aparecer nomeado");
  assert.match(r.itens[1].situacao, /T-200 viva/, "tarefa viva nao e o mesmo defeito e nao pode ser reportada como tal");
  assert.match(r.itens[2].situacao, /triagem/, "aberta sem tarefa espera o planejador");

  // Nada marcado parado devolve lista vazia — e quem renderiza tem de dizer que isso NAO e
  // atestado de que tudo foi aplicado, so de que nada MARCADO ficou.
  const limpo = medirNaoAplicado([ops[3], ops[4]], root, tarefas, agora);
  assert.deepEqual(limpo.itens, []);
  assert.equal(limpo.total_marcadas, 1);
});

test("retrospectiva separa morte pelo criterio de ma formulacao", () => {
  // A distincao que o resto da arquitetura tornou registravel: morrer pelo proprio criterio
  // e RESULTADO; nao chegar a testar e defeito de quem formulou.
  const semCriterio = achadosRetro({
    falhas: { total: 4, por_criterio: 0, ma_formulacao: 4, nao_absorvidas_pelo_lab: [] },
    bloqueios: [], labs: { total: 1, sem_objeto: 0 }, oportunidades: { para_lab: 0 },
  });
  assert(semCriterio.some((x) => /criterio de morte esta decorativo/.test(x.texto)));
  assert(semCriterio.some((x) => /defeito de formulacao/.test(x.texto)));

  // Falhas todas pelo criterio: nenhum achado. Rota que nao existia nao e defeito de ninguem.
  const saudavel = achadosRetro({
    falhas: { total: 4, por_criterio: 4, ma_formulacao: 0, nao_absorvidas_pelo_lab: [] },
    bloqueios: [], labs: { total: 1, sem_objeto: 0 }, oportunidades: { para_lab: 0 },
  });
  assert.deepEqual(saudavel, []);
});

test("pulso: a regra do vazio exige dois zeros MEDIDOS, e funil seco e achado proprio", () => {
  // Zero nao-medido nao e zero: pulso anterior sem marca (null) nao arma a regra, senao a
  // primeira rodada apos criar o protocolo ja inverteria a fila sem dois zeros reais.
  const base = {
    falhas: { total: 0, por_criterio: 0, ma_formulacao: 0, nao_absorvidas_pelo_lab: [] },
    bloqueios: [], labs: { total: 1, sem_objeto: 0 }, oportunidades: { para_lab: 0 },
  };
  const pulso = (prev, abertas) => ({
    periodo: { inicio: "2026-08-14", fim: "2026-08-15" },
    hipoteses_testadas: [], contestadas: [], terminais_por_classe: [],
    movimentos_epistemologicos: 0, movimentos_sem_data: 0,
    labs_ativos: { n: 0, total: 1, ids: [] },
    oportunidades_pesquisa: { abertas, aceitas: 0, idade_mediana_dias: null },
    hipoteses_pulso_anterior: prev,
  });
  const chaves = (m) => achadosRetro(m).map((x) => x.chave);
  assert(chaves({ ...base, pulso: pulso(0, 1) }).includes("regra-do-vazio"));
  assert(!chaves({ ...base, pulso: pulso(null, 1) }).includes("regra-do-vazio"));
  assert(!chaves({ ...base, pulso: pulso(1, 1) }).includes("regra-do-vazio"));
  assert(chaves({ ...base, pulso: pulso(null, 0) }).includes("funil-de-pesquisa-seco"));
  assert(!chaves({ ...base, pulso: pulso(null, 1) }).includes("funil-de-pesquisa-seco"));
});

test("OP-453: esgotamento sobe ao diretor sem esconder a fila de quem ainda e elegivel", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-muro-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await createTask(root, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-800", title: "Tarefa impossivel como escrita", role: "agente-cientifico", objective: "o", instructions: "i" });
    await transitionTask(root, "T-800", "contexto_pendente", { reason: "f" });
    await transitionTask(root, "T-800", "montando_contexto", { reason: "f", ator: "agente-1" });
    // Segunda candidata na MESMA faixa (`montando_contexto`), so para o teste ficar isolado
    // do repositorio real: sem ela, a rodada em que T-800 e recusada cairia nos degraus
    // finais de `selecionar()` (labs orfaos, oportunidades para lab, planejamento), que leem
    // `research/labs` e `research/oportunidades` REAIS — nao a `root` do fixture — e
    // tornariam o teste dependente do estado vivo do repositorio no dia em que rodar.
    await createTask(root, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-801", title: "Tarefa nova, servivel depois do muro", role: "agente-cientifico", objective: "o", instructions: "i" });
    await transitionTask(root, "T-801", "contexto_pendente", { reason: "f" });

    // `montando_contexto` nao transiciona nada: e "retomar montagem". Foi essa ordem que
    // T-001 devolveu a tres atores seguidos, cada um confirmando o muro do anterior.
    //
    // Desde 2026-08-26 a faixa PERTENCE a quem entrou nela (`montando_contexto` passou a
    // exigir ator), entao o muro nao se forma mais por dois atores recebendo a mesma ordem:
    // so o dono a recebe. Quem forma o muro agora sao os BARRADOS, e por isso a recusa de
    // concorrencia passou a gravar tentativa — sem isso a tarefa nao chegava a ninguem,
    // nunca, e T-078 ficou orfa exatamente assim.
    let r = await despertar({ root, ator: "agente-1", reservar: true });
    assert.equal(r.ordem.tarefa, "T-800");
    assert.equal(r.ordem.papel, "agente-cientifico");
    r = await despertar({ root, ator: "agente-2" });
    assert.equal(r.ordem.tarefa, "T-801", "barrado em T-800, o ator recebe a proxima servivel");
    assert.ok(r.recusadas.some((x) => x.id === "T-800" && /montagem em curso por agente-1/.test(x.motivo)));

    // OP-099 (medido em 2026-08-15, T-038): o terceiro NAO recebe mais `T-800 / diretor` —
    // esse ramo fazia `return` e ESCONDIA a fila inteira atras de uma ordem que, no caso
    // real, nenhum ator conseguia executar (prescrevia uma aresta que nao existia). Agora o
    // muro recusa e a selecao segue para a proxima candidata servivel (`T-801`), e o achado
    // fica nomeado em `recusadas` — nao desaparece, so deixa de travar a rodada.
    r = await despertar({ root, ator: "agente-3" });
    assert.equal(r.ordem.tarefa, "T-801");
    assert.equal(r.ordem.papel, "agente-cientifico");
    assert.ok(
      r.recusadas.some((x) => x.id === "T-800"),
      "o muro em T-800 continua nomeado em recusadas, so nao vira mais a ordem servida",
    );

    // Dois barrados distintos: para ELES T-800 passa a constar como esgotada. A prova sobe
    // ao diretor mesmo com T-801 servivel; adiar ate a fila esvaziar tornava a escalada
    // inalcançavel no regime normal de trabalho.
    r = await despertar({ root, ator: "agente-2" });
    assert.equal(r.ordem.tarefa, "T-800");
    assert.equal(r.ordem.papel, "diretor");
    assert.ok(r.recusadas.some((x) => x.id === "T-800" && /sem ator elegivel \(esgotamento\)/.test(x.motivo)));

    // Mas o DONO da montagem continua recebendo a propria montagem. O esgotamento e por
    // ator: enquanto a leitura era global, dois julgadores apenas acordando anunciavam "sem
    // ator elegivel" ao ator que era, ele proprio, o elegivel.
    r = await despertar({ root, ator: "agente-1" });
    assert.equal(r.ordem.tarefa, "T-800");
    assert.equal(r.ordem.papel, "agente-cientifico");

    // Bloquear sem achado e recusado: a medicao morreria dentro da pasta.
    await assert.rejects(
      () => transitionTask(root, "T-800", "bloqueada", { reason: "corpus acima do teto", ator: "agente-3" }),
      (e) => e.code === "BLOQUEIO_SEM_ACHADO",
    );
    await transitionTask(root, "T-800", "bloqueada", { reason: "corpus 1,34 MB contra teto de 1 MB", ator: "agente-3", oportunidade: "OP-042" });
    // T-801 tambem sai da fila de trabalho aqui — nao pelo achado, so para o passo seguinte
    // (o degrau final de `selecionar()` que le `bloqueada` via `listTasks(root)`, isolado do
    // fixture) ficar deterministico: enquanto T-801 seguisse servivel, ela continuaria sendo
    // entregue ANTES de a selecao alcancar aquele degrau.
    await transitionTask(root, "T-801", "montando_contexto", { reason: "so para chegar a uma faixa bloqueavel", ator: "agente-3" });
    await transitionTask(root, "T-801", "bloqueada", { reason: "mesmo motivo de teste, so para liberar a asserção seguinte", ator: "agente-3", oportunidade: "OP-042" });

    // Bloqueada sai da fila de execucao e vira trabalho de quem destrava. `listTasks` ordena
    // por nome de diretorio, e "T-800" < "T-801": e a primeira bloqueada que volta.
    r = await despertar({ root, ator: "agente-1" });
    assert.equal(r.ordem.tarefa, "T-800");
    assert.equal(r.ordem.papel, "diretor");
    assert.equal(r.ordem.estado_atual, "bloqueada");

    // Saidas do bloqueio: reescopar ou decompor. Nao ha volta direta a montagem.
    await assert.rejects(
      () => transitionTask(root, "T-800", "montando_contexto", { reason: "voltar direto", ator: "agente-1" }),
      (e) => e.code === "INVALID_TRANSITION",
    );
    await transitionTask(root, "T-800", "contexto_pendente", { reason: "reescopada em lotes", ator: "agente-1" });
    assert.equal(readTask(root, "T-800").state.status, "contexto_pendente");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});


test("OP-452: reescopo restaura contrato bloqueado e ancora a fonte", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const fonteRel = "T-451/outbox/propostas.md", fonte = path.join(root, fonteRel);
  fs.mkdirSync(path.dirname(fonte), { recursive: true });
  fs.writeFileSync(fonte, "proposta congelada integral\n");
  fs.mkdirSync(path.join(raiz, "research", "oportunidades"), { recursive: true });
  fs.writeFileSync(path.join(raiz, "research", "oportunidades", "OP-452-causa.md"), "---\nid: OP-452\ntipo_documento: investigacao.oportunidade\nestado: aberta\n---\n");
  await createTask(root, { id: "T-452", title: "Contrato cortado", role: "agente-cientifico", objective: "objetivo cortado", instructions: "instrucao preservada", morte: "morte cortada", classe: "pesquisa" });
  await transitionTask(root, "T-452", "contexto_pendente", { ator: "diretor-a", reason: "preparar" });
  await transitionTask(root, "T-452", "montando_contexto", { ator: "executor-b", reason: "montar" });
  await transitionTask(root, "T-452", "bloqueada", { ator: "executor-b", reason: "contrato truncado", oportunidade: "OP-452" });

  await assert.rejects(
    () => reescoparTask(root, "T-452", { ator: "diretor-a", reason: "restaurar", fonte: fonteRel, fonteSha256: "0".repeat(64), objective: "objetivo integral", morte: "morte integral", classe: "plataforma" }),
    (e) => e.code === "REESCOPO_FONTE_DIVERGENTE",
  );
  const r = await reescoparTask(root, "T-452", { ator: "diretor-a", reason: "restaurar da proposta congelada", fonte: fonteRel, fonteSha256: sha256(fs.readFileSync(fonte)), objective: "objetivo integral", morte: "morte integral", classe: "plataforma" });
  assert.equal(r.event.type, "tarefa.reescopo");
  assert.equal(r.state.status, "bloqueada", "reescopo nao inventa transicao operacional");
  assert.equal(r.event.payload.fonte_sha256, sha256(fs.readFileSync(fonte)));
  const lida = readTask(root, "T-452");
  assert.equal(lida.events.at(-1).payload.estado_operacional, "bloqueada", "evento sobrevive ao round-trip");
  assert.match(fs.readFileSync(path.join(root, "T-452", "tarefa.md"), "utf8"), /^classe: plataforma$/m);
  assert.match(fs.readFileSync(path.join(root, "T-452", "tarefa.md"), "utf8"), /## Objetivo\r?\n\r?\nobjetivo integral/);
  assert.match(fs.readFileSync(path.join(root, "T-452", "tarefa.md"), "utf8"), /^criterio_de_morte: morte integral$/m);
});

// A guarda de criterio de morte tem uma saida, e ela precisa ser NOMEADA. Isento em silencio
// e o defeito que a guarda existe para impedir; isento com motivo e auditavel.
test("isencao de criterio de morte exige motivo e fica registrada no evento de criacao", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");

  await assert.rejects(
    () => createTask(root, { id: "T-500", title: "Sem nada", role: "agente-cientifico", objective: "o", instructions: "i" }),
    (e) => e.code === "SEM_CRITERIO_DE_MORTE",
  );
  await assert.rejects(
    () => createTask(root, { id: "T-501", title: "Isencao vazia", role: "agente-cientifico", objective: "o", instructions: "i", isencaoMorte: "porque sim" }),
    (e) => e.code === "SEM_CRITERIO_DE_MORTE",
    "isencao curta demais nao diz POR QUE, e passar seria pior que nao ter guarda",
  );

  const r = await createTask(root, {
    id: "T-502", title: "Mover arquivo", role: "agente-cientifico", objective: "o", instructions: "i",
    classe: "plataforma", isencaoMorte: "copia verbatim de arquivo: ou o digest confere ou nao, nao ha medicao que a faca falhar",
  });
  assert.equal(r.event.payload.isencao_criterio_de_morte.startsWith("copia verbatim"), true);
  assert.equal(r.event.payload.classe, "plataforma");
  assert.match(fs.readFileSync(path.join(root, "T-502", "tarefa.md"), "utf8"), /^isencao_criterio_de_morte: copia verbatim/m);

  // Round-trip da cadeia: campo novo no payload que nao esteja na allowlist do parser some e
  // o hash recalculado diverge. Ler de volta e o que prova que a allowlist foi atualizada.
  assert.equal(readTask(root, "T-502").events[0].payload.classe, "plataforma");
});

// Teto compartilhado fazia migracao matar pesquisa por ocupacao: em 12/ago as 10 tarefas
// vivas eram todas de linhagem e o planejador ficou sem vaga com a fila cheia.
test("cota de migracao: lote de linhagem acima da cota nao ocupa vaga de planejamento", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");
  for (let i = 0; i < 9; i += 1) {
    await createTask(root, {
      id: `T-6${String(i).padStart(2, "0")}`, title: `Migrar a linhagem lote_${i}`, role: "agente-cientifico",
      objective: "o", instructions: "i", classe: "migracao",
      isencaoMorte: "migracao verbatim: o criterio e o digest da origem conferir, nao uma medicao que falseie hipotese",
    });
  }
  // `teto` EXPLICITO de proposito. Desde 2026-09-01 o padrao e `Infinity`, e sem
  // este numero as duas asercoes de vaga abaixo virariam `Infinity === Infinity`
  // — passariam sempre, medindo nada. A cota de migracao continua sendo o objeto
  // deste teste, e ela so e observavel contra um teto finito.
  const so = planejar({ root, ator: "planejador-teste", teto: 12 });
  assert.equal(so.vivas, 9);
  assert.equal(so.migracao_viva, 9);
  assert.equal(so.excedente_migracao, 9 - so.cota_migracao);
  assert.equal(so.vagas, so.teto - so.cota_migracao, "acima da cota, migracao deixa de esconder vaga do planejador");

  await createTask(root, { id: "T-700", title: "Medir o desvio", role: "agente-cientifico", objective: "o", instructions: "i", morte: "o desvio nao passa de 2 sigma" });
  const com = planejar({ root, ator: "planejador-teste", teto: 12 });
  assert.equal(com.migracao_viva, 9, "tarefa de pesquisa nao e contada como migracao");
  assert.equal(com.vagas, so.vagas - 1, "pesquisa, essa sim, ocupa vaga");
});


// A ordem que o diretor escolhe precisa sobreviver ate a hora de servir. Antes disto o
// despertar servia FIFO por atualizado_em e descartava a decisao.
test("prioridade ordena o atendimento, e o envelhecimento impede que a baixa passe fome", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");
  const comum = { role: "agente-cientifico", objective: "o", instructions: "i", morte: "a medicao nao aparece" };
  await createTask(root, { ...comum, id: "T-401", title: "Registro tardio", prioridade: 6 });
  await createTask(root, { ...comum, id: "T-402", title: "Defeito que bloqueia", prioridade: 1 });
  await createTask(root, { ...comum, id: "T-403", title: "Pesquisa comum", prioridade: 3 });

  // T-401 foi criada PRIMEIRO: sob FIFO puro ela seria servida antes das outras duas.
  const ordem = selecionar(root, "ator-1", {}).ordem;
  assert.equal(ordem.tarefa, "T-402", "prioridade 1 e servida antes de 3 e de 6, mesmo tendo chegado depois");

  const t401 = { id: "T-401", prioridade: 6, atualizado_em: "2026-08-01T00:00:00.000Z" };
  const t402 = { id: "T-402", prioridade: 1, atualizado_em: "2026-08-12T00:00:00.000Z" };
  const agora = Date.parse("2026-08-12T12:00:00.000Z");
  assert.equal(prioridadeEfetiva(t402, agora), 1, "tarefa recente mantem a prioridade declarada");
  assert.equal(prioridadeEfetiva(t401, agora), 0, "parada 11 dias, a prioridade 6 envelheceu ate 0 e passa na frente");

  // Legado sem o campo nao vai para nenhum extremo: nao ganha a fila por nao ter sido
  // classificado, nem some por isso.
  assert.equal(prioridadeEfetiva({ id: "T-000", atualizado_em: new Date(agora).toISOString() }, agora), 5);
});


// Vazao reconstruida da cadeia: o tempo em cada estado e a diferenca entre transicoes
// consecutivas, e o estado ATUAL de uma tarefa viva conta o tempo ainda aberto — senao a
// tarefa parada ha dias, que e a que importa, nao aparece na soma.
test("vazao mede espera por estado e o que esta preso agora, e sao medidas diferentes", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");
  const base = Date.parse("2026-08-10T00:00:00.000Z");
  const emH = (h) => new Date(base + h * 3_600_000).toISOString();

  await createTask(root, { id: "T-301", title: "Anda", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m", at: emH(0) });
  await transitionTask(root, "T-301", "contexto_pendente", { at: emH(5) });
  await createTask(root, { id: "T-302", title: "Presa", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m", at: emH(0) });

  const agora = base + 30 * 3_600_000;
  const v = medirVazao(root, listTasks(root), agora);
  const porEstado = Object.fromEntries(v.espera_por_estado.map((e) => [e.estado, e]));

  // T-301: 5h fechadas em `criada` + 25h ainda abertas em `contexto_pendente`.
  // T-302: 30h abertas em `criada`. Total de `criada` = 35h.
  assert.equal(porEstado.criada.horas, 35);
  assert.equal(porEstado.contexto_pendente.horas, 25);
  assert.equal(v.gargalo.estado, "criada", "gargalo e o estado que mais acumula espera");

  // Preso agora e outra pergunta: T-301 esta parada ha 25h, T-302 ha 30h.
  assert.equal(v.parada_mais_antiga.id, "T-302");
  assert.equal(v.parada_mais_antiga.horas, 30);
  assert.equal(v.paradas.length, 2);
  assert.equal(v.terminais.total, 0, "nenhuma terminal: mediana de ciclo nao se inventa com fila viva");
  assert.deepEqual(v.terminais.por_desfecho, {});
  assert.equal(v.terminais.concluidas.total, 0);
  assert.deepEqual(v.terminais.por_classe, {});
});

// Z-040: a linha publicada dizia "concluidas: N, mediana Xh" contando TERMINAIS (concluida,
// falhou E cancelada) e agregando classes que diferem por ordem de grandeza. Foi essa linha que
// sustentou a comparacao de 70x da auditoria externa de 2026-09-01, que nao se reproduz.
test("Z-040: a vazao separa desfecho e classe, e 'concluidas' nao conta cancelada nem falhou", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");
  const base = Date.parse("2026-08-10T00:00:00.000Z");
  const emH = (h) => new Date(base + h * 3_600_000).toISOString();
  // O desfecho e a classe entram pelo array de tarefas, que e parametro de `medirVazao`; os
  // eventos no disco dao so o intervalo. Percorrer o rito inteiro ate `concluida` custaria
  // pareceres e nao exercitaria nada a mais do bucketing sob teste.
  const comIntervalo = async (id, totalH) => {
    await createTask(root, { id, title: `Terminal ${id}`, role: "agente-cientifico", objective: "o", instructions: "i", morte: "m", at: emH(0) });
    await transitionTask(root, id, "contexto_pendente", { at: emH(totalH) });
  };
  await comIntervalo("T-401", 10);
  await comIntervalo("T-402", 20);
  await comIntervalo("T-403", 100);
  await comIntervalo("T-404", 1);
  await comIntervalo("T-405", 1);
  const tarefas = [
    { id: "T-401", status: "concluida", classe: "plataforma" },
    { id: "T-402", status: "concluida", classe: "plataforma" },
    { id: "T-403", status: "concluida", classe: "pesquisa" },
    { id: "T-404", status: "cancelada", classe: "pesquisa" },
    { id: "T-405", status: "falhou", classe: "pesquisa" },
  ];
  const v = medirVazao(root, tarefas, base + 200 * 3_600_000);

  assert.equal(v.terminais.total, 5, "terminais conta os tres desfechos");
  assert.deepEqual(v.terminais.por_desfecho, { concluida: 3, cancelada: 1, falhou: 1 });
  assert.equal(v.terminais.concluidas.total, 3, "'concluidas' passa a contar so concluida");
  // 5 valores (1,1,10,20,100) -> 10; so concluidas (10,20,100) -> 20. A linha antiga publicava
  // a primeira com o rotulo da segunda.
  assert.equal(v.terminais.mediana_horas, 10);
  assert.equal(v.terminais.concluidas.mediana_horas, 20);
  // E a quebra por classe, que e a unica que responde "esta tarefa demorou muito?".
  assert.equal(v.terminais.por_classe.plataforma.mediana_horas_concluidas, 15);
  assert.equal(v.terminais.por_classe.pesquisa.mediana_horas_concluidas, 100);
  assert.equal(v.terminais.por_classe.pesquisa.total, 3);
  assert.equal(v.terminais.por_classe.pesquisa.concluidas, 1);
});


// OP-017: a ferramenta de linhagem escrevia direto na superficie canonica, e nenhum papel do
// fluxo tem autoridade para isso. A rota escolhida partiu o ato em dois — o executor prepara
// na outbox, o integrador reverifica e aplica.
test("integracao de linhagem recusa lote cuja proveniencia divergiu do legado", (t) => {
  const raiz = temporaryRoot(t);
  const outbox = path.join(raiz, "outbox");
  const legado = path.join(raiz, "origem.md");
  fs.writeFileSync(legado, "corpo original");

  // O pendente aponta destino canonico; o documento preparado declara origem e digest.
  const registros = [{ entidade: "TST-N-001", destinoCanonico: "research/linhagens/tst/TST-N-001.md", origemRel: "x", digest: "d", destRel: "y" }];
  escreverPendente(path.join(outbox, PENDENTE), registros, "2026-08-12", "TST");
  assert.equal(lerPendente(path.join(outbox, PENDENTE))[0].entidade, "TST-N-001");

  // Sem o documento na outbox, o pendente promete o que nao entrega.
  assert.throws(() => aplicar({ outbox, ator: "integrador-teste" }), /ausente da outbox/);

  // Ator e obrigatorio: aplicar e ato de integrador, e o registro diz quem foi.
  assert.throws(() => aplicar({ outbox }), /--ator obrigatorio/);

  // Destino fora de research/linhagens/ e recusado antes de qualquer escrita.
  escreverPendente(path.join(outbox, PENDENTE), [{ ...registros[0], destinoCanonico: "obsidian/brain/REGISTRY.md" }], "2026-08-12", "TST");
  assert.throws(() => aplicar({ outbox, ator: "integrador-teste" }), /destino fora de/);
});


// Selo de vizinhanca externa: eixo separado de status e de contested. O risco que ele carrega
// e ser lido como corroboracao, entao o teste fixa justamente o que ele NAO faz.
test("vizinhanca externa marca o claim sem tocar em status, e denuncia entidade inexistente", () => {
  const { buildGraph } = require("../ferramentas/projetar.js");
  const g = buildGraph({});
  const c108 = g.claims.find((c) => c.id === "C-108");

  assert.ok(c108.external_neighbours, "C-108 tem vizinhanca declarada em EXT-ZETA23");
  assert.equal(c108.external_neighbours[0].id, "EXT-ZETA23");
  assert.equal(c108.status, "confirmed", "vizinhanca NAO altera o estado do claim");
  assert.equal(c108.contested, undefined, "vizinhanca NAO e contestacao");

  // C-111 foi deliberadamente excluido: adjacencia tematica nao e vizinhanca.
  assert.equal(g.claims.find((c) => c.id === "C-111").external_neighbours, undefined);

  assert.equal(g.external_sources.length >= 1, true);
  assert.deepEqual(g.external_orphans, [], "nenhuma vizinhanca aponta para entidade inexistente");
});

// A flag `m` em section() fazia o cifrao casar fim de LINHA, e a quantificacao preguicosa
// parava ali: o bundle entregava instrucao truncada. Medido em T-033, 1760 de 5336 bytes.
//
// Invisivel em tarefa do planejador, cuja instrucao e uma linha so (`criar` faz `.join(" ")`).
// So aparece com manifesto estendido a mao, que foi o que a rodada 4 fez.
test("section do bundle nao trunca instrucao multilinha", () => {
  const fonte = fs.readFileSync(path.join(PROJECT_ROOT, "research", "ferramentas", "montar-contexto.js"), "utf8");
  const trecho = fonte.match(/function section\(body, heading\)[\s\S]*?"([a-z]+)"\)\);/);
  assert.ok(trecho, "section() localizada no fonte");
  assert.equal(trecho[1].includes("m"), false, "flag m trunca a secao na primeira quebra de linha");

  const corpo = ["## Instrucoes", "", "primeira linha.", "segunda linha.", "terceira.", "", "## Arquivos", "", "x"].join("\n");
  const re = new RegExp("(?:^|\\n)## Instrucoes\\r?\\n\\r?\\n([\\s\\S]*?)(?:\\r?\\n## |$)", "i");
  const captura = corpo.match(re);
  assert.ok(captura, "a regex casa a secao");
  assert.match(captura[1], /terceira/, "a ultima linha da secao tem de sobreviver ao corte");
  assert.doesNotMatch(captura[1], /## Arquivos/, "e a secao seguinte nao pode vazar para dentro");
});

test("portas 4 e 5: em_conformidade exige parecer, e parecer bloqueante barra o degrau", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-portao-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-950", "Tarefa de teste do portao de julgamento", "agente-a");
    await transitionTask(root, "T-950", "em_revisao", { reason: "revisao aberta", ator: "agente-b" });

    // Porta 4 — sem parecer, `em_conformidade` e declaracao sem lastro. Era assim que T-033
    // andou tres degraus em 2,917 segundos: cada `--reservar` avancava um, e ninguem escrevia.
    await assert.rejects(
      () => transitionTask(root, "T-950", "em_conformidade", { reason: "merito julgado", ator: "agente-b" }),
      (e) => e.code === "PARECER_AUSENTE",
    );

    // Porta 5 — parecer bloqueante aberto barra o degrau mesmo existindo. Merito reprovado
    // nao e merito julgado a favor, e a saida para ele e `bloqueada`, nao `em_conformidade`.
    const vazio = escreverParecer(raiz, "T-950", { vazio: true });
    await assert.rejects(() => transitionTask(root, "T-950", "em_conformidade", { reason: "merito julgado", ator: "agente-b", dryRun: true }),
      (e) => e.code === "PARECER_AUSENTE");
    fs.unlinkSync(vazio);
    const bloqueante = escreverParecer(raiz, "T-950", { severidade: "bloqueante" });
    await assert.rejects(
      () => transitionTask(root, "T-950", "em_conformidade", { reason: "merito julgado", ator: "agente-b" }),
      (e) => e.code === "PARECER_BLOQUEANTE_ABERTO",
    );

    // Resolver o parecer abre o degrau. Levantar o bloqueio e fecha-lo, nao contorna-lo.
    fs.writeFileSync(bloqueante, fs.readFileSync(bloqueante, "utf8").replace("estado: aberta", "estado: resolvida"));
    // OP-583: existir e estar resolvido nao autentica uma entrega posterior.
    const parecerResolvido = fs.readFileSync(bloqueante, "utf8");
    for (const estado of ["resolvida", "aberta"]) {
      fs.writeFileSync(bloqueante, parecerResolvido.replace("estado: resolvida", "estado: " + estado)
        .replace(/^atualizado_em:.*$/m, "atualizado_em: 2000-01-01T00:00:00Z"));
      await assert.rejects(() => transitionTask(root, "T-950", "em_conformidade", { reason: "merito julgado", ator: "agente-b", dryRun: true }),
        (e) => e.code === "PARECER_DESATUALIZADO");
    }
    const parecerNovo = parecerResolvido.replace(/^atualizado_em:.*$/m, "atualizado_em: " + new Date().toISOString());
    fs.writeFileSync(bloqueante, parecerNovo.replace("estado: resolvida", "estado: retirada"));
    await assert.rejects(() => transitionTask(root, "T-950", "em_conformidade", { reason: "merito julgado", ator: "agente-b", dryRun: true }),
      (e) => e.code === "PARECER_DESATUALIZADO");
    fs.writeFileSync(bloqueante, parecerNovo);
    await transitionTask(root, "T-950", "em_conformidade", { reason: "merito julgado", ator: "agente-b" });

    // E um parecer bloqueante que aparece DEPOIS ainda barra o terminal — foi exatamente a
    // ordem dos fatos em T-033, onde o parecer chegou 13 minutos apos `concluida`.
    escreverParecer(raiz, "T-950", { severidade: "bloqueante" });
    await assert.rejects(
      () => transitionTask(root, "T-950", "concluida", { reason: "atesto", ator: "agente-c" }),
      (e) => e.code === "PARECER_BLOQUEANTE_ABERTO",
    );
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("parecer de lote cobre as tarefas da faixa que nomeia", () => {
  const { alvoCobre } = require("../ferramentas/revisao-critica.js");
  // `REVISAO-T008-T015.md` tem alvo `T-008..T-015` e e o unico parecer de oito tarefas.
  for (const id of ["T-008", "T-010", "T-015"]) assert.ok(alvoCobre("T-008..T-015", id), id);
  for (const id of ["T-007", "T-016", "C-010"]) assert.ok(!alvoCobre("T-008..T-015", id), id);
  assert.ok(alvoCobre("C-043", "C-043"));
  assert.ok(!alvoCobre("C-043", "C-044"));
  // Faixa mal formada nao cobre nada, em vez de cobrir tudo.
  assert.ok(!alvoCobre("..", "T-001"));
  assert.ok(!alvoCobre("T-008..", "T-010"));
});

test("tres despertares seguidos nao levam a tarefa da entrega ao terminal", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-rodada-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-960", "Tarefa de teste da rodada simultanea", "agente-a");

    // A rodada de 14/ago, reproduzida: tres agendas, tres atores, um `--reservar` cada, e
    // nenhum trabalho entre eles. Assim T-033 foi de `resultado_entregue` a `concluida` em
    // 2,917 segundos — cada reserva avancava um degrau, e a separacao de atores, satisfeita,
    // nada dizia sobre o que fora feito.
    const estados = [];
    for (const ator of ["agente-b", "agente-c", "agente-d"]) {
      await despertar({ root, ator, reservar: true });
      estados.push(readTask(root, "T-960").state.status);
    }

    // A primeira reserva ainda avanca — `em_revisao` diz que a revisao COMECOU, e comecar e
    // exatamente o que reservar significa. As duas seguintes nao movem nada: sao os degraus
    // de veredito, e veredito exige artefato.
    assert.deepEqual(estados, ["em_revisao", "em_revisao", "em_revisao"]);
    assert.equal(readTask(root, "T-960").state.status, "em_revisao");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("transcricao de linhagem le as quatro formas que o legado usa para declarar estado", () => {
  const { transcrever } = require("../ferramentas/preparar-linhagem.js");

  // 1. Rotulo com dois-pontos na propria linha — a forma que sempre funcionou.
  assert.deepEqual(transcrever("Nível de Rigor: R2"), ["Nível de Rigor: R2"]);

  // 2. Cabecalho Markdown, valor na linha seguinte (OP-039). Antes disto o preparado
  // AFIRMAVA "o original declara: nada sobre status ou rigor" sobre original que declarava.
  assert.deepEqual(transcrever("## Status\n\nTeoria (R2 — Promissora)"), ["Status: Teoria (R2 — Promissora)"]);

  // 3. Declaracao no meio da linha, depois de barras — `C-019` no legado de Schoof.
  assert.deepEqual(
    transcrever("> **Claim C-019** | Data: 22/mai/2026 | Status: ✅ Validado"),
    ["Status: ✅ Validado"],
  );

  // 4. Veredito em negrito com prosa de continuacao na mesma linha: so o vao em negrito e a
  // declaracao. Levar a linha toda transcreveria meia frase cortada e o `**` junto.
  assert.deepEqual(
    transcrever("## Status\n\n**INCONCLUSIVO por orçamento computacional; R1.** Nenhuma afirmação sobre a"),
    ["Status: INCONCLUSIVO por orçamento computacional; R1."],
  );

  // O negrito que envolve o ROTULO e decoracao e sai; o que envolve o VALOR e conteudo e fica.
  assert.deepEqual(transcrever("**Nível:** R1 exploratório"), ["Nível: R1 exploratório"]);
  assert.deepEqual(transcrever("**Status**: Validado"), ["Status: Validado"]);
  assert.deepEqual(transcrever("Status: **VALIDADO**"), ["Status: **VALIDADO**"]);

  // Original que de fato nao declara nada continua nao declarando nada.
  assert.deepEqual(transcrever("# Titulo\n\nCorpo qualquer sem declaracao."), []);
});

test("allowlist da outbox separa o que pode ser escrito do que tem de ser entregue", async (t) => {
  const f = await fixture(t);
  fs.writeFileSync(f.manifest, fs.readFileSync(f.manifest, "utf8").replace(
    "outbox: [resultado.md, dados/metricas.md]",
    "outbox: [resultado.md]\noutbox_opcional: [propostas.md]",
  ));
  mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const bundle = path.join(f.taskDir, "bundle");

  // A marca vive no MANIFESTO.md e nao no front matter: cada item de `outbox` passa por
  // `validRelative`, que recusa espaco e parenteses.
  const manifesto = fs.readFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "utf8");
  assert.match(manifesto, /^- resultado\.md$/m);
  assert.match(manifesto, /^- propostas\.md \(opcional\)$/m);

  // Pode escrever as duas; o que nao esta na lista segue negado.
  assert.equal(validateOutboxWrite(bundle, "resultado.md"), path.join(f.taskDir, "outbox", "resultado.md"));
  assert.equal(validateOutboxWrite(bundle, "propostas.md"), path.join(f.taskDir, "outbox", "propostas.md"));
  assert.throws(() => validateOutboxWrite(bundle, "extra.md"), /nao autorizada/);

  // Mas so `resultado.md` e cobrada na entrega. Exigir `propostas.md` pararia toda tarefa
  // cujo executor nao tem o que propor, e foi a colisao entre allowlist e papel que fez o
  // executor de T-033 registrar as tres propostas DENTRO do resultado, deixando `propor.js`
  // vazio e a porta PROPOSTAS_PENDENTES muda.
  const { lerAllowlist } = require("../ferramentas/montar-contexto.js");
  const lista = lerAllowlist(fs.readFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "utf8").split("---")[2] || manifesto);
  assert.deepEqual(lista.filter((a) => a.obrigatoria).map((a) => a.nome), ["resultado.md"]);
  assert.deepEqual(lista.filter((a) => !a.obrigatoria).map((a) => a.nome), ["propostas.md"]);
});

test("as saidas opcionais do bundle saem do documento do papel, e nao de uma lista no codigo", () => {
  const { saidasDoPapel } = require("../ferramentas/montar-contexto.js");
  // O elo norma-codigo: `agente-cientifico.md` manda propor em `outbox/propostas.md`. Se a
  // frase sair do papel, esta asercao cai — que e o ponto. Uma tabela paralela no codigo
  // divergiria do papel em silencio.
  assert.deepEqual(saidasDoPapel(PROJECT_ROOT, "research/governanca/papeis/agente-cientifico.md"), [
    "codigo/*.cpp", "codigo/*.js", "codigo/*.py", "codigo/*.sh", "propostas.md",
    "tabelas/*.csv", "tabelas/*.json", "tabelas/*.tsv", "tabelas/*.txt",
  ]);
  // Papel que nao autoriza saida extra nao ganha nenhuma.
  assert.deepEqual(saidasDoPapel(PROJECT_ROOT, "research/governanca/papeis/curador.md"), []);
  // Papel inexistente nao explode: a montagem segue com a allowlist minima.
  assert.deepEqual(saidasDoPapel(PROJECT_ROOT, "research/governanca/papeis/nao-existe.md"), []);
});

test("OP-249 OP-251 OP-344: allowlist aceita artefatos tipados e extensao concreta sem abrir subarvores", async (t) => {
  const f = await fixture(t);
  fs.writeFileSync(f.manifest, fs.readFileSync(f.manifest, "utf8").replace(
    "outbox: [resultado.md, dados/metricas.md]",
    "outbox: [resultado.md]\noutbox_opcional: [codigo/*.js, tabelas/*.txt, controles/resumo.dat]",
  ));
  mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const bundle = path.join(f.taskDir, "bundle");

  for (const relative of ["codigo/verifica.js", "codigo/curvatura.js", "tabelas/saida_1e6.txt", "controles/resumo.dat"]) {
    assert.equal(validateOutboxWrite(bundle, relative), path.join(f.taskDir, "outbox", ...relative.split("/")));
  }
  for (const relative of ["codigo/hack.exe", "codigo/sub/hack.js", "tabelas/segredo.md", "controles/outro.dat"]) {
    assert.throws(() => validateOutboxWrite(bundle, relative), /nao autorizada/);
  }
  assert.throws(() => validateOutboxWrite(bundle, "../escape.js"), /invalido/);
});

test("OP-174: bundle congela codigo e dados somente de outbox concluida", async (t) => {
  const f = await fixture(t);
  const parent = path.join(f.root, "research", "tarefas", "T-900");
  fs.mkdirSync(path.join(parent, "outbox"), { recursive: true });
  fs.writeFileSync(path.join(parent, "tarefa.md"), "---\ntarefa_id: T-900\nestado_operacional: concluida\n---\n\n# Produtora\n");
  const script = path.join(parent, "outbox", "contagem.py");
  const data = path.join(parent, "outbox", "contagem.csv");
  fs.writeFileSync(script, "print(3)\n"); fs.writeFileSync(data, "n,total\n1,3\n");
  const rows = [
    `| artefato:T-900:contagem.py | research/tarefas/T-900/outbox/contagem.py | ${hashFile(script)} | codigo regeneravel |`,
    `| artefato:T-900:contagem.csv | research/tarefas/T-900/outbox/contagem.csv | ${hashFile(data)} | saida regeneravel |`,
  ].join("\n");
  fs.writeFileSync(f.manifest, fs.readFileSync(f.manifest, "utf8").replace(
    "| entity:migrated | fontes/migrado.md",
    `${rows}\n| entity:migrated | fontes/migrado.md`,
  ));
  const mounted = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  assert.ok(mounted.sources.some((source) => source.path.endsWith("contagem.py")));
  assert.ok(mounted.sources.some((source) => source.path.endsWith("contagem.csv")));

  fs.writeFileSync(path.join(parent, "tarefa.md"), "---\ntarefa_id: T-900\nestado_operacional: executando\n---\n\n# Produtora\n");
  const { artefatoOutboxConcluida } = require("../ferramentas/montar-contexto.js");
  assert.equal(artefatoOutboxConcluida(f.root, "research/tarefas/T-900/outbox/contagem.py").producerState, "executando");
});

test("OP-336 OP-445 OP-448 OP-458: outbox mutavel exige estado declarado e aceita qualquer extensao", async (t) => {
  const preparar = async (actualState, declaredState) => {
    const f = await fixture(t);
    const parent = path.join(f.root, "research", "tarefas", "T-901");
    fs.mkdirSync(path.join(parent, "outbox"), { recursive: true });
    fs.writeFileSync(path.join(parent, "tarefa.md"), `---\ntarefa_id: T-901\nestado_operacional: ${actualState}\n---\n\n# Produtora\n`);
    const artifact = path.join(parent, "outbox", "resultado.md");
    fs.writeFileSync(artifact, "---\nid: RES-T-901\ntipo_documento: evidencia.resultado\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Resultado mutavel\n");
    let manifest = fs.readFileSync(f.manifest, "utf8")
      .replace("| entidade | caminho | sha256 | finalidade |", "| entidade | caminho | sha256 | finalidade | origem_estado |")
      .replace("|---|---|---|---|", "|---|---|---|---|---|")
      .replace(`| entity:legacy | fontes/legado.md | ${hashFile(f.legacy)} | precedente |`, `| entity:legacy | fontes/legado.md | ${hashFile(f.legacy)} | precedente | |`)
      .replace(`| entity:migrated | fontes/migrado.md | ${hashFile(f.migrated)} | protocolo |`, `| entity:migrated | fontes/migrado.md | ${hashFile(f.migrated)} | protocolo | |`);
    manifest = manifest.replace("| entity:migrated | fontes/migrado.md", `| RES-T-901 | research/tarefas/T-901/outbox/resultado.md | ${hashFile(artifact)} | fonte filha | ${declaredState || ""} |\n| entity:migrated | fontes/migrado.md`);
    fs.writeFileSync(f.manifest, manifest);
    return { f, artifact };
  };

  const missing = await preparar("executando", "");
  const denied = mountContext({ taskDir: missing.f.taskDir, projectRoot: missing.f.root, manifestPath: missing.f.manifest, ownershipPath: missing.f.ownership });
  assert.equal(denied.sources.some((source) => source.path.endsWith("resultado.md")), false);
  assert.ok(denied.unresolvedReferences.some((item) => /declare origem_estado=executando/.test(item.motivo)));

  const declared = await preparar("em_revisao", "em_revisao");
  const accepted = mountContext({ taskDir: declared.f.taskDir, projectRoot: declared.f.root, manifestPath: declared.f.manifest, ownershipPath: declared.f.ownership });
  assert.ok(accepted.sources.some((source) => source.path === "research/tarefas/T-901/outbox/resultado.md"));
  assert.match(fs.readFileSync(path.join(declared.f.taskDir, "bundle", "prova-contexto.md"), "utf8"), /em_revisao/);

  const stale = await preparar("bloqueada", "executando");
  const rejectedStale = mountContext({ taskDir: stale.f.taskDir, projectRoot: stale.f.root, manifestPath: stale.f.manifest, ownershipPath: stale.f.ownership });
  assert.equal(rejectedStale.sources.some((source) => source.path.endsWith("resultado.md")), false, "mudanca de estado depois do plan fecha a porta");
});

test("OP-370: executor recebe a pergunta de transferencia antes de entregar", async (t) => {
  const f = await fixture(t);
  mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const instrucoes = fs.readFileSync(path.join(f.taskDir, "bundle", "instrucoes.md"), "utf8");
  assert.match(instrucoes, /estrutura abstrata deste resultado se aplica a outra frente/i);
  assert.match(instrucoes, /frentes candidatas/i);
  assert.match(instrucoes, /risco de falsa analogia/i);
  assert.match(fs.readFileSync(path.join(PROJECT_ROOT, "research", "governanca", "papeis", "agente-cientifico.md"), "utf8"), /Responda `sim` ou `não`/);
});

test("a ordem entrega oportunidades por papel, tarefa exata ou mencao de artefato", () => {
  const { oportunidadesDaOrdem } = require("../ferramentas/despertar.js");
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-rota-"));
  try {
    const ops = path.join(raiz, "research", "oportunidades");
    const papeis = path.join(raiz, "research", "governanca", "papeis");
    const tarefa = path.join(raiz, "research", "tarefas", "T-082");
    fs.mkdirSync(ops, { recursive: true });
    fs.mkdirSync(papeis, { recursive: true });
    fs.mkdirSync(tarefa, { recursive: true });
    const op = (id, estado, papelAlvo, corpo) => fs.writeFileSync(
      path.join(ops, id + '-x.md'),
      ['---', 'id: ' + id, 'tipo_documento: investigacao.oportunidade', 'estado: ' + estado]
        .concat(papelAlvo ? ['papel_alvo: ' + papelAlvo] : [])
        .concat(['---', '', '# ' + id + ' — titulo de teste', '', corpo, ''])
        .join('\n'),
    );
    fs.writeFileSync(path.join(papeis, "agente-cientifico.md"), "# Agente cientifico\n\nUse research/ferramentas/montar-contexto.js.\n");
    fs.writeFileSync(path.join(tarefa, "tarefa.md"), "---\nid: T-082\n---\n\nSem caminho ou ferramenta.\n");

    // Sinal 1 — declaracao. Era o unico capaz de levar `OP-027` a montagem de T-033: aquela
    // `tarefa.md` nao nomeia ferramenta nem artefato que `OP-027` nomeie, e nao ha o que
    // intersectar. Aqui a fixture reproduz esse formato: alcanca sem nada em comum.
    op('OP-901', 'aberta', 'agente-cientifico', 'nada em comum com a ordem.');
    // Sinal 2 — mencao a ferramenta que a ordem usa, sem declaracao nenhuma.
    op('OP-902', 'aberta', null, 'defeito em montar-contexto.js medido em duas rodadas.');
    // Nao alcancam: encerrada com declaracao, e aberta sem nada em comum.
    op('OP-903', 'encerrada', 'agente-cientifico', 'ja resolvida.');
    op('OP-904', 'aberta', null, 'assunto alheio, sem ferramenta citada.');
    // Papel APOSENTADO na declaracao: 56 oportunidades ABERTAS dizem
    // `papel_alvo: montador-contexto`, e reescreve-las falsificaria registro datado. O
    // roteador traduz pelo de-para de `papeis.js` em vez de perder a rota.
    op('OP-905', 'aberta', 'montador-contexto', 'declarada quando o papel ainda existia.');
    // Sinal 3 — o caso de OP-276/T-082: nenhum papel ou artefato em comum, mas o titulo
    // nomeia a tarefa exata. A fixture altera apenas o titulo produzido pelo helper.
    op('OP-906', 'aberta', 'diretor', 'nenhuma chave extraivel.');
    fs.writeFileSync(path.join(ops, 'OP-906-x.md'), fs.readFileSync(path.join(ops, 'OP-906-x.md'), 'utf8').replace('titulo de teste', 'defeito observado em T-082'));
    // Controles de ruido: ID vizinho no titulo e ID correto apenas no corpo nao roteiam.
    op('OP-907', 'aberta', 'diretor', 'o corpo cita T-082, mas o titulo nao.');
    op('OP-908', 'aberta', 'diretor', 'nenhuma chave extraivel.');
    fs.writeFileSync(path.join(ops, 'OP-908-x.md'), fs.readFileSync(path.join(ops, 'OP-908-x.md'), 'utf8').replace('titulo de teste', 'defeito observado em T-0820'));

    const r = oportunidadesDaOrdem("agente-cientifico", tarefa, raiz);
    assert.deepEqual(r.map((o) => o.id).sort(), ['OP-901', 'OP-902', 'OP-905', 'OP-906']);
    assert.equal(r.find((o) => o.id === 'OP-901').porque, 'papel_alvo declarado');
    assert.equal(r.find((o) => o.id === 'OP-906').porque, 'titulo nomeia explicitamente esta tarefa');
    assert.equal(r.find((o) => o.id === 'OP-902').porque, 'cita ferramenta ou artefato desta ordem');
    assert.deepEqual(r.map((o) => o.id), ['OP-906', 'OP-901', 'OP-905', 'OP-902']);

    // A rota nao adivinha: papel sem documento nao recebe nada por mencao.
    assert.deepEqual(oportunidadesDaOrdem("papel-inexistente", null, raiz).map((o) => o.id), []);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("o cruzamento acha as seis fontes que o bundle de T-032 omitiu, pelos tres sinais", () => {
  const { cruzarRegistro } = require("../ferramentas/montar-contexto.js");
  const achados = cruzarRegistro(PROJECT_ROOT, ["C-020", "C-043", "C-097"]);
  const via = (fragmento) => achados.find((a) => a.caminho.includes(fragmento))?.via;

  // As seis omissoes que `OP-027` nomeou, e o sinal que pega cada uma. A lista existe para
  // que remover um sinal quebre o teste no ponto exato — nao em "achou menos".
  assert.equal(via("RC-C-020"), "alvo_entidade");
  assert.equal(via("RC-C-043"), "alvo_entidade");
  assert.equal(via("RC-C-097"), "alvo_entidade");
  assert.equal(via("T-008-c-043"), "titulo");
  assert.equal(via("T-009-c-020"), "titulo");
  // Esta nao tem o campo e o H1 nao cita a entidade — so o nome do arquivo a denuncia. Era a
  // sexta, e o executor de T-032 concluiu "para C-020 nao ha o que procurar" sem ver as tres
  // entregas que ja tinham localizado os artefatos em disco.
  assert.equal(via("T-011-c-097"), "nome do arquivo");

  // O sinal do nome nao pode virar rede de arrasto: entidade que ninguem cita nao traz nada.
  assert.deepEqual(cruzarRegistro(PROJECT_ROOT, ["C-99999"]), []);
  // E sem entidade pedida o cruzamento nao roda — bundle de tarefa sem escopo de entidade
  // nao paga o preco da varredura.
  assert.deepEqual(cruzarRegistro(PROJECT_ROOT, []), []);
});

test("OP-483: artefato de tarefa terminal leva seus pareceres ao aviso do bundle", () => {
  const { cruzarRegistro, entidadesDoCruzamento } = require("../ferramentas/montar-contexto.js");
  const escopo = entidadesDoCruzamento(
    ["C-020"],
    [
      { caminho: "research/tarefas/T-115/outbox/resultado.md" },
      { caminho: "research/governanca/FLUXO.md" },
    ],
  );

  assert.deepEqual(escopo.sort(), ["C-020", "T-115"]);
  const parecer = cruzarRegistro(PROJECT_ROOT, escopo)
    .find((item) => item.caminho.includes("RC-T-115"));
  assert.ok(parecer, "RC-T-115 precisa sobreviver como aviso quando RES-T-115 entra no contexto");
  assert.equal(parecer.via, "alvo_entidade");
});

test("OP-430: ID derivado marca toda elisao e incorpora o slug completo no sufixo", () => {
  const { idPara, idsUnicos } = require("../ferramentas/preparar-linhagem.js");
  const caminhos = [
    "sato-s4/ajuste_quinticas_tamanho48_remanescentes_c4_gamma_v1.md",
    "sato-s4/estrutura_par_residual_grande_wedges_arvores_v1_beta.md",
  ];
  const ids = caminhos.map((c) => idPara("STV", c));

  assert.ok(ids[0].length <= 54, "o teto historico do ID e preservado");
  assert.ok(ids[1].length <= 54, "o segundo caso medido preserva o mesmo teto");
  for (const id of ids) {
    assert.match(id, /-e-[0-9a-f]{10}$/, "corte precisa ser visivel e depender do slug inteiro");
    assert.doesNotMatch(id, /-$/, "ID cortado nunca termina em hifen nu");
  }
  assert.notEqual(ids[0], ids[1]);
  assert.equal(idPara("STV", "curto_v1.md"), "STV-curto-v1", "ID que cabe continua byte a byte igual");
  assert.deepEqual([...idsUnicos("STV", caminhos)].map(([, id]) => id), ids);
});

test("OP-477/Z-012: dois despertares nao recebem a mesma zeladoria e o perdedor segue a fila", async (t) => {
  const base = temporaryRoot(t);
  const tarefas = path.join(base, "research", "tarefas");
  const zeladoria = path.join(base, "research", "zeladoria");
  const { criar } = require("../ferramentas/zeladoria.js");
  await createTask(tarefas, { id: "T-477", title: "trabalho depois da zeladoria", role: "agente-cientifico", objective: "consertar", instructions: "consertar", classe: "plataforma", morte: "falha se nenhum ator receber a tarefa" });
  await transitionTask(tarefas, "T-477", "contexto_pendente");
  criar({ titulo: "corrigir texto operacional de teste", alvo: "research/ferramentas/despertar.js", origem: "Z-012", raiz: zeladoria, saida: path.join(base, "fila.md") });

  const [a, b] = await Promise.all([
    despertar({ root: tarefas, ator: "zelador-a", reservar: true }),
    despertar({ root: tarefas, ator: "zelador-b", reservar: true }),
  ]);
  const ordens = [a, b].map((r) => r.ordem);
  assert.equal(ordens.filter((o) => o?.papel === "zelador").length, 1);
  const dona = ordens.find((o) => o?.papel === "zelador");
  assert.ok(dona.lease_zeladoria_token);
  assert.match(dona.como_liberar_lease, /lease\.js release/);
  assert.equal(ordens.filter((o) => o?.tarefa === "T-477").length, 1, "o perdedor cai para trabalho util");
  assert.ok([a, b].some((r) => r.recusadas.some((x) => x.id === "zeladoria" && /LOCK_BUSY/.test(x.motivo))));
});

test("OP-482: entrega JS exige interface importavel e main protegido", (t) => {
  const dir = temporaryRoot(t);
  fs.mkdirSync(path.join(dir, "bundle", "outbox"), { recursive: true });
  fs.mkdirSync(path.join(dir, "outbox", "codigo"), { recursive: true });
  fs.writeFileSync(path.join(dir, "bundle", "outbox", "MANIFESTO.md"), "---\nid: teste:outbox\ntipo_documento: operacao.manifesto_contexto\n---\n\n- resultado.md\n");
  fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), "resultado");
  const js = path.join(dir, "outbox", "codigo", "instrumento.js");
  fs.writeFileSync(js, "function medir() {}\nmain();\n");
  assert.throws(() => validateDeliveryReady(dir, "T-482"), (e) => e.code === "CODIGO_SEM_INTERFACE" && /exportar/.test(e.message));
  fs.writeFileSync(js, "function medir() {}\nmodule.exports = { medir };\nmain();\n");
  assert.throws(() => validateDeliveryReady(dir, "T-482"), (e) => e.code === "CODIGO_SEM_INTERFACE" && /require\.main/.test(e.message));
  fs.writeFileSync(js, "function medir() {}\nif (require.main === module) main();\nmodule.exports = { medir };\n");
  assert.doesNotThrow(() => validateDeliveryReady(dir, "T-482"));
});

// OP-571: o portao CODIGO_SEM_INTERFACE (OP-482 acima) roda em TODA transicao para
// `resultado_entregue`, inclusive na REENTREGA depois de `devolvida` por defeito de TEXTO —
// e ali exigia reescrever um `.js` cujo sha256 ja tinha sido publicado e verificado, contra o
// proprio comentario da linha ~203 ("o portao vale somente na ENTREGA nova"). Os tres ramos
// abaixo cobrem exatamente os tres criterios que a OP pediu, na ordem (a), (c), (b): (a) e (c)
// primeiro porque os dois barram, e reaproveitar a mesma tarefa para o caso que passa (b) por
// ultimo evita um quarto fixture so para reordenar.
test("OP-571: reentrega depois de devolvida por defeito de texto pula CODIGO_SEM_INTERFACE so para o .js byte-identico ao que a devolucao gravou", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas"), id = "T-571", dir = path.join(root, id);
  await entregar(root, id, "conserto de texto sobre codigo congelado", "exec-A", { somenteContexto: true });
  fs.mkdirSync(path.join(dir, "outbox", "codigo"), { recursive: true });
  const js = path.join(dir, "outbox", "codigo", "medir.js");
  const comInterface = "function medir() { return 1; }\nmodule.exports = { medir };\nif (require.main === module) medir();\n";
  const semInterface = "function medir() { return 1; }\nmedir();\n";

  const c = await transitionTask(root, id, "reivindicada", { claimTtlMs: 600_000, ator: "exec-A" });
  await transitionTask(root, id, "executando", { claimToken: c.claimLease.token });

  // (a) Primeira entrega: sem devolucao no historico, `codigoAnterior` fica vazio e o portao
  // roda cheio, igual antes de OP-571. Regressao negativa: nao pode deixar de barrar.
  fs.writeFileSync(js, semInterface);
  const leaseAntes698 = fs.readFileSync(path.join(dir, "lease", "lease.md"));
  const eventosAntes698 = readTask(root, id).events.length;
  for (const reason of ["teste-de-porta", "teste de porta", " TESTE DE PORTA. "]) {
    await assert.rejects(() => transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator: "exec-A", reason }), (e) => e.code === "ENTREGA_SEM_RELATO");
    assert.deepEqual(fs.readFileSync(path.join(dir, "lease", "lease.md")), leaseAntes698);
    assert.equal(readTask(root, id).events.length, eventosAntes698);
  }
  await assert.rejects(
    () => transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator: "exec-A", reason: "primeira entrega" }),
    (e) => e.code === "CODIGO_SEM_INTERFACE" && /exportar/.test(e.message),
  );
  // OP-698: falhar na entrega nao pode remover a claim que o executor ja detinha.
  assert.deepEqual(fs.readFileSync(path.join(dir, "lease", "lease.md")), leaseAntes698);
  assert.equal(readTask(root, id).events.length, eventosAntes698);
  t.diagnostic(`OP-698 ${new Date().toISOString()}: CODIGO_SEM_INTERFACE preservou lease byte a byte e ${eventosAntes698} eventos`);

  // A entrega original PRECISA ter interface para existir: e o unico jeito de a tarefa chegar
  // a `devolvida` pela rota normal, ja que o portao roda cheio em toda primeira entrega.
  fs.writeFileSync(js, comInterface);
  await transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator: "exec-A", reason: "entrega original, com interface" });
  await transitionTask(root, id, "em_revisao", { reason: "revisao", ator: "critico-B" });
  escreverParecer(raiz, id, { severidade: "maior" });
  await transitionTask(root, id, "em_conformidade", { reason: "merito julgado", ator: "critico-B" });

  // O cenario real de OP-571 (T-123) e codigo escrito ANTES do portao existir no repositorio:
  // ele chega a `devolvida` sem interface porque o portao nunca correu sobre ele. Forjar a
  // cadeia de eventos a mao para reproduzir isso testaria a fixture e nao a maquina (mesma
  // leitura do limite ja declarado no teste de T-069/T-070, logo acima nesta suite). O proxy
  // fiel e escrever direto o BYTE que a devolucao vai congelar: e exatamente esse byte, e nao
  // a historia de como chegou ali, que o portao da reentrega tem de comparar.
  fs.writeFileSync(js, semInterface);
  const devolucao = await transitionTask(root, id, "devolvida", { reason: "defeito de texto: total errado em resultado.md", ator: "integrador-C" });
  assert.match(devolucao.event.payload.outbox_codigo_sha256, /medir\.js=[0-9a-f]{64}/);
  // Sobrevive ao round-trip pelo disco -- mesma exigencia que `outbox_markdown_sha256` (OP-471)
  // ja tem: campo fora da allowlist de `eventFromFile` faz a cadeia responder Hash invalido.
  assert.equal(readTask(root, id).events.at(-1).payload.outbox_codigo_sha256, devolucao.event.payload.outbox_codigo_sha256);

  const t1 = await transitionTask(root, id, "reivindicada", { reason: "retomando", ator: "exec-A", claimTtlMs: 600_000 });
  await transitionTask(root, id, "executando", { claimToken: t1.claimLease.token });

  // (c) Reentrega com o .js MODIFICADO desde a devolucao continua exigindo interface: o sha256
  // mudou, entao nao ha isencao — nem CODIGO_SEM_INTERFACE nem DEVOLUCAO_SEM_CONSERTO podem
  // ficar de fora so porque a tarefa ja foi devolvida uma vez.
  fs.writeFileSync(js, "function medir() { return 2; }\nmedir();\n");
  await assert.rejects(
    () => transitionTask(root, id, "resultado_entregue", { reason: "reentrega com .js modificado e ainda sem interface", claimToken: t1.claimLease.token, ator: "exec-A" }),
    (e) => e.code === "CODIGO_SEM_INTERFACE" && /exportar/.test(e.message),
  );

  // (b) Reentrega que so conserta o defeito de texto, com o `.js` BYTE-IDENTICO ao que a
  // devolucao gravou (ainda sem interface): o portao pula ESTE arquivo, porque ele ja passou
  // pela devolucao com este sha256 e reescreve-lo so para satisfazer a interface destruiria um
  // sha256 ja publicado (papel 9.1). O conserto real fica em `resultado.md`, nao no `.js`.
  fs.writeFileSync(js, semInterface);
  fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), "resultado com o total corrigido");
  await transitionTask(root, id, "resultado_entregue", { reason: "reentrega: so o texto foi consertado", claimToken: t1.claimLease.token, ator: "exec-A" });
  assert.equal(readTask(root, id).state.status, "resultado_entregue");
  assert.equal(hashFile(js), sha256(Buffer.from(semInterface)), "o .js sem interface saiu intocado da reentrega");
});

// OP-716 (T-194): a isencao de OP-571 acima so conhecia a fotografia gravada em `devolvida`.
// Tarefa que volta a `executando` por BLOQUEIO (caso real: T-092, `em_conformidade -> bloqueada
// -> contexto_pendente`) nao passa por `devolvida`, e o portao rodava cheio sobre `.js` que a
// propria tarefa ja tinha entregue e pinado por sha256. A fotografia de referencia passa a ser
// tambem a do ULTIMO `resultado_entregue`, gravada agora nesse evento. Ordem das asercoes: as que
// barram primeiro, e a que passa por ultimo -- rodado contra `tarefas.js` sem o conserto, o teste
// cai exatamente na reentrega byte-identica, com CODIGO_SEM_INTERFACE.
test("OP-716: reentrega que volta por bloqueada pula CODIGO_SEM_INTERFACE so para o .js byte-identico ao do ultimo resultado_entregue", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas"), id = "T-716", dir = path.join(root, id);
  await entregar(root, id, "reentrega depois de bloqueio sobre codigo congelado", "exec-A", { somenteContexto: true });
  fs.mkdirSync(path.join(dir, "outbox", "codigo"), { recursive: true });
  const js = path.join(dir, "outbox", "codigo", "medir.js");
  const novo = path.join(dir, "outbox", "codigo", "novo.js");
  const comInterface = "function medir() { return 1; }\nmodule.exports = { medir };\nif (require.main === module) medir();\n";
  const semInterface = "function medir() { return 1; }\nmedir();\n";
  const resultado = path.join(dir, "outbox", "resultado.md");

  const c = await transitionTask(root, id, "reivindicada", { claimTtlMs: 600_000, ator: "exec-A" });
  await transitionTask(root, id, "executando", { claimToken: c.claimLease.token });

  // (1) Primeira entrega: nao ha `resultado_entregue` anterior, entao nao ha fotografia e o
  // portao roda cheio. Regressao negativa: o conserto nao pode abrir a primeira entrega.
  fs.writeFileSync(js, semInterface);
  await assert.rejects(
    () => transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator: "exec-A", reason: "primeira entrega sem interface" }),
    (e) => e.code === "CODIGO_SEM_INTERFACE" && /exportar/.test(e.message),
  );

  // A rota ate um `resultado_entregue` com `.js` sem interface e a mesma de OP-571: entrega com
  // interface, e o byte historico escrito antes de `devolvida` (proxy do codigo anterior ao
  // portao, justificado no teste de OP-571). A reentrega depois da devolucao e o
  // `resultado_entregue` cuja fotografia a volta por bloqueio vai precisar.
  fs.writeFileSync(js, comInterface);
  await transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator: "exec-A", reason: "entrega original, com interface" });
  await transitionTask(root, id, "em_revisao", { reason: "revisao", ator: "critico-B" });
  escreverParecer(raiz, id, { severidade: "maior" });
  await transitionTask(root, id, "em_conformidade", { reason: "merito julgado", ator: "critico-B" });
  fs.writeFileSync(js, semInterface);
  await transitionTask(root, id, "devolvida", { reason: "defeito de texto: total errado em resultado.md", ator: "integrador-C" });
  const t1 = await transitionTask(root, id, "reivindicada", { reason: "retomando", ator: "exec-A", claimTtlMs: 600_000 });
  await transitionTask(root, id, "executando", { claimToken: t1.claimLease.token });
  fs.writeFileSync(resultado, "resultado com o total corrigido");
  await transitionTask(root, id, "resultado_entregue", { reason: "reentrega: so o texto foi consertado", claimToken: t1.claimLease.token, ator: "exec-A" });

  // A volta por BLOQUEIO, e nao por `devolvida` -- o caminho que OP-571 deixou de fora.
  await transitionTask(root, id, "em_revisao", { reason: "segunda revisao", ator: "critico-B" });
  await transitionTask(root, id, "bloqueada", { reason: "rito sem ator elegivel", ator: "critico-B", oportunidade: "OP-716" });
  await transitionTask(root, id, "contexto_pendente", { reason: "bloqueio caiu", ator: "diretor-D" });
  await transitionTask(root, id, "montando_contexto", { ator: "exec-A" });
  await transitionTask(root, id, "contexto_pronto", { ator: "exec-A" });
  const t2 = await transitionTask(root, id, "reivindicada", { reason: "retomando depois do bloqueio", ator: "exec-A", claimTtlMs: 600_000 });
  await transitionTask(root, id, "executando", { claimToken: t2.claimLease.token });
  fs.writeFileSync(resultado, "resultado da terceira volta");

  // (3, sonda) Primeiro o caso que o conserto abre, por --dry-run (que exerce o mesmo portao sem
  // gravar): e AQUI que `tarefas.js` sem o conserto cai, com CODIGO_SEM_INTERFACE em medir.js.
  fs.writeFileSync(js, semInterface);
  const sonda = await transitionTask(root, id, "resultado_entregue", { reason: "sonda da reentrega byte-identica", claimToken: t2.claimLease.token, ator: "exec-A", dryRun: true });
  assert.equal(sonda.ok, true);

  // (2a) `.js` ALTERADO desde o ultimo `resultado_entregue`: o sha256 nao bate, nao ha isencao.
  fs.writeFileSync(js, "function medir() { return 2; }\nmedir();\n");
  await assert.rejects(
    () => transitionTask(root, id, "resultado_entregue", { reason: "reentrega com .js alterado", claimToken: t2.claimLease.token, ator: "exec-A" }),
    (e) => e.code === "CODIGO_SEM_INTERFACE" && /medir\.js/.test(e.message),
  );
  // (2b) `.js` NOVO, que nenhum `resultado_entregue` desta tarefa fotografou: portao cheio.
  fs.writeFileSync(js, semInterface);
  fs.writeFileSync(novo, "function outro() {}\noutro();\n");
  await assert.rejects(
    () => transitionTask(root, id, "resultado_entregue", { reason: "reentrega com .js novo sem interface", claimToken: t2.claimLease.token, ator: "exec-A" }),
    (e) => e.code === "CODIGO_SEM_INTERFACE" && /novo\.js/.test(e.message),
  );
  fs.unlinkSync(novo);

  // (3) O `.js` BYTE-IDENTICO ao do ultimo `resultado_entregue` passa sem ser reescrito.
  const entrega = await transitionTask(root, id, "resultado_entregue", { reason: "reentrega depois do bloqueio, .js intocado", claimToken: t2.claimLease.token, ator: "exec-A" });
  assert.equal(readTask(root, id).state.status, "resultado_entregue");
  assert.equal(hashFile(js), sha256(Buffer.from(semInterface)), "o .js sem interface saiu intocado da reentrega");
  // A fotografia e gravada no proprio `resultado_entregue` e sobrevive ao round-trip pelo disco.
  assert.equal(entrega.event.payload.outbox_codigo_sha256, `medir.js=${sha256(Buffer.from(semInterface))}`);
  assert.equal(readTask(root, id).events.at(-1).payload.outbox_codigo_sha256, entrega.event.payload.outbox_codigo_sha256);
});

// OP-773 / OP-798 (T-210): a fotografia de OP-716 e PROSPECTIVA. Cadeia cujo ultimo
// `resultado_entregue` foi gravado antes dela (casos reais: T-092 evento 000010, T-066 evento
// 000015) nao tem `outbox_codigo_sha256` em evento nenhum, e a volta por bloqueio caia no portao
// cheio sobre `.js` que a propria tarefa ja tinha publicado. A referencia passa a ser derivada dos
// blobs de `outbox/codigo/*.js` no commit git que ACRESCENTOU o arquivo desse evento.
//
// Como a fixture chega a um `resultado_entregue` SEM fotografia sem forjar a cadeia: a entrega e
// feita pela maquina de hoje com `outbox/codigo` AUSENTE -- o escritor omite a chave quando nao ha
// `.js` (comentario de `outboxCodigoSha256` em tarefas.js), entao o evento nasce sem ela e o hash
// encadeado e o que `transitionTask` calculou. O `.js` sem interface e escrito DEPOIS do evento e
// ANTES do commit: o commit que acrescenta o evento carrega o blob, que e o que a cadeia antiga
// tem no git. O que o proxy NAO reproduz: a ordem evento/arquivo dentro do commit (na cadeia
// antiga o `.js` existia antes do evento); o portao so compara bytes do disco com o blob, e essa
// ordem nao entra na comparacao.
//
// Ordem das assercoes: a sonda que o conserto abre vem primeiro -- rodado contra `tarefas.js` sem
// o conserto, o teste cai nela, com CODIGO_SEM_INTERFACE em medir.js. Depois as negativas.
test("OP-773: reentrega de cadeia sem fotografia outbox_codigo_sha256 deriva a referencia do blob git do commit do ultimo resultado_entregue, e falha fechada fora dele", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas"), id = "T-773", dir = path.join(root, id);
  const git = (...args) => {
    const r = spawnSync("git", ["-c", "user.name=fixture", "-c", "user.email=fixture@example.invalid", "-c", "commit.gpgsign=false", "-c", "core.autocrlf=false", "-c", "core.hooksPath=.git/sem-ganchos", ...args], { cwd: raiz, encoding: "utf8", windowsHide: true });
    assert.equal(r.status, 0, `git ${args.join(" ")}: ${r.stderr}`);
    return r.stdout;
  };
  git("init", "-q");
  await entregar(root, id, "reentrega de cadeia anterior a fotografia", "exec-A", { somenteContexto: true });
  const js = path.join(dir, "outbox", "codigo", "medir.js");
  const novo = path.join(dir, "outbox", "codigo", "novo.js");
  const semInterface = "function medir() { return 1; }\nmedir();\n";
  const resultado = path.join(dir, "outbox", "resultado.md");

  const c = await transitionTask(root, id, "reivindicada", { claimTtlMs: 600_000, ator: "exec-A" });
  await transitionTask(root, id, "executando", { claimToken: c.claimLease.token });
  const primeira = await transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator: "exec-A", reason: "entrega sem outbox/codigo: o evento nasce sem fotografia" });
  assert.equal(primeira.event.payload.outbox_codigo_sha256, undefined, "a fixture precisa de um resultado_entregue SEM fotografia");
  fs.mkdirSync(path.dirname(js), { recursive: true });
  fs.writeFileSync(js, semInterface);
  git("add", "-A");
  git("commit", "-q", "-m", "commit que acrescenta o evento de resultado_entregue e o .js publicado");

  // A volta por BLOQUEIO, como T-092 e T-066.
  await transitionTask(root, id, "em_revisao", { reason: "revisao", ator: "critico-B" });
  await transitionTask(root, id, "bloqueada", { reason: "rito sem ator elegivel", ator: "critico-B", oportunidade: "OP-773" });
  await transitionTask(root, id, "contexto_pendente", { reason: "bloqueio caiu", ator: "diretor-D" });
  await transitionTask(root, id, "montando_contexto", { ator: "exec-A" });
  await transitionTask(root, id, "contexto_pronto", { ator: "exec-A" });
  const t2 = await transitionTask(root, id, "reivindicada", { reason: "retomando depois do bloqueio", ator: "exec-A", claimTtlMs: 600_000 });
  await transitionTask(root, id, "executando", { claimToken: t2.claimLease.token });
  fs.writeFileSync(resultado, "resultado da segunda volta");
  assert.equal(readTask(root, id).events.some((e) => e.payload.outbox_codigo_sha256), false, "nenhum evento da cadeia grava fotografia");
  const entregarDeNovo = (reason, extra = {}) => transitionTask(root, id, "resultado_entregue", { reason, claimToken: t2.claimLease.token, ator: "exec-A", ...extra });

  // (sonda) `.js` byte-identico ao blob do commit do evento: o portao pula ESTE arquivo.
  const sonda = await entregarDeNovo("sonda da reentrega byte-identica ao blob do commit", { dryRun: true });
  assert.equal(sonda.ok, true);
  assert.equal(fotografiaDeReferencia(readTask(root, id).events, null), `medir.js=${sha256(Buffer.from(semInterface))}`);

  // (negativa 1) `.js` sem interface que NAO estava no commit do evento -- nem solto no disco,
  // nem acrescentado por um commit posterior: so o commit que acrescentou o evento conta.
  fs.writeFileSync(novo, "function outro() {}\noutro();\n");
  await assert.rejects(() => entregarDeNovo("reentrega com .js novo, fora do git"), (e) => e.code === "CODIGO_SEM_INTERFACE" && /novo\.js/.test(e.message));
  git("add", "-A");
  git("commit", "-q", "-m", "commit posterior com .js novo");
  await assert.rejects(() => entregarDeNovo("reentrega com .js novo, de commit posterior"), (e) => e.code === "CODIGO_SEM_INTERFACE" && /novo\.js/.test(e.message));
  fs.unlinkSync(novo);

  // (negativa 2) `.js` do commit com um byte alterado no disco: o sha256 nao bate, sem isencao.
  fs.writeFileSync(js, semInterface.replace("return 1", "return 2"));
  await assert.rejects(() => entregarDeNovo("reentrega com um byte alterado"), (e) => e.code === "CODIGO_SEM_INTERFACE" && /medir\.js/.test(e.message));
  fs.writeFileSync(js, semInterface);

  // (negativa 3) raiz que nao e repositorio git: falha FECHADA -- referencia vazia e portao cheio,
  // com o mesmo `.js` byte-identico que a sonda aceitou. O `.git` e afastado e devolvido.
  fs.renameSync(path.join(raiz, ".git"), path.join(raiz, ".git-afastado"));
  try {
    assert.equal(fotografiaDeReferencia(readTask(root, id).events, null), "");
    await assert.rejects(() => entregarDeNovo("reentrega em raiz sem git"), (e) => e.code === "CODIGO_SEM_INTERFACE" && /medir\.js/.test(e.message));
  } finally {
    fs.renameSync(path.join(raiz, ".git-afastado"), path.join(raiz, ".git"));
  }

  // A reentrega de verdade passa sem reescrever o `.js`, e grava a fotografia de OP-716: a volta
  // seguinte desta cadeia ja nao depende do git.
  const entrega = await entregarDeNovo("reentrega depois do bloqueio, .js intocado");
  assert.equal(readTask(root, id).state.status, "resultado_entregue");
  assert.equal(hashFile(js), sha256(Buffer.from(semInterface)), "o .js sem interface saiu intocado da reentrega");
  assert.equal(entrega.event.payload.outbox_codigo_sha256, `medir.js=${sha256(Buffer.from(semInterface))}`);
});

test("intencao de recorte do inventario viaja no cabecalho, e a preparacao nao recorta", () => {
  const { prepararUm } = require("../ferramentas/preparar-linhagem.js");
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-recorte-"));
  try {
    const origem = path.join(raiz, "origem.md");
    fs.writeFileSync(origem, "# Log\n\n## O que NAO fazer\n\nLicao cara.\n\n## Andaime\n\nRito.\n");
    const rel = path.relative(PROJECT_ROOT, origem).split(path.sep).join("/");
    const motivo = "apenas a secao 'O que NAO fazer' (licoes com custo real) deve migrar; o resto e andaime.";

    const r = prepararUm("TST", rel, "sintese.nota_tecnica", raiz, "2026-08-14", "TST-origem", "arquiteto", motivo);
    const texto = fs.readFileSync(r.destino || path.join(raiz, "TST-origem.md"), "utf8");

    // A intencao aparece, citada e nao executada.
    assert.match(texto, /o inventario pediu recorte, e a preparacao NAO recorta/);
    assert.ok(texto.includes(motivo), "o motivo sai verbatim");
    // E o corpo continua sendo o original INTEIRO: a invariante `dest.endsWith(orig)` e o que
    // torna a transcricao verificavel, e recortar aqui trocaria transcricao por edicao.
    assert.ok(texto.endsWith(fs.readFileSync(origem, "utf8")), "corpo verbatim, sem corte");
    assert.match(texto, /## Andaime/, "a secao que o inventario queria fora continua la");

    // Motivo sem instrucao de recorte nao suja o cabecalho de ninguem.
    const r2 = prepararUm("TST", rel, "sintese.nota_tecnica", raiz, "2026-08-14", "TST-origem-2", "arquiteto", "documento central do lab, parte da cadeia empirica");
    assert.doesNotMatch(fs.readFileSync(r2.destino || path.join(raiz, "TST-origem-2.md"), "utf8"), /pediu recorte/);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("a transcricao nao afirma ausencia: a negativa fala da varredura, nao do original", () => {
  const { prepararUm, transcrever } = require("../ferramentas/preparar-linhagem.js");
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-negativa-"));
  try {
    // Rotulo depois de TRAVESSAO, na primeira linha — a forma que `OP-092` mediu em T-041:
    // `# Auditoria de Tautologia do dataset W3 (c6) — status_global: PASSOU`.
    assert.deepEqual(
      transcrever("# Auditoria de Tautologia do dataset W3 (c6) — status_global: PASSOU"),
      ["status_global: PASSOU"],
    );
    // Sufixo no rotulo: `status_global` e o mesmo rotulo, e o padrao exigia dois-pontos colados.
    assert.deepEqual(transcrever("status_final: APROVADO"), ["status_final: APROVADO"]);
    assert.deepEqual(transcrever("# Nota — Nível: R1 exploratório"), ["Nível: R1 exploratório"]);

    // E a mudanca que vale para a CLASSE: quando nada e reconhecido, o cabecalho relata a
    // VARREDURA. Antes ele afirmava "o original declara: nada sobre status ou rigor" — uma
    // asercao sobre o documento tirada de uma lista de padroes, que mentiu uma vez por
    // formato (OP-039, OP-042/045/049, OP-092) e continua falsa para prosa (OP-080).
    const origem = path.join(raiz, "origem.md");
    fs.writeFileSync(origem, "# So prosa\n\nO metodo e exploratorio e nao pretende rigor formal.\n");
    const rel = path.relative(PROJECT_ROOT, origem).split(path.sep).join("/");
    const r = prepararUm("NEG", rel, "sintese.nota_tecnica", raiz, "2026-08-15", "NEG-x", "arquiteto");
    const texto = fs.readFileSync(r.destino || path.join(raiz, "NEG-x.md"), "utf8");

    assert.match(texto, /nenhum rotulo de status ou rigor reconhecido/);
    assert.doesNotMatch(texto, /o original declara:\*\* nada sobre/);
    assert.ok(texto.endsWith(fs.readFileSync(origem, "utf8")), "corpo segue verbatim");
    const papel = fs.readFileSync(path.join(PROJECT_ROOT, "research", "governanca", "papeis", "agente-cientifico.md"), "utf8");
    assert.match(papel, /Critério de aceitação manda \*\*medir\*\*, nunca concordar/);
    assert.match(papel, /confira se há\s+declaração em prosa não reconhecida/);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-073: preparacao torna lastro nao-Markdown perdido explicitamente visivel", (t) => {
  const { prepararUm } = require("../ferramentas/preparar-linhagem.js");
  const raiz = temporaryRoot(t), origem = path.join(raiz, "origem.md"), destino = path.join(raiz, "outbox");
  fs.mkdirSync(destino, { recursive: true });
  fs.writeFileSync(origem, "# Medicao\n\nValores produzidos por um script.\n", "utf8");
  const rel = path.relative(PROJECT_ROOT, origem).split(path.sep).join("/");
  const lastro = [{ caminho_historico: "legacy/lab/gerador.py", estado: "nao_preservado", funcao: "gera a tabela" }];
  const r = prepararUm("LST", rel, "sintese.nota_tecnica", destino, "2026-08-30", "LST-medicao", "agente-cientifico", "medicao", lastro);
  const texto = fs.readFileSync(path.join(destino, "LST-medicao.md"), "utf8");
  assert.equal(r.lastros.length, 1);
  assert.match(texto, /lastro não-Markdown declarado pelo inventário/);
  assert.match(texto, /legacy\/lab\/gerador\.py.*`nao_preservado`.*gera a tabela/);
  prepararUm("LST", rel, "sintese.nota_tecnica", destino, "2026-08-30", "LST-sem-lista", "agente-cientifico", "medicao");
  assert.match(fs.readFileSync(path.join(destino, "LST-sem-lista.md"), "utf8"), /lastro não-Markdown não aferido.*não significa/s);
  assert.throws(() => prepararUm("LST", rel, "sintese.nota_tecnica", destino, "2026-08-30", "LST-invalido", "agente-cientifico", "medicao", [{ caminho_historico: "x.py", estado: "sumiu" }]), /exige caminho_historico, estado e funcao|estado invalido/);
});

test("historico: a data tem padrao e o escape de barra nao reinicia a numeracao", () => {
  const { createHistory, appendHistory } = require("../ferramentas/historico.js");
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-historico-"));
  try {
    const alvo = path.join(raiz, "x.md");
    fs.writeFileSync(alvo, "---\nid: x\n---\n\n# x\n");

    // Nenhuma chamada passa `data`: era assim que 48 arquivos do acervo ganharam a string
    // literal `undefined` na coluna de data de um ledger append-only, invisiveis para a
    // medicao de vazao, que exige \d{4}-\d{2}-\d{2} (OP-069, OP-084).
    createHistory(alvo, { motivo: "titulo com | barra vertical", papel: "arquiteto", origem: "teste" });
    appendHistory(alvo, { motivo: "segunda", papel: "arquiteto", origem: "teste", tipo: "correcao" });
    // `escapeCell` grava `\|`; partir em barra crua quebrava a linha em 9 celulas, ela deixava
    // de ser contada, e a numeracao REINICIAVA gravando um numero ja usado (OP-078).
    appendHistory(alvo, { motivo: "terceira | tambem com barra", papel: "arquiteto", origem: "teste", tipo: "correcao" });
    appendHistory(alvo, { motivo: "quarta", papel: "arquiteto", origem: "teste", tipo: "correcao" });

    const texto = fs.readFileSync(path.join(raiz, "x.log.md"), "utf8");
    const linhas = texto.split(/\r?\n/).filter((l) => /^\| \d/.test(l));
    const numeros = linhas.map((l) => l.split("|")[1].trim());

    assert.deepEqual(numeros, ["1", "2", "3", "4"], "numeracao append-only nao pode reiniciar");
    assert.doesNotMatch(texto, /undefined/, "data omitida tem de cair no padrao, nao virar 'undefined'");
    for (const l of linhas) assert.match(l, /\| \d{4}-\d{2}-\d{2} \|/, "a data precisa casar o formato que retrospectiva.js exige");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

// OP-077 (medido em T-037, 2026-08-15): `em_conformidade` so oferecia os tres terminais, e o
// papel `revisor-integrador` (revisor-integrador.md §3 e §7, e FLUXO.md §5) declara uma
// terceira saida — devolver por defeito formal — que nao tinha aresta. Reproduzido ANTES do
// conserto com `node repro-antes.js` fora do repo: `em_conformidade -> resultado_entregue`
// dava INVALID_TRANSITION. Este teste cobre a aresta nova e as duas guardas que a tornam
// segura: motivo obrigatorio, e o executor da entrega original nao pode se autodevolver
// fingindo ser o integrador (a checagem de separacao que a entrada NORMAL em
// `resultado_entregue` pula, porque ali `ator` e sempre o proprio executor).
test("OP-077: em_conformidade devolve por defeito formal, com motivo e sem autodevolucao do executor", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op077-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-977", "Tarefa de teste da devolucao formal", "exec-977");
    await transitionTask(root, "T-977", "em_revisao", { reason: "revisao", ator: "critico-977" });
    escreverParecer(raiz, "T-977", { severidade: "maior" }); // nao bloqueante: merito passa
    // Quem FECHA o degrau de merito e o critico, nao o integrador. A fixture dizia
    // `integrador-977` aqui e passava, e essa passagem era o proprio defeito de OP-219: o
    // ator afirmava "merito julgado" e depois julgava o rito da mesma tarefa — quorum de um
    // com dois nomes. Corrigida a fixture, o teste volta a medir o que promete.
    await transitionTask(root, "T-977", "em_conformidade", { reason: "merito julgado", ator: "critico-977" });

    // T-070 trocou o destino da devolucao: era `resultado_entregue` (a aresta original de
    // OP-077), e virou `devolvida`. O motivo da troca esta em `tarefas.js`: reentrar em
    // `resultado_entregue` punha a tarefa, no instante seguinte a devolucao, no estado que o
    // despertar serve ao `revisor-critico` — julgamento de uma entrega que ninguem consertou.
    // A aresta antiga foi REMOVIDA de `NEXT`, entao a asercao abaixo mudou de alvo junto: o
    // que este teste afere (motivo obrigatorio, sem autodevolucao, segunda volta fecha com
    // atores validos) continua identico, e so o nome do estado intermediario mudou.
    await assert.rejects(
      () => transitionTask(root, "T-977", "resultado_entregue", { reason: "rota velha", ator: "integrador-977" }),
      (e) => e.code === "INVALID_TRANSITION",
    );

    // Sem a aresta, isto era INVALID_TRANSITION. Com ela, falta o motivo primeiro.
    await assert.rejects(
      () => transitionTask(root, "T-977", "devolvida", { ator: "integrador-977" }),
      (e) => e.code === "REASON_REQUIRED",
    );

    // O executor original nao pode se passar por integrador e devolver a propria entrega.
    await assert.rejects(
      () => transitionTask(root, "T-977", "devolvida", { reason: "tentando se autodevolver", ator: "exec-977" }),
      (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
    );

    // Devolucao legitima pelo integrador.
    await transitionTask(root, "T-977", "devolvida", { reason: "defeito formal: 9/2 na outbox, correto e 11/4", ator: "integrador-977" });
    assert.equal(readTask(root, "T-977").state.status, "devolvida");

    // O executor conserta o defeito formal que foi nomeado na devolucao. Esta linha nao
    // existia: a fixture reentrava no julgamento com a outbox byte-identica, que era o
    // caminho que a maquina permitia e que OP-155 mede como defeito. O que este teste afere
    // e SEPARACAO DE ATORES, e o conserto ausente era acidente da fixture, nao a medicao.
    fs.writeFileSync(path.join(root, "T-977", "outbox", "resultado.md"), "resultado, com 11/4 no lugar de 9/2");

    // A volta do conserto e degrau de TRABALHO, e o executor original a percorre inteira:
    // `devolvida -> reivindicada -> executando -> resultado_entregue`. Consertar o defeito
    // formal que o integrador nomeou nao e julgar a propria entrega, e a excecao de
    // separacao em `exigirSeparacao` existe exatamente para isso.
    const reconserto = await transitionTask(root, "T-977", "reivindicada", { reason: "retomando para consertar o formal", ator: "exec-977", claimTtlMs: 600_000 });
    await transitionTask(root, "T-977", "executando", { claimToken: reconserto.claimLease.token });
    await transitionTask(root, "T-977", "resultado_entregue", { reason: "formal corrigido", claimToken: reconserto.claimLease.token, ator: "exec-977" });

    // Peca 1 de OP-111 e OP-169: quem devolveu como INTEGRADOR nao pode ser o CRITICO da
    // volta seguinte.
    // `DESPERTAR.md` secao 1 ja dizia isso e nenhuma linha guardava; medido em T-040, T-050 e
    // T-062, onde os tres atores servidos pararam a mao e bloquearam a tarefa.
    await assert.rejects(
      () => transitionTask(root, "T-977", "em_revisao", { reason: "julgando o conserto que eu mesmo exigi", ator: "integrador-977" }),
      (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
    );

    // Criterio de morte de OP-077: a segunda volta fecha com atores validos, sem
    // QUORUM_INSUFICIENTE nem SEPARACAO_VIOLADA, com parecer da nova entrega (OP-583).
    await transitionTask(root, "T-977", "em_revisao", { reason: "segunda revisao, formal corrigido", ator: "critico-977-b" });
    escreverParecer(raiz, "T-977", { ator: "critico-977-b" });
    await transitionTask(root, "T-977", "em_conformidade", { reason: "merito ja julgado, formal ok agora", ator: "integrador-977-b" });
    await transitionTask(root, "T-977", "concluida", { reason: "rito e merito atestados", ator: "fechador-977" });
    assert.equal(readTask(root, "T-977").state.status, "concluida");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

// Peca 1 de OP-111, e criterio de morte de OP-169: depois de uma devolucao consertada, a cadeia de
// julgamento reabre e a fila escolhe critico e integrador DE NOVO — e nada lembrava quem
// tinha devolvido. `DESPERTAR.md` secao 1 ("o critico nunca coincide com o integrador")
// existia so em prosa. Medido em T-040, T-050 e T-062: tres atores distintos receberam a
// ordem de `revisor-critico` da entrega que eles mesmos tinham devolvido como integradores,
// e nas tres a separacao so se manteve porque o agente parou a mao e bloqueou a tarefa.
//
// A guarda mora em dois lugares pela mesma razao dos filtros vizinhos: `selecionar` recusa
// para nao gastar a rodada inteira, e `exigirSeparacao` recusa para que a regra nao dependa
// de quem serviu a ordem.
test("o integrador que devolveu nao vira o critico da volta seguinte, nem servido nem transicionado", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-t071-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    const { selecionar } = require("../ferramentas/despertar.js");

    await entregar(root, "T-971", "Devolucao e volta seguinte", "exec-971");
    await transitionTask(root, "T-971", "em_revisao", { reason: "primeira revisao", ator: "critico-971" });
    escreverParecer(raiz, "T-971", { severidade: "maior", estado: "resolvida" });
    await transitionTask(root, "T-971", "em_conformidade", { reason: "merito julgado", ator: "critico-971" });
    await transitionTask(root, "T-971", "devolvida", { reason: "defeito formal: a secao 4 cita fonte que nao existe", ator: "integrador-971" });

    // O conserto, pelo executor original, ate a reentrega. A tarefa volta a `resultado_entregue`,
    // que e a faixa do `revisor-critico`.
    const t = await transitionTask(root, "T-971", "reivindicada", { reason: "retomando o conserto", ator: "exec-971", claimTtlMs: 600_000 });
    await transitionTask(root, "T-971", "executando", { claimToken: t.claimLease.token });
    fs.writeFileSync(path.join(root, "T-971", "outbox", "resultado.md"), "resultado, agora com a fonte da secao 4");
    await transitionTask(root, "T-971", "resultado_entregue", { reason: "formal consertado", claimToken: t.claimLease.token, ator: "exec-971" });

    // O campo que faltava a OP-111 nao e novo: `ator_devolucao` (T-070) ja grava quem julgou
    // o rito, porque `devolvida` e a unica saida VIVA de `em_conformidade` para estado nao
    // terminal. O que faltava era le-lo.
    const [projetada] = listTasks(root).filter((x) => x.id === "T-971");
    // OP-220: conjunto, nao singular -- o campo lembra de TODAS as voltas.
    assert.deepEqual(projetada.ator_devolucao, ["integrador-971"]);

    // 1. A fila nao serve a ordem a quem devolveu — e diz por que, em vez de silenciar.
    const paraIntegrador = selecionar(root, "integrador-971");
    assert.notEqual(paraIntegrador.ordem?.tarefa, "T-971");
    const recusa = paraIntegrador.recusadas.find((r) => r.id === "T-971");
    assert.ok(recusa, "T-971 tem de aparecer em recusadas: recusar em silencio esconde a fila");
    assert.match(recusa.motivo, /devolveu esta tarefa por defeito formal/);

    // 2. E a fila continua servindo a MESMA tarefa a um ator elegivel: a guarda separa
    // atores, nao congela a tarefa. Sem esta asercao, um filtro que recusasse todo mundo
    // passaria no item 1.
    const paraTerceiro = selecionar(root, "critico-971-b");
    assert.equal(paraTerceiro.ordem.tarefa, "T-971");
    assert.equal(paraTerceiro.ordem.papel, "revisor-critico");

    // 3. A regra nao depende de quem serviu a ordem: a transicao tambem recusa.
    await assert.rejects(
      () => transitionTask(root, "T-971", "em_revisao", { reason: "julgando o conserto que eu mesmo exigi", ator: "integrador-971" }),
      (e) => {
        assert.equal(e.code, "SEPARACAO_VIOLADA");
        assert.match(e.message, /critico nunca coincide com o integrador/);
        return true;
      },
    );

    // 4. O executor continua barrado pelo motivo de sempre, e o terceiro ator passa.
    await assert.rejects(
      () => transitionTask(root, "T-971", "em_revisao", { reason: "auto-revisao", ator: "exec-971" }),
      (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
    );
    await transitionTask(root, "T-971", "em_revisao", { reason: "segunda revisao, por ator distinto", ator: "critico-971-b" });
    assert.equal(readTask(root, "T-971").state.status, "em_revisao");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

// OP-219 (medido em T-069): o merito tem DOIS degraus e a exclusao lia so o primeiro. Quem
// entra em `em_revisao` abre o parecer; quem fecha `em_revisao -> em_conformidade` afirma que
// o merito esta julgado — e quando os dois nao coincidem, o segundo carimbava o veredito sem
// que porta nenhuma o registrasse como critico, e seguia elegivel a receber a ordem de
// `concluida` da mesma tarefa. Um ator, os dois eixos, quorum de um.
test("quem FECHA o degrau de merito tambem e critico: nao integra nem devolve a mesma tarefa", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op219-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    const { selecionar } = require("../ferramentas/despertar.js");

    await entregar(root, "T-972", "Merito aberto e fechado por atores diferentes", "exec-972");
    await transitionTask(root, "T-972", "em_revisao", { reason: "abre o parecer", ator: "critico-abre" });
    escreverParecer(raiz, "T-972", { severidade: "menor" });
    await transitionTask(root, "T-972", "em_conformidade", { reason: "merito julgado", ator: "critico-fecha" });

    // A projecao grava os dois, porque a exclusao precisa dos dois.
    const [projetada] = listTasks(root).filter((x) => x.id === "T-972");
    assert.deepEqual(projetada.ator_revisao, ["critico-abre"]);  // OP-220: conjunto
    assert.deepEqual(projetada.ator_merito, ["critico-fecha"]);

    // Quem ABRIU continua barrado, como sempre esteve.
    await assert.rejects(
      () => transitionTask(root, "T-972", "concluida", { reason: "rito atestado", ator: "critico-abre" }),
      (e) => e.code === "QUORUM_INSUFICIENTE",
    );

    // Quem FECHOU passava. Era o defeito: ele acabou de afirmar que o merito esta julgado.
    await assert.rejects(
      () => transitionTask(root, "T-972", "concluida", { reason: "rito atestado por quem fechou o merito", ator: "critico-fecha" }),
      (e) => {
        assert.equal(e.code, "QUORUM_INSUFICIENTE");
        assert.match(e.message, /abriu ou fechou o degrau em_revisao/);
        return true;
      },
    );

    // E a mesma exclusao vale para devolver por defeito formal, que tambem e juizo de rito.
    await assert.rejects(
      () => transitionTask(root, "T-972", "devolvida", { reason: "defeito formal visto por quem fechou o merito", ator: "critico-fecha" }),
      (e) => e.code === "QUORUM_INSUFICIENTE",
    );

    // A fila nao gasta a rodada para estourar na transicao: recusa antes, e nomeia o motivo.
    const paraFechador = selecionar(root, "critico-fecha");
    assert.notEqual(paraFechador.ordem?.tarefa, "T-972");
    const recusa = paraFechador.recusadas.find((r) => r.id === "T-972");
    assert.ok(recusa, "T-972 tem de aparecer em recusadas");
    assert.match(recusa.motivo, /julgou o merito desta tarefa/);

    // E o terceiro ator fecha, que e o ponto: a guarda separa atores, nao congela a tarefa.
    const paraTerceiro = selecionar(root, "integrador-972");
    assert.equal(paraTerceiro.ordem.tarefa, "T-972");
    assert.equal(paraTerceiro.ordem.papel, "revisor-integrador");
    await transitionTask(root, "T-972", "concluida", { reason: "rito atestado por terceiro ator", ator: "integrador-972" });
    assert.equal(readTask(root, "T-972").state.status, "concluida");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

// OP-081 (medido em T-038, 2026-08-15): `em_revisao` nao estava em `BLOQUEAVEIS`, entao um
// parecer bloqueante do revisor-critico prendia a tarefa no topo da fila do despertar sem
// saida legal — `DESPERTAR.md` §5 ja prescrevia 'bloqueada' antes de a maquina a aceitar.
// Reproduzido ANTES: `em_revisao -> bloqueada` dava INVALID_TRANSITION.
test("OP-081: em_revisao bloqueia com --oportunidade, e o despertar para de oferece-la ao critico", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op081-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-982", "Tarefa de teste do bloqueio em em_revisao", "exec-982");
    await transitionTask(root, "T-982", "em_revisao", { reason: "revisao", ator: "critico-982" });
    escreverParecer(raiz, "T-982", { severidade: "bloqueante" });

    // Porta 3 continua generica: bloquear sem --oportunidade e recusado mesmo nesta aresta nova.
    await assert.rejects(
      () => transitionTask(root, "T-982", "bloqueada", { reason: "medicao", ator: "critico-982" }),
      (e) => e.code === "BLOQUEIO_SEM_ACHADO",
    );

    await transitionTask(root, "T-982", "bloqueada", { reason: "medicao do parecer bloqueante", ator: "critico-982", oportunidade: "OP-081" });
    assert.equal(readTask(root, "T-982").state.status, "bloqueada");

    // Criterio de morte de OP-081: o despertar seguinte NAO entrega mais T-982 a um
    // revisor-critico — ela saiu da fila de execucao e virou trabalho do diretor.
    const r = await despertar({ root, ator: "critico-983" });
    assert.notEqual(r.ordem && r.ordem.papel, "revisor-critico");
    assert.equal(r.ordem.tarefa, "T-982");
    assert.equal(r.ordem.papel, "diretor");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

// OP-714 (medido em T-138, achado em T-181, consertado em T-183): `contexto_pendente` nao estava
// em `BLOQUEAVEIS` e era o unico estado de trabalho sem saida lateral. Quem julgou a tarefa e a
// ve voltar de `bloqueada` para `contexto_pendente` nao pode monta-la (SEPARACAO_VIOLADA) e nao
// podia bloquea-la: T-138 custou tres despachos (eventos 11 a 13) para sair.
// Reproduzido ANTES: `contexto_pendente -> bloqueada` dava INVALID_TRANSITION.
test("OP-714: quem julgou tira de contexto_pendente por bloqueada com --oportunidade, e cancelada direta continua fechada", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  await entregar(root, "T-714", "Tarefa de teste da saida lateral de contexto_pendente", "exec-714");
  await transitionTask(root, "T-714", "em_revisao", { reason: "abre o merito", ator: "critico-714" });
  escreverOportunidade(oportunidades, "OP-7141", "aberta");
  await transitionTask(root, "T-714", "bloqueada", { reason: "achado do merito", ator: "critico-714", oportunidade: "OP-7141" });

  // A volta continua guardada, sem afrouxar: com OP-7141 aberta reabrir e recusado; encerrada, passa.
  await assert.rejects(
    () => transitionTask(root, "T-714", "contexto_pendente", { reason: "reescopo", ator: "diretor-714" }),
    (e) => e.code === "BLOQUEIO_AINDA_ABERTO",
  );
  escreverOportunidade(oportunidades, "OP-7141", "encerrada");
  await transitionTask(root, "T-714", "contexto_pendente", { reason: "OP-7141 encerrada, tarefa reescopada", ator: "diretor-714" });

  // Montar continua vedado a quem julgou: era isto que deixava a tarefa sem saida.
  await assert.rejects(
    () => transitionTask(root, "T-714", "montando_contexto", { reason: "montar", ator: "critico-714" }),
    (e) => e.code === "SEPARACAO_VIOLADA",
  );
  // A saida (a) NAO entrou: `cancelada` nao esta em EXIGEM_ATOR, e a aresta direta abriria
  // cancelamento sem ator registrado num estado que ja teve julgamento.
  await assert.rejects(
    () => transitionTask(root, "T-714", "cancelada", { reason: "atalho", ator: "critico-714" }),
    (e) => e.code === "INVALID_TRANSITION",
  );
  // Porta 3 continua valendo na aresta nova. ANTES da mudanca, aqui vinha INVALID_TRANSITION.
  await assert.rejects(
    () => transitionTask(root, "T-714", "bloqueada", { reason: "sem achado", ator: "critico-714" }),
    (e) => { assert.equal(e.code, "BLOQUEIO_SEM_ACHADO", `${e.code}: ${e.message}`); return true; },
  );
  escreverOportunidade(oportunidades, "OP-7142", "aberta");
  const motivo = "quem julgou nao pode montar; achado registrado em OP-7142";
  const saida = await transitionTask(root, "T-714", "bloqueada", { reason: motivo, ator: "critico-714", oportunidade: "OP-7142" });
  assert.equal(saida.state.status, "bloqueada");
  assert.equal(saida.event.payload.estado_anterior, "contexto_pendente");
  assert.equal(saida.event.payload.ator, "critico-714");
  assert.equal(saida.event.payload.motivo, motivo);
  assert.equal(saida.event.payload.oportunidade, "OP-7142");

  // Como em OP-081: o despertar seguinte entrega a tarefa ao diretor e nao oferece montagem.
  const r = await despertar({ root, ator: "diretor-715" });
  assert.equal(r.ordem.tarefa, "T-714");
  assert.equal(r.ordem.papel, "diretor");
  // Cancelar continua ato do diretor a partir de `bloqueada`, com motivo.
  await transitionTask(root, "T-714", "cancelada", { reason: "decisao do diretor: tarefa decomposta", ator: "diretor-715" });
  assert.equal(readTask(root, "T-714").state.status, "cancelada");
});

test("OP-354: em_conformidade bloqueia defeito externo somente com oportunidade", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op354-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-984", "Defeito formal externo a outbox", "exec-984");
    await transitionTask(root, "T-984", "em_revisao", { reason: "abre parecer", ator: "critico-984" });
    escreverParecer(raiz, "T-984", { severidade: "menor" });
    await transitionTask(root, "T-984", "em_conformidade", { reason: "merito julgado", ator: "critico-984" });

    await assert.rejects(
      () => transitionTask(root, "T-984", "bloqueada", { reason: "bundle invalido", ator: "integrador-984" }),
      (e) => e.code === "BLOQUEIO_SEM_ACHADO",
    );

    await transitionTask(root, "T-984", "bloqueada", {
      reason: "defeito formal vive no bundle, fora da escrita do executor",
      ator: "integrador-984", oportunidade: "OP-354",
    });
    assert.equal(readTask(root, "T-984").state.status, "bloqueada");
    const depois = selecionar(root, "outro-integrador").ordem;
    assert.equal(depois?.tarefa, "T-984", "o bloqueio continua visivel para destrave");
    assert.equal(depois?.papel, "diretor", "nao volta a consumir outra rodada de integrador");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-487: diretor pode registrar somente o achado exigido para bloquear", () => {
  const papel = fs.readFileSync(path.join(PROJECT_ROOT, "research", "governanca", "papeis", "diretor.md"), "utf8");
  assert.match(papel, /Exceção estreita para bloqueio:[\s\S]+ordem recebida for de destravar[\s\S]+oportunidades\.js criar[\s\S]+BLOQUEIO_SEM_ACHADO/);
  assert.match(papel, /não autoriza o diretor a criar[\r\n]+oportunidades em nenhum outro caso/);
});

test("OP-378: bloqueio de pesquisa congelada nao esconde bloqueio operacional seguinte", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  for (const [id, oportunidade] of [["T-983", "OP-378"], ["T-984", "OP-101"]]) {
    await createTask(root, {
      id,
      title: id === "T-983" ? "Pesquisa nova congelada" : "Defeito operacional",
      role: "agente-cientifico",
      objective: "objeto de teste",
      instructions: "instrucoes de teste",
      morte: "falha se o despacho nao respeitar a causa do bloqueio",
    });
    await transitionTask(root, id, "contexto_pendente", { reason: "teste" });
    await transitionTask(root, id, "montando_contexto", { reason: "teste", ator: `montador-${id}` });
    await transitionTask(root, id, "bloqueada", { reason: "causa medida no teste", ator: "montador-teste", oportunidade });
  }

  const r = await despertar({ root, ator: "diretor-teste" });
  assert.equal(r.ordem.tarefa, "T-984");
  assert.equal(r.ordem.papel, "diretor");
  assert.ok(r.recusadas.some((x) => x.id === "T-983" && /OP-378/.test(x.motivo)));
});

test("OP-312: executor que tambem montou pode retomar devolvida sem afrouxar a primeira reivindicacao", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await entregar(root, "T-985", "Retomada depois da devolucao", "agente-a", {
    montador: "agente-a",
    reivindicador: "agente-a",
  });
  await transitionTask(root, "T-985", "em_revisao", { reason: "merito", ator: "critico" });
  escreverParecer(raiz, "T-985", { severidade: "maior" });
  await transitionTask(root, "T-985", "em_conformidade", { reason: "merito julgado", ator: "critico" });
  await transitionTask(root, "T-985", "devolvida", { reason: "defeito formal", ator: "integrador" });

  const volta = await transitionTask(root, "T-985", "reivindicada", {
    reason: "executor original retoma o conserto",
    ator: "agente-a",
    claimTtlMs: 600_000,
  });
  assert.equal(volta.state.status, "reivindicada");
  await transitionTask(root, "T-985", "executando", { claimToken: volta.claimLease.token });
  fs.writeFileSync(path.join(root, "T-985", "outbox", "resultado.md"), "conserto formal aplicado pelo executor original");
  await transitionTask(root, "T-985", "resultado_entregue", { claimToken: volta.claimLease.token, ator: "agente-a" });

  // Aposentadoria do papel `montador-contexto` (2026-08-25): montar virou a etapa 0 de quem
  // executa, entao o MESMO ator monta, reivindica e executa a mesma tarefa, sem
  // SEPARACAO_VIOLADA e sem passar a pasta para ninguem. Era exatamente isto que a exclusao
  // `executor != montador` barrava, e era o handoff que deixava 12 tarefas paradas em
  // `contexto_pendente` contra zero em `contexto_pronto`.
  await entregar(root, "T-986", "Montador e executor sao o mesmo ator", "agente-solo", {
    montador: "agente-solo",
    reivindicador: "agente-solo",
  });
  assert.equal(readTask(root, "T-986").state.status, "resultado_entregue");
  const { selecionar } = require("../ferramentas/despertar.js");
  // O assert que importa e o `entregar` acima nao ter lancado: `agente-solo` montou,
  // reivindicou e executou a MESMA tarefa. A checagem abaixo so confirma que a selecao
  // tambem nao o recusa em nenhuma das faixas que ela cobre.
  const semColisao = selecionar(root, "agente-solo", { ignorarLease: true });
  assert.equal(semColisao.recusadas.some((x) => x.id === "T-986"), false, "nenhuma recusa sobrou contra quem montou e executou");
});

// A exclusao que ENTROU no lugar de `executor != montador`: montar e a etapa 0 de executar,
// logo quem esta barrado de executar esta barrado de montar — e barrado ja em
// `contexto_pronto`, nao um estado depois, quando o bundle ja estaria congelado pela escolha
// de quem julgou.
test("quem julgou a entrega nao monta o contexto do conserto", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await entregar(root, "T-987", "Julgador nao remonta", "executor-987");
  await transitionTask(root, "T-987", "em_revisao", { reason: "merito", ator: "critico-987" });
  escreverParecer(raiz, "T-987", { severidade: "bloqueante" });
  await transitionTask(root, "T-987", "bloqueada", { reason: "achado bloqueante", ator: "critico-987", oportunidade: "OP-987" });
  await transitionTask(root, "T-987", "contexto_pendente", { reason: "reescopada pelo diretor" });
  await transitionTask(root, "T-987", "montando_contexto", { reason: "remontar", ator: "executor-987" });
  // Recongela a prova: `tarefa.md` e projecao da cadeia, e cada transicao a reescreve --
  // sem isto a porta do bundle dispara antes da porta de separacao, e o teste mede a errada.
  recongelarProva(root, "T-987");
  await assert.rejects(
    transitionTask(root, "T-987", "contexto_pronto", { ator: "critico-987" }),
    (e) => e.code === "SEPARACAO_VIOLADA" && /montar e o passo 0 de executar/.test(e.message),
  );
  // O executor da volta anterior, ao contrario, PODE remontar: refazer o proprio trabalho
  // nao e julga-lo, e barra-lo aqui devolveria a livelock que a aposentadoria eliminou.
  const remontada = await transitionTask(root, "T-987", "contexto_pronto", { ator: "executor-987" });
  assert.equal(remontada.state.status, "contexto_pronto");
});

// OP-466: abrir o degrau e BLOQUEA-LO podem ser atos de pessoas diferentes. A guarda antiga
// lembrava apenas de quem entrou em `em_revisao`; o segundo critico desaparecia da memoria e
// recebia o conserto do bloqueio que ele proprio sustentou.
test("OP-466: quem bloqueia partindo de em_revisao nao executa o proprio veredito", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await entregar(root, "T-742", "Bloqueador distinto do abridor", "executor-742");
  await transitionTask(root, "T-742", "em_revisao", { reason: "abre merito", ator: "critico-abre" });
  await transitionTask(root, "T-742", "bloqueada", {
    reason: "outro critico sustenta o bloqueio", ator: "critico-bloqueia", oportunidade: "OP-742",
  });
  await transitionTask(root, "T-742", "contexto_pendente", { reason: "diretor reescopa" });

  const ordem = selecionar(root, "critico-bloqueia");
  assert.ok(ordem.recusadas.some((r) => r.id === "T-742" && /ator_bloqueio_merito/.test(r.motivo)));
  await assert.rejects(
    transitionTask(root, "T-742", "montando_contexto", { ator: "critico-bloqueia" }),
    (e) => e.code === "SEPARACAO_VIOLADA" && /julgou esta tarefa/.test(e.message),
  );
  await transitionTask(root, "T-742", "montando_contexto", { ator: "executor-742" });
  assert.equal(readTask(root, "T-742").state.status, "montando_contexto");
});

// Os OUTROS TRES julgadores. Uma revisao por mutacao mostrou que trocar
// `julgadoresDaEntrega` por `criticoAbriu` em `exigirSeparacao` deixava a suite inteira
// verde: o unico ator testado tinha entrado em `em_revisao`, e os termos de OP-219 (quem
// FECHA o merito), OP-077 (quem DEVOLVE) e OP-354 (quem BLOQUEIA pelo rito) nao eram
// exercitados por ninguem.
test("nenhum dos quatro julgadores monta: quem abre, quem fecha, quem devolve, quem bloqueia", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await entregar(root, "T-988", "Quatro julgadores distintos", "exec-988");
  await transitionTask(root, "T-988", "em_revisao", { reason: "abre merito", ator: "critico-abre" });
  escreverParecer(raiz, "T-988", { severidade: "menor" });
  await transitionTask(root, "T-988", "em_conformidade", { reason: "fecha merito", ator: "critico-fecha" });
  await transitionTask(root, "T-988", "devolvida", { reason: "defeito formal", ator: "integrador-devolve" });
  await transitionTask(root, "T-988", "bloqueada", { reason: "o defeito nao cabe nesta tarefa", ator: "diretor-988", oportunidade: "OP-988" });
  await transitionTask(root, "T-988", "contexto_pendente", { reason: "reescopada" });

  // A porta que importa e `montando_contexto`: e ali que o bundle e de fato congelado, e
  // `contexto_pronto` e so a assinatura. Barrar apenas na assinatura deixaria o julgador
  // escolher todas as fontes e pedir a um terceiro que carimbasse.
  for (const julgador of ["critico-abre", "critico-fecha", "integrador-devolve"]) {
    await assert.rejects(
      transitionTask(root, "T-988", "montando_contexto", { ator: julgador }),
      (e) => e.code === "SEPARACAO_VIOLADA",
      `${julgador} julgou e nao pode montar`,
    );
  }
  await transitionTask(root, "T-988", "montando_contexto", { ator: "exec-988" });
  recongelarProva(root, "T-988");
  // Assinatura de terceiro tambem nao: quem assina `contexto_pronto` e quem montou, ou a
  // proveniencia da selecao de fontes — unico controle que restou no lugar da separacao —
  // grava o ator errado.
  await assert.rejects(
    transitionTask(root, "T-988", "contexto_pronto", { ator: "outro-qualquer" }),
    (e) => e.code === "SEPARACAO_VIOLADA" && /esta assinando por ele/.test(e.message),
  );
  await transitionTask(root, "T-988", "contexto_pronto", { ator: "exec-988" });
  assert.equal(readTask(root, "T-988").state.status, "contexto_pronto");
});

// `montando_contexto` era a unica faixa de trabalho sem NENHUMA expiracao: a lease de
// mutacao nao cobre o intervalo entre transicoes e a claim lease so nasce em `reivindicada`.
// Dono morto = pasta presa para sempre. T-078 ficou assim desde 2026-08-25.
test("OP-523/OP-524: montagem expirada reatribui posse uma vez e preserva a assinatura", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");
  const { MONTAGEM_TTL_MS, selecionar } = require("../ferramentas/despertar.js");
  await createTask(root, { id: "T-310", title: "Montagem abandonada", role: "agente-cientifico", objective: "o", instructions: "i", morte: "falha se a pasta ficar presa" });
  await transitionTask(root, "T-310", "contexto_pendente", { reason: "f" });
  const entrada = await transitionTask(root, "T-310", "montando_contexto", { ator: "dono-morto" });
  const inicio = Date.parse(entrada.event.at);

  // Dentro do TTL a posse vale: um segundo ator nao rouba a pasta de quem talvez esteja nela.
  const cedo = selecionar(root, "outro", { agora: new Date(inicio + MONTAGEM_TTL_MS - 60_000).toISOString() });
  assert.match(cedo.recusadas.find((x) => x.id === "T-310").motivo, /montagem em curso por dono-morto/);

  // Passado o TTL, a tarefa volta a ser oferecida — e o dono original continua elegivel.
  const tarde = new Date(inicio + MONTAGEM_TTL_MS + 60_000).toISOString();
  const depois = selecionar(root, "outro", { agora: tarde });
  assert.equal(depois.ordem.tarefa, "T-310");
  assert.equal(depois.ordem.papel, "agente-cientifico");
  assert.equal(depois.ordem.proximo_estado, "montando_contexto", "retomada precisa escrever a nova posse");
  assert.equal(selecionar(root, "dono-morto", { agora: tarde }).ordem.tarefa, "T-310", "expirar nao expulsa o dono");

  // Reservar a retomada emite uma reentrada atomica. A projecao passa a apontar para quem
  // efetivamente retomou, e um terceiro dentro da janela ja nao recebe a mesma pasta.
  const retomada = await despertar({ root, ator: "novo-dono", reservar: true, agora: tarde });
  assert.equal(retomada.ordem.proximo_estado, "montando_contexto");
  const projetada = listTasks(root).find((x) => x.id === "T-310");
  assert.equal(projetada.ator_montagem_em_curso, "novo-dono");
  assert.equal(projetada.inicio_montagem_em_curso, tarde);
  const terceiro = selecionar(root, "terceiro", { agora: new Date(Date.parse(tarde) + 60_000).toISOString() });
  assert.notEqual(terceiro.ordem?.tarefa, "T-310", "terceiro nao recebe a montagem retomada");
  assert.match(terceiro.recusadas.find((x) => x.id === "T-310").motivo, /montagem em curso por novo-dono/);

  // A assinatura continua estrita, mas agora reconhece o retomador legitimo. Bundle minimo
  // satisfaz as portas sem apagar nenhum arquivo parcial que ja existisse.
  const dir = path.join(root, "T-310"), bundle = path.join(dir, "bundle");
  const contexto = "---\nid: op523:ctx\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\n---\n\n# Contexto\n";
  fs.writeFileSync(path.join(bundle, "contexto.md"), contexto);
  fs.writeFileSync(path.join(bundle, "manifesto.md"), "---\nid: op523:man\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_id: T-310\n---\n");
  fs.copyFileSync(path.join(dir, "tarefa.md"), path.join(bundle, "tarefa.md"));
  fs.writeFileSync(path.join(bundle, "prova-contexto.md"), `---\nid: op523:prova\ntipo_documento: avaliacao.auditoria\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_sha256: ${sha256(fs.readFileSync(path.join(dir, "tarefa.md")))}\ncontexto_sha256: ${sha256(Buffer.from(contexto))}\n---\n`);
  fs.mkdirSync(path.join(bundle, "outbox"), { recursive: true });
  fs.writeFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "---\nid: op523:out\ntipo_documento: operacao.manifesto_contexto\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Outbox\n");
  await assert.rejects(
    transitionTask(root, "T-310", "contexto_pronto", { ator: "terceiro" }),
    (e) => e.code === "SEPARACAO_VIOLADA" && /novo-dono montou/.test(e.message),
    "janela viva continua barrando carimbo de terceiro",
  );
  await transitionTask(root, "T-310", "contexto_pronto", { ator: "novo-dono" });

  // Expirar nao apagou nada, e a tarefa saiu da armadilha pela porta normal.
  assert.equal(readTask(root, "T-310").state.status, "contexto_pronto");
});

// Sem teto, `agente-cientifico` recebia 109 oportunidades coladas em toda ordem. Lista que
// ninguem le nao roteia nada — mas truncar em silencio e proibido pela mesma razao que um
// bundle truncado: produz trabalho que parece completo e nao e.
test("a ordem cabe 12 oportunidades e DIZ quantas ficaram de fora", (t) => {
  const raiz = temporaryRoot(t);
  const { TETO_OPORTUNIDADES_NA_ORDEM, oportunidadesDaOrdemComTeto } = require("../ferramentas/despertar.js");
  const ops = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(ops, { recursive: true });
  const escrever = (n, papelAlvo) => fs.writeFileSync(
    path.join(ops, `OP-${String(n).padStart(3, "0")}-x.md`),
    `---
id: OP-${String(n).padStart(3, "0")}
tipo_documento: investigacao.oportunidade
estado: aberta
papel_alvo: ${papelAlvo}
---

# OP-${String(n).padStart(3, "0")} — titulo

corpo.
`,
  );
  // 20 declaradas para o papel, e 5 declaradas para outro: as 5 nao entram de jeito nenhum.
  for (let i = 1; i <= 20; i += 1) escrever(i, "agente-cientifico");
  for (let i = 90; i <= 94; i += 1) escrever(i, "revisor-critico");

  const r = oportunidadesDaOrdemComTeto("agente-cientifico", null, raiz);
  assert.equal(r.oportunidades.length, TETO_OPORTUNIDADES_NA_ORDEM);
  assert.equal(r.oportunidades_omitidas.quantas, 20 - TETO_OPORTUNIDADES_NA_ORDEM);
  assert.equal(r.oportunidades_omitidas.de, 20, "o total nao pode sumir junto com as omitidas");
  assert.match(r.oportunidades_omitidas.como_ver_todas, /oportunidades\.js listar --papel-alvo agente-cientifico --estado aberta/);
  // Ordem estavel e com o sinal declarado na frente.
  assert.deepEqual(r.oportunidades.map((o) => o.id), Array.from({ length: 12 }, (_, i) => `OP-${String(i + 1).padStart(3, "0")}`));

  // Abaixo do teto nao existe campo de omissao: ausencia de ruido e parte do contrato.
  assert.equal(oportunidadesDaOrdemComTeto("revisor-critico", null, raiz).oportunidades_omitidas, undefined);
});

// O comando que a ordem indica tem de existir e de mostrar O RESTO daquela ordem, nao o
// arquivo inteiro com as encerradas junto. Roda o CLI de verdade, copiado para uma raiz
// temporaria: `projectRoot()` e fixo em `__dirname/../..`, entao a copia E o jeito de
// apontar a ferramenta para outro parque.
test("listar filtra por papel-alvo e estado, e traduz papel aposentado", (t) => {
  const raiz = temporaryRoot(t);
  const ferramentas = path.join(raiz, "research", "ferramentas");
  fs.cpSync(path.join(PROJECT_ROOT, "research", "ferramentas"), ferramentas, { recursive: true });
  const ops = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(ops, { recursive: true });
  const escrever = (id, estado, papelAlvo) => fs.writeFileSync(
    path.join(ops, `${id}-x.md`),
    `---
id: ${id}
tipo_documento: investigacao.oportunidade
tipo: defeito
estado: ${estado}
origem: teste
autoria: Guilherme Farias Lima
criado_em: 2026-08-26
atualizado_em: 2026-08-26
estado_documental: ativo
papel_alvo: ${papelAlvo}
---

# ${id} — titulo

corpo.
`,
  );
  escrever("OP-801", "aberta", "agente-cientifico");
  escrever("OP-802", "encerrada", "agente-cientifico");
  escrever("OP-803", "aberta", "montador-contexto");
  escrever("OP-804", "aberta", "diretor");

  const r = spawnSync(process.execPath, [path.join(ferramentas, "oportunidades.js"), "listar", "--papel-alvo", "agente-cientifico", "--estado", "aberta"], { encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
  /*
  const ids = r.stdout.split(/\r?\n/).filter((l) => l.startsWith("OP-")).map((l) => l.slice(0, 6)).sort();
  */
  const ids = r.stdout.split(/\r?\n/).filter((l) => l.startsWith("OP-")).map((l) => l.slice(0, 6)).sort();
  assert.deepEqual(ids, ["OP-801", "OP-803"], "a aposentada traduz para o papel que a absorveu; a encerrada e a de outro papel ficam fora");
  assert.match(r.stdout, /2 oportunidade\(s\) \(papel-alvo=agente-cientifico, estado=aberta\)/);

  // Sem filtro, o comando continua listando tudo — o filtro e opcional, nao um novo padrao.
  const todas = spawnSync(process.execPath, [path.join(ferramentas, "oportunidades.js"), "listar"], { encoding: "utf8" });
  /*
  assert.equal(todas.stdout.split(/\r?\n/).filter((l) => l.startsWith("OP-")).length, 4);
  */
  assert.equal(todas.stdout.split(/\r?\n/).filter((l) => l.startsWith("OP-")).length, 4);
});

// O portao de papel aposentado era igualdade de string crua, e tres grafias passavam por
// ele. `aposentados/montador-contexto` era a pior: desde que o cemiterio virou diretorio de
// verdade, `oportunidades.js` encontrava o arquivo com `existsSync`, a OP nascia apontando
// para um papel morto, e `planejar` cunhava uma tarefa VIVA com ele.
test("papel aposentado nao entra por variacao de grafia nem por caminho", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");
  for (const grafia of ["montador-contexto", "Montador-Contexto", "aposentados/montador-contexto", " montador-contexto "]) {
    await assert.rejects(
      createTask(root, { id: "T-300", title: "t", role: grafia, objective: "o", instructions: "i", morte: "falha se o papel morto entrar" }),
      (e) => e.code === "PAPEL_APOSENTADO",
      `grafia recusada: ${JSON.stringify(grafia)}`,
    );
  }
  const { resolverPapel } = require("../ferramentas/papeis.js");
  assert.equal(resolverPapel("aposentados/montador-contexto"), "agente-cientifico");
  assert.equal(resolverPapel("agente-cientifico"), "agente-cientifico", "papel vivo passa intacto");
});

// OP-354: quem sai por `em_conformidade -> bloqueada` julgou o rito e nomeou o defeito. Ate
// 2026-08-26 ele nao era registrado como julgador em lugar nenhum, e o fluxo lhe oferecia
// montar e executar o conserto do defeito que ele mesmo apontou.
test("quem bloqueou pelo rito tambem nao monta o conserto", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await entregar(root, "T-989", "Bloqueio pelo rito", "exec-989");
  await transitionTask(root, "T-989", "em_revisao", { reason: "abre merito", ator: "critico-989" });
  escreverParecer(raiz, "T-989", { severidade: "menor" });
  await transitionTask(root, "T-989", "em_conformidade", { reason: "merito julgado", ator: "critico-989" });
  await transitionTask(root, "T-989", "bloqueada", { reason: "defeito no bundle, fora da outbox", ator: "integrador-989", oportunidade: "OP-989" });
  await transitionTask(root, "T-989", "contexto_pendente", { reason: "reescopada" });
  await assert.rejects(
    transitionTask(root, "T-989", "montando_contexto", { ator: "integrador-989" }),
    (e) => e.code === "SEPARACAO_VIOLADA",
  );
  await transitionTask(root, "T-989", "montando_contexto", { ator: "exec-989" });
  assert.equal(readTask(root, "T-989").state.status, "montando_contexto");
});

test("OP-221, OP-241, OP-338, OP-383, OP-387, OP-390, OP-413 e OP-454: separacao sem barrar o executor original", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const { selecionar } = require("../ferramentas/despertar.js");

  // Dois criticos diferentes ocupam os dois degraus de merito. Quem FECHOU o degrau era o
  // termo ausente de OP-383, tanto no roteador quanto na transicao.
  await entregar(root, "T-973", "Separacao persistente depois da devolucao", "exec-973");
  await transitionTask(root, "T-973", "em_revisao", { reason: "abre merito", ator: "critico-abre-973" });
  escreverParecer(raiz, "T-973", { severidade: "menor" });
  await transitionTask(root, "T-973", "em_conformidade", { reason: "fecha merito", ator: "critico-fecha-973" });
  await transitionTask(root, "T-973", "devolvida", { reason: "defeito formal a consertar", ator: "integrador-973" });

  const recusadaNaDevolucao = selecionar(root, "critico-fecha-973");
  assert.match(recusadaNaDevolucao.recusadas.find((x) => x.id === "T-973").motivo, /ator_merito/);
  await assert.rejects(
    () => transitionTask(root, "T-973", "reivindicada", { ator: "critico-fecha-973", claimTtlMs: 600_000 }),
    (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
  );

  // Um terceiro ator da o hop para `reivindicada`. Isso nao apaga a propriedade: a faixa
  // abandonada recusa o julgador, e a maquina recusa tambem se ele adquirir uma nova lease.
  const hop = await transitionTask(root, "T-973", "reivindicada", { ator: "hop-973", claimTtlMs: 600_000 });
  const recusadaAposHop = selecionar(root, "critico-fecha-973", { ignorarLease: true });
  assert.match(recusadaAposHop.recusadas.find((x) => x.id === "T-973").motivo, /ator_merito/);
  const ordemElegivel = selecionar(root, "exec-973", { ignorarLease: true });
  assert.equal(ordemElegivel.ordem.tarefa, "T-973");
  assert.match(ordemElegivel.ordem.porque, /conserto formal ja reivindicado/);

  releaseLease(path.join(root, "T-973", "lease"), hop.claimLease.token);
  const leaseDoCritico = await acquireLease(path.join(root, "T-973", "lease"), { owner: "critico-fecha-973", ttlMs: 600_000 });
  await assert.rejects(
    () => transitionTask(root, "T-973", "executando", { claimToken: leaseDoCritico.token }),
    (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
  );
  releaseLease(path.join(root, "T-973", "lease"), leaseDoCritico.token);
  const leaseDoExecutor = await acquireLease(path.join(root, "T-973", "lease"), { owner: "exec-973", ttlMs: 600_000 });
  await transitionTask(root, "T-973", "executando", { claimToken: leaseDoExecutor.token });
  assert.equal(readTask(root, "T-973").state.status, "executando");

  // OP-390: bloquear e remontar leva a tarefa outra vez por `contexto_pronto`. O critico
  // continua excluido mesmo que a aresta corrente ja nao seja `devolvida -> reivindicada`.
  await entregar(root, "T-974", "Separacao depois de bloqueio e remontagem", "exec-antigo-974");
  await transitionTask(root, "T-974", "em_revisao", { reason: "parecer bloqueante", ator: "critico-974" });
  await transitionTask(root, "T-974", "bloqueada", { reason: "defeito externo", ator: "critico-974", oportunidade: "OP-390" });
  await transitionTask(root, "T-974", "contexto_pendente", { reason: "reescopo pelo diretor", ator: "diretor-974" });
  const montagemAoExecutor = selecionar(root, "exec-antigo-974");
  // ANTES de 2026-08-25 esta linha exigia recusa por `ator_entrega`: o executor da volta 1
  // nao podia remontar. Com a montagem virando etapa 0 de quem executa, remontar o proprio
  // conserto passou a ser o trabalho dele — a recusa aqui deixaria a tarefa sem quem a
  // movesse, que e a livelock de sempre. Quem continua barrado e o CRITICO, logo abaixo.
  assert.equal(montagemAoExecutor.recusadas.some((x) => x.id === "T-974" && /ator_entrega/.test(x.motivo)), false);
  assert.equal(montagemAoExecutor.ordem.tarefa, "T-974");
  assert.equal(montagemAoExecutor.ordem.papel, "agente-cientifico");
  const montagemAoCritico = selecionar(root, "critico-974");
  assert.match(montagemAoCritico.recusadas.find((x) => x.id === "T-974").motivo, /ator_revisao/);
  await transitionTask(root, "T-974", "montando_contexto", { ator: "exec-antigo-974" });
  const dir974 = path.join(root, "T-974"), contexto974 = fs.readFileSync(path.join(dir974, "bundle", "contexto.md"));
  fs.copyFileSync(path.join(dir974, "tarefa.md"), path.join(dir974, "bundle", "tarefa.md"));
  fs.writeFileSync(path.join(dir974, "bundle", "prova-contexto.md"), `---\nid: b:prova-r2\ntipo_documento: avaliacao.auditoria\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_sha256: ${sha256(fs.readFileSync(path.join(dir974, "tarefa.md")))}\ncontexto_sha256: ${sha256(contexto974)}\n---\n`);
  // O critico nao monta: a exclusao mudou de porta, de `reivindicada` para `contexto_pronto`.
  await assert.rejects(
    () => transitionTask(root, "T-974", "contexto_pronto", { ator: "critico-974" }),
    (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
  );
  await transitionTask(root, "T-974", "contexto_pronto", { ator: "exec-antigo-974" });
  const contextoAoCritico = selecionar(root, "critico-974");
  assert.match(contextoAoCritico.recusadas.find((x) => x.id === "T-974").motivo, /ator_revisao/);
  const tentativas974 = fs.readFileSync(path.join(root, "T-974", "tentativas.jsonl"), "utf8");
  assert.match(tentativas974, /"ator":"critico-974".*"estado":"contexto_pronto".*"recusa":true/);
  await assert.rejects(
    () => transitionTask(root, "T-974", "reivindicada", { ator: "critico-974", claimTtlMs: 600_000 }),
    (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
  );
  const ordemDoExecutorOriginal = selecionar(root, "exec-antigo-974");
  assert.equal(ordemDoExecutorOriginal.ordem.tarefa, "T-974");
  assert.equal(ordemDoExecutorOriginal.ordem.papel, "agente-cientifico");
  const novaExecucao = await transitionTask(root, "T-974", "reivindicada", { ator: "exec-antigo-974", claimTtlMs: 600_000 });
  assert.equal(novaExecucao.state.status, "reivindicada");
  // OP-454: `ator_devolucao` e sempre colecao. T-974 foi bloqueada e remontada, mas nunca
  // passou por `devolvida`; `[]` nao pode acionar o texto que manda procurar essa transicao.
  const ordemSemDevolucao = selecionar(root, "integrador-973", { ignorarLease: true });
  assert.equal(ordemSemDevolucao.ordem.tarefa, "T-974");
  // OP-376: o texto nao afirma mais "antes de a execucao comecar" (ausencia de transicao nao
  // prova ausencia de processo vivo); passou a dizer "sem transicao registrada".
  assert.match(ordemSemDevolucao.ordem.porque, /^reivindicada sem transicao registrada apos a lease expirar/);
});

test("diretor nao recebe o bloqueio vigente que ele proprio produziu", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  for (const [id, ator] of [["T-987", "ator-a"], ["T-988", "ator-b"]]) {
    await createTask(root, { id, title: `Bloqueio ${id}`, role: "agente-cientifico", objective: "teste", instructions: "teste", morte: "falha se o conflito de papel for servido" });
    await transitionTask(root, id, "contexto_pendente", { reason: "teste" });
    await transitionTask(root, id, "montando_contexto", { reason: "teste", ator });
    await transitionTask(root, id, "bloqueada", { reason: "bloqueio de teste", ator, oportunidade: "OP-101" });
  }
  const r = await despertar({ root, ator: "ator-a" });
  assert.equal(r.ordem.tarefa, "T-988");
  assert.ok(r.recusadas.some((x) => x.id === "T-987" && /proprio reescopo/.test(x.motivo)));
});

test("OP-378 aberta ativa a restricao de despacho de pesquisa", (t) => {
  const raiz = temporaryRoot(t), tarefas = path.join(raiz, "research", "tarefas"), oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(tarefas, { recursive: true });
  fs.mkdirSync(oportunidades, { recursive: true });
  const arquivo = path.join(oportunidades, "OP-378-congelamento.md");
  fs.writeFileSync(arquivo, "---\nid: OP-378\nestado: aberta\n---\n");
  const { congelamentoPesquisaAtivo } = require("../ferramentas/despertar.js");
  assert.equal(congelamentoPesquisaAtivo(tarefas), true);
  fs.writeFileSync(arquivo, "---\nid: OP-378\nestado: encerrada\n---\n");
  assert.equal(congelamentoPesquisaAtivo(tarefas), false);
});

test("OP-434: congelamento barra estoque de pesquisa e preserva plataforma", async (t) => {
  const raiz = temporaryRoot(t), tarefas = path.join(raiz, "research", "tarefas"), oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  const sentinela = path.join(oportunidades, "OP-378-congelamento.md");
  fs.writeFileSync(sentinela, "---\nid: OP-378\nestado: aberta\n---\n");
  await createTask(tarefas, { id: "T-434", title: "pesquisa preexistente", role: "agente-cientifico", objective: "pesquisar", instructions: "pesquisar", classe: "pesquisa", morte: "nao deve ser despachada durante o congelamento" });
  await createTask(tarefas, { id: "T-435", title: "conserto operacional", role: "agente-cientifico", objective: "consertar", instructions: "consertar", classe: "plataforma", morte: "falha se o conserto nao for servido" });
  for (const id of ["T-434", "T-435"]) await transitionTask(tarefas, id, "contexto_pendente");

  const congelada = selecionar(tarefas, "agente-operacional");
  assert.equal(congelada.ordem.tarefa, "T-435");
  assert.match(congelada.recusadas.find((x) => x.id === "T-434").motivo, /pesquisa congelada por OP-378/);

  fs.writeFileSync(sentinela, "---\nid: OP-378\nestado: encerrada\n---\n");
  const liberada = selecionar(tarefas, "agente-operacional");
  assert.equal(liberada.ordem.tarefa, "T-434", "encerrar a sentinela volta a liberar o estoque");
});

// OP-099 retirou o `return` que escondia a fila; OP-514 completou o conserto: a contagem de
// ordens servidas nao substitui as guardas de elegibilidade nem transforma trabalho normal
// em ordem de diretor. A candidata prioritaria continua sendo servida, agora no papel real.
test("OP-099/OP-514: historico sem progresso nao vira ordem impossivel de diretor", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op099-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-996", "primeira, vai virar muro", "exec-996");
    await transitionTask(root, "T-996", "em_revisao", { reason: "revisao", ator: "critico-996", at: "2026-08-15T10:00:00Z" });
    await entregar(root, "T-997", "segunda, deve ser servida depois do muro", "exec-997");
    await transitionTask(root, "T-997", "em_revisao", { reason: "revisao", ator: "critico-997", at: "2026-08-15T11:00:00Z" });

    // OP-358 impede agora que dois despertares criem este muro em degrau de veredito.
    // Mantemos o fixture historico direto no ledger para testar a responsabilidade propria
    // de OP-099: se um muro ja existir, ele nao pode esconder a candidata seguinte.
    fs.writeFileSync(path.join(root, "T-996", "tentativas.jsonl"), [
      JSON.stringify({ ator: "a1", estado: "em_revisao" }),
      JSON.stringify({ ator: "a2", estado: "em_revisao" }),
      "",
    ].join("\n"));

    // Dois nomes no historico nao provam que a aresta atual esteja bloqueada. O terceiro
    // recebe T-996 no papel real e ve a telemetria; T-997 nao precisa furar a prioridade.
    const r3 = await despertar({ root, ator: "a3" });
    assert.equal(r3.ordem.tarefa, "T-996");
    assert.equal(r3.ordem.papel, "revisor-critico");
    assert.deepEqual(r3.ordem.tentativas_sem_progresso, ["a1", "a2"]);
    assert.ok(!r3.recusadas.some((r) => r.id === "T-996"), "tarefa elegivel nao e recusada por telemetria");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

// OP-070 (medido em T-035): `preparar-linhagem.js --destino` grava, por documento preparado em
// `linhagens/<pfx>/<ID>.md`, um SEGUNDO arquivo — o `.log.md` que `historico-de-arquivo.md`
// exige — por `fs` direto, sem nunca consultar `validateOutboxWrite`. A allowlist so listava o
// primeiro. Reproduzido ANTES do conserto: `validate-outbox` contra
// `research/tarefas/T-035/bundle` aceitava `linhagens/gea/GEA-01-hipotese-espectral-aneis.md` e
// negava `linhagens/gea/GEA-01-hipotese-espectral-aneis.log.md` do MESMO documento
// (`[OUTBOX_DENIED] Saida nao autorizada`) — nada barrava a escrita real, so quem conferisse
// depois notava a divergencia.
test("OP-070: planContext deriva o companheiro .log.md de cada linhagens/<pfx>/<id>.md como outbox_opcional", async (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  const created = await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-971", title: "Companheiro de log na outbox", objective: "Medir OP-070.", role: "agente-cientifico", instructions: "Monte o contexto." });
  const taskDir = created.directory;
  const planned = planContext({ taskDir, projectRoot: PROJECT_ROOT, entities: [], includeCore: false, outbox: ["resultado.md", "linhagens/tst/TST-01-exemplo.md"] });
  const manifest = fs.readFileSync(planned.output, "utf8");
  // A lista tambem traz `propostas.md`, que vem da allowlist do papel `agente-cientifico`
  // (§9.5). O que este teste mede e o companheiro DERIVADO da linhagem, entao ancora nele.
  assert.match(manifest, /^outbox_opcional: \[.*\blinhagens\/tst\/TST-01-exemplo\.log\.md\]$/m);
  const bundle = mountContext({ taskDir, projectRoot: PROJECT_ROOT, manifestPath: planned.output });
  assert.equal(validateOutboxWrite(bundle.output, "linhagens/tst/TST-01-exemplo.md"), path.join(taskDir, "outbox", "linhagens", "tst", "TST-01-exemplo.md"));
  assert.equal(validateOutboxWrite(bundle.output, "linhagens/tst/TST-01-exemplo.log.md"), path.join(taskDir, "outbox", "linhagens", "tst", "TST-01-exemplo.log.md"));
  assert.throws(() => validateOutboxWrite(bundle.output, "linhagens/tst/TST-01-exemplo.terceiro.md"), /nao autorizada/, "so os dois caminhos previstos entram, nenhum terceiro");
});

// OP-095 (medido em T-041, refeito em 2026-08-15): `mountContext` somava `ownershipSource.bytes`
// — `propriedade.md` INTEIRO — ao teto de 1.000.000 B, mas o conteudo desse arquivo nunca e
// escrito em artefato nenhum do bundle: so o sha256 dele vira `manifesto_propriedade_sha256`
// em `prova-contexto.md`. Reproduzido ANTES do conserto (formula antiga reconstruida): com
// `propriedade.md` real em 181.935 B, um bundle minimo cobrava esses 181.935 B do teto sem
// entregar um byte deles ao executor, e o numero crescia por rotina de outras tarefas, nao
// pelo lote da tarefa que estava sendo montada.
test("OP-095: crescimento de propriedade.md nao move totalBytes, so o hash-pin muda", async (t) => {
  const f = await fixture(t);
  const before = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  fs.rmSync(path.join(f.taskDir, "bundle"), { recursive: true, force: true });
  fs.appendFileSync(f.ownership, `\n<!-- enchimento de teste OP-095: ${"x".repeat(50_000)} -->\n`);
  const after = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  assert.equal(after.totalBytes, before.totalBytes, "50.000 B a mais em propriedade.md nao podem mover totalBytes: o conteudo dele nunca e entregue no bundle");
  const proof = fs.readFileSync(path.join(after.output, "prova-contexto.md"), "utf8");
  assert.match(proof, /manifesto_propriedade_sha256: [0-9a-f]{64}/);
});

test("OP-071: criado_em do preparado data o ato de preparacao, nao a origem, e a divergencia fica explicita no bloco de citacao", () => {
  const { prepararUm } = require("../ferramentas/preparar-linhagem.js");
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op071-"));
  try {
    // Origem COM front matter datado: media se a ferramenta preserva a data da origem ou
    // sempre carimba a data da migracao. `T-035` mediu o caso sem front matter; rodar
    // tambem com front matter mostra que o defeito e mais largo do que "so origem sem
    // front matter" — a ferramenta sobrescreve nos dois casos.
    const origem = path.join(raiz, "origem.md");
    fs.writeFileSync(origem, "---\ncriado_em: 2020-01-01\n---\n\n# Hipotese\n\nCorpo.\n");
    const rel = path.relative(PROJECT_ROOT, origem).split(path.sep).join("/");
    const r = prepararUm("OP071", rel, "sintese.nota_tecnica", raiz, "2026-08-15", "OP071-teste", "arquiteto");
    const texto = fs.readFileSync(path.join(raiz, `${r.id}.md`), "utf8");
    // So o FRONT MATTER do preparado (antes do corpo verbatim, que copia a origem
    // inteira e legitimamente contem "criado_em: 2020-01-01" dentro do texto citado).
    const frontMatter = texto.slice(0, texto.indexOf("\n---\n", 4));

    assert.match(frontMatter, /criado_em: 2026-08-15/, "a data da MIGRACAO carimba o front matter, nao a data da origem (2020-01-01)");
    assert.doesNotMatch(frontMatter, /criado_em: 2020-01-01/, "confirma que a origem nao e consultada no front matter do preparado");
    // A divergencia entre "quando o artefato preparado nasceu" e "quando o original foi
    // escrito" tem de ficar explicita no bloco de citacao, senao quem le so o cabecalho
    // ordena os fatos errado (T-035, RC-T-035 achado 5).
    assert.match(texto, /criado_em.*atualizado_em.*datam esta prepara[çc][ãa]o, n[ãa]o a origem legada/i);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-075: transcricao de cabecalho acumula o paragrafo inteiro ate a linha em branco, nao so a primeira linha fisica", () => {
  const { transcrever } = require("../ferramentas/preparar-linhagem.js");
  // Caso medido em T-037: o legado quebra linha por LARGURA, e a frase que liga o
  // documento ao modo de falha de R-13 ("Promovido a R3 como identidade global.") ficava
  // na segunda linha fisica do mesmo paragrafo, descartada sem marca de elisao.
  const origem = "## Status\n\nComposicao de elos R3 auditados isoladamente, com lema de\nparidade interno novo. Promovido a R3 como identidade global.\n";
  assert.deepEqual(
    transcrever(origem),
    ["Status: Composicao de elos R3 auditados isoladamente, com lema de paridade interno novo. Promovido a R3 como identidade global."],
  );
  // Regressao do caso ja coberto: paragrafo de uma linha so continua exatamente igual.
  assert.deepEqual(transcrever("## Status\n\nTeoria (R2 — Promissora)"), ["Status: Teoria (R2 — Promissora)"]);
});

test("OP-079: quando o rotulo casa sem valor na mesma linha, a transcricao busca o valor no bloco cercado logo abaixo", () => {
  const { transcrever } = require("../ferramentas/preparar-linhagem.js");
  // Caso real de T-038: `auditoria_promocao_s512_c3_k5_v1.md` tem o rotulo `Status:`
  // sozinho na linha 78, linha em branco na 79, e o valor `status: PASSOU` dentro de uma
  // cerca ```txt``` que abre na 80 e fecha na 82 — alem do teto de 80 linhas que a
  // varredura de rotulos usa, entao o lookahead da cerca precisa da FONTE INTEIRA, nao
  // so das 80 linhas capadas, senao o mesmo defeito reaparece so nesta borda.
  const origem = fs.readFileSync(
    caminhoLegado(PROJECT_ROOT, "labs", "sato_tate_vertical_cliques", "teorias", "auditoria_promocao_s512_c3_k5_v1.md"),
    "utf8",
  );
  const achados = transcrever(origem);
  assert.ok(achados.some((a) => a.includes("status: PASSOU")), "o valor dentro da cerca tem de aparecer, nao so o rotulo vazio");
  assert.ok(!achados.includes("Status:"), "o rotulo nao pode sobrar sozinho quando a cerca resolve o valor");

  // Caso CCL: rotulo e valor cercado sem repeticao de palavra na cerca.
  const c10 = "## X\n\nStatus:\n\n```text\nC10_ASSINATURA_HIPERPLANOS_OK\n```\n";
  assert.deepEqual(transcrever(c10), ["Status: C10_ASSINATURA_HIPERPLANOS_OK"]);
});

test("OP-158: transcreve nivel_rigor e status_global declarados dentro da mesma cerca", () => {
  const { transcrever } = require("../ferramentas/preparar-linhagem.js");
  const origem = [
    "Status: auditoria de rigor.",
    "Nivel de rigor: R1 documental com decisao de classificacao.",
    "Status do resultado:",
    "",
    "```txt",
    "nivel_rigor: R3 de contabilidade global, herdando blocos locais R3",
    "status_global: PASSOU",
    "```",
    "",
    "Status:",
    "",
    "```txt",
    "status: PASSOU",
    "```",
  ].join("\n");
  const achados = transcrever(origem);
  assert.ok(achados.includes("nivel_rigor: R3 de contabilidade global, herdando blocos locais R3"));
  assert.ok(achados.includes("status_global: PASSOU"));
  assert.ok(achados.includes("Status: status: PASSOU"), "a quinta declaracao nao pode ser expulsa pelo novo rotulo");
  assert.ok(!achados.includes("Status do resultado:"), "rotulo vazio nao deve reaparecer");
});

test("OP-552: escalada por esgotamento num degrau de veredito nao cunha lease em nome do pai, e o subator consegue reservar", async (t) => {
  // Medido em T-120: `--reservar` do PAI cunhava `lease_veredito` em seu proprio nome porque a
  // condicao de 1104 so olhava `ESTADOS_DE_VEREDITO.has(estado_atual)`, nunca `tipo_ordem`. A
  // ordem de escalada tem `proximo_estado: null` pela MESMA razao que um degrau de veredito
  // normal tem — e ai a lease nascia, e era ela mesma que recusava o subator que a ordem
  // mandou cunhar para aquele degrau.
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  await entregar(root, "T-820", "tarefa em degrau de veredito esgotado", "executor-820");
  await transitionTask(root, "T-820", "em_revisao", { reason: "abre merito", ator: "critico-820" });
  escreverParecer(raiz, "T-820", { ator: "critico-820" });
  await transitionTask(root, "T-820", "em_conformidade", { reason: "fecha merito", ator: "critico-820" });

  // Dois atores distintos barrados no MESMO estado (separacao), na visita corrente —
  // sintetizado direto no ledger, no mesmo padrao que o teste de esgotamento acima usa.
  fs.writeFileSync(path.join(root, "T-820", "tentativas.jsonl"), [
    JSON.stringify({ ator: "agente-1", estado: "em_conformidade", recusa: true }),
    JSON.stringify({ ator: "agente-2", estado: "em_conformidade", recusa: true }),
    "",
  ].join("\n"));

  // O PAI, que esta ENTRE os barrados, reserva: a ordem tem de ser a escalada diretorial, e
  // ela NAO pode cunhar lease de veredito em nome dele — e o defeito que fazia o subator ser
  // recusado pela lease do proprio pai.
  const pai = await despertar({ root, ator: "agente-1", reservar: true });
  assert.equal(pai.ordem.tarefa, "T-820");
  assert.equal(pai.ordem.papel, "diretor");
  assert.equal(pai.ordem.proximo_estado, null);
  assert.equal(pai.ordem.tipo_ordem, "escalada_esgotamento");
  assert.equal(pai.ordem.lease_veredito_token, undefined, "a ordem de escalada nao pode cunhar lease de veredito em nome do pai");
  assert.ok(!fs.existsSync(path.join(root, "T-820", "lease", "veredito")), "nenhum lease.md de veredito pode nascer deste --reservar");

  // O SUBATOR que a ordem manda cunhar reserva a MESMA tarefa: antes do conserto, a lease do
  // pai (que nao deveria existir) recusava com "veredito em curso por agente-1".
  const subator = pai.ordem.subator;
  assert.ok(subator, "a ordem de escalada tem de nomear o subator a cunhar");
  const filho = await despertar({ root, ator: subator, tarefa: "T-820", reservar: true });
  assert.ok(filho.ordem, "o subator tem de conseguir reservar a tarefa que a propria ordem do pai mandou destravar");
  assert.equal(filho.ordem.tarefa, "T-820");
  assert.ok(!filho.recusadas.some((x) => x.id === "T-820" && /veredito em curso/.test(x.motivo)), "nao pode ser recusado pela lease que o proprio pai nao deveria ter cunhado");
});

test("OP-552: degrau de veredito NORMAL (sem escalada) continua protegido pela lease", async (t) => {
  // A guarda que este conserto remove e so para `tipo_ordem: escalada_esgotamento`. Um
  // segundo ator tentando o MESMO degrau de veredito, sem esgotamento, ainda tem de ser
  // recusado pela lease do primeiro — senao dois atores julgam o mesmo merito ao mesmo tempo.
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  await entregar(root, "T-821", "tarefa em degrau de veredito normal", "executor-821");
  await transitionTask(root, "T-821", "em_revisao", { reason: "abre merito", ator: "critico-diferente" });
  escreverParecer(raiz, "T-821", { ator: "critico-diferente" });

  const primeiro = await despertar({ root, ator: "critico-a", reservar: true });
  assert.equal(primeiro.ordem.tarefa, "T-821");
  assert.notEqual(primeiro.ordem.tipo_ordem, "escalada_esgotamento");
  assert.ok(primeiro.ordem.lease_veredito_token, "degrau normal continua cunhando a lease");

  const segundo = await despertar({ root, ator: "critico-b" });
  assert.ok(
    segundo.recusadas.some((x) => x.id === "T-821" && /veredito em curso/.test(x.motivo)) || (segundo.ordem && segundo.ordem.tarefa !== "T-821"),
    "um segundo ator nao pode julgar o mesmo merito enquanto a lease do primeiro estiver viva",
  );
});

test("esgotamento: nao esconde a fila servivel, chega ao diretor e nao se realimenta", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-muro-diretor-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const morte = "criterio de teste: a asercao seguinte nao se sustenta";
  try {
    for (const id of ["T-800", "T-801"]) {
      await createTask(root, { morte, id, title: `tarefa ${id}`, role: "agente-cientifico", objective: "o", instructions: "i" });
      await transitionTask(root, id, "contexto_pendente", { reason: "f" });
    }
    // T-800 entra em montagem e passa a PERTENCER a `dono-da-montagem`: desde 2026-08-26 a
    // faixa exige ator, e so o dono a recebe de volta. T-801 fica em `contexto_pendente`,
    // servivel a qualquer um — e o teste mede que ela continua alcancavel.
    await transitionTask(root, "T-800", "montando_contexto", { reason: "f", ator: "dono-da-montagem" });
    // Dois atores distintos batem no mesmo muro e sao barrados: e a definicao do muro depois
    // que a faixa ganhou dono. A recusa grava tentativa — sem isso a contagem nunca sobe e a
    // tarefa nao chega a ninguem.
    for (const ator of ["agente-1", "agente-2"]) await despertar({ root, ator });

    // Propriedade 1 (OP-099): o muro nao pode esconder a fila. Antes do conserto, este ramo
    // fazia `return` e o terceiro ator recebia uma ordem impossivel com trabalho servivel
    // atras dela.
    const terceiro = await despertar({ root, ator: "agente-3", reservar: true });
    assert.equal(terceiro.ordem.tarefa, "T-801");
    assert.equal(terceiro.ordem.papel, "agente-cientifico");
    assert.ok(terceiro.recusadas.some((x) => x.id === "T-800"), "o muro precisa aparecer nomeado em recusadas");

    // Propriedade 2: a tarefa emparedada tem de CHEGAR a quem pode destrava-la. O conserto
    // de OP-099 tirou o `return` e, com ele, a unica rota que levava o muro ao diretor — a
    // mensagem de recusa prometia "aguarda diretor destravar" sem ninguem para destravar.
    // As duas propriedades so foram medidas juntas depois de a interacao criar o buraco.
    fs.rmSync(path.join(root, "T-801"), { recursive: true, force: true });
    // O ator tem de estar ENTRE os barrados para a tarefa ser declarada esgotada para ele:
    // anunciar "sem ator elegivel" a quem e elegivel foi o defeito de 26/ago.
    const tentativasAntes = fs.readFileSync(path.join(root, "T-800", "tentativas.jsonl"), "utf8");
    const quarto = await despertar({ root, ator: "agente-1", reservar: true });
    assert.equal(quarto.ordem.tarefa, "T-800");
    assert.equal(quarto.ordem.papel, "diretor");
    assert.equal(quarto.ordem.proximo_estado, null, "reservar nao pode julgar qual saida cabe");
    assert.match(quarto.ordem.porque, /agente-1, agente-2/);
    assert.equal(quarto.ordem.tipo_ordem, "escalada_esgotamento");
    assert.equal(fs.readFileSync(path.join(root, "T-800", "tentativas.jsonl"), "utf8"), tentativasAntes, "servir a escalada nao grava uma tentativa nova no estado que diagnosticou");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("regra do vazio: pesquisa com artefato passa a frente do defeito de rastreabilidade, e o bloqueante nao sai da frente", () => {
  const { CLASSE, classeDeTriagem, ordemEfetiva } = require("../ferramentas/planejar.js");
  const { regraDoVazio } = require("../ferramentas/retrospectiva.js");

  // As cinco classes da secao 4 do papel do planejador, com os sinais MECANICOS que as
  // separam: entidade com parecer bloqueante aberto (classe 1) e caminho que resolve em
  // disco (classe 3). Antes disto o codigo ordenava por tres baldes de `tipo`, e em
  // 2026-08-15 a triagem encheu as vagas com defeitos enquanto 5 pesquisas com artefato
  // pronto ficavam atras de 11 defeitos de rastreabilidade (OP-091).
  const bloqueados = new Set(["C-020"]);
  const comBloqueio = { tipo: "defeito", titulo: "C-020 confirmado sem evidencia", oportunidade: "o claim C-020 se apoia em artefato inexistente" };
  const semBloqueio = { tipo: "defeito", titulo: "numero sem fonte", oportunidade: "citacao que nao alcanca" };
  // O caso que a revisao adversarial de 2026-08-16 achou: entidade bloqueada citada como
  // PRECEDENTE no custo, nao como alvo. `OP-109` e `OP-112` subiam ao topo absoluto da fila
  // por isso. A versao anterior deste teste usava titulo "algo sobre C-020" e nunca
  // exercitava a distincao — foi escrito para passar, nao para discriminar.
  const soPrecedente = {
    tipo: "defeito", titulo: "programa ausente numa medicao",
    oportunidade: "a medicao nao publica o programa que a produziu",
    custo: "baixo: publicar o script no formato que C-020 ja usa",
  };
  const comArtefato = { tipo: "pesquisa", titulo: "medir", oportunidade: "o dado existe" };
  const semArtefato = { tipo: "pesquisa", titulo: "medir", oportunidade: "precisa produzir o dado antes", artefato: "ausente" };
  const registro = { tipo: "registro", titulo: "anotar" };

  assert.equal(classeDeTriagem(comBloqueio, bloqueados), CLASSE.DEFEITO_BLOQUEIA);
  assert.equal(classeDeTriagem(semBloqueio, bloqueados), CLASSE.DEFEITO_RASTREABILIDADE);
  assert.equal(classeDeTriagem(comArtefato, bloqueados), CLASSE.PESQUISA_COM_ARTEFATO);
  assert.equal(classeDeTriagem(semArtefato, bloqueados), CLASSE.PESQUISA_SEM_ARTEFATO);
  // Precedente citado no custo NAO torna o defeito bloqueante.
  assert.equal(classeDeTriagem(soPrecedente, bloqueados), CLASSE.DEFEITO_RASTREABILIDADE);
  // E 3 contra 4 e DECLARADO, nao adivinhado: o proxy anterior ("cita caminho que existe")
  // errava nos dois sentidos — promovia pesquisa cuja unica citacao era a propria
  // proveniencia, e rebaixava pesquisa com artefato pronto citado sem prefixo de diretorio.
  assert.equal(classeDeTriagem({ tipo: "pesquisa", titulo: "x", artefato: "pronto" }, bloqueados), CLASSE.PESQUISA_COM_ARTEFATO);
  // Valor invalido nao vira classe 4 por acidente: so `ausente` rebaixa.
  assert.equal(classeDeTriagem({ tipo: "pesquisa", titulo: "x", artefato: "talvez" }, bloqueados), CLASSE.PESQUISA_COM_ARTEFATO);
  assert.equal(classeDeTriagem(registro, bloqueados), CLASSE.REGISTRO);

  // Fora de vigor, a ordem e a enumeracao do papel, sem troca.
  for (const c of Object.values(CLASSE)) assert.equal(ordemEfetiva(c, false), c);

  // Em vigor, 2 e 3 trocam — e SO elas.
  assert.ok(ordemEfetiva(CLASSE.PESQUISA_COM_ARTEFATO, true) < ordemEfetiva(CLASSE.DEFEITO_RASTREABILIDADE, true));
  assert.equal(ordemEfetiva(CLASSE.DEFEITO_BLOQUEIA, true), CLASSE.DEFEITO_BLOQUEIA);
  assert.equal(ordemEfetiva(CLASSE.PESQUISA_SEM_ARTEFATO, true), CLASSE.PESQUISA_SEM_ARTEFATO);
  assert.equal(ordemEfetiva(CLASSE.REGISTRO, true), CLASSE.REGISTRO);
  // A classe 1 continua primeiro mesmo em vigor: "pesquisa sobre base contestada nao e
  // pesquisa valida" e frase do proprio protocolo, nao escolha desta implementacao.
  assert.ok(ordemEfetiva(CLASSE.DEFEITO_BLOQUEIA, true) < ordemEfetiva(CLASSE.PESQUISA_COM_ARTEFATO, true));

  // Em vigor exige DOIS pulsos medidos e consecutivos com zero: inverter a ordem por falta
  // de dado seria a mesma falha que a regra existe para acusar.
  const v = regraDoVazio();
  assert.equal(typeof v.emVigor, "boolean");
  assert.ok(Array.isArray(v.pulsos));
  if (v.pulsos.length < 2) assert.equal(v.emVigor, false);
});

test("devolucao por defeito formal: a segunda volta nao deixa o executor se passar por integrador", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-devolucao-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-970", "Tarefa de teste da devolucao formal", "agente-a");
    await transitionTask(root, "T-970", "em_revisao", { reason: "revisao", ator: "agente-b" });
    escreverParecer(raiz, "T-970");
    await transitionTask(root, "T-970", "em_conformidade", { reason: "merito ok", ator: "agente-b" });

    // OP-077/OP-096: devolver por defeito de FORMA sem falhar uma entrega cujo nucleo esta
    // intacto. Antes desta aresta o integrador tinha tres saidas e nenhuma servia: aceitar
    // com o texto errado, falhar, ou editar o artefato do executor.
    const devolvida = await transitionTask(root, "T-970", "devolvida", { reason: "defeito de forma: a secao 5 diz 7 e sao 8", ator: "agente-c" });
    assert.equal(devolvida.state.status, "devolvida");

    // O executor conserta a secao 5. Mesma razao da fixture de T-977: sem o conserto a
    // reentrega e barrada por DEVOLUCAO_SEM_CONSERTO (porta 6), e o que este teste afere e
    // a separacao de atores na segunda volta, nao a guarda de conteudo.
    fs.writeFileSync(path.join(root, "T-970", "outbox", "resultado.md"), "resultado, com 8 na secao 5");

    // E a SEGUNDA volta. `atorDe` varre de tras para frente, e com a rota de T-070 a entrada
    // mais recente em `resultado_entregue` volta a ser a do EXECUTOR (o integrador agora
    // grava `devolvida`) — mas o filtro `estadoOrigem: "executando"` de `ator_entrega`, que
    // OP-077 instalou, continua sendo o que garante isso e por isso segue exercido aqui.
    const volta = await transitionTask(root, "T-970", "reivindicada", { reason: "retomando o conserto", ator: "agente-a", claimTtlMs: 600_000 });
    await transitionTask(root, "T-970", "executando", { claimToken: volta.claimLease.token });
    await transitionTask(root, "T-970", "resultado_entregue", { reason: "conserto entregue", claimToken: volta.claimLease.token, ator: "agente-a" });
    await transitionTask(root, "T-970", "em_revisao", { reason: "segunda revisao", ator: "agente-b" });
    escreverParecer(raiz, "T-970", { ator: "agente-b" });
    await transitionTask(root, "T-970", "em_conformidade", { reason: "merito ok de novo", ator: "agente-b" });
    await assert.rejects(
      () => transitionTask(root, "T-970", "devolvida", { reason: "eu mesmo me devolvo", ator: "agente-a" }),
      (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
      "o executor da entrega nao pode devolver a propria tarefa passando-se por integrador",
    );

    // Ator distinto continua podendo devolver quantas voltas forem precisas.
    const segunda = await transitionTask(root, "T-970", "devolvida", { reason: "ainda falta declarar as truncagens", ator: "agente-c" });
    assert.equal(segunda.state.status, "devolvida");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-139: a ordem nomeia parecer ja escrito, autor e transicao pendente", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-jarevisto-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-980", "Tarefa cujo parecer ja existe", "agente-a");

    // Sem parecer: a ordem pede a revisao, como sempre pediu.
    const { selecionar } = require("../ferramentas/despertar.js");
    // `selecionar` procura pareceres na PASTA MAE da raiz de tarefas — a mesma convencao de
    // `pareceresEm`, que existe para o teste nao depender da fila viva do repositorio.
    const antes = selecionar(root, "agente-b");
    assert.equal(antes.ordem.tarefa, "T-980");
    assert.equal(antes.ordem.papel, "revisor-critico");
    assert.equal(antes.ordem.parecer_ja_escrito, undefined);
    assert.match(antes.ordem.porque, /aguardando parecer/);

    // Com parecer JA escrito, a ordem muda de pedido. Medido em 2026-08-15 (OP-083): T-040
    // estava em `resultado_entregue` com RC-T-040 emitido, e tres atores seguidos recebiam
    // "entrega aguardando parecer de merito" — a fila oferecia trabalho feito, e as tres
    // agendas paravam na mesma entrega sem saber que o parecer existia.
    escreverParecer(raiz, "T-980", { severidade: "maior", ator: "agente-autor", vazio: true });
    const gabarito = selecionar(root, "agente-b");
    assert.doesNotMatch(gabarito.ordem.porque, /nao refaca|JA ESCRITO/);
    assert.equal(gabarito.ordem.parecer_ja_escrito, undefined);
    escreverParecer(raiz, "T-980", { severidade: "maior", ator: "agente-autor" });
    const depois = selecionar(root, "agente-b");
    assert.equal(depois.ordem.tarefa, "T-980");
    assert.ok(depois.ordem.parecer_ja_escrito, "a ordem tem de carregar o parecer que ja existe");
    assert.equal(depois.ordem.parecer_ja_escrito[0].severidade, "maior");
    assert.equal(depois.ordem.parecer_ja_escrito[0].ator, "agente-autor");
    assert.match(depois.ordem.porque, /JA ESCRITO/);
    assert.match(depois.ordem.porque, /escrito por agente-autor/);
    assert.match(depois.ordem.porque, /nao refaca/);
    // O ato que falta e transicionar, e a ordem diz quais saidas existem.
    assert.match(depois.ordem.porque, /em_conformidade/);
    assert.match(depois.ordem.porque, /bloqueada/);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("cada formato tem UM parser: copia divergente e a classe de defeito que reaparece", () => {
  // Em 2026-08-15, `historico.js` ganhou o escape de barra (OP-078) e o defeito continuou
  // vivo: `validar.js` tinha uma COPIA propria do parser da tabela, sem o escape, dando falso
  // positivo "mudou fora do protocolo". Antes disso, `lerAllowlist` foi compartilhada entre
  // `montar-contexto.js` e `tarefas.js` pela mesma razao, e `regraDoVazio` ficou em
  // `retrospectiva.js` em vez de ser reimplementada em `planejar.js`.
  //
  // Consertar as copias nao impede a proxima. Este teste impede: quem escrever um segundo
  // leitor do mesmo formato falha aqui, com o nome do dono do formato na mensagem.
  const dir = path.join(PROJECT_ROOT, "research", "ferramentas");
  const arquivos = fs.readdirSync(dir).filter((f) => f.endsWith(".js"));
  const fonte = new Map(arquivos.map((f) => [f, fs.readFileSync(path.join(dir, f), "utf8")]));

  const DONOS = [
    {
      formato: "tabela de historico (.log.md)",
      dono: "historico.js",
      // Partir a linha da tabela em celulas. Quem faz isto fora do dono tem copia do parser.
      marca: /\.slice\(1,\s*-1\)\s*\.split\(/,
    },
    {
      formato: "documento avaliacao.revisao_critica",
      dono: "revisao-critica.js",
      // Filtrar por tipo_documento e ler severidade/estado e a varredura de pareceres.
      marca: /tipo_documento\s*!==\s*"avaliacao\.revisao_critica"/,
    },
  ];

  for (const { formato, dono, marca } of DONOS) {
    const infratores = [...fonte.entries()]
      .filter(([nome, texto]) => nome !== dono && marca.test(texto))
      .map(([nome]) => nome);
    assert.deepEqual(
      infratores, [],
      `${formato}: o dono e ${dono}, e ${infratores.join(", ")} tem leitor proprio. `
      + "Dois parsers do mesmo formato divergem na primeira mudanca — importe do dono.",
    );
    assert.ok(marca.test(fonte.get(dono)), `${dono} deveria conter o parser de ${formato}`);
  }
});

test("todo bundle entrega a regra 2.10, porque o papel manda nao ler AGENTS.md", async (t) => {
  const f = await fixture(t);
  mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const instrucoes = fs.readFileSync(path.join(f.taskDir, "bundle", "instrucoes.md"), "utf8");

  // `DESPERTAR.md` secao 3 manda o agente do fluxo NAO ler `AGENTS.md` — o papel e
  // autossuficiente. Regra que more so la nao alcanca quem executa, e copiar o texto nos
  // sete documentos de papel criaria sete copias que divergem. Ela e GERADA aqui.
  assert.match(instrucoes, /AGENTS\.md 2\.10/);
  assert.match(instrucoes, /nomeia o comando que a produziu/);
  assert.match(instrucoes, /Se veio de LER e nao de RODAR/);
  // E a regra declara o proprio limite: nao vale para juizo nem para hipotese.
  assert.match(instrucoes, /nao para juizo nem para hipotese/);
  // A instrucao da tarefa continua vindo primeiro: a regra e adendo, nao substituicao.
  assert.ok(instrucoes.indexOf("Leia apenas as fontes congeladas") < instrucoes.indexOf("AGENTS.md 2.10"));
});

test("OP-403: papel exige Git sem shell e guarda antes/depois distinto", () => {
  const papel = fs.readFileSync(path.join(PROJECT_ROOT, "research", "governanca", "papeis", "agente-cientifico.md"), "utf8");
  assert.match(papel, /execFileSync\("git", \[argumentos\.\.\.\]\)/);
  assert.match(papel, /Nao use `execSync\("git \.\.\."\)`/);
  assert.match(papel, /aborta quando as duas versoes sao identicas/);
});

test("OP-495: pergunta 9 alcança ausência e ineditismo contra fonte congelada", () => {
  const papel = fs.readFileSync(path.join(PROJECT_ROOT, "research", "governanca", "papeis", "revisor-critico.md"), "utf8");
  assert.match(papel, /ausência ou ineditismo/);
  assert.match(papel, /artigo externo ou artefato congelado no bundle/);
  assert.match(papel, /nomeia\s+o arquivo e a seção conferida/);
  assert.match(papel, /AGENTS\.md` §§2\.10–2\.11/);
});

test("OP-511: extrator canônico ignora delimitadores em comentário e acusa mutação", () => {
  const arquivos = [
    "research/tarefas/T-114/outbox/codigo/medir-c2-selecao.js",
    "research/tarefas/T-115/outbox/codigo/perturbar-argmax.js",
    "research/tarefas/T-117/outbox/codigo/medir-travessia.js",
  ];
  let exercitadas = 0;
  for (const relativo of arquivos) {
    const fonte = fs.readFileSync(path.join(PROJECT_ROOT, relativo), "utf8");
    for (const nome of listarDeclaracoesJs(fonte)) {
      const original = extrairDeclaracaoJs(fonte, nome);
      assert.ok(original, `${relativo}: ${nome} precisa ser extraível`);
      const pos = fonte.indexOf(original);
      const pivo = Math.max(original.indexOf("{"), original.indexOf("["));
      const mutado = pivo >= 0
        ? `${original.slice(0, pivo + 1)}/* OP-511-mutacao */${original.slice(pivo + 1)}`
        : original.replace(/;$/, " /* OP-511-mutacao */;");
      const copia = fonte.slice(0, pos) + mutado + fonte.slice(pos + original.length);
      assert.notEqual(extrairDeclaracaoJs(copia, nome), original, `${relativo}: ${nome} não pode esconder mutação`);
      exercitadas += 1;
    }
  }
  assert.ok(exercitadas >= 34, `esperadas ao menos 34 declarações, obtidas ${exercitadas}`);

  const t117 = fs.readFileSync(path.join(PROJECT_ROOT, arquivos[2]), "utf8");
  const diagnostico = extrairDeclaracaoJs(t117, "diagnosticoPorW");
  const saida = extrairDeclaracaoJs(t117, "saidaNaoPerturbada");
  assert.match(diagnostico, /Q em \(0; 1\]/);
  assert.doesNotMatch(diagnostico, /function refinar/);
  assert.doesNotMatch(saida, /const ESCADA =/);
});

test("OP-417: só migrada transfere autoridade; fases órfãs são recusadas", (t) => {
  assert.deepEqual([...PHASES], ["legado", "preparada", "validada", "migrada"]);
  const root = temporaryRoot(t);
  for (const fase of ["legado_projetado", "encerrada"]) {
    const manifesto = {
      source: "fixture-propriedade.md",
      records: [{
        entidade: `X-${fase}`, line: 1, fase, origem_atual: "research",
        destino: "research/alvo.md", origem_legada: "", hash_legado: "",
      }],
    };
    assert.throws(() => validateOwnership(manifesto, root), new RegExp(`fase desconhecida '${fase}'`));
  }
  const norma = fs.readFileSync(path.join(PROJECT_ROOT, "research", "governanca", "PROTOCOLO-DE-CONVIVENCIA.md"), "utf8");
  assert.match(norma, /somente `legado \| preparada \| validada \| migrada`/);
  assert.match(norma, /`migrada` é a única fase que transfere autoridade/);
  for (const relativo of ["research/ferramentas/projetar.js", "research/ferramentas/validar.js"]) {
    const codigo = fs.readFileSync(path.join(PROJECT_ROOT, relativo), "utf8");
    assert.doesNotMatch(codigo, /legado_projetado/);
  }
});

test("totalBytes nao conta duas vezes o arquivo que e fonte E manifesto de propriedade", async (t) => {
  const f = await fixture(t);
  // O caso real, medido no bundle de T-042 em 2026-08-16: `research.migracao.propriedade.v1`
  // esta na tabela de Arquivos do manifesto de montagem, o arquivo esta em
  // `bundle/arquivos/research/migracao/propriedade.md`, e ocupa 181.935 dos 387.742 bytes de
  // `arquivos/` — 47% do que o bundle entrega. A justificativa original de OP-095 dizia que
  // esse conteudo "nunca e escrito em arquivo nenhum do bundle", e isso e falso.
  //
  // Aqui o proprio `propriedade.md` da fixture entra tambem como FONTE, declarando-se em si
  // mesmo — que e exatamente a forma do caso real.
  const propriedade = fs.readFileSync(f.ownership);
  const linhas = fs.readFileSync(f.ownership, "utf8").split(/\r?\n/);
  const iLinha = linhas.findIndex((l) => l.startsWith("| entity:migrated |"));
  assert.ok(iLinha > 0, "a fixture precisa da linha de entity:migrated");
  linhas.splice(iLinha + 1, 0, `| entity:prop | obsidian | | legado | propriedade.md | ${sha256(propriedade)} | 2026-08-04T00:00:00Z |`);
  fs.writeFileSync(f.ownership, linhas.join("\n"));

  // O digest da fonte tem de casar o conteudo APOS a edicao acima.
  const depois = fs.readFileSync(f.ownership);
  const man = fs.readFileSync(f.manifest, "utf8").split(/\r?\n/);
  const iMan = man.findIndex((l) => l.startsWith("| entity:migrated |"));
  man.splice(iMan + 1, 0, `| entity:prop | propriedade.md | ${sha256(depois)} | manifesto de propriedade |`);
  fs.writeFileSync(f.manifest, man.join("\n"));

  const r = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });

  // 1. o arquivo E entregue quando e fonte — o que a justificativa original negava.
  assert.ok(fs.existsSync(path.join(f.taskDir, "bundle", "arquivos", "propriedade.md")), "fonte tem de chegar a arquivos/");

  // 2. e entra na conta UMA vez. `totalBytes` mede BYTES DE ORIGEM — tarefa + manifesto de
  // montagem + instrucoes + fontes resolvidas (`montar-contexto.js:486`) —, e nao os bytes
  // gravados no disco: papel.md, contexto.md, prova-contexto.md e manifesto.md sao derivados.
  // Medi a formula antes de asserir sobre ela; a primeira versao deste teste comparava com
  // `arquivos/` e acusava um defeito que nao existia.
  const tarefa = fs.statSync(path.join(f.taskDir, "tarefa.md")).size;
  const manifesto = fs.statSync(f.manifest).size;
  const fontes = r.sources.reduce((soma, x) => soma + fs.statSync(path.join(f.taskDir, "bundle", "arquivos", x.path)).size, 0);
  assert.ok(r.totalBytes > fontes, "as fontes tem de entrar na conta");
  // O ponto: somar `ownershipSource` de novo estouraria a formula. Se ele fosse contado duas
  // vezes, `totalBytes` seria pelo menos `tarefa + manifesto + fontes + arquivo` — e nao e.
  assert.ok(
    r.totalBytes < tarefa + manifesto + fontes + depois.length,
    `totalBytes contou o manifesto de propriedade duas vezes: ${r.totalBytes} contra teto de ${tarefa + manifesto + fontes + depois.length}`,
  );
  // E a fonte aparece UMA vez na lista resolvida, nao duas.
  assert.equal(r.sources.filter((x) => x.path === "propriedade.md").length, 1);

  // 3. e o hash-pin de proveniencia sobrevive: era a outra metade da garantia.
  const prova = fs.readFileSync(path.join(f.taskDir, "bundle", "prova-contexto.md"), "utf8");
  assert.match(prova, new RegExp(`manifesto_propriedade_sha256: ${sha256(depois)}`));
});

// OP-155 e OP-211, quatro instancias medidas (T-038, T-040, T-056, T-046): o integrador
// devolve por defeito formal, ninguem toca a outbox, e a cadeia de julgamento roda de novo.
// A devolucao era desfeita por TRANSICAO em vez de por conserto. Os dois ramos abaixo sao o
// criterio de morte de T-069, e o segundo nao e opcional: guarda testada so no caso que ela
// barra nao foi testada.
test("devolucao por defeito formal so e desfeita por conserto: outbox intocada barra a reentrada, outbox mudada libera", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-devolucao-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    // --- Ramo A: a outbox nao mudou. A reentrada tem de ser RECUSADA. ---
    await entregar(root, "T-960", "Devolucao sem conserto", "exec-A");
    await transitionTask(root, "T-960", "em_revisao", { reason: "primeira revisao", ator: "critico-B" });
    escreverParecer(raiz, "T-960", { severidade: "maior" });
    await transitionTask(root, "T-960", "em_conformidade", { reason: "merito julgado", ator: "critico-B" });
    const devolucao = await transitionTask(root, "T-960", "devolvida", { reason: "defeito formal: secao 3 sem fonte", ator: "integrador-C" });

    // O digest da outbox vai gravado no evento da devolucao: sem isso nao ha contra o que
    // comparar, e a guarda de OP-155 nao teria lastro nenhum.
    assert.match(devolucao.event.payload.outbox_sha256, /^[0-9a-f]{64}$/);

    // E ele sobrevive ao round-trip pelo disco: campo de payload fora da allowlist de
    // `eventFromFile` some na releitura e a cadeia passa a falhar como "Hash invalido".
    const relido = readTask(root, "T-960").events.at(-1);
    assert.equal(relido.payload.outbox_sha256, devolucao.event.payload.outbox_sha256);

    // Com a rota de T-070 o degrau em que a devolucao pode ser desfeita por transicao virou a
    // REENTREGA (`executando -> resultado_entregue`), e nao mais a reentrada no julgamento:
    // e ali que a guarda tem de morder. Chegar ate ele so custa dois degraus de trabalho, e
    // nenhum deles compara byte nenhum — a tarefa anda ate a porta e para nela.
    const t1 = await transitionTask(root, "T-960", "reivindicada", { reason: "retomando", ator: "exec-A", claimTtlMs: 600_000 });
    await transitionTask(root, "T-960", "executando", { claimToken: t1.claimLease.token });
    await assert.rejects(
      () => transitionTask(root, "T-960", "resultado_entregue", { reason: "reentrega com a outbox byte-identica", claimToken: t1.claimLease.token, ator: "exec-A" }),
      (e) => {
        assert.equal(e.code, "DEVOLUCAO_SEM_CONSERTO");
        // A mensagem nomeia o evento da devolucao: era o que faltava em T-046, onde a guarda
        // estava escrita em prosa no motivo e nenhuma linha de codigo a lia.
        assert.match(e.message, new RegExp(`evento ${String(devolucao.event.seq).padStart(6, "0")}`));
        assert.ok(e.message.includes(devolucao.event.eventId));
        return true;
      },
    );

    // --- Ramo B: a outbox mudou. A reentrega tem de ser ACEITA. ---
    fs.writeFileSync(path.join(root, "T-960", "outbox", "resultado.md"), "resultado consertado, com a fonte da secao 3");
    await transitionTask(root, "T-960", "resultado_entregue", { reason: "reentrega apos conserto real", claimToken: t1.claimLease.token, ator: "exec-A" });
    await transitionTask(root, "T-960", "em_revisao", { reason: "reentrada apos conserto real", ator: "critico-B" });
    assert.equal(readTask(root, "T-960").state.status, "em_revisao");

    // Conserto em QUALQUER arquivo da outbox libera, nao so no resultado: o discriminante e
    // o digest da outbox inteira, escolha de OP-155 secao "Risco conhecido".
    escreverParecer(raiz, "T-960", { ator: "critico-B" });
    await transitionTask(root, "T-960", "em_conformidade", { reason: "merito rejulgado", ator: "critico-B" });
    await transitionTask(root, "T-960", "devolvida", { reason: "segundo defeito formal", ator: "integrador-C" });
    const t2 = await transitionTask(root, "T-960", "reivindicada", { reason: "retomando de novo", ator: "exec-A", claimTtlMs: 600_000 });
    await transitionTask(root, "T-960", "executando", { claimToken: t2.claimLease.token });
    await assert.rejects(
      () => transitionTask(root, "T-960", "resultado_entregue", { reason: "segunda reentrega sem conserto", claimToken: t2.claimLease.token, ator: "exec-A" }),
      (e) => e.code === "DEVOLUCAO_SEM_CONSERTO",
    );
    fs.writeFileSync(path.join(root, "T-960", "outbox", "propostas.md"), "---\nid: p\ntipo_documento: operacao.proposta\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Propostas\n");
    await transitionTask(root, "T-960", "resultado_entregue", { reason: "conserto entregue em propostas.md", claimToken: t2.claimLease.token, ator: "exec-A" });
    await transitionTask(root, "T-960", "em_revisao", { reason: "reentrada apos o segundo conserto", ator: "critico-B" });
    assert.equal(readTask(root, "T-960").state.status, "em_revisao");

    // LIMITE DECLARADO: o ramo `em_revisao` da guarda (o que cobre cadeia gravada ANTES de
    // T-070, em que a devolucao apontava para `resultado_entregue`) nao e exercido aqui e
    // nao pode ser: a aresta `em_conformidade -> resultado_entregue` saiu de `NEXT`, entao
    // nenhuma sequencia de transicoes chega mais aquele formato. Exercita-lo exigiria forjar
    // a cadeia de eventos a mao, e isso testaria a fixture, nao a maquina.

    // --- A entrega NORMAL nao e devolucao: `executando -> resultado_entregue` nao prende. ---
    await entregar(root, "T-961", "Entrega normal", "exec-A");
    await transitionTask(root, "T-961", "em_revisao", { reason: "revisao da entrega original", ator: "critico-B" });
    assert.equal(readTask(root, "T-961").state.status, "em_revisao");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-471: reentrega atualiza somente o Markdown alterado", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas"), id = "T-959", dir = path.join(root, id);
  await entregar(root, id, "Metadado da reentrega", "exec-A");
  const documento = (nome, corpo) => `---\nid: ${id}-${nome}\ntipo_documento: operacao.resultado\nestado_documental: ativo\nautoria: Guilherme Farias Lima\natualizado_em: 2026-08-24\n---\n\n${corpo}\n`;
  fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), documento("resultado", "antes"));
  fs.writeFileSync(path.join(dir, "outbox", "nota.md"), documento("nota", "intocada"));
  await transitionTask(root, id, "em_revisao", { reason: "revisao", ator: "critico-B" });
  escreverParecer(raiz, id, { severidade: "maior" });
  await transitionTask(root, id, "em_conformidade", { reason: "merito", ator: "critico-B" });
  const devolucao = await transitionTask(root, id, "devolvida", { reason: "corrigir resultado", ator: "integrador-C", at: "2026-08-29T12:00:00.000Z" });
  assert.match(devolucao.event.payload.outbox_markdown_sha256, /resultado\.md=/);
  assert.match(readTask(root, id).events.at(-1).payload.outbox_markdown_sha256, /nota\.md=/, "fotografia sobrevive ao round-trip");

  const volta = await transitionTask(root, id, "reivindicada", { reason: "retomar", ator: "exec-A", claimTtlMs: 600_000 });
  await transitionTask(root, id, "executando", { claimToken: volta.claimLease.token });
  fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), documento("resultado", "depois"));
  await transitionTask(root, id, "resultado_entregue", { reason: "corrigido", ator: "exec-A", claimToken: volta.claimLease.token, at: "2026-08-30T12:00:00.000Z" });

  assert.match(fs.readFileSync(path.join(dir, "outbox", "resultado.md"), "utf8"), /^atualizado_em: 2026-08-30$/m);
  assert.match(fs.readFileSync(path.join(dir, "outbox", "nota.md"), "utf8"), /^atualizado_em: 2026-08-24$/m, "artefato intocado conserva sua data");
});

test("OP-108, OP-245, OP-357 e OP-380: parecer tem ator, conferencia sem escrita e IDs por rodada", (t) => {
  const raizTemporaria = temporaryRoot(t);
  const ferramentas = path.join(raizTemporaria, "research", "ferramentas");
  fs.cpSync(path.join(PROJECT_ROOT, "research", "ferramentas"), ferramentas, { recursive: true });
  const revisaoCli = path.join(ferramentas, "revisao-critica.js");
  const { conferirCriacao, criar, pareceresEm } = require(revisaoCli);

  const conferencia = conferirCriacao({
    alvo: "T-997",
    severidade: "menor",
    titulo: "parecer conferido sem escrita",
    ator: "critico-conferencia-245",
  });
  assert.equal(conferencia.id, "RC-T-997");
  assert.equal(fs.existsSync(path.join(raizTemporaria, conferencia.arquivo)), false, "conferir nao publica o parecer");
  assert.equal(fs.existsSync(path.join(raizTemporaria, conferencia.arquivo.replace(/\.md$/, ".log.md"))), false, "conferir nao publica historico");
  const conferenciaCli = spawnSync(process.execPath, [
    revisaoCli, "conferir",
    "--alvo", "T-997",
    "--severidade", "menor",
    "--titulo", "parecer conferido sem escrita",
    "--ator", "critico-conferencia-245",
  ], { encoding: "utf8" });
  assert.equal(conferenciaCli.status, 0, conferenciaCli.stderr);
  assert.match(conferenciaCli.stdout, /SEM ESCREVER: RC-T-997/);
  assert.equal(fs.existsSync(path.join(raizTemporaria, conferencia.arquivo)), false, "CLI conferir tambem e somente leitura");

  assert.throws(
    () => criar({ alvo: "T-998", severidade: "menor", titulo: "parecer isolado sem identidade" }),
    /--ator obrigatorio/,
  );
  assert.throws(
    () => criar({
      alvo: "T-998",
      severidade: "menor",
      titulo: "parecer isolado com identidade vazia",
      ator: "   ",
    }),
    /--ator obrigatorio/,
  );
  assert.equal(fs.existsSync(path.join(raizTemporaria, "research", "revisoes")), false);

  const nu = spawnSync(process.execPath, [
    revisaoCli, "criar",
    "--alvo", "T-997",
    "--severidade", "menor",
    "--titulo", "parecer isolado sem valor de ator",
    "--ator",
  ], { encoding: "utf8" });

  assert.notEqual(nu.status, 0);
  assert.match(nu.stderr, /--ator obrigatorio/);
  assert.equal(
    fs.existsSync(path.join(raizTemporaria, "research", "revisoes")),
    false,
    "--ator nu falha antes de qualquer escrita",
  );

  const criado = criar({
    alvo: "T-998",
    severidade: "menor",
    titulo: "parecer isolado com identidade verificavel",
    ator: "critico-roundtrip-108",
  });
  const [relido] = pareceresEm(
    path.join(raizTemporaria, "research"),
    "T-998",
    raizTemporaria,
  );
  assert.equal(relido.ator, "critico-roundtrip-108");
  assert.equal(relido.arquivo, criado.arquivo);
  assert.equal(
    fs.existsSync(path.join(raizTemporaria, criado.arquivo.replace(/\.md$/, ".log.md"))),
    true,
    "o parecer nasce com historico companheiro",
  );

  const segundaRodada = criar({
    alvo: "T-998",
    severidade: "maior",
    titulo: "segundo parecer do mesmo alvo com id proprio",
    ator: "critico-roundtrip-380",
  });
  assert.equal(criado.id, "RC-T-998");
  assert.equal(segundaRodada.id, "RC-T-998-r2");
  assert.equal(
    fs.existsSync(path.join(raizTemporaria, segundaRodada.arquivo.replace(/\.md$/, ".log.md"))),
    true,
  );
});

test("OP-391, OP-392, OP-393 e OP-395: lab nasce pareado e encerra atomicamente uma vez", (t) => {
  const raizTemporaria = temporaryRoot(t);
  const ferramentas = path.join(raizTemporaria, "research", "ferramentas");
  fs.cpSync(path.join(PROJECT_ROOT, "research", "ferramentas"), ferramentas, { recursive: true });
  const { atualizar, criar, encerrar } = require(path.join(ferramentas, "labs.js"));

  const criado = criar({
    nome: "laboratorio atomico",
    objeto: "Medir uma quantidade operacional unica e regeneravel.",
    encerramento: "Encerrar quando a quantidade estiver registrada com fonte.",
    ator: "diretor-A",
  });
  const arquivo = path.join(raizTemporaria, criado.arquivo);
  const historico = arquivo.replace(/\.md$/, ".log.md");
  assert.equal(fs.existsSync(historico), true, "criar pareia lab.md e lab.log.md");

  const antesDaFalha = fs.readFileSync(arquivo, "utf8");
  fs.rmSync(historico, { force: true });
  assert.throws(
    () => atualizar("laboratorio-atomico", { estado: "encerrada", desfecho: "abandonada", ator: "diretor-B" }),
    /historico ausente/,
  );
  assert.equal(fs.readFileSync(arquivo, "utf8"), antesDaFalha, "falha de historico nao altera lab.md");

  createHistory(arquivo, {
    motivo: "historico recriado no fixture para exercitar o encerramento terminal",
    papel: "diretor",
    origem: "fixture OP-391",
    root: raizTemporaria,
  });
  encerrar("laboratorio-atomico", { desfecho: "resolvida", ator: "diretor-A" });
  const encerrado = fs.readFileSync(arquivo, "utf8");
  assert.match(encerrado, /^estado_lab: encerrada$/m);
  assert.match(encerrado, /^desfecho: resolvida$/m);
  assert.match(fs.readFileSync(historico, "utf8"), /\| labs\.js encerrar \|/);
  assert.throws(
    () => encerrar("laboratorio-atomico", { desfecho: "abandonada", ator: "diretor-B" }),
    /ja esta encerrado como 'resolvida'/,
  );
  assert.equal(fs.readFileSync(arquivo, "utf8"), encerrado, "segundo encerramento nao sobrescreve o primeiro");
});

// ---------------------------------------------------------------------------
// `\Z` NAO EXISTE em JavaScript: e o caractere literal `Z` (o habito vem de Python, Ruby e
// PCRE). `labs.js` fechava as duas ancoras de secao com `(?=^## |\Z)`, entao o lookahead so
// fechava quando vinha OUTRA secao `## ` e a ULTIMA secao do arquivo nunca casava. Medido em
// 2026-08-26 nos 18 `lab.md` do repositorio: `## Dados a conferir` e a ultima em TODOS, e
// falhava em TODOS — `atualizar --dados` morria em "secao 'Dados a conferir' ausente".
//
// O caminho `--descartar` casava so por acidente de posicao, e e o pior dos dois: ele usa
// `replace`, que quando nao casa e no-op SILENCIOSO. `despertar.js` prescreve exatamente
// esse comando na ordem 13 ("falha que o lab ainda nao absorveu") e `retrospectiva.js` mede
// a absorcao procurando o id da tarefa dentro do `lab.md` — mover `## Técnicas descartadas`
// para o fim do arquivo bastava para a licao do diretor sumir sem aviso.
//
// Este teste ancora as duas metades: TODA secao do template e trocavel, inclusive a ultima,
// e trocar uma nao mexe nas outras.
test("as cinco secoes do lab sao trocaveis, inclusive a ultima do arquivo, sem tocar nas vizinhas", (t) => {
  const raizTemporaria = temporaryRoot(t);
  const ferramentas = path.join(raizTemporaria, "research", "ferramentas");
  fs.cpSync(path.join(PROJECT_ROOT, "research", "ferramentas"), ferramentas, { recursive: true });
  const { atualizar, criar } = require(path.join(ferramentas, "labs.js"));
  const DATA = "2026-08-26";

  const criado = criar({
    nome: "secoes por linha",
    objeto: "Medir se toda secao do template continua trocavel apos o conserto do fim-de-texto.",
    encerramento: "Encerrar quando as cinco secoes trocarem e as vizinhas sairem intactas.",
    ator: "diretor",
    data: DATA,
  });
  const slugLab = "secoes-por-linha";
  const arquivo = path.join(raizTemporaria, criado.arquivo);
  const historico = arquivo.replace(/\.md$/, ".log.md");

  const cabecalhos = (texto) => texto.split("\n").filter((l) => l.startsWith("## "));
  const corpoDe = (texto, titulo) => {
    const linhas = texto.split("\n");
    const i = linhas.findIndex((l) => l.trim() === `## ${titulo}`);
    assert.notEqual(i, -1, `secao '${titulo}' sumiu do arquivo`);
    let j = i + 1;
    while (j < linhas.length && !linhas[j].startsWith("## ")) j += 1;
    return linhas.slice(i + 1, j).join("\n");
  };

  // A premissa do teste: a secao que o `\Z` nunca alcancava e a ultima, e ela esta na lista.
  assert.equal(cabecalhos(fs.readFileSync(arquivo, "utf8")).at(-1), "## Dados a conferir");

  const SECOES = {
    objeto: "Objeto",
    nao_e: "O que este lab NÃO é",
    heranca: "Herança",
    encerramento: "Critério de encerramento",
    dados: "Dados a conferir",
  };

  for (const [chave, titulo] of Object.entries(SECOES)) {
    const antes = fs.readFileSync(arquivo, "utf8");
    const novo = `corpo novo da secao '${titulo}', escrito por --${chave}.`;
    atualizar(slugLab, { [chave]: novo, ator: "diretor", data: DATA });
    const depois = fs.readFileSync(arquivo, "utf8");
    assert.equal(corpoDe(depois, titulo).trim(), novo, `--${chave} nao trocou '${titulo}'`);
    assert.deepEqual(cabecalhos(depois), cabecalhos(antes), `--${chave} mexeu na lista de secoes`);
    for (const vizinha of Object.values(SECOES)) {
      if (vizinha === titulo) continue;
      assert.equal(
        corpoDe(depois, vizinha),
        corpoDe(antes, vizinha),
        `trocar '${titulo}' alterou '${vizinha}' byte a byte`,
      );
    }
  }

  // Chamada que nao muda um byte nao e um evento: sem a guarda, cada re-execucao da mesma
  // atualizacao empilhava uma entrada de historico descrevendo uma mudanca que nao houve.
  const arquivoAntes = fs.readFileSync(arquivo, "utf8");
  const historicoAntes = fs.readFileSync(historico, "utf8");
  atualizar(slugLab, { dados: corpoDe(arquivoAntes, "Dados a conferir").trim(), ator: "diretor", data: DATA });
  assert.equal(fs.readFileSync(arquivo, "utf8"), arquivoAntes, "repetir a mesma atualizacao mudou o lab.md");
  assert.equal(fs.readFileSync(historico, "utf8"), historicoAntes, "repetir a mesma atualizacao gerou 2a entrada de historico");

  // Agora o caso que morria em silencio: `## Técnicas descartadas` como ULTIMA secao.
  const linhas = arquivoAntes.split("\n");
  const i = linhas.findIndex((l) => l.trim() === "## Técnicas descartadas");
  let j = i + 1;
  while (j < linhas.length && !linhas[j].startsWith("## ")) j += 1;
  const reordenado = [...linhas.slice(0, i), ...linhas.slice(j), ...linhas.slice(i, j)];
  fs.writeFileSync(arquivo, `${reordenado.join("\n").replace(/\s*$/, "")}\n`, "utf8");
  assert.equal(cabecalhos(fs.readFileSync(arquivo, "utf8")).at(-1), "## Técnicas descartadas");

  atualizar(slugLab, { descartar: "tecnica X: divergiu em N=10^6, evidencia em EVD-X-001", ator: "diretor", data: DATA });
  atualizar(slugLab, { descartar: "tecnica Y: custo cubico, evidencia em EVD-Y-001", ator: "diretor", data: DATA });
  const descartadas = corpoDe(fs.readFileSync(arquivo, "utf8"), "Técnicas descartadas");
  assert.match(descartadas, /^- tecnica X: divergiu em N=10\^6, evidencia em EVD-X-001$/m, "--descartar virou no-op na ultima secao");
  assert.match(descartadas, /^- tecnica Y: custo cubico, evidencia em EVD-Y-001$/m, "append-only perdeu a segunda licao");
  assert.match(descartadas, /Append-only/, "append-only apagou o corpo anterior da secao");
});

// ---------------------------------------------------------------------------
// OP-220: `atorDe` devolvia so o ator MAIS RECENTE, entao as trancas de separacao
// valiam so na volta corrente. Da 2a devolucao em diante, o critico e o integrador
// da volta 1 saiam do escopo e podiam executar o conserto que eles proprios exigiram.
//
// A separacao que AGENTS.md 2.5 e PAPEIS.md estabelecem e POR TAREFA, nao por volta:
// a volta 2 e conserto da volta 1, nao obra nova.
// ---------------------------------------------------------------------------

async function voltaDeJulgamento(raiz, root, id, critico, integrador, motivo) {
  await transitionTask(root, id, "em_revisao", { reason: "revisao", ator: critico });
  escreverParecer(raiz, id, { severidade: "maior" });
  await transitionTask(root, id, "em_conformidade", { reason: "merito julgado", ator: critico });
  await transitionTask(root, id, "devolvida", { reason: motivo, ator: integrador });
  assert.equal(readTask(root, id).state.status, "devolvida");
}

async function consertoDoExecutor(root, id, executor, texto) {
  fs.writeFileSync(path.join(root, id, "outbox", "resultado.md"), texto);
  const lease = await transitionTask(root, id, "reivindicada",
    { reason: "retomando para consertar o formal", ator: executor, claimTtlMs: 600_000 });
  await transitionTask(root, id, "executando", { claimToken: lease.claimLease.token });
  await transitionTask(root, id, "resultado_entregue",
    { reason: "formal corrigido", claimToken: lease.claimLease.token, ator: executor });
}

test("OP-220: as trancas de separacao lembram das voltas anteriores, nao so da corrente", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op220-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-220", "Tarefa de teste da memoria entre voltas", "exec-220");

    await voltaDeJulgamento(raiz, root, "T-220", "critico-B", "integrador-C", "defeito formal da volta 1");
    await consertoDoExecutor(root, "T-220", "exec-220", "resultado da volta 1");

    // Volta 2: com `atorDe` singular, depois desta so E e F ficam visiveis.
    await voltaDeJulgamento(raiz, root, "T-220", "critico-E", "integrador-F", "defeito formal da volta 2");

    // O criterio central: os juizes da VOLTA 1 continuam barrados.
    for (const juiz of ["critico-B", "integrador-C"]) {
      await assert.rejects(
        () => transitionTask(root, "T-220", "reivindicada",
          { reason: "conserto", ator: juiz, claimTtlMs: 600_000 }),
        (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
        `${juiz} julgou na volta 1 e nao pode consertar na volta 2`,
      );
    }

    // ...e os da volta corrente tambem, que e a garantia que ja existia.
    for (const juiz of ["critico-E", "integrador-F"]) {
      await assert.rejects(
        () => transitionTask(root, "T-220", "reivindicada",
          { reason: "conserto", ator: juiz, claimTtlMs: 600_000 }),
        (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
        `${juiz} julgou na volta corrente e nao pode consertar`,
      );
    }

    // Criterio 1 da OP-220: a SELECAO tambem tem de lembrar. Sem isto, a tranca so
    // aparece na transicao -- o agente recebe a ordem, trabalha, e leva o erro no fim.
    for (const juiz of ["critico-B", "integrador-C"]) {
      const servida = selecionar(root, juiz);
      assert.notEqual(servida.ordem?.tarefa, "T-220",
        `${juiz} julgou na volta 1 e nao pode receber a ordem de conserto`);
      assert.ok(servida.recusadas.some((r) => r.id === "T-220"),
        `T-220 tem de aparecer em recusadas para ${juiz}: recusar em silencio esconde a fila`);
    }

    // CONTROLE, e ele e o que impede o conserto de virar livelock: o executor original
    // continua podendo consertar. Se esta linha quebrar, a correcao foi longe demais e
    // devolveu a tarefa ao estado que a excecao de T-070 removeu.
    await consertoDoExecutor(root, "T-220", "exec-220", "resultado da volta 2");
    assert.equal(readTask(root, "T-220").state.status, "resultado_entregue");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-220: a projecao expoe os juizes de TODAS as voltas, nao so a ultima", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op220-proj-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-221", "Tarefa de teste da projecao", "exec-221");
    await voltaDeJulgamento(raiz, root, "T-221", "critico-B", "integrador-C", "volta 1");
    await consertoDoExecutor(root, "T-221", "exec-221", "resultado da volta 1");
    await voltaDeJulgamento(raiz, root, "T-221", "critico-E", "integrador-F", "volta 2");

    // `despertar.js` filtra a selecao sobre estes campos. Singulares, ele so exclui quem
    // julgou por ultimo -- a mesma cegueira, um andar acima.
    const tarefa = listTasks(root).find((t) => t.id === "T-221");
    const revisao = [].concat(tarefa.ator_revisao ?? []);
    const devolucao = [].concat(tarefa.ator_devolucao ?? []);
    assert.ok(revisao.includes("critico-B"),
      `ator_revisao devia lembrar da volta 1; veio ${JSON.stringify(tarefa.ator_revisao)}`);
    assert.ok(revisao.includes("critico-E"), "ator_revisao devia conter a volta corrente");
    assert.ok(devolucao.includes("integrador-C"),
      `ator_devolucao devia lembrar da volta 1; veio ${JSON.stringify(tarefa.ator_devolucao)}`);
    assert.ok(devolucao.includes("integrador-F"), "ator_devolucao devia conter a volta corrente");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-406: o executor de uma rodada ANTERIOR nao fecha em_conformidade -> concluida", async () => {
  // Medido ao vivo em T-085: com `atorDe` singular, `executor` valia so a ultima
  // entrega, entao o executor da rodada 1 fechava a aresta TERMINAL sobre uma entrega
  // que continha o proprio resultado.md dele. E a condicao 4 de AGENTS.md 2.5.
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op406-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-406", "Tarefa de teste do eixo executor x integrador", "exec-rodada-1");
    await voltaDeJulgamento(raiz, root, "T-406", "critico-X", "integrador-Y", "defeito formal");

    // Segunda entrega, por OUTRO executor -- e a cadeia que T-085 tinha.
    await consertoDoExecutor(root, "T-406", "exec-rodada-2", "resultado da rodada 2");

    // Julgamento da rodada 2 ate em_conformidade, por um critico que nunca executou.
    await transitionTask(root, "T-406", "em_revisao", { reason: "revisao", ator: "critico-Z" });
    escreverParecer(raiz, "T-406", { severidade: "menor" });
    await transitionTask(root, "T-406", "em_conformidade", { reason: "merito julgado", ator: "critico-Z" });

    // O criterio: o executor da RODADA 1 nao pode atestar o rito da entrega que
    // carrega o trabalho dele. Singular, `executor` valia "exec-rodada-2" e passava.
    await assert.rejects(
      () => transitionTask(root, "T-406", "concluida", { reason: "rito", ator: "exec-rodada-1" }),
      (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
      "exec-rodada-1 entregou nesta tarefa e nao pode fechar a aresta terminal",
    );
    // ...e o da rodada 2 tambem, que ja era barrado antes.
    await assert.rejects(
      () => transitionTask(root, "T-406", "concluida", { reason: "rito", ator: "exec-rodada-2" }),
      (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
    );

    // CONTROLE: um terceiro ator, que nunca executou nem julgou, continua fechando.
    // Sem esta linha o conserto poderia ter barrado todo mundo e ninguem notaria.
    await transitionTask(root, "T-406", "concluida", { reason: "rito conferido", ator: "integrador-W" });
    assert.equal(readTask(root, "T-406").state.status, "concluida");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-435 e OP-442: procuracao nao apaga o executor real da separacao", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op435-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-435", "Entrega por procuracao", "procurador", {
      montador: "executor-real", reivindicador: "executor-real",
    });

    const naRevisao = selecionar(root, "executor-real");
    assert.ok(naRevisao.recusadas.some((x) => x.id === "T-435" && /nao pode julga-la/.test(x.motivo)),
      "o despertar nao pode oferecer o merito ao executor oculto pela procuracao");

    await transitionTask(root, "T-435", "em_revisao", { ator: "critico" });
    escreverParecer(raiz, "T-435");
    await transitionTask(root, "T-435", "em_conformidade", { reason: "merito julgado", ator: "critico" });
    const noTerminal = selecionar(root, "executor-real");
    assert.ok(noTerminal.recusadas.some((x) => x.id === "T-435" && /nao pode julga-la/.test(x.motivo)),
      "o despertar precisa nomear a recusa no degrau terminal");
    await assert.rejects(
      () => transitionTask(root, "T-435", "concluida", { reason: "autoatestado", ator: "executor-real" }),
      (e) => e.code === "SEPARACAO_VIOLADA",
    );
    await transitionTask(root, "T-435", "concluida", { reason: "rito por terceiro", ator: "integrador" });
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-404: em_conformidade sem ator elegivel sai por bloqueada, e nao vira insolvel", async () => {
  // Fechar a memoria de atores (OP-220/OP-406) pode esgotar o conjunto elegivel na aresta
  // TERMINAL, e `em_conformidade` nao esta em BLOQUEAVEIS -- a saida lateral vem de
  // `NEXT.em_conformidade.add("bloqueada")`. Este teste afere que ela existe E que a
  // separacao nao a barra: uma tarefa sem ninguem que possa concluir tem de poder SAIR.
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op404-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-404", "Tarefa de teste da saida lateral", "exec-404");
    await transitionTask(root, "T-404", "em_revisao", { reason: "revisao", ator: "critico-404" });
    escreverParecer(raiz, "T-404", { severidade: "menor" });
    await transitionTask(root, "T-404", "em_conformidade", { reason: "merito julgado", ator: "critico-404" });

    // Os dois unicos atores da tarefa estao esgotados para a aresta terminal.
    for (const ator of ["exec-404", "critico-404"]) {
      await assert.rejects(
        () => transitionTask(root, "T-404", "concluida", { reason: "rito", ator }),
        (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
      );
    }

    // A saida lateral: qualquer um deles pode BLOQUEAR. Bloquear nao e atestar o rito --
    // e declarar que a tarefa nao tem saida com os atores disponiveis, e o achado sobe
    // ao diretor pela oportunidade que a porta exige.
    await transitionTask(root, "T-404", "bloqueada",
      { reason: "sem ator elegivel para a aresta terminal", ator: "critico-404", oportunidade: "OP-404" });
    assert.equal(readTask(root, "T-404").state.status, "bloqueada");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-404: tarefa sem ator elegivel escala ao diretor, em vez de sumir da fila", async () => {
  // O muro (OP-099) so conta quem RECEBEU a ordem e nao andou. Quem e barrado na SELECAO
  // nunca recebe nada, entao nao gastava ciclo -- e tambem nao contava. Resultado medido
  // nas cinco tarefas vivas em `em_conformidade`: zero tentativas gravadas, zero escaladas,
  // e o diretor sem saber que existiam. Este teste afere a contagem que faltava.
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-esgotada-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-405", "Tarefa que esgota os atores", "exec-405");
    await transitionTask(root, "T-405", "em_revisao", { reason: "revisao", ator: "critico-405" });
    escreverParecer(raiz, "T-405", { severidade: "menor" });
    await transitionTask(root, "T-405", "em_conformidade", { reason: "merito julgado", ator: "critico-405" });

    // Primeira passada: cada um e barrado por um motivo proprio e a recusa fica gravada.
    let r = await despertar({ root, ator: "exec-405" });
    assert(r.recusadas.some((x) => x.id === "T-405" && /nao pode julga-la/.test(x.motivo)));
    r = await despertar({ root, ator: "critico-405" });
    assert(r.recusadas.some((x) => x.id === "T-405" && /julgou o merito/.test(x.motivo)));

    // Segunda passada: dois barrados distintos batem ATORES_ANTES_DE_ESCALAR. A tarefa
    // deixa de ser invisivel e vira ordem do diretor -- que tem a saida lateral para
    // `bloqueada` (fora de EXIGEM_ATOR, entao a separacao nao a barra).
    //
    // O esgotamento e servido a quem esta BARRADO. Ate 2026-08-26 a leitura era global e a
    // tarefa sumia da fila de TODO MUNDO: um ator perfeitamente elegivel recebia
    // "sem ator elegivel", sendo ele proprio o ator elegivel. `terceiro-405` e esse caso, e
    // a asercao logo abaixo e a guarda contra a volta do defeito.
    r = await despertar({ root, ator: "exec-405" });
    assert.equal(r.ordem.tarefa, "T-405");
    assert.equal(r.ordem.papel, "diretor");
    assert.equal(r.ordem.proximo_estado, null, "reservar nao pode julgar qual saida cabe");
    assert(/sem ator elegivel/.test(r.ordem.titulo), r.ordem.titulo);

    r = await despertar({ root, ator: "terceiro-405" });
    assert.equal(r.ordem.tarefa, "T-405");
    assert.equal(r.ordem.papel, "revisor-integrador", "ator elegivel recebe a ordem real, nao o esgotamento alheio");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-412: evidencia movida barra a triagem, e recertificar destrava", () => {
  // O envelhecimento medido em 2026-08-25 sobre as 243 abertas: 90 de 219 (41%) tinham um
  // arquivo citado alterado DEPOIS de a OP nascer, e a proporcao subia com a idade --
  // 23% (0-2 dias), 42% (3-7), 47% (8-14). Nada ligava a afirmacao ao que ela mediu, entao
  // o documento continuava `aberta` carregando premissa que ja nao era verdade.
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-evidencia-"));
  try {
    const alvo = path.join(raiz, "medido.js");
    fs.writeFileSync(alvo, "const x = 1;\n");
    const rel = path.relative(process.cwd(), alvo).split(path.sep).join("/");

    // Fora do projeto nao e evidencia deste repositorio.
    assert.equal(digestDe(rel), null, "arquivo fora do raiz do projeto nao deve ser digerido");

    // Dentro do projeto: intacta enquanto ninguem mexe.
    const dentro = "research/ferramentas/evidencia.js";
    const d = digestDe(dentro);
    assert.match(d, /^[0-9a-f]{12}$/);
    let v = aferir({ medido_em: [formatarDeclaracao(dentro, d)] });
    assert.equal(v.desatualizada, false);
    assert.equal(v.intactos.length, 1);
    assert.match(resumo(v), /intacta/);

    // Digest velho = evidencia movida.
    v = aferir({ medido_em: [`${dentro}@000000000000`] });
    assert.equal(v.desatualizada, true);
    assert.equal(v.movidos.length, 1);

    // Arquivo que sumiu e caso proprio: o conserto e reapontar, nao reler.
    v = aferir({ medido_em: ["research/ferramentas/nao-existe.js@abcabcabcabc"] });
    assert.equal(v.sumidos.length, 1);
    assert.equal(v.desatualizada, true);

    // Declarado sem digest nao conta como conferido -- seria o carimbo que o modulo evita.
    v = aferir({ medido_em: [dentro] });
    assert.equal(v.semBase.length, 1);
    assert.equal(v.intactos.length, 0);
    assert.equal(v.desatualizada, false, "sem base nao afirmamos que envelheceu");

    // Ausencia de `medido_em` NAO recusa: retroativo obrigatorio ja mordeu o repo duas vezes.
    v = aferir({});
    assert.equal(v.declarou, false);
    assert.equal(v.desatualizada, false);

    // A triagem: a mesma OP passa ou e recusada so pelo veredito da evidencia.
    const base = {
      id: "OP-999", tipo: "defeito", estado: "aberta", destino: "tarefa",
      titulo: "t", oportunidade: "corpo preenchido", morte: "criterio declarado",
    };
    assert.deepEqual(triar({ ...base, evidencia: aferir({ medido_em: [formatarDeclaracao(dentro, d)] }) }, []), []);
    const recusas = triar({ ...base, evidencia: aferir({ medido_em: [`${dentro}@000000000000`] }) }, []);
    assert.equal(recusas.length, 1);
    assert.match(recusas[0], /MOVIDA/);
    assert.match(recusas[0], /gravar-medicao --id OP-999/);
    // Sem declaracao continua triavel.
    assert.deepEqual(triar({ ...base, evidencia: aferir({}) }, []), []);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

// Z-073 (RES-T-136 secao 3.3). `recertificar` regravava `hash_legado` de toda linha da origem
// editada sem ler a fase; em `migrada` isso troca o que o digest certifica — dos bytes migrados
// para o arquivo de hoje. A guarda separa antes de calcular divergentes e dossies.
test("Z-073: recertificar nunca regrava linha em migrada, e conta as que pulou", () => {
  assert(FASES_NAO_RECERTIFICAVEIS.has("migrada"));
  for (const fase of FASES_NAO_RECERTIFICAVEIS) assert(PHASES.has(fase), `fase ${fase} precisa existir no ledger`);
  const linhas = [
    { entidade: "C-1", fase: "preparada" },
    { entidade: "C-2", fase: "validada" },
    { entidade: "C-3", fase: "migrada" },
    { entidade: "C-4", fase: "legado" },
  ];
  const { recertificaveis, puladas } = separarPorFase(linhas);
  assert.deepEqual(recertificaveis.map((r) => r.entidade), ["C-1", "C-2", "C-4"]);
  assert.deepEqual(puladas.map((r) => r.entidade), ["C-3"]);
});

// Z-006 (migrado de OP-422). O portao lia so o ultimo bloqueio com `.reverse().find`, entao uma
// tarefa bloqueada por DUAS oportunidades diferentes passava depois de superar so a mais
// recente — a anterior continuava aberta e nunca aparecia em lugar nenhum.
test("Z-006: bloqueio anterior ainda aberto nao passa escondido atras do mais recente", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  for (const id of ["OP-901", "OP-902"]) {
    fs.writeFileSync(path.join(oportunidades, `${id}-causa.md`),
      `---\nid: ${id}\ntipo_documento: investigacao.oportunidade\nestado: aberta\n---\n`);
  }
  await createTask(root, { id: "T-906", title: "Dois bloqueios", role: "agente-cientifico", objective: "teste", instructions: "teste", morte: "falha se a causa anterior for ignorada" });
  await transitionTask(root, "T-906", "contexto_pendente");
  await transitionTask(root, "T-906", "montando_contexto", { ator: "montador-906" });
  await transitionTask(root, "T-906", "bloqueada", { ator: "montador-906", reason: "primeira causa", oportunidade: "OP-901" });
  await transitionTask(root, "T-906", "contexto_pendente", { superarBloqueio: "OP-901", ator: "diretor-906", reason: "reescopo contorna a primeira causa sem encerra-la" });
  await transitionTask(root, "T-906", "montando_contexto", { ator: "montador-906" });
  await transitionTask(root, "T-906", "bloqueada", { ator: "montador-906", reason: "segunda causa", oportunidade: "OP-902" });

  // as duas continuam abertas: a mensagem tem de nomear as duas, e nao so a ultima
  await assert.rejects(
    () => transitionTask(root, "T-906", "contexto_pendente", { ator: "diretor-906", reason: "reescopo" }),
    (e) => e.code === "BLOQUEIO_AINDA_ABERTO" && /OP-901/.test(e.message) && /OP-902/.test(e.message),
  );
  // com duas causas abertas, superar em bloco esconderia a que ninguem viu
  await assert.rejects(
    () => transitionTask(root, "T-906", "contexto_pendente", { superarBloqueio: true, ator: "diretor-906", reason: "reescopo por cima das duas causas abertas" }),
    (e) => e.code === "SUPERACAO_INCOMPLETA",
  );
  // nomear so uma tambem nao passa, e o erro diz qual falta
  await assert.rejects(
    () => transitionTask(root, "T-906", "contexto_pendente", { superarBloqueio: "OP-902", ator: "diretor-906", reason: "reescopo nomeando apenas a causa recente" }),
    (e) => e.code === "SUPERACAO_INCOMPLETA" && /OP-901/.test(e.message),
  );
  const superada = await transitionTask(root, "T-906", "contexto_pendente", {
    superarBloqueio: "OP-901,OP-902", ator: "diretor-906", reason: "reescopo contorna as duas causas abertas, ambas nomeadas",
  });
  assert.equal(superada.state.status, "contexto_pendente");
  assert.equal(superada.event.payload.superou_bloqueio, "OP-901,OP-902");
});

// Z-006: causa ja encerrada nao prende mais ninguem, e uma causa aberta sozinha continua
// aceitando `true` — nomear nao acrescentaria informacao nenhuma nesse caso.
test("Z-006: uma causa aberta sozinha ainda passa por --superar-bloqueio true", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  fs.writeFileSync(path.join(oportunidades, "OP-903-causa.md"), "---\nid: OP-903\ntipo_documento: investigacao.oportunidade\nestado: encerrada\n---\n");
  fs.writeFileSync(path.join(oportunidades, "OP-904-causa.md"), "---\nid: OP-904\ntipo_documento: investigacao.oportunidade\nestado: aberta\n---\n");
  await createTask(root, { id: "T-907", title: "Uma encerrada, uma aberta", role: "agente-cientifico", objective: "teste", instructions: "teste", morte: "falha se a encerrada prender" });
  await transitionTask(root, "T-907", "contexto_pendente");
  await transitionTask(root, "T-907", "montando_contexto", { ator: "montador-907" });
  await transitionTask(root, "T-907", "bloqueada", { ator: "montador-907", reason: "causa ja resolvida", oportunidade: "OP-903" });
  await transitionTask(root, "T-907", "contexto_pendente", { ator: "diretor-907", reason: "a causa foi encerrada" });
  await transitionTask(root, "T-907", "montando_contexto", { ator: "montador-907" });
  await transitionTask(root, "T-907", "bloqueada", { ator: "montador-907", reason: "causa viva", oportunidade: "OP-904" });
  const superada = await transitionTask(root, "T-907", "contexto_pendente", {
    superarBloqueio: true, ator: "diretor-907", reason: "uma unica causa aberta, superada deliberadamente",
  });
  assert.equal(superada.event.payload.superou_bloqueio, "OP-904");
});

// Z-005 (migrado de OP-188). `main()` escrevia a projecao incondicionalmente: o gatilho da secao
// 1 de `melhoria-continua.md` nunca era consultado, e a projecao nunca dizia qual item disparou.
test("Z-005: o gatilho da retrospectiva e medido, e os itens manuais nao se inferem sozinhos", (t) => {
  const { ITENS_GATILHO, gatilho } = require("../ferramentas/retrospectiva.js");

  // os quatro itens da secao 1, e so dois sao mecanicos
  assert.deepEqual(Object.keys(ITENS_GATILHO).sort(),
    ["bloqueante_reincidente", "defeito_de_fluxo", "devolucoes", "terminais"]);
  assert.equal(ITENS_GATILHO.terminais.limiar, 10);
  assert.equal(ITENS_GATILHO.devolucoes.limiar, 3);
  assert.equal(ITENS_GATILHO.bloqueante_reincidente.manual, true);
  assert.equal(ITENS_GATILHO.defeito_de_fluxo.manual, true);

  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const medida = (n) => ({ data: "2026-08-26", pulso: { periodo: { inicio: "2026-08-20", fim: "2026-08-26" }, terminais_por_classe: n ? [{ classe: "pesquisa", n }] : [] } });

  // fila parada: nenhum item cruza, e a ferramenta nao inventa gatilho
  const parado = gatilho(medida(0), { root });
  assert.equal(parado.disparou, false);
  assert.deepEqual(parado.cruzados, []);
  assert.equal(parado.medido.terminais, 0);

  // dez terminais cruzam o item mecanico, e o numero fica registrado
  const cheio = gatilho(medida(10), { root });
  assert.equal(cheio.disparou, true);
  assert.equal(cheio.cruzados[0].chave, "terminais");
  assert.equal(cheio.cruzados[0].numero, 10);
  assert.equal(cheio.cruzados[0].declarado, false);

  // nove nao cruzam: o limiar e >= 10, e nove ficaria a um passo de emitir sozinho
  assert.equal(gatilho(medida(9), { root }).disparou, false);

  // item manual so entra quando alguem o declara, e fica marcado como declarado
  const declarado = gatilho(medida(0), { root, gatilho: "defeito_de_fluxo" });
  assert.equal(declarado.disparou, true);
  assert.equal(declarado.cruzados[0].chave, "defeito_de_fluxo");
  assert.equal(declarado.cruzados[0].declarado, true);

  // chave inventada nao vira gatilho
  assert.equal(gatilho(medida(0), { root, gatilho: "porque-sim" }).disparou, false);
});

test("Z-005: a projecao declara qual item do gatilho a produziu", () => {
  const { medir, renderizar } = require("../ferramentas/retrospectiva.js");
  // a forma de `m` vem de `medir()` de proposito: montar o objeto a mao amarraria o teste a
  // trinta campos que nao sao o que ele mede. O que se afirma aqui e so a secao `## Gatilho`.
  const m = medir();
  const g = {
    desde: "2026-08-20", medido: { terminais: 12, devolucoes: 1 }, disparou: true,
    cruzados: [{ chave: "terminais", numero: 12, limiar: 10, texto: "tarefas terminais desde a ultima retrospectiva", declarado: false }],
  };
  const texto = renderizar(m, [], g);
  assert.ok(texto.includes("## Gatilho"));
  assert.ok(texto.includes("**terminais** = 12 (limiar 10)"));
  assert.ok(texto.includes("<!-- gatilho terminais=12 -->"));

  // emitida por --forcar tem de dizer que nao houve gatilho, e nao ficar calada
  const forcada = renderizar(m, [], { desde: "2026-08-20", medido: { terminais: 1, devolucoes: 0 }, disparou: false, cruzados: [] });
  assert.ok(forcada.includes("**nenhum** — emitida com `--forcar`"));
  assert.ok(forcada.includes("forcada=1"));

  // sem `g`, a secao nao aparece: projecao antiga continua renderizavel
  assert.equal(renderizar(m, []).includes("## Gatilho"), false);
});

// Z-003 (migrado de OP-100). Encerrar uma oportunidade nao era um comando: mudava-se o campo
// `estado` a mao, e sem ato nao havia onde conferir nada. O efeito medido foi parecer bloqueante
// que continuava aberto contra a tarefa de origem depois de a causa ter sido consertada fora
// dela — ninguem reavaliava porque ninguem era avisado.
test("Z-003: encerrar oportunidade nomeia os pareceres bloqueantes abertos da origem", (t) => {
  const { encerrarOportunidade } = require("../ferramentas/oportunidades.js");
  const raiz = temporaryRoot(t);
  const ops = path.join(raiz, "research", "oportunidades");
  const revisoes = path.join(raiz, "research", "revisoes");
  fs.mkdirSync(ops, { recursive: true });
  fs.mkdirSync(revisoes, { recursive: true });

  const escreverOp = (id, origem) => {
    const arquivo = path.join(ops, `${id}-causa.md`);
    fs.writeFileSync(arquivo, `---\nid: ${id}\ntipo_documento: investigacao.oportunidade\nestado_documental: ativo\nestado: aberta\norigem: ${origem}\ncriado_em: 2026-08-26\natualizado_em: 2026-08-26\n---\n\n# ${id} — causa\n`);
    fs.writeFileSync(arquivo.replace(/\.md$/, ".log.md"), "# Histórico\n\n## Entradas\n\n| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |\n|--:|------|-------|--------|--------------|--------|---------------|\n");
    return arquivo;
  };
  escreverOp("OP-910", "T-910 (diretor)");
  escreverOp("OP-911", "T-911 (diretor)");
  fs.writeFileSync(path.join(revisoes, "RC-T-910.md"), "---\nid: RC-T-910\ntipo_documento: avaliacao.revisao_critica\nestado_documental: ativo\nalvo_entidade: T-910\nseveridade: bloqueante\nestado: aberta\n---\n\n# RC-T-910\n");
  // parecer resolvido nao prende, e parecer `maior` tambem nao: so bloqueante aberto e porta
  fs.writeFileSync(path.join(revisoes, "RC-T-911.md"), "---\nid: RC-T-911\ntipo_documento: avaliacao.revisao_critica\nestado_documental: ativo\nalvo_entidade: T-911\nseveridade: bloqueante\nestado: resolvida\n---\n\n# RC-T-911\n");

  const motivo = "a causa medida foi consertada fora da tarefa de origem";
  const artefato = "research/tarefas/T-910/outbox/resultado.md";
  assert.throws(
    () => encerrarOportunidade("OP-910", { motivo, artefato, raiz }),
    (e) => /RC-T-910/.test(e.message) && /reavaliado/.test(e.message),
  );
  // parecer resolvido: encerra sem atrito
  const limpa = encerrarOportunidade("OP-911", { motivo, artefato, raiz });
  assert.equal(limpa.pareceres.length, 0);
  assert.match(fs.readFileSync(path.join(ops, "OP-911-causa.md"), "utf8"), /^estado: encerrada$/m);

  // a saida por cima existe, mas fica escrita no historico com o id do parecer
  const porCima = encerrarOportunidade("OP-910", { motivo, artefato, raiz, mesmoComParecer: true });
  assert.deepEqual(porCima.pareceres, ["RC-T-910"]);
  const log = fs.readFileSync(path.join(ops, "OP-910-causa.log.md"), "utf8");
  assert.ok(log.includes("RC-T-910"), "o parecer superado tem de ficar no historico");
  assert.throws(() => encerrarOportunidade("OP-910", { motivo, artefato, raiz }), /ja esta encerrada/);
});

test("Z-003: encerrar exige id valido e motivo com substancia", (t) => {
  const { encerrarOportunidade } = require("../ferramentas/oportunidades.js");
  const raiz = temporaryRoot(t);
  assert.throws(() => encerrarOportunidade("nada", { motivo: "x".repeat(30), raiz }), /--id obrigatorio/);
  assert.throws(() => encerrarOportunidade("OP-912", { motivo: "curto", raiz }), /--motivo obrigatorio/);
});

// Z-065. `oportunidade.schema.md:47` exige que `encerrada` aponte o artefato que a resolveu, e
// nada no caminho de `encerrar` cobrava isso: o unico portao (`pareceresBloqueantesDaOrigem`) so
// dispara quando a `origem` casa `/T-[0-9]{2,}/`, e em `OP-018` ele passou vazio. Medido em
// 2026-09-07: 398 documentos em `encerrada`, 218 sem entrada de historico do ato.
test("Z-065: encerrar exige o artefato que resolveu, e o grava na linha do ato", (t) => {
  const { encerrarOportunidade } = require("../ferramentas/oportunidades.js");
  const raiz = temporaryRoot(t);
  const ops = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(ops, { recursive: true });
  // `origem` SEM `T-NNN`, que e a instancia medida (`OP-018`): ali o portao de parecer nao
  // dispara, e ate Z-065 nao restava nenhuma exigencia no caminho de `encerrar`.
  const arquivo = path.join(ops, "OP-920-causa.md");
  fs.writeFileSync(arquivo, "---\nid: OP-920\ntipo_documento: investigacao.oportunidade\nestado_documental: ativo\nestado: aberta\norigem: retrospectiva:bloqueios-abertos (2026-08-12)\ncriado_em: 2026-09-07\natualizado_em: 2026-09-07\n---\n\n# OP-920 causa\n");
  fs.writeFileSync(arquivo.replace(/\.md$/, ".log.md"), "# Historico\n\n## Entradas\n\n| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |\n|--:|------|-------|--------|--------------|--------|---------------|\n");

  const motivo = "a causa medida foi consertada fora da tarefa de origem";
  assert.throws(() => encerrarOportunidade("OP-920", { motivo, raiz }), /--artefato obrigatorio/);
  assert.throws(() => encerrarOportunidade("OP-920", { motivo, artefato: "  ", raiz }), /--artefato obrigatorio/);
  // `parseArgs` transforma flag sem valor em "true": aceitar isso gravaria rastro falso
  assert.throws(() => encerrarOportunidade("OP-920", { motivo, artefato: "true", raiz }), /--artefato obrigatorio/);

  const feito = encerrarOportunidade("OP-920", { motivo, artefato: "research/ferramentas/validar.js", raiz });
  assert.equal(feito.artefato, "research/ferramentas/validar.js");
  assert.match(fs.readFileSync(arquivo, "utf8"), /^estado: encerrada$/m);
  // o rastro vai na MESMA linha do ato que gravou o estado, e com o prefixo que a guarda de
  // `validar.js` procura
  const log = fs.readFileSync(arquivo.replace(/\.md$/, ".log.md"), "utf8");
  assert.match(log, /artefato: research\/ferramentas\/validar\.js/);
  assert.ok(log.includes(motivo), "o motivo original nao pode ser engolido pelo prefixo");
});

// Z-065, a outra metade. `validar.js:300` declarava em comentario a simetria dos tres rotulos,
// mas so `recusada` e `sem_desfecho` viraram codigo: para `encerrada` nao havia verificacao
// nenhuma. Este teste trava as DUAS coisas ao mesmo tempo — que a guarda cobra o rastro do ato
// novo, E que ela nao reprova o acervo, que e a razao de ela ser datada. Medido em 2026-09-07:
// 398 documentos em `encerrada`, 218 sem entrada de historico do ato; uma guarda no molde exato
// da de `sem_desfecho` reprovaria os 218, que e o oposto do servico dela.
test("Z-065: validar cobra o artefato de 'encerrada' no ato novo, e nao reprova o acervo", (t) => {
  const { validateResearch } = require("../ferramentas/validar.js");
  const { appendHistory } = require("../ferramentas/historico.js");
  const raiz = temporaryRoot(t);
  const ops = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(ops, { recursive: true });
  const arquivo = path.join(ops, "OP-903-fixture.md");
  const historia = `${arquivo.slice(0, -3)}.log.md`;

  // `ato` e null quando o documento foi posto em `encerrada` a mao, que e o caso dos 218.
  const problemas = (ato) => {
    fs.rmSync(historia, { force: true });
    fs.writeFileSync(arquivo, [
      "---", "id: OP-903", "tipo_documento: investigacao.oportunidade", "estado_documental: ativo",
      "autoria: Guilherme Farias Lima", "tipo: defeito", "estado: encerrada",
      "origem: retrospectiva:bloqueios-abertos (2026-08-12)",
      "criado_em: 2026-08-12", "atualizado_em: 2026-09-08", "---", "", "# OP-903 fixture", "",
    ].join("\n"));
    createHistory(arquivo, { motivo: "fixture criada pelo proprio caso de teste", papel: "arquiteto", origem: "operacao.test.js", data: "2026-08-12", root: raiz });
    if (ato) appendHistory(arquivo, { motivo: ato.motivo, papel: "sistema", origem: "oportunidades.js encerrar", tipo: "reclassificacao", data: ato.data });
    return validateResearch(raiz).issues.filter((i) => /OP-903/.test(i) && /exige o artefato/.test(i));
  };

  // o ato novo sem artefato e o unico caso acusado
  assert.ok(
    problemas({ data: "2026-09-08", motivo: "a causa foi consertada fora da tarefa de origem" }).some((i) => /exige o artefato/.test(i)),
    "ato de encerramento posterior ao corte sem 'artefato:' tem de ser acusado",
  );
  assert.deepEqual(
    problemas({ data: "2026-09-08", motivo: "artefato: research/ferramentas/validar.js — a causa foi consertada" }),
    [],
    "o mesmo ato com o rastro tem de passar",
  );
  // ACERVO: as duas formas em que os 398 aparecem no disco, e nenhuma pode ser reprovada
  assert.deepEqual(
    problemas({ data: "2026-09-05", motivo: "encerrada antes de --artefato existir" }),
    [],
    "ato anterior ao corte nao pode ser reprovado: quem o gravou nao tinha como saber",
  );
  assert.deepEqual(problemas(null), [], "documento sem ato nenhum (os 218) nao pode ser reprovado");
});

// Z-004 (migrado de OP-184). O braco 2 do criterio de morte de T-067 era decidivel pela
// aritmetica ANTES de a tarefa rodar: a taxa do ponto mais caro ja executado dava o piso, e o
// ponto pedido custava ordens de grandeza a mais. A tarefa queimou uma rodada confirmando a conta.
test("Z-004: criterio de morte que nomeia faixa exige orcamento declarado com numero", () => {
  const { conferirOrcamento, exigeOrcamento } = require("../ferramentas/planejar.js");

  // o gatilho e a palavra que a norma usa, e nao uma heuristica sobre o formato
  assert.equal(exigeOrcamento("falha se a faixa aritmetica alcancada nao superar m=4"), true);
  assert.equal(exigeOrcamento("FAIXA em maiuscula tambem"), true);
  assert.equal(exigeOrcamento("falha se o valor divergir na terceira casa decimal"), false);
  assert.equal(exigeOrcamento(""), false);
  assert.equal(exigeOrcamento(null), false);

  // criterio sem faixa nao paga pedagio nenhum
  assert.equal(conferirOrcamento({ id: "OP-920", morte: "falha se divergir na terceira casa" }, {}), null);

  // com faixa e sem orcamento, recusa — e a mensagem diz o que fazer
  assert.throws(
    () => conferirOrcamento({ id: "OP-921", morte: "falha se a faixa nao superar m=4" }, {}),
    (e) => /nomeia FAIXA/.test(e.message) && /--orcamento/.test(e.message),
  );

  // orcamento sem numero nao pode ser conferido nem refutado
  assert.throws(
    () => conferirOrcamento({ id: "OP-922", morte: "faixa" }, { orcamento: "vai caber tranquilo" }),
    (e) => /nao tem numero nenhum/.test(e.message),
  );

  // a conta declarada passa, venha da linha de comando ou da secao da oportunidade
  const conta = "107186761 coeficientes a 1,23e5/s = 871 s";
  assert.equal(conferirOrcamento({ id: "OP-923", morte: "faixa" }, { orcamento: conta }), conta);
  assert.equal(conferirOrcamento({ id: "OP-924", morte: "faixa", orcamento: conta }, {}), conta);
});

// A regra "a fila de oportunidades e so ciencia" existia so dentro de `zeladoria.js criar`, que
// recusa o que nao e dela, e nada na ponta de `oportunidades.js`. Medido em 2026-08-26: `OP-466`
// nasceu ali sobre `tarefas.js`, ferramenta do fluxo. A regra vazava a cada rodada dos agentes.
test("o titulo que nomeia so ferramenta do fluxo ou norma e roteado para a zeladoria", () => {
  const { rotaDoTitulo } = require("../ferramentas/oportunidades.js");

  // o caso real que vazou
  const vazou = rotaDoTitulo("julgadoresDaEntrega de tarefas.js:608 conta bloqueio partindo de em_conformidade");
  assert.equal(vazou.fila, "zeladoria");
  assert.equal(vazou.alvo, "tarefas.js");

  for (const titulo of [
    "retrospectiva.js main() emite a projecao sem checar melhoria-continua.md secao 1",
    "AGENTS.md secao 3 nao lista a ferramenta de zeladoria",
    "despertar.js serve ordem sem lease quando proximo_estado e null",
  ]) assert.ok(rotaDoTitulo(titulo), titulo);
});

// O julgamento le so o TITULO, entao e conservador de proposito: o desvio so acontece quando o
// titulo e inequivoco. Errar para o lado da oportunidade mantem o achado na fila que ja existe.
test("o roteamento nao desvia ciencia, nem titulo ambiguo, nem titulo sem arquivo", () => {
  const { rotaDoTitulo } = require("../ferramentas/oportunidades.js");

  // codigo de EXPERIMENTO e instrumento cientifico, e nao ferramenta do fluxo
  assert.equal(rotaDoTitulo("hecke_ap.js:117 testa Number.isInteger sobre divisao BigInt"), null);
  assert.equal(rotaDoTitulo("m2_ec_logdetrend.c:324 testa t_logfit nas tres ramificacoes"), null);

  // dois alvos, vence o mais alto: se um deles e ciencia, fica na oportunidade
  assert.equal(rotaDoTitulo("propor.js grava classe errada e REGISTRY.md fica inconsistente"), null);

  // sem arquivo nomeado nao ha o que julgar, e o padrao e nao mexer
  assert.equal(rotaDoTitulo("o criterio de morte de T-053 e insatisfazivel por construcao"), null);
  assert.equal(rotaDoTitulo(""), null);
  assert.equal(rotaDoTitulo(null), null);
});

// Z-058: `--papel-alvo agente-cientifico` e o autor DECLARANDO a fila, e o desvio le so o titulo,
// que e heuristica. Ate 2026-09-07 a heuristica vencia a declaracao. Medido no caso real: a
// proposta 3 de `T-105` foi decidida por `agente-3` como oportunidade com
// `papel-alvo: agente-cientifico`, e nasceu na zeladoria como `Z-057` porque o titulo nomeia
// `retrospectiva.js`; so voltou para a fila certa quando um zelador a promoveu a mao (`OP-643`).
test("Z-058: papel-alvo cientifico declarado bloqueia o desvio que o titulo sozinho faria", () => {
  const { rotaDoTitulo } = require("../ferramentas/oportunidades.js");

  // o titulo real de Z-057, encurtado: sem a declaracao, o desvio acontece
  const titulo = "o controle shuffle de RES-T-105 nao separa a multiplicidade, e qualquer conserto "
    + "de retrospectiva.js que passe a acusar N estados publicara um N indistinguivel do acaso";
  const semDeclaracao = rotaDoTitulo(titulo);
  assert.equal(semDeclaracao.fila, "zeladoria");
  assert.equal(semDeclaracao.alvo, "retrospectiva.js");

  // com a declaracao, o MESMO titulo fica na oportunidade
  assert.equal(rotaDoTitulo(titulo, "agente-cientifico"), null);
  assert.equal(rotaDoTitulo(titulo, "  agente-cientifico  "), null);

  // CONTROLE, e sem ele a asercao acima passaria contra um codigo que aceitasse `--papel-alvo`
  // qualquer: o corte e estreito, e papel de FLUXO continua sendo desviado. A fila de
  // oportunidades e so ciencia, e e o papel cientifico que a nomeia.
  for (const papel of ["diretor", "planejador", "zelador", "revisor-critico", "", null, undefined]) {
    const r = rotaDoTitulo(titulo, papel);
    assert.ok(r, `papel de fluxo '${papel}' nao pode bloquear o desvio`);
    assert.equal(r.fila, "zeladoria");
  }
});

// Z-010: a porta esta certa, mas derrubar o despertar nao. Medido em 2026-08-26 com
// `--ator agente-3 --reservar`: duas propostas sem `- classe:` em T-053 dispararam
// PROPOSTAS_PENDENTES dentro do `--reservar`, o erro subiu ate o `.catch` de `main`, e o
// processo saiu com exit 1, stdout vazio e nenhuma `ordem` — nem `ordem: null` com
// `recusadas`, que e a forma que DESPERTAR.md secao 2 manda o agente interpretar. O agente
// acordava sem trabalho por causa de um defeito de forma em outra pasta.
test("Z-010: porta batida no --reservar devolve a ordem sem reserva, e nao mata o despertar", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  const L = (a) => a.join(String.fromCharCode(10));

  await entregar(root, "T-710", "Tarefa com proposta pendente", "agente-a");
  const td = path.join(root, "T-710");
  iniciar(td);
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"),
    L(["", "### tarefa: proposta esquecida", "- morte: um criterio qualquer", ""]));

  // A ordem sai. Antes do conserto, esta chamada rejeitava e o processo morria.
  const r = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(r.ordem.tarefa, "T-710");
  assert.equal(r.ordem.papel, "revisor-critico");

  // E sai dizendo que nao reservou, com o codigo da porta e a instrucao que ela ja escreve.
  assert.equal(r.ordem.reserva_recusada.codigo, "PROPOSTAS_PENDENTES");
  assert.equal(r.ordem.reserva_recusada.estado_alvo, "em_revisao");
  assert.match(r.ordem.reserva_recusada.motivo, /propor\.js confirmar/);
  assert.ok(r.recusadas.some((x) => x.id === "T-710" && /PROPOSTAS_PENDENTES/.test(x.motivo)));

  // Nenhuma porta afrouxada: a transicao NAO aconteceu.
  assert.equal(readTask(root, "T-710").state.status, "resultado_entregue");

  // E o caminho de saida continua sendo o que a porta manda: decidir, depois reservar.
  await confirmar(td, { ator: "critico-b", executor: "agente-a", aceitar: "nenhuma", root });
  const depois = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(depois.ordem.reserva_recusada, undefined);
  assert.equal(readTask(root, "T-710").state.status, "em_revisao");
});

// OP-112: as duas chamadas selecionam T-720 antes que qualquer uma atravesse o lock de
// mutacao. A vencedora reserva T-720; a perdedora recebe INVALID_TRANSITION e precisa voltar
// ao seletor, nomear a colisao em `recusadas` e reservar T-721 — nao morrer, nem devolver a
// mesma pasta sob o estado novo.
test("OP-112: perdedor de duas reservas concorrentes recebe a proxima tarefa", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  await entregar(root, "T-720", "Primeira entrega concorrida", "executor-a");
  await entregar(root, "T-721", "Segunda entrega servivel", "executor-a");

  // Z-063: "as duas chamadas" sao duas AGENDAS, e agenda e ator — com o mesmo nome nos dois
  // lados isto pediria que um unico ator recebesse duas ordens na mesma rodada, que e o que
  // DESPERTAR.md secao 7 proibe e a guarda de rodada agora recusa. A colisao que OP-112 mede
  // (perdedor do lock volta ao seletor e pega a proxima) e a mesma com dois atores.
  const resultados = await Promise.all([
    despertar({ root, ator: "critico-b", reservar: true }),
    despertar({ root, ator: "critico-c", reservar: true }),
  ]);

  assert.deepEqual(new Set(resultados.map((r) => r.ordem?.tarefa)), new Set(["T-720", "T-721"]));
  const perdedor = resultados.find((r) => r.ordem?.tarefa === "T-721");
  assert.ok(perdedor.recusadas.some((r) => r.id === "T-720" && /INVALID_TRANSITION/.test(r.motivo)));
  assert.equal(readTask(root, "T-720").state.status, "em_revisao");
  assert.equal(readTask(root, "T-721").state.status, "em_revisao");
});

// Z-063: `DESPERTAR.md` secao 7 diz "uma rodada, uma ordem" e nada em `despertar.js` conferia
// isso — as tres leases existentes sao por TAREFA ou pela FILA, nenhuma por ATOR. Medido em
// T-078 no dia 2026-09-07: `agente-1` chamou `--reservar` tres vezes, a primeira gravou uma
// transicao real e as duas seguintes devolveram uma ordem DIFERENTE, sem recusa e sem rastro.
test("Z-063: a segunda chamada do mesmo ator devolve a MESMA ordem, nao uma segunda", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  await entregar(root, "T-760", "Primeira entrega da rodada", "executor-a");
  await entregar(root, "T-761", "Segunda entrega, que nao pode ser aberta", "executor-a");

  const primeira = await despertar({ root, ator: "critico-b", reservar: true });
  assert.ok(primeira.ordem.tarefa);
  assert.equal(primeira.rodada.repetida, false);
  const aberta = primeira.ordem.tarefa;
  const outra = aberta === "T-760" ? "T-761" : "T-760";

  const segunda = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(segunda.rodada.repetida, true, "a repeticao se declara, nao se disfarca de ordem nova");
  assert.deepEqual(segunda.ordem, primeira.ordem, "identica, byte a byte: o agente que reiniciou retoma o mesmo trabalho");
  assert.equal(readTask(root, outra).state.status, "resultado_entregue", "a outra tarefa nao pode ser aberta na mesma rodada");

  // E o caminho de saida existe e e explicito: encerrada a rodada, a proxima serve trabalho novo.
  assert.match(segunda.rodada.como_encerrar, /lease\.js release/);
  encerrarRodada(root, "critico-b");
  const terceira = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(terceira.ordem.tarefa, outra, "rodada encerrada libera a proxima ordem");
});

// Z-063, contrapartida: a guarda protege o ato de SERVIR trabalho, e ordem que bateu numa porta
// nao serviu nada. Sem esta excecao o proprio caminho de recuperacao que DESPERTAR.md secao 2
// manda ("resolve o que a porta pede, e reserva") ficaria preso na ordem congelada.
test("Z-063: ordem que nao reservou nao consome a rodada", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  await entregar(root, "T-762", "Entrega com proposta pendente", "executor-a");
  const td = path.join(root, "T-762");
  iniciar(td);
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"),
    ["", "### tarefa: proposta esquecida", "- morte: um criterio qualquer", ""].join(String.fromCharCode(10)));

  const batida = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(batida.ordem.reserva_recusada.codigo, "PROPOSTAS_PENDENTES");
  assert.equal(batida.rodada, undefined, "sem reserva, sem rodada consumida");

  await confirmar(td, { ator: "critico-b", executor: "executor-a", aceitar: "nenhuma", root });
  const depois = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(depois.ordem.reserva_recusada, undefined);
  assert.equal(depois.rodada.repetida, false, "a rodada so e consumida quando a ordem de fato reserva");
  assert.equal(readTask(root, "T-762").state.status, "em_revisao");
});

// Z-071: a chamada que segue a porta reavaliava a escada inteira. Medido em 2026-09-10:
// `agente-1` recebeu T-125 com PROPOSTAS_PENDENTES, confirmou as propostas — ja agindo como
// revisor dela — e a segunda chamada trouxe T-077 (escalada) porque a faixa mudou no intervalo.
// Aqui a faixa que aparece no intervalo e a zeladoria, que fica acima de tudo na escada.
test("Z-071: depois de uma porta, a chamada seguinte re-serve a mesma tarefa, nao outra ordem", async (t) => {
  const base = temporaryRoot(t);
  const root = path.join(base, "research", "tarefas");
  const { criar } = require("../ferramentas/zeladoria.js");
  await entregar(root, "T-771", "Entrega com proposta pendente", "executor-a");
  const td = path.join(root, "T-771");
  iniciar(td);
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"),
    ["", "### tarefa: proposta esquecida", "- morte: um criterio qualquer", ""].join(String.fromCharCode(10)));

  const batida = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(batida.ordem.tarefa, "T-771");
  assert.equal(batida.ordem.reserva_recusada.codigo, "PROPOSTAS_PENDENTES");
  assert.match(batida.ordem.reserva_recusada.proxima_chamada, /somente T-771/);

  // No intervalo, nasce trabalho acima na escada.
  criar({ titulo: "corrigir texto operacional de teste", alvo: "research/ferramentas/despertar.js", origem: "Z-071", raiz: path.join(base, "research", "zeladoria"), saida: path.join(base, "fila.md") });
  await confirmar(td, { ator: "critico-b", executor: "executor-a", aceitar: "nenhuma", root });

  const depois = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(depois.ordem.tarefa, "T-771", "a segunda chamada e a mesma rodada: nao pode trazer a zeladoria");
  assert.equal(depois.ordem.reserva_recusada, undefined);
  assert.deepEqual(depois.rodada.apos_porta, { tarefa: "T-771", codigo: "PROPOSTAS_PENDENTES" });
  assert.equal(readTask(root, "T-771").state.status, "em_revisao");

  // CONTROLE: a zeladoria estava de fato acima — outro ator, sem vinculo, a recebe. Sem isto a
  // asercao acima passaria contra um codigo em que a zeladoria nunca teria sido servida.
  const outro = await despertar({ root, ator: "critico-c", reservar: true });
  assert.equal(outro.ordem.papel, "zelador");

  // O vinculo foi consumido pela reserva: a repeticao agora e a ordem servida, identica.
  const repetida = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(repetida.rodada.repetida, true);
  assert.deepEqual(repetida.ordem, depois.ordem);
});

// Z-071, o lado da recusa: se a tarefa vinculada nao produz mais ordem para este ator, a rodada
// termina vazia — e nao cai na escada, que e o encadeamento que o vinculo existe para impedir.
test("Z-071: tarefa vinculada que nao serve mais este ator encerra a rodada, sem outra ordem", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  await entregar(root, "T-772", "Entrega com proposta pendente", "executor-a");
  await entregar(root, "T-773", "Outra entrega servivel", "executor-a");
  const td = path.join(root, "T-772");
  iniciar(td);
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"),
    ["", "### tarefa: proposta esquecida", "- morte: um criterio qualquer", ""].join(String.fromCharCode(10)));

  const batida = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(batida.ordem.tarefa, "T-772");
  assert.equal(batida.ordem.reserva_recusada.codigo, "PROPOSTAS_PENDENTES");

  // No intervalo outro ator leva a tarefa a um estado terminal.
  await confirmar(td, { ator: "critico-b", executor: "executor-a", aceitar: "nenhuma", root });
  await transitionTask(root, "T-772", "em_revisao", { ator: "critico-c" });
  await transitionTask(root, "T-772", "cancelada", { ator: "critico-c", reason: "teste" });

  const depois = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(depois.ordem, null, "a outra entrega nao pode ser servida na mesma rodada");
  assert.ok(depois.recusadas.some((r) => r.id === "rodada" && /Z-071/.test(r.motivo)));
  assert.equal(readTask(root, "T-773").state.status, "resultado_entregue");
});

// OP-358: estes degraus nao podem transicionar ao reservar, porque isso seria julgar. A
// exclusao e uma lease de trabalho separada: duas agendas escolhem T-730, uma marca a visita
// atomicamente e a outra segue para T-731 sem que o estado de nenhuma seja antecipado.
test("OP-358: duas reservas de veredito nao entregam a mesma tarefa", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  await entregar(root, "T-730", "Primeiro parecer em curso", "executor-a");
  await entregar(root, "T-731", "Segundo parecer em curso", "executor-a");
  await transitionTask(root, "T-730", "em_revisao", { ator: "critico-preparo" });
  await transitionTask(root, "T-731", "em_revisao", { ator: "critico-preparo" });

  const resultados = await Promise.all([
    despertar({ root, ator: "critico-b", reservar: true }),
    despertar({ root, ator: "critico-c", reservar: true }),
  ]);

  assert.deepEqual(new Set(resultados.map((r) => r.ordem?.tarefa)), new Set(["T-730", "T-731"]));
  assert.ok(resultados.every((r) => r.ordem.lease_veredito_token));
  assert.ok(resultados.some((r) => r.recusadas.some((x) => x.id === "T-730"
    && /(LOCK_BUSY|veredito em curso)/.test(x.motivo))));
  assert.equal(readTask(root, "T-730").state.status, "em_revisao");
  assert.equal(readTask(root, "T-731").state.status, "em_revisao");
});

// OP-381: a marca nao pode ser apenas dica para o seletor. Enquanto ela esta viva, a
// transicao que consome o degrau exige o token e a mesma identidade que recebeu a ordem.
test("OP-381: terceiro ator nao fecha veredito reservado", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  await entregar(root, "T-740", "Veredito protegido por token", "executor-a");
  await transitionTask(root, "T-740", "em_revisao", { ator: "critico-preparo" });

  const merito = await despertar({ root, ator: "critico-b", reservar: true });
  assert.ok(merito.ordem.lease_veredito_token);
  await assert.rejects(
    transitionTask(root, "T-740", "em_conformidade", { ator: "critico-c", reason: "tentativa concorrente" }),
    (e) => e.code === "VERDICT_LEASE_REQUIRED" && /critico-b/.test(e.message),
  );
  escreverParecer(raiz, "T-740", { ator: "critico-b" });
  await transitionTask(root, "T-740", "em_conformidade", {
    ator: "critico-b", reason: "merito julgado", verdictToken: merito.ordem.lease_veredito_token,
  });

  const rito = await despertar({ root, ator: "integrador-d", reservar: true });
  assert.ok(rito.ordem.lease_veredito_token);
  await assert.rejects(
    transitionTask(root, "T-740", "concluida", { ator: "integrador-e", reason: "tentativa concorrente" }),
    (e) => e.code === "VERDICT_LEASE_REQUIRED" && /integrador-d/.test(e.message),
  );
  await transitionTask(root, "T-740", "concluida", {
    ator: "integrador-d", reason: "rito atestado", verdictToken: rito.ordem.lease_veredito_token,
  });
  assert.equal(readTask(root, "T-740").state.status, "concluida");
});

// A nomeacao de subator saiu da prosa e virou alocacao (2026-08-27). O teste existe porque a
// falha anterior era exatamente "a regra estava escrita e ninguem a conferia": deixa-la de
// novo sem asercao repetiria a causa, nao so o efeito.
test("subator: a ordem de esgotamento aloca o proximo nome livre, e o pai nao escolhe", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-subator-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    // Mesmo fixture do muro de OP-453: T-800 emparedada em `montando_contexto` com dono
    // `agente-1`, e T-801 servivel atras dela para o teste nao cair nos degraus finais de
    // `selecionar()`, que leem o repositorio real.
    const comum = { morte: "criterio de teste: a asercao seguinte nao se sustenta", role: "agente-cientifico", objective: "o", instructions: "i" };
    await createTask(root, { ...comum, id: "T-800", title: "Tarefa impossivel como escrita" });
    await transitionTask(root, "T-800", "contexto_pendente", { reason: "f" });
    await transitionTask(root, "T-800", "montando_contexto", { reason: "f", ator: "agente-1" });
    await createTask(root, { ...comum, id: "T-801", title: "Tarefa servivel depois do muro" });
    await transitionTask(root, "T-801", "contexto_pendente", { reason: "f" });

    // Dois barrados distintos formam o esgotamento para eles.
    await despertar({ root, ator: "agente-2" });
    await despertar({ root, ator: "agente-3" });

    let r = await despertar({ root, ator: "agente-2" });
    assert.equal(r.ordem.papel, "diretor", "esgotamento sobe ao diretor");
    assert.equal(r.ordem.subator, "sub-agente-2-a", "ledger limpo: a primeira letra e 'a'");
    assert.match(r.ordem.porque, /--ator sub-agente-2-a/, "a frase nomeia o nome alocado, nao um molde");
    assert.doesNotMatch(r.ordem.porque, /<letra>/, "molde que obriga o pai a chutar nao volta");

    // O nome queima ao ser USADO. Ate 2026-08-27 nada registrava isso, e `sub-agente-2-a`
    // rodou quatro tarefas distintas (T-053, T-055, T-074, T-107) sob uma identidade so.
    await createTask(root, { ...comum, id: "T-802", title: "Tarefa que o subator toca" });
    await transitionTask(root, "T-802", "contexto_pendente", { reason: "f" });
    await transitionTask(root, "T-802", "montando_contexto", { reason: "f", ator: "sub-agente-2-a" });

    r = await despertar({ root, ator: "agente-2" });
    assert.equal(r.ordem.subator, "sub-agente-2-b", "nome ja gasto no ledger nunca reaparece");

    // Recusa tambem queima: um subator que rodou e disse nao teve contexto proprio igual, e
    // reusar o nome funde os dois contextos do mesmo jeito que uma transicao fundiria.
    fs.appendFileSync(
      path.join(root, "T-801", "tentativas.jsonl"),
      `${JSON.stringify({ ator: "sub-agente-2-b", estado: "contexto_pendente", recusa: true })}\n`,
      "utf8",
    );
    r = await despertar({ root, ator: "agente-2" });
    assert.equal(r.ordem.subator, "sub-agente-2-c", "tentativa e recusa contam junto com os eventos");

    // Profundidade 1 (DESPERTAR.md 5.6): um subator nao cunha juiz novo. `null` codifica
    // isso no campo, e o `porque` manda para 5.5 em vez de mandar gerar.
    assert.equal(nomearSubator(root, "sub-agente-2-a"), null);
    assert.equal(nomearSubator(root, ""), null);

    // Pais distintos nunca colidem, e cada um conta so as proprias letras.
    assert.equal(nomearSubator(root, "agente-9"), "sub-agente-9-a");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-475/OP-485/OP-497/OP-498: subator usa tarefa vinculada e papel derivado do estado atual", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  const comum = { morte: "criterio de teste: a tarefa vinculada nao e servida", role: "agente-cientifico", objective: "o", instructions: "i" };
  await createTask(root, { ...comum, id: "T-800", title: "Tarefa que cunhou o subator" });
  await transitionTask(root, "T-800", "contexto_pendente", { reason: "f" });
  await createTask(root, { ...comum, id: "T-801", title: "Substituta indevida da fila geral" });
  await transitionTask(root, "T-801", "contexto_pendente", { reason: "f" });

  // Duas tentativas historicas continuam visiveis, mas OP-514 nao deixa essa telemetria
  // desviar nem o seletor geral nem o subator vinculado para T-801.
  fs.writeFileSync(path.join(root, "T-800", "tentativas.jsonl"), [
    JSON.stringify({ ator: "agente-1", estado: "contexto_pendente" }),
    JSON.stringify({ ator: "agente-2", estado: "contexto_pendente" }),
    "",
  ].join("\n"));

  const geral = await despertar({ root, ator: "sub-agente-3-a" });
  assert.equal(geral.ordem.tarefa, "T-800", "sem vinculo, telemetria nao fura a prioridade geral");
  assert.deepEqual(geral.ordem.tentativas_sem_progresso, ["agente-1", "agente-2"]);

  const vinculada = await despertar({ root, ator: "sub-agente-3-a", tarefa: "T-800", reservar: true });
  assert.equal(vinculada.ordem.tarefa, "T-800", "o subator recebe a tarefa da ordem do pai");
  assert.equal(readTask(root, "T-800").state.status, "montando_contexto", "a reserva move o alvo, nao a substituta");
  assert.equal(readTask(root, "T-801").state.status, "contexto_pendente", "a fila geral nao paga pela escalada alheia");

  await assert.rejects(
    despertar({ root, ator: "agente-comum", tarefa: "T-801" }),
    /--tarefa e exclusivo do subator/,
    "ator comum nao usa o vinculo para furar prioridade",
  );

  // OP-485: o pai delegou a partir de um estado antigo, mas a tarefa mudou antes de o filho
  // acordar. O filho nao herda o papel antigo nem cai na fila geral; recebe o estado real.
  await createTask(root, { ...comum, id: "T-802", title: "Tarefa cujo estado mudou antes do subator" });
  await transitionTask(root, "T-802", "cancelada", { reason: "o alvo deixou de ser servivel antes da delegacao chegar", ator: "diretor-teste" });
  const obsoleta = await despertar({ root, ator: "sub-agente-3-b", tarefa: "T-802" });
  assert.equal(obsoleta.ordem, null);
  assert.ok(obsoleta.recusadas.some((x) => x.id === "T-802" && /mudou para 'cancelada'.*papel e derivado do estado atual/.test(x.motivo)));
});

test("OP-268/Z-021/OP-514: telemetria conta somente a visita corrente e nao bloqueia", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  const comum = { morte: "criterio de teste: visita antiga volta a formar muro", role: "agente-cientifico", objective: "o", instructions: "i" };
  await createTask(root, { ...comum, id: "T-810", title: "Tarefa que reentrou no mesmo estado" });
  await transitionTask(root, "T-810", "contexto_pendente", { reason: "f" });
  await createTask(root, { ...comum, id: "T-811", title: "Controle servivel depois do muro" });
  await transitionTask(root, "T-811", "contexto_pendente", { reason: "f" });
  const tentativas = path.join(root, "T-810", "tentativas.jsonl");

  // A linha de estado diferente encerra a primeira visita. Com uma tentativa na visita
  // corrente, T-810 continua servivel; a implementacao antiga somava antiga + atual.
  fs.writeFileSync(tentativas, [
    JSON.stringify({ ator: "ator-visita-antiga", estado: "contexto_pendente" }),
    JSON.stringify({ ator: "ator-entre-visitas", estado: "montando_contexto" }),
    JSON.stringify({ ator: "ator-visita-atual", estado: "contexto_pendente" }),
    "",
  ].join("\n"));
  let r = await despertar({ root, ator: "ator-limpo" });
  assert.equal(r.ordem.tarefa, "T-810", "tentativa da visita antiga nao ressuscita");

  // Duas tentativas posteriores a fronteira aparecem na ordem como telemetria da visita
  // corrente; OP-514 impede que elas desviem a tarefa elegivel para T-811.
  fs.writeFileSync(tentativas, [
    JSON.stringify({ ator: "ator-entre-visitas", estado: "montando_contexto" }),
    JSON.stringify({ ator: "ator-a", estado: "contexto_pendente" }),
    JSON.stringify({ ator: "ator-b", estado: "contexto_pendente" }),
    "",
  ].join("\n"));
  r = await despertar({ root, ator: "ator-limpo" });
  assert.equal(r.ordem.tarefa, "T-810", "historico nao substitui a ordem atualmente elegivel");
  assert.deepEqual(r.ordem.tentativas_sem_progresso, ["ator-a", "ator-b"]);
  assert.ok(!r.recusadas.some((x) => x.id === "T-810"));
  // OP-625: repeticao do mesmo ator nao desaparece dentro do Set.
  fs.writeFileSync(tentativas, [
    JSON.stringify({ ator: "ator-antigo", estado: "montando_contexto" }),
    JSON.stringify({ ator: "ator-a", estado: "contexto_pendente" }),
    JSON.stringify({ ator: "ator-a", estado: "contexto_pendente" }),
    JSON.stringify({ ator: "ator-barrado", estado: "contexto_pendente", recusa: true }),
    "",
  ].join("\n"));
  r = await despertar({ root, ator: "ator-limpo" });
  assert.equal(r.ordem.tarefa, "T-810", "repeticao e telemetria, nao escalada");
  assert.deepEqual(r.ordem.tentativas_sem_progresso, ["ator-a"]);
  assert.equal(r.ordem.tentativas_sem_progresso_total, 2, "conta ocorrencias, nao atores nem recusas");
});

// ---------------------------------------------------------------------------------------
// T-170, implementando `DEC-006`: `sem_desfecho` — a saida que a maquina de oportunidades nao
// tinha. `em_tarefa` tinha entrada automatica (`planejar.marcarEmTarefa`) e nenhuma saida, e
// `T-167` mediu 25 oportunidades presas assim, 24 com tarefa `concluida`.
//
// ESTE TESTE REPROVA NA ARVORE SEM O CONSERTO, e reprova por COMPORTAMENTO e nao por simbolo
// ausente. As duas asercoes que caem antes do conserto:
//
//   (b) `validar.js` recusa `estado: sem_desfecho` com "estado de oportunidade invalido" — o
//       documento nao existe para o validador;
//   (c) `despertar.js` descreve a tarefa bloqueada por essa OP com "nao foi localizada em
//       research/oportunidades", frase FALSA: o arquivo esta la e acabou de ser lido. E o ramo
//       vizinho, o de `aceita`/`em_tarefa`, diria "tem tarefa a caminho ou em curso", que e
//       falsa de outro jeito — o rotulo AFIRMA que a tarefa terminou.
//
// As demais travam o que o conserto nao pode quebrar: a OP no estado novo continua fora da
// triagem (senao o laco de recriacao de `DEC-006` secao 2 reabre) e continua sendo bloqueio VIVO.
test("DEC-006/T-170: sem_desfecho e canonico, fica fora da triagem, prende bloqueio e nao e descrito como tarefa a caminho", async (t) => {
  const ESTADO = "sem_desfecho";
  const { STATES: ESTADOS_OP, marcarSemDesfecho } = require("../ferramentas/oportunidades.js");
  const { validateResearch } = require("../ferramentas/validar.js");
  const { ORDEM_OPORTUNIDADE } = require("../ferramentas/painel/quadro.js");

  // (a) canonico nas listas de codigo, e na POSICAO decidida: depois de `em_tarefa`, de onde a
  // aresta sai, e antes das duas que fecham o item.
  assert.ok(ESTADOS_OP.has(ESTADO), `'${ESTADO}' tem de ser estado canonico em oportunidades.js`);
  assert.deepEqual(ORDEM_OPORTUNIDADE, ["aberta", "aceita", "em_tarefa", ESTADO, "recusada", "encerrada"]);
  // A faixa do painel e `lateral` e nao `neutro`: `neutro` e o que a folha chama de "sem estado
  // conhecido", e este estado e conhecido. Lido da fonte porque `publico/` e IIFE de navegador.
  const formato = fs.readFileSync(path.join(PROJECT_ROOT, "research", "ferramentas", "painel", "publico", "formato.js"), "utf8");
  assert.match(formato, new RegExp(`${ESTADO}:\\s*"lateral"`), "o painel tem de pintar o estado novo, e nao cair em 'neutro'");

  // (b) o validador aceita o documento — e continua exigindo a tarefa que terminou sem resolver.
  const raizV = temporaryRoot(t);
  const opsV = path.join(raizV, "research", "oportunidades");
  fs.mkdirSync(opsV, { recursive: true });
  const documento = (corpo) => [
    "---", "id: OP-902", "tipo_documento: investigacao.oportunidade", "estado_documental: ativo",
    "autoria: Guilherme Farias Lima", "tipo: defeito", `estado: ${ESTADO}`, "origem: fixture de T-170",
    "criado_em: 2026-09-07", "atualizado_em: 2026-09-07", "---", "", "# OP-902 — fixture", "", corpo, "",
  ].join("\n");
  const arquivoV = path.join(opsV, "OP-902-fixture.md");
  const historiaV = `${arquivoV.slice(0, -3)}.log.md`;
  const { appendHistory } = require("../ferramentas/historico.js");
  // So as queixas sobre o ESTADO. A raiz temporaria nao tem `RESERVAS.jsonl`, e essa queixa
  // aparece identica antes e depois do conserto — incluir o que nao muda dos dois lados
  // diluiria a asercao que importa.
  //
  // `rastro` escreve o `.log.md` como `oportunidades.js sem-desfecho` o escreve: uma entrada com
  // a origem do ato e a tarefa no motivo. E o que a guarda cobra desde `RC-T-170` achado 3 —
  // antes ela aceitava qualquer `T-NNN` em qualquer posicao, e 636 de 663 documentos do acervo a
  // satisfaziam por acidente (`outbox/codigo/medir-guarda-sem-desfecho.js`, 19:04:32-03:00).
  const problemas = (corpo, rastro) => {
    fs.rmSync(historiaV, { force: true });
    fs.writeFileSync(arquivoV, documento(corpo));
    if (rastro) {
      createHistory(arquivoV, { motivo: "fixture criada pelo proprio caso de teste", papel: "arquiteto", origem: "operacao.test.js", data: "2026-09-07", root: raizV });
      appendHistory(arquivoV, { motivo: rastro, papel: "revisor-integrador", origem: "oportunidades.js sem-desfecho", tipo: "reclassificacao" });
    }
    return validateResearch(raizV).issues
      .filter((i) => /OP-902/.test(i) && /estado de oportunidade invalido|exige o rastro do ato/.test(i));
  };
  assert.deepEqual(
    problemas("Encaminhada para T-902, que terminou sem resolver isto.", "T-902 chegou a 'concluida' sem resolver OP-902: respondeu outra pergunta"),
    [],
    `'${ESTADO}' com o rastro do ato nomeando a tarefa tem de passar no validador`,
  );
  assert.ok(
    problemas("Nada aqui nomeia tarefa alguma.").some((i) => /exige o rastro do ato/.test(i)),
    "rotulo sem referente e o mesmo defeito de 'em_tarefa' sem tarefa: o validador tem de pegar",
  );
  // A asercao que a guarda frouxa NAO passava: citar uma tarefa no corpo, sem o ato que moveu o
  // documento, e exatamente a afirmacao sem referente — o `T-NNN` pode ser qualquer um.
  assert.ok(
    problemas("Duplicata de T-902; nada aqui diz que alguma tarefa terminou sem resolver isto.")
      .some((i) => /exige o rastro do ato/.test(i)),
    "citacao solta no corpo nao e rastro: a guarda tem de cobrar a entrada de historico do ato",
  );

  // (d) a triagem NAO aceita a OP de volta, e isso vale dos dois lados do conserto: e a porta
  // que mantem o laco de recriacao fechado sem depender da guarda de duplicata, medida cega em
  // 29 de 29 casos por `T-167`.
  const candidata = { id: "OP-902", estado: ESTADO, oportunidade: "enunciado", morte: "criterio", tipo: "defeito" };
  assert.ok(triar(candidata, []).some((m) => /nao e candidato/.test(m)), "sem_desfecho nao pode voltar a fila do planejador");

  // (c) o despertar: bloqueio VIVO, e a frase que o explica nao afirma tarefa a caminho nem
  // que a oportunidade nao foi localizada.
  const raizD = temporaryRoot(t), rootD = path.join(raizD, "research", "tarefas");
  const opsD = path.join(raizD, "research", "oportunidades");
  fs.mkdirSync(opsD, { recursive: true });
  escreverOportunidade(opsD, "OP-9021", ESTADO);
  await bloquearParaTeste(rootD, "T-902", "montador-902", "OP-9021", "2026-09-07T10:00:00.000Z");
  const r = await despertar({ root: rootD, ator: "diretor-902" });
  assert.equal(r.ordem.tarefa, "T-902");
  assert.equal(r.ordem.estado_da_oportunidade, ESTADO);
  assert.equal(r.ordem.bloqueio_caiu, false, "nada resolveu a OP, entao a causa do bloqueio nao caiu");
  assert.doesNotMatch(r.ordem.porque, /nao foi localizada em research\/oportunidades/,
    `a OP esta no disco e foi lida: dizer o contrario e afirmacao falsa (${r.ordem.porque})`);
  assert.doesNotMatch(r.ordem.porque, /tem tarefa a caminho ou em curso/,
    `o rotulo afirma que a tarefa terminou: dizer que ela esta a caminho e afirmacao falsa (${r.ordem.porque})`);
  assert.match(r.ordem.porque, /NADA a resolveu/);

  // (e) a entrada no estado e ATO COM RASTRO, no molde de `encerrar`: front matter e historico
  // no mesmo ato. E so a partir de `em_tarefa`, e so com tarefa `concluida` — a faixa
  // `falhou`/`cancelada` e decisao aberta (`DEC-006` secao 6b) e o comando a NOMEIA em vez de
  // estende-la por analogia em silencio.
  const raizA = temporaryRoot(t);
  const rootA = path.join(raizA, "research", "tarefas");
  const opsA = path.join(raizA, "research", "oportunidades");
  fs.mkdirSync(opsA, { recursive: true });
  fs.mkdirSync(rootA, { recursive: true });
  const arquivoA = path.join(opsA, "OP-903-fixture.md");
  fs.writeFileSync(arquivoA, [
    "---", "id: OP-903", "tipo_documento: investigacao.oportunidade", "estado_documental: ativo",
    "autoria: Guilherme Farias Lima", "tipo: defeito", "estado: em_tarefa", "origem: fixture de T-170",
    "criado_em: 2026-09-07", "atualizado_em: 2026-09-07", "---", "", "# OP-903 — fixture", "",
    "## Decisao", "", "Aceita pelo planejador em 2026-09-07. Encaminhada para T-903.", "",
  ].join("\n"));
  createHistory(arquivoA, { motivo: "fixture criada pelo proprio caso de teste", papel: "arquiteto", origem: "operacao.test.js", data: "2026-09-07", root: raizA });

  // T-904 e cancelada: a faixa que DEC-006 secao 6b deixou em aberto. O comando recusa e diz por que.
  await createTask(rootA, { id: "T-904", title: "cancelada", role: "agente-cientifico", objective: "x", instructions: "x", morte: "x" });
  await transitionTask(rootA, "T-904", "cancelada", { ator: "ator-904", reason: "fixture: faixa cancelada" });
  assert.throws(
    () => marcarSemDesfecho("OP-903", { motivo: "a tarefa foi cancelada e nada resolveu isto", tarefa: "T-904", raiz: raizA }),
    /so trata 'concluida'|em aberto|norma nova/,
    "estender a 'cancelada' por analogia e norma nova, e a ferramenta tem de recusar dizendo isso",
  );
  assert.match(fs.readFileSync(arquivoA, "utf8"), /^estado: em_tarefa$/m, "recusa nao pode escrever no documento");

  // T-903 percorre o rito ate `concluida`; so entao o ato passa.
  await entregar(rootA, "T-903", "tarefa que terminou sem resolver OP-903", "agente-a");
  await transitionTask(rootA, "T-903", "em_revisao", { reason: "merito", ator: "agente-b" });
  escreverParecer(path.join(raizA, "research"), "T-903");
  await transitionTask(rootA, "T-903", "em_conformidade", { reason: "merito julgado", ator: "agente-b" });
  await transitionTask(rootA, "T-903", "concluida", { reason: "conformidade atestada", ator: "agente-c" });

  const antes = sha256(fs.readFileSync(arquivoA));
  const movida = marcarSemDesfecho("OP-903", {
    motivo: "T-903 respondeu a pergunta que tinha, e a pergunta nao era esta",
    tarefa: "T-903", papel: "revisor-integrador", raiz: raizA,
  });
  assert.equal(movida.estado_anterior, "em_tarefa");
  assert.equal(movida.estado, ESTADO);
  assert.notEqual(sha256(fs.readFileSync(arquivoA)), antes, "o documento tem de mudar: era isso que nao acontecia");
  assert.match(fs.readFileSync(arquivoA, "utf8"), new RegExp(`^estado: ${ESTADO}$`, "m"));
  const historia = fs.readFileSync(`${arquivoA.slice(0, -3)}.log.md`, "utf8");
  assert.match(historia, /T-903/, "o rastro nomeia a tarefa: estado sem rastro e o defeito, nao o conserto");
  assert.match(historia, /sem-desfecho/);

  // A aresta e uma so: de `em_tarefa`. Repetir o ato na OP ja movida e recusado, e a volta para
  // `aceita`/`aberta` nao existe aqui — `DEC-006` secao 5 a barra enquanto a guarda estiver cega.
  assert.throws(
    () => marcarSemDesfecho("OP-903", { motivo: "tentativa de mover de novo, ja fora de em_tarefa", tarefa: "T-903", raiz: raizA }),
    /unica aresta para 'sem_desfecho' sai de 'em_tarefa'/,
  );
});

// ---------------------------------------------------------------------------------------
// T-177 — a cobranca do quorum de nivel 3 na transicao. RC-T-176 achado 1: `linhagensDaTarefa`
// existia, estava exportada e ninguem a chamava fora da CLI da propria catraca, entao o
// quorum de nivel 3 era prosa. Os dois testes abaixo prendem as duas pontas: a cobranca
// DISPARA quando a entrega toca arquivo guardado por ancora, e NAO dispara quando nao toca.
// ---------------------------------------------------------------------------------------
test("T-177: a cobranca de quorum de nivel 3 e estreita — tarefa que nao toca arquivo ancorado transiciona como sempre", async (t) => {
  const { arquivosNivel3Tocados } = require("../ferramentas/tarefas.js");
  const proj = fs.mkdtempSync(path.join(os.tmpdir(), "research-t177-quorum-"));
  t.after(() => fs.rmSync(proj, { recursive: true, force: true }));
  const raiz = path.join(proj, "research"), root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  // A raiz E copia do repositorio (tem `AGENTS.md`), que e a condicao para a cobranca olhar.
  const agents = path.join(proj, "AGENTS.md");
  fs.copyFileSync(path.join(PROJECT_ROOT, "AGENTS.md"), agents);
  const antigo = new Date("2020-01-01T00:00:00Z");
  fs.utimesSync(agents, antigo, antigo);

  await entregar(root, "T-950", "entrega que nao toca nivel 3", "agente-a");
  await transitionTask(root, "T-950", "em_revisao", { reason: "abre merito", ator: "agente-b" });
  escreverParecer(raiz, "T-950");
  await transitionTask(root, "T-950", "em_conformidade", { reason: "fecha merito", ator: "agente-b" });
  assert.deepEqual(arquivosNivel3Tocados(proj, new Date(Date.now() - 60_000).toISOString()), [], "nenhum arquivo ancorado mudou na janela");
  // Um so rotulo de linhagem entre os tres atores (`agente-a|b|c` colapsam em `agente`), e
  // ainda assim passa: a cobranca de nivel 3 nao se aplica a esta entrega.
  await transitionTask(root, "T-950", "concluida", { reason: "conformidade atestada", ator: "agente-c" });
  assert.equal(readTask(root, "T-950").state.status, "concluida");
});

test("T-177: entrega que toca arquivo ancorado so fecha com 3 linhagens com papel", async (t) => {
  const proj = fs.mkdtempSync(path.join(os.tmpdir(), "research-t177-n3-"));
  t.after(() => fs.rmSync(proj, { recursive: true, force: true }));
  const raiz = path.join(proj, "research"), root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const agents = path.join(proj, "AGENTS.md");
  fs.copyFileSync(path.join(PROJECT_ROOT, "AGENTS.md"), agents);

  // Caso B — a entrega toca `AGENTS.md` e os tres atores sao a MESMA linhagem.
  await entregar(root, "T-951", "entrega que toca nivel 3", "agente-a");
  await transitionTask(root, "T-951", "em_revisao", { reason: "abre merito", ator: "agente-b" });
  escreverParecer(raiz, "T-951");
  await transitionTask(root, "T-951", "em_conformidade", { reason: "fecha merito", ator: "agente-b" });
  const agora = new Date();
  fs.utimesSync(agents, agora, agora);
  await assert.rejects(
    () => transitionTask(root, "T-951", "concluida", { reason: "conformidade atestada", ator: "agente-c" }),
    (e) => e.code === "QUORUM_N3_INSUFICIENTE" && /AGENTS\.md/.test(e.message),
  );
  // A mesma porta responde igual em conferencia: `--dry-run` exerce a cobranca.
  await assert.rejects(
    () => transitionTask(root, "T-951", "concluida", { reason: "so conferindo", ator: "agente-c", dryRun: true }),
    (e) => e.code === "QUORUM_N3_INSUFICIENTE",
  );

  // Caso C — mesma entrega de nivel 3, tres linhagens de verdade: passa.
  await entregar(root, "T-952", "entrega de nivel 3 com quorum", "agente-1");
  await transitionTask(root, "T-952", "em_revisao", { reason: "abre merito", ator: "auditoria" });
  escreverParecer(raiz, "T-952");
  await transitionTask(root, "T-952", "em_conformidade", { reason: "fecha merito", ator: "auditoria" });
  const agora2 = new Date();
  fs.utimesSync(agents, agora2, agora2);
  await transitionTask(root, "T-952", "concluida", { reason: "conformidade atestada", ator: "diretor" });
  assert.equal(readTask(root, "T-952").state.status, "concluida");
});

## research/oportunidades/OP-824-portao-precedencia-js-pos-t-214-perde-hits-legitimos-em-late.md

---
id: OP-824
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: em_tarefa
origem: T-214 (parecer de merito de agente-1)
papel_alvo: zelador
criado_em: 2026-10-04
atualizado_em: 2026-10-04
---

# OP-824 — portao-precedencia.js pos-T-214 perde hits legitimos em LaTeX colado: normalizar remove a barra de comando LaTeX sem inserir espaco (k\ln k vira 'kln k', b\zeta_3 'bzeta 3', \Omega\left 'omegaleft'), e a fronteira de token nao casa mais; medido por agente-1 comparando a versao 2d5804c6 com o vivo 107a90fe: 'ln' em fontes-legadas/brain/REGISTRY.md 14 -> 12 hits (linhas 156, 157), 'zeta' em labs/curvas_elipticas_schoof/MOTOR_SEA_CM_KERNEL.md 15 -> 11, 'omega' em brain/shared/teorias/duas_forcas_padrao_N.md 2 -> 1 (linha 382); conserto natural e em normalizar (trocar a barra por espaco), que T-214 proibia tocar

## Oportunidade

Trocar, em `normalizar` de `research/ferramentas/portao-precedencia.js`, a remocao da barra de comando LaTeX (linha 24, `.replace(/\\([A-Za-z]+)/g, "$1")`) por uma que separe o comando dos vizinhos devolve os hits que a fronteira de token de T-214 passou a perder em LaTeX colado, sem reintroduzir o falso positivo de `MAX_P` em `REGISTRY.md:157`; falso se algum dos hits listados no titulo continuar ausente ou se o de `MAX_P` voltar.

## Por que vale

O portao de precedencia existe para achar precedente; falso negativo e o erro caro dele. Antes de T-214 a substring mascarava a colagem (`kln` contem `ln`); com a fronteira de token, todo termo que no texto aparece logo depois de outro comando LaTeX ou de uma letra (`k\ln k`, `b\zeta_3`, `\Omega\left`, `\ln\ln`) some. O proprio `REGISTRY.md` de T-092 tem o caso (linhas 156 e 157). Medicao: comparacao das duas versoes por `buscar`, script no parecer `RC-T-214` de agente-1, secao Achados.

## Custo estimado

Pequeno: uma linha em `normalizar` e um teste. Caro e o que T-214 ja mostrou: `normalizar` muda a consulta efetiva publicada, e as provas de precedencia gravadas nao se recontam sozinhas.

## Critério de morte

A tarefa derivada falha se, depois do conserto, (1) `buscar --termo ln --em fontes-legadas/brain/REGISTRY.md` nao devolver as linhas 156 e 157; (2) `buscar --termo MAX_P` sobre o mesmo arquivo voltar a devolver a linha 157; (3) algum dos 10 hits de T-092 que sobreviveram a T-214 desaparecer; ou (4) algum teste de `research/testes/operacao.test.js` que passava deixar de passar.

## Busca de duplicata

`grep -il "latex\|barra invertida\|backslash"` nas oportunidades que citam `portao-precedencia` ou `normalizar`: OP-093, OP-147, OP-377, OP-606, OP-611, OP-662 mencionam grafia ou o portao, nenhuma trata colagem de comando LaTeX depois da fronteira de token (leitura dos titulos). OP-804 e a origem de T-214 e trata o falso positivo, o oposto deste achado.

## Decisão

**Aceita pelo planejador em 2026-10-04 por `planejador-g1`.** Encaminhada para `T-216`.

Seis perguntas: (1) criterios vivos — reproduzido hoje: `node research/ferramentas/portao-precedencia.js buscar --termo ln --em fontes-legadas/brain/REGISTRY.md` devolve 12 hits sem 156 e 157; nada ja escrito satisfaz o sucesso. (2) criterio de morte existe e foi reescrito no escopo da tarefa (conserto com instalacao), acrescido do que a OP nao tinha: nenhum hit do vivo pode sumir na varredura ampla e nenhum hit TOKEN INTEIRO da versao pre-T-214 pode ficar perdido, por oraculo pre-registrado independente de normalizar. (3) artefato produzivel: as duas versoes estao no git (`git show 3a14280a~1:research/ferramentas/portao-precedencia.js` -> sha256 2d5804c6...; vivo 107a90fe...). (4) nao e duplicata: T-214 foi devolvida (evento 000010) so para a prosa do passo (5), e o contrato dela proibe tocar normalizar. (5) menor conserto nomeado: a linha 24 de normalizar. (6) cabe num ciclo.

Classe 1 da ordem do papel: regressao em ferramenta viva que aumenta falso negativo em afirmacao de ausencia de precedente (AGENTS.md secao 2.11).

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
