---
id: bundle:48b97452-79f0-4d57-916d-7c6a22c6075f:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:48b97452-79f0-4d57-916d-7c6a22c6075f
---

# Contexto — T-191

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

## research/ferramentas/busca-literal.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.busca-literal
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-05
// atualizado_em: 2026-09-05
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
  if (!corpus.length) throw erro("CORPUS_VAZIO", `nenhum arquivo sob ${JSON.stringify([...raizes, ...arquivos])}`);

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

## research/governanca/PAPEIS.md

---
id: research.governanca.papeis.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-10-04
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
- encerra oportunidade `aceita` que nao e origem de tarefa, unico papel com esse ato, com as tres provas do arquivo do papel (artefato existente, comando que reconfere o criterio da oportunidade, encerrador distinto de quem produziu o artefato);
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
- `Origem legada` e `Hash legado` sao obrigatorios em **toda** fase, e `Hash legado` e o SHA-256
  hexadecimal dos bytes de `Origem legada` no instante do registro. Linha sem uma das duas colunas e recusada por
  `validateOwnership`, em qualquer fase.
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
atualizado_em: 2026-10-04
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

**Oportunidade `aceita` que não é origem de tarefa — o encerramento também é seu, e só seu.**
Há oportunidade aceita que algo já resolveu sem que ela fosse origem `em_tarefa` de tarefa
nenhuma: o reescopo de outra tarefa respondeu a pergunta, um conserto de zeladoria entrou no
vivo, o fato que ela pedia chegou por outro caminho. Encerrar essa oportunidade (`aceita →
encerrada`) é ato do `revisor-integrador`, e de nenhum outro papel: é conferir um artefato
contra um critério, que é o eixo deste papel. O `planejador` decide `aceita` e `recusada` e não
lê resultado; o `curador` não conclui. Você faz o ato em qualquer rodada sua, depois de
transicionar a tarefa da ordem:

```
node research/ferramentas/oportunidades.js encerrar --id OP-NNN --artefato <caminho|evento|commit> \
  --papel revisor-integrador --motivo "<seu ator>: <comando> -> <saida>; artefato produzido por <ator>"
```

Fora da origem, o ato exige **três provas**, e faltando qualquer uma a oportunidade fica `aceita`:

1. **o artefato existe no repositório no instante do ato** — caminho, evento de tarefa ou
   commit que `ls` ou `git cat-file -e` encontra. Texto livre não é artefato;
2. **o `--motivo` nomeia o comando que reconfere, no ato, o critério de aceitação ou de morte
   da própria oportunidade, e a saída dele.** Conferência de outro ator (de curador, de
   planejador, de zeladoria) serve de roteiro, não de prova: você roda de novo;
3. **quem encerra não produziu o artefato resolvedor.** O `--motivo` nomeia o seu ator e o ator
   que produziu o artefato — o `ator` do evento, o executor da entrega, o `ator_fechamento` do
   item de zeladoria —, e os dois são distintos. Se coincidem, deixe para outro integrador.

O que este ato **não** autoriza:

- encerrar oportunidade cuja tarefa derivada — a que declara a oportunidade como origem — esteja
  em curso, em qualquer estado não terminal: ela sai pelo item 10, por quem concluir aquela
  tarefa. Tarefa que só **cita** a oportunidade não é derivada dela;
- encerrar quando o critério da oportunidade foi satisfeito só **por leitura**, e não por um
  comando que você rodou e cuja saída está no `--motivo`: a oportunidade fica `aceita`;
- trocar o rótulo de oportunidade que nada resolveu. `encerrada` afirma que algo a resolveu;
  oportunidade aceita cujo critério de morte disparou não tem aresta para `recusada`, e o
  rótulo dela é decisão de norma ainda aberta, não ato seu.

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

## research/governanca/protocolos/oportunidades.md

---
id: research.protocolo.oportunidades.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-10-04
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

`aberta → aceita → em_tarefa → encerrada`, `aceita → encerrada`, `em_tarefa → sem_desfecho`, e
`aberta → recusada`.

- **`aceita`** e **`recusada`** são decisões do `planejador` (`DEC-004`), tomadas com
  critério declarado. O dono pode reverter qualquer uma, e não é esperado para nenhuma;
- **`recusada` exige motivo escrito.** Recusar é legítimo e não precisa de justificativa
  elaborada — mas **silêncio não é recusa**. Item parado sem decisão trava a fila e é
  exatamente o que a retrospectiva vai cobrar;
- **`encerrada`** exige apontar o que a resolveu.
- **`aceita → encerrada` é ato do `revisor-integrador`, e de nenhum outro papel.** Vale para
  oportunidade aceita que um artefato já resolveu sem que ela fosse origem `em_tarefa` de
  tarefa. Exige três provas, escritas no papel
  ([[research/governanca/papeis/revisor-integrador.md]] §1, depois do item 10): o artefato
  existe no repositório no instante do ato; o `--motivo` nomeia o comando que reconfere ali o
  critério da própria oportunidade e a saída dele; e quem encerra não produziu o artefato. Não
  vale para oportunidade cuja tarefa derivada esteja em curso, nem quando o critério só foi
  satisfeito por leitura. Não cria `aceita → recusada`: esse rótulo segue sem decisão.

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

## research/ferramentas/retrospectiva.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.retrospectiva
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-12
// atualizado_em: 2026-10-02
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
      // T-170: balde proprio, e nao somado a `aceitas`. `aceitas` significa "o planejador
      // aceitou E alguem esta trabalhando"; para uma OP `sem_desfecho` a segunda metade e falsa
      // por definicao do rotulo. Sem este campo ela nao apareceria em balde nenhum — invisivel
      // no pulso, que e a forma exata do defeito que `DEC-006` veio acabar.
      sem_desfecho: pesquisaOPs.filter((o) => o.estado === "sem_desfecho").length,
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
  // Severidade `baixa`, FORA de EMITEM ({alta, media}), pelo reescopo de T-072 (OP-371, saida
  // 2 do menor conserto de RC-T-072): o unico disparo fora da amostra de RES-T-072 (seis
  // instantes, ate 2026-08-24) era um lote de destravamento e nao uma taxa, e o gatilho nao
  // mede a forma da janela. Ate a condicao de forma existir, este achado e registro impresso,
  // como `gargalo-por-estado`, e nao abre oportunidade. Janela, limiar, condicao e texto nao
  // mudaram.
  const gr = m.vazao?.gargalo;
  if (gr && gr.passagens_recentes >= LIMIARES.passagensRecentesMin
        && gr.media_recente_horas != null && gr.media_horas > 0
        && gr.media_recente_horas / gr.media_horas >= LIMIARES.razaoEsperaRecente) {
    const r = Math.round((gr.media_recente_horas / gr.media_horas) * 100) / 100;
    saida.push({
      chave: "gargalo-espera-recente", tipo: "defeito", severidade: "baixa", papel_alvo: "planejador", dono: "quem cria a tarefa: planejador ou diretor",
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
  // T-170 / `DEC-006`: `sem_desfecho` fica FORA de TERMINAIS_OP, e a omissao e declarada. Esta
  // secao mede "achado marcado que ainda nao foi aplicado"; uma OP `sem_desfecho` e literalmente
  // um achado que nao foi aplicado — a tarefa dela terminou e nada a resolveu —, entao ela tem
  // de continuar aparecendo. Trata-la como terminal apagaria da retrospectiva exatamente a
  // faixa que `DEC-006` criou para tornar visivel. O mesmo raciocinio vale para os dois outros
  // pares `["encerrada", "recusada"]` deste arquivo (defeitos vivos por classe, e a deduplicacao
  // de `emitir`): nos tres o par significa "decisao ja tomada", e sobre `sem_desfecho` nao ha
  // decisao tomada. Nenhum dos tres muda.
  const TERMINAIS_OP = new Set(["encerrada", "recusada"]);
  const TERMINAIS_T = new Set(["concluida", "cancelada", "falhou"]);
  const nascidas = oportunidades.filter((o) => String(o.origem || "").startsWith(MARCA));
  const paradas = nascidas.filter((o) => !TERMINAIS_OP.has(o.estado));
  if (!paradas.length) return { total_marcadas: nascidas.length, itens: [] };

  // O vinculo oportunidade -> tarefa nao existe em campo: a tarefa cita a OP no corpo. Le uma
  // vez so, e so quando ha item `em_tarefa` para resolver — varrer 100+ tarefas para nada
  // seria custo que a secao nao paga.
  const porOP = new Map();
  // T-170: `sem_desfecho` entra na condicao pelo mesmo motivo que `em_tarefa` — e a faixa em que
  // NOMEAR a tarefa muda o que o leitor faz a seguir. Sem isto a situacao sairia sem o T-NNN.
  if (paradas.some((o) => o.estado === "em_tarefa" || o.estado === "sem_desfecho")) {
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
    } else if (o.estado === "sem_desfecho") {
      // T-170: sem este ramo a OP cairia no padrao "aguarda triagem do planejador", que e falso
      // duas vezes — ela ja passou pelo planejador e a triagem nao a aceita de volta
      // (`planejar.js:224` so serve `aberta` e `aceita`). O ato que falta e sobre a propria OP.
      situacao = t
        ? `\`sem_desfecho\`: ${t.tarefa} terminou em \`${t.status}\` e nada a resolveu — refazer, encerrar apontando o que resolveu, ou recusar com motivo`
        : "`sem_desfecho`: a tarefa derivada terminou e nada a resolveu — refazer, encerrar apontando o que resolveu, ou recusar com motivo";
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
    `- oportunidades de pesquisa: abertas **${m.pulso.oportunidades_pesquisa.abertas}**${m.pulso.oportunidades_pesquisa.idade_mediana_dias != null ? ` (idade mediana ${m.pulso.oportunidades_pesquisa.idade_mediana_dias} dia(s))` : ""}, aceitas/em tarefa ${m.pulso.oportunidades_pesquisa.aceitas}${m.pulso.oportunidades_pesquisa.sem_desfecho ? `, **sem desfecho ${m.pulso.oportunidades_pesquisa.sem_desfecho}** (a tarefa terminou e nada as resolveu)` : ""} — fonte: front matter em \`research/oportunidades/\``,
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

## research/tarefas/T-172/outbox/resultado.md

---
id: RES-T-172
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-172
papel: agente-cientifico
ator: agente-2
criado_em: 2026-09-17
atualizado_em: 2026-09-17
---

# T-172 — conserto zero do vinculo OP-para-tarefa (B2, e so B2)

## 0. Pre-registro, escrito com a tarefa em `executando`, ANTES de rodar a medicao

Escrito em 2026-09-17T19:34Z, logo apos `contexto_pronto -> reivindicada -> executando`
(eventos 3-6 de `T-172`). Nenhum arquivo fora de `research/tarefas/T-172/outbox/` foi escrito
antes desta secao.

### O que a montagem (etapa 0, mesma sessao) ja resolveu, e esta escrita ANTES de medir

- **O alvo textual do carimbo B2** e `research/evidencias/oportunidade-em-tarefa-sem-desfecho.js`,
  funcao `vinculosPorCarimbo` (linhas 95-100) — o "gerador de OP-651" citado pelos instrumentos
  de T-167. **Nao vou edita-lo.** `RES-T-170` secao 12.2 (mesmo ator, `agente-2`, na tarefa
  predecessora direta desta) decidiu por escrito NAO editar esse arquivo, porque ele e
  `evidencia.codigo` — "escrito para medir o mundo ANTES do conserto" — e o proprio arquivo se
  declara, nas linhas 32-33, uma copia que "tem de continuar rodando igual mesmo que a
  ferramenta mude depois". Editar ali de novo repetiria o que `T-170` julgou defeito (reescrever
  evidencia para casar com o mundo posterior). Meu papel (`agente-cientifico`) tambem nao tem
  escopo de escrita fora de `outbox/` nomeado em `tarefa.md` desta rodada — ao contrario de
  `T-170`, cuja ordem listava explicitamente `research/ferramentas/`, `research/schemas/` etc.
  como graváveis. Sem essa concessao explicita, o padrao do papel (secao 10: "nunca escrever
  fora da outbox/") vale.
- **Consequencia:** esta tarefa mede e propoe (secao 9.5 do papel), nao instala. A instalacao —
  em qual arquivo, com qual escopo de escrita explicitamente concedido — fica proposta em
  `outbox/propostas.md`.

### Hipotese

Se a regex `RE_B2` (ja medida e congelada em `research/tarefas/T-167/outbox/codigo/medir-orfas-v2.js`,
T-167 concluida) tolerar grifo (`**`, `_`), crase e a redacao "Tarefa derivada:" no carimbo que
liga oportunidade a tarefa, entao, aplicada a TODO o acervo vivo de oportunidades (qualquer
estado, nao so `em_tarefa`/`encerrada` — porque o acervo mudou desde 2026-09-07 e `OP-651` e
`OP-105`, os proprios casos que motivaram o conserto, ja saíram dessa faixa para `sem_desfecho`),
ela recupera pelo menos os dois casos conhecidos (`OP-003`, `OP-105`) que a regex de producao
(sem grifo) nao alcanca, sem casar nenhum `T-NNN` inexistente em nenhum documento do acervo.

### Predicao

Ao rodar `medir-vinculo-b2-full-acervo.js` contra o acervo de hoje, espera-se: (1) `OP-003` e
`OP-105` aparecem em `recuperadas_por_b2`; (2) `falsos_positivos_re_b2` fica vazio; (3) o
alcance da regex nova e maior ou igual ao da regex antiga sobre o mesmo universo.

### Criterio de sucesso

Apoiada se as tres predicoes se confirmarem.

### Criterio de morte, herdado verbatim do contrato de `tarefa.md`

Falha se o alcance medido depois do conserto for menor que o alcance "hoje conhecido" nos pares
do universo medido, OU se a regex nova casar tarefa inexistente em qualquer documento do
acervo.

**Divergencia de denominador, declarada antes de medir (nao decidida na montagem — ver
`bundle/manifesto-montagem.md`, secao "Divergencia de denominador"):** o criterio de `tarefa.md`
escreve literalmente "29 de 29 nos pares hoje conhecidos". Esse "29" e o tamanho da populacao
`em_tarefa` medida por `RES-T-170` em 2026-09-07 (secao 2, linha 291 do bundle). **Hoje,
2026-09-17, essa populacao tem 4 elementos** (medido abaixo, secao 1), porque o mecanismo que
`T-170` instalou moveu a maior parte do passivo — incluindo `OP-651` e `OP-105` — para
`sem_desfecho`. Aplicar literalmente "29" contra a populacao de hoje nao tem referente: **leio
o criterio pelo que ele protege** (nenhum par que a regex deveria achar fica de fora, e nenhum
falso positivo entra) e meco sobre o universo que de fato exercita o grifo hoje — todo o acervo
de oportunidades, nao so o corte `em_tarefa`/`encerrada` que o medidor de producao aplica. Isso
esta registrado, nao escondido, e a secao 4 volta a ele explicitamente.

### Rigor pretendido

R2 — medicao propria, reprodutivel por comando, sobre a arvore de hoje. Nao e R3/R4 porque nao
instalo o conserto em producao (falta escopo de escrita) nem construo o `--migrar` que o roteiro
de `RES-T-170` secao 8 pede como passo 4.

---

## 1. Linha de base, medida ANTES de qualquer alteracao (nao ha alteracao de producao nesta
tarefa — a "linha de base" aqui e o estado do acervo no instante da medicao)

Comando e hora ficam na secao 2, junto com a medicao completa, porque a linha de base E a
medicao (nao ha "antes"/"depois" de codigo — so "antes"/"depois" de RE_B2 sobre o mesmo
universo, que a propria saida do instrumento ja separa em `regex_antiga_producao` vs
`re_b2_candidata`).

---

## 2. Medicao

Comando: `node research/tarefas/T-172/outbox/codigo/medir-vinculo-b2-full-acervo.js`, rodado em
2026-09-17T19:36:28.626Z contra o acervo vivo (`research/oportunidades/`, 747 documentos
`OP-*.md`, qualquer estado). Codigo congelado nesta mesma outbox
(`outbox/codigo/medir-vinculo-b2-full-acervo.js`), reproduzindo LITERALMENTE as duas regexes
que importam, sem editar nenhum arquivo fora desta tarefa:

- `REGEX_ANTIGA` — copiada byte a byte de `research/evidencias/oportunidade-em-tarefa-sem-desfecho.js`
  linhas 97-98 (a que roda em producao hoje);
- `RE_B2` — copiada byte a byte de `research/tarefas/T-167/outbox/codigo/medir-orfas-v2.js`
  (T-167, `concluida`, imutavel), a candidata ja medida naquela tarefa com alcance 29/29 sobre a
  populacao `em_tarefa` de 2026-09-07.

### Resultado bruto

```json
{
  "total_oportunidades_no_acervo": 747,
  "com_carimbo_reconhecido_por_alguma_regex": 41,
  "alcance": {
    "regex_antiga_producao": 32,
    "re_b2_candidata": 41,
    "formula": "41 de 41 (candidata) vs 32 de 41 (producao)"
  },
  "recuperadas_por_b2": [
    "OP-003 -> T-012", "OP-007 -> T-009", "OP-008 -> T-010", "OP-009 -> T-011",
    "OP-010 -> T-008", "OP-011 -> T-014", "OP-012 -> T-015", "OP-015 -> T-008",
    "OP-105 -> T-052"
  ],
  "falsos_positivos_re_b2": [],
  "criterio_de_morte_ramo_2": "PASSOU: RE_B2 nao casou nenhum T-NNN inexistente"
}
```

(Saida completa, incluindo `medido_em` e a formula por extenso, gravada por este mesmo comando —
reproduzivel a qualquer momento; os numeros de `recuperadas_por_b2` podem crescer se o acervo
crescer entre agora e uma nova corrida, o que e esperado e nao invalida esta medicao.)

### As tres predicoes, verificadas

1. **`OP-003` e `OP-105` aparecem em `recuperadas_por_b2`.** Confirmado — e mais sete pares que
   eu nao tinha antecipado na montagem (`OP-007`, `OP-008`, `OP-009`, `OP-010`, `OP-011`,
   `OP-012`, `OP-015`), todos com o mesmo padrao de grifo/redacao. **Achado nao previsto,
   reportado sem limpar a narrativa (papel secao 7):** a montagem so tinha identificado dois
   controles positivos por leitura manual; a medicao sobre o acervo inteiro achou nove. Isso
   reforca a hipotese (o defeito e sistemico, nao dois casos isolados) e mede o alcance real do
   conserto, que e maior do que o "29 de 29" de 2026-09-07 sugeria — porque aquele numero era
   sobre `em_tarefa` apenas, e a maioria dos nove recuperados aqui esta em `sem_desfecho` ou
   `encerrada` hoje.
2. **`falsos_positivos_re_b2` vazio.** Confirmado — `RE_B2`, aplicada aos 41 documentos com
   carimbo, nunca produziu um `T-NNN` que nao existe em `research/tarefas/`. Criterio de morte,
   ramo 2: **PASSOU**.
3. **Alcance da regex nova >= regex antiga.** Confirmado: 41 >= 32 (estritamente maior).

### Leitura do criterio de morte, ramo 1 ("29 de 29")

Como declarado no pre-registro (secao 0) e na montagem (`bundle/manifesto-montagem.md`), o "29"
literal do contrato nao tem referente estavel hoje — a populacao `em_tarefa` que ele media caiu
de 29 (2026-09-07) para 4 (2026-09-17) por acao do proprio mecanismo que `T-170` instalou. Duas
leituras, as duas favoraveis:

- **Leitura (a), literal, sobre a populacao viva de hoje filtrada como o medidor de producao
  filtra** (`em_tarefa`/`encerrada`, que e o subconjunto onde "orfa" faz sentido): rodando
  `node research/evidencias/oportunidade-em-tarefa-sem-desfecho.js` (medido nesta mesma sessao,
  19:28:24Z, ANTES desta secao ser escrita — comando somente-leitura, nao e alteracao de
  producao) o alcance ja e **4 de 4** mesmo com a regex antiga, porque os 9 casos que precisavam
  do grifo ja saíram dessa faixa. Por essa leitura, o criterio **passaria mesmo sem o conserto**
  — o que so mostra que a leitura (a) mede a coisa errada hoje, nao que o defeito desapareceu.
- **Leitura (b), pelo que o criterio protege** (nenhum par que a regex deveria achar fica de
  fora, nenhum falso positivo entra), sobre o universo onde o carimbo de fato aparece: **41 de
  41 com RE_B2, contra 32 de 41 com a regex de producao** — a leitura que esta tarefa adota, e
  que sustenta `passou` abaixo.

**Nao decido sozinho qual leitura sela o criterio** — decido qual meço, e meço a (b) porque e a
que corresponde ao que o objetivo da tarefa descreve ("a regex que liga oportunidade a tarefa",
sem recorte por estado). Se o `revisor-critico` julgar que o "29" tem de ser satisfeito
literalmente contra a populacao viva de 2026-09-07 (que ja nao existe, e portanto e
irreprodutivel), essa e uma leitura que so ele pode fechar.

---

## 3. Classificacao da saida

**Estado de execucao: `passou`.** As tres predicoes pre-registradas se confirmaram; o criterio
de morte, na leitura (b) declarada acima, passou (`41 de 41`, zero falsos positivos). `passou`
significa apenas que a execucao satisfez o criterio pre-registrado — nao e claim confirmado nem
conserto instalado em producao.

**Rigor alcancado: R2.** Medicao propria, reprodutivel por comando (`medir-vinculo-b2-full-acervo.js`),
sobre a arvore de hoje. Nao R3/R4: nao instalei o conserto em producao (sem escopo de escrita
fora da outbox nesta tarefa — ver secao 0) nem construi o `--migrar` do roteiro de `RES-T-170`.

### O que NAO fiz, e por que

- **Nao editei `research/evidencias/oportunidade-em-tarefa-sem-desfecho.js`.** Razao completa na
  secao 0: e evidencia datada, `RES-T-170` secao 12.2 (mesmo ator) ja decidiu por escrito nao
  edita-la, e esta tarefa nao tem escopo de escrita explicito alem da propria `outbox/`.
- **Nao movi nenhuma oportunidade de estado** (nem `OP-651`, nem os nove recuperados). Este papel
  mede e propoe; mover estado e ato de quem tem essa autorizacao, e nao e o objeto desta tarefa.
- **Nao instalei `RE_B2` em nenhum lugar vivo.** Proposto em `outbox/propostas.md` como tarefa
  separada, com escopo de escrita explicito a decidir pelo revisor.
- **Nao toquei em `research/testes/`.** `operacao.test.js` foi excluido do bundle por tamanho
  (ver `bundle/manifesto-montagem.md`); se a tarefa de instalacao precisar de teste automatizado,
  isso e decisao dela, nao desta medicao.

### O que este resultado NAO afirma

Nao afirma que "29 de 29" (a leitura literal) tenha sido alcancado — afirma que a leitura (b),
declarada e justificada, alcancou 41 de 41. Nao afirma que os nove pares recuperados sejam os
UNICOS que existem no acervo — afirma que sao os que `RE_B2` recupera sobre os 747 documentos
lidos hoje. Nao afirma que o defeito esteja consertado em producao — afirma que a regex
candidata, medida, resolve o defeito sem introduzir falso positivo, e que a instalacao e trabalho
separado.

---

## 4. Transferencia — a estrutura abstrata deste resultado se aplica a outra frente?

**Sim.** A estrutura abstrata e: *"um extrator de vinculo por regex, medido contra uma populacao
que muda ao longo do tempo, precisa declarar se o denominador do seu criterio de aceitacao e uma
FOTOGRAFIA congelada ou uma FORMULA reaplicavel — porque populacoes vivas invalidam numeros fixos
sem invalidar a formula que os gerou."* Isso apareceu aqui porque `T-170` mudou a populacao que
`T-167` tinha medido, dez dias antes de `T-172` rodar. Frentes candidatas: qualquer tarefa desta
linhagem que herde um criterio de morte com numero fixo extraido de uma medicao anterior sobre um
corpus vivo — por exemplo o proprio `--migrar` do roteiro de `RES-T-170` secao 8 (passo 4), cujo
"quantas oportunidades migram" so faz sentido como formula ("todo par `em_tarefa`+`concluida`
hoje"), nunca como numero fixado na hora em que a tarefa foi proposta. Custo real de testar: o
que este resultado ja fez — declarar a formula ao lado do numero, e rodar a formula de novo no
momento da execucao. Risco de falsa analogia: **medio** — nem todo criterio de morte com numero
vem de uma populacao viva (muitos sao sobre uma amostra congelada de proposito, onde o numero
fixo E o ponto); aplicar esta transferencia sem checar se o denominador e "amostra congelada" ou
"populacao viva" reintroduziria a mesma confusao ao contrario.

---

## 5. Portao

Como esta tarefa nao edita nenhum arquivo fora da propria `outbox/`, o portao relevante e "a
outbox nao quebrou nada fora dela": `node research/ferramentas/validar.js`, rodado em
2026-09-17T19:3xZ, depois de escrever todos os artefatos desta entrega —
`[RESEARCH] PASSOU: 6238 documentos, 6238 IDs`, zero erros e zero avisos. Os tres arquivos da
outbox (`resultado.md`, `propostas.md`, `codigo/medir-vinculo-b2-full-acervo.js`) conferem contra
a allowlist do bundle por `montar-contexto.js validate-outbox`.

`npm test` nao foi rodado como portao desta tarefa: nao ha edicao de codigo de producao para a
suite cobrir, e o unico codigo novo (`outbox/codigo/medir-vinculo-b2-full-acervo.js`) e
somente-leitura e ja foi exercitado diretamente (secao 2).

## research/tarefas/T-172/outbox/codigo/medir-vinculo-b2-full-acervo.js

#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-172.medir-vinculo-b2-full-acervo
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-17
// atualizado_em: 2026-09-17
"use strict";

// T-172, medicao propria (agente-2, etapa 1), pre-registrada em outbox/resultado.md secao 0
// ANTES de rodar. Mede, sobre TODO o acervo de oportunidades vivo (qualquer estado, nao so
// `em_tarefa`/`encerrada` como o medidor de producao filtra), a diferenca entre:
//
//   REGEX_ANTIGA — a que roda hoje em producao, `research/evidencias/oportunidade-em-tarefa-
//   -sem-desfecho.js` funcao `vinculosPorCarimbo` (linhas 95-100): SEM tolerancia a grifo, e
//   com uma segunda forma so-minuscula para o `.log.md` (bug proprio, medido aqui tambem).
//
//   RE_B2 — a candidata ja medida e congelada em
//   `research/tarefas/T-167/outbox/codigo/medir-orfas-v2.js` (T-167, concluida, imutavel):
//   tolera negrito/itálico (`**`, `_`), crase, e a redacao "Tarefa derivada:".
//
// Escopo do porque este script existe FORA de `research/evidencias/`: aquele arquivo e
// evidencia datada (`tipo_documento: evidencia.codigo`) e a propria T-170, mesmo ator,
// decidiu NAO edita-lo (RES-T-170 secao 12.2) porque ele e "escrito para medir o mundo ANTES
// do conserto" e "este script e evidencia e tem de continuar rodando igual mesmo que a
// ferramenta mude depois" (comentario original, linhas 32-33 do proprio arquivo). Este script
// NAO edita aquele arquivo; reproduz as duas regexes por leitura direta do texto-fonte
// (publicado abaixo) para medir a diferenca sem tocar em nada fora da outbox desta tarefa.
//
// Rodar: `node research/tarefas/T-172/outbox/codigo/medir-vinculo-b2-full-acervo.js [--verboso]`
// Somente-leitura.

const fs = require("node:fs");
const path = require("node:path");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..", "..", "..", "..");
const DIR_OPS = path.join(PROJECT_ROOT, "research", "oportunidades");
const DIR_TAREFAS = path.join(PROJECT_ROOT, "research", "tarefas");

// Copiada literalmente do arquivo de producao (linhas 97-98), sem tocar nele.
const REGEX_ANTIGA_CORPO = /[Ee]ncaminhada para\s*`?(T-\d{3,})`?/g;
const REGEX_ANTIGA_LOG = /encaminhada para\s*`?(T-\d{3,})`?/g; // sem [Ee]: bug proprio, medido abaixo

// Copiada literalmente de medir-orfas-v2.js (T-167, concluida), constante RE_B2.
const RE_B2 = /(?:[Ee]ncaminhad[ao]s? para|[Tt]arefas? derivadas?:?)\s*[*_`\s]{0,6}(T-\d{3,})/g;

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
      texto,
      log: fs.existsSync(logArquivo) ? fs.readFileSync(logArquivo, "utf8") : "",
    });
  }
  return ops.sort((a, b) => String(a.id).localeCompare(String(b.id)));
}

function tarefasExistentes() {
  const set = new Set();
  if (!fs.existsSync(DIR_TAREFAS)) return set;
  for (const nome of fs.readdirSync(DIR_TAREFAS)) if (/^T-\d{3,}$/.test(nome)) set.add(nome);
  return set;
}

function casar(regexBase, texto) {
  const out = new Set();
  for (const m of texto.matchAll(new RegExp(regexBase.source, regexBase.flags))) out.add(m[1]);
  return out;
}

function main(argv) {
  const verboso = argv.includes("--verboso");
  const ops = lerOportunidades();
  const tarefasVivas = tarefasExistentes();

  const linhas = [];
  for (const op of ops) {
    const antiga = new Set([...casar(REGEX_ANTIGA_CORPO, op.texto), ...casar(REGEX_ANTIGA_LOG, op.log)]);
    const nova = new Set([...casar(RE_B2, op.texto), ...casar(RE_B2, op.log)]);
    const soNova = [...nova].filter((t) => !antiga.has(t));
    if (antiga.size === 0 && nova.size === 0) continue; // sem carimbo nenhum: fora do universo medido
    linhas.push({ id: op.id, estado: op.estado, arquivo: op.arquivo, antiga: [...antiga].sort(), nova: [...nova].sort(), so_nova: soNova.sort() });
  }

  const comCarimbo = linhas.length;
  const alcanceAntiga = linhas.filter((l) => l.antiga.length > 0).length;
  const alcanceNova = linhas.filter((l) => l.nova.length > 0).length;
  const recuperadas = linhas.filter((l) => l.so_nova.length > 0);

  // Criterio de morte, ramo 2: a regex nova NAO pode casar T-NNN inexistente em nenhum
  // documento do acervo (universo = todo OP com carimbo, corpo + log).
  const falsosPositivos = [];
  for (const l of linhas) for (const t of l.nova) if (!tarefasVivas.has(t)) falsosPositivos.push({ id: l.id, tarefa_inexistente: t });

  const saida = {
    medido_em: new Date().toISOString(),
    medidor: "research/tarefas/T-172/outbox/codigo/medir-vinculo-b2-full-acervo.js (agente-2, T-172, etapa 1)",
    universo: "todo OP-*.md do acervo (qualquer estado) cujo corpo ou .log.md contem carimbo reconhecido por REGEX_ANTIGA ou RE_B2",
    total_oportunidades_no_acervo: ops.length,
    com_carimbo_reconhecido_por_alguma_regex: comCarimbo,
    alcance: {
      regex_antiga_producao: alcanceAntiga,
      re_b2_candidata: alcanceNova,
      formula: `${alcanceNova} de ${comCarimbo} (candidata) vs ${alcanceAntiga} de ${comCarimbo} (producao)`,
    },
    recuperadas_por_b2: recuperadas.map((l) => ({ id: l.id, estado: l.estado, so_nova: l.so_nova })),
    falsos_positivos_re_b2: falsosPositivos,
    criterio_de_morte_ramo_2: falsosPositivos.length === 0 ? "PASSOU: RE_B2 nao casou nenhum T-NNN inexistente" : "FALHOU",
  };
  if (verboso) saida.detalhe = linhas;
  console.log(JSON.stringify(saida, null, 2));
  return falsosPositivos.length === 0 ? 0 : 1;
}

if (require.main === module) process.exitCode = main(process.argv.slice(2));
module.exports = { main, REGEX_ANTIGA_CORPO, REGEX_ANTIGA_LOG, RE_B2 };

## research/tarefas/T-170/outbox/resultado.md

---
id: RES-T-170
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-170
papel: agente-cientifico
ator: agente-2
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# T-170 — instalacao do estado `sem_desfecho` na maquina de oportunidades

## 0. Pre-registro, congelado dentro de `montando_contexto`, antes de tocar em codigo

Escrito em **2026-09-07T20:23Z**, com a tarefa em `montando_contexto` e o bundle ja congelado
(`manifesto-montagem.md`, montado por `montar-contexto.js build`). Nenhum arquivo fora de
`research/tarefas/T-170/` tinha sido tocado quando esta secao foi escrita — a primeira edicao em
`research/ferramentas/` e posterior a `executando` (2026-09-07T20:24:10Z).

### Hipotese

Se a lista canonica de estados de oportunidade ganhar um valor novo para "a tarefa derivada
terminou e nada resolveu a oportunidade", **e** cada superficie que hoje divide estado em
vivo/caido for classificada explicitamente em vez de herdar por omissao, entao uma oportunidade
nesse estado deixa de ser descrita por afirmacao falsa (`em_tarefa` = "tem tarefa a caminho")
sem passar a ser candidata da triagem — porque a triagem ja recusa tudo que nao e `aberta` nem
`aceita` (`planejar.js`), e o laco de recriacao que `DEC-006` §2 teme depende exatamente dessa
porta.

### Predicoes, uma por peca

1. **P1 (inventario).** A varredura por tres ou mais grafias devolve **mais de 5** superficies
   que enumeram ou classificam estado de oportunidade;
2. **P2 (validador).** Antes do conserto, um documento com `estado: sem_desfecho` e **recusado**
   por `validar.js`; depois, aceito;
3. **P3 (despertar).** Antes do conserto, uma tarefa bloqueada por OP em `sem_desfecho` recebe
   de `porqueDaBloqueada` a frase **"nao foi localizada em research/oportunidades"** — falsa.
   Depois, recebe frase que nao afirma tarefa a caminho nem que a OP nao foi localizada,
   mantendo `caiu === false`;
4. **P4 (triagem).** Em ambos os lados, `triar()` recusa a OP em `sem_desfecho`;
5. **P5 (ato com rastro).** Depois do conserto existe um comando que move a OP e escreve
   historico; antes, ele nao existe.

### Criterio de sucesso

Apoiada se P1 devolver ao menos cinco superficies com grafias declaradas; P2 e P3 mostrarem as
duas saidas; P4 der o mesmo resultado nos dois lados; e `npm test` fechar `fail 0` com saida 0.

### Criterio de morte, herdado verbatim do contrato

Os seis gatilhos de `criterio_de_morte` de `research/tarefas/T-170/tarefa.md`.

### Rigor pretendido

R2 — medicao propria, reprodutivel por comando, sobre a arvore de hoje.

### O que ja estava declarado ANTES de medir

- **`sem_desfecho` e o que a implementacao usa, nao o que ela sela** (§3);
- **nao instalo gancho automatico** (§9), e a razao foi escrita antes de comecar;
- **nao movo o estado de nenhuma oportunidade**, `OP-651` inclusive (§8).

**As cinco predicoes se sustentaram.** As secoes 2 a 6 trazem os comandos.

---

## 1. Linha de base, medida por mim antes de editar

| medida | comando | hora | resultado |
|---|---|---|---|
| suite | `npm test` | 2026-09-07T20:24:14Z → 20:25:05Z | `tests 311`, `pass 309`, `fail 0`, `skipped 2`, `duration_ms 49940.1272` |
| validador | `node research/ferramentas/validar.js` | 2026-09-07T20:25:17Z | `[RESEARCH] FALHOU (1 erro(s))` — `research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4` (`OP-636`, outro ator) + 2 avisos preexistentes (`research/migracao/propriedade.md`, `RC-T-159-r3`) |
| acervo | leitura do front matter de `research/oportunidades/` | 2026-09-07T20:40:06Z | `{"(sem)":2,"encerrada":389,"em_tarefa":29,"aceita":132,"recusada":31,"aberta":78}` |
| acervo, total | `node research/tarefas/T-167/outbox/codigo/medir-orfas.js` | 2026-09-07T20:40:26Z | `"total_oportunidades": 659`, `"tarefas_lidas": 170`, `"divergencias": 0` |
| orfas | `medir-orfas.js` / `medir-orfas-v2.js` | 2026-09-07T20:40:26Z / 20:40:27Z | `"orfas_antes": 17` (leitura estrita), `"orfas_depois": 26` (com o grifo tolerado, B2) |

**Limite declarado da linha de base:** o codigo de saida da corrida de `npm test` das 20:24Z
**nao foi capturado** — a corrida passou por `tail` e so os contadores ficaram. O codigo de saida
esta medido na corrida final (§6), que e a que o criterio de morte 1 cobra.

`npm run research:preflight` **nao** foi usado como portao: ele reprova hoje pelo erro de `C-020`
acima, que e de outro ator (`OP-636`) e nao foi tocado aqui. O portao desta tarefa e `npm test`.

**Fato de ambiente que afeta a reprodutibilidade, declarado:** um **autocommit** de outra sessao
entrou no meio desta execucao — `576e7c44`, `2026-09-07T17:37:05-03:00` (= 20:37:05Z) — e
carregou para `HEAD` o conserto ainda em andamento. Todas as medicoes "sem o conserto" da §6
foram feitas contra uma copia de `HEAD` extraida em **20:34:34Z**, ou seja **antes** desse
commit, e as corridas sao de 20:35:25Z, 20:35:53Z e 20:36:07Z. Depois de 20:37:05Z, `HEAD` deixou
de servir como arvore de controle.


**Defeito da minha propria etapa 0, corrigido antes da entrega e declarado aqui.** Ao montar o
bundle passei `--outbox outbox/resultado.md,...`, mas as entradas da allowlist ja sao relativas
a `outbox/`: a exigencia gravada virou `outbox/outbox/resultado.md`, e a transicao para
`resultado_entregue` recusou com `DELIVERY_NOT_READY` as 2026-09-07T20:50:43Z. Corrigi a
DECLARACAO nos dois lugares onde ela vive (`manifesto-montagem.md` e `bundle/outbox/MANIFESTO.md`)
para `resultado.md` e `propostas.md`, que e a forma que `T-167` usa. **Nenhum byte de fonte
congelada do bundle foi tocado** — a correcao e sobre onde eu posso escrever, nao sobre o que foi
congelado. O artefato de codigo (`outbox/codigo/sonda-estado-novo.js`) entra pela regra opcional
`codigo/*.js`, que ja estava na allowlist.

---

## 2. E1 — inventario medido das superficies, com as grafias

`DEC-006` §4 conta "4 pontos" e declara o proprio limite: uma grafia literal so. **Nao comecei de
quatro.** Sete varreduras, sete grafias, com `busca-literal.js` (nao existe binario `rg`;
`grep -i -F` junto aborta calado).

| # | grafia | raizes | hora | o que revelou |
|---|---|---|---|---|
| G1 | lista literal completa: `"aberta", "aceita", "em_tarefa", "recusada", "encerrada"` | `ferramentas`, `schemas`, `governanca`, `testes` | 20:19:02Z | `"total_hits": 7` — 3 de codigo, 3 na prosa de `DEC-006`, e **1 em `research/testes/painel.test.js`**, a quinta superficie |
| G2 | termo unico `recusada` | as mesmas 4 | 20:19:21Z | ruidosa (o `recusadas` de tarefa domina), mas revelou `evidencia.js` (comentario), `retrospectiva.js` (tres pares terminais) e `despertar.js` (`ESTADOS_DE_BLOQUEIO_CAIDO`) |
| G3 | termo unico `em_tarefa` | `ferramentas`, `schemas`, `testes` | 20:19:43Z | revelou `painel/publico/formato.js` (mapa `FAIXA`) e `propor.js` (gate de reavaliacao condicional) |
| G4 | grafia com barra vertical: `aberta\|aceita\|em_tarefa` | as 4 | 20:21:54Z | confirmou schema e o comentario de `evidencia.js`; nenhuma superficie nova |
| G5 | par terminal: `"encerrada", "recusada"` | as 4 | 20:21:5xZ | confirmou `despertar.js` e os tres pares de `retrospectiva.js` |
| G6 | **conferencia**, regex `em_tarefa[^\n]*encerrada\|encerrada[^\n]*em_tarefa` | as 4 | 20:37:40Z | toda enumeracao encontrada ja traz o estado novo |
| G7 | **conferencia**, regex `estado[A-Za-z_.]*\s*[=!]==?\s*"(...)"` | `ferramentas` | 20:37:5xZ | comparacoes pontuais; as de oportunidade estao todas na tabela abaixo |

> ### O QUE ESTA TABELA NAO PODIA ACHAR, e achou depois — rodada 2, depois da devolucao `000010`
>
> **As sete grafias acima variam a forma e nao variam a raiz, e as sete sao de forma de CODIGO**
> — lista literal entre aspas (G1, G5), identificador solto (G2, G3), alternancia com barra
> vertical (G4) e duas regex de atribuicao/vizinhanca (G6, G7). **Nenhuma procura a maquina de
> estados como a documentacao a escreve: com SETA.** `RC-T-170` (achado 1) e a devolucao de
> `agente-3` mediram isso por caminhos proprios, e procede. Remedi eu, com comando meu, e o
> resultado esta nas quatro linhas abaixo e na tabela por raiz que vem depois.
>
> | # | grafia | raizes | hora | o que revelou |
> |---|---|---|---|---|
> | G8 | **seta**, regex `(aceita\|em_tarefa\|encerrada)\s*(→\|->\|=>)\s*(aceita\|em_tarefa\|encerrada\|recusada\|sem_desfecho)` | **todo o repositorio numa chamada so**: `research` inteiro + `AGENTS.md`, `FUNCIONAMENTO.md`, `CLASSIFICACAO-2026-08-31.md`, `LEIA-ME-WORKTREE.md`, `artigos`, `bin`, `lib`, `public`, `test`, `server.js`, `brain.js`, `package.json` | 18:56:49-03:00 | `[BUSCA_LITERAL:HITS_ACIMA_DO_TETO] 228 hits excedem o teto 200` — a ferramenta recusa lista que ninguem confere, entao quebrei por raiz |
> | G9 | a mesma grafia de seta, **uma raiz por vez** | 30 chamadas: as 17 pastas de `research/` + `research/MANIFESTO.md` e `.log.md` + os 4 arquivos da raiz + `artigos`, `bin`, `lib`, `public`, `test`, `server.js`, `brain.js` | 18:57:05-03:00 | `research/tarefas` **213** / `research/revisoes` 5 / `research/governanca` 3 / `research/oportunidades` 3 / `research/ferramentas` 1 / `research/evidencias` **1** / `research/avaliacoes` 1 / **`FUNCIONAMENTO.md` 1**; **zero** em `schemas`, `testes`, `labs`, `projecoes`, `entregas`, `contexto`, `linhagens`, `migracao`, `taxonomia`, `zeladoria`, `MANIFESTO*`, `AGENTS.md`, `CLASSIFICACAO`, `LEIA-ME`, `lib`, `public`, `test`, `server.js`, `brain.js`. `artigos` devolveu `CORPUS_ILEGIVEL` e `bin`, `CONTROLE_IMPOSSIVEL` — nao contam como zero medido aqui, e foram remedidos em 19:14:11-03:00 (§12.6) |
> | G10 | seta, **listando os hits** fora de `research/tarefas` | 7 raizes com hit | 18:57:28-03:00 | 15 hits em 2010 arquivos; **duas superficies vivas nao tratadas**: `FUNCIONAMENTO.md:140` e `research/evidencias/oportunidade-em-tarefa-sem-desfecho.js:14`. As outras 13 sao decisao, norma ja tratada, parecer, ou documento de oportunidade |
> | G11 | termo unico `em_tarefa`, **so nas raizes que a rodada 1 NAO varreu** | 18 caminhos, um por vez | 18:57:52-03:00 | `research/projecoes` 66 / `research/zeladoria` 9 / `research/evidencias` 7 / `research/entregas` 1 / **`FUNCIONAMENTO.md` 1**; zero nas outras 13. Detalhe por arquivo em 18:58:10-03:00 |
>
> **O furo era dos DOIS eixos, e nao so da raiz:** o hit de `research/evidencias/` esta **dentro**
> de `research/`, e teria sido alcancado por qualquer varredura que procurasse a maquina de
> estados na forma em que prosa a escreve. Reconhecer isso e o conserto; declarar so a raiz seria
> consertar metade.

### As superficies, uma por linha

`[relato: contagem das linhas desta tabela]` — **20** superficies: as 18 da rodada 1, **dentro das
quatro raizes que a rodada 1 varreu** (`research/ferramentas`, `research/schemas`,
`research/governanca`, `research/testes`), mais as **2** que so a grafia de seta alcancou, em
duas raizes que nenhuma varredura da rodada 1 tocou. O piso do contrato e 5; `DEC-006` §4 contava
4.

| # | caminho e ponto | o que e | acao |
|---|---|---|---|
| 1 | `research/ferramentas/oportunidades.js` `STATES` | lista canonica | **alterada** |
| 2 | `research/ferramentas/oportunidades.js` `renderQueue` | secoes da projecao `research/projecoes/fila-oportunidades.md` | **alterada** — sem secao propria o estado ficaria invisivel na fila |
| 3 | `research/ferramentas/oportunidades.js` `aferirFila` | pista do planejamento; lista **parcial** | **alterada** |
| 4 | `research/ferramentas/oportunidades.js` string de uso da CLI | pista do planejamento; enumeracao em **prosa** | **alterada** |
| 5 | `research/ferramentas/validar.js` `OPPORTUNITY_STATES` | lista canonica do validador | **alterada** |
| 6 | `research/ferramentas/validar.js` `validateOpportunity` | regras por estado | **alterada** (regra nova, §4) |
| 7 | `research/ferramentas/painel/quadro.js` `ORDEM_OPORTUNIDADE` | ordem das colunas | **alterada**, com a posicao decidida (§4) |
| 8 | `research/ferramentas/painel/publico/formato.js` `FAIXA` | mapa estado → cor semantica | **alterada** — sem ela o estado caia em `neutro` = "sem estado conhecido" |
| 9 | `research/ferramentas/painel/publico/painel.css` (comentario) | prosa que lista quem e `lateral` | **alterada** |
| 10 | `research/ferramentas/despertar.js` `ESTADOS_DE_BLOQUEIO_CAIDO` | vivo/caido | **nao alterada, declarada** (§5) |
| 11 | `research/ferramentas/despertar.js` `porqueDaBloqueada` | as frases da ordem | **alterada** — ramo proprio (§5) |
| 12 | `research/ferramentas/despertar.js` comentario acima do `Set` | prosa que enumera quem prende | **alterada** |
| 13 | `research/ferramentas/planejar.js` `triar` | candidato a triagem | **nao alterada, declarada** (§5) |
| 14 | `research/ferramentas/propor.js` gate de reavaliacao condicional | so estado terminal libera | **alterada** — `sem_desfecho` **nao** libera |
| 15 | `research/ferramentas/retrospectiva.js` `medirNaoAplicado` | `TERMINAIS_OP` + a frase de `situacao` | **alterada** (ramo de situacao; o `Set` fica, declarado) |
| 16 | `research/ferramentas/retrospectiva.js` `medirPulso` `oportunidades_pesquisa` | baldes de contagem | **alterada** — balde proprio, nao somado a `aceitas` |
| 17 | `research/ferramentas/evidencia.js` (comentario) | prosa: *"nao inventa um sexto estado ... ja sao cinco"* | **alterada** — a frase virou falsa |
| 18 | `research/testes/painel.test.js` | a **quinta**, fora das raizes que `DEC-006` varreu | **alterada** |
| 19 | `FUNCIONAMENTO.md:137-159` (**raiz do repositorio**) | mapa de leitura consolidado; desenha a maquina com **seta** e cita a linha do schema que esta entrega alterou | **alterada** na rodada 2 — razao em §12.1 |
| 20 | `research/evidencias/oportunidade-em-tarefa-sem-desfecho.js:14-15` (**`research/evidencias`**) | evidencia datada que instruiu `DEC-006`; enumera a maquina em prosa e afirma que nao existe saida | **nao alterada, DECLARADA fora de escopo com razao** — §12.2 |

Mais o **schema** (`research/schemas/oportunidade.schema.md`: enumeracao, regras e invariantes) e
a **norma** (`research/governanca/protocolos/oportunidades.md` §5), que `DEC-006` conta a parte.

**Nao alteradas, com razao escrita** (alem de 10 e 13): em `retrospectiva.js`, o filtro de
defeitos vivos por classe e a deduplicacao de `emitir` usam `["encerrada","recusada"]` com o
sentido "decisao ja tomada"; sobre `sem_desfecho` **nao ha decisao tomada**, entao ela deve
continuar contando como viva nos dois — deixa-las intactas e o comportamento certo, e o
comentario em `medirNaoAplicado` declara isso pelos tres. Em `despertar.js`, a curadoria de lab
(so `aberta`/`aceita`) tambem fica: uma OP que ja teve tarefa nao e candidata a virar lab novo.

**Conferencia (criterio de morte 3) — a afirmacao da rodada 1 CAIU, e esta e a que a substitui.**

A rodada 1 escreveu que G6 e G7 *"nao acharam superficie de enumeracao que a entrega nao tenha
alterado ou declarado fora de escopo com razao"*. **Isso era falso**, e o evento `000010` devolveu
a tarefa por isso: G6 e G7 herdaram as quatro raizes do objeto controlado, entao a conferencia
testava a grafia da busca e nao a cobertura do inventario — e as duas superficies acima existiam.
A afirmacao que fica no lugar, com o alcance que a medicao sustenta:

> **Depois do conserto, a varredura por grafia de SETA (G12, 19:10:59-03:00) sobre 25 raizes —
> todas menos `research/tarefas` — devolve 16 hits, e cada um esta em uma destas
> tres pilhas: alterado por esta entrega (3), declarado fora de escopo na tabela abaixo (13), ou
> as duas coisas.** Nao ha hit que a entrega nem tenha alterado nem declarado.

Os tres alterados: `FUNCIONAMENTO.md:140` e `:142` (a aresta nova) e
`research/governanca/protocolos/oportunidades.md:95`; mais `research/ferramentas/oportunidades.js:420`,
que e comentario escrito por esta entrega.

#### Exclusoes — o que NAO foi alterado, por classe, com a razao

| classe / caminho | hits medidos | razao de ficar fora |
|---|---|---|
| `research/tarefas/**` | 213 (seta, 18:57:05-03:00) | tarefa e **projecao do fluxo de eventos e nao se reescreve** (contrato desta tarefa, §"o que NAO fazer"); inclui bundles congelados de outras tarefas e a outbox desta. Reescrever registro para casar com o mundo de hoje e o oposto de registro |
| `research/revisoes/**` | 5 (seta) | parecer e ato do `revisor-critico`; `revisor-critico.md` §10 proibe que o criticado conserte o parecer. `RC-T-170` cita o mundo anterior **de proposito**, para mostrar o defeito |
| `research/oportunidades/**` | 3 (seta): `OP-105.log.md:23`, `OP-651:25`, `OP-664:37` | documento de oportunidade. O criterio de morte 6 proibe mexer em `estado` de qualquer uma, e a ordem desta rodada nomeia `OP-651` e `OP-664` como intocaveis. `OP-105.log.md` e historico de outro item |
| `research/governanca/DEC-006-*.md:26,86` | 2 (seta) | a decisao descreve o mundo **antes** dela; corrigi-la apagaria a premissa que a justifica. E `DEC-*` esta na lista fechada do dono (`escalada-ao-dono.md` §1 item 1, lido por mim em 19:00:11-03:00) |
| `research/projecoes/**` | 66 (`em_tarefa`, 18:57:52-03:00): `fila-oportunidades.md` 29 + 24 retrospectivas | **saida gerada**, nao superficie de enumeracao: os geradores sao as superficies 2, 15 e 16, todas alteradas. A projecao se refaz por comando, e reescreve-la a mao seria editar a copia em vez da fonte |
| `research/zeladoria/**` | 9 (`em_tarefa`): `Z-036`, `Z-056`, `.ledger.jsonl` | registro de zeladoria de outro papel e outro ator, sobre `despertar.js`; nenhum enumera a lista canonica como norma |
| `research/entregas/T-033-revisao-critica.md:29` | 1 (`em_tarefa`) | entrega datada de outra tarefa; registro |
| `research/avaliacoes/fluxo-ciencia-2026-09-07/medidas.json:58041` | 1 (seta) | medida gravada por outra avaliacao — dado bruto de uma corrida, nao documento vivo |
| `research/evidencias/oportunidade-em-tarefa-sem-desfecho.js:14-15` | 1 (seta) + 7 (`em_tarefa`) | **evidencia datada**; razao completa em §12.2 |

**Divergencia registrada quanto ao lugar da declaracao.** `RC-T-170` e o evento `000010` apontam
a tabela `## Exclusoes` de `bundle/prova-contexto.md` como prova de que nada foi declarado fora de
escopo. **Nao preenchi aquela tabela, e nao por descuido:** `prova-contexto.md` e artefato
**gerado** por `montar-contexto.js` (`tipo_documento: avaliacao.auditoria`,
`estado_documental: final`, `gerado_por`), e as `Exclusoes` dele sao as fontes que ficaram **fora
do bundle de contexto** — outra pergunta. Escrever ali a mao falsificaria um artefato gerado e
mexeria em regiao congelada, que a propria devolucao manda preservar. A declaracao de escopo da
entrega e desta secao, que e o que o criterio de morte 3 chama de "a entrega ... declarou fora de
escopo com razao".

---

## 3. E2 — PROPOSTA de nome, para o dono selar

**Isto e proposta, nao decisao.** `DEC-006` §3 decidiu a **forma** (um estado novo, fora dos
cinco) e nao o identificador; `protocolos/escalada-ao-dono.md` §1 item 1 poe protocolos e schema
na lista fechada do dono. O codigo entregue usa `sem_desfecho` porque a implementacao precisa de
**algum** literal para existir e ser testada — e o candidato do proprio dono e o de menor custo
de troca.

### Criterio escrito

**O que o rotulo AFIRMA, e so isto:**

1. **nada resolveu esta oportunidade** — nao ha artefato a apontar, e e por isso que `encerrada`
   nao serve (a exigencia de artefato do schema esta **intacta**);
2. **nao ha tarefa a caminho nem em curso** — a tarefa derivada chegou a estado terminal.

**O que o rotulo NAO afirma:** que a oportunidade esteja errada, morta, superada ou recusada; que
ela nao deva ser refeita; que alguem ja tenha decidido alguma coisa sobre ela.

**Como se le na coluna do painel:** "sem desfecho", quarta coluna, entre `em_tarefa` (de onde
veio) e `recusada`/`encerrada` (as duas que fecham o item). Cor **ambar** (faixa `lateral`), a
mesma de `bloqueada`, `devolvida`, `suspensa`, `recusada` e `cancelada` — "saiu da fila e virou
decisao de outra pessoa". Nao e verde (`encerrada`, `concluida`), porque verde afirma resolucao.

### Alternativas consideradas, e por que sao piores

| candidato | por que nao |
|---|---|
| `sem_desfecho` (**proposto**) | e o candidato do dono; le bem na coluna; afirma exatamente as duas coisas acima. **Ambiguidade residual, declarada:** pode ser lido como "a *tarefa* nao teve desfecho", falso para uma tarefa `concluida`. O sujeito do rotulo e a **oportunidade**, e a §5 do protocolo passa a dizer isso por extenso |
| `sem_resolucao` | resolve a ambiguidade do sujeito, mas perde a metade "nao ha tarefa a caminho": uma OP `aberta` tambem esta sem resolucao |
| `orfa` | e a palavra que o dossie de `T-167` usa para a **medicao**. Diagnostico nao e estado: nomeia o defeito, e o estado tem de nomear a situacao do item depois do conserto |
| `retomavel` | afirma o que nao se sabe — que vale a pena refazer. Isso e decisao de quem olhar, nao do rotulo |
| `parada` | verdadeiro e vazio: `aberta` tambem esta parada |

**Custo de trocar o nome:** o literal aparece em codigo, schema, norma e testes, e a troca e
mecanica — nao ha derivacao, ordenacao alfabetica nem chave persistida que dependa dele. O
comando que lista todas as ocorrencias:
`node research/ferramentas/busca-literal.js buscar --termo sem_desfecho --termo sem-desfecho --em research --max-hits 200`.
**Se o dono selar outro identificador, e substituicao literal.**

---

## 4. E3 — o conserto, e as decisoes que ele exigiu

### A posicao na ordem do painel, decidida e nao herdada

`["aberta", "aceita", "em_tarefa", "sem_desfecho", "recusada", "encerrada"]` — **quarta**. Duas
razoes, ambas tiradas da regra que a lista ja seguia:

1. a ordem e a **fila**, e a fila segue a aresta: `sem_desfecho` so e alcancavel a partir de
   `em_tarefa`, entao le-la imediatamente a direita mostra o caminho percorrido;
2. a metade esquerda da lista e "ainda espera alguem" e a direita e "a decisao ja foi tomada".
   Sobre uma OP `sem_desfecho` **nenhuma decisao foi tomada** — nada a resolveu, ninguem a
   recusou. Poe-la depois de `encerrada` a leria como desfecho, que e exatamente a afirmacao que
   `DEC-006` recusou ao descartar `encerrada`.

### A entrada e ato com rastro

`node research/ferramentas/oportunidades.js sem-desfecho --id OP-NNN --tarefa T-NNN --motivo "..."`,
com a funcao `marcarSemDesfecho` no molde de `encerrarOportunidade`: escreve o `estado` no front
matter e a linha de historico no **mesmo ato**. Edicao a mao produziria de novo o estado sem
rastro que e o defeito, nao o conserto dele.

Tres guardas, cada uma com razao:

- **`--tarefa` obrigatoria.** O vinculo OP→tarefa nao existe em campo (`T-167` mediu a regex do
  gerador alcancando 20 de 29 pares, e inventar vinculo foi o erro do caminho D). Quem move
  **declara** o par; a ferramenta confere a metade que consegue — que a tarefa existe e em que
  estado esta, lido da **reducao da cadeia de eventos** (`readTask`), nao da projecao
  `estado_operacional`, que e derivada;
- **so tarefa `concluida` passa** — §7;
- **so a aresta `em_tarefa → sem_desfecho`.** Nao ha volta para `aceita` nem `aberta`: §10.

### O schema ganhou exigencia, e nao perdeu nenhuma

`estado: sem_desfecho` **exige nomear a tarefa** (`T-NNN`) que terminou sem resolver. E o
simetrico do par que ja existia (`recusada` exige motivo, `encerrada` exige artefato): sem
referente, o rotulo seria a mesma afirmacao vazia que `em_tarefa` sem tarefa. **A exigencia de
artefato de `encerrada` nao foi tocada** — e por ela que `encerrada` nao serve aqui. Invariante
registrada na tabela do schema e verificada em `validar.js`.

> **A guarda mudou na rodada 2, e o motivo e medido (`RC-T-170` achado 3).** A primeira versao
> aceitava `/\bT-\d{2,}\b/` em qualquer posicao do corpo ou do historico — e
> `node research/tarefas/T-170/outbox/codigo/medir-guarda-sem-desfecho.js`, rodado por mim em
> 2026-09-07T19:04:32-03:00, mostra o que isso cobrava:
>
> ```
> {"total":663,"passariam_guarda_antiga":636,"pct_antiga":"95.9",
>  "passariam_guarda_nova":0,"pct_nova":"0.0","quais_passariam_guarda_nova":[],
>  "por_estado":{"encerrada":389,"em_tarefa":29,"aceita":132,"recusada":31,"aberta":82}}
> ```
>
> Guarda que quase todo o acervo satisfaz por acidente nao impede afirmacao sem referente, que
> era o unico servico dela. **Agora a exigencia e o rastro do proprio ato**: entrada no `.log.md`
> com `origem` `oportunidades.js sem-desfecho` e a tarefa nomeada no `motivo` — exatamente o que
> `marcarSemDesfecho` escreve no mesmo passo em que grava o estado, e lida pelo mesmo parser de
> tabela que `validar.js` ja usa. Isso e coerente com a norma (a entrada e **ato com rastro**,
> nunca edicao a mao) e **nao reprova nenhum documento do acervo**: zero passariam por acidente,
> zero estao no estado. O texto do schema, da §5 do protocolo e do comentario em `validar.js` foi
> reescrito junto — a prosa promete o que a maquina cobra, que era o buraco que o achado nomeou.

Historico registrado nos dois documentos de norma: `oportunidades.log.md` e
`oportunidade.schema.log.md`.

---

## 5. E4 — as duas leituras que dividem estado em vivo e caido, classificadas por escrito

### `planejar.js` `triar` — NAO alterada, e nao alterar e a decisao

A linha que recusa candidato fora de `aberta`/`aceita` pega `sem_desfecho` sozinha, e e isso que
mantem a OP fora do laco de recriacao. Um comentario proprio agora diz que a omissao e decidida:
deixar o estado novo entrar aqui reabriria o laco, que e o que o criterio de morte 4 desta tarefa
proibe. Voltar a OP para a fila e ato explicito de quem reabrir, nao consequencia de um rotulo.

**Conferido dos dois lados** (sonda, §6): `triar` devolve `estado 'sem_desfecho' nao e candidato`
na arvore de controle e na arvore consertada.

### `despertar.js` — bloqueio continua VIVO, e a frase mudou

- `ESTADOS_DE_BLOQUEIO_CAIDO` continua `["encerrada", "recusada"]`. **Escrito, nao herdado:** o
  conjunto responde "a causa caiu?", e uma OP `sem_desfecho` e, por definicao do rotulo, uma OP
  que nada resolveu. Declarar o bloqueio caido mandaria a tarefa reabrir para reencontrar o mesmo
  obstaculo — o defeito que `Z-036` consertou para `aceita`/`em_tarefa`. E a posicao segura que o
  contrato indicava;
- **a frase.** Sem ramo proprio, `sem_desfecho` caia no `return` final e a ordem dizia
  *"OP-9021 nao foi localizada em research/oportunidades (estado 'sem_desfecho')"* — **falso**: o
  arquivo estava no disco e acabara de ser lido. Reusar o ramo vizinho seria pior: diria *"tem
  tarefa a caminho ou em curso"* sobre a oportunidade cujo rotulo afirma o contrario. O ramo novo
  diz que a tarefa ja terminou e nada resolveu, que a causa continua de pe, e nomeia o ato que
  falta — refazer, encerrar apontando o que resolveu, ou recusar com motivo.

---

## 6. E5 — o teste, com as duas saidas

O caso novo esta em `research/testes/operacao.test.js`, nome
`DEC-006/T-170: sem_desfecho e canonico, fica fora da triagem, prende bloqueio e nao e descrito
como tarefa a caminho`. Cobre: a lista canonica, a ordem do painel, a faixa de cor, o validador
(aceita com tarefa nomeada, recusa sem), a triagem, o despertar (bloqueio vivo e as duas frases
falsas ausentes), o ato com rastro (o documento muda, o historico nomeia a tarefa), a recusa para
tarefa `cancelada` e a recusa de repetir a aresta.

> **A rodada 2 mexeu neste caso, e as saidas desta secao sao as da rodada 1.** O que mudou: a
> fixture do validador passou a escrever o `.log.md` como `oportunidades.js sem-desfecho` o
> escreve, e ganhou uma terceira asercao — citar uma tarefa **no corpo**, sem o ato que moveu o
> documento, tem de ser **recusado**. As corridas novas, incluindo um **segundo controle** feito
> so para provar que essa asercao nao passa dos dois lados, estao na §12.4.

### As duas saidas do MESMO teste

A arvore de controle e uma copia pristina de `HEAD` extraida em **2026-09-07T20:34:34Z** com
`git archive HEAD research lib test package.json`, para fora do repositorio — nenhum comando de
mutacao de git foi rodado, e nada foi escrito na arvore viva. O bloco de teste final foi anexado
la e rodado com o mesmo `--test-name-pattern`. (Ver §1 sobre o autocommit de 20:37:05Z, posterior
a todas estas corridas.)

| arvore | comando | hora | resultado |
|---|---|---|---|
| **sem** o conserto | `node --test --test-name-pattern "DEC-006/T-170" research/testes/operacao.test.js` | 2026-09-07T20:36:07Z | `tests 1`, `pass 0`, **`fail 1`**, **saida 1** — `AssertionError: 'sem_desfecho' tem de ser estado canonico em oportunidades.js` |
| **com** o conserto | idem, na arvore viva | 2026-09-07T20:35:53Z | `tests 1`, **`pass 1`**, `fail 0`, saida 0, `1026.5821ms` |

A quinta superficie tambem reprova sozinha. `research/testes/painel.test.js`, caso
`servidor: /api/oportunidades filtra pelos quatro eixos e pagina`, com a linha nova rodada contra
as ferramentas de controle: **saida 1**, com
`actual: [ 'aberta', 'aceita', 'em_tarefa', 'recusada', 'encerrada' ]` contra
`expected: [ 'aberta', 'aceita', 'em_tarefa', 'sem_desfecho', 'recusada', 'encerrada' ]`.

### A diferenca de COMPORTAMENTO, medida a parte

A primeira asercao do teste e de **simbolo**, e simbolo ausente nao mostra comportamento. Para
isso existe `outbox/codigo/sonda-estado-novo.js`, que aponta para uma arvore de ferramentas por
`--ferramentas <dir>` e nao escreve nada no repositorio:

| medida | controle (20:35:25Z) | arvore consertada (20:35:33Z) |
|---|---|---|
| validador aceita `estado: sem_desfecho` | **nao** — `estado de oportunidade invalido 'sem_desfecho'` | **sim** (nenhuma queixa sobre o estado) |
| `bloqueio_caiu` | `false` | `false` (inalterado, de proposito) |
| a ordem afirma "nao foi localizada em research/oportunidades" | **`true`** (frase falsa) | **`false`** |
| a ordem afirma "tem tarefa a caminho ou em curso" | `false` | `false` |
| `triar` recusa a OP | `true` | `true` (inalterado, de proposito) |

*(Duas queixas do validador aparecem identicas nos dois lados — `.log.md` companheiro ausente e
`RESERVAS.jsonl` ausente. Sao da fixture temporaria, nao do estado; ficam publicadas na saida da
sonda e fora do veredito.)*

### O portao

| medida | comando | hora | resultado |
|---|---|---|---|
| suite final | `npm test` | 2026-09-07T20:49:15Z (ultima corrida, depois de toda edicao) | `tests` 312, `pass` 310, **`fail` 0**, `skipped` 2, `duration_ms` 49738.7186, **saida 0**. A corrida anterior, 20:39:01Z, deu os mesmos contadores com `duration_ms` 49868.0908 |
| validador final | `node research/ferramentas/validar.js` | 2026-09-07T20:50:13Z | `[RESEARCH] FALHOU (1 erro(s))` — o mesmo `C-020` (`OP-636`, outro ator) e os mesmos 2 avisos da linha de base; **nenhum erro nem aviso novo** |

O total de testes subiu de `311` para `312`: o caso novo. Nenhum teste existente passou a falhar.

---

## 7. Pergunta (i) — a subfaixa `falhou`/`cancelada`, e a escalada

**Nao passa em silencio, e nao foi estendida por analogia.**

### O que ficou instalado

**Nada de novo para `falhou` e `cancelada`: a oportunidade fica exatamente como esta.** O
conserto trata `concluida` e so ela, em tres pontos:

- a **norma** (§5 do protocolo) descreve a aresta para a faixa `concluida` e declara as outras
  duas em aberto;
- o **comando** exige `--tarefa T-NNN` e **recusa** se a tarefa nao estiver `concluida`, com uma
  mensagem que nomeia a lacuna em vez de silencia-la. Essa e a diferenca entre uma ferramenta que
  nao trata a faixa e uma que a trata errado por descuido;
- o **teste** trava a recusa: cria uma tarefa `cancelada`, tenta mover a OP, exige a excecao, e
  confere que o documento **nao** foi escrito.

### Por que nao estendi, e o que o dono precisa decidir

Os tres desfechos afirmam coisas diferentes, e a maquina ja distingue **duas subfaixas dentro de
`falhou`**: `research/ferramentas/tarefas.js` exige, ao falhar, `--por-criterio-de-morte` **ou**
`--oportunidade OP-NNN` (`FALHA_SEM_RASTRO`, linhas 1215 e 1217).

| faixa | o que a tarefa afirma | o que cabe a OP de origem |
|---|---|---|
| `concluida` | a pergunta foi respondida, e a resposta nao resolveu a OP | `sem_desfecho` — **decidido** por `DEC-006` |
| `falhou --por-criterio-de-morte` | a pergunta foi respondida com "nao" | **em aberto.** Parece o caso mais proximo, mas dizer isso ja e decidir |
| `falhou --oportunidade OP-NNN` | um achado voltou para a fila | **em aberto**, e aqui a OP de origem quase certamente **nao** deve fechar: ha uma OP nova viva descendendo dela |
| `cancelada` | a tarefa nunca respondeu nada | **em aberto**, e afirma menos que as outras duas |

**Tamanho da faixa:** entre as orfas de hoje ha 1 de `falhou` (`OP-018 → T-032`) e 0 de
`cancelada`. Isso **nao** e a medida da faixa: o acervo tem 28 tarefas `cancelada` e 10 `falhou`
em 167 (`T-167` §7.1, `estados-acervo-R1.json`), e o que e raro nao e o cancelamento — e o
**vinculo sobreviver** ate la. Nao ha instrumento que alcance as outras 27, e inventar um foi o
erro do caminho D.

> **ESCALADA AO DONO (1).** Qual estado deve ter a oportunidade cuja tarefa derivada **falhou**
> ou foi **cancelada**? A pergunta tem resposta possivel por subfaixa, e estender `sem_desfecho`
> a todas por analogia seria norma nova. Enquanto nao houver decisao, essas oportunidades ficam
> como estao e o comando recusa move-las, dizendo por que.

---

## 8. Pergunta (ii) — o passivo, NAO migrado

**Nenhum documento de oportunidade foi tocado.** Conferido em 2026-09-07T20:40:06Z:
`git status --porcelain research/oportunidades/` devolve **vazio**; a contagem por estado e
identica a da linha de base (`em_tarefa` 29, e nenhuma ocorrencia do estado novo); e o `sha256`
de `OP-651-nada-na-maquina-move-uma-oportunidade-de-em-tarefa-quando-a-.md` continua
`eb33701d0654`, exatamente o digest que `DEC-006` §7 cita. `OP-651` segue `em_tarefa`, como o
criterio de morte 4 dela exige.

Passivo remedido por mim em 2026-09-07T20:40:26Z: `"orfas_antes": 17` (leitura estrita),
`"orfas_depois": 26` (com B2), sobre 29 `em_tarefa` — os mesmos numeros que `DEC-006` publica.

### O que falta para a migracao virar UM comando

O instrumento roda hoje: `research/tarefas/T-167/outbox/codigo/medir-orfas.js` (leitura estrita)
e `medir-orfas-v2.js` (com a tolerancia B2). Conferi que nenhum dos dois tem `writeFileSync` nem
`mkdirSync`: sao leitores.

**Onde ele deveria morar para virar varredura permanente:** dentro de
`research/ferramentas/retrospectiva.js`, na secao **"Nao aplicado"**, que ja e a secao cujo
proposito e "achado que nao fechou" e que ja resolve o par OP→tarefa por `corpo.includes(o.id)`.
O que falta la e o alcance: a secao so olha oportunidades com `origem: retrospectiva:<chave>` —
2 documentos do acervo. Retirar esse filtro sem trocar o vinculo troca "nao mede" por "mede
errado" (dossie §7.2).

**O que falta para a migracao ser um comando, em ordem:**

1. **o conserto zero de vinculo (B2 e so B2)** — tolerar grifo (`**`, `_`) e a redacao
   `Tarefa derivada:` na regex do gerador, dentro da secao `## Decisão`. Leva o alcance de 20/29
   para 29/29 sem tocar em norma. O regex esta em `medir-orfas-v2.js`, constante `RE_B2`;
2. **o nome selado pelo dono** (§3). Migrar com o identificador ainda em proposta seria migrar
   duas vezes;
3. **a decisao da faixa `falhou`/`cancelada`** (§7), senao a migracao ou deixa documento de fora
   sem dizer, ou o inclui por analogia;
4. so entao: um `--migrar` que, para cada par (OP `em_tarefa`, tarefa `concluida`), chame
   `marcarSemDesfecho` com o motivo carimbado. A funcao ja existe e ja escreve historico, entao o
   comando e um laco sobre a lista do medidor.

**Nao executei nenhum dos quatro.** `planejar.js` registra que retroativo obrigatorio ja mordeu
este repositorio duas vezes (`OP-019`, `OP-028`), e migrar esta fora de escopo por contrato.

---

## 9. Pergunta (iii) — quem move: NAO instalei gancho

**Decisao, tomada e escrita antes de comecar (§0):** a transicao e **ato de quem conclui a
tarefa**, e **nao ha gancho automatico**.

**Onde ela entra no rito:** no `revisor-integrador`, ao atestar a conformidade
(`em_conformidade → concluida`). E o unico ator que le a outbox da tarefa e a oportunidade de
origem no mesmo passo, e o ultimo ponto do rito em que alguem esta olhando para o par. Escrito na
§5 do protocolo.

**Por que nao o gancho, e as tres razoes sao do contrato e nao minhas:**

1. qualquer gancho depende do vinculo OP→tarefa, e o **conserto zero (B2)** vem antes — item
   proprio, com regex a trocar e varredura a refazer;
2. fazer `tarefas.js` escrever em `research/oportunidades/` seria **acoplamento novo**: hoje ela
   so **le** de la, e so a oportunidade causadora de bloqueio;
3. `DEC-006` §6d deixou "quem move" explicitamente em aberto — escolher o gancho aqui seria
   decidir o que a decisao nao decidiu.

**O acoplamento que eu criei, declarado:** `oportunidades.js` passou a **ler** de
`research/tarefas/` (`readTask`, por `require` tardio) para conferir que a tarefa nomeada existe
e esta `concluida`. E leitura, na direcao oposta a que o dossie apontou como acoplamento novo, e
existe para que a restricao a `concluida` seja fato de maquina e nao so prosa. Nao ha ciclo:
`tarefas.js` nao requer `oportunidades.js`.

> **ESCALADA AO DONO (2).** Instalar gancho automatico na transicao terminal, ou manter o ato
> humano do `revisor-integrador`? A resposta muda o item 1 da §8 de "pre-requisito" para "nao
> necessario", e e a §6d de `DEC-006`.

**O achado 2 de `RC-T-170` procede, e eu nao posso consertar sozinho.** A resposta acima nomeia o
`revisor-integrador` como quem move a oportunidade, e escreve o dever **na norma** — mas o arquivo
de papel que esse ator le nao diz nada disso, e `DESPERTAR.md` §3 manda o ator **nao procurar
norma fora do arquivo do papel**. Medi por comando meu, em 2026-09-07T19:13:11-03:00:

```
$ node research/ferramentas/busca-literal.js buscar --regex \
    --termo "sem[_-]desfecho|oportunidade de origem|oportunidades\.js" \
    --em research/governanca/papeis/revisor-integrador.md
  "conclusao": "zero ocorrencias para as consultas declaradas em 1 arquivo(s), COM controle
   positivo 'integrador' reencontrado ... 0 linha descartada por divergencia de matcher"
```

Zero, com controle positivo — a ausencia e da consulta, e a consulta cobre as tres grafias pelas
quais o dever apareceria. **Nao editei o arquivo, e a razao nao e escopo de conveniencia:**
`research/governanca/papeis/` esta na **lista fechada do dono** (`escalada-ao-dono.md` §1 item 1,
lido por mim em 2026-09-07T19:00:11-03:00, que nomeia os papeis como governanca protegida e
acrescenta *"nenhum papel do fluxo edita norma, nem a que descreve o proprio papel"*). O parecer
previu exatamente esta saida: *"ou, se mexer em arquivo de papel exceder o escopo, a terceira
escalada ao dono"*.

> **ESCALADA AO DONO (3).** O dever de mover a oportunidade esta escrito na §5 do protocolo e
> **nao** no papel de quem deve cumpri-lo. O item que fecha o buraco e uma linha na lista de
> conformidade de `research/governanca/papeis/revisor-integrador.md`, na forma: *"se a tarefa
> nasceu de oportunidade, mova-a com `oportunidades.js sem-desfecho --id OP-NNN --tarefa T-NNN
> --motivo ...` ou registre por que nao"*. **Enquanto essa linha nao existir, o comando existe e
> nao tem chamador** — que e o defeito de `DEC-006` deslocado um nivel, e nao o defeito
> consertado. So o dono pode escrever essa linha.

---

## 10. Restricao de ordem — respeitada, e por que nao foi acionada

`DEC-006` §5, transcrita do dossie §7.1: *"as opcoes `aceita` e `aberta` so ficam seguras
**depois** que a guarda de duplicata parar de ser cega"* — medida cega em 29 de 29.

**A implementacao nao roteia a OP de volta a fila por caminho nenhum.** A unica aresta que ela
cria e `em_tarefa → sem_desfecho`; `marcarSemDesfecho` recusa qualquer estado de origem que nao
seja `em_tarefa` (travado por teste), e `triar` continua recusando o estado novo (medido nos dois
lados). A guarda de duplicata **nao foi tocada** — e item proprio (`DEC-006` §6a).

---

## 11. O que eu NAO conferi, e nao estou afirmando

> Esta lista e da **rodada 1**. A rodada 2 acrescentou itens proprios, e eles estao na §12.6 —
> inclusive um que esta lista nao sabia que faltava: a conferencia da rodada 1 nao variou a raiz.

- **o codigo de saida da corrida de `npm test` da linha de base** (20:24Z): os contadores foram
  capturados, o `exit code` nao. O da corrida final foi medido, e e 0;
- **o painel renderizado.** Alterei a ordem das colunas e o mapa de faixa, e o teste do servidor
  confere a ordem devolvida pela API; **nao abri a tela** nem conferi a cor ambar no navegador.
  Como o acervo nao tem nenhum documento no estado novo, a coluna nao aparece hoje em tela
  nenhuma;
- **o comando `sem-desfecho` contra o acervo real.** Foi exercitado so em raizes temporarias de
  `os.tmpdir()`, pelo teste. Roda-lo contra o acervo mudaria o estado de uma oportunidade, que e
  o criterio de morte 6;
- **as 27 tarefas `cancelada` sem vinculo conhecido** (§7). Nao afirmo que nao tenham
  oportunidade de origem; afirmo que nao ha instrumento que as alcance;
- **se `sem_desfecho` e o melhor nome.** Ofereci criterio e alternativas (§3); a comparacao e de
  gosto informado, nao de medicao, e quem sela e o dono;
- **`research/ferramentas/painel/publico/*.js` alem de `formato.js`.** As varreduras cobriram o
  diretorio e so `formato.js` classifica estado; nao li as outras telas linha a linha;
- **`validateNormVsCode` nao tem par para estado de oportunidade.** Conferi que os pares
  existentes cobrem estados de *tarefa*, papeis e classes — nao a lista de oportunidade. E
  precisamente isso que permitiu a contagem de `DEC-006` §4 divergir sem ninguem notar. **Nao
  consertei aqui** (superficie nova, fora do objeto da tarefa); vai como proposta em
  `outbox/propostas.md`;
- **os contadores brutos das varreduras ruidosas G2 e G3** nao sao publicados: eles mudam com o
  proprio conserto (os comentarios novos contem as palavras varridas), e o que sustenta o
  inventario e a lista de superficies por caminho, nao o total de ocorrencias;
- **nada em `research/evidencias/brain/C-020/`** (`OP-636`, outro ator), nem `T-167`, nem
  `OP-626`, `OP-632`, `RC-T-159-r2`, `T-161`.

---

## 12. Rodada 2 — o conserto da devolucao `000010`, ato a ato

A rodada 1 foi devolvida em 2026-09-07T21:53:10.590Z (evento `000010`, `agente-3`) por **defeito
formal**, com `RC-T-170` corrigido para `bloqueante` e `aberta` por `agente-1`. Os dois mediram a
mesma coisa por caminhos proprios, e **os dois estao certos**: a afirmacao de conferencia da §2
nao se sustentava. Reivindiquei em 2026-09-07T18:56:10-03:00 e passei a `executando` em
18:56:20-03:00, como `agente-2`.

**O que caiu foi o ALCANCE ESCRITO, e o conserto desta rodada e sobre o escrito e sobre duas
superficies** — a maquina de estados instalada na rodada 1 nao mudou, e o portao continua verde.

### 12.1 `FUNCIONAMENTO.md` — decidi **ALTERAR**, e nao declarar

`RC-T-170` e a devolucao sugerem declarar; a ordem desta rodada deixa a escolha comigo, com razao
escrita. **Alterei**, por tres razoes, na ordem em que pesam:

1. **esta entrega e que tornou o documento falso.** `FUNCIONAMENTO.md` §"Oportunidade" cita
   `research/schemas/oportunidade.schema.md` — a linha exata da enumeracao que a rodada 1 mudou —
   e desenhava a maquina com cinco estados. A segunda porta do gatilho 3 ("declarar fora de
   escopo com razao") existe para superficie que **nao se deve tocar**; nao para uma que o
   proprio conserto deixou mentindo sobre o arquivo que ela manda o leitor abrir. Declarar aqui
   seria registrar a divergencia norma-vs-documento em vez de fecha-la, e essa divergencia e a
   classe de defeito que `T-170` existe para remover;
2. **nao e governanca do dono.** `escalada-ao-dono.md` §1 item 1 fecha a lista em `AGENTS.md`,
   `README.md`, `DEC-*`, `research/governanca/papeis/`, `research/governanca/protocolos/` e *"os
   demais documentos de `research/governanca/`"*. `FUNCIONAMENTO.md` esta na raiz e nao e nenhum
   deles — li o protocolo por comando meu em 2026-09-07T19:00:11-03:00. E o §2 do mesmo protocolo
   e explicito: *"Na duvida entre decidir e escalar: decida, registre o criterio"*;
3. **alterar nao sela o nome, e eu escrevi isso dentro do arquivo.** O bloco novo termina com uma
   citacao em destaque: *"O identificador `sem_desfecho` e PROPOSTA ao dono, nao decisao de
   agente (`DEC-006` §3) ... Se o nome mudar, mudam os tres no mesmo ato"*. O gatilho 5 proibe
   selar; um marcador de provisoriedade e o oposto de selar. O documento tambem se declara
   derivado (*"a fonte de verdade continua sendo os arquivos individuais"*), entao ele acompanha
   o schema por construcao.

**O que escrevi:** a aresta `em_tarefa → sem_desfecho` no bloco da maquina, o paragrafo do que o
rotulo afirma e do que nao afirma, o comando que e a unica entrada (ato com rastro), e o aviso de
proposta. Corrigi tambem a linha citada no titulo da secao, que apontava para
`oportunidade.schema.md:26` e hoje aponta para a enumeracao em `:25` (medido em
2026-09-07T19:01:54-03:00).

**Conferido depois (G12, 19:10:59-03:00):** o arquivo passou de 1 hit de seta para 2 —
`:140` (as arestas antigas) e `:142` (a nova).

### 12.2 `research/evidencias/oportunidade-em-tarefa-sem-desfecho.js` — decidi **DECLARAR**

Aqui a escolha e a inversa, e a razao principal e cientifica e nao de escopo:

1. **e evidencia datada.** `tipo_documento: evidencia.codigo`, escrita para medir o mundo **antes**
   do conserto: as 25 oportunidades presas em `em_tarefa`. As linhas 14-15 sao a descricao do
   mundo que ela mediu. O proprio arquivo declara, nas linhas 32-33, a politica de copia
   divergente — *"este script e evidencia e tem de continuar rodando igual mesmo que a ferramenta
   mude depois"*. Reescrever a prosa de uma evidencia para casar com o mundo posterior a ela e
   editar o registro, nao consertar o defeito;
2. **esta fora do escopo de escrita desta rodada.** A ordem lista o que posso escrever
   (`research/ferramentas/`, `research/schemas/`, `research/testes/`,
   `research/governanca/protocolos/oportunidades.md`, `research/tarefas/T-170/`) e abre exececao
   nominal so para `FUNCIONAMENTO.md`. `research/evidencias/` nao esta la;
3. **o limite que isso deixa, declarado e nao escondido:** enquanto a linha 15 estiver como esta,
   quem ler aquele script le que *"nenhuma ferramenta deste repositorio escreve a saida quando a
   tarefa derivada atinge um estado TERMINAL"* — **falso desde a rodada 1 para a faixa
   `concluida`**, e verdadeiro ainda para `falhou` e `cancelada`. Nomeio o conserto exato, de uma
   linha, para quem tiver o escopo: acrescentar depois da linha 15
   *"ERRATA 2026-09-07: `T-170` instalou a saida para a faixa `concluida`
   (`oportunidades.js sem-desfecho`); a afirmacao acima descreve o mundo medido antes disso"*.
   **Nao a apliquei**, e essa e a divergencia registrada 2 da §12.5.

### 12.3 Achado 3 — a guarda que quase nao cobrava nada

Consertada nesta rodada, com a medicao e o texto novo na §4. O parecer a classificou `menor` e
disse que caberia na tarefa sucessora; consertei aqui porque a prosa do schema **ja estava
publicada** afirmando simetria com `recusada` e `encerrada`, e prosa que promete mais do que a
maquina cobra e o defeito de origem desta tarefa em escala menor. Custo: cinco linhas em
`validar.js`, o texto de duas normas e uma asercao nova no teste.

### 12.4 O portao e os dois controles, com as saidas

| corrida | arvore | hora | resultado |
|---|---|---|---|
| teste do caso `DEC-006/T-170` | **viva, com o conserto** | 19:05:58-03:00 | `tests 1`, `pass 1`, `fail 0` |
| **controle 1** — `git archive ee212397` (commit anterior a primeira edicao de codigo) com o `operacao.test.js` de hoje por cima | **sem o conserto** | 19:07:05 e 19:08:16-03:00 | `tests 1`, `pass 0`, **`fail 1`**, `AssertionError: 'sem_desfecho' tem de ser estado canonico em oportunidades.js`. **Saida 1** medida na segunda corrida: na primeira eu li a saida por `tail` e o codigo que apareceu era o do `tail`, nao o do runner — repeti sem o cano justamente por isso |
| **controle 2** — `git archive HEAD` (`7ca424b4`, o conserto da rodada 1, com a guarda FROUXA) com o mesmo teste por cima | **com o estado, sem o achado 3** | 19:08:05-03:00 | `tests 1`, `pass 0`, **`fail 1`**, **saida 1**, `AssertionError: rotulo sem referente ... o validador tem de pegar` |

O controle 2 e novo desta rodada e existe por uma razao: sem ele, a asercao nova de achado 3
poderia ser decorativa — passando dos dois lados e nao travando regressao nenhuma, que e
exatamente o que o gatilho 2 proibe. **Ela reprova contra a guarda frouxa.**

**`npm test`, as duas corridas, e por que a primeira nao conta como reprovacao:**

- 19:08:27 → 19:09:53-03:00: `tests 312`, `pass 310`, `fail 0`, `skipped 2`, **saida 1**. A saida
  1 **nao** veio de teste: veio da guarda de projecao da suite, que acusou
  `research/projecoes/fila-zeladoria.md` reescrita **durante** a corrida. Li o diff, como a
  propria guarda manda: a projecao passou de "Abertas: 0" para "Abertas: 1" com `Z-061`, item de
  zeladoria sobre `despertar.js` e `T-078` — **outro ator, outra sessao**, escrito em 19:09:34
  (`mtime` medido em 19:10:05-03:00). E a causa 2 das duas que a guarda nomeia: falso positivo.
  **Nao rodei `git checkout`** — e proibido nesta rodada e apagaria trabalho nao commitado de
  outra sessao;
- 19:10:22 → 19:11:48-03:00: `tests 312`, `pass 310`, `fail 0`, `skipped 2`, **saida 0**;
- **corrida final, depois de toda edicao desta rodada** (incluindo o registro de historico das
  duas normas): 19:16:52 → 19:18:09-03:00: `tests 312`, `pass 310`, `fail 0`, `skipped 2`,
  `duration_ms 76589.2488`, **saida 0**. **Gatilho 1 satisfeito.**

O total de testes nao subiu: as asercoes novas entraram no caso que ja existia.

**Gatilho 6, remedido em 2026-09-07T19:14:11-03:00:** `OP-651` segue `estado: em_tarefa` e
`OP-664` segue `aberta`; a contagem por estado de 19:04:32-03:00 nao tem a chave `sem_desfecho`
— **zero documentos migrados**, e nenhum estado de oportunidade mudou por minha mao.

**`validar.js`, comparado contra a base declarada** (falha por `research/evidencias/brain/C-020/`,
`OP-636`, outro ator, mais 2 avisos preexistentes): em 19:14:17-03:00 apareceram **4** avisos —
dois deles meus, `oportunidade.schema.md` e `protocolos/oportunidades.md` mudados fora do
protocolo. Registrei o historico dos dois por `historico.js registrar` em 19:14:41-03:00
(entradas 4 e 6) e reconferi em 19:14:48-03:00: **1 erro (o de `C-020`) e os 2 avisos
preexistentes** — exatamente a base, nem um a mais.

### 12.5 Divergencias registradas

1. **Onde a exclusao e declarada.** O parecer e a devolucao apontam a tabela `## Exclusoes` de
   `bundle/prova-contexto.md` como prova de que nada foi declarado. Nao a preenchi: e artefato
   **gerado** por `montar-contexto.js`, `estado_documental: final`, e as exclusoes dele sao as
   fontes deixadas fora do bundle de contexto — outra pergunta. Preencher a mao falsificaria
   artefato gerado e mexeria em regiao congelada. **A declaracao de escopo vive na §2 desta
   entrega**, que e o que o criterio de morte 3 pede;
2. **O menor conserto do achado 1 nao foi seguido inteiro.** Ele nomeia errata de uma linha no
   script de evidencia; eu **declarei** em vez de alterar, pela razao da §12.2, e escrevi a
   errata exata para quem tiver escopo. Divirjo do conserto sugerido, nao do achado — o achado
   procede, e por isso a superficie entrou no inventario como linha 20;
3. **Nao trato a contagem de superficies como numero comparavel entre rodadas.** A rodada 1
   disse "18"; esta diz "20" porque acrescenta duas em raizes que a rodada 1 nao varreu. Nao
   afirmo que 20 seja o total do repositorio: afirmo que e o total **das raizes e grafias
   declaradas**, e a §2 agora publica raiz ao lado de grafia justamente para que a proxima
   varredura possa achar a 21a sem precisar derrubar a frase.

### 12.6 O que a rodada 2 NAO conferiu

- **nao reconferi as 18 superficies da rodada 1 uma a uma.** `agente-1` as reconferiu contra
  `ee212397` e nao achou superficie declarada que nao tivesse mudado; **eu me apoiei nisso**, e
  digo que me apoiei em medicao de terceiro em vez de refazer;
- **`artigos/` e `bin/` so foram varridos com a grafia de seta**, em 19:14:11-03:00: `total_hits`
  0 em 78 arquivos, com controle positivo (`documentclass`) reencontrado. Nao varri esses dois
  com as outras grafias, e a saida da propria ferramenta declara o limite: *"ausencia PARA ESTAS
  CONSULTAS E ESTE CORPUS"*;
- **`research/tarefas/` (213 hits de seta) nao foi lido item a item.** Declarei a raiz inteira
  fora de escopo por classe — registro e projecao de eventos —, e nao afirmo que nao haja, entre
  esses 213, algum documento que se comporte como norma viva;
- **nao recomputei `frozen_sha256` do bundle**, entao nao afirmo, por hash, que a regiao congelada
  esta intacta; afirmo que nao escrevi la;
- **nao abri o painel**, pelo mesmo motivo da §11: nenhum documento esta no estado novo;
- **nao fechei `RC-T-170`, nao mexi na severidade dele e nao rejulguei o merito** — fechar parecer
  e do critico. Nao toquei em `OP-651`, `OP-664`, `OP-626`, `OP-632`, `RC-T-159-r2`, `T-161` nem
  em `research/evidencias/brain/C-020/`.

## research/tarefas/T-167/outbox/codigo/medir-orfas-v2.js

#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-167.medir-orfas-v2
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-07
// atualizado_em: 2026-09-07
"use strict";

// T-167, PECA 4: o terceiro caminho de vinculo, achado por LEITURA dos nove documentos
// `sem_vinculo` congelados no bundle, e nao por adivinhacao.
//
// O que a leitura mostrou, e que nenhum dos dois caminhos do gerador de OP-651 alcanca:
//
//   `OP-003` linha 61: "Encaminhada para **`T-012`**"      (grifo em NEGRITO antes da crase)
//   `OP-105`         : "Tarefa derivada: `T-052`"           (OUTRA redacao do mesmo carimbo)
//
// O caminho B do gerador (`/[Ee]ncaminhada para\s*`?(T-\d{3,})`?/`) NAO casa nenhum dos dois:
// o `\s*` seguido de crase opcional nao tolera os dois asteriscos do negrito, e a redacao
// "Tarefa derivada:" nao existe no padrao. Logo as nove `sem_vinculo` nao sao "anteriores a
// convencao": elas SEGUEM a convencao, escrita a mao com grifo, e o instrumento e que nao as
// enxerga. Este script mede quanto o alcance muda quando o instrumento tolera o grifo.
//
//   B2 = carimbo na `## Decisao` da OP, tolerante a **negrito**, `crase` e a redacao
//        "Tarefa derivada:".
//
// ---------------------------------------------------------------------------------------
// RODADA 2, CONSERTO DE `RC-T-167`: O CAMINHO D FOI RETIRADO DESTE INSTRUMENTO.
//
// A rodada 1 propunha tambem um caminho `D` — "linha da tabela `## Entradas` do `.log.md` que
// menciona `em_tarefa` e nomeia um `T-NNN`". `agente-1` refutou-o com a tabela desta propria
// entrega e `agente-3` confirmou: D aceita MENCAO como se fosse ORIGEM, e por isso
// acrescentou `T-159` a `OP-651`, cuja tarefa derivada e `T-167`. `T-159` aparece na linha 1
// do historico de `OP-651` por acidente — como origem do REGISTRO, e ao lado da palavra
// `em_tarefa` que descreve OUTRA oportunidade. E o mesmo modo de falha do caminho C, que esta
// tarefa ja havia descartado por conta propria.
//
// D nao recuperou nenhum vinculo que B2 nao recuperasse. Saldo medido: 0 vinculo verdadeiro,
// 1 falso. A regra de D nao foi apagada: ela esta reproduzida, isolada e fora de qualquer
// vinculo, em `auditar-caminhos-vinculo.js`, que publica esse saldo por comando.
//
// Consequencia para os numeros: NENHUMA. Os 25 orfas, o alcance 29/29 e o `sem_vinculo: 0`
// saem inteiros de B2 — `so_por_D` ja era vazio nas nove recuperadas da rodada 1.
// ---------------------------------------------------------------------------------------
//
// Rodar: `node research/tarefas/T-167/outbox/codigo/medir-orfas-v2.js`
// Somente-leitura.

const path = require("node:path");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..", "..", "..", "..");
const base = require(path.join(__dirname, "medir-orfas.js"));
const { TERMINAL, ESTADOS_VIVOS } = require(path.join(PROJECT_ROOT, "research", "ferramentas", "tarefas.js"));

// B2: mesma secao, mesmo ato, tolerante ao grifo e a segunda redacao.
const RE_B2 = /(?:[Ee]ncaminhad[ao]s? para|[Tt]arefas? derivadas?:?)\s*[*_`\s]{0,6}(T-\d{3,})/g;
function caminhoB2(op) {
  const alvos = new Set();
  for (const m of String(op.corpo).matchAll(new RegExp(RE_B2.source, "g"))) alvos.add(m[1]);
  for (const m of String(op.log).matchAll(new RegExp(RE_B2.source, "g"))) alvos.add(m[1]);
  return alvos;
}

// O instrumento inteiro, num lugar so, para que o auditor de `auditar-caminhos-vinculo.js`
// chame exatamente o mesmo codigo em vez de reimplementa-lo.
function medirVinculo({ ops, tarefas, A }) {
  const linhas = [];
  for (const op of ops) {
    if (op.estado !== "em_tarefa" && op.estado !== "encerrada") continue;
    const a = A.get(op.id) || new Set();
    const b = base.caminhoB(op);
    const b2 = caminhoB2(op);
    const uniaoAB = new Set([...a, ...b]);
    const uniaoTudo = new Set([...a, ...b, ...b2]);
    const conhecidasAB = [...uniaoAB].filter((t) => tarefas.has(t)).sort();
    const conhecidasTudo = [...uniaoTudo].filter((t) => tarefas.has(t)).sort();
    linhas.push({
      id: op.id,
      estado: op.estado,
      criado_em: op.criado_em,
      alcancada_por_AB: conhecidasAB.length > 0,
      ganho_de_B2: conhecidasTudo.length > 0 && conhecidasAB.length === 0,
      tarefas: conhecidasTudo.map((t) => ({ id: t, estado: tarefas.get(t).estado_reduzido })),
      so_por_B2: [...b2].filter((t) => !a.has(t) && !b.has(t)).sort(),
    });
  }

  const emTarefa = linhas.filter((l) => l.estado === "em_tarefa");
  const encerradas = linhas.filter((l) => l.estado === "encerrada");
  const classifica = (conj) => {
    const orfas = [], vivas = [], sem = [];
    for (const l of conj) {
      if (!l.tarefas.length) { sem.push(l); continue; }
      (l.tarefas.every((t) => TERMINAL.has(t.estado)) ? orfas : vivas).push(l);
    }
    return { orfas, vivas, sem };
  };
  const antes = classifica(emTarefa.map((l) => ({ ...l, tarefas: l.alcancada_por_AB ? l.tarefas.filter(Boolean) : [] })));
  const depois = classifica(emTarefa);

  const encerradasAlcancadas = encerradas.filter((l) => l.tarefas.length);
  const encerradasComTarefaViva = encerradasAlcancadas.filter((l) => l.tarefas.some((t) => ESTADOS_VIVOS.has(t.estado)));

  return {
    caminhos: {
      A: "linha `Oportunidade de origem: ... (OP-NNN)` no corpo da tarefa (planejar.js:342)",
      B: "carimbo `Encaminhada para T-NNN` SEM grifo, como o gerador de OP-651 o le",
      B2: "o MESMO carimbo tolerando **negrito**, `crase` e a redacao 'Tarefa derivada:'",
      D_RETIRADO: "descartado por RC-T-167 (mencao != origem); auditado em auditar-caminhos-vinculo.js",
    },
    em_tarefa: {
      total: emTarefa.length,
      alcance_A_ou_B: emTarefa.filter((l) => l.alcancada_por_AB).length,
      alcance_com_B2: emTarefa.filter((l) => l.tarefas.length).length,
      recuperadas_por_B2: emTarefa.filter((l) => l.ganho_de_B2).length,
      orfas_antes: antes.orfas.length,
      orfas_depois: depois.orfas.length,
      vivas_depois: depois.vivas.length,
      sem_vinculo_depois: depois.sem.length,
    },
    orfas_depois: depois.orfas.map((l) => `${l.id} -> ${l.tarefas.map((t) => `${t.id}:${t.estado}`).join(",")}`),
    vivas_depois: depois.vivas.map((l) => `${l.id} -> ${l.tarefas.map((t) => `${t.id}:${t.estado}`).join(",")}`),
    sem_vinculo_depois: depois.sem.map((l) => l.id),
    recuperadas: emTarefa.filter((l) => l.ganho_de_B2).map((l) => ({ id: l.id, so_por_B2: l.so_por_B2, tarefas: l.tarefas })),
    criado_em_das_orfas: depois.orfas.map((l) => `${l.id} ${l.criado_em}`),
    peca_3_simetrica_com_B2: {
      encerradas_no_acervo: encerradas.length,
      encerradas_alcancadas: encerradasAlcancadas.length,
      encerradas_com_tarefa_viva: encerradasComTarefaViva.length,
      detalhe: encerradasComTarefaViva.map((l) => `${l.id} -> ${l.tarefas.map((t) => `${t.id}:${t.estado}`).join(",")}`),
    },
  };
}

function main() {
  const t0 = Date.now();
  const ops = base.lerOportunidades();
  const { mapa: tarefas } = base.lerTarefas();
  const A = base.caminhoA(tarefas);
  const medido = medirVinculo({ ops, tarefas, A });
  const saida = Object.assign({
    medido_em: new Date().toISOString(),
    duracao_ms: Date.now() - t0,
    medidor: "research/tarefas/T-167/outbox/codigo/medir-orfas-v2.js (agente-2, T-167, peca 4, rodada 2 sem o caminho D)",
  }, medido);
  console.log(JSON.stringify(saida, null, 2));
  return 0;
}

if (require.main === module) process.exitCode = main();
module.exports = { main, caminhoB2, medirVinculo, RE_B2 };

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

## research/oportunidades/OP-752-re-b2-ja-casa-vinculo-semanticamente-errado-no-acervo-de-hoj.md

---
id: OP-752
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: T-172, revisao de integracao (agente-1)
papel_alvo: agente-cientifico
criado_em: 2026-09-17
atualizado_em: 2026-09-23
---

# OP-752 — RE_B2 ja casa vinculo semanticamente errado no acervo de hoje: OP-751 cita 'Tarefa derivada: T-050' como exemplo ilustrativo (fora da secao Decisao) e RE_B2 le isso como carimbo real

## Oportunidade

Rodando `node research/tarefas/T-172/outbox/codigo/medir-vinculo-b2-full-acervo.js` de novo
(2026-09-17, depois de `RC-T-172` fechar e criar `OP-751`), o alcance passou de 9 para 10 pares
recuperados: o décimo é `OP-751 -> T-050`. `OP-751` não foi encaminhada para `T-050` — a linha
20 do próprio corpo de `OP-751` diz, como EXEMPLO ilustrativo dentro da seção `## Oportunidade`
(não `## Decisão`): *"Uma redacao futura como \"Tarefa derivada: `T-050`\" dentro de um trecho
que cita T-050 por outro motivo... passaria pelo criterio de morte hoje declarado"*. `RE_B2`
não distingue prosa ilustrativa de carimbo real, casa a frase de exemplo, produz `T-050`, e
`T-050` existe em `research/tarefas/` — então o critério de morte de `T-172` (só checa
existência) não acusa nada, mas o vínculo é falso pelo padrão que a própria tarefa persegue
("a regex que liga oportunidade a tarefa"). `OP-751` previu esta lacuna como risco teórico
("não achei nenhuma ocorrência disso no acervo de hoje"); minutos depois, o próprio documento
que a registrou virou a primeira ocorrência real.

## Por que vale

`T-191` (proposta confirmada em `RC-T-172`) vai instalar `RE_B2` num instrumento vivo com
critério de morte "reproduzir 41 de 41 (ou o número do dia) sem casar T-NNN inexistente" —
que este caso já mostra ser insuficiente: ele passaria com o vínculo falso incluído no
alcance. Sem registrar isto agora, `T-191` herda um critério de morte que não pega o próprio
defeito que motivou `OP-751`. O custo de não fazer é instalar em produção um extrator que
promove `OP-751 -> T-050` como vínculo real na próxima vez que alguém rodar o instrumento.

## Custo estimado

Baixo. Mesma solução que `OP-751` já propôs (`Custo estimado`): restringir o casamento de
`RE_B2` à seção `## Decisão` (ou ao `.log.md`) do documento, em vez do texto inteiro — o que
também eliminaria este caso especificamente, porque a frase de exemplo está na seção
`## Oportunidade`, não em `## Decisão`.

## Critério de morte

Falha se, depois da tarefa derivada desta oportunidade, `RE_B2` (ou o instrumento instalado em
`T-191`) ainda ler `OP-751 -> T-050` como vínculo válido ao rodar contra o acervo vivo.

## Busca de duplicata

`OP-751` cobre a mesma classe de defeito como risco teórico ("não achei nenhuma ocorrência
disso no acervo de hoje"). Esta oportunidade não duplica — atualiza `OP-751` com a primeira
instância medida e concreta, achada nesta revisão de integração de `T-172` ao rodar o mesmo
instrumento de novo contra o acervo já com `OP-751` presente. Nenhuma outra oportunidade aberta
ou fechada nomeia `OP-751`, `T-050` ou este par especificamente.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita, **sem tarefa própria**: o conserto pertence a `T-191` (`criada`, título "instalar RE_B2 num instrumento vivo do vínculo OP-para-tarefa"), que vai instalar exatamente a regex que esta OP mede casando um exemplo como vínculo. Quem montar `T-191` deve incluir esta OP no bundle e restringir `RE_B2` à seção `## Decisão`, e a morte desta OP vira controle negativo da entrega. Se `T-191` concluir sem isso, esta OP volta à fila. **Não criar tarefa derivada enquanto `T-191` estiver viva.** `OP-751` (hipótese do mesmo defeito) foi recusada como absorvida por esta, que traz a instância medida.

Seis perguntas: (1) vivo: `RE_B2` (`T-172/outbox/codigo`, linha 46) casa "tarefa derivada:" em qualquer seção; (2) morte observável; (3) —; (4) canônica; absorve `OP-751`; (5) conserto nomeado (restringir à seção Decisão); (6) cabe dentro de `T-191`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-751-re-b2-so-checa-t-nnn-existente-nao-se-e-o-vinculo-semanticam.md

---
id: OP-751
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: recusada
origem: T-172, revisao critica RC-T-172
papel_alvo: agente-cientifico
criado_em: 2026-09-17
atualizado_em: 2026-09-23
---

# OP-751 — RE_B2 so checa T-NNN existente, nao se e o vinculo semanticamente certo

## Oportunidade

O criterio de morte de `T-172` (`falsos_positivos_re_b2`) so verifica se o `T-NNN` casado por
`RE_B2` EXISTE em `research/tarefas/`; nao verifica se e o `T-NNN` semanticamente certo para
aquela oportunidade. Uma redacao futura como "Tarefa derivada: `T-050`" dentro de um trecho
que cita `T-050` por outro motivo (nao como o carimbo de encaminhamento) passaria pelo
criterio de morte hoje declarado — o `T-NNN` existe — mesmo sendo um vinculo errado.

## Por que vale

Medido nesta revisao: sobre os 748 documentos vivos de 2026-09-17, os nove pares que `RE_B2`
recupera (OP-003, OP-007 a OP-012, OP-015, OP-105) foram todos conferidos manualmente contra o
`## Decisao`/`.log.md` de origem e sao vinculos corretos — a lacuna e teorica, nao um defeito
medido hoje. Vale registrar antes de `T-191` instalar `RE_B2` num instrumento vivo (proposta
confirmada nesta mesma rodada), porque e mais barato apertar o criterio agora do que depois de
um vinculo errado silencioso aparecer em producao.

## Custo estimado

Baixo — a tarefa que instalar `RE_B2` (`T-191`) pode, alem do teste "T-NNN existe", exigir que
o casamento ocorra dentro da secao `## Decisao` (ou do `.log.md`), nao em qualquer lugar do
documento, reduzindo a chance de um "Tarefa derivada:" incidental fora de contexto ser lido
como carimbo.

## Critério de morte

Falha se, apos a tarefa derivada desta oportunidade, uma redacao "Tarefa derivada: `T-NNN`" ou
equivalente escrita FORA da secao `## Decisao` do documento (citando um `T-NNN` existente por
outro motivo que nao encaminhamento) continuar sendo lida por `RE_B2` como vinculo valido.

## Busca de duplicata

Buscado por "falso positivo", "vinculo errado", "T-NNN errado" e "semantic" em
`research/oportunidades/`; nenhuma oportunidade aberta ou fechada cobre esta lacuna especifica
entre "T-NNN existe" e "T-NNN e o vinculo certo" para o carimbo B2.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: absorvida por `OP-752`.** Esta OP levanta a hipótese de que `RE_B2` aceitaria um vínculo escrito fora da seção `## Decisão`. `OP-752` mediu a instância real, esta própria OP lida como `OP-751 -> T-050`, e ficou `aceita` com o conserto encaminhado a `T-191`. O critério de morte desta é o mesmo teste, e vai junto.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-766-t-191-bundle-congelado-omite-corpus-e-ambiente-de-teste-exig.md

---
id: OP-766
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: T-191: apos montar-contexto.js build totalBytes 893254, fontes incluem OP-751 e OP-752 mas nao acervo research/oportunidades nem package.json; papel agente-cientifico proibe leitura fora do bundle e escrita fora da outbox apos congelamento
papel_alvo: diretor
criado_em: 2026-09-23
atualizado_em: 2026-09-24
---

# OP-766 — T-191: bundle congelado omite corpus e ambiente de teste exigidos pelo criterio de morte

## Oportunidade

O bundle de T-191 foi congelado com `montar-contexto.js build` (`totalBytes` 893254, `unresolvedReferences` vazio), mas não incorpora o acervo `research/oportunidades/` nem o ambiente de `npm test`; a execução é restrita ao bundle, e o critério de morte exige medir o acervo no momento da instalação e rodar a suíte depois dela. O objetivo ainda exige editar arquivos vivos em `research/ferramentas/`, enquanto o papel só autoriza escrita na `outbox/`.

## Por que vale

Sem decomposição do trabalho em artefato de implementação, instalação por ator autorizado e verificação no ambiente vivo, a tarefa seria classificada como entregue sem satisfazer seu próprio critério de morte. O controle negativo `OP-752` está no bundle, mas dois exemplos não substituem o denominador do acervo.

## Custo estimado

Reescopo curto pelo diretor; a medição integral depende de acesso ao acervo vivo, e a instalação depende de um papel autorizado a escrever nos consumidores.

## Critério de morte

Falha se a rota reescopada ainda não puder executar, com comando e saída registrados, a fórmula de alcance de `RE_B2` no acervo do dia, o controle negativo `OP-751 -> T-050` e `npm test` após a instalação.

## Busca de duplicata

`rg -n '^## research/oportunidades/OP-75[12]' research/tarefas/T-191/bundle/contexto.md` encontrou somente os dois controles incorporados; a leitura de `bundle/prova-contexto.md` e `bundle/instrucoes.md` documenta o limite da montagem. Não foi feita busca exaustiva por oportunidades duplicadas depois do congelamento.

## Decisão

**Aceita pelo planejador em 2026-09-24 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita, **sem tarefa nova**: o bundle congelado de `T-191` nao alcanca o acervo nem o ambiente de `npm test` que o criterio de morte dela exige, e o conserto é **reescopo de `T-191`** pelo `diretor` (`papel_alvo` desta oportunidade). `T-191` está `bloqueada` (`listTasks` em 2026-09-24); criar outra tarefa para o mesmo objeto duplicaria tarefa viva. Esta oportunidade continua sendo a causa do bloqueio de `T-191` e por isso **não** é recusada: recusar derrubaria a causa sem que nada tivesse mudado.

Seis perguntas: (1) vivo; (2) morte observável, escrita no escopo da tarefa reescopada; (3) —; (4) sem duplicata viva além da própria `T-191`; (5) ato nomeado (reescopo); (6) cabe depois de fatiada.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/ferramentas/metadata.js

// research-meta
// id: research.ferramentas.metadata
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-09-04
"use strict";

const fs = require("node:fs");
const path = require("node:path");

class MetadataError extends Error {
  constructor(source, message, line = null) {
    super(`${source}${line ? `:${line}` : ""}: ${message}`);
    this.name = "MetadataError";
    this.source = source;
    this.line = line;
  }
}

function stripComment(value) {
  let quote = null;
  for (let index = 0; index < value.length; index += 1) {
    const character = value[index];
    if ((character === '"' || character === "'") && value[index - 1] !== "\\") {
      quote = quote === character ? null : quote || character;
    }
    if (character === "#" && quote === null && (index === 0 || /\s/.test(value[index - 1]))) {
      return value.slice(0, index).trimEnd();
    }
  }
  return value;
}

function splitInlineList(value) {
  const items = [];
  let current = "";
  let quote = null;
  for (const character of value) {
    if ((character === '"' || character === "'") && !current.endsWith("\\")) {
      quote = quote === character ? null : quote || character;
      current += character;
    } else if (character === "," && quote === null) {
      items.push(current.trim());
      current = "";
    } else {
      current += character;
    }
  }
  if (current.trim() || value.trim()) items.push(current.trim());
  return items;
}

function parseScalar(rawValue) {
  const value = stripComment(rawValue.trim());
  if (value === "") return "";
  if (value === "null" || value === "~") return null;
  if (value === "true") return true;
  if (value === "false") return false;
  if (/^-?\d+(?:\.\d+)?$/.test(value)) return Number(value);
  if (value.startsWith("[") && value.endsWith("]")) {
    const content = value.slice(1, -1).trim();
    return content ? splitInlineList(content).map(parseScalar) : [];
  }
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1).replace(/\\([\\"'])/g, "$1");
  }
  return value;
}

function nextContainer(lines, currentIndex, indent) {
  for (let index = currentIndex + 1; index < lines.length; index += 1) {
    if (!lines[index].trim() || lines[index].trimStart().startsWith("#")) continue;
    const nextIndent = lines[index].match(/^\s*/)[0].length;
    if (nextIndent <= indent) return {};
    return lines[index].trimStart().startsWith("- ") ? [] : {};
  }
  return {};
}

function parseYamlSubset(content, source = "front matter") {
  const root = {};
  const stack = [{ indent: -1, value: root }];
  const lines = content.split(/\r?\n/);

  for (let index = 0; index < lines.length; index += 1) {
    const rawLine = lines[index];
    if (!rawLine.trim() || rawLine.trimStart().startsWith("#")) continue;
    if (/\t/.test(rawLine.match(/^\s*/)[0])) {
      throw new MetadataError(source, "tabs nao sao permitidos no YAML", index + 1);
    }
    const indent = rawLine.match(/^ */)[0].length;
    const text = rawLine.trim();
    while (stack.length > 1 && indent <= stack.at(-1).indent) stack.pop();
    const parent = stack.at(-1).value;

    if (text.startsWith("- ")) {
      if (!Array.isArray(parent)) {
        throw new MetadataError(source, "item de lista fora de uma lista", index + 1);
      }
      parent.push(parseScalar(text.slice(2)));
      continue;
    }

    const match = text.match(/^([A-Za-z_][A-Za-z0-9_-]*):(?:\s*(.*))?$/);
    if (!match || Array.isArray(parent)) {
      throw new MetadataError(source, `linha YAML nao suportada: '${text}'`, index + 1);
    }
    const [, key, rawValue = ""] = match;
    if (Object.hasOwn(parent, key)) {
      throw new MetadataError(source, `chave duplicada '${key}'`, index + 1);
    }
    if (rawValue.trim() === "") {
      const container = nextContainer(lines, index, indent);
      parent[key] = container;
      stack.push({ indent, value: container });
    } else {
      parent[key] = parseScalar(rawValue);
    }
  }
  return root;
}

// Cabecalho de CODIGO. `research/schemas/cabecalho.schema.md` manda todo arquivo carregar
// cabecalho, e diz que em codigo ele vem como bloco `research-meta` em comentario. Nenhuma
// ferramenta lia esse bloco: `parseMarkdown` so entendia front matter `---`, entao
// `parseMarkdownFile` devolvia `metadata: null` para as 21 ferramentas de
// `research/ferramentas/`. A consequencia nao era cosmetica — `montar-contexto.js` resolve
// fonte normativa comparando `metadata.id` com a entidade pedida, e com `null` a rota morria:
// nenhuma ferramenta do fluxo podia ser congelada em bundle, e T-047, T-048 e T-057
// bloquearam por isso (OP-141). O impasse era circular: a tarefa que consertaria a montagem
// precisava da montagem para congelar o proprio codigo-fonte.
//
// Aceita preambulo obrigatorio da linguagem antes do bloco (shebang, e a declaracao de
// encoding do PEP 263 em Python), e para na primeira linha de comentario que nao e
// `chave: valor`.
//
// A parada era, ate 2026-08-19, "na primeira linha que nao e comentario" — e isso engolia a
// prosa comentada que vem DEPOIS do cabecalho. Os dois unicos `.c` de `research/evidencias/`
// documentam o comando de compilacao logo abaixo dos campos, entao essa prosa chegava a
// `parseYamlSubset`, que LANCA; e `montar-contexto.js` chama `parseMarkdownFile` sem
// `try/catch`, entao a excecao abortava o build inteiro em vez de virar referencia nao
// resolvida. T-052 bloqueou por isto (OP-197). Esta e a saida (a) da oportunidade — fechar o
// bloco no parser, e nao editar os `.c`: editar moveria o `sha256` de dois artefatos
// `evidencia.codigo` que `MED-C081` e `MED-C093` citam como produtores dos numeros, e o
// passo de montagem nao tem autoridade para editar artefato cientifico (`agente-cientifico.md` §0.6).
//
// O prefixo de comentario deixou de ser `//` fixo em 2026-09-04 (Z-049). O schema §3 sempre
// disse "aceita o comentario nativo da linguagem (`//`, `#`)"; o parser lia so `//`, entao
// todo `.py` de `research/` que cumpre o schema devolvia `metadata.id` nulo e
// `researchFrameworkSource` de `montar-contexto.js` o classificava como
// `propriedade nao resolvida`. Medido em 2026-09-04 sobre os quatro `.py` do acervo que
// carregam o bloco (`research/evidencias/gate-tautologia-rotas-16-20.py`,
// `research/evidencias/op172-poder-faixa-barata-vs-cara.py` e os dois geradores de
// `research/labs/unificacao-fine-structure-alpha/codigo/`): os quatro davam `null`. A
// montagem de `T-148` so ficou executavel porque transcreveu os bytes dos dois geradores
// verbatim no anexo das instrucoes. Era a mesma familia de `OP-141` e `OP-197`, com um
// terceiro caractere de comentario, e o alcance nao era uma tarefa so: nenhuma tarefa cujo
// objeto fosse codigo Python de `research/` podia ser montada pela porta normal.
//
// O prefixo e CAPTURADO e cobrado por retrovisor nas linhas seguintes: bloco aberto com `//`
// nao aceita continuacao `#`, e vice-versa. Sem isso, um `.js` com prosa `#` logo abaixo do
// cabecalho voltaria a alimentar `parseYamlSubset` — exatamente o defeito que `OP-197`
// fechou.
//
// O preambulo aceito antes do marcador e so o que a LINGUAGEM obriga a vir primeiro: o
// shebang, e a declaracao de encoding do PEP 263, que em Python tem de estar na linha 1 ou 2.
// Os dois geradores do lab abrem com `# -*- coding: utf-8 -*-`. Comentario livre antes do
// bloco continua recusado, porque o schema §3 manda o bloco comecar na primeira linha util.
const RX_RESEARCH_META = /^(?:#![^\n]*\r?\n)?(?:#[^\n]*coding[:=][ \t]*[-_.A-Za-z0-9]+[^\n]*\r?\n)?(\/\/|#) research-meta\r?\n((?:\1[ \t]*[A-Za-z_][\w.-]*[ \t]*:[^\n]*\r?\n)*)/;

function parseResearchMeta(normalized, source) {
  const match = normalized.match(RX_RESEARCH_META);
  if (!match) return null;
  const prefixo = match[1];
  const corpo = match[2]
    .split(/\r?\n/)
    .filter((l) => l.startsWith(prefixo))
    .map((l) => l.slice(prefixo.length).replace(/^ /, ""))
    .join("\n");
  if (!corpo.trim()) return null;
  return {
    metadata: parseYamlSubset(corpo, source),
    body: normalized.slice(match[0].length),
    frontMatter: corpo,
  };
}

function parseMarkdown(content, source = "documento") {
  const normalized = content.replace(/^\uFEFF/, "");
  if (!normalized.startsWith("---\n") && !normalized.startsWith("---\r\n")) {
    return parseResearchMeta(normalized, source) || { metadata: null, body: normalized, frontMatter: null };
  }
  const match = normalized.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) throw new MetadataError(source, "front matter nao foi fechado");
  return {
    metadata: parseYamlSubset(match[1], source),
    body: normalized.slice(match[0].length),
    frontMatter: match[1],
  };
}

function parseMarkdownFile(filePath) {
  const resolved = path.resolve(filePath);
  return parseMarkdown(fs.readFileSync(resolved, "utf8"), resolved);
}

function listMarkdownFiles(root, options = {}) {
  const excluded = new Set(options.exclude || []);
  const result = [];
  if (!fs.existsSync(root)) return result;
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    if (excluded.has(entry.name)) continue;
    const target = path.join(root, entry.name);
    if (entry.isDirectory()) result.push(...listMarkdownFiles(target, options));
    else if (entry.isFile() && entry.name.endsWith(".md")) result.push(target);
  }
  return result;
}

// Data civil no fuso do projeto (-03:00), nao em UTC.
// `new Date().toISOString().slice(0, 10)` da o dia ERRADO das 21h as 24h locais: as 23h58
// de 11/ago em -03:00 ja e 12/ago em UTC, e os documentos passam a se datar um dia a
// frente do resto do acervo. Instante (lease, evento de tarefa) continua em UTC com Z —
// instante nao tem fuso; data civil tem.
const FUSO_MINUTOS = -180;

function dataLocal(agora = new Date()) {
  return new Date(agora.getTime() + FUSO_MINUTOS * 60_000).toISOString().slice(0, 10);
}

function agoraLocal(agora = new Date()) {
  return `${dataLocal(agora)}T${new Date(agora.getTime() + FUSO_MINUTOS * 60_000).toISOString().slice(11, 19)}-03:00`;
}

module.exports = {
  MetadataError,
  agoraLocal,
  dataLocal,
  listMarkdownFiles,
  parseMarkdown,
  parseMarkdownFile,
  parseScalar,
  parseYamlSubset,
};

## research/ferramentas/tarefas.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.tarefas
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-10-06
"use strict";

const { execFileSync } = require("node:child_process");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { parseMarkdownFile } = require("./metadata.js");
const { acquireLease, isExpired, readLease, releaseLease, renewLease } = require("./lease.js");
const { papelAposentado } = require("./papeis.js");
// T-177 — a cobranca do quorum de nivel 3 na TRANSICAO. Ate esta linha existir,
// `linhagensDaTarefa` estava exportada e ninguem a chamava fora da CLI da propria catraca: o
// quorum de nivel 3 era prosa, e `T-176` foi concluida-tentada com 2 linhagens sem que nada
// barrasse. As duas linhas (este require e a chamada de `exigirQuorumNivel3`) sao ancoras de
// LINHA INTEIRA da catraca, entao tira-las reprova `validar.js` no mesmo ato.
const { ARQUIVOS_ANCORADOS, NIVEIS, linhagensDaTarefa, noEscopo } = require("./catraca-normativa.js");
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
//
// `contexto_pendente` entrou por OP-714 (medido em T-138, achado em T-181, consertado em T-183,
// 2026-09-10): era o unico estado de trabalho sem saida lateral, e e alcancavel por quem ja
// julgou, porque `bloqueada -> contexto_pendente` e a volta depois de um bloqueio. A separacao
// recusa `montando_contexto` a quem julgou (SEPARACAO_VIOLADA), entao o julgador ficava sem
// porta nenhuma: em T-138 o ator que abriu `em_revisao` e depois a devolveu a
// `contexto_pendente` nao conseguia tira-la, e sair custou tres despachos — uma montagem
// formal sem bundle so para alcancar `bloqueada`, o bloqueio e o cancelamento pelo diretor.
// Saida escolhida pelo planejador: (b), esta linha. NAO a (a), `contexto_pendente ->
// cancelada` direta: `cancelada` nao esta em EXIGEM_ATOR, entao a aresta abriria cancelamento
// sem ator registrado num estado que ja pode ter tido julgamento, e pularia a decisao que a
// norma da ao diretor na saida do bloqueio (FLUXO.md §3-ter, DESPERTAR.md). `criada ->
// cancelada` se justifica porque `criada` nunca teve julgamento; `contexto_pendente` pode ter.
// Por aqui o bloqueio continua exigindo --oportunidade (porta 3) e cancelar segue sendo ato
// do diretor a partir de `bloqueada`.
const BLOQUEAVEIS = new Set(["contexto_pendente", "montando_contexto", "contexto_pronto", "reivindicada", "executando", "resultado_entregue", "em_revisao"]);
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
  //
  // OP-716 (T-194): `devolvida` nao e o unico caminho de volta. Tarefa que volta por BLOQUEIO
  // (T-092: `em_conformidade -> bloqueada -> contexto_pendente`) nao tinha fotografia nenhuma e
  // o portao rodava cheio sobre `.js` que ela mesma ja tinha entregue. Por isso a fotografia
  // passou a ser gravada tambem em `resultado_entregue`, e quem chama passa aqui a do ULTIMO
  // `resultado_entregue` quando nao ha devolucao pendente (`fotografiaDeReferencia`). Primeira
  // entrega continua sem fotografia. `resultado_entregue` gravado antes de OP-716 nao a tem no
  // evento: desde OP-773 (T-210) ela e derivada do git (`fotografiaDoCommitDoEvento`).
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
// reentrega), igual `manifestoMarkdownOutbox`, e desde OP-716 tambem no de `resultado_entregue`
// (o que ali esta passou pelo portao ou herdou a isencao), para a volta por bloqueio.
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

// OP-773 / OP-798 (T-210): a fotografia de OP-716 e prospectiva, e cadeia cujo ultimo
// `resultado_entregue` foi gravado antes dela (T-092 evento 000010, T-066 evento 000015) nao a
// tem em evento nenhum. A fonte, para ESSE evento e so para ele, sao os blobs de
// `outbox/codigo/*.js` (nivel raso, como `manifestoCodigoOutbox`) no commit git que ACRESCENTOU
// o arquivo do evento, no mesmo formato `nome=sha256;...`. Nada aqui isenta: o portao continua
// comparando o sha256 dos bytes do DISCO com esta referencia, entao `.js` que nao estava naquele
// commit, ou cujos bytes mudaram depois dele, segue pelo portao cheio.
//
// FALHA FECHADA. Sem git, raiz fora de repositorio, evento nao rastreado, mais de um commit
// acrescentando o mesmo arquivo, commit sem `outbox/codigo`, tempo esgotado ou qualquer erro do
// subprocesso devolvem "" -- referencia vazia e portao cheio, como antes deste conserto. Nunca
// excecao nova. Link simbolico e subdiretorio do commit ficam de fora (so blob regular).
//
// O sha256 e o do BLOB, sem filtro de checkout. Onde `core.autocrlf`/`eol` converte fim de linha,
// o disco em CRLF nao bate com o blob em LF e o arquivo NAO e isento: erra para o lado fechado.
//
// So chama o git quando ha `.js` no disco: sem arquivo para comparar nao ha o que isentar, e a
// reentrega comum (sem `outbox/codigo`) nao paga subprocesso. E a unica dependencia de
// subprocesso deste arquivo; os comandos sao de leitura (`log`, `ls-tree`, `cat-file`).
function fotografiaDoCommitDoEvento(evento) {
  try {
    if (!evento?.file) return "";
    const directory = path.dirname(path.dirname(evento.file));
    const codigo = path.join(directory, "outbox", "codigo");
    if (!fs.existsSync(codigo) || !fs.readdirSync(codigo).some((nome) => nome.endsWith(".js"))) return "";
    const git = (args) => execFileSync("git", args, { cwd: directory, stdio: ["ignore", "pipe", "ignore"], windowsHide: true, timeout: 30_000, maxBuffer: 64 * 1024 * 1024 });
    const commits = git(["log", "--diff-filter=A", "--format=%H", "--", `eventos/${path.basename(evento.file)}`]).toString("utf8").split(/\r?\n/).filter(Boolean);
    if (commits.length !== 1 || !/^[0-9a-f]{40,64}$/.test(commits[0])) return "";
    const prefixo = "outbox/codigo/", pares = [];
    for (const entrada of git(["ls-tree", "-z", commits[0], "--", prefixo]).toString("utf8").split("\0").filter(Boolean)) {
      const campos = /^100(?:644|755) blob ([0-9a-f]{40,64})\t([\s\S]+)$/.exec(entrada);
      if (!campos || !campos[2].startsWith(prefixo)) continue;
      const nome = campos[2].slice(prefixo.length);
      if (nome.includes("/") || !nome.endsWith(".js")) continue;
      pares.push([nome, sha256(git(["cat-file", "blob", campos[1]]))]);
    }
    return pares.sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)).map(([nome, digest]) => `${encodeURIComponent(nome)}=${digest}`).join(";");
  } catch {
    return "";
  }
}

// OP-716: a fotografia de `outbox/codigo` contra a qual a reentrega e comparada. Com devolucao
// pendente, e a dela (OP-571, a mais recente). Sem devolucao pendente -- a volta foi por
// bloqueio ou qualquer outro caminho --, e a do ULTIMO `resultado_entregue`, e so dele: se esse
// evento nao gravou fotografia (anterior a OP-716), nao se procura outra mais antiga, porque o
// que esta pinado e o que a tarefa entregou por ultimo -- desde OP-773 a referencia desse MESMO
// evento vem do commit git que o acrescentou (`fotografiaDoCommitDoEvento`), ou fica vazia. Sem
// `resultado_entregue` anterior (primeira entrega) devolve vazio e o portao roda cheio.
function fotografiaDeReferencia(eventos, devolucao) {
  if (devolucao?.payload?.outbox_codigo_sha256) return devolucao.payload.outbox_codigo_sha256;
  for (let i = eventos.length - 1; i >= 0; i -= 1) {
    const evento = eventos[i];
    if (evento.type === "tarefa.transicao" && evento.payload.estado_destino === "resultado_entregue") {
      return evento.payload.outbox_codigo_sha256 || fotografiaDoCommitDoEvento(evento);
    }
  }
  return "";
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
  const capturado = (body.match(/^## Motivo\r?\n\r?\n([\s\S]*)$/m) || [])[1];
  const motivo = capturado?.trim() || "Nao informado.";
  // Z-095: ate 2026-10-06 `transitionTask` assinava o `--reason` CRU e este leitor apara.
  // Motivo com espaco nas pontas gravou evento que nunca reconfere (T-178/000011, motivo
  // terminado em "; "). O escritor agora apara antes de assinar; para os eventos ja gravados,
  // guardamos tambem o texto EXATO que `renderEvent` escreveu (o corpo menos a unica quebra de
  // linha final), e `verifyEvents` o confere quando o aparado nao reconfere. Nao afrouxa a
  // cadeia: o texto conferido continua sendo o do arquivo, e qualquer outro byte diverge.
  const motivoBruto = capturado?.replace(/\r?\n$/, "");
  const payload = {};
  // Allowlist, e ela e uma armadilha: campo de payload que nao estiver aqui some no
  // round-trip, o hash recalculado diverge, e a falha aparece como "Hash invalido" — que se
  // le como adulteracao da cadeia, nao como campo faltando no parser. Foi exatamente o que
  // aconteceu ao introduzir `ator`. Quem acrescentar campo ao payload tem de acrescentar aqui.
  for (const key of ["estado_anterior", "estado_destino", "estado_operacional", "titulo", "papel", "lab", "objetivo_sha256", "objetivo_anterior_sha256", "instrucoes_sha256", "ator", "oportunidade", "superou_bloqueio", "por_criterio_de_morte", "classe", "classe_anterior", "prioridade", "criterio_de_morte", "criterio_de_morte_anterior_sha256", "isencao_criterio_de_morte", "fonte", "fonte_sha256", "outbox_sha256", "outbox_markdown_sha256", "outbox_codigo_sha256", "ancorados_sha256"]) {
    if (metadata[key] !== undefined) payload[key] = String(metadata[key]);
  }
  payload.motivo = motivo;
  const evento = {
    version: 1, taskId: String(metadata.tarefa_id), seq: Number(metadata.sequencia),
    eventId: String(metadata.evento_id), at: String(metadata.ocorrido_em),
    type: String(metadata.tipo_evento), payload,
    prevHash: metadata.hash_anterior === null || metadata.hash_anterior === "null" ? null : String(metadata.hash_anterior),
    hash: String(metadata.hash), file,
  };
  // Nao enumeravel: fica fora do `{ ...event }` que vai ao hash e fora da saida JSON de `show`.
  if (motivoBruto && motivoBruto !== motivo) Object.defineProperty(evento, "motivoBruto", { value: motivoBruto, enumerable: false, writable: true });
  return evento;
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
    let confere = event.hash === eventHash(unsigned);
    if (!confere && event.motivoBruto) {
      // Z-095: evento gravado antes do conserto com o motivo cru. Se o texto exato do arquivo
      // reconfere, ele e o motivo assinado, e e o que o evento devolve.
      const exato = { ...unsigned, payload: { ...unsigned.payload, motivo: event.motivoBruto } };
      if (event.hash === eventHash(exato)) { confere = true; event.payload.motivo = event.motivoBruto; }
    }
    if (event.prevHash !== previous || !confere) throw taskError("EVENT_CHAIN_CORRUPT", `Hash invalido no evento ${index + 1}.`);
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
// T-177 — quais arquivos guardados por ancora mudaram desde que ESTA tarefa comecou a
// executar. Nao depende de `git` (o portao nao pode ficar mudo quando um subprocesso falha),
// roda em qualquer raiz e e testavel sem montar repositorio.
//
// T-196 (OP-701) — ate aqui o sinal era SO o mtime contra a ULTIMA entrada em `executando`, e
// o comentario dizia que ele "nao erra para o lado de dispensar". Errava, por duas rotas
// medidas em RC-T-177-r2 e reproduzidas pelos testes `T-196 rota A/B` de
// `research/testes/catraca-normativa.test.js`:
//   rota A — `fs.utimesSync` rebobina o mtime de um arquivo editado de verdade, e o portao
//            ficava mudo (exit 0 com uma linhagem);
//   rota B — edicao na rodada 1, `devolvida`, reexecucao sem retocar: a janela reabria na
//            rodada 2 e esquecia a edicao, sem adversario nenhum.
// O conserto tem as duas metades que a OP nomeia:
//   (1) CONTEUDO: a entrada em `reivindicada` e em `executando` grava `ancorados_sha256`, o
//       sha256 de cada arquivo de ARQUIVOS_ANCORADOS; na transicao, arquivo cujo digest atual
//       difere da PRIMEIRA fotografia gravada conta como tocado, qualquer que seja o mtime;
//   (2) JANELA QUE NAO ESQUECE: a janela de mtime comeca na PRIMEIRA entrada em `reivindicada`
//       ou `executando` da tarefa inteira, e nao na ultima. Nenhuma volta anterior passou por
//       `concluida`, entao nenhuma edicao anterior foi julgada com quorum: esquece-la e dispensar.
// O mtime continua valendo como sinal adicional (tocado = mtime na janela OU digest diferente),
// porque e o unico sinal que alcanca tarefa cuja primeira entrada e anterior a T-196 e nao tem
// fotografia.
//
// O LIMITE, dito sem eufemismo: (a) os dois sinais sao APROXIMACAO POR CIMA — acusam mudanca
// feita por OUTRA tarefa dentro da janela, e a janela agora e mais longa; erram para o lado
// de cobrar, que e o seguro; (b) tarefa cuja primeira entrada nao gravou fotografia (anterior
// a T-196) so tem o mtime, e para ela a rota A continua aberta; (c) edicao feita ANTES da
// primeira `reivindicada` (durante a montagem) entra na propria fotografia e nao e vista por
// nenhum dos dois sinais. Nao ha, portanto, afirmacao de que o sinal nunca dispensa.
function fotografiaAncorados(projectRoot) {
  return ARQUIVOS_ANCORADOS.map((rel) => {
    let digest = "ausente";
    try { digest = sha256(fs.readFileSync(path.join(projectRoot, rel))); } catch {}
    return `${encodeURIComponent(rel)}=${digest}`;
  }).join(";");
}

function arquivosNivel3Tocados(projectRoot, desdeISO, fotografia = "") {
  const desde = Date.parse(desdeISO || "");
  if (!Number.isFinite(desde)) return null;
  const antes = parsePares(fotografia);
  const agora = antes.size ? parsePares(fotografiaAncorados(projectRoot)) : new Map();
  return ARQUIVOS_ANCORADOS.filter((rel) => {
    if (antes.has(rel) && antes.get(rel) !== agora.get(rel)) return true;
    try { return fs.statSync(path.join(projectRoot, rel)).mtimeMs > desde; } catch { return false; }
  });
}

// T-196: o inicio da janela e a fotografia de referencia, ambos da PRIMEIRA vez, nunca da ultima.
function janelaNivel3(eventos) {
  const entradas = eventos.filter((e) => e.type === "tarefa.transicao" && (e.payload.estado_destino === "reivindicada" || e.payload.estado_destino === "executando"));
  return { desde: entradas[0]?.at || null, fotografia: entradas.find((e) => e.payload.ancorados_sha256)?.payload.ancorados_sha256 || "" };
}

// A cobranca em si. Estreita de proposito: so em `concluida`, so em raiz que E copia do
// repositorio, e so quando algum arquivo guardado por ancora mudou na janela de execucao.
// Tarefa que nao toca nivel 3 transiciona como sempre transicionou — e ha teste para isso.
// Conta so as linhagens que carregam PAPEL (achado 2 de RC-T-176: contar qualquer transicao
// dizia ATINGIDO com tres montagens sucessivas) e soma o ator desta transicao, que ainda nao
// tem evento no disco.
function exigirQuorumNivel3(root, id, eventos, previous, status, ator) {
  if (status !== "concluida") return null;
  const projectRoot = path.resolve(raizAbsoluta(root), "..", "..");
  if (!noEscopo(projectRoot)) return null;
  const janela = janelaNivel3(eventos);
  const tocados = arquivosNivel3Tocados(projectRoot, janela.desde, janela.fotografia);
  if (!tocados || !tocados.length) return { cobrado: false, tocados: tocados || [] };
  const exigido = NIVEIS[3].quorum;
  const { linhagens, papeis } = linhagensDaTarefa(projectRoot, id, { comPapel: true, extras: [{ ator, estadoAnterior: previous, estadoDestino: status }] });
  if (linhagens.length < exigido) {
    throw taskError("QUORUM_N3_INSUFICIENTE", `${id} tocou ${tocados.length} arquivo(s) guardado(s) por ancora de nivel 3 (${tocados.join(", ")}) durante a execucao, e o nivel 3 exige ${exigido} linhagens independentes entre executor, critico e integrador. Contadas ${linhagens.length}: [${linhagens.join(" | ")}] (executor: ${papeis.executor?.join(" | ") || "AUSENTE"}; critico: ${papeis.critico?.join(" | ") || "AUSENTE"}; integrador: ${papeis.integrador?.join(" | ") || "AUSENTE"}). Rotulo distinto nao basta: 'sub-agente-1-x' e 'agente-1' sao a MESMA linhagem. Confira com 'node research/ferramentas/catraca-normativa.js quorum --id ${id}'.`);
  }
  return { cobrado: true, tocados, linhagens };
}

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
    // OP-587: uma sonda de porta nao e entrega; use --dry-run para conferir sem gravar.
    if (status === "resultado_entregue" && /^teste[\s-]+de[\s-]+porta[.!]?$/i.test(String(options.reason || "").trim())) {
      throw taskError("ENTREGA_SEM_RELATO", "Motivo 'teste de porta' nao descreve entrega. Use --dry-run para sondar e informe o que mudou para efetivar a entrega.");
    }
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
    // OP-716: sem devolucao pendente, a referencia e a fotografia do ultimo `resultado_entregue`.
    const codigoAnterior = status === "resultado_entregue" && previous === "executando"
      ? fotografiaDeReferencia(current.events, devolucaoAntesDaEntrega)
      : "";
    if (status === "resultado_entregue") validateDeliveryReady(directory, id, { codigoAnterior });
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
      const { pareceresEm, parecerVigente, ultimaEntrega } = require("./revisao-critica.js");
      const pareceres = pareceresEm(path.resolve(raizAbsoluta(root), ".."), id);

      // Porta 4 — merito aprovado sem parecer. `em_conformidade` AFIRMA que o merito foi
      // julgado; sem artefato a afirmacao nao tem lastro, e o que nao esta escrito ninguem
      // contesta. So `em_conformidade` exige: `concluida` vem depois e ja herda a exigencia.
      if (status === "em_conformidade" && !pareceres.some((p) => p.corpo_escrito)) {
        throw taskError("PARECER_AUSENTE", `Nenhum parecer 'avaliacao.revisao_critica' com alvo_entidade ${id}. Passar a em_conformidade sem parecer e declarar merito julgado sem julgar: escreva o parecer com 'node research/ferramentas/revisao-critica.js criar --alvo ${id} --severidade bloqueante|maior|menor --titulo "<o que foi medido>"' antes de transicionar.`);
      }

      if (status === "em_conformidade" && !pareceres.some((p) =>
        p.corpo_escrito && p.estado !== "retirada" && parecerVigente(p, ultimaEntrega(current.events), path.resolve(raizAbsoluta(root), "../..")))) {
        throw taskError("PARECER_DESATUALIZADO", `${id}: nenhum parecer vigente para a ultima entrega; emita o julgamento desta entrega antes de transicionar.`);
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
    // Porta 7 (T-177) — quorum de nivel 3 cobrado por CODIGO, e nao so por prosa. Fica ANTES
    // do retorno de `--dry-run` de proposito: perguntar se a porta passa tem de exercer a
    // cobranca, senao a conferencia mente sobre o portao que ela diz conferir.
    exigirQuorumNivel3(root, id, current.events, previous, status, atorEfetivo);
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
    // OP-716: tambem em `resultado_entregue`, para a reentrega que volta sem passar por `devolvida`.
    const outboxCodigoSha256 = status === "devolvida" || status === "resultado_entregue" ? manifestoCodigoOutbox(directory) : "";
    // T-196 (OP-701): a fotografia de conteudo dos arquivos guardados por ancora, contra a qual
    // `exigirQuorumNivel3` compara na `concluida`. So em raiz que E copia do repositorio, pela
    // mesma regra que decide se a cobranca olha; fora dela a chave nao entra.
    const raizDoProjeto = path.resolve(raizAbsoluta(root), "..", "..");
    const ancoradosSha256 = (status === "reivindicada" || status === "executando") && noEscopo(raizDoProjeto) ? fotografiaAncorados(raizDoProjeto) : "";
    const event = { version: 1, taskId: id, seq: current.events.length + 1, eventId: options.eventId || crypto.randomUUID(), at: ocorridoEm, type: "tarefa.transicao", payload: { estado_anterior: previous, estado_destino: status, motivo: String(options.reason || "").trim() || "Transicao operacional.", ...(atorEfetivo ? { ator: atorEfetivo } : {}), ...(options.oportunidade ? { oportunidade: options.oportunidade } : {}), ...(bloqueioSuperado ? { superou_bloqueio: bloqueioSuperado } : {}), ...(options.porCriterioDeMorte ? { por_criterio_de_morte: "sim" } : {}), ...(status === "devolvida" ? { outbox_sha256: digestOutbox(directory), outbox_markdown_sha256: manifestoMarkdownOutbox(directory) } : {}), ...(outboxCodigoSha256 ? { outbox_codigo_sha256: outboxCodigoSha256 } : {}), ...(ancoradosSha256 ? { ancorados_sha256: ancoradosSha256 } : {}) }, prevHash: current.events.at(-1).hash };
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
module.exports = { CLAIM_TTL_MS, CLASSES, ESTADOS_DE_VEREDITO, ESTADOS_VIVOS, EXECUCAO_CLAIM_TTL_MS, MONTAGEM_TTL_MS, NEXT, PRIORIDADE_MAX, PRIORIDADE_MIN, PRIORIDADE_PADRAO, STATES, TERMINAL, arquivosNivel3Tocados, atorDe, atoresDe, createTask, exigirQuorumNivel3, tituloDeTarefa, leaseAtiva, listTasks, bloqueiosAbertos, diretorioLeaseVeredito, estadoDaOportunidade, eventHash, fotografiaDeReferencia, fotografiaDoCommitDoEvento, oportunidadeDoUltimoBloqueio, parseFlags, readEvents, readTask, recoverTask, reescoparTask, reduceEvents, resolveWithin, taskContractDigest, transitionTask, validateDeliveryReady, verifyEvents };
if (require.main === module) main().catch((error) => { process.stderr.write(`[${error.code || "ERROR"}] ${error.message}\n`); process.exitCode = 1; });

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
const { spawnSync } = require("node:child_process");
const path = require("node:path");
const { agoraLocal, listMarkdownFiles, parseMarkdownFile } = require("./metadata");
const { appendHistory, createHistory } = require("./historico");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const DIRETORIO = path.join(PROJECT_ROOT, "research", "revisoes");
const SEVERIDADES = new Set(["bloqueante", "maior", "menor"]);
const ESTADOS = new Set(["aberta", "resolvida", "retirada"]);
const SECOES_PARECER = ["Contrato e execução", "Achados", "Explicação rival", "O que não caiu", "Oportunidades"];

// OP-700: titulo e comentarios do gabarito nao sao julgamento emitido.
// Nao julga merito nem exige tamanho minimo: prosa curta continua admissivel.
function parecerTemCorpo(body) {
  return String(body || "").replace(/<!--[\s\S]*?-->/g, "")
    .split(/\r?\n/).filter((linha) => !/^\s*#{1,6}(?:\s|$)/.test(linha) && !/^\s*(?:---+|\*\*\*+)\s*$/.test(linha))
    .join("\n").trim().length > 0;
}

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
      corpo_escrito: parecerTemCorpo(parsed.body),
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

// OP-580: consulta comum aos portoes; preserva a indexacao sem expandir faixas.
function bloqueiosDoAlvo(indice, id) {
  return [...indice].flatMap(([alvo, pareceres]) => alvoCobre(alvo, id) ? pareceres : []);
}

// OP-583: a mesma regra serve a orientacao e a transicao efetiva.
function parecerVigente(p, entrega, baseRepo) {
  if (entrega === null) return true;
  const bruto = String(p.atualizado_em || p.criado_em || "").trim();
  const data = Date.parse(bruto);
  if (!Number.isFinite(data)) return false;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(bruto)) return data >= entrega;
  // Compatibilidade com pareceres legados sem hora (OP-559).
  const r = spawnSync("git", ["-C", baseRepo, "log", "-1", "--format=%aI", "--", p.arquivo], { encoding: "utf8" });
  const real = r.status === 0 ? Date.parse(String(r.stdout || "").trim()) : NaN;
  return (Number.isFinite(real) ? real : data + 86400000 - 1) >= entrega;
}

function ultimaEntrega(eventos) {
  const instantes = eventos.filter((e) => e.type === "tarefa.transicao" && e.payload?.estado_destino === "resultado_entregue")
    .map((e) => Date.parse(e.at)).filter(Number.isFinite);
  return instantes.length ? Math.max(...instantes) : null;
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

module.exports = { ESTADOS, SECOES_PARECER, SEVERIDADES, alvoCobre, bloqueios, bloqueiosDoAlvo, conferirCriacao, criar, encerrar, pareceresDe, pareceresEm, parecerVigente, ultimaEntrega };

## research/ferramentas/labs.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.labs
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-12
// atualizado_em: 2026-08-26
"use strict";

// Lab como entidade de primeira classe: uma pesquisa EM ABERTO, com dados a conferir.
//
// Ate aqui o fluxo tinha uma fila global e nenhuma nocao de lab, entao "acabaram as tarefas
// DESTE lab" nao era uma pergunta que o sistema soubesse fazer — so sabia responder
// "acabaram as tarefas". Sem essa pergunta nao ha diretor, porque diretor e por lab.
//
// A anatomia vem do legado, nao foi inventada. `LOG_PESQUISA.md` de cada lab ja carregava:
// objeto (UMA quantidade), o que o lab NAO e, heranca, o que NAO fazer, linhas abandonadas.
// Os dois ultimos sao o que impede um agente de repetir tecnica ja marcada como falha — e
// perder isso na migracao custaria mais que perder os dados, porque dado se recomputa e
// tentativa fracassada se repete.

const fs = require("node:fs");
const path = require("node:path");
const { appendHistory, createHistory, historyPathFor } = require("./historico.js");
const { dataLocal, listMarkdownFiles, parseMarkdownFile } = require("./metadata");
const { ESTADOS_VIVOS, listTasks } = require("./tarefas");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const LABS = path.join(PROJECT_ROOT, "research", "labs");
const RAIZ_TAREFAS = path.join("research", "tarefas");

const ESTADOS = new Set(["aberta", "em_curso", "suspensa", "encerrada"]);
// Encerrar exige dizer COMO. "Resolvida" e "abandonada" contam a mesma coisa no indice e
// significam coisas opostas para quem for reabrir.
const DESFECHOS = new Set(["resolvida", "refutada", "abandonada", "superada", "absorvida"]);

const slug = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
  .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);

function criar(options) {
  const nome = String(options.nome || "").trim();
  if (!nome) throw new Error("--nome obrigatorio");
  const objeto = String(options.objeto || "").trim();
  if (objeto.length < 20) throw new Error("--objeto obrigatorio, e ele e UMA quantidade ou pergunta, nao um tema");
  const encerramento = String(options.encerramento || "").trim();
  if (encerramento.length < 20) {
    throw new Error("--encerramento obrigatorio: sem criterio de encerramento o lab nunca fecha, e lab que nunca fecha vira deposito");
  }
  const id = `LAB-${slug(nome).toUpperCase()}`;
  const dir = path.join(LABS, slug(nome));
  const arquivo = path.join(dir, "lab.md");
  if (fs.existsSync(arquivo)) throw new Error(`lab ja existe: ${path.relative(PROJECT_ROOT, arquivo)}`);
  fs.mkdirSync(dir, { recursive: true });
  const data = options.data && options.data !== "true" ? options.data : dataLocal();

  const corpo = [
    "---",
    `id: ${id}`,
    "tipo_documento: investigacao.lab",
    "estado_documental: ativo",
    "autoria: Guilherme Farias Lima",
    `estado_lab: ${options.estado && ESTADOS.has(options.estado) ? options.estado : "aberta"}`,
    options.origem_legada ? `origem_legada: ${options.origem_legada}` : null,
    options.origem ? `origem: ${options.origem}` : "origem: criado pelo curador a partir da fila de oportunidades",
    `criado_em: ${data}`,
    `atualizado_em: ${data}`,
    "---",
    "",
    `# ${id} — ${nome}`,
    "",
    "## Objeto",
    "",
    objeto,
    "",
    "## O que este lab NÃO é",
    "",
    options.nao_e || "<!-- escopo negativo: os objetos vizinhos que pertencem a OUTROS labs, nomeados. Sem isto o lab absorve tudo que encosta nele. -->",
    "",
    "## Herança",
    "",
    options.heranca || "<!-- de onde vem: lab anterior, oportunidade, claim, retratação. -->",
    "",
    "## Critério de encerramento",
    "",
    encerramento,
    "",
    "## Técnicas descartadas",
    "",
    "<!-- Append-only. Cada linha: técnica, por que falhou, e onde está a evidência.",
    "     Existe para impedir que um agente repita tentativa já marcada como falha —",
    "     dado se recomputa, tentativa fracassada se repete. -->",
    "",
    "## Dados a conferir",
    "",
    options.dados || "<!-- artefatos que este lab produziu e que ainda não foram verificados. -->",
    "",
  ].filter((l) => l !== null).join("\n");

  fs.writeFileSync(arquivo, corpo, "utf8");
  try {
    createHistory(arquivo, {
      motivo: `lab ${id} criado com objeto e criterio de encerramento declarados`,
      papel: options.ator && options.ator !== "true" ? options.ator : "diretor",
      origem: options.origem && options.origem !== "true" ? options.origem : "labs.js criar",
      data,
      root: PROJECT_ROOT,
    });
  } catch (error) {
    fs.rmSync(arquivo, { force: true });
    throw error;
  }
  return { id, arquivo: path.relative(PROJECT_ROOT, arquivo).split(path.sep).join("/") };
}

function ler() {
  const saida = [];
  if (!fs.existsSync(LABS)) return saida;
  for (const arquivo of listMarkdownFiles(LABS)) {
    if (!arquivo.endsWith(`${path.sep}lab.md`)) continue;
    let parsed;
    try { parsed = parseMarkdownFile(arquivo); } catch { continue; }
    const meta = parsed.metadata || {};
    if (meta.tipo_documento !== "investigacao.lab") continue;
    saida.push({
      id: String(meta.id),
      estado_lab: String(meta.estado_lab),
      desfecho: meta.desfecho ? String(meta.desfecho) : null,
      origem_legada: meta.origem_legada ? String(meta.origem_legada) : null,
      slug: path.basename(path.dirname(arquivo)),
      arquivo: path.relative(PROJECT_ROOT, arquivo).split(path.sep).join("/"),
    });
  }
  return saida.sort((a, b) => a.id.localeCompare(b.id));
}

// A pergunta que o fluxo nao sabia fazer. Lab aberto sem tarefa viva e o gatilho do diretor:
// nao ha o que executar ali, e alguem precisa decidir o que vem em seguida.
function semTarefaViva(options = {}) {
  const root = options.root || RAIZ_TAREFAS;
  const tarefas = listTasks(root).filter((t) => ESTADOS_VIVOS.has(t.status));
  const porLab = new Map();
  for (const t of tarefas) {
    const lab = t.lab || null;
    if (!lab) continue;
    porLab.set(lab, (porLab.get(lab) || 0) + 1);
  }
  return ler()
    .filter((l) => l.estado_lab === "aberta" || l.estado_lab === "em_curso")
    .map((l) => ({ ...l, tarefas_vivas: porLab.get(l.id) || 0 }))
    .filter((l) => l.tarefas_vivas === 0);
}

// Fatiar por LINHA, nao por regex. Ate 2026-08-26 as duas ancoras de secao desta funcao
// fechavam com `(?=^## |\Z)`, e `\Z` NAO EXISTE em JavaScript: e o caractere literal `Z`
// (o habito vem de Python, Ruby e PCRE, onde ele e ancora de fim-de-texto). Com ele o
// lookahead so fecha quando vem OUTRA secao `## `, entao a ULTIMA secao do arquivo nunca
// casa. Medido nos 18 `lab.md` do repositorio: `## Dados a conferir` e a ultima em TODOS, e
// falhava em todos — `atualizar --dados` morria em "secao 'Dados a conferir' ausente".
// `--descartar` casava so porque `## Técnicas descartadas` nao e a ultima; e como aquele
// caminho usa `replace`, o dia em que ela virasse a ultima o registro do diretor seria
// descartado EM SILENCIO.
//
// Trocar `\Z` por `$(?![\s\S])` conserta o casamento e abre outra armadilha: com a flag `m`
// o grupo do corpo casa VAZIO, e a substituicao empilha o corpo novo dentro do cabecalho
// antigo em vez de trocar (tres chamadas, tres copias). Achar o cabecalho e andar ate o
// proximo `## ` nao tem sutileza nenhuma.
function fatiarSecao(linhas, titulo) {
  const inicio = linhas.findIndex((l) => l.trim() === `## ${titulo}`);
  if (inicio === -1) return null;
  let fim = inicio + 1;
  while (fim < linhas.length && !linhas[fim].startsWith("## ")) fim += 1;
  return { inicio, fim, corpo: linhas.slice(inicio + 1, fim) };
}

// Troca o corpo da secao e devolve o texto inteiro. Idempotente por construcao: o cabecalho
// fica onde estava, o corpo novo entra com uma linha em branco de cada lado, e todo o resto
// do arquivo passa byte a byte — inclusive quando a secao e a ultima do arquivo.
function comCorpoDeSecao(texto, titulo, corpo, slugLab) {
  const linhas = texto.split("\n");
  const fatia = fatiarSecao(linhas, titulo);
  if (!fatia) throw new Error(`secao '${titulo}' ausente em ${slugLab}`);
  return [...linhas.slice(0, fatia.inicio + 1), "", ...corpo, "", ...linhas.slice(fatia.fim)].join("\n");
}

// O diretor precisa poder ESCREVER o objeto e o criterio que o papel dele manda formular.
// Sem isto ele acordava, lia que a primeira entrega era formular o objeto, e nao tinha onde.
function atualizar(slugLab, campos) {
  const arquivo = path.join(LABS, slugLab, "lab.md");
  if (!fs.existsSync(arquivo)) throw new Error(`lab nao encontrado: ${slugLab}`);
  const textoAnterior = fs.readFileSync(arquivo, "utf8");
  if (!fs.existsSync(historyPathFor(arquivo))) {
    throw new Error(`historico ausente: ${path.relative(PROJECT_ROOT, historyPathFor(arquivo))} — use 'criar'`);
  }
  let texto = textoAnterior;
  const secoes = { objeto: "Objeto", encerramento: "Critério de encerramento", dados: "Dados a conferir", nao_e: "O que este lab NÃO é", heranca: "Herança" };
  for (const [chave, titulo] of Object.entries(secoes)) {
    if (!campos[chave]) continue;
    texto = comCorpoDeSecao(texto, titulo, String(campos[chave]).split("\n"), slugLab);
  }
  // Tecnica descartada e append-only: e o registro que impede o proximo diretor de repetir
  // tentativa ja marcada como falha, e sobrescreve-lo apagaria exatamente isso. Secao ausente
  // agora REPROVA em vez de virar no-op: perder a licao em silencio e o modo de falha que
  // este caminho existe para impedir.
  if (campos.descartar) {
    const titulo = "Técnicas descartadas";
    const fatia = fatiarSecao(texto.split("\n"), titulo);
    if (!fatia) throw new Error(`secao '${titulo}' ausente em ${slugLab}`);
    const anterior = fatia.corpo.slice();
    while (anterior.length && anterior[0].trim() === "") anterior.shift();
    while (anterior.length && anterior[anterior.length - 1].trim() === "") anterior.pop();
    texto = comCorpoDeSecao(texto, titulo, [...anterior, "", `- ${campos.descartar}`], slugLab);
  }
  if (campos.estado) {
    if (!ESTADOS.has(campos.estado)) throw new Error(`estado_lab invalido '${campos.estado}'`);
    texto = texto.replace(/^estado_lab: .*$/m, `estado_lab: ${campos.estado}`);
  }
  if (campos.desfecho) {
    if (!DESFECHOS.has(campos.desfecho)) throw new Error(`desfecho invalido '${campos.desfecho}'`);
    texto = /^desfecho: /m.test(texto)
      ? texto.replace(/^desfecho: .*$/m, `desfecho: ${campos.desfecho}`)
      : texto.replace(/^estado_lab: (.*)$/m, `estado_lab: $1\ndesfecho: ${campos.desfecho}`);
  }
  texto = texto.replace(/^atualizado_em: .*$/m, `atualizado_em: ${campos.data || dataLocal()}`);

  // Chamada que nao muda um byte nao e um evento. Sem esta guarda, repetir a mesma
  // atualizacao empilhava uma entrada de historico por chamada, descrevendo uma mudanca que
  // nao houve — e historico que registra nao-mudanca deixa de servir para achar a mudanca.
  if (texto === textoAnterior) return path.relative(PROJECT_ROOT, arquivo).split(path.sep).join("/");

  fs.writeFileSync(arquivo, texto, "utf8");

  // `lab.md` tem historico proprio, e `validar.js` compara o digest do arquivo com a ultima
  // entrada dele. Esta funcao reescrevia secoes e nunca registrava, entao TODA formulacao de
  // objeto pelo diretor deixava o aviso *"mudou fora do protocolo"* para tras — 14 labs de
  // uma vez, na rodada de 14/ago. Quem escreve registra; foi o mesmo conserto que
  // `preparar-linhagem.js aplicar` recebeu no mesmo dia, pela mesma causa.
  try {
    appendHistory(arquivo, {
      motivo: `campos atualizados: ${Object.keys(campos).filter((k) => campos[k] && !["ator", "data", "origem_historico"].includes(k)).join(", ")}`,
      tipo: "correcao",
      papel: campos.ator || "diretor",
      origem: campos.origem_historico || "labs.js atualizar",
      data: campos.data || dataLocal(),
    });
  } catch (error) {
    fs.writeFileSync(arquivo, textoAnterior, "utf8");
    throw error;
  }

  return path.relative(PROJECT_ROOT, arquivo).split(path.sep).join("/");
}

function encerrar(slugLab, campos) {
  const arquivo = path.join(LABS, slugLab, "lab.md");
  if (!fs.existsSync(arquivo)) throw new Error(`lab nao encontrado: ${slugLab}`);
  const atual = parseMarkdownFile(arquivo).metadata || {};
  if (atual.estado_lab === "encerrada") {
    throw new Error(`lab '${slugLab}' ja esta encerrado como '${atual.desfecho || "sem desfecho"}'`);
  }
  if (!campos.desfecho) {
    throw new Error("--desfecho obrigatorio: 'resolvida' e 'abandonada' contam a mesma coisa no indice e significam coisas opostas para quem for reabrir");
  }
  return atualizar(slugLab, { ...campos, estado: "encerrada", origem_historico: "labs.js encerrar" });
}

function main(argv) {
  const [comando, ...resto] = argv;
  const o = {};
  for (let i = 0; i < resto.length; i += 1) {
    if (!resto[i].startsWith("--")) continue;
    o[resto[i].slice(2)] = resto[i + 1] && !resto[i + 1].startsWith("--") ? resto[(i += 1)] : "true";
  }
  if (comando === "criar") { const r = criar(o); console.log(`${r.id} -> ${r.arquivo}`); return 0; }
  if (comando === "listar") {
    const labs = ler();
    for (const l of labs) console.log(`${l.id.padEnd(42)} ${l.estado_lab.padEnd(10)} ${l.origem_legada || ""}`);
    console.log(`${labs.length} lab(s)`);
    return 0;
  }
  if (comando === "atualizar") { console.log(`atualizado: ${atualizar(o.lab, o)}`); return 0; }
  if (comando === "encerrar") {
    console.log(`encerrado: ${encerrar(o.lab, o)}`);
    return 0;
  }
  if (comando === "sem-tarefa") {
    const labs = semTarefaViva({ root: o.root });
    for (const l of labs) console.log(`${l.id.padEnd(42)} ${l.estado_lab} — sem tarefa viva, precisa de diretor`);
    console.log(`${labs.length} lab(s) sem tarefa viva`);
    return 0;
  }
  console.log("uso: labs.js <criar|listar|atualizar|encerrar|sem-tarefa> [--lab slug] [--objeto O] [--encerramento E] [--descartar T] [--desfecho D]");
  return 1;
}

if (require.main === module) {
  try { process.exitCode = main(process.argv.slice(2)); }
  catch (e) { console.error(`[LABS] ${e.message}`); process.exitCode = 1; }
}

module.exports = { DESFECHOS, ESTADOS, atualizar, criar, encerrar, ler, semTarefaViva };

## research/ferramentas/oportunidades.js

// research-meta
// id: research.ferramentas.oportunidades
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-05
// atualizado_em: 2026-09-07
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
// `sem_desfecho` e o sexto estado, instalado por `DEC-006` (T-170): a oportunidade cuja tarefa
// derivada chegou a estado terminal SEM resolve-la. Ele afirma duas coisas e nenhuma a mais —
// nada resolveu a oportunidade, e nao ha tarefa a caminho nem em curso. Nao afirma que a
// oportunidade esta errada, morta ou recusada: por isso nao e `encerrada` (que exige apontar o
// artefato que a resolveu, schema linha 47) nem `recusada` (que e decisao do planejador).
//
// O IDENTIFICADOR E PROPOSTA, e isto esta escrito aqui de proposito. `DEC-006` secao 3 decidiu
// a FORMA — um estado novo, fora dos cinco — e nao o nome; o "ex." de "ex. `sem_desfecho`" e
// literal. Quem sela e o dono (`protocolos/escalada-ao-dono.md` secao 1, item 1). Se ele selar
// outro nome, a troca e literal e esta contada em `research/tarefas/T-170/outbox/resultado.md`.
const STATES = new Set(["aberta", "aceita", "em_tarefa", "sem_desfecho", "recusada", "encerrada"]);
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
    // T-170: sem esta secao a projecao ENGOLIRIA o estado novo. `section` so imprime o que
    // recebe, e a fila e o unico lugar onde as oportunidades aparecem juntas — uma faixa sem
    // secao seria invisivel exatamente como as 25 orfas que `DEC-006` mediu, que e o defeito
    // que este estado existe para acabar.
    ...section("Sem desfecho (a tarefa terminou e nada as resolveu)", byState("sem_desfecho")),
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
  // T-170: `sem_desfecho` entra no conjunto padrao. A afericao pergunta "o que esta OP mediu
  // continua no disco de hoje?", e para uma OP que nada resolveu a resposta importa MAIS, nao
  // menos: e dela que sai a decisao de refazer, encerrar ou recusar. Deixa-la fora repetiria a
  // invisibilidade que `DEC-006` mede. `recusada` e `encerrada` seguem fora — nelas a decisao
  // ja foi tomada e reler nao muda nada.
  const alvos = new Set(estados || ["aberta", "aceita", "em_tarefa", "sem_desfecho"]);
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

// Z-065. `--artefato` e obrigatorio, e nao e adorno: `oportunidade.schema.md:47` diz que
// `estado: encerrada` EXIGE apontar o artefato que a resolveu, e ate aqui nada no caminho de
// `encerrar` cobrava isso. O unico portao era `pareceresBloqueantesDaOrigem` (acima), e ele so
// dispara quando a `origem` da OP casa `/T-[0-9]{2,}/` — em `OP-018` (`origem`
// `retrospectiva:bloqueios-abertos (2026-08-12)`) o portao passou vazio e o rotulo foi gravado
// sem referente. Medido em 2026-09-07 sobre o front matter de `research/oportunidades/`: 398
// documentos em `encerrada`, 180 com entrada de historico de origem `oportunidades.js encerrar`,
// 218 sem nenhuma.
//
// O artefato vai para a MESMA linha de historico do ato que grava o estado, no molde de
// `--tarefa` em `marcarSemDesfecho`: o prefixo `artefato:` e o que a guarda de `validar.js`
// procura, entao ele e formato e nao enfeite. Nao vai para o front matter porque campo novo e
// mudanca de `oportunidade.schema.md`, e a linha 47 dele ja enuncia a exigencia — o que faltava
// era o ato cobra-la.
function encerrarOportunidade(id, { motivo, artefato, papel, mesmoComParecer, raiz = projectRoot() } = {}) {
  if (!new RegExp("^OP-\\d{3,}$").test(String(id || ""))) throw new Error("--id obrigatorio no formato OP-NNN");
  if (!motivo || String(motivo).trim().length < 20) throw new Error("--motivo obrigatorio, minimo 20 caracteres");
  const artefatoLimpo = String(artefato == null ? "" : artefato).trim();
  if (artefatoLimpo.length < 3 || artefatoLimpo === "true") {
    throw new Error("--artefato obrigatorio: \'encerrada\' e o unico estado que aponta o artefato que resolveu a oportunidade (oportunidade.schema.md:47). Passe o caminho, id ou referencia do que a resolveu — minimo 3 caracteres");
  }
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
    appendHistory(arquivo, { motivo: "artefato: " + artefatoLimpo + " — " + String(motivo).trim() + sufixo, papel: papel || "sistema", origem: "oportunidades.js encerrar", tipo: "reclassificacao" });
  } catch (error) {
    console.error("[OPORTUNIDADES] historico nao registrado para " + id + ": " + error.message);
  }
  return { id, arquivo: path.relative(raiz, arquivo).split(path.sep).join("/"), artefato: artefatoLimpo, alvo, pareceres: pareceres.map((p) => p.id) };
}

// A SAIDA QUE A MAQUINA NAO TINHA (T-170, implementando `DEC-006`).
//
// `em_tarefa` tinha entrada automatica (`planejar.marcarEmTarefa`) e nenhuma saida: quando a
// tarefa derivada chegava a estado terminal, nada movia a oportunidade, e o rotulo passava a
// mentir para a triagem seguinte. Medido em `T-167`: 25 oportunidades assim, 24 com tarefa
// `concluida`. Esta funcao e a saida, e e ATO COM RASTRO no molde de `encerrarOportunidade` —
// front matter e linha de historico no MESMO ato. Editar o documento a mao produziria de novo
// o estado sem rastro que e o defeito, e nao o conserto dele.
//
// `--tarefa` e obrigatorio e nao e adorno. O vinculo OP->tarefa nao existe em campo: `T-167`
// mediu a regex do gerador alcancando 20 de 29 pares, e inventar um vinculo foi exatamente o
// erro do caminho D (dossie secao 4.1). Entao quem move DECLARA o par, e a ferramenta confere
// a metade que ela consegue conferir — que a tarefa existe e em que estado esta.
//
// SO `concluida` PASSA, e a restricao e norma escrita e nao conservadorismo meu: `DEC-006`
// respondeu a faixa `concluida` (24 das 25 orfas) e deixou `falhou` e `cancelada`
// EXPLICITAMENTE em aberto (secao 6b), porque as tres afirmam coisas diferentes — e dentro de
// `falhou` a propria maquina ja distingue duas subfaixas (`FALHA_SEM_RASTRO`, `tarefas.js`
// linhas 1215 e 1217): falha pelo criterio de morte e resultado; falha com oportunidade nova e
// achado que voltou para a fila, e ali a OP de origem quase certamente NAO deve fechar.
// Estender por analogia seria norma nova, e norma e do dono. A recusa abaixo NOMEIA isso em vez
// de deixar a extensao acontecer em silencio.
//
// E a aresta e `em_tarefa -> sem_desfecho`, e so ela. Nao ha volta para `aceita` nem `aberta`:
// `DEC-006` secao 5 as barra enquanto a guarda de duplicata de `planejar.triar` estiver cega —
// medida cega em 29 de 29 casos —, e devolver a OP a fila por aqui reabriria o laco de
// recriacao que este estado existe para evitar.
function marcarSemDesfecho(id, { motivo, tarefa, papel, raiz = projectRoot() } = {}) {
  if (!new RegExp("^OP-\\d{3,}$").test(String(id || ""))) throw new Error("--id obrigatorio no formato OP-NNN");
  if (!new RegExp("^T-\\d{3,}$").test(String(tarefa || ""))) {
    throw new Error("--tarefa obrigatoria no formato T-NNN: o vinculo OP->tarefa nao existe em campo e quem move o declara");
  }
  if (!motivo || String(motivo).trim().length < 20) throw new Error("--motivo obrigatorio, minimo 20 caracteres");

  // require tardio, pelo mesmo motivo de `pareceresBloqueantesDaOrigem`: `tarefas.js` nao
  // depende deste modulo, e carregar em cima ligaria dois modulos que so se encontram aqui.
  // A leitura e do ESTADO REDUZIDO da cadeia de eventos, nao da projecao `estado_operacional`:
  // a projecao e derivada, e conferir o par contra o derivado seria conferir contra a copia.
  const { readTask } = require("./tarefas");
  const raizTarefas = path.join(raiz, "research", "tarefas");
  let estadoTarefa = null;
  try {
    estadoTarefa = readTask(raizTarefas, tarefa).state.status;
  } catch (error) {
    throw new Error(`tarefa ${tarefa} nao legivel em ${path.relative(raiz, raizTarefas).split(path.sep).join("/")}: ${error.message}`);
  }
  if (estadoTarefa !== "concluida") {
    throw new Error([
      `${tarefa} esta '${estadoTarefa}', e este comando so trata '${"concluida"}'.`,
      "DEC-006 secao 6b respondeu a faixa 'concluida' e deixou 'falhou' e 'cancelada' em aberto:",
      "falha pelo criterio de morte e resultado, falha com oportunidade nova e achado que voltou",
      "para a fila (FALHA_SEM_RASTRO, tarefas.js 1215/1217), e 'cancelada' nao respondeu nada.",
      "Estender o mesmo estado a essas duas por analogia e norma nova, e norma e do dono:",
      "escale em vez de forcar aqui.",
    ].join(" "));
  }

  const dir = path.join(raiz, "research", "oportunidades");
  const nome = fs.readdirSync(dir).find((a) => a.startsWith(id + "-") && a.endsWith(".md") && !a.endsWith(".log.md"));
  if (!nome) throw new Error("oportunidade nao encontrada: " + id);
  const arquivo = path.join(dir, nome);
  const record = parseMarkdownFile(arquivo).metadata || {};
  const anterior = String(record.estado || "");
  if (anterior !== "em_tarefa") {
    throw new Error(`${id} esta '${anterior || "sem estado"}': a unica aresta para 'sem_desfecho' sai de 'em_tarefa'`);
  }

  let texto = fs.readFileSync(arquivo, "utf8");
  texto = texto.replace(new RegExp("^estado:\\s*.+$", "m"), "estado: sem_desfecho")
    .replace(new RegExp("^atualizado_em:\\s*.+$", "m"), "atualizado_em: " + dataLocal());
  fs.writeFileSync(arquivo, texto, "utf8");
  try {
    appendHistory(arquivo, {
      motivo: `${tarefa} chegou a 'concluida' sem resolver ${id}: ${String(motivo).trim()}`,
      papel: papel || "sistema",
      origem: "oportunidades.js sem-desfecho",
      tipo: "reclassificacao",
    });
  } catch (error) {
    console.error("[OPORTUNIDADES] historico nao registrado para " + id + ": " + error.message);
  }
  return { id, arquivo: path.relative(raiz, arquivo).split(path.sep).join("/"), tarefa, estado_anterior: anterior, estado: "sem_desfecho" };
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
    const r = encerrarOportunidade(options.id, { motivo: options.motivo, artefato: options.artefato, papel: options.papel !== "true" ? options.papel : null, mesmoComParecer: options["mesmo-com-parecer"] === "true" || options["mesmo-com-parecer"] === true });
    console.log(r.id + " -> encerrada" + (r.pareceres.length ? " (por cima de " + r.pareceres.join(", ") + ")" : ""));
    return 0;
  }

  if (command === "sem-desfecho") {
    const r = marcarSemDesfecho(options.id !== "true" ? options.id : null, {
      motivo: options.motivo !== "true" ? options.motivo : null,
      tarefa: options.tarefa !== "true" ? options.tarefa : null,
      papel: options.papel !== "true" ? options.papel : null,
    });
    console.log(`${r.id}: ${r.estado_anterior} -> ${r.estado} (${r.tarefa} concluida sem resolver)`);
    console.log(`historico escrito no mesmo ato em ${r.arquivo.replace(/\.md$/, ".log.md")}`);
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

  // A enumeracao aqui e PROSA, e prosa nao aparece na varredura literal da lista de estados —
  // foi por isso que ela ficou fora dos "4 pontos" de `DEC-006` secao 4 e entrou pelo
  // inventario de T-170. `sem_desfecho` entra na lista de `--estado` junto com as outras.
  console.log("uso: oportunidades.js <criar|fila|listar|encerrar|sem-desfecho|aferir|gravar-medicao> [--titulo T] [--tipo pesquisa|defeito|registro] [--origem O] [--destino tarefa|lab] [--papel-alvo P] [--estado aberta|aceita|em_tarefa|sem_desfecho|recusada|encerrada] [--id OP-NNN] [--tarefa T-NNN] [--motivo M] [--artefato A: obrigatorio em encerrar, o que resolveu a OP] [--papel P: quem age em encerrar/sem-desfecho; sem ela o historico grava 'sistema' e o ator se perde] [--mesmo-com-parecer true]");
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

module.exports = { rotaDoTitulo, encerrarOportunidade, marcarSemDesfecho, pareceresBloqueantesDaOrigem, CLASSES_DEFEITO, STATES, TYPES, aferirFila, createOpportunity, gravarMedicao, listOpportunities, main, renderQueue, reserveId, writeQueue };
