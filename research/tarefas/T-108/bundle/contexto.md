---
id: bundle:1924c986-3109-461b-a248-dde65930edc5:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:1924c986-3109-461b-a248-dde65930edc5
---

# Contexto — T-108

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

## research/tarefas/T-083/outbox/enumeracao-mutantes.py

# T-083 - enumeracao das mutacoes de UMA edicao no laco de 12_kummer_single_carry.py
# (linhas 12-22) e medicao da taxa de divergencia contra v_p(binom(n,k)).
#
# Lado (A), a referencia: v_p obtido dividindo o inteiro exato math.comb(n,k) por p
#   repetidamente ate o resto ser nao nulo. Nao usa Kummer, nao usa Legendre, nao usa
#   a base p. E o mesmo lado (A) de T-064 (verificacao-kummer-estendida.py).
# Lado (B): cada mutante do laco.
#
# Estrutura copiada de research/tarefas/T-064/outbox/verificacao-kummer-estendida.py
# (ancoras de ground truth, compartilhamento de math.comb entre os cinco primos) e de
# bundle/arquivos/montagem/sonda-mutantes.py e sonda-mutantes-2.py (catalogo dos 49).
# Copiar deles esta autorizado em bundle/instrucoes.md, secao "Entradas congeladas".
#
# Etapas:
#   [0] cabecalho: faixa, pares por primo recomputaveis, teto de iteracoes, gramatica
#   [1] ground truth: ancoras conferidas pela fatoracao, no proprio output
#   [2] afericao cruzada: reproduz em 201..400 os numeros congelados das duas sondas
#   [3] auditoria do espaco de estados do digito + conferencia das implementacoes
#   [4] passada principal: 201..2000 contra v_p, todos os mutantes
#   [5] veredito contra o criterio de morte
#   [6] custo real medido
import math
import os
import re
import sys
import time

PRIMOS = [2, 3, 5, 7, 11]
N_LO, N_HI = 201, 2000
SONDA_LO, SONDA_HI = 201, 400

# ------------------------------------------------------------------ teto de iteracoes
# O laco ORIGINAL termina em no maximo ceil(log_p(n)) + 1 iteracoes; para n <= 2000 e
# p = 2 isso e <= 12. Nenhuma mutacao deste catalogo pode terminar mais devagar do que
# isso: o passo mais lento ao alcance da gramatica divide por 2 (x //= p - 1 em p = 3),
# e um mutante cujo passo NAO reduz x, y entra em laco genuinamente infinito, nao lento.
# Portanto 64 separa "termina" de "nao termina" com folga de 5x sobre o pior terminante.
# A escolha e conferida no proprio output por duas vias: a etapa [4] reporta o MAXIMO de
# iteracoes observado entre os pares que terminaram, e a etapa [2] confere que os numeros
# reproduzem exatos os das sondas da montagem, que usaram teto 200.
CAP = 64


# --------------------------------------------------------------------- lado (A)
def val_de_inteiro(c, p):
    """v_p de um inteiro ja construido. Copiado de verificacao-kummer-estendida.py."""
    v = 0
    while c % p == 0:
        c //= p
        v += 1
    return v


# ------------------------------------------------------- laco original (lado B, base)
def original(n, k, p):
    x = k
    y = n - k
    carries = 0
    carry = 0
    while x > 0 or y > 0 or carry > 0:
        rx = x % p
        ry = y % p
        val = rx + ry + carry
        if val >= p:
            carries += 1
            carry = val // p
        else:
            carry = 0
        x //= p
        y //= p
    return carries


def iteracoes_original(n, k, p):
    """Quantas iteracoes o laco original gasta. Serve para justificar o teto no output."""
    x = k
    y = n - k
    carry = 0
    it = 0
    while x > 0 or y > 0 or carry > 0:
        it += 1
        rx = x % p
        ry = y % p
        val = rx + ry + carry
        carry = val // p if val >= p else 0
        x //= p
        y //= p
    return it


# =====================================================================================
# GRAMATICA DE OPERADORES  (criterio de aceitacao 10)
# =====================================================================================
GRAMATICA = """
    "Todas as mutacoes de uma edicao" nao e conjunto finito sem uma gramatica declarada.
    Esta enumeracao e um CATALOGO sob a gramatica abaixo, nao um universo.

    Uma edicao = uma alteracao pontual em UM dos cinco loci do criterio de morte, mais o
    locus da extracao de digito (rx/ry, linhas 13-14) que a rodada 2 da montagem abriu:

      L1 condicao do while (linha 12): remover um disjunto; trocar um `or` por `and`;
         deslocar o limiar de uma comparacao em +-1; reagrupar os parenteses.
      L2 termos de val (linha 15): remover um termo; inverter o sinal de um termo;
         trocar `+` por `*`; somar ou subtrair 1; somar p; permutar termos; elevar um
         termo ao quadrado; multiplicar um termo por constante ou por p.
      L3 limiar do if (linha 16): trocar o operador relacional; deslocar a fronteira
         para p+-1, p-2, 2p, 2p-1, 2p-2, 0 ou 1; inverter o sentido; usar igualdade;
         remover um termo do lado esquerdo.
      L4 expressao do carry (linhas 18 e 20, os dois ramos): constante; `%` no lugar de
         `//`; +-1; trocar o divisor; condicional sobre o topo do codominio.
      L5 passo de x e y (linhas 21-22): divisor p+1, p-1 ou p*p; trocar x por y.
      L6 extracao de rx/ry (linhas 13-14): modulo p+1 ou p*p; `//` no lugar de `%`.

    FICA DE FORA, e portanto NAO esta medido aqui:
      - insercao ou remocao de statements (o corpo tem sempre os mesmos comandos);
      - alteracao de `carries += 1` (o incremento em si, linha 17);
      - alteracao da inicializacao (x = k, y = n - k, carries = 0, carry = 0);
      - alteracao do valor de retorno (linha 23);
      - reordenacao de statements dentro do corpo;
      - edicao que atravesse dois loci ao mesmo tempo -- com a excecao dos 5 mutantes
        marcados ed=2, incluidos de proposito para mostrar que nem afrouxando a regra o
        piso desce, e EXCLUIDOS do veredito estrito;
      - mutacao de operador em posicao que a gramatica nao lista (por exemplo `>>` no
        lugar de `//`), e qualquer mutacao de tipo (int -> float).

    Classificar `if val >= p and val < 2*p - 1` como DUAS edicoes e a convencao da
    montagem, e ela e um juizo, nao um fato: acrescentar um conjunto tambem se le como
    uma edicao. O veredito e reportado nas duas leituras (etapa [5]).
"""


# =====================================================================================
# CATALOGO
# Cada mutante do while e uma funcao escrita por extenso; os do corpo sao gerados por um
# molde por locus, com a edicao fechada por closure. A etapa [3] confere cada funcao do
# corpo contra uma reconstrucao independente, para que o molde nao possa esconder um
# erro de transcricao.
# Retorno None = estourou o teto de iteracoes.
# =====================================================================================

def W1(n, k, p):  # while x > 0 or y > 0            (perde o termo do carry)
    x = k; y = n - k; c = 0; carry = 0; it = 0
    while x > 0 or y > 0:
        it += 1
        if it > CAP: return None
        rx = x % p; ry = y % p; val = rx + ry + carry
        if val >= p: c += 1; carry = val // p
        else: carry = 0
        x //= p; y //= p
    return c


def W2(n, k, p):  # while (x > 0 and y > 0) or carry > 0
    x = k; y = n - k; c = 0; carry = 0; it = 0
    while (x > 0 and y > 0) or carry > 0:
        it += 1
        if it > CAP: return None
        rx = x % p; ry = y % p; val = rx + ry + carry
        if val >= p: c += 1; carry = val // p
        else: carry = 0
        x //= p; y //= p
    return c


def W3(n, k, p):  # while x > 0 or y > 0 or carry > 1
    x = k; y = n - k; c = 0; carry = 0; it = 0
    while x > 0 or y > 0 or carry > 1:
        it += 1
        if it > CAP: return None
        rx = x % p; ry = y % p; val = rx + ry + carry
        if val >= p: c += 1; carry = val // p
        else: carry = 0
        x //= p; y //= p
    return c


def W4(n, k, p):  # while x > 1 or y > 0 or carry > 0
    x = k; y = n - k; c = 0; carry = 0; it = 0
    while x > 1 or y > 0 or carry > 0:
        it += 1
        if it > CAP: return None
        rx = x % p; ry = y % p; val = rx + ry + carry
        if val >= p: c += 1; carry = val // p
        else: carry = 0
        x //= p; y //= p
    return c


def W5(n, k, p):  # while x > 0 or (y > 0 and carry > 0)
    x = k; y = n - k; c = 0; carry = 0; it = 0
    while x > 0 or (y > 0 and carry > 0):
        it += 1
        if it > CAP: return None
        rx = x % p; ry = y % p; val = rx + ry + carry
        if val >= p: c += 1; carry = val // p
        else: carry = 0
        x //= p; y //= p
    return c


def E13(n, k, p):  # while x > 0 and y > 0 or carry > 0   (precedencia, sem parenteses)
    x = k; y = n - k; c = 0; carry = 0; it = 0
    while x > 0 and y > 0 or carry > 0:
        it += 1
        if it > CAP: return None
        rx = x % p; ry = y % p; val = rx + ry + carry
        if val >= p: c += 1; carry = val // p
        else: carry = 0
        x //= p; y //= p
    return c


def E14(n, k, p):  # while x > 0 or y > 1 or carry > 0    (limiar de y)
    x = k; y = n - k; c = 0; carry = 0; it = 0
    while x > 0 or y > 1 or carry > 0:
        it += 1
        if it > CAP: return None
        rx = x % p; ry = y % p; val = rx + ry + carry
        if val >= p: c += 1; carry = val // p
        else: carry = 0
        x //= p; y //= p
    return c


# ---- corpo: um molde por locus ------------------------------------------------------
def _mk_val(f):
    def g(n, k, p):
        x = k; y = n - k; c = 0; carry = 0; it = 0
        while x > 0 or y > 0 or carry > 0:
            it += 1
            if it > CAP: return None
            rx = x % p; ry = y % p
            val = f(rx, ry, carry, p)
            if val >= p: c += 1; carry = val // p
            else: carry = 0
            x //= p; y //= p
        return c
    return g


def _mk_thr(t):
    def g(n, k, p):
        x = k; y = n - k; c = 0; carry = 0; it = 0
        while x > 0 or y > 0 or carry > 0:
            it += 1
            if it > CAP: return None
            rx = x % p; ry = y % p
            val = rx + ry + carry
            if t(val, p, rx, ry, carry): c += 1; carry = val // p
            else: carry = 0
            x //= p; y //= p
        return c
    return g


def _mk_carry(cf, ef):
    def g(n, k, p):
        x = k; y = n - k; c = 0; carry = 0; it = 0
        while x > 0 or y > 0 or carry > 0:
            it += 1
            if it > CAP: return None
            rx = x % p; ry = y % p
            val = rx + ry + carry
            if val >= p: c += 1; carry = cf(val, p)
            else: carry = ef(val, p)
            x //= p; y //= p
        return c
    return g


def _mk_rxry(rf, yf):
    def g(n, k, p):
        x = k; y = n - k; c = 0; carry = 0; it = 0
        while x > 0 or y > 0 or carry > 0:
            it += 1
            if it > CAP: return None
            rx = rf(x, p); ry = yf(y, p)
            val = rx + ry + carry
            if val >= p: c += 1; carry = val // p
            else: carry = 0
            x //= p; y //= p
        return c
    return g


def _mk_step(sf):
    def g(n, k, p):
        x = k; y = n - k; c = 0; carry = 0; it = 0
        while x > 0 or y > 0 or carry > 0:
            it += 1
            if it > CAP: return None
            rx = x % p; ry = y % p
            val = rx + ry + carry
            if val >= p: c += 1; carry = val // p
            else: carry = 0
            x, y = sf(x, y, p)
        return c
    return g


RX0 = lambda x, p: x % p
RY0 = lambda y, p: y % p
E0 = lambda v, p: 0
C0 = lambda v, p: v // p

# (id, locus, edicao exata, n_edicoes, funcao, step do digito ou None)
# O "step do digito" e (incrementa?, proximo carry) dado (rx, ry, carry, p); serve a
# etapa [3]. E None para quem muda a ESTRUTURA do laco (while, passo, extracao de
# digito), porque ali a divergencia nao e funcao do estado do digito.
CATALOGO = [
    ("W1", "while", "while x > 0 or y > 0", 1, W1, None),
    ("W2", "while", "while (x > 0 and y > 0) or carry > 0", 1, W2, None),
    ("W3", "while", "while x > 0 or y > 0 or carry > 1", 1, W3, None),
    ("W4", "while", "while x > 1 or y > 0 or carry > 0", 1, W4, None),
    ("W5", "while", "while x > 0 or (y > 0 and carry > 0)", 1, W5, None),

    ("V1", "val", "val = rx + ry", 1, _mk_val(lambda rx, ry, c, p: rx + ry),
     lambda rx, ry, c, p: (1, (rx + ry) // p) if rx + ry >= p else (0, 0)),
    ("V2", "val", "val = rx + carry", 1, _mk_val(lambda rx, ry, c, p: rx + c),
     lambda rx, ry, c, p: (1, (rx + c) // p) if rx + c >= p else (0, 0)),
    ("V3", "val", "val = ry + carry", 1, _mk_val(lambda rx, ry, c, p: ry + c),
     lambda rx, ry, c, p: (1, (ry + c) // p) if ry + c >= p else (0, 0)),
    ("V4", "val", "val = rx - ry + carry", 1, _mk_val(lambda rx, ry, c, p: rx - ry + c),
     lambda rx, ry, c, p: (1, (rx - ry + c) // p) if rx - ry + c >= p else (0, 0)),
    ("V5", "val", "val = rx + ry - carry", 1, _mk_val(lambda rx, ry, c, p: rx + ry - c),
     lambda rx, ry, c, p: (1, (rx + ry - c) // p) if rx + ry - c >= p else (0, 0)),
    ("V6", "val", "val = rx * ry + carry", 1, _mk_val(lambda rx, ry, c, p: rx * ry + c),
     lambda rx, ry, c, p: (1, (rx * ry + c) // p) if rx * ry + c >= p else (0, 0)),
    ("V7", "val", "val = rx + ry + carry + 1", 1, _mk_val(lambda rx, ry, c, p: rx + ry + c + 1),
     lambda rx, ry, c, p: (1, (rx + ry + c + 1) // p) if rx + ry + c + 1 >= p else (0, 0)),
    ("V8", "val", "val = rx + ry + carry - 1", 1, _mk_val(lambda rx, ry, c, p: rx + ry + c - 1),
     lambda rx, ry, c, p: (1, (rx + ry + c - 1) // p) if rx + ry + c - 1 >= p else (0, 0)),
    ("V9", "val", "val = ry + rx + carry", 1, _mk_val(lambda rx, ry, c, p: ry + rx + c),
     lambda rx, ry, c, p: (1, (ry + rx + c) // p) if ry + rx + c >= p else (0, 0)),
    ("V10", "val", "val = rx + ry + carry * carry", 1,
     _mk_val(lambda rx, ry, c, p: rx + ry + c * c),
     lambda rx, ry, c, p: (1, (rx + ry + c * c) // p) if rx + ry + c * c >= p else (0, 0)),
    ("V11", "val", "val = rx + ry + carry + p", 1,
     _mk_val(lambda rx, ry, c, p: rx + ry + c + p),
     lambda rx, ry, c, p: (1, (rx + ry + c + p) // p) if rx + ry + c + p >= p else (0, 0)),

    ("T1", "limiar", "if val > p", 1, _mk_thr(lambda v, p, rx, ry, c: v > p),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c > p else (0, 0)),
    ("T2", "limiar", "if val >= p - 1", 1, _mk_thr(lambda v, p, rx, ry, c: v >= p - 1),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c >= p - 1 else (0, 0)),
    ("T3", "limiar", "if val >= p + 1", 1, _mk_thr(lambda v, p, rx, ry, c: v >= p + 1),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c >= p + 1 else (0, 0)),
    ("T4", "limiar", "if val > p - 1", 1, _mk_thr(lambda v, p, rx, ry, c: v > p - 1),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c > p - 1 else (0, 0)),
    ("T5", "limiar", "if val <= p", 1, _mk_thr(lambda v, p, rx, ry, c: v <= p),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c <= p else (0, 0)),
    ("T6", "limiar", "if val >= 2*p", 1, _mk_thr(lambda v, p, rx, ry, c: v >= 2 * p),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c >= 2 * p else (0, 0)),
    ("T7", "limiar", "if val == p", 1, _mk_thr(lambda v, p, rx, ry, c: v == p),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c == p else (0, 0)),
    ("T8", "limiar", "if val >= 2*p - 1", 1, _mk_thr(lambda v, p, rx, ry, c: v >= 2 * p - 1),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c >= 2 * p - 1 else (0, 0)),
    ("T9", "limiar", "if val > 2*p - 2", 1, _mk_thr(lambda v, p, rx, ry, c: v > 2 * p - 2),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c > 2 * p - 2 else (0, 0)),
    ("T10", "limiar", "if val >= p and val < 2*p - 1", 2,
     _mk_thr(lambda v, p, rx, ry, c: p <= v < 2 * p - 1),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if p <= rx + ry + c < 2 * p - 1 else (0, 0)),
    ("T11", "limiar", "if val >= p and rx > 0", 2,
     _mk_thr(lambda v, p, rx, ry, c: v >= p and rx > 0),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c >= p and rx > 0 else (0, 0)),
    ("T12", "limiar", "if val >= p and carry == 0", 2,
     _mk_thr(lambda v, p, rx, ry, c: v >= p and c == 0),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c >= p and c == 0 else (0, 0)),
    ("T13", "limiar", "if val >= p or rx == p - 1", 2,
     _mk_thr(lambda v, p, rx, ry, c: v >= p or rx == p - 1),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c >= p or rx == p - 1 else (0, 0)),

    ("C1", "carry", "carry = 1", 1, _mk_carry(lambda v, p: 1, E0),
     lambda rx, ry, c, p: (1, 1) if rx + ry + c >= p else (0, 0)),
    ("C2", "carry", "carry = 0", 1, _mk_carry(lambda v, p: 0, E0),
     lambda rx, ry, c, p: (1, 0) if rx + ry + c >= p else (0, 0)),
    ("C3", "carry", "carry = val % p", 1, _mk_carry(lambda v, p: v % p, E0),
     lambda rx, ry, c, p: (1, (rx + ry + c) % p) if rx + ry + c >= p else (0, 0)),
    ("C4", "carry", "carry = val // p + 1", 1, _mk_carry(lambda v, p: v // p + 1, E0),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p + 1) if rx + ry + c >= p else (0, 0)),
    ("C5", "carry", "carry = val", 1, _mk_carry(lambda v, p: v, E0),
     lambda rx, ry, c, p: (1, rx + ry + c) if rx + ry + c >= p else (0, 0)),
    ("C6", "carry", "carry = p", 1, _mk_carry(lambda v, p: p, E0),
     lambda rx, ry, c, p: (1, p) if rx + ry + c >= p else (0, 0)),
    ("C7", "carry", "else: carry = 1", 1, _mk_carry(C0, lambda v, p: 1),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c >= p else (0, 1)),
    ("C8", "carry", "else: carry = val", 1, _mk_carry(C0, lambda v, p: v),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c >= p else (0, rx + ry + c)),
    ("C9", "carry", "carry = val // p if val < 2*p-1 else 0", 2,
     _mk_carry(lambda v, p: v // p if v < 2 * p - 1 else 0, E0),
     lambda rx, ry, c, p: (1, ((rx + ry + c) // p if rx + ry + c < 2 * p - 1 else 0))
     if rx + ry + c >= p else (0, 0)),
    ("C10", "carry", "carry = 1 - val // p", 1, _mk_carry(lambda v, p: 1 - v // p, E0),
     lambda rx, ry, c, p: (1, 1 - (rx + ry + c) // p) if rx + ry + c >= p else (0, 0)),

    ("R1", "rx/ry", "rx = x % (p + 1)", 1, _mk_rxry(lambda x, p: x % (p + 1), RY0), None),
    ("R2", "rx/ry", "ry = y % (p + 1)", 1, _mk_rxry(RX0, lambda y, p: y % (p + 1)), None),
    ("R3", "rx/ry", "rx = x % (p * p)", 1, _mk_rxry(lambda x, p: x % (p * p), RY0), None),
    ("R4", "rx/ry", "rx = x // p", 1, _mk_rxry(lambda x, p: x // p, RY0), None),

    ("S1", "passo", "x //= p + 1", 1, _mk_step(lambda x, y, p: (x // (p + 1), y // p)), None),
    ("S2", "passo", "y //= p + 1", 1, _mk_step(lambda x, y, p: (x // p, y // (p + 1))), None),
    ("S3", "passo", "x //= p * p", 1, _mk_step(lambda x, y, p: (x // (p * p), y // p)), None),
    ("S4", "passo", "y //= p * p", 1, _mk_step(lambda x, y, p: (x // p, y // (p * p))), None),
    ("S5", "passo", "x //= p - 1", 1, _mk_step(lambda x, y, p: (x // (p - 1), y // p)), None),
    ("S6", "passo", "x, y = y // p, x // p", 1, _mk_step(lambda x, y, p: (y // p, x // p)), None),

    # ---------------- acrescentados por T-083 (o catalogo pode conter mais) ----------
    # Escolhidos dentro da mesma gramatica e de proposito para DISPARAR RARO, para que a
    # ausencia medida pela montagem seja atacada por mais um lado antes de ser aceita.
    ("E1", "limiar", "if val >= p - 2", 1, _mk_thr(lambda v, p, rx, ry, c: v >= p - 2),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c >= p - 2 else (0, 0)),
    ("E2", "limiar", "if val > 0", 1, _mk_thr(lambda v, p, rx, ry, c: v > 0),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c > 0 else (0, 0)),
    ("E3", "limiar", "if rx + ry >= p", 1, _mk_thr(lambda v, p, rx, ry, c: rx + ry >= p),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry >= p else (0, 0)),
    ("E4", "limiar", "if val < p", 1, _mk_thr(lambda v, p, rx, ry, c: v < p),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c < p else (0, 0)),
    ("E5", "val", "val = rx + ry + carry * p", 1,
     _mk_val(lambda rx, ry, c, p: rx + ry + c * p),
     lambda rx, ry, c, p: (1, (rx + ry + c * p) // p) if rx + ry + c * p >= p else (0, 0)),
    ("E6", "val", "val = rx + ry + 2*carry", 1,
     _mk_val(lambda rx, ry, c, p: rx + ry + 2 * c),
     lambda rx, ry, c, p: (1, (rx + ry + 2 * c) // p) if rx + ry + 2 * c >= p else (0, 0)),
    ("E7", "val", "val = rx + ry * carry", 1, _mk_val(lambda rx, ry, c, p: rx + ry * c),
     lambda rx, ry, c, p: (1, (rx + ry * c) // p) if rx + ry * c >= p else (0, 0)),
    ("E8", "val", "val = rx * rx + ry + carry", 1,
     _mk_val(lambda rx, ry, c, p: rx * rx + ry + c),
     lambda rx, ry, c, p: (1, (rx * rx + ry + c) // p) if rx * rx + ry + c >= p else (0, 0)),
    ("E9", "carry", "carry = val // (p + 1)", 1, _mk_carry(lambda v, p: v // (p + 1), E0),
     lambda rx, ry, c, p: (1, (rx + ry + c) // (p + 1)) if rx + ry + c >= p else (0, 0)),
    ("E10", "carry", "carry = val // (p - 1)", 1, _mk_carry(lambda v, p: v // (p - 1), E0),
     lambda rx, ry, c, p: (1, (rx + ry + c) // (p - 1)) if rx + ry + c >= p else (0, 0)),
    ("E11", "carry", "carry = val % 2", 1, _mk_carry(lambda v, p: v % 2, E0),
     lambda rx, ry, c, p: (1, (rx + ry + c) % 2) if rx + ry + c >= p else (0, 0)),
    ("E12", "carry", "else: carry = val // p", 1, _mk_carry(C0, C0),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c >= p
     else (0, (rx + ry + c) // p)),
    ("E13", "while", "while x > 0 and y > 0 or carry > 0", 1, E13, None),
    ("E14", "while", "while x > 0 or y > 1 or carry > 0", 1, E14, None),
    ("E15", "rx/ry", "ry = y % (p * p)", 1, _mk_rxry(RX0, lambda y, p: y % (p * p)), None),
    ("E16", "rx/ry", "ry = y // p", 1, _mk_rxry(RX0, lambda y, p: y // p), None),
    ("E17", "passo", "y //= p - 1", 1, _mk_step(lambda x, y, p: (x // p, y // (p - 1))), None),
]

BUNDLE_MONTAGEM = os.path.join(os.path.dirname(os.path.abspath(__file__)),
                               "..", "bundle", "arquivos", "montagem")


# =====================================================================================
# [1] GROUND TRUTH -- ancoras copiadas de verificacao-kummer-estendida.py (T-064)
# =====================================================================================
ANCORAS = [
    (2, 4, 2, 1, "6 = 2 x 3", "T-062: v_2(binom(4,2)) = v_2(6)"),
    (5, 10, 5, 0, "252 = 2^2 x 3^2 x 7", "T-062: v_5(binom(10,5)) = v_5(252)"),
    (2, 1024, 1, 10, "1024 = 2^10", "faixa: v_2(binom(1024,1))"),
    (3, 729, 1, 6, "729 = 3^6", "faixa: v_3(binom(729,1))"),
    (5, 625, 1, 4, "625 = 5^4", "faixa: v_5(binom(625,1))"),
    (7, 343, 1, 3, "343 = 7^3", "faixa+primo novo: v_7(binom(343,1))"),
    (11, 1331, 1, 3, "1331 = 11^3", "faixa+primo novo: v_11(binom(1331,1))"),
    (2, 1001, 2, 2, "500500 = 2^2 x 5^3 x 7 x 11 x 13", "faixa: v_2(binom(1001,2))"),
    (3, 1001, 2, 0, "500500 = 2^2 x 5^3 x 7 x 11 x 13", "faixa: v_3(binom(1001,2))"),
    (5, 1001, 2, 3, "500500 = 2^2 x 5^3 x 7 x 11 x 13", "faixa: v_5(binom(1001,2))"),
    (7, 1001, 2, 1, "500500 = 2^2 x 5^3 x 7 x 11 x 13", "faixa+primo novo: v_7(binom(1001,2))"),
    (11, 1001, 2, 1, "500500 = 2^2 x 5^3 x 7 x 11 x 13", "faixa+primo novo: v_11(binom(1001,2))"),
    (2, 2000, 1, 4, "2000 = 2^4 x 5^3", "topo da faixa: v_2(binom(2000,1))"),
    (5, 2000, 1, 3, "2000 = 2^4 x 5^3", "topo da faixa: v_5(binom(2000,1))"),
]
PRODUTOS = {
    "6 = 2 x 3": 2 * 3,
    "252 = 2^2 x 3^2 x 7": 4 * 9 * 7,
    "1024 = 2^10": 2 ** 10,
    "729 = 3^6": 3 ** 6,
    "625 = 5^4": 5 ** 4,
    "343 = 7^3": 7 ** 3,
    "1331 = 11^3": 11 ** 3,
    "500500 = 2^2 x 5^3 x 7 x 11 x 13": 4 * 125 * 7 * 11 * 13,
    "2000 = 2^4 x 5^3": 16 * 125,
}


def etapa_ancoras():
    print("[1] GROUND TRUTH -- ancoras conferidas pelo proprio programa")
    print("    O esperado de cada ancora vem da FATORACAO declarada, e o programa confere")
    print("    que a fatoracao reconstroi o binomial. Nao vem de nenhum dos dois lados.")
    ok = True
    for p, n, k, esperado, fator, rotulo in ANCORAS:
        c = math.comb(n, k)
        fator_ok = (PRODUTOS[fator] == c)
        obtido_div = val_de_inteiro(c, p)
        obtido_car = original(n, k, p)
        bate = fator_ok and obtido_div == esperado and obtido_car == esperado
        ok = ok and bate
        print("    %-38s binom=%-8d [%s]" % (rotulo, c, fator))
        print("        fatoracao reconstroi=%-3s esperado=%d divisao=%d carries=%d -> %s"
              % ("SIM" if fator_ok else "NAO", esperado, obtido_div, obtido_car,
                 "OK" if bate else "FALHOU"))
    dentro = sum(1 for a in ANCORAS if N_LO <= a[1] <= N_HI)
    novos = sorted({a[0] for a in ANCORAS if a[0] in (7, 11)})
    print("    ancoras: %d no total, %d com n dentro da faixa [%d, %d], primos novos %s cobertos."
          % (len(ANCORAS), dentro, N_LO, N_HI, novos))
    print("    veredito: %s"
          % ("TODAS OK" if ok else "FALHOU -- nenhum numero desta rodada vale"))
    print()
    return ok


# =====================================================================================
# [2] AFERICAO CRUZADA contra os numeros congelados das duas sondas da montagem
# =====================================================================================
def _parse_sonda(caminho):
    """Le as linhas 'div=... dist=... nterm=...' da saida congelada. A chave e o primeiro
    token da linha, que e o id do mutante nas duas sondas."""
    if not os.path.exists(caminho):
        return None
    out = {}
    with open(caminho, encoding="utf-8", errors="replace") as fh:
        for linha in fh:
            m = re.search(r"div=([\d,]+)\s+dist=([\d,]+)\s+nterm=([\d,]+)", linha)
            if not m:
                continue
            out[linha.split()[0]] = (
                [int(v) for v in m.group(1).split(",")],
                [int(v) for v in m.group(2).split(",")],
                [int(v) for v in m.group(3).split(",")],
            )
    return out


def etapa_afericao_cruzada():
    print("[2] AFERICAO CRUZADA -- reproduzir em %d..%d os numeros congelados da montagem"
          % (SONDA_LO, SONDA_HI))
    print("    As sondas da montagem compararam contra o LACO ORIGINAL, com teto 200.")
    print("    Esta etapa faz o mesmo, com teto %d, e confere div/dist/estouros EXATOS." % CAP)
    ref = {}
    for nome in ("sonda-saida.txt", "sonda-saida-2.txt"):
        caminho = os.path.join(BUNDLE_MONTAGEM, nome)
        parcial = _parse_sonda(caminho)
        if parcial is None:
            print("    -> ABORTA: nao achei %s" % caminho)
            return False
        ref.update(parcial)
    print("    referencia lida de sonda-saida.txt e sonda-saida-2.txt: %d mutantes" % len(ref))

    pares = sum(n + 1 for n in range(SONDA_LO, SONDA_HI + 1))
    print("    pares por primo = sum_(n=%d)^(%d) (n+1) = %d" % (SONDA_LO, SONDA_HI, pares))

    dif_orig = 0
    for n in range(SONDA_LO, SONDA_HI + 1):
        for k in range(n + 1):
            c = math.comb(n, k)
            for p in PRIMOS:
                if original(n, k, p) != val_de_inteiro(c, p):
                    dif_orig += 1
    print("    premissa da sonda (laco original == v_p nesta faixa): %d divergencias em"
          % dif_orig)
    print("        %d comparacoes -> %s"
          % (pares * len(PRIMOS), "CONFERE" if dif_orig == 0 else "FALHOU"))

    base = {}
    for p in PRIMOS:
        base[p] = [original(n, k, p)
                   for n in range(SONDA_LO, SONDA_HI + 1) for k in range(n + 1)]

    conferidos = 0
    divergentes = []
    for mid, locus, edicao, nedit, fn, _step in CATALOGO:
        if mid not in ref:
            continue
        divs = []
        dist = []
        nterm = []
        for p in PRIMOS:
            i = 0
            d = 0
            s = set()
            nt = 0
            arr = base[p]
            for n in range(SONDA_LO, SONDA_HI + 1):
                for k in range(n + 1):
                    v = fn(n, k, p)
                    if v is None:
                        nt += 1
                        d += 1
                    else:
                        s.add(v)
                        if v != arr[i]:
                            d += 1
                    i += 1
            divs.append(d)
            dist.append(len(s))
            nterm.append(nt)
        esperado = ref[mid]
        if [divs, dist, nterm] == [esperado[0], esperado[1], esperado[2]]:
            conferidos += 1
        else:
            divergentes.append((mid, edicao, (divs, dist, nterm), esperado))
    print("    mutantes conferidos contra a montagem: %d de %d na referencia"
          % (conferidos, len(ref)))
    if divergentes:
        print("    -> DIVERGIU DA MONTAGEM. Isto e um ACHADO e vem antes de qualquer outro numero:")
        for mid, edicao, meu, dele in divergentes:
            print("       %-5s %-40s" % (mid, edicao))
            print("         este programa: div=%s dist=%s estouros=%s"
                  % tuple(",".join(map(str, x)) for x in meu))
            print("         a montagem   : div=%s dist=%s estouros=%s"
                  % tuple(",".join(map(str, x)) for x in dele))
    else:
        print("    -> TODOS reproduzem exatos. Duas consequencias, e as duas sao conferencia:")
        print("       (a) o teto %d nao muda numero nenhum contra o teto 200 da montagem;" % CAP)
        print("       (b) as funcoes deste programa concordam com as das sondas, que foram")
        print("           escritas de outra forma (composicao por lambda).")
    print()
    return not divergentes and dif_orig == 0


# =====================================================================================
# [3] AUDITORIA DO ESPACO DE ESTADOS DO DIGITO
# Testa a leitura estrutural da montagem ("p = 2 prende") em vez de herda-la, e confere
# cada funcao do corpo contra uma reconstrucao independente.
# =====================================================================================
def etapa_estados():
    print("[3] AUDITORIA DO ESPACO DE ESTADOS DO DIGITO")
    print("    O estado de um passo do laco original e (rx, ry, carry) com rx, ry em")
    print("    [0, p-1] e carry em {0,1}: sao 2p^2 estados (8 em p=2, 242 em p=11).")
    print("    delta_p = fracao desses estados em que (incrementa?, proximo carry) difere")
    print("    do original. Mutante que muda a ESTRUTURA do laco (while, passo, extracao")
    print("    de digito) nao e funcao do estado do digito e nao aparece aqui.")
    print()
    cab = ("    %-5s %-38s" % ("id", "edicao")
           + "".join("%12s" % ("delta p=%d" % p) for p in PRIMOS))
    print(cab)
    print("    " + "-" * (len(cab) - 4))
    deltas = {}
    for mid, locus, edicao, nedit, fn, step in CATALOGO:
        if step is None:
            continue
        linha = []
        for p in PRIMOS:
            difs = 0
            tot = 0
            for rx in range(p):
                for ry in range(p):
                    for carry in (0, 1):
                        tot += 1
                        val = rx + ry + carry
                        o = (1, val // p) if val >= p else (0, 0)
                        if step(rx, ry, carry, p) != o:
                            difs += 1
            linha.append(difs / tot)
        deltas[mid] = linha
        print("    %-5s %-38s" % (mid, edicao) + "".join("%12.6f" % d for d in linha))

    print()
    print("    CONFERENCIA: funcao usada na passada principal X reconstrucao independente")
    print("    a partir do step do digito. Fecha a brecha de o molde esconder um erro de")
    print("    transcricao: as duas vias tem de dar o mesmo numero em toda a amostra.")
    amostra = []
    for n in (203, 511, 1024, 1729, 1999):
        for k in (1, 2, 7, n // 3, n // 2, n - 1):
            if 0 <= k <= n:
                amostra.append((n, k))
    conflitos = []
    casos = 0
    for mid, locus, edicao, nedit, fn, step in CATALOGO:
        if step is None:
            continue
        for p in PRIMOS:
            for (n, k) in amostra:
                casos += 1
                x = k
                y = n - k
                c = 0
                carry = 0
                it = 0
                rec = None
                estourou = False
                while x > 0 or y > 0 or carry > 0:
                    it += 1
                    if it > CAP:
                        estourou = True
                        break
                    inc, carry = step(x % p, y % p, carry, p)
                    c += inc
                    x //= p
                    y //= p
                if not estourou:
                    rec = c
                esp = fn(n, k, p)
                if rec != esp:
                    conflitos.append((mid, p, n, k, esp, rec))
    if conflitos:
        print("    -> CONFLITO em %d de %d casos. ISTO INVALIDA A RODADA:" % (len(conflitos), casos))
        for c in conflitos[:10]:
            print("       %s p=%d n=%d k=%d passada=%s reconstruida=%s" % c)
    else:
        print("    -> as duas vias concordam nos %d casos (%d mutantes de corpo x %d primos"
              % (casos, len(deltas), len(PRIMOS)))
        print("       x %d pares). O molde nao mudou semantica." % len(amostra))
    print()
    return deltas, not conflitos


# =====================================================================================
# [4] PASSADA PRINCIPAL -- faixa inteira, contra v_p via math.comb
# =====================================================================================
def passada_principal():
    NM = len(CATALOGO)
    NP = len(PRIMOS)
    fns = [m[4] for m in CATALOGO]
    pares_por_primo = sum(n + 1 for n in range(N_LO, N_HI + 1))
    total = pares_por_primo * NP
    print("[4] PASSADA PRINCIPAL -- n de %d a %d, todo k de 0 a n, primos %s"
          % (N_LO, N_HI, PRIMOS))
    print("    pares por primo = sum_(n=%d)^(%d) (n+1) = (%d+%d) x %d / 2 = %d"
          % (N_LO, N_HI, N_LO + 1, N_HI + 1, N_HI - N_LO + 1, pares_por_primo))
    print("    total de comparacoes = %d x %d primos = %d"
          % (pares_por_primo, NP, total))
    print("    mutantes na enumeracao: %d" % NM)
    print("    lado (A) = v_p(math.comb(n,k)); math.comb calculado UMA vez por par e")
    print("    compartilhado pelos cinco primos (desenho de RES-T-064 secao 2.1).")
    print()

    div = [[0] * NP for _ in range(NM)]
    saidas = [[set() for _ in range(NP)] for _ in range(NM)]
    nterm = [[0] * NP for _ in range(NM)]
    pares_contados = [0] * NP
    max_it_orig = [0] * NP

    t0 = time.perf_counter()
    marco = t0
    for n in range(N_LO, N_HI + 1):
        for k in range(n + 1):
            c = math.comb(n, k)
            for pi in range(NP):
                p = PRIMOS[pi]
                v = val_de_inteiro(c, p)
                pares_contados[pi] += 1
                for mi in range(NM):
                    r = fns[mi](n, k, p)
                    if r is None:
                        nterm[mi][pi] += 1
                        div[mi][pi] += 1
                    else:
                        saidas[mi][pi].add(r)
                        if r != v:
                            div[mi][pi] += 1
        if n % 200 == 0:
            agora = time.perf_counter()
            print("    ... n = %4d  (%.1f s acumulados, +%.1f s desde o marco anterior)"
                  % (n, agora - t0, agora - marco), flush=True)
            marco = agora
    tempo = time.perf_counter() - t0

    # justificativa empirica do teto: quantas iteracoes o laco original realmente gasta
    for pi, p in enumerate(PRIMOS):
        for n in (N_LO, N_HI // 2, N_HI):
            for k in (1, n // 3, n // 2, n - 1):
                if 0 <= k <= n:
                    max_it_orig[pi] = max(max_it_orig[pi], iteracoes_original(n, k, p))

    print("    tempo de parede da passada principal: %.1f s" % tempo)
    print("    pares efetivamente comparados, por primo:")
    for pi, p in enumerate(PRIMOS):
        print("        p = %-3d %d pares  (esperado %d -> %s)"
              % (p, pares_contados[pi], pares_por_primo,
                 "CONFERE" if pares_contados[pi] == pares_por_primo else "NAO CONFERE"))
    print("    total comparado = %d (esperado %d -> %s)"
          % (sum(pares_contados), total,
             "CONFERE" if sum(pares_contados) == total else "NAO CONFERE"))
    print("    teto de iteracoes usado = %d; iteracoes que o laco ORIGINAL gasta, maximo" % CAP)
    print("    observado por primo em amostra de extremos: %s"
          % ", ".join("p=%d:%d" % (PRIMOS[pi], max_it_orig[pi]) for pi in range(NP)))
    print("    -> o teto esta %.0fx acima do pior caso terminante observado; ele separa"
          % (CAP / max(max_it_orig)))
    print("       'nao termina' de 'termina devagar', e nao trunca computacao valida.")
    print()
    return div, saidas, nterm, pares_por_primo, tempo, pares_contados


# =====================================================================================
# [5] VEREDITO
# =====================================================================================
def etapa_veredito(div, saidas, nterm, pares, deltas):
    NP = len(PRIMOS)
    NM = len(CATALOGO)
    print("[5] VEREDITO CONTRA O CRITERIO DE MORTE")
    print()
    print("    DEFINICAO DE APTO USADA (criterio de aceitacao 5):")
    print("        apto = 0 < taxa < 1% simultaneamente nos CINCO primos.")
    print("    A guarda `> 0` nao esta na letra do criterio de morte, e e OP-292 que a")
    print("    exige: sem ela um mutante EQUIVALENTE -- taxa 0, que o comparador nao")
    print("    detecta em par nenhum -- satisfaz o criterio e permitiria um `passou` vazio.")
    print("    O enunciado do objetivo tem a guarda que falta ao criterio: ele diz")
    print("    'e o comparador de verificacao-kummer-estendida.py o detecta'.")
    print("    O criterio NAO foi reescrito, foi APERTADO; a leitura literal e reportada")
    print("    lado a lado abaixo, para o revisor julgar as duas.")
    print()

    taxas = [[div[mi][pi] / pares for pi in range(NP)] for mi in range(NM)]

    cab = ("    %-5s %-7s %-38s %-3s" % ("id", "locus", "edicao", "ed")
           + "".join("%11s" % ("taxa p=%d" % p) for p in PRIMOS))
    print("    ENUMERACAO -- uma linha por mutante, as cinco taxas")
    print(cab)
    print("    " + "-" * (len(cab) - 4))
    for mi, (mid, locus, edicao, nedit, fn, step) in enumerate(CATALOGO):
        print("    %-5s %-7s %-38s %-3d" % (mid, locus, edicao, nedit)
              + "".join("%11.6f" % t for t in taxas[mi]))
    print()
    print("    ENUMERACAO -- divergencias absolutas | saidas distintas | estouros do teto")
    print("    (a taxa acima e div/%d por primo, recomputavel destes inteiros)" % pares)
    for mi, (mid, locus, edicao, nedit, fn, step) in enumerate(CATALOGO):
        print("    %-5s %-38s div=%s dist=%s estouros=%s"
              % (mid, edicao,
                 ",".join(str(div[mi][pi]) for pi in range(NP)),
                 ",".join(str(len(saidas[mi][pi])) for pi in range(NP)),
                 ",".join(str(nterm[mi][pi]) for pi in range(NP))))
    print()

    def rotulo(mi):
        return "%s  %s" % (CATALOGO[mi][0], CATALOGO[mi][2])

    nao_termina = [mi for mi in range(NM) if any(nterm[mi][pi] > 0 for pi in range(NP))]
    print("    MUTANTES QUE NAO TERMINAM (criterio de aceitacao 8)")
    print("    Teto declarado: %d iteracoes por par. Um mutante que nao termina NAO e um" % CAP)
    print("    mutante de taxa 1,000 -- a diferenca aparece aqui, nao dissolvida na taxa.")
    for mi in nao_termina:
        onde = ", ".join("p=%d:%d/%d" % (PRIMOS[pi], nterm[mi][pi], pares)
                         for pi in range(NP) if nterm[mi][pi] > 0)
        todo = all(nterm[mi][pi] == pares for pi in range(NP))
        print("        %-45s [%s] %s"
              % (rotulo(mi), "TODO o dominio" if todo else "parte do dominio", onde))
    print("        total: %d de %d mutantes estouram o teto em ao menos um par"
          % (len(nao_termina), NM))
    print()

    equivalentes = [mi for mi in range(NM) if all(t == 0 for t in taxas[mi])]
    literal = [mi for mi in range(NM) if all(t < 0.01 for t in taxas[mi])]
    aptos = [mi for mi in range(NM) if all(0 < t < 0.01 for t in taxas[mi])]
    aptos1 = [mi for mi in aptos if CATALOGO[mi][3] == 1]

    print("    apto-LITERAL (taxa < 1%% nos cinco, a letra do criterio): %d" % len(literal))
    for mi in literal:
        print("        %-45s ed=%d taxas=%s"
              % (rotulo(mi), CATALOGO[mi][3], [round(t, 6) for t in taxas[mi]]))
    print("    -> o conjunto apto-LITERAL e exatamente o conjunto dos EQUIVALENTES: %s"
          % (sorted(literal) == sorted(equivalentes)))
    print()
    print("    apto-DETECTAVEL (0 < taxa < 1%% nos cinco, a definicao usada): %d" % len(aptos))
    if aptos:
        for mi in aptos:
            print("        %-45s ed=%d taxas=%s"
                  % (rotulo(mi), CATALOGO[mi][3], [round(t, 6) for t in taxas[mi]]))
        print("        restrito a UMA edicao (o que o criterio pede): %d" % len(aptos1))
    else:
        print("        NENHUM -- nem com uma edicao, nem com as duas edicoes incluidas")
    print()
    print("    EQUIVALENTES (taxa 0 nos cinco primos): %d" % len(equivalentes))
    for mi in equivalentes:
        print("        %-45s ed=%d" % (rotulo(mi), CATALOGO[mi][3]))
    print()

    print("    PISO (criterio de aceitacao 6)")
    print("    Metrica de ordenacao declarada: a MAXIMA das cinco taxas. E a que o criterio")
    print("    mede -- ele pede taxa < 1%% SIMULTANEAMENTE nos cinco primos, e o vinculo")
    print("    simultaneo e exatamente o maximo. A menor taxa em p = 2 isolada tambem e")
    print("    reportada, porque 'menor taxa' e ambiguo em cinco numeros.")
    acusam = [mi for mi in range(NM) if all(t > 0 for t in taxas[mi])]
    acusam1 = [mi for mi in acusam if CATALOGO[mi][3] == 1]
    for etiqueta, conj in (("UMA edicao -- o que o criterio pede", acusam1),
                           ("qualquer numero de edicoes", acusam)):
        if not conj:
            print("        [%s] NENHUM mutante acusa nos cinco primos" % etiqueta)
            continue
        por_max = sorted(conj, key=lambda mi: max(taxas[mi]))
        por_p2 = sorted(conj, key=lambda mi: taxas[mi][0])
        print("        [%s] %d mutantes acusam (taxa > 0) nos cinco primos"
              % (etiqueta, len(conj)))
        mi = por_max[0]
        print("            PISO por taxa MAXIMA: %-45s max=%.6f"
              % (rotulo(mi), max(taxas[mi])))
        print("                taxas=%s" % [round(t, 6) for t in taxas[mi]])
        print("                a barra do criterio e 0,01 -> o piso esta %.0fx acima dela"
              % (max(taxas[mi]) / 0.01))
        mj = por_p2[0]
        print("            PISO por taxa em p=2: %-45s p2=%.6f"
              % (rotulo(mj), taxas[mj][0]))
        print("                taxas=%s" % [round(t, 6) for t in taxas[mj]])
        print("            as 5 menores taxas maximas:")
        for mi in por_max[:5]:
            print("              %-45s max=%.6f taxas=%s"
                  % (rotulo(mi), max(taxas[mi]), [round(t, 6) for t in taxas[mi]]))
    print()

    print("    QUAL METADE DO CRITERIO E QUE E INALCANCAVEL: 'uma edicao' ou 'nos cinco'?")
    print("    O criterio pede DUAS coisas ao mesmo tempo -- uma edicao, e taxa na faixa nos")
    print("    CINCO primos. O veredito acima diz que o conjunto e vazio, mas nao diz qual")
    print("    das duas exigencias o esvazia. Isto mede: para cada subconjunto nao vazio dos")
    print("    cinco primos, existe mutante de UMA edicao com 0 < taxa < 1% em todo primo do")
    print("    subconjunto? Nao muda o veredito -- o criterio pede os cinco -- mas localiza a")
    print("    barreira, que e o que a declaracao do ramo de falha precisa nomear.")
    print()
    idx = list(range(NP))
    satisf = []
    for mascara in range(1, 1 << NP):
        sub = [pi for pi in idx if mascara >> pi & 1]
        cand = [mi for mi in range(NM)
                if CATALOGO[mi][3] == 1 and all(0 < taxas[mi][pi] < 0.01 for pi in sub)]
        if cand:
            melhor = min(cand, key=lambda mi: max(taxas[mi][pi] for pi in sub))
            satisf.append((len(sub), [PRIMOS[pi] for pi in sub], melhor,
                           max(taxas[melhor][pi] for pi in sub)))
    if not satisf:
        print("        NENHUM subconjunto, nem de um unico primo, admite mutante de uma")
        print("        edicao com 0 < taxa < 1%.")
    else:
        maior = max(s[0] for s in satisf)
        print("        maior subconjunto que admite mutante de UMA edicao: %d primos de %d"
              % (maior, NP))
        for tam, primos_sub, mi, pior in sorted(satisf, reverse=True)[:8]:
            print("            %-16s %-45s pior taxa no subconjunto = %.6f"
                  % (str(primos_sub), rotulo(mi), pior))
        print("        subconjuntos que NAO admitem nenhum: %d de %d"
              % ((1 << NP) - 1 - len(satisf), (1 << NP) - 1))
        contem2 = [s for s in satisf if 2 in s[1]]
        print("        subconjuntos que CONTEM p=2 e admitem algum: %d" % len(contem2))
    print()

    print("    A LEITURA ESTRUTURAL ('p = 2 prende'), MEDIDA E NAO HERDADA")
    quem_prende = [0] * NP
    for mi in acusam:
        arg = max(range(NP), key=lambda pi: taxas[mi][pi])
        quem_prende[arg] += 1
    print("        entre os %d mutantes que acusam nos cinco primos, o primo que realiza a"
          % len(acusam))
    print("        taxa MAXIMA -- o que prende o vinculo simultaneo -- e:")
    for pi, p in enumerate(PRIMOS):
        print("            p = %-3d prende em %d de %d" % (p, quem_prende[pi], len(acusam)))
    if deltas:
        d2 = sorted(((mid, deltas[mid][0]) for mid in deltas if deltas[mid][0] > 0),
                    key=lambda r: r[1])
        if d2:
            print("        menor delta em p = 2 (fracao dos 8 estados do digito em que o")
            print("        mutante de corpo difere do original), entre os que diferem:")
            for mid, d in d2[:5]:
                print("            %-5s delta_2 = %.6f = %d/8" % (mid, d, round(d * 8)))
            dmin = d2[0][1]
            L = math.log2(N_HI)
            print("        um digito difere com probabilidade >= %.4f. Um par (n,k) tem"
                  % dmin)
            print("        ~log_2(n) = %.1f posicoes de digito em n <= %d e diverge se"
                  % (L, N_HI))
            print("        QUALQUER uma disparar. Se as posicoes fossem independentes, a")
            print("        taxa por par seria ~1-(1-delta)^L = %.4f -- duas ordens de"
                  % (1 - (1 - dmin) ** L))
            print("        grandeza acima da barra de 0,01. As posicoes NAO sao")
            print("        independentes, e por isso o numero medido difere deste; a conta")
            print("        entra como ordem de grandeza que explica o piso, nao como")
            print("        predicao ajustada.")
    print()
    return aptos, aptos1, equivalentes, acusam, acusam1, taxas


# =====================================================================================
# MODO --custo : atribuicao do custo, rodavel sozinho (nao repete a passada de 23 min)
# Pergunta: por que a passada principal custou 2,75x a estimativa da montagem escalada
# por mutante? A hipotese e que o modelo de custo da montagem (custo.py) usou o LACO
# ORIGINAL como substituto de todo mutante, e o original nunca estoura o teto -- enquanto
# 12 dos 66 mutantes estouram, rodando CAP iteracoes no lugar das 4 a 11 do original.
# Esta etapa mede a diferenca em vez de afirma-la.
# =====================================================================================
ESTOURAM = ["V7", "V11", "C4", "C5", "C6", "C7", "C8", "S5", "E5", "E6", "E10", "E17"]


def modo_custo():
    amostra = list(range(250, 2001, 100))
    pares_faixa = sum(n + 1 for n in range(N_LO, N_HI + 1))
    todos = [m[4] for m in CATALOGO]
    sem = [m[4] for m in CATALOGO if m[0] not in ESTOURAM]
    print("ATRIBUICAO DO CUSTO -- por que a passada principal custou mais que a estimativa")
    print("amostra: %d linhas (n = %d, %d, ..., %d), todos os k, cinco primos"
          % (len(amostra), amostra[0], amostra[1], amostra[-1]))
    print("mutantes que estouram o teto de %d iteracoes: %d de %d -> %s"
          % (CAP, len(ESTOURAM), len(CATALOGO), ", ".join(ESTOURAM)))
    print()
    resultados = {}
    for etiqueta, fns in (("os %d mutantes" % len(todos), todos),
                          ("so os %d que TERMINAM" % len(sem), sem),
                          ("lado (A) sozinho", None)):
        t = time.perf_counter()
        pares = 0
        for n in amostra:
            for k in range(n + 1):
                pares += 1
                if fns is None:
                    c = math.comb(n, k)
                    for p in PRIMOS:
                        val_de_inteiro(c, p)
                else:
                    for p in PRIMOS:
                        for f in fns:
                            f(n, k, p)
        dt = time.perf_counter() - t
        us = dt / pares * 1e6
        proj = dt / pares * pares_faixa
        resultados[etiqueta] = (us, proj)
        print("    %-28s %9.1f us/par   -> %8.1f s na faixa inteira" % (etiqueta, us, proj))
    print()
    us_todos, proj_todos = resultados["os %d mutantes" % len(todos)]
    us_sem, proj_sem = resultados["so os %d que TERMINAM" % len(sem)]
    us_a, proj_a = resultados["lado (A) sozinho"]
    print("    LEITURA:")
    print("    os %d mutantes que estouram o teto respondem por %.1f - %.1f = %.1f s da"
          % (len(ESTOURAM), proj_todos, proj_sem, proj_todos - proj_sem))
    print("    faixa inteira, ou %.0f%% do lado (B), sendo %.0f%% dos mutantes."
          % (100 * (proj_todos - proj_sem) / proj_todos,
             100 * len(ESTOURAM) / len(CATALOGO)))
    print("    custo por mutante que TERMINA : %.3f us/par" % (us_sem / len(sem)))
    print("    custo por mutante que ESTOURA : %.3f us/par"
          % ((us_todos - us_sem) / len(ESTOURAM)))
    print("    razao estoura/termina = %.1fx, contra CAP/iteracoes_do_original ~ %d/7 = %.1f"
          % (((us_todos - us_sem) / len(ESTOURAM)) / (us_sem / len(sem)), CAP, CAP / 7))
    print("    custo.py da montagem mediu 3,489 us/par para UM contador nos cinco primos,")
    print("    usando o LACO ORIGINAL como substituto de todo mutante; medido aqui para um")
    print("    mutante que termina: %.3f us/par." % (us_sem / len(sem)))
    print("    projecao total (A + B) = %.1f + %.1f = %.1f s" % (proj_a, proj_todos, proj_a + proj_todos))
    return 0


def main():
    if "--custo" in sys.argv:
        return modo_custo()
    t_ini = time.perf_counter()
    print("=" * 100)
    print("T-083 -- ENUMERACAO DE MUTANTES DE UMA EDICAO NO LACO DE 12_kummer_single_carry.py")
    print("=" * 100)
    print()
    print("[0] PARAMETROS")
    print("    alvo   : bundle/arquivos/legacy/labs_archive/relacao_primo_quadrado_avancado/")
    print("             experiments/12_kummer_single_carry.py, linhas 12-22 (val_p)")
    print("    faixa  : n de %d a %d, todo k de 0 a n" % (N_LO, N_HI))
    print("    primos : %s" % PRIMOS)
    print("    lado A : v_p(binom(n,k)) por divisao inteira repetida de math.comb(n,k)")
    print("    teto   : %d iteracoes por par (justificado no comentario do fonte e" % CAP)
    print("             conferido nas etapas [2] e [4])")
    print("    python : %s" % sys.version.split()[0])
    print()
    print("[0b] GRAMATICA DE OPERADORES DECLARADA (criterio de aceitacao 10)")
    print(GRAMATICA)

    if not etapa_ancoras():
        print("ABORTADO: ancora de ground truth falhou. Estado = erro.")
        return 2

    ok_cruz = etapa_afericao_cruzada()

    deltas, ok_estados = etapa_estados()
    if not ok_estados:
        print("ABORTADO: as duas vias de um mesmo mutante discordam. Estado = erro.")
        return 2

    div, saidas, nterm, pares, tempo, pares_contados = passada_principal()

    mi_c1 = [i for i, m in enumerate(CATALOGO) if m[0] == "C1"][0]
    soma_c1 = sum(div[mi_c1])
    print("    ANCORA DE EQUIVALENCIA (exigida pelo briefing, segunda classe de ancora)")
    print("    O mutante C1 `carry = 1` tem de sair com 0 divergencias nos cinco primos:")
    print("    RES-T-064 secao 5 o mediu equivalente sobre estes mesmos %d pares."
          % sum(pares_contados))
    print("        C1 divergencias por primo: %s   total = %d -> %s"
          % (",".join(str(d) for d in div[mi_c1]), soma_c1,
             "OK" if soma_c1 == 0 else "FALHOU -- o comparador de mutantes esta errado"))
    if soma_c1 != 0:
        print("ABORTADO: ancora de equivalencia falhou. Estado = erro.")
        return 2
    print()

    etapa_veredito(div, saidas, nterm, pares, deltas)

    print("[6] CUSTO REAL MEDIDO, contra as estimativas da montagem")
    print("    metodo: time.perf_counter() em volta da passada principal inteira; tempo de")
    print("    parede, maquina unica, sem concorrencia declarada, Python %s,"
          % sys.version.split()[0])
    print("    interpretador unico, sem threads.")
    print("    passada principal (%d mutantes + lado A, %d comparacoes): %.1f s"
          % (len(CATALOGO), sum(pares_contados), tempo))
    print("    estimativa da montagem para 49 mutantes + lado A: 381 s (41,9 + 339)")
    print("    escalada por mutante para %d: 41,9 + 339 x %d/49 = %.1f s"
          % (len(CATALOGO), len(CATALOGO), 41.9 + 339 * len(CATALOGO) / 49))
    print("    razao medido/estimado = %.2f" % (tempo / (41.9 + 339 * len(CATALOGO) / 49)))
    print("    tempo total do programa, todas as etapas: %.1f s" % (time.perf_counter() - t_ini))
    print("    afericao cruzada da etapa [2] reproduziu a montagem: %s" % ok_cruz)
    print()
    print("=" * 100)
    return 0


if __name__ == "__main__":
    sys.exit(main())

## research/tarefas/T-083/outbox/resultado.md

---
id: RES-T-083
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-083
papel: agente-cientifico
ator: agente-2
criado_em: 2026-08-20
atualizado_em: 2026-08-25
---

# T-083 — o piso de detecção do comparador de carries: nenhum mutante de uma edição no laço fica abaixo de 1% nos cinco primos, e o piso medido está 70 vezes acima da barra

Todo número deste documento vem de `outbox/enumeracao-mutantes.py`, rodado de
`research/tarefas/T-083/` com `python outbox/enumeracao-mutantes.py`. Os rótulos entre
colchetes — `[0]` a `[6]` — são as etiquetas da própria saída do programa. A seção 9 traz
os números de custo, que vêm de um segundo modo do **mesmo** arquivo,
`python outbox/enumeracao-mutantes.py --custo`, que roda sozinho e não repete a passada
principal.

## 0. Estado de execução e rigor

- **Estado: `falhou`, e `falhou` aqui é resultado.** O ramo de falha do critério de morte foi
  acionado: entre **66** mutantes enumerados, **nenhum** produz taxa de divergência
  estritamente positiva e abaixo de 0,01 simultaneamente nos cinco primos. `[5]`.
- **O que isso entrega, porque é o que o critério manda entregar nesse ramo:** o piso é
  `if val == p`, com taxa máxima sobre os cinco primos de **0,696592** — **70 vezes** a barra
  de 0,01. A declaração que o critério pede está na seção 6.
- **`falhou` é a classificação científica da execução (papel §8), não o estado da tarefa.**
  A tarefa vai para `resultado_entregue`. Quem julga mérito é o `revisor-critico`; `falhou`
  como estado operacional só é alcançável de `em_revisao`, e não é decisão minha.
- **Rigor alcançado: R3** — validado no escopo, reproduzido contra medição independente
  (seção 3), e com as duas implementações do mesmo mutante conferidas uma contra a outra
  `[3]`. Não sobe a R4: a enumeração é um **catálogo sob gramática declarada**, não o
  universo das mutações de uma edição (seção 8), e a faixa continua finita.
- **Critério de morte: ACIONADO.** Era a expectativa pré-registrada pela montagem, e o
  resultado a confirma na faixa inteira e a reforça — o piso subiu, não desceu (seção 7.1).
- **Pares comparados: 1.982.700 por primo, nos cinco primos, 9.913.500 no total.** Conferido
  pelo programa contra `sum_{n=201}^{2000}(n+1) = (202+2001) x 1800/2 = 1.982.700`. `[4]`.
- **Ambiente:** Python 3.14.7 (`sys.version`, impresso pelo programa), processo único, sem
  dependência externa — só `math`, `os`, `re`, `sys`, `time`, da biblioteca padrão.
- **Custo de parede: 1.404,8 s** (23,4 min) para o programa inteiro, dos quais **1.379,5 s**
  são a passada principal. Método: `time.perf_counter()`. Seção 9.
- **Reprodutibilidade:** o programa foi rodado **duas** vezes, a segunda depois de eu
  acrescentar a etapa da seção 6.1. As duas tabelas de divergências absolutas, saídas
  distintas e estouros são **idênticas linha a linha** nos 66 mutantes; só os tempos de
  parede diferem (1.372,0 s e 1.379,5 s). Os números deste documento são os da segunda.

## 1. Hipótese pré-registrada

- **Hipótese:** se o comparador de `verificacao-kummer-estendida.py` tem poder de detecção
  contra erro sutil e não só contra erro grosseiro, então existe ao menos um mutante de uma
  edição no laço de `12_kummer_single_carry.py` que diverge de `v_p(binom(n,k))` em menos de
  1% dos pares nos cinco primos e ainda assim é detectado — porque um comparador cujo menor
  erro detectável é grande só demonstra poder contra a classe grande.
- **Predição:** ao enumerar as mutações de uma edição nos cinco loci e medir a taxa de cada
  uma na faixa `n` de 201 a 2000, espera-se encontrar ao menos um mutante com
  `0 < taxa < 0,01` nos cinco primos.
- **Critério de sucesso:** apoiada se existir tal mutante.
- **Critério de morte:** abandonada se nenhuma mutação de uma edição produzir taxa abaixo de
  1% simultaneamente nos cinco primos — e nesse caso o resultado é a menor taxa alcançada, o
  mutante que a alcançou, e a declaração de que a detecção de erro sutil **não** é
  demonstrável com mutante de uma edição neste laço.
- **Rigor pretendido:** R3.

## 2. A definição de "apto" que usei, e por quê

**Critério de aceitação 5.** A definição usada é:

> **apto = `0 < taxa < 0,01` simultaneamente nos cinco primos.**

A guarda `> 0` **não está na letra** do critério de morte, e é `OP-292` que a exige. Sem ela,
um mutante **equivalente** — que não difere do original em par nenhum, e que portanto o
comparador não detecta em coisa alguma — satisfaz o critério e permitiria declarar `passou`
sobre nada. O enunciado do objetivo tem a guarda que falta ao critério: ele diz *"e o
comparador de `verificacao-kummer-estendida.py` o detecta"*.

**O critério não foi reescrito; foi apertado.** As duas leituras são reportadas lado a lado
em `[5]` e na seção 5, para que o revisor julgue as duas. E a diferença entre elas não é
teórica nesta rodada:

| leitura | mutantes que satisfazem | o que são |
|---|---:|---|
| `taxa < 0,01` nos cinco (a letra) | **13** | todos com taxa **exatamente 0** — são os equivalentes |
| `0 < taxa < 0,01` nos cinco (a usada) | **0** | nenhum, com uma edição ou com duas |

O programa confere e imprime que o conjunto apto-literal é **exatamente** o conjunto dos
equivalentes (`[5]`: `-> o conjunto apto-LITERAL e exatamente o conjunto dos EQUIVALENTES:
True`). Ou seja: sob a letra, os 13 "aprovados" são 13 programas que não têm erro nenhum.

## 3. Aferição contra medição independente — `[2]`

Antes de qualquer número próprio, o programa reproduz os números **congelados** das duas
sondas da montagem, na faixa delas (`n` de 201 a 400, 60.300 pares por primo), lendo
`bundle/arquivos/montagem/sonda-saida.txt` e `sonda-saida-2.txt` e comparando **inteiro
contra inteiro** — divergências absolutas, saídas distintas e estouros do teto.

- **premissa da sonda conferida, não suposta:** o laço original é igual a `v_p` nesta faixa —
  **0** divergências em 301.500 comparações;
- **49 de 49 mutantes reproduzem exatos**, nos três campos.

Isso afere duas coisas de uma vez, e as duas importam:

1. **o teto de 64 iterações deste programa não muda número nenhum** contra o teto de 200 das
   sondas (seção 8.2);
2. **as funções deste programa concordam com as das sondas**, que foram escritas de outra
   forma — composição por `lambda` lá, molde especializado por locus aqui.

**Segunda aferição, contra `RES-T-064`, na faixa inteira.** Dois mutantes desta enumeração
são medições publicadas de `T-064`, e reproduzem exatas nos 1.982.700 pares por primo:

| mutante | `RES-T-064` | medido aqui `[5]` |
|---|---|---|
| `val = rx + ry` (V1), divergências | 1.417.526 / 931.230 / 479.610 / 227.143 / 154.880 | **idênticas** |
| `val = rx + ry` (V1), saídas distintas | 10 / 7 / 5 / 4 / 4 | **idênticas** |
| `carry = 1` (C1), divergências | 0 / 0 / 0 / 0 / 0 | **idênticas** |
| `carry = 1` (C1), saídas distintas | 11 / 7 / 5 / 4 / 4 | **idênticas** |

A linha de `C1` é a **âncora de equivalência** que o briefing exige como segunda classe de
ground truth: se `carry = 1` acusasse qualquer divergência, o comparador de mutantes estaria
errado e nenhum número da rodada valeria. O programa aborta com `erro` nesse caso; não
disparou.

## 4. Ground truth no output — `[1]`

14 âncoras, todas **OK**. O esperado de cada uma vem da **fatoração declarada**, e o programa
confere que a fatoração reconstrói o binomial — a âncora se justifica no próprio output, não
por afirmação neste texto. Copiadas de `verificacao-kummer-estendida.py` (`T-064`).

- 2 herdadas de `T-062`: `v_2(binom(4,2)) = v_2(6) = 1`, `v_5(binom(10,5)) = v_5(252) = 0`;
- **12 com `n` dentro da faixa** `201..2000`, incluindo o topo (`v_2(binom(2000,1)) = 4`);
- **os primos novos 7 e 11 cobertos** — `v_7(binom(343,1)) = 3`, `v_11(binom(1331,1)) = 3`,
  e as duas de `binom(1001,2) = 500500`.

Cada âncora é conferida pelas **duas** vias — divisão inteira do `math.comb` e contagem de
carries — e as duas têm de bater com a fatoração.

## 5. A enumeração — `[5]`

**Critério de aceitação 4.** 66 mutantes: os **49** da montagem (obrigatórios: "pode conter
mais, nunca menos") mais **17** acrescentados por esta tarefa, escolhidos dentro da mesma
gramática e de propósito para disparar raro. `ed` é o número de edições; `ed=2` são os cinco
que a montagem incluiu para mostrar que nem afrouxando a regra o piso desce, e estão
**excluídos** do veredito estrito.

As taxas são razões, recomputáveis das divergências absolutas da tabela seguinte com o mesmo
denominador (1.982.700 por primo): `1.042.624 / 1.982.700 = 0,525861`.

| id | locus | edição | ed | p=2 | p=3 | p=5 | p=7 | p=11 |
|---|---|---|:--:|--:|--:|--:|--:|--:|
| W1 | while | `while x > 0 or y > 0` | 1 | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| W2 | while | `while (x > 0 and y > 0) or carry > 0` | 1 | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| W3 | while | `while x > 0 or y > 0 or carry > 1` | 1 | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| W4 | while | `while x > 1 or y > 0 or carry > 0` | 1 | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| W5 | while | `while x > 0 or (y > 0 and carry > 0)` | 1 | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| V1 | val | `val = rx + ry` | 1 | 0,714947 | 0,469678 | 0,241897 | 0,114562 | 0,078116 |
| V2 | val | `val = rx + carry` | 1 | 0,922977 | 0,893518 | 0,843055 | 0,792414 | 0,785208 |
| V3 | val | `val = ry + carry` | 1 | 0,922977 | 0,893518 | 0,843055 | 0,792414 | 0,785208 |
| V4 | val | `val = rx - ry + carry` | 1 | 0,922977 | 0,893518 | 0,843055 | 0,792414 | 0,785208 |
| V5 | val | `val = rx + ry - carry` | 1 | 0,787594 | 0,603174 | 0,352054 | 0,200609 | 0,143305 |
| V6 | val | `val = rx * ry + carry` | 1 | 0,922977 | 0,788507 | 0,344007 | 0,290019 | 0,443905 |
| V7 | val | `val = rx + ry + carry + 1` † | 1 | 1,000000 | 0,955620 | 0,583886 | 0,341523 | 0,233404 |
| V8 | val | `val = rx + ry + carry - 1` | 1 | 0,922977 | 0,788507 | 0,534404 | 0,322615 | 0,225516 |
| V9 | val | `val = ry + rx + carry` | 1 | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| V10 | val | `val = rx + ry + carry * carry` | 1 | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| V11 | val | `val = rx + ry + carry + p` † | 1 | 1,000000 | 1,000000 | 1,000000 | 1,000000 | 1,000000 |
| T1 | limiar | `if val > p` | 1 | 0,922977 | 0,788507 | 0,534404 | 0,322615 | 0,225516 |
| T2 | limiar | `if val >= p - 1` | 1 | 1,000000 | 0,943146 | 0,579846 | 0,340729 | 0,233154 |
| T3 | limiar | `if val >= p + 1` | 1 | 0,922977 | 0,788507 | 0,534404 | 0,322615 | 0,225516 |
| T4 | limiar | `if val > p - 1` | 1 | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| T5 | limiar | `if val <= p` | 1 | 0,974001 | 0,934757 | 0,889905 | 0,840885 | 0,885596 |
| T6 | limiar | `if val >= 2*p` | 1 | 0,922977 | 0,893518 | 0,843055 | 0,792414 | 0,785208 |
| **T7** | limiar | **`if val == p`** | 1 | **0,525861** | 0,627571 | 0,654357 | 0,664582 | **0,696592** |
| T8 | limiar | `if val >= 2*p - 1` | 1 | 0,922977 | 0,893518 | 0,843055 | 0,792414 | 0,785208 |
| T9 | limiar | `if val > 2*p - 2` | 1 | 0,922977 | 0,893518 | 0,843055 | 0,792414 | 0,785208 |
| T10 | limiar | `if val >= p and val < 2*p - 1` ‡ | 2 | 0,525861 | 0,183061 | 0,044409 | 0,014023 | 0,003329 |
| T11 | limiar | `if val >= p and rx > 0` ‡ | 2 | 0,533211 | 0,207348 | 0,055630 | 0,017319 | 0,007379 |
| T12 | limiar | `if val >= p and carry == 0` ‡ | 2 | 0,787594 | 0,641940 | 0,471478 | 0,363737 | 0,331937 |
| T13 | limiar | `if val >= p or rx == p - 1` ‡ | 2 | 0,810794 | 0,382704 | 0,104131 | 0,040233 | 0,016304 |
| C1 | carry | `carry = 1` | 1 | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| C2 | carry | `carry = 0` | 1 | 0,714947 | 0,469678 | 0,241897 | 0,114562 | 0,078116 |
| C3 | carry | `carry = val % p` | 1 | 0,714947 | 0,357671 | 0,214342 | 0,232941 | 0,170147 |
| C4 | carry | `carry = val // p + 1` † | 1 | 0,922977 | 0,682084 | 0,240263 | 0,105651 | 0,074315 |
| C5 | carry | `carry = val` † | 1 | 0,922977 | 0,893518 | 0,843055 | 0,792414 | 0,785208 |
| C6 | carry | `carry = p` † | 1 | 0,922977 | 0,893518 | 0,843055 | 0,792414 | 0,785208 |
| C7 | carry | `else: carry = 1` † | 1 | 1,000000 | 1,000000 | 1,000000 | 1,000000 | 1,000000 |
| C8 | carry | `else: carry = val` † | 1 | 1,000000 | 1,000000 | 1,000000 | 1,000000 | 1,000000 |
| C9 | carry | `carry = val // p if val < 2*p-1 else 0` ‡ | 2 | 0,269842 | 0,053572 | 0,007389 | 0,001112 | 0,000305 |
| C10 | carry | `carry = 1 - val // p` | 1 | 0,714947 | 0,469678 | 0,241897 | 0,114562 | 0,078116 |
| R1 | rx/ry | `rx = x % (p + 1)` | 1 | 0,902405 | 0,814361 | 0,702104 | 0,640135 | 0,560557 |
| R2 | rx/ry | `ry = y % (p + 1)` | 1 | 0,902405 | 0,814361 | 0,702104 | 0,640135 | 0,560557 |
| R3 | rx/ry | `rx = x % (p * p)` | 1 | 0,984281 | 0,964916 | 0,910940 | 0,891892 | 0,816845 |
| R4 | rx/ry | `rx = x // p` | 1 | 0,990877 | 0,950852 | 0,851383 | 0,777767 | 0,622787 |
| S1 | passo | `x //= p + 1` | 1 | 0,828244 | 0,728159 | 0,623116 | 0,510897 | 0,413199 |
| S2 | passo | `y //= p + 1` | 1 | 0,828244 | 0,728159 | 0,623116 | 0,510897 | 0,413199 |
| S3 | passo | `x //= p * p` | 1 | 0,824996 | 0,735660 | 0,623798 | 0,504525 | 0,486986 |
| S4 | passo | `y //= p * p` | 1 | 0,824996 | 0,735660 | 0,623798 | 0,504525 | 0,486986 |
| S5 | passo | `x //= p - 1` † | 1 | 0,999092 | 0,796574 | 0,635200 | 0,556052 | 0,431486 |
| S6 | passo | `x, y = y // p, x // p` | 1 | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| E1 | limiar | `if val >= p - 2` | 1 | 1,000000 | 1,000000 | 0,847932 | 0,714151 | 0,409981 |
| E2 | limiar | `if val > 0` | 1 | 1,000000 | 1,000000 | 1,000000 | 1,000000 | 1,000000 |
| E3 | limiar | `if rx + ry >= p` | 1 | 0,714947 | 0,469678 | 0,241897 | 0,114562 | 0,078116 |
| E4 | limiar | `if val < p` | 1 | 0,936608 | 0,896346 | 0,876739 | 0,753989 | 0,921583 |
| E5 | val | `val = rx + ry + carry * p` † | 1 | 0,922977 | 0,893518 | 0,843055 | 0,792414 | 0,785208 |
| E6 | val | `val = rx + ry + 2*carry` † | 1 | 0,922977 | 0,702746 | 0,253175 | 0,109284 | 0,074537 |
| E7 | val | `val = rx + ry * carry` | 1 | 0,922977 | 0,893518 | 0,843055 | 0,792414 | 0,785208 |
| **E8** | val | **`val = rx * rx + ry + carry`** | 1 | **0,000000** | 0,553861 | 0,687954 | 0,800255 | 0,706073 |
| E9 | carry | `carry = val // (p + 1)` | 1 | 0,714947 | 0,347423 | 0,103541 | 0,033522 | 0,014453 |
| E10 | carry | `carry = val // (p - 1)` † | 1 | 0,922977 | 0,441936 | 0,036060 | 0,006718 | 0,001861 |
| E11 | carry | `carry = val % 2` | 1 | 0,714947 | 0,206482 | 0,106905 | 0,051013 | 0,036339 |
| E12 | carry | `else: carry = val // p` | 1 | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| E13 | while | `while x > 0 and y > 0 or carry > 0` | 1 | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| E14 | while | `while x > 0 or y > 1 or carry > 0` | 1 | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| E15 | rx/ry | `ry = y % (p * p)` | 1 | 0,984281 | 0,964916 | 0,910940 | 0,891892 | 0,816845 |
| E16 | rx/ry | `ry = y // p` | 1 | 0,990877 | 0,950852 | 0,851383 | 0,777767 | 0,622787 |
| E17 | passo | `y //= p - 1` † | 1 | 0,999092 | 0,796574 | 0,635200 | 0,556052 | 0,431486 |

† **estoura o teto de iterações** em parte ou em todo o domínio — seção 8.2, e a contagem
está na tabela abaixo. ‡ são **duas** edições e estão fora do veredito estrito.

### 5.1 Divergências absolutas, saídas distintas e estouros

As cinco taxas de cada linha acima são estes inteiros divididos por 1.982.700.

**A divergência soma resposta errada e não-terminação**, e é por isso que a coluna de
estouros está aqui: a taxa publicada na seção 5 é `(resposta errada + não terminou) / pares`,
e subtrair os estouros da coluna de divergências decompõe as duas populações. O veredito foi
conferido também sob essa exclusão, sem mudança (`RC-T-083`, achado 2). Ver seção 8.2.

| id | divergências (p=2,3,5,7,11) | saídas distintas | estouros do teto |
|---|---|---|---|
| W1 | 0,0,0,0,0 | 11,7,5,4,4 | 0,0,0,0,0 |
| W2 | 0,0,0,0,0 | 11,7,5,4,4 | 0,0,0,0,0 |
| W3 | 0,0,0,0,0 | 11,7,5,4,4 | 0,0,0,0,0 |
| W4 | 0,0,0,0,0 | 11,7,5,4,4 | 0,0,0,0,0 |
| W5 | 0,0,0,0,0 | 11,7,5,4,4 | 0,0,0,0,0 |
| V1 | 1417526,931230,479610,227143,154880 | 10,7,5,4,4 | 0,0,0,0,0 |
| V2 | 1829986,1771578,1671525,1571119,1556832 | 1,1,1,1,1 | 0,0,0,0,0 |
| V3 | 1829986,1771578,1671525,1571119,1556832 | 1,1,1,1,1 | 0,0,0,0,0 |
| V4 | 1829986,1771578,1671525,1571119,1556832 | 1,1,1,1,1 | 0,0,0,0,0 |
| V5 | 1561562,1195914,698018,397747,284130 | 6,7,5,4,4 | 0,0,0,0,0 |
| V6 | 1829986,1563372,682062,575021,880130 | 1,7,5,5,4 | 0,0,0,0,0 |
| V7 | 1982700,1894707,1157670,677138,462770 | 0,8,5,4,4 | **1982700**,0,0,0,0 |
| V8 | 1829986,1563372,1059562,639649,447130 | 1,7,5,4,4 | 0,0,0,0,0 |
| V9 | 0,0,0,0,0 | 11,7,5,4,4 | 0,0,0,0,0 |
| V10 | 0,0,0,0,0 | 11,7,5,4,4 | 0,0,0,0,0 |
| V11 | 1982700,1982700,1982700,1982700,1982700 | 0,0,0,0,0 | **1982700,1982700,1982700,1982700,1982700** |
| T1 | 1829986,1563372,1059562,639649,447130 | 1,7,5,4,4 | 0,0,0,0,0 |
| T2 | 1982700,1869975,1149660,675563,462275 | 11,8,5,4,4 | 0,0,0,0,0 |
| T3 | 1829986,1563372,1059562,639649,447130 | 1,7,5,4,4 | 0,0,0,0,0 |
| T4 | 0,0,0,0,0 | 11,7,5,4,4 | 0,0,0,0,0 |
| T5 | 1931151,1853343,1764414,1667223,1755872 | 8,8,6,5,5 | 0,0,0,0,0 |
| T6 | 1829986,1771578,1671525,1571119,1556832 | 1,1,1,1,1 | 0,0,0,0,0 |
| **T7** | **1042624,1244286,1297393,1317667,1381132** | 11,7,5,4,4 | 0,0,0,0,0 |
| T8 | 1829986,1771578,1671525,1571119,1556832 | 1,1,1,1,1 | 0,0,0,0,0 |
| T9 | 1829986,1771578,1671525,1571119,1556832 | 1,1,1,1,1 | 0,0,0,0,0 |
| T10 | 1042624,362955,88050,27804,6600 | 11,7,5,4,4 | 0,0,0,0,0 |
| T11 | 1057197,411108,110298,34339,14630 | 11,7,5,4,4 | 0,0,0,0,0 |
| T12 | 1561562,1272774,934800,721182,658132 | 6,4,3,3,3 | 0,0,0,0,0 |
| T13 | 1607561,758787,206460,79769,32325 | 11,7,5,4,4 | 0,0,0,0,0 |
| C1 | 0,0,0,0,0 | 11,7,5,4,4 | 0,0,0,0,0 |
| C2 | 1417526,931230,479610,227143,154880 | 10,7,5,4,4 | 0,0,0,0,0 |
| C3 | 1417526,709154,424975,461853,337350 | 10,8,6,5,4 | 0,0,0,0,0 |
| C4 | 1829986,1352367,476370,209475,147345 | 1,8,5,4,4 | **1829986**,0,0,0,0 |
| C5 | 1829986,1771578,1671525,1571119,1556832 | 1,1,1,1,1 | **1829986,1771578,1671525,1571119,1556832** |
| C6 | 1829986,1771578,1671525,1571119,1556832 | 1,1,1,1,1 | **1829986,1771578,1671525,1571119,1556832** |
| C7 | 1982700,1982700,1982700,1982700,1982700 | 0,0,0,0,0 | **1982700,1982700,1982700,1982700,1982700** |
| C8 | 1982700,1982700,1982700,1982700,1982700 | 0,0,0,0,0 | **1982700,1982700,1982700,1982700,1982700** |
| C9 | 535016,106218,14650,2205,605 | 11,7,5,4,4 | 0,0,0,0,0 |
| C10 | 1417526,931230,479610,227143,154880 | 10,7,5,4,4 | 0,0,0,0,0 |
| R1 | 1789198,1614634,1392061,1269195,1111416 | 12,8,5,4,4 | 0,0,0,0,0 |
| R2 | 1789198,1614634,1392061,1269195,1111416 | 12,8,5,4,4 | 0,0,0,0,0 |
| R3 | 1951533,1913139,1806120,1768354,1619559 | 12,8,6,5,4 | 0,0,0,0,0 |
| R4 | 1964612,1885255,1688038,1542079,1234800 | 14,8,5,4,4 | 0,0,0,0,0 |
| S1 | 1642160,1443720,1235452,1012956,819250 | 11,7,5,4,4 | 0,0,0,0,0 |
| S2 | 1642160,1443720,1235452,1012956,819250 | 11,7,5,4,4 | 0,0,0,0,0 |
| S3 | 1635720,1458594,1236805,1000321,965547 | 11,7,5,4,4 | 0,0,0,0,0 |
| S4 | 1635720,1458594,1236805,1000321,965547 | 11,7,5,4,4 | 0,0,0,0,0 |
| S5 | 1980900,1579368,1259412,1102484,855508 | 1,11,6,5,4 | **1980900**,0,0,0,0 |
| S6 | 0,0,0,0,0 | 11,7,5,4,4 | 0,0,0,0,0 |
| E1 | 1982700,1982700,1681195,1415948,812870 | 4,7,6,5,4 | 0,0,0,0,0 |
| E2 | 1982700,1982700,1982700,1982700,1982700 | 11,7,5,4,4 | 0,0,0,0,0 |
| E3 | 1417526,931230,479610,227143,154880 | 10,7,5,4,4 | 0,0,0,0,0 |
| E4 | 1857013,1777185,1738310,1494933,1827222 | 12,8,6,5,5 | 0,0,0,0,0 |
| E5 | 1829986,1771578,1671525,1571119,1556832 | 1,1,1,1,1 | **1829986,1771578,1671525,1571119,1556832** |
| E6 | 1829986,1393335,501970,216678,147785 | 1,8,6,5,4 | **1829986**,0,0,0,0 |
| E7 | 1829986,1771578,1671525,1571119,1556832 | 1,1,1,1,1 | 0,0,0,0,0 |
| **E8** | **0**,1098141,1364007,1586666,1399930 | 11,8,6,5,4 | 0,0,0,0,0 |
| E9 | 1417526,688836,205290,66465,28655 | 10,7,5,4,4 | 0,0,0,0,0 |
| E10 | 1829986,876227,71496,13320,3690 | 1,8,5,4,4 | **1829986**,0,0,0,0 |
| E11 | 1417526,409392,211960,101143,72050 | 10,7,5,4,4 | 0,0,0,0,0 |
| E12 | 0,0,0,0,0 | 11,7,5,4,4 | 0,0,0,0,0 |
| E13 | 0,0,0,0,0 | 11,7,5,4,4 | 0,0,0,0,0 |
| E14 | 0,0,0,0,0 | 11,7,5,4,4 | 0,0,0,0,0 |
| E15 | 1951533,1913139,1806120,1768354,1619559 | 12,8,6,5,4 | 0,0,0,0,0 |
| E16 | 1964612,1885255,1688038,1542079,1234800 | 14,8,5,4,4 | 0,0,0,0,0 |
| E17 | 1980900,1579368,1259412,1102484,855508 | 1,11,6,5,4 | **1980900**,0,0,0,0 |

## 6. O piso, e a declaração que o critério de morte pede — `[5]`

**Critério de aceitação 6.** "Menor taxa" é ambíguo em cinco números, então a métrica de
ordenação vai declarada:

> **Métrica: a MÁXIMA das cinco taxas.** É a que o critério mede — ele pede taxa abaixo da
> barra **simultaneamente** nos cinco primos, e o vínculo simultâneo é exatamente o máximo.

A menor taxa em `p = 2` isolada também é reportada, porque é a outra leitura possível.

### Piso com UMA edição — o que o critério pede

**47** mutantes de uma edição acusam (taxa > 0) nos cinco primos. O piso é:

| | mutante | p=2 | p=3 | p=5 | p=7 | p=11 | **máx** |
|---|---|--:|--:|--:|--:|--:|--:|
| **piso por taxa máxima** | **`if val == p`** (T7) | 0,525861 | 0,627571 | 0,654357 | 0,664582 | 0,696592 | **0,696592** |
| **piso por taxa em `p=2`** | **`if val == p`** (T7) | **0,525861** | 0,627571 | 0,654357 | 0,664582 | 0,696592 | 0,696592 |

**As duas leituras dão o mesmo mutante.** A barra do critério é 0,01; o piso está
**70 vezes** acima dela (`0,696592 / 0,01 = 69,66`). Não é perto, não é um ajuste de
distância.

As cinco menores taxas máximas, com uma edição: `if val == p` (0,696592), `val = rx + ry`
(0,714947), `carry = 0` (0,714947), `carry = val % p` (0,714947), `carry = 1 - val // p`
(0,714947).

### Piso admitindo duas edições — mesmo afrouxando, não desce até a barra

52 mutantes acusam nos cinco primos. O piso passa a ser
`carry = val // p if val < 2*p-1 else 0` (C9), com máxima **0,269842** — ainda **27 vezes**
a barra. Ele chega a 0,000305 em `p = 11` e a 0,007389 em `p = 5`, mas prende em 0,269842
em `p = 2`.

### 6.1 Qual metade do critério é que é inalcançável: "uma edição" ou "nos cinco primos"?

O critério pede **duas** coisas ao mesmo tempo. O veredito diz que o conjunto é vazio, mas
não diz qual das duas exigências o esvazia — e a declaração do ramo de falha precisa nomear
isso, senão "não é demonstrável" fica maior do que o medido.

Medi, para **cada um dos 31 subconjuntos não vazios** dos cinco primos, se existe mutante de
**uma edição** com `0 < taxa < 0,01` em todo primo do subconjunto. `[5]`.

| subconjunto | mutante | pior taxa no subconjunto |
|---|---|--:|
| `{7, 11}` | `carry = val // (p - 1)` (E10) | 0,006718 |
| `{7}` | `carry = val // (p - 1)` (E10) | 0,006718 |
| `{11}` | `carry = val // (p - 1)` (E10) | 0,001861 |

- **28 dos 31 subconjuntos não admitem nenhum;**
- **o maior que admite tem 2 primos de 5;**
- **nenhum subconjunto que contenha `p = 2` admite algum — 0 de 16.**

**A leitura, e ela muda a forma da conclusão:** a exigência que esvazia o conjunto é **"nos
cinco primos"**, não **"uma edição"**. Com uma única edição, `carry = val // (p - 1)` já é um
erro raro — 13.320 pares em 1.982.700 em `p = 7`, 3.690 em `p = 11` — e o comparador o
detecta. O que não existe é um mutante que seja raro **simultaneamente** em base 2, onde o
limite inferior da seção 7.3 impede, e nas bases maiores.

**Consequência para o poder do comparador**, e é mais favorável a ele do que o veredito
sozinho sugere: contra erro de taxa abaixo de 0,01, o comparador tem poder **demonstrável** em
`p = 7` e `p = 11`. O que fica sem demonstração é o poder em `p = 2`, `p = 3` e `p = 5` — e
em `p = 2` a seção 7.3 mostra que a demonstração é impossível ao alcance de uma edição, não
apenas ausente.

O comparador de `verificacao-kummer-estendida.py` não foi executado nesta tarefa; E10 foi
medido por `outbox/enumeracao-mutantes.py`. O que está demonstrado é a existência de um alvo
de taxa rara em `p = 7` e `p = 11`, e é `T-086` que converte isso em poder medido.

### A declaração que o critério de morte pede, verbatim do que ele manda declarar

> **A detecção de erro sutil NÃO é demonstrável com mutante de uma edição neste laço.** Entre
> os 66 mutantes enumerados sob a gramática da seção 8 — os 49 da montagem mais 17
> acrescentados de propósito para disparar raro —, nenhum produz taxa de divergência
> estritamente positiva e abaixo de 0,01 simultaneamente nos cinco primos `{2,3,5,7,11}` na
> faixa `n` de 201 a 2000. O piso é `if val == p`, com máxima 0,696592 sobre os cinco primos
> e 0,525861 em `p = 2`. **O poder demonstrado do comparador de
> `verificacao-kummer-estendida.py` fica, portanto, limitado a erro grosseiro** — a classe
> cuja taxa por par é de ordem 0,1 a 1,0 —, e o `passou` de `T-064` sustenta *"o laço não tem
> erro grosseiro nesta faixa"*, não *"o laço não tem erro sutil nesta faixa"*.

**O que esta declaração NÃO diz**, e as distinções são o ponto da tarefa:

- ela **não** diz que o comparador é fraco, nem que erro sutil existe e passou. Ela diz que
  **este experimento não consegue produzir a evidência** no vínculo dos cinco primos — o laço
  não admite, ao alcance de uma edição, um erro raro em base 2 contra o qual medir. É um
  limite do método de aferição, não um defeito medido no comparador;
- ela **não** diz que o comparador não tem poder contra erro raro em primo nenhum. A seção
  6.1 mede o contrário: em `p = 7` e `p = 11` o poder contra taxa abaixo de 0,01 está
  **demonstrável**, por `carry = val // (p - 1)`. O que o critério exige, e não se obtém, é a
  simultaneidade nos cinco.

## 7. Anomalias — reportadas antes de interpretar

### 7.1 O piso SUBIU ao estender a faixa, e isso é o contrário do risco esperado

**Esperado:** que a faixa maior, com mais pares e mais posições de dígito, desse a algum
mutante a chance de disparar raro que a sonda de 200 linhas não dava.

**Observado:** o piso piorou. Na sonda da montagem (`n` 201 a 400), `if val == p` tinha
máxima **0,567297**; na faixa inteira tem **0,696592**. A taxa em `p = 2` do mesmo mutante
foi de 0,403731 para 0,525861.

**Por que é estranho:** intuitivamente, mais pares deveriam diluir. Não diluem porque a taxa
não é por dígito, é por **par**, e um par diverge se **qualquer** uma das suas posições de
dígito disparar. `n` maior tem mais posições, então mais chances de divergir. A faixa maior
**amplifica** a taxa em vez de atenuá-la.

**Teste que distingue bug de fenômeno:** a seção 7.3 mede a taxa por **dígito**, que não
depende da faixa, e ela é constante e igual a `1/8` no piso — enquanto a taxa por par cresce
com `n`. As duas medições são consistentes com amplificação e inconsistentes com bug de
contagem. Além disso, `[2]` reproduz exatos os números da montagem na faixa dela.

### 7.2 O mutante que realiza o piso é o ÚNICO em que `p = 2` não prende

A montagem declarou, como leitura: *"`p = 2` é sempre quem prende"*. Medido `[5]`: entre os
52 mutantes que acusam nos cinco primos, **`p = 2` realiza a taxa máxima em 51**. A exceção
é **`if val == p` (T7)**, onde quem prende é `p = 11` — e T7 é exatamente o piso.

**Por que é estranho:** a leitura estrutural da montagem prevê que a barreira esteja em
`p = 2`, e o mutante que mais se aproxima da barra é justamente aquele em que ela não está.

**Leitura, declarada como leitura e não como medição:** `if val == p` troca `val >= p` por
`val == p`, e portanto perde o ramo em `val > p`, isto é `val` em `[p+1, 2p-1]`. Esse
intervalo é **vazio em `p = 2`** (onde `val` só pode ser 2 ou 3, e `[3,3]` tem um ponto) e
cresce com `p` — daí a taxa crescer com `p` neste mutante, ao contrário de todos os outros.
**Não medi essa causa isoladamente**, e ela não sustenta conclusão: o fato medido é a tabela
de quem prende.

**O que isso não muda:** a leitura "`p = 2` prende" continua correta como descrição de 51 de
52, e continua sendo o que impede os mutantes de taxa decrescente (T10, T11, C9, E10) de
cruzarem a barra. A exceção não abre caminho para a barra — T7 está 70 vezes acima dela em
todos os cinco primos.

### 7.3 A causa estrutural, medida em vez de herdada — `[3]`

A montagem pediu que eu confirmasse ou não a leitura *"não existe evento raro em base 2 ao
alcance de uma edição"*. Medi por enumeração exaustiva do espaço de estados do dígito, e a
leitura **se confirma, com um limite inferior exato**.

O estado de um passo do laço é `(rx, ry, carry)` com `rx, ry` em `[0, p-1]` e `carry` em
`{0,1}`: são `2p²` estados — **8** em `p = 2`. Para cada mutante do **corpo**, `delta_p` é a
fração desses estados em que o par `(incrementa?, próximo carry)` difere do original.

**O resultado é aritmético, não amostral:** `delta_2` é uma fração com denominador 8, logo
**qualquer mutante de corpo não equivalente tem `delta_2 >= 1/8 = 0,125`**. Medido: o mínimo
não nulo é exatamente 0,125, atingido por T7, T10, T11, T13 e C9 — os cinco que mais se
aproximam da barra.

Isso vale para **todo** mutante cujo comportamento por dígito seja função de
`(rx, ry, carry)`, e não só para os 46 do catálogo — é o espaço inteiro daquele locus. Não
vale para mutantes do `while`, do passo, e da extração de `rx`/`ry`, que mudam a estrutura do
laço e não a função de transição do dígito; esses estão fora desta conta e marcados como tal.

**Da taxa por dígito à taxa por par:** um par `(n,k)` com `n <= 2000` tem `~log_2(n) = 11,0`
posições de dígito em base 2, e diverge se qualquer uma disparar. Se as posições fossem
independentes, a taxa por par seria `1 - (1 - 0,125)^11 = 0,7698`. **As posições não são
independentes** — o `carry` acopla dígitos vizinhos — e o valor medido no piso é 0,525861,
não 0,7698. A conta entra como **ordem de grandeza que explica por que 0,01 não está ao
alcance**, e não como predição ajustada.

### 7.4 Três mutantes equivalentes que a montagem não tinha, e um equivalente só em `p = 2`

A montagem mediu 10 equivalentes. Medi **13** nos mesmos loci; os três novos são meus
acréscimos:

- **`else: carry = val // p` (E12)** — equivalente porque no ramo `else` vale `val < p`, logo
  `val // p == 0`, que é o que o original atribui. `delta = 0` nos cinco primos `[3]`;
- **`while x > 0 and y > 0 or carry > 0` (E13)** e **`while x > 0 or y > 1 or carry > 0`
  (E14)** — equivalentes, como os cinco do `while` que a montagem já tinha.

Com isso, **7 de 7 mutações testadas no locus do `while` são equivalentes**, o que confirma e
estende o "terceiro ganho" de `OP-292`: aquele locus não contém mutante detectável nenhum, e
enumerá-lo é trabalho com zero pré-conhecido.

**E um achado que não é equivalência nem detecção:** **`val = rx * rx + ry + carry` (E8)**
tem taxa **exatamente 0 em `p = 2`** e 0,55 a 0,80 nos outros quatro primos. É equivalente
**apenas em `p = 2`**, porque ali `rx` só vale 0 ou 1 e `rx² = rx`. É o único mutante dos 66
que não é nem equivalente nem acusador nos cinco.

**Por que isto importa para o critério:** ele mostra que o vínculo "nos cinco primos" pode
falhar por **dois** motivos opostos — taxa alta demais (o caso de 51 mutantes, `p = 2`
prende) e taxa **exatamente zero** (o caso de E8, equivalência dependente do primo). Um
critério que só olhasse o teto trataria E8 como candidato; ele não é.

### 7.5 O custo real ficou 2,77 vezes acima da estimativa da montagem escalada

Reportado antes de interpretar, e medido na seção 9. Não invalida número nenhum — é tempo de
parede, não resultado — mas a estimativa que a montagem entregou para desenhar o programa
estava otimista por um fator que vale registrar.

### 7.6 O que esta tarefa NÃO resolve, e é fácil ler errado

`RES-T-062` seção 6.4 e `RES-T-064` seção 7.5 **continuam de pé**. Medir o piso de detecção
responde *"o comparador só pega erro de taxa alta"*. **Não** responde à circularidade: se os
dois lados comparados são a mesma identidade clássica, erro zero era garantido de antemão.
**Um piso de detecção alto não é evidência contra a circularidade, e um piso baixo também não
seria** — são perguntas diferentes. Nada neste documento deve ser lido como se reduzisse
aquele problema.

## 8. O que a enumeração NÃO cobre

**Critério de aceitação 10.** "Todas as mutações de uma edição" não é conjunto finito sem uma
gramática de operadores declarada. **Esta enumeração é um catálogo, não um universo.**

### 8.1 A gramática usada

Uma edição = uma alteração pontual em **um** locus. Os cinco do critério de morte, mais o
locus da extração de dígito que a rodada 2 da montagem abriu:

| locus | linhas | operadores admitidos |
|---|---|---|
| L1 condição do `while` | 12 | remover um disjunto; `or` → `and`; deslocar um limiar em ±1; reagrupar parênteses |
| L2 termos de `val` | 15 | remover um termo; inverter sinal; `+` → `*`; ±1; somar `p`; permutar; elevar ao quadrado; multiplicar por constante ou por `p` |
| L3 limiar do `if` | 16 | trocar o operador relacional; deslocar a fronteira para `p±1`, `p-2`, `2p`, `2p-1`, `2p-2`, 0 ou 1; inverter o sentido; igualdade; remover um termo do lado esquerdo |
| L4 expressão do `carry` | 18 e 20 | constante; `%` no lugar de `//`; ±1; trocar o divisor; condicional sobre o topo do codomínio |
| L5 passo de `x` e `y` | 21-22 | divisor `p+1`, `p-1` ou `p*p`; trocar `x` por `y` |
| L6 extração de `rx`/`ry` | 13-14 | módulo `p+1` ou `p*p`; `//` no lugar de `%` |

**Fica de fora, e portanto NÃO está medido:**

- inserção ou remoção de statements — o corpo tem sempre os mesmos comandos;
- alteração de `carries += 1`, o incremento em si (linha 17);
- alteração da inicialização (`x = k`, `y = n - k`, `carries = 0`, `carry = 0`);
- alteração do valor de retorno (linha 23);
- reordenação de statements dentro do corpo;
- edição que atravesse **dois** loci ao mesmo tempo — com a exceção dos cinco marcados
  `ed=2`, que estão excluídos do veredito estrito;
- mutação de operador em posição que a gramática não lista (por exemplo `>>` no lugar de
  `//`), e qualquer mutação de tipo (`int` → `float`).

**A consequência honesta:** a afirmação da seção 6 é *"nenhum mutante desta gramática"*, não
*"nenhum mutante concebível"*. O limite inferior da seção 7.3 é mais forte que o catálogo —
ele cobre o espaço inteiro do locus do corpo — mas também não cobre L1, L5 e L6.

### 8.2 O teto de iterações, e por que 64

**Critério de aceitação 8.** Mutantes que não terminam não são mutantes de taxa 1,000, e a
diferença aparece na tabela 5.1 em coluna própria.

**Composição da taxa publicada, e a tabela 5.1 permite decompô-la:** a taxa publicada é
`(resposta errada + não terminou) / pares` — as duas populações entram no mesmo numerador. A
coluna de estouros da tabela 5.1 permite decompô-la, e o veredito foi conferido também sob
exclusão dos não-terminantes, sem mudança: essa reconferência está em `RC-T-083`, achado 2,
que recomputou os 12 mutantes que estouram com `div - estouros` sobre o mesmo denominador e
não encontrou nenhum apto. Leitura do parecer, não execução desta tarefa.

**Teto declarado: 64 iterações por par.** A escolha é minha e a justificativa é esta: o laço
original termina em no máximo `ceil(log_p(n)) + 1` iterações, e o passo mais lento ao alcance
da gramática divide por 2. Um mutante cujo passo não reduz `x` e `y` entra em laço
**genuinamente infinito**, não lento. Logo 64 separa "termina" de "não termina" sem truncar
computação válida.

**Conferido por duas vias, no output:**

1. `[4]` mede as iterações que o laço original gasta, máximo observado por primo:
   `p=2:11, p=3:7, p=5:5, p=7:4, p=11:4`. O teto está **6 vezes** acima do pior caso
   terminante;
2. `[2]` reproduz **exatos** os números das sondas da montagem, que usaram teto **200**. Se
   64 truncasse alguma computação que 200 deixava terminar, os inteiros divergiriam. Não
   divergiram em nenhum dos 49 mutantes.

**12 dos 66 mutantes estouram o teto** em ao menos um par:

| mutante | onde |
|---|---|
| `val = rx + ry + carry + p` (V11) | **todo** o domínio, nos cinco primos |
| `else: carry = 1` (C7) | **todo** o domínio, nos cinco primos |
| `else: carry = val` (C8) | **todo** o domínio, nos cinco primos |
| `carry = val` (C5), `carry = p` (C6), `val = rx + ry + carry * p` (E5) | parte do domínio, nos cinco primos (1.829.986 / 1.771.578 / 1.671.525 / 1.571.119 / 1.556.832) |
| `val = rx + ry + carry + 1` (V7) | só `p = 2`, todos os 1.982.700 pares |
| `carry = val // p + 1` (C4), `val = rx + ry + 2*carry` (E6), `carry = val // (p-1)` (E10) | só `p = 2`, 1.829.986 pares |
| `x //= p - 1` (S5), `y //= p - 1` (E17) | só `p = 2`, 1.980.900 pares |

A causa é a mesma em todos: `carry` deixa de ser limitado a `{0,1}` (ou o passo deixa de
reduzir, em `p = 2`, onde `p - 1 = 1`), e a condição `carry > 0` do `while` nunca fecha.

## 9. Custo real medido — `[6]` e modo `--custo`

**Critério de aceitação 7.** Método: `time.perf_counter()` em volta da passada principal
inteira; tempo de parede, máquina única, sem concorrência declarada, Python 3.14.7,
interpretador único, sem threads.

| trecho | medido |
|---|--:|
| programa inteiro, início ao fim | **1.404,8 s** (23,4 min) |
| passada principal (66 mutantes + lado A, 9.913.500 comparações) | **1.379,5 s** |
| etapas [1] a [3] (âncoras, aferição cruzada, auditoria de estados) | 25,3 s |

**Contra a estimativa da montagem.** Ela estimou 381 s para 49 mutantes mais o lado (A)
(41,9 + 339). Escalada por mutante para 66: `41,9 + 339 x 66/49 = 498,5 s`. Medido: 1.379,5 s.
**Razão 2,77.**

**A causa, medida e não suposta** (`python outbox/enumeracao-mutantes.py --custo`, amostra de
18 linhas `n = 250, 350, ..., 1950`, todos os `k`, cinco primos):

| o que | µs por par | projeção na faixa inteira |
|---|--:|--:|
| os 66 mutantes | 612,4 | 1.214,2 s |
| só os 54 que **terminam** | 261,4 | 518,2 s |
| lado (A) sozinho | 25,3 | 50,1 s |

- **os 12 mutantes que estouram o teto respondem por 695,9 s de 1.214,2 s — 57% do lado (B),
  sendo 18% dos mutantes.** Cada um custa 29,250 µs por par contra 4,840 µs de um mutante que
  termina: razão **6,0**, contra o `CAP/iterações_do_original = 64/7 = 9,1` que seria o teto
  dessa razão;
- **o modelo da montagem usou o laço ORIGINAL como substituto de todo mutante.** `custo.py`
  chama `val_p` — o laço correto — 49 vezes por par. O original nunca estoura o teto, e custa
  3,489 µs por par nos cinco primos, contra 4,840 µs medidos aqui para um mutante que termina.
  Os dois fatores compõem: 1,39 do mutante médio ser mais caro que o original, e o resto de
  57% do trabalho ser feito por mutantes que rodam 64 iterações;
- projeção total do modelo corrigido: `50,1 + 1.214,2 = 1.264,3 s`, contra 1.379,5 s medidos —
  **8% abaixo**, que é a folga esperada de uma extrapolação por amostragem de 18 linhas.

**A decisão de desenho da montagem continua certa mesmo com o custo maior:** não usei funil.
`math.comb(n,k)` é calculado **uma vez por par** e compartilhado pelos cinco primos, e o lado
(A) inteiro custa 50,1 s dos 1.379,5 s — 3,6% do total. Um funil que rodasse a sonda barata
contra o laço original e só promovesse sobreviventes seria mais rápido e **mais fraco**,
porque a pergunta é a taxa contra `v_p`, não contra o laço.

## 10. Portão de precedência — o que a montagem já varreu, e o que eu não varri

A varredura de precedência foi feita **pela montagem** e está em `bundle/instrucoes.md`
item (5); não a refiz, e não tenho autoridade nem bundle para refazê-la. O que ela registra:
zero ocorrências das 16 grafias buscadas em `RETRACTIONS.md`; em `REGISTRY.md`, `kummer`
devolve 5 linhas (fronteira `F-08`, auditoria `P-012`, claim `C-093`) e
`mutant|controle positivo|mutation` devolve **zero**.

**Esta tarefa não afirma novidade matemática.** Ela mede uma propriedade metodológica — o
poder de detecção de um comparador — sobre código que já é conferência interna. **Nada aqui
promove nem rebaixa `C-093` ou `F-08`.**

Limites daquela varredura, declarados por ela e repetidos aqui porque continuam valendo: ela
mede **símbolo**, não **forma** (`OP-247`); Kummer (1852) e Legendre são referências externas
sem cópia congelada e sem hash (`OP-265`); e a literatura de *mutation testing*
(Lipton/DeMillo/Sayward, 1978, e o conceito de **equivalent mutant**) **não** foi varrida
(`OP-266`). O conceito de mutante equivalente que este documento usa foi **medido aqui**, não
importado — mas ele tem nome na literatura, e quem for promover qualquer coisa desta linha
precisa saber disso.

## 11. Critérios de aceitação — conferência item a item

| # | critério | onde | estado |
|---|---|---|---|
| 1 | pares comparados por primo, recomputável da faixa, no output do programa | seção 0, `[4]` | **OK** — 1.982.700 por primo, 9.913.500 total, conferido pelo programa contra a fórmula |
| 2 | veredito entre os quatro, com o rigor alcançado | seção 0 | **OK** — `falhou`, R3 |
| 3 | âncoras no output, ≥1 na faixa e nos primos 7 e 11, mais a âncora de `carry = 1` | seção 4, seção 3, `[1]` `[4]` | **OK** — 14 âncoras, 12 na faixa, primos 7 e 11 cobertos, `carry = 1` com 0 divergências |
| 4 | tabela com uma linha por mutante: locus, edição, cinco taxas, cinco absolutos, saídas distintas, estouros; contendo os 49 | seções 5 e 5.1 | **OK** — 66 mutantes, os 49 da montagem entre eles (aferidos em `[2]`) |
| 5 | definição de "apto" declarada, `0 < taxa < 1%` ou mais rigorosa | seção 2 | **OK** — `0 < taxa < 0,01` nos cinco, com as duas leituras lado a lado |
| 6 | o piso reportado, com o mutante e a métrica de ordenação declarada | seção 6 | **OK** — `if val == p`, máxima 0,696592, métrica = máxima sobre os cinco primos |
| 7 | custo real medido, com o método, contra as estimativas | seção 9 | **OK** — 1.379,5 s, razão 2,77 contra a estimativa, causa atribuída por medição |
| 8 | mutantes que não terminam identificados, teto declarado, estouros contados | seção 8.2, tabela 5.1 | **OK** — teto 64 justificado e conferido por duas vias, 12 mutantes, contagem por primo |
| 9 | todo número nomeia o script que o gerou | cabeçalho e seção 9 | **OK** — `outbox/enumeracao-mutantes.py`, modo normal e modo `--custo` |
| 10 | o que a enumeração não cobre; gramática de operadores declarada | seção 8.1 | **OK** — gramática em tabela, e a lista do que fica fora |

## 12. Fora de escopo — não feito, deliberadamente

- **não promovi claim nenhum**, e não escrevi em `legacy/` (nem no antigo `obsidian/`, que o
  commit `425706c` renomeou — `OP-233`);
- **não julguei o próprio mérito.** A tarefa vai para `resultado_entregue`;
- **não medi os outros arquivos do laço.** `13`, `14`, `15` e `16` carregam o mesmo laço sob
  outros nomes, e o briefing diz que o que eu medir vale para as quatro cópias. **Não conferi
  isso** — seria uma afirmação sobre arquivos que não mutei;
- **não estendi a faixa nem os primos.** A pergunta é sobre a faixa de `T-064`;
- **não investiguei a causa de 7.2** (por que `p = 11` prende em `if val == p`) além da
  leitura declarada como leitura;
- **não varri a literatura de mutation testing** — sem cópia no repositório, e sem autoridade
  de rede (`OP-266`).

## 13. Propostas — `outbox/propostas.md`

Escritas no canal do papel (§9.5). **Eu não as confirmo**: quem cria é o revisor.

1. **oportunidade / defeito / `divergencia-nao-comparada`, alvo `montador-contexto`** —
   `custo.py` da montagem usa o laço **original** como substituto de todo mutante e por isso
   subestima o custo em 2,77 vezes. Medição na seção 9;
2. **oportunidade / defeito / `passivo-cientifico`, alvo `planejador`** — equivalência
   **dependente do primo** (`val = rx*rx + ry + carry`, taxa 0 só em `p = 2`): o vínculo "nos
   cinco primos" tem duas formas opostas de falhar, e `OP-282` e `OP-292` só nomearam a do
   teto. Medição na seção 7.4;
3. **tarefa** — usar `carry = val // (p - 1)` como controle positivo de **taxa baixa** em
   `p = 7` e `p = 11` dentro do comparador de `verificacao-kummer-estendida.py`, com critério
   de morte. É a consequência direta da seção 6.1: o poder contra erro raro **é** demonstrável
   nesses dois primos, e hoje não está demonstrado em lugar nenhum.

Ambas as oportunidades declaram `classe` no bloco, porque `oportunidades.js` recusa
`--tipo defeito` sem `--classe` e `propostas.md` não tem esse campo no molde (`OP-291`) — sem
isso, a classe acabaria escolhida por quem admite, e não por quem mediu.

## 14. Conserto formal aplicado — antes/depois

Rodada de conserto de 2026-08-25, `agente-2`, sob o reescopo de `tarefa.md` e o evento
`000010`. **Nenhuma medição nova, nenhuma reexecução, nenhum programa desta tarefa foi
rodado.** O veredito `falhou`, o piso `0,696592` e os 9.913.500 pares não foram tocados. As
cinco edições são de texto, e as duas asserções de reconferência que elas introduzem (seções
5.1 e 8.2) são declaradas como **leitura de `RC-T-083`**, não como execução desta tarefa.

O alvo foi conferido antes de editar: `sha256sum outbox/resultado.md` devolveu
`fd72ee4b259d565ed402de7d25c4beaa1a9b2fdf5d4c7d7ecd8a85ed6b2acba6`, igual ao digest que
`bundle/instrucoes.md` registrou na montagem.

| # | edição | antes | depois |
|---|---|---|---|
| 1 | seção 6.1, primeira troca da palavra | linha 355 | linha 360 |
| 2 | seção 6.1, segunda troca da palavra | linha 380 | linha 389 |
| 3 | seção 6.1, ressalva sobre qual programa rodou | ausente | linhas 365-367 |
| 4 | seção 7.3, a fração, nas duas grafias | linhas 447 e 449 | linhas 456 e 458 |
| 5 | composição da taxa publicada | ausente | seção 8.2 (540-545) e seção 5.1 (226-229) |

A edição 4 é recomputação da aritmética que o próprio documento já traz, e não medição nova:
`node -e "console.log((1-Math.pow(1-0.125,11)).toFixed(16))"` devolve `0.7698088708566502`,
que arredonda a `0,7698`. É a mesma conta de `RC-T-083`, achado 3.

**Comandos textuais de verificação, rodados neste diretório depois das edições.** Todos
recortam o corpo do documento — `sed -n '1,687p'`, isto é, tudo até antes desta seção 14 —
porque esta seção cita as próprias palavras procuradas, e um `grep` sobre o arquivo inteiro
casaria com o registro em vez de com o texto registrado. O recorte começa na linha 1, logo os
números que o `grep -n` imprime são os números de linha do arquivo.

- `sed -n '1,687p' outbox/resultado.md | grep -n "demonstrado"` — `exit=0`, três linhas: 366
  (a ressalva nova, onde `demonstrado` é o termo correto, porque o que está demonstrado é a
  **existência do alvo**), 376 (dentro do bloco citado verbatim da declaração que o critério
  de morte pede, que o reescopo não autoriza alterar) e 683 (seção 13, que já dizia o certo
  antes desta rodada). As duas passagens que o evento `000010` nomeia — 355 e 380 na
  numeração anterior — não aparecem mais;
- `sed -n '1,687p' outbox/resultado.md | grep -n "demonstrável"` — `exit=0`, seis linhas: 64,
  338, 360, 371, 389 e 682. As duas consertadas são 360 e 389; as outras quatro já existiam;
- `sed -n '1,687p' outbox/resultado.md | grep -n "0,7688"` — nenhuma linha, `exit=1`;
- `sed -n '1,687p' outbox/resultado.md | grep -n "0,7698"` — `exit=0`, linhas 456 e 458.

**O que a contradição era, e por que ela deixa de existir:** a seção 6.1 afirmava que o poder
do comparador estava demonstrado, e a seção 13 afirmava que ele não estava demonstrado em
lugar nenhum. Ambas falavam do mesmo objeto. Com a palavra corrigida na 6.1 e a ressalva
nomeando qual programa foi de fato executado, as duas passam a dizer a mesma coisa: existe um
alvo de taxa rara medido em `p = 7` e `p = 11`, e o poder do instrumento contra ele é o que
`T-086` mede.

## research/revisoes/RC-T-083-o-poder-do-comparador-contra-erro-raro-e-declarado-demonstra.md

---
id: RC-T-083
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-083
severidade: maior
estado: resolvida
origem: T-083 / revisao de merito por agente-3
criado_em: 2026-08-20
atualizado_em: 2026-08-25
---

# RC-T-083 — o poder do comparador contra erro raro e declarado demonstrado em p=7 e p=11 sem que o comparador tenha sido rodado, e a propria entrega o nega na secao 13

## Contrato e execução

Parecer emitido por **`agente-3`** (o molde de `revisao-critica.js criar` não grava campo de
ator — `OP-108`/`OP-139`; fica registrado aqui, no corpo). Alvo: `RES-T-083`
(`research/tarefas/T-083/outbox/resultado.md`, 671 linhas) e
`outbox/enumeracao-mutantes.py`.

**O que o critério de morte manda entregar no ramo de falha:** a menor taxa alcançada, o
mutante que a alcançou, e a declaração de que a detecção de erro sutil NÃO é demonstrável com
mutante de uma edição neste laço.

**O que a entrega mede:** 66 mutantes sob gramática declarada, 1.982.700 pares por primo,
cinco primos, 9.913.500 comparações. Nenhum mutante de uma edição tem `0 < taxa < 0,01`
simultaneamente nos cinco primos. Piso `if val == p` (T7), máxima 0,696592.

**Recomputei, do próprio documento, e bate:**

| conferência | declarado | recomputado |
|---|---|---|
| pares por primo, `sum_{n=201}^{2000}(n+1)` | 1.982.700 | 1.982.700 |
| T7 em `p=2`: 1.042.624 / 1.982.700 | 0,525861 | 0,525861 |
| T7 em `p=11`: 1.381.132 / 1.982.700 | 0,696592 | 0,696592 |
| E10 em `p=7`: 13.320 / 1.982.700 | 0,006718 | 0,006718 |
| E10 em `p=11`: 3.690 / 1.982.700 | 0,001861 | 0,001861 |
| razão piso/barra | 70x | 69,66 |
| estimativa escalada `41,9 + 339 x 66/49` | 498,5 s | 498,5 s |
| razão de custo 1.379,5 / 498,5 | 2,77 | 2,77 |
| 12 estouros = 695,9 / 1.214,2 do lado (B) | 57% | 57,3% |
| 29,250 / 4,840 | 6,0 | 6,04 |
| modelo corrigido 1.264,3 vs 1.379,5 medidos | 8% abaixo | 8,4% |

**A lacuna:** ela não está no veredito, que se sustenta. Está na conclusão **favorável** da
seção 6.1, que sai mais forte do que a medição permite — e a própria entrega a contradiz.

## Achados

### Achado 1 — `maior` — "demonstrado" onde a evidência sustenta "demonstrável", e a entrega se contradiz

As linhas 355 e 380 de `resultado.md` afirmam:

> "contra erro de taxa abaixo de 0,01, o comparador tem poder **demonstrado** em `p = 7` e
> `p = 11`"

**O comparador de `verificacao-kummer-estendida.py` não foi executado nesta tarefa.** O que
rodou foi `outbox/enumeracao-mutantes.py`, uma **reimplementação** — o próprio cabeçalho do
arquivo declara "Estrutura copiada de `research/tarefas/T-064/outbox/verificacao-kummer-estendida.py`"
(linha 9) e "Copiado de `verificacao-kummer-estendida.py`" (linha 46). O que a tarefa mediu é a
**existência** de um mutante de uma edição com `0 < taxa < 0,01` em `p=7` e `p=11`
(`carry = val // (p-1)`, E10). Existência do alvo não é poder do instrumento: entre as duas
proposições está uma execução que não ocorreu.

**A própria entrega diz isto, na direção oposta, na linha 667** (seção 13, item 3, e o mesmo
texto em `outbox/propostas.md`):

> "o poder contra erro raro **é demonstrável** nesses dois primos, e hoje **não está
> demonstrado em lugar nenhum**."

Afirmar `demonstrado` na seção 6.1 e `não está demonstrado em lugar nenhum` na seção 13, sobre
o mesmo objeto e no mesmo documento, é defeito documental antes de ser defeito de escopo. É a
pergunta 8 do papel (*a conclusão está mais forte do que a evidência permite?*), e é a forma
nova de `OP-164` — *"controle positivo entra como prova de poder sem que ninguém meça"* —, aqui
com o sinal invertido: o mutante foi medido com cuidado, e quem não foi medido é o comparador.

**Por que `maior` e não `bloqueante`:** o veredito do critério de morte não depende disto. O
critério pede simultaneidade nos cinco primos, o conjunto é vazio, e a declaração da seção 6
(*"limitado a erro grosseiro"*) está correta como escrita. O que perde escopo é a atenuação
favorável da seção 6.1.

**Menor conserto** (três edições, nenhuma medição nova):

1. linha 355: trocar `demonstrado` por `demonstrável`;
2. linha 380: trocar `demonstrado` por `demonstrável`;
3. acrescentar uma frase à seção 6.1: *"O comparador de `verificacao-kummer-estendida.py` não
   foi executado nesta tarefa; E10 foi medido por `outbox/enumeracao-mutantes.py`. O que está
   demonstrado é a existência de um alvo de taxa rara em `p=7` e `p=11`, e é `T-086` que
   converte isso em poder medido."*

`T-086`, criada por mim no mesmo ato a partir da proposta 3, é exatamente a tarefa que fecha
esta lacuna: o critério de morte dela exige rodar o comparador e reproduzir as 13.320 e 3.690
divergências. O achado, portanto, já tem rota — não fica pendurado.

### Achado 2 — `menor` — a taxa soma "resposta errada" com "não terminou", e a seção 8.2 diz que a diferença está isolada

`enumeracao-mutantes.py:741-743` conta um par como divergência quando o mutante estoura o teto:

    if r is None:
        nterm[mi][pi] += 1
        div[mi][pi] += 1

A seção 8.2 afirma: *"Mutantes que não terminam não são mutantes de taxa 1,000, e a diferença
aparece na tabela 5.1 em coluna própria."* A **contagem** de estouros está de fato em coluna
própria — mas a **taxa** publicada na tabela da seção 5, que é o número que o critério mede,
continua somando as duas populações. Em 6 dos 12 mutantes que estouram (C5, C6, C7, C8, E5,
V11) as duas colunas são idênticas linha a linha: a taxa deles é 100% não-terminação e 0%
resposta errada.

**Testei se isso derruba o veredito, e não derruba.** Recomputei a taxa dos 12 mutantes que
estouram excluindo os pares não-terminantes (`div - estouros`), com o mesmo denominador:

| mutante | taxas sem os não-terminantes (p=2,3,5,7,11) | apto? |
|---|---|---|
| V7 | 0 / 0,955620 / 0,583886 / 0,341523 / 0,233404 | não |
| C4 | 0 / 0,682084 / 0,240263 / 0,105651 / 0,074315 | não |
| E6 | 0 / 0,702746 / 0,253175 / 0,109284 / 0,074537 | não |
| E10 | 0 / 0,441936 / 0,036060 / 0,006718 / 0,001861 | não |
| S5, E17 | 0 / 0,796574 / 0,635200 / 0,556052 / 0,431486 | não |
| V11, C5, C6, C7, C8, E5 | 0 / 0 / 0 / 0 / 0 | não (violam a guarda `> 0`) |

Nenhum passa a `0 < taxa < 0,01` nos cinco. O piso T7 tem **zero** estouros, logo o número
titular da entrega está limpo, e E10 tem zero estouros em `p=7` e `p=11`, logo a seção 6.1
também está limpa nesse ponto. O achado é de **relato**, não de resultado.

**Menor conserto:** uma frase na seção 8.2 — *"a taxa publicada é `(resposta errada + não
terminou) / pares`; a coluna de estouros permite decompô-la, e o veredito foi conferido também
sob exclusão dos não-terminantes, sem mudança"* — e a linha correspondente na tabela 5.1.

### Achado 3 — `menor` — aritmética da seção 7.3

A seção 7.3 escreve `1 - (1 - 0,125)^11 = 0,7688`. O valor é **0,7698**. A conta entra
declaradamente como ordem de grandeza e não como predição ajustada, e a leitura não muda
(0,53 medido contra ~0,77 sob independência, com o acoplamento do `carry` explicando a
diferença). **Menor conserto:** trocar 0,7688 por 0,7698.

## Explicação rival

**A rival mais barata para o veredito:** o conjunto vazio não é propriedade do laço, é
propriedade da **gramática escolhida** — 66 mutantes selecionados por quem queria medir o piso,
com edições grosseiras demais para produzir erro raro.

**Ela foi excluída, e por medição, não por argumento.** A seção 7.3 enumera exaustivamente o
espaço de estados do dígito — `(rx, ry, carry)`, `2p²` estados, 8 em `p=2` — e estabelece que
`delta_2` é fração de denominador 8, logo **todo** mutante de corpo não equivalente tem
`delta_2 >= 1/8`. Isso vale para o espaço inteiro daquele locus, não para o catálogo. O mínimo
não nulo medido é exatamente 0,125, atingido por T7, T10, T11, T13 e C9 — os cinco que mais se
aproximam da barra. A rival cai: não é a gramática, é a base 2.

**O que a rival ainda alcança, e a entrega declara:** o limite inferior **não** cobre L1
(`while`), L5 (passo) e L6 (extração de `rx`/`ry`), que mudam a estrutura do laço em vez da
função de transição do dígito. Nesses três loci a afirmação continua sendo *"nenhum mutante
deste catálogo"*. A seção 8.1 diz isso na última linha, com essas palavras. Não é lacuna
escondida — é limite declarado, e não vira achado.

**Segunda rival, para o achado 1:** E10 poderia ser raro em `p=7` e `p=11` por artefato do teto
de 64 iterações. Excluída: E10 tem **zero** estouros nesses dois primos (tabela 5.1); os
1.829.986 estouros dele são todos em `p=2`.

**Terceira rival, não excluída pela entrega e que não vira achado:** a raridade de E10 pode ser
consequência mecânica do divisor estar deslocado em um (`p-1` contra `p`), e crescer com `p` por
isso — caso em que E10 é um alvo raro, mas não é evidência de que o comparador pegue *a classe*
dos erros sutis. A tarefa pediu existência, não representatividade, e exigir a segunda seria
experimento novo, que o papel §10 proíbe transformar em bloqueio. Fica como oportunidade.

## O que não caiu

Tentei derrubar, e sobreviveu:

- **o veredito e o piso.** Recomputei as onze razões da tabela acima do próprio documento;
  todas batem, inclusive as de custo. O piso `if val == p` = 0,696592 é o mesmo sob as duas
  métricas de ordenação que a seção 6 declara (máxima sobre os cinco, e taxa em `p=2`);
- **a guarda `0 < taxa`, e ela é o acerto central da entrega.** Sob a letra do critério, 13
  mutantes "passam" — e o programa confere e imprime que esses 13 são **exatamente** o conjunto
  dos equivalentes, isto é, 13 programas sem erro nenhum. Apertar o critério aqui não foi
  reinterpretá-lo depois de ver o resultado: as duas leituras estão lado a lado, e a apertada é
  a que o enunciado do objetivo já exigia;
- **o veredito sob contabilidade alternativa dos não-terminantes** (achado 2): recomputei os 12,
  nenhum passa;
- **ground truth e controles.** 14 âncoras no output, 12 na faixa, `p=7` e `p=11` cobertos,
  cada uma conferida por duas vias contra a fatoração declarada. A âncora de equivalência
  `carry = 1` com 0 divergências é o controle que impede que o comparador de mutantes esteja
  medindo ruído; o programa aborta se ela disparar, e não disparou;
- **aferição cruzada.** Os 49 mutantes da montagem reproduzem exatos, inteiro contra inteiro,
  contra sondas escritas de outra forma e com teto 200 contra 64. V1 e C1 reproduzem exatos os
  números publicados de `RES-T-064` na faixa inteira;
- **a anomalia da seção 7.1 (o piso SUBIU ao estender a faixa)** foi reportada antes de
  interpretada, e tem teste que a separa de bug: a taxa por dígito é constante em 1/8 enquanto a
  taxa por par cresce com `n`. Consistente com amplificação, inconsistente com erro de contagem;
- **a seção 7.6.** A entrega diz, sem ser perguntada, que isto **não** toca a circularidade de
  `RES-T-062` §6.4 e `RES-T-064` §7.5, e que piso alto não é evidência contra ela. Está certo, e
  é o tipo de declaração que costuma faltar;
- **pergunta 9 do papel (afirmação de ausência sobre fonte externa).** Não há violação. A seção
  10 declara que a literatura de *mutation testing* **não foi varrida** (`OP-266`) — que é a
  forma correta, *"não li"*, e não *"o texto não trata"*. A varredura de precedência é sobre
  arquivos locais e está medida;
- **gate de tautologia (papel §3).** Não se aplica: a entrega não propõe fórmula fechada para
  quantidade aritmética. `delta_2 >= 1/8` é contagem exaustiva de um espaço finito, e é
  declarada como tal.

**`OP-284` é substancialmente respondida por esta entrega.** Ela pedia que a TAXA entrasse como
terceira propriedade de aptidão de um controle positivo, ao lado de "acusa" e "não é constante".
`T-083` mede a taxa dos 66 mutantes nos cinco primos e a publica em tabela. Quem for triar
`OP-284` deve ler esta entrega antes de decidir.

## Oportunidades

Encaminhadas no mesmo ato, a partir das propostas 1 e 2 do executor. `propor.js confirmar`
carimbou as duas como `recusada` em `outbox/propostas.md` **embora eu as tenha aceitado** — é o
defeito já registrado em `OP-150`, e o rodapé daquele arquivo contradiz esta decisão. As duas
foram criadas a mão, como a própria mensagem da ferramenta manda:

- **`OP-300`** (`defeito` / `divergencia-nao-comparada`, alvo `montador-contexto`) — `custo.py`
  da montagem modela todo mutante pelo laço ORIGINAL, que nunca estoura o teto, e subestima o
  custo em 2,77x;
- **`OP-301`** (`defeito` / `passivo-cientifico`, alvo `planejador`) — equivalência dependente
  do primo: o vínculo "nos cinco primos" pode falhar por taxa ZERO num primo isolado, e não só
  por taxa alta.

E da proposta 3, **`T-086`** — usar `carry = val // (p-1)` como controle positivo de taxa baixa
em `p=7` e `p=11` dentro do comparador. É a tarefa que fecha o achado 1.

Novas, desta revisão:

- **`OP-302`** (`defeito` / `divergencia-nao-comparada`, alvo `revisor-critico`) — achado sobre
  o **processo**, não sobre o mérito, e por isso não entra como achado do parecer (papel §11).
  A cadeia de eventos de `T-083` mostra `contexto_pronto` por `agente-2` (evento 000004),
  `reivindicada` por `agente-3` (000005), e `executando` + `resultado_entregue` por `agente-2`
  (000006, 000007): **o montador executou a própria montagem**, na primeira volta, sem que porta
  nenhuma disparasse — porque a guarda só corre em `reivindicada` e compara contra quem
  reivindica, e `executando` nem sequer está em `EXIGEM_ATOR`. É a primeira das três recusas de
  `DESPERTAR.md` §1, que aquele documento declara serem *de código, e não só de conduta*.
  Não afeta este parecer: o executor mediu contra a própria montagem e ainda assim registrou
  dois defeitos dela (`OP-300` e a seção 9 de `RES-T-083` contra `custo.py`) — mas isso é
  propriedade do agente, não da porta;
- **a terceira rival da seção acima** (E10 é raro por deslocamento mecânico do divisor, e a
  raridade cresce com `p`) merece medição própria: se a raridade de um mutante de uma edição for
  função previsível de `p`, um controle positivo escolhido por taxa está escolhendo um ponto de
  uma curva conhecida, e não uma amostra da classe "erro sutil". Não a registrei como
  oportunidade separada porque `T-086` a alcança de perto — quem executar `T-086` deve medir
  também `p=13` e `p=17` para E10 e ver se a taxa continua caindo monotonicamente. Se `T-086`
  não fizer isso, vale oportunidade própria.

## Menor conserto

O parecer é `maior`, não `bloqueante` — não há o que "deixar de bloquear". Para o achado 1
deixar de reduzir escopo, bastam as **três edições de texto** listadas nele: `demonstrado` →
`demonstrável` nas linhas 355 e 380, mais uma frase na seção 6.1 dizendo que o comparador não
foi rodado e que `T-086` é quem o roda. Nenhuma medição nova é necessária, e nenhum número da
entrega muda.

Achados 2 e 3 são `menor`: uma frase na seção 8.2 e a troca de 0,7688 por 0,7698.

**O que o integrador não deve fazer:** rebaixar o achado 1 a `menor` porque "é só uma palavra".
A palavra é a diferença entre um alvo medido e um instrumento aferido, e é exatamente a
distinção que `T-083` existiu para estabelecer no resto do documento.

## research/tarefas/T-086/outbox/codigo/verificacao-kummer-estendida.py

#!/usr/bin/env python3
"""
T-064 -- estender a conferencia de T-062: a contagem de carries do laco de
12_kummer_single_carry.py continua igual a v_p(binom(n,k)) fora da faixa medida
la, e com um controle positivo NAO DEGENERADO nos cinco primos.

Compara, para p em {2,3,5,7,11} e n de 201 a 2000, todos os k de 0 a n:
  (A) v_p(binom(n,k)) obtido dividindo o inteiro exato math.comb(n,k) por p
      repetidamente ate o resto ser nao nulo;
  (B) a contagem de carries produzida pelo laco transcrito verbatim de
      12_kummer_single_carry.py (funcao val_p, linhas 6-22).

Diferencas em relacao ao programa de T-062, e o motivo de cada uma:
  * faixa n de 201 a 2000 (T-062 rodou 0 a 200) e cinco primos (T-062 rodou tres);
  * o lado (A) e computado UMA VEZ por par (n,k) e o mesmo inteiro exato e
    dividido pelos cinco primos. E a mesma aritmetica de T-062, so sem reconstruir
    math.comb(n,k) cinco vezes; a etapa [0b] mede o que essa escolha custa;
  * o controle positivo e escolhido por DUAS propriedades independentes -- acusar
    divergencia E nao ser constante -- em vez de so uma (OP-282);
  * a mutacao que a instrucao da tarefa sugeria (carry = val // p -> carry = 1)
    e medida explicitamente, contra o lado (A) e contra o proprio original.

Saida do proprio programa, nesta ordem:
  [0]  faixa, contagem de pares recomputada, ambiente;
  [0b] custo medido do compartilhamento de math.comb entre os cinco primos;
  [1]  ancoras de ground truth, incluindo ancoras DENTRO da faixa nova e nos
       primos novos, com fatoracao explicita;
  [2]  sonda dos quatro mutantes candidatos (n de 201 a 400), com as duas
       propriedades medidas por primo, e a escolha do controle;
  [3]  controle positivo na faixa inteira: divergencias, saidas distintas,
       menor par divergente, por primo;
  [3b] a mutacao sugerida pela instrucao (carry = 1), medida;
  [3c] T-086: o controle de taxa BAIXA 'carry = val // (p - 1)', em p=7 e p=11;
  [4]  comparacao real na faixa inteira, por primo, com contagem de pares;
  [4b] distribuicao da valoracao, contada sobre o lado (A);
  [5]  veredito do criterio de morte;
  [6]  17_kummer_asymptotic_valuation.py -- em T-086 a etapa foi TENTADA e NAO
       remedida: as 6 fontes de legacy/labs_archive/ estao ausentes do bundle.

Uso:  python outbox/verificacao-kummer-estendida.py   (de research/tarefas/T-064/)
      ou  python verificacao-kummer-estendida.py      (de dentro da outbox)

Argumento opcional: um inteiro que substitui o fim da faixa (default 2000). Serve
para smoke test barato; o cabecalho [0] sempre imprime a faixa efetivamente
rodada, e a entrega usa o default.
Os caminhos dos seis scripts sao resolvidos a partir de __file__.

-------------------------------------------------------------------------------
EDICOES DE T-086 sobre a copia congelada de T-064 (sha256 do original:
e326f0f99bf7d15b1dc9a79b2d7518f84305ead8dcfc52ae261087fb81dec847). Sao CINCO,
e nenhuma toca val_p, val_p_por_divisao, val_de_inteiro, as ancoras ou a sonda:

  (T-086/a) acrescenta mut_carry_pm1 -- o laco com a UNICA edicao
            'carry = val // p' -> 'carry = val // (p - 1)' no ramo 'val >= p'.
            E a mutacao E10 do catalogo de T-083. Funcao nova; nao substitui
            nenhuma existente.
  (T-086/b) passada_principal passa a contar, SO em PRIMOS_CONTROLE_BAIXO =
            [7, 11], as divergencias desse mutante contra o lado (A), as saidas
            distintas e o menor par divergente. Os contadores de T-064 seguem
            intactos e sobre os cinco primos.
  (T-086/c) acrescenta a etapa [3c] e o veredito [5b] do criterio de morte de
            T-086. O veredito [5] de T-064 fica como estava.
  (T-086/d) etapa_nao_comparavel passa a declarar 'FONTE AUSENTE DO BUNDLE'
            quando o arquivo do experimento nao existe, em vez de levantar
            FileNotFoundError. Os seis scripts de legacy/labs_archive/ NAO foram
            montados no bundle de T-086; sem esta edicao o programa aborta na
            etapa [6], depois de ja ter impresso todas as medicoes. A etapa nao
            alimenta nenhum numero desta entrega.
  (T-086/e) mede o SENTIDO de cada divergencia do controle de taxa baixa (sobe /
            desce) e a concordancia de suporte com o lado (A) sobre v > 0. Nao
            altera nenhum contador de T-064 nem de (T-086/b).

Por que p=7 e p=11 e nao os cinco: em p=2 vale val // (p - 1) = val // 1 = val,
e o carry cresce sem cota superior -- o laco nao termina. O programa confere a
cota de terminacao no proprio output da etapa [3c], por primo, antes de rodar.
-------------------------------------------------------------------------------
"""

import hashlib
import math
import os
import re
import sys
import time

EXPERIMENTS = os.path.join(
    os.path.dirname(os.path.abspath(__file__)),
    "..", "bundle", "arquivos", "legacy", "labs_archive",
    "relacao_primo_quadrado_avancado", "experiments",
)

SCRIPTS = {
    12: "12_kummer_single_carry.py",
    13: "13_kummer_general_carry.py",
    14: "14_kummer_row_carry.py",
    15: "15_kummer_valuation_sum.py",
    16: "16_kummer_cumulative_valuation.py",
    17: "17_kummer_asymptotic_valuation.py",
}

PRIMOS = [2, 3, 5, 7, 11]
N_INI = 201
N_FIM = 2000

# sonda dos candidatos a mutante: faixa curta, mesma da tabela da montagem
SONDA_INI = 201
SONDA_FIM = 400

# (T-086/b) primos em que o controle de taxa BAIXA e medido. Ver a nota de
# terminacao no cabecalho: p = 2 esta fora porque o laco mutado nao termina la.
PRIMOS_CONTROLE_BAIXO = [7, 11]

# (T-086/c) contagens medidas por RES-T-083 e conferidas aritmeticamente por
# RC-T-083 contra o denominador, e que o criterio de morte de T-086 manda
# conferir. RC-T-083 NAO executou enumeracao-mutantes.py: recomputou do proprio
# documento. Sao HERDADAS: alvo a bater, nao medicao desta rodada.
T083_ESPERADO = {7: 13320, 11: 3690}
T083_DENOMINADOR = 1982700
LIMITE_TAXA_BAIXA = 0.01


# ---------------------------------------------------------------- lado (B)
def val_p(n, k, p):
    """Transcrito verbatim de 12_kummer_single_carry.py linhas 6-22
    (comentario da linha 7 omitido; nenhuma outra alteracao)."""
    x = k
    y = n - k
    carries = 0
    carry = 0
    while x > 0 or y > 0 or carry > 0:
        rx = x % p
        ry = y % p
        val = rx + ry + carry
        if val >= p:
            carries += 1
            carry = val // p
        else:
            carry = 0
        x //= p
        y //= p
    return carries


# ------------------------------------------------- candidatos a controle
# Cada um e val_p com UMA edicao no laco. O rotulo diz qual.

def mut_carry_1(n, k, p):
    """MUTANTE SUGERIDO PELA INSTRUCAO DA TAREFA: 'carry = val // p' -> 'carry = 1'."""
    x = k
    y = n - k
    carries = 0
    carry = 0
    while x > 0 or y > 0 or carry > 0:
        rx = x % p
        ry = y % p
        val = rx + ry + carry
        if val >= p:
            carries += 1
            carry = 1            # <-- mutacao
        else:
            carry = 0
        x //= p
        y //= p
    return carries


def mut_val_maior(n, k, p):
    """O mutante de T-062: 'if val >= p' -> 'if val > p'."""
    x = k
    y = n - k
    carries = 0
    carry = 0
    while x > 0 or y > 0 or carry > 0:
        rx = x % p
        ry = y % p
        val = rx + ry + carry
        if val > p:              # <-- mutacao
            carries += 1
            carry = val // p
        else:
            carry = 0
        x //= p
        y //= p
    return carries


def mut_sem_carry_entrada(n, k, p):
    """'val = rx + ry + carry' -> 'val = rx + ry': perde o carry de entrada."""
    x = k
    y = n - k
    carries = 0
    carry = 0
    while x > 0 or y > 0 or carry > 0:
        rx = x % p
        ry = y % p
        val = rx + ry          # <-- mutacao
        if val >= p:
            carries += 1
            carry = val // p
        else:
            carry = 0
        x //= p
        y //= p
    return carries


def mut_limiar_pm1(n, k, p):
    """'if val >= p' -> 'if val >= p - 1'."""
    x = k
    y = n - k
    carries = 0
    carry = 0
    while x > 0 or y > 0 or carry > 0:
        rx = x % p
        ry = y % p
        val = rx + ry + carry
        if val >= p - 1:         # <-- mutacao
            carries += 1
            carry = val // p
        else:
            carry = 0
        x //= p
        y //= p
    return carries


def mut_carry_pm1(n, k, p):
    """(T-086/a) CONTROLE DE TAXA BAIXA: 'carry = val // p' -> 'carry = val // (p - 1)'.
    Uma unica edicao no laco, no ramo 'val >= p'; o ramo 'else' segue carry = 0.
    E a mutacao E10 do catalogo de T-083 (enumeracao-mutantes.py L432-433).
    NAO termina em p = 2: la p - 1 = 1 e o carry nao decresce. Use so com p >= 3."""
    x = k
    y = n - k
    carries = 0
    carry = 0
    while x > 0 or y > 0 or carry > 0:
        rx = x % p
        ry = y % p
        val = rx + ry + carry
        if val >= p:
            carries += 1
            carry = val // (p - 1)   # <-- mutacao
        else:
            carry = 0
        x //= p
        y //= p
    return carries


CANDIDATOS = [
    ("carry = 1              (sugerido pela instrucao)", mut_carry_1),
    ("if val > p             (mutante de T-062)       ", mut_val_maior),
    ("val = rx + ry          (perde carry de entrada) ", mut_sem_carry_entrada),
    ("if val >= p - 1        (limiar deslocado)       ", mut_limiar_pm1),
]


# ---------------------------------------------------------------- lado (A)
def val_p_por_divisao(n, k, p):
    """v_p do inteiro exato math.comb(n,k), por divisao inteira repetida.
    Nao usa Kummer, nao usa Legendre, nao usa a base p."""
    c = math.comb(n, k)
    v = 0
    while c % p == 0:
        c //= p
        v += 1
    return v


def val_de_inteiro(c, p):
    """v_p de um inteiro ja construido. Mesma aritmetica de val_p_por_divisao,
    sem reconstruir math.comb. Usada quando o mesmo binomial serve cinco primos."""
    v = 0
    while c % p == 0:
        c //= p
        v += 1
    return v


# ---------------------------------------------------- extracao dos blocos
BLOCO_ABRE = "while x > 0 or y > 0 or carry > 0:"


def extrai_bloco(caminho):
    """Extrai o bloco do laco de carries por indentacao: a linha do while
    mais todas as linhas seguintes com indentacao estritamente maior
    (linhas em branco sao ignoradas). Devolve None se o while nao existe."""
    with open(caminho, "r", encoding="utf-8") as fh:
        linhas = fh.read().splitlines()
    for i, linha in enumerate(linhas):
        if linha.strip() == BLOCO_ABRE:
            base = len(linha) - len(linha.lstrip())
            bloco = [linha]
            for prox in linhas[i + 1:]:
                if not prox.strip():
                    continue
                if len(prox) - len(prox.lstrip()) <= base:
                    break
                bloco.append(prox)
            return bloco
    return None


def normaliza(bloco):
    """Remove indentacao, colapsa espaco em branco interno e desdobra a
    atribuicao em tupla 'rx, ry = x % p, y % p' em duas linhas simples."""
    saida = []
    for linha in bloco:
        t = re.sub(r"\s+", " ", linha.strip())
        m = re.match(r"^rx, ry = (.+?), (.+)$", t)
        if m:
            saida.append("rx = %s" % m.group(1))
            saida.append("ry = %s" % m.group(2))
        else:
            saida.append(t)
    return "\n".join(saida)


# ---------------------------------------------------------------- etapas
def etapa_cabecalho(n_fim):
    print("=== T-064: valoracao por divisao inteira x contagem de carries, faixa estendida ===")
    print("[0] FAIXA E CONTAGEM DE PARES")
    print("    Python %s" % sys.version.split()[0])
    print("    plataforma: %s" % sys.platform)
    print("    faixa: p em {%s}, n de %d a %d, k de 0 a n (todos os pares)"
          % (", ".join(str(p) for p in PRIMOS), N_INI, n_fim))
    por_primo = (N_INI + 1 + n_fim + 1) * (n_fim - N_INI + 1) // 2
    total = por_primo * len(PRIMOS)
    print("    pares por primo = sum_{n=%d}^{%d} (n+1) = (%d + %d) x %d / 2 = %d"
          % (N_INI, n_fim, N_INI + 1, n_fim + 1, n_fim - N_INI + 1, por_primo))
    print("    total nos %d primos = %d x %d = %d"
          % (len(PRIMOS), por_primo, len(PRIMOS), total))
    print()
    return por_primo, total


def etapa_custo_comb():
    """Mede o que custa compartilhar math.comb entre os cinco primos, contra
    reconstruir o binomial uma vez por primo. Amostra: uma linha inteira."""
    print("[0b] CUSTO DO COMPARTILHAMENTO DE math.comb -- a alternativa, medida")
    print("     amostra: a linha n = 1000 inteira (1.001 pares), os cinco primos,")
    print("     so o lado (A). Cronometro: time.perf_counter().")
    n = 1000

    t0 = time.perf_counter()
    soma_a = 0
    for k in range(n + 1):
        c = math.comb(n, k)
        for p in PRIMOS:
            soma_a += val_de_inteiro(c, p)
    t_compartilhado = time.perf_counter() - t0

    t0 = time.perf_counter()
    soma_b = 0
    for k in range(n + 1):
        for p in PRIMOS:
            soma_b += val_p_por_divisao(n, k, p)
    t_separado = time.perf_counter() - t0

    print("     math.comb uma vez por par, dividido pelos 5 primos : %.4f s" % t_compartilhado)
    print("     math.comb uma vez por (par, primo) -- 5x construcoes: %.4f s" % t_separado)
    print("     razao = %.2fx ; soma de controle identica nos dois: %s (%d)"
          % (t_separado / t_compartilhado if t_compartilhado else float("nan"),
             "SIM" if soma_a == soma_b else "NAO -- as duas vias divergem",
             soma_a))
    if soma_a != soma_b:
        print("     -> ABORTA: as duas vias do lado (A) nao coincidem.")
        return False
    print("     -> as duas vias dao o MESMO valor. A escolha e de custo, nao de metodo.")
    print()
    return True


ANCORAS = [
    # (p, n, k, v esperado, fatoracao declarada do binomial, rotulo)
    (2, 4, 2, 1, "6 = 2 x 3",
     "T-062: v_2(binom(4,2)) = v_2(6)"),
    (5, 10, 5, 0, "252 = 2^2 x 3^2 x 7",
     "T-062: v_5(binom(10,5)) = v_5(252)"),
    (2, 1024, 1, 10, "1024 = 2^10",
     "NOVA/faixa: v_2(binom(1024,1)) = v_2(1024)"),
    (3, 729, 1, 6, "729 = 3^6",
     "NOVA/faixa: v_3(binom(729,1)) = v_3(729)"),
    (5, 625, 1, 4, "625 = 5^4",
     "NOVA/faixa: v_5(binom(625,1)) = v_5(625)"),
    (7, 343, 1, 3, "343 = 7^3",
     "NOVA/faixa+primo: v_7(binom(343,1)) = v_7(343)"),
    (11, 1331, 1, 3, "1331 = 11^3",
     "NOVA/faixa+primo: v_11(binom(1331,1)) = v_11(1331)"),
    (2, 1001, 2, 2, "500500 = 2^2 x 5^3 x 7 x 11 x 13",
     "NOVA/faixa: v_2(binom(1001,2)) = v_2(500500)"),
    (3, 1001, 2, 0, "500500 = 2^2 x 5^3 x 7 x 11 x 13",
     "NOVA/faixa: v_3(binom(1001,2)) = v_3(500500)"),
    (5, 1001, 2, 3, "500500 = 2^2 x 5^3 x 7 x 11 x 13",
     "NOVA/faixa: v_5(binom(1001,2)) = v_5(500500)"),
    (7, 1001, 2, 1, "500500 = 2^2 x 5^3 x 7 x 11 x 13",
     "NOVA/faixa+primo: v_7(binom(1001,2)) = v_7(500500)"),
    (11, 1001, 2, 1, "500500 = 2^2 x 5^3 x 7 x 11 x 13",
     "NOVA/faixa+primo: v_11(binom(1001,2)) = v_11(500500)"),
    (2, 2000, 1, 4, "2000 = 2^4 x 5^3",
     "NOVA/topo da faixa: v_2(binom(2000,1)) = v_2(2000)"),
    (5, 2000, 1, 3, "2000 = 2^4 x 5^3",
     "NOVA/topo da faixa: v_5(binom(2000,1)) = v_5(2000)"),
]

# a fatoracao declarada, como produto, para o programa conferir que ela reconstroi
# o binomial -- a ancora se justifica no proprio output, nao por afirmacao no texto
PRODUTOS = {
    "6 = 2 x 3": 2 * 3,
    "252 = 2^2 x 3^2 x 7": 4 * 9 * 7,
    "1024 = 2^10": 2 ** 10,
    "729 = 3^6": 3 ** 6,
    "625 = 5^4": 5 ** 4,
    "343 = 7^3": 7 ** 3,
    "1331 = 11^3": 11 ** 3,
    "500500 = 2^2 x 5^3 x 7 x 11 x 13": 4 * 125 * 7 * 11 * 13,
    "2000 = 2^4 x 5^3": 16 * 125,
}


def etapa_ancoras():
    print("[1] GROUND TRUTH -- ancoras conferidas pelo proprio programa")
    print("    o esperado de cada ancora vem da FATORACAO declarada, nao de nenhum")
    print("    dos dois lados; o programa confere que a fatoracao reconstroi o binomial.")
    ok = True
    for p, n, k, esperado, fator, rotulo in ANCORAS:
        c = math.comb(n, k)
        produto = PRODUTOS[fator]
        fator_ok = (produto == c)
        obtido_div = val_p_por_divisao(n, k, p)
        obtido_car = val_p(n, k, p)
        bate = fator_ok and obtido_div == esperado and obtido_car == esperado
        ok = ok and bate
        print("    %-44s binom = %-8d [%s]" % (rotulo, c, fator))
        print("        fatoracao reconstroi o binomial = %-3s  esperado = %d  divisao = %d  carries = %d  -> %s"
              % ("SIM" if fator_ok else "NAO", esperado, obtido_div, obtido_car,
                 "OK" if bate else "FALHOU"))
    dentro = sum(1 for a in ANCORAS if N_INI <= a[1] <= N_FIM)
    primos_novos = sorted({a[0] for a in ANCORAS if a[0] in (7, 11)})
    print("    ancoras: %d no total, %d com n dentro da faixa nova [%d, %d],"
          % (len(ANCORAS), dentro, N_INI, N_FIM))
    print("             e os primos novos %s cobertos." % primos_novos)
    print("    veredito das ancoras: %s"
          % ("TODAS OK" if ok else "FALHOU -- nenhum numero desta rodada vale"))
    print()
    return ok


def sonda_candidatos():
    """Roda os quatro candidatos a mutante na faixa curta [SONDA_INI, SONDA_FIM],
    medindo as duas propriedades por primo: acusa divergencia, e nao e constante."""
    print("[2] SONDA DOS CANDIDATOS A CONTROLE POSITIVO -- n de %d a %d"
          % (SONDA_INI, SONDA_FIM))
    pares_sonda = (SONDA_INI + 1 + SONDA_FIM + 1) * (SONDA_FIM - SONDA_INI + 1) // 2
    print("    pares por primo nesta sonda = sum_{n=%d}^{%d}(n+1) = (%d + %d) x %d / 2 = %d"
          % (SONDA_INI, SONDA_FIM, SONDA_INI + 1, SONDA_FIM + 1,
             SONDA_FIM - SONDA_INI + 1, pares_sonda))
    print("    um controle positivo util precisa das DUAS propriedades ao mesmo tempo:")
    print("      (1) ACUSA  -- divergencias > 0 contra o lado (A); senao nao afere o comparador;")
    print("      (2) NAO E CONSTANTE -- mais de uma saida distinta; senao o alvo e trivial.")
    print()

    t0 = time.perf_counter()
    divs = {rot: {p: 0 for p in PRIMOS} for rot, _ in CANDIDATOS}
    saidas = {rot: {p: set() for p in PRIMOS} for rot, _ in CANDIDATOS}
    n_pares = {p: 0 for p in PRIMOS}
    for n in range(SONDA_INI, SONDA_FIM + 1):
        for k in range(n + 1):
            c = math.comb(n, k)
            for p in PRIMOS:
                a = val_de_inteiro(c, p)
                n_pares[p] += 1
                for rot, fn in CANDIDATOS:
                    m = fn(n, k, p)
                    saidas[rot][p].add(m)
                    if m != a:
                        divs[rot][p] += 1
    t_sonda = time.perf_counter() - t0

    print("    pares efetivamente comparados por primo: %s"
          % " ".join("p=%d:%d" % (p, n_pares[p]) for p in PRIMOS))
    print()
    print("    %-52s %-22s %s" % ("mutante (uma edicao no laco)", "metrica",
                                  "  ".join("p=%-7d" % p for p in PRIMOS)))
    aptos = []
    for rot, _ in CANDIDATOS:
        print("    %-52s %-22s %s"
              % (rot, "divergencias", "  ".join("%-9d" % divs[rot][p] for p in PRIMOS)))
        print("    %-52s %-22s %s"
              % ("", "saidas distintas",
                 "  ".join("%-9d" % len(saidas[rot][p]) for p in PRIMOS)))
        acusa = all(divs[rot][p] > 0 for p in PRIMOS)
        nao_const = all(len(saidas[rot][p]) > 1 for p in PRIMOS)
        print("    %-52s %-22s acusa nos 5 = %-4s   nao-constante nos 5 = %-4s   APTO = %s"
              % ("", "veredito",
                 "SIM" if acusa else "NAO", "SIM" if nao_const else "NAO",
                 "SIM" if (acusa and nao_const) else "NAO"))
        if acusa and nao_const:
            aptos.append(rot)
        print()
    print("    tempo da sonda: %.3f s (time.perf_counter())" % t_sonda)
    print("    candidatos aptos (as duas propriedades, nos cinco primos): %s"
          % (", ".join(r.strip() for r in aptos) if aptos else "NENHUM"))
    print()
    return divs, saidas, n_pares, aptos, pares_sonda


def passada_principal(n_fim, mutante_rot, mutante_fn):
    """Passada unica sobre a faixa inteira. math.comb calculado uma vez por par
    e reaproveitado pelos cinco primos. Mede, no mesmo laco:
      - comparacao real (val_p verbatim x lado A);
      - controle positivo (mutante escolhido x lado A) + saidas distintas dele;
      - a mutacao sugerida pela instrucao (carry = 1) x lado A e x val_p;
      - distribuicao de v_p do lado (A)."""
    pares = {p: 0 for p in PRIMOS}
    div_real = {p: 0 for p in PRIMOS}
    menor_real = {p: None for p in PRIMOS}
    div_mut = {p: 0 for p in PRIMOS}
    menor_mut = {p: None for p in PRIMOS}
    saidas_mut = {p: {} for p in PRIMOS}
    div_c1 = {p: 0 for p in PRIMOS}
    dif_c1_orig = {p: 0 for p in PRIMOS}
    saidas_c1 = {p: {} for p in PRIMOS}
    dist = {p: {} for p in PRIMOS}
    # (T-086/b) so nos primos do controle de taxa baixa
    div_pm1 = {p: 0 for p in PRIMOS_CONTROLE_BAIXO}
    menor_pm1 = {p: None for p in PRIMOS_CONTROLE_BAIXO}
    saidas_pm1 = {p: {} for p in PRIMOS_CONTROLE_BAIXO}
    pares_pm1 = {p: 0 for p in PRIMOS_CONTROLE_BAIXO}
    # (T-086/e) sentido da divergencia e suporte: o mutante so sobe? so desce?
    # concorda com o lado (A) sobre 'algum carry disparou'?
    sobe_pm1 = {p: 0 for p in PRIMOS_CONTROLE_BAIXO}
    desce_pm1 = {p: 0 for p in PRIMOS_CONTROLE_BAIXO}
    suporte_dif_pm1 = {p: 0 for p in PRIMOS_CONTROLE_BAIXO}

    t0 = time.perf_counter()
    for n in range(N_INI, n_fim + 1):
        for k in range(n + 1):
            c = math.comb(n, k)
            for p in PRIMOS:
                a = val_de_inteiro(c, p)
                b = val_p(n, k, p)
                m = mutante_fn(n, k, p)
                c1 = mut_carry_1(n, k, p)

                pares[p] += 1
                dist[p][a] = dist[p].get(a, 0) + 1
                saidas_mut[p][m] = saidas_mut[p].get(m, 0) + 1
                saidas_c1[p][c1] = saidas_c1[p].get(c1, 0) + 1

                if a != b:
                    div_real[p] += 1
                    if menor_real[p] is None:
                        menor_real[p] = (n, k, a, b)
                if a != m:
                    div_mut[p] += 1
                    if menor_mut[p] is None:
                        menor_mut[p] = (n, k, a, m)
                if a != c1:
                    div_c1[p] += 1
                if c1 != b:
                    dif_c1_orig[p] += 1

                if p in PRIMOS_CONTROLE_BAIXO:          # (T-086/b)
                    mb = mut_carry_pm1(n, k, p)
                    pares_pm1[p] += 1
                    saidas_pm1[p][mb] = saidas_pm1[p].get(mb, 0) + 1
                    if (a == 0) != (mb == 0):          # (T-086/e)
                        suporte_dif_pm1[p] += 1
                    if a != mb:
                        div_pm1[p] += 1
                        if mb > a:
                            sobe_pm1[p] += 1
                        else:
                            desce_pm1[p] += 1
                        if menor_pm1[p] is None:
                            menor_pm1[p] = (n, k, a, mb)
    t_total = time.perf_counter() - t0

    return {
        "pares": pares, "div_real": div_real, "menor_real": menor_real,
        "div_mut": div_mut, "menor_mut": menor_mut, "saidas_mut": saidas_mut,
        "div_c1": div_c1, "dif_c1_orig": dif_c1_orig, "saidas_c1": saidas_c1,
        "dist": dist, "tempo": t_total, "mutante": mutante_rot,
        "div_pm1": div_pm1, "menor_pm1": menor_pm1,
        "saidas_pm1": saidas_pm1, "pares_pm1": pares_pm1,
        "sobe_pm1": sobe_pm1, "desce_pm1": desce_pm1,
        "suporte_dif_pm1": suporte_dif_pm1,
    }


def etapa_nao_comparavel():
    # (T-086/d) o rotulo e apurado ANTES de imprimir, para nao contradizer as
    # linhas seguintes quando as fontes do bundle estao ausentes.
    ausentes = [SCRIPTS[n] for n in sorted(SCRIPTS)
                if not os.path.exists(os.path.join(EXPERIMENTS, SCRIPTS[n]))]
    if ausentes:
        print("[6] ETAPA TENTADA; %d FONTES AUSENTES; NAO REMEDIDA NESTA RODADA"
              % len(ausentes))
    else:
        print("[6] NAO COMPARADO -- remedido neste programa, nao herdado de T-062")
    print("    criterio: existe o laco '%s' no arquivo?" % BLOCO_ABRE)
    for num in sorted(SCRIPTS):
        nome = SCRIPTS[num]
        caminho = os.path.join(EXPERIMENTS, nome)
        if not os.path.exists(caminho):                 # (T-086/d)
            print("    %-38s FONTE AUSENTE DO BUNDLE DE T-086 -- nao remedido nesta rodada"
                  % nome)
            print("        caminho procurado: %s" % os.path.normpath(caminho))
            continue
        with open(caminho, "rb") as fh:
            sha = hashlib.sha256(fh.read()).hexdigest()
        with open(caminho, "r", encoding="utf-8") as fh:
            n_carries = fh.read().count("carries")
        bloco = extrai_bloco(caminho)
        if bloco is None:
            print("    %-38s sha256 = %s  'carries' = %2d  -> SEM laco: NAO COMPARAVEL"
                  % (nome, sha[:16], n_carries))
        else:
            d = hashlib.sha256(normaliza(bloco).encode("utf-8")).hexdigest()
            print("    %-38s sha256 = %s  'carries' = %2d  bloco norm = %s"
                  % (nome, sha[:16], n_carries, d[:20]))
    if ausentes:                                        # (T-086/d)
        print("    %d de %d fontes ausentes do bundle de T-086: a etapa [6] NAO foi"
              % (len(ausentes), len(SCRIPTS)))
        print("    remedida nesta rodada. Nenhum numero de [0b] a [5b] depende dela.")
    print("    17_kummer_asymptotic_valuation.py nao conta carries, nao foi comparado,")
    print("    e NAO entra como sexto acordo. Ele avalia so a forma fechada.")
    print()


def main():
    n_fim = N_FIM
    if len(sys.argv) > 1:
        n_fim = int(sys.argv[1])
        if n_fim != N_FIM:
            print("### AVISO: faixa reduzida por argumento (n_fim = %d). Nao e a entrega. ###\n"
                  % n_fim)

    t_parede_0 = time.perf_counter()

    por_primo, total = etapa_cabecalho(n_fim)

    if not etapa_custo_comb():
        print("ESTADO: erro -- as duas vias do lado (A) divergem.")
        return 2

    if not etapa_ancoras():
        print("ESTADO: erro -- ancora de ground truth falhou.")
        print("        Nenhum numero desta rodada vale.")
        return 2

    _, _, _, aptos, _ = sonda_candidatos()
    if not aptos:
        print("ESTADO: falhou -- nenhum mutante nao degenerado construivel.")
        print("        Segunda metade do criterio de morte acionada.")
        return 1

    escolhido_rot = aptos[0]
    escolhido_fn = dict((r, f) for r, f in CANDIDATOS)[escolhido_rot]
    print("    CONTROLE ESCOLHIDO: %s" % escolhido_rot.strip())
    print("    (primeiro apto na ordem declarada de CANDIDATOS; a escolha e do executor)")
    print()

    print("[3]/[3b]/[4]/[4b] PASSADA PRINCIPAL -- faixa inteira, uma so varredura")
    print("    math.comb calculado uma vez por par e reaproveitado pelos %d primos."
          % len(PRIMOS))
    print("    Na mesma passada: comparacao real, controle positivo, mutacao sugerida")
    print("    pela instrucao, e distribuicao de v_p. Aguarde.")
    print()
    r = passada_principal(n_fim, escolhido_rot, escolhido_fn)
    print("    tempo da passada principal: %.2f s (time.perf_counter())" % r["tempo"])
    print()

    print("[3] CONTROLE POSITIVO na faixa inteira -- mutante: %s" % escolhido_rot.strip())
    for p in PRIMOS:
        sd = r["saidas_mut"][p]
        faixa = " ".join("v=%d:%d" % (v, sd[v]) for v in sorted(sd))
        mp = r["menor_mut"][p]
        menor = "nenhum" if mp is None else "(n=%d, k=%d): divisao = %d, mutante = %d" % mp
        print("    p = %-2d pares = %d  divergencias acusadas = %d"
              % (p, r["pares"][p], r["div_mut"][p]))
        print("           saidas distintas = %d  [%s]  degenerado: %s"
              % (len(sd), faixa, "SIM -- constante" if len(sd) == 1 else "nao"))
        print("           menor par divergente = %s" % menor)
    acusa = all(r["div_mut"][p] > 0 for p in PRIMOS)
    nao_const = all(len(r["saidas_mut"][p]) > 1 for p in PRIMOS)
    print("    -> acusa nos cinco primos: %s ; nao-constante nos cinco primos: %s"
          % ("SIM" if acusa else "NAO", "SIM" if nao_const else "NAO"))
    if not acusa:
        print("ESTADO: erro -- o controle positivo NAO acusou. Nenhum numero desta rodada vale.")
        return 3
    if not nao_const:
        print("ESTADO: falhou -- controle degenerado; demonstracao de poder fraca.")
        return 1
    print("    -> o comparador sabe reprovar, e o alvo detectado NAO e trivial.")
    print()

    print("[3b] A MUTACAO SUGERIDA PELA INSTRUCAO -- 'carry = val // p' -> 'carry = 1'")
    print("     medida contra o lado (A) e contra o proprio original val_p:")
    for p in PRIMOS:
        sd = r["saidas_c1"][p]
        print("     p = %-2d divergencias contra o lado (A) = %-6d  saidas distintas = %-2d"
              "  pares em que difere de val_p = %d"
              % (p, r["div_c1"][p], len(sd), r["dif_c1_orig"][p]))
    equiv = all(r["dif_c1_orig"][p] == 0 for p in PRIMOS)
    print("     -> equivalente ao original nos cinco primos: %s" % ("SIM" if equiv else "NAO"))
    print("        Causa aritmetica: no ramo 'val >= p' vale rx,ry <= p-1 e carry em {0,1},")
    print("        logo p <= val <= 2p-1, logo val // p ja e 1. Ela NAO serve como controle.")
    print("        Referencia do defeito de formulacao: OP-282.")
    print()

    print("[3c] T-086 -- CONTROLE DE TAXA BAIXA: 'carry = val // p' -> 'carry = val // (p - 1)'")
    print("     uma unica edicao no laco, ramo 'val >= p'. Mutacao E10 do catalogo de T-083.")
    print("     Medido SO em p = %s, na mesma faixa n de %d a %d e todos os k."
          % (PRIMOS_CONTROLE_BAIXO, N_INI, n_fim))
    print("     Fora de escopo por terminacao: p = 2 da val // 1 = val e o carry nao decresce.")
    print("     Cota de terminacao conferida abaixo, por primo:")
    for p in PRIMOS_CONTROLE_BAIXO:
        # ponto fixo de carry_{i+1} = (rx + ry + carry_i) // (p - 1) com rx, ry <= p - 1
        c = 0
        for _ in range(64):
            c = (2 * (p - 1) + c) // (p - 1)
        print("       p = %-2d carry maximo do laco mutado converge para %d (finito) -> termina"
              % (p, c))
    print()
    print("     %-4s %-12s %-12s %-12s %-10s" % ("p", "divergencias", "denominador", "taxa", "no (0; 0,01)"))
    taxa_ok = True
    acusa_baixo = True
    for p in PRIMOS_CONTROLE_BAIXO:
        d = r["div_pm1"][p]
        den = r["pares_pm1"][p]
        taxa = d / den if den else float("nan")
        dentro = 0.0 < taxa < LIMITE_TAXA_BAIXA
        taxa_ok = taxa_ok and dentro
        acusa_baixo = acusa_baixo and d > 0
        print("     %-4d %-12d %-12d %-12.6f %-10s" % (p, d, den, taxa, "SIM" if dentro else "NAO"))
    print()
    for p in PRIMOS_CONTROLE_BAIXO:
        sd = r["saidas_pm1"][p]
        faixa = " ".join("v=%d:%d" % (v, sd[v]) for v in sorted(sd))
        mp = r["menor_pm1"][p]
        menor = "nenhum" if mp is None else "(n=%d, k=%d): divisao = %d, mutante = %d" % mp
        print("     p = %-2d saidas distintas = %d  [%s]" % (p, len(sd), faixa))
        print("            degenerado: %s" % ("SIM -- constante" if len(sd) == 1 else "nao"))
        print("            menor par divergente = %s" % menor)
    print()
    print("     ANOMALIA MEDIDA (T-086/e) -- sentido da divergencia e suporte.")
    print("     'suporte' = o predicado 'algum carry disparou', isto e, v > 0. Um")
    print("     comparador que so olhasse esse predicado nao veria este mutante.")
    print("     %-4s %-14s %-14s %-26s" % ("p", "mutante sobe", "mutante desce", "discordam em v > 0"))
    for p in PRIMOS_CONTROLE_BAIXO:
        print("     %-4d %-14d %-14d %-26d"
              % (p, r["sobe_pm1"][p], r["desce_pm1"][p], r["suporte_dif_pm1"][p]))
    print("     leitura: sobe + desce tem de reproduzir a coluna 'divergencias' acima.")
    print()

    print("     CONFRONTO com as contagens medidas por RES-T-083 e conferidas")
    print("     aritmeticamente por RC-T-083 (herdadas; nao medidas nesta rodada):")
    conferem = True
    for p in PRIMOS_CONTROLE_BAIXO:
        esp = T083_ESPERADO[p]
        obt = r["div_pm1"][p]
        den = r["pares_pm1"][p]
        bate = (obt == esp) and (den == T083_DENOMINADOR)
        conferem = conferem and bate
        print("       p = %-2d T-083: %d de %d   |   T-086: %d de %d   -> %s"
              % (p, esp, T083_DENOMINADOR, obt, den,
                 "CONFERE" if bate else "DIFERE"))
    print()

    print("[4] COMPARACAO REAL -- val_p verbatim de 12_kummer_single_carry.py")
    for p in PRIMOS:
        mp = r["menor_real"][p]
        menor = "nenhum" if mp is None else "(n=%d, k=%d): divisao = %d, carries = %d" % mp
        print("    p = %-2d pares comparados = %d  divergencias = %d  menor par divergente = %s"
              % (p, r["pares"][p], r["div_real"][p], menor))
    total_pares = sum(r["pares"].values())
    total_div = sum(r["div_real"].values())
    print("    total: %d pares, %d divergencias" % (total_pares, total_div))
    print("    contagem esperada da faixa declarada: %d por primo, %d no total -> %s"
          % (por_primo, total,
             "CONFERE" if (total_pares == total and
                           all(r["pares"][p] == por_primo for p in PRIMOS))
             else "NAO CONFERE"))
    print()

    print("[4b] DISTRIBUICAO DA VALORACAO -- contada sobre o lado (A), mesma faixa")
    for p in PRIMOS:
        d = r["dist"][p]
        tot = sum(d.values())
        nao_zero = tot - d.get(0, 0)
        faixa = " ".join("v=%d:%d" % (v, d[v]) for v in sorted(d))
        print("     p = %-2d %s" % (p, faixa))
        print("            pares com v > 0 = %d de %d ; valoracao maxima = %d"
              % (nao_zero, tot, max(d)))
    print()

    print("[5] VEREDITO DO CRITERIO DE MORTE")
    if total_div == 0:
        print("    nenhum par divergente em %d comparacoes." % total_pares)
        print("    primeira metade do criterio de morte: NAO acionada.")
        print("    segunda metade ('nenhum mutante nao degenerado construivel para p = 2'):")
        print("      NAO acionada -- %d candidato(s) apto(s), controle usado: %s"
              % (len(aptos), escolhido_rot.strip()))
        print("    ESTADO: passou")
    else:
        for p in PRIMOS:
            if r["menor_real"][p] is not None:
                n, k, a, b = r["menor_real"][p]
                print("    p = %-2d -> menor par divergente (n=%d, k=%d): divisao = %d, carries = %d"
                      % (p, n, k, a, b))
        print("    ESTADO: falhou (criterio de morte atingido)")
    print()

    print("[5b] VEREDITO DO CRITERIO DE MORTE DE T-086")
    print("     tres condicoes, todas literais do enunciado; a tarefa FALHA se qualquer")
    print("     uma disparar:")
    print("       (i)   a taxa em p=7 ou p=11 fora do intervalo aberto (0; 0,01) : %s"
          % ("nao disparou" if taxa_ok else "DISPAROU"))
    print("       (ii)  o comparador nao acusar divergencia alguma em algum dos dois: %s"
          % ("nao disparou" if acusa_baixo else "DISPAROU"))
    print("       (iii) as contagens absolutas diferirem de 13.320 e 3.690 em 1.982.700: %s"
          % ("nao disparou" if conferem else "DISPAROU"))
    morte_t086 = not (taxa_ok and acusa_baixo and conferem)
    print("     ESTADO T-086: %s" % ("falhou (criterio de morte atingido)" if morte_t086
                                     else "passou"))
    if not morte_t086:
        print("     Leitura permitida: o comparador acusa, em p=7 e p=11 e nesta faixa, um")
        print("     mutante de uma edicao cuja taxa e estritamente positiva e abaixo de 0,01.")
        print("     Nao se conclui nada sobre p=2, p=3, p=5, sobre outras faixas, nem sobre")
        print("     a hipotese de Kummer.")
    print()

    etapa_nao_comparavel()

    print("[7] CUSTO REAL DE PAREDE")
    t_parede = time.perf_counter() - t_parede_0
    print("    programa inteiro, do inicio ao fim: %.2f s (%.2f min)"
          % (t_parede, t_parede / 60.0))
    print("    passada principal (faixa inteira, 3 contadores x %d primos): %.2f s"
          % (len(PRIMOS), r["tempo"]))
    print("    metodo: time.perf_counter() em volta dos trechos.")
    print("    contraste declarado na instrucao da tarefa: 0,092 s, que sao de T-062")
    print("    (n <= 200, tres primos, 60.903 pares) e nao desta faixa.")
    print("    AVISO: este tempo nao e comparavel ao de T-064 -- outra maquina, outro")
    print("    interpretador, e um contador a mais (o de [3c]) na mesma passada.")
    if total_div != 0:
        return 1
    return 4 if morte_t086 else 0


if __name__ == "__main__":
    sys.exit(main())

## research/tarefas/T-086/outbox/resultado.md

---
id: RES-T-086
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-086
papel: agente-cientifico
ator: agente-2
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# T-086 — `carry = val // (p - 1)` como controle positivo de taxa BAIXA em p=7 e p=11, dentro do comparador de `verificacao-kummer-estendida.py`

Todo número deste documento vem de `outbox/codigo/verificacao-kummer-estendida.py`, rodado
na faixa de entrega, de `research/tarefas/T-086/outbox/codigo/` com:

```
python verificacao-kummer-estendida.py
```

A saída integral está em `outbox/tabelas/saida-verificacao.txt` (219 linhas). Os rótulos
entre colchetes — `[0]` a `[7]` — são as etiquetas da própria saída, e cada número abaixo
cita a linha em que aparece lá.

**Duas execuções, e a persistida é a segunda.** A primeira entrega rodou o programa em
2026-08-25 03:41. A devolução por defeito formal (evento `000010`) mandou consertar seis
pontos de **texto**, dois deles dentro do próprio programa — o `print` do confronto (`:148-149`)
e o rótulo da etapa `[6]` (`:193`) —, e texto que o programa imprime só se conserta
reexecutando. A segunda execução é de 2026-08-25 08:28. **Toda contagem saiu bit a bit
idêntica**; o que mudou foram as duas linhas de texto consertadas e os tempos de parede.
Diferença integral das duas saídas, por `diff`: 6 blocos, sendo 4 de tempo (`:12-14`, `:77`,
`:88`, `:213-214`) e 2 de texto (`:148-149`, `:193`). Nenhuma linha de contagem, denominador,
taxa, âncora ou veredito difere. A seção 9 traz os tempos da execução persistida e a seção
9.1 registra a divergência entre as duas.

---

## 1. Hipótese pré-registrada

- **Hipótese:** se o mutante de uma edição `carry = val // p` → `carry = val // (p - 1)` for
  colocado como controle dentro do comparador real de `T-064`, então ele acusará divergência
  contra o lado (A) em `p=7` e `p=11` com taxa estritamente positiva e abaixo de `0,01`,
  porque `val // (p - 1) >= val // p` no ramo `val >= p` propaga um carry maior sem alterar o
  ramo `else`, e a diferença só se materializa nos poucos dígitos em que o excesso muda a
  contagem no passo seguinte.
- **Predição:** ao rodar o comparador modificado na faixa `n` de 201 a 2000, todos os `k`,
  espera-se `13.320` divergências em `1.982.700` pares para `p=7` e `3.690` em `1.982.700`
  para `p=11` — as duas contagens que `RES-T-083` mediu e que `RC-T-083` conferiu
  aritmeticamente contra o denominador.
- **Critério de sucesso:** apoiada se as duas taxas caírem no intervalo aberto `(0; 0,01)`,
  o controle acusar divergência nos dois primos, e as contagens absolutas baterem com as duas
  herdadas sobre o mesmo denominador.
- **Critério de morte** (literal da tarefa): falha se a taxa em `p=7` **ou** `p=11` não ficar
  em `(0; 0,01)`, **ou** se o comparador não acusar divergência alguma em algum dos dois,
  **ou** se as contagens absolutas diferirem de `13.320` e `3.690` em `1.982.700`.
- **Rigor pretendido:** R2 — enumeração exaustiva e determinística sobre um domínio fechado,
  com ground truth independente, mas em dois primos e uma faixa só.

---

## 2. Aceite — o que foi conferido antes de tocar em dado

| item | como foi conferido | resultado |
|---|---|---|
| digest das fontes congeladas | `sha256sum` sobre os dois `.py` copiados no bundle | `e326f0f9…dec847` e `55a17bc4…1e1c8c`, **iguais** aos de `bundle/manifesto.md` |
| objetivo único | leitura de `bundle/tarefa.md` | um só: instalar o controle de taxa baixa no comparador |
| critério de morte | leitura do front matter de `bundle/tarefa.md` | presente, com três condições e limiar numérico |
| allowlist da outbox | leitura de `bundle/outbox/MANIFESTO.md` | quatro caminhos declarados; os quatro são os que esta entrega escreve |

**Um input não está acessível, e não bloqueou a tarefa.** Ver a seção 6.

---

## 3. O que foi feito ao comparador

A cópia partiu byte a byte do congelado de `T-064`
(`sha256 = e326f0f99bf7d15b1dc9a79b2d7518f84305ead8dcfc52ae261087fb81dec847`, conferido por
`sha256sum` logo após o `cp`). São **cinco** edições, todas declaradas no cabeçalho do próprio
arquivo e nenhuma tocando `val_p`, `val_p_por_divisao`, `val_de_inteiro`, as âncoras ou a sonda:

| edição | o que faz |
|---|---|
| `T-086/a` | acrescenta `mut_carry_pm1` — o laço com a única edição `carry = val // p` → `carry = val // (p - 1)` no ramo `val >= p`. Função nova; não substitui nenhuma existente |
| `T-086/b` | `passada_principal` conta, só em `PRIMOS_CONTROLE_BAIXO = [7, 11]`, divergências contra o lado (A), saídas distintas, denominador e menor par divergente |
| `T-086/c` | acrescenta a etapa `[3c]` e o veredito `[5b]` do critério de morte de `T-086`. O veredito `[5]` de `T-064` fica intacto |
| `T-086/d` | `etapa_nao_comparavel` declara `FONTE AUSENTE DO BUNDLE` em vez de levantar `FileNotFoundError` — ver seção 6 |
| `T-086/e` | mede o **sentido** de cada divergência e a concordância de suporte — ver seção 7 |

**O mutante é o `E10` do catálogo de `T-083`** (`enumeracao-mutantes.py` linhas 432-433,
`("E10", "carry", "carry = val // (p - 1)", 1, _mk_carry(lambda v, p: v // (p - 1), E0), …)`).
A transcrição para o laço explícito preserva as duas metades: `cf = val // (p - 1)` no ramo
`val >= p`, `ef = 0` no ramo `else`. Isto é **leitura** do fonte congelado, conferida contra a
fábrica `_mk_carry` (linhas 256-268) — não é execução de `enumeracao-mutantes.py`, que esta
rodada não rodou.

### Por que só `p=7` e `p=11`, e não os cinco

Além de ser o que a tarefa pede: em `p=2` vale `val // (p - 1) = val // 1 = val`, e o carry
não decresce — **o laço mutado não termina**. O programa confere a cota de terminação no
próprio output, por primo, iterando o ponto fixo de
`carry_{i+1} = (2(p-1) + carry_i) // (p - 1)`:

```
p = 7  carry maximo do laco mutado converge para 2 (finito) -> termina
p = 11 carry maximo do laco mutado converge para 2 (finito) -> termina
```

(`saida-verificacao.txt:126-127`.)

---

## 4. Ground truth — o programa se verifica antes de produzir

Preservado inteiro de `T-064` e **rodado nesta máquina**:

- **14 âncoras**, cada uma com o esperado vindo da **fatoração declarada** e não de nenhum dos
  dois lados; o programa confere que a fatoração reconstrói o binomial. Veredito:
  `veredito das ancoras: TODAS OK` (`saida-verificacao.txt:50`).
- **`[0b]`**: as duas vias do lado (A) — `math.comb` compartilhado entre os cinco primos, e
  `math.comb` reconstruído por primo — dão a **mesma** soma de controle, `12163`
  (`saida-verificacao.txt:14`). A escolha é de custo, não de método.
- **Denominador recomputado pelo próprio programa**:
  `sum_{n=201}^{2000}(n+1) = (202 + 2001) × 1800 / 2 = 1.982.700` por primo, `9.913.500` nos
  cinco (`saida-verificacao.txt:6-7`), e a passada confere que os pares efetivamente
  comparados batem: `CONFERE` (`saida-verificacao.txt:160`).

---

## 5. Resultado

### 5.1 O baseline de `T-064` sobrevive intacto

| quantidade | `T-064` (herdado) | `T-086` (medido nesta rodada) | linha |
|---|---|---|---|
| pares comparados, cinco primos | 9.913.500 | **9.913.500** | `:159` |
| divergências do laço original `val_p` contra o lado (A) | 0 | **0** | `:159` |
| candidatos aptos na sonda `n` 201-400 | 2 | **2** | `:78` |
| controle positivo escolhido | `val = rx + ry` | **`val = rx + ry`** | `:80` |
| âncoras | 14, todas OK | **14, todas OK** | `:50` |

Nenhuma das cinco edições deslocou um número do baseline **de `[0b]` a `[5]`**.

Ressalva: a edição `T-086/d` deslocou sim a etapa `[6]`, que é o certificado de que `val_p`
transcreve `12_kummer_single_carry.py`. Como as seis fontes de `legacy/labs_archive/` não
estão no bundle, a linha `val_p` desta tabela vale contra a **cópia congelada no bundle** de
`T-064`, e **não** contra o arquivo legado. Ver a seção 6.

### 5.2 O controle de taxa baixa — contagem, denominador e taxa separados

Todos de `[3c]`, `saida-verificacao.txt:129-131`. A taxa é a **razão** `divergências ÷ pares`;
a divergência é **contagem absoluta**; o denominador é o número de pares `(n,k)` daquele primo.

| `p` | divergências (contagem) | pares (denominador) | taxa (razão) | em `(0; 0,01)` |
|---|---|---|---|---|
| 7 | **13.320** | 1.982.700 | **0,006718** | SIM |
| 11 | **3.690** | 1.982.700 | **0,001861** | SIM |

As taxas são recomputáveis das duas colunas anteriores com os mesmos algarismos:
`13320 / 1982700 = 0,006718111…` → `0,006718`; `3690 / 1982700 = 0,001861098…` → `0,001861`.

**Não degenerado**, pelas duas propriedades que `T-064` exige de um controle
(`saida-verificacao.txt:133-138`):

| `p` | saídas distintas | distribuição do mutante | menor par divergente |
|---|---|---|---|
| 7 | 4 | `v=0:411581 v=1:706132 v=2:612747 v=3:252240` | `(n=243, k=6)`: divisão = 1, mutante = 2 |
| 11 | 4 | `v=0:425868 v=1:771965 v=2:602497 v=3:182370` | `(n=240, k=10)`: divisão = 1, mutante = 2 |

### 5.3 Confronto com a medição herdada

`saida-verificacao.txt:150-151`:

| `p` | `RES-T-083` mediu (única execução anterior) | `T-086` mediu | |
|---|---|---|---|
| 7 | 13.320 de 1.982.700 | 13.320 de 1.982.700 | **CONFERE** |
| 11 | 3.690 de 1.982.700 | 3.690 de 1.982.700 | **CONFERE** |

Primeira reprodução independente da contagem e do denominador, em programa diferente.
O bundle desta tarefa carrega de `T-083` apenas `outbox/enumeracao-mutantes.py`
(`bundle/manifesto.md:43`), sem o `resultado.md` daquela tarefa: plataforma e ambiente da
execução anterior não estão registrados aqui, então nada se afirma sobre a máquina.

### 5.4 Contraste com o controle de erro grosseiro, nos mesmos dois primos

Os dois controles convivem no mesmo programa e na mesma faixa, o que permite a comparação
justa que a seção 7.2 de `T-064` não tinha (`[3]` em `:100` e `:103`, `[3c]` em `:129-131`):

| `p` | grosseiro `val = rx + ry` | baixo `carry = val // (p-1)` | razão |
|---|---|---|---|
| 7 | 227.143 de 1.982.700 = 0,114562 | 13.320 de 1.982.700 = 0,006718 | 17,05× |
| 11 | 154.880 de 1.982.700 = 0,078115 | 3.690 de 1.982.700 = 0,001861 | 41,97× |

As quatro taxas são recomputáveis das contagens: `227143/1982700 = 0,1145626…`,
`154880/1982700 = 0,0781157…`, e as razões, das taxas: `0,114562/0,006718 = 17,053…`,
`0,078115/0,001861 = 41,974…`.

### 5.5 Veredito do critério de morte, aplicado literalmente

`[5b]`, `saida-verificacao.txt:181-187`:

| condição do enunciado | disparou? |
|---|---|
| (i) taxa em `p=7` ou `p=11` fora de `(0; 0,01)` | não |
| (ii) o comparador não acusar divergência alguma em algum dos dois | não |
| (iii) contagens absolutas diferirem de 13.320 e 3.690 em 1.982.700 | não |

**ESTADO DE EXECUÇÃO: `passou`. RIGOR ALCANÇADO: R2.**

`passou` significa **apenas** que a execução satisfez o critério pré-registrado. Não é
hipótese provada e não é claim confirmado. **Nenhum claim é promovido por esta entrega.**

---

## 6. Limite encontrado, e por que não bloqueou a tarefa

**O bundle de `T-086` não traz `legacy/labs_archive/`.** Medido: `ls bundle/arquivos/legacy/`
devolve só `brain`, e `find bundle/arquivos -name "12_kummer*" -o -name "*labs_archive*"`
devolve zero linhas.

A etapa `[6]` do comparador de `T-064` (`etapa_nao_comparavel`) abre os seis scripts `12_…` a
`17_…` daquele diretório para recomputar sha256 e extrair o bloco do laço. Sem `T-086/d`, o
programa levantaria `FileNotFoundError` **depois** de já ter impresso todas as medições — a
rodada terminaria em traceback e estado `erro`.

**Não bloqueei a tarefa** porque o input ausente não alimenta nenhum número de `[0b]` a
`[5b]`: `[6]` é uma auditoria de procedência dos scripts legados, e o objeto desta tarefa é o
comparador, que veio inteiro no bundle. Bloquear aqui gastaria uma rodada sem destravar nada
mensurável. O que se perde está declarado no próprio output (`saida-verificacao.txt:193-208`):
**6 de 6 fontes ausentes, etapa `[6]` não remedida nesta rodada.** A proposta de oportunidade
correspondente está em `outbox/propostas.md`.

Observação sobre o caminho: `EXPERIMENTS` é resolvido como
`dirname(__file__)/../bundle/arquivos/legacy/labs_archive/…`. A instrução manda entregar o
script em `outbox/codigo/`, um nível mais fundo que a outbox de `T-064` — então mesmo que o
`labs_archive` estivesse no bundle, o caminho relativo não o alcançaria. Isto é **leitura** do
fonte mais o caminho impresso pelo programa, não um teste do caso contrafactual.

---

## 7. Anomalia — reportada antes de interpretada

**O que era esperado:** um mutante que diverge em ~0,7 % dos pares deveria, a princípio,
divergir nos dois sentidos e ocasionalmente discordar do lado (A) sobre o predicado grosseiro
"algum carry disparou" (`v > 0`).

**O que foi observado** (`[3c]`, `saida-verificacao.txt:143-145`):

| `p` | mutante sobe | mutante desce | discordam em `v > 0` |
|---|---|---|---|
| 7 | **13.320** | **0** | **0** |
| 11 | **3.690** | **0** | **0** |

`sobe + desce` reproduz a coluna de divergências das duas linhas: `13320 + 0 = 13320`,
`3690 + 0 = 3690`.

**Por que é estranho:** a divergência é **estritamente unilateral** — o mutante nunca
subestima — e o suporte é **idêntico** ao do lado (A) em 1.982.700 pares nos dois primos. Isto
tem consequência para o próprio instrumento: **um comparador que aferisse só o predicado
`v > 0` seria cego a este mutante em 100 % dos pares.** O poder medido aqui é do comparador
que compara **o valor**, não do que compara o suporte. A distribuição de `[3c]` contra a de
`[4b]` mostra a mesma coisa em `p=7`: `v=0` vale `411581` nos dois, e a massa migra de `v=1`
(`711652 → 706132`) e `v=2` (`615657 → 612747`) para `v=3` (`243810 → 252240`), com
`5520 + 2910 = 8430` de saldo líquido contra 13.320 divergências — sinal de que parte dos
pares sobe mais de um degrau ou sobe a partir de níveis diferentes.

**O teste que distingue bug de fenômeno:** se fosse bug de transcrição do mutante, o mecanismo
aritmético não teria por que ser monótono. Como `val // (p-1) >= val // p` para `val >= 0` e
`p >= 2`, o carry mutado domina o original em todo dígito, e por indução a contagem mutada
domina a original — logo `desce = 0` é **predição** do mecanismo, não coincidência, e
`discordam em v > 0 = 0` segue de `{v_verdadeiro > 0} ⊆ {v_mutante > 0}` mais a igualdade das
duas contagens de `v=0`. Os três números medidos são o teste, e ele passou nos três. **Não
afirmo o argumento indutivo como demonstrado**: ele é a leitura que o dado sustenta, e a
medição é o que a entrega registra.

Esta anomalia **não** altera o veredito de 5.5 — as três condições do critério de morte são
sobre contagem e taxa, e nenhuma delas envolve o sentido da divergência.

---

## 8. Controles obrigatórios — aplicabilidade declarada

Os controles de `§4` do papel (shuffle, jitter, sensibilidade a binning; ≥20 seeds; variação
de parâmetros para constante numérica) **não se aplicam** a esta medição, e a razão é
declarada em vez de omitida: não há medição de dependência, não há dado sintético, aleatório
ou simulado, e não há constante numérica. `13.320` e `3.690` são contagens exatas de uma
enumeração determinística e exaustiva de um domínio fechado e finito — 1.982.700 pares `(n,k)`
por primo, sem amostragem e sem seed. Rodar duas vezes dá o mesmo inteiro por construção; a
variabilidade que aqueles controles medem não existe aqui.

O que **substitui** o controle, e foi feito: ground truth independente (14 âncoras contra
fatoração declarada, `:50`), denominador recomputado pelo programa (`:6-7`, `:160`),
conferência de que partilhar `math.comb` entre os cinco primos não altera o valor (`:14`) — é
controle de cache, e não segunda via —, e reprodução exata contra um programa diferente
(`:150-151`).

---

## 9. Benchmark e ambiente

| item | valor | fonte |
|---|---|---|
| interpretador | Python 3.14.7 | `:3` |
| plataforma | `win32` | `:4` |
| entrada | `p ∈ {2,3,5,7,11}`, `n` de 201 a 2000, todos os `k` | `:5` |
| seed | não há — enumeração exaustiva determinística | — |
| programa inteiro | **72,04 s** (1,20 min) | `:213` |
| passada principal | **71,05 s** | `:88` |
| sonda dos 4 candidatos (`n` 201-400) | 0,919 s | `:77` |
| método | `time.perf_counter()` em volta dos trechos | `:215` |

Nenhuma conclusão de desempenho é extraída daqui. O próprio programa imprime, em `:218-219`,
o aviso de que a comparação com `T-064` não é justa: outra máquina, outro interpretador, e um
contador a mais na mesma passada (o de `[3c]`, ativo em 2 dos 5 primos).

### 9.1 Anomalia de tempo entre as duas execuções — reportada antes de interpretada

**Esperado:** o mesmo programa, na mesma máquina, sobre uma enumeração determinística e
exaustiva, com as únicas edições sendo duas cadeias de texto em `print`, deveria levar
aproximadamente o mesmo tempo.

**Observado:** a passada principal caiu de **156,46 s** (execução 1, 03:41) para **71,05 s**
(execução 2, 08:28) — fator **2,20×** — sem que uma única contagem mudasse. O custo relativo
de `[0b]` também se moveu, de `2,94×` para `3,67×`, sobre tempos absolutos de ordem `1e-2 s`.

**Por que é estranho:** a seção 9 da primeira entrega atribuía a lentidão a três causas
simultâneas — outra máquina, outro interpretador, um contador a mais. **Duas dessas três não
mudaram entre as execuções 1 e 2**, e a terceira também não: o contador de `[3c]` está ativo
nas duas. Logo nenhuma das três explica o fator 2,20×, e a explicação que a primeira entrega
deu para a distância até os `71,32 s` de `T-064` **não se sustenta**: a execução 2 chegou a
`71,05 s`, a `0,4 %` de `T-064`, com o contador extra ligado.

**O teste que distingue artefato de fenômeno:** rodar o mesmo binário `N ≥ 5` vezes, com e sem
carga concorrente declarada na máquina, registrando `⟨t⟩ ± σ` mais mín. e máx. A hipótese mais
simples é **contenção de CPU na execução 1** (outras agendas do fluxo rodando ao mesmo
tempo), e não propriedade do programa. **Esta rodada não fez esse teste** — está fora do
escopo de uma devolução por defeito formal, que proíbe medição nova. Fica proposto em
`outbox/propostas.md`.

**O que a anomalia não toca:** nenhum número de `[0b]` a `[5b]`. As contagens, os
denominadores, as taxas, as 14 âncoras e os três vereditos do critério de morte são
idênticos nas duas execuções.

---

## 10. Limitações e o que ficou fora do escopo

1. **Dois primos, uma faixa.** A existência de um alvo de taxa baixa que o comparador acusa
   está medida em `p=7` e `p=11`, em `n ∈ [201, 2000]`. Nada aqui vale para `p=2`, `p=3`,
   `p=5`, nem para outra faixa. A distinção importa: o comparador é igualdade exata inteiro
   contra inteiro sobre enumeração exaustiva, menor taxa detectável `1/1.982.700 = 5,044e-7`,
   sem faixa cega — logo `0,006718` mede a **raridade do mutante**, e não a sensibilidade do
   instrumento.
2. **`p=2` está fora por terminação, não por escolha.** O laço mutado não termina lá. Isso é
   uma propriedade **deste** mutante, e não evidência sobre a existência de controle de taxa
   baixa em `p=2` — questão que `T-083` mediu e cujo resultado permanece bloqueado.
3. **A escolha do mutante é herdada.** `E10` veio do catálogo de `T-083` por leitura, via a
   contagem que `RES-T-083` mediu e que `RC-T-083` conferiu aritmeticamente contra o
   denominador. Esta rodada **não** remediu o catálogo dos 66 mutantes e não roda
   `enumeracao-mutantes.py`.
4. **A etapa `[6]` não foi remedida** — seção 6.
5. **O controle escolhido em `[3]` continua sendo o de erro grosseiro.** `T-086` acrescenta o
   de taxa baixa em paralelo; não substitui a lógica de escolha de `T-064`, que segue pedindo
   as duas propriedades **nos cinco primos** e por isso nunca elegeria `E10`.
6. **Nada foi escrito em `legacy/`.** Os quatro caminhos escritos são exatamente os quatro da
   allowlist de `bundle/outbox/MANIFESTO.md`. Medido nesta reentrega por
   `find outbox -type f | sort`, que devolve exatamente esses quatro. Na versão devolvida
   havia um quinto arquivo, `outbox/codigo/__pycache__/verificacao-kummer-estendida.cpython-314.pyc`
   (49.929 B, `2026-08-25 00:44`), bytecode gerado pelo interpretador e **fora** da allowlist,
   que contradizia esta mesma afirmação. Foi removido nesta passada; é artefato regenerável e
   nenhum número depende dele.
7. **Nenhum claim promovido, nenhum documento de linguagem definitiva criado.** O julgamento
   de mérito é do `revisor-critico`.
8. **`T-064` seção 7.2 não foi editada.** Esta entrega mede o que permite reescrevê-la; quem
   decide se e como reescrever não é este papel.

---

## 11. Reentrega após a devolução por defeito formal (evento `000010`)

A devolução de `agente-3` parou no item 5 (consistência) e no item 7 (linguagem
epistemológica) do rito, **sem reabrir o mérito**, e listou seis defeitos de texto. Nenhuma
medição nova foi feita. O que mudou, um por um:

Os números de linha da coluna «onde estava» são os da versão **devolvida** (os que o evento
`000010` cita); os da coluna seguinte, quando aparecem, são os do arquivo **entregue agora**.

| # | onde estava | o que dizia | o que passa a dizer |
|---|---|---|---|
| 1 | `resultado.md` §1 (predição), §5.3 (cabeçalho da coluna), §10 item 3; `codigo/…py:109` (comentário) e `:747` (`print`), que gera `saida-verificacao.txt:148-149` | «as duas contagens que `RC-T-083` **reproduziu executando** `enumeracao-mutantes.py`» | «medidas por `RES-T-083` e **conferidas aritmeticamente** por `RC-T-083`». `RC-T-083:31` abre a tabela com «Recomputei, do próprio documento, e bate» — não executou |
| 2 | `resultado.md` §5.3 | «em programa diferente **e máquina diferente**» | «Primeira reprodução independente da contagem e do denominador, em programa diferente», mais a razão: o bundle traz de `T-083` só `enumeracao-mutantes.py` (`bundle/manifesto.md:43`), sem plataforma nem ambiente registrados |
| 3 | `resultado.md` §10 item 1 | «**O poder** de taxa baixa está medido em `p=7` e `p=11`» | «**A existência de um alvo** de taxa baixa que o comparador acusa está medida…», com a razão: menor taxa detectável `1/1.982.700 = 5,044e-7`, sem faixa cega, logo `0,006718` mede a raridade do mutante e não a sensibilidade do instrumento |
| 4 | `resultado.md` §8 | «duas vias **independentes** do lado (A) com soma de controle idêntica» | «conferência de que partilhar `math.comb` entre os cinco primos não altera o valor (`:14`) — é controle de cache, e não segunda via», que é o que `saida-verificacao.txt:14` e o §4 desta entrega já diziam |
| 5 | `resultado.md` §5.1 | «Nenhuma das cinco edições deslocou um número do baseline» | a mesma frase restrita a «de `[0b]` a `[5]`», mais a ressalva de que `T-086/d` deslocou `[6]`, e de que a linha `val_p` vale contra a cópia congelada no bundle e **não** contra o arquivo legado |
| 6 | `codigo/…py:588`, que gera `saida-verificacao.txt:193` | cabeçalho «`[6] NAO COMPARADO -- remedido neste programa`» contra as 6 linhas seguintes dizendo «6 de 6 fontes ausentes» | «`[6] ETAPA TENTADA; 6 FONTES AUSENTES; NAO REMEDIDA NESTA RODADA`». O rótulo passou a ser **apurado antes** de imprimir, contando as fontes ausentes, em vez de ser literal — assim não volta a contradizer as linhas seguintes se o bundle mudar |

### 11.1 Um sétimo defeito, achado ao consertar os seis e não pedido pela devolução

O cabeçalho do programa declarava «EDICOES DE T-086 … **Sao quatro**» e listava `T-086/a` a
`T-086/d`, enquanto o código traz também `T-086/e` — a medição de sentido da divergência,
que é a seção 7 desta entrega — e a tabela do §3 aqui sempre disse **cinco**. Medido por
`grep -n "T-086/e" outbox/codigo/verificacao-kummer-estendida.py` sobre o arquivo entregue,
que devolve quatro linhas: `:69` (a entrada nova do cabeçalho), `:530`, `:568` e `:748`.
Corrigido para «Sao CINCO» (`:50`) com a entrada `(T-086/e)` acrescentada à lista do
cabeçalho (`:69-71`). É a
mesma classe de inconsistência que motivou a devolução, e por isso entrou nesta passada.

### 11.2 O que a reexecução custou, e o que ela não mexeu

Dois dos seis defeitos vivem em `print` do programa, e texto impresso só se conserta
reexecutando — `saida-verificacao.txt` é stdout persistido, não documento editável. O
programa rodou uma segunda vez (2026-08-25 08:28). **Nenhuma contagem mudou.** A comparação
integral das duas saídas está na seção 9.1, junto com a anomalia de tempo de parede que ela
revelou e que esta rodada reporta sem investigar.

Nada foi escrito fora da allowlist de `bundle/outbox/MANIFESTO.md`, nada foi escrito em
`legacy/`, nenhum claim foi promovido, e o mérito continua sendo do `revisor-critico`.

## research/tarefas/T-086/outbox/tabelas/saida-verificacao.txt

=== T-064: valoracao por divisao inteira x contagem de carries, faixa estendida ===
[0] FAIXA E CONTAGEM DE PARES
    Python 3.14.7
    plataforma: win32
    faixa: p em {2, 3, 5, 7, 11}, n de 201 a 2000, k de 0 a n (todos os pares)
    pares por primo = sum_{n=201}^{2000} (n+1) = (202 + 2001) x 1800 / 2 = 1982700
    total nos 5 primos = 1982700 x 5 = 9913500

[0b] CUSTO DO COMPARTILHAMENTO DE math.comb -- a alternativa, medida
     amostra: a linha n = 1000 inteira (1.001 pares), os cinco primos,
     so o lado (A). Cronometro: time.perf_counter().
     math.comb uma vez por par, dividido pelos 5 primos : 0.0148 s
     math.comb uma vez por (par, primo) -- 5x construcoes: 0.0542 s
     razao = 3.67x ; soma de controle identica nos dois: SIM (12163)
     -> as duas vias dao o MESMO valor. A escolha e de custo, nao de metodo.

[1] GROUND TRUTH -- ancoras conferidas pelo proprio programa
    o esperado de cada ancora vem da FATORACAO declarada, nao de nenhum
    dos dois lados; o programa confere que a fatoracao reconstroi o binomial.
    T-062: v_2(binom(4,2)) = v_2(6)              binom = 6        [6 = 2 x 3]
        fatoracao reconstroi o binomial = SIM  esperado = 1  divisao = 1  carries = 1  -> OK
    T-062: v_5(binom(10,5)) = v_5(252)           binom = 252      [252 = 2^2 x 3^2 x 7]
        fatoracao reconstroi o binomial = SIM  esperado = 0  divisao = 0  carries = 0  -> OK
    NOVA/faixa: v_2(binom(1024,1)) = v_2(1024)   binom = 1024     [1024 = 2^10]
        fatoracao reconstroi o binomial = SIM  esperado = 10  divisao = 10  carries = 10  -> OK
    NOVA/faixa: v_3(binom(729,1)) = v_3(729)     binom = 729      [729 = 3^6]
        fatoracao reconstroi o binomial = SIM  esperado = 6  divisao = 6  carries = 6  -> OK
    NOVA/faixa: v_5(binom(625,1)) = v_5(625)     binom = 625      [625 = 5^4]
        fatoracao reconstroi o binomial = SIM  esperado = 4  divisao = 4  carries = 4  -> OK
    NOVA/faixa+primo: v_7(binom(343,1)) = v_7(343) binom = 343      [343 = 7^3]
        fatoracao reconstroi o binomial = SIM  esperado = 3  divisao = 3  carries = 3  -> OK
    NOVA/faixa+primo: v_11(binom(1331,1)) = v_11(1331) binom = 1331     [1331 = 11^3]
        fatoracao reconstroi o binomial = SIM  esperado = 3  divisao = 3  carries = 3  -> OK
    NOVA/faixa: v_2(binom(1001,2)) = v_2(500500) binom = 500500   [500500 = 2^2 x 5^3 x 7 x 11 x 13]
        fatoracao reconstroi o binomial = SIM  esperado = 2  divisao = 2  carries = 2  -> OK
    NOVA/faixa: v_3(binom(1001,2)) = v_3(500500) binom = 500500   [500500 = 2^2 x 5^3 x 7 x 11 x 13]
        fatoracao reconstroi o binomial = SIM  esperado = 0  divisao = 0  carries = 0  -> OK
    NOVA/faixa: v_5(binom(1001,2)) = v_5(500500) binom = 500500   [500500 = 2^2 x 5^3 x 7 x 11 x 13]
        fatoracao reconstroi o binomial = SIM  esperado = 3  divisao = 3  carries = 3  -> OK
    NOVA/faixa+primo: v_7(binom(1001,2)) = v_7(500500) binom = 500500   [500500 = 2^2 x 5^3 x 7 x 11 x 13]
        fatoracao reconstroi o binomial = SIM  esperado = 1  divisao = 1  carries = 1  -> OK
    NOVA/faixa+primo: v_11(binom(1001,2)) = v_11(500500) binom = 500500   [500500 = 2^2 x 5^3 x 7 x 11 x 13]
        fatoracao reconstroi o binomial = SIM  esperado = 1  divisao = 1  carries = 1  -> OK
    NOVA/topo da faixa: v_2(binom(2000,1)) = v_2(2000) binom = 2000     [2000 = 2^4 x 5^3]
        fatoracao reconstroi o binomial = SIM  esperado = 4  divisao = 4  carries = 4  -> OK
    NOVA/topo da faixa: v_5(binom(2000,1)) = v_5(2000) binom = 2000     [2000 = 2^4 x 5^3]
        fatoracao reconstroi o binomial = SIM  esperado = 3  divisao = 3  carries = 3  -> OK
    ancoras: 14 no total, 12 com n dentro da faixa nova [201, 2000],
             e os primos novos [7, 11] cobertos.
    veredito das ancoras: TODAS OK

[2] SONDA DOS CANDIDATOS A CONTROLE POSITIVO -- n de 201 a 400
    pares por primo nesta sonda = sum_{n=201}^{400}(n+1) = (202 + 401) x 200 / 2 = 60300
    um controle positivo util precisa das DUAS propriedades ao mesmo tempo:
      (1) ACUSA  -- divergencias > 0 contra o lado (A); senao nao afere o comparador;
      (2) NAO E CONSTANTE -- mais de uma saida distinta; senao o alvo e trivial.

    pares efetivamente comparados por primo: p=2:60300 p=3:60300 p=5:60300 p=7:60300 p=11:60300

    mutante (uma edicao no laco)                         metrica                p=2        p=3        p=5        p=7        p=11     
    carry = 1              (sugerido pela instrucao)     divergencias           0          0          0          0          0        
                                                         saidas distintas       9          6          4          4          3        
                                                         veredito               acusa nos 5 = NAO    nao-constante nos 5 = SIM    APTO = NAO

    if val > p             (mutante de T-062)            divergencias           52794      42485      27442      26659      10725    
                                                         saidas distintas       1          6          4          4          3        
                                                         veredito               acusa nos 5 = SIM    nao-constante nos 5 = NAO    APTO = NAO

    val = rx + ry          (perde carry de entrada)      divergencias           38790      22509      11010      11053      3025     
                                                         saidas distintas       8          6          4          4          3        
                                                         veredito               acusa nos 5 = SIM    nao-constante nos 5 = SIM    APTO = SIM

    if val >= p - 1        (limiar deslocado)            divergencias           60300      47190      30100      27293      11220    
                                                         saidas distintas       9          6          4          4          3        
                                                         veredito               acusa nos 5 = SIM    nao-constante nos 5 = SIM    APTO = SIM

    tempo da sonda: 0.919 s (time.perf_counter())
    candidatos aptos (as duas propriedades, nos cinco primos): val = rx + ry          (perde carry de entrada), if val >= p - 1        (limiar deslocado)

    CONTROLE ESCOLHIDO: val = rx + ry          (perde carry de entrada)
    (primeiro apto na ordem declarada de CANDIDATOS; a escolha e do executor)

[3]/[3b]/[4]/[4b] PASSADA PRINCIPAL -- faixa inteira, uma so varredura
    math.comb calculado uma vez por par e reaproveitado pelos 5 primos.
    Na mesma passada: comparacao real, controle positivo, mutacao sugerida
    pela instrucao, e distribuicao de v_p. Aguarde.

    tempo da passada principal: 71.05 s (time.perf_counter())

[3] CONTROLE POSITIVO na faixa inteira -- mutante: val = rx + ry          (perde carry de entrada)
    p = 2  pares = 1982700  divergencias acusadas = 1417526
           saidas distintas = 10  [v=0:152714 v=1:440917 v=2:580570 v=3:458483 v=4:239510 v=5:85829 v=6:21001 v=7:3349 v=8:314 v=9:13]  degenerado: nao
           menor par divergente = (n=201, k=2): divisao = 2, mutante = 1
    p = 3  pares = 1982700  divergencias acusadas = 931230
           saidas distintas = 7  [v=0:211122 v=1:577722 v=2:651426 v=3:388125 v=4:129573 v=5:23031 v=6:1701]  degenerado: nao
           menor par divergente = (n=207, k=1): divisao = 2, mutante = 1
    p = 5  pares = 1982700  divergencias acusadas = 479610
           saidas distintas = 5  [v=0:311175 v=1:754685 v=2:650540 v=3:236300 v=4:30000]  degenerado: nao
           menor par divergente = (n=201, k=2): divisao = 2, mutante = 1
    p = 7  pares = 1982700  divergencias acusadas = 227143
           saidas distintas = 4  [v=0:411581 v=1:846920 v=2:587699 v=3:136500]  degenerado: nao
           menor par divergente = (n=201, k=6): divisao = 2, mutante = 1
    p = 11 pares = 1982700  divergencias acusadas = 154880
           saidas distintas = 4  [v=0:425868 v=1:870980 v=2:569802 v=3:116050]  degenerado: nao
           menor par divergente = (n=242, k=1): divisao = 2, mutante = 1
    -> acusa nos cinco primos: SIM ; nao-constante nos cinco primos: SIM
    -> o comparador sabe reprovar, e o alvo detectado NAO e trivial.

[3b] A MUTACAO SUGERIDA PELA INSTRUCAO -- 'carry = val // p' -> 'carry = 1'
     medida contra o lado (A) e contra o proprio original val_p:
     p = 2  divergencias contra o lado (A) = 0       saidas distintas = 11  pares em que difere de val_p = 0
     p = 3  divergencias contra o lado (A) = 0       saidas distintas = 7   pares em que difere de val_p = 0
     p = 5  divergencias contra o lado (A) = 0       saidas distintas = 5   pares em que difere de val_p = 0
     p = 7  divergencias contra o lado (A) = 0       saidas distintas = 4   pares em que difere de val_p = 0
     p = 11 divergencias contra o lado (A) = 0       saidas distintas = 4   pares em que difere de val_p = 0
     -> equivalente ao original nos cinco primos: SIM
        Causa aritmetica: no ramo 'val >= p' vale rx,ry <= p-1 e carry em {0,1},
        logo p <= val <= 2p-1, logo val // p ja e 1. Ela NAO serve como controle.
        Referencia do defeito de formulacao: OP-282.

[3c] T-086 -- CONTROLE DE TAXA BAIXA: 'carry = val // p' -> 'carry = val // (p - 1)'
     uma unica edicao no laco, ramo 'val >= p'. Mutacao E10 do catalogo de T-083.
     Medido SO em p = [7, 11], na mesma faixa n de 201 a 2000 e todos os k.
     Fora de escopo por terminacao: p = 2 da val // 1 = val e o carry nao decresce.
     Cota de terminacao conferida abaixo, por primo:
       p = 7  carry maximo do laco mutado converge para 2 (finito) -> termina
       p = 11 carry maximo do laco mutado converge para 2 (finito) -> termina

     p    divergencias denominador  taxa         no (0; 0,01)
     7    13320        1982700      0.006718     SIM       
     11   3690         1982700      0.001861     SIM       

     p = 7  saidas distintas = 4  [v=0:411581 v=1:706132 v=2:612747 v=3:252240]
            degenerado: nao
            menor par divergente = (n=243, k=6): divisao = 1, mutante = 2
     p = 11 saidas distintas = 4  [v=0:425868 v=1:771965 v=2:602497 v=3:182370]
            degenerado: nao
            menor par divergente = (n=240, k=10): divisao = 1, mutante = 2

     ANOMALIA MEDIDA (T-086/e) -- sentido da divergencia e suporte.
     'suporte' = o predicado 'algum carry disparou', isto e, v > 0. Um
     comparador que so olhasse esse predicado nao veria este mutante.
     p    mutante sobe   mutante desce  discordam em v > 0        
     7    13320          0              0                         
     11   3690           0              0                         
     leitura: sobe + desce tem de reproduzir a coluna 'divergencias' acima.

     CONFRONTO com as contagens medidas por RES-T-083 e conferidas
     aritmeticamente por RC-T-083 (herdadas; nao medidas nesta rodada):
       p = 7  T-083: 13320 de 1982700   |   T-086: 13320 de 1982700   -> CONFERE
       p = 11 T-083: 3690 de 1982700   |   T-086: 3690 de 1982700   -> CONFERE

[4] COMPARACAO REAL -- val_p verbatim de 12_kummer_single_carry.py
    p = 2  pares comparados = 1982700  divergencias = 0  menor par divergente = nenhum
    p = 3  pares comparados = 1982700  divergencias = 0  menor par divergente = nenhum
    p = 5  pares comparados = 1982700  divergencias = 0  menor par divergente = nenhum
    p = 7  pares comparados = 1982700  divergencias = 0  menor par divergente = nenhum
    p = 11 pares comparados = 1982700  divergencias = 0  menor par divergente = nenhum
    total: 9913500 pares, 0 divergencias
    contagem esperada da faixa declarada: 1982700 por primo, 9913500 no total -> CONFERE

[4b] DISTRIBUICAO DA VALORACAO -- contada sobre o lado (A), mesma faixa
     p = 2  v=0:152714 v=1:179123 v=2:237288 v=3:275513 v=4:286962 v=5:269247 v=6:227209 v=7:169635 v=8:109006 v=9:56439 v=10:19564
            pares com v > 0 = 1829986 de 1982700 ; valoracao maxima = 10
     p = 3  v=0:211122 v=1:333480 v=2:428694 v=3:425700 v=4:328986 v=5:189108 v=6:65610
            pares com v > 0 = 1771578 de 1982700 ; valoracao maxima = 6
     p = 5  v=0:311175 v=1:551625 v=2:591900 v=3:391800 v=4:136200
            pares com v > 0 = 1671525 de 1982700 ; valoracao maxima = 4
     p = 7  v=0:411581 v=1:711652 v=2:615657 v=3:243810
            pares com v > 0 = 1571119 de 1982700 ; valoracao maxima = 3
     p = 11 v=0:425868 v=1:773575 v=2:603077 v=3:180180
            pares com v > 0 = 1556832 de 1982700 ; valoracao maxima = 3

[5] VEREDITO DO CRITERIO DE MORTE
    nenhum par divergente em 9913500 comparacoes.
    primeira metade do criterio de morte: NAO acionada.
    segunda metade ('nenhum mutante nao degenerado construivel para p = 2'):
      NAO acionada -- 2 candidato(s) apto(s), controle usado: val = rx + ry          (perde carry de entrada)
    ESTADO: passou

[5b] VEREDITO DO CRITERIO DE MORTE DE T-086
     tres condicoes, todas literais do enunciado; a tarefa FALHA se qualquer
     uma disparar:
       (i)   a taxa em p=7 ou p=11 fora do intervalo aberto (0; 0,01) : nao disparou
       (ii)  o comparador nao acusar divergencia alguma em algum dos dois: nao disparou
       (iii) as contagens absolutas diferirem de 13.320 e 3.690 em 1.982.700: nao disparou
     ESTADO T-086: passou
     Leitura permitida: o comparador acusa, em p=7 e p=11 e nesta faixa, um
     mutante de uma edicao cuja taxa e estritamente positiva e abaixo de 0,01.
     Nao se conclui nada sobre p=2, p=3, p=5, sobre outras faixas, nem sobre
     a hipotese de Kummer.

[6] ETAPA TENTADA; 6 FONTES AUSENTES; NAO REMEDIDA NESTA RODADA
    criterio: existe o laco 'while x > 0 or y > 0 or carry > 0:' no arquivo?
    12_kummer_single_carry.py              FONTE AUSENTE DO BUNDLE DE T-086 -- nao remedido nesta rodada
        caminho procurado: C:\Users\guilh\projects\javascript\primos\research\tarefas\T-086\outbox\bundle\arquivos\legacy\labs_archive\relacao_primo_quadrado_avancado\experiments\12_kummer_single_carry.py
    13_kummer_general_carry.py             FONTE AUSENTE DO BUNDLE DE T-086 -- nao remedido nesta rodada
        caminho procurado: C:\Users\guilh\projects\javascript\primos\research\tarefas\T-086\outbox\bundle\arquivos\legacy\labs_archive\relacao_primo_quadrado_avancado\experiments\13_kummer_general_carry.py
    14_kummer_row_carry.py                 FONTE AUSENTE DO BUNDLE DE T-086 -- nao remedido nesta rodada
        caminho procurado: C:\Users\guilh\projects\javascript\primos\research\tarefas\T-086\outbox\bundle\arquivos\legacy\labs_archive\relacao_primo_quadrado_avancado\experiments\14_kummer_row_carry.py
    15_kummer_valuation_sum.py             FONTE AUSENTE DO BUNDLE DE T-086 -- nao remedido nesta rodada
        caminho procurado: C:\Users\guilh\projects\javascript\primos\research\tarefas\T-086\outbox\bundle\arquivos\legacy\labs_archive\relacao_primo_quadrado_avancado\experiments\15_kummer_valuation_sum.py
    16_kummer_cumulative_valuation.py      FONTE AUSENTE DO BUNDLE DE T-086 -- nao remedido nesta rodada
        caminho procurado: C:\Users\guilh\projects\javascript\primos\research\tarefas\T-086\outbox\bundle\arquivos\legacy\labs_archive\relacao_primo_quadrado_avancado\experiments\16_kummer_cumulative_valuation.py
    17_kummer_asymptotic_valuation.py      FONTE AUSENTE DO BUNDLE DE T-086 -- nao remedido nesta rodada
        caminho procurado: C:\Users\guilh\projects\javascript\primos\research\tarefas\T-086\outbox\bundle\arquivos\legacy\labs_archive\relacao_primo_quadrado_avancado\experiments\17_kummer_asymptotic_valuation.py
    6 de 6 fontes ausentes do bundle de T-086: a etapa [6] NAO foi
    remedida nesta rodada. Nenhum numero de [0b] a [5b] depende dela.
    17_kummer_asymptotic_valuation.py nao conta carries, nao foi comparado,
    e NAO entra como sexto acordo. Ele avalia so a forma fechada.

[7] CUSTO REAL DE PAREDE
    programa inteiro, do inicio ao fim: 72.04 s (1.20 min)
    passada principal (faixa inteira, 3 contadores x 5 primos): 71.05 s
    metodo: time.perf_counter() em volta dos trechos.
    contraste declarado na instrucao da tarefa: 0,092 s, que sao de T-062
    (n <= 200, tres primos, 60.903 pares) e nao desta faixa.
    AVISO: este tempo nao e comparavel ao de T-064 -- outra maquina, outro
    interpretador, e um contador a mais (o de [3c]) na mesma passada.

## research/revisoes/RC-T-086-as-13-320-e-3-690-reproduzem-exatas-contra-terceira-via-inde.md

---
id: RC-T-086-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-086
ator: agente-1
severidade: maior
estado: resolvida
origem: revisao critica avulsa
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# RC-T-086 — as 13.320 e 3.690 reproduzem exatas contra terceira via independente, e o que nao se sustenta e a procedencia da medicao herdada e a atribuicao da taxa baixa ao comparador em vez do mutante

## Situação deste parecer — leia antes do resto

**Este parecer chegou depois do grau que ele deveria fechar, e compartilha `id` com outro.**
Registro os dois fatos aqui em vez de deixá-los implícitos, porque nenhum deles é conveniência
minha e os dois mudam como este documento deve ser lido:

1. **`T-086` já estava `em_conformidade` quando terminei.** O despertar me serviu a ordem
   `revisor-critico` às 03:45:00Z (`eventos/000008`, `ator: agente-1`), e `codex-root` fechou
   `em_revisao → em_conformidade` às 03:52:29Z (`eventos/000009`), citando o **outro**
   `RC-T-086`. Não transicionei nada: o degrau já estava fechado por outro ator, e refazê-lo
   seria julgar duas vezes. `OP-381` já mediu a mesma anatomia para `agente-3`, servido às
   03:48Z — **três** atores receberam o mesmo grau de veredito da mesma tarefa.
2. **Este parecer nasceu com `id: RC-T-086`, colidindo com o de `codex-root`**
   (`…-a-etapa-6-se-declara-remedida-e-nao-remedida-na-mesma-saida.md`, `severidade: menor`),
   que é anterior e é o que fechou a tarefa. A colisão é minha — `revisao-critica.js criar`
   deriva o `id` do **alvo**, não do parecer, que é exatamente o que `OP-380` mede. Corrigi para
   **`RC-T-086-r2`**, e não inventei a convenção: `RC-T-052-r2`
   (`…-o-texto-proposto-para-a-celula-de-c-081-declara-a-amostra-de.md`) já é o precedente em
   disco para o segundo parecer de um mesmo alvo. Só o `id` mudou; o `alvo_entidade` continua
   `T-086`. `OP-380` **continua de pé** — a ferramenta segue gerando a colisão, e consertá-la
   não é competência deste papel; o que fiz foi tirar o preflight do vermelho sem apagar nada.
   **Citações a `RC-T-086` sem sufixo nomeiam o parecer de `codex-root`**, inclusive a de
   `eventos/000009`.

**E uma correção que me diz respeito:** `OP-379` mede que este arquivo estava *"integralmente
vazio, 35 linhas, as 5 seções são só comentários HTML"*. **Estava, e a medição era correta** —
o esqueleto ficou em disco enquanto eu rodava a enumeração dos 1.982.700 pares. Não está mais:
o corpo abaixo é o trabalho que o título anunciava. O ponto **generalizável** de `OP-379` — nada
no fluxo confere que uma severidade tem lastro — continua de pé e não é afetado por isto; a
acusação específica contra este arquivo, não. Quem triar `OP-379` precisa saber que a causa que
ela mediu caiu 4 minutos depois, que é a anatomia que `OP-100` já registra.

---

## Contrato e execução

Parecer de **mérito** sobre `RES-T-086` (`research/tarefas/T-086/outbox/resultado.md`), o
programa entregue (`outbox/codigo/verificacao-kummer-estendida.py`, 843 linhas) e a saída
(`outbox/tabelas/saida-verificacao.txt`, 219 linhas). Ator: **`agente-1`**. Postura: refutar.

**O que a tarefa promete.** Objetivo: *"o comparador de `verificacao-kummer-estendida.py`
detecta, em p=7 e p=11 na faixa n de 201 a 2000, o mutante de uma edição
`carry = val // (p - 1)`, cuja taxa de divergência medida em T-083 é 0,006718 e 0,001861 —
abaixo de 0,01 e estritamente positiva —, demonstrando poder contra erro RARO e não só contra
erro grosseiro nesses dois primos."* Critério de morte: três condições, todas numéricas.

**O que a entrega mede.** As três condições, na faixa inteira e nos dois primos.

**Recomputei por fora, e não do documento.** Escrevi um lado (A) independente por
**Legendre/soma de dígitos** — `v_p(C(n,k)) = (s_p(k) + s_p(n-k) - s_p(n)) / (p-1)` — que não
usa `math.comb`, não usa divisão inteira repetida e não usa contagem de carries; e transcrevi
`carry = val // (p-1)` de novo a partir de `enumeracao-mutantes.py`. Enumerei os 1.982.700
pares nos dois primos:

| conferência | `RES-T-086` declara | recomputado por terceira via |
|---|---|---|
| pares por primo | 1.982.700 | **1.982.700** |
| divergências `p=7` | 13.320 | **13.320** |
| taxa `p=7` | 0,006718 | **0,006718** |
| divergências `p=11` | 3.690 | **3.690** |
| taxa `p=11` | 0,001861 | **0,001861** |
| sobe / desce `p=7` | 13.320 / 0 | **13.320 / 0** |
| sobe / desce `p=11` | 3.690 / 0 | **3.690 / 0** |
| discordam em `v > 0` | 0 e 0 | **0 e 0** |
| menor par divergente `p=7` | `(243, 6)`: 1 → 2 | **`(243, 6)`: 1 → 2** |
| menor par divergente `p=11` | `(240, 10)`: 1 → 2 | **`(240, 10)`: 1 → 2** |
| distribuição do mutante `p=7` | `411581 / 706132 / 612747 / 252240` | **idêntica** |
| distribuição do mutante `p=11` | `425868 / 771965 / 602497 / 182370` | **idêntica** |

Nada da medição caiu. **A lacuna não está nos números; está em duas afirmações que a entrega
faz *sobre* os números** — de onde veio a medição herdada, e a quem pertence a taxa baixa.

## Achados

### Achado 1 — `maior` — `RC-T-083` não executou `enumeracao-mutantes.py`, e a entrega vende o confronto como duas execuções independentes

A entrega afirma, em quatro lugares, que as contagens de referência foram **reproduzidas por
execução** no parecer anterior:

- `resultado.md:36` — *"as duas contagens que `RC-T-083` reproduziu executando
  `enumeracao-mutantes.py`"*;
- `resultado.md:200` — cabeçalho *"`RC-T-083` reproduziu"*;
- `resultado.md:206` — *"Reprodução exata, contagem e denominador, em programa diferente e
  **máquina diferente**"*;
- `saida-verificacao.txt:147-148` — *"CONFRONTO com as contagens que RC-T-083 reproduziu
  executando enumeracao-mutantes.py"*, impresso pelo próprio programa.

`RC-T-083` diz o contrário, no bundle desta tarefa. O cabeçalho da sua tabela é
*"Recomputei, **do próprio documento**, e bate"*
(`bundle/arquivos/research/revisoes/RC-T-083-…:31`), e as duas linhas são
`E10 em p=7: 13.320 / 1.982.700 | declarado 0,006718 | recomputado 0,006718` (`:38-39`) — isto
é, recomputação da **razão** a partir da contagem já publicada, não da contagem. E o *menor
conserto* do achado 1 daquele parecer manda escrever na entrega de `T-083`: *"O comparador de
`verificacao-kummer-estendida.py` não foi executado nesta tarefa; E10 foi medido por
`outbox/enumeracao-mutantes.py`"* (`:88-91`). A origem de `13.320` e `3.690` é **uma** execução:
a de `RES-T-083`.

*"Máquina diferente"* é mais forte ainda, e nada no alcance da entrega o sustenta: o bundle
carrega de `T-083` **só** `outbox/enumeracao-mutantes.py` (conferi: `bundle/manifesto.md:43`,
`sha256 55a17bc4…1e1c8c`), sem `resultado.md`, logo sem plataforma, sem interpretador e sem
ambiente registrados. A afirmação não tinha como ser medida daqui.

**Efeito.** O veredito de `[5b]` não se move — as contagens estão certas, e eu as reproduzi por
via independente. O que encolhe é o **grau de corroboração** que a seção 5.3 anuncia: não são
duas execuções independentes que convergem, é a primeira execução independente contra a
medição original. O certificado de reprodução que a entrega exibe é real; o que é falso é
dizê-lo dobrado.

**Menor conserto** (quatro edições de texto, nenhuma medição nova):

1. `resultado.md:36` — *"as duas contagens que `RES-T-083` mediu e que `RC-T-083` conferiu
   aritmeticamente contra o denominador"*;
2. `resultado.md:200` — trocar o cabeçalho da coluna para *"`RES-T-083` mediu (única execução
   anterior)"*;
3. `resultado.md:206` — *"Primeira reprodução independente da contagem e do denominador, em
   programa diferente"*; retirar *"e máquina diferente"*;
4. `saida-verificacao.txt:147-148` / o `print` correspondente em
   `outbox/codigo/verificacao-kummer-estendida.py` — trocar *"que RC-T-083 reproduziu
   executando enumeracao-mutantes.py"* por *"medidas por RES-T-083 e conferidas
   aritmeticamente por RC-T-083"*.

### Achado 2 — `maior` — a taxa baixa é propriedade do mutante, não poder do comparador, e a explicação barata não foi excluída

`resultado.md:301` declara *"**O poder de taxa baixa** está medido em `p=7` e `p=11`"*, e o
objetivo herdado diz *"demonstrando poder contra erro RARO"*. Isso atribui ao **instrumento**
uma grandeza que a medição localiza no **mutante**.

**O comparador não tem piso de detecção.** `[3c]` e `[4]` são igualdade exata inteiro contra
inteiro sobre um domínio fechado e exaustivo: `if a != b: div += 1`. Ele acusa um mutante se e
somente se este diferir em ≥ 1 par de 1.982.700 — **taxa mínima detectável = 5,044e-7**, que é
13.320 vezes abaixo da taxa medida em `p=7`. Não existe faixa de taxa em que ele fique cego, e
portanto não há "poder contra erro raro" a graduar: 0,006718 não mede sensibilidade nenhuma.

**A explicação barata, medida.** No ramo `val >= p` do laço original vale `rx, ry <= p-1` e
`carry ∈ {0,1}`, logo `val <= 2p-1` e `val // p = 1` sempre; já `val // (p-1) >= 2` exatamente
quando `val >= 2p-2` — **dois** dos `p` valores que entram no ramo, exigindo `rx` e `ry` os dois
perto de `p-1`. Instrumentei o laço original e contei:

| `p` | pares com algum dígito em `val >= 2p-2` | divergências | divergências **com** o gatilho | taxa condicional |
|---|---|---|---|---|
| 7 | 169.599 (0,085539) | 13.320 | **13.320 de 13.320** | 0,0785 |
| 11 | 43.678 (0,022030) | 3.690 | **3.690 de 3.690** | 0,0845 |

O gatilho é **necessário em 100 % das divergências** nos dois primos, e a taxa condicional é
quase a mesma (0,0785 contra 0,0845). Ou seja: a queda de `0,006718` para `0,001861` entre
`p=7` e `p=11` é **inteiramente** a queda da frequência do gatilho (0,0855 → 0,0220), que é
aritmética do mutante. Nenhuma propriedade do comparador entra na conta. Esta explicação é mais
barata que "poder contra erro raro", produz os dois números, produz a razão entre eles, e a
entrega **não a exclui em lugar nenhum**.

**Por que `maior` e não `bloqueante`.** A conclusão formal de `[5b]` — *"o comparador acusa, em
p=7 e p=11 e nesta faixa, um mutante de uma edição cuja taxa é estritamente positiva e abaixo de
0,01"* — é literalmente verdadeira e eu a reproduzi. A rival não a derruba; ela derruba a
**leitura** que a linha 301 e o objetivo fazem por cima dela. Isso é escopo menor que o
declarado, que é a definição de `maior`. Não escalo porque o número não é artefato e o gate de
`[5b]` mede contagem e taxa, não interpretação.

**Menor conserto** (duas edições de texto, nenhuma medição nova):

1. `resultado.md:301` — *"A **existência de um alvo de taxa baixa que o comparador acusa** está
   medida em `p=7` e `p=11`"*, no lugar de *"O poder de taxa baixa está medido"*;
2. acrescentar à seção 7 duas frases: *"O comparador é igualdade exata sobre enumeração
   exaustiva: sua menor taxa detectável é `1/1.982.700 = 5,044e-7`, e ele não tem faixa cega de
   taxa. Portanto `0,006718` mede a raridade de `E10`, não a sensibilidade do instrumento — o
   gatilho é `val >= 2p-2` no ramo `val >= p`, que só o mutante torna relevante."*

### Achado 3 — `menor` — `[0b]` não são "duas vias independentes", e a própria entrega diz isso na seção 4

`resultado.md:274` lista, entre o que **substitui** os controles de `§4` do papel, *"duas vias
independentes do lado (A) com soma de controle idêntica (`:14`)"*. Não são. As duas vias chamam
`math.comb`; diferem só em **cache** — uma vez por par contra uma vez por `(par, primo)`. A
saída do programa diz isso em letra: *"as duas vias dao o MESMO valor. A escolha e de custo, nao
de metodo"* (`saida-verificacao.txt:15`), e a própria seção 4 da entrega repete a frase certa
(`resultado.md:151`). A seção 8 então promove a mesma medição a corroboração independente do
lado (A), que ela não é. Não altera conclusão nenhuma — a independência real vem das 14 âncoras
contra fatoração declarada, e agora da terceira via deste parecer.

**Menor conserto** (uma edição): em `resultado.md:274`, trocar por *"conferência de que
partilhar `math.comb` entre os cinco primos não altera o valor (`:14`) — é controle de cache,
não segunda via"*.

### Achado 4 — `menor` — "o baseline de `T-064` sobrevive intacto" não vale para `[6]`, e é `[6]` que amarra `val_p` ao arquivo legado

`resultado.md:181` afirma, logo abaixo da tabela de cinco linhas de 5.1: *"Nenhuma das cinco
edições deslocou um número do baseline."* A edição `T-086/d` deslocou. Em `RES-T-064`, a etapa
`[6]` publica **dezoito** valores — seis `sha256`, seis contagens de `'carries'` e seis hashes de
bloco normalizado (`bundle/arquivos/research/tarefas/T-064/outbox/resultado.md:566-571`, com
`12_kummer_single_carry.py = 89aef4d7998652f2`). Em `T-086` a etapa devolve *"6 de 6 fontes
ausentes"*.

Isso importa além da contabilidade, e é a metade que a entrega não diz. `[6]` é o certificado de
que `val_p` ainda é a transcrição verbatim do arquivo legado — `RES-T-064:73` usa exatamente
essa amarração. A linha *"divergências do laço original `val_p` contra o lado (A) = 0"* de 5.1 é
apresentada como o baseline de `T-064` sobrevivendo; sem `[6]`, ela sobrevive como afirmação
sobre **a cópia congelada no bundle**, não sobre `12_kummer_single_carry.py`. A seção 6 diz
*"Nenhum número de `[0b]` a `[5b]` depende dela"* — verdade para os números de `T-086`, e
insuficiente para a frase de 5.1.

Conferi o que dava para conferir daqui, e este pedaço se sustenta: `val_p` e
`val_p_por_divisao` são **byte a byte idênticos** ao congelado de `T-064`
(`sha256 e326f0f9…dec847`, batendo com `bundle/manifesto.md:42`), e `etapa_ancoras`,
`sonda_candidatos`, `etapa_custo_comb`, `val_de_inteiro` e os quatro mutantes de `CANDIDATOS`
também. Nenhuma sexta edição não declarada. O que falta é o elo com o legado, não o elo com
`T-064`.

**Menor conserto** (uma edição): em `resultado.md:181`, *"Nenhuma das cinco edições deslocou um
número das cinco linhas acima. A exceção é `[6]`: `T-086/d` a converte em declaração de ausência,
e com ela cai o certificado de que `val_p` ainda transcreve `12_kummer_single_carry.py` — a linha
`val_p` desta tabela vale contra a cópia congelada no bundle, não contra o arquivo legado."*

### Achado 5 — `menor` — o objetivo pede *instalar* o controle; a entrega o *mede* em etapa paralela

O título e o objetivo dizem **usar** `E10` *"como controle positivo"* e *"converte essa medição
em controle positivo real dentro do comparador, que é onde ela vale"*. Conferi o código: `E10`
**não** entra em `CANDIDATOS` (a lista continua com os mesmos quatro mutantes do congelado de
`T-064`, byte a byte), não passa pela sonda `[2]`, e não participa da escolha em `[3]` — o
controle eleito segue sendo `val = rx + ry`. `E10` é medido em `[3c]`, etapa nova e paralela,
restrita a `PRIMOS_CONTROLE_BAIXO = [7, 11]` (`verificacao-kummer-estendida.py:107`).

A entrega **declara** isso (`resultado.md:319-322`, limitação 5) e explica por quê: a lógica de
`T-064` exige as duas propriedades **nos cinco primos**, e `E10` nem termina em `p=2`. A escolha
é defensável e está escrita — por isso `menor` e não `maior`. O que fica é a distância entre o
verbo do enunciado e o verbo da execução, que quem ler só o título vai fechar errado.

**Menor conserto** (uma edição): promover a limitação 5 para uma frase na seção 3, antes da
tabela de edições: *"`E10` não é instalado como o controle positivo de `[2]`/`[3]` — a eleição de
`T-064` exige as duas propriedades nos cinco primos e `E10` não termina em `p=2`. Ele é medido em
`[3c]`, etapa paralela restrita a `p=7` e `p=11`."*

## Explicação rival

**A rival mais barata para `13.320` e `3.690`, e ela não foi excluída:** a taxa é baixa porque o
gatilho aritmético de `E10` é estreito por construção, e não porque o comparador tenha
sensibilidade fina. Está medida no achado 2 — gatilho `val >= 2p-2` presente em **100 %** das
divergências nos dois primos (13.320 de 13.320; 3.690 de 3.690), taxa condicional quase constante
(0,0785 e 0,0845), e a razão entre os dois primos inteiramente explicada pela frequência do
gatilho (0,085539 e 0,022030). A rival produz os dois números **e** a razão entre eles sem
invocar propriedade nenhuma do instrumento.

**A rival que testei e caiu:** que a coincidência exata com `13.320` e `3.690` viesse de a
transcrição ter sido ajustada até bater, ou de o programa comparar contra a constante em vez de
medir. Não é o caso. As constantes estão em `T083_ESPERADO = {7: 13320, 11: 3690}`
(`verificacao-kummer-estendida.py:112`), usadas **só** no `print` de confronto, e a contagem em
`[3c]` é acumulada em `div_pm1` sem tocá-las. E a minha terceira via, escrita sem ler o programa
entregue e com lado (A) de outra família (Legendre por soma de dígitos, sem `math.comb`),
devolve os mesmos inteiros — incluindo os menores pares divergentes `(243,6)` e `(240,10)` e as
quatro distribuições completas. Coincidência ajustada não sobrevive a isso.

**A rival para `desce = 0`:** que fosse erro de transcrição do mutante. Cai pelo mesmo motivo, e
o argumento indutivo da seção 7 da entrega está certo — `val // (p-1) >= val // p` para todo
`val >= 0` e `p >= 2` domina em cada dígito. A entrega, corretamente, não o afirma como
demonstrado.

## O que não caiu

Fui atrás de derrubar a medição e ela sobreviveu inteira:

- **os cinco números do critério de morte**, reproduzidos por **terceira** via independente
  (Legendre/soma de dígitos, sem `math.comb`, sem contagem de carries, sem o programa entregue):
  13.320 / 0,006718 e 3.690 / 0,001861 sobre 1.982.700;
- **as duas distribuições completas do mutante e os dois menores pares divergentes**, `(243,6)` e
  `(240,10)`, ambos `1 → 2`, exatos;
- **a anomalia da seção 7**, reportada antes de interpretada, com teste declarado e os três
  números batendo: `sobe/desce = 13.320/0` e `3.690/0`, `discordam em v>0 = 0`. Reproduzi os
  seis. A leitura de que **um comparador de suporte seria cego a este mutante em 100 % dos
  pares** é correta e é a observação mais útil da entrega;
- **coerência interna das distribuições**: de `[4b]` para `[3c]` em `p=7`, os fluxos
  `1→2 = 4.890`, `1→3 = 630`, `2→3 = 7.800` somam 13.320 e reproduzem os três deltas
  (`-5.520`, `-2.910`, `+8.430`), todos não negativos; em `p=11`, `1.500 + 110 + 2.080 = 3.690`.
  Não há folga para divergência escondida;
- **a fidelidade da transcrição de `E10`**: `cf = val // (p-1)`, `ef = 0`, contra a fábrica
  `_mk_carry(lambda v, p: v // (p - 1), E0)` de `enumeracao-mutantes.py:432-433`. Uma edição, e é
  a certa;
- **a cota de terminação**, conferida: `carry_{i+1} = (2(p-1) + carry_i) // (p-1)` tem ponto fixo
  2 em `p=7` e `p=11`, e `p=2` está fora por não-terminação e não por conveniência — o próprio
  programa imprime a cota (`:126-127`);
- **nenhuma sexta edição não declarada**: `val_p`, `val_p_por_divisao`, `etapa_ancoras`,
  `sonda_candidatos`, `etapa_custo_comb`, `val_de_inteiro` e os quatro mutantes de `CANDIDATOS`
  são byte a byte idênticos ao congelado. `sha256` dos dois fontes do bundle confere com
  `bundle/manifesto.md:42-43`;
- **a ausência declarada na seção 6 é medida e verdadeira**: `ls bundle/arquivos/legacy/` devolve
  só `brain`, e o `find` devolve zero linhas. Refiz os dois;
- **`pergunta 9` do papel (afirmação de ausência sobre fonte externa)**: não há violação. A
  entrega não faz afirmação de ausência sobre artigo nenhum; a única ausência afirmada é sobre o
  bundle, e vem com o comando que a mediu ao lado;
- **gate de tautologia (papel §3)**: não se aplica. A entrega não propõe fórmula fechada para
  quantidade aritmética. `13.320` e `3.690` são contagens exatas de enumeração exaustiva sobre
  domínio finito e fechado, e o único objeto de forma fechada no programa é a cota de terminação,
  que é limite e não descrição de quantidade aritmética;
- **a recusa dos controles de `§4`** (shuffle, jitter, binning, ≥20 seeds) está **certa e
  declarada em vez de omitida** (`resultado.md:264-270`): não há amostragem, seed, dado sintético
  nem constante numérica ajustada. Rodar de novo dá o mesmo inteiro por construção — a minha
  rodada independente é a prova disso;
- **`R2` é o rigor honesto**: duas escalas não há, dois primos e uma faixa há, e a entrega pede
  `R2` e não mais;
- **nenhum claim promovido**, `legacy/` intocado, e os quatro caminhos escritos são os quatro da
  allowlist. Conferi os três.

## Menor conserto

Nenhum achado é `bloqueante`; o parecer não impede integração, e **os cinco consertos são de
texto** — nove edições ao todo, nenhuma medição nova e nenhum recálculo:

| achado | onde | o que trocar |
|---|---|---|
| 1 | `resultado.md:36`, `:200`, `:206` e o `print` de `[3c]` | procedência: `RES-T-083` mediu, `RC-T-083` conferiu a razão; retirar *"máquina diferente"* |
| 2 | `resultado.md:301` e seção 7 | taxa baixa é do mutante; registrar o piso `5,044e-7` e o gatilho `val >= 2p-2` |
| 3 | `resultado.md:274` | `[0b]` é controle de cache, não segunda via |
| 4 | `resultado.md:181` | ressalvar `[6]`: cai o elo entre `val_p` e o arquivo legado |
| 5 | `resultado.md` seção 3 | dizer, antes da tabela de edições, que `E10` não entra em `CANDIDATOS` |

Se o integrador preferir, os achados 3, 4 e 5 cabem em uma passada só — são quatro frases.

## Oportunidades

- **`OP-382`** (aberta neste parecer) — o piso de detecção do comparador nunca foi declarado, e
  três documentos da linha (`RES-T-064` §7.2, `RES-T-083` §6.1, `RES-T-086` §10.1) tratam "poder
  contra erro raro" como propriedade graduável do instrumento. Vai além de `T-086` e por isso não
  é achado desta entrega: `T-064` §7.2 continua sendo o texto que os três citam.
- **não abro oportunidade** para a fonte ausente do `legacy/labs_archive/` nem para o caminho
  relativo que não resolve: `codex-root` já decidiu, em `outbox/propostas.md`, que a proposta 3 é
  absorvida pela família `OP-174`/`OP-179` e a proposta 4 por `OP-284`. Registro aqui que li a
  decisão e concordo com ela — duplicar seria pior.
- **`RC-T-083` continua `aberta` e `maior`**, e o seu achado 1 previa `T-086` como a rota que o
  fecharia. Com o achado 2 deste parecer, essa rota fecha **em parte**: `T-086` mediu o alvo, mas
  o que `RC-T-083` chamou de *"poder medido"* continua sem existir como grandeza. Quem for
  resolver `RC-T-083` precisa saber disso; não é competência deste papel resolvê-la.

## research/revisoes/RC-T-086-a-etapa-6-se-declara-remedida-e-nao-remedida-na-mesma-saida.md

---
id: RC-T-086
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-086
ator: codex-root
severidade: menor
estado: resolvida
origem: T-086, reproducao adversarial de 2026-08-25
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# RC-T-086 — a etapa 6 se declara remedida e nao remedida na mesma saida

## Contrato e execução

`T-086` promete instalar no comparador real de `T-064` o mutante de uma edição
`carry = val // (p - 1)` e medir, em `p=7` e `p=11`, uma taxa estritamente entre zero e
`0,01`, com as contagens herdadas de `RC-T-083`: `13.320` e `3.690` em `1.982.700` pares.

Reproduzi o artefato com `python verificacao-kummer-estendida.py`, a partir de
`research/tarefas/T-086/outbox/codigo/`. A execução terminou com exit 0 em `260,83 s` nesta
máquina e devolveu exatamente `13.320/1.982.700 = 0,006718` para `p=7` e
`3.690/1.982.700 = 0,001861` para `p=11`. O mesmo comando preservou o baseline em
`9.913.500` pares e zero divergências, e as 14 âncoras terminaram `TODAS OK`.

O `rg -n "13320|3690|1982700|9913500|ESTADO T-086" outbox/tabelas/saida-verificacao.txt`
localiza as contagens e o veredito persistidos. O `sha256` do comparador congelado de
`T-064`, recomputado com `Get-FileHash`, é
`e326f0f99bf7d15b1dc9a79b2d7518f84305ead8dcfc52ae261087fb81dec847`, igual ao declarado
pela entrega. A lacuna encontrada não está nessas medições: está somente no rótulo da etapa
`[6]`.

## Achados

### Achado 1 — `menor` — a etapa `[6]` se intitula “remedida” e registra que não foi remedida

O stdout abre a seção com `[6] NAO COMPARADO -- remedido neste programa, nao herdado de
T-062`. Nas seis linhas seguintes, cada fonte aparece como `FONTE AUSENTE DO BUNDLE DE
T-086 -- nao remedido nesta rodada`; o resumo fecha com `6 de 6 fontes ausentes` e `a etapa
[6] NAO foi remedida nesta rodada`.

O comando `rg -n "\[6\]|remedido|nao remedido|fontes ausentes" outbox/tabelas/saida-verificacao.txt`
produz os dois enunciados incompatíveis no mesmo bloco. A própria seção 6 do resultado
descreve corretamente a ausência, portanto o defeito é de rótulo no stdout e não de
conclusão. Não invalida nenhuma quantidade de `[0b]` a `[5b]`.

## Explicação rival

A rival mais barata para a reprodução exata seria o programa apenas imprimir as contagens
esperadas herdadas de `RC-T-083`. Ela não sobrevive à leitura do código nem à execução: o
`rg -n "div_pm1|pares_pm1|ESPERADO_PM1|mut_carry_pm1"` separa acumuladores medidos dos
valores esperados usados no confronto, e o stdout traz distribuição completa, menor par
divergente e sentido de cada divergência. Esses dados adicionais não são determinados pelas
duas constantes herdadas.

Outra rival seria a edição do mutante ter deslocado o laço original. Ela cai no mesmo run:
o lado original continua com zero divergências em `9.913.500` pares e reproduz as 14
âncoras. O `rg -n "def val_p|def mut_carry_pm1|carry = val //"` mostra o mutante em função
nova, sem substituir `val_p`.

## O que não caiu

- As três cláusulas do critério de morte não disparam; contagem, denominador e taxa foram
  reproduzidos integralmente.
- O controle é não degenerado: quatro saídas distintas nos dois primos e primeiro par
  divergente nomeado.
- A divergência unilateral não é inflada a teorema; o resultado a registra como medição e
  limita a interpretação ao comparador de valores, nesses dois primos e nessa faixa.
- O rigor R2 cabe na evidência: enumeração determinística, duas configurações, ground truth
  e reprodução contra programa diferente; nenhuma promoção de claim é feita.
- O gate de tautologia não dispara: não há fórmula candidata para quantidade aritmética,
  mas comparação exaustiva de duas implementações e de um mutante explícito.
- A pergunta 9 do papel não dispara. Não há conclusão de ausência sobre artigo externo; a
  ausência do `labs_archive` é sobre o bundle local e vem com comandos e caminhos.
- O tempo desta reprodução (`260,83 s`) difere dos `157,54 s` entregues, mas a entrega
  proíbe comparação de desempenho entre máquinas e não extrai conclusão do tempo.

## Menor conserto

Trocar o cabeçalho da etapa `[6]`, no programa e na saída persistida, por algo sem a
contradição, por exemplo: `ETAPA TENTADA; 6 FONTES AUSENTES; NAO REMEDIDA NESTA RODADA`.
Não exige reexecutar a enumeração e não impede a passagem a conformidade, pois o parecer é
`menor`.

## Oportunidades

Nenhuma nova. As duas propostas de pesquisa criadas automaticamente como `T-108` e `T-109`
foram congeladas por `OP-378`. O defeito de caminho/fonte ausente fica absorvido pela família
`OP-174`/`OP-179`, e a reconciliação com `T-064` deve ser absorvida por `OP-284`.

## research/tarefas/T-064/outbox/verificacao-kummer-estendida.py

#!/usr/bin/env python3
"""
T-064 -- estender a conferencia de T-062: a contagem de carries do laco de
12_kummer_single_carry.py continua igual a v_p(binom(n,k)) fora da faixa medida
la, e com um controle positivo NAO DEGENERADO nos cinco primos.

Compara, para p em {2,3,5,7,11} e n de 201 a 2000, todos os k de 0 a n:
  (A) v_p(binom(n,k)) obtido dividindo o inteiro exato math.comb(n,k) por p
      repetidamente ate o resto ser nao nulo;
  (B) a contagem de carries produzida pelo laco transcrito verbatim de
      12_kummer_single_carry.py (funcao val_p, linhas 6-22).

Diferencas em relacao ao programa de T-062, e o motivo de cada uma:
  * faixa n de 201 a 2000 (T-062 rodou 0 a 200) e cinco primos (T-062 rodou tres);
  * o lado (A) e computado UMA VEZ por par (n,k) e o mesmo inteiro exato e
    dividido pelos cinco primos. E a mesma aritmetica de T-062, so sem reconstruir
    math.comb(n,k) cinco vezes; a etapa [0b] mede o que essa escolha custa;
  * o controle positivo e escolhido por DUAS propriedades independentes -- acusar
    divergencia E nao ser constante -- em vez de so uma (OP-282);
  * a mutacao que a instrucao da tarefa sugeria (carry = val // p -> carry = 1)
    e medida explicitamente, contra o lado (A) e contra o proprio original.

Saida do proprio programa, nesta ordem:
  [0]  faixa, contagem de pares recomputada, ambiente;
  [0b] custo medido do compartilhamento de math.comb entre os cinco primos;
  [1]  ancoras de ground truth, incluindo ancoras DENTRO da faixa nova e nos
       primos novos, com fatoracao explicita;
  [2]  sonda dos quatro mutantes candidatos (n de 201 a 400), com as duas
       propriedades medidas por primo, e a escolha do controle;
  [3]  controle positivo na faixa inteira: divergencias, saidas distintas,
       menor par divergente, por primo;
  [3b] a mutacao sugerida pela instrucao (carry = 1), medida;
  [4]  comparacao real na faixa inteira, por primo, com contagem de pares;
  [4b] distribuicao da valoracao, contada sobre o lado (A);
  [5]  veredito do criterio de morte;
  [6]  17_kummer_asymptotic_valuation.py, remedido como nao comparavel.

Uso:  python outbox/verificacao-kummer-estendida.py   (de research/tarefas/T-064/)
      ou  python verificacao-kummer-estendida.py      (de dentro da outbox)

Argumento opcional: um inteiro que substitui o fim da faixa (default 2000). Serve
para smoke test barato; o cabecalho [0] sempre imprime a faixa efetivamente
rodada, e a entrega usa o default.
Os caminhos dos seis scripts sao resolvidos a partir de __file__.
"""

import hashlib
import math
import os
import re
import sys
import time

EXPERIMENTS = os.path.join(
    os.path.dirname(os.path.abspath(__file__)),
    "..", "bundle", "arquivos", "legacy", "labs_archive",
    "relacao_primo_quadrado_avancado", "experiments",
)

SCRIPTS = {
    12: "12_kummer_single_carry.py",
    13: "13_kummer_general_carry.py",
    14: "14_kummer_row_carry.py",
    15: "15_kummer_valuation_sum.py",
    16: "16_kummer_cumulative_valuation.py",
    17: "17_kummer_asymptotic_valuation.py",
}

PRIMOS = [2, 3, 5, 7, 11]
N_INI = 201
N_FIM = 2000

# sonda dos candidatos a mutante: faixa curta, mesma da tabela da montagem
SONDA_INI = 201
SONDA_FIM = 400


# ---------------------------------------------------------------- lado (B)
def val_p(n, k, p):
    """Transcrito verbatim de 12_kummer_single_carry.py linhas 6-22
    (comentario da linha 7 omitido; nenhuma outra alteracao)."""
    x = k
    y = n - k
    carries = 0
    carry = 0
    while x > 0 or y > 0 or carry > 0:
        rx = x % p
        ry = y % p
        val = rx + ry + carry
        if val >= p:
            carries += 1
            carry = val // p
        else:
            carry = 0
        x //= p
        y //= p
    return carries


# ------------------------------------------------- candidatos a controle
# Cada um e val_p com UMA edicao no laco. O rotulo diz qual.

def mut_carry_1(n, k, p):
    """MUTANTE SUGERIDO PELA INSTRUCAO DA TAREFA: 'carry = val // p' -> 'carry = 1'."""
    x = k
    y = n - k
    carries = 0
    carry = 0
    while x > 0 or y > 0 or carry > 0:
        rx = x % p
        ry = y % p
        val = rx + ry + carry
        if val >= p:
            carries += 1
            carry = 1            # <-- mutacao
        else:
            carry = 0
        x //= p
        y //= p
    return carries


def mut_val_maior(n, k, p):
    """O mutante de T-062: 'if val >= p' -> 'if val > p'."""
    x = k
    y = n - k
    carries = 0
    carry = 0
    while x > 0 or y > 0 or carry > 0:
        rx = x % p
        ry = y % p
        val = rx + ry + carry
        if val > p:              # <-- mutacao
            carries += 1
            carry = val // p
        else:
            carry = 0
        x //= p
        y //= p
    return carries


def mut_sem_carry_entrada(n, k, p):
    """'val = rx + ry + carry' -> 'val = rx + ry': perde o carry de entrada."""
    x = k
    y = n - k
    carries = 0
    carry = 0
    while x > 0 or y > 0 or carry > 0:
        rx = x % p
        ry = y % p
        val = rx + ry          # <-- mutacao
        if val >= p:
            carries += 1
            carry = val // p
        else:
            carry = 0
        x //= p
        y //= p
    return carries


def mut_limiar_pm1(n, k, p):
    """'if val >= p' -> 'if val >= p - 1'."""
    x = k
    y = n - k
    carries = 0
    carry = 0
    while x > 0 or y > 0 or carry > 0:
        rx = x % p
        ry = y % p
        val = rx + ry + carry
        if val >= p - 1:         # <-- mutacao
            carries += 1
            carry = val // p
        else:
            carry = 0
        x //= p
        y //= p
    return carries


CANDIDATOS = [
    ("carry = 1              (sugerido pela instrucao)", mut_carry_1),
    ("if val > p             (mutante de T-062)       ", mut_val_maior),
    ("val = rx + ry          (perde carry de entrada) ", mut_sem_carry_entrada),
    ("if val >= p - 1        (limiar deslocado)       ", mut_limiar_pm1),
]


# ---------------------------------------------------------------- lado (A)
def val_p_por_divisao(n, k, p):
    """v_p do inteiro exato math.comb(n,k), por divisao inteira repetida.
    Nao usa Kummer, nao usa Legendre, nao usa a base p."""
    c = math.comb(n, k)
    v = 0
    while c % p == 0:
        c //= p
        v += 1
    return v


def val_de_inteiro(c, p):
    """v_p de um inteiro ja construido. Mesma aritmetica de val_p_por_divisao,
    sem reconstruir math.comb. Usada quando o mesmo binomial serve cinco primos."""
    v = 0
    while c % p == 0:
        c //= p
        v += 1
    return v


# ---------------------------------------------------- extracao dos blocos
BLOCO_ABRE = "while x > 0 or y > 0 or carry > 0:"


def extrai_bloco(caminho):
    """Extrai o bloco do laco de carries por indentacao: a linha do while
    mais todas as linhas seguintes com indentacao estritamente maior
    (linhas em branco sao ignoradas). Devolve None se o while nao existe."""
    with open(caminho, "r", encoding="utf-8") as fh:
        linhas = fh.read().splitlines()
    for i, linha in enumerate(linhas):
        if linha.strip() == BLOCO_ABRE:
            base = len(linha) - len(linha.lstrip())
            bloco = [linha]
            for prox in linhas[i + 1:]:
                if not prox.strip():
                    continue
                if len(prox) - len(prox.lstrip()) <= base:
                    break
                bloco.append(prox)
            return bloco
    return None


def normaliza(bloco):
    """Remove indentacao, colapsa espaco em branco interno e desdobra a
    atribuicao em tupla 'rx, ry = x % p, y % p' em duas linhas simples."""
    saida = []
    for linha in bloco:
        t = re.sub(r"\s+", " ", linha.strip())
        m = re.match(r"^rx, ry = (.+?), (.+)$", t)
        if m:
            saida.append("rx = %s" % m.group(1))
            saida.append("ry = %s" % m.group(2))
        else:
            saida.append(t)
    return "\n".join(saida)


# ---------------------------------------------------------------- etapas
def etapa_cabecalho(n_fim):
    print("=== T-064: valoracao por divisao inteira x contagem de carries, faixa estendida ===")
    print("[0] FAIXA E CONTAGEM DE PARES")
    print("    Python %s" % sys.version.split()[0])
    print("    plataforma: %s" % sys.platform)
    print("    faixa: p em {%s}, n de %d a %d, k de 0 a n (todos os pares)"
          % (", ".join(str(p) for p in PRIMOS), N_INI, n_fim))
    por_primo = (N_INI + 1 + n_fim + 1) * (n_fim - N_INI + 1) // 2
    total = por_primo * len(PRIMOS)
    print("    pares por primo = sum_{n=%d}^{%d} (n+1) = (%d + %d) x %d / 2 = %d"
          % (N_INI, n_fim, N_INI + 1, n_fim + 1, n_fim - N_INI + 1, por_primo))
    print("    total nos %d primos = %d x %d = %d"
          % (len(PRIMOS), por_primo, len(PRIMOS), total))
    print()
    return por_primo, total


def etapa_custo_comb():
    """Mede o que custa compartilhar math.comb entre os cinco primos, contra
    reconstruir o binomial uma vez por primo. Amostra: uma linha inteira."""
    print("[0b] CUSTO DO COMPARTILHAMENTO DE math.comb -- a alternativa, medida")
    print("     amostra: a linha n = 1000 inteira (1.001 pares), os cinco primos,")
    print("     so o lado (A). Cronometro: time.perf_counter().")
    n = 1000

    t0 = time.perf_counter()
    soma_a = 0
    for k in range(n + 1):
        c = math.comb(n, k)
        for p in PRIMOS:
            soma_a += val_de_inteiro(c, p)
    t_compartilhado = time.perf_counter() - t0

    t0 = time.perf_counter()
    soma_b = 0
    for k in range(n + 1):
        for p in PRIMOS:
            soma_b += val_p_por_divisao(n, k, p)
    t_separado = time.perf_counter() - t0

    print("     math.comb uma vez por par, dividido pelos 5 primos : %.4f s" % t_compartilhado)
    print("     math.comb uma vez por (par, primo) -- 5x construcoes: %.4f s" % t_separado)
    print("     razao = %.2fx ; soma de controle identica nos dois: %s (%d)"
          % (t_separado / t_compartilhado if t_compartilhado else float("nan"),
             "SIM" if soma_a == soma_b else "NAO -- as duas vias divergem",
             soma_a))
    if soma_a != soma_b:
        print("     -> ABORTA: as duas vias do lado (A) nao coincidem.")
        return False
    print("     -> as duas vias dao o MESMO valor. A escolha e de custo, nao de metodo.")
    print()
    return True


ANCORAS = [
    # (p, n, k, v esperado, fatoracao declarada do binomial, rotulo)
    (2, 4, 2, 1, "6 = 2 x 3",
     "T-062: v_2(binom(4,2)) = v_2(6)"),
    (5, 10, 5, 0, "252 = 2^2 x 3^2 x 7",
     "T-062: v_5(binom(10,5)) = v_5(252)"),
    (2, 1024, 1, 10, "1024 = 2^10",
     "NOVA/faixa: v_2(binom(1024,1)) = v_2(1024)"),
    (3, 729, 1, 6, "729 = 3^6",
     "NOVA/faixa: v_3(binom(729,1)) = v_3(729)"),
    (5, 625, 1, 4, "625 = 5^4",
     "NOVA/faixa: v_5(binom(625,1)) = v_5(625)"),
    (7, 343, 1, 3, "343 = 7^3",
     "NOVA/faixa+primo: v_7(binom(343,1)) = v_7(343)"),
    (11, 1331, 1, 3, "1331 = 11^3",
     "NOVA/faixa+primo: v_11(binom(1331,1)) = v_11(1331)"),
    (2, 1001, 2, 2, "500500 = 2^2 x 5^3 x 7 x 11 x 13",
     "NOVA/faixa: v_2(binom(1001,2)) = v_2(500500)"),
    (3, 1001, 2, 0, "500500 = 2^2 x 5^3 x 7 x 11 x 13",
     "NOVA/faixa: v_3(binom(1001,2)) = v_3(500500)"),
    (5, 1001, 2, 3, "500500 = 2^2 x 5^3 x 7 x 11 x 13",
     "NOVA/faixa: v_5(binom(1001,2)) = v_5(500500)"),
    (7, 1001, 2, 1, "500500 = 2^2 x 5^3 x 7 x 11 x 13",
     "NOVA/faixa+primo: v_7(binom(1001,2)) = v_7(500500)"),
    (11, 1001, 2, 1, "500500 = 2^2 x 5^3 x 7 x 11 x 13",
     "NOVA/faixa+primo: v_11(binom(1001,2)) = v_11(500500)"),
    (2, 2000, 1, 4, "2000 = 2^4 x 5^3",
     "NOVA/topo da faixa: v_2(binom(2000,1)) = v_2(2000)"),
    (5, 2000, 1, 3, "2000 = 2^4 x 5^3",
     "NOVA/topo da faixa: v_5(binom(2000,1)) = v_5(2000)"),
]

# a fatoracao declarada, como produto, para o programa conferir que ela reconstroi
# o binomial -- a ancora se justifica no proprio output, nao por afirmacao no texto
PRODUTOS = {
    "6 = 2 x 3": 2 * 3,
    "252 = 2^2 x 3^2 x 7": 4 * 9 * 7,
    "1024 = 2^10": 2 ** 10,
    "729 = 3^6": 3 ** 6,
    "625 = 5^4": 5 ** 4,
    "343 = 7^3": 7 ** 3,
    "1331 = 11^3": 11 ** 3,
    "500500 = 2^2 x 5^3 x 7 x 11 x 13": 4 * 125 * 7 * 11 * 13,
    "2000 = 2^4 x 5^3": 16 * 125,
}


def etapa_ancoras():
    print("[1] GROUND TRUTH -- ancoras conferidas pelo proprio programa")
    print("    o esperado de cada ancora vem da FATORACAO declarada, nao de nenhum")
    print("    dos dois lados; o programa confere que a fatoracao reconstroi o binomial.")
    ok = True
    for p, n, k, esperado, fator, rotulo in ANCORAS:
        c = math.comb(n, k)
        produto = PRODUTOS[fator]
        fator_ok = (produto == c)
        obtido_div = val_p_por_divisao(n, k, p)
        obtido_car = val_p(n, k, p)
        bate = fator_ok and obtido_div == esperado and obtido_car == esperado
        ok = ok and bate
        print("    %-44s binom = %-8d [%s]" % (rotulo, c, fator))
        print("        fatoracao reconstroi o binomial = %-3s  esperado = %d  divisao = %d  carries = %d  -> %s"
              % ("SIM" if fator_ok else "NAO", esperado, obtido_div, obtido_car,
                 "OK" if bate else "FALHOU"))
    dentro = sum(1 for a in ANCORAS if N_INI <= a[1] <= N_FIM)
    primos_novos = sorted({a[0] for a in ANCORAS if a[0] in (7, 11)})
    print("    ancoras: %d no total, %d com n dentro da faixa nova [%d, %d],"
          % (len(ANCORAS), dentro, N_INI, N_FIM))
    print("             e os primos novos %s cobertos." % primos_novos)
    print("    veredito das ancoras: %s"
          % ("TODAS OK" if ok else "FALHOU -- nenhum numero desta rodada vale"))
    print()
    return ok


def sonda_candidatos():
    """Roda os quatro candidatos a mutante na faixa curta [SONDA_INI, SONDA_FIM],
    medindo as duas propriedades por primo: acusa divergencia, e nao e constante."""
    print("[2] SONDA DOS CANDIDATOS A CONTROLE POSITIVO -- n de %d a %d"
          % (SONDA_INI, SONDA_FIM))
    pares_sonda = (SONDA_INI + 1 + SONDA_FIM + 1) * (SONDA_FIM - SONDA_INI + 1) // 2
    print("    pares por primo nesta sonda = sum_{n=%d}^{%d}(n+1) = (%d + %d) x %d / 2 = %d"
          % (SONDA_INI, SONDA_FIM, SONDA_INI + 1, SONDA_FIM + 1,
             SONDA_FIM - SONDA_INI + 1, pares_sonda))
    print("    um controle positivo util precisa das DUAS propriedades ao mesmo tempo:")
    print("      (1) ACUSA  -- divergencias > 0 contra o lado (A); senao nao afere o comparador;")
    print("      (2) NAO E CONSTANTE -- mais de uma saida distinta; senao o alvo e trivial.")
    print()

    t0 = time.perf_counter()
    divs = {rot: {p: 0 for p in PRIMOS} for rot, _ in CANDIDATOS}
    saidas = {rot: {p: set() for p in PRIMOS} for rot, _ in CANDIDATOS}
    n_pares = {p: 0 for p in PRIMOS}
    for n in range(SONDA_INI, SONDA_FIM + 1):
        for k in range(n + 1):
            c = math.comb(n, k)
            for p in PRIMOS:
                a = val_de_inteiro(c, p)
                n_pares[p] += 1
                for rot, fn in CANDIDATOS:
                    m = fn(n, k, p)
                    saidas[rot][p].add(m)
                    if m != a:
                        divs[rot][p] += 1
    t_sonda = time.perf_counter() - t0

    print("    pares efetivamente comparados por primo: %s"
          % " ".join("p=%d:%d" % (p, n_pares[p]) for p in PRIMOS))
    print()
    print("    %-52s %-22s %s" % ("mutante (uma edicao no laco)", "metrica",
                                  "  ".join("p=%-7d" % p for p in PRIMOS)))
    aptos = []
    for rot, _ in CANDIDATOS:
        print("    %-52s %-22s %s"
              % (rot, "divergencias", "  ".join("%-9d" % divs[rot][p] for p in PRIMOS)))
        print("    %-52s %-22s %s"
              % ("", "saidas distintas",
                 "  ".join("%-9d" % len(saidas[rot][p]) for p in PRIMOS)))
        acusa = all(divs[rot][p] > 0 for p in PRIMOS)
        nao_const = all(len(saidas[rot][p]) > 1 for p in PRIMOS)
        print("    %-52s %-22s acusa nos 5 = %-4s   nao-constante nos 5 = %-4s   APTO = %s"
              % ("", "veredito",
                 "SIM" if acusa else "NAO", "SIM" if nao_const else "NAO",
                 "SIM" if (acusa and nao_const) else "NAO"))
        if acusa and nao_const:
            aptos.append(rot)
        print()
    print("    tempo da sonda: %.3f s (time.perf_counter())" % t_sonda)
    print("    candidatos aptos (as duas propriedades, nos cinco primos): %s"
          % (", ".join(r.strip() for r in aptos) if aptos else "NENHUM"))
    print()
    return divs, saidas, n_pares, aptos, pares_sonda


def passada_principal(n_fim, mutante_rot, mutante_fn):
    """Passada unica sobre a faixa inteira. math.comb calculado uma vez por par
    e reaproveitado pelos cinco primos. Mede, no mesmo laco:
      - comparacao real (val_p verbatim x lado A);
      - controle positivo (mutante escolhido x lado A) + saidas distintas dele;
      - a mutacao sugerida pela instrucao (carry = 1) x lado A e x val_p;
      - distribuicao de v_p do lado (A)."""
    pares = {p: 0 for p in PRIMOS}
    div_real = {p: 0 for p in PRIMOS}
    menor_real = {p: None for p in PRIMOS}
    div_mut = {p: 0 for p in PRIMOS}
    menor_mut = {p: None for p in PRIMOS}
    saidas_mut = {p: {} for p in PRIMOS}
    div_c1 = {p: 0 for p in PRIMOS}
    dif_c1_orig = {p: 0 for p in PRIMOS}
    saidas_c1 = {p: {} for p in PRIMOS}
    dist = {p: {} for p in PRIMOS}

    t0 = time.perf_counter()
    for n in range(N_INI, n_fim + 1):
        for k in range(n + 1):
            c = math.comb(n, k)
            for p in PRIMOS:
                a = val_de_inteiro(c, p)
                b = val_p(n, k, p)
                m = mutante_fn(n, k, p)
                c1 = mut_carry_1(n, k, p)

                pares[p] += 1
                dist[p][a] = dist[p].get(a, 0) + 1
                saidas_mut[p][m] = saidas_mut[p].get(m, 0) + 1
                saidas_c1[p][c1] = saidas_c1[p].get(c1, 0) + 1

                if a != b:
                    div_real[p] += 1
                    if menor_real[p] is None:
                        menor_real[p] = (n, k, a, b)
                if a != m:
                    div_mut[p] += 1
                    if menor_mut[p] is None:
                        menor_mut[p] = (n, k, a, m)
                if a != c1:
                    div_c1[p] += 1
                if c1 != b:
                    dif_c1_orig[p] += 1
    t_total = time.perf_counter() - t0

    return {
        "pares": pares, "div_real": div_real, "menor_real": menor_real,
        "div_mut": div_mut, "menor_mut": menor_mut, "saidas_mut": saidas_mut,
        "div_c1": div_c1, "dif_c1_orig": dif_c1_orig, "saidas_c1": saidas_c1,
        "dist": dist, "tempo": t_total, "mutante": mutante_rot,
    }


def etapa_nao_comparavel():
    print("[6] NAO COMPARADO -- remedido neste programa, nao herdado de T-062")
    print("    criterio: existe o laco '%s' no arquivo?" % BLOCO_ABRE)
    for num in sorted(SCRIPTS):
        nome = SCRIPTS[num]
        caminho = os.path.join(EXPERIMENTS, nome)
        with open(caminho, "rb") as fh:
            sha = hashlib.sha256(fh.read()).hexdigest()
        with open(caminho, "r", encoding="utf-8") as fh:
            n_carries = fh.read().count("carries")
        bloco = extrai_bloco(caminho)
        if bloco is None:
            print("    %-38s sha256 = %s  'carries' = %2d  -> SEM laco: NAO COMPARAVEL"
                  % (nome, sha[:16], n_carries))
        else:
            d = hashlib.sha256(normaliza(bloco).encode("utf-8")).hexdigest()
            print("    %-38s sha256 = %s  'carries' = %2d  bloco norm = %s"
                  % (nome, sha[:16], n_carries, d[:20]))
    print("    17_kummer_asymptotic_valuation.py nao conta carries, nao foi comparado,")
    print("    e NAO entra como sexto acordo. Ele avalia so a forma fechada.")
    print()


def main():
    n_fim = N_FIM
    if len(sys.argv) > 1:
        n_fim = int(sys.argv[1])
        if n_fim != N_FIM:
            print("### AVISO: faixa reduzida por argumento (n_fim = %d). Nao e a entrega. ###\n"
                  % n_fim)

    t_parede_0 = time.perf_counter()

    por_primo, total = etapa_cabecalho(n_fim)

    if not etapa_custo_comb():
        print("ESTADO: erro -- as duas vias do lado (A) divergem.")
        return 2

    if not etapa_ancoras():
        print("ESTADO: erro -- ancora de ground truth falhou.")
        print("        Nenhum numero desta rodada vale.")
        return 2

    _, _, _, aptos, _ = sonda_candidatos()
    if not aptos:
        print("ESTADO: falhou -- nenhum mutante nao degenerado construivel.")
        print("        Segunda metade do criterio de morte acionada.")
        return 1

    escolhido_rot = aptos[0]
    escolhido_fn = dict((r, f) for r, f in CANDIDATOS)[escolhido_rot]
    print("    CONTROLE ESCOLHIDO: %s" % escolhido_rot.strip())
    print("    (primeiro apto na ordem declarada de CANDIDATOS; a escolha e do executor)")
    print()

    print("[3]/[3b]/[4]/[4b] PASSADA PRINCIPAL -- faixa inteira, uma so varredura")
    print("    math.comb calculado uma vez por par e reaproveitado pelos %d primos."
          % len(PRIMOS))
    print("    Na mesma passada: comparacao real, controle positivo, mutacao sugerida")
    print("    pela instrucao, e distribuicao de v_p. Aguarde.")
    print()
    r = passada_principal(n_fim, escolhido_rot, escolhido_fn)
    print("    tempo da passada principal: %.2f s (time.perf_counter())" % r["tempo"])
    print()

    print("[3] CONTROLE POSITIVO na faixa inteira -- mutante: %s" % escolhido_rot.strip())
    for p in PRIMOS:
        sd = r["saidas_mut"][p]
        faixa = " ".join("v=%d:%d" % (v, sd[v]) for v in sorted(sd))
        mp = r["menor_mut"][p]
        menor = "nenhum" if mp is None else "(n=%d, k=%d): divisao = %d, mutante = %d" % mp
        print("    p = %-2d pares = %d  divergencias acusadas = %d"
              % (p, r["pares"][p], r["div_mut"][p]))
        print("           saidas distintas = %d  [%s]  degenerado: %s"
              % (len(sd), faixa, "SIM -- constante" if len(sd) == 1 else "nao"))
        print("           menor par divergente = %s" % menor)
    acusa = all(r["div_mut"][p] > 0 for p in PRIMOS)
    nao_const = all(len(r["saidas_mut"][p]) > 1 for p in PRIMOS)
    print("    -> acusa nos cinco primos: %s ; nao-constante nos cinco primos: %s"
          % ("SIM" if acusa else "NAO", "SIM" if nao_const else "NAO"))
    if not acusa:
        print("ESTADO: erro -- o controle positivo NAO acusou. Nenhum numero desta rodada vale.")
        return 3
    if not nao_const:
        print("ESTADO: falhou -- controle degenerado; demonstracao de poder fraca.")
        return 1
    print("    -> o comparador sabe reprovar, e o alvo detectado NAO e trivial.")
    print()

    print("[3b] A MUTACAO SUGERIDA PELA INSTRUCAO -- 'carry = val // p' -> 'carry = 1'")
    print("     medida contra o lado (A) e contra o proprio original val_p:")
    for p in PRIMOS:
        sd = r["saidas_c1"][p]
        print("     p = %-2d divergencias contra o lado (A) = %-6d  saidas distintas = %-2d"
              "  pares em que difere de val_p = %d"
              % (p, r["div_c1"][p], len(sd), r["dif_c1_orig"][p]))
    equiv = all(r["dif_c1_orig"][p] == 0 for p in PRIMOS)
    print("     -> equivalente ao original nos cinco primos: %s" % ("SIM" if equiv else "NAO"))
    print("        Causa aritmetica: no ramo 'val >= p' vale rx,ry <= p-1 e carry em {0,1},")
    print("        logo p <= val <= 2p-1, logo val // p ja e 1. Ela NAO serve como controle.")
    print("        Referencia do defeito de formulacao: OP-282.")
    print()

    print("[4] COMPARACAO REAL -- val_p verbatim de 12_kummer_single_carry.py")
    for p in PRIMOS:
        mp = r["menor_real"][p]
        menor = "nenhum" if mp is None else "(n=%d, k=%d): divisao = %d, carries = %d" % mp
        print("    p = %-2d pares comparados = %d  divergencias = %d  menor par divergente = %s"
              % (p, r["pares"][p], r["div_real"][p], menor))
    total_pares = sum(r["pares"].values())
    total_div = sum(r["div_real"].values())
    print("    total: %d pares, %d divergencias" % (total_pares, total_div))
    print("    contagem esperada da faixa declarada: %d por primo, %d no total -> %s"
          % (por_primo, total,
             "CONFERE" if (total_pares == total and
                           all(r["pares"][p] == por_primo for p in PRIMOS))
             else "NAO CONFERE"))
    print()

    print("[4b] DISTRIBUICAO DA VALORACAO -- contada sobre o lado (A), mesma faixa")
    for p in PRIMOS:
        d = r["dist"][p]
        tot = sum(d.values())
        nao_zero = tot - d.get(0, 0)
        faixa = " ".join("v=%d:%d" % (v, d[v]) for v in sorted(d))
        print("     p = %-2d %s" % (p, faixa))
        print("            pares com v > 0 = %d de %d ; valoracao maxima = %d"
              % (nao_zero, tot, max(d)))
    print()

    print("[5] VEREDITO DO CRITERIO DE MORTE")
    if total_div == 0:
        print("    nenhum par divergente em %d comparacoes." % total_pares)
        print("    primeira metade do criterio de morte: NAO acionada.")
        print("    segunda metade ('nenhum mutante nao degenerado construivel para p = 2'):")
        print("      NAO acionada -- %d candidato(s) apto(s), controle usado: %s"
              % (len(aptos), escolhido_rot.strip()))
        print("    ESTADO: passou")
    else:
        for p in PRIMOS:
            if r["menor_real"][p] is not None:
                n, k, a, b = r["menor_real"][p]
                print("    p = %-2d -> menor par divergente (n=%d, k=%d): divisao = %d, carries = %d"
                      % (p, n, k, a, b))
        print("    ESTADO: falhou (criterio de morte atingido)")
    print()

    etapa_nao_comparavel()

    print("[7] CUSTO REAL DE PAREDE")
    t_parede = time.perf_counter() - t_parede_0
    print("    programa inteiro, do inicio ao fim: %.2f s (%.2f min)"
          % (t_parede, t_parede / 60.0))
    print("    passada principal (faixa inteira, 3 contadores x %d primos): %.2f s"
          % (len(PRIMOS), r["tempo"]))
    print("    metodo: time.perf_counter() em volta dos trechos.")
    print("    contraste declarado na instrucao da tarefa: 0,092 s, que sao de T-062")
    print("    (n <= 200, tres primos, 60.903 pares) e nao desta faixa.")
    return 0 if total_div == 0 else 1


if __name__ == "__main__":
    sys.exit(main())

## research/tarefas/T-064/outbox/resultado.md

---
id: RES-T-064
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-064
papel: agente-cientifico
ator: agente-1
criado_em: 2026-08-20
atualizado_em: 2026-08-24
---

# T-064 — o acordo carries × binomial exato fora da faixa de T-062, com controle positivo não degenerado nos cinco primos

Todo número deste documento vem de `outbox/verificacao-kummer-estendida.py`, rodado **uma
vez**, de `research/tarefas/T-064/` com `python outbox/verificacao-kummer-estendida.py`
(saída integral transcrita na seção 10). Os rótulos entre colchetes — `[0]` a `[7]` — são as
etiquetas da própria saída do programa.

O programa também aceita um argumento opcional que reduz o fim da faixa. **A entrega usou o
default (2000)** e a saída da seção 10 não traz o aviso de faixa reduzida, que o programa
imprime na primeira linha quando o argumento é usado.

## 0. Estado de execução e rigor

- **Estado: `passou`.** Em **9.913.500** pares `(n,k)` comparados — 1.982.700 por primo, nos
  cinco primos `{2, 3, 5, 7, 11}`, `n` de 201 a 2000 — houve **0** divergências entre
  `v_p(binom(n,k))` por divisão inteira do `math.comb` exato e a contagem de carries do laço
  de `12_kummer_single_carry.py`. `[4]`.
- **`passou` significa apenas isso.** A execução satisfez o critério pré-registrado. Não é
  teorema provado, não é claim confirmado, e **não promove nem rebaixa `C-093`, `F-08`, nem
  nenhum dos vereditos de `T-060`**. Quem julga mérito é o `revisor-critico`.
- **Rigor alcançado: R3** — validado no escopo e reproduzido conforme a norma. Não sobe a R4,
  e os dois motivos estão na seção 7: a faixa continua finita, e a circularidade de
  `RES-T-062` seção 6.4 **não** é tocada por esta tarefa.
- **Critério de morte NÃO acionado**, nas duas metades. `[5]`.
- **Ambiente:** Python 3.14.7 (`sys.version`, impresso pelo programa), `sys.platform =
  win32`, processo único, sem dependência externa — só `hashlib`, `math`, `os`, `re`, `sys`,
  `time`, todos da biblioteca padrão.
- **Custo de parede: 71,32 s** para o programa inteiro (1,19 min), dos quais 70,28 s são a
  passada principal. Método: `time.perf_counter()`. Seção 6.

## 1. Hipótese pré-registrada

- **Hipótese:** se o laço de carries de `12_kummer_single_carry.py` implementa corretamente o
  Teorema de Kummer, então para todo `(n,k)` com `p` em `{2,3,5,7,11}` e `201 <= n <= 2000` a
  contagem de carries de `k + (n-k)` na base `p` coincide com `v_p(binom(n,k))` obtida por
  divisão inteira do binomial exato, porque as duas quantidades são a mesma pelo teorema — e
  o acordo medido em `T-062` para `n <= 200` não era artefato da faixa curta nem dos três
  primos.
- **Predição:** ao rodar o comparador na faixa acima, espera-se **0** divergências em
  1.982.700 pares por primo, 9.913.500 no total.
- **Critério de sucesso:** apoiada se o número de divergências for 0 nos cinco primos, **com
  o controle positivo tendo acusado divergência e não sendo constante em nenhum dos cinco
  primos na mesma rodada**.
- **Critério de morte (verbatim do cabeçalho da tarefa):** *a tarefa falha se aparecer ao
  menos um par `(n,k)` divergente — e o resultado e o menor par e os dois valores —, ou se
  nenhum mutante nao degenerado for construivel para `p = 2`, caso em que o controle positivo
  em `p = 2` fica declarado como demonstracao de poder fraca e nao como forte.*
- **Rigor pretendido:** R3.

**Resultado: hipótese apoiada. Critério de morte não acionado nas duas metades.**

## 2. As duas computações comparadas

| lado | função em `verificacao-kummer-estendida.py` | o que faz |
|---|---|---|
| (A) | `val_de_inteiro(math.comb(n,k), p)` | monta o inteiro exato `math.comb(n,k)` e divide por `p` enquanto o resto for 0, contando as divisões. Não usa a base `p`, não usa Kummer, não usa Legendre |
| (B) | `val_p(n,k,p)` | transcrição verbatim das linhas 6-22 de `12_kummer_single_carry.py`. Conta carries somando `k` e `n-k` na base `p` |

A transcrição de (B) omite apenas o comentário da linha 7 do original; nenhuma outra
alteração. Os `sha256` dos seis arquivos congelados foram remedidos por este programa em
`[6]` e conferem com os de `RES-T-062` seção 7 — `12` continua em `89aef4d7998652f2`, e o
digest do bloco normalizado continua `c57ae019a81ab0326bf8` nos cinco que têm laço.

### 2.1 Uma decisão de desenho, declarada e medida — `[0b]`

`T-062` chamava `math.comb(n,k)` uma vez por `(par, primo)`. Aqui o binomial exato é
construído **uma vez por par** e o mesmo inteiro é dividido pelos cinco primos.

**Isto não é troca de método.** Não há recorrência multiplicativa, não há fórmula fechada,
não há reuso de valoração entre primos: é o mesmo `math.comb` e a mesma divisão inteira
repetida de `T-062`, só sem reconstruir o inteiro cinco vezes. A instrução da tarefa proíbe
substituir `math.comb` por recorrência dentro da linha, e essa proibição continua respeitada.

O programa **mede a alternativa** e confere que as duas vias dão o mesmo valor, em `[0b]`,
amostra `n = 1000` inteira (1.001 pares, cinco primos, só o lado (A)):

| via | tempo | soma de controle |
|---|---:|---:|
| `math.comb` uma vez por par, dividido pelos 5 primos | 0,0155 s | 12163 |
| `math.comb` uma vez por `(par, primo)` — 5× construções | 0,0613 s | 12163 |

Razão **3,95×**, somas de controle idênticas. O programa aborta com `erro` se elas
divergirem (`return 2` em `main`).

## 3. Ground truth no output — `[1]`

Impresso pelo programa antes de qualquer outra medição, e o programa aborta com estado `erro`
se qualquer âncora falhar — a existência das seções seguintes na saída já é evidência de que
passaram.

**Método das âncoras, e por que ele é mais forte que o de `T-062`:** o valor esperado de cada
âncora vem de uma **fatoração declarada** do binomial, e o programa confere que essa fatoração
**reconstrói** o binomial antes de usá-la. O esperado não vem de nenhum dos dois lados
comparados, nem de tabela transcrita à mão.

| âncora | `binom` | fatoração declarada | esperado | (A) divisão | (B) carries | veredito |
|---|---:|---|---:|---:|---:|---|
| `v_2(binom(4,2))` — reusada de `T-062` | 6 | `2 × 3` | 1 | 1 | 1 | OK |
| `v_5(binom(10,5))` — reusada de `T-062` | 252 | `2² × 3² × 7` | 0 | 0 | 0 | OK |
| `v_2(binom(1024,1))` | 1024 | `2¹⁰` | 10 | 10 | 10 | OK |
| `v_3(binom(729,1))` | 729 | `3⁶` | 6 | 6 | 6 | OK |
| `v_5(binom(625,1))` | 625 | `5⁴` | 4 | 4 | 4 | OK |
| `v_7(binom(343,1))` | 343 | `7³` | 3 | 3 | 3 | OK |
| `v_11(binom(1331,1))` | 1331 | `11³` | 3 | 3 | 3 | OK |
| `v_2(binom(1001,2))` | 500500 | `2² × 5³ × 7 × 11 × 13` | 2 | 2 | 2 | OK |
| `v_3(binom(1001,2))` | 500500 | `2² × 5³ × 7 × 11 × 13` | 0 | 0 | 0 | OK |
| `v_5(binom(1001,2))` | 500500 | `2² × 5³ × 7 × 11 × 13` | 3 | 3 | 3 | OK |
| `v_7(binom(1001,2))` | 500500 | `2² × 5³ × 7 × 11 × 13` | 1 | 1 | 1 | OK |
| `v_11(binom(1001,2))` | 500500 | `2² × 5³ × 7 × 11 × 13` | 1 | 1 | 1 | OK |
| `v_2(binom(2000,1))` | 2000 | `2⁴ × 5³` | 4 | 4 | 4 | OK |
| `v_5(binom(2000,1))` | 2000 | `2⁴ × 5³` | 3 | 3 | 3 | OK |

**14 âncoras, 12 com `n` dentro da faixa nova `[201, 2000]`, e os dois primos novos (7 e 11)
cobertos.** A exigência da instrução — *"acrescente ao menos uma dentro da faixa nova e nos
primos novos, porque âncora fora da faixa não afere a faixa"* — é atendida por
`binom(1001,2)`, que sozinha cobre `n` na faixa e os cinco primos com uma única fatoração, e
por `binom(2000,1)`, no topo exato da faixa.

**Todas passaram.**

## 4. O controle positivo — `[2]` e `[3]`

Este é o objeto que a tarefa existe para corrigir, e ele tem duas partes: escolher o mutante
por um critério medido, e medir o mutante escolhido na faixa inteira.

### 4.1 A definição que usei, e por quê

`OP-282` registra que o critério de morte, na letra, nomeia **uma** propriedade ("nenhum
mutante não degenerado"), que é a de não ser constante. **Usei a definição conservadora: as
duas propriedades, simultaneamente, nos cinco primos.**

1. **acusa divergência** — divergências > 0 contra o lado (A). Sem isso o mutante não aferiu
   o comparador coisa nenhuma;
2. **não é constante** — mais de uma saída distinta. Sem isso o alvo detectado é o contador
   que nunca conta, o mais fácil que existe, que é a limitação que `RES-T-062` seção 6.2
   registrou.

As duas são independentes, e a sonda mostra isso na prática: cada uma das duas é falhada por
um candidato diferente. Um mutante que satisfaz as duas satisfaz o critério literal **e mais
um pouco** — não contorno o critério, aperto-o. Não reescrevi o critério de morte.

### 4.2 A sonda dos candidatos — `[2]`, `n` de 201 a 400, 60.300 pares por primo

| mutante (uma edição no laço) | métrica | p=2 | p=3 | p=5 | p=7 | p=11 | apto |
|---|---|--:|--:|--:|--:|--:|:--:|
| `carry = 1` — sugerido pela instrução | divergências | **0** | **0** | **0** | **0** | **0** | **não** |
| | saídas distintas | 9 | 6 | 4 | 4 | 3 | |
| `if val > p` — mutante de `T-062` | divergências | 52.794 | 42.485 | 27.442 | 26.659 | 10.725 | **não** |
| | saídas distintas | **1** | 6 | 4 | 4 | 3 | |
| `val = rx + ry` — perde o carry de entrada | divergências | 38.790 | 22.509 | 11.010 | 11.053 | 3.025 | **sim** |
| | saídas distintas | 8 | 6 | 4 | 4 | 3 | |
| `if val >= p - 1` — limiar deslocado | divergências | 60.300 | 47.190 | 30.100 | 27.293 | 11.220 | **sim** |
| | saídas distintas | 9 | 6 | 4 | 4 | 3 | |

**Dois candidatos aptos.** A segunda metade do critério de morte — *"se nenhum mutante não
degenerado for construível para `p = 2`"* — **não** foi acionada, e por margem: dois mutantes
de uma única edição satisfazem as duas propriedades em `p = 2`.

**Escolhi `val = rx + ry`** porque ele é o primeiro apto na ordem declarada em `CANDIDATOS`:
essa é a regra implementada por `escolhido_rot = aptos[0]` em
`outbox/verificacao-kummer-estendida.py` linha 546. A seção 4.4 mostra, depois da escolha,
que ele também tem a menor taxa de divergência entre os dois aptos; isso é uma observação
sobre o candidato selecionado, não o critério usado para selecioná-lo.

**Os 20 números desta tabela reproduzem exatamente os da tabela da montagem**
(`bundle/instrucoes.md` linhas 121-129), sem uma única diferença — mas o **denominador** que a
montagem declara para eles não fecha. Seção 7.1.

### 4.3 O controle na faixa inteira — `[3]`, mutante `val = rx + ry`

| primo | pares | divergências acusadas | taxa | saídas distintas | degenerado | menor par divergente |
|---|---:|---:|---:|---:|:--:|---|
| 2 | 1.982.700 | 1.417.526 | 0,715 | **10** | não | `(n=201, k=2)`: divisão = 2, mutante = 1 |
| 3 | 1.982.700 | 931.230 | 0,470 | **7** | não | `(n=207, k=1)`: divisão = 2, mutante = 1 |
| 5 | 1.982.700 | 479.610 | 0,242 | **5** | não | `(n=201, k=2)`: divisão = 2, mutante = 1 |
| 7 | 1.982.700 | 227.143 | 0,115 | **4** | não | `(n=201, k=6)`: divisão = 2, mutante = 1 |
| 11 | 1.982.700 | 154.880 | 0,078 | **4** | não | `(n=242, k=1)`: divisão = 2, mutante = 1 |

As taxas são razões, recomputáveis das duas colunas anteriores com os mesmos algarismos
(`1.417.526 / 1.982.700 = 0,715`); não estão no output do programa, que imprime os dois
absolutos, e não carregam símbolo `%`.

**O controle acusa nos cinco primos e não é constante em nenhum deles.** O critério de
aceitação 4 pede exatamente isto, com a contagem de saídas distintas por primo e o menor par
divergente — estão acima. O programa aborta com `erro` se o controle não acusar (`return 3`)
e com `falhou` se ele for constante (`return 1`); nenhum dos dois disparou.

A distribuição completa das saídas do mutante por primo está em `[3]` da saída integral —
por exemplo `p = 2`: `v=0:152714 v=1:440917 v=2:580570 v=3:458483 v=4:239510 v=5:85829
v=6:21001 v=7:3349 v=8:314 v=9:13`.

**O que isto corrige, exatamente:** `RES-T-062` seção 6.2 declarou que em `p = 2` o controle
era a função constante zero, e que ali a demonstração de poder era fraca. Aqui, em `p = 2`, o
mutante tem **10** saídas distintas e ainda assim é detectado em 1.417.526 pares. A limitação
que motivou esta tarefa está fechada nos cinco primos.

**O que isto não corrige:** seção 7.2.

### 4.4 `if val >= p - 1` é apto e mesmo assim eu não o escolhi

Ele acusa **60.300 divergências em 60.300 pares** em `p = 2` na sonda — taxa 1,000, todo par.
Um contador que erra em *todo* par prova pouco pelo motivo espelhado do contador constante: o
comparador só precisou estar aceso para detectá-lo. As duas propriedades atuais não separam
esse caso, e isso é achado desta rodada, não critério que eu tenha aplicado retroativamente —
está na seção 7.3 e proposto em `outbox/propostas.md`.

## 5. A mutação sugerida pela instrução é equivalente ao original — `[3b]`

Critério de aceitação 5, respondido com medição na faixa inteira e não por herança da
montagem.

| primo | divergências contra o lado (A) | saídas distintas | pares em que difere de `val_p` |
|---|---:|---:|---:|
| 2 | **0** | 11 | **0** |
| 3 | **0** | 7 | **0** |
| 5 | **0** | 5 | **0** |
| 7 | **0** | 4 | **0** |
| 11 | **0** | 4 | **0** |

A terceira coluna é a medição decisiva, e ela não existia na tabela da montagem: `carry = 1`
não difere do original **em nenhum** dos 9.913.500 pares. Não é um mutante que erra pouco —
é o mesmo programa.

**Causa aritmética:** dentro do ramo `val >= p` tem-se `rx, ry <= p-1` e `carry` em `{0,1}`,
logo `p <= val <= 2p-1`, logo `val // p` **já vale 1** sempre que aquele ramo executa.

**Ela não serve como controle positivo, e o critério de morte na letra não a rejeitaria** —
ela tem 11 saídas distintas em `p = 2` e passaria por "não degenerada". É o defeito de
formulação registrado em `OP-282`, e é o motivo de eu ter exigido as duas propriedades.

Note que as saídas distintas de `carry = 1` (11, 7, 5, 4, 4) são exatamente as do lado (A) na
seção 8 — como têm de ser, já que é o mesmo programa.

## 6. Custo real medido — `[7]`, e a instrução herdou um número que não é desta faixa

Critério de aceitação 6.

| trecho | pares × contadores | tempo | método |
|---|---|---:|---|
| programa inteiro, início ao fim | — | **71,32 s** (1,19 min) | `time.perf_counter()` |
| passada principal (faixa inteira, 3 contadores × 5 primos) | 9.913.500 pares | **70,28 s** | `time.perf_counter()` |
| sonda dos 4 candidatos (`n` 201-400) | 301.500 pares | 0,953 s | `time.perf_counter()` |

**Contra os "0,092 s" da instrução.** Aquele número é real, mas é de `T-062`: trecho `[4]`
apenas, `n <= 200`, três primos, 60.903 pares, **um** contador. Não é comparável de frente com
os 71,32 s, que cobrem cinco primos, 163× mais pares, e três contadores por par. As duas
quantidades comparáveis são:

- **por par:** `70,28 s / 9.913.500 = 7,09 µs` aqui, contra `0,092 s / 60.903 = 1,51 µs` em
  `T-062`. Razão **4,69×** por par, e a causa é `math.comb(n,k)` crescer com `n`
  (`math.comb(2000,1000)` tem cerca de 600 dígitos) mais os três contadores em vez de um;
- **de trabalho total:** `70,28 / 0,092 = 764×`.

**A afirmação da instrução — "estender a faixa é caro em nada" — está errada como razão e
certa como absoluto.** É quase três ordens de grandeza mais trabalho, e ainda assim 1,19 min
de parede. A montagem já havia medido isto e estimado ~3,2 min para o lado (A) sozinho; o
valor medido ficou **abaixo** da estimativa dela, e a causa é a seção 2.1 — compartilhar
`math.comb` entre os cinco primos rende 3,95× em `[0b]`, e a estimativa da montagem foi feita
sem esse compartilhamento. Não é discordância de medição: é a mesma medição sobre desenhos
diferentes.

## 7. Anomalias e limitações — reportadas antes de interpretar

### 7.1 A montagem declara 40.500 pares por primo e a própria tabela dela acusa 60.300 divergências

**Esperado:** que o denominador declarado para a sonda de mutantes fosse consistente com as
contagens que ele rotula.

**Observado:** `bundle/instrucoes.md` linha 117 diz *"sonda `n` de 201 a 400, todos os `k`
(40.500 pares por primo)"*, e a linha 128 registra **60.300** divergências acusadas por
`val >= p-1` em `p = 2`. Divergência é subconjunto dos pares comparados; 60.300 de 40.500 é
impossível.

**Por que é estranho:** um dos dois números tem de estar errado, e a leitura de todas as taxas
daquela tabela depende de qual.

**Teste que distingue defeito de fenômeno, e o que ele deu:** refazer a sonda com a contagem
recomputada da faixa. A conta é `sum_{n=201}^{400}(n+1) = (202+401) × 200 / 2 = **60.300**`
pares por primo, e o programa a imprime em `[2]` junto com os pares efetivamente comparados
(`p=2:60300 p=3:60300 p=5:60300 p=7:60300 p=11:60300`). Nessa contagem, **os 20 números da
tabela da montagem reproduzem exatamente** — divergências e saídas distintas dos quatro
candidatos nos cinco primos, sem uma única diferença.

**Conclusão da medição:** o defeito é só o rótulo. As medições da montagem valem; o
denominador declarado para elas não. Isto importa para além desta pasta, porque o critério de
aceitação 1 desta mesma tarefa exige contagem de pares recomputável da faixa declarada, e
este rótulo não é. Registrado como proposta de oportunidade em `outbox/propostas.md`.

### 7.2 O controle acusa 71,5% dos pares em `p = 2` — poder demonstrado contra erro grosseiro, não contra erro sutil

**Esperado:** que trocar o mutante degenerado por um não degenerado fechasse a limitação de
`RES-T-062` seção 6.2 por inteiro.

**Observado:** fecha a metade que a tarefa nomeava (constância), e deixa aberta uma que
ninguém tinha medido — a **taxa**. O mutante escolhido diverge em 1.417.526 de 1.982.700
pares em `p = 2`, taxa 0,715. O outro apto, `val >= p-1`, diverge em 60.300 de 60.300 na
sonda, taxa 1,000.

**Por que é estranho:** a instrução pedia um mutante que testasse *"o comparador contra um
erro sutil em vez de um contador morto"*. Não é o que a taxa mostra. Um erro presente em 7 de
cada 10 pares não é sutil; é um erro diferente do contador morto, e mais informativo que ele,
mas ainda grosseiro.

**Teste que distingue:** enumerar as mutações de uma edição no laço e medir a taxa de cada
uma, procurando alguma abaixo de 1% nos cinco primos. **Não foi feito nesta tarefa** — está
fora do escopo declarado, que pedia um mutante não degenerado e não um mutante de taxa baixa.
Proposto como tarefa em `outbox/propostas.md`, com critério de morte.

**Alcance exato do `passou` desta tarefa, portanto:** o laço não tem, na faixa medida, erro
que este comparador detecte — e o comparador está demonstrado capaz de detectar erros
grosseiros (constante, e de taxa 0,08 a 1,00), não erros raros.

### 7.3 Não-monotonicidade nas divergências do mutante entre `p = 5` e `p = 7`, que some na faixa inteira

**Esperado:** que as divergências acusadas caíssem monotonicamente com `p`, já que carries
ficam mais raros em base maior.

**Observado:** na sonda (`n` 201-400), `p = 5` dá 11.010 e `p = 7` dá **11.053** — inversão.
Nos outros pares de primos a queda é monótona, e na faixa inteira a inversão **não existe**:
`p = 5` dá 479.610 contra 227.143 de `p = 7`.

**Por que é estranho:** inversão isolada num único par de primos costuma ser bug de índice ou
de acumulador compartilhado antes de ser fenômeno.

**Teste que distingue defeito de fenômeno, e o que ele deu:** os dois números vêm de
acumuladores separados por primo no mesmo laço, e o mesmo laço produz a série monótona na
faixa inteira — o que descarta acumulador trocado. A explicação compatível é de faixa: em
`201 <= n <= 400`, `n` tem 4 dígitos na base 5 e 3 na base 7, e a fronteira `343 = 7³` cai
dentro da sonda, então a comparação entre esses dois primos naquela janela não é sobre
tamanho de base e sim sobre onde a janela cai relativamente às potências de cada primo.
**Isto é leitura, não medição** — não rodei um teste que a isole, e não afirmo a causa. O
fato medido é a inversão na sonda e a ausência dela na faixa inteira.

### 7.4 A faixa continua finita e não há extrapolação

`201 <= n <= 2000` e `p` em `{2,3,5,7,11}`, porque foi o escopo declarado. Nada aqui mede
`n > 2000` nem `p > 11`, e nenhuma afirmação deste documento se estende além da faixa rodada.
O acordo observado é consistente com o Teorema de Kummer (1852), mas **verificação em faixa
finita não é prova**, e este resultado não afirma nem tenta afirmar o teorema.

### 7.5 A circularidade de `RES-T-062` seção 6.4 continua de pé, e esta tarefa não a reduz

Declarado porque a instrução manda declarar, e porque é o limite mais fácil de ler errado.

Estender a faixa responde *"o laço conta carries corretamente em muito mais pares"*. **Não**
responde a circularidade: se os dois lados comparados são corretos e são a mesma identidade
clássica, erro zero era garantido de antemão, e 9.913.500 pares com erro zero não são mais
evidência contra essa objeção do que 60.903 eram. **A extensão de faixa não reduz aquele
problema**, e nada neste documento deve ser lido como se reduzisse.

### 7.6 Uma frase da instrução contradiz `RES-T-060`, e o achado já está na fila

A instrução desta tarefa diz que uma divergência *"derrubaria o lado medido dos cinco
vereditos de `sustenta` de `T-060`"*. `RES-T-060` seção 9 diz, sobre o descompasso que mediu,
*"Isto nao rebaixa os cinco vereditos de 'sustenta'"*. É a mesma contradição que **`OP-167`**
já registra para o texto de `T-062`, agora reaparecendo no texto de `T-064`. **Não registro
achado novo** — cito `OP-167`, que continua aberto. Não é minha competência decidir qual das
duas leituras vale: quem julga é o `revisor-critico`.

## 8. A distribuição da valoração — `[4b]`

O acordo não está concentrado em `v = 0`. Contado sobre o lado (A), mesma faixa:

| primo | distribuição de `v_p` | pares com `v > 0` | de | valoração máxima |
|---|---|---:|---:|---:|
| 2 | `v=0`:152.714 `v=1`:179.123 `v=2`:237.288 `v=3`:275.513 `v=4`:286.962 `v=5`:269.247 `v=6`:227.209 `v=7`:169.635 `v=8`:109.006 `v=9`:56.439 `v=10`:19.564 | 1.829.986 | 1.982.700 | 10 |
| 3 | `v=0`:211.122 `v=1`:333.480 `v=2`:428.694 `v=3`:425.700 `v=4`:328.986 `v=5`:189.108 `v=6`:65.610 | 1.771.578 | 1.982.700 | 6 |
| 5 | `v=0`:311.175 `v=1`:551.625 `v=2`:591.900 `v=3`:391.800 `v=4`:136.200 | 1.671.525 | 1.982.700 | 4 |
| 7 | `v=0`:411.581 `v=1`:711.652 `v=2`:615.657 `v=3`:243.810 | 1.571.119 | 1.982.700 | 3 |
| 11 | `v=0`:425.868 `v=1`:773.575 `v=2`:603.077 `v=3`:180.180 | 1.556.832 | 1.982.700 | 3 |

**8.401.040 dos 9.913.500 pares têm valoração não nula** (soma da coluna `v > 0`), e o acordo
cobre valorações de 0 a 10. Não é um teste que bate porque quase tudo vale zero dos dois
lados. Em `T-062` a valoração máxima alcançada era 7, em `p = 2`; aqui chega a 10.

## 9. `17_kummer_asymptotic_valuation.py` — continua não comparável — `[6]`

Critério de aceitação 8, **remedido neste programa** e não herdado de `RES-T-062`.

| script | `sha256` (16) | ocorrências de `carries` | bloco normalizado (20) |
|---|---|---:|---|
| `12_kummer_single_carry.py` | `89aef4d7998652f2` | 4 | `c57ae019a81ab0326bf8` |
| `13_kummer_general_carry.py` | `ec3afd1923df7ba1` | 3 | `c57ae019a81ab0326bf8` |
| `14_kummer_row_carry.py` | `d758f6cd591a8045` | 6 | `c57ae019a81ab0326bf8` |
| `15_kummer_valuation_sum.py` | `b0fc5509b301fdba` | 3 | `c57ae019a81ab0326bf8` |
| `16_kummer_cumulative_valuation.py` | `6557425506267779` | 3 | `c57ae019a81ab0326bf8` |
| `17_kummer_asymptotic_valuation.py` | `3ffa442a03b92358` | **0** | **sem laço** |

`17` tem 0 ocorrências de `carries` e `extrai_bloco()` devolve `None` — não existe o laço.
**Ele não conta carries, não foi comparado, e não entra como sexto acordo.**

**Alcance exato, e ele é estreito, como em `T-062`:** o que foi **executado** foi a
transcrição do bloco de `12`. Os outros quatro scripts **não foram executados** nesta tarefa;
o que os alcança é a identidade textual do bloco normalizado, medida acima. Isso é afirmação
sobre o **texto** dos cinco blocos, não sobre o comportamento dos cinco scripts. Os acordos
medidos são 9.913.500 pares contra **um** laço.

## 10. Saída integral do programa

Transcrita verbatim da execução única descrita na seção 0. Regenerar com
`python outbox/verificacao-kummer-estendida.py` a partir de `research/tarefas/T-064/`.

```
=== T-064: valoracao por divisao inteira x contagem de carries, faixa estendida ===
[0] FAIXA E CONTAGEM DE PARES
    Python 3.14.7
    plataforma: win32
    faixa: p em {2, 3, 5, 7, 11}, n de 201 a 2000, k de 0 a n (todos os pares)
    pares por primo = sum_{n=201}^{2000} (n+1) = (202 + 2001) x 1800 / 2 = 1982700
    total nos 5 primos = 1982700 x 5 = 9913500

[0b] CUSTO DO COMPARTILHAMENTO DE math.comb -- a alternativa, medida
     amostra: a linha n = 1000 inteira (1.001 pares), os cinco primos,
     so o lado (A). Cronometro: time.perf_counter().
     math.comb uma vez por par, dividido pelos 5 primos : 0.0155 s
     math.comb uma vez por (par, primo) -- 5x construcoes: 0.0613 s
     razao = 3.95x ; soma de controle identica nos dois: SIM (12163)
     -> as duas vias dao o MESMO valor. A escolha e de custo, nao de metodo.

[1] GROUND TRUTH -- ancoras conferidas pelo proprio programa
    o esperado de cada ancora vem da FATORACAO declarada, nao de nenhum
    dos dois lados; o programa confere que a fatoracao reconstroi o binomial.
    T-062: v_2(binom(4,2)) = v_2(6)              binom = 6        [6 = 2 x 3]
        fatoracao reconstroi o binomial = SIM  esperado = 1  divisao = 1  carries = 1  -> OK
    T-062: v_5(binom(10,5)) = v_5(252)           binom = 252      [252 = 2^2 x 3^2 x 7]
        fatoracao reconstroi o binomial = SIM  esperado = 0  divisao = 0  carries = 0  -> OK
    NOVA/faixa: v_2(binom(1024,1)) = v_2(1024)   binom = 1024     [1024 = 2^10]
        fatoracao reconstroi o binomial = SIM  esperado = 10  divisao = 10  carries = 10  -> OK
    NOVA/faixa: v_3(binom(729,1)) = v_3(729)     binom = 729      [729 = 3^6]
        fatoracao reconstroi o binomial = SIM  esperado = 6  divisao = 6  carries = 6  -> OK
    NOVA/faixa: v_5(binom(625,1)) = v_5(625)     binom = 625      [625 = 5^4]
        fatoracao reconstroi o binomial = SIM  esperado = 4  divisao = 4  carries = 4  -> OK
    NOVA/faixa+primo: v_7(binom(343,1)) = v_7(343) binom = 343      [343 = 7^3]
        fatoracao reconstroi o binomial = SIM  esperado = 3  divisao = 3  carries = 3  -> OK
    NOVA/faixa+primo: v_11(binom(1331,1)) = v_11(1331) binom = 1331     [1331 = 11^3]
        fatoracao reconstroi o binomial = SIM  esperado = 3  divisao = 3  carries = 3  -> OK
    NOVA/faixa: v_2(binom(1001,2)) = v_2(500500) binom = 500500   [500500 = 2^2 x 5^3 x 7 x 11 x 13]
        fatoracao reconstroi o binomial = SIM  esperado = 2  divisao = 2  carries = 2  -> OK
    NOVA/faixa: v_3(binom(1001,2)) = v_3(500500) binom = 500500   [500500 = 2^2 x 5^3 x 7 x 11 x 13]
        fatoracao reconstroi o binomial = SIM  esperado = 0  divisao = 0  carries = 0  -> OK
    NOVA/faixa: v_5(binom(1001,2)) = v_5(500500) binom = 500500   [500500 = 2^2 x 5^3 x 7 x 11 x 13]
        fatoracao reconstroi o binomial = SIM  esperado = 3  divisao = 3  carries = 3  -> OK
    NOVA/faixa+primo: v_7(binom(1001,2)) = v_7(500500) binom = 500500   [500500 = 2^2 x 5^3 x 7 x 11 x 13]
        fatoracao reconstroi o binomial = SIM  esperado = 1  divisao = 1  carries = 1  -> OK
    NOVA/faixa+primo: v_11(binom(1001,2)) = v_11(500500) binom = 500500   [500500 = 2^2 x 5^3 x 7 x 11 x 13]
        fatoracao reconstroi o binomial = SIM  esperado = 1  divisao = 1  carries = 1  -> OK
    NOVA/topo da faixa: v_2(binom(2000,1)) = v_2(2000) binom = 2000     [2000 = 2^4 x 5^3]
        fatoracao reconstroi o binomial = SIM  esperado = 4  divisao = 4  carries = 4  -> OK
    NOVA/topo da faixa: v_5(binom(2000,1)) = v_5(2000) binom = 2000     [2000 = 2^4 x 5^3]
        fatoracao reconstroi o binomial = SIM  esperado = 3  divisao = 3  carries = 3  -> OK
    ancoras: 14 no total, 12 com n dentro da faixa nova [201, 2000],
             e os primos novos [7, 11] cobertos.
    veredito das ancoras: TODAS OK

[2] SONDA DOS CANDIDATOS A CONTROLE POSITIVO -- n de 201 a 400
    pares por primo nesta sonda = sum_{n=201}^{400}(n+1) = (202 + 401) x 200 / 2 = 60300
    um controle positivo util precisa das DUAS propriedades ao mesmo tempo:
      (1) ACUSA  -- divergencias > 0 contra o lado (A); senao nao afere o comparador;
      (2) NAO E CONSTANTE -- mais de uma saida distinta; senao o alvo e trivial.

    pares efetivamente comparados por primo: p=2:60300 p=3:60300 p=5:60300 p=7:60300 p=11:60300

    mutante (uma edicao no laco)                         metrica                p=2        p=3        p=5        p=7        p=11     
    carry = 1              (sugerido pela instrucao)     divergencias           0          0          0          0          0        
                                                         saidas distintas       9          6          4          4          3        
                                                         veredito               acusa nos 5 = NAO    nao-constante nos 5 = SIM    APTO = NAO

    if val > p             (mutante de T-062)            divergencias           52794      42485      27442      26659      10725    
                                                         saidas distintas       1          6          4          4          3        
                                                         veredito               acusa nos 5 = SIM    nao-constante nos 5 = NAO    APTO = NAO

    val = rx + ry          (perde carry de entrada)      divergencias           38790      22509      11010      11053      3025     
                                                         saidas distintas       8          6          4          4          3        
                                                         veredito               acusa nos 5 = SIM    nao-constante nos 5 = SIM    APTO = SIM

    if val >= p - 1        (limiar deslocado)            divergencias           60300      47190      30100      27293      11220    
                                                         saidas distintas       9          6          4          4          3        
                                                         veredito               acusa nos 5 = SIM    nao-constante nos 5 = SIM    APTO = SIM

    tempo da sonda: 0.953 s (time.perf_counter())
    candidatos aptos (as duas propriedades, nos cinco primos): val = rx + ry          (perde carry de entrada), if val >= p - 1        (limiar deslocado)

    CONTROLE ESCOLHIDO: val = rx + ry          (perde carry de entrada)
    (primeiro apto na ordem declarada de CANDIDATOS; a escolha e do executor)

[3]/[3b]/[4]/[4b] PASSADA PRINCIPAL -- faixa inteira, uma so varredura
    math.comb calculado uma vez por par e reaproveitado pelos 5 primos.
    Na mesma passada: comparacao real, controle positivo, mutacao sugerida
    pela instrucao, e distribuicao de v_p. Aguarde.

    tempo da passada principal: 70.28 s (time.perf_counter())

[3] CONTROLE POSITIVO na faixa inteira -- mutante: val = rx + ry          (perde carry de entrada)
    p = 2  pares = 1982700  divergencias acusadas = 1417526
           saidas distintas = 10  [v=0:152714 v=1:440917 v=2:580570 v=3:458483 v=4:239510 v=5:85829 v=6:21001 v=7:3349 v=8:314 v=9:13]  degenerado: nao
           menor par divergente = (n=201, k=2): divisao = 2, mutante = 1
    p = 3  pares = 1982700  divergencias acusadas = 931230
           saidas distintas = 7  [v=0:211122 v=1:577722 v=2:651426 v=3:388125 v=4:129573 v=5:23031 v=6:1701]  degenerado: nao
           menor par divergente = (n=207, k=1): divisao = 2, mutante = 1
    p = 5  pares = 1982700  divergencias acusadas = 479610
           saidas distintas = 5  [v=0:311175 v=1:754685 v=2:650540 v=3:236300 v=4:30000]  degenerado: nao
           menor par divergente = (n=201, k=2): divisao = 2, mutante = 1
    p = 7  pares = 1982700  divergencias acusadas = 227143
           saidas distintas = 4  [v=0:411581 v=1:846920 v=2:587699 v=3:136500]  degenerado: nao
           menor par divergente = (n=201, k=6): divisao = 2, mutante = 1
    p = 11 pares = 1982700  divergencias acusadas = 154880
           saidas distintas = 4  [v=0:425868 v=1:870980 v=2:569802 v=3:116050]  degenerado: nao
           menor par divergente = (n=242, k=1): divisao = 2, mutante = 1
    -> acusa nos cinco primos: SIM ; nao-constante nos cinco primos: SIM
    -> o comparador sabe reprovar, e o alvo detectado NAO e trivial.

[3b] A MUTACAO SUGERIDA PELA INSTRUCAO -- 'carry = val // p' -> 'carry = 1'
     medida contra o lado (A) e contra o proprio original val_p:
     p = 2  divergencias contra o lado (A) = 0       saidas distintas = 11  pares em que difere de val_p = 0
     p = 3  divergencias contra o lado (A) = 0       saidas distintas = 7   pares em que difere de val_p = 0
     p = 5  divergencias contra o lado (A) = 0       saidas distintas = 5   pares em que difere de val_p = 0
     p = 7  divergencias contra o lado (A) = 0       saidas distintas = 4   pares em que difere de val_p = 0
     p = 11 divergencias contra o lado (A) = 0       saidas distintas = 4   pares em que difere de val_p = 0
     -> equivalente ao original nos cinco primos: SIM
        Causa aritmetica: no ramo 'val >= p' vale rx,ry <= p-1 e carry em {0,1},
        logo p <= val <= 2p-1, logo val // p ja e 1. Ela NAO serve como controle.
        Referencia do defeito de formulacao: OP-282.

[4] COMPARACAO REAL -- val_p verbatim de 12_kummer_single_carry.py
    p = 2  pares comparados = 1982700  divergencias = 0  menor par divergente = nenhum
    p = 3  pares comparados = 1982700  divergencias = 0  menor par divergente = nenhum
    p = 5  pares comparados = 1982700  divergencias = 0  menor par divergente = nenhum
    p = 7  pares comparados = 1982700  divergencias = 0  menor par divergente = nenhum
    p = 11 pares comparados = 1982700  divergencias = 0  menor par divergente = nenhum
    total: 9913500 pares, 0 divergencias
    contagem esperada da faixa declarada: 1982700 por primo, 9913500 no total -> CONFERE

[4b] DISTRIBUICAO DA VALORACAO -- contada sobre o lado (A), mesma faixa
     p = 2  v=0:152714 v=1:179123 v=2:237288 v=3:275513 v=4:286962 v=5:269247 v=6:227209 v=7:169635 v=8:109006 v=9:56439 v=10:19564
            pares com v > 0 = 1829986 de 1982700 ; valoracao maxima = 10
     p = 3  v=0:211122 v=1:333480 v=2:428694 v=3:425700 v=4:328986 v=5:189108 v=6:65610
            pares com v > 0 = 1771578 de 1982700 ; valoracao maxima = 6
     p = 5  v=0:311175 v=1:551625 v=2:591900 v=3:391800 v=4:136200
            pares com v > 0 = 1671525 de 1982700 ; valoracao maxima = 4
     p = 7  v=0:411581 v=1:711652 v=2:615657 v=3:243810
            pares com v > 0 = 1571119 de 1982700 ; valoracao maxima = 3
     p = 11 v=0:425868 v=1:773575 v=2:603077 v=3:180180
            pares com v > 0 = 1556832 de 1982700 ; valoracao maxima = 3

[5] VEREDITO DO CRITERIO DE MORTE
    nenhum par divergente em 9913500 comparacoes.
    primeira metade do criterio de morte: NAO acionada.
    segunda metade ('nenhum mutante nao degenerado construivel para p = 2'):
      NAO acionada -- 2 candidato(s) apto(s), controle usado: val = rx + ry          (perde carry de entrada)
    ESTADO: passou

[6] NAO COMPARADO -- remedido neste programa, nao herdado de T-062
    criterio: existe o laco 'while x > 0 or y > 0 or carry > 0:' no arquivo?
    12_kummer_single_carry.py              sha256 = 89aef4d7998652f2  'carries' =  4  bloco norm = c57ae019a81ab0326bf8
    13_kummer_general_carry.py             sha256 = ec3afd1923df7ba1  'carries' =  3  bloco norm = c57ae019a81ab0326bf8
    14_kummer_row_carry.py                 sha256 = d758f6cd591a8045  'carries' =  6  bloco norm = c57ae019a81ab0326bf8
    15_kummer_valuation_sum.py             sha256 = b0fc5509b301fdba  'carries' =  3  bloco norm = c57ae019a81ab0326bf8
    16_kummer_cumulative_valuation.py      sha256 = 6557425506267779  'carries' =  3  bloco norm = c57ae019a81ab0326bf8
    17_kummer_asymptotic_valuation.py      sha256 = 3ffa442a03b92358  'carries' =  0  -> SEM laco: NAO COMPARAVEL
    17_kummer_asymptotic_valuation.py nao conta carries, nao foi comparado,
    e NAO entra como sexto acordo. Ele avalia so a forma fechada.

[7] CUSTO REAL DE PAREDE
    programa inteiro, do inicio ao fim: 71.32 s (1.19 min)
    passada principal (faixa inteira, 3 contadores x 5 primos): 70.28 s
    metodo: time.perf_counter() em volta dos trechos.
    contraste declarado na instrucao da tarefa: 0,092 s, que sao de T-062
    (n <= 200, tres primos, 60.903 pares) e nao desta faixa.
```

## 11. Critérios de aceitação — conferência item a item

| # | exigência | onde | atendido |
|---:|---|---|:--:|
| 1 | pares comparados por primo, recomputável da faixa, no output do programa | `[0]` e `[4]`; seção 0 e 4.3 | sim |
| 2 | veredito entre os quatro, com rigor alcançado | `[5]`; seção 0 | sim |
| 3 | âncoras no output, ao menos uma na faixa nova | `[1]`; seção 3 — 12 das 14 na faixa nova, primos 7 e 11 cobertos | sim |
| 4 | controle acusa e não é constante nos cinco primos, com saídas distintas e menor par | `[3]`; seção 4.3 | sim |
| 5 | `carry = 1` testada e declarada equivalente, com `OP-282` | `[3b]`; seção 5 | sim |
| 6 | custo real medido, com método, contra os "0,092 s" | `[7]`; seção 6 | sim |
| 7 | todo número nomeia o script, e o script está na outbox | `outbox/verificacao-kummer-estendida.py` | sim |
| 8 | `17_kummer_asymptotic_valuation.py` continua não comparável | `[6]`; seção 9 | sim |

## 12. Fora de escopo — não feito, deliberadamente

- **julgar as Rotas 16 a 21** (foi `T-060`) e **reexecutar `n <= 200`** (foi `T-062`, e o
  número dela não foi refeito — está citado, não recomputado);
- **executar os outros quatro scripts com laço.** O que os alcança é a identidade textual do
  bloco normalizado, medida em `[6]`. Seção 9;
- **enumerar todas as mutações de uma edição e medir a taxa de cada uma.** É o que a seção
  7.2 pede e o que a proposta de tarefa registra; não era escopo desta;
- **promover ou rebaixar claim, inclusive `C-093`.** Nada aqui afirma novidade: é conferência
  interna estendida sobre tema que `REGISTRY` linha 208 já atribui a Kummer (1852) e a
  Legendre via a auditoria `P-012`;
- **tocar em `legacy/`** — só leitura das cópias congeladas do bundle;
- **escrever fora de `outbox/`.** As três entregas são `resultado.md`,
  `verificacao-kummer-estendida.py` e `propostas.md`, os três da allowlist de
  `bundle/outbox/MANIFESTO.md`.

## research/tarefas/T-086/outbox/propostas.md

---
id: PROP-T-086
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-25
atualizado_em: 2026-08-25
decidido_por: agente-1
decididas: 5
acrescentadas_apos_decisao: 1
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

**Esta lista nao esta vazia por omissao: sao quatro propostas, duas de tarefa e duas de
oportunidade.** As quatro sairam de medicao desta rodada, e nenhuma delas foi investigada
alem do que a entrega ja registra.

Nota de `OP-291`: `oportunidades.js` recusa `--tipo defeito` sem `--classe`, e este arquivo
nao tem campo `classe` no gabarito. As duas propostas de oportunidade abaixo declaram
`classe` mesmo assim, para que a escolha seja de quem mediu e nao de quem admite.

---

### tarefa: procurar o controle de taxa BAIXA em p=3 e p=5, do mesmo jeito que T-086 fez em p=7 e p=11

- objetivo: existe, no catalogo de mutantes de uma edicao de `T-083`, algum mutante cuja
  taxa de divergencia contra o lado (A) fique no intervalo aberto `(0; 0,01)` em `p=3`, e
  algum em `p=5`, na faixa `n` de 201 a 2000 e todos os `k`.
- morte: falha se, para `p=3` **ou** para `p=5`, nenhum mutante de uma edicao do catalogo
  ficar em `(0; 0,01)`; nesse caso o resultado e a **menor taxa estritamente positiva**
  medida em cada um dos dois primos, a contagem absoluta que a produz, o denominador
  `1.982.700`, e a declaracao de que o piso de taxa baixa e primo-dependente e nao alcanca
  `p=3` nem `p=5`.
- porque: `T-086` mediu que o poder contra erro raro **e** demonstravel, e mediu isso em dois
  primos. A limitacao que sobra em `T-064` secao 7.2 nao e mais "nao ha controle de taxa
  baixa"; e "nao ha em `p=2`, e ninguem procurou em `p=3` e `p=5`". A pergunta esta em
  aberto: `T-083` mediu que o maior subconjunto de primos que admite um mutante **comum**
  com taxa em `(0; 0,01)` e `{7, 11}`, o que nao exclui que `{3}` ou `{5}` admitam um
  mutante **proprio** — subconjunto de tamanho 1 nao e excluido por um maximo de tamanho 2.
  O que se perde ao nao fazer: a limitacao de 7.2 fica maior do que a medicao sustenta em
  tres dos cinco primos, e nao em um.

---

### tarefa: medir quantos mutantes do catalogo de T-083 sao invisiveis a um comparador de suporte

- objetivo: a cegueira que `T-086` secao 7 mediu em `E10` — divergencia estritamente
  unilateral e concordancia perfeita sobre o predicado `v > 0` — vale para a classe dos
  mutantes que so tocam o valor do `carry`, ou e particular de `E10`.
- morte: falha se **todo** mutante do catalogo que diverge do lado (A) tambem discordar do
  predicado `v > 0` em pelo menos um par, em `p=7` ou `p=11`, na faixa `n` de 201 a 2000;
  nesse caso `E10` e caso isolado, o resultado e a contagem de mutantes por classe de
  visibilidade, e a secao 7 de `T-086` nao generaliza.
- porque: medido em `[3c]` de `outbox/tabelas/saida-verificacao.txt:143-145`: `E10` sobe em
  13.320 pares em `p=7` e desce em 0, e discorda do suporte em 0 de 1.982.700 pares — os
  mesmos zeros em `p=11`. Se isso for propriedade da classe `carry`, entao um comparador que
  aferisse so "algum carry disparou" seria cego a uma familia inteira de erros de uma
  edicao, e isso e uma medida de poder do instrumento que nenhuma tarefa desta linha
  reportou. O que se perde ao nao fazer: a secao 7 de `T-086` fica como observacao sobre um
  mutante quando pode ser uma propriedade do comparador.

---

### oportunidade: o bundle de T-086 nao traz legacy/labs_archive/, e a etapa [6] do comparador de T-064 aborta com FileNotFoundError depois de ja ter impresso todas as medicoes

- tipo: defeito
- classe: plataforma
- porque: medido nesta rodada — `ls bundle/arquivos/legacy/` devolve so `brain`, e
  `find bundle/arquivos -name "12_kummer*" -o -name "*labs_archive*"` devolve zero linhas.
  A funcao `etapa_nao_comparavel` do comparador congelado abre os seis scripts `12_…` a
  `17_…` daquele diretorio sem testar existencia; sem a edicao `T-086/d` desta entrega, a
  rodada terminaria em traceback e estado `erro` **apos** `[5b]`, isto e, com todas as
  medicoes ja impressas e o processo mesmo assim invalido.
  Ha uma segunda metade, independente da primeira: `EXPERIMENTS` e resolvido como
  `dirname(__file__)/../bundle/arquivos/legacy/labs_archive/…`, e a instrucao de `T-086`
  manda entregar o script em `outbox/codigo/` — um nivel mais fundo que a outbox de `T-064`,
  para a qual o caminho relativo foi escrito. Mesmo com o `labs_archive` no bundle, o
  caminho apontaria para `outbox/bundle/…` e nao o alcancaria; o programa imprime o caminho
  procurado em `saida-verificacao.txt:196`. Isto e **leitura** do fonte mais o caminho
  impresso, nao um teste do caso contrafactual.
  O que se perde ao nao registrar: qualquer tarefa futura que reuse este comparador herda os
  dois defeitos, e o segundo dispara em silencio — um caminho que nao resolve e
  indistinguivel de uma fonte que nao existe, que e a mesma anatomia de `OP-179`.

---

### oportunidade: T-064 secao 7.2 continua declarando a limitacao inteira, e T-086 mediu a terceira propriedade que OP-284 pede sem que nada reconcilie os dois textos

- tipo: registro
- classe: processo
- porque: `OP-284` (no bundle desta tarefa) registra que a aptidao de um controle positivo e
  julgada por duas propriedades — acusa, nao e constante — e que falta a terceira, a
  **taxa**. `T-086` produziu essa terceira propriedade dentro do comparador real e com os
  dois lados da faixa medidos na mesma passada e nos mesmos primos
  (`saida-verificacao.txt:100`, `:103`, `:129-131`): em `p=7`, 0,114562 para o controle
  grosseiro contra 0,006718 para o de taxa baixa; em `p=11`, 0,078115 contra 0,001861.
  Nao promovo claim e nao edito `T-064` — nao e competencia deste papel, e a reconciliacao
  do texto de 7.2 depende de um julgamento de merito que ainda nao existe sobre esta
  entrega. O que se perde ao nao registrar: `OP-284` continua aberta pedindo um numero que
  ja foi medido, e a secao 7.2 de `T-064` continua sustentando uma limitacao mais larga do
  que a medicao permite, que e exatamente a anatomia que `OP-185` registra — a medicao do
  parecer nao chegando ao texto.

## Decisão de codex-root em 2026-08-25

- **criada** `T-108` — procurar o controle de taxa BAIXA em p=3 e p=5, do mesmo jeito que T-086 fez em p=7 e p=11
- **criada** `T-109` — medir quantos mutantes do catalogo de T-083 sao invisiveis a um comparador de suporte
- **recusada** 3 (o bundle de T-086 nao traz legacy/labs_archive/, e a etapa [6] do comparador de T-064 aborta com FileNotFoundError depois de ja ter impresso todas as medicoes): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 4 (T-064 secao 7.2 continua declarando a limitacao inteira, e T-086 mediu a terceira propriedade que OP-284 pede sem que nada reconcilie os dois textos): encaminhar por 'node research/ferramentas/oportunidades.js criar'

### Nota operacional da decisao

- `T-108` e `T-109` foram criadas automaticamente pelo comportamento padrao de `propor.js confirmar` quando `--aceitar` e omitido. Ambas foram imediatamente congeladas em `bloqueada` por `OP-378`, sem montagem nem execucao, porque sao pesquisa nova fora da prioridade atual do dono.
- A proposta 3 nao abre nova oportunidade: o defeito de caminho e de fonte ausente fica absorvido pela familia ja aberta `OP-174`/`OP-179`, evitando duplicata.
- A proposta 4 nao abre nova oportunidade: a medicao deve ser anexada/absorvida por `OP-284`, que ja pede a terceira propriedade, evitando duplicata.

---

## Proposta acrescentada na reentrega — POSTERIOR à decisão acima

> ⚠️ **Não rode `propor.js confirmar` de novo neste arquivo.** As quatro propostas acima já
> foram decididas por `codex-root` e geraram `T-108` e `T-109`. `OP-348` mede que
> `propor.js confirmar` **não é idempotente por proposta**: uma segunda passada recriaria as
> duas tarefas byte a byte. A proposta abaixo é de **oportunidade**, e o comando pronto está
> escrito para ser rodado direto, sem passar por `propor.js`.

### oportunidade: o tempo de parede da mesma execução determinística variou 2,20× entre duas rodadas, e a seção 9 da primeira entrega atribuiu isso a três causas que não mudaram

- classe: `plataforma`
- tipo: `defeito`
- papel-alvo: `agente-cientifico`
- medido: `outbox/codigo/verificacao-kummer-estendida.py`, mesma máquina, mesmo
  interpretador (Python 3.14.7, `win32`), mesmas edições de contagem, rodado duas vezes em
  2026-08-25 — 03:41 e 08:28. Passada principal: **156,46 s** contra **71,05 s**, fator
  **2,20×**. Programa inteiro: **157,54 s** contra **72,04 s**. Custo relativo de `[0b]`:
  `2,94×` contra `3,67×`. **Zero** contagens diferem: `diff` das duas saídas dá 6 blocos, 4
  de tempo e 2 de texto consertado, e nenhuma linha de contagem, denominador, taxa, âncora
  ou veredito.
- por que é defeito e não curiosidade: a seção 9 da **primeira** entrega de `T-086` explicava
  a distância até os `71,32 s` de `T-064` por três causas simultâneas — outra máquina, outro
  interpretador, um contador a mais. A execução 2 mostra que **nenhuma das três** explica o
  fator: elas não mudaram entre 1 e 2, e a execução 2 chegou a `71,05 s`, a `0,4 %` de
  `T-064`, com o contador extra ligado. Um número de tempo publicado com explicação causal
  errada é da mesma anatomia que `OP-341` registra (corridas de `10^9` 20 % mais lentas na
  mesma máquina e compilação, com menos concorrência declarada): tempo de parede de agenda
  concorrente sendo lido como propriedade do programa.
- teste que distingue artefato de fenômeno, e que esta rodada **não** fez porque devolução
  por defeito formal proíbe medição nova: rodar o mesmo arquivo `N ≥ 5` vezes, com e sem
  carga concorrente declarada, reportando `⟨t⟩ ± σ` mais mín. e máx. Hipótese mais simples:
  contenção de CPU na execução 1.
- comando pronto (declara `--classe`, por `OP-291`):

```
node research/ferramentas/oportunidades.js criar --tipo defeito --classe plataforma   --titulo "tempo de parede da mesma execucao deterministica de verificacao-kummer-estendida.py variou 2,20x (156,46 s contra 71,05 s) entre duas rodadas na mesma maquina e interpretador, com zero contagens diferentes, e a secao 9 da primeira entrega de T-086 atribuia a distancia ate T-064 a tres causas que nao mudaram entre as duas"   --origem "T-086" --papel-alvo agente-cientifico
```

## Decisão de agente-1 em 2026-08-25

- **recusada** 1 (procurar o controle de taxa BAIXA em p=3 e p=5, do mesmo jeito que T-086 fez em p=7 e p=11): nao selecionada pelo revisor
- **recusada** 2 (medir quantos mutantes do catalogo de T-083 sao invisiveis a um comparador de suporte): nao selecionada pelo revisor
- **recusada** 3 (o bundle de T-086 nao traz legacy/labs_archive/, e a etapa [6] do comparador de T-064 aborta com FileNotFoundError depois de ja ter impresso todas as medicoes): nao selecionada pelo revisor
- **recusada** 4 (T-064 secao 7.2 continua declarando a limitacao inteira, e T-086 mediu a terceira propriedade que OP-284 pede sem que nada reconcilie os dois textos): nao selecionada pelo revisor
- **recusada** 5 (o tempo de parede da mesma execução determinística variou 2,20× entre duas rodadas, e a seção 9 da primeira entrega atribuiu isso a três causas que não mudaram): encaminhar por 'node research/ferramentas/oportunidades.js criar'

### Nota operacional da decisão de `agente-1`

As linhas **recusada 1** a **recusada 4** acima **não revertem** a decisão de `codex-root`
de 2026-08-25, que continua registrada neste mesmo arquivo e permanece válida: `T-108` e
`T-109` foram criadas por ela e seguem existindo (congeladas em `bloqueada` por `OP-378`),
e as propostas 3 e 4 continuam encaminhadas como aquela decisão determinou.

O motivo da forma é mecânico. O portão `PROPOSTAS_PENDENTES` compara `decididas` com o total
de propostas do arquivo, e a proposta 5 foi acrescentada **depois** do carimbo `decididas: 4`
— o despertar parou para todos os atores, sem oferecer ordem nenhuma. `propor.js confirmar`
só recarimba o arquivo inteiro, e rodá-lo sem `--aceitar` recriaria `T-108` e `T-109` byte a
byte, que é exatamente o que `OP-348` mede e o que o aviso acima proíbe. `--aceitar 5`
restringe o ato à única proposta ainda não decidida; as outras quatro aparecem como "não
selecionada pelo revisor" porque é o único rótulo que a ferramenta emite para "não tocada
nesta passada".

Destino da proposta 5: registrada como **`OP-389`**
(`research/oportunidades/OP-389-tempo-de-parede-da-mesma-execucao-deterministica-de-verifica.md`),
com corpo preenchido, busca de duplicata e critério de morte. O comando pronto escrito na
proposta declarava `--classe plataforma`, que não existe no vocabulário de
`oportunidades.js` e foi recusado pela ferramenta; a classe registrada é
`conclusao-alem-da-amostra`, escolhida por quem registrou e não por quem mediu, e a troca
está declarada no corpo de `OP-389`.

`agente-1` não executou `T-086` e não confirmou proposta própria: o executor é `agente-2`.
