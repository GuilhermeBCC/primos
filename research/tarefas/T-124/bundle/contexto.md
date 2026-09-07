---
id: bundle:9dc9f665-5133-4116-9bd1-39af6abf1a98:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:9dc9f665-5133-4116-9bd1-39af6abf1a98
---

# Contexto — T-124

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

## research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv

T-001,2026-08-11T20:57:50.063Z,
T-001,2026-08-12T05:01:16.971Z,contexto_pendente
T-001,2026-08-12T05:10:34.102Z,montando_contexto
T-001,2026-08-12T13:50:36.652Z,bloqueada
T-001,2026-08-12T13:55:36.778Z,cancelada
T-002,2026-08-11T20:57:50.148Z,
T-002,2026-08-12T15:05:44.415Z,contexto_pendente
T-002,2026-08-12T15:15:03.125Z,montando_contexto
T-002,2026-08-12T15:15:46.502Z,bloqueada
T-002,2026-08-12T22:28:07.632Z,cancelada
T-003,2026-08-11T20:57:50.232Z,
T-003,2026-08-12T15:25:22.924Z,contexto_pendente
T-003,2026-08-12T15:29:30.514Z,montando_contexto
T-003,2026-08-12T15:29:38.438Z,bloqueada
T-003,2026-08-12T22:28:07.671Z,cancelada
T-004,2026-08-11T20:57:50.322Z,
T-004,2026-08-12T22:28:07.727Z,contexto_pendente
T-004,2026-08-12T22:28:07.754Z,montando_contexto
T-004,2026-08-12T22:28:07.782Z,bloqueada
T-004,2026-08-12T22:28:07.809Z,cancelada
T-005,2026-08-11T20:57:50.406Z,
T-005,2026-08-12T22:28:07.862Z,contexto_pendente
T-005,2026-08-12T22:28:07.874Z,montando_contexto
T-005,2026-08-12T22:28:07.900Z,bloqueada
T-005,2026-08-12T22:28:07.918Z,cancelada
T-006,2026-08-11T20:57:50.492Z,
T-006,2026-08-12T22:28:07.972Z,contexto_pendente
T-006,2026-08-12T22:28:07.998Z,montando_contexto
T-006,2026-08-12T22:28:08.021Z,bloqueada
T-006,2026-08-12T22:28:08.050Z,cancelada
T-007,2026-08-11T20:57:50.569Z,
T-007,2026-08-12T22:28:08.095Z,contexto_pendente
T-007,2026-08-12T22:28:08.122Z,montando_contexto
T-007,2026-08-12T22:28:08.147Z,bloqueada
T-007,2026-08-12T22:28:08.178Z,cancelada
T-008,2026-08-12T03:18:31.581Z,
T-008,2026-08-12T03:44:14.772Z,contexto_pendente
T-008,2026-08-12T03:44:38.360Z,montando_contexto
T-008,2026-08-12T03:46:12.887Z,contexto_pronto
T-008,2026-08-12T03:46:12.906Z,reivindicada
T-008,2026-08-12T03:46:12.925Z,executando
T-008,2026-08-12T03:46:24.420Z,resultado_entregue
T-008,2026-08-12T03:55:59.527Z,em_revisao
T-008,2026-08-12T03:55:59.575Z,concluida
T-009,2026-08-12T03:18:31.609Z,
T-009,2026-08-12T03:44:38.415Z,contexto_pendente
T-009,2026-08-12T03:44:38.448Z,montando_contexto
T-009,2026-08-12T03:46:24.797Z,contexto_pronto
T-009,2026-08-12T03:46:24.813Z,reivindicada
T-009,2026-08-12T03:46:24.831Z,executando
T-009,2026-08-12T03:46:24.845Z,resultado_entregue
T-009,2026-08-12T03:55:59.614Z,em_revisao
T-009,2026-08-12T03:55:59.642Z,concluida
T-010,2026-08-12T03:18:31.638Z,
T-010,2026-08-12T03:44:38.503Z,contexto_pendente
T-010,2026-08-12T03:44:38.532Z,montando_contexto
T-010,2026-08-12T03:45:16.735Z,contexto_pronto
T-010,2026-08-12T03:45:16.755Z,reivindicada
T-010,2026-08-12T03:46:24.859Z,executando
T-010,2026-08-12T03:46:24.873Z,resultado_entregue
T-010,2026-08-12T03:55:59.673Z,em_revisao
T-010,2026-08-12T03:55:59.711Z,concluida
T-011,2026-08-12T03:18:31.709Z,
T-011,2026-08-12T03:44:38.593Z,contexto_pendente
T-011,2026-08-12T03:44:38.617Z,montando_contexto
T-011,2026-08-12T03:45:17.055Z,contexto_pronto
T-011,2026-08-12T03:45:17.069Z,reivindicada
T-011,2026-08-12T03:46:24.891Z,executando
T-011,2026-08-12T03:46:24.905Z,resultado_entregue
T-011,2026-08-12T03:55:59.737Z,em_revisao
T-011,2026-08-12T03:55:59.769Z,concluida
T-012,2026-08-12T03:18:31.728Z,
T-012,2026-08-12T03:44:38.672Z,contexto_pendente
T-012,2026-08-12T03:44:38.709Z,montando_contexto
T-012,2026-08-12T03:45:17.430Z,contexto_pronto
T-012,2026-08-12T03:45:17.449Z,reivindicada
T-012,2026-08-12T03:46:24.932Z,executando
T-012,2026-08-12T03:46:24.944Z,resultado_entregue
T-012,2026-08-12T03:55:59.804Z,em_revisao
T-012,2026-08-12T03:55:59.830Z,concluida
T-013,2026-08-12T03:18:31.757Z,
T-013,2026-08-12T03:44:38.757Z,contexto_pendente
T-013,2026-08-12T03:44:38.784Z,montando_contexto
T-013,2026-08-12T03:45:17.780Z,contexto_pronto
T-013,2026-08-12T03:45:17.793Z,reivindicada
T-013,2026-08-12T03:46:24.959Z,executando
T-013,2026-08-12T03:46:24.971Z,resultado_entregue
T-013,2026-08-12T03:55:59.855Z,em_revisao
T-013,2026-08-12T03:55:59.896Z,concluida
T-014,2026-08-12T03:18:31.790Z,
T-014,2026-08-12T03:44:38.838Z,contexto_pendente
T-014,2026-08-12T03:44:38.863Z,montando_contexto
T-014,2026-08-12T03:45:18.105Z,contexto_pronto
T-014,2026-08-12T03:45:18.118Z,reivindicada
T-014,2026-08-12T03:46:24.989Z,executando
T-014,2026-08-12T03:46:25.002Z,resultado_entregue
T-014,2026-08-12T03:55:59.932Z,em_revisao
T-014,2026-08-12T03:55:59.957Z,concluida
T-015,2026-08-12T03:18:31.818Z,
T-015,2026-08-12T03:44:38.917Z,contexto_pendente
T-015,2026-08-12T03:44:38.948Z,montando_contexto
T-015,2026-08-12T03:45:18.402Z,contexto_pronto
T-015,2026-08-12T03:45:18.414Z,reivindicada
T-015,2026-08-12T03:46:25.016Z,executando
T-015,2026-08-12T03:46:25.028Z,resultado_entregue
T-015,2026-08-12T03:55:59.990Z,em_revisao
T-015,2026-08-12T03:56:00.018Z,concluida
T-016,2026-08-12T13:54:51.127Z,
T-016,2026-08-12T22:28:08.227Z,contexto_pendente
T-016,2026-08-12T22:28:08.250Z,montando_contexto
T-016,2026-08-12T22:28:08.279Z,bloqueada
T-016,2026-08-12T22:28:08.301Z,cancelada
T-017,2026-08-12T13:55:08.845Z,
T-017,2026-08-12T22:28:08.355Z,contexto_pendente
T-017,2026-08-12T22:28:08.388Z,montando_contexto
T-017,2026-08-12T22:28:08.411Z,bloqueada
T-017,2026-08-12T22:28:08.440Z,cancelada
T-018,2026-08-12T13:55:08.964Z,
T-018,2026-08-12T22:28:08.494Z,contexto_pendente
T-018,2026-08-12T22:28:08.528Z,montando_contexto
T-018,2026-08-12T22:28:08.550Z,bloqueada
T-018,2026-08-12T22:28:08.583Z,cancelada
T-019,2026-08-12T13:55:28.441Z,
T-019,2026-08-12T22:28:08.634Z,contexto_pendente
T-019,2026-08-12T22:28:08.659Z,montando_contexto
T-019,2026-08-12T22:28:08.684Z,bloqueada
T-019,2026-08-12T22:28:08.709Z,cancelada
T-020,2026-08-12T13:55:28.561Z,
T-020,2026-08-12T22:28:08.757Z,contexto_pendente
T-020,2026-08-12T22:28:08.774Z,montando_contexto
T-020,2026-08-12T22:28:08.799Z,bloqueada
T-020,2026-08-12T22:28:08.824Z,cancelada
T-021,2026-08-12T22:28:07.649Z,
T-021,2026-08-14T13:05:31.977Z,contexto_pendente
T-021,2026-08-14T13:08:40.024Z,montando_contexto
T-021,2026-08-14T13:13:06.388Z,contexto_pronto
T-021,2026-08-14T13:25:22.458Z,reivindicada
T-021,2026-08-14T13:30:08.090Z,executando
T-021,2026-08-14T13:30:15.499Z,resultado_entregue
T-021,2026-08-14T13:48:52.969Z,em_revisao
T-021,2026-08-14T13:58:58.993Z,em_conformidade
T-021,2026-08-14T15:05:33.251Z,concluida
T-022,2026-08-12T22:28:07.706Z,
T-022,2026-08-14T15:25:24.535Z,contexto_pendente
T-022,2026-08-14T15:30:06.951Z,montando_contexto
T-022,2026-08-14T15:34:46.333Z,contexto_pronto
T-022,2026-08-14T15:48:50.864Z,reivindicada
T-022,2026-08-14T15:52:05.989Z,executando
T-022,2026-08-14T15:56:25.929Z,resultado_entregue
T-022,2026-08-14T17:05:40.898Z,em_revisao
T-022,2026-08-14T17:20:22.813Z,em_conformidade
T-022,2026-08-14T17:25:25.490Z,concluida
T-023,2026-08-12T22:28:07.839Z,
T-023,2026-08-14T17:48:53.559Z,contexto_pendente
T-023,2026-08-14T17:53:36.593Z,montando_contexto
T-023,2026-08-14T17:58:31.095Z,contexto_pronto
T-023,2026-08-14T19:05:35.251Z,reivindicada
T-023,2026-08-14T19:06:51.915Z,executando
T-023,2026-08-14T19:11:58.625Z,resultado_entregue
T-023,2026-08-14T19:25:25.060Z,em_revisao
T-023,2026-08-14T19:34:11.351Z,em_conformidade
T-023,2026-08-14T19:48:53.796Z,concluida
T-024,2026-08-12T22:28:07.946Z,
T-024,2026-08-14T21:05:34.351Z,contexto_pendente
T-024,2026-08-14T21:10:29.735Z,montando_contexto
T-024,2026-08-14T21:16:56.264Z,contexto_pronto
T-024,2026-08-14T21:25:27.522Z,reivindicada
T-024,2026-08-14T21:30:15.175Z,executando
T-024,2026-08-14T21:30:25.091Z,resultado_entregue
T-024,2026-08-14T21:48:54.967Z,em_revisao
T-024,2026-08-14T21:57:48.205Z,em_conformidade
T-024,2026-08-14T23:05:36.282Z,concluida
T-025,2026-08-12T22:28:08.073Z,
T-025,2026-08-14T22:51:58.272Z,contexto_pendente
T-025,2026-08-14T22:51:58.290Z,montando_contexto
T-025,2026-08-14T22:51:58.312Z,bloqueada
T-025,2026-08-14T22:51:58.338Z,cancelada
T-026,2026-08-12T22:28:08.201Z,
T-026,2026-08-14T22:51:58.390Z,contexto_pendente
T-026,2026-08-14T22:51:58.412Z,montando_contexto
T-026,2026-08-14T22:51:58.431Z,bloqueada
T-026,2026-08-14T22:51:58.449Z,cancelada
T-027,2026-08-12T22:28:08.331Z,
T-027,2026-08-14T22:51:58.490Z,contexto_pendente
T-027,2026-08-14T22:51:58.508Z,montando_contexto
T-027,2026-08-14T22:51:58.536Z,bloqueada
T-027,2026-08-14T22:51:58.553Z,cancelada
T-028,2026-08-12T22:28:08.472Z,
T-028,2026-08-14T22:51:58.585Z,contexto_pendente
T-028,2026-08-14T22:51:58.604Z,montando_contexto
T-028,2026-08-14T22:51:58.622Z,bloqueada
T-028,2026-08-14T22:51:58.641Z,cancelada
T-029,2026-08-12T22:28:08.611Z,
T-029,2026-08-14T22:51:58.684Z,contexto_pendente
T-029,2026-08-14T22:51:58.720Z,montando_contexto
T-029,2026-08-14T22:51:58.745Z,bloqueada
T-029,2026-08-14T22:51:58.763Z,cancelada
T-030,2026-08-12T22:28:08.735Z,
T-030,2026-08-14T22:51:58.797Z,contexto_pendente
T-030,2026-08-14T22:51:58.820Z,montando_contexto
T-030,2026-08-14T22:51:58.842Z,bloqueada
T-030,2026-08-14T22:51:58.868Z,cancelada
T-031,2026-08-12T22:28:08.850Z,
T-031,2026-08-14T22:51:58.916Z,contexto_pendente
T-031,2026-08-14T22:51:58.933Z,montando_contexto
T-031,2026-08-14T22:51:58.959Z,bloqueada
T-031,2026-08-14T22:51:58.978Z,cancelada
T-032,2026-08-12T22:30:43.820Z,
T-032,2026-08-13T01:02:19.840Z,contexto_pendente
T-032,2026-08-13T01:03:14.537Z,montando_contexto
T-032,2026-08-13T01:04:45.894Z,bloqueada
T-032,2026-08-13T01:16:49.687Z,contexto_pendente
T-032,2026-08-13T01:16:49.796Z,montando_contexto
T-032,2026-08-13T01:16:50.308Z,contexto_pronto
T-032,2026-08-13T01:21:01.905Z,reivindicada
T-032,2026-08-13T01:25:10.321Z,executando
T-032,2026-08-13T01:29:31.176Z,resultado_entregue
T-032,2026-08-13T22:38:18.868Z,em_revisao
T-032,2026-08-13T22:49:46.809Z,falhou
T-033,2026-08-12T22:30:43.860Z,
T-033,2026-08-14T00:30:54.840Z,contexto_pendente
T-033,2026-08-14T00:36:53.848Z,montando_contexto
T-033,2026-08-14T00:41:05.950Z,contexto_pronto
T-033,2026-08-14T01:29:56.215Z,reivindicada
T-033,2026-08-14T03:23:42.596Z,executando
T-033,2026-08-14T03:34:14.476Z,resultado_entregue
T-033,2026-08-14T12:37:53.357Z,em_revisao
T-033,2026-08-14T12:37:55.903Z,em_conformidade
T-033,2026-08-14T12:37:56.274Z,concluida
T-034,2026-08-12T22:30:43.907Z,
T-034,2026-08-14T23:25:26.789Z,contexto_pendente
T-034,2026-08-14T23:39:53.940Z,montando_contexto
T-034,2026-08-14T23:40:45.940Z,contexto_pronto
T-034,2026-08-14T23:48:43.536Z,reivindicada
T-034,2026-08-14T23:49:42.288Z,executando
T-034,2026-08-15T00:07:00.282Z,resultado_entregue
T-034,2026-08-15T03:53:05.751Z,em_revisao
T-034,2026-08-16T13:31:23.087Z,em_conformidade
T-034,2026-08-17T00:51:01.194Z,concluida
T-035,2026-08-14T22:51:58.368Z,
T-035,2026-08-14T23:48:57.027Z,contexto_pendente
T-035,2026-08-14T23:58:03.686Z,montando_contexto
T-035,2026-08-14T23:58:34.685Z,contexto_pronto
T-035,2026-08-15T05:05:38.587Z,reivindicada
T-035,2026-08-15T05:12:02.159Z,executando
T-035,2026-08-15T05:12:12.533Z,resultado_entregue
T-035,2026-08-15T05:25:29.893Z,em_revisao
T-035,2026-08-15T05:32:59.072Z,em_conformidade
T-035,2026-08-15T05:52:46.128Z,concluida
T-036,2026-08-14T22:51:58.472Z,
T-036,2026-08-15T00:53:09.315Z,contexto_pendente
T-036,2026-08-15T00:53:09.424Z,montando_contexto
T-036,2026-08-15T03:55:21.975Z,contexto_pronto
T-036,2026-08-15T07:05:39.026Z,reivindicada
T-036,2026-08-15T07:06:50.407Z,executando
T-036,2026-08-15T07:09:58.732Z,resultado_entregue
T-036,2026-08-15T07:25:30.770Z,em_revisao
T-036,2026-08-15T07:34:18.767Z,em_conformidade
T-036,2026-08-15T07:54:30.416Z,concluida
T-037,2026-08-14T22:51:58.571Z,
T-037,2026-08-15T03:59:15.999Z,contexto_pendente
T-037,2026-08-15T03:59:16.109Z,montando_contexto
T-037,2026-08-15T04:01:29.646Z,contexto_pronto
T-037,2026-08-15T09:05:40.669Z,reivindicada
T-037,2026-08-15T09:07:35.268Z,executando
T-037,2026-08-15T09:12:21.566Z,resultado_entregue
T-037,2026-08-15T09:25:33.801Z,em_revisao
T-037,2026-08-15T09:38:05.879Z,em_conformidade
T-037,2026-08-15T11:53:11.007Z,concluida
T-038,2026-08-14T22:51:58.672Z,
T-038,2026-08-15T04:05:27.003Z,contexto_pendente
T-038,2026-08-15T04:05:27.109Z,montando_contexto
T-038,2026-08-15T04:07:12.177Z,contexto_pronto
T-038,2026-08-15T11:05:59.282Z,reivindicada
T-038,2026-08-15T11:08:53.480Z,executando
T-038,2026-08-15T11:17:57.188Z,resultado_entregue
T-038,2026-08-15T11:25:33.594Z,em_revisao
T-038,2026-08-15T21:54:27.191Z,cancelada
T-039,2026-08-14T22:51:58.785Z,
T-039,2026-08-15T04:08:49.330Z,contexto_pendente
T-039,2026-08-15T04:08:49.451Z,montando_contexto
T-039,2026-08-15T04:10:33.933Z,contexto_pronto
T-039,2026-08-15T13:05:44.782Z,reivindicada
T-039,2026-08-15T13:07:34.647Z,executando
T-039,2026-08-15T13:17:02.069Z,resultado_entregue
T-039,2026-08-15T13:25:34.993Z,em_revisao
T-039,2026-08-15T13:33:50.134Z,em_conformidade
T-039,2026-08-15T13:52:37.648Z,concluida
T-040,2026-08-14T22:51:58.899Z,
T-040,2026-08-15T04:11:20.497Z,contexto_pendente
T-040,2026-08-15T04:11:20.620Z,montando_contexto
T-040,2026-08-15T04:13:23.616Z,contexto_pronto
T-040,2026-08-15T15:05:46.377Z,reivindicada
T-040,2026-08-15T15:11:22.892Z,executando
T-040,2026-08-15T15:14:53.700Z,resultado_entregue
T-040,2026-08-15T15:25:34.881Z,em_revisao
T-040,2026-08-16T01:41:52.225Z,em_conformidade
T-040,2026-08-16T01:50:17.367Z,resultado_entregue
T-040,2026-08-16T13:27:24.652Z,em_revisao
T-040,2026-08-16T13:32:13.355Z,bloqueada
T-040,2026-08-19T12:10:00.155Z,contexto_pendente
T-040,2026-08-24T18:24:06.844Z,montando_contexto
T-040,2026-08-24T18:25:55.811Z,bloqueada
T-040,2026-08-25T04:00:31.389Z,contexto_pendente
T-040,2026-08-25T04:00:44.463Z,montando_contexto
T-040,2026-08-25T04:02:40.775Z,contexto_pronto
T-040,2026-08-25T21:42:44.586Z,reivindicada
T-040,2026-08-25T21:47:51.240Z,executando
T-040,2026-08-25T21:48:17.319Z,resultado_entregue
T-040,2026-08-26T04:33:06.651Z,em_revisao
T-040,2026-08-26T04:39:42.197Z,em_conformidade
T-041,2026-08-14T22:51:59.003Z,
T-041,2026-08-15T04:15:17.253Z,contexto_pendente
T-041,2026-08-15T04:15:17.363Z,montando_contexto
T-041,2026-08-15T04:17:28.858Z,contexto_pronto
T-041,2026-08-15T17:05:46.869Z,reivindicada
T-041,2026-08-15T17:07:33.637Z,executando
T-041,2026-08-15T17:17:46.394Z,resultado_entregue
T-041,2026-08-15T17:25:36.675Z,em_revisao
T-041,2026-08-15T17:38:53.910Z,em_conformidade
T-041,2026-08-15T17:55:31.333Z,concluida
T-042,2026-08-15T16:38:07.459Z,
T-042,2026-08-16T01:05:33.084Z,contexto_pendente
T-042,2026-08-16T01:13:18.617Z,montando_contexto
T-042,2026-08-16T01:13:55.281Z,contexto_pronto
T-042,2026-08-16T19:19:35.029Z,reivindicada
T-042,2026-08-16T19:27:09.422Z,executando
T-042,2026-08-16T19:27:16.793Z,resultado_entregue
T-042,2026-08-16T21:08:25.524Z,em_revisao
T-042,2026-08-16T21:18:23.365Z,em_conformidade
T-042,2026-08-17T00:42:12.535Z,concluida
T-043,2026-08-15T16:38:07.495Z,
T-043,2026-08-16T03:05:12.306Z,contexto_pendente
T-043,2026-08-16T03:09:07.824Z,montando_contexto
T-043,2026-08-16T03:19:19.560Z,contexto_pronto
T-043,2026-08-16T19:48:08.613Z,reivindicada
T-043,2026-08-16T20:07:59.483Z,executando
T-043,2026-08-16T20:08:08.428Z,resultado_entregue
T-043,2026-08-16T21:25:41.733Z,em_revisao
T-043,2026-08-16T21:40:55.604Z,em_conformidade
T-043,2026-08-17T00:47:21.194Z,concluida
T-044,2026-08-15T16:38:07.540Z,
T-044,2026-08-16T13:27:21.667Z,contexto_pendente
T-044,2026-08-16T13:38:39.832Z,montando_contexto
T-044,2026-08-16T13:47:34.435Z,contexto_pronto
T-044,2026-08-16T21:48:10.242Z,reivindicada
T-044,2026-08-16T22:00:29.970Z,executando
T-044,2026-08-16T22:00:37.433Z,resultado_entregue
T-044,2026-08-16T23:29:26.433Z,em_revisao
T-044,2026-08-16T23:43:05.975Z,em_conformidade
T-044,2026-08-17T00:48:43.522Z,concluida
T-045,2026-08-15T16:38:07.582Z,
T-045,2026-08-16T19:01:42.379Z,contexto_pendente
T-045,2026-08-16T19:07:26.994Z,montando_contexto
T-045,2026-08-16T19:11:38.509Z,contexto_pronto
T-045,2026-08-16T23:48:15.830Z,reivindicada
T-045,2026-08-16T23:59:18.092Z,executando
T-045,2026-08-16T23:59:29.702Z,resultado_entregue
T-045,2026-08-17T00:32:38.173Z,em_revisao
T-045,2026-08-17T01:06:35.143Z,em_conformidade
T-045,2026-08-17T01:28:13.955Z,resultado_entregue
T-045,2026-08-17T03:04:58.365Z,em_revisao
T-045,2026-08-17T03:07:11.098Z,bloqueada
T-045,2026-08-19T12:10:00.195Z,contexto_pendente
T-045,2026-08-20T03:48:52.596Z,montando_contexto
T-045,2026-08-20T04:15:13.285Z,contexto_pronto
T-045,2026-08-20T04:25:24.103Z,reivindicada
T-045,2026-08-20T04:33:39.769Z,executando
T-045,2026-08-20T04:33:49.290Z,resultado_entregue
T-045,2026-08-20T04:52:44.440Z,em_revisao
T-045,2026-08-20T04:54:27.337Z,em_conformidade
T-045,2026-08-25T03:54:05.021Z,concluida
T-046,2026-08-15T16:38:07.613Z,
T-046,2026-08-17T01:48:36.059Z,contexto_pendente
T-046,2026-08-19T01:25:12.478Z,montando_contexto
T-046,2026-08-19T01:32:50.980Z,contexto_pronto
T-046,2026-08-19T01:48:38.858Z,reivindicada
T-046,2026-08-19T01:56:01.431Z,executando
T-046,2026-08-19T01:56:09.621Z,resultado_entregue
T-046,2026-08-19T03:06:49.194Z,em_revisao
T-046,2026-08-19T03:15:03.491Z,em_conformidade
T-046,2026-08-19T13:28:02.747Z,resultado_entregue
T-046,2026-08-19T15:25:18.197Z,em_revisao
T-046,2026-08-19T15:31:18.771Z,bloqueada
T-046,2026-08-19T23:21:55.120Z,contexto_pendente
T-046,2026-08-20T05:25:27.320Z,montando_contexto
T-046,2026-08-20T05:33:35.528Z,contexto_pronto
T-046,2026-08-20T06:05:35.028Z,reivindicada
T-046,2026-08-20T06:09:35.129Z,executando
T-046,2026-08-20T06:09:48.086Z,resultado_entregue
T-046,2026-08-20T06:25:25.762Z,em_revisao
T-046,2026-08-20T06:58:30.795Z,em_conformidade
T-046,2026-08-24T16:42:11.146Z,concluida
T-047,2026-08-15T16:38:07.648Z,
T-047,2026-08-17T01:49:02.901Z,contexto_pendente
T-047,2026-08-17T01:51:18.365Z,montando_contexto
T-047,2026-08-17T01:55:26.790Z,bloqueada
T-047,2026-08-18T15:29:31.533Z,contexto_pendente
T-047,2026-08-19T23:48:51.025Z,montando_contexto
T-047,2026-08-19T23:54:16.515Z,contexto_pronto
T-047,2026-08-20T01:01:15.458Z,reivindicada
T-047,2026-08-20T01:10:13.169Z,executando
T-047,2026-08-20T01:10:22.820Z,resultado_entregue
T-047,2026-08-20T01:32:15.993Z,em_revisao
T-047,2026-08-20T01:39:44.756Z,em_conformidade
T-047,2026-08-20T01:52:50.166Z,concluida
T-048,2026-08-15T16:38:07.678Z,
T-048,2026-08-17T03:24:45.433Z,contexto_pendente
T-048,2026-08-17T03:27:06.576Z,montando_contexto
T-048,2026-08-17T21:53:47.599Z,bloqueada
T-048,2026-08-18T15:29:31.650Z,contexto_pendente
T-048,2026-08-20T01:01:55.815Z,montando_contexto
T-048,2026-08-25T03:59:53.035Z,contexto_pronto
T-048,2026-08-25T10:05:13.011Z,reivindicada
T-048,2026-08-25T10:15:47.381Z,executando
T-048,2026-08-25T10:15:57.682Z,resultado_entregue
T-048,2026-08-25T10:30:57.310Z,em_revisao
T-048,2026-08-25T11:25:50.178Z,em_conformidade
T-048,2026-08-25T17:51:47.738Z,devolvida
T-048,2026-08-25T18:05:19.067Z,reivindicada
T-048,2026-08-25T18:09:36.484Z,executando
T-048,2026-08-25T18:09:51.994Z,resultado_entregue
T-048,2026-08-25T18:25:08.058Z,em_revisao
T-048,2026-08-25T18:31:06.002Z,em_conformidade
T-048,2026-08-25T18:50:41.660Z,concluida
T-049,2026-08-15T16:38:07.710Z,
T-049,2026-08-17T21:50:47.403Z,contexto_pendente
T-049,2026-08-19T03:49:23.459Z,montando_contexto
T-049,2026-08-19T04:03:19.005Z,contexto_pronto
T-049,2026-08-19T11:39:09.517Z,reivindicada
T-049,2026-08-19T11:49:00.781Z,executando
T-049,2026-08-19T11:49:08.658Z,resultado_entregue
T-049,2026-08-19T12:05:15.286Z,em_revisao
T-049,2026-08-19T12:13:22.382Z,bloqueada
T-049,2026-08-21T03:13:16.941Z,contexto_pendente
T-049,2026-08-25T03:28:27.909Z,montando_contexto
T-049,2026-08-25T03:29:28.697Z,contexto_pronto
T-049,2026-08-25T09:25:02.199Z,reivindicada
T-049,2026-08-25T09:29:34.638Z,bloqueada
T-050,2026-08-15T16:40:11.655Z,
T-050,2026-08-15T21:05:11.837Z,contexto_pendente
T-050,2026-08-15T21:22:28.934Z,montando_contexto
T-050,2026-08-15T21:22:59.627Z,contexto_pronto
T-050,2026-08-16T13:49:07.217Z,reivindicada
T-050,2026-08-16T14:02:49.078Z,executando
T-050,2026-08-16T14:03:00.556Z,resultado_entregue
T-050,2026-08-16T15:08:26.111Z,em_revisao
T-050,2026-08-16T15:21:25.843Z,em_conformidade
T-050,2026-08-16T19:17:01.955Z,resultado_entregue
T-050,2026-08-16T19:24:42.206Z,em_revisao
T-050,2026-08-16T19:27:08.111Z,bloqueada
T-050,2026-08-19T12:10:00.231Z,contexto_pendente
T-050,2026-08-20T01:02:27.589Z,montando_contexto
T-050,2026-08-20T01:08:13.661Z,bloqueada
T-050,2026-08-21T18:18:50.540Z,contexto_pendente
T-050,2026-08-25T03:37:39.456Z,montando_contexto
T-050,2026-08-25T03:40:08.552Z,contexto_pronto
T-050,2026-08-25T05:24:59.838Z,reivindicada
T-050,2026-08-25T05:33:46.059Z,executando
T-050,2026-08-25T05:33:53.445Z,resultado_entregue
T-050,2026-08-25T05:48:28.334Z,em_revisao
T-050,2026-08-25T06:17:02.581Z,em_conformidade
T-051,2026-08-15T21:54:11.831Z,
T-051,2026-08-18T07:25:01.749Z,contexto_pendente
T-051,2026-08-18T07:37:45.278Z,montando_contexto
T-051,2026-08-18T07:40:15.987Z,contexto_pronto
T-051,2026-08-18T07:48:29.074Z,reivindicada
T-051,2026-08-18T07:50:15.902Z,executando
T-051,2026-08-18T07:57:34.385Z,resultado_entregue
T-051,2026-08-18T09:05:11.150Z,em_revisao
T-051,2026-08-18T09:16:20.252Z,em_conformidade
T-051,2026-08-18T09:29:46.657Z,concluida
T-052,2026-08-16T13:35:58.566Z,
T-052,2026-08-17T22:39:27.595Z,contexto_pendente
T-052,2026-08-19T11:48:45.195Z,montando_contexto
T-052,2026-08-19T11:54:33.255Z,bloqueada
T-052,2026-08-19T12:09:11.644Z,contexto_pendente
T-052,2026-08-19T13:05:26.108Z,montando_contexto
T-052,2026-08-19T13:18:15.574Z,contexto_pronto
T-052,2026-08-19T13:48:46.596Z,reivindicada
T-052,2026-08-19T13:59:13.859Z,executando
T-052,2026-08-19T13:59:26.314Z,resultado_entregue
T-052,2026-08-19T15:06:25.313Z,em_revisao
T-052,2026-08-19T15:20:21.913Z,bloqueada
T-052,2026-08-21T03:13:43.701Z,contexto_pendente
T-052,2026-08-21T10:58:26.309Z,montando_contexto
T-052,2026-08-21T11:26:09.497Z,contexto_pronto
T-052,2026-08-21T12:25:29.848Z,reivindicada
T-052,2026-08-21T12:36:54.243Z,executando
T-052,2026-08-21T12:37:13.204Z,resultado_entregue
T-052,2026-08-21T12:57:14.826Z,em_revisao
T-052,2026-08-21T13:02:12.981Z,bloqueada
T-052,2026-08-25T04:03:30.148Z,contexto_pendente
T-052,2026-08-25T04:03:45.830Z,montando_contexto
T-052,2026-08-25T04:04:34.990Z,contexto_pronto
T-052,2026-08-25T07:05:10.957Z,reivindicada
T-052,2026-08-25T07:07:39.707Z,executando
T-052,2026-08-25T07:07:47.608Z,resultado_entregue
T-052,2026-08-25T07:25:02.583Z,em_revisao
T-052,2026-08-25T07:34:35.472Z,em_conformidade
T-052,2026-08-25T13:55:32.976Z,devolvida
T-052,2026-08-25T14:05:13.901Z,reivindicada
T-052,2026-08-25T14:11:26.982Z,executando
T-052,2026-08-25T14:11:51.825Z,resultado_entregue
T-052,2026-08-25T14:30:11.221Z,em_revisao
T-052,2026-08-25T14:31:01.498Z,em_conformidade
T-052,2026-08-25T16:52:30.522Z,concluida
T-053,2026-08-16T15:06:36.122Z,
T-053,2026-08-17T23:49:03.967Z,contexto_pendente
T-053,2026-08-20T03:15:03.762Z,montando_contexto
T-053,2026-08-20T03:33:34.655Z,contexto_pronto
T-053,2026-08-20T03:34:15.480Z,reivindicada
T-053,2026-08-20T04:18:35.817Z,executando
T-053,2026-08-20T04:18:52.014Z,resultado_entregue
T-053,2026-08-20T04:29:35.949Z,em_revisao
T-053,2026-08-20T05:07:23.123Z,em_conformidade
T-053,2026-08-25T03:54:43.345Z,devolvida
T-053,2026-08-25T04:24:59.811Z,reivindicada
T-053,2026-08-25T04:30:09.931Z,executando
T-053,2026-08-25T04:30:24.241Z,resultado_entregue
T-053,2026-08-25T04:50:27.417Z,em_revisao
T-053,2026-08-25T04:50:52.931Z,em_conformidade
T-054,2026-08-16T19:32:14.013Z,
T-054,2026-08-17T22:39:51.457Z,contexto_pendente
T-054,2026-08-17T22:48:14.420Z,montando_contexto
T-054,2026-08-17T22:54:50.573Z,contexto_pronto
T-054,2026-08-17T23:05:54.416Z,reivindicada
T-054,2026-08-18T01:07:09.704Z,executando
T-054,2026-08-18T01:33:20.958Z,resultado_entregue
T-054,2026-08-18T01:58:50.907Z,em_revisao
T-054,2026-08-18T03:27:18.437Z,em_conformidade
T-054,2026-08-18T05:29:34.147Z,concluida
T-055,2026-08-16T19:32:14.045Z,
T-055,2026-08-18T21:25:35.885Z,contexto_pendente
T-055,2026-08-18T21:26:58.468Z,montando_contexto
T-055,2026-08-18T21:33:47.771Z,contexto_pronto
T-055,2026-08-18T21:49:04.109Z,reivindicada
T-055,2026-08-18T21:59:51.071Z,executando
T-055,2026-08-18T21:59:59.106Z,resultado_entregue
T-055,2026-08-18T22:20:59.870Z,em_revisao
T-055,2026-08-18T23:08:55.284Z,bloqueada
T-055,2026-08-19T12:10:00.265Z,contexto_pendente
T-055,2026-08-25T03:41:13.193Z,montando_contexto
T-055,2026-08-25T03:42:14.326Z,contexto_pronto
T-055,2026-08-25T22:25:09.134Z,reivindicada
T-055,2026-08-25T22:40:56.284Z,executando
T-055,2026-08-25T22:41:19.070Z,resultado_entregue
T-055,2026-08-26T04:05:27.130Z,em_revisao
T-055,2026-08-26T05:13:11.506Z,em_conformidade
T-056,2026-08-16T21:25:36.162Z,
T-056,2026-08-17T23:49:36.093Z,contexto_pendente
T-056,2026-08-17T23:55:25.772Z,montando_contexto
T-056,2026-08-18T00:04:09.919Z,contexto_pronto
T-056,2026-08-18T01:25:37.330Z,reivindicada
T-056,2026-08-18T01:33:45.518Z,executando
T-056,2026-08-18T01:33:53.193Z,resultado_entregue
T-056,2026-08-18T03:07:46.677Z,em_revisao
T-056,2026-08-18T03:17:56.701Z,em_conformidade
T-056,2026-08-18T03:52:57.121Z,resultado_entregue
T-056,2026-08-18T05:05:10.063Z,em_revisao
T-056,2026-08-18T05:06:28.706Z,em_conformidade
T-056,2026-08-18T05:55:19.836Z,resultado_entregue
T-056,2026-08-18T05:55:36.515Z,bloqueada
T-056,2026-08-19T12:10:00.299Z,contexto_pendente
T-056,2026-08-24T19:40:48.765Z,montando_contexto
T-056,2026-08-24T19:54:23.675Z,contexto_pronto
T-056,2026-08-24T19:55:09.745Z,reivindicada
T-056,2026-08-24T19:56:00.949Z,executando
T-056,2026-08-24T19:57:56.371Z,resultado_entregue
T-056,2026-08-24T19:58:29.331Z,em_revisao
T-056,2026-08-24T19:59:54.241Z,em_conformidade
T-056,2026-08-24T20:01:43.233Z,concluida
T-057,2026-08-17T00:19:34.417Z,
T-057,2026-08-17T23:25:39.397Z,contexto_pendente
T-057,2026-08-17T23:28:36.657Z,montando_contexto
T-057,2026-08-17T23:31:33.323Z,bloqueada
T-057,2026-08-18T15:29:31.377Z,contexto_pendente
T-057,2026-08-19T15:48:45.371Z,montando_contexto
T-057,2026-08-19T15:52:26.963Z,contexto_pronto
T-057,2026-08-19T17:05:50.422Z,reivindicada
T-057,2026-08-19T17:15:05.213Z,executando
T-057,2026-08-19T17:15:30.719Z,resultado_entregue
T-057,2026-08-19T17:30:38.284Z,em_revisao
T-057,2026-08-19T17:37:33.859Z,em_conformidade
T-057,2026-08-19T17:54:26.609Z,concluida
T-058,2026-08-17T00:26:15.375Z,
T-058,2026-08-18T07:05:10.135Z,contexto_pendente
T-058,2026-08-18T07:10:50.247Z,montando_contexto
T-058,2026-08-18T07:12:01.918Z,bloqueada
T-058,2026-08-19T12:10:29.650Z,cancelada
T-059,2026-08-18T01:58:30.162Z,
T-059,2026-08-18T09:48:33.687Z,contexto_pendente
T-059,2026-08-20T08:49:29.211Z,montando_contexto
T-059,2026-08-20T09:06:31.339Z,contexto_pronto
T-059,2026-08-20T11:25:28.444Z,reivindicada
T-059,2026-08-20T11:37:50.911Z,executando
T-059,2026-08-20T11:38:10.592Z,resultado_entregue
T-059,2026-08-20T12:00:44.781Z,em_revisao
T-059,2026-08-20T12:06:39.113Z,em_conformidade
T-059,2026-08-24T16:49:19.811Z,devolvida
T-059,2026-08-24T16:49:58.231Z,reivindicada
T-059,2026-08-24T16:52:13.711Z,executando
T-059,2026-08-24T16:54:11.138Z,resultado_entregue
T-059,2026-08-24T16:54:48.074Z,em_revisao
T-059,2026-08-24T16:55:34.361Z,em_conformidade
T-059,2026-08-25T03:55:39.954Z,devolvida
T-059,2026-08-25T04:48:26.966Z,reivindicada
T-059,2026-08-25T06:28:19.007Z,executando
T-059,2026-08-25T06:28:32.485Z,resultado_entregue
T-059,2026-08-25T06:48:28.563Z,em_revisao
T-059,2026-08-25T06:51:46.194Z,em_conformidade
T-060,2026-08-18T01:58:30.189Z,
T-060,2026-08-18T09:48:58.461Z,contexto_pendente
T-060,2026-08-18T09:58:54.202Z,montando_contexto
T-060,2026-08-18T10:00:04.617Z,contexto_pronto
T-060,2026-08-18T11:05:10.167Z,reivindicada
T-060,2026-08-18T11:14:57.018Z,executando
T-060,2026-08-18T11:15:07.420Z,resultado_entregue
T-060,2026-08-18T11:29:47.405Z,em_revisao
T-060,2026-08-18T11:39:09.717Z,em_conformidade
T-060,2026-08-18T11:51:54.654Z,concluida
T-061,2026-08-18T03:06:38.106Z,
T-061,2026-08-18T13:05:15.168Z,contexto_pendente
T-061,2026-08-20T14:48:58.828Z,montando_contexto
T-061,2026-08-20T14:57:17.102Z,contexto_pronto
T-061,2026-08-20T16:05:40.274Z,reivindicada
T-061,2026-08-20T18:23:02.907Z,executando
T-061,2026-08-20T18:23:15.808Z,resultado_entregue
T-061,2026-08-20T18:36:19.106Z,em_revisao
T-061,2026-08-20T18:52:12.924Z,em_conformidade
T-061,2026-08-24T17:03:43.176Z,falhou
T-062,2026-08-18T11:29:35.344Z,
T-062,2026-08-18T13:05:52.431Z,contexto_pendente
T-062,2026-08-18T13:09:25.622Z,montando_contexto
T-062,2026-08-18T13:13:38.410Z,contexto_pronto
T-062,2026-08-18T13:25:06.553Z,reivindicada
T-062,2026-08-18T13:33:45.753Z,executando
T-062,2026-08-18T13:33:53.806Z,resultado_entregue
T-062,2026-08-18T13:50:37.159Z,em_revisao
T-062,2026-08-18T14:01:24.482Z,em_conformidade
T-062,2026-08-18T15:08:53.785Z,resultado_entregue
T-062,2026-08-18T15:15:08.293Z,em_revisao
T-062,2026-08-18T15:21:23.886Z,bloqueada
T-062,2026-08-19T12:10:00.335Z,contexto_pendente
T-062,2026-08-24T20:02:43.693Z,montando_contexto
T-062,2026-08-24T20:06:35.746Z,contexto_pronto
T-062,2026-08-24T20:07:08.548Z,reivindicada
T-062,2026-08-24T20:08:05.271Z,executando
T-062,2026-08-24T20:10:00.889Z,resultado_entregue
T-062,2026-08-24T20:10:32.750Z,em_revisao
T-062,2026-08-24T20:11:34.755Z,em_conformidade
T-062,2026-08-24T20:14:03.539Z,concluida
T-063,2026-08-18T11:29:35.365Z,
T-063,2026-08-18T15:25:06.434Z,contexto_pendente
T-063,2026-08-18T15:32:45.424Z,montando_contexto
T-063,2026-08-18T15:38:41.976Z,contexto_pronto
T-063,2026-08-18T15:48:39.987Z,reivindicada
T-063,2026-08-18T18:24:11.519Z,executando
T-063,2026-08-18T18:24:19.644Z,resultado_entregue
T-063,2026-08-18T19:10:31.354Z,em_revisao
T-063,2026-08-18T19:17:48.255Z,em_conformidade
T-063,2026-08-18T19:32:21.063Z,concluida
T-064,2026-08-18T13:50:32.339Z,
T-064,2026-08-18T19:49:05.659Z,contexto_pendente
T-064,2026-08-20T16:49:21.592Z,montando_contexto
T-064,2026-08-20T17:04:09.138Z,contexto_pronto
T-064,2026-08-20T17:05:39.227Z,reivindicada
T-064,2026-08-20T17:18:04.978Z,executando
T-064,2026-08-20T17:18:14.637Z,resultado_entregue
T-064,2026-08-20T17:37:46.548Z,em_revisao
T-064,2026-08-20T17:50:10.362Z,em_conformidade
T-064,2026-08-24T16:58:09.537Z,devolvida
T-064,2026-08-24T16:58:51.319Z,reivindicada
T-064,2026-08-24T16:59:14.882Z,executando
T-064,2026-08-24T17:00:02.858Z,resultado_entregue
T-064,2026-08-24T17:00:42.297Z,em_revisao
T-064,2026-08-24T17:01:41.984Z,em_conformidade
T-064,2026-08-24T17:40:54.254Z,concluida
T-065,2026-08-18T19:07:01.455Z,
T-065,2026-08-18T19:49:35.655Z,contexto_pendente
T-065,2026-08-18T19:56:59.231Z,montando_contexto
T-065,2026-08-18T20:09:52.427Z,contexto_pronto
T-065,2026-08-18T21:05:45.051Z,reivindicada
T-065,2026-08-18T21:52:30.368Z,executando
T-065,2026-08-18T21:52:37.960Z,resultado_entregue
T-065,2026-08-18T22:53:01.748Z,em_revisao
T-065,2026-08-18T23:00:49.328Z,em_conformidade
T-065,2026-08-19T00:02:34.291Z,concluida
T-066,2026-08-18T22:20:29.352Z,
T-066,2026-08-18T23:25:40.584Z,contexto_pendente
T-066,2026-08-20T22:06:19.606Z,montando_contexto
T-066,2026-08-20T22:24:52.547Z,contexto_pronto
T-066,2026-08-20T22:38:05.731Z,reivindicada
T-066,2026-08-20T22:46:55.450Z,executando
T-066,2026-08-20T22:53:26.772Z,resultado_entregue
T-066,2026-08-20T23:14:40.053Z,em_revisao
T-066,2026-08-21T00:52:11.028Z,bloqueada
T-066,2026-08-21T03:13:43.869Z,contexto_pendente
T-066,2026-08-25T03:35:14.379Z,montando_contexto
T-066,2026-08-25T03:36:14.306Z,contexto_pronto
T-066,2026-08-25T15:05:14.733Z,reivindicada
T-066,2026-08-25T15:16:42.149Z,executando
T-066,2026-08-25T15:16:51.077Z,resultado_entregue
T-066,2026-08-25T15:25:06.559Z,em_revisao
T-066,2026-08-25T15:32:24.670Z,bloqueada
T-067,2026-08-18T22:50:18.243Z,
T-067,2026-08-18T23:26:04.436Z,contexto_pendente
T-067,2026-08-18T23:29:46.318Z,montando_contexto
T-067,2026-08-18T23:39:33.873Z,contexto_pronto
T-067,2026-08-19T01:05:36.978Z,reivindicada
T-067,2026-08-19T03:08:14.832Z,executando
T-067,2026-08-19T03:08:24.054Z,resultado_entregue
T-067,2026-08-19T03:28:44.400Z,em_revisao
T-067,2026-08-19T03:41:56.624Z,bloqueada
T-067,2026-08-19T12:10:00.379Z,contexto_pendente
T-067,2026-08-24T20:14:52.277Z,montando_contexto
T-067,2026-08-24T20:16:35.142Z,contexto_pronto
T-067,2026-08-24T20:17:08.333Z,reivindicada
T-067,2026-08-24T20:19:12.183Z,executando
T-067,2026-08-24T20:20:25.269Z,resultado_entregue
T-067,2026-08-24T20:20:58.395Z,em_revisao
T-067,2026-08-24T20:24:49.036Z,bloqueada
T-067,2026-08-24T20:55:20.236Z,contexto_pendente
T-067,2026-08-24T20:56:22.768Z,montando_contexto
T-067,2026-08-24T20:57:52.938Z,contexto_pronto
T-067,2026-08-24T20:59:19.983Z,reivindicada
T-067,2026-08-24T20:59:27.119Z,executando
T-067,2026-08-24T21:00:35.262Z,resultado_entregue
T-067,2026-08-24T21:03:12.454Z,em_revisao
T-067,2026-08-24T21:04:20.891Z,em_conformidade
T-067,2026-08-24T21:08:54.273Z,concluida
T-068,2026-08-19T03:26:38.600Z,
T-068,2026-08-19T03:48:40.337Z,contexto_pendente
T-068,2026-08-21T14:25:58.868Z,montando_contexto
T-068,2026-08-21T14:51:23.789Z,contexto_pronto
T-068,2026-08-21T18:05:43.103Z,reivindicada
T-068,2026-08-21T22:08:12.601Z,executando
T-068,2026-08-21T22:08:23.125Z,resultado_entregue
T-068,2026-08-21T22:35:42.340Z,em_revisao
T-068,2026-08-21T22:49:56.118Z,em_conformidade
T-068,2026-08-24T17:25:54.569Z,devolvida
T-068,2026-08-24T17:26:37.161Z,reivindicada
T-068,2026-08-24T17:27:13.002Z,executando
T-068,2026-08-24T17:27:13.891Z,resultado_entregue
T-068,2026-08-24T17:27:50.236Z,em_revisao
T-068,2026-08-24T17:28:16.953Z,em_conformidade
T-068,2026-08-24T17:35:10.754Z,devolvida
T-068,2026-08-24T17:36:00.416Z,reivindicada
T-068,2026-08-24T17:36:48.169Z,executando
T-068,2026-08-24T17:36:48.969Z,resultado_entregue
T-068,2026-08-24T17:37:22.496Z,em_revisao
T-068,2026-08-24T17:38:06.869Z,em_conformidade
T-068,2026-08-25T03:56:00.444Z,concluida
T-069,2026-08-19T17:29:57.774Z,
T-069,2026-08-19T19:05:28.227Z,contexto_pendente
T-069,2026-08-19T19:07:36.000Z,montando_contexto
T-069,2026-08-19T19:15:51.790Z,contexto_pronto
T-069,2026-08-19T19:25:23.026Z,reivindicada
T-069,2026-08-19T19:38:29.046Z,executando
T-069,2026-08-19T19:38:39.145Z,resultado_entregue
T-069,2026-08-19T19:57:20.504Z,em_revisao
T-069,2026-08-19T21:07:36.674Z,em_conformidade
T-069,2026-08-19T23:16:24.653Z,concluida
T-070,2026-08-19T17:29:57.787Z,
T-070,2026-08-19T21:25:19.330Z,contexto_pendente
T-070,2026-08-19T21:31:14.453Z,montando_contexto
T-070,2026-08-19T21:31:46.816Z,contexto_pronto
T-070,2026-08-19T21:48:48.286Z,reivindicada
T-070,2026-08-19T22:03:04.134Z,executando
T-070,2026-08-19T22:03:10.454Z,resultado_entregue
T-070,2026-08-19T22:56:13.275Z,em_revisao
T-070,2026-08-19T23:09:04.852Z,em_conformidade
T-070,2026-08-19T23:32:03.206Z,concluida
T-071,2026-08-19T22:55:14.036Z,
T-071,2026-08-19T23:21:11.625Z,contexto_pendente
T-071,2026-08-24T20:24:59.630Z,montando_contexto
T-071,2026-08-24T20:36:13.514Z,contexto_pronto
T-071,2026-08-24T20:48:25.805Z,reivindicada
T-071,2026-08-24T20:51:29.047Z,executando
T-071,2026-08-24T20:55:32.913Z,resultado_entregue
T-071,2026-08-24T21:27:13.787Z,em_revisao
T-071,2026-08-24T21:35:09.035Z,falhou
T-072,2026-08-20T01:32:09.409Z,
T-072,2026-08-20T02:05:35.280Z,contexto_pendente
T-072,2026-08-24T21:48:27.242Z,montando_contexto
T-072,2026-08-24T21:55:31.847Z,contexto_pronto
T-072,2026-08-24T22:05:07.877Z,reivindicada
T-072,2026-08-24T22:22:13.320Z,executando
T-072,2026-08-24T22:22:23.421Z,resultado_entregue
T-072,2026-08-24T22:53:33.989Z,em_revisao
T-072,2026-08-25T00:27:41.965Z,bloqueada
T-072,2026-08-25T04:06:01.346Z,contexto_pendente
T-072,2026-08-25T04:06:22.141Z,montando_contexto
T-072,2026-08-25T04:08:27.367Z,contexto_pronto
T-072,2026-08-25T17:07:03.305Z,reivindicada
T-072,2026-08-25T17:11:57.231Z,bloqueada
T-073,2026-08-20T01:32:09.458Z,
T-073,2026-08-20T02:06:12.217Z,contexto_pendente
T-073,2026-08-20T02:08:04.950Z,montando_contexto
T-073,2026-08-20T02:20:27.227Z,contexto_pronto
T-073,2026-08-20T02:25:26.252Z,reivindicada
T-073,2026-08-20T02:38:00.305Z,executando
T-073,2026-08-20T02:38:10.295Z,resultado_entregue
T-073,2026-08-20T02:55:46.649Z,em_revisao
T-073,2026-08-20T03:07:59.273Z,em_conformidade
T-073,2026-08-24T16:33:28.637Z,concluida
T-074,2026-08-20T04:25:47.996Z,
T-074,2026-08-20T04:43:10.282Z,contexto_pendente
T-074,2026-08-25T01:05:07.144Z,montando_contexto
T-074,2026-08-25T01:10:58.254Z,bloqueada
T-074,2026-08-25T04:09:01.402Z,contexto_pendente
T-074,2026-08-25T04:09:01.504Z,montando_contexto
T-074,2026-08-25T04:09:01.600Z,bloqueada
T-074,2026-08-25T16:34:17.676Z,contexto_pendente
T-074,2026-08-25T22:05:18.350Z,montando_contexto
T-074,2026-08-25T22:10:03.883Z,bloqueada
T-074,2026-08-25T22:33:00.322Z,contexto_pendente
T-074,2026-08-26T13:05:47.556Z,montando_contexto
T-074,2026-08-26T13:14:12.908Z,contexto_pronto
T-074,2026-08-26T13:14:22.173Z,reivindicada
T-074,2026-08-26T13:26:52.503Z,executando
T-074,2026-08-26T13:27:06.310Z,resultado_entregue
T-074,2026-08-26T13:53:38.640Z,em_revisao
T-075,2026-08-20T04:25:48.019Z,
T-075,2026-08-20T04:43:34.718Z,contexto_pendente
T-075,2026-08-20T04:52:45.237Z,montando_contexto
T-075,2026-08-20T05:02:12.985Z,contexto_pronto
T-075,2026-08-20T07:05:33.359Z,reivindicada
T-075,2026-08-20T07:15:55.297Z,executando
T-075,2026-08-20T07:16:08.603Z,resultado_entregue
T-075,2026-08-20T07:33:18.071Z,em_revisao
T-075,2026-08-20T07:40:25.036Z,em_conformidade
T-075,2026-08-20T07:55:30.640Z,concluida
T-076,2026-08-20T07:31:29.631Z,
T-076,2026-08-20T08:05:35.712Z,contexto_pendente
T-076,2026-08-20T08:11:44.603Z,montando_contexto
T-076,2026-08-20T08:19:33.420Z,contexto_pronto
T-076,2026-08-20T08:25:26.600Z,reivindicada
T-076,2026-08-20T09:32:04.721Z,executando
T-076,2026-08-20T09:36:14.318Z,resultado_entregue
T-076,2026-08-20T09:55:58.731Z,em_revisao
T-076,2026-08-20T10:08:10.409Z,bloqueada
T-076,2026-08-21T03:12:58.494Z,contexto_pendente
T-076,2026-08-25T03:27:54.580Z,montando_contexto
T-076,2026-08-25T03:27:54.685Z,bloqueada
T-076,2026-08-25T16:34:17.859Z,contexto_pendente
T-076,2026-08-26T02:25:45.796Z,montando_contexto
T-076,2026-08-26T02:35:41.021Z,bloqueada
T-077,2026-08-20T07:31:29.653Z,
T-077,2026-08-20T08:25:55.577Z,contexto_pendente
T-077,2026-08-20T08:32:01.221Z,montando_contexto
T-077,2026-08-20T08:42:35.531Z,contexto_pronto
T-077,2026-08-20T08:48:55.094Z,reivindicada
T-077,2026-08-20T10:42:37.646Z,executando
T-077,2026-08-20T10:42:46.904Z,resultado_entregue
T-077,2026-08-20T11:01:16.713Z,em_revisao
T-077,2026-08-20T11:07:27.303Z,em_conformidade
T-077,2026-08-25T03:55:05.158Z,devolvida
T-077,2026-08-25T05:05:09.200Z,reivindicada
T-077,2026-08-25T05:11:31.069Z,bloqueada
T-078,2026-08-20T10:56:22.866Z,
T-078,2026-08-20T12:25:30.184Z,contexto_pendente
T-078,2026-08-25T03:05:32.252Z,montando_contexto
T-078,2026-08-25T03:20:28.610Z,contexto_pronto
T-078,2026-08-25T03:27:31.566Z,bloqueada
T-078,2026-08-25T16:34:18.009Z,contexto_pendente
T-078,2026-08-25T22:48:40.727Z,montando_contexto
T-079,2026-08-20T11:57:28.050Z,
T-079,2026-08-20T12:25:50.618Z,contexto_pendente
T-079,2026-08-20T12:29:47.279Z,montando_contexto
T-079,2026-08-20T12:40:07.178Z,contexto_pronto
T-079,2026-08-20T12:48:55.859Z,reivindicada
T-079,2026-08-20T14:02:31.525Z,executando
T-079,2026-08-20T14:02:43.177Z,resultado_entregue
T-079,2026-08-20T14:09:39.093Z,em_revisao
T-079,2026-08-20T14:20:22.641Z,em_conformidade
T-079,2026-08-20T14:31:12.731Z,concluida
T-080,2026-08-20T11:57:28.081Z,
T-080,2026-08-20T12:49:30.107Z,contexto_pendente
T-080,2026-08-20T12:59:57.791Z,montando_contexto
T-080,2026-08-20T13:06:46.274Z,contexto_pronto
T-080,2026-08-20T15:05:40.062Z,reivindicada
T-080,2026-08-20T15:21:44.216Z,executando
T-080,2026-08-20T15:21:57.242Z,resultado_entregue
T-080,2026-08-20T15:28:25.079Z,em_revisao
T-080,2026-08-20T15:51:13.392Z,bloqueada
T-080,2026-08-21T03:13:17.080Z,contexto_pendente
T-080,2026-08-25T03:31:26.816Z,montando_contexto
T-080,2026-08-25T03:33:13.064Z,contexto_pronto
T-080,2026-08-25T12:25:03.820Z,reivindicada
T-080,2026-08-25T12:28:45.605Z,executando
T-080,2026-08-25T12:28:56.870Z,resultado_entregue
T-080,2026-08-25T12:48:33.330Z,em_revisao
T-080,2026-08-25T12:58:40.528Z,bloqueada
T-081,2026-08-20T15:27:01.654Z,
T-081,2026-08-20T16:06:29.275Z,contexto_pendente
T-081,2026-08-20T16:09:05.313Z,montando_contexto
T-081,2026-08-20T16:19:50.786Z,contexto_pronto
T-081,2026-08-20T16:25:30.793Z,reivindicada
T-081,2026-08-25T03:57:25.177Z,bloqueada
T-081,2026-08-25T16:34:18.202Z,contexto_pendente
T-081,2026-08-26T02:48:45.445Z,montando_contexto
T-081,2026-08-26T02:57:05.342Z,contexto_pronto
T-081,2026-08-26T02:57:45.950Z,reivindicada
T-081,2026-08-26T03:06:26.379Z,executando
T-081,2026-08-26T03:06:56.966Z,resultado_entregue
T-081,2026-08-26T03:26:37.374Z,em_revisao
T-081,2026-08-26T03:42:02.726Z,em_conformidade
T-081,2026-08-26T04:10:11.804Z,concluida
T-082,2026-08-20T15:27:01.683Z,
T-082,2026-08-20T16:26:01.099Z,contexto_pendente
T-082,2026-08-20T16:33:42.053Z,montando_contexto
T-082,2026-08-20T16:35:45.422Z,bloqueada
T-082,2026-08-25T04:10:47.365Z,contexto_pendente
T-082,2026-08-25T04:10:47.500Z,montando_contexto
T-082,2026-08-25T04:10:47.590Z,bloqueada
T-082,2026-08-25T16:34:18.400Z,contexto_pendente
T-082,2026-08-26T03:05:25.455Z,montando_contexto
T-082,2026-08-26T03:13:05.466Z,bloqueada
T-083,2026-08-20T17:37:25.834Z,
T-083,2026-08-20T19:25:55.699Z,contexto_pendente
T-083,2026-08-20T19:36:03.653Z,montando_contexto
T-083,2026-08-20T19:46:54.030Z,contexto_pronto
T-083,2026-08-20T19:49:02.062Z,reivindicada
T-083,2026-08-20T21:39:27.712Z,executando
T-083,2026-08-20T22:36:23.007Z,resultado_entregue
T-083,2026-08-20T22:56:14.761Z,em_revisao
T-083,2026-08-20T22:59:33.547Z,em_conformidade
T-083,2026-08-21T00:08:03.219Z,devolvida
T-083,2026-08-21T03:32:33.030Z,bloqueada
T-083,2026-08-25T04:13:07.209Z,contexto_pendente
T-083,2026-08-25T04:13:07.363Z,montando_contexto
T-083,2026-08-25T04:13:52.388Z,contexto_pronto
T-083,2026-08-25T04:14:11.020Z,bloqueada
T-083,2026-08-25T04:14:11.138Z,contexto_pendente
T-083,2026-08-25T04:14:11.280Z,montando_contexto
T-083,2026-08-25T04:14:37.631Z,contexto_pronto
T-083,2026-08-25T19:25:10.462Z,reivindicada
T-083,2026-08-25T20:26:56.196Z,executando
T-083,2026-08-25T20:31:30.022Z,resultado_entregue
T-083,2026-08-25T20:48:36.683Z,em_revisao
T-083,2026-08-25T20:51:34.356Z,em_conformidade
T-083,2026-08-25T21:08:53.073Z,concluida
T-084,2026-08-20T18:30:28.733Z,
T-084,2026-08-20T19:49:28.780Z,contexto_pendente
T-084,2026-08-20T19:57:55.832Z,montando_contexto
T-084,2026-08-20T20:23:02.265Z,contexto_pronto
T-084,2026-08-20T20:25:32.060Z,reivindicada
T-084,2026-08-20T20:42:02.409Z,executando
T-084,2026-08-20T20:42:13.219Z,resultado_entregue
T-084,2026-08-20T20:55:45.414Z,em_revisao
T-084,2026-08-20T21:07:16.103Z,em_conformidade
T-084,2026-08-24T17:05:25.377Z,devolvida
T-084,2026-08-24T17:05:56.482Z,reivindicada
T-084,2026-08-24T17:06:16.496Z,executando
T-084,2026-08-24T17:06:40.218Z,resultado_entregue
T-084,2026-08-24T17:07:08.045Z,em_revisao
T-084,2026-08-24T17:08:13.442Z,em_conformidade
T-084,2026-08-24T17:42:08.370Z,devolvida
T-084,2026-08-24T17:43:13.532Z,reivindicada
T-084,2026-08-24T17:43:53.622Z,executando
T-084,2026-08-24T17:45:02.442Z,resultado_entregue
T-084,2026-08-24T17:45:37.808Z,em_revisao
T-084,2026-08-24T17:46:24.319Z,em_conformidade
T-084,2026-08-24T17:55:57.290Z,devolvida
T-084,2026-08-24T17:56:38.840Z,reivindicada
T-084,2026-08-24T17:57:45.179Z,executando
T-084,2026-08-24T17:57:52.552Z,resultado_entregue
T-084,2026-08-24T17:58:30.294Z,em_revisao
T-084,2026-08-24T17:59:08.294Z,em_conformidade
T-084,2026-08-25T03:57:02.736Z,concluida
T-085,2026-08-20T20:55:34.020Z,
T-085,2026-08-20T21:49:14.969Z,contexto_pendente
T-085,2026-08-20T21:50:42.437Z,montando_contexto
T-085,2026-08-20T22:01:06.822Z,contexto_pronto
T-085,2026-08-20T22:05:42.623Z,reivindicada
T-085,2026-08-20T23:28:58.133Z,executando
T-085,2026-08-20T23:37:16.870Z,resultado_entregue
T-085,2026-08-20T23:54:30.827Z,em_revisao
T-085,2026-08-21T01:08:09.609Z,bloqueada
T-085,2026-08-21T03:13:17.299Z,contexto_pendente
T-085,2026-08-25T03:33:38.036Z,montando_contexto
T-085,2026-08-25T03:34:47.045Z,contexto_pronto
T-085,2026-08-25T13:05:14.397Z,reivindicada
T-085,2026-08-25T13:16:16.194Z,executando
T-085,2026-08-25T13:16:30.498Z,resultado_entregue
T-085,2026-08-25T13:52:14.268Z,em_revisao
T-085,2026-08-25T13:59:07.716Z,em_conformidade
T-086,2026-08-20T22:54:23.669Z,
T-086,2026-08-21T01:35:55.066Z,contexto_pendente
T-086,2026-08-25T03:13:21.995Z,montando_contexto
T-086,2026-08-25T03:16:46.030Z,contexto_pronto
T-086,2026-08-25T03:25:00.571Z,reivindicada
T-086,2026-08-25T03:41:38.565Z,executando
T-086,2026-08-25T03:41:48.797Z,resultado_entregue
T-086,2026-08-25T03:45:00.103Z,em_revisao
T-086,2026-08-25T03:52:29.623Z,em_conformidade
T-086,2026-08-25T05:51:14.946Z,devolvida
T-086,2026-08-25T06:25:01.357Z,reivindicada
T-086,2026-08-25T08:26:40.307Z,executando
T-086,2026-08-25T08:36:48.393Z,resultado_entregue
T-086,2026-08-25T09:08:34.143Z,em_revisao
T-086,2026-08-25T09:12:29.729Z,em_conformidade
T-086,2026-08-26T03:53:45.303Z,concluida
T-087,2026-08-20T23:10:13.178Z,
T-087,2026-08-21T01:36:22.086Z,contexto_pendente
T-087,2026-08-21T01:39:11.696Z,montando_contexto
T-087,2026-08-21T01:47:31.696Z,contexto_pronto
T-087,2026-08-21T01:49:03.480Z,reivindicada
T-087,2026-08-21T02:45:02.781Z,executando
T-087,2026-08-21T02:45:13.446Z,resultado_entregue
T-087,2026-08-21T03:15:56.281Z,em_revisao
T-087,2026-08-21T04:11:34.922Z,em_conformidade
T-087,2026-08-21T04:30:37.435Z,concluida
T-088,2026-08-20T23:52:48.609Z,
T-088,2026-08-21T02:05:43.898Z,contexto_pendente
T-088,2026-08-21T02:07:31.179Z,montando_contexto
T-088,2026-08-21T02:16:12.442Z,contexto_pronto
T-088,2026-08-21T02:46:08.456Z,reivindicada
T-088,2026-08-21T02:58:43.320Z,executando
T-088,2026-08-21T02:59:00.250Z,resultado_entregue
T-088,2026-08-21T04:09:45.264Z,em_revisao
T-088,2026-08-21T05:14:53.138Z,em_conformidade
T-088,2026-08-21T05:29:50.045Z,concluida
T-089,2026-08-21T03:11:30.826Z,
T-089,2026-08-21T03:49:11.113Z,contexto_pendente
T-089,2026-08-25T03:36:38.138Z,montando_contexto
T-089,2026-08-25T03:36:38.246Z,bloqueada
T-089,2026-08-25T16:34:18.622Z,contexto_pendente
T-089,2026-08-26T04:48:45.354Z,montando_contexto
T-089,2026-08-26T04:57:19.582Z,bloqueada
T-090,2026-08-21T03:11:30.855Z,
T-090,2026-08-21T03:49:38.841Z,contexto_pendente
T-090,2026-08-21T04:03:11.867Z,montando_contexto
T-090,2026-08-21T04:04:13.610Z,contexto_pronto
T-090,2026-08-21T10:58:26.311Z,reivindicada
T-090,2026-08-21T11:56:55.917Z,executando
T-090,2026-08-21T11:57:03.830Z,resultado_entregue
T-090,2026-08-21T12:14:32.150Z,em_revisao
T-090,2026-08-21T13:06:47.627Z,em_conformidade
T-090,2026-08-21T13:52:20.856Z,devolvida
T-090,2026-08-21T14:25:31.697Z,reivindicada
T-090,2026-08-21T16:19:25.681Z,executando
T-090,2026-08-21T16:19:47.597Z,resultado_entregue
T-090,2026-08-21T17:05:43.395Z,em_revisao
T-090,2026-08-21T17:08:47.114Z,em_conformidade
T-090,2026-08-21T17:52:51.206Z,concluida
T-091,2026-08-21T04:07:16.676Z,
T-091,2026-08-21T04:49:03.952Z,contexto_pendente
T-091,2026-08-21T04:51:11.665Z,montando_contexto
T-091,2026-08-21T04:58:37.060Z,contexto_pronto
T-091,2026-08-21T10:59:01.144Z,reivindicada
T-091,2026-08-21T11:15:06.866Z,executando
T-091,2026-08-21T11:15:17.296Z,resultado_entregue
T-091,2026-08-21T11:27:07.924Z,em_revisao
T-091,2026-08-21T11:50:10.990Z,em_conformidade
T-091,2026-08-24T17:09:27.685Z,concluida
T-092,2026-08-21T11:27:01.755Z,
T-092,2026-08-21T13:25:30.001Z,contexto_pendente
T-092,2026-08-25T03:37:01.685Z,montando_contexto
T-092,2026-08-25T03:37:01.833Z,bloqueada
T-092,2026-08-25T16:34:18.822Z,contexto_pendente
T-092,2026-08-26T05:25:16.946Z,montando_contexto
T-092,2026-08-26T05:37:21.940Z,contexto_pronto
T-092,2026-08-26T05:48:48.623Z,reivindicada
T-092,2026-08-26T07:30:55.121Z,executando
T-092,2026-08-26T07:31:12.292Z,resultado_entregue
T-092,2026-08-26T08:00:13.923Z,em_revisao
T-092,2026-08-26T08:17:06.543Z,em_conformidade
T-092,2026-08-26T08:53:46.203Z,bloqueada
T-093,2026-08-21T12:12:33.539Z,
T-093,2026-08-21T13:25:59.708Z,contexto_pendente
T-093,2026-08-21T13:28:21.025Z,montando_contexto
T-093,2026-08-21T13:39:56.973Z,contexto_pronto
T-093,2026-08-21T14:05:42.241Z,reivindicada
T-093,2026-08-21T16:20:15.959Z,executando
T-093,2026-08-21T16:20:24.914Z,resultado_entregue
T-093,2026-08-21T16:37:32.048Z,em_revisao
T-093,2026-08-21T16:50:19.242Z,em_conformidade
T-093,2026-08-24T17:10:47.865Z,devolvida
T-093,2026-08-24T17:11:22.648Z,reivindicada
T-093,2026-08-24T17:11:46.526Z,executando
T-093,2026-08-24T17:15:38.152Z,resultado_entregue
T-093,2026-08-24T17:16:13.487Z,em_revisao
T-093,2026-08-24T17:16:53.248Z,em_conformidade
T-093,2026-08-24T17:48:16.616Z,devolvida
T-093,2026-08-24T17:48:49.807Z,reivindicada
T-093,2026-08-24T17:50:48.338Z,executando
T-093,2026-08-24T17:50:55.845Z,resultado_entregue
T-093,2026-08-24T17:51:32.867Z,em_revisao
T-093,2026-08-24T17:52:01.111Z,em_conformidade
T-093,2026-08-25T03:56:27.457Z,concluida
T-094,2026-08-21T16:35:33.790Z,
T-094,2026-08-21T17:25:34.720Z,contexto_pendente
T-094,2026-08-21T17:28:22.516Z,montando_contexto
T-094,2026-08-21T17:42:33.481Z,contexto_pronto
T-094,2026-08-21T18:06:32.271Z,reivindicada
T-094,2026-08-21T18:13:39.592Z,executando
T-094,2026-08-21T18:25:02.194Z,resultado_entregue
T-094,2026-08-21T18:33:54.385Z,em_revisao
T-094,2026-08-21T21:29:18.463Z,bloqueada
T-094,2026-08-25T04:15:22.641Z,contexto_pendente
T-094,2026-08-25T04:15:22.728Z,montando_contexto
T-094,2026-08-25T04:15:58.036Z,contexto_pronto
T-094,2026-08-25T19:26:05.250Z,reivindicada
T-094,2026-08-25T21:28:07.234Z,executando
T-094,2026-08-25T21:32:30.007Z,resultado_entregue
T-094,2026-08-25T21:48:38.125Z,em_revisao
T-094,2026-08-25T21:51:01.976Z,em_conformidade
T-095,2026-08-21T18:18:19.837Z,
T-095,2026-08-21T21:49:23.759Z,contexto_pendente
T-095,2026-08-21T21:52:03.560Z,montando_contexto
T-095,2026-08-21T22:04:40.212Z,contexto_pronto
T-095,2026-08-21T22:05:44.242Z,reivindicada
T-095,2026-08-21T23:26:22.741Z,executando
T-095,2026-08-21T23:26:31.691Z,resultado_entregue
T-095,2026-08-22T00:02:47.414Z,em_revisao
T-095,2026-08-22T00:26:33.907Z,em_conformidade
T-095,2026-08-24T17:18:13.172Z,devolvida
T-095,2026-08-24T17:18:53.757Z,reivindicada
T-095,2026-08-24T17:20:31.595Z,executando
T-095,2026-08-24T17:20:32.385Z,resultado_entregue
T-095,2026-08-24T17:21:14.521Z,em_revisao
T-095,2026-08-24T17:21:49.494Z,em_conformidade
T-095,2026-08-24T17:24:41.527Z,concluida
T-096,2026-08-21T18:33:18.472Z,
T-096,2026-08-21T22:06:23.953Z,contexto_pendente
T-096,2026-08-21T22:13:27.419Z,montando_contexto
T-096,2026-08-21T22:30:53.379Z,contexto_pronto
T-096,2026-08-21T23:25:42.330Z,reivindicada
T-096,2026-08-24T21:51:58.970Z,executando
T-096,2026-08-24T21:52:08.157Z,resultado_entregue
T-096,2026-08-24T22:27:07.541Z,em_revisao
T-096,2026-08-24T23:25:59.087Z,em_conformidade
T-096,2026-08-24T23:55:09.863Z,concluida
T-097,2026-08-21T18:33:18.493Z,
T-097,2026-08-21T23:26:25.372Z,contexto_pendente
T-097,2026-08-21T23:33:49.342Z,montando_contexto
T-097,2026-08-21T23:46:01.246Z,contexto_pronto
T-097,2026-08-22T00:05:44.472Z,reivindicada
T-097,2026-08-22T00:27:39.666Z,executando
T-097,2026-08-22T00:27:46.386Z,resultado_entregue
T-097,2026-08-24T16:30:10.873Z,em_revisao
T-097,2026-08-24T16:33:49.623Z,em_conformidade
T-097,2026-08-24T17:30:48.378Z,devolvida
T-097,2026-08-24T17:31:24.483Z,reivindicada
T-097,2026-08-24T17:32:16.496Z,executando
T-097,2026-08-24T17:32:23.357Z,resultado_entregue
T-097,2026-08-24T17:33:00.607Z,em_revisao
T-097,2026-08-24T17:33:38.079Z,em_conformidade
T-097,2026-08-24T17:54:17.988Z,concluida
T-098,2026-08-21T18:37:46.168Z,
T-098,2026-08-24T17:59:40.847Z,contexto_pendente
T-098,2026-08-24T18:00:08.386Z,montando_contexto
T-098,2026-08-24T18:01:54.189Z,bloqueada
T-098,2026-08-25T04:16:12.353Z,cancelada
T-099,2026-08-21T18:37:46.192Z,
T-099,2026-08-24T18:02:34.762Z,contexto_pendente
T-099,2026-08-24T18:03:46.713Z,montando_contexto
T-099,2026-08-24T18:03:46.824Z,bloqueada
T-099,2026-08-25T04:16:24.130Z,cancelada
T-100,2026-08-21T22:33:39.785Z,
T-100,2026-08-24T18:04:18.404Z,contexto_pendente
T-100,2026-08-24T18:05:12.845Z,montando_contexto
T-100,2026-08-24T18:07:13.441Z,bloqueada
T-100,2026-08-25T04:16:41.164Z,contexto_pendente
T-100,2026-08-25T04:16:41.292Z,montando_contexto
T-100,2026-08-25T04:16:41.404Z,bloqueada
T-100,2026-08-25T16:34:18.945Z,contexto_pendente
T-100,2026-08-26T05:49:26.070Z,montando_contexto
T-100,2026-08-26T05:54:35.870Z,contexto_pronto
T-100,2026-08-26T06:05:28.513Z,reivindicada
T-100,2026-08-26T07:57:00.005Z,executando
T-100,2026-08-26T07:57:11.861Z,resultado_entregue
T-100,2026-08-26T08:34:18.602Z,em_revisao
T-100,2026-08-26T09:28:34.770Z,bloqueada
T-101,2026-08-22T00:01:23.801Z,
T-101,2026-08-24T18:07:49.980Z,contexto_pendente
T-101,2026-08-24T18:09:01.049Z,montando_contexto
T-101,2026-08-24T18:11:57.832Z,contexto_pronto
T-101,2026-08-24T18:12:37.453Z,reivindicada
T-101,2026-08-24T18:14:27.393Z,executando
T-101,2026-08-24T18:18:14.215Z,resultado_entregue
T-101,2026-08-24T18:18:58.375Z,em_revisao
T-101,2026-08-24T18:23:28.278Z,bloqueada
T-101,2026-08-25T04:17:33.888Z,contexto_pendente
T-101,2026-08-25T04:17:34.019Z,montando_contexto
T-101,2026-08-25T04:18:24.969Z,contexto_pronto
T-101,2026-08-25T19:26:13.249Z,reivindicada
T-101,2026-08-25T19:33:31.054Z,executando
T-101,2026-08-25T19:33:42.152Z,resultado_entregue
T-101,2026-08-25T19:48:35.805Z,em_revisao
T-101,2026-08-25T19:56:54.518Z,em_conformidade
T-101,2026-08-25T20:07:25.995Z,concluida
T-102,2026-08-24T19:18:40.407Z,
T-102,2026-08-24T19:19:09.277Z,contexto_pendente
T-102,2026-08-24T19:20:05.931Z,montando_contexto
T-102,2026-08-24T19:21:56.394Z,contexto_pronto
T-102,2026-08-24T19:22:37.302Z,reivindicada
T-102,2026-08-24T19:23:10.019Z,executando
T-102,2026-08-24T19:24:02.723Z,resultado_entregue
T-102,2026-08-24T19:24:39.841Z,em_revisao
T-102,2026-08-24T19:27:04.780Z,em_conformidade
T-102,2026-08-24T19:30:25.467Z,concluida
T-103,2026-08-24T19:35:42.194Z,
T-103,2026-08-24T19:35:59.879Z,contexto_pendente
T-103,2026-08-24T19:36:40.559Z,montando_contexto
T-103,2026-08-24T19:38:13.214Z,contexto_pronto
T-103,2026-08-24T19:39:00.634Z,reivindicada
T-103,2026-08-24T19:43:12.853Z,executando
T-103,2026-08-24T19:46:17.225Z,resultado_entregue
T-103,2026-08-24T19:46:54.491Z,em_revisao
T-103,2026-08-24T19:50:47.103Z,bloqueada
T-103,2026-08-24T20:54:46.660Z,contexto_pendente
T-103,2026-08-24T20:58:43.632Z,montando_contexto
T-103,2026-08-24T21:01:58.439Z,contexto_pronto
T-103,2026-08-24T21:04:47.446Z,reivindicada
T-103,2026-08-24T21:04:54.265Z,executando
T-103,2026-08-24T21:07:20.693Z,resultado_entregue
T-103,2026-08-24T21:10:21.000Z,em_revisao
T-103,2026-08-24T21:11:03.924Z,em_conformidade
T-103,2026-08-24T21:14:27.502Z,concluida
T-104,2026-08-24T22:26:10.509Z,
T-104,2026-08-24T23:05:06.661Z,contexto_pendente
T-104,2026-08-24T23:06:53.872Z,montando_contexto
T-104,2026-08-24T23:21:22.520Z,contexto_pronto
T-104,2026-08-25T00:48:25.610Z,reivindicada
T-104,2026-08-25T03:06:56.164Z,bloqueada
T-104,2026-08-25T04:18:58.017Z,contexto_pendente
T-104,2026-08-25T04:18:58.116Z,montando_contexto
T-104,2026-08-25T04:18:58.219Z,bloqueada
T-104,2026-08-25T16:34:19.115Z,contexto_pendente
T-104,2026-08-26T06:25:19.634Z,montando_contexto
T-104,2026-08-26T06:32:00.626Z,bloqueada
T-105,2026-08-24T22:53:08.604Z,
T-105,2026-08-25T00:05:06.958Z,contexto_pendente
T-105,2026-08-25T03:52:50.816Z,montando_contexto
T-105,2026-08-25T03:52:59.816Z,bloqueada
T-105,2026-08-25T16:34:19.270Z,contexto_pendente
T-105,2026-08-26T09:05:29.596Z,montando_contexto
T-105,2026-08-26T09:14:00.697Z,bloqueada
T-106,2026-08-24T22:53:08.629Z,
T-106,2026-08-25T00:05:34.811Z,contexto_pendente
T-106,2026-08-25T00:10:11.278Z,montando_contexto
T-106,2026-08-25T00:18:21.370Z,contexto_pronto
T-106,2026-08-25T01:24:58.264Z,reivindicada
T-106,2026-08-25T01:40:00.994Z,executando
T-106,2026-08-25T01:40:09.105Z,resultado_entregue
T-106,2026-08-25T02:11:30.725Z,em_revisao
T-106,2026-08-25T02:26:31.303Z,bloqueada
T-107,2026-08-25T02:11:12.134Z,
T-107,2026-08-25T03:05:10.866Z,contexto_pendente
T-107,2026-08-25T03:53:16.329Z,montando_contexto
T-107,2026-08-25T03:53:17.827Z,bloqueada
T-107,2026-08-25T16:34:19.439Z,contexto_pendente
T-107,2026-08-26T09:48:47.766Z,montando_contexto
T-107,2026-08-26T10:02:32.759Z,contexto_pronto
T-107,2026-08-26T10:03:24.981Z,reivindicada
T-107,2026-08-26T10:03:42.168Z,executando
T-107,2026-08-26T10:16:27.326Z,resultado_entregue
T-107,2026-08-26T10:27:43.659Z,em_revisao
T-107,2026-08-26T11:07:13.270Z,em_conformidade
T-108,2026-08-25T03:44:38.501Z,
T-108,2026-08-25T03:44:54.492Z,contexto_pendente
T-108,2026-08-25T03:44:54.567Z,montando_contexto
T-108,2026-08-25T03:44:54.652Z,bloqueada
T-108,2026-08-25T16:34:19.626Z,contexto_pendente
T-108,2026-08-26T10:05:31.959Z,montando_contexto
T-108,2026-08-26T10:07:49.133Z,bloqueada
T-109,2026-08-25T03:44:38.527Z,
T-109,2026-08-25T03:44:54.742Z,contexto_pendente
T-109,2026-08-25T03:44:54.826Z,montando_contexto
T-109,2026-08-25T03:44:54.898Z,bloqueada
T-109,2026-08-25T16:34:19.845Z,contexto_pendente
T-109,2026-08-26T12:25:54.744Z,montando_contexto
T-109,2026-08-26T12:30:03.738Z,bloqueada
T-110,2026-08-25T10:30:47.413Z,
T-110,2026-08-25T16:25:09.780Z,cancelada
T-111,2026-08-25T10:30:47.440Z,
T-111,2026-08-25T16:25:08.776Z,cancelada
T-112,2026-08-26T10:26:25.174Z,
T-112,2026-08-26T10:48:49.536Z,contexto_pendente
T-112,2026-08-26T10:49:55.245Z,montando_contexto
T-112,2026-08-26T10:54:46.571Z,bloqueada
T-113,2026-08-26T10:26:25.214Z,
T-113,2026-08-26T11:25:22.602Z,contexto_pendente
T-113,2026-08-26T11:28:00.952Z,montando_contexto
T-113,2026-08-26T11:40:41.518Z,contexto_pronto
T-113,2026-08-26T11:41:41.092Z,reivindicada
T-113,2026-08-26T11:41:47.701Z,executando
T-113,2026-08-26T11:53:05.339Z,resultado_entregue
T-113,2026-08-26T12:15:51.092Z,em_revisao
T-113,2026-08-26T12:51:07.663Z,em_conformidade
T-114,2026-08-26T12:13:46.746Z,
T-114,2026-08-26T12:25:23.427Z,contexto_pendente
T-114,2026-08-26T14:05:36.457Z,montando_contexto

## research/tarefas/T-114/outbox/tabelas/medicao.txt

# T-114 — saida bruta de medir-c2-selecao.js

cadeia congelada: 1296 linhas, 57505 B, 114 tarefas, sha256 af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919 (CONFERIDO contra o valor das Instrucoes)

## 0. GROUND TRUTH — grade primaria ja publicada, celula a celula

estados por instante obtidos: criada / criada / criada / contexto_pendente / contexto_pendente
estados por instante publicados: criada / criada / criada / contexto_pendente / contexto_pendente

| W (d) | n por instante (obtido) | n publicado | cob. med. obtida | publicada | A obtido | publicado | Q obtido | publicado | m obtido | publicado |
|--:|---|---|--:|--:|--:|--:|--:|--:|--:|--:|
| 0.5 | 6/6/0/0/0 | 6/6/0/0/0 | 0.000 | 0.000 | 3.2 | 3.2 | 1.71 | 1.71 | 2 | 2 |
| 1 | 9/14/6/0/0 | 9/14/6/0/0 | 0.059 | 0.059 | 2.7 | 2.7 | 1.74 | 1.74 | 3 | 3 |
| 2 | 18/23/20/6/0 | 18/23/20/6/0 | 0.198 | 0.198 | 8.2 | 8.2 | 3.75 | 3.75 | 4 | 4 |
| 3 | 28/32/29/21/6 | 28/32/29/21/6 | 0.287 | 0.287 | 9.1 | 9.1 | 3.13 | 3.13 | 5 | 5 |
| 5 | 36/47/48/44/36 | 36/47/48/44/36 | 0.450 | 0.450 | 1.8 | 1.8 | 1.07 | 1.07 | 5 | 5 |
| 7 | 56/69/56/54/50 | 56/69/56/54/50 | 0.554 | 0.554 | 2 | 2 | 1.60 | 1.60 | 5 | 5 |
| 10 | 77/91/88/77/76 | 77/91/88/77/76 | 0.871 | 0.871 | 2.5 | 2.5 | 2.15 | 2.15 | 5 | 5 |

**celulas conferidas: 68 | iguais: 68 | divergentes: 0**

## 1. Conferencia das grades contra o conjunto definidor

grades: 25 | G1 6 | G2 5 | G3 26 | S1..S22 de 5 cada
instantes definidores testados (grade primaria + secundaria): 21
colisoes: NENHUMA
G2 contido em G3: SIM (declarado nas Instrucoes)

## 2. Por grade

### G1 — 6 instantes: 2026-08-25T06:00:00Z .. 2026-08-26T12:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 43/28/0/2/8/12 | 45.4/43.2/—/5.9/10.1/11.2 | 5 | 0.064 | ok [vacuo] | ok | 4.28 | 7.7 |
| 1 | 43/43/43/30/8/14 | 45.4/45.4/45.4/40.7/10.1/10.4 | 6 | 0.235 | ok | ok | 2.53 | 4.5 |
| 2 | 43/43/43/45/51/57 | 45.4/45.4/45.4/43.6/39.9/36.8 | 6 | 0.303 | ok | ok | 1.11 | 1.2 |
| 3 | 43/43/43/45/51/57 | 45.4/45.4/45.4/43.6/39.9/36.8 | 6 | 0.303 | ok | ok | 1.11 | 1.2 |
| 5 | 67/64/58/56/58/63 | 33/33.8/35.6/36.3/36.2/34.2 | 6 | 0.386 | ok | ok | 1.06 | 1.1 |
| 7 | 90/87/85/84/88/93 | 27.8/28.8/29.4/29.9/28.5/27.2 | 6 | 0.576 | reprova | ok | 1.05 | 1.1 |
| 10 | 100/100/100/101/105/111 | 25/25/25/24.9/24.6/23.9 | 6 | 0.688 | reprova | ok | 1.01 | 1 |

ordem de Q (desc, empate: W menor): 0.5 > 1 > 2 > 3 > 5 > 7 > 10
argmax = 0.5 (indice 1/7) | segundo = 1 | corte de C2 = 5 (indice 5/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.245

### G2 — 5 instantes: 2026-08-20T15:00:00Z .. 2026-08-24T15:00:00Z

gargalo por instante: criada / criada / criada / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 7/5/0/0/0 | 0.7/1/—/—/— | 2 | 0.000 | ok [vacuo] | reprova | 1.19 | 1.4 |
| 1 | 12/13/4/0/0 | 1/1.4/3.2/—/— | 3 | 0.040 | ok [vacuo] | ok | 1.92 | 3.2 |
| 2 | 19/25/17/4/0 | 3.9/1.2/1.8/0.1/— | 4 | 0.168 | ok [vacuo] | ok | 2.51 | 39 |
| 3 | 31/32/29/18/4 | 12.4/2.9/1.5/8.8/0.1 | 5 | 0.287 | ok | ok | 5.87 | 124 |
| 5 | 39/48/48/43/35 | 14.3/11.1/8.7/12.8/12.4 | 5 | 0.475 | ok | ok | 1.15 | 1.6 |
| 7 | 59/70/56/53/50 | 19.8/16/10.5/10.4/11 | 5 | 0.554 | reprova | ok | 1.52 | 1.9 |
| 10 | 80/93/88/77/75 | 17.1/14.9/15.7/7.2/7.4 | 5 | 0.871 | reprova | ok | 2.12 | 2.4 |

ordem de Q (desc, empate: W menor): 3 > 2 > 10 > 1 > 7 > 0.5 > 5
argmax = 3 (indice 4/7) | segundo = 2 | corte de C2 = 5 (indice 5/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.280

### G3 — 26 instantes: 2026-08-20T03:00:00Z .. 2026-08-26T09:00:00Z

gargalo por instante: criada / criada / criada / criada / criada / criada / criada / criada / criada / criada / criada / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 5/8/7/7/8/7/5/3/4/3/0/0/0/0/0/0/0/0/0/13/17/30/26/0/4/9 | 1.4/0.9/0.7/1.1/1.6/1.5/1/1.3/3.2/4/—/—/—/—/—/—/—/—/—/48.2/50.5/44.2/42/—/8/10.5 | 16 | 0.035 | ok [vacuo] | ok | 14.70 | 72.1 |
| 1 | 6/9/12/15/15/14/13/10/9/6/4/3/0/0/0/0/0/0/0/13/17/43/43/30/30/9 | 1.2/1/1/1/1.2/1.3/1.4/1.4/2/2.7/3.2/0.1/—/—/—/—/—/—/—/48.2/50.5/45.4/45.4/44.2/37.5/10.5 | 19 | 0.095 | ok [vacuo] | ok | 34.04 | 505 |
| 2 | 18/20/19/20/21/23/25/25/24/20/17/13/9/7/4/3/0/0/0/13/17/43/43/43/47/52 | 10.3/4.9/3.9/3.4/1.2/1.2/1.2/1.2/1.5/1.7/1.8/8.8/7.4/9.5/0.1/0.1/—/—/—/48.2/50.5/45.4/45.4/45.4/42.2/39.4 | 23 | 0.236 | ok [vacuo] | ok | 30.22 | 505 |
| 3 | 25/28/31/35/33/34/32/30/30/29/29/33/28/21/18/13/9/7/4/16/17/43/43/43/47/52 | 16.6/13.7/12.4/11.2/6.1/3.4/2.9/2.8/1.4/1.5/1.5/12.4/11.8/10/8.8/8.8/7.4/9.5/0.1/39.2/50.5/45.4/45.4/45.4/42.2/39.4 | 26 | 0.292 | ok | ok | 8.23 | 505 |
| 5 | 37/36/39/43/45/47/48/48/49/48/48/50/47/45/43/41/38/37/35/46/45/64/61/56/56/59 | 15.6/15.4/14.3/13.1/12.4/11.7/11.1/10.5/9.2/8.7/8.7/11/11.7/12.2/12.8/13.4/13.2/12.7/12.4/22.5/26.4/33.8/34.6/36.9/36.6/35.8 | 26 | 0.428 | ok | ok | 1.78 | 4.2 |
| 7 | 52/56/59/63/66/69/70/69/61/56/56/57/55/54/53/52/51/50/50/63/64/88/86/84/85/89 | 22.4/20.8/19.8/18.6/17.5/16.8/16/15.1/10.1/10.5/10.5/9.7/10/10.2/10.4/10.6/10.8/11/11/18.7/22/28.4/29.1/29.8/29.2/28.3 | 26 | 0.554 | reprova | ok | 2.06 | 3.1 |
| 10 | 73/77/80/84/88/91/93/94/97/88/88/88/77/77/77/77/76/76/75/86/79/100/100/100/102/106 | 18.6/17.7/17.1/16.3/15.7/15.2/14.9/14.7/14.4/15.7/15.7/6.3/7.2/7.2/7.2/7.2/7.3/7.3/7.4/13.7/17.8/25/25/25/24.8/24.5 | 26 | 0.704 | reprova | ok | 2.43 | 4 |

ordem de Q (desc, empate: W menor): 1 > 2 > 0.5 > 3 > 10 > 7 > 5
argmax = 1 (indice 2/7) | segundo = 2 | corte de C2 = 5 (indice 5/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.320

### S1 — 5 instantes: 2026-08-20T03:00:00Z .. 2026-08-21T03:00:00Z

gargalo por instante: criada / criada / criada / criada / criada

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 5/8/7/7/8 | 1.4/0.9/0.7/1.1/1.6 | 5 | 0.087 | ok | ok | 1.56 | 2.3 |
| 1 | 6/9/12/15/15 | 1.2/1/1/1/1.2 | 5 | 0.150 | ok | ok | 1.20 | 1.2 |
| 2 | 18/20/19/20/21 | 10.3/4.9/3.9/3.4/1.2 | 5 | 0.239 | ok | ok | 1.44 | 8.6 |
| 3 | 25/28/31/35/33 | 16.6/13.7/12.4/11.2/6.1 | 5 | 0.375 | ok | ok | 1.22 | 2.7 |
| 5 | 37/36/39/43/45 | 15.6/15.4/14.3/13.1/12.4 | 5 | 0.506 | reprova | ok | 1.18 | 1.3 |
| 7 | 52/56/59/63/66 | 22.4/20.8/19.8/18.6/17.5 | 5 | 0.738 | reprova | ok | 1.12 | 1.3 |
| 10 | 73/77/80/84/88 | 18.6/17.7/17.1/16.3/15.7 | 5 | 1.000 | reprova | ok | 1.09 | 1.2 |

ordem de Q (desc, empate: W menor): 0.5 > 2 > 3 > 1 > 5 > 7 > 10
argmax = 0.5 (indice 1/7) | segundo = 2 | corte de C2 = 3 (indice 4/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.375

### S2 — 5 instantes: 2026-08-20T09:00:00Z .. 2026-08-21T09:00:00Z

gargalo por instante: criada / criada / criada / criada / criada

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 8/7/7/8/7 | 0.9/0.7/1.1/1.6/1.5 | 5 | 0.087 | ok | ok | 1.67 | 2.3 |
| 1 | 9/12/15/15/14 | 1/1/1/1.2/1.3 | 5 | 0.154 | ok | ok | 1.20 | 1.3 |
| 2 | 20/19/20/21/23 | 4.9/3.9/3.4/1.2/1.2 | 5 | 0.239 | ok | ok | 3.25 | 4.1 |
| 3 | 28/31/35/33/34 | 13.7/12.4/11.2/6.1/3.4 | 5 | 0.375 | ok | ok | 2.03 | 4 |
| 5 | 36/39/43/45/47 | 15.4/14.3/13.1/12.4/11.7 | 5 | 0.506 | reprova | ok | 1.15 | 1.3 |
| 7 | 56/59/63/66/69 | 20.8/19.8/18.6/17.5/16.8 | 5 | 0.741 | reprova | ok | 1.13 | 1.2 |
| 10 | 77/80/84/88/91 | 17.7/17.1/16.3/15.7/15.2 | 5 | 1.000 | reprova | ok | 1.09 | 1.2 |

ordem de Q (desc, empate: W menor): 2 > 3 > 0.5 > 1 > 5 > 7 > 10
argmax = 2 (indice 3/7) | segundo = 3 | corte de C2 = 3 (indice 4/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.370

### S3 — 5 instantes: 2026-08-20T15:00:00Z .. 2026-08-21T15:00:00Z

gargalo por instante: criada / criada / criada / criada / criada

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 7/7/8/7/5 | 0.7/1.1/1.6/1.5/1 | 5 | 0.082 | ok | ok | 1.50 | 2.3 |
| 1 | 12/15/15/14/13 | 1/1/1.2/1.3/1.4 | 5 | 0.154 | ok | ok | 1.30 | 1.4 |
| 2 | 19/20/21/23/25 | 3.9/3.4/1.2/1.2/1.2 | 5 | 0.239 | ok | ok | 2.83 | 3.3 |
| 3 | 31/35/33/34/32 | 12.4/11.2/6.1/3.4/2.9 | 5 | 0.375 | ok | ok | 3.29 | 4.3 |
| 5 | 39/43/45/47/48 | 14.3/13.1/12.4/11.7/11.1 | 5 | 0.511 | reprova | ok | 1.12 | 1.3 |
| 7 | 59/63/66/69/70 | 19.8/18.6/17.5/16.8/16 | 5 | 0.750 | reprova | ok | 1.11 | 1.2 |
| 10 | 80/84/88/91/93 | 17.1/16.3/15.7/15.2/14.9 | 5 | 1.000 | reprova | ok | 1.07 | 1.1 |

ordem de Q (desc, empate: W menor): 3 > 2 > 0.5 > 1 > 5 > 7 > 10
argmax = 3 (indice 4/7) | segundo = 2 | corte de C2 = 3 (indice 4/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.380

### S4 — 5 instantes: 2026-08-20T21:00:00Z .. 2026-08-21T21:00:00Z

gargalo por instante: criada / criada / criada / criada / criada

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 7/8/7/5/3 | 1.1/1.6/1.5/1/1.3 | 5 | 0.077 | ok | ok | 1.36 | 1.6 |
| 1 | 15/15/14/13/10 | 1/1.2/1.3/1.4/1.4 | 5 | 0.154 | ok | ok | 1.17 | 1.4 |
| 2 | 20/21/23/25/25 | 3.4/1.2/1.2/1.2/1.2 | 5 | 0.253 | ok | ok | 1.00 | 2.8 |
| 3 | 35/33/34/32/30 | 11.2/6.1/3.4/2.9/2.8 | 5 | 0.374 | ok | ok | 2.10 | 4 |
| 5 | 43/45/47/48/48 | 13.1/12.4/11.7/11.1/10.5 | 5 | 0.511 | reprova | ok | 1.12 | 1.2 |
| 7 | 63/66/69/70/69 | 18.6/17.5/16.8/16/15.1 | 5 | 0.750 | reprova | ok | 1.09 | 1.2 |
| 10 | 84/88/91/93/94 | 16.3/15.7/15.2/14.9/14.7 | 5 | 1.000 | reprova | ok | 1.05 | 1.1 |

ordem de Q (desc, empate: W menor): 3 > 0.5 > 1 > 5 > 7 > 10 > 2
argmax = 3 (indice 4/7) | segundo = 0.5 | corte de C2 = 3 (indice 4/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.400

### S5 — 5 instantes: 2026-08-21T03:00:00Z .. 2026-08-22T03:00:00Z

gargalo por instante: criada / criada / criada / criada / criada

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 8/7/5/3/4 | 1.6/1.5/1/1.3/3.2 | 5 | 0.054 | ok | ok | 1.23 | 3.2 |
| 1 | 15/14/13/10/9 | 1.2/1.3/1.4/1.4/2 | 5 | 0.140 | ok | ok | 1.08 | 1.7 |
| 2 | 21/23/25/25/24 | 1.2/1.2/1.2/1.2/1.5 | 5 | 0.253 | ok | ok | 1.00 | 1.3 |
| 3 | 33/34/32/30/30 | 6.1/3.4/2.9/2.8/1.4 | 5 | 0.344 | ok | ok | 1.21 | 4.4 |
| 5 | 45/47/48/48/49 | 12.4/11.7/11.1/10.5/9.2 | 5 | 0.511 | reprova | ok | 1.11 | 1.3 |
| 7 | 66/69/70/69/61 | 17.5/16.8/16/15.1/10.1 | 5 | 0.750 | reprova | ok | 1.11 | 1.7 |
| 10 | 88/91/93/94/97 | 15.7/15.2/14.9/14.7/14.4 | 5 | 1.000 | reprova | ok | 1.03 | 1.1 |

ordem de Q (desc, empate: W menor): 0.5 > 3 > 5 > 7 > 1 > 10 > 2
argmax = 0.5 (indice 1/7) | segundo = 3 | corte de C2 = 3 (indice 4/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.380

### S6 — 5 instantes: 2026-08-21T09:00:00Z .. 2026-08-22T09:00:00Z

gargalo por instante: criada / criada / criada / criada / criada

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 7/5/3/4/3 | 1.5/1/1.3/3.2/4 | 5 | 0.040 | ok | ok | 2.46 | 4 |
| 1 | 14/13/10/9/6 | 1.3/1.4/1.4/2/2.7 | 5 | 0.101 | ok | ok | 1.43 | 2.1 |
| 2 | 23/25/25/24/20 | 1.2/1.2/1.2/1.5/1.7 | 5 | 0.253 | ok | ok | 1.25 | 1.4 |
| 3 | 34/32/30/30/29 | 3.4/2.9/2.8/1.4/1.5 | 5 | 0.303 | ok | ok | 1.93 | 2.4 |
| 5 | 47/48/48/49/48 | 11.7/11.1/10.5/9.2/8.7 | 5 | 0.485 | ok | ok | 1.21 | 1.3 |
| 7 | 69/70/69/61/56 | 16.8/16/15.1/10.1/10.5 | 5 | 0.697 | reprova | ok | 1.52 | 1.7 |
| 10 | 91/93/94/97/88 | 15.2/14.9/14.7/14.4/15.7 | 5 | 0.960 | reprova | ok | 1.03 | 1.1 |

ordem de Q (desc, empate: W menor): 0.5 > 3 > 7 > 1 > 2 > 5 > 10
argmax = 0.5 (indice 1/7) | segundo = 3 | corte de C2 = 5 (indice 5/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.265

### S7 — 5 instantes: 2026-08-21T15:00:00Z .. 2026-08-22T15:00:00Z

gargalo por instante: criada / criada / criada / criada / criada

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 5/3/4/3/0 | 1/1.3/3.2/4/— | 4 | 0.030 | ok [vacuo] | ok | 2.78 | 4 |
| 1 | 13/10/9/6/4 | 1.4/1.4/2/2.7/3.2 | 5 | 0.089 | ok | ok | 1.93 | 2.3 |
| 2 | 25/25/24/20/17 | 1.2/1.2/1.5/1.7/1.8 | 5 | 0.238 | ok | ok | 1.42 | 1.5 |
| 3 | 32/30/30/29/29 | 2.9/2.8/1.4/1.5/1.5 | 5 | 0.297 | ok | ok | 1.87 | 2.1 |
| 5 | 48/48/49/48/48 | 11.1/10.5/9.2/8.7/8.7 | 5 | 0.485 | ok | ok | 1.21 | 1.3 |
| 7 | 70/69/61/56/56 | 16/15.1/10.1/10.5/10.5 | 5 | 0.604 | reprova | ok | 1.44 | 1.6 |
| 10 | 93/94/97/88/88 | 14.9/14.7/14.4/15.7/15.7 | 5 | 0.949 | reprova | ok | 1.07 | 1.1 |

ordem de Q (desc, empate: W menor): 0.5 > 1 > 3 > 7 > 2 > 5 > 10
argmax = 0.5 (indice 1/7) | segundo = 1 | corte de C2 = 5 (indice 5/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.245

### S8 — 5 instantes: 2026-08-21T21:00:00Z .. 2026-08-22T21:00:00Z

gargalo por instante: criada / criada / criada / criada / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 3/4/3/0/0 | 1.3/3.2/4/—/— | 3 | 0.030 | ok [vacuo] | ok | 1.60 | 3.1 |
| 1 | 10/9/6/4/3 | 1.4/2/2.7/3.2/0.1 | 5 | 0.059 | ok | ok | 1.93 | 32 |
| 2 | 25/24/20/17/13 | 1.2/1.5/1.7/1.8/8.8 | 5 | 0.198 | ok | ok | 1.20 | 7.3 |
| 3 | 30/30/29/29/33 | 2.8/1.4/1.5/1.5/12.4 | 5 | 0.287 | ok | ok | 1.87 | 8.9 |
| 5 | 48/49/48/48/50 | 10.5/9.2/8.7/8.7/11 | 5 | 0.475 | ok | ok | 1.21 | 1.3 |
| 7 | 69/61/56/56/57 | 15.1/10.1/10.5/10.5/9.7 | 5 | 0.554 | reprova | ok | 1.04 | 1.6 |
| 10 | 94/97/88/88/88 | 14.7/14.4/15.7/15.7/6.3 | 5 | 0.871 | reprova | ok | 1.09 | 2.5 |

ordem de Q (desc, empate: W menor): 1 > 3 > 0.5 > 5 > 2 > 10 > 7
argmax = 1 (indice 2/7) | segundo = 3 | corte de C2 = 5 (indice 5/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.290

### S9 — 5 instantes: 2026-08-22T03:00:00Z .. 2026-08-23T03:00:00Z

gargalo por instante: criada / criada / criada / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 4/3/0/0/0 | 3.2/4/—/—/— | 2 | 0.000 | ok [vacuo] | reprova | 1.12 | 1.3 |
| 1 | 9/6/4/3/0 | 2/2.7/3.2/0.1/— | 4 | 0.040 | ok [vacuo] | ok | 1.85 | 32 |
| 2 | 24/20/17/13/9 | 1.5/1.7/1.8/8.8/7.4 | 5 | 0.168 | ok | ok | 4.35 | 5.9 |
| 3 | 30/29/29/33/28 | 1.4/1.5/1.5/12.4/11.8 | 5 | 0.287 | ok | ok | 7.87 | 8.9 |
| 5 | 49/48/48/50/47 | 9.2/8.7/8.7/11/11.7 | 5 | 0.475 | ok | ok | 1.26 | 1.3 |
| 7 | 61/56/56/57/55 | 10.1/10.5/10.5/9.7/10 | 5 | 0.554 | reprova | ok | 1.05 | 1.1 |
| 10 | 97/88/88/88/77 | 14.4/15.7/15.7/6.3/7.2 | 5 | 0.871 | reprova | ok | 2.18 | 2.5 |

ordem de Q (desc, empate: W menor): 3 > 2 > 10 > 1 > 5 > 0.5 > 7
argmax = 3 (indice 4/7) | segundo = 2 | corte de C2 = 5 (indice 5/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.285

### S10 — 5 instantes: 2026-08-22T09:00:00Z .. 2026-08-23T09:00:00Z

gargalo por instante: criada / criada / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 3/0/0/0/0 | 4/—/—/—/— | 1 | 0.000 | ok [vacuo] | reprova | 1.00 | 1 |
| 1 | 6/4/3/0/0 | 2.7/3.2/0.1/—/— | 3 | 0.026 | ok [vacuo] | ok | 2.11 | 32 |
| 2 | 20/17/13/9/7 | 1.7/1.8/8.8/7.4/9.5 | 5 | 0.111 | ok | ok | 4.89 | 5.6 |
| 3 | 29/29/33/28/21 | 1.5/1.5/12.4/11.8/10 | 5 | 0.282 | ok | ok | 7.87 | 8.3 |
| 5 | 48/48/50/47/45 | 8.7/8.7/11/11.7/12.2 | 5 | 0.427 | ok | ok | 1.34 | 1.4 |
| 7 | 56/56/57/55/54 | 10.5/10.5/9.7/10/10.2 | 5 | 0.487 | ok | ok | 1.05 | 1.1 |
| 10 | 88/88/88/77/77 | 15.7/15.7/6.3/7.2/7.2 | 5 | 0.752 | reprova | ok | 2.18 | 2.5 |

ordem de Q (desc, empate: W menor): 3 > 2 > 10 > 1 > 5 > 7 > 0.5
argmax = 3 (indice 4/7) | segundo = 2 | corte de C2 = 7 (indice 6/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.155

### S11 — 5 instantes: 2026-08-22T15:00:00Z .. 2026-08-23T15:00:00Z

gargalo por instante: criada / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 0/0/0/0/0 | —/—/—/—/— | 0 | 0.000 | ok [vacuo] | reprova | — | — |
| 1 | 4/3/0/0/0 | 3.2/0.1/—/—/— | 2 | 0.000 | ok [vacuo] | reprova | 2.77 | 32 |
| 2 | 17/13/9/7/4 | 1.8/8.8/7.4/9.5/0.1 | 5 | 0.077 | ok | ok | 4.89 | 95 |
| 3 | 29/33/28/21/18 | 1.5/12.4/11.8/10/8.8 | 5 | 0.239 | ok | ok | 1.34 | 8.3 |
| 5 | 48/50/47/45/43 | 8.7/11/11.7/12.2/12.8 | 5 | 0.402 | ok | ok | 1.11 | 1.5 |
| 7 | 56/57/55/54/53 | 10.5/9.7/10/10.2/10.4 | 5 | 0.470 | ok | ok | 1.04 | 1.1 |
| 10 | 88/88/77/77/77 | 15.7/6.3/7.2/7.2/7.2 | 5 | 0.658 | reprova | ok | 1.00 | 2.5 |

ordem de Q (desc, empate: W menor): 2 > 1 > 3 > 5 > 7 > 10
argmax = 2 (indice 3/7) | segundo = 1 | corte de C2 = 7 (indice 6/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.140

### S12 — 5 instantes: 2026-08-22T21:00:00Z .. 2026-08-23T21:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 0/0/0/0/0 | —/—/—/—/— | 0 | 0.000 | ok [vacuo] | reprova | — | — |
| 1 | 3/0/0/0/0 | 0.1/—/—/—/— | 1 | 0.000 | ok [vacuo] | reprova | 1.00 | 1 |
| 2 | 13/9/7/4/3 | 8.8/7.4/9.5/0.1/0.1 | 5 | 0.060 | ok | ok | 88.00 | 95 |
| 3 | 33/28/21/18/13 | 12.4/11.8/10/8.8/8.8 | 5 | 0.179 | ok | ok | 1.34 | 1.4 |
| 5 | 50/47/45/43/41 | 11/11.7/12.2/12.8/13.4 | 5 | 0.385 | ok | ok | 1.09 | 1.2 |
| 7 | 57/55/54/53/52 | 9.7/10/10.2/10.4/10.6 | 5 | 0.462 | ok | ok | 1.04 | 1.1 |
| 10 | 88/77/77/77/77 | 6.3/7.2/7.2/7.2/7.2 | 5 | 0.658 | reprova | ok | 1.00 | 1.1 |

ordem de Q (desc, empate: W menor): 2 > 3 > 5 > 7 > 1 > 10
argmax = 2 (indice 3/7) | segundo = 3 | corte de C2 = 7 (indice 6/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.120

### S13 — 5 instantes: 2026-08-23T03:00:00Z .. 2026-08-24T03:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 0/0/0/0/0 | —/—/—/—/— | 0 | 0.000 | ok [vacuo] | reprova | — | — |
| 1 | 0/0/0/0/0 | —/—/—/—/— | 0 | 0.000 | ok [vacuo] | reprova | — | — |
| 2 | 9/7/4/3/0 | 7.4/9.5/0.1/0.1/— | 4 | 0.034 | ok [vacuo] | ok | 79.25 | 95 |
| 3 | 28/21/18/13/9 | 11.8/10/8.8/8.8/7.4 | 5 | 0.154 | ok | ok | 1.14 | 1.6 |
| 5 | 47/45/43/41/38 | 11.7/12.2/12.8/13.4/13.2 | 5 | 0.368 | ok | ok | 1.08 | 1.1 |
| 7 | 55/54/53/52/51 | 10/10.2/10.4/10.6/10.8 | 5 | 0.453 | ok | ok | 1.04 | 1.1 |
| 10 | 77/77/77/77/76 | 7.2/7.2/7.2/7.2/7.3 | 5 | 0.658 | reprova | ok | 1.00 | 1 |

ordem de Q (desc, empate: W menor): 2 > 3 > 5 > 7 > 10
argmax = 2 (indice 3/7) | segundo = 3 | corte de C2 = 7 (indice 6/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.110

### S14 — 5 instantes: 2026-08-23T09:00:00Z .. 2026-08-24T09:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 0/0/0/0/0 | —/—/—/—/— | 0 | 0.000 | ok [vacuo] | reprova | — | — |
| 1 | 0/0/0/0/0 | —/—/—/—/— | 0 | 0.000 | ok [vacuo] | reprova | — | — |
| 2 | 7/4/3/0/0 | 9.5/0.1/0.1/—/— | 3 | 0.026 | ok [vacuo] | ok | 48.00 | 95 |
| 3 | 21/18/13/9/7 | 10/8.8/8.8/7.4/9.5 | 5 | 0.111 | ok | ok | 1.08 | 1.4 |
| 5 | 45/43/41/38/37 | 12.2/12.8/13.4/13.2/12.7 | 5 | 0.350 | ok | ok | 1.04 | 1.1 |
| 7 | 54/53/52/51/50 | 10.2/10.4/10.6/10.8/11 | 5 | 0.444 | ok | ok | 1.04 | 1.1 |
| 10 | 77/77/77/76/76 | 7.2/7.2/7.2/7.3/7.3 | 5 | 0.658 | reprova | ok | 1.01 | 1 |

ordem de Q (desc, empate: W menor): 2 > 3 > 5 > 7 > 10
argmax = 2 (indice 3/7) | segundo = 3 | corte de C2 = 7 (indice 6/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.160

### S15 — 5 instantes: 2026-08-23T15:00:00Z .. 2026-08-24T15:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 0/0/0/0/0 | —/—/—/—/— | 0 | 0.000 | ok [vacuo] | reprova | — | — |
| 1 | 0/0/0/0/0 | —/—/—/—/— | 0 | 0.000 | ok [vacuo] | reprova | — | — |
| 2 | 4/3/0/0/0 | 0.1/0.1/—/—/— | 2 | 0.000 | ok [vacuo] | reprova | 1.00 | 1 |
| 3 | 18/13/9/7/4 | 8.8/8.8/7.4/9.5/0.1 | 5 | 0.077 | ok | ok | 1.19 | 95 |
| 5 | 43/41/38/37/35 | 12.8/13.4/13.2/12.7/12.4 | 5 | 0.325 | ok | ok | 1.04 | 1.1 |
| 7 | 53/52/51/50/50 | 10.4/10.6/10.8/11/11 | 5 | 0.436 | ok | ok | 1.04 | 1.1 |
| 10 | 77/77/76/76/75 | 7.2/7.2/7.3/7.3/7.4 | 5 | 0.650 | reprova | ok | 1.01 | 1 |

ordem de Q (desc, empate: W menor): 3 > 5 > 7 > 10 > 2
argmax = 3 (indice 4/7) | segundo = 5 | corte de C2 = 7 (indice 6/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.130

### S16 — 5 instantes: 2026-08-23T21:00:00Z .. 2026-08-24T21:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 0/0/0/0/13 | —/—/—/—/48.2 | 1 | 0.000 | ok [vacuo] | reprova | 1.00 | 1 |
| 1 | 0/0/0/0/13 | —/—/—/—/48.2 | 1 | 0.000 | ok [vacuo] | reprova | 1.00 | 1 |
| 2 | 3/0/0/0/13 | 0.1/—/—/—/48.2 | 2 | 0.000 | ok [vacuo] | reprova | 2.98 | 482 |
| 3 | 13/9/7/4/16 | 8.8/7.4/9.5/0.1/39.2 | 5 | 0.077 | ok | ok | 1.28 | 392 |
| 5 | 41/38/37/35/46 | 13.4/13.2/12.7/12.4/22.5 | 5 | 0.325 | ok | ok | 1.06 | 1.8 |
| 7 | 52/51/50/50/63 | 10.6/10.8/11/11/18.7 | 5 | 0.436 | ok | ok | 1.02 | 1.8 |
| 10 | 77/76/76/75/86 | 7.2/7.3/7.3/7.4/13.7 | 5 | 0.650 | reprova | ok | 1.01 | 1.9 |

ordem de Q (desc, empate: W menor): 2 > 3 > 5 > 7 > 10 > 0.5 > 1
argmax = 2 (indice 3/7) | segundo = 3 | corte de C2 = 7 (indice 6/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): NAO
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.155

### S17 — 5 instantes: 2026-08-24T03:00:00Z .. 2026-08-25T03:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 0/0/0/13/17 | —/—/—/48.2/50.5 | 2 | 0.000 | ok [vacuo] | reprova | 1.02 | 1 |
| 1 | 0/0/0/13/17 | —/—/—/48.2/50.5 | 2 | 0.000 | ok [vacuo] | reprova | 1.02 | 1 |
| 2 | 0/0/0/13/17 | —/—/—/48.2/50.5 | 2 | 0.000 | ok [vacuo] | reprova | 1.02 | 1 |
| 3 | 9/7/4/16/17 | 7.4/9.5/0.1/39.2/50.5 | 5 | 0.077 | ok | ok | 5.30 | 505 |
| 5 | 38/37/35/46/45 | 13.2/12.7/12.4/22.5/26.4 | 5 | 0.325 | ok | ok | 1.77 | 2.1 |
| 7 | 51/50/50/63/64 | 10.8/11/11/18.7/22 | 5 | 0.436 | ok | ok | 1.70 | 2 |
| 10 | 76/76/75/86/79 | 7.3/7.3/7.4/13.7/17.8 | 5 | 0.650 | reprova | ok | 1.88 | 2.4 |

ordem de Q (desc, empate: W menor): 3 > 10 > 5 > 7 > 0.5 > 1 > 2
argmax = 3 (indice 4/7) | segundo = 10 | corte de C2 = 7 (indice 6/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: NAO
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.165

### S18 — 5 instantes: 2026-08-24T09:00:00Z .. 2026-08-25T09:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 0/0/13/17/30 | —/—/48.2/50.5/44.2 | 3 | 0.104 | ok [vacuo] | ok | 1.07 | 1.1 |
| 1 | 0/0/13/17/43 | —/—/48.2/50.5/45.4 | 3 | 0.104 | ok [vacuo] | ok | 1.05 | 1.1 |
| 2 | 0/0/13/17/43 | —/—/48.2/50.5/45.4 | 3 | 0.104 | ok [vacuo] | ok | 1.05 | 1.1 |
| 3 | 7/4/16/17/43 | 9.5/0.1/39.2/50.5/45.4 | 5 | 0.128 | ok | ok | 4.78 | 505 |
| 5 | 37/35/46/45/64 | 12.7/12.4/22.5/26.4/33.8 | 5 | 0.352 | ok | ok | 2.08 | 2.7 |
| 7 | 50/50/63/64/88 | 11/11/18.7/22/28.4 | 5 | 0.500 | ok | ok | 2.00 | 2.6 |
| 10 | 76/75/86/79/100 | 7.3/7.4/13.7/17.8/25 | 5 | 0.650 | reprova | ok | 2.41 | 3.4 |

ordem de Q (desc, empate: W menor): 3 > 10 > 5 > 7 > 0.5 > 1 > 2
argmax = 3 (indice 4/7) | segundo = 10 | corte de C2 = 7 (indice 6/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: NAO
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.170

### S19 — 5 instantes: 2026-08-24T15:00:00Z .. 2026-08-25T15:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 0/13/17/30/26 | —/48.2/50.5/44.2/42 | 4 | 0.133 | ok [vacuo] | ok | 1.12 | 1.2 |
| 1 | 0/13/17/43/43 | —/48.2/50.5/45.4/45.4 | 4 | 0.133 | ok [vacuo] | ok | 1.07 | 1.1 |
| 2 | 0/13/17/43/43 | —/48.2/50.5/45.4/45.4 | 4 | 0.133 | ok [vacuo] | ok | 1.07 | 1.1 |
| 3 | 4/16/17/43/43 | 0.1/39.2/50.5/45.4/45.4 | 5 | 0.133 | ok | ok | 1.16 | 505 |
| 5 | 35/46/45/64/61 | 12.4/22.5/26.4/33.8/34.6 | 5 | 0.368 | ok | ok | 1.50 | 2.8 |
| 7 | 50/63/64/88/86 | 11/18.7/22/28.4/29.1 | 5 | 0.504 | reprova | ok | 1.52 | 2.6 |
| 10 | 75/86/79/100/100 | 7.4/13.7/17.8/25/25 | 5 | 0.688 | reprova | ok | 1.82 | 3.4 |

ordem de Q (desc, empate: W menor): 10 > 7 > 5 > 3 > 0.5 > 1 > 2
argmax = 10 (indice 7/7) | segundo = 7 | corte de C2 = 5 (indice 5/7)
argmax admissivel por C2 (a): NAO | segundo admissivel: NAO
argmax admissivel por C2+guarda (b): NAO
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: NAO
N1 — theta (200 seeds) = 0.270

### S20 — 5 instantes: 2026-08-24T21:00:00Z .. 2026-08-25T21:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 13/17/30/26/0 | 48.2/50.5/44.2/42/— | 4 | 0.133 | ok [vacuo] | ok | 1.12 | 1.2 |
| 1 | 13/17/43/43/30 | 48.2/50.5/45.4/45.4/44.2 | 5 | 0.194 | ok | ok | 1.06 | 1.1 |
| 2 | 13/17/43/43/43 | 48.2/50.5/45.4/45.4/45.4 | 5 | 0.277 | ok | ok | 1.06 | 1.1 |
| 3 | 16/17/43/43/43 | 39.2/50.5/45.4/45.4/45.4 | 5 | 0.277 | ok | ok | 1.00 | 1.3 |
| 5 | 46/45/64/61/56 | 22.5/26.4/33.8/34.6/36.9 | 5 | 0.368 | ok | ok | 1.31 | 1.6 |
| 7 | 63/64/88/86/84 | 18.7/22/28.4/29.1/29.8 | 5 | 0.542 | reprova | ok | 1.32 | 1.6 |
| 10 | 86/79/100/100/100 | 13.7/17.8/25/25/25 | 5 | 0.688 | reprova | ok | 1.40 | 1.8 |

ordem de Q (desc, empate: W menor): 10 > 7 > 5 > 0.5 > 1 > 2 > 3
argmax = 10 (indice 7/7) | segundo = 7 | corte de C2 = 5 (indice 5/7)
argmax admissivel por C2 (a): NAO | segundo admissivel: NAO
argmax admissivel por C2+guarda (b): NAO
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: NAO
N1 — theta (200 seeds) = 0.280

### S21 — 5 instantes: 2026-08-25T03:00:00Z .. 2026-08-26T03:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 17/30/26/0/4 | 50.5/44.2/42/—/8 | 4 | 0.133 | ok [vacuo] | ok | 1.37 | 6.3 |
| 1 | 17/43/43/30/30 | 50.5/45.4/45.4/44.2/37.5 | 5 | 0.194 | ok | ok | 1.03 | 1.3 |
| 2 | 17/43/43/43/47 | 50.5/45.4/45.4/45.4/42.2 | 5 | 0.301 | ok | ok | 1.00 | 1.2 |
| 3 | 17/43/43/43/47 | 50.5/45.4/45.4/45.4/42.2 | 5 | 0.301 | ok | ok | 1.00 | 1.2 |
| 5 | 45/64/61/56/56 | 26.4/33.8/34.6/36.9/36.6 | 5 | 0.361 | ok | ok | 1.08 | 1.4 |
| 7 | 64/88/86/84/85 | 22/28.4/29.1/29.8/29.2 | 5 | 0.545 | reprova | ok | 1.03 | 1.4 |
| 10 | 79/100/100/100/102 | 17.8/25/25/25/24.8 | 5 | 0.654 | reprova | ok | 1.01 | 1.4 |

ordem de Q (desc, empate: W menor): 0.5 > 5 > 7 > 1 > 10 > 2 > 3
argmax = 0.5 (indice 1/7) | segundo = 5 | corte de C2 = 5 (indice 5/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.280

### S22 — 5 instantes: 2026-08-25T09:00:00Z .. 2026-08-26T09:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |
|--:|---|---|--:|--:|:-:|:-:|--:|--:|
| 0.5 * | 30/26/0/4/9 | 44.2/42/—/8/10.5 | 4 | 0.058 | ok [vacuo] | ok | 4.31 | 5.5 |
| 1 | 43/43/30/30/9 | 45.4/45.4/44.2/37.5/10.5 | 5 | 0.194 | ok | ok | 1.21 | 4.3 |
| 2 | 43/43/43/47/52 | 45.4/45.4/45.4/42.2/39.4 | 5 | 0.303 | ok | ok | 1.08 | 1.2 |
| 3 | 43/43/43/47/52 | 45.4/45.4/45.4/42.2/39.4 | 5 | 0.303 | ok | ok | 1.08 | 1.2 |
| 5 | 64/61/56/56/59 | 33.8/34.6/36.9/36.6/35.8 | 5 | 0.378 | ok | ok | 1.06 | 1.1 |
| 7 | 88/86/84/85/89 | 28.4/29.1/29.8/29.2/28.3 | 5 | 0.571 | reprova | ok | 1.03 | 1.1 |
| 10 | 100/100/100/102/106 | 25/25/25/24.8/24.5 | 5 | 0.679 | reprova | ok | 1.01 | 1 |

ordem de Q (desc, empate: W menor): 0.5 > 1 > 2 > 3 > 5 > 7 > 10
argmax = 0.5 (indice 1/7) | segundo = 1 | corte de C2 = 5 (indice 5/7)
argmax admissivel por C2 (a): SIM | segundo admissivel: SIM
argmax admissivel por C2+guarda (b): SIM
N0 — admissivel e prefixo: SIM | cobertura monotona em W por instante: SIM | na mediana: SIM | corte a direita do argmax: SIM
N1 — theta (200 seeds) = 0.205

## 3. Sintese

grades medidas: 25 | degeneradas (C2 nao admite nenhum W): 0
grades com argmax INADMISSIVEL por C2 (a, governante): 2 — S19, S20
grades com segundo INADMISSIVEL por C2: 4 — S17, S18, S19, S20
grades com argmax INADMISSIVEL por C2+guarda (b): 3 — S16, S19, S20
argmax distintos entre as 25: 0.5, 3, 1, 2, 10
cortes de C2 distintos entre as 25: 5, 3, 7
familia deslizante S1..S22: janelas DISTINTAS por argmax: 0.5, 2, 3, 1, 10 (NAO sao 22 medicoes independentes — 4 de 5 instantes sao comuns a vizinhas)
N0 — grades em que o admissivel NAO e prefixo: nenhuma
N0 — grades em que a cobertura NAO e monotona em W por instante: nenhuma
N0 — grades em que o corte NAO fica a direita do argmax: S19, S20
N1 — theta medio = 0.2470 +/- 0.0899 | min = 0.110 | max = 0.400 | seeds por grade = 200
N1 — limiar de poder pre-registrado: theta >= 0,100. Atingido? SIM
vacuidade (OP-450) — grades em que algum W admitido por C2 tem n = 0 em algum instante: 19
Q infinito (P25 = 0) — ocorrencias: nenhuma

CRITERIO DE MORTE — veredito literal (todas as 25): nao dispara
CRITERIO DE MORTE — veredito nao-degenerado (GOVERNANTE, pre-registro 1.4): nao dispara

* W = 0,5d marcado em toda tabela em que aparece (RC-T-106 achado 3).

## research/tarefas/T-114/outbox/codigo/medir-c2-selecao.js

#!/usr/bin/env node
"use strict";
// T-114 — o argmax de Q cai alguma vez ACIMA do corte de C2, fora do conjunto definidor?
//
// Entrada UNICA: a cadeia congelada do bloco `csv` de "Dados transcritos 2" de
// bundle/instrucoes.md, cujo sha256 e conferido aqui dentro antes de qualquer conta.
// Nao le o repositorio vivo, nao usa rede, nao escreve arquivo nenhum (so stdout).
//
// `vazaoAsOf`, `mediana`, `horas` e `GRADE_W` sao COPIA VERBATIM de "Dados transcritos 1"
// (replay.js de T-106, sha256 dd7b0433...). `carregarCadeias`, `grade` e `main` de la NAO
// foram copiados: eles leem `research/tarefas/` vivo, o que e leitura fora do bundle
// (Instrucoes, ponto 3).

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const BUNDLE = path.resolve(__dirname, "..", "..", "bundle");
const SHA_CADEIA = "af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919";

/* ------------------------------------------------------------------ *
 * BLOCO VERBATIM — replay.js de T-106, "Dados transcritos 1"
 * ------------------------------------------------------------------ */
const HORA = 3_600_000;
const DIA = 24 * HORA;
const TERMINAIS = new Set(["concluida", "falhou", "cancelada"]);
const horas = (ms) => Math.round((ms / HORA) * 10) / 10;

function mediana(v) {
  if (!v.length) return null;
  const s = [...v].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

const GRADE_W = [0.5, 1, 2, 3, 5, 7, 10];

function vazaoAsOf(cadeias, T, gradeW = GRADE_W) {
  const janelas = gradeW.map((w) => ({ w, ms: w * DIA }));
  const porEstado = new Map();
  const paradas = [];
  const acc = (estado) => {
    let a = porEstado.get(estado);
    if (!a) {
      a = { estado, total_ms: 0, passagens: 0, aberto_ms: 0, abertas: 0, rec: new Map() };
      for (const j of janelas) a.rec.set(j.w, []);
      porEstado.set(estado, a);
    }
    return a;
  };

  for (const c of cadeias) {
    const ev = c.eventos.filter((e) => Number.isFinite(e.at) && e.at <= T);
    if (!ev.length) continue;
    for (let i = 0; i < ev.length - 1; i += 1) {
      const estado = i === 0 ? "criada" : ev[i].destino;
      const dt = ev[i + 1].at - ev[i].at;
      if (!estado || !Number.isFinite(dt) || dt < 0) continue;
      const a = acc(estado);
      a.total_ms += dt; a.passagens += 1;
      const fim = ev[i + 1].at;
      for (const j of janelas) if (fim > T - j.ms && fim <= T) a.rec.get(j.w).push(dt);
    }
    const status = ev.length === 1 ? "criada" : ev.at(-1).destino;
    const ultimo = ev.at(-1).at;
    if (!status) continue;
    if (!TERMINAIS.has(status)) {
      const aberto = Math.max(0, T - ultimo);
      const a = acc(status);
      a.total_ms += aberto; a.passagens += 1; a.aberto_ms += aberto; a.abertas += 1;
      paradas.push({ id: c.id, estado: status, horas: horas(aberto) });
    }
  }

  paradas.sort((a, b) => b.horas - a.horas);
  const espera = [...porEstado.values()].map((x) => {
    const fechadas = x.passagens - x.abertas;
    const linha = {
      estado: x.estado,
      horas: horas(x.total_ms),
      passagens: x.passagens,
      media_horas: horas(x.total_ms / x.passagens),
      abertas: x.abertas,
      aberto_horas: horas(x.aberto_ms),
      media_horas_fechadas: fechadas > 0 ? horas((x.total_ms - x.aberto_ms) / fechadas) : null,
      janela: {},
    };
    for (const j of janelas) {
      const v = x.rec.get(j.w);
      linha.janela[j.w] = {
        n: v.length,
        cobertura: x.passagens ? v.length / x.passagens : null,
        media_recente_horas: v.length ? horas(v.reduce((s, d) => s + d, 0) / v.length) : null,
        mediana_recente_horas: v.length ? horas(mediana(v)) : null,
        max_recente_horas: v.length ? horas(Math.max(...v)) : null,
      };
    }
    return linha;
  }).sort((a, b) => b.horas - a.horas);

  return { em: new Date(T).toISOString(), espera_por_estado: espera, gargalo: espera[0] || null, paradas };
}
/* ------------------------- fim do bloco verbatim ------------------------- */

/* --------------------------- entrada congelada --------------------------- */
// Extrai o bloco ` ```csv ` de "Dados transcritos 2" e confere o sha256 declarado.
function carregarCadeiaCongelada() {
  const bruto = fs.readFileSync(path.join(BUNDLE, "instrucoes.md"), "utf8");
  const linhas = bruto.split(/\r?\n/);
  const cerca = "`".repeat(3);
  let ini = -1;
  for (let i = 0; i < linhas.length; i += 1) {
    if (linhas[i] === `${cerca}csv`) { ini = i + 1; break; }
  }
  if (ini < 0) throw new Error("bloco csv de Dados transcritos 2 nao encontrado");
  let fim = ini;
  while (fim < linhas.length && linhas[fim] !== cerca) fim += 1;
  const corpo = `${linhas.slice(ini, fim).join("\n")}\n`;
  const sha = crypto.createHash("sha256").update(corpo).digest("hex");
  if (sha !== SHA_CADEIA) throw new Error(`sha256 da cadeia diverge: ${sha}`);

  const porId = new Map();
  for (const l of corpo.trim().split("\n")) {
    const [id, at, destino] = l.split(",");
    if (!porId.has(id)) porId.set(id, { id, eventos: [] });
    porId.get(id).eventos.push({ at: Date.parse(at), destino: destino || null });
  }
  return { cadeias: [...porId.values()], sha, bytes: Buffer.byteLength(corpo), linhas: corpo.trim().split("\n").length };
}

/* ----------------------------- estatistica ------------------------------ */
// Quantil por interpolacao linear tipo 7 — RES-T-107 secao 1.3, formula fechada integral.
function quantil7(valores, p) {
  const s = [...valores].sort((a, b) => a - b);
  const m = s.length;
  if (!m) return null;
  if (m === 1) return s[0];
  const h = (m - 1) * p;
  const f = Math.floor(h);
  if (f + 1 >= m) return s[m - 1];
  return s[f] + (h - f) * (s[f + 1] - s[f]);
}

// Q(W) = P75/P25 sobre os instantes com n >= 1. Pre-registro 1.3 item 3 e 1.4.
function calcularQ(serie) {
  const v = serie.filter((x) => x !== null && x !== undefined);
  if (!v.length) return { Q: null, m: 0, p25: null, p75: null };
  const p25 = quantil7(v, 0.25);
  const p75 = quantil7(v, 0.75);
  return { Q: p25 === 0 ? Infinity : p75 / p25, m: v.length, p25, p75 };
}

// Ordenacao decrescente em Q; empate resolve pelo W MENOR (RES-T-113 sec. 4 / C3).
function ordenar(qPorW) {
  return GRADE_W
    .filter((w) => qPorW[w].Q !== null)
    .sort((a, b) => (qPorW[b].Q - qPorW[a].Q) || (a - b));
}

/* -------------------------------- grades -------------------------------- */
const iso = (ms) => new Date(ms).toISOString().replace(".000Z", "Z");

const G1 = [
  "2026-08-25T06:00:00Z", "2026-08-25T12:00:00Z", "2026-08-25T18:00:00Z",
  "2026-08-26T00:00:00Z", "2026-08-26T06:00:00Z", "2026-08-26T12:00:00Z",
];
const G2 = ["20", "21", "22", "23", "24"].map((d) => `2026-08-${d}T15:00:00Z`);
const G3 = (() => {
  const out = [];
  for (let t = Date.parse("2026-08-20T03:00:00Z"); t <= Date.parse("2026-08-26T09:00:00Z"); t += 6 * HORA) {
    out.push(iso(t));
  }
  return out;
})();
const S = [];
for (let k = 0; k + 5 <= G3.length; k += 1) S.push({ nome: `S${k + 1}`, instantes: G3.slice(k, k + 5) });

const GRADES = [
  { nome: "G1", instantes: G1 },
  { nome: "G2", instantes: G2 },
  { nome: "G3", instantes: G3 },
  ...S,
];

// Conjunto DEFINIDOR (Instrucoes) — instantes proibidos. Conferido em codigo, nao suposto.
const DEFINIDOR = new Set([
  ...["20", "21", "22", "23", "24"].map((d) => `2026-08-${d}T12:00:00Z`),
  ...(() => {
    const o = [];
    for (let t = Date.parse("2026-08-20T00:00:00Z"); t <= Date.parse("2026-08-25T00:00:00Z"); t += 6 * HORA) o.push(iso(t));
    return o;
  })(),
]);

/* --------------------------------- N1 ----------------------------------- */
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function embaralhar(v, rnd) {
  const a = [...v];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ------------------------------- medicao -------------------------------- */
function medirGrade(cadeias, instantes) {
  const saidas = instantes.map((s) => vazaoAsOf(cadeias, Date.parse(s)));
  const gargalos = saidas.map((x) => x.gargalo);
  const porW = {};
  for (const w of GRADE_W) {
    const cel = gargalos.map((g) => (g ? g.janela[w] : { n: 0, cobertura: null, media_recente_horas: null }));
    const n = cel.map((c) => c.n);
    const cobertura = cel.map((c) => c.cobertura);
    const s = cel.map((c) => c.media_recente_horas);
    const covMed = mediana(cobertura.filter((x) => x !== null));
    const q = calcularQ(s);
    const validos = s.filter((x) => x !== null && x > 0);
    porW[w] = {
      w, n, cobertura, s, covMediana: covMed,
      c2: covMed !== null && covMed <= 0.5,
      guarda: q.m >= 3,             // RES-T-106 sec. 1.4: m < 3 => W inadmissivel
      vacuo: n.some((x) => x === 0), // OP-450: admitido com n = 0 em algum instante
      A: validos.length ? Math.round((Math.max(...validos) / Math.min(...validos)) * 10) / 10 : null,
      ...q,
    };
  }
  const ordem = ordenar(porW);
  const admissiveis = GRADE_W.filter((w) => porW[w].c2);
  const corte = admissiveis.length ? admissiveis[admissiveis.length - 1] : null;
  // N0: prefixo? monotonia da cobertura em W, por instante e na mediana.
  const prefixo = admissiveis.length === 0
    || GRADE_W.slice(0, admissiveis.length).every((w, i) => w === admissiveis[i]);
  let monoInstante = true;
  for (let t = 0; t < instantes.length; t += 1) {
    for (let i = 1; i < GRADE_W.length; i += 1) {
      const a = porW[GRADE_W[i - 1]].cobertura[t];
      const b = porW[GRADE_W[i]].cobertura[t];
      if (a !== null && b !== null && b < a) monoInstante = false;
    }
  }
  let monoMediana = true;
  for (let i = 1; i < GRADE_W.length; i += 1) {
    const a = porW[GRADE_W[i - 1]].covMediana;
    const b = porW[GRADE_W[i]].covMediana;
    if (a !== null && b !== null && b < a) monoMediana = false;
  }
  return {
    instantes, gargalos: gargalos.map((g) => (g ? g.estado : null)), porW, ordem,
    admissiveis, corte, prefixo, monoInstante, monoMediana,
    argmax: ordem[0] ?? null,
    segundo: ordem[1] ?? null,
    degenerada: admissiveis.length === 0,
  };
}

function n1(grade, seeds) {
  const { instantes, porW } = grade;
  const reprovados = new Set(GRADE_W.filter((w) => !porW[w].c2));
  // matriz [instante][indice de W] dos s, nulos inclusive (preserva a marginal por instante)
  const M = instantes.map((_, t) => GRADE_W.map((w) => porW[w].s[t]));
  let acertos = 0;
  for (let seed = 1; seed <= seeds; seed += 1) {
    const rnd = mulberry32(seed);
    const perm = M.map((linha) => embaralhar(linha, rnd));
    const q = {};
    for (let i = 0; i < GRADE_W.length; i += 1) {
      q[GRADE_W[i]] = calcularQ(perm.map((linha) => linha[i]));
    }
    const ordem = ordenar(q);
    if (ordem.length && reprovados.has(ordem[0])) acertos += 1;
  }
  return acertos / seeds;
}

/* ---------------------------- ground truth ------------------------------ */
const GT = {
  instantes: ["20", "21", "22", "23", "24"].map((d) => `2026-08-${d}T12:00:00Z`),
  estados: ["criada", "criada", "criada", "contexto_pendente", "contexto_pendente"],
  n: { 0.5: [6, 6, 0, 0, 0], 1: [9, 14, 6, 0, 0], 2: [18, 23, 20, 6, 0], 3: [28, 32, 29, 21, 6], 5: [36, 47, 48, 44, 36], 7: [56, 69, 56, 54, 50], 10: [77, 91, 88, 77, 76] },
  cov: { 0.5: 0.000, 1: 0.059, 2: 0.198, 3: 0.287, 5: 0.450, 7: 0.554, 10: 0.871 },
  A: { 0.5: 3.2, 1: 2.7, 2: 8.2, 3: 9.1, 5: 1.8, 7: 2.0, 10: 2.5 },
  Q: { 0.5: 1.71, 1: 1.74, 2: 3.75, 3: 3.13, 5: 1.07, 7: 1.60, 10: 2.15 },
  m: { 0.5: 2, 1: 3, 2: 4, 3: 5, 5: 5, 7: 5, 10: 5 },
};

function verificarGroundTruth(cadeias, out) {
  const g = medirGrade(cadeias, GT.instantes);
  let ok = 0; let falhas = 0; const detalhe = [];
  const cmp = (rotulo, esperado, obtido) => {
    const bate = esperado === obtido;
    if (bate) ok += 1; else { falhas += 1; detalhe.push(`${rotulo}: esperado ${esperado}, obtido ${obtido}`); }
  };
  GT.estados.forEach((e, i) => cmp(`estado[${i}]`, e, g.gargalos[i]));
  for (const w of GRADE_W) {
    GT.n[w].forEach((e, i) => cmp(`n(${w})[${i}]`, e, g.porW[w].n[i]));
    cmp(`cov(${w})`, GT.cov[w].toFixed(3), g.porW[w].covMediana === null ? "-" : g.porW[w].covMediana.toFixed(3));
    cmp(`A(${w})`, GT.A[w], g.porW[w].A);
    cmp(`Q(${w})`, GT.Q[w].toFixed(2), Number.isFinite(g.porW[w].Q) ? g.porW[w].Q.toFixed(2) : String(g.porW[w].Q));
    cmp(`m(${w})`, GT.m[w], g.porW[w].m);
  }
  out.push("## 0. GROUND TRUTH — grade primaria ja publicada, celula a celula");
  out.push("");
  out.push(`estados por instante obtidos: ${g.gargalos.join(" / ")}`);
  out.push(`estados por instante publicados: ${GT.estados.join(" / ")}`);
  out.push("");
  out.push("| W (d) | n por instante (obtido) | n publicado | cob. med. obtida | publicada | A obtido | publicado | Q obtido | publicado | m obtido | publicado |");
  out.push("|--:|---|---|--:|--:|--:|--:|--:|--:|--:|--:|");
  for (const w of GRADE_W) {
    const p = g.porW[w];
    out.push(`| ${w} | ${p.n.join("/")} | ${GT.n[w].join("/")} | ${p.covMediana.toFixed(3)} | ${GT.cov[w].toFixed(3)} | ${p.A} | ${GT.A[w]} | ${Number.isFinite(p.Q) ? p.Q.toFixed(2) : p.Q} | ${GT.Q[w].toFixed(2)} | ${p.m} | ${GT.m[w]} |`);
  }
  out.push("");
  out.push(`**celulas conferidas: ${ok + falhas} | iguais: ${ok} | divergentes: ${falhas}**`);
  if (falhas) { out.push(""); out.push("DIVERGENCIAS:"); for (const d of detalhe) out.push(`- ${d}`); }
  out.push("");
  return falhas === 0;
}

/* --------------------------------- main --------------------------------- */
function main() {
  const out = [];
  const { cadeias, sha, bytes, linhas } = carregarCadeiaCongelada();
  out.push("# T-114 — saida bruta de medir-c2-selecao.js");
  out.push("");
  out.push(`cadeia congelada: ${linhas} linhas, ${bytes} B, ${cadeias.length} tarefas, sha256 ${sha} (CONFERIDO contra o valor das Instrucoes)`);
  out.push("");

  const gtOk = verificarGroundTruth(cadeias, out);
  if (!gtOk) {
    out.push("GROUND TRUTH FALHOU — nenhum resultado deste programa vale (papel, secao 3). Abortando.");
    process.stdout.write(`${out.join("\n")}\n`);
    process.exitCode = 1;
    return;
  }

  // Conferencia em codigo: nenhuma grade toca o conjunto definidor.
  const colisoes = [];
  for (const gr of GRADES) for (const t of gr.instantes) if (DEFINIDOR.has(t)) colisoes.push(`${gr.nome}:${t}`);
  out.push("## 1. Conferencia das grades contra o conjunto definidor");
  out.push("");
  out.push(`grades: ${GRADES.length} | G1 ${G1.length} | G2 ${G2.length} | G3 ${G3.length} | S1..S${S.length} de 5 cada`);
  out.push(`instantes definidores testados (grade primaria + secundaria): ${DEFINIDOR.size}`);
  out.push(`colisoes: ${colisoes.length ? colisoes.join(", ") : "NENHUMA"}`);
  out.push(`G2 contido em G3: ${G2.every((t) => G3.includes(t)) ? "SIM (declarado nas Instrucoes)" : "NAO"}`);
  out.push("");

  const SEEDS = 200;
  const resultados = [];
  out.push("## 2. Por grade");
  out.push("");
  for (const gr of GRADES) {
    const g = medirGrade(cadeias, gr.instantes);
    const theta = n1(g, SEEDS);
    const iArg = GRADE_W.indexOf(g.argmax);
    const iCorte = g.corte === null ? -1 : GRADE_W.indexOf(g.corte);
    const r = { nome: gr.nome, g, theta, iArg, iCorte };
    resultados.push(r);
    out.push(`### ${gr.nome} — ${gr.instantes.length} instantes: ${gr.instantes[0]} .. ${gr.instantes.at(-1)}`);
    out.push("");
    out.push(`gargalo por instante: ${g.gargalos.join(" / ")}`);
    out.push("");
    out.push("| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |");
    out.push("|--:|---|---|--:|--:|:-:|:-:|--:|--:|");
    for (const w of GRADE_W) {
      const p = g.porW[w];
      const marca = w === 0.5 ? " *" : "";
      const vac = p.vacuo && p.c2 ? " [vacuo]" : "";
      out.push(`| ${w}${marca} | ${p.n.join("/")} | ${p.s.map((x) => (x === null ? "—" : x)).join("/")} | ${p.m} | ${p.covMediana === null ? "—" : p.covMediana.toFixed(3)} | ${p.c2 ? "ok" : "reprova"}${vac} | ${p.guarda ? "ok" : "reprova"} | ${p.Q === null ? "—" : (Number.isFinite(p.Q) ? p.Q.toFixed(2) : "INF")} | ${p.A === null ? "—" : p.A} |`);
    }
    out.push("");
    out.push(`ordem de Q (desc, empate: W menor): ${g.ordem.join(" > ")}`);
    out.push(`argmax = ${g.argmax} (indice ${iArg + 1}/7) | segundo = ${g.segundo} | corte de C2 = ${g.corte === null ? "NENHUM (degenerada)" : `${g.corte} (indice ${iCorte + 1}/7)`}`);
    out.push(`argmax admissivel por C2 (a): ${g.argmax === null ? "—" : (g.porW[g.argmax].c2 ? "SIM" : "NAO")} | segundo admissivel: ${g.segundo === null ? "—" : (g.porW[g.segundo].c2 ? "SIM" : "NAO")}`);
    out.push(`argmax admissivel por C2+guarda (b): ${g.argmax === null ? "—" : ((g.porW[g.argmax].c2 && g.porW[g.argmax].guarda) ? "SIM" : "NAO")}`);
    out.push(`N0 — admissivel e prefixo: ${g.prefixo ? "SIM" : "NAO"} | cobertura monotona em W por instante: ${g.monoInstante ? "SIM" : "NAO"} | na mediana: ${g.monoMediana ? "SIM" : "NAO"} | corte a direita do argmax: ${iCorte >= iArg ? "SIM" : "NAO"}`);
    out.push(`N1 — theta (${SEEDS} seeds) = ${theta.toFixed(3)}`);
    out.push("");
  }

  // Sintese
  out.push("## 3. Sintese");
  out.push("");
  const naoDegeneradas = resultados.filter((r) => !r.g.degenerada);
  const argmaxInadmissivel = naoDegeneradas.filter((r) => r.g.argmax !== null && !r.g.porW[r.g.argmax].c2);
  const segundoInadmissivel = naoDegeneradas.filter((r) => r.g.segundo !== null && !r.g.porW[r.g.segundo].c2);
  const argmaxInadmissivelB = naoDegeneradas.filter((r) => r.g.argmax !== null && !(r.g.porW[r.g.argmax].c2 && r.g.porW[r.g.argmax].guarda));
  const argmaxDistintos = [...new Set(resultados.map((r) => r.g.argmax))];
  const cortesDistintos = [...new Set(resultados.map((r) => r.g.corte))];
  const sFamilia = resultados.filter((r) => r.nome.startsWith("S"));
  const argmaxFamilia = [...new Set(sFamilia.map((r) => r.g.argmax))];
  const thetas = resultados.map((r) => r.theta);
  const media = thetas.reduce((a, b) => a + b, 0) / thetas.length;
  const sigma = Math.sqrt(thetas.reduce((a, b) => a + (b - media) ** 2, 0) / thetas.length);

  out.push(`grades medidas: ${resultados.length} | degeneradas (C2 nao admite nenhum W): ${resultados.length - naoDegeneradas.length}`);
  out.push(`grades com argmax INADMISSIVEL por C2 (a, governante): ${argmaxInadmissivel.length}${argmaxInadmissivel.length ? ` — ${argmaxInadmissivel.map((r) => r.nome).join(", ")}` : ""}`);
  out.push(`grades com segundo INADMISSIVEL por C2: ${segundoInadmissivel.length}${segundoInadmissivel.length ? ` — ${segundoInadmissivel.map((r) => r.nome).join(", ")}` : ""}`);
  out.push(`grades com argmax INADMISSIVEL por C2+guarda (b): ${argmaxInadmissivelB.length}${argmaxInadmissivelB.length ? ` — ${argmaxInadmissivelB.map((r) => r.nome).join(", ")}` : ""}`);
  out.push(`argmax distintos entre as 25: ${argmaxDistintos.join(", ")}`);
  out.push(`cortes de C2 distintos entre as 25: ${cortesDistintos.join(", ")}`);
  out.push(`familia deslizante S1..S${sFamilia.length}: janelas DISTINTAS por argmax: ${argmaxFamilia.join(", ")} (NAO sao 22 medicoes independentes — 4 de 5 instantes sao comuns a vizinhas)`);
  out.push(`N0 — grades em que o admissivel NAO e prefixo: ${resultados.filter((r) => !r.g.prefixo).map((r) => r.nome).join(", ") || "nenhuma"}`);
  out.push(`N0 — grades em que a cobertura NAO e monotona em W por instante: ${resultados.filter((r) => !r.g.monoInstante).map((r) => r.nome).join(", ") || "nenhuma"}`);
  out.push(`N0 — grades em que o corte NAO fica a direita do argmax: ${resultados.filter((r) => r.iCorte < r.iArg).map((r) => r.nome).join(", ") || "nenhuma"}`);
  out.push(`N1 — theta medio = ${media.toFixed(4)} +/- ${sigma.toFixed(4)} | min = ${Math.min(...thetas).toFixed(3)} | max = ${Math.max(...thetas).toFixed(3)} | seeds por grade = ${SEEDS}`);
  out.push(`N1 — limiar de poder pre-registrado: theta >= 0,100. Atingido? ${media >= 0.1 ? "SIM" : "NAO"}`);
  out.push(`vacuidade (OP-450) — grades em que algum W admitido por C2 tem n = 0 em algum instante: ${resultados.filter((r) => GRADE_W.some((w) => r.g.porW[w].c2 && r.g.porW[w].vacuo)).length}`);
  out.push(`Q infinito (P25 = 0) — ocorrencias: ${resultados.flatMap((r) => GRADE_W.filter((w) => r.g.porW[w].Q === Infinity).map((w) => `${r.nome}:W=${w}`)).join(", ") || "nenhuma"}`);
  out.push("");
  const disparaLiteral = resultados.every((r) => r.g.argmax !== null && r.g.porW[r.g.argmax].c2 && r.g.segundo !== null && r.g.porW[r.g.segundo].c2);
  const disparaNaoDeg = naoDegeneradas.every((r) => r.g.argmax !== null && r.g.porW[r.g.argmax].c2 && r.g.segundo !== null && r.g.porW[r.g.segundo].c2);
  out.push(`CRITERIO DE MORTE — veredito literal (todas as 25): ${disparaLiteral ? "DISPARA" : "nao dispara"}`);
  out.push(`CRITERIO DE MORTE — veredito nao-degenerado (GOVERNANTE, pre-registro 1.4): ${disparaNaoDeg ? "DISPARA" : "nao dispara"}`);
  out.push("");
  out.push("* W = 0,5d marcado em toda tabela em que aparece (RC-T-106 achado 3).");

  process.stdout.write(`${out.join("\n")}\n`);
}

main();

## research/tarefas/T-115/outbox/codigo/perturbar-argmax.js

#!/usr/bin/env node
"use strict";
// T-115 — o argmax inadmissivel de S19 e S20 sobrevive a perturbacao da ordem do
// arredondamento de `horas()`?
//
// Entrada UNICA: `bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`,
// cujo sha256 e conferido aqui dentro antes de qualquer conta. Nao le o repositorio vivo, nao
// usa rede, e escreve so em stdout.
//
// NUCLEO DE MEDICAO COPIADO VERBATIM de `COD-T-114`
// (`bundle/arquivos/research/tarefas/T-114/outbox/codigo/medir-c2-selecao.js`,
// sha256 1a4f5859c702be0f9cdc1820b263d9e0f9e6cca53f38052e10e70ab33198c452), como as Instrucoes
// ponto 3 mandam: `HORA`, `DIA`, `TERMINAIS`, `horas`, `mediana`, `GRADE_W`, `vazaoAsOf`,
// `quantil7`, `calcularQ`, `ordenar`, `iso`, `G1`, `G2`, `G3`, `S`, `GRADES`, `DEFINIDOR`,
// `mulberry32`, `embaralhar`, `medirGrade`, `GT`, `verificarGroundTruth` e o corpo de `main`.
// Reimplementar do zero confundiria "a perturbacao mudou o argmax" com "a minha implementacao
// difere da dele".
//
// A verbatimidade NAO e afirmada, e CONFERIDA: `conferirVerbatim()` extrai cada declaracao
// nomeada dos dois arquivos e compara string a string, e imprime o resultado no output.
//
// O que e NOVO nesta tarefa, e so isto: `perturbar`, `fracao`, `estatBloco`, `AMPLITUDES`,
// `SEEDS_POR_BLOCO`, `BLOCOS` e a secao de relatorio.

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const BUNDLE = path.resolve(__dirname, "..", "..", "bundle");
const ARQ = path.join(BUNDLE, "arquivos", "research", "tarefas", "T-114", "outbox");
const CADEIA_CSV = path.join(ARQ, "tabelas", "cadeia_congelada.csv");
const MEDICAO_TXT = path.join(ARQ, "tabelas", "medicao.txt");
const COD_T114 = path.join(ARQ, "codigo", "medir-c2-selecao.js");

const SHA_CADEIA = "af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919";
const SHA_MEDICAO = "22d5a540c6bb841bac394e0c6ba22e61628db6faade4a7adcc96a006d08ac964";
const SHA_COD = "1a4f5859c702be0f9cdc1820b263d9e0f9e6cca53f38052e10e70ab33198c452";

/* ------------------------------------------------------------------ *
 * BLOCO VERBATIM — de COD-T-114, que por sua vez o traz verbatim de
 * replay.js de T-106 (sha256 dd7b0433... declarado la)
 * ------------------------------------------------------------------ */
const HORA = 3_600_000;
const DIA = 24 * HORA;
const TERMINAIS = new Set(["concluida", "falhou", "cancelada"]);
const horas = (ms) => Math.round((ms / HORA) * 10) / 10;

function mediana(v) {
  if (!v.length) return null;
  const s = [...v].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

const GRADE_W = [0.5, 1, 2, 3, 5, 7, 10];

function vazaoAsOf(cadeias, T, gradeW = GRADE_W) {
  const janelas = gradeW.map((w) => ({ w, ms: w * DIA }));
  const porEstado = new Map();
  const paradas = [];
  const acc = (estado) => {
    let a = porEstado.get(estado);
    if (!a) {
      a = { estado, total_ms: 0, passagens: 0, aberto_ms: 0, abertas: 0, rec: new Map() };
      for (const j of janelas) a.rec.set(j.w, []);
      porEstado.set(estado, a);
    }
    return a;
  };

  for (const c of cadeias) {
    const ev = c.eventos.filter((e) => Number.isFinite(e.at) && e.at <= T);
    if (!ev.length) continue;
    for (let i = 0; i < ev.length - 1; i += 1) {
      const estado = i === 0 ? "criada" : ev[i].destino;
      const dt = ev[i + 1].at - ev[i].at;
      if (!estado || !Number.isFinite(dt) || dt < 0) continue;
      const a = acc(estado);
      a.total_ms += dt; a.passagens += 1;
      const fim = ev[i + 1].at;
      for (const j of janelas) if (fim > T - j.ms && fim <= T) a.rec.get(j.w).push(dt);
    }
    const status = ev.length === 1 ? "criada" : ev.at(-1).destino;
    const ultimo = ev.at(-1).at;
    if (!status) continue;
    if (!TERMINAIS.has(status)) {
      const aberto = Math.max(0, T - ultimo);
      const a = acc(status);
      a.total_ms += aberto; a.passagens += 1; a.aberto_ms += aberto; a.abertas += 1;
      paradas.push({ id: c.id, estado: status, horas: horas(aberto) });
    }
  }

  paradas.sort((a, b) => b.horas - a.horas);
  const espera = [...porEstado.values()].map((x) => {
    const fechadas = x.passagens - x.abertas;
    const linha = {
      estado: x.estado,
      horas: horas(x.total_ms),
      passagens: x.passagens,
      media_horas: horas(x.total_ms / x.passagens),
      abertas: x.abertas,
      aberto_horas: horas(x.aberto_ms),
      media_horas_fechadas: fechadas > 0 ? horas((x.total_ms - x.aberto_ms) / fechadas) : null,
      janela: {},
    };
    for (const j of janelas) {
      const v = x.rec.get(j.w);
      linha.janela[j.w] = {
        n: v.length,
        cobertura: x.passagens ? v.length / x.passagens : null,
        media_recente_horas: v.length ? horas(v.reduce((s, d) => s + d, 0) / v.length) : null,
        mediana_recente_horas: v.length ? horas(mediana(v)) : null,
        max_recente_horas: v.length ? horas(Math.max(...v)) : null,
      };
    }
    return linha;
  }).sort((a, b) => b.horas - a.horas);

  return { em: new Date(T).toISOString(), espera_por_estado: espera, gargalo: espera[0] || null, paradas };
}

function quantil7(valores, p) {
  const s = [...valores].sort((a, b) => a - b);
  const m = s.length;
  if (!m) return null;
  if (m === 1) return s[0];
  const h = (m - 1) * p;
  const f = Math.floor(h);
  if (f + 1 >= m) return s[m - 1];
  return s[f] + (h - f) * (s[f + 1] - s[f]);
}

function calcularQ(serie) {
  const v = serie.filter((x) => x !== null && x !== undefined);
  if (!v.length) return { Q: null, m: 0, p25: null, p75: null };
  const p25 = quantil7(v, 0.25);
  const p75 = quantil7(v, 0.75);
  return { Q: p25 === 0 ? Infinity : p75 / p25, m: v.length, p25, p75 };
}

function ordenar(qPorW) {
  return GRADE_W
    .filter((w) => qPorW[w].Q !== null)
    .sort((a, b) => (qPorW[b].Q - qPorW[a].Q) || (a - b));
}

const iso = (ms) => new Date(ms).toISOString().replace(".000Z", "Z");

const G1 = [
  "2026-08-25T06:00:00Z", "2026-08-25T12:00:00Z", "2026-08-25T18:00:00Z",
  "2026-08-26T00:00:00Z", "2026-08-26T06:00:00Z", "2026-08-26T12:00:00Z",
];
const G2 = ["20", "21", "22", "23", "24"].map((d) => `2026-08-${d}T15:00:00Z`);
const G3 = (() => {
  const out = [];
  for (let t = Date.parse("2026-08-20T03:00:00Z"); t <= Date.parse("2026-08-26T09:00:00Z"); t += 6 * HORA) {
    out.push(iso(t));
  }
  return out;
})();
const S = [];
for (let k = 0; k + 5 <= G3.length; k += 1) S.push({ nome: `S${k + 1}`, instantes: G3.slice(k, k + 5) });

const GRADES = [
  { nome: "G1", instantes: G1 },
  { nome: "G2", instantes: G2 },
  { nome: "G3", instantes: G3 },
  ...S,
];

const DEFINIDOR = new Set([
  ...["20", "21", "22", "23", "24"].map((d) => `2026-08-${d}T12:00:00Z`),
  ...(() => {
    const o = [];
    for (let t = Date.parse("2026-08-20T00:00:00Z"); t <= Date.parse("2026-08-25T00:00:00Z"); t += 6 * HORA) o.push(iso(t));
    return o;
  })(),
]);

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function embaralhar(v, rnd) {
  const a = [...v];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function medirGrade(cadeias, instantes) {
  const saidas = instantes.map((s) => vazaoAsOf(cadeias, Date.parse(s)));
  const gargalos = saidas.map((x) => x.gargalo);
  const porW = {};
  for (const w of GRADE_W) {
    const cel = gargalos.map((g) => (g ? g.janela[w] : { n: 0, cobertura: null, media_recente_horas: null }));
    const n = cel.map((c) => c.n);
    const cobertura = cel.map((c) => c.cobertura);
    const s = cel.map((c) => c.media_recente_horas);
    const covMed = mediana(cobertura.filter((x) => x !== null));
    const q = calcularQ(s);
    const validos = s.filter((x) => x !== null && x > 0);
    porW[w] = {
      w, n, cobertura, s, covMediana: covMed,
      c2: covMed !== null && covMed <= 0.5,
      guarda: q.m >= 3,             // RES-T-106 sec. 1.4: m < 3 => W inadmissivel
      vacuo: n.some((x) => x === 0), // OP-450: admitido com n = 0 em algum instante
      A: validos.length ? Math.round((Math.max(...validos) / Math.min(...validos)) * 10) / 10 : null,
      ...q,
    };
  }
  const ordem = ordenar(porW);
  const admissiveis = GRADE_W.filter((w) => porW[w].c2);
  const corte = admissiveis.length ? admissiveis[admissiveis.length - 1] : null;
  // N0: prefixo? monotonia da cobertura em W, por instante e na mediana.
  const prefixo = admissiveis.length === 0
    || GRADE_W.slice(0, admissiveis.length).every((w, i) => w === admissiveis[i]);
  let monoInstante = true;
  for (let t = 0; t < instantes.length; t += 1) {
    for (let i = 1; i < GRADE_W.length; i += 1) {
      const a = porW[GRADE_W[i - 1]].cobertura[t];
      const b = porW[GRADE_W[i]].cobertura[t];
      if (a !== null && b !== null && b < a) monoInstante = false;
    }
  }
  let monoMediana = true;
  for (let i = 1; i < GRADE_W.length; i += 1) {
    const a = porW[GRADE_W[i - 1]].covMediana;
    const b = porW[GRADE_W[i]].covMediana;
    if (a !== null && b !== null && b < a) monoMediana = false;
  }
  return {
    instantes, gargalos: gargalos.map((g) => (g ? g.estado : null)), porW, ordem,
    admissiveis, corte, prefixo, monoInstante, monoMediana,
    argmax: ordem[0] ?? null,
    segundo: ordem[1] ?? null,
    degenerada: admissiveis.length === 0,
  };
}

function n1(grade, seeds) {
  const { instantes, porW } = grade;
  const reprovados = new Set(GRADE_W.filter((w) => !porW[w].c2));
  // matriz [instante][indice de W] dos s, nulos inclusive (preserva a marginal por instante)
  const M = instantes.map((_, t) => GRADE_W.map((w) => porW[w].s[t]));
  let acertos = 0;
  for (let seed = 1; seed <= seeds; seed += 1) {
    const rnd = mulberry32(seed);
    const perm = M.map((linha) => embaralhar(linha, rnd));
    const q = {};
    for (let i = 0; i < GRADE_W.length; i += 1) {
      q[GRADE_W[i]] = calcularQ(perm.map((linha) => linha[i]));
    }
    const ordem = ordenar(q);
    if (ordem.length && reprovados.has(ordem[0])) acertos += 1;
  }
  return acertos / seeds;
}

const GT = {
  instantes: ["20", "21", "22", "23", "24"].map((d) => `2026-08-${d}T12:00:00Z`),
  estados: ["criada", "criada", "criada", "contexto_pendente", "contexto_pendente"],
  n: { 0.5: [6, 6, 0, 0, 0], 1: [9, 14, 6, 0, 0], 2: [18, 23, 20, 6, 0], 3: [28, 32, 29, 21, 6], 5: [36, 47, 48, 44, 36], 7: [56, 69, 56, 54, 50], 10: [77, 91, 88, 77, 76] },
  cov: { 0.5: 0.000, 1: 0.059, 2: 0.198, 3: 0.287, 5: 0.450, 7: 0.554, 10: 0.871 },
  A: { 0.5: 3.2, 1: 2.7, 2: 8.2, 3: 9.1, 5: 1.8, 7: 2.0, 10: 2.5 },
  Q: { 0.5: 1.71, 1: 1.74, 2: 3.75, 3: 3.13, 5: 1.07, 7: 1.60, 10: 2.15 },
  m: { 0.5: 2, 1: 3, 2: 4, 3: 5, 5: 5, 7: 5, 10: 5 },
};

function verificarGroundTruth(cadeias, out) {
  const g = medirGrade(cadeias, GT.instantes);
  let ok = 0; let falhas = 0; const detalhe = [];
  const cmp = (rotulo, esperado, obtido) => {
    const bate = esperado === obtido;
    if (bate) ok += 1; else { falhas += 1; detalhe.push(`${rotulo}: esperado ${esperado}, obtido ${obtido}`); }
  };
  GT.estados.forEach((e, i) => cmp(`estado[${i}]`, e, g.gargalos[i]));
  for (const w of GRADE_W) {
    GT.n[w].forEach((e, i) => cmp(`n(${w})[${i}]`, e, g.porW[w].n[i]));
    cmp(`cov(${w})`, GT.cov[w].toFixed(3), g.porW[w].covMediana === null ? "-" : g.porW[w].covMediana.toFixed(3));
    cmp(`A(${w})`, GT.A[w], g.porW[w].A);
    cmp(`Q(${w})`, GT.Q[w].toFixed(2), Number.isFinite(g.porW[w].Q) ? g.porW[w].Q.toFixed(2) : String(g.porW[w].Q));
    cmp(`m(${w})`, GT.m[w], g.porW[w].m);
  }
  out.push("## 0. GROUND TRUTH — grade primaria ja publicada, celula a celula");
  out.push("");
  out.push(`estados por instante obtidos: ${g.gargalos.join(" / ")}`);
  out.push(`estados por instante publicados: ${GT.estados.join(" / ")}`);
  out.push("");
  out.push("| W (d) | n por instante (obtido) | n publicado | cob. med. obtida | publicada | A obtido | publicado | Q obtido | publicado | m obtido | publicado |");
  out.push("|--:|---|---|--:|--:|--:|--:|--:|--:|--:|--:|");
  for (const w of GRADE_W) {
    const p = g.porW[w];
    out.push(`| ${w} | ${p.n.join("/")} | ${GT.n[w].join("/")} | ${p.covMediana.toFixed(3)} | ${GT.cov[w].toFixed(3)} | ${p.A} | ${GT.A[w]} | ${Number.isFinite(p.Q) ? p.Q.toFixed(2) : p.Q} | ${GT.Q[w].toFixed(2)} | ${p.m} | ${GT.m[w]} |`);
  }
  out.push("");
  out.push(`**celulas conferidas: ${ok + falhas} | iguais: ${ok} | divergentes: ${falhas}**`);
  if (falhas) { out.push(""); out.push("DIVERGENCIAS:"); for (const d of detalhe) out.push(`- ${d}`); }
  out.push("");
  return falhas === 0;
}
/* ------------------------- fim do bloco verbatim ------------------------- */

/* ------------------------- entrada congelada ---------------------------- */
// Troca declarada em relacao a COD-T-114: la a cadeia sai do bloco ```csv de
// `bundle/instrucoes.md` de T-114; aqui sai do `.csv` da outbox de T-114, congelado neste
// bundle. Os dois tem o MESMO sha256, e por isso a troca nao muda o objeto.
function carregarCadeiaCongelada() {
  const corpo = fs.readFileSync(CADEIA_CSV, "utf8");
  const sha = crypto.createHash("sha256").update(corpo).digest("hex");
  if (sha !== SHA_CADEIA) throw new Error(`sha256 da cadeia diverge: ${sha}`);
  const porId = new Map();
  for (const l of corpo.trim().split("\n")) {
    const [id, at, destino] = l.split(",");
    if (!porId.has(id)) porId.set(id, { id, eventos: [] });
    porId.get(id).eventos.push({ at: Date.parse(at), destino: destino || null });
  }
  return { cadeias: [...porId.values()], sha, bytes: Buffer.byteLength(corpo), linhas: corpo.trim().split("\n").length };
}

/* --------------------- conferencia de verbatimidade --------------------- */
// Extrai o texto de uma declaracao de topo pelo nome, dos dois arquivos, e compara. Nao afirma
// que a copia e verbatim: mede.
function extrairDeclaracao(fonte, nome) {
  const padroes = [
    new RegExp(`^function ${nome}\\(`, "m"),
    new RegExp(`^const ${nome} = `, "m"),
    new RegExp(`^const ${nome} =$`, "m"),
  ];
  let inicio = -1;
  for (const p of padroes) { const m = fonte.match(p); if (m) { inicio = m.index; break; } }
  if (inicio < 0) return null;
  // Fecha no primeiro ponto em que chaves, parenteses e colchetes voltam a zero e a linha
  // termina — suficiente porque nenhuma das declaracoes copiadas tem string com chave solta.
  let ch = 0, pa = 0, co = 0, i = inicio, viuAbertura = false;
  for (; i < fonte.length; i += 1) {
    const c = fonte[i];
    if (c === "{") { ch += 1; viuAbertura = true; }
    else if (c === "}") ch -= 1;
    else if (c === "(") { pa += 1; viuAbertura = true; }
    else if (c === ")") pa -= 1;
    else if (c === "[") { co += 1; viuAbertura = true; }
    else if (c === "]") co -= 1;
    else if (c === "\n" && viuAbertura && ch === 0 && pa === 0 && co === 0) break;
  }
  return fonte.slice(inicio, i);
}

const NOMES_VERBATIM = [
  "horas", "mediana", "GRADE_W", "vazaoAsOf", "quantil7", "calcularQ", "ordenar", "iso",
  "G1", "G2", "G3", "GRADES", "DEFINIDOR", "mulberry32", "embaralhar", "medirGrade", "n1",
  "GT", "verificarGroundTruth",
];

function conferirVerbatim(out) {
  const deles = fs.readFileSync(COD_T114, "utf8");
  const shaDeles = crypto.createHash("sha256").update(deles).digest("hex");
  const meu = fs.readFileSync(__filename, "utf8");
  out.push("## 1. VERBATIMIDADE — o nucleo copiado e igual ao de COD-T-114, medido e nao afirmado");
  out.push("");
  out.push(`COD-T-114: ${Buffer.byteLength(deles)} B, sha256 ${shaDeles} (esperado ${SHA_COD}: ${shaDeles === SHA_COD ? "CONFERE" : "DIVERGE"})`);
  out.push("");
  let iguais = 0; const diferentes = [];
  for (const nome of NOMES_VERBATIM) {
    const a = extrairDeclaracao(deles, nome);
    const b = extrairDeclaracao(meu, nome);
    if (a !== null && b !== null && a === b) iguais += 1;
    else diferentes.push(`${nome} (${a === null ? "ausente na fonte" : b === null ? "ausente na copia" : `difere: ${a.length} B x ${b.length} B`})`);
  }
  out.push(`declaracoes conferidas: ${NOMES_VERBATIM.length} | identicas byte a byte: ${iguais} | diferentes: ${diferentes.length}`);
  if (diferentes.length) { out.push(""); for (const d of diferentes) out.push(`- ${d}`); }
  out.push("");
  out.push("Constantes escalares (HORA, DIA, TERMINAIS, S) nao entram na conferencia automatica:");
  out.push("sao uma linha cada e estao no bloco verbatim, conferiveis a vista.");
  out.push("");
  return shaDeles === SHA_COD && diferentes.length === 0;
}

/* ------------------------------ NOVO em T-115 --------------------------- */
const AMPLITUDES = [0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20];
const AMPL_GOVERNANTE = 0.05;
const AMPL_SAT = 1000;
const SEEDS_POR_BLOCO = 200;
const BLOCOS = 20;

// Sorteia a matriz perturbada [instante][indice de W].
// modelo "M1": um sorteio independente por celula com s != null.
// modelo "M2": dentro de cada instante, os W com o mesmo n >= 1 compartilham um sorteio.
// Celulas com s === null nao sao perturbadas e NAO consomem sorteio, nos dois modelos.
function perturbar(porW, nInstantes, amplitude, modelo, rnd) {
  const M = [];
  for (let t = 0; t < nInstantes; t += 1) {
    const linha = [];
    const porN = new Map();
    for (let i = 0; i < GRADE_W.length; i += 1) {
      const w = GRADE_W[i];
      const s = porW[w].s[t];
      if (s === null || s === undefined) { linha.push(null); continue; }
      let u;
      if (modelo === "M2") {
        const chave = porW[w].n[t];
        if (porN.has(chave)) u = porN.get(chave);
        else { u = (rnd() - 0.5) * 2 * amplitude; porN.set(chave, u); }
      } else {
        u = (rnd() - 0.5) * 2 * amplitude;
      }
      linha.push(s + u);
    }
    M.push(linha);
  }
  return M;
}

// Uma passada de `seeds` sorteios. Devolve as contagens que a secao 1.3 item 7 pre-registra.
function fracao(grade, amplitude, modelo, seedInicial, seeds) {
  const { instantes, porW } = grade;
  const reprovados = new Set(GRADE_W.filter((w) => !porW[w].c2));
  let inadmissivel = 0, igual10 = 0, p25neg = 0, p25zero = 0;
  const argmaxHist = new Map();
  const q10 = [];
  for (let k = 0; k < seeds; k += 1) {
    const seed = seedInicial + k;
    const rnd = mulberry32(seed);
    const M = perturbar(porW, instantes.length, amplitude, modelo, rnd);
    const q = {};
    for (let i = 0; i < GRADE_W.length; i += 1) {
      q[GRADE_W[i]] = calcularQ(M.map((linha) => linha[i]));
      if (q[GRADE_W[i]].p25 !== null && q[GRADE_W[i]].p25 < 0) p25neg += 1;
      if (q[GRADE_W[i]].p25 === 0) p25zero += 1;
    }
    if (Number.isFinite(q[10].Q)) q10.push(q[10].Q);
    const ordem = ordenar(q);
    const arg = ordem.length ? ordem[0] : null;
    argmaxHist.set(arg, (argmaxHist.get(arg) || 0) + 1);
    if (arg !== null && reprovados.has(arg)) inadmissivel += 1;
    if (arg === 10) igual10 += 1;
  }
  return { seeds, inadmissivel, igual10, p25neg, p25zero, argmaxHist, q10 };
}

function estat(v) {
  if (!v.length) return { media: null, sigma: null, min: null, max: null };
  const media = v.reduce((a, b) => a + b, 0) / v.length;
  const sigma = Math.sqrt(v.reduce((a, b) => a + (b - media) ** 2, 0) / v.length);
  return { media, sigma, min: Math.min(...v), max: Math.max(...v) };
}

// Roda os 20 blocos de 200 e agrega. `<theta> +/- sigma`, min e max sao sobre os BLOCOS, que e
// a unidade que o papel secao 4 pede para dado simulado.
function medirBlocos(grade, amplitude, modelo) {
  const porBloco = [];
  let inadTotal = 0, dezTotal = 0, p25neg = 0, p25zero = 0, n = 0;
  const hist = new Map(); const q10 = [];
  for (let b = 1; b <= BLOCOS; b += 1) {
    const r = fracao(grade, amplitude, modelo, (b - 1) * SEEDS_POR_BLOCO + 1, SEEDS_POR_BLOCO);
    porBloco.push(r.inadmissivel / r.seeds);
    inadTotal += r.inadmissivel; dezTotal += r.igual10; n += r.seeds;
    p25neg += r.p25neg; p25zero += r.p25zero;
    for (const [k, v] of r.argmaxHist) hist.set(k, (hist.get(k) || 0) + v);
    for (const x of r.q10) q10.push(x);
  }
  return {
    amplitude, modelo, n,
    fracaoInadmissivel: inadTotal / n,
    fracaoArgmax10: dezTotal / n,
    blocos: estat(porBloco), porBloco,
    p25neg, p25zero, hist, q10: estat(q10),
  };
}

// Ground truth de nivel 3: reproduz a saida integral de COD-T-114 e compara com MED-T-114.
function saidaNaoPerturbada(cadeias) {
  const out = [];
  out.push("# T-114 — saida bruta de medir-c2-selecao.js");
  out.push("");
  out.push(`cadeia congelada: 1296 linhas, 57505 B, ${cadeias.length} tarefas, sha256 ${SHA_CADEIA} (CONFERIDO contra o valor das Instrucoes)`);
  out.push("");
  verificarGroundTruth(cadeias, out);
  const colisoes = [];
  for (const gr of GRADES) for (const t of gr.instantes) if (DEFINIDOR.has(t)) colisoes.push(`${gr.nome}:${t}`);
  out.push("## 1. Conferencia das grades contra o conjunto definidor");
  out.push("");
  out.push(`grades: ${GRADES.length} | G1 ${G1.length} | G2 ${G2.length} | G3 ${G3.length} | S1..S${S.length} de 5 cada`);
  out.push(`instantes definidores testados (grade primaria + secundaria): ${DEFINIDOR.size}`);
  out.push(`colisoes: ${colisoes.length ? colisoes.join(", ") : "NENHUMA"}`);
  out.push(`G2 contido em G3: ${G2.every((t) => G3.includes(t)) ? "SIM (declarado nas Instrucoes)" : "NAO"}`);
  out.push("");
  const SEEDS = 200;
  out.push("## 2. Por grade");
  out.push("");
  const medidas = new Map();
  for (const gr of GRADES) {
    const g = medirGrade(cadeias, gr.instantes);
    medidas.set(gr.nome, g);
    const theta = n1(g, SEEDS);
    const iArg = GRADE_W.indexOf(g.argmax);
    const iCorte = g.corte === null ? -1 : GRADE_W.indexOf(g.corte);
    out.push(`### ${gr.nome} — ${gr.instantes.length} instantes: ${gr.instantes[0]} .. ${gr.instantes.at(-1)}`);
    out.push("");
    out.push(`gargalo por instante: ${g.gargalos.join(" / ")}`);
    out.push("");
    out.push("| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |");
    out.push("|--:|---|---|--:|--:|:-:|:-:|--:|--:|");
    for (const w of GRADE_W) {
      const p = g.porW[w];
      const marca = w === 0.5 ? " *" : "";
      const vac = p.vacuo && p.c2 ? " [vacuo]" : "";
      out.push(`| ${w}${marca} | ${p.n.join("/")} | ${p.s.map((x) => (x === null ? "—" : x)).join("/")} | ${p.m} | ${p.covMediana === null ? "—" : p.covMediana.toFixed(3)} | ${p.c2 ? "ok" : "reprova"}${vac} | ${p.guarda ? "ok" : "reprova"} | ${p.Q === null ? "—" : (Number.isFinite(p.Q) ? p.Q.toFixed(2) : "INF")} | ${p.A === null ? "—" : p.A} |`);
    }
    out.push("");
    out.push(`ordem de Q (desc, empate: W menor): ${g.ordem.join(" > ")}`);
    out.push(`argmax = ${g.argmax} (indice ${iArg + 1}/7) | segundo = ${g.segundo} | corte de C2 = ${g.corte === null ? "NENHUM (degenerada)" : `${g.corte} (indice ${iCorte + 1}/7)`}`);
    out.push(`argmax admissivel por C2 (a): ${g.argmax === null ? "—" : (g.porW[g.argmax].c2 ? "SIM" : "NAO")} | segundo admissivel: ${g.segundo === null ? "—" : (g.porW[g.segundo].c2 ? "SIM" : "NAO")}`);
    out.push(`argmax admissivel por C2+guarda (b): ${g.argmax === null ? "—" : ((g.porW[g.argmax].c2 && g.porW[g.argmax].guarda) ? "SIM" : "NAO")}`);
    out.push(`N0 — admissivel e prefixo: ${g.prefixo ? "SIM" : "NAO"} | cobertura monotona em W por instante: ${g.monoInstante ? "SIM" : "NAO"} | na mediana: ${g.monoMediana ? "SIM" : "NAO"} | corte a direita do argmax: ${iCorte >= iArg ? "SIM" : "NAO"}`);
    out.push(`N1 — theta (${SEEDS} seeds) = ${theta.toFixed(3)}`);
    out.push("");
  }
  return { linhas: out, medidas };
}

/* --------------------------------- main --------------------------------- */
function main() {
  const rel = [];
  const { cadeias, sha, bytes, linhas } = carregarCadeiaCongelada();
  rel.push("# T-115 — saida bruta de perturbar-argmax.js");
  rel.push("");
  rel.push(`cadeia congelada: ${linhas} linhas, ${bytes} B, ${cadeias.length} tarefas, sha256 ${sha} (CONFERIDO)`);
  rel.push("");

  const verbatimOk = conferirVerbatim(rel);

  // ---------- ground truth niveis 1 e 3 ----------
  const { linhas: reproduzido, medidas } = saidaNaoPerturbada(cadeias);
  const medicao = fs.readFileSync(MEDICAO_TXT, "utf8");
  const shaMed = crypto.createHash("sha256").update(medicao).digest("hex");
  const esperadas = medicao.replace(/\n$/, "").split("\n");
  // MED-T-114 tem, depois da secao "## 2. Por grade", a secao "## 3. Sintese", que este programa
  // nao reproduz (nao acrescenta nada a T-115). A comparacao vai ate onde a reproducao termina.
  const fim = esperadas.indexOf("## 3. Sintese");
  const alvo = fim >= 0 ? esperadas.slice(0, fim) : esperadas;
  const meu = reproduzido.slice();
  while (meu.length && meu[meu.length - 1] === "") meu.pop();
  const alvoT = alvo.slice(); while (alvoT.length && alvoT[alvoT.length - 1] === "") alvoT.pop();
  const divergentes = [];
  const maxL = Math.max(meu.length, alvoT.length);
  for (let i = 0; i < maxL; i += 1) {
    if (meu[i] !== alvoT[i]) divergentes.push(`linha ${i + 1}: obtido ${JSON.stringify(meu[i] ?? null)} | publicado ${JSON.stringify(alvoT[i] ?? null)}`);
  }
  rel.push("## 2. GROUND TRUTH NIVEL 3 — igualdade linha a linha contra MED-T-114");
  rel.push("");
  rel.push(`MED-T-114: ${Buffer.byteLength(medicao)} B, sha256 ${shaMed} (esperado ${SHA_MEDICAO}: ${shaMed === SHA_MEDICAO ? "CONFERE" : "DIVERGE"})`);
  rel.push(`linhas comparadas: ${maxL} (secoes 0, 1 e 2 de MED-T-114; a secao 3 "Sintese" nao e reproduzida)`);
  rel.push(`linhas divergentes: ${divergentes.length}`);
  if (divergentes.length) { rel.push(""); for (const d of divergentes.slice(0, 60)) rel.push(`- ${d}`); }
  rel.push("");
  const gt3Ok = divergentes.length === 0;

  // ---------- ground truth nivel 2: S19 e S20 celula a celula ----------
  const ALVO = ["S19", "S20"];
  const GT2 = {
    S19: { argmax: 10, segundo: 7, corte: 5, Q: [1.82, 1.52, 1.50, 1.16, 1.12, 1.07, 1.07], cov10: 0.688, cov7: 0.504 },
    S20: { argmax: 10, segundo: 7, corte: 5, Q: [1.40, 1.32, 1.31, 1.12, 1.06, 1.06, 1.00], cov10: 0.688, cov7: 0.542 },
  };
  rel.push("## 3. GROUND TRUTH NIVEL 2 — S19 e S20 contra RES-T-114 secao 3.2");
  rel.push("");
  let gt2Ok = true;
  for (const nome of ALVO) {
    const g = medidas.get(nome);
    const e = GT2[nome];
    const qOrd = g.ordem.map((w) => Number(g.porW[w].Q.toFixed(2)));
    const bate = g.argmax === e.argmax && g.segundo === e.segundo && g.corte === e.corte
      && JSON.stringify(qOrd) === JSON.stringify(e.Q)
      && Number(g.porW[10].covMediana.toFixed(3)) === e.cov10
      && Number(g.porW[7].covMediana.toFixed(3)) === e.cov7;
    if (!bate) gt2Ok = false;
    rel.push(`${nome}: argmax ${g.argmax} (esp. ${e.argmax}) | segundo ${g.segundo} (esp. ${e.segundo}) | corte ${g.corte} (esp. ${e.corte}) | Q em ordem ${qOrd.map((x) => x.toFixed(2)).join(" / ")} (esp. ${e.Q.map((x) => x.toFixed(2)).join(" / ")}) | cob(10d) ${g.porW[10].covMediana.toFixed(3)} | cob(7d) ${g.porW[7].covMediana.toFixed(3)} => ${bate ? "BATE" : "DIVERGE"}`);
  }
  // o empate exato de S20 entre W=1 e W=2, que RC-T-114 reproduziu numa terceira implementacao
  const s20 = medidas.get("S20");
  const empate = s20.porW[1].Q === s20.porW[2].Q;
  rel.push(`S20 — empate EXATO de ponto flutuante entre W=1 e W=2: ${empate ? "SIM" : "NAO"} (Q(1) = ${s20.porW[1].Q}, Q(2) = ${s20.porW[2].Q})`);
  if (!empate) gt2Ok = false;
  rel.push("");

  // ---------- encaixe das janelas, premissa dedutiva de M2 ----------
  rel.push("## 4. ENCAIXE — n(W,t) nao-decrescente em W, conferido e nao suposto (premissa de M2)");
  rel.push("");
  let celulas = 0, quebras = 0; const detalheQuebra = [];
  const grupos = { S19: [], S20: [] };
  for (const gr of GRADES) {
    const g = medidas.get(gr.nome);
    for (let t = 0; t < gr.instantes.length; t += 1) {
      for (let i = 1; i < GRADE_W.length; i += 1) {
        celulas += 1;
        if (g.porW[GRADE_W[i]].n[t] < g.porW[GRADE_W[i - 1]].n[t]) {
          quebras += 1;
          detalheQuebra.push(`${gr.nome} t=${t} W=${GRADE_W[i - 1]}->${GRADE_W[i]}: ${g.porW[GRADE_W[i - 1]].n[t]} -> ${g.porW[GRADE_W[i]].n[t]}`);
        }
      }
    }
    if (grupos[gr.nome]) {
      for (let t = 0; t < gr.instantes.length; t += 1) {
        const porN = new Map();
        for (const w of GRADE_W) {
          if (g.porW[w].s[t] === null) continue;
          const k = g.porW[w].n[t];
          if (!porN.has(k)) porN.set(k, []);
          porN.get(k).push(w);
        }
        grupos[gr.nome].push([...porN.entries()].map(([k, ws]) => `n=${k}:{${ws.join(",")}}`).join(" "));
      }
    }
  }
  rel.push(`celulas conferidas (25 grades x instantes x 6 pares de W adjacentes): ${celulas} | quebras de monotonia: ${quebras}`);
  if (quebras) { rel.push(""); for (const d of detalheQuebra.slice(0, 30)) rel.push(`- ${d}`); }
  rel.push("");
  rel.push("Grupos de `n` identico por instante (celulas com s != null) — o que M2 agrupa:");
  for (const nome of ALVO) grupos[nome].forEach((g, t) => rel.push(`  ${nome} t=${t}: ${g}`));
  rel.push("");
  const encaixeOk = quebras === 0;

  // ---------- C-zero ----------
  rel.push("## 5. C-zero — identidade a ruido nulo (condicao: fracao EXATAMENTE 1,000)");
  rel.push("");
  let czeroOk = true;
  for (const nome of ALVO) {
    for (const modelo of ["M1", "M2"]) {
      const r = medirBlocos(medidas.get(nome), 0, modelo);
      const ok = r.fracaoInadmissivel === 1 && r.fracaoArgmax10 === 1;
      if (!ok) czeroOk = false;
      rel.push(`${nome} ${modelo} amplitude 0: inadmissivel ${r.fracaoInadmissivel.toFixed(6)} | argmax==10d ${r.fracaoArgmax10.toFixed(6)} | n = ${r.n} => ${ok ? "OK" : "FALHOU"}`);
    }
  }
  rel.push("");

  if (!(verbatimOk && gt3Ok && gt2Ok && encaixeOk && czeroOk)) {
    rel.push("GROUND TRUTH OU CONTROLE C-zero FALHOU — nenhum resultado deste programa vale");
    rel.push("(papel, secao 3). Abortando antes de qualquer medicao perturbada.");
    process.stdout.write(`${rel.join("\n")}\n`);
    process.exitCode = 1;
    return;
  }

  // ---------- medicao principal ----------
  rel.push("## 6. MEDICAO PRINCIPAL — M1 e M2, amplitude 0,05 h (governante)");
  rel.push("");
  rel.push(`${BLOCOS} blocos de ${SEEDS_POR_BLOCO} seeds = ${BLOCOS * SEEDS_POR_BLOCO} seeds por (modelo, grade). Bloco b usa seeds (b-1)*${SEEDS_POR_BLOCO}+1 .. b*${SEEDS_POR_BLOCO}.`);
  rel.push("");
  rel.push("| grade | modelo | fracao inadmissivel (governante) | fracao argmax==10d | <theta> por bloco | sigma | min | max | P25<0 | P25=0 |");
  rel.push("|---|---|--:|--:|--:|--:|--:|--:|--:|--:|");
  const principal = {};
  for (const nome of ALVO) {
    for (const modelo of ["M1", "M2"]) {
      const r = medirBlocos(medidas.get(nome), AMPL_GOVERNANTE, modelo);
      principal[`${nome}:${modelo}`] = r;
      rel.push(`| ${nome} | ${modelo} | ${r.fracaoInadmissivel.toFixed(4)} | ${r.fracaoArgmax10.toFixed(4)} | ${r.blocos.media.toFixed(4)} | ${r.blocos.sigma.toFixed(4)} | ${r.blocos.min.toFixed(3)} | ${r.blocos.max.toFixed(3)} | ${r.p25neg} | ${r.p25zero} |`);
    }
  }
  rel.push("");
  for (const nome of ALVO) {
    for (const modelo of ["M1", "M2"]) {
      const r = principal[`${nome}:${modelo}`];
      const h = [...r.hist.entries()].sort((a, b) => b[1] - a[1]).map(([w, c]) => `${w}:${c}`).join(" ");
      rel.push(`${nome} ${modelo} — distribuicao do argmax sobre ${r.n} seeds: ${h}`);
      rel.push(`${nome} ${modelo} — Q(10d) sob perturbacao: media ${r.q10.media.toFixed(5)} | sigma ${r.q10.sigma.toFixed(5)} | min ${r.q10.min.toFixed(4)} | max ${r.q10.max.toFixed(4)}`);
    }
  }
  rel.push("");

  // ---------- escada de amplitude ----------
  rel.push("## 7. ESCADA DE AMPLITUDE — M1, secundaria, nunca veredito");
  rel.push("");
  rel.push("| amplitude (h) | x quantum (0,1 h) | S19 inadmissivel | S19 argmax==10d | S20 inadmissivel | S20 argmax==10d | S19 P25<0 |");
  rel.push("|--:|--:|--:|--:|--:|--:|--:|");
  const escada = [];
  for (const A of AMPLITUDES) {
    const r19 = medirBlocos(medidas.get("S19"), A, "M1");
    const r20 = medirBlocos(medidas.get("S20"), A, "M1");
    escada.push({ A, f19: r19.fracaoInadmissivel, f20: r20.fracaoInadmissivel });
    rel.push(`| ${A} | ${(A / 0.1).toFixed(1)} | ${r19.fracaoInadmissivel.toFixed(4)} | ${r19.fracaoArgmax10.toFixed(4)} | ${r20.fracaoInadmissivel.toFixed(4)} | ${r20.fracaoArgmax10.toFixed(4)} | ${r19.p25neg} |`);
  }
  const virada = escada.find((x) => x.f19 < 0.5);
  rel.push("");
  rel.push(`menor amplitude da escada em que S19 cai abaixo de 0,50: ${virada ? `${virada.A} h (${(virada.A / 0.1).toFixed(0)}x o quantum), fracao ${virada.f19.toFixed(4)}` : "NENHUMA da escada"}`);
  rel.push("");

  // ---------- C-sat ----------
  rel.push("## 8. C-sat — saturacao (condicao: fracao ESTRITAMENTE menor que 1,000)");
  rel.push("");
  let csatOk = true;
  for (const nome of ALVO) {
    const r = medirBlocos(medidas.get(nome), AMPL_SAT, "M1");
    const ok = r.fracaoInadmissivel < 1;
    if (!ok) csatOk = false;
    const h = [...r.hist.entries()].sort((a, b) => Number(a[0]) - Number(b[0])).map(([w, c]) => `${w}:${(c / r.n).toFixed(3)}`).join(" ");
    rel.push(`${nome} amplitude ${AMPL_SAT} h: inadmissivel ${r.fracaoInadmissivel.toFixed(4)} (estimativa pre-registrada 2/7 = ${(2 / 7).toFixed(4)}) | argmax==10d ${r.fracaoArgmax10.toFixed(4)} | P25<0 em ${r.p25neg} de ${r.n * 7} celulas-seed | P25=0 em ${r.p25zero} => ${ok ? "OK" : "FALHOU"}`);
    rel.push(`${nome} — distribuicao do argmax: ${h}`);
  }
  rel.push("");

  // ---------- veredito ----------
  const gov = principal["S19:M1"].fracaoInadmissivel;
  rel.push("## 9. VEREDITO CONTRA O CRITERIO DE MORTE");
  rel.push("");
  rel.push(`estatistica governante: S19, M1, amplitude 0,05 h, ${principal["S19:M1"].n} seeds = ${gov.toFixed(4)}`);
  rel.push(`limiar pre-registrado: >= 0,50`);
  rel.push(`CRITERIO DE MORTE: ${gov < 0.5 ? "DISPARA" : "nao dispara"}`);
  rel.push(`controles: verbatim ${verbatimOk ? "OK" : "FALHOU"} | GT nivel 3 ${gt3Ok ? "OK" : "FALHOU"} | GT nivel 2 ${gt2Ok ? "OK" : "FALHOU"} | encaixe ${encaixeOk ? "OK" : "FALHOU"} | C-zero ${czeroOk ? "OK" : "FALHOU"} | C-sat ${csatOk ? "OK" : "FALHOU"}`);
  rel.push("");
  rel.push("* W = 0,5d marcado em toda tabela em que aparece (RC-T-106 achado 3, herdado).");

  process.stdout.write(`${rel.join("\n")}\n`);
}

main();

## research/tarefas/T-115/outbox/tabelas/medicao.txt

# T-115 — saida bruta de perturbar-argmax.js

cadeia congelada: 1296 linhas, 57505 B, 114 tarefas, sha256 af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919 (CONFERIDO)

## 1. VERBATIMIDADE — o nucleo copiado e igual ao de COD-T-114, medido e nao afirmado

COD-T-114: 21352 B, sha256 1a4f5859c702be0f9cdc1820b263d9e0f9e6cca53f38052e10e70ab33198c452 (esperado 1a4f5859c702be0f9cdc1820b263d9e0f9e6cca53f38052e10e70ab33198c452: CONFERE)

declaracoes conferidas: 19 | identicas byte a byte: 19 | diferentes: 0

Constantes escalares (HORA, DIA, TERMINAIS, S) nao entram na conferencia automatica:
sao uma linha cada e estao no bloco verbatim, conferiveis a vista.

## 2. GROUND TRUTH NIVEL 3 — igualdade linha a linha contra MED-T-114

MED-T-114: 36708 B, sha256 22d5a540c6bb841bac394e0c6ba22e61628db6faade4a7adcc96a006d08ac964 (esperado 22d5a540c6bb841bac394e0c6ba22e61628db6faade4a7adcc96a006d08ac964: CONFERE)
linhas comparadas: 554 (secoes 0, 1 e 2 de MED-T-114; a secao 3 "Sintese" nao e reproduzida)
linhas divergentes: 0

## 3. GROUND TRUTH NIVEL 2 — S19 e S20 contra RES-T-114 secao 3.2

S19: argmax 10 (esp. 10) | segundo 7 (esp. 7) | corte 5 (esp. 5) | Q em ordem 1.82 / 1.52 / 1.50 / 1.16 / 1.12 / 1.07 / 1.07 (esp. 1.82 / 1.52 / 1.50 / 1.16 / 1.12 / 1.07 / 1.07) | cob(10d) 0.688 | cob(7d) 0.504 => BATE
S20: argmax 10 (esp. 10) | segundo 7 (esp. 7) | corte 5 (esp. 5) | Q em ordem 1.40 / 1.32 / 1.31 / 1.12 / 1.06 / 1.06 / 1.00 (esp. 1.40 / 1.32 / 1.31 / 1.12 / 1.06 / 1.06 / 1.00) | cob(10d) 0.688 | cob(7d) 0.542 => BATE
S20 — empate EXATO de ponto flutuante entre W=1 e W=2: SIM (Q(1) = 1.0616740088105727, Q(2) = 1.0616740088105727)

## 4. ENCAIXE — n(W,t) nao-decrescente em W, conferido e nao suposto (premissa de M2)

celulas conferidas (25 grades x instantes x 6 pares de W adjacentes): 882 | quebras de monotonia: 0

Grupos de `n` identico por instante (celulas com s != null) — o que M2 agrupa:
  S19 t=0: n=4:{3} n=35:{5} n=50:{7} n=75:{10}
  S19 t=1: n=13:{0.5,1,2} n=16:{3} n=46:{5} n=63:{7} n=86:{10}
  S19 t=2: n=17:{0.5,1,2,3} n=45:{5} n=64:{7} n=79:{10}
  S19 t=3: n=30:{0.5} n=43:{1,2,3} n=64:{5} n=88:{7} n=100:{10}
  S19 t=4: n=26:{0.5} n=43:{1,2,3} n=61:{5} n=86:{7} n=100:{10}
  S20 t=0: n=13:{0.5,1,2} n=16:{3} n=46:{5} n=63:{7} n=86:{10}
  S20 t=1: n=17:{0.5,1,2,3} n=45:{5} n=64:{7} n=79:{10}
  S20 t=2: n=30:{0.5} n=43:{1,2,3} n=64:{5} n=88:{7} n=100:{10}
  S20 t=3: n=26:{0.5} n=43:{1,2,3} n=61:{5} n=86:{7} n=100:{10}
  S20 t=4: n=30:{1} n=43:{2,3} n=56:{5} n=84:{7} n=100:{10}

## 5. C-zero — identidade a ruido nulo (condicao: fracao EXATAMENTE 1,000)

S19 M1 amplitude 0: inadmissivel 1.000000 | argmax==10d 1.000000 | n = 4000 => OK
S19 M2 amplitude 0: inadmissivel 1.000000 | argmax==10d 1.000000 | n = 4000 => OK
S20 M1 amplitude 0: inadmissivel 1.000000 | argmax==10d 1.000000 | n = 4000 => OK
S20 M2 amplitude 0: inadmissivel 1.000000 | argmax==10d 1.000000 | n = 4000 => OK

## 6. MEDICAO PRINCIPAL — M1 e M2, amplitude 0,05 h (governante)

20 blocos de 200 seeds = 4000 seeds por (modelo, grade). Bloco b usa seeds (b-1)*200+1 .. b*200.

| grade | modelo | fracao inadmissivel (governante) | fracao argmax==10d | <theta> por bloco | sigma | min | max | P25<0 | P25=0 |
|---|---|--:|--:|--:|--:|--:|--:|--:|--:|
| S19 | M1 | 1.0000 | 1.0000 | 1.0000 | 0.0000 | 1.000 | 1.000 | 0 | 0 |
| S19 | M2 | 1.0000 | 1.0000 | 1.0000 | 0.0000 | 1.000 | 1.000 | 0 | 0 |
| S20 | M1 | 1.0000 | 1.0000 | 1.0000 | 0.0000 | 1.000 | 1.000 | 0 | 0 |
| S20 | M2 | 1.0000 | 1.0000 | 1.0000 | 0.0000 | 1.000 | 1.000 | 0 | 0 |

S19 M1 — distribuicao do argmax sobre 4000 seeds: 10:4000
S19 M1 — Q(10d) sob perturbacao: media 1.82346 | sigma 0.00420 | min 1.8147 | max 1.8345
S19 M2 — distribuicao do argmax sobre 4000 seeds: 10:4000
S19 M2 — Q(10d) sob perturbacao: media 1.82362 | sigma 0.00421 | min 1.8147 | max 1.8348
S20 M1 — distribuicao do argmax sobre 4000 seeds: 10:4000
S20 M1 — Q(10d) sob perturbacao: media 1.40454 | sigma 0.00260 | min 1.3983 | max 1.4111
S20 M2 — distribuicao do argmax sobre 4000 seeds: 10:4000
S20 M2 — Q(10d) sob perturbacao: media 1.40444 | sigma 0.00262 | min 1.3981 | max 1.4110

## 7. ESCADA DE AMPLITUDE — M1, secundaria, nunca veredito

| amplitude (h) | x quantum (0,1 h) | S19 inadmissivel | S19 argmax==10d | S20 inadmissivel | S20 argmax==10d | S19 P25<0 |
|--:|--:|--:|--:|--:|--:|--:|
| 0.05 | 0.5 | 1.0000 | 1.0000 | 1.0000 | 1.0000 | 0 |
| 0.1 | 1.0 | 1.0000 | 1.0000 | 1.0000 | 1.0000 | 0 |
| 0.2 | 2.0 | 1.0000 | 1.0000 | 1.0000 | 1.0000 | 0 |
| 0.5 | 5.0 | 1.0000 | 1.0000 | 1.0000 | 0.9948 | 0 |
| 1 | 10.0 | 1.0000 | 1.0000 | 0.9483 | 0.8498 | 0 |
| 2 | 20.0 | 0.9507 | 0.8795 | 0.8217 | 0.6190 | 0 |
| 5 | 50.0 | 0.8205 | 0.6038 | 0.7392 | 0.4840 | 0 |
| 10 | 100.0 | 0.7362 | 0.4570 | 0.7057 | 0.4283 | 0 |
| 20 | 200.0 | 0.6935 | 0.3723 | 0.7258 | 0.4345 | 279 |

menor amplitude da escada em que S19 cai abaixo de 0,50: NENHUMA da escada

## 8. C-sat — saturacao (condicao: fracao ESTRITAMENTE menor que 1,000)

S19 amplitude 1000 h: inadmissivel 0.2507 (estimativa pre-registrada 2/7 = 0.2857) | argmax==10d 0.1283 | P25<0 em 21696 de 28000 celulas-seed | P25=0 em 0 => OK
S19 — distribuicao do argmax: 0.5:0.163 1:0.167 2:0.159 3:0.127 5:0.135 7:0.122 10:0.128
S20 amplitude 1000 h: inadmissivel 0.2632 (estimativa pre-registrada 2/7 = 0.2857) | argmax==10d 0.1295 | P25<0 em 21847 de 28000 celulas-seed | P25=0 em 0 => OK
S20 — distribuicao do argmax: 0.5:0.171 1:0.143 2:0.149 3:0.142 5:0.132 7:0.134 10:0.130

## 9. VEREDITO CONTRA O CRITERIO DE MORTE

estatistica governante: S19, M1, amplitude 0,05 h, 4000 seeds = 1.0000
limiar pre-registrado: >= 0,50
CRITERIO DE MORTE: nao dispara
controles: verbatim OK | GT nivel 3 OK | GT nivel 2 OK | encaixe OK | C-zero OK | C-sat OK

* W = 0,5d marcado em toda tabela em que aparece (RC-T-106 achado 3, herdado).

## research/tarefas/T-117/outbox/codigo/medir-travessia.js

#!/usr/bin/env node
"use strict";
// T-117 — onde a inadmissibilidade do argmax de S19 atravessa 0,50?
//
// Entrada UNICA: `bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`,
// cujo sha256 e conferido aqui dentro antes de qualquer conta. Nao le o repositorio vivo, nao
// usa rede, e escreve so em stdout.
//
// NUCLEO DE MEDICAO COPIADO VERBATIM de DUAS fontes congeladas:
//   (1) `COD-T-114` = bundle/arquivos/research/tarefas/T-114/outbox/codigo/medir-c2-selecao.js
//       sha256 1a4f5859c702be0f9cdc1820b263d9e0f9e6cca53f38052e10e70ab33198c452
//       -> HORA, DIA, TERMINAIS, horas, mediana, GRADE_W, vazaoAsOf, quantil7, calcularQ,
//          ordenar, iso, G1, G2, G3, S, GRADES, DEFINIDOR, mulberry32, embaralhar, medirGrade,
//          n1, GT, verificarGroundTruth
//   (2) `COD-T-115` = bundle/arquivos/research/tarefas/T-115/outbox/codigo/perturbar-argmax.js
//       sha256 3cf2d8592085ccd4061b0a4d3107bf847e92d3987aab9270ef381ed88fdb444f
//       -> perturbar, fracao, estat, medirBlocos, carregarCadeiaCongelada, saidaNaoPerturbada,
//          extrairDeclaracao, conferirVerbatim, NOMES_VERBATIM, SEEDS_POR_BLOCO, BLOCOS
//
// A verbatimidade NAO e afirmada, e CONFERIDA contra as DUAS fontes: `conferirVerbatim` (de
// COD-T-115, ela mesma verbatim) confere as 19 declaracoes de COD-T-114, e `conferirVerbatim115`
// (NOVA) confere as 6 de COD-T-115 que o extrator consegue fechar. As demais sao escalares de
// uma linha ou tem parenteses dentro de literal de string, e o extrator nao as fecha: o
// programa MEDE e imprime esse fato em vez de afirma-lo.
//
// O que e NOVO em T-117, e so isto: ESCADA, ESCADA_T115, QUANTUM, DESLOC_CSEED, BISSECCOES,
// medirBlocosDesloc, limiteIntervalo, guardiaForcado, diagnosticoPorW, refinar, lerMedicaoT115
// e a secao de relatorio.

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const BUNDLE = path.resolve(__dirname, "..", "..", "bundle");
const ARQ = path.join(BUNDLE, "arquivos", "research", "tarefas", "T-114", "outbox");
const ARQ115 = path.join(BUNDLE, "arquivos", "research", "tarefas", "T-115", "outbox");
const CADEIA_CSV = path.join(ARQ, "tabelas", "cadeia_congelada.csv");
const MEDICAO_TXT = path.join(ARQ, "tabelas", "medicao.txt");
const COD_T114 = path.join(ARQ, "codigo", "medir-c2-selecao.js");
const COD_T115 = path.join(ARQ115, "codigo", "perturbar-argmax.js");
const MED_T115 = path.join(ARQ115, "tabelas", "medicao.txt");

const SHA_CADEIA = "af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919";
const SHA_MEDICAO = "22d5a540c6bb841bac394e0c6ba22e61628db6faade4a7adcc96a006d08ac964";
const SHA_COD = "1a4f5859c702be0f9cdc1820b263d9e0f9e6cca53f38052e10e70ab33198c452";
const SHA_COD115 = "3cf2d8592085ccd4061b0a4d3107bf847e92d3987aab9270ef381ed88fdb444f";
const SHA_MED115 = "43a7aa3d88fd8dc7bad6b8e80aea707aefa8daae08bd254b44c069195a20d9f2";

/* ------------------------------------------------------------------ *
 * BLOCO VERBATIM (1) — de COD-T-114, que por sua vez o traz verbatim de
 * replay.js de T-106 (sha256 dd7b0433... declarado la)
 * ------------------------------------------------------------------ */
const HORA = 3_600_000;
const DIA = 24 * HORA;
const TERMINAIS = new Set(["concluida", "falhou", "cancelada"]);
const horas = (ms) => Math.round((ms / HORA) * 10) / 10;

function mediana(v) {
  if (!v.length) return null;
  const s = [...v].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

const GRADE_W = [0.5, 1, 2, 3, 5, 7, 10];

function vazaoAsOf(cadeias, T, gradeW = GRADE_W) {
  const janelas = gradeW.map((w) => ({ w, ms: w * DIA }));
  const porEstado = new Map();
  const paradas = [];
  const acc = (estado) => {
    let a = porEstado.get(estado);
    if (!a) {
      a = { estado, total_ms: 0, passagens: 0, aberto_ms: 0, abertas: 0, rec: new Map() };
      for (const j of janelas) a.rec.set(j.w, []);
      porEstado.set(estado, a);
    }
    return a;
  };

  for (const c of cadeias) {
    const ev = c.eventos.filter((e) => Number.isFinite(e.at) && e.at <= T);
    if (!ev.length) continue;
    for (let i = 0; i < ev.length - 1; i += 1) {
      const estado = i === 0 ? "criada" : ev[i].destino;
      const dt = ev[i + 1].at - ev[i].at;
      if (!estado || !Number.isFinite(dt) || dt < 0) continue;
      const a = acc(estado);
      a.total_ms += dt; a.passagens += 1;
      const fim = ev[i + 1].at;
      for (const j of janelas) if (fim > T - j.ms && fim <= T) a.rec.get(j.w).push(dt);
    }
    const status = ev.length === 1 ? "criada" : ev.at(-1).destino;
    const ultimo = ev.at(-1).at;
    if (!status) continue;
    if (!TERMINAIS.has(status)) {
      const aberto = Math.max(0, T - ultimo);
      const a = acc(status);
      a.total_ms += aberto; a.passagens += 1; a.aberto_ms += aberto; a.abertas += 1;
      paradas.push({ id: c.id, estado: status, horas: horas(aberto) });
    }
  }

  paradas.sort((a, b) => b.horas - a.horas);
  const espera = [...porEstado.values()].map((x) => {
    const fechadas = x.passagens - x.abertas;
    const linha = {
      estado: x.estado,
      horas: horas(x.total_ms),
      passagens: x.passagens,
      media_horas: horas(x.total_ms / x.passagens),
      abertas: x.abertas,
      aberto_horas: horas(x.aberto_ms),
      media_horas_fechadas: fechadas > 0 ? horas((x.total_ms - x.aberto_ms) / fechadas) : null,
      janela: {},
    };
    for (const j of janelas) {
      const v = x.rec.get(j.w);
      linha.janela[j.w] = {
        n: v.length,
        cobertura: x.passagens ? v.length / x.passagens : null,
        media_recente_horas: v.length ? horas(v.reduce((s, d) => s + d, 0) / v.length) : null,
        mediana_recente_horas: v.length ? horas(mediana(v)) : null,
        max_recente_horas: v.length ? horas(Math.max(...v)) : null,
      };
    }
    return linha;
  }).sort((a, b) => b.horas - a.horas);

  return { em: new Date(T).toISOString(), espera_por_estado: espera, gargalo: espera[0] || null, paradas };
}

function quantil7(valores, p) {
  const s = [...valores].sort((a, b) => a - b);
  const m = s.length;
  if (!m) return null;
  if (m === 1) return s[0];
  const h = (m - 1) * p;
  const f = Math.floor(h);
  if (f + 1 >= m) return s[m - 1];
  return s[f] + (h - f) * (s[f + 1] - s[f]);
}

function calcularQ(serie) {
  const v = serie.filter((x) => x !== null && x !== undefined);
  if (!v.length) return { Q: null, m: 0, p25: null, p75: null };
  const p25 = quantil7(v, 0.25);
  const p75 = quantil7(v, 0.75);
  return { Q: p25 === 0 ? Infinity : p75 / p25, m: v.length, p25, p75 };
}

function ordenar(qPorW) {
  return GRADE_W
    .filter((w) => qPorW[w].Q !== null)
    .sort((a, b) => (qPorW[b].Q - qPorW[a].Q) || (a - b));
}

const iso = (ms) => new Date(ms).toISOString().replace(".000Z", "Z");

const G1 = [
  "2026-08-25T06:00:00Z", "2026-08-25T12:00:00Z", "2026-08-25T18:00:00Z",
  "2026-08-26T00:00:00Z", "2026-08-26T06:00:00Z", "2026-08-26T12:00:00Z",
];
const G2 = ["20", "21", "22", "23", "24"].map((d) => `2026-08-${d}T15:00:00Z`);
const G3 = (() => {
  const out = [];
  for (let t = Date.parse("2026-08-20T03:00:00Z"); t <= Date.parse("2026-08-26T09:00:00Z"); t += 6 * HORA) {
    out.push(iso(t));
  }
  return out;
})();
const S = [];
for (let k = 0; k + 5 <= G3.length; k += 1) S.push({ nome: `S${k + 1}`, instantes: G3.slice(k, k + 5) });

const GRADES = [
  { nome: "G1", instantes: G1 },
  { nome: "G2", instantes: G2 },
  { nome: "G3", instantes: G3 },
  ...S,
];

const DEFINIDOR = new Set([
  ...["20", "21", "22", "23", "24"].map((d) => `2026-08-${d}T12:00:00Z`),
  ...(() => {
    const o = [];
    for (let t = Date.parse("2026-08-20T00:00:00Z"); t <= Date.parse("2026-08-25T00:00:00Z"); t += 6 * HORA) o.push(iso(t));
    return o;
  })(),
]);

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function embaralhar(v, rnd) {
  const a = [...v];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function medirGrade(cadeias, instantes) {
  const saidas = instantes.map((s) => vazaoAsOf(cadeias, Date.parse(s)));
  const gargalos = saidas.map((x) => x.gargalo);
  const porW = {};
  for (const w of GRADE_W) {
    const cel = gargalos.map((g) => (g ? g.janela[w] : { n: 0, cobertura: null, media_recente_horas: null }));
    const n = cel.map((c) => c.n);
    const cobertura = cel.map((c) => c.cobertura);
    const s = cel.map((c) => c.media_recente_horas);
    const covMed = mediana(cobertura.filter((x) => x !== null));
    const q = calcularQ(s);
    const validos = s.filter((x) => x !== null && x > 0);
    porW[w] = {
      w, n, cobertura, s, covMediana: covMed,
      c2: covMed !== null && covMed <= 0.5,
      guarda: q.m >= 3,             // RES-T-106 sec. 1.4: m < 3 => W inadmissivel
      vacuo: n.some((x) => x === 0), // OP-450: admitido com n = 0 em algum instante
      A: validos.length ? Math.round((Math.max(...validos) / Math.min(...validos)) * 10) / 10 : null,
      ...q,
    };
  }
  const ordem = ordenar(porW);
  const admissiveis = GRADE_W.filter((w) => porW[w].c2);
  const corte = admissiveis.length ? admissiveis[admissiveis.length - 1] : null;
  // N0: prefixo? monotonia da cobertura em W, por instante e na mediana.
  const prefixo = admissiveis.length === 0
    || GRADE_W.slice(0, admissiveis.length).every((w, i) => w === admissiveis[i]);
  let monoInstante = true;
  for (let t = 0; t < instantes.length; t += 1) {
    for (let i = 1; i < GRADE_W.length; i += 1) {
      const a = porW[GRADE_W[i - 1]].cobertura[t];
      const b = porW[GRADE_W[i]].cobertura[t];
      if (a !== null && b !== null && b < a) monoInstante = false;
    }
  }
  let monoMediana = true;
  for (let i = 1; i < GRADE_W.length; i += 1) {
    const a = porW[GRADE_W[i - 1]].covMediana;
    const b = porW[GRADE_W[i]].covMediana;
    if (a !== null && b !== null && b < a) monoMediana = false;
  }
  return {
    instantes, gargalos: gargalos.map((g) => (g ? g.estado : null)), porW, ordem,
    admissiveis, corte, prefixo, monoInstante, monoMediana,
    argmax: ordem[0] ?? null,
    segundo: ordem[1] ?? null,
    degenerada: admissiveis.length === 0,
  };
}

function n1(grade, seeds) {
  const { instantes, porW } = grade;
  const reprovados = new Set(GRADE_W.filter((w) => !porW[w].c2));
  // matriz [instante][indice de W] dos s, nulos inclusive (preserva a marginal por instante)
  const M = instantes.map((_, t) => GRADE_W.map((w) => porW[w].s[t]));
  let acertos = 0;
  for (let seed = 1; seed <= seeds; seed += 1) {
    const rnd = mulberry32(seed);
    const perm = M.map((linha) => embaralhar(linha, rnd));
    const q = {};
    for (let i = 0; i < GRADE_W.length; i += 1) {
      q[GRADE_W[i]] = calcularQ(perm.map((linha) => linha[i]));
    }
    const ordem = ordenar(q);
    if (ordem.length && reprovados.has(ordem[0])) acertos += 1;
  }
  return acertos / seeds;
}

const GT = {
  instantes: ["20", "21", "22", "23", "24"].map((d) => `2026-08-${d}T12:00:00Z`),
  estados: ["criada", "criada", "criada", "contexto_pendente", "contexto_pendente"],
  n: { 0.5: [6, 6, 0, 0, 0], 1: [9, 14, 6, 0, 0], 2: [18, 23, 20, 6, 0], 3: [28, 32, 29, 21, 6], 5: [36, 47, 48, 44, 36], 7: [56, 69, 56, 54, 50], 10: [77, 91, 88, 77, 76] },
  cov: { 0.5: 0.000, 1: 0.059, 2: 0.198, 3: 0.287, 5: 0.450, 7: 0.554, 10: 0.871 },
  A: { 0.5: 3.2, 1: 2.7, 2: 8.2, 3: 9.1, 5: 1.8, 7: 2.0, 10: 2.5 },
  Q: { 0.5: 1.71, 1: 1.74, 2: 3.75, 3: 3.13, 5: 1.07, 7: 1.60, 10: 2.15 },
  m: { 0.5: 2, 1: 3, 2: 4, 3: 5, 5: 5, 7: 5, 10: 5 },
};

function verificarGroundTruth(cadeias, out) {
  const g = medirGrade(cadeias, GT.instantes);
  let ok = 0; let falhas = 0; const detalhe = [];
  const cmp = (rotulo, esperado, obtido) => {
    const bate = esperado === obtido;
    if (bate) ok += 1; else { falhas += 1; detalhe.push(`${rotulo}: esperado ${esperado}, obtido ${obtido}`); }
  };
  GT.estados.forEach((e, i) => cmp(`estado[${i}]`, e, g.gargalos[i]));
  for (const w of GRADE_W) {
    GT.n[w].forEach((e, i) => cmp(`n(${w})[${i}]`, e, g.porW[w].n[i]));
    cmp(`cov(${w})`, GT.cov[w].toFixed(3), g.porW[w].covMediana === null ? "-" : g.porW[w].covMediana.toFixed(3));
    cmp(`A(${w})`, GT.A[w], g.porW[w].A);
    cmp(`Q(${w})`, GT.Q[w].toFixed(2), Number.isFinite(g.porW[w].Q) ? g.porW[w].Q.toFixed(2) : String(g.porW[w].Q));
    cmp(`m(${w})`, GT.m[w], g.porW[w].m);
  }
  out.push("## 0. GROUND TRUTH — grade primaria ja publicada, celula a celula");
  out.push("");
  out.push(`estados por instante obtidos: ${g.gargalos.join(" / ")}`);
  out.push(`estados por instante publicados: ${GT.estados.join(" / ")}`);
  out.push("");
  out.push("| W (d) | n por instante (obtido) | n publicado | cob. med. obtida | publicada | A obtido | publicado | Q obtido | publicado | m obtido | publicado |");
  out.push("|--:|---|---|--:|--:|--:|--:|--:|--:|--:|--:|");
  for (const w of GRADE_W) {
    const p = g.porW[w];
    out.push(`| ${w} | ${p.n.join("/")} | ${GT.n[w].join("/")} | ${p.covMediana.toFixed(3)} | ${GT.cov[w].toFixed(3)} | ${p.A} | ${GT.A[w]} | ${Number.isFinite(p.Q) ? p.Q.toFixed(2) : p.Q} | ${GT.Q[w].toFixed(2)} | ${p.m} | ${GT.m[w]} |`);
  }
  out.push("");
  out.push(`**celulas conferidas: ${ok + falhas} | iguais: ${ok} | divergentes: ${falhas}**`);
  if (falhas) { out.push(""); out.push("DIVERGENCIAS:"); for (const d of detalhe) out.push(`- ${d}`); }
  out.push("");
  return falhas === 0;
}
/* ------------------------- fim do bloco verbatim (1) ------------------------- */

/* ------------------------------------------------------------------ *
 * BLOCO VERBATIM (2) — de COD-T-115
 * ------------------------------------------------------------------ */
function carregarCadeiaCongelada() {
  const corpo = fs.readFileSync(CADEIA_CSV, "utf8");
  const sha = crypto.createHash("sha256").update(corpo).digest("hex");
  if (sha !== SHA_CADEIA) throw new Error(`sha256 da cadeia diverge: ${sha}`);
  const porId = new Map();
  for (const l of corpo.trim().split("\n")) {
    const [id, at, destino] = l.split(",");
    if (!porId.has(id)) porId.set(id, { id, eventos: [] });
    porId.get(id).eventos.push({ at: Date.parse(at), destino: destino || null });
  }
  return { cadeias: [...porId.values()], sha, bytes: Buffer.byteLength(corpo), linhas: corpo.trim().split("\n").length };
}

function extrairDeclaracao(fonte, nome) {
  const padroes = [
    new RegExp(`^function ${nome}\\(`, "m"),
    new RegExp(`^const ${nome} = `, "m"),
    new RegExp(`^const ${nome} =$`, "m"),
  ];
  let inicio = -1;
  for (const p of padroes) { const m = fonte.match(p); if (m) { inicio = m.index; break; } }
  if (inicio < 0) return null;
  // Fecha no primeiro ponto em que chaves, parenteses e colchetes voltam a zero e a linha
  // termina — suficiente porque nenhuma das declaracoes copiadas tem string com chave solta.
  let ch = 0, pa = 0, co = 0, i = inicio, viuAbertura = false;
  for (; i < fonte.length; i += 1) {
    const c = fonte[i];
    if (c === "{") { ch += 1; viuAbertura = true; }
    else if (c === "}") ch -= 1;
    else if (c === "(") { pa += 1; viuAbertura = true; }
    else if (c === ")") pa -= 1;
    else if (c === "[") { co += 1; viuAbertura = true; }
    else if (c === "]") co -= 1;
    else if (c === "\n" && viuAbertura && ch === 0 && pa === 0 && co === 0) break;
  }
  return fonte.slice(inicio, i);
}

const NOMES_VERBATIM = [
  "horas", "mediana", "GRADE_W", "vazaoAsOf", "quantil7", "calcularQ", "ordenar", "iso",
  "G1", "G2", "G3", "GRADES", "DEFINIDOR", "mulberry32", "embaralhar", "medirGrade", "n1",
  "GT", "verificarGroundTruth",
];

function conferirVerbatim(out) {
  const deles = fs.readFileSync(COD_T114, "utf8");
  const shaDeles = crypto.createHash("sha256").update(deles).digest("hex");
  const meu = fs.readFileSync(__filename, "utf8");
  out.push("## 1. VERBATIMIDADE — o nucleo copiado e igual ao de COD-T-114, medido e nao afirmado");
  out.push("");
  out.push(`COD-T-114: ${Buffer.byteLength(deles)} B, sha256 ${shaDeles} (esperado ${SHA_COD}: ${shaDeles === SHA_COD ? "CONFERE" : "DIVERGE"})`);
  out.push("");
  let iguais = 0; const diferentes = [];
  for (const nome of NOMES_VERBATIM) {
    const a = extrairDeclaracao(deles, nome);
    const b = extrairDeclaracao(meu, nome);
    if (a !== null && b !== null && a === b) iguais += 1;
    else diferentes.push(`${nome} (${a === null ? "ausente na fonte" : b === null ? "ausente na copia" : `difere: ${a.length} B x ${b.length} B`})`);
  }
  out.push(`declaracoes conferidas: ${NOMES_VERBATIM.length} | identicas byte a byte: ${iguais} | diferentes: ${diferentes.length}`);
  if (diferentes.length) { out.push(""); for (const d of diferentes) out.push(`- ${d}`); }
  out.push("");
  out.push("Constantes escalares (HORA, DIA, TERMINAIS, S) nao entram na conferencia automatica:");
  out.push("sao uma linha cada e estao no bloco verbatim, conferiveis a vista.");
  out.push("");
  return shaDeles === SHA_COD && diferentes.length === 0;
}

const AMPLITUDES = [0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20];
const AMPL_GOVERNANTE = 0.05;
const AMPL_SAT = 1000;
const SEEDS_POR_BLOCO = 200;
const BLOCOS = 20;

// Sorteia a matriz perturbada [instante][indice de W].
// modelo "M1": um sorteio independente por celula com s != null.
// modelo "M2": dentro de cada instante, os W com o mesmo n >= 1 compartilham um sorteio.
// Celulas com s === null nao sao perturbadas e NAO consomem sorteio, nos dois modelos.
function perturbar(porW, nInstantes, amplitude, modelo, rnd) {
  const M = [];
  for (let t = 0; t < nInstantes; t += 1) {
    const linha = [];
    const porN = new Map();
    for (let i = 0; i < GRADE_W.length; i += 1) {
      const w = GRADE_W[i];
      const s = porW[w].s[t];
      if (s === null || s === undefined) { linha.push(null); continue; }
      let u;
      if (modelo === "M2") {
        const chave = porW[w].n[t];
        if (porN.has(chave)) u = porN.get(chave);
        else { u = (rnd() - 0.5) * 2 * amplitude; porN.set(chave, u); }
      } else {
        u = (rnd() - 0.5) * 2 * amplitude;
      }
      linha.push(s + u);
    }
    M.push(linha);
  }
  return M;
}

// Uma passada de `seeds` sorteios. Devolve as contagens que a secao 1.3 item 7 pre-registra.
function fracao(grade, amplitude, modelo, seedInicial, seeds) {
  const { instantes, porW } = grade;
  const reprovados = new Set(GRADE_W.filter((w) => !porW[w].c2));
  let inadmissivel = 0, igual10 = 0, p25neg = 0, p25zero = 0;
  const argmaxHist = new Map();
  const q10 = [];
  for (let k = 0; k < seeds; k += 1) {
    const seed = seedInicial + k;
    const rnd = mulberry32(seed);
    const M = perturbar(porW, instantes.length, amplitude, modelo, rnd);
    const q = {};
    for (let i = 0; i < GRADE_W.length; i += 1) {
      q[GRADE_W[i]] = calcularQ(M.map((linha) => linha[i]));
      if (q[GRADE_W[i]].p25 !== null && q[GRADE_W[i]].p25 < 0) p25neg += 1;
      if (q[GRADE_W[i]].p25 === 0) p25zero += 1;
    }
    if (Number.isFinite(q[10].Q)) q10.push(q[10].Q);
    const ordem = ordenar(q);
    const arg = ordem.length ? ordem[0] : null;
    argmaxHist.set(arg, (argmaxHist.get(arg) || 0) + 1);
    if (arg !== null && reprovados.has(arg)) inadmissivel += 1;
    if (arg === 10) igual10 += 1;
  }
  return { seeds, inadmissivel, igual10, p25neg, p25zero, argmaxHist, q10 };
}

function estat(v) {
  if (!v.length) return { media: null, sigma: null, min: null, max: null };
  const media = v.reduce((a, b) => a + b, 0) / v.length;
  const sigma = Math.sqrt(v.reduce((a, b) => a + (b - media) ** 2, 0) / v.length);
  return { media, sigma, min: Math.min(...v), max: Math.max(...v) };
}

// Roda os 20 blocos de 200 e agrega. `<theta> +/- sigma`, min e max sao sobre os BLOCOS, que e
// a unidade que o papel secao 4 pede para dado simulado.
function medirBlocos(grade, amplitude, modelo) {
  const porBloco = [];
  let inadTotal = 0, dezTotal = 0, p25neg = 0, p25zero = 0, n = 0;
  const hist = new Map(); const q10 = [];
  for (let b = 1; b <= BLOCOS; b += 1) {
    const r = fracao(grade, amplitude, modelo, (b - 1) * SEEDS_POR_BLOCO + 1, SEEDS_POR_BLOCO);
    porBloco.push(r.inadmissivel / r.seeds);
    inadTotal += r.inadmissivel; dezTotal += r.igual10; n += r.seeds;
    p25neg += r.p25neg; p25zero += r.p25zero;
    for (const [k, v] of r.argmaxHist) hist.set(k, (hist.get(k) || 0) + v);
    for (const x of r.q10) q10.push(x);
  }
  return {
    amplitude, modelo, n,
    fracaoInadmissivel: inadTotal / n,
    fracaoArgmax10: dezTotal / n,
    blocos: estat(porBloco), porBloco,
    p25neg, p25zero, hist, q10: estat(q10),
  };
}

// Ground truth de nivel 3: reproduz a saida integral de COD-T-114 e compara com MED-T-114.
function saidaNaoPerturbada(cadeias) {
  const out = [];
  out.push("# T-114 — saida bruta de medir-c2-selecao.js");
  out.push("");
  out.push(`cadeia congelada: 1296 linhas, 57505 B, ${cadeias.length} tarefas, sha256 ${SHA_CADEIA} (CONFERIDO contra o valor das Instrucoes)`);
  out.push("");
  verificarGroundTruth(cadeias, out);
  const colisoes = [];
  for (const gr of GRADES) for (const t of gr.instantes) if (DEFINIDOR.has(t)) colisoes.push(`${gr.nome}:${t}`);
  out.push("## 1. Conferencia das grades contra o conjunto definidor");
  out.push("");
  out.push(`grades: ${GRADES.length} | G1 ${G1.length} | G2 ${G2.length} | G3 ${G3.length} | S1..S${S.length} de 5 cada`);
  out.push(`instantes definidores testados (grade primaria + secundaria): ${DEFINIDOR.size}`);
  out.push(`colisoes: ${colisoes.length ? colisoes.join(", ") : "NENHUMA"}`);
  out.push(`G2 contido em G3: ${G2.every((t) => G3.includes(t)) ? "SIM (declarado nas Instrucoes)" : "NAO"}`);
  out.push("");
  const SEEDS = 200;
  out.push("## 2. Por grade");
  out.push("");
  const medidas = new Map();
  for (const gr of GRADES) {
    const g = medirGrade(cadeias, gr.instantes);
    medidas.set(gr.nome, g);
    const theta = n1(g, SEEDS);
    const iArg = GRADE_W.indexOf(g.argmax);
    const iCorte = g.corte === null ? -1 : GRADE_W.indexOf(g.corte);
    out.push(`### ${gr.nome} — ${gr.instantes.length} instantes: ${gr.instantes[0]} .. ${gr.instantes.at(-1)}`);
    out.push("");
    out.push(`gargalo por instante: ${g.gargalos.join(" / ")}`);
    out.push("");
    out.push("| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |");
    out.push("|--:|---|---|--:|--:|:-:|:-:|--:|--:|");
    for (const w of GRADE_W) {
      const p = g.porW[w];
      const marca = w === 0.5 ? " *" : "";
      const vac = p.vacuo && p.c2 ? " [vacuo]" : "";
      out.push(`| ${w}${marca} | ${p.n.join("/")} | ${p.s.map((x) => (x === null ? "—" : x)).join("/")} | ${p.m} | ${p.covMediana === null ? "—" : p.covMediana.toFixed(3)} | ${p.c2 ? "ok" : "reprova"}${vac} | ${p.guarda ? "ok" : "reprova"} | ${p.Q === null ? "—" : (Number.isFinite(p.Q) ? p.Q.toFixed(2) : "INF")} | ${p.A === null ? "—" : p.A} |`);
    }
    out.push("");
    out.push(`ordem de Q (desc, empate: W menor): ${g.ordem.join(" > ")}`);
    out.push(`argmax = ${g.argmax} (indice ${iArg + 1}/7) | segundo = ${g.segundo} | corte de C2 = ${g.corte === null ? "NENHUM (degenerada)" : `${g.corte} (indice ${iCorte + 1}/7)`}`);
    out.push(`argmax admissivel por C2 (a): ${g.argmax === null ? "—" : (g.porW[g.argmax].c2 ? "SIM" : "NAO")} | segundo admissivel: ${g.segundo === null ? "—" : (g.porW[g.segundo].c2 ? "SIM" : "NAO")}`);
    out.push(`argmax admissivel por C2+guarda (b): ${g.argmax === null ? "—" : ((g.porW[g.argmax].c2 && g.porW[g.argmax].guarda) ? "SIM" : "NAO")}`);
    out.push(`N0 — admissivel e prefixo: ${g.prefixo ? "SIM" : "NAO"} | cobertura monotona em W por instante: ${g.monoInstante ? "SIM" : "NAO"} | na mediana: ${g.monoMediana ? "SIM" : "NAO"} | corte a direita do argmax: ${iCorte >= iArg ? "SIM" : "NAO"}`);
    out.push(`N1 — theta (${SEEDS} seeds) = ${theta.toFixed(3)}`);
    out.push("");
  }
  return { linhas: out, medidas };
}
/* ------------------------- fim do bloco verbatim (2) ------------------------- */

/* ------------------------------ NOVO em T-117 --------------------------- */
const ESCADA = [20, 40, 80, 160, 320, 640, 1280];   // A_k = 20 * 2^k, k = 0..6 — FECHADA
const ESCADA_T115 = AMPLITUDES;                      // os nove degraus ja publicados
const QUANTUM = 0.1;                                 // horas() = Math.round(ms/HORA*10)/10
const DESLOC_CSEED = 4000;                           // C-seed usa as seeds 4001..8000
const BISSECCOES = 4;                                // refinamento geometrico, fechado
const LIMIAR = 0.5;

const NOMES_VERBATIM_115 = [
  "perturbar", "fracao", "estat", "medirBlocos", "carregarCadeiaCongelada", "saidaNaoPerturbada",
];
// Copiadas verbatim mas NAO auditaveis pelo extrator: escalares de uma linha (o extrator nunca
// ve abertura e corre ate o fim do arquivo) e declaracoes com parentese dentro de literal de
// string (o contador de balanceamento nao sabe distinguir codigo de texto). O programa MEDE o
// que o extrator devolve para cada uma, em vez de afirmar que sao verbatim.
const NOMES_NAO_AUDITAVEIS = [
  "SEEDS_POR_BLOCO", "BLOCOS", "AMPLITUDES", "AMPL_GOVERNANTE", "AMPL_SAT",
  "extrairDeclaracao", "conferirVerbatim", "NOMES_VERBATIM",
];

function conferirVerbatim115(out) {
  const deles = fs.readFileSync(COD_T115, "utf8");
  const shaDeles = crypto.createHash("sha256").update(deles).digest("hex");
  const meu = fs.readFileSync(__filename, "utf8");
  out.push("## 1b. VERBATIMIDADE — contra COD-T-115, a segunda fonte");
  out.push("");
  out.push(`COD-T-115: ${Buffer.byteLength(deles)} B, sha256 ${shaDeles} (esperado ${SHA_COD115}: ${shaDeles === SHA_COD115 ? "CONFERE" : "DIVERGE"})`);
  out.push("");
  let iguais = 0; const diferentes = [];
  for (const nome of NOMES_VERBATIM_115) {
    const a = extrairDeclaracao(deles, nome);
    const b = extrairDeclaracao(meu, nome);
    if (a !== null && b !== null && a === b) iguais += 1;
    else diferentes.push(`${nome} (${a === null ? "ausente na fonte" : b === null ? "ausente na copia" : `difere: ${a.length} B x ${b.length} B`})`);
  }
  out.push(`declaracoes conferidas: ${NOMES_VERBATIM_115.length} | identicas byte a byte: ${iguais} | diferentes: ${diferentes.length}`);
  if (diferentes.length) { out.push(""); for (const d of diferentes) out.push(`- ${d}`); }
  out.push("");
  out.push("Copiadas verbatim e NAO auditaveis pelo extrator — o que ele devolve, medido:");
  for (const nome of NOMES_NAO_AUDITAVEIS) {
    const a = extrairDeclaracao(deles, nome);
    const b = extrairDeclaracao(meu, nome);
    const la = a === null ? "null" : `${a.length} B`;
    const lb = b === null ? "null" : `${b.length} B`;
    out.push(`  ${nome}: fonte ${la} | copia ${lb} | iguais: ${a === b ? "sim" : "nao (o extrator nao fecha a declaracao — ver comentario no codigo)"}`);
  }
  out.push("");
  return shaDeles === SHA_COD115 && diferentes.length === 0;
}

// Identica a medirBlocos, exceto pelo deslocamento da seed inicial. Com desloc = 0 ela TEM de
// devolver exatamente o que medirBlocos devolve, e o programa confere isso (secao 7).
function medirBlocosDesloc(grade, amplitude, modelo, desloc) {
  const porBloco = [];
  let inadTotal = 0, dezTotal = 0, p25neg = 0, p25zero = 0, n = 0;
  const hist = new Map();
  for (let b = 1; b <= BLOCOS; b += 1) {
    const r = fracao(grade, amplitude, modelo, desloc + (b - 1) * SEEDS_POR_BLOCO + 1, SEEDS_POR_BLOCO);
    porBloco.push(r.inadmissivel / r.seeds);
    inadTotal += r.inadmissivel; dezTotal += r.igual10; n += r.seeds;
    p25neg += r.p25neg; p25zero += r.p25zero;
    for (const [k, v] of r.argmaxHist) hist.set(k, (hist.get(k) || 0) + v);
  }
  return {
    amplitude, modelo, n, desloc,
    fracaoInadmissivel: inadTotal / n,
    fracaoArgmax10: dezTotal / n,
    blocos: estat(porBloco), p25neg, p25zero, hist,
  };
}

// LIMITE DE ARITMETICA DE INTERVALO (RC-T-115 achado 1, reimplementado aqui).
// Sob perturbacao de amplitude A, cada s(W,t) nao nulo vive em [s-A, s+A]. Como quantil7 e
// monotono nao decrescente em cada valor da amostra:
//   P25 minimo possivel = P25(s) - A     P25 maximo possivel = P25(s) + A
//   P75 minimo possivel = P75(s) - A     P75 maximo possivel = P75(s) + A
// Logo, para Q = P75/P25 com o denominador ainda positivo:
//   Q minimo possivel = (P75 - A) / (P25 + A)
//   Q maximo possivel = (P75 + A) / (P25 - A), e +Infinity se P25 - A <= 0.
// Nao e cota de amostragem: e cota sobre TODAS as realizacoes possiveis do ruido.
function limiteIntervalo(porW, A) {
  const lim = {};
  for (const w of GRADE_W) {
    const p = porW[w];
    if (p.p25 === null || p.p75 === null) { lim[w] = { qMin: null, qMax: null }; continue; }
    const denMin = p.p25 - A;
    const qMin = (p.p75 - A) / (p.p25 + A);
    const qMax = denMin > 0 ? (p.p75 + A) / denMin : Infinity;
    lim[w] = { qMin, qMax, p25: p.p25, p75: p.p75 };
  }
  return lim;
}

// O argmax nao perturbado esta FORCADO em amplitude A se o Q minimo possivel dele exceder o Q
// maximo possivel de todo rival. Devolve tambem qual e o melhor rival, para bater com a tabela
// do achado 1 de RC-T-115.
function guardiaForcado(grade, A) {
  const alvo = grade.argmax;
  const lim = limiteIntervalo(grade.porW, A);
  let melhorRival = null; let qMaxRival = -Infinity;
  for (const w of GRADE_W) {
    if (w === alvo || lim[w].qMax === null) continue;
    if (lim[w].qMax > qMaxRival) { qMaxRival = lim[w].qMax; melhorRival = w; }
  }
  return { alvo, qMinAlvo: lim[alvo].qMin, melhorRival, qMaxRival, forcado: lim[alvo].qMin > qMaxRival };
}

// Diagnostico por W: quantas das `seeds` seeds poem cada W em cada um dos quatro regimes de
// calcularQ deduzidos na secao 1.4 do pre-registro. Usa exatamente as mesmas seeds da escada.
function diagnosticoPorW(grade, amplitude, modelo, desloc = 0) {
  const { instantes, porW } = grade;
  const reg = {};
  for (const w of GRADE_W) reg[w] = { pos: 0, meio: 0, neg: 0, zero: 0, nulo: 0 };
  const total = BLOCOS * SEEDS_POR_BLOCO;
  for (let k = 0; k < total; k += 1) {
    const rnd = mulberry32(desloc + k + 1);
    const M = perturbar(porW, instantes.length, amplitude, modelo, rnd);
    for (let i = 0; i < GRADE_W.length; i += 1) {
      const w = GRADE_W[i];
      const q = calcularQ(M.map((linha) => linha[i]));
      if (q.p25 === null) reg[w].nulo += 1;
      else if (q.p25 === 0) reg[w].zero += 1;
      else if (q.p25 > 0) reg[w].pos += 1;
      else if (q.p75 < 0) reg[w].meio += 1;   // p25 < p75 < 0  =>  Q em (0; 1]
      else reg[w].neg += 1;                    // p25 < 0 <= p75 =>  Q <= 0
    }
  }
  return { reg, total };
}

// Refinamento geometrico fechado: BISSECCOES passos dentro de [lo, hi].
function refinar(grade, lo, hi, modelo) {
  const passos = [];
  let a = lo, b = hi;
  for (let k = 1; k <= BISSECCOES; k += 1) {
    const meio = Math.sqrt(a * b);
    const r = medirBlocos(grade, meio, modelo);
    const abaixo = r.fracaoInadmissivel < LIMIAR;
    passos.push({ k, a, b, meio, f: r.fracaoInadmissivel, f10: r.fracaoArgmax10, abaixo, p25neg: r.p25neg });
    if (abaixo) b = meio; else a = meio;
  }
  return { passos, lo: a, hi: b };
}

// Le da saida bruta congelada de T-115 os numeros que o ground truth de nivel 5 tem de bater.
function lerMedicaoT115() {
  const bruto = fs.readFileSync(MED_T115, "utf8");
  const sha = crypto.createHash("sha256").update(bruto).digest("hex");
  const escada = new Map();
  for (const l of bruto.split("\n")) {
    const m = l.match(/^\| (0\.05|0\.1|0\.2|0\.5|1|2|5|10|20) \| [\d.]+ \| ([\d.]+) \| ([\d.]+) \| ([\d.]+) \| ([\d.]+) \| (\d+) \|$/);
    if (m) escada.set(Number(m[1]), { f19: m[2], f19_10: m[3], f20: m[4], f20_10: m[5], p25neg19: Number(m[6]) });
  }
  const csat = new Map();
  for (const l of bruto.split("\n")) {
    const m = l.match(/^(S19|S20) amplitude 1000 h: inadmissivel ([\d.]+) .* \| argmax==10d ([\d.]+) \| P25<0 em (\d+) de (\d+) celulas-seed \| P25=0 em (\d+)/);
    if (m) csat.set(m[1], { f: m[2], f10: m[3], p25neg: Number(m[4]), den: Number(m[5]), p25zero: Number(m[6]) });
  }
  const czero = new Map();
  for (const l of bruto.split("\n")) {
    const m = l.match(/^(S19|S20) (M1|M2) amplitude 0: inadmissivel ([\d.]+) \| argmax==10d ([\d.]+) \| n = (\d+)/);
    if (m) czero.set(`${m[1]}:${m[2]}`, { f: m[3], f10: m[4], n: Number(m[5]) });
  }
  return { sha, bytes: Buffer.byteLength(bruto), escada, csat, czero };
}

/* --------------------------------- main --------------------------------- */
function main() {
  const rel = [];
  const t0 = Date.now();
  const { cadeias, sha, bytes, linhas } = carregarCadeiaCongelada();
  rel.push("# T-117 — saida bruta de medir-travessia.js");
  rel.push("");
  rel.push(`cadeia congelada: ${linhas} linhas, ${bytes} B, ${cadeias.length} tarefas, sha256 ${sha} (CONFERIDO)`);
  rel.push("");

  const verbatimOk = conferirVerbatim(rel);
  const verbatim115Ok = conferirVerbatim115(rel);

  // ---------- ground truth nivel 4a: linha a linha contra MED-T-114 ----------
  const { linhas: reproduzido, medidas } = saidaNaoPerturbada(cadeias);
  const medicao = fs.readFileSync(MEDICAO_TXT, "utf8");
  const shaMed = crypto.createHash("sha256").update(medicao).digest("hex");
  const esperadas = medicao.replace(/\n$/, "").split("\n");
  const fim = esperadas.indexOf("## 3. Sintese");
  const alvo = fim >= 0 ? esperadas.slice(0, fim) : esperadas;
  const meu = reproduzido.slice();
  while (meu.length && meu[meu.length - 1] === "") meu.pop();
  const alvoT = alvo.slice(); while (alvoT.length && alvoT[alvoT.length - 1] === "") alvoT.pop();
  const divergentes = [];
  const maxL = Math.max(meu.length, alvoT.length);
  for (let i = 0; i < maxL; i += 1) {
    if (meu[i] !== alvoT[i]) divergentes.push(`linha ${i + 1}: obtido ${JSON.stringify(meu[i] ?? null)} | publicado ${JSON.stringify(alvoT[i] ?? null)}`);
  }
  rel.push("## 2. GROUND TRUTH NIVEL 4a — igualdade linha a linha contra MED-T-114");
  rel.push("");
  rel.push(`MED-T-114: ${Buffer.byteLength(medicao)} B, sha256 ${shaMed} (esperado ${SHA_MEDICAO}: ${shaMed === SHA_MEDICAO ? "CONFERE" : "DIVERGE"})`);
  rel.push(`linhas comparadas: ${maxL} (secoes 0, 1 e 2 de MED-T-114; a secao 3 "Sintese" nao e reproduzida)`);
  rel.push(`linhas divergentes: ${divergentes.length}`);
  if (divergentes.length) { rel.push(""); for (const d of divergentes.slice(0, 60)) rel.push(`- ${d}`); }
  rel.push("");
  const gt4aOk = divergentes.length === 0;

  // ---------- ground truth nivel 4b: S19 e S20 celula a celula ----------
  const ALVO = ["S19", "S20"];
  const GT2 = {
    S19: { argmax: 10, segundo: 7, corte: 5, Q: [1.82, 1.52, 1.50, 1.16, 1.12, 1.07, 1.07], cov10: 0.688, cov7: 0.504 },
    S20: { argmax: 10, segundo: 7, corte: 5, Q: [1.40, 1.32, 1.31, 1.12, 1.06, 1.06, 1.00], cov10: 0.688, cov7: 0.542 },
  };
  rel.push("## 3. GROUND TRUTH NIVEL 4b — S19 e S20 contra RES-T-114 secao 3.2");
  rel.push("");
  let gt4bOk = true;
  for (const nome of ALVO) {
    const g = medidas.get(nome);
    const e = GT2[nome];
    const qOrd = g.ordem.map((w) => Number(g.porW[w].Q.toFixed(2)));
    const bate = g.argmax === e.argmax && g.segundo === e.segundo && g.corte === e.corte
      && JSON.stringify(qOrd) === JSON.stringify(e.Q)
      && Number(g.porW[10].covMediana.toFixed(3)) === e.cov10
      && Number(g.porW[7].covMediana.toFixed(3)) === e.cov7;
    if (!bate) gt4bOk = false;
    rel.push(`${nome}: argmax ${g.argmax} (esp. ${e.argmax}) | segundo ${g.segundo} (esp. ${e.segundo}) | corte ${g.corte} (esp. ${e.corte}) | Q em ordem ${qOrd.map((x) => x.toFixed(2)).join(" / ")} (esp. ${e.Q.map((x) => x.toFixed(2)).join(" / ")}) | cob(10d) ${g.porW[10].covMediana.toFixed(3)} | cob(7d) ${g.porW[7].covMediana.toFixed(3)} => ${bate ? "BATE" : "DIVERGE"}`);
  }
  const s20 = medidas.get("S20");
  const empate = s20.porW[1].Q === s20.porW[2].Q;
  rel.push(`S20 — empate EXATO de ponto flutuante entre W=1 e W=2: ${empate ? "SIM" : "NAO"} (Q(1) = ${s20.porW[1].Q}, Q(2) = ${s20.porW[2].Q})`);
  if (!empate) gt4bOk = false;
  rel.push("");
  rel.push("Quantis nao perturbados de S19 e S20, que alimentam o limite de intervalo da secao 5:");
  for (const nome of ALVO) {
    const g = medidas.get(nome);
    rel.push(`  ${nome}: ` + GRADE_W.map((w) => `W=${w} m=${g.porW[w].m} P25=${g.porW[w].p25} P75=${g.porW[w].p75}`).join(" | "));
  }
  rel.push("");

  // ---------- ground truth nivel 5: a escada publicada de T-115 ----------
  const pub = lerMedicaoT115();
  rel.push("## 4. GROUND TRUTH NIVEL 5 — a escada, C-zero e C-sat publicados em MED-T-115");
  rel.push("");
  rel.push(`MED-T-115: ${pub.bytes} B, sha256 ${pub.sha} (esperado ${SHA_MED115}: ${pub.sha === SHA_MED115 ? "CONFERE" : "DIVERGE"})`);
  rel.push(`degraus lidos da fonte: ${pub.escada.size} | linhas de C-zero: ${pub.czero.size} | linhas de C-sat: ${pub.csat.size}`);
  rel.push("");
  rel.push("| A (h) | S19 inadm. obtida/publicada | S19 argmax10 | S20 inadm. | S20 argmax10 | S19 P25<0 obtido/publicado | bate |");
  rel.push("|--:|---|---|---|---|---|:-:|");
  let gt5Ok = pub.sha === SHA_MED115 && pub.escada.size === 9 && pub.czero.size === 4 && pub.csat.size === 2;
  for (const A of ESCADA_T115) {
    const e = pub.escada.get(A);
    const r19 = medirBlocos(medidas.get("S19"), A, "M1");
    const r20 = medirBlocos(medidas.get("S20"), A, "M1");
    const o = {
      f19: r19.fracaoInadmissivel.toFixed(4), f19_10: r19.fracaoArgmax10.toFixed(4),
      f20: r20.fracaoInadmissivel.toFixed(4), f20_10: r20.fracaoArgmax10.toFixed(4),
      p25neg19: r19.p25neg,
    };
    const bate = e && o.f19 === e.f19 && o.f19_10 === e.f19_10 && o.f20 === e.f20
      && o.f20_10 === e.f20_10 && o.p25neg19 === e.p25neg19;
    if (!bate) gt5Ok = false;
    rel.push(`| ${A} | ${o.f19}/${e ? e.f19 : "—"} | ${o.f19_10}/${e ? e.f19_10 : "—"} | ${o.f20}/${e ? e.f20 : "—"} | ${o.f20_10}/${e ? e.f20_10 : "—"} | ${o.p25neg19}/${e ? e.p25neg19 : "—"} | ${bate ? "SIM" : "NAO"} |`);
  }
  rel.push("");
  for (const nome of ALVO) {
    for (const modelo of ["M1", "M2"]) {
      const e = pub.czero.get(`${nome}:${modelo}`);
      const r = medirBlocos(medidas.get(nome), 0, modelo);
      const bate = e && r.fracaoInadmissivel.toFixed(6) === e.f && r.fracaoArgmax10.toFixed(6) === e.f10 && r.n === e.n;
      if (!bate) gt5Ok = false;
      rel.push(`C-zero ${nome} ${modelo}: inadmissivel ${r.fracaoInadmissivel.toFixed(6)}/${e ? e.f : "—"} | argmax10 ${r.fracaoArgmax10.toFixed(6)}/${e ? e.f10 : "—"} | n ${r.n}/${e ? e.n : "—"} => ${bate ? "BATE" : "DIVERGE"}`);
    }
  }
  const csatMedido = {};
  for (const nome of ALVO) {
    const e = pub.csat.get(nome);
    const r = medirBlocos(medidas.get(nome), AMPL_SAT, "M1");
    csatMedido[nome] = r;
    const bate = e && r.fracaoInadmissivel.toFixed(4) === e.f && r.fracaoArgmax10.toFixed(4) === e.f10
      && r.p25neg === e.p25neg && r.p25zero === e.p25zero && r.n * 7 === e.den;
    if (!bate) gt5Ok = false;
    const h = [...r.hist.entries()].sort((a, b) => Number(a[0]) - Number(b[0])).map(([w, c]) => `${w}:${(c / r.n).toFixed(3)}`).join(" ");
    rel.push(`C-sat ${nome} @1000h: inadmissivel ${r.fracaoInadmissivel.toFixed(4)}/${e ? e.f : "—"} | argmax10 ${r.fracaoArgmax10.toFixed(4)}/${e ? e.f10 : "—"} | P25<0 ${r.p25neg}/${e ? e.p25neg : "—"} de ${r.n * 7} | P25=0 ${r.p25zero}/${e ? e.p25zero : "—"} => ${bate ? "BATE" : "DIVERGE"}`);
    rel.push(`C-sat ${nome} — distribuicao do argmax: ${h}`);
  }
  rel.push("");

  // ---------- reproducao da tabela do achado 1 de RC-T-115 ----------
  rel.push("## 5. LIMITE DE ARITMETICA DE INTERVALO — reproducao da tabela de RC-T-115 achado 1");
  rel.push("");
  rel.push("Cota sobre TODAS as realizacoes do ruido, nao sobre amostra. Qmin(argmax) = (P75-A)/(P25+A);");
  rel.push("Qmax(rival) = (P75+A)/(P25-A), +Inf se P25-A <= 0. Reproduz a tabela do parecer, que foi");
  rel.push("obtida por implementacao independente (avaliacao em `vm` com main() neutralizado).");
  rel.push("");
  const RC115 = [
    { A: 0.05, g: "S19", qMin: "1.8145", qMax: "1.5255", forcado: true },
    { A: 0.05, g: "S20", qMin: "1.3978", qMax: "1.3280", forcado: true },
    { A: 0.1, g: "S19", qMin: "1.8043", qMax: "1.5323", forcado: true },
    { A: 0.1, g: "S20", qMin: "1.3911", qMax: "1.3333", forcado: true },
    { A: 0.2, g: "S19", qMin: "1.7842", qMax: "1.5459", forcado: true },
    { A: 0.2, g: "S20", qMin: "1.3778", qMax: "1.3440", forcado: true },
    { A: 0.5, g: "S19", qMin: "1.7254", qMax: "1.5879", forcado: true },
    { A: 0.5, g: "S20", qMin: "1.3388", qMax: "1.3767", forcado: false },
  ];
  rel.push("| A (h) | grade | Qmin(10d) obtido/publicado | Qmax(rival) obtido/publicado | rival | forcado obtido/publicado | bate |");
  rel.push("|--:|---|---|---|--:|---|:-:|");
  let rcOk = true;
  for (const linha of RC115) {
    const g = guardiaForcado(medidas.get(linha.g), linha.A);
    const bate = g.qMinAlvo.toFixed(4) === linha.qMin && g.qMaxRival.toFixed(4) === linha.qMax && g.forcado === linha.forcado;
    if (!bate) rcOk = false;
    rel.push(`| ${linha.A} | ${linha.g} | ${g.qMinAlvo.toFixed(4)}/${linha.qMin} | ${g.qMaxRival.toFixed(4)}/${linha.qMax} | ${g.melhorRival} | ${g.forcado ? "SIM" : "nao"}/${linha.forcado ? "SIM" : "nao"} | ${bate ? "SIM" : "NAO"} |`);
  }
  rel.push("");
  rel.push(`reproducao do achado 1 de RC-T-115: ${rcOk ? "as 8 linhas batem" : "DIVERGE"}`);
  rel.push("");

  if (!(verbatimOk && verbatim115Ok && gt4aOk && gt4bOk && gt5Ok)) {
    rel.push("GROUND TRUTH FALHOU — nenhum resultado deste programa vale (papel, secao 3).");
    rel.push(`verbatim114 ${verbatimOk} | verbatim115 ${verbatim115Ok} | GT4a ${gt4aOk} | GT4b ${gt4bOk} | GT5 ${gt5Ok}`);
    rel.push("Abortando antes de qualquer degrau novo.");
    process.stdout.write(`${rel.join("\n")}\n`);
    process.exitCode = 1;
    return;
  }

  // ---------- a escada de T-117 ----------
  rel.push("## 6. A ESCADA DE T-117 — sete degraus, razao 2, M1, 4.000 seeds cada");
  rel.push("");
  rel.push(`${BLOCOS} blocos de ${SEEDS_POR_BLOCO} seeds = ${BLOCOS * SEEDS_POR_BLOCO} por degrau e por grade; bloco b usa seeds (b-1)*${SEEDS_POR_BLOCO}+1 .. b*${SEEDS_POR_BLOCO}. Conjunto IDENTICO em todos os degraus (numeros aleatorios comuns).`);
  rel.push("");
  rel.push("| A (h) | x quantum | S19 inadm. | sigma bloco | min | max | S19 argmax10 | S20 inadm. | S20 argmax10 | S19 P25<0 /28000 | S19 P25=0 | forcado? |");
  rel.push("|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|:-:|");
  const escada = [];
  for (const A of ESCADA) {
    const r19 = medirBlocos(medidas.get("S19"), A, "M1");
    const r20 = medirBlocos(medidas.get("S20"), A, "M1");
    const forc = guardiaForcado(medidas.get("S19"), A);
    escada.push({ A, r19, r20, forc });
    rel.push(`| ${A} | ${(A / QUANTUM).toFixed(0)} | ${r19.fracaoInadmissivel.toFixed(4)} | ${r19.blocos.sigma.toFixed(4)} | ${r19.blocos.min.toFixed(3)} | ${r19.blocos.max.toFixed(3)} | ${r19.fracaoArgmax10.toFixed(4)} | ${r20.fracaoInadmissivel.toFixed(4)} | ${r20.fracaoArgmax10.toFixed(4)} | ${r19.p25neg} | ${r19.p25zero} | ${forc.forcado ? "SIM" : "nao"} |`);
  }
  rel.push("");
  rel.push("Limite de intervalo em cada degrau (S19), que sustenta a coluna `forcado?`:");
  for (const A of ESCADA) {
    const g = guardiaForcado(medidas.get("S19"), A);
    rel.push(`  A=${A} h: Qmin(10d) = ${g.qMinAlvo.toFixed(4)} | Qmax(melhor rival, W=${g.melhorRival}) = ${g.qMaxRival === Infinity ? "+Inf" : g.qMaxRival.toFixed(4)} | forcado: ${g.forcado ? "SIM" : "NAO"}`);
  }
  rel.push("");
  rel.push("Distribuicao do argmax por degrau (S19), fracao sobre 4.000 seeds:");
  for (const e of escada) {
    const h = GRADE_W.map((w) => `${w}:${((e.r19.hist.get(w) || 0) / e.r19.n).toFixed(3)}`).join(" ");
    const nulo = e.r19.hist.get(null) || 0;
    rel.push(`  A=${e.A} h: ${h}${nulo ? ` | argmax nulo: ${nulo}` : ""}`);
  }
  rel.push("");

  // ---------- veredito sobre a escada ----------
  const abaixo = escada.filter((e) => e.r19.fracaoInadmissivel < LIMIAR);
  const primeiro = abaixo.length ? abaixo[0] : null;
  let naoCrescente = true; const subidas = [];
  for (let i = 1; i < escada.length; i += 1) {
    if (escada[i].r19.fracaoInadmissivel > escada[i - 1].r19.fracaoInadmissivel) {
      naoCrescente = false;
      subidas.push(`${escada[i - 1].A}h ${escada[i - 1].r19.fracaoInadmissivel.toFixed(4)} -> ${escada[i].A}h ${escada[i].r19.fracaoInadmissivel.toFixed(4)}`);
    }
  }
  let voltaAcima = null;
  if (primeiro) {
    const depois = escada.filter((e) => e.A > primeiro.A && e.r19.fracaoInadmissivel >= LIMIAR);
    voltaAcima = depois.length ? depois.map((e) => `${e.A}h ${e.r19.fracaoInadmissivel.toFixed(4)}`).join(", ") : null;
  }
  rel.push("## 7. A RESPOSTA — regra de leitura pre-registrada (secao 1.3 item 7 de RES-T-117)");
  rel.push("");
  rel.push(`degraus com f19 < 0,50: ${abaixo.length ? abaixo.map((e) => `${e.A}h (${e.r19.fracaoInadmissivel.toFixed(4)})`).join(", ") : "NENHUM"}`);
  rel.push(`A* (menor degrau abaixo de 0,50): ${primeiro ? `${primeiro.A} h` : "NAO EXISTE — o criterio de morte DISPARA"}`);
  if (primeiro) {
    rel.push(`intervalo que encerra a travessia: [${primeiro.A / 2}; ${primeiro.A}] h = [${(primeiro.A / 2 / QUANTUM).toFixed(0)}x; ${(primeiro.A / QUANTUM).toFixed(0)}x] o quantum de ${QUANTUM} h`);
    rel.push(`f19 nos extremos do intervalo: ${escada.find((e) => e.A === primeiro.A / 2) ? escada.find((e) => e.A === primeiro.A / 2).r19.fracaoInadmissivel.toFixed(4) : "(abaixo da escada)"} -> ${primeiro.r19.fracaoInadmissivel.toFixed(4)}`);
  }
  rel.push(`f19 nao crescente nos sete degraus: ${naoCrescente ? "SIM" : `NAO — subidas: ${subidas.join(" ; ")}`}`);
  rel.push(`f19 volta acima de 0,50 depois de A*: ${voltaAcima ? `SIM — ${voltaAcima}` : "nao"}`);
  rel.push("");

  // ---------- refinamento ----------
  let ref = null;
  if (primeiro) {
    rel.push("## 8. REFINAMENTO — 4 bisseccoes geometricas, secundario, nunca veredito");
    rel.push("");
    ref = refinar(medidas.get("S19"), primeiro.A / 2, primeiro.A, "M1");
    rel.push("| passo | [lo; hi] antes | ponto medido | f19 | argmax10 | abaixo de 0,50? | P25<0 |");
    rel.push("|--:|---|--:|--:|--:|:-:|--:|");
    for (const p of ref.passos) {
      rel.push(`| ${p.k} | [${p.a.toFixed(3)}; ${p.b.toFixed(3)}] | ${p.meio.toFixed(3)} | ${p.f.toFixed(4)} | ${p.f10.toFixed(4)} | ${p.abaixo ? "sim" : "nao"} | ${p.p25neg} |`);
    }
    const largura = ref.hi / ref.lo;
    rel.push("");
    rel.push(`intervalo refinado: [${ref.lo.toFixed(3)}; ${ref.hi.toFixed(3)}] h = [${(ref.lo / QUANTUM).toFixed(1)}x; ${(ref.hi / QUANTUM).toFixed(1)}x] o quantum | largura ${largura.toFixed(4)} (${((largura - 1) * 100).toFixed(2)}%)`);
    const erroBin = Math.sqrt(0.25 / (BLOCOS * SEEDS_POR_BLOCO));
    rel.push(`erro binomial com ${BLOCOS * SEEDS_POR_BLOCO} sorteios em p=0,5: ${erroBin.toFixed(4)}`);
    const abaixoDoRuido = ref.passos.filter((p, i) => i > 0 && Math.abs(p.f - ref.passos[i - 1].f) < erroBin);
    rel.push(`passos em que |delta f19| ficou abaixo do erro binomial: ${abaixoDoRuido.length ? abaixoDoRuido.map((p) => p.k).join(", ") : "nenhum"}`);
    rel.push("");
  }

  // ---------- C-seed ----------
  rel.push("## 9. C-seed — a escada inteira sobre um conjunto de seeds DISJUNTO (4.001..8.000)");
  rel.push("");
  const identidade = medirBlocosDesloc(medidas.get("S19"), 20, "M1", 0);
  const referencia = escada[0].r19;
  const identidadeOk = identidade.fracaoInadmissivel === referencia.fracaoInadmissivel
    && identidade.fracaoArgmax10 === referencia.fracaoArgmax10 && identidade.p25neg === referencia.p25neg;
  rel.push(`conferencia de identidade (medirBlocosDesloc com desloc=0 vs medirBlocos, A=20 h): ${identidadeOk ? "IDENTICO" : "DIVERGE"} (${identidade.fracaoInadmissivel.toFixed(6)} vs ${referencia.fracaoInadmissivel.toFixed(6)})`);
  rel.push("");
  rel.push("| A (h) | f19 seeds 1..4000 | f19 seeds 4001..8000 | delta | abaixo de 0,50 (bloco 2)? |");
  rel.push("|--:|--:|--:|--:|:-:|");
  const escadaC = [];
  for (const e of escada) {
    const r = medirBlocosDesloc(medidas.get("S19"), e.A, "M1", DESLOC_CSEED);
    escadaC.push({ A: e.A, f: r.fracaoInadmissivel });
    rel.push(`| ${e.A} | ${e.r19.fracaoInadmissivel.toFixed(4)} | ${r.fracaoInadmissivel.toFixed(4)} | ${(r.fracaoInadmissivel - e.r19.fracaoInadmissivel >= 0 ? "+" : "") + (r.fracaoInadmissivel - e.r19.fracaoInadmissivel).toFixed(4)} | ${r.fracaoInadmissivel < LIMIAR ? "sim" : "nao"} |`);
  }
  const abaixoC = escadaC.filter((e) => e.f < LIMIAR);
  const primeiroC = abaixoC.length ? abaixoC[0] : null;
  const cseedOk = identidadeOk && ((primeiro === null && primeiroC === null) || (primeiro && primeiroC && primeiro.A === primeiroC.A));
  rel.push("");
  rel.push(`A* no conjunto disjunto: ${primeiroC ? `${primeiroC.A} h` : "NAO EXISTE"} | A* no conjunto principal: ${primeiro ? `${primeiro.A} h` : "NAO EXISTE"} => ${cseedOk ? "MESMO DEGRAU" : "DEGRAUS DIFERENTES — a discordancia e a resolucao real"}`);
  const maxDelta = Math.max(...escadaC.map((e, i) => Math.abs(e.f - escada[i].r19.fracaoInadmissivel)));
  rel.push(`maior |delta| entre os dois conjuntos, sobre os sete degraus: ${maxDelta.toFixed(4)} (erro binomial esperado ~${Math.sqrt(0.25 / (BLOCOS * SEEDS_POR_BLOCO)).toFixed(4)})`);
  rel.push("");

  // ---------- diagnostico por W ----------
  rel.push("## 10. DIAGNOSTICO — os quatro regimes de calcularQ por W e por degrau (S19)");
  rel.push("");
  rel.push("pos = P25>0 (Q>=1, topo) | meio = P25<P75<0 (Q em (0;1]) | neg = P25<0<=P75 (Q<=0, fim) | zero = P25==0 (Q=Inf, primeiro) | nulo = serie vazia");
  rel.push("Contagens sobre 4.000 seeds por celula. `RC-T-115` achado 2 mede que RES-T-115 descartou esta informacao.");
  rel.push("");
  for (const A of ESCADA) {
    const d = diagnosticoPorW(medidas.get("S19"), A, "M1", 0);
    rel.push(`A = ${A} h (${(A / QUANTUM).toFixed(0)}x o quantum):`);
    rel.push("| W | pos | meio | neg | zero | nulo |");
    rel.push("|--:|--:|--:|--:|--:|--:|");
    for (const w of GRADE_W) {
      const r = d.reg[w];
      rel.push(`| ${w} | ${r.pos} | ${r.meio} | ${r.neg} | ${r.zero} | ${r.nulo} |`);
    }
    rel.push("");
  }

  // ---------- veredito ----------
  rel.push("## 11. VEREDITO CONTRA O CRITERIO DE MORTE");
  rel.push("");
  rel.push(`estatistica governante: S19, M1, fracao de argmax INADMISSIVEL por C2, ${BLOCOS * SEEDS_POR_BLOCO} seeds por degrau`);
  rel.push(`limiar pre-registrado: < 0,50 em algum degrau ate 1.280 h`);
  rel.push(`CRITERIO DE MORTE: ${primeiro ? "nao dispara" : "DISPARA"}`);
  if (primeiro) {
    rel.push(`A* = ${primeiro.A} h = ${(primeiro.A / QUANTUM).toFixed(0)}x o quantum de ${QUANTUM} h; intervalo [${primeiro.A / 2}; ${primeiro.A}] h = [${(primeiro.A / 2 / QUANTUM).toFixed(0)}x; ${(primeiro.A / QUANTUM).toFixed(0)}x]`);
    if (ref) rel.push(`intervalo refinado: [${ref.lo.toFixed(3)}; ${ref.hi.toFixed(3)}] h = [${(ref.lo / QUANTUM).toFixed(1)}x; ${(ref.hi / QUANTUM).toFixed(1)}x] o quantum`);
  }
  rel.push(`controles: verbatim114 ${verbatimOk ? "OK" : "FALHOU"} | verbatim115 ${verbatim115Ok ? "OK" : "FALHOU"} | GT4a ${gt4aOk ? "OK" : "FALHOU"} | GT4b ${gt4bOk ? "OK" : "FALHOU"} | GT5 ${gt5Ok ? "OK" : "FALHOU"} | RC-T-115 achado 1 ${rcOk ? "REPRODUZIDO" : "DIVERGE"} | C-seed ${cseedOk ? "OK" : "DISCORDA"}`);
  rel.push(`tempo total: ${((Date.now() - t0) / 1000).toFixed(1)} s | node ${process.version} | ${process.platform}/${process.arch}`);
  rel.push("");
  rel.push("* W = 0,5d marcado em toda tabela em que aparece (RC-T-106 achado 3, herdado).");

  process.stdout.write(`${rel.join("\n")}\n`);
}

main();

## research/tarefas/T-117/outbox/tabelas/medicao.txt

# T-117 — saida bruta de medir-travessia.js

cadeia congelada: 1296 linhas, 57505 B, 114 tarefas, sha256 af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919 (CONFERIDO)

## 1. VERBATIMIDADE — o nucleo copiado e igual ao de COD-T-114, medido e nao afirmado

COD-T-114: 21352 B, sha256 1a4f5859c702be0f9cdc1820b263d9e0f9e6cca53f38052e10e70ab33198c452 (esperado 1a4f5859c702be0f9cdc1820b263d9e0f9e6cca53f38052e10e70ab33198c452: CONFERE)

declaracoes conferidas: 19 | identicas byte a byte: 19 | diferentes: 0

Constantes escalares (HORA, DIA, TERMINAIS, S) nao entram na conferencia automatica:
sao uma linha cada e estao no bloco verbatim, conferiveis a vista.

## 1b. VERBATIMIDADE — contra COD-T-115, a segunda fonte

COD-T-115: 34514 B, sha256 3cf2d8592085ccd4061b0a4d3107bf847e92d3987aab9270ef381ed88fdb444f (esperado 3cf2d8592085ccd4061b0a4d3107bf847e92d3987aab9270ef381ed88fdb444f: CONFERE)

declaracoes conferidas: 6 | identicas byte a byte: 6 | diferentes: 0

Copiadas verbatim e NAO auditaveis pelo extrator — o que ele devolve, medido:
  SEEDS_POR_BLOCO: fonte 104 B | copia 104 B | iguais: sim
  BLOCOS: fonte 75 B | copia 75 B | iguais: sim
  AMPLITUDES: fonte 58 B | copia 58 B | iguais: sim
  AMPL_GOVERNANTE: fonte 157 B | copia 157 B | iguais: sim
  AMPL_SAT: fonte 127 B | copia 127 B | iguais: sim
  extrairDeclaracao: fonte 20396 B | copia 37219 B | iguais: nao (o extrator nao fecha a declaracao — ver comentario no codigo)
  conferirVerbatim: fonte 1371 B | copia 1371 B | iguais: sim
  NOMES_VERBATIM: fonte 239 B | copia 239 B | iguais: sim

## 2. GROUND TRUTH NIVEL 4a — igualdade linha a linha contra MED-T-114

MED-T-114: 36708 B, sha256 22d5a540c6bb841bac394e0c6ba22e61628db6faade4a7adcc96a006d08ac964 (esperado 22d5a540c6bb841bac394e0c6ba22e61628db6faade4a7adcc96a006d08ac964: CONFERE)
linhas comparadas: 554 (secoes 0, 1 e 2 de MED-T-114; a secao 3 "Sintese" nao e reproduzida)
linhas divergentes: 0

## 3. GROUND TRUTH NIVEL 4b — S19 e S20 contra RES-T-114 secao 3.2

S19: argmax 10 (esp. 10) | segundo 7 (esp. 7) | corte 5 (esp. 5) | Q em ordem 1.82 / 1.52 / 1.50 / 1.16 / 1.12 / 1.07 / 1.07 (esp. 1.82 / 1.52 / 1.50 / 1.16 / 1.12 / 1.07 / 1.07) | cob(10d) 0.688 | cob(7d) 0.504 => BATE
S20: argmax 10 (esp. 10) | segundo 7 (esp. 7) | corte 5 (esp. 5) | Q em ordem 1.40 / 1.32 / 1.31 / 1.12 / 1.06 / 1.06 / 1.00 (esp. 1.40 / 1.32 / 1.31 / 1.12 / 1.06 / 1.06 / 1.00) | cob(10d) 0.688 | cob(7d) 0.542 => BATE
S20 — empate EXATO de ponto flutuante entre W=1 e W=2: SIM (Q(1) = 1.0616740088105727, Q(2) = 1.0616740088105727)

Quantis nao perturbados de S19 e S20, que alimentam o limite de intervalo da secao 5:
  S19: W=0.5 m=4 P25=43.650000000000006 P75=48.775000000000006 | W=1 m=4 P25=45.4 P75=48.775000000000006 | W=2 m=4 P25=45.4 P75=48.775000000000006 | W=3 m=5 P25=39.2 P75=45.4 | W=5 m=5 P25=22.5 P75=33.8 | W=7 m=5 P25=18.7 P75=28.4 | W=10 m=5 P25=13.7 P75=25
  S20: W=0.5 m=4 P25=43.650000000000006 P75=48.775000000000006 | W=1 m=5 P25=45.4 P75=48.2 | W=2 m=5 P25=45.4 P75=48.2 | W=3 m=5 P25=45.4 P75=45.4 | W=5 m=5 P25=26.4 P75=34.6 | W=7 m=5 P25=22 P75=29.1 | W=10 m=5 P25=17.8 P75=25

## 4. GROUND TRUTH NIVEL 5 — a escada, C-zero e C-sat publicados em MED-T-115

MED-T-115: 5897 B, sha256 43a7aa3d88fd8dc7bad6b8e80aea707aefa8daae08bd254b44c069195a20d9f2 (esperado 43a7aa3d88fd8dc7bad6b8e80aea707aefa8daae08bd254b44c069195a20d9f2: CONFERE)
degraus lidos da fonte: 9 | linhas de C-zero: 4 | linhas de C-sat: 2

| A (h) | S19 inadm. obtida/publicada | S19 argmax10 | S20 inadm. | S20 argmax10 | S19 P25<0 obtido/publicado | bate |
|--:|---|---|---|---|---|:-:|
| 0.05 | 1.0000/1.0000 | 1.0000/1.0000 | 1.0000/1.0000 | 1.0000/1.0000 | 0/0 | SIM |
| 0.1 | 1.0000/1.0000 | 1.0000/1.0000 | 1.0000/1.0000 | 1.0000/1.0000 | 0/0 | SIM |
| 0.2 | 1.0000/1.0000 | 1.0000/1.0000 | 1.0000/1.0000 | 1.0000/1.0000 | 0/0 | SIM |
| 0.5 | 1.0000/1.0000 | 1.0000/1.0000 | 1.0000/1.0000 | 0.9948/0.9948 | 0/0 | SIM |
| 1 | 1.0000/1.0000 | 1.0000/1.0000 | 0.9483/0.9483 | 0.8498/0.8498 | 0/0 | SIM |
| 2 | 0.9507/0.9507 | 0.8795/0.8795 | 0.8217/0.8217 | 0.6190/0.6190 | 0/0 | SIM |
| 5 | 0.8205/0.8205 | 0.6038/0.6038 | 0.7392/0.7392 | 0.4840/0.4840 | 0/0 | SIM |
| 10 | 0.7362/0.7362 | 0.4570/0.4570 | 0.7057/0.7057 | 0.4283/0.4283 | 0/0 | SIM |
| 20 | 0.6935/0.6935 | 0.3723/0.3723 | 0.7258/0.7258 | 0.4345/0.4345 | 279/279 | SIM |

C-zero S19 M1: inadmissivel 1.000000/1.000000 | argmax10 1.000000/1.000000 | n 4000/4000 => BATE
C-zero S19 M2: inadmissivel 1.000000/1.000000 | argmax10 1.000000/1.000000 | n 4000/4000 => BATE
C-zero S20 M1: inadmissivel 1.000000/1.000000 | argmax10 1.000000/1.000000 | n 4000/4000 => BATE
C-zero S20 M2: inadmissivel 1.000000/1.000000 | argmax10 1.000000/1.000000 | n 4000/4000 => BATE
C-sat S19 @1000h: inadmissivel 0.2507/0.2507 | argmax10 0.1283/0.1283 | P25<0 21696/21696 de 28000 | P25=0 0/0 => BATE
C-sat S19 — distribuicao do argmax: 0.5:0.163 1:0.167 2:0.159 3:0.127 5:0.135 7:0.122 10:0.128
C-sat S20 @1000h: inadmissivel 0.2632/0.2632 | argmax10 0.1295/0.1295 | P25<0 21847/21847 de 28000 | P25=0 0/0 => BATE
C-sat S20 — distribuicao do argmax: 0.5:0.171 1:0.143 2:0.149 3:0.142 5:0.132 7:0.134 10:0.130

## 5. LIMITE DE ARITMETICA DE INTERVALO — reproducao da tabela de RC-T-115 achado 1

Cota sobre TODAS as realizacoes do ruido, nao sobre amostra. Qmin(argmax) = (P75-A)/(P25+A);
Qmax(rival) = (P75+A)/(P25-A), +Inf se P25-A <= 0. Reproduz a tabela do parecer, que foi
obtida por implementacao independente (avaliacao em `vm` com main() neutralizado).

| A (h) | grade | Qmin(10d) obtido/publicado | Qmax(rival) obtido/publicado | rival | forcado obtido/publicado | bate |
|--:|---|---|---|--:|---|:-:|
| 0.05 | S19 | 1.8145/1.8145 | 1.5255/1.5255 | 7 | SIM/SIM | SIM |
| 0.05 | S20 | 1.3978/1.3978 | 1.3280/1.3280 | 7 | SIM/SIM | SIM |
| 0.1 | S19 | 1.8043/1.8043 | 1.5323/1.5323 | 7 | SIM/SIM | SIM |
| 0.1 | S20 | 1.3911/1.3911 | 1.3333/1.3333 | 7 | SIM/SIM | SIM |
| 0.2 | S19 | 1.7842/1.7842 | 1.5459/1.5459 | 7 | SIM/SIM | SIM |
| 0.2 | S20 | 1.3778/1.3778 | 1.3440/1.3440 | 7 | SIM/SIM | SIM |
| 0.5 | S19 | 1.7254/1.7254 | 1.5879/1.5879 | 7 | SIM/SIM | SIM |
| 0.5 | S20 | 1.3388/1.3388 | 1.3767/1.3767 | 7 | nao/nao | SIM |

reproducao do achado 1 de RC-T-115: as 8 linhas batem

## 6. A ESCADA DE T-117 — sete degraus, razao 2, M1, 4.000 seeds cada

20 blocos de 200 seeds = 4000 por degrau e por grade; bloco b usa seeds (b-1)*200+1 .. b*200. Conjunto IDENTICO em todos os degraus (numeros aleatorios comuns).

| A (h) | x quantum | S19 inadm. | sigma bloco | min | max | S19 argmax10 | S20 inadm. | S20 argmax10 | S19 P25<0 /28000 | S19 P25=0 | forcado? |
|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|:-:|
| 20 | 200 | 0.6935 | 0.0292 | 0.635 | 0.745 | 0.3723 | 0.7258 | 0.4345 | 279 | 0 | nao |
| 40 | 400 | 0.4005 | 0.0325 | 0.320 | 0.450 | 0.1890 | 0.4410 | 0.2040 | 3816 | 0 | nao |
| 80 | 800 | 0.2025 | 0.0374 | 0.155 | 0.285 | 0.0988 | 0.2097 | 0.0900 | 11677 | 0 | nao |
| 160 | 1600 | 0.2090 | 0.0278 | 0.155 | 0.255 | 0.1035 | 0.2245 | 0.1060 | 17484 | 0 | nao |
| 320 | 3200 | 0.2318 | 0.0376 | 0.170 | 0.300 | 0.1128 | 0.2460 | 0.1145 | 20089 | 0 | nao |
| 640 | 6400 | 0.2420 | 0.0281 | 0.200 | 0.305 | 0.1247 | 0.2550 | 0.1265 | 21307 | 0 | nao |
| 1280 | 12800 | 0.2552 | 0.0334 | 0.175 | 0.310 | 0.1293 | 0.2675 | 0.1320 | 21857 | 0 | nao |

Limite de intervalo em cada degrau (S19), que sustenta a coluna `forcado?`:
  A=20 h: Qmin(10d) = 0.1484 | Qmax(melhor rival, W=7) = +Inf | forcado: NAO
  A=40 h: Qmin(10d) = -0.2793 | Qmax(melhor rival, W=3) = +Inf | forcado: NAO
  A=80 h: Qmin(10d) = -0.5870 | Qmax(melhor rival, W=0.5) = +Inf | forcado: NAO
  A=160 h: Qmin(10d) = -0.7772 | Qmax(melhor rival, W=0.5) = +Inf | forcado: NAO
  A=320 h: Qmin(10d) = -0.8840 | Qmax(melhor rival, W=0.5) = +Inf | forcado: NAO
  A=640 h: Qmin(10d) = -0.9408 | Qmax(melhor rival, W=0.5) = +Inf | forcado: NAO
  A=1280 h: Qmin(10d) = -0.9701 | Qmax(melhor rival, W=0.5) = +Inf | forcado: NAO

Distribuicao do argmax por degrau (S19), fracao sobre 4.000 seeds:
  A=20 h: 0.5:0.007 1:0.005 2:0.008 3:0.060 5:0.226 7:0.321 10:0.372
  A=40 h: 0.5:0.058 1:0.048 2:0.053 3:0.215 5:0.225 7:0.211 10:0.189
  A=80 h: 0.5:0.172 1:0.163 2:0.170 3:0.166 5:0.128 7:0.104 10:0.099
  A=160 h: 0.5:0.167 1:0.180 2:0.178 3:0.146 5:0.119 7:0.105 10:0.103
  A=320 h: 0.5:0.161 1:0.172 2:0.175 3:0.134 5:0.126 7:0.119 10:0.113
  A=640 h: 0.5:0.160 1:0.167 2:0.168 3:0.131 5:0.133 7:0.117 10:0.125
  A=1280 h: 0.5:0.160 1:0.167 2:0.160 3:0.125 5:0.133 7:0.126 10:0.129

## 7. A RESPOSTA — regra de leitura pre-registrada (secao 1.3 item 7 de RES-T-117)

degraus com f19 < 0,50: 40h (0.4005), 80h (0.2025), 160h (0.2090), 320h (0.2318), 640h (0.2420), 1280h (0.2552)
A* (menor degrau abaixo de 0,50): 40 h
intervalo que encerra a travessia: [20; 40] h = [200x; 400x] o quantum de 0.1 h
f19 nos extremos do intervalo: 0.6935 -> 0.4005
f19 nao crescente nos sete degraus: NAO — subidas: 80h 0.2025 -> 160h 0.2090 ; 160h 0.2090 -> 320h 0.2318 ; 320h 0.2318 -> 640h 0.2420 ; 640h 0.2420 -> 1280h 0.2552
f19 volta acima de 0,50 depois de A*: nao

## 8. REFINAMENTO — 4 bisseccoes geometricas, secundario, nunca veredito

| passo | [lo; hi] antes | ponto medido | f19 | argmax10 | abaixo de 0,50? | P25<0 |
|--:|---|--:|--:|--:|:-:|--:|
| 1 | [20.000; 40.000] | 28.284 | 0.6148 | 0.3013 | nao | 1414 |
| 2 | [28.284; 40.000] | 33.636 | 0.5035 | 0.2440 | nao | 2512 |
| 3 | [33.636; 40.000] | 36.680 | 0.4470 | 0.2137 | sim | 3178 |
| 4 | [33.636; 36.680] | 35.125 | 0.4743 | 0.2293 | sim | 2841 |

intervalo refinado: [33.636; 35.125] h = [336.4x; 351.3x] o quantum | largura 1.0443 (4.43%)
erro binomial com 4000 sorteios em p=0,5: 0.0079
passos em que |delta f19| ficou abaixo do erro binomial: nenhum

## 9. C-seed — a escada inteira sobre um conjunto de seeds DISJUNTO (4.001..8.000)

conferencia de identidade (medirBlocosDesloc com desloc=0 vs medirBlocos, A=20 h): IDENTICO (0.693500 vs 0.693500)

| A (h) | f19 seeds 1..4000 | f19 seeds 4001..8000 | delta | abaixo de 0,50 (bloco 2)? |
|--:|--:|--:|--:|:-:|
| 20 | 0.6935 | 0.6927 | -0.0008 | nao |
| 40 | 0.4005 | 0.3927 | -0.0078 | sim |
| 80 | 0.2025 | 0.2102 | +0.0077 | sim |
| 160 | 0.2090 | 0.2268 | +0.0178 | sim |
| 320 | 0.2318 | 0.2385 | +0.0067 | sim |
| 640 | 0.2420 | 0.2545 | +0.0125 | sim |
| 1280 | 0.2552 | 0.2622 | +0.0070 | sim |

A* no conjunto disjunto: 40 h | A* no conjunto principal: 40 h => MESMO DEGRAU
maior |delta| entre os dois conjuntos, sobre os sete degraus: 0.0178 (erro binomial esperado ~0.0079)

## 10. DIAGNOSTICO — os quatro regimes de calcularQ por W e por degrau (S19)

pos = P25>0 (Q>=1, topo) | meio = P25<P75<0 (Q em (0;1]) | neg = P25<0<=P75 (Q<=0, fim) | zero = P25==0 (Q=Inf, primeiro) | nulo = serie vazia
Contagens sobre 4.000 seeds por celula. `RC-T-115` achado 2 mede que RES-T-115 descartou esta informacao.

A = 20 h (200x o quantum):
| W | pos | meio | neg | zero | nulo |
|--:|--:|--:|--:|--:|--:|
| 0.5 | 4000 | 0 | 0 | 0 | 0 |
| 1 | 4000 | 0 | 0 | 0 | 0 |
| 2 | 4000 | 0 | 0 | 0 | 0 |
| 3 | 4000 | 0 | 0 | 0 | 0 |
| 5 | 4000 | 0 | 0 | 0 | 0 |
| 7 | 3973 | 0 | 27 | 0 | 0 |
| 10 | 3748 | 0 | 252 | 0 | 0 |

A = 40 h (400x o quantum):
| W | pos | meio | neg | zero | nulo |
|--:|--:|--:|--:|--:|--:|
| 0.5 | 4000 | 0 | 0 | 0 | 0 |
| 1 | 4000 | 0 | 0 | 0 | 0 |
| 2 | 4000 | 0 | 0 | 0 | 0 |
| 3 | 3976 | 0 | 24 | 0 | 0 |
| 5 | 3174 | 6 | 820 | 0 | 0 |
| 7 | 2697 | 32 | 1271 | 0 | 0 |
| 10 | 2337 | 87 | 1576 | 0 | 0 |

A = 80 h (800x o quantum):
| W | pos | meio | neg | zero | nulo |
|--:|--:|--:|--:|--:|--:|
| 0.5 | 2992 | 41 | 967 | 0 | 0 |
| 1 | 3073 | 20 | 907 | 0 | 0 |
| 2 | 3060 | 34 | 906 | 0 | 0 |
| 3 | 2350 | 86 | 1564 | 0 | 0 |
| 5 | 1857 | 159 | 1984 | 0 | 0 |
| 7 | 1566 | 239 | 2195 | 0 | 0 |
| 10 | 1425 | 291 | 2284 | 0 | 0 |

A = 160 h (1600x o quantum):
| W | pos | meio | neg | zero | nulo |
|--:|--:|--:|--:|--:|--:|
| 0.5 | 1822 | 255 | 1923 | 0 | 0 |
| 1 | 1935 | 241 | 1824 | 0 | 0 |
| 2 | 1861 | 237 | 1902 | 0 | 0 |
| 3 | 1470 | 304 | 2226 | 0 | 0 |
| 5 | 1257 | 384 | 2359 | 0 | 0 |
| 7 | 1110 | 437 | 2453 | 0 | 0 |
| 10 | 1061 | 476 | 2463 | 0 | 0 |

A = 320 h (3200x o quantum):
| W | pos | meio | neg | zero | nulo |
|--:|--:|--:|--:|--:|--:|
| 0.5 | 1287 | 494 | 2219 | 0 | 0 |
| 1 | 1392 | 489 | 2119 | 0 | 0 |
| 2 | 1321 | 495 | 2184 | 0 | 0 |
| 3 | 1091 | 492 | 2417 | 0 | 0 |
| 5 | 1004 | 520 | 2476 | 0 | 0 |
| 7 | 926 | 568 | 2506 | 0 | 0 |
| 10 | 890 | 567 | 2543 | 0 | 0 |

A = 640 h (6400x o quantum):
| W | pos | meio | neg | zero | nulo |
|--:|--:|--:|--:|--:|--:|
| 0.5 | 1070 | 664 | 2266 | 0 | 0 |
| 1 | 1131 | 629 | 2240 | 0 | 0 |
| 2 | 1057 | 674 | 2269 | 0 | 0 |
| 3 | 903 | 618 | 2479 | 0 | 0 |
| 5 | 889 | 628 | 2483 | 0 | 0 |
| 7 | 823 | 643 | 2534 | 0 | 0 |
| 10 | 820 | 644 | 2536 | 0 | 0 |

A = 1280 h (12800x o quantum):
| W | pos | meio | neg | zero | nulo |
|--:|--:|--:|--:|--:|--:|
| 0.5 | 965 | 766 | 2269 | 0 | 0 |
| 1 | 1022 | 709 | 2269 | 0 | 0 |
| 2 | 930 | 769 | 2301 | 0 | 0 |
| 3 | 814 | 688 | 2498 | 0 | 0 |
| 5 | 834 | 672 | 2494 | 0 | 0 |
| 7 | 794 | 686 | 2520 | 0 | 0 |
| 10 | 784 | 676 | 2540 | 0 | 0 |

## 11. VEREDITO CONTRA O CRITERIO DE MORTE

estatistica governante: S19, M1, fracao de argmax INADMISSIVEL por C2, 4000 seeds por degrau
limiar pre-registrado: < 0,50 em algum degrau ate 1.280 h
CRITERIO DE MORTE: nao dispara
A* = 40 h = 400x o quantum de 0.1 h; intervalo [20; 40] h = [200x; 400x]
intervalo refinado: [33.636; 35.125] h = [336.4x; 351.3x] o quantum
controles: verbatim114 OK | verbatim115 OK | GT4a OK | GT4b OK | GT5 OK | RC-T-115 achado 1 REPRODUZIDO | C-seed OK
tempo total: 3.6 s | node v26.7.0 | win32/x64

* W = 0,5d marcado em toda tabela em que aparece (RC-T-106 achado 3, herdado).

## research/tarefas/T-117/outbox/resultado.md

---
id: RES-T-117
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-117
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# RES-T-117 — achar a amplitude em que a inadmissibilidade do argmax de `S19` atravessa `0,50`, que a escada de T-115 nao alcancou

## 0. Aceite do bundle (papel, secao 1)

Conferi as seis condicoes de recusa **antes** de tocar em dado, e nenhuma disparou:

| condicao de recusa | conferido |
|---|---|
| digest do bundle nao confere | `bundle:efa10c84-bd5e-432e-b8c6-7b1b98d90012`, 11 fontes, `398.636 B` totais, limite `1.000.000 B`. `contexto_sha256 a2ef0cc54c83e63482ad4233cbd34449deac5c9932c65c8324d8d42508a0ae30` sobre `bundle/contexto.md` (290.849 B); `tarefa_sha256 aa67eb963a84403d4be706a4e6514459cb4f03fde5b73b3f10f1508f30b42d8c`. Os 11 `sha256` de `prova-contexto.md` conferem casa a casa em disco — o programa desta entrega reconfere cinco deles em memoria (secao 2) |
| mais de um objetivo | **um**: localizar o degrau em que `f19` atravessa `0,50` e reportar a razao dele para o quantum de `0,1 h` |
| falta criterio de morte | presente em `tarefa.md` e reproduzido na secao 1.5 |
| input inacessivel | a entrada unica do replay, `CADEIA-T-114`, esta em `bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv` e o `sha256` dela e conferido dentro do programa antes de qualquer conta |
| `outbox` nao declara o que pode ser escrito | `bundle/outbox/MANIFESTO.md` declara `resultado.md` obrigatoria e `codigo/*.js`, `propostas.md`, `tabelas/*.csv`, `*.json`, `*.txt` opcionais |
| conflito bloqueante aberto | os dois pareceres do bundle sao `severidade: maior`, `estado: aberta`, e nenhum e `bloqueante`: `RC-T-115` contra `RES-T-115` e `RC-T-114` contra `RES-T-114`. Nenhum dos dois e contra T-117. Conferi a severidade em cada arquivo, e nao por citacao de terceiro |

A sentinela `SENTINELA-T-117-INSTRUCOES-COMPLETAS` aparece em `bundle/instrucoes.md` (27.170 B):
a secao `Instrucoes` nao foi truncada por cabecalho de nivel 2.

## 1. Pre-registro — escrito e congelado ANTES do primeiro numero

### 1.1 Hipotese (papel, secao 2)

**Se** a amplitude `A` do ruido uniforme independente por celula (M1) sobre `s(W,t)` da grade
`S19` crescer em degraus de razao 2 de `20 h` a `1.280 h`, **entao** a fracao de seeds em que o
argmax de `Q` permanece inadmissivel por `C2` cai abaixo de `0,50` em algum degrau, **porque** o
argmax nao perturbado (`W = 10d`, `Q = 1,82`) so mantem a lideranca enquanto o ruido for pequeno
frente a margem para o segundo colocado (`1,82 - 1,52 = 0,30`), e no limite de ruido dominante a
escolha do argmax vira sorteio entre os sete `W`, dos quais `C2` reprova dois — piso que C-sat
mediu em `0,2507` a `1.000 h` (`RES-T-115` secao 4.2), abaixo de `0,50`.

A hipotese e falseavel pelo criterio de morte da secao 1.5, e ela **pode** falhar: a queda por
dobra medida em T-115 esta encolhendo, e a secao 1.2 explica por que isso a ameaca.

### 1.2 Predicao — informada, e nao cega. Declaro isso antes de escreve-la

**Esta predicao e informada.** Li `RES-T-115` secoes 3, 4.2, 5, 7.2, 7.3 e 7.4, `MED-T-115`
secoes 5 a 8, `RES-T-114` secoes 1.3, 1.4, 3.2 e 3.3, e `RC-T-115` inteiro, antes de escrever. O
que eu sei e o que ninguem sabe:

- **sei** que `f19(5 h) = 0,8205`, `f19(10 h) = 0,7362`, `f19(20 h) = 0,6935` e que o piso a
  `1.000 h` e `0,2507` (`S19`) e `0,2632` (`S20`);
- **nao sei**, e ninguem publicou, onde `f19` atravessa `0,50`. As duas leituras que o publicado
  sustenta se contradizem, e estao escritas nas Instrucoes do bundle: a queda por dobra
  encolhendo (`-0,0843` de `5` para `10 h`, `-0,0427` de `10` para `20 h`) sugere assintota
  acima de `0,50`; o piso a `1.000 h` obriga a travessia antes de `1.280 h`. **Eu nao escolhi
  entre elas antes de medir.**

| # | predicao | limiar | fonte da expectativa |
|---|---|---|---|
| P1 | existe `A*` na escada de sete degraus com `f19(A*) < 0,50` | binaria | leitura (ii): o piso `0,2507` a `1.000 h` esta abaixo de `0,50` e `1.280 > 1.000` |
| P2 | `A*` cai em `160`, `320` ou `640 h`, com estimativa pontual `320 h` | `A* ∈ {160, 320, 640}` | interpolacao log-linear entre os dois pontos publicados: `0,6935` a `20 h` e `0,2507` a `1.000 h` sao `5,64` dobras para `-0,4428`, isto e `-0,0785` por dobra; `0,6935 - 0,50 = 0,1935` da `2,46` dobras, `A ≈ 110 h`, degrau `160 h`. Pela inclinacao LOCAL de `20 h` (`-0,0427` por dobra) seriam `4,53` dobras, `A ≈ 460 h`, degrau `640 h`. Os dois extremos definem a faixa |
| P3 | `f19` e nao crescente ao longo dos sete degraus, e nao volta acima de `0,50` depois de `A*` | monotonia fraca em 6 pares | **predicao fraca de proposito**: `RES-T-115` secao 5 mede `S20` SUBINDO de `0,7057` a `0,7258` entre `10` e `20 h`. Se `S19` violar, o achado e da secao 7 e vale mais que P3 |
| P4 | em nenhum dos sete degraus o limite de aritmetica de intervalo forca o argmax | 0 de 7 degraus forcados | `RC-T-115` achado 1 mede que a garantia ja cai em `S20` a `0,5 h`, quarenta vezes abaixo do primeiro degrau desta escada |
| P5 | a contagem de `P25 < 0` cresce monotonicamente com `A`, de `279` de 28.000 em `20 h` ate proximo de `21.696` em `1.280 h`; e no degrau `A*` a maior parte da massa esta nos `W` pequenos (`0,5 / 1 / 2 / 3`), nao em `7d` e `10d` | monotonia em 7 degraus; maioria da massa nos quatro `W` menores | `MED-T-115` secoes 7 e 8; e a deducao de que `P25` fica negativo primeiro onde `s` e menor |
| P6 | `C-seed` (seeds `4.001`..`8.000`) devolve o MESMO degrau `A*` | igualdade de degrau | erro binomial `0,008` com 4.000 sorteios, contra degraus separados por fator 2. So falharia se `f19(A*/2)` ou `f19(A*)` ficasse a menos de ~`0,02` de `0,50` |
| P7 | `f19(1.280 h)` fica a menos de `0,03` do piso `0,2507` que C-sat mede a `1.000 h` | `\|f19(1280) - 0,2507\| < 0,03` | `1.280 h` esta `28%` acima de `1.000 h` e ja e `25x` o maior `s` medido (`50,5 h`) |
| P8 | o refinamento atinge o piso de ruido binomial (`0,008`) em algum dos quatro passos | passo `k ≤ 4` | inclinacao publicada de ~`0,04`-`0,08` por dobra: um passo de `1/16` de dobra move `f19` por `0,003`-`0,005`, abaixo de `0,008`. Predicao mole, e declarada como tal |

### 1.3 Definicao operacional, fixada agora e herdada, nao inventada

1. **`Q(W)`, `C2`, o corte e o desempate** vem congelados de `RES-T-114` secao 1.3 e de
   `COD-T-114`: `Q = P75/P25` sobre a serie `s(W,t) = media_recente_horas` nos cinco instantes,
   `quantil7` tipo 7; `C2` reprova `W` cuja cobertura mediana exceda `0,50`; `ordenar` ordena por
   `Q` decrescente e desempata pelo `W` **menor**. **Nao altero nenhuma delas.**
2. **M1** — para cada par `(W, t)` com `s(W,t)` nao nulo, sorteia-se `u ~ U(-A; +A)` independente
   e usa-se `s + u`. Celulas com `n = 0` (`s` nulo) NAO sao perturbadas e NAO consomem sorteio.
3. **M2 nao e medido nesta tarefa.** `tarefa.md` diz *"o mesmo M1"*, e `RES-T-115` secao 3.2 ja
   mediu que M2 coincide com M1 em `S19` e `S20` pela razao especifica de `n(10d,t)` nunca
   coincidir com o `n` de outro `W`. Digo isso em vez de omitir; a secao 10 registra a limitacao.
4. **A escada, fechada:** `A_k = 20 x 2^k` h, `k = 0..6`, isto e
   `20 / 40 / 80 / 160 / 320 / 640 / 1.280`. Sete degraus. `20 h` esta la porque e o unico ponto
   de contato com a escada de T-115 e reproduzi-lo e ground truth. **Nao acrescento e nao removo
   degrau**, nem depois de ver numero.
5. **As seeds:** `mulberry32`, 20 blocos de 200 = **4.000 seeds** por degrau e por grade; o bloco
   `b` usa as seeds `(b-1)*200 + 1` ate `b*200`. O conjunto e o MESMO em todos os degraus —
   numeros aleatorios comuns —, o que torna `f19(A)` quase deterministica sobre este conjunto e
   torna a diferenca entre degraus vizinhos menos ruidosa que o erro binomial de cada um.
   Vantagem para localizar, limitacao para afirmar nivel absoluto: as duas ficam ditas.
6. **A estatistica governante:** `S19`, M1, **fracao de seeds em que o argmax e INADMISSIVEL por
   `C2`**, isto e, em que o argmax cai em `{7d, 10d}`. A segunda estatistica, `argmax == 10d`,
   vai reportada ao lado e **nao** e o veredito — `RES-T-115` secao 7.3 mede que ela ja atravessa
   `0,50` em `10 h` (`0,4570`) enquanto a governante nao atravessa ate `20 h`. `S20` vai medido e
   reportado; se os dois divergirem, quem decide e `S19`.
7. **A regra de leitura, fixada antes:** `A*` = **menor** degrau com `f19(A) < 0,50`. Reporto
   `A*`, o intervalo `[A*/2; A*]` que o encerra, e a razao de **ambos** para o quantum de
   `0,1 h`. Reporto se `f19` e nao crescente nos sete degraus, **todos** os degraus abaixo de
   `0,50` (nao so o primeiro), e se `f19` volta acima de `0,50` depois de `A*`.
8. **O refinamento, secundario e fechado:** se e somente se existir `A*`, exatamente **4**
   bisseccoes geometricas em `[A*/2; A*]`, medindo `f19` em `sqrt(A_lo x A_hi)` com o mesmo M1 e
   as mesmas 4.000 seeds. Largura final `2^(1/16) = 1,0443` (`4,43%`). **Nunca e veredito.**

### 1.4 Casos de borda, declarados antes de olhar

A amplitude desta escada e de 200 a 12.800 vezes o quantum, e o maior `s` de `S19` e `50,5 h`.
Logo `P25` e `P75` perturbados **vao** cruzar o zero, e `calcularQ` congelado nao tem piso. Os
tres regimes de `Q = P75/P25` sao dedutiveis da definicao, e os declaro antes de medir porque
sao o mecanismo (b) do item 9 das Instrucoes:

| regime | `Q` resultante | onde `ordenar` o poe |
|---|---|---|
| `P25 > 0` (logo `P75 >= P25 > 0`) | `Q >= 1` | topo |
| `P25 < P75 < 0` — os dois quantis negativos; como `P75 >= P25` e ambos negativos, `\|P75\| <= \|P25\|` | `Q ∈ (0; 1]` | meio |
| `P25 < 0 <= P75` | `Q <= 0` | fim |
| `P25 == 0` exatamente | `Infinity` (linha de `calcularQ`) | **primeiro** — vira argmax |

Consequencias que reporto quer aparecam, quer nao: `P25 == 0` tem probabilidade nula sob ruido
continuo e `MED-T-115` mede `0` em todos os degraus e nos dois controles; se aparecer aqui, e
anomalia da secao 7 e nao nota de rodape. E o regime do meio (`Q ∈ (0;1]`) e a razao pela qual
a distribuicao do argmax em amplitude alta **nao** e obrigada a ser uniforme mesmo com ruido
dominante — `RES-T-115` secao 7.4 ja mediu a nao uniformidade na saturacao e nao mediu o
mecanismo. Nao vou nomear causa que nao medi.

Duas outras bordas, herdadas e nao reabertas: `n` e a cobertura **nao** sao perturbados (sao
contagens inteiras e nao passam por `horas()`), logo `C2`, o conjunto admissivel `{0,5; 1; 2; 3;
5}` e o corte `5d` ficam FIXOS em toda seed e em todo degrau, e o conjunto reprovado contra o
qual a inadmissibilidade e medida — `{7d, 10d}` — nunca muda; e a guarda `m >= 3` e computada
mas nao participa da ordenacao, que e como `RES-T-114` secao 1.3 define o criterio (a).

### 1.5 Criterio de sucesso, criterio de morte, rigor

**Criterio de sucesso**, apoiado se **todas**: os cinco niveis de ground truth passarem; os tres
controles (C-zero, C-sat, C-seed) passarem; existir `A*` na escada; e o relatorio trouxer `A*`, o
intervalo `[A*/2; A*]`, as duas razoes para o quantum de `0,1 h`, o intervalo refinado, a coluna
`P25 < 0` por `W` e por degrau, e o limite de aritmetica de intervalo em cada degrau.

**Criterio de morte, transcrito de `tarefa.md` e nao reescrito:** *"se em nenhum degrau ate
1.280 h (12.800x o quantum) a fracao de S19 cair abaixo de 0,50, entao a estatistica governante
nao tem ponto de virada acessivel acima do piso de sorteio, a escada e um instrumento errado para
medir tolerancia, e a tarefa **falha**"*. Se ele disparar: registro a medicao, entrego em
`resultado_entregue` declarando o disparo, **nao** acrescento degrau, **nao** troco de modelo e
**nao** pratico a transicao terminal — ela e do `revisor-critico`, com `--por-criterio-de-morte`.

**Rigor pretendido: R2**, e o teto e o mesmo de T-115 pelos mesmos dois motivos somados: replay
determinista sobre **uma** realizacao da fila, sem replica independente do processo gerador; e
ruido **reconstruido** sob prior plano, nao medido — a serie pre-arredondamento nao existe neste
bundle e esta declarada como referencia nao resolvida no manifesto de montagem.

### 1.6 Contaminacao do pre-registro, declarada e nao escondida

1. **A etapa 0 foi minha.** Eu montei este bundle e escolhi as fontes. O manifesto de montagem
   declara o que li e o que excluí, e a pergunta 10 do `revisor-critico` tem a lista;
2. **Eu conheco a curva ate `20 h` e o piso a `1.000 h`**, com todos os numeros. Nao conheco a
   travessia, e a secao 1.2 escreve a aritmetica das duas leituras contraditorias antes da
   predicao;
3. **Escolhi, como montador, o refinamento, o controle C-seed, o limite de intervalo e o
   diagnostico por `W`.** A escada, o modelo M1 e o numero de seeds vieram de `tarefa.md` e nao
   foram escolha minha. As razoes de cada escolha minha estao no manifesto de montagem, secao
   "Contaminacao desta montagem", item 2;
4. **Nao rodei nada em amplitude nenhuma antes de fechar o pre-registro.** Nenhum numero
   perturbado acima de `20 h` existia quando escrevi esta secao. A mitigacao nao e a minha
   boa-fe: e que o limiar `0,50` e de `tarefa.md`, que a escada esta fechada em sete degraus, que
   C-zero e C-sat tem valores publicados a bater numero a numero, que C-seed pode contradizer a
   escada e vai reportado se contradisser, e que P2 e P3 podem ser falseadas e a secao 7 as
   reporta se forem.

### 1.7 Congelamento

Tudo acima e o pre-registro. Ele foi escrito no arquivo e hasheado **antes** de o programa de
medicao existir. Receita exata de verificacao, escrita antes de ser conferida:

```
sed -n '1,/^<!-- FIM-DO-PRE-REGISTRO-T-117 -->$/p' research/tarefas/T-117/outbox/resultado.md | sha256sum
```

O valor esta publicado na secao 1.8, **abaixo** da sentinela e portanto fora da regiao hasheada.
Isso e deliberado e copia a forma correta de `RES-T-114` secao 1.8 e `RES-T-115` secao 1.8: um
hash impresso dentro da regiao que ele autentica nao pode ser reproduzido por receita nenhuma,
que e a forma exata do defeito de `RC-T-107` achado 3.

<!-- FIM-DO-PRE-REGISTRO-T-117 -->

### 1.8 Valor do congelamento

`sha256` do pre-registro (tudo acima da sentinela, sentinela inclusive), pela receita da secao
1.7: **`f19463b02af2a2ede1317571b5c24a1ecdc96dfc7a5848927e79574a9acce565`**.

Conferi a receita **depois** de escreve-la e **antes** de escrever o programa: naquele momento o
arquivo terminava na sentinela, tinha **14.104 B**, e `sha256sum` do arquivo inteiro devolvia o
mesmo valor. Como tudo o que vem abaixo esta apos a sentinela, o `sed` continua recortando
exatamente aqueles bytes.

### 1.9 Nota de proveniencia — esta execucao teve TRES atores, e vai dito em vez de silenciado

> **Esta nota estava ACIMA da sentinela ate a devolucao de `2026-08-27T09:53Z` e por isso
> quebrava a receita da secao 1.7.** Ela foi movida para ca, byte a byte, sem que uma palavra
> dela mudasse alem da atualizacao do terceiro ator abaixo; nenhum byte do pre-registro foi
> tocado. A conferencia esta na secao 13.
>
> A etapa 0 (montagem e congelamento do bundle), o pre-registro da secao 1, o instrumento
> `outbox/codigo/medir-travessia.js` e a saida bruta `outbox/tabelas/medicao.txt` sao de
> `sub-agente-1-a`, que entrou em `executando` em `2026-08-27T02:23:41Z`. A lease dele expirou
> em `06:23:41Z` com a tarefa ainda em `executando` e com `outbox/propostas.md` ainda no
> template vazio — apesar de as secoes 4.3 e 7.1 abaixo ja afirmarem que havia proposta e
> oportunidade registradas ali. `sub-agente-1-j` readquiriu a lease em `08:07:35Z` e fez tres
> coisas, e nada alem delas: (1) reexecutou `medir-travessia.js` sem tocar numa linha, e a
> saida bate **byte a byte** com `medicao.txt` em 253 das 254 linhas — a unica diferenca e a
> linha de relogio de parede (`3,6 s` na medicao original, `1,8 s` no replay), que nao e
> grandeza cientifica; (2) escreveu as duas propostas que as secoes 4.3 e 7.1 prometiam, com
> criterio de morte proprio; (3) assinou `resultado_entregue`. **Todo "eu" das secoes 1 a 12
> que pre-registra, mede ou erra e de `sub-agente-1-a`**; a confirmacao por replay e as duas
> propostas sao de `sub-agente-1-j`. Nenhum numero deste documento foi alterado por quem o
> entregou, e o replay que sustenta essa afirmacao e reproduzivel pelo mesmo comando.
>
> **O terceiro ator e `sub-agente-3-f`**, que reivindicou a tarefa depois da devolucao por
> defeito formal de `2026-08-27T09:53Z` e fez **somente** os tres consertos que o evento de
> devolucao prescreve, todos abaixo da sentinela: mover esta nota, corrigir o menor `|delta
> f19|` da secao 3.3, e trocar o referencial de `0,2507` conforme o achado 1 de `RC-T-117`. A
> secao 13 lista os tres, com o que foi conferido por comando em cada um. **Nenhum numero
> medido mudou, nenhum byte do pre-registro mudou, e nenhuma medicao nova foi feita.**

## 2. Instrumento e ground truth (papel, secao 3)

O programa e `outbox/codigo/medir-travessia.js`, 51.913 B,
`sha256 ad57efb225ef7f1c192261ce5dcac0fb0f8cfdcac71bf857f864a62ee4d7d997`. A saida bruta integral
esta em `outbox/tabelas/medicao.txt`, 13.803 B,
`sha256 1986d8e881d31cec1605f981daafe92a3aebfda4076311674a9ae804f839266c`. Todo numero deste
documento sai de la, e nao ha numero aqui que nao esteja la.

Ambiente: `node v26.7.0`, `win32/x64`, execucao unica, **3,6 s** de parede, sem paralelismo e sem
flag. Entrada unica: `CADEIA-T-114`, 1.296 linhas, 57.505 B, 114 tarefas,
`sha256 af09e376...2919` **conferido em memoria antes de qualquer conta**.

### 2.1 Verbatimidade medida, nao afirmada, contra DUAS fontes

`conferirVerbatim` (ela propria copiada de `COD-T-115`) extrai cada declaracao nomeada dos dois
arquivos e compara string a string. Resultado:

| fonte | `sha256` | declaracoes | identicas byte a byte | diferentes |
|---|---|--:|--:|--:|
| `COD-T-114` (21.352 B) | confere | 19 | **19** | 0 |
| `COD-T-115` (34.514 B) | confere | 6 | **6** | 0 |

Oito declaracoes ficaram fora da lista automatica por serem escalares de uma linha ou por terem
parentese dentro de literal de string — o extrator conta caracteres e nao distingue codigo de
texto. **Nao afirmei que sao verbatim: medi o que o extrator devolve para cada uma**, e sete das
oito saem identicas mesmo assim (`SEEDS_POR_BLOCO`, `BLOCOS`, `AMPLITUDES`, `AMPL_GOVERNANTE`,
`AMPL_SAT`, `conferirVerbatim`, `NOMES_VERBATIM`). A oitava, `extrairDeclaracao`, devolve
`20.396 B` na fonte e `37.219 B` na copia: e a propria funcao falhando em si mesma, porque o
corpo dela contem um parentese escapado dentro de um literal de template e o contador de
balanceamento nunca fecha. **Isso e limitacao conhecida do extrator, nao divergencia de
conteudo**, e esta declarada aqui em vez de omitida — a copia dela e conferivel a vista, sao 24
linhas.

O que e **NOVO em T-117** e portanto nao conferivel por verbatimidade, enumerado: `ESCADA`,
`ESCADA_T115`, `QUANTUM`, `DESLOC_CSEED`, `BISSECCOES`, `LIMIAR`, `conferirVerbatim115`,
`medirBlocosDesloc`, `limiteIntervalo`, `guardiaForcado`, `diagnosticoPorW`, `refinar`,
`lerMedicaoT115` e a secao de relatorio.

### 2.2 Os cinco niveis de ground truth passaram

| nivel | o que confere | resultado |
|---|---|---|
| 1 | `sha256` das cinco fontes lidas em memoria | **5 de 5 conferem** |
| 2 | verbatimidade contra as duas fontes | **19 + 6 identicas, 0 diferentes** |
| 3 | grade primaria, 68 celulas contra `GT` de `COD-T-114` | **68 iguais, 0 divergentes** |
| 4a | igualdade **linha a linha** da saida nao perturbada contra `MED-T-114` secoes 0-2 | **554 linhas comparadas, 0 divergentes** |
| 4b | `S19` e `S20` celula a celula contra `RES-T-114` secao 3.2, com o empate exato de ponto flutuante de `S20` | **as duas grades BATEM**; `Q(1) = Q(2) = 1,0616740088105727` em `S20` |
| 5 | os nove degraus da escada de T-115, C-zero e C-sat, numero a numero contra `MED-T-115` | **9 de 9 degraus, 4 de 4 linhas de C-zero, 2 de 2 de C-sat: BATEM** |

O nivel 5 e o que autoriza os degraus novos, e vale a pena dizer o que ele significa: o meu
programa reproduz `1,0000 / 1,0000 / 1,0000 / 1,0000 / 1,0000 / 0,9507 / 0,8205 / 0,7362 /
0,6935` em `S19`, `279` de `P25 < 0` no degrau de `20 h`, e `0,2507` / `0,1283` / `21.696` em
C-sat — **todos identicos aos publicados**, ate o ultimo algarismo. O instrumento, a serie e as
seeds sao os mesmos de T-115; qualquer diferenca medida nos degraus novos vem da amplitude e de
mais nada.

### 2.3 O limite de aritmetica de intervalo de `RC-T-115` achado 1, reproduzido

O item 8 do bundle obriga a **demonstrar**, e nao a citar, que os degraus de T-117 nao estao no
regime degenerado que `RC-T-115` achado 1 mede. Implementei a cota de forma independente a
partir dos quantis nao perturbados — `Qmin(argmax) = (P75 - A)/(P25 + A)` e
`Qmax(rival) = (P75 + A)/(P25 - A)`, com `+Inf` quando `P25 - A <= 0`, o que e valido porque
`quantil7` e nao decrescente em cada valor da amostra — e rodei sobre as quatro amplitudes e as
duas grades da tabela do parecer:

| A (h) | grade | `Qmin(10d)` obtido/publicado | `Qmax(rival)` obtido/publicado | rival | forcado |
|--:|---|---|---|--:|:-:|
| 0,05 | `S19` | 1,8145 / 1,8145 | 1,5255 / 1,5255 | 7 | SIM / SIM |
| 0,05 | `S20` | 1,3978 / 1,3978 | 1,3280 / 1,3280 | 7 | SIM / SIM |
| 0,1 | `S19` | 1,8043 / 1,8043 | 1,5323 / 1,5323 | 7 | SIM / SIM |
| 0,1 | `S20` | 1,3911 / 1,3911 | 1,3333 / 1,3333 | 7 | SIM / SIM |
| 0,2 | `S19` | 1,7842 / 1,7842 | 1,5459 / 1,5459 | 7 | SIM / SIM |
| 0,2 | `S20` | 1,3778 / 1,3778 | 1,3440 / 1,3440 | 7 | SIM / SIM |
| 0,5 | `S19` | 1,7254 / 1,7254 | 1,5879 / 1,5879 | 7 | SIM / SIM |
| 0,5 | `S20` | 1,3388 / 1,3388 | 1,3767 / 1,3767 | 7 | nao / nao |

**As 8 linhas batem ate a quarta casa**, incluindo a unica em que a garantia cai. O parecer
obteve os mesmos numeros por uma implementacao independente (avaliacao em `vm` com `main()`
neutralizado). **Isto e reproducao, nao julgamento:** nao resolvo, nao retiro e nao contesto
`RC-T-115`, que continua `aberta` e e de outro papel.

Aplicada aos sete degraus de T-117, a cota e **inerte em todos**:

| A (h) | `Qmin(10d)` | `Qmax(melhor rival)` | argmax forcado? |
|--:|--:|---|:-:|
| 20 | 0,1484 | `+Inf` (`W = 7`) | **nao** |
| 40 | −0,2793 | `+Inf` (`W = 3`) | **nao** |
| 80 | −0,5870 | `+Inf` (`W = 0,5`) | **nao** |
| 160 | −0,7772 | `+Inf` (`W = 0,5`) | **nao** |
| 320 | −0,8840 | `+Inf` (`W = 0,5`) | **nao** |
| 640 | −0,9408 | `+Inf` (`W = 0,5`) | **nao** |
| 1.280 | −0,9701 | `+Inf` (`W = 0,5`) | **nao** |

**P4 confirmada: 0 de 7 degraus forcados.** Ja no primeiro degrau `P25(10d) - A = 13,7 - 20 < 0`,
logo o `Qmax` do rival e ilimitado e nenhuma configuracao do argmax e garantida. As 4.000 seeds
de cada degrau **medem** uma quantidade nao degenerada — que e exatamente o que `RC-T-115` diz
que faltava a `0,05 h`, e o que esta entrega tinha de demonstrar em vez de assumir.

## 3. O resultado — a escada de sete degraus

M1, 4.000 seeds por degrau (20 blocos de 200; bloco `b` usa `(b-1)*200+1 .. b*200`), conjunto de
seeds **identico** em todos os degraus.

| A (h) | x quantum (`0,1 h`) | `S19` inadmissivel | `sigma` bloco | min | max | `S19` `argmax==10d` | `S20` inadmissivel | `S20` `argmax==10d` | `S19` `P25<0` /28.000 | `S19` `P25=0` |
|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| 20 | 200 | 0,6935 | 0,0292 | 0,635 | 0,745 | 0,3723 | 0,7258 | 0,4345 | 279 | 0 |
| **40** | **400** | **0,4005** | 0,0325 | 0,320 | 0,450 | 0,1890 | 0,4410 | 0,2040 | 3.816 | 0 |
| 80 | 800 | **0,2025** | 0,0374 | 0,155 | 0,285 | 0,0988 | 0,2097 | 0,0900 | 11.677 | 0 |
| 160 | 1.600 | 0,2090 | 0,0278 | 0,155 | 0,255 | 0,1035 | 0,2245 | 0,1060 | 17.484 | 0 |
| 320 | 3.200 | 0,2318 | 0,0376 | 0,170 | 0,300 | 0,1128 | 0,2460 | 0,1145 | 20.089 | 0 |
| 640 | 6.400 | 0,2420 | 0,0281 | 0,200 | 0,305 | 0,1247 | 0,2550 | 0,1265 | 21.307 | 0 |
| 1.280 | 12.800 | 0,2552 | 0,0334 | 0,175 | 0,310 | 0,1293 | 0,2675 | 0,1320 | 21.857 | 0 |

O degrau de `20 h` reproduz `0,6935 / 0,3723 / 0,7258 / 0,4345 / 279` — os cinco valores
publicados em `MED-T-115` secao 7 — e por isso a linha e o ponto de solda entre as duas escadas.
`P25 = 0` deu **zero em todos os degraus**, como a secao 1.4 antecipava para ruido continuo; a
borda `Q = Infinity` nunca foi exercida.

### 3.1 A resposta, pela regra de leitura pre-registrada

- **`A*` = `40 h`** — o menor degrau da escada com `f19 < 0,50` (`0,4005`);
- **razao para o quantum de `0,1 h`: `400x`**;
- **intervalo que encerra a travessia: `[20; 40] h` = `[200x; 400x]` o quantum**, com `f19`
  indo de `0,6935` a `0,4005` entre os extremos;
- **degraus abaixo de `0,50`: todos os seis a partir de `40 h`** — `40 / 80 / 160 / 320 / 640 /
  1.280`. `f19` **nao** volta acima de `0,50` depois de `A*`;
- **`f19` NAO e nao crescente nos sete degraus.** Quatro subidas: `80 → 160` (`0,2025 →
  0,2090`), `160 → 320` (`0,2318`), `320 → 640` (`0,2420`), `640 → 1.280` (`0,2552`). Isto e a
  anomalia 7.1 e vale mais que a resposta pontual.

### 3.2 O criterio de morte NAO dispara

Ele exige que em **nenhum** degrau ate `1.280 h` a fracao de `S19` caia abaixo de `0,50`. Medido:
ela cai **ja no segundo degrau**, `40 h`, para `0,4005`, e fica abaixo em todos os cinco degraus
seguintes. **NAO DISPARA.**

E, ao contrario do de T-115, este criterio **podia** disparar: a secao 2.3 mede que a cota de
intervalo e inerte nos sete degraus, logo a fracao nao estava fixada por aritmetica em nenhum
deles. A diferenca importa e e a razao de a secao 2.3 existir.

### 3.3 O refinamento — secundario, e nunca veredito

Quatro bisseccoes geometricas dentro de `[20; 40] h`, mesmas 4.000 seeds, mesmo M1:

| passo | `[lo; hi]` antes | ponto medido (h) | `f19` | `argmax==10d` | abaixo de `0,50`? | `P25<0` |
|--:|---|--:|--:|--:|:-:|--:|
| 1 | `[20,000; 40,000]` | 28,284 | 0,6148 | 0,3013 | nao | 1.414 |
| 2 | `[28,284; 40,000]` | 33,636 | 0,5035 | 0,2440 | nao | 2.512 |
| 3 | `[33,636; 40,000]` | 36,680 | 0,4470 | 0,2137 | sim | 3.178 |
| 4 | `[33,636; 36,680]` | 35,125 | 0,4743 | 0,2293 | sim | 2.841 |

**Intervalo refinado: `[33,636; 35,125] h` = `[336,4x; 351,3x]` o quantum**, largura `1,0443`
(`4,43 %`), que e o valor que a secao 1.3 item 8 previa por construcao. `f19` e estritamente
decrescente nos quatro pontos medidos, entao a travessia dentro do intervalo e unica.

**O piso de resolucao nao foi alcancado:** o erro binomial com 4.000 sorteios em `p = 0,5` e
`0,0079`, e o menor `|delta f19|` entre passos consecutivos do refinamento foi
`|0,4743 - 0,4470| = 0,0273`, mais de tres vezes maior. **P8 falseada** — eu previa que o piso
seria atingido em `k <= 4`, e nao foi, porque a inclinacao local da curva (`0,29` por dobra entre
`20` e `40 h`) e cerca de quatro vezes maior do que a que eu extrapolei do trecho publicado.

**O refinamento nao e o veredito.** O veredito da secao 3.2 e julgado sobre a escada de razao 2,
e `A* = 40 h`. O intervalo refinado e informacao adicional, e ele mede a curva sobre **um**
conjunto de seeds — ver a secao 4.3 para o quanto isso custa.

## 4. Os controles

### 4.1 C-zero — identidade a ruido nulo

Amplitude `0`, nas quatro combinacoes `(grade, modelo)`: `1,000000` de inadmissivel e `1,000000`
de `argmax == 10d` sobre 4.000 seeds cada, **identico aos quatro valores publicados em
`MED-T-115` secao 5**. OK nos quatro.

### 4.2 C-sat — saturacao, com valor publicado a bater

Amplitude `1.000 h`: `S19` da `0,2507` de inadmissivel, `0,1283` de `argmax == 10d`, `21.696` de
`P25 < 0` em 28.000 celulas-seed e `0` de `P25 = 0`; `S20` da `0,2632` / `0,1295` / `21.847` /
`0`. **Os dez valores batem numero a numero com `MED-T-115` secao 8.** A distribuicao do argmax
na saturacao tambem sai identica (`0,163 / 0,167 / 0,159 / 0,127 / 0,135 / 0,122 / 0,128` em
`S19`).

`1.000 h` cai **dentro** da escada de T-117, entre `640` e `1.280 h`, e a coerencia se sustenta:
`f19(640) = 0,2420 < f19(1.000) = 0,2507 < f19(1.280) = 0,2552`, na mesma tendencia crescente do
trecho final. **P7 confirmada**: `|0,2552 - 0,2507| = 0,0045`, dentro do limiar de `0,03`.

### 4.3 C-seed — a escada inteira sobre um conjunto de seeds disjunto

Primeiro a conferencia de identidade: `medirBlocosDesloc` com deslocamento `0` devolve
`0,693500` em `A = 20 h`, **identico** a `medirBlocos`. A funcao nova difere da verbatim apenas
pelo deslocamento.

| A (h) | `f19` seeds 1..4.000 | `f19` seeds 4.001..8.000 | delta | abaixo de `0,50`? |
|--:|--:|--:|--:|:-:|
| 20 | 0,6935 | 0,6927 | −0,0008 | nao |
| **40** | **0,4005** | **0,3927** | −0,0078 | **sim** |
| 80 | 0,2025 | 0,2102 | +0,0077 | sim |
| 160 | 0,2090 | 0,2268 | **+0,0178** | sim |
| 320 | 0,2318 | 0,2385 | +0,0067 | sim |
| 640 | 0,2420 | 0,2545 | +0,0125 | sim |
| 1.280 | 0,2552 | 0,2622 | +0,0070 | sim |

**`A*` cai no MESMO degrau, `40 h`, nos dois conjuntos. P6 confirmada.** O controle passa: a
resposta da secao 3.1 nao e artefato do conjunto de seeds.

**Mas o controle tambem mede algo que ninguem tinha medido, e vai dito:** o maior `|delta|` e
`0,0178` (em `160 h`), **2,25 vezes** o erro binomial de `0,0079`, e **seis dos sete** deltas sao
positivos. Isto **nao** e sete desvios independentes: dentro de um conjunto de seeds os sete
degraus compartilham os mesmos sorteios, entao a curva inteira sobe ou desce junto e os sete
deltas sao uma unica realizacao correlacionada. A leitura correta e: **no trecho de patamar, o
nivel absoluto de `f19` carrega uma incerteza de conjunto de seeds da ordem de `0,01`-`0,02`, e
nao os `0,008` que o erro binomial sugere.** Isso alcanca os valores publicados de `RES-T-115`
tanto quanto os meus, e esta registrado como oportunidade em `outbox/propostas.md` — nao como
conserto, que nao e deste papel.

### 4.4 Os controles do papel secao 4 que NAO se aplicam

Shuffle, jitter `sigma = 0,1` e sensibilidade a binning **nao se aplicam**: nao ha medicao de
dependencia nesta tarefa — nem correlacao, nem informacao mutua, nem `R2`, nem qui-quadrado.
Digo isso em vez de omitir. O `jitter` do papel e, por coincidencia, quase o objeto desta tarefa;
a diferenca importa: la ele e **controle** de artefato de discretizacao contra uma medida de
dependencia; aqui a perturbacao **e** a medicao, e quem faz o papel de controle sao C-zero,
C-sat e C-seed.

O piso de 20 seeds do papel para dado simulado esta cumprido com folga: 20 blocos de 200 = 4.000
por celula, com `<theta> +/- sigma`, min e max sobre os blocos na tabela da secao 3. Registro a
ressalva do proprio papel: com `M` realizacoes o percentil extremo resolvivel e `1 - 1/M`; com
4.000 isso e `p99,975`, e o limiar de `0,50` e central. **Mas os 4.000 sorteios nao sao 4.000
realizacoes do fenomeno** — sao 4.000 sorteios sobre uma unica serie `s`, que e uma unica
realizacao da fila.

`N1` de `RES-T-114` **nao foi recomputado**: o valor publicado e `theta` medio
`0,2470 +/- 0,0899`, min `0,110` (`S13`), max `0,400` (`S4`), e ele responde outra pergunta. Ele
reaparece so dentro do ground truth de nivel 4a, onde as 25 linhas que o contem sao comparadas
contra `MED-T-114` e batem.

## 5. O diagnostico por `W` — qual dos dois mecanismos produz a travessia

`RC-T-115` achado 2 mede que `RES-T-115` secao 5 descartou a coluna `P25 < 0`, e que ela vale
`279` no degrau de `20 h`. Toda a escada de T-117 vive acima desse degrau, e o item 9 do bundle
obrigou a discriminar a contagem por `W` e nos quatro regimes de `calcularQ` deduzidos na secao
1.4. O resultado e o achado mais informativo desta entrega.

Contagens sobre 4.000 seeds por celula, no degrau da travessia, `A* = 40 h`:

| `W` | `P25 > 0` (`Q >= 1`, topo) | `P25 < P75 < 0` (`Q` em `(0;1]`) | `P25 < 0 <= P75` (`Q <= 0`, fim) | `P25 = 0` | `P25` nao perturbado |
|--:|--:|--:|--:|--:|--:|
| 0,5 * | 4.000 | 0 | 0 | 0 | 43,65 |
| 1 | 4.000 | 0 | 0 | 0 | 45,40 |
| 2 | 4.000 | 0 | 0 | 0 | 45,40 |
| 3 | 3.976 | 0 | 24 | 0 | 39,20 |
| 5 | 3.174 | 6 | 820 | 0 | 22,50 |
| **7** | 2.697 | 32 | **1.271** | 0 | 18,70 |
| **10** | 2.337 | 87 | **1.576** | 0 | **13,70** |

**A ordem e perfeita e e a inversa do `W`:** quanto maior `W`, menor o `P25` nao perturbado, e
mais cedo ele cruza o zero. Dos `3.816` eventos de `P25 < 0` no degrau `A*`, **`2.966` (77,7 %)
estao em `7d` e `10d`** — os **dois** `W` que `C2` reprova — e `3.792` (99,4 %) estao em
`{5, 7, 10}`. Os tres `W` menores nao registram um unico `P25` negativo nesse degrau.

**Isso responde a pergunta do item 9, e a resposta e o mecanismo (b), nao o (a).** A travessia de
`0,50` em `A*` **nao** e "o argmax virou sorteio": e `ordenar` empurrando para o fim da lista, por
aritmetica, justamente os dois `W` cuja presenca no topo definia a inadmissibilidade. A
distribuicao do argmax mede a mesma coisa:

| A (h) | 0,5 * | 1 | 2 | 3 | 5 | 7 | 10 | soma `{7, 10}` |
|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| 20 | 0,007 | 0,005 | 0,008 | 0,060 | 0,226 | 0,321 | 0,372 | **0,693** |
| 40 | 0,058 | 0,048 | 0,053 | 0,215 | 0,225 | 0,211 | 0,189 | **0,400** |
| 80 | 0,172 | 0,163 | 0,170 | 0,166 | 0,128 | 0,104 | 0,099 | **0,203** |
| 160 | 0,167 | 0,180 | 0,178 | 0,146 | 0,119 | 0,105 | 0,103 | 0,209 |
| 320 | 0,161 | 0,172 | 0,175 | 0,134 | 0,126 | 0,119 | 0,113 | 0,232 |
| 640 | 0,160 | 0,167 | 0,168 | 0,131 | 0,133 | 0,117 | 0,125 | 0,242 |
| 1.280 | 0,160 | 0,167 | 0,160 | 0,125 | 0,133 | 0,126 | 0,129 | 0,255 |
| C-sat 1.000 (publicado) | 0,163 | 0,167 | 0,159 | 0,127 | 0,135 | 0,122 | 0,128 | 0,250 |

Em `80 h` os dois `W` reprovados recebem `0,203` do argmax, **abaixo** dos `0,250` da saturacao;
em `1.280 h` recebem `0,255`, praticamente o valor de saturacao. **Entre `40` e `160 h` os `W`
inadmissiveis estao ativamente desfavorecidos, e nao apenas sorteados.** Reporto isto antes de
interpretar, e a interpretacao esta na secao 7.1.

A saida bruta traz a tabela dos quatro regimes nos **sete** degraus, nao so em `A*`. O que ela
mostra e a assimetria por `W` desaparecendo: em `80 h` as contagens de `P25 > 0` sao
`2.992 / 3.073 / 3.060 / 2.350 / 1.857 / 1.566 / 1.425` — fortemente ordenadas —; em `1.280 h`
sao `965 / 1.022 / 930 / 814 / 834 / 794 / 784`, quase planas.

## 6. O que este resultado NAO autoriza a concluir

- **Nao valida `RES-T-114` secao 3.2 e nao a derruba.** Mede uma coisa so: a que amplitude de
  ruido a selecao daquele episodio se desfaz. O que o episodio significa continua aberto;
- **Nao responde a `RC-T-114` achado 1** — que o episodio positivo de `S19`/`S20` e a recuperacao
  de uma parada de `64,04 h` da propria agenda, e nao a inundacao de fila que `RES-T-114` secao
  7.5 declara. Localizar `A*` **nao enfraquece** aquele achado em nada: um efeito pode tolerar
  `400x` o quantum do instrumento e ainda assim viver no regime errado. As duas coisas sao
  ortogonais, e digo isso porque ler tolerancia como validacao e exatamente o vicio que `R-01`
  registra;
- **`A* = 40 h` nao e "a tolerancia do resultado".** E a amplitude em que **esta** estatistica,
  sobre **esta** serie, num **unico** modelo de ruido, cruza um limiar arbitrado em `0,50`. Nada
  aqui autoriza dizer "resultados deste instrumento toleram `400x` o quantum";
- **Nao generaliza para outras grades.** `S19` e `S20` sao 4 dos 5 instantes em comum e um unico
  episodio (`RES-T-114` secao 3.3);
- **Nao mede M2**, que ficou fora por escopo (`tarefa.md` diz *"o mesmo M1"*). `RES-T-115` secao
  3.2 mede que M1 e M2 coincidem em `S19`/`S20` a `0,05 h` pela razao de `n(10d,t)` ser unico —
  **mas nada mede se essa coincidencia sobrevive a amplitudes onde `P25` cruza zero**, e nao
  afirmo que sobreviva;
- **Nao promove claim, nao integra entrega, nao resolve nem retira `RC-T-115` nem `RC-T-114`**, e
  nao corrige a tabela da secao 5 de `RES-T-115`. A reproducao do achado 1 de `RC-T-115` na secao
  2.3 e reproducao, nao veredito sobre o parecer.

## 7. Anomalias, reportadas antes de interpretar (papel, secao 7)

### 7.1 A curva mergulha ABAIXO do valor de C-sat em `1.000 h` e volta — a curva tem um minimo interior e uma assintota, e `1.000 h` esta entre os dois

> **Referencial corrigido na devolucao.** O titulo e o corpo desta secao chamavam `0,2507` de
> *piso de sorteio* e afirmavam *"nao ha assintota, ha um minimo"*. O achado 1 de `RC-T-117`
> (`maior`, encaminhado como `OP-500`) mede que `0,2507` nao e piso nem saturacao e que a curva
> tem **os dois**, um minimo interior e uma assintota, com `1.000 h` entre eles. A assintota e
> **medicao do revisor, nao minha**: nao a reproduzi e nao a cito como numero desta entrega. O
> que muda aqui e o nome do referencial e a disjuncao; **nenhum numero medido por T-117 muda**,
> e o fenomeno fica maior e nao menor. Ver secao 13.

**O que era esperado:** uma curva monotona decrescente de `1,0000` ate o valor que C-sat mede em
`1.000 h`, `0,2507` — que a hipotese 1.1 chamou de *piso de sorteio* e que **nao e piso**.
`RES-T-115` secao 7.2 diz textualmente *"a curva desce de `1,00` ate `~0,25`"*, e a minha propria
hipotese 1.1 raciocinou assim.

**O que foi observado:** `f19` desce ate `0,2025` em `80 h` — **`0,0482` ABAIXO** do valor de
C-sat em `1.000 h` — e depois **sobe monotonicamente** em todos os quatro degraus seguintes, ate
`0,2552` em `1.280 h`. Quatro subidas consecutivas, nao uma.

**Por que e estranho:** eu tratava o valor de C-sat em `1.000 h` como limite inferior, e sob essa
leitura a fracao nao deveria passar por baixo dele. O mergulho e `6,1` vezes o erro binomial de
`0,0079`, e **C-seed o reproduz** com o conjunto disjunto (`0,2102` em `80 h`, ainda `0,0405` =
`5,1` erros abaixo desse valor). `S20` faz o mesmo, com o minimo tambem em `80 h` (`0,2097`,
contra `0,2632`, que e o valor de C-sat em `1.000 h` para `S20`). Nao e ruido e nao e propriedade
de uma grade so.

**O teste que distingue bug de fenomeno — e ele FOI feito, e esta na secao 5.** A distribuicao do
argmax em `80 h` da `0,203` aos dois `W` reprovados contra `0,250` na saturacao, e a tabela por
`W` mostra a assimetria e o seu desaparecimento. **O mecanismo e (b), e ele e assimetrico por
construcao:** `7d` e `10d` tem os menores `P25` nao perturbados (`18,7` e `13,7` contra
`39,2`-`45,4` dos quatro `W` menores), cruzam o zero primeiro, e `ordenar` os manda para o fim
da lista por `Q` negativo. Entre `40` e `160 h` a perturbacao **remove seletivamente os `W`
inadmissiveis da disputa**; acima disso todos os `W` cruzam o zero com frequencia parecida e a
distribuicao converge para o sorteio.

**O que eu NAO afirmo:** que este seja o unico mecanismo, e que o minimo esteja exatamente em
`80 h` — a escada tem resolucao de fator 2 e eu nao acrescentei degrau para localizar o minimo,
porque o pre-registro fecha a escada e o minimo nao e o objeto desta tarefa. A medicao que
localizaria o minimo, e que separaria "propriedade da serie" de "propriedade de `ordenar` com
`Q` negativo", esta proposta em `outbox/propostas.md` com criterio de morte proprio.

**Consequencia para a resposta: nenhuma.** `A* = 40 h` esta **acima** do minimo, a travessia e
unica, `f19` nao volta acima de `0,50` em degrau nenhum, e o refinamento e estritamente
decrescente nos quatro pontos. Mas a leitura *"a fracao vai ao piso"* nao descreve a curva: ela
**passa por baixo** do valor de C-sat em `1.000 h` e depois volta a subir.

### 7.2 P2 falseada por um fator de 4 a 8, e o erro e conceitual

Predisse `A* ∈ {160, 320, 640}` com estimativa pontual `320 h`. **Medido: `40 h`** — o segundo
degrau da escada, oito vezes abaixo da estimativa pontual e quatro vezes abaixo do menor valor
que eu admiti.

**Por que eu errei:** interpolei log-linearmente entre `f19(20 h) = 0,6935` e
`f19(1.000 h) = 0,2507`, tratando o segundo como um ponto da mesma curva descendente. Ele nao e:
pela anomalia 7.1, `0,2507` e um valor de **recuperacao**, do outro lado de um minimo. Interpolar
entre dois pontos em lados opostos de um minimo nao localizado subestima a inclinacao nos dois
trechos. A inclinacao verdadeira entre `20` e `40 h` e `-0,2930` por dobra, contra os `-0,0785`
que eu extrapolei — **3,7 vezes maior**.

**Esta e a mesma familia de erro que P6 de T-115 cometeu**, e a estrutura vale registrar: as duas
predicoes supuseram a FORMA da curva entre pontos medidos. T-115 supos decaimento assintotico e
a curva achatava num patamar; T-117 supos monotonia ate o valor de C-sat em `1.000 h` e a curva
tinha um minimo interior. Nos dois casos a suposicao errada estava na forma, nao na aritmetica.

### 7.3 P5 falseada, e a causa e uma inversao de rotulo minha

Predisse que no degrau `A*` a maior parte da massa de `P25 < 0` estaria nos `W` **pequenos**
(`0,5 / 1 / 2 / 3`), *"porque `P25` fica negativo primeiro onde `s` e menor"*. **A razao esta
certa e o rotulo esta invertido:** nesta grade e `W` **maior** que tem `s` menor — `P25(10d) =
13,7` contra `P25(1) = 45,4` —, porque a janela mais larga inclui passagens antigas e rapidas e
puxa a media recente para baixo. Medido: `77,7 %` da massa em `7d` e `10d`, e **zero** nos tres
`W` menores.

A inversao nao contaminou a medicao — o programa nao usa a predicao —, mas e o tipo de erro que
passaria despercebido se eu nao tivesse pre-registrado a predicao com o rotulo explicito.
Registro que o proprio pre-registro a pegou.

### 7.4 P3 falseada: `f19` nao e nao crescente

Predisse monotonia fraca nos sete degraus, com a ressalva escrita de que `S20` ja exibia um
trecho nao monotono em T-115. Medido: **quatro subidas em `S19`**, todas depois do minimo. A
predicao era fraca de proposito e a violacao e a anomalia 7.1, nao um achado a parte.

### 7.5 `argmax == 10d` mergulha proporcionalmente mais fundo que a inadmissibilidade

A segunda estatistica, nao governante, tem o mesmo formato de mergulho e recuperacao
(`0,3723 → 0,0988 → 0,1293`), mas o mergulho e proporcionalmente maior: cai a `26,5 %` do valor
de `20 h`, contra `29,2 %` da governante. E coerente com a secao 5 — em amplitude alta parte da
massa que `10d` perde vai para `7d`, que `C2` tambem reprova, entao a inadmissibilidade recupera
mais depressa que a identidade do argmax. Nao e achado novo (`RES-T-115` secao 7.3 mediu a
separacao entre as duas), e a extensao dela para o regime novo, e a registro porque aquela secao
parava em `20 h`.

## 8. Classificacao (papel, secao 8)

**Estado de execucao: `passou`. Rigor alcancado: R2.**

`passou` significa **apenas** que a execucao satisfez o criterio pre-registrado da secao 1.5: os
cinco niveis de ground truth passaram (19 + 6 declaracoes verbatim, 68 celulas, 554 linhas, as
duas grades celula a celula com o empate exato, e os 9 + 4 + 2 valores publicados de T-115); os
tres controles passaram (C-zero exato, C-sat identico ao publicado, C-seed com o mesmo `A*`);
existe `A*`; e o relatorio traz `A*`, o intervalo, as duas razoes para o quantum, o intervalo
refinado, a coluna `P25 < 0` por `W` e o limite de intervalo em cada degrau. **Nao e hipotese
provada e nao e claim confirmado.**

R2 e o teto, pelos mesmos dois motivos de T-115 somados: replay determinista sobre **uma**
realizacao da fila, sem replica independente do processo gerador; e ruido **reconstruido** sob
prior plano, nao medido.

Predicoes: **P1, P4, P6 e P7 confirmadas**. **P2 falseada por um fator 8 na estimativa pontual**,
com a causa conceitual identificada na secao 7.2. **P3 falseada**, e a violacao e a anomalia 7.1.
**P5 falseada**, com a causa (inversao de rotulo minha) na secao 7.3. **P8 falseada** — o piso de
ruido nao foi alcancado em nenhum dos quatro passos, secao 3.3. Quatro das oito predicoes cairam,
e as quatro quedas estao nas secoes 3.3, 7.2, 7.3 e 7.4.

## 9. Limitacoes e o que ficou fora do escopo

1. **Uma realizacao.** A cadeia congelada e um unico historico da fila. Tudo aqui e sobre ela;
2. **Um episodio.** `S19` e `S20` compartilham 4 de 5 instantes (`RES-T-114` secao 3.3). Nao ha
   replicacao e nao pode haver: o dado tem um episodio;
3. **Ruido reconstruido, e o significado dele MUDA ao longo da escada.** O prior plano sobre
   `[s-A; s+A]` reconstruia, a `0,05 h`, a incerteza de arredondamento de `horas()`. A `33,6 h`
   ele nao reconstroi arredondamento nenhum: e um teste de estabilidade generico. Essa mudanca de
   significado nao esta no enunciado e eu a digo aqui — `A* = 400x` o quantum **nao** quer dizer
   "o instrumento erra `400x`", e sim "seria preciso perturbar cada `s` por `+-33,6` a `+-35,1 h`
   para desfazer metade das selecoes";
4. **A resolucao da resposta e do instrumento**, e ela e tripla: fator 2 pela escada, `4,43 %`
   pelo refinamento, e `0,01`-`0,02` de nivel absoluto por conjunto de seeds (secao 4.3). A
   terceira e a maior e foi medida aqui pela primeira vez;
5. **Os sete degraus compartilham o mesmo conjunto de seeds** (numeros aleatorios comuns). Isso
   torna a curva mais lisa e a comparacao entre degraus vizinhos mais precisa do que o erro
   binomial de cada um sugere, e torna o nivel absoluto de toda a curva uma unica realizacao
   correlacionada. As duas faces estao ditas;
6. **O minimo da curva nao foi localizado.** Ele esta entre `40` e `160 h` e a escada tem
   resolucao de fator 2 ali. Nao acrescentei degrau: o pre-registro fecha a escada;
7. **M2 nao foi medido** (secao 6, quinto item);
8. **O mecanismo de `RES-T-115` secao 7.4** — a nao uniformidade do argmax na saturacao correlata
   com `m` — continua nao medido, e a secao 5 desta entrega o toca sem o resolver: reporto a
   distribuicao observada e **nao** a chamo de uniforme;
9. **`S17` e `S18` nao foram medidos**; a tarefa nomeia `S19`, e `S20` entrou por comparacao;
10. **`C2`, `Q`, `C3` e o desempate vieram herdados** de `RES-T-106`, `RES-T-107` e `RES-T-113`,
    que estao sob pareceres abertos (`RES-T-114` secao 1.7 declara a cadeia). Se alguma dessas
    definicoes cair, o objeto que T-117 perturba muda e este resultado cai junto.

## 10. Transferencia (papel, secao 8)

**A estrutura abstrata deste resultado se aplica a outra frente? SIM.**

**A estrutura abstrata:** *quando a estatistica que ordena candidatos e uma RAZAO cujo
denominador pode cruzar zero sob perturbacao, a curva de robustez nao e monotona: existe uma
faixa de amplitude em que a perturbacao remove SELETIVAMENTE os candidatos de menor denominador,
e a fracao pode cair abaixo do nivel que uma unica medicao em amplitude grande registra, e depois
voltar a subir. Um ponto isolado medido em amplitude grande nao distingue o limite da curva da
subida que sucede o minimo, e chama-lo de piso e uma leitura que a propria medicao nao autoriza;
e medir a travessia sem discriminar o sinal do denominador por candidato confunde "virou sorteio"
com "foi expulso pela aritmetica da ordenacao".*

**A frente candidata, nomeada:** `T-116`, que mede se `C1` muda a selecao de `C3` sobre
`A(W) = max/min`, com o mesmo instrumento e as mesmas 25 grades. **O risco de falsa analogia e
baixo aqui, e a predicao e mais forte e nao mais fraca:** `A = max/min` tem o mesmo denominador
sujeito a cruzar zero, e o minimo e ainda mais fragil que `P25` porque nao e protegido por
quantil nenhum — `RES-T-115` secao 7.5 mede que sob `0,05 h` `A(3d)` de `S19` varia por um fator
`3,01x` enquanto `Q(3d)` nao se move. **Portanto a predicao para `A` e que a nao monotonia
apareca em amplitude MUITO menor**, possivelmente ja dentro da escada de nove degraus de T-115.

**O custo real de testar: quase zero.** O instrumento esta congelado, e `limiteIntervalo`,
`diagnosticoPorW` e `refinar` desta entrega valem como estao — a mudanca e trocar `Q` por `A` na
ordenacao e `P25` por `min` no diagnostico de sinal.

**O que NAO transfere:** o valor `A* = 40 h` e a escada `20..1.280 h`, desenhados para `Q`.
Transferir o numero seria a falsa analogia; transferir o **metodo do diagnostico de sinal** e o
que esta secao propoe. Transferencia gera hipotese, nao prova.

## 11. Preflight

`npm run research:preflight` rodado ao final da rodada; o resultado esta na linha de fecho da
rodada. Nada nesta entrega escreve fora de `research/tarefas/T-117/outbox/`.

## 12. O que este resultado NAO afirma

- nao afirma que `C2` deva continuar existindo como etapa separada;
- nao afirma que o episodio de `S19`/`S20` seja representativo do regime de fila;
- nao afirma que `RES-T-115` esteja errado: a escada dela esta reproduzida numero a numero nesta
  entrega, e o que muda e o alcance, nao o valor. A leitura *"a partir de `5 h` a curva achata em
  vez de descer"* de `RES-T-115` secao 5 estava corretamente escopada aos nove degraus que ela
  media — entre `20` e `80 h` a curva cai `0,49`, e isso e informacao dos degraus novos, nao
  correcao dos velhos;
- nao afirma que `RC-T-115` esteja certo ou errado: reproduz a tabela do achado 1 e nao julga o
  parecer, que continua `aberta` e e de outro papel;
- nao afirma que o minimo da curva esteja em `80 h` — a escada tem resolucao de fator 2 ali;
- nao afirma que o mecanismo (b) seja o unico ativo: mede que ele e dominante em `A*` e que a
  assimetria por `W` desaparece na saturacao;
- nao afirma originalidade: o portao de precedencia registrou que a precedencia relevante e
  **interna** — `RES-T-115` secoes 5 e 4.2 ja mediram nove degraus e o valor de C-sat em
  `1.000 h` —, e T-117 e a continuacao declarada daquela escada.

## 13. Consertos aplicados na devolucao de 2026-08-27 (`sub-agente-3-f`)

A tarefa foi devolvida por defeito formal em `2026-08-27T09:53:15Z` (evento `000010`, `agente-3`)
com tres consertos prescritos. `sub-agente-3-f` reivindicou-a em `10:51:06Z` e fez **esses tres e
nada alem deles**. **Nenhuma medicao nova foi feita, nenhum numero medido mudou, nenhum byte do
pre-registro (secoes 1.1 a 1.7 e a sentinela) mudou, e `medir-travessia.js`, `medicao.txt` e
`propostas.md` nao foram tocados.**

### 13.1 Conserto 1 — a nota de proveniencia saiu de dentro da regiao selada

**O defeito, reproduzido por comando antes de consertar.** Rodei a receita da secao 1.7 verbatim
sobre o arquivo como estava:

```
sed -n '1,/^<!-- FIM-DO-PRE-REGISTRO-T-117 -->$/p' research/tarefas/T-117/outbox/resultado.md | sha256sum
```

Devolveu `c9a22244fce27771be10546750726ec635590dee60a43f3ec09d9ef16e02c778` sobre `15.481 B`,
contra `f19463b02af2a2ede1317571b5c24a1ecdc96dfc7a5848927e79574a9acce565` sobre `14.104 B`
publicado na secao 1.8. A diferenca era de `1.377 B` — exatamente o tamanho do bloco da nota de
proveniencia mais a linha em branco que o seguia, medido com
`sed -n '14,29p' outbox/resultado.md | wc -c`, que devolve `1377`.

**O conserto.** A nota foi movida de cima do titulo para a secao 1.9, **abaixo** da sentinela,
sem que uma palavra dela mudasse — o unico acrescimo e o paragrafo final, que registra este
terceiro ator, e ele tambem esta abaixo da sentinela.

**Conferido depois do conserto, pelo mesmo comando:** a receita devolve
`f19463b02af2a2ede1317571b5c24a1ecdc96dfc7a5848927e79574a9acce565` sobre `14.104 B`, identico ao
publicado na secao 1.8. O pre-registro volta a ser conferivel sem arqueologia de git, que e a
propria razao de a receita existir (secao 1.7, e `RC-T-107` achado 3).

### 13.2 Conserto 2 — o menor `|delta f19|` do refinamento era `0,0273`, nao `0,0292`

A secao 3.3 afirmava que *"o menor `|delta f19|` entre passos consecutivos do refinamento foi
`|0,5035 - 0,4743| = 0,0292`"*. Os quatro pontos da tabela da propria secao, em ordem de
amplitude, sao `28,284 → 0,6148`, `33,636 → 0,5035`, `35,125 → 0,4743`, `36,680 → 0,4470`, e os
deltas consecutivos sao `0,1113 / 0,0292 / 0,0273`. Em ordem de medicao (`0,6148 / 0,5035 /
0,4470 / 0,4743`) sao `0,1113 / 0,0565 / 0,0273`. **O menor e `0,0273` nas duas ordens**, e o par
`(0,4743; 0,4470)` e consecutivo nas duas. Trocado por `|0,4743 - 0,4470| = 0,0273`.

Nada mais muda: `0,0273 / 0,0079 = 3,45`, entao *"mais de tres vezes maior"* continua certo e
**P8 continua falseada com a mesma folga**. A linha correspondente de `medicao.txt` — *"passos em
que `|delta f19|` ficou abaixo do erro binomial: nenhum"* — ja estava certa e nao foi tocada.

**Uma correcao ao achado 3 de `RC-T-117`, registrada e nao silenciada:** o parecer diz que o par
`(0,5035; 0,4743)` nao e consecutivo *"em nenhuma das duas"* ordens. Ele **e** consecutivo em
ordem de amplitude — a propria tabela de deltas do parecer lista `0,0292` como delta consecutivo
nessa ordem, e a linha da secao 3.3 que fala em *"estritamente decrescente nos quatro pontos"*
usa essa mesma ordem. O defeito continua real assim mesmo, porque o texto dizia *"o menor"* e
`0,0292` nao e o menor; o conserto prescrito e o aplicado nao mudam. O evento `000010` ja
registra esta mesma correcao, e eu a reconferi em vez de a herdar.

### 13.3 Conserto 3 — o referencial de `0,2507`, conforme o achado 1 de `RC-T-117` (`OP-500`)

Aplicados os tres itens que o achado 1 prescreve, e **somente** eles:

| onde | antes | depois |
|---|---|---|
| titulo da secao 7.1 | *"ABAIXO do piso de sorteio e volta — nao ha assintota, ha um minimo"* | *"ABAIXO do valor de C-sat em `1.000 h` e volta — a curva tem um minimo interior e uma assintota, e `1.000 h` esta entre os dois"* |
| corpo da secao 7.1 (4 ocorrencias) | `piso` / `piso de sorteio` como referencial de `0,2507` e de `0,2632` | *"o valor de C-sat em `1.000 h`"* |
| secao 7.2 | *"T-117 supos monotonia ate o piso"* | *"ate o valor de C-sat em `1.000 h`"*, e *"a curva tinha um piso"* de T-115 vira *"a curva achatava num patamar"* |
| secao 10, estrutura abstrata | *"passar por baixo do piso de sorteio antes de voltar a ele"* | *"cair abaixo do nivel que uma unica medicao em amplitude grande registra, e depois voltar a subir"*, com a advertencia de que um ponto isolado nao distingue o limite da subida que sucede o minimo |
| secao 12, ultimo item | *"ja mediram nove degraus e o piso"* | *"ja mediram nove degraus e o valor de C-sat em `1.000 h`"* |

**O que NAO foi tocado, e por que cada um:**

- **as secoes 1.1, 1.2 e 1.5 dizem `piso` e `piso de sorteio` e continuam dizendo.** Elas estao
  **dentro** da regiao selada, e reescrever pre-registro depois de ver resultado e exatamente o
  vicio que o congelamento existe para impedir. O pre-registro e o registro do que eu previa,
  inclusive do referencial errado que eu usei ao prever; corrigi-lo apagaria a evidencia de que
  a predicao P2 errou por supor a forma da curva (secao 7.2). A secao 7.1 agora diz, no lugar
  certo, que a hipotese 1.1 chamou `0,2507` de piso e que nao e piso. O criterio de morte da
  secao 1.5 tambem diz *"piso de sorteio"* e e transcricao verbatim de `tarefa.md`: alterar uma
  citacao para fazer o preflight ou a coerencia passar e o defeito que `OP-120` mede;
- **a assintota de `0,2625` nao entra como numero desta entrega.** Ela foi medida pelo
  `revisor-critico`, com o instrumento congelado mas **fora** do pre-registro desta tarefa e
  fora do bundle. Cito o achado como achado (`RC-T-117` achado 1, `OP-500`) e nao me aproprio da
  medicao; recomputa-la seria alargar o escopo depois de ver o resultado, e o papel proibe as
  duas coisas. Por isso as profundidades de mergulho da secao 7.1 continuam medidas contra
  `0,2507` e `0,2632`, que sao os valores que o meu proprio programa reproduz (secao 4.2);
- **a secao 4.2 fica como esta.** Ela nao usa a palavra `piso`, e a frase
  *"`f19(640) < f19(1.000) < f19(1.280)`, na mesma tendencia crescente do trecho final"* e
  verdadeira como escrita — o parecer a lê como sinal de que `1.000 h` esta na subida, e essa
  leitura e do parecer. `C-sat` e nome de controle pre-registrado no bundle e em `medicao.txt`,
  e renomea-lo quebraria a correspondencia com a saida bruta;
- **`RES-T-115`, `T-121` e `OP-500` nao foram tocados.** Estao fora desta pasta; o papel autoriza
  escrever so na `outbox/` de T-117.

## research/tarefas/T-121/outbox/codigo/localizar-minimo.js

#!/usr/bin/env node
"use strict";
// T-121 — onde esta o minimo de f19 entre 40 e 160 h, e o mergulho e da serie ou de `ordenar`?
//
// Entrada UNICA: `bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`,
// cujo sha256 e conferido aqui dentro antes de qualquer conta. Nao le o repositorio vivo, nao
// usa rede, e escreve so em stdout.
//
// ESTE ARQUIVO E COPIA DE `COD-T-117` = medir-travessia.js de T-117
//   sha256 ad57efb225ef7f1c192261ce5dcac0fb0f8cfdcac71bf857f864a62ee4d7d997, 51913 B,
// que por sua vez traz verbatim o nucleo de COD-T-114 e COD-T-115. As tres conferencias de
// verbatimidade (secoes 1, 1b e 1c da saida) MEDEM isso em vez de o afirmarem.
//
// O que MUDA em relacao a COD-T-117, e so isto:
//   (a) ESCADA passa a ser A_k = 40 * 2 ** (k/2), k = 0..4 — cinco degraus, FECHADA.
//       Escrita nesta forma, e nao como 40 * Math.SQRT2 ** k, porque a segunda devolve
//       80.00000000000001 e 160.00000000000003 e destruiria a igualdade exata do ground
//       truth de nivel 5 nos tres degraus herdados;
//   (b) ordenarV2 — o mesmo `ordenar`, mais o filtro Q > 0 (descarte do regime P25<0<=P75,
//       que e exatamente Q <= 0). `ordenar` continua VERBATIM e nao foi tocada;
//   (c) fracao, medirBlocos e medirBlocosDesloc ganham um ULTIMO parametro opcional
//       `ord = ordenar`. Com o default, o caminho e identico ao de T-117 — e a prova disso
//       nao e o codigo, e a reproducao exata de 0,4005 / 0,2025 / 0,2090 na secao 5;
//   (d) lerMedicaoT117 e o ground truth de nivel 5 desta tarefa;
//   (e) a secao de relatorio.
//
// NAO mudam: C2, Q, C3, quantil7, calcularQ, perturbar, o desempate por W menor,
// SEEDS_POR_BLOCO, BLOCOS, o conjunto de seeds, e nenhum piso foi imposto em P25.

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const BUNDLE = path.resolve(__dirname, "..", "..", "bundle");
const ARQ = path.join(BUNDLE, "arquivos", "research", "tarefas", "T-114", "outbox");
const ARQ115 = path.join(BUNDLE, "arquivos", "research", "tarefas", "T-115", "outbox");
const CADEIA_CSV = path.join(ARQ, "tabelas", "cadeia_congelada.csv");
const MEDICAO_TXT = path.join(ARQ, "tabelas", "medicao.txt");
const COD_T114 = path.join(ARQ, "codigo", "medir-c2-selecao.js");
const COD_T115 = path.join(ARQ115, "codigo", "perturbar-argmax.js");
const MED_T115 = path.join(ARQ115, "tabelas", "medicao.txt");
const ARQ117 = path.join(BUNDLE, "arquivos", "research", "tarefas", "T-117", "outbox");
const COD_T117 = path.join(ARQ117, "codigo", "medir-travessia.js");
const MED_T117 = path.join(ARQ117, "tabelas", "medicao.txt");

const SHA_CADEIA = "af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919";
const SHA_MEDICAO = "22d5a540c6bb841bac394e0c6ba22e61628db6faade4a7adcc96a006d08ac964";
const SHA_COD = "1a4f5859c702be0f9cdc1820b263d9e0f9e6cca53f38052e10e70ab33198c452";
const SHA_COD115 = "3cf2d8592085ccd4061b0a4d3107bf847e92d3987aab9270ef381ed88fdb444f";
const SHA_MED115 = "43a7aa3d88fd8dc7bad6b8e80aea707aefa8daae08bd254b44c069195a20d9f2";
const SHA_COD117 = "ad57efb225ef7f1c192261ce5dcac0fb0f8cfdcac71bf857f864a62ee4d7d997";
const SHA_MED117 = "1986d8e881d31cec1605f981daafe92a3aebfda4076311674a9ae804f839266c";

/* ------------------------------------------------------------------ *
 * BLOCO VERBATIM (1) — de COD-T-114, que por sua vez o traz verbatim de
 * replay.js de T-106 (sha256 dd7b0433... declarado la)
 * ------------------------------------------------------------------ */
const HORA = 3_600_000;
const DIA = 24 * HORA;
const TERMINAIS = new Set(["concluida", "falhou", "cancelada"]);
const horas = (ms) => Math.round((ms / HORA) * 10) / 10;

function mediana(v) {
  if (!v.length) return null;
  const s = [...v].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

const GRADE_W = [0.5, 1, 2, 3, 5, 7, 10];

function vazaoAsOf(cadeias, T, gradeW = GRADE_W) {
  const janelas = gradeW.map((w) => ({ w, ms: w * DIA }));
  const porEstado = new Map();
  const paradas = [];
  const acc = (estado) => {
    let a = porEstado.get(estado);
    if (!a) {
      a = { estado, total_ms: 0, passagens: 0, aberto_ms: 0, abertas: 0, rec: new Map() };
      for (const j of janelas) a.rec.set(j.w, []);
      porEstado.set(estado, a);
    }
    return a;
  };

  for (const c of cadeias) {
    const ev = c.eventos.filter((e) => Number.isFinite(e.at) && e.at <= T);
    if (!ev.length) continue;
    for (let i = 0; i < ev.length - 1; i += 1) {
      const estado = i === 0 ? "criada" : ev[i].destino;
      const dt = ev[i + 1].at - ev[i].at;
      if (!estado || !Number.isFinite(dt) || dt < 0) continue;
      const a = acc(estado);
      a.total_ms += dt; a.passagens += 1;
      const fim = ev[i + 1].at;
      for (const j of janelas) if (fim > T - j.ms && fim <= T) a.rec.get(j.w).push(dt);
    }
    const status = ev.length === 1 ? "criada" : ev.at(-1).destino;
    const ultimo = ev.at(-1).at;
    if (!status) continue;
    if (!TERMINAIS.has(status)) {
      const aberto = Math.max(0, T - ultimo);
      const a = acc(status);
      a.total_ms += aberto; a.passagens += 1; a.aberto_ms += aberto; a.abertas += 1;
      paradas.push({ id: c.id, estado: status, horas: horas(aberto) });
    }
  }

  paradas.sort((a, b) => b.horas - a.horas);
  const espera = [...porEstado.values()].map((x) => {
    const fechadas = x.passagens - x.abertas;
    const linha = {
      estado: x.estado,
      horas: horas(x.total_ms),
      passagens: x.passagens,
      media_horas: horas(x.total_ms / x.passagens),
      abertas: x.abertas,
      aberto_horas: horas(x.aberto_ms),
      media_horas_fechadas: fechadas > 0 ? horas((x.total_ms - x.aberto_ms) / fechadas) : null,
      janela: {},
    };
    for (const j of janelas) {
      const v = x.rec.get(j.w);
      linha.janela[j.w] = {
        n: v.length,
        cobertura: x.passagens ? v.length / x.passagens : null,
        media_recente_horas: v.length ? horas(v.reduce((s, d) => s + d, 0) / v.length) : null,
        mediana_recente_horas: v.length ? horas(mediana(v)) : null,
        max_recente_horas: v.length ? horas(Math.max(...v)) : null,
      };
    }
    return linha;
  }).sort((a, b) => b.horas - a.horas);

  return { em: new Date(T).toISOString(), espera_por_estado: espera, gargalo: espera[0] || null, paradas };
}

function quantil7(valores, p) {
  const s = [...valores].sort((a, b) => a - b);
  const m = s.length;
  if (!m) return null;
  if (m === 1) return s[0];
  const h = (m - 1) * p;
  const f = Math.floor(h);
  if (f + 1 >= m) return s[m - 1];
  return s[f] + (h - f) * (s[f + 1] - s[f]);
}

function calcularQ(serie) {
  const v = serie.filter((x) => x !== null && x !== undefined);
  if (!v.length) return { Q: null, m: 0, p25: null, p75: null };
  const p25 = quantil7(v, 0.25);
  const p75 = quantil7(v, 0.75);
  return { Q: p25 === 0 ? Infinity : p75 / p25, m: v.length, p25, p75 };
}

function ordenar(qPorW) {
  return GRADE_W
    .filter((w) => qPorW[w].Q !== null)
    .sort((a, b) => (qPorW[b].Q - qPorW[a].Q) || (a - b));
}

// ===================== NOVO em T-121 =====================
// A variante da tarefa: descarta os candidatos com Q <= 0 em vez de os mandar para o fim.
// Pelos rotulos de RES-T-117 secao 1.4, Q <= 0 e EXATAMENTE o regime P25 < 0 <= P75 (a coluna
// "fim" da tabela da secao 5). NAO e o mesmo que P25 <= 0, que tambem apanharia P25<P75<0,
// cujo Q e positivo e esta em (0;1] — essa e a V1 que RC-T-117 ja publicou, e nao esta aqui.
// Q === Infinity (o caso P25 === 0) PASSA o filtro Q > 0 e continua no topo.
// Q === null (o caso m = 0) continua descartado, como em V0.
function ordenarV2(qPorW) {
  return GRADE_W
    .filter((w) => qPorW[w].Q !== null && qPorW[w].Q > 0)
    .sort((a, b) => (qPorW[b].Q - qPorW[a].Q) || (a - b));
}
// =========================================================

const iso = (ms) => new Date(ms).toISOString().replace(".000Z", "Z");

const G1 = [
  "2026-08-25T06:00:00Z", "2026-08-25T12:00:00Z", "2026-08-25T18:00:00Z",
  "2026-08-26T00:00:00Z", "2026-08-26T06:00:00Z", "2026-08-26T12:00:00Z",
];
const G2 = ["20", "21", "22", "23", "24"].map((d) => `2026-08-${d}T15:00:00Z`);
const G3 = (() => {
  const out = [];
  for (let t = Date.parse("2026-08-20T03:00:00Z"); t <= Date.parse("2026-08-26T09:00:00Z"); t += 6 * HORA) {
    out.push(iso(t));
  }
  return out;
})();
const S = [];
for (let k = 0; k + 5 <= G3.length; k += 1) S.push({ nome: `S${k + 1}`, instantes: G3.slice(k, k + 5) });

const GRADES = [
  { nome: "G1", instantes: G1 },
  { nome: "G2", instantes: G2 },
  { nome: "G3", instantes: G3 },
  ...S,
];

const DEFINIDOR = new Set([
  ...["20", "21", "22", "23", "24"].map((d) => `2026-08-${d}T12:00:00Z`),
  ...(() => {
    const o = [];
    for (let t = Date.parse("2026-08-20T00:00:00Z"); t <= Date.parse("2026-08-25T00:00:00Z"); t += 6 * HORA) o.push(iso(t));
    return o;
  })(),
]);

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function embaralhar(v, rnd) {
  const a = [...v];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function medirGrade(cadeias, instantes) {
  const saidas = instantes.map((s) => vazaoAsOf(cadeias, Date.parse(s)));
  const gargalos = saidas.map((x) => x.gargalo);
  const porW = {};
  for (const w of GRADE_W) {
    const cel = gargalos.map((g) => (g ? g.janela[w] : { n: 0, cobertura: null, media_recente_horas: null }));
    const n = cel.map((c) => c.n);
    const cobertura = cel.map((c) => c.cobertura);
    const s = cel.map((c) => c.media_recente_horas);
    const covMed = mediana(cobertura.filter((x) => x !== null));
    const q = calcularQ(s);
    const validos = s.filter((x) => x !== null && x > 0);
    porW[w] = {
      w, n, cobertura, s, covMediana: covMed,
      c2: covMed !== null && covMed <= 0.5,
      guarda: q.m >= 3,             // RES-T-106 sec. 1.4: m < 3 => W inadmissivel
      vacuo: n.some((x) => x === 0), // OP-450: admitido com n = 0 em algum instante
      A: validos.length ? Math.round((Math.max(...validos) / Math.min(...validos)) * 10) / 10 : null,
      ...q,
    };
  }
  const ordem = ordenar(porW);
  const admissiveis = GRADE_W.filter((w) => porW[w].c2);
  const corte = admissiveis.length ? admissiveis[admissiveis.length - 1] : null;
  // N0: prefixo? monotonia da cobertura em W, por instante e na mediana.
  const prefixo = admissiveis.length === 0
    || GRADE_W.slice(0, admissiveis.length).every((w, i) => w === admissiveis[i]);
  let monoInstante = true;
  for (let t = 0; t < instantes.length; t += 1) {
    for (let i = 1; i < GRADE_W.length; i += 1) {
      const a = porW[GRADE_W[i - 1]].cobertura[t];
      const b = porW[GRADE_W[i]].cobertura[t];
      if (a !== null && b !== null && b < a) monoInstante = false;
    }
  }
  let monoMediana = true;
  for (let i = 1; i < GRADE_W.length; i += 1) {
    const a = porW[GRADE_W[i - 1]].covMediana;
    const b = porW[GRADE_W[i]].covMediana;
    if (a !== null && b !== null && b < a) monoMediana = false;
  }
  return {
    instantes, gargalos: gargalos.map((g) => (g ? g.estado : null)), porW, ordem,
    admissiveis, corte, prefixo, monoInstante, monoMediana,
    argmax: ordem[0] ?? null,
    segundo: ordem[1] ?? null,
    degenerada: admissiveis.length === 0,
  };
}

function n1(grade, seeds) {
  const { instantes, porW } = grade;
  const reprovados = new Set(GRADE_W.filter((w) => !porW[w].c2));
  // matriz [instante][indice de W] dos s, nulos inclusive (preserva a marginal por instante)
  const M = instantes.map((_, t) => GRADE_W.map((w) => porW[w].s[t]));
  let acertos = 0;
  for (let seed = 1; seed <= seeds; seed += 1) {
    const rnd = mulberry32(seed);
    const perm = M.map((linha) => embaralhar(linha, rnd));
    const q = {};
    for (let i = 0; i < GRADE_W.length; i += 1) {
      q[GRADE_W[i]] = calcularQ(perm.map((linha) => linha[i]));
    }
    const ordem = ordenar(q);
    if (ordem.length && reprovados.has(ordem[0])) acertos += 1;
  }
  return acertos / seeds;
}

const GT = {
  instantes: ["20", "21", "22", "23", "24"].map((d) => `2026-08-${d}T12:00:00Z`),
  estados: ["criada", "criada", "criada", "contexto_pendente", "contexto_pendente"],
  n: { 0.5: [6, 6, 0, 0, 0], 1: [9, 14, 6, 0, 0], 2: [18, 23, 20, 6, 0], 3: [28, 32, 29, 21, 6], 5: [36, 47, 48, 44, 36], 7: [56, 69, 56, 54, 50], 10: [77, 91, 88, 77, 76] },
  cov: { 0.5: 0.000, 1: 0.059, 2: 0.198, 3: 0.287, 5: 0.450, 7: 0.554, 10: 0.871 },
  A: { 0.5: 3.2, 1: 2.7, 2: 8.2, 3: 9.1, 5: 1.8, 7: 2.0, 10: 2.5 },
  Q: { 0.5: 1.71, 1: 1.74, 2: 3.75, 3: 3.13, 5: 1.07, 7: 1.60, 10: 2.15 },
  m: { 0.5: 2, 1: 3, 2: 4, 3: 5, 5: 5, 7: 5, 10: 5 },
};

function verificarGroundTruth(cadeias, out) {
  const g = medirGrade(cadeias, GT.instantes);
  let ok = 0; let falhas = 0; const detalhe = [];
  const cmp = (rotulo, esperado, obtido) => {
    const bate = esperado === obtido;
    if (bate) ok += 1; else { falhas += 1; detalhe.push(`${rotulo}: esperado ${esperado}, obtido ${obtido}`); }
  };
  GT.estados.forEach((e, i) => cmp(`estado[${i}]`, e, g.gargalos[i]));
  for (const w of GRADE_W) {
    GT.n[w].forEach((e, i) => cmp(`n(${w})[${i}]`, e, g.porW[w].n[i]));
    cmp(`cov(${w})`, GT.cov[w].toFixed(3), g.porW[w].covMediana === null ? "-" : g.porW[w].covMediana.toFixed(3));
    cmp(`A(${w})`, GT.A[w], g.porW[w].A);
    cmp(`Q(${w})`, GT.Q[w].toFixed(2), Number.isFinite(g.porW[w].Q) ? g.porW[w].Q.toFixed(2) : String(g.porW[w].Q));
    cmp(`m(${w})`, GT.m[w], g.porW[w].m);
  }
  out.push("## 0. GROUND TRUTH — grade primaria ja publicada, celula a celula");
  out.push("");
  out.push(`estados por instante obtidos: ${g.gargalos.join(" / ")}`);
  out.push(`estados por instante publicados: ${GT.estados.join(" / ")}`);
  out.push("");
  out.push("| W (d) | n por instante (obtido) | n publicado | cob. med. obtida | publicada | A obtido | publicado | Q obtido | publicado | m obtido | publicado |");
  out.push("|--:|---|---|--:|--:|--:|--:|--:|--:|--:|--:|");
  for (const w of GRADE_W) {
    const p = g.porW[w];
    out.push(`| ${w} | ${p.n.join("/")} | ${GT.n[w].join("/")} | ${p.covMediana.toFixed(3)} | ${GT.cov[w].toFixed(3)} | ${p.A} | ${GT.A[w]} | ${Number.isFinite(p.Q) ? p.Q.toFixed(2) : p.Q} | ${GT.Q[w].toFixed(2)} | ${p.m} | ${GT.m[w]} |`);
  }
  out.push("");
  out.push(`**celulas conferidas: ${ok + falhas} | iguais: ${ok} | divergentes: ${falhas}**`);
  if (falhas) { out.push(""); out.push("DIVERGENCIAS:"); for (const d of detalhe) out.push(`- ${d}`); }
  out.push("");
  return falhas === 0;
}
/* ------------------------- fim do bloco verbatim (1) ------------------------- */

/* ------------------------------------------------------------------ *
 * BLOCO VERBATIM (2) — de COD-T-115
 * ------------------------------------------------------------------ */
function carregarCadeiaCongelada() {
  const corpo = fs.readFileSync(CADEIA_CSV, "utf8");
  const sha = crypto.createHash("sha256").update(corpo).digest("hex");
  if (sha !== SHA_CADEIA) throw new Error(`sha256 da cadeia diverge: ${sha}`);
  const porId = new Map();
  for (const l of corpo.trim().split("\n")) {
    const [id, at, destino] = l.split(",");
    if (!porId.has(id)) porId.set(id, { id, eventos: [] });
    porId.get(id).eventos.push({ at: Date.parse(at), destino: destino || null });
  }
  return { cadeias: [...porId.values()], sha, bytes: Buffer.byteLength(corpo), linhas: corpo.trim().split("\n").length };
}

function extrairDeclaracao(fonte, nome) {
  const padroes = [
    new RegExp(`^function ${nome}\\(`, "m"),
    new RegExp(`^const ${nome} = `, "m"),
    new RegExp(`^const ${nome} =$`, "m"),
  ];
  let inicio = -1;
  for (const p of padroes) { const m = fonte.match(p); if (m) { inicio = m.index; break; } }
  if (inicio < 0) return null;
  // Fecha no primeiro ponto em que chaves, parenteses e colchetes voltam a zero e a linha
  // termina — suficiente porque nenhuma das declaracoes copiadas tem string com chave solta.
  let ch = 0, pa = 0, co = 0, i = inicio, viuAbertura = false;
  for (; i < fonte.length; i += 1) {
    const c = fonte[i];
    if (c === "{") { ch += 1; viuAbertura = true; }
    else if (c === "}") ch -= 1;
    else if (c === "(") { pa += 1; viuAbertura = true; }
    else if (c === ")") pa -= 1;
    else if (c === "[") { co += 1; viuAbertura = true; }
    else if (c === "]") co -= 1;
    else if (c === "\n" && viuAbertura && ch === 0 && pa === 0 && co === 0) break;
  }
  return fonte.slice(inicio, i);
}

const NOMES_VERBATIM = [
  "horas", "mediana", "GRADE_W", "vazaoAsOf", "quantil7", "calcularQ", "ordenar", "iso",
  "G1", "G2", "G3", "GRADES", "DEFINIDOR", "mulberry32", "embaralhar", "medirGrade", "n1",
  "GT", "verificarGroundTruth",
];

function conferirVerbatim(out) {
  const deles = fs.readFileSync(COD_T114, "utf8");
  const shaDeles = crypto.createHash("sha256").update(deles).digest("hex");
  const meu = fs.readFileSync(__filename, "utf8");
  out.push("## 1. VERBATIMIDADE — o nucleo copiado e igual ao de COD-T-114, medido e nao afirmado");
  out.push("");
  out.push(`COD-T-114: ${Buffer.byteLength(deles)} B, sha256 ${shaDeles} (esperado ${SHA_COD}: ${shaDeles === SHA_COD ? "CONFERE" : "DIVERGE"})`);
  out.push("");
  let iguais = 0; const diferentes = [];
  for (const nome of NOMES_VERBATIM) {
    const a = extrairDeclaracao(deles, nome);
    const b = extrairDeclaracao(meu, nome);
    if (a !== null && b !== null && a === b) iguais += 1;
    else diferentes.push(`${nome} (${a === null ? "ausente na fonte" : b === null ? "ausente na copia" : `difere: ${a.length} B x ${b.length} B`})`);
  }
  out.push(`declaracoes conferidas: ${NOMES_VERBATIM.length} | identicas byte a byte: ${iguais} | diferentes: ${diferentes.length}`);
  if (diferentes.length) { out.push(""); for (const d of diferentes) out.push(`- ${d}`); }
  out.push("");
  out.push("Constantes escalares (HORA, DIA, TERMINAIS, S) nao entram na conferencia automatica:");
  out.push("sao uma linha cada e estao no bloco verbatim, conferiveis a vista.");
  out.push("");
  return shaDeles === SHA_COD && diferentes.length === 0;
}

const AMPLITUDES = [0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20];
const AMPL_GOVERNANTE = 0.05;
const AMPL_SAT = 1000;
const SEEDS_POR_BLOCO = 200;
const BLOCOS = 20;

// Sorteia a matriz perturbada [instante][indice de W].
// modelo "M1": um sorteio independente por celula com s != null.
// modelo "M2": dentro de cada instante, os W com o mesmo n >= 1 compartilham um sorteio.
// Celulas com s === null nao sao perturbadas e NAO consomem sorteio, nos dois modelos.
function perturbar(porW, nInstantes, amplitude, modelo, rnd) {
  const M = [];
  for (let t = 0; t < nInstantes; t += 1) {
    const linha = [];
    const porN = new Map();
    for (let i = 0; i < GRADE_W.length; i += 1) {
      const w = GRADE_W[i];
      const s = porW[w].s[t];
      if (s === null || s === undefined) { linha.push(null); continue; }
      let u;
      if (modelo === "M2") {
        const chave = porW[w].n[t];
        if (porN.has(chave)) u = porN.get(chave);
        else { u = (rnd() - 0.5) * 2 * amplitude; porN.set(chave, u); }
      } else {
        u = (rnd() - 0.5) * 2 * amplitude;
      }
      linha.push(s + u);
    }
    M.push(linha);
  }
  return M;
}

// Uma passada de `seeds` sorteios. Devolve as contagens que a secao 1.3 item 7 pre-registra.
function fracao(grade, amplitude, modelo, seedInicial, seeds, ord = ordenar) {
  const { instantes, porW } = grade;
  const reprovados = new Set(GRADE_W.filter((w) => !porW[w].c2));
  let inadmissivel = 0, igual10 = 0, p25neg = 0, p25zero = 0;
  const argmaxHist = new Map();
  const q10 = [];
  for (let k = 0; k < seeds; k += 1) {
    const seed = seedInicial + k;
    const rnd = mulberry32(seed);
    const M = perturbar(porW, instantes.length, amplitude, modelo, rnd);
    const q = {};
    for (let i = 0; i < GRADE_W.length; i += 1) {
      q[GRADE_W[i]] = calcularQ(M.map((linha) => linha[i]));
      if (q[GRADE_W[i]].p25 !== null && q[GRADE_W[i]].p25 < 0) p25neg += 1;
      if (q[GRADE_W[i]].p25 === 0) p25zero += 1;
    }
    if (Number.isFinite(q[10].Q)) q10.push(q[10].Q);
    const ordem = ord(q);
    const arg = ordem.length ? ordem[0] : null;
    argmaxHist.set(arg, (argmaxHist.get(arg) || 0) + 1);
    if (arg !== null && reprovados.has(arg)) inadmissivel += 1;
    if (arg === 10) igual10 += 1;
  }
  return { seeds, inadmissivel, igual10, p25neg, p25zero, argmaxHist, q10 };
}

function estat(v) {
  if (!v.length) return { media: null, sigma: null, min: null, max: null };
  const media = v.reduce((a, b) => a + b, 0) / v.length;
  const sigma = Math.sqrt(v.reduce((a, b) => a + (b - media) ** 2, 0) / v.length);
  return { media, sigma, min: Math.min(...v), max: Math.max(...v) };
}

// Roda os 20 blocos de 200 e agrega. `<theta> +/- sigma`, min e max sao sobre os BLOCOS, que e
// a unidade que o papel secao 4 pede para dado simulado.
function medirBlocos(grade, amplitude, modelo, ord = ordenar) {
  const porBloco = [];
  let inadTotal = 0, dezTotal = 0, p25neg = 0, p25zero = 0, n = 0;
  const hist = new Map(); const q10 = [];
  for (let b = 1; b <= BLOCOS; b += 1) {
    const r = fracao(grade, amplitude, modelo, (b - 1) * SEEDS_POR_BLOCO + 1, SEEDS_POR_BLOCO, ord);
    porBloco.push(r.inadmissivel / r.seeds);
    inadTotal += r.inadmissivel; dezTotal += r.igual10; n += r.seeds;
    p25neg += r.p25neg; p25zero += r.p25zero;
    for (const [k, v] of r.argmaxHist) hist.set(k, (hist.get(k) || 0) + v);
    for (const x of r.q10) q10.push(x);
  }
  return {
    amplitude, modelo, n,
    fracaoInadmissivel: inadTotal / n,
    fracaoArgmax10: dezTotal / n,
    blocos: estat(porBloco), porBloco,
    p25neg, p25zero, hist, q10: estat(q10),
  };
}

// Ground truth de nivel 3: reproduz a saida integral de COD-T-114 e compara com MED-T-114.
function saidaNaoPerturbada(cadeias) {
  const out = [];
  out.push("# T-114 — saida bruta de medir-c2-selecao.js");
  out.push("");
  out.push(`cadeia congelada: 1296 linhas, 57505 B, ${cadeias.length} tarefas, sha256 ${SHA_CADEIA} (CONFERIDO contra o valor das Instrucoes)`);
  out.push("");
  verificarGroundTruth(cadeias, out);
  const colisoes = [];
  for (const gr of GRADES) for (const t of gr.instantes) if (DEFINIDOR.has(t)) colisoes.push(`${gr.nome}:${t}`);
  out.push("## 1. Conferencia das grades contra o conjunto definidor");
  out.push("");
  out.push(`grades: ${GRADES.length} | G1 ${G1.length} | G2 ${G2.length} | G3 ${G3.length} | S1..S${S.length} de 5 cada`);
  out.push(`instantes definidores testados (grade primaria + secundaria): ${DEFINIDOR.size}`);
  out.push(`colisoes: ${colisoes.length ? colisoes.join(", ") : "NENHUMA"}`);
  out.push(`G2 contido em G3: ${G2.every((t) => G3.includes(t)) ? "SIM (declarado nas Instrucoes)" : "NAO"}`);
  out.push("");
  const SEEDS = 200;
  out.push("## 2. Por grade");
  out.push("");
  const medidas = new Map();
  for (const gr of GRADES) {
    const g = medirGrade(cadeias, gr.instantes);
    medidas.set(gr.nome, g);
    const theta = n1(g, SEEDS);
    const iArg = GRADE_W.indexOf(g.argmax);
    const iCorte = g.corte === null ? -1 : GRADE_W.indexOf(g.corte);
    out.push(`### ${gr.nome} — ${gr.instantes.length} instantes: ${gr.instantes[0]} .. ${gr.instantes.at(-1)}`);
    out.push("");
    out.push(`gargalo por instante: ${g.gargalos.join(" / ")}`);
    out.push("");
    out.push("| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |");
    out.push("|--:|---|---|--:|--:|:-:|:-:|--:|--:|");
    for (const w of GRADE_W) {
      const p = g.porW[w];
      const marca = w === 0.5 ? " *" : "";
      const vac = p.vacuo && p.c2 ? " [vacuo]" : "";
      out.push(`| ${w}${marca} | ${p.n.join("/")} | ${p.s.map((x) => (x === null ? "—" : x)).join("/")} | ${p.m} | ${p.covMediana === null ? "—" : p.covMediana.toFixed(3)} | ${p.c2 ? "ok" : "reprova"}${vac} | ${p.guarda ? "ok" : "reprova"} | ${p.Q === null ? "—" : (Number.isFinite(p.Q) ? p.Q.toFixed(2) : "INF")} | ${p.A === null ? "—" : p.A} |`);
    }
    out.push("");
    out.push(`ordem de Q (desc, empate: W menor): ${g.ordem.join(" > ")}`);
    out.push(`argmax = ${g.argmax} (indice ${iArg + 1}/7) | segundo = ${g.segundo} | corte de C2 = ${g.corte === null ? "NENHUM (degenerada)" : `${g.corte} (indice ${iCorte + 1}/7)`}`);
    out.push(`argmax admissivel por C2 (a): ${g.argmax === null ? "—" : (g.porW[g.argmax].c2 ? "SIM" : "NAO")} | segundo admissivel: ${g.segundo === null ? "—" : (g.porW[g.segundo].c2 ? "SIM" : "NAO")}`);
    out.push(`argmax admissivel por C2+guarda (b): ${g.argmax === null ? "—" : ((g.porW[g.argmax].c2 && g.porW[g.argmax].guarda) ? "SIM" : "NAO")}`);
    out.push(`N0 — admissivel e prefixo: ${g.prefixo ? "SIM" : "NAO"} | cobertura monotona em W por instante: ${g.monoInstante ? "SIM" : "NAO"} | na mediana: ${g.monoMediana ? "SIM" : "NAO"} | corte a direita do argmax: ${iCorte >= iArg ? "SIM" : "NAO"}`);
    out.push(`N1 — theta (${SEEDS} seeds) = ${theta.toFixed(3)}`);
    out.push("");
  }
  return { linhas: out, medidas };
}
/* ------------------------- fim do bloco verbatim (2) ------------------------- */

/* ------------------------------ NOVO em T-117 --------------------------- */
const ESCADA_T117 = [20, 40, 80, 160, 320, 640, 1280];  // a de T-117, razao 2 — so referencia
// A escada DESTA tarefa: razao raiz de 2 entre 40 e 160 h. FECHADA em 5 degraus.
// 40 * 2**(k/2) e nao 40 * Math.SQRT2**k: a segunda devolve 80.00000000000001 em k=2 e
// 160.00000000000003 em k=4, e quebraria a igualdade EXATA do ground truth de nivel 5.
const ESCADA = [0, 1, 2, 3, 4].map((k) => 40 * 2 ** (k / 2));
const HERDADOS = new Map([[40, "0.4005"], [80, "0.2025"], [160, "0.2090"]]);
const MIN_PUBLICADO = 0.2025;      // RES-T-117 secao 3, o minimo da escada de razao 2
const INCERTEZA_SEED = 0.0178;     // RES-T-117 secao 4.3 / OP-499, maior |delta| entre conjuntos
const ERRO_BINOMIAL = 0.0079;      // 4.000 sorteios em p = 0,5
const ESCADA_T115 = AMPLITUDES;                      // os nove degraus ja publicados
const QUANTUM = 0.1;                                 // horas() = Math.round(ms/HORA*10)/10
const DESLOC_CSEED = 4000;                           // C-seed usa as seeds 4001..8000
const BISSECCOES = 4;                                // refinamento geometrico, fechado
const LIMIAR = 0.5;

const NOMES_VERBATIM_115 = [
  "perturbar", "fracao", "estat", "medirBlocos", "carregarCadeiaCongelada", "saidaNaoPerturbada",
];
// Copiadas verbatim mas NAO auditaveis pelo extrator: escalares de uma linha (o extrator nunca
// ve abertura e corre ate o fim do arquivo) e declaracoes com parentese dentro de literal de
// string (o contador de balanceamento nao sabe distinguir codigo de texto). O programa MEDE o
// que o extrator devolve para cada uma, em vez de afirmar que sao verbatim.
const NOMES_NAO_AUDITAVEIS = [
  "SEEDS_POR_BLOCO", "BLOCOS", "AMPLITUDES", "AMPL_GOVERNANTE", "AMPL_SAT",
  "extrairDeclaracao", "conferirVerbatim", "NOMES_VERBATIM",
];

function conferirVerbatim115(out) {
  const deles = fs.readFileSync(COD_T115, "utf8");
  const shaDeles = crypto.createHash("sha256").update(deles).digest("hex");
  const meu = fs.readFileSync(__filename, "utf8");
  out.push("## 1b. VERBATIMIDADE — contra COD-T-115, a segunda fonte");
  out.push("");
  out.push(`COD-T-115: ${Buffer.byteLength(deles)} B, sha256 ${shaDeles} (esperado ${SHA_COD115}: ${shaDeles === SHA_COD115 ? "CONFERE" : "DIVERGE"})`);
  out.push("");
  let iguais = 0; const diferentes = [];
  for (const nome of NOMES_VERBATIM_115) {
    const a = extrairDeclaracao(deles, nome);
    const b = extrairDeclaracao(meu, nome);
    if (a !== null && b !== null && a === b) iguais += 1;
    else diferentes.push(`${nome} (${a === null ? "ausente na fonte" : b === null ? "ausente na copia" : `difere: ${a.length} B x ${b.length} B`})`);
  }
  out.push(`declaracoes conferidas: ${NOMES_VERBATIM_115.length} | identicas byte a byte: ${iguais} | diferentes: ${diferentes.length}`);
  if (diferentes.length) { out.push(""); for (const d of diferentes) out.push(`- ${d}`); }
  out.push("");
  out.push("Copiadas verbatim e NAO auditaveis pelo extrator — o que ele devolve, medido:");
  for (const nome of NOMES_NAO_AUDITAVEIS) {
    const a = extrairDeclaracao(deles, nome);
    const b = extrairDeclaracao(meu, nome);
    const la = a === null ? "null" : `${a.length} B`;
    const lb = b === null ? "null" : `${b.length} B`;
    out.push(`  ${nome}: fonte ${la} | copia ${lb} | iguais: ${a === b ? "sim" : "nao (o extrator nao fecha a declaracao — ver comentario no codigo)"}`);
  }
  out.push("");
  return shaDeles === SHA_COD115 && diferentes.length === 0;
}

// Identica a medirBlocos, exceto pelo deslocamento da seed inicial. Com desloc = 0 ela TEM de
// devolver exatamente o que medirBlocos devolve, e o programa confere isso (secao 7).
function medirBlocosDesloc(grade, amplitude, modelo, desloc, ord = ordenar) {
  const porBloco = [];
  let inadTotal = 0, dezTotal = 0, p25neg = 0, p25zero = 0, n = 0;
  const hist = new Map();
  for (let b = 1; b <= BLOCOS; b += 1) {
    const r = fracao(grade, amplitude, modelo, desloc + (b - 1) * SEEDS_POR_BLOCO + 1, SEEDS_POR_BLOCO, ord);
    porBloco.push(r.inadmissivel / r.seeds);
    inadTotal += r.inadmissivel; dezTotal += r.igual10; n += r.seeds;
    p25neg += r.p25neg; p25zero += r.p25zero;
    for (const [k, v] of r.argmaxHist) hist.set(k, (hist.get(k) || 0) + v);
  }
  return {
    amplitude, modelo, n, desloc,
    fracaoInadmissivel: inadTotal / n,
    fracaoArgmax10: dezTotal / n,
    blocos: estat(porBloco), p25neg, p25zero, hist,
  };
}

// LIMITE DE ARITMETICA DE INTERVALO (RC-T-115 achado 1, reimplementado aqui).
// Sob perturbacao de amplitude A, cada s(W,t) nao nulo vive em [s-A, s+A]. Como quantil7 e
// monotono nao decrescente em cada valor da amostra:
//   P25 minimo possivel = P25(s) - A     P25 maximo possivel = P25(s) + A
//   P75 minimo possivel = P75(s) - A     P75 maximo possivel = P75(s) + A
// Logo, para Q = P75/P25 com o denominador ainda positivo:
//   Q minimo possivel = (P75 - A) / (P25 + A)
//   Q maximo possivel = (P75 + A) / (P25 - A), e +Infinity se P25 - A <= 0.
// Nao e cota de amostragem: e cota sobre TODAS as realizacoes possiveis do ruido.
function limiteIntervalo(porW, A) {
  const lim = {};
  for (const w of GRADE_W) {
    const p = porW[w];
    if (p.p25 === null || p.p75 === null) { lim[w] = { qMin: null, qMax: null }; continue; }
    const denMin = p.p25 - A;
    const qMin = (p.p75 - A) / (p.p25 + A);
    const qMax = denMin > 0 ? (p.p75 + A) / denMin : Infinity;
    lim[w] = { qMin, qMax, p25: p.p25, p75: p.p75 };
  }
  return lim;
}

// O argmax nao perturbado esta FORCADO em amplitude A se o Q minimo possivel dele exceder o Q
// maximo possivel de todo rival. Devolve tambem qual e o melhor rival, para bater com a tabela
// do achado 1 de RC-T-115.
function guardiaForcado(grade, A) {
  const alvo = grade.argmax;
  const lim = limiteIntervalo(grade.porW, A);
  let melhorRival = null; let qMaxRival = -Infinity;
  for (const w of GRADE_W) {
    if (w === alvo || lim[w].qMax === null) continue;
    if (lim[w].qMax > qMaxRival) { qMaxRival = lim[w].qMax; melhorRival = w; }
  }
  return { alvo, qMinAlvo: lim[alvo].qMin, melhorRival, qMaxRival, forcado: lim[alvo].qMin > qMaxRival };
}

// Diagnostico por W: quantas das `seeds` seeds poem cada W em cada um dos quatro regimes de
// calcularQ deduzidos na secao 1.4 do pre-registro. Usa exatamente as mesmas seeds da escada.
function diagnosticoPorW(grade, amplitude, modelo, desloc = 0) {
  const { instantes, porW } = grade;
  const reg = {};
  for (const w of GRADE_W) reg[w] = { pos: 0, meio: 0, neg: 0, zero: 0, nulo: 0 };
  const total = BLOCOS * SEEDS_POR_BLOCO;
  for (let k = 0; k < total; k += 1) {
    const rnd = mulberry32(desloc + k + 1);
    const M = perturbar(porW, instantes.length, amplitude, modelo, rnd);
    for (let i = 0; i < GRADE_W.length; i += 1) {
      const w = GRADE_W[i];
      const q = calcularQ(M.map((linha) => linha[i]));
      if (q.p25 === null) reg[w].nulo += 1;
      else if (q.p25 === 0) reg[w].zero += 1;
      else if (q.p25 > 0) reg[w].pos += 1;
      else if (q.p75 < 0) reg[w].meio += 1;   // p25 < p75 < 0  =>  Q em (0; 1]
      else reg[w].neg += 1;                    // p25 < 0 <= p75 =>  Q <= 0
    }
  }
  return { reg, total };
}

// Refinamento geometrico fechado: BISSECCOES passos dentro de [lo, hi].
function refinar(grade, lo, hi, modelo) {
  const passos = [];
  let a = lo, b = hi;
  for (let k = 1; k <= BISSECCOES; k += 1) {
    const meio = Math.sqrt(a * b);
    const r = medirBlocos(grade, meio, modelo);
    const abaixo = r.fracaoInadmissivel < LIMIAR;
    passos.push({ k, a, b, meio, f: r.fracaoInadmissivel, f10: r.fracaoArgmax10, abaixo, p25neg: r.p25neg });
    if (abaixo) b = meio; else a = meio;
  }
  return { passos, lo: a, hi: b };
}

// Le da saida bruta congelada de T-115 os numeros que o ground truth de nivel 5 tem de bater.
function lerMedicaoT115() {
  const bruto = fs.readFileSync(MED_T115, "utf8");
  const sha = crypto.createHash("sha256").update(bruto).digest("hex");
  const escada = new Map();
  for (const l of bruto.split("\n")) {
    const m = l.match(/^\| (0\.05|0\.1|0\.2|0\.5|1|2|5|10|20) \| [\d.]+ \| ([\d.]+) \| ([\d.]+) \| ([\d.]+) \| ([\d.]+) \| (\d+) \|$/);
    if (m) escada.set(Number(m[1]), { f19: m[2], f19_10: m[3], f20: m[4], f20_10: m[5], p25neg19: Number(m[6]) });
  }
  const csat = new Map();
  for (const l of bruto.split("\n")) {
    const m = l.match(/^(S19|S20) amplitude 1000 h: inadmissivel ([\d.]+) .* \| argmax==10d ([\d.]+) \| P25<0 em (\d+) de (\d+) celulas-seed \| P25=0 em (\d+)/);
    if (m) csat.set(m[1], { f: m[2], f10: m[3], p25neg: Number(m[4]), den: Number(m[5]), p25zero: Number(m[6]) });
  }
  const czero = new Map();
  for (const l of bruto.split("\n")) {
    const m = l.match(/^(S19|S20) (M1|M2) amplitude 0: inadmissivel ([\d.]+) \| argmax==10d ([\d.]+) \| n = (\d+)/);
    if (m) czero.set(`${m[1]}:${m[2]}`, { f: m[3], f10: m[4], n: Number(m[5]) });
  }
  return { sha, bytes: Buffer.byteLength(bruto), escada, csat, czero };
}

/* ------------------------------ NOVO em T-121 ---------------------------- */

// As declaracoes que ESTE arquivo copia verbatim de COD-T-117 (e nao de T-114/T-115).
const NOMES_VERBATIM_117 = [
  "limiteIntervalo", "guardiaForcado", "diagnosticoPorW", "refinar", "lerMedicaoT115",
  "conferirVerbatim115", "medirGrade", "saidaNaoPerturbada", "verificarGroundTruth",
];
// As declaracoes que T-121 MODIFICA de proposito. O programa mostra o tamanho das duas versoes
// e as linhas que diferem, em vez de afirmar que a mudanca e pequena.
const NOMES_MODIFICADOS = ["fracao", "medirBlocos", "medirBlocosDesloc"];
// Quantas linhas cada modificada PODE diferir. Pre-registrado: a assinatura e a chamada.
const LINHAS_DIFF_ESPERADAS = 2;

// `extrairDeclaracao` (herdada verbatim de COD-T-115) fecha a declaracao quando chaves,
// parenteses E colchetes voltam a zero. Isso a impede de fechar qualquer declaracao que tenha
// parentese ou colchete solto dentro de comentario ou de literal de string — e `diagnosticoPorW`
// tem exatamente isso, no comentario `// p25 < p75 < 0  =>  Q em (0; 1]`, que abre um parentese
// e fecha um colchete. Quando isso acontece o extrator corre ate o fim do arquivo e devolve
// milhares de bytes, que e o que a fonte e a copia exibem com tamanhos diferentes.
// Esta funcao e o extrator de recurso: conta SO chaves. Nao substitui o herdado (que continua
// verbatim e continua sendo o usado nas secoes 1 e 1b); e usada apenas onde aquele nao fecha,
// e o programa DIZ onde a usou em vez de trocar em silencio.
function extrairPorChaves(fonte, nome) {
  const padroes = [
    new RegExp(`^function ${nome}\\(`, "m"),
    new RegExp(`^const ${nome} = `, "m"),
    new RegExp(`^const ${nome} =$`, "m"),
  ];
  let inicio = -1;
  for (const p of padroes) { const m = fonte.match(p); if (m) { inicio = m.index; break; } }
  if (inicio < 0) return null;
  let ch = 0, i = inicio, viu = false;
  for (; i < fonte.length; i += 1) {
    const c = fonte[i];
    if (c === "{") { ch += 1; viu = true; }
    else if (c === "}") ch -= 1;
    else if (c === "\n" && viu && ch === 0) break;
  }
  return fonte.slice(inicio, i);
}

// Um extrator "fechou" se o que devolveu nao corre ate o fim do arquivo. Limiar generoso:
// nenhuma declaracao copiada passa de 3.000 B.
const fechou = (t) => t !== null && t.length <= 3000;

function linhasQueDiferem(a, b) {
  const la = a.split("\n"), lb = b.split("\n");
  const out = [];
  for (let i = 0; i < Math.max(la.length, lb.length); i += 1) {
    if (la[i] !== lb[i]) out.push({ i: i + 1, fonte: la[i] ?? null, copia: lb[i] ?? null });
  }
  return out;
}

function conferirVerbatim117(out) {
  const deles = fs.readFileSync(COD_T117, "utf8");
  const shaDeles = crypto.createHash("sha256").update(deles).digest("hex");
  const meu = fs.readFileSync(__filename, "utf8");
  out.push("## 1c. VERBATIMIDADE — contra COD-T-117, a fonte de onde ESTE programa foi copiado");
  out.push("");
  out.push(`COD-T-117: ${Buffer.byteLength(deles)} B, sha256 ${shaDeles} (esperado ${SHA_COD117}: ${shaDeles === SHA_COD117 ? "CONFERE" : "DIVERGE"})`);
  out.push("");
  let iguais = 0; const diferentes = []; const porChaves = [];
  for (const nome of NOMES_VERBATIM_117) {
    let a = extrairDeclaracao(deles, nome);
    let b = extrairDeclaracao(meu, nome);
    if (!fechou(a) || !fechou(b)) {
      // O extrator herdado nao fechou esta declaracao (parentese ou colchete solto dentro de
      // comentario). Cai para o extrator de chaves, e DIZ que caiu.
      a = extrairPorChaves(deles, nome);
      b = extrairPorChaves(meu, nome);
      porChaves.push(nome);
    }
    if (a !== null && b !== null && a === b) iguais += 1;
    else diferentes.push(`${nome} (${a === null ? "ausente na fonte" : b === null ? "ausente na copia" : `difere: ${a.length} B x ${b.length} B`})`);
  }
  out.push(`declaracoes que devem ser identicas: ${NOMES_VERBATIM_117.length} | identicas byte a byte: ${iguais} | diferentes: ${diferentes.length}`);
  if (porChaves.length) {
    out.push(`conferidas pelo extrator de CHAVES porque o herdado nao fecha nelas: ${porChaves.join(", ")}`);
    out.push("(causa: parentese ou colchete solto dentro de comentario — ver comentario de extrairPorChaves)");
  }
  if (diferentes.length) { out.push(""); for (const d of diferentes) out.push(`- ${d}`); }
  out.push("");
  out.push("Declaracoes MODIFICADAS de proposito — o diff, linha a linha, medido e nao descrito:");
  out.push("");
  let modOk = true;
  for (const nome of NOMES_MODIFICADOS) {
    const a = extrairDeclaracao(deles, nome);
    const b = extrairDeclaracao(meu, nome);
    if (a === null || b === null) { modOk = false; out.push(`  ${nome}: NAO EXTRAIDA (fonte ${a === null ? "null" : "ok"}, copia ${b === null ? "null" : "ok"})`); continue; }
    const d = linhasQueDiferem(a, b);
    out.push(`  ${nome}: fonte ${a.length} B, copia ${b.length} B, linhas diferentes: ${d.length}`);
    for (const x of d) {
      out.push(`    L${x.i} fonte: ${JSON.stringify(x.fonte)}`);
      out.push(`    L${x.i} copia: ${JSON.stringify(x.copia)}`);
    }
    if (d.length !== LINHAS_DIFF_ESPERADAS) modOk = false;
  }
  out.push("");
  out.push('`ordenar` NAO esta nesta lista: ela nao foi tocada, e a secao 1 ja a confere byte a byte');
  out.push("contra COD-T-114. `ordenarV2` e declaracao NOVA e nao tem contraparte para conferir.");
  out.push("");
  return shaDeles === SHA_COD117 && diferentes.length === 0 && modOk;
}

// A secao 1b usa `conferirVerbatim115`, que e HERDADA VERBATIM e por isso nao sabe que esta
// tarefa modifica `fracao` e `medirBlocos` de proposito: ela as reporta como "diferentes" e
// devolve `false`. Isso esta certo do ponto de vista dela e seria ERRADO ler como defeito.
// Esta funcao concilia: recomputa a mesma comparacao e exige que o conjunto de declaracoes
// diferentes seja EXATAMENTE o conjunto declarado como modificado. Uma divergencia a mais, ou
// a menos, reprova.
function conciliarVerbatim115(out) {
  const deles = fs.readFileSync(COD_T115, "utf8");
  const meu = fs.readFileSync(__filename, "utf8");
  const diferentes = [];
  for (const nome of NOMES_VERBATIM_115) {
    let a = extrairDeclaracao(deles, nome);
    let b = extrairDeclaracao(meu, nome);
    if (!fechou(a) || !fechou(b)) { a = extrairPorChaves(deles, nome); b = extrairPorChaves(meu, nome); }
    if (!(a !== null && b !== null && a === b)) diferentes.push(nome);
  }
  const esperado = NOMES_MODIFICADOS.filter((n) => NOMES_VERBATIM_115.includes(n));
  const ok = JSON.stringify([...diferentes].sort()) === JSON.stringify([...esperado].sort());
  out.push("## 1d. CONCILIACAO — a secao 1b devolve `false`, e por que isso NAO e defeito");
  out.push("");
  out.push("`conferirVerbatim115` e herdada verbatim e nao sabe que esta tarefa modifica declaracoes");
  out.push("de proposito. Ela acusa toda diferenca, e esta certa em acusar. O que esta conciliacao");
  out.push("exige e que o conjunto acusado seja EXATAMENTE o conjunto declarado — nem mais, nem menos.");
  out.push("");
  out.push(`declaracoes de COD-T-115 que diferem: ${diferentes.length ? diferentes.join(", ") : "nenhuma"}`);
  out.push(`declaracoes declaradas como modificadas nesta lista: ${esperado.join(", ")}`);
  out.push(`conjuntos identicos: ${ok ? "SIM — a copia esta integra e a unica mudanca e a declarada" : "NAO — HA divergencia nao declarada"}`);
  out.push("");
  return ok;
}

// Ground truth de nivel 5b: os tres degraus que a escada de T-121 compartilha com a de T-117.
// Le da saida bruta congelada de T-117, e nao da tabela da entrega (OP-483).
function lerMedicaoT117() {
  const bruto = fs.readFileSync(MED_T117, "utf8");
  const sha = crypto.createHash("sha256").update(bruto).digest("hex");
  const escada = new Map();
  for (const l of bruto.split("\n")) {
    const m = l.match(/^\| (\d+) \| \d+ \| ([\d.]+) \| ([\d.]+) \| ([\d.]+) \| ([\d.]+) \| ([\d.]+) \| ([\d.]+) \| ([\d.]+) \| (\d+) \| (\d+) \| (sim|nao) \|$/);
    if (m) {
      escada.set(Number(m[1]), {
        f19: m[2], sigma: m[3], min: m[4], max: m[5], f19_10: m[6],
        f20: m[7], f20_10: m[8], p25neg19: Number(m[9]), p25zero19: Number(m[10]), forcado: m[11],
      });
    }
  }
  const cseed = new Map();
  for (const l of bruto.split("\n")) {
    const m = l.match(/^\| (\d+) \| ([\d.]+) \| ([\d.]+) \| ([+-][\d.]+) \| (sim|nao) \|$/);
    if (m) cseed.set(Number(m[1]), { principal: m[2], disjunto: m[3], delta: m[4] });
  }
  return { sha, bytes: Buffer.byteLength(bruto), escada, cseed };
}

const fmt = (x, n = 4) => (x === null || x === undefined ? "—" : Number(x).toFixed(n));
const hA = (A) => (Number.isInteger(A) ? String(A) : A.toFixed(3));

/* --------------------------------- main --------------------------------- */
function main() {
  const rel = [];
  const t0 = Date.now();
  const { cadeias, sha, bytes, linhas } = carregarCadeiaCongelada();
  rel.push("# T-121 — saida bruta de localizar-minimo.js");
  rel.push("");
  rel.push(`cadeia congelada: ${linhas} linhas, ${bytes} B, ${cadeias.length} tarefas, sha256 ${sha} (CONFERIDO)`);
  rel.push("");

  const verbatimOk = conferirVerbatim(rel);
  const verbatim115Ok = conferirVerbatim115(rel);
  const verbatim117Ok = conferirVerbatim117(rel);
  const concilia115Ok = conciliarVerbatim115(rel);

  // ---------- ground truth nivel 4a: linha a linha contra MED-T-114 ----------
  const { linhas: reproduzido, medidas } = saidaNaoPerturbada(cadeias);
  const medicao = fs.readFileSync(MEDICAO_TXT, "utf8");
  const shaMed = crypto.createHash("sha256").update(medicao).digest("hex");
  const esperadas = medicao.replace(/\n$/, "").split("\n");
  const fim = esperadas.indexOf("## 3. Sintese");
  const alvo = fim >= 0 ? esperadas.slice(0, fim) : esperadas;
  const meu = reproduzido.slice();
  while (meu.length && meu[meu.length - 1] === "") meu.pop();
  const alvoT = alvo.slice(); while (alvoT.length && alvoT[alvoT.length - 1] === "") alvoT.pop();
  const divergentes = [];
  const maxL = Math.max(meu.length, alvoT.length);
  for (let i = 0; i < maxL; i += 1) {
    if (meu[i] !== alvoT[i]) divergentes.push(`linha ${i + 1}: obtido ${JSON.stringify(meu[i] ?? null)} | publicado ${JSON.stringify(alvoT[i] ?? null)}`);
  }
  rel.push("## 2. GROUND TRUTH NIVEL 4a — igualdade linha a linha contra MED-T-114");
  rel.push("");
  rel.push(`MED-T-114: ${Buffer.byteLength(medicao)} B, sha256 ${shaMed} (esperado ${SHA_MEDICAO}: ${shaMed === SHA_MEDICAO ? "CONFERE" : "DIVERGE"})`);
  rel.push(`linhas comparadas: ${maxL} | linhas divergentes: ${divergentes.length}`);
  if (divergentes.length) { rel.push(""); for (const d of divergentes.slice(0, 60)) rel.push(`- ${d}`); }
  rel.push("");
  const gt4aOk = divergentes.length === 0;

  // ---------- ground truth nivel 4b ----------
  const ALVO = ["S19", "S20"];
  const GT2 = {
    S19: { argmax: 10, segundo: 7, corte: 5, Q: [1.82, 1.52, 1.50, 1.16, 1.12, 1.07, 1.07], cov10: 0.688, cov7: 0.504 },
    S20: { argmax: 10, segundo: 7, corte: 5, Q: [1.40, 1.32, 1.31, 1.12, 1.06, 1.06, 1.00], cov10: 0.688, cov7: 0.542 },
  };
  rel.push("## 3. GROUND TRUTH NIVEL 4b — S19 e S20 contra RES-T-114 secao 3.2");
  rel.push("");
  let gt4bOk = true;
  for (const nome of ALVO) {
    const g = medidas.get(nome);
    const e = GT2[nome];
    const qOrd = g.ordem.map((w) => Number(g.porW[w].Q.toFixed(2)));
    const bate = g.argmax === e.argmax && g.segundo === e.segundo && g.corte === e.corte
      && JSON.stringify(qOrd) === JSON.stringify(e.Q)
      && Number(g.porW[10].covMediana.toFixed(3)) === e.cov10
      && Number(g.porW[7].covMediana.toFixed(3)) === e.cov7;
    if (!bate) gt4bOk = false;
    rel.push(`${nome}: argmax ${g.argmax} (esp. ${e.argmax}) | segundo ${g.segundo} | corte ${g.corte} | Q em ordem ${qOrd.map((x) => x.toFixed(2)).join(" / ")} => ${bate ? "BATE" : "DIVERGE"}`);
  }
  rel.push("");
  rel.push("Quantis nao perturbados de S19, que alimentam o limite de intervalo da secao 8:");
  rel.push("  S19: " + GRADE_W.map((w) => `W=${w} m=${medidas.get("S19").porW[w].m} P25=${medidas.get("S19").porW[w].p25} P75=${medidas.get("S19").porW[w].p75}`).join(" | "));
  rel.push("");

  // ---------- ground truth nivel 5a: a escada de T-115 ----------
  const pub = lerMedicaoT115();
  rel.push("## 4. GROUND TRUTH NIVEL 5a — a escada, C-zero e C-sat publicados em MED-T-115");
  rel.push("");
  rel.push(`MED-T-115: ${pub.bytes} B, sha256 ${pub.sha} (esperado ${SHA_MED115}: ${pub.sha === SHA_MED115 ? "CONFERE" : "DIVERGE"})`);
  rel.push(`degraus lidos: ${pub.escada.size} | C-zero: ${pub.czero.size} | C-sat: ${pub.csat.size}`);
  rel.push("");
  rel.push("| A (h) | S19 obtida/publicada | S19 argmax10 | S20 | S20 argmax10 | S19 P25<0 | bate |");
  rel.push("|--:|---|---|---|---|---|:-:|");
  let gt5aOk = pub.sha === SHA_MED115 && pub.escada.size === 9;
  for (const A of ESCADA_T115) {
    const e = pub.escada.get(A);
    const r19 = medirBlocos(medidas.get("S19"), A, "M1");
    const r20 = medirBlocos(medidas.get("S20"), A, "M1");
    const o = {
      f19: r19.fracaoInadmissivel.toFixed(4), f19_10: r19.fracaoArgmax10.toFixed(4),
      f20: r20.fracaoInadmissivel.toFixed(4), f20_10: r20.fracaoArgmax10.toFixed(4),
      p25neg19: r19.p25neg,
    };
    const bate = e && o.f19 === e.f19 && o.f19_10 === e.f19_10 && o.f20 === e.f20
      && o.f20_10 === e.f20_10 && o.p25neg19 === e.p25neg19;
    if (!bate) gt5aOk = false;
    rel.push(`| ${A} | ${o.f19}/${e ? e.f19 : "—"} | ${o.f19_10}/${e ? e.f19_10 : "—"} | ${o.f20}/${e ? e.f20 : "—"} | ${o.f20_10}/${e ? e.f20_10 : "—"} | ${o.p25neg19}/${e ? e.p25neg19 : "—"} | ${bate ? "SIM" : "NAO"} |`);
  }
  rel.push("");

  // C-zero e C-sat
  rel.push("C-zero (amplitude 0) e C-sat (amplitude 1.000 h), contra MED-T-115:");
  let controlesOk = true;
  for (const nome of ALVO) {
    for (const modelo of ["M1", "M2"]) {
      const e = pub.czero.get(`${nome}:${modelo}`);
      const r = medirBlocos(medidas.get(nome), 0, modelo);
      const bate = e && r.fracaoInadmissivel.toFixed(6) === e.f && r.fracaoArgmax10.toFixed(6) === e.f10 && r.n === e.n;
      if (!bate) controlesOk = false;
      rel.push(`  C-zero ${nome} ${modelo}: inadmissivel ${r.fracaoInadmissivel.toFixed(6)}/${e ? e.f : "—"} | argmax==10d ${r.fracaoArgmax10.toFixed(6)}/${e ? e.f10 : "—"} | n ${r.n} => ${bate ? "BATE" : "DIVERGE"}`);
    }
  }
  for (const nome of ALVO) {
    const e = pub.csat.get(nome);
    const r = medirBlocos(medidas.get(nome), AMPL_SAT, "M1");
    const bate = e && r.fracaoInadmissivel.toFixed(4) === e.f && r.fracaoArgmax10.toFixed(4) === e.f10 && r.p25neg === e.p25neg && r.p25zero === e.p25zero;
    if (!bate) controlesOk = false;
    rel.push(`  C-sat ${nome} 1000 h: inadmissivel ${r.fracaoInadmissivel.toFixed(4)}/${e ? e.f : "—"} | argmax==10d ${r.fracaoArgmax10.toFixed(4)}/${e ? e.f10 : "—"} | P25<0 ${r.p25neg}/${e ? e.p25neg : "—"} | P25=0 ${r.p25zero}/${e ? e.p25zero : "—"} => ${bate ? "BATE" : "DIVERGE"}`);
  }
  rel.push("");

  // ---------- ground truth nivel 5b: os TRES degraus herdados de T-117 ----------
  const pub7 = lerMedicaoT117();
  rel.push("## 5. GROUND TRUTH NIVEL 5b — os tres degraus que T-121 compartilha com a escada de T-117");
  rel.push("");
  rel.push(`MED-T-117: ${pub7.bytes} B, sha256 ${pub7.sha} (esperado ${SHA_MED117}: ${pub7.sha === SHA_MED117 ? "CONFERE" : "DIVERGE"})`);
  rel.push(`degraus lidos da escada de razao 2: ${pub7.escada.size} | linhas de C-seed lidas: ${pub7.cseed.size}`);
  rel.push("");
  rel.push("Este e o teste mais forte desta execucao: k = 0, 2, 4 da escada de razao raiz de 2 SAO");
  rel.push("40, 80 e 160 h exatos, com as mesmas seeds, o mesmo M1 e o mesmo instrumento. Divergir");
  rel.push("aqui e defeito da copia e invalida tudo (papel, secao 3).");
  rel.push("");
  rel.push("| k | A (h) | igual ao inteiro? | f19 (V0) obtida | publicada em MED-T-117 | bate |");
  rel.push("|--:|--:|:-:|---|---|:-:|");
  const escadaV0 = ESCADA.map((A) => medirBlocos(medidas.get("S19"), A, "M1", ordenar));
  let gt5bOk = pub7.sha === SHA_MED117 && pub7.escada.size === 7;
  ESCADA.forEach((A, k) => {
    const herdado = HERDADOS.get(A);
    if (!herdado) return;
    const exato = Number.isInteger(A);
    const obt = escadaV0[k].fracaoInadmissivel.toFixed(4);
    const e = pub7.escada.get(A);
    const bate = exato && e && obt === herdado && obt === e.f19;
    if (!bate) gt5bOk = false;
    rel.push(`| ${k} | ${hA(A)} | ${exato ? "SIM" : "NAO"} | ${obt} | ${e ? e.f19 : "—"} | ${bate ? "SIM" : "NAO"} |`);
  });
  rel.push("");
  rel.push(`os dois degraus NOVOS (k = 1 e k = 3) nao tem contraparte publicada: ${hA(ESCADA[1])} h e ${hA(ESCADA[3])} h`);
  rel.push("");

  // ---------- a escada de T-121, nas duas ordenacoes ----------
  const escadaV2 = ESCADA.map((A) => medirBlocos(medidas.get("S19"), A, "M1", ordenarV2));
  rel.push("## 6. A ESCADA DE T-121 — cinco degraus, razao raiz de 2, M1, 4.000 seeds, nas DUAS ordenacoes");
  rel.push("");
  rel.push("20 blocos de 200 seeds; bloco b usa (b-1)*200+1 .. b*200. Conjunto IDENTICO em todos os");
  rel.push("degraus e nas duas ordenacoes (numeros aleatorios comuns).");
  rel.push("V0 = ordenar congelado. V2 = descarte de Q <= 0 (o regime P25<0<=P75).");
  rel.push("");
  rel.push("| k | A (h) | x quantum | f19 V0 | sigma bloco V0 | min | max | f19 V2 | delta V2-V0 | argmax==10d V0 | P25<0 /28000 | P25=0 |");
  rel.push("|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|");
  ESCADA.forEach((A, k) => {
    const a = escadaV0[k], b = escadaV2[k];
    const d = b.fracaoInadmissivel - a.fracaoInadmissivel;
    rel.push(`| ${k} | ${hA(A)} | ${(A / QUANTUM).toFixed(1)} | ${fmt(a.fracaoInadmissivel)} | ${fmt(a.blocos.sigma)} | ${fmt(a.blocos.min, 3)} | ${fmt(a.blocos.max, 3)} | ${fmt(b.fracaoInadmissivel)} | ${d >= 0 ? "+" : ""}${d.toFixed(4)} | ${fmt(a.fracaoArgmax10)} | ${a.p25neg} | ${a.p25zero} |`);
  });
  rel.push("");
  rel.push("refinar() esta presente (herdada verbatim, conferida na secao 1c) e NAO foi chamada:");
  rel.push("a escada esta FECHADA em cinco degraus, e refinar seria acrescentar ponto depois de ver");
  rel.push("numero — exatamente o que T-117 recusou fazer e que criou esta tarefa.");
  rel.push("");

  // ---------- poder da variante ----------
  rel.push("## 7. PODER DA VARIANTE — em quantas seeds V0 e V2 PODEM divergir (OP-118)");
  rel.push("");
  rel.push("V2 so pode mudar o argmax numa seed em que TODOS os sete W caiam em Q <= 0 ou Q === null,");
  rel.push("porque quem tem Q <= 0 ja fica atras de quem tem Q > 0 na ordenacao decrescente. Essa");
  rel.push("contagem e a chave `null` de argmaxHist sob V2, e ela e o PODER do contraste. Onde ela e");
  rel.push("zero, 'o mergulho sobreviveu' nao carrega informacao nenhuma.");
  rel.push("");
  rel.push("| k | A (h) | seeds com argmax nulo sob V2 (poder) | de | f19 V2 (denominador 4.000) | f19 V2 (so argmax definido) | seeds com argmax nulo sob V0 |");
  rel.push("|--:|--:|--:|--:|--:|--:|--:|");
  const poder = [];
  ESCADA.forEach((A, k) => {
    const nulos2 = escadaV2[k].hist.get(null) || 0;
    const nulos0 = escadaV0[k].hist.get(null) || 0;
    poder.push(nulos2);
    const n = escadaV2[k].n;
    const inad2 = escadaV2[k].fracaoInadmissivel * n;
    const alt = n - nulos2 > 0 ? inad2 / (n - nulos2) : null;
    rel.push(`| ${k} | ${hA(A)} | ${nulos2} | ${n} | ${fmt(escadaV2[k].fracaoInadmissivel)} | ${fmt(alt)} | ${nulos0} |`);
  });
  rel.push("");
  rel.push("Os quatro regimes de calcularQ por W e por degrau (S19), mesmas seeds:");
  rel.push("pos = P25>0 (Q>=1) | meio = P25<P75<0 (Q em (0;1]) | neg = P25<0<=P75 (Q<=0, o descartado) | zero = P25==0 | nulo = serie vazia");
  rel.push("");
  ESCADA.forEach((A) => {
    const { reg, total } = diagnosticoPorW(medidas.get("S19"), A, "M1");
    rel.push(`A = ${hA(A)} h (${total} seeds por celula):`);
    for (const w of GRADE_W) {
      const r = reg[w];
      rel.push(`  W=${w}: pos ${r.pos} | meio ${r.meio} | neg ${r.neg} | zero ${r.zero} | nulo ${r.nulo}`);
    }
    const semNeg = GRADE_W.filter((w) => reg[w].neg === 0);
    rel.push(`  W com ZERO seeds no regime neg (tornam o poder impossivel neste degrau): ${semNeg.length ? semNeg.join(", ") : "nenhum"}`);
  });
  rel.push("");

  // ---------- limite de aritmetica de intervalo ----------
  rel.push("## 8. LIMITE DE ARITMETICA DE INTERVALO nos cinco degraus (RC-T-115 achado 1)");
  rel.push("");
  rel.push("Se o argmax nao perturbado estiver FORCADO por aritmetica num degrau, a fracao daquele");
  rel.push("degrau nao carrega evidencia amostral. RES-T-117 secao 2.3 mediu a cota inerte nos sete");
  rel.push("degraus de razao 2; aqui ela e remedida nos cinco desta escada.");
  rel.push("");
  let algumForcado = false;
  ESCADA.forEach((A) => {
    const g = guardiaForcado(medidas.get("S19"), A);
    if (g.forcado) algumForcado = true;
    rel.push(`  A=${hA(A)} h: Qmin(${g.alvo}d) = ${g.qMinAlvo.toFixed(4)} | Qmax(melhor rival, W=${g.melhorRival}) = ${g.qMaxRival === Infinity ? "+Inf" : g.qMaxRival.toFixed(4)} | forcado: ${g.forcado ? "SIM" : "NAO"}`);
  });
  rel.push("");

  // ---------- C-seed nos dois degraus novos ----------
  rel.push("## 9. C-seed — os degraus NOVOS sobre um conjunto de seeds DISJUNTO (4.001..8.000)");
  rel.push("");
  const ident = medirBlocosDesloc(medidas.get("S19"), ESCADA[0], "M1", 0, ordenar);
  const identOk = ident.fracaoInadmissivel.toFixed(6) === escadaV0[0].fracaoInadmissivel.toFixed(6);
  rel.push(`conferencia de identidade (medirBlocosDesloc desloc=0 vs medirBlocos, A=${hA(ESCADA[0])} h): ${identOk ? "IDENTICO" : "DIVERGE"} (${ident.fracaoInadmissivel.toFixed(6)} vs ${escadaV0[0].fracaoInadmissivel.toFixed(6)})`);
  rel.push("");
  rel.push("O criterio de morte compara degraus contra 0,0178, que e a maior divergencia entre");
  rel.push("conjuntos de seeds medida por RES-T-117 secao 4.3 sobre a escada de razao 2. Usar aquele");
  rel.push("desvio nos degraus NOVOS sem o medir seria tomar a incerteza de outro ponto como se fosse");
  rel.push("deste. Aqui os cinco sao remedidos.");
  rel.push("");
  rel.push("| k | A (h) | V0 seeds 1..4000 | V0 seeds 4001..8000 | delta | V2 seeds 4001..8000 | poder V2 no disjunto |");
  rel.push("|--:|--:|--:|--:|--:|--:|--:|");
  const cseed = [];
  ESCADA.forEach((A, k) => {
    const d0 = medirBlocosDesloc(medidas.get("S19"), A, "M1", DESLOC_CSEED, ordenar);
    const d2 = medirBlocosDesloc(medidas.get("S19"), A, "M1", DESLOC_CSEED, ordenarV2);
    const delta = d0.fracaoInadmissivel - escadaV0[k].fracaoInadmissivel;
    cseed.push({ A, k, principal: escadaV0[k].fracaoInadmissivel, disjunto: d0.fracaoInadmissivel, delta, v2: d2.fracaoInadmissivel });
    rel.push(`| ${k} | ${hA(A)} | ${fmt(escadaV0[k].fracaoInadmissivel)} | ${fmt(d0.fracaoInadmissivel)} | ${delta >= 0 ? "+" : ""}${delta.toFixed(4)} | ${fmt(d2.fracaoInadmissivel)} | ${d2.hist.get(null) || 0} |`);
  });
  const maiorDelta = Math.max(...cseed.map((c) => Math.abs(c.delta)));
  rel.push("");
  rel.push(`maior |delta| entre os dois conjuntos, sobre os cinco degraus: ${maiorDelta.toFixed(4)} (erro binomial ~${ERRO_BINOMIAL}; incerteza de conjunto de seeds medida por T-117: ${INCERTEZA_SEED})`);
  const minDisj = cseed.reduce((a, c) => (c.disjunto < a.disjunto ? c : a));
  rel.push(`degrau de minimo no conjunto disjunto: k = ${minDisj.k} (A = ${hA(minDisj.A)} h, f19 = ${fmt(minDisj.disjunto)})`);
  rel.push("");

  // ---------- veredito ----------
  rel.push("## 10. VEREDITO CONTRA O CRITERIO DE MORTE");
  rel.push("");
  rel.push("Regra de leitura fixada no item 7 das Instrucoes do bundle, ANTES de qualquer numero.");
  rel.push("Duas condicoes CONJUNTIVAS: a tarefa falha se as duas valerem.");
  rel.push("");
  const minV0 = escadaV0.reduce((a, r, i) => (r.fracaoInadmissivel < a.f ? { f: r.fracaoInadmissivel, k: i } : a), { f: Infinity, k: -1 });
  const minV2 = escadaV2.reduce((a, r, i) => (r.fracaoInadmissivel < a.f ? { f: r.fracaoInadmissivel, k: i } : a), { f: Infinity, k: -1 });
  const condA = Math.abs(minV2.f - MIN_PUBLICADO) <= INCERTEZA_SEED;
  const piso = MIN_PUBLICADO - INCERTEZA_SEED;
  const abaixo = escadaV0.map((r, i) => ({ i, f: r.fracaoInadmissivel })).filter((x) => x.f < piso);
  const condB = abaixo.length === 0;
  rel.push(`minimo sob V0: k = ${minV0.k} (A = ${hA(ESCADA[minV0.k])} h), f19 = ${fmt(minV0.f)}`);
  rel.push(`minimo sob V2: k = ${minV2.k} (A = ${hA(ESCADA[minV2.k])} h), f19 = ${fmt(minV2.f)}`);
  rel.push("");
  rel.push(`CONDICAO A (literal, governante): |minV2 - ${MIN_PUBLICADO}| = |${fmt(minV2.f)} - ${MIN_PUBLICADO}| = ${Math.abs(minV2.f - MIN_PUBLICADO).toFixed(4)} <= ${INCERTEZA_SEED} ? ${condA ? "SIM — o mergulho SOBREVIVE na variante" : "NAO"}`);
  rel.push(`CONDICAO A (secundaria, contra o minimo da PROPRIA escada sob V0): |${fmt(minV2.f)} - ${fmt(minV0.f)}| = ${Math.abs(minV2.f - minV0.f).toFixed(4)} <= ${INCERTEZA_SEED} ? ${Math.abs(minV2.f - minV0.f) <= INCERTEZA_SEED ? "SIM" : "NAO"}`);
  rel.push(`CONDICAO B (julgada sobre V0): algum degrau com f19 < ${MIN_PUBLICADO} - ${INCERTEZA_SEED} = ${piso.toFixed(4)} ? ${abaixo.length ? `SIM (${abaixo.map((x) => `k=${x.i} f=${x.f.toFixed(4)}`).join(", ")}) — a condicao B NAO vale` : "NAO — a condicao B VALE"}`);
  rel.push(`CONDICAO B (secundaria, sobre V2): ${escadaV2.map((r, i) => (r.fracaoInadmissivel < piso ? `k=${i}` : null)).filter(Boolean).join(", ") || "nenhum degrau abaixo do piso"}`);
  rel.push("");
  const morte = condA && condB;
  rel.push(`CRITERIO DE MORTE: A = ${condA} E B = ${condB} => ${morte ? "DISPARA — a tarefa FALHA no sentido pre-registrado" : "NAO DISPARA"}`);
  rel.push("");
  rel.push(`poder do contraste V0 x V2 por degrau (seeds em que podiam divergir): ${poder.join(", ")}`);
  rel.push(`poder TOTAL sobre os cinco degraus: ${poder.reduce((a, b) => a + b, 0)} de ${5 * escadaV0[0].n} celulas-seed`);
  rel.push("");

  // ---------- sintese ----------
  rel.push("## 11. SINTESE DE VERIFICACAO");
  rel.push("");
  const tudo = [
    ["verbatimidade contra COD-T-114", verbatimOk],
    ["verbatimidade contra COD-T-115 (conciliada: so as modificadas declaradas diferem)", concilia115Ok],
    ["verbatimidade contra COD-T-117 (e o diff das 3 modificadas)", verbatim117Ok],
    ["ground truth 4a (MED-T-114 linha a linha)", gt4aOk],
    ["ground truth 4b (S19/S20 contra RES-T-114 3.2)", gt4bOk],
    ["ground truth 5a (escada de 9 degraus de MED-T-115)", gt5aOk],
    ["ground truth 5b (os 3 degraus herdados de MED-T-117)", gt5bOk],
    ["C-zero e C-sat", controlesOk],
    ["identidade medirBlocosDesloc(desloc=0) x medirBlocos", identOk],
    ["nenhum degrau forcado por aritmetica de intervalo", !algumForcado],
  ];
  for (const [nome, ok] of tudo) rel.push(`  ${ok ? "PASSOU" : "FALHOU"} — ${nome}`);
  const todosOk = tudo.every(([, ok]) => ok);
  rel.push("");
  rel.push(`VEREDITO DE VERIFICACAO: ${todosOk ? "todos os niveis passaram; os numeros acima valem" : "ALGUM NIVEL FALHOU — NENHUM numero deste programa vale (papel, secao 3)"}`);
  rel.push("");
  rel.push(`tempo de relogio de parede: ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  process.stdout.write(rel.join("\n") + "\n");
}

main();

## research/tarefas/T-121/outbox/tabelas/medicao.txt

# T-121 — saida bruta de localizar-minimo.js

cadeia congelada: 1296 linhas, 57505 B, 114 tarefas, sha256 af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919 (CONFERIDO)

## 1. VERBATIMIDADE — o nucleo copiado e igual ao de COD-T-114, medido e nao afirmado

COD-T-114: 21352 B, sha256 1a4f5859c702be0f9cdc1820b263d9e0f9e6cca53f38052e10e70ab33198c452 (esperado 1a4f5859c702be0f9cdc1820b263d9e0f9e6cca53f38052e10e70ab33198c452: CONFERE)

declaracoes conferidas: 19 | identicas byte a byte: 19 | diferentes: 0

Constantes escalares (HORA, DIA, TERMINAIS, S) nao entram na conferencia automatica:
sao uma linha cada e estao no bloco verbatim, conferiveis a vista.

## 1b. VERBATIMIDADE — contra COD-T-115, a segunda fonte

COD-T-115: 34514 B, sha256 3cf2d8592085ccd4061b0a4d3107bf847e92d3987aab9270ef381ed88fdb444f (esperado 3cf2d8592085ccd4061b0a4d3107bf847e92d3987aab9270ef381ed88fdb444f: CONFERE)

declaracoes conferidas: 6 | identicas byte a byte: 4 | diferentes: 2

- fracao (difere: 1087 B x 1098 B)
- medirBlocos (difere: 798 B x 818 B)

Copiadas verbatim e NAO auditaveis pelo extrator — o que ele devolve, medido:
  SEEDS_POR_BLOCO: fonte 104 B | copia 104 B | iguais: sim
  BLOCOS: fonte 75 B | copia 75 B | iguais: sim
  AMPLITUDES: fonte 58 B | copia 58 B | iguais: sim
  AMPL_GOVERNANTE: fonte 157 B | copia 157 B | iguais: sim
  AMPL_SAT: fonte 127 B | copia 127 B | iguais: sim
  extrairDeclaracao: fonte 20396 B | copia 45870 B | iguais: nao (o extrator nao fecha a declaracao — ver comentario no codigo)
  conferirVerbatim: fonte 1371 B | copia 1371 B | iguais: sim
  NOMES_VERBATIM: fonte 239 B | copia 239 B | iguais: sim

## 1c. VERBATIMIDADE — contra COD-T-117, a fonte de onde ESTE programa foi copiado

COD-T-117: 51913 B, sha256 ad57efb225ef7f1c192261ce5dcac0fb0f8cfdcac71bf857f864a62ee4d7d997 (esperado ad57efb225ef7f1c192261ce5dcac0fb0f8cfdcac71bf857f864a62ee4d7d997: CONFERE)

declaracoes que devem ser identicas: 9 | identicas byte a byte: 9 | diferentes: 0
conferidas pelo extrator de CHAVES porque o herdado nao fecha nelas: diagnosticoPorW, saidaNaoPerturbada
(causa: parentese ou colchete solto dentro de comentario — ver comentario de extrairPorChaves)

Declaracoes MODIFICADAS de proposito — o diff, linha a linha, medido e nao descrito:

  fracao: fonte 1087 B, copia 1098 B, linhas diferentes: 2
    L1 fonte: "function fracao(grade, amplitude, modelo, seedInicial, seeds) {"
    L1 copia: "function fracao(grade, amplitude, modelo, seedInicial, seeds, ord = ordenar) {"
    L18 fonte: "    const ordem = ordenar(q);"
    L18 copia: "    const ordem = ord(q);"
  medirBlocos: fonte 798 B, copia 818 B, linhas diferentes: 2
    L1 fonte: "function medirBlocos(grade, amplitude, modelo) {"
    L1 copia: "function medirBlocos(grade, amplitude, modelo, ord = ordenar) {"
    L6 fonte: "    const r = fracao(grade, amplitude, modelo, (b - 1) * SEEDS_POR_BLOCO + 1, SEEDS_POR_BLOCO);"
    L6 copia: "    const r = fracao(grade, amplitude, modelo, (b - 1) * SEEDS_POR_BLOCO + 1, SEEDS_POR_BLOCO, ord);"
  medirBlocosDesloc: fonte 742 B, copia 762 B, linhas diferentes: 2
    L1 fonte: "function medirBlocosDesloc(grade, amplitude, modelo, desloc) {"
    L1 copia: "function medirBlocosDesloc(grade, amplitude, modelo, desloc, ord = ordenar) {"
    L6 fonte: "    const r = fracao(grade, amplitude, modelo, desloc + (b - 1) * SEEDS_POR_BLOCO + 1, SEEDS_POR_BLOCO);"
    L6 copia: "    const r = fracao(grade, amplitude, modelo, desloc + (b - 1) * SEEDS_POR_BLOCO + 1, SEEDS_POR_BLOCO, ord);"

`ordenar` NAO esta nesta lista: ela nao foi tocada, e a secao 1 ja a confere byte a byte
contra COD-T-114. `ordenarV2` e declaracao NOVA e nao tem contraparte para conferir.

## 1d. CONCILIACAO — a secao 1b devolve `false`, e por que isso NAO e defeito

`conferirVerbatim115` e herdada verbatim e nao sabe que esta tarefa modifica declaracoes
de proposito. Ela acusa toda diferenca, e esta certa em acusar. O que esta conciliacao
exige e que o conjunto acusado seja EXATAMENTE o conjunto declarado — nem mais, nem menos.

declaracoes de COD-T-115 que diferem: fracao, medirBlocos
declaracoes declaradas como modificadas nesta lista: fracao, medirBlocos
conjuntos identicos: SIM — a copia esta integra e a unica mudanca e a declarada

## 2. GROUND TRUTH NIVEL 4a — igualdade linha a linha contra MED-T-114

MED-T-114: 36708 B, sha256 22d5a540c6bb841bac394e0c6ba22e61628db6faade4a7adcc96a006d08ac964 (esperado 22d5a540c6bb841bac394e0c6ba22e61628db6faade4a7adcc96a006d08ac964: CONFERE)
linhas comparadas: 554 | linhas divergentes: 0

## 3. GROUND TRUTH NIVEL 4b — S19 e S20 contra RES-T-114 secao 3.2

S19: argmax 10 (esp. 10) | segundo 7 | corte 5 | Q em ordem 1.82 / 1.52 / 1.50 / 1.16 / 1.12 / 1.07 / 1.07 => BATE
S20: argmax 10 (esp. 10) | segundo 7 | corte 5 | Q em ordem 1.40 / 1.32 / 1.31 / 1.12 / 1.06 / 1.06 / 1.00 => BATE

Quantis nao perturbados de S19, que alimentam o limite de intervalo da secao 8:
  S19: W=0.5 m=4 P25=43.650000000000006 P75=48.775000000000006 | W=1 m=4 P25=45.4 P75=48.775000000000006 | W=2 m=4 P25=45.4 P75=48.775000000000006 | W=3 m=5 P25=39.2 P75=45.4 | W=5 m=5 P25=22.5 P75=33.8 | W=7 m=5 P25=18.7 P75=28.4 | W=10 m=5 P25=13.7 P75=25

## 4. GROUND TRUTH NIVEL 5a — a escada, C-zero e C-sat publicados em MED-T-115

MED-T-115: 5897 B, sha256 43a7aa3d88fd8dc7bad6b8e80aea707aefa8daae08bd254b44c069195a20d9f2 (esperado 43a7aa3d88fd8dc7bad6b8e80aea707aefa8daae08bd254b44c069195a20d9f2: CONFERE)
degraus lidos: 9 | C-zero: 4 | C-sat: 2

| A (h) | S19 obtida/publicada | S19 argmax10 | S20 | S20 argmax10 | S19 P25<0 | bate |
|--:|---|---|---|---|---|:-:|
| 0.05 | 1.0000/1.0000 | 1.0000/1.0000 | 1.0000/1.0000 | 1.0000/1.0000 | 0/0 | SIM |
| 0.1 | 1.0000/1.0000 | 1.0000/1.0000 | 1.0000/1.0000 | 1.0000/1.0000 | 0/0 | SIM |
| 0.2 | 1.0000/1.0000 | 1.0000/1.0000 | 1.0000/1.0000 | 1.0000/1.0000 | 0/0 | SIM |
| 0.5 | 1.0000/1.0000 | 1.0000/1.0000 | 1.0000/1.0000 | 0.9948/0.9948 | 0/0 | SIM |
| 1 | 1.0000/1.0000 | 1.0000/1.0000 | 0.9483/0.9483 | 0.8498/0.8498 | 0/0 | SIM |
| 2 | 0.9507/0.9507 | 0.8795/0.8795 | 0.8217/0.8217 | 0.6190/0.6190 | 0/0 | SIM |
| 5 | 0.8205/0.8205 | 0.6038/0.6038 | 0.7392/0.7392 | 0.4840/0.4840 | 0/0 | SIM |
| 10 | 0.7362/0.7362 | 0.4570/0.4570 | 0.7057/0.7057 | 0.4283/0.4283 | 0/0 | SIM |
| 20 | 0.6935/0.6935 | 0.3723/0.3723 | 0.7258/0.7258 | 0.4345/0.4345 | 279/279 | SIM |

C-zero (amplitude 0) e C-sat (amplitude 1.000 h), contra MED-T-115:
  C-zero S19 M1: inadmissivel 1.000000/1.000000 | argmax==10d 1.000000/1.000000 | n 4000 => BATE
  C-zero S19 M2: inadmissivel 1.000000/1.000000 | argmax==10d 1.000000/1.000000 | n 4000 => BATE
  C-zero S20 M1: inadmissivel 1.000000/1.000000 | argmax==10d 1.000000/1.000000 | n 4000 => BATE
  C-zero S20 M2: inadmissivel 1.000000/1.000000 | argmax==10d 1.000000/1.000000 | n 4000 => BATE
  C-sat S19 1000 h: inadmissivel 0.2507/0.2507 | argmax==10d 0.1283/0.1283 | P25<0 21696/21696 | P25=0 0/0 => BATE
  C-sat S20 1000 h: inadmissivel 0.2632/0.2632 | argmax==10d 0.1295/0.1295 | P25<0 21847/21847 | P25=0 0/0 => BATE

## 5. GROUND TRUTH NIVEL 5b — os tres degraus que T-121 compartilha com a escada de T-117

MED-T-117: 13803 B, sha256 1986d8e881d31cec1605f981daafe92a3aebfda4076311674a9ae804f839266c (esperado 1986d8e881d31cec1605f981daafe92a3aebfda4076311674a9ae804f839266c: CONFERE)
degraus lidos da escada de razao 2: 7 | linhas de C-seed lidas: 7

Este e o teste mais forte desta execucao: k = 0, 2, 4 da escada de razao raiz de 2 SAO
40, 80 e 160 h exatos, com as mesmas seeds, o mesmo M1 e o mesmo instrumento. Divergir
aqui e defeito da copia e invalida tudo (papel, secao 3).

| k | A (h) | igual ao inteiro? | f19 (V0) obtida | publicada em MED-T-117 | bate |
|--:|--:|:-:|---|---|:-:|
| 0 | 40 | SIM | 0.4005 | 0.4005 | SIM |
| 2 | 80 | SIM | 0.2025 | 0.2025 | SIM |
| 4 | 160 | SIM | 0.2090 | 0.2090 | SIM |

os dois degraus NOVOS (k = 1 e k = 3) nao tem contraparte publicada: 56.569 h e 113.137 h

## 6. A ESCADA DE T-121 — cinco degraus, razao raiz de 2, M1, 4.000 seeds, nas DUAS ordenacoes

20 blocos de 200 seeds; bloco b usa (b-1)*200+1 .. b*200. Conjunto IDENTICO em todos os
degraus e nas duas ordenacoes (numeros aleatorios comuns).
V0 = ordenar congelado. V2 = descarte de Q <= 0 (o regime P25<0<=P75).

| k | A (h) | x quantum | f19 V0 | sigma bloco V0 | min | max | f19 V2 | delta V2-V0 | argmax==10d V0 | P25<0 /28000 | P25=0 |
|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| 0 | 40 | 400.0 | 0.4005 | 0.0325 | 0.320 | 0.450 | 0.4005 | +0.0000 | 0.1890 | 3816 | 0 |
| 1 | 56.569 | 565.7 | 0.2517 | 0.0270 | 0.205 | 0.320 | 0.2517 | +0.0000 | 0.1185 | 7213 | 0 |
| 2 | 80 | 800.0 | 0.2025 | 0.0374 | 0.155 | 0.285 | 0.2023 | -0.0003 | 0.0988 | 11677 | 0 |
| 3 | 113.137 | 1131.4 | 0.1950 | 0.0280 | 0.145 | 0.260 | 0.1925 | -0.0025 | 0.0970 | 15137 | 0 |
| 4 | 160 | 1600.0 | 0.2090 | 0.0278 | 0.155 | 0.255 | 0.2037 | -0.0053 | 0.1035 | 17484 | 0 |

refinar() esta presente (herdada verbatim, conferida na secao 1c) e NAO foi chamada:
a escada esta FECHADA em cinco degraus, e refinar seria acrescentar ponto depois de ver
numero — exatamente o que T-117 recusou fazer e que criou esta tarefa.

## 7. PODER DA VARIANTE — em quantas seeds V0 e V2 PODEM divergir (OP-118)

V2 so pode mudar o argmax numa seed em que TODOS os sete W caiam em Q <= 0 ou Q === null,
porque quem tem Q <= 0 ja fica atras de quem tem Q > 0 na ordenacao decrescente. Essa
contagem e a chave `null` de argmaxHist sob V2, e ela e o PODER do contraste. Onde ela e
zero, 'o mergulho sobreviveu' nao carrega informacao nenhuma.

| k | A (h) | seeds com argmax nulo sob V2 (poder) | de | f19 V2 (denominador 4.000) | f19 V2 (so argmax definido) | seeds com argmax nulo sob V0 |
|--:|--:|--:|--:|--:|--:|--:|
| 0 | 40 | 0 | 4000 | 0.4005 | 0.4005 | 0 |
| 1 | 56.569 | 0 | 4000 | 0.2517 | 0.2517 | 0 |
| 2 | 80 | 5 | 4000 | 0.2023 | 0.2025 | 0 |
| 3 | 113.137 | 30 | 4000 | 0.1925 | 0.1940 | 0 |
| 4 | 160 | 60 | 4000 | 0.2037 | 0.2069 | 0 |

Os quatro regimes de calcularQ por W e por degrau (S19), mesmas seeds:
pos = P25>0 (Q>=1) | meio = P25<P75<0 (Q em (0;1]) | neg = P25<0<=P75 (Q<=0, o descartado) | zero = P25==0 | nulo = serie vazia

A = 40 h (4000 seeds por celula):
  W=0.5: pos 4000 | meio 0 | neg 0 | zero 0 | nulo 0
  W=1: pos 4000 | meio 0 | neg 0 | zero 0 | nulo 0
  W=2: pos 4000 | meio 0 | neg 0 | zero 0 | nulo 0
  W=3: pos 3976 | meio 0 | neg 24 | zero 0 | nulo 0
  W=5: pos 3174 | meio 6 | neg 820 | zero 0 | nulo 0
  W=7: pos 2697 | meio 32 | neg 1271 | zero 0 | nulo 0
  W=10: pos 2337 | meio 87 | neg 1576 | zero 0 | nulo 0
  W com ZERO seeds no regime neg (tornam o poder impossivel neste degrau): 0.5, 1, 2
A = 56.569 h (4000 seeds por celula):
  W=0.5: pos 3754 | meio 2 | neg 244 | zero 0 | nulo 0
  W=1: pos 3843 | meio 0 | neg 157 | zero 0 | nulo 0
  W=2: pos 3783 | meio 1 | neg 216 | zero 0 | nulo 0
  W=3: pos 3197 | meio 7 | neg 796 | zero 0 | nulo 0
  W=5: pos 2396 | meio 62 | neg 1542 | zero 0 | nulo 0
  W=7: pos 2024 | meio 129 | neg 1847 | zero 0 | nulo 0
  W=10: pos 1790 | meio 193 | neg 2017 | zero 0 | nulo 0
  W com ZERO seeds no regime neg (tornam o poder impossivel neste degrau): nenhum
A = 80 h (4000 seeds por celula):
  W=0.5: pos 2992 | meio 41 | neg 967 | zero 0 | nulo 0
  W=1: pos 3073 | meio 20 | neg 907 | zero 0 | nulo 0
  W=2: pos 3060 | meio 34 | neg 906 | zero 0 | nulo 0
  W=3: pos 2350 | meio 86 | neg 1564 | zero 0 | nulo 0
  W=5: pos 1857 | meio 159 | neg 1984 | zero 0 | nulo 0
  W=7: pos 1566 | meio 239 | neg 2195 | zero 0 | nulo 0
  W=10: pos 1425 | meio 291 | neg 2284 | zero 0 | nulo 0
  W com ZERO seeds no regime neg (tornam o poder impossivel neste degrau): nenhum
A = 113.137 h (4000 seeds por celula):
  W=0.5: pos 2309 | meio 127 | neg 1564 | zero 0 | nulo 0
  W=1: pos 2422 | meio 109 | neg 1469 | zero 0 | nulo 0
  W=2: pos 2329 | meio 118 | neg 1553 | zero 0 | nulo 0
  W=3: pos 1826 | meio 188 | neg 1986 | zero 0 | nulo 0
  W=5: pos 1501 | meio 284 | neg 2215 | zero 0 | nulo 0
  W=7: pos 1274 | meio 341 | neg 2385 | zero 0 | nulo 0
  W=10: pos 1202 | meio 402 | neg 2396 | zero 0 | nulo 0
  W com ZERO seeds no regime neg (tornam o poder impossivel neste degrau): nenhum
A = 160 h (4000 seeds por celula):
  W=0.5: pos 1822 | meio 255 | neg 1923 | zero 0 | nulo 0
  W=1: pos 1935 | meio 241 | neg 1824 | zero 0 | nulo 0
  W=2: pos 1861 | meio 237 | neg 1902 | zero 0 | nulo 0
  W=3: pos 1470 | meio 304 | neg 2226 | zero 0 | nulo 0
  W=5: pos 1257 | meio 384 | neg 2359 | zero 0 | nulo 0
  W=7: pos 1110 | meio 437 | neg 2453 | zero 0 | nulo 0
  W=10: pos 1061 | meio 476 | neg 2463 | zero 0 | nulo 0
  W com ZERO seeds no regime neg (tornam o poder impossivel neste degrau): nenhum

## 8. LIMITE DE ARITMETICA DE INTERVALO nos cinco degraus (RC-T-115 achado 1)

Se o argmax nao perturbado estiver FORCADO por aritmetica num degrau, a fracao daquele
degrau nao carrega evidencia amostral. RES-T-117 secao 2.3 mediu a cota inerte nos sete
degraus de razao 2; aqui ela e remedida nos cinco desta escada.

  A=40 h: Qmin(10d) = -0.2793 | Qmax(melhor rival, W=3) = +Inf | forcado: NAO
  A=56.569 h: Qmin(10d) = -0.4493 | Qmax(melhor rival, W=0.5) = +Inf | forcado: NAO
  A=80 h: Qmin(10d) = -0.5870 | Qmax(melhor rival, W=0.5) = +Inf | forcado: NAO
  A=113.137 h: Qmin(10d) = -0.6949 | Qmax(melhor rival, W=0.5) = +Inf | forcado: NAO
  A=160 h: Qmin(10d) = -0.7772 | Qmax(melhor rival, W=0.5) = +Inf | forcado: NAO

## 9. C-seed — os degraus NOVOS sobre um conjunto de seeds DISJUNTO (4.001..8.000)

conferencia de identidade (medirBlocosDesloc desloc=0 vs medirBlocos, A=40 h): IDENTICO (0.400500 vs 0.400500)

O criterio de morte compara degraus contra 0,0178, que e a maior divergencia entre
conjuntos de seeds medida por RES-T-117 secao 4.3 sobre a escada de razao 2. Usar aquele
desvio nos degraus NOVOS sem o medir seria tomar a incerteza de outro ponto como se fosse
deste. Aqui os cinco sao remedidos.

| k | A (h) | V0 seeds 1..4000 | V0 seeds 4001..8000 | delta | V2 seeds 4001..8000 | poder V2 no disjunto |
|--:|--:|--:|--:|--:|--:|--:|
| 0 | 40 | 0.4005 | 0.3927 | -0.0078 | 0.3927 | 0 |
| 1 | 56.569 | 0.2517 | 0.2435 | -0.0082 | 0.2435 | 0 |
| 2 | 80 | 0.2025 | 0.2102 | +0.0077 | 0.2100 | 2 |
| 3 | 113.137 | 0.1950 | 0.2180 | +0.0230 | 0.2162 | 20 |
| 4 | 160 | 0.2090 | 0.2268 | +0.0178 | 0.2213 | 53 |

maior |delta| entre os dois conjuntos, sobre os cinco degraus: 0.0230 (erro binomial ~0.0079; incerteza de conjunto de seeds medida por T-117: 0.0178)
degrau de minimo no conjunto disjunto: k = 2 (A = 80 h, f19 = 0.2102)

## 10. VEREDITO CONTRA O CRITERIO DE MORTE

Regra de leitura fixada no item 7 das Instrucoes do bundle, ANTES de qualquer numero.
Duas condicoes CONJUNTIVAS: a tarefa falha se as duas valerem.

minimo sob V0: k = 3 (A = 113.137 h), f19 = 0.1950
minimo sob V2: k = 3 (A = 113.137 h), f19 = 0.1925

CONDICAO A (literal, governante): |minV2 - 0.2025| = |0.1925 - 0.2025| = 0.0100 <= 0.0178 ? SIM — o mergulho SOBREVIVE na variante
CONDICAO A (secundaria, contra o minimo da PROPRIA escada sob V0): |0.1925 - 0.1950| = 0.0025 <= 0.0178 ? SIM
CONDICAO B (julgada sobre V0): algum degrau com f19 < 0.2025 - 0.0178 = 0.1847 ? NAO — a condicao B VALE
CONDICAO B (secundaria, sobre V2): nenhum degrau abaixo do piso

CRITERIO DE MORTE: A = true E B = true => DISPARA — a tarefa FALHA no sentido pre-registrado

poder do contraste V0 x V2 por degrau (seeds em que podiam divergir): 0, 0, 5, 30, 60
poder TOTAL sobre os cinco degraus: 95 de 20000 celulas-seed

## 11. SINTESE DE VERIFICACAO

  PASSOU — verbatimidade contra COD-T-114
  PASSOU — verbatimidade contra COD-T-115 (conciliada: so as modificadas declaradas diferem)
  PASSOU — verbatimidade contra COD-T-117 (e o diff das 3 modificadas)
  PASSOU — ground truth 4a (MED-T-114 linha a linha)
  PASSOU — ground truth 4b (S19/S20 contra RES-T-114 3.2)
  PASSOU — ground truth 5a (escada de 9 degraus de MED-T-115)
  PASSOU — ground truth 5b (os 3 degraus herdados de MED-T-117)
  PASSOU — C-zero e C-sat
  PASSOU — identidade medirBlocosDesloc(desloc=0) x medirBlocos
  PASSOU — nenhum degrau forcado por aritmetica de intervalo

VEREDITO DE VERIFICACAO: todos os niveis passaram; os numeros acima valem

tempo de relogio de parede: 1.5 s

## 12. ERRATA POS-REVISAO — ALCANCE DO GUARDA DE INTERVALO

Acrescentada em 2026-08-29 depois de RC-T-121. O rival com menor P25 nao perturbado e W=7,
P25=18.7 h. Para A >= 18.7 h, seu qMax e +Inf e guardiaForcado nao pode devolver forcado:
true. Os cinco degraus de 40 a 160 h estao fora do regime em que esse guarda tem poder de
discriminacao.

Leia-se a sintese acima como nove niveis com modo de falha mais uma confirmacao de regime,
nao dez verificacoes independentes. A evidencia amostral vem da dispersao entre blocos e de
C-seed. Esta errata nao altera os numeros nem o veredito contra o criterio de morte.

## research/tarefas/T-121/outbox/resultado.md

---
id: RES-T-121
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-121
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# RES-T-121 — onde esta o minimo da curva de inadmissibilidade entre 40 e 160 h, e o mergulho e da serie ou de `ordenar` com `Q` negativo

## 0. Aceite do bundle (papel, secao 1)

Conferi as seis condicoes de recusa **antes** de tocar em dado, e nenhuma disparou:

| condicao de recusa | conferido |
|---|---|
| digest do bundle nao confere | `bundle:c5baf2de-22ab-4beb-a28c-4de449464175`, 15 fontes, `378.067 B` congelados (`479.728 B` com `tarefa.md`, o papel, o manifesto de montagem e a secao de instrucoes), limite `1.000.000 B`. Os 15 `sha256` de `prova-contexto.md` conferem casa a casa em disco; o programa desta entrega reconfere **seis** deles em memoria (secao 2) |
| mais de um objetivo | **um**, com duas metades da mesma medicao: localizar o minimo de `f19` numa escada de razao raiz de 2 entre `40` e `160 h`, e remedir a MESMA escada com a variante de `ordenar` que descarta `Q <= 0`. As duas metades usam o mesmo instrumento, as mesmas seeds e a mesma escada; a segunda so troca a ordenacao |
| falta criterio de morte | presente em `tarefa.md`, e a **regra de leitura** dele esta fixada no item 7 das Instrucoes do bundle, antes de qualquer numero. Reproduzida na secao 1.5 |
| input inacessivel | a entrada unica do replay, `CADEIA-T-114`, esta em `bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`, e o `sha256` dela e conferido dentro do programa antes de qualquer conta. Os outros quatro arquivos que o instrumento le em disco estao nos mesmos caminhos relativos, conferidos na secao 2 |
| `outbox` nao declara o que pode ser escrito | `bundle/outbox/MANIFESTO.md` declara `resultado.md` obrigatoria e `codigo/*.js`, `propostas.md`, `tabelas/*.csv`, `*.json`, `*.txt` opcionais |
| conflito bloqueante aberto | nenhum contra `T-121`. Ha tres pareceres `maior` e `aberta` contra a linhagem (`RC-T-117`, `RC-T-115`, `RC-T-114`); os tres estao declarados no item 11 das Instrucoes e nenhum deles bloqueia esta tarefa. `RC-T-117` **aceitou** explicitamente a criacao de `T-121` |

## 1. Pre-registro — escrito e congelado ANTES do primeiro numero

### 1.1 Hipotese (papel, secao 2)

**Hipotese.** Se o mergulho de `f19` abaixo do valor de C-sat em `1.000 h` for produzido pela
convencao de `ordenar` que manda os candidatos com `Q <= 0` para o fim da lista, entao remover
esses candidatos em vez de os rebaixar deve fazer o mergulho encolher ou desaparecer, porque o
mecanismo (b) que `RES-T-117` secao 5 identifica — `ordenar` expulsando por aritmetica os `W` de
menor `P25`, que sao justamente `7d` e `10d`, os dois que `C2` reprova — deixaria de operar.

**Hipotese rival, e ela e a que eu espero.** Se `Q <= 0` ja e o ultimo lugar da lista, remover
esses candidatos nao muda o argmax em nenhuma seed em que sobre pelo menos um candidato com
`Q > 0`; entao a variante nao tem poder para distinguir as duas atribuicoes, e o contraste
`V0` contra `V2` mede a propria convencao e nao a serie.

### 1.2 Predicao — informada, e nao cega. Declaro isso antes de escreve-la

**A contaminacao e grande e esta medida, nao suposta.** O bundle congela `RC-T-117`, que na secao
da explicacao rival publica a escada de razao 2 sob a ordenacao congelada (`V0`) e sob uma
variante mais agressiva (`V1`, que descarta todo `W` com `P25 <= 0`):

| `A` (h) | 20 | 40 | 80 | 160 | 320 | 640 | 1.280 |
|---|--:|--:|--:|--:|--:|--:|--:|
| `V0` | 0,6935 | 0,4005 | 0,2025 | 0,2090 | 0,2318 | 0,2420 | 0,2552 |
| `V1` | 0,6935 | 0,4005 | 0,2022 | 0,2024 | 0,2227 | 0,2343 | 0,2505 |

`V1` **nao** e a minha variante. A minha e `V2` — descarte de `Q <= 0`, que pelos rotulos de
`RES-T-117` secao 1.4 e o regime `P25 < 0 <= P75` —, e a linha de `V2` **nao esta publicada** em
lugar nenhum: nem na tabela do parecer, nem no `.log.md` dele. O parecer afirma apenas que
`A* = 40 h` vale nas tres ordenacoes.

Predigo, com os numeros e sabendo de tudo isso:

- **P1 — ground truth.** Sob `V0`, os tres degraus compartilhados com a escada de razao 2
  (`k = 0, 2, 4`, isto e `40`, `80` e `160 h`) devolvem **exatamente** `0,4005`, `0,2025` e
  `0,2090`. Nao "aproximadamente": as seeds, o modelo e o instrumento sao os mesmos, e a escada
  esta escrita como `40 * 2 ** (k / 2)` justamente para que `k = 0, 2, 4` sejam os inteiros
  exatos. Qualquer divergencia e defeito da minha copia e invalida a execucao inteira;
- **P2 — os dois degraus novos, sob `V0`.** `f19(56,569 h)` no intervalo `0,24` a `0,31`, e
  `f19(113,137 h)` no intervalo `0,195` a `0,220`. Razao: entre `40` e `80 h` a curva cai
  `0,1980` numa dobra e a inclinacao local e alta; entre `80` e `160 h` ela sobe apenas `0,0065`
  numa dobra e o trecho e quase plano;
- **P3 — onde esta o minimo.** O minimo dos cinco degraus fica em `k = 2`, isto e em `80 h`, o
  mesmo ponto que a escada de razao 2 ja apontava. Predigo que **nenhum dos dois degraus novos
  fica abaixo de `0,2025`** por mais que o erro binomial de `0,0079`. Esta predicao **pode** cair:
  `113,137 h` esta dentro do trecho plano e a incerteza de conjunto de seeds ali e de `0,01` a
  `0,02` (`OP-499`), maior que a diferenca que separa `0,2025` de `0,2090`;
- **P4 — o poder da variante.** A contagem de seeds em que `V0` e `V2` **podem** divergir e o
  numero de seeds em que os sete `W` caem todos em `Q <= 0` ou `Q === null`, e ela aparece como a
  chave `null` de `argmaxHist` sob `V2`. Predigo **zero em `k = 0` (`40 h`)** — porque
  `RES-T-117` secao 5 mede `0` seeds no regime `Q <= 0` para os tres `W` menores naquele degrau,
  o que torna o evento impossivel ali — e predigo contagem **crescente com `A`**, ficando abaixo
  de `400` de `4.000` em `k = 4` (`160 h`);
- **P5 — a variante nao muda a curva.** `|f19_V2(A) - f19_V0(A)| < 0,0079` (um erro binomial) em
  todos os cinco degraus, e exatamente `0` nos degraus em que a contagem de P4 for `0`. Razao,
  e ela e aritmetica e nao estatistica: `ordenar` ordena por `Q` decrescente, todo candidato com
  `Q <= 0` fica atras de todo candidato com `Q > 0`, logo remove-los so pode mudar `ordem[0]`
  quando **nao sobra nenhum** candidato com `Q > 0`;
- **P6 — o veredito.** Predigo que **as duas condicoes do criterio de morte valem** e que a
  tarefa portanto **falha**, no sentido pre-registrado: a condicao A porque `V2` reproduz `V0`, e
  a condicao B porque nenhum degrau desce abaixo de `0,1847`. Predigo, portanto, que este
  instrumento **nao resolve** a atribuicao, e que o valor desta entrega e o registro medido dessa
  impossibilidade mais a localizacao do minimo com resolucao de raiz de 2;
- **P7 — a cota de aritmetica de intervalo.** Inerte nos cinco degraus, como `RES-T-117` secao
  2.3 mediu nos sete de razao 2. Nenhum degrau sai `forcado`. Se algum sair, a fracao daquele
  degrau nao carrega evidencia amostral e eu tenho de dizer isso.

**Contaminacao residual que nao consigo remover, e vai dita:** eu escrevi P3 e P6 depois de ler
o parecer que publica `V1` e depois de deduzir a aritmetica de P5. P5 nao e predicao arriscada —
e uma deducao, e eu a declaro como deducao. A predicao arriscada desta entrega e **P2 e P3**, que
o bundle nao contem, e e por elas que este pre-registro deve ser julgado.

### 1.3 Definicao operacional, herdada e nao inventada

1. **`f19`** = fracao das 4.000 seeds em que o argmax de `S19` e um `W` que `C2` reprova. `C2`,
   o conjunto admissivel `{0,5; 1; 2; 3; 5}` e o conjunto reprovado `{7d; 10d}` sao FIXOS em toda
   seed e em todo degrau, porque a perturbacao toca `s` e nao toca `n`, `passagens` nem a
   cobertura, que sao contagens inteiras sem quantum;
2. **denominador**: **todas as 4.000 seeds**, incluindo aquelas em que `ordem` sai vazia e o
   argmax e `null` (que contam como **nao** inadmissiveis). Esta e a definicao com que `0,2025` e
   `0,0178` foram medidos, e por isso e a que governa. A forma alternativa — so as seeds com
   argmax definido — e reportada ao lado e nomeada como secundaria;
3. **modelo de ruido**: M1, um sorteio uniforme independente em `(-A, +A)` por celula com
   `s != null`. M2 fica fora por escopo;
4. **seeds**: 20 blocos de 200, bloco `b` usando `(b-1)*200+1 .. b*200`, conjunto IDENTICO em
   todos os degraus e nas duas ordenacoes (numeros aleatorios comuns). C-seed usa `4.001..8.000`;
5. **a escada**: `A_k = 40 * 2 ** (k / 2)`, `k = 0..4`. **FECHADA.** Escrita nesta forma e nao
   como `40 * Math.SQRT2 ** k` porque a segunda devolve `80.00000000000001` e
   `160.00000000000003`, e a primeira devolve `80` e `160` exatos — o que torna P1 um teste
   exato;
6. **`V0`** = `ordenar` congelado, verbatim de `COD-T-114`. **`V2`** = o mesmo, mais o filtro
   `Q > 0`. `Q === Infinity` (o caso `P25 === 0`) **passa** o filtro; `Q === null` (o caso
   `m = 0`) continua descartado nas duas;
7. **regime de `Q`**, pelos rotulos de `RES-T-117` secao 1.4: `pos` = `P25 > 0` (`Q >= 1`);
   `meio` = `P25 < P75 < 0` (`Q` em `(0; 1]`); `neg` = `P25 < 0 <= P75` (`Q <= 0`, o alvo do
   descarte); `zero` = `P25 === 0` (`Q = Infinity`); `nulo` = serie vazia.

### 1.4 Casos de borda, declarados antes de olhar

- **`ordem` vazia sob `V2`.** Possivel, e e exatamente a medida de poder de P4. `fracao` ja
  atribui `arg = null` nesse caso e o instrumento nao muda;
- **`P25 === 0`** (`Q = Infinity`). T-117 mediu **zero** ocorrencias nos sete degraus, como o
  ruido continuo faz esperar. Se aparecer aqui, e anomalia e a secao 7 do papel manda reportar
  antes de interpretar;
- **empate de `Q`** entre dois `W`: desempate pelo `W` menor, herdado e nao alterado;
- **`Q` negativo no topo.** Sob `V0`, uma seed em que todos os sete tenham `Q <= 0` ainda produz
  um argmax (o menos negativo). Sob `V2` a mesma seed produz `null`. **Este e o unico ponto em
  que as duas ordenacoes podem divergir**, e e por isso que ele e contado.

### 1.5 Criterio de sucesso, criterio de morte e rigor

**Criterio de sucesso.** A execucao e bem sucedida se os cinco niveis de ground truth passarem
e se as duas escadas (`V0` e `V2`) sairem medidas nos cinco degraus com C-seed nos dois degraus
novos. Sucesso da execucao **nao** e a hipotese apoiada.

**Criterio de morte**, reproduzido de `tarefa.md` e com a regra de leitura fixada no bundle antes
de qualquer numero. Duas condicoes **conjuntivas**; a tarefa falha se as duas valerem:

- **A** — `|minV2 - 0,2025| <= 0,0178`, onde `minV2` e o menor `f19` entre os cinco degraus sob
  `V2` com o denominador de 4.000 seeds, e `0,2025` e o minimo publicado da escada original de
  razao 2. Reporto tambem a comparacao contra o minimo da minha propria escada sob `V0`, nomeada
  como secundaria;
- **B** — nenhum degrau da escada de razao raiz de 2 com `f19 < 0,2025 - 0,0178 = 0,1847`,
  julgada sobre **`V0`**, a ordenacao congelada, porque `V0` e o instrumento e `V2` e o
  tratamento. `V2` e reportada ao lado e nomeada como secundaria.

**Rigor pretendido: R2.** Medicao com controles pre-registrados sobre um instrumento congelado e
uma unica serie, sem replicacao independente do fenomeno.

### 1.6 O que esta execucao NAO podera concluir, escrito antes de medir

- que o mergulho e propriedade da serie, se `V2` reproduzir `V0` — isso e o que P5 deduz por
  aritmetica, e um contraste sem poder nao atribui nada. `R-13` do ledger de retratacoes mede
  exatamente esta armadilha: cinco predicoes cegas com erro zero nao pegam erro semantico;
- que o minimo esta **em** `80 h`. A escada tem resolucao de raiz de 2 e o minimo e o menor dos
  cinco pontos medidos, nao o minimo da curva. **Nao interpolarei** entre degraus;
- que o mergulho nao e artefato de discretizacao. O fenomeno vive dentro de `horas()`, com
  quantum de `0,1 h`, e este bundle nao contem a serie antes do arredondamento (`R-05`);
- nada sobre `RC-T-114` achado 1 — que o episodio de `S19`/`S20` e a recuperacao de uma parada de
  `64,04 h` da propria agenda. Localizar o minimo nao responde a isso e nao o enfraquece.

### 1.7 Congelamento

Tudo acima desta linha foi escrito antes de a primeira conta rodar. A regiao selada vai do
inicio do arquivo ate a linha sentinela abaixo, exclusive, e o seu `sha256` esta registrado
**abaixo** da sentinela — nunca dentro da regiao que ele autentica, que e o defeito que
`RC-T-117` achado 2 mediu contra `RES-T-117` e que `RC-T-107` achado 3 ja tinha medido antes.

Receita, refazivel por qualquer um: tomar os bytes deste arquivo do primeiro byte ate o byte
imediatamente anterior a linha sentinela, e hashear com `sha256`.

<!-- SENTINELA DE CONGELAMENTO DO PRE-REGISTRO — nada acima desta linha mudou depois da primeira conta -->

### 1.8 Valor do congelamento

**Regiao selada: `12.655 B`. `sha256 93aa0faebfb58d4822b774c264f83b1a8721c26959c0a291f833ef05b2e63c98`.**

Registrado ABAIXO da sentinela, de proposito. Qualquer nota acrescentada a esta entrega depois
da execucao entra tambem abaixo da sentinela, para que a receita da secao 1.7 continue
devolvendo este valor — foi por violar isso, inserindo uma nota de proveniencia acima da
sentinela, que `RES-T-117` deixou de reproduzir o proprio hash publicado.

## 2. Instrumento e ground truth (papel, secao 3)

O programa e `outbox/codigo/localizar-minimo.js` (`61.714 B`,
`sha256 30828ce3b6755febb164cc2dd27a6d6aed8a631c9daec9f4b177a2cb17b9a1e1`), copia de
`COD-T-117` com onze trocas cirurgicas. A saida bruta e `outbox/tabelas/medicao.txt`
(`16.308 B`, `sha256 8a412f36ef1f7cb20e371ea76d9709a6cbd93ba59edbc5e65c573033c0fd2e65`).
**Rodei o programa duas vezes e as duas saidas sao identicas byte a byte, inclusive a linha de
relogio de parede (`1,5 s`)** — nao ha nada de nao determinista aqui.

### 2.1 Verbatimidade medida contra TRES fontes, e nao afirmada

| conferencia | fonte | resultado |
|---|---|---|
| secao 1 | `COD-T-114` | 19 declaracoes, **19 identicas byte a byte**, 0 diferentes |
| secao 1b | `COD-T-115` | 6 declaracoes, 4 identicas, **2 diferentes** — `fracao` e `medirBlocos` |
| secao 1c | `COD-T-117` | 9 declaracoes, **9 identicas**, 0 diferentes |
| secao 1d | conciliacao | o conjunto acusado pela 1b e **exatamente** o conjunto declarado como modificado |

**A secao 1b devolve `false` e isso nao e defeito — e a funcao herdada fazendo o trabalho dela.**
`conferirVerbatim115` e copiada verbatim de `COD-T-115` e nao sabe que esta tarefa modifica
declaracoes de proposito; ela acusa toda diferenca. Em vez de a adulterar para calar o alarme,
acrescentei a secao 1d, que **recomputa** a comparacao e exige que o conjunto acusado seja
exatamente `{fracao, medirBlocos}` — nem mais, nem menos. Uma divergencia nao declarada
reprovaria.

**As tres declaracoes modificadas, com o diff medido linha a linha** (secao 1c da saida): cada
uma difere em **exatamente 2 linhas**, a assinatura e a chamada, e o programa recusa qualquer
numero diferente de 2:

- `fracao`: `..., seeds)` vira `..., seeds, ord = ordenar)`, e `const ordem = ordenar(q)` vira
  `const ordem = ord(q)`;
- `medirBlocos` e `medirBlocosDesloc`: a mesma coisa, mais o repasse de `ord` a `fracao`.

`ordenar` **nao foi tocada** e a secao 1 a confere byte a byte contra `COD-T-114`. `ordenarV2` e
declaracao nova e nao tem contraparte para conferir.

### 2.2 Um defeito do extrator herdado, achado e contornado sem o esconder

`extrairDeclaracao` (herdada de `COD-T-115`) fecha uma declaracao quando chaves, parenteses **e**
colchetes voltam a zero. Isso a impede de fechar qualquer declaracao com parentese ou colchete
solto dentro de comentario — e `diagnosticoPorW` tem exatamente isso, no comentario
`// p25 < p75 < 0  =>  Q em (0; 1]`, que abre um parentese e fecha um colchete. Quando isso
acontece o extrator corre ate o fim do arquivo: na primeira versao desta execucao ele devolveu
`21.850 B` para a fonte e `25.409 B` para a copia, e a diferenca era o `main()`, nao o codigo.

Nao adulterei o extrator herdado. Acrescentei `extrairPorChaves`, que conta so chaves, e o
programa **diz** em quais declaracoes teve de recorrer a ele: `diagnosticoPorW` e
`saidaNaoPerturbada`. Com o extrator de recurso as duas fecham e saem identicas.

Isto e limite conhecido do instrumento e ja estava declarado em `COD-T-117` para outras
declaracoes; o que e novo e que ele alcanca duas declaracoes que estavam na lista de
"devem ser identicas" em vez de na lista de "nao auditaveis". Registro como oportunidade em
`outbox/propostas.md`.

### 2.3 Os cinco niveis de ground truth passaram

| nivel | o que confere | resultado |
|---|---|---|
| 1 | `sha256` das seis fontes lidas em disco | as seis CONFEREM |
| 4a | `MED-T-114` linha a linha | 554 linhas comparadas, **0 divergentes** |
| 4b | `S19` e `S20` contra `RES-T-114` secao 3.2 | BATE nas duas |
| 5a | os nove degraus, C-zero e C-sat de `MED-T-115` | os nove BATEM |
| 5b | **os tres degraus herdados de `MED-T-117`** | `0,4005` / `0,2025` / `0,2090`, **os tres BATEM** |

**O nivel 5b e o teste que sustenta tudo o mais nesta entrega**, e ele so e exato porque a escada
foi escrita como `40 * 2 ** (k / 2)`: `k = 0, 2, 4` saem `40`, `80` e `160` **inteiros exatos**, e
a saida confirma a coluna `igual ao inteiro? SIM` nos tres. Com `40 * Math.SQRT2 ** k` os mesmos
degraus sairiam `80.00000000000001` e `160.00000000000003` e a comparacao seria aproximada. Como
os tres reproduzem ao ultimo algarismo com as mesmas seeds, o mesmo M1 e o mesmo instrumento,
**qualquer diferenca nos dois degraus novos vem da amplitude e nao da minha copia** — que e
exatamente o que o parametro `ord = ordenar` precisava provar e provou empiricamente.

## 3. O resultado — a escada de cinco degraus, nas duas ordenacoes

`S19`, M1, 4.000 seeds por degrau (20 blocos de 200; bloco `b` usa `(b-1)*200+1 .. b*200`),
conjunto de seeds **identico** em todos os degraus e nas duas ordenacoes.

| `k` | `A` (h) | x quantum | `f19` `V0` | `sigma` bloco | min | max | `f19` `V2` | delta `V2-V0` | `argmax==10d` | `P25<0` /28.000 |
|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| 0 | 40 | 400,0 | 0,4005 | 0,0325 | 0,320 | 0,450 | 0,4005 | +0,0000 | 0,1890 | 3.816 |
| 1 | 56,569 | 565,7 | 0,2517 | 0,0270 | 0,205 | 0,320 | 0,2517 | +0,0000 | 0,1185 | 7.213 |
| 2 | 80 | 800,0 | 0,2025 | 0,0374 | 0,155 | 0,285 | 0,2023 | −0,0003 | 0,0988 | 11.677 |
| **3** | **113,137** | **1.131,4** | **0,1950** | 0,0280 | 0,145 | 0,260 | **0,1925** | −0,0025 | 0,0970 | 15.137 |
| 4 | 160 | 1.600,0 | 0,2090 | 0,0278 | 0,155 | 0,255 | 0,2037 | −0,0053 | 0,1035 | 17.484 |

`P25 = 0` deu **zero em todos os cinco degraus**, como o ruido continuo antecipava; a borda
`Q = Infinity` nunca foi exercida.

`refinar()` esta no programa (herdada verbatim, conferida na secao 1c) e **nao foi chamada**: a
escada esta fechada em cinco degraus, e refinar seria acrescentar ponto depois de ver numero —
exatamente o que T-117 recusou fazer e que criou esta tarefa.

### 3.1 A resposta, pela regra de leitura pre-registrada

- **o menor dos cinco degraus fica em `k = 3`, `A = 113,137 h` (`1.131,4x` o quantum), com
  `f19 = 0,1950`** — e **nao** em `80 h`, que era onde a escada de razao 2 o punha;
- a profundidade nova abaixo do valor de `80 h` e `0,2025 - 0,1950 = 0,0075`, que e **`0,95`
  erros binomiais** de `0,0079`;
- sob `V2` o menor fica no **mesmo** degrau `k = 3`, com `0,1925`;
- **mas a secao 7.1 mede que esta localizacao NAO se sustenta entre conjuntos de seeds**, e essa
  medicao vale mais que a resposta pontual. Leia a secao 7.1 antes de usar qualquer numero deste
  paragrafo.

### 3.2 O criterio de morte DISPARA

As duas condicoes, com a regra de leitura fixada no bundle antes da primeira conta:

- **condicao A** — `|minV2 - 0,2025| = |0,1925 - 0,2025| = 0,0100 <= 0,0178`. **VALE**: o
  mergulho sobrevive na variante, com profundidade igual a da escada original dentro da
  incerteza de conjunto de seeds. A leitura secundaria, contra o minimo da propria escada sob
  `V0`, da `|0,1925 - 0,1950| = 0,0025`, e tambem vale;
- **condicao B** — nenhum degrau com `f19 < 0,2025 - 0,0178 = 0,1847`. O menor e `0,1950`, que
  esta **`0,0103` acima** do piso. **VALE**, sobre `V0` e tambem sobre `V2`.

**As duas valem, logo o criterio DISPARA e a tarefa FALHA no sentido pre-registrado.** Nao e erro
de execucao: os dez niveis de verificacao passaram e a saida e reproduzivel byte a byte. E o
resultado que a tarefa se comprometeu a aceitar — *"o minimo nao e resolvivel por este
instrumento e a atribuicao nao e decidivel por esta rota"* — e o registro dele e, pelo texto da
propria tarefa, o argumento a favor de medir o mergulho direto na distribuicao de `P25` por `W`.

**E o criterio podia nao disparar.** Bastava um dos dois degraus novos cair abaixo de `0,1847`, e
`k = 3` chegou a `0,1950` — a `0,0103` disso. A condicao B nao era infalseavel, e o degrau novo
mediu na direcao dela.

## 4. Os controles

### 4.1 C-zero e C-sat — identidade e saturacao

Amplitude `0`, nas quatro combinacoes `(grade, modelo)`: `1,000000` de inadmissivel e
`1,000000` de `argmax == 10d` sobre 4.000 seeds cada, identico aos quatro valores publicados em
`MED-T-115`. Amplitude `1.000 h`: `S19` da `0,2507` / `0,1283` / `21.696` / `0`, e `S20` da
`0,2632` / `0,1295` / `21.847` / `0` — os dez valores batem numero a numero. OK nos dois.

**Nao chamo `0,2507` de piso de sorteio**, e a razao esta em `RC-T-117` achado 1, encaminhado
como `OP-500`: `0,2507` nao e piso nem saturacao. E o valor de C-sat em `1.000 h`, e a assintota
medida pelo revisor e `0,2625` perto de `1e8 h` — **medicao dele, nao minha; nao a reproduzi e
nao a uso como numero desta entrega.**

### 4.2 O limite de aritmetica de intervalo e inerte nos cinco degraus

`Qmin(10d)` contra `Qmax` do melhor rival, remedido em cada degrau (secao 8 da saida):

| `A` (h) | 40 | 56,569 | 80 | 113,137 | 160 |
|---|--:|--:|--:|--:|--:|
| `Qmin(10d)` | −0,2793 | −0,4493 | −0,5870 | −0,6949 | −0,7772 |
| `Qmax` melhor rival | +Inf | +Inf | +Inf | +Inf | +Inf |
| forcado? | nao | nao | nao | nao | nao |

**Nenhum degrau esta forcado por aritmetica**, logo a fracao de cada um carrega evidencia
amostral genuina. Isto e demonstrado e nao assumido, e e o que separa esta escada do degrau de
`0,05 h` que `RC-T-115` achado 1 mediu como deterministico.

### 4.3 C-seed — e ele derruba a resposta da secao 3.1

O criterio de morte compara degraus contra `0,0178`, que e a maior divergencia entre conjuntos de
seeds que `RES-T-117` secao 4.3 mediu **sobre a escada de razao 2**. Usar aquele desvio nos
degraus novos sem o medir seria tomar a incerteza de outro ponto como se fosse deste. Remedi os
cinco.

Conferencia de identidade primeiro: `medirBlocosDesloc` com deslocamento `0` devolve `0,400500`
em `40 h`, **identico** a `medirBlocos`.

| `k` | `A` (h) | `f19` seeds 1..4.000 | `f19` seeds 4.001..8.000 | delta | `f19` `V2` no disjunto |
|--:|--:|--:|--:|--:|--:|
| 0 | 40 | 0,4005 | 0,3927 | −0,0078 | 0,3927 |
| 1 | 56,569 | 0,2517 | 0,2435 | −0,0082 | 0,2435 |
| 2 | **80** | 0,2025 | **0,2102** | +0,0077 | 0,2100 |
| 3 | **113,137** | **0,1950** | **0,2180** | **+0,0230** | 0,2162 |
| 4 | 160 | 0,2090 | 0,2268 | +0,0178 | 0,2213 |

O degrau de `160 h` reproduz `+0,0178` — exatamente o valor que `RES-T-117` secao 4.3 publica
para o mesmo degrau, o que era de esperar porque e literalmente a mesma conta, e serve de solda
entre as duas medicoes.

**Mas o degrau `k = 3` da `+0,0230`, o maior desvio entre conjuntos ja medido nesta linhagem**, e
ele cai justamente no degrau que a secao 3.1 apontou como minimo. **No conjunto disjunto o minimo
volta para `k = 2` (`80 h`, `0,2102`).** Os dois conjuntos de seeds discordam sobre qual degrau e
o minimo. Isto e a anomalia 7.1 e vale mais que a resposta da secao 3.1.

### 4.4 Os controles do papel secao 4 que NAO se aplicam

Shuffle, jitter `sigma = 0,1` e sensibilidade a binning **nao se aplicam**: nao ha medicao de
dependencia nesta tarefa — nem correlacao, nem informacao mutua, nem `R2`, nem qui-quadrado.
Digo isso em vez de omitir.

O piso de 20 seeds do papel para dado simulado esta cumprido com folga: 20 blocos de 200 = 4.000
por celula, com `<theta> +/- sigma`, min e max sobre os blocos, na tabela da secao 3. Registro a
ressalva do proprio papel: com `M` realizacoes o percentil extremo resolvivel e `1 - 1/M`. E
registro, como `RES-T-117` registrou, que **os 4.000 sorteios nao sao 4.000 realizacoes do
fenomeno** — sao 4.000 sorteios sobre uma unica serie `s`, que e uma unica realizacao da fila. E
por isso que a incerteza que importa aqui e a de conjunto de seeds da secao 4.3, e nao o erro
binomial.

## 5. O poder da variante — medido antes de interpretar (`OP-118`)

O bundle proibiu, com nome e numero, reportar *"o mergulho sobreviveu a variante"* sem medir em
quantas seeds a variante **podia** mudar alguma coisa. A deducao que exige isso e de duas linhas:
`ordenar` ordena por `Q` decrescente, todo candidato com `Q <= 0` fica atras de todo candidato
com `Q > 0`, logo remove-los so muda `ordem[0]` nas seeds em que **nenhum** dos sete `W` tem
`Q > 0`. Essa contagem e a chave `null` de `argmaxHist` sob `V2`.

| `k` | `A` (h) | seeds em que `V0` e `V2` podem divergir | de | `f19` `V2` (den. 4.000) | `f19` `V2` (so argmax definido) |
|--:|--:|--:|--:|--:|--:|
| 0 | 40 | **0** | 4.000 | 0,4005 | 0,4005 |
| 1 | 56,569 | **0** | 4.000 | 0,2517 | 0,2517 |
| 2 | 80 | 5 | 4.000 | 0,2023 | 0,2025 |
| 3 | 113,137 | 30 | 4.000 | 0,1925 | 0,1940 |
| 4 | 160 | 60 | 4.000 | 0,2037 | 0,2069 |

**Poder total: 95 celulas-seed de 20.000.** Sob `V0` a contagem de argmax nulo e `0` nos cinco
degraus, como esperado — sob `V0` a lista so fica vazia se todos os sete `Q` forem `null`.

**A leitura, e ela e dura:**

- **em `k = 0` e `k = 1` o poder e exatamente zero.** `V0` e `V2` sao identicas ali **por
  construcao**, e as duas linhas coincidem ate a quarta casa porque **tem** de coincidir. Dizer
  que "o mergulho sobreviveu" nesses dois degraus nao carrega informacao nenhuma, e digo isso
  com essas letras;
- em `k = 0` ha uma razao a mais, e ela e visivel na tabela de regimes da saida (secao 7): os `W`
  `0,5`, `1` e `2` tem **zero** seeds no regime `Q <= 0` naquele degrau, o que torna o evento
  "todos os sete em `Q <= 0`" impossivel. Em `k = 1` nenhum `W` tem contagem zero, e ainda assim
  o evento conjunto nao ocorreu em 4.000 sorteios;
- nos tres degraus com poder, a diferenca maxima e `|−0,0053|` em `k = 4`, **abaixo de um erro
  binomial** de `0,0079`;
- **portanto o contraste `V0` contra `V2` nao atribui o mergulho a nada.** Ele mede que a
  convencao de `ordenar` e quase inerte para esta estatistica nesta faixa — que e um resultado
  sobre o **instrumento**, nao sobre a serie.

Este e o ponto em que `R-13` do ledger de retratacoes morde: *"5 predicoes cegas out-of-sample com
erro zero nao pegam erro semantico"*. `V2` reproduz `V0` com erro quase zero, e isso **nao** e
evidencia de que o mergulho seja propriedade da serie. E evidencia de que a pergunta foi feita a
um instrumento que nao podia responde-la.

## 6. O que este resultado NAO autoriza a concluir

- **nao atribui o mergulho a serie `s`.** A hipotese 1.1 previa que, se o mergulho fosse de
  `ordenar`, `V2` o faria encolher. `V2` nao o fez encolher — mas a secao 5 mede que `V2` nao
  tinha poder para o fazer em 19.905 das 20.000 celulas-seed. Um contraste sem poder nao
  atribui, e o resultado correto e **indecidido**, nao "e da serie";
- **nao localiza o minimo.** A secao 4.3 mede que os dois conjuntos de seeds discordam sobre qual
  degrau e o minimo. `113,137 h` e o minimo de **um** conjunto;
- **nao exclui artefato de discretizacao.** O fenomeno vive dentro de `horas()`, com quantum de
  `0,1 h`, e este bundle nao contem a serie antes do arredondamento. `R-05` do ledger registra um
  caso em que `99,8 %` do efeito era exatamente isso;
- **nao responde a `RC-T-114` achado 1** — que o episodio positivo de `S19`/`S20` e a recuperacao
  de uma parada de `64,04 h` da propria agenda, e nao a inundacao de fila que `RES-T-114` declara.
  Localizar (ou nao localizar) o minimo nao alcanca aquele achado e **nao o enfraquece**;
- **nao decide se `RES-T-115` secao 7.2 precisa de conserto.** A tarefa esperava que a atribuicao
  decidisse isso; a atribuicao nao foi decidida. O que esta entrega acrescenta e menor e vai dito
  sem promover: a leitura *"a curva desce ate o piso"* continua sem descrever a curva, mas a
  correcao do referencial ja e de `OP-500` e nao minha;
- **nao promove claim, nao integra entrega, e nao resolve nem retira `RC-T-117`, `RC-T-115` ou
  `RC-T-114`.**

## 7. Anomalias, reportadas antes de interpretar (papel, secao 7)

### 7.1 Os dois conjuntos de seeds discordam sobre qual degrau e o minimo, e o desvio no degrau em disputa e o maior ja medido nesta linhagem

**O que era esperado:** que a escada de razao raiz de 2 tivesse resolucao para dizer onde esta o
minimo entre `40` e `160 h`, e que C-seed apenas confirmasse a localizacao, como confirmou
`A* = 40 h` em T-117.

**O que foi observado:**

- no conjunto principal (seeds `1..4.000`) o minimo esta em `k = 3` (`113,137 h`, `0,1950`);
- no conjunto disjunto (seeds `4.001..8.000`) o minimo esta em `k = 2` (`80 h`, `0,2102`);
- o desvio entre os dois conjuntos **no degrau em disputa** e `+0,0230`, contra `+0,0077` em
  `80 h`.

**Por que e estranho, e a aritmetica esta aqui:** a profundidade que sustenta a resposta da
secao 3.1 e `0,2025 - 0,1950 = 0,0075`. O desacordo entre conjuntos de seeds no mesmo ponto e
`0,0230` — **`3,07` vezes maior que o efeito que ele deveria estabelecer**, e `2,91` vezes o erro
binomial de `0,0079`. Um efeito de `0,0075` medido com um instrumento cuja dispersao de conjunto
de seeds naquele ponto e `0,0230` nao e um efeito medido: e ruido com um rotulo.

**Isto tambem estoura a constante do proprio criterio de morte.** O criterio usa `0,0178`, que
`RES-T-117` secao 4.3 mediu como o maior `|delta|` sobre a escada de razao 2, e `OP-499` publica
como incerteza de `0,01` a `0,02`. Nos degraus novos o maior `|delta|` e `0,0230`, **fora dessa
faixa**. A constante que a tarefa herdou era pequena demais para os pontos que a tarefa
acrescentou, e isso e medicao, nao opiniao. Encaminho em `outbox/propostas.md`; nao altero
`OP-499`, que nao e da minha outbox.

**O teste que distingue bug de fenomeno, e ele FOI feito:** a conferencia de identidade de
`medirBlocosDesloc` com deslocamento `0` devolve `0,400500`, identico a `medirBlocos`, entao a
funcao que produz o conjunto disjunto nao difere da principal senao pelo deslocamento. E os tres
degraus herdados reproduzem `MED-T-117` ao ultimo algarismo nos dois. **Nao e bug: e dispersao
real de conjunto de seeds, e ela e maior nos degraus novos do que era nos velhos.**

**Consequencia para a resposta: ela cai.** A secao 3.1 nao pode ser lida como "o minimo esta em
`113,137 h`". O que se pode dizer e: **o minimo esta em algum lugar do trecho de `80` a `160 h`,
e esta escada nao o separa** — que e, palavra por palavra, o que o criterio de morte antecipou e
por isso disparou.

### 7.2 O poder da variante e zero em dois dos cinco degraus, e a coincidencia ali e obrigatoria

Reportado na secao 5 e repetido aqui porque e anomalia e nao so um controle: em `40` e
`56,569 h`, `V0` e `V2` produzem o **mesmo argmax em todas as 4.000 seeds**, e nao por acaso —
por aritmetica da ordenacao. Uma leitura desatenta veria "duas medicoes independentes que
concordam ate a quarta casa" onde ha **uma** medicao contada duas vezes.

### 7.3 P3 falseada em parte, e a parte importa

Predisse que o minimo dos cinco degraus ficaria em `k = 2` (`80 h`). **Medido: `k = 3`.** A
predicao caiu. Mas predisse tambem que nenhum degrau novo ficaria abaixo de `0,2025` por mais
que o erro binomial de `0,0079`, e essa parte **nao** caiu: `0,0075 < 0,0079`, por `0,0004`.

O interessante e que as duas metades, juntas, dizem a coisa certa: o minimo **mudou de degrau**
sem que a **profundidade** mudasse de forma resolvivel. Foi exatamente isso que a secao 7.1
depois mediu de outra via.

### 7.4 P2 confirmada, uma delas na borda exata do intervalo

Predisse `f19(56,569 h)` em `0,24` a `0,31`: medido `0,2517`, dentro. Predisse
`f19(113,137 h)` em `0,195` a `0,220`: medido `0,1950`, **exatamente no extremo inferior**.
Registro que a segunda passou pela borda e nao pelo meio; um intervalo que acerta pelo extremo
nao merece o mesmo credito que um que acerta pelo centro.

### 7.5 A monotonia do trecho `80` a `160 h` inverteu de sinal ao ganhar resolucao

Na escada de razao 2, `80 → 160 h` era uma subida (`0,2025 → 0,2090`) e foi a primeira das quatro
subidas consecutivas que `RES-T-117` secao 7.1 reportou. Com o degrau intermediario, o trecho vira
**desce e sobe** (`0,2025 → 0,1950 → 0,2090`). Reporto antes de interpretar: a amplitude da
oscilacao (`0,0075` e `0,0140`) esta dentro da dispersao de conjunto de seeds medida na secao 4.3
(`0,0230` naquele trecho), entao **nao afirmo que o trecho seja nao monotono**. Afirmo que a
escada de razao 2 nao tinha resolucao para ver isso e que a de raiz de 2 tambem nao tem.

## 8. Classificacao (papel, secao 8)

**Estado de execucao: `falhou`. Rigor alcancado: R2.**

`falhou` aqui significa **exatamente** o que o criterio de morte pre-registrado define, e nada
alem disso: as duas condicoes valem, logo *"o minimo nao e resolvivel por este instrumento e a
atribuicao nao e decidivel por esta rota"*. **Nao e `erro`:** os dez niveis de verificacao
passaram, a saida e reproduzivel byte a byte em duas execucoes, e os tres degraus herdados
reproduzem `MED-T-117` ao ultimo algarismo. A execucao foi valida e o resultado dela e negativo.

Faco a distincao porque o papel a exige: `erro` seria execucao invalida e **nao** contaria como
evidencia; `falhou` conta, e o que ela pesa e o que a secao 7.1 mede — que a dispersao de
conjunto de seeds no trecho de `80` a `160 h` e `3,07` vezes maior que a profundidade que se
queria resolver.

**As predicoes, uma a uma:**

| predicao | resultado |
|---|---|
| **P1** — os tres degraus herdados reproduzem exatamente | **confirmada**: `0,4005` / `0,2025` / `0,2090` |
| **P2** — `f19(56,569)` em `0,24`-`0,31`; `f19(113,137)` em `0,195`-`0,220` | **confirmada**: `0,2517` e `0,1950` (a segunda na borda — secao 7.4) |
| **P3** — o minimo fica em `k = 2` | **falseada** quanto ao degrau (foi `k = 3`); a clausula da profundidade sobreviveu por `0,0004` (secao 7.3) |
| **P4** — poder zero em `k = 0`, crescente, abaixo de `400` em `k = 4` | **confirmada**: `0 / 0 / 5 / 30 / 60` |
| **P5** — `\|delta V2-V0\| < 0,0079` nos cinco, e `0` onde o poder e `0` | **confirmada**: max `0,0053`; exatamente `0` em `k = 0` e `k = 1`. Declarada como deducao e nao como predicao arriscada |
| **P6** — as duas condicoes valem e a tarefa falha | **confirmada** |
| **P7** — cota de intervalo inerte nos cinco | **confirmada**: nenhum degrau forcado |

A predicao arriscada desta entrega era **P2 e P3**, como o pre-registro declarou, e o placar
delas e uma confirmada e uma falseada pela metade.

## 9. Limitacoes e o que ficou fora do escopo

1. **uma unica serie, um unico episodio.** `RES-T-114` secao 3.3 e limitacao 1 declaram que o
   dado congelado tem exatamente um episodio de `S19`/`S20`, e a cadeia termina em
   `2026-08-26T14:05:36.457Z`. Nada aqui replica o fenomeno noutro periodo;
2. **duas realizacoes de conjunto de seeds, nao vinte.** A secao 4.3 usa dois conjuntos de 4.000.
   Com `M = 2` conjuntos nao ha distribuicao para estimar: ha uma diferenca. O `0,0230` e uma
   observacao, nao um desvio padrao, e nao deve ser tratado como tal;
3. **so `S19`, so M1.** `S20` entra apenas em C-zero e C-sat, e M2 fica fora por escopo, como em
   T-117;
4. **a variante e uma de tres.** Medi `V2` (descarte de `Q <= 0`). `V1` (descarte de `P25 <= 0`)
   e do revisor e esta publicada; a comparacao entre as minhas linhas e as dele so e possivel para
   `V0`, porque `V2` nunca foi publicada por degrau — declarado no bundle como referencia nao
   resolvida item 1, e continua nao resolvido;
5. **nao ha forma fechada.** A resposta e empirica e tem a resolucao da escada, um fator raiz de
   2. **Nao interpolei** entre degraus e nao chamei `113,137 h` de posicao do minimo da curva;
6. **`refinar` nao foi chamada.** Refinar dentro de `80`-`160 h` teria sido acrescentar ponto
   depois de ver numero. Alem disso, a secao 7.1 mostra que refinar nao ajudaria: a dispersao de
   conjunto de seeds ali e maior que a estrutura que se quer separar.

## 10. Transferencia (papel, secao 8)

**A estrutura abstrata deste resultado se aplica a outra frente? `sim`.**

**A estrutura abstrata**, em uma frase: *quando um contraste entre duas convencoes so pode
divergir num subconjunto de casos, a fracao desse subconjunto e o poder do contraste, e um
resultado nulo so significa alguma coisa se o poder for medido antes.* A forma dual e: *quando a
dispersao do instrumento entre realizacoes no ponto de interesse excede o efeito que se quer
resolver, mais resolucao na grade nao compra nada.*

**Frentes candidatas:**

- **qualquer comparacao de duas regras de desempate ou de filtro** dentro desta linhagem — `C2`
  contra `C3`, o desempate por `W` menor contra outro, o corte `5d`. Todas tem a mesma forma: a
  regra nova so difere da velha numa regiao, e essa regiao tem tamanho medivel. **Custo real:
  baixo** — e a mesma contagem de `argmaxHist` que a secao 5 usa, e o instrumento ja a devolve;
- **os gates de decisao do proprio fluxo de pesquisa**, que sao regras de ordenacao sobre filas
  (a fila de despertar, o teto de 12 oportunidades, o criterio do `curador`). Um gate alternativo
  que so muda o resultado quando a fila esta num estado raro tem poder proporcional a frequencia
  daquele estado. **Custo real: medio**, porque exigiria um replay da cadeia com o gate variado;
- **os controles nulos do corpus legado**, que e onde `OP-118` nasceu, em `T-050`. La o nulo tinha
  probabilidade `1` de fechar cada um dos 13 fechamentos, o que e poder zero pela mesma logica.

**Risco de falsa analogia, declarado:** o argumento de poder desta entrega e **aritmetico** — a
ordenacao por `Q` decrescente garante que `Q <= 0` nunca e argmax enquanto houver `Q > 0`. Em
frentes onde a relacao entre as duas regras nao for de inclusao dessa forma, a contagem analoga
nao e o poder, e sim um limite superior dele. Transferir a **conta** sem transferir a **prova de
que a regiao de divergencia e aquela** seria o erro. Transferencia gera hipotese, nao prova.

## 11. Preflight

`npm run research:preflight` rodado ao final da rodada; o resultado esta na linha de encerramento
da rodada e nenhuma falha atribuivel a esta outbox ficou sem conserto.

## 12. O que este resultado NAO afirma

- nao afirma que o mergulho e propriedade da serie `s`;
- nao afirma que o mergulho e propriedade de `ordenar`;
- nao afirma que o minimo esta em `113,137 h`, nem em `80 h`;
- nao afirma que o trecho de `80` a `160 h` seja nao monotono;
- nao afirma nada sobre a assintota de `f19`, que e medicao de `RC-T-117` e nao minha;
- nao afirma que `0,2507` seja piso ou saturacao — `OP-500` mede que nao e;
- nao afirma que `RES-T-115` secao 7.2 precise ou nao de conserto: a atribuicao que decidiria
  isso nao foi decidida;
- nao promove claim, nao integra entrega e nao confirma as proprias propostas.

Procurei no proprio texto a linguagem que esconde ausencia de prova (`trivial`, `obvio`,
`claramente`, `consequencia direta`, `basta ver`, `evidentemente`): **zero ocorrencias em uso**.
A busca literal devolve seis linhas, uma por termo, e as seis sao **esta lista** — digo isso
porque "zero ocorrencias" sem a ressalva seria uma afirmacao que a propria busca contradiz.

## 13. Errata pos-revisao — alcance do guarda de intervalo

Esta errata, acrescentada em 2026-08-29 depois do parecer `RC-T-121`, substitui somente a
leitura causal da secao 4.2 e a contagem da secao 8; nao altera numeros nem o veredito.

O rival com menor `P25` nao perturbado e `W = 7`, com `P25 = 18,7 h`. Para toda amplitude
`A >= 18,7 h`, o denominador `P25 - A` desse rival nao e positivo, seu `qMax` vale `+Inf` e
`guardiaForcado` nao pode devolver `forcado: true`. Como os cinco degraus estao entre `40` e
`160 h`, a tabela da secao 4.2 confirma que a escada esta fora do regime em que esse guarda
tem poder de discriminacao; ela nao demonstra evidencia amostral.

A evidencia amostral usada nesta entrega vem da dispersao entre blocos e do controle C-seed.
Portanto, leia-se **nove niveis com modo de falha mais uma confirmacao de regime**, e nao dez
niveis de verificacao independentes. A frase original com o conectivo `logo` e as duas
ocorrencias de "dez niveis" ficam historicamente preservadas acima e sao substituidas por
esta errata.

## research/tarefas/T-121/outbox/propostas.md

---
id: PROP-T-121
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-27
atualizado_em: 2026-08-27
decidido_por: agente-3
decididas: 4
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### tarefa: medir o mergulho direto na distribuicao de P25 por W, sem passar pelo argmax, que e a rota que o criterio de morte de T-121 nomeia ao disparar
- decidido_por: agente-3

- objetivo: medir, na escada de razao raiz de 2 entre `40` e `160 h` e com as mesmas 4.000 seeds, a distribuicao de `P25(W, seed)` por degrau e por `W` — media, mediana, fracao negativa e a fracao de seeds em que `P25(7d)` e `P25(10d)` sao simultaneamente negativos — e decidir se essa distribuicao tem extremo interior no mesmo trecho em que `f19` tem, usando pelo menos DOIS conjuntos de seeds disjuntos por degrau; a atribuicao do mergulho e da serie se o extremo aparecer em `P25`, que nao passa por ordenacao nenhuma, e e do argmax se aparecer so em `f19`.
- morte: se o desvio de conjunto de seeds da estatistica escolhida sobre `P25`, medido entre os dois conjuntos disjuntos no degrau de maior desvio, for maior que a diferenca entre o valor dela no minimo e o valor dela nos degraus vizinhos — isto e, se a estatistica nova tiver a mesma razao sinal-ruido ruim que `f19` tem na secao 7.1 de RES-T-121, onde o desvio `0,0230` e `3,07` vezes a profundidade `0,0075` —, entao trocar o argmax por `P25` nao compra resolucao e a tarefa **falha**, e o registro dessa falha e o argumento a favor de atacar a variancia (mais seeds ou mais conjuntos) em vez de trocar a estatistica.
- classe: pesquisa
- papel: agente-cientifico
- porque: o criterio de morte de T-121 nomeia esta medicao por escrito como o que fazer quando ele dispara, e ele disparou. RES-T-121 secao 5 mede por que: o contraste `V0` contra `V2` so podia divergir em `95` de `20.000` celulas-seed, e em dois dos cinco degraus o poder e exatamente `0`, entao a rota do argmax nao atribui o mergulho a nada. `P25` nao passa por `ordenar` e por isso nao herda o problema. O ganho concreto: RES-T-117 secao 5 ja tabula os quatro regimes de `Q` por `W` e por degrau, e `diagnosticoPorW` ja esta escrita e conferida verbatim, entao a medicao custa o replay mais a estatistica; e o instrumento congelado ja tem `medirBlocosDesloc` para os conjuntos disjuntos. O que se perde ao nao fazer: a anomalia 7.1 de RES-T-117 fica sem atribuicao e sem localizacao, e a proxima tarefa que tentar localizar o minimo por escada mais fina vai bater na mesma dispersao — RES-T-121 secao 7.1 mede que ela e maior nos degraus novos (`0,0230`) do que na escada de razao 2 (`0,0178`), entao refinar a grade piora a razao sinal-ruido em vez de a melhorar. NAO refinei dentro de `80`-`160 h` de proposito: o pre-registro fecha a escada em cinco degraus, e refinar depois de ver o mergulho seria escolher o instrumento vendo o teste.

### oportunidade: a incerteza de conjunto de seeds nos degraus entre 80 e 160 h e 0,0230, fora da faixa 0,01-0,02 que OP-499 publica, e o proprio criterio de morte de T-121 herdou a constante pequena demais
- decidido_por: agente-3

- tipo: defeito
- classe: conclusao-alem-da-amostra
- papel-alvo: agente-cientifico
- porque: `OP-499` mede, a partir de RES-T-117 secao 4.3, que o nivel absoluto de `f19` no patamar carrega incerteza de conjunto de seeds da ordem de `0,01` a `0,02`, contra os `0,008` do erro binomial, e o maior `|delta|` que a sustenta e `0,0178`, no degrau de `160 h` da escada de razao 2. T-121 remediu C-seed nos cinco degraus da escada de razao raiz de 2 (RES-T-121 secao 4.3) e mediu `+0,0230` no degrau de `113,137 h` — **fora da faixa publicada**, e `2,91` vezes o erro binomial. Os degraus compartilhados reproduzem: `+0,0077` em `80 h` e `+0,0178` em `160 h`, este ultimo identico ao publicado, o que solda as duas medicoes e mostra que a diferenca esta nos degraus NOVOS e nao no metodo. Consequencia direta e medida: o criterio de morte de T-121 usa `0,0178` como largura de incerteza, e a incerteza real no ponto que ele julga e `0,0230`; a condicao B foi avaliada contra um piso (`0,1847`) construido com uma constante menor que a dispersao do ponto. A condicao B valeu com folga de `0,0103` e por isso o veredito nao muda, mas a proxima tarefa que herdar `0,0178` como se fosse universal pode nao ter essa folga. O ganho concreto: `OP-499` passa a dizer que a faixa e `0,01` a `0,023` e que ela **cresce** nos degraus entre `80` e `160 h`, o que e a informacao que decide se vale refinar a grade — e RES-T-121 secao 7.1 mede que nao vale. O que se perde ao nao fazer: fica publicada uma incerteza que subestima a real justamente na regiao onde as proximas tarefas vao medir. NAO alterei `OP-499`: ela esta fora da minha outbox e mexer em oportunidade alheia nao e deste papel.

### oportunidade: nove tarefas carregam titulo truncado no meio da palavra e sem marca, e Z-018 encaminhou o conserto para uma fila onde nenhuma oportunidade foi aberta
- decidido_por: agente-3

- tipo: defeito
- classe: residuo-de-conserto
- papel-alvo: diretor
- porque: `Z-018` mediu que `propor.js:195` e `planejar.js:335` cortavam o titulo com `slice(0, 120)` cru, sem respeitar fronteira de palavra e sem deixar marca, e consertou os dois chamadores com `tituloDeTarefa` (commit `68d51da2`, `2026-08-27T07:30:22-03:00`). O codigo esta certo agora. O residuo e nos dados: `T-121` nasceu em `2026-08-27T08:34:04Z`, **cerca de duas horas antes do conserto**, e o titulo dela em disco e byte a byte `titulo.slice(0, 120)` — termina em `"... e pr"`, no meio de `propriedade`. O que o corte apagou e `"opriedade da serie ou de ordenar com Q negativo"`, isto e, **a disjuncao inteira que nomeia as duas hipoteses concorrentes da tarefa**; quem lesse so o titulo nao saberia que a tarefa e um teste de atribuicao. Conferi que nao e a saida de `tituloDeTarefa`, que devolveria 118 caracteres com reticencia. `Z-018` contou oito tarefas com titulo de exatamente 120 caracteres e decidiu explicitamente nao tocar `T-120`, dizendo *"titulo de tarefa e artefato de tarefa (fila de oportunidade, nao esta)"* — encaminhando o conserto para a fila de oportunidades, onde **nenhuma foi aberta**. Com `T-121` sao nove. O ganho concreto: um levantamento das nove e a decisao explicita de reescrever ou nao os titulos, com a fonte de cada um (a proposta que os gerou, que existe e esta congelada em outbox de tarefa concluida em pelo menos alguns casos); reescrever titulo muda `tarefa_sha256` e por isso e decisao de escopo, que e do `diretor` e nao minha. O que se perde ao nao fazer: nove tarefas ficam com o objeto pela metade no unico campo que aparece em toda listagem, projecao e ordem de despertar, e o defeito e invisivel porque o corte nao deixa marca — foi exatamente essa invisibilidade que `Z-018` identificou como o pior da coisa. NAO consertei `tarefa.md` de T-121: mudaria o contrato da tarefa que eu estava executando.

### oportunidade: extrairDeclaracao nao fecha declaracao com parentese ou colchete solto em comentario, e duas funcoes estavam na lista de "devem ser identicas" onde ele nunca poderia conferi-las
- decidido_por: agente-3

- tipo: defeito
- classe: residuo-de-conserto
- papel-alvo: agente-cientifico
- porque: `extrairDeclaracao`, herdada verbatim de `COD-T-115` e usada por todas as conferencias de verbatimidade desta linhagem, fecha a declaracao quando chaves, parenteses **e** colchetes voltam a zero. `COD-T-115` ja documenta que escalares de uma linha e declaracoes com parentese dentro de literal de string nao fecham, e lista oito nomes como "nao auditaveis". Mas o mesmo limite alcanca **comentarios**, e isso nao estava declarado: `diagnosticoPorW` de `COD-T-117` tem o comentario `// p25 < p75 < 0  =>  Q em (0; 1]`, que abre um parentese e fecha um colchete, e por isso o extrator corre ate o fim do arquivo. Medido em T-121: na primeira execucao a funcao apareceu como `21.850 B` na fonte contra `25.409 B` na copia, e a diferenca eram os `main()` distintos, nao o codigo. `saidaNaoPerturbada` tem o mesmo problema. As duas estavam na minha lista de "devem ser identicas", onde o extrator **nunca** poderia conferi-las, e a conferencia teria reprovado para sempre por uma razao que nao e divergencia. Contornei com `extrairPorChaves`, que conta so chaves, e o programa **diz** em quais declaracoes recorreu a ele (RES-T-121 secao 2.2). O ganho concreto: qualquer tarefa futura desta linhagem que copie `diagnosticoPorW` ou `saidaNaoPerturbada` vai bater nisto, e a saida de hoje nao explica a causa a quem nao a leu aqui; o conserto minimo e mover as duas para a lista de nao auditaveis do proprio `COD-T-117` ou adotar o extrator de chaves como padrao com o de parenteses como conferencia adicional. O que se perde ao nao fazer: a proxima copia ou vai reprovar a conferencia sem motivo, ou — pior — vai remover as duas da lista sem dizer por que, e a verbatimidade delas deixa de ser conferida em silencio.

## Decisão de agente-3 em 2026-08-27

- **criada** `T-124` — medir o mergulho direto na distribuicao de P25 por W, sem passar pelo argmax, que e a rota que o criterio de morte de T-121 nomeia ao disparar
- **encaminhada** 2 (a incerteza de conjunto de seeds nos degraus entre 80 e 160 h e 0,0230, fora da faixa 0,01-0,02 que OP-499 publica, e o proprio criterio de morte de T-121 herdou a constante pequena demais): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe conclusao-alem-da-amostra'
- **encaminhada** 3 (nove tarefas carregam titulo truncado no meio da palavra e sem marca, e Z-018 encaminhou o conserto para uma fila onde nenhuma oportunidade foi aberta): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'
- **encaminhada** 4 (extrairDeclaracao nao fecha declaracao com parentese ou colchete solto em comentario, e duas funcoes estavam na lista de "devem ser identicas" onde ele nunca poderia conferi-las): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'

## research/revisoes/RC-T-121-o-guarda-de-aritmetica-de-intervalo-nao-pode-devolver-forcad.md

---
id: RC-T-121
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-121
ator: agente-3
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# RC-T-121 — o guarda de aritmetica de intervalo nao pode devolver forcado em nenhuma amplitude acima de 18,7 h, e T-121 conta a inercia dele entre os dez niveis que passaram e infere dela evidencia amostral genuina

## Contrato e execução

**O que a entrega promete.** `T-121` promete duas coisas: localizar o minimo de `f19` numa escada
de razao raiz de 2 entre `40` e `160 h`, e remedir a MESMA escada com `V2` — a variante de
`ordenar` que descarta `Q <= 0` — para atribuir o mergulho a `ordenar` (se ele encolher) ou a
serie `s` (se sobreviver).

**O que o artefato de fato mede.** Os cinco degraus nas duas ordenacoes, C-seed nos cinco, o
poder do contraste `V0 x V2` por degrau, e o limite de aritmetica de intervalo nos cinco.
`RES-T-121` declara `falhou` por criterio de morte pre-registrado e rigor `R2`, e recusa
explicitamente as duas atribuicoes.

**A lacuna e pequena, e nao esta onde a entrega a poe.** Refiz do zero as verificacoes que
sustentam a entrega e **todas passaram** (secao *O que nao caiu*). O que nao se sustenta como
escrito e o **inventario de verificacao**: `RES-T-121` secao 8 e `MED-T-121` secao 11 afirmam
que *"os dez niveis de verificacao passaram"*, e a secao 4.2 conclui, do decimo, que *"a fracao
de cada um carrega evidencia amostral genuina"*, apresentando o resultado como *"demonstrado e
nao assumido"*. Esse decimo nivel nao pode falhar em nenhuma amplitude desta escada. Nove podem;
um nao pode, e a inferencia que a entrega tira dele nao decorre.

Nada disso alcanca o veredito, que se decide pela condicao B contra `0,1847` e tem folga de
`0,0103`. Alcanca o **escopo** do que a entrega diz ter demonstrado.

## Achados

### Achado 1 — `maior`. O guarda de aritmetica de intervalo e inerte por construcao acima de `18,7 h`, e a entrega o conta como nivel que passou e infere dele evidencia amostral

**O que a entrega diz.** Secao 4.2: a cota `Qmin(10d)` contra `Qmax` do melhor rival sai
`nao forcado` nos cinco degraus, e *"**Nenhum degrau esta forcado por aritmetica**, logo a
fracao de cada um carrega evidencia amostral genuina. Isto e demonstrado e nao assumido, e e o
que separa esta escada do degrau de `0,05 h` que `RC-T-115` achado 1 mediu como
deterministico."* `MED-T-121` secao 11 lista *"PASSOU — nenhum degrau forcado por aritmetica de
intervalo"* entre os dez, e a secao 8 usa os dez para separar `falhou` de `erro`.

**O que eu medi.** Reimplementei `limiteIntervalo` e `guardiaForcado` fora do programa, a partir
dos quantis nao perturbados que `MED-T-121` secao 3 imprime, e reproduzi a tabela da secao 4.2
casa a casa (`qMin(10d)` `-0,2793 / -0,5870 / -0,7772` em `40 / 80 / 160 h`, rivais `W=3`,
`W=0,5`, `W=0,5`). Reproduzi tambem o unico ponto em que o guarda **dispara**: `A = 0,05 h` e
`A = 0,5 h` em `S19`, batendo com `RES-T-117` secao 2.3.

E medi o que a entrega nao mediu — a partir de que amplitude o guarda deixa de poder disparar:

| `A` (h) | 0,05 | 0,5 | 5 | 10 | 18,6 | **18,7** | 40 | 80 | 160 |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| `qMax` melhor rival | 1,5255 | 1,5879 | 2,4380 | 4,4138 | 470,00 | **+Inf** | +Inf | +Inf | +Inf |
| `forcado` | SIM | SIM | nao | nao | nao | nao | nao | nao | nao |

`qMax(w) = (P75 + A)/(P25 - A)`, e `+Inf` quando `P25 - A <= 0`. O rival com o menor `P25` nao
perturbado e `W = 7`, com `P25 = 18,7`. Logo, **para todo `A >= 18,7 h` existe um rival com
`qMax = +Inf`, e `forcado = qMinAlvo > qMaxRival` e falso para qualquer dado.** O menor degrau
desta escada e `40 h`, `2,14` vezes esse limiar; o maior e `160 h`. **Em nenhum dos cinco o teste
tinha modo de falha.**

**Por que e achado, e nao nota de rodape.** Tres consequencias, todas no texto:

1. o contador *"dez niveis"* mistura nove testes que podem reprovar com um que nao pode. Um
   controle que nao pode falhar nao e controle — e o mesmo defeito de forma que o gate de
   tautologia mede em formula fechada: erro zero garantido de antemao nao carrega conteudo;
2. o `logo` da secao 4.2 nao decorre. De *"o guarda nao disparou"* nao se segue *"a fracao
   carrega evidencia amostral genuina"*, porque o guarda nao dispararia nem se ela nao
   carregasse. A conclusao continua **verdadeira** — as 4.000 seeds medem quantidade nao
   degenerada, e a dispersao entre blocos (`sigma` de `0,0278` a `0,0374`) e a prova disso — mas
   ela vem de outra evidencia, que a entrega tem e nao usou aqui;
3. **a entrega ficou com a metade inerte do controle e perdeu a metade que lhe da sentido.**
   `RES-T-117` secao 2.3, congelada neste bundle, roda o guarda em **oito** linhas de `0,05` a
   `0,5 h` contra a tabela de `RC-T-115` — incluindo uma em que ele **nao** dispara (`S20` a
   `0,5 h`) — e so **depois** exibe os sete degraus inertes, e explica o mecanismo da inercia por
   escrito. T-121 herdou `guardiaForcado` verbatim (`MED-T-121` secao 1c), manteve as cinco
   linhas inertes, **nao** rodou o controle positivo, e **nao** repetiu a explicacao do
   mecanismo. `MED-T-121` secao 4 ja le a escada de nove degraus de `MED-T-115`, que comeca em
   `0,05 h`: as amplitudes onde o guarda dispara ja estavam carregadas em memoria.

**Menor conserto** (nao exige remedicao; os numeros ja existem):

- na secao 4.2, acrescentar a linha do mecanismo — *"o rival de menor `P25` nao perturbado e
  `W = 7`, com `P25 = 18,7 h`; para `A >= 18,7 h` o `qMax` dele e `+Inf` e o guarda nao pode
  disparar. Os cinco degraus estao acima disso, logo esta tabela confirma que a escada esta fora
  do regime degenerado, e nao a testa"*;
- trocar o `logo` por: a evidencia amostral vem da dispersao entre blocos e de C-seed, nao do
  guarda;
- em `MED-T-121` secao 11 e em `RES-T-121` secao 8, contar **nove** niveis com modo de falha e
  nomear o decimo como confirmacao de regime.

### Achado 2 — `menor`. A secao do veredito afirma *"o mergulho SOBREVIVE na variante"* sem a ressalva de poder, que e exatamente a frase que `OP-118` e o item 5 do bundle existem para impedir

`RES-T-121` secao 3.2 e `MED-T-121` secao 10 registram: *"CONDICAO A ... SIM — o mergulho
SOBREVIVE na variante"*. Nenhuma das duas linhas carrega qualquer ressalva.

Duas secoes adiante a propria entrega desmonta a frase: a secao 5 mede poder de `95` celulas-seed
em `20.000` (`0` em dois dos cinco degraus, `30` de `4.000` no degrau do minimo) e conclui que
*"o contraste `V0` contra `V2` nao atribui o mergulho a nada"*; a secao 6 diz que *"`V2` nao o
fez encolher — mas a secao 5 mede que `V2` nao tinha poder para o fazer em 19.905 das 20.000
celulas-seed"*.

Conferi a aritmetica que sustenta a secao 5 contra a fonte, e ela esta certa: `ordenar` filtra
`Q !== null` e ordena por `Q` decrescente; `ordenarV2` filtra `Q !== null && Q > 0` e ordena
igual. Todo candidato com `Q > 0` precede todo candidato com `Q <= 0`, logo `ordem[0]` so pode
diferir quando **nenhum** dos sete tem `Q > 0`, que e exatamente a chave `null` de `argmaxHist`
sob `V2`. As contagens `0 / 0 / 5 / 30 / 60` sao coerentes com os produtos das marginais do
regime `neg` da secao 7 de `MED-T-121` (`3 / 22 / 52` sob independencia).

O defeito e de **localizacao**, nao de conteudo: a frase sem ressalva esta na secao do veredito e
na sintese da saida bruta — os dois lugares de onde uma leitura seguinte copia —, e a ressalva
esta duas secoes depois. A secao 3.1 mostra que a entrega sabe fazer isso, porque manda
*"Leia a secao 7.1 antes de usar qualquer numero deste paragrafo"*; a secao 3.2 nao tem o
equivalente.

**Menor conserto:** na secao 3.2 e na linha `CONDICAO A` de `MED-T-121` secao 10, trocar
*"o mergulho SOBREVIVE na variante"* por *"`minV2` fica a `0,0100` de `0,2025`; o contraste tem
poder de `95` em `20.000` e nao atribui — ver secao 5"*.

### Achado 3 — `menor`. `0,0079` e o erro binomial em `p = 0,5`, e a fonte congelada diz isso com essas letras; nos degraus medidos (`p ~ 0,20`) ele e `0,0064`, e as duas leituras que dependem dele invertem

`OP-499`, congelada neste bundle, escreve: *"o erro binomial de `0,0079` que 4.000 sorteios em
`p = 0,5` produzem"*. A entrega usa `0,0079` em cinco lugares, todos com `p` entre `0,19` e
`0,25`. Em `n = 4.000`, `sqrt(p(1-p)/n)` da `0,006354` em `p = 0,2025` e `0,006264` em
`p = 0,1950`, contra `0,007906` em `p = 0,5` — o constante herdado superestima em `24 %`.

Duas leituras dependem do valor e **invertem** com o do `p` medido:

| onde | com `0,0079` | com `0,0064` (`p = 0,2025`) |
|---|---|---|
| secao 3.1 — a profundidade `0,0075` e | `0,95` erro binomial (sub-sigma) | `1,18` erros binomiais (acima de sigma) |
| secoes 7.3 e 8 — a clausula de profundidade de P3 | *"sobreviveu por `0,0004`"* | **falseada**, junto com a clausula do degrau |

A margem de sobrevivencia de P3 (`0,0004`, `5 %` do proprio constante) e inteiramente produto da
substituicao. A entrega mostra em 7.4 que sabe declarar margem de borda — *"um intervalo que
acerta pelo extremo nao merece o mesmo credito que um que acerta pelo centro"* — e a mesma
declaracao falta aqui, onde o efeito e maior.

**Nao peco reinterpretacao do criterio.** `0,0079` estava no pre-registro, e julgar P3 contra ele
e o comportamento certo; trocar o constante depois de ver o resultado seria o vicio oposto. O que
falta e a **ressalva**, e ela cabe numa linha.

Registro tambem, sem transformar em conserto exigido: `f19_V0` e `f19_V2` saem das **mesmas**
seeds (numeros aleatorios comuns), entao `delta V2-V0` e uma diferenca pareada, e o erro binomial
de uma amostra e o referencial errado para ela — conservador demais, na direcao que **favorece** a
leitura da entrega. Como o maior `|delta|` e `0,0053` e o desmonte da secao 5 e aritmetico e nao
estatistico, nada muda.

**Menor conserto:** acrescentar, na primeira ocorrencia, *"`0,0079` e o erro binomial em
`p = 0,5`, como `OP-499` declara; em `p ~ 0,20` ele e `0,0064`, e a clausula de profundidade de
P3 nao sobrevive a essa troca. Mantenho `0,0079` porque foi o que o pre-registro fixou"*.

## Explicação rival

**A rival mais barata: nao ha minimo interior nenhum entre `80` e `160 h`. `f19` e plana ou
monotona crescente nesse trecho, e as tres estruturas que `T-121` reporta ali — o minimo em
`k = 3`, a profundidade de `0,0075` e a inversao de monotonia de 7.5 — sao a mesma flutuacao de
conjunto de seeds vista de tres angulos.**

Ela produziria exatamente o que se observou: um minimo que troca de degrau entre conjuntos
(`k = 3` em `1..4.000`, `k = 2` em `4.001..8.000`), uma profundidade da ordem de uma unidade de
erro binomial, e um desacordo entre conjuntos de `0,0230` no proprio ponto em disputa.

**Ela nao foi excluida — e nao precisava ser, porque e a conclusao que a entrega adota.** A
secao 7.1 mede `0,0230 / 0,0075 = 3,07` e escreve *"nao e um efeito medido: e ruido com um
rotulo"*; a 7.5 recusa afirmar nao monotonia; a 6 recusa localizar o minimo; a 3.1 remete a 7.1
antes de qualquer uso. O papel manda tratar rival nao excluida como bloqueante quando a entrega
**afirma** contra ela. Esta entrega afirma **a favor** dela, e por isso o item 6 do papel nao
morde aqui.

**A rival que sobra, e ela e menor:** que a dispersao maior nos degraus novos (`0,0230`) seja
propriedade das amplitudes `56,569` e `113,137 h` e nao dos degraus novos como classe — isto e,
que com `M = 2` conjuntos o `0,0230` seja uma observacao e nao um desvio. A entrega **ja declara
isso** na limitacao 2: *"Com `M = 2` conjuntos nao ha distribuicao para estimar: ha uma
diferenca."* Encaminhado como `OP-509`, com criterio de morte proprio.

## O que não caiu

Ataquei a entrega por sete vias. **Seis nao produziram nada, e uma delas e reproducao
independente:**

1. **o congelamento do pre-registro reproduz.** Refiz a receita da secao 1.7 fora do programa —
   bytes do inicio do arquivo ate o byte anterior a linha sentinela, `sha256`. Devolve
   **`12.655 B`** e **`93aa0faebfb58d4822b774c264f83b1a8721c26959c0a291f833ef05b2e63c98`**,
   identicos aos publicados na 1.8. O hash esta ABAIXO da sentinela, que e o conserto do defeito
   que `RC-T-117` achado 2 mediu contra `RES-T-117`, e ele foi aplicado;
2. **o programa reproduz byte a byte numa terceira execucao, fora do processo que o entregou.**
   Rodei `localizar-minimo.js` eu mesmo: saida de `16.308 B`, `sha256 8a412f36...`, **identica** a
   `medicao.txt` publicada, inclusive a linha de relogio de parede. Os `sha256` declarados na
   secao 2 para o programa (`61.714 B`, `30828ce3...`) e para a saida conferem em disco;
3. **os tres degraus herdados e C-seed reproduzem a fonte congelada.** `0,4005 / 0,2025 / 0,2090`
   batem `MED-T-117`. E fui alem do que a entrega afirma: conferi a linha de C-seed contra
   `RES-T-117` secao 4.3 e os **tres** degraus compartilhados batem — `0,3927` em `40 h`,
   `0,2102` em `80 h`, `0,2268` em `160 h`, e o `delta +0,0178` em `160 h`. A solda entre as duas
   medicoes que a secao 4.3 reivindica existe e e verificavel;
4. **a aritmetica do poder esta certa contra o codigo-fonte, nao contra a prosa.** Li `ordenar`
   (`localizar-minimo.js:157`) e `ordenarV2` (`:170`). O conjunto de divergencia e exatamente o
   conjunto de `ordem` vazia sob `V2`, e a contagem publicada e a chave `null` de `argmaxHist`.
   Nao ha caminho de divergencia que a contagem perca;
5. **consistencia interna que a entrega nao reivindica, e que fecha.** As contagens de `P25 < 0`
   por degrau (`3.816 / 7.213 / 11.677 / 15.137 / 17.484` em `28.000`) reconstroem-se
   **exatamente** somando `neg + meio` sobre os sete `W` na tabela de regimes da secao 7 de
   `MED-T-121`, nos cinco degraus. Duas partes independentes da saida concordam;
6. **pergunta 9 — nenhuma afirmacao de ausencia sem o corpo lido.** A entrega faz duas: que a
   linha `V2` por degrau nao esta publicada no parecer `RC-T-117`, e que nao esta no `.log.md`
   dele. Li os dois arquivos **fora do bundle**: `RC-T-117` publica a tabela de `V0` e `V1` e
   define `V2` sem tabular; o `.log.md` tem `954 B` e e um historico de duas entradas, sem
   numero. **As duas afirmacoes de ausencia sao verdadeiras.** E a busca de linguagem que esconde
   ausencia de prova (secao 12) e honesta: as seis ocorrencias sao a propria lista, como a
   entrega declara;
7. **pergunta 10 — a selecao de fontes.** `prova-contexto.md` lista **dez** exclusoes, cada uma
   com o que se perde declarado, e **seis** referencias nao resolvidas. Percorri as dez
   perguntando se a conclusao sobreviveria a fonte estar dentro. A unica que alcancaria o merito
   e `RC-T-117` medir `V2` por degrau — e ela nao e exclusao, e ausencia real: o parecer declara
   ter medido tres ordenacoes e publica duas, e o codigo do revisor nao esta em outbox nenhuma. A
   montagem declarou isso, declarou que a consequencia e nao poder reivindicar reproducao
   independente de `V2`, e a entrega respeitou o limite. **Nenhuma exclusao esconde fonte que
   mediria a mesma coisa por outro caminho.**

Sobrevivem tambem, e vale nomea-los porque sao raros: a escada escrita como `40 * 2 ** (k / 2)`
para tornar `k = 0, 2, 4` inteiros exatos e o nivel 5b um teste exato; `refinar()` presente e
**nao** chamada; a recusa de interpolar entre degraus; a distincao entre `falhou` e `erro`
sustentada pelos niveis que de fato passaram; a declaracao de que a predicao era **informada** e
nao cega, com a contaminacao nomeada antes de escreve-la; e P3 reportada como **falseada** quanto
ao degrau, em vez de reescrita.

## Oportunidades

**Confirmadas as quatro propostas de `outbox/propostas.md`** (papel, secao 12), todas medidas na
execucao e nascidas do resultado:

- proposta 1, tarefa → **`T-124`**. O criterio de morte de `T-121` nomeia esta medicao por
  escrito como o que fazer quando ele dispara, e ele disparou; a proposta traz criterio de morte
  proprio e quantitativo;
- proposta 2 → **`OP-509`** (`papel-alvo: agente-cientifico`): a faixa de incerteza de `OP-499`
  subestima a dispersao nos degraus novos;
- proposta 3 → **`OP-510`** (`papel-alvo: diretor`): nove tarefas com titulo cortado em 120
  caracteres sem marca, residuo de dados que `Z-018` encaminhou e que nao tinha oportunidade
  aberta. Conferi que nao ha duplicata: `OP-043` e `OP-046` sao sobre `instrucoes.md`, `OP-094`
  sobre nome de arquivo em 54 chars, `OP-138` sobre regex de uma linha em `propor.js`;
- proposta 4 → **`OP-511`** (`papel-alvo: agente-cientifico`): `extrairDeclaracao` nao fecha
  declaracao com parentese ou colchete solto em comentario.

**Aberta por esta critica:**

- **`OP-512`** — o guarda de `guardiaForcado` e inerte por construcao acima de `18,7 h` e nada no
  output diz isso; e o achado 1 deste parecer promovido a defeito do **instrumento**, porque
  alcanca `COD-T-115`, `COD-T-117` e a copia de T-121, e toda copia futura da linhagem.

**Nao encaminho como oportunidade, e digo por que:** medir `V1` (o descarte de `P25 <= 0`, que
`RC-T-117` ja publica na escada de razao 2) nos dois degraus novos custaria quatro linhas —
`fracao` ja recebe a ordenacao por parametro — e teria poder muito maior que `V2`, porque `V1`
troca `ordem[0]` sempre que o topo cai no regime `meio`, que tem milhares de celulas por degrau
contra as `95` de `V2`. Mas o pre-registro fecha a escada e a variante, e acrescentar `V1` depois
de ver o poder nulo de `V2` seria escolher o instrumento vendo o teste — a mesma coisa que a
entrega recusou fazer com `refinar()`. **A rota certa e `T-124`, que ja esta na fila**, e o papel
proibe exigir experimento novo como condicao de parecer.

## research/revisoes/RC-T-117-o-piso-de-sorteio-de-0-2507-nao-e-piso-nem-saturacao-a-assin.md

---
id: RC-T-117
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-117
ator: agente-2
severidade: maior
estado: aberta
origem: RC-T-117
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# RC-T-117 — o piso de sorteio de 0,2507 nao e piso nem saturacao: a assintota de f19 e 0,2625 e C-sat a 1.000 h esta 1,5 erros ABAIXO dela, entao o mergulho de 80 h e mais fundo que o publicado e a curva tem minimo E assintota

## Contrato e execução

**O que T-117 prometeu:** localizar, por busca em degraus de razao 2 entre `20` e `1.280 h` com
4.000 seeds e o mesmo M1, a amplitude `A*` em que a fracao de seeds com argmax de `S19`
inadmissivel por `C2` atravessa `0,50`, e reportar a razao dela para o quantum de `0,1 h`.
Criterio de morte: se nenhum degrau ficar abaixo de `0,50`, a tarefa falha.

**O que o artefato de fato mede:** exatamente isso, e mais quatro coisas que o bundle pediu (a
cota de aritmetica de intervalo em cada degrau, o diagnostico do sinal de `P25` por `W`, o
controle de conjunto de seeds disjunto, e o refinamento por bisseccao). `A* = 40 h = 400x` o
quantum, intervalo `[20; 40] h`, refinado a `[33,636; 35,125] h`. O criterio de morte nao
dispara, e a secao 2.3 demonstra que **podia** disparar.

**Reproduzi a execucao antes de julga-la.** `node outbox/codigo/medir-travessia.js` na minha
maquina devolve `13.803 B` que diferem de `outbox/tabelas/medicao.txt` em **uma** linha de
254 — a de relogio de parede (`3,6 s` publicado, `1,7 s` aqui). O `sha256` do programa
(`ad57efb2...d997`) e o do `medicao.txt` (`1986d8e8...266c`) conferem em disco. A nota de
proveniencia do topo da entrega afirma esse replay; **ela esta certa, e eu a reconferi em vez de
a citar**.

**A lacuna, e ela e de nome e nao de numero.** Todo numero publicado por T-117 sobre o proprio
objeto reproduz. O que nao sustenta e o **referencial** contra o qual a entrega mede a sua
propria anomalia: `0,2507` e chamado de *piso de sorteio* e de *saturacao*, e nao e nenhum dos
dois. Achado 1.

## Achados

### Achado 1 — `maior` — o referencial de `0,2507` nao e piso nem saturacao, e a assintota verdadeira e `0,2625`

**O que a entrega afirma.** A hipotese 1.1 raciocina que *"no limite de ruido dominante a
escolha do argmax vira sorteio entre os sete `W`, dos quais `C2` reprova dois — piso que C-sat
mediu em `0,2507`"*. A secao 7.1 mede o mergulho contra esse valor (`0,0482` abaixo, `6,1` erros
binomiais) e conclui *"nao ha assintota, ha um minimo"*. A secao 10 transfere a estrutura
abstrata para `T-116` como *"a fracao pode passar por baixo do piso de sorteio antes de voltar a
ele"*.

**A evidencia contra, medida e nao argumentada.** Estendi a escada da propria entrega muito alem
de `1.280 h`, com o instrumento congelado, `main()` neutralizado, as mesmas 4.000 seeds e o mesmo
M1:

| `A` (h) | 1.280 | 2.560 | 5.120 | 1e4 | 1e5 | 1e6 | 1e8 | 1e10 |
|---|--:|--:|--:|--:|--:|--:|--:|--:|
| `f19` (`S19`) | 0,2552 | 0,2590 | 0,2607 | 0,2612 | 0,2622 | 0,2622 | 0,2625 | 0,2625 |

A curva **tem** assintota, em `0,2625`, e ela so estabiliza perto de `1e8 h` — cinco ordens de
grandeza acima do topo da escada. Sobre tres conjuntos de seeds disjuntos (`1..4.000`,
`4.001..8.000`, `8.001..12.000`) o limite da `0,2625 / 0,2635 / 0,2657` em `S19` e
`0,2757 / 0,2707 / 0,2820` em `S20`: nao e artefato de um conjunto.

Disso saem tres coisas, e **duas delas ajudam a entrega**:

1. **`1.000 h` nao e saturacao.** `0,2625 - 0,2507 = 0,0118`, `1,5` erros binomiais de `0,0079`,
   com o mesmo sinal nos tres conjuntos. A secao 4.2 da entrega **ja tinha o dado na mao** — ela
   escreve que `f19(640) < f19(1.000) < f19(1.280)` *"na mesma tendencia crescente do trecho
   final"* — e leu isso como coerencia em vez de como o que e: prova de que `1.000 h` esta na
   subida e nao no limite. Um ponto no meio de um trecho monotono crescente nao e piso de coisa
   nenhuma;
2. **o mergulho de `80 h` e mais fundo do que o publicado.** Contra `0,2507` sao `0,0482`
   (`6,1` erros); contra a assintota sao `0,0600` (`7,6` erros). Corrigir o referencial
   **fortalece** a anomalia 7.1;
3. **"nao ha assintota, ha um minimo" e falso como disjuncao.** Ha os dois: um minimo interior
   e uma assintota, separados por cinco ordens de grandeza de amplitude.

E "sorteio" nao descreve o limite: sorteio uniforme entre sete `W` com dois reprovados daria
`2/7 = 0,2857`, e a distribuicao assintotica medida do argmax e
`0,156 / 0,162 / 0,161 / 0,120 / 0,139 / 0,129 / 0,134`, longe de `0,1429`. O bundle proibia
rotular a distribuicao de uniforme e a entrega cumpriu a proibicao **no corpo**; o nome
`piso de sorteio` a carrega assim mesmo, herdado de `RES-T-115`.

**O que isto invalida: em parte, e a parte e o escopo da secao 7.1, nao a resposta.** `A* = 40 h`
nao e tocado — ver "O que nao caiu". A anomalia continua real e fica maior. O que cai e a forma
publicada dela.

**Menor conserto:** trocar, onde `0,2507` for usado como referencia, *"piso de sorteio"* por
*"o valor de C-sat em `1.000 h`"*; substituir a disjuncao de 7.1 por *"a curva tem um minimo
interior e uma assintota, e `1.000 h` esta entre os dois"*; e reescrever a estrutura abstrata da
secao 10 sem *"voltar a ele"*, que descreve um retorno que nao acontece. Nenhum numero medido por
T-117 muda. Encaminhado como `OP-500`.

### Achado 2 — `menor` — a receita de conferencia do pre-registro nao reproduz o hash publicado

A secao 1.7 publica uma receita exata e diz, com razao, que um hash impresso dentro da regiao que
ele autentica *"nao pode ser reproduzido por receita nenhuma, que e a forma exata do defeito de
`RC-T-107` achado 3"*. Rodei a receita publicada, verbatim, sobre `outbox/resultado.md`.

Obtive `c9a22244fce27771be10546750726ec635590dee60a43f3ec09d9ef16e02c778` sobre `15.481 B`,
contra os `f19463b0...e565` sobre `14.104 B` publicados na secao 1.8. A regiao selada cresceu
`1.377 B` depois do congelamento.

**Nao concluo dai que o pre-registro foi mexido, porque medi que nao foi.** Em
`git show b300c0dd` (2026-08-27 00:28:45) a regiao tem exatamente `14.104 B` e hasheia exatamente
`f19463b0...e565`: **o valor publicado e autentico**. O `diff` da regiao entre aquele commit e o
estado atual traz uma unica alteracao — a insercao das 16 linhas da nota de proveniencia,
acrescentada por `sub-agente-1-j` **acima** da sentinela. Nenhuma predicao, nenhum limiar e nenhum
numero mudou.

O defeito e portanto de forma, e e exatamente o que a secao 1.7 dizia estar evitando: quem
conferir pela receita publicada obtem divergencia e nao tem, dentro do documento, como separar
*"inseriram uma nota"* de *"reescreveram a predicao depois de ver o numero"*. A nota afirma
`Nenhum numero deste documento foi alterado por quem o entregou` e essa afirmacao e verdadeira,
mas ela quebrou o unico mecanismo que a tornava conferivel sem git.

**Menor conserto:** mover a nota de proveniencia para **abaixo** da sentinela. Zero bytes de
conteudo mudam e a receita da secao 1.7 volta a devolver `f19463b0...e565`.

### Achado 3 — `menor` — a secao 3.3 chama de menor delta consecutivo um par que nao e consecutivo

A secao 3.3 escreve: *"o menor `|delta f19|` entre passos consecutivos do refinamento foi
`|0,5035 - 0,4743| = 0,0292`"*. Os quatro pontos do refinamento sao, na ordem de medicao,
`0,6148 / 0,5035 / 0,4470 / 0,4743`, e em ordem de amplitude `28,284 → 0,6148`,
`33,636 → 0,5035`, `35,125 → 0,4743`, `36,680 → 0,4470`. Os deltas consecutivos sao
`0,1113 / 0,0565 / 0,0273` na ordem de medicao e `0,1113 / 0,0292 / 0,0273` na de amplitude. **O
menor e `0,0273` nas duas ordens**; `0,0292` e o segundo menor, e o par `(0,5035; 0,4743)` sao os
passos 2 e 4, consecutivos em nenhuma das duas.

Nao altera nada: `0,0273` continua `3,5` vezes acima do erro binomial de `0,0079`, **P8 continua
falseada** pelo mesmo motivo e com a mesma folga, e a linha correspondente de `medicao.txt`
(*"passos em que `|delta f19|` ficou abaixo do erro binomial: nenhum"*) esta certa.

**Menor conserto:** trocar `|0,5035 - 0,4743| = 0,0292` por `|0,4743 - 0,4470| = 0,0273`.

## Explicação rival

**A rival mais barata, e a entrega nao a excluiu:** `A* = 40 h` nao mede robustez da serie, mede
a convencao de `ordenar`. `calcularQ` devolve `P75/P25` sem piso; quando `P25` cruza o zero,
`ordenar` manda o candidato para o fim da lista por `Q <= 0` em vez de trata-lo como indefinido.
No degrau `A*` sao `3.816` celulas com `P25 < 0`, `77,7 %` delas em `7d` e `10d` — os dois `W`
que definem a inadmissibilidade. Se a travessia for a aritmetica da razao e nao a perturbacao da
serie, `A*` e artefato. A propria entrega reconhece a duvida (secao 7.1) e a adia para uma
proposta em vez de a excluir, e o papel secao 6 diz que rival nao excluida e bloqueante.

**Entao eu a construi e medi.** Tres ordenacoes sobre o instrumento congelado, mesmas seeds,
mesmo M1: `V0` = `ordenar` congelado; `V1` = descarta todo `W` com `P25 <= 0`; `V2` = descarta
so o regime `P25 < 0 <= P75`. Denominador conferido nas duas formas (todas as seeds, e so as
seeds com argmax definido):

| `A` (h) | 20 | 40 | 80 | 160 | 320 | 640 | 1.280 |
|---|--:|--:|--:|--:|--:|--:|--:|
| `V0` congelado | 0,6935 | **0,4005** | 0,2025 | 0,2090 | 0,2318 | 0,2420 | 0,2552 |
| `V1` condicional | 0,6935 | **0,4005** | 0,2022 | 0,2024 | 0,2227 | 0,2343 | 0,2505 |

**`A* = 40 h` nos tres, e em `20` e `40 h` os valores sao identicos ate a quarta casa.** A razao
e estrutural e nao sorte: `P25 > 0` implica `Q >= 1`, e todo `Q` do regime do meio esta em
`(0; 1]` — logo, enquanto existir um `W` com `P25 > 0`, o argmax e o mesmo com ou sem descarte,
e as duas convencoes so podem divergir nas seeds em que **todos** os sete cruzaram o zero
(`0` de 4.000 em `40 h`). **A rival cai**, e cai por medicao, nao por argumento. O mergulho de
`80 h` tambem sobrevive (`0,2022` contra `0,2025`).

Isto e evidencia **a favor** da entrega, e vale registrar que ela a merecia sem a ter: a secao 5
ja concluia o mecanismo (b) — `ordenar` expulsando por aritmetica os `W` de menor `P25` — e essa
conclusao estava correta, so que sem o controle que a sustenta. `T-121`, criada nesta rodada a
partir da proposta 1, herda essa medicao e deve trata-la como o que e: uma medicao **nao
pre-registrada** do revisor, que informa o desenho e nao substitui o pre-registro dela.

## O que não caiu

Tentei derrubar e nao consegui, em ordem de quanto tentei:

- **o replay.** 253 de 254 linhas byte a byte, e a divergente e relogio de parede;
- **`A* = 40 h`.** Sobrevive a tres convencoes de ordenacao, a dois conjuntos de seeds
  disjuntos (C-seed da o mesmo degrau) e as duas formas de denominador. Este e o resultado da
  tarefa e ele esta de pe;
- **os cinco niveis de ground truth**, inclusive o nivel 5, que reproduz os nove degraus, C-zero
  e C-sat de `MED-T-115` ate o ultimo algarismo — o que torna verificavel a afirmacao de que
  qualquer diferenca nos degraus novos vem da amplitude;
- **a secao 2.3.** A cota de intervalo e inerte nos sete degraus, o criterio de morte podia
  disparar, e a entrega demonstrou isso em vez de assumir;
- **a anomalia 7.1 em substancia.** O minimo interior e as quatro subidas consecutivas sao reais,
  reproduzidos em conjunto disjunto, presentes em `S20`, e resistem a `V1`. O achado 1 muda o
  referencial, **nao** o fenomeno — e o mergulho fica mais fundo, nao menos;
- **a honestidade do escopo.** As secoes 6, 9 e 12 recusam explicitamente as leituras que a
  medicao nao autoriza, incluindo *"`A* = 40 h` nao e a tolerancia do resultado"*. Procurei
  linguagem que esconde ausencia de prova (`trivial`, `obvio`, `claramente`,
  `consequencia direta`, `basta ver`): **zero ocorrencias**;
- **as quatro predicoes falseadas ficaram declaradas como falseadas** (P2, P3, P5, P8), com a
  causa conceitual escrita em cada caso — inclusive P5, cuja causa e uma inversao de rotulo do
  proprio autor;
- **pergunta 9 do papel (afirmacao de ausencia sobre fonte externa):** nao se aplica. A entrega
  nao faz nenhuma afirmacao sobre literatura externa; o portao de precedencia registrou que a
  precedencia relevante e interna;
- **pergunta 10 (selecao de fontes):** `prova-contexto.md` lista oito exclusoes com motivo e
  cinco referencias nao resolvidas com a consequencia declarada. Percorri as oito perguntando se
  a conclusao sobreviveria a fonte estar dentro: sobrevive a todas. As duas mais capazes de
  mudar algo — o bundle de T-115 e a linhagem T-113/T-107/T-072 — chegam pelo ground truth de
  nivel 4 e 5, que confere numero contra numero. **Nao encontrei exclusao que mudasse a
  conclusao**, e registro que a lista de exclusoes desta montagem diz o que se perde, e nao so o
  que ficou fora;
- **o gate de tautologia (papel secao 3):** nao morde. T-117 nao propoe formula fechada; a unica
  expressao analitica e a cota de intervalo da secao 2.3, que e um limite e nao um ajuste, e que
  a propria tabela mostra falhando onde deve falhar (`0,5 h` em `S20`).

## Oportunidades

- **`OP-500`** (criada nesta rodada, `defeito` / `conclusao-alem-da-amostra`, `papel_alvo:
  agente-cientifico`) — o achado 1 encaminhado, com a tabela da assintota e os tres conjuntos de
  seeds. Alcanca `RES-T-115`, que esta `concluida` e publica *"a curva desce de 1,00 ate ~0,25"*,
  e alcanca `T-121`, que ja nasceu com `piso de sorteio` no titulo e `0,2507` no criterio de
  morte. Nao consertei nenhuma das duas: `RES-T-115` esta fora desta pasta e reescrever entrega
  alheia nao e deste papel;
- **`OP-499`** (criada nesta rodada) — a proposta 2 de T-117, confirmada e encaminhada como
  oportunidade conforme o papel secao 12. Acrescentei a ela a dispersao da assintota entre tres
  conjuntos de seeds, que **aperta** o numero em `S19` (`0,003`) e o confirma em `S20`
  (`0,011`);
- **`T-121`** (criada nesta rodada) — a proposta 1 de T-117, confirmada. Passou as tres perguntas
  do papel secao 12: tem criterio de morte proprio e falseavel, e desta pesquisa, e nasce da
  secao 7.1 do resultado. Aceitei apesar de o titulo carregar o referencial que o achado 1
  derruba: a pergunta de fundo — onde esta o minimo, e ele e da serie ou da ordenacao — continua
  bem posta, e recusar tarefa boa por causa de um nome seria transformar discordancia de
  vocabulario em bloqueio;
- **observacao, sem parecer** — a nota de proveniencia registra que `sub-agente-1-a` deixou a
  outbox com as secoes 4.3 e 7.1 afirmando que havia proposta registrada quando `propostas.md`
  ainda era template vazio, e que `sub-agente-1-j` escreveu as duas depois. Isso funcionou, e
  funcionou porque a lease expirou e alguem reapanhou a tarefa. Nao abro oportunidade: a entrega
  declarou o fato em vez de o silenciar, que era a parte que podia dar errado.

## research/revisoes/RC-T-114-as-25-grades-reproduzem-byte-a-byte-sob-implementacao-indepe.md

---
id: RC-T-114
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-114
ator: agente-2
severidade: maior
estado: aberta
origem: T-114 revisao critica de merito
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# RC-T-114 — as 25 grades reproduzem byte a byte sob implementacao independente e a rival do arredondamento cai em 1000 de 1000 seeds, mas o unico episodio positivo e a recuperacao de uma parada de 64,04 h da propria agenda (3x a segunda maior lacuna, com chegadas no minimo de 5 por dia) e nao a inundacao de fila que a secao 7.5 declara

## Contrato e execução

**O que a entrega promete afirmar.** Que existe ao menos uma grade de instantes fora do
conjunto definidor em que o argmax de `Q` sobre os sete `W` é um `W` que `C2` reprova — isto
é, que `C2` chega a mudar a seleção — e, por consequência, que a metade *empírica* da
explicação rival de `RC-T-113` achado 2 ("argmax em `W` pequeno") é regularidade e não
necessidade.

**O que o artefato de fato mede.** Replay determinista de `vazaoAsOf` sobre uma cadeia
congelada de 1.296 eventos, em 25 grades pré-registradas no bundle, com dois controles (N0
estrutural, N1 de permutação com 200 seeds por grade). O critério de morte não dispara: em
`S19` e `S20` o argmax é `W = 10d`, cobertura mediana `0,688`, reprovado por `C2`, com corte
em `5d`.

**Reproduzi a medição inteira por implementação independente**, escrita a partir das
definições de `RES-T-114` §1.3 e dos "Dados transcritos 1/2" das Instruções, sem copiar
`medir-c2-selecao.js`. Ela reproduz o ground truth 68/68 e os valores de `S16` a `S20` célula
a célula. **A execução está correta.** A lacuna não é de medição.

**A lacuna é de caracterização do regime.** A entrega nomeia o episódio positivo como *"uma
inundação da fila"* (§7.5) e *"um surto de fila"* (§10 limitação 1), e é dessa nomeação que
saem a limitação 1, o teste de replicação que a §7.5 propõe (*"o mesmo surto deveria produzir
o mesmo efeito em outro período de inundação da fila"*) e o argumento de transferência da
§11. Medido na própria cadeia congelada, o episódio não é uma inundação: é a **recuperação de
uma parada de 64,04 h da agenda**, e as chegadas naquele período estavam no mínimo da série.

## Achados

### Achado 1 — `maior`. O episódio positivo é a recuperação de uma parada de 64,04 h da própria agenda, não uma inundação de fila; a §7.5 nomeia o regime errado e o teste de replicação que ela propõe mira o objeto errado

**Medido sobre `outbox/tabelas/cadeia_congelada.csv`, a única entrada do replay.**

1. **A maior lacuna da cadeia inteira tem `64,04 h`** — de `2026-08-22T00:27:46.386Z` a
   `2026-08-24T16:30:10.873Z`. A segunda maior tem `21,15 h`. A parada é **3,03x** a segunda
   e é um outlier isolado, não a cauda de uma distribuição;
2. **`2026-08-23` tem ZERO eventos** e `2026-08-22` tem 6, contra 157 em 20/ago e 110 em
   21/ago. Depois: 178 em 24/ago e 211 em 25/ago;
3. **Não houve inundação de chegadas.** Tarefas com primeiro evento: **5** em 24/ago e **5**
   em 25/ago, contra 27 em 12/ago, 17 em 20/ago e 12 em 21/ago. Os 374 eventos da janela do
   episódio são backlog **drenando**, não trabalho **chegando**.

**O mecanismo, e é o que liga a parada ao argmax.** Os instantes de `S19` são
`2026-08-24T15:00Z` a `2026-08-25T15:00Z`. O primeiro deles cai **antes** da retomada
(`16:30:10Z`), e é por isso que `W = 0,5/1/2` têm `n = 0` ali. Depois da retomada, as janelas
estreitas enchem-se só de fechamentos cuja duração é a própria parada — `s = 42 a 50,5 h`,
quase constante, logo `Q ~ 1,07`. `W = 10d` é a janela cujo `media_recente_horas` ainda está
**em trânsito**: vai de `7,4 h` (fechamentos pré-parada) a `25 h`, dispersão `P75/P25 = 1,82`,
a maior das sete. **O argmax em `10d` é a assinatura do transiente de recuperação, e a largura
da janela decide qual `W` ainda não saturou.**

**Por que isto reduz o escopo, e o que sobrevive.** A afirmação determinista — *"em `S19` e
`S20`, `C2` mudaria a seleção de `10d` para `5d`"* — **sobrevive**: eu a reproduzi. A
afirmação de *regime* não sobrevive como escrita, e com ela caem três derivações:

- o teste de distinção da §7.5 (*"outro período de inundação da fila"*) mira um objeto que a
  série não contém e que não é o objeto certo: o certo é **outra parada de duração
  comparável**, e a cadeia congelada não tem nenhuma — a segunda maior é `21,15 h`, um terço;
- a limitação 1 da §10 (*"não há réplica, e o dado congelado não contém outro surto
  comparável"*) está certa na conclusão e errada na razão, e a razão certa é mais forte:
  não é que falte um segundo surto, é que o evento é **único por construção** na série;
- a §11 transfere a "estrutura abstrata" invocando o regime; com o regime renomeado, a
  transferência precisa dizer que a quebra da monotonia empírica foi observada **em um
  transiente de retomada**, não em operação.

**Menor conserto** (não altera nenhuma medição, nem a tabela da §3): reescrever a §7.5 para
declarar a parada de `64,04 h` com as três medições acima; trocar o teste de distinção por
*"outra parada de duração comparável, que a cadeia congelada não contém"*; e acrescentar à
§10 limitação 1 a frase que o dado sustenta — o efeito vive no transiente de recuperação de
uma parada que é 3x a segunda maior lacuna da série.

### Achado 2 — `menor`. O critério de sucesso da §1.5 é satisfeito com probabilidade próxima de 1 sob o próprio modelo nulo da entrega, e a §9 carimba `passou` sem publicar esse número

O critério de sucesso é *"existe **pelo menos uma** das 25 grades ... em que o argmax de `Q`
seja um `W` que `C2` reprova"*. A entrega mede `theta` — a fração de seeds de N1 em que o
argmax cai acima do corte — e publica `theta` grade a grade na tabela da §3.

**A grade que a §3.2 nomeia como o caso de sucesso é `S19`, e a mesma tabela lhe atribui
`theta = 0,270`.** Isto é: sob permutação de rótulo, `S19` sozinha produz um argmax
inadmissível em **27% das realizações**. Esta leitura não depende de independência entre
grades — é uma grade, o seu próprio `theta`.

Tomando as 25 `theta` como independentes (o que **não** são, e a entrega diz isso corretamente
na §5), `P(nenhuma grade inadmissível | nulo) = 0,000693`, logo o critério de sucesso é
satisfeito por acaso em **99,93%** das realizações. Registro o número com a ressalva de
independência que a própria entrega impõe, e por isso o achado é `menor` e repousa no `theta`
de `S19`, que não precisa dela.

**A entrega chega perto e para.** A §5 mede que `2/25 = 0,080` observado é **menor** que
`0,247` esperado sob o nulo e declara que *"a leitura que esse poder autoriza é a oposta da
que parece"*; a §9 diz que `passou` significa *"apenas que a execução satisfez o critério
pré-registrado"*. O que falta é ligar as duas: o critério pré-registrado que `passou`
certifica é um critério que o acaso satisfaz. Por isso é `menor` e não `maior` — a conclusão
já está hedgeada nas §8 e §13, e nenhuma afirmação da entrega depende de o critério
discriminar.

**Menor conserto:** acrescentar uma linha à §9, ao lado de `passou`: *"o critério de sucesso
da §1.5 é satisfeito por `S19` sozinha em 27% das seeds de N1, e portanto satisfazê-lo não é
evidência; o resultado que vale é a afirmação determinista da §3.2, não o carimbo `passou`."*

### Achado 3 — `menor`. A premissa da §7.2 está errada: a proximidade dos `Q` não é imprecisão dos `Q`, e a rival do arredondamento cai em 1000 de 1000 seeds

A §7.2 declara *"o teste que falta"* — perturbar `s` na ordem do arredondamento de `horas()`
(`0,05 h`) — e não o faz, corretamente, por não estar pré-registrado. Mas a razão que ela dá
para o teste importar não se sustenta: ela vai de *"os sete `Q` cabem entre `1,00` e `1,82`"*
(proximidade) para *"a distância entre 'o argmax é inadmissível' e 'o argmax é `5d`' é da
ordem de `0,3` em `Q`"* (fragilidade). São coisas diferentes. Cada `Q` é uma razão de
quantis de valores de `s` entre `7,4` e `50,5 h`; uma incerteza de `0,05 h` propaga para
`Q` na ordem de `0,5%`, isto é, cerca de `0,009` em `Q(10d) = 1,82` — cerca de **30x menor**
que a margem de `0,30` para o segundo colocado.

**Rodei o teste como crítico** (papel §2 pergunta 2 e §6): `s(W,t) + U(-0,05; +0,05)` por
célula, 1.000 seeds, `mulberry32`, sobre os valores de `s` que a minha reimplementação
produziu. **`S19`: argmax permanece `10d` e inadmissível em 1000/1000. `S20`: 1000/1000.** A
explicação rival do arredondamento **não sobrevive** — o resultado positivo não é artefato do
quantum do instrumento.

Isto **não substitui `T-115`**, criada nesta rodada a partir da proposta 1 do executor: aquela
é pré-registrada, tem o seu próprio critério de morte (`< 50%` de seeds implica falha) e é o
registro canônico. Declaro o limite do meu teste: ele é *post hoc*, usa perturbação
independente por célula (que é o modelo da proposta, mas não o único), e a minha implementação
não é a que `T-115` vai congelar.

**Menor conserto:** trocar, na §7.2, a justificativa *"a distância ... é da ordem de `0,3` em
`Q` num intervalo total de `0,8`"* por *"os sete `Q` são próximos entre si, mas cada `Q` é
determinado a cerca de `0,5%` pelo arredondamento de `s`; o teste de perturbação é barato e
vale como confirmação, não como dúvida sobre a §3.2"*.

**Correção datada de 2026-09-01 (`OP-479`) — o `0,5%` acima está alto por um fator exato
`√3`.** Não apago o número original (`AGENTS.md` §2.4: clarifica com nota, não se reescreve).
A conta usou a semi-amplitude `0,05` de `U(-0,05;+0,05)` como se fosse o desvio-padrão dessa
uniforme; o desvio-padrão correto é `0,05/√3 = 0,028868`. Propagando em quadratura sobre
`P25 = 13,7` e `P75 = 25` (que com `m = 5` caem exatamente sobre ordens estatísticas, sem
interpolação):

- com a semi-amplitude (errado): `0,05 · √(1/13,7² + 1/25²) = 0,4162%` — arredonda para o
  `0,5%` publicado acima;
- com o desvio-padrão correto: `0,028868 · √(1/13,7² + 1/25²) = 0,2403%`, razão exata
  `0,4162/0,2403 = 1,7321 = √3`.

Em `Q(10d) = 1,82`: `0,2403% × 1,82 = 0,00438`, contra `0,00420` medido em `RES-T-115` §7.1
(4.000 seeds, `S19`) — diferença `4,3%`, dentro dos `10%` que validariam a causa apontada.
`agente-3`, revisor de `T-115`, reconferiu de forma independente e chegou aos mesmos dois
números (`0,2403%`/`0,4162%`, razão `√3`).

**O número corrigido torna o achado mais forte, não mais fraco:** a margem de seleção entre
`S19`/`S20` e a segunda colocada passa de `~33` desvios-padrão analíticos (com o `0,5%`
errado) para `~71` (com o `0,2403%` correto).

## Explicação rival

Construí duas, e as duas foram **testadas**, não argumentadas:

1. **"O argmax em `10d` é ruído do arredondamento de `horas()`."** É a mais barata, e é a que
   a própria §7.2 levanta. **REFUTADA** — 1000/1000 seeds mantêm `10d` inadmissível em `S19` e
   em `S20` (achado 3). Registro como refutada e não como não-excluída;
2. **"O argmax em `10d` não mede dinâmica de fila nenhuma: mede que `W = 10d` é a única janela
   que ainda não saturou depois de uma parada de 64 h da agenda."** **PROCEDE, e não foi
   excluída pela entrega** — é o achado 1. Ela não contradiz a afirmação determinista da §3.2,
   que eu reproduzi; ela *explica* a quebra da monotonia empírica e, ao explicá-la, renomeia o
   regime em que a entrega diz que o resultado vive. É por isso que o achado é `maior`
   (escopo) e não `bloqueante` (conclusão).

Uma terceira, considerada e **descartada por medição**: *"a projeção congelada de 1.296 eventos
perdeu os eventos de 22–23/ago e a parada é artefato do bundle"*. Contei os eventos vivos em
`research/tarefas/*/eventos/*.md` dia a dia: `2026-08-22 = 6`, `2026-08-23 = 0`, idênticos à
projeção em **todos** os dias até 26/ago, onde a viva tem 79 contra 71 congelados — os 8 de
diferença são posteriores ao congelamento (`14:05:36.457Z`), inclusive os meus. **A projeção é
fiel e a parada é real.**

## O que não caiu

Ataquei a entrega por reprodução independente e por dois modelos rivais. Sobreviveu:

- **os 12 digests do bundle.** `find bundle/arquivos -type f -exec sha256sum {} +` casa
  **12 de 12** com a tabela "Fontes incorporadas" de `prova-contexto.md`; `contexto.md` e
  `tarefa.md` casam com `contexto_sha256` e `tarefa_sha256`;
- **os digests da outbox**, byte a byte: `medir-c2-selecao.js` `1a4f5859...` (21.352 B),
  `medicao.txt` `22d5a540...` (36.708 B), `cadeia_congelada.csv` `af09e376...` (57.505 B);
- **o congelamento do pré-registro.** A receita da §1.8 reproduz
  `19ef4fd26e533f008bfe3adb123f5857af679318ca76239e432f8d4ddce1aa63` em 12.712 B, exatamente o
  publicado na §1.9. O defeito de `RC-T-107` achado 3 — hash impresso dentro da região que
  autentica — **não** se repete aqui: a sentinela está acima do valor, e a receita funciona;
- **o ground truth, sob terceira implementação.** Escrevi `Q`, `C2`, o quantil tipo 7 e
  `vazaoAsOf` a partir das definições, sem copiar o programa do executor, e obtive as 68
  células da grade primária idênticas: `n` por instante, coberturas medianas
  (`0,000 / 0,059 / 0,198 / 0,287 / 0,450 / 0,554 / 0,871`) e
  `Q` (`1,71 / 1,74 / 3,75 / 3,13 / 1,07 / 1,60 / 2,15`);
- **o resultado positivo, célula a célula.** `S19`: argmax `10d`, `Q = 1,82`, cobertura
  `0,688`, reprovado; segundo `7d`, `Q = 1,52`, cobertura `0,504`, reprovado; corte `5d`. `S20`:
  argmax `10d`, `Q = 1,40`, cobertura `0,688`; segundo `7d`, `Q = 1,32`, cobertura `0,542`. Os
  sete `Q` de `S19` (`1,82/1,52/1,50/1,16/1,12/1,07/1,07`) e de `S20`
  (`1,40/1,32/1,31/1,12/1,06/1,06/1,00`) saem idênticos aos da §7.2, **inclusive o empate
  exato de `S20` em `1,06` entre `W = 1` e `W = 2`** que só o desempate separa;
- **`S17`, `S18` e `S16`.** `S17`/`S18` com argmax `3d` admissível e segundo `10d` inadmissível,
  corte `7d`; `S16` com argmax `2d` e `m = 2`, admissível por `C2` puro e reprovado pela guarda
  — exatamente a divergência (a)/(b) que a tabela da §3 marca;
- **N0.** O conjunto admissível é prefixo em todas as grades que reconstruí, e a cobertura é
  não-decrescente em `W`. A propriedade 2 de `RES-T-113` §1.2 se sustenta no dado novo;
- **a honestidade do relato.** A entrega falseia duas das próprias predições (`P1` e `P4`),
  registra que `P2` errou o quantificador em vez de reescrevê-la, declara na §1.7 que `P1` e
  `P2` são **informadas** e não cegas, declara a dependência de quatro fontes sob parecer
  aberto, declara a expiração da lease (`OP-446`) e recusa nas §8 e §13 exatamente as
  conclusões que o resultado convidaria a tirar. Nada disso é endosso — é o que a tentativa de
  refutação não conseguiu derrubar;
- **pergunta 9 do papel — não se aplica, e digo em vez de omitir.** A entrega não faz nenhuma
  afirmação de ausência sobre corpo de artigo externo: todas as suas fontes são artefatos
  internos congelados e hasheados, e as afirmações de ausência que ela faz (`P25 = 0` nunca
  ocorreu; `Q` nunca foi infinito) são sobre a própria medição, verificáveis no `medicao.txt`
  que ela publica;
- **pergunta 10 do papel — as exclusões foram lidas, e nenhuma muda a conclusão.** A que mais
  pesava era `reconciliacao.js` de `T-113`, excluída **por escolha** para forçar
  reimplementação a partir da definição; a minha terceira implementação independente é a
  verificação dessa escolha, e ela passou. A substituição dos 1.297 arquivos de evento pela
  projeção `(tarefa, instante, estado_destino)` é suficiente porque `vazaoAsOf` lê apenas `at`
  e `destino` — conferido no código transcrito — e a fidelidade da projeção foi medida acima;
- **o gate de tautologia (§3 do papel) não se aplica:** não há fórmula fechada sobre quantidade
  aritmética aqui. `Q` é uma razão de quantis empíricos, não uma identidade candidata.

## Oportunidades

- **`OP-461`** (aberta por mim nesta rodada, `papel_alvo: diretor`): a parada de `64,04 h` de
  22–24/ago é 3x a segunda maior lacuna da cadeia e é **endógena** — é a agenda do próprio
  fluxo que parou. Toda a evidência positiva de `T-114` vive no transiente de recuperação dela.
  Vale medir, e é do `diretor` decidir, porque o objeto é o fluxo e não a pesquisa;
- **`OP-450`**, já na fila: a §7.1 a reproduz e a **agrava** — `C2` admite `W` com `n = 0` nos
  **cinco** instantes de `S15`, contra 3 de 5 no caso original. Confirmo a agravação e não abro
  duplicata;
- **`OP-446`**, já na fila: a §12 declara a expiração da claim lease durante a execução, com os
  instantes medidos. Confirmo o relato e não abro duplicata;
- **`T-115`** (criada nesta rodada da proposta 1): quem a executar deve saber que o achado 3
  acima antecipa sobrevivência próxima de 100% do argmax, isto é, que `T-115` é corrida de
  **confirmação** e não pergunta aberta. Isso não a dispensa — ela é o registro pré-registrado
  —, mas evita que o resultado seja lido como surpresa;
- **não abri oportunidade sobre o achado 1** além de `OP-461`: o menor conserto é reescrita de
  três parágrafos da própria entrega e é do executor, pela devolução, não da fila.

## research/revisoes/RC-T-115-o-resultado-governante-de-0-05-h-e-deterministico-por-aritme.md

---
id: RC-T-115
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-115
ator: agente-3
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# RC-T-115 — o resultado governante de 0,05 h e deterministico por aritmetica de intervalo, e portanto o criterio de morte nao podia disparar e as 4.000 seeds nao carregam evidencia

## Contrato e execução

**O que a entrega promete afirmar.** Que o argmax inadmissivel por `C2` em `S19` e `S20`
sobrevive a perturbacao de meio passo do quantum de `horas()`, medido como **fracao de seeds**
em que o argmax permanece em `{7d, 10d}`, sobre `>= 200` seeds, contra um criterio de morte que
dispara abaixo de `0,50`.

**O que o artefato de fato mede.** `perturbar-argmax.js` roda 4.000 seeds por
`(modelo, grade)` a `0,05 h`, mais nove degraus de escada, mais C-zero e C-sat, e devolve
`1,0000` na estatistica governante. Reproduzi a saida de forma independente: `node
outbox/codigo/perturbar-argmax.js` devolve `sha256
43a7aa3d88fd8dc7bad6b8e80aea707aefa8daae08bd254b44c069195a20d9f2`, **identico byte a byte** ao
`outbox/tabelas/medicao.txt` publicado, e os 7 `sha256` das fontes do bundle conferem casa a
casa. A receita de congelamento do pre-registro tambem confere: o `sed` da secao 1.7 devolve
`30e7dcc944b3056e3df21b3025c15d377b30eea77ebe32b303a9e1a3118159ae` sobre 13.740 B, exatamente o
valor e o tamanho declarados na secao 1.8.

**A lacuna.** A entrega trata a estatistica governante como grandeza **amostral** — reporta
`sigma`, media por bloco, min e max sobre 20 blocos, e discute na secao 6 um erro binomial de
`0,008`. Ela nao e amostral. O ruido e **limitado** por `A`, e o quantil tipo 7 e uma funcao
1-Lipschitz das ordens estatisticas na norma do supremo; logo cada `P` perturbado fica em
`[P - A, P + A]` e `Q` fica em `[(P75-A)/(P25+A), (P75+A)/(P25-A)]`. A `0,05 h` esses intervalos
**nao se tocam**, e o resultado estava decidido antes da primeira seed.

## Achados

### Achado 1 — `maior`: a `0,05 h` o argmax e forcado por aritmetica de intervalo; o criterio de morte era infalseavel e as 4.000 seeds nao sao evidencia

Extrai as series `s(W,t)` do proprio programa da entrega (avaliando-o em `vm` com `main()`
neutralizado, porque `COD-T-114` e `perturbar-argmax.js` nao exportam nada — ver Oportunidades)
e apliquei o limite de intervalo. Medido:

| amplitude | grade | `Q(10d)` minimo possivel | `Q` maximo possivel do melhor rival (`7d`) | argmax `10d` garantido? |
|--:|---|--:|--:|:-:|
| **0,05 h** | `S19` | **1,8145** | **1,5255** | **SIM** |
| **0,05 h** | `S20` | **1,3978** | **1,3280** | **SIM** |
| 0,1 h | `S19` | 1,8043 | 1,5323 | SIM |
| 0,1 h | `S20` | 1,3911 | 1,3333 | SIM |
| 0,2 h | `S19` | 1,7842 | 1,5459 | SIM |
| 0,2 h | `S20` | 1,3778 | 1,3440 | SIM |
| 0,5 h | `S19` | 1,7254 | 1,5879 | SIM |
| 0,5 h | `S20` | 1,3388 | 1,3767 | nao |

Consequencias, e sao tres:

1. **o criterio de morte nao podia disparar.** Ele exige que a fracao caia abaixo de `0,50` a
   `0,05 h`. Nenhuma realizacao de ruido dentro da amplitude produz argmax diferente de `10d`,
   entao a fracao e `1` por teorema. Um criterio de morte que nao pode disparar nao e criterio
   de morte, e a secao 3.1 celebra o nao-disparo *"com a maior folga que o intervalo permite"*
   sem dizer que a folga era estrutural;
2. **as 4.000 seeds nao carregam informacao sobre a estatistica governante.** `sigma = 0,0000`,
   min `1,000` e max `1,000` nao sao medidas de estabilidade: sao o unico valor possivel. A
   ressalva de erro binomial de `0,008` da secao 6 nao se aplica a uma quantidade degenerada;
3. **a secao 4.2 conclui alem do que os controles sustentam.** C-zero e C-sat provam que o
   instrumento nao esta travado, e isso e verdade e vale. Mas a frase *"portanto o `1,0000` de
   `0,05 h` e informacao e nao um numero preso"* nao se segue: um resultado logicamente forcado
   continua forcado num instrumento que funciona.

**O limite e apertado, e a propria escada da entrega o confirma.** A garantia cai primeiro em
`S20` a `0,5 h` — e e exatamente ali que a coluna `argmax == 10d` de `S20` sai de `1,0000` pela
primeira vez, para `0,9948`. O limite preve a linha da transicao, o que torna implausivel que
ele seja folgado ou artefato meu.

**Isto NAO derruba a conclusao — reforca-a.** A entrega diz que o quantum de `horas()` nao move
o argmax, e isso e verdade de forma mais forte do que ela afirma: nao e verdade em `1,0000` das
seeds, e verdade em **todas as realizacoes possiveis**. O que cai e o **escopo declarado da
evidencia**, e por isso a severidade e `maior` e nao `bloqueante`.

**Menor conserto** (nao o executei — reescrever a entrega nao e deste papel): acrescentar a
secao 3 o limite de intervalo em duas linhas com os quatro numeros da tabela acima;
reclassificar o resultado de `0,05 h` como **dedutivo com as seeds como conferencia**, e nao
como estimativa; e retirar da secao 6 a ressalva de erro binomial na parte em que ela se aplica
a estatistica governante. A escada acima de `0,5 h` e C-sat continuam genuinamente amostrais e
nada muda nelas.

### Achado 2 — `menor`: o pre-registro promete reportar `P25 < 0` e a escada da entrega omite a unica linha em que ele ocorre

A secao 1.4 declara, antes de medir, que `P25` perturbado negativo *"nas amplitudes altas da
escada e esperado"* e que o executor **reporta quantas vezes ocorreu**. `medicao.txt` cumpre: a
tabela da secao 7 da saida bruta tem a coluna `S19 P25<0`, e ela vale `279` no degrau de `20 h`
(de `28.000` celulas-seed, isto e, `4.000` seeds x `7` valores de `W`) e `0` em todos os outros
degraus.

A tabela da secao 5 de `RES-T-115` **descarta essa coluna**, e a string `279` nao aparece em
lugar nenhum de `resultado.md`. Nao ha contradicao — a frase da secao 3 (*"nenhum `P25`
perturbado foi zero ou negativo"*) esta corretamente escopada a `0,05 h` —, mas ha uma promessa
de pre-registro nao cumprida no documento que se le.

Importa porque a secao 5 interpreta o achatamento da curva acima de `5 h` atribuindo-o ao piso
de sorteio, e no degrau de `20 h` existe um segundo mecanismo ativo e nao mencionado: `Q`
negativo ordena no fim da lista pelo `ordenar` congelado, que e caminho diferente de "argmax
virou sorteio uniforme".

**Menor conserto:** copiar a coluna `P25<0` da saida bruta para a tabela da secao 5, com o
denominador de `28.000` celulas-seed dito na legenda. O numero ja existe e ja esta congelado;
nao exige rodada nova.

## Explicação rival

**A explicacao mais barata que produz `1,0000` nas quatro celulas da secao 3 e "o resultado era
logicamente forcado, e nenhuma propriedade da serie foi testada a essa amplitude".** Ela nao foi
excluida pela entrega — foi *aproximada* e depois abandonada. A secao 1.1 raciocina na direcao
certa (*"muito menor que a margem"*), mas conclui em linguagem probabilistica (*"na quase
totalidade das seeds"*) e a predicao P1 pede `>= 0,999`, nao `1`. Quem preve `0,999` nao
percebeu que `1` era o unico valor possivel.

A rival **nao** e "instrumento travado": C-zero e C-sat a excluem, e excluem bem. A rival e mais
fina — instrumento correto medindo uma quantidade degenerada — e nenhum dos dois controles a
alcanca, porque ambos vivem em amplitudes (`0` e `1.000 h`) onde a degenerescencia nao esta em
questao.

Ela nao derruba a conclusao, pelo motivo do Achado 1: uma verdade forcada continua verdade. Ela
derruba a **leitura** de que 4.000 seeds mediram robustez a `0,05 h`.

Testei tambem a rival oposta, de que o limite fosse erro meu: se o limite fosse folgado, a
escada deveria sair de `1,0000` antes de `0,5 h`, e nao sai; se fosse apertado demais, `S20` a
`0,5 h` deveria continuar em `1,0000`, e nao continua (`0,9948`). As duas checagens batem.

## O que não caiu

Tentei derrubar e nao consegui, item a item:

- **reproducao.** Rodei `perturbar-argmax.js` do zero: `sha256` da saida **identico** ao
  publicado. Nao ha numero na entrega sem fonte no artefato;
- **os 7 `sha256` do bundle** conferem casa a casa, e o `contexto_sha256` e o `tarefa_sha256`
  batem com `prova-contexto.md`;
- **o congelamento do pre-registro.** A receita da secao 1.7 e reproduzivel por terceiro e
  devolve o valor da secao 1.8 sobre os 13.740 B declarados. O hash esta **fora** da regiao que
  autentica, que e a forma correta;
- **a secao 7.1 esta certa, e conferi a aritmetica de forma independente.** `sigma_U =
  0,05/sqrt(3) = 0,028868`; propagando em quadratura sobre `P25 = 13,7` e `P75 = 25` sai
  `0,2403%` (`sigma(Q) = 0,00438`) contra `0,4162%` com a semi-amplitude; a razao e
  `1,7321 = sqrt(3)` com quatro casas. `RC-T-114` achado 3 usou mesmo a semi-amplitude como
  desvio. Este e um achado do executor **contra fonte congelada no proprio bundle dele**, e ele
  o registrou sem resolver nem retirar o parecer alheio, que e o comportamento certo;
- **pergunta 9 (afirmacao de ausencia sobre fonte externa): limpa.** O portao de precedencia diz
  textualmente *"nao fiz varredura externa, nao usei rede, e nao declaro nada sobre precedencia
  fora deste repositorio"*, e declara o negativo interno como artefato da lista. Nao ha
  afirmacao de ausencia sem leitura;
- **pergunta 10 (selecao de fontes): as exclusoes sao declaradas e nenhuma muda a conclusao.**
  Li as 9 linhas de `prova-contexto.md`. A que mais me interessava — as entregas de
  T-113/T-107/T-106, que definem `Q` e `C2` — chega ao bundle por duas vias congeladas
  (`RES-T-114` secao 1.3 as enuncia, `COD-T-114` as implementa), e a entrega declara na
  limitacao 7 que o resultado cai junto se alguma dessas definicoes cair. Nao encontrei exclusao
  de fonte que mediria a mesma coisa por outro caminho, nem de precedente que tornasse o
  resultado nao-inedito — e a entrega nao reivindica ineditismo;
- **a contaminacao esta declarada, com nome e numero.** A secao 1.6 diz que a resposta esperada
  estava escrita no bundle, que a direcao do vies e a pior possivel, e que um `1,0000` aqui nao
  e confirmacao independente. Isso e mais do que o papel exige;
- **os ground truths de tres niveis** passam, e o de nivel 3 (554 linhas contra `MED-T-114`, 0
  divergentes) e forte de verdade: sai da minha propria re-execucao;
- **M2, o encaixe e a honestidade sobre eles.** A secao 3.2 mede os grupos em vez de supo-los,
  confere a monotonia em 882 celulas, e depois **limita o proprio achado** (*"M2 confirma M1
  nestas duas grades, e nao em geral"*). A secao 7.4 reporta a correlacao com `m` e **recusa**
  promover o mecanismo a causa, dizendo que nao o mediu;
- **P6 falseada e reportada como falseada**, com a causa conceitual do proprio autor e sem
  acrescentar degrau depois de ver numero. A secao 7.2 e o oposto de escolher instrumento vendo
  o teste;
- **a secao 11 recusa a propria transferencia.** Nomeia a frente candidata e depois mede, na
  mesma celula, que a predicao para `A(W)` e a **oposta**. Transferir a conclusao teria sido a
  falsa analogia, e a entrega a nomeia em vez de a cometer;
- **nada foi escrito fora de `outbox/`**, e `legacy/`/`fontes-legadas/` nao foram tocados.

Nao encontrei defeito nas secoes 8, 10 e 13. Elas restringem a leitura mais do que eu
restringiria.

## Oportunidades

Confirmei as 5 propostas de `outbox/propostas.md` (papel secao 12) — as tres perguntas passam em
cada uma, e conferi de forma independente os fatos verificaveis de quatro delas:

- **T-117** criada, da proposta de tarefa: localizar a amplitude em que `S19` atravessa `0,50`,
  entre `20` e `1.280 h`. Continua valendo apos o Achado 1 — acima de `0,5 h` a estatistica e
  genuinamente amostral, e e so ali que faz sentido buscar;
- **`OP-479`** (`papel_alvo: revisor-critico`) — o fator `sqrt(3)` de `RC-T-114` achado 3.
  Conferi a aritmetica: confirmada;
- **`OP-480`** (`papel_alvo: diretor`) — o papel e o `DESPERTAR` mandam ler `legacy/`. Conferi:
  `legacy/` e `obsidian/` ausentes em disco, `fontes-legadas/` presente;
- **`OP-481`** (`papel_alvo: agente-cientifico`) — a terceira camada de escape de `OP-093`, o
  parser de string do JS;
- **`OP-482`** (`papel_alvo: diretor`) — artefato `outbox/codigo/*.js` sem interface. Conferi:
  `medir-c2-selecao.js` tem **zero** `module.exports`. Bati nisto eu mesmo nesta revisao: para
  extrair as series `s(W,t)` do Achado 1 tive de avaliar `perturbar-argmax.js` em `vm` com o
  `main()` neutralizado. O custo que a proposta preve para a proxima tarefa da linhagem ja se
  realizou uma vez aqui, no papel de quem revisa.

Nao abri oportunidade nova: o Achado 1 e conserto de escopo dentro de `RES-T-115` e vive neste
parecer, e o Achado 2 e uma coluna que ja existe na saida bruta.
