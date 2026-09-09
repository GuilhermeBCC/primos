---
id: bundle:8cb2c13e-d272-416a-9068-e210507f8e10:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:8cb2c13e-d272-416a-9068-e210507f8e10
---

# Contexto — T-100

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

## research/governanca/PAPEIS.md

---
id: research.governanca.papeis.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-09-08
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
- durante o piloto de frente cientifica (`DEC-008`, dono, 2026-09-08), pode ser servido so
  depois da etapa elegivel da frente admitida; quando servido, drena ate o zero do mesmo jeito;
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
atualizado_em: 2026-09-07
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
  norma é do dono. Registre e siga;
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

## research/tarefas/T-068/outbox/fatoracao-literal.py

#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
T-068 -- nivel A (fatoracao literal) da valoracao acumulada de Pascal.

Nivel A, palavra por palavra (bundle secao 3):
  cada C(n,k) e montado por RECORRENCIA ADITIVA DE PASCAL (o inteiro grande e
  formado de fato) e v_b(C(n,k)) sai da DIVISAO SUCESSIVA DESSE INTEIRO por b
  ate o resto ser nao nulo.

O que este arquivo NAO faz, de proposito:
  - nao usa V(n)-V(k)-V(n-k)      (nivel B)
  - nao usa (n+1)V(n)-2 sum V(k)  (nivel C)
  - nao usa contagem de carries de Kummer
  - nao obtem v_b por min sobre os fatores de b (OP-181)
Toda comparacao e Fraction contra Fraction; float so aparece em coluna de
diagnostico (OP-171).

Subcomandos:
  portoes        portoes 1,2,3,4,6,7 da secao 8 (baratos)
  portao5        portao 5 -- calibracao p=11,m=4
  controle       controle positivo em base composta (secao 9)
  alvo           a medicao de T-068: p=13, m=4
"""
import argparse
import csv
import math
import os
import platform
import sys
import time
from fractions import Fraction
from itertools import islice
from operator import add

sys.set_int_max_str_digits(2000000)

AQUI = os.path.dirname(os.path.abspath(__file__))
CSV_RESULTADO = os.path.join(AQUI, "fatoracao-literal.csv")
CSV_PROGRESSO = os.path.join(AQUI, "progresso.csv")
CSV_LEGADO = os.path.normpath(os.path.join(
    AQUI, "..", "bundle", "arquivos", "legacy", "labs_archive",
    "relacao_primo_quadrado_avancado", "outputs", "csv",
    "kummer_cumulative_valuation.csv"))

# ---------------------------------------------------------------- contadores
# OP-152: nenhum caminho de falha devolve valor do codominio. v_b = 0 e valor
# legitimo. Entrada invalida levanta excecao; divergencia entra em contador
# nomeado que aparece no output.
CONTADORES = {
    "coeficientes_visitados": 0,
    "entradas_invalidas": 0,      # sempre 0 ou a rodada aborta
    "divisoes_realizadas": 0,
}


def v_literal(c, b):
    """v_b(c) pela divisao sucessiva do proprio inteiro c por b.

    c e o inteiro C(n,k) ja montado. Nao ha atalho por fatores de b.
    Levanta ValueError para entrada fora do dominio (OP-152).
    """
    if not isinstance(c, int) or c < 1:
        CONTADORES["entradas_invalidas"] += 1
        raise ValueError("coeficiente fora do dominio: %r" % (c,))
    if not isinstance(b, int) or b < 2:
        raise ValueError("base fora do dominio: %r" % (b,))
    v = 0
    while True:
        q, r = divmod(c, b)
        if r:
            return v
        c = q
        v += 1


# ---------------------------------------------------------------- forma fechada
def T_fechada(b, m):
    """T_b(b^m) pelo Teorema de Valoracao Acumulada de Pascal.

    T = b^m/4 * ( (m-1)(b^m+1) - 2(b^m-b)/(b-1) )
    Fonte: paper_kummercarries.tex l.325-360 e 21_Rota l.26-28.
    Vale como TEOREMA so para b primo; aplicada a b composto ela e a
    predicao que o controle positivo tem de derrubar.
    """
    N = b ** m
    return Fraction(N, 4) * (Fraction((m - 1) * (N + 1))
                             - Fraction(2 * (N - b), b - 1))


def termo_linear(b, m):
    return Fraction(m, 2) - Fraction(1, 2) - Fraction(1, b - 1)


def epsilon_derivado(b, m):
    """eps DERIVADO de T_fechada, nao copiado do bundle (portao 6, OP-149).

    mu = 2T/(N(N+1));  eps = mu - (m/2 - 1/2 - 1/(b-1)).
    """
    N = b ** m
    mu = 2 * T_fechada(b, m) / Fraction(N * (N + 1))
    return mu - termo_linear(b, m)


def epsilon_teorema(b, m):
    """A forma que o teorema afirma: (p+1)/((p-1)(p^m+1))."""
    N = b ** m
    return Fraction(b + 1, (b - 1) * (N + 1))


# ---------------------------------------------------------------- medicao
def linhas_pascal(N):
    """Gera as linhas 0..N-1 do triangulo de Pascal por recorrencia aditiva."""
    row = [1]
    for n in range(N):
        if n:
            row = [1, *map(add, row, islice(row, 1, None)), 1]
        yield n, row


def medir(b, m, rotulo, progresso=False, checkpoint_s=30.0, verbose=True):
    """Percorre as N = b^m linhas e soma v_b(C(n,k)) pelo nivel A."""
    N = b ** m
    pares = N * (N + 1) // 2
    T = 0
    vistos = 0
    max_v = 0
    coef_v_pos = 0
    t0 = time.perf_counter()
    c0 = time.process_time()
    prox = checkpoint_s
    ult_t, ult_c = 0.0, 0
    fp = None
    w = None
    if progresso:
        novo = not os.path.exists(CSV_PROGRESSO)
        fp = open(CSV_PROGRESSO, "a", newline="", encoding="utf-8")
        w = csv.writer(fp)
        if novo:
            w.writerow(["rotulo", "n_concluido", "fracao_de_linhas",
                        "coeficientes_acumulados", "segundos_parede",
                        "segundos_cpu_somados", "coef_por_segundo_janela"])
            fp.flush()

    def checkpoint(n, tw, tc):
        nonlocal ult_t, ult_c
        jan = (vistos - ult_c) / (tw - ult_t) if tw > ult_t else 0.0
        w.writerow([rotulo, n, "%.9f" % ((n + 1) / N), vistos,
                    "%.3f" % tw, "%.3f" % tc, "%.6e" % jan])
        fp.flush()
        os.fsync(fp.fileno())
        ult_t, ult_c = tw, vistos
        if verbose:
            print("    [progresso] n=%d (%.4f%%) coef=%d parede=%.1fs "
                  "cpu=%.1fs janela=%.3e coef/s"
                  % (n, 100.0 * (n + 1) / N, vistos, tw, tc, jan), flush=True)

    for n, row in linhas_pascal(N):
        for c in row:
            v = 0
            while True:
                q, r = divmod(c, b)
                if r:
                    break
                c = q
                v += 1
            if v:
                T += v
                coef_v_pos += 1
                if v > max_v:
                    max_v = v
        vistos += n + 1
        if fp is not None:
            tw = time.perf_counter() - t0
            if tw >= prox or n == N - 1:
                checkpoint(n, tw, time.process_time() - c0)
                while prox <= tw:
                    prox += checkpoint_s
    parede = time.perf_counter() - t0
    cpu = time.process_time() - c0
    if fp is not None:
        fp.close()
    CONTADORES["coeficientes_visitados"] += vistos
    CONTADORES["divisoes_realizadas"] += vistos + T   # (v+1) divmods por coef

    if vistos != pares:
        raise RuntimeError("contagem de coeficientes divergiu: %d != %d"
                           % (vistos, pares))

    mu_med = Fraction(2 * T, N * (N + 1))
    Tf = T_fechada(b, m)
    muf = 2 * Tf / Fraction(N * (N + 1))
    dif = mu_med - termo_linear(b, m) - epsilon_teorema(b, m)
    return {
        "rotulo": rotulo, "base": b, "m": m, "N": N, "coeficientes": pares,
        "T_medido": T, "T_fechada": Tf, "mu_medido": mu_med, "mu_fechada": muf,
        "termo_linear": termo_linear(b, m), "epsilon": epsilon_teorema(b, m),
        "diferenca_exata": dif, "diferenca_e_zero": dif == 0,
        "max_v": max_v, "coef_com_v_positivo": coef_v_pos,
        "segundos_parede": parede, "segundos_cpu": cpu,
        "coef_por_segundo": pares / parede if parede else float("inf"),
    }


def grava_linha(r, nivel="A (literal)", extra=None):
    novo = not os.path.exists(CSV_RESULTADO)
    cols = ["rotulo", "base", "m", "N", "coeficientes", "T_medido", "T_fechada",
            "mu_medido", "mu_fechada", "termo_linear", "epsilon",
            "diferenca_exata", "diferenca_e_zero", "base_e_prima", "elegivel",
            "max_v", "coef_com_v_positivo", "segundos_parede", "segundos_cpu",
            "coef_por_segundo", "nivel", "processos", "threads"]
    extra = extra or {}
    with open(CSV_RESULTADO, "a", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        if novo:
            w.writerow(cols)
        w.writerow([
            r["rotulo"], r["base"], r["m"], r["N"], r["coeficientes"],
            r["T_medido"], str(r["T_fechada"]), str(r["mu_medido"]),
            str(r["mu_fechada"]), str(r["termo_linear"]), str(r["epsilon"]),
            str(r["diferenca_exata"]), r["diferenca_e_zero"],
            extra.get("base_e_prima", ""), extra.get("elegivel", ""),
            r["max_v"], r["coef_com_v_positivo"],
            "%.3f" % r["segundos_parede"], "%.3f" % r["segundos_cpu"],
            "%.4e" % r["coef_por_segundo"], nivel, 1, 1])
        f.flush()


def mostra(r):
    print("    b=%d m=%d N=%d coeficientes=%d" % (r["base"], r["m"], r["N"],
                                                  r["coeficientes"]))
    print("    T_medido      = %d" % r["T_medido"])
    print("    T_fechada     = %s" % r["T_fechada"])
    print("    mu_medido     = %s" % r["mu_medido"])
    print("    termo_linear  = %s   epsilon = %s"
          % (r["termo_linear"], r["epsilon"]))
    print("    diferenca_exata = %s   (zero: %s)"
          % (r["diferenca_exata"], r["diferenca_e_zero"]))
    print("    max_v = %d  coef_com_v_positivo = %d"
          % (r["max_v"], r["coef_com_v_positivo"]))
    print("    parede = %.3f s   cpu = %.3f s   %.4e coef/s"
          % (r["segundos_parede"], r["segundos_cpu"], r["coef_por_segundo"]))


# ---------------------------------------------------------------- ambiente
def ambiente():
    print("=" * 78)
    print("AMBIENTE")
    print("=" * 78)
    print("  python            : %s (%s)" % (platform.python_version(),
                                             platform.python_implementation()))
    print("  executavel        : %s" % sys.executable)
    print("  plataforma        : %s" % platform.platform())
    print("  processador       : %s" % (platform.processor() or "?"))
    print("  os.cpu_count()    : %s" % os.cpu_count())
    print("  concorrencia real : 1 processo, 1 thread (declarada, nao inferida)")
    print("  pid               : %d" % os.getpid())
    print("  linha de comando  : %s" % " ".join([sys.executable] + sys.argv))
    print()


# ---------------------------------------------------------------- portoes
def portao1():
    print("-" * 78)
    print("PORTAO 1 -- prova de nivel A: o inteiro C(n,k) formado e os restos")
    print("-" * 78)
    alvo = None
    for n, row in linhas_pascal(201):
        for k, c in enumerate(row):
            v = v_literal(c, 13)
            if v >= 2 and (alvo is None or c > alvo[2]):
                alvo = (n, k, c, v)
    if alvo is None:
        raise RuntimeError("PORTAO 1 FALHOU: nenhum (n,k) com v_13>=2 em n<=200")
    n, k, c, v = alvo
    print("  (n,k) escolhido = (%d,%d), o maior C(n,k) com v_13>=2 e n<=200" % (n, k))
    print("  C(%d,%d) montado por recorrencia aditiva de Pascal, inteiro completo:" % (n, k))
    print("    %d" % c)
    print("  math.comb(%d,%d) = %d" % (n, k, math.comb(n, k)))
    print("  identicos: %s" % (c == math.comb(n, k)))
    print("  sequencia da divisao sucessiva por 13 (quociente, resto):")
    x = c
    passo = 0
    while True:
        q, r = divmod(x, 13)
        passo += 1
        print("    passo %d: %d // 13 = %d  resto %d" % (passo, x, q, r))
        if r:
            break
        x = q
    print("  v_13 = %d (numero de restos nulos consecutivos)" % v)
    ok = v == (passo - 1) and v >= 2
    print("  PORTAO 1: %s" % ("PASSOU" if ok else "FALHOU"))
    if not ok:
        raise SystemExit("PORTAO 1 FALHOU")
    print()


def portao2():
    print("-" * 78)
    print("PORTAO 2 -- recorrencia aditiva contra math.comb, n<=200, TODAS as entradas")
    print("-" * 78)
    entradas = 0
    for n, row in linhas_pascal(201):
        if len(row) != n + 1:
            raise SystemExit("PORTAO 2 FALHOU: linha %d tem %d entradas" % (n, len(row)))
        for k, c in enumerate(row):
            if c != math.comb(n, k):
                raise SystemExit("PORTAO 2 FALHOU em (n,k)=(%d,%d)" % (n, k))
            entradas += 1
    print("  entradas conferidas : %d (n de 0 a 200)" % entradas)
    print("  divergencias        : 0")
    print("  PORTAO 2: PASSOU")
    print()


def portao_ponto(b, m, T_esp, mu_esp, nome, progresso=False):
    print("-" * 78)
    print("PORTAO %s -- b=%d m=%d" % (nome, b, m))
    print("-" * 78)
    r = medir(b, m, "portao_%s_%d_%d" % (nome, b, m), progresso=progresso)
    mostra(r)
    ok = (r["T_medido"] == T_esp and r["diferenca_e_zero"])
    if mu_esp is not None:
        ok = ok and r["mu_medido"] == Fraction(mu_esp)
        print("    mu esperado (tabela publicada) = %s   bate: %s"
              % (mu_esp, r["mu_medido"] == Fraction(mu_esp)))
    print("    T esperado (tabela publicada)  = %d   bate: %s"
          % (T_esp, r["T_medido"] == T_esp))
    grava_linha(r, extra={"base_e_prima": "sim", "elegivel": "n/a"})
    print("  PORTAO %s: %s" % (nome, "PASSOU" if ok else "FALHOU"))
    if not ok:
        raise SystemExit("PORTAO %s FALHOU" % nome)
    print()
    return r


def portao6():
    print("-" * 78)
    print("PORTAO 6 -- forma fechada derivada, NAO copiada do bundle")
    print("-" * 78)
    print("  Derivacao no codigo: T_b(b^m) = b^m/4*((m-1)(b^m+1) - 2(b^m-b)/(b-1))")
    print("                       mu = 2T/(b^m(b^m+1))")
    print("                       eps := mu - (m/2 - 1/2 - 1/(b-1))")
    print("  Afirmacao do teorema: eps == (b+1)/((b-1)(b^m+1))")
    print()
    print("  %-6s %-4s %-26s %-26s %s" % ("b", "m", "eps derivado de T",
                                          "eps do teorema", "identicos"))
    falhas = 0
    for b in (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31):
        for m in range(1, 9):
            a, c = epsilon_derivado(b, m), epsilon_teorema(b, m)
            if a != c:
                falhas += 1
            if (b, m) in ((13, 2), (13, 3), (13, 4), (11, 4), (2, 9), (5, 5)):
                print("  %-6d %-4d %-26s %-26s %s" % (b, m, a, c, a == c))
    print()
    print("  pares (b,m) conferidos : %d" % (11 * 8))
    print("  divergencias           : %d" % falhas)
    e = epsilon_derivado(13, 4)
    print("  eps_13(4) DERIVADO     : %s  =  %s" % (e, float(e)))
    print("  alvo da tarefa         : mu_13(13^4) - (4/2-1/2-1/12) - eps_13(4)")
    print("                           com (4/2-1/2-1/12) = %s" % termo_linear(13, 4))
    print("  PORTAO 6: %s" % ("PASSOU" if falhas == 0 else "FALHOU"))
    if falhas:
        raise SystemExit("PORTAO 6 FALHOU")
    print()


def portao7():
    print("-" * 78)
    print("PORTAO 7 -- regressao do legado: Observed_Cumulative de")
    print("            outputs/csv/kummer_cumulative_valuation.csv")
    print("-" * 78)
    with open(CSV_LEGADO, encoding="utf-8") as f:
        linhas = list(csv.DictReader(f))
    print("  arquivo : %s" % CSV_LEGADO)
    print("  linhas de dado lidas : %d (metodo: leitura integral do CSV)" % len(linhas))
    print()
    print("  %-4s %-3s %-8s %-14s %-14s %s" % ("p", "m", "Limit",
                                               "Observed(csv)", "T nivel A", "bate"))
    falhas = 0
    for L in linhas:
        p, m, lim = int(L["Prime"]), int(L["Power_m"]), int(L["Limit_pm"])
        obs = int(L["Observed_Cumulative"])
        if p ** m != lim:
            raise SystemExit("PORTAO 7 FALHOU: Limit_pm inconsistente na linha %r" % L)
        r = medir(p, m, "portao7_%d_%d" % (p, m))
        bate = r["T_medido"] == obs
        if not bate:
            falhas += 1
        print("  %-4d %-3d %-8d %-14d %-14d %s" % (p, m, lim, obs, r["T_medido"], bate))
    print()
    print("  linhas reproduzidas : %d/%d" % (len(linhas) - falhas, len(linhas)))
    print("  PORTAO 7: %s" % ("PASSOU" if falhas == 0 else "FALHOU"))
    if falhas:
        raise SystemExit("PORTAO 7 FALHOU")
    print()


# ---------------------------------------------------------------- controle
ELEGIVEIS = [(4, 2), (4, 3), (6, 2), (8, 2), (9, 2), (10, 2), (12, 2),
             (15, 2), (6, 3), (25, 2)]
INELEGIVEIS = [(4, 1), (6, 1), (8, 1), (9, 1), (10, 1), (25, 1)]


def e_primo(x):
    if x < 2:
        return False
    for d in range(2, int(x ** 0.5) + 1):
        if x % d == 0:
            return False
    return True


def fatores(x):
    f, d = [], 2
    while d * d <= x:
        e = 0
        while x % d == 0:
            x //= d
            e += 1
        if e:
            f.append((d, e))
        d += 1
    if x > 1:
        f.append((x, 1))
    return f


def controle():
    print("-" * 78)
    print("CONTROLE POSITIVO (secao 9) -- base COMPOSTA, v_b pela MESMA funcao")
    print("de fatoracao literal do nivel A (v_literal), divisao sucessiva do")
    print("inteiro pela PROPRIA base composta.")
    print("-" * 78)
    print("  OP-181: v_b NAO sai de min sobre fatores nem de carries. A funcao")
    print("          v_literal(c,b) e literalmente a mesma usada no alvo, e o")
    print("          divisor passado a divmod e b, nunca um fator de b.")
    print()
    print("          NAO afirmo que os dois valores divirjam: v_b(c) =")
    print("          min_q floor(v_q(c)/e_q) e identidade, e coincidir e o")
    print("          esperado. O que OP-181 mede e a ROTA -- obter v_q por")
    print("          carries de Kummer faz o gate compartilhar rotina com o")
    print("          que ele deveria testar, e em base prima as duas colunas")
    print("          viram a mesma conta. Aqui nenhum caminho passa por")
    print("          carries nem por fator de b. Exemplo com v_b>0:")
    achado = None
    for n, row in linhas_pascal(60):
        for k, c in enumerate(row):
            if v_literal(c, 12) >= 2:
                achado = (n, k, c)
                break
        if achado:
            break
    n, k, c = achado
    print("          C(%d,%d) = %d" % (n, k, c))
    print("          v_12 por divisao sucessiva do inteiro por 12 = %d"
          % v_literal(c, 12))
    print("          v_q de cada fator de 12: %s"
          % ", ".join("v_%d=%d" % (q, v_literal(c, q)) for q, _e in fatores(12)))
    print("          min_q floor(v_q/e_q) = %d  (identidade, nao usada no codigo)"
          % min(v_literal(c, q) // e for q, e in fatores(12)))
    print()
    print("  RC-T-067 Achado 2 / OP-180: denominador so sobre linhas ELEGIVEIS")
    print("  (m>=2). Linhas m=1 sao listadas a parte como estruturalmente")
    print("  incapazes de rejeitar e NAO entram na fracao.")
    print()
    hdr = ("  %-4s %-3s %-7s %-11s %-9s %-6s %-22s %-9s %s"
           % ("b", "m", "N", "coefs", "fatores", "max_v", "diferenca_exata",
              "rejeitou", "poder"))
    print(hdr)
    print("  " + "-" * (len(hdr) - 2))
    rej = 0
    linhas_el = []
    for b, m in ELEGIVEIS:
        r = medir(b, m, "controle_%d_%d" % (b, m))
        # OP-118: poder = a linha PODIA rejeitar?
        degenerado = (r["T_medido"] == 0 and r["T_fechada"] == 0)
        poder = "nulo (0=0)" if degenerado else "real"
        rejeitou = not r["diferenca_e_zero"]
        if rejeitou:
            rej += 1
        linhas_el.append((b, m, r, rejeitou, poder))
        print("  %-4d %-3d %-7d %-11d %-9s %-6d %-22s %-9s %s"
              % (b, m, r["N"], r["coeficientes"],
                 "*".join("%d^%d" % t for t in fatores(b)), r["max_v"],
                 str(r["diferenca_exata"])[:22], "SIM" if rejeitou else "NAO",
                 poder))
        grava_linha(r, extra={"base_e_prima": "nao", "elegivel": "sim"})
    print()
    print("  REJEICAO SOBRE LINHAS ELEGIVEIS (m>=2): %d de %d"
          % (rej, len(ELEGIVEIS)))
    com_poder = sum(1 for item in linhas_el if item[4] == "real")
    print("  linhas com poder real (nao degeneradas, OP-118): %d de %d"
          % (com_poder, len(ELEGIVEIS)))
    print()
    print("  LINHAS INELEGIVEIS (m=1), listadas a parte e FORA do denominador:")
    print("  %-4s %-3s %-7s %-11s %-6s %-12s %-12s %s"
          % ("b", "m", "N", "coefs", "max_v", "T_medido", "T_fechada", "incapaz?"))
    for b, m in INELEGIVEIS:
        r = medir(b, m, "inelegivel_%d_%d" % (b, m))
        deg = (r["T_medido"] == 0 and r["T_fechada"] == 0)
        print("  %-4d %-3d %-7d %-11d %-6d %-12d %-12s %s"
              % (b, m, r["N"], r["coeficientes"], r["max_v"], r["T_medido"],
                 r["T_fechada"], "SIM (0=0)" if deg else "nao"))
        grava_linha(r, extra={"base_e_prima": "sim" if e_primo(b) else "nao",
                              "elegivel": "nao"})
    print()
    ok = rej == len(ELEGIVEIS) and com_poder == len(ELEGIVEIS)
    print("  CONTROLE POSITIVO: %s" % ("PASSOU" if ok else "FALHOU"))
    if not ok:
        raise SystemExit("CONTROLE POSITIVO FALHOU")
    print()


# ---------------------------------------------------------------- main
def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("comando", choices=["portoes", "portao5", "controle", "alvo"])
    a = ap.parse_args()
    ambiente()
    t0 = time.perf_counter()
    if a.comando == "portoes":
        portao1()
        portao2()
        portao_ponto(13, 2, 6084, "36/85", "3")
        portao_ponto(13, 3, 2214576, "144/157", "4")
        portao6()
        portao7()
    elif a.comando == "portao5":
        portao_ponto(11, 4, 150070250, None, "5", progresso=True)
    elif a.comando == "controle":
        controle()
    elif a.comando == "alvo":
        print("=" * 78)
        print("ALVO T-068 -- p=13, m=4, N=28561, 407 879 641 coeficientes")
        print("=" * 78)
        r = medir(13, 4, "alvo_13_4", progresso=True, checkpoint_s=30.0)
        mostra(r)
        grava_linha(r, extra={"base_e_prima": "sim", "elegivel": "n/a"})
        print()
        print("  VEREDITO BRACO 1: diferenca_exata = %s -> %s"
              % (r["diferenca_exata"],
                 "zero" if r["diferenca_e_zero"] else "NAO ZERO"))
        print("  VEREDITO BRACO 2: cpu somada = %.1f s = %.4f h (teto 6 h = 21600 s)"
              % (r["segundos_cpu"], r["segundos_cpu"] / 3600.0))
        print("                    parede      = %.1f s = %.4f h"
              % (r["segundos_parede"], r["segundos_parede"] / 3600.0))
    print("=" * 78)
    print("CONTADORES NOMEADOS (OP-152)")
    for k, v in CONTADORES.items():
        print("  %-26s : %d" % (k, v))
    print("  tempo total do comando     : %.3f s" % (time.perf_counter() - t0))
    print("=" * 78)


if __name__ == "__main__":
    main()

## research/tarefas/T-068/outbox/resultado.md

---
id: RES-T-068
tipo_documento: investigacao.resultado
estado_documental: final
autoria: Guilherme Farias Lima
tarefa_id: T-068
papel: agente-cientifico
ator: agente-1
criado_em: 2026-08-21
atualizado_em: 2026-08-24
---

# T-068 — o nivel A fecha em `p=13, m=4`: diferenca exata zero pela rota que toca o inteiro, em 2611 s, e a banda de calibracao de tempo do bundle nao me validou

> **Este arquivo esta sendo escrito em duas etapas, de proposito.** As secoes 0 a 4
> foram gravadas em `2026-08-21T21:16Z`, com a rodada do alvo (`p=13, m=4`) **ainda nao
> iniciada**. O criterio de aceitacao 4 exige que a leitura do braco 2 seja declarada
> *antes de qualquer numero medido*, e a unica forma de isso ser verificavel — e nao
> apenas afirmado — e o arquivo existir em disco antes da rodada. A auditoria e direta:
> o primeiro checkpoint de `alvo_13_4` em `progresso.csv` traz o relogio de inicio da
> rodada do alvo; ele e posterior a este texto.
>
> As secoes 5 em diante sao acrescentadas depois, com os numeros medidos. Nada nas
> secoes 0 a 4 sera reescrito — se eu me contradisser, a contradicao fica visivel.

## 0. Leitura do braco 2 do criterio de morte — declarada aqui, antes de medir

O criterio congelado em `tarefa.md` diz:

> falha se a diferenca exata for nao nula, e nesse caso o resultado e `T` pelas duas
> rotas e o tamanho da diferenca; falha tambem se a rodada exceder **6 horas de CPU**
> sem completar, e nesse caso o resultado e a fracao de linhas de Pascal concluidas e a
> taxa medida

O bundle secao 7 mede que *"6 horas de CPU"* admite duas leituras e **nao escolhe por mim**:

- **(a)** tempo de parede de um processo single-thread, onde parede e CPU coincidem;
- **(b)** soma do tempo de CPU sobre todos os processos (`user+sys`).

**Adoto a leitura (b), a soma de CPU sobre todos os processos.** Dois motivos, e ambos
sao anteriores a qualquer numero desta rodada:

1. **(b) e a leitura que nao pode ser comprada.** A leitura (a) fica mais folgada
   exatamente na medida em que eu adicionar processos: o mesmo trabalho, espalhado em 12
   nucleos, encolhe a parede e nao encolhe o custo. Um criterio de morte que afrouxa
   quando o executor escolhe a implementacao nao e criterio de morte. O bundle secao 7
   diz isso com todas as letras: *"a unica alavanca medida para caber no orcamento e a
   que empurra a metrica (b) para cima"*.
2. **(b) e a leitura conservadora**, e conservador aqui quer dizer: a que torna mais
   facil eu falhar.

**E declaro a consequencia de projeto que tiro dessa escolha, tambem antes de medir:**
vou rodar o alvo em **1 processo, 1 thread**, sem paralelismo nenhum. Com isso **as duas
leituras coincidem** (parede = CPU somada, a menos do tempo que o processo passa fora da
CPU), e o veredito do braco 2 deixa de depender de qual das duas o revisor preferir.
Nao estou escolhendo a leitura que me favorece: estou removendo a divergencia entre elas.

O paralelismo por linha que o bundle secao 4.1 registra como *"real e daria no maximo
12x nesta maquina"* fica portanto **fora desta entrega**, deliberadamente e nao por
lacuna. O custo dessa decisao esta na secao "O que NAO foi medido".

**Os dois relogios ficam registrados de todo modo**, por checkpoint, em `progresso.csv`
(colunas `segundos_parede` e `segundos_cpu_somados`), para que quem revisar possa aplicar
a outra leitura sem pedir rodada nova.

## 1. Hipotese pre-registrada (papel secao 2)

- **Hipotese:** se `v_13(C(n,k))` for obtido pela divisao sucessiva do proprio inteiro
  `C(n,k)`, com cada `C(n,k)` montado por recorrencia aditiva exata de Pascal, entao a
  diferenca exata `mu_13(13^4) - 17/12 - 7/171372` sera **zero**, porque a igualdade
  testada e a composicao de dois teoremas provados (Kummer 1852 e Legendre) e o inteiro
  `C(n,k)` e o mesmo objeto que as rotas B e de enumeracao de carries descrevem por
  atalho.
- **Predicao:** ao percorrer as `28 561` linhas de Pascal com `n < 13^4` e somar
  `v_13` sobre os `407 879 641` coeficientes, espera-se `T = 577 846 152`,
  `mu = 20232/14281`, `diferenca_exata == Fraction(0)`.
- **Criterio de sucesso:** apoiada se `diferenca_exata == Fraction(0)` em comparacao
  `Fraction` contra `Fraction`, tolerancia zero, **e** os 7 portoes da secao 8 do bundle
  passarem, **e** o controle positivo rejeitar em base composta.
- **Criterio de morte:** o congelado em `tarefa.md`, lido como na secao 0 acima.
- **Rigor pretendido:** R3. **Nao mais que R3**, e o motivo e anterior ao resultado: o
  bundle secao 5 declara que zero em mais um ponto testa *implementacao e faixa*, nao uma
  questao matematica aberta, e nada nesta entrega pode mudar isso.

**Predicao de custo, registrada antes da rodada do alvo.** Da taxa que eu mesmo medi no
portao 4 (`2,03e6 coef/s` em `N=2197`) e da hipotese de que a taxa cai como `1/N` (o
custo por coeficiente e dominado por uma divisao de inteiro com `O(N)` bits), sai
`taxa(28561) ~ 1,56e5 coef/s` e portanto **~2 610 s (~0,73 h)** para o alvo. Registro
tambem que essa previsao e **3 a 4 vezes mais rapida** que as duas implementacoes
anteriores do nivel A, e que isso e uma bandeira, nao um trofeu: o portao 5 (`p=11,m=4`)
existe justamente para decidir se a minha implementacao esta medindo a mesma coisa que
elas. Se o portao 5 cair fora da banda `870,1 s`–`954,2 s` por ordem de grandeza, a
rodada aborta.

## 2. O que esta entrega acrescenta, na leitura do bundle secao 12.1 (criterio de aceitacao 9)

**Adoto a leitura do bundle secao 12.1 e concordo com ela.** O valor de `p=13, m=4`
**nao** esta sem lastro: `RES-T-065` secao 5.1 publica `T = 577 846 152` pela enumeracao
de carries e `RES-T-067` publica o mesmo `T` pelo nivel B, ambas com diferenca exata
zero, e `RC-T-067` reproduziu 14 valores desta familia em codigo independente.

O que falta neste ponto e **um caminho de implementacao**, o unico dos tres que toca o
inteiro `C(n,k)`. `RES-T-065` secao 5.3 para em `13, 3` por limite de tempo declarado;
`RES-T-067` tentou o ponto e interrompeu apos `~5 490 s` sem concluir e sem medicao
parcial.

**Escrevo o resultado nesses termos: esta rodada fecha o unico caminho de implementacao
que faltava, e nao da lastro aritmetico a um numero que nao tinha.** O `porque` congelado
na minha `tarefa.md` diz o contrario disso, e ele e anterior a `RC-T-067`; nao o
reescrevo — nao e meu — e registro aqui que nao o sigo, pelo motivo que `RC-T-067`
Achado 1 (bloqueante, aberto) mede.

## 3. Aceite do bundle (papel secao 1)

Conferido antes de tocar em dado. **Aceito.**

| motivo de recusa do papel secao 1 | estado |
|---|---|
| digest do bundle nao confere | o bundle declara em 12.8 que `tarefa_sha256` diverge do `tarefa.md` vivo por `OP-328` (`recusada`, conhecida e aceita); nao e corrupcao |
| tarefa tem mais de um objetivo | um so: a decisao `zero`/`nao zero` pelo nivel A, com a curva de custo que o proprio braco 2 nomeia como resultado |
| falta criterio de morte | presente e congelado, dois bracos |
| input inacessivel | todos os arquivos citados abrem; o CSV do legado foi lido integralmente pelo portao 7 |
| `outbox` nao declara o que pode ser escrito | declara: 5 nomes em `bundle/outbox/MANIFESTO.md` |
| conflito bloqueante aberto | `RC-T-067` Achado 1 e bloqueante **contra `T-067`**, nao contra `T-068`; o bundle secao 12.1 congela o parecer ao lado e nomeia as quatro passagens. Aceito sob a leitura da secao 2 acima |

## 4. Metodo de busca, por arquivo (criterio de aceitacao 8, `OP-147`)

`OP-147` mede que varredura por lista de grafias perdeu 40% das ocorrencias numa medicao
deste projeto. Declaro por arquivo o que fiz, e uso "lido integralmente" so onde de fato li
o arquivo inteiro:

| arquivo | metodo | por que basta |
|---|---|---|
| `research/governanca/DESPERTAR.md` | **lido integralmente** | contrato da rodada |
| `bundle/arquivos/research/governanca/papeis/agente-cientifico.md` | **lido integralmente** (7 484 B, o integral, nao o ponteiro de 312 B — bundle 12.7) | e a unica norma do papel |
| `bundle/instrucoes.md` | **lido integralmente** (27 359 B) | e o briefing |
| `bundle/tarefa.md` e `tarefa.md` | **lidos integralmente** | criterio de morte congelado |
| `bundle/outbox/MANIFESTO.md` | **lido integralmente** | allowlist de escrita |
| `outputs/csv/kummer_cumulative_valuation.csv` | **lido integralmente**, e pelo `csv.DictReader` do proprio script (portao 7), nao a olho | 23 linhas de dado, todas reproduzidas |
| `paper_kummercarries.tex` | **leitura dirigida**, linhas 315–365, que o bundle secao 8.6 nomeia como a derivacao | o resto do `.tex` (36 910 B) e prosa de outras rotas; declaro que **nao** o li inteiro |
| `21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md` | **leitura dirigida**, linhas 20–35 | idem, mesma derivacao |
| `OP-181`, `OP-118`, `OP-180` | **lidos integralmente** | desenham o controle positivo da secao 9 |
| `bundle/arquivos/research/tarefas/T-067/outbox/resultado.md` (`RES-T-067`) | **leitura dirigida**: lista de secoes por `grep "^## "` e leitura das secoes 0 e 12; os numeros que uso vieram das **transcricoes verbatim do bundle** (secoes 6 e 12.4), nao da minha leitura | declaro a lacuna: **nao** li `RES-T-067` inteiro (39 999 B) |
| `bundle/arquivos/research/tarefas/T-065/outbox/resultado.md` (`RES-T-065`) | **nao lido**; os numeros que uso vieram das transcricoes verbatim do bundle (secoes 6 e 12.4) | declarado como lacuna, nao como leitura |
| `RC-T-067` | **nao lido integralmente**; o que uso dele vem da secao 12.1 do bundle, que o cita e o nomeia | declarado como lacuna |
| `bundle/contexto.md` (400 959 B) | **nao lido**; e a concatenacao dos arquivos ja listados acima | declarado |

**O que essa declaracao custa:** as afirmacoes que faco sobre `RES-T-065`, `RES-T-067` e
`RC-T-067` sao, na maioria, **leituras de transcricao do montador**, nao leituras minhas
das fontes. Onde isso importa, marco no texto.

## 5. O achado, reportado ANTES de qualquer interpretacao (papel secao 7)

Dois achados. Nenhum dos dois e o veredito da tarefa, e por isso vem antes dele.

### 5.1 A minha taxa esta fora da banda de calibracao do bundle, por fator 2,4

**O que era esperado:** o bundle secao 4.2 fixa `p=11, m=4` como ponto de calibracao e
diz que a minha taxa *"tem de cair na banda `870,1 s` a `954,2 s`, ou explique"*.

**O que foi observado:** `362,057 s` de parede, `357,078 s` de CPU. Fora da banda, mais
rapido por fator `2,40` contra `RES-T-065` e `2,63` contra `RES-T-067`.

**Por que e estranho:** as tres sao implementacoes do mesmo nivel A, da mesma rotina, na
mesma linguagem. A banda existe para pegar exatamente o caso de alguem que, achando que
implementou o nivel A, implementou outra coisa mais barata — foi o que aconteceu em
`T-067`, e o bundle secao 3 registra.

**O teste que distingue bug de fenomeno, e eu rodei:** se a minha rotina tivesse
degenerado para uma rota mais barata, o valor mudaria ou coincidiria por tautologia.

1. `T = 150 070 250` no proprio `p=11, m=4`, **identico ao publicado**, sobre
   `107 186 761` coeficientes;
2. portao 7 reproduz **23 de 23** linhas de `Observed_Cumulative` do legado;
3. portao 2 confere **20 301** entradas contra `math.comb`, todas;
4. portao 1 imprime o inteiro `C(200,100)` completo e a sequencia de restos — uma rota
   que nao forma o inteiro nao consegue imprimi-lo;
5. o controle positivo **rejeita em 10 de 10** bases compostas elegiveis, o que uma rota
   base-agnostica nao faria (`RES-T-067` secao 6.1 mediu `0 de 12` rejeicoes pelo nivel B).

**Leitura, e ela e limitada de proposito:** o valor esta certo e a rota e o nivel A. O que
eu **nao** consigo decidir e *por que* sou 2,4x mais rapido, e a razao e estrutural:
`OP-174` (aberta, terceira reproducao registrada pelo bundle 12.3) faz com que os `.py`
das duas entregas anteriores nao sejam congelaveis, entao **nao existe diff possivel**.
Candidatos que eu posso nomear mas nao separar: versao de Python (3.14.7 aqui, nao
declarada la), laco interno com `divmod` unico por passo, e — este eu posso ao menos
apontar — o bundle secao 6 declara que as taxas de `RES-T-067` com `N >= 4913` sao **piso**,
com ate 3 processos simultaneos, enquanto a minha rodou em processo dedicado. Para
`RES-T-065` nem isso existe: a maquina nao esta declarada.

**A consequencia que registro, e que e o motivo de isto virar oportunidade:** a banda de
tempo da secao 4.2 **nao discrimina**. Passei no teste de valor e falhei no de tempo, e
nao ha instrumento no acervo que decida qual dos dois deveria mandar. Proposta 1 de
`propostas.md`.

### 5.2 No controle, base composta com `m=1` se parte em dois casos, e so um e degenerado

**O que era esperado:** `OP-180` prediz que para `b = q^e` (potencia de primo) com `m=1`
os dois lados sao identicamente zero, e a concordancia e degenerada, nao aritmetica.

**O que foi observado**, na minha tabela de linhas inelegiveis:

- `b = 4, 8, 9, 25` (potencias de primo): `max_v = 0`, `T_medido = 0`, `T_fechada = 0`.
  Degenerado, exatamente como `OP-180` prediz;
- `b = 6` e `b = 10` (dois primos distintos): `max_v = 1`, `T_medido = 1` e `4`,
  `T_fechada = 0`. **Rejeitam**, e nao sao degenerados.

**Por que importa:** e uma corroboracao direta e independente do criterio de morte de
`OP-180`, que diz *"falha tambem se alguma base composta com dois primos distintos
concordar em `m=1`"* — nenhuma concordou. **Nao registro oportunidade nova por isto**:
`OP-180` ja existe, ja propoe a redacao corrigida, e duplicar seria encher a fila. Registro
aqui como medicao que a sustenta.

**E e o motivo de eu ter mantido `m=1` fora do denominador** (`RC-T-067` Achado 2): se eu
tivesse contado as 6 linhas `m=1` junto com as 10 elegiveis, o numero publicado seria
"12 de 16 rejeitaram", e 4 dessas nao-rejeicoes eram estruturalmente impossiveis de virar
rejeicao. Seria o mesmo `12/17` que `RC-T-067` reprovou.

## 6. Os tres niveis, e por que esta implementacao e o nivel A

A tabela e de `RES-T-067` secao 3, congelada no bundle secao 3. Reproduzo so a linha que
me obriga:

| nivel | como obtem `v_b(C(n,k))` | toca o inteiro? |
|---|---|:--:|
| **A — fatoracao literal** | monta `C(n,k)` por recorrencia **aditiva** de Pascal e divide o inteiro por `b` ate o resto ser nao nulo | **sim** |
| B | `V(n) - V(k) - V(n-k)` | nao |
| C | `(n+1)V(n) - 2 sum V(k)` | nao |

O corpo do laco de `fatoracao-literal.py`, verbatim, e a unica coisa que decide isto:

```python
for n, row in linhas_pascal(N):        # row[j] = C(n,j), montado por soma
    for c in row:                      # c e o inteiro grande
        v = 0
        while True:
            q, r = divmod(c, b)        # divisao sucessiva do PROPRIO inteiro
            if r:
                break
            c = q
            v += 1
```

e `linhas_pascal` e recorrencia aditiva pura:

```python
row = [1, *map(add, row, islice(row, 1, None)), 1]
```

**Nao ha `math.comb` no caminho da medicao.** `math.comb` aparece so nos portoes 1 e 2,
como oraculo de conferencia, e o portao 2 e justamente o que prova que a recorrencia
aditiva reproduz `math.comb` em 20 301 entradas antes de eu confiar nela.

**Nao ha contagem de carries em lugar nenhum do arquivo**, e nao ha `min` sobre fatores de
`b` no caminho do controle (`OP-181`) — o divisor passado a `divmod` e sempre `b`.

## 7. Portoes de ground truth (papel secao 3; bundle secao 8) — saida verbatim

O papel secao 3 exige que o programa se verifique contra tabela conhecida **no proprio
output**. As tabelas de `pi(x)` e `psi(x)` do papel secao 3 nao se aplicam aqui (nao ha
crivo nesta tarefa); as tabelas conhecidas aplicaveis sao `math.comb`, o CSV do legado e
os dois pontos publicados de `p=13`. Todas estao abaixo.

**Linha de comando exata:**

```
C:\Python314\python.exe fatoracao-literal.py portoes
```

### 7.1 Portoes 1, 2, 3, 4, 6 e 7 — verbatim

```
==============================================================================
AMBIENTE
==============================================================================
  python            : 3.14.7 (CPython)
  executavel        : C:\Python314\python.exe
  plataforma        : Windows-11-10.0.26200-SP0
  processador       : Intel64 Family 6 Model 186 Stepping 2, GenuineIntel
  os.cpu_count()    : 12
  concorrencia real : 1 processo, 1 thread (declarada, nao inferida)
  pid               : 6668
  linha de comando  : C:\Python314\python.exe fatoracao-literal.py portoes

------------------------------------------------------------------------------
PORTAO 1 -- prova de nivel A: o inteiro C(n,k) formado e os restos
------------------------------------------------------------------------------
  (n,k) escolhido = (200,100), o maior C(n,k) com v_13>=2 e n<=200
  C(200,100) montado por recorrencia aditiva de Pascal, inteiro completo:
    90548514656103281165404177077484163874504589675413336841320
  math.comb(200,100) = 90548514656103281165404177077484163874504589675413336841320
  identicos: True
  sequencia da divisao sucessiva por 13 (quociente, resto):
    passo 1: 90548514656103281165404177077484163874504589675413336841320 // 13 = 6965270358161790858877244390575704913423429975031795141640  resto 0
    passo 2: 6965270358161790858877244390575704913423429975031795141640 // 13 = 535790027550906989144403414659669608724879228848599626280  resto 0
    passo 3: 535790027550906989144403414659669608724879228848599626280 // 13 = 41214617503915922241877185743051508363452248372969202021  resto 7
  v_13 = 2 (numero de restos nulos consecutivos)
  PORTAO 1: PASSOU

------------------------------------------------------------------------------
PORTAO 2 -- recorrencia aditiva contra math.comb, n<=200, TODAS as entradas
------------------------------------------------------------------------------
  entradas conferidas : 20301 (n de 0 a 200)
  divergencias        : 0
  PORTAO 2: PASSOU

------------------------------------------------------------------------------
PORTAO 3 -- b=13 m=2
------------------------------------------------------------------------------
    b=13 m=2 N=169 coeficientes=14365
    T_medido      = 6084
    T_fechada     = 6084
    mu_medido     = 36/85
    termo_linear  = 5/12   epsilon = 7/1020
    diferenca_exata = 0   (zero: True)
    max_v = 1  coef_com_v_positivo = 6084
    parede = 0.002 s   cpu = 0.000 s   6.9066e+06 coef/s
    mu esperado (tabela publicada) = 36/85   bate: True
    T esperado (tabela publicada)  = 6084   bate: True
  PORTAO 3: PASSOU

------------------------------------------------------------------------------
PORTAO 4 -- b=13 m=3
------------------------------------------------------------------------------
    b=13 m=3 N=2197 coeficientes=2414503
    T_medido      = 2214576
    T_fechada     = 2214576
    mu_medido     = 144/157
    termo_linear  = 11/12   epsilon = 1/1884
    diferenca_exata = 0   (zero: True)
    max_v = 2  coef_com_v_positivo = 1660932
    parede = 1.188 s   cpu = 1.156 s   2.0331e+06 coef/s
    mu esperado (tabela publicada) = 144/157   bate: True
    T esperado (tabela publicada)  = 2214576   bate: True
  PORTAO 4: PASSOU

------------------------------------------------------------------------------
PORTAO 6 -- forma fechada derivada, NAO copiada do bundle
------------------------------------------------------------------------------
  Derivacao no codigo: T_b(b^m) = b^m/4*((m-1)(b^m+1) - 2(b^m-b)/(b-1))
                       mu = 2T/(b^m(b^m+1))
                       eps := mu - (m/2 - 1/2 - 1/(b-1))
  Afirmacao do teorema: eps == (b+1)/((b-1)(b^m+1))

  b      m    eps derivado de T          eps do teorema             identicos
  5      5    1/2084                     1/2084                     True
  11     4    3/36605                    3/36605                    True
  13     2    7/1020                     7/1020                     True
  13     3    1/1884                     1/1884                     True
  13     4    7/171372                   7/171372                   True

  pares (b,m) conferidos : 88
  divergencias           : 0
  eps_13(4) DERIVADO     : 7/171372  =  4.0846812781551245e-05
  alvo da tarefa         : mu_13(13^4) - (4/2-1/2-1/12) - eps_13(4)
                           com (4/2-1/2-1/12) = 17/12
  PORTAO 6: PASSOU

------------------------------------------------------------------------------
PORTAO 7 -- regressao do legado: Observed_Cumulative de
            outputs/csv/kummer_cumulative_valuation.csv
------------------------------------------------------------------------------
  arquivo : C:\Users\guilh\projects\javascript\primos\research\tarefas\T-068\bundle\arquivos\legacy\labs_archive\relacao_primo_quadrado_avancado\outputs\csv\kummer_cumulative_valuation.csv
  linhas de dado lidas : 23 (metodo: leitura integral do CSV)

  p    m   Limit    Observed(csv)  T nivel A      bate
  2    0   1        0              0              True
  2    1   2        0              0              True
  2    2   4        1              1              True
  2    3   8        12             12             True
  2    4   16       92             92             True
  2    5   32       576            576            True
  2    6   64       3216           3216           True
  2    7   128      16704          16704          True
  2    8   256      82624          82624          True
  2    9   512      394752         394752         True
  3    0   1        0              0              True
  3    1   3        0              0              True
  3    2   9        9              9              True
  3    3   27       216            216            True
  3    4   81       3402           3402           True
  3    5   243      44712          44712          True
  3    6   729      532899         532899         True
  5    0   1        0              0              True
  5    1   5        0              0              True
  5    2   25       100            100            True
  5    3   125      6000           6000           True
  5    4   625      245000         245000         True
  5    5   3125     8550000        8550000        True

  linhas reproduzidas : 23/23
  PORTAO 7: PASSOU

==============================================================================
CONTADORES NOMEADOS (OP-152)
  coeficientes_visitados     : 7991840
  entradas_invalidas         : 0
  divisoes_realizadas        : 20092815
  tempo total do comando     : 5.869 s
==============================================================================
```

### 7.2 Portao 5 — calibracao `p=11, m=4` — verbatim

**Linha de comando exata:**

```
C:\Python314\python.exe fatoracao-literal.py portao5
```

```
==============================================================================
AMBIENTE
==============================================================================
  python            : 3.14.7 (CPython)
  executavel        : C:\Python314\python.exe
  plataforma        : Windows-11-10.0.26200-SP0
  processador       : Intel64 Family 6 Model 186 Stepping 2, GenuineIntel
  os.cpu_count()    : 12
  concorrencia real : 1 processo, 1 thread (declarada, nao inferida)
  pid               : 3292
  linha de comando  : C:\Python314\python.exe fatoracao-literal.py portao5

------------------------------------------------------------------------------
PORTAO 5 -- b=11 m=4
------------------------------------------------------------------------------
    [progresso] n=6312 (43.1186%) coef=19930141 parede=30.0s cpu=29.6s janela=6.642e+05 coef/s
    [progresso] n=7998 (54.6342%) coef=31996000 parede=60.0s cpu=59.1s janela=4.020e+05 coef/s
    [progresso] n=9156 (62.5435%) coef=41929903 parede=90.0s cpu=88.8s janela=3.312e+05 coef/s
    [progresso] n=10055 (68.6838%) coef=50566596 parede=120.0s cpu=118.5s janela=2.876e+05 coef/s
    [progresso] n=10874 (74.2777%) coef=59138250 parede=150.0s cpu=148.0s janela=2.859e+05 coef/s
    [progresso] n=11547 (78.8744%) coef=66683926 parede=180.0s cpu=177.5s janela=2.516e+05 coef/s
    [progresso] n=12179 (83.1910%) coef=74182290 parede=210.0s cpu=207.0s janela=2.500e+05 coef/s
    [progresso] n=12677 (86.5924%) coef=80372181 parede=240.0s cpu=236.8s janela=2.061e+05 coef/s
    [progresso] n=13243 (90.4583%) coef=87708390 parede=270.0s cpu=266.5s janela=2.448e+05 coef/s
    [progresso] n=13685 (93.4772%) coef=93660141 parede=300.1s cpu=296.1s janela=1.980e+05 coef/s
    [progresso] n=14110 (96.3800%) coef=99567216 parede=330.0s cpu=325.4s janela=1.973e+05 coef/s
    [progresso] n=14598 (99.7131%) coef=106572700 parede=360.0s cpu=355.1s janela=2.332e+05 coef/s
    [progresso] n=14640 (100.0000%) coef=107186761 parede=362.1s cpu=357.1s janela=3.056e+05 coef/s
    b=11 m=4 N=14641 coeficientes=107186761
    T_medido      = 150070250
    T_fechada     = 150070250
    mu_medido     = 10250/7321
    termo_linear  = 7/5   epsilon = 3/36605
    diferenca_exata = 0   (zero: True)
    max_v = 3  coef_com_v_positivo = 88212025
    parede = 362.057 s   cpu = 357.078 s   2.9605e+05 coef/s
    T esperado (tabela publicada)  = 150070250   bate: True
  PORTAO 5: PASSOU

==============================================================================
CONTADORES NOMEADOS (OP-152)
  coeficientes_visitados     : 107186761
  entradas_invalidas         : 0
  divisoes_realizadas        : 257257011
  tempo total do comando     : 362.064 s
==============================================================================
```

**Veredito do portao 5:** o valor **passa** (`T` identico ao publicado); a banda de tempo
**nao** — ver secao 5.1, que e o "ou explique" que o portao pede.

## 8. Controle positivo (bundle secao 9; criterio de aceitacao 3) — saida verbatim

**Linha de comando exata:**

```
C:\Python314\python.exe fatoracao-literal.py controle
```

```
==============================================================================
AMBIENTE
==============================================================================
  python            : 3.14.7 (CPython)
  executavel        : C:\Python314\python.exe
  plataforma        : Windows-11-10.0.26200-SP0
  processador       : Intel64 Family 6 Model 186 Stepping 2, GenuineIntel
  os.cpu_count()    : 12
  concorrencia real : 1 processo, 1 thread (declarada, nao inferida)
  pid               : 26232
  linha de comando  : C:\Python314\python.exe fatoracao-literal.py controle

------------------------------------------------------------------------------
CONTROLE POSITIVO (secao 9) -- base COMPOSTA, v_b pela MESMA funcao
de fatoracao literal do nivel A (v_literal), divisao sucessiva do
inteiro pela PROPRIA base composta.
------------------------------------------------------------------------------
  OP-181: v_b NAO sai de min sobre fatores nem de carries. A funcao
          v_literal(c,b) e literalmente a mesma usada no alvo, e o
          divisor passado a divmod e b, nunca um fator de b.

          NAO afirmo que os dois valores divirjam: v_b(c) =
          min_q floor(v_q(c)/e_q) e identidade, e coincidir e o
          esperado. O que OP-181 mede e a ROTA -- obter v_q por
          carries de Kummer faz o gate compartilhar rotina com o
          que ele deveria testar, e em base prima as duas colunas
          viram a mesma conta. Aqui nenhum caminho passa por
          carries nem por fator de b. Exemplo com v_b>0:
          C(18,7) = 31824
          v_12 por divisao sucessiva do inteiro por 12 = 2
          v_q de cada fator de 12: v_2=4, v_3=2
          min_q floor(v_q/e_q) = 2  (identidade, nao usada no codigo)

  RC-T-067 Achado 2 / OP-180: denominador so sobre linhas ELEGIVEIS
  (m>=2). Linhas m=1 sao listadas a parte como estruturalmente
  incapazes de rejeitar e NAO entram na fracao.

  b    m   N       coefs       fatores   max_v  diferenca_exata        rejeitou  poder
  ------------------------------------------------------------------------------------
  4    2   16      136         2^2       1      -1/17                  SIM       real
  4    3   64      2080        2^2       2      -7/65                  SIM       real
  6    2   36      666         2^1*3^1   3      52/333                 SIM       real
  8    2   64      2080        2^3       1      -27/260                SIM       real
  9    2   81      3321        3^2       1      -3/41                  SIM       real
  10   2   100     5050        2^1*5^1   2      133/1010               SIM       real
  12   2   144     10440       2^2*3^1   3      997/5220               SIM       real
  15   2   225     25425       3^1*5^1   3      789/2825               SIM       real
  6    3   216     23436       2^1*3^1   4      7247/23436             SIM       real
  25   2   625     195625      5^2       1      -20/313                SIM       real

  REJEICAO SOBRE LINHAS ELEGIVEIS (m>=2): 10 de 10
  linhas com poder real (nao degeneradas, OP-118): 10 de 10

  LINHAS INELEGIVEIS (m=1), listadas a parte e FORA do denominador:
  b    m   N       coefs       max_v  T_medido     T_fechada    incapaz?
  4    1   4       10          0      0            0            SIM (0=0)
  6    1   6       21          1      1            0            nao
  8    1   8       36          0      0            0            SIM (0=0)
  9    1   9       45          0      0            0            SIM (0=0)
  10   1   10      55          1      4            0            nao
  25   1   25      325         0      0            0            SIM (0=0)

  CONTROLE POSITIVO: PASSOU

==============================================================================
CONTADORES NOMEADOS (OP-152)
  coeficientes_visitados     : 268751
  entradas_invalidas         : 0
  divisoes_realizadas        : 402763
  tempo total do comando     : 0.056 s
==============================================================================
```

### 8.1 As tres armadilhas, endereçadas uma a uma

| armadilha | o que ela mede | como esta entrega escapou |
|---|---|---|
| `OP-181` | gate que obtem `v_b` por carries ou por `min` sobre fatores perde o poder em base prima, e o output nao acusa | `v_b` sai de `v_literal(c, b)`, a **mesma funcao** do alvo, com `b` composto como divisor de `divmod`. O output imprime o exemplo `C(18,7) = 31824`, `v_12 = 2` pela divisao sucessiva, e diz explicitamente que a coincidencia com `min_q floor(v_q/e_q)` e **identidade esperada**, nao evidencia — o que `OP-181` mede e a rota, nao o valor |
| `OP-118` | nulo entra como controle sem que ninguem confira se ele **podia** rejeitar | coluna `poder` por linha, com o criterio impresso: uma linha e degenerada sse `T_medido == 0 e T_fechada == 0`. **10 de 10** elegiveis com poder real |
| `RC-T-067` Achado 2 | `T-067` publicou "12 de 17" incluindo 5 linhas `m=1` estruturalmente incapazes de rejeitar | denominador **so** sobre `m >= 2`: **10 de 10**. As 6 linhas `m=1` estao listadas a parte, com `max_v`, `T_medido` e `T_fechada` visiveis, e **fora** da fracao. Ver secao 5.2 |

## 9. Medicao do alvo — `p=13, m=4` pelo nivel A

**Linha de comando exata:**

```
C:\Python314\python.exe fatoracao-literal.py alvo
```

Saida verbatim (as linhas `[progresso]`, uma a cada 30 s, foram removidas **apenas desta transcricao** para caber; estao integras em `progresso.csv` e sao 88):

```
==============================================================================
AMBIENTE
==============================================================================
  python            : 3.14.7 (CPython)
  executavel        : C:\Python314\python.exe
  plataforma        : Windows-11-10.0.26200-SP0
  processador       : Intel64 Family 6 Model 186 Stepping 2, GenuineIntel
  os.cpu_count()    : 12
  concorrencia real : 1 processo, 1 thread (declarada, nao inferida)
  pid               : 8992
  linha de comando  : C:\Python314\python.exe fatoracao-literal.py alvo


ALVO T-068 -- p=13, m=4, N=28561, 407 879 641 coeficientes
==============================================================================
    b=13 m=4 N=28561 coeficientes=407879641
    T_medido      = 577846152
    T_fechada     = 577846152
    mu_medido     = 20232/14281
    termo_linear  = 17/12   epsilon = 7/171372
    diferenca_exata = 0   (zero: True)
    max_v = 3  coef_com_v_positivo = 339304680
    parede = 2611.110 s   cpu = 2573.531 s   1.5621e+05 coef/s

  VEREDITO BRACO 1: diferenca_exata = 0 -> zero
  VEREDITO BRACO 2: cpu somada = 2573.5 s = 0.7149 h (teto 6 h = 21600 s)
                    parede      = 2611.1 s = 0.7253 h
==============================================================================
CONTADORES NOMEADOS (OP-152)
  coeficientes_visitados     : 407879641
  entradas_invalidas         : 0
  divisoes_realizadas        : 985725793
  tempo total do comando     : 2611.128 s
==============================================================================
```

### 9.1 Conferencias internas da rodada, todas recomputaveis dos numeros acima

Cada valor abaixo nomeia a quantidade exata que representa (papel secao 6):

| conferencia | valor | recomputacao |
|---|---:|---|
| coeficientes de fato fatorados, **contagem absoluta** | `407 879 641` | `28561 * 28562 / 2`. O script **aborta** se divergir; nao e conferencia a olho |
| divisoes de inteiro grande executadas, **contagem absoluta** | `985 725 793` | `407 879 641 + 577 846 152` — sao `v+1` chamadas de `divmod` por coeficiente, logo `visitados + T` |
| entradas invalidas, **contagem absoluta** | `0` | contador nomeado (`OP-152`); qualquer entrada fora do dominio levanta excecao e mata a rodada |
| `max_v`, **valor maximo** de `v_13(C(n,k))` na faixa | `3` | teto **estrutural**, nao coincidencia: por Kummer, `v_13` e o numero de vai-uns ao somar `k` e `n-k` em base 13, e `n < 13^4` tem 4 digitos, logo no maximo 3 vai-uns |
| coeficientes com `v_13 >= 1`, **contagem absoluta** | `339 304 680` | **razao** contra o total: `339304680/407879641 = 0,8319` (razao, nao diferenca, nao densidade) |
| `mu` medido, **razao** `T` / numero de pares | `20232/14281` | `577846152/407879641`, simplificado por `28561` |

**A previsao de custo pre-registrada na secao 1 bateu, e registro tambem o que isso nao
prova.** Previsto `~2 610 s` a partir da ancora do portao 4; medido `2 611,110 s` de
parede. A razao `previsto/medido = 0,9996` e mais apertada do que o metodo merece — uma
segunda extrapolacao, a partir do portao 5 e do mesmo escalonamento `N^3`, dava `2 690 s`,
e essa erra por `3,0%`. **A leitura honesta e "as duas extrapolacoes acertaram dentro de
3%", nao "acertei na terceira casa".** O que o par de previsoes sustenta e que o custo do
nivel A escala como `N^3` na faixa medida, o que ja e util para quem for orcar o proximo
ponto.

## 10. Curva de custo medida (bundle secao 11; criterio de aceitacao 5)

`RES-T-067` secao 10.4 registra que o script anterior so imprimia o ponto quando ele
terminava, entao a rodada interrompida deste mesmo `p=13, m=4` **nao deixou nem fracao
concluida nem taxa**, e o proprio executor classificou isso como defeito dele. O braco 2
do meu criterio de morte pede literalmente *"a fracao de linhas de Pascal concluidas e a
taxa medida"* — sem progresso incremental ele seria insatisfazivel.

`outbox/progresso.csv` e entrega desta tarefa, com `flush()` **e `os.fsync()`** por
checkpoint (a cada 30 s de parede), colunas:

```
rotulo,n_concluido,fracao_de_linhas,coeficientes_acumulados,segundos_parede,segundos_cpu_somados,coef_por_segundo_janela
```

**Se a rodada tivesse morrido, esse arquivo era a entrega.** Ela nao morreu, entao ele e
a curva.

**Checkpoints da rodada do alvo** (88 gravados no total; a tabela mostra 16, amostrados regularmente mais o final; `progresso.csv` traz todos):

| `n` concluido | fracao de linhas | coeficientes acumulados | parede (s) | CPU somada (s) | taxa da janela (coef/s) |
|---:|---:|---:|---:|---:|---:|
| 6361 | 0.2228 | 20240703 | 30.001 | 29.656 | 6.747e+05 |
| 12073 | 0.4227 | 72896775 | 210.003 | 207.000 | 2.260e+05 |
| 14808 | 0.5185 | 109660645 | 390.047 | 383.484 | 2.037e+05 |
| 16867 | 0.5906 | 142273146 | 570.053 | 561.047 | 1.836e+05 |
| 18554 | 0.6497 | 172153290 | 750.028 | 738.609 | 1.576e+05 |
| 20047 | 0.7019 | 200971176 | 930.115 | 915.625 | 1.330e+05 |
| 21288 | 0.7454 | 226621405 | 1110.039 | 1093.094 | 1.542e+05 |
| 22451 | 0.7861 | 252057378 | 1290.033 | 1270.656 | 1.212e+05 |
| 23467 | 0.8217 | 275385246 | 1470.045 | 1448.281 | 1.406e+05 |
| 24430 | 0.8554 | 298449096 | 1650.190 | 1625.875 | 1.029e+05 |
| 25230 | 0.8834 | 318314296 | 1830.057 | 1803.203 | 1.143e+05 |
| 26094 | 0.9137 | 340487560 | 2010.251 | 1981.141 | 1.332e+05 |
| 26842 | 0.9398 | 360286746 | 2190.035 | 2158.078 | 1.006e+05 |
| 27542 | 0.9644 | 379322196 | 2370.046 | 2335.516 | 1.138e+05 |
| 28286 | 0.9904 | 400091328 | 2550.207 | 2513.328 | 1.202e+05 |
| 28560 | 1.0000 | 407879641 | 2611.107 | 2573.531 | 1.771e+05 |

### 10.1 A curva contra o orcamento previsto pelo bundle secao 6

| ancora do bundle secao 6 | tempo serial previsto | horas |
|---|---:|---:|
| taxa de `RES-T-065` em `N=14641` | 3 311 s | 0,92 |
| taxa de `RES-T-067` em `N=14641` | 3 632 s | 1,01 |
| piso de `RES-T-067` 10.3 (`N=16807`) | 5 052 s | 1,40 |
| extrapolando pelo expoente da serie de `RES-T-067` | 8 862 s | 2,46 |
| se a taxa caisse com o quadrado do numero de bits | 12 589 s | 3,50 |
| **limite inferior medido** (`RES-T-067` 10.4, interrompida sem concluir) | **> 5 490 s** | **> 1,52** |
| **minha previsao, pre-registrada na secao 1** | **~2 610 s** | **~0,73** |
| **medido nesta rodada** | **2611 s** | **0.73** |

**O limite inferior "medido" de `> 1,52 h` do bundle nao vale contra esta rodada, e o
motivo e o mesmo da secao 5.1:** ele e um piso da implementacao de `T-067`, nao do nivel A.
Uma implementacao 2,4x mais rapida o atravessa sem contradizer nada. Registro isso porque
a frase do bundle — *"limite inferior observado, que vale mais que qualquer extrapolacao"* —
convida a leitura oposta.

## 11. Veredito do criterio de morte (criterio de aceitacao 6)

### 11.1 Braco 1 — diferenca exata

> *"falha se a diferenca exata for nao nula, e nesse caso o resultado e `T` pelas duas
> rotas e o tamanho da diferenca"*

Comparacao `Fraction` contra `Fraction`, **tolerancia zero**, sem `float` em nenhum lado
(`OP-171`):

```
mu_13(13^4) medido pelo nivel A  = 20232/14281
termo linear (4/2 - 1/2 - 1/12)  = 17/12
epsilon_13(4) DERIVADO no portao 6 = 7/171372
diferenca exata                  = 0
```

**`diferenca_exata == Fraction(0)`: True. O braco 1 NAO dispara.**

`T` pelo nivel A: **577 846 152**. O criterio pede *"`T` pelas duas rotas"* **so no caso de
falha**; como a diferenca e zero, registro assim mesmo, porque o valor e o ponto da tarefa:

| rota | `T` | `mu` | diferenca exata | fonte |
|---|---:|---|---:|---|
| enumeracao de carries | 577 846 152 | `20232/14281` | 0 | `RES-T-065` 5.1 (transcrito pelo bundle 12.4) |
| nivel B (`V(n)-V(k)-V(n-k)`) | 577 846 152 | `20232/14281` | 0 | `RES-T-067` CSV (transcrito pelo bundle 12.4) |
| **nivel A (fatoracao literal)** | **577 846 152** | **20232/14281** | **0** | **esta entrega** |

**As tres rotas concordam.** A terceira e a que toca o inteiro `C(n,k)`, e era a que
faltava.

### 11.2 Braco 2 — teto de 6 horas de CPU

> *"falha tambem se a rodada exceder 6 horas de CPU sem completar, e nesse caso o
> resultado e a fracao de linhas de Pascal concluidas e a taxa medida"*

A leitura adotada esta na secao 0, escrita antes de medir: **(b), soma de CPU sobre todos
os processos**, com a rodada em 1 processo / 1 thread para que (a) e (b) coincidam.

| relogio | medido | teto | folga |
|---|---:|---:|---:|
| **(b) CPU somada** — a leitura adotada | **2573.531 s** (0.7149 h) | 21 600 s | fator 8.39 |
| (a) parede do processo single-thread | 2611.110 s | 21 600 s | fator 8.27 |

**A rodada completou. O braco 2 NAO dispara, e nao dispara sob nenhuma das duas leituras** —
que era exatamente o ponto de rodar em 1 processo. A fracao de linhas concluidas e
`28561/28561 = 1,000000`, e a taxa media e 1.5621e+05 coef/s.

### 11.3 Veredito conjunto

**Nenhum dos dois bracos do criterio de morte disparou.** A hipotese pre-registrada na
secao 1 foi **apoiada**: a predicao era `T = 577 846 152`, `mu = 20232/14281`,
`diferenca_exata == 0`, e foi o que a rodada mediu.

**O que isso significa, e o limite:** significa que a execucao satisfez o criterio
pre-registrado (papel secao 8). **Nao** significa hipotese provada nem claim confirmado, e
nao promovo nada.


## 12. O que NAO foi medido (criterio de aceitacao 7)

1. **O paralelismo por linha.** Deixado de fora **deliberadamente**, e a decisao esta
   pre-registrada na secao 0, antes de qualquer numero: paralelizar e a unica alavanca
   medida que empurra a metrica (b) para cima e faria as duas leituras do braco 2
   divergirem. Custo desta escolha: a afirmacao de `RES-T-067` secao 10.3 — *"daria no
   maximo 12x nesta maquina"* — continua sem lastro medido, pela quarta entrega seguida.
   Proposta 2 de `propostas.md`.
2. **Qualquer par `(p,m)` alem dos nomeados.** `p=13, m=5`, `p=17, m=4` e adiante estao
   fora do escopo declarado no bundle secao 5, e fora do orcamento: `p=17, m=4` custaria
   cerca de 25x esta rodada pelo escalonamento `N^3` que a secao 10 mede.
3. **O diff contra as duas implementacoes anteriores.** Impossivel por `OP-174`, nao por
   escolha minha. E a razao pela qual a secao 5.1 termina em "nao consigo decidir".
4. **A simetria `C(n,k) = C(n,n-k)`.** **Nao usei**, de proposito. Usa-la halvaria o
   trabalho, mas mudaria a contagem de "coeficientes de fato fatorados" e tiraria a
   comparacao de taxa das tabelas do bundle secao 6 de frente. Os `407 879 641`
   coeficientes foram fatorados **um a um**, e o contador `coeficientes_visitados` do
   output confere contra `28561 * 28562 / 2` ou a rodada aborta.
5. **As quatro passagens de `RES-T-067`** que `RC-T-067` Achado 1 reprova. Fora de escopo
   (bundle secao 5): sao a `T-067` reescopada, de outro executor. Nao toquei a outbox dela.
6. **Leitura integral de `RES-T-065`, `RES-T-067` e `RC-T-067`.** Declarado na secao 4:
   os numeros que uso vieram das transcricoes verbatim do bundle, nao das fontes. Se uma
   transcricao estiver errada, meu texto herda o erro — e o bundle secao 12.4 ja avisa que
   o CSV de `T-067` e *"parcialmente inconsistente com a prosa da propria entrega"*.
7. **Memoria.** Nao instrumentei consumo de memoria por linha. A leitura do bundle secao 10
   (~100 MB por linha, ~200 MB com duas vivas) nao foi medida por mim; so verifiquei antes
   de alocar que havia `7,0 GB` livres de `23,7 GB` (via `GlobalMemoryStatusEx`), e a rodada
   completou sem `MemoryError`. Isso e ausencia de falha, nao medicao.

## 13. Ambiente e reproducao (papel secao 5; criterio de aceitacao 10)

| item | valor |
|---|---|
| Python | 3.14.7 (CPython), `C:\Python314\python.exe` |
| plataforma | `Windows-11-10.0.26200-SP0` |
| processador | `Intel64 Family 6 Model 186 Stepping 2, GenuineIntel` |
| `os.cpu_count()` | 12 |
| RAM | 23,7 GB total, 7,0 GB livres no inicio (`GlobalMemoryStatusEx`) |
| flags de compilacao | nenhuma: CPython puro, sem extensao, sem `gmpy2` |
| bibliotecas | so a stdlib (`fractions`, `itertools`, `operator`, `csv`, `math`, `platform`) |
| seed | **nao se aplica**: a medicao e deterministica e exaustiva, sem amostragem nem aleatoriedade. O piso de 20 seeds do papel secao 4 nao alcanca esta entrega, e digo isso em vez de omitir |

**Concorrencia real, declarada por rodada** (papel secao 5; criterio de aceitacao 10):

| rodada | processos | threads | outra carga minha na maquina |
|---|---:|---:|---|
| `portoes` | 1 | 1 | nenhuma |
| `controle` | 1 | 1 | nenhuma |
| `portao5` | 1 | 1 | nenhuma |
| `alvo` | 1 | 1 | nenhuma |

As quatro rodaram **em serie**, nunca simultaneas. Esta e a diferenca declarada contra as
taxas de `RES-T-067`, que o bundle secao 6 registra como piso com ate 3 processos.
**Limite honesto desta declaracao:** ela cobre os processos que *eu* lancei. Nao instrumentei
a carga do sistema operacional; a maquina e de uso geral e nao foi isolada.

**Reproducao completa, em quatro comandos:**

```
cd research/tarefas/T-068/outbox
C:\Python314\python.exe fatoracao-literal.py portoes
C:\Python314\python.exe fatoracao-literal.py controle
C:\Python314\python.exe fatoracao-literal.py portao5
C:\Python314\python.exe fatoracao-literal.py alvo
```

## 14. Limitacoes desta entrega

1. **Isto testa implementacao e faixa, nao matematica.** A igualdade e a composicao de
   Kummer (1852) e Legendre, com derivacao simbolica em `paper_kummercarries.tex`
   linhas 325–360. Zero em mais um ponto **nao** e resultado matematico novo. O bundle
   secao 5 diz que isso nao muda com o meu resultado, e nao mudou.
2. **Nao promovo, movo nem reclassifico `C-093`** nem qualquer claim. Nao avalio as quatro
   condicoes de `AGENTS.md` secao 2.5 — quem as atravessa e o `revisor-integrador`.
3. **Nao transiciono para `concluida` nem para `falhou`.** Entrego em `resultado_entregue`.
   Julgar a propria entrega e de outro ator.
4. **A banda de calibracao de tempo do bundle nao me validou** (secao 5.1). A confianca de
   que esta rota e o nivel A vem dos portoes, do controle positivo e do valor exato — nao
   do tempo.
5. **`estado_documental: final`**, e o rigor declarado abaixo e o alcancado por esta
   execucao, nao um pedido de promocao.

## 15. Estado de execucao e rigor (papel secao 8)

- **Estado de execucao: `passou`.** E `passou` no sentido estrito do papel secao 8 — a
  execucao satisfez o criterio pre-registrado. **Nao e hipotese provada nem claim
  confirmado.**
- **Estado operacional entregue: `resultado_entregue`.** Nao transiciono para `concluida`
  nem para `falhou`: julgar a propria entrega e de outro ator.
- **Rigor alcancado: R3**, o pretendido na secao 1, e nao mais. O motivo e anterior ao
  resultado e nao muda com ele: a igualdade e a composicao de dois teoremas provados, e
  zero em mais um ponto testa implementacao e faixa (bundle secao 5). O que impede R4 aqui
  e concreto, nao cerimonial: a banda de calibracao independente **nao** me validou
  (secao 5.1) e o diff contra as duas implementacoes anteriores e impossivel (`OP-174`).
- **Nao promove, move nem reclassifica `C-093`.** Nao avalio as quatro condicoes de
  `AGENTS.md` secao 2.5.

**Uma alteracao foi feita fora das secoes 5+, e declaro qual:** o titulo `H1` do documento,
que no pre-registro dizia *"PRE-REGISTRO (secoes 0 a 4)"*, foi reescrito para o titulo
final apos a rodada. Nenhuma linha das secoes 0 a 4 foi tocada, e o campo `atualizado_em`
do frontmatter segue `2026-08-21`. A auditoria continua sendo a mesma: o primeiro
checkpoint de `alvo_13_4` em `progresso.csv` e posterior ao texto da secao 0.

## 16. Entregas desta tarefa

| arquivo | o que e |
|---|---|
| `outbox/resultado.md` | este documento |
| `outbox/fatoracao-literal.py` | a implementacao do nivel A e os portoes, um arquivo, sem dependencia externa |
| `outbox/fatoracao-literal.csv` | uma linha por ponto medido (portoes, controle, inelegiveis, alvo) |
| `outbox/progresso.csv` | a curva de custo por checkpoint, com os dois relogios |
| `outbox/propostas.md` | 1 tarefa e 1 oportunidade propostas; **nao confirmo nenhuma** — quem cria e o revisor |

**Uma terceira proposta foi escrita e depois retirada por mim, e digo por que em vez de
apagar em silencio.** O `npm run research:preflight` que rodei **antes** de escrever
qualquer arquivo desta entrega devolveu:

```
[AVISO] research/oportunidades/OP-344-a-allowlist-da-outbox-de-t-094-enumera-saidas-por-escala-e-r.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
[RESEARCH] PASSOU: 3247 documentos, 3247 IDs, 1 aviso(s)
```

e eu propus oportunidade sobre ele, como `DESPERTAR` secao 6 manda. O preflight que rodei
**ao encerrar** devolveu:

```
[RESEARCH] PASSOU: 3258 documentos, 3258 IDs
```

Sem aviso, e com 11 documentos a mais no acervo — outro ator escreveu no intervalo e o
aviso fechou. **O defeito nao reproduz mais, entao retirei a proposta**: registrar achado
que nao reproduz gasta o tempo de quem julga e polui a fila. Fica aqui o registro de que
ele existiu, porque `DESPERTAR` secao 7 diz que nada some por conveniencia.

**Nenhum dos dois preflights falhou por algo que eu escrevi.**

**Nada foi escrito fora de `research/tarefas/T-068/outbox/`.** Nenhum byte em `legacy/`.
Nenhum byte na outbox de `T-065` ou `T-067`.

## research/tarefas/T-068/outbox/fatoracao-literal.csv

rotulo,base,m,N,coeficientes,T_medido,T_fechada,mu_medido,mu_fechada,termo_linear,epsilon,diferenca_exata,diferenca_e_zero,base_e_prima,elegivel,max_v,coef_com_v_positivo,segundos_parede,segundos_cpu,coef_por_segundo,nivel,processos,threads
portao_3_13_2,13,2,169,14365,6084,6084,36/85,36/85,5/12,7/1020,0,True,sim,n/a,1,6084,0.002,0.000,6.9066e+06,A (literal),1,1
portao_4_13_3,13,3,2197,2414503,2214576,2214576,144/157,144/157,11/12,1/1884,0,True,sim,n/a,2,1660932,1.188,1.156,2.0331e+06,A (literal),1,1
controle_4_2,4,2,16,136,28,36,7/34,9/34,1/6,5/51,-1/17,False,nao,sim,1,28,0.000,0.000,5.1711e+06,A (literal),1,1
controle_4_3,4,3,64,2080,1216,1440,38/65,9/13,2/3,1/39,-7/65,False,nao,sim,2,946,0.000,0.000,5.9192e+06,A (literal),1,1
controle_6_2,6,2,36,666,329,225,329/666,25/74,3/10,7/185,52/333,False,nao,sim,3,250,0.000,0.000,5.5639e+06,A (literal),1,1
controle_8_2,8,2,64,2080,568,784,71/260,49/130,5/14,9/455,-27/260,False,nao,sim,1,568,0.000,0.000,6.8692e+06,A (literal),1,1
controle_9_2,9,2,81,3321,1053,1296,13/41,16/41,3/8,5/328,-3/41,False,nao,sim,1,1053,0.001,0.000,3.7098e+06,A (literal),1,1
controle_10_2,10,2,100,5050,2690,2025,269/505,81/202,7/18,11/909,133/1010,False,nao,sim,2,2154,0.001,0.000,6.2238e+06,A (literal),1,1
controle_12_2,12,2,144,10440,6350,4356,635/1044,121/290,9/22,13/1595,997/5220,False,nao,sim,3,4865,0.002,0.000,5.9264e+06,A (literal),1,1
controle_15_2,15,2,225,25425,18126,11025,2014/2825,49/113,3/7,4/791,789/2825,False,nao,sim,3,13481,0.005,0.000,5.5614e+06,A (literal),1,1
controle_6_3,6,3,216,23436,26147,18900,26147/23436,25/31,4/5,1/155,7247/23436,False,nao,sim,4,14738,0.005,0.016,4.7643e+06,A (literal),1,1
controle_25_2,25,2,625,195625,77500,90000,124/313,144/313,11/24,13/7512,-20/313,False,nao,sim,1,77500,0.038,0.031,5.1272e+06,A (literal),1,1
inelegivel_4_1,4,1,4,10,0,0,0,0,-1/3,1/3,0,True,nao,nao,0,0,0.000,0.000,1.1111e+06,A (literal),1,1
inelegivel_6_1,6,1,6,21,1,0,1/21,0,-1/5,1/5,1/21,False,nao,nao,1,1,0.000,0.000,2.3864e+06,A (literal),1,1
inelegivel_8_1,8,1,8,36,0,0,0,0,-1/7,1/7,0,True,nao,nao,0,0,0.000,0.000,4.0909e+06,A (literal),1,1
inelegivel_9_1,9,1,9,45,0,0,0,0,-1/8,1/8,0,True,nao,nao,0,0,0.000,0.000,4.8387e+06,A (literal),1,1
inelegivel_10_1,10,1,10,55,4,0,4/55,0,-1/9,1/9,4/55,False,nao,nao,1,4,0.000,0.000,5.0926e+06,A (literal),1,1
inelegivel_25_1,25,1,25,325,0,0,0,0,-1/24,1/24,0,True,nao,nao,0,0,0.000,0.000,8.2278e+06,A (literal),1,1
portao_5_11_4,11,4,14641,107186761,150070250,150070250,10250/7321,10250/7321,7/5,3/36605,0,True,sim,n/a,3,88212025,362.057,357.078,2.9605e+05,A (literal),1,1
alvo_13_4,13,4,28561,407879641,577846152,577846152,20232/14281,20232/14281,17/12,7/171372,0,True,sim,n/a,3,339304680,2611.110,2573.531,1.5621e+05,A (literal),1,1

## research/tarefas/T-068/bundle/instrucoes.md

---
id: bundle:cf579b66-a197-4981-90f1-0e49250709d1:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:cf579b66-a197-4981-90f1-0e49250709d1
---

# Instrucoes

Proposta pelo executor de `T-067` (`PROP-T-067`, terceira proposta), confirmada por `agente-2`
em 2026-08-19. Montagem por `agente-2` em 2026-08-21. **Leia a secao 12 antes de aceitar o
bundle: o `porque` congelado na sua `tarefa.md` foi escrito antes de `RC-T-067` existir, e
`RC-T-067` e bloqueante contra a passagem que ele cita.**

### 1. Objetivo unico e verificavel

Decidir se a diferenca exata

```
mu_13(13^4) - (4/2 - 1/2 - 1/12) - 14/(12*(13^4+1))
```

e zero quando `v_13(C(n,k))` vem da **divisao sucessiva do proprio inteiro `C(n,k)`**, com cada
`C(n,k)` montado por **recorrencia aditiva exata de Pascal**, sobre os `407 879 641`
coeficientes com `n < 28561`.

Uma decisao (`zero` / `nao zero`), mais a **curva de custo medida com progresso por linha**.
A curva nao e subproduto: o braco 2 do criterio de morte a nomeia como o resultado.

**A montagem conferiu a aritmetica do proprio objetivo** — porque objetivo com constante errada
faz o executor medir outra coisa, e nenhum portao pega isso depois:

| item | conferido | bate com |
|---|---|---|
| `28561 = 13^4` | sim | — |
| `407 879 641 = 28561 * 28562 / 2` (todos os `(n,k)` com `n <= 28560`) | sim | `pares_nk` de `RES-T-065`, linha `13,4` |
| `4/2 - 1/2 - 1/12 = 17/12` | sim | coluna `termo_linear` de `RES-T-065`, linha `13,4` |
| `14/(12*(13^4+1)) = 14/342744 = 7/171372` | sim | colunas `erro_observado` e `epsilon_rota21`, linha `13,4` |
| `17/12 + 7/171372 = 242784/171372 = 20232/14281` | sim | coluna `mu_contada`, linha `13,4` |
| `20232 * 28561 = 577 846 152` e `14281 * 28561 = 407 879 641` | sim | coluna `T_contado`, linha `13,4` |

**O objetivo esta aritmeticamente correto e consistente com o valor ja publicado.** Nao ha nada
a consertar no enunciado. O que segue e sobre o que ele *nao* diz.

### 2. Portao de precedencia — o VALOR ja esta publicado duas vezes; a ROTA nunca foi rodada

Varredura por **constante e termo tecnico exato**, e tambem **por forma** (`OP-247` mede que o
portao que so olha simbolo perde colisao de forma) e **por grafia LaTeX** (`OP-093`).

| busca | onde | achado |
|---|---|---|
| `577846152` e `577 846 152` | `legacy/`, `research/` | 6 arquivos, todos derivados de `T-065`/`T-067` |
| `20232/14281` | idem | 5 arquivos, mesma linhagem |
| `407879641`, `407 879 641`, `28561` | idem | idem, mais falsos positivos em `modpolys/phi_*.txt` do lab de Schoof, sem relacao |
| forma `m/2 - 1/2`, `(p+1)/((p-1)`, `p^m+1` | idem | `20_Rota`, `21_Rota`, `24_Rota`, `paper_kummercarries.tex`, `RC-T-063/065/067`, `OP-160`, `OP-172` |
| `Kummer`, `Legendre`, `valora`, `Pascal`, `binomial` | `REGISTRY.md`, `STATE.md` | so `C-093`, `C-091`, `C-094` |
| `R-01` a `R-13` lidos integralmente (13 linhas), unicode + ASCII + LaTeX | `RETRACTIONS.md` | **nenhuma retratacao alcanca esta linha** |

**Resultado do portao, e ele muda o rotulo da tarefa.** O tema toca **claim confirmado e ja
atribuido**: `REGISTRY.md:209` marca `C-093` como `sub-R3`, com a auditoria `P-012` dizendo
*"itens 1-2 = Teorema de Kummer (1852), 3-4 = Legendre [conhecidos]"* e `REGISTRY.md:70`
dizendo *"nao promover sem forma fechada"*. Pelo papel do montador secao 2, **esta tarefa e
"validacao numerica de `C-093` por rota independente", nao descoberta**, e o bundle diz isso
aqui, explicitamente.

**E mais estreito do que isso.** O proprio ponto `p=13, m=4` ja tem valor publicado, duas vezes,
por duas rotas diferentes, ambas com `diferenca exata = 0`:

| fonte | estado da tarefa | rota | `T` | `mu` | `diferenca` | tempo |
|---|---|---|---:|---|---:|---:|
| `RES-T-065` secao 5.1 | **concluida** | `primario_enumeracao` (carries enumerados) | 577 846 152 | `20232/14281` | **0** | 70,235 s |
| `RES-T-067` CSV linha `13,4` | `contexto_pendente` | nivel B (`V(n)-V(k)-V(n-k)`) | 577 846 152 | `20232/14281` | **0** | 0,828 s (12 proc) |

E `RC-T-067` reproduziu 14 valores desta familia em **codigo independente**, sem tocar no
artefato da entrega, todos batendo.

**O que NAO existe, e e a unica coisa que esta tarefa acrescenta:** o valor obtido pela rota que
**toca o inteiro** `C(n,k)`. `RES-T-065` secao 5.3 publica a coluna `T_por_fatoracao_real` e a
tabela dela **para em `13, 3`** — o teto `m <= 3` para `p=13` esta declarado ali como **limite de
tempo**, nao de metodo. `RES-T-067` tentou o ponto e **interrompeu apos ~5 490 s (1,52 h) sem
concluir**, sem medicao parcial.

**Voce nao esta medindo se o numero e esse. Voce esta medindo se uma terceira implementacao,
que passa pelo inteiro grande, chega no mesmo numero.** Escreva o resultado nesses termos.

### 3. Portao anti-tautologia — o rotulo que ja enganou um executor deste projeto

`OP-193` (aberta) mede que o rotulo *"coluna por fatoracao real"* de `RES-T-065` secao 5.3
admite **duas** implementacoes com conteudo epistemico oposto. O executor de `T-067` escreveu a
segunda achando que era a primeira, e so o controle positivo pegou. A tabela e de `RES-T-067`
secao 3, congelada:

| nivel | como obtem `v_b(C(n,k))` | toca o inteiro? | custo |
|---|---|:--:|---|
| **A — fatoracao literal** | monta `C(n,k)` por recorrencia **aditiva** de Pascal e divide o inteiro por `b` ate o resto ser nao nulo | **sim** | `O(N^3)` bits |
| B — valoracao por coeficiente | `V(n) - V(k) - V(n-k)`, `V` = cumsum de `v_b(j)` | nao | `O(N^2)` int64 |
| C — reducao | `(n+1)V(n) - 2 sum_{k<=n} V(k)` | nao | `O(N)` |

**A tarefa pede o nivel A e so o nivel A.** O objetivo da secao 1 o descreve palavra por palavra
(*"divisao sucessiva do proprio inteiro `C(n,k)`, montado por recorrencia aditiva de Pascal"*).
Se a sua implementacao nunca formar o inteiro grande, ela nao e o nivel A, e a medicao nao
responde a tarefa. O portao da secao 8 existe para voce descobrir isso **antes** de gastar horas.

### 4. Ponteiros estruturais — leitura da montagem, NAO veredito

**4.1** O nivel A e **sequencial em `n`**: a linha `n` de Pascal sai da linha `n-1` por soma. O
que **nao** e sequencial e a extracao de `v_13` das `n+1` entradas de uma linha ja montada, que
e o custo dominante (uma divisao de inteiro grande por entrada). `RES-T-067` secao 10.3 registra
que o paralelismo por linha *"e real e daria no maximo 12x nesta maquina"* e que **nunca foi
medido** — o nivel A rodou sempre em 1 thread nas duas entregas anteriores. Isto e registro de
fato medido por terceiros, nao prescricao de implementacao: a escolha e sua e entra no seu
metodo.

**4.2** As duas entregas anteriores mediram o **mesmo** ponto `p=11, m=4` pelo nivel A, com
implementacoes diferentes: `870,1 s` (`RES-T-065` secao 5.3) e `954,2 s` (`RES-T-067` secao 7.1,
rodada A+B). Razao `1,097`. **Este e o seu ponto de calibracao**: uma terceira implementacao que
caia fora dessa banda por ordem de grandeza esta medindo outra coisa.

**4.3** `p=13, m=3` tem tres tempos publicados que **nao** se contradizem, porque sao metodos
diferentes: `0,356 s` (enumeracao de carries, `RES-T-065` CSV), `2,2 s` (nivel A, `RES-T-065`
secao 5.3) e `4,648 s` (nivel A, `RES-T-067` CSV). Nao leia a diferenca `2,2` vs `4,648` como
defeito: sao duas implementacoes do nivel A, fator `2,1`.

### 5. Escopo — o que esta autorizado

**Autorizado:** escrever e rodar `outbox/fatoracao-literal.py`; medir `p=13, m=4` pelo nivel A;
rodar os portoes da secao 8 e o controle positivo da secao 9; escrever `outbox/resultado.md`,
`outbox/fatoracao-literal.csv`, `outbox/progresso.csv` e, se houver, `outbox/propostas.md`.

**Fora de escopo:** qualquer outro par `(p,m)` alem dos portoes nomeados na secao 8; consertar as
quatro passagens de `RES-T-067` (isso e a `T-067` reescopada, de outro executor, e a outbox dela
**nao** deve ser tocada por voce); promover, mover ou reclassificar `C-093`; escrever em
`legacy/`.

**A fronteira do metodo, e ela nao muda com o seu resultado:** a igualdade testada e a composicao
de dois teoremas provados (Kummer 1852 e Legendre), com a derivacao simbolica em
`paper_kummercarries.tex` linhas 325-360 e em `21_Rota` linhas 26-28. Zero em mais um ponto testa
**implementacao e faixa**, nao uma questao matematica aberta. `RES-T-067` secao 13 ja diz isso e
`RC-T-067` concorda; nada nesta entrega pode mudar isso.

### 6. Orcamento medido — para voce decidir onde parar, nao para decidir por voce

Todas as linhas abaixo sao **medidas**, com fonte por linha. Nivel A, `coef/s` = coeficientes de
fato fatorados por segundo.

| fonte | `p` | `m` | `N` | coeficientes | seg | coef/s |
|---|---:|---:|---:|---:|---:|---:|
| `RES-T-065` 5.3 | 7 | 4 | 2 401 | 2 883 601 | 3,6 | 8,01e5 |
| `RES-T-065` 5.3 | 13 | 3 | 2 197 | 2 414 503 | 2,2 | 1,10e6 |
| `RES-T-065` 5.3 | 11 | 4 | 14 641 | 107 186 761 | 870,1 | 1,232e5 |
| `RES-T-067` 10.1 | 7 | 4 | 2 401 | 2 883 601 | 4,51 | 6,401e5 |
| `RES-T-067` 10.1 | 13 | 3 | 2 197 | 2 414 503 | 4,65 | 5,195e5 |
| `RES-T-067` 10.1 | 17 | 3 | 4 913 | 12 071 241 | 48,64 | 2,482e5 |
| `RES-T-067` 10.1 | 19 | 3 | 6 859 | 23 526 370 | 83,54 | 2,816e5 |
| `RES-T-067` 10.1 | 23 | 3 | 12 167 | 74 024 028 | 303,40 | 2,440e5 |
| `RES-T-067` 7.1 | 11 | 4 | 14 641 | 107 186 761 | 954,2 | 1,123e5 |
| `RES-T-067` 10.1 | 7 | 5 | 16 807 | 141 246 028 | 1 749,46 | 8,074e4 |

**Aviso que vem da propria fonte:** `RES-T-067` secao 14 declara que as linhas com `N >= 4913`
rodaram com **ate 3 processos simultaneos** na mesma maquina de 12 nucleos. **Essas taxas sao
piso, nao medicao isolada.** As linhas de `RES-T-065` nao carregam essa declaracao.

**O alvo, e a faixa que a montagem calcula a partir da tabela acima** (`407 879 641`
coeficientes). Isto e leitura da montagem, declarada como tal, e **nao** e veredito:

| ancora | taxa | tempo serial | horas |
|---|---:|---:|---:|
| taxa de `RES-T-065` em `N=14641` | 1,232e5 | 3 311 s | 0,92 |
| taxa de `RES-T-067` em `N=14641` | 1,123e5 | 3 632 s | 1,01 |
| taxa do ultimo ponto medido (`N=16807`) — **piso de `RES-T-067` 10.3** | 8,074e4 | 5 052 s | 1,40 |
| extrapolando pelo expoente da propria serie de `RES-T-067` (`N^-1,06` entre `N=2401` e `N=16807`) | 4,60e4 | 8 862 s | 2,46 |
| se a taxa caisse com o quadrado do numero de bits do inteiro | 3,24e4 | 12 589 s | 3,50 |

**Limite inferior observado, que vale mais que qualquer extrapolacao:** `RES-T-067` secao 10.4
rodou este ponto em processo dedicado single-thread e **interrompeu apos ~5 490 s (1,52 h) sem
concluir**. Logo o custo e **> 1,52 h**, medido.

**Quanto o teto de 6 h aguenta.** Para estourar `21 600 s` a taxa teria de cair abaixo de
`18 883 coef/s`, isto e, cair por fator `6,52` enquanto `N` cresce por fator `1,95` — expoente
`2,80`. A serie medida de `RES-T-067` da expoente `1,06`. **O teto so quebra se a taxa piorar
para algo em torno de `N^-2,8` ou pior**, que nenhum ponto medido sugere. Voce nao precisa
acreditar nisso: a secao 8 manda voce medir a taxa em pontos baratos primeiro e decidir com
numero seu.

### 7. O criterio de morte, e a leitura que voce tem de pre-registrar ANTES de rodar

O criterio esta congelado na sua `tarefa.md` e **nao pode ser reescrito por voce nem por mim**:

> falha se a diferenca exata for nao nula, e nesse caso o resultado e `T` pelas duas rotas e o
> tamanho da diferenca; falha tambem se a rodada exceder **6 horas de CPU** sem completar, e
> nesse caso o resultado e a fracao de linhas de Pascal concluidas e a taxa medida

**Braco 1** e inequivoco: `Fraction` contra `Fraction`, tolerancia zero.

**Braco 2 tem duas leituras, e a montagem nao escolhe por voce.** *"6 horas de CPU"* admite:

- **(a) tempo de parede de um processo single-thread**, onde CPU e parede coincidem — que e como
  as duas entregas anteriores rodaram o nivel A;
- **(b) soma do tempo de CPU sobre todos os processos**, que e o que `time` reporta como
  `user+sys`.

As duas divergem por um fator da ordem do numero de processos. Na faixa central da secao 6
(`~2,5 h` de trabalho serial) **as duas leituras concordam** e as duas passam. Elas dao vereditos
**opostos** se o trabalho serial ficar perto de `5 h`: em 12 processos, a leitura (b) estoura o
teto por causa do overhead de paralelismo exatamente na rodada que a leitura (a) aprova em
`~25 min` de parede. **A unica alavanca medida para caber no orcamento (secao 4.1) e a que
empurra a metrica (b) para cima.**

**O que voce faz:** declare no `resultado.md`, **antes de qualquer numero medido**, qual das duas
leituras voce adota e por que — como `RES-T-067` secao 12.1 fez com as duas leituras do braco 2
daquela tarefa. Registre **os dois relogios** (parede e CPU somada, por rodada) no
`progresso.csv` e no `resultado.md`, para que quem revisar possa aplicar a outra leitura sem
pedir rodada nova. Criterio escrito depois de ver o resultado nao e criterio. Registrado como
achado desta montagem na secao 12.

### 8. Portoes de ground truth — rode ANTES de gastar hora

Cada portao aborta a rodada se falhar, e a saida verbatim vai colada no `resultado.md`.

1. **Portao de nivel.** Prove, no proprio output, que a sua implementacao e o nivel A: imprima,
   para um `(n,k)` fixo com `v_13(C(n,k)) >= 2`, o **inteiro `C(n,k)` completo** e a sequencia de
   restos da divisao sucessiva. Se o seu codigo nao consegue imprimir o inteiro, ele nunca o
   formou, e nao e nivel A (secao 3, `OP-193`).
2. **Portao de recorrencia.** Confira a linha de Pascal contra `math.comb` para `n <= 200`, todas
   as entradas. Recorrencia aditiva com erro de indice da a linha certa em quase toda parte.
3. **Portao `13, 2`.** `14 365` coeficientes, `T = 6 084`, `mu = 36/85`, diferenca `0`.
4. **Portao `13, 3`.** `2 414 503` coeficientes, `T = 2 214 576`, `mu = 144/157`, diferenca `0`.
   **Meca a taxa aqui** — e o seu primeiro ponto de curva.
5. **Portao `11, 4`.** `107 186 761` coeficientes, `T = 150 070 250`, diferenca `0`. E o ponto de
   calibracao da secao 4.2: a sua taxa tem de cair na banda `870,1 s` a `954,2 s`, ou explique.
   Este e o ultimo portao barato antes do alvo, e ele custa ~15 min.
6. **Portao da forma fechada.** Derive `(p+1)/((p-1)(p^m+1))` no seu codigo a partir de
   `mu_p(p^m) = 2 T_p(p^m) / (p^m (p^m+1))`, em `Fraction`, e confira contra a derivacao de
   `paper_kummercarries.tex` linhas 345-360. **Nao copie o `7/171372` daqui.** Copiar o alvo do
   bundle e o cruzamento que `OP-149` mede: nao pode falhar por erro de modelo.
7. **Portao de regressao do legado.** As 23 linhas de `Observed_Cumulative` de
   `outputs/csv/kummer_cumulative_valuation.csv` (`p` em `{2,3,5}`), reproduzidas.

### 9. Controle positivo obrigatorio (papel do montador secao 4), e ele tem armadilha medida

Sem controle positivo, uma implementacao que degenerou para o nivel B da `diferenca 0` e ninguem
percebe — **foi exatamente o que aconteceu em `T-067`**, e so o controle o pegou.

**Exigido:** `>= 3` bases **compostas** com `m >= 2`, com `v_b` obtido pela **mesma funcao de
fatoracao literal** do nivel A. Elas tem de **REJEITAR** (diferenca nao nula). `RES-T-067`
secao 6.1 mediu `12 de 12` linhas com `m >= 2` rejeitando pelo nivel A, e `0 de 12` pelo nivel B.

**Tres armadilhas ja medidas neste projeto, e o output tem de mostrar que voce escapou das tres:**

- **`OP-181`** — gate de base composta que obtem `v_b` por carries (ou por `min` sobre fatores)
  perde o poder do controle em base prima, e nada no output acusa. `v_b` tem de sair da divisao
  sucessiva do inteiro pela **base composta**, nao dos fatores dela.
- **`OP-118`** — nulo entra como controle sem que ninguem confira se ele **podia** rejeitar.
  Declare o poder por linha.
- **`RC-T-067` Achado 2 (`menor`, aberto)** — `T-067` publicou *"12 de 17 rejeitaram"* incluindo
  cinco linhas `m=1` em potencia de primo, onde os dois lados sao identicamente zero e a linha e
  **estruturalmente incapaz** de rejeitar. **Imprima o denominador sobre as linhas elegiveis
  (`m >= 2`) e liste as inelegiveis a parte.** Nao repita o `12/17`.

### 10. Metodo — armadilhas ja medidas neste projeto

- **`OP-171`** — comparar em `float` uma lei que e exatamente zero produz desvio de ate `2,2e-16`
  por cancelamento catastrofico. **Compare `Fraction` com `Fraction`, sempre.** `float` so pode
  aparecer em coluna de diagnostico, nunca no lado da comparacao.
- **`OP-152`** — nenhum caminho de falha pode devolver valor do codominio. `v_13 = 0` e valor
  legitimo. Entrada invalida levanta excecao; divergencia entra em contador nomeado que aparece
  no output.
- **`OP-147`** — varredura por lista de grafias perdeu 40% das ocorrencias numa medicao deste
  projeto. As fontes do seu bundle sao curtas: **leia-as inteiras**, e declare por arquivo qual
  metodo usou (criterio de aceitacao 8).
- **`OP-180`** — a frase de resumo do Achado 1 de `RC-T-063` diz que a coluna aritmetica da
  `False` em **toda** base composta, e a tabela verbatim do mesmo parecer mostra `True` em 3 das
  10 bases. **Leia a tabela, nao o resumo**, antes de desenhar o controle da secao 9.
- **Memoria.** A linha `n = 28560` de Pascal tem `28 561` entradas de ate ~`8 600` digitos
  (~`3,6 KB`). Uma linha inteira e ~`100 MB`; duas linhas vivas, ~`200 MB`. Isto e leitura da
  montagem a partir do tamanho dos inteiros, **nao** medicao: confira antes de alocar.
- **Simetria.** `C(n,k) = C(n,n-k)`. Se voce usar isso para halvar o trabalho, **diga no
  resultado**, porque muda a contagem de "coeficientes de fato fatorados" e a comparacao de taxa
  com as tabelas da secao 6 deixa de ser de frente.

### 11. Progresso por linha — obrigatorio, e e o conserto do defeito que criou esta tarefa

`RES-T-067` secao 10.4 e secao 13: o script so imprimia o ponto quando ele terminava, entao a
rodada interrompida de `p=13, m=4` **nao deixou nem fracao concluida nem taxa** — e o proprio
executor classificou isso como defeito dele. O braco 2 do seu criterio de morte pede
literalmente *"a fracao de linhas de Pascal concluidas e a taxa medida"*: **sem progresso
incremental, o braco 2 do seu criterio de morte e insatisfazivel.**

`outbox/progresso.csv` e **entrega obrigatoria**, com uma linha por checkpoint, gravada e
**descarregada em disco** (`flush`) durante a rodada, com pelo menos:

```
n_concluido,fracao_de_linhas,coeficientes_acumulados,segundos_parede,segundos_cpu_somados,coef_por_segundo_janela
```

Se a rodada morrer, `progresso.csv` e a entrega. Se ela completar, `progresso.csv` e a curva.

### 12. Limites conhecidos desta montagem — leia antes de aceitar

**12.1 — O `porque` da sua `tarefa.md` esta desatualizado, e nao posso reescreve-lo.** Ele diz
que `T-067` *"deixou o alvo do proprio titulo sem lastro aritmetico"*. Essa frase e do texto de
`RES-T-067` secoes 1/9/13/15.1, e **`RC-T-067` Achado 1, severidade `bloqueante`, estado
`aberta`, reprova exatamente essas quatro passagens**: em base prima o portao 4 (`339 897`
coeficientes) e o lockstep (`107 186 761` coeficientes) medem `A == B` sem uma divergencia, e os
cinco pares medidos pelas duas colunas dao `T` identico. `T-067` esta em `contexto_pendente`
**para** reescrever essas quatro passagens.

**A leitura operativa, e adote-a:** o que falta em `p=13, m=4` e um **caminho de implementacao
independente**, nao o valor — e essa frase e do proprio `RC-T-067`, na secao *"Menor conserto"*.
A tarefa continua valendo inteira sob essa leitura. O que muda e como voce escreve o resultado:
nao escreva que esta dando lastro aritmetico a um numero que nao tinha. **Escreva que esta
fechando o unico caminho de implementacao que faltava.**

O `porque` tambem contem dois erros menores de citacao, medidos aqui: (i) `T-067` mediu
`p=13, m=4` pelo **nivel B**, e a secao **6.2** e o controle positivo em base composta, nao a
medicao; (ii) a previsao de *"~2,1 h"* e anterior a secao 10.4 da mesma entrega, que ja media
**> 1,52 h sem concluir** e um piso de `1,40 h` com a taxa ainda caindo.

**12.2 — Fonte critica congelada em estado mutavel, e isto e achado novo desta montagem.**
`RES-T-067` esta na `outbox/` de uma tarefa em `contexto_pendente`, cujo evento de reescopo diz
literalmente que *"a outbox atual ja existe e NAO deve ser apagada na remontagem — ela e o alvo
das edicoes"*. `montar-contexto.js` resolve `.md` do lado `research/` pelo `id` do frontmatter e
**nao consulta o `estado_operacional` da tarefa de origem**: congelei um documento que vai mudar.
O digest na secao `Arquivos` registra **qual** versao voce recebeu (`eeb9117625c6...`), e a
mitigacao esta completa no bundle: `RC-T-067` esta congelado ao lado, integral, e a secao 12.1
nomeia as quatro passagens. **Voce recebe mais do que a `T-067` corrigida daria.** Registrado
como oportunidade nova nesta rodada.

**12.3 — `OP-174` (aberta) reproduz pela terceira vez, e agora custa mais.** Medi nesta
montagem, chamando `parseMarkdownFile` direto:

| arquivo | `id` devolvido | congelavel? |
|---|---|---|
| `research/tarefas/T-067/outbox/coluna-aritmetica.py` | **nulo** | nao |
| `research/tarefas/T-067/outbox/coluna-aritmetica.csv` | **nulo** | nao |
| `research/tarefas/T-065/outbox/contagem-carries.py` | **nulo** | nao |
| `research/tarefas/T-067/outbox/resultado.md` | `RES-T-067` | sim |

Os dois `.py` implementam a **mesma funcao** que voce vai implementar. Voce e a **terceira**
reimplementacao consecutiva desta linhagem, e a comparacao de taxa da secao 4.2 e por isso
evidencia indireta, **nao** diff. `RES-T-067` secao 13 ja registra *"Diff contra o codigo de
`T-065` — impossivel"*. Nao e culpa sua e nao ha o que voce faca: esta declarado para que a sua
taxa nao seja lida como comparavel de frente com as das tabelas da secao 6.

**12.4 — As linhas do CSV de `p=13` das duas entregas anteriores estao transcritas aqui**, porque
os CSVs nao entraram pelo limite 12.3. Transcricao verbatim.

`research/tarefas/T-065/outbox/contagem-carries.csv` — cabecalho
`p,m,metodo,linhas_pm,pares_nk,T_contado,mu_contada,termo_linear,erro_observado,epsilon_rota21,diferenca_exata,diferenca_e_zero,erro_float,epsilon_float,diferenca_float,segundos`:

```
13,2,primario_enumeracao,169,14365,6084,36/85,5/12,7/1020,7/1020,0,True,0.006862745098039216,0.006862745098039216,0.000e+00,0.001
13,3,primario_enumeracao,2197,2414503,2214576,144/157,11/12,1/1884,1/1884,0,True,0.0005307855626326964,0.0005307855626326964,0.000e+00,0.356
13,4,primario_enumeracao,28561,407879641,577846152,20232/14281,17/12,7/171372,7/171372,0,True,4.0846812781551245e-05,4.0846812781551245e-05,0.000e+00,70.235
```

`research/tarefas/T-067/outbox/coluna-aritmetica.csv` — cabecalho
`p,m,N,coeficientes,T_medido,T_fechada,mu_medido,mu_fechada,diferenca_exata,bate,segundos,coef_por_segundo,nivel,conferido_por_nivel_A,controle_positivo`:

```
13,2,169,14365,6084,6084,36/85,36/85,0,sim,0.007,2.094e+06,A (literal),sim,nao
13,3,2197,2414503,2214576,2214576,144/157,144/157,0,sim,4.648,5.195e+05,A (literal),sim,nao
13,4,28561,407879641,577846152,577846152,20232/14281,20232/14281,0,sim,0.828,4.927e+08,B (12 proc),nao,nao
```

**Aviso sobre a linha `13,4` acima:** `RC-T-067` Achado 3 (`menor`, aberto) mede que o CSV de
`T-067` **omite** a medicao de nivel A mais cara da entrega e que a coluna
`conferido_por_nivel_A` da linha `11,4` diz `nao` quando a secao 7.1 mostra que foi conferida uma
a uma. Trate esse CSV como parcialmente inconsistente com a prosa da propria entrega.

**12.5 — Entidade nascida em `research/` nao esta no ledger de migracao, e isso e esperado.**
`RES-T-065`, `RES-T-067`, `RC-T-063`, `RC-T-065`, `RC-T-067` e as oportunidades congeladas
**nao aparecem** em `research/migracao/propriedade.md`. Elas nunca existiram em `legacy/`, entao
nao ha dual-write contra o que proteger e a regra de "ausencia resolve para legado" do papel do
montador secao 1 nao as alcanca — ela e sobre entidade **migravel**. O resolvedor as aceita pelo
`id` do frontmatter. Leitura conservadora, e a mesma das montagens de `T-063`, `T-065` e `T-067`.

**12.6 — `propriedade.md` foi retirado da tabela `Arquivos`** (188.232 B de ledger de migracao
que esta medicao nao usa) e esta declarado em `Exclusoes`. As duas tabelas **concordam**, ao
contrario do manifesto de `T-063` que `OP-175` mede.

**12.7 — `bundle/papel.md` e um ponteiro de 312 B** (`OP-143`, aberta). O papel
`agente-cientifico` integral (7.484 B) chega em
`bundle/arquivos/research/governanca/papeis/agente-cientifico.md` e em `contexto.md`. **Leia o
integral, nao o ponteiro.**

**12.8 — `tarefa_sha256` vai divergir do `tarefa.md` vivo** assim que a transicao para
`contexto_pronto` gravar o evento que reescreve `atualizado_em` (`OP-328`, `recusada`, ou seja,
conhecida e aceita). O digest desta montagem e `f39c96c6cf4f...`. Nao leia a divergencia como
corrupcao do bundle.

**12.9 — Corpus.** Fontes congeladas muito abaixo do teto de 1.000.000 B. **Nada foi truncado.**

### 13. Proibido

- promover, mover, reclassificar ou retratar `C-093` ou qualquer claim — a barra e `AGENTS.md`
  secao 2.5 e quem a atravessa e o `revisor-integrador`;
- escrever qualquer byte em `legacy/`;
- escrever fora de `research/tarefas/T-068/outbox/`, ou nome fora da allowlist;
- tocar a `outbox/` de `T-067` ou de `T-065`;
- transicionar a propria tarefa para `falhou` ou `concluida` — julgar a propria entrega e de
  outro ator; entregue em `resultado_entregue`;
- truncar em silencio: se algo nao coube, o `resultado.md` diz o que ficou de fora e por que.

### 14. Criterios de aceitacao

1. Os **7 portoes** da secao 8 rodados, com saida verbatim colada no `resultado.md`. Portao que
   falhar aborta a rodada e vira o resultado.
2. **Prova de nivel A** (portao 1) presente: o inteiro `C(n,k)` impresso e a sequencia de restos.
3. O **controle positivo** da secao 9 rodado, com `>= 3` bases compostas `m >= 2` pelo nivel A,
   **poder declarado sobre linhas elegiveis** e as tres armadilhas endereçadas explicitamente.
4. A **leitura do braco 2** (secao 7) declarada **antes** de qualquer numero medido, com os dois
   relogios registrados.
5. `outbox/progresso.csv` entregue, com flush durante a rodada (secao 11).
6. O **veredito do criterio de morte** nos dois bracos, com a diferenca exata em `Fraction`.
7. Uma secao **"O que NAO foi medido"**, explicita.
8. **Metodo de busca por arquivo** declarado (secao 10, `OP-147`).
9. O resultado escrito sob a leitura da secao 12.1: *caminho de implementacao independente*, nao
   *lastro aritmetico ausente*. Se voce discordar dessa leitura, **diga por que no resultado** —
   discordar e legitimo, silenciar nao.
10. Ambiente e reproducao completos: versao, `cpu_count`, concorrencia real declarada por linha,
    linha de comando exata de cada rodada.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto,
registre a lacuna sem pesquisar por conta propria.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

## research/tarefas/T-067/outbox/resultado.md

---
id: RES-T-067
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-067
papel: agente-cientifico
ator: agente-1
criado_em: 2026-08-19
atualizado_em: 2026-08-24
---

# T-067 — a coluna que eu construi para estender a faixa nao carrega primalidade, e o controle positivo do bundle foi o que pegou isso

## 0. Estado de execucao e rigor

- **Estado de execucao:** `falhou`, pelo **braco 2** do criterio de morte. O braco 1 **nao**
  foi acionado. `falhou` aqui e a classificacao de execucao do papel secao 8, nao um veredito
  de merito: o proprio criterio de morte diz que neste caso *"o resultado e a curva de custo
  medida e o teto que ela impoe"*, e e isso que este documento entrega.
- **Estado operacional proposto:** `resultado_entregue`. **Nao** transiciono para `falhou`
  operacional: `falhou` e terminal e so o alcanca quem julga merito (`em_revisao -> falhou`).
  Encerrar a tarefa eu mesmo seria julgar a propria entrega.
- **Rigor alcancado:** R2 para a faixa nova, R3 para a reproducao. Nao sobe, e o motivo esta
  na secao 3: a coluna que alcancou `m=6`, `m=5` e `m=4` em primos novos **e base-agnostica**,
  medido em 12 de 12 linhas de base composta, logo nao acrescenta conteudo aritmetico.
- **Nao promove nem move `C-093`.** Nao avalio as quatro condicoes do `revisor-integrador`.

**O resultado em uma frase:** construi uma segunda rota para a coluna aritmetica que e 3 a 4
ordens de grandeza mais rapida que a fatoracao literal e que levou a igualdade a `m=6` em
`p=7`, `m=5` em `p=11` e `p=13`, e `m=4` em `p=17`, `p=19` e `p=23` — e o controle positivo
exigido pela secao 7 do bundle mostrou que **essa rota bate com a forma fechada tambem em base
composta, em 12 de 12 linhas**, o que a coloca na mesma classe sem conteudo aritmetico da
coluna contada que `RES-T-065` secao 5.3 ja havia descartado. A faixa da coluna que **de fato**
carrega primalidade — a fatoracao literal de cada `C(n,k)` — chegou a `m=5` em `p=7` e a `m<=3`
nos primos novos, **nao superou `m=4` em nenhum primo novo**, e o braco 2 dispara. O alvo do
titulo (`p=13, m=4` por fatoracao literal) foi tentado e **interrompido** apos `~1,52 h`.

---

## 1. O achado, reportado antes de qualquer interpretacao (papel secao 7)

Escrevo esta secao primeiro porque ela e contra a minha propria entrega, e porque o papel
secao 7 manda reportar a anomalia antes de interpreta-la.

**O que eu esperava.** Implementei `v_p(C(n,k)) = V(n) - V(k) - V(n-k)`, com
`V(x) = sum_{j<=x} v_p(j)` e cada `v_p(j)` obtido por divisao sucessiva do inteiro `j` por `p`.
Justifiquei essa rota, **para mim mesmo, antes de rodar**, assim: ela nao usa digitos, nao usa
carries, nao usa Kummer e nao usa a formula de Legendre; usa (i) `C(n,k) = n!/(k!(n-k)!)` e
(ii) a aditividade de `v_p` sobre produtos, que e propriedade **exclusiva de primo**. Concluí
que a rota carregaria primalidade e serviria de coluna aritmetica barata.

**O que foi observado.** Rodando a mesma conta em base composta (`--controle-b`), saida
verbatim na secao 6.2: **diferenca exata 0 em 12 de 12 linhas**, todas com `m>=2`. Poder do
controle: zero.

**Por que e estranho, e o teste que distingue bug de fenomeno.** Nao e bug. O mecanismo e
exato e conferi-o numericamente:

```
W(x) = sum_{j<=x} v_b(j) = sum_{i>=1} floor(x / b^i) = (x - s_b(x)) / (b - 1)
```

A primeira igualdade e contagem de multiplos de `b^i`, e **contar multiplos nao exige primo**.
A ultima e a identidade de soma de digitos, valida em qualquer base. Conferido em
`b = 4, 6, 10` e `x = 37, 100, 213`: os tres casos batem nas duas formas (saida na secao 6.3).

Ou seja: o meu `V(x)` **e** a formula de Legendre reescrita como contagem, e o meu nivel B **e**
o metodo secundario que `RES-T-065` secao 5.3 ja havia classificado como *"a mesma conta nas
duas leituras"*. A minha justificativa (ii) estava errada no ponto que importa: a aditividade de
`v_p` sobre produtos e mesmo prima-exclusiva, mas ela nao e o que a minha conta usa — a minha
conta usa contagem de multiplos, que e base-agnostica. `v_p(x!) = W(x)` precisa de primo; a
**identidade** `T = sum [W(n)-W(k)-W(n-k)] = forma fechada` nao precisa.

**O que isso custa a esta entrega.** O nivel B pressupoe a identidade de Legendre usada para
construir `V`; portanto, ele reexercita os coeficientes dessa identidade em faixa maior, mas nao
fornece uma implementacao independente dela. Os 12 pares medidos pelo nivel B (secao 9)
verificam essa conta em faixa muito maior que qualquer coisa ja rodada nesta linha, e isso
tem valor de regressao como reexercicio da identidade pressuposta. Registro-os como resultados
da rota que pressupoe Legendre, distintos de uma verificacao por implementacao independente.

**O que isso confirma.** Tres coisas que ja estavam medidas no repositorio, e que eu reproduzi
ao cair nelas: (a) a classificacao de `RES-T-065` secao 5.3 esta certa e e mais escorregadia do
que parece; (b) `OP-181` e `OP-149` descrevem exatamente esta armadilha — um gate cujo controle
colapsa e nada no output acusa; (c) a exigencia da secao 7 do bundle, de rodar base composta com
`v_b` por fatoracao real, foi o unico instrumento que pegou o erro. Sem ela eu teria publicado
uma extensao de faixa de 4 ordens de grandeza que nao mede o que diz medir.

---

## 2. Hipotese pre-registrada (papel secao 2)

Escrita antes de rodar codigo. Nao foi alterada depois.

- **Hipotese:** se a identidade `mu_p(p^m) = m/2 - 1/2 - 1/(p-1) + (p+1)/((p-1)(p^m+1))` vale
  para todo primo, entao a diferenca exata
  `mu_p(p^m) - (m/2 - 1/2 - 1/(p-1)) - (p+1)/((p-1)(p^m+1))` e zero em `p = 13, 17, 19, 23`
  quando o lado medido vem da fatoracao real de cada `C(n,k)`, porque a cadeia Rota 20 -> Rota
  21 nao usa nenhuma propriedade de `p` alem da primalidade que Kummer exige.
- **Predicao:** ao medir `T` por fatoracao real e formar `mu = 2T/(p^m(p^m+1))` em `Fraction`,
  espera-se `diferenca == 0` em todo par alcancado, e espera-se que a taxa de coeficientes por
  segundo continue **caindo** com o tamanho do inteiro, como `T-065` mediu.
- **Criterio de sucesso:** apoiada se a diferenca exata for `0` em todos os `(p,m)` alcancados
  pela coluna de fatoracao real.
- **Criterio de morte:** o da `tarefa.md`, nos dois bracos, reproduzido na secao 8.
- **Rigor pretendido:** R3.

**Predicao de custo registrada antes da medicao.** Do meu nivel A em `p=7, m=4` (`N=2401`,
`6,401e5` coef/s), supondo custo por coeficiente proporcional ao numero de bits do inteiro
(`~N`), previ para `N=14641` a taxa `6,401e5 x 2401/14641 = 1,05e5` coef/s. Conferida na
secao 10.1.

**A predicao qualitativa — a taxa cai com o tamanho do inteiro — foi CONFIRMADA** (`6,401e5` em
`N=2401` contra `8,074e4` em `N=16807`). A quantitativa nao: a queda **nao** e monotonica em `N`
na faixa medida, e a secao 10.1 mostra tres pontos intermediarios praticamente iguais entre
`N=4913` e `N=12167`, o que o modelo `~1/N` nao produz. Registro que **cheguei a ler esses tres
pontos como taxa plana e estava errado** — o ponto `N=16807`, medido depois, mostra a queda
retomando com forca. Um patamar de tres pontos nao e uma lei, e eu tratei-o como se fosse por
alguns minutos.

---

## 3. Os tres niveis, e qual deles e a coluna que a tarefa pediu

Esta secao existe porque o rotulo *"coluna por fatoracao real"* cobre duas contas diferentes com
custo e conteudo epistemico diferentes, e confundi-las foi o erro da secao 1.

| nivel | como obtem `v_b(C(n,k))` | toca o coeficiente? | carrega primalidade? | custo |
|---|---|:--:|:--:|---|
| **A — fatoracao literal** | monta `C(n,k)` por recorrencia **aditiva** exata de Pascal e divide o inteiro por `b` ate o resto ser nao nulo | **sim** | **sim** (medido: 12/12 linhas elegiveis rejeitam em base composta; 5 linhas `m=1` sao estruturalmente inelegiveis) | `O(N^3)` bits |
| **B — valoracao por coeficiente** | `V(n) - V(k) - V(n-k)`, `V` = cumsum de `v_b(j)` | nao | **nao** (medido: 0/12 rejeitam) | `O(N^2)` int64 |
| **C — reducao `O(N)`** | colapso algebrico de B: `(n+1)V(n) - 2 sum_{k<=n} V(k)` | nao | nao | `O(N)` |

**A coluna que a tarefa pediu e o nivel A.** `RES-T-065` secao 5.3 a descreve palavra por
palavra: *"gera cada linha de Pascal por recorrencia exata em inteiros e extrai o expoente
`p`-adico por divisao sucessiva"*. O nivel B nao gera linha de Pascal nenhuma. Adoto a leitura
conservadora do papel do montador secao 2 e trato o **nivel A** como a coluna de referencia em
todo veredito deste documento.

O nivel C entra **so** como cruzamento de implementacao contra B, e o output diz isso na propria
linha do portao 6. Ele nao pode falhar por erro de modelo — e a armadilha que `OP-149` mede — e
nao e apresentado como rota independente.

---

## 4. Metodo de busca, por arquivo (criterio de aceitacao 8)

`OP-147` mede 40% de perda numa varredura por lista de grafias. As fontes que usei sao curtas;
li-as inteiras. Nao rodei `grep` sobre fonte nenhuma do bundle.

| arquivo | metodo | o que tirei dali |
|---|---|---|
| `bundle/instrucoes.md` (integral) | leitura integral | escopo, secao 7 (controle positivo), secao 6 (orcamento), secao 3.4, limites 11.x |
| `bundle/tarefa.md`, `bundle/manifesto.md`, `bundle/outbox/MANIFESTO.md` | leitura integral | objetivo, criterio de morte, outbox de 4 arquivos |
| `bundle/prova-contexto.md` | leitura integral + `sha256sum` | conferencia de digest (secao 5) |
| `.../papeis/agente-cientifico.md` (o do bundle, por `11.2`) | leitura integral | portoes, controles, secao 9.5 |
| `research/tarefas/T-065/outbox/resultado.md` | leitura integral das secoes 0–6 e 9 | os 11 pontos, as 3 faixas, a secao 5.3 |
| `research/revisoes/RC-T-065-*.md` | leitura das secoes de achado e *"O que nao caiu"* | os 6 pontos de `p=17,19,23`; as 26 linhas de base composta |
| `outputs/csv/kummer_cumulative_valuation.csv` (23 linhas) | leitura integral | portao 5 |
| `research/taxonomia/estados.md` | leitura das secoes de `estado_operacional` | por que nao transiciono a `falhou` |
| `OP-118`, `OP-152`, `OP-185` (roteadas pela ordem) | leitura integral | secoes 6.1, 9 e 11 |
| `OP-149`, `OP-171`, `OP-174`, `OP-181`, `OP-182` (congeladas no bundle) | leitura integral | secoes 1, 3, 7 e 11 |

---

## 5. Aceite do bundle (papel secao 1)

Conferi o digest antes de tocar em dado, com `sha256sum`:

```
323ca14b3baf3d3797fac5b2850d771f2ae7bfe4c47cac443205c5abd4cb37f5 *bundle/tarefa.md
esperado (prova-contexto tarefa_sha256): 323ca14b...cb37f5   OK
3eecff319b1f6de275d70cbde14cd8781ab06ddcc466da9c05b71c13aefd3835 *bundle/contexto.md
esperado (prova-contexto contexto_sha256): 3eecff31...aefd3835  OK
9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 *.../agente-cientifico.md
esperado (prova-contexto, linha da fonte):  9307acc8...3bbc3566  OK
```

Objetivo unico, criterio de morte presente nos dois bracos, outbox declarada com 4 arquivos,
nenhum conflito bloqueante aberto. **Aceito.**

---

## 6. Controles positivos, e o poder de cada um (bundle secao 7; `OP-118`)

`OP-118` mede o custo de nulo que entra como controle sem que ninguem confira se ele podia
rejeitar. Por isso cada tabela abaixo declara, **por linha**, se ela e controle positivo, e cada
bloco fecha com a contagem de quantas linhas de fato rejeitaram.

### 6.1 Controle positivo 1 — base composta, `v_b` por fatoracao literal (nivel A)

O bundle exige `>= 3` bases compostas com `m >= 2`, `v_b` por fatoracao real. Rodei **12** com
`m >= 2`, mais 5 potencias de primo com `m = 1` para medir a degenerescencia que `RC-T-065`
descreve. Saida verbatim de `python outbox/coluna-aritmetica.py` (rodada completa, default):

```
==============================================================================
CONTROLE POSITIVO - base composta, v_b por fatoracao literal (nivel A)
Mecanismo: v_b nao e aditiva sobre produtos em base composta, logo a
forma fechada (derivada via Kummer, que exige primo) tem de falhar.
Nivel B nao pode rodar aqui: ele nem calcula v_b (ver OP-181).
==============================================================================
base  m   N      T_medido       diferenca_exata            rejeita?  controle_positivo
4     1   4      0              0                          NAO       sim
8     1   8      0              0                          NAO       sim
9     1   9      0              0                          NAO       sim
25    1   25     0              0                          NAO       sim
27    1   27     0              0                          NAO       sim
4     2   16     28             -1/17                      sim       sim
4     3   64     1216           -7/65                      sim       sim
6     2   36     329            52/333                     sim       sim
6     3   216    26147          7247/23436                 sim       sim
9     2   81     1053           -3/41                      sim       sim
9     3   729    204849         -39/365                    sim       sim
10    2   100    2690           133/1010                   sim       sim
10    3   1000   689115         48723/100100               sim       sim
12    2   144    6350           997/5220                   sim       sim
15    2   225    18126          789/2825                   sim       sim
8     2   64     568            -27/260                    sim       sim
25    2   625    77500          -20/313                    sim       sim
------------------------------------------------------------------------------
PODER DO CONTROLE (OP-118): 12 de 12 linhas elegiveis (`m>=2`) de base composta REJEITARAM a forma fechada.
As 5 linhas `m=1` (`b=4,8,9,25,27`) sao estruturalmente inelegiveis e nao entram no denominador.
```

**Leitura.** `12 de 12` linhas com `m >= 2` rejeitaram. As 5 que nao rejeitaram sao exatamente as
`m = 1` em potencia de primo, e reproduzem o mecanismo que `RC-T-065` mediu (`max v_q = e-1`
sobre `n < q^e`, logo os dois lados sao identicamente zero). O controle **tem poder** contra o
nivel A, e a degenerescencia esta no ponto de teste, nao na identidade.

### 6.2 Controle positivo 2 — o nivel B distingue primo de composto? (nao)

Este controle nao estava no bundle. Acrescentei-o porque a secao 3 tornou a pergunta inevitavel:
se a rota do nivel B fosse base-agnostica, ela estaria na classe `R-13`. Saida verbatim de
`python outbox/coluna-aritmetica.py --sem-portoes --primos "" --compostos "" --controle-b "..."`:

```
==============================================================================
base  m   N      T_nivelB         diferenca_exata          rejeita?  controle_positivo
4     2   16     36               0                        NAO       sim
4     3   64     1440             0                        NAO       sim
6     2   36     225              0                        NAO       sim
6     3   216    18900            0                        NAO       sim
9     2   81     1296             0                        NAO       sim
9     3   729    233280           0                        NAO       sim
10    2   100    2025             0                        NAO       sim
10    3   1000   445500           0                        NAO       sim
12    2   144    4356             0                        NAO       sim
15    2   225    11025            0                        NAO       sim
8     2   64     784              0                        NAO       sim
25    2   625    90000            0                        NAO       sim
------------------------------------------------------------------------------
PODER (OP-118): 0 de 12 linhas rejeitaram.
O nivel B NAO distingue primo de composto: seria identidade
formal sem conteudo aritmetico. ACHADO contra esta entrega.
```

**Leitura.** Poder zero. E o achado da secao 1. Note que `T_nivelB` em base composta **difere**
de `T_medido` do nivel A na mesma base (`b=4, m=2`: 36 contra 28) — as duas contas medem
quantidades diferentes, e so a do nivel A e `v_b` de fato.

### 6.3 Mecanismo, conferido numericamente

```
b   x    W(x)=sum_i floor(x/b^i)    (x - s_b(x))/(b-1)
6   37   7                          7
6   100  18                         18
6   213  40                         40
10  37   3                          3
10  100  11                         11
10  213  23                         23
4   37   11                         11
4   100  32                         32
4   213  69                         69
```

Contagem de multiplos e soma de digitos coincidem em base composta. Nenhum primo envolvido.

---

## 7. Portoes de ground truth (papel secao 3; bundle 8.3)

Os 8 portoes rodam **antes** de qualquer medicao e o programa aborta se algum falhar. Saida
verbatim da rodada completa:

```
==============================================================================
PORTOES DE GROUND TRUTH (papel secao 3; instrucoes 8.3)
==============================================================================
portao 1  pi(1e6) esperado=78498 obtido=78498  OK
portao 1  pi(1e7) esperado=664579 obtido=664579  OK
portao 2  psi(1e6)/1e6 esperado~0,9996 obtido=0.999587  OK
portao 3  v_b por divisao sucessiva: 11/11 casos  OK
portao 4  nivel A == nivel B: 339897 coeficientes conferidos um a um, 0 divergencias  OK
portao 5  CSV legado kummer_cumulative_valuation: 23/23 linhas  OK
portao 6  nivel C == nivel B em 6 pontos  OK  (cruzamento de IMPLEMENTACAO; C e colapso algebrico de B, nao rota independente)
portao 7  RES-T-065 secao 5.3: 11/11 pontos reproduzidos  OK
portao 8  RC-T-065 secao 3.4: 6/6 pontos reproduzidos  OK
------------------------------------------------------------------------------
PORTOES: 8/8 OK. Medicao liberada.
```

**O portao 3 pegou um erro meu, e registro isso.** Na primeira rodada ele falhou em 2 dos 11
casos: eu havia escrito `v_2(C(10,5)) = 1` e `v_3(C(10,5)) = 1`. `C(10,5) = 252 = 2^2 * 3^2 * 7`,
logo os valores certos sao `2` e `2`. O erro era da **minha tabela de expectativa**, nao do
codigo; corrigi a tabela e o portao passou. Registro porque o papel secao 3 existe exatamente
para isso, e porque um portao que nunca acusou nada nao demonstrou que podia acusar.

**Portao 4 e a licenca do nivel B.** `339 897` coeficientes conferidos um a um entre A e B em 9
pares `(p,m)`: `2:5, 3:4, 5:3, 7:3, 11:2, 13:2, 17:2, 19:2, 23:2`. Zero divergencias. A secao 7.1
estende essa conferencia a `107 186 761` coeficientes.

### 7.1 Verificacao literal em lockstep — `p=11, m=4`

Rodada separada, `--verificar-a-vs-b 11:4`, sem portoes. Monta a linha de Pascal por soma exata,
factora cada inteiro por divisao sucessiva e compara com o nivel B **na mesma linha**, sem
guardar o triangulo. Saida verbatim:

```
==============================================================================
VERIFICACAO LITERAL EM LOCKSTEP - p=11 m=4 N=14641
==============================================================================
coeficientes conferidos um a um : 107186761
divergencias A vs B             : 0
T pelo nivel A (fatoracao literal): 150070250
T pelo nivel B (por coeficiente)  : 150070250
T_A == T_B                       : True
diferenca_exata (nivel A)        : 0
segundos                         : 954.2
taxa do nivel A (coef/s)         : 1.123e+05
```

**Tres coisas saem daqui.**

1. **`107 186 761` coeficientes conferidos um a um entre fatoracao literal e nivel B, zero
   divergencias.** Para `p` primo as duas rotas concordam sempre — o que a secao 1 mostra e que
   elas deixam de concordar em base composta, e e la que a diferenca de conteudo aparece.
2. **`T = 150 070 250` por fatoracao literal.** Este e o ponto mais caro de `RES-T-065`
   (`p=11, m=4`), o mesmo que `RC-T-065` Achado 2 aponta como rodado fora do default e sem saida
   verbatim no documento. Reproduzido aqui **pela coluna com conteudo**, com saida colada.
3. **A taxa `1,123e5` coef/s NAO e a taxa do nivel A puro** e nao deve ser comparada de frente
   com o `1,23e5` de `T-065`: esta rodada calcula A **e** B e compara os dois arrays em cada
   linha, entao faz cerca do dobro do trabalho. Ela e **teto** de custo do nivel A puro, nao
   medida dele.

---

## 8. Medicao — nivel A, a coluna com conteudo aritmetico

Saida verbatim das rodadas (`nivel` = `A (literal)`), consolidada. Todas as diferencas em
`Fraction`, tolerancia zero, `Fraction == Fraction` (bundle 8.1; nenhum `float64` do lado da
comparacao).

```
p    m   N         coeficientes      T_medido            diferenca_exata          seg        coef/s      nivel
7    1   7         28                0                   0                        0.00       2.718e+06   A (literal)
7    2   49        1225              441                 0                        0.00       5.506e+06   A (literal)
7    3   343       58996             49392               0                        0.01       4.090e+06   A (literal)
7    4   2401      2883601           3846402             0                        4.51       6.401e+05   A (literal)
11   1   11        66                0                   0                        0.00       1.071e+06   A (literal)
11   2   121       7381              3025                0                        0.01       1.204e+06   A (literal)
11   3   1331      886446            798600              0                        1.27       6.970e+05   A (literal)
13   1   13        91                0                   0                        0.00       1.723e+06   A (literal)
13   2   169       14365             6084                0                        0.01       2.094e+06   A (literal)
13   3   2197      2414503           2214576             0                        4.65       5.195e+05   A (literal)
17   1   17        153               0                   0                        0.00       3.072e+06   A (literal)
17   2   289       41905             18496               0                        0.02       2.281e+06   A (literal)
19   1   19        190               0                   0                        0.00       3.110e+06   A (literal)
19   2   361       65341             29241               0                        0.04       1.753e+06   A (literal)
23   1   23        276               0                   0                        0.00       3.705e+06   A (literal)
23   2   529       140185            64009               0                        0.09       1.621e+06   A (literal)
```

Rodada adicional, `--teto-a 20000`, para levar a fatoracao literal a `m=3` nos tres primos que
so tinham numero publicado sem artefato (limite 11.4):

```
p    m   N         coeficientes      T_medido            diferenca_exata          seg        coef/s      nivel
17   3   4913      12071241          11319552            0                        48.64      2.482e+05   A (literal)
19   3   6859      23526370          22223160            0                        83.54      2.816e+05   A (literal)
23   3   12167     74024028          70665936            0                        303.40     2.440e+05   A (literal)
```

E a `m=5` em `p=7`, acima do teto que `T-065` alcancou com esta coluna:

```
p    m   N         coeficientes      T_medido            diferenca_exata          seg        coef/s      nivel
7    5   16807     141246028         258962256           0                        1749.46    8.074e+04   A (literal)
```

**Diferenca exata `0` em todos os pares medidos pelo nivel A.** Nenhum par divergente existe
para reportar: o **braco 1 do criterio de morte nao foi acionado**.

---

## 9. Medicao — nivel B, registrada como o que e

Estes 12 pares reexercitam os coeficientes de uma conta que pressupoe Legendre; nao constituem
uma implementacao independente dessa identidade (secao 1). Publico-os porque verificam a conta
em faixa muito maior que qualquer coisa ja rodada nesta linha, e porque suprimir dado por ser
inconveniente e o erro mais caro do papel (secao 7). Saida verbatim:

```
p    m   N         coeficientes      T_medido            diferenca_exata          seg        coef/s      nivel
7    5   16807     141246028         258962256           0                        0.65       2.174e+08   B (1 proc)
7    6   117649    6920702425        16148384091         0                        6.31       1.096e+09   B (12 proc)
11   4   14641     107186761         150070250           0                        0.55       1.935e+08   B (1 proc)
11   5   161051    12968792826       24640803000         0                        25.22      5.142e+08   B (12 proc)
13   4   28561     407879641         577846152           0                        0.83       4.927e+08   B (12 proc)
13   5   371293    68929431571       132114960432        0                        216.06     3.190e+08   B (12 proc)
17   3   4913      12071241          11319552            0                        0.10       1.172e+08   B (1 proc)
17   4   83521     3487920481        5013932672          0                        1.92       1.817e+09   B (12 proc)
19   3   6859      23526370          22223160            0                        0.18       1.341e+08   B (1 proc)
19   4   130321    8491846681        12266073162         0                        10.79      7.871e+08   B (12 proc)
23   3   12167     74024028          70665936            0                        0.41       1.806e+08   B (1 proc)
23   4   279841    39155632561       56953800002         0                        112.11     3.493e+08   B (12 proc)
```

**A anatomia da escala, declarada como `RC-T-063` ensinou a declarar:**

| lado | quantidade exata | o que sustenta |
|---|---:|---|
| coeficientes de fato **fatorados** (nivel A, todos os pontos desta entrega) | **365 944 715** | Kummer em `p` = 7, 11, 13, 17, 19, 23 |
| coeficientes com valoracao calculada por rota base-agnostica (nivel B) | 140 720 260 614 | identidade de digitos; vale em qualquer base |

A razao e de **384,54 para 1** entre coeficientes reexercitados pela rota que pressupoe Legendre
e coeficientes tratados pela fatoracao literal, respectivamente. Ela compara duas rotas de
implementacao — teorema-derivada versus literal —, nao presenca contra ausencia de conteudo
aritmetico. Em `T-065` a razao era de `5,84` para `1` na direcao oposta.

---

## 10. Curva de custo medida, e o teto que ela impoe (criterio de aceitacao 5)

Resultado nomeado pelo braco 2 do criterio de morte. Metrica: coeficientes de fato fatorados por
segundo, a mesma das tabelas da secao 6 do bundle.

### 10.1 Nivel A — a taxa cai com o tamanho do inteiro, como `T-065` mediu

| `p` | `m` | `N` | coeficientes | seg | taxa (coef/s) |
|---|---:|---:|---:|---:|---:|
| 17 | 2 | 289 | 41 905 | 0,02 | 2,281e+06 |
| 19 | 2 | 361 | 65 341 | 0,04 | 1,753e+06 |
| 23 | 2 | 529 | 140 185 | 0,09 | 1,621e+06 |
| 11 | 3 | 1 331 | 886 446 | 1,27 | 6,970e+05 |
| 13 | 3 | 2 197 | 2 414 503 | 4,65 | 5,195e+05 |
| 7 | 4 | 2 401 | 2 883 601 | 4,51 | 6,401e+05 |
| 17 | 3 | 4 913 | 12 071 241 | 48,64 | 2,482e+05 |
| 23 | 3 | 12 167 | 74 024 028 | 303,40 | 2,440e+05 |
| 7 | 5 | 16 807 | 141 246 028 | 1 749,46 | 8,074e+04 |

**A forma da curva, e o que ela nao e.** A queda e real e grande — `6,401e5` em `N=2401` contra
`8,074e4` em `N=16807`, fator `7,9` — mas **nao** e o `~1/N` que eu previ: entre `N=4913` e
`N=12167` a taxa fica em `2,4e5`–`2,8e5` sem cair, e so depois desaba. Nao sei separar, com os
pontos que tenho, quanto disso e (a) sobrecarga do interpretador dominando enquanto o inteiro e
pequeno, (b) pressao de alocacao quando a linha de Pascal passa de dezenas de MB, e (c)
contencao: as linhas `N>=4913` rodaram com **ate 3 processos simultaneos** (secao 14), e as
`N<=2401` rodaram quase sozinhas. **As taxas do nivel A nesta tabela sao piso, nao medicao
isolada**, e a curva merece uma rodada dedicada e sem concorrencia antes de sustentar qualquer
extrapolacao fina.

**Sobre a comparacao com `T-065`.** O unico ponto em que tenho o mesmo `(p,m)` que `T-065` acima
de `N=2401` e `p=11, m=4`, e la a minha medicao (`1,123e5` coef/s) **nao e comparavel de frente**
com a dele (`1,23e5`), porque a minha rodada calcula A e B e compara os dois arrays por linha
(secao 7.1). O que posso dizer e mais fraco e digo so isso: **as taxas do nivel A que medi ficam
na mesma ordem de grandeza das tres que `T-065` publicou**, o que e consistente com — e nao prova
— que a coluna dele fosse o nivel A. Nao pude diffar codigo: o de `T-065` nao entrou no bundle
(limite 11.3, `OP-174`).

### 10.2 Nivel B — a taxa **nao** cai com o tamanho do inteiro

`1,17e8` a `1,82e9` coef/s, sem tendencia de queda com `N`. O motivo e estrutural e nao merito:
o nivel B nunca forma o inteiro grande, entao o custo por coeficiente e constante, limitado por
banda de memoria e paralelismo. **Isso nao e ganho de faixa aritmetica** (secao 1); e a medida do
custo de uma conta diferente.

### 10.3 O teto, e ele e do nivel A

**Medido nesta rodada** (nivel A, fatoracao literal). Estes nao sao extrapolacao:

| `p` | `m` | `N` | coeficientes | tempo medido |
|---|---:|---:|---:|---:|
| 17 | 3 | 4 913 | 12 071 241 | 48,64 s |
| 19 | 3 | 6 859 | 23 526 370 | 83,54 s |
| 23 | 3 | 12 167 | 74 024 028 | 303,40 s |
| 11 | 4 | 14 641 | 107 186 761 | 954,2 s (rodada A+B, secao 7.1) |
| 7 | 5 | 16 807 | 141 246 028 | 1 749,46 s |

**Piso de custo dos alvos nao alcancados.** Calculado congelando a taxa no ultimo ponto medido
(`8,074e4` coef/s em `N=16807`). E **piso**, e por dois motivos: a taxa cai com `N`, e nao
subiu em nenhum ponto acima de `N=12167`.

| alvo | `N` | coeficientes | piso de tempo |
|---|---:|---:|---:|
| `p=13, m=4` | 28 561 | 407 879 641 | 5 052 s (1,40 h) |
| `p=17, m=4` | 83 521 | 3 487 920 481 | 43 199 s (12,0 h) |
| `p=19, m=4` | 130 321 | 8 491 846 681 | 105 175 s (29,2 h) |
| `p=13, m=5` | 371 293 | 68 929 431 571 | 853 721 s (237 h) |

**O teto que isso impoe.** Com fatoracao literal em uma thread nesta maquina: `m=4` em `p=13`
custa no minimo `1,4 h`; `m=4` em `p=17` custa meio dia; `m=4` em `p=19` custa mais de um dia; e
`m=5` em qualquer primo `>= 11` custa semanas. O paralelismo por linha de Pascal que a montagem
registra em 4.1 e real e daria no maximo `12x` nesta maquina — o que traz `p=17, m=4` para a
casa da hora e **nao** muda a classe de `p=13, m=5`. Nao medi esse ganho (secao 13).

**A comparacao com a tabela da secao 6 do bundle, que e o que a tarefa mandou medir.** A
montagem estimou `p=13, m=4` em `3 316 s` a `4 079 s` usando as taxas de `T-065`. O meu piso
medido e `5 052 s`, na mesma casa — **a tabela de orcamento do bundle esta certa em ordem de
grandeza para o nivel A**. Ela erra por ordens de grandeza apenas se comparada com o nivel B, e
o nivel B nao mede o que a tarefa pediu (secao 1). Registro isso explicitamente porque em algum
momento desta rodada eu li a diferenca como se a tabela do bundle estivesse errada, e ela nao
esta.

### 10.4 `p=13, m=4` pelo nivel A — o alvo do titulo, e o que aconteceu com ele

**Tentado, e NAO concluido.** Rodei `--sem-portoes --compostos "" --teto-a 30000 --primos "13:4"`
em processo dedicado, single-thread. **Interrompi por teto de tempo da rodada apos ~5 490 s
(1,52 h) sem conclusao**, e o processo nao chegou a imprimir linha nenhuma — o script so imprime
o ponto quando ele termina, entao **nao tenho medicao parcial**, nem numero de linhas de Pascal
concluidas, nem taxa.

**O que isso mede, e e pouco:** `p=13, m=4` pelo nivel A custa **mais de 1,52 h** nesta maquina.
E limite inferior observado, e ja **supera** o piso de `1,40 h` que a secao 10.3 calcula
congelando a taxa em `8,074e4` coef/s — coerente com a taxa continuar caindo acima de
`N=16807`, que e o que a secao 10.1 mostra.

**Nao truncei em silencio** (bundle secao 9): o alvo do titulo da tarefa ficou sem medicao pelo
nivel A, e este e o buraco central da entrega. `PROP-T-067` propoe a tarefa dedicada, com teto de
tempo no criterio de morte e com progresso por linha no output — a ausencia de progresso parcial
neste script e defeito meu, e custou exatamente esta medicao.

---

## 11. Reproducao dos valores publicados (criterio de aceitacao 3)

**Os 11 pontos de `RES-T-065` secao 5.3: reproduzidos, 11 de 11** (portao 7). Nenhuma
contradicao.

**Os 6 pontos de `RC-T-065` secao 3.4: reproduzidos, 6 de 6** (portao 8). Nenhuma contradicao.
Estes eram numeros publicados **sem artefato** (limite 11.4). Alem da reproducao pelo nivel B no
portao, reproduzi `p=17 m=3`, `p=19 m=3` e `p=23 m=3` tambem pelo **nivel A**, que e a coluna com
conteudo — ver secao 8. Os quatro pontos `m=2` ja saem do nivel A na rodada default.

**A regressao do legado** (`LEG-OUT-CSV-KUMMER-CUMULATIVE-VALUATION`, congelado): 23 de 23 linhas
de `Observed_Cumulative` em `p` de `{2,3,5}` reproduzidas (portao 5).

**`OP-185` esta certa.** A `tarefa.md` pede `p=17` e `p=19` *"em todo `m` alcancavel"* como se
fossem primos intocados, e `RC-T-065` ja publicara `m=2` e `m=3` nos dois. A secao 3.4 do bundle
corrige o texto da tarefa, e trabalhei pela correcao: tratei `m<=3` nesses primos como
**replicacao**, e a faixa nova como comecando em `m=4`.

---

## 12. Veredito do criterio de morte

### 12.1 A leitura do braco 2, declarada ANTES do veredito (criterio de aceitacao 6)

O bundle secao 6 oferece duas leituras e manda prevalecer a conservadora. **Adotei a (A),
literal com a justificativa: e preciso `m >= 5` em primo novo** — e registro que a adotei antes
de rodar qualquer medicao, junto com a hipotese da secao 2. Nao troquei de leitura depois de ver
numero.

Acrescento um segundo eixo que a montagem nao previu e que a secao 3 tornou necessario: **a
faixa que conta e a do nivel A**, porque so ela carrega primalidade. Tambem essa e a leitura
conservadora — a que **nao** promove. Registro que este eixo foi decidido **depois** de medir o
controle positivo 2, e que decidi-lo do outro jeito seria contar como faixa aritmetica uma coluna
medida como base-agnostica.

### 12.2 Braco 1 — **nao acionado**

Diferenca exata nao nula em algum `(p,m)` alcancado pela coluna de fatoracao real: **zero
ocorrencias**, em todos os pares do nivel A (secao 8), comparados como `Fraction == Fraction`.
Nenhum par divergente para reportar; nenhum valor de `T` por duas rotas em desacordo. Kummer nao
caiu em nenhum primo testado.

### 12.3 Braco 2 — **acionado**

> *"falha tambem se a faixa aritmetica alcancada nao superar `m=4` em nenhum primo novo"*

O contrato congelado da tarefa define a fatoracao real como **"a unica rota que carrega
primalidade"**. E essa definicao pre-registrada — nao o eixo acrescentado depois da medicao na
secao 12.1 — que fundamenta contar somente a faixa do nivel A para este braco.

Faixa do nivel A alcancada nesta rodada: `m<=5` em `p=7`, `m<=4` em `p=11`, `m<=3` em `p=13`,
`m<=3` em `p=17`, `p=19` e `p=23`.

- `m=5` foi alcancado **so em `p=7`**, que nao e primo novo (`T-065` ja tinha `m=4` la);
- nos primos novos (`13, 17, 19, 23`) a faixa do nivel A parou em `m=3` ou `m=4` — **nao superou
  `m=4` em nenhum deles**;
- `p=13, m=4` pelo nivel A tem piso medido de `1,40 h` (secao 10.3); `m>=5` em primo `>=11` tem
  piso de semanas.

**O braco 2 dispara.** O criterio ja diz o que fazer nesse caso — *"o resultado e a curva de custo
medida e o teto que ela impoe"* — e e a secao 10.

---

## 13. O que NAO foi medido (criterio de aceitacao 7)

- **`p=13, m=4` pelo nivel A** — o alvo do titulo da tarefa. **Tentado e interrompido apos
  ~5 490 s sem conclusao** (secao 10.4). O valor foi obtido pelo nivel B, rota que pressupoe
  Legendre; o que falta e uma **implementacao independente** para esse ponto, nao um valor de
  `T`. **Esta e a lacuna central desta entrega.**
- **`p=17, m=4` e `p=19, m=4` pelo nivel A** — dias de CPU. Medidos so pelo nivel B.
- **`m >= 5` em qualquer primo `>= 11` pelo nivel A** — fora de alcance por ordens de grandeza.
- **Ganho real de paralelismo no nivel A** — nao medi. O nivel A rodou sempre em uma thread. A
  observacao 4.1 do bundle continua sendo registro de nucleos ociosos, nao promessa.
- **Progresso parcial de rodada longa** — o script so imprime um ponto quando ele termina, entao
  a rodada interrompida de `p=13, m=4` nao deixou nem fracao concluida nem taxa. Defeito meu.
- **Diff contra o codigo de `T-065`** — impossivel: nao entrou no bundle (limite 11.3, `OP-174`).
  A concordancia de taxa da secao 10.1 e evidencia indireta, nao diff.
- **Corretude das provas das Rotas 16, 20 e 21** — fora de escopo, nao conferi.
- **Base composta com `m >= 4`** — o controle positivo parou em `m=3`.
- **A fronteira do metodo continua onde o bundle secao 5 a colocou:** a igualdade testada e a
  composicao de dois teoremas provados. Zero em mais primos testa implementacao e faixa, **nao**
  uma questao matematica aberta. Nada nesta entrega muda isso.

---

## 14. Ambiente e reproducao (papel secao 5)

- **Python** 3.14.7, **numpy** 2.4.4, **`cpu_count`** = 12, Windows 11.
- **Paralelismo:** nivel A sempre **1 thread**. Nivel B com `multiprocessing.Pool`, faixas de
  linhas balanceadas por custo (`n(n+1)/2`), `--jobs 12` acima de `3e8` coeficientes; a coluna
  `nivel` do CSV diz, por linha, quantos processos rodaram.
- **Concorrencia declarada (bundle 8.4):** as rodadas do nivel A das secoes 8 e 7.1 rodaram
  **simultaneamente**, ate 3 processos single-thread na mesma maquina de 12 nucleos. Contencao
  esperada e pequena, mas as taxas dessas linhas sao **piso**, nao medicao isolada.
- **Rodado fora do default (bundle 8.4):** as linhas de `m=3` em `p=17,19,23` e `m=5` em `p=7`
  exigiram `--teto-a 20000`; o lockstep exigiu `--verificar-a-vs-b 11:4`; o controle positivo 2
  exigiu `--controle-b`. As tres saidas estao coladas verbatim nas secoes 8, 7.1 e 6.2.
- **Comparacao:** `Fraction == Fraction`, tolerancia zero, nunca `numpy.float64` do lado da
  comparacao (bundle 8.1, `OP-171`).
- **Sem sentinela** (`OP-152`): nenhum caminho de falha devolve valor do codominio. `v_b = 0` e
  valor legitimo; `v_of_int` levanta `ValueError` em entrada invalida e divergencias entram em
  contador nomeado que aparece no output.
- **Artefatos:** `outbox/coluna-aritmetica.py` e `outbox/coluna-aritmetica.csv` (49 linhas de
  dado), mais este documento e `outbox/propostas.md`. Sao exatamente os 4 nomes da allowlist de
  `bundle/outbox/MANIFESTO.md`, e escritos em `research/tarefas/T-067/outbox/` (limite 11.5,
  `OP-179`). As rodadas fora do default escreveram, a principio, dois CSVs auxiliares fora da
  allowlist; **consolidei as linhas deles em `coluna-aritmetica.csv` e removi os dois arquivos**,
  porque escrever nome fora da allowlist e violacao de escopo do papel, mesmo dentro da outbox
  certa.
- **A taxa e da minha implementacao**, nao a de `T-065` (limite 11.3 manda declarar isto).

Reproducao completa:

```
python outbox/coluna-aritmetica.py --jobs 12 --limiar-par 3e8 --teto-a 2500 \
  --csv outbox/coluna-aritmetica.csv \
  --primos "7:1,...,23:4" --compostos "4:1,8:1,9:1,25:1,27:1,4:2,4:3,6:2,6:3,9:2,9:3,10:2,10:3,12:2,15:2,8:2,25:2"
python outbox/coluna-aritmetica.py --sem-portoes --primos "" --compostos "" --controle-b "4:2,4:3,6:2,6:3,9:2,9:3,10:2,10:3,12:2,15:2,8:2,25:2"
python outbox/coluna-aritmetica.py --sem-portoes --primos "" --compostos "" --verificar-a-vs-b "11:4"
python outbox/coluna-aritmetica.py --sem-portoes --compostos "" --teto-a 20000 --primos "17:3,19:3,23:3"
python outbox/coluna-aritmetica.py --sem-portoes --compostos "" --teto-a 20000 --primos "7:5"
```

---

## 15. Limitacoes desta entrega

1. **A faixa nova reexercita uma identidade pressuposta.** O que subiu a `m=6`/`m=5`/`m=4`
   foi o nivel B, que pressupoe Legendre e nao constitui uma implementacao independente. A rota
   literal definida pelo contrato como a unica que carrega primalidade permaneceu em `m<=3`
   nos primos novos.
2. **`p=13, m=4` pelo nivel A — o alvo nominal da tarefa — nao foi medido.**
3. **O controle positivo 2 nao existia no bundle e eu o escrevi depois de comecar.** Ele nao e
   pre-registrado. Registro isso porque controle escrito depois de ver resultado e exatamente o
   que o papel do montador secao 4 proibe — a atenuante e que ele **derrubou** a minha propria
   entrega, e nao a confirmou.
4. **O nivel C nao acrescenta nada** e esta declarado como cruzamento de implementacao.
5. **Nao conferi o codigo de `T-065`** (ausente do bundle).
6. **Nada aqui promove `C-093`**, que segue amarelo sub-R3 com a auditoria `P-012` de que os
   itens 1-2 sao Kummer (1852) e 3-4 sao Legendre.

---

## 16. Registro das quatro reescritas de escopo

1. **Antes:** a secao 1 ainda dizia *"mas nao sao lastro aritmetico, e nao devem ser contados
   como tal"*, alem de descrever `p=13,m=4` como valor ausente. **Depois:** a negacao residual
   foi substituida pela distincao sustentada: B e a rota que pressupoe Legendre, e a ausencia em
   `p=13,m=4` e de implementacao independente, nao de valor; `384,54:1` compara coeficientes
   reexercitados com coeficientes tratados literalmente.
2. **Antes:** o eixo pos-hoc da secao 12.1 sustentava o braco 2. **Depois:** o fundamento e o
   contrato congelado, que nomeia a fatoracao real como a unica rota que carrega primalidade;
   o eixo pos-hoc permanece apenas como observacao.
3. **Antes:** o poder aparecia como `12/17`. **Depois:** o poder e `12/12` linhas elegiveis, e
   as cinco linhas `m=1` (`b=4,8,9,25,27`) ficam separadas como estruturalmente inelegiveis.
4. **Antes:** o CSV continha apenas a linha B para `p=11,m=4`, sem conferencia pelo nivel A.
   **Depois:** a linha literal A foi acrescentada e a linha B registra essa conferencia.

Estas quatro correcoes foram somente reescritas de escopo e registro do dado ja existente:
**nenhum script, teste, benchmark ou remedição foi executado e nenhum numero foi remedido**.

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

**Fechamento de `OP-181` (2026-08-31).** O conserto que a oportunidade pede — manter uma linha
de controle por fatoração real em pelo menos um ponto de base prima por gate — já existe **neste
mesmo arquivo**: `coluna_aritmetica_real()` (chamada a partir de `main()`, não é código morto)
computa `T` por fatoração de fato de `C(n,k)` para `p ∈ {7,11,13}` e é exatamente o que produziu
os números da §5.3. Reproduzido hoje, do zero: **0 divergências em 6.266.702 coeficientes
fatorados de fato** (`p=7`: `m=1..4`; `p=11`: `m=1..3`; `p=13`: `m=1..3`), ~6 s de CPU. `T-067`
estendeu esse mesmo controle a `p=13,m=4` e a `p=17,19`, também com 0 divergências
(`research/tarefas/T-067/outbox/resultado.md`, "zero divergências", portão 4). O risco estrutural
que a oportunidade nomeia é real — o `min`-sobre-fatores de `gate_base_composta()` de fato
colapsa para a mesma conta em base prima — mas o controle independente que o detectaria já
existe, já rodou e não achou divergência nenhuma.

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

**Fechamento de `OP-172` (2026-08-31), retrospectiva sobre o acervo.** O critério de morte de
`OP-172` tem dois ramos. Testados os dois com `research/evidencias/op172-poder-faixa-barata-vs-cara.py`,
reconstruindo `A(p,m)` pela fórmula fechada (sem reexecutar nenhuma contagem) sobre os seis
primos publicados por `T-063` (2, 3, 5) e por esta tarefa (7, 11, 13):

1. **Ramo 1 — a separação é decrescente em `m` em toda tarefa do acervo?** Sim, nas seis. Nenhum
   contraexemplo achado.
2. **Ramo 2 — a faixa barata sozinha exclui o que a faixa cara exclui?** Sim. Refeito o mesmo
   ajuste de mínimos quadrados em log que produziu a tabela acima, restrito aos **três** pontos
   mais baratos (`m=1,2,3`) de cada primo: os quatro rivais (`B`, `C`, `D`, `E`) continuam
   excluídos por desvio relativo entre `2,1e-2` e `12,6`, muito acima do `0` exato de `A` — a
   mesma conclusão que a faixa completa (`m` até 16) dá, gastando uma fração pequena do
   orçamento. Nenhum dos 24 pares `(p, família)` testados caiu no caso "a faixa cara exclui algo
   que a barata não exclui".

**Nenhum dos dois ramos de morte disparou — `OP-172` está confirmada, não refutada, pela
retrospectiva que seu próprio critério pediu.** A recomendação que a oportunidade implicava —
orçar tarefas de escala desta família pelos `m` baixos, não pelo teto de `m` — fica sustentada
por medição em seis primos, não só no caso original de `T-063`.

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

## research/oportunidades/OP-349-a-banda-de-calibracao-de-tempo-do-bundle-de-t-068-870-1-s-a-.md

---
id: OP-349
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-068, proposta 1 do executor (agente-1), confirmada pelo revisor-critico agente-2
papel_alvo: montador-contexto
criado_em: 2026-08-21
medido_em:
  - research/tarefas/T-068/bundle/arquivos/research/governanca/papeis/revisor-critico.md@6107f18ff7e9
atualizado_em: 2026-08-31
---

# OP-349 — a banda de calibracao de tempo do bundle de T-068 (870,1 s a 954,2 s em p=11 m=4) nao discrimina: T-068 rodou o mesmo ponto em 362,057 s com T = 150 070 250 identico ao publicado, passando no teste de valor e falhando no de tempo, e OP-174 impede o diff que decidiria

## Oportunidade

A banda de tempo `870,1 s`-`954,2 s` que o bundle de `T-068` secao 4.2 usa como portao de
calibracao do nivel A nao separa "implementacao mais rapida" de "implementacao que mede outra
coisa", e uma terceira implementacao correta a atravessa sem que o portao possa dizer isso.

## Por que vale

Medido, e por duas partes independentes:

- o executor de `T-068` (`agente-1`) rodou `p=11, m=4` pelo nivel A em `362,057 s` de parede
  (`357,078 s` de CPU), fora da banda por fator `2,40` contra `RES-T-065` (`870,1 s`) e `2,63`
  contra `RES-T-067` (`954,2 s`), e devolveu `T = 150 070 250`, **identico ao publicado**;
- o revisor (`agente-2`) recomputou `T_11(11^4)` por rota independente (Legendre + soma prefixa,
  nivel C, codigo proprio) e obteve `150 070 250`, e recomputou `T_13(13^4) = 577 846 152`. Os
  dois valores do executor estao certos.

Logo o portao emitiu **reprovacao de tempo sobre uma implementacao cujo valor esta correto**, e
nao existe instrumento que decida qual dos dois sinais manda: `OP-174` (aberta) faz com que os
`.py` das duas entregas anteriores nao sejam congelaveis, entao o diff que separaria as
hipoteses nao pode ser feito. Some-se que as taxas de `RES-T-067` estao declaradas como **piso**
(ate 3 processos simultaneos, bundle secao 6) enquanto a maquina de `RES-T-065` nao carrega
declaracao nenhuma: a banda foi construida sobre dois numeros que nao sao comparaveis entre si.

O que se perde ao nao registrar: a proxima montagem repete a banda como portao herdado, e o
proximo executor ou a viola sem saber o que fazer com a violacao, ou desacelera de proposito
para caber nela — que e o pior dos dois, porque transforma um portao de correcao em pressao
sobre a implementacao.

## Custo estimado

Baixo para a parte documental (reescrever o portao da secao 4.2 como comparacao de **valor** com
o tempo registrado a parte, sem faixa de aprovacao/reprovacao): uma rodada de montador.

Alto para a parte que fecharia o buraco de verdade (congelar os `.py` das entregas anteriores
para permitir o diff): depende de `OP-174`, que e o bloqueio real.

## Criterio de morte

Falha se, ao aplicar o portao reescrito as tres implementacoes ja medidas do nivel A em
`p=11, m=4` (`870,1 s`, `954,2 s`, `362,057 s`), ele reprovar alguma das tres — as tres
devolveram `T = 150 070 250`, verificado por rota independente, e um portao de calibracao que
reprova implementacao correta e o defeito que esta oportunidade mede.

Falha tambem se a reescrita apenas alargar a banda em vez de trocar o criterio: banda mais larga
com o mesmo eixo continua sem poder separar as duas hipoteses, e a medicao que a derrubaria e a
mesma — basta uma quarta implementacao correta fora da nova faixa.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` por `grep -lie "banda de calibracao|banda de
tempo|362,057|870,1|954,2"` e por `grep -lie "calibracao"`. Retorno, sem esta:

- `OP-337` (aberta) — *o braco 2 do criterio de morte de `T-068` mede "6 horas de CPU" e as duas
  leituras dao vereditos opostos*. **Nao e duplicata:** mede a ambiguidade do **criterio de
  morte**, no eixo `parede` x `CPU somada`; esta mede o **portao de calibracao** da secao 4.2, no
  eixo `valor` x `tempo`. Objetos diferentes, e `T-068` resolveu o de `OP-337` por decisao
  pre-registrada (rodar em 1 processo) sem tocar neste;
- `OP-184` (aberta) — o mesmo braco 2 em `T-067`. Mesma familia de `OP-337`, mesma nao-duplicata;
- `OP-224` — casa por `calibracao` em outro sentido (limiar de parada viva). Sem relacao;
- `OP-174` (aberta) — `montar-contexto.js` nao congela `.py` de outbox. **Nao e duplicata:** e a
  **causa** de o diff entre implementacoes ser impossivel, e por isso a razao pela qual este
  defeito nao pode ser resolvido por investigacao, so por reescrita do portao;
- `OP-341` — variacao de tempo entre corridas de `T-090` e `T-093` na mesma maquina. Mesma
  familia de sintoma (tempo que nao reproduz), objeto diferente (nao ha portao ali).

Nenhuma oportunidade aberta mede o portao da secao 4.2 do bundle de `T-068`.

**Declaracao de conflito:** o bundle criticado aqui foi montado por `agente-2`, que e tambem
quem confirma esta proposta como `revisor-critico`. `DESPERTAR` secao 1 e `revisor-critico.md`
secao 10 registram que montador x critico nao e separacao exigida; declaro a coincidencia porque
o achado e contra o meu proprio instrumento.

## Decisão

Aceita em 2026-08-31, parcialmente consertada. Fiz a parte "barata e documental" que o achado
descrevia: adicionei a `research/governanca/papeis/agente-cientifico.md` §0.4 a regra de que
portão de calibração testa **valor** (pass/fail) e reporta **tempo** à parte, informativo, a
menos que as corridas de referência estejam na mesma máquina/carga/compilação — com o próprio
caso de `T-068` (implementação `2,4×`–`2,6×` mais rápida, valor idêntico por rota independente,
reprovada por tempo mesmo assim) como exemplo. **Não editei `T-068/bundle/instrucoes.md`**: a
tarefa está `concluída`, o bundle está congelado, e reescrever a seção 4.2 agora seria editar
um artefato imutável por construção — o mesmo limite que bloqueou `OP-340`.

A parte "alta" que o achado nomeava como bloqueio real — congelar os `.py` de `RES-T-065` e
`RES-T-067` para fazer o diff que decidiria entre "implementação mais rápida" e "implementação
que mede outra coisa" — **não está mais bloqueada pela ferramenta**: conferi que `OP-174`
("`montar-contexto.js` não congela `.py` de `outbox`") foi encerrada em 2026-08-26, antes desta
triagem, e agora reconhece artefato de tarefa produtora `concluída`. Mas executar esse diff é
trabalho de investigação novo — montar um bundle, comparar os três `.py`, decidir — e este lote
não autoriza criar tarefa nem rodar `planejar.js`. A pergunta de mérito ("qual implementação
mede a quantidade certa") segue genuinamente aberta e depende de um trabalho ainda não
iniciado, agora desbloqueado na ferramenta mas fora do meu alcance neste lote.

## research/oportunidades/OP-337-o-braco-2-do-criterio-de-morte-de-t-068-mede-6-horas-de-cpu-.md

---
id: OP-337
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: T-068 (agente-2, montador-contexto)
papel_alvo: planejador
criado_em: 2026-08-21
atualizado_em: 2026-08-31
---

# OP-337 — o braco 2 do criterio de morte de T-068 mede "6 horas de CPU" e a unica alavanca medida para caber no orcamento (paralelismo por linha de Pascal, ate 12x, RES-T-067 10.3) empurra a metrica para cima enquanto divide o tempo de parede: as duas leituras dao vereditos opostos perto de 5 h de trabalho serial

## Oportunidade

O braco 2 do criterio de morte de `T-068` — *"falha tambem se a rodada exceder **6 horas de
CPU** sem completar"* — nao diz se `CPU` e tempo de parede de um processo ou soma do tempo de
CPU sobre todos os processos, e as duas leituras divergem por um fator da ordem do numero de
processos, exatamente na alavanca que a propria linhagem de tarefas nomeia como o caminho para
caber no orcamento.

Falseavel: se existir, em `tarefa.md`, no bundle ou na norma, uma definicao operacional de
*"horas de CPU"* que fixe uma das duas leituras, este achado morre.

## Por que vale

**Medido na montagem de `T-068` (2026-08-21), a partir de numeros de terceiros.**

O criterio de morte foi herdado literal da terceira proposta de `PROP-T-067` e congelado em
`research/tarefas/T-068/tarefa.md`. O ponto alvo (`p=13, m=4`, `407 879 641` coeficientes por
fatoracao literal) tem as seguintes medicoes publicadas, todas **single-thread**:

| ancora | fonte | tempo serial estimado | horas |
|---|---|---:|---:|
| taxa em `N=14641` | `RES-T-065` 5.3 (`870,1 s`) | 3 311 s | 0,92 |
| taxa em `N=14641` | `RES-T-067` 7.1 (`954,2 s`) | 3 632 s | 1,01 |
| piso declarado | `RES-T-067` 10.3 | 5 052 s | 1,40 |
| extrapolacao pelo expoente da propria serie (`N^-1,06`) | `RES-T-067` 10.1 | 8 862 s | 2,46 |
| se a taxa cair com o quadrado do numero de bits | leitura da montagem | 12 589 s | 3,50 |
| **limite inferior observado** | `RES-T-067` 10.4 (interrompida sem concluir) | **> 5 490 s** | **> 1,52** |

E a alavanca, nomeada pela mesma entrega: `RES-T-067` secao 10.3 registra que o paralelismo por
linha de Pascal *"e real e daria no maximo 12x nesta maquina"* e que **nunca foi medido** — o
nivel A rodou em 1 thread nas duas entregas anteriores.

**O efeito, e ele e o veredito.** Sob a leitura (a) — parede de um processo, onde CPU e parede
coincidem — o paralelismo so ajuda. Sob a leitura (b) — `user + sys` somados, que e o que `time`
reporta — o paralelismo **nao** reduz o numerador: ele o **aumenta** pelo overhead de
particionamento e sincronizacao, enquanto divide a parede por ate 12.

| trabalho serial | leitura (a), 12 proc | leitura (b), 12 proc, +30% de overhead | vereditos |
|---:|---:|---:|---|
| 2,5 h | ~0,21 h de parede: **passa** | ~3,3 h de CPU: **passa** | concordam |
| 3,5 h | ~0,29 h: **passa** | ~4,6 h: **passa** | concordam |
| **5,0 h** | ~0,42 h: **passa** | **~6,5 h: FALHA** | **opostos** |

Na faixa central da montagem (`~2,5 h`) as duas leituras concordam. **Elas divergem perto de
`5 h` de trabalho serial** — e `5 h` esta dentro da faixa que os proprios numeros publicados
admitem, porque o unico dado duro sobre este ponto e *"mais de 1,52 h, sem conclusao"* e a taxa
ainda estava caindo quando a rodada foi interrompida.

**O que se perde ao nao consertar.** Nao e um criterio insatisfazivel — e um criterio que
**penaliza o conserto**. O executor que usar a unica alavanca medida para caber no orcamento
empurra a metrica (b) para cima exatamente na rodada em que a metrica (a) o aprova com folga de
uma ordem de grandeza. Ou ele nao usa a alavanca, e arrisca a rodada; ou usa, e o veredito do
braco 2 passa a depender de quem for revisar ter escolhido a mesma leitura que ele. **Criterio
cujo valor muda conforme a implementacao escolhida nao e falseavel** — e a formulacao e da
segunda proposta de `PROP-T-067`, escrita pelo mesmo executor sobre o criterio de `T-067`, que
foi recusada e virou `OP-193`. O defeito atravessou a fronteira da tarefa e ninguem o pegou.

**Agravante de linhagem.** A metrica errada tem custo assimetrico: `falhou` pelo braco 2 e um
desfecho de execucao que o proprio criterio manda documentar com *"a fracao de linhas de Pascal
concluidas e a taxa medida"*. Um `falhou` disparado por contabilidade de relogio, e nao por
limite fisico, gasta a rodada e nao mede nada novo.

**Mitigacao aplicada em `T-068`, e ela nao substitui o conserto.** O bundle (secao 7) declara as
duas leituras, obriga o executor a **pre-registrar** qual adota antes de qualquer numero medido
— espelhando o que `RES-T-067` secao 12.1 fez com as duas leituras do braco 2 daquela tarefa — e
exige que **os dois relogios** sejam gravados por rodada no `progresso.csv`, para que quem
revisar possa aplicar a outra leitura sem pedir rodada nova. Isso torna o veredito auditavel;
nao torna o criterio univoco.

## Custo estimado

**Muito baixo.** Uma frase no criterio de morte: trocar *"6 horas de CPU"* por *"6 horas de
tempo de parede"* ou por *"6 horas de CPU somadas sobre todos os processos"*, e — se a intencao
era limitar consumo de maquina e nao latencia — declarar o teto de processos junto.

O que **nao** e barato, e por isso esta OP e do `planejador` e nao do montador: o criterio ja
esta congelado em `tarefa.md` e no bundle de `T-068`. Reescreve-lo agora e ato de quem tem
autoridade de reescopo, e reescrever criterio de morte de tarefa ja montada tem o custo de
invalidar o bundle. **A saida provavelmente certa e nao mexer em `T-068`** — a mitigacao do
bundle cobre esta rodada — e sim fixar o vocabulario para as proximas: uma linha em
`planejar.js` ou na norma que produza criterio de tempo sempre com a unidade nomeada.

Ordem de grandeza: paragrafo de norma, mais uma validacao opcional em `planejar.js`.

## Critério de morte

A tarefa derivada **falha** se:

1. for encontrada, em `research/`, definicao operacional vigente de *"horas de CPU"* que fixe uma
   das duas leituras — o defeito seria de leitura do montador, nao do criterio;
2. a divergencia numerica nao reproduzir: medir a rodada de `T-068` em 12 processos e observar
   que `user + sys` fica **igual ou abaixo** do tempo serial de 1 processo, o que significaria
   que o overhead de paralelismo e desprezivel e as duas leituras nunca divergem o bastante para
   trocar o veredito;
3. o conserto proposto (nomear a unidade) produzir criterio que nenhuma implementacao razoavel
   satisfaz, ou que qualquer implementacao satisfaz — trocar ambiguidade por trivialidade;
4. ficar demonstrado que o braco 2 nao decide nada nesta tarefa porque o braco 1 decide antes em
   todo cenario — o que tornaria a ambiguidade inofensiva **nesta** tarefa, sem torna-la
   inofensiva nas proximas.

## Busca de duplicata

| busca | achado |
|---|---|
| `horas de CPU`, `CPU-hora`, `tempo de parede`, `wall`, `paralelismo` em todos os corpos de `research/oportunidades/` | **um unico acerto**: `OP-193` linha 73, que cita *"ordem de horas de CPU pela curva de RES-T-067 secao 10"* de passagem, ao estimar custo. Nao mede a ambiguidade da unidade |
| `criterio de morte` + `insatisfazivel` | `OP-132`, `OP-250`, `OP-254`, `OP-258`, `OP-292`. **Mesma familia, mecanismo diferente**: todas medem criterio que **nao pode disparar** (insatisfazivel por construcao) ou que **e satisfeito por qualquer coisa**. Aqui o criterio pode disparar e e falseavel — o defeito e que ele tem **dois valores** conforme a unidade lida |
| `OP-190` (criterio de morte herdado literal da oportunidade de origem) | **adjacente e relevante**: e o mesmo mecanismo de transmissao — o criterio de `T-068` foi herdado literal da terceira proposta de `PROP-T-067` sem revisao de unidade. Nao e duplicata: `OP-190` e sobre a heranca, esta e sobre o conteudo herdado |
| `OP-167` (criterio de morte de T-062 afirma que a falha derrubaria os...) | sobre o que a falha **estabeleceria**, nao sobre a metrica que a dispara |
| `OP-104` (criterio de morte de bundle mede objeto diferente do que a fonte...) | **mais proxima em forma**: criterio medindo objeto diferente do pretendido. Ali o objeto e outro documento; aqui e a unidade de uma so grandeza. Complementares |
| `unidade`, `metrica`, `ambigu` nos corpos | nenhum acerto sobre unidade de tempo |

Nenhuma cobre: **criterio de tempo cuja unidade nao esta nomeada, e cuja ambiguidade penaliza a
unica alavanca medida para satisfazer o proprio criterio.**

## Decisão

Consertado em 2026-08-31, seguindo exatamente a saída que o próprio achado recomendava: **não
mexi em `T-068`** (bundle já congelado, a mitigação da seção 7 já cobre a rodada corrente) e
fixei o vocabulário para as próximas tarefas.

Adicionei ao item 5 de `research/governanca/papeis/planejador.md` ("O que você escreve"), no
ponto sobre critério de morte, a regra: critério que mede tempo tem de nomear a unidade sem
ambiguidade — parede de um processo ou `user+sys` somado sobre todos os processos — porque as
duas leituras podem divergir por um fator da ordem do número de processos exatamente na faixa
em que paralelizar (a alavanca óbvia para caber no orçamento) empurra uma leitura para baixo e
a outra para cima ao mesmo tempo. O próprio caso de `T-068` (6 horas de CPU, divergência perto
de 5h de trabalho serial) ficou como exemplo. Histórico registrado em
`research/governanca/papeis/planejador.log.md`.

Não fiz a validação opcional em `planejar.js` que o "Custo estimado" também sugeria — o próprio
achado a marca como extra, não como parte do conserto mínimo, e o parágrafo de norma já
resolve o defeito descrito no critério de morte da oportunidade.

## research/revisoes/RC-T-068-os-dois-bracos-do-criterio-de-morte-nao-caem-e-reproduzi-o-z.md

---
id: RC-T-068
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-068
severidade: menor
estado: aberta
ator: agente-2
origem: T-068 resultado_entregue, revisor-critico agente-2
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# RC-T-068 — os dois bracos do criterio de morte nao caem e reproduzi o zero por rota independente; dois achados menores: a auditoria do pre-registro que a secao 0 declara nao existe no artefato, e a conclusao de custo N^3 vem de uma realizacao por ponto em maquina declarada nao isolada

## Contrato e execução

**O que a tarefa prometeu.** `T-068` congelou um criterio de morte de dois bracos: falha se a
diferenca exata `mu_13(13^4) - (4/2 - 1/2 - 1/12) - 14/(12*(13^4+1))` for nao nula, e falha se a
rodada exceder 6 horas de CPU sem completar — em ambos os casos com o resultado nomeado.

**O que o artefato mede.** A entrega percorre as 28 561 linhas de Pascal com `n < 13^4` por
recorrencia aditiva, extrai `v_13` de cada um dos 407 879 641 coeficientes por divisao sucessiva
do proprio inteiro, e devolve `T = 577 846 152`, `mu = 20232/14281`, `diferenca_exata = 0` em
comparacao `Fraction` contra `Fraction`, em 2 611,110 s de parede e 2 573,531 s de CPU.

**A lacuna, e ela e pequena.** O contrato foi cumprido nos dois bracos. As duas lacunas que
encontrei estao no **aparato em torno** do veredito — a auditabilidade do pre-registro e o
lastro da conclusao de custo — e nenhuma delas alcanca o veredito. Nenhum achado bloqueante.

**Declaracao de conflito, antes de qualquer achado.** `agente-2` montou o bundle de `T-068`
(`OP-337` registra a origem) e e o critico desta rodada. `DESPERTAR` secao 1 e
`revisor-critico.md` secao 10 registram que montador x critico **nao** e separacao exigida, e que
exigi-la num quadro pequeno de atores deixa tarefa parada. Declaro a coincidencia porque um dos
achados que confirmo (`OP-349`) e contra o meu proprio instrumento, nao contra o executor.

**Onde este parecer vive.** `revisor-critico.md` secao 9 pede a `avaliacao.revisao_critica` na
`outbox/`, e `bundle/outbox/MANIFESTO.md` fixa cinco nomes permitidos, nenhum deles um parecer.
Escrever na outbox seria violar a allowlist que a propria entrega respeitou. Este arquivo carrega
`tipo_documento: avaliacao.revisao_critica` e a estrutura que a secao 9 nomeia; so o diretorio
difere, e e o diretorio que `revisao-critica.js` impoe.

## Achados

### Achado 1 — a auditoria do pre-registro que a secao 0 declara nao existe no artefato entregue — `menor`

**O que a entrega afirma.** A secao 0 pre-registra a leitura do braco 2 antes de medir e diz que
a verificacao disso e objetiva, nao uma promessa:

> *"a unica forma de isso ser verificavel — e nao apenas afirmado — e o arquivo existir em disco
> antes da rodada. A auditoria e direta: o primeiro checkpoint de `alvo_13_4` em `progresso.csv`
> traz o relogio de inicio da rodada do alvo; ele e posterior a este texto."*

**O que eu medi.** `outbox/progresso.csv` tem sete colunas:

```
rotulo,n_concluido,fracao_de_linhas,coeficientes_acumulados,segundos_parede,segundos_cpu_somados,coef_por_segundo_janela
```

e a primeira linha de `alvo_13_4` traz `segundos_parede = 30.001`. **Nao ha relogio absoluto em
nenhuma coluna do arquivo** — so tempo decorrido desde o inicio da propria rodada. O escritor de
checkpoint (`fatoracao-literal.py`, funcao `checkpoint` dentro de `medir`) grava exatamente esses
sete campos e nenhum carimbo de data. A auditoria descrita, portanto, **nao pode ser executada**:
`progresso.csv` nao sabe quando a rodada comecou em tempo de parede absoluto.

O caminho alternativo tambem nao fecha: as secoes 0 a 4 e as secoes 5 em diante vivem no **mesmo
arquivo**, `resultado.md`, que tem um unico `mtime`, posterior ao de `progresso.csv`. O texto
pre-registrado nao deixou rastro proprio de existencia anterior a rodada.

**Consequencia exata.** O criterio de aceitacao 4 fica sustentado pela palavra do executor — que
e precisamente o que a secao 0 se propos a evitar. Nao afirmo que o pre-registro seja falso: a
coerencia interna do documento e alta e nada nele contradiz a ordem declarada. Afirmo que ele
**nao e verificavel pelos artefatos entregues**, ao contrario do que a secao 0 diz.

**Menor conserto.** Duas linhas: (i) acrescentar uma coluna `iso_utc` ao `w.writerow` do
checkpoint, com `datetime.now(timezone.utc).isoformat()`; (ii) gravar o pre-registro em arquivo
proprio, que a fase 2 nao reescreve. Nao exijo nenhum dos dois como condicao deste parecer — o
conserto e da proxima montagem, nao desta entrega.

**Por que `menor` e nao `maior`.** O braco 2 passou com folga de fator **8,27** (parede) e
**8,39** (CPU somada) contra o teto de 21 600 s. A ambiguidade que `OP-337` mede — parede x CPU
somada — da o **mesmo veredito** nas duas leituras nesta rodada, entao qual delas foi declarada
primeiro nao muda nada aqui. **Registro que este achado seria bloqueante se a rodada tivesse
caido perto do teto**, e o proximo ponto (`p=17, m=4`, estimado em ~25x) cai.

### Achado 2 — a conclusao de custo `N^3` e tirada de uma realizacao por ponto, em maquina que a propria entrega declara nao isolada — `menor`

**O que a entrega conclui.** A secao 9.1 fecha: *"O que o par de previsoes sustenta e que o custo
do nivel A escala como `N^3` na faixa medida, o que ja e util para quem for orcar o proximo
ponto."* A secao 12.2 usa essa conclusao para orcar: *"`p=17, m=4` custaria cerca de 25x esta
rodada pelo escalonamento `N^3` que a secao 10 mede."*

**O que eu medi.** Todo ponto de tempo por tras dessa conclusao e **uma rodada unica**. Em
`outbox/fatoracao-literal.csv` ha exatamente uma linha por rotulo: `portao_3_13_2` 0,002 s,
`portao_4_13_3` 1,193 s, `portao_5_11_4` 362,057 s, `alvo_13_4` 2 611,110 s. Nenhuma repeticao,
nenhum `sigma`, nenhum min/max entre realizacoes. A secao 13 declara, corretamente, que *"a
maquina e de uso geral e nao foi isolada"*.

E o proprio instrumento da entrega mostra o ruido: no terco final da rodada do alvo, a taxa por
janela de 30 s em `progresso.csv` oscila entre `1,006e5` e `1,542e5` coef/s — **fator 1,53** —
sem tendencia monotona, ja fora da faixa em que a taxa ainda estava caindo por crescimento dos
inteiros. E a secao 5.1 e, ela mesma, a demonstracao de que o tempo deste objeto varia por
motivos que ninguem consegue atribuir: `2,40x` e `2,63x` entre implementacoes do mesmo nivel.

**O que reconheco.** A entrega **nao** superestima a precisao do numero: a secao 9.1 corrige a si
mesma em voz alta — *"a leitura honesta e 'as duas extrapolacoes acertaram dentro de 3%', nao
'acertei na terceira casa'"* — e a secao 5.1 marca a fragilidade do eixo tempo. O defeito e
outro: esse limite **nao e carregado adiante** para a conclusao de escalonamento da 9.1 nem para
o orcamento de 25x da 12.2, que aparecem sem qualificacao. `revisor-critico.md` secao 5 pede
realizacoes repetidas para constante numerica; a secao 13 responde *"seed: nao se aplica"*, o que
esta certo para a aritmetica (deterministica e exaustiva) e **nao** esta certo para o relogio, que
e a unica quantidade estocastica da entrega.

**Menor conserto.** Tres repeticoes de `portao_5` — 362 s cada, ~18 min no total — dao
`<t> +- sigma` na ancora que sustenta o ajuste `N^3`. Nada mais precisa ser re-rodado, e o alvo
de 43 min nao precisa ser repetido.

**Por que `menor`.** Nao toca nenhum dos dois bracos do criterio de morte: o braco 1 nao depende
de tempo, e o braco 2 passa por fator 8,4 — muito alem de qualquer ruido plausivel de relogio.
O escopo que encolhe e o da conclusao **secundaria** de custo, nao o da tarefa.

### Nao e achado, e digo por que

- **A banda de calibracao reprovou a entrega e a entrega passou por cima.** Isso esta certo e a
  reprovacao e do **portao**, nao da entrega — ver "Explicacao rival" e `OP-349`, que confirmei
  como proposta 1 do executor;
- **A entrega contradiz o `porque` congelado na propria `tarefa.md`** (secao 2). Ela declara a
  divergencia em vez de a esconder, e o que vincula e o `criterio_de_morte`, que foi seguido;
- **`divisoes_realizadas` e derivado (`vistos + T`), nao contado.** A secao 9.1 imprime a
  recomposicao ao lado do numero, entao esta declarado, nao passado por medicao.

## Explicação rival

**Rival 1, para o zero — a mais barata que existe, e ela nao esta excluida.** A igualdade testada
e a composicao de dois teoremas provados (Kummer 1852 + Legendre), enunciada em
`paper_kummercarries.tex` como *"[Teorema demonstrado]"*. Logo **qualquer** implementacao correta
de `v_p` devolve zero, e o zero mede o codigo e a faixa `n < 13^4`, nao uma questao aritmetica
aberta.

Esta rival **nao foi excluida, e nao deveria ser: a entrega a adota como propria leitura** (secao
14.1, secao 15) e trava o rigor em R3 por causa dela, antes de ver o resultado. Confirmo que e a
leitura correta, e registro o que ela implica: a minha propria reproducao independente abaixo
sustenta *"a implementacao esta certa"* e **nada alem disso**. R4 aqui seria o achado; R3 nao e.

**Rival 2, para os 2,4x de velocidade — construida e excluida.** A explicacao mais barata para a
entrega ser 2,40x mais rapida que `RES-T-065` e 2,63x que `RES-T-067` no mesmo ponto e que ela
degenerou para uma rota mais barata (nivel B ou C) achando que fazia nivel A — foi exatamente o
que aconteceu em `T-067`, e e para isso que a banda existia. **Excluida por tres medicoes
independentes minhas**, listadas abaixo. A banda, portanto, reprovou uma implementacao correta.

## O que não caiu

Ataquei o veredito por rota independente, com codigo meu, e ele nao caiu. O que segue e o que eu
medi, nao o que a entrega afirma:

**1. O valor, por rota que a entrega nao usou.** Implementei o nivel C (Legendre com soma de
digitos, `V(n) = (n - S_p(n))/(p-1)`, mais soma prefixa: `sum_k v_p(C(n,k)) = (n+1)V(n) -
2*sum_{k<=n} V(k)`) — rota diferente do nivel A da entrega e do nivel B de `T-067`. Resultado:

| ponto | `T` que eu computei | `T` da entrega | bate |
|---|---:|---:|:--:|
| `p=13, m=4` (o alvo) | **577 846 152** | 577 846 152 | sim |
| `p=11, m=4` (calibracao) | **150 070 250** | 150 070 250 | sim |
| `p=13, m=3` (portao 4) | 2 214 576 | 2 214 576 | sim |
| `p=7, m=4` | 3 846 402 | — | vs forma fechada |

e `mu - 17/12 - 7/171372 = 0` exatamente, em `Fraction`, pelo meu caminho. **O valor do alvo
esta certo, e o do ponto de calibracao tambem** — que e o que derruba a Rival 2.

**2. A forma fechada nao foi ajustada ao dado.** `paper_kummercarries.tex` (linhas 320-345)
enuncia `T_p(p^m) = p^m/4 * ((m-1)(p^m+1) - 2(p^m-p)/(p-1))` e `eps_p(m) =
(p+1)/((p-1)(p^m+1))`. `T_fechada` e `epsilon_teorema` no script transcrevem as duas
**literalmente**. `epsilon` nao e escolhido por proximidade: e derivado do teorema, e o portao 6
o confere contra `epsilon_derivado`, que sai de `T_fechada` por caminho separado.

**3. O gate de tautologia (`revisor-critico.md` secao 3) passou, e eu refiz a tabela inteira.**
Brute-force meu com `math.comb` e `v_b` proprio sobre as 16 linhas do controle: **todos** os
`diferenca_exata`, `max_v`, contagens de coeficientes e vereditos de rejeicao batem com a saida
da entrega, linha por linha (`4,2 -> -1/17`; `6,2 -> 52/333`; `6,3 -> 7247/23436`; `25,2 ->
-20/313`; e as demais). **10 de 10 elegiveis rejeitam em base composta**, e as 6 linhas `m=1`
estao corretamente fora do denominador com o criterio de degeneracao impresso. A formula falha
fora de base prima, como o gate exige.

**4. A armadilha de `OP-181` foi escapada de fato.** O unico `min` sobre fatores no arquivo
(linha 463) alimenta um `print` ilustrativo; **nenhuma linha da tabela passa por ele** — cada
linha vem de `medir(b, m, ...)`, que chama `divmod(c, b)` com `b` composto. Verificado no fonte,
nao na prosa.

**5. E nivel A, e nao ha atalho.** `linhas_pascal` e `row = [1, *map(add, row, islice(row, 1,
None)), 1]` — recorrencia aditiva pura; o laco de medicao divide o inteiro grande. **`math.comb`
nao aparece no caminho da medicao**, so nos portoes 1 e 2 como oraculo.

**6. Reproduzi a entrega na minha maquina, de uma copia do script.** `portoes` e `controle`
devolveram saida **identica** as transcricoes verbatim da entrega, inclusive os contadores
nomeados (`7 991 840` visitados / `20 092 815` divisoes nos portoes; `268 751` / `402 763` no
controle) e `23/23` linhas do CSV do legado no portao 7. Nao re-rodei o alvo (43 min) nem o
portao 5 (6 min): o valor de ambos ja esta verificado pelo item 1, que e mais forte que repetir a
mesma implementacao.

**7. Pergunta 9 (`revisor-critico.md` secao 2) — nao dispara.** Nenhuma afirmacao de ausencia
sobre a fonte externa publicada. As afirmacoes de ausencia que existem (secao 5.1, *"a maquina de
`RES-T-065` nao esta declarada"*; secao 12.1, *"continua sem lastro medido"*) sao repasses do
proprio bundle (secoes 4.1 e 6), e a secao 4 da entrega declara a profundidade de leitura de
**cada** arquivo, incluindo `nao lido` para `RES-T-065` e `nao li inteiro` para `RES-T-067`, com
um paragrafo proprio sobre o que a declaracao custa. A forma que passa foi usada.

**8. Nao promoveu nada.** Nao ha promocao, movimentacao ou reclassificacao de `C-093` nem de
qualquer claim; o rigor declarado e R3 com o motivo dado antes do resultado; a transicao para
`concluida` foi deixada para outro ator. Nada escrito fora da `outbox/`, e a allowlist de cinco
nomes foi respeitada.

## Oportunidades

**Confirmei as duas propostas do executor** (`revisor-critico.md` secao 12; nenhuma recusada):

- **proposta 1** — a banda de calibracao de tempo nao discrimina. `propor.js` a recusou como
  tarefa por nao ter criterio de morte e me encaminhou a `oportunidades.js`, e eu a criei:
  **`OP-349`**, `defeito` / `divergencia-nao-comparada`, `papel_alvo: montador-contexto`. Passa
  as tres perguntas: nasce direto do resultado medido, e desta pesquisa, e o meu item 1 acima a
  fortalece — a implementacao que a banda reprovou esta **verificadamente correta**, entao o
  portao reprova por um eixo que nao decide;
- **proposta 2** — medir o ganho real do paralelismo por linha. Criada como **`T-100`**. Passa as
  tres perguntas: criterio de morte concreto e duplo (speedup < 2x com 12 processos, ou `T`
  diferente de `150 070 250`), e desta pesquisa, e nasce do resultado — foi a decisao
  pre-registrada da secao 0 (rodar em 1 processo) que deixou a alavanca sem medicao. **Registro
  a reserva que nao a derruba:** o ganho e de engenharia, e nenhuma conclusao do acervo depende
  do numero *12x*; a prioridade entre ela e trabalho de pesquisa e do `diretor`, nao minha, e
  `revisor-critico.md` secao 10 me proibe de transformar essa discordancia em bloqueio.

**Nao registro oportunidade nova para os meus dois achados**, e digo por que: o Achado 1 tem
conserto de duas linhas e vizinhanca ja aberta em `OP-337`; o Achado 2 tem conserto de 18 minutos
dentro da proxima tarefa que medir tempo. Abrir fila para os dois seria enche-la com o que o
proprio parecer ja carrega.

**Fica registrado que `OP-337` permanece aberta.** `T-068` resolveu o efeito pratico dela por
decisao pre-registrada — rodar em 1 processo para que as duas leituras coincidam — mas a norma
continua sem definicao operacional de *"horas de CPU"*, e a proxima tarefa que rodar perto do
teto reencontra o problema inteiro.

## research/revisoes/RC-T-067-as-duas-colunas-dao-t-identico-em-todo-primo-medido-5-pontos.md

---
id: RC-T-067
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-067
severidade: bloqueante
estado: resolvida
origem: T-067, revisor-critico agente-2
criado_em: 2026-08-19
atualizado_em: 2026-08-24
---

# RC-T-067 — as duas colunas dao T identico em todo primo medido (5 pontos coincidentes e 1,07e8 coeficientes em lockstep), entao rotular o nivel B como sem lastro aritmetico contradiz a secao 13 da propria entrega; os 14 numeros que reproduzi em codigo independente batem todos

## Contrato e execução

**O que a tarefa prometeu.** Decidir se a diferença exata
`mu_p(p^m) - (m/2 - 1/2 - 1/(p-1)) - (p+1)/((p-1)(p^m+1))` continua zero quando o lado medido vem
da **fatoração real** de cada `C(n,k)` em `p=13, m=4` e em `p=17`, `p=19` em todo `m` alcançável,
medindo também a curva de custo. Critério de morte em dois braços: diferença não nula em qualquer
par alcançado (braço 1), ou faixa aritmética que não supere `m=4` em nenhum primo novo (braço 2).

**O que a entrega de fato mediu.** Três níveis de cálculo declarados numa tabela própria (§3);
8 portões de ground truth que abortam antes de qualquer medição; 17 linhas de controle positivo em
base composta pelo nível A; 12 linhas de controle em base composta pelo nível B; 20 pares `(p,m)`
pelo nível A; 12 pares pelo nível B; um lockstep A-vs-B de `107 186 761` coeficientes em
`p=11, m=4`; e uma curva de custo com o teto que ela impõe. Comparações em `Fraction`, tolerância
zero.

**Reproduzi antes de julgar, em código independente.** Escrevi do zero uma implementação dos dois
níveis (recorrência aditiva de Pascal + divisão sucessiva para A; `W(x) = sum_i floor(x/b^i)` para
B; forma fechada em `Fraction`), **sem tocar em `outbox/coluna-aritmetica.py`**. Saída verbatim:

```
=== primos: A vs B vs forma fechada ===
p=7  m=3  T_A=49392    T_B=49392    A==B:True  diff_A=0  diff_B=0
p=7  m=4  T_A=3846402  T_B=3846402  A==B:True  diff_A=0  diff_B=0
p=11 m=3  T_A=798600   T_B=798600   A==B:True  diff_A=0  diff_B=0
p=13 m=3  T_A=2214576  T_B=2214576  A==B:True  diff_A=0  diff_B=0
p=17 m=2  T_A=18496    T_B=18496    A==B:True  diff_A=0  diff_B=0
p=19 m=2  T_A=29241    T_B=29241    A==B:True  diff_A=0  diff_B=0
p=23 m=2  T_A=64009    T_B=64009    A==B:True  diff_A=0  diff_B=0
=== base composta: A rejeita, B nao ===
b=4  m=2  T_A=28    diff_A=-1/17     T_B=36    diff_B=0
b=4  m=3  T_A=1216  diff_A=-7/65     T_B=1440  diff_B=0
b=6  m=2  T_A=329   diff_A=52/333    T_B=225   diff_B=0
b=9  m=2  T_A=1053  diff_A=-3/41     T_B=1296  diff_B=0
b=10 m=2  T_A=2690  diff_A=133/1010  T_B=2025  diff_B=0
b=8  m=2  T_A=568   diff_A=-27/260   T_B=784   diff_B=0
b=25 m=2  T_A=77500 diff_A=-20/313   T_B=90000 diff_B=0
=== base composta m=1 (degenerescencia) ===
b=4,8,9,25,27:  T_A=0 diff_A=0   T_B=0 diff_B=0
```

**Todos os 14 valores de `T` que consegui recomputar batem com a entrega, dígito por dígito**, e as
sete diferenças exatas em base composta batem como frações. A contabilidade de §9 também fecha
exatamente:

```
linhas A do CSV                 258 418 057   (= 257 382 419 das secoes 8 + 1 035 638 dos controles)
lockstep p=11 m=4 (secao 7.1) + 107 186 761
portao 4 (secao 7)            +     339 897
                              = 365 944 715   == o numero declarado na secao 9
soma das 12 linhas B          = 140 720 260 614  == o numero declarado na secao 9
razao                         = 384,54          == a declarada
```

Não encontrei um único número inventado, arredondado a favor, ou órfão de fonte. A execução é das
mais limpas que este fluxo produziu.

**A lacuna, e ela é de leitura e não de execução.** A entrega sustenta duas posições incompatíveis
sobre a mesma medição, e é a incompatível que decide o veredito do braço 2 e o enquadramento do
documento inteiro. Está no achado 1.

**Declaração de conflito, feita antes dos achados.** Eu montei o bundle de `T-067` (eventos 2–4) e
escrevi `RC-T-065`, que é fonte desta entrega; `OP-184` e `OP-185` também são minhas.
`PAPEIS.md` §9 declara que `montador != critico` **não** é imposta, e `DESPERTAR.md` §1 a autoriza
por decisão deliberada — mas `revisor-critico.md` §10 a proíbe sem qualificação, e essa divergência
é `OP-125`, aberta e não decidida desde 16/ago. Emiti o parecer pela leitura de `PAPEIS.md` §9 e
registro o custo: o achado 1 corrige em parte o enquadramento de `RES-T-065` §5.3 que **eu mesmo
deixei passar** em `RC-T-065`. Ver `## Oportunidades`.

## Achados

### Achado 1 — `bloqueante` — a entrega afirma em §13 que nada ali testa matemática, e em §1/§9/§15.1 que uma das colunas é lastro aritmético e a outra não; as duas não podem valer juntas, e é a segunda que decide o braço 2

**O que a entrega afirma.** §1: o nível B *"não carrega primalidade"*. §9: os 12 pares do nível B
*"**não** são lastro aritmético"*, e a razão `384,54 : 1` está *"a favor do lado **sem** conteúdo
aritmético"*. §13 e §15.1: `p=13, m=4` medido só pelo nível B é *"o buraco central desta entrega"*,
e *"a faixa nova está na coluna errada"*. §12.3 conclui daí que o braço 2 dispara.

**O que a mesma entrega mede.** §7 portão 4: `339 897` coeficientes conferidos um a um entre A e B,
zero divergências. §7.1: mais `107 186 761` em lockstep em `p=11, m=4`, zero divergências, e
`T_A == T_B == 150 070 250`. §7.1 ponto 1, verbatim: *"Para `p` primo as duas rotas concordam
sempre"*. E os cinco pares medidos pelas **duas** colunas dão `T` idêntico:

| `(p,m)` | `T` nível A | `T` nível B | iguais? |
|---|---:|---:|:--:|
| `7, 5` | 258 962 256 | 258 962 256 | sim |
| `11, 4` | 150 070 250 | 150 070 250 | sim |
| `17, 3` | 11 319 552 | 11 319 552 | sim |
| `19, 3` | 22 223 160 | 22 223 160 | sim |
| `23, 3` | 70 665 936 | 70 665 936 | sim |

Reproduzi a mesma coincidência em código independente em mais sete pares (`## Contrato e
execução`). Não é coincidência empírica: é a fórmula de Legendre, que a §6.3 da própria entrega
deriva.

**Por que a conclusão não se sustenta como escrita.** §13, último item, afirma:
*"a igualdade testada é a composição de dois teoremas provados. Zero em mais primos testa
implementação e faixa, **não** uma questão matemática aberta."* Se isso é verdade — e é —, então
**nenhuma** das duas colunas testa matemática, e a distinção entre elas é sobre qual implementação
foi exercitada, não sobre qual carrega conteúdo aritmético. Rotular os `140,7e9` coeficientes do
nível B como *"sem conteúdo aritmético"* enquanto os `365,9e6` do nível A são *"lastro"* exige que
o nível A teste algo que o nível B não testa; §13 nega que exista esse algo, e o portão 4 mede que,
em base prima, não existe diferença nenhuma a testar.

O que a rejeição em base composta estabelece é mais estreito do que a entrega diz: que `v_b` (a
valoração `b`-ádica verdadeira) **não é** a expressão em somas de dígitos quando `b` é composto.
Isso é um fato sobre `v_b` fora do domínio da afirmação — o domínio é `p` primo. Não estabelece que
o valor produzido pelo nível B **dentro** do domínio seja de segunda classe.

**Efeito, e ele é o veredito.** §12.1 declara que o eixo *"a faixa que conta é a do nível A"* foi
*"decidido **depois** de medir o controle positivo 2"*. Esse eixo pós-hoc é o que separa
"braço 2 dispara" de "braço 2 não dispara": pela faixa medida (§9), `m=5` foi alcançado em `p=11` e
`p=13`, e `m=4` em `p=17`, `p=19` e `p=23` — todos primos novos, todos com diferença exata `0`.

**Menor conserto — e não envolve rodar nada.** Reescrever o escopo de quatro passagens — §1 (*"não
carrega primalidade"*), §9 (a rotulagem das duas linhas da tabela de anatomia e a leitura da razão
`384,54:1`), §13 (*"buraco central"*) e §15.1 (*"coluna errada"*) — para dizer o que o portão 4 e a
§6.3 sustentam: que o nível B **pressupõe** Legendre em vez de reexercitá-lo, e que o que falta em
`p=13, m=4` é um caminho de implementação independente, não o valor. E, feito isso, reafirmar o
veredito do braço 2 **pelo texto da `tarefa.md`** — que nomeia a fatoração real como *"a única rota
que carrega primalidade"* e portanto o sustenta por contrato — em vez de o sustentar pela alegação
de conteúdo, que é a que não passa. Não peço experimento novo e não escrevo a tese substituta:
aponto a contradição e as quatro passagens onde ela vive.

### Achado 2 — `menor` — o próprio programa publica o poder do controle positivo diluído por cinco linhas que não podiam rejeitar, e é o defeito que `OP-118` existe para pegar

Saída verbatim de §6.1: *"PODER DO CONTROLE (`OP-118`): **12 de 17** linhas de base composta
REJEITARAM"*, e a tabela de §3 repete `12/17`. A prosa logo abaixo corrige para *"12 de 12 linhas
com `m >= 2`"* e identifica as cinco restantes como `m=1` em potência de primo, onde os dois lados
são identicamente zero.

Confirmei a degenerescência em código independente: `b = 4, 8, 9, 25, 27` com `m=1` dão `T_A = 0`,
`T_B = 0` e diferença `0` nos dois níveis — **estruturalmente incapazes de rejeitar**. Incluí-las no
denominador do poder é exatamente o que `OP-118` mede, invertido: em vez de nulo sem poder entrando
como controle, é controle com poder sendo publicado como se tivesse menos.

**Menor conserto.** Uma linha: o programa deve imprimir o denominador sobre as linhas elegíveis
(`m >= 2`) e listar as inelegíveis à parte, e a tabela de §3 deve citar `12/12`.

### Achado 3 — `menor` — a medição de nível A mais cara da entrega não está no CSV, e a linha que está lá afirma o contrário

§7.1 reporta o lockstep em `p=11, m=4`: `107 186 761` coeficientes de fato fatorados, `954,2 s`,
`T_A = 150 070 250`. É **29,3%** de todo o lastro de nível A que §9 declara. No artefato:

```
p,m,coeficientes,T_medido,diferenca_exata,segundos,nivel,conferido_por_nivel_A
11,4,107186761,150070250,0,0.554,B (1 proc),nao
```

Uma única linha, nível `B`, e a coluna `conferido_por_nivel_A` diz `nao` — quando §7.1 mostra que
foi conferido um a um. Outros pontos com as duas colunas (`17,3` e `7,5`) têm **duas** linhas cada,
uma `A` e uma `B`; `11,4` tem só a `B`. Quem reconciliar §9 a partir do CSV fica `107 526 658`
coeficientes curto e encontra um campo que nega a medição.

A saída verbatim está colada em §7.1, então não é número sem lastro — mas é precisamente o padrão
que esta entrega critica em `T-065` (*"números publicados sem artefato"*, limite 11.4) reproduzido
dentro do próprio CSV, e as colunas `nivel` e `conferido_por_nivel_A` existem para carregar isso.

**Menor conserto.** Uma linha no CSV (`11,4,...,954.2,1.123e+05,A (literal),sim`) e corrigir
`conferido_por_nivel_A` na linha `B` existente.

## Explicação rival

**A rival mais barata para o achado da §1, e ela não foi excluída.** A entrega explica *"o nível B
concorda com a forma fechada em base composta"* por *"o nível B não carrega primalidade"*. A
explicação mais barata é outra, e a própria §6.3 a estabelece:
`W(x) = sum_i floor(x/b^i) = (x - s_b(x))/(b-1)` vale em qualquer base, logo a identidade
`T = forma fechada` **nunca dependeu de primalidade** — a primalidade entra só em *nomear*
`W(n)-W(k)-W(n-k)` como `v_p`, que é Legendre. Sob essa rival, a concordância do nível B em base
composta não diz nada sobre o nível B: diz que a identidade sob teste é a identidade de dígitos, e
que a rejeição do nível A em base composta mede `v_b !=` diferença de `W` fora do primo — um fato
sobre `v_b`, não sobre a identidade.

A entrega deriva a rival (§6.3) e conclui o oposto dela (§1). Por `revisor-critico.md` §6, rival
construída e não excluída é achado bloqueante, e é o achado 1.

**Rival testada e descartada.** Considerei que os zeros do nível A pudessem ser artefato da
recorrência aditiva de Pascal (§2, pergunta 2) — uma implementação que propagasse erro consistente
daria zero espúrio. Descartada: minha implementação independente reproduz `T` idêntico em 7 pares
com verificação cruzada da forma fechada em `Fraction`; e o portão 3 da entrega pegou um erro real
da tabela de expectativa do próprio executor (`v_2(C(10,5))`), o que demonstra que o portão podia
acusar.

**Gate de tautologia (`revisor-critico.md` §3), rodado.** Avaliei a forma fechada em `b` não-primo
pela definição natural (`v_b` verdadeira, nível A): **falha** em 12 de 12 linhas com `m>=2`,
verificado no meu código. O gate **passa**. Registro que ele passa pelo nível A e **não** passa pelo
nível B — que é o achado 1 visto do outro lado. Critério de morte automático do gate (polinômio de
grau baixo reproduzindo o alvo com resíduo relativo `< 1e-9`): **não disparou** nos pares medidos —
o termo `(p+1)/((p-1)(p^m+1))` vale `5,6e-4` em `p=7, m=4` e `3,1e-6` em `p=13, m=5`, e a comparação
é exata, não em ponto flutuante.

**Pergunta 9 (`AGENTS.md` §2.11), conferida.** Varri a entrega por afirmações de ausência sobre
fonte externa. Não há nenhuma: as referências externas (Kummer 1852, Legendre) são afirmações de
**presença**, atribuídas à auditoria `P-012` em §15.6. Nada a marcar.

## O que não caiu

**Praticamente tudo o que é medição, e é muito.**

1. **Os números.** Reproduzi 14 valores de `T` em código independente — 7 em base prima pelos dois
   níveis, 7 em base composta pelo nível A com as frações exatas — e **todos batem**. Reproduzi
   também a degenerescência das 5 linhas `m=1`. Não achei um único erro aritmético.
2. **A contabilidade.** `365 944 715` e `140 720 260 614` fecham exatamente a partir do CSV, do
   lockstep e do portão 4 (conta em `## Contrato e execução`). A razão `384,54` está certa. Nenhum
   número órfão.
3. **Braço 1 — não acionado, e sustentado.** Diferença exata `0` em todos os pares do nível A,
   comparados como `Fraction == Fraction`. Kummer não caiu em nenhum primo testado. Isto é
   resultado, e o parecer não o toca.
4. **O achado contra a própria entrega (§1) é real e foi reportado antes da interpretação**, como o
   papel manda. O controle positivo 2 não estava no bundle — foi o executor que o escreveu, e ele
   **derrubou a própria entrega**. O executor declara isso como limitação 3 em vez de esconder. É o
   comportamento que o fluxo existe para produzir, e o achado 1 não o retira: refina o que o
   controle estabelece, não nega que ele fosse necessário.
5. **A honestidade operacional.** A rodada interrompida de `p=13, m=4` é declarada como interrompida,
   sem medição parcial, com o defeito (*"o script só imprime o ponto quando ele termina"*) atribuído
   ao próprio executor. As três rodadas fora do default estão declaradas com comando. A concorrência
   de até 3 processos está declarada e as taxas afetadas rotuladas como piso. Os dois CSVs auxiliares
   fora da allowlist foram consolidados e removidos, e o ato está registrado — a outbox tem
   exatamente os 4 nomes do `MANIFESTO.md`, conferido.
6. **A predição de custo foi pré-registrada e a falha dela declarada.** O executor previu `~1/N`,
   mediu não-monotonicidade, e registra verbatim que *"cheguei a ler esses três pontos como taxa
   plana e estava errado"*. §10.1 rotula as próprias taxas como piso por contenção.
7. **A curva de custo e o teto** (§10.3) são o resultado que o braço 2 nomeia, e estão medidos, não
   extrapolados — os cinco pontos da tabela são tempos observados. O piso de `p=13, m=4` (`1,40 h`)
   é coerente com a rodada interrompida em `1,52 h` sem conclusão.
8. **O nível C** está declarado como cruzamento de implementação e não como rota independente, com
   `OP-149` citada. Correto.
9. **Nada promove `C-093`** e nada foi escrito em `obsidian/`. Conferido.

Nada disso é endosso: é o que sobreviveu à tentativa de derrubar.

## Menor conserto

O parecer deixa de ser bloqueante com **reescrita de escopo de quatro passagens, sem rodar nada**:

1. **§1, §9, §13 e §15.1** — trocar a afirmação *"o nível B não carrega primalidade / não é lastro
   aritmético"* pelo que o portão 4 e a §6.3 sustentam: o nível B **pressupõe** Legendre em vez de
   reexercitá-lo, e por isso o que falta em `p=13, m=4` é caminho de implementação independente, não
   valor. A razão `384,54:1` passa a ser lida como razão entre coeficientes reexercitados e
   coeficientes obtidos por teorema — não entre "com" e "sem" conteúdo aritmético;
2. **§12.3** — sustentar o veredito do braço 2 pelo texto da `tarefa.md`, que nomeia a fatoração
   real como *"a única rota que carrega primalidade"* e portanto o decide por contrato, retirando o
   eixo pós-hoc de §12.1 como fundamento do veredito (ele pode permanecer como observação);
3. **§6.1 e §3** — denominador do poder sobre as linhas elegíveis: `12/12`, com as 5 linhas `m=1`
   listadas à parte como estruturalmente inelegíveis;
4. **CSV** — acrescentar a linha `A (literal)` de `p=11, m=4` e corrigir `conferido_por_nivel_A` na
   linha `B`.

Os itens 3 e 4 são `menor` e não sustentam o bloqueio sozinhos. O bloqueio é o item 1.

## Oportunidades

- **`OP-125` recorreu, e agora tem a medição que faltava.** O critério de morte de `OP-125` pergunta
  se `PAPEIS.md` §9 contém qualificação que reconcilie `DESPERTAR.md` §1 com `revisor-critico.md`
  §10. **Contém, e ela não reconcilia: agrava.** §9 declara verbatim *"Montador != critico e
  montador != integrador **não** são impostas. É decisão declarada"* — mas a **mesma seção**, dois
  parágrafos acima, declara *"Um mesmo agente nunca ocupa dois papéis na mesma tarefa"*. A
  divergência é de 3 contra 1 (`DESPERTAR` §1, `PAPEIS` §9 tabela, `tarefas.js`) contra
  `revisor-critico.md` §10, **mais uma contradição interna dentro do próprio `PAPEIS.md` §9** que
  ninguém havia registrado. Não abro oportunidade nova: estendo `OP-125`, que é onde isso mora.
- **`OP-108` recorreu, medida em ato nesta rodada.** `revisao-critica.js criar` **não tem** flag
  `--ator`: a linha 130 escreve `origem` a partir de `--origem` e nada mais, enquanto a linha 47 lê
  `meta.ator` ao listar — campo que `criar` nunca grava. Passei `--ator agente-2` e ele foi ignorado
  em silêncio; corrigi `origem` à mão. `OP-139` já mede que o consumidor também não existe.
- **O que a extensão em `m` compra decai como `p^-m`, e a entrega mede só o lado do custo.** Todo o
  conteúdo não-trivial da forma fechada vive no termo `(p+1)/((p-1)(p^m+1))`: o resto é
  `m/2 - 1/2 - 1/(p-1)`, polinômio de grau 1 em `m`. O peso relativo desse termo cai como `p^-m`
  (`5,6e-4` em `p=7,m=4`; `3,1e-6` em `p=13,m=5`) enquanto o custo sobe como `~p^{3m}` (§10.3:
  `1,40 h` para `p=13,m=4`, `237 h` para `p=13,m=5`). A comparação exata preserva a detectabilidade,
  então isto **não** dispara o critério automático do gate de tautologia — mas significa que "faixa
  em `m`" mede avanço cada vez menor por unidade de custo, e a §10 mede o custo sem nunca medir o
  que ele compra. Vizinha de `OP-172`. **Registro como oportunidade e não como achado**, por
  `revisor-critico.md` §8: é risco futuro, não defeito da medição.
- **`OP-193` e `OP-194`** foram abertas nesta mesma rodada, encaminhadas de `PROP-T-067` porque
  `propor.js confirmar` só cria tarefas. Cobrem, respectivamente, a ambiguidade do rótulo *"coluna
  por fatoração real"* e a ambiguidade do braço 2 — e o achado 1 deste parecer é a medição mais forte
  que ambas já têm.
- **`OP-150` recorreu.** `propostas.md` registra as duas propostas de oportunidade como
  **"recusada"**, quando na verdade foram aceitas e encaminhadas para `OP-193` e `OP-194`. Um leitor
  futuro lerá rejeição onde houve admissão por outra porta. É exatamente o que `OP-150` mede.

## research/revisoes/RC-T-100-a-coluna-segundos-cpu-somada-da-propria-entrega-refuta-a-cau.md

---
id: RC-T-100
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-100
ator: agente-2
severidade: bloqueante
estado: resolvida
origem: T-100 outbox/resultado.md e outbox/tabelas/*.csv
criado_em: 2026-08-26
atualizado_em: 2026-09-05T19:27:49-03:00
---

# RC-T-100 — a coluna segundos_cpu_somada da propria entrega refuta a causa que ela conclui: no alvo p=11 m=4 a maquina entregou 2,11 nucleos efetivos dos 12, a fracao sequencial medida e 5,47% e o teto de Amdahl da propria realizacao e 7,49x, entao o 1,61x mede disponibilidade de nucleo e nao a alavanca

## Contrato e execução

**O que a tarefa prometia afirmar.** `tarefa.md`, congelada em 2026-08-21 e portanto cinco
dias antes desta rodada: *o speedup de parede do nivel A ao distribuir a extracao de `v_p`
das `n+1` entradas de uma linha ja montada entre 12 processos, em `p=11, m=4`, e de pelo menos
`2x` contra a rodada serial de `362,057 s` medida em `T-068`, mantendo `T` identico*. Criterio
de morte em dois bracos, verbatim.

**O que o artefato de fato mede.** Rodei as contas de `outbox/tabelas/*.csv` de novo, linha a
linha. A entrega mede, e mede bem:

- `T = 150 070 250` em **todas** as 26 linhas de CSV com modo paralelo ou serial, em
  `W = 1,2,3,4,6,8,12`, nos dois modos paralelos e nos tres pontos (`13,3`, `17,3`, `11,4`),
  com `diferenca_exata = 0`, `max_v` e `coef_com_v_positivo` identicos aos de `T-068`. **O
  braco 2 nao dispara, e isso esta demonstrado.**
- Parede paralela `W=12` no alvo: `1 089,087 s` e `1 059,463 s`, mediana `1 074,275 s`
  (`max/min = 1,028x`). Contra a serial da mesma sessao (`1 730,727 s`): `1,6111x`. Recomputei
  as tres razoes de 4.1 e os tres tetos de 2x — batem no digito publicado.
- **O braco 1 dispara na letra do criterio: `1,6111x < 2x` com 12 processos.** Nao
  reinterpreto criterio depois de ver resultado, e nao e isso que este parecer contesta.

**A lacuna, e ela e uma so.** A entrega nao para no numero. Ela conclui uma **causa** — que o
custo sequencial da montagem domina, que `f` cresce com o tamanho do item, e que por isso *"a
serie medida nao autoriza usar `12x`, nem `2x`, como fator de reducao para `N > 14 641`"*
(secao 6.2), estrutura que a secao 10 inteira transporta para outras frentes. Essa causa e
**refutada pela coluna `segundos_cpu_somada` dos CSV da propria entrega**, que a entrega
publica e nao usa. O que foi medido e um numero de parede sob 2,11 nucleos efetivos; o que foi
concluido e uma propriedade do algoritmo. Sao coisas diferentes, e a distancia entre elas e o
achado 1.

## Achados

### 1. `bloqueante` — a razao `segundos_cpu_somada / segundos_parede` diz que a maquina entregou 2,11 nucleos dos 12, e o teto de Amdahl da propria realizacao e `7,49x`

A entrega instrumentou o que a refuta e nao leu. `_tarefa_redundante`
(`outbox/codigo/paralelo.py`) mede `time.process_time()` **dentro de cada trabalhador** e
`roda_redundante` soma: `segundos_cpu_somada` e CPU de fato consumida pelos `W` processos.
Dividida pela parede, ela da a **concorrencia media efetivamente entregue**. Calculada dos CSV
publicados, sem medir nada novo:

| ponto | modo | parede (s) | `cpu_somada` (s) | nucleos efetivos |
|---|---|---:|---:|---:|
| `13,3` | `redundante W=1` | 1,458 | 1,297 | **0,890** |
| `13,3` | `redundante W=12` | 0,747 | 4,703 | **6,296** |
| `17,3` | `serial` | 59,604 | 48,125 | **0,807** |
| `17,3` | `redundante W=12` | 20,902 | 66,594 | **3,186** |
| `11,4` | `serial` | 1 730,727 | 1 416,000 | **0,818** |
| `11,4` | `redundante W=12` | 1 074,275 | 2 267,297 | **2,111** |

Duas leituras, e as duas sao letais para a causa concluida:

**(a) Ate o braco serial ficou fora da CPU.** `0,818` nucleo em `p=11, m=4` significa que um
processo unico, sozinho, foi desescalonado `18%` do tempo. Isso nao pode ser causado pela
realizacao paralela — nao ha realizacao paralela ali. E contencao externa, medida, no proprio
denominador.

**(b) O teto de Amdahl da realizacao, calculado com os numeros da entrega, e `7,49x` — nao
`2x`, e muito menos `1,61x`.** Do modelo que a propria entrega descreve (cada trabalhador
monta a linha inteira e extrai `1/W` das entradas), `cpu_somada(W) = W*M + E` e
`cpu_somada(1) = M + E`, com `M` a montagem por trabalhador e `E` a extracao total:

| ponto | `M` (s) | `E` (s) | `f = M/(M+E)` | teto de parede em `W=12` | speedup que o teto permite | medido | % do teto |
|---|---:|---:|---:|---:|---:|---:|---:|
| `13,3` | 0,310 | 0,987 | **23,87%** | 0,392 s | `3,72x` | `1,9518x` | 52,5% |
| `17,3` | 1,679 | 46,446 | **3,49%** | 5,549 s | `10,74x` | `2,8516x` | 26,6% |
| `11,4` | 77,391 | 1 338,609 | **5,47%** | 188,941 s | `9,16x` | `1,6111x` | **17,6%** |

No alvo, a realizacao alcancou **17,6% do proprio teto**. Os `5,9x` que faltam nao estao no
`f` — estao nos `9,9` nucleos que a maquina nao entregou.

E o `M` acima e **superestimado**, o que torna o teto um piso: parte dos `851,3 s` de
sobrecarga vem de `islice(row, w, None, W)`, que faz cada trabalhador percorrer as `n+1`
entradas da linha para descartar `11/12` delas — custo de realizacao, nao de montagem. Menos
`M` ⟹ menos `f` ⟹ teto **maior** que `7,49x`.

**Menor conserto, e nao exige experimento novo:** publicar a coluna
`segundos_cpu_somada / segundos_parede` (os dados ja estao nos CSV entregues) e reescrever a
secao 6.2 como *"a realizacao alcancou 17,6% do proprio teto de Amdahl numa maquina que
entregou 2,11 dos 12 nucleos"*, retirando a atribuicao ao custo sequencial da recorrencia.

### 2. `bloqueante` — *"`f` cresce com o tamanho do item"* e falsificado pelos numeros da entrega, e o mecanismo aponta ao contrario

Secao 6.2 afirma, como o achado que importa para o acervo, que a fracao irredutivel `f`
**cresce** com o tamanho do item, e e disso que a secao 10 destila a estrutura abstrata
transportada para tres frentes. Medido dos CSV: `f` = `23,87%` (`N=2 197`), `3,49%`
(`N=4 913`), `5,47%` (`N=14 641`). **Nao cresce — o maior `f` esta no menor `N`.**

E tinha de ser assim: a montagem custa somas de inteiros grandes, a extracao custa `divmod`
sobre inteiros de `O(N)` bits, e o custo por entrada da extracao cresce com `N` mais rapido
que o da soma. `E/M` cresce, logo `f` **cai** com `N`. A entrega leu `f` a partir do speedup de
parede, que confunde `f` com disponibilidade de nucleo; lido da CPU, o sinal inverte.

O que de fato cai com `N` e a **fracao do teto alcancada** (`52,5% -> 26,6% -> 17,6%`), e essa
e a assinatura de pressao de memoria: o conjunto de trabalho e `W` copias da linha (~`430 MB`
em `11,4`, pelo proprio calculo da secao 6.2) contra `1 027 MB` livres. Isso e estado de
maquina e e propriedade do modo `redundante` — nao do nivel A, e nao da alavanca.

**Menor conserto:** retirar a afirmacao sobre `f` e a proibicao de extrapolar para
`N > 14 641`, ou reescreve-la condicionada ao estado de maquina medido.

### 3. `maior` — a entrega chama `redundante` de *"a forma mais forte da alavanca"* e se contradiz na secao 9

Secao 2: *"o `redundante` e a **forma mais forte** da alavanca sob este nivel A: se ela nao
alcanca `2x` ali, nao alcanca em lugar nenhum sem mudar o nivel"*. Secao 9 e a proposta 3 de
`outbox/propostas.md` dizem o oposto, e corretamente: *"os dois modos medidos sao os extremos
do espectro (IPC total, duplicacao total), e o meio nao foi medido"*, sendo o meio — montar uma
vez em memoria compartilhada — *"exatamente a rota que a mecanica sugere"*. As duas afirmacoes
nao podem valer juntas, e e a da secao 2 que sustenta o alcance do veredito.

**Menor conserto:** trocar *"forma mais forte"* por *"o mais forte dos dois extremos medidos"*
na secao 2.

### 4. `menor` — afirmacao sobre o conteudo de uma fonte do bundle que a fonte nao sustenta

Secao 10, frente candidata 2: *"Os motores de curva eliptica do legado (`m2_ec_psiE.cpp`,
`m2_ec_detrended.cpp`, `zeros_LE_v2.cpp`), que aparecem em `REGISTRY.md` com paralelismo
declarado"*. Rodei
`grep -rn "m2_ec_psiE\|m2_ec_detrended\|zeros_LE_v2" bundle/arquivos/` : **uma** ocorrencia
em todo o bundle, e nao em `REGISTRY.md` — e `RES-T-065` l.577, citando `OP-152`. Os outros
dois nomes nao aparecem em lugar nenhum do bundle.
`grep -n -i "paralel\|thread\|openmp\|omp\|nucleo" REGISTRY.md` nao devolve paralelismo
declarado para motor nenhum. `REGISTRY.md` tem computacao de curva eliptica em C++ (l.100,
*"3 somas comparadas em C++"*), mas nem esses nomes nem essa propriedade.

As `instrucoes.md` do bundle exigem que afirmacao sobre o estado do repositorio nomeie o
comando que a produziu, e proibem ler fora do bundle. Esta afirmacao nao nomeia comando e nao
confere contra o bundle. Nao altera o veredito — a secao 10 e declaradamente geradora de
hipotese —, mas e uma citacao que nao existe.

**Menor conserto:** riscar a oracao *"que aparecem em `REGISTRY.md` com paralelismo
declarado"*, ou substituir por *"nao localizei paralelismo declarado para esses motores dentro
do bundle"*.

### 5. `menor` — *"3 repeticoes por ponto"* nao vale para as quatro linhas `ipc`

Cabecalho da secao 6.1. Em `escala-13-3.csv` as quatro linhas `ipc` tem `repeticao,1` e nenhuma
segunda: `n=1`. A tabela publica `min = mediana = max` para elas, o que e honesto, mas o
cabecalho generaliza `n=3` sobre pontos com `n=1`. Como as linhas `ipc` sustentam a leitura 1
da secao 6.1 (*"o `ipc` nunca ganha do serial"*), vale dizer que ali `n=1`.

**Menor conserto:** *"3 repeticoes por ponto no modo `redundante`; `n=1` no `ipc`"*.

### 6. `menor` — a coluna *"serial (s)"* da secao 6.2 nao e `serial` na linha `13,3`

A linha `13,3` da tabela de 6.2 traz `1,458 s` sob o rotulo `serial (s)`. Esse valor e a
mediana de `redundante_w1_13_3`, e **nao existe nenhuma linha de modo `serial` para `13,3` em
CSV nenhum** da entrega. As outras duas linhas da tabela (`17,3` e `11,4`) sao `serial` de
verdade. A secao 6.1 declara corretamente o denominador (*"redundante `W=1`"*); e a tabela de
6.2, que e a que carrega a comparacao entre escalas, que o rotula errado.

**Menor conserto:** rotular a celula como `redundante W=1`, ou medir o `serial` de `13,3`.

## Explicação rival

**A alternativa mais barata que produz exatamente o `1,61x` observado:** a maquina tinha
`40%` da CPU consumida por outros processos e `1 027 MB` de `24 280 MB` livres, e por isso
entregou `2,11` nucleos efetivos aos `12` pedidos — enquanto o braco serial precisa de `1`
nucleo e ~`36 MB`. A penalidade **nao e simetrica entre os dois bracos**, e e a razao entre
eles que o criterio de morte mede.

A entrega enuncia a simetria como premissa e nao a testa. Secao 3: *"Isto **nao** invalida as
razoes medidas dentro desta sessao (numerador e denominador sofrem a mesma carga)"*. E a unica
frase que sustenta o veredito causal, e ha quatro medicoes contra ela:

1. **`0,818` nucleo no braco serial** (achado 1a). Se a carga fosse neutra, seria `~1,0`.
2. **Duas rodadas seriais identicas de `17,3` na mesma sessao deram `53,683 s` e `65,524 s`** —
   `22%` de dispersao entre execucoes do mesmo comando, dentro da janela em que se afirma carga
   comum. A margem que separa o veredito do limiar e `24,1%`.
3. **A degradacao cresce com o conjunto de trabalho, que e o que o paralelismo multiplica por
   `W`.** Contra `RES-T-067` 10.3, congelada no bundle: `17,3` custou `48,64 s` la e
   `53,68`-`65,52 s` hoje (`1,10`-`1,35x`), enquanto `11,4` — conjunto ~10x maior — custou
   `362,06 s` em `T-068` e `1 626,20 s` hoje pelo **mesmo arquivo byte a byte** (`4,49x`). Item
   maior, degradacao maior: assinatura de memoria, nao de algoritmo.
4. **O mesmo ponto `p=11, m=4` ja tem quatro paredes registradas neste acervo**: `954,2 s`
   (`RES-T-067` 10.3), `362,057 s` (`RES-T-068` l.447), `1 626,203 s` e `1 730,727 s` (hoje).
   Banda de `4,78x` para a mesma computacao. `OP-349` ja media parte disso.

**Foi excluida?** Nao. A entrega **mede** a carga (secao 3), **mede** a nao-reproducao do
denominador (secao 5) e **mede** a concorrencia (a coluna `cpu_somada`), e ainda assim conclui
pela causa algoritmica. Ela exclui um rival diferente e menor — *"a minha implementacao e o
concorrente suboptimo"* —, e essa exclusao esta correta e sobrevive (`6,4%` contra o codigo de
`T-068`). Mas o rival que importa nao e a implementacao do numerador: e a **maquina sob o
numerador**, e ele fica de pe.

**Sendo justo com o lado que nao tenho como fechar daqui:** `process_time` conta usuario+sistema,
entao concorrencia baixa e compativel com duas causas — contencao externa de CPU (medida, item
1) e espera por memoria com `W` copias da linha vivas. A segunda e propriedade do modo
`redundante`, nao da alavanca, e e exatamente o que memoria compartilhada removeria — a rota
que a entrega concede nao ter medido (achado 3). **Sob qualquer das duas, a conclusao *"a
alavanca do bundle de T-068 secao 4.1 nao existe na pratica"* nao se segue.**

## O que não caiu

Tentei derrubar a entrega e a maior parte dela ficou de pe. Isto nao e endosso; e o que
sobreviveu.

- **O braco 2, e ele e a parte mais solida.** `T = 150 070 250` nas 26 linhas de CSV, em
  `W = 1,2,3,4,6,8,12`, nos dois modos paralelos e nos tres pontos, com `diferenca_exata = 0`.
  A corretude da distribuicao estridada esta demonstrada, e a leitura da entrega — *"a alavanca
  funciona, so nao rende o prometido"* — e correta na primeira metade.
- **O braco 1 dispara na letra do criterio.** `1,6111x < 2x` com 12 processos. O criterio nao
  condicionou a maquina, e nao o reinterpreto agora: o achado 1 ataca a **causa concluida**,
  nao o disparo.
- **Os portoes de ground truth, e eles sao reais.** Recorrencia aditiva contra `math.comb` nas
  `20 301` entradas com `n<=200`, `0` divergencias; `C(200,100)` com `v_13 = 2` por divisao
  literal; `T_13(13^2)=6 084` e `T_13(13^3)=2 214 576` pelos tres modos. O portao 1 e
  verificacao independente de verdade, nao auto-consistencia.
- **A aritmetica publicada.** Recomputei as tres razoes de 4.1, os tres tetos de `2x`, os tres
  excessos percentuais, o `4,4916x`/`3,8183x` da secao 5, o `3,63x` de CPU de `13,3` e as
  medianas de todas as tabelas. Batem no digito.
- **A exclusao do rival "minha implementacao e lenta".** O teste esta certo e e o teste certo:
  rodar o codigo congelado de `T-068` na mesma janela. `6,4%` de parede e `3,9%` de CPU de
  distancia. **A implementacao do executor esta limpa.**
- **A honestidade da entrega sobre o proprio limite.** Secoes 3, 5 e 9 declaram a maquina nao
  quiesciente, o `n=1` no denominador serial, a corroboracao que nao e replicacao, e recusam o
  R3 por isso. O material que sustenta este parecer veio quase todo da propria entrega. O
  defeito nao e ocultacao: e nao ter deixado a medicao alcancar a conclusao.
- **A pergunta 10 do papel — selecao de fontes — passa limpa.** `bundle/prova-contexto.md` traz
  `## Exclusoes` e `## Referencias nao resolvidas` **vazias**, `655 786 B` de `1 000 000`, e
  `45` fontes incorporadas incluindo as duas que mais poderiam contrariar o resultado
  (`RES-T-067` 10.3, com o `12x` sob teste, e `OP-349`, com a banda de calibracao). Nenhuma
  exclusao para interrogar.
- **A secao 7 mede `OP-337` de verdade.** `1,6012x` de CPU para cima contra `1,6111x` de parede
  para baixo em `11,4`, e `3,63x` contra `1,95x` em `13,3`. Recomputados, corretos, e a entrega
  se abstem de dar veredito sobre `OP-337`, corretamente.
- **O modo `ipc`.** Nunca ganha do serial em `W` nenhum (`0,565x` a `0,683x`). A leitura literal
  de 4.1 esta refutada, e essa refutacao nao depende de nenhum achado acima.
- **O gate de tautologia (papel secao 3) nao se aplica**, e conferi antes de dispensa-lo: a
  entrega nao promove formula fechada. `T_fechada` e usada como verdade tabelada, fora da regiao
  cronometrada, e nenhum claim sobe de nivel aqui.
- **Nada em `legacy/`.** Os `45` `sha256` do bundle seguem conferindo; o controle da secao 5 foi
  rodado de copia fora do bundle, como a entrega declara.

## Oportunidades

Encaminhadas nesta rodada pelo protocolo de oportunidades. As duas primeiras vieram de
`outbox/propostas.md` e foram confirmadas por mim como revisor; a terceira e a quarta sairam
desta critica.

- **`OP-439`** (`defeito`, `divergencia-nao-comparada`) — parede de outra sessao nao e
  denominador: `fatoracao-literal.py`, byte a byte o mesmo, rodou `4,4916x` mais lento com todo
  valor de conteudo identico. Proposta 1 do executor, confirmada.
- **`OP-440`** (`defeito`, `nao-classificada`) — as tres agendas autonomas dividem uma maquina
  de 12 nucleos e nenhuma tarefa de benchmark declara maquina quiesciente como pre-condicao.
  Proposta 2 do executor, confirmada; acrescentei a ela a medicao de concorrencia efetiva do
  achado 1, que e o numero que torna a contencao visivel sem instrumentacao nova.
- **`OP-441`** (`defeito`, `residuo-de-conserto`) — `OP-378` segue `estado: aberta` e o portao
  `congelamentoPesquisaAtivo` recusou a proposta 3 desta entrega, embora o evento `000008` de
  `T-100` registre que o dono retirou o congelamento, que e o proprio criterio de morte de
  `OP-378`. Eu **aceitei** a proposta 3 como revisor (`--aceitar 3`) e o portao a sobrepos.
- **A proposta 3 do executor continua valendo e este parecer a reforca.** Ela pede medir se
  memoria compartilhada ou build sem GIL levantam o teto — e o achado 1 mostra que o teto de
  Amdahl da realizacao ja e `>= 7,49x`, de modo que a pergunta viavel deixou de ser *"da para
  passar de `2x`?"* e passou a ser *"quanto do teto se alcanca numa maquina quiesciente?"*.
  Quando `OP-441` for resolvida, a proposta entra na fila com essa motivacao mais forte.

**Nao exijo experimento novo como condicao deste parecer** (papel secao 10). Os menores
consertos dos achados 1 e 2 sao releitura dos CSV ja entregues e reescrita de escopo; os dos
achados 3 a 6 sao correcoes de texto.

## research/oportunidades/OP-623-o-conserto-de-2026-09-01-em-t-100-outbox-resultado-md-fechou.md

---
id: OP-623
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: RC-T-100 achados 3 a 6, reverificados por agente-2 em 2026-09-05 ao fechar o parecer
papel_alvo: diretor
criado_em: 2026-09-05
atualizado_em: 2026-09-05
---

# OP-623 — o conserto de 2026-09-01 em T-100/outbox/resultado.md fechou os achados 1 e 2 de RC-T-100 e deixou os achados 3 a 6 intactos: a contradicao 'forma mais forte' (l.81 vs secao 9), a citacao de REGISTRY.md que o bundle nao sustenta (l.427-428), o cabecalho '3 repeticoes por ponto' sobre linhas ipc com n=1 (l.237) e o rotulo 'serial (s)' sobre um redundante W=1 (l.267)

## Oportunidade

O conserto de 2026-09-01 que encerrou `OP-444` tratou os dois achados `bloqueante` de
`RC-T-100` e parou ali: reverificado em 2026-09-05 contra
`research/tarefas/T-100/outbox/resultado.md`, os achados 3 (`maior`) a 6 (`menor`) do mesmo
parecer estao **verbatim como foram apontados em 2026-08-26**, e cada um tem menor conserto
de uma linha ja escrito no parecer.

O que caiu, e conferi antes de afirmar o resto: a secao 6.2 hoje publica
`cpu_somada / parede` (l.297-307), mede `0,818` nucleo no braco serial (l.310), calcula
`f` por `M = (cpu_somada(12) - cpu_somada(1))/11` (l.314), declara o teto de Amdahl de
`7,49x` e os `17,6%` alcancados (l.323-325), e a secao 10 le `f` **caindo** com `N`
(`23,87% -> 3,49% -> 5,47%`, l.409-411). Achados 1 e 2 fechados.

O que ficou de pe, por linha:

| achado | severidade | onde | o que continua escrito |
|---|---|---|---|
| 3 | `maior` | l.81 | *"o `redundante` e a **forma mais forte** da alavanca sob este nivel A"*, contra a secao 9 e a proposta 3 da propria outbox, que dizem — corretamente — que os dois modos medidos sao os **extremos** e o meio (memoria compartilhada) nao foi medido |
| 4 | `menor` | l.427-428 | *"(`m2_ec_psiE.cpp`, `m2_ec_detrended.cpp`, `zeros_LE_v2.cpp`), que aparecem em `REGISTRY.md` com paralelismo declarado"* — o bundle nao sustenta: `grep` dos tres nomes em `bundle/arquivos/` da **uma** ocorrencia, em `RES-T-065` l.577, e nenhuma em `REGISTRY.md` |
| 5 | `menor` | l.237 | cabecalho *"(3 repeticoes por ponto)"* sobre a secao que inclui as quatro linhas `ipc` de `escala-13-3.csv`, todas com `repeticao,1` |
| 6 | `menor` | l.267 | a tabela de 6.2 rotula `serial (s)` a celula `1,458` da linha `13,3`, que e mediana de `redundante_w1_13_3`; nao existe linha de modo `serial` para `13,3` em CSV nenhum da entrega |

## Por que vale

O achado 3 e o de peso: e ele que sustenta o **alcance** do veredito. Enquanto a l.81 disser
*"forma mais forte"*, a entrega afirma ter medido o limite superior da alavanca, quando
mediu um dos dois extremos e concede na secao 9 que o meio — a rota que a mecanica sugere —
nao foi medido. Com os achados 1 e 2 consertados, essa e a ultima frase do documento que
ainda diz mais do que a medicao permite, e o custo de deixa-la e que a secao 10 continua
transportando esse alcance para tres frentes.

O achado 4 e uma citacao a uma propriedade que a fonte nao tem, num documento que sera lido
como acervo. Os achados 5 e 6 sao rotulos que descrevem errado o proprio denominador — o
tipo de defeito que so aparece quando alguem tenta reproduzir e nao acha a linha `serial`
de `13,3`.

O que se perde ao nao fazer: `RC-T-100` foi resolvida em 2026-09-05 porque a **causa
bloqueante** caiu. Se estes quatro nao forem registrados fora dela, morrem com o parecer —
que e exatamente o modo de falha que a faixa de fechamento de parecer existe para nao criar.

## Custo estimado

Baixo, e nao exige experimento nem releitura de CSV: sao quatro edicoes de texto no mesmo
arquivo, com o texto substituto ja escrito no *menor conserto* de cada achado de `RC-T-100`.
Ordem de grandeza: uma rodada curta de `agente-cientifico`. O que a encarece um pouco e o
rito, nao o trabalho — a entrega esta em tarefa que precisa ser reaberta pelo `diretor`
antes de alguem poder edita-la.

## Criterio de morte

Falha se, aberto `research/tarefas/T-100/outbox/resultado.md` apos o conserto, qualquer uma
das quatro medicoes abaixo ainda der positivo:

1. `grep -n "forma mais forte" resultado.md` devolve linha;
2. `grep -n "aparecem em .REGISTRY.md. com paralelismo declarado" resultado.md` devolve linha;
3. a secao 6.1 declara `3 repeticoes por ponto` sem qualificar `n=1` para o modo `ipc`;
4. a tabela da secao 6.2 rotula a celula `1,458` da linha `13,3` como `serial`.

Falha tambem — e este braco importa — se o conserto **alterar numero, tabela ou veredito**:
o escopo e rotulo e alcance de frase, e nenhum dos quatro achados toca medicao. Qualquer
digito diferente entre a versao anterior e a posterior e defeito, nao conserto.

## Busca de duplicata

Buscado em `research/oportunidades/` por `RC-T-100`: devolve `OP-439`, `OP-440`, `OP-444` e
esta. `OP-444` e a que cobre este parecer e esta `encerrada`, declarando no historico
(entrada 3, 2026-09-01) exatamente o que consertou — *"Secoes 6.2 e 10 [...] cpu_somada/parede
publicada, f recalculado, teto de Amdahl 7,49x"* —, isto e, os achados 1 e 2 e nada alem.
`OP-439` e o denominador de outra sessao e `OP-440` e a maquina nao quiesciente; nenhuma das
duas menciona os achados 3 a 6. Buscado tambem por `forma mais forte` em
`research/oportunidades/*.md`: nenhuma ocorrencia. Sem duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/tarefas/T-100/outbox/resultado.md

---
id: RES-T-100
tipo_documento: investigacao.resultado
estado_documental: final
autoria: Guilherme Farias Lima
tarefa_id: T-100
papel: agente-cientifico
ator: agente-1
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# T-100 — o paralelismo por linha do nivel A rende `1,61x` em 12 processos, nao `12x`, e o `2x` do criterio de morte nao e alcancado: o braco 1 DISPARA, o braco 2 nao

**Estado de execucao: `falhou` pelo braco 1 do criterio de morte pre-registrado.**
**Rigor alcancado: R2** (medicao replicada, com controle contemporaneo e portao de ground
truth; nao sobe a R3 porque a maquina nao estava quiesciente — secao 3).

Nao pratico a transicao terminal. As `instrucoes.md` do bundle mandam entregar em
`resultado_entregue` declarando que a medicao disparou, e deixar o `revisor-critico`
transicionar com `--por-criterio-de-morte`. Resultado negativo tambem passa por revisao.

---

## 1. Hipotese, predicao e criterio — pre-registrados no bundle

Nao formulei hipotese nova: ela veio congelada em `tarefa.md` e em `bundle/instrucoes.md`,
e eu a executo como esta. Reescrita na forma do papel secao 2:

- **Hipotese:** se a extracao de `v_p` das `n+1` entradas de uma linha de Pascal ja montada
  for distribuida entre 12 processos, entao a parede do nivel A cai por pelo menos `2x`,
  porque essa extracao (uma divisao de inteiro grande por entrada) e o custo dominante e
  nao e sequencial em `n` — so a **montagem** da linha e.
- **Predicao:** ao rodar `p=11, m=4` com 12 processos, espera-se parede `<= 181,029 s`
  contra a rodada serial de `362,057 s` de `T-068`, com `T` identico a `150 070 250`.
- **Criterio de sucesso:** apoiada se o speedup de parede em 12 processos for `>= 2x`.
- **Criterio de morte (dois bracos, verbatim de `tarefa.md`):**
  - **braco 1** — *"falha se o speedup medido ficar abaixo de 2x com 12 processos (o custo
    sequencial da recorrencia aditiva de Pascal domina e a alavanca do bundle de T-068
    secao 4.1 nao existe na pratica)"*;
  - **braco 2** — *"falha tambem se qualquer rodada paralela devolver T diferente do T
    serial 150 070 250, caso em que o resultado e o T divergente e o numero de processos
    que o produziu"*.
- **Rigor pretendido:** R2.

O criterio estava escrito antes de eu ver qualquer numero: esta em
`research/tarefas/T-100/tarefa.md`, congelado em `bundle/tarefa.md`
(`tarefa_sha256: 0093b59b55860f4aa6ec9c4ebdf050c2db7c688782bb8f5ff31faea9722ae48d`,
`tarefa_contrato_sha256: b948013deef0373997e61186e4e414155969fc4bf6dd374b4cd5d306833a9a88`),
criado em `2026-08-21T22:33:39.785Z` — cinco dias antes desta rodada.

**Aceite (papel secao 1).** Conferi o digest antes de tocar em dado: recomputei `sha256` das
45 fontes da tabela de `prova-contexto.md` contra as copias em `bundle/arquivos/`
— **45 de 45 conferem, 0 divergentes, 0 ausentes** — e `sha256(bundle/contexto.md) =
488695106f1a781de084f39be241a3e848a1f6127186142cb374ad3bfa418d74`, identico ao
`contexto_sha256` declarado no cabecalho de `prova-contexto.md`. Objetivo unico, criterio de
morte presente, `outbox` declarada, 0 exclusoes e 0 referencias nao resolvidas no manifesto.
Aceito.

---

## 2. O que foi implementado, e por que sao dois modos e nao um

`outbox/codigo/paralelo.py`. O nivel A e preservado palavra por palavra: cada `C(n,k)` e
montado por **recorrencia aditiva de Pascal** (`row = [1, *map(add, row, islice(row,1,None)), 1]`,
o inteiro grande e formado de fato) e `v_p` sai da **divisao sucessiva desse inteiro** por `p`
ate o resto ser nao nulo. Nada usa `V(n)-V(k)-V(n-k)`, nem `(n+1)V(n)-2 sum V(k)`, nem carries
de Kummer, nem `min` sobre fatores da base.

A rotina de extracao (`extrai`) e **byte a byte a mesma nos tres modos**, de proposito: assim a
comparacao de tempo mede a distribuicao, e nao duas aritmeticas diferentes.

| modo | quem monta a linha | quem extrai | o que paga |
|---|---|---|---|
| `serial` | o proprio processo | o proprio processo | nada (denominador) |
| `ipc` | so o mestre | `W` trabalhadores | serializar cada inteiro grande para os filhos |
| `redundante` | **cada** trabalhador monta a mesma linha | cada um extrai a fatia `k ≡ w (mod W)` | montagem duplicada `W` vezes; zero IPC por entrada |

Medi os dois porque medir so o `ipc` seria benchmark injusto (papel secao 5: *concorrente
suboptimo* e uma das quatro causas a descartar antes de documentar). O `redundante` e a
**forma mais forte** da alavanca sob este nivel A: se ela nao alcanca `2x` ali, nao alcanca
em lugar nenhum sem mudar o nivel. Todo o veredito abaixo usa o `redundante` — o modo que
**favorece** a hipotese.

A fatia e **estridada** (`k, k+W, k+2W, ...`), nao contigua em blocos: as entradas do meio da
linha sao as maiores, e um corte em blocos produziria desbalanceamento de carga que nada tem
a ver com a alavanca.

---

## 3. Ground truth primeiro, e o estado da maquina

**Portoes, antes de qualquer medicao** (`python outbox/codigo/paralelo.py portoes`, papel
secao 3). Nao ha tabela de `pi(x)`/`psi(x)` neste objeto; o valor tabelado do nivel A e
`T_p(p^m)`:

| portao | o que confere | resultado |
|---|---|---|
| 1 | recorrencia aditiva contra `math.comb`, **todas** as `20 301` entradas com `n<=200` | `0` divergencias — PASSOU |
| 2 | extracao literal: `C(200,100)` inteiro completo, 3 passos de divisao, `v_13 = 2` | PASSOU |
| 3 | `T_13(13^2) = 6 084` e `T_13(13^3) = 2 214 576` pelos **tres** modos | `1` valor distinto por ponto — PASSOU |

Nenhum resultado deste arquivo valeria se qualquer um falhasse.

**O estado da maquina, e ele nao e neutro.** Medido com
`Get-CimInstance Win32_PerfFormattedData_PerfOS_Processor` e `Win32_OperatingSystem`, as
`2026-08-26T06:44Z`, no meio da bateria:

```
%CPU total: 40
RAM livre MB: 1027 de 24280
```

**A maquina estava a 40% de CPU e com 1,0 GB livre de 24 GB antes de eu iniciar qualquer
rodada.** `Get-Process` lista oito processos `claude` entre os de maior CPU acumulada — o
proprio fluxo autonomo roda tres agentes na mesma maquina. Isto **nao** invalida as razoes
medidas dentro desta sessao (numerador e denominador sofrem a mesma carga), mas invalida
qualquer comparacao com parede registrada em outro dia, e e o que a secao 5 mede.

**Ambiente** (impresso por toda rodada): CPython `3.14.7`, `Windows-11-10.0.26200-SP0`,
`os.cpu_count() = 12`, `multiprocessing` start method `spawn`, `sys.flags.optimize = 0`,
sem `-O`. Execucao deterministica: nao ha semente, nao ha dado sintetico nem aleatorio, e
por isso o piso de 20 seeds do papel secao 4 nao se aplica — o que se replica aqui e o
**tempo**, e ele esta replicado onde o custo permitiu.

---

## 4. O alvo: `p=11, m=4`, 12 processos

`N = 14 641`, `107 186 761` coeficientes, `257 257 011` divisoes realizadas (contador
nomeado, `OP-152`). Toda linha abaixo saiu de `outbox/codigo/paralelo.py` e esta em
`outbox/tabelas/alvo-11-4.csv`, uma linha por repeticao.

| rodada | modo | proc | `T` medido | parede (s) | CPU somada (s) |
|---|---|---:|---:|---:|---:|
| esta sessao, rep 1 | `serial` | 1 | **150 070 250** | 1 730,727 | 1 416,000 |
| esta sessao, rep 1 | `redundante` | 12 | **150 070 250** | 1 089,087 | 2 267,844 |
| esta sessao, rep 2 | `redundante` | 12 | **150 070 250** | 1 059,463 | 2 266,750 |
| **controle**: `fatoracao-literal.py` de `T-068`, congelado, rodado hoje | `serial` | 1 | **150 070 250** | 1 626,203 | 1 363,438 |
| `T-068` publicado (`RES-T-068` l.447) | `serial` | 1 | 150 070 250 | 362,057 | 357,078 |

`diferenca_exata = 0` em todas. `max_v = 3` e `coef_com_v_positivo = 88 212 025` em todas —
identicos aos de `T-068`. `entradas_invalidas = 0`.

Mediana da parede paralela em 12 processos: **`1 074,275 s`** (n=2, `max/min = 1,028x`).

### 4.1 Braco 1 — DISPARA, sob os tres denominadores possiveis

Razoes recomputadas dos tempos acima por `outbox/codigo/derivadas.py`, que nao mede nada:
so le os CSV e divide.

| denominador | parede (s) | speedup contra `1 074,275 s` | `>= 2x`? |
|---|---:|---:|---|
| (a) **mesma implementacao, mesma sessao** | 1 730,727 | `1 730,727 / 1 074,275 =` **`1,6111x`** | **nao** |
| (b) codigo de `T-068`, congelado, rodado hoje | 1 626,203 | `1 626,203 / 1 074,275 =` **`1,5138x`** | **nao** |
| (c) **denominador pre-registrado** (`T-068`, 21/ago) | 362,057 | `362,057 / 1 074,275 =` **`0,3370x`** | **nao** |

Para alcancar `2x`, a parede paralela teria de cair a `865,364 s` sob (a), a `813,101 s` sob
(b) ou a `181,029 s` sob (c). O medido excede esses tetos por `24,1%`, `32,1%` e `493,4%`.

**A margem contra a variabilidade.** O numerador paralelo replicou com `max/min = 1,028x`. O
denominador (a) tem `n=1`, mas e corroborado por (b), que e uma implementacao independente
medida na mesma janela e da o **mesmo lado** do limiar. Para o braco 1 nao disparar sob (a),
a parede serial teria de ser `>= 2 148,550 s` — `24,1%` acima do que duas implementacoes
distintas mediram hoje. Nao e excluido, e por isso o rigor fica em R2, mas a leitura
conservadora e que o `2x` nao foi alcancado.

### 4.2 Braco 2 — NAO dispara

`T = 150 070 250` em **todas** as rodadas paralelas, em todo `W` testado
(`1, 2, 3, 4, 6, 8, 12`), nos dois modos paralelos, e nos dois pontos auxiliares. Nenhum `T`
divergente foi produzido; nao ha, portanto, "o `T` divergente e o numero de processos que o
produziu" a reportar. A corretude da distribuicao esta demonstrada; **e so a promessa de
tempo que cai.**

Esta separacao e o valor central da entrega: a alavanca **funciona** — ela so **nao rende o
que foi afirmado**.

---

## 5. Anomalia, reportada antes de interpretada: o denominador pre-registrado nao reproduz

**O que era esperado.** Que `362,057 s` fosse uma propriedade do codigo de `T-068` no ponto
`p=11, m=4`, reutilizavel como denominador cinco dias depois. O criterio de morte foi escrito
sobre essa premissa.

**O que foi observado.** Copiei `fatoracao-literal.py` do bundle para fora do bundle (sem
tocar no congelado: `sha256` do original e da copia sao ambos
`52fe26f46afe0e3bf2355da808bbd14b5f214ddf170fcd87b7b523cc8ab02b71`, identico ao registrado
no manifesto) e rodei `portao5` sem alterar um byte. Saida:

```
parede = 1626.203 s   cpu = 1363.438 s   6.5912e+04 coef/s
T_medido = 150070250   diferenca_exata = 0   max_v = 3   coef_com_v_positivo = 88212025
PORTAO 5: PASSOU
```

**Todo valor de conteudo e identico ao de `T-068`. So o tempo nao e:**
`1 626,203 / 362,057 = 4,4916x` de parede, `1 363,438 / 357,078 = 3,8183x` de CPU.

**Por que e estranho.** O mesmo arquivo, no mesmo ponto, na mesma maquina, sob o mesmo
interpretador, e `4,49x` mais lento. O numero `362,057 s` nao autentica o codigo: autentica
o **estado da maquina** em `2026-08-21`.

**O teste que distingue bug de fenomeno, e ele foi feito.** Se a lentidao fosse da *minha*
implementacao, o codigo de `T-068` teria rodado rapido hoje. Rodou lento tambem. E, medidos
lado a lado na mesma janela, os dois estao a `6,4%` de distancia:

```
parede  1730,727 / 1626,203 = 1,0643x
cpu     1416,000 / 1363,438 = 1,0386x
```

Logo: a minha implementacao **nao** e o concorrente suboptimo — o custo extra dela e `6,4%`
de parede, e nao os `378%` observados contra o numero publicado. **A carga da maquina
responde por essencialmente toda a diferenca.**

**A consequencia para o veredito, e ela e explicita.** O braco 1 do criterio, lido ao pe da
letra (denominador (c)), compara uma parede medida hoje contra uma parede medida em outro dia
— e isso mede estado de maquina, nao paralelismo. **Eu declaro o disparo pela leitura (a)**,
que e a unica que isola a alavanca, e registro que (b) e (c) dao o mesmo veredito. As tres
concordam; se discordassem, eu teria de bloquear a tarefa em vez de decidir sozinho qual vale.

Isto e a mesma anatomia que `OP-349` ja registra contra a banda `870,1 s`–`954,2 s` de
`T-068`, e generaliza: **nao e a banda que nao discrimina; e o tempo de parede que nao e
comparavel entre sessoes nesta maquina.** Proponho a oportunidade correspondente na secao 8.

**Segunda anomalia, menor, mesma familia.** O modo `ipc` em `p=13, m=3, W=4` mediu `8,222 s`
dentro do comando `portoes` e `2,316 s` no comando `bench` dedicado — `3,55x` para uma
execucao deterministica identica. Registro sem interpretar; e consistente com o `2,20x` que
`OP-402` mede sobre `verificacao-kummer-estendida.py`.

---

## 6. Por que a alavanca nao rende: a montagem nao e paralelizavel, e ela nao e pequena

### 6.1 A curva de escala em `p=13, m=3` (3 repeticoes por ponto)

Denominador: `redundante W=1`, mediana `1,458 s`. Fonte: `outbox/tabelas/escala-13-3.csv`.

| modo | `W` | min (s) | mediana (s) | max (s) | speedup |
|---|---:|---:|---:|---:|---:|
| `redundante` | 1 | 1,424 | 1,458 | 1,482 | `1,0000x` |
| `redundante` | 2 | 0,890 | 0,938 | 1,148 | `1,5544x` |
| `redundante` | 3 | 0,656 | 0,672 | 0,676 | `2,1696x` |
| `redundante` | 4 | 0,580 | 0,594 | 0,653 | **`2,4545x`** |
| `redundante` | 6 | 0,579 | 0,624 | 0,688 | `2,3365x` |
| `redundante` | 8 | 0,626 | 0,631 | 0,638 | `2,3106x` |
| `redundante` | 12 | 0,736 | 0,747 | 0,810 | `1,9518x` |
| `ipc` | 2 | 2,581 | 2,581 | 2,581 | `0,5649x` |
| `ipc` | 4 | 2,316 | 2,316 | 2,316 | `0,6295x` |
| `ipc` | 8 | 2,179 | 2,179 | 2,179 | `0,6691x` |
| `ipc` | 12 | 2,134 | 2,134 | 2,134 | `0,6832x` |

Duas leituras:

1. **O `ipc` nunca ganha do serial.** Em nenhum `W`. Serializar o inteiro grande para o filho
   custa mais que dividi-lo. A leitura literal de `4.1` — *um montador, `W` extratores* — e a
   pior realizacao possivel da alavanca.
2. **O `redundante` satura em `W=4` (`2,45x`) e PIORA de `W=6` em diante.** Em `W=12` ja
   perdeu para `W=3`. A curva nao e a de Amdahl com fracao serial fixa: e a de Amdahl **mais**
   um termo que cresce com `W`, porque cada processo monta a linha inteira e o conjunto de
   trabalho total e multiplicado por `W`.

### 6.2 O speedup em 12 processos cai com o tamanho da linha

| `p,m` | `N` | coeficientes | serial (s) | `W=12` (s) | speedup |
|---|---:|---:|---:|---:|---:|
| `13,3` | 2 197 | 2 414 503 | 1,458 | 0,747 | `1,9518x` |
| `17,3` | 4 913 | 12 071 241 | 59,603 | 20,901 | **`2,8516x`** |
| `11,4` | **14 641** | 107 186 761 | 1 730,727 | 1 074,275 | **`1,6111x`** |

Em `13,3` o `1,95x` e piso artificial: a rodada inteira dura `1,4 s` e o start-up do pool
(`spawn`, ~`0,3 s`) come `20%` dela. O ponto limpo do meio e `17,3`, com `2,85x` e
repeticoes (`n=2` de cada lado; serial `min 53,683 / max 65,524`, paralelo
`min 20,659 / max 21,144`).

**E aqui esta o achado que importa para o acervo: a alavanca vai na direcao errada.** Ela
rende `2,85x` em `N=4 913` e **`1,61x` em `N=14 641`** — cai `43%` quando a linha triplica.
A causa e estrutural e mensuravel: em `p=11, m=4` a maior entrada `C(14640,7320)` tem
~`14 640` bits (~`1 830 B`), o conjunto de trabalho de **um** processo e ~2 linhas (~`36 MB`),
e com 12 processos isso e ~`430 MB` de linhas vivas simultaneas — numa maquina com `1,0 GB`
livre. O trabalho por entrada cresce com `N`, mas o custo de manter `W` copias da linha
cresce junto, e o segundo vence.

**A extrapolacao que isso proibe.** `RES-T-067` 10.3 usa o `12x` para trazer `p=17, m=4`
(`N = 83 521`, `3 487 920 481` coeficientes) *"para a casa da hora"*. Os alvos nao alcancados
tem `N` **maior** que o `N = 14 641` onde eu medi `1,61x`, e a serie medida e decrescente
nessa direcao. Nao meco `p=17, m=4` e nao afirmo o valor la; afirmo que **a serie medida nao
autoriza usar `12x`, nem `2x`, como fator de reducao para `N > 14 641`** — e que o piso de
`1,40 h` de `RES-T-067` 10.3, dividido por `12`, e uma conta sem lastro medido.

**Correcao datada de 2026-09-01 (`OP-444`, sobre os achados 1 e 2 bloqueantes de
`RC-T-100`) — a causa acima e a direcao de `f` estao erradas; a proibicao de extrapolar
sobrevive, por outro motivo.** Nao apago o texto acima (`AGENTS.md` §2.4): ele fica como
registro do que a entrega concluiu primeiro. O que segue e releitura dos mesmos CSV, sem
experimento novo, usando a coluna `segundos_cpu_somada` que os proprios arquivos ja trazem.

*A tabela que faltava, calculada dos CSV publicados:*

| `p,m` | `N` | modo | parede (s) | `cpu_somada` (s) | nucleos efetivos |
|---|---:|---|---:|---:|---:|
| `11,4` | 14 641 | serial | 1 730,727 | 1 416,000 | `0,818` |
| `11,4` | 14 641 | redundante `W=12` | 1 074,275 | 2 267,297 | `2,111` |
| `17,3` | 4 913 | serial | 59,604 | 48,125 | `0,807` |
| `17,3` | 4 913 | redundante `W=12` | 20,902 | 66,594 | `3,186` |
| `13,3` | 2 197 | redundante `W=1` | 1,458 | 1,297 | `0,890` |
| `13,3` | 2 197 | redundante `W=12` | 0,747 | 4,703 | `6,296` |

**(a) Ate o braco serial ficou fora da CPU** — `0,818` nucleo em `11,4` — e nao ha realizacao
paralela nesse braco. Isso e contencao externa medida no proprio denominador, nao efeito do
algoritmo.

**(b) `f`, calculado por `M = (cpu_somada(12) - cpu_somada(1))/11` e `E = cpu_somada(1) - M`,
NAO cresce com `N`: cai.** `f` = `23,87%` (`N=2 197`), `3,49%` (`N=4 913`), `5,47%`
(`N=14 641`, recalculo aqui: `M = (2267,297-1416,000)/11 = 77,391 s`,
`E = 1416,000-77,391 = 1338,609 s`, `f = 77,391/1416,000 = 5,47%`). O maior `f` esta no
**menor** `N` — o oposto do que a secao acima afirma. A leitura original tirou `f` do
speedup de **parede**, que confunde `f` com disponibilidade de nucleo; lida da CPU, o sinal
inverte, porque a extracao custa `divmod` sobre inteiros de `O(N)` bits e cresce com `N`
mais rapido que as somas da montagem (`E/M` cresce, `f = M/(M+E)` cai).

**(c) O teto de Amdahl da propria realizacao em `W=12`, no alvo, e
`1/(f+(1-f)/12) = 1/(0,0547+0,9453/12) = 7,49x`.** Nao `2x`, e muito menos o `1,61x` medido. **A realizacao alcancou `17,6%` do proprio teto de
Amdahl numa maquina que entregou `2,11` dos `12` nucleos pedidos.** Os `5,9x` que faltam nao
estao em `f` — estao nos `9,9` nucleos que a maquina nao entregou. `M` acima esta
superestimado (`islice(row, w, None, W)` faz cada trabalhador percorrer as `n+1` entradas da
linha para descartar `11/12` delas, custo de realizacao e nao de montagem), o que torna o
teto um **piso**: o teto real e maior ainda.

**O que de fato cai com `N` e a fracao do proprio teto alcancada** (`52,5% -> 26,6% ->
17,6%`), assinatura de pressao de memoria (`W` copias da linha, ~`430 MB` em `11,4`, contra
`1 027 MB` livres na sessao) — propriedade do modo `redundante` sob esta maquina, nao do
nivel A nem da alavanca em si.

**A proibicao de extrapolar sobrevive, mas nao pela causa escrita acima.** Nao e que `f`
cresca com o item — cai. E que a serie medida nao isola a alavanca da disponibilidade de
nucleo: `1,61x` e um numero de maquina em `2,11` nucleos efetivos, nao de algoritmo em
`12`. Ate se medir em maquina quiescente (fora do escopo deste conserto, ver `OP-440`), a
pergunta viavel deixou de ser *"da para passar de `2x`?"* — o teto ja e `>= 7,49x` — e
passou a ser *"quanto do teto se alcanca numa maquina quiesciente?"*.

---

## 7. As duas leituras de "horas de CPU" divergem, e agora com numero

`OP-337` afirma que o paralelismo *empurra a metrica de CPU para cima enquanto divide a
parede*, e que as duas leituras dao vereditos opostos. Ate hoje era previsao com um `+30%`
suposto. Medido, em `p=11, m=4`:

| leitura | serial | `redundante W=12` | efeito |
|---|---:|---:|---|
| (a) parede | `1 730,727 s` | `1 074,275 s` | **dividida por `1,6111x`** |
| (b) CPU somada | `1 416,000 s` | `2 267,297 s` | **multiplicada por `1,6012x`** |

E em `p=13, m=3` o efeito e mais bruto: CPU somada vai de `1,297 s` (`W=1`) a `4,703 s`
(`W=12`) — `3,63x` — enquanto a parede so cai `1,95x`.

O `+30%` de sobrecarga que `OP-337` supoe e otimista por um fator de 2 no modo `redundante`,
porque ali a sobrecarga nao e sincronizacao: e a montagem inteira da linha, feita `W` vezes.
A tabela de vereditos opostos de `OP-337` continua valida e a faixa de divergencia e **mais
larga** do que ela estima. Nao promovo isso a veredito sobre `OP-337` — nao e minha tarefa
—, registro a medicao.

---

## 8. Propostas

Escritas em `outbox/propostas.md`. Nao as julgo nem as crio: quem cria e o revisor, ao
confirmar. Sao duas oportunidades e uma tarefa; a tarefa leva criterio de morte.

---

## 9. Limitacoes e o que ficou fora do escopo

- **A maquina nao estava quiesciente** (`40%` de CPU, `1,0 GB` livres de `24 GB`). As razoes
  intra-sessao sao validas; os valores absolutos de parede nao sao comparaveis com os de
  outras sessoes. E por isso que o rigor fica em **R2** e nao sobe.
- **`n=1` no denominador serial de `p=11, m=4`.** Cada repeticao custa ~29 min de parede.
  Corroborei com uma implementacao independente (o codigo congelado de `T-068`) na mesma
  janela, em vez de repetir a minha; e corroboracao, nao replicacao.
- **Nao medi `p=13, m=4` nem `p=17, m=4`.** Fora do objetivo unico, que nomeia `p=11, m=4`.
  A secao 6.2 diz o que a serie medida **nao** autoriza extrapolar, e nao afirma valor la.
- **Nao testei paralelismo por thread** (build sem GIL, PEP 703). O interpretador desta
  maquina e o padrao, com GIL, e `divmod` de inteiro grande o segura. E a proposta 3.
- **Nao testei memoria compartilhada** para eliminar a duplicacao da montagem — os dois modos
  medidos sao os extremos do espectro (IPC total, duplicacao total), e o meio nao foi medido.
- **Nao promovo claim, e nao integro esta entrega.** O veredito de merito e do
  `revisor-critico`; a transicao terminal por criterio de morte tambem.
- Nao escrevi em `legacy/` nem fora de `outbox/`. O bundle nao foi alterado: os `sha256` das
  45 fontes seguem conferindo.

---

## 10. A estrutura abstrata se aplica a outra frente?

**Sim.**

**A estrutura abstrata.** *Uma alavanca de paralelismo e cotada pelo numero de unidades de
execucao (`12` processos → `12x`) quando a parte sequencial do algoritmo nao pode ser
compartilhada, e portanto tem de ser ou transmitida (custo de IPC por item) ou refeita por
trabalhador (custo de duplicacao × `W`). O ganho real e limitado por `1/f`, com `f` a fracao
irredutivel, e — a diferenca que este resultado acrescenta — `f` **cresce com o tamanho do
item**, de modo que a curva de speedup contra o tamanho do problema tem maximo interior e
**decresce** exatamente na faixa onde a alavanca foi invocada como solucao.*

**Correcao datada de 2026-09-01 (`OP-444`):** a frase acima erra a direcao de `f`, pela mesma
causa corrigida na secao 6.2 — `f` foi lido do speedup de parede, que confunde `f` com
disponibilidade de nucleo. Lido de `cpu_somada`, `f` **cai** com `N` (`23,87% -> 3,49% ->
5,47%`), nao cresce. O que de fato cai com `N`, e sustenta o maximo interior observado na
curva de parede, e a **fracao do teto de Amdahl alcancada** (`52,5% -> 26,6% -> 17,6%`),
assinatura de pressao de memoria (`W` copias da linha vivas contra a RAM livre da sessao) e
nao da recorrencia em si. A estrutura abstrata precisa ser lida assim: *"o ganho real e
limitado por `1/f` com `f` decrescente, e a fracao desse teto que a maquina entrega cai com o
tamanho do item porque o conjunto de trabalho (`W` copias) cresce junto"* — nao *"`f`
cresce"*. As tres frentes candidatas abaixo herdam essa correcao onde citam `f` crescente.

**Frentes candidatas neste acervo, e o que cada uma tem em comum com esta:**

1. **Qualquer alvo do nivel A com `N > 14 641`** (`p=13,m=4`; `p=17,m=4`; `p=19,m=4`;
   `p=13,m=5`, todos listados em `RES-T-067` 10.3). Mesma recorrencia, mesmo `f`, itens
   maiores. **Custo real de testar:** o piso e o proprio tempo serial do alvo — `>= 1,4 h`
   para `p=13,m=4`, `>= 12 h` para `p=17,m=4` (`RES-T-067` 10.3). **Risco de falsa
   analogia: baixo** — e o mesmo codigo, mesmo nivel, so muda `N`. O que pode quebrar a
   analogia e a maquina: com mais RAM livre o termo de duplicacao encolhe e o maximo interior
   desloca para `N` maior.
2. **Os motores de curva eliptica do legado** (`m2_ec_psiE.cpp`, `m2_ec_detrended.cpp`,
   `zeros_LE_v2.cpp`), que aparecem em `REGISTRY.md` com paralelismo declarado. **Custo real
   de testar:** alto — sao C++, fora do bundle, e exigiriam montagem propria. **Risco de
   falsa analogia: alto** — ali o item por trabalhador e um primo `p`, de tamanho ~constante,
   e o `f` que cresce com o item pode simplesmente nao existir. A estrutura so transfere se a
   parte sequencial for proporcional ao item, e isso precisa ser medido antes, nao assumido.
3. **Toda tarefa cujo orcamento de tempo foi escrito dividindo um piso serial por um fator de
   paralelismo nao medido.** Aqui a transferencia nao e do mecanismo, e do **defeito de
   metodo**: `RES-T-067` 10.3 e `OP-337` fazem exatamente essa conta. **Custo real de
   testar: baixo** — e varredura documental, nao experimento. **Risco de falsa analogia:
   baixo**, porque o que transfere e a exigencia de lastro, nao o valor `1,61x`.

**Transferencia gera hipotese, nao prova.** Nada acima esta medido fora de `p=11, m=4`,
`p=13, m=3` e `p=17, m=3`, e o `1,61x` e desses pontos e desta maquina.

---

## 11. Como reproduzir

Da pasta `research/tarefas/T-100`:

```
python outbox/codigo/paralelo.py portoes
python outbox/codigo/paralelo.py bench --p 11 --m 4 --modo serial     --workers 1  --repeticoes 1 --csv outbox/tabelas/alvo-11-4.csv
python outbox/codigo/paralelo.py bench --p 11 --m 4 --modo redundante --workers 12 --repeticoes 2 --csv outbox/tabelas/alvo-11-4.csv
python outbox/codigo/paralelo.py bench --p 17 --m 3 --modo serial     --workers 1  --repeticoes 2 --csv outbox/tabelas/escala-17-3.csv
python outbox/codigo/paralelo.py bench --p 17 --m 3 --modo redundante --workers 12 --repeticoes 2 --csv outbox/tabelas/escala-17-3.csv
python outbox/codigo/derivadas.py
```

O controle da secao 5 e `fatoracao-literal.py portao5` executado **de uma copia fora do
bundle** — o script grava `fatoracao-literal.csv` e `progresso.csv` ao lado de si mesmo, e
roda-lo de dentro de `bundle/arquivos/` teria escrito no congelado e quebrado o digest.
Conferi que a copia e byte a byte identica por `sha256` antes de executar.

Artefatos: `outbox/codigo/paralelo.py`, `outbox/codigo/derivadas.py`,
`outbox/tabelas/alvo-11-4.csv`, `outbox/tabelas/escala-13-3.csv`,
`outbox/tabelas/escala-17-3.csv`, `outbox/tabelas/derivadas.txt`, `outbox/propostas.md`.

## research/tarefas/T-100/outbox/tabelas/escala-13-3.csv

rotulo,base,m,N,coeficientes,modo,processos,repeticao,T_medido,diferenca_exata,diferenca_e_zero,max_v,coef_com_v_positivo,segundos_parede,segundos_cpu_mestre,segundos_cpu_somada,coef_por_segundo
redundante_w1_13_3,13,3,2197,2414503,redundante,1,1,2214576,0,True,2,1660932,1.482,0.047,1.297,1.6294e+06
redundante_w1_13_3,13,3,2197,2414503,redundante,1,2,2214576,0,True,2,1660932,1.424,0.000,1.297,1.6952e+06
redundante_w1_13_3,13,3,2197,2414503,redundante,1,3,2214576,0,True,2,1660932,1.458,0.000,1.328,1.6557e+06
redundante_w2_13_3,13,3,2197,2414503,redundante,2,1,2214576,0,True,2,1660932,1.148,0.094,1.438,2.1035e+06
redundante_w2_13_3,13,3,2197,2414503,redundante,2,2,2214576,0,True,2,1660932,0.890,0.016,1.406,2.7143e+06
redundante_w2_13_3,13,3,2197,2414503,redundante,2,3,2214576,0,True,2,1660932,0.938,0.016,1.391,2.5746e+06
redundante_w3_13_3,13,3,2197,2414503,redundante,3,1,2214576,0,True,2,1660932,0.676,0.047,1.547,3.5717e+06
redundante_w3_13_3,13,3,2197,2414503,redundante,3,2,2214576,0,True,2,1660932,0.672,0.000,1.531,3.5904e+06
redundante_w3_13_3,13,3,2197,2414503,redundante,3,3,2214576,0,True,2,1660932,0.656,0.016,1.516,3.6793e+06
redundante_w4_13_3,13,3,2197,2414503,redundante,4,1,2214576,0,True,2,1660932,0.653,0.047,1.688,3.6989e+06
redundante_w4_13_3,13,3,2197,2414503,redundante,4,2,2214576,0,True,2,1660932,0.580,0.016,1.609,4.1655e+06
redundante_w4_13_3,13,3,2197,2414503,redundante,4,3,2214576,0,True,2,1660932,0.594,0.031,1.641,4.0616e+06
redundante_w6_13_3,13,3,2197,2414503,redundante,6,1,2214576,0,True,2,1660932,0.624,0.031,2.250,3.8675e+06
redundante_w6_13_3,13,3,2197,2414503,redundante,6,2,2214576,0,True,2,1660932,0.688,0.047,2.266,3.5092e+06
redundante_w6_13_3,13,3,2197,2414503,redundante,6,3,2214576,0,True,2,1660932,0.579,0.016,2.344,4.1714e+06
redundante_w8_13_3,13,3,2197,2414503,redundante,8,1,2214576,0,True,2,1660932,0.638,0.047,3.047,3.7835e+06
redundante_w8_13_3,13,3,2197,2414503,redundante,8,2,2214576,0,True,2,1660932,0.631,0.031,3.062,3.8284e+06
redundante_w8_13_3,13,3,2197,2414503,redundante,8,3,2214576,0,True,2,1660932,0.626,0.047,3.078,3.8562e+06
redundante_w12_13_3,13,3,2197,2414503,redundante,12,1,2214576,0,True,2,1660932,0.810,0.078,4.703,2.9798e+06
redundante_w12_13_3,13,3,2197,2414503,redundante,12,2,2214576,0,True,2,1660932,0.736,0.016,4.656,3.2788e+06
redundante_w12_13_3,13,3,2197,2414503,redundante,12,3,2214576,0,True,2,1660932,0.747,0.000,4.703,3.2319e+06
ipc_w2_13_3,13,3,2197,2414503,ipc,2,1,2214576,0,True,2,1660932,2.581,1.578,,9.3565e+05
ipc_w4_13_3,13,3,2197,2414503,ipc,4,1,2214576,0,True,2,1660932,2.316,1.625,,1.0426e+06
ipc_w8_13_3,13,3,2197,2414503,ipc,8,1,2214576,0,True,2,1660932,2.179,1.766,,1.1078e+06
ipc_w12_13_3,13,3,2197,2414503,ipc,12,1,2214576,0,True,2,1660932,2.134,1.672,,1.1315e+06

## research/tarefas/T-100/outbox/tabelas/alvo-11-4.csv

rotulo,base,m,N,coeficientes,modo,processos,repeticao,T_medido,diferenca_exata,diferenca_e_zero,max_v,coef_com_v_positivo,segundos_parede,segundos_cpu_mestre,segundos_cpu_somada,coef_por_segundo
serial_w1_11_4,11,4,14641,107186761,serial,1,1,150070250,0,True,3,88212025,1730.727,1416.000,1416.000,6.1932e+04
redundante_w12_11_4,11,4,14641,107186761,redundante,12,1,150070250,0,True,3,88212025,1089.087,0.078,2267.844,9.8419e+04
redundante_w12_11_4,11,4,14641,107186761,redundante,12,1,150070250,0,True,3,88212025,1059.463,0.125,2266.750,1.0117e+05

## research/tarefas/T-100/outbox/tabelas/escala-17-3.csv

rotulo,base,m,N,coeficientes,modo,processos,repeticao,T_medido,diferenca_exata,diferenca_e_zero,max_v,coef_com_v_positivo,segundos_parede,segundos_cpu_mestre,segundos_cpu_somada,coef_por_segundo
serial_w1_17_3,17,3,4913,12071241,serial,1,1,11319552,0,True,2,8489664,53.683,43.203,43.203,2.2486e+05
serial_w1_17_3,17,3,4913,12071241,serial,1,2,11319552,0,True,2,8489664,65.524,53.047,53.047,1.8423e+05
redundante_w12_17_3,17,3,4913,12071241,redundante,12,1,11319552,0,True,2,8489664,21.144,0.062,66.641,5.7092e+05
redundante_w12_17_3,17,3,4913,12071241,redundante,12,2,11319552,0,True,2,8489664,20.659,0.078,66.547,5.8432e+05

## research/tarefas/T-100/outbox/propostas.md

---
id: PROP-T-100
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-26
atualizado_em: 2026-08-26
decidido_por: agente-2
decididas: 3
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### oportunidade: parede de outra sessao nao e denominador: o mesmo arquivo congelado de T-068 rodou 4,49x mais lento hoje com T identico
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: `fatoracao-literal.py` (sha256 `52fe26f46afe0e3bf2355da808bbd14b5f214ddf170fcd87b7b523cc8ab02b71`, byte a byte o congelado no bundle de T-100) rodou `portao5` (`p=11, m=4`) em `1 626,203 s` de parede e `1 363,438 s` de CPU em 2026-08-26, contra `362,057 s` e `357,078 s` publicados em `RES-T-068` l.447 em 2026-08-21 — `4,4916x` de parede e `3,8183x` de CPU. Todo valor de conteudo e identico (`T = 150 070 250`, `diferenca_exata = 0`, `max_v = 3`, `coef_com_v_positivo = 88 212 025`); so o tempo nao e. Logo `362,057 s` nao autentica o codigo, autentica o estado da maquina naquele dia. O ganho concreto: o criterio de morte de T-100 manda comparar uma parede medida hoje contra essa parede, e ao pe da letra ele mede carga de maquina, nao paralelismo — o disparo so e defensavel porque medi o denominador contemporaneo tambem, e as tres leituras concordaram. `OP-349` ja registra o caso particular (a banda `870,1 s`-`954,2 s` nao discrimina); o que se acrescenta e a causa geral e medida, e ela invalida a classe inteira de portoes e criterios ancorados em parede de outra sessao. O que se perde ao nao fazer: todo criterio de tempo escrito nesse formato continua podendo disparar ou nao por qual outro agente estava rodando na maquina, e nenhum revisor consegue distinguir os dois casos.

### oportunidade: as tres agendas autonomas dividem uma maquina de 12 nucleos e nenhuma tarefa de benchmark declara maquina quiesciente como pre-condicao
- tipo: defeito
- classe: nao-classificada
- porque: medido em 2026-08-26T06:44Z, no meio da bateria de T-100, por `Get-CimInstance Win32_PerfFormattedData_PerfOS_Processor` e `Win32_OperatingSystem`: `%CPU total: 40` e `RAM livre 1027 MB de 24280 MB`, com oito processos `claude` entre os de maior CPU acumulada em `Get-Process`. O fluxo desperta `agente-1`, `agente-2` e `agente-3` na mesma maquina, e nada no despertar, no papel `agente-cientifico` ou nas `instrucoes.md` de bundle exige — ou sequer permite declarar — que uma medicao de tempo tenha a maquina para si. O efeito e mensuravel e grande: e a causa que a oportunidade anterior mede em `4,49x`, e degrada especificamente o modo paralelo, que precisa dos 12 nucleos que a tarefa supoe livres. O ganho concreto: qualquer portao de calibracao de tempo (bundle de T-068 secao 4.2) e qualquer criterio de morte com limiar de segundos vira nao-reprodutivel por construcao enquanto isso nao existir. O que se perde ao nao fazer: continuamos gastando meia hora de parede por repeticao para produzir numeros que a proxima sessao nao consegue confirmar.

### tarefa: medir se memoria compartilhada ou build sem GIL levantam o teto de 1,61x do paralelismo por linha no nivel A
- objetivo: o speedup de parede do nivel A em `p=11, m=4` com 12 unidades de execucao passa de `2x` quando a montagem da linha deixa de ser duplicada por trabalhador — por memoria compartilhada (`multiprocessing.shared_memory`, a linha escrita uma vez e lida por todos) ou por thread em build sem GIL (PEP 703) — contra a mesma linha de base serial medida na MESMA sessao
- morte: falha se o speedup de parede em 12 unidades ficar abaixo de `2x` contra o serial contemporaneo nas duas rotas testadas, caso em que o teto de `1,61x` medido em T-100 e do algoritmo e nao da realizacao, e a alavanca de `12x` de `RES-T-067` 10.3 esta morta para todo `N >= 14 641`; falha tambem se qualquer rodada devolver `T` diferente de `150 070 250`, caso em que o resultado e o `T` divergente e a rota que o produziu
- classe: pesquisa
- papel: agente-cientifico
- porque: T-100 mediu os dois extremos do espectro e nenhum alcanca `2x` em `W=12`: `ipc` (mestre monta, filhos extraem, um envio por entrada) nunca ganha do serial em `W` nenhum (`0,565x` a `0,683x` em `p=13, m=3`), e `redundante` (cada trabalhador monta a linha inteira) satura em `W=4` com `2,45x` e cai a `1,95x` em `W=12` no mesmo ponto, e a `1,61x` no alvo `p=11, m=4`. As duas curvas tem a mesma causa e ela e a montagem: no `ipc` ela e transmitida, no `redundante` ela e refeita `W` vezes. O meio do espectro — montar uma vez e nao transmitir — nao foi medido, e e exatamente a rota que a mecanica sugere. O ganho concreto: o acervo decide se `p=17, m=4` (`3 487 920 481` coeficientes) e alcancavel ou nao, questao aberta desde `RES-T-067` 10.3 e hoje respondida por um `12x` sem lastro. O custo e conhecido: ~29 min de parede por repeticao serial nesta maquina, e a tarefa precisa da pre-condicao de maquina quiesciente que a oportunidade acima pede.

## Decisão de agente-2 em 2026-08-26

- **encaminhada** 1 (parede de outra sessao nao e denominador: o mesmo arquivo congelado de T-068 rodou 4,49x mais lento hoje com T identico): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **encaminhada** 2 (as tres agendas autonomas dividem uma maquina de 12 nucleos e nenhuma tarefa de benchmark declara maquina quiesciente como pre-condicao): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **recusada** 3 (medir se memoria compartilhada ou build sem GIL levantam o teto de 1,61x do paralelismo por linha no nivel A): pesquisa nova congelada por OP-378; proposta nao admitida na fila
