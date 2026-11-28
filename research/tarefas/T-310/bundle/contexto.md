---
id: bundle:dfaf6177-d892-4b49-b08d-c7575f9153be:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:dfaf6177-d892-4b49-b08d-c7575f9153be
---

# Contexto — T-310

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
atualizado_em: 2026-11-27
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

**Como se entra em `executando` (T-273).** Quem assinou `contexto_pronto` pode ir direto a
`executando` (`transition --status executando --ator <você>`), sem passar por `reivindicada`: a
lease de 4 h nasce no mesmo ato e o token sai em `CLAIM_TOKEN=` no stderr e em `claimLease.token`.
Quem não assinou o bundle, ou julgou a tarefa, continua recusado. No conserto de uma devolução
(`devolvida`) a rota é a de sempre — `reivindicada` com lease de 5 min, e `executando` logo em
seguida com `--claim-token` (`research/governanca/FLUXO.md` §2-bis).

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

## fontes-t310/google-research-cogentic/integer_factorization/README.md

# Unconditional Integer Factorization in Time $L_N[1/3, O(1)]$

[This paper](paper.pdf) constructs an unconditional, zero-error Las Vegas
algorithm on a single fixed uniform classical multitape Turing machine
$\mathcal{M}$ that computes the exact complete prime factorization
$N = \prod_{1 \le i \le k} p_i^{e_i}$ ($p_1 < \dots < p_k$ prime, $e_i \ge 1$)
of every integer $N \ge 2$ given in standard binary representation, halting
with probability $1$ over its read-once fair coin flips, in worst-case expected
time $L_N[1/3, 105]$ and worst-case deterministic workspace $L_N[1/3, 40]$,
where

$$L_x(\alpha, c) := \exp\bigl(c\ (\ln x)^\alpha (\ln\ln x)^{1-\alpha}\bigr)$$

and $T(N) \le L_N[\alpha, c]$ means

$$
\limsup_{N \to \infty}
\frac{\ln \max(1, T(N))}{(\ln N)^\alpha (\ln\ln N)^{1-\alpha}} \le c.
$$

Every prime factor in the output is certified deterministically via
Agrawal–Kayal–Saxena primality testing and direct multiplication against $N$,
with effectively computable constants and no unproven number-theoretic
hypotheses. A complete, unconditional, Mathlib-only Lean 4 (`v4.35.0`)
formalization of the entire proof has also been completed and will be released
in a companion submission.

This paper and its Lean 4 formalization were entirely obtained by Cogentic
(arXiv preprint [arXiv:2609.40324](https://arxiv.org/abs/2609.40324)), an
agentic framework for mathematical discovery, using Gemini 4 as the base model.
There was no human interaction other than the initial prompt for Cogentic to
generate a full proof and formalization.
The Cogentic harness was built by Yang Cai, Vineet Gupta, Yanchen Jiang,
Christopher Liaw, Aranyak Mehta, Grigoris Velegkas, and Di Wang (Google Research
and Google DeepMind; Yang Cai is also affiliated with Yale University).

## License and disclaimer

Copyright 2026 Google LLC

The paper in this directory is licensed under the
[Creative Commons Attribution 4.0 International License](https://creativecommons.org/licenses/by/4.0/legalcode)
(CC-BY-4.0).

Unless required by applicable law or agreed to in writing, all materials
distributed here under the CC-BY-4.0 license are distributed on an "AS IS"
BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the license for the specific language governing permissions and limitations
under the license.

This is not an official Google product.

## fontes-t310/google-research-cogentic/integer_factorization/README.md.meta.md

---
id: fonte-externa.fontes-t310-google-research-cogentic-integer-factorization-readme-md
tipo_documento: evidencia.fonte_primaria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-11-27
atualizado_em: 2026-11-27
alvo: fontes-t310/google-research-cogentic/integer_factorization/README.md
alvo_sha256: e2a8087f532b5cb2da218b2a5a316292f6283353d791dbc2d8ff5e9dbf113104
alvo_bytes: 2381
origem: T-310 (etapa 0, cientifico-T310-s1, 2026-11-27)
gerado_por: agente-cientifico
ator: cientifico-T310-s1
tarefa_id: T-310
fonte_url: "https://github.com/google-research/google-research/blob/215d34f3e54ac2151a866002fdbe6243a6a04631/cogentic_research_papers/integer_factorization/README.md"
fonte_referencia: "curl -sfL https://raw.githubusercontent.com/google-research/google-research/215d34f3e54ac2151a866002fdbe6243a6a04631/cogentic_research_papers/integer_factorization/README.md"
fonte_commit: "215d34f3e54ac2151a866002fdbe6243a6a04631"
fonte_sha256: "e2a8087f532b5cb2da218b2a5a316292f6283353d791dbc2d8ff5e9dbf113104"
licenca: "CC-BY-4.0 declarada pelo README.md desta pasta (secao 'License and disclaimer': 'Copyright 2026 Google LLC'; 'The paper in this directory is licensed under the Creative Commons Attribution 4.0 International License'; 'This is not an official Google product.'). A pasta no commit fixado contem so README.md e paper.pdf, sem arquivo LICENSE proprio (GitHub contents API, ref 215d34f3e54ac2151a866002fdbe6243a6a04631). Aviso preservado: Copyright 2026 Google LLC, CC-BY-4.0, AS IS, sem garantias"
---

# Sidecar — `fontes-t310/google-research-cogentic/integer_factorization/README.md`

**Fonte, nao conclusao.** Cabecalho (AGENTS.md 2.6) de um arquivo que nao carrega cabecalho proprio para nao mudar os bytes que `alvo_sha256` fixa. `validar.js` confere `alvo_sha256` contra o disco.

README da pasta integer_factorization: enuncia Las Vegas, tempo esperado L_N[1/3,105], espaco L_N[1/3,40], AKS; atribui paper e Lean ao Cogentic (Gemini 4); declara CC-BY-4.0. Tamanho 2381 B. Commit 215d34f3e54ac2151a866002fdbe6243a6a04631 e o sha de master resolvido em 2026-11-27 por 'curl -s https://api.github.com/repos/google-research/google-research/commits/master' (committer.date 2026-11-27T16:02:20Z). Copia verbatim; baixada como dado nao confiavel; nada foi executado nem compilado.

## fontes-t310/google-research-cogentic/integer_factorization/paper.extraido.txt

Unconditional Integer Factorization in Time LN [1/3, O(1)]∗

Abstract
We construct an unconditional, zero-error Las Vegas algorithm on a uniform classical multitape Turing machine that computes the complete prime factorization of every integer N ≥ 2 in worstcase expected time LN [1/3, 105] and worst-case deterministic workspace LN [1/3, 40], where
Lx(α, c) := exp(︁c(ln x)α(ln ln x)1−α)︁
and T (x) ≤ Lx[α, c] means lim supx→∞(ln max(1, T (x)))/((ln x)α(ln ln x)1−α) ≤ c. Every prime factor in the output is certified deterministically by the Agrawal–Kayal–Saxena primality test, and the product of prime powers is checked directly against N . Every implied constant and finite threshold in the proof is effectively computable, and the argument relies on no unproven hypotheses.
This establishes the number-field-sieve exponent 1/3 unconditionally with a single explicit finite constant, improving on the rigorous LN [1/2, 1] bound of Lenstra and Pomerance (1992) and matching the asymptotic exponent of the heuristic General Number Field Sieve. The proof combines four self-contained ingredients: a Siegel-zero-free single-integer hybrid smooth weight that cancels local Euler factors in arithmetic progressions; a truncated discrete Laplace sampler for mod-N polynomials that decouples evaluation fibers; smoothness-cancelling backward telescoping along a bounded-depth geometric descent ladder; and Stark–Chebotarev square certification paired with deterministic 3-adic Newton–Hensel square roots, transcript-symmetric Dixon fruitfulness, and strong-induction self-reduction of cofactors.

1 Introduction

1.1 Main result
How fast can a classical algorithm provably factor an arbitrary integer N ≥ 2 without unproven number-theoretic hypotheses? Subexponential complexity is measured by the two-parameter scale

Lx(α, c) := exp(︁c(ln x)α(ln ln x)1−α)︁ (x > e, α ∈ [0, 1], c ∈ R),

where ln x denotes the natural logarithm. For a nonnegative function T (x), we write T (x) ≤ Lx[α, c]

as x → ∞ when

lim sup
x→∞

ln max(1, T (x)) (ln x)α(ln ln x)1−α

≤

c.

For more than three decades, a wide gap separated rigorous factoring bounds from heuristic algorithms. Dixon’s random-squares method [7] gave the first rigorous subexponential bound

∗This paper was entirely obtained by Cogentic [4], an agentic framework for mathematical discovery, using Gemini 4 as the base model. There was no human interaction other than the initial prompt for Cogentic to generate a full proof. The Cogentic harness was built by Yang Cai, Vineet Gupta, Yanchen Jiang, Christopher Liaw, Aranyak Mehta, Grigoris Velegkas, and Di Wang.

1

√ LN [1/2, 2 2]. In 1992, Lenstra and Pomerance [12] proved an unconditional zero-error Las Vegas factoring bound of LN [1/2, 1] using random imaginary quadratic class groups. By contrast, the General Number Field Sieve (GNFS; see Buhler, Lenstra, and Pomerance [3] and Coppersmith [5]) runs in time LN [︁1/3, (64/9)1/3]︁, but only under unproven smoothness, splitting, and full-rank heuristics.
In this paper, we prove unconditionally that every integer N ≥ 2 can be completely factored in worst-case expected time LN [1/3, 105] and worst-case deterministic workspace LN [1/3, 40]. Our computational model is a single uniform classical probabilistic multitape Turing machine M equipped with a read-once tape of independent fair coin flips ω ∈ {0, 1}N (defined formally in Section 2.1). Let TM(N ; ω) denote the total number of bit operations before halting, and let SM(N ) := supω∈{0,1}N SM(N ; ω) denote the worst-case deterministic workspace across all work, input, and output tapes.

Theorem 1.1 (Unconditional Las Vegas factorization in time LN [1/3, 105]). There exists an unconditional, zero-error Las Vegas uniform probabilistic multitape Turing machine M with the following properties for every integer N ≥ 2 given in standard binary representation:

(1) M(N ) halts with probability 1 over its internal fair coin flips ω ∈ {0, 1}N. Every halting

execution

outputs

the

exact

complete

prime

factorization

N

=

∏︁k
i=1

pei i

(p1

<

···

<

pk

prime,

ei ∈ N), certified deterministically via Agrawal–Kayal–Saxena primality testing of each pi and

direct

multiplication

∏︁k
i=1

pei i

=

N.

(2) The worst-case expected number of bit operations satisfies

lim sup
N →∞

ln Eω[︁TM(N ; ω)]︁ (ln N )1/3(ln ln N )2/3

≤

105,

that is, Eω[TM(N ; ω)] ≤ LN [1/3, 105]. Moreover, the worst-case deterministic workspace satisfies SM(N ) ≤ LN [1/3, 40]. All implied constants and finite thresholds in the proof are effectively computable.

Remark 1.2 (Effectivity, uniformity, and worst-case workspace). Three features of Theorem 1.1 deserve emphasis:

(a) Zero unproven hypotheses and effective constants. The proof uses only classical, peer-reviewed

results of analytic and algebraic number theory, all with effective constants (Proposition 2.6).

In particular, we do not invoke Siegel’s ineffective theorem on real zeros of Dirichlet L-functions.

Every constant and threshold in our analysis is effectively computable.

(b) Uniformity and finite-threshold safety. The machine M is a single uniform Turing machine

with no advice strings and no hardcoded analytic constants. For small inputs, step-for-step

interleaving with deterministic trial division guarantees zero-error termination on every coin

tape ω.

(c) Deterministic workspace. The workspace bound SM(N ) ≤ LN [1/3, 40] holds deterministically for every coin sequence ω ∈ {0, 1}N, not merely in expectation, because failed outer phases

over√write their scratch tapes and every recursive call operates on a strictly smaller integer

≤

1 2

N . We have chosen transparent explicit constants (105 and 40) rather than optimizing

them at the expense of clarity.

1.2 Overview of the proof for a general mathematician
To factor an odd composite integer N that is not a prime power, congruence-of-squares methods seek two units Z, Y ∈ (Z/N Z)× such that Z2 ≡ Y 2 (mod N ) and Z ≢ ±Y (mod N ). Then gcd(Z − Y, N ) is a nontrivial divisor of N .

2

In the General Number Field Sieve, one chooses an irreducible homogeneous polynomial f (X, Y ) ∈ Z[X, Y ] with leading coefficient cd and degree d ≈ (ln N/ ln ln N )1/3 that vanishes at a point (g0, g1) (mod N ). Letting θ be an algebraic integer root of the associated monic polynomial f˜, the assignment θ ↦→ cdg0g1−1 mod N defines a ring homomorphism φ : Z[θ] → Z/N Z. One then searches for coprime pairs (a, b) ∈ Z2 whose rational linear form ag1 − bg0 and algebraic norm f (a, b) are both B-smooth (have all prime factors ≤ B), uses linear algebra over F2 to combine relations into a simultaneous rational and algebraic square, and projects the two square roots into Z/N Z.
Four fundamental obstacles kept this paradigm heuristic for over three decades:
(i) Siegel zeros in smooth-number arithmetic progressions. Proving that values along an arithmetic progression are y-smooth runs directly into possible Siegel zeros of Dirichlet L-functions modulo divisors of the step size.
(ii) Polynomial-value smoothness across a descent. Current sieve methods cannot prove unconditionally that a fixed high-degree polynomial f (a, b) takes B-smooth values at small points (a, b). Randomizing the polynomial solves one evaluation, but descending large primes across multiple levels introduces adaptive conditioning between parent and child evaluations.
(iii) Algebraic square certification and square roots. Even prime-ideal valuations above unramified primes do not ensure that an algebraic number is a square, because of units, the 2-torsion of the class group, ramified primes, and the conductor of Z[θ] inside the maximal order OK. Moreover, computing the square root of a product of LN (1/3, c) algebraic numbers without height blowup requires a rigorous p-adic or Archimedean algorithm.
(iv) Fruitfulness. Even after producing Z2 ≡ Y 2 (mod N ), deterministic or correlated relations might yield the trivial congruence Z ≡ ±Y (mod N ).
Our proof overcomes all four obstacles simultaneously through four interacting mechanisms. Throughout this overview, write Λ1/3 := (ln N )1/3(ln ln N )2/3, Λ2/3 := (ln N )2/3(ln ln N )1/3, and Υ := (ln N/ ln ln N )1/3.

1. A Siegel-zero-free single-integer hybrid smooth weight (Section 3). Instead of counting
all y1-smooth integers in a short arithmetic progression z0 + mAPt, we detect smooth integers with a custom four-fold convolution weight w˜︁y1,u0 = (c0 ∗ c1 ∗ c1 ∗ c1)/(4u0)! (Definition 3.4). It counts representations

n = m1p1p2 · · · p4u0−1,

m1

∈

(︂

1 2

y1,

]︂ y1

∩

Z,

pi

∈

P (y1 )

:=

{︂ p

prime

:

1 2

y1

<

p

≤

}︂ y1 .

The single unrestricted integer factor m1 solves two problems at once:

•

Exact

local-factor

cancel lation.

Whenever

gAP

:=

gcd(z0, mAP)

≤

y13/10,

we

have

gAP

<

1 2

y1

,

so gAP is coprime to every prime pi ∈ P(y1) and must divide m1. Putting m′ := mAP/gAP

and m′1 := m1/gAP, the condition gcd(m′1, m′) = 1 contributes a density factor φ(m′)/m′ that

cancels against 1/φ(m′) from Dirichlet character orthogonality:

1 gAP

·

φ(m′) m′

·

1 φ(m′)

=

1 .
mAP

Thus the main-term density ν(z0; y1, u0) is completely independent of the arithmetic progression
modulus mAP. • Elimination of Siegel zeros. We split nonprincipal characters χ mod m′ at conductor y13/5.
Low-conductor characters (r ≤ y13/5) that make the prime polynomial Py1(χ∗, it) large are

3

rare: an explicit hybrid large sieve (Lemma 3.2) limits their count to at most (ln N )83. For
each such heavy low-conductor character, we bypass L-function zeros completely by applying
the Pólya–Vinogradov inequality and a truncated Brun sieve (Lemma 3.3) directly to the single integer variable m′1. Every remaining character has small Py1(χ∗, it) or large conductor in (y13/5, QAP], where the hybrid large sieve rules out all but a tiny set Fbad of exceptional conductors.
For every progression modulus mAP ≤ QAP free of divisors in Fbad, Lemma 3.5 proves an unconditional asymptotic formula for the average of w˜︁y1,u0 with super-polynomial relative error exp(−27(ln ln N )2).

2. Discrete Laplace polynomial sampling and mod-N decoupling (Section 4). To avoid

unproven smoothness heuristics for a fixed polynomial, we randomize two binary forms f1, f2 of odd

degree

d

≈

1 2

Υ.

We

fix

a

base

pair

(g0, g1)

∈

[G, 2G]2

with

G

≈

LN (2/3, 3),

pick

a

monic

irreducible

h0

∈

F3 [X ]

of

degree

d,

and

parameterize

fc˜(X,

Y

)

=

∑︁d
i=0

(c¯i

+

3c˜i)X

iY

d−i

so

that

fc˜(X,

1)

≡

h0 (X )

(mod 3) and fc˜(g0, g1) ≡ 0 (mod N ). Pinning fc˜ mod 3 = h0 automatically guarantees irreducibility

over Q and 3 ∤ fc˜(a, b) for every primitive pair (a, b). Instead of a uniform box or a discrete Gaussian, we draw c˜(1), c˜(2) independently from a truncated

discrete Laplace (Definition 4.1).

distribution Writing the

ℓG1 Leaxpp(c˜o)ne=nteiaxlp(w−eαigLhatp∥ac˜s∥a1)l1ac˜y∈eB˜r︁-rceaskterimctiexdtutroe

the mod-N coset L˜︁N of axis-aligned boxes

[−Ri, Ri] allows exact polynomial-time sampling via (3/4)-LLL lattice reduction (Lemma 4.2(2)).

Crucially, the Laplace weight gives both multiplicative shift invariance (Lemma 4.2(4)) and exact

decoupling of any R ≤ ⌈J/2⌉ + 3 polynomial evaluations from the mod-N constraint (Lemma 4.2(3)),

with tail error LN (1/3, −5) far smaller than the squared smoothness density LN (1/3, −3.88).

3. Smoothness-cancelling path telescoping on a geometric ladder (Section 4). A random

residue w = z2 mod N has size ≈ N , so it is rarely directly B-smooth for B ≈ LN (1/3, 18). Instead,

we first split w ≡√x1y1−1 (mod N ) via two-dimensional Lagrange–Gauss reduction int√o coprime

integers

x1, y1

≤

1 2

N

that

each

factor

into

r0

≈

3 2

Υ

primes

in

(

1 2

Q0,

Q0],

where

Q0

≈

(

1 2

N )1/r0 ≈

LN (2/3, 1/3) (Proposition 2.3).

To

eliminate

each

prime

q0

∈

(

1 2

Q0,

Q0]

down

to

the

factor

base

B,

we

build

a

geometric

ladder

of prime scales:

Y0 := Q0, Yj := ⌊︁exp(︁(3/4)jℓˆ︁Q)︁⌋︁ (1 ≤ j < J ), YJ := B,

with J ≤ 1.2 ln ln N . in a box Bq0 of side

At Eq0

d≈ep√thq00L,Nw(e1/s3ea, 2rc)hsothtehsapte(caiag1l-q−0

lattice bg0)/q0

Λq0,rqra0t = {ag1 ≡ bg0 (mod is B-smooth (Lemma 4.3)

q0)} and

f1(a, b) is Y2-smooth. At each deeper algebraic node q ∈ Ij := (Yj+1, Yj] on side ι ∈ {1, 2}, we

cancel ag1 − bg0 between the two homomorphisms φ1, φ2 via

1 ≡ cι,dc−ι′,1d φι(γι(a))−1φι′ (γι′ (a)) (mod N ) (ι′ := 3 − ι)

and require both fι(a)/q and fι′(a) to be y(j)-smooth, where y(j) := Ymin(j+2,J). Because every child

jumps at least two rungs down the ladder, the recursion depth never exceeds ⌈J/2⌉ ≤ 0.65 ln ln N ,

and the total tree size is at most (log2 N )⌈J/2⌉+1 ≤ exp((ln ln N )2) = LN [1/3, o(1)].

At every node, shifting fc˜ by a homogeneous multiple of the ancestor vanishing polynomial

Panc(X,

Y

)

=

∏︁
t<r

(b∗t X

−

at∗Y

)

and

using

Proposition

2.4

together

with

Lemma

3.5

proves

second-

moment concentration (Lemma 4.4): a node fails local goodness with conditional probability

at most exp(−25(ln ln N )2). To propagate this across depth r ≤ 0.65 ln ln N without losing the

4

subexponential smoothness density µt at each edge, Definition 4.5 accepts each candidate a with

probability Xa

(the product of w˜︁

weights).

On the locally

good event Z˜︁alg

≥

1 2

µt,

the

selection

probability

of

a

is

bounded

by

2 µt

Xa

.

Taking

the

expectation

in

backward

telescoping

cancels

µt

identically at every edge, multiplying by only 3 log2 N per depth (Lemma 4.6):

(3 log2 N )⌈J/2⌉ · 2e−25(ln ln N)2 ≤ e−23(ln ln N)2 ≪ (ln N )−6.

Thus

a

single

random

pair

(f1,

f2)

successfully

descends

at

least

3/4

of

all

primes

in

(

1 2

Q0,

Q0]

with

probability at least 9/10.

4. Square certification, 3-adic roots, blind Dixon fruitfulness, and strong induction

(Sections 5–6). Collecting Rtot ≈ LN (1/3, 18) descended relations and clearing all factor-base
parities over F2 places each side’s algebraic product into the enlarged obstruction group VA′ ι ⊆ Kι× of elements with even Jordan–Hölder length at every maximal ideal of Aι = Z[θι] outside cι,d (Proposition 2.5 and Lemma 5.1). We append Lch = O((ln N )2) uniform degree-1 quadratic
character columns at prime scale xch = 2Kch with Kch ≈ LN (1/3, 8/15). Because d is odd and

(2d)! = LN (1/3, 1/3 + o(1)) ≪ ln xch, Stark’s lemma and Landau–Page repulsion allow at most one

exceptional quadratic subfield per number field Kι, while effective Chebotarev eliminates every other
nontrivial obstruction class. Hence the surviving kernel inside (VA′ 1/(K1×)2) × (VA′ 2/(K2×)2) has F2-dimension at most 2. Extracting 3 independent kernel vectors guarantees a nonzero combination

that is a genuine square on both sides.

Because fι(X, 1) mod 3 = h0(X) is irreducible of odd degree d, we have 4 | (3d + 1) and

Z[θι]/3Z[θι] ∼= F3d, so an explicit initial root β0 = α0(3d+1)/4 ∈ F3×d lifts deterministically by

quadratic 3-adic Newton–Hensel iteration in Z3[θι] to recover the exact integer polynomial square

root βˆι(X) ∈ Z[X] (Lemma 5.2). Throughout relation collection and linear algebra, each secret

unit zm ∈ (Z/N Z)× is sealed and exposed only through wm = zm2 mod N . Once we construct Y

with

Y2

≡

∏︁
m∈T

wm

(mod

N ),

unsealing

Z

:=

∏︁
m∈T

zm

mod N

splits

N

with

exact

conditional

probability 1 − 21−ω(N) ≥ 1/2 (Lemma 5.3).

√

Finally,

how

do

we

factor

the

smooth-ratio

cofactors

x1,

y1

≤

1 2

N and the descent cofactors

≤ N 1/10 unconditionally? We simply call our own algorithm recursively! Because

(︁ln(

1 2

√ N

))︁1/3

<

2−1/3(ln

N )1/3

(2−1/3 < 0.7938),

a strong-induction bound of LN (1/3, 104) contracts to LN (1/3, 82.56) on each cofactor, leaving more than 21.4 units in the exponent to absorb the Mcap ≤ LN (1/3, 21.15) trials per outer phase: 21.15 + 82.56 = 103.71 < 104 < 105. Interleaving step-for-step with deterministic trial division handles all finite thresholds uniformly without non-uniform advice.

1.3 Parameter summary and organization
Table 1 summarizes the principal scales and their roles in the proof. The paper is organized as follows:
• Section 2 fixes notation, the Turing-machine model, standard primitives, four self-contained auxiliary propositions (proved in Appendix A), the classical peer-reviewed theorems used, and the non-circular parameter schedule (Definition 2.7 and Lemma 2.8).
• Section 3 develops the analytic machinery: Gevrey-2 cutoffs (Lemma 3.1), the explicit hybrid large sieve (Lemma 3.2), the truncated Brun sieve (Lemma 3.3), the Siegel-free short-interval AP asymptotic for w˜︁y1,u0 (Lemma 3.5), and special-q lattice-box geometry (Lemma 3.6).
5

Table 1: Principal algorithmic and analytic scales for N ≥ N0 (Λ1/3 = (ln N )1/3(ln ln N )2/3, Λ2/3 = (ln N )2/3(ln ln N )1/3, Υ = (ln N/ ln ln N )1/3).

Symbol

Asymptotic scale

Role in the algorithm and proof

d, r0
Q0 B G, M
W, Wcut, Λ0
J, Yj
Eq, Bq Sskew, Mbins
H0, K0, Egcd
Kch, xch
Rtot, Mcap

1 2

Υ

(odd),

3 2

Υ

LN (2/3, 1/3) LN (1/3, 18) LN (2/3, 3), 3LN (2/3, 8)

LN (2/3, 8 − o(1)), LN (2/3, 7 − o(1)), 32Λ1/3
≤ 1.2 ln ln N , exp((3/4)j ln Q0) √q LN (1/3, 2) LN (1/3, 1/2), LN (1/3, 19/100)

LN (1/3, 21/5), e160(ln ln N)2 , e(ln N)1/4

LN (1/3, 8/15), 2Kch

LN (1/3, 18 + o(1)), LN (1/3, 21.1 + o(1))

Degree of f1, f2 and prime count per root co-

factor Root prime

scale:

Q0r0

≤

√

1 2

N,

Q20r0

≥

1 8

N

Factor-base smoothness bound

Base pair scale (g0, g1) ∈ [G, 2G]2 and leading

scale

Laplace box width, layer-cake floor, and decay

rate

Geometric descent ladder from Y0 = Q0 down

to YJ = B

Special-q

box

[

3 4

Eq

,

Eq

]

×

[

1 8

Eq

,

1 4

Eq

]

Non-skewness threshold and Level-0 slope-bin

count

Composite bad-conductor and ancestor-gcd cutoffs Stark–Chebotarev quadratic-character prime scale Target relation count and trials per outer phase

• Section 4 constructs the discrete Laplace polynomial ensemble and layer-cake sampler (Lemma 4.2), proves Level-0 rational smoothing (Lemma 4.3) and local second-moment concentration (Lemma 4.4), specifies DescentTree (Definition 4.5), and proves global descent readiness by path telescoping (Lemma 4.6).
• Section 5 proves Stark–Chebotarev square certification (Lemma 5.1), deterministic 3-adic Newton–Hensel square roots (Lemma 5.2), and transcript-symmetric Dixon fruitfulness (Lemma 5.3).
• Section 6 specifies the complete machine M (Definition 6.1) and proves Theorem 1.1.
• Appendix A gives self-contained proofs of Propositions 2.2–2.5.

2 Preliminaries, Computational Model, and Parameter Schedule
This section establishes our notation, computational model, and standard Turing-machine primitives. We then state four self-contained auxiliary propositions (whose proofs appear in Appendix A), record the classical peer-reviewed theorems invoked in our proof, and specify our algorithmic and analytic parameters in strict non-circular order.

2.1 Notation, computational model, and standard primitives

Throughout the paper, N = {1, 2, 3, . . . }; ln x denotes the natural logarithm for x > 0, and

log2 x := (ln x)/(ln 2). For a finite set S, |S| or #S denotes its cardinality. For n ∈ N, we write:

• φ(n) := |(Z/nZ)×| for Euler’s totient function and µ(n) for the Möbius function;

•

ω(n)

:=

∑︁
p|n

1

for

the

number

of

distinct

prime

divisors

of

n

and

Ω(n)

:=

∑︁
pe∥n

e

for

the

number of prime divisors counted with multiplicity (with ω(1) := Ω(1) := 0);

• π(x) := #{p prime : p ≤ x} and P +(n) := max({1} ∪ {p prime : p | n}), calling n ∈ Z \ {0}

6

y-smooth if P +(|n|) ≤ y.

Sums and products indexed by p, q, ℓ run over rational primes unless stated otherwise. For a prime

p and m ∈ Z \ {0}, vp(m) ∈ Z≥0 is the p-adic valuation (pvp(m) ∥ m). For (a, b) ∈ Z2 \ {(0, 0)}, we

write gcd(a, b) := gcd(|a|, |b|) ≥ 1 (with gcd(0, m) := |m|) and call (a, b) primitive if gcd(a, b) = 1.

For

x, y

∈

Rm,

set

⟨x, y⟩

:=

∑︁m
i=1

xi

yi

,

∥x∥1

:=

∑︁m
i=1

|xi|,

∥x∥2

:=

⟨x, x⟩1/2,

and

∥x∥∞

:=

max1≤i≤m |xi|. For a full-rank lattice Λ ⊂ Rm, det(Λ) denotes its covolume and Λ∗ := {y ∈

Rm : ⟨y, h⟩ ∈ Z ∀h ∈ Λ} denotes its dual lattice. When m = 2, the successive minima are

λ1(Λ) := minv∈Λ\{0} ∥v∥2 and λ2(Λ) := min{max(∥v1∥2, ∥v2∥2) : v1, v2 ∈ Λ linearly independent}.

For probability distributions µ, ν on a countable set X , their total-variation distance is dTV(µ, ν) :=

supE⊆X |µ(E) − nonempty set X .

ν(E)|

=

1 2

A starred

∑︁
x∈X

|µ(x)

sum ∑︂∗

−

ν

(x)|, and Unif(X ) denotes the uniform runs over primitive Dirichlet characters

law on a finite of conductor r.

χ∗ mod r

For real x ≥ 16, define the subexponential building blocks

Λ1/3(x) := (ln x)1/3(ln ln x)2/3,

Λ2/3(x) := (ln x)2/3(ln ln x)1/3,

Υ(x)

:=

(︃

ln x ln ln x

)︃1/3 .

For c ∈ R, write Lx(1/3, c) := exp(c Λ1/3(x)) and Lx(2/3, c) := exp(c Λ2/3(x)). For all x ≥ 2 and

c > 0, define

Fc(x)

:=

(︂ exp c(ln

x)1/3(︁ln

max(e,

ln

x))︁2/3)︂

≥

1,

which agrees with Lx(1/3, c) for every x ≥ ee.

Definition 2.1 (Uniform zero-error Las Vegas multitape Turing machine). A uniform zero-error

Las Vegas multitape Turing machine M is a single fixed multitape Turing machine equipped with a

read-once random-bit tape supplying independent fair coin flips ω = (ω1, ω2, . . . ) ∈ {0, 1}N at unit

cost per bit read, together with standard input, work, and output tapes. For each integer N ≥ 2

given in standard binary of bit-length b := ⌈log2(N + 1)⌉, let TM(N ; ω) ∈ N ∪ {+∞} be the total number of transitions before halting, and let SM(N ; ω) be the maximum number of tape cells visited

across the input, work, and output tapes (excluding the read-once coin tape, whose head never

moves left and stores no state). We require Prω[TM(N ; ω) < ∞] = 1 for every N ≥ 2, and that every

halting

execution

outputs

the

exact

prime

factorization

N

=

∏︁k
i=1

piei

with

primes

p1

<

···

<

pk

and

integers ei ≥ 1. The worst-case expected time is Eω[TM(N ; ω)], and the worst-case deterministic

workspace is SM(N ) := supω∈{0,1}N SM(N ; ω).

We use the following standard primitives on a uniform multitape Turing machine:

• Integer arithmetic. Addition, multiplication, division with remainder, and extended Eu-

clidean gcd on n-bit integers run deterministically in O(n2) bit operations and O(n) space

(with multiplication in O(n log n) bit operations by Harvey and van der Hoeven [8, Theo-

rem 1.1]). Modular exponentiation ae mod m runs in O((log2(e + 1))(log2 m)2) bit operations and O(log2 m) space.

• Deterministic (3/4)-LLL lattice reduction. Given a basis (w1, . . . , wn) of a full-rank lattice Λ ⊂ Zn with maxj ∥wj∥2 ≤ B0 (B0 ≥ 2), the LLL algorithm of Lenstra, Lenstra, and

Lovász [11, Proposition 1.26] computes a (3/4)-LLL-reduced basis (b1, . . . , bn)—whose Gram–

Schmidt orthogonalization (b∗1, . . . , bn∗ ) satisfies |µj,m| ≤ 1/2 for 1 ≤ m < j ≤ n and

∥bj∗+1∥22

≥

(

3 4

− µj2+1,j )∥b∗j ∥22

≥

1 2

∥b∗j

∥22—in

deterministic

O(n6(log2 B0)3)

bit

operations

and

O(n3 log2 B0) space.

• Deterministic primality certification. By the Agrawal–Kayal–Saxena theorem [1, Theorem 5.1]

and its errata [2], testing whether an integer n ≥ 2 is prime runs deterministically in

7

O((log2 n)11) bit operations and O((log2 n)7) space with effective constants. Indeed, Lemma 4.3 of [1] bounds the auxiliary modulus by r ≤ max{3, ⌈(log2 n)5⌉}, so polynomial residues and multiplications modulo (Xr − 1, n) occupy at most O(r(log2 n) log log(n + 3)) ⊆ O((log2 n)7) bits of workspace.

• Deterministic perfect-power extraction. For n ≥ 2 and each integer k with 2 ≤ k ≤ ⌊log2 n⌋, binary search on [2, 2⌈(log2 n)/k⌉] checks whether n = mk for some m ∈ N. This takes total time O((log2 n)4) and space O(log2 n). Iterating writes n = nk00 with k0 ∈ N and n0 ≥ 2 not a perfect power.

• Exact uniform and Bernoulli sampling. To sample uniformly on {0, 1, . . . , K − 1} (K ∈ N), return 0 if K = 1; otherwise set m := ⌈log2 K⌉, draw m fair bits as u ∈ {0, . . . , 2m − 1}, and repeat until u < K. Each attempt succeeds with probability K/2m > 1/2, taking

expected time O(log2(K + 1)) and deterministic space O(log2(K + 1)) by overwriting u. Capping at T attempts fails with probability < 2−T while keeping the conditional output law given acceptance equal to Unif({0, . . . , K − 1}). For integers 0 ≤ P ≤ Q (Q ≥ 1), drawing

u ∼ Unif({0, . . . , Q−1}) and returning 1u<P realizes an exact Bernoulli(P/Q) coin in expected

time and deterministic space O(log2(Q + 1)).

• Exact monic irreducible sampling over F3. Given an odd integer d ≥ 3, draw h0(X) =

Xd

+

∑︁d−1
i=0

h¯ i X i

(h¯ i

∈

{0, 1,

2})

uniformly

from

the

3d

monic

degree-d

polynomials

in

F3 [X ].

Test deterministically whether X3d ≡ X (mod h0) and gcd(X3d/ℓ − X, h0) = 1 in F3[X] for

every prime divisor ℓ | d. These two conditions hold if and only if h0 is irreducible over F3.

By

Möbius

inversion,

there

are

1 d

∑︁
e|d

µ(e)3d/e

≥

1 d

(3d

−

d

·

3d/3)

≥

3d 2d

such

irreducibles

(since

d

·

3−2d/3

≤

1/3

<

1/2

for

d

≥

3),

so

each

proposal

succeeds

with

probability

≥

1 2d

,

taking

expected O(d5) bit operations and deterministic O(d2) space.

2.2 Auxiliary lattice, algebraic, and analytic tools

We begin with four self-contained auxiliary propositions on mod-N polynomial lattices, twodimensional lattice reduction, discrete homogeneous linear forms, and monogenic orders. To keep the main narrative focused, we defer their elementary proofs to Appendix A.

Proposition 2.2 (Mod-N polynomial lattice bound). Let N ≥ 3, d0 ≥ 2, and G ≥ 2 be integers, and let g0, g1 ∈ Z satisfy 1 ≤ g0, g1 ≤ 2G and gcd(g0, g1) = gcd(g1, N ) = 1. Let mN ∈ {0, . . . , N −1} be the unique integer with g1mN ≡ g0 (mod N ). For each integer n ≥ 2, put

{︃

n−1

}︃

Λn := (h0, . . . , hn−1) ∈ Zn : ∑︂ hsmNs ≡ 0 (mod N ) ,

s=0

and for each rN ∈ Z, put

{︃

d0−1

}︃

Ld0,N (rN ) := c = (c0, . . . , cd0−1) ∈ Zd0 : ∑︂ cimiN ≡ rN (mod N ) .

i=0

(1) Dual-lattice and LLL bound. For every integer n ≥ 2 with g1n−1 > N/2, we have [Zn :

Λn]

=

det(Λn)

=

N,

every

y

∈

Λn∗

\

{0}

satisfies

∥y∥∞

≥

1 4G

,

and

every

(3/4)-LLL-reduced

basis (b1, . . . , bn) of Λn satisfies max1≤j≤n ∥bj∥2 ≤ 2(n+3)/2G. Consequently, the funda-

mental parallelepiped Pn := {∑︁jn=1 θjbj : θj ∈ [−1/2, 1/2)} satisfies Voln(Pn) = N and

supz∈Pn ∥z∥∞ ≤ n2(n+1)/2G.

8

(2)

Box count

on arbitrary cosets.

Let

B0

=

∏︁d0−1
i=0

[Ai

,

Bi]

have

integer

endpoints

Ai < Bi,

and

put

Wmin

:=

min0≤i≤d0−1(Bi − Ai)

and

M0

:=

|Zd0 ∩ B0|

=

∏︁d0−1
i=0

(Bi

−

Ai

+

1).

If

g1d0−1

>

N/2

and Wmin ≥ 16d0η, where η := d02(d0+1)/2G, then for every rN ∈ Z,

M0

(︃ 1

N

−

6d0η )︃ Wmin

≤

|Ld0,N (rN )

∩

B0|

≤

M0

(︃ 1

N

+

16d0η 3Wmin

)︃ .

Proposition 2.3 (Lagrange–Gauss reduction and smooth modular ratio splitting).

(1) Let Λ = Zw1 +Zw2 ⊂ Z2 be a rank-2 lattice with max(∥w1∥2, ∥w2∥2) ≤ B0 (B0 ≥ 2). Lagrange–

Gauss

reduction

computes

a

basis

(v1, v2)

of

Λ

satisfying

∥v1∥2

≤

∥v2∥2

and

|⟨v1, v2⟩|

≤

1 2

∥v1∥22

deterministically in O((ln B0)3) bit operations and O(ln B0) space. Every such basis obeys

∥x1v1

+ x2v2∥22

≥

1 2

(︁x21∥v1∥22

+ x22∥v2∥22)︁

(∀x1, x2 ∈ R),

∥v1∥2

=

λ1(Λ),

∥v2∥2

=

λ2(Λ),

and

det(Λ)

≤

∥v1∥2∥v2∥2

≤

√2 3

det(Λ).

(2) Let N ≥ 15 be an odd integer, put GN := (Z/N Z)×, and put QN := {x2 : x ∈ GN }. Let

Q ⊆ {p and let

prime r0 ≥ 1

:p be

∤ N, p ≤ Q0} be a finite set an integer satisfying 2r0 ≤

of distinct primes MQ/4 and Qr00 ≤

of√cardinality MQ

1 2

N . Fix any s

:= |Q| ∈ QN ,

≥ 16, draw

t ∼ Unif(GN ), set z := st2 mod N ∈ QN , let (x1, y1) be a shortest nonzero vector (computed

by part (1)) of Lz := {(x, y) ∈ Z2 : x ≡ zy (mod N )}, and replace (x1, y1) by (−x1, −y1) if

x1

<

0.

Then

the

probability

that

x1

=

∏︁
p∈A

p

and

y1

=

∏︁
q∈B

q

for

some

disjoint

r0-element

subsets A, B ⊆ Q is at least

1 (︄2r0)︄(︄MQ)︄ φ(N ) r0 2r0

−

1 |QN

|

(︄2r0 r0

)︄ MQr0

e3r0+1.

Proposition 2.4 (Equidistribution of discrete homogeneous linear forms). Let n ≥ 1 be an integer,

let a, b ∈ Z \ {0} satisfy gcd(a, b) = 1, set C := max(|a|, |b|) ≥ 1, and let W0 ≥ 4nC be an integer. For w = (w0, . . . , wn) ∼ Unif((Z ∩ [−W0, W0])n+1), set

n
Sn(w) := ∑︂ wiai(−b)n−i,
i=0

qn(z) := Pwr[Sn(w) = z],

n
Rn := W0 ∑︂ |a|i|b|n−i ≤ (n + 1)W0Cn.
i=0

Let

q˜︁n

:

R

→

[0,

∞)

denote

the

probability

density

of

the

continuous

sum

∑︁n
i=0

Uiai(−b)n−i,

where

U0, . . . , Un ∼ Unif([−W0, W0]) are independent. Then q˜︁n is continuous, even, nonincreasing on

[0, ∞), supported on [−Rn, Rn], and satisfies ∥q˜︁n∥∞ = q˜︁n(0) ≤ (2W0Cn)−1. Put ∆q˜︁n(R) :=

q˜︁n(R) − q˜︁n(R + 1) ≥ 0 for all integers R ≥ 0 (which vanishes for R > Rn). Then every function

f : Z → [0, 1] satisfies

⃓
⃓ ⃓⃓Ew[︁f (Sn(w))]︁
⃓

−

Rn
∑︂ ∆q˜︁n(R)

R
∑︂

⃓
⃓ f (z)⃓
⃓

R=0

z=−R

⃓

≤

9n(n + 1)C ,
W0

⃓ ⃓ ⃓

Rn
∑︂

(2R

⃓

⃓R=0

+

1)∆q˜︁n(R)

−

⃓
⃓ 1⃓
⃓
⃓

≤

9n(n + 1)C ,
W0

and

∑︁R0−1
R=0

(2R

+

1)∆q˜︁n(R)

≤

R0 W0 C n

for

al l

integers

R0 ≥ 1.

Proposition 2.5 (Monogenic length valuations and square-obstruction dimension). Let f (X, Y ) =

∑︁d
i=0

ai

X

iY

d−i

∈

Z[X, Y ]

be

irreducible

over

Q

of

odd

degree

d

≥

3

with

ad

̸=

0

and

∆f

:=

disc(f (X, 1)) ≠ 0. Let αrt ∈ C satisfy f (αrt, 1) = 0, and put K := Q(αrt) ([K : Q] = d),

θ := adαrt ∈ OK , and A := Z[θ] ⊆ OK . Let f˜(X) := add−1f (X/ad, 1) ∈ Z[X] be the monic minimal

polynomial of θ over Q, with discriminant ∆˜ := disc(f˜) = a(dd−1)(d−2)∆f ̸= 0.

9

(1) For every maximal ideal p ∈ Max(A), the Jordan–Hölder length lp,A(x) := lengthAp(Ap/xAp) ∈ Z≥0 (x ∈ A \ {0}) satisfies lp,A(xy) = lp,A(x) + lp,A(y) and extends uniquely to a group homomorphism lp,A : K× → Z. For every prime p ∤ ∆˜ , we have A ⊗Z Z(p) = OK ⊗Z Z(p), so maximal ideals p ∋ p of A biject with prime ideals P | pOK and satisfy lp,A = ordP.
(2) Define VA := {x ∈ K× : lp,A(x) ≡ 0 (mod 2) ∀p ∈ Max(A)}. Then (K×)2 ⊆ VA,
dimF2(︁VA/(K×)2)︁ ≤ 2d log2(|∆˜ | + 4) + d,
and f˜′(θ)OK ⊆ A.

We also collect the classical peer-reviewed theorems of analytic and algebraic number theory used in the paper. Every implied constant below is effective.

Proposition 2.6 (Classical analytic and algebraic number theory bounds).
(1) Prime number theorem and Brun–Titchmarsh inequality [6, Chapter 18, p. 113], [13, Theorem 2]. There exist effective absolute constants cPNT > 0 and CPNT ≥ 1 such that for all real x ≥ 2, putting Li(x) := ∫︁2x(ln t)−1 dt, √ |π(x) − Li(x)| ≤ CPNT x exp(︁−cPNT ln x)︁.

Moreover, for all real u ≥ 1 and h > 1,

π(u

+

h)

−

π(u)

<

2h ln h .

(2) Pólya–Vinogradov inequality [14, Theorem 9.18] (see also [6, Chapter 23]). For every primitive Dirichlet character χ∗ of conductor r > 1 and all integers M1 ∈ Z and L ≥ 1,

⃓ ⃓ ⃓

M1+L
∑︂

⃓ χ∗(n)⃓⃓

<

√ r

ln

r.

⃓

⃓

⃓n=M1+1

⃓

(3) Landau–Page repulsion [6, Chapter 14, p. 95]. There exists an effective absolute constant cLP ∈ (0, 1/4) such that for every real Z ≥ 3, among all real primitive Dirichlet characters χ∗ of conductor r ≤ Z, at most one has an L-function L(s, χ∗) with a real zero β ≥ 1 − cLP/ ln Z.
(4) Multiplicative large sieve inequality [9, Theorem 7.13]. For all integers Q ≥ 1, M1 ∈ Z, L ≥ 1, and all complex numbers aM1+1, . . . , aM1+L,

Q
∑︂
r=1

r ∑︂∗ φ(r)χ∗ mod

⃓ ⃓

M1+L
∑︂

⃓

⃓

r⃓n=M1+1

⃓2 anχ∗(n)⃓⃓⃓
⃓

≤

(L

−

1

+

Q2)

M1+L
∑︂
n=M1+1

|an|2.

(5) Stark’s lemma and effective Chebotarev density [15, Lemma 8], [10, Theorem 1.3]. There exist effective absolute constants cSt, cLO > 0 and CLO ≥ 1 with the following properties:
(i) For any number field E/Q of degree nE = [E : Q] > 1 and absolute discriminant dE = |∆E|, the Dedekind zeta function ζE(s) has at most one zero in {Re(s) ≥ 1 − (4 ln dE)−1, | Im(s)| ≤ (4 ln dE)−1}. If such a zero β0 exists, it is real and simple; moreover, if β0 ≥ 1 − (cSt nE! ln dE)−1, then ζF (β0) = 0 for some quadratic subfield F ⊆ E.

10

(ii) For any finite Galois extension E/K of number fields with G = Gal(E/K), nE = [E : Q] > 1, and dE = |∆E|, every conjugacy class C ⊆ G, and all real x ≥ exp(10nE(ln dE)2),
the count πC(x, E/K) of prime ideals P ⊂ OK unramified in E with NK/Q(P) ≤ x and Artin symbol ArtE/K (P) = C obeys

⃓
⃓ ⃓⃓πC (x, E/K) ⃓

−

|C | |G|

⃓
⃓ Li(x)⃓
⃓
⃓

≤

|C | |G|

Li(xβ0 )

+

CLO

x exp(︁−cLO nE−1/2√ln x)︁,

where

the

term

|C | |G|

Li(xβ0 )

is

present

only

if

the

real

zero

β0

of

ζE (s)

exists.

2.3 Non-circular parameter schedule

Every algorithmic quantity below is computed deterministically from N in strict dependency order, with no circular references and no hidden analytic constants.

Definition 2.7 (Algorithmic and analytic parameters). Fix the explicit rational constants

δ

:=

1 2,

g := 3,

τ

:=

1 3,

µ := 8,

β := 18,

η0 := 2,

ρ

:=

3 4,

κch

:=

8 15 ,

together

with

κ0

:=

1 2

ln 2

∈

(0.3465, 0.3466)

and

the

explicit

cutoff

Nalg

:=

210000.

For

every

integer

N > Nalg, define the following quantities in order:

(1) Computable logarithmic scales and precision. Compute deterministic dyadic rationals Lˆ︁1, Lˆ︁2, Λˆ︁ 1/3, Λˆ︁ 2/3, Υˆ︁ ∈ 2−30Z satisfying

|Lˆ︁1 − ln N | ≤ 2−25, |Lˆ︁2 − ln ln N | ≤ 2−25,

|Λˆ︁ 1/3 − Λ1/3(N )| ≤ 2−20,

|Λˆ︁ 2/3 − Λ2/3(N )| ≤ 2−20,

|Υˆ︁ − Υ(N )| ≤ 2−20.

Set the fine precision Plog := ⌈60Lˆ︁22 + 40⌉ ∈ N. For any positive rational x ∈ [2, N 2] given as a reduced fraction with numerator and denominator ≤ N 2, let lˆn︁ (x) ∈ 2−PlogZ be the deterministic dyadic rational obtained by approximating ln x to error ≤ 2−Plog−2 and rounding to the nearest multiple of 2−Plog (so |lˆn︁ (x) − ln x| ≤ 2−Plog). Similarly, let κˆ︁0 ∈ 2−PlogZ satisfy |κˆ︁0 − κ0| ≤ 2−Plog .
(2) Primary integer scales. Define

d

:=

⌊︂ 2

δ 2

⌋︂ Υˆ︁

+

1,

r0

:=

⌈︂ 1 2τ

⌉︂ Υˆ︁

=

⌈︂

3 2

⌉︂ Υˆ︁ ,

Q0 := max{︁q ∈ N : 4q2r0 ≤ N }︁,

B := ⌈︁exp(βΛˆ︁ 1/3)⌉︁, G := ⌈︁exp(gΛˆ︁ 2/3)⌉︁, M := 3⌈︁exp(µΛˆ︁ 2/3)⌉︁,

Kξ := ⌈︁exp(30Lˆ︁22)⌉︁,

W

:=

⌊︂ M ⌋︂ 6Kξ ,

Wcut := ⌈︁W exp(−Λˆ︁ 2/3)⌉︁,

Λ0 := ⌈︁32Λˆ︁ 1/3⌉︁.

Throughout, integer ceilings and floors of exp(x) are computed via a deterministic rational approximation to exp(x) of relative error ≤ 2−Plog, followed by integer ceiling or floor; hence each lies in [(1 − 2−Plog )ex − 1, (1 + 2−Plog )ex + 1].
(3) Geometric descent ladder and tuned smoothness grid. Put ℓˆ︁Q := lˆn︁ (max(2, Q0)) and ℓˆ︁B := lˆn︁ (max(2, B)), and define

J := min{︁j ∈ N : (3/4)jℓˆ︁Q ≤ ℓˆ︁B + 1}︁,

11

Y0 := Q0, Yj := ⌊︁exp(︁(3/4)jℓˆ︁Q)︁⌋︁ (1 ≤ j ≤ J − 1), YJ := B.
Whenever B = YJ < YJ−1 < · · · < Y1 < Y0 = Q0, partition (B, Q0] into buckets Ij := (Yj+1, Yj] (0 ≤ j ≤ J − 1) and assign to bucket Ij the child smoothness cap y(j) := Ymin(j+2,J). Set ucap := ⌈4Υˆ︁ ⌉ and Lgrid := ⌈6ucapℓˆ︁Q⌉. For each k ∈ {2, . . . , J } and ℓ ∈ {0, 1, . . . , Lgrid}, set yk,ℓ := ⌊Eˆ︁k,ℓ⌋, where Eˆ︁k,ℓ approximates Yk exp(−ℓ/(10ucap)) to relative error ≤ 2−Plog. To each rational scale X∗ ∈ [2, N ] paired with a cap Yk (2 ≤ k ≤ J, Yk ≥ 4), assign deterministically

u0(X∗,

Yk )

:=

⌈︃

lˆn︁ (X∗) 4(lˆn︁ (Yk) − 1/2)

⌉︃ ,

ℓ∗(X∗,

Yk )

:=

⌊︃

(︃

10ucap lˆn︁ (Yk)

−

κˆ︁0

−

lˆn︁ (X∗)

)︃⌋︃ .

4u0(X∗, Yk)

Set y∗(X∗, Yk) := yk,ℓ∗(X∗,Yk) whenever u0(X∗, Yk) ≥ 10 and 0 ≤ ℓ∗(X∗, Yk) ≤ Lgrid; otherwise set u0(X∗, Yk) := 10 and y∗(X∗, Yk) := 0 as an out-of-range sentinel, and extend this same sentinel (u0(X∗, Yk) := 10, y∗(X∗, Yk) := 0) to any positive rational X∗ ∈/ [2, N ] or Yk < 4.
(4) Lattice-box, truncation, character, and validity parameters. For each integer q ∈ (B, Q0], define

Eq

:=

⌈︂ 8

1 8

√ q

⌉︂ exp(η0Λˆ︁ 1/3) ,

Bq

:=

(︂ Z

∩

[︂ 3 4 Eq,

]︂)︂ Eq

×

(︂ Z

∩

[︂ 1 8 Eq,

1 ]︂)︂ 4 Eq .

Define the computable cutoffs

Sskew

:=

⌈︁exp(︁

1 2

Λˆ︁ 1/3)︁⌉︁,

H0

:=

⌈︁exp(︁

21 5

Λˆ︁ 1/3)︁⌉︁,

Mbins

:=

⌈︁exp(︁

19 100

Λˆ︁ 1/3)︁⌉︁,

K0 := ⌈︁exp(︁160Lˆ︁22)︁⌉︁,

Mwed := ⌈︁exp(︁45Lˆ︁22)︁⌉︁, Egcd := ⌈︁exp(︁Lˆ︁11/4)︁⌉︁,

with Lˆ︁11/4 approximated to additive error ≤ 2−20. For each prime p, put eH0(p) := max{e ∈ Z≥0 : pe ≤ H0}. Set Kch := ⌈exp(κchΛˆ︁ 1/3)⌉ and xch := 2Kch. We say that ParamsValid(N )
holds if:

d ≥ 9, r0 ≥ 10, J ≥ 4,

d > J + 4,

Gd−J−4 > N,

2100 ≤ B = YJ < 2B − 1 < YJ−1 < · · · < Y1 < Y0 = Q0,

W ≥ 8Wcut,

Wcut ≥ 16(d + 1)⌈︁(d + 1)2(d+3)/2G⌉︁.

Finally, define four analytic-only auxiliary scales (never computed by the algorithm):

θls := LN (1/3, −3/5), TMel := LN (1/3, 1), Mpair := ⌈︁LN (1/3, 3/20)⌉︁, MG := ⌈︁exp(︁30(ln ln N )2)︁⌉︁.

Lemma 2.8 (Computability and asymptotic parameter inequalities). For every integer N > Nalg,

all algorithmic quantities in Definition 2.7 (evaluating Eq, eH0(p), and (y∗(X∗, Yk), u0(X∗, Yk)) on demand, testing ParamsValid(N ), and representing xch = 2Kch by Kch) are deterministically
computable in (ln N )O(1) bit operations and (ln N )O(1) space. Moreover, there exists an effective

integer threshold N0 > Nalg such that for every N ≥ N0, ParamsValid(N ) holds, xch has bit-length

Kch + 1 ≤ LN (1/3, 3/5), and:

(1)

d

≥

9

is

odd,

d

=

(

1 2

+ o(1))Υ(N ),

r0

≥

10,

Q0r0

≤

√

1 2

N,

Q20r0

≥

1 8

N

,

and

ln Q0

=

(

1 3

+

o(1))Λ2/3(N ).

(2) Gd−J−4 > N , W ≥ LN (2/3, 7.99), Wcut ≥ LN (2/3, 6.99), and

16(d

+

1)⌈︁(d

+

1)2(d+3)/2G⌉︁

≤

LN (2/3,

3.01)

≤

LN

Wcut (2/3, 3.9)

.

12

(3) 4 ≤ J ≤ 1.2 ln ln N , B = YJ < 2B − 1 < YJ−1 < · · · < Y1 < Y0 = Q0, and every q ∈ Ij (0 ≤

j

≤

J

− 1)

satisfies

q

>

Yj+1

≥

y(j)

≥

B,

Eq

≤

q/LN (1/3, 6.9),

and

(ln q)/ ln y(j)

≤

16 9

+ 10−3.

Every prime p ∈ (B, y(j)] lies in Ij′ with j′ ≥ j + 2. Every sequence p0 ∈ Ij0, . . . , pr−1 ∈ Ijr−1

with jt+1 ≥ jt + 2 satisfies r ≤ ⌈J/2⌉ ≤ 0.65 ln ln N , Ept > 8Ept+1, and

r−1
∑︂ ln(2Ept )
t=0

≤

8 7

ln Q0

+

0.01 Λ2/3(N )

≤

0.40 Λ2/3(N ).

(4) The grid {yk,ℓ} (2 ≤ k ≤ J, 0 ≤ ℓ ≤ Lgrid) has at most 12(ln N )(ln ln N ) index pairs (k, ℓ). In each of the following cases:

• q ∈ Ij (0 ≤ j ≤ J − 1), (a, b) ∈ Bq, X∗ ∈ {M ad/q, M ad}, and Yk = y(j);

•

q0

∈

(

1 2

Q0,

Q0],

(a, b) ∈ Bq0,

(g0, g1) ∈ [G, 2G]2,

X∗

= (ag1 − bg0)/q0,

and

Yk

= B;

Definition

2.7(3)

produces

u0

∈

[max(10,

1 30

Υ(N

)),

ucap],

ℓ∗

∈

{0, 1, . . . , Lgrid},

and

y∗

∈

[Yk1−10−3, Yk] ⊆ [B0.99, Q0] (so y∗ ≥ 2100) satisfying 4u0 ≤ 0.96 Υ(N ) (with 4u0 ≤ 0.16 Υ(N )

for

X∗

=

(ag1

−

bg0)/q0,

and

4u0

≤

0.46 Υ(N )

when

q

∈

(

1 2

Q0,

Q0],

X∗

=

M ad,

Yk

=

Y2),

⃓⃓4u0(ln

y∗

−

κ0)

−

ln

X∗⃓⃓

≤

1 2,

(8u0 ln y∗)u0 ≤ LN (1/3, 0.25).

Proof. Computability and fixed-point precision. Let b := ⌈log2(N + 1)⌉. Given any target precision

P∗ ∈ N, set Pwork(P∗) := P∗ + ⌈log2 b⌉ + 60. First compute lˆn︃2 ∈ 2−2Pwork(P∗)Z with |lˆn︃2 −

ln 2|

≤

2−2Pwork(P∗)

by

truncating

ln 2

=

2

∑︁Pwork
i=0

(P∗

)

3−(2i+1)/(2i

+

1)

in

fixed-point

precision

2Pwork(P∗) + ⌈log2 Pwork(P∗)⌉ + 10 (the tail is < 3−2Pwork(P∗) < 2−3Pwork(P∗)). For any reduced

rational x = u/v ∈ [2, N 2] (1 ≤ u, v ≤ N 2), find m ∈ Z≥1 (m ≤ 2b) such that s := u/(2mv) ∈ [1, 2).

Set z := (s − 1)/(s + 1) ∈ [0, 1/3) and zˆ := ⌊2Pwork(P∗)z⌋2−Pwork(P∗), which shifts ln s by at most

9 4

2−Pwork

(P∗

)

.

Evaluating

mlˆn︃2

+

2

∑︁Pwork
i=0

(P∗)

zˆ2i+1/(2i

+

1)

in

fixed-point

precision

2Pwork(P∗)

incurs

total additive error at most 4 · 2−Pwork(P∗) ≪ 2−P∗−2 (since m · 2−2Pwork(P∗) ≤ 2b · 2−2Pwork(P∗) <

2−Pwork(P∗)) and runs in O((ln N )2 + Pwork(P∗)3) bit operations and O(ln N + Pwork(P∗)) space.

Applying this routine with P0 := 2⌈log2 b⌉ + 80 = O(ln ln N ) yields ln N and ln ln N to additive error ≤ 2−P0. Binary search on cubes and fourth powers followed by rounding to 2−30Z produces Lˆ︁1, Lˆ︁2, Λˆ︁ 1/3, Λˆ︁ 2/3, Υˆ︁ and Lˆ︁11/4 to the stated tolerances (since Λ1/3(N ), Λ2/3(N ), Υ(N ), (ln N )1/4 < b

and b · 2−P0+2 ≪ 2−25). Applying the same routine with P∗ = Plog = O((ln ln N )2) computes lˆn︁ (x)

and

κˆ︁0

=

1 2

lˆn︃2

in

(ln N )O(1)

time

and

O(ln N )

space,

with

2−Plog

≤

2−40

exp(−59.9(ln ln N )2).

Similarly, every exponential argument t in Definition 2.7 obeys |t| ≤ 6 ln N for all N > Nalg.

Put Pw := Pwork(Plog), m := ⌊t/lˆn︃2 + 1/2⌋ ∈ Z (|m| ≤ 10b), and vˆ := t − mlˆn︃2 (|vˆ| < 0.35 and

|vˆ − (t − m ln 2)|

≤

|m| · 2−2Pw

<

2−Pw ).

Truncating

∑︁Pw
i=0

vˆi

/i!

in

precision

2Pw

and

scaling

by

2m

approximates exp(t) to relative error ≤ 6 · 2−Pw < 2−Plog−2 in (ln N )O(1) time and O(ln N ) space.

In

Eq ,

approximating

√q

by

√︂ 2−Plog−4⌊ 22Plog+8q⌋

gives

relative

error

≤

2−Plog

on

1 8

√q

exp(η0Λˆ︁ 1/3).

Binary search and multiplication compute Q0 and eH0(p) in (ln N )O(1) time and space; checking

Gd−J−4 > N succeeds immediately when (d − J − 4)⌊log2 G⌋ ≥ b, or by direct multiplication when

d − J − 4 ≤ b.

√

Proof of √(1)–(3).

Q0

>

(

1 2

N )1/r0

Since r0 − 1 and

=

(

3 2

+ o(1))Υ(N

),

we

have

(

1 2

r0/Q0 → 0, we obtain Q02r0 ≥

N )1/r0

=

exp((

1 3

+

o(1))Λ2/3

(N

)).

Because

1 4

N

(1

−

Q−0 1)2r0

≥

1 8

N

,

proving

(1).

Next,

1 3 ln(4/3)

<

1.159

yields

J

=

(

3

1 ln(4/3)

+ o(1)) ln ln N

∈

[4, 1.2 ln ln N ],

so

(d − J

− 4) ln G

=

(

3 2

+ o(1)) ln N

>

ln N .

By

minimality

of

J,

(3/4)J −1 ℓˆ︁Q

>

ℓˆ︁B

+ 1,

giving

YJ −1

>

eB − 2

>

2B − 1

>

B = YJ , while Yj/Yj+1 ≥ B1/5 for all 0 ≤ j ≤ J − 2. For q ∈ Ij, we have q > B ≥ LN (1/3, 17.99),

13

so Eq/q = q−1/2LN (1/3, 2 + o(1)) ≤ LN (1/3, −6.9), and (ln q)/ ln y(j) is at most (4/3)2 + o(1) ≤

16 9

+ 10−3

when

j

≤

J

− 2,

or

4 3

(1

+

2/

ln

B)

<

16 9

when

j

=

J

− 1.

The

interval

(B, y(j)]

is

empty

for

j

≥

J

−2

and

equals

⨆︁J −1
j′=j+2

Ij′

for

j

≤

J

− 3.

Any

sequence

pt

∈

Ijt

with

jt+1

≥

jt + 2

satisfies

jt ≥ 2t, r ≤ ⌈J/2⌉ ≤ 0.65 ln ln N , pt/pt+1 > Yjt+1/Yjt+2 ≥ B1/5 (so Ept > 8Ept+1 ), and

r−1
∑︂ ln(2Ept )
t=0

≤

1 2

(ln

Q0

)

∞
∑︂(︂
t=0

9 16

)︂t

+ o(︁Λ2/3(N ))︁

=

8 7

ln Q0

+

o(︁Λ2/3(N ))︁

≤

0.40 Λ2/3(N ).

Part (2) and ParamsValid(N ) follow directly from µ = 8, g = 3, and ln Kξ = o(Λ2/3(N )).

Proof of (4). The grid size is bounded by (J −1)(Lgrid+1) ≤ (1.2 ln ln N )(6·4.01 Υ(N )·0.34 Λ2/3(N )+

2) ≤ 12(ln N )(ln ln N ). In the algebraic case X∗ ∈ {M ad/q, M ad} with q ∈ Ij and (a, b) ∈ Bq, we

have

(︂ δ

)︂

ln X∗ = (µ + δη0 + o(1))Λ2/3(N ) + 2 Υ(N ) − 1X∗=Mad/q + O(1) ln q.

Dividing by ln y(j) gives

ln X∗ ln y(j)

≤

(︃ 8 + 1 18

+

1 4

·

16 9

+

)︃ o(1) Υ(N )

=

(︂ 17 18

+

)︂ o(1) Υ(N )

<

0.95 Υ(N )

and

(ln X∗)/ ln y(j)

≥

δ 2

Υ(N

)

−

2

≥

1 5

Υ(N

).

In

the

root

algebraic

subcase

q

∈

(

1 2

Q0

,

Q0],

X∗

=

M ad,

Yk

=

Y2,

using

ln Y2

=

(

3 16

+ o(1))Λ2/3(N )

gives

(ln X∗)/ ln Y2

=

(

4 9

+ o(1))Υ(N )

<

0.45 Υ(N ).

In

the

rational

case

X∗

=

(ag1

−

bg0)/q0

∈

[

1 4

Eq0

G/q0,

2Eq0 G/q0]

with

Yk

=

B,

we

obtain

(ln X∗)/ ln B

=

(

3−1/6 18

+

o(1))Υ(N )

=

(

17 108

+

o(1))Υ(N )

∈

[0.15 Υ(N ),

0.159 Υ(N )].

Hence in every case u0 ∈

[max(10,

1 30

Υ(N

)),

ucap]

and

4u0

≤

0.96 Υ(N ),

with

4u0

≤

0.16

Υ(N )

and

4u0

≤

0.46

Υ(N )

in

the

two subcases.

Put

∆∗

:=

lˆn︁ (Yk) − κˆ︁0

−

lˆn︁ (X∗)/(4u0).

By

definition

of

u0,

we

have

lˆn︁ (X∗)/(4u0)

≤

lˆn︁ (Yk) −

1 2

,

so ∆∗

≥

1 2

−

κˆ︁0

> 0.15 > 0, giving ℓ∗ ≥ 0.

Conversely,

lˆn︁ (X∗)/(4u0)

>

(1

−

u−0 1)(lˆn︁ (Yk)

−

1 2

),

which yields ∆∗ < u−0 1lˆn︁ (Yk) + 0.16 ≤ (30/Υ(N ) + o(1)) ln Yk ≤ 5 · 10−4 ln Yk for N ≥ N0. Thus

ℓ∗ ≤ 10ucap∆∗ ≤ 0.01ucap ln Q0 ≤ Lgrid. Since | ln yk,ℓ∗ − (ln Yk − ℓ∗/(10ucap))| ≤ 3 · 2−Plog and

ℓ∗/(10ucap) ∈ (∆∗ − (10ucap)−1, ∆∗] ⊆ (0.14, 5 · 10−4 ln Yk], we deduce y∗ = yk,ℓ∗ ∈ [Yk1−10−3 , Yk] ⊆

[B0.99, Q0] and

⃓⃓4u0(ln y∗

−

κ0)

−

ln X∗⃓⃓

≤

4u0 10ucap

+

24ucap

2−Plog

≤

2 5

+

o(1)

≤

1 2.

Finally, u0 ≤ 0.24 Υ(N ) and 8u0 ln y∗ ≤ 8 · 0.24 Υ(N ) · 0.20 Λ2/3(N ) < ln N imply (8u0 ln y∗)u0 ≤ exp(0.24 Λ1/3(N )) < LN (1/3, 0.25).

3 Siegel-Free Short-Interval Hybrid Smoothness and Lattice Geometry
This section builds the analytic and lattice tools that replace heuristic smoothness assumptions. We first construct Gevrey-2 logarithmic cutoffs, an explicit hybrid large sieve, and a truncated Brun sieve on short intervals (Lemmas 3.1–3.3). We then introduce the four-fold hybrid smooth weight w˜︁y1,u0 and prove its unconditional, Siegel-zero-free asymptotic in short arithmetic progressions (Lemma 3.5). Finally, we prove the special-q lattice-box counting, skewness excision, and bad-conductor avoidance estimates needed for every descent level (Lemma 3.6).

14

Lemma 3.1 (Gevrey-2 logarithmic cutoff and Mellin decay). For every real δ1 ∈ (0, 1/2] and

η1

∈

(0, 1/8],

put

σ

:=

1 2

η1

δ1

>

0.

Then

there

exist

smooth

functions

ψ−, ψ+

:

(0, ∞)

→

[0, 1]

with

the following properties:

(1) ψ−(u) ≤ 1[1,1+δ1](u) ≤ ψ+(u) for all u > 0, supp(ψ−) ⊆ [1, 1 + δ1], supp(ψ+) ⊆ [e−η1δ1, (1 +

δ1)eη1δ1 ]

⊆

[

1 2

,

2],

∫︁ ∞
0

|ψ±′ (u)| du

=

2,

and

0 ≤ ψ+(u) − ψ−(u) ≤ 1[e−η1δ1 , eη1δ1 ](u) + 1[(1+δ1)e−η1δ1 , (1+δ1)eη1δ1 ](u)

(∀u > 0).

(2)

Putting

ψˆ︂±(it)

:=

∫︁ ∞
0

ψ±(u)uit−1

du

for

t

∈

R,

we

have

|ψˆ︂±(it)|

≤

2δ1

for

al l

t

∈

R,

ψ±(u)

=

1 2π

∫︁ ∞
−∞

ψˆ︂±

(it)u−it

dt

for

al l

u

>

0,

∫︁ ∞
−∞

|ψˆ︂±(it)|

dt

≤

120

+

4 ln(1/η1),

and

for

every

real

T ≥ 2000/σ,

∫︂
|t|>T

|ψˆ︂±(it)|

dt

≤

106 δ1 (︁1 σ

+

√ σT

)︁

(︃ exp −

√ σT 10

)︃ .

Proof. Define h(s) := e−1/s for s > 0 and h(s) := 0 for s ≤ 0; then h ∈ C∞(R). Fix s > 0 and an

integer k ≥ 0. The function z →↦ e−1/z is holomorphic on the disk |z − s| ≤ s/2. On the boundary

circle

z

=

s(1

+

1 2

eiϑ),

we

have

Re(1/z)

=

1+ s(5/4

1 2

cos

ϑ

+ cos ϑ)

≥

1/2 (9/4)s

>

1 5s .

By

Cauchy’s

integral

formula

and

the

inequality

xk/k!

≤

ex

at

x

=

1 5s

,

|h(k)(s)| ≤

k! (s/2)k

e−1/(5s)

=

k!

10k

(5s)−k e1/(5s)

≤ 10k(k!)2.

Put ϕ0(x) := h(1 + x)h(1 − x), which is supported on [−1, 1]. For |x| < 1, Leibniz’s rule gives

|ϕ0(k)(x)|

≤

k
∑︂

(︄ )︄ k 10j(j!)210k−j((k j

−

j)!)2

=

10kk!

k
∑︂

j!

(k

−

j)!

≤

10k(k

+

1)(k!)2

≤

20k(k!)2.

j=0

j=0

Since

I0

:=

∫︁ 1
−1

ϕ0(x)

dx

≥

∫︁−1/12/2(e−2)2

dx

=

e−4,

the

normalized

bump

ϕ

:=

I0−1ϕ0

∈

Cc∞([−1, 1])

satisfies

ϕ

≥

0,

∫︁ 1
−1

ϕ(x) dx

=

1,

and

∥ϕ(k)∥∞

≤

e4 20k (k!)2

for

all

k

≥

0.

Set

δ′

:=

ln(1+δ1)

∈

[

2 3

δ1,

δ1]

(since

δ1

≤

1/2).

Because

η1

≤

1/8,

we

have

2σ

=

η1δ1

≤

3 16

δ′

<

1 4

δ′.

Define ρσ(v) := σ−1ϕ(v/σ) (supported on [−σ, σ]), I− := [σ, δ′ − σ], I+ := [−σ, δ′ + σ], G± :=

1I±

∗ ρσ

∈

Cc∞(R),

and

ψ±(u)

:=

G±(ln u)

for

u

>

0.

Since

ρσ

≥

0

and

∫︁ σ
−σ

ρσ

=

1,

the

function

G−

rises monotonically from 0 to 1 on [0, 2σ], equals 1 on [2σ, δ′ − 2σ], falls monotonically from 1 to 0 on

[δ′ −2σ, δ′], and vanishes elsewhere. Likewise, G+ rises from 0 to 1 on [−2σ, 0], equals 1 on [0, δ′], falls

from 1 to 0 on [δ′, δ′ + 2σ], the remaining assertions of

and (1)

fvoallnoiwshiems melesedwiahteerlye.(sHinencece2σ∫︁0∞≤|ψ116±′ <(u)ln| d2ua=nd∫︁Rδ′|G+±′ 2(σv)≤| d1v96=<2l,na2n)d.

For

(2),

substituting

v

=

ln u

yields

ψˆ︂±(it)

=

∫︁
R

G±

(v)eitv

dv

=

1ˆI︃±(t) ϕˆ︁(σt),

where

Fˆ︁(t)

:=

∫︁ F (v)eitv dv.
R

Fourier

inversion

holds

pointwise

because

G±

∈

Cc∞(R).

For

every

t

∈

R,

|1ˆI︃± (t)|

≤

min(|I±|, 2/|t|) with |I±| ≤ δ′ + 2σ ≤ 2δ1, and |ϕˆ︁(σt)| ≤ 1, so |ψˆ︂±(it)| ≤ 2δ1. When σ|t| ≥ 2000 >

80e2,

set

k

:=

⌊√︁σ|t|/(20e2)⌋

≥

2.

Integrating

ϕˆ︁(σt)

=

∫︁ 1
−1

ϕ(x)eiσtx

dx

by

parts

k

times

gives

|ϕˆ︁(σt)|

≤

2∥ϕ(k)∥∞ (σ|t|)k

≤

(︃ 2e4

20k2

)︃k

σ|t|

≤

2e4e−2k

≤

2e6

(︃ exp −

√︁σ|t| 10

)︃ ,

using

20e2

<

148

<

400

so

√ 2/ 20e2

>

1/10.

Split

∫︁ ∞
−∞

|ψˆ︂±(it)|

dt

into

three

ranges:

15

• |t| ≤ δ1−1: at most 2δ1−1 · 2δ1 = 4;

• •

δ1−1

< |t| ≤ 2000/σ:

at

most

2

∫︁ 2000/σ δ1−1 √

2 t

dt

= 4 ln(4000/η1); √

|t| > 2000/σ: substituting w = σt/10 ≥ 20 yields at

√

most

2

∫︁ ∞
2000/σ

4e6 t

√
e− σt/10

dt

=

16e6

∫︁√∞
20

w−1e−w

dw

<

16e6e−

20 < 80.

Summing

gives

∫︁ ∞
−∞

|ψˆ︂±

(it)|

dt

≤

84√+ 4 ln 4000

T ≥ 2000/σ, using |ψˆ︂±(it)| ≤ 4e6δ1e− σ|t|/10 and

+4
∫︁ ∞
T

ln(1/η1)
√
e−a t dt

< 120 +

√

=

2(1+a a2

T

4 ln(1/η1).
√
) e−a T with

Finally, for a = √σ/10

yields

∫︂
|t|>T

|ψˆ︂±(it)|

dt

≤

8e6δ1

·

200

(︃ 1

σ

+

√ σT 10

√

)︃ (︃ exp −

σT 10

)︃

≤

106 δ1 (︁1 σ

+

√ σT )︁

√

(︃ exp −

σT 10

)︃ .

Lemma 3.2 (Explicit hybrid large sieve inequality). For all integers Q ≥ 1 and X ≥ 2, every real

T

≥ 3,

and

al l

complex

numbers

a1, . . . , aX ,

put

A(χ, it)

:=

∑︁X
n=1

anχ(n)n−it.

Then

Q

X

∑︂ ∑︂∗ sup |A(χ∗, it)|2 ≤ 120 ln(eX) (︁X + Q2(T + 1))︁ ∑︂ |an|2.

r=1χ∗ mod r |t|≤T

n=1

Proof. Set U := T + 1 ≥ 4. For any F ∈ C1([−U, U ]) and t0 ∈ [−T, T ], the fundamental theorem of calculus on [t0 − 1, t0] ⊆ [−U, U ] gives

|F (t0)|2

=

∫︂ t0
t0−1

d (︁(t dt

−

t0

+

1)|F (t)|2)︁

dt

≤

∫︂ t0 (︁|F (t)|2
t0−1

+

2|F (t)|

|F ′(t)|)︁

dt.

Applying 2|F | |F ′| ≤ λopt|F |2 + λo−p1t|F ′|2 with λopt := ln(eX) ≥ 1 yields the Sobolev inequality

sup

∫︂ |F (t0)|2 ≤ 2 ln(eX)

U

∫︂ |F (t)|2 dt + (︁ln(eX))︁−1

U

|F ′(t)|2 dt.

|t0|≤T

−U

−U

(3.1)

Next, for any complex sequence (cn)Xn=1, set KU (ξ) := U 1[−1/(2U), 1/(2U)](ξ). Its Fourier trans-

form Kˆ︃U (t)

=

sin(t/(2U )) t/(2U )

obeys |Kˆ︃U (t)|

≥

sin(1/2) 1/2

>

9 10

,

so |Kˆ︃U (t)|2

≥

4 5

for

|t|

≤

U.

Since

Kˆ︃U

(t)

∑︁X
n=1

cne−it ln n

is

the

Fourier

transform

of

ξ

→ ↦

∑︁X
n=1

cnKU (ξ

−

ln n),

Plancherel’s

identity

and the substitution x = eξ−1/(2U) give

∫︂

U

⃓X ⃓ ∑︂ ⃓
⃓

⃓2 cnn−it⃓⃓⃓ dt

−U ⃓n=1

⃓

≤

5 4

·

2πU 2

∫︂

∞

⃓ ⃓

∑︂

⃓2 ⃓

⃓ ⃓

cn⃓⃓ dξ

−∞⃓| ln n−ξ|≤1/(2U ) ⃓

=

5π U 2 2

∫︂ X

⃓ ⃓

∑︂

⃓

⃓ e−1/U ⃓x≤n≤xe1/U

⃓2

⃓ dx

cn⃓⃓ ⃓

. x

For each x ∈ [e−1/U , X], the set {n ∈ N : x ≤ n ≤ xe1/U } is an interval of L ≤ x(e1/U − 1) + 1

consecutive

integers.

Because

U

≥ 4,

we

have

e1/U

−1

≤

2/U ,

so

L − 1 + Q2

≤

2x U

+ Q2.

Setting

cn

:=

anχ∗(n),

applying

Proposition

2.6(4)

with

r φ(r)

≥

1,

and

interchanging

summation

and

integration yield

Q
∑︂

∑︂∗

∫︂ U

r=1χ∗ mod r −U

|A(χ∗, it)|2 dt

≤

5π 2

U

2

X
∑︂
n=1

|an|2

∫︂ n (︃ 2x U ne−1/U

+

)︃ Q2

dx

.

x

Each n ∈ {1, . . . , X}

satisfies

∫︁ n
ne−1/U

2 U

dx

=

2n U

(1

−

e−1/U )

≤

2X U2

and

∫︁ n
ne−1/U

Q2

dx x

=

Q2 U

.

Since

5π 2

<

8,

the

L2-integral

sum

is

at

most

16(X

+

Q2U

)

∑︁X
n=1

|an|2.

Applying the same bound to

A′(χ∗, it)

=

∑︁X
n=1

(−i

ln

n)anχ∗(n)n−it

(using

(ln n)2

≤

(ln(eX ))2 )

and

inserting

both

estimates

into (3.1) gives the constant 2 · 16 + 16 = 48 < 120.

16

Lemma 3.3 (Truncated Brun sieve on short intervals). Let z ≥ 16 be real, let ℓ0 ∈ N satisfy ℓ0 ≥ 8 ln ln z, and let m′ ∈ N. For every real interval J0 = [α, β0] or (α, β0] with 0 ≤ α ≤ β0, put len(J0) := β0 − α. Then:
(1) Coprime count.

⃓ ⃓#{n ⃓

∈

J0

∩Z

:

gcd(n,

m′)

=

1} −

φ(m′) m′

⃓ len(J0)⃓⃓

≤

(︃ 2ω(m′) z

)︃ + 2e−ℓ0

len(J0) + 2z2ℓ0

+ ω(m′).

(2) Character twist. For every primitive Dirichlet character χ∗ of conductor r > 1 dividing m′,

⃓ ⃓ ⃓ ⃓ ⃓

∑︂
n∈J0∩Z

⃓ χ∗(n)⃓⃓
⃓ ⃓

≤

(︃ ω(m′) z

+

)︃ e−ℓ0 len(J0)

+

z

2ℓ0

√ r

ln

r

+

z2ℓ0

+

ω(m′).

gcd(n,m′)=1

Proof. If m′ = 1, then |#(J0∩Z)−len(J0)| ≤ 1 < 2z2ℓ0 proves (1), and (2) is vacuous. Assume m′ ≥ 2,

and

factor

the

squarefree

kernel

of

m′

as

qz q>z ,

where

qz

:=

∏︁
p|m′,

p≤z

p

and

q>z

:=

∏︁
p|m′,

p>z

p.

Deleting

all

n

∈

J0 ∩ Z

with

gcd(n, q>z)

>

1

removes

at

most

∑︁
p|q>z

(len(J0

)/p

+

1)

≤

ω(m′) z

len(J0) +

ω(m′) integers (this removes n = 0 whenever q>z > 1, whereas if qz > 1 then gcd(0, qz) = qz > 1

and χ∗(0) = 0).

For

every

k

≥

1,

the

alternating

binomial

identities

∑︁2j=ℓ00−1(−1)j

(︁k)︁
j

=

−(︁2kℓ0−−11)︁

≤

0

and

∑︁j2=ℓ00(−1)j

(︁k)︁
j

=

(︁k−1)︁
2ℓ0

≥

0

imply

that

for

all

n

∈

Z,

⃓

⃓

⃓ ⃓⃓1gcd(n,qz)=1 −

∑︂

⃓ µ(e)⃓ ≤
⃓

∑︂ 1.

⃓

e|gcd(n,qz )

⃓ e|gcd(n,qz)

ω(e)≤2ℓ0−1

ω(e)=2ℓ0

Every squarefree e | qz with ω(e) ≤ 2ℓ0 obeys e ≤ z2ℓ0, so there are at most z2ℓ0 such divisors.

Using

∑︁
p≤z

p−1

≤

2 ln ln z

+

1

≤

3 ln ln z

(for

z

≥

16),

m!

≥

(m/e)m,

and

ℓ0

≥

8 ln ln z

(giving

3e 16

<

0.51

<

e−0.67),

every

m

≥

2ℓ0

obeys

∑︂

1

≤

(3 ln ln z)m

(︃ 3e )︃m ≤

< e−0.67m.

e

m!

16

e|qz

ω(e)=m

Thus

the

m = 2ℓ0

sum

is

< e−1.34ℓ0

< e−ℓ0 ,

and

summing

over

all

m ≥ 2ℓ0

gives

<

e−1.34ℓ0 1−0.51

< e−ℓ0 .

For (1), summing over n ∈ J0 ∩ Z with |#{n ∈ J0 ∩ Z : e | n} − len(J0)/e| ≤ 1 approximates

the

count

of

gcd(n,

qz )

=

1

by

len(J0)

∑︁
e|qz, ω(e)≤2ℓ0−1

µ(e)/e

with

error

at

most

e−ℓ0

len(J0)

+

2z2ℓ0 .

Completing the sum to φ(qz)/qz adds < e−ℓ0 len(J0), while |φ(qz)/qz − φ(m′)/m′| = (φ(qz)/qz)(1 −

∏︁
p|q>z

(1

−

p−1))

≤

ω(m′)/z.

Adding

the

q>z -removal

error

proves

(1).

For (2), put qz′

:=

∏︁
p|qz, p∤r

p.

Since

χ∗(n) = 0 whenever gcd(n, r) > 1 (including

n = 0),

the

sieve applies with qz′ in place Proposition 2.6(2) bounds the
twisted sum over gcd(n, qz) =

of qz. For each

sum 1 by

ozf2ℓχ0∗√orvlenr

(ee|−q1z′J0w)i∩thZωb(ye)√≤r

2ℓ0 − ln r.

1, we have |χ∗ Summing over

(e)| = 1, e bounds

and the

r + e−ℓ0 len(J0) + z2ℓ0; adding the q>z-removal term

yields (2).

We now introduce our four-fold hybrid smooth weight. Because it contains one unrestricted dyadic integer m1 alongside 4u0 − 1 dyadic primes, small common factors g0 = gcd(z0, mAP) are forced into m1, cancelling local Euler factors and eliminating all Siegel-zero obstructions.

17

Definition 3.4 (Single-integer hybrid smooth weight). For integers y1 ≥ 2100 and u0 ≥ 10, set

I (y1 )

:=

(

1 2

y1,

y1

]

∩

Z

and

P (y1 )

:=

{p prime

:

1 2

y1

<

p

≤

y1}.

Define arithmetic functions

c0, c1, wy1,u0 : N → Z≥0 by

c0(m) := #{︁(m1, p1, . . . , pu0−1) ∈ I(y1) × P(y1)u0−1 : m1p1 · · · pu0−1 = m}︁, c1(m) := #{︁(p1, . . . , pu0) ∈ P(y1)u0 : p1 · · · pu0 = m}︁, wy1,u0 (n) := (c0 ∗ c1 ∗ c1 ∗ c1)(n)
= #{︁(m1, p1, . . . , p4u0−1) ∈ I(y1) × P(y1)4u0−1 : m1p1 · · · p4u0−1 = n}︁.

Set w˜︁y1,u0(n) := wy1,u0(n)/(4u0)! for n ∈ N, and extend to Z by w˜︁y1,u0(n) := 0 for n ≤ 0.

Lemma 3.5 (Computability and Siegel-free short-interval AP asymptotic for w˜︁y1,u0). Call a pair

(y1, u0)

∈

N2

admissible

if

y1

∈

[B0.99, Q0],

u0

∈

[max(10,

1 30

Υ(N

)),

ucap],

4u0

≤

0.96 Υ(N ),

and

(8u0 ln y1)u0 ≤ LN (1/3, 0.25). Let N ≥ N0 (enlarging the effective threshold N0 as needed), let

(y1, u0)

be

admissible,

and

put

x1

:=

y1u0 ,

QAP(y1, u0)

:=

⌊x11/2y1−1/16⌋,

ZP (y1)

:=

∑︁
p∈P (y1 )

p−1,

Py1(χ, it)

:=

∑︁
p∈P (y1 )

χ(p)p−it,

and

C1(χ, it)

:=

Py1 (χ, it)u0 .

(1) Support, range, and polynomial-time evaluation. Every n ∈ N with w˜︁y1,u0(n) > 0 is y1-smooth,

lies in ((y1/2)4u0, y14u0], and satisfies w˜︁y1,u0(n) ∈ (0, 1] ∩ Q with denominator dividing (4u0)!.

If

moreover

vq (n)

≤

1

for

every

q

∈

P (y1 ),

then

w˜︁y1,u0 (n)

∈

{

1 4u0

,

1}.

Given the complete

prime factorization of n ∈ [1, N ], the exact reduced fraction w˜︁y1,u0(n) is deterministically

computable in (ln N )O(1) bit operations and (ln N )O(1) space (and this holds for all y1 ≥ 2100

and 10 ≤ u0 ≤ ucap).

(2) Exceptional conductor sets. Define

Xheavy(y1)

:=

{︂ primitive

χ∗

of

conductor

r

∈

[2, y13/5]

:

sup

|Py1 (χ∗,

it)|

>

(ln

N

)−20|P

}︂ (y1)| ,

|t|≤TMel

Fbad(y1,

u0)

:=

{︂ r

∈

Z

∩

(︁y13/5,

QAP(y1,

u0)]︁

:

∃

primitive

χ∗

mod r,

∃t ∈ [−TMel, TMel],

|C1(χ∗,

it)|

>

θls

|P

(y1)|u0

}︂ .

Then |Xheavy(y1)| ≤ (ln N )83 and |Fbad(y1, u0)| ≤ LN (1/3, 1.46).

(3) Universal main-term density and comparability. For every real X0 > 0 with |4u0(ln y1 − κ0) −

ln X0|

≤

2

and

every

H

∈

(0,

1 4

X0],

writing

P

:=

p1 · · · p4u0−1,

define

ν(X0; y1, u0)

:=

1 (4u0)!

∑︂
p∈P (y1 )4u0 −1

1X0/y1≤P ≤2X0/y1 , P

ν¯(X0, H; y1, u0)

:=

1 (4u0)! H

∑︂
p∈P (y1 )4u0 −1

max(︁0,

min(X0

+

H, y1P ) P

−

max(X0,

1 2

y1P

))︁

.

Then

1 10√u0

ZP (y1)4u0−1 (4u0)!

≤

ν(X0; y1, u0)

≤

3 √
u0

ZP (y1)4u0−1 , (4u0)!

ν(X0; y1, u0)

≥

1 2

(5u0

ln y1)−4u0

≥

LN (1/3, −0.97).

18

For every X0′ > 0 with |X0′ − X0| ≤ e−29(ln ln N)2 X0 and every H′ ∈ (0, X0e−29(ln ln N)2 ],

max(︂⃓⃓ν(X0′ ; y1, u0) − ν(X0; y1, u0)⃓⃓,

⃓⃓ν¯(X0′ ,

H′;

y1,

u0)

−

ν(X0;

y1,

)︂ u0)⃓⃓

≤

e−28(ln ln

N )2

ν(X0;

y1,

u0).

Moreover, for any fixed Yk ∈ [B, Q0] (2 ≤ k ≤ J) and any two scales X∗, X∗′ ∈ [B40, N ] in the range of Lemma 2.8(4) obeying | ln X∗′ − ln X∗| ≤ Υ(N ), their tuned parameters from Definition 2.7(3) satisfy ν(X∗′ ; y∗′ , u′0)/ν(X∗; y∗, u0) ≤ (ln N )5.
(4) Short-interval AP asymptotic and unconditional upper bound. Let z0, R, mAP ∈ N satisfy ω(mAP) ≤ 2 ln N , gAP := gcd(z0, mAP) ≤ y13/10, and |4u0(ln y1 − κ0) − ln z0| ≤ 2. Put H := 2mAPR and X0 := z0 − mAPR.

(a) If mAP ≤ QAP(y1, u0), mAP has no divisor in Fbad(y1, u0) (with no restriction on divisors ≤ y13/5), and X0LN (1/3, −1/5) ≤ H ≤ X0e−29(ln ln N)2 , then

⃓ ⃓

1

⃓

⃓ ⃓

2R

+

1

R
∑︂
t=−R

w˜︁y1,u0 (z0

+

mAPt)

−

ν(z0;

y1,

⃓
⃓ u0)⃓⃓
⃓

≤

e−27(ln

ln N )2

ν(z0;

y1,

u0).

(b) For every mAP ∈ N (even if divisible by an element of Fbad(y1, u0)), every u′ ∈

{1, . . . ,

2u0}

with

(y1/2)u′+1

≥

6mAP (z0 /H ),

and

every

H

∈

(0,

1 2

z0],

1 2R + 1

R
∑︂

w˜︁y1,u0 (z0 + mAPt) ≤ 20√u0 (u′ + 1)(︁3(u′ + 1) ln y1)︁u′ ν(z0; y1, u0).

t=−R

Proof. Proof of

(1).

If P +(n) > y1, then wy1,u0(n) = 0.

Otherwise

write

n

=

Msm

∏︁
q∈P (y1 )

qeq

with

P +(Msm) ≤ y1/2,

and

set

E

:=

∑︁
q∈P (y1 )

eq .

In

any

representation

n = m1p1 · · · p4u0−1

with

m1 ∈ I(y1) and pi ∈ P(y1), we have (y1/2)4u0 < n ≤ y14u0 and Msm | m1. If some q ∈ P(y1) divides

m1, then 1 ≤ m1/q < 2 forces m1 = q and Msm = 1. Therefore:

•

if

Msm

=

1,

then

m1

>

y1/2

>

1

forces

m1

∈

P (y1 ),

so

w˜︁y1,u0 (n)

=

1E=4u0 /

∏︁
q∈P

(y1

)(eq

!);

•

if Msm > 1, then m1 = Msm

uniquely,

so

w˜︁y1,u0 (n)

=

1Msm ∈I (y1 )

1E=4u0−1/(4u0

∏︁
q∈P

(y1

)(eq

!)).

In

both

cases,

w˜︁y1,u0 (n) ∈ [0, 1] ∩ Q

has

denominator

dividing

(4u0)!,

equals

1

or

1 4u0

when

positive

with all eq ≤ 1, and is computable from the prime factorization of n in deterministic (ln N )O(1) time

and space.

Proof of (2).

Since

y1

≥

B0.99

≥

LN (1/3, 17.8),

Proposition

2.6(1)

gives

|P (y1 )|

=

(

1 2

+

O((ln

y1

)−1

))

y1 ln y1

≥

y1 2.1 ln

y1

.

Write

Py1 (χ∗, it)2

=

∑︁y12
n=1

bn

χ∗

(n)n−it

with

bn

∈

{0, 1, 2}

and

∑︁y12
n=1

b2n

≤

2|P (y1 )|2 .

Since

y14/5

≥

LN (1/3, 14.2)

≥

TMel + 1,

we

have

y16/5(TMel + 1)

≤

y12.

Applying

Lemma 3.2 with Q = ⌊y13/5⌋, X = y12, and T = TMel yields

∑︂ ∑︂∗ sup |Py1(χ∗, it)|4 ≤ 120 ln(ey12) (2y12) · 2|P(y1)|2 ≤ 6000(ln y1)3|P(y1)|4.
r≤y13/5χ∗ mod r |t|≤TMel

Since ln y1 ≤ ln Q0 ≤ 0.35 Λ2/3(N ), we have 6000(ln y1)3 ≤ (ln N )3, so Chebyshev’s inequality gives

|Xheavy(y1)| ≤ (ln N )83.

Likewise,

c1(m)

≤

u0!

gives

∑︁x1
m=1

c1(m)2

≤

u0! |P(y1)|u0 ,

and

y11/8

≥

LN (1/3, 2.2)

≥

TMel

+

1

gives Q2AP(TMel + 1) ≤ x1. Lemma 3.2 yields

∑︂ ∑︂∗ sup |C1(χ∗, it)|2 ≤ 240 ln(ex1) x1 u0! |P(y1)|u0 ≤ 240(ln N )(3u0 ln y1)u0|P(y1)|2u0.
r≤QAPχ∗ mod r |t|≤TMel

19

Because (3u0 ln y1)u0 ≤ LN (1/3, 0.25) and θl−s 2 = LN (1/3, 1.20), Chebyshev’s inequality gives |Fbad(y1, u0)| ≤ 240(ln N )LN (1/3, 1.45) ≤ LN (1/3, 1.46).

Proof

of

(3):

local

limit

bounds.

Put

m

:=

4u0

−

1

∈

[

2 15

Υ(N

)

−

1,

0.96

Υ(N )].

Draw

p1, . . . , pm

independently from P(y1) under the probability law Q(p) := (ZP (y1)p)−1, so that ν(X0; y1, u0) =

ZP (y1)m (4u0)!

Q[X0/y1

≤P

≤ 2X0/y1].

By the prime number theorem (Proposition 2.6(1)) and Abel

summation,

ZP (y1)

=

ln 2 ln y1

(︂ 1

+

O(︁(ln

y1)−1)︁)︂

∈

[︃ 1 2 ln y1 ,

1 ]︃ ln y1 ,

µ1 := EQ[ln p1] = ln y1 −κ0 +O(︁(ln y1)−1)︁,

σ12

:=

VarQ(ln p1)

=

(ln 2)2 12

(︂ 1

+

O(︁(ln

y1)−1)︁)︂,

ϕ1(t)

:=

EQ[︁eit(ln p1−µ1)]︁

=

sin(κ0t) κ0t

+

(︃ O

1 + |t| ln y1

)︃

for all t ∈ R.

Put

S

:=

∑︁m
i=1

ln

pi

and

x∗

:=

ln(X0/y1) + κ0;

then

|x∗

− mµ1|

≤

2.5

(since

m/ ln y1 → 0) and {X0/y1 ≤ P ≤ 2X0/y1} = {|S − x∗| ≤ κ0}. The tent function h−(x) :=

max(0, 1 − 3|x|)

≤

1[−κ0,κ0](x)

(since

1 3

<

κ0)

has

Fourier

transform

hˆ−︂ (t)

=

1 3

(

sin(t/6) t/6

)2

≥

0,

yielding

Q[|S

−

x∗|

≤

κ0]

≥

1 2π

∫︂
R

hˆ−︂ (t) e−it(x∗−mµ1) ϕ1(t)m dt.

Split this integral into four ranges:

•

|t| ≤

m−2/5:

since

| ln p1 − µ1| ≤ ln 2 <

1,

we

have

ϕ1(t) = 1 −

1 2

σ12t2

+

O(|t|3),

so

ϕ1(t)m

=

e−

1 2

σ12

mt2

(1

+

O(m|t|3

))

and

e−it(x∗−mµ1)

=

1 + O(|t|).

This

range

integrates

to

√1+o(1√)

>

√

3 2π σ1 m

√1 2m

(as

3

2π ln√2 < 1.51 < 2).
23

•

m−2/5

< |t| ≤ 2:

here κ0|t| ≤ ln 2 < 0.7,

so

sin(κ0t) κ0t

∈

[0,

1

−

1 8

κ20t2

],

while

1+|t| ln y1

≤

3 ln y1

≪

1 16

κ20

m−4/5

(since

m4/5

≪

(ln N )4/15

≪

(ln N )1/3

≪

ln y1).

Hence |ϕ1(t)|m ≤ e−κ20m1/5/16,

contributing o(m−1/2).

•

2

<

|t|

≤ (ln y1)9/10:

here

κ0|t|

>

ln 2

>

0.69,

so

|

sin(κ0t) κ0t

|

≤

sin(0.69) 0.69

<

0.93,

while

O((1 +

|t|)/ ln y1) = O((ln y1)−1/10) ≤ 0.02. Thus |ϕ1(t)| ≤ 0.95, contributing ≤ 0.95m = o(m−1/2).

•

|t|

>

(ln y1)9/10:

since

|hˆ−︂ (t)|

≤

12t−2

and

|ϕ1(t)|

≤

1,

the

tail

is

at

most

12 π

(ln

y1

)−9/10

≪

(ln N )−3/10 = o(m−1/2) (as m−1/2 ≫ (ln N )−1/6).

Therefore

Q[|S

− x∗| ≤ κ0] ≥

√1 4m

>

√1 10 u0

.

Conversely,

h+(x)

:=

max(0, 1 −

|x| 2κ0

)

≥

1 2

1[−κ0

,κ0

]

(x)

has hˆ+︂ (t) = 2κ0 Q[|S − x∗| ≤ κ0

( ]

sin(κ0t)

κ0t

≤

2κ0 π

)2 √︂

≥ 0, and the

2π σ12 m

(1

+

o(1))

same four-range argument on

<

√3 u0

.

Using (4u0)! ≤ 6√u0

1 π

∫︁
R

hˆ+︂ (t)|ϕ1(t)|m

dt

gives

(4u0/e)4u0 and ZP (y1) ≥

0.68/ ln y1

yields

ν(X0; y1, u0)

≥

1 2

(5u0

ln

y1

)−4u0

≥

LN (1/3, −0.97),

since

4u0

≤

0.96 Υ(N )

and

5u0 ln y1 < ln N .

Proof of (3): continuity and comparability. Both 1X0′ /y1≤P ≤2X0′ /y1 and (H′)−1 max(0, min(X0′ +

H

′,

y1

P

)

−

max(X0′ ,

1 2

y1P

))

lie

in

[0, 1]

and

coincide

with

1X0/y1≤P ≤2X0/y1

unless

P

falls

in

one

of

the two closed intervals

Ej

:=

[︃ j min(X0, X0′ ) , y1

j max(X0, X0′ y1

+ H′) ]︃

=:

[Aj, Bj]

(j ∈ {1, 2}).

Notice Bj /Aj ≤ (1 + 2e−29(ln ln N)2 )/(1 − e−29(ln ln N)2 ) ≤ 1 + 4e−29(ln ln N)2 . Conditioned on P ′ :=

p2

· · · pm,

if

(Ej

/P

′)

∩

(

1 2

y1,

y1]

is

nonempty,

then

Aj/P ′

≤

y1

and

(Bj − Aj)/P ′

≤

4y1e−29(ln ln N )2

=:

h0

>

y14/5

>

2.

Setting

u

:=

max(

1 2

y1,

Aj/P ′ −1)

≥

1,

every

point

of

the

closed-endpoint

intersection

20

(Ej/P ′)

∩

(

1 2

y1,

y1]

lies

strictly

above

u

and

at

most

u

+

h0

+

1,

hence

inside

the

half-open

interval

(u, u + h0 + 1]. By the Brun–Titchmarsh inequality (Proposition 2.6(1)),

Q[︁p1

∈

(u, u

+

h0

+

1]]︁

≤

ZP (y1)−1

·

2 y1

·

2(h0 + 1)

4 5

ln

y1

≤

30e−29(ln ln N)2 .

sSiunmcem6i0n0g√ouv0er≪j

∈ {1, 2} e(ln ln N )2 .

gives

Q[P

∈

E1 ∪ E2]

≤

60e−29(ln ln N )2

≤

e−28(ln ln N)2 Q[|S − x∗|

≤

κ0],

For comparability at a fixed Yk when | ln X∗′ − ln X∗| ≤ Υ(N ), because ln Yk ≥ ln B ≫ Υ(N ),

Definition 2.7(3) yields |u0′ − u0| ≤ 1, | ln ln y∗′ − ln ln y∗| ≤ 1, and |4u0′ ln y∗′ − 4u0 ln y∗| ≤ | ln X∗′ −

ln X∗| + 4κ0 + 1 ≤ 2Υ(N ), while 4u0 ln y∗ ≥ ln X∗ ≥ 40 ln B ≫ Υ(N ). By Stirling’s formula and

ZP (y∗)

=

ln 2 ln y∗

(1

+

O(1/ ln y∗))

(with

u0/ ln y∗

=

o(1)),

(︃ ln

ZP

(y∗)4u0 (4u0)!

−1

)︃

=

−4u0

(︃ ln

4u0 ln y∗ e ln 2

)︃

+

ln

ln

y∗

−

1 2

ln(8πu0)

+

O(1).

Between

(y∗,

u0)

and

(y∗′ ,

u0′ ),

the

Stirling

term

−

1 2

ln(8πu0)

cancels

up

to

|

1 2

ln(u0′ /u0)|

=

O(1/u0)

=

o(1), while | ln ln y∗′ − ln ln y∗| ≤ 1 and

⃓ ⃓⃓4u0 ⃓

(︃ ln

4u′0 4u0

ln

y∗′

)︃⃓ ⃓

ln y∗

⃓ ⃓

≤

4u0 · 2Υ(N ) min(4u0 ln y∗, 4u0′ ln y∗′ )

≤

3Υ(N ) min(ln y∗, ln y∗′ )

=

O(︁(ln ln N )−1)︁

=

o(1).

Writing

−4u′0

ln(

4u′0 ln y∗′ e ln 2

)

+

4u0

ln(

4u0 ln y∗ e ln 2

)

=

4(u0

−

u0′ )

ln(

4u0′ ln y∗′ e ln 2

)

−

4u0

ln(

4u0′ 4u0

ln ln

y∗′ y∗

)

shows

that

ln(ZP (y∗)4u0−1/(4u0)!) changes by at most

4

(︃ ln

4

max(u0,

u′0) max(ln e ln 2

y∗,

ln

y∗′ ) )︃

+

O(1)

≤

4

ln

ln

N

+

O(1)

(since 4 max(u0, u0′ ) max(ln y∗, ln y∗′ ) < ln N ). Combining with the two-sided bound on ν (adding √︂
ln(30 u0/u′0) = O(1)) yields ν(X∗′ ; y∗′ , u′0)/ν(X∗; y∗, u0) ≤ O((ln N )4) ≤ (ln N )5.

Proof of (4)(a). Set m′ := mAP/gAP ∈ N and z0′ := z0/gAP ∈ N, so gcd(z0′ , m′) = 1. Because gAP ≤

y13/10

<

1 2

y1,

every

representation

n

=

m1p1

· · · p4u0−1

with

gAP

|

n

has

gcd(gAP, p1

· · · p4u0−1)

=

1,

forcing

gAP

| m1.

Put

m′1

:= m1/gAP

∈ I′

:=

(

y1 2gAP

,

y1 gAP

]

∩

Z

and

Pm′(y1) := {p ∈ P(y1) : p ∤ m′}.

Define

c0′ ,m′ (k) := #{︁(m1′ , p1, . . . , pu0−1) ∈ I′ × Pm′ (y1)u0−1 : gcd(m′1, m′) = 1, m′1p1 · · · pu0−1 = k}︁, c1,m′ (k) := #{︁(p1, . . . , pu0 ) ∈ Pm′ (y1)u0 : p1 · · · pu0 = k}︁,
and w′ := c′0,m′ ∗ c1,m′ ∗ c1,m′ ∗ c1,m′ ≥ 0. Then, putting δ1 := H/X0,

R

Σ := ∑︂ wy1,u0 (z0 + mAPt) =

∑︂

w′(n′) 1[1,1+δ1](gAPn′/X0).

t=−R

n′≡z0′ (mod m′)

Note

also

the

elementary

bound

m′ φ(m′)

=

∏︁
p|m′

p p−1

≤

∏︁ω(m′)
i=1

i+1 i

=

ω(m′) + 1

≤

3 ln N .

Since X0

≥

1 2

z0

≥

y13u0

and QAP

≤

y1u0/2,

the radius R

=

H/(2mAP) satisfies R

≥

X0LN (1/3, −1/5)/(2QAP) ≥ y120,

so

2R 2R+1

=

1 − O(y1−20).

Apply

Lemma

3.1

with

δ1

=

H/X0

and

η1

:=

e−30(ln ln N )2 ,

noting

that

LN (1/3, −1/5)

≤

δ1

≤

e−29(ln ln N )2

and

σ

=

1 2

η1δ1

≥

LN (1/3, −0.21).

21

Because

w′

≥

0,

we

have

Σ−

≤

Σ

≤

Σ+,

where

we

set

Σ±

:=

∑︁
n′ ≡z0′

(mod

m′)

w′(n′)ψ±(gAPn′/X0).

By Dirichlet character orthogonality modulo m′ (with X1 = X2 = ∅ if m′ = 1),

Σ±

=

1 φ(m′)

(︄ Mp±rin

+

∑︂

χ(z0′ ) S±(χ) +

∑︂

)︄ χ(z0′ ) S±(χ) ,

χ∈X1

χ∈X2

where

S±(χ)

:=

∑︁∞
n′=1

w′(n′)χ(n′)ψ±(gAPn′/X0),

Mp±rin

:=

S±(χ0),

X1

consists

of

all

nonprincipal

χ mod m′ induced by some χ∗ ∈ Xheavy(y1) of conductor r | m′ (so |X1| ≤ (ln N )83 by (2)), and X2

consists of all remaining nonprincipal χ mod m′. Set z := ⌈e40(ln ln N)2⌉ and ℓ0 := ⌈35(ln ln N )2⌉;

then

ℓ0

≥

8 ln ln z,

ω(m′) z

+ e−ℓ0

≤

3 2

e−35(ln

ln

N

)2

,

and

z2ℓ0

≤

exp(2900(ln ln N )4)

≤

y110−3 .

We

bound

the three pieces in turn:

•

Principal term Mp±rin. (P = p1 · · · p4u0−1), m′1

Put runs

Mprin

:=

∑︁
X0≤gAPn′≤X0+H

w′(n′).

For fixed

over JP := [X0/(gAPP ), (X0 + H)/(gAPP )] ∩

p ∈ Pm′ (y1)4u0−1

(

y1 2gAP

,

y1 gAP

],

which

has

length L(P )/(gAPP )

with

L(P )

:=

max(0, min(X0

+

H,

y1P )

−

max(X0,

1 2

y1P

)).

Note

that

JP

̸= ∅

implies

X0+H gAP P

>

y1 2gAP

and

hence

P

< 3X0/y1,

so

1JP ≠ ∅

≤

3X0 y1P

(covering

also

the

singleton case L(P ) = 0). Apply Lemma 3.3(1) to JP , divide by (2R+1)(4u0)! φ(m′), and cancel

(gAPm′)−1

= mA−P1

= 2R/H.

Using

m′ φ(m′)

ZP (y1)4u0−1 (4u0)!

≤

10√u0 ν(z0; y1, u0)

yields

≤

3 ln N ,

gAP X0 y1H

≤

y1−7/10LN (1/3, 1/5)

≤

y1−0.68,

and

Mprin (2R + 1)(4u0)! φ(m′)

=

(2R

2R + 1)(4u0)! H

∑︂
p∈Pm′ (y1)4u0−1

L(P ) P

+ O(︁e−34(ln ln N)2 ν(z0; y1, u0))︁.

Restoring tuples with some pi

|

m′

adds

at

most

(4u0

−1)

2ω(m′) y1

ZP

(y1 )4u0 −2 (4u0)!

≪

y1−1/2ν(z0; y1, u0),

and

part

(3)

(since

|X0

−

z0|

=

1 2

H

≤

e−29(ln ln N )2 z0)

matches

ν¯(X0, H; y1, u0)

to

ν(z0; y1, u0)

within e−28(ln ln N)2ν(z0; y1, u0). By Lemma 3.1(1), |Mp±rin − Mprin| is bounded by the sum

of w′(n′) over gAPn′ ∈ [X0e−η1δ1 , X0eη1δ1 ] ∪ [(X0 + H)e−η1δ1 , (X0 + H)eη1δ1 ], two intervals

each of length ≤ 6η1H. Applying 1)(4u0)! φ(m′)) by 240√u0 η1 ν(z0;

Lemma 3.3(1) identically y1, u0) + O(y1−0.65ν(z0; y1,

bounds u0)) ≤

|Mp±rin − Mprin|/((2R + e−29(ln ln N)2 ν(z0; y1, u0).

Thus

⃓

⃓

⃓

⃓ ⃓

(2R

+

Mp±rin 1)(4u0)! φ(m′)

−

⃓
⃓ ν(z0; y1, u0)⃓⃓
⃓

≤

1 e−27(ln ln N )2 4

ν(z0; y1, u0).

• Heavy low-conductor characters χ ∈ X1. Let χ ∈ X1 be induced by χ∗ mod r (2 ≤ r ≤ y13/5, r |

m′).

For

fixed

p ∈ Pm′ (y1)4u0−1,

the

inner

sum

∑︁
m1′

∈I ′ ,

gcd(m′1,m′)=1

χ∗

(m1′

)ψ±

(gAP

P

m′1

/X0)

is

supported

on

(a∗, b∗]

:=

(

y1 2gAP

,

y1 gAP

]

∩

[

X0 e−η1 δ1 gAP P

,

X0 (1+δ1 )eη1 δ1 gAP P

],

which

has

length

≤

2H gAP P

and

is

nonempty

only

for

P

≤

4X0 y1

.

Put

A(u)

:=

∑︁
m1′ ∈(a∗,u]∩Z,

gcd(m1′ ,m′)=1

χ∗(m′1)

and

fP (u)

:=

ψ±(gAPP u/X0).

Riemann–Stieltjes

integration

by

parts,

∫︁ b∗
a∗

|fP′

(u)|

du

≤

∫︁ ∞
0

|ψ±′ (v)|

dv

=

2

(Lemma 3.1(1)), and Lemma 3.3(2) bound this inner sum by

3 sup |A(u)|
u∈[a∗,b∗]

≤

9e−35(ln ln N )2 H gAPP

+

6z2ℓ0

√ r

(ln

r)

1P

≤4X0

/y1

.

Because

r

≤

y13/5

and

gAP

≤

y13/10

give

z

2ℓ0

√ r

(ln

r)

gAP X0 y1H

≤

y1−0.37

≪

e−35(ln ln N )2 ,

summing

over

p

and

dividing

by

(2R + 1)(4u0)! φ(m′)

(using

m′ φ(m′)

≤

3 ln N )

yields

|S±(χ)|/((2R +

1)(4u0)! φ(m′)) ≤ e−34(ln ln N)2ν(z0; y1, u0). Summing over all |X1| ≤ (ln N )83 characters

contributes

at

most

1 4

e−27(ln

ln

N

)2

ν

(z0

;

y1

,

u0

).

22

• Remaining nonprincipal characters χ ∈ X2. By Lemma 3.1(2),

S±(χ)

=

1 2π

∫︂
R

ψˆ︂±(it) (X0/gAP)it

C0′ ,m′ (χ, it) C1,m′ (χ, it)3

dt,

where C0′ ,m′ and C1,m′ are th√e Dirichle√t polynomials of c′0,m′ a√nd c1,m′. Using ln X0 ≥ 4u0(ln y1 − κ0) − 2.1, eκ0 = 2, and ( 2 ln 2)−1 < 1.021 (so ( 2 ln 2)−4u0 = eO(Υ(N)) = LN (1/3, o(1))), part (3) gives

y1 |P (y1 )|4u0 −1 X0(4u0)! ν(z0; y1, u0)

≤

20√u0

√ e3( 2 ln 2)−4u0

≤

LN (1/3, 0.005).

√ For |t| > TMel = LN (1/3, 1), we have σTMel ≥ LN (1/3, 0.79) > 2000, so exp(− σTMel/10) ≤

exp(−LN (1/3, 0.39)) ≪ N −100.

Bounding |C0′ ,m′ | ≤

y1 gAP

|P

(y1)|u0−1

and |C1,m′ | ≤ |P(y1)|u0

trivially makes the |t| > TMel tail at most N −50ν(z0; y1, u0).

Now take |t| ≤ TMel and χ ∈ X2 induced by χ∗ mod r (2 ≤ r ≤ QAP, r | m′). If r ≤ y13/5, then χ∗ ∈/ Xheavy(y1) gives |Py1(χ∗, it)| ≤ (ln N )−20|P(y1)|; removing the ≤ 2 ln N primes p | m′

yields |C1,m′(χ, it)| ≤ (2(ln N )−20)u0|P(y1)|u0 ≤ LN (1/3, −0.65)|P(y1)|u0 < θls|P(y1)|u0 (since

u0 ≥

1 30

Υ(N

)).

If r > y13/5, then r ∈/ Fbad(y1, u0) gives |Py1(χ∗, it)| ≤ θl1s/u0|P(y1)| (with

θl−s 1/u0

≤

(ln N )18),

so

removing

p

|

m′

yields

|C1,m′ (χ, it)|

≤

11 10

θls

|P

(y1)|u0

.

To control the remaining two factors of C1,m′ in L2, write

1 φ(m′)

χ

∑︂
mod m′

|C1,m′ (χ,

it)|2

≤

∑︂
n1

c1,m′ (n1)

n2≡n1

∑︂
(mod

m′)

c1,m′ (n2).

Set k := ⌈(ln m′)/ ln(y1/2)⌉ ∈ {1, . . . , u0} (since 2 ≤ m′ ≤ QAP < y1u0/2 and u0 ≥ 10). For

fixed n1 (gcd(n1, m′) = 1) and fixed (pk+1, . . . , pu0) ∈ Pm′(y1)u0−k, the prefix Mk := p1 · · · pk ∈

[1, y1k]

is

restricted

to

one

residue

class

modulo

m′.

This

allows

at

most

y1k m′

+1≤

2y1k m′

integers

(as y1k > (y1/2)k ≥ m′), each with at most k! prime-tuple representations. Hence

n2≡n1

∑︂
(mod

c1,m′ (n2)
m′)

≤

2k! y1k m′

|P

(y1)|u0

−k

≤

2(3u0 ln m′

y1

)u0

|P

(y1)|u0

.

Combining this L2 estimate with |C0′ ,m′(χ, it)|

≤

y1 gAP

|P

(y1)|u0−1

and

∫︁
R

|ψˆ︂±(it)|

dt

≤

130(ln ln N )2 (Lemma 3.1(2)),

and dividing by (2R + 1)(4u0)!

≥

δ1 X0 gAP m′

(4u0

)!,

cancels

(gAPm′)−1 and bounds the |t| ≤ TMel contribution by

50(ln

ln

N

)2

δ1−1θls(3u0

ln

y1

)u0

y1

|P (y1 )|4u0 X0(4u0)!

−1

≤

(︂ LN 1/3,

1 5

−

3 5

)︂ + 0.25 + 0.01 ν(z0; y1, u0)

=

LN (1/3, −0.14) ν(z0; y1, u0)

≤

1 4

e−27(ln

ln

N

)2

ν(z0; y1, u0).

Adding the three estimates for both Σ− and Σ+ proves (4)(a).

Proof of (4)(b). Write each representation z0 +mAPt = gAPN1P ′ (|t| ≤ R) with N1 ((y1/2)u′+1/gAP, y1u′+1/gAP] and P ′ := pu′+1 · · · p4u0−1. Fix (pu′+1, . . . , p4u0−1)

:= m1′ p1 · · · pu′ ∈ ∈ P (y1)4u0−1−u′ .

Solutions

exist

only

if

gcd(P ′, m′)

=

1

and

gAPN1P ′

≤

z0 +

1 2

H

≤

5 4

z0

<

3 2

z0,

which

forces

23

P′

<

3 2

z0(y1

/2)−(u′+1).

Then

N1

lies

in

an

interval

of

length

H gAPP ′

and

in

the

single

residue

class

z0′ (P ′)−1

(mod m′),

leaving

at

most

H gAPm′P ′

+1

=

H mAPP ′

+1

≤

2H mAPP ′

=

4R P′

integers

N1

(since

H mAPP ′

≥

2H (y1 /2)u′ +1 3mAP z0

≥

4).

By

the

proof

of

(1),

each

gAPN1

has

at

most

(u′ + 1)!

representations

as

m1p1 · · · pu′. Summing over (pu′+1, . . . , p4u0−1) and applying part (3) yields

(2R

Σ + 1)(4u0)!

≤

2(u′ + 1)! (4u0)!

ZP (y1)4u0−1−u′

≤

√ 20 u0

(u′

+

1)! (2 ln y1)u′

ν(z0; y1, u0)

≤

√ 20 u0

(u′

+

1)(︁3(u′

+

1)

ln

y1)︁u′

ν(z0;

y1,

u0).

Lemma 3.6 (Lattice-box sampling, skewness excision, and bad-conductor geometry). Let N ≥ N0 have no prime factors ≤ B, and fix g0, g1 ∈ [G, 2G] ∩ Z with gcd(g0, g1) = gcd(g0g1, N ) = 1. Define the global bad-conductor set and exceptional prime set

Sbad :=

⋃︂

Fbad(yk,ℓ, u0),

2≤k≤J, 0≤ℓ≤Lgrid, u0∈N (yk,ℓ,u0) admissible

Qexc := {︁q prime : B < q ≤ Q0, (q | N or ∃f ∈ Sbad, q | f )}︁.

(1) Exceptional set sizes. We have |Sbad| ≤ LN (1/3, 1.48) and |Qexc| ≤ LN (1/3, 1.49). Every

prime q ∈ (B, Q0] \ Qexc satisfies q ∤ 3N and q ∤ f for all f ∈ Sbad.

(2) Non-skewed special-q box count and exact sampler. For any prime q ∈ (B, Q0] and rq ∈

{0, . . . , q − non-skewed

1}, put Λq,rq if λ1(Λq,rq ) ≥

:√=q /{S(ask, ebw).

∈ If

Z2 (q,

:a rq )

≡ is

brq (mod q)} (det non-skewed, then

Λq,rq

=

q).

Call (q, rq)

Eq2 33q

≤

|Λq,rq

∩ Bq|

≤

Eq2 31q

,

#{︁(a, b)

∈

Λq,rq

∩

Bq

:

gcd(a, b)

=

1}︁

=

6 π2

Eq2 32q

(︂ 1

+

)︂ O(︁LN (1/3, −1/2))︁ .

A deterministic algorithm tests non-skewness in O((ln N )3) time and O(ln N ) space. When

(q, rq) is non-skewed, an exact rejection sampler draws from Unif(Λq,rq ∩ Bq) with per-proposal

acceptance

probability

≥

1 825

,

taking

O((ln N )2)

time

and

deterministic

O(ln N )

space

per

proposal.

(3)

Bad-child [1, N ]2 be

rarity in primitive

awriitthhmmeatxic(ap, br)og≥res√siyo1n,s.anLdeltet(yY1f,ourb0)∈be[1,aNdmJ2i+ss2iJb]leb,e

let an

a = (a, integer.

b) ∈ Let

Pbad(a, Yforb; y1) be the set of primes p ∈ (B, y1] such that p ∈ Qexc, or p | b, or p | Yforb, or

(p ∤ b and (p, ab−1 mod p) is skewed). Then for all z0, R, mAP ∈ N with gAP := gcd(z0, mAP) ≤

min(B, y13/10),

|4u0(ln y1

− κ0) − ln z0|

≤

2,

and

H

:=

2mAPR

∈

(0,

1 2

z0],

and

every

u′

∈

{1, . . . , 2u0} satisfying (y1/2)u′ ≥ 6mAP(z0/H),

1 2R + 1

R
∑︂

w˜︁y1,u0 (z0 + mAPt) 1∃p∈Pbad(a,Yforb;y1):p|(z0+mAPt)

t=−R

≤ (︁3(u′ + 1) ln y1)︁u′LN (1/3, −0.93) ν(z0; y1, u0).

(4) Composite bad-conductor avoidance on Λq,rq ∩ Bq. Let q ∈ (B, Q0] \ Qexc be a prime with (q, rq)

non-skewed, let r ∈ {0, . . . , ⌈J/2⌉}, let a0∗, . . . , ar∗−1 ∈ [1, N ]2 be pairwise distinct primitive pairs

with at∗ > 4Eq,

and let y0∗, . . . , yr∗−1 ∈ [1, N 2] be integers.

Put

Ranc

:=

∏︁
0≤t1<t2<r

|b∗t1 at∗2

−

24

a∗t1b∗t2| ∈ [1, N r2], and for primitive a = (a, b) ∈ Bq put ∆t(a) := |bt∗a − at∗b| ≥ 1 and its prime-to-q part ∆′t(a) := ∆t(a)/qvq(∆t(a)) ∈ N. Define Aalg as the set of primitive
a = (a, b) ∈ Λq,rq ∩ Bq satisfying gcd(ag1 − bg0, N ) = 1 and, for every 0 ≤ t < r:

(i) Mwed ∆t(a) ≥ at∗Eq;

(ii)

gcd(∆′t(a), yt∗) ≤ Egcd

and

∏︁
p|gcd(∆t′ (a),Ranc)

p

≤

Egcd;

(iii′)

∏︁
p|∆t′ (a):p2≤H0, vp(∆t′ (a))≥2

pmin(vp(∆t′ (a)), eH0 (p))

≤

K0.

Let Ac0lean be the subset of a ∈ Aalg such that for every 0 ≤ t < r, no prime power pe > H0 dividing any f ∈ Sbad divides ∆′t(a). Call an ordered pair (a1, a2) ∈ (Ac0lean)2 AP-admissible if a1 ̸= a2, |b2a1 − a2b1| ≥ Eq2/Mpair, and

mAP(a1,

a2)

:=

(︄r−1

)︄

3q ∏︂ ∆t(a1)

t=0

·

|b2a1

− q

a2b1|

has no divisor in Sbad. Then there exists a subset Aclean ⊆ A0clean ⊆ Aalg satisfying

|Aclean| ≥ (︁1 − e−34(ln ln N)2 )︁#{(a, b) ∈ Λq,rq ∩ Bq : gcd(a, b) = 1}, |Aalg \ Aclean| ≤ 5LN (1/3, 1.50),

such that every a1 ∈ Aclean has an AP-admissible partner a2 ∈ Aclean, and for each a2 ∈ Aclean:
(a) at most LN (1/3, 1.50) elements a1 ∈ Aclean \ {a2} have mAP(a1, a2) divisible by some f ∈ Sbad;
(b) at most LN (1/3, −0.14)|Aclean| elements a1 ∈ Aclean \ {a2} obey |b2a1 − a2b1| < Eq2/Mpair.

Proof. Proof of (1). By Lemma 2.8(4), there are at most 12(ln N )(ln ln N )ucap ≤ 50(ln N )2
admissible triples (k, ℓ, u0). Each contributes |Fbad(yk,ℓ, u0)| ≤ LN (1/3, 1.46) (Lemma 3.5(2)), and every f ∈ Fbad(yk,ℓ, u0) satisfies f ≤ Q0u0/2 < N , hence ω(f ) ≤ log2 N . Since ω(N ) ≤ log2 N and B > 3, part (1) follows.

Proof of (2). Apply Proposition 2.3(1) to the basis (q, 0), (rq, 1) of Λq,rq to obtain a reduced basis

(v1, v2) in deterministic O((ln N )3) time and O(ln N )

∥v1∥22Ss2kew

≥

q.

When

(q, rq)

is

non-skewed,

∥v2∥2

≤

√2 3

qs/p∥avc1e∥,2a≤nd√2t3e√stq

non-skewness Sskew ≤ EqLN

by checking (1/3, −1.49).

The fundamental parallelepiped P := {θ1v1 + θ2v2 : θi ∈ [−1/2, 1/2)} has area q and diameter

≤ 2∥v2∥2 ≤ 2EqLN (1/3, −1.49) =: ρ0. Comparing the disjoint tiles x + P (x ∈ Λq,rq ∩ Bq) against

the

outer

and

inner

ρ0-neighborhoods

of

[

3 4

Eq

,

Eq ]

×

[

1 8

Eq ,

1 4

Eq

]

(area

1 32

Eq2

)

gives

|Λq,rq

∩ Bq|

=

Eq2 32q

(1

+

O(LN

(1/3,

−1.49)))

∈

[

Eq2 33q

,

Eq2 31q

].

Since Eq < q (Lemma 2.8(3)), every e ∈ [1, Eq] satisfies gcd(e, q) = 1, so Möbius inversion

expresses

the

primitive

count

as

∑︁Eq
e=1

µ(e)|Λq,rq

∩ (e−1Bq)|.

Put

E1

:=

⌊LN (1/3, 1/2)⌋.

Summing

1 ≤ e ≤ E1

by

area

comparison

yields

Eq2 32q

(

6 π2

+

O(E1−1))

+

O(

Eqρ0 ln q

E1

).

For

E1

< e ≤ Eq,

every

(a′, b′) = x1v1 + x2v2 ∈ Λq,rq ∩ (e−1Bq) obeys |xi| ≤ 2Eq/(e∥vi∥2) by Proposition 2.3(1), contributing

at

most

∑︁
e>E1

36Eq2 qe2

+

∑︁
e≤Eq

4Eq e∥v1∥2

≪

Eq2 q

LN

(1/3,

−1/2).

Finally,

putting

Ki

:=

⌊2Eq /∥vi ∥2 ⌋

≥

1,

every point of Λq,rq ∩ Bq

has |xi| ≤ Ki, and ∏︁i2=1(2Ki + 1) ≤

25Eq2 q

≤ 825|Λq,rq ∩ Bq|.

Drawing

(x1, x2) ∼ Unif([−K1, K1] × [−K2, K2]) and accepting iff x1v1 + x2v2 ∈ Bq yields the exact rejection

sampler.

Proof of (3). Abbreviate Pbad := Pbad(a, Yforb; y1). If and (p, ab−1 mod p) skewed, then some (u, v) ∈ Z2 \ {(0,

p

∈

(

1 2

P1,

P1]

(B

0)} with ∥(u, v)∥2

≤ <

√P1 ≤ y1) P1/Sskew

has√p ∤ b < y1 ≤

25

max(a, b) satisfies p | (ub−va). Because gcd(a, b) = 1, we have ub−va ≠ 0, and |ub−va| ≤ 2N 3/2 has

at most 2 log2 N prime divisors. Counting (u, v) up to sign produces at most 8(log2 N )P1Ss−k2ew skewed

primes

in

(

1 2

P1,

P1

].

Adding |Qexc| ≤ LN (1/3, 1.49) (note LN (1/3, 1.49)/B ≤ LN (1/3, −16.5)),

ω(b)

≤

log2 N ,

and

ω(Yforb)

≤

(J 2 + 2J ) log2 N

≤

4(ln N )(ln ln N )2

gives

|Pbad

∩

(

1 2

P1,

P1]|

≤

P1LN (1/3, −0.95) for all P1 ∈ [B, y1].

Dyadic

summation

over

(B, y1]

yields

∑︁
p∈Pbad

p−1

≤

2(log2 y1 + 1)LN (1/3, −0.95) ≤ LN (1/3, −0.94).

Now set m′ := mAP/gAP and z0′ := z0/gAP (gcd(z0′ , m′) = 1). Suppose |t| ≤ R, n := z0 + mAPt =

m1p1 · · · p4u0−1, and some p ∈ Pbad divides n.

Then

gAP

|

m1

(since

gAP

≤

y13/10

<

1 2

y1;

set

m′1 := m1/gAP), p ∤ gAP (as p > B ≥ gAP), and p ∤ m′ (as p | (n/gAP) and gcd(n/gAP, m′) = 1).

Either (A) p = pi for some 1 ≤ i ≤ 4u0 − 1, or (B) p | m1′ :

• Case (A). Multiplying by 4u0 − 1 to place p = p4u0−1 (note 4u0 − 1 − u′ ≥ 2u0 − 1 ≥

19) and repeating the proof of Lemma 3.5(4)(b) with N1 = m1′ p1 · · · pu′ for each fixed

(pu′+1, . . . , p4u0−2) ∈ P(y1)4u0−2−u′ and p4u0−1 ∈ Pbad ∩ P(y1) contributes at most (4u0 −

1)

2(u′+1)! (4u0)!

ZP (y1)4u0−2−u′

∑︁
p∈Pbad

p−1

to

1 (2R+1)(4u0)!

∑︁tR=−R.

• Case (B). Put m′1′ := m′1/p, N1′′ := m′1′p1 · · · pu′ , and P ′ := pu′+1 · · · p4u0−1, so n = gAPpN1′′P ′

with gAPpN1′′ = m1p1 · · · pu′ > (y1/2)u′+1. Fix p ∈ Pbad and (pu′+1, . . . , p4u0−1) with

gcd(P ′, m′)

=

1

and

P′

<

3 2

z0

(y1/2)−(u′

+1)

.

Since

p

∤

m′

and

H mAPpP ′

≥

H (y1 /2)u′ 3mAP z0

·

y1 p

≥

2,

N1′′

lies in

an

interval

of length

H gAPpP ′

and

in

the

single residue class

z0′ (pP ′)−1

(mod

m′),

leaving

at

most

H mAPpP ′

+1

≤

3R pP ′

choices

of

N1′′,

each

giving

at

most

(u′ + 1)!

representations

of

gAPpN1′′

=

m1p1 · · · pu′ .

Summing

contributes

at

most

2(u′+1)! (4u0)!

ZP (y1)4u0−1−u′

∑︁
p∈Pbad

p−1.

Adding Cases (A) and (B) and applying Lemma 3.5(3), (u′ + 1)! 2u′ ≤ (3(u′ + 1))u′, and

80u30/2(2 ln y1) ≪ LN (1/3, 0.01) proves (3).

Proof of (4): sublattice bound and pruning to A0clean. Because a0∗, . . . , ar∗−1 ∈ [1, N ]2 are pairwise

distinct and primitive, each |bt∗1at∗2 − at∗1bt∗2| lies in [1, 2N 2], giving Ranc ∈ [1, N r2]. Also a ≤ Eq < a∗t

forces

∆t(a)

≥

1.

Put

A0

:=

{(a, b)

∈

Λq,rq

∩ Bq

:

gcd(a, b)

=

1};

by

(2),

|A0|

≥

Eq2 60q

≥

LN (1/3, 3.99).

Take any m ∈ N with gcd(m, q) = 1 and any (u, v) ∈ Z2 satisfying gcd(u, v, p) = 1 for every

p | m, and let (w1, w2) be a reduced basis of Λ′ := {(a, b) ∈ Λq,rq : ua ≡ vb (mod m)} (det Λ′ = qm).

Every (a, b) = z1w1 +z2w2 ∈ Λ′ ∩A0 obeys gcd(z1, z2) = 1 and |zi| ≤ 2Eq/∥wi∥2 (Proposition 2.3(1)).

Since Bq ⊂ (0, ∞)2 contains at most one of ±(z1w1 + z2w2), z2 = 0 leaves at most one of ±w1,

while z2 ̸= 0 restricts to 1 ≤ z2 ≤ ⌊2Eq/∥w2∥2⌋ (requiring ⌊2Eq/∥w1∥2⌋ ≥ ⌊2Eq/∥w2∥2⌋ ≥ 1),

contributing

at

most

(2⌊2Eq /∥w1 ∥2 ⌋ + 1)⌊2Eq /∥w2 ∥2 ⌋

≤

12Eq2 ∥w1∥2∥w2∥2

≤

12Eq2 qm

<

20Eq2 qm

points.

Moreover,

if m > Eq2/q (in particular m > H0), any two points (a, b), (a′, b′) ∈ Λ′ ∩ A0 obey qm | (ab′ − a′b)

with

|ab′

− a′b|

<

1 4

Eq2

<

qm,

forcing

(a, b)

=

(a′, b′).

Thus

|Λ′

∩

A0|

≤

20Eq2 qm

+

1

(∀m ≥ 1),

and

|Λ′ ∩ A0| ≤ 1 (∀m > Eq2/q).

(3.2)

We now bound |A0 \ A0clean| using (3.2):

• Coprimality to N : Each prime p | N obeys p > B > H0 and p ̸= q, deleting at most

ω(N ) ≤ log2 N points with gcd(ag1 − bg0, N ) > 1.

•

Condition

(i):

If

at∗/b∗t

≥

9,

then

a∗t b − bt∗a

≥

at∗(

1 8

−

1 9

)Eq

>

at∗ Eq /Mwed

on

all

of

Bq .

If

at∗/bt∗

<

9,

then

Mwed∆t(a)

<

a∗t Eq

confines

(a, b)

∈

Bq

(b

∈

[

1 8

Eq

,

1 4

Eq

])

to

|a − (at∗/b∗t )b|

<

9Eq /Mwed ,

whose

ρ0-neighborhood

has

area

≤

, 3Eq2
Mwed

deleting

at

most

3rEq2 qMwed

≤

e−44(ln ln N)2 |A0|

points.

26

• Difference Aalg \ A0clean: Each prime p dividing some f ∈ Sbad satisfies p ̸= q (as q ∈/ Qexc) and peH0(p)+1 > H0 > Eq2/q, deleting at most 1 point per (t, p) and giving |Aalg \ Ac0lean| ≤
r(log2 N )|Sbad| ≤ LN (1/3, 1.50).

• Condition (iii′): If the product for t exceeds K0, its shortest prime-power prefix exceeding
K0 is a powerful integer s ∈ (K0, K0H0] (since p2 ≤ H0 =⇒ eH0(p) ≥ 2) dividing ∆t′ (a), with all prime factors ≤ H01/2 < B < q (so gcd(s, q) = 1). Every powerful integer has the form u2v3, so #{s ≤ X : s powerful} ≤ ζ(3/2)X1/2 ≤ 3X1/2, and Abel summation gives

∑︁
s>K0

powerful s−1

≤

6K0−1/2.

By

(3.2),

at

most

r(

120Eq2 qK01/2

+

3(K0H0)1/2)

≤

e−78(ln ln N)2 |A0|

points fail (iii′) (as (K0H0)1/2 ≤ LN (1/3, 2.11) ≪ |A0|).

• Condition (ii): Fix 0 ≤ t < r and Y ∈ {yt∗, Ranc} (ω(Y ) ≤ (ln ln N )2 log2 N ≤ (ln N )2).

Removing all a ∈ A0 with some p | Y , p > K0 (p ̸= q) dividing ∆t′ (a) deletes at most

ω(Y

)(

20Eq2 qK0

+

1)

≤

e−150(ln ln N)2 |A0|

points;

removing

those

with

peH0 (p)+1

|

∆t′ (a)

for

some

p ≤ K0 deletes at most K0 ≪ e−150(ln ln N)2|A0| points. On all remaining points obeying (iii′),

the powerful

part

of

gcd(∆′t(a), Y ) is

at most K0

≤

exp(

1 4

(ln

N

)1/4

).

Put PY

:=

{p : p

|

Y,

p≤

K0}

(all

<

B

<

q),

S(a)

:=

∑︁
p∈PY

(ln

p)1p|∆t(a),

and

m

:=

⌈200 ln ln N ⌉

(so

K0m

≪

|A0|).

Grouping tuples (p1, . . . , pm) ∈ PYm by their set Q ⊆ PY of k := |Q| ∈ {1, . . . , m} distinct

primes

(at

most

km

tuples

per

Q,

each

imposing

sQ

:=

∏︁
p∈Q

p

|

∆t(a)

with

gcd(sQ, q)

=

1,

which holds for at most

1201 sQ

|A0|

points

of

A0

by (3.2)) and noting AY

:=

∑︁
p∈PY

ln p p

≤

∑︁
p≤(ln N )3

ln p p

+

ω(Y

)

3 ln ln N (ln N )3

≤ 7 ln ln N

< ln K0,

we

obtain

1 |A0|

∑︂
a∈A0

S(a)m

≤

1201

m
∑︂(ln
k=1

K0 )m−k km

AkY k!

≤ 1201(m ln K0)meAY / ln K0 ≤ 3603(m ln K0)m.

Since

m ln K0

≤

4

·

104(ln ln N )3

≤

1 2

(ln

N

)1/4

(ln

N

)−1/5,

Markov’s

inequality

bounds

#{a

∈

A0

:

S(a)

>

1 2

(ln

N

)1/4}

by

3603(ln N )−m/5|A0|

≤

e−39(ln ln N)2 |A0|,

and

S(a)

≤

1 2

(ln

N

)1/4

implies (ii).

Summing these five bounds yields |A0 \ A0clean| ≤ e−35(ln ln N)2 |A0|.

Proof of (4): AP-admissible partners and final pruning. Fix a2 ∈ A0clean and put V := {a0∗, . . . , ar∗−1, a2} (V := r + 1 ≤ ln ln N ). The wedge |b2a1 − a2b1| < Eq2/Mpair restricts

(a1, b1)

∈

Bq

to

|a1 − (a2/b2)b1|

<

8Eq /Mpair ,

hitting

at

most

9Eq2 qMpair

≤

1 2

LN

(1/3,

−0.14)|Ac0lean|

points (and symmetrically when a1 is fixed).

Now suppose some f ∈ Sbad divides mAP(a1, a2) for a1 ∈ A0clean \ {a2}. Since q ∈/ Qexc,

the

integer

f ′′

:=

f / gcd(f, 3)

≥

1 3

(B

0.99

)3/5

≥

LN (1/3, 10.6)

satisfies

gcd(f ′′, q)

=

1

and

divides

(︁∏︁r−1
t=0

∆t′

(a1))︁

·

(|b2a1

−

a2b1|/q).

Define

f♭

:=

∏︁
pα∥f ′′

p⌈α/V

⌉.

For each prime power pα ∥ f ′′,

pigeonhole picks some v ∈ V with p⌈α/V ⌉ | |bva1 − avb1|.

• If f ♭ > H0, then either some pβ ∥ f ♭ exceeds H0 > Eq2/q (hitting at most V points a1 ∈ A0 by (3.2)), or a prime-power prefix f0♭ | f ♭ lies in (H0, H02]. In the latter case, ω(f0♭) ≤ 26 Υ(N ), so there are at most V ω(f0♭) = LN (1/3, o(1)) maps {p | f0♭} → V. By the Chinese remainder theorem, each map imposes one congruence modulo f0♭ > H0 > Eq2/q coprime to q, hitting at most 1 point a1 ∈ A0 by (3.2). Summing over |Sbad| ≤ LN (1/3, 1.48) yields at most LN (1/3, 1.50) elements a1.
• We claim f ♭ ≤ H0 is impossible on A0clean. For each prime p | f ′′ and 0 ≤ t < r, put γt(p) := vp(gcd(f ′′, ∆t′ (a1))), and define the unit-exponent index set S1(p) := {0 ≤ t < r : γt(p) = 1}.

27

By definition of A0clean, we have pγt(p) ≤ H0 for all p and t. Partition the prime-power factors

of

∏︁r−1
t=0

gcd(f ′′,

∆′t(a1))

into

three

disjoint

classes:

(a) factors with γt(p) ≥ 2: here p2 ≤ H0, so by condition (iii′) they multiply to at most K0 for each t, hence ≤ K0r in total;

(b) factors with γt(p) = 1 and |S1(p)| ≥ 2: choosing two distinct indices t1 < t2 in S1(p) gives p | ∆t′1 (a1) and p | ∆t′2 (a1), which with gcd(a1, b1) = 1 forces p | (b∗t1 at∗2 − a∗t1 b∗t2 ) | Ranc; hence by condition (ii) these primes multiply to at most Egcd for each t, giving ≤ Egrcd in total;

(c) factors with γt(p) = 1 and |S1(p)| = 1: each such prime p | f ′′ occurs at a unique index t and contributes p1 | f ♭, so their product divides f ♭.

Together with |b2a1 − a2b1|/q ≤ LN (1/3, 4.01), this gives

f ′′

≤

(︄r−1 ∏︂ gcd(︁f ′′,
t=0

)︄ ∆′t(a1))︁

·

|b2a1

− q

a2b1|

≤ f ♭ K0r Egrcd LN (1/3, 4.01) ≤ LN (1/3, 8.25) < LN (1/3, 10.6) ≤ f ′′,

a contradiction.

Finally, summing (a) over all a2 ∈ A0clean shows that at most |Ac0lean|LN (1/3, 1.50) ordered

pairs (a1, a2) with a1 ≠ a2 have mAP(a1, a2) divisible by some f ∈ Sbad. Define Aclean as the

set

of

a1

∈

Ac0lean

for

which

at

most

1 4

|Ac0lean|

choices

of

a2

∈

Ac0lean \ {a1}

fail

this

condition.

Markov’s inequality yields |Ac0lean \ Aclean| ≤ 4LN (1/3, 1.50), so |Aalg \ Aclean| ≤ 5LN (1/3, 1.50) and

|Aclean|

≥

(1 − e−34(ln ln N)2 )|A0|.

Every

a1

∈

Aclean

therefore

has

at

least

|Ac0lean| − 1 −

1 4

|A0clean

|

−

LN (1/3, −0.14)|A0clean|

−

4LN (1/3, 1.50)

>

1 2

|Aclean|

≥

1

AP-admissible

partners

inside

Aclean.

4 Discrete Laplace Polynomial Coupling, Concentration, and Path Telescoping

This section builds the randomized two-field polynomial ensemble and proves that a single random pair (f1, f2) supports full prime-ideal descent across the geometric ladder Y0 > Y1 > · · · > YJ = B. We first define the mod-3-pinned discrete Laplace law and establish its exact layer-cake LLL sampler, mod-N evaluation decoupling, and multiplicative shift invariance (Lemma 4.2). We next prove Level-0 rational smoothing (Lemma 4.3) and local second-moment concentration at every descent depth (Lemma 4.4). Finally, we specify the bounded-budget subroutine DescentTree (Definition 4.5) and propagate local concentration globally by smoothness-cancelling backward path telescoping (Lemma 4.6).

Definition 4.1 (Mod-3-pinned mod-N polynomial lattice and discrete Laplace law). Let N ≥ N0

have no prime factors ≤ B. Fix g0, g1 ∈ [G, 2G] ∩ Z with gcd(g0, g1) = gcd(g0g1, 3N ) = 1, and fix a

monic

irreducible

polynomial

h0 (X )

=

Xd

+

∑︁d−1
i=0

h¯ i X i

∈

F3 [X ]

(h¯ i

∈

{0,

1, 2},

h¯ d

:=

1).

(1) Set c¯ := (h¯0, . . . , h¯d−1, M + 3W + 1) ∈ Zd+1. For c˜ = (c˜0, . . . , c˜d) ∈ Zd+1, set c(c˜) := c¯ + 3c˜

and

define

the

homogeneous

degree-d

binary

form

fc˜(X,

Y

)

:=

∑︁d
i=0

ci(c˜) XiY

d−i

∈

Z[X, Y

].

(2) Let mN ∈ {0, . . . , N − 1} satisfy g1mN ≡ g0 (mod N ), and let rN ∈ {0, . . . , N − 1} satisfy 3g1drN ≡ −f0(g0, g1) (mod N ) (well-defined since gcd(3g1, N ) = 1). Define

{︃

d

}︃

L˜︁N := c˜ ∈ Zd+1 : ∑︂ c˜imiN ≡ rN (mod N ) ,

i=0

B˜︁ := (Z ∩ [−W, W ])d+1,

28

B˜︁core

:=

{︂ c˜ ∈

B˜︁

:

∥c˜∥1

≤

1 }︂ 4W ,

B˜︁mid

:=

{︂ c˜

∈

B˜︁

:

∥c˜∥1

≤

1 }︂ 2W .

(3) Put αLap := Λ0/W > 0 and GLap(c˜) := exp(−αLap∥c˜∥1) 1c˜∈B˜︁. For any nonempty sub-

set

U

⊆

B˜︁,

set

Z0(U )

:=

∑︁
c˜∈U

GLap(c˜)

and

let

P0(·

|

U)

denote

the

probability

measure

Z0(U )−1GLap(c˜) 1c˜∈U . Write P0 := P0(· | B˜︁) and PLap := P0(· | L˜︁N ∩ B˜︁).

Lemma 4.2 (Exact layer-cake sampler, mod-N fiber decoupling, and Laplace sub-averaging).

Assume the notation and hypotheses of Definition 4.1 (N ≥ N0).

(1) Algebraic and Archimedean properties. Every c˜ ∈ L˜︁N ∩ B˜︁ satisfies fc˜(g0, g1) ≡ 0 (mod N ),

fc˜(X, Y )

≡

Xd

+

∑︁d−1
i=0

h¯ i X i Y

d−i

(mod

3),

fc˜

is

irreducible

over

Q,

3

∤

fc˜(a, b)

for

every

primitive pair (a, b) ∈ Z2, cd(c˜) ∈ [M + 1, M (1 + 2Kξ−1)] with cd(c˜) ≡ 1 (mod 3), and for

every q ∈ (B, Q0] and (a, b) ∈ Bq,

M ad(︁1 − Kξ−1)︁ ≤ fc˜(a, b) ≤ M ad(︁1 + 2Kξ−1)︁.

(2) Polynomial-time sampler and global tails. There is a uniform zero-error Las Vegas Turing
machine outputting c˜ ∈ L˜︁N ∩ B˜︁ with law Palg obeying dTV(Palg, PLap) ≤ LN (2/3, −1/2) in expected time and deterministic space (ln N )O(1). Capping its inner LLL-box rejection loop at ⌈10(Lˆ︁1 + 1)2⌉ proposals (and each coordinate uniform draw at ⌈10(Lˆ︁1 + 1)2⌉ attempts) runs in deterministic (ln N )O(1) time and fails with probability ≤ e−5(ln N)2. Moreover,

P0(︁B˜︁ \ B˜︁core)︁ ≤ LN (1/3, −5/2), PLap(︁B˜︁ \ B˜︁core)︁ ≤ LN (1/3, −5/2),

(︂ PLap ∥c˜∥∞

>

5 )︂ 8W

≤

LN (1/3, −5).

(3) Fiber tail, mod-N decoupling, and expectation transfer. Let 0 ≤ R ≤ ⌈J/2⌉ + 3, and let v1, . . . , vR ∈ Z2 be pairwise non-collinear primitive pairs satisfying vs,1 ≥ 3vs,2 ≥ 3, ∏︁Rs=1(2vs,1) ≤ LN (2/3, 0.80), and gcd(vs,1g1 − vs,2g0, N ) = 1 (1 ≤ s ≤ R). Put E(c˜) := (fc˜(v1), . . . , fc˜(vR)) ∈ ZR. For w ∈ ZR, define Fw := {c˜ ∈ B˜︁ : E(c˜) = w} (Fw := B˜︁ when
R = 0), optionally intersected with {fc˜(rq, 1) ≡ 0 (mod q)} for a prime q ∈ (B, Q0] (q ∤ 3N )
and rq ∈ {0, . . . , q − 1}.

(a) If Fw ∩ B˜︁core ≠ ∅, then Z0(Fw \ B˜︁mid)/Z0(Fw) ≤ LN (1/3, −5) (and hence Z0({c˜ ∈ Fw :

∥c˜∥∞

>

5 8

W

})/Z0(Fw

)

≤

LN (1/3, −5)).

(b)

If

Fw

∩ B˜︁mid

≠

∅,

then

⃓⃓Z0(Fw

∩ L˜︁N ) −

1 N

Z0(Fw)⃓⃓

≤

LN (1/3, −5)

Z0

(Fw N

)

.

(c) If 0 ≤ r ≤ R and U := {c˜ ∈ B˜︁ : fc˜(vs) = ws (∀s ≤ r)} (optionally intersected with

{fc˜(rq, 1) ≡ 0 (mod q)}) satisfies U ∩ B˜︁core ≠ ∅, then every E-measurable function

Ψ : U → [0, 1] obeys

⃓

⃓

⃓⃓EPLap (·|U ∩L˜︁N

)[Ψ]

−

EP0

(·|U

)

[Ψ]⃓ ⃓

≤

2LN

(1/3,

−5)

EP0 (·|U ) [Ψ]

+

5LN

(1/3,

−5).

(4) Multiplicative Laplace sub-averaging. Let U = (c˜∗ + L) ∩ B˜︁ be a slice by a subgroup L ⊆ Zd+1

satisfying

Z0({c˜ ∈

U

:

∥c˜∥∞

>

5 8

W

})

≤

εtail Z0(U ).

Let

δ

be

a

random

vector

supported

on

L ∩ [−∆, ∆]d+1

with 1 ≤ ∆ ≤

1 8

W

and εlip := (d + 1)Λ0∆/W

≤

1 2

.

Then every function

Φ : Zd+1 → [0, 1] obeys

e−εlip Ec˜∼P0(·|U)[Φ(c˜)] − εtail ≤ Ec˜∼P0(·|U), δ[Φ(c˜ + δ)] ≤ eεlip Ec˜∼P0(·|U)[Φ(c˜)] + εtail.

Proof. Proof of (1). Because 3 | M , we have ci(c˜) ≡ h¯i (mod 3), fc˜(g0, g1) = f0(g0, g1) +

3

∑︁d
i=0

c˜ig0i g1d−i

≡

f0(g0, g1) + 3g1drN

≡

0

(mod

N ),

cd(c˜)

∈

[M

+ 1,

M

+ 6W

+ 1]

⊆

[M

+ 1,

M (1 +

29

2Kξ−1)]

(since

6W

≤

M/Kξ

and

1

<

M /Kξ ),

and

|ci(c˜)|

≤

3W

+2

≤

3 5

M

Kξ−1

for

0

≤

i

<

d.

Since

cd(c˜) ≡ 1 (mod 3) and fc˜(X, 1) mod 3 = h0(X) is irreducible of degree d ≥ 3 in F3[X], Gauss’s

lemma implies that fc˜(X, 1) is irreducible over Q. Also h¯0 ≠ 0, so h0 has no root in F3, and 3 | b

forces

fc˜(a, b)

≡

ad

≢

0

(mod

3)

for

primitive

(a, b);

hence

3

∤

fc˜(a, b).

On

Bq ,

0

<

b/a

≤

1 3

gives

∑︁d−1
i=0

aibd−i

<

1 2

ad,

so

|

∑︁d−1
i=0

ci(c˜)aibd−i|

≤

3 10

M

adKξ−1,

yielding

the

stated

Archimedean

bounds.

Proof of (2). Compute ζˆ ∈ 2−P Z ∩ (0, 1) with P := ⌈8lˆn︁ (M )⌉ and |ζˆ − e−αLap| ≤ 2−P ≤ W −5

(as 8 ln 2 > 5.54 > 5, truncating ∑︁Pi=0(−αLap)i/i! in precision 2P ). Define πˆ(R) := ζˆR − ζˆR+1

(Wcut

≤ R < W ),

πˆ(W ) := ζˆW ,

Zˆ1

:=

∑︁W
R=Wcut

(2R

+

1)πˆ(R),

and

qˆ(R) := Zˆ1−1(2R + 1)πˆ(R).

By

telescoping,

Sˆ(a)

:=

W
∑︂ (2R
R=a

+

1)πˆ(R)

=

(2a

+

1)ζˆa

+

2(ζˆa+1 1

− −

ζˆW +1) ζˆ

(Wcut ≤ a ≤ W ).

Define nonincreasing S˜(a) ∈ 2−4P Z by S˜(Wcut) := 1, S˜(W + 1) := 0, and rounding Sˆ(a)/Zˆ1 (evaluated to error 2−5P ) to the nearest multiple of 2−4P for Wcut < a ≤ W . Draw U ∈ 2−4P Z ∩ [0, 1) from 4P fair bits and locate Ri ∈ {Wcut, . . . , W } with S˜(Ri + 1) ≤ U < S˜(Ri) by binary search in ⌈log2 W ⌉ steps (time (ln N )O(1), space O(P )). Since ζˆW = (1 + O(W −4))e−Λ0 ≥ LN (1/3, −32.1) ≫ 2−P , every R ∈ {Wcut, . . . , W } satisfies qˆ(R) ≥ W −2e−2Λ0 ≫ 21−4P W 2, so q˜(R) := S˜(R) − S˜(R + 1) = (1 + O(W −2))qˆ(R) pointwise.

Given independent R0, . . . , Rd ∼ q˜, set BR := ∏︁id=0[−Ri, Ri]. To draw exactly from Unif(L˜︁N ∩ BR), apply deterministic (3/4)-LLL reduction (Section 2.1) to the standard basis (N, 0, . . . , 0) and (−mNi mod N, 0, . . . , 1, . . . , 0) (1 ≤ i ≤ d) of Λd+1 to obtain a (3/4)-LLL-reduced basis matrix Blat = [b1, . . . , bd+1] ∈ Z(d+1)×(d+1) with det Blat = ±N , and compute Aadj := N Bl−at1 ∈ Z(d+1)×(d+1) by exact Gaussian elimination in deterministic (ln N )O(1) time and O(d3 ln N ) space.

By Proposition 2.2(1) (since g1d ≥ Gd > N/2), supz∈Pd+1 ∥z∥∞ ≤ ηd+1 := ⌈(d + 1)2(d+2)/2G⌉. Set c˜0 := (rN , 0, . . . , 0) ∈ L˜︁N and BR+ := ∏︁di=0[−(Ri + ηd+1), Ri + ηd+1]. Draw x ∼ Unif(Zd+1 ∩ BR+ ), compute y := Aadj(x − c˜0), kj := ⌊(2yj + N )/(2N )⌋ (so θj := yj/N − kj ∈ [−1/2, 1/2)), and

c˜ := c˜0 + Blatk ∈ L˜︁N (the unique point of L˜︁N with x ∈ c˜ + Pd+1), accepting iff c˜ ∈ BR. Every c˜ ∈ L˜︁N ∩ BR satisfies c˜ + Pd+1 ⊆ BR+ and |(c˜ + Pd+1) ∩ Zd+1| = [Zd+1 : Λd+1] = N ,

so accepted samples follow Unif(L˜︁N ∩ BR) exactly. By Proposition 2.2(2) and Lemma 2.8(2),

|L˜︁N

∩

BR|

=

1 N

∏︁di=0(2Ri

+

1)(1

+

O(LN (2/3, −3.8))),

and

each

proposal

accepts

with

probability

1 − O(LN (2/3, −3.8))

>

3 4

(giving

capped

timeout

probability

≤

(1/4)10(ln N)2 + 11(ln N )2(d +

1)2−10(ln N)2 ≤ e−5(ln N)2 ).

For

every

c˜

∈

L˜︁N

∩

B˜︁,

telescoping

∑︁W
R=m

πˆ(R)

=

ζˆm

and

using

(d

+

1)αLapWcut ≤ LN (2/3, −0.98) gives Palg(c˜) = N Zˆ1−(d+1)(1 + O(LN (2/3, −0.98)))GLap(c˜), whence

dTV(Palg, PLap) ≤ LN (2/3, −1/2).

For

the

global

tails,

under

P0

each

coordinate

obeys

E[e

1 2

αLap |c˜i

|]

≤

1+4/αLap 2(1−e−Λ0 )/αLap−1

<

2.1.

Markov’s inequality yields P0(∥c˜∥1 > 0.24W ) ≤ e−0.12Λ0(2.1)d+1 ≤ LN (1/3, −3.5) < LN (1/3, −5/2)

and

P0(∥c˜∥∞

>

1 2

W

)

≤

2(d

+

1)e−

1 2

Λ0

≤

LN (1/3, −15).

Comparing each c˜ ∈ L˜︁N ∩ B˜︁ against

the N integer points of c˜ + Pd+1 (on which (d + 1)ηd+1 ≪ 0.01W and GLap varies by 1 + o(1)

when

∥c˜∥∞

≤

W

− ηd+1,

while

{∥c˜∥∞

>

W

− ηd+1}

contributes

at

most

(2W

+3ηd+1 N

)d+1

e−Λ0

+o(1)

≤

LN

(1/3,

−31)

Z0(B˜︁)
N

since

Z0(B˜︁)

≥

(W/Λ0)d+1) gives

Z0(L˜︁N ∩ B˜︁)

=

1+o(1) N

Z0(B˜︁),

PLap(∥c˜∥1

>

1 4

W

)

≤

(1

+

o(1))P0(∥c˜∥1

>

0.24W )

+

LN (1/3, −30)

≤

LN (1/3, −5/2),

and

PLap(∥c˜∥∞

>

5 8

W

)

≤

(1

+

o(1))P0(∥c˜∥∞

>

1 2

W

)

+

LN (1/3, −30)

≤

LN (1/3,

−5).

Proof of (3). Put n := d + 1 − R ≥ d − J − 3. Because v1, . . . , vR are pairwise non-collinear primitive pairs, PV (X, Y ) := ∏︁Rs=1(vs,2X − vs,1Y ) (PV := 1 if R = 0) factors into pairwise coprime

30

primitive irreducibles in the UFD Z[X, Y ].

Hence

{h

∈

Zd+1

:

∑︁d
i=0

hi vsi ,1

vsd,−2 i

=

0

∀s

≤

R}

is the image of Zn under the linear isomorphism TV sending u ∈ Zn to the coefficient vector

of

PV

(X,

Y

)

∑︁n−1
j=0

uj

X

j

Y

n−1−j

.

Since 0 < vs,2 ≤

1 3

vs,1

,

we

have

∥TV (u)∥∞

≤

∥u∥∞

∏︁sR=1(

4 3

vs,1).

Conversely, if A(X, Y ) = (vs,2X−vs,1Y )Q(X, Y ), the recursion Qj = −vs−,11(Aj−vs,2Qj−1) (Q−1 := 0)

gives

|Qj |

≤

3 2vs,1

∥A∥∞

by

induction

on

j;

iterating

gives

∥u∥∞

≤

∥TV (u)∥∞

∏︁R
s=1

3 2vs,1

.

Set

Uin

:=

⌊W/(16(d

+

1)

∏︁R
s=1

(

4 3

vs,1

))⌋

≥

LN (2/3, 7)

and

Uout

:=

⌊2W

∏︁R
s=1

3 2vs,1

⌋.

Notice

that

∏︁R
s=1

vs,1

cancels

in

the

ratio

Uout/Uin

≤

34(d + 1)2R,

giving

n ln(36(d + 1)2R)

≤

0.45 Λ1/3(N ).

Define

Lq

:=

{u

∈

Zn

:

∑︁n−1
j=0

uj

rqj

≡

0

(mod

q1)},

where

q1

:=

q

if

the

mod-q

condition

is

imposed

and PV (rq, 1) ≢ 0 (mod q), and q1 := 1 otherwise (if PV (rq, 1) ≡ 0 (mod q), the mod-q congruence

holds on all of Fw).

For

(a),

pick

c˜∗

∈

Fw∩B˜︁core.

Every

u

∈

Lq∩[−Uin, Uin]n

obeys

∥c˜∗+TV (u)∥1

≤

1 4

W

+

1 16

W

=

5 16

W

.

Fixing

u1, . . . , un−1

and

varying

u0

(since

Uin

≫

q1)

yields

Z0(Fw)

≥

1−o(1) q1

(2Uin

+

1)ne−

5 16

Λ0

.

Meanwhile,

|Fw|

≤

|Lq

∩ [−Uout, Uout]n|

≤

1+o(1) q1

(2Uout

+

1)n,

and

GLap

≤

e−

1 2

Λ0

outside

B˜︁mid.

Cancelling

q1−1

and

using

3 16

Λ0

≥ 6 Λ1/3(N )

gives

Z0(Fw \ B˜︁mid) Z0(Fw)

≤

(︁36(d

+

1)2R

)︁n

e−

3 16

Λ0

≤

LN (1/3, −5.5)

<

LN (1/3, −5).

For (b), choose c˜∗ ∈ Fw ∩ B˜︁mid. Then we have the lower bound

Z0(Fw)

≥

1

− o(1) q1

(2Uin

+

1)n

e−

9 16

Λ0

.

Since gcd(3PV (g0, g1), N ) = gcd(q1, N ) = 1, put Λn,q := Λn ∩ Lq, which satisfies [Zn : Λn,q] = q1N and [Lq : Λn,q] = N . Thus c˜∗ + TV (u) lies in Fw ∩ L˜︁N if and only if u ∈ u∗ + Λn,q (for a fixed u∗ ∈ Lq) and c˜∗ + TV (u) ∈ B˜︁. Since q1Λn ⊆ Λn,q and g1n−1 ≥ Gd−J−4 > N/2, Proposition 2.2(1) yields ∥y∥∞ = q1−1∥q1y∥∞ ≥ (4q1G)−1 for every y ∈ Λ∗n,q \ {0}. For a (3/4)-LLL-reduced basis (b1, . . . , bn)
of Λn,q, the dual vector b∗n/∥bn∗ ∥22 ∈ Λ∗n,q \ {0} gives ∥b∗n∥2 ≤ 4q1G and hence ∥bj∥2 ≤ 2(n+3)/2q1G (by the same induction as in Proposition 2.2(1)). Thus the fundamental parallelepiped Pn,q satisfies

sup
z∈Pn,q

∥TV (z)∥∞

≤

n2(n+1)/2q1G

R
∏︂

(︂

4

)︂

s=1 3 vs,1

≤

LN

(2/3,

4.20)

≪

W.

Tiling Lq by v + Pn,q (v ∈ u∗ + Λn,q, each containing exactly N points of Lq), GLap varies by

1 + O(LN (2/3, −3.7))

on

tiles

inside

{∥c˜∥∞

≤

7 8

W

},

while

all

boundary

tiles

lie

in

{∥c˜∥∞

>

3 4

W

}

(where

GLap

≤

e−

3 4

Λ0

and

3 4

−

9 16

=

3 16

),

contributing

at

most

LN (1/3, −5.4)Z0(Fw)/N

and

proving (b).

For

(c),

partition

U

=

⨆︁
w′

F(w≤r ,w′ ) ,

on

which

Ψ

≡

ψ(w′)

∈

[0, 1],

and

call

w′

good

if

F(w≤r,w′) ∩

B˜︁mid ≠ ∅.

Set ε := LN (1/3, −5).

By

(a)

on

U,

∑︁
w′

bad Z0(F(w≤r,w′))

≤

Z0(U

\

B˜︁mid)

≤

εZ0(U ).

By (b) on U and on every good F(w≤r,w′), Z0(U ∩ L˜︁N ) = (1 + O(ε))Z0(U )/N , and subtraction gives

∑︂ Z0(︁F(w≤r,w′)
w′ bad

∩

L˜︁N )︁

≤

(1

+

ε) Z0(U ) N

−

(1

−

ε) (1

−

ε)Z0(U ) N

≤

3ε

Z0(U ) . N

Summing ψ(w′) over good and bad w′ and dividing by Z0(U ∩ L˜︁N ) yields (c).

Proof of (4). For any fixed δ0 ∈ L ∩ [−∆, ∆]d+1, whenever c˜, c˜ + δ0 ∈ B˜︁, the triangle inequality

gives e−εlip GLap(c˜) ≤ GLap(c˜ + δ0) ≤ eεlip GLap(c˜).

Put

Uin

:=

{c˜

∈

U

:

∥c˜∥∞

≤

3 4

W

}

and

31

Ui′n

:=

{c˜ ∈

U

:

∥c˜∥∞

≤

5 8

W

}.

Since

∆≤

1 8

W

,

the

map

c˜ ↦→

c˜ + δ0

injects

Uin

into

U

with

image

containing Ui′n. Since 0 ≤ Φ ≤ 1, we obtain

∑︂ GLap(c˜)Φ(c˜ + δ0) ≤ eεlip ∑︂ GLap(y˜)Φ(y˜) + Z0(U \ Ui′n),

c˜∈U

y˜∈U

∑︂ GLap(c˜)Φ(c˜ + δ0) ≥ e−εlip ∑︂ GLap(y˜)Φ(y˜) − e−εlip Z0(U \ Ui′n).

c˜∈U

y˜∈U

Dividing by Z0(U ) and averaging over δ0 ∼ δ proves (4).

Lemma 4.3 (Level-0 rational base-(g0, g1) smoothing). Let N ≥ N0 have no prime factors ≤ B.
Define Gbox := {︁(g0, g1) ∈ (Z ∩ [G, 2G])2 : gcd(g0, g1) = gcd(g0g1, 3N ) = 1}︁,

and

for

(g0, g1) ∈ Gbox,

define

P0(g0, g1) := {q0

prime :

1 2

Q0

< q0

≤ Q0,

q0

∤ 3N g0g1}.

For

each

q0 ∈ P0(g0, g1), put rqra0t := g0g1−1 mod q0 and za,b := (ag1 − bg0)/q0, and define Rq0(g0, g1) as the set

of primitive pairs (a, b) ∈ Λq0,rqra0t ∩ Bq0 satisfying gcd(ag1 − bg0, N ) = 1, w˜︁y∗(za,b,B), u0(za,b,B)(za,b) >

0, and vp(za,b) ≤ 1 for every p ∈ P(y∗(za,b, B)). Partition [3, 8] into Mbins equal intervals

K1, . . . , KMbins of length 5/Mbins, put Nα := #{(a, b) ∈ Rq0(g0, g1) : a/b ∈ Kα}, and call q0 ∈ P0(g0, g1) rationally good if (q0, rqra0t) is non-skewed, q0 ∈/ Qexc, |Rq0(g0, g1)| ≥ LN (1/3, 3.80), and

∑︂ NαNβ ≤ LN (1/3, −0.18) |Rq0(g0, g1)|2.

1≤α,β≤Mbins |α−β|≤1

Then for (g0, g1) ∼ Unif(Gbox) (sampled by rejection from (Z∩[G, 2G])2 with acceptance probability >

1/4), with probability at least 9/10 the set Q0(g0, g1) of rationally good primes satisfies |Q0(g0, g1)| ≥

4 5

|P0(g0,

g1)|.

Proof. Box density and Markov reduction. Set G0 := (Z ∩ [G, 2G])2. By Möbius inversion over 1 ≤ e ≤ 2G with 3 ∤ e,

#{(g0,

g1)

∈

G0

:

gcd(g0,

g1)

=

gcd(g0g1,

3)

=

1}

=

4 G2 9

∏︂ (1

−

p−2)

+

O(G ln

G)

p≠ 3

=

3 π2

G2

+

O(G

ln

G).

Deleting pairs with gcd(g0g1, N ) > 1 removes at most 2ω(N )(G + 1)(G/B + 1) ≪ B−1/2G2 pairs,

so

|Gbox|

=

(

3 π2

+ o(1))|G0|

>

1 4

|G0|.

Partition

Z ∩ [G, 2G]

into

MG

=

⌈e30(ln ln N )2 ⌉

contiguous

blocks

I(1), . . . , I(MG) of length LG or LG + 1, where LG := ⌊(G + 1)/MG⌋. Since |Qexc| ≤ LN (1/3, 1.49) =

o(Q0/ ln Q0) and PrGbox[E] ≤ 4 PrG0[E], Markov’s inequality reduces the lemma to fixing any prime

q0

∈

(

1 2

Q0

,

Q0]

\

Qexc

(q0

∤

3N )

and

any

sub-block

I

:=

I (s0)

×

I (s1 ) ,

and

proving

Pr [︁(g0, g1)
(g0 ,g1 )∼Unif (I )

∈

Gbox

and

(q0

|

g0g1

or

q0

∈/

Q0(g0, g1))]︁

<

1 300 .

Skewed residues and smoothing variable. Put Fqn0s := {r ∈ {1, . . . , q0 − 1} : (q0, r) non-skewed}.

E∥(vue,rvy)∥s2ke<w√edq0r/S∈ske{w1,<. .q.0,

q0 − 1} (so q0 ∤

obeys u ≡ vr (mod q0) for some v), leaving at most 4q0Ss−k2ew skewed

(u, v) ∈ residues.

Z2 \ {(0, Because

0)} LG

with ≫ q0,

each

r

occurs

on

I

with

probability

1+o(1) q0

,

so

PrI [q0

|

g0g1

or

rqra0t

∈/

Fqn0s]

≤

3 q0

+ 5Ss−k2ew

<

10−5.

By

32

the

sublattice

bound

(3.2),

each

skewed

r

holds

at

most

1

+

20Eq20 q0

primitive pairs in Bq0, totaling

≤ 84Ss−k2ewEq20 pairs.

Let (g¯0, g¯1) be the lower-left corner of I. For (a, b) ∈ Bq0, set z¯a,b := (ag¯1 − bg¯0)/q0 ∈

[

1 4

Eq0

G/q0,

2Eq0 G/q0],

(y¯a,b, u¯a,b)

:=

(y∗(z¯a,b, B), u0(z¯a,b, B)),

and

νa,b

:=

ν(z¯a,b; y¯a,b, u¯a,b)

≥

LN (1/3, −0.17) (Lemmas 2.8(4) and 3.5(3)). Across (g0, g1) ∈ I, we have |za,b − z¯a,b| ≤

6MG−1z¯a,b < e−29.5(ln ln N)2 z¯a,b and |lˆn︁ (za,b) − lˆn︁ (z¯a,b)| ≤ 8MG−1 (since 2−Plog ≪ MG−1). Hence u0(za,b, B) takes at most 2 values across I, and for each value ℓ∗(za,b, B) takes at most 2 values,

so Ca,b := {(y∗(za,b, B), u0(za,b, B)) : (g0, g1) ∈ I} contains |Ca,b| ≤ 4 admissible pairs. More-

over,

u0(·, B)

and

ℓ∗(·, B)

have

fewer

than

103

jump

thresholds

across

[

1 4

Eq0

G/q0,

2Eq0 G/q0],

so (y∗(za,b, B), u0(za,b, B)) = (y¯a,b, u¯a,b) identically on I outside a rounding-boundary set of

size O(MG−1Eq20 ) ≤ e−29(ln ln N)2 Eq20 . Define Bbad-a := {(a, b) ∈ Bq0 : gcd(a, b) = 1, ∃f ∈ Sbad, f | a}. Since every f ∈ Sbad exceeds LN (1/3, 10.68) and |Sbad| ≤ LN (1/3, 1.48), we

have |Bbad-a| ≤ LN (1/3, −9.1)Eq20. Let Bq∗0 be the set of non-rounding-boundary primitive

pairs

in

Bq0 \ Bbad-a

with

ab−1 mod q0

∈

Fqn0s,

so

|Bq∗0 |

=

(1

−

O(e−29(ln

ln

N

)2

))

6 π2

Eq20 32

.

Set

Ya,b

:=

1q0∤g0g1, ag1≡bg0

(mod

q0) w˜︁y¯a,b,u¯a,b (za,b)

and

Wrat

:=

∑︁
(a,b)∈Bq∗0

Ya,b.

First moment on I. Fix (a, b) ∈ Bq∗0 and g0 ∈ I(s0) (q0 ∤ g0). Since a ≤ Eq0 < q0, valid g1 ∈ I(s1)

form a progression g1min + q0s (0 ≤ s < S, S = (1 + o(1))LG/q0), sending za,b = zmin + as with

modulus

a

≤

LN (2/3, 0.17)

≤

QAP(y¯a,b, u¯a,b)

free

of

Sbad,

span

H

∈

[

1 4

MG−1z¯a,b,

5MG−1z¯a,b]

⊆

[X0LN (1/3, −1/5), X0e−29(ln ln N)2], and gcd(z0, a) = gcd(g0, a). Using (1 − p−9/10)−1 = (1 +

p−9/10)(1 − p−9/5)−1 and ζ(9/5) < 1.9, we bound

Pr [︁gcd(g0, a)
g0 ∈I (s0 )

>

B1/4]︁

≤

B−1/40

∑︂
d|a

(︃ d1/10

1

d

+

1 )︃ LG

≤ 2B−1/40 ∏︂(︁1 + p−9/10)︁ ≤ LN (1/3, −0.44) ≪ νa,b.

p|a

Since B1/4 ≤ y¯a3,/b10, Lemma 3.5(4)(a) and Lemma 3.5(3) yield EI [Ya,b] = (1 + O(e−27(ln ln N)2 ))νa,b/q0 and µrat := EI [Wrat] ≥ LN (1/3, 3.82).

Second

moment

and

Chebyshev

concentration.

In

EI [Wr2at]

=

∑︁
a1 ,a2 ∈Bq∗0

EI [Ya1 Ya2 ],

the

indicator

1q0∤g0g1 forces Ya1 Ya2 = 0 unless a1b−1 1 ≡ a2b2−1 ≡ r (mod q0) for some r ∈ Fqn0s. The diagonal

a1 = a2 contributes ≤ µrat ≤ LN (1/3, −3.81)µr2at.

For distinct a1, a2 ∈ Λq0,r ∩ Bq∗0, put D := |a1b2 − a2b1|/q0 ∈ [1, LN (1/3, 4.01)]. Since D ≤

y¯a0.123 < y¯a3/110, D has no divisor in Sbad and obeys gcd(z1, D) ≤ D ≤ y¯a3/110 deterministically. Each fiber {a2g1 − b2g0 = q0z2} ∩ I has the form (g0(0) + a2t, g1(0) + b2t) (0 ≤ t < Tz2), along which

za1 = z1(0) ± Dt. Put Tmin := ⌈LN (1/3, −0.19)LG/Eq0⌉. Because a2, b2 ∈ (0, Eq0], every short fiber

with Tz2 < Tmin lies inside the two vertical boundary strips Ibdry = Ib(sd0r)y × I(s1) where g0 is within

Eq0 Tmin of the endpoints of I(s0). Applying Lemma 3.5(4)(a) along g1 ∈ I(s1) gives EI [1Ibdry Ya2 ] ≤

3LN (1/3, −0.19)νa2/q0,

contributing

≤

3LN

(1/3,

−0.19)

Eq20 31q0

µrat

≤

LN (1/3, −0.01)µ2rat.

On

interior

fibers Tz2 ≥ Tmin:

•

if

D

≥ Dmin

:=

Eq20 q0

e−35(ln

ln

N

)2

,

then

H

=

2D⌊(Tz2 − 1)/2⌋

satisfies

X0LN (1/3, −0.195)

≤

H ≤ X0e−29(ln ln N)2, so Lemma 3.5(4)(a) and (3) yield

EI [︁1I\Ibdry Ya1 Ya2 ]︁

≤

(︁1

+

O(e−27(ln

ln

N)2 ))︁

νa1 νa2 q0

;

33

• if D < Dmin (at most O(e−35(ln ln N)2 Eq20 /q0) choices of a1 per a2), then 6D(z1/H) ≤ 9z1/Tmin ≤ LN (1/3, 4.21) ≪ (y¯a1/2)3 (cancelling D), so Lemma 3.5(4)(b) with u′ = 2 gives ≤ (ln N )4νa1 νa2 /q0, totaling ≪ e−34(ln ln N)2 µ2rat.

To

compare

∑︁
a∈Λq0,r ∩Bq∗0

νa

against

µrat

uniformly

over

r

∈

Fqn0s,

partition

Bq0

into

MG2

equal

sub-boxes

S

of

area

AS

=

, Eq20
32MG2

and

bound

1gcd(a,b)=1

≤

∑︁
e|gcd(a,b), e≤E1

µ(e)

+

∑︁
e|gcd(a,b),

e>E1

1

with

E1

:= ⌊LN (1/3, 1/2)⌋.

On

each

sub-box

S,

since

Eq0 MG E1

≫

ρ0,

area

comparison

gives

∑︂
a∈Λq0 ,r ∩S

∑︂ µ(e)
e|gcd(a,b)

=

6 π2

AS q0

(︂ 1

+

)︂ O(︁LN (1/3, −0.49))︁

e≤E1

= 1 + O(LN (1/3, −0.49)) #{a ∈ S : gcd(a, b) = 1}, q0

while νa varies by 1 + O(e−28(ln ln N)2) across each S off the O(MG) jump-threshold sub-boxes

(contributing ≪ (ln N )5MG−1µrat since maxBq0 ν/ minBq0 ν ≤ (ln N )5 by Lemma 3.5(3)). Sum-

ming

the

e

>

E1

tail

globally

across

Bq0

contributes

at

most

(maxBq0

ν)

∑︁Eq0
e=E1+1

|Λq0,r

∩

(e−1Bq0)| ≪ (ln N )5LN (1/3, −1/2)µrat by the proof of Lemma 3.6(2).

Thus

∑︁
a∈Λq0,r ∩Bq∗0

νa

≤

(1 + O(e−27(ln ln N)2 ))µrat for every r ∈ Fqn0s. Summing over r yields VarI (Wrat) ≤ 10−5µ2rat, so

Chebyshev’s

inequality

gives

PrI [Wrat

<

3 4

µrat]

<

2

·

10−4.

Squarefree pruning and slope-bin clustering. Pairs (a, b) ∈ Bq∗0 with p2 | za,b for some p ∈ P(y¯a,b) have

expected

count

at

most

∑︁
(a,b)

∑︁
p∈P

(y¯a,b)

(

21p|a pq0

+

) 21p∤a
p2 q0

≪

B

−0.9

Eq20 q0

≪ 10−8µrat, exceeding

1 8

µrat

with probability < 10−6. For every (g0, g1) ∈ I ∩ Gbox with q0 ∤ g0g1 and rqra0t ∈ Fqn0s, every prime

ℓ | N satisfies ℓ > B > Eq20/q0 and ℓ ∤ q0g0g1, removing deterministically at most ω(N ) ≤ log2 N

pairs

with

gcd(ag1 − bg0, N ) > 1

(by

(3.2)).

Thus

|Rq0 (g0, g1)| ≥

1 2

µrat

≥

LN (1/3, 3.80)

holds

off

failure probability < 3 · 10−4.

Finally,

∑︁
|α−β|≤1

NαNβ

≤

3

∑︁Mbins
α=1

Nα2.

Split

Nα

=

Nα,good + Nα,bad

according

to

(a, b)

∈/

Bbad-a

versus (a, b) ∈ Bbad-a, so Nα2 ≤ 2Nα2,good + 2Nα2,bad. On {q0 ∤ g0g1, rqra0t ∈ Fqn0s},

[︄Mbins

]︄

EI ∑︂ Nα2,bad

α=1

≤

Eq20 31q0

∑︂ Pr[ag1
I (a,b)∈Bbad-a

≡

bg0

(mod q0)]

≤

LN (1/3,

(︃ −9.0)

Eq20

q0

)︃2

≤

LN (1/3,

−8.5)µ2rat.

Each slope bin Kα

contains

at most

Eq20 q0 Mbins

points

of Λq0,r ∩ Bq0

for every

r ∈ Fqn0s.

For Nα,good,

every

a

∈

Rq0 (g0, g1)

obeys

1

≤

4ucap

∑︁
(y,u)∈Ca

w˜︁y,u(za)

(Lemma

3.5(1)),

and

all

ν(z¯a; y, u)

agree within (ln N )5 (Lemma 3.5(3)). Expanding EI[∑︁α Nα2,good] over the ≤ 16 candidate pairs

((y1, u1), (y2, u2)) ∈ Ca1 × Ca2 :

• the diagonal a1 = a2 gives ≤ (ln N )8µrat ≪ Mb−in1sµ2rat;

• for distinct a1, a2 ∈ Λq0,r ∩ (Bq0 \ Bbad-a) in the same bin Kα, boundary fibers Tz2 < Tmin (in Ibdry) contribute at most

16(4ucap

)2

Eq20 q0Mbins

·

3LN (1/3, −0.19)(ln N )5µrat

≤

LN (1/3, −0.01)Mb−in1sµ2rat;

34

• on interior fibers Tz2 ≥ Tmin, we have 6D(z1/H) ≤ 9z1/Tmin ≤ LN (1/3, 4.21) ≪ (y1/2)3, so

Lemma 3.5(4)(b) with u′ = 2 gives ≤ (ln N )3ν(z¯a1; y1, u1) · 2ν(z¯a2; y2, u2)/q0, and summing a1

over

the

≤

Eq20 q0 Mbins

bin

points

and

a2

over

Bq0

contributes

≤ (ln N )14Mb−in1sµ2rat.

Therefore

EI [3

∑︁
α

Nα2]

≤

(ln N )15Mb−in1sµ2rat

≤

LN (1/3, −0.185)µr2at

(since

Mbins

≥

LN (1/3, 0.19

−

o(1))).

By

Markov’s

inequality,

PrI

[3

∑︁
α

Nα2

>

LN

(1/3,

−0.18)(

1 2

µrat

)2]

≤

4LN (1/3, −0.005)

<

10−4,

making

the

total

failure

probability

<

10−3

<

1 300

.

Lemma 4.4 (Local second-moment concentration across all descent levels). Let N ≥ N0 have no prime factors ≤ B, fix (g0, g1) ∈ Gbox, and fix a monic irreducible h0 ∈ F3[X] of odd degree d.

(1) Algebraic nodes (0 ≤ j ≤ J − 1). Fix ι ∈ {1, 2}, put ι′ := 3 − ι, and fix a prime q ∈ Ij \ Qexc

and rq ∈ {0, . . . , q − 1} with (q, rq) non-skewed. Fix r ∈ {0, . . . , ⌈J/2⌉} and primitive pairs

a0∗, . . . , ar∗−1 ∈ Z2 with at∗ ∈ Bpt (pt ∈ Ijt , jt+1 ≥ jt + 2, and jr−1 + 2 ≤ j when r ≥ 1)

and

gcd(a∗t g1 − b∗t g0, N ) = 1,

such

that

q

∤

Ranc

:=

∏︁
0≤t1<t2<r

|bt∗1 a∗t2

−

at∗1 b∗t2 |.

Fix

integers

yt∗,1, yt∗,2 ∈ [1, N ] (0 ≤ t < r) with q ∤ yt∗,ι′ for all 0 ≤ t < r, such that both slices

Uι := {︁c˜ ∈ B˜︁ : fc˜(at∗) = yt∗,ι (∀t < r), fc˜(rq, 1) ≡ 0 (mod q)}︁, Uι′ := {︁c˜ ∈ B˜︁ : fc˜(at∗) = yt∗,ι′ (∀t < r)}︁

have nonempty intersection with B˜︁core. For a = (a, b) ∈ Λq,rq ∩Bq, let (y1,a, u1,a) and (y2,a, u2,a) be tuned to (M ad/q, y(j)) and (M ad, y(j)), and define

ν1(a) := ν(M ad/q; y1,a, u1,a),

ν2(a) := ν(M ad; y2,a, u2,a),

Xa(c˜(1), c˜(2)) := w˜︁y1,a,u1,a (︁fc˜(ι) (a)/q)︁ w˜︁y2,a,u2,a (︁fc˜(ι′) (a))︁ ∈ [0, 1],

and

µnode(q)

:=

∑︁
a∈Λq,rq

∩Bq

,

gcd(a,b)=1

ν1(a)ν2(a).

Let Aclean

be the set from Lemma 3.6(4)

(with

yt∗

:=

yt∗,1yt∗,2),

put

Z˜︁clean

:=

∑︁
a∈Aclean

Xa,

and

for

a

∈

Aclean

set

Yforb(a)

:=

Ranc ∏︁tr=−01(∆t(a)yt∗,1yt∗,2). Let Esk(a) be the event that fc˜(ι) (a)/q has a prime divisor

in Pbad(a, Yforb(a); y1,a), or fc˜(ι′) (a) has a prime divisor in Pbad(a, Yforb(a); y2,a), or

gcd(fc˜(1)(a), fc˜(2)(a)) has a prime divisor in (B, y(j)]. Then µnode(q) ≥ LN (1/3, 2.04), and under (c˜(ι), c˜(ι′)) ∼ PLap(· | Uι ∩L˜︁N )⊗PLap(· | Uι′ ∩L˜︁N ) (as well as under P0(· | Uι)⊗P0(· | Uι′)):

E[Xa] ≤ (︁1 + e−26(ln ln N)2 )︁ν1(a)ν2(a)

(∀a ∈ Aclean),

[︂ Pr Z˜︁clean

<

1 2

]︂ µnode(q)

≤

e−25(ln ln N )2 ,

[︄

]︄

E ∑︂ Xa 1Esk(a) ≤ LN (1/3, −0.4) µnode(q).

a∈Aclean

(2) Level-0 rational roots. For every q0 ∈ Q0(g0, g1), put Xa(0)(c˜(1)) := w˜︁y2,a,u2,a (fc˜(1) (a)) (tuned to

(M ad,

Y2)),

µroot(q0)

:=

∑︁
a∈Rq0 (g0,g1)

ν(M ad;

y2,a ,

u2,a ),

and

Es(k0)(a)

:=

{∃p

∈

Pbad(a,

1;

y2,a )

:

p | fc˜(1)(a)}. Then µroot(q0) ≥ LN (1/3, 2.80), and under c˜(1) ∼ PLap (as well as under P0),

E[Xa(0)] ≤ (︁1 + e−26(ln ln N)2 )︁ν(M ad; y2,a, u2,a)

(∀a ∈ Rq0(g0, g1)),

[︄ Pr

∑︂

Xa(0)

<

1 2

µroot

]︄ (q0)

≤

e−25(ln ln N )2 ,

a∈Rq0 (g0,g1)

[︄

]︄

E

∑︂
a∈Rq0 (g0,g1)

Xa(0)

1Es(k0)(a)

≤ LN (1/3, −0.4) µroot(q0).

35

Proof. Proof of (1): setup and shift parametrization. By Lemma 2.8(3), Ep0 > 8Ep1 > · · · > 8Eq, so a∗0 > a1∗ > · · · > ar∗−1 > 4Eq. Thus a0∗, . . . , ar∗−1 are pairwise distinct and satisfy Lemma 3.6(4). Across a = (a, b) ∈ Bq, d ln(4/3) < Υ(N ), so Lemma 3.5(3) shows ν1(a)ν2(a) ≥ LN (1/3, −1.94) and all values of ν1(a)ν2(a) agree within (ln N )10; Lemma 3.6(2) then gives µnode(q) ≥ LN (1/3, 2.04).
We work first under P0(· | Uι) ⊗ P0(· | Uι′), putting Ua(c˜) := w˜︁y1,a,u1,a (fc˜(a)/q) and Va(c˜) :=
w˜︁y2,a,u2,a (fc˜(a)). Fix distinct a1, a2 ∈ Aclean, set n := d − r − 1 ≥ 5 and Panc(X, Y ) := ∏︁tr=−01(bt∗X − at∗Y ), and
shift fc˜ by

n
3Panc(X, Y )(b2X − a2Y ) ∑︂ wsXs(−Y )n−s,
s=0

w ∼ Unif(︁(Z ∩ [−W0, W0])n+1)︁,

where

Ksh

:=

∏︁
t<r

(2a∗t )

·

(2Eq )

≤

LN (2/3, 0.58)

and

W0

:=

⌊e−32(ln ln N)2 W/((d + 1)Λ0Ksh)⌋

≥

LN (2/3, 7.40). The resulting coefficient shift δ(w) preserves Uι and Uι′, leaves fc˜(a2) fixed, and obeys εlip ≤ e−32(ln ln N)2 . On Uι, fc˜+δ(w)(a1)/q = z0 + ϵm1Sn(w) (ϵ ∈ {±1}), where z0 :=

fc˜(a1)/q

=

(1 + O(Kξ−1))M ad1/q

(Lemma

4.2(1))

and

m1

:=

3

∏︁
t<r

∆t(a1)

·

(|b2a1

−

a2b1|/q)

satisfies ln m1 ≤ 0.51 Λ2/3(N ) < 1.05 Λ2/3(N ) ≤ ln QAP(y1,a1, u1,a1). On Uι′, m2 := qm1 satisfies

ln m2 ≤ 0.85 Λ2/3(N ) < ln QAP(y2,a1 , u2,a1 ).

Check gAP := gcd(z0, m1). If q | z0 and q | m1, then q | (z0 + ϵm1Sn(w)) for all w, so Ua1(c˜ +

δ(w)) ≡ 0 (as q > y(j) ≥ y1,a1). Otherwise q ∤ gAP and 3 ∤ z0 (Lemma 4.2(1)), so gAP ≤ (|b2a1 −

a2

b1|/q)

∏︁
t<r

gcd(fc˜(a1),

∆t′ (a1)).

For

any

prime

power

pe

|

gcd(fc˜(a1), ∆′t(a1)),

using

gcd(a∗t , bt∗)

=

gcd(a1, b1) = 1: if p ∤ bt∗, then p ∤ b1 and bd1yt∗,ι ≡ (bt∗)dfc˜(a1) ≡ 0 (mod pe); if p | b∗t , then p ∤ a∗t a1 and

ad1yt∗,ι ≡ (a∗t )dfc˜(a1) ≡ 0 (mod pe). In either case pe | yt∗,ι, so gcd(fc˜(a1), ∆t′ (a1)) ≤ gcd(yt∗, ∆′t(a1)) ≤

Egcd

(Lemma

3.6(4)(ii)),

whence

gAP

≤

Eq2 4q

Egrcd

≤

LN (1/3, 4.02)

≤

min(B, y13,/a110).

The same

argument on Uι′ shows that either q | fc˜(a1) (forcing Va1(c˜ + δ(w)) ≡ 0) or gcd(fc˜(a1), m2) ≤

LN (1/3, 4.02) ≤ min(B, y23,/a110).

Upper and lower moment bounds. Apply Proposition 2.4 with C = a1 (9n(n + 1)a1/W0 ≤ LN (2/3, −7)), splitting at Rmin := ⌊e−32(ln ln N)2W0an1 ⌋. When (a1, a2) is AP-admissible, m1 and m2 have no divisor in Sbad, and for all R ∈ [Rmin, Rn] we have H/X0 ∈ [LN (1/3, −0.16), e−60(ln ln N)2] ⊆ [LN (1/3, −1/5), e−29(ln ln N)2] by Lemma 3.6(4)(i) and |b2a1 − a2b1| ≥ Eq2/Mpair. Hence

Lemma

3.5(4)(a)

and

(3)

give

1 2R+1

∑︁R
t=−R

w˜︁y1,a1 ,u1,a1 (z0

+

m1t)

=

(1 + O(e−27(ln ln N)2 ))ν1(a1)

whenever

q

∤ z0,

while

R < Rmin

contributes

at

most

q˜︁n(0)

∑︁
|t|≤Rmin

w˜︁

≤

3e−32(ln ln N)2 ν1(a1).

By

Lemma 4.2(3)(a) and (4),

EUι [Ua1 Ua2 ] ≤ (︁1 + 4e−27(ln ln N)2 )︁ν1(a1) EUι [Ua2 ] + 2LN (1/3, −5), EUι [Ua1 ] ≤ (︁1 + 4e−27(ln ln N)2 )︁ν1(a1),

and identically for V on Uι′.

For the matching lower bounds on EUι[Ua1] and EUι′ [Va1] (picking an AP-admissible partner a2 ∈ Aclean via Lemma 3.6(4)), we control P0(q2 | fc˜(a1) | Uι) and P0(q | fc˜(a1) | Uι′). Since

q ∤ Ranc and b1 < q, at most one index t0 < r obeys q | ∆t0(a1) (equivalently bt∗0rq ≡ a∗t0 (mod q)), and q2 | ∆t0(a1) holds for at most 1 primitive point a1 ∈ Bq (since q2 > Eq2). For all

other a1 ∈ Aclean, put s := vq(Panc(a1)) ∈ {0, 1}. Shifting fc˜ by 3q1−sPanc(X, Y )w0Y d−r with

|w0|

≤

W0′

:=

⌊W/(16(d

+

1)Λ0q1−s

∏︁
t<r

(2a∗t

))⌋

≥

LN (2/3, 7)

≫

q

preserves

Uι

with

εlip

≤

1 16

and adds 3(q−sPanc(a1))b1d−rw0 (coefficient coprime to q) to fc˜(a1)/q. Lemma 4.2(3)(a) (εtail =

LN (1/3, −5))

and

(4)

give

P0(q2

| fc˜(a1) |

Uι)

≤

e1/16

(

2 B

+ LN (1/3, −5))

≤

3LN (1/3, −5).

On

Uι′ ,

if q | Panc(a1) then q | ∆t0(a1), so (bt∗0)dfc˜(a1) ≡ bd1yt∗0,ι′ ≢ 0 (mod q) identically by hypothesis

36

q ∤ yt∗0,ι′; if q ∤ Panc(a1), shifting by 3Panc(X, Y )w0Y d−r similarly yields P0(q | fc˜(a1) | Uι′) ≤

e1/16

(

2 B

+

LN (1/3,

−5))

≤

3LN (1/3,

−5).

Because 3LN (1/3, −5) ≤ LN (1/3, −4)νs(a1) ≪ e−27(ln ln N)2νs(a1), outside a subset Eq ⊆ Aclean

of size |Eq| ≤ 1 we obtain E[Xa1 ] = (1 + O(e−27(ln ln N)2 ))ν1(a1)ν2(a1). Using |A0 \ Aclean| ≤

e−34(ln ln N)2 |A0| and (ln N )10 comparability gives E[Z˜︁clean] ≥ (1 − 12e−27(ln ln N)2 )µnode(q) ≥ (1 −

e−26(ln ln N)2 )µnode(q). Every AP-admissible pair (a1, a2) ∈ (Aclean \ Eq)2 obeys

E[Xa1 Xa2 ] ≤ (︁1 + 25e−27(ln ln N)2 )︁ E[Xa1 ] E[Xa2 ],

while pairs meeting Eq contribute at most 2E[Z˜︁clean] ≤ LN (1/3, −2.02)µnode(q)2.
Non-admissible pairs, Chebyshev bound, and Esk. By Lemma 3.6(4), the remaining pairs in A2clean fall into three classes:

(i) diagonal a1 = a2: at most E[Z˜︁clean] ≤ LN (1/3, −2.03)µnode(q)2;

(ii)

pairs with mAP(a1, a2) divisible by some f

∈ Sbad:

at

most

∑︁
a2

E[Xa2

]

LN

(1/3,

1.50)

≤

LN (1/3, −0.53)µnode(q)2;

(iii) pairs with 0 < |b2a1 − a2b1| < Eq2/Mpair: since |b2a1 − a2b1| ≥ q, on R ≥ Rmin we have H/z0 ≥

LN (1/3, −4.05). Put u′ := ⌈0.52 Λ2/3(N )/ ln(ys,a1/2)⌉ + 3, so u′ ≤ 0.031 Υ(N ) < 2us,a1.

Since

ln q

≤

(

16 9

+

10−3) ln y(j)

(Lemma

2.8(3)),

we

have

(ys,a1 /2)3

≥

qB,

so

(ys,a1 /2)u′+1

≥

qBLN (2/3, 0.52) ≥ 6ms(z0/H). Lemma 3.5(4)(b) gives

E[Xa1Xa2] ≤ LN (1/3, 0.08) ν1(a1)ν2(a1) E[Xa2].

Using (ln N )10 comparability and Lemma 3.6(4)(b), these pairs contribute at most

LN (1/3, 0.08 − 0.14 + 0.01)µnode(q)2 = LN (1/3, −0.05)µnode(q)2.

Hence Var(Z˜︁clean) ≤ 30e−27(ln ln N)2 µnode(q)2, and Chebyshev’s inequality yields Pr[Z˜︁clean <

1 2

µnode(q)]

≤

e−25(ln ln N )2 .

For Esk(a1), we have a1 ≥

3 4

Eq

>

√︁y(j)

and

Yforb(a1)

≤

N (r+1)2+2r

<

N J2+J .

Conditioned

on c˜(ι), the product Ycross of all primes in (B, y(j)] dividing fc˜(ι)(a1) is ≤ N , so Yforb(a1)Ycross ≤

N J2+2J . Applying Lemma 3.6(3) along the shift of an AP-admissible partner a2 with u′ :=

⌈0.52 Λ2/3(N )/ ln(ys,a1/2)⌉ + 4 ≤ 0.031 Υ(N ) (giving (ys,a1/2)u′ ≥ qBLN (2/3, 0.52) ≥ 6ms(z0/H))

bounds E[Xa1 1Esk(a1)] by LN (1/3, −0.80)ν1(a1)ν2(a1).

Proof of (2) and transfer to PLap. For q0 ∈ Q0(g0, g1), |Rq0(g0, g1)| ≥ LN (1/3, 3.80) and ν2(a) ≥

LN (1/3, −0.47) (Lemmas 2.8(4) and 3.5(3)) give µroot(q0) ≥ LN (1/3, 3.30) > LN (1/3, 2.80), with

(ln N )5

comparability across Bq0.

Shifting c˜(1)

by

3

∑︁d
s=0

wsX

s(−Y

)d−s

(mAP

=

3) yields EP0 [Xa(0)]

=

(1 + O(e−27(ln ln N)2 ))ν2(a) by Lemma 3.5(4)(a) and EP0 [Xa(0)1Es(k0)(a)] ≤ LN (1/3, −0.90)ν2(a) by Lemma 3.6(3) (u′ = 1). For distinct a1, a2 ∈ Rq0(g0, g1), the modulus m2 = 3q0(|b2a1 − a2b1|/q0)

is free of Sbad (since q0 ∈/ Qexc and |b2a1 − a2b1|/q0 ≤ LN (1/3, 4.01) < y23,/a110). Pairs in non-

adjacent

slope

bins

|α − β|

≥

2

obey

|b2a1 − a2b1|

≥

5 64

Eq20

/Mbins

,

so

on

R

≥

Rmin

we

have

H/X0 ≥ e−96(ln ln N)2 Mb−in1s ≥ LN (1/3, −0.195) > LN (1/3, −1/5), giving EP0 [Xa(01)Xa(02)] ≤ (1 +

8e−27(ln ln N)2 )EP0 [Xa(01)]EP0 [Xa(02)] by Lemma 3.5(4)(a). Distinct pairs in adjacent bins |α − β| ≤ 1

number at most LN (1/3, −0.18)|Rq0|2 (Lemma 4.3), and Lemma 3.5(4)(b) with u′ = 2 (since

(y2,a1 /2)3 ≥ LN (2/3, 0.55) ≫ 6m2(z0/H)) gives EP0 [Xa(01)Xa(02)] ≤ (ln N )4ν2(a1)EP0 [Xa(02)], totaling

≤ LN (1/3, −0.17)µroot(q0)2.

Finally,

in

both

(1)

and

(2),

Lemma

2.8(3)

yields

∏︁
t<r

(2at∗)

·

(2Eq )2

≤

LN (2/3, 0.75)

<

LN (2/3, 0.80), so Lemma 4.2(3)(c) transfers every single-side first moment, second moment, and

37

Esk expectation to PLap(· | Uι ∩ L˜︁N ) and PLap(· | Uι′ ∩ L˜︁N ) within error ≪ LN (1/3, −3)ν1ν2 ≪ e−30(ln ln N)2ν1ν2, preserving every stated inequality.

Before specifying our descent subroutine, we fix the algebraic evaluation notation for any pair
of forms f1, f2 obeying Lemma 4.2(1) with gcd(c1,dc2,d, N ) = 1. For ι ∈ {1, 2}, let Kι := Q(αι) (fι(αι, 1) = 0), θι := cι,dαι ∈ OKι , Aι := Z[θι] ⊆ OKι, and f˜ι(X) := cdι,−d 1fι(X/cι,d, 1) ∈ Z[X] be as in Proposition 2.5. Because gcd(g1, N ) = 1 and g1df˜ι(cι,dmN ) ≡ cιd,−d 1fι(g0, g1) ≡ 0 (mod N ), sending θι ↦→ cι,dmN mod N defines a ring homomorphism φι : Aι → Z/N Z. For every primitive pair a = (a, b) ∈ Z2, put

γι(a) := cι,da − bθι ∈ Aι \ {0}, so that φι(︁γι(a))︁ ≡ cι,dg1−1(ag1 − bg0) (mod N ).

For any integer m ≥ 1, write FactorPos(m) for the trivial empty factorization if m = 1, and a recursive call to our main procedure Factor(m) (Definition 6.1) if m ≥ 2.

Definition 4.5 (Bounded-budget randomized descent tree subroutine DescentTree). Given (N, g0, g1, f1, f2) with ParamsValid(N ) holding and gcd(c1,dc2,d, N ) = 1, and a prime q0 ∈ P0(g0, g1) with q0 ∤ c1,dc2,d, define DescentTree(q0) recursively. Every internal coordinate or Bernoulli uniform draw is capped at ⌈10(Lˆ︁1 + 1)2⌉ attempts, returning FAIL on timeout.
(1) Root step (depth 0). Set rqra0t := g0g1−1 mod q0; if (q0, rqra0t) is skewed (Lemma 3.6(2)), output FAIL. Set Ttry,0 := ⌈8(Lˆ︁1 + 1)3⌈Eq20/(31q0)⌉/ exp(2.75 Λˆ︁ 1/3)⌉. Repeat up to Ttry,0 independent trials:

• Draw a0 = (a0, b0) ∼ Unif(Λq0,rqra0t ∩Bq0) (capped at ⌈104(Lˆ︁1 +1)3⌉ proposals; output FAIL if exceeded). Check gcd(a0, b0) = 1 (else skip), and compute g∗ := gcd(a0g1 − b0g0, N )

(if 1 < g∗ < N , output SPLIT(g∗); if g∗ = N , skip).

•

Set Z∩

nrat [1, ⌊

12:=√N(a⌋0]g(1e−lseb0sgk0i)p/)q.0,Rnuanlg

:= f1(a0), and na′ lg := f2(a0). Check nrat, FactorPos(nrat) and FactorPos(nalg), put

nalg, n′alg ∈ (yr, ur) :=

(y∗(nrat, B), u0(nrat, B)) and (ya, ua) := (y∗(M ad0, Y2), u0(M ad0, Y2)), and check yr, ya ≥

2100 (else skip). Verify w˜︁yr,ur (nrat) > 0 and vp(nrat) ≤ 1 for all p ∈ P(yr) (else skip).

Compute pacc := w˜︁ya,ua(nalg) ∈ [0, 1] ∩ Q and flip an exact Bernoulli(pacc) coin; if 1,

accept a0 and exit the loop.

If no trial accepts, output FAIL. Otherwise run FactorPos(n′alg), record the root relation q0 ≡ c−1,1dg1n−ra1tφ1(γ1(a0)) (mod N ), and for every prime p1 ∈ (B, Y2] dividing nalg with p1 ∤ c1,d and vp1(nalg) odd: check g∗ := gcd(p1, N ) (if 1 < g∗ < N , output SPLIT(g∗); if g∗ = N , output FAIL), check p1 ∤ b0 (else output FAIL), and call AlgNode(1, p1, a0b−0 1 mod p1; [(a0, nalg, n′alg)]).
(2) Algebraic node step AlgNode(ι, q, rq; H). Here q ∈ Ij (0 ≤ j ≤ J −1) and H = [(at∗, yt∗,1, yt∗,2)]rt=−01 with 1 ≤ r ≤ ⌈J/2⌉. Put ι′ := 3 − ι. Check g∗ := gcd(q, N ) (if 1 < g∗ < N , output SPLIT(g∗); if g∗ = N , output FAIL). Verify that (q, rq) is non-skewed, q ∤ yt∗,ι′ for all 0 ≤ t < r, and q ∤ |bt∗1at∗2 − at∗1b∗t2| for all 0 ≤ t1 < t2 < r; if any check fails, output FAIL. Set Ttry(q) := ⌈8(Lˆ︁1 + 1)3⌈Eq2/(31q)⌉/ exp(2.00 Λˆ︁1/3)⌉. Repeat up to Ttry(q) independent trials:

• Draw a = (a, b) ∼ Unif(Λq,rq ∩ Bq) (capped at ⌈104(Lˆ︁1 + 1)3⌉ proposals; output FAIL

if exceeded). Check gcd(a, b) = 1 (else skip), and compute g∗ := gcd(ag1 − bg0, N ) (if

1 < g∗ < N , output SPLIT(g∗); if g∗ = N , skip).

√

•

For

each

0 ≤ t < r:

put

∆t

:= |bt∗a − at∗b|,

check

1 ≤ ∆t

≤

⌊

1 2

N ⌋ and Mwed∆t ≥ at∗Eq

(else skip), compute ∆t′ := ∆t/qvq(∆t), run FactorPos(∆′t), and check from its prime

38

factorization

that

gcd(∆t′ , yt∗,1yt∗,2)

≤

Egcd,

∏︁
p|∆′t:∃0≤t1<t2<r, p|(bt∗1 at∗2 −a∗t1 bt∗2 )

p

≤

Egcd,

and

∏︁
p|∆t′ :p2≤H0

,

vp

(∆t′ )≥2

pmin(vp(∆t′

),

eH0

(p))

≤

K0

(else

skip).

√

•

Put Cι := fι(a)/q and Cι′

:= fι′(a).

Check

Cι, Cι′

∈

Z

∩

[1,

⌊

1 2

N ⌋] and y1,a, y2,a ≥

2100 (with (ys,a, us,a) tuned as in Lemma 4.4(1); else skip). Run FactorPos(Cι) and

FactorPos(Cι′), evaluate

pacc := w˜︁y1,a,u1,a (Cι) w˜︁y2,a,u2,a (Cι′ ) ∈ [0, 1] ∩ Q,

and flip an exact Bernoulli(pacc) coin; if 1, accept a and exit the loop.
If no trial accepts, output FAIL. Otherwise record (ι, a), representing the congruence 1 ≡ cι,dc−ι′,1dφι(γι(a))−1φι′(γι′(a)) (mod N ). If j ≤ J − 3, then for each s ∈ {ι, ι′} and each prime p′ ∈ (B, y(j)] dividing Cs with p′ ∤ cs,d and vp′(Cs) odd: check g∗ := gcd(p′, N ) (if 1 < g∗ < N , output SPLIT(g∗); if g∗ = N , output FAIL), check p′ ∤ b (else output FAIL), and call AlgNode recursively on (s, p′, ab−1 mod p′; H ∥ [(a, f1(a), f2(a))]). Propagate any FAIL or SPLIT immediately.

Lemma 4.6 (Path-telescoping global descent readiness). Let N ≥ N0 have no prime factors ≤ B, fix

(g0, g1)

∈

Gbox

satisfying

|Q0(g0, g1)|

≥

4 5

|P0(g0,

g1

)|

(Lemma

4.3),

and

draw

c˜(1), c˜(2)

independently

from Palg (Lemma 4.2(2)). Then:

(1) Deterministic tree size and cofactor bound. Every execution of DescentTree(q0) visits at

most (log2 N )⌈J/2⌉+1 ≤ exp((l√n ln N )2) nodes in total, and every integer m passed to Factor

satisfies

2

≤

m

≤

N 1/10

≤

⌊

1 2

N ⌋.

(2) Global descent readiness. With probability at least 9/10 over (c˜(1), c˜(2)) ∼ Palg ⊗ Palg, we have gcd(c1,dc2,d, N ) = 1, gcd(g1d−1f˜ι′(cι,dmN ), N ) = 1 (ι = 1, 2), and the subset

{︂ Qgood := q0 ∈ Q0(g0, g1) : q0 ∤ c1,dc2,d,

Pr
ωtree

[︁DescentTree(q0

)

≠

FAIL]︁

≥

1

−

(ln

N )−2}︂

satisfies

|Qgood|

≥

3 4

|P0(g0,

g1)|.

Proof. Proof of (1).

By

Lemma

2.8(3),

root

children

lie

in

⨆︁J −1
j1=2

Ij1

,

and

children

of

q

∈

Ij

lie

in

(B, y(j)]

=

⨆︁J −1
j′=j+2

Ij′

(empty for j ∈ {J − 2, J − 1}).

Hence recursion depth is at most

rmax := ⌊(J − 1)/2⌋ + 1 ≤ ⌈J/2⌉ ≤ 0.65 ln ln N . Since CιCι′ ≤ N implies ω(Cι) + ω(Cι′) ≤ log2 N ,

the

tree

visits

at

most

∑︁rmax
r=0

(log2

N

)r

≤

(log2 N )⌈J/2⌉+1

≤

exp((ln ln N )2)

nodes.

Every

evaluated

integer obeys 1 ≤ fι(a) ≤ 2M EQd 0 = N δτ/2+o(1) = N 1/12+o(1) ≤ N 1/10, 1 ≤ nrat ≤ 4EQ0 G/Q0 ≤

LN (2/3, 3) ≤ N 1/10, and 1 ≤ ∆t ≤ EQ2 0 ≤ LN (2/3, 0.35) ≤ N 1/10.

Proof of (2): leading-coefficient and derivative coprimality. Since the total-variation distance

dTV(Pa⊗lg2, PL⊗a2p) is at most 2LN (2/3, −1/2), we work under P⊗La2p. By Lemma 4.2(2), PLap(c˜(ι) ∈/

B˜︁core)

≤

LN (1/3, −5/2)

and

PLap(∥c˜(ι)∥∞

>

5 8

W

)

≤

LN (1/3, −5).

Put

U0

:=

⌊W/(32(d + 1)Λ0 G)⌋

≥

LN (2/3, 4.9) ≫ B. For any prime p > B with p ∤ g0g1 (including all p | N and all q0 ∈ Q0(g0, g1)),

shifting

fc˜

by

3(g1X

− g0Y )uXd−1

with

u ∼ Unif([−U0, U0])

preserves

L˜︁N

with

εlip

≤

1 16

and

adds

3g1u

(p

∤

3g1)

to

cd(c˜),

hitting

0

mod

p

with

probability

≤

1 p

+

1 2U0+1

<

2 B

.

Applying

Lemma

4.2(2)

and

(4)

on

U

=

L˜︁N

∩ B˜︁

(εtail

=

LN (1/3, −5))

gives

PLap(p

|

cι,d)

≤

e1/16(

2 B

+ LN (1/3, −5))

≤

3LN (1/3, −5). Likewise, modulo N we have the congruence

g1d−1f˜ι′(cι,dmN )

≡

cdι,−d 2

∂fι ∂X

(g0,

g1)

(mod N ).

39

Shifting

fc˜

by

3(g1X

− g0Y )uY d−1

leaves

cι,d

unchanged

and

adds

3g1du

to

∂fι ∂X

(g0

,

g1).

Hence

PLap(︁p ∤ cι,d, p | g1d−1f˜ι′(cι,dmN ))︁ ≤ 3LN (1/3, −5). Summing over all ω(N ) ≤ log2 N primes p | N

and ι ∈ {1, 2} shows

P⊗La2p[︁∃ι : gcd(cι,d, N ) > 1 or gcd(︁g1d−1f˜ι′(cι,dmN ), N )︁ > 1]︁ ≤ LN (1/3, −4.9).

Local goodness and backward path telescoping. Fix q0 ∈ Q0(g0, g1). Call a node valid if it passes all

entry

checks

of

Definition

4.5

and

its

prime

q

lies

outside

Qexc,

and

local ly

good

if

Z˜︁clean

≥

1 2

µnode

(q)

(or

∑︁
a0 ∈Rq0

(g0,g1)

Xa(00)

≥

1 2

µroot

(q0)

at

depth

0).

Because

|Λq,rq

∩ Bq|

≤

⌈Eq2/(31q)⌉

(Lemma

3.6(2))

and every range guard holds automatically for N ≥ N0, the pairs passing the deterministic filter of

AlgNode coincide identically with Aalg of Lemma 3.6(4).

At

any

locally

good

valid

node,

each

trial

accepts

with

probability

at

least

µnode (q ) 2|Λq,rq ∩Bq |

≥

LN (1/3,2.00) 2⌈Eq2/(31q)⌉

.

Exhausting Ttry(q) trials or hitting any internal proposal/coin cap has probability at most e−4(ln N)2.

Conditioned

on

no

timeout,

each

a

∈

Aalg

is

chosen

with

probability

Xa /Z˜︁alg

≤

2 µnode

(q)

Xa

,

falling

inside

Aalg \ Aclean

with

probability

at

most

5LN (1/3,1.50)

1 2

µnode (q )

≤

LN (1/3, −0.50)

(Lemma

3.6(4)).

Moreover, if node t picks at∗ ∈ Aclean without triggering Esk(at∗)—and at t = 0, no p1 ∈ (B, Y2]

divides gcd(f1(a0∗), f2(a0∗)), which for each p1 ∤ b∗0 has conditional probability ≤ 3LN (1/3, −5) over

c˜(2) by Lemma 4.2(2),(4) using the shift 3(g1X − g0Y )uY d−1 since p1 ∤ q0nrat = a∗0g1 − b∗0g0—then

every candidate child (ιt+1, pt+1, rt+1) (even without filtering on pt+1 ∤ cιt+1,d) is valid and satisfies

every hypothesis of Lemma 4.4(1).

Consequently, on B˜︁c2ore ∩ {q0 ∤ c1,dc2,d}, the event DescentTree(q0) = FAIL implies that for some r ∈ {0, . . . , rmax}, along a valid chain q0 −a→0∗ · · · −a−r∗−−→1 (ιr, pr, rr) with each at∗ ∈ Aclean, node r either fails local goodness, times out, picks ar∗ ∈ Aalg \ Aclean, or picks ar∗ ∈ Aclean and triggers Esk(ar∗) (or cross-divisibility at r = 0). Relaxing the child filter p′ ∤ cs,d makes the set of ≤ log2 N candidate children at each step t a deterministic function of (at∗, f1(at∗), f2(at∗)). Conditioned on (f1(at∗), f2(at∗))rt=−01—which defines a slice Ur,1 × Ur,2 intersecting B˜︁c2ore, noting that pr | yr∗−1,ιr automatically enforces fc˜(rr, 1) ≡ 0 (mod pr)—Lemma 4.4(1),(2) bound the conditional failure probability at node r by e−25(ln ln N)2 + e−4(ln N)2 + LN (1/3, −0.50) + 2LN (1/3, −0.4) ≤ 2e−25(ln ln N)2 .

Telescoping backwards over t = r − 1, . . . , 0 via the tower property—using candidate-child count

≤ log2 N , monotonicity of the core-nonemptiness events {Ut,ι ∩ B˜︁core ̸= ∅}, and the smoothnesscancelling bound

∑︂
at∗ ∈Aclean

2 µt

E[︁Xat∗

⃓ ⃓

(f1(as∗), f2(as∗))s<t]︁

≤

2(︁1

+

e−26(ln ln N )2 )︁

<

3

from Lemma 4.4—yields

[︂

]︂

E ⊗2
PLap

1B˜︁c2ore (︁1q0|c1,dc2,d + ωPtrree[DescentTree(q0) = FAIL])︁

rmax
≤ 6LN (1/3, −5) + ∑︂ (3 log2 N )r · 2e−25(ln ln N)2 ≤ e−23(ln ln N)2 .

r=0

Since

e−23(ln ln N )2

≪

(ln N )−6,

summing

over

q0

∈

Q0(g0, g1)

gives

E ⊗2
PLap

[1B˜︁c2ore

|Q0(g0,

g1

)

\

Qgood

|]

≤

(ln N )−4|Q0(g0, g1)|. Applying Markov’s inequality and adding the ¬B˜︁c2ore, gcd, and dTV probabilities

yields

|Qgood|

≥

(

4 5

−

o(1))|P0(g0, g1)|

≥

3 4

|P0(g0,

g1)|

with

probability

at

least

9/10.

40

5 Algebraic Square Certification, 3-Adic Newton Roots, and Fruitfulness

This section supplies the three algebraic pillars that convert descended relations into a nontrivial
congruence of squares modulo N . First, Lemma 5.1 bounds the enlarged square-obstruction group VA′ ι/(Kι×)2 and eliminates all but a 2-dimensional kernel using random degree-1 quadratic characters certified by Stark’s lemma, Landau–Page repulsion, and the effective Chebotarev density theorem.
Second, Lemma 5.2 extracts exact algebraic square roots deterministically via quadratic 3-adic
Newton–Hensel lifting in the unramified extension Z3[θι]. Third, Lemma 5.3 proves that hiding each secret root zm until after Y is computed yields an exact splitting probability of 1 − 21−ω(N) ≥ 1/2.

Lemma 5.1 (Enlarged obstruction group and Stark–Chebotarev square certification). Let N ≥ N0.

For ι be as

∈ in

{S1e,c2t}io, nlet4,fιw=ithfc˜∆˜(ι)ι

satisfy Lemma 4.2(1) := disc(f˜ι) ≠ 0.

with

gcd(cι,d,

N)

=

1,

and

let

Kι,

θι,

Aι,

f˜ι,

γι(a,

b)

(1) Local length away from cι,d. For every primitive pair (a, b) ∈ Z2 and every prime p ∤ cι,d: we have NKι/Q(γι(a, b)) = cιd,−d 1fι(a, b); if p ∤ fι(a, b), then lp,Aι(γι(a, b)) = 0 for all p ∈ Max(Aι)
containing p; and if p | fι(a, b), then p ∤ b, lp,Aι(γι(a, b)) = vp(fι(a, b)) at the unique degree-1 maximal ideal p = (p, θι − (cι,dab−1 mod p)) of Aι, and lp′,Aι(γι(a, b)) = 0 at every other maximal ideal p′ ∋ p of Aι.

(2) Enlarged obstruction group VA′ ι. Define

VA′ ι := {︁x ∈ Kι× : lp,Aι(x) ≡ 0 (mod 2) ∀p ∈ Max(Aι) with char(Aι/p) ∤ cι,d}︁, Hι′ := VA′ ι /(Kι×)2.

Then [x] ∈

Dι Hι′

:= dimF2 (Hι′) \ {0} yields a

≤ 2d log2(|∆˜ ι| + 4) + quadratic extension

d + d log2 cι√,d ≤ L[x] := Kι( x)

(ln N )2, and of degree 2d

every nontrivial class over Q with absolute

discriminant |∆L[x] | ≤ 4dcιd,d|∆˜ ι|d+3.

(3) Adleman character columns and 3-vector certification. Define

{︂ Ich(ι) := (ℓ, s) : ℓ

prime,

1 2

xch

< ℓ ≤ xch,

ℓ ∤ 2N ∆˜ ι,

s ∈ {0, . . . , ℓ − 1}, f˜ι(s) ≡ 0

}︂ (mod ℓ) .

For (ℓ, s) ∈ Ich(ι), setting L := (ℓ, θι − s)OKι, the formula

χ¯ℓ,s([x])

:=

(︃ xℓ− ordL(x) ℓ

mod

L )︃

∈

{±1}

defines

a

group

homomorphism

χ¯ℓ,s

: Hι′

→ {±1}.

For

every

product

x

=

∏︁
ν

γι(aν ,

bν )σν

∈

VA′ ι (σν ∈ {±1}) of primitive pairs whose prime divisors of |fι(aν, bν)| lie in [1, Q0] ∪ {p :

p

|

cι,d},

each

Legendre

symbol

χℓ,s(γι(aν , bν ))

:=

(︁ cι,daν −bν s )︁
ℓ

lies

in

{±1}

and

χ¯ℓ,s([x])

=

∏︁
ν

χℓ,s(γι(aν ,

bν )).

Sampling Lch := 4⌈(Lˆ︁1 + 1)2⌉ + 40 i.i.d. uniform elements (ℓι,j, sι,j) ∈ Ich(ι) (ι ∈ {1, 2}) takes

expected bit operations ≤ LN (1/3, 7) and deterministic space ≤ LN (1/3, 4) (capping outer

proposals at ⌈exp(2Λˆ︁1/3)⌉ and Cantor–Zassenhaus splits at ⌈20d(Lˆ︁1 + 1)2⌉ couples identically

to the uncapped sampler off probability ≤ LN (1/3, −1)). With probability at least 99/100, the

joint kernel E1 × E2 ⊆ H1′ × H2′ of all 2Lch homomorphisms satisfies dimF2(E1 × E2) ≤ 2.

41

Proof.

Proof of

(1).

Writing

f˜ι (X )

=

∏︁d
k=1

(X

−

θι,k )

gives

NKι/Q(γι(a,

b))

=

cdι,−d 1fι(a,

b)

(both

for

b ̸= 0 and for b = 0, a = ±1). Fix a prime p ∤ cι,d and p ∈ Max(Aι) with p ∈ p. If γι(a, b) ∈ p,

then gcd(a, b) = 1 and p ∤ cι,d force p ∤ b, so θι − s0 ∈ p where s0 := cι,dab−1 mod p ∈ {0, . . . , p − 1}.

Hence f˜ι(s0) ≡ 0 (mod p) (so p | fι(a, b)), and p = (p, θι − s0) uniquely with Aι/p =∼ Fp. Comparing

[Aι,(p)

:

γι(a, b)Aι,(p)]

=

pvp (cιd,−d 1 fι (a,b))

=

pvp(fι(a,b))

with

∏︁
p∋p

(#Aι/p)lp,Aι

(γι

(a,b))

proves

(1).

Proof

of

(2).

The homomorphism VA′ ι

→

∏︁
p|cι,d

∏︁
p∋p

F2

sending x → ↦ (lp,Aι(x) mod 2) has kernel

VAι and target dimension at most d ω(cι,d) ≤ d log2 cι,d. Applying Hadamard’s inequality to

the Sylvester matrix of (fι(X, 1), fι′(X, 1)) yields |∆˜ ι| = c(ι,dd−1)(d−2)| disc(fι(X, 1))| ≤ d3d(2M )d2.

Proposition 2.5(2) therefore gives Dι ≪ d3 ln M ≍ (ln N )5/3(ln ln N )−2/3 < (ln N )2. For [x] ∈ Hι′ \ {0}, factor the fractional ideal xOKι = ab2 with a ⊆ OKι a squarefree integral
ideal and b a nonzero fractional ideal. By Proposition 2.5(1), every prime ideal P | a divides cι,d∆˜ ιOKι, so NKι/Q(a) ≤ cιd,d|∆˜ ι|d. By Minkowski’s theorem, pick a nonzero integral ideal c ⊆ OKι in the ideal class of b with NKι/Q(c) ≤ |∆Kι|1/2 ≤ |∆˜ ι|1/2. Write cb−1 = αOKι (α√∈ Kι×) and set h := √xα2. Then hOKι = (ab2)(c2b−2) = ac2 ⊆ OKι, so h ∈ OKι \ {0} and L[x] = Kι( h). The order OKι[ h] ⊆ OL[x] has relative discriminant dividing 4hOKι = 4ac2, so the relative discriminant ideal DL[x]/Kι divides 4ac2. Thus

|∆L[x] | = |∆Kι |2NKι/Q(DL[x]/Kι ) ≤ |∆Kι |2NKι/Q(4ac2) ≤ 4dcdι,d|∆˜ ι|d+3.

Proof

of

(3).

For

(ℓ, s) ∈ Ich(ι), we have ℓ >

1 2

xch

≫

max(Q0, 2M )

>

cι,d

and ℓ ∤ 2∆˜ ι.

Hence L is

unramified over ℓ (ordL(ℓ) = 1) with OKι/L ∼= Fℓ. For every x ∈ Kι×, xL := xℓ− ordL(x) ∈ OK×ι,L

is multiplicative in x and is a unit square when x ∈ (Kι×)2, so χ¯ℓ,s : Hι′ → {±1} is a well-defined

homomorphism. On any admissible factor γι(aν, bν), ℓ ∤ cιd,−d 1fι(aν, bν) gives ordL(γι(aν, bν)) = 0

and L[x]

=γι(Kaνι(,√bνx)Lm),osdo

L L

= is

cι,daν − bν s ̸≡ unramified in

0 (mod L[x]/Kι

ℓ). and

Moreover, χ¯ℓ,s([x]) =

for −1

[x] ∈ Hι′ \ {0}, 2 | if and only if L is

ordL(x) inert in

implies L[x]/Kι.

To

sample

uniformly

from

Ich(ι),

draw

ℓ

∼

Unif

((

1 2

xch

,

xch]

∩

Z)

and

k

∼

Unif({1, . . . , d}).

Certify ℓ prime deterministically by AKS (Section 2.1) in O((log2 xch)11) ≤ LN (1/3, 6.0) time and

O((log2 xch)7)

≤

LN (1/3, 3.8)

space

(since

κch

=

8 15

gives

7κch

=

56 15

<

3.8),

and

verify

ℓ

∤

2N

and gcd(f˜ι, f˜ι′) = 1 in Fℓ[X] (equivalently ℓ ∤ ∆˜ ι). Compute g(X) := gcd(Xℓ − X, f˜ι(X)) ∈ Fℓ[X]

(rℓ := deg g ≤ d) and factor g(X) = ∏︁rmℓ=1(X − sm) (0 ≤ s1 < · · · < srℓ < ℓ) by Cantor–Zassenhaus

(taking gcd((X + u)(ℓ−1)/2 − 1, g1(X)) for u ∼ Unif(Fℓ), which splits any factor of degree ≥ 2

with

probability

≥

ℓ−3 2ℓ

>

1 3

,

verified

zero-error

by

multiplication).

Output

(ℓ, sk)

if

k

≤

rℓ,

using

deterministic workspace ≤ LN (1/3, 4).

By (2), ln |∆L[x]| ≤ O(d3 ln M ) ≤ (ln N )2, so 10(2d)(ln |∆L[x]|)2 ≤ (ln N )5 ≪ ln xch and

cSt(2d)! ln |∆L[x] |

=

LN (1/3,

1 3

+

o(1))

≪

1 20

ln

xch

(since

1 3

<

8 15

).

Because d is odd, Kι has

no quadratic subfield; hence Stark’s lemma and effective Chebotarev (Proposition 2.6(5)) applied

to

Kι/Kι

yield

|Ich(ι)|

=

(

1 2

+

o(1)) Li(xch)

(ideals

of

degree

≥

2

or

dividing

2N ∆˜ ι

contribute

O(dxc1h/2)). Each sample therefore needs expected O(d ln xch) ≤ LN (1/3, 0.6) proposals, giving total

expected time ≤ LN (1/3, 7) and capped timeout probability ≤ LN (1/3, −1).

Let Eι∗ ⊆ Hι′ \ {0} Proposition 2.6(5)(i),

consist of all classes [x] for which ζL[x](s) has each [x] ∈ Eι∗ produces a quadratic subfield

a real zero F[x] ⊂ L[x]

β[x]

≥1−

20 ln xch

.

By

with ζF[x] (β[x]) = 0.

Because d is odd, Kι ∩ F[x] = Q and L[x] = KιF[x], so distinct classes [x] ∈ Eι∗ determine distinct

fundamental discriminants D[x] = ∆F[x] obeying |D[x]| ≤ |∆L[x]|1/d ≤ exp((ln N )2) =: ZQ. Since

20 ln xch

< cLP/ ln ZQ,

is a subgroup of F2

Landau–Page -dimension at

repulsion (Proposition 2.6(3)) forces |Eι∗| ≤ most 1. For every [x] ∈ Hι′ \ Eιexc, any real

1, so Eιexc := Eι∗ zero β[x] of ζL[x]

∪ {0} obeys

42

β[x]

<1−

20 ln xch

,

so

Li(xcβh[x] ) ≤ (e−20 + o(1)) Li(xch).

Effective

Chebotarev

(Proposition

2.6(5)(ii))

on L[x]/Kι gives

#{︁(ℓ,

s)

∈

Ich(ι)

:

χ¯ℓ,s([x])

=

−1}︁

≥

(︂ 1 4

−

e−19)︂ Li(xch)

>

1 3

|Ich(ι)|.

By a union bound over ι ∈ {1, 2} and [x] ∈ Hι′ \ Eιexc,

Pr[︁∃ι,

∃[x] ∈ Hι′ \ Eιexc : ∀j

≤ Lch,

χ¯ℓι,j ,sι,j

([x])

=

1]︁

≤

2

·

2Dι (︂

2 3

)︂Lch

≤

(︂ 2

32 81

)︂(ln

N)2 (︂ 2 )︂40 3

<

1 100 .

Off this failure event, E1 × E2 ⊆ E1exc × E2exc has F2-dimension at most 2.

Lemma 5.2 (Deterministic 3-adic Newton–Hensel algebraic square Lemma 4.2(1), with monic minimal polynomial f˜ι(X) ∈ Z[X] of θι

root). Let fι = fc˜(ι) (odd degree d ≥ 3).

satisfy Given

Mfac ≥ 0 primitive pairs (aν, bν) ∈ [1, N ]2 (1 ≤ ν ≤ Mfac), set

Mfac
Γ˜︁ := f˜ι′(θι)2 ∏︂ (cι,daν − bν θι) ∈ Aι = Z[θι],
ν=1
Bbit := ⌈︁4d3 log2(2dM ) + Mfac(︁log2(2N ) + d log2(2M ))︁⌉︁.

There is a deterministic algorithm decides whether Γ˜︁ ∈ (Kι×)2 and, if

rsuon,noinugtpiuntsOβˆ((dX3B) b2=it)∑b︁idjt=−o01pˆbejrXatjio∈nsZ[aXnd]

O(d2Bbit) space with |ˆbj | ≤ 2Bbit

that and

βˆ(θι)2 = Γ˜︁ in Z[θι].

Proof. Integrality and Lagrange coefficient bound. Suppose Γ˜︁ = y2 with y ∈ Kι×. Then (y/f˜ι′(θι))2 ∈

Aι ⊆ OKι, so y/f˜ι′(θι) ∈ OKι by integral closure, and y ∈ f˜ι′(θι)OKι ⊆ Z[θι] by Proposition 2.5(2).

Write

y

=

β(θι)

=

∑︁d−1
j=0

bj

θιj

(bj

∈

Z).

Every complex root θι,s of f˜ι satisfies |θι,s| ≤ 1 +

max0≤i<d |cdι,−d 1−icι,i| ≤ (2M )d, whence |f˜ι′(θι,s)| ≤ d(2M )d2 , |β(θι,s)| ≤ d(2M )d2 (2N (2M )d)Mfac/2,

and

|f˜ι′(θι,s)|−1

≤

(d(2M )d2 )d−1

(since

|∆˜ ι|

=

∏︁d
s=1

|f˜ι′(θι,s)|

≥

1).

Lagrange

interpolation

β (X )

=

∑︁d
s=1

β(θι,s)f˜ι′(θι,s)−1

∏︁t̸=s(X

− θι,t)

therefore

implies

|bj |

≤

2Bbit

for

all

0

≤

j

≤

d

− 1.

Initialization in F×3d and quadratic lifting. Because f˜ι(X) mod 3 = h0(X) is monic irreducible of odd degree d over F3, we have Z[θι]/3Z[θι] ∼= F3d, h0′ (θ¯ι) ≠ 0, and cι,daν −bνθ¯ι ≠ 0 for all ν (Lemma 4.2(1)). Thus α0 := Γ˜︁ mod (3, h0) lies in F3×d. Check α0(3d−1)/2 = 1 in F3×d (else output NOT_SQUARE). Since d is odd, 4 | (3d + 1), so β0 := α0(3d+1)/4 ∈ F3×d obeys β02 = α0, and γ0 := (2β0)3d−2 ∈ F3×d obeys γ0(2β0) ≡ 1 (mod 3, f˜ι).
Let K ∈ N be minimal with 32K > 2Bbit+2, compute ΓK (X) := Γ˜︁ mod (32K , f˜ι), and iterate for

k = 0, . . . , K − 1:

γk+1 := γk(2 − 2βkγk) mod (32k , f˜ι),

βk+1 := (︁βk + (ΓK − βk2)γk+1)︁ mod (32k+1 , f˜ι).

We verify by induction on k ≥ 0 that βk2 ≡ ΓK (mod 32k , f˜ι) and 2βkγk ≡ 1 (mod 32max(0,k−1) , f˜ι). The base k = 0 holds by construction. Given step k, since 2 · 2max(0,k−1) = 2max(1,k) ≥ 2k, we have 1 − 2βkγk+1 ≡ (1 − 2βkγk)2 ≡ 0 (mod 32k , f˜ι), so 2βkγk+1 ≡ 1 (mod 32k , f˜ι). Consequently,

βk2+1 − ΓK ≡ (βk2 − ΓK )(1 − 2βkγk+1) + (ΓK − βk2)2γk2+1 ≡ 0 (mod 32k+1 , f˜ι),

and 2βk+1γk+1 ≡ 2βkγk+1 ≡ 1 (mod 32k , f˜ι), completing the induction.

43

Uniqueness,

exact

certification,

and

complexity.

Let

βˆ(X )

=

∑︁d−1
j=0

ˆbj X j

be

the

balanced

represen-

tative of βK with |ˆbj| ≤ (32K − 1)/2. In the unramified local domain Z3[X]/(f˜ι) with maximal

ideal (3), any true root β(θι)2 = Γ˜︁ satisfies (β − βˆ)(β + βˆ) ≡ 0 (mod 32K ); since 3 ∤ 2βˆ, this forces

β

≡ ±βˆ

(mod 32K ),

and

|bj|, |ˆbj|

<

1 2

32K

forces

β(X) = ±βˆ(X)

in

Z[X ].

Finally,

compute

Γ˜︁ (X )

sequentially in Z[X]/(f˜ι) and test |ˆbj| ≤ 2Bbit and βˆ(X)2 ≡ Γ˜︁(X) (mod f˜ι), returning βˆ(X) if true

and NOT_SQUARE otherwise. Each linear-factor update multiplies O(d) coefficients of O(Bbit) bits by

O(ln N + d ln M )-bit integers, taking total time O(d3Bb2it) and space O(d2Bbit).

Lemma 5.3 (Transcript-symmetric Dixon congruence-of-squares fruitfulness). Let N ≥ 15 be an

odd integer with k := ω(N ) ≥ 2 distinct prime divisors, put GN := (Z/N Z)×, and let Mcap ∈ N.

Draw z1, . . . , zMcap independently from Unif(GN ), and set wm := zm2 mod N (1 ≤ m ≤ Mcap). Let

Bblind be any randomized procedure taking (N, w1, . . . , wMcap) and an independent random string ω′, returning either FAIL or a pair (T, Y ) with ∅ ̸= T ⊆ {1, . . . , Mcap} and Y ∈ GN satisfying

Y2

≡

∏︁
m∈T

wm

(mod

N ).

Putting

Z

:=

∏︁
m∈T

zm

mod N ,

for

every

(w1, . . . , wMcap , ω′)

on

which

Bblind outputs (T, Y ),

Pr [︁1
z1,...,zMcap

<

gcd(Z

−

Y, N)

<

N

⃓ ⃓

w1, . . . , wMcap , ω′]︁

=

1 − 21−k

≥

1 2

.

Proof. Condition on any fixed (w1, . . . , wMcap, ω′) for which Bblind outputs (T, Y ); then (T, Y ) is

fixed and T ̸= ∅. Because x →↦ x2 mod N is a group homomorphism GN → QN with kernel

µ2(Z/N Z) := {ε ∈ GN : ε2 ≡ 1 (mod N )}, conditioned on (w1, . . . , wMcap, ω′) the variables

z1, . . . , zMcap remain mutually independent, each uniform on its µ2(Z/N Z)-coset {x ∈ GN : x2 ≡ wm

(mod N )}. Pick m∗ ∈ T and condition further on (zm)m∈T \{m∗}. As zm∗ traverses its coset uniformly,

ε := ZY −1 mod N traverses µ2(Z/N Z) uniformly.

By

the

Chinese

remainder

theorem,

GN

=∼

∏︁k
i=1

(Z/pei i

Z)×

with

each

pi

odd,

so

µ2(Z/pei i Z)

=

{±1} and |µ2(Z/N Z)| = 2k. Whenever ε ∈ µ2(Z/N Z) \ {1, −1} (probability 1 − 21−k ≥ 1/2),

there exist indices i, j with ε ≡ 1 (mod piei) (giving piei | (Z − Y )) and ε ≡ −1 (mod pjej ) (giving

pjej ∤ (Z − Y ) since pj is odd and pj ∤ Y ). Thus 1 < pei i ≤ gcd(Z − Y, N ) < N .

6 Complete Algorithm and Proof of Theorem 1.1
We now assemble all components into a single uniform zero-error Las Vegas multitape Turing machine M (Definition 6.1) and prove Theorem 1.1 in four steps: zero-error finite termination on all N ≥ 2, worst-case deterministic workspace LN [1/3, 40], constant outer-phase success probability > 1/3, and strong-induction expected runtime LN [1/3, 105].
Definition 6.1 (The uniform Las Vegas factoring machine M). Define two mutually recursive zero-error procedures on a uniform probabilistic multitape Turing machine: Factor(N ) (which takes any integer N ≥ 2 and returns its sorted certified prime-power factorization) and SingleSplit(N ) (which takes any odd composite non-prime-power integer N > Nalg free of prime factors ≤ B and returns a certified divisor 1 < d∗ < N ).
Procedure Factor(N ): (1) If N ≤ Nalg = 210000, factor N completely by deterministic trial division up to N , certify each prime factor by AKS, check that the product equals N , and return. (2) Strip off 2v2(N). Initialize a worklist W := {N/2v2(N)} (if > 1) and a multiset O of certified primes holding v2(N ) copies of 2. While W ≠ ∅, pop an element N1 ∈ W:

44

• Extract N1 = N2k2 deterministically (Section 2.1; k2 ∈ N, N2 ≥ 3 not a perfect power). Test N2 by AKS; if prime, insert k2 copies of N2 into O and continue.

• If N2 ≤ Nalg, set d∗ := min{t ≥ 3 : t | N2}. Otherwise compute B = B(N2)

(Definition 2.7) and trial-divide N2 by all odd 3 ≤ t ≤ min(B, N2 − 2). If a divisor

1 < d∗ < N2 is found, push k2 copies of d∗ and k2 copies of N2/d∗ onto W and continue.

• Otherwise invoke d∗ ← SingleSplit(N2), verify deterministically that 1 < d∗ < N2 and

d∗ | N2, and push k2 copies of d∗ and k2 copies of N2/d∗ onto W.

(3) Sort and group O as p1e1 · · · pekk , verify AKS primality of each pi and exact multiplication

∏︁k
i=1

piei

=

N,

and

return.

Procedure SingleSplit(N ): Compute the parameters of Definition 2.7 and test ParamsValid(N ). If ParamsValid(N ) is false, find and return min{t ≥ 3 : t | N } by deterministic trial division. Otherwise, run the randomized outer-phase loop below interleaved step-for-step (1 transition for 1 transition) with a deterministic background thread performing trial division of N by odd integers 3, 5, 7, . . . , N − 2. Whichever thread first finds d∗ ∈ (1, N ) with d∗ | N halts both threads and returns d∗. Each iteration of the outer-phase loop overwrites its phase workspace (capping every elementary uniform-integer draw at ⌈10(Lˆ︁1 + 1)2⌉ attempts and restarting on timeout) and executes five steps:

Step 1. Base pair and polynomial setup. Draw (g0, g1) ∼ Unif(Gbox) (Lemma 4.3; capped at

⌈103(Lˆ︁1 +1)2⌉ proposals), draw a monic irreducible h0 ∈ F3[X] of odd degree d (Section 2.1;

capped at ⌈20d(Lˆ︁1 + 1)2⌉ proposals), and draw c˜(1), c˜(2) independently from Palg via

Lemma 4.2(2) (capping each LLL-box rejection loop at ⌈10(Lˆ︁1 + 1)2⌉ proposals), restarting

the phase gcd(cι,d, N

)onanadnyg∗′ ti:m=egocudt(.g1dS−e1tf˜ι′f(ιcι:,d=mfNc˜)(ι,)N(ι);

= if

1, 2). either

For lies

ι ∈ {1, 2}, compute in (1, N ), return it,

g∗ := and if

either equals N , restart the phase.

Step 2. Factor base and quadratic characters. Enumerate all primes p ≤ B by trial division. For each ι ∈ {1, 2} and each prime p ≤ B with p ∤ cι,d, enumerate all roots s ∈ {0, . . . , p − 1} of f˜ι(s) ≡ 0 (mod p) to build the degree-1 factor base Fι(B) (|Fι(B)| ≤ dπ(B)). Sample 2Lch character pairs (ℓι,j, sι,j) ∈ Ich(ι) (ι ∈ {1, 2}, 1 ≤ j ≤ Lch) via Lemma 5.1(3) (capped at ⌈exp(2Λˆ︁1/3)⌉ proposals and ⌈20d(Lˆ︁1 + 1)2⌉ Cantor–Zassenhaus splits; restart on timeout). Set Drow := 3 + π(B) + |F1(B)| + |F2(B)| + 2Lch and Rtot := Drow + 3.
Step 3. Blinded relation collection and descent. Set Mcap := ⌈8Rtot exp(3.1 Λˆ︁1/3)⌉. For m = 1, . . . , Mcap (stopping early once Rtot relations have been accepted):

(a) Draw zm ∼ Unif({1, . . . , N − 1}). If g∗ := gcd(zm, N ) > 1, return g∗ (note 1 <

g∗ < N ). Store zm ∈ GN in a sealed array not read until Step 5, and compute

wm := zm2 mod N .

(b) Blind smoothing of wm. Run Lagrange–Gauss reduction (Proposition 2.3(1)) on

Lwm = {(x, y) ∈ Z2 : x ≡ wmy (mod N )} to find a shortest nonzero vector (x1, y1)

with x1 > 0. it lies in (1, N

Compute ). Check

2g∗≤:=x1g, cyd1 (≤x1⌊, N12 √)Nan⌋dangd∗′

:= g∗

gcd(y1, = g∗′ =

N 1

), returning either if (else reject m). Call

Factor(x1)

and

Factor(y1),

and

verify

that

x1

=

∏︁
q0∈Am

q0

and

y1

=

∏︁
q0∈Bm

q0

for disjoint r0-element sets Am, Bm ⊆ P0(g0, g1) disjoint from {p : p | c1,dc2,d} (else

reject m).

(c) Tree descent and sign assembly. For each q0 ∈ Am ∪ Bm, run DescentTree(q0) (Definition 4.5; if SPLIT(g∗) is returned, verify and return g∗; if FAIL is returned, abort and reject m). If all 2r0 trees succeed, accept m: assign sign σ = +1 to each

45

root q0 ∈ Am (contributing γ1(a0)+1) and σ = −1 to each root q0 ∈ Bm (contributing

γ1(a0)−1). Inductively, at every child AlgNode(ι, q, rq) entered from a parent whose

side-ι factor carried sign σpar ∈ {±1}, apply 1 ≡ cι,dcι−′,1dφι(γι(a))−1φι′(γι′(a))

(mod N ) with exponent σpar: append (a, −σpar) to side ι and (a, +σpar) to side ι′,

passing −σpar to recursive children on side ι and +σpar to recursive children on side ι′.

Let ((am,ι,ν , bm,ι,ν ), σm,ι,ν )νM=m1,ι (σm,ι,ν ∈ {±1}) be the resulting list on side ι, rep-

resenting

Γm,ι

:=

∏︁Mm,ι
ν=1

γι(am,ι,ν ,

bm,ι,ν )σm,ι,ν

∈

Kι×.

Record

these

lists,

the

integer

exponents em,1, em,2, em,g, (um,p)p≤B ∈ Z satisfying

(︄

)︄

wm ≡ ce1m ,d,1 c2em ,d,2 g1em,g ∏︂ pum,p φ1(Γm,1) φ2(Γm,2)

p≤B

(mod N ),

(6.1)

and the parity vector vm ∈ FD2 row consisting of (em,1, em,2, em,g) mod 2, (um,p mod

2)p≤B, (∑︁M ν=m1,ι lp,Aι (γι(am,ι,ν , bm,ι,ν )) mod 2)p∈Fι(B) (read directly via Lemma 5.1(1)),

and

(1∏︁ ν

) . χℓι,j ,sι,j (γι(am,ι,ν ,bm,ι,ν ))=−1 ι,j

If fewer than Rtot trials are accepted after m = Mcap, restart the outer phase.

Step 4. Linear algebra and 3-adic square roots. Let m1 < · · · < mRtot be the accepted indices. By

deterministic F2 Gaussian elimination on the Drow × Rtot matrix [vm1, . . . , vmRtot ] (Rtot =

Drow + 3), compute 3 linearly independent right-nullspace vectors x(1), x(2), x(3) ∈ F2Rtot.

For

each

nonzero

λ

=

(λ1,

λ2,

λ3)

∈

F32

\

{0}

in

lexicographic

order,

set

x

:=

∑︁3
s=1

λsx(s),

Tx := {mr : xr = 1} ≠ ∅, and

Mm,ι
Γ˜︁x,ι := f˜ι′(θι)2 ∏︂ ∏︂ γι(am,ι,ν , bm,ι,ν )
m∈Tx ν=1

(ι = 1, 2),

and invoke Lemma 5.2 on Γ˜︁x,1 and Γ˜︁x,2. Pick the first λ for which both return

βˆ1(X), βˆ2(X) ∈ Z[X] (restart if none succeeds).

Putting

E˜︁s

:=

∑︁
m∈Tx

em,s

∈

2Z

(s

∈

{1, 2, g})

and

Up

:=

∑︁
m∈Tx

um,p

∈

2Z

(p

≤

B),

compute

in

GN

(︄

)︄

Y := cE1˜︁,1d/2c2E˜︁,2d/2g1E˜︁g/2 ∏︂ pUp/2

p≤B

2 (︄

∏︂ ×

βˆι(cι,dmN ) f˜ι′(cι,dmN )−1

∏︂

)︄ ∏︂ (︁cι,d(am,ι,ν − bm,ι,ν mN ))︁−1 mod N,

ι=1

m∈Tx ν:σm,ι,ν =−1

and

check

gcd(Y, N ) = 1

and

Y2

≡

∏︁
m∈Tx

wm

(mod

N)

(restart

if

either

fails).

Step 5. Unsealing and splitting.

Unseal

(zm)m∈Tx ,

compute

Z

:=

∏︁
m∈Tx

zm

mod N

and

d∗

:=

gcd(Z − Y, N ). If 1 < d∗ < N , return d∗; otherwise restart the outer phase.

Proof of Theorem 1.1. Let N0 > Nalg be the effective threshold of Lemmas 2.8–5.2, enlarged so that all explicit asymptotic inequalities below hold for every N ≥ N0.

Step 1: Zero-error correctness and finite termination on all N ≥ 2. Every prime factor output by

Factor(N )

is

certified

deterministically

by

AKS,

and

∏︁k
i=1

pei i

=

N

is

verified

directly,

ensuring

zero

error. Every call to SingleSplit(N2) receives an odd composite integer N2 > Nalg, so either the

ParamsValid(N2) fallback or the interleaved background trial-division thread halts deterministically

within C0N2(log2 N2)2 transitions on every coin tape ω ∈ {0, 1}N. Because every split replaces N2

46

by proper divisors d∗, N2/d∗ ≥ 3, Factor(N ) calls SingleSplit at most log2 N times and halts deterministically within C1N (log2 N )3 transitions for every N ≥ 2.

Step 2: Deterministic workspace N2 ∈ (N0, N ] (noting LN2(1/3, c)

bound SM(N ) ≤ ≤ LN (1/3, c) and

⌊L12N√[1N/23⌋,

40]. ≤⌊

1 2

I√nside N ⌋):

SingleSplit(N2)

for

any

• Step 1 uses (ln N )O(1) space; Step 2 uses O(dB ln N ) + LN (1/3, 4) ≤ LN (1/3, 19) space

(Lemma 5.1(3)).

• Step 3 stores at most Rtot ≤ 4dB ≤ LN (1/3, 18.1) accepted relations (each holding signed factor lists of length Mm,ι ≤ 2r0 exp((ln ln N )2) by Lemma 4.6(1), exponents, and vm ∈ FD2 row) plus the sealed (zm)m≤Mcap array of at most Mcap log2 N ≤ LN (1/3, 21.3) bits, totaling O(Rt2ot ln N ) ≤ LN (1/3, 37) bits. Each DescentTree call uses stack depth ≤ ⌈J/2⌉ with
O(ln N ) bits per frame, overwritten between calls.

• Step 4 performs Gaussian elimination in O(Rt2ot) ≤ LN (1/3, 37) space and calls Lemma 5.2 with Mfac ≤ Rtot · 2r0 exp((ln ln N )2) ≤ LN (1/3, 18.5) (so Bbit ≤ LN (1/3, 18.6)) in space ≤ LN (1/3, 19).

•

Failed 2≤M

outer

≤

⌊

1 2

√phases overwrite N ⌋ and reuses

the same workspace, and every recursive a single recursive tape segment.

call

Factor(M

)

satisfies

Put Csp := max(1, max2≤M≤N0 SM(M )) (finite and effective by Step 1). In Factor(N ) for N > N0, the worklist W and multiset O occupy O((log2 N )2) bits, and each call to SingleSplit(N2)

overwrites the same tape segment, using at most Csp bits if N2 ≤ N0 and at most LN (1/3, 37.4) +

max2≤M

≤⌊

1 2

√ N

⌋

SM

(M

)

bits

if

N0

<

N2

≤

N.

Consequently,

SM(N )

≤

O(︁(log2

N

)2)︁

+

(︂ max Csp,

)︂ LN (1/3, 37.4) + 2≤Mm≤a⌊ 21x√N⌋ SM(M )

√

for all N > N0.

Since

Csp

≥

1,

O((log2 N )2) + LN (1/3, 37.4)

≤

1 2

F38(N

),

and

F38

(

1 2

N) ≤

F38(N )2−1/3

≤

1 2

F38(N

)

for

all

N

>

N0,

strong

induction

on

N

≥

2

gives

SM(N )

≤

CspF38(N ),

proving SM(N ) ≤ LN [1/3, 38] ≤ LN [1/3, 40].

Step 3: Outer-phase success probability for N ≥ N0. Let N ≥ N0 be odd, composite, not a prime power (ω(N ) ≥ 2), and free of prime factors ≤ B; then ParamsValid(N ) holds by Lemma 2.8.

Preemption by the background thread or any gcd ∈ (1, N ) split immediately succeeds, so it suffices

to lower-bound the probability that the randomized thread finds 1 < d∗ < N .

By Lemmas 4.2(2), 4.3, and 4.6(2), Step 1 finishes without timeout and produces (g0, g1, f1, f2)

satisfying

gcd(cι,df˜ι′(cι,dmN ), N )

=

1

and

|Qgood|

≥

3 4

|P0

(g0,

g1)|

with

probability

≥

9 10

·

9 10

− o(1)

≥

3 4

.

Condition on such a tuple.

By Lemma 5.1(3), Step 2 finishes without timeout and yields

dimF2 (E1

×

E2)

≤

2

with

probability

≥

98 100

;

condition

on

this

event

as

well.

View the Mcap independent capped draws z1, . . . , zMcap from {1, . . . , N − 1} as pre-sampled

(inspected only up to the stopping index of Step 3). All Mcap draws succeed without coin timeout

with probability ≥ 1 − Mcap2−10(ln N)2 = 1 − o(1). Condition on this event and on the unit-

indicator vector u := (1gcd(zm,N)=1)mM=ca1p , and set m0 := min({m ≤ Mcap : um = 0} ∪ {Mcap + 1}).

Conditioned on u, the residues z1, . . . , zm0−1 are exact i.i.d. samples from Unif(GN ), independent of all blind-smoothing and descent coins ω′.

By

For each 1 ≤ m ≤ m0 − 1, apply Proposition 2.3(2) Lemma 2.8(1) and Proposition 2.6(1), MQ = |Qgood|

with s = 1

≥

3Q0 10 ln Q0

≥

∈ QN 8r0 ≥

and Q 16, Q0r0

= ≤

Q21 √goNod,.

Q02r0

≥

1 8

N

,

(︁2r0)︁(︁MQ)︁
r0 2r0

≥

(

Q0 4r0 ln

Q0

)2r0

,

and

1 |QN |

=

2ω(N ) φ(N )

= N −1+o(1). √

Hence (x1, y1) factors

into

disjoint

r0-subsets

Am, Bm

⊆

Qgood

(so

2

≤

x1, y1

≤

⌊

1 2

N ⌋) with probability at least

47

1 8

(4r0

ln

Q0)−2r0

− N −1/2+o(1)

≥

LN (1/3, −3.05).

Because Factor has zero error, its returned

factorizations depend solely on wm. Given Am, Bm ⊆ Qgood, all 2r0 calls to DescentTree succeed

simultaneously with probability at least 1 − 2r0(ln N )−2

≥

3 4

by the union bound.

Thus, when

m0 = Mcap + 1, each trial m succeeds (or splits N directly) independently with probability

≥

3 4

LN

(1/3,

−3.05)

≥

2 exp(−3.1 Λˆ︁1/3),

giving

E[Sacc]

≥

16Rtot

and

Pr[Sacc

<

Rtot

|

u]

≤

16 152 Rtot

<

1 100

by

Chebyshev’s

inequality.

Suppose Rtot relations are accepted within {1, . . . , m0−1} without an earlier direct split. For every

accepted relation m, every ι ∈ {1, 2}, and every prime p > B with p ∤ cι,d, each degree-1 maximal ideal

p = (p, θι − (cι,drp mod p)) receiving an odd valuation σparvp(C) spawned a child AlgNode(ι, p, rp)

whose accepted pair a ∈ Λp,rp ∩ Bp satisfied fι(a) = pCι with P +(Cι) ≤ y(j) < p. By Lemma 5.1(1), this child contributes −σparlp,Aι(γι(a)) = −σpar at p and 0 at every other p′ ∋ p, leaving even total

valuation σpar(vp(C) − 1); degree-> 1 ideals over p ∤ cι,d have lp′,Aι(γι(a)) = 0 identically. Hence

ΓTx,ι

:=

∏︁
m∈Tx

Γm,ι

∈

VA′ ι

for

every

x

=

∑︁3
s=1

λsx(s)

,

and

the

map

λ

↦→

([ΓTx,1], [ΓTx,2])

is

an

F2-linear homomorphism F32 → E1 × E2.

Since dimF2(E1 × E2) ≤ 2 < 3, some nonzero λ∗ ∈ F23 \ {0} maps to (0, 0), giving ΓTx,ι ∈ (Kι×)2

and hence

(︄

)︄2

Γ˜︁x,ι = f˜ι′(θι) ∏︂

∏︂ γι(am,ι,ν , bm,ι,ν ) ΓTx,ι ∈ (Kι×)2

m∈Tx ν:σm,ι,ν =−1

(ι = 1, 2).

By Lemma 5.2, Step 4 deterministically returns βˆ1, βˆ2 ∈ Z[X] with βˆι(θι)2 = Γ˜︁x,ι. Every factor

inverted in Y

is coprime to N , so applying φ1, φ2

to (6.1) yields Y

∈ GN

with

Y

2

≡

∏︁
m∈Tx

wm

(mod N ). Because Steps 3–4 prior to index m0 inspect only (w1, . . . , wm0−1) and ω′, Lemma 5.3

gives

conditional

split

probability

1 − 21−ω(N)

≥

1 2

.

On

the

other

hand,

if

m0

≤

Mcap

and

fewer

than

Rtot relations are accepted before m0, then trial m0 immediately returns gcd(zm0, N ) ∈ (1, N ) with

probability

1.

Thus,

for

every

u,

the

conditional

split

probability

is

at

least

99 100

·

1 2

.

Overall,

each

outer

phase

splits

N

independently

with

probability

at

least

3 4

·

98 100

·

99 100

·

1 2

− o(1)

>

1 3

,

terminating

in at most 3 expected phases.

Step 4: Strong-induction expected runtime bound Eω[TM(N ; ω)] ≤ LN [1/3, 105]. Set Ctime := max(1, max2≤M≤N0 Eω[TM(M ; ω)]) < ∞ (effective by Step 1). We prove

Eω[︁TM(N ; ω)]︁ ≤ Ctime (log2 N ) F104(N ) (∀N ≥ 2)

by strong induction on N . The base range 2 ≤ N ≤ N0 is immediate. Fix N > N0 and assume the

bound for all 2 ≤ M < N .

In Factor(N ), splitting a composite worklist item N1 = N2k2 into k2 copies of d∗ and k2 copies

of

N2/d∗

decreases

the

nonnegative

potential

∑︁
x∈W

(Ω(x)

−

1)

≤

Ω(N ) − 1

<

log2 N

by

2k2 − 1

≥

1.

Hence SingleSplit is called at most Ω(N ) − 1 < log2 N times, and at most 2Ω(N ) − 1 < 2 log2 N

worklist items are ever popped. For every worklist item N2 ≤ N , since Λ1/3(N2) ≤ Λ1/3(N )

and |Λˆ︁ 1/3 − Λ1/3| ≤ 2−20, we have B(N2) ≤ e18·2−19B(N ) + 2 ≤ 2B(N ). Across all < 2 log2 N

worklist items, preprocessing, perfect-power tests, AKS certifications, and trial divisions up to

B(N2) ≤ 2B(N ) cost at most LN (1/3, 19), and calls to SingleSplit(N2) with N2 ≤ N0 cost at

most

Ctime.

It

therefore

suffices

to

show

E[TSingleSplit(N )]

≤

1 2

CtimeF104(N

)

for

every

valid

input

N > N0.

Uniformly over all tuples (g0, g1, f1, f2), one outer phase of SingleSplit(N ) has expected cost:

• Steps 1 and 2: Step 1 uses (ln N )O(1) bit operations; enumerating Fι(B) uses O(dB2(ln N )2) ≤ LN (1/3, 36.5); character sampling in Step 2 uses ≤ LN (1/3, 8) (Lemma 5.1(3)); total ≤ LN (1/3, 37).

48

• Step 3 (smooth-ratio calls): A√t most Mcap ≤ LN (1/3, 21.15) iterations, each calling Factor on

at most two 82.56, each

integers in call costs

[2, at

⌊

1 2

N ⌋]. By the

most Ctime(log2

induction

N

)F104

(

1 2

√hypothesis and 104·2−1/3 = 82.5448 . . . N ) ≤ CtimeLN (1/3, 82.56), totaling

< at

most 2McapCtimeLN (1/3, 82.56) ≤ CtimeLN (1/3, 103.72).

• Step 3 (descent trees): At most 2r0Mcap calls to DescentTree, each visiting at most exp((ln ln N )2) nodes (Lemma 4.6(1)), running at most Ttry ≤ LN (1/3, 2.05) trials per node, and calling Factor on at most r + 3 ≤ ln ln N integers in [2, N 1/10] per trial. By the induction hypothesis and 104 · 10−1/3 < 48.28, each call costs at most CtimeLN (1/3, 48.30), totaling at
most CtimeLN (1/3, 21.15 + 2.05 + 48.30 + 0.1) = CtimeLN (1/3, 71.60).
• Steps 4 and 5: Gaussian elimination takes O(Rt3ot) ≤ LN (1/3, 55), at most 14 invocations of Lemma 5.2 take ≤ LN (1/3, 38), and evaluating Y, Z, gcd(Z − Y, N ) takes ≤ LN (1/3, 19).

Multiplying by 2 for step-for-step interleaving with background trial division and by at most 3

expected outer phases (Wald’s identity) yields

E[︁TSingleSplit(N )]︁

≤

6CtimeLN (1/3, 103.75)

≤

1 2

CtimeF104

(N

),

closing the strong induction and proving Eω[TM(N ; ω)] ≤ Ctime(log2 N )F104(N ) ≤ LN [1/3, 104] ≤ LN [1/3, 105] for all N ≥ 2.

A Proofs of Auxiliary Lattice and Order Propositions

This appendix provides complete, self-contained proofs of Propositions 2.2–2.5.

Proof of Proposition 2.2. Part (1). Consider the homomorphism Zn → Z/N Z sending (h0, . . . , hn−1)

to

∑︁n−1
s=0

hs

msN

mod

N.

It

is

surjective

(as

(a, 0, . . . , 0)

→ ↦

a

mod

N)

with

kernel

Λn,

so

[Zn

:

Λn]

=

det(Λn) = N .

Put w :=

1 N

(1,

mN

,

.

.

.

,

mnN−1)

∈

Rn.

Since ⟨w, h⟩ ∈ Z for all h ∈ Λn, we have

Zn + Zw ⊆ Λ∗n. Because uw ∈ Zn ⇐⇒ N | u, we obtain

[Zn + Zw : Zn] = N = det(Λn∗ )−1 = [Λ∗n : Zn],

and therefore Λn∗ = Zn + Zw.

Take any y ∈ Λn∗ \ {0}.

If

y

∈

Zn,

then

∥y∥∞

≥

1

>

1 4G

.

Otherwise y = z + uw with

z

∈ Zn

and

u ∈ {1, . . . , N − 1}.

Suppose for

contradiction

that ∥y∥∞

<

1 4G

.

Set

ts

:= N ys ∈ Z

(0 ≤ s ≤ n − 1);

then ts ≡ umNs

(mod N ) and |ts| <

N 4G

<

N 2

.

For each 0 ≤ s ≤ n − 2,

we have

g1ts+1 − g0ts

≡

umNs (g1mN

− g0)

≡

0

(mod

N)

and

|g1ts+1 − g0ts|

<

2G ·

N 4G

+ 2G ·

N 4G

=

N,

forcing

g1ts+1 = g0ts in Z. Induction yields g1n−1tn−1 = g0n−1t0. Since gcd(g0n−1, g1n−1) = 1, we get g1n−1 | t0;

combined with |t0| < N/2 < g1n−1, this forces t0 = 0 and u ≡ 0 (mod N ), a contradiction. Hence

∥y∥∞

≥

1 4G

.

Now let (b1, . . . , bn) be any (3/4)-LLL-reduced basis of Λn, and put yn := bn∗ /∥bn∗ ∥22. Since

bn∗ is orthogonal to b1, . . . , bn−1 and ⟨yn, bn⟩ = 1, we have yn ∈ Λ∗n \ {0}, so ∥bn∗ ∥2 = ∥yn∥2−1 ≤

∥yn∥∞ −1 ≤ 4G. Because ∥bm∗ ∥22 ≤ 2∥bm∗ +1∥22, downward induction gives ∥b∗m∥22 ≤ 2n−m(4G)2 for

1 ≤ m ≤ n. Using |µj,m| ≤ 1/2, we obtain for every 1 ≤ j ≤ n,

j−1
∥bj ∥22 = ∥bj∗∥22 + ∑︂ µ2j,m∥b∗m∥22

m=1

≤

(︃ 2n−j

+

1 4

(︁2n

−

)︃ 2n−j+1)︁ (4G)2

=

(︁2n−2

+

2n−j−1)︁(4G)2

≤

2n−1(4G)2,

49

so ∥bj ∥2 ≤ 2(n+3)/2G.

Every z ∈ Pn satisfies ∥z∥∞ ≤ ∥z∥2 ≤

1 2

∑︁n
j=1

∥bj

∥2

≤

n2(n+1)/2G,

and

Voln(Pn) = det(Λn) = N .

Part (2). Apply part (1) with n = d0 (using g1d0−1 > N/2) to obtain Pd0 with Vold0(Pd0) = N

and supz∈Pd0 ∥z∥∞ ≤ η = d02(d0+1)/2G. Since d0 ≥ 2 and G ≥ 2, we have η > 11 > 1. Note that

Ld0,N (rN )

=

c(0)

+ Λd0

with

c(0)

:=

(rN , 0, . . . , 0),

and

set

B0(r)

:=

∏︁d0−1
i=0

[Ai

−

r, Bi

+ r].

Tile Rd0 by the disjoint translates c + Pd0 (c ∈ Ld0,N (rN )) and also by the unit cubes z +

[−1/2, 1/2)d0

(z

∈

Zd0 ).

Since

1 2

<

η:

• every c ∈ Ld0,N (rN ) ∩ B0 has c + Pd0 ⊆ B0(+η), and every z ∈ Zd0 with (z + [−1/2, 1/2)d0) ∩ B0(+η) ≠ ∅ lies in B0(+2η), giving N |Ld0,N (rN ) ∩ B0| ≤ Vold0 (B0(+η)) ≤ |Zd0 ∩ B0(+2η)|;
• conversely, (Zd0 ∩ B0(−2η)) + [−1/2, 1/2)d0 ⊆ B0(−η), and every x ∈ B0(−η) lies in c + Pd0 for a unique c ∈ Ld0,N (rN ) ∩ B0, giving |Zd0 ∩ B0(−2η)| ≤ Vold0 (B0(−η)) ≤ N |Ld0,N (rN ) ∩ B0|.

Write Wi := Bi − Ai ≥ Wmin ≥ 16d0η. For each coordinate i, |[Ai − 2η, Bi + 2η] ∩ Z| ≤ Wi + 1 + 4η ≤

(Wi + 1)e4η/Wmin .

Setting

x

:=

4d0η Wmin

≤

1 4

,

we

have

ex − 1

≤

x

∑︁∞
m=0

4−m

=

4 3

x

=

16d0η 3Wmin

,

so

|Zd0

∩ B0(+2η)|

≤

M0(1 +

16d0η 3Wmin

).

Similarly, since η > 1 and Wi > 4η, |[Ai + 2η, Bi − 2η] ∩

Z|

≥

Wi

−

4η

−

1

=

(Wi

+

1)

−

(4η

+

2)

≥

(Wi

+

1)(1

−

6η Wmin

),

so

Bernoulli’s

inequality

yields

|Zd0

∩ B0(−2η)|

≥

M0(1 −

6d0η Wmin

).

Dividing

by

N

gives

(2).

Proof of Proposition 2.3. Part (1). Order the input basis so ∥w1∥2 ≤ ∥w2∥2, and repeat: set

k

:=

⌊⟨w1, w2⟩/∥w1∥22 +

1 2

⌋

∈

Z

and

w2′

:=

w2 − kw1,

so

|⟨w1, w2′ ⟩|

≤

1 2

∥w1∥22

.

If

∥w2′ ∥2

≥

∥w1∥2,

halt

and return (w1, w2′ ); otherwise swap (w1, w2) ← (w2′ , w1) and continue.

Suppose

a

non-halting

step

satisfies

∥w2′ ∥22

>

1 3

∥w1

∥22.

In

the

immediately

following

iteration,

|⟨w2′ , w1⟩| ≤

1 2

∥w1∥22

<

3 2

∥w2′ ∥22,

so

the

next

rounding

integer

k′

lies

in

{−1, 0, 1}.

If

k′

= 0,

then

∥w1∥2 > ∥w2′ ∥2 halts immediately; if k′ = ±1, then w1′ := w1 − k′w2′ obeys ∥w1′ ∥22 = ∥w1∥22 −

2|⟨w1, w2′ ⟩| + ∥w2′ ∥22 ≥ ∥w2′ ∥22 (since 2|⟨w1, w2′ ⟩| ≤ ∥w1∥22), which also halts immediately. Hence every

non-final

swap

shrinks

∥w2′ ∥22

≤

1 3

∥w1

∥22,

capping

the

iteration

count

at

2 + log3(B02).

All

vectors

remain bounded in norm by B0, so each step takes O((ln B0)2) bit operations and O(ln B0) space,

giving total time O((ln B0)3) and space O(ln B0).

For any reduced basis (v1, v2), we have |⟨v1, v2⟩| ≤

1 2

∥v1∥22

≤

1 2

∥v1∥2∥v2∥2.

By the AM–GM

inequality,

|x1x2| ∥v1∥2∥v2∥2

≤

1 2

(︁x12∥v1∥22

+

x22∥v2∥22)︁,

and

therefore

∥x1v1

+

x2v2∥22

≥

x12∥v1∥22

+

x22∥v2∥22

−

|x1x2| ∥v1∥2∥v2∥2

≥

1 2

(︁x21∥v1∥22

+

x22∥v2∥22)︁.

Now take any integers x1, x2 with x2 ̸= 0:

• if x1 = 0, then ∥x2v2∥2 ≥ ∥v2∥2; • if |x1| ≥ |x2| ≥ 1, then 2|⟨v1, v2⟩| ≤ ∥v1∥22 yields ∥x1v1 + x2v2∥22 ≥ x22∥v2∥22 + |x1|(|x1| −
|x2|)∥v1∥22 ≥ ∥v2∥22; • if |x2| > |x1| ≥ 1, then |x1x2| − x12 > 0 and ∥v1∥22 ≤ ∥v2∥22 yield ∥x1v1 + x2v2∥22 ≥ x22∥v2∥22 −
(|x1x2| − x21)∥v1∥22 ≥ (x22 − |x1x2| + x12)∥v2∥22 ≥ ∥v2∥22.

Thus every vector in Λ \ Zv1 has norm ≥ ∥v2∥2, while every nonzero vector in Zv1 has norm

≥ ∥v1∥2. This proves ∥v1∥2 = λ1(Λ) and ∥v2∥2 = λ2(Λ). Finally, det(Λ)2 = ∥v1∥22∥v2∥22 − ⟨v1, v2⟩2 ∈

[

3 4

∥v1∥22∥v2∥22,

∥v1∥22∥v2∥22].

Part (2). Because N is odd, GN /QN is an elementary abelian 2-group of order 2ω(N). For disjoint

r0-element

subsets

A, B

⊆

Q,

(∏︁p∈A p)(∏︁q∈B q)−1

∈

QN

holds

if

and

only

if

∏︁
p∈A⊔B

p

∈

QN .

Each

2r0-element

subset

U

⊆

Q

splits

into

(︁2r0)︁
r0

ordered

pairs

(A, B),

so

letting

N (Q, r0)

denote

50

the number of ordered disjoint pairs (A, B) with (∏︁p∈A p)(∏︁q∈B q)−1 mod N ∈ QN , character orthogonality on GN /QN gives

N (Q, r0)
(︁2r0)︁
r0

=

1 |GN /QN |

∑︂
χ∈Gˆ N /︂QN

∑︂ ∏︂
U ⊆Q p∈U |U |=2r0

χ(p).

The trivial character χ = 1 contributes (︁M2rQ0 )︁. Fix any nontrivial χ ∈ GˆN /︂QN , list (χ(p))p∈Q as w =

(w1, . . . , wMQ) ∈ {+1, −1}MQ,

and

put

e2r0 (w)

:=

∑︁
|U |=2r0

∏︁
i∈U

wi.

Let

M+

:= #{i : wi

= +1},

M− := MQ − M+, s1 := M+ − M−, K := min(M+, M−) = (MQ − |s1|)/2, and ϵ := +1 if s1 ≥ 0

else −1. In Z[Z],

MQ
∑︂ ek(w)Zk = (1 + Z)M+ (1 − Z)M− = (1 − Z2)K (1 + ϵZ)|s1|.
k=0

Extracting the coefficient of Z2r0 (using ϵ2r0−2j = +1) gives e2r0(w) = ∑︁jr0=0(−1)jaj with aj :=

(︁K)︁(︁ |s1| )︁
j 2r0−2j

≥

0:

√

• Case 1: |s1| ≥ 2r0 + 2r0 MQ. If aj+1 > 0 (0 ≤ j ≤ r0 − 1), then aj > 0 and

aj+1 aj

=

K −j j+1

·

(2r0 − 2j)(2r0 − 2j − 1) (|s1| − 2r0 + 2j + 2)(|s1| − 2r0 + 2j

+ 1)

≤

MQ 2

·

4r02 (|s1| − 2r0)2

≤

1 2

<

1.

Hence aj+1 ≤ aj for all j, and pairing adjacent terms gives e2r0(w) = ∑︁⌊h(=r00−1)/2⌋(a2h −

a2h+1) + 12|r0 ar0 ≥ 0. √

√

√

• Case 2: |s1| < 2r0 + 2r0 MQ. Since MQ ≥ 16, we have MQ ≥ 4, so |s1| < 3r0 MQ. Using

(︁n)︁
k

≤

nk/k!,

|e2r0 (w)|

≤

r0
∑︂
j=0

Kj j!

·

(3r0

√ MQ

)2r0

−2j

(2r0 − 2j)!

≤

(︃ ∞ MQr0 ∑︂
j=0

1 j!

)︃(︃ ∞ ∑︂
ν=0

(3r0)ν ν!

)︃

=

MQr0

e3r0+1.

Thus

e2r0 (w)

≥

−MQr0 e3r0+1

for

every

nontrivial

χ,

yielding

N (Q, r0)

≥

(︁2rr00)︁(

|GN

1 /QN

|

(︁MQ
2r0

)︁

−

MQr0 e3r0+1).

As t varies valid pairs (A,

uniformly over GN ,

B),

put

u

:=

∏︁
p∈A

p

z= and

st2 mod N is uniform on

v

:=

∏︁
q∈B

q.

Then

gcd(u,

QN . v) =

For 1, 1

each of the ≤ u, v ≤ Q0r0

N (Q√, r0)

≤

1 2

N,

and zA,B := uv−1 mod N ∈ QN . The map (A, B) ↦→ zA,B is injective: if u1v1−1 ≡ u2v2−1 (mod N ),

then

N

|

(u1v2

− u2v1)

with

|u1v2

− u2v1|

<

1 4

N

,

forcing

u1v2

=

u2v1,

hence

(u1, v1)

=

(u2, v2)

and (A1, B1) = (A2, B2) by coprimality and unique prime factorization. Moreover, whenever

z = zA,B, (u, v) ∈ Lz \ {(0, 0)} has ∥(u, v)∥2 ≤ √︁N/2. Any shortest nonzero vector (x1, y1) of Lz

satisfies ∥(x1, y1)∥2 ≤ √︁N/2 and x1v − y1u ≡ 0 (mod N ). By Cauchy–Schwarz, |x1v − y1u| ≤

∥(x1, y1)∥2∥(v, −u)∥2 ≤ N/2 < N , forcing x1v = y1u. Since gcd(u, v) = 1 and ∥(x1, y1)∥2 ≤

∥(u, v)∥2, normalizing x1 > 0 gives (x1, y1) = (u, v). Dividing N (Q, r0) by |QN | and using |GN /QN |·

|QN | = φ(N ) finishes the proof.

Proof of Proposition 2.4. Reversing i ↔ n − i swaps (a, −b) with (−b, a), so we may assume

|b| = C ≥ |a| ≥ 1.

For

0

≤

k

≤

n,

let

q˜︁k

be

the

density

of

∑︁k
i=0

Uiai(−b)k−i

and

qk(z)

:=

Pr[∑︁ik=0 wiai(−b)k−i = z].

First,

q˜︁0

=

1 2W0

1[−W0

,W0]

is

even,

nonincreasing

on

[0, ∞),

and

bounded

by

1 2W0

.

For k ≥

1,

q˜︁k(x)

=

1 2W0|b|

∫︁ W0
−W0

q˜︁k−1((x

−

akt)/(−b))

dt

is

continuous.

Because (1[−s1,s1] ∗ 1[−s2,s2])(x) =

51

max(0, min(x+s1, s2)−max(x−s1, −s2)) is even and nonincreasing on [0, ∞), layer-cake integration

shows that even unimodal densities are closed under convolution. Thus q˜︁k is even, nonincreasing on

[0, ∞),

supported

on

[−Rk, Rk],

and

obeys

∥q˜︁k ∥∞

=

q˜︁k(0)

≤

1 |b|

∥q˜︁k−1∥∞

≤

1 2W0

C

k

.

Second,

we prove

|qk(z) − q˜︁k(z)| ≤

εk W0 C k

for |z| ≤ Rk

by

induction on k,

starting

with

ε0

:=

1 4W0

(as

1 2W0

−

1 2W0+1

≤

1 4W02

).

For

k

≥

1

and

|z| ≤ Rk,

since

gcd(ak, |b|)

=

1,

the

integer

solutions

t

∈

[−W0, W0] to akt ≡ z (mod |b|) form an arithmetic progression t0 < t1 < · · · < tMz−1 of step |b| = C

satisfying

t0

+ W0

≤

C,

W0

− tMz−1

≤

C,

and

Mz

≤

2W0+1 C

+ 1.

Put

g(t)

:=

q˜︁k−1((z

− akt)/(−b))

and ek−1 := qk−1 − q˜︁k−1; then qk(z) =

1 2W0+1

∑︁Mz −1
m=0

(g(tm)

+

ek−1((z

−

aktm)/(−b))).

Because

g

is

unimodal with ∥g∥∞

≤

1 2W0 C k−1

and

total

variation

≤

2∥g∥∞

on

[−W0, W0],

comparing

∫︁ W0
−W0

g(t)

dt

with

C

∑︁Mz −1
m=0

g(tm)

across

[−W0,

t0],

[tm,

tm+1],

and

[tMz −1 ,

W0]

incurs

error

at

most

5C ∥g∥∞ ,

giving

⃓⃓q˜︁k(z)

−

1 2W0

∑︁Mz −1
m=0

g(tm

)⃓⃓

≤

5∥g∥∞ 2W0

≤

5C/(4W0) W0 C k

.

Using C

≤

W0 4n

≤

W0 4

,

we

also

have

(

1 2W0

−

1 2W0

+1

)Mz

∥g

∥∞

≤

3/(8W0) W0 C k

and

Mz

εk−1

2W0+1 W0Ck−1

≤

(1 +

C 2W0

)

εk−1 W0 C k

.

Hence εk ≤

(1 +

C 2W0

)εk−1

+

2C W0

.

Since

(1 +

C 2W0

)n

≤

e1/8

<

3 2

,

induction

gives

εn

≤

3 2

(

1 4W0

+

2nC W0

)

≤

4nC W0

.

Third,

since

q˜︁n

is

even

and

q˜︁n(Rn

+

1)

=

0,

we

have

q˜︁n(|z|)

=

∑︁Rn
R=|z|

∆q˜︁n(R)

and

therefore

∑︁Rn
z=−Rn

q˜︁n(z)f

(z)

=

∑︁Rn
R=0

∆q˜︁n(R)

∑︁R
z=−R

f

(z).

Replacing

qn(z)

by

q˜︁n(z)

alters

Ew[f (Sn(w))]

by

at

most

(2Rn

+

1)

4n W02 C n−1

≤

9n(n+1)C W0

(since

Rn

≤ (n + 1)W0Cn

and

(n + 1)W0Cn

≥ 8).

Taking

f ≡ 1 gives the second displayed bound. Finally, summation by parts gives for every integer R0 ≥ 1

(noting ∆q˜︁n(R) = 0 for R > Rn):

R0−1
∑︂ (2R + 1)∆q˜︁n(R)
R=0

=

R0−1
∑︂ q˜︁n(z) − (2R0
z=−(R0−1)

− 1)q˜︁n(R0)

≤

(2R0

− 1)∥q˜︁n∥∞

≤

R0 W0C

n

.

Proof of Proposition 2.5. Part (1). Because A = Z[θ] is a 1-dimensional Noetherian domain, for

each p ∈ Max(A) and x, y ∈ A \ {0}, the quotient Ap/xAp has finite length, and multiplication
by x gives the short exact sequence 0 → Ap/yAp → Ap/xyAp → Ap/xAp → 0. Thus lp,A(xy) = lp,A(x) + lp,A(y), which extends uniquely to K× = Frac(A)× via lp,A(x/y) := lp,A(x) − lp,A(y). Since |∆˜ | = [OK : A]2|∆K |, every prime p ∤ ∆˜ obeys p ∤ [OK : A], so A(p) = OK,(p). Every localization OK,P is a discrete valuation ring whose Jordan–Hölder length equals ordP.

Part (2). Let σ1, . . . , σd : K ↪→ C be the complex embeddings of K with σ1 = id, and write θm :=

σm(θ).

Dividing

monic

f˜(X )

∈

Z[X ]

by

X −θ

in

A[X ]

yields

Q(X )

:=

f˜(X ) X −θ

=

∑︁d−1
j=0

cj

(θ)X

j

∈

A[X ].

Because Q(θ1) = f˜′(θ) and Q(θm) = 0 for all m ≥ 2, every y ∈ OK satisfies

d−1

d

d−1

d

∑︂ TrK/Q(yθj) cj(θ) = ∑︂ σm(y) ∑︂ θmj cj(θ) = ∑︂ σm(y) Q(θm) = f˜′(θ)y.

j=0

m=1

j=0

m=1

Since yθj ∈ OK , each trace TrK/Q(yθj) lies in Z, and cj(θ) ∈ A; hence f˜′(θ)OK ⊆ A. Now put VOK := {x ∈ K× : ordP(x) ≡ 0 (mod 2) ∀P ⊂ OK } and S∆˜ := {P ⊂ OK prime :
P | ∆˜ OK }. Then |S∆˜ | ≤ d ω(|∆˜ |) ≤ d log2(|∆˜ | + 4). By part (1), the homomorphism VA → F2S∆˜ sending x →↦ (ordP(x) mod 2)P∈S∆˜ has kernel VA ∩ VOK ⊇ (K×)2, so dimF2(VA/(K×)2) ≤ |S∆˜ | + dimF2(VOK /(K×)2). Sending x ∈ VOK (xOK = a2) to [a] ∈ Cl(OK )[2] yields the exact sequence
1 −→ OK× /(OK× )2 −→ VOK /(K×)2 −→ Cl(OK )[2] −→ 1. By Dirichlet’s unit theorem, dimF2(OK× /(OK× )2) = r1 + r2 ≤ d. By Minkowski’s bound, every ideal class contains an integral ideal of norm at most MK := √︁|∆K| ≤ √︂|∆˜ |. For each n ∈ N, the

52

number of integral ideals of OK of norm n is at most τd(n) (the number of d-tuples of positive

integers multiplying to n, as at most d primes lie over each rational prime p). Induction on d ≥ 1

using

∑︁
m≤X

m−1

≤

1 + ln X

gives

∑︁
1≤n≤MK

τd(n)

≤

MK (1 + ln MK )d−1,

so

the

class

number

hK := | Cl(OK )| obeys

log2

hK

≤

1 2

log2

|∆˜ |

+

(d

−

(︂ 1) log2 1

+

1 2

ln |∆˜ |)︂

≤

d log2(|∆˜ |

+

4)

(since

1+

1 2

ln X

≤

X

+4

for

all

X

≥

1).

Combining

these

estimates

yields

dimF2 (VA/(K×)2)

≤

2d log2(|∆˜ | + 4) + d.

References
[1] M. Agrawal, N. Kayal, and N. Saxena, PRIMES is in P, Ann. of Math. (2) 160 (2004), no. 2, 781–793.
[2] M. Agrawal, N. Kayal, and N. Saxena, Errata: “PRIMES is in P”, Ann. of Math. (2) 189 (2019), no. 1, 317–318.
[3] J. P. Buhler, H. W. Lenstra, Jr., and C. Pomerance, Factoring integers with the number field sieve, in The Development of the Number Field Sieve (A. K. Lenstra and H. W. Lenstra, Jr., eds.), Lecture Notes in Math., vol. 1554, Springer-Verlag, Berlin, 1993, pp. 50–94.
[4] Y. Cai, V. Gupta, Y. Jiang, C. Liaw, A. Mehta, G. Velegkas, and D. Wang, Cogentic: Multiagent orchestration for automated proof discovery, arXiv preprint arXiv:2609.40324 (2026).
[5] D. Coppersmith, Modifications to the number field sieve, J. Cryptology 6 (1993), no. 3, 169–180.
[6] H. Davenport, Multiplicative Number Theory, 3rd ed. (revised by H. L. Montgomery), Grad. Texts in Math., vol. 74, Springer-Verlag, New York, 2000.
[7] J. D. Dixon, Asymptotically fast factorization of integers, Math. Comp. 36 (1981), no. 153, 255–260.
[8] D. Harvey and J. van der Hoeven, Integer multiplication in time O(n log n), Ann. of Math. (2) 193 (2021), no. 2, 563–617.
[9] H. Iwaniec and E. Kowalski, Analytic Number Theory, Amer. Math. Soc. Colloq. Publ., vol. 53, Amer. Math. Soc., Providence, RI, 2004.
[10] J. C. Lagarias and A. M. Odlyzko, Effective versions of the Chebotarev density theorem, in Algebraic Number Fields: L-functions and Galois Properties (Proc. Sympos., Univ. Durham, Durham, 1975; A. Fröhlich, ed.), Academic Press, London, 1977, pp. 409–464.
[11] A. K. Lenstra, H. W. Lenstra, Jr., and L. Lovász, Factoring polynomials with rational coefficients, Math. Ann. 261 (1982), no. 4, 515–534.
[12] H. W. Lenstra, Jr., and C. Pomerance, A rigorous time bound for factoring integers, J. Amer. Math. Soc. 5 (1992), no. 3, 483–516.
[13] H. L. Montgomery and R. C. Vaughan, The large sieve, Mathematika 20 (1973), no. 2, 119–134.

53

[14] H. L. Montgomery and R. C. Vaughan, Multiplicative Number Theory I: Classical Theory, Cambridge Stud. Adv. Math., vol. 97, Cambridge Univ. Press, Cambridge, 2007.
[15] H. M. Stark, Some effective cases of the Brauer–Siegel theorem, Invent. Math. 23 (1974), no. 2, 135–152.
54

## fontes-t310/google-research-cogentic/integer_factorization/paper.extraido.txt.meta.md

---
id: fonte-externa.fontes-t310-google-research-cogentic-integer-factorization-paper-extraido-txt
tipo_documento: evidencia.fonte_primaria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-11-27
atualizado_em: 2026-11-27
alvo: fontes-t310/google-research-cogentic/integer_factorization/paper.extraido.txt
alvo_sha256: 480708e61c87b414d26f10eef1d42cfb650e19a0e5a9873d182b9a58f4057c0c
alvo_bytes: 211814
origem: T-310 (etapa 0, cientifico-T310-s1, 2026-11-27)
gerado_por: agente-cientifico
ator: cientifico-T310-s1
tarefa_id: T-310
fonte_url: "https://github.com/google-research/google-research/blob/215d34f3e54ac2151a866002fdbe6243a6a04631/cogentic_research_papers/integer_factorization/paper.extraido.txt"
fonte_referencia: "pdftotext -enc UTF-8 fontes-t310/google-research-cogentic/integer_factorization/paper.pdf fontes-t310/google-research-cogentic/integer_factorization/paper.extraido.txt (pdftotext version 4.00, Poppler, sem -layout)"
fonte_commit: "215d34f3e54ac2151a866002fdbe6243a6a04631"
fonte_sha256: "n/a (extrato derivado; ver alvo_sha256)"
licenca: "CC-BY-4.0 declarada pelo README.md desta pasta (secao 'License and disclaimer': 'Copyright 2026 Google LLC'; 'The paper in this directory is licensed under the Creative Commons Attribution 4.0 International License'; 'This is not an official Google product.'). A pasta no commit fixado contem so README.md e paper.pdf, sem arquivo LICENSE proprio (GitHub contents API, ref 215d34f3e54ac2151a866002fdbe6243a6a04631). Aviso preservado: Copyright 2026 Google LLC, CC-BY-4.0, AS IS, sem garantias"
---

# Sidecar — `fontes-t310/google-research-cogentic/integer_factorization/paper.extraido.txt`

**Fonte, nao conclusao.** Cabecalho (AGENTS.md 2.6) de um arquivo que nao carrega cabecalho proprio para nao mudar os bytes que `alvo_sha256` fixa. `validar.js` confere `alvo_sha256` contra o disco.

EXTRATO DERIVADO, NAO VERBATIM: texto de paper.pdf (sha256 do PDF no sidecar de paper.pdf) extraido por pdftotext 4.00. Existe porque o bundle congela texto e nao binario. Formulas e simbolos podem sair degradados na extracao; qualquer afirmacao sobre enunciado confere-se tambem no PDF. Tamanho 211814 B. Proveniencia do PDF: commit 215d34f3e54ac2151a866002fdbe6243a6a04631.

## fontes-t310/google-research-cogentic/integer_factorization/paper.pdf.meta.md

---
id: fonte-externa.fontes-t310-google-research-cogentic-integer-factorization-paper-pdf
tipo_documento: evidencia.fonte_primaria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-11-27
atualizado_em: 2026-11-27
alvo: fontes-t310/google-research-cogentic/integer_factorization/paper.pdf
alvo_sha256: 9ac07593ca90c0f315af0b0214320823a43e7c905e6700948261ebb09a4d537d
alvo_bytes: 1072968
origem: T-310 (etapa 0, cientifico-T310-s1, 2026-11-27)
gerado_por: agente-cientifico
ator: cientifico-T310-s1
tarefa_id: T-310
fonte_url: "https://github.com/google-research/google-research/blob/215d34f3e54ac2151a866002fdbe6243a6a04631/cogentic_research_papers/integer_factorization/paper.pdf"
fonte_referencia: "curl -sfL https://raw.githubusercontent.com/google-research/google-research/215d34f3e54ac2151a866002fdbe6243a6a04631/cogentic_research_papers/integer_factorization/paper.pdf"
fonte_commit: "215d34f3e54ac2151a866002fdbe6243a6a04631"
fonte_sha256: "9ac07593ca90c0f315af0b0214320823a43e7c905e6700948261ebb09a4d537d"
licenca: "CC-BY-4.0 declarada pelo README.md desta pasta (secao 'License and disclaimer': 'Copyright 2026 Google LLC'; 'The paper in this directory is licensed under the Creative Commons Attribution 4.0 International License'; 'This is not an official Google product.'). A pasta no commit fixado contem so README.md e paper.pdf, sem arquivo LICENSE proprio (GitHub contents API, ref 215d34f3e54ac2151a866002fdbe6243a6a04631). Aviso preservado: Copyright 2026 Google LLC, CC-BY-4.0, AS IS, sem garantias"
---

# Sidecar — `fontes-t310/google-research-cogentic/integer_factorization/paper.pdf`

**Fonte, nao conclusao.** Cabecalho (AGENTS.md 2.6) de um arquivo que nao carrega cabecalho proprio para nao mudar os bytes que `alvo_sha256` fixa. `validar.js` confere `alvo_sha256` contra o disco.

paper.pdf (54 paginas pelo pdfinfo) da pasta integer_factorization: Teorema 1.1 (Las Vegas L_N[1/3,105]). Tamanho 1072968 B. Commit 215d34f3e54ac2151a866002fdbe6243a6a04631 e o sha de master resolvido em 2026-11-27 por 'curl -s https://api.github.com/repos/google-research/google-research/commits/master' (committer.date 2026-11-27T16:02:20Z). Copia verbatim; baixada como dado nao confiavel; nada foi executado nem compilado.

## fontes-t310/google-research-cogentic/deterministic_factoring_l34/README.md

# Unconditional Deterministic Subexponential Integer Factoring and Quadratic Nonresidue Construction

[This paper](paper.pdf) constructs explicit,
parameter-free deterministic algorithms for general integer factoring,
$(p - 1)$-multiple order splitting, and computing quadratic nonresidues modulo
odd primes:

1. **General integer factoring (Theorem 1.1):** An explicit deterministic
   algorithm `algFactor` that, given any composite integer $N \ge 4$, outputs a
   nontrivial divisor $1 < d < N$ of $N$ in worst-case bit-operation complexity
   $O\bigl(\exp(3\ (\ln N)^{3/4})\bigr) = L_N[3/4, o(1)]$, where
   $$L_x(\alpha, c) := \exp\bigl(c\ (\ln x)^\alpha (\ln\ln x)^{1-\alpha}\bigr).$$
2. **Order splitting and prime quadratic nonresidues (Theorem 1.2):**
   - An explicit deterministic algorithm `algSplit` that, given any composite
     non-perfect-power $N \ge 4$ and any even integer $\widetilde{M} \ge 2$
     divisible by $p - 1$ for every prime factor $p \mid N$, outputs a
     nontrivial divisor $1 < d < N$ of $N$ in worst-case bit-operation
     complexity
     $$\exp\bigl(O((\ln N)^{1/2} \ln\ln N)\bigr) \cdot (\ln \widetilde{M})(\ln N)^2.$$
   - An explicit deterministic algorithm `algQnr` that, given any odd prime
     $p \ge 3$, outputs an integer $z \in \lbrace 1, \dots, p - 1\rbrace$ with
     Legendre symbol $\bigl(\frac{z}{p}\bigr) = -1$ in worst-case bit-operation
     complexity $\exp\bigl(O((\ln p)^{1/2} \ln\ln p)\bigr)$.
3. **Deterministic $(p - 1)$-exponent annihilation (Theorem 1.3):** An explicit
   deterministic subroutine `algExp` that, given any odd composite
   non-perfect-power integer $N \ge 9$, runs in worst-case time
   $O\bigl(\exp(3\ (\ln N)^{3/4})\bigr)$ and either outputs a nontrivial
   divisor of $N$ directly or outputs an even integer $\widetilde{M} \ge 2$
   with $\ln \widetilde{M} \le \exp\bigl((\ln N)^{0.65}\bigr)$ and
   $(p - 1) \mid \widetilde{M}$ for every prime factor $p \mid N$.

A complete, unconditional, Mathlib-only Lean 4 (`v4.33.0`) formalization of the
entire proof has also been completed and will be released in a companion
submission.

This paper and its Lean 4 formalization were entirely obtained by Cogentic
(arXiv preprint [arXiv:2609.40324](https://arxiv.org/abs/2609.40324)), an
agentic framework for mathematical discovery, using Gemini 4 as the base model.
There was no human interaction other than the initial prompt for Cogentic to
generate a full proof and formalization.
The Cogentic harness was built by Yang Cai, Vineet Gupta, Yanchen Jiang,
Christopher Liaw, Aranyak Mehta, Grigoris Velegkas, and Di Wang (Google Research
and Google DeepMind; Yang Cai is also affiliated with Yale University).

## License and disclaimer

Copyright 2026 Google LLC

The paper in this directory is licensed under the
[Creative Commons Attribution 4.0 International License](https://creativecommons.org/licenses/by/4.0/legalcode)
(CC-BY-4.0).

Unless required by applicable law or agreed to in writing, all materials
distributed here under the CC-BY-4.0 license are distributed on an "AS IS"
BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the license for the specific language governing permissions and limitations
under the license.

This is not an official Google product.

## fontes-t310/google-research-cogentic/deterministic_factoring_l34/README.md.meta.md

---
id: fonte-externa.fontes-t310-google-research-cogentic-deterministic-factoring-l34-readme-md
tipo_documento: evidencia.fonte_primaria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-11-27
atualizado_em: 2026-11-27
alvo: fontes-t310/google-research-cogentic/deterministic_factoring_l34/README.md
alvo_sha256: ca9dab30f609066d77fd2cd5a8fb158c04f6e6611cb491b0d8541d3c01f8f59d
alvo_bytes: 3289
origem: T-310 (etapa 0, cientifico-T310-s1, 2026-11-27)
gerado_por: agente-cientifico
ator: cientifico-T310-s1
tarefa_id: T-310
fonte_url: "https://github.com/google-research/google-research/blob/215d34f3e54ac2151a866002fdbe6243a6a04631/cogentic_research_papers/deterministic_factoring_l34/README.md"
fonte_referencia: "curl -sfL https://raw.githubusercontent.com/google-research/google-research/215d34f3e54ac2151a866002fdbe6243a6a04631/cogentic_research_papers/deterministic_factoring_l34/README.md"
fonte_commit: "215d34f3e54ac2151a866002fdbe6243a6a04631"
fonte_sha256: "ca9dab30f609066d77fd2cd5a8fb158c04f6e6611cb491b0d8541d3c01f8f59d"
licenca: "CC-BY-4.0 declarada pelo README.md desta pasta (secao 'License and disclaimer': 'Copyright 2026 Google LLC'; 'The paper in this directory is licensed under the Creative Commons Attribution 4.0 International License'; 'This is not an official Google product.'). A pasta no commit fixado contem so README.md e paper.pdf, sem arquivo LICENSE proprio (GitHub contents API, ref 215d34f3e54ac2151a866002fdbe6243a6a04631). Aviso preservado: Copyright 2026 Google LLC, CC-BY-4.0, AS IS, sem garantias"
---

# Sidecar — `fontes-t310/google-research-cogentic/deterministic_factoring_l34/README.md`

**Fonte, nao conclusao.** Cabecalho (AGENTS.md 2.6) de um arquivo que nao carrega cabecalho proprio para nao mudar os bytes que `alvo_sha256` fixa. `validar.js` confere `alvo_sha256` contra o disco.

README da pasta deterministic_factoring_l34: Teoremas 1.1, 1.2, 1.3 (fatoracao deterministica O(exp(3 (ln N)^(3/4))), splitting, nao-residuo quadratico); declara CC-BY-4.0. Tamanho 3289 B. Commit 215d34f3e54ac2151a866002fdbe6243a6a04631 e o sha de master resolvido em 2026-11-27 por 'curl -s https://api.github.com/repos/google-research/google-research/commits/master' (committer.date 2026-11-27T16:02:20Z). Copia verbatim; baixada como dado nao confiavel; nada foi executado nem compilado.

## fontes-t310/google-research-cogentic/deterministic_factoring_l34/paper.extraido.txt

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL INTEGER FACTORING AND QUADRATIC NONRESIDUE CONSTRUCTION

Abstract. We establish three unconditional deterministic complexity bounds in algorithmic number theory, using zero randomness, zero unproven smoothness hypotheses, and zero Riemann-hypothesis assumptions, with effective absolute implied constants throughout: (1) Every composite integer N ≥ 4 can be factored deterministically on a multi-tape Turing machine

(and on a standard word-RAM) in worst-case bit-operation complexity

O(︁exp(︁3(ln N )3/4)︁)︁

=

[︂ 3

LN

, 4

]︂ o(1) .

(2) Given any non-perfect-power composite integer N ≥ 4 and any even integer M˜︁ ≥ 2 divisible by p − 1 for every prime p | N , a nontrivial divisor of N can be found deterministically in worst-case bit complexity

(︂ (︂

)︂

)︂

O exp Csplit (ln N )1/2 ln ln(N + 16) · (ln M˜︁ )(ln N )2 ;

specializing to odd primes p ≥ 3 constructs a quadratic nonresidue z ∈ {1, . . . , p − 1} satisfying

(︁ z )︁
p

=

−1

deterministically

in

worst-case

bit

complexity

(︂ (︂

)︂)︂

O exp Csplit (ln p)1/2 ln ln(p + 16) ,

surpassing the exponential O˜(p1/(4√e)) barrier of Burgess (1957, 1963) and Vinogradov (1927).
(3) Given any odd composite non-perfect-power integer N ≥ 9, a deterministic algorithm running in worst-case bit complexity O(︁exp(3(ln N )3/4))︁ outputs either a nontrivial divisor of N or an

even integer M˜︁ ≥ 2 satisfying (p − 1) | M˜︁ for every prime p | N and ln M˜︁ ≤ exp(︁(ln N )0.65)︁. The splitting and nonresidue algorithms pull back the active prime-or-semiprime quadratic character along compatible modular square-root homomorphisms into 2K − 1 quadratic fields and their pairwise biquadratic composita, enumerate short principal ideals and units via four-dimensional weighted Lenstra–Lenstra–Lovász infrastructure walks, trivialize class-group cocycles so that twisted smooth ideal sums satisfy Walsh–Hadamard positivity, and contradict a uniform sixteenth-moment quadratic-field Burgess bound. The exponent-annihilation algorithm constructs preconditioned pairs of totally-real-targeted base-m polynomials, certifies dense joint squarefree smooth relations via Landau–Page zero-repulsion, Montgomery zero-density estimates, and stopping-time factor-base peeling, extracts prime-order multiples modulo N via two-field real-unit annihilation, and saturates subgroup indices across all prime factors of N .

Contents

1. Introduction, Main Results, and Notation

2

1.1. Background and Prior Complexity Barriers

2

1.2. Statements of the Main Results

3

1.3. Overview of the Proofs

4

1.4. General Notation and Arithmetic Conventions

6

Part 1. Multiquadratic Infrastructure, Walsh–Hadamard Positivity, and

Deterministic Subexponential Order Splitting

7

This paper was entirely obtained by Cogentic [13], an agentic framework for mathematical discovery, using Gemini 4 as the base model. There was no human interaction other than the initial prompt for Cogentic to generate a full proof. The Cogentic harness was built by Yang Cai, Vineet Gupta, Yanchen Jiang, Christopher Liaw, Aranyak Mehta, Grigoris Velegkas, and Di Wang.
1

2

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

2. Quadratic and Biquadratic Preliminaries, Fixed-Point Subroutines, and Smooth-Number

Bounds

7

2.1. Quadratic and Biquadratic Number Fields and Modular Homomorphisms

7

2.2. Minkowski’s Convex Body Theorem and Ideal-Class Norm Bounds

9

2.3. Deterministic Fixed-Point Arithmetic and Bounded-Dimension Modular HNF

10

2.4. Elementary Chebyshev, Primorial, and Smooth-Number Bounds

11

3. Deterministic Miller Order Testing and Compatible Multiquadratic Square Roots

13

4. Deterministic Unit and Principal-Ideal Enumeration in Quadratic and Biquadratic Fields 15

5. Cocycle-Free Ideal-Character Extension and Walsh–Hadamard Positivity

20

6. Uniform Quadratic-Field Burgess Bound and Proof of Theorem 1.2

22

6.1. Planar Lattice Point Counting and Packing

22

6.2. Uniform Sixteenth-Moment Quadratic-Field Burgess Bound

23

6.3. Dyadic Scale Parameters, the Contradiction Lemma, and Proof of Theorem 1.2

27

Part 2. Preconditioned Base-m Smooth Relations, Two-Field Real-Unit

Annihilation, and Deterministic (p − 1)-Exponent Annihilation

29

7. Classical Analytic Inputs, Non-Monic Valuations, and Two-Field Order Extraction

29

7.1. Classical Analytic Inputs and Complex/Continued-Fraction Lemmas

29

7.2. Non-Monic Homogeneous Ideal Valuations

31

7.3. Two-Field Real-Unit Lattice and Localization Homomorphisms

32

7.4. Certified Deterministic Order-Extraction Algorithm TryPair

34

8. Preconditioned Base-m Polynomial Pairs, Parameter Schedule, and Gevrey Mellin Cutoff 37

8.1. Deterministic Construction of Preconditioned Base-m Polynomial Pairs

37

8.2. Computable Parameter Schedule, Pure Brun Sieve, and Root/Mean Stability

38

8.3. Compactly Supported Gevrey-3/2 Kernel and Mellin Window Cutoff

41

9. Unconditional Squarefree Smoothness Equidistribution and Discrete Gaussian Moments 43

9.1. Character-Free Greedy-Rankin Progression Upper Bound

43

9.2. Perron Prime Sums, Saddle Expansion, and Landau–Page Euler-Product Repulsion 44

9.3. Montgomery Zero-Density Counts and Clean Progression Equidistribution

47

9.4. Discrete Gaussian 1-Point and 2-Point Moments

48

10. Centered Gram Concentration, Stopping-Time Peeling, and Spectral Positivity

51

11. Subgroup-Index Saturation and Proofs of Theorems 1.3 and 1.1

55

11.1. Combinatorial Subgroup-Index Saturation

55

11.2. Proof of Theorem 1.3

55

11.3. Synthesis: Proof of Theorem 1.1

56

References

57

1. Introduction, Main Results, and Notation
1.1. Background and Prior Complexity Barriers. A central open problem in computational number theory is to determine the worst-case deterministic complexity of factoring a composite integer N ≥ 4 given in binary without random coin tosses or unproven analytic hypotheses. Whereas primality testing was shown to lie in deterministic polynomial time by Agrawal, Kayal, and Saxena [1], and randomized integer factoring admits rigorous subexponential expected running time LN [1/2, 1 + o(1)] via smooth-relation congruences of squares [39], every unconditional deterministic general integer factoring algorithm known prior to the present work required exponential bit complexity N c+o(1) for a strictly pos√itive constant c > 0.
Specifically, trial division up to ⌊ N ⌋ uses N 1/2+o(1) bit operations, improved to N 1/3+o(1) by Lehman [37] and to N 1/4+o(1) by Pollard [44] and Strassen [53] via fast multipoint polynomial

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

3

evaluation (with polynomial-space and logarithmic-factor refinements by Coppersmith [15], Bostan, Gaudry, and Schost [6], Costa and Harvey [17], and Hittmeir [30]). After nearly five decades at the exponent 1/4, Hittmeir [31] achieved N 2/9+o(1), and Harvey [23] obtained N 1/5+o(1), followed by logarithmic-factor and sub-polynomial refinements at the same exponent 1/5 by Harvey and Hittmeir [24, 25] and Stănică [52]. Even under the Extended or Generalized Riemann Hypothesis (ERH/GRH), no deterministic subexponential (N o(1)) general integer factoring algorithm was previously known.
Two distinct obstacles have stood in the way of unconditional deterministic subexponential integer factoring:

(i) Exponent annihilation modulo unknown prime divisors. In Pollard’s p − 1 method and related group-order methods, factoring reduces to Miller’s 2-adic order splitting once one knows an even integer M˜︂ ≥ 2 divisible by p − 1 for every prime p | N whose bit-length ln M˜︂ is subexponential

in ln N . Deterministically constructing such an integer M˜︂ in subexponential time requires producing multiplicative relations modulo N without random sampling and without assuming unproven polynomial-smoothness heuristics. (ii) Order splitting and quadratic nonresidue construction without ERH. Even if an oracle supplies

φ(N ), λ(N ), or an even common multiple M˜︂ of {p − 1 : p | N } (with ln M˜︂ possibly much

larger than ln N , where lattice root-finding methods such as Coron and May [16] do not apply),

Miller’s deterministic reduction [40] splits a non-perfect-power composite N only when supplied

with

an

integer

z

on

which

an

active

primitive

quadratic

character

χ(z)

=

(︁ z )︁
q

(q

|

N

prime

or

semiprime) takes the value −1. Under ERH, Ankeny [2] (made explicit by Bach [3]) showed that

the least positive integer with χ(z) = −1 is O((ln q)2), giving a conditional polynomial-time

reduction (studied in unconditional special cases and multi-query oracle settings by Woll [57],

Landau [36], Żrałek [58, 59], Hittmeir and Pomykała [32], Morain, Renault, and Smith [42], and

Dąbrowski, Pomykała, and Shparlinski [18]). Unconditionally, however, the sharpest worst-case

bound for modulo N

finding a quadratic given M˜︂—remained

nonresidue modulo an the exponential bound

Oo˜d(︁dp1/p(r4i√me)e)︁

p—or a splitting witness (p0.151632...+o(1)) obtained

by combining Vinogradov’s multiplicativity trick [56] with Burgess’s character-sum estimate

[9, 10, 11, 12] (see also Hildebrand [26], Graham and Ringrose [21], and Banks and Guo [4]).

Algebraic, elliptic-curve, and finite-field polynomial-factoring methods—including Schoof [49],

Pila [43], Rónyai [46, 47], Shoup [50], Huang [33], Evdokimov [20], Sze [54], Ivanyos, Karpinski,

Rónyai, and Saxena [34], Polymath [45], Bourgain, Konyagin, and Shparlinski [7], Bhargava,

Ivanyos, Mittal, and Saxena [5], Chinburg and Ding [14], and Spaenlehauer [51]—either require

GRH, restrict the arithmetic structure of p − 1, assume a nonresidue in Fp as advice, or incur complexity at least p1/2+o(1) in the worst case.

Notice that solving (i) alone while retainin√g the classical Vinogradov–Burgess scan for (ii) would stall at worst-case bit complexity Oε(︁N 1/(4 e)+ε)︁. In this monograph we resolve both obstacles unconditionally in deterministic subexponential time.

1.2. Statements of the Main Results. Recall that for a real variable x ≥ 4 and α ∈ (0, 1), the subexponential complexity notation Lx[α, o(1)] denotes the class of functions T (x) satisfying

ln max(T (x), 1)

lim sup
x→∞

(ln

x)α(ln

ln

x)1−α

≤

0.

An integer N ≥ 4 is composite if it is not prime, and is a perfect power if N = xk for some integers

x≥2

and k ≥ 2.

For an

odd prime

p

and

an

integer

z,

(︁ z )︁
p

∈

{−1,

0,

+1}

denotes

the

Legendre

symbol modulo p. All algorithms below are explicit, parameter-free, purely deterministic algorithms

analyzed in the elementary bit-operation model, in which comparisons, parity and bit tests, binary

conversions, additions, and subtractions on b-bit binary integers take O(b + 1) bit operations, k-bit

4

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

shifts take O(b + k + 1) bit operations, and schoolbook multiplication, Euclidean division with remainder, and Euclidean/extended greatest common divisor take O(b2) bit operations (charging at least one unit per loop or recursion step). Because elementary bit operations execute within a constant factor on a deterministic multi-tape Turing machine and on a standard logarithmic-cost word-RAM—without requiring fast integer multiplication—every worst-case bit-operation bound stated below holds identically in all three models. Note also that Afactor handles prime powers directly via elementary root extraction and never invokes polynomial-time primality testing. All implied constants in O(·) bounds are effective and absolute.

Theorem 1.1 (Unconditional Deterministic Subexponential General Integer Factoring). There

exist an explicit, parameter-free, purely deterministic, unconditional algorithm Afactor, an effective absolute constant Cfac > 0, and a function c : N → R satisfying limN→∞ c(N ) = 0 such that, given any composite integer N ≥ 4 encoded in binary, Afactor(N ) always halts and outputs a verified nontrivial divisor d of N satisfying 1 < d < N in worst-case bit-operation cost Tfactor(N ) satisfying both

Tfactor(N ) ≤ Cfac exp(︁3(ln N )3/4)︁

and

Tfactor(N )

≤

(︂ exp c(N

)

(ln

N

)3/4(ln

ln

N

)1/4

)︂ ,

so

that

Tfactor(N )

=

O(︁exp(3(ln N )3/4))︁

=

LN

[︂

3 4

,

]︂ o(1) .

Theorem 1.2 (Unconditional Deterministic Subexponential Order Splitting and Prime Quadratic Nonresidues). There exist effective absolute constants Csplit, C1, C2 > 0 such that:
(a) There is an explicit, parameter-free, purely deterministic, unconditional algorithm Asplit that, given in binary any composite integer N ≥ 4 that is not a perfect power and any even integer M˜︂ ≥ 2 satisfying (p − 1) | M˜︂ for every prime divisor p of N , always halts and outputs a verified nontrivial divisor d of N satisfying 1 < d < N in worst-case bit-operation cost at most

C1

(︂ exp Csplit

(ln

N )1/2

ln

ln(N

+

)︂ 16)

·

(ln

M˜︂)(ln N )2.

(b) There is an explicit, parameter-free, purely deterministic, unconditional algorithm Aqnr that,

given in binary any odd prime p ≥ 3, always halts and outputs an integer z ∈ {1, . . . , p − 1}

satisfying

(︁ z )︁
p

=

−1

in

worst-case

bit-operation

cost

at

most

C2

(︂ exp Csplit

(ln

p)1/2

ln

ln(p

+

)︂ 16) .

Theorem 1.3 (Unconditional Deterministic Subexponential (p − 1)-Exponent Annihilation). There exist an explicit, parameter-free, purely deterministic, unconditional algorithm Aexp and an effective absolute constant Cexp > 0 such that, given any odd composite non-perfect-power integer N ≥ 9 encoded in binary, Aexp(N ) always halts in worst-case bit-operation cost at most
Cexp exp(︁3(ln N )3/4)︁
and outputs either: (1) a verified nontrivial divisor d′ of N satisfying 1 < d′ < N , or (2) an even integer M˜︂ ≥ 2 satisfying (p − 1) | M˜︂ for every prime divisor p of N and ln M˜︂ ≤
exp(︁(ln N )0.65)︁.

1.3. Overview of the Proofs. The monograph is organized into two self-contained parts that prove Theorem 1.2 and Theorem 1.3 independently from classical foundations, followed by the short synthesis proving Theorem 1.1.

Part I (Sections 2–6√: Proof of Theorem 1.2). Why does Vinogradov’s classical trick stall at

exponential scale q1/(4

e)

for

a

quadratic

character

χ(z)

=

(︁ z )︁
q

(q

prime

or

a

product

of

two

odd

primes)? If χ(a) = +1 for all positive integers a ≤ Y , then χ(n) = +1 on all Y -smooth integers

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

5

n ≤ X, factor r

where X > Y can

= q1/3 lies carry χ(n)

inside = −1,

the Burgess and once X

range; = Yu

however, with u >

√integers n ≤ X having e, those uncontrolled

a prime negative

contributions outweigh the smooth integers. Crucially, we do not attempt to bound the least positive

rational integer nonresidue (which is controlled by zeros of L(s, χ)); instead, we construct algebraic

integers across a multiquadratic family of number fields whose reductions modulo N (or modulo p)

must include an element with χ = −1.

Given (N, M˜︂) (with M˜︂ = p − 1 when N = p is prime), let q0 := −1 and let q1 < · · · < qK be the

first K rational primes (K ≍ (ln q)1/2). Running Miller’s 2-Sylow order test on q0, q1, . . . , qK either

splits N

immediately or exhibits a maximal 2-power order element ζ

≡

quodd
j∗

(mod

N ) generating all

K + 1 projections modulo N . Pairing the remaining K elements against odd powers of qj∗ extracts

K squarefree integers nonzero vectors ℓ ∈ FK2

d(1), . . \ {0},

. , d(K) and compatible modular square roots (dℓ, sℓ inducing ring homomorphisms φFℓ,N : OFℓ → Z/N Z

) for on Fℓ

all =

2K√− 1 Q( dℓ)

that agree pairwise on every biquadratic compositum Eℓ1,ℓ2 = Q(√︁dℓ1, √︁dℓ2) (Section 3).

In Section 4, we give a polynomial-time (in field discriminant, norm bound, and log N ) deter-

ministic algorithm that enumerates modular images of unit-group generators and short coprime

principal-ideal generators in every imaginary/real quadratic field Fℓ (via Gauss reduction cycles) and every totally real or CM biquadratic field Eℓ1,ℓ2 (by computing relative norms to real quadratic subfields to pin down the Archimedean log-modulus target up to at most 8 unit-parity

bits, then walking via fixed-point four-dimensional weighted LLL on dual ideals—replacing general higher-degree regulator search [8]—while tracking modular images in (Z/N Z)∗ without coefficient

blowup).

In Section 5, we show that if χ = +1 holds on [1, Y ] and on all enumerated units and short

principal-ideal generators of Fℓ and Eℓ1,ℓ2, then Minkowski class representatives of norm at most √︁|∆| extend χ ◦ φF,q cocycle-freely to completely multiplicative ideal characters χ∗ℓ and χ∗E satisfying χE∗ (cOE) = χ∗ℓi(c). For any rational prime r > Y with χ(r) = +1 that splits in Fℓ1 and Fℓ2 (and hence in Fℓ1+ℓ2), r splits completely into four prime ideals Qϵ1,ϵ2 in Eℓ1,ℓ2, giving the identity

χℓ∗1 (pℓ1 ) χℓ∗2 (pℓ2 ) χℓ∗1+ℓ2 (pℓ1+ℓ2 ) = (︁χ∗E (Q++))︁2 χ∗E (rOE ) = χ(r) = +1.

Consequently, the splitting sign ℓ →↦ χℓ∗(pℓ) is an F2-linear functional on the splitting subspace of r, forcing the norm-summed coefficients bℓ(n) to have nonnegative Walsh–Hadamard transform on F2K
for every integer n ≥ 1 coprime to PKq—eliminating negative tail cancellation for arbitrarily large u while amplifying Y -smooth integers by 2K.

In Section 6, we prove from Schmidt’s character-sum bound an effective, uniform sixteenth-

moment Burgess bound in imaginary and real quadratic fields valid across both prime moduli

and semiprime moduli q = p1p2 (including arbitrarily small p1 > |∆Fℓ|, where fiber collisions modulo p1 are absorbed by planar lattice packing). At X = q1/3 and u ≍ (ln q)1/2/ ln ln q, Walsh–
Hadamard amplification exceeds the Burgess upper bound, forcing a splitting witness in time

exp(︁O((ln N )1/2 ln ln(N + 16)))︁(ln M˜︂)(ln N )2.

Part II (Sections 7–11: Proof of Theorem 1.3 and Synthesis of Theorem 1.1). To compute

an even multiple M˜︂ of lcmp|N (p−1) with ln M˜︂ ≤ exp(︁(ln N )0.65)︁ in deterministic O(︁exp(3(ln N )3/4))︁

time, we set degree d ≈ (ln N )0.30, base m = ⌈N 1/d⌉ ≈ exp(︁(ln N )0.70)︁, smoothness bound B ≈

exp(︁(ln 2)(ln N )0.36)︁, evaluation bound A ≈ exp(︁(ln 2)(ln N )0.44)︁, and linear-perturbation scale

U ≈ exp(︁(ln 2)(ln N )0.75)︁.

For

each

prime

ℓ

∈

(

1 2

B,

B],

we

construct

a

preconditioned

polynomial

pair

(f1(0), f2(0))

of

degree

d with fi(0)(m) ≡ 0 (mod N ) such that f1(0) splits into d distinct linear factors modulo ℓ (avoiding

m mod ℓ), f2(0) has no roots in Fℓ, and both are irreducible modulo 2 and congruent to 1 modulo all

primes ≤ d (Section 8). Adding linear perturbations P0ℓ(X −m)(u0+u1X) and P0ℓ(X −m)(v0+v1X)

over (u0, u1), (v0, v1) ∈ BU preserves all modular preconditioning while keeping the real roots

6

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

pinned

near

2s−2+i 4d

A.

Whenever

a

pair

(f1, f2)

produces

joint

squarefree

(B0.5, B]-smooth

relations

across a ∈ A∗ whose exponent-and-Archimedean-logarithm matrix has full rank, two-field real-unit

cancellation annihilates both Dedekind ideals above (B0.5, B] \ {ℓ} and real units across Kf1 × Kf2,

leaving torsion units ±1 whose localization images modulo N certify an explicit even exponent Eℓ

with ℓEℓ ≡ 1 (mod N ) via our deterministic bordered-adjugate and continued-fraction extractor

TryPair (Section 7).

To

prove

unconditionally

that

BU2

contains

a

valid

pair

for

(1

−

o(1))

2

B ln B

primes

ℓ∈

(

1 2

B

,

B

],

Section 9 establishes unconditional arithmetic-progression equidistribution for Gaussian-weighted

squarefree (B0.5, B]-smooth integers up to modulus exp(︁3(ln N )0.70)︁: a possible Landau–Page excep-

tional real character χ˜ is shown to exhibit positive Dirichlet-series repulsion across (B0.5, B] without

invoking Siegel’s ineffective theorem, while higher-conductor zeros are controlled by Montgomery’s

effective large-sieve zero-density estimate combined with a character-free greedy-Rankin progression

bound. Section 10 then establishes Cˆ︁-centered Gram variance concentration, applies an ℓ2 stoppingtime peeling process that deletes sparse bad factor-base ideals while preserving all d ideals above ℓ,

and proves strict positive definiteness of the surviving Gram matrix. Finally, Section 11 shows by

elementary multiset counting (in the spirit of Konyagin and Pomerance [35]) that order multiples

for

≥

B 6 ln B

primes

in

(

1 2

B,

B

]

force

the

subgroup

generated

modulo

every

prime

p|

N

to

have

index

less than Kidx ≈ exp(︁O((ln N )0.64 ln ln N ))︁, completing Theorem 1.3; chaining Theorem 1.3 into

Theorem 1.2(a) proves Theorem 1.1 since 4 ln 2 < 2.773 < 3.

1.4. General Notation and Arithmetic Conventions. Throughout the monograph, we adopt the following standard notation:

• Modular residues and greatest common divisors. For z ∈ Z and M ∈ Z≥1, write z mod M for the unique integer in {0, . . . , M − 1} congruent to z modulo M , and define

gcd(0, M ) := M . Write F2 = {0, 1} for the field of two elements; for ℓ = (ℓ1, . . . , ℓK) and

v

=

(v1,

.

.

.

,

vK )

in

F2K ,

write

ℓ

·

v

:=

∑︁K
r=1

ℓr vr

∈

F2,

with

(−1)0

:=

+1

and

(−1)1

:=

−1.

• Arithmetic functions. For an integer n ≥ 1, let P +(n) and P −(n) denote the largest and

smallest prime factors of n, respectively, with the conventions P +(1) := 1 and P −(1) := +∞.

Write

supp(n)

:=

{p

prime

:

p

|

n},

ω(n)

:=

| supp(n)|

=

∑︁
p|n

1,

τ (n)

:=

∑︁
d|n

1,

φ(n)

:=

#(Z/nZ)∗ for Euler’s totient function, µ(n) for the Möbius function, and Λ(n) for the von

Mangoldt function (Λ(pk) := ln p for prime p and k ∈ Z≥1, and Λ(n) := 0 otherwise). For real

x, write π(x) := #{p ≤ x : p prime}. For a rational prime p, write vp : Q∗ → Z for the p-adic

valuation, with vp(0) := +∞. Given a set of primes J, an integer n ≥ 1 is called squarefree

J-smooth if n is squarefree and supp(n) ⊆ J (including n = 1).

•

Norms

and

polynomials.

For a vector v = (v1, . . . , vm)T

∈

Rm,

write

∥v∥1

:=

∑︁m
j=1

|vj |,

∥v∥2

:=

(︁∑︁m
j=1

vj2

)︁1/2,

and

∥v∥∞

:=

max1≤j≤m |vj |;

write

1m

:=

(1, . . . , 1)T

∈

Rm.

For

a

matrix

A

∈

Rm×k ,

write

∥A∥F

:=

(︁∑︁
i,j

A2i,j )︁1/2

for

the

Frobenius

norm

and

∥A∥op

:=

sup∥v∥2=1

∥Av∥2

for the spectral norm, and write adj(B) for the classical adjugate of a square matrix B. For

a

polynomial

f (X)

=

∑︁d
j=0

cj

X

j

∈

Z[X ],

write

∥f ∥∞

:=

max0≤j≤d |cj |

(with

∥0∥∞

:=

0),

cont(f )

:=

gcd(c0, . . . , cd),

and

f ′(X)

:=

∑︁d
j=1

jcj

X

j−1;

when

deg f

=

d

≥

1

(cd

≠

0),

write

fˆ(X )

:=

cdd−1f (X/cd)

=

Xd

+

∑︁d−1
j=0

cj cdd−1−j Xj

∈

Z[X ]

for

its

monic

rescale

and

Ff (X, Y

)

:=

cd X d

+

∑︁d−1
j=0

cj X j Y

d−j

∈

Z[X,

Y

]

for

its

degree-d

homogenization.

• Asymptotic and bit-complexity conventions. Implied constants in O(·), ≪, ≫, and ≍ are

effective and absolute unless subscripted by parameters, and O˜(T ) stands for O(︁T (ln(T +3))O(1))︁

with effective absolute implied constants. For n ∈ Z, write bitLen(n) := ⌊log2 |n|⌋ + 1 if n ≠ 0 and bitLen(0) := 0. Throughout our algorithmic analyses, all integer arithmetic uses

deterministic schoolbook algorithms without fast multiplication: on integers of bit-length at

most b, addition, subtraction, negation, comparison, parity/bit-testing, and binary bit-list

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

7

conversion take O(b + 1) bit operations, k-bit shifts take O(b + k + 1) bit operations, and
multiplication, Euclidean division with remainder, and Euclidean/extended greatest common divisor take O(b2) bit operations.
• Algebraic number fields. For an algebraic number field F of finite degree [F : Q], let OF denote its ring of integers, OF∗ its unit group, µ(F ) its finite subgroup of roots of unity, ∆F := disc(OF ) ∈ Z \ {0} its absolute discriminant, MF := √︁|∆F |, NF/Q and TrF/Q its norm and trace (NF/Q(a) = [OF : a] for nonzero integral ideals a ⊂ OF ), and Cl(F ) its finite abelian ideal class group, writing [a] ∈ Cl(F ) for the class of a. Since OF is a Dedekind domain, every nonzero integral ideal factors uniquely into maximal ideals, NF/Q is completely multiplicative on nonzero integral ideals, and NF/Q(γOF ) = |NF/Q(γ)| for γ ∈ OF \ {0}. For each maximal ideal p ⊂ OF above a rational prime p (written p | p), write vp : F ∗ → Z for the normalized p-adic valuation (vp(0) := +∞) and e(p/p), f (p/p) for the ramification index and residue degree.

Part 1. Multiquadratic Infrastructure, Walsh–Hadamard Positivity, and Deterministic Subexponential Order Splitting

2. Quadratic and Biquadratic Preliminaries, Fixed-Point Subroutines, and Smooth-Number Bounds

2.1. Quadratic and Biquadratic Number Fields and Modular Homomorphisms. Throughout Part 1 (Sections 2–6), for reals X, Y ≥ 1 and an integer m ≥ 1, put

Ψm(X, Y ) := #{︁n ∈ [1, X] ∩ Z : P +(n) ≤ Y, gcd(n, m) = 1}︁.

For

an

odd

integer

q

=

∏︁k
j=1

pj

≥

3

equal

to

a

product

of

distinct

odd

primes,

write

(︁ z )︁
q

:=

∏︁k (︁ z )︁
j=1 pj

∈

{+1, −1}

when

gcd(z, q)

=

1,

and

set

(︁ z )︁
q

:=

0

whenever

gcd(z, q)

>

1.

For

an

integer

K ≥ 1, set q0 := −1, let q1 = 2 < q2 = 3 < · · · < qK denote the first K rational primes, and put

PK

:=

∏︁K
j=1

qj

.

For

a

number

field

F

⊂

C

and

an

integer

m

≥

1,

write

IF (m)

(resp.

PF+(m))

for

the set of nonzero integral (resp. principal integral) ideals a ⊂ OF satisfying gcd(NF/Q(a), m) = 1;

for a nonzero integral ideal qF ⊂ OF , write IF (qF ) (resp. PF+(qF )) for the set of nonzero integral

(resp. principal integral) ideals a ⊂ OF coprime to qF (meaning a + qF = OF ).

For any squarefree integer d ∈ Z \ {1}, fix its canonical complex square root by

√

√

d := + d ∈ R>0 (d > 0),

√ For the quadratic field F = Q( d) ⊂ C, recall

{︄ d if d ≡ 1 (mod 4),
∆F = 4d if d ≡ 2, 3 (mod 4),

√

√︂

d := +i |d| ∈ iR>0 (d < 0).

{︄√

√︁∆F :=

√d 2d

if d ≡ 1 (mod 4), if d ≡ 2, 3 (mod 4),

√

{︄ 1+ d

ωF :=

√2 d

if d ≡ 1 (mod 4), if d ≡ 2, 3 (mod 4),

so |∆F | ≤ 4|d| (with |∆F | ≥ 3 for d < 0 and ∆F ≥ 5 for d > 0) and

{︄ √

OF = Z ⊕ ZωF =

x+y 2

∆F

: x, y ∈ Z,

x ≡ y∆F

}︄ (mod 2) .

√

√

When√d > 0, √write σF,1, σF,2 : F ↪→ R for the two real embeddings with σF,1( d) = + d and

σF,2( d) = − d. For any odd integer M ≥ 3 with gcd(d, M ) = 1 and any s ∈ (Z/M Z)∗ satisfying

s2 ≡ d (mod M ), put s∆ := s if d ≡ 1 (mod 4) and s∆ := 2s mod M if d ≡ 2, 3 (mod 4) (so

8

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

s∆2 ≡ ∆F (mod M )), and define φF,M : OF → Z/M Z by

(︄

√ )︄

φF,M

x + y ∆F 2

:= 2−1(x + ys∆) mod M,

√

where 2−1 ≡

M +1 2

(mod

M ).

To

verify that φF,M

is a unital ring homomorphism sending
√

d ↦→ s:

clearly

φF,M (1)

=
√

1

mod

M,

additivity

is

immediate,

and

for

αj

=

xj +yj 2

∆F

∈ OF

(j = 1, 2), we

have α1α2 =

u+v ∆F 2

with

u

=

x1 x2 +y1 y2 ∆F 2

∈ Z and v =

x1 y2 +x2 y1 2

∈ Z, giving

φF,M (α1α2) ≡ 4−1(︁x1x2 + y1y2s2∆ + (x1y2 + x2y1)s∆)︁ ≡ φF,M (α1)φF,M (α2) (mod M ).

√

√

Writing α

:=

x−y ∆F 2

for the nontrivial Gal(F/Q)-conjugate of α

=

x+y 2

∆F

,

we have

φF,M (α)φF,M (α) ≡ 4−1(x2 − y2∆F ) = NF/Q(α) (mod M ); hence gcd(|NF/Q(α)|, M ) = 1 im-

plies φF,M (α) ∈ (Z/M Z)∗.

Now let d1, d2 ∈ Z \ {1} be two distinct squarefree integers. Define g12 := gcd(|d1|, |d2|) ≥ 1,

d3 := d1d2/g122, and

{︄

η12 :=

−g12 if d1 < 0 and d2 < 0, +g12 otherwise.

Because d1, d2 are distinct and squarefree, d3 ∈ √Z \ {√1} is squa√refree and distinct from d1 and d2,

and our canonical s√quar√e-root conventi√on gives √d1 √d2 = η12 d3 a√cross all four sign patterns of

(d1, d2), hence a√lso √d1 d3 = (d1/η12) d2 and Thus E := Q( d1, d2) ⊂ C is a biquadratic

d2 f√ield

d3 = (d2/η12) (√[E :√Q] = 4,

d1 (note d1/η12, d2/η12 ∈ Z). since d1d2 = g122d3 is n√ot a

rational square) with Q-basis (e0, e1, e2, e3) := (1, d1, d2, d3), quadratic subfields Fi := Q( di)

(i = 1, 2, 3), and Galois group Gal(E/Q) = {σ1, σ2, σ3, σ4} := {id, τ1, τ2, τ3}, where τi is the unique

nontrivial automorphism of E fixing Fi and negating ej for j ∈ {1, 2, 3} \ {i}.

Set LE

:=

⨁︁3
t=0

Zet

⊆

OE .

To relate OE

and ∆E

to LE

and ∆Fi ,

let

α

=

∑︁3
t=0

ctet

∈

OE

(ct

∈

Q).

We have 4c0 = TrE/Q(α) ∈ Z, and for each i ∈ {1, 2, 3} the element 2(α + τi(α)) − 4c0 = 4ciei

belongs to OE ∩ Fi = OFi, so (4ci)2di = −NFi/Q(4ciei) ∈ Z; since di is squarefree, 4ci ∈ Z. Hence

LE

⊆ OE

⊆

1 4

LE

(4OE

⊆ LE

and [OE

: LE] | 44

= 256).

Because

TrE/Q(eset) = 0

for

s ≠ t

and

TrE/Q(et2) = 4dt (d0 := 1), we have det(︁TrE/Q(eset))︁0≤s,t≤3 = 256 d1d2d3, and therefore

|∆E |

=

256 |d1d2d3| [OE : LE]2

≤

256 |d1d2d3|,

2562 |d1d2d3| ≤ 256 |∆E| = 256 |∆E|.

(2.1)

Furthermore, set ME := OF1 + OF2 + OF3 = Z ⊕ ZωF1 ⊕ ZωF2 ⊕ ZωF3 ⊆ OE. Subtract-

ing

1 2

TrFi/Q(ωFi )

·

1

from

ωFi

(i

=

1, 2, 3)

transforms

(1, ωF1 , ωF2 , ωF3 )

unitriangularly

to

(1,

1 2

√︁∆F1 ,

1 2

√︁∆F2 ,

1 2

√︁∆F3 ),

giving

det(︁TrE /Q (br bs ))︁

=

4∆F1 ∆F2 ∆F3

on

ME .

Every α ∈ OE

satisfies

2α = (︁α + τ1(α) − TrE/Q(α))︁ + (︁α + τ2(α))︁ + (︁α + τ3(α))︁ ∈ ME,

so α =

1 2

(a0

+ a1ωF1

+ a2ωF2

+ a3ωF3 )

(at

∈

Z).

Here a1 ≡ a2 ≡ a3 ≡ 0 (mod 2) forces

a0 2

∈

OE ∩ Q = Z, so OE/ME injects via (a1, a2, a3) mod 2 into a subspace W ⊆ F23. No weight-

1 vector lies in W (if (a1, a2, a3) ≡ (1, 0, 0) (mod 2), then α mod ME has a representative in

OE ∩F1 = OF1 ⊂ ME, a contradiction). If dimF2 W ≥ 2, then W would be the even-weight subspace

{(0, 0, 0), (1, 1, 0), (1, 0, 1), (0, 1, 1)}; writing ϵi := TrFi/Q(ωFi) ∈ {0, 1}, membership α + τ1(α) ∈ OF1

forces a2ϵ2 ≡ a3ϵ3 (mod 2) (and cyclically), whence W forces ϵ1 = ϵ2 = ϵ3 = 0, so t√wo d√i are ≡ 2

(mod 4) and and β2 − a0β

one (say d3) is ≡ 3

=

d1 +d3 −a02 4

+

d1 /η12 2

(mod √
d2 ∈

4), in which case (1, 0, 1) ∈ W √
OF2 = Z[ d2], impossible as 2

gives β = ∥ d1 and 2

a0+

d1+ 2

d3 ∈ OE

∥ η12 make d1/η12

odd. Hence [OE : ME] ∈ {1, 2} and ∆F1∆F2∆F3 | ∆E; since every prime power dividing ∆Fi also

divides ∆Fj ∆Fk ({i, j, k} = {1, 2, 3}), we obtain ∆F2 i | ∆E and |∆Fi| ≤ |∆E|1/2 ≤ |∆E| for i = 1, 2, 3.

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

9

For any odd integer M ≥ 3 with gcd(d1d2d3, M ) = 1, call (s1, s2, s3) ∈ ((Z/M Z)∗)3 compatible for (d1, d2, d3) modulo M if s2i ≡ di (mod M ) (i = 1, 2, 3) and s1s2 ≡ η12s3 (mod M ); multiplying

by s1 and s2 and inverting η12 modulo M (valid as |η12| = g12 | |d1| is coprime to M ) then yields

s1s3 ≡ (d1/η12)s2 (mod M ) and s2s3 ≡ (d2/η12)s1 (mod M ). Putting s0 := 1 mod M , the map

φE,M

:

OE

→

Z/M Z

sending

α

=

1 4

∑︁3
t=0

mtet

(mt

∈

Z)

to

4−1

∑︁3
t=0

mtst

mod

M

matches

the

multiplication table of (e0, e1, e2, e3) identically modulo M , so φE,M is a unital ring homomorphism

satisfying

φE,M |OFi

= φFi,M

for

i = 1, 2, 3.

Expanding

∏︁4
k=1

σk(α)

=

NE/Q(α)

∈

Z

via

the

same

multiplication

table

gives

∏︁4
k=1

φE,M

(σk

(α))

≡

NE/Q(α)

(mod

M ),

so

gcd(|NE/Q(α)|, M )

=

1

implies φE,M (α) ∈ (Z/M Z)∗.

2.2. Minkowski’s Convex Body Theorem and Ideal-Class Norm Bounds.

Proposition 2.1 (Minkowski’s Convex Body Theorem and Ideal-Class Norm Bound).
(1) Let Λ ⊂ Rm (m ≥ 1) be a full-rank lattice with Z-basis (v1, . . . , vm) and covolume V := | det(v1, . . . , vm)| > 0, and let K ⊂ Rm be an origin-symmetric convex set (−K = K) with Lebesgue measure vol(K) > 2mV . Then K ∩ (Λ \ {0}) ̸= ∅.
(2) For every number field F ⊂ C of degree m = r1 + 2r2 ≥ 1 (r1 real embeddings and r2 conjugate pairs of non-real complex embeddings) and every ideal class c ∈ Cl(F ), there exists a nonzero integral ideal ac ⊂ OF in the class c−1 satisfying 1 ≤ N√F/Q(a√c) ≤ MF = √︁|∆F | (taking a1 := OF for the trivial class c = 1). Moreover, if E = Q( d1, d2) is biquadratic (m = 4), then |∆E| ≥ 21.

Proof. (1) To locate a nonzero lattice vector inside K by pigeonhole overlap of fundamental-domain

translates,

set

H

:=

1 2

K

(vol(H)

=

2−m

vol(K)

>

V

)

and

P

:=

{︁∑︁m
j=1

tj vj

:

tj

∈

[0, 1)}︁

(vol(P )

=

V

).

Since

Rm

=

⨆︁
w∈Λ

(w

+

P ),

translation

invariance

and

countable

additivity

give

∑︂ vol(︁(H − w) ∩ P )︁ = ∑︂ vol(︁H ∩ (w + P ))︁ = vol(H) > vol(P ).

w∈Λ

w∈Λ

Hence

there

exist

distinct

w1, w2

∈

Λ

and

x1, x2

∈

K

with

1 2

x1

− w1

=

1 2

x2

− w2;

by

symmetry

and

convexity,

0

≠

w1

−

w2

=

1 2

x1

+

1 2

(−x2)

∈

K

∩

(Λ

\

{0}).

(2) List the real embeddings ρ1, . . . , ρr1 and complex-conjugate pairs (ν1, ν1), . . . , (νr2, νr2) of F , and define Φ0 : F → Rm by

Φ0(x)

:=

(︂ (ρj

(x))jr1=1

,

√ (︁ 2

Re

νk(x),

√ 2

Im

νk

(x))︁kr2=1

)︂ .

Let (β1, . . . , βm) be a Z-basis of OF , and let S ∈ Cm×m list all m compl√ex em√beddings of β1, . . . , βm.

aSnindcemSapTsS(=√2(︁TRreFz/,Q√(β2iIβmj )z)︁,)Twetoh(azv,ez

| det S| = √︁|∆F |; and )T , we obtain covol(Φ0

since (︁ 1/√2 −i/√ 2 )︁
1/ 2 i/ 2
(OF )) = | det S| =

has determinant √︁|∆F |.

i

For c ̸= 1, pick any nonzero integral ideal c ∈ c; then Λ := Φ0(c) has covolume V = [OF : c]√︁|∆F | = NF/Q(c)√︁|∆F |. Choose ϵ > 0 so that (1 + ϵ)mV < ⌊V ⌋ + 1, put R := (1 + ϵ)V 1/m, and set

KR := {︁(y1, . . . , yr1 , u1, v1, . . . , ur2 , vr2 ) ∈ Rm : |yj| ≤ R, uk2 + vk2 ≤ 2R2}︁,

which is origin-symmetric and convex of volume (2R)r1(2πR2)r2 = 2m(π/2)r2(1 + ϵ)mV > 2mV (as

π > 2). By (1), there exists x ∈ c \ {0} with Φ0(x) ∈ KR, so every embedding of x has modulus ≤ R

and the positive integer |NF/Q(x)| satisfies |NF/Q(x)| ≤ Rm < ⌊V ⌋+1, hence |NF/Q(x)| ≤ V . Writing

xOF = cac, the integral ideal ac lies in c−1 and satisfies NF/Q(ac) = |NF/Q(x)|/NF/Q(c) ≤ √︁|∆F |.

Finally,

for

biquadratic

E

(m

=

4),

every

x

∈

OE

\

{0}

satisfies

∥Φ0(x)∥22

=

∑︁4
k=1

|σk

(x)|2

≥

4(︁∏︁k4=1 |σk(x)|2)︁1/4 = 4|NE/Q(x)|1/2 ≥ 4 by the arithmetic–geometric mean inequality, so the open

Euclidean ball B2(0, 2) ⊂ R4 contains no nonzero vector of Φ0(OE). By the contrapositive of (1),

10

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

24 √︁|∆E |

≥

vol(B2(0, 2))

=

π2 2

· 24,

so

√︁|∆E |

≥

π2 2

>

9 2

(as

π

>

3),

giving

|∆E| >

81 4

and

hence

|∆E| ≥ 21.

□

2.3. Deterministic Fixed-Point Arithmetic and Bounded-Dimension Modular HNF.

Lemma 2.2 (Deterministic Fixed-Point Functions and Bounded-Dimension Modular HNF). All

procedures below are explicit, parameter-free, deterministic multi-tape Turing-machine algorithms

with effective absolute implied constants:

(1) (ApproxLog(u, v, M ).) Given integers u, v ≥ 1 and M ≥ 4, putting β := max(︁⌈log2(u +

1)⌉, ⌈log2(v +1)⌉)︁, outputs a dyadic rational ℓˆ︁ ∈ 2−M Z with | ln(u/v)−ℓˆ︁| < 2−M in O(︁(M +β)3)︁

bit operations.

(2) (ApproxExp(a, Q, M ).) Given integers a ∈ Z, Q ≥ 1, and M ≥ 4, setting x := a · 2−Q and

R := 1 + ⌊|x|⌋ ≥ 1, outputs eˆ︁ ∈ 2−M Z with |ex − eˆ︁| < 2−M in O(︁(M + R + Q)3)︁ bit operations.

(3) (ApproxSqrt(u, v, M ).) Given integers u, v ≥ 1 and M ≥ 2, putting β := max(︁⌈log2(u +

1)⌉, ⌈log2(v + 1)⌉)︁, outputs sˆ︁ ∈ 2−M Z with |√︁u/v − sˆ︁| < 2−M in O(︁(M + β)3)︁ bit operations.

(4) (ModHNF and CongKernel.) Given integers 1 ≤ m ≤ 4, k ≥ 1, Dmod ≥ 1, and columns

a1, . . . , ak ∈ Zm with ∥aj∥∞ ≤ H, ModHNF computes the unique upper-triangular column

Hermite Normal Form Hout = (hij) ∈ Zm×m (hii ≥ 1, hij = 0 for i > j, 0 ≤ hij < hii for

i

<

j)

of

the

lattice

Λ

:=

∑︁k
j=1

Zaj

+

DmodZm

in

O(︁k(log(Dmod

+

H

+

2))3)︁

bit

operations.

Given such a basis Hin ∈ Zm×m of a lattice Λ ⊇ DmodZm and vectors w1, . . . , wr ∈ Zm with

∥wν∥∞ ≤ H, CongKernel computes the upper-triangular column HNF of Λ′ := {y ∈ Λ : wνT y ≡ 0 (mod Dmod) for all 1 ≤ ν ≤ r} in O(︁r(log(Dmod + H + 2))3)︁ bit operations.

Proof. (1) If u = v, output 0; if u < v, output −ApproxLog(v, u, M ). Assume u > v ≥ 1, and

reduce u/v to [1, 2) by finding the unique integer 0 ≤ k ≤ β with 2kv ≤ u < 2k+1v. Then

w

:=

u−2k v u+2k v

∈

[0,

1 3

),

and

ln(u/v)

=

k

ln

2

+

ln

1+w 1−w

,

where

ln

1+y 1−y

=

2

∑︁∞
j=0

y2j+1 2j+1

for

|y|

<

1

(in

particular

ln 2

=

ln

1+1/3 1−1/3

).

Set

J

:=

M

+ ⌊log2(k + 4)⌋ + 1

and

M′

:=

M

+ ⌊log2(8J(k + 4))⌋ + 1

(so

M ′ > M ). For integers p ≥ 0 and q ≥ 1 with 3p ≤ q, compute Sint(p, q) as follows: if p = 0 return

0; else set t0 := ⌊2M′+1p/q⌋, tj+1 := ⌊tjp2/q2⌋ (0 ≤ j ≤ J − 2), and return ∑︁jJ=−01⌊tj/(2j + 1)⌋. By

induction on j, 0 ≤ 2M′+1(p/q)2j+1 − tj < 2: the base j = 0 holds with < 1, and for the step,

0

≤

(︁2M′+1(p/q)2j+1 − tj)︁(p/q)2 + (︁tjp2/q2 − ⌊tjp2/q2⌋)︁

<

2

·

1 9

+

1

<

2.

Hence

0

≤

2M ′ +1 (p/q)2j +1 2j+1

−

⌊

tj 2j+1

⌋

<

2 2j+1

+

1

≤

3

for

each

j,

while

the

series

tail

satisfies

2

∑︁∞
j=J

(p/q)2j+1 2j+1

≤

2 3

∑︁∞
j=J

9−j

=

3 4

9−J

< 2−2J .

Since 2J > 2M (k + 4) (M ≥ 4) and 2M′ >

2M · 8J(k + 4), we get

0

≤

ln

q q

+ −

p p

−

2−M′ Sint(p,

q)

<

3J 2−M′ + 2−2J

<

(︃ 3 1 )︃ 2−M +
8 16 k + 1

=

7 2−M .
16 k + 1

Compute s1 := Sint(1, 3) once, s2 := Sint(u − 2kv, u + 2kv), and stot := ks1 + s2; then 0 ≤ ln(u/v) −

2−M ′ stot

<

7 16

2−M

.

Output

ℓˆ︁ :=

2−M ⌊︁2M−M′ stot

+

1 2

⌋︁,

giving

| ln(u/v) − ℓˆ︁|

<

(

7 16

+

1 2

)2−M

<

2−M

in O(︁J(M + β)2)︁ = O(︁(M + β)3)︁ bit operations.

(2)

If

a=

0,

output

1.

Suppose

a

>

0,

so

0<x

<

R,

and

halve

x

until

it

lies

in

(0,

1 2

)

before

repeated squaring: T := M + 2R + s +

set 8≥

s := ⌊log2(2R)⌋ + 1 ≥ 16, M1 := 2T , and J :=

2 (so 2s > 2R M1 + 4. Iterate

> u0

2x :=

and y := x · 2M1 and uj+1

2−s := ⌊︁

∈

(0,
uj a

1 2

)),

⌋︁

(j+1)2Q+s

for

0

≤

j

≤

J

− 2.

By

induction

on

j,

0

≤

2M1

yj j!

− uj

<

2

(base

j

=

0

has

error

0;

the

induction

step

has

error

<

2

·

y j+1

+

1

≤

2y + 1 < 2

since

y

∈

(0,

1 2

)),

and

∑︁∞
j=J

yj j!

<

∑︁∞
j=J

2−j

= 21−J

< 2−M1 ,

so

z0

:=

2−M1

∑︁J −1
j=0

uj

≥

1

satisfies

0

≤

ey

− z0

<

(2J

+ 1)2−M1

=

(4T

+ 9)2−2T .

Square s

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

11

times via zr+1 := 2−M1⌊2M1zr2⌋ (0 ≤ r ≤ s − 1). Putting αr := 1 − zre−2ry ∈ [0, 1), we have

0 ≤ zr2 − zr+1 < 2−M1 and e2r+1y > 1, so αr+1 = 1 − (1 − αr)2 + (zr2 − zr+1)e−2r+1y < 2αr + 2−M1 .

Inductively αs ≤ 2sα0 + (2s − 1)2−M1 < 2s(4T + 10)2−2T . Since ex < eR < 4R = 22R and

4T

+ 10

<

2T

for

all

T

≥

16,

we

obtain 0

≤

ex − zs

=

exαs

<

22R+s−T

=

2−(M +8)

<

1 4

2−M

.

Rounding

zs

to

the

nearest

multiple

of

2−M

gives

|eˆ︁ − ex|

<

3 4

2−M

<

2−M

in

O(︁J (M1

+ Q)2)︁

=

O(︁(M + R + Q)3)︁ bit operations. If a < 0, compute w := ApproxExp(−a, Q, M + 4); since e−x > 1

and |w − e−x| < 2−(M+4)

≤ 2−8, we have w >

1 2

,

so

|w−1

−

ex|

=

|w−e−x| we−x

< 2−(M+3).

Compute

e˜︁

:=

2−(M +2) ⌊2M +2 /w⌋

(0

≤

w−1

− e˜︁

<

2−(M +2) ,

hence

|e˜︁− ex|

<

3 8

2−M

)

and

round

e˜︁

to

the

nearest

multiple of 2−M , giving (3) Compute N0 :=

error

<

7 8

2−M

<

2−M .

⌊22M+4u/v⌋ and binary-search

t

:=

√ ⌊ N0⌋

∈

[0, 2M+2+β],

so

t2

≤

N0

≤

22M+4u/v < N0 + 1 ≤ (t + 1)2, giving 0 ≤ √︁u/v − t · 2−(M+2) < 2−(M+2) =

1 4

2−M

.

Output

sˆ︁ :=

2−M ⌊(t + 2)/4⌋

(the

nearest

multiple

of

2−M ),

achieving

|√︁u/v − sˆ︁|

<

3 4

2−M

<

2−M

in

O(︁(M + β)3)︁ bit operations.

(4) For ModHNF, reduce every entry of a1, . . . , ak modulo Dmod and append the columns of DmodIm (denoting by e1, . . . , em the standard basis of Zm); the column span equals Λ. Process
rows i = m, m − 1, . . . , 1 sequentially, maintaining a list of active columns vanishing in rows > i and

containing {Dmoder : 1 ≤ r ≤ i}. Scanning the active columns for row i, pass any column c with ci = 0 directly to the residual list R for row i − 1 (in particular {Dmoder : 1 ≤ r < i} ⊆ R). On the

first column c with ci ≠ 0, negate c if ci < 0 and reduce its entries in rows 1, . . . , i − 1 modulo Dmod to initialize the pivot p. For each subsequent column c with ci ≠ 0, compute g := gcd(pi, |ci|) ≥ 1 and

Bézout coefficients u, v ∈ Z (|u| ≤ |ci|/g, |v| ≤ pi/g) with upi + vci = g via extended Euclidean gcd, put a′ := pi/g and b′ := ci/g (so ua′ + vb′ = 1), replace (p, c) unimodularly by (up + vc, −b′p + a′c)

while reducing entries in rows 1, . . . , i − 1 modulo Dmod, and append the updated column (which

now has 0 in row i) to R. Since Dmoder ∈ Λ for all r < i, reducing rows < i modulo Dmod

preserves Λ; since Dmodei is scanned, a final pivot p(i) with 1 ≤ pi(i) | Dmod is always obtained in

O(k + m) extended-GCD steps on O(log(Dmod + 2))-bit integers. After row 1, for i = m, . . . , 1 and

j = i + 1, . . . , m, replace p(j) by p(j) − ⌊pi(j)/p(ii)⌋p(i) to obtain (p(1), . . . , p(m)) in upper-triangular

column HNF spanning Λ (uniqueness follows since hii is the least positive i-th coordinate of vectors

in Λ vanishing below row i), in O(︁k(log(Dmod + H + 2))3)︁ bit operations.

For CongKernel, process w1, . . . , wr sequentially: given a basis L = (ℓ1, . . . , ℓm) of Λ ⊇ DmodZm

(with entries in [0, Dmod]) and w ∈ Zm, put vj := (wT ℓj) mod Dmod (1 ≤ j ≤ m), vm+1 := Dmod ≥ 1,

and initialize (c1, . . . , cm+1) ∈ (Zm)m+1 to (e1 mod Dmod, . . . , em mod Dmod, 0). A vector y = Lz

(z

∈

Zm)

satisfies

wT y

≡

0

(mod Dmod)

if

and

only

if

∑︁m
j=1

vj

zj

+ vm+1zm+1

=

0

for

some

zm+1 ∈ Z. Scanning j = 1, . . . , m + 1, maintain a single positive pivot (ps, pvec) and m non-

pivot vectors with zero scalar entry by applying the same unimodular extended-GCD replacement

(upvec + vcj, −b′pvec + a′cj) mod Dmod whenever vj ̸= 0. Since vm+1 = Dmod ≥ 1, this finishes

with a single pivot ps = gcd(v1, . . . , vm+1) and m non-pivot columns c′1, . . . , c′m recording the top

m coordinates modulo Dmod of an exact Z-basis of the kernel; since DmodZm ⊆ {y ∈ Λ : wT y ≡ 0

(mod Dmod)}, calling ModHNF on (Lc1′ , . . . , Lc′m) with modulus Dmod yields the exact HNF basis

in O(︁r(log(Dmod + H + 2))3)︁ bit operations across all r congruences.

□

2.4. Elementary Chebyshev, Primorial, and Smooth-Number Bounds.

Lemma 2.3 (Elementary Chebyshev, Primorial, and Smooth-Number Bounds).

(1)

For

every

real

x ≥ 1,

∏︁
p≤x

prime

p

≤

4x.

For

every

real

Y

≥ 4096,

π(Y ) − π(Y /2) >

Y 12 ln

Y

.

(2) For every integer K ≥ 1, the K-th rational prime qK satisfies qK ≤ 40K ln(K + 2) and

qK

<

(K

+ 2)3,

and

PK

=

∏︁K
j=1

qj

satisfies

ln PK

<

3K

ln(K

+ 2);

moreover,

(q1, . . . , qK )

and

PK are computed deterministically by trial division in O(︁(K + 2)8)︁ bit operations.

12

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

(3) Let

X

≥1

be

real,

let

u≥2

be

an integer such

that Y

:= ⌊X1/u⌋ ≥ 4096

and

u≤

Y 24 ln

Y

,

and let m ≥ 1 be an integer satisfying #{r prime : Y /2 < r ≤ Y, r | m} ≤

Y 24 ln

Y

.

Then

Ψm(X, Y ) > X (25 ln X)−u.

Proof. (1)

For

∏︁
p≤x

p

≤

4x,

induct

on

M

:=

⌊x⌋

≥

1.

For M = 1, 2 we have 1 ≤ 4 and

2 ≤ 16.

For M

≥ 3:

if M

= 2k is even (k ≥ 2), M

is

composite,

so

∏︁
p≤2k

p

=

∏︁
p≤2k−1

p

≤

42k−1 < 4x; if M = 2k + 1 is odd (k ≥ 1), every prime p ∈ (k + 1, 2k + 1] divides (︁2kk+1)︁, so

∏︁
k+1<p≤2k+1

p

≤

(︁2k+1)︁
k

≤

1 2

· 22k+1

=

4k

(as

(︁2k+1)︁
k

=

(︁2k+1)︁
k+1

both

appear

in

(1 + 1)2k+1),

giving

∏︁
p≤2k+1

p

≤

4k+1

·

4k

=

42k+1

≤

4x.

Next let Y ≥ 4096 and set n := ⌊Y /2⌋ ≥ 2048. To bound π(2n) − π(n) from below via the

prime Jp :=

factorization of (︁2nn)︁, Legendre’s formula ⌊ln(2n)/ ln p⌋. Each summand lies in {0,

gives 1}, so

vp(︁(︁2nn)︁)︁ pvp((2nn))

= ≤

∑︁Jp
j=1

(︁⌊2n/pj

⌋

pJp ≤ 2n; for

− p

2⌊n/pj⌋)︁ where √
> 2n we have

Jp ≤ 1, vp(︁(︁2nn)︁)︁

so =

vp(︁(︁2nn)︁)︁ ≤ 1; and for p 0. Splitting the prime

∈ (2n/3, n] we have

factorization

of

(︁2n)︁
n

Jp = 1, ⌊2n/√p⌋ = 2, an√d ⌊n/p⌋ = 1, so across p ≤ 2n, p ∈ ( 2n, 2n/3], and

p

∈

(n,

2n],

and

using

4n

=

∑︁2n
j=0

(︁2n)︁
j

≤

(2n

+

1)(︁2nn)︁,

yields

4n

≤

(︄2n)︄

≤

√
(2n) 2n · 42n/3 · (2n)π(2n)−π(n).

2n + 1

n

√

Taking

log2

and

dividing

by

n,

both

log2(2n+1) n

and

2n log2(2n) n

decrease

for

n

≥

2048

(since

d dt

(︁t−1/2

ln t)︁

=

1−

1 2

ln t

t3/2

<

0

for

t

≥

8),

so

evaluating

at

n

=

2048

(2n

=

212)

gives

π(2n) − π(n)

n

log2(2n)

≥

2 − log2(4097) − 64 · 12

3

2048

2048

>

2 781 −
3 2048

=

1753 6144

>

1 .
4

Since n ≤ Y /2 < n + 1 (so π(Y /2) = π(n)), 2n ≤ Y

(so π(Y ) ≥ π(2n)), n >

Y 2

−1 ≥

2047 4096

Y

,

and

ln 2

=

2

∑︁∞
j=0

1 (2j+1)32j+1

>

2 3

+

2 81

>

0.69,

we

conclude

n ln 2

2047 · 0.69 Y

Y

π(Y ) − π(Y /2) ≥ π(2n) − π(n) >

>

>

.

4 ln(2n)

16384 ln Y 12 ln Y

(2) For and xK >

K 40

≥ 35, put xK := 40K ln(K ·35·3 = 4200 > 4096. Sin√ce

+ 2). Since

eu/2

>

1+

u 2

K +

+
u2 8

2≥ >u

37 > 27 for all u

> >

e3 0

, we have ln(K gives ln t = 2 ln

√+ 2) >√3 t< t

for all t ≥ 1, we have 40 ln(K +2) < 40 K + 2 < (K +2)2 (as (K +2)3/2 > 363/2 = 216 > 40), hence

xK

< (K +2)3 and ln xK

< 3 ln(K+2).

By (1), π(xK)

≥ π(xK )−π(xK /2) >

xK 12 ln xK

>

40K ln(K+2) 36 ln(K+2)

>

K, so qK ≤ xK < (K + 2)3. For 1 ≤ K ≤ 34, direct inspection shows there are 34 primes ≤ 139

(q34 = 139): for K ∈ {1, 2, 3} we have qK ≤ 5 < min(︁40K ln(K + 2), (K + 2)3)︁, and for 4 ≤ K ≤ 34

we have qK ≤ 139 < 160 < 40 · 4 ln 6 ≤ 40K ln(K + 2) and qK ≤ 139 < 216 = 63 ≤ (K + 2)3. Finally, PK ≤ qKK < (K + 2)3K , so ln PK < 3K ln(K + 2); testing each integer 2 ≤ n < (K + 2)3

for primality by trial division up to n − 1 and multiplying the first K primes sequentially takes

O(︁(K + 2)6(log(K + 2))2 + K(ln PK )2)︁ = O(︁(K + 2)8)︁ bit operations.

(3) By (1) and the hypothesis on m, the set S := {r prime : Y /2 < r ≤ Y, r ∤ m} has cardinality

Mpr := |S| >

Y 12 ln Y

−

Y 24 ln Y

=

Y 24 ln Y

≥ u.

Distinct u-element subsets {r1 < · · · < ru} ⊆ S

yield

distinct integers n = r1 · · · ru satisfying 1 ≤ n ≤ Y u ≤ X, P +(n) ≤ Y , and gcd(n, m) = 1. Since

Mpr ≥ u implies

Mpr−j u−j

≥

Mpr u

for 0 ≤ j

< u, and since Y

> X1/u − 1 ≥

4096 4097

X

1/u

and u ln Y

≤ ln X,

we get

Ψm(X, Y )

≥

(︄ )︄ Mpr u

≥

(︃ Mpr )︃u u

>

(︃ Y )︃u 24u ln Y

>

(︄ 4096

X1/u )︄u

24 · 4097 ln X

>

X (25 ln X)−u.

□

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

13

3. Deterministic Miller Order Testing and Compatible Multiquadratic Square Roots

We now formalize Miller’s deterministic 2-adic order test, identify the active prime-or-semiprime
quadratic splitting character when N has at least two distinct odd prime divisors, and show that if
none of q0 = −1, q1 = 2, . . . , qK splits N , then one can deterministically extract compatible modular square roots across 2K − 1 distinct squarefree radicands dividing PK.

Lemma 3.1 (Deterministic Order Test, Active Character, and Compatible Square Roots). Let

N

=

∏︁s
i=1

pai i

≥

3

be

an

odd

integer

with

s

≥

1

distinct

odd

primes

p1

<

···

<

ps

and

integers

ai

≥

1,

put ei := v2(pi − 1) ≥ 1, and let M˜︂ = 2tuodd ≥ 2 (t ∈ Z≥1, uodd ∈ Z≥1 odd) satisfy (pi − 1) | M˜︂ for

all 1 ≤ i ≤ s.

(1) (Procedure SplitTest(N, M˜︂, z).) Given (N, M˜︂) and an integer z with |z| ≤ N 2, extract t =

v2(M˜︂) and uodd = M˜︂/2t by stripping trailing zero bits from the binary representation of

M˜︂, and reduce z0 := z mod N ; if z0 = 0 return TRIVIAL; compute g := gcd(z0, N ) and return FACTOR(g) if 1 < g < N . Otherwise compute b0 := z0uodd mod N , and iterate k =

0, 1, . . . , t starting from b0: compute gk := gcd((bk − 1) mod N, N ), returning FACTOR(gk) if

1 < gk < N , else returning ORDER(k, b0) immediately if bk = 1, and otherwise (for k < t)

setting bk+1 := b2k mod N . Whenever no factor is returned, SplitTest returns ORDER(r, b0) at

r = min{0 ≤ k ≤ t : bk = 1} with br−1 ≡ −1 (mod N ) (whenever r ≥ 1) and ord(Z/piaiZ)∗(b0) =

ordF∗pi (b0) = 2r < N for every 1 ≤ i ≤ s. This halts in O(︁(ln M˜︂)(ln N )2)︁ bit operations.

(2) (Active splitting character for s ≥ 2.) Suppose s ≥ 2. Define (q, χ) as follows: if not all ei

are equal, fix i∗ ∈ {1, . . . , s} maximizing ei and set q := pi∗ (odd prime, P −(N ) ≤ q < N )

and

χ(z)

:=

(︁

z pi∗

)︁;

if

e1

=

···

=

es

=:

e∗,

set

q

:=

p1p2

(P −(N )

=

p1

<

p2,

q

≤

N)

and

χ(z)

:=

(︁ z )︁
p1 p2

=

(︁

z p1

)︁(︁

z p2

)︁.

Then for every integer z with |z| ≤ N 2 satisfying χ(z) = −1,

SplitTest(N, M˜︂, z) returns FACTOR(g) for a nontrivial divisor 1 < g < N of N . (3) (Compatible multiquadratic square roots.) Let K ≥ 1 be an integer with P −(N ) > qK.
There is an explicit deterministic multi-tape Turing-machine algorithm halting in worst-case

O(︁K(ln M˜︂)(ln N )2 + K(ln N )4 + 2K K(ln N + ln PK )2)︁ bit operations that, given (N, M˜︂, K)

and q1, . . . , qK, either outputs a verified nontrivial divisor 1 < g < N of N , or outputs base

squarefree integers d(1), . . . , d(K) dividing PK and pairs (dℓ, sℓ)ℓ∈F2K\{0} such that: • the integers dℓ ∈ Z \ {1} are pairwise distinct, squarefree, and satisfy dℓ | PK (so |dℓ| ≤ PK

and gcd(2dℓ, N ) = 1), and for each ℓ ∈ F2K \ {0} there exists mℓ ∈ Z≥1 with mℓ | PKK such

that

∏︁
r:ℓr =1

d(r)

=

dℓmℓ2;

• each sℓ ∈ (Z/N Z)∗ satisfies sℓ2 ≡ dℓ (mod N );

• for every distinct pair ℓ1, ℓ2 ∈ F2K \ {0} with ℓ3 := ℓ1 + ℓ2 ∈ FK2 \ {0}, we have dℓ3 =

dℓ1 dℓ2 / gcd(|dℓ1 |, |dℓ2 |)2, and (sℓ1 , sℓ2 , sℓ3 ) is compatible for (dℓ1 , dℓ2 , dℓ3 ) modulo N (and

hence modulo every odd divisor M ≥ 3 of N ).

Proof. (1) When gcd(z0, N ) = 1, Fermat’s little theorem and (pi − 1) | M˜︂ imply bt ≡ z0M˜︁ ≡ 1

(mod pi) for every 1 ≤ i ≤ s, so gt ≥ p1 · · · ps > 1. If no nontrivial factor is returned, then gt = N , so bt = 1. If r = 0, then b0 = 1 has order 1 = 20 modulo every pai i and pi. If r ≥ 1, then

br−1 ≠ 1, so gr−1 ̸= N ; since no factor was returned, gr−1 = 1, so pi ∤ (br−1 − 1) for all i. As

piai | each

(br pi

−1) = is odd,

(br−1 −1)(br−1 −1 ̸≡ 1 (mod

+1), we obtain pai i | pi), so b0 has exact

(br−1 +1) for all i, i.e., br−1 ≡ −1 (mod order 2r in both (Z/pai iZ)∗ and Fp∗i; in

N ). Since particular

2r | (p1 − 1) < N . Using binary exponentiation reading the bits of uodd sequentially and standard

quadratic multiplication, division, and Euclidean gcd modulo N , the bit cost is O(︁(ln M˜︂)(ln N )2)︁.

(2) First recall Euler’s criterion for an odd prime p: the squaring map x → ↦ x2 on F∗p has kernel

{±1},

so

the

p−1 2

squares

in

Fp∗

satisfy

y(p−1)/2

=

1

and

exhaust

all

roots

of

X(p−1)/2 − 1

in

Fp;

14

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

every non-square y ∈ F∗p satisfies (y(p−1)/2)2 = 1 and y(p−1)/2 ̸= 1, hence y(p−1)/2 = −1, proving

y(p−1)/2

≡

(︁ y )︁
p

(mod

p)

for

all

y

∈

F∗p.

Now let χ(z) = −1. Then gcd(z, q) = 1, so z0 = z mod N ≠ 0; if g = gcd(z0, N ) > 1, then

gcd(g, q) = 1 gives 1 < g ≤ N/q < N , returning FACTOR(g). Suppose gcd(z0, N ) = 1 and, for contradiction, SplitTest returns ORDER(r, b0). Write pi − 1 = 2eimi (2 ∤ mi). Since 2 ∤ uodd,

Euler’s

criterion

gives

b2ei −1 mi
0

≡ (z0(pi−1)/2)uodd

≡

(︁ z )︁
pi

(mod pi).

If not all ei

are equal, pick i0

with

ei0

<

ei∗ :

then

b2ei∗ −1mi∗
0

≡ χ(z) =

−1

(mod pi∗ )

forces

2r

∤

2ei∗ −1mi∗ ,

so

r

≥

ei∗ ,

whereas

2r

|

(pi0

− 1)

=

2ei0 mi0

forces

r

≤

ei0

<

ei∗ ,

a

contradiction.

If

e1

=

···

=

es

=

e∗,

then

(︁ z )︁
pi1

=

−1

and

(︁ z
pi2

)︁

=

+1

for

{i1, i2} =

{1, 2}:

the

former

gives

r

≥ e∗,

while

the

latter

gives

b2e∗ −1 mi2
0

≡1

(mod pi2), so 2r | 2e∗−1mi2 and hence r ≤ e∗ − 1, a contradiction.

(3) Since P −(N ) > qK ≥ 2, we have gcd(qj, N ) = 1 for all 0 ≤ j ≤ K. Run SplitTest(N, M˜︂, qj)
for 0 ≤ j ≤ K; if any call returns a nontrivial factor, output it. Otherwise we obtain ORDER(rj, zj) (zj = qjuodd mod N ) for all 0 ≤ j ≤ K. To express all zj as powers of a single 2-power generator
modulo N , fix j∗ ∈ {0, . . . , K} maximizing rj, and set r∗ := rj∗ < log2 N (note r∗ ≥ r0 = 1 since q0 = −1) and ζ := zj∗, with ζ−1 := ζ2r∗−1 mod N . Note that for any odd prime power pa, x2 ≡ 1 (mod pa) implies x ≡ ±1 (mod pa) (as gcd(x − 1, x + 1) | 2). For each 0 ≤ j ≤ K,
determine mj ∈ {0, . . . , 2r∗ − 1} with zj ≡ ζmj (mod N ) bit-by-bit: initialize m := 0, and for ν = 0, 1, . . . , r∗ − 1, maintaining the invariant (zjζ−m)2r∗−ν ≡ 1 (mod N ) (valid at ν = 0 since rj ≤ r∗), compute wν := (zjζ−m)2r∗−1−ν mod N and gν := gcd((wν − 1) mod N, N ). Since wν2 ≡ 1 (mod piai), we have wν ≡ ±1 (mod piai) for each i. If 1 < gν < N , output gν; if gν = N , then wν ≡ 1 (mod N ) and we keep m unchanged; if gν = 1, then wν ≡ −1 (mod N ), and updating m ← m + 2ν multiplies wν by (ζ−2ν )2r∗−1−ν = ζ−2r∗−1 ≡ −1 (mod N ), restoring (zj ζ−m)2r∗−ν−1 ≡ 1 (mod N ). At ν = r∗, we have zjζ−mj ≡ 1 (mod N ). Since r∗ < log2 N , this loop takes O(K(ln N )4) bit
operations.

Write {0, . . . , K} \ {j∗} = {i1 < i2 < · · · < iK}. To kill odd exponents of ζ and form modular square roots, for each 1 ≤ r ≤ K, put δr := mir mod 2 ∈ {0, 1}, set d(r) := qjδ∗r qir , and set

s(r) := (d(r))(uodd+1)/2 (ζ−1)(mir +δr)/2 mod N ∈ (Z/N Z)∗.

Since 2 | (mir + δr), zj∗ = ζ, and zir ≡ ζmir (mod N ), we have

(s(r))2 ≡ (d(r))uodd+1ζ−(mir +δr) ≡ d(r) · zjδ∗r zir · ζ−(mir +δr) ≡ d(r) (mod N ).

For

each

ℓ

=

(ℓ1, . . . , ℓK )

∈

FK2

\

{0},

treating

ℓr

∈

{0, 1}

as

integers,

write

w(ℓ)

:=

∑︁K
r=1

ℓr δr

=

2k(ℓ) + ε(ℓ) with k(ℓ) ∈ Z≥0 (k(ℓ) ≤ K) and ε(ℓ) ∈ {0, 1}, and compute

dℓ := qjε∗(ℓ) ∏︂ qir ,
r:ℓr =1

sℓ := qj−∗k(ℓ) ∏︂ s(r) mod N ∈ (Z/N Z)∗.
r:ℓr =1

Because qj∗, qi1, . . . , qiK are the distinct elements of {−1, 2, 3, . . . , qK } and {r : ℓr = 1} ≠ ∅, the

integers dℓ are squarefree, unequal to 1, divide PK, and determine {r : ℓr = 1} uniquely via their prime

divisors and

sign,

so

they

are

pairwise

distinct.

Moreover

∏︁
r:ℓr =1

d(r)

=

qjw∗(ℓ)

∏︁
r:ℓr =1

qir

= dℓm2ℓ

with

mℓ

:= |qj∗ |k(ℓ) | PKK ,

and

sℓ2

≡

qj−∗2k(ℓ)

∏︁
r:ℓr =1

d(r)

= dℓ

(mod

N ).

Finally, let ℓ1, ℓ2 ∈ FK2 \ {0} be distinct, and put ℓ3 := ℓ1 + ℓ2 ∈ FK2 \ {0} and I11 := {1 ≤ r ≤

K

: ℓ1,r

=

ℓ2,r

= 1}.

Then

w(ℓ1)

+

w(ℓ2)

−

w(ℓ3)

=

2

∑︁
r∈I11

δr ,

so

k(ℓ3) − k(ℓ1) − k(ℓ2) +

∑︂ δr

=

ε(ℓ1) + ε(ℓ2) − ε(ℓ3) 2

=

1ε(ℓ1)=ε(ℓ2)=1

r∈I11

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

15

(as ε(ℓ3) ≡ ε(ℓ1) + ε(ℓ2) (mod 2) and ε(ℓi) ∈ {0, 1}). Hence

sℓ1 sℓ2 sℓ−31

≡

qjk∗(ℓ3)−k(ℓ1)−k(ℓ2)

∏︂

d(r)

=

q 1ε(ℓ1 )=ε(ℓ2 )=1
j∗

∏︂

qir

r∈I11

r∈I11

(mod N ).

The

integer

M12

:=

q 1ε(ℓ1 )=ε(ℓ2 )=1
j∗

∏︁
r∈I11

qir

is

the

exact

product

of

those

elements

of

{−1, 2, 3, . . . , qK}

appearing in both dℓ1 and dℓ2: thus |M12| = gcd(|dℓ1|, |dℓ2|), and M12 < 0 if and only if q0 = −1

appears in both dℓ1 and dℓ2, i.e., if and only if dℓ1 < 0 and dℓ2 < 0. Hence M12 = η12 and

sℓ1 sℓ2 ≡ η12sℓ3 (mod N ).

□

4. Deterministic Unit and Principal-Ideal Enumeration in Quadratic and Biquadratic Fields

To certify cocycle-free ideal-character extensions in Section 5, we need deterministic algorithms that enumerate the modular images in (Z/N Z)∗ of generating sets of units and generators of all coprime principal ideals of bounded norm in both quadratic and biquadratic number fields, without ever writing down coefficient-exploded algebraic integers. We first record the exact four-dimensional case of the deterministic lattice-basis reduction theorem of Lenstra, Lenstra, and Lovász [38].

Proposition 4.1 (Deterministic LLL Basis Reduction in Z4; Lenstra–Lenstra–Lovász [38, Props. 1.6,

1.9, and 1.26]). Let Mˆ︂ ∈ Z4×4 be a nonsingular integer matrix whose columns have Euclidean

norms bounded by Bin ≥ 2.

Running

the

deterministic

δ

=

3 4

Lenstra–Lenstra–Lovász

basis-

reduction algorithm (maintaining exact integer Bareiss Gram–Schmidt minors) on the columns of Mˆ︂

halts in O(︁(log Bin)3)︁ bit operations and outputs a Z-basis (b1, b2, b3, b4) of Mˆ︂Z4 together with a

unimodular matrix U ∈ Z4×4 (| det U | = 1) satisfying Mˆ︂U = (b1, b2, b3, b4), whose Gram–Schmidt

orthogonalization

(b1∗, b∗2, b3∗, b4∗)

(bj

=

bj∗

+

∑︁j−1
i=1

µjib∗i )

satisfies

1 |µji| ≤ 2

(1 ≤ i < j ≤ 4),

∥bi∗∥2 ≥ 2−(i−1)/2∥b1∥2

∥b1∥2 ≤ 23/4| det Mˆ︂|1/4.

(1 ≤ i ≤ 4),

Lemma 4.2 (Deterministic Quadratic and Biquadratic Unit and Principal-Ideal Enumeration). √
(1) (Quadratic fields.) Let d ∈ Z \ {1} be squarefree, put F := Q( d) and D := |∆F | ≤ 4|d|, let Z ≥ 1 be an integer, let N ≥ 3 be an odd integer with gcd(d, N ) = 1, and let s ∈ (Z/N Z)∗
satisfy s2 ≡ d (mod N ).

(a) Assume N > max(D, Z). There is an explicit deterministic multi-tape Turing-machine

algorithm running in poly(D, Z, log N ) bit operations that either outputs a nontrivial divisor

1 < g < N of N , or outputs a finite subset UF ⊆ (Z/N Z)∗ containing φF,N (u) for every

u in a generating set of OF∗ , and containing, for every principal ideal a ∈ PF+(N ) with

1 ≤ NF/Q(a) ≤ Z, the residue φF,N (γ) f√or at least one generator γ of a.

(b) Suppose d > 0 and assume N > max(⌊ D⌋, Z). Then OF∗ = {±εnd : n ∈ Z} for a unique

fundamental

unit

εd

∈ OF∗

with

σF,1(εd) > 1,

satisfying

2 5

< ln σF,1(εd) <

1 2

D

ln

D.

Every

nonzero

integral

ideal

a

⊂
√

OF

factors

uniquely

as

m0I(a, b)

with

m0

∈ Z≥1

and

a

primitive

ideal

I(a, b) := aZ +

b+ 2

D

Z

(a

∈ Z≥1,

b

≡

D

(mod

2),

4a

| (D − b2),

NF/Q(I(a, b))

= a).

Given (d, N, s), any such (ain, bin) with 1 ≤ ain ≤ Z and gcd(ain, N ) = 1, and any integer

Q ≥ 4, a deterministic algorithm halting in poly(Q, D, log(Z + 2), log N ) bit operations

either outputs a divisor 1 < g < N , certifies that I(ain, bin) is non-principal, or outputs φF,N (εd), ℓˆ︁ε ∈ 2−QZ with |ℓˆ︁ε − ln σF,1(εd)| < 2−Q, and—for some generator γ of I(ain, bin) satisfying ⃓⃓ln |σF,1(γ)/σF,2(γ)|⃓⃓ < 3 ln σF,1(εd)—the residue φF,N (γ) and dyadic rationals

ℓˆ︁1, ℓˆ︁2 ∈ 2−QZ with ⃓⃓ℓˆ︁ν − ln |σF,ν (γ)|⃓⃓ < 2−Q (ν = 1, 2).

16

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

(2)

(Biquadratic fields.) Let d1d2/ gcd(|d1|, |d2|)2 and E

d1, d2√ ∈ := Q( d1,

√Z \ {1} d2), let

be ZE

distinct ≥ 1 be an

squarefree integer, let

integers, put d3 N > max(64|∆E|,

:= ZE )

be an odd integer with gcd(d1d2d3, N ) = 1, and let (s1, s2, s3) ∈ ((Z/N Z)∗)3 be compatible

for (d1, d2, d3) modulo N . There is an explicit deterministic multi-tape Turing-machine

algorithm running in poly(|∆E|, ZE, log N ) bit operations that either outputs a nontrivial divisor 1 < g < N of N , or outputs a finite subset UE ⊆ (Z/N Z)∗ containing φE,N (u) for every u in a generating set of OE∗ , and containing, for every principal ideal B ∈ PE+(N ) with
1 ≤ NE/Q(B) ≤ ZE, the residue φE,N (β) for at least one generator β of B.

√

Proof.

Part

1

(Imaginary

case

d < 0).

Here

D = −∆F

≥3

and

every

α=

x+y ∆F 2

∈ OF

\ {0}

satisfies NF/Q(α) =

x2+Dy2 4

∈ Z≥1.

Enumerate all (x, y) ∈ Z2 \ {(0, 0)} with |y| ≤ ⌊︁√︁⌊4Z/D⌋⌋︁,

|x| ≤ ⌊︁√︁4Z − Dy2⌋︁, and x ≡ yD (mod 2) (at most 15Z pairs). For each pair, put n := (x2 +

Dy2)/4 ∈ {1, . . . , Z} and compute g := gcd(n, N ): since 1 ≤ n ≤ Z < N , if g > 1 output g, and if

g = 1 add φF,N (α) ∈ (Z/N Z)∗ to UF . Every u ∈ OF∗ has NF/Q(u) = 1 ≤ Z, and every γ generating a ∈ PF+(N ) of norm ≤ Z has n ∈ [1, Z] with gcd(n, N ) = 1, so all of OF∗ and every such generator are included in O(Z(log N )2) bit operations.
√ Part 1 (Real case d > 0). Here D = ∆F ≥ 5 is not a square; put fD := ⌊ D⌋ ≥ 2, and

abbreviate σν := σF,ν. A nonzero integral ideal a0 ⊂ OF is primitive if a0 ̸⊆ mOF for every integer

m ≥ 2. Every nonzero integral ideal a factors uniquely as m0a0 with m0 ≥ 1 ma√ximal such that

a ⊆ m0OF and a0 primitive (NF/Q(a) = m20N√F/Q(a0)). Writing OF = Z + Z√D+2 D and putting

a

:=
√

min(a0 ∩ Z≥√1),

projecting

a√0 onto

Z

D+ 2

D

gives

a0

=

aZ

+

(︁u0

+

c

D+ 2

D√)︁Z

(c

≥

1);

since

D− 2

D (︁u0

+

c

D+ 2

D )︁ ∈

a0,

its

D+ 2

D -coordinate

−u0

is divisible
√

by

c,

and

a

D+ 2

D

∈

a0

gives

c

| a,

so

c

=

1

by

primitivity.

Thus

a0

=

I(a, b)

:=

aZ +

b+ 2

D

Z

with

b

≡
√

D

(mod

2)
√

(unique

modulo

2a),

NF/Q(I(a, b))

=

a,

and

ideal

closure

holds

if

and

only

if

(︁ b+
2

D )︁2

−

b

b+ 2

D

=

D−b2 4

∈

aZ,

i.e., 4a | (D − b2) (conversely every such (a, b) defines a primitive ideal). For any such (a, b), any

˜b ≡ b (mod 2a), θ :=

b′2 ≡ ˜b2 (mod 4a′) as

θ

˜b+√D 2

=

D−˜b2 4

= ±aa′

−˜b+√D 2

∈

OF

\ {0},

a′

b′ ≡ −˜b (mod 2), hence

yield the ideal identity

:= 4a′

|D−˜b2 4a
| (D

| ∈ Z≥1 − b′2)),

, and any b′ ≡ −˜b (mod 2a′

the

equations

θa

=

a

−˜b+√D 2

)

(so and

θ I(a, b) = a I(a′, b′), |NF/Q(θ)| = aa′.

To analyze the Gauss reduction cycle on primitive ideals, define the finite set of reduced pairs

√

√

RD := {︁(a, b) ∈ Z2 : a ≥ 1, b ≡ D (mod 2), 4a | (D − b2), 0 < D − b < 2a < D + b}︁.

√

√

Every 1≤a

(a,√b) ∈ RD < D, so a

satisfies 1 ≤ b ≤ fD and

D−b 2

<

a

<

≤

fD ),

giving

|RD |

≤

∑︁fD
b=1

b

=

fD (fD +1) 2

D+b 2
< D.

(at most b integers a, and Define ρ(a, b) := (a′, b′) by

a′ := (mod

D−b2 4a

∈

Z≥1

2a′)). Since

and b′ 2a >

√:= fD D−

− r, where b gives 2a′

r =

:= (fD +

D−b2 2a

<

√b) mod (2a′) ∈ {0, D + b < fD + b

.. +

. , 2a′ − 1} (so b′ ≡ −b 1, the integers√satisfy

2a′ ≤ √fD + b, so fD + b = 2a′q0 + r with q0 ≥ 1; √thus b′ = 2a√′q0 − b ≥ 2a′ − b > 2a′ − D (so

2a′ < D + b′), whi√le 0 Furthermore, 2a < D

≤ r ≤ 2a′ − 1 gives 0

+b

gives

2a′

=

D−b2 2a

< >

√D − fD ≤ D − b′ < 2a′, so D − b > fD − b, so 0 ≤ fD

ρ : RD → − b < 2a′

RD . and

fD − b ≡ fD + b′

(mod

2a′),

recovering

b = fD − ((fD + b′) mod (2a′))

and

a=

D−b2 4a′

.

Hence

ρ

is

injective on the finite set RD, and therefore a bijection.

Set a0 := 1 and b0 := fD if fD ≡ D (mod 2), else b0 := fD − 1; then (a0, b0) is the unique

pair in RD with I(a0, b0) = OF . Iterate (ak+1, bk+1) :=√ρ(ak, bk) to its minimal period 1 ≤ L ≤

|RD| < D with (aL, bL) = (a0, b0).

Putting θk :=

−bk + 2

D,

η0

:=

1,

and

ηk+1

:=

ηk

θk ak

,

we

have

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

17

√

I(ak, bk) = ηkOF and σ1(θk/ak) =

D−bk 2ak

∈ (0, 1) for all k

≥

0,

so ε :=

ηL−1

∈

OF∗

satisfies

σ1(ε) > 1. To prove that this single cycle visits every reduced principal primitive ideal and every

unit in (0, 1), we show that whenever (a, b) ∈ RD and γ ∈ OF \ {√0} satisfy I(a, b) = γOF and

0

<

σ1(γ)

<

1,

putting

(a(−1), b(−1))

:=

ρ−1(a, b),

θ(−1)

:=

−b(−1) + 2

D,

and

γ (−1)

:=

γ a(−1)
θ(−1)

gives

I(a(−1), b(−1)) = γ(−1)OF and σ1(√γ) < σ1(γ(−1)) ≤ 1. Only σ1(γ(−1)) ≤ 1 needs√checking: suppose

σ1(γ(−1)) > 1. Then σ1(γ) >
√

D−b(−1) 2a(−1)

=

√ 2a D+b(−1)

,

so |σ2(γ)|

=

a σ1(γ)

<

D+b(−1) 2

.

Writing
√

γ(−1) = a(−1)u √
|u| D = |σ1(γ)

+ −

v

b(−1) + 2

D

σ2(γ)| < 1

(u, v ∈ Z)

√

+

D+b(−1) 2

and

multiplying

√

√

by

θ(−1) a(−1)

gives

γ

=

va

< 1 + D < 2 D (as D ≥ 5), forcing u

+

u

−b(−1) + 2

D , so

∈ {−1, 0, 1}. Here
√

u

=

0

gives

σ1(γ)

=

va

∈

Z,√contradicting√σ1(γ)

∈

(0, 1);

u

=

1

gives

va

=

σ1(γ) −

D−b(−1) √2

<

1,

so v ≤ 0 and σ2(γ) = va −

D+b(−1) √2

≤−

D+b(−1) √2

;

and

u

=

−1

gives

va

=

σ1(γ√)

+

D−b(−1) 2

> 0,

so v ≥ 1 and σ2(γ) = va +

D+b(−1) 2

>

D+b(−1) 2

—contradicting

|σ2(γ)|

<

D+b(−1) 2

in every

case.

Since

min(a′,b′)∈RD

√ 2a′ D−b′

> 1, iterating this backward step reaches σ1(γ(−m)) = 1 (hence

γ(−m) = 1, (a, b) = (am, bm), and γ = ηm) in finitely many steps. Consequently, every unit

u ∈ OF∗ with 0 < σ1(u) < 1 equals ηq0L = ε−q0 (q0 ≥ 1), proving OF∗ = {±εn : n ∈ Z}

and εd = ε; and Moreover, σ1(εd)
√

every reduced

=

∏︁L−1
k=0

√ 2ak D−bk

principal

=

∏︁L−1
k=0

√p2Darki+m+b1kiti<ve(√idDea)lLI<(aD, bD) /l2ie,ssoinln{(σa10(,εbd0)√)<, .

. . , (aL−1,

1 2

D

ln

D;

bL−1)}. writing

εd

=

x+y 2

D

with

|σ2(εd)|

=

σ1(εd)−1

<

1

forces

x, y

≥

1,

so

σ1(εd)

≥

1+ 2

5

>

3 2

>

e2/5

(as

(3/2)5

=

243 32

>

121 16

=

(11/4)2

>

e2).

To reduce any primitive I(a, b) with 1 ≤ a ≤ Z: while a > fD, choose ˜b ≡ b (mod 2a) with |˜b| ≤ a

and

pass

to

a′

:=

|D−˜b2| 4a

∈

Z≥1,

b′

:=

(−˜b)

mod

(2a′);

since

D

<

a2

and

˜b2

≤

a2,

we

have

a′

≤

a 4

,

reaching 1 ≤ a ≤ fD in at most ⌊log√4 Z⌋ + 1 steps. Th√en normalize b ← fD −√((fD − b) mod (2a)) ∈

(fD − 2a, fD], so b ≥ fD − 2a + 1 > D − 2a and 0 √< D − b < 2a. If √2a > D + b (tested√in Z via

2a > b and |b|

and√(2a − < D, so

b)2 > D), then combining 2a >

one

further

step

a′

:=

D−b2 4a

,

b′

:=

D fD

+ b with 2a − ((fD + b)

> D−b mod (2a′))

gives 2a satisfies

>

D + |b|

2a′

=

√

√

( D − |b|)( D + |b|)

<

√ D − |b|

≤

√ D

2a

√

√√

(hence 2a′ ≤ fD), b′ ≥ fD − 2a′ + 1 ≥ 1, 0 < D − b′ < 2a′, and 2a′ ≤ fD < D < D + b′, giving

(a′, b′) ∈ RD after R ≤ ⌊log4 Z⌋ + 2 total steps.

Because N > max(fD, Z), every intermediate norm lies in [1, max(Z, fD)] ⊆ [1, N − 1]: checking

gcd(·, N ) on every cycle norm ak and step norm a(j) either outputs a nontrivial factor 1 < g < N

or certifies invertibility modulo N of all ak, φF,N (θk), a(j), φF,N (θ(j)). Tracking u0 := 1, uk+1 :=

ukφF,N (θk)a−k 1 mod N computes uk = φF,N (ηk) and φF,N (εd) = u−L1 mod N ; if (a(R), b(R)) =

(ak, bk) (0 ≤ k < L),

then

I(a, b) = γrawOF

for

γraw

:=

ηk

∏︁R−1
j=0

a(j) θ(j)

∈ OF

(clearing

denominators

in

OF

and applying φF,N

gives φF,N (γraw)

=

uk

∏︁R−1
j=0

a(j)φF,N

(θ(j))−1

mod

N ),

and

otherwise

I(a, b) is non-principal. For (a), emit −1 mod N and φF,N (εd), enumerate all 1 ≤ a ≤ Z and

0 ≤ b < 2a with b ≡ D (mod 2) and 4a | (D − b2), and whenever I(a, b) = γrawOF , emit

m0φF,N (γraw) mod N for every m0 ≥ 1 with m02a ≤

Qmo+d8u+lus4⌈islo√g2D(2+D|˜b+| >⌈lo1ga2n(Zd

+ 2)⌉ + 4)⌉. the smaller

In each step is √2Da+a′|˜b| , so

wZit(hchθec=ki−n˜gb+2g√cDd(man0d,

N ) = 1). For (b), set |NF/Q(θ)| = aa′, the

Q′ := larger

calling ApproxSqrt(D, 1, Q′ + 4) and ApproxLog

(Lemma 2.2) evaluates ln |σν(θ/a)| to error < 2−Q′ without cancellation, with ⃓⃓ln |σν(θ/a)|⃓⃓ ≤

2 ln(D + Z + 2). Summing yields ℓ˜︁ε and gˆ︁1, gˆ︁2 approximating ln σ1(εd) and ln |σν(γraw)| within

D · 2−Q′

and

(D + R) · 2−Q′ .

Put

m := ⌊︁ˆg︁2−ˆg︁1 ⌋︁ 2˜ℓ︁ε

(|m| ≤ 12(D + log2(Z + 2) + 2)2

as ℓ˜︁ε

>

1 3

)

and

18

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

γ := εmd γraw, compute φF,N (γ) = φF,N (εd)mφF,N (γraw) mod N , and round ℓ˜︁ε and gˆ︁1 + mℓ˜︁ε, gˆ︁2 − mℓ˜︁ε to 2−QZ, yielding error < 2−(Q+1) + 16D(D + log2(Z + 2) + 2)22−Q′ < 2−Q and ⃓⃓ln |σ1(γ)/σ2(γ)|⃓⃓ <

2 ln σ1(εd) + 4 · 2−Q < 3 ln σ1(εd). √√
Part 2 (Biquadratic fields E = Q( d1, d2)). By Section 2.1, either d1, d2, d3 > 0 (Case

A, totally real) or two of d1, d2, d3 are negative and one is positive (Case B, CM). In Case B,

we may assume d1 < 0, d2 < 0, d3 > 0: if d2 > 0 (so d1, d3 < 0), swapping (d2, s2) ↔ (d3, s3)
preserves E, OE, φE,N and compatibility since g1′ 2 := gcd(|d1|, |d3|) = |d1|/g12, η1′ 2 = −g1′ 2 = d1/g12, d1d3/(g1′ 2)2 = d2, and s1s3 ≡ (d1/g12)s2 = η1′ 2s2 (mod N ) (and symmetrically if d1 > 0). Thus in Case B we have σ1 = σ4 = τ3 and σ2 = σ3 = τ3 ◦ σ2, so σk(NE/F3(β)) = σk(β)σk(β) = |σk(β)|2

for all β ∈ E and 1 ≤ k ≤ 4. Recall from Proposition 2.1(2) and Section 2.1 that |∆E| ≥ 21,

|di| ≤ 256|∆E|, and Di := |∆Fi| ≤ |∆E|1/2 < |∆E| < N .

Step 1 (Integral basis).

Since

4OE

⊆

LE

=

⨁︁3
t=0

Zet,

test

all

256

vectors

r

∈

{0, 1, 2, 3}4

by

checking

whether

the

monic

characteristic

polynomial

det(︁X I4

−

M

1 4

∑︁

)︁
rt et

∈

Q[X ]

of

left

multiplication on E lies in Z[X], and apply ModHNF (Lemma 2.2(4)) with Dmod = 4 to obtain the

upper-triangular

column

HNF

V

∈ Z4×4

(0 ≤ Vt,j

≤ 4)

of

4OE

inside

LE .

Thus

ωj

:=

1 4

∑︁3
t=0

Vt,j

et

(1 ≤ j ≤ 4) is a Z-basis of OE satisfying |σk(ωj)| ≤ 1 + 3 · 16|∆E|1/2 ≤ 49|∆E|1/2. Compute

|∆E |

=

⃓⃓det(TrE/Q (ωi ωj ))⃓⃓,

the

multiplication

matrices

Mωr

∈

Z4×4

(ωr ωj

=

∑︁4
i=1

(Mωr

)ij

ωi

;

for

any x = ∑︁ yjωj ∈ OE, NE/Q(x) = det(∑︁ yjMωj )), the Galois matrices Gk ∈ Z4×4, and the inclusion

matrices Ji ∈ Z4×2 of (1, ωFi ) ⊂ OFi .

Put

H0

:=

{u

∈

R4

:

∑︁4
k=1

uk

=

0}

in

Case

A,

and

H0 := {u ∈ R4 : u1 = u4 = −u2 = −u3} in Case B.

Step 2 (Fixed-point weighted 4D LLL). For u ∈ H0 and x ∈ E, define Φu(x) ∈ R4 by

(e−uk σk(x))4k=1 in Case A and by

Φu(x)

:=

√ (︁ 2e−u1

Re

σ1(x),

√ 2e−u1

Im

σ1(x),

√ 2e−u2

Re

σ2(x),

√ 2e−u2

Im

σ2(x))︁T

in Case B; in both cases AM–GM gives ∥Φu(x)∥2 ≥ 2|NE/Q(x)|1/4. Let A ⊂ OE be a nonzero integral

ideal

of

norm

A

≥

1

with

upper-triangular

HNF

basis

g1, . . . , g4

(gj

=

∑︁4
i=1

hij

ωi,

0

≤

hij

≤

A),

let

u

∈

H0

and

uˆ︁

∈

H0

∩ (2−Qu Z)4

satisfy

∥u − uˆ︁∥∞

≤

1 64

,

and

let

Uint

∈

Z≥1

satisfy

∥uˆ︁∥∞

≤

Uint.

Writing M

| det M | =

x

=

∑︁4
j=1

, Mapp ∈ R4×4 for the matrices A|∆E|1/2 (since ∑︁ uk =√∑︁ uˆ︁k yj gj , and |(Mapp)kj | ≤ 2eUint

with columns Φu(gj) and Φu(gj), we have | det Mapp| =

=

0),

e−1/64∥Φu(x)∥2

≤

ˆ︁ ∥Mappy∥2

≤

e1/64∥Φu(x)∥2

for

· 4A · 49|∆E|1/2 < 278eUintA|∆E|1/2, so Cramer’s rule

gives ∥Ma−p1p∥F ≤ 4 · 6(278)3e3Uint A2|∆E| < 229+5Uint A2|∆E| (as e3 < 32). Set P := 60 + 5Uin√t + 4⌈log2(A|∆E| + 2)⌉ and QM := P + 3Uint + 2⌈log2(A|∆E| + 2)⌉ + 24; evaluating e−ˆu︁k , √︁|dt|, and 2

to accuracy 2−QM via Lemma 2.2 gives M˜︂kj with |M˜︂kj − (Mapp)kj| < 2−P , so Mˆ︂kj := ⌊2P M˜︂kj⌋ ∈ Z

satisfies ∥2−P Mˆ︂ − Mapp∥F < 4 · 21−P = 23−P and hence ∥(2−P Mˆ︂ − Mapp)Ma−p1p∥F < 2−28. Since (1 − 2−28)e−1/64 > 0.98, (1 + 2−28)e1/64 < 1.02, and (1 + 2−28)4 < 1.01 (using Hadamard’s inequality

on I4 + (2−P Mˆ︂ − Mapp)Ma−p1p), we have 0.98 · 2P ∥Φu(x)∥2 < ∥Mˆ︂y∥2 < 1.02 · 2P ∥Φu(x)∥2 for all

y ∈ Z4 \ {0} and 0 < | det Mˆ︂| < 1.01 · 24P A|∆E|1/2. Run Proposition 4.1 on Mˆ︂ to obtain (b1, . . . , b4) and the unimodular matrix U = (y(1), . . . , y(4)) ∈ Z4×4 (Mˆ︂y(r) = br) in O(︁(P + Qu)3)︁ bit operations,

and

form

xr

:=

∑︁4
j=1

yj(r)

gj

∈

A

directly

as

the

r-th

column

of

(hij )U

in

the

ω-basis.

Then:

(i)

x1

∈

A \ {0}

satisfies

∥Φu(x1)∥2

<

23/4

(1.01)1/4 0.98

A1/4

|∆E

|1/8

<

2A1/4|∆E |1/8,

hence

|NE/Q(x1)|

≤

1 16

∥Φu(x1)∥24

<

A|∆E |1/2 ;

(ii) every x∗ ∈ A \ {0} with e−uk |σk(x∗)| = A1/4 (1 ≤ k ≤ 4) satisfies ∥Φu(x∗)∥2 = 2A1/4 ≤

∥Φu(x1)∥2,

so

its

lattice

image

v∗

=

∑︁4
j=1

cj bj

(cj

∈

Z)

satisfies

∥v∗∥2

<

1.02 0.98

∥b1

∥2

<

1.05∥b1∥2;

writing

v∗

=

∑︁4
i=1

αibi∗

gives

|αi|

<

1.05

·

2(i−1)/2,

yielding

|c4|

≤

2,

|c3|

≤

3,

|c2|

≤

3,

|c1|

≤

5,

so

x∗

=

∑︁4
j=1

cj xj

for

some

c

∈

([−5, 5]

∩

Z)4

\

{0}.

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

19

Step 3 (Relative norms and infrastructure walk). First inc√lude −1 mod N in UE. For each i ∈ {1, 2, 3} with di > 0, since N > max(64|∆E|, ZE) > max(⌊ Di⌋, 1) (as Di ≤ |∆E|), run Part

1(b) on (di, N, si) with (ain, bin) = (a0, b0), Z = 1, and Q = 16 to obtain φFi,N (εi) = φE,N (εi)

and ℓˆ︁ε,i ∈ 2−16Z, and add φE,N (εi) to UE. Next enumerate all upper-triangular column HNFs

H

=

(hij )

∈

Z4×4

(hii

≥

1,

∏︁4
i=1

hii

=

B,

hij

=

0

for

i

>

j,

and

0

≤

hij

<

hii

for

i

<

j)

of determinant B ∈ {1, . . . , ZE} (at most ZE6 matrices) satisfying adj(H)Mωr H ≡ 0 (mod B) for

1 ≤ r ≤ 4, representing every nonzero integral ideal B ⊂ OE of norm B ≤ ZE. Check g := gcd(B, N ):

since B ≤ ZE < N , return g if g > 1. Let I+ be {1, 2, 3} in Case A and {3} in Case B. For each

i ∈ I+, compute the column HNF Ci of Ci := B · τi(B) (containing B2OE) via ModHNF on the 16

pairwise basis products, and compute the column HNF of ni := Ci ∩ OFi = {y ∈ Z2 : adj(Ci)Jiy ≡ 0

(mod det Ci)} via CongKernel. If B = βOE, then ni = (NE/Fi(β)OE) ∩ OFi = NE/Fi(β)OFi (since

Fi ∩ OE (mi2ai =

= B

OFi) has norm ≤ ZE) and run

B. Skip B unless NFi/Q(ni) = B for all i ∈ I+; Part 1(b) with Z = ZE and Q = 16 (valid since

factor ni =√miI(ai, bi) N > max(⌊ Di⌋, ZE);

skip B if non-principal), setting γi := miγ˜i (ni = γiOFi). If B = βOE, then for each i ∈ I+ we have NE/Fi(β) = ±γiεi2ki+ei (ki ∈ Z, ei ∈ {0, 1}). Setting

β′

:=

β

∏︁
i∈I+

εi−ki

(which

still

generates

B),

since

NE/Fi (εi)

=

εi2

and

NE/Fi (εj )

=

NFj/Q(εj )

=

±1

for j ̸= i, we get |NE/Fi(β′)| = |γiεei i| in in Case A and |σk(β′)|2 = σk(NE/F3(β′

every

embedding.

Because

(β′)2N√E/Q(β√′)

=

∏︁3
i=1

NE/Fi

)) in Case B, writing si,k := σk( di)/ di ∈ {+1, −1},

(β′) the

target

vector

T

=

(Tk )k4 =1

defined

by

Tk

:=

1 4

ln B

−

ln |σk(β′)|

simplifies

(cancelling

ln B)

to

Tk

=

1 −
4

∑︂

(︂

)︂

si,k ln⃓⃓σFi,1(γ˜i)/σFi,2(γ˜i)⃓⃓ + 2ei ln σFi,1(εi) ,

i∈I+

so T

∈

H0

and

∥T ∥∞

≤

5 4

∑︁
i∈I+

ln

σFi,1(εi)

<

15 8

|∆E

|

ln

|∆E

|

<

213|∆E| ln(4|∆E|).

Loop over

all

(ei)i∈I+

∈

{0, 1}|I+|

(≤

8

choices),

forming

Tˆ︁k

:=

−

∑︁
i∈I+

si,k∆ˆ︁ i(0)

∈

H0 ∩ (2−18Z)4

where

∆ˆ︁ (i0) :=

1 4

(︁(ℓˆ︁1,i

− ℓˆ︁2,i) + 2eiℓˆ︁ε,i)︁

∈

2−18Z

(∥Tˆ︁

− T ∥∞

<

3 · 2−16

<

2−14).

Set N0 := ⌊∥Tˆ︁∥∞⌋ + 1,

Qw := 26 + ⌈log2(N0 + 8)⌉, W := ⌈log2(|∆E| + 2)⌉ + 16, Uint := W + 1, B0 := B (B0 := B),

z0

:=

1 mod N ,

and

xˆ︁(0)

:=

0

∈

H0

(maintaining

Tˆ︁k

− xˆ︁k(s)

=

−

∑︁
i∈I+

si,kDˆ︁ s,i

at

scale

2−Qw ,

initialized by Dˆ︁0,i := ∆ˆ︁ (i0)).

While Rs := ∥Tˆ︁ − xˆ︁(s)∥∞ > W (for at most N0 + 2 iterations): form the dual ideal Bs† :=

{ν ∈ OE : νBs ⊆ BsOE} = BsBs−1 (of norm A = Bs3) via CongKernel modulo Bs; set wˆ︁(i) :=

−2−Qw ⌊︁2Qw W Dˆ︁ s,i/Rs⌋︁

∈

2−Qw Z

(i

∈

I+)

and

wˆ︁k

:=

∑︁
i∈I+

si,k wˆ︁ (i)

∈

H0 ∩ (2−Qw Z)4,

which

approximates

w

:=

W Rs

(Tˆ︁

−

xˆ︁(s))

∈

H0

(∥w∥∞

=

W)

within

∥wˆ︁ − w∥∞

≤

3 · 2−Qw

<

1 64

and

satisfies

∥wˆ︁∥∞ ≤ W + 3 · 2−Qw < Uint; and run Step 2 on (Bs†, wˆ︁) to get νs ∈ Bs† \ {0}. Set Bs+1 :=

νs Bs

Bs

(an

integral

ideal

of

norm

Bs+1

=

|NE/Q(νs)|/Bs3

∈

[1, |∆E|1/2)

⊂

[1, N

− 1],

computed

via ModHNF modulo Bs+1); return gcd(Bs+1, N ) if > 1 (checking also gcd(φE,N (νs), N ) = 1,

returning a nontrivial factor if > 1); and set zs+1 := zsφE,N (νs)Bs−1 mod N ∈ (Z/N Z)∗. Putting

δk

:=

ln |σk(νs)|

−

1 4

ln

|NE/Q(νs)|,

property

(i)

and

|NE/Q(νs)|

≥

Bs3

give

δk

−

wk

<

ln(2|∆E |1/8 )

<

3 8

ln(4|∆E |)

(as

256|∆E |

<

(4|∆E |)3

for

|∆E |

≥

21),

and

since

∑︁4
k=1

(δk

−

wk )

=

0

we

get

∥δ

−

w∥∞

<

9 8

ln(4|∆E |).

To

evaluate

δ

w√ithout

cancellation,

write

4νs

=

∑︁3
t=0

ctet

(ct ∈ Z) so that

∆1|B6iNi(|ν√Es)/dFi:i)=(−νs14)lnl=n|A(︁(|Ai24ν−i s+)BτiBi2(d4i√iν|s)d︁)io|=/th|AAeriiw−+isBBe.ii√Eddviia|)(l︁uAeaiqt,uiBnagils∈A0Zpip,frioA∈xiSBIqi+rt)=(;dt0ih, 1ean,nQdδ′k)e=qaun∑ad︁lsiA∈Ispg+pn(srA4oi,ixkBL∆i)oi(g(︁2νasln)t(wQ|Ah′ie|:r=+e

Qw

+6

and

rounding

to

2−Qw Z

gives

∆ˆ︁ i(νs)

∈

2−Qw Z

with

|∆ˆ︁ i(νs)

− ∆i(νs)|

<

5 256

2−Qw

+

1 2

2−Qw

,

so

δˆ︁k

:=

∑︁
i∈I+

si,k∆ˆ︁ i(νs)

∈

H0 ∩ (2−Qw Z)4

satisfies

∥δˆ︁ − δ∥∞

<

2 · 2−Qw ;

update

Dˆ︁ s+1,i

:=

Dˆ︁s,i + ∆ˆ︁ i(νs) and xˆ︁(s + 1) := xˆ︁(s) + δˆ︁.

Since

(Tˆ︁ − xˆ︁(s)) − δ

=

(︁1 −

W Rs

)︁(Tˆ︁

−

xˆ︁(s))

−

(δ

− w)

20

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

with

1

−

W Rs

∈

(0, 1)

and

9 8

ln(4|∆E

|)

<

1.58 + 0.79 log2(|∆E| + 2)

<

W

− 14,

we

have

Rs+1

≤

Rs − W + ∥δ − w∥∞ + ∥δˆ︁ − δ∥∞ < Rs − 13, so the loop terminates at some S < N0 with RS ≤ W

and ∥xˆ︁(S) − x(S)∥∞ < 2S · 2−Qw

<

2−25

(where

x(S)

:=

∑︁S−1
s=0

δ(s)).

Run Step 2 on BS

with

uˆ︁

:=

xˆ︁(S) − Tˆ︁

∈

H0

(∥uˆ︁ − (x(S) − T )∥∞

<

2−25

+ 3 · 2−16

<

1 64

)

and

bound

⌊∥uˆ︁∥∞⌋ + 1

≤

Uint,

obtaining

x1, . . . , x4

∈

BS ;

for

every

c

∈

([−5, 5]

∩

Z)4

\

{0},

set

θc

:=

∑︁4
j=1

cj xj ,

and

whenever

|NE/Q(θc)| = BS, add φE,N (θc)zS−1 mod N to UE.

For

the

true

tuple

(ei),

θ∗

:=

β′

∏︁S−1
s=0

νs Bs

generates

BS

(so

|NE/Q(θ∗)|

=

BS )

and

satisfies

ln |σk(θ∗)| −

1 4

ln BS

=

xk(S)

− Tk

for

all

k,

so

by

(ii)

θ∗

=

θc

for

some

c

∈

([−5, 5] ∩ Z)4

\ {0},

and φE,N (θ∗)zS−1 = φE,N (β′) is added to UE. For B = OE (B = 1), every unit u ∈ OE∗ satisfies

u

=

u′

∏︁
i∈I+

εki i

with

φE,N (u′)

∈

UE

and

φE,N (εi)

∈

UE

(i

∈

I+),

so

UE

contains

the

image

of

a generating set of OE∗ (including all of µ(E)). Since Bs ≤ max(ZE, |∆E|1/2) and S < N0 ≤

213|∆E| ln(4|∆E|) + 2, the total bit complexity is poly(|∆E|, ZE, log N ).

□

5. Cocycle-Free Ideal-Character Extension and Walsh–Hadamard Positivity

We

next

prove

that

if

a

prime-or-semiprime

quadratic

character

χ(z)

=

(︁ z )︁
q

equals

+1

on

[1,

Y

]

and on all units and short principal-ideal generators across the multiquadratic family (Fℓ)ℓ∈F2K\{0} and its pairwise biquadratic composita Eℓ1,ℓ2, then χ ◦ φF,q extends without class-group cocycles to

completely multiplicative ideal characters whose norm sums have nonnegative Walsh–Hadamard

coefficients at every positive integer coprime to PKq.

Lemma 5.1 (Monoid Character Extension and Walsh–Hadamard Positivity Bound). Let q ≥ 3 be

either

an

odd

prime

p1

or

a

product

p1p2

of

two

distinct

odd

primes

p1

<

p2,

and

set

χ(z)

:=

(︁

z q

)︁.

Let

K

≥

1

be

an

integer,

and

let

d(1), . . . , d(K)

and √

(dℓ, sℓ)ℓ∈F2K \{0}

satisfy

the

three

conclusions √

of Lemma 3.1(3) modulo q, putting Fℓ := Q( dℓ) (Dℓ := |∆Fℓ| ≤ 4PK , MFℓ = Dℓ) and

Eℓ1,ℓ2 := Q(√︁dℓ1 , √︁dℓ2 ) (|∆Eℓ1,ℓ2 | ≤ 256PK3 , MEℓ1,ℓ2 ≤ 16PK3/2) with ring homomorphisms φFℓ,q

and φEℓ1,ℓ2 ,q into Z/qZ. For each F ∈ {Fℓ} ∪ {Eℓ1,ℓ2 }, put pF,j := ker(φF,pj : OF → Fpj ) (a maximal

ideal

of

norm

pj

for

each

pj

|

q)

and

qF

:=

∏︁
pj |q

pF,j ,

and

fix

ideals

aF,c

∈

c−1

(c

∈

Cl(F ))

with

1 ≤ NF/Q(aF,c) ≤ ZE∗ := 4096⌈PK9/2⌉,

MF and aF,1 = assume P −(q) >

OmFaxb(︁y√P4ProKpoYs,itZioE∗n)︁,

2.1(2). Let Y and assume:

≥

4PK

be

an

integer,

put

(H0) χ(a) = +1 for every integer 1 ≤ a ≤ Y ;
(H1) for every ℓ ∈ FK2 \ {0}, χ(φFℓ,q(u)) = +1 for all u ∈ OF∗ℓ, and χ(φFℓ,q(γ)) = +1 for every nonzero γ ∈ OFℓ with 1 ≤ |NFℓ/Q(γ)| ≤ MFℓY ;
(H2) for every distinct pair ℓ1, ℓ2 ∈ F2K \ {0} (E := Eℓ1,ℓ2), χ(φE,q(u)) = +1 for all u ∈ OE∗ , and χ(φE,q(β)) = +1 for every nonzero β ∈ OE with 1 ≤ |NE/Q(β)| ≤ ZE∗ .

For each F ∈ {Fℓ} ∪ {Eℓ1,ℓ2} and every nonzero integral ideal c ⊂ OF , define χF∗ (c) := χ(φF,q(γ)) if c ∈ IF (qF ) (where γ ∈ OF \ {0} is any generator of the principal ideal aF,[c]c) and χ∗F (c) := 0 otherwise, writing χℓ∗ := χF∗ ℓ. Then: (1) Each χF∗ is well-defined, completely multiplicative on all nonzero integral ideals of OF , takes
values in {+1, −1} on IF (qF ), and satisfies χF∗ (γOF ) = χ(φF,q(γ)) for all γ ∈ OF \ {0}. For every ℓ ∈ FK2 \ {0} and every prime ideal p of OFℓ above any rational prime r ≤ Y with r ∤ PKq, we have χℓ∗(p) = +1. For every distinct pair ℓ1, ℓ2 ∈ FK2 \ {0} (ℓ3 := ℓ1 + ℓ2, E := Eℓ1,ℓ2), every i ∈ {1, 2, 3}, and every c ∈ IFℓi (q), we have χE∗ (cOE) = χ∗ℓi(c).

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

21

(2)

Putting

bℓ(n)

:=

∑︁
a⊂OFℓ

,

NFℓ/Q(a)=n

χ∗ℓ (a),

for

every

integer

n

≥

1

with

gcd(n, PK q)

=

1

there

exists an integer b0(n) with 0 ≤ b0(n) ≤ τ (n) such that

b0(n) + ∑︂ bℓ(n) ≥ 2K 1P +(n)≤Y .
ℓ∈FK 2 \{0}

(3)

For

every

real

X

≥

1,

putting

Sℓcop (X )

:=

∑︁
1≤n≤X,

gcd(n,PK

q)=1

bℓ(n),

we

have

max
ℓ∈F2K \{0}

Sℓcop(X

)

≥

X(ln X + 1) ΨPKq(X, Y ) − 2K − 1 .

Proof. (1) For any principal ideal γOF , if γ′ = uγ (u ∈ OF∗ ), then χ(φF,q(γ′)) = χ(φF,q(u)) χ(φF,q(γ)) = χ(φF,q(γ)) by (H1) or (H2), so χprin,F (γOF ) := χ(φF,q(γ)) is well-defined and
multiplicative; moreover γOF ∈ IF (qF ) if and only if γ ∈/ pF,j for all pj | q, if and only if gcd(φF,q(γ), q) = 1, if and only if χ(φF,q(γ)) ∈ {+1, −1}. Since NF/Q(aF,c) ≤ MF < P −(q), each aF,c belongs to IF (q) ⊆ IF (qF ), so χ∗F (c) ∈ {+1, −1} for all c ∈ IF (qF ), and aF,1 = OF gives χ∗F (γOF ) = χ(φF,q(γ)).
To verify complete multiplicativity on IF (qF ), observe first that if c1c2 ∈/ IF (qF ) then some maximal ideal pF,j divides c1 or c2, so χF∗ (c1c2) = 0 = χ∗F (c1)χ∗F (c2). If c1c2 ∈ IF (qF ), put cν := [cν ] and e := aF,(c1c2)−1 ∈ c1c2, and apply χprin,F to the equality of principal ideals

(aF,c1 c1)(aF,c2 c2)(aF,c1c2 e) = (aF,c1c2 c1c2)(aF,c1 aF,c2 e).

Both aF,c1c2 e and aF,c1 aF,c2 e are principal of norm at most MF3 : for F = Fℓ, MF3ℓ = DℓMFℓ ≤ 4PK MFℓ ≤ MFℓ Y , and for F = Eℓ1,ℓ2 , ME3 ≤ (16PK3/2)3 = 4096PK9/2 ≤ ZE∗ . By (H1) and (H2), χprin,F equals +1 on both auxiliary factors, leaving χF∗ (c1)χ∗F (c2) = χ∗F (c1c2).
For a prime r ≤ Y with r ∤ PKq (hence r odd and r ∤ Dℓ) and a prime ideal p | r of OFℓ, either NFℓ/Q(p) = r ≤ Y —in which case NFℓ/Q(aFℓ,[p]p) ≤ MFℓY , giving χ∗ℓ (p) = +1 by (H1)— or p = rOFℓ is inert, giving χℓ∗(p) = χ(r) = +1 by (H0). For F := Fℓi ⊂ E := Eℓ1,ℓ2 and c ∈ IF (q), the fundamental degree identity on prime ideals gives NE/Q(cOE) = NF/Q(c)2, so
cOE ∈ IE(q) ⊆ IE(qE). Setting b := aF,[c], we have bc = γOF , so (bOE)(cOE) = γOE and
φE,q(γ) = φF,q(γ), giving χE∗ (bOE)χE∗ (cOE) = χ(φF,q(γ)) = χ∗ℓi (c). Since NE/Q(︁aE,[bOE](bOE))︁ ≤ MENF/Q(b)2 ≤ MEDℓi ≤ 64PK5/2 ≤ ZE∗ , (H2) gives χE∗ (bOE) = +1, hence χ∗E(cOE) = χℓ∗i (c).

(2) Fix a rational prime r ∤ PKq (so r is odd and coprime to 2PK). Define g(r) =

(g1(r), . . . , gK (r))

∈

FK2

by

(−1)gk(r)

:=

(︁ d(k) )︁
r

and

set

the

F2-subspace

Vr

:=

{ℓ

∈

FK2

:

ℓ · g(r)

=

0}.

OSiFnℓc/erO∏︁Fkℓ:ℓ=∼k =1Fdr [(Xk)

= dℓmℓ2 with r ∤ ]/(X2 − dℓ), r splits

mℓ, we as pℓpℓ

have (pℓ ≠

(−1)ℓ·g(r) = pℓ of norm r)

(︁ dℓ )︁
r

for

all

if and only

ℓ if

∈ ℓ∈

F2K \ {0}; as Vr \ {0}, and

rOFℓ is prime of norm r2 if and only if ℓ ∈/ Vr.

To prove F2-linearity of the splitting signs when r > Y and χ(r) = +1, note that for every

ℓ ∈ Vr \ {0} we have χℓ∗(pℓ)χ∗ℓ (pℓ) = χ∗ℓ (rOFℓ) = χ(r) = +1, so χℓ∗(pℓ) = χ∗ℓ (pℓ) ∈ {+1, −1}; define

fr : Vr → F2 by fr(0) := 0 and (−1)fr(ℓ) := χℓ∗(pℓ) for ℓ ∈ Vr \ {0}. For any distinct ℓ1, ℓ2 ∈ Vr \ {0}

and ℓ3 := ℓ1 + ℓ2 ∈ Vr \ {0}, set E := Eℓ1,ℓ2, choose t1, t2 ∈ Fr∗ with ti2 ≡ dℓi (mod r), and set

t3 := η1−21t1t2 ∈ F∗r (so t32 ≡ dℓ3 (mod r)). The four tuples (ϵ1t1, ϵ2t2, ϵ1ϵ2t3) (ϵ1, ϵ2 ∈ {+1, −1}) are

compatible for (dℓ1, dℓ2, dℓ3) modulo r, inducing four surjective ring homomorphisms ψϵ1,ϵ2 : OE → Fr

with pairwise distinct maximal kernels Qϵ1,ϵ2 (since r is odd and t1, t2 ≠ 0) of norm r. Comparing

norms pℓ2 OE

gives rOE = Q++Q+−Q−+Q−−, and choosing pℓi = Q++Q−+, and pℓ3 OE = Q++Q−−. Putting

u:=ϵ1,kϵ2er:(=ψ+χ+E∗|O(QFℓϵi1),ϵg2 )ive∈s

pℓ1 OE = Q++Q+−, {+1, −1}, Part (1)

yields

χ∗ℓ1 (pℓ1 ) χ∗ℓ2 (pℓ2 ) χ∗ℓ3 (pℓ3 ) = (u++u+−)(u++u−+)(u++u−−) = u+2 + χ∗E (rOE ) = χ(r) = +1,

22

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

so fr(ℓ1 + ℓ2) = fr(ℓ1) + fr(ℓ2). Thus fr is F2-linear on Vr, and extending a basis of Vr to F2K gives

a vector v1(r) ∈ FK2 such that χ∗ℓ (pℓ) = (−1)ℓ·v1(r) for all ℓ ∈ Vr \ {0}.

Now fix any integer e ≥ 1. For ℓ ∈ Vr \ {0}, putting α := χℓ∗(pℓ) ∈ {±1}, we have bℓ(re) =

∑︁e
j=0

αj

(χ(r)α)e−j

,

which

equals

(e +

1)αe

if

χ(r)

=

+1,

0

if

χ(r)

=

−1

and

2

∤

e,

and

1

if

χ(r) = −1 and 2 | e. For ℓ ∈/ Vr (where (−1)ℓ·g(r) = −1), bℓ(re) equals 0 if 2 ∤ e and χ(r)e/2 if

2 | e.

Consequently,

in

every

case

bℓ(re)

=

∑︁
w∈F2K

ˆb︁w (re )(−1)ℓ·w

holds for all ℓ ∈ F2K \ {0} with

nonnegative

integer

coefficients

ˆb︁w (re )

∈

Z≥0

satisfying

∑︁
w∈FK 2

ˆb︁w (re )

≤

e

+

1:

•

if r

≤ Y,

or

if r

> Y,

χ(r) = +1, and

2|

e:

take

⌈

e+1 2

⌉(−1)ℓ·0

+

⌊

e+1 2

⌋(−1)ℓ·g(r)

(merging

coefficients

if

g(r)

=

0;

sum

e

+

1,

and

ˆb︁0(re)

≥

⌈

e+1 2

⌉

≥

1);

•

if

r

>Y,

χ(r) = +1,

and

2 ∤ e:

take

e+1 2

(−1)ℓ·v1(r)

+

e+1 2

(−1)ℓ·(v1

(r)+g(r))

(sum

e + 1);

• if r > Y , χ(r) = −1, and 2 ∤ e: take all ˆb︁w(re) := 0 (sum 0 ≤ e + 1);

• if r > Y , χ(r) = −1, and e = 2m: take (−1)ℓ·0 if 2 | m and (−1)ℓ·g(r) if 2 ∤ m (sum 1 ≤ e + 1).

By

unique

prime

ideal

factorization

and

complete

multiplicativity

of

χℓ∗,

for

n

=

∏︁k
ν=1

rνeν

≥

1

with

gcd(n,

PK q)

=

1

(with

empty

product

n

=

1),

we

have

bℓ(n)

=

∏︁k
ν=1

bℓ(rνeν )

=

∑︁
w∈FK 2

ˆb︁w (n)(−1)ℓ·w ,

where

ˆb︁w(1)

:=

1w=0

and

ˆb︁w(n)

:=

∑︁
w1 +···+wk =w

∏︁k
ν=1

ˆb︁wν

(rνeν

)

∈

Z≥0.

Setting b0(n) :=

∑︁
w∈F2K

ˆb︁w(n)

=

∏︁k (︁∑︁
ν=1 w

ˆb︁w

(rνeν

))︁,

we

have

b0(n)

∈

Z

∩

[0, τ (n)],

and

character

orthogonality

∑︁
ℓ∈FK 2

(−1)ℓ·w

=

2K 1w=0

yields

b0(n)

+

∑︁
ℓ∈F2K

\{0}

bℓ(n)

=

2Kˆb︁0(n)

≥

0;

when

P +(n)

≤

Y

,

every

rν ≤ Y

satisfies

ˆb︁0(rνeν )

≥

1,

so

ˆb︁0(n)

≥

∏︁k
ν=1

ˆb︁0(rνeν )

≥

1.

(3)

Summing

(2)

over

1

≤

n

≤

X

with

gcd(n, PKq)

=

1,

using

∑︁
1≤n≤X

b0(n)

≤

∑︁
1≤n≤X

τ (n)

=

∑︁
1≤d≤X

⌊X/d⌋

≤

X (︁1

+

∫︁ X
1

dt )︁
t

=

X(ln X

+

1),

gives

(2K

−

1)

max
ℓ∈FK 2 \{0}

Sℓcop (X )

≥

∑︂ Sℓcop(X)
ℓ∈FK 2 \{0}

≥

2K ΨPKq(X, Y ) − X(ln X + 1).

Since

2K

−1

≥

1

and

2K 2K −1

ΨPK

q

(X,

Y

)

≥

ΨPKq(X, Y )

(as

ΨPKq(X, Y )

≥

0),

dividing

by

2K

−1

yields the stated inequality for every real X ≥ 1.

□

6. Uniform Quadratic-Field Burgess Bound and Proof of Theorem 1.2

6.1. Planar Lattice Point Counting and Packing.

Lemma 6.1 (Planar Lattice Counts). Let Λ ⊂ R2 be a full-rank lattice of covolume V > 0

satisfying ∥w∥∞ ≥ µ > 0 for all w ∈ Λ \ {0}.

Set ρ :=

2V µ

.

For every axis-aligned rectangle

R = I1 × I2 ⊂ R2 whose side intervals I1, I2 (open, half-open, or closed) have lengths S1, S2 > 0, we

have

#(Λ ∩ R)

≤

(S1

+2ρ)(S2 V

+2ρ)

,

and

if

S1, S2

>

2ρ

then

#(Λ ∩ R)

≥

(S1

−2ρ)(S2 V

−2ρ)

.

Moreover,

for

every

z0

∈

R2

and

S

>

0,

#(︁Λ

∩

(z0

+

[−S, S]2))︁

≤

(︁ 2S
µ

+

1)︁2.

Proof. Choose w1 ∈ Λ \ {0} minimizing ∥w1∥2 (so ∥w1∥2 ≥ µ), and choose w2 ∈ Λ \ Zw1 minimizing

the perpendicular distance h > 0 to Rw1, shifted by an integer multiple of w1 so that |⟨w2, w1⟩| ≤

1 2

∥w1∥22

;

then

(w1, w2)

is

a

Z-basis

of

Λ

with

h

=

V /∥w1∥2,

and

∥w1∥22

≤

∥w2∥22

≤

1 4

∥w1∥22

+

h2

≤

1 4

∥w2∥22

+

h2

gives

∥w1∥2

≤

∥w2∥2

≤

√2 3

V ∥w1∥2

<

2V µ

= ρ.

Thus P

:=

{t1w1

+

t2w2

:

t1,

t2

∈

[−

1 2

,

1 2

)}

has

area

V

,

tiles

R2

via

Λ,

and

satisfies

∥u∥∞

≤

∥u∥2

≤

1 2

(∥w1∥2

+

∥w2

∥2)

<

ρ

for

all

u

∈

P.

Disjoint

translates w + P (w ∈ Λ ∩ R) lie in the ρ-thickening of R of area (S1 + 2ρ)(S2 + 2ρ), and when

S1, S2 > 2ρ the open ρ-shrinking of R of area (S1 − 2ρ)(S2 − 2ρ) is covered by {w + P : w ∈ Λ ∩ R},

giving both rectangle bounds. Finally,

pairwise

disjoint

inside

z0

+

(−S

−

µ 2

,

the S+

open

µ 2

)2,

squares yielding

w

+

(−

µ 2

,

µ 2

)2

(w

∈

Λ

the packing bound.

∩

(z0

+

[−S,

S]2))

are □

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

23

6.2. Uniform Sixteenth-Moment Quadratic-Field Burgess Bound. Whereas Hinz [27, 28,
29] proved Burgess bounds for primitive characters in a fixed number field K with unspecified
discriminant dependence ≪K,r,ε, our contradiction requires an effective bound across varying imaginary and real quadratic fields Fℓ with explicit polynomial dependence on Dℓ = |∆Fℓ|, valid uniformly for both prime moduli and semiprime moduli q = p1p2 even when p1 > Dℓ is arbitrarily small. We derive this directly from Schmidt’s elementary proof of Weil’s character-sum bound over
Fp.

Proposition 6.2 (Weil–Schmidt Character-Sum Bound; Schmidt [48, Ch. II, Thm. 2C′, p. 43]).

Let

p

be

an

odd

prime,

let

χp(x)

:=

(︁ x )︁
p

be

the

quadratic

character

on

Fp

(of

order

2,

extended

by

χp(0) = 0), and let f (X) ∈ Fp[X] be a polynomial with m ≥ 1 distinct roots in Fp that is not of the form c g(X)2 for any c ∈ Fp and g(X) ∈ Fp[X]. Then

⃓

⃓

⃓

⃓

⃓ ∑︂ ⃓

χp(︁f (z))︁⃓⃓

≤

(m − 1) p1/2.

⃓

⃓

⃓z∈Fp

⃓

Lemma 6.3 (Uniform Quadratic-Field Burgess Bound). There exist effective absolute constants

CB, CB′ > 0 such that:

√

(1) Let d ∈ Z \ {1} be squarefree (F := Q( d), D := |∆F |), let q ≥ 3 be either an odd prime p1

or p1p2 (p1 < p2 odd primes) satisfying P −(q) > D and D ≤ q1/200, let s ∈ (Z/qZ)∗ satisfy

s2

≡d

(mod

q)

with

χ(φF,q(u)) = +1

for all √

u ∈ OF∗

(χ(z)

:=

(︁

z q

)︁),

let

b ⊂ OF

be

a

nonzero

integral ideal with 1 ≤ Nb := NF/Q(b) ≤ D, and let W ∈ [q3/10, q2/5] be real. Then

⃓

⃓

⃓

⃓

⃓

⃓

⃓

⃓

⃓⃓S(b; W )⃓⃓

:=

⃓ ⃓

∑︂

χ(︁φF,q(γ))︁⃓⃓ ≤ CB D2 W q−1/4000.

⃓

⃓

⃓ ⃓

γ∈(b\{0})/OF∗

⃓ ⃓

⃓1≤|NF /Q (γ )|≤Nb W

⃓

(2) Under the hypotheses of Lemma 5.1, assume further that 4PK ≤ q1/200. Then for every ℓ ∈ FK2 \ {0}, with X := q1/3,

⃓⃓Sℓcop(X)⃓⃓ ≤ CB′ 4K Dℓ3 X q−1/4000.

Proof. (1) Note that χ(φF,q(γ)) depends only on the orbit γOF∗ . If q < q0 := 28000, each orbit gives

a

distinct

integral

ideal

γb−1

⊂

OF

of

norm

≤

W,

so

|S(b;

W

)|

≤

∑︁
1≤n≤W

τ (n) ≤ W (ln W

+ 1) ≤

32004 W q−1/4000.

Assume

henceforth

q

≥

28000,

and

write

pj

:=

ker(φF,pj )

(pj

|

q),

qF

:=

∏︁
pj |q

pj ,

and R∗ := (NbW )1/2.

To reduce orbit sums over (b \ {0})/OF∗ to bounded planar lattice regions, for d < 0 set

ι(x) = ι0(x) := (Re x, Im x) ∈ R2, Kε := 1, and Ω0 := {u ∈ R2 : 0 < u12 + u22 ≤ R∗2} ⊂ (−2R∗, 2R∗)2;

since

|OF∗ |

∈

{2, 4, 6}

acts

freely on b \ {0},

we have |S(b; W )|

≤

1 2

⃓∑︁ ⃓ γ∈b,

ι0(γ)∈Ω0

χ(φF,q

(γ))⃓⃓.

For d > 0, set ι(x) := (σF,1(x), σF,2(x)); by Lemma 4.2(1b), each orbit in (b \ {0})/OF∗ has a

unique representative with σF,1(γ) > 0 and ln |σF,1(γ)/σF,2(γ)| ∈ [0, 2 ln σF,1(εd)), and Kε :=

⌈2 ln σF,1(εd)⌉ ≤ ⌈D ln D⌉ ≤ D2 (as D ≥ 5). Partition [0, 2 ln σF,1(εd)) into [k, k + δk) (0 ≤ k < Kε,

δk ∈ (0, 1]), and set ιk(x) := (e−k/2σF,1(x), ek/2σF,2(x)) and Ωk := {v ∈ R2 : v1 > 0, e−δk v1 <

|v2| ≤ v1, v1|v2| ≤ R∗2} ⊂ (−2R∗, 2R∗)2 (since v1 < eδk/2R∗ < 2R√∗). For any 0 ≤ k < Kε and any

nonzero ideal c ⊂ OF of norm Nc, ιk(c) has covolume V (c) = κF

DNc

(κF

=

1 2

if

d

<

0,

κF

=

1

if

d> and

0). Moreover, for d < 0 we have Lemma 6.1 parameter ρ(c) =

22∥Vιµ0(c()x)=∥∞ 2√≥2√|NDFN/Qc1/(x2 )<| ≥2N√cD, gNivc1i/n2g,

ℓ∞-minimum µ while for d >

= √1
2
0 we

Nc1/2 have

24

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

h∥ιekn(cxe)∥µ2∞≥≥√1|2vN1vc12/|2=an|Nd Fρ/(Qc)(x≤)|2≥√NDcN, cg1/i2vihnogldℓ∞in-mbiontihmcu√amsesµ. =

Fix

0≤

k

<

Kε,

writing

Λk

:=

ιk(b),

V

:=

V

(b)

∈

[

1 2

DNb,

Nc1/2 and ρ(c) √
DNb], and ρ

=

2V (c) µ

:= ρ(b)

= ≤

2√DNc1/2; 2√DNb1/2.

Set

ε0

=

ε1

:=

q−1/4000

≤

1 4

,

Mgrid

:=

⌈2/ε0⌉

∈

[2/ε0, 3/ε0),

ℓgrid

:=

2R∗/Mgrid

∈

(

2 3

ε0

R∗,

ε0R∗],

B

:=

q1/32, and √

A

:=

. ε1 ℓgrid
4Nb1/2 B

Since q ≥ 28000, D ≤ q1/200, and W ∈ [q3/10, q2/5], we have

2ρ/ℓgrid ≤ 8

D/(ε0W 1/2) ≤ 8q−589/4000

<

ε1,

and

A

∈

[︁

1 8

q0.11825,

1 4

q0.16825]︁

with

A

>

2943.

Tile

[−2R∗, 2R∗)2 into (2Mgrid)2 disjoint squares Q = [m1ℓgrid, (m1 + 1)ℓgrid) × [m2ℓgrid, (m2 + 1)ℓgrid).

Every

square

satisfies

#(Λk

∩ Q)

≤

(2ℓgrid )2 V

≤

√8ℓ2grid DNb

≤

8√ε20W .
D

Every

boundary

square

(Q ∩ Ωk

̸=

∅,

Q ⊈ Ωk) satisfies Q ∩ ∂Ωk ≠ ∅. Any 1-Lipschitz graph over an interval in [−2R∗, 2R∗] varies by

≤

ℓgrid

on

each

grid

strip,

hence

meets

closures

of

at

most √︂

3 · 2Mgrid

=

6Mgrid√squares.

Since √︂

∂Ω0

is

covered

by

{(0, √

0)}

and

the

four

1-Lipschitz

arcs

u2

=

±

R∗2 − u21 (|u1| ≤ R∗/

2), u1 = ±

R∗2 − u22

(|u2| ≤ R∗/ 2), and ∂Ωk (d > 0) is covered by {0} × [−2R∗, 2R∗], the four rays v2 = ±v1, ±e−δk v1

(v1 ∈ [0, 2R∗]), and the two 1-Lipschitz hyperbola arcs v2 = ±R∗2/v1 (v1 ∈ [R∗, eδk/2R∗], |v2′ | ≤ 1), there are at most 40Mgrid boundary squares, contributing < 40(3/ε0)(8ε20W ) = 960W q−1/4000.

To apply Burgess’s bilinear shift inside each interior square Q ⊆ Ωk, put A := {β ∈ OF \ {0} :

∥ι(β)∥∞ ≤ A, gcd(φF,q(β), q) = 1} and Bk := {ω ∈ b : ∥ιk(ω)∥∞ ≤ Nb1/2B}. In A0 := {β ∈

OF

:

∥ι(β)∥∞

≤

A},

since ρ(OF )/A

<

1 8

,

Lemma 6.1 gives

49 A2 16 V (OF )

<

|A0|

<

8A2 V (OF )

≤

1√6A2 .
D

Every β ∈ A0 \ {0} has |NF/Q(β)| ≤ 2A2 < q1/2, so p2 ∩ A0 = {0} when q = p1p2; for p1

(prime with p1 > D ≥ 3, so p1 ≥ 5), Lemma 6.1 gives #(p1

√

√

ρ(p1)/A ≤ 2

D/A1/2 <

1 8

)

and

√

#(p1

∩ A0)

≤

(

2 2A p11/2

+ 1)2

∩ A0)

<

81 A2 80 V (OF )

<

16A

<

A2 V (OF )

if p1 if p1

≤ >

A (as A, so

√A2 D

< |A| <

1√6A2 .
D

Similarly

2D B

<

1 4

gives

2√B2 D

< |Bk| <

1√6B2 D

< 16B2.

For

every

(β, ω) ∈ A × Bk,

we

have

βω

∈

b

and

∥ιk(βω)∥∞

≤

2ANb1/2B

=

1 2

ε1

ℓgrid

=:

h.

On any interior square Q =

[a1, a1 + ℓgrid) × [a2, a2 + ℓgrid) ⊆ Ωk, shifting γ → ↦ γ + βω leaves unmatched only terms in Qout \ Qin

(Qout := [a1−h, a1+ℓgrid+h]×[a2−h, a2+ℓgrid+h], Qin := (a1+h, a1+ℓgrid−h)×(a2+h, a2+ℓgrid−h)),

which

by

Lemma

6.1

contains

at

most

4ℓgrid(2h+2ρ) V

<

1√6ε1 ℓ2grid DNb

points

of

Λk .

Averaging

over

A × Bk

and factoring out χ(φF,q(β)) ∈ {±1} gives

⃓

⃓

⃓⃓SQ⃓⃓

:=

⃓

⃓

⃓ ∑︂ ⃓

χ(︁φF,q (γ ))︁⃓⃓

⃓

⃓

⃓γ∈b, ιk(γ)∈Q

⃓

≤

1

∑︂ ν(z) ⃓⃓T (z)⃓⃓ + 1√6ε1ℓg2rid ,

|A| |Bk| z∈Z/qZ

DNb

where ν(z) := #{︁(γ, β) ∈ (b ∩ ι−k 1(Q)) × A : φF,q(γ)φF,q(β)−1 ≡ z (mod q)}︁ and T (z) :=

∑︁
ω∈Bk

χ(︁z

+

φF,q (ω ))︁.

We bound the ℓ1 and ℓ2 norms of ν and the sixteenth moment of T . First,

∑︂ ν(z)
z∈Z/qZ

= #(Λk ∩ Q) |A| ≤

√8ℓ2grid

16A2 ·√

DNb D

=

128A2ℓ2grid . DNb

Second,

∑︁
z∈Z/qZ

ν

(z)2

counts

quadruples

(γ1, β1, γ2, β2)

∈

(︁(b

∩ ι−k 1(Q))

× A)︁2

such

that

δ

:=

γ1β2 − γ2β1 ∈ b satisfies φF,q(δ) = 0. B√y the Chinese remainder theorem, φF,q(δ) = 0 holds if and

only

if

δ

∈

⋂︁
pj |q

pj

=

qF ;

since

Nb √≤

D

<

P −(q), we √

have

b ∩ qF

=

bqF ,

an

ideal

of

norm

Nbq.

When d < 0, |γi| ≤ R∗ and |βj| ≤ 2 A give |δ| ≤ 2 2 R∗A, so NF/Q(δ) = |δ|2 ≤ 8NbW A2; when

d > 0, ∥ιk(γi)∥∞ < 2R∗ and ∥ι(βj)∥∞ ≤ A give ∥ιk(δ)∥∞ < 4R∗A, so |NF/Q(δ)| ≤ 16NbW A2. Since

W

≤

q2/5

and

A

≤

1 4

q0.16825,

we

have

16NbW A2

≤

Nbq0.7365

<

Nbq

=

NF/Q(bqF ),

forcing

δ

=

0,

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

25

i.e., γ1β2 = γ2β1. Because Q ⊆ Ωk, 0 ∈/ Ωk, and 0 ∈/ A, for each fixed pair (γ1, β2) the product µ0 := γ1β2 ∈ OF \{0} has norm Mµ0 := |NF/Q(µ0)| ≤ NbW ·2A2 < Nbq < q2, and any matching pair

(γ2, β1) satisfies (β1OF ) | (µ0OF ) with γ2 = µ0/β1 uniquely determined by β1. Since at most two

maximal ideals of OF lie above each rational prime ℓ, the prime-power contribution to the number of

ideal divisors of µ0OF above ℓm ∥ Mµ0 is at most (m+1)2, so µ0OF has at most τ (Mµ0)2 ideal divisors.

Setting

the

effective

constant

C∗

:=

∏︁
ℓ<2800

prime maxm≥1

m+1 ℓm/800

<

∞

(as

ℓm/800

≥

2m

≥

m+1

for

ℓ ≥ 2800), we have τ (Mµ0 ) ≤ C∗Mµ10/800 < C∗q1/400, hence τ (Mµ0 )2 < C∗2q1/200. Each ideal divisor

d has at most 6 ln q generators β1 ∈ A: for d < 0 we have |OF∗ | ≤ 6 < 6 ln q; for d > 0, any two

generators β1, β1′ = ±εnd β1 ∈ A satisfy |σF,ν (β1)|, |σF,ν (β1′ )| ∈ [A−1, A] (as 1 ≤ |NF/Q(β1)| ≤ A2),

giving σF,1(εd)|n| ≤ A2, so Lemma 4.2(1b) gives |n| < 5 ln A < ln q and at most 2(2⌊ln q⌋+1) < 6 ln q

choices. Using ln q < 1000 q1/1000 and setting C1 := 6000 C∗2, we obtain

∑︂ ν(z)2
z∈Z/qZ

≤

C1

q3/500

128A2ℓg2rid DNb

.

Third,

consider

W16

:=

∑︁
z∈Z/qZ

|T

(z)|16

=

∑︁
ω∈Bk16

Σ(ω),

where

Σ(ω)

:=

∑︁
z∈Z/qZ

∏︁16
r=1

χ(︁z

+

φF,q(ωr))︁. Whenever a tuple (c1, . . . , c16) ∈ Fp16 modulo an odd prime p contains some element

c∗ ∈ Fp of odd multiplicity, f (X) := ∏︁r1=6 1(X + cr) ∈ Fp[X] has m = |{c1, . . . , c16}| ∈ {1, . . . , 16}

distinct roots in Fp and an odd power of X + c∗ (so f is not of the form c g(X)2), whence

Proposition

6.2

gives

⃓∑︁ ∏︁16 (︁ z+cr )︁⃓ ⃓ z∈Fp r=1 p ⃓

≤

(m − 1)p1/2

<

16p1/2;

trivially

the

modulus

never

exceeds p.

For each prime pj | q, define ψj : Bk → Fpj by ψj(ω) := φF,pj (ω) and set Σj(ω) :=

∑︁
zj ∈Fpj

∏︁16 (︁
r=1

zj

+ψj pj

(ωr

)

)︁;

then

Σ(ω)

=

Σ1(ω)

when

q

=

p1,

and

Σ(ω)

=

Σ1(ω)Σ2(ω)

by

the

Chinese remainder theorem when q = p1p2 (including at residues non-coprime to q, where both

sides vanish). If ω, ω′ ∈ Bk satisfy ψj(ω) = ψj(ω′), then ω − ω′ ∈ b ∩ pj = bpj (of norm Nbpj)

and ∥ιk(ω − ω′)∥∞ ≤ 2Nb1/2B, giving |NF/Q(ω − ω′)| ≤ 8NbB2. Hence ψj is injective whenever

pj

>

8B2;

in

particular,

since

8B2

=

8q1/16

<

q1/2

(as

q

≥

28000),
√

ψ1

is

injective

when

q

=

p1,

and

ψ2 is injective when q = p1p2.

When pj

≤ 8B2 (so 1 ≤

2 2B p1j /2

),

applying

the

packing

bound

of

Lemma by #{ω

6.1 to ∈ Bk :

ιk (bpj ψj (ω)

)=(wψjit(hω0µ)}≥≤√1(︁22(p√N1j2/2bBpj+)11/2)︁,2

z0 ≤

= −ιk(ω0), and S = Nb1/2B) bounds

32B2 pj

.

For

any

equivalence

relation

∼

every on Bk

fiber with

all classes of size ≤ F∗, any ω ∈ Bk16 in which every ∼-class occurs an even number of times induces a partition of {1, . . . , 16} into 8 pairs {im, jm} with ωim ∼ ωjm, so there are at most 16! |Bk|8F∗8

such tuples. Recall |Bk| < 16B2 and B16 = q1/2, and partition Bk16 into three types:

• Type I: every ω ∈ Bk has even multiplicity in ω. There are < 16! |Bk|8 < 16! 168q1/2 such tuples,

each with |Σ(ω)| ≤ q, contributing < 16! 168q3/2.

• Type II: some c ∈ Fp1 has odd multiplicity in (ψ1(ωr))1r=6 1. Then ω is not of Type I, so

if q = p1p2 then injectivity of ψ2 ensures some element of Fp2 also has odd multiplicity in (ψ2(ωr))r1=6 1. Proposition 6.2 gives |Σ(ω)| < 256q1/2 across all |Bk|16 < 1616q tuples, contributing < 256 · 1616q3/2.

• Type III: ω is neither Type I nor Type II. Then ψ1 is non-injective, so q = p1p2 with p1 ≤ 8B2.

There

are

<

16!

|Bk

|8

(︁

32B2 p1

)︁8

<

16! 5128q p−1 8

such

tuples;

each

has

|Σ1(ω)|

≤

p1

and

(by

injectivity of ψ2 and Proposition 6.2) |Σ2(ω)| < 16p12/2, so |Σ(ω)| < 16p1p12/2 = 16q1/2p11/2,

contributing < 16! 16 · 5128q3/2p−1 15/2 < 16! 16 · 5128q3/2.

Setting C2 := 16! 168 + 256 · 1616 + 16! 16 · 5128 gives W16 ≤ C2q3/2.

26

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

Applying

Hölder’s

inequality

with

exponents

(

7 8

,

1 16

,

1 16

)

to

ν(z)|T (z)|

=

ν (z )7/8 (ν (z )2 )1/16

(|T (z)|16)1/16

and

dividing

by

|A| |Bk| >

2A2B2 D

yields

1

∑︂ ν(z) ⃓⃓T (z)⃓⃓

|A| |Bk| z∈Z/qZ

≤

64(C1C2)1/16

ℓg2rid Nb

D1/16

(︄

)︄1/16

Nb

A2ℓ2grid

B−2

q . 3 32

+

3 8000

Since A

=

ε1 ℓgrid 4Nb1/2 B

gives

(︁ Nb )︁1/16
A2 ℓg2rid

=

21/4

(︁

Nb ℓ2grid

)︁1/8

ε1−1/8B

1/8

and ℓgrid

>

2 3

ε0

Nb1/2W

1/2

gives

Nb ℓg2rid

<

4ε−0 2W −1

≤

4ε0−2q−3/10,

substituting

D

≤

q1/200,

ε0

=

ε1

=

q−1/4000,

and

B

=

q1/32

gives

a

total q-exponent of

1

1

3

1

15 3 3

+

−+

− ++

3200 16000 80 32000 256 32 8000

10 + 2 − 1200 + 1 − 1875 + 3000 + 12

1

1

=

=− <− .

32000

640

4000

Putting

C3

:=

128(C1C2)1/16,

every

interior

square

Q

⊆

Ωk

satisfies

|SQ|

≤

(C3

+

16)

ℓ2grid Nb

q−1/4000.

Summing over the at most (2Mgrid)2 =

16NbW ℓg2rid

interior squares, adding the boundary-square bound

960W q−1/4000, and summing over 0 ≤ k < Kε ≤ D2 yields Part (1) with the effective constant

CB := max(32004, 16C3 + 1216).

(2) Fix of Lemma

ℓ∈ 5.1,

FK2 we

\ {0} and put have P −(q) >

F√ := Fℓ 4PK Y

and D := > 4PK ≥

Dℓ ≤ 4PK ≤ q1/200. D a√nd χ(φF,q(u)) =

By the hypotheses +1 for all u ∈ OF∗ ,

and each aF,c ∈ c−1 (c ∈ Cl(F )) has 1 ≤ NF/Q(aF,c) ≤ D. For every W ∈ [q3/10, q2/5] and

c ∈ Cl(F ), the bijection a′′ ↦→ aF,ca′′ = γOF between nonzero ideals a′′ ∈ c of norm ≤ W and

orbits γ ∈ (aF,c \ {0})/OF∗ with 1 ≤ |NF/Q(γ)| ≤ NF/Q(aF,c)W satisfies χ∗ℓ (a′′) = χ(φF,q(γ))

unco√nditionally (both vanish if a′′ ∈/ IF (qF )). Since each class c yields a distinct ideal aF,c of norm

n≤

D

and

at

most

τ (n)

≤

n

ideals

of

OF

have

norm

n,

we

have

| Cl(F )|

≤

∑︁ √
1≤n≤ D

n

≤

D

for

all

D

≥

3.

Summing

Part

(1)

over

c

∈

Cl(F )

gives

⃓∑︁ ⃓ a′′⊂OF , 1≤NF/Q(a′′)≤W

χℓ∗(a′′)⃓⃓

≤

CBD3W q−1/4000.

Let Qℓ be the set of prime ideals of OF lying above q1, . . . , qK (|Qℓ| ≤ 2K). For each subset

J

⊆

Qℓ

(2|Qℓ|

≤

4K

subsets),

tJ

:=

∏︁
q∈J

q

(with

t∅

:=

OF )

divides

PK OF ,

so

1

≤

NF/Q(tJ )

≤

PK2

<

(4PK )2 ≤ q1/100. For every Z ∈ [q47/150, q1/3], each J ⊆ Qℓ satisfies Z/NF/Q(tJ ) ∈ [q91/300, q1/3] ⊂

[q3/10, q2/5]; by inclusion–exclusion over Qℓ and complete multiplicativity of χ∗ℓ (Lemma 5.1(1), with

|χ∗ℓ (tJ )|

≤

1),

the

sum

Tℓ (Z )

:=

∑︁
a′⊂OF , 1≤NF/Q(a′)≤Z, gcd(NF/Q(a′),PK )=1

χℓ∗(a′)

satisfies

⃓

⃓

⃓

⃓

⃓

⃓

⃓⃓Tℓ(Z)⃓⃓ ≤

∑︂ ⃓ ⃓
⃓

∑︂

χ∗ℓ (a′′

⃓ )⃓ ⃓

≤

CB 4K D3 Z q−1/4000.

J ⊆Qℓ

⃓ ⃓

a′′ ⊂OF

⃓ ⃓

⃓1≤NF/Q(a′′)≤Z/NF/Q(tJ )

⃓

Set X := q1/3. If q = p1 is prime, then X < p1 = q, so Sℓcop(X) = Tℓ(X) and the bound follows with CB. If q = p1p2 (p1 < p2), then p2 > q1/2 > X, while the odd prime p1 > D

is unramified in p1. Every ideal

F a′

and splits counted in

as p1OF Tℓ(X) −

S=ℓcopp(FX,1)p1hafosrp1dis| tNinFct/Qm(aa′)x;imsianlceidχeaℓ∗l(sa′)pF=,1,

p1 0

of norm whenever

pF,1 | a′, and since p1 ∤ PK , writing a′ = p1a′′ and invoking complete multiplicativity of χ∗ℓ gives

Tℓ(X) − Sℓcop(X) = χ∗ℓ (p1) Tℓ(X/p1), whence |Sℓcop(X)| ≤ |Tℓ(X)| + |Tℓ(X/p1)|. If p1 ≤ q1/50, then

X/p1 ∈ [q47/150, q1/3], so |Tℓ(X/p1)| ≤ CB 4K D3Xq−1/4000. If p1 > q1/50, bounding trivially (with

Tℓ(X/p1)

=

0

if

X/p1

<

1)

gives

|Tℓ(X/p1)|

≤

∑︁
1≤n≤X/p1

τ (n)

≤

X q−1/50 (ln

q

+

1)

<

52X q−1/4000

(as

ln q

<

4000 79

q79/4000

< 51q79/4000).

Hence

Part

(2)

holds

with

CB′

:= 2CB + 52.

□

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

27

6.3. For

Dyadic Scale every integer m

Parameters, the Contradiction Lemma, and Proof ≥ 16, define deterministically the integers Lm := 2m, um

of :=

T√heorem 1.2. ⌊︁⌊ Lm⌋/(6m)⌋︁

(u16 = ⌊256/96⌋ = 2, and um ≥ 2 for all m ≥ 16), and Km := um(m + 5) + m + 2; find the first

Km

rational

primes

q1

<

···

<

qKm

by

trial

division

and

compute

PKm

:=

∏︁Km
j=1

qj

;

and

set

(via

Lemma 2.2(2))

am

:=

⌈︃ 34Lm 3um

⌉︃

,

Zm := ⌈︁ApproxExp(am, 4, 4) + 1⌉︁,

√︂ ZF,m := (︁⌊ 4PKm ⌋ + 1)︁Zm,

√︂ ZE,m := 4096(︁⌊ PK9 m ⌋ + 1)︁,

Bguard(m) := max(︁ZF,m, ZE,m, 214PK3 m )︁.

Putting

xm

:= am · 2−4

∈

[︁

17 24

Lm um

,

17 Lm 24 um

+

1 16

)︁,

Lemma

2.2(2)

gives

exm

< Zm

< exm+1.

Recall

from

Lemma 2.3(1)

that 0.69 < ln 2,

and note

ln 2

=

2

∑︁∞
j=0

1 (2j+1)32j+1

<

2 3

+

2 81

·

9 8

=

25 36

< 0.70.

For

every integer m ≥ 40 (so L1m/2 ≥ 220 and ln Lm = m ln 2 ∈ (27, 28] at m = 40):

•

L1m/2 7m

<

um

≤

Lm 1/2 6m

,

so

Km + 2

≤

m+5 6m

L1m/2

+m+4

≤

3 16

L1m/2

+

1 16

L1m/2

=

1 4

Lm1/2;

•

by

Lemma

2.3(2),

ln PKm

<

3Km ln(Km + 2)

<

3 8

Lm1/2

ln

Lm,

so

ln(4PKm )

<

1 2

L1m/2

ln

Lm

<

0.99 200

Lm

(as

Lm1/2/ ln Lm

>

37000

>

100 0.99

);

•

xm +1 <

119 24 ln

2

Lm1/2

ln

Lm

+

17 16

<

7.2Lm1/2

ln

Lm

+

17 16

<

7.3L1m/2 ln Lm,

so Zm

<

exp(7.3Lm1/2 ln Lm)

and Bguard(m) < exp(︁8Lm1/2 ln Lm)︁.

Lemma 6.4 (Subexponential Positivity-vs.-Burgess Contradiction). Set the effective integer mthr :=

max(︁40, ⌈log2(8200 ln(2CB′ + 2))⌉)︁, where CB′ > 0 is the effective constant of Lemma 6.3(2). For

any integer m ≥ mthr, let q ≥ 3 be an odd prime p1 or a product p1p2 of distinct odd primes p1 < p2

satisfying

0.99Lm

≤

ln q

<

2.01Lm

and

P −(q)

>

Bguard(m),

put

χ(z)

:=

(︁

z q

)︁,

and

let

d(1), . . . , d(Km)

and (dℓ, sℓ)ℓ∈F2Km\{0} satisfy the three conclusions of Lemma 3.1(3) modulo q. Then it is impossible for all three of the following to hold simultaneously:

(A0) χ(a) = +1 for all 1 ≤ a ≤ Zm; (A1) for every ℓ ∈ FK2 m \ {0}, χ(φFℓ,q(u)) = +1 for all u ∈ OF∗ℓ and χ(φFℓ,q(γ)) = +1 for all
γ ∈ OFℓ \ {0} with 1 ≤ |NFℓ/Q(γ)| ≤ ZF,m; (A2) for every distinct pair ℓ1, ℓ2 ∈ FK2 m \ {0} (E := Q(√︁dℓ1, √︁dℓ2)), χ(φE,q(u)) = +1 for all
u ∈ OE∗ and χ(φE,q(β)) = +1 for all β ∈ OE \ {0} with 1 ≤ |NE/Q(β)| ≤ ZE,m.

Proof. Suppose (A0)–(A2) all hold, and put K := Km, X := q1/3, and Y := ⌊X1/um⌋. Since

ln q 3um

<

0.67

Lm um

<

17 Lm 24 um

≤

we have Y > exp(2.7Lm1/2

and ZE∗ = 4096⌈PK9/2⌉ ≤

xm,

we

have

Y

< exm

< Zm;

since

ln q
3√um

≥

1.98 ln 2

L1m/2 ln √

Lm

>

ln Lm) ZE,m,

> max(4096, 4PK). Because we have P −(q) > Bguard(m)

4PK

Y

< √

(⌊

≥ max( 4PK

4PK ⌋ + Y, ZE∗ ),

2.8L1m/2 ln Lm, 1)Zm = ZF,m so (A0)–(A2)

imply

(H0)–(H2)

of

Lemma

5.1;

moreover

4PK

<

exp(︁

0.99 200

Lm)︁

≤

q1/200.

Since Y

> Lm2 gives

Y 24 ln Y

>

Lm 2 48 ln Lm

> Lm1/2 ≥ um, and since every prime dividing PK is ≤ PK < Y /2 while every

prime dividing q is ≥ P −(q) > Zm > Y , Lemma 2.3(3) gives ΨPKq(X, Y ) > X(25 ln X)−um. As

ln

X

=

1 3

ln

q

<

0.67

·

2m,

we

have

25

ln

X

<

16.75

·

2m

<

2m+5

and

ln

X

+

1

<

0.67

·

2m

+

1

<

2m,

while

2K

−1

=

2um(m+5)+m+2 − 1

>

2um(m+5)+m+1,

so

ln X+1 2K −1

<

1 2

· 2−um(m+5).

Lemma

5.1(3)

(with

um(m

+

5) ln 2

≤

3 16

(ln

2)Lm1/2

<

Lm1/2)

therefore

gives

max
ℓ∈FK 2 \{0}

Sℓcop

(X

)

>

1 X 2−um(m+5) 2

>

1 2

X

exp(−L1m/2).

28

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

On

the

other

hand,

Lemma

6.3(2)

(with

Dℓ

≤

4PK ,

ln(4K )

<

1 2

L1m/2

,

3 ln(4PK )

<

3 2

L1m/2

ln Lm,

and

0.99 4000

>

1 4100

)

gives

⃓⃓Sℓcop (X )⃓⃓

<

CB′

X

(︃ exp 2L1m/2

ln

Lm

−

Lm )︃ 4100

for

all

ℓ

∈

F2K \ {0}.

Dividing

by

1 2

X

yields

exp(︁

Lm 4100

− 2Lm1/2 ln Lm − L1m/2)︁

<

2CB′ ;

yet

for

all

m

≥

40,

3 ln Lm

< 2.1m

<

L1m/2 8200

gives

Lm 4100

− 3Lm1/2 ln Lm

>

Lm 8200

,

which

exceeds

ln(2CB′ + 2)

for

all

m ≥ mthr,

a contradiction.

□

Proof of Theorem 1.2. Part (a) (Algorithm Asplit). Given (N, M˜︂) as in Theorem 1.2(a), execute:

1. If 2 | N , output 2 and halt.

2. Put n := ⌊log2 N ⌋ ≥ 3 and kn := ⌊log2 n⌋ + 1 ≥ 2, compute sˆ︁n := ApproxSqrt(n, 1, 8) (Lemma 2.2(3)) and adiv := 9kn(28sˆ︁n) ∈ Z≥1, and set Tdiv := min(︁N −1, ⌈ApproxExp(adiv, 8, 4)+ 1⌉)︁. Trial-divide N by gdiv = 2, 3, . . . , Tdiv, outputting the first gdiv that divides N .
3. Put mmax := ⌊log2(n + 1)⌋. For m = 16, 17, . . . , mmax, compute the Section 6.3 parameters for m; if Bguard(m) < Tdiv, perform:

(3a) For z = −1 and z = 1, . . . , Zm, run SplitTest(N, M˜︂, z) (Lemma 3.1(1)); if it returns FACTOR(g), output g and halt.

(3b) Run Lemma 3.1(3) on (N, M˜︂, Km) and q1, . . . , qKm; if it outputs a divisor 1 < g < N , output g and halt, else record (dℓ, sℓ)ℓ∈FK 2 m \{0}.
(3c) For each ℓ ∈ FK2 m \ {0}, run Lemma 4.2(1a) on (dℓ, ZF,m, N, sℓ); if it outputs a divisor
1 < g < N , output g and halt, else run SplitTest(N, M˜︂, w) on every w ∈ UFℓ, outputting g if FACTOR(g) is returned. (3d) Ordering F2Km \ {0} by binary index 1, . . . , 2Km − 1, for each ordered pair (ℓ1, ℓ2) with ℓ1 < ℓ2 (ℓ3 := ℓ1 + ℓ2), run Lemma 4.2(2) on (dℓ1, dℓ2, ZE,m, N, (sℓ1, sℓ2, sℓ3)); if it outputs
a divisor 1 < g < N , output g and halt, else run SplitTest(N, M˜︂, w) on every w ∈ UE, outputting g if FACTOR(g) is returned.

4. Trial-divide N by gdiv = 2, 3, . . . , N − 1 and output the first gdiv dividing N .

If

Step

1

does

not

halt,

N

is

odd,

composite,

and

not

a

perfect

power,

so

N

=

∏︁s
i=1

piai

with

s

≥

2

distinct odd primes p1 < · · · < ps (N ≥ 15). If Step 2 does not halt, then P −(N ) > Tdiv (forcing

Tdiv < N − 1 and Tdiv > eEdiv , where Ediv := 9knsˆ︁n). Whenever Bguard(m) < Tdiv in Step 3, we

have P −(N ) > Bguard(m) = max(ZF,m, ZE,m, 214PK3 m ): since ZF,m > 4PKm ≥ max(qKm , |∆Fℓ |) and 214PK3 m ≥ 64|∆E| (as |∆E| ≤ 256PK3 m), all hypotheses of Lemma 3.1(1),(3) and Lemma 4.2(1a),(2) hold. Every output in Steps 1–4 is a verified divisor 1 < d < N of N , and Step 4 halts at P −(N ) if

reached.

n

Now ≥ 64

assume N ≥ Nthr satisfies 0.69n <

:= max(︁264, ⌈exp(22mthr)⌉)︁, and suppose Steps 1–2

ln N

<

0.70(n + 1)

<

n,

we

have

sˆ︁n

>

√ n

−

2−8

do not halt. Since

>

99 100

(ln

N

)1/2

and

kn

>

ln n ln 2

>

10 7

ln ln N ,

so

Ediv

>

12(ln N )1/2 ln ln N

and

P −(N )

>

Tdiv

>

exp(︁12(ln N )1/2 ln ln N )︁;

conversely sˆ︁n < 2(ln N )1/2 and kn < 3 ln ln N give Ediv < 54(ln N )1/2 ln ln N and Tdiv <

exp(︁55(ln N )1/2 ln ln N )︁. Let (q, χ) be the active pair of Lemma 3.1(2), so P −(N ) ≤ q ≤ N and

P −(q) ≥ P −(N ). Then ln q > 12(ln N )1/2 ln ln N > (ln N )1/2 ≥ 2mthr and ln q ≤ ln N < n + 1,

so m∗ := ⌊log2 ln q⌋ satisfies mthr ≤ m∗ ≤ mmax and Lm∗ ≤ ln q < 2Lm∗. Since m∗ ≥ 40 and Lm∗ ≤ ln N , we have Bguard(m∗) < exp(8Lm1/∗2 ln Lm∗ ) ≤ exp(︁8(ln N )1/2 ln ln N )︁ < Tdiv < P −(q),
so iteration m = m∗ passes the guard. If Steps (3a)–(3d) at m = m∗ did not output a divisor,
then reducing (dℓ, sℓ) modulo q | N preserves Lemma 3.1(3) and χ(φF,N (α)) = χ(φF,q(α)); by Lemma 3.1(2) and Lemma 4.2(1a),(2) (noting that every nonzero γ ∈ OFℓ of norm ≤ ZF,m∗ < P −(N ) and β ∈ OE of norm ≤ ZE,m∗ < P −(N ) generates an ideal in PF+ℓ(N ) or PE+(N ), and differs from its listed generator by a unit on which χ ◦ φF,q equals +1), assertions (A0)–(A2) of

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

29

Lemma 6.4 would all hold at m = m∗, a contradiction. Thus Step 3 halts at or before m = m∗
and Step 4 is never reached. For 4 ≤ N < Nthr, all variables except M˜︂ are O(1) and the runtime is O(︁(ln M˜︂)(ln N )2)︁. For N ≥ Nthr, Step 2 costs O(Tdiv(ln N )2), computing the Sec-
tion 6.3 parameters for all m ≤ mmax takes poly(ln N ) bit operations, and each iteration passing Bguard(m) < Tdiv satisfies max(2Km , PKm , Dℓ, |∆E|, Zm, ZF,m, ZE,m) < Tdiv, hence executes in poly(Tdiv, ln N ) · (ln M˜︂)(ln N )2 = exp(︁O((ln N )1/2 ln ln(N + 16)))︁(ln M˜︂)(ln N )2 bit operations with an effective absolute constant C1∗ > 0 in the exponent.

Part (b) (Algorithm Aqnr). Given an odd prime p ≥ 3, compute Lˆ︁p := ApproxLog(p, 1, 8) (Lemma 2.2(1)). If Lˆ︁p ≥ 216, put m∗ := ⌊log2⌊Lˆ︁p⌋⌋ ≥ 16, compute the Section 6.3 parameters for m∗, and if Bguard(m∗) < p:

(1a) test a(p−1)/2 mod p = p − 1 for 1 ≤ a ≤ Zm∗, outputting the first hit;
(1b) run Lemma 3.1(3) on (p, p−1, Km∗) and q1, . . . , qKm∗ (which cannot output a nontrivial divisor of the prime p, so it returns (dℓ, sℓ)ℓ∈F2Km∗ \{0});
(1c) for each ℓ ∈ F2Km∗ \ {0}, run Lemma 4.2(1a) on (dℓ, ZF,m∗, p, sℓ) and, for each w ∈ UFℓ, put w0 := w mod p and test 1 ≤ w0 ≤ p − 1 and w0(p−1)/2 mod p = p − 1, outputting w0 on the first hit;
(1d) for each ordered pair (ℓ1, ℓ2) of distinct elements of FK2 m∗ \{0} (ℓ3 := ℓ1 +ℓ2), run Lemma 4.2(2) on (dℓ1, dℓ2, ZE,m∗, p, (sℓ1, sℓ2, sℓ3)) and, for each w ∈ UE, put w0 := w mod p and test 1 ≤ w0 ≤ p − 1 and w0(p−1)/2 mod p = p − 1, outputting w0 on the first hit.
If not yet halted, scan z = 2, 3, . . . , p − 1 and output the first z with z(p−1)/2 mod p = p − 1.

By Euler’s criterion (proved in Lemma 3.1(2)), every output lies in {1, . . . , p − 1} and satisfies

(︁ z )︁
p

=

−1,

and

the

algorithm

always

halts

since

p−1 2

≥1

nonresidues

exist

in

{2, . . . , p − 1}.

For

all p ≥ pthr := ⌈exp(2mthr + 1)⌉, we have |Lˆ︁p − ln p| < 2−8 and Lˆ︁p > 2mthr , so m∗ ≥ mthr ≥ 40,

0.99Lm∗ < Lm∗ − 2−8 < ln p < 2Lm∗ + 2−8 < 2.01Lm∗ , and ln Bguard(m∗) < 8Lm1/∗2 ln Lm∗ <

0.99Lm∗ < ln p. Thus (1a)–(1d) run with all hypotheses of Lemma 3.1(3) and Lemma 4.2(1a),(2) satisfied (since P −(p) = p > Bguard(m∗)), and by Lemma 6.4 applied to q = p they must halt

without reaching the fallback scan, in time poly(Bguard(m∗), ln p) = exp(︁O((ln p)1/2 ln ln(p + 16)))︁

(while 3 ≤ p < pthr costs O(1)), giving an effective constant C2∗ > 0. Setting Csplit := max(C1∗, C2∗)

completes the proof of Theorem 1.2.

□

Part 2. Preconditioned Base-m Smooth Relations, Two-Field Real-Unit Annihilation, and Deterministic (p − 1)-Exponent Annihilation
7. Classical Analytic Inputs, Non-Monic Valuations, and Two-Field Order Extraction
Throughout Part 2 (Sections 7–11), for an integer N ≥ 16 we write L := ln N , L2 := ln ln N , and κ := ln 2 = 0.693147 . . . , and f = o(g) means |f |/g → 0 effectively as N → ∞. For any Q-irreducible polynomial f ∈ Z[X] of degree d ≥ 2, write Kf := Q[X]/(f (X)) = Q(θf ) with θf := X mod f (X).
7.1. Classical Analytic Inputs and Complex/Continued-Fraction Lemmas. We record the three effective classical theorems from analytic number theory used in Sections 8–11, together with the Borel–Carathéodory inequality, truncated Perron estimate, and Legendre continued-fraction criterion. Note that Proposition 7.1(2) uses only the effective Landau–Page theorem and never invokes Siegel’s ineffective bound on real zeros.
Proposition 7.1 (Effective Prime Number, Landau–Page, and Montgomery Zero-Density Theorems).

30

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

(1) (Prime Number Theorem and Mertens Estimate; Davenport [19, Ch. 7, pp. 55–57;

Ch. 18, pp. 111–113].) There exists an effective absolute constant cPNT > 0 such that for all

real x ≥ 2,

∑︂

(︂

√ )︂

ϑ(x) :=

ln p = x + O x exp(−cPNT ln x) ,

p≤x prime

and

for

al l

real

x

≥

3,

∑︁
p≤x

prime

p−1

=

ln ln x

+

M0

+

O((ln x)−1)

for

an

absolute

constant

M0 ∈ R.

(2) (de la Vallée Poussin / Landau–Page Zero-Free Region and Explicit Formula;

Davenport [19, Chs. 13–14, pp. 87–96; Ch. 19, pp. 117–118].) There exists an effective absolute

constant

cLP

∈

(0,

1)

such

that

ζ (z )

̸=

0

for

every

z

∈

C \ {1}

satisfying

Re(z)

≥

1−

ln(|

cLP Im(z)|+4)

,

and for every real D ≥ 3, among all primitive Dirichlet characters χ mod d0 with 1 < d0 ≤ D, at most one character χ˜ mod d˜ (necessarily real) has a zero of L(z, χ) in

{︄

}︄

z

∈

C

:

Re(z)

≥

1

−

ln(︁D(|

cLP Im(z)|

+

4))︁

,

and L(z, χ˜) has at most one zero β˜ in that region (necessarily simple and real, with 0 < β˜ < 1).

For any real primitive character χ˜ mod d˜ (3 ≤ d˜ ≤ x) and real 2 ≤ T ≤ x, writing ψ(x, χ˜) :=

∑︁
1≤n≤x

Λ(n)χ˜(n),

ψ(x, χ˜)

=

−δβ˜

xβ˜ β˜

+

(︄ O x(︁ln(d˜x))︁2

(︄

)︄

exp

−

cLP ln x ln(d˜(T + 4))

+

x(ln x)2 T

)︄ + (ln x)2 ,

where

δβ˜

=

1

if

L(z, χ˜)

has

a

(unique,

simple,

real)

zero

β˜

satisfying

β˜

≥

1

−

cLP ln(d˜(T +4))

,

and

δβ˜ = 0 otherwise.

(3) (Montgomery Large-Sieve Zero-Density Bound; Montgomery [41, Ch. 12, Thm. 12.1,

p.

99].)

For

al l

reals

4 5

≤σ

≤ 1,

Q ≥ 1,

and

T

≥ 2,

writing

N (σ, T, χ) := #{ρ = β + iγ ∈

C \ {1} : L(ρ, χ) = 0, β ≥ σ, |γ| ≤ T } (counted with multiplicity) and summing over primitive

Dirichlet characters χ mod q,

∑︂

∑︂∗

N (σ, T, χ)

≪

(Q2

T

)

2(1−σ) σ

(︁ln(QT

+ 2))︁14;

1≤q≤Qχ mod q

in particular, the number of primitive Dirichlet characters χ mod q with 1 ≤ q ≤ Q for

which L(s, χ) has at least one zero ρ ∈ C \ {1} satisfying Re(ρ) ≥ σ and | Im(ρ)| ≤ T is

≪

(Q2

T

)

2(1−σ) σ

(ln(QT

+

2))14.

Lemma 7.2 (Borel–Carathéodory, Truncated Perron, and Legendre Criteria).

(1) (Borel–Carathéodory; Titchmarsh [55, §5.5, p. 174].) Let F be holomorphic on an open

neighborhood of {w ∈ C : |w − w0| ≤ R} (R > 0) with F (w0) = 0 and Re F (w) ≤ M on

|w − w0| = R.

Then

|F (w)| ≤

2r1 R−r1

M

for

al l

|w − w0| ≤

r1

< R.

(2) (Truncated Perron Integral; Davenport [19, Ch. 17, p. 105].) For any real y > 0 with y ≠ 1 and

reals c > 0, H ≥ 1,

⃓ ⃓1

∫︂ c+iH ys

⃓ ⃓

yc

⃓

⃓ ⃓

2πi

c−iH

s

ds

−

1y>1

⃓ ⃓

⃓

≤

. πH| ln y|

(3) (Legendre’s Criterion and Continued-Fraction Rounding; Hardy–Wright [22, Ch. X, Thm. 184,

p. 199].)

If

x ∈ R and

coprime

integers

p, q

with

q≥1

satisfy

|x − p/q| <

1 2q2

,

then

p/q

is

a convergent of the simple continued fraction of x. Consequently, given integers u ∈ Z and

v, Emax ≥ 1, generating the Euclidean continued-fraction convergents hν/kν of u/v (halting

once kν > Emax) deterministically finds the first convergent satisfying 1 ≤ kν ≤ Emax and

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

31

|u/v − hν/kν| <

1 2Em2 ax

(or

certifies

that

none

exists)

in

O(︁(log(|u| + 2) + log(v + 2) + log(Emax +

2))3)︁ bit operations.

Proof. For (1), by the maximum principle for harmonic functions, Re F (w) ≤ M holds throughout

|w − w0| ≤ R, so M ≥ Re F (w0) = 0. If M = 0, then F ≡ 0 by the open mapping theorem. If

M > 0, then |2M − F (w)|2 − |F (w)|2 = 4M (M − Re F (w)) ≥ 0 and Re(2M − F (w)) ≥ M > 0

on

|w − w0|

≤

R,

so

h(z)

:=

R F (w0+z) z(2M −F (w0+z))

(with

h(0)

:=

RF ′(w0 2M

)

)

is

holomorphic

on

|z|

≤

R

and

satisfies

|h(z)|

≤

1

on

|z|

=

R,

hence

|h(z)|

≤

1

on

|z|

≤

r1

<

R.

Thus

|F (w)| 2M +|F (w)|

≤

|F (w)| |2M −F (w)|

≤

r1 R

for

|w

−

w0|

≤

r1,

giving

|F (w)|

≤

2r1 R−r1

M

.

For (2), if y > 1, apply Cauchy’s residue

theorem

to

ys s

(simple

pole

at

s

=

0

of

residue

1)

on

the rectangle with vertices c ± iH and −R0 ± iH (R0 > 0): the horizontal sides have modulus

≤

∫︁ c
−R0

yσ 2πH

dσ

≤

yc 2πH ln y

each, and the left side has modulus ≤

H y−R0 πR0

→ 0 as R0 → +∞.

If

0 < y < 1, shifting right to +R0 ± iH (R0 → +∞, crossing no poles as c > 0) bounds each

horizontal

side

by

∫︁ ∞
c

yσ 2πH

dσ

=

yc 2πH| ln y|

and the right side by

H yR0 πR0

→ 0.

Statement (3) is [22,

Ch. X, Thm. 184, p. 199].

□

7.2. Non-Monic Homogeneous Ideal Valuations. Because our base-m polynomials have non-
trivial leading coefficient cd > 1, the root θf is not an algebraic integer; the following lemma relates prime factorizations of Ff (a, b) to normalized Dedekind valuations with an explicit pole-offset term min(0, vq(θf )).

Lemma

7.3

(Non-Monic

Homogeneous

Ideal

Valuations).

Let

f (X)

=

∑︁d
j=0

cj

X

j

∈

Z[X ]

(d ≥ 2,

cd ̸= 0) be Q-irreducible, and put K := Kf , θ := θf . For each maximal ideal q of OK and

(a, b) ∈ Z2 \ {(0, 0)}, set wq(a, b) := vq(a − bθ) − min(0, vq(θ)) ∈ Z. Let (a, b) ∈ Z2 \ {(0, 0)} satisfy

gcd(a, b) = 1, and let p be a rational prime.

(1) NK/Q(a − bθ) = Ff (a, b)/cd ̸= 0, and wq(a, b) ≥ 0 for every maximal ideal q | p of OK . (2) Setting κp(f ) := min0≤j≤d vp(cj), we have

∑︂ f (q/p) min(︁0, vq(θ))︁ = κp(f ) − vp(cd),
q|p

∑︂ f (q/p) wq(a, b) = vp(︁Ff (a, b))︁ − κp(f ).
q|p

In particular, if cont(f ) = 1 and p ∤ Ff (a, b), then wq(a, b) = 0 for all q | p; if cd = 1, then
min(0, vq(θ)) = 0 for all maximal ideals q of OK. (3) Suppose cont(f ) = 1, p ∤ cd, and r ∈ {0, . . . , p − 1} satisfies f (r) ≡ 0 (mod p) and f ′(r) ≢ 0
(mod p). Then qp,r := pOK + (cdθ − cdr)OK is a maximal ideal of OK above p with e(qp,r/p) = f (qp,r/p) = 1 and vqp,r (θ) ≥ 0. For every coprime pair (a′, b′) ∈ Z2 \ {(0, 0)}, we have wqp,r (a′, b′) > 0 ⇐⇒ a′ ≡ b′r (mod p) (which implies p ∤ b′ and p | Ff (a′, b′)); if moreover vp(Ff (a′, b′)) = 1, then wqp,r (a′, b′) = 1 and wq(a′, b′) = 0 for all q | p with q ≠ qp,r.

Proof.

(1)

Over

C,

f (X)

=

cd

∏︁d
i=1

(X

−

θi).

If b ̸= 0, then NK/Q(a − bθ) = ∏︁di=1(a − bθi) =

bd ∏︁id=1(a/b − θi) = bdf (a/b)/cd = Ff (a, b)/cd; if b = 0, then NK/Q(a) = ad = Ff (a, 0)/cd. Since f

is irreducible of degree d ≥ 2 and (a, b) ≠ (0, 0), both θ and a − bθ are nonzero, so Ff (a, b) ̸= 0.

Fix q | p. If vq(θ) ≥ 0, then a − bθ is q-integral, so wq(a, b) = vq(a − bθ) ≥ 0. Suppose vq(θ) < 0.

If p ∤ b, then vq(bθ) = vq(θ) < 0 ≤ vq(a), so vq(a − bθ) = vq(θ) and wq(a, b) = 0; if p | b,

then p ∤ a (as gcd(a, b) = 1), so vq(a) = 0 > vq(θ) and vq(bθ) = vq(b) + vq(θ) > vq(θ), whence

vq(a − bθ) ≥ min(vq(a), vq(bθ)) > vq(θ) and wq(a, b) ≥ 1.

(2)

Factor

f (X)

=

cd

∏︁
q|p

fq

(X

)

into

monic

irreducibles

in

Qp [X ];

the

factors

correspond

bijectively to the maximal ideals q | p of OK, with Kq =∼ Qp[X]/(fq(X)), nq := deg fq = e(q/p)f (q/p),

and vq(z) = e(q/p)vp(z) for z ∈ Kq∗. Extending vp to Qp, all nq roots of fq are Gal(Qp/Qp)-conjugate

and

share

valuation

vp(θ) = vq(θ)/e(q/p).

Thus

for

fq(X) = Xnq

+

∑︁nq−1
j=0

bj

X

j

,

Vieta’s

formulas

32

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

give vp(bj) ≥ (nq − j)vp(θ) with equality at j = 0, so the Gauss valuation vpG(fq) := min0≤j≤nq vp(bj) equals min(0, nqvp(θ)) = f (q/p) min(0, vq(θ)). By multiplicativity of vpG on Qp[X] (Gauss’s lemma),

κp(f ) = vpG(f ) = vp(cd) + ∑︂ f (q/p) min(︁0, vq(θ))︁.
q|p

Meanwhile,

decomposing

NK/Q(a

−

bθ)

=

∏︁
q|p

NKq/Qp (a

−

bθ)

and

using

vp(NKq/Qp (z))

=

nqvp(z)

=

f (q/p)vq(z)

gives

vp(Ff

(a,

b))

−

vp(cd)

=

∑︁
q|p

f

(q/p)vq(a

−

bθ).

Subtracting

the

previous

display

gives the second identity. Since wq(a, b) ≥ 0 and f (q/p) ≥ 1, κp(f ) = 0 and vp(Ff (a, b)) = 0 force

wq(a, b) = 0 for all q | p; if cd = 1, then θ ∈ OK, so vq(θ) ≥ 0 for all q.

(3) Since p ∤ cd, we have c−d 1f (X) ∈ Zp[X] monic with simple root r mod p. By Hensel’s lemma, cd−1f (X) = (X − r˜)h(X) in Zp[X] for a unique r˜ ∈ Zp with r˜ ≡ r (mod p), and h(r) ≢ 0 (mod p) (since (c−d 1f )′(r) ≡ h(r) ≢ 0 (mod p)). The linear factor X − r˜ corresponds to a maximal ideal

q0 | p of OK with Kq0 = Qp (under θ → ↦ r˜), e(q0/p) = f (q0/p) = 1, and vq0(θ) = vp(r˜) ≥ 0. Note θˆ := cdθ ∈ OK (as fˆ(θˆ) = 0), so qp,r is an integral ideal of OK . Since vq0(p) = 1 and vq0(cdθ − cdr) = vp(r˜ − r) ≥ 1, we have qp,r ⊆ q0, while p ∈ qp,r \ q20. For any maximal ideal q | p with q ̸= q0, θ

maps to a root ρ ∈ Qp of h(X); if qp,r ⊆ q, then vp(ρ − r) = vp(cdρ − cdr) > 0, forcing vp(ρ) ≥ 0

and 0 = h(ρ) ≡ h(r) (mod m ), contradicting h(r) ≢ 0 (mod p).
Qp

Since p ∈ qp,r, unique ideal

factorization in OK gives qp,r = q0. For any coprime (a′, b′) ∈ Z2 \ {(0, 0)}, wq0(a′, b′) = vp(a′ − b′r˜), which is ≥ 1 if and only if a′ ≡ b′r (mod p); this forces p ∤ b′ (else p | gcd(a′, b′) = 1) and, by

(1)–(2)

with

κp(f )

=

0,

vp(Ff (a′,

b′))

=

wq0 (a′,

b′)

+

∑︁
q|p, q≠ q0

f (q/p)wq(a′,

b′)

≥

wq0 (a′,

b′)

≥

1,

with

equality vp(Ff (a′, b′)) = 1 forcing wq0(a′, b′) = 1 and wq(a′, b′) = 0 for all q | p, q ≠ q0.

□

7.3. Two-Field Real-Unit Lattice and Localization Homomorphisms. We now show how

joint squarefree smooth relations across two totally real degree-d base-m fields K1, K2—with ℓ

completely split in K1 and f2 root-free modulo ℓ—annihilate both prime ideals above J∗ \ {ℓ} and

real units across O∗ × O∗ , producing an explicit multiplicative-order multiple of ℓ modulo N via

K1

K2

localization homomorphisms that require no coprimality condition on [OKi : Z[θˆi]].

Lemma 7.4 (Two-Field Real-Unit Lattice, Localization, and Gram Spanning Criterion). Let N ≥ 9,
m ≥ 2, d ≥ 3, cd ≥ 1, A ≥ 2, and B ≥ 4 be integers with gcd(cd, N ) = 1, let J∗ be a finite set of rational primes ≤ B not dividing cdN , let A∗ ⊆ Z ∩ [1, A] satisfy gcd(a − m, N ) = 1 for all a ∈ A∗, and let f1, f2 ∈ Z[X] be Q-irreducible degree-d polynomials with common leading coefficient cd and cont(f1) = cont(f2) = 1 such that f1(m) ≡ f2(m) ≡ 0 (mod N ). Let H ∈ R(d−1)×d be the Helmert matrix whose j-th row is √ 1 (1, . . . , 1, −j, 0, . . . , 0) (1 ≤ j ≤ d − 1, with j
j(j+1)
leading ones), and put DU := 2d − 2. Set Fi,all := {(i, q, r) : q ∈ J∗, 0 ≤ r < q, fi(r) ≡ 0 (mod q)} (i ∈ {1, 2}), Fall := F1,all ⊔ F2,all, Fmult := {(i, q, r) ∈ Fall : fi′(r) ≡ 0 (mod q)}, Fshared := {(i, q, r) ∈ Fall : f1(r) ≡ f2(r) ≡ 0 (mod q)}, and Fclean := Fall \ (Fmult ∪ Fshared) (with
a fixed ordering). Set

S1ra2w := {︁a ∈ A∗ : f1(a)f2(a) ≠ 0 and |f1(a)|, |f2(a)| are squarefree J∗-smooth}︁,

S12(D) := {a ∈ S1ra2w : ∀(i, q, r) ∈ D, a ̸≡ r (mod q)} for D ⊆ Fall, and S1c2lean := S12(Fmult ∪

Fshared) = {a1 < · · · < aM } (M := |S1c2lean| ≥ 0). Define V ∈ {0, 1}Fclean×M by Vq,k := 1ak≡r (mod q)

for

q = (i, q, r) ∈ Fclean,

Vaug

:=

(︁1M T )︁
V

∈

{0,

1}Drow×M

(Drow

:= 1 + |Fclean|),

and

Λval

:= {c ∈ ZM

:

Vaugc = 0}.

Assume now that for each i ∈ {1, 2}, putting Ki := Kfi and θi := θfi, the polynomial fi has d

distinct real roots θi,1 < · · · < θi,d inducing embeddings σi,s : Ki ↪→ R via σi,s(θi) = θi,s (1 ≤ s ≤ d).

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

33

Define Li(γ) := (︁ln |σi,s(γ)|)︁ds=1 ∈ Rd for γ ∈ Ki∗, set

ΛU

:=

{︃(︃H L1 (γ1 ))︃ H L2 (γ2 )

:

(γ1,

γ2)

∈

OK∗ 1

×

}︃ OK∗ 2

⊂

RDU ,

and for a ∈ Z with f1(a)f2(a) ≠ 0, set ℓtirue(a/A) := (︁ln |a/A − θi,s/A|)︁ds=1 ∈ Rd, u(a) :=

(︁H ℓt1rue (a/A))︁
H ℓ2true (a/A)

∈

RDU

,

and

Uarch

:= (︁u(a1), . . . , u(aM ))︁

∈ RDU ×M .

Then:

(1) ΛU is a full-rank lattice in RDU of covolume det(ΛU ) > (9d)−d, and for each i ∈ {1, 2}, every

γ

∈

O∗
Ki

satisfying

H Li (γ )

=

0

belongs

to

{±1}.

(2) Suppose ℓ ∈ J∗ satisfies f1(X) ≡ cd ∏︁dj=1(X −rj) (mod ℓ) for distinct r1, . . . , rd ∈ {0, . . . , ℓ−1}

with lj := (1, ℓ, rj) ∈ Fclean for all 1 ≤ j ≤ d, and let bℓaug ∈ {0, 1}Drow equal 1 on the

rows indexed by l1, . . . , ld and 0 on all other rows (including the top row). If c(0) ∈ ZM ,

E0 ∈ Z≥1, and c(1), . . . , c(DU ) ∈ Λval satisfy Vaugc(0) = −E0baℓug and det MU ̸= 0 for MU :=

(︁Uarchc(1), . . . , Uarchc(DU ))︁ ∈ RDU ×DU , then u(0) := Uarchc(0) and every column of MU lie in

ΛU , the ratio E1 := | det MU |/ det(ΛU ) lies in Z≥1, the vector x := −MU−1u(0) lies in QDU with

each reduced denominator qνcf (xν = pνcf /qνcf , pνcf ∈ Z, qνcf ∈ Z≥1, gcd(pcνf , qνcf ) = 1) dividing E1,

and Qlcm := lcm1≤ν≤DU qνcf satisfies ℓ2E0Qlcm ≡ 1 (mod N ).

(3) Under the hypothesis on ℓ in (2), suppose F ∗ ⊆ Fclean (with a fixed ordering) contains {l1, . . . , ld},

put S1∗2 := S12(Fall \F ∗) ⊆ S1c2lean, let αs ∈ (0, 1) and positive reals weq(a) > 0 (a ∈ S1∗2) be given,

and

define

rtrue(a)

∈

R1+|F ∗|+DU

as

the

column

vector

stacking

1,

(︁qαs/21a≡r

(mod

)︁
q) q=(i,q,r)∈F

∗

,

and

u(a).

If

Ht∗rue

:=

∑︁
a∈S1∗2

weq (a)rtrue (a)rtrue (a)T

is

strictly

positive

definite,

then

bℓaug

∈

imQ(Vaug) and spanR Uarch(Λval) = RDU .

Proof. The rows of H are pairwise orthogonal unit vectors orthogonal to 1d ∈ Rd, so HHT = Id−1,

H 1d

=

0,

ker(H )

=

spanR(1d),

and

HT H

=

Id

−

1 d

1d1dT

.

(1)

For

each

i

∈

{1, 2},

Ki

is

totally

real

of

degree

d,

so

by

Dirichlet’s

unit

theorem

Li

(O∗
Ki

)

is a rank-(d − 1) lattice in Wd := {y ∈ Rd : 1Td y = 0}. Since H restricts to a linear isometry

Wd

→

Rd−1,

Λi

:=

H

Li

(O∗
Ki

)

is

a

full-rank

lattice

in

Rd−1,

and

ΛU

=

Λ1

⊕ Λ2

is

a

full-rank

lattice

in RDU with det(ΛU ) = det(Λ1) det(Λ2).

If

γ

∈

O∗ ,
Ki

then

|NKi/Q(γ)|

=

1,

so

Li(γ)

∈

Wd;

if

HLi(γ) = 0, then Li(γ) = 0, hence σi,s(γ) ∈ {±1} for all s and γ ∈ {±1}.

If γ

∈ O∗ \ {±1},
Ki

then

γ2

−

1

∈

OKi

\

{0},

so

1

≤

|NKi/Q(γ2

−

1)|

=

∏︁d
s=1

|σi,s(γ

)2

−

1|,

forcing

maxs σi,s(γ)2

≥

2

and

∥Li(γ)∥∞

≥

1 2

ln

2

>

1 3

(as

e2

<

8

=⇒

the

open

cube

(︁−

√1 3 d−1

,

√1 )︁d−1 3 d−1 √

Proposition 2.1(1), det(Λi) ≥ (3 d

of volume − 1)−(d−1),

e2/3 < 2). √

Thus ∥HLi(γ)∥2 = ∥Li(γ)∥2

2d−1(3 d − 1)−(d−1) intersects Λi only in

so det(ΛU ) ≥ (︁9(d − 1))︁−(d−1) > (9d)−d.

>

1 3

{0}.

,

so By

(2) Since E0bℓaug ≠ 0, we have M ≥ 1. Apply Lemma 7.3(1)–(3) to each fi, noting Ffi(ak, 1) = fi(ak) and gcd(ak, 1) = 1, and writing wp(ak, 1) := vp(ak − θi) − min(0, vp(θi)) for maximal ideals p of OKi. For each (i, q, r) ∈ Fclean, we have q ∤ cd, fi(r) ≡ 0 (mod q), and fi′(r) ̸≡ 0 (mod q), yielding
a maximal ideal qi,q,r := qOKi + (cdθi − cdr)OKi above q with e(qi,q,r/q) = f (qi,q,r/q) = 1; for fixed (i, q), these ideals are pairwise distinct over r (since cd(r − r′) ∈ qi,q,r ∩ Z = qZ and q ∤ cd force
r = r′). For every ak ∈ S1c2lean and every prime q: if q ∈/ J∗, then q ∤ fi(ak), so wp(ak, 1) = 0 for all

p | q; if q ∈ J∗, then vq(fi(ak)) ∈ {0, 1}, and when vq(fi(ak)) = 1 the residue r := ak mod q satisfies

(i, q, r) ∈ Fclean (as ak avoids Fmult ∪ Fshared), whence wqi,q,r (ak, 1) = 1 and wp(ak, 1) = 0 for all

other p | q (while when vq(fi(ak)) = 0, wp(ak, 1) = 0 for all p | q). Thus wqi,q,r (ak, 1) = V(i,q,r),k for

all (i, q, r) ∈ Fclean, and wp(ak, 1) = 0 for all other maximal ideals p of OKi. For q = ℓ and i = 1,

since

∑︁
p|ℓ

e(p/ℓ)f

(p/ℓ)

=

d,

the

d

distinct

ideals

q1,ℓ,r1 , . . . , q1,ℓ,rd

exhaust

the

maximal

ideals

of

OK1

above

ℓ,

so

ℓOK1

=

∏︁d
j=1

q1,ℓ,rj

.

34

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

Now let c = (c1, . . . , cM )T ∈ ZM and E ∈ Z satisfy Vaugc = −Ebaℓug, and set γ1(c, E) :=

ℓE

∏︁M
k=1

(ak

min(0, vp(θi

− ))

θ1)ck ∈ K1∗ and γ2 cancel, and because

b(cℓa)ug:=equ∏a︁lM ks=11

(ak on

− l1,

θ2)ck . . . , ld

∈ K2∗. and 0

Since

∑︁M
k=1

elsewhere, we

ck get

= 0, vp(γ1

the offsets (c, E)) = 0

and

vp′ (γ2(c))

=

0

for

all

maximal

ideals

p

⊂

OK1

and

p′

⊂

OK2 .

Hence

γ1(c, E)

∈

O∗
K1

and

γ2(c)

∈

O∗ .
K2

Since

H 1d

=

0

annihilates

(E ln ℓ)1d

and

(ln A)1d,

we

have

Uarchc

=

(︁H L1 (γ1 (c,E )))︁
H L2 (γ2 (c))

∈

ΛU .

Applying this to (c(0), E0) and (c(ν), 0) (1 ≤ ν ≤ DU ) shows u(0) ∈ ΛU and MU ZDU ⊆ ΛU of

index E1 = | det MU |/ det(ΛU ) ∈ Z≥1. Hence E1u(0) ∈ MU ZDU , so E1x = −MU−1(E1u(0)) ∈ ZDU ,

proving x ∈ QDU and qνcf | E1 for all 1 ≤ ν ≤ DU . Putting c := Qlcmc(0) + ∑︁Dν=U1(Qlcmxν )c(ν) ∈ ZM and E := E0Qlcm ∈ Z≥1, we have Vaugc = −Ebℓaug and Uarchc = Qlcm(u(0) + MU x) = 0, so γ1(c, E) ∈ {±1} and γ2(c) ∈ {±1} by (1). Finally, since gcd(cd, N ) = 1 and c−d 1fi(X) ∈ Z[cd−1][X]

is monic with fi(m) ≡ 0 (mod N ), evaluation θi ↦→ m mod N defines a ring homomorphism

Z[c−d 1][θi] ∼= Z[c−d 1][X]/(cd−1fi(X)) → Z/N Z sending each ak − θi to (ak − m) mod N ∈ (Z/N Z)∗;

localizing Z[cd−1][θi] ⊂ Ki at the multiplicative subset generated by {ak − θi : 1 ≤ k ≤ M } extends

it to a ring homomorphism ψloc,i whose domain contains γ1(c, E) (as E ≥ 1) and γ2(c). Thus

ℓE

∏︁M
k=1

(ak

−

m)ck

≡

ψloc,1(γ1(c, E))

∈

{±1}

(mod

N)

and

∏︁M
k=1

(ak

−

m)ck

≡

ψloc,2(γ2(c))

∈

{±1}

(mod N ); dividing and squaring in (Z/N Z)∗ yields ℓ2E0Qlcm ≡ 1 (mod N ).

(3) Since Fmult ∪ Fshared ⊆ Fall \ F ∗, we have S1∗2 ⊆ S1c2lean. Because Ht∗rue is strictly positive

definite and weq(a) > 0, the vectors rtrue(a) (a ∈ S1∗2) span R1+|F∗|+DU , and multiplying each

q-coordinate (q = for all q ∈ Fclean \

(i, q, r) ∈ F ∗. Since

F∗) baℓ ug

by is

q−αs/2 preserves supported on {l1,

this ...,

span. Every ak ∈ S1∗2 satisfies Vq,k = 0 ld} ⊆ F ∗, extending linear combinations

SovinecreSV1∗a2ugbyanzderboaℓsugonhaSve1c2leiannte\gSer1∗2ensthroiewss,

bbℓaoutgh∈bimℓaugQ

∈ imR(Vaug) and RDU (Vaug) and kerR(Vaug) =

= Uarch(kerR(Vaug)). spanR(Λval), whence

spanR Uarch(Λval) = RDU .

□

7.4. Certified Deterministic Order-Extraction Algorithm TryPair.

Lemma 7.5 (Deterministic Order Extractor TryPair). Let N ≥ 9, m ≥ 2, d ≥ 9, cd ≥ 1, A ≥ 2,

B ≥ 4, K1 ≥ 16, and L0 ≥ 10 be integers with N ≤ 2dL0, gcd(cd, N ) = 1, and m, A, B, K1 ≤ 2L0,

let J∗ be a finite set of rational primes ≤ B not dividing cdN (passed as a duplicate-free list), let ℓ ∈ J∗, let A∗ ⊆ Z ∩ [1, A] (passed as a duplicate-free list) satisfy gcd(a − m, N ) = 1 for all a ∈ A∗,

and let f1, f2 ∈ Z[X] be Q-irreducible degree-d polynomials with common leading coefficient cd and cont(f1) = cont(f2) = 1 satisfying f1(m) ≡ f2(m) ≡ 0 (mod N ) and ∥f1∥∞, ∥f2∥∞ ≤ 2L0. Define

H ∈ R(d−1)×d, DU := 2d − 2, Fall, Fmult, Fshared, Fclean, S1c2lean, Drow := 1 + |Fclean|, Vaug, and Λval

as in the first paragraph of Lemma 7.4 (none of which depend on real roots of f1, f2), and let

bℓaug ∈ {0, 1}Drow equal 1 on all rows (1, ℓ, r) ∈ Fclean (0 ≤ r < ℓ) and 0 on all other rows (including

the top row).

Set ρ∗i,s :=

2s−2+i 4d

(1

≤

s

≤

d,

i

∈

{1, 2}),

ert

:=

⌈︁

19 20

⌊log2

K1⌋⌉︁

with

2−ert

<

1 8d

,

t±i,s := ρi∗,s ± 2−ert , and Pbit := 64d3DrowL0. Given (N, m, d, cd, A, B, K1, L0, J∗, ℓ, A∗, f1, f2), there

is a deterministic algorithm TryPair halting in

poly(︁A, B, d, Drow, Pbit)︁

bit operations that outputs either ⊥ or a verified even integer Eℓ ≥ 2 satisfying log2 Eℓ ≤ Pbit and ℓEℓ ≡ 1 (mod N ). Moreover, TryPair never outputs ⊥ whenever all of the following hold:

(1)

f1 (X )

≡

cd

∏︁d
j=1

(X

− rj)

(mod

ℓ)

for

distinct

r1, . . . , rd

∈

{0, . . . , ℓ − 1}

with

lj

:=

(1, ℓ, rj)

∈

Fclean for all 1 ≤ j ≤ d (so baℓug coincides with bℓaug of Lemma 7.4(2));

(2) for every i ∈ {1, 2} and 1 ≤ s ≤ d, fi(At−i,s) and fi(Ati+,s) have strictly opposite signs (so each

fi has d distinct real roots θi,1 < · · · < θi,d with θi,s/A ∈ (t−i,s, ti+,s), defining ΛU , u(a), and Uarch

as in the second paragraph of Lemma 7.4);

(3) for every a ∈ S1c2lean, 1 + ω(|f1(a)|) + ω(|f2(a)|) ≤ L0 and mini,s |a/A − θi,s/A| ≥ 2−L0;

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

35

(4) baℓug ∈ imQ(Vaug) and spanR Uarch(Λval) = RDU .

Proof. Recall first the exact bordered-adjugate update: if Bk ∈ Zk×k (k ≥ 1) has ∆k := det Bk ̸= 0

and

adjugate

Ck

:=

adj(Bk)

=

∆k Bk−1

∈

Zk×k ,

and

Bk+1

=

(︁ Bk
rT

u α

)︁

∈

Z(k+1)×(k+1),

put

w

:=

Ck u

and zT := rT Ck. By Schur complements, ∆k+1 := det Bk+1 = ∆kα − rT w; when ∆k+1 ̸= 0, direct

block multiplication verifies Bk+1Ck+1 = ∆k+1Ik+1 for

Ck+1

=

(︄∆k−1(∆k+1Ck + wzT ) −zT

)︄

−w ∆k

= adj(Bk+1) ∈ Z(k+1)×(k+1),

so ∆k divides every entry of ∆k+1Ck + wzT exactly. We specify TryPair in five deterministic steps, halting with ⊥ whenever any verified test fails.

Step 1 (Factor base and sparse relation collection). Sanitize and deduplicate J∗ by trial division (O(B2(log B)2) bit operations, as |J∗| ≤ B). For each q ∈ J∗ and i ∈ {1, 2}, reduce the coefficients

of fi Fall,

Famnudltf, iF′ mshaordedu,lFo cqleaann, danedvabluℓauagteinfiO(r()B,

fi′(r) mod q for all 0 2dL02) bit operations.

≤r< Verify

q by that

Horner’s rule, forming baℓug has exactly d ones

(since ℓ ∈ J∗ implies ℓ ∤ cd and deg(f1 mod ℓ) = d, this holds if and only if f1 splits modulo ℓ into

d distinct roots r1 < · · · < rd in {0, . . . , ℓ − 1} with lj = (1, ℓ, rj) ∈ Fclean for all 1 ≤ j ≤ d, so

condition (1) holds and Drow = 1 + |Fclean| ≥ d + 1 ≥ 10), set Pbit := 64d3DrowL0, and compute

ert

=

⌈︁

19 20

⌊log2

K1

⌋⌉︁

≤

L0

<

Pbit

in

O(L0)

bit

operations.

Sort

and

deduplicate

A∗

into

increasing

order (O(A2L0) bit operations, as |A∗| ≤ A); for each a ∈ A∗, evaluate f1(a), f2(a) ∈ Z (since

|fi(a)| ≤ (d + 1)∥fi∥∞Ad ≤ (d + 1)2(d+1)L0, we have log2 |fi(a)| ≤ (d + 1)L0 + log2(d + 1) < 2dL0),

trial-divide |f1(a)| and |f2(a)| across q ∈ J∗ to check that both are nonzero and squarefree J∗-smooth,

check 1+ω(|f1(a)|)+ω(|f2(a)|) ≤ L0, and check that a ≢ r (mod q) for every (i, q, r) ∈ Fmult∪Fshared

(O(ABd2L20) bit operations total). Let S˜︁12 := {a˜1 < · · · < a˜Mret} ⊆ S1c2lean (Mret ≤ A) be the retained

list and V˜︁aug which has at

∈ {0, 1}Drow×Mret be the correspo√nding column submatrix most L0 ones (Euclidean norm ≤ L0); under condition (3),

of Vaug, each column of S˜︁12 = S1c2lean (Mret = M )

and V˜︁aug = Vaug.

Step 2 (Exact pivot basis, inhomogeneous solve, and nullspace basis). Scan columns j = 1, . . . , Mret

of V˜︁aug maintaining pivot row and column lists Ik, Jk of size k with Bk := V˜︁aug[Ik, Jk], ∆k = det Bk ̸= 0, and Ck = adj(Bk). For column vj (k ≥ 1), compute w := Ckvj[Ik] and test whether some row

i ∈/ Ik satisfies ∆kV˜︁aug[i, j] − V˜︁aug[i, Jk]w ≠ 0; if so, append (i, j) and update (∆k+1, Ck+1) via
bordered adjugate (initializing on the first nonzero entry at k = 0). By Hadamard’s inequality,
every r × r minor of V˜︁aug (1 ≤ r ≤ Drow) has modulus ≤ L0r/2 ≤ L0Drow/2, so |∆k|, ∥Ck∥∞ ≤ LD0 row/2.
Since rank updates occur ρ := rank(V˜︁aug) ≤ Drow times on integers of bit-length O(DrowL0), the scan uses poly(A, Drow, Pbit) bit operations. Putting Jρc := {1, . . . , Mret} \ Jρ, check ρ ≥ 1 and |Jρc| ≥ DU . Set E0 := |∆ρ| ≥ 1, define c(0) ∈ ZMret by cJ(0ρ) := − sgn(∆ρ)Cρbℓaug[Iρ], cJ(0ρc) := 0, and verify V˜︁augc(0) = −E0bℓaug. For each j ∈ Jρc, define n(j) ∈ ZMret by nJ(jρ) := −CρV˜︁aug[Iρ, j], n(jj) := ∆ρ, and n(rj) := 0 for all r ∈ Jρc \ {j}; since rows Iρ span the row space of V˜︁aug, {n(j) : j ∈ Jρc}
is a Q-basis of kerQ(V˜︁aug). Each c(0) and n(j) has ≤ ρ + 1 ≤ Drow + 1 nonzero entries and ℓ1norm ≤ Cmax := d(Drow + 1)L0Drow/2+1 (computed in poly(A, Drow, Pbit) bit operations), and under conditions (1), (3), and (4) all Step 2 checks pass (with V˜︁aug = Vaug and n(j) ∈ Λval).

Step 3 (Certified root bisection and Archimedean vectors). Put P2 := 2Pbit and Qpr := P2 + 16.

Since

2−ert

<

1 8d

and

d

≥

9,

for

each

i

∈

{1, 2}

the

intervals

Ji,s

:=

[t−i,s, ti+,s]

(1

≤

s

≤

d)

are

pairwise

disjoint

subintervals

of

(0,

5 8

).

Writing

t

=

ppt/(4d · 2ert+r)

(ppt

∈

Z,

0

≤

r

≤

P2),

we

have

the

exact

integer (4d)d2d(ert+r)fi(At) = Ffi (︁Appt, 4d · 2ert+r)︁ ∈ Z of bit-length O(dPbit). Put pi±,s := (2s − 2 +

i)2ert ± 4d ∈ Z (so ti±,s = pi±,s/(4d · 2ert )), verify at r = 0 that Ffi (Api−,s, 4d · 2ert ) · Ffi (Api+,s, 4d · 2ert ) < 0

36

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

for all i, s (aborting with ⊥ if this fails; passing certifies d distinct real roots θi,1 < · · · < θi,d of

fi with θi,s/A ∈ Ji,s, so Lemma 7.4 applies and U˜︁arch := (u(a˜1), . . . , u(a˜Mret )) ∈ RDU ×Mret is
well-defined), and perform P2 exact rational bisection steps on each Ji,s (testing the sign of the
integer (4d)d2d(ert+r)fi(At) at each midpoint t ∈ Ji,s ∩ (4d)−12−ert−rZ, halting early with tˆ︁i,s := t if fi(At) = 0, and otherwise taking the final bracket midpoint in Ji,s ∩ (4d)−12−ert−P2−1Z) to obtain tˆ︁i,s = pi,s/qi,s (qi,s ≥ 1) satisfying |tˆ︁i,s − θi,s/A| ≤ 2−ert−P2 < 2−P2 , in O(d4Pb3it) bit operations total.
Precompute hˆ︁j := ApproxSqrt(1, j(j + 1), Qpr) ∈ 2−QprZ for 1 ≤ j ≤ d − 1 (|hˆ︁j − (j(j + 1))−1/2| < 2−Qpr) via Lemma 2.2(3) in O(dPb3it) bit operations. For each 1 ≤ k ≤ Mret, i ∈ {1, 2}, and 1 ≤ s ≤ d, form the exact rational δ := |a˜k/A − tˆ︁i,s| = u/v (u := |a˜kqi,s − Api,s|, v := Aqi,s), verify δ ≥ 2−L0−1

(2L0+1u ≥ v), and compute ℓˆ︁i,s(a˜k) := ApproxLog(u, v, Qpr) ∈ 2−QprZ via Lemma 2.2(1) (O(AdPb3it) bit operations total). Under condition (3), δ ≥ 2−L0 − 2−P2 > 2−L0−1, | ln |a˜k/A − θi,s/A|| ≤ L0 ln 2,

and | ln δ − ln |a˜k/A − θi,s/A|| ≤ 2L0+1−P2 , giving ⃓⃓ℓˆ︁i,s(a˜k) − ln |a˜k/A − θi,s/A|⃓⃓ < 2−Qpr + 2L0+1−P2 <

2−1.9Pbit and |ℓˆ︁i,s(a˜k)| < L0. Put Pmid := ⌊3Pbit/2⌋; form uˆ︁(a˜k) ∈ 2−Pmid ZDU by setting its (i, j)-

entry

(i

∈

{1, 2},

1

≤

j

≤

d − 1)

to

2−Pmid ⌊︁2Pmid

hˆ︁j

(︁∑︁j
s=1

ℓˆ︁i,s (a˜k )

−

j ℓˆ︁i,j +1 (a˜k ))︁

+

1 2

⌋︁,

and

form

uˆ︁(0), mˆ︂j

∈ 2−Pbit ZDU

(j

∈

Jρc)

by

rounding

each

entry

of

∑︁Mret
k=1

c(k0) uˆ︁ (a˜k )

and

∑︁Mret
k=1

n(kj ) uˆ︁ (a˜k )

to

the nearest multiple of 2−Pbit

via

⌊z

·

2Pbit

+

1 2

⌋

·

2−Pbit

(in poly(A, d, Pbit) bit operations).

Put

u(0) := U˜︁archc(0), mj := U˜︁archn(j), an√d Bvec := 2DrowL0 . Since d < Drow, Drow, L0 ≥ 10, and

log2 L0 < 0.35L0 for L0 ≥ 10, we have

2d L0Cmax

<

1 2

Bvec;

under

(2)–(3),

U˜︁arch

=

Uarch,

∥uˆ︁(a˜k) −

u(a˜k)∥2 < 2−1.4Pbit , ∥uˆ︁(0) − u(0)∥2 < 2−0.99Pbit , ∥mˆ︂j − mj ∥2 < 2−0.99Pbit , and u(0), uˆ︁(0), mj , mˆ︂j all

have Euclidean norm at most Bvec.

Step 4 (Greedy full-rank sublattice selection). Set τˆ︁Gram := 2−5dDrowL0. For k = 1, . . . , DU , scan j ∈ Jρc\{j1, . . . , jk−1} to select jk maximizing gˆ︁k,j := det(Mˆ︂kT,jMˆ︂k,j) where Mˆ︂k,j := (mˆ︂j1 , . . . , mˆ︂jk−1 , mˆ︂j),

verify gˆ︁k,jk ≥ τˆ︁Gram, and maintain the k × k integer Gram matrix Gk := (2Pbit Mˆ︂k,jk )T (2Pbit Mˆ︂k,jk ), its determinant ∆G,k := det Gk = 22kPbitgˆ︁k,jk > 0, and its adjugate CG,k := adj(Gk) via bordered adjugate in poly(A, d, Pbit) bit operations total. Put Mk,j := (mj1, . . . , mjk−1, mj) and gk,j :=
det(MkT,jMk,j). Under (1)–(4), every entry of Mˆ︂kT,jMˆ︂k,j − MkT,jMk,j has modulus ≤ 2Bvec2−0.99Pbit and every entry of both matrices has modulus ≤ Bv2ec, so expanding the determinant yields

|gˆ︁k,j − gk,j |

≤

k! k Bv2ekc−2 · 2Bvec2−0.99Pbit

≤

2(2d)2d2(4d−3)DrowL0−0.99·64d3DrowL0

<

1 2

τˆ︁Gram.

Inductively

gk−1,jk−1

>

1 2

τˆ︁Gram

>

0,

so

mj1 , . . . , mjk−1

are

linearly independent;

since

{mj

:

j ∈ Jρc} spans RDU by (4), some jk′ ∈ Jρc \ {j1, . . . , jk−1} and rk+1, . . . , rDU ∈ Jρc make

M ′ := (mj1, . . . , mjk−1, mjk′ , mrk+1, . . . , mrDU ) invertible. By Lemma 7.4(1)–(2) and Hadamard’s

inequality,

(9d)−2d

<

(det M ′)2

≤

gk,jk′

∏︁DU
s=k+1

∥mrs ∥22

≤

gk,jk′ Bv2e(cDU −k),

whence gk,jk′

>

(9d)−2d2−(4d−6)DrowL0 > 2τˆ︁Gram (as k ≥ 1 =⇒ 2(DU − k) ≤ 4d − 6, and 2 log2(9d) + 1 <

10d ≤ DrowL0 for d ≥ 9) and gˆ︁k,jk ≥ gˆ︁k,jk′ > τˆ︁Gram. Thus Step 4 produces Mˆ︂U := Mˆ︂DU ,jDU and

MU

:= MDU ,jDU

with

| det Mˆ︂U |

≥

τˆ︁G1/r2am,

| det MU |

>

(

1 2

τˆ︁Gram)1/2,

and E1 := | det MU |/ det(ΛU ) <

(9d)dBv2edc−2 < Eˆ︁1,max := 23dDrowL0 .

Step 5 (Exact rational solve, continued-fraction rounding, and verification). Putting Aint :=

2Pbit Mˆ︂U ∈ ZDU ×DU , the final Step 4 Gram matrix GDU = AiTntAint has ∆G := ∆G,DU =

(det Aint)2 > 0 and adjugate CG,DU = ∆GGD−1U , so Ai−n1t = G−D1U ATint = ∆−G1CG,DU AiTnt; com-

pute

xˆ︁

:=

−∆−G1

CG,DU

ATint

(2Pbit

u(0) ˆ︁

)

=

−Mˆ︂U−1

u(0) ˆ︁

∈

QDU

directly

in

O(d4Pb2it)

bit

operations

(with numerators and denominator ∆G of bit-length O(dPbit)). For each 1 ≤ ν ≤ DU , run

Lemma 7.2(3) on (∆Gxˆ︁ν, ∆G, Eˆ︁1,max) to recover the first convergent denominator qˆ︁ν := kr satisfying

1

≤

kr

≤

Eˆ︁1,max

and

|xˆ︁ν −hr/kr|

<

1
2Eˆ︁12,max

(O(d4Pb3it)

bit

operations

total

across

all

DU

coordinates).

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

37

Set Eℓ := 2E0 lcm1≤ν≤DU qˆ︁ν ∈ 2Z≥1 (aborting with ⊥ if the running least common multiple exceeds

2Pbit), verify Eℓ ≤ 2Pbit and ℓEℓ ≡ 1 (mod N ) via repeated squaring (O(Pb3it) bit operations, as

N ≤ 2dL0 < 2Pbit ), and output Eℓ.

Whenever TryPair outputs Eℓ ̸= ⊥, Eℓ ≥ 2 is even, log2 Eℓ ≤ Pbit, and ℓEℓ ≡ 1 (mod N ) by

explicit verification. Under (1)–(4), let x := −MU−1u(0) ∈ QDU have reduced entries xν = pcνf /qνcf

(1 ≤ ∥x∥2

≤qνcf√≤DUE|1de<t MEˆU︁1,|m−a1xB)vDeaUcs

≤in√L2edm2m29 daDr7ow.4L(02)a.ndBy

Cramer’s

rule

and

Hadamard’s

inequality,

∥xˆ︁ − x∥∞

≤

| det Mˆ︂U |−1BvDeUc −1(︁∥uˆ︁(0) − u(0)∥2 + ∥Mˆ︂U − MU ∥F∥x∥2)︁

<

2−50d3DrowL0

<

1 .
2Eˆ︁12,max

Hence

|xˆ︁ν − pνcf /qνcf |

<

1
2Eˆ︁12,max

≤

1 2(qνcf

)2

,

so

by

Lemma

7.2(3)

pcνf /qνcf

appears

as

a

convergent

of

xˆ︁ν satisfying both conditions; moreover, any convergent hr/kr satisfying both conditions obeys

|hr/kr − pνcf /qνcf | < Eˆ︁1−,m2 ax ≤ (krqνcf )−1, forcing qˆ︁ν = qνcf . Thus Qlcm := lcm1≤ν≤DU qνcf divides

E1 < Eˆ︁1,max, Eℓ = 2E0Qlcm ≤ 2LD0 row/2Eˆ︁1,max < 2Pbit , and ℓEℓ ≡ 1 (mod N ) by Lemma 7.4(2), so

TryPair succeeds.

□

8. Preconditioned Base-m Polynomial Pairs, Parameter Schedule, and Gevrey Mellin Cutoff
8.1. Deterministic Construction of Preconditioned Base-m Polynomial Pairs.

Lemma 8.1 (Preconditioned Totally-Real-Targeted Base-m Pair Construction). Let d ≥ 4, z0 ≥ 3,

N

≥

9,

m

≥

4d,

A

≥

1,

and

cd

≥

1

be

integers,

set

P0

:=

∏︁
p≤z0

prime p

and

Podd

:=

P0/2,

and

let

ℓ be a rational prime such that (m − 1)d < N < md, 4dA ≤ m, Podd | cd with supp(cd) ⊆ [3, z0],

ℓ > max(z0, d), gcd(N, P0ℓ) = 1, and 4P0ℓ ≤ cd.

Put ρi∗,s :=

2s−2+i 4d

(1 ≤ s ≤ d,

i ∈ {1, 2}) and

Pi∗(t)

:=

∏︁ds=1(t − ρ∗i,s)

=

∑︁d
j=0

p∗i,j

tj

∈

Q[t]

(p∗i,d

=

1),

and

let

r1

<

···

<

rd

be

the

d

smal lest

elements of {0, . . . , ℓ − 1} \ {m mod ℓ}. There exists a deterministic algorithm running in

poly(︂2d,

ℓ,

z0,

ln cd,

)︂ d ln(mA)

bit

operations

that

outputs

polynomials

fi(0) (X )

=

cd X d

+

∑︁d−1
j=0

ci(,0j) X j

∈

Z[X ]

(i

∈

{1,

2})

such

that:

(1) |c(i,0j) − cdAd−jpi∗,j| < P0ℓm for all i ∈ {1, 2} and 0 ≤ j ≤ d − 1;

(2) k0 := f1(0)(m)/N and k0′ := f2(0)(m)/N are integers satisfying 1 ≤ k0, k0′ < 2cd and gcd(k0k0′ , P0ℓ) = 1 (so ℓ ∤ k0k0′ P0N );
(3) for every pair of polynomials g1, g2 ∈ Z[X] of degree at most d − 2 (allowing gi = 0), setting fi(X) := fi(0)(X) + P0ℓ(X − m)gi(X) (i ∈ {1, 2}), each fi has degree d with leading coefficient cd, cont(fi) = 1, fi mod 2 monic irreducible of degree d in F2[X] (hence fi is Q-irreducible), fi(m) = fi(0)(m) ≡ 0 (mod N ), and fi(a) ≡ 1 (mod P0) for all a ∈ Z;
(4) for every (f1, f2) as in (3), f1(X) ≡ cd ∏︁jd=1(X − rj) (mod ℓ) with f1′ (rj) ̸≡ 0 (mod ℓ) (1 ≤ j ≤ d), while f2(a) ̸≡ 0 (mod ℓ) for all a ∈ Z; and for every prime q ∤ k0k0′ P0N , we have q ∤ cdN and r ≢ m (mod q) whenever r ∈ Z satisfies f1(r) ≡ 0 (mod q) or f2(r) ≡ 0 (mod q).

Proof. Since z0 ≥ 3, 6 | P0, so Podd is odd; since Podd | cd, supp(cd) ⊆ [3, z0], and ℓ > max(z0, d),

the moduli 2, Podd, ℓ are pairwise coprime with product P0ℓ, gcd(cd, 2ℓ) = 1, and |{0, . . . , ℓ − 1} \

{m mod ℓ}| = ℓ − 1 ≥ d so r1 < · · · < rd are well-defined.

Compute P0 by trial division on primes ≤ z0 and sequential multiplication (O(z03) bit operations).

Find

the

lexicographically

first

monic

irreducible

polynomial

h2 (X )

=

Xd

+

∑︁d−1
j=0

βj Xj

∈

F2 [X ]

(βj ∈ {0, 1}) by testing monic degree-d polynomials in F2[X] via repeated squaring X2k mod h in

F2[X] for gcd(h, (X2k mod h) − X) = 1 (1 ≤ k ≤ ⌊d/2⌋), which characterizes irreducibility over F2

38

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

and halts within 2d candidates (since a generator of F2∗d has a degree-d minimal polynomial over F2) in O(2dd4) bit operations. Expand h1,ℓ(X) := cd ∏︁jd=1(X − rj) mod ℓ ∈ Fℓ[X] by sequential polynomial multiplication (O(d2(log ℓ)2 + (log(cdm))2) bit operations). Compute the values xd − x mod ℓ for
0 ≤ x < ℓ and scan s = 0, . . . , ℓ − 1 to find the least residue sℓ ∈ {0, . . . , ℓ − 1} absent from {xd − x mod ℓ : 0 ≤ x < ℓ} (nonempty since 0d − 0 ≡ 1d − 1 ≡ 0 (mod ℓ), in O(ℓ2(log ℓ)2) bit
operations); set h2,ℓ(X) := cd(Xd − X − sℓ) mod ℓ ∈ Fℓ[X], which satisfies h2,ℓ(a) ̸≡ 0 (mod ℓ) for all a ∈ Z. Expand (4d)dPi∗(t) ∈ Z[t] (i ∈ {1, 2}) in poly(d) bit operations. For each i ∈ {1, 2} and 0 ≤ j ≤ d − 1, compute by the Chinese remainder theorem the unique residue ai,j ∈ {0, . . . , P0ℓ − 1} with ai,j ≡ βj (mod 2), ai,j ≡ 1j=0 (mod Podd), and ai,j ≡ [Xj]hi,ℓ (mod ℓ), and set

cip,rje

:=

ai,j

+

P0ℓ

⌊︄ cdAd−j pi∗,j P0ℓ

−

ai,j

1 ⌋︄ +
2

∈

Z,

so

|cip,rje − cdAd−j p∗i,j |

≤

1 2

P0ℓ.

Put

fipre (X )

:=

cd X d

+

∑︁d−1
j=0

cpi,rjeX

j

,

compute

Ri

:=

(P0ℓ)−1

fipre(m)

mod

N

∈

{0, . . . , N

− 1}

(valid

as

gcd(N, P0ℓ)

=

1),

expand

Ri

=

∑︁d−1
j=0

ri,j

mj

in

base

m

with

0

≤

ri,j

≤

m−1

(valid

as

N

<

md),

and

output

fi(0) (X )

:=

fipre

(X

)

−

P0ℓ

∑︁d−1
j=0

ri,j

X

j

.

The

CRT, evaluation, inversion, and base-m steps take poly(︁d, z0, ln ℓ, ln cd, d ln(mA))︁ bit operations.

For

(1),

|c(i,0j) − cdAd−j pi∗,j | ≤

1 2

P0ℓ

+

P0ℓ(m

−

1)

<

P0ℓm.

For

(2),

fi(0)(m) =

fipre(m) − P0ℓRi

≡

0

(mod

N ), so k0, k0′

∈

Z.

Moreover,

cd

∑︁d
j=0

Ad−j

p∗i,j

mj

=

cdmd ∏︁sd=1(1−ρi∗,sA/m);

since 0 <

ρ∗i,s

≤

1 2

and

4dA

≤

m,

we

have

7 8

≤

1−

dA 2m

≤

∏︁sd=1(1 − ρi∗,sA/m)

<

1.

Using

m

≥ 4d ≥ 16

and

4P0ℓ ≤

cd,

we

have

⃓⃓∑︁jd=−01(cpi,rje

−

cdAd−j

pi∗,j

)mj

⃓ ⃓

≤

1 2

P0

ℓ

md−1 m−1

<

P0ℓmd−1

≤

1 64

cdmd

and

0

≤

P0ℓRi

<

P0ℓmd

≤

1 4

cdmd,

so

39 64

cdmd

<

fi(0)(m)

<

65 64

cdmd.

Since

N

>

(m−1)d

=

md(1−1/m)d

≥

md(1−d/m)

≥

3 4

md,

this

yields

1

≤

k0, k0′

<

65 48

cd

<

2cd.

For (3) and (4), since deg(︁(X − m)gi(X))︁ ≤ d − 1, each fi has degree d, leading coefficient cd,

fi(m) = fi(0)(m) ≡ 0 (mod N ), and fi(X) ≡ fipre(X) (mod P0ℓ). Modulo 2, since cd is odd and

2 | P0, fi(X) ≡ h2(X) (mod 2) is monic irreducible of degree d ≥ 4 over F2, so fi is Q-irreducible

(by Gauss’s lemma) and fi(a) ≡ h2(a) ≡ 1 (mod 2) for all a ∈ Z. Modulo Podd, since Podd | cd and

Podd | P0, we have fi(X) ≡ 1 (mod Podd), giving fi(a) ≡ 1 (mod P0) for all a ∈ Z and cont(fi) = 1.

Modulo ℓ, f1(X) ≡ h1,ℓ(X) ≡ cd ∏︁jd=1(X − rj) (mod ℓ) with f1′ (rj) ≢ 0 (mod ℓ) and f1(m) ̸≡ 0

(mod ℓ), while f2(a) ≡ h2,ℓ(a) ≢ 0 (mod ℓ) for all a ∈ Z. Since k0N = f1(0)(m) and k0′ N = f2(0)(m) are each ≡ 1 (mod P0) and ̸≡ 0 (mod ℓ), we get gcd(k0k0′ , P0ℓ) = 1, completing (2). Finally, any prime q ∤ k0k0′ P0N satisfies q ∤ cdN and q ∤ k0k0′ N 2 = f1(m)f2(m), so fi(r) ≡ 0 (mod q) implies

r ≢ m (mod q).

□

8.2. Computable Parameter Schedule, Pure Brun Sieve, and Root/Mean Stability. For

every

integer

N

≥

16,

set

kN

:=

⌊log2 N ⌋

≥

4,

zN

:=

1 − N/2kN +1

∈

(0,

1 2

],

J1

:=

kN

+ 25,

ℓ2−

:=

∑︁J1
j=1

1 j2j

∈ (κ − 2−J1, κ),

ℓ+2

:=

ℓ−2 + 2−J1

∈

(κ,

κ+

2−J1 ),

L˜︁

:=

(kN

+ 1)ℓ2+

−

∑︁25
j=1

zNj j

,

and L0

:= ⌈L˜︁⌉.

For coprime integers 1 ≤ a < b, define the integer root e(N ; a, b) := max{k ∈ Z≥1 : kb ≤ ⌊L˜︁a⌋}

(computable via binary search in poly(log N ) bit operations). Set:

d := z0 := e(N ; 3, 10) = L0.30 + O(1),

∏︂

P0 :=

p,

p≤z0 prime

m := min{x ∈ Z≥2 : xd ≥ N } = ⌈︁N 1/d⌉︁,

B := 2e(N ;9,25) = eκL0.36+O(1), K1 := 2e(N ;7,20) = eκL0.35+O(1), A := 2e(N ;11,25) = eκL0.44+O(1),

U := 2e(N;3,4) = eκL0.75+O(1),

w := 2−e(N ;31,100) = e−κL0.31+O(1),

S1 := U,

S0 := U A,

u¯1 := L02S1,

u¯0 := L20S0,

BU

:=

(︁[1, 2u¯0]

∩

)︁ Z

×

(︁[1, 2u¯1]

∩

Z)︁,

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

39

∆close := AK1−1/2,

Pgen

:=

{︁ℓ

prime

:

1 2

B

<

ℓ

≤

B}︁,

Kidx := B · 2⌈(kN +1)⌈log2(6L0)⌉/e(N ;9,25)⌉.

When d ≥ 10 (so 6 | P0), put Podd := P0/2, let klead ∈ Z≥1 be minimal such that 3kleadPoddAd ≥ 6K1BP0mu¯0, and define

cd := Podd · 3klead ,

Xsc := cdAd ∈ [︁6K1BP0mu¯0, 18K1BP0mu¯0)︁,

u := ln Xsc . ln B

When N is an odd composite non-perfect-power integer with P −(N ) > Kidx and d ≥ 10, we

have (m − 1)d < N < md and m = exp(︁(1 + o(1))L0.70)︁, hence ln Xsc = κL0.75 + (1 + o(1))L0.70,

d ln A = (κ + o(1))L0.74, ln cd = κL0.75 + O(L0.74), u = L0.39 + O(L0.34), ln P0 = (1 + o(1))L0.30

by Proposition 7.1(1), and Kidx = exp(︁(κ−1 + o(1))L0.64L2)︁. Throughout Sections 8.2–10 (except

the universal assertions at the start of Lemma 8.2), N denotes a sufficiently large odd composite

non-perfect-power integer satisfying P −(N ) > Kidx and gcd(a − m, N ) = 1 for all a ∈ [1, A] ∩ Z.

For

d

≥

10,

1 2

B

>

d + 1,

4dA

≤

m,

4P0B

≤

cd,

and

ℓ

∈

Pgen,

let

(f1(0), f2(0))

and

k0, k0′

be

the

output of Lemma 8.1, define the linearly perturbed polynomials

f1,u(X) := f1(0)(X) + P0ℓ(X − m)(u0 + u1X),

f2,v(X) := f2(0)(X) + P0ℓ(X − m)(v0 + v1X)

for u = (u0, u1), v = (v0, v1) ∈ Z2, and set the factor-base prime set

J∗ := {︁q prime : B0.5 < q ≤ B, q ∤ k0k0′ }︁.

Define

the

2d + 1

intervals

T0

:=

[

3 4

,

3 4

+ w],

Ts

:=

[ρ∗1,s

+ w,

ρ1∗,s

+ 2w],

and

Td+s

:=

[ρ2∗,s

+ w,

ρ2∗,s

+ 2w]

(1

≤

s

≤

d;

pairwise

disjoint

inside

(0, 0.8]

whenever

w

≤

1 16d

),

and

put

Sint

:=

{T0, . . . , T2d},

IS

:=

(AS ) ∩ Z

(S

∈

Sint),

A

:=

⨆︁
S∈Sint

IS

⊂

[1, 0.8A]∩Z,

and

A∗

:=

{a

∈

A

:

gcd(a − m,

k0k0′ )

=

1}.

Set

ψ0(h)

:=

h

∏︁
p|gcd(h,k0k0′ )

p−1 p

(h ∈ Z≥1)

and

EBr

:= exp(−0.10L0.06L2).

For

i∈

{1, 2},

a, a′

∈ A,

√︂ and ℓa ∈ Z, set µi(a) := Xsc|Pi∗(a/A)|, si(a) := sgn Pi∗(a/A) ∈ {±1}, S(a) := S02 + a2S12 ∈

[U A, 1.3U A],

S˜1(a)

:=

S0 S1 S(a)

∈

[0.7U, U ],

S1∗,i(a)

:=

P0ℓ|a − m|S(a),

S2∗,i(a, a′)

:=

P0ℓ|a′ − m||a′ −

a|S˜1(a), ℓ¯a := u¯0 + au¯1,

µiex(a) := si(a)(︁fi(0)(a) + P0ℓ(a − m)ℓ¯a)︁,

µicond(a′ | ℓa)

:=

µei x (a′ )

+

si(a′)P0ℓ(a′

−

m)

S02

+ aa′S12 S(a)2

(ℓa

−

ℓ¯a).

Lemma 8.2 (Parameters, Preconditioning, Brun Sieve, and Root/Mean Stability). For every

integer N ≥ 16, we have L˜︁ ∈ (L, L + 2−20), |e(N ; a, b) − La/b| < 1 for all coprime 1 ≤ a < b, and

Kidx

≥

B

exp(︁

L ln B

ln(6L))︁.

Moreover,

for

al l

sufficiently

large

N

and

every

ℓ∈

Pgen:

(1) (f1(0), f2(0)) is computed deterministically in poly(B) bit operations, and k0, k0′ satisfy 1 ≤ k0, k0′ < 2cd < eL0.76 and gcd(k0k0′ , P0ℓ) = 1, so ℓ ∈ J∗ and J∗ ∩ supp(cdN ) = ∅. For every (u, v) ∈ Z2 × Z2, writing (f1, f2) := (f1,u, f2,v), we have fi(m) = fi(0)(m) ≡ 0 (mod N ),

r ≢ m (mod q) for every (i, q, r) ∈ Fall, fi(a) ≡ 1 (mod P0) for all a ∈ Z, cont(fi) = 1, fi is

Q-irreducible, f1 ≡ h1,ℓ (mod ℓ), f2(a) ≢ 0 (mod ℓ) for all a ∈ Z, and lj := (1, ℓ, rj) ∈ Fclean

for all 1 ≤ j ≤ d.

(2)

We

have

∏︁
p|k0

k0′

(1

−

p−1)

≥

1 4

and |IS ∩ A∗| ≥

1 5

Aw

for

every

S

∈ Sint.

Uniformly for all

S ∈ Sint, squarefree h ≥ 1 with P +(h) ≤ B0.5, rh ∈ Z with gcd(rh − m, h) = 1, Mq ≥ 1 with

gcd(Mq, hk0k0′ ) = 1 and hMq ≤ B4, rq ∈ Z, Bfn > 0, and F : IS → [−Bfn, Bfn] satisfying

40

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

|F (a + 1) − F (a)| ≤

L04 Bfn Aw

whenever

a, a + 1 ∈ IS,

⃓

⃓

⃓ ⃓1

⃓

⃓ ⃓

|IS

∩

A∗|

⃓

⃓

a≡rh

∑︂
a∈IS ∩A∗ (mod h), a≡rq

⃓

⃓

⃓

1

1

∑︂

⃓

F (a)

−

ψ0(h)Mq

·

|IS

∩

A∗|

a∈IS ∩A∗

F (a)⃓ ⃓ ⃓ ⃓

≪

(mod Mq)

⃓

Bfn ψ0(h)Mq

EBr.

(3) For every (u, v) ∈ BU2 , writing (f1, f2) := (f1,u, f2,v): ∥fi∥∞ < 2Xsc ≤ 2L0; |Xs−c1fi(At) −

Pi∗(t)|

≤

K1−1

for

al l

t

∈

[−1, 1];

setting

ert

:=

⌈︁

19 20

⌊log2

K1⌋⌉︁,

fi(︁A(ρ∗i,s

− 2−ert ))︁

and

fi(︁A(ρ∗i,s

+

2−ert))︁ have strictly opposite signs for all i ∈ {1, 2} and 1 ≤ s ≤ d, isolating d distinct real

roots θi,1 < · · · < θi,d with |θi,s/A − ρi∗,s| < K1−0.95; every a ∈ S1ra2w satisfies ω(|fi(a)|) ≤ 2.1u

and 1 + ω(|f1(a)|) + ω(|f2(a)|) ≤ 5u < L0; and for all a, a′ ∈ A and i ∈ {1, 2}, putting

ℓi(a/A)

:=

(︁ln |a/A − ρ∗i,s|)︁ds=1,

we

have

w(8d)−d

≤

|Pi∗(a/A)|

≤

1,

ln(µi(a)/Q) ln B

∈

[

3 4

u,

5 4

u]

for

al l

1

≤

Q

≤

B3,

mins |a/A − θi,s/A|

≥

1 2

w

≥

2−L0 ,

∥ℓtirue(a/A) − ℓi(a/A)∥∞

≤

K1−0.90,

µi(a)/S1∗,i(a) ∈ [K10.90, K11.10], S2∗,i(a, a′) ≤ S1∗,i(a′) (a ̸= a′), µi(a′)/S2∗,i(a, a′) ∈ [K10.85, K11.65]

whenever |a′ − a| > ∆close, |µeix(a) − µi(a)| ≤ K1−0.95µi(a), and |µciond(a′ | ℓa) − µi(a′)| ≤

K1−0.94µi(a′) whenever |ℓa − ℓ¯a| ≤ L30S(a).

Proof.

For

N

≥

16,

L

=

(kN

+

1)κ

−

∑︁∞
j=1

zNj j

,

so

0

<

L˜︁ − L

<

(kN

+ 1)2−kN −25 +

2−25 26

<

2−20

(as (k + 1)2−k ≤

5 16

for k ≥ 4).

For coprime 1 ≤ a < b, e(N ; a, b) ≤ L˜︁a/b < e(N ; a, b) + 1 and

0 < L˜︁a/b − La/b < 1, giving |e(N ; a, b) − La/b| < 1. Since L < (kN + 1)κ, ln B = e(N ; 9, 25)κ, and

ln(6L)

≤

κ⌈log2(6L0)⌉,

we

have

L ln B

ln(6L)

≤

ln(Kidx/B).

(1) All hypotheses of Lemma 8.1 hold for sufficiently large N , and 2d, ℓ, z0, ln cd, d ln(mA) ≤ BO(1),

giving every assertion in (1) directly from Lemma 8.1.

(2)

Since

gcd(k0k0′ , P0)

=

1,

every

prime

p

|

k0k0′

satisfies

p

>

z0,

and

ω(k0k0′ )

≤

ln(4cd2 ) ln z0

<

L0.76;

listing

the

smallest

⌊L0.76⌋

primes

>

z0

(all

<

L0.80

by

Proposition

7.1(1)),

we

have

∑︁
p|k0k0′

p−1

≤

∑︁
z0 <p≤L0.80

p−1

=

ln

8 3

+

o(1)

<

1.1,

and

∏︁
p|k0

k0′

(1

−

p−1)

≥

exp(︁−

∑︁
p|k0

k0′

(p−1

+

p−2))︁

≥

e−1.11

>

1 4

.

Let I′ ⊆ IS be any discrete interval of length |I′| ≥ AwEBrL0−5.

Set M := hMq ≤ B4,

Qrem

:=

∏︁
p|k0k0′ , p∤h

p

(coprime

to

M ),

zBr

:=

eL0.37 ,

Q≤

:=

∏︁
p|Qrem, p≤zBr

p,

Q>

:=

Qrem/Q≤,

and

r0 := ⌈L0.06⌉. Let N (I′; h, rh, Mq, rq) count a ∈ I′ ∩ A∗ with a ≡ rh (mod h) and a ≡ rq (mod Mq)

(a single residue class r∗ mod M with gcd(a − m, h) = 1). Every a failing gcd(a − m, Q>) = 1 lies in

a

single

class

mod

M

p

for

some

p

|

Q>,

contributing

at

most

∑︁ (︁
p|Q>

|I ′ | Mp

+

1)︁

≤

ω(k0k0′ )(︁

|I ′ | M zBr

+

1)︁

≪

|I ′ | M

zB−r1/2.

On

gcd(a − m, Q≤) = 1,

Bonferroni’s

inequalities

at

even

order

2r0

yield

⃓

⃓

⃓

⃓ ⃓#{a ⃓

∈

I′

:

a

≡

r∗

⃓

⃓

⃓

⃓

⃓

(mod M ), gcd(a − m, Q≤) = 1} −

∑︂
d′|Q≤

µ(d′)

|I ′ | M d′

⃓ ⃓ ⃓ ⃓ ⃓

⃓

ω(d′)<2r0

⃓

|I ′ |

∞
∑︂

1 (︂ ∑︂ 1 )︂ν

∑︂

≤

+

1.

M

ν=2r0 ν!

p
p|Q≤

d′|Q≤

ω(d′)≤2r0

Using

∑︁
p|Q≤

p−1

<

1.1

and

ν!

≥

(ν /e)ν ,

the

first

error

(and

the

omitted

tail

ω(d′)

≥

2r0

of

the

main

sum)

is

≤

2|I′| (︁ 1.1e )︁2r0
M 2r0

≤

|I ′ | M

exp(−0.118L0.06L2)

=

o(︁

|I ′ | M

EBr

∏︁
p|Q≤

(1

−

p−1

))︁,

while

the

second

error

is ≤ (2r0 + 1)ω(Q≤)2r0 ≤ eL0.10 and M d′ ≤ B4zB2rr0 = e(2+o(1))L0.43 = o(|I′|EBr). Observing that

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

41

1 M

∏︁
p|Q≤

(1

−

p−1)

=

1 ψ0(h)Mq

∏︁
p|k0k0′

(1

−

p−1)(︁1

+

O(L0.76zB−r1))︁,

we

obtain

N (I′; h, rh, Mq, rq)

=

|I ′ | ψ0(h)Mq

∏︂ (︂ 1
p|k0k0′

−

1

)︂ (︁1

p

+

O(EBr))︁

(giving

|IS

∩ A∗|

≥

1 5

Aw

at

I′

=

IS ,

h

=

Mq

=

1).

Partitioning

IS

into

R

:=

⌈L40/EBr⌉

consecutive

discrete intervals I1, . . . , IR of lengths ⌊|IS|/R⌋ or ⌈|IS|/R⌉ (so F varies by O(BfnEBr) on each Iν)

and summing yields (2).

(3)

Since

ρ∗i,s

∈

(0,

1 2

],

we

have

|p∗i,j |

≤

(︁dj )︁2−(d−j ) ,

so

|cdAd−j p∗i,j |

≤

Xsc

max(2−d, 2d/A)

=

o(Xsc)

for 0 ≤ j ≤ d − 1 (and cd = Xsc/Ad at j = d). Adding the Lemma 8.1(1) and perturbation bounds P0ℓm + 2P0ℓ(m + 1)u¯0 = o(Xsc) gives ∥fi∥∞ < Xsc < 2Xsc ≤ 2L0 for all (u, v) ∈ BU2 . For all t ∈ [−1, 1], |(At)j| ≤ Ad−1 (0 ≤ j ≤ d − 1), |At − m| ≤ m + A = (1 + o(1))m, and

|u0 + u1At| ≤ 2(u¯0 + Au¯1) = 4u¯0; since (d − 1) ln A = (κ + o(1))L0.74 ≪ ln u¯0 = κL0.75 + O(L0.44)

gives dAd−1 = o(u¯0), Lemma 8.1(1) yields

⃓⃓f1,u(At) − XscP1∗(t)⃓⃓ ≤ dP0ℓmAd−1 + 4P0ℓ(m + A)u¯0

=

(︁4 + o(1))︁P0ℓmu¯0

≤

5P0Bmu¯0 6K1BP0mu¯0

Xsc

<

K1−1Xsc

(and identically for f2,v). In particular, every a ∈ S1ra2w has 1 ≤ |fi(a)| < 2Xsc (as |Pi∗(a/A)| ≤ 1)

and

P −(|fi(a)|)

>

B0.5,

so

ω(|fi(a)|)

≤

ln(2Xsc) 0.5 ln B

≤

2.1u

and

1

+ ω(|f1(a)|) +

ω(|f2(a)|)

≤

5u

<

L0.

Putting

δrt

:=

2−ert

∈

[

1 2

K1−0.95,

K1−0.95

]

(recall

log2 K1

=

e(N ; 7, 20)

∈

Z),

each

t±i,s

:=

ρi∗,s

± δrt

satisfies

⃓⃓Pi∗(ti±,s)⃓⃓

≥

(s − 1)!(d − s)!

δrt

(4d)d−1

=

(︄ d

−

1)︄−1

d−1
∏︂

k

δrt s − 1

4d

k=1

≥ δrt(8e)−d = e(−0.95κ+o(1))L0.35 > 2K1−1

with alternating signs at ti−,s and t+i,s, so fi(At−i,s) and fi(At+i,s) have strictly opposite signs and

isolate θi,s/A ∈ (ti−,s, t+i,s). For every a ∈ A, t := a/A ∈ (0, 0.8] satisfies mins |t − ρ∗i,s| ≥ w, so

w(8d)−d

≤

|Pi∗(t)|

≤

1,

ln |Pi∗(t)|

=

O(L0.31),

ln(µi(a)/Q) ln B

=

u + o(1)

∈

[

3 4

u,

5 4

u]

for

1

≤

Q

≤

B3,

mins |t − θi,s/A|

≥

w − K1−0.95

≥

1 2

w

≥

2−L0 ,

and

⃓⃓ln |t − θi,s/A| − ln |t − ρi∗,s|⃓⃓

≤

2w−1K1−0.95

≤

K1−0.90.

Since

S1∗,i(a)

∈

[

1 3

P0BmU

A,

1.3P0BmU

A]

and

Xsc

∈

[6K1L20P0BmU A, 18K1L02P0BmU A],

we have µi(a)/S1∗,i(a) ∈ [K10.90, K11.10]; for a ≠ a′ ∈ A, |a′ − a|S˜1(a) ≤ 0.8AU < S(a′) gives

S2∗,i(a, a′) ≤ S1∗,i(a′), while |a′ − a| > AK1−1/2 gives µi(a′)/S2∗,i(a, a′) ∈ [K10.85, K11.65]. Finally,

(u¯0, u¯1) ∈ BU gives |µiex(a) − µi(a)| ≤ K1−1Xsc ≤ K1−0.95µi(a), and for |ℓa − ℓ¯a| ≤ L30S(a), using

S02 + aa′S12 ≤ 1.64S(a)2 and S(a) ≤ 1.3L0−2u¯0, we have |µicond(a′ | ℓa) − µiex(a′)| ≤ 2.2L0P0Bmu¯0 <

L0K1−1Xsc ≤ K1−0.945µi(a′), hence |µciond(a′ | ℓa) − µi(a′)| ≤ K1−0.94µi(a′).

□

8.3. Compactly Supported Gevrey-3/2 Kernel and Mellin Window Cutoff.

Lemma 8.3 (Compactly Supported Gevrey-3/2 Smoothing Kernel). Define g0 : R → R by

g0(v)

:=

exp(︁−((0.1)2

−

v2)−2)︁

for

|v|

<

0.1

and

g0(v)

:=

0

for

|v|

≥

0.1,

set

I0

:=

∫︁ 0.1
−0.1

g0(v)

dv

>

0,

and put g(v) := g0(v)/I0. Then g ∈ Cc∞(R) is even, nonnegative, and supported in [−0.1, 0.1] with

∫︁ ∞
−∞

g(v) dv

=

1,

and

supv∈R |g0(m)(v)|

≤

m3m/2

for

every

integer

m

≥

1.

Proof. Clearly g0 is even, nonnegative, zero outside (−0.1, 0.1), and bounded above by e−104 < 1,

so

0 < I0

<

0.2

and

∫︁ ∞
−∞

g(v)

dv

=

1.

Fix

x ∈ [0, 0.1)

and

put

δ

:= 0.1 − x ∈

(0, 0.1].

The

function

z

↦→

exp(−(0.01 − z2)−2)

is

holomorphic

on

a

neighborhood

of

|z − x|

≤

δ/4

(since

|0.1 − z|

≥

3 4

δ

>

0

and

|0.1 + z |

≥

0.1

+

x

−

δ 4

≥

0.075

>

0).

For

z

=

x

+

δ 4

eiθ0

(θ0

∈

[0, 2π]),

we

have

0.1 − z

=

δ(1

−

1 4

eiθ0

)

42

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

and

0.1

+

z

=

(0.2

−

δ)

+

δ 4

eiθ0

,

so

|0.1

−

z|

≤

5 4

δ,

|0.1

+

z|

<

0.2,

| arg(0.1

−

z)|

≤

arcsin(1/4),

and

| arg(0.1

+

z)|

≤

arcsin(︁

δ/4 0.2−δ

)︁

≤

arcsin(1/4).
√

Hence |0.01 − z2| <

1 4

δ

and | arg((0.01 − z2)−2)| ≤

4 arcsin(1/4)

<

π 3

(since sin2(π/12)

=

2− 4

3

>

1 16

),

giving Re((0.01−z2)−2)

>

cos(π/3)·16δ−2

=

8δ−2

and |g0(z)| < e−8δ−2. By Cauchy’s integral formula on |z − x| = δ/4, for every integer m ≥ 1,

|g0(m)(x)|

≤

m! (︃ 4 )︃m e−8δ−2 . δ

Putting

y

:=

δ−2

>

0

and

using

supy>0

ym/2e−8y

=

(︁ m )︁m/2
16e

gives

|g0(m)(x)|

≤

m!(m/e)m/2

≤

m3m/2.

Evenness gives the same bound on (−0.1, 0], and (4/δ)me−8δ−2 → 0 as δ → 0+ for all m ≥ 0 shows

all derivatives extend continuously by 0 across ±0.1.

□

Define

the

product

discrete

Gaussian

probability

measure

PG(u)

:=

(Z0Z1)−1

exp(︁−π

(u0

−u¯0 S02

)2

−

π

(u1

−u¯1 S12

)2

)︁

on

Z2,

where

Zν

:=

∑︁
k∈Z

exp(︁−π(k

−

u¯ν )2/Sν2)︁

(ν

∈

{0, 1}),

and

write

La(u)

:=

u0

+

au1,

εℓ(1, a)

:=

1f1(0)(a)≡0

,
(mod ℓ)

and

εℓ(2, a)

:=

0.

Using g = g0/I0 from Lemma 8.3, set

g0.01(v)

:=

100g(100v)

and

χ1(v)

:=

∫︁ 0.30
−0.30

g0.01(v

− y) dy

∈

Cc∞([−0.31, 0.31]),

so

0

≤

χ1

≤

1

and χ1(v) = 1 for |v| ≤ 0.29.

For

reals

Y, S

>

0

and

x

>

0,

put

WY,S (x)

:=

1 S

e−π(x−Y

)2

/S2

,

W˜︂Y,S (x)

:=

WY,S (x)χ1 (ln(x/ Y

)),

and

M˜︂Y,S (s)

:=

∫︁ ∞
0

W˜︂Y,S (x)xs−1

dx

(s

∈

C).

For

J′

⊆

J∗,

a

Dirichlet

character

χ,

and

s

∈

C,

set

ζJsf′ (s)

:=

∏︁
q∈J

′

(1

+

q−s),

LJsf′ (s, χ)

:=

∏︁
q∈J

′

(1

+ χ(q)q−s),

and

ϕ(s)

:=

ln ζJsf∗ (s)

(Re(s)

>

0).

Since

−ϕ′(α)

=

∑︁

ln q

q∈J∗ qα+1

is

strictly

decreasing

on

[0, ∞)

(ϕ′′(α)

=

∑︁
q∈J∗

qα(ln q)2 (qα+1)2

>

0)

with

−ϕ′(0)

=

1 2

∑︁
q∈J∗

ln

q

=

(

1 2

− o(1))B

and

limα→∞(−ϕ′(α)) = 0,

every real Y

∈

(︁1,

exp(

1 2

∑︁
q∈J∗

ln q))︁

admits

a

unique

saddle

point

αY

>0

satisfying −ϕ′(αY ) = ln Y . Put αs := αXsc and λY := (1 − αY ) ln B. For S, Som ⊆ J∗, q ∈ Z≥1, and

r0 ∈ Z, define Stot := Som ∪ (J∗ ∩ supp(q)),

I(Y, S; S)

:=

1 2π

∫︂ ∞
M˜︂Y,S (αY
−∞

+ it)ζJsf∗\S (αY

+ it) dt,

Ipure(Y ; S)

:=

1 2π

∫︂ 1/ ln B −1/ ln B Y αY −1+itζJsf∗\S (αY

+ it) dt,

Σ(Y, S; q, r0, Som) := q

∑︂

WY,S (n).

n≥1, n≡r0 (mod q) n squarefree (J∗\Som)-smooth

Lemma

8.4

(Mellin

Window

Cutoff).

Let

Y, S

>

0

satisfy

Rwin

:=

Y /S

≥

K10.8,

and

let

σ

∈

[

1 2

,

1],

q ∈ Z ∩ [1, S], r0 ∈ Z, and Som ⊆ J∗. Then:

(i) replacing WY,S by W˜︂Y,S changes Σ(Y, S; q, r0, Som) by O(Rwine−0.15Rw2 in );

(ii) M˜︂Y,S(σ + it) = Y σ−1+it(︁1 + O(Rw−i2n))︁ uniformly for |t| ≤ 1;

(iii)

∫︁ ∞
−∞

|M˜︂Y,S

(σ

+

it)|

dt

≪

RwinY

σ−1;

and

(iv)

∫︁
|t|>Rw2 in

|M˜︂Y,S (σ

+

it)|

dt

≪

Y

σ−1

e−

1 2

Rw0.i6n

.

Proof. For (i), whenever n ≥ 1 has χ1(ln(n/Y )) < 1, we have | ln(n/Y )| > 0.29, so |n − Y | ≥

(1 − e−0.29)Y > 0.24Y and π(n − Y )2/S2 > 0.18Rw2 in. Those n ≤ 3Y with n ≡ r0 (mod q) number

≤

3Y q

+1 ≤

4Y q

,

contributing

≤

4Rwine−0.18Rw2 in ;

writing

n

>

3Y

in this progression as n = n0 + m′q

(n0 > 3Y , m′ ∈ Z≥0), we have (n − Y )2/S2 ≥ (2Rwin + m′q/S)2 ≥ 4Rw2 in + (m′q/S)2, contributing

by

monotonicity

at

most

e−4πRw2 in

q S

∑︁∞
m′=0

e−π(m′q/S)2

≤

e−4πRw2 in

(︁

q S

+

∫︁ ∞
0

e−πx2

dx)︁

≤

3 2

e−4πRw2 in

.

For

(ii),

substituting

x

=

Y

ev

gives

M˜︂Y,S (σ +it)

=

Y

σ−1+it

∫︁ 0.31
−0.31

ΦMσ el(v)eitv

dv,

where

ΦMσ el(v)

:=

Rwine−πRw2 in(ev−1)2+σvχ1(v). On |u0| ≤ 0.2, put ev = 1+u0, so χ1(v) = 1 and e(σ−1+it)v = 1+(σ −1+

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

43

it)u0

+

O(u02)

for

|t|

≤

1;

the

linear

term

vanishes

by

oddness,

∫︁
|u0|≤0.2

Rwinu20e−πRw2 inu20

du0

≪

Rw−i2n,

and |u0| > 0.2 contributes O(e−0.1Rw2 in ).

For (iii)–(iv), Lemma 8.3 gives ∥χ1(j)∥∞ ≤ 100jI0−1j3j/2 for j ≥ 1 and ∥χ1∥∞ = 1. Set hσ(z) :=

Rwine−πRw2 in(ez−1)2+σz .

For

any

v

∈

[−0.31, 0.31]

and

|z − v|

=

1 4Rwin

,

writing

ez − 1

=

a+b

with

a

:=

ev − 1

∈

R

and

b

:=

ev(ez−v − 1)

gives

|b|

≤

e0.31 ·

1.1 4Rwin

<

1 2Rwin

,

so

Re((a + b)2)

≥

a2 − 2|a||b| − |b|2 ≥

1 2

(ev

−

1)2

−

3 4Rw2 in

and

|hσ (z )|

≪

Rwin

e−

π 2

Rw2 in(ev

−1)2

.

Cauchy’s formula on

|z − v| =

1 4Rwin

gives

|h(σj)(v)|

≪

j

!(4Rwin)j

Rwin

e−

π 2

Rw2 in(ev−1)2 ,

and

Leibniz’s

rule

gives

∥ΦMσ el∥1

≪

1 and ∥ΦMσ el,(k)∥1 ≤ (C1Rwink3/2)k (k ≥ 1) for an effective constant C1 ≥ 1. Integrating by

parts k times yields |Y 1−σM˜︂Y,S(σ + it)| ≤ |t|−k∥ΦσMel,(k)∥1 (t ≠ 0): taking k = 0 on |t| ≤ Rwin

and

k

=

2

on

|t|

>

Rwin

gives

(iii),

and

taking

k

:=

⌊︁(︁ |t| )︁2/3⌋︁
eC1 Rwin

≥

1

on

|t|

>

Rw2 in

gives

(C1Rwink3/2/|t|)k ≤ e−k ≪ e−c2(|t|/Rwin)2/3 (c2 := (eC1)−2/3 > 0), whose integral over |t| > Rw2 in is

≪

Rw2 ine−c2Rw2/in3

≪

e , −

1 2

Rw0.i6n

proving

(iv).

□

9. Unconditional Squarefree Smoothness Equidistribution and Discrete Gaussian Moments

9.1. Character-Free Greedy-Rankin Progression Upper Bound. Before analyzing Dirichlet

L-function zeros, we establish a purely combinatorial upper bound for Gaussian-weighted squarefree

smooth integers in coprime arithmetic progressions, obtained by factoring off a shortest prefix

exceeding

e0.31 S

Y

q

.

Lemma 9.1 (Character-Free Greedy-Rankin Progression Bound).

(1) Let B ≥ 2 be real, let J′ be a finite set of rational primes ≤ B, let q ≥ 1 and r0 be coprime integers with p ∤ q for all p ∈ J′, and let α ∈ (0, 1] and Y > S > e0.62qB be reals. Then

q S

∑︂

e−π(n−Y )2/S2

≤

3e0.62(1−α)

(︃

Y

qB S

)︃1−α

Y

α−1ζJsf′

(α)

+

5e−0.15(Y

/S)2

.

n≥1, n≡r0 (mod q)

n squarefree J′-smooth

(2) There exist effective absolute constants B0, C0, CGR ≥ 4 such that the following holds. Let

B ≥ B0 be real, let J∗ be a set of rational primes in (B0.5, B] containing all but at most B0.3

primes

in

(B0.5,

B],

and

set

ϕ√(s)

:=

∑︁
p∈J∗

ln(1+p−s)

for

Re(s)

>

0.

Let Y

>S

>

0 be reals with

ln Y ln B

∈

[C0, B0.1]

and

Y /S

≥

7 ln Y , let q ≥ 1 and r0 be coprime integers with S > e0.62qB, let

Som ⊆ J∗, and suppose Stot := Som ∪{p ∈ J∗ : p | q} satisfies |Stot| ≤ B0.3. Then the unique real

αY

> 0 with −ϕ′(αY ) = ln Y

satisfies αY

∈

(

4 5

,

1)

and

1 4

(ln

Y

)(ln

B)

≤

ϕ′′(αY

)

≤

(ln

Y

)(ln

B),

the integral Ipure(Y ; Stot) is real and satisfies

Ipure(Y ; Stot)

≥

Y αY −1ζJsf∗\Stot (αY ) 4π√︁ϕ′′(αY )

>

0,

and

Σ(Y, S; q, r0, Som)

≤

CGR

√︂ ϕ′′(αY

(︃ Y qB )︃1−αY )
S

Ipure(Y

; Stot).

Proof.

(1)

Since

e0.31

>

1 + 0.31 +

0.312 2

>

4 3

,

every

n

∈/

[e−0.31Y, e0.31Y ]

satisfies

|n − Y |

>

1 4

Y

,

so

π(n − Y )2/S2 > 0.15(Y /S)2 + 0.74(n − Y )2/S2. Writing n = r0 + m′q (m′ ∈ Z) with σ0 := S/q > 1

and

µ0

:=

(Y

− r0)/q,

monotonicity

gives

∑︁
m′∈Z

e−0.74(m′−µ0)2/σ02

≤

2 + σ0√︁π/0.74

<

5σ0,

so

terms

outside [e−0.31Y, e0.31Y ] contribute < 5e−0.15(Y/S)2 .

Now let n = p1 · · · pk ∈ [e−0.31Y, e0.31Y ] (p1 < · · · < pk in J ′) be squarefree J ′-smooth with n ≡ r0

(mod q).

Put M1 :=

e0.31Y q S

> 1.

Since S > e0.62qB > e0.62q, we have n ≥ e−0.31Y

> M1 > 1,

44

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

so k ≥ 1; let r ∈ {1, . . . , k} be minimal with d1 := p1 · · · pr ≥ M1. Then d1 < M1B, and

d2

:=

n/d1

=

pr+1 · · · pk

is

squarefree

J ′-smooth

and

lies

in

(︁ e−0.62S
qB

,

S q

]︁.

Since gcd(d2, q) = 1,

d1d2

≡ r0

(mod

q) fixes a single residue class d1

≡ c(d2)

(mod

q).

For fixed d2, putting σ2

:=

S qd2

≥ 1,

monotonicity gives

q

∑︂

e−π(d1d2−Y )2/S2

S

d1≡c(d2) (mod q)

≤

2 + σ2 σ2d2

≤

3 d2

= 3d2α−1d2−α

≤

3

(︄

e−0.62S qB

)︄α−1

d2−α

.

Summing d2−α over all squarefree J ′-smooth d2 ≥ 1 yields ζJsf′(α), proving (1).

(2)

Put

uY

:=

ln Y ln B

∈ [C0, B0.1].

By

Proposition

7.1(1),

for

sufficiently

large

effective

B0, C0

≥

4

we

have

−ϕ′(1)

≤

∑︁

ln p

B0.5<p≤B p

≤

ln B

<

uY ln B

and

−ϕ′(

4 5

)

≥

1 2

B−4/5

∑︁
B0.5<p≤B

ln

p

−

B0.3B−0.4 ln B ≥

1 4

B1/5

>

B0.1 ln B

≥

uY

ln B,

giving

αY

∈

(

4 5

,

1)

and

1 4

uY

(ln

B

)2

≤

ϕ′′(αY )

≤

uY (ln B)2.

Put

J′

:=

J∗

\ Stot

and

ϕStot (s)

:=

∑︁
p∈J ′

ln(1

+

p−s).

Conjugate symmetry t ↦→ −t shows

Ipure(Y ; Stot) ∈ R. Since |Stot| ≤ B0.3 and pαY > B0.4 ≥ 2 for p ∈ J∗, we have |ϕS′ tot (αY ) + ln Y | ≤ B−0.1 ln B, 0 ≤ ϕ′′(αY ) − ϕ′S′tot (αY ) ≤ B−0.1(ln B)2, and |ϕS′′′tot (αY + iv)| ≤ 18uY (ln B)3 for all v ∈ R. Set t0 := uY−2/5/ ln B ∈ (0, 1/ ln B). For |t| ≤ t0, Taylor’s theorem gives ϕStot(αY + it) −

ϕStot (αY ) + it ln Y

=

−

1 2

t2ϕ′′(αY

)

+

R(t)

with

|R(t)|

≤

3 2

B−0.1

+

3u−Y 1/5

≤

1 4

,

whence

Re(eR(t)) ≥

e−1/4

cos(1/4)

>

1 2

;

for

C0

≥

1024

we

have

t0√︁ϕ′′(αY

)

≥

1 2

uY1/10

≥

1,

so

∫︂ Re

t0

e−

1 2

t2 ϕ′′ (αY

)+R(t)

dt

−t0

≥

1 ∫︂ 1 (︄ x2 )︄

√︁ϕ′′(αY ) 0

1− 2

dx

>

3 4√︁ϕ′′(αY ) .

For t0 < |t| ≤ 1/ ln B and p ∈ J′, putting r := p−αY and θ := t ln p ∈ [−1, 1], we have 1 −

cos θ

≥

11 24

θ2

>

3 8

θ2,

so

|1 + re−iθ|2

≤

(1

+

r)2

exp(︁−

3 4

r (1+r)2

θ2)︁;

multiplying

over

p

∈

J′

yields

|ζJsf′ (αY

+ it)|/ζJsf′ (αY

)

≤

exp(︁−

3 8

t2

ϕ′S′ tot

(αY

))︁

≤

exp(︁−

3 40

uY1/5)︁,

whose

integral

over

t0

<

|t|

≤

1/

ln

B

is

at

most

√1
4 ϕ′′(αY )

for

large

effective

C0.

Thus

Ipure(Y ; Stot)

≥

√ . Y αY −1ζJsf′ (αY )
4π ϕ′′(αY )

Finally, since

gcd(r0, q)

=

1

and

5e−0.15(Y /S)2

≤

5Y −1.05

<

5(︁

Y

qB S

)︁1−αY

Y

αY

−1ζJsf′ (αY

),

applying

(1)

at

α

=

αY

proves (2) with CGR := 140.

□

9.2. Perron Prime Sums, Saddle Expansion, and Landau–Page Euler-Product Repulsion.

Set

Qmax

:=

e3L0.70 ,

T∗

:=

2K13.5,

DSK,1

:=

exp(︁

cLP 800

ln B L2

)︁,

ν1

:=

400L2 ln B

,

ν0

:=

L−0.355,

and

Ω0

:=

{z ∈ C : Re(z) ≥ 1 − ν0, | Im(z)| ≤ T∗}. Let 1 denote the trivial character modulo 1, let χ˜ mod d˜

(3 ≤ d˜ ≤ DSK,1) denote the Proposition 7.1(2) exceptional real primitive character at level D := DSK,1

if it exists, and define

Emed := {︁primitive χ∗ mod d0 : DSK,1 < d0 ≤ B64, ∃z ∈ Ω0 with L(z, χ∗) = 0}︁, Ehi := {︁primitive χ∗ mod d0 : B64 < d0 ≤ Qmax, ∃z ∈ Ω0 with L(z, χ∗) = 0}︁,

Pggeonod := {︁ℓ ∈ Pgen : ∀(χ∗ mod d0) ∈ Emed, ℓ ∤ d0}︁, Qmed := {︁q ∈ J∗ : ∃(χ∗ mod d0) ∈ Emed, q | d0}︁,

J∗◦ := J∗ \ Qmed,

Pmid := {p prime : z0 < p ≤ B0.5},

γ(a, a′) :=

∏︂

p .

p−1

p∈Pmid

p|(a′−a), p∤(a−m)

Lemma 9.2 (Perron Prime Sum, Saddle Expansion, and Euler-Product Decay). Let ℓ ∈ Pgen,

Y, Z

> 1,

S > 0,

Rwin := Y /S ∈ [K10.8, K11.7],

uY

:=

ln Y ln B

∈

[

1 2

u,

2u],

and uZ

:=

ln Z ln B

∈

[

1 3

u,

3u].

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

45

(1)

Let

χ∗ mod d0

(d0

≥ 1)

be

primitive,

t ∈ R,

ν

∈

(0,

1 8

],

σ

∈

[1

−

ν 2

,

1],

and

H

≥ 8.

Suppose

L(z, χ∗) is zero-free on {Re(z) ≥ 1 − ν, | Im(z) − t| ≤ 2H}, with |t| ≥ 3H if d0 = 1. Then

uniformly for B0.5 ≤ x1 < x2 ≤ B,

⃓

⃓

⃓

⃓

⃓ ⃓ ⃓ ⃓

∑︂

⃓
χ∗(p)p−σ−it ln p⃓⃓ ⃓

≪

ln(︁d0(|t|

+H ν

+

4)/ν)︁

(︄

x11−

ν 2

−σ

ln(H

ln

B)

+

x21−σ (ln H

B)2 )︄

+

B−0.1.

⃓x1<p≤x2

⃓

⃓ p prime

⃓

(2) We have λZ = ln uZ +ln ln uZ +O(1) = (0.39+o(1))L2 and (−1)kϕ(k)(αZ ) ≍k uZ (ln B)k (k ≥ 1).

Uniformly

for

S, S′

⊆

J∗

with

|S|, |S′|

≤

5L,

putting

κ1(α)

:=

ϕ(4)(α) 8ϕ′′(α)2

−

5ϕ′′′ (α)2 24ϕ′′(α)3

=

O(uZ−1),

Ipure(Z; S)

=

Z

αZ −1ζJsf∗\S (αZ √︁2πϕ′′(αZ )

)

(︁1

+

κ1

(αZ

)

+

O(u−Z 2

))︁,

⃓
⃓
⃓ ⃓d

d ln

Z

Ipure (Z ;

⃓
S )⃓⃓ ⃓

≪

Ipure(Z; S),

and

Ipure (Z ′ ;S ′ ) Ipure (Z ;S )

≪

(Z/Z ′ )1−αZ

exp(︁O(

ln(Z/Z ′ ) u ln B

))︁

whenever

B

1 3

u

≤

Z′

≤

Z.

For a ∈ A∗,

i ∈ {1, 2}, and q = (i, q, r), q′ = (i, q′, r′) with q, q′ ∈ J∗ and q ̸= q′, defining mq(a) :=

q

αs/2−1

Ipure(µi(a)/q;{q}) Ipure(µi(a);∅)

,

dq(a)

:=

qαs/2mq(a),

cq(a)

:=

mq(a)

√ ln q
ϕ′′ (αµi

(a) )

,

and

p¯(qi,)q′ (a)

:=

(qq′

)αs

/2

Ipure(µi(a)/(qq′);{q,q′ Ipure(µi(a);∅)

})

,

we

have

mq(a)

=

q−αs/2(︁1 + O(u−1))︁,

dq(a)

=

1 + O(u−1),

cq(a)

=

√q−αs/2 ln q
ϕ′′ (αµi (a) )

(︁1

+

O(u−1))︁,

and

1 qq′

p¯(qi,)q′ (a)

=

mq(a)mq′ (a) − cq(a)cq′ (a) + O(︁(qq′)−αs/2u−2)︁.

(3) There is an effective absolute constant c3 > 0 such that for every S ⊆ J∗ with |S| ≤ 5L, putting

J′

:=

J∗ \ S,

we

have

|ζJsf′ (αY

+ it)|

≪

e−c3L0.38 ζJsf′ (αY )

for

1 ln B

≤

|t|

≤

Rw2 in,

I(Y, S; S)

=

Ipure(Y ; S)(︁1+O(Rw−i2n))︁, and, if χ˜ exists, |LsJf′ (αY +it, χ˜)| ≪ e−c3L0.38 ζJsf′ (αY ) for all |t| ≤ Rw2 in.

Proof. (1)

Put

L := ln(︁d0(|t| + H + 4)/ν)︁.

For any

w

= σw + iγ

with

σw

≥

3 4

and

|γ − t| ≤ 2H:

if

d0

>

1,

putting

N0

:=

⌈d0(|γ|

+

4)⌉

and

bounding

∑︁
n>N0

χ∗(n)n−w

by

Abel

summation

(using

⃓∑︁ ⃓ n≤y

χ∗(n)⃓⃓

≤

d0)

yields

|L(w, χ∗)|

≪

max(1, N01−σw ) ln N0;

if

d0

=

1

(so

|γ|

≥

|t| − 2H

≥

H

≥

8),

writing

ζ (w)

=

∑︁N0
n=1

n−w

+

N01−w w−1

−

w

∫︁ ∞
N0

{y}y−w−1

dy

at

N0

:=

⌈|γ|⌉

yields

|ζ (w)|

≪

max(1, N01−σw ) ln N0.

For any τ

∈

[t − H, t

+

H ],

put

w0

:=

1

+

ν 2

+

iτ :

then |L(w0, χ∗)|−1 ≤

ζ (1

+

ν 2

)

≪

ν −1 ,

and every w

in |w − w0|

≤

R

:=

3ν 2

satisfies Re(w)

≥

1

+

ν 2

−

3ν 2

=

1−ν

and | Im(w) − t|

≤

H

+

3ν 2

<

2H

(avoiding w

=

1 when d0

=

1 since |τ |

≥

2H

>

3ν 2

),

so

F (w) := ln(︁L(w, χ∗)/L(w0, χ∗))︁ is holomorphic on |w − w0| ≤ R with F (w0) = 0 and Re F (w) ≪ L.

Applying

Lemma

7.2(1)

at

r1

:=

5ν 4

gives

|F (w)|

≪

L

on

|w − w0|

≤

5ν 4

,

and

Cauchy’s

integral

formula

on

|w − z1| =

ν 4

yields

⃓ ⃓

L′ L

(z1,

χ∗)⃓⃓

≪

L/ν

uniformly

for

z1

∈ [1 −

ν 2

,

1

+

ν 4

]

+

i[t

−

H,

t

+

H

],

while

for

Re(z1) > 1 +

ν 4

the

Euler

product

gives

⃓ ⃓

L′ L

(z1,

χ∗)⃓⃓

≤

−

ζ′ ζ

(1

+

ν 4

)

≪

ν −1 .

Set

s0

:=

σ + it,

c

:=

1−σ+

1 ln B

>

0,

c′

:=

1−

ν 2

−σ

≤

0,

and

x˜j

:=

⌊xj⌋ +

1 2

(j

∈

{1, 2});

if

x˜1

= x˜2

the

sum

is

empty,

so

assume

x˜1

< x˜2

≤B+

1 2

(noting

x˜1

> x1 −

1 2

≥

1 2

x1

).

Multiplying

Lemma 7.2(2) at y = x˜j/n by Λ(n)χ∗(n)n−s0, summing over n ≥ 1 (using | ln(x˜j/n)|−1 ≪ x˜j/|n−x˜j|

for

|n −

x˜j |

≤

1 2

x˜j

and

∑︁
n≥1

Λ(n)n−1−1/

ln

B

≪

ln B),

and

shifting

the

contour

from

Re(s)

=

c

to

Re(s)

=

c′

(crossing

no

singularities,

as

Re(s0

+ s)

≥

1−

ν 2

and

| Im(s0

+ s) − t|

≤

H)

bounds

∑︁
x1<n≤x2

Λ(n)χ∗(n)n−s0

by

1 2π

⃓ ⃓∫︂

H

⃓

⃓ ⃓ −H

(︃ L′ − L (s0

+ c′

)︃ + iτ, χ∗)

x˜c2′+iτ c′

− x˜c1′+iτ + iτ

⃓ (︄

⃓

L

dτ ⃓ + O

⃓ ⃓

ν

·

xc2 H

+

x21−σ(ln B)2 )︄ . H

46

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

Since

c′

≤

0,

we

have

x˜2c′

<

x˜c1′

≪

x1c′ ;

on

|τ |

≤

1 ln B

we

have

⃓ x˜2c′+iτ −x˜c1′+iτ ⃓ ⃓ c′+iτ ⃓

=

⃓∫︁ x˜2 ⃓ x˜1

uc′+iτ −1

du⃓⃓

≤

x˜1c′ ln(x˜2/x˜1) ≪ x1c′ ln B,

while |τ | >

1 ln B

has |c′ + iτ | ≥ |τ |,

yielding

O(︁

L ν

x1c′

ln(H

ln B))︁.

Finally,

since

σ

≥

1−

ν 2

≥

15 16

,

prime

powers

n

=

pk

∈

(x1, x2]

(k

≥

2)

contribute

≪

∑︁
p>B1/4

p−15/8 ln p +

B1/6(log2 B)B−15/32 ln B ≪ B−0.1.

(2) By Lemma 8.2(1), |(B0.5, B] ∩ supp(k0k0′ )| ≤ L0.76, so omitting primes dividing k0k0′ changes

ϕ(k)(α) (α ∈ gives −ϕ′(α)

[

3 4

=

, 1]) by
eλ −eλ/2 λ

O(︁L0.76B−0.5α(ln B)k)︁.
√
ln B(︁1 + O(λe−c5 ln B))︁

Integrating by parts against Proposition 7.1(1) for λ := (1 − α) ln B ∈ [1, L2] (c5 > 0 absolute),

so

−ϕ′(αZ )

=

uZ ln B

gives

λZ

=

ln uZ + ln ln uZ + O(1)

=

(0.39 + o(1))L2,

αZ

=

1

−

λZ ln B

,

and

(−1)kϕ(k)(αZ )

=

(1

+

o(1))

∫︁ 1
1/2

vk−1eλZ v

dv

· (ln B)k

≍k

uZ (ln B)k

(k

≥

1,

since

eλZ /λZ

=

(1 + o(1))uZ ). Set ϕS (s) := ln ζJsf∗\S (s) (|S| ≤ 5L); then |ϕS(k)(αZ ) − ϕ(k)(αZ )| ≪ LB−0.5αZ (ln B)k

(0 ≤ k ≤ 6) and

supt∈R |ϕ(Sk)(αZ + it)| ≪k

uZ (ln B)k.

Putting

t0

:=

u−Z 1/2 ln ln B

uZ

,

Taylor-expanding

ϕS (αZ

+it)

to

sixth

order

on

|t|

≤

t0

and

expanding

exp(︁−

i 6

ϕ′S′′(αZ

)t3

+

1 24

ϕ(S4)(αZ

)t4

−

i 120

ϕ(S5)(αZ

)t5

+

O(uZ (ln B)6t6))︁

(where

odd

powers

of

t

integrate

to

0,

the

t4

and

−

1 72

(ϕ′S′′)2t6

Gaussian

moments

produce κ1(αZ), and the sixth-order error integrates to O(uZ−2)) yields the Edgeworth expansion

up

to

O(uZ−2),

while

on

t0

< |t| ≤

1 ln B

the

bound

1 − cos(t ln q) ≥

1 3

(t

ln

q)2

gives

Re(ϕS (αZ + it) −

ϕS (αZ ))

≤

−

1 4

ϕ′′

(αZ

)t2

≪ −(ln uZ )2, contributing O(uZ−3).

Differentiating the integral defining

Ipure(ex; S) in x = ln Z using α′(x) = −ϕ′′(α(x))−1 < 0 (α(x) := αex), |x + ϕS′ (α(x) + it)| ≤

ϕ′′(α(x))|t|

+

O(LB−0.5α(x)

ln B),

and

ϕ′′

(α(x))|α′(x)|

∫︁ t0
−t0

|t|e−

1 4

ϕ′′(α(x))t2

dt

≪

ϕ′′(α(x))−1/2

yields

⃓ ⃓

d dx

Ipure(ex

;

S )⃓⃓

≪

Ipure(ex;

S ).

Write ln Ipure(ex; ∅) = G(x) + EEdg(x) with EEdg(x) = O(uZ−2) and G(x) := (α(x) − 1)x +

ϕ(α(x)) −

1 2

ln(︁2πϕ′′(α(x)))︁ + ln(︁1 + κ1(α(x)))︁.

Using

x + ϕ′(α(x))

=

0

and

α′(x)

=

−ϕ′′(α(x))−1,

we

have

G′(x)

=

α(x)

−

1

+

ϕ′′′(α(x)) 2ϕ′′(α(x))2

+

O(︁u−Z2(ln B)−1)︁

and

G′′(x)

=

−ϕ′′(α(x))−1(︁1

+

O(u−Z 1 ))︁.

For

B

1 3

u

≤

Z′

≤

Z

(x′

=

ln

Z′

≤

x

=

ln Z),

α′(y)

<

0

gives

1 − α(y)

≤

1 − α(x)

on

[x′, x],

so

G(x′) −

G(x)

=

−

∫︁ x
x′

G′(y) dy

≤

(1

−

αZ )(x

−

x′)

+

O(︁

x−x′ u ln B

)︁,

yielding

the

ratio

bound

since

ζJsf∗\S′ (αZ′ )

=

ζJsf∗ (αZ′ )(︁1 + O(LB−0.5αZ′ ))︁. At x0 := ln µi(a) and h1 := ln q, ζJsf∗\{q}(α) = (1 + q−α)−1ζJsf∗ (α) =

(1 + O(B−0.49))ζJsf∗ (α),

G(x0 − h1) − G(x0) = (1 − αex0 )h1 + O(u−1),

and

|αex0

− αs| ≪

L0.31 u(ln B)2

give

the bounds on mq(a), dq(a), cq(a). For q ≠ q′ (h2 := ln q′), the second difference ∆2G := G(x0 − h1 −

h2) − G(x0

− h1) − G(x0

− h2) + G(x0)

=

∫︁ h1
0

∫︁ h2
0

G′′(x0 − y1

− y2)

dy2

dy1

equals

− h1h2
ϕ′′ (αµi (a) )

+ O(u−2),

while

the

four

EEdg

terms

contribute

O(u−2),

giving

Ipure(ex0−h1−h2 ;{q,q′})Ipure(ex0 ;∅) Ipure(ex0−h1 ;{q})Ipure(ex0−h2 ;{q′})

=

e∆2G+O(u−2)

=

1−

(ln q)(ln q′) ϕ′′ (αµi (a) )

+ O(u−2)

and

hence

the

formula

for

1 qq′

p¯(qi,)q′

(a).

(3)

For

|z|

≤

r

≤

1 2

,

|1+z|2

≤

(1+r)2−2(r−Re(z))

gives

ln

|1+z| 1+r

≤

−

r−Re(z) (1+r)2

≤

−

4 9

(r−Re(z));

thus

for

χ

∈

{1,

χ˜},

putting

Sχ(t)

:=

∑︁
B0.5<p≤B

p−αY

(︁1

−

Re(χ(p)p−it))︁

and

removing

the

≤

L0.76

+

5L

primes

outside

J′

at

cost

O(LB−0.49)

gives

|LsJf′ (αY

+ it, χ)|

≪

exp(−

4 9

Sχ

(t))ζJsf′

(αY

).

First

suppose

|t|

≤

L50 ln B

(with

|t|

≥

1 ln B

when

χ

=

1).

By

Proposition

7.1(1)–(2)

applied

at

T

:=

DSK,1

(using

d˜ ≤ DSK,1

and

cLP ln x ln(d˜(T +4))

≥ 199L2

for

x≥

B0.5,

with

prime

powers

and

p

| d˜ bounded

by

O(x1/2 ln x)),

we

have

∑︁
p≤x

χ(p)

ln

p

=

Mχ(x)

+

Rχ(x)

on

[B0.5, B]

with

|Rχ(x)|

≪

xL−195,

where M1(x) := x and Mχ˜(x) := −δβ˜xβ˜/β˜ (Mχ˜′ (y) = −δβ˜yβ˜−1 ≤ 0). Integrating by parts against

f (x) :=

x−αY −it ln x

(where

∫︁ B
B0.5

x|f ′(x)|

dx

≪

(1

+

|t|

ln

B)B1−αY

≪ L50eλY ) and substituting x = Bv,

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

47

ω := t ln B, gives

Sχ(t)

=

∫︂ 1
1/2

eλY v

v

(︁1

−

Mχ′ (Bv)

cos(ωv))︁

dv

+

O(L−140).

Put J0

:=

[1

−

1 λY

, 1]

and θ

:=

1 2

|ω|.

On

J0,

eλY v/v

≥ eλY −1,

1 − cos(ωv) = 2 sin2(θv) for χ = 1

(θ

≥

1 2

),

and

for

χ

=

χ˜

(θ

≥

0),

since

0

≤

δβ˜B(β˜−1)v

≤

1,

1

−

Mχ˜′ (Bv) cos(ωv)

=

1

+

δβ˜B(β˜−1)v

cos(ωv)

≥

min(︁1,

1

+

cos(ωv))︁

≥

1 (︁1 2

+

cos(ωv))︁

=

cos2(θv).

Put δ := θ/λY (the length of θJ0): if δ ≥ π, then θJ0 contains at least ⌊δ/π⌋ ≥ 1 full π-periods

of

sin2

or

cos2, giving

∫︁
J0

≥

1 2λY

·

⌊δ/π⌋ δ/π

≥

1 4λY

;

if θ ≤

π 8

(which occurs only

for

χ = χ˜, since χ = 1

has

|t|

≥

1 ln B

and

hence

θ

=

1 2

|t|

ln

B

≥

1 2

>

π 8

),

then

cos2(θv)

≥

cos2(π/8)

>

1 2

throughout

J0,

giving

∫︁
J0

>

1 2λY

;

and

if

0

<

δ

<

π

with

θ

>

(δ/8)-neighborhood of πZ (when χ = 1) or

π 8

,

then

π 2

+

πZ

the interval θJ0 of length δ < π intersects the (when χ = χ˜) in at most two subintervals of

total

length

at

most

2

·

δ 4

=

δ 2

,

leaving

measure

at

least

1 2λY

in v on which the integrand is at least

sin2(δ/8)

≥

(︁ δ )︁2
4π

=

θ2 16π2λY2

>

1 1024λ2Y

,

giving

∫︁
J0

≫

λY−3.

Hence Sχ(t) ≫ eλY λY−3 ≍ uY λY−2 ≫ L0.38

in all cases.

Next suppose

L50 ln B

<

|t|

≤

Rw2 in,

and set H

:=

L10

(so |t|

>

3H ,

and β˜

∈

R lies out-

side | Im(z) − t| ≤ 2H). Since ln(︁DSK,1(Rw2 in + 2H + 4))︁

B

1 2

(1−αY

)−

ν1 4

= eλY /2B−ν1/4

≤ B−0.24ν1, Proposition 7.1(2)

=

cLP ln B 800 L2

+

O(L0.35)

and Part (1) at σ =

≤

cLP ν1

and

αY , ν = ν1

yield

⃓∑︁ ⃓ B0.5<p≤B

χ(p)p−αY

−it

ln

p⃓⃓

≪

(ln B)2 L22

(︁B−0.24ν1

ln

B

+

B1−αY (ln B)2L−10)︁

≪

L−5 ln B,

so

Abel

summation

gives

∑︁
B0.5<p≤B

Re(χ(p)p−αY

−it)

=

O(L−5)

while

∑︁
B0.5<p≤B

p−αY

≥

1 ∑︁

ln p

ln B p∈J∗ pαY +1

= uY , giving Sχ(t) ≥

1 2

uY

≫ L0.39.

Combining the χ = 1 bound with

Lemma 8.4(ii)–(iv) and Part (2) yields I(Y, S; S) = Ipure(Y ; S)(︁1 + O(Rw−i2n))︁, proving (3).

□

9.3. Montgomery Zero-Density Counts and Clean Progression Equidistribution.

Proposition

9.3

(Zero-Density

Counts

and

Clean

Progression

Equidistribution).

Set

c4

:=

1 2

c3

>

0.

For all sufficiently large N and every ℓ ∈ Pgen:

(1)

|Emed| ≤ e200L0.005 ,

|Qmed| ≤ 128e200L0.005 ,

|Pggeonod|

=

(︁

1 2

−

o(1))︁

B ln B

,

and

|Ehi| ≤ e14L0.345 .

(2) Uniformly for all integers 1 ≤ q ≤ Qmax divisible by no conductor d0 in Emed∪Ehi, all r0 ∈ Z with

gcd(r0, q) = 1, all Som ⊆ J∗ with |Som| ≤ 2L, and all Y, S > 0 with Rwin := Y /S ∈ [K10.8, K11.7]

and

uY

:=

ln Y ln B

∈

[

1 2

u,

2u],

Σ(Y, S; q, r0, Som)

=

q φ(q)

I (Y ,

S;

Stot)(︁1

+

O(e−c4L0.38

))︁.

Proof. (1)

Apply Proposition

7.1(3)

at σ

:=

1 − ν0

(

2(1−σ) σ

≤

2.05L−0.355)

and

T

:=

T∗

=

e(3.5κ+o(1))L0.35 : at Q := B64, ln(Q2T∗) = (128κ + o(1))L0.36 < 90L0.36 gives |Emed| ≤ e200L0.005 ,

|Qmed| ≤ 128e200L0.005 ,

and

|Pggeonod|

=

(

1 2

−

o(1))

B ln B

by

Proposition

7.1(1);

at

Q :=

Qmax

= e3L0.70 ,

ln(Q2T∗) = (6 + o(1))L0.70 gives |Ehi| ≤ e14L0.345 .

(2) Set J′ := J∗ \ Stot (|Stot| ≤ 3L). By Lemma 8.4(i) and character orthogonality mod-

ulo

q,

replacing

WY,S

by

W˜︂Y,S

yields

the

principal-character

main

term

q φ(q)

I

(Y

,

S;

Stot)

plus

q φ(q)

∑︁
χ≠ χ0

χ(r0)

∑︁
n

sqfree

J ′ -smooth

χ(n)W˜︂Y,S (n).

At most one non-principal character χ mod q

is

induced

by

χ˜,

and

its

contribution

has

relative

error

≪

Rwin√︁ϕ′′(αY

)e−c3L0.38

+ e−

1 2

Rw0.i6n

≪

e−c4L0.38

by Lemma 8.4(iii)–(iv) and Lemma 9.2(2)–(3).

48

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

Let X ′ be the remaining non-principal characters χ mod q. Since q2B2 = e(6+o(1))L0.70 < e−0.31Y ,

every squarefree J′-smooth n ∈ supp(W˜︂Y,S) (n = p1 · · · pk, p1 < · · · < pk) factors uniquely as

n = m1m2m3, where m1 = p1 · · · pa ∈ (q, qB] is the shortest prefix > q (qa := pa ∈ J ′), m2 =

pa+1 · · · pb ∈ (q, qB] is the shortest suffix-prefix > q (qb := pb ∈ J ′, qb > qa), and m3 = pb+1 · · · pk

is squarefree J>′ qb-smooth (J>′ qb := {p ∈ J ′ : p > qb}).

Putting

Aqa (s, χ)

:=

∑︁
m1

χ(m1)m−1 s

and

Bqa,qb (s, χ)

:=

∑︁
m2

χ(m2)m2−s,

Mellin

inversion

and

Lemma

8.4(iv)

(using

|Aqa |, |Bqa,qb |

≤

ζJsf′ (αY ) = eO(L0.39) and |X ′| < φ(q)) restrict the sum over χ ∈ X ′ and qa < qb to |t| ≤ Rw2 in up

to

O(︁

q φ(q)

e−

1 3

Rw0.i6n

I

(Y

,

S

;

Stot

))︁.

For fixed qa ∈ J ′, every summand m1 = qam′1 ∈ (q, qB] of Aqa

satisfies 1 ≤ m′1 ≤ q and gcd(m1, q) = 1 (since J′ ∩ supp(q) = ∅), so m1 → ↦ m1 mod q injects into (Z/qZ)∗; hence Aqa has at most φ(q) summands, each satisfying m1−2αY ≤ q−2αY , and character

orthogonality

modulo

q

yields

∑︁
χ

mod

q

|Aqa (αY

+

it, χ)|2

=

φ(q)

∑︁
m1

m1−2αY

≤ φ(q)2q−2αY

(and

identically

∑︁
χ

mod

q

|Bqa,qb (αY

+ it, χ)|2

≤

φ(q)2q−2αY ).

By

Cauchy–Schwarz,

q φ(q)

∑︁
χ∈X ′

|Aqa (αY

+

it, χ)| |Bqa,qb (αY

+ it, χ)| ≤ φ(q)q1−2αY

≤ q2(1−αY ) ≤ eO(L0.34L2)

(while

q φ(q)

≥ 1).

Meanwhile, for χ ∈ X ′ (induced by primitive χ∗ mod d0 with d0 | q, 1 < d0 ≤ Qmax, χ∗ ̸= χ˜,

and χ∗ ∈/ Emed ∪ Ehi) and |t| ≤ Rw2 in, put H := L10 and ν := ν1 if d0 ≤ DSK,1, or ν := ν0

if d0 > DSK,1.

Since

Rw2 in + 2H

≤

T∗,

ln(DSK,1(Rw2 in + 2H + 4))

≤

cLP ν1

,

and

B

1 2

(1−αY

)−

ν0 4

=

eλY /2B−ν0/4

=

e−(

κ 4

−o(1))L0.005

,

L(z, χ∗)

is

zero-free

on

{Re(z)

≥

1−

ν,

| Im(z)

−

t|

≤

2H },

and

Lemma

9.2(1)

and

Abel

summation

give

⃓∑︁ ⃓ x<p≤B

χ∗

(p)p−αY

−it⃓ ⃓

≪

L−4

uniformly

for

x

∈

[B0.5, B].

Putting

B∗

:=

B1−1/(4λY ):

if

qb

≤

B∗,

then

|LJsf>′ qb (αY

+ it, χ)|

≪

exp(︁−

4 9

∑︁
B∗<p≤B

p−αY )︁ζJsf′ (αY )

≤

e−0.08uY ζJsf′ (αY )

since

∑︁
B∗<p≤B

p−αY

= (1 − e−1/4 + o(1))uY

> 0.2uY ; if qb > B∗, bounding

|LsJf>′ qb (αY

+ it, χ)| ≤ ζJsf>′ qb (αY ) omits all p ∈ J ′ ∩ (B0.5, B∗],

where

∑︁
p∈J′, p≤B∗

p−αY

≥ (e−1/4 −

o(1))uY > 0.7uY , again giving ≪ e−0.08uY ζJsf′ (αY ) ≤ e−0.04uζJsf′ (αY ). Multiplying by |J ′|2 ≤ B2,

∫︁ Rw2 in
−Rw2 in

|M˜︂Y,S (αY

+ it)| dt

≪

RwinY αY −1

(Lemma

8.4(iii)),

and

eO(L0.34L2)

leaves

relative

error

≪ e−0.03u = o(e−c4L0.38 ).

□

9.4. Discrete Gaussian 1-Point and 2-Point Moments.

Lemma 9.4 (Uniform Discrete Gaussian 1-Point and 2-Point Smoothness Upper Bounds). Let

A, B, U, m, P0, L0 ≥ 4 be integers with m > 2A and U ≥ 4B4, let ℓ ≤ B be a rational prime with gcd(P0, ℓ) = 1, let J∗ be a finite set of rational primes ≤ B coprime to P0, and let f (0) ∈ Z[X]

satisfy gcd(f (0)(a), P0) = 1 for all a ∈ Z and f (0)(m) ̸≡ 0 (mod q) for all q ∈ J∗. Define

S1, S0, u¯1, u¯0, BU , PG, and fu(X) := f (0)(X) + P0ℓ(X − m)(u0 + u1X) as in Sections 8.2–8.3. Let

R = {(qν, rν)}kν=1 (0 ≤ k ≤ 2) have distinct primes qν ∈ J∗ \ {ℓ} and rν ∈ {0, . . . , qν − 1} \

{m mod qν},

and

set

QR

:=

∏︁k
ν=1

qν

(Q∅

:=

1)

and

ER

:=

{u

∈

Z2

:

∀(q, r)

∈

R, fu(r)

≡

0

√︂

(mod q)}. For a ∈ [1, A] ∩ Z, set S(a) := S02 + a2S12, S1∗(a) := P0ℓ|a − m|S(a), µex(a) :=

|f (0)(a)

+

P0ℓ(a

−

m)(u¯0

+

au¯1)|,

εℓ(a)

:=

1ℓ∈J∗, f (0)(a)≡0

(mod

ℓ),

Qhit(a)

:=

∏︁
(q,r)∈R, a≡r

(mod

q) q,

Qpre(a) := ℓεℓ(a)Qhit(a), Y (a) := µex(a)/Qpre(a), J (a) := {p ∈ J∗ : p ∤ Qpre(a)}, and E(a) := {u ∈

Z2 : fu(a) ̸= 0 and |fu(a)| is squarefree J∗-smooth}. Then:

(1) PG(Z2 \ BU ) ≤ 4e−πL40 and PG(ER) = QR−1(︁1 + O(e−U ))︁ > 0. (2) For every integer a ∈ [1, A] with µex(a) ≥ 4L30S1∗(a) and every α1 ∈ (0, 1],

PG[E(a) | ER]

≪

(︃ µex(a)B )︃1−α1 Y (a)α1−1 UA

∏︂ (1 + p−α1 ) + e−0.5L06 .

p∈J (a)

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

49

(3) For all distinct integers a, a′ ∈ [1, A] with µex(a) ≥ 4L30S1∗(a) and µex(a′) ≥ 8L30S1∗(a) and all α1, α2 ∈ (0, 1],

PG[E(a) ∩ E(a′) | ER]

≪

(︃ µex(a)B )︃1−α1 (︃ µex(a′)QRB )︃1−α2

UA

U

· Y (a)α1−1Y (a′)α2−1ζJsf(a)(α1)ζJsf(a′)(α2) + e−0.5L60 .

Proof. First record two elementary one-dimensional Gaussian estimates. For µ0 ∈ R, integers

M ≥ 1 and c, and real σ ≥ 2M , putting τ := σ/M ≥ 2 and θ := (µ0 − c)/M , Poisson summation

gives

∑︁
n≡c

(mod

M ) e−π(n−µ0)2/σ2

=

τ

∑︁
h∈Z

e−2πihθ−πh2τ

2

=

σ M

(1

+

δ)

with

|δ|

≤

2

∑︁∞
h=1

e−πh2τ

2

≤

3e−π(σ/M )2

<

1 4

.

For σ

≥M

(τ

= σ/M

≥ 1) and Λ ≥ 1,

every n = c + jM

with |n − µ0| > Λσ

obeys π(j − θ)2/τ 2 > 3Λ2 + 0.14(j − θ)2/τ 2, so monotonicity on j ≤ ⌊θ⌋ and j ≥ ⌊θ⌋ + 1 yields

M σ

∑︁
n≡c

(mod

M ), |n−µ0|>Λσ

e−π(n−µ0)2/σ2

≤

e−3Λ2

(︁

2 τ

+

√︁π/0.14)︁

<

7e−3Λ2 .

(1) For ν ∈ {0, 1}, every n ∈ Z \ [1, 2u¯ν] satisfies |n − u¯ν| = u¯ν + r with r ∈ Z≥0, so (n − u¯ν)2 ≥

L40Sν2 + r2

and

∑︁
n∈/[1,2u¯ν

]

e−π(n−u¯ν

)2 /Sν2

≤

2e−πL04

∑︁∞
r=0

e−πr2/Sν2

=

e−πL40 (Zν + 1)

<

2Zν e−πL04 ;

summing over ν = 0, 1 gives PG(Z2 \ BU ) ≤ 4e−πL40. For each (q, r) ∈ R, since q ∈ J∗ \ {ℓ} and

r ̸≡ m (mod q), we have q ∤ P0ℓ(r − m), so fu(r) ≡ 0 (mod q) becomes u0 + ru1 ≡ cq (mod q) for a

unique cq ∈ {0, . . . , q−1}. By the Chinese remainder theorem, for each u1 ∈ Z, ER restricts u0 to one

class modulo QR; since QR ≤ B2 and U ≥ 4B4, we have S0/QR ≥ U A/B2 > 2 and π(S0/QR)2 >

πU 2/B4 ≥ (2) P√ut
and U/ 2

4πU > U ,
ℓ¯a := u¯0 + ≤ S˜1(a) ≤

so Poisson au¯1 and S˜1

summation over u0 gives (a) := S0S1/S(a); since 1

PG(ER)

=

Q−R1(︁1

+

O(e−U

))︁

>

0. √

≤ a ≤ A, we have U A ≤ S(a) ≤ 2

U

A

U . Completing the square in u1 under (u0, u1) ↦→ (ℓa, u1) := (La(u), u1) gives

(u0

− u¯0)2 S02

+

(u1

− u¯1)2 S12

=

(ℓa − ℓ¯a)2 S(a)2

+

(︁u1

−

u¯1

−

aS12 S(a)2

(ℓa

S˜1(a)2

−

ℓ¯a))︁2 .

Each (q, r) ∈ R imposes ℓa + (r − and fixing u1 mod q (given ℓa) if q |

a)u1 Qmiss

≡ cq (mod q), fixing ℓa ≡ cq (mod q) := QR/Qhit(a). Since S˜1(a)/Qmiss ≥ U

i/f(√q 2|BQ2)hi>t(a2)

and π(S˜1(a)/Qmiss)2 ≥ 2πU , Poisson summation over u1 and (1) yield PG[La(u) = ℓa | ER] =

1ℓa≡chit(a)

(mod

Qhit(a))

Qhit (a) S(a)

e−π(ℓa−ℓ¯a

)2

/S

(a)2

(︁1

+

O(e−U ))︁

for

an

integer

chit(a).

Terms with |ℓa −

ℓ¯a| > L30S(a) contribute ≪ e−3L06. For |ℓa − ℓ¯a| ≤ L30S(a) and ℓa ≡ chit(a) (mod Qhit(a)), since

|P0 ℓ(a−m)(ℓa −ℓ¯a )|

≤

L03S1∗(a)

≤

1 4

µex(a),

fu(a)

has

nonzero

sign

s(a)

:=

sgn(f (0)(a)+P0ℓ(a−m)ℓ¯a),

Qpre(a) divides n := s(a)fu(a) ≥ 1, and n˜ := n/Qpre(a) runs injectively in one class r0 mod q˜1

(q˜1

:=

P0ℓ1−εℓ(a)|a − m|)

with

width

S˜︁1

:=

S1∗(a)/Qpre(a)

satisfying

Qhit (a) S(a)

=

q˜1 . S˜︁1

On E(a), n˜

is squarefree J(a)-smooth, forcing gcd(n˜, q˜1) = 1 (every p ∈ J(a) is coprime to P0; p | |a − m|

would give f (0)(m) ≡ fu(a) ≡ 0 (mod p); p = ℓ with εℓ(a) = 0 would give fu(a) ≡ f (0)(a) ≢ 0

(mod ℓ)), so n˜ is squarefree J1′ -smooth for J1′ := {p ∈ J(a) : p ∤ q˜1}. Since Y (a)/S˜︁1 ≥ 4L03 > 1,

S˜︁1/q˜1

=

S(a)/Qhit(a)

≥

U A/B2

>

e0.62B,

and

q˜1B
S˜︁1

≤

µex(a)B UA

Y (a)−1,

Lemma

9.1(1)

yields

(2).

(3) Put ∆ := |a′ − a| ∈ [1, A − 1]. The map u → ↦ (ℓa, ℓa′) := (La(u), La′(u)) is a bijection

of Z2 onto {(ℓa, ℓa′) ∈ Z2 : ℓa′ ≡ ℓa (mod ∆)} (with u1 = (ℓa′ − ℓa)/(a′ − a)), and scaling

the second square in (2) by a′ − a gives

(u0−u¯0)2 S02

+

(u1−u¯1)2 S12

=

(ℓa−ℓ¯a)2 S(a)2

+

(ℓa′ −ℓ¯a′|a(ℓa (∆S˜1(a))2

))2

,

where

ℓ¯a′|a(ℓa)

:=

ℓ¯a′

+

S02 +aa′ S12 S(a)2

(ℓa

−

ℓ¯a).

Put

∆′

:= ∆/ gcd(∆, Qhit(a′)),

Qfree

:=

∏︁
(q,r)∈R,

q∤Qhit(a)Qhit(a′)

q,

and M2 := ∆′Qhit(a′)Qfree. For each (q, r) ∈ R with qe ∥ ∆ (e ≥ 0): if q | Qhit(a) and q ∤ Qhit(a′),

then e = 0, q ∤ M2, and the condition is ℓa ≡ cq (mod q); if q ∤ Qhit(a) and q | Qhit(a′), then

e = 0, q ∥ M2, and ℓa′ ≡ cq (mod q); if q | gcd(Qhit(a), Qhit(a′)), then e ≥ 1, qe ∥ M2, and ℓa ≡ cq

(mod q) with ℓa′ ≡ ℓa (mod qe); if q | Qfree, then r ̸≡ a, a′ (mod q), so given ℓa, ℓa + (r − a)u1 ≡ cq

50

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

(mod q) fixes one class of u1 mod q, hence one class of ℓa′ = ℓa + (a′ − a)u1 mod qe+1 (with

qe+1 ∥ M2). By CRT, ER holds if and only if ℓa ≡ chit(a) (mod Qhit(a)) and ℓa′ ≡ c2(ℓa) (mod M2).

Since

σ2

:=

∆S˜1(a) M2

=

gcd(∆,Qhit(a′)) Qhit (a′ )Qfree

S˜1(a)

≥

S˜1(a) QR

≥

√U 2B2

> e0.62B

>2

and

πσ22

≥

2πU ,

Poisson

summation gives

PG[︁La′ (u)

=

ℓa′

⃓ ⃓

La(u)

=

ℓa,

ER]︁

= 1ℓa′ ≡c2(ℓa)

(mod

M2)

M2 ∆S˜1(a)

e−π(ℓa′

−ℓ¯a′ |a (ℓa

))2

/(∆S˜1

(a))2

(︁1

+

O(e−U ))︁.

Fix ℓa ≡ chit(a) (mod Qhit(a)) with |ℓa − ℓ¯a| ≤ L30S(a).

Since 0

<

S02 +aa′ S12 S(a)2

≤

2 and |a′ −

m|

<

m

<

2(m − A)

≤

2|a − m|,

we

have

|P0ℓ(a′ − m)(ℓ¯a′|a(ℓa) − ℓ¯a′ )|

≤

4L03S1∗(a)

≤

1 2

µex

(a′)

and S2∗(a, a′) := P0ℓ|a′ − m|∆S˜1(a) ≤ 2S1∗(a), so s(a′) := sgn(f (0)(a′) + P0ℓ(a′ − m)ℓ¯a′) gives

µ2

:=

s(a′)(f (0)(a′) + P0ℓ(a′ − m)ℓ¯a′|a(ℓa))

≥

1 2

µex(a′).

Terms

with

|ℓa′

− ℓ¯a′|a(ℓa)|

>

L30∆S˜1(a)

have

conditional probability ≪ e−3L06. On |ℓa′ −ℓ¯a′|a(ℓa)| ≤ L03∆S˜1(a) and ℓa′ ≡ c2(ℓa) (mod M2), we have

n′

:=

s(a′)fu(a′)

≥

1 2

µ2

>

0,

Qpre(a′)

|

n′,

and

n˜′

:=

n′/Qpre(a′)

runs

injectively

in

one

class

r0′

∈

{1, . . . , q˜2} mod q˜2 := P0ℓ1−εℓ(a′)|a′ − m|∆′Qfree, with Y˜︁2 := µ2/Qpre(a′), S˜︁2 := S2∗(a, a′)/Qpre(a′),

and

M2 ∆S˜1(a)

=

q˜2 . S˜︁2

Put G := gcd(r0′ , q˜2) ≥ 1:

on

E(a′),

G = gcd(n˜′, q˜2)

must be

squarefree

J (a′)-

smooth (else the sum is 0), and nˆ′ := n˜′/G ≥ 1 lies in the coprime class (r0′ /G) mod (q˜2/G) and is

squarefree J2′ -smooth for J2′ := {p ∈ J(a′) : p ∤ q˜2} (if p ∈ J(a′) divided both nˆ′ and q˜2, then p | G and

p2 | n˜′). Since (Y˜︁2/G)/(S˜︁2/G) = µ2/S2∗(a, a′) ≥√µ4Sex1∗((aa′)) ≥ 2L30 > 1 (giving 0.15(Y˜︁2/S˜︁2)2 ≥ 0.6L60),

(S˜︁2/G)/(q˜2/G)

=

σ2

>

e0.62B,

and

q˜2B
S˜︁2

=

B σ2

≤

2 µex(a′)QRB U

Y

(a′)−1,

Lemma

9.1(1)

applied

to

nˆ′

gives

conditional

probability

≪

(︁ µex(a′)QRB
U

)︁1−α2 Y

(a′)α2−1ζJsf(a′)(α2)

+

e−0.5L60 ,

which

combined

with

(2) and PG[|La(u) − ℓ¯a| > L03S(a) | ER] ≪ e−3L60 proves (3).

□

For ℓ ∈ Pgen, i ∈ {1, 2}, and a ∈ A∗, set q˜i(0)(a) := P0ℓ|a − m|, S0(a) := J∗ ∩ supp(|a − m|), and

Zi(0)(a)

:=

q˜i(0) (a) φ(q˜i(0)(a))

I

(︁µi

(a),

S1∗,i

(a);

{ℓ}

∪

S0

(a))︁.

Given

Ri

=

{(qν , rν )}kνi=1

(0

≤

ki

≤

2)

with

distinct

qν ∈ J∗ \ {ℓ} and rν ∈ {0, . . . , qν − 1} \ {m mod qν}, define ERi, QRi, Qhit(i, a), Qpre(i, a), and Ei(a)

as

in

Lemma

9.4

applied

to

fi(0),

and

set

Φi(a; Ri) :=

Ipure (µi

(a)/Qpre(i,a); supp(Qpre Ipure(µi(a);∅)

(i,a)))

.

Call

a ∈ A∗

1-clean (for (i, Ri)) if no conductor d0 in Emed ∪ Ehi divides P0ℓ|a − m|QRi; call (a, a′) ∈ (A∗)2

2-clean if |a′ − a| > ∆close, ℓ2 ∤ (a′ − a), qν2 ∤ (a′ − a) for all (qν, rν) ∈ Ri, and no conductor d0 in

Emed ∪ Ehi divides P0ℓ|a − m||a′ − m||a′ − a|QRi.

Lemma 9.5 (Gaussian 1-Point and 2-Point Bounds and Clean Asymptotics). For all sufficiently large N , every ℓ ∈ Pgen, i ∈ {1, 2}, and Ri as above, under u ∼ PG: (1) PG(Z2 \ BU ) ≤ 4e−πL40, PG(ERi) = Q−R1i (︁1 + O(e−U ))︁, and uniformly for all a ̸= a′ ∈ A∗,

PG[Ei(a) | ERi ] Zi(0)(a)

≪

e2L0.34L2 Φi(a; Ri),

PG[Ei(a) ∩ Ei(a′) | ERi ] Zi(0)(a)Zi(0)(a′)

≪

e4L0.34L2 Φi(a; Ri)Φi(a′; Ri).

(2) Suppose qν ∈ J∗◦ \ {ℓ} for all (qν, rν) ∈ Ri. If a ∈ A∗ is 1-clean, then PG[Ei(a) | ERi] = Zi(0)(a)Φi(a; Ri)(︁1 + O(K1−0.90))︁. If (a, a′) ∈ (A∗)2 is 2-clean, then

PG[Ei(a) ∩ Ei(a′) | ERi ] = Zi(0)(a)Zi(0)(a′) γ(a, a′) Φi(a; Ri)Φi(a′; Ri)(︁1 + O(K1−0.90))︁.

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

51

Proof. (1) Evaluate Lemma 9.4(1)–(3) at α1 := αY1(a) and α2 := αY1(a′) where Y1(c) :=

µeix(c)/Qpre(i, c):

since

ln(︁

µiex(a)B UA

)︁,

ln(︁

µei x (a′ )QRi U

B

)︁

≤

(1 + o(1))L0.70

and

1 − αY1(c)

=

(0.39+o(1))L2 ln B

with

0.39 κ

<

0.57

<

2,

Lemma

9.2(2)–(3)

gives

both

upper

bounds

in

(1).

(2) Fix a ∈ A∗ and put Qfree := QRi/Qhit(i, a). As in Lemma 9.4(2), PG[La(u) = ℓa | ERi] =

1ℓa≡chit

(mod

Qhit

(i,a))

Qhit(i,a) S(a)

e−π(ℓa

−ℓ¯a

)2

/S

(a)2

(1

+

O(e−U )).

As ℓa traverses chit + Qhit(i, a)Z, n˜ :=

si(a)fi,u(a)/Qpre(i, a) traverses a single residue class r1 mod q˜1 with q˜1 := P0ℓ1−εℓ(i,a)|a − m|, mean

Y1 := Y1(a), and width S1,eff

:= S1∗,i(a)/Qpre(i, a), satisfying

Qhit(i,a) S(a)

=

q˜1 S1,eff

and gcd(r1, q˜1) = 1:

indeed, gcd(fi,u(a), P0) = 1 and gcd(fi,u(a), |a − m|) = gcd(k0(i)N, |a − m|) = 1 (where k0(1) := k0,

k0(2) := k0′ ), while if εℓ(i, a) = 0 then fi,u(a) ≡ fi(0)(a) ≢ 0 (mod ℓ) and ℓ ∤ Qpre(i, a) give ℓ ∤ r1, and

if εℓ(i, a) = 1 then i = 1 and a ≡ rj ̸≡ m (mod ℓ), so ℓ ∤ q˜1 = P0|a − m| while any n˜ divisible by ℓ is

excluded from E1(a) by ℓ ∈ supp(Qpre(1, a)). Because {n˜ ≤ 0} forces |n˜ − Y1| ≥ Y1 ≥ K10.89S1,eff and has probability O(e−πK11.78), we have

PG[Ei(a) | ERi ] = (︁1 + O(e−U ))︁ Σ(︁Y1, S1,eff ; q˜1, r1, supp(Qpre(i, a)))︁ + O(︁e−πK11.78 )︁.

When a is 1-clean, Proposition 9.3(2), Lemma 8.2(3), and Lemma 9.2(2)–(3) yield the 1-clean

asymptotic.

For a′ ̸= a, put ∆ := |a′ − a|, Qboth := gcd(Qhit(i, a), Qhit(i, a′)), and Q∗free := Qfree/

gcd(Qfree, Qhit(i, a′)). Conditioned on ERi and La(u) = ℓa (|ℓa − ℓ¯a| ≤ L03S(a)), n˜′ :=

si(a′)fi,u(a′)/Qpre(i, a′)

traverses

a

class

r2(ℓa)

mod

q˜2

with

q˜2

:=

P0ℓ1−εℓ(i,a′)|a′

−

m|

∆ Qboth

Qf∗ree

≤

Qmax, mean Y2(ℓa) := µicond(a′ | ℓa)/Qpre(i, a′), width S2,eff := S2∗,i(a, a′)/Qpre(i, a′), prefac-

tor

Qfree S˜1(a)

=

, q˜2
S2,eff

and

{n˜′

≤

0} tail

O(e−πK11.68 ) (note

that for arbitrary a′

≠

a,

dividing

by any squarefree (J∗ \ supp(Qpre(i, a′)))-smooth G := gcd(r2(ℓa), q˜2) ≤ AB3 and apply-

ing Lemma 9.1(2) + Lemma 9.2(2) gives G−(1−αY2(ℓa)/G)Ipure(Y2(ℓa)/G; ·) ≪ GαY2(ℓa)/G−αY2(ℓa)

Ipure(Y2(ℓa); ·) ≪ Ipure(Y2(ℓa); ·) and hence conditional probability ≪ e2L0.34L2 Zi(0)(a′)Φi(a′; Ri)).

When (a, a′) is 2-clean, inspect p | q˜2 across |ℓa − ℓ¯a| ≤ L03S(a) satisfying Ei(a): (i) p | P0|a′ − m|

never divides r2(ℓa); (ii) if p = ℓ | q˜2, then ℓ ∤ r2(ℓa) unless i = 1, εℓ(1, a) = εℓ(1, a′) = 1, and

ℓ | ∆, where ℓ | r2(ℓa) defines one class ℓa ≡ cbℓ ad (mod ℓ) (on which E1(a′) = ∅) of probability

O(ℓ−1)Z1(0)(a)Φ1(a; R1)

by Proposition

9.3(2) modulo

q˜1ℓ;

(iii)

for

p|

∆ Qboth

with p ∤ P0ℓ|a′ − m|,

we have fi,u(a′) ≡ fi,u(a) (mod p) and p ∤ Qpre(i, a)Qpre(i, a′), so p ∈/ J∗ never divides r2(ℓa) under

Ei(a)

(producing

γ(a, a′)

from

p

∈

Pmid

and

∏︁
p|∆, p>B0.5, p∈/J∗

p p−1

=

1 + O(L0.08 B −0.5 )

from

p

>

B0.5

outside

J∗),

while

excluding

{p | n˜}

for

each

of

the

< 3L0.08

primes

p ∈ J∗

dividing

∆ Qboth

removes

probability ≪ p−αsZi(0)(a)Φi(a; Ri) (via Proposition 9.3(2) on n˜/p mod q˜1) and costs relative error

≪ L0.08e2L0.34L2 B−0.5αs ≪ B−0.49; (iv) for each of the ≤ 2 primes p | Qf∗ree with p ∤ P0ℓ|a′ − m|∆,

p | r2(ℓa) defines one bad class ℓa ≡ cbpad (mod p) of probability ≪ p−αsZi(0)(a)Φi(a; Ri) under

Ei(a), again costing O(B−0.49). Applying Proposition 9.3(2) to each surviving ℓa yields the 2-clean

asymptotic.

□

10. Centered Gram Concentration, Stopping-Time Peeling, and Spectral Positivity

For

a

∈

IS ∩ A∗

(S

∈

Sint),

set

π0(a)

:=

1 (2d+1)|IS ∩A∗|

(so

∑︁
a∈A∗

π0(a)

=

1)

and

weq(a)

:=

Z1(0)

π0(a) (a)Z2(0)

(a)

.

For

(u, v)

∈

Z2 × Z2,

write

(f1, f2)

:=

(f1,u, f2,v),

Fmed

:=

{(i, q, r)

∈

Fall

:

q

∈

Qmed},

F ◦ := Fall \ Fmed, Fi◦ := {(i′, q, r) ∈ F ◦ : i′ = i}, zq(a) := qαs/21a≡r (mod q) for q = (i, q, r),

ℓ(t) := (ℓ1(t), ℓ2(t))T ∈ R2d (indexed by arch := {1, . . . , 2d}), and r◦(a) := (︁1, (zq(a))q∈F◦, ℓ(a/A))︁T

indexed

by

I◦

:=

{0} ⊔ F ◦

⊔ arch.

Set

Cˆ︁

:=

∑︁
a∈S1ra2w

weq(a)

and

H˜︁ ◦

:=

∑︁
a∈S1ra2w

weq(a)r◦(a)r◦(a)T

.

52

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

Define the universal index set Fu◦niv := {l1, . . . , ld} ⊔ {(i, q, r) : i ∈ {1, 2}, q ∈ J∗◦ \ {ℓ}, 0 ≤ r < q, r ≢

m (mod q)} and Iu◦niv := {0} ⊔ Fu◦niv ⊔ arch. Using mq(a), dq(a), cq(a), p¯(qi,)q′(a) from Lemma 9.2(2),

set µ(a) := (︁1, (mq(a))q∈Fu◦niv, ℓ(a/A))︁T , let U˜︁ (a) equal µ(a)µ(a)T except (U˜︁ (a))q,q := dq(a) and

(U˜︁ (a))q,q′ := mq(a)mq′(a) − 1i=i′cq(a)cq′(a) (q ̸= q′), let U˜︁ ex(a) equal U˜︁ (a) except (U˜︁ ex(a))q,q′ :=

1 qq′

p¯q(i,)q′

(a)

when

i

=

i′

and

q

≠

q′,

set

U˜︁

:=

∑︁
a∈A∗

π0(a)U˜︁ (a)

and

U˜︁ ex

:=

∑︁
a∈A∗

π0(a)U˜︁ ex(a),

and

(restricting to I◦) put A˜︁◦ := H˜︁ ◦ − Cˆ︁U˜︁ ex. Define M0 := 1, Mq := q−αs/2, Mν := L0 (ν ∈ arch), and

Mα,β := MαMβ except Mq,q := 1; set Erel := exp(−0.15L0.06L2), τdiag := Er1e/l4 = e−0.0375L0.06L2 , and

δpeel := Er1e/l8 = e−0.01875L0.06L2 .

Proposition 10.1 (Gram Concentration, Stopping-Time Peeling, and Spectral Positivity). For all

sufficiently large N and every ℓ ∈ Pggeonod, under (u, v) ∼ PG ⊗ PG:

(1) We have E[Cˆ︁] = 1 + O(K1−0.90) and Var(Cˆ︁) ≪ L−0.30. For every (α, β) ∈ Iu◦niv × Iu◦niv except pairs of distinct q = (i, q, r) ≠ q′ = (i′, q′, r′) with q = q′, letting Eα,β be the event that

{α, β} ∩ Fu◦niv ⊆ F ◦ (so P(Eα,β) > 0), we have E[︁(A˜︁◦α,β)2 | Eα,β]︁ ≤ Mα2,βErel.

(2)

With

probability

1 − o(1)

≥

1 2

,

we

have

(u, v)

∈

BU2 ,

and

there

exists

F∗

⊆

F ◦ ∩ Fclean

containing

{l1, . . . , ld} such that the matrix Ht∗rue of Lemma 7.4(3) (at αs and weq) is strictly positive

definite (with smallest eigenvalue ≥ L−3). In particular, such a pair (u, v) ∈ BU2 exists.

√

Proof.

Observe

first

that

for

every

integer

n

≥

3,

∑︁
h|n

h−1/2

≤ exp(9

ln n): this holds directly for

3 ≤ n < 16, and for n ≥ 16 with y := ln n > e,

⎛

⎞

∏︂ (1

−

p−1/2)−1

≤

8.4 exp⎝

∑︂

2p−1/2 + 2 ln n y−1/2⎠

≤

√ exp(2.2 + 6 y)

≤

√ exp(9 y).

ln y

p|n

5≤p≤y

(1) Fix (α, β) and put Ri := {(q, r) : (i, q, r) ∈ {α, β} ∩ Fu◦niv, q ̸= ℓ} (i ∈ {1, 2}; since ℓ ∈ Pggeonod implies ℓ ∈/ Qmed and Lemma 8.2(1) guarantees {l1, . . . , ld} ⊆ F ◦ deterministically for

all (u, v) ∈ Z2 × Z2, we have Eα,β = ER1 ∩ ER2), f∗(a) := rα◦ (a)rβ◦ (a), g∗(a) := f∗(a) − U˜︁αex,β,

ΠR(a)

:=

Φ1(a; R1)Φ2(a; R2),

and

Qpair

:=

∏︁
q∈{α,β}∩Fu◦niv

q

∈

[1, B2]

(with

f∗(a)

supported

on

a

single class a ≡ rpair (mod Qpair)). Then

2

E[︁(A˜︁◦α,β

)2

⃓ ⃓

Eα,β

]︁

=

∑︂

weq

(a)weq

(a′

)g∗

(a)g∗

(a′

)

∏︂

PG

[︁Ei

(a)

∩

Ei

(a′

)

⃓ ⃓

ERi

]︁.

a,a′∈A∗

i=1

Partition A∗ into O(d) cells A∗c according to which primes in supp(Qpair)∪{ℓ} are hit by a (including which rj mod ℓ when εℓ(1, a) = 1); on Ac∗, the product Mc | lcm(Qpair, ℓ) (1 ≤ Mc ≤ B3) of hit primes constrains a to a single class rc mod Mc, with ΠR(a) ≪ Mc1−αs and |g∗(a)|ΠR(a) ≪ McMα,β across all index types (since qαs/2 · q1−αs = q · q−αs/2 and qαs · q1−αs = q · 1), and Lemma 8.2(2)

gives

∑︁
a∈A∗c

π0(a)

≪

Mc−1

and

∑︁
a∈A∗

π0(a)|g∗(a)|ΠR(a)

≪

Mα,β .

Bound the diagonal a = a′ separately via Lemma 9.5(1)’s 1-point bound: using |g∗(a)| ≪

B2Mα,β, π0(a) ≪ (dAw)−1, and (Z1(0)(a)Z2(0)(a))−1 ≤ eL0.39L2 , the a = a′ terms contribute ≪

e4L0.34L2 B2(Aw)−1eL0.39L2 Mα2,β ≪ K1−0.48Mα2,β. Bound off-diagonal pairs (a, a′) ∈ A∗c × A∗c′ (a ≠ a′)

that fail 2-cleanliness via Lemma 9.5(1)’s 2-point bound (factor e8L0.34L2McMc′Mα2,β):

(a)

0

<

|a′ − a|

≤

∆close

has

∑︁
a′

π0(a′)

≪

∆close/Mc′ +1 Aw

≪

Mc−′ 1K1−0.49,

contributing

≪

K1−0.48Mα2,β ;

(b) p2 | (a′ − a) for some p | Qpairℓ has lcm(Mc′ , p2) ≥ pMc′ , contributing ≪ e8L0.34L2 B−0.5Mα2,β ≪

B−0.49Mα2,β ;

(c) if (χ∗ mod d0) ∈ Emed divides P0ℓ|a − m||a′ − m||a′ − a|Qpair, then gcd(d0, Qpairℓ) = 1 (since

ℓ ∈ Pggeonod and qν ∈ J∗◦), so d0/ gcd(d0, P0) ≥ DS0.K99,1 divides |a−m||a′−m||a′−a|, forcing a divisor

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

53

hν ≥ DS0.K33,1 of some Mν ∈ {|a − m|, |a′ − m|, |a′ − a|}; taking the shortest prefix h0 > DS0.K33,1

of hν , if h0 ≤ B10 then gcd(h0, Mc′ ) = 1 gives ∑︁ π0 ≪ Mc−′ 1h0−1 ≤ Mc−′ 1DS−K0.,1165h0−1/2, while if

h0 > B10 then p := P +(h0) > B9 gives ∑︁ π0 ≪ Mc−′ 1p−1 + (Aw)−1 ≪ Mc−′ 1B−9; multiplying by

|Emed| ≤ e200L0.005 ,

∑︁
h0|d0

h0−1/2

≤

e72L0.18 ,

ω(d0) ≪ L0.36,

and

e8L0.34L2

yields

≪ DS−K0.,115Mα2,β ;

(d) if (χ∗ mod d0) ∈ Ehi divides P0ℓ|a − m||a′ − m||a′ − a|Qpair, then d0/ gcd(d0, P0ℓQpair) > B60

forces a divisor hν > B20 of Mν; taking its shortest prefix h0 > B10, if h0 ≤ B20 then

lcm(Mc′ , h0) ≥ Mc′ h0/B3 gives ∑︁ π0 ≪ Mc−′ 1B3h0−1 ≤ Mc−′ 1B−2h−0 1/2, while if h0 > B20 then p := P +(h0) > B10 gives ∑︁ π0 ≪ Mc−′ 1p−1 + (Aw)−1 ≪ Mc−′ 1B−7; multiplying by

|Ehi|

≤

e14L0.345 ,

∑︁
h0|d0

h0−1/2

≤

e16L0.35 ,

ω(d0)

≪

L0.70,

and

e8L0.34L2

yields

≪

B−1.9Mα2,β .

Applying Lemma 9.5(2) to all 2-clean pairs (and restoring the negligible 2-unclean pairs into the

main

sum)

yields

error

O(K1−0.90Mα2,β )

plus

∑︁
a,a′∈A∗

π0(a)π0(a′)g∗(a)g∗(a′)ΠR(a)ΠR(a′)γ(a, a′)2

(the

identical

1-point

split

gives

E[Cˆ︁]

=

1

+

O(K1−0.90),

and

expanding

γ(a, a′)2

−

1

=

∑︁
h>1

η(h)

1h|(a′−a), gcd(a−m,h)=1

with

η(h)

:=

∏︁ 2p−1
p|h (p−1)2

supported

on

squarefree

Pmid-smooth

h

gives

Var(Cˆ︁)

≪

∑︁
p>z0

p−2

+

K1−0.48

≪ L−0.30).

Expanding γ(a, a′)2

=

∑︁
h≥1

η(h)1h|(a′−a), gcd(a−m,h)=1,

the tail h > B0.5 takes the shortest prefix h0 ∈ (B0.5, B] of h, contributing

≪

Mα2,β

∑︂
h0∈(B0.5,B]

η(h0) h0

∏︂ (︁1
p∈Pmid

+

η(p))︁

≪

Mα2,β B−0.49

(since

∑︁
h0 >B 0.5

η(h0)h0−1

≤

B

−0.5

∏︁
p∈Pmid

(1

+

η(p))

≪

B−0.5(ln B)2

≪

B−0.495).

For

each

h

≤

B0.5

and rh mod h with gcd(rh − m, h) = 1, replace εℓ(1, a) in ΠR(a) by 1ℓ|Qpair, a≡rpair (mod ℓ) to form ΠR◦ (a): when ℓ ∤ Qpair, |ΠR(a) − ΠR◦ (a)| is supported on the d classes rj mod ℓ, and when ℓ | Qpair

it is supported on the d − 1 classes rj ≢ rpair (mod ℓ) (plus {a ≡ rpair (mod ℓ), a ≢ rpair

(mod Qpair/ℓ)} when Qpair > ℓ) where f∗(a) = 0 and |g∗(a)| ≪ Mα,β, changing J (h, rh) :=

∑︁
a∈A∗, a≡rh

(mod h) π0(a)g∗(a)ΠR(a)

by

O(︁

d ψ0(h)ℓαs

Mα,β

)︁

=

O(︁

Mα,β ψ0(h)

B

−0.49

)︁

via

Lemma

8.2(2).

By

definition of U˜︁ ex(a), f∗(a)Π◦R(a) = 1a≡rpair (mod Qpair)Qpair(U˜︁ ex(a))α,β, and Lemma 9.2(2) gives

|(U˜︁ ex(a + 1))α,β − (U˜︁ ex(a))α,β|

≪

Mα,β Aw

on each IS;

applying Lemma 8.2(2) at Mq

=

Qpair

gives

∑︁
a≡rh

(mod

h)

π0(a)f∗(a)ΠR◦ (a)

=

1 ψ0(h)

U˜︁αex,β

+

O(︁

Mα,β ψ0(h)

EBr

)︁,

while

inclusion–exclusion

over

supp(Qpair)

gives

∑︁
a≡rh

(mod h) π0(a)ΠR◦ (a)

=

1 ψ0(h)

(︁1

+

O(EBr

+

B

−0.49))︁.

Since

|U˜︁αex,β |

≪

Mα,β ,

the

main

terms

cancel

identically,

giving

|J(h, rh)|

≪

Mα,β ψ0(h)

EBr

;

summing

over

the

φ(h)

≤

ψ0(h)

classes

rh

and

h

≤

B0.5

yields

E[︁(A˜︁α◦ ,β)2

|

Eα,β ]︁

≪

Mα2,β EB2r

∑︁
h≤B0.5

η(h) ψ0(h)

≪

Mα2,β EB2r

=

o(Mα2,β Erel ).

(2)

Set

µ(E )

:=

∑︁
q∈E

q−αs

(E

⊆

F ◦),

µ∗

:=

e−0.07L0.06L2 ,

wi◦

:=

(q−αs/2 ln q)q∈Fi◦ ,

Fdiag

:=

{q

∈

F◦

:

|A˜︁◦q,q|

>

τdiag},

∆q(D)

:=

∑︁
a∈S1ra2w \S12 (D)

weq(a)zq(a)2,

and

Wdrop(D)

:=

∑︁
a∈S1ra2w \S12 (D)

weq(a).

Iterate D0 := Fmed ∪ (︁(Fmult ∪ Fshared) ∩ F ◦)︁ ∪ Fdiag and Dt+1 := Dt ∪ {q ∈ F ◦ \ Dt : ∆q(Dt) > δpeel}

(t ≥ 0), putting Dt◦ := Dt ∩F ◦. Define FA2 := ∑︁(α,β)(A˜︁◦α,β)2 over I◦ ×I◦ excluding (q, q) and (q = q′),

DA

:=

∑︁
q∈F ◦

q−αs (A˜︁◦q,q)2,

Fℓ2

:=

∑︁d
j=1

∑︁
q′∈F

◦,

q′̸=ℓ(A˜︁l◦j

,q′

)2,

Mmed

:=

∑︁
q∈F ◦

q−αs ∆q(Fmed),

and

Lmed

:=

∑︁d
j=1

∆lj

(Fmed).

Using

Lemma

9.5(1),

Proposition

9.3(1),

and

Part

(1):

(i)

E[µ(Fi◦)]

=

∑︁
q∈J∗

q−αs

+ O(B−0.45)

≤

(2 + o(1))u

and

E[∥wi◦∥22]

=

(1 + O(B−0.45))ϕ′′(αs)

with

variances O(B−0.45) (since distinct q ≠ q′ ∈ J∗◦ \ {ℓ} are independent up to O(e−U ) and each fi

has at most d roots modulo q);

(ii) for q ∈ J∗◦ \ {ℓ} and r ̸≡ m (mod q), both f1(r) ≡ f2(r) ≡ 0 (mod q) and fi(r) ≡ fi′(r) ≡ 0 (mod q) occur with probability q−2(1 + O(e−U )), so E[︁µ((Fmult ∪ Fshared) ∩ F ◦)]︁ ≪ B−0.49;

54

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

(iii) E[DA] ≪ u Erel, E[µ(Fdiag)] ≤ τd−ia2gE[DA] ≪ u e−0.075L0.06L2 = o(µ∗), P[{l1, . . . , ld} ∩ D0 ≠ ∅] ≤ dτd−ia2gErel = o(1) (by Lemma 8.2(1)), E[FA2 ] ≪ (1 + 2dL20 + u)2Erel ≪ L4.6Erel, and E[Fℓ2] ≪ du ℓ−αs Erel;
(iv) by Lemma 9.5(1) applied to qm ∈ Qmed, we have
E[︁Wdrop(Fmed) + Mmed + Lmed]︁ ≪ (d + u)|Qmed|e4L0.34L2 B−0.5αs ≪ B−0.48.

Hence,

by

Markov’s

and

Chebyshev’s

inequalities,

the

event

Egood

on

which

(u,

v)

∈

BU2 ,

|Cˆ︁

− 1|

≤

1 8

,

µ(Fi◦)

≤

3u,

|∥wi◦∥22 − ϕ′′(αs)|

≤

B−0.2ϕ′′(αs),

µ(D0◦)

≤

1 2

µ∗,

{l1, . . . , ld} ∩ D0

=

∅,

FA2 , DA

≤

e−0.148L0.06L2 , Fℓ2 ≤ ℓ−αs e−0.148L0.06L2 , and Wdrop(Fmed), Mmed, Lmed ≤ B−0.46 all hold satisfies

P(Egood) = 1 − o(1).

Work on Egood and check by induction on t ≥ 0 that µ(Dt◦) ≤ µ∗ and {l1, . . . , ld} ∩ Dt = ∅ (true

at t = 0). Assuming this for t: for each 1 ≤ j ≤ d, every a ∈ S1ra2w \ S12(Dt) with a ≡ rj (mod ℓ)

hits either Fmed or some q′ ∈ Dt◦ with q′ ≠ ℓ (since f2 is root-free modulo ℓ and no lj′ lies in Dt), so

using H˜︁l◦j,q′ ≤ 2ℓ−αs/2(q′)−αs/2 + |A˜︁◦lj,q′ | and Cauchy–Schwarz gives

∆lj (Dt) ≤ Lmed + ∑︂ ℓαs/2(q′)−αs/2H˜︁l◦j,q′ ≤ B−0.46 + 2µ∗ + µ∗1/2ℓαs/2Fℓ < δpeel,
q′∈Dt◦, q′̸=ℓ

whence lj ∈/ Dt+1. Next, set St+1 := Dt◦+1 \ D0◦: each q = (i, q, r) ∈ St+1 lies in Ds◦+1 \ Ds◦ for a

unique 0 ≤ s ≤ t and satisfies q ∈/ Fshared, so no q′ ∈ Ds◦ with q′ = q shares a hit with q; since

Ds◦

⊆

Dt◦

and

2µ(Dt◦)

≤

2µ∗

<

1 2

δpeel,

we

have

1 2

δpeel

<

∆q(Fmed

)

+

∑︁
q′

∈Dt◦

,

q′̸=q

qαs/2(q′)−αs/2|A˜︁◦q,q′ |.

Multiplying by q−αs, summing over q ∈ St+1, and applying Cauchy–Schwarz and AM–GM gives

1 2

δpeelµ(St+1)

≤

Mmed

+

1 4

δpeelµ(St+1

)+δp−e1elµ(Dt◦

)FA2 ,

whence

µ(St+1)

≤

4δp−e1elB−0.46 +4δp−e2elFA2 µ∗

<

1 2

µ∗

(as

δp−e2elFA2

≤

e−0.1105L0.06L2 )

and

µ(Dt◦+1)

≤

µ∗,

closing

the

induction.

Put

Fdel

:=

⋃︁
t≥0

Dt,

Fd◦el

:=

Fdel

∩F◦

(µ(Fd◦el)

≤

µ∗),

F∗

:=

Fall

\ Fdel

⊆

F◦

∩ Fclean

(containing

{l1, . . . , ld}, with |A˜︁q◦,q| ≤ τdiag and ∆q(Fdel) ≤ δpeel for all q ∈ F ∗), Fi∗ := F ∗ ∩ Fi◦, S1∗2 := S12(Fdel),

r∗(a)

:=

(︁1, (zq(a))q∈F∗, ℓ(a/A))︁T ,

and

H˜︁ ∗

:=

∑︁
a∈S1∗2

weq(a)r∗(a)r∗(a)T ;

write

(·)|∗

for

restriction

to

{0} ⊔ F ∗ ⊔ arch,

so

H˜︁ ∗

− Cˆ︁U˜︁ ex|∗

=

A˜︁◦|∗

− ∆H

with

∆H

:=

∑︁
a∈S1ra2w \S1∗2

weq(a)r∗(a)r∗(a)T

.

For

distinct q, q′ ∈ F ∗ with q = q′, we have r ≠ r′ and A˜︁q◦,q′ = −Cˆ︁U˜︁qe,xq′ = O(q−αs) (in orthogonal

blocks of size ≤ 2d), so ∥A˜︁◦|∗∥op ≤ τdiag + FA + O(dB−0.49) ≤ 2τdiag. Since Wdrop(Fdel) ≤

Weadchropa(F∈mSe1dra2)w+h∑a︁sq′a∈tFd◦melo(qst′)−5uαs

H˜︁q◦′,q′ ≤ nonzero

B−0.46 + 2µ∗ entries zq(a)

+ (µ∗DA)1/2 ≤ 3µ∗, 1 + ∥ℓ(a/A)∥22 ≤ 3dL02, and on F ∗ (Lemma 8.2(3)), Cauchy–Schwarz gives

∥∆H∥op ≤ 18dL02µ∗ + 10u δpeel, whence ∥H˜︁ ∗ − Cˆ︁U˜︁ ex|∗∥op ≤ e−0.015L0.06L2 .

Set wi := (q−αs/2 ln q)q∈Fi∗ ; since 0 ≤ ∥wi◦∥22 − ∥wi∥22 ≤ (ln B)2µ∗, we have ∥wi∥22 = (1 +

o(1))ϕ′′(αs) ≍ u(ln B)2 ≍ L1.11.

For

every

a

∈

S1∗2

and

i

∈

{1, 2},

|fi(a)|

=

Xsc

∏︁d
s=1

|a/A

−

θi,s/A|

is

squarefree

with

every

prime

divisor

represented

in

Fi∗,

giving

∑︁
q∈Fi∗

wi,qzq(a)

=

ln Xsc

+

1dT ℓitrue(a/A). Given any unit vector win = (v0, vF1 , vF2 , vU,1, vU,2), set ti := −wiT vFi /∥wi∥22

and w′ := (v0′ , vF′ 1 , vF′ 2 , va′ rch,1, va′ rch,2) with v0′ := v0 − (t1 + t2) ln Xsc, vF′ i := vFi + tiwi ⊥ wi,

and va′ rch,i := HT vU,i − ti1d. Since H1d = 0 and HHT = Id−1, we have ∥w′∥22 = (v0′ )2 +

∑︁2
i=1

(︁∥vFi

∥22

−

ti2∥wi

∥22

+

∥vU,i

∥22

+

dt2i

)︁

≥

L−1.25

(if

∑︁
i

ti2∥wi∥22

≥

1 2

then

d

∑︁
i

ti2

≫

dL−1.11

=

L−0.81;

else if v02

≤

1 4

then ∥w′∥22

≥

1 4

;

else either |v0′ |

≥

1 4

or

d

∑︁
i

t2i

≥

d 32(ln Xsc)2

≫

L−1.20), and

Lemma

8.2(3)

with

(x + y)2

≥

1 2

x2

−

y2

gives

wiTnHt∗ruewin

≥

1 2

(w′)T

H˜︁

∗w′

− 2dCˆ︁K1−1.80∥w′∥22.

Put

y := w′/∥w′∥2 (yFi ⊥ wi). By Lemma 9.2(2), ∥U˜︁ ex|∗ − U˜︁ |∗∥F ≪ u−2(µ(F1◦) + µ(F2◦)) ≪ u−1

(supported

exclusively

on

the

F∗

×

F∗

block),

dq(a)

−

mq(a)2

=

1

+

O(u−1),

and

⃓∑︁ ⃓ q∈Fi∗

cq(a)yq⃓⃓

=

⃓∑︁ ⃓ q∈Fi∗

(︁cq(a)

−

ϕ′′

(αµi

(a)

)−1/2wi,q

)︁yq

⃓ ⃓

≪

u−1∥yFi ∥2;

writing

gy(a)

:=

y0

+

ℓ(a/A)T yarch

and

using

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

55

∑︁
q∈F ∗

mq(a)2

≤

(1 + o(1))(µ(F1◦) + µ(F2◦))

≤

12u

together

with

(x + z)2

≥

1 64u

(

1 2

x2

−

z2),

we

obtain

yT U˜︁ ex|∗y

≥

1 2

∥yF

∥22

+

1 128u

∑︁
a∈A∗

π0(a)gy(a)2.

Putting

ℓ(S)

:=

1 |IS ∩A∗|

∑︁
a∈IS ∩A∗

ℓ(a/A)

and

sν

:=

y0 + yaTrchℓ(Tν )

(0

≤

ν

≤

2d),

the

2d × 2d

matrix

Mavg

:=

(︁ℓµ(Tν )

−

ℓµ(T0

))︁
1≤ν,µ≤2d

has

diagonal ∥ℓ(T0)∥2

|(M√avg)ν,ν | = κL0.31 + O(1) ≪ d. Thus ∥Mavgyarch∥22

dominating = ∑︁2νd=1(sν

∥Mavg − diag(Mavg)∥F ≪ dL2 ≪ L0.30L2, while

− s0)2

≤

∑︁2d
ν=1

(2s2ν

+

2s20)

≤

4d

∑︁2d
ν=0

sν2

and

∥Mavgyarch∥2

≫

L0.31∥yarch∥2

yield

∑︁2d
ν=0

s2ν

≫

d−1L0.62∥yarch∥22

≍

L0.32∥yarch∥22,

and

combining

this

with

y02

≤

2s02

+

2∥ℓ(T0)∥22∥yarch∥22

≤

2s20

+

O(L0.30)∥yarch∥22

gives

∑︁2d
ν=0

sν2

≥

1 4

(y02

+

∥yarch∥22);

by

Cauchy–Schwarz

on

each

IS

∩

A∗,

∑︁
a∈A∗

π0(a)gy(a)2

≥

1 2d+1

∑︁2d
ν=0

sν2

≫

L−0.30(y02

+

∥yarch∥22),

so

yT U˜︁ ex|∗y

≫

L−0.69

≥

L−0.80

and

wiTnHt∗ruewin

≥

1 4

L−0.80∥w′

∥22

≥

L−3.

□

11. Subgroup-Index Saturation and Proofs of Theorems 1.3 and 1.1

11.1. Combinatorial Subgroup-Index Saturation.

Lemma

11.1

(Subgroup-Index

Saturation).

Let

N

=

∏︁s
j=1

pjaj

≥

9

be

an

odd

integer

with

s

≥

2

distinct odd primes p1, . . . , ps and integers aj ≥ 1, and put L := ln N . Let B0 ≥ 20 and Kidx ≥

B0

exp(︁

L ln B0

ln(6L))︁

be

integers

with

P −(N )

>

Kidx,

let

Pok

be

a

set

of

primes

in

(

1 2

B0

,

B0

]

with

|Pok| ≥

6

B0 ln B0

,

and

let

M∗

≥1

be

an

integer

satisfying

ℓM∗

≡1

(mod

N)

for

al l

ℓ∈

Pok.

For

each

prime p′ ≤ Kidx, set ep′ := max{a ∈ Z≥1 : (p′)a ≤ Kidx}, and define

Lidx :=

∏︂ (p′)ep′ ,

p′≤Kidx prime

M˜︂ := M∗ Lidx.

Then (pj − 1) | M˜︂ for every 1 ≤ j ≤ s, ln(M˜︂/M∗) ≤ 2Kidx ln 4, and ln M˜︂ = ln M∗ + (1 + o(1))Kidx as Kidx → ∞.

Proof. Fix j ∈ {1, . . . , s}. Since pj ≥ P −(N ) > Kidx ≥ B0, every ℓ ∈ Pok is coprime to pj. Let

G ≤ Fp∗j be the cyclic subgroup generated by {ℓ mod pj : ℓ ∈ Pok}; every g ∈ G satisfies gM∗ = 1,

so

|G| |

M∗.

Set

k

:=

⌊︁ ln(pj−1) ⌋︁
ln B0

≥

1

(since

pj

−1≥

Kidx

≥ B0).

All

k-element

multisets

from

Pok

have products in [1, B0k] ⊆ [1, pj − 1]; by unique prime factorization these integers are pairwise

distinct in {1, . . . , pj − 1}, so their reductions modulo pj are pairwise distinct elements of G. Since

k ≤ L/ ln B0 and k! ≤ kk,

|G|

≥

(︄

)︄

|Pok| + k − 1

≥

|Pok|k

≥

(︃ |Pok| )︃k

≥

(︃ B0 )︃k .

k

k!

k

6L

Because pj − 1 < B0k+1 and 6L > 1, the index Ij := [Fp∗j : G] = (pj − 1)/|G| satisfies

Ij

<

B0(6L)k

≤

(︃ L

)︃

B0 exp

ln(6L) ln B0

≤

Kidx.

Every prime power (p′)a dividing Ij obeys (p′)a ≤ Ij ≤ Kidx, so p′ ≤ Kidx and a ≤ ep′. Hence Ij |

Lidx,

and

pj

−1

= |G| Ij

| M˜︂.

More√over,

writing

ln Lidx

=

∑︁⌊log2
a=1

Kidx ⌋

ϑ(Ki1d/xa),

Lemma

2.3(1)

gives

l√n Lidx ≤ (ln 4)(︁Kidx + ⌊log2 Kidx⌋ Kidx)︁ ≤ 2Kidx ln 4 (as K√idx ≥ B0 ≥ 20 implies ⌊log2 Kidx⌋ <

Kidx), and Proposition 7.1(1) gives ln Lidx = ϑ(Kidx) + O( Kidx ln Kidx) = (1 + o(1))Kidx. □

11.2. Proof of Theorem 1.3.

Proof of Theorem 1.3. Define the parameter-free deterministic algorithm Aexp(N ) on an odd composite non-perfect-power integer N ≥ 9:
Step 0. If N ≤ 64, trial-divide N by t = 2, . . . , N − 1 and halt outputting the first nontrivial divisor.

56

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

Step 1. Compute the Section 8.2 quantities kN , ℓ2−, ℓ2+, L˜︁, L0, d = z0, m, P0, B, K1, A, U , w, S1,

S0, u¯1, u¯0, Kidx, and e13,20 := e(N ; 13, 20). Trial-divide N by t = 2, . . . , min(Kidx, N − 1), outputting t if t | N (so surviving N satisfy P −(N ) > Kidx). For each a = 1, . . . , A,

compute ga := gcd(|a − m|, N ) and halt outputting ga if 1 < ga < N (if ga = N , fall back

to trial division up to N − 1).

Step

2.

Initialize

Pok

:=

∅,

M∗

:=

2,

and

ert

:=

⌈︁

19 20

e(N

;

7,

20)⌉︁.

Check the guards d ≥ 10,

K1 ≥ 16, L0 ≥ 10, B ≥ 20, B > z02, 2(d + 1) < B, 16dw ≤ 1, 8d < 2ert, 4dA ≤ m ≤ 2L0,

and ⌈log2 K1⌉ ≤ 64d3(d + 1)L0. If all hold, compute Podd, cd, Pgen, and if 4P0B ≤ cd,

then for each ℓ ∈ Pgen: compute (f1(0), f2(0)), k0, k0′ , J∗, A∗ via Lemma 8.1; iterate (u, v) ∈ BU2 in lexicographic order, calling TryPair(N, m, d, cd, A, B, K1, L0, J∗, ℓ, A∗, f1,u, f2,v) (Lemma 7.5) whenever ∥f1,u∥∞, ∥f2,v∥∞ ≤ 2L0, and on the first output Eℓ ≠ ⊥, add

ℓ to Pok, replace M∗ ← lcm(M∗, Eℓ), and proceed to the next ℓ. Step 3. If B ≥ 20 and 6|Pok| e(N ; 9, 25)ℓ2− ≥ B, test each p′ = 2, . . . , Kidx for primality by trial
division, compute ep′ := max{a ∈ Z≥1 : (p′)a ≤ Kidx}, and multiply (p′)ep′ sequentially

into

M∗

to

form

M˜︂

:=

M∗

∏︁
p′ ≤Kidx

prime(p′)ep′

(halting

the

product

early

if

the

running

value exceeds 22e13,20 ); if ⌈log2 M˜︂⌉ ≤ 2e13,20, halt and output M˜︂. Otherwise, trial-divide

N by t = 2, . . . , N − 1 and output the first nontrivial divisor.

Correctness. Every divisor output directly is verified in (1, N ). Suppose Step 3 outputs M˜︂ (so

N ≥ 65, P −(N ) > Kidx, gcd(a − m, N ) = 1 for 1 ≤ a ≤ A, and every guard in Step 2 held). Since N

is not a perfect power and d ≥ 10, we have (m−1)d < N < md (with N < md ≤ 2dL0), and since B >

z02

≥

100

we

have

1 2

B

>

B0.5

>

z0;

hence

for

every

ℓ

∈

Pgen,

Lemma

8.1

applies

(gcd(k0k0′ , P0ℓ)

=

1,

so ℓ ∈ J∗), and since e(N ; 7, 20)20 ≤ ⌊L˜︁7⌋ ≤ L07 ≤ L020 gives K1 = 2e(N;7,20) ≤ 2L0, J∗ ⊆ [1, B] and A∗ ⊆ [1, A] are constructed as duplicate-free lists, and B < 4P0B ≤ cd ≤ ∥f1,u∥∞ ≤ 2L0

whenever TryPair is invoked, every call to TryPair in Step 2 satisfies all unconditional preconditions

of Lemma 7.5, certifying ℓEℓ ≡ 1 (mod N ) with Eℓ ≥ 2 even for each ℓ ∈ Pok. Thus M˜︂ ≥ 2

is even and ℓM∗ ≡ 1 (mod N ) for all ℓ ∈ Pok.

Since

ℓ−2

<

κ,

we

have |Pok|

≥

6

B ln

B

,

and

Kidx

≥

B

exp(︁

L ln B

ln(6L))︁

by

Lemma

8.2,

so

Lemma

11.1

yields

(p

−

1)

|

M˜︂

for

every

prime

p

|

N.

Moreover, since e > 2.7 and 2.77 = 1046.0353203 > 1024 = 210, we have κ < 0.7, while N ≥ 65 > 64

and e2 < 2.82 = 7.84 < 8 give L > ln 64 > 4 and L0.65 > 40.65 > 2.4 (as 213 = 8192 > 2.410), so

Lemma 8.2 gives ln M˜︂ ≤ κ⌈log2 M˜︂⌉ ≤ κ2e13,20 < 0.7 · 2L0.65+1 = 1.4 eκL0.65 < e0.7(L0.65+1) < eL0.65 (as e0.7 > 2 > 1.4).

Worst-case runtime. For all sufficiently large N surviving Step 1, all Step 2 guards hold; for

every ℓ ∈ Pggeonod, Proposition 10.1(2), Lemma 7.4(3), Lemma 8.2(1),(3), and Lemma 7.5 guarantee

that TryPair returns Eℓ ≠ ⊥ for some (u, v) ∈ BU2 , so Pggeonod ⊆ Pok and 6|Pok| e(N ; 9, 25)ℓ2− ≥ B by Proposition 9.3(1). Since |Pok| ≤ B and each log2 Eℓ ≤ 64d3(2dB + 1)L0 = e(κ+o(1))L0.36, Lemma 11.1 gives log2 M˜︂ ≤ B · e(κ+o(1))L0.36 + 4Kidx = e(κ−1+o(1))L0.64L2 < 2e13,20 , so Step 3 never

triggers fallback trial division above an effective threshold N0 (below which runtime is O(1)). Steps 1 and 3 use poly(Kidx, A, log N ) = eO(L0.64L2) bit operations, while Step 2 runs at most

|Pgen| · |BU |2 = 16BL08U 4A2 = exp(︁(4κ + o(1))L0.75)︁ calls to TryPair, each costing exp(︁O(L0.44))︁ bit operations by Lemma 7.5. Since e3 > 2.73 = 19.683 > 16 = 24, we have 4κ < 3, so the worst-case

runtime is bounded by Cexp exp(︁3(ln N )3/4)︁ for an effective absolute constant Cexp > 0.

□

11.3. Synthesis: Proof of Theorem 1.1.

Proof of Theorem 1.1. Define Afactor(N ) on any composite integer N ≥ 4 encoded in binary (put bN := ⌊log2 N ⌋ + 1 ≥ 3):
1. If 2 | N , output 2 and halt (valid since N ≥ 4 implies 1 < 2 < N ).

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

57

2. For each integer k = 2, 3, . . . , bN , binary-search [2, 2⌈bN /k⌉] using clamped k-th powering (clamping intermediate products at N + 1) to test whether xk = N for some integer x ≥ 2; if so, output x and halt (valid since N is composite and k ≥ 2 give 1 < x ≤ N 1/2 < N and x | N ).
3. Now N is an odd composite integer (N ≥ 9) and not a perfect power (as N = xk with x, k ≥ 2 forces 2k ≤ N < 2bN , hence 2 ≤ k ≤ bN and x ≤ 2⌈bN /k⌉). Run Aexp(N ) from Theorem 1.3. If it returns a divisor candidate d′, verify 1 < d′ < N and N mod d′ = 0 and output d′; otherwise
it outputs an even integer M˜︂ ≥ 2 satisfying (p − 1) | M˜︂ for every prime divisor p of N and ln M˜︂ ≤ exp(︁(ln N )0.65)︁.
4. Run Asplit(N, M˜︂) from Theorem 1.2(a) and output the returned nontrivial divisor 1 < d < N of N .
All hypotheses of Theorem 1.3 in Step 3 and Theorem 1.2(a) in Step 4 hold, so Afactor is parameter-free, purely deterministic, and unconditional, and always halts with a verified divisor 1 < d < N . Steps 1–2 run in O((ln N )5) bit operations; Step 3 runs in at most Cexp exp(︁3(ln N )3/4)︁ bit operations by Theorem 1.3; and by Theorem 1.2(a) with ln M˜︂ ≤ exp(︁(ln N )0.65)︁, Step 4 runs in

(︂ (︂ O exp Csplit

(ln

N )1/2

ln

ln(N

+

16)

+

(ln

N )0.65

+

2

ln

ln

)︂)︂ N

=

(︂ O exp(︁3(ln

N

)3/4)︁)︂

bit operations, giving Tfactor(N ) ≤ Cfac exp(︁3(ln N )3/4)︁ for all composite N ≥ 4 with an effective

absolute constant Cfac > 0.

Setting

c(N )

:=

ln max(Tfactor(N ),1) (ln N )3/4(ln ln N )1/4

for

N

≥

4

(and

c(N )

:=

0

for

N < 4, or whenever N ≥ 4 is prime) yields Tfactor(N ) ≤ exp(︁c(N )(ln N )3/4(ln ln N )1/4)︁ with

0

≤

c(N )

≤

ln max(Cfac,1)+3(ln N )3/4 (ln N )3/4(ln ln N )1/4

→

0

as

N

→

∞,

proving

both

bounds

of

Theorem

1.1.

□

References
[1] M. Agrawal, N. Kayal, and N. Saxena, PRIMES is in P, Ann. of Math. (2) 160 (2004), no. 2, 781–793. [2] N. C. Ankeny, The least quadratic non residue, Ann. of Math. (2) 55 (1952), no. 1, 65–72. [3] E. Bach, Explicit bounds for primality testing and related problems, Math. Comp. 55 (1990), no. 191, 355–380. [4] W. D. Banks and V. Z. Guo, Quadratic nonresidues below the Burgess bound, preprint, arXiv:1511.05523, 2015. [5] V. Bhargava, G. Ivanyos, R. Mittal, and N. Saxena, Irreducibility and deterministic r-th root finding over finite
fields, in Proceedings of the 2017 ACM International Symposium on Symbolic and Algebraic Computation (ISSAC 2017), ACM, New York, 2017, pp. 37–44. [6] A. Bostan, P. Gaudry, and É. Schost, Linear recurrences with polynomial coefficients and application to integer factorization and Cartier–Manin operator, SIAM J. Comput. 36 (2007), no. 6, 1777–1806. [7] J. Bourgain, S. V. Konyagin, and I. E. Shparlinski, Character sums and deterministic polynomial root finding in finite fields, Math. Comp. 84 (2015), no. 296, 2969–2977. [8] J. Buchmann, On the computation of units and class numbers by a generalization of Lagrange’s algorithm, J. Number Theory 26 (1987), no. 1, 8–30. [9] D. A. Burgess, The distribution of quadratic residues and non-residues, Mathematika 4 (1957), no. 2, 106–112. [10] D. A. Burgess, On character sums and primitive roots, Proc. London Math. Soc. (3) 12 (1962), no. 1, 179–192. [11] D. A. Burgess, On character sums and L-series, Proc. London Math. Soc. (3) 12 (1962), no. 1, 193–206. [12] D. A. Burgess, On character sums and L-series. II, Proc. London Math. Soc. (3) 13 (1963), no. 1, 524–536. [13] Y. Cai, V. Gupta, Y. Jiang, C. Liaw, A. Mehta, G. Velegkas, and D. Wang, Cogentic: Multi-agent orchestration for automated proof discovery, arXiv preprint arXiv:2609.40324 (2026). [14] T. Chinburg and X. Ding, Producing a quadratic non-residue in Fpn , J. Pure Appl. Algebra 230 (2026), no. 11, Art. 108360. [15] D. Coppersmith, Small solutions to polynomial equations, and low exponent RSA vulnerabilities, J. Cryptology 10 (1997), no. 4, 233–260. [16] J.-S. Coron and A. May, Deterministic polynomial-time equivalence of computing the RSA secret key and factoring, J. Cryptology 20 (2007), no. 1, 39–50. [17] E. Costa and D. Harvey, Faster deterministic integer factorization, Math. Comp. 83 (2014), no. 285, 339–345. [18] A. Dąbrowski, J. Pomykała, and I. E. Shparlinski, On oracle factoring of integers, J. Complexity 76 (2023), Art. 101741. [19] H. Davenport, Multiplicative Number Theory, 3rd ed., revised by H. L. Montgomery, Graduate Texts in Mathematics, vol. 74, Springer-Verlag, New York, 2000.

58

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

[20] S. Evdokimov, Factorization of polynomials over finite fields in subexponential time under GRH, in Algorithmic Number Theory (ANTS-I, Ithaca, NY, 1994), Lecture Notes in Comput. Sci., vol. 877, Springer, Berlin, 1994, pp. 209–219.
[21] S. W. Graham and C. J. Ringrose, Lower bounds for least quadratic non-residues, in Analytic Number Theory (Allerton Park, IL, 1989), Progr. Math., vol. 85, Birkhäuser Boston, Boston, MA, 1990, pp. 269–309.
[22] G. H. Hardy and E. M. Wright, An Introduction to the Theory of Numbers, 6th ed., revised by D. R. Heath-Brown and J. H. Silverman, Oxford University Press, Oxford, 2008.
[23] D. Harvey, An exponent one-fifth algorithm for deterministic integer factorisation, Math. Comp. 90 (2021), no. 332, 2937–2950.
[24] D. Harvey and M. Hittmeir, A log-log speedup for exponent one-fifth deterministic integer factorisation, Math. Comp. 91 (2022), no. 335, 1367–1379.
[25] D. Harvey and M. Hittmeir, Deterministic methods for finding elements of large multiplicative order, in Proceedings of ANTS XVII, 2026, arXiv:2601.11131v2.
[26] A. Hildebrand, A note on Burgess’ character sum estimate, C. R. Math. Rep. Acad. Sci. Canada 8 (1986), no. 1, 35–37.
[27] J. G. Hinz, Character sums in algebraic number fields, J. Number Theory 17 (1983), no. 1, 52–70. [28] J. G. Hinz, Character sums and primitive roots in algebraic number fields, Monatsh. Math. 95 (1983), no. 4,
275–286. [29] J. G. Hinz, Cubefree ideal modulus character sums, Arch. Math. (Basel) 46 (1986), no. 4, 307–314. [30] M. Hittmeir, A babystep-giantstep method for faster deterministic integer factorization, Math. Comp. 87 (2018),
no. 314, 2915–2935. [31] M. Hittmeir, A time-space tradeoff for Lehman’s deterministic integer factorization method, Math. Comp. 90
(2021), no. 330, 1999–2010. [32] M. Hittmeir and J. Pomykała, Deterministic integer factorization with oracles for Euler’s totient function, Fund.
Inform. 172 (2020), no. 1, 39–51. [33] M.-D. A. Huang, Generalized Riemann hypothesis and factoring polynomials over finite fields, J. Algorithms 12
(1991), no. 3, 464–481. [34] G. Ivanyos, M. Karpinski, L. Rónyai, and N. Saxena, Trading GRH for algebra: algorithms for factoring
polynomials and related structures, Math. Comp. 81 (2012), no. 277, 493–531. [35] S. Konyagin and C. Pomerance, On primes recognizable in deterministic polynomial time, in The Mathematics of
Paul Erdős, I, Algorithms Combin., vol. 13, Springer, Berlin, 1997, pp. 176–198. [36] S. Landau, Some remarks on computing the square parts of integers, Inform. and Comput. 78 (1988), no. 3,
246–253. [37] R. S. Lehman, Factoring large integers, Math. Comp. 28 (1974), no. 126, 637–646. [38] A. K. Lenstra, H. W. Lenstra, Jr., and L. Lovász, Factoring polynomials with rational coefficients, Math. Ann.
261 (1982), no. 4, 515–534. [39] H. W. Lenstra, Jr., and C. Pomerance, A rigorous time bound for factoring integers, J. Amer. Math. Soc. 5
(1992), no. 3, 483–516. [40] G. L. Miller, Riemann’s hypothesis and tests for primality, J. Comput. System Sci. 13 (1976), no. 3, 300–317. [41] H. L. Montgomery, Topics in Multiplicative Number Theory, Lecture Notes in Mathematics, vol. 227, Springer-
Verlag, Berlin, 1971. [42] F. Morain, G. Renault, and B. Smith, Deterministic factoring with oracles, Appl. Algebra Engrg. Comm. Comput.
33 (2022), no. 6, 855–889. [43] J. Pila, Frobenius maps of abelian varieties and finding roots of unity in finite fields, Math. Comp. 55 (1990),
no. 192, 745–763. [44] J. M. Pollard, Theorems on factorization and primality testing, Math. Proc. Cambridge Philos. Soc. 76 (1974),
no. 3, 521–528. [45] D. H. J. Polymath, Deterministic methods to find primes, Math. Comp. 81 (2012), no. 278, 1233–1246. [46] L. Rónyai, Factoring polynomials over finite fields, J. Algorithms 9 (1988), no. 3, 391–400. [47] L. Rónyai, Galois groups and factoring polynomials over finite fields, SIAM J. Discrete Math. 5 (1992), no. 3,
345–365. [48] W. M. Schmidt, Equations over Finite Fields: An Elementary Approach, Lecture Notes in Mathematics, vol. 536,
Springer-Verlag, Berlin, 1976. [49] R. Schoof, Elliptic curves over finite fields and the computation of square roots mod p, Math. Comp. 44 (1985),
no. 170, 483–494. [50] V. Shoup, On the deterministic complexity of factoring polynomials over finite fields, Inform. Process. Lett. 33
(1990), no. 5, 261–267. [51] P.-J. Spaenlehauer, Deterministic root-finding over finite fields with elliptic curves, preprint, arXiv:2610.32508v1,
2026.

UNCONDITIONAL DETERMINISTIC SUBEXPONENTIAL FACTORING AND NONRESIDUES

59

[52] P. Stănică, Improved deterministic integer factorization by quadratic-image sieving, preprint, arXiv:2611.06580v1, 2026.
[53] V. Strassen, Einige Resultate über Berechnungskomplexität, Jahresber. Deutsch. Math.-Verein. 78 (1976/77), no. 1, 1–8.
[54] T.-W. Sze, On taking square roots without quadratic nonresidues over finite fields, Math. Comp. 80 (2011), no. 275, 1797–1811.
[55] E. C. Titchmarsh, The Theory of Functions, 2nd ed., Oxford University Press, Oxford, 1939. [56] I. M. Vinogradov, On the bound of the least non-residue of nth powers, Trans. Amer. Math. Soc. 29 (1927), no. 1,
218–226. [57] H. Woll, Reductions among number theoretic problems, Inform. and Comput. 72 (1987), no. 3, 167–179. [58] B. Żrałek, A deterministic version of Pollard’s p − 1 algorithm, Math. Comp. 79 (2010), no. 269, 513–533. [59] B. Żrałek, An extension of a result about divisors in a residue class and its application to reducing integer
factorization to computing Euler’s totient, Math. Comp. 88 (2019), no. 317, 1261–1272.

## fontes-t310/google-research-cogentic/deterministic_factoring_l34/paper.extraido.txt.meta.md

---
id: fonte-externa.fontes-t310-google-research-cogentic-deterministic-factoring-l34-paper-extraido-txt
tipo_documento: evidencia.fonte_primaria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-11-27
atualizado_em: 2026-11-27
alvo: fontes-t310/google-research-cogentic/deterministic_factoring_l34/paper.extraido.txt
alvo_sha256: 26e6a9cd92f19d13aee3105a25c3c547a03d1b21c377981048f8195dbbf12d3d
alvo_bytes: 280007
origem: T-310 (etapa 0, cientifico-T310-s1, 2026-11-27)
gerado_por: agente-cientifico
ator: cientifico-T310-s1
tarefa_id: T-310
fonte_url: "https://github.com/google-research/google-research/blob/215d34f3e54ac2151a866002fdbe6243a6a04631/cogentic_research_papers/deterministic_factoring_l34/paper.extraido.txt"
fonte_referencia: "pdftotext -enc UTF-8 fontes-t310/google-research-cogentic/deterministic_factoring_l34/paper.pdf fontes-t310/google-research-cogentic/deterministic_factoring_l34/paper.extraido.txt (pdftotext version 4.00, Poppler, sem -layout)"
fonte_commit: "215d34f3e54ac2151a866002fdbe6243a6a04631"
fonte_sha256: "n/a (extrato derivado; ver alvo_sha256)"
licenca: "CC-BY-4.0 declarada pelo README.md desta pasta (secao 'License and disclaimer': 'Copyright 2026 Google LLC'; 'The paper in this directory is licensed under the Creative Commons Attribution 4.0 International License'; 'This is not an official Google product.'). A pasta no commit fixado contem so README.md e paper.pdf, sem arquivo LICENSE proprio (GitHub contents API, ref 215d34f3e54ac2151a866002fdbe6243a6a04631). Aviso preservado: Copyright 2026 Google LLC, CC-BY-4.0, AS IS, sem garantias"
---

# Sidecar — `fontes-t310/google-research-cogentic/deterministic_factoring_l34/paper.extraido.txt`

**Fonte, nao conclusao.** Cabecalho (AGENTS.md 2.6) de um arquivo que nao carrega cabecalho proprio para nao mudar os bytes que `alvo_sha256` fixa. `validar.js` confere `alvo_sha256` contra o disco.

EXTRATO DERIVADO, NAO VERBATIM: texto de paper.pdf (sha256 do PDF no sidecar de paper.pdf) extraido por pdftotext 4.00. Existe porque o bundle congela texto e nao binario. Formulas e simbolos podem sair degradados na extracao; qualquer afirmacao sobre enunciado confere-se tambem no PDF. Tamanho 280007 B. Proveniencia do PDF: commit 215d34f3e54ac2151a866002fdbe6243a6a04631.

## fontes-t310/google-research-cogentic/deterministic_factoring_l34/paper.pdf.meta.md

---
id: fonte-externa.fontes-t310-google-research-cogentic-deterministic-factoring-l34-paper-pdf
tipo_documento: evidencia.fonte_primaria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-11-27
atualizado_em: 2026-11-27
alvo: fontes-t310/google-research-cogentic/deterministic_factoring_l34/paper.pdf
alvo_sha256: 0ccf115516dab3cbeee15167f2dea62fcb29d03a19224cb4a9ae69a5ce402993
alvo_bytes: 1132128
origem: T-310 (etapa 0, cientifico-T310-s1, 2026-11-27)
gerado_por: agente-cientifico
ator: cientifico-T310-s1
tarefa_id: T-310
fonte_url: "https://github.com/google-research/google-research/blob/215d34f3e54ac2151a866002fdbe6243a6a04631/cogentic_research_papers/deterministic_factoring_l34/paper.pdf"
fonte_referencia: "curl -sfL https://raw.githubusercontent.com/google-research/google-research/215d34f3e54ac2151a866002fdbe6243a6a04631/cogentic_research_papers/deterministic_factoring_l34/paper.pdf"
fonte_commit: "215d34f3e54ac2151a866002fdbe6243a6a04631"
fonte_sha256: "0ccf115516dab3cbeee15167f2dea62fcb29d03a19224cb4a9ae69a5ce402993"
licenca: "CC-BY-4.0 declarada pelo README.md desta pasta (secao 'License and disclaimer': 'Copyright 2026 Google LLC'; 'The paper in this directory is licensed under the Creative Commons Attribution 4.0 International License'; 'This is not an official Google product.'). A pasta no commit fixado contem so README.md e paper.pdf, sem arquivo LICENSE proprio (GitHub contents API, ref 215d34f3e54ac2151a866002fdbe6243a6a04631). Aviso preservado: Copyright 2026 Google LLC, CC-BY-4.0, AS IS, sem garantias"
---

# Sidecar — `fontes-t310/google-research-cogentic/deterministic_factoring_l34/paper.pdf`

**Fonte, nao conclusao.** Cabecalho (AGENTS.md 2.6) de um arquivo que nao carrega cabecalho proprio para nao mudar os bytes que `alvo_sha256` fixa. `validar.js` confere `alvo_sha256` contra o disco.

paper.pdf (59 paginas pelo pdfinfo) da pasta deterministic_factoring_l34: fatoracao deterministica O(exp(3 (ln N)^(3/4))). Tamanho 1132128 B. Commit 215d34f3e54ac2151a866002fdbe6243a6a04631 e o sha de master resolvido em 2026-11-27 por 'curl -s https://api.github.com/repos/google-research/google-research/commits/master' (committer.date 2026-11-27T16:02:20Z). Copia verbatim; baixada como dado nao confiavel; nada foi executado nem compilado.

## research/objetivos/OBJETIVOS.md

---
id: research.objetivos.v1
tipo_documento: investigacao.objetivo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-10-12
atualizado_em: 2026-10-27
---

# Objetivos de pesquisa

> Superficie viva do texto dos objetivos (`research/governanca/FONTES-E-ESCRITA.md` secao 9). O bloco entre os marcadores e de
> autoria exclusiva do Guilherme: so ele altera texto e status. Agentes so acrescentam notas datadas em `## Notas datadas`.
> Inicializado como copia verbatim das linhas 46 a 84 de `fontes-t225/git/brain-README.md` (sha256 do arquivo 1d12a42a41eb014a5706b4af8bdc5860a7d9954def3cc4e75c6debfce079b139).

<!-- inicio-texto-do-dono -->
## Estado Atual dos Objetivos de Pesquisa

Abaixo, os resultados sintetizados de cada um dos 7 macro-objetivos de engenharia e modelagem da pesquisa.

### Objetivo 1: Geração Determinística de Primos
**Status: ✅ ALCANÇADO**
Construção de crivos de altíssima performance utilizando a estrutura algébrica da Roda Primorial.
* **Resultados:** Arquiteturas como `SpokeBitElevationFracV3` rivalizam competitivamente com o estado da arte (`primesieve`), superando a referência ouro em escalas massivas (como 2T e 5T) pela mitigação da latência de cache. O algoritmo de fusão Cayley atinge $0.71\times$ do tempo do *primesieve* em domínio best-of-5.
* **Prova de Código:** [SpokeBitElevationFracV3.c](codigo/spokebit/SpokeBitElevationFracV3.c) | [v11_fusion_cayley.c](codigo/cayley/v11_fusion_cayley.c)

### Objetivo 2: Verificação de Primalidade O(1)
**Status: ✅ ALCANÇADO (Com Limites de Memória)**
Modelagem computacional de formulações estáticas. Determina se um número é primo via tabelas O(1) ancoradas no Teorema Chinês do Resto.
* **Resultados e Limitações:** O motor atinge latência microscópica (`1.7 ns`), com *speedup* de 247× sobre Miller-Rabin. **Contudo**, a abordagem é estritamente vinculada à memória: a pré-computação do bitmap exige espaço exponencial relativo à densidade da roda primorial usada. É perfeito para segmentos de pesquisa ultradensa, mas impraticável como teste universal de primalidade para inteiros de tamanho criptográfico arbitrário.
* **Prova de Código:** [crt_primality_extensive.c](codigo/crt_primality_extensive.c)

### Objetivo 3: Fatoração Híbrida de Semiprimos
**Status: ✅ ALCANÇADO (Eficaz em Chaves Específicas)**
Fatoração via Método Geométrico de Fermat ($N = A^2 - B^2$) restrito a grupos de inversão de Cayley.
* **Resultados e Limitações:** A topologia restritiva da matriz primorial aniquila **~98%** do espaço de busca em matrizes vulneráveis. Motores *Torus* aniquilaram chaves RSA fracas de 39 dígitos em milissegundos. **Contudo**, o ataque baseia-se fortemente na vizinhança topológica da raiz quadrada. Para chaves modernas geradas corretamente (onde P e Q habitam domínios distantes e caóticos), a redução para sub-exponencial não é suficiente para quebrar chaves de 2048-bits sem clusters hiper-massivos.
* **Prova de Código:** [fatorador_crt_omp.c](codigo/fatorador_crt_omp.c) | [v32_rsa_cuda.cu](codigo/v32_rsa_cuda.cu)

### Objetivo 4: Topologia Aplicada ao ECDLP (Bitcoin Puzzle)
**Status: 🟡 EM EXPANSÃO (Gargalo Escalável no 135-bits)**
Aceleração de colisão em curvas secp256k1 usando hiperplanos tensores primoriais.
* **Resultados e Limitações:** Concluímos quebras reais nos Puzzles 45 (7s) e 66 (4 min). **A realidade sobre o 135-bits:** O motor V56 Kangaroo está em validação técnica e consegue atingir mais de 20 milhões de saltos/s. Porém, a escala de 135-bits é computacionalmente colossal. Uma única GPU RTX 3050 não é estatisticamente viável para encontrar a chave sem a orquestração de um *grid/cluster* massivo distribuído. O que temos é um *blueprint* determinístico, mas requer hardware exponencial.
* **Prova de Código:** [v45_kangaroo_ultimate_135.cu](codigo/v45_kangaroo_ultimate_135.cu) | [v47_algebraic_elevation.cu](codigo/v47_algebraic_elevation.cu)

### Objetivo 5: Teoria Termodinâmica e Entropia dos Primos
**Status: 🟢 MADURO (Modelo Empírico, Não Causal)**
Formalização de análogos termodinâmicos aplicados à distribuição sequencial de números primos.
* **Resultados e Limitações:** Comprovamos a diminuição harmônica da Entropia de Shannon e mapeamos um comportamento que mimetiza o resfriamento de gases (Primon Gas de Julia-Spector) aliada à Lei de Bekenstein. **Entretanto**, este modelo é estritamente heurístico-físico. Ele descreve o *comportamento analítico* com extrema precisão, mas não constitui uma derivação aritmética ou topológica estrita para a formação mecânica dos primos.
* **Documentação Teórica:** `objetivos/obj_5_fisica_termodinamica/`

### Objetivo 6: Hipótese de Riemann (RH) — Framework Primorial Dilation
**Status: 🟢 EM FOCO PRINCIPAL (Teorema Condicional)**
Modelo de ponte geométrica abordando o limite de erro do agrupamento analítico.
* **Resultados e Limitações:** Foi validado matematicamente que a Roda Primorial possui rigidez elástica que impede um "Falso Zero" na reta não-crítica ($\sigma > 1/2$), pois a perturbação $O(x^\sigma)$ violaria as fronteiras rígidas do CRT. **A honestidade acadêmica exige afirmar:** Isto é um framework **condicional**. Prova a coerência com a Hipótese de Riemann baseada na identidade de Gallagher e variância tensorial, mas falta a união da prova em álgebra estrita requerida pela academia rigorosa para resolver o Problema do Milénio formalmente.
* **Documentação Teórica:** `objetivos/obj_6_riemann_hypothesis/` e preprint `paper_primorial_dilation.md`

### Objetivo 7: Algoritmo polinomial para o problema do clique máximo
**Status: não declarado pelo dono**
Registrado em 2026-10-27 por decisão do dono, no chat, com as palavras: *"objetivo não é diretamente P vs NP mas um algoritmo polinomial para o problema do clique maximo, pode registrar como 7"*.
<!-- fim-texto-do-dono -->

## Notas datadas

### Nota 1 - alvo: Objetivo 6, "Falso Zero" e "framework condicional" (linha 83 da copia em fontes-t225/git/brain-README.md)

<!-- inicio-nota T-228 / OP-878 -->
> **Nota datada - 2026-10-09 (T-228; origem OP-878; base RES-T-225 e RC-T-225; superficie criada por T-237, OP-889).** O release
> publico `openai/math` (commit `fd4aeeb2`, familia 003, manuscrito *The Quasi-Riemann Hypothesis:
> A Zero-Free Half-Plane ℜs > 7/8*) declara provar, sem hipotese condicional, que ζ(s) e toda
> L-funcao de Dirichlet nao tem zero em ℜs > 7/8 (Teorema 1.1: *"has no zero in ℜs > 7/8."*
> [LIDO - excerto de 003a: §1-§2 + referencias + janelas, l.102]). Estado de verificacao
> declarado em 2026-10-09: os dois enunciados-alvo (ζ e Dirichlet, 7/8) constam de `main_results`
> do catalogo Lean do release; o catalogo declara `review: status: unchecked` e nao declara
> `sorry_count` para elas (nao declarado incompleto nao e o mesmo que declarado sem `sorry`); o Lean
> nao foi compilado nem verificado por este projeto; nenhuma revisao externa declarada. O manuscrito nao afirma a Hipotese de Riemann (l.109).
> Para este texto: a exclusao de um "Falso Zero" com σ > 1/2, apresentada como framework condicional,
> passa a ter, na sub-faixa σ > 7/8, declaracao incondicional de fonte externa.
> Esta nota nao retrata nem enfraquece nenhuma implicacao condicional deste texto (RC-T-225 A2:
> superado so na sub-faixa σ > 7/8; a faixa 1/2 < σ ≤ 7/8 fica exatamente como esta). Tudo acima
> e condicional a correcao do manuscrito, que o projeto nao julgou. Registro historico: o texto
> do dono acima desta nota nao foi alterado.
<!-- fim-nota T-228 / OP-878 -->

### Nota 2 - alvo: Objetivo 7, "Algoritmo polinomial para o problema do clique máximo"

<!-- inicio-nota T-276 / OP-952 -->
> **Nota datada - 2026-10-27 (T-276, `falhou` por critério de morte; registro OP-952; base RES-T-276 e RC-T-276).**
> (1) Equivalência: o problema de decisão CLIQUE é NP-completo (Karp 1972, não lido; página Wikipedia
> *Clique problem*, fonte secundária, lida por ferramenta). Logo um algoritmo polinomial para o clique
> máximo implica P = NP, e P = NP daria tal algoritmo por busca binária no tamanho. É argumento lógico,
> juízo e não experimento; o texto do dono acima não foi alterado. (2) O que T-276 apurou: a 378
> (`openai/math`, ETH falsa) conta #k-SAT em tempo subexponencial; se estiver correta, a codificação
> padrão com circuito de limiar de O(v) portas daria clique máximo em 2^{o(v)}, que é subexponencial
> e **não polinomial**. Essa derivação é condicional à correção da 378 e ao circuito de limiar (fonte
> não lida), e nenhum revisor externo a verificou. A 378 não contém algoritmo para clique, nenhuma linha
> do projeto ligada ao Objetivo 7 mudou de leitura, e a rota ficou como registro R1. Esta nota não retrata
> nem enfraquece o objetivo.
<!-- fim-nota T-276 / OP-952 -->

### Nota 3 - alvo: Objetivo 7, "Algoritmo polinomial para o problema do clique máximo" (complemento à Nota 2)

<!-- inicio-nota T-282 / OP-962 -->
> **Nota datada - 2026-10-31 (T-282; origem OP-962; base RES-T-282).** Complemento à Nota 2, que não é alterada. O paper da Anthropic *A 2^{o(n)} Time Algorithm for 3-SAT* (pasta `eth/` de `anthropics/formal-math`, commit `16a5ce41304f`, Apache-2.0; `paper.pdf` sha256 `7af518b09342c967ea371c74b8989806684c5d02aabe5763ca08554aff5025a0`, copiado em `fontes-t282/`) declara refutar ETH e enuncia, como Corolário 7 (p. 21–22), que para todo δ > 0 conta em O(2^{δn}) os conjuntos independentes e as cliques de tamanho s de um grafo com n vértices (qualquer número de arestas) e decide Clique no mesmo tempo [LIDO - §7, Corolário 7 e prova, texto integral do PDF, enunciado conferido na imagem da p. 21]. A prova de contagem reduz clique a conjunto independente no complemento e usa um circuito de O(n) portas que testa |S| = s, citando Impagliazzo–Paturi–Zane (2001, prova do Teorema 5); a redução de decisão é citada, não reproduzida. Separação: o que o paper traz como argumento próprio é a contagem e Dominating Set; a decisão de Clique em O(2^{δn}) o próprio paper diz que "follow[s] from prior work [IPZ01, FG04]" [LIDO - §1, p. 2; prova do Corolário 7, p. 21]. O circuito do paper é "a circuit with O(n) gates of two inputs" que testa |S| = s, citado de IPZ01, sem vocabulário de limiar [LIDO - Corolário 7, prova, p. 21; 0 hits para "threshold circuit" no texto extraído]; ele conta subconjuntos de tamanho exato e não é, por leitura, o circuito de limiar da Nota 2. Em relação à Nota 2: a construção do circuito segue não lida por este projeto (IPZ01 não aberto), a taxa explícita 2^{O(v log log v/√(log v))} não é enunciada no Corolário 7 (só 2^{δv} para todo δ > 0), e o Lean da fonte enuncia `ETHIsFalse` e o Teorema 1 (contagem de k-CNF), não o Corolário 7. O resultado continua **subexponencial e não polinomial**; o próprio paper diz que não resolve P vs NP diretamente nem dá algoritmos práticos [LIDO - §1, p. 1–2]. O paper se declara concorrente e independente da 378 (OpenAI) [LIDO - §1, p. 2]; este projeto não verificou nenhuma das duas fontes, e duas fontes que declaram o mesmo tipo de resultado não são verificação. Esta nota não retrata nem enfraquece o objetivo, nem altera o texto do dono.
<!-- fim-nota T-282 / OP-962 -->

## fontes-legadas/brain/shared/referencias/fatoracao_hibrida_crt_vs_sieve.md

# Fatoração Híbrida: O Paradoxo da Roda Gigante (Wheel Oversieving)
**Análise de Topologia CRT vs Array Sieve para Ataque de Fermat**

Durante o desenvolvimento do **Objetivo 3** (Fatoração de Chaves RSA usando Roda Primorial e o Método de Fermat), conduzimos um experimento fundamental para medir o impacto da "Roda 510510" acoplada a duas abordagens arquitetônicas distintas. Os resultados expuseram uma das limitações teóricas mais contraintuitivas da teoria dos números: o **Wheel Oversieving Paradox**.

## 1. O Experimento
O alvo foi um semi-primo de $\approx 10^{38}$:
$$N = 100010000000000000320050999999999999031$$
Cujos fatores conhecidos estão a uma distância de $\approx 500$ Trilhões um do outro, resultando em um alvo $A$ localizado a aproximadamente **12.5 Bilhões** de passos da raiz quadrada $\sqrt{N}$.

Testamos dois algoritmos para encontrar $A$:
1. **Fatorador Híbrido OMP (Topologia CRT)**: `fatorador_crt_omp.c`
   Utiliza a base primorial $M_1 = 30030$ e um primo arbitrário $M_2 = 215443$. Ele gera as ramificações de resíduos quadráticos válidos e usa o Teorema Chinês do Resto (CRT) para saltar diretamente para os números que satisfazem as condições de Fermat.
2. **Fatorador Sieve OMP (Bitmap/Janela)**: `fatorador_sieve_510510.c`
   Utiliza uma janela segmentada (Sieve) de $256$ KB em cache L2, alocada na memória RAM, "riscando" as raízes inválidas para 95 pequenos primos de forma análoga ao Crivo de Eratóstenes.

### Resultados Empíricos (Distância $D = 12.5$ Bilhões)
* **Topologia CRT (M1 = 30030):** $\approx 80$ milissegundos
* **Sieve Array (95 Primos):** $\approx 17.5$ segundos
* **Veredito:** O algoritmo topológico (Sem Memória) foi mais de **200 vezes mais rápido**.

---

## 2. O Paradoxo do Oversieving (Roda Gigante)

Quando tentamos aplicar a roda suprema $M_1 = 510510$ (incluindo o primo 17) na Topologia CRT, o programa sofreu um retardo massivo. A explicação reside na expansão do ciclo fundamental ($M_{tot}$):

* Com $M_1 = 30030$ e $M_2 = 215441$, $M_{tot} = 3.2$ Bilhões.
* Com $M_1 = 510510$ e $M_2 \approx 200000$, $M_{tot} \approx 55$ Bilhões.

Na Fatoração de Fermat, diferentemente da geração linear de primos, nós estamos buscando apenas **um único candidato $A$** num raio predefinido. 
Se a janela de busca $D$ for menor do que a roda $M_{tot}$ (ex: $D = 12.5$ Bilhões e Roda = $55$ Bilhões), a topologia CRT gera bilhões de combinações válidas cujos resultados simplesmente "caem fora" do limite superior da nossa busca. O processador despende 90% do tempo gerando saltos que ultrapassam o alvo. 
**Regra de Ouro:** A Roda Primorial ($M_{tot}$) não pode ser ordens de grandeza maior que a distância esperada $D$ dos fatores.

---

## 3. Matemática da Destruição: Adição vs Multiplicação

Por que o CRT original de 30030 superou o Bitmap Sieve tão drasticamente, mesmo o Sieve usando Cache L1/L2 e operações bitwise?

### O Custo do Sieve (Aditivo)
O Bitmap Sieve avalia **100%** do espaço numérico (cada $A$). 
Para descartar candidatos, ele executa um número de escritas de RAM diretamente proporcional à densidade de raízes.
O custo computacional é: $O\left(D \times \sum \frac{1}{p}\right)$
Como a soma do inverso dos pequenos primos excede $1.5$, o processador acaba realizando em média **$\approx 1.5$ escritas na memória para CADA candidato**.

### O Custo da Topologia CRT (Multiplicativa)
A topologia não armazena o espaço de busca na RAM. Ela cria as colisões válidas no espaço puramente algébrico através da congruência.
A densidade de números válidos $A$ cai multiplicativamente a cada primo adicionado à roda ($\approx \frac{1}{2}$ para cada primo):
* Na roda de $30030$, a densidade resultante de combinações válidas é de apenas **$\approx 4.8\%$**.
O algoritmo CRT salta em espaços $O(1)$ sobre $95.2\%$ da reta numérica sem gastar um único ciclo de clock ou byte de memória para "testar" esses números. O processador só avalia os $4.8\%$ da "nata" residual.

---

## 4. Conclusão da Pesquisa

A aplicação de L1/L2 e Bitmaps (como no SpokeBit V8 Harmonic) é a arquitetura imbatível para a **Geração Exaustiva de Primos** (Objetivo 1), pois nela não há limite de busca superior, o que recompensa o esforço cumulativo do "risco na memória".

Entretanto, para **Fatoração de Semi-Primos Modulares (Ataque de Fermat)** (Objetivo 3), onde queremos identificar uma agulha específica (colisão exata), a estratégia de Sieve sucumbe à ineficiência algorítmica da avaliação sequencial ($100\%$ do espaço de busca é tocado).
Neste cenário, a **Fatoração Híbrida via Topologia CRT (Zero-Memory)** sagrou-se como a abordagem matematicamente suprema, agindo como um "Telescópio Modular" capaz de transpor Bilhões de números com frações de milissegundos sem esbarrar no limite de latência de memória de silício.

## fontes-legadas/brain/shared/teorias/licoes_gnfs_matrioska.md

# O que a Matrioska pode aprender com o GNFS?

O **GNFS (General Number Field Sieve)** é o atual detentor do recorde mundial para fatoração RSA. Enquanto nossos métodos Diofantinos clássicos operam em tempo exponencial $O(\sqrt{N})$, o GNFS quebrou essa barreira atingindo complexidade sub-exponencial.

Para fazer o Expoente de Pesquisa de fatoração cair, precisamos entender **quais foram as quebras de paradigma** que o GNFS introduziu, e como podemos mapear essas ideias para a nossa **Arquitetura Matrioska (Coordenadas Primoriais)**.

---

## Lição 1: O Alvo Indireto (Fermat)

### Como nós fazemos hoje:
A Diofantina-30 tenta encontrar os fatores primos $p$ e $q$ diretamente. Ela diz: *"Eu sei que $p = 30a + O_p$ e $q = 30b + O_q$. Vou testar $a = 1, 2, 3\dots$ até que o resto se anule."* Isso é uma busca direta que escala de forma puramente exponencial.

### Como o GNFS faz:
O GNFS **já desistiu** de encontrar $p$ e $q$ diretamente. Ele utiliza o Algoritmo Diferença de Quadrados de Fermat. O objetivo é encontrar dois números inteiros $x$ e $y$ tais que:

$$x^2 \equiv y^2 \pmod N \quad \text{mas} \quad x \not\equiv \pm y \pmod N$$

Isso implica que $x^2 - y^2 = k \cdot N$, logo $(x-y)(x+y) = k \cdot N$. Calculando $\gcd(x-y, N)$, obtemos um fator não trivial de $N$ com alta probabilidade.

> [!TIP]
> **Reflexão para a Matrioska:** Será que podemos usar os contadores primoriais $(c_3, c_2, c_1)$ não para achar os fatores primos diretamente, mas para construir as coordenadas primoriais de $x$ e $y$ de forma a obtermos um quadrado perfeito módulo $N$?

---

## Lição 2: "Smoothness" (Números Suaves) e Batalhão de Formigas

### O Paradigma Clássico:
Tentar dividir $N$ por primos cada vez maiores.

### O Paradigma GNFS:
O GNFS escolhe um conjunto fixo de números primos pequenos (a **Base de Fatores**). Em seguida, ele seleciona números na faixa de $\sqrt{k \cdot N}$ e vê se eles podem ser fatorados **INTEIRAMENTE** usando apenas os primos da base. Esses são os números "suaves" (smooth numbers). 

Em vez de tentar achar a resposta diretamente em uma única operação pesada, o GNFS constrói um exército de pequenas "relações" parciais baseadas em números suaves.

> [!IMPORTANT]
> **Mapeamento para a Matrioska:** O GNFS usa números compostos por fatores pequenos. Na Matrioska, nossa "base" são os **coeficientes dos saltos primoriais**.
> Existe o conceito de um *"Vetor Matrioska Suave"*? Em vez de lidar com números inteiros enormes, deveríamos focar em gerar "assinaturas combinatórias" (onde a maioria dos contadores nas bases 30, 210, 2310 seja nula ou previsível)?

---

## Lição 3: O Poder da Álgebra Linear sobre $\text{GF}(2)$

### O Paradigma Clássico:
Se testar a posição $x$ falhar, testa-se a posição $x+1$ (o que a iteração de buscas lineares faz).

### O Paradigma GNFS:
Depois de juntar milhões de relações de números suaves, o GNFS ignora os números e olha **apenas para a paridade dos expoentes** dos fatores. 

Ele cria uma matriz colossal preenchida apenas com $0$s e $1$s. O objetivo é encontrar um subconjunto de linhas que, somadas módulo 2, resultem em um vetor nulo (o que significa que todos os expoentes dos primos são pares, gerando um quadrado perfeito). Ele usa **Eliminação Gaussiana** (ou algoritmos como Bloco Lanczos) para resolver o sistema.

> [!TIP]
> **O Salto da Matrioska:** Esta é a lição mais crítica. A expansão distributiva da Matrioska ($N = C_{p} \cdot C_{q} \dots$) gera carries que escorrem de uma base para outra. Se conseguirmos traduzir essas restrições dos coeficientes (como a composição das multiplicações parciais) em um **sistema de equações lineares**, poderemos abandonar a tentativa e erro iterativa. A resposta surgiria de uma redução matricial, que é uma operação Polinomial $O(V^3)$.

---

## Lição 4: Dois Mundos Paralelos (O "Number Field")

O "Segredo" que deu nome ao GNFS. O algoritmo Quadratic Sieve (QS) operava apenas no anel dos inteiros. O GNFS introduziu o uso de **Anéis Numéricos Algébricos**. Ele usa dois polinômios (um linear e um de grau algébrico) que compartilham uma raiz comum módulo $N$. Isso permite mapear cálculos entre o mundo dos racionais normais e o mundo exótico das extensões algébricas, trazendo os resultados de volta via um homomorfismo.

> [!NOTE]
> **Conexão com a Matrioska:** As rodas primoriais concêntricas (Base 2, Base 6, Base 30, Base 210...) se comportam como universos paralelos de congruência. Um evento (um primo) lança uma "sombra" única em cada dimensão primorial. 
> Em vez de calcular puramente na Base 30, podemos projetar o semiprimo $N$ simultaneamente na Base 210, 2310 e 30030, e encontrar relações de interseção (via Teorema Chinês dos Restos) que limitem rigidamente o tamanho das matrizes distributivas associadas a elas.

---

## Resumo: O Novo Caminho da Pesquisa de Fatoração

Para superar a barreira exponencial na fatoração de semiprimos no framework Matrioska, devemos:

1. **Parar de buscar $[p, q]$ por pura iteração.**
2. **Definir o que é uma "Relação" na Álgebra de Coeficientes.**
3. **Mapear as equações distributivas (com seus carries) como um Sistema de Equações ou uma Matriz Booleana.**
4. **Transformar a Fatoração em um problema de redução de matriz.**

## fontes-legadas/brain/shared/teorias/fatoracao_sistema_booleano_gf2.md

# Fatoração como Sistema de Equações Booleanas (Colapso Algébrico)

A Fatoração Primorial — especificamente o modelo do semiprimo $N$ na Base-30 expresso como:

$$M = 30ab + O_q a + O_p b$$

pode ser transcrita como um **Sistema de Equações Simultâneas** sobre a base bi-radix no corpo de Galois de dois elementos ($\text{GF}(2)$). Isso permite enquadrar o problema em termos de álgebra linear booleana e solvers de satisfiabilidade (SAT).

---

## 1. A Desconstrução dos Termos para Binário

Convertendo os coeficientes da Base-30 para representação binária pura:

$$a = \sum_{i=0}^{k} a_i 2^i \quad \text{onde } a_i \in \{0, 1\}$$

$$b = \sum_{j=0}^{k} b_j 2^j \quad \text{onde } b_j \in \{0, 1\}$$

O alvo $M$ é uma matriz constante de bits conhecidos:

$$M = [M_0, M_1, M_2, \dots, M_K]$$

Para cada termo da nossa equação, analisamos a contribuição bit a bit, representando a adição como $\oplus$ (XOR) e a multiplicação como $\land$ (AND).

### O Termo Linear $(O_q \cdot a + O_p \cdot b)$

Como a roda primorial mod 30 pula múltiplos de 2, 3 e 5, os offsets $O_p, O_q$ são estritamente **ímpares** ($O_p, O_q \equiv 1 \bmod 2$). Portanto, o bit menos significativo (LSB) de ambos os offsets é 1.

Para qualquer bit de índice $k$, esta parcela contribui na equação de forma linear:

$$\text{Termo}_k = (a_k \oplus b_k) \oplus \text{carries\_secundarios}(a_{<k}, b_{<k})$$

### O Termo de Explosão Não-Linear $(30ab)$

O primorial 30 em binário é $11110_2$. Ele atua como um multiplicador que desloca e replica (via bit-shift) o sub-produto não-linear $a \cdot b$:

$$30 \cdot (a \cdot b) = (2^4 + 2^3 + 2^2 + 2^1) \cdot (a \cdot b)$$

Seja $P = a \cdot b$. A coordenada $P_k$ é formada pela convolução AND:

$$P_k = \bigoplus_{i+j=k} (a_i \land b_j)$$

Ao multiplicar por 30, o resultado contribui para os bits de $M$ assim:
- No bit 0: Contribuição é **$0$** (pois 30 é par, não afeta o bit 0).
- No bit 1: Contribui com $P_0$ ($a_0 \land b_0$).
- No bit 2: Contribui com $P_1 \oplus P_0$.
- No bit 3: Contribui com $P_2 \oplus P_1 \oplus P_0$.

---

## 2. A Malha do Sistema Linear de Fatoração

Se chamarmos $C_k$ de função de Carry (vai-um) que herda as contagens do bit anterior, a fatoração se resume ao seguinte sistema exato sobre $\text{GF}(2)$:

**Ao Nível do Bit 0:**

$$M_0 = a_0 \oplus b_0 \quad (\text{100% Linear})$$

**Ao Nível do Bit 1:**

$$M_1 = a_1 \oplus b_1 \oplus (a_0 \land b_0) \oplus C_1$$

*(Onde $C_1$ provém dos shifts constantes de $O_p$ e $O_q$. Se $O_p = 7 = 0111_2$, seus bits superiores vazam aqui).*

**Ao Nível do Bit 2:**

$$M_2 = a_2 \oplus b_2 \oplus (a_1 \land b_0 \oplus a_0 \land b_1) \oplus (a_0 \land b_0) \oplus C_2$$

---

## 3. Estratégias de Resolução

A fatoração bit a bit revela que a árvore de decisões do Lifting 2-ádico é a resolução iterativa dessa malha. Para colapsar essa malha algebricamente sem busca iterativa, duas abordagens principais são viáveis:

1. **Linearização e Bases de Gröbner (Algoritmo XL):**
   Linearizar os termos cruzados tratando cada produto não-linear $a_i b_j$ como uma nova variável independente $V_{ij}$. Isso converte o sistema quadrático booleano em um macro-sistema linear $AX = Z$, resolvível via Eliminação Gaussiana em tempo polinomial $O(v^3)$, cruzando as dependências de volta via restrições de consistência ($V_{ij} = a_i \land b_j$).

2. **Resolução via SAT Solvers:**
   Como a lógica de circuitos XOR, AND e OR é completamente representável em Forma Normal Conjuntiva (CNF), a equação pode ser codificada em formato DIMACS CNF. SAT solvers modernos (utilizando CDCL - *Conflict-Driven Clause Learning*) conseguem resolver esse tipo de estrutura triangular forçada rapidamente por propagação de unit-clauses e aprendizagem de conflitos, deduzindo bits das folhas para a raiz e eliminando ramos inconsistentes de forma dedutiva em vez de computacional.

## research/oportunidades/OP-1020-google-research-cogentic-gemini-4-publicou-fatoracao-incondi.md

---
id: OP-1020
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: em_tarefa
origem: dono (chat 2026-11-27) + busca do arquiteto
papel_alvo: planejador
criado_em: 2026-11-27
atualizado_em: 2026-11-27
---

# OP-1020 — Google Research (Cogentic, Gemini 4) publicou fatoracao incondicional Las Vegas em L_N[1/3,105] e deterministica em L_N[3/4,o(1)] (google-research/cogentic_research_papers); ler frente ao Objetivo 3

## Oportunidade

Uma tarefa le os dois papers de fatoracao do Cogentic (https://github.com/google-research/google-research/tree/master/cogentic_research_papers, pastas integer_factorization e deterministic_factoring_l34) e diz se algo muda na leitura do Objetivo 3 (fatoracao hibrida de semiprimos). [LIDO - README de integer_factorization, por curl em 2026-11-27]: algoritmo Las Vegas de erro zero, tempo esperado L_N[1/3,105] e espaco L_N[1/3,40], primos certificados por AKS, sem hipotese; Lean 4 declarado completo mas a ser publicado em submissao separada; texto e Lean inteiramente gerados pelo Cogentic (Gemini 4). [LIDO - README de deterministic_factoring_l34]: fatoracao deterministica em O(exp(3 (ln N)^{3/4})) = L_N[3/4,o(1)], e nao-residuo quadratico deterministico em exp(O((ln p)^{1/2} ln ln p)). Nenhum paper lido no corpo.

## Por que vale

O Objetivo 3 trata da fatoracao; um resultado incondicional em L[1/3] (antes, rigoroso so L[1/2] por fonte secundaria, Lenstra-Pomerance 1992, nao lido) e o marco teorico mais proximo. Fonte secundaria (daily.dev, resumo de comunidade): a constante 105 e muito maior que a do crivo de corpo de numeros heuristico, sem impacto criptografico. Nao revisado por pares; Lean nao publicado.

## Custo estimado

Uma tarefa de leitura: copiar verbatim README e paper.pdf das duas pastas para fontes-tNNN/ (licenca: daily.dev diz CC-BY-4.0 para o paper de fatoracao e Apache-2.0 para os demais; conferir no README), ler corpo nas secoes do teorema principal e comparar com o texto do Objetivo 3. Outras 8 pastas (Nash, log-rank, reconstrucao de arestas, log discreto em caracteristica fixa etc.) ficam fora, salvo se a leitura achar ligacao a um objetivo.

## Critério de morte

Morre se, lido o corpo, nenhum enunciado dos dois papers tocar afirmacao do Objetivo 3 ou de claim ligado a ele (o Objetivo 3 e sobre semiprimos fracos via Fermat/Cayley, nao sobre cota assintotica geral).

## Busca de duplicata

planejador-OP1020-s1, 2026-11-27. Comando: `node research/ferramentas/busca-literal.js buscar --termo cogentic --termo "L_N[1/3" --termo "Lenstra-Pomerance" --em research/oportunidades --em research/tarefas --em research/objetivos --em research/claims --ignorar-caso`. Motor: `rg-harness`, ripgrep 14.1.1 [relato: saida de busca-literal.js motor], paridade bidirecional nao aferida; `research/claims` nao existe neste checkout (nao varrido). Denominador: 24335 arquivos varridos nas raizes existentes, 24 ilegiveis (relato do script de resumo do hit; raizes de `research/tarefas`). Controle positivo: a propria OP-1020 (.md e .log.md) foi reencontrada pelos tres termos pelo mesmo caminho; nenhum outro arquivo casou nenhum dos tres termos. Ausencia relatada so para essas tres cadeias em research/oportunidades, research/tarefas e research/objetivos, nao em fontes-legadas/. Nenhuma duplicata.

## Decisão

**Aceita pelo planejador em 2026-11-27 por `planejador-OP1020-s1`.** Encaminhada para `T-310`.

**aceita** — planejador-OP1020-s1, 2026-11-27, por ordem do dono no chat ("pode seguir com OP-1020"). Criterio: pesquisa com artefato produzivel (fonte publica em repositorio com commit fixavel; os READMEs foram lidos por `curl` pelo arquiteto em 2026-11-27, relato da propria OP), criterio de morte mensuravel (a OP o declara), nao duplicata (busca acima, com denominador e controle positivo), cabe num ciclo (copia verbatim de duas pastas, leitura do corpo de dois papers em tres trechos, comparacao por afirmacao com o Objetivo 3). Motivo: o Objetivo 3 diz que a reducao para sub-exponencial nao basta para 2048 bits; um resultado incondicional em L[1/3] e fonte primaria nova para o contexto assintotico desse enunciado, e so a leitura do corpo (AGENTS.md secao 2.11) diz se ele toca o texto, o complementa ou o deixa intocado. Limites declarados: o Objetivo 3 trata de semiprimos fracos via Fermat/Cayley e nao de cota assintotica geral; a tarefa nao reivindica que o Objetivo 3 mude. Lean nao publicado, nao compilar. Qualquer mudanca em `research/objetivos/OBJETIVOS.md` so como nota datada proposta em outbox/propostas.md, fora do bloco do dono.
