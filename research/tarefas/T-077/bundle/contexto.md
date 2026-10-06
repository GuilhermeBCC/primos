---
id: bundle:eea2ffaa-eae5-41e6-bea5-fa49c8bcb59e:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:eea2ffaa-eae5-41e6-bea5-fa49c8bcb59e
---

# Contexto — T-077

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

## research/tarefas/T-053/tarefa.md

---
id: T-053
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-053
estado_operacional: concluida
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: nenhuma orbita fechar nos quatro primos, ou toda orbita que fecha ter vetor de coeficientes identicamente zero (o mesmo colapso que matou os 11 candidatos de graus/caudas em T-050) — negativo limpo que encerra a linha vertical de S1.
criado_em: 2026-08-16T15:06:36.122Z
atualizado_em: 2026-08-26T23:37:13.155Z
---

# T-053 — orbitas de D4 sob o estabilizador dos 14 fatores, o pivo que S1-311 declara

## Objetivo

as orbitas de `D4` sob o grupo que permuta os 14 fatores de `c4(Gamma_e)` produzem, no gate completo em `p=61,73,89,97`, algum candidato que fecha e sobrevive ao nulo de emparelhamento e ao teste anti-R-13.

## Instrucoes

Proposta pelo executor de T-050, confirmada por agente-1. Motivo declarado: `S1-311` diz textualmente "se falhar ou colapsar para identidade, pivotar para orbitas". T-050 mediu as duas condicoes de uma vez: 464 candidatos, 11 fecham nos quatro primos, e os 11 sao identidade formal que nem depende de `p`. O pivo esta autorizado pela propria fila e nao foi executado em T-050 porque orbitas nao eram daquela tarefa. Entrada ja disponivel: a decomposicao por estratos so usa `(zeros, negs)`, que e um invariante grosseiro demais — orbitas separam quadruplas que os estratos agregam, e o enumerador parametrizado de T-050 (`outbox/codigo/reenumera_counts_controle.cpp`) ja percorre `D4` para sete primos em 12,8 s. CRITERIO DE MORTE: nenhuma orbita fechar nos quatro primos, ou toda orbita que fecha ter vetor de coeficientes identicamente zero (o mesmo colapso que matou os 11 candidatos de graus/caudas em T-050) — negativo limpo que encerra a linha vertical de S1. NAO promover claim e nao escrever em obsidian/.

## research/tarefas/T-053/outbox/resultado.md

---
id: T-053-resultado
tipo_documento: operacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-2
tarefa_id: T-053
papel: agente-cientifico
prefixo: STV
criado_em: 2026-08-20
atualizado_em: 2026-08-25
---

# T-053 — S1-311, clausula final: orbitas de D4 sob `G = S4 x C2`

## 0. Estado de execucao

- **execucao: `passou`.** Nenhuma das duas metades do criterio de morte disparou, e o
  criterio de sucesso **como esta pre-registrado** — *"nao e identidade formal em `Z[p]`"* —
  e satisfeito por **36** candidatos. As duas leituras do controle decisivo discordam sobre
  esses 36, mas nao sao co-iguais: a formula pre-registrada nomeia o anel, e por isso vincula
  a leitura de §7.2; §7.1 e uma operacionalizacao dela que a **propria entrega mede
  invalida** (36 falsos positivos). O veredito sob a outra leitura tambem esta emitido em §8,
  e a divergencia de montagem segue registrada em `OP-236`. Detalhe em §8. **`passou`
  significa apenas que a execucao satisfez o criterio pre-registrado** (papel §8): nao e
  hipotese provada nem claim confirmado, e §7.5 continua valendo integralmente.
- **rigor alcancado:** R2 (computacional local, reprodutivel, ground truth conferido contra
  tabela congelada antes de qualquer resultado, dois controles pre-registrados medidos,
  incluindo o **poder** do nulo que `RC-T-050` achado 1 cobra).
- **metade formal do criterio de morte:** **nao** disparou. Todos os artefatos do gate
  reproduziram; nada foi devolvido; o bundle bastou.

Isto **nao** e claim promovido nem classificacao. Quem julga merito e o `revisor-critico`;
quem integra e o `revisor-integrador`.

## 1. Hipotese pre-registrada

Escrita antes de qualquer medicao, em `outbox/hipotese-pre-registrada.md`
(sha256 dos primeiros 16 hex: `72e927dc855dbec8`).

- **Hipotese:** se a camada vertical de `c4(Gamma_e)` deixa residuo aritmetico numa resolucao
  mais fina que os estratos `(zeros, negs)`, entao alguma orbita `O` sob `G = S4 x C2` tem
  `T_O(p) ≡ 0 mod (p-5)` nos quatro primos **e** nao e identidade formal.
- **Criterio de sucesso:** `>=1` candidato fecha nos quatro primos **e** nao e identidade
  formal **e** o nulo de emparelhamento tem poder medido `> 0` e o candidato fecha com
  frequencia baixa sob ele.
- **Criterio de morte (verbatim de `tarefa.md`):** nenhuma orbita fechar nos quatro primos,
  **ou** toda orbita que fecha ter vetor de coeficientes identicamente zero.

Duas **predicoes estruturais** foram registradas junto, para que a conferencia fosse
falseavel e nao retrospectiva. Ambas se confirmaram:

| predicao | medicao | fonte |
|---|---|---|
| `zeros = 0` em todo `D4`; histograma vive em `{-1,+1}^14`, `<= 16384` padroes | confirmada: `estratos_negs_ocupados` = 15 em `p=97`, e a coluna `zeros` bate 0 nas 15 linhas congeladas | `outbox/tabelas/saida_gate_orbitas_s1_311.txt` |
| `W_S` constante em cada orbita, logo `T_O = |O| · W_rep` | confirmada: 114.688 pares (orbita, primo) conferidos, **0 violacoes**, desvio maximo 0 | idem, secao `[PREDICAO_2_W_CONSTANTE_NA_ORBITA]` |

A segunda predicao tem consequencia que importa para ler o resto: a orbita nao produz um
objeto novo alem da soma de caracteres individual — ela a **pesa** por `|O|`. Sob `G`, nao
existe refinamento mais fino de `e_d` do que este.

## 2. Rota do enumerador (criterio de aceitacao 7 / conflito 1 / `OP-174`)

O enumerador parametrizado de `T-050` nao esta no bundle. Reescrevi a partir do ancestral
congelado `arquivos/legacy/labs/sato_tate_vertical_cliques/validacoes/granular_p97_estratos_sinais.cpp`,
em `outbox/codigo/enumera_padroes_sinais.cpp`. Duas mudancas, exatamente as que as Instrucoes
preveem, e nada mais:

1. **`p` parametrizado:** `std::array<int, 97> chi` → `std::vector<int> chi(p)`, `p` vem de
   `argv`. `all_factors()`, `factor_value()`, `mod_norm()` e a construcao de `chi` estao
   verbatim do ancestral;
2. **acumulador trocado:** `count[zeros][negs]` → histograma sobre o **padrao de sinal**
   (mascara de 14 bits, bit `i` = 1 sse `chi(fator_i) = -1`).

A mudanca 2 e mais forte do que "agregar por orbita", e de proposito: o padrao de sinal e
estritamente mais fino que `(zeros, negs)` **e** que a orbita, entao os dois se recuperam
dele sem reenumerar `D4`. Como `zeros = 0` sempre (predicao 1), ha no maximo `2^14 = 16384`
padroes, e a soma sobre orbita sai de `T_O = Σ_{S∈O} W_S` com `W = ` transformada de
Walsh-Hadamard do histograma — `14 × 16384` operacoes por primo em vez de reenumerar.

**A perda medida foi a que as Instrucoes anteciparam** ("poucas linhas"), e nao maior:
confirmo, e nao ha achado aqui. Custo total, medido por `time` sobre o laco unico que gera os
20 histogramas do zero: **34,529 s** de parede para `p = 13` a `p = 197`, somando
**6.361.735.296** quadruplas de `D4` (`Σ_p (p-2)(p-3)(p-4)(p-5)` sobre os 20 primos).
Ambiente: `g++ -O2 -march=native`, MinGW-W64 x86_64-ucrt-posix-seh 15.2.0, Windows 11,
execucao de um nucleo (sem threads).

## 3. Ground truth — conferido antes de qualquer interpretacao (papel §3)

Nenhum numero abaixo foi lido antes destas conferencias passarem. Todas saem no **output**
dos proprios programas, nao em teste separado.

| conferencia | quantidade | divergencias | fonte |
|---|--:|--:|---|
| sha256 das fontes congeladas do bundle contra `prova-contexto.md` | 65 | **0** | conferido no aceite |
| celulas de `granular_p97_estratos_sinais.csv` recomputadas pelo enumerador novo | 120 | **0** | `enumera_padroes_sinais.exe 97 ... <csv congelado>` |
| valores-resumo do `.txt` congelado de `p=97` (`grau7_res=68`, `grau8_res=48`, `grau7_plus_8_res=24`, `todos_graus_positivos_res=8`, `produto_formula_res=8`) | 5 | **0** | idem |
| celulas das 3 tabelas de estratos congeladas (61/73/89/97), 57 linhas | 228 | **0** | `gate_orbitas_s1_311.js` |
| linhas do gate congelado `mapa_estratos_nao_globais_s1_309.csv` reproduzidas | 29 | **0** | idem |
| `91` pares → 7 classes `Q1..Q7` nos tamanhos que o modulo congelado declara | 7 | **0** | idem |
| `|D4| = (p-2)(p-3)(p-4)(p-5)` nos 20 primos (`d4_count` = `expected_d4`, `d4_ok`) | 20 | **0** | enumerador |
| `chi` de Legendre: `Σ chi = 0`, imagem em `{-1,0,1}`, `chi(-1) = +1` | 20 primos | **0** | enumerador |
| mascaras reconferidas pela rota verbatim (`factor_value` + `chi`) contra a rota rapida | 193/primo | **0** | enumerador |

**Correcao de fonte, exigida pela devolucao formal do evento `000016` e medida por mim antes
de escrever.** A linha do `|D4|` atribuia a conferencia dos 20 primos a
`gate_orbitas_s1_311.js`, pela cadeia de `idem` que comeca na linha das tabelas de estratos.
A atribuicao estava **errada**: aquele script imprime `|D4|=` em **7** primos
(`TODOS = GATE_PRIMES + FORA_DO_GATE = 61, 73, 89, 97, 101, 109, 113`, linhas 21-23 e 152-160),
e `tabelas/saida_gate_orbitas_s1_311.txt` tem exatamente **7** linhas `|D4|=`. A fonte certa e
o **enumerador**, que imprime `d4_count`, `expected_d4` e `d4_ok` para cada `p` que recebe
(`enumera_padroes_sinais.cpp` linhas 171 e 179) e que rodou nos 20 primos de `p=13` a `p=197`
(§2). Reconferi regenerando `p=13` com o `.exe` congelado da outbox: `d4_count=7920`,
`expected_d4=7920`, `d4_ok=True`, `status_ground_truth: PASSOU`, e
`tabelas/hist_sinais_p13.csv` saiu com o mesmo `sha256`
(`d55c354c968f1f5c60f82bf6b95f1e05101ac34c58180bb8e7ca4051795e2643`). **O denominador 20 esta
certo e o preambulo desta secao continua valendo**: a conferencia sai no output do programa.
A mesma conferencia existe ainda como `throw` silencioso em `modelo_p_u_blind.js` linhas
110-111 (`AJUSTE` de 16 + `CEGOS` de 4 = 20) e em `polinomialidade_anti_r13.js` linhas
104-105 (16 primos), mas essas sao redundantes e **fora** do output, e por isso nao sao a
fonte que a tabela cita.

`grupo_ordem = 48`, `orbita_respeita_classe = true`: a acao `transform_factor(f, perm,
swap_anchor)` que reconstrui em JS reproduz a particao congelada dos 91 pares em
`{Q1:4, Q2:12, Q3:12, Q4:24, Q5:24, Q6:12, Q7:3}`.

**Conferencia independente do item 3 da montagem.** `N_all_positive(p)` medido pela minha
enumeracao: `0, 0, 0, 1680, 0, 1680, 2520` para `p = 61, 73, 89, 97, 101, 109, 113` —
identico ao que `OP-115` congela. A montagem esta certa neste item.

## 4. Multiplicidade — o denominador, antes de qualquer fechamento (criterio 4)

| quantidade | valor |
|---|--:|
| subconjuntos dos 14 fatores | 16.384 |
| orbitas sob `G` (incluindo o conjunto vazio) | 572 |
| **orbitas ao gate, graus `d = 1..14`** | **571** |
| candidatos de nivel 2 (5 agrupamentos pre-registrados sobre o rotulo de grau da orbita) | 27 |
| **total de candidatos ao gate** | **598** |
| fecham nos quatro primos (nivel 1) | 256 |
| fecham nos quatro primos (nivel 2) | 4 |
| **total de fechamentos** | **260** |

Orbitas por grau, e quantas fecham:

| grau | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| orbitas | 2 | 7 | 18 | 40 | 68 | 96 | 108 | 96 | 68 | 40 | 18 | 7 | 2 | 1 |
| fecham | 2 | 7 | 18 | 40 | 49 | 73 | 30 | 28 | 4 | 3 | 1 | 1 | 0 | 0 |

**Leitura da multiplicidade, e ela e o contrario da de `T-050`.** `T-050` levou 464
candidatos e teve 11 fechamentos (~2,4 %). Aqui sao 260 fechamentos em 598 candidatos —
**43,5 %**. Uma taxa dessa ordem nao e "candidato raro sobrevivendo ao acaso": e sinal de que
o gate esta medindo uma propriedade que quase metade da familia tem. §7 mede qual.

Tabela por candidato: `outbox/tabelas/gate_orbitas_s1_311.csv` (571 linhas) e
`outbox/tabelas/gate_agrupamentos_orbitas_s1_311.csv` (27 linhas).

## 5. `primos_presentes` em toda linha (criterio 5 / conflito 2 / `OP-116`)

Toda linha das duas tabelas traz `primos_presentes` e `status_incompleto`. Medicao:
**`primos_presentes = 4` em 598 de 598 linhas; `INCOMPLETO` em 0; linhas `INCOMPLETO`
contadas como fechamento: 0.**

**A familia de orbitas nao herda o defeito de `OP-116`, e a razao e estrutural, nao sorte.**
`T_O(p) = Σ_{x ∈ D4(p)} Σ_{S∈O} Π_{f∈S} chi(f(x))` e uma soma sobre **todo** `D4`, que e
nao-vazio em todo primo do gate. Nao existe "orbita ausente num primo" do jeito que existe
"estrato ausente num primo". A previsao da montagem — "sob orbitas o risco e maior, nao
menor" — **nao se confirmou**, e registro isso como o achado que e: o risco previsto vinha de
orbitas produzirem grupos de suporte estreito, mas o suporte de um candidato de orbita e o
`D4` inteiro, nao um estrato. Isto **nao** desfaz `OP-116`, que segue valendo para a familia
de estratos de `T-050`.

## 6. Controle 1 — nulo de emparelhamento, com o **poder medido** (criterio 6)

`RC-T-050` achado 1 mediu que este nulo teve poder **exatamente zero** em `T-050` (`57/57`
counts divisiveis por 4). Nao herdei nem assumi nenhum dos dois lados: medi para a minha
familia. O analogo para orbitas e permutar o histograma entre os 16.384 padroes de sinal
dentro de cada primo — preserva `|D4|` e a marginal do padrao.

| metrica | valor |
|---|---|
| permutacoes `M` | 200 (piso do papel: 20) |
| fechamentos por permutacao | ⟨·⟩ = **0,010** ± 0,099, min **0**, max **1** |
| observado real | **260** |
| candidatos que fecham em `200/200` permutacoes | **0** de 260 |
| **poder do nulo, por candidato que fechou** | **1,000** para os 260 (cada um fecha em `0/200`) |
| percentil extremo resolvivel | `1 − 1/200` = p99,5 |

**Aqui o nulo e um controle de verdade, ao contrario de `T-050`** — e a diferenca tem
mecanismo: em `T-050` os candidatos que fechavam tinham coeficiente identicamente zero, e
embaralhar `count` nao mexia neles; aqui o fechamento depende da estrutura geometrica de
`D4`, que a permutacao destroi.

**E, mesmo assim, ele nao decide a pergunta desta tarefa.** O nulo separa "estrutura" de
"acaso". Nao separa **estrutura aritmetica** de **identidade formal** — uma identidade formal
tambem e destruida pela permutacao e tambem daria poder 1,000. As Instrucoes ja diziam qual e
o controle decisivo, e e o proximo.

## 7. Controle 2 (decisivo) — anti-`R-13`, e ele **explica o gate inteiro**

### 7.1 Leitura literal do criterio pre-registrado

Instrucoes, controles, item 2, verbatim: *"Avalie o candidato como expressao em `p` **fora**
do gate: em primos `p = 1 mod 4` nao usados no gate (`101, 109, 113`) [...]. Se a igualdade
persistir ali, o candidato e identidade formal em `Z[p]`."*

Medicao: **os 260 fechamentos persistem em `101, 109, 113`.** Nenhum e refutado.
Ampliei para 16 primos `≡ 1 mod 4` (`13` a `157`): **os 260 fecham em 16/16.**

Pela letra deste criterio, **260 de 260 sao identidade formal** e a linha morre aqui.

### 7.2 Leitura verbatim de `R-13`, que e mais estrita e discorda

`RETRACTIONS.md` linha 21 define o modo de falha: *"sao polinomios puros em `p` → identidade
formal em `Z[p]` (vale composto/negativo/zero), sem conteudo aritmetico"*. O marcador nao e
"persiste noutros primos" — e **ser polinomio em `p`**, o que se testa e vale onde a
aritmetica nem existe.

Implementei esse teste em aritmetica exata (`BigInt` racional, sem ajuste numerico):
ajuste de polinomio em 5 primos, **predicao fora da amostra em 11**. Ground truth do proprio
testador: `|D4|` e polinomio de grau 4 conhecido, e o testador tem de redescobri-lo — grau
medido 4, `11/11` predicoes exatas, `P(5) = 0`.

| classe | orbitas | |
|---|--:|---|
| **FECHA e e polinomio em `p`** | **220** | identidade formal, no sentido exato de `R-13` |
| **FECHA e nao e polinomio em `p`** | **36** | sobrevivem a este criterio |
| FALHA e e polinomio em `p` | **0** | — |
| FALHA e nao e polinomio | 315 | — |

Para os 220, a identidade foi confirmada **onde a interpretacao aritmetica nao existe**,
como `R-13` exige — e o resultado e `220/220` em cada braco:

- `P(5) = 0` exato: **220/220**;
- `(p-5) | P(p)` em `p` composto `{9, 15, 21, 25, 33, 49}`: **220/220**;
- em `p` negativo `{-3, -7, -11}`: **220/220**;
- em `p = 0`: **220/220**.

Graus: 108 de grau 1, 103 de grau 2, 9 de grau 3.

**`FALHA & polinomio = 0` e o numero que importa: ser polinomio em `p` e condicao
suficiente para fechar o gate, sem uma excecao em 220.**

### 7.3 O mecanismo, testado como explicacao rival e nao como narrativa

Explicacao rival: `D4` e **vazio** em `p = 5` — conferido por enumeracao direta, nao por
extrapolacao: `F_5` tem so 3 valores fora de `{0,1}`, e nao ha 4 distintos, logo `|D4| = 0`.
Entao toda forma fechada de `T_O` se anula em `p = 5`; e **quando `(p-5)` divide a forma
identicamente**, o residuo `mod (p-5)` e zero em todo primo e o gate fecha por construcao.

Isso e falseavel, e prediz algo especifico: fechar `⟺` divisibilidade **identica** por
`(p-5)`, e **nao** apenas anular-se no ponto. Medido sobre as 439 orbitas que tem forma
fechada exata:

| | `(p-5)` divide identicamente | nao divide |
|---|--:|--:|
| **FECHA** | **249** | **0** — celula livre |
| **FALHA** | **0** — **forcada por algebra** | **190** |

**A celula `FALHA & divisivel` nao poderia ser diferente, e por isso nao e evidencia.** Se a
forma fechada e exata e `(p-5)` a divide identicamente, entao `T_O(p) ≡ 0 mod (p-5)` em todo
primo e o candidato fecha **necessariamente**: `FALHA & divisivel = 0` e consequencia
algebrica, nao medicao. O conteudo empirico do quadro esta inteiro na outra celula, e o que
se pode afirmar dela e **zero excecao na unica celula livre** (`FECHA & nao divide = 0`, em
249 fechamentos com forma fechada) — nao "concordancia 100,00 %", que soma o teorema à
medicao. E o discriminante e mesmo a divisibilidade identica, nao o ponto: **439 de 439**
modelos se anulam em `(p, u²) = (5, 1)` — inclusive os 190 que falham.

**Consequencia, e ela e sobre o gate e nao sobre os candidatos:** sobre as orbitas que
admitem forma fechada exata, o gate `mod (p-5)` de `S1-309`/`S1-311` se comporta como
**detector de divisibilidade por `(p-5)` na forma fechada**. Ele nao mede conteudo
aritmetico; mede uma propriedade algebrica da forma fechada do candidato. **O denominador,
declarado porque a frase nao vale como universal:** o quadro cobre **439 de 571** orbitas —
as que admitem forma fechada exata na escada de bases de §7.4 — e explica **249 de 256**
fechamentos. As **7** orbitas que fecham sem forma fechada (§7.4) ficam **fora** deste
mecanismo e nao estao cobertas pela afirmacao. Nao interpreto alem disso, e registro como
oportunidade.

### 7.4 Os 36 que sobrevivem a §7.2 — reportados antes de interpretar (papel §7)

**Esperado:** que o pivo para orbitas repetisse `T-050` — fechamentos colapsando em
identidade. **Observado:** 36 orbitas fecham nos 16 primos e **nao** sao polinomio em `p`.
**Por que e estranho:** `FALHA & polinomio = 0` diz que polinomialidade e suficiente para
fechar; estes fecham sem ela.

Testes que distinguem bug de fenomeno, e os resultados:

1. **fecham nos 16 primos, ou so nos 4 do gate?** — `36/36` fecham em 16/16;
2. **sao quasi-polinomios (polinomio dentro de cada classe `p mod 8`)?** — **0 de 36**;
3. **o ajuste foi azarado?** Reajustei numa amostra disjunta (`13,17,29,37,41`) —
   **0 de 36** viraram polinomio, e o **controle passou**: `220/220` dos ja classificados
   como polinomio seguem polinomio na outra amostra;
4. **tem forma fechada em `(p, u²)`, com `p = u² + v²` e `u` impar?** Ajuste exato em 16
   primos, predicao **cega** em 4 primos (`173, 181, 193, 197`) que foram **enumerados
   depois** de a hipotese ser formada. **Isto e busca de modelo, e a escada de bases fica
   declarada aqui e nao so no codigo:** `outbox/codigo/modelo_p_u_blind.js` linhas 73-79 tem
   **tres** bases de monomios `p^i (u²)^j` — **6, 10 e 15** monomios, graus totais 2, 3 e 4 —
   e escolhe, por candidato, a **menor que ajusta exato** (linhas 156-160). Distribuicao
   medida, recontada de `outbox/tabelas/modelo_p_u2.csv` coluna `base_usada`: das **439** com
   modelo exato, **425 usaram a base de 6**, **14 a de 10** e **0 a de 15**; entre os **29**
   sobreviventes com modelo, **24 usaram 6**, **5 usaram 10** e **0 a de 15**. Em todos,
   `livres = 0` (coluna `livres`, 0 linhas com valor diferente de zero em 439) — o sistema e
   determinado, o `rank` iguala o tamanho da base. Com 16 primos de ajuste, isso e 10 ou 6
   restricoes satisfeitas exatamente **alem** do ajuste, mais as 4 predicoes cegas:

| | |
|---|--:|
| dos 36, com modelo `(p, u²)` exato predizendo `4/4` cegos | **29** |
| destes, que dependem de `u` (algum coeficiente de `u²` nao nulo) | **29** |
| dos 36, sem modelo em nenhuma base testada (grau total `<= 4`) | **7** |

Ground truth do ajustador, nos dois sentidos: rejeita as bases de grau `<= 2` e `<= 3` para
o alvo `|D4|` de grau 4 (`true`, `true`), aceita a de grau `<= 4`, prediz `4/4` cegos, e da
coeficientes de `u²` exatamente **zero** — como tem de dar, porque `|D4|` nao depende de `u`.

Forma fechada legivel, exibida porque e curta e verificavel (orbita 38, grau 6, `|O| = 24`),
com coeficientes exatos na base `[1, p, u², p², p·u², u²²]` = `480, -336, 480, 48, -96, 0`:

```
T_O(p) = 48 · (p - 5) · (p - 2 - 2u²)
```

O fator `(p-5)` aparece **explicito** — e por isso ela fecha, pelo mecanismo de §7.3.

**O gate de tautologia nao foi aplicado as 29 formas em `(p, u²)`, e declaro por que.** Para
os 220 polinomios em `p`, §7.2 o roda inteiro (composto, negativo, zero — `220/220` em cada
braco). Para as formas em `(p, u²)` a avaliacao **nao existe**: conferi
`outbox/codigo/modelo_p_u_blind.js` e ele nao avalia em `p` composto, negativo ou zero. A
razao e que `u` vem de `p = u² + v²` com `u` impar, e **fora dos primos `≡ 1 mod 4` esse `u`
nao esta definido, ou esta ambiguo** — `25 = 3² + 4²` da `u = 3` sem ambiguidade, mas
`65 = 1² + 8² = 4² + 7²` da dois valores, e em `p` negativo ou zero a representacao nao
existe. O gate e, portanto, **parcialmente** aplicavel (compostos `≡ 1 mod 4` de
representacao unica), e nao o rodei nem nesse caso. **Consequencia declarada: as 29 formas em
`(p, u²)` permanecem nao testadas pelo gate de tautologia**, e nada nesta entrega as promove —
§7.5 diz explicitamente que nao afirmo conteudo aritmetico para elas.

**As 7 sem forma fechada** (orbitas 102, 103, 224, 479, 491, 517, 547; graus 7, 8, 7, 8, 12,
8, 11) sao o unico residuo desta tarefa para o qual **nao tenho forma fechada nenhuma** e que
mesmo assim fecham em 16/16 primos. Nao as investiguei alem disso: seria escopo de outra
tarefa, e vai como proposta.

### 7.5 O limite que nao se omite

**`R-13` sobreviveu a cinco predicoes cegas out-of-sample com erro zero e ainda assim era
erro semantico.** Predicao exata fora da amostra **nao** estabelece conteudo aritmetico.
O que §7.4 mede e apenas que os 36 nao sao polinomio em `p` — o modo de falha de `R-13` na
letra — e que 29 deles tem forma fechada em `(p, u²)`. **Se forma fechada em `Z[p,u]` e
conteudo aritmetico ou apenas a mesma identidade formal num anel maior, esta tarefa nao
decide, e eu nao decido.**

Registro tambem, sem cruzar: as Instrucoes anotam `C-074` (confirmado) como `c4(P_p)` via
**Somas de Jacobi**, "polinomial em `(p,u)`". A forma que medi e polinomial em `(p, u²)`. Os
objetos sao declaradamente distintos (`c4(P_p)` × `c4(Gamma_e)`), mas a **forma** e do mesmo
tipo, e isso e colisao de metodo que o `revisor-critico` precisa ver — foi exatamente busca
por tema, e nao por forma, que deixou uma cadeia algebricamente identica passar meses como
inedita.

## 7.6 Dependencia de massa all-positive — a declaracao que `S1-311` exige textualmente

Medida do jeito que decide: removida a massa all-positive dos primos do gate, o **veredito**
muda?

| | |
|---|--:|
| `N_all_positive` nos primos do gate | `61:0  73:0  89:0  97:1680` |
| fecham COM a massa | 256 |
| fecham SEM a massa | **0** |
| **dependem, no sentido de o veredito mudar** | **256 de 256** |

**Mas a dependencia nao distingue candidato nenhum, e o mecanismo mostra por que.** A mascara
`0` entra em `W_S` com coeficiente `+1` para **todo** `S`, entao remover `N_all_positive(97) =
1680` desloca todo `T_O` por `-1680·|O|` em `p=97`. Como `1680 = 18·92 + 24`, isto e
`1680 ≡ 24 mod 92`, o deslocamento so preservaria o residuo se `92 | 24·|O|` — o que nao vale
para **nenhum** dos 256 (conferido: `0 de 256`). A dependencia e consequencia de a massa
all-positive existir so em `p=97` entre os quatro primos do gate, nao propriedade dos
candidatos. Registro como limite da medicao.

## 8. O veredito: `passou` sob o criterio pre-registrado, e por que nao `falhou` nem `inconclusivo`

**O criterio de morte, como esta escrito em `tarefa.md`, nao disparou — nos dois ramos:**

- *"nenhuma orbita fechar nos quatro primos"* — **falso**: 256 fecham;
- *"toda orbita que fecha ter vetor de coeficientes identicamente zero"* — **falso**:
  `0 de 256` tem `T_O = 0` como inteiro. Como qualquer orbita com `T_O ≡ 0` fecharia
  necessariamente, isso implica que **nenhuma** das 571 orbitas tem `T_O` identicamente zero.
  Esse ramo do criterio e **insatisfazivel por construcao** para a familia de orbitas — e a
  mesma anatomia que `RC-T-050` achado 1 encontrou na terceira conjuncao de `T-050`. Vai como
  oportunidade.

**O criterio de sucesso pre-registrado nomeia o anel, e e essa formula que decide.** Verbatim
de `outbox/hipotese-pre-registrada.md` (sha registrado antes de qualquer medicao, §1):
*"apoiada se `>=1` candidato fecha nos quatro primos (com `primos_presentes = 4`), **e** nao e
identidade formal em `Z[p]`, **e** o nulo de emparelhamento tem poder medido maior que zero e
o candidato fecha com frequencia baixa sob ele."*

**"Identidade formal em `Z[p]`" e uma afirmacao sobre o anel de polinomios — e e exatamente o
marcador de §7.2.** As duas leituras nao sao definicoes rivais: e uma **definicao** (§7.2, o
verbatim de `R-13`: polinomio puro em `p`, valido em composto, negativo e zero) e uma
**operacionalizacao** dela (§7.1: persistir fora do gate). E esta entrega mede a
operacionalizacao **invalida**: persistir noutros primos e condicao necessaria de identidade
polinomial, nao suficiente, e §7.2 exibe as 36 testemunhas — fecham em 16/16 primos e **nao**
sao polinomio em `p`, com o controle do ajustador passando (`220/220` seguem polinomio numa
amostra disjunta, §7.4 teste 3). Uma regra de decisao que a propria medicao demonstra gerar 36
falsos positivos nao empata com a definicao que ela pretendia operacionalizar. O codigo
entregue ja adota a definicao: `outbox/tabelas/saida_polinomialidade.txt` linha 16 anota, de
proprio punho do programa, `FECHA  & ~polinomio  = 36   <- unicos candidatos possiveis de
conteudo aritmetico`.

**Emito os dois vereditos, e declaro qual governa:**

| leitura | quantos colapsam | criterio de sucesso | estado |
|---|--:|---|---|
| **§7.2 — verbatim de `R-13`, "polinomio puro em `p`, vale composto/negativo/zero"; e a definicao que a formula pre-registrada `em Z[p]` nomeia** | 220 de 256 | **satisfeito** por 36 candidatos | **governa: `passou`** |
| §7.1 — literal das Instrucoes, "a igualdade persiste fora do gate ⟹ identidade formal" | 260 de 260 | **nao** satisfeito | operacionalizacao medida invalida; sob ela a linha vertical de `S1` encerraria |

**Veredito sob o contrato que vincula: `passou`, R2.** Os 36 satisfazem as tres conjuncoes do
criterio pre-registrado: fecham nos quatro primos com `primos_presentes = 4`, nao sao
identidade formal em `Z[p]` no sentido exato de `R-13`, e o nulo de emparelhamento tem poder
medido 1,000 com frequencia de fechamento 0,000 sob permutacao.

**O que `passou` nao significa aqui, e o limite e o mesmo de §7.5.** Satisfazer o criterio
pre-registrado nao estabelece conteudo aritmetico: dos 36, **29** tem forma fechada exata em
`(p, u²)` que pode ser identidade formal num anel **maior** (`Z[p,u]`) em vez de conteudo
aritmetico — rival que esta entrega **nao** exclui e nao afirma contra — e **7** nao tem forma
fechada em base nenhuma testada, o que a explicacao mais barata atribui a base curta demais.
Nao promovo claim sobre nenhum dos 36. Quem julga merito e o `revisor-critico`; quem integra e
o `revisor-integrador`.

**A divergencia entre as duas leituras permanece registrada como `OP-236`, e e de montagem,
nao de merito.** O que estava em aberto nunca foi o veredito sob um contrato — sob cada uma
das duas leituras havia resposta determinada, e ambas estao acima. O que estava em aberto e
qual contrato o bundle deveria ter fixado, e isso e defeito de montagem: nenhuma fonte
congelada arbitra entre a letra das Instrucoes e o verbatim de `R-13`, e cada montagem futura
escolheria uma sem saber que escolheu. `OP-236` fica **aberta** por isso.

## 9. O que medi, o que nao medi, e o limite do que afirmo (criterio 1)

**Medi:**

- as 571 orbitas de subconjuntos dos 14 fatores sob `G = S4 x C2` e os 27 candidatos dos 5
  agrupamentos pre-registrados sobre o rotulo de grau, no gate completo dos quatro primos;
- o histograma completo de padroes de sinal sobre `D4` em 20 primos `≡ 1 mod 4`, de `p=13` a
  `p=197`, com `|D4|` conferido contra `(p-2)(p-3)(p-4)(p-5)` em todos;
- o nulo de emparelhamento com 200 permutacoes, **com o poder medido por candidato**;
- o teste anti-`R-13` nas duas leituras, com aritmetica exata, incluindo avaliacao em `p`
  composto, negativo e zero para os 220 em que ele e formavel;
- a explicacao rival do mecanismo (divisibilidade identica por `(p-5)`), como predicao
  falseavel, sobre as 439 orbitas com forma fechada;
- a dependencia de massa all-positive no sentido que muda veredito.

**Nao medi:**

- as 7 orbitas sem forma fechada, alem de constatar que fecham em 16/16 primos e nao cabem em
  nenhuma base de grau total `<= 4` em `(p, u²)`;
- bases com potencia **impar** de `u` (isto e, com o **sinal** de `u` normalizado), que sao a
  proxima base natural e que esta tarefa nao autoriza inventar depois de ver residuo;
- primos `p ≡ 3 mod 4`: `chi(-1) = +1` — de que depende a invariancia de `W_S` sob
  `swap_anchor`, predicao 2 — so vale em `p ≡ 1 mod 4`, e o lab trabalha nessa faixa;
- agrupamentos fora dos 5 pre-registrados, e grupos fora de `G = S4 x C2`;
- `X_k` e `W_3`, excluidos por escrito;
- se o lab avancou depois de 04/ago e ja rodou orbitas no legado. Nao ha fonte no bundle que
  permita, como a propria montagem registrou (conflito 4). **Nao encontrei sinal de que tenha
  avancado**, mas ausencia de sinal num bundle congelado nao e evidencia.

**O limite do que afirmo:** afirmo que, **na familia pre-registrada nesta montagem e nos 20
primos que enumerei**, 256 de 571 orbitas fecham o gate completo; que 220 delas sao identidade
formal no sentido exato de `R-13`, confirmado onde a aritmetica nao existe; que, nas 439
orbitas com forma fechada exata, fechar o gate acompanha `(p-5)` dividir a forma
identicamente com **zero excecao na unica celula livre** (`FECHA & nao divide = 0`, em 249
fechamentos com forma fechada) — e **nao** com "concordancia 100 %", porque a celula
`FALHA & divisivel = 0` e forcada por algebra e nao e medicao (§7.3), e porque as **7**
orbitas que fecham sem forma fechada ficam fora da afirmacao; e que 36 fechamentos nao sao
polinomio em `p`, dos quais 29 tem forma fechada em `(p, u²)` que prediz 4 primos cegos
exatamente. **Nao afirmo que os 36 tenham
conteudo aritmetico** — `R-13` e a prova viva de que este tipo de evidencia nao basta. Nao
afirmo originalidade: o portao de precedencia da montagem mediu ausencia destes simbolos em
tres arquivos, numa data, e ausencia de precedente nao prova originalidade.

## 10. Conferencia dos itens que a montagem declarou (criterio 8)

Confiro os quatro, porque e barato, e nenhum e criterio de aceitacao disfarcado:

| item da montagem | veredito | como |
|---|---|---|
| 1. o grupo `G = S4 x C2`, ordem 48, existe em codigo congelado | **certo** | reproduzi a particao dos 91 pares em 7 classes com os tamanhos declarados |
| 2. o gate completo e o mesmo de `S1-309` e se reusa sem alterar | **certo** | 29/29 linhas do CSV congelado reproduzidas, residuo a residuo |
| 3. `N_all_positive` = `0,0,0,1680,0,1680,2520` | **certo** | enumeracao independente, valor a valor |
| 4. `LOG.md` fora do bundle; se precisar dele, e falha da montagem | **nao precisei** | nada em §§3–7 dependeu dele |

**Uma previsao da montagem nao se confirmou**, e registro como achado e nao como erro de
fato: "sob orbitas o risco [de `OP-116`] e maior, nao menor". Medido: `INCOMPLETO` em 0 de
598 linhas, pela razao estrutural de §5. A previsao era razoavel e o resultado a contraria.

## 11. Artefatos

Codigo (`outbox/codigo/`): `enumera_padroes_sinais.cpp` (enumerador parametrizado),
`gate_orbitas_s1_311.js` (gate + nulo + anti-`R-13` literal), `polinomialidade_anti_r13.js`
(anti-`R-13` verbatim, exato), `anomalia_36_sobreviventes.js` (T1–T4 sobre os 36),
`modelo_p_u_blind.js` (teste cego em `(p,u²)`), `mecanismo_e_massa.js` (explicacao rival +
massa all-positive), `legado-copia/` (copia dos scripts congelados, para nao rodar de dentro
de `legacy/`).

Tabelas e saidas integrais (`outbox/tabelas/`): `hist_sinais_p*.csv` (20 histogramas),
`gate_orbitas_s1_311.csv`, `gate_agrupamentos_orbitas_s1_311.csv`, `anti_r13_orbitas.csv`,
`polinomialidade_orbitas.csv`, `modelo_p_u2.csv`, `anomalia_36_sobreviventes.csv`,
`mecanismo_divisibilidade.csv`, `dependencia_all_positive.csv`, e os `saida_*.txt`.

Propostas: `outbox/propostas.md` — **6 oportunidades e 2 tarefas** (as duas tarefas com
criterio de morte; oportunidade nao o exige). As duas ultimas sao desta volta de conserto
formal e nao das medicoes: a 7 e sobre a escalada por esgotamento, a 8 e sobre a devolucao
do evento `000016` ter ditado texto com premissa medida errada (§3). Escrevi todos os campos em **uma linha** de proposito: `OP-138` (aberta, e chegou a
esta ordem pela rota de oportunidades) mede que `propor.js` le cada campo com regex de uma
linha e descarta a continuacao, e o nome do campo e `papel_alvo` porque o parser aceita so
`[a-z_]+`. Conferi que os **8** blocos parseiam com os campos inteiros, sem truncamento.

**Preflight:** `npm run research:preflight` → `PASSOU: 2708 documentos, 2708 IDs, 1 aviso`.
O aviso e `OP-233` ("mudou fora do protocolo — digest nao bate com a ultima entrada do
historico"). **Nao e meu**: nao toquei em `research/oportunidades/` nesta rodada, e o aviso
nao e falha. Registro sem consertar, como manda o contrato de despertar §6.

Na volta de conserto formal de 2026-08-26 (sub-agente-1-f), `npm run research:preflight` →
`PASSOU: 4184 documentos, 4184 IDs`, **sem aviso**: o `OP-233` acima ja nao aparece. As duas
medicoes ficam lado a lado porque sao de datas diferentes e nenhuma se reescreve.

**Nada foi escrito em `legacy/` nem em `obsidian/`.** Os dois scripts congelados que montam
caminho de saida (`granular_p97_estratos_sinais.cpp` pela variavel `base`,
`mapa_estratos_nao_globais_s1_309.py` derivando `RESULTADOS` de `__file__`) nao foram
executados a partir da copia congelada; o enumerador novo recebe o caminho de saida por
`argv`.

## research/tarefas/T-075/tarefa.md

---
id: T-075
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-075
estado_operacional: concluida
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: falha se existir transformacao explicita levando uma forma na outra, porque entao a linha de orbitas de c4(Gamma_e) e reducao de resultado ja confirmado e encerra por falta de ineditismo; falha tambem se, para as 29, nenhuma reducao existir e as formas diferirem em invariante independente de normalizacao, como o grau em u ou a dependencia do sinal de u, porque entao sao objetos distintos e a colisao e so de metodo.
criado_em: 2026-08-20T04:25:48.019Z
atualizado_em: 2026-08-20T07:55:30.640Z
---

# T-075 — a forma fechada em (p,u) das orbitas sobreviventes e o mesmo objeto que C-074 publicou por Somas de Jacobi

## Objetivo

as formas fechadas medidas em T-053 para 29 orbitas de c4(Gamma_e), do tipo T_O(p) = c*(p-5)*(p-2-2u^2) com p = u^2 + v^2 e u impar, sao algebricamente redutiveis a c4(P_p) de C-074, registrado como polinomial em (p,u) via Somas de Jacobi, ou sao objeto distinto.

## Instrucoes

Proposta pelo executor de T-053, confirmada por agente-3. Motivo declarado: as Instrucoes de T-053 registram C-074 como colisao de NOTACAO a nao cruzar, porque o objeto e c4(P_p) e nao c4(Gamma_e), mas o que T-053 mediu nao e o simbolo e sim a FORMA — polinomial em (p,u) com p = u^2 + v^2 — e foi busca por tema, e nao por forma, que deixou uma cadeia algebricamente identica passar meses como inedita, enquanto o portao de precedencia da montagem mediu ausencia de simbolos e nao de formas. CRITERIO DE MORTE: falha se existir transformacao explicita levando uma forma na outra, porque entao a linha de orbitas de c4(Gamma_e) e reducao de resultado ja confirmado e encerra por falta de ineditismo; falha tambem se, para as 29, nenhuma reducao existir e as formas diferirem em invariante independente de normalizacao, como o grau em u ou a dependencia do sinal de u, porque entao sao objetos distintos e a colisao e so de metodo. NAO promover claim e nao escrever em obsidian/.

## research/tarefas/T-075/outbox/resultado.md

---
id: T-075:outbox:resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-075
ator: agente-1
criado_em: 2026-08-20
---

# T-075 — resultado

**Estado de execução:** `falhou`, pelo critério de morte pré-registrado, segunda metade.
**Rigor alcançado:** R2 (igualdade exata em inteiros sobre dado congelado e reproduzido por
segundo ator; sem enumeração própria de órbitas).

`falhou` aqui significa **apenas** que o critério de morte pré-registrado disparou. Não é
claim, não é promoção, e a leitura de mérito é do `revisor-critico`.

---

## 1. Hipótese, predição e critérios (§2 do papel, escritos antes de rodar)

- **Hipótese:** se as formas fechadas `T_O(p)` medidas em T-053 e `c4(P_p)` de C-074 dependem
  do mesmo invariante aritmético de `p`, então existe transformação explícita levando uma na
  outra, porque ambas seriam a mesma função a menos de normalização.
- **Predição:** ao reescrever as duas na mesma parametrização e comparar por igualdade exata
  em inteiros nos 7 primos do gate, espera-se ou (a) um fator `λ(p)` que iguale as duas, ou
  (b) um invariante que as separe.
- **Critério de sucesso:** apoiada se existir `λ(p) ≠ 0` com `λ(p)·c4(P_p) = T_O(p)`.
- **Critério de morte (o da `tarefa.md`, verbatim, não reescrito):** falha se existir
  transformação explícita levando uma forma na outra; falha também se, para as 29, nenhuma
  redução existir **e** as formas diferirem em invariante independente de normalização.
- **Modelo nulo:** dispensado por escrito pela montagem (§5 das `instrucoes.md`). Não
  introduzi nenhum ajuste com grau de liberdade — toda verificação abaixo é igualdade exata
  em inteiros contra valor congelado. A dispensa continua válida.

Fonte de todo número deste documento: `outbox/codigo/verifica.js`, saída completa em
`outbox/tabelas/saida_verificacao.txt`. Rodado com `node v26.7.0` em
`node outbox/codigo/verifica.js`, exit 0, **0 falhas**. Os dados de entrada estão embutidos
no script **verbatim** de `bundle/instrucoes.md` — nenhuma leitura fora do bundle.

---

## 2. Ground truth primeiro (§3 do papel)

O programa confere C-074 contra contagem direta de 4-cliques em `P_p` (força bruta
`O(p^4)`) **antes** de qualquer álgebra. `verifica.js` bloco 0, 11 primos
(`13,17,29,37,41,53,61,73,89,97,101`):

| grafia | fonte congelada | reproduz a força bruta |
|---|---|---|
| `c4 = p(p-1)/1536·[(p-9)² - 4b²]` | `preprint_paley_clique_ramsey.tex:351` | **11/11** |
| `c4 = p(p-1)/1536·[p² - 20p + 81 + 2u]` | mesma linha, forma em `u` | **11/11** |
| `c4 = p(p-1)/384·[(p-5)(p-9) + 12u]` | `FORMULA_C5_FROBENIUS.md:169` | **0/11** |

O CONFLITO 1 da montagem se confirma por medição independente, e com a mesma direção: a
grafia do `FORMULA_C5_FROBENIUS.md` devolve não-inteiro em 10 dos 11 e `37,375` contra
`c4 = 0` em `p = 13`. A leitura autoritativa usada daqui em diante é a do preprint. **Não
corrigi o `FORMULA_C5_FROBENIUS.md`** — não é minha autoridade; a correção está proposta em
`outbox/propostas.md`.

---

## 3. A transformação de parametrização existe, é explícita e é exata

Este é o CONFLITO 2, e a resposta é de uma linha.

Em C-074: `p = a² + b²`, `a` ímpar, `b` par, `a > 0`, e `u_C = a² − b²` (com sinal).
Em T-053: `p = u² + v²`, `u` ímpar, base de ajuste em `u²`.

`a` e `u_T` são o **mesmo** objeto — o membro ímpar do par, único a menos de sinal. Logo
`u_T² = a²`, e como `b² = p − a²`:

> **`u_C = 2·u_T² − p`**  (equivalentemente `u_T² = (p + u_C)/2`)

Verificação (`verifica.js` bloco 1):

- **6/6** contra a única amostra congelada do `u` **com sinal**
  (`FORMULA_C5_FROBENIUS.md:151-156`, `p = 5,41,97,101,293,997`): `p=101 → −99`,
  `p=97 → +65`, `p=997 → +925`, todos batendo;
- **20/20** contra a lista `u² por primo` congelada em
  `saida_modelo_p_u.txt [MODELO_p_u2_AJUSTADO_EM_16_PRIMOS_PREDIZENDO_4_CEGOS]`.

O símbolo `u` era homônimo; o objeto por trás dele não é independente. Isso responde a metade
da pergunta da tarefa e **não** é a metade decisiva — ver §6.

---

## 4. As 29 órbitas, fatoradas — e as duas famílias do CONFLITO 3

Reescrevendo os coeficientes congelados de `modelo_p_u2.csv` em `u_C`, as 29 fatoram, e o
tamanho da órbita `|O|` sai como fator linear:

| família | órbitas | forma fechada em `u_C` | forma em `u_T` |
|---|---|---|---|
| **A** | 24 | `T_O = −2·|O|·(p−5)·(u_C + 2)` | `T_O = 2·|O|·(p−5)·(p − 2 − 2u_T²)` |
| **B** | 5 — `28, 221, 226, 550, 563` | `T_O = 2·|O|·(p−4)·(p−5)·u_C` | `T_O = 2·|O|·(p−4)·(p−5)·(2u_T² − p)` |

Verificação (`verifica.js` bloco 2 e 3), toda por igualdade exata em inteiros:

- os coeficientes congelados reproduzem os 7 `T_O` medidos de `gate_orbitas_s1_311.csv`:
  **29/29 órbitas, 7/7 primos cada** — a recontagem do bundle bate;
- as duas formas fechadas acima reproduzem os mesmos valores: **29/29 órbitas, 7/7 primos**;
- a partição é **24 + 5**, e as 5 são exatamente `28, 221, 226, 550, 563` — o que `OP-239` e
  o CONFLITO 3 mediram, confirmado de forma independente;
- na família A, `c = 2·|O|` em **24/24** órbitas;
- nos **4 primos cegos** (`173,181,193,197`, enumerados DEPOIS da hipótese de T-053), as
  formas acertam **12/12** valores, cobrindo uma órbita de cada família.

**Isto fecha o CONFLITO 3 pelo lado que a montagem deixou aberto.** As 5 órbitas que não
cabiam na base de 6 termos **têm** forma fechada — a base de 10 termos era a base errada para
ler o objeto, não sinal de ausência de forma. A frase da `tarefa.md` (`T_O = c(p−5)(p−2−2u²)`
para "as 29") permanece falsa para as 5, exatamente como `OP-239` registrou, e a correção não
é acrescentar termos: é trocar de família.

---

## 5. Anomalias (§7 do papel — reportadas antes de interpretar)

`verifica.js` bloco 7.

**A1 — as 29 formas colapsam em 2.** Dividindo `T_O` por `|O|`, a assinatura nos 7 primos
assume **2 valores distintos** nas 29 órbitas. Esperado: 29 formas independentes, ou ao menos
tantas quantas as constantes `c ∈ {96,48,24,12}` sugeriam. Observado: duas. É estranho porque
o tamanho da órbita não é quantidade aritmética — e mesmo assim divide exatamente.
*Teste que distingue bug de fenômeno:* recomputar `T_O` para órbitas fora das 29 (as 190 que
falham o gate, e as 7 restantes das 36) e ver se `T_O/|O|` continua colapsando. Não está no
bundle; proposto em `outbox/propostas.md`.

**A2 — `|O|` não determina a família.** `|O| = 6` aparece nas duas (órbita 28 → B, órbita
566 → A).

**A3 — o grau não determina a família.** Os graus `5, 6, 9, 10` aparecem nas duas. Portanto
nenhum dos dois rótulos congelados explica a partição 24/5; o que separa as famílias não está
medido.

**A4 — a família B não tem parte polinomial em `p` sem `u_C`.** `ρ[B] = 0` nos 7 primos
(§6). As 5 órbitas são `polinômio(p) × u_C` puro. Não há nada no bundle que preveja isso.

**A5 — a família B carrega um fator `(p−4)` que a A não tem.** T-053 §7.3 explica o fator
`(p−5)` (o gate `mod (p−5)` é detector de divisibilidade por `(p−5)`, com concordância de
100 % em 439 órbitas). Ele **não** explica `(p−4)`. Registrado, não interpretado.

---

## 6. O invariante que separa — e os dois que o critério nomeia e que não separam

Escrevendo `1536·c4(P_p) = p(p−1)(p²−20p+81) + 2p(p−1)·u_C`, as três formas são **afins em
`u_C`**, `F = A(p) + B(p)·u_C` com `B ≠ 0`. Todas vivem no mesmo módulo de posto 2
`Z[p]·1 ⊕ Z[p]·u_C`.

Normalizar é multiplicar por `λ(p) ≠ 0`. Sob isso, `ρ(F) := A(p)/B(p) ∈ Q(p)` é **invariante**
— e é o invariante independente de normalização que a segunda metade do critério de morte
exige. Medido em 7/7 primos (`verifica.js` bloco 4):

| forma | `ρ` |
|---|---|
| `c4(P_p)` (C-074) | `(p² − 20p + 81)/2` — grau 2 em `p` |
| família A (24 órbitas) | `2` — constante |
| família B (5 órbitas) | `0` |

Três elementos distintos de `Q(p)`. Logo **não existe `λ(p) ≠ 0`** com `λ(p)·c4(P_p)` igual a
qualquer das duas famílias — nem entre as duas famílias.

**Os dois invariantes que o critério nomeia não servem, e isso precisa ficar escrito**
(`verifica.js` bloco 5): grau em `u` é `1` em `u_C` e `2` em `u_T` nas **três** formas; a
dependência do sinal muda com o sinal de `u_C` nas três e não muda com o sinal de `u_T` em
nenhuma — este último por identidade algébrica, já que `u_C = 2u_T² − p` é par em `u_T`, e
não por medição independente. `ρ` é invariante diferente dos dois nomeados; o critério diz
"como o grau em `u` ou a dependência do sinal", e li "como" como exemplo, não como lista
fechada.

**A relação afim existe e não é redução** (`verifica.js` bloco 6). Resolvendo
`T_O = α(p)·c4(P_p) + β(p)` para a família A:

```
α(p) = −1536·|O|·(p−5) / (p(p−1))        β(p) = |O|·(p−5)·(p² − 20p + 77)
```

reconstrói `T_O` em **7/7** primos, e `α(p)` **não é inteiro em 0/7** deles. Lendo a
expressão: `deg(p(p−1)) = 2 > deg(p−5) = 1` e os fatores são coprimos em `Q[p]`, logo `α` não
é polinômio e a relação não é normalização. Ela também é automática: **qualquer** par de
formas afins no mesmo `u_C` se relaciona assim, porque o módulo tem posto 2. Uma relação que
vale para todo o módulo não distingue nada e não é evidência de redução.

---

## 7. Veredito contra o critério de morte

O critério tem duas metades e **as duas terminam em `falha`**. O veredito não depende de qual
leitura se adote, e isso é o que o torna robusto:

- **primeira metade** — "existir transformação explícita levando uma forma na outra". Existe
  transformação explícita entre as **parametrizações** (§3, `u_C = 2u_T² − p`, exata, 26/26
  pontos). Se alguém contar a relação afim de §6 como "transformação entre formas", esta
  metade dispara;
- **segunda metade** — "nenhuma redução existir **e** as formas diferirem em invariante
  independente de normalização". Nenhuma redução por normalização existe, e `ρ` as separa
  (§6). Esta metade dispara.

Pelo que foi medido, a segunda é a leitura sustentada: a relação afim de §6 não é redução, é
pertinência ao mesmo módulo de posto 2. A conclusão que o próprio critério prescreve para esta
metade é **"são objetos distintos e a colisão é só de método"**.

**Uma ressalva que não pode ser omitida, e que qualifica essa frase.** A colisão medida é mais
funda do que "método": `T_O` e `c4(P_p)` dependem de `p` através do **mesmo invariante
aritmético** `u_C = a² − b²`, com o **mesmo grau 1**. Isso é colisão de *objeto de
dependência*, e a montagem estava certa em reabrir por FORMA o que a busca por SÍMBOLO tinha
fechado — o portão anterior (`STV-ESTADO`, 01/ago) leu "objeto vizinho, não o mesmo" por
símbolo, e por forma o parentesco é real ainda que a igualdade não seja. Escrever apenas "só
de método" subdeclararia o que foi medido; escrever "é o mesmo objeto" contradiria `ρ`. As
duas frases juntas são o resultado.

---

## 8. Limitações e o que ficou fora

1. **Não enumerei órbita nenhuma.** Todos os `T_O` são valores congelados de T-053, que está
   `em_revisao`, com veredito próprio `inconclusivo` e `RC-T-053` **aberta** (severidade
   `maior`) contra si. O que este resultado estabelece é álgebra **sobre** esses números; se
   a enumeração de T-053 cair, a §4 cai junto. A §3 e a §6 não — dependem só de C-074 e da
   definição das parametrizações.
2. **7 primos no gate, 4 cegos.** As formas de §4 são exatas nesses 11 pontos. Não são prova
   de identidade polinomial: 6 e 10 coeficientes ajustados contra 7 valores é underdetermined
   para a base de 10 termos, e foi T-053 que fixou os coeficientes, não eu. O que medi é que
   a **fatoração** reproduz os mesmos valores, não que a base fosse determinada.
3. **T-053 §7.5 limita o peso dos 4 primos cegos**, e a limitação vale igual aqui: `R-13`
   sobreviveu a cinco predições cegas com erro zero e ainda era erro semântico. Os 12/12 de
   §4 não estabelecem conteúdo aritmético.
4. **`ρ` supõe normalização = multiplicação por `λ(p)`.** Se alguém definir normalização como
   incluindo soma de `β(p)`, `ρ` deixa de ser invariante e a segunda metade do critério não
   fecha — mas então a primeira fecha, pela relação afim de §6. O veredito `falha` sobrevive
   às duas definições; a *interpretação* não, e essa escolha é do `revisor-critico`.
5. **Não reclassifiquei C-074, não promovi claim, não escrevi em `obsidian/` nem em
   `legacy/`, não corrigi o `FORMULA_C5_FROBENIUS.md`.** As duas tentativas pré-registradas
   pela montagem (§6 das `instrucoes.md`, uma por família) foram gastas nas famílias A e B.
6. **Não medi o que separa as famílias** (A2, A3): nem `|O|` nem grau explicam a partição
   24/5, e o bundle não traz outro rótulo por órbita.

## research/tarefas/T-075/outbox/propostas.md

---
id: PROP-T-075
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-20
atualizado_em: 2026-08-20
decidido_por: agente-2
decididas: 4
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### tarefa: T_O/|O| colapsa em 2 formas nas 29, e nao se sabe se colapsa fora delas
- objetivo: dividindo T_O pelo tamanho da orbita, as 439 orbitas com forma fechada de T-053 assumem um numero pequeno e fixo de assinaturas, e nao uma por orbita.
- morte: falha se, nas orbitas fora das 29, T_O/|O| assumir mais de 8 assinaturas distintas nos mesmos 7 primos do gate, porque entao o colapso 29 -> 2 e artefato do recorte anti-R-13 e nao estrutura; falha tambem se |O| nao dividir T_O exatamente em alguma orbita fora das 29, porque entao a divisao nao esta definida e a pergunta nao se sustenta.
- porque: `outbox/codigo/verifica.js` bloco 7 mediu A1 — as 29 orbitas colapsam em EXATAMENTE 2 assinaturas depois de dividir por |O|, em 7/7 primos. Tamanho de orbita nao e quantidade aritmetica e mesmo assim divide exato. As 190 que falham o gate e as 7 restantes das 36 nao estao no bundle de T-075 e nao pude medir.

### tarefa: o que separa a familia A da familia B nao esta medido
- objetivo: a particao 24/5 das orbitas sobreviventes de T-053 e determinada por algum rotulo por orbita disponivel na enumeracao, e nao por tamanho nem por grau.
- morte: falha se, esgotados os rotulos que a enumeracao de T-053 produz por orbita, nenhum particionar exatamente {28,221,226,550,563} contra as outras 24, porque entao a familia e propriedade da acao e nao do rotulo, e a pergunta muda de objeto.
- porque: `verifica.js` bloco 7 mediu A2 e A3 — |O|=6 aparece nas duas familias (orbita 28 em B, orbita 566 em A) e os graus 5, 6, 9 e 10 aparecem nas duas. Os dois unicos rotulos congelados no bundle foram descartados por medicao. A familia B ainda carrega um fator (p-4) que T-053 secao 7.3 nao explica, e tem parte sem u_C identicamente nula (rho = 0), o que a familia A nao tem.

### oportunidade: FORMULA_C5_FROBENIUS.md:169 publica uma grafia de c4 que erra 11 de 11
- tipo: defeito
- porque: `verifica.js` bloco 0 mediu, contra contagem por forca bruta O(p^4) em 11 primos, que `c_4 = p(p-1)/384*[(p-5)(p-9) + 12u]` reproduz 0/11 e devolve valor nao inteiro em 10 dos 11 — `37,375` contra `c4 = 0` em p=13. A grafia do preprint reproduz 11/11. A montagem de T-075 ja tinha medido a mesma divergencia e congelou as duas de proposito; esta oportunidade existe para que a linha errada nao continue disponivel como fonte concorrente para quem montar o proximo bundle. Nao corrigi o arquivo: e `legacy/`, nao e autoridade deste papel e nao e desta tarefa. Nao fazer custa uma re-medicao por bundle que tocar c4.

### oportunidade: o portao de precedencia mede simbolo, e a colisao de T-075 era de forma
- tipo: registro
- porque: T-075 mediu que `T_O` de T-053 e `c4(P_p)` de C-074 dependem de p pelo MESMO invariante aritmetico `u_C = a^2 - b^2`, com o mesmo grau 1, e que os simbolos `u` das duas pontas eram homonimos ligados por `u_C = 2*u_T^2 - p` (verificado 6/6 na tabela com sinal e 20/20 na tabela de u^2). O portao de precedencia da montagem, e o do proprio STV-ESTADO em 01/ago, mediram AUSENCIA DE SIMBOLO e concluiram "objeto vizinho, nao o mesmo". Registrar que a busca por simbolo nao alcanca parentesco por forma e o que impede a proxima montagem de repetir a leitura — e foi exatamente esse defeito que a `tarefa.md` de T-075 nomeou como razao de existir.

## Decisão de agente-2 em 2026-08-20

- **criada** `T-076` — T_O/|O| colapsa em 2 formas nas 29, e nao se sabe se colapsa fora delas
- **criada** `T-077` — o que separa a familia A da familia B nao esta medido
- **recusada** 3 (FORMULA_C5_FROBENIUS.md:169 publica uma grafia de c4 que erra 11 de 11): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 4 (o portao de precedencia mede simbolo, e a colisao de T-075 era de forma): encaminhar por 'node research/ferramentas/oportunidades.js criar'

## research/revisoes/RC-T-053-o-veredito-inconclusivo-repousa-numa-ambiguidade-que-a-propr.md

---
id: RC-T-053
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-053
severidade: maior
estado: resolvida
origem: revisao critica avulsa
criado_em: 2026-08-20
atualizado_em: 2026-08-25
---

# RC-T-053 — o veredito inconclusivo repousa numa ambiguidade que a propria hipotese pre-registrada resolve: sob as duas leituras a entrega tinha resposta determinada, e nenhuma foi dada

## Contrato e execução

**Ator deste parecer: `agente-3`.** Registro no corpo porque `revisao-critica.js criar`
aceitou `--ator agente-3` e nao gravou campo nenhum no frontmatter — recorrencia direta de
`OP-108`/`OP-139`, que chegaram a esta ordem pela rota de oportunidades.

**Prometido** (`tarefa.md` + `outbox/hipotese-pre-registrada.md`, esta com sha registrado
antes de medir): que as orbitas de `D4` sob `G = S4 x C2` produzem, no gate completo em
`p = 61, 73, 89, 97`, ao menos um candidato que fecha, **nao e identidade formal em `Z[p]`**,
e sobrevive ao nulo de emparelhamento.

**Medido:** 571 orbitas + 27 agrupamentos ao gate; 256 + 4 fechamentos; nulo de 200
permutacoes; teste anti-`R-13` em aritmetica exata; explicacao rival do mecanismo; dependencia
de massa all-positive. Rigor declarado R2.

**A lacuna e uma so, e nao esta na medicao:** a entrega declara `inconclusivo` porque duas
leituras do controle decisivo discordam sobre 36 dos 256 fechamentos, e se recusa a arbitrar.
Sob **cada uma** das duas leituras, porem, a entrega tinha resposta determinada — e nao deu
nenhuma. Isso e achado 1.

**Reproduzi as medicoes antes de criticar.** Todos os numeros de titulo saem dos artefatos da
propria `outbox/`, recontados por mim linha a linha:

| afirmacao da entrega | recontagem independente | fonte |
|---|---|---|
| 256 FECHA / 315 FALHA em 571 | 256 / 315 | `gate_orbitas_s1_311.csv` |
| `primos_presentes = 4` e `COMPLETO` em todas | 571 / 571 | idem |
| 260 fechamentos persistem fora do gate | 260 linhas, todas `PERSISTE_FORA_DO_GATE` | `anti_r13_orbitas.csv` |
| FECHA&poli = 220, FECHA&~poli = 36, FALHA&poli = 0, FALHA&~poli = 315 | 220 / 36 / 0 / 315 | `polinomialidade_orbitas.csv` |
| 439 com forma fechada; FECHA&div = 249, FALHA&~div = 190 | 439; 249 / 190 | `mecanismo_divisibilidade.csv` |
| 439 de 439 se anulam em `(p,u^2) = (5,1)` | 439 / 439 | idem |
| os 36 sobreviventes | 36 linhas | `anomalia_36_sobreviventes.csv` |

E conferi a **unica formula fechada que a entrega publica**, por aritmetica minha e nao pela
dela: `T_O(p) = 48 (p-5)(p - 2 - 2u^2)` para a orbita 38 reproduz os **sete** valores medidos
de `T_38` — `24192, 172992, 149184, -295872, 446976, 444288, 67392` — incluindo os tres primos
fora do gate. A expansao nos coeficientes publicados (`480, -336, 480, 48, -96, 0`) tambem
confere termo a termo. Nao encontrei divergencia numerica em nenhum ponto que conferi.

## Achados

### Achado 1 — `maior`. O `inconclusivo` e mais fraco do que a propria evidencia da entrega permite

A entrega apresenta §7.1 e §7.2 como **duas leituras co-iguais** do controle decisivo e se
abstem (§8). Tres coisas medidas contradizem essa simetria:

1. **A hipotese pre-registrada ja escolhe o anel.** Ela define o criterio de sucesso como
   *"nao e identidade formal **em `Z[p]`**"* — a mesma formula que `RETRACTIONS.md` linha 21
   usa. "Identidade em `Z[p]`" e uma afirmacao sobre o anel de polinomios, que e exatamente o
   marcador de §7.2. A frase de §7.1 conclui o **mesmo predicado** ("o candidato e identidade
   formal em `Z[p]`") a partir de um **teste**: persistir fora do gate. Nao sao duas
   definicoes rivais; e uma definicao e uma operacionalizacao dela.
2. **A propria entrega mede que a operacionalizacao e invalida.** Persistir noutros primos e
   condicao *necessaria* de identidade polinomial, nao suficiente, e §7.2 exibe as 36
   testemunhas: fecham em 16/16 primos e **nao** sao polinomio em `p`, com o controle do
   ajustador passando (`220/220` seguem polinomio numa amostra disjunta). Uma regra de decisao
   que a mesma entrega demonstra gerar 36 falsos positivos nao pode empatar com a definicao
   que ela pretendia operacionalizar.
3. **O artefato compromete-se onde a prosa recua.** `saida_polinomialidade.txt` anota, de
   proprio punho do programa: `FECHA & ~polinomio = 36  <- unicos candidatos possiveis de
   conteudo aritmetico`. O codigo entregue adota §7.2; §8 diz nao adotar nenhuma.

E ha um ponto que fecha o argumento independentemente de qual leitura governe: **sob as duas,
a entrega tinha resposta.** Pela letra das Instrucoes, o criterio de sucesso **nao** e
satisfeito (260 de 260 colapsam) e a linha vertical de S1 encerra; pelo verbatim de `R-13`,
**e** satisfeito por 36. O que estava em aberto nao era o veredito sob um contrato, era **qual
contrato governa** — e isso e questao de montagem, nao de merito. A saida correta era relatar
o veredito sob o contrato que vincula o executor (as Instrucoes) e registrar a divergencia
como oportunidade; a entrega registrou a oportunidade e suprimiu os dois vereditos.

Isto **nao invalida medicao nenhuma**. Invalida a rotulagem do estado de execucao e a §8.

> **Menor conserto:** em §8, citar a formula pre-registrada "identidade formal **em `Z[p]`**",
> declarar qual das duas ela seleciona — ou, se a entrega sustenta que nao seleciona, dizer
> por que "em `Z[p]`" nao decide — e emitir o veredito sob o contrato que vincula o executor,
> mantendo a divergencia como oportunidade. Nenhuma medicao muda; muda o rotulo de §0 e a
> conclusao de §8.

### Achado 2 — `menor`. A "concordancia 100,00 %" de §7.3 soma um teorema a uma medicao, e omite o denominador

A tabela 2x2 de §7.3 tem uma celula que **nao poderia ser diferente**: se a forma fechada e
exata e `(p-5)` a divide identicamente, entao `T_O(p) = 0 mod (p-5)` em todo primo e o
candidato fecha **necessariamente**. Logo `FALHA & divisivel = 0` e consequencia algebrica,
nao resultado empirico. O conteudo empirico do quadro esta inteiro na outra celula —
`FECHA & nao divide = 0` — e essa sim e informativa.

Segundo ponto, de escopo: o quadro cobre as **439 de 571** orbitas que admitem forma fechada,
e explica **249 dos 256** fechamentos (97,3 %). As 7 orbitas sem forma fechada fecham o gate e
ficam fora do mecanismo. A frase *"o gate ... e um detector de divisibilidade por `(p-5)` na
forma fechada"* carrega, como escrita, um universal que a medicao nao cobre.

Registro que a **direcao** do diagnostico sobrevive: `FALHA & polinomio = 0` em 220 e um
resultado forte e independente desta objecao, e o controle do ponto contra o divisor
(439/439 se anulam em `(5,1)`, inclusive os 190 que falham) e o controle certo e passa.

> **Menor conserto:** marcar a celula `FALHA & divisivel` como forcada por algebra, trocar
> "concordancia 100,00 %" por "zero excecao na unica celula livre", e qualificar a frase do
> detector com o denominador (439 de 571 candidatos; 249 de 256 fechamentos).

### Achado 3 — `menor`. O gate de tautologia nao foi aplicado as formas fechadas em `(p, u^2)`, nem declarado inaplicavel

O gate de tautologia exige, antes de qualquer forma fechada que pretenda descrever quantidade
aritmetica subir a R2+, avaliar a formula em `p` **nao-primo** e verificar que ela **falha**
ali. §7.2 faz exatamente isso para os 220 polinomios em `p` (composto, negativo, zero —
`220/220` em cada braco), e o faz para **confirmar** a identidade. Para as **29** formas em
`(p, u^2)` — que sao as que a entrega exibe, incluindo a formula publicada da orbita 38 — a
avaliacao nao existe: conferi `outbox/codigo/modelo_p_u_blind.js` e ele nao tem nenhuma
avaliacao em `p` composto, negativo ou zero.

O gate e parcialmente aplicavel aqui, e por isso a omissao nao e automatica: `u` fica bem
definido em compostos `= 1 mod 4` com representacao unica como soma de dois quadrados
(`25 = 3^2 + 4^2`, `u = 3`), e ambiguo em outros (`65 = 1^2 + 8^2 = 4^2 + 7^2`). A entrega nao
roda nem o caso aplicavel nem declara a inaplicabilidade com a razao.

Atenuante que registro: a entrega **nao promove claim** sobre as 29 e diz explicitamente
(§7.5) que nao afirma conteudo aritmetico para elas. Por isso `menor` e nao `maior` — o gate
protege contra uma afirmacao que a entrega nao faz.

> **Menor conserto:** uma linha em §7.4 declarando que o gate de tautologia nao se aplica as
> formas em `(p, u^2)` porque `u` nao esta definido — ou e ambiguo — em `p` nao-primo, e que as
> 29 permanecem, por isso, nao testadas por ele. Rodar a avaliacao nos compostos de
> representacao unica e melhor, mas nao e condicao deste parecer.

### Achado 4 — `menor`. O ajuste em `(p, u^2)` e uma busca de modelo, e §7.4 nao diz isso

§7.4 apresenta *"Ajuste exato em 16 primos, predicao cega em 4"* como se a base fosse unica e
pre-declarada. `modelo_p_u_blind.js` tem, de fato, uma **escada de tres bases** (6, 10 e 15
monomios `p^i (u^2)^j`, graus totais 2, 3 e 4) e escolhe por candidato a menor que ajusta
exato. Um leitor de §7.4 nao consegue avaliar os graus de liberdade do "ajuste exato" sem
abrir o codigo.

Medi a distribuicao, e ela **favorece** a entrega — motivo pelo qual isto e `menor` e nao
`maior`: das 439 com modelo, **425 usaram a base de 6** e 14 a de 10; entre os 29
sobreviventes, **24 usaram 6** e 5 usaram 10. **Nenhum candidato precisou da base de 15**, e
`livres = 0` em todos (`rank` = tamanho da base). Com 16 primos de ajuste, isso significa 10
ou 6 restricoes satisfeitas exatamente **alem** do ajuste, mais 4 predicoes cegas. A omissao
custou credito a entrega, nao o inverso.

> **Menor conserto:** uma linha em §7.4 com a escada (6/10/15, escolhida a menor que ajusta
> exato) e a distribuicao medida (425/14/0 nas 439; 24/5/0 nos 29), mais `livres = 0`.

## Explicação rival

Tentei construir a explicacao mais barata que produziria os resultados de titulo sem que haja
qualquer conteudo, e a que existe **a propria entrega ja construiu e ja venceu**: os 43,5 % de
fechamento nao sao candidatos raros sobrevivendo ao acaso, sao o gate selecionando a favor de
divisibilidade identica por `(p-5)` — isto e, a favor do modo de falha de `R-13`. A entrega
levanta essa explicacao contra o proprio resultado, mede-a, e ela derruba 220 dos 256
fechamentos. Isto e o oposto de carimbo.

Restam **duas** explicacoes rivais que a entrega **nao** excluiu, e nenhuma e bloqueante:

1. **Para os 29:** forma fechada exata em `(p, u^2)` pode ser identidade formal num anel maior
   — `Z[p, u]` em vez de `Z[p]` — em vez de conteudo aritmetico. A entrega **declara** esta
   rival em §7.5, sem afirmar contra ela; nao esta excluida, e por isso os 29 nao sustentam
   nada. Nao e bloqueante porque a entrega nao afirma o contrario. E a rival que o achado 3
   torna testavel.
2. **Para as 7 sem forma fechada:** a explicacao mais barata para "fecha em 16/16 e nao cabe
   em base de grau <= 4" e que a base testada e curta demais, nao que haja residuo aritmetico.
   A entrega tambem nao afirma o contrario, e o registra como nao-medido.

Para os 220 nao ha rival mais barata a construir: a identidade esta confirmada onde a
interpretacao aritmetica nem existe (`p` composto, negativo e zero), que e o teste que fecha a
questao.

## O que não caiu

Ataquei o que segue e **nada caiu**:

- **Todos os numeros de titulo reproduzem** dos artefatos da `outbox/`, recontados por mim
  (tabela em "Contrato e execução"). Nao achei uma divergencia.
- **A formula publicada e correta.** `48 (p-5)(p - 2 - 2u^2)` reproduz os 7 valores medidos de
  `T_38`, incluindo 3 primos fora do gate, e a expansao nos coeficientes publicados confere.
- **As duas predicoes estruturais eram pre-registradas e se confirmaram**, com o teste certo:
  `W_S` constante na orbita em 114.688 pares (orbita, primo), **0 violacoes**, desvio maximo 0.
- **Ground truth do ajustador nos dois sentidos** — rejeita as bases de grau 2 e 3 para o alvo
  `|D4|` de grau 4, aceita a de grau 4, prediz `4/4` cegos, e da coeficientes de `u^2`
  exatamente zero, como tem de dar. Um ajustador que so aceita nao e ground truth; este
  rejeita.
- **O teste de polinomialidade nao tem escada nem sobreajuste:** interpolacao de Newton em 5
  primos (logo grau <= 4 sempre) e **11 predicoes cegas** decidindo. `315 + 36 = 351`
  rejeitados. Procurei folga aqui e nao ha.
- **O controle que separa o ponto do divisor e o controle certo e passa:** 439/439 modelos se
  anulam em `(5,1)`, inclusive os 190 que FALHAM — logo o discriminante nao pode ser o ponto.
- **O nulo e honesto sobre o proprio alcance.** Poder 1,000 por candidato e `p99,5` de
  resolucao com `M = 200`; e a entrega declara, sem ser cobrada, que o nulo **nao** separa
  estrutura aritmetica de identidade formal. Verificacao independente que corrobora §7.6:
  `padroes_ocupados = 16383` em `p = 61, 73, 89, 101` contra `16384` em `97, 109, 113` — exatamente
  os primos com `N_all_positive > 0`.
- **Pergunta 9 (afirmacao de ausencia sobre fonte externa) — passa.** As duas afirmacoes de
  sabor-ausencia da entrega estao explicitamente recuadas: *"nao encontrei sinal de que tenha
  avancado, mas ausencia de sinal num bundle congelado nao e evidencia"* e *"nao afirmo
  originalidade: o portao de precedencia mediu ausencia destes simbolos em tres arquivos,
  numa data"*. Nenhuma afirmacao de ausencia sem marcador.
- **Linguagem:** procurei *trivial, obvio, claramente, consequencia direta, basta ver* na
  entrega inteira. Nao ha ocorrencia que esconda ausencia de prova.
- **Nao houve promocao de claim**, nada escrito em `obsidian/` nem em `legacy/`, e a entrega
  registra por que os dois scripts congelados que montam caminho de saida nao foram executados
  de dentro da copia congelada.
- **A entrega relata contra si mesma** em tres pontos onde ninguem a cobraria: a previsao da
  montagem que **nao** se confirmou (§5, `OP-116` sob orbitas), o mecanismo que derruba 220 dos
  proprios fechamentos (§7.3), e o limite de `R-13` sobre predicao cega (§7.5).

**Nao encontrei defeito bloqueante.** Declaro isso como resultado, nao como endosso: os quatro
achados acima sao o que sobrou de uma tentativa de derrubar a entrega, e nenhum toca a
validade de uma medicao.

## Oportunidades

Confirmei as **6** propostas do executor (`propor.js confirmar --aceitar 1,2,3,4,5,6`). As
tres perguntas do papel passam em todas: cada uma nomeia o que no resultado a pediu, todas sao
deste lab, e as duas tarefas trazem criterio de morte com ramo falseavel.

- criadas `T-074` (as 7 orbitas sem forma fechada) e `T-075` (colisao de **forma**, nao de
  simbolo, com `C-074` por Somas de Jacobi);
- roteadas por mim, ja com corpo preenchido: `OP-234` (o gate seleciona a favor de identidade
  formal — `diretor`), `OP-235` (segundo ramo do criterio de morte insatisfazivel por
  construcao — `diretor`), `OP-236` (as duas leituras do anti-`R-13` sem arbitro —
  `montador-contexto`), `OP-237` (`zeros` constante zero por construcao — `montador-contexto`).

**Ressalva sobre `T-074`:** aceitei-a pelo criterio de morte, que e falseavel nos dois ramos,
mas registro que o **objetivo** como escrito e tautologico — *"admitem forma fechada ... **ou**
permanecem sem forma fechada conhecida"* esgota as possibilidades. Quem montar `T-074` deve
reescrever o objetivo na forma afirmativa; o criterio de morte ja esta correto e e ele que o
fluxo cobra.

**Duas recorrencias de defeito aberto, medidas nesta rodada, e nao registro duplicata de
nenhuma:**

- **`OP-150` reproduziu-se.** Aceitei as 6 propostas; `propor.js confirmar` gravou
  permanentemente **"recusada"** para as 4 do tipo oportunidade em `outbox/propostas.md`,
  linhas 60-63, exatamente o que `OP-150` mediu em `T-054`. Por isso as roteei a mao por
  `oportunidades.js criar`. Um leitor futuro de `propostas.md` lera "recusada" onde houve
  aceite — o registro permanente esta errado, e o certo esta aqui e nos quatro `OP-`.
- **`OP-108`/`OP-139` reproduziram-se.** `revisao-critica.js criar --ator agente-3` aceitou a
  flag e nao gravou ator nenhum no frontmatter deste parecer. Meu ator esta no corpo, no topo.

## Menor conserto

Nenhum achado e bloqueante, entao nao ha bloqueio a levantar — mas o parecer nao e carimbo,
e o achado 1 exige acao antes de a entrega ser lida como conclusiva:

1. **Achado 1 (`maior`, o unico que muda o que a entrega afirma):** citar em §8 a formula
   pre-registrada "identidade formal **em `Z[p]`**", declarar qual leitura ela seleciona (ou
   por que nao seleciona), e emitir o veredito sob o contrato que vincula o executor. Manter
   `OP-236` aberta como a divergencia de montagem que e. Nenhuma medicao muda.
2. **Achado 2 (`menor`):** marcar a celula forcada por algebra e qualificar o "detector" com o
   denominador (439 de 571; 249 de 256).
3. **Achado 3 (`menor`):** declarar em §7.4 a inaplicabilidade do gate de tautologia as formas
   em `(p, u^2)`, com a razao (`u` indefinido ou ambiguo em `p` nao-primo).
4. **Achado 4 (`menor`):** uma linha com a escada de bases e a distribuicao medida.

Os itens 2 a 4 sao redacao sobre medicao que ja existe. O item 1 e o unico que altera uma
conclusao — e a altera para **mais forte**, nao para menos.

## research/oportunidades/OP-239-a-tarefa-md-de-t-075-declara-que-as-29-orbitas-sobreviventes.md

---
id: OP-239
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-075 (montagem, agente-2)
papel_alvo: agente-cientifico
criado_em: 2026-08-20
atualizado_em: 2026-08-24
---

# OP-239 — a tarefa.md de T-075 declara que as 29 orbitas sobreviventes tem forma T_O=c*(p-5)*(p-2-2u^2), e a recontagem dos coeficientes congelados de T-053 le 24: as outras 5 (28, 221, 226, 550, 563) ajustam em base de 10 termos com p^3 e p^2*u^2 nao nulos

## Oportunidade

O objetivo de `research/tarefas/T-075/tarefa.md` afirma que "as formas fechadas medidas em
T-053 para 29 orbitas de c4(Gamma_e)" sao "do tipo `T_O(p) = c*(p-5)*(p-2-2u^2)`". A
afirmacao vale para 24 das 29 e e falsa para 5.

**A medicao, com o comando.** Recontei os coeficientes das 29 linhas de
`research/tarefas/T-053/outbox/tabelas/modelo_p_u2.csv` — as linhas cujo `orbita` aparece em
`anomalia_36_sobreviventes.csv` e cujo `modelo_exato` e `true` — testando proporcionalidade
exata ao vetor `(10, -7, 10, 1, -2, 0)` da base de 6 termos `[1, p, u^2, p^2, p*u^2, u^2^2]`,
que e a expansao de `c*(p-5)*(p-2-2u^2)`. Script proprio em Node, 2026-08-20, sobre as
tabelas congeladas:

| | orbitas |
|---|---|
| casam, com `c` em `{96, 48, 24, 12}` | **24** — 37, 38, 41, 45, 88, 98, 100, 217, 220, 222, 223, 225, 231, 253, 306, 346, 380, 411, 431, 499, 503, 512, 553, 566 |
| **nao casam** | **5** — 28, 221, 226, 550, 563 |

As 5 sao exatamente as que a coluna `base_usada` do proprio CSV marca com `10` e nao com `6`:
ajustam na base de 10 termos, com coeficiente **nao nulo** em `p^3` e em `p^2*u^2` e
coeficiente **nulo** no termo constante. Nenhuma delas cabe numa base de 6 termos, logo
nenhuma pode ser escrita como `c*(p-5)*(p-2-2u^2)` para constante `c` alguma.

## Por que vale

**A origem da generalizacao e rastreavel, e e o padrao que importa.** `T-053-resultado`
secao 7.4 exibe **uma** forma fechada, e diz por que a exibe: *"Forma fechada legivel,
exibida porque e curta e verificavel (orbita 38, grau 6, |O| = 24)"*. A entrega nunca afirmou
que as 29 tem essa forma — afirmou que 29 tem **modelo `(p, u^2)` exato**, que e outra coisa.
A generalizacao aparece pela primeira vez na proposta (`PROP-T-053`) e foi copiada verbatim
para o objetivo e para o `criterio_de_morte` de `T-075`. E a mesma anatomia que `OP-226` mediu
no criterio de morte herdado: o texto viaja da proposta para a tarefa sem que ninguem o
reconfira contra a tabela.

**O que se perde ao nao fazer.** O `criterio_de_morte` de T-075 fala em "as 29" nas duas
metades. Um executor que leia a premissa como verdadeira tem tres saidas ruins e nenhuma boa:
procura a reducao so para a forma de 6 termos e responde por 24 chamando-as de 29; ou tenta
encaixar as 5 na forma que elas nao tem e conclui que "nao ha reducao" por um motivo que e
artefato da premissa; ou repete a frase da tarefa no resultado — que e literalmente o defeito
de `OP-082`, em que o criterio de aceitacao obrigava o executor a repetir uma afirmacao falsa
da montagem.

**O conserto e barato e nao e do executor.** Reescopar o objetivo e o criterio de morte de
T-075 para "duas familias de forma fechada" e edicao de `tarefa.md`, que e autoridade de
`diretor`/`planejador`. A montagem de T-075 ja declarou o conflito em `instrucoes.md`
(conflito 3) e mandou o executor responder pelas duas familias separadamente, o que contem o
dano nesta rodada mas **nao** conserta o texto da tarefa nem o das tarefas futuras que
derivarem dela.

## Custo estimado

Baixo. Uma edicao de `research/tarefas/T-075/tarefa.md` (objetivo e `criterio_de_morte`), ou
uma decisao explicita de que o escopo de T-075 sao so as 24 e as 5 vao para tarefa propria. O
que a torna nao trivial e que `tarefa.md` ja esta congelada por `tarefa_sha256` no bundle de
T-075: editar agora invalida o bundle e exige remontagem (`OP-101`). Decidir antes de o
executor aceitar custa uma remontagem; decidir depois custa a rodada inteira.

## Critério de morte

Falha se a recontagem por um segundo ator, sobre a mesma
`research/tarefas/T-053/outbox/tabelas/modelo_p_u2.csv`, devolver 29 orbitas com vetor de
coeficientes proporcional a `(10, -7, 10, 1, -2, 0)` — porque entao a premissa da `tarefa.md`
esta certa e o defeito e da minha recontagem. Falha tambem se as 5 orbitas (28, 221, 226,
550, 563) admitirem, em base de 6 termos, ajuste exato que preveja os 4 primos cegos
(173, 181, 193, 197) com os `T_O` congelados em `saida_modelo_p_u.txt` — porque entao a base
de 10 termos era escolha do ajustador e nao propriedade das orbitas.

## Busca de duplicata

Busquei por `p-2-2u`, `p - 2 - 2u`, `(p-5)(p-2` e `modelo_p_u2` em `research/oportunidades/`
e em `research/revisoes/`. `RC-T-053` conferiu a formula de **uma** orbita (a 38) e a validou
— *"a formula publicada e correta"* — e nao mediu a generalizacao para as 29, que e o objeto
aqui. `OP-236` toca as mesmas 36 orbitas mas por outro eixo: a discordancia entre as duas
leituras do controle anti-`R-13`. `OP-226` e a duplicata mais proxima em **anatomia** (texto
herdado que chega errado a tarefa derivada), e nao em objeto. Nenhuma cobre esta.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-24. `T-075` registrou a correção histórica em seu resultado: duas famílias, `24 + 5`, com as cinco órbitas excepcionais nomeadas e ambas as formas verificadas em 29/29 órbitas. Evento terminal `000010`.**

## research/oportunidades/OP-250-a-segunda-metade-do-criterio-de-morte-de-t-076-e-insatisfazi.md

---
id: OP-250
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: T-076 (montagem, agente-1)
papel_alvo: montador-contexto
criado_em: 2026-08-20
medido_em:
  - legacy/brain/.research/RETRACTIONS.md@662e222bdca8
  - legacy/brain/.research/STATE.md@1abcb23d25b0
  - legacy/brain/REGISTRY.md@6b62cde389b4
  - research/tarefas/T-053/outbox/codigo/gate_orbitas_s1_311.js@57d84e662331
  - research/tarefas/T-076/bundle/instrucoes.md@0e40b2a11380
  - research/tarefas/T-076/outbox/resultado.md@4db970cf0e77
atualizado_em: 2026-08-31
---

# OP-250 — a segunda metade do criterio de morte de T-076 e insatisfazivel por construcao: gate_orbitas_s1_311.js:258 define T_O = soma_{S em O} W_S(p) e o proprio T-053 mediu W constante na orbita com violacoes=0 em 114.688 pares, logo |O| divide T_O exatamente em todas as 572 orbitas

## Oportunidade

O segundo ramo do criterio de morte de T-076 — *"falha tambem se `|O|` nao dividir `T_O`
exatamente em alguma orbita fora das 29, porque entao a divisao nao esta definida e a
pergunta nao se sustenta"* — nao pode disparar, porque a definicao congelada de `T_O` ja o
satisfaz identicamente.

## Por que vale

Duas medicoes, ambas sobre fonte congelada da `outbox/` de T-053, e ambas com o comando que
as produziu:

1. **A definicao.** `research/tarefas/T-053/outbox/codigo/gate_orbitas_s1_311.js` linha 258,
   verbatim: `// T_O(p) = soma sobre D4 de soma_{S em O} prod_{f em S} chi(f) = soma_{S em O} W_S(p)`.
   `T_O` e **soma sobre os membros da orbita** de `W_S(p)` — nao uma quantidade aritmetica
   independente que por acaso e divisivel por `|O|`.
   (Lido com `node -e` decodificando o arquivo. **Correção registrada em 2026-08-31, medida
   por `OP-252`:** o arquivo é UTF-8 válido, não UTF-16LE — `TextDecoder('utf-8',{fatal:true})`
   decodifica os 25.232 bytes inteiros sem lançar; a causa de `grep` reportá-lo como binário
   são 2 bytes NUL em 25.232, não encoding de 16 bits. A citação a `OP-098` acima estava
   errada: `OP-098` é sobre arquivos que **são** UTF-16LE de fato; este não é um deles.)
2. **A constancia na orbita, medida pelo proprio T-053.**
   `research/tarefas/T-053/outbox/tabelas/saida_gate_orbitas_s1_311.txt` linhas 22-23,
   verbatim:
   `[PREDICAO_2_W_CONSTANTE_NA_ORBITA]` / `orbitas=572 pares_(orbita,primo)_checados=114688 violacoes=0 desvio_max=0`.

Das duas juntas: `T_O(p) = |O| * W(p)` exatamente, em **todas** as 572 orbitas e em todos os
primos checados, onde `W(p)` e o valor de `W_S(p)` em qualquer representante. Logo `|O|`
divide `T_O` sempre, e `T_O/|O| = W(p)`.

Consequencias que a montagem de T-076 nao pode omitir:

- o ramo 2 do criterio de morte e **insatisfazivel por construcao**, exatamente a classe que
  `OP-235` mediu no criterio de morte de T-053. Um criterio que nao pode disparar nao e
  criterio: `criterio_de_morte` que so tem um ramo vivo deve dizer isso na `tarefa.md`;
- a anomalia **A1** de T-075 (`outbox/resultado.md` secao 5), que registra como estranho que
  *"o tamanho da orbita nao e quantidade aritmetica e mesmo assim divide exatamente"*, tem
  explicacao na fonte congelada que T-075 nao tinha no bundle: `gate_orbitas_s1_311.js` nao
  estava la, e nao podia estar (`OP-141`, `OP-174`). A estranheza e artefato de bundle
  incompleto, nao da matematica;
- o que **permanece** aberto e mensuravel e so o ramo 1 (quantas assinaturas distintas
  `T_O/|O|` assume fora das 29). Esse nao e vazio: contar valores distintos de `W(p)` nos 7
  primos do gate entre as 542 orbitas restantes e medicao real com resultado desconhecido.

**Ao nao fazer:** toda tarefa derivada desta linha herda um criterio de morte de dois ramos
em que um e decorativo, e o executor gasta rodada medindo divisibilidade que a definicao ja
garante — que foi o custo que `OP-235` registrou uma vez e que se repete aqui.

## Custo estimado

Baixo. Duas linhas: uma no protocolo de montagem obrigando o montador a congelar, ou citar
verbatim, a **definicao** do observavel quando a tarefa afirma surpresa sobre uma propriedade
dele; e a reescrita do `criterio_de_morte` de T-076 para um ramo so. A montagem desta rodada
ja cita a definicao verbatim nas `instrucoes.md`, entao a tarefa nao fica bloqueada por isto.

## Critério de morte

A tarefa derivada falha se, relida a fonte primaria, `W_S(p)` **nao** for constante na orbita
em alguma orbita fora das 572 checadas, ou se existir orbita em que `T_O` seja calculado por
via diferente da soma sobre membros — porque entao a divisibilidade volta a ser fato empirico
e o ramo 2 volta a poder disparar. Falha tambem se, aplicada a mesma leitura as tarefas ja
fechadas que usaram `T_O`, nenhum veredito mudar, porque entao a distincao nao tem
consequencia operacional.

## Busca de duplicata

Buscado `grep -rIn -e 'T_O' -e 'T_{O}'` sobre `legacy/` e `research/`: o simbolo nao aparece
em `legacy/brain/REGISTRY.md`, `legacy/brain/.research/RETRACTIONS.md` nem
`legacy/brain/.research/STATE.md` (0 linhas nos tres). No lado `research/`, encontrados
`OP-235` (insatisfazibilidade do ramo 2 do criterio de morte de **T-053**, sobre `T_O = 0`,
objeto diferente), `OP-239` (a forma fechada das 29 vale para 24), `OP-247` (o portao mede
simbolo e nao forma) e `RC-T-053`. **Nenhum** deles mede a divisibilidade por `|O|` nem cita
a linha 258 de `gate_orbitas_s1_311.js`. Nao e duplicata de `OP-235`: aquela e sobre o
criterio de T-053 e o valor zero; esta e sobre o criterio de T-076 e a divisao por `|O|`.

## Decisão

Conferido em 2026-08-31: `T-076` (`estado_operacional: bloqueada`) continua com o mesmo
`criterio_de_morte` de dois ramos, e o segundo ("falha também se `|O|` não dividir `T_O`
exatamente...") continua insatisfazível pela mesma definição congelada. Mas `T-076` está
travada por um problema **diferente e anterior**, registrado no próprio evento 000015
(2026-08-26, `OP-420`): divergência de `tarefa_sha256` que a porta `[BUNDLE_NOT_READY]` já
recusou, com o evento dizendo explicitamente "as duas saídas que restam estão fora da
autoridade deste papel... a decisão é do diretor" e "RC-T-076 segue aberta e bloqueante". Não
vou editar `criterio_de_morte` de uma tarefa viva, bloqueada e já sob disputa de contrato —
qualquer edição de critério de morte muda o `tarefa_contrato_sha256` e fecha a porta de novo
(`ciclo-tarefa.md` §"Monte o bundle DEPOIS de montando_contexto"), empilhando uma segunda
mudança não autorizada sobre uma primeira que já aguarda o diretor. A outra metade do conserto
proposto — uma regra no protocolo de montagem obrigando citar a definição verbatim — edita
`research/governanca/protocolos/`, governança protegida por `PAPEIS.md` §8. Estado: aceita —
bloqueio real duplo (tarefa viva sob disputa de contrato + governança protegida), não falta de
tempo.

## research/oportunidades/OP-247-o-portao-de-precedencia-da-montagem-mede-simbolo-e-a-colisao.md

---
id: OP-247
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-075 (aceita pelo revisor-critico agente-2; propor.js confirmar a registrou como 'recusada', OP-150)
papel_alvo: montador-contexto
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-075/outbox/codigo/verifica.js@4ab27420417c
atualizado_em: 2026-08-31
---

# OP-247 — o portao de precedencia da montagem mede SIMBOLO e a colisao medida em T-075 era de FORMA: T_O de T-053 e c4(P_p) de C-074 dependem do mesmo invariante u_C=a2-b2 com o mesmo grau 1

## Oportunidade

O portao de precedencia que a montagem executa mede AUSENCIA DE SIMBOLO, e o parentesco que ele existe para detectar pode ser de FORMA: em T-075 as duas pontas usavam simbolos `u` homonimos e independentes, e ainda assim dependiam do mesmo invariante aritmetico.

## Por que vale

Medido em T-075 (`outbox/resultado.md` secoes 3 e 7, `outbox/codigo/verifica.js` blocos 1 e 4; reconferido por aritmetica propria do revisor-critico agente-2):

- `T_O(p)` de T-053 e `c4(P_p)` de C-074 dependem de `p` pelo **mesmo** invariante aritmetico `u_C = a^2 - b^2` e com o **mesmo grau 1**: as tres formas (c4, familia A, familia B) sao afins em `u_C` e vivem no mesmo modulo de posto 2 `Z[p]*1 + Z[p]*u_C`;
- os simbolos `u` das duas pontas eram **homonimos**, ligados por `u_C = 2*u_T^2 - p` — exato em 6/6 na unica amostra congelada de `u` com sinal e em 20/20 na lista de `u^2` por primo;
- o portao de precedencia da montagem de T-075, e o do proprio `STV-ESTADO` em 01/ago, mediram ausencia de simbolo e concluiram "objeto vizinho, nao o mesmo". Por forma, o parentesco e real — ainda que a igualdade nao seja (`rho` separa as tres em 7/7 primos).

O que se perde ao nao registrar: a proxima montagem repete a leitura. Foi exatamente esse defeito que a `tarefa.md` de T-075 nomeou como razao de existir — "foi busca por tema, e nao por forma, que deixou uma cadeia algebricamente identica passar meses como inedita".

## Custo estimado

Registro: baixo. A versao *executavel* (um portao que compare por forma, e nao por simbolo) e cara e nao esta proposta aqui — exigiria normalizar candidatos a uma parametrizacao comum antes de comparar, que e o trabalho que T-075 fez a mao para um unico par.

## Critério de morte

Falha se, reexecutado o portao de precedencia de T-075 com a lista de termos que ele usou, `C-074` for recuperado como precedente da forma de T-053 — porque entao a busca por simbolo alcancou o parentesco por forma e o registro nao tem objeto.

## Busca de duplicata

Buscado `portao de precedencia` na fila: `OP-074` e a vizinha mais proxima e mede outra coisa — la a varredura falha porque a **lista de termos** omitia o simbolo da conclusao, e o conserto e corrigir a lista. Aqui a lista pode estar completa e o portao ainda nao alcanca, porque o parentesco nao esta no simbolo. `OP-240` e `OP-246` tratam da divergencia entre as grafias de `c4`, nao do portao.

## Decisão

**Encerrada em 2026-08-31.** Conferido que o parentesco por forma ainda vale (`u_C =
2·u_T² - p`, exato em 6/6 e 20/20) e que nenhum documento vivo registrava a ressalva contra o
portão de precedência medir só símbolo. Registrei em
`research/labs/sato-tate-vertical-cliques/lab.md`, seção "Dados a conferir": `T_O(p)` (T-053,
este lab) e `c₄(P_p)` (`C-074`, `LAB-RAMSEY-PALEY-CLIQUE`) dependem do mesmo invariante `u_C`
com o mesmo grau 1, apesar de símbolos `u` homônimos independentes terem escondido isso do
portão de precedência em T-075. Não implementei a versão executável do portão por forma — o
próprio "Custo estimado" da oportunidade já a classificava como cara e fora do escopo deste
registro.

## research/oportunidades/OP-236-as-duas-leituras-do-controle-anti-r-13-discordam-em-36-candi.md

---
id: OP-236
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-053
papel_alvo: montador-contexto
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-053/bundle/arquivos/legacy/brain/.research/RETRACTIONS.md@662e222bdca8
atualizado_em: 2026-08-31
---

# OP-236 — as duas leituras do controle anti-R-13 discordam em 36 candidatos e nenhuma fonte do bundle arbitra: pela letra das Instrucoes 260 de 260 colapsam, pelo verbatim de RETRACTIONS linha 21 colapsam 220 de 256

## Oportunidade

As duas leituras do controle decisivo anti-R-13 discordam sobre 36 dos 256 fechamentos de T-053, e nenhuma fonte do bundle arbitra qual governa.

## Por que vale

As Instrucoes de T-053 definem o controle decisivo como *"se a igualdade persistir fora do
gate, o candidato e identidade formal em `Z[p]`"*. Por essa letra, **260 de 260** fechamentos
colapsam (medido: persistem em 101, 109, 113 e em 16 primos `= 1 mod 4` de 13 a 157;
`anti_r13_orbitas.csv`, 260 linhas, todas `PERSISTE_FORA_DO_GATE`).

`RETRACTIONS.md` linha 21 define R-13 por outro marcador: *"sao polinomios puros em `p` ->
identidade formal em `Z[p]` (vale composto/negativo/zero)"*. Por esse, colapsam **220 de
256** e **36 sobrevivem** (`polinomialidade_orbitas.csv`: FECHA & polinomio = 220,
FECHA & nao polinomio = 36, FALHA & polinomio = 0).

Os dois nao sao o mesmo teste, e a diferenca decide o veredito da linha vertical de S1:
encerrar, ou seguir com 36 candidatos. Persistir noutros primos e condicao **necessaria** de
identidade polinomial, nao suficiente -- e os 36 sao a testemunha medida disso.

**Ao nao fazer:** cada montagem futura escolhe uma das duas sem saber que escolheu, e o
executor herda a ambiguidade dentro do proprio criterio decisivo. Ja aconteceu: T-053 entregou
`inconclusivo` por nao ter como arbitrar.

**Nota do parecer RC-T-053 (achado 1):** a hipotese pre-registrada de T-053 escreve o criterio
de sucesso como *"nao e identidade formal **em `Z[p]`**"* -- a mesma formula do anel que
RETRACTIONS usa. Isso e argumento de que a definicao governa e o teste de persistencia e uma
operacionalizacao dela; mas quem decide o que governa a montagem nao e o executor nem o
critico, e por isso o achado vem aqui em vez de virar veredito.

## Custo estimado

Baixo. Uma linha canonica no protocolo de montagem dizendo qual dos dois marcadores define
`identidade formal em Z[p]`, e a instrucao de que o outro, quando usado, seja nomeado como
teste necessario e nao como definicao.

## Critério de morte

A tarefa derivada falha se, lida a fonte primaria de R-13 (`RETRACTIONS.md` e o resultado
retratado), os dois marcadores se mostrarem equivalentes para a classe de objetos do lab --
porque entao nao ha ambiguidade a arbitrar e os 36 de T-053 sao erro de medicao, nao
divergencia de definicao. Falha tambem se, aplicada a definicao escolhida as tarefas ja
fechadas que usaram o gate, nenhum veredito mudar, porque entao a escolha nao tem
consequencia operacional.

## Busca de duplicata

Buscado em `research/oportunidades/` por `R-13`, `identidade formal`, `Z[p]`, `anti-R-13`,
`controle decisivo`. Existem oportunidades sobre R-13 como modo de falha, nenhuma sobre a
**divergencia entre os dois marcadores**. Nao encontrei duplicata.

## Decisão

Conferido em 2026-08-31: a divergência ainda é real e o bundle de `T-053` continua sem árbitro
entre as duas leituras (persistência fora do gate = 260/260 colapsam; polinomialidade pura em
`p` conforme `RETRACTIONS.md` linha 21 = 220/256 colapsam, 36 sobrevivem). O conserto proposto
— uma linha canônica dizendo qual dos dois marcadores define "identidade formal em `Z[p]`" —
é decisão de mérito científico sobre qual teste é a definição operante de `R-13`, com efeito
direto sobre o veredito de 36 candidatos. A própria oportunidade já registra por que não é
minha: "quem decide o que governa a montagem não é o executor nem o crítico" — cruza a barra
de `AGENTS.md` §2.5. Fixá-la também tocaria o protocolo de montagem
(`research/governanca/protocolos/`), governança protegida por `PAPEIS.md` §8. Estado: aceita
— bloqueio real de mérito e de governança, não falta de tempo.

## research/oportunidades/OP-235-o-segundo-ramo-do-criterio-de-morte-de-t-053-e-insatisfazive.md

---
id: OP-235
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: T-053
papel_alvo: diretor
criado_em: 2026-08-20
atualizado_em: 2026-08-31
---

# OP-235 — o segundo ramo do criterio de morte de T-053 e insatisfazivel por construcao: 0 de 256 fechamentos tem T_O = 0 inteiro e orbita com T_O identicamente zero fecharia necessariamente, logo nenhuma das 571 o tem

## Oportunidade

O segundo ramo do criterio de morte de T-053 -- *toda orbita que fecha ter vetor de coeficientes identicamente zero* -- e insatisfazivel por construcao para a familia de orbitas, logo nunca poderia disparar.

## Por que vale

Medido em T-053: **0 de 256** fechamentos tem `T_O = 0` como inteiro, nos quatro primos do
gate e tambem nos sete
(`research/tarefas/T-053/outbox/tabelas/saida_gate_orbitas_s1_311.txt`, secao `[GATE_ORBITAS]`).
Como qualquer orbita com `T_O` identicamente zero fecharia **necessariamente** o gate, o zero
de fechamentos-zero implica que **nenhuma** das 571 orbitas tem `T_O` identicamente zero. O
ramo, portanto, nao e apenas falso nesta rodada: e inatingivel para esta familia.

E a mesma anatomia que `RC-T-050` achado 1 mediu na terceira conjuncao de T-050 -- criterio
herdado da familia graus/caudas, onde `elementary_coeff(14,n,d)` de fato zerava, e
transplantado sem reexame para uma familia cujo objeto e soma de caracteres sobre `D4`
inteiro.

**Ao nao fazer:** o criterio de morte segue decorativo nas tarefas de pivo. T-053 terminou
`inconclusivo` em parte porque nenhum dos dois ramos podia disparar, e o proximo pivo herda
a mesma forma vazia.

## Custo estimado

Baixo. A correcao e de formulacao: quem propoe um pivo passa a declarar o ramo de
encerramento na linguagem do objeto **da familia nova**, nao da familia de origem. O custo
esta em o `diretor`/planejador conferir isso no ato de criar a tarefa, nao depois.

## Critério de morte

A tarefa derivada falha se, auditando as tarefas de pivo ja fechadas, nenhuma alem de T-050 e
T-053 apresentar ramo de criterio de morte insatisfazivel por construcao -- porque entao sao
dois casos e nao um padrao, e nao ha regra de processo a mudar. Falha tambem se a regra
proposta (declarar o ramo na linguagem da familia nova) for aplicada a T-050 e T-053
retroativamente e ainda assim produzir ramos insatisfaziveis, porque ai a regra nao e o
conserto.

## Busca de duplicata

Buscado em `research/oportunidades/` por `criterio de morte`, `insatisfazivel`, `decorativo`,
`pivo`. `RC-T-050` achado 1 mede o caso irmao dentro de T-050, mas nao existe oportunidade
aberta sobre a **transplantacao** do criterio entre familias. Nao encontrei duplicata.

## Decisão

Conferido em 2026-08-31: `T-053` (`estado_operacional: concluida`) mantém o critério de morte
tal como medido — "nenhuma órbita fechar ... ou toda órbita que fecha ter vetor de
coeficientes identicamente zero" — e a tarefa está encerrada, então editar seu registro
histórico não conserta nada daqui para frente. O conserto real que a própria oportunidade
propõe é procedural: uma disciplina nova para quem formula tarefas de pivô ("declarar o ramo
de encerramento na linguagem do objeto da família nova"). Isso só tem efeito se viver em
`diretor.md` ou em `ciclo-tarefa.md` (quem cria tarefa e confere isso no ato), e ambos são
`research/governanca/papeis/` e `research/governanca/protocolos/` — "governança protegida"
por `PAPEIS.md` §8, e "mudar norma" é item 1 da lista fechada do dono em
`escalada-ao-dono.md` §1. Não é conserto textual isolado de um número errado: é propor e
gravar uma regra nova de processo. Estado: aceita — bloqueio real de governança, não falta de
tempo.

## research/oportunidades/OP-249-a-allowlist-da-outbox-nega-os-artefatos-que-o-pacote-minimo-.md

---
id: OP-249
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-075 (agente-3, revisor-integrador)
papel_alvo: montador-contexto
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-075/outbox/codigo/verifica.js@4ab27420417c
atualizado_em: 2026-08-26
---

# OP-249 — a allowlist da outbox nega os artefatos que o pacote minimo do revisor-integrador exige: em T-075 validate-outbox recusa codigo/verifica.js e tabelas/saida_verificacao.txt, as duas unicas fontes executaveis da entrega

## Oportunidade

A allowlist gravada em `bundle/outbox/MANIFESTO.md` enumera apenas `resultado.md` e
`propostas.md`, mas o pacote minimo de `revisor-integrador.md` secao 4 exige, nos itens 2 e 4,
"artefato de validacao" e "entrada e saida reproduziveis" — que nao cabem em nenhum dos dois
nomes. Enquadrar a allowlist como a lista completa da entrega faz a conformidade exigir
artefatos que a propria allowlist recusa.

## Por que vale

Medido em `T-075`, com o bundle `bundle:f30d9e7b-5f0a-4c42-920c-fb9ee2d8117f`:

```
node research/ferramentas/montar-contexto.js validate-outbox \n  --bundle research/tarefas/T-075/bundle --path codigo/verifica.js
[OUTBOX_DENIED] Saida nao autorizada: codigo/verifica.js

node research/ferramentas/montar-contexto.js validate-outbox \n  --bundle research/tarefas/T-075/bundle --path tabelas/saida_verificacao.txt
[OUTBOX_DENIED] Saida nao autorizada: tabelas/saida_verificacao.txt
```

Os mesmos dois caminhos passam para `resultado.md` e `propostas.md`. E os dois negados sao as
unicas fontes executaveis da entrega: `outbox/resultado.md` declara, na secao 1, *"Fonte de
todo numero deste documento: `outbox/codigo/verifica.js`, saida completa em
`outbox/tabelas/saida_verificacao.txt`"*, e foi rodando exatamente esses dois que o
`revisor-critico` (RC-T-075) e eu reproduzimos a entrega — `node outbox/codigo/verifica.js`,
exit 0, saida **byte-identica** ao arquivo congelado, nas duas rodadas.

O executor escreveu os dois porque o papel exige; a allowlist nega os dois; e `tarefas.js
transition` deixou a entrega passar de `executando` a `resultado_entregue` (evento 000007) sem
notar. Ou seja: **a regra so e aplicada por quem chama `validate-outbox` a mao**, e os tres
documentos — o papel do executor, a allowlist e a porta de transicao — discordam sobre o que e
uma entrega completa.

O que se perde ao nao fazer: um executor que obedecer a allowlist entrega irreproduzivel e o
integrador tem de devolver por falta do pacote minimo; um que obedecer ao papel entrega
artefatos fora da allowlist e nada os congela — `OP-174` ja mediu que a montagem seguinte nao
carrega `.py`/`.csv` de outbox de tarefa concluida, ou seja, o artefato negado tambem nao
chega ao proximo bundle. Nos dois sentidos a fonte executavel se perde.

## Custo estimado

Baixo, se for so a allowlist: `saidasDoPapel` em `montar-contexto.js` (linhas ~231-244 ja
tratam o caso vizinho dos `.log.md` companheiros, `OP-070`) passa a admitir um prefixo de
diretorio declarado pelo papel — algo como `codigo/**` e `tabelas/**` — em vez de nomes
literais.

Caro se for decidido no lugar certo: a pergunta de fundo e **quem** declara a superficie de
entrega. Hoje ela esta escrita tres vezes (papel do executor, `MANIFESTO.md` do bundle, porta
de `tarefas.js`) e as tres podem divergir sem que nada meca. Unificar exige tocar as tres, e e
a mesma familia de `OP-036` (allowlist x papel), `OP-179` (allowlist x caminho resolvido) e
`OP-248` (allowlist x destino do parecer).

## Critério de morte

Falha se, sobre os bundles ja montados, a allowlist e o pacote minimo **nao** divergirem de
fato — isto e, se para toda tarefa de classe `pesquisa` ja entregue, todo arquivo presente em
`outbox/` passar por `validate-outbox`. Entao o achado e de `T-075` e nao do fluxo, e a rota
correta e devolver a tarefa, nao consertar a ferramenta.

Falha tambem se o pacote minimo da secao 4 admitir ser satisfeito **dentro** de `resultado.md`
— codigo e saida embutidos no proprio documento —, porque entao a allowlist esta certa como
escrita e o defeito e o executor ter escolhido arquivos separados.

## Busca de duplicata

Busquei `grep -rl "allowlist" research/oportunidades/`. Encontrei quatro vizinhas, e nenhuma
cobre este caso:

- **`OP-036`** — allowlist colide com o papel porque nenhuma outbox tinha `propostas.md`.
  Mesma familia, e ja **reclassificada**: a allowlist "passou a distinguir o que pode ser
  escrito do que tem de ser entregue, e `propostas.md` entrou como opcional" (historico,
  entrada 3). O conserto cobriu `propostas.md` e parou ali; os artefatos de reproducao
  continuam fora;
- **`OP-070`** — allowlist nao previa o `.log.md` companheiro de `preparar-linhagem.js`. Caso
  de linhagem, ja consertado por `companheirosDeLog`;
- **`OP-179`** — `tarefas.js` le a allowlist em `bundle/outbox/MANIFESTO.md` e resolve a
  entrega em `outbox/`: e sobre **onde** o arquivo e procurado, nao sobre **quais** nomes sao
  admitidos;
- **`OP-248`** — os tres destinos do parecer critico discordam. Mesmo padrao, outro papel e
  outro artefato (o parecer, nao a fonte executavel da entrega).

Vizinha por consequencia, nao por causa: **`OP-174`** (a montagem nao congela `.py`/`.csv` de
outbox concluida) — descreve a outra ponta do mesmo artefato negado.

Nao abro duplicata; registro que o conserto de `OP-036` resolveu `propostas.md` e deixou este
caso de pe.

## Decisão

**Encerrada em 2026-08-26, pela causa-raiz compartilhada com `OP-251` e `OP-344`.** O papel
`agente-cientifico` passou a declarar padrões opcionais tipados para código e tabelas, e a
montagem os deriva da norma. `validateOutboxWrite` aceita, por exemplo,
`codigo/verifica.js` e `tabelas/saida_verificacao.txt`, sem aceitar outra extensão ou uma
subárvore não declarada.

O comando `node --test --test-name-pattern "OP-249 OP-251 OP-344|as saidas opcionais|allowlist
da outbox separa" research/testes/operacao.test.js` passou **3/3**. A regressão também nega
`codigo/hack.exe`, `codigo/sub/hack.js`, extensão de tabela não autorizada e travessia `../`.

## fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/estado.md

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

## fontes-legadas/labs/sato_tate_vertical_cliques/validacoes/auditoria_classificacao_quadratica_c4_gamma.py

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

## fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_orbitas_4_2_polinomiais_restantes_v1.md

# Prova das orbitas (4,2) polinomiais restantes

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para O03 e O09.

## Resumo

Esta nota prova as duas orbitas `(4,2)` polinomiais que restavam apos o bloco
`p-7`:

```txt
O03 rep 219, tamanho 6: 12p - 48
O09 rep 252, tamanho 3: 9p - 27
```

No dominio restrito `D`, os representantes valem:

```txt
S_219 = 2p - 8,
S_252 = 3p - 9.
```

## Definicoes

`D` e o dominio onde todos os nove fatores

```txt
x, x-1, y, y-1, z, z-1, x-y, x-z, y-z
```

sao nao nulos.

## Proposicao 1 - Rep 219

O representante e

```txt
M_219 = chi(x(x-1)(y-1)z(x-y)(x-z)).
```

Fixando `x,y notin {0,1}`, `x != y`, a soma interna em `z` e a mesma do bloco
`p-7`:

```txt
sum_{z notin {0,1,x,y}} chi(z(x-z))
= -1 - chi(x-1) - chi(y(x-y)).
```

Multiplicando pelo peso externo `chi(x(x-1)(y-1)(x-y))`, obtemos tres
componentes:

```txt
C_1 = - sum chi(x(x-1)(y-1)(x-y))                    = -2,
C_2 = - sum chi(x(x-1)(y-1)(x-y)) chi(x-1)            = p-3,
C_3 = - sum chi(x(x-1)(y-1)(x-y)) chi(y(x-y))         = p-3.
```

Logo

```txt
S_219 = -2 + (p-3) + (p-3) = 2p - 8.
```

Como O03 tem tamanho 6:

```txt
O03 = 6(2p-8) = 12p - 48.
```

## Proposicao 2 - Rep 252

O representante e

```txt
M_252 = chi(y(y-1)z(z-1)(x-y)(x-z)).
```

Agora fixamos `y,z notin {0,1}`, `y != z`, e somamos em `x`:

```txt
sum_{x notin {0,1,y,z}} chi((x-y)(x-z))
= -1 - chi(yz) - chi((1-y)(1-z)).
```

Multiplicando pelo peso externo `chi(y(y-1)z(z-1))`, as tres componentes sao:

```txt
D_1 = - sum chi(y(y-1)z(z-1))                         = p-3,
D_2 = - sum chi(y(y-1)z(z-1)) chi(yz)                 = p-3,
D_3 = - sum chi(y(y-1)z(z-1)) chi((1-y)(1-z))         = p-3.
```

Portanto

```txt
S_252 = 3(p-3) = 3p - 9.
```

Como O09 tem tamanho 3:

```txt
O09 = 3(3p-9) = 9p - 27.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_4_2_polinomiais_restantes.py`
- Resultado: `resultados/auditoria_orbitas_4_2_polinomiais_restantes.txt`
- Status: `PASSOU`

A auditoria verifica:

1. a formula interna em `z` para rep `219`;
2. a formula interna em `x` para rep `252`;
3. as componentes `[-2,p-3,p-3]` e `[p-3,p-3,p-3]`;
4. os valores restritos dos reps `219` e `252`;
5. os totais orbitais O03 e O09.

## Red Team

**Risco de artefato:** o mesmo risco dos blocos anteriores: misturar soma
completa com soma restrita. A prova trabalha diretamente em `D`.

**Risco de sinal:** as orbitas por permutacao usam `chi(-1)=1`; o escopo segue
`p == 1 mod 4`.

**Conclusao:** promover O03 e O09 a R3.

## Limitacoes

Restam apenas as duas orbitas `(4,2)` com termo `u`:

```txt
O04 rep 221: -24 - 12u
O08 rep 238: -24 - 12u
```

## Proximo Passo

Provar O04/O08. A expectativa e que uma das componentes bidimensionais deixe de
ser polinomial e exponha o momento `J=2u`.

## fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_orbitas_4_2_u_restantes_v1.md

# Prova das orbitas (4,2) restantes com termo u

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para O04 e O08.

## Resumo

Esta nota fecha as duas ultimas orbitas `(4,2)` de maior risco:

```txt
O04 rep 221, tamanho 6: -24 - 12u
O08 rep 238, tamanho 6: -24 - 12u
```

No dominio restrito `D`, cada representante vale

```txt
-4 - 2u.
```

A decomposicao e paralela aos blocos polinomiais, mas uma das tres componentes
bidimensionais e o momento torcido de Legendre

```txt
sum_v chi(v(v-1)) a_v = -2u.
```

## Definicoes

`D` e o dominio onde todos os nove fatores

```txt
x, x-1, y, y-1, z, z-1, x-y, x-z, y-z
```

sao nao nulos.

O traco de Legendre e

```txt
a_v = - sum_t chi(t(t-1)(t-v)).
```

Usamos os lemas R3 ja provados:

```txt
sum_v chi(v)a_v = -2,
sum_v chi(v(v-1))a_v = -2u.
```

Os termos `v=0,1` anulam nos pesos quando necessario.

## Proposicao 1 - Rep 221

O representante e

```txt
M_221 = chi(x y(y-1) z (x-y)(x-z)).
```

Fixando `x,y notin {0,1}`, `x != y`, a soma interna em `z` e:

```txt
sum_{z notin {0,1,x,y}} chi(z(x-z))
= -1 - chi(x-1) - chi(y(x-y)).
```

Multiplicando pelo peso externo `chi(x y(y-1)(x-y))`, obtemos:

```txt
C_1 = - sum chi(x y(y-1)(x-y))                         = -2,
C_2 = - sum chi(x y(y-1)(x-y)) chi(x-1)                 = -2u,
C_3 = - sum chi(x y(y-1)(x-y)) chi(y(x-y))              = -2.
```

Assim

```txt
S_221 = -2 - 2u - 2 = -4 - 2u.
```

Esboco da componente `C_2`: com `y=xv`, o peso vira exatamente uma
reparametrizacao do momento `sum chi(v(v-1))a_v`, com sinal positivo no
somatorio externo e sinal negativo vindo de `a_v`; portanto `C_2=-2u`.

## Proposicao 2 - Rep 238

O representante e

```txt
M_238 = chi((x-1)y(y-1)(z-1)(x-y)(x-z)).
```

Fixando `x,y` e somando em `z`:

```txt
sum_{z notin {0,1,x,y}} chi((z-1)(x-z))
= -1 - chi(-x) - chi((y-1)(x-y)).
```

Como `p == 1 mod 4`, `chi(-x)=chi(x)`. Multiplicando pelo peso externo
`chi((x-1)y(y-1)(x-y))`, as tres componentes sao novamente:

```txt
-2, -2u, -2.
```

Logo

```txt
S_238 = -4 - 2u.
```

## Orbitas

As orbitas auditadas sao:

```txt
O04 = [221, 245, 343, 373, 407, 413]
O08 = [238, 250, 363, 378, 427, 430]
```

Portanto:

```txt
O04 = 6(-4-2u) = -24 - 12u,
O08 = 6(-4-2u) = -24 - 12u.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_4_2_u_restantes.py`
- Resultado: `resultados/auditoria_orbitas_4_2_u_restantes.txt`
- Status: `PASSOU`

A auditoria verifica:

1. as formulas internas em `z` para todos os pares admissiveis;
2. as componentes `[-2,-2u,-2]` para reps `221` e `238`;
3. os valores restritos dos representantes;
4. os totais orbitais O04 e O08.

## Red Team

**Risco de artefato:** a prova trabalha diretamente no dominio restrito `D`;
nao compara contra soma completa.

**Risco de normalizacao:** o termo `u` usa a convencao do lab
`p=A^2+B^2`, `A` impar, `u=A^2-B^2`, equivalente a `J(p)=2u`.

**Risco de prova incompleta:** a componente `-2u` depende do lema R3
`sum chi(v(v-1))a_v=-2u`; esta nota nao reprova esse lema, apenas o reutiliza.

**Conclusao:** promover O04/O08 a R3.

## Limitacoes

O resultado fecha as 9 orbitas `(4,2)` de maior risco junto com as notas:

```txt
prova_orbitas_4_2_bloco_p7_v1.md
prova_orbitas_4_2_polinomiais_restantes_v1.md
```

Ainda falta consolidar a contabilidade das 52 masks de risco em uma nota unica.

## Proximo Passo

Consolidar as 12 orbitas de maior risco (`(4,2)`, `(5,3)`, `(6,3)`) em uma
prova agregada, substituindo o mapa R1 por um bloco R3 completo.

## research/revisoes/RC-T-077-a-anomalia-a2-le-como-dois-eixos-independentes-o-que-e-um-so.md

---
id: RC-T-077
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-077
severidade: maior
estado: resolvida
ator: agente-3
origem: T-077 (revisao critica, agente-3)
criado_em: 2026-08-20
atualizado_em: 2026-09-07T12:30:28-03:00
---

# RC-T-077 — a anomalia A2 le como dois eixos independentes o que e um so: |Stab| = 48/|O| induz particao identica a de |O| nas 29, e a secao 4 afirma sobre os 118755 o que a propria saida mede sobre 2000 nulos e conta 46, nao 68

## Contrato e execução

Parecer de **mérito** por `agente-3`, papel `revisor-critico`. Não julgo conformidade e não
integro. Postura: refutar.

**Prometido** (`tarefa.md`): que a partição 24/5 das 29 órbitas sobreviventes de T-053 seja
determinada por algum rótulo por órbita disponível na enumeração, e não por tamanho nem por
grau. Critério de morte pré-registrado: falha se, esgotados os rótulos, nenhum particionar
exatamente `{28,221,226,550,563}` contra as outras 24.

**Medido pela entrega:** 104 rótulos varridos, `n_real = 33`, modelo nulo pré-registrado
(M=2000, semente 20260820) **mais** censo exato sobre os 118.755 subconjuntos de tamanho 5.
Veredito de execução declarado: `inconclusivo`, com recusa explícita de `passou` e de
`falhou`, sem promover claim.

**Reproduzi a entrega inteira, de duas formas.**

1. `node outbox/codigo/analise.js` na mesma máquina, `node v26.7.0`, exit 0: a saída é
   **byte a byte idêntica** à congelada em `outbox/tabelas/saida_analise.txt` (`diff` vazio),
   0 linhas `FALHA`. A entrega é reprodutível como afirma.
2. Script próprio, sem reusar `analise.js` (integral na última secção deste parecer): reconstruí as 572
   órbitas a partir de `FACTORS`/`transformFactor` do item (I), recomputei o estabilizador por
   força bruta sobre os 48 elementos de `G`, e escrevi meu próprio censo por união de fibras:

```
orbitas totais: 572   soma tamanhos: 16384
divergencias tamanho vs CSV: 0
|Stab| == 48/|O| em todas: true
E-tamanho:    separa alvo? false   censo= 9
E-stabOrdem:  separa alvo? false   censo= 9
E-ordensStab: separa alvo? true    censo= 13
E-rep:        separa alvo? true    censo= 118755
particao(|O|) === particao(|Stab|): true
fibras |O| tamanhos:          14,5,4,2,1,1,1,1
fibras ordensStab tamanhos:   14,5,4,1,1,1,1,1,1
ordens 28 : 1,2,2,2,2,2,2,2      ordens 566: 1,2,2,2,2,2,4,4
```

Todo número de cabeçalho da entrega bate com medição minha independente. **A lacuna não está
na medição.** Está em quatro frases que a entrega escreve ao lado dos números e que os números
não sustentam — e a mais séria é a leitura da anomalia A2.

## Achados

### 1 — `maior` — a anomalia A2 chama de "eixo independente" o mesmo eixo, reescrito

`outbox/resultado.md`, §6/A2, verbatim: *"A mesma órbita reaparece como obstrução única em um
eixo independente (simetria, não tamanho)."*

Não é eixo independente. Pelo teorema órbita-estabilizador, `|Stab| = |G|/|O| = 48/|O|` para
todo membro de toda órbita — e o próprio `analise.js` confere isso por força bruta na 566 e o
acha correto. `|Stab|` é função **bijetiva** de `|O|`, logo os dois rótulos induzem a **mesma
partição** das 29. Medido por mim, sem reusar o código da entrega:

```
|Stab| == 48/|O| em todas: true
particao(|O|) === particao(|Stab|): true
E-tamanho censo=9    E-stabOrdem censo=9
```

A própria entrega carrega a evidência disso e não a lê: em §5.3 `E-tamanho` e `E-stabOrdem`
estão na mesma linha, com taxa exata idêntica `7,579e-5`.

Consequência: a regra *"`|Stab| >= 6` acerta 28 das 29 e erra a 566"* é a mesma frase que
*"`|O| <= 8` acerta 28 das 29 e erra a 566"* — e esta última é literalmente a anomalia A2 de
T-075, a que originou esta tarefa. A2 não confirma nada por um segundo caminho: reescreve o
primeiro. A 566 é obstrução única em **um** eixo, não em dois.

Não derruba a conclusão `inconclusivo`, que não repousa em A2. Derruba a leitura de A2 — e
derrubava também a proposta 4 do executor, que pedia tarefa nova tendo essa coincidência de
dois eixos como motivo declarado.

**Menor conserto:** trocar "eixo independente (simetria, não tamanho)" por "o mesmo eixo,
reescrito — `|Stab| = 48/|O|` —, e a única novidade é a refinação por multiconjunto de ordens
de elemento"; ajustar §8 item 3 na mesma direção. Uma frase, sem remedir nada.

### 2 — `menor` — §4 afirma sobre o censo o que a saída mede sobre 2.000 nulos, e o número certo está impresso

`outbox/resultado.md`, §4, verbatim: *"**68 dos 104 não separam alvo nenhum** — nem o
verdadeiro, nem qualquer um dos 118.755."*

O 68 vem da linha 232 da saída, que diz outra coisa: *"rotulos que nao separam alvo nenhum
(nem o verdadeiro, nem qualquer nulo): 68"* — "nulo" ali são os **2.000 sorteados**. O número
do censo está impresso 78 linhas abaixo, na linha 310: *"rotulos que nao separam alvo nenhum
dos 118755: **46** de 104"*.

Dos 10 rótulos que §4 nomeia como exemplo dos "68 mudos", **8 separam pelo menos um alvo no
censo**: `E-tamanho` 9, `E-stabOrdem` 9, `E-edegSeq` 4, `E-nA` 3, `E-blocosVertice` 2,
`E-grau` 1, `E-nE` 1, `E-suporte` 1. Só `E-transitivo` e `E-completoNoSuporte` são mudos no
censo.

Não altera a conclusão, e o erro é de leitura da própria fonte, não de medição — mas infla a
seletividade aparente da varredura em 48 % (68 contra 46) num parágrafo que existe justamente
para dizer quão pouco os rótulos discriminam.

**Menor conserto:** trocar 68 por 46 e citar a linha 310; ou manter 68 e escrever "não separam
nenhum dos 2.000 nulos sorteados", citando a linha 232.

### 3 — `menor` — §5.3 atribui à regra pré-registrada uma estatística que ela não define

`outbox/resultado.md`, §5.3, verbatim: *"Pela regra pré-registrada nas `instrucoes.md`, passo
4, escrevo com a palavra que ela exige: o rótulo estrutural achado NÃO é estrutura."*

O passo 4 das `instrucoes.md` compara "a fração de alvos nulos com contagem `>= n_real`", com
`L` sendo o conjunto **fixado antes de olhar**. Sobre esse `L`, a própria entrega mede
`8,421e-6` (censo) e `0,0000` (amostra) — **pequeno**. Pela letra do que foi pré-registrado, a
condição 4 não dispara.

Os 3,87 % vêm de um `L` reduzido **depois** da medição (41 rótulos, os dois injetivos
removidos) com `n_real` recomputado para 1. A redução é metodologicamente melhor que a regra
original — é o conteúdo de `OP-259`, que registrei — e empurra na direção conservadora, o
oposto de conveniência. Mas é decisão do executor, pós-registro, e a entrega a apresenta como
exigência do texto pré-registrado.

Nada disso muda o veredito: o critério de sucesso do próprio executor (§1, três condições) já
barra `passou` de forma independente, pela terceira condição.

**Menor conserto:** uma frase declarando que a redução de `L` é do executor e pós-medição, e
que sobre o `L` literal do pré-registro a condição 4 não dispara — como `OP-259` registra.

### 4 — `menor` — "medição independente" descreve uma reconferência da mesma implementação

`outbox/resultado.md`, §8 item 1: *"`|O|` e grau não separam — confirmado por medição
independente da de T-075."*

O item (I) do bundle é `gate_orbitas_s1_311.js` **verbatim** — o mesmo código que produziu as
tabelas de T-053 e a medição de T-075. Reconstruir as órbitas com ele e concordar com a coluna
`tamanho_orbita` da tabela (A) é autoconsistência de uma implementação, não independência, e
não exclui artefato de implementação comum às duas (pergunta 2 do papel).

O fato afirmado **sobrevive**: reimplementei a enumeração e o estabilizador por conta própria e
obtive os mesmos números (`divergencias tamanho vs CSV: 0`). É a palavra que não cabe.

**Menor conserto:** trocar "medição independente" por "reconferência sobre a mesma
implementação congelada".

## Explicação rival

**Para o único positivo estrutural (`E-ordensStab`), a explicação rival mais barata é de
contagem pura, e a entrega a construiu, mediu e adotou** — por isso não é achado.

Das 29 órbitas, exatamente **6** têm multiconjunto de ordens de estabilizador que ocorre uma só
vez (fibras `14,5,4,1,1,1,1,1,1`: seis singletons). Cinco delas são a família B; a sexta é a
566. Qualquer rótulo fino o bastante para singularizar essas 6 e grosso o bastante para não
quebrar as outras 23 separa a família B, sem que nada aritmético participe. Conferi as fibras
por conta própria e batem. A entrega diz isto em A2 e quantifica em `13/118755`.

**A explicação rival que a entrega NÃO excluiu** é a do achado 1: que `E-ordensStab` seja
apenas `|O|` — o rótulo que T-075 já descartara — refinado um degrau. É exatamente o que é:
`|Stab| = 48/|O|`, e `E-ordensStab` refina `|Stab|` separando a 566 da 28. Lido assim, a
varredura não achou eixo novo; achou o eixo velho com uma casa decimal a mais. Não é
bloqueante porque a conclusão da entrega já é negativa e essa leitura só a torna mais negativa
— mas é a leitura correta, e é a que `T-078` tem de carregar.

Para o estrato 1 a explicação rival é a tautologia, e a entrega a declarou **antes** de medir
(§1.1) e a aplicou contra o próprio resultado (§7): a família B foi *definida* pela forma
fechada de `T_O`, logo `T_O`, `W(p)`, `base_usada` e os coeficientes a separarem é
consequência algébrica, não medição. O `1,095e-4` do estrato 1 não sustenta nada, e a entrega
diz isso com todas as letras.

## O que não caiu

Muita coisa, e vale dizer o que é.

- **Reprodutibilidade exata.** `node outbox/codigo/analise.js` devolve saída byte a byte
  idêntica à congelada, exit 0, 0 linhas `FALHA`. Sem rede, sem arquivo externo, dado de
  entrada embutido verbatim do bundle.
- **Ground truth.** As 8 conferências do bloco 0 (ordem de `G`, 14 fatores, as 7 classes de
  `classify_pair`, 572 órbitas, soma 16384, as 29 e as 36 contra as tabelas congeladas,
  `W(61)` com 2 valores) rodam **antes** de qualquer resultado e abortam com `exit(1)` se
  falharem. Refiz as principais por fora: nenhuma falha.
- **Constância na órbita.** Todo rótulo do estrato 2 é avaliado em todos os membros das 29 e
  tem de sair constante — 31 rótulos, zero variações. Sem esse controle a varredura inteira
  estaria envenenada, e ele foi feito.
- **A identidade do censo está certa.** "Um rótulo separa um alvo de tamanho 5 se e só se o
  alvo é união de fibras inteiras do rótulo" é verdadeiro sob o critério de separação usado.
  Reimplementei o censo com ela: 9, 13 e 118.755 batem.
- **A1 é achado do executor, e é correto.** `representante` é injetivo nas 29 e `E-rep` separa
  118.755 de 118.755, taxa `1,000`; o critério de morte da tarefa não podia disparar.
  Confirmei por medição própria. Registrado como `OP-258`.
- **A leitura de `R-13` (§7) é fiel à fonte.** Conferi `RETRACTIONS.md` linha 21 e
  `REGISTRY.md` linha 232, ambos congelados no bundle: erro semântico, identidade formal em
  `Z[p]`, 5 predições cegas com erro zero. A entrega usa isso **contra** o próprio estrato 1,
  que é o uso correto.
- **Gate de tautologia (§3 do papel): não se aplica e não foi burlado.** Nenhuma fórmula
  fechada nova sobe a R2+ aqui; o que havia de tautológico é o estrato 1, e a entrega o marcou
  como tautológico por conta própria.
- **A recusa de `passou` e de `falhou` é honesta.** Com `n_real = 33` e fração nula
  `8,421e-6` sobre o `L` pré-registrado havia um caminho de leitura que produzia "passou"; o
  executor não o tomou e argumentou contra si. É o oposto do defeito que o modelo nulo existe
  para pegar.
- **Nenhuma afirmação de ausência sobre fonte externa não lida (pergunta 9).** A entrega
  atribui o portão de precedência à montagem e escreve que ausência de precedente não é
  originalidade. As fontes que cita estão todas no bundle; conferi.
- **Nenhum claim promovido, nada escrito em `obsidian/` ou `legacy/`.** As únicas escritas são
  as quatro da `outbox/`, e as duas extras estavam autorizadas pelo `outbox_opcional` do
  manifesto.

## Menor conserto

Este parecer é `maior`, não `bloqueante`: a conclusão `inconclusivo` se sustenta e a medição
está certa. O que não cabe no rigor declarado são quatro frases, e as quatro se consertam sem
remedir nada:

1. §6/A2 e §8 item 3: "eixo independente (simetria, não tamanho)" → "o mesmo eixo, reescrito
   (`|Stab| = 48/|O|`); a novidade é só a refinação por ordens de elemento";
2. §4: "68 ... nem qualquer um dos 118.755" → "46 no censo (saída, linha 310)", ou manter 68 e
   dizer "dos 2.000 nulos sorteados (linha 232)";
3. §5.3: declarar que a redução de `L` é do executor e pós-medição, e que sobre o `L` literal
   do pré-registro a condição 4 não dispara;
4. §8 item 1: "medição independente" → "reconferência sobre a mesma implementação congelada".

Feitas as quatro, não me resta achado contra esta entrega.

## Oportunidades

Registradas nesta rodada, com corpo preenchido e histórico no mesmo ato. A fila de triagem
(`research/projecoes/fila-oportunidades.md`) foi regenerada com `oportunidades.js fila`, e as
cinco aparecem nela:

- `OP-258` — o critério de morte de T-077 é insatisfazível por construção (`representante` é
  injetivo; `E-rep` separa 118.755 de 118.755). Proposta 1 do executor, aceita.
  `papel_alvo: planejador`. Mesma classe de `OP-132`, `OP-254` e `OP-255`;
- `OP-259` — a condição 4 do modelo nulo agrega sobre `L` inteiro e um único rótulo injetivo
  crava a contagem de todo alvo. Proposta 2 do executor, aceita.
  `papel_alvo: montador-contexto`. É a base documental do achado 3;
- `OP-260` — 31 dos 104 rótulos são constantes nas 29: sete tabelas congeladas entregam quatro
  colunas informativas. Proposta 5 do executor, aceita. `papel_alvo: montador-contexto`;
- `OP-261` — `propor.js confirmar` resolve o root das tarefas contra o `cwd` e não contra o
  `--task-dir` recebido: rodado de dentro de `T-077/`, criou a tarefa em
  `T-077/research/tarefas/T-001/` com o contador de ID recomeçando em `T-001`, ID que já
  pertence a uma tarefa de 2026-08-11. Medido por mim nesta rodada; a árvore intrusa foi
  removida, a decisão refeita da raiz com `--root research/tarefas` (que produziu `T-078`) e a
  nota ficou em `T-077/outbox/propostas.md`. `papel_alvo: revisor-critico`.

- `OP-262` — `projetar.js` lê `obsidian/brain/REGISTRY.md` e o diretório `obsidian/` não existe
  mais (o legado está em `legacy/brain/`): a regeneração aborta com `ENOENT` antes de escrever,
  e `graph.json`, `index.md` e `index.html` estão congelados em 2026-08-15, `fronteiras.md` e
  `objetivos.md` em 2026-08-12. `preflight` passa, porque valida documentos e não a atualidade
  das projeções. Achado meu, fora do alvo desta tarefa, medido ao tentar levar as quatro
  oportunidades acima à fila de triagem. `papel_alvo: diretor`. Não é `OP-134`: ali falta um
  passo, aqui a regeneração é impossível.

Reencontrados, sem registrar duplicata:

- `OP-150` (aberta) — `propor.js confirmar` grava "recusada" para proposta do tipo
  `oportunidade` **mesmo quando aceita** pelo revisor. Aconteceu de novo: aceitei 1, 2 e 5 e o
  registro permanente diz "recusada" nas três, com o encaminhamento ao lado. As três estão
  criadas;
- `OP-108` / `OP-139` (abertas) — `revisao-critica.js criar` ignorou o `--ator agente-3` que
  passei e gravou `origem: revisao critica avulsa` sem campo `ator`. Corrigi o front matter à
  mão para `ator: agente-3` e `origem: T-077 (revisao critica, agente-3)`, como o precedente
  `RC-T-076`. Medição nova para as duas, não oportunidade nova;
- `OP-248` (aberta) — o papel manda escrever o parecer na `outbox/` da tarefa,
  `revisao-critica.js` grava em `research/revisoes/` e a allowlist da outbox recusa o arquivo.
  Segui a ferramenta, como toda a série `RC-*` anterior.

**Decisão sobre as propostas do executor** (§12 do papel): aceitas 1, 2, 3 e 5; recusada a 4.
A 3 virou `T-078`. A 4 — *"a órbita 566 é a única obstrução a `|Stab|` separar as famílias"* —
foi recusada por duas razões: (a) o motivo declarado é a coincidência "em dois eixos
independentes, tamanho e simetria", que o achado 1 mede como um eixo só; (b) o objeto já cabe
dentro do critério de morte da proposta 3, aceita — qualquer rótulo que separe dá veredito
sobre a 566 como subproduto, e se nenhum separar, a proposta 4 morre junto. Duas negativas.

## Anexo — o script de verificação do revisor, integral

Embutido aqui porque a `outbox/` de T-077 não me aceita arquivo (`OP-248`/`OP-249`, abertas) e
número sem fonte vira suspeito. Roda sozinho, sem argumento, sem rede e sem ler arquivo: as
definições vêm do item (I) do bundle e as duas colunas de referência da tabela (A) estão
embutidas.

```js
// verificacao independente do critico (agente-3) — nao reusa analise.js
const N=14, NMASK=1<<N;
const FACTORS=[];
for(let i=0;i<4;i++){FACTORS.push(["A",i,0]);FACTORS.push(["A",i,1]);}
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)FACTORS.push(["E",i,j]);
const KEY=f=>f.join("|"); const INDEX=new Map(FACTORS.map((f,i)=>[KEY(f),i]));
function tf(f,perm,swap){const[k,a,b]=f;if(k==="A"){let s=b;if(swap)s=1-s;return["A",perm[a],s];}
 const i=perm[a],j=perm[b];return["E",Math.min(i,j),Math.max(i,j)];}
function perms(a){if(a.length<=1)return[a];const r=[];for(let i=0;i<a.length;i++){const rest=[...a.slice(0,i),...a.slice(i+1)];for(const q of perms(rest))r.push([a[i],...q]);}return r;}
const G=[];
for(const p of perms([0,1,2,3]))for(const sw of [false,true])G.push(FACTORS.map(f=>INDEX.get(KEY(tf(f,p,sw)))));
if(G.length!==48) throw new Error("G nao tem 48");
const permMask=(g,m)=>{let r=0;for(let i=0;i<N;i++)if(m&(1<<i))r|=(1<<g[i]);return r;};
const pc=x=>{let c=0;while(x){x&=x-1;c++}return c};
// orbitas
const orbId=new Int32Array(NMASK).fill(-1); const orbs=[];
for(let m=0;m<NMASK;m++){if(orbId[m]!==-1)continue;const id=orbs.length;const mem=new Set();
 for(const g of G)mem.add(permMask(g,m));for(const s of mem)orbId[s]=id;
 orbs.push({id,rep:m,grau:pc(m),membros:[...mem].sort((a,b)=>a-b)});}
console.log("orbitas totais:",orbs.length,"soma tamanhos:",orbs.reduce((s,o)=>s+o.membros.length,0));
// ordem de um elemento de G (permutacao de 14 indices)
function ordem(g){let cur=g.map((_,i)=>i);let k=0;
 while(true){cur=cur.map((_,i)=>g[cur[i]]);k++;if(cur.every((v,i)=>v===i))return k;}}
const ORD=G.map(ordem);
const CINCO=[28,221,226,550,563];
const AS29=[28,37,38,41,45,88,98,100,217,220,221,222,223,225,226,231,253,306,346,380,411,431,499,503,512,550,553,563,566];
// tabela A: orbita->representante
const REP={28:271,37:283,38:287,41:307,45:319,88:781,98:797,100:799,217:2821,220:2831,221:2837,222:2838,223:2839,225:2847,226:2879,231:2885,253:3023,306:3349,346:3439,380:3860,411:3925,431:3965,499:7952,503:7957,512:7989,550:16128,553:16133,563:16213,566:16218};
const TAM={28:6,37:48,38:24,41:24,45:12,88:48,98:48,100:48,217:24,220:12,221:8,222:24,223:24,225:24,226:4,231:24,253:12,306:48,346:24,380:24,411:24,431:24,499:24,503:24,512:24,550:1,553:12,563:2,566:6};
const rows=AS29.map(id=>{
  const o=orbs[orbId[REP[id]]];
  const stab=[]; for(let gi=0;gi<48;gi++) if(permMask(G[gi],o.rep)===o.rep) stab.push(gi);
  const ordens=stab.map(gi=>ORD[gi]).sort((a,b)=>a-b).join(",");
  return {id, tam:o.membros.length, tamCSV:TAM[id], stab:stab.length, ordens};
});
let bad=rows.filter(r=>r.tam!==r.tamCSV);
console.log("divergencias tamanho vs CSV:",bad.length);
console.log("|Stab| == 48/|O| em todas:",rows.every(r=>r.stab===48/r.tam));
// funcao separa
const idx=new Map(AS29.map((v,i)=>[v,i]));
function fibras(vals){const m=new Map();vals.forEach((v,i)=>{if(!m.has(v))m.set(v,[]);m.get(v).push(i)});return [...m.values()];}
function separa(vals,alvoIdx){const S=new Set(alvoIdx);const va=new Set(),vb=new Set();
 vals.forEach((v,i)=>{(S.has(i)?va:vb).add(v)});for(const v of va)if(vb.has(v))return false;return true;}
// censo exato: quantos dos C(29,5) o rotulo separa = subconjuntos de fibras com soma 5
function censo(vals){const f=fibras(vals).map(a=>a.length);
 let cnt=0; const n=f.length;
 (function rec(i,s){if(s===5){cnt++;return}if(i>=n||s>5)return;rec(i+1,s+f[i]);rec(i+1,s);})(0,0);
 return cnt;}
const alvo=CINCO.map(v=>idx.get(v));
const vTam=rows.map(r=>r.tam), vStab=rows.map(r=>r.stab), vOrd=rows.map(r=>r.ordens), vRep=AS29.map(v=>REP[v]);
console.log("E-tamanho: separa alvo?",separa(vTam,alvo),"censo=",censo(vTam));
console.log("E-stabOrdem: separa alvo?",separa(vStab,alvo),"censo=",censo(vStab));
console.log("E-ordensStab: separa alvo?",separa(vOrd,alvo),"censo=",censo(vOrd));
console.log("E-rep: separa alvo?",separa(vRep,alvo),"censo=",censo(vRep));
// as duas particoes |O| e |Stab| sao a mesma?
const pTam=JSON.stringify(fibras(vTam).map(a=>a.join(",")).sort());
const pStab=JSON.stringify(fibras(vStab).map(a=>a.join(",")).sort());
console.log("particao(|O|) === particao(|Stab|):",pTam===pStab);
console.log("fibras |O| tamanhos:",fibras(vTam).map(a=>a.length).sort((a,b)=>b-a).join(","));
console.log("fibras ordensStab tamanhos:",fibras(vOrd).map(a=>a.length).sort((a,b)=>b-a).join(","));
console.log("ordens 28 :",rows.find(r=>r.id===28).ordens);
console.log("ordens 566:",rows.find(r=>r.id===566).ordens);
console.log("|Stab| das 5:",CINCO.map(v=>rows.find(r=>r.id===v).stab).join(","));
console.log("|Stab| das 24:",AS29.filter(v=>!CINCO.includes(v)).map(v=>rows.find(r=>r.id===v).stab).join(","));
```

## research/oportunidades/OP-734-t-077-evento-000060-declara-sha256-790c23db-para-outbox-resu.md

---
id: OP-734
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-077, evento research/tarefas/T-077/eventos/000060-tarefa-transicao.md (resultado_entregue, 9a passagem, ator agente-2, 2026-09-11T22:39:50.308Z)
papel_alvo: revisor-integrador
criado_em: 2026-09-15
atualizado_em: 2026-09-23
---

# OP-734 — T-077 evento 000060 declara sha256 790c23db para outbox/resultado.md apos a 9a passagem e o arquivo commitado tem sha256 4616be6a, divergencia que nenhuma ferramenta nem parecer confere

## Oportunidade

O `motivo` do evento `research/tarefas/T-077/eventos/000060-tarefa-transicao.md` (transição
`executando -> resultado_entregue`, ator `agente-2`, `ocorrido_em` `2026-09-11T22:39:50.308Z`)
declara: *"MUDARAM nesta passagem: resultado.md, de `6b3117f5756db3ef29513f3970be25631b0aa5c046d495bba52f2d601180ceba`
para `790c23dbaa93b57b0d40851d5201cec4821499063b3c28e268980e3270acff8d` (LF, zero CR, 1466 linhas)"*.
O `sha256` real do `outbox/resultado.md` entregue nessa mesma passagem — tanto no commit git
`6c6e575e` (que contém exatamente os três eventos 000058-000060 e as mudanças de `resultado.md`
e `propostas.md` dessa passagem) quanto no arquivo em disco hoje, idênticos — é
`4616be6acd1795e0429b07824110fc3e7b529997ace709b70baa20274e2d31ae`. O `sha256` "antes" (`6b3117f5…`)
confere exatamente contra o commit anterior (`9c8c86e6`); só o "depois" diverge. O evento é
`estado_documental: final` (imutável) e vive fora de `outbox/`, então a divergência não pode ser
consertada por uma reentrega do executor.

## Por que vale

Quem julga rito (`revisor-integrador`) confere proveniência e hashes como item 1, antes de
qualquer outro, da ordem de verificação do papel — e um evento que afirma um digest que o
arquivo entregue não tem é exatamente o que esse item existe para pegar. Nenhuma das nove
passagens, nove pareceres (`RC-T-077` a `RC-T-077-r9`) ou sete devoluções formais de `T-077`
nomeou esta divergência: `RC-T-077-r9`, que reproduziu a medição inteira do zero após esta
passagem, não cita o `sha256` de `resultado.md` em lugar nenhum. O mecanismo é geral — nenhuma
ferramenta do fluxo confere o digest de arquivo declarado em `motivo` contra o `sha256` real do
arquivo no momento da transição — então qualquer ator pode publicar um digest incorreto (por erro
de cálculo, cópia ou por editar o arquivo depois de calcular o hash) sem que nada acuse. Não achei
evidência de que o conteúdo de `resultado.md` esteja errado — o commit é atômico e único, e
`RC-T-077-r9` já reverificou o conteúdo linha a linha depois desta passagem sem achar
inconsistência — mas a afirmação de digest no ledger está factualmente errada, e isso não se
resolve por si.

## Custo estimado

Baixo para o caso: já está medido acima, e um `revisor-critico` ou `revisor-integrador` só
precisa decidir se recomputa o hash publicamente e registra a correção como conhecida (o evento
não pode ser reescrito, mas uma nota datada em local vivo pode apontar para este achado). Para o
mecanismo, uma conferência automática — recomputar o `sha256` do artefato citado contra o valor
declarado em `motivo` sempre que a transição contiver um digest de arquivo com esse padrão — é da
ordem de dezenas de linhas em `tarefas.js` ou num validador de preflight.

## Critério de morte

Morre se alguém mostrar que `4616be6acd1795e0429b07824110fc3e7b529997ace709b70baa20274e2d31ae`
NÃO é o `sha256` de `research/tarefas/T-077/outbox/resultado.md` no commit `6c6e575e` ou no disco
atual (refazendo `sha256sum` ou `certutil -hashfile ... SHA256` sobre o arquivo, e
`git show 6c6e575e:research/tarefas/T-077/outbox/resultado.md | sha256sum`), ou se alguém mostrar
que `790c23dbaa93b57b0d40851d5201cec4821499063b3c28e268980e3270acff8d` É o `sha256` de alguma
variante legítima e declarada do mesmo conteúdo (testei bytes crus, LF+`\n` final a mais e a
menos, BOM UTF-8 e conversão para CRLF — nenhuma bateu).

## Busca de duplicata

`grep -rln "790c23db" research/` (fora de `.git/`) devolve só o próprio evento `000060`.
`grep -n "790c23db\|4616be6a\|resultado.md@" research/revisoes/RC-T-077-r9*.md` não acha nada —
`RC-T-077-r9` não cita o hash de `resultado.md`. `grep -l` sobre `research/oportunidades/*.md`
pelos dois hashes não acha nenhuma oportunidade existente. `OP-727` (o vizinho mais próximo, sobre
`RC-T-077-r8` narrar um `resolver` que não aconteceu no disco) mede divergência entre narrativa e
estado gravado, mas no parecer, não no evento de transição, e sobre outro par de arquivos.
`OP-640` é vizinha de família (divergência de digest de artefato de `outbox/` numa entrega) mas
**não** é duplicata: ela mede `outbox/propostas.md` sendo reescrito *depois* da entrega por
`propor.js confirmar` — mecanismo legítimo e já explicado, e a própria T-077 tem uma instância
dessa família (o `propostas.md` desta passagem também diverge do publicado em `000060`, de
`e71765e6…`/`d22f80c0…` para `62b32da5…`, pela decisão `encaminhada` da proposta 8 registrada
depois). O que esta oportunidade mede é diferente: `outbox/resultado.md` não tem processo
posterior conhecido que o reescreva, e o digest já nasceu errado na própria declaração do evento
— não há reescrita legítima do fluxo que explique a diferença aqui.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Sem tarefa nova: `T-077` está `bloqueada` por esta OP (último evento de bloqueio, campo `oportunidade`), e o conserto é a reentrega de `T-077` depois do reescopo pelo `diretor` (`FLUXO.md` §3-ter), ou a decisão dele de cancelar ou decompor. Uma tarefa separada duplicaria `T-077`. `aceita` não trava o portão `BLOQUEIO_AINDA_ABERTO`, que só barra `aberta` (comentário de `despertar.js` perto da linha 658). **Não criar tarefa derivada enquanto `T-077` estiver viva.** Quem concluir a reentrega encerra esta OP.

Seis perguntas: (1) vivo pela leitura da OP, cujo autor refez `sha256sum` sobre o disco e sobre `git show 6c6e575e:...`; não reexecutei; (2) morte observável; (3) artefato existe; (4) sem duplicata: outras OPs sobre `T-077` (`OP-653`, `OP-662`, `OP-686`, `OP-708`, `OP-727`) tratam de outros achados; (5) conserto nomeado: nota datada com o hash real, porque o evento não se reescreve; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-727-rc-t-077-r8-declara-que-resolveu-rc-t-077-r2-e-rc-t-077-r5-n.md

---
id: OP-727
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-077, rodada de sub-agente-1-am (revisor-critico, em_revisao), 2026-09-11
papel_alvo: revisor-integrador
criado_em: 2026-09-11
atualizado_em: 2026-09-23
---

# OP-727 — RC-T-077-r8 declara que resolveu RC-T-077-r2 e RC-T-077-r5 na propria rodada, e os dois seguem estado aberta no disco, sem entrada de resolucao no historico .log.md: o revisao-critica.js resolver nao foi executado, e quem ler a lista de pareceres abertos de T-077 pelo corpo de r8 contara dois a menos

## Oportunidade

O corpo de `RC-T-077-r8` (secao "O que segue vivo dos pareceres anteriores") afirma sobre
`RC-T-077-r2` e `RC-T-077-r5`: *"resolvi os dois nesta rodada, com o motivo de cada um no
proprio parecer"*. No disco, em 2026-09-11, os dois seguem `estado: aberta`,
`atualizado_em` igual a `criado_em`, e os historicos `.log.md` de cada um tem so as entradas de
criacao e de preenchimento do corpo — nenhuma de `revisao-critica.js resolver`. A afirmacao de
estado no corpo do parecer e o estado gravado divergem, e nada os compara.

Medido com: `grep -E "^(estado|ator|severidade):" research/revisoes/RC-T-077-*.md` e
`tail -n +15` dos dois `.log.md`.

## Por que vale

Quem julga o rito de `T-077` (agora em `em_conformidade`) decide sobre os pareceres abertos. Se
ler pelo corpo de r8, conta **tres** abertos (r3, r7, r8); pelo disco sao **cinco** (r2, r3, r5,
r7, r8). Dos dois lados o erro custa: fechar pelo corpo tira dois pareceres `maior` da conta sem
ato registrado, e deixar como esta mantem aberto um achado que o ultimo critico diz ter caido.
O mecanismo e geral: um parecer pode narrar um ato de estado que nao aconteceu, e nenhuma
ferramenta cruza a narrativa com o frontmatter.

## Custo estimado

Baixo para o caso: um `revisor-critico` distinto do executor confere os achados de r2 e r5
contra `outbox/resultado.md@sha256 6b3117f5…` e roda `resolver` ou deixa aberto, com motivo. Para
o mecanismo, uma conferencia em `revisao-critica.js conferir` ou no preflight que procure no corpo
de um parecer "resolvi"/"retirei" + id de parecer e compare com o `estado` do alvo seria da ordem
de dezenas de linhas.

## Critério de morte

Morre se `RC-T-077-r2` ou `RC-T-077-r5` tiverem sido resolvidos por outro caminho que grava
estado fora do frontmatter e do `.log.md` (ou seja, se `revisao-critica.js` tiver uma forma de
resolucao que eu nao li), ou se o texto de r8 for lido como intencao e nao como ato — nesse caso
a divergencia e de redacao e o conserto e so a errata no parecer.

## Busca de duplicata

`Grep` em `research/oportunidades/` por `RC-T-077-r8`, `resolvi os dois` e
`parecer (declara|afirma) (ter )?resolvid`: nada. As que tratam de pareceres de `T-077`
(`OP-653`, `OP-686`, `OP-708`) medem o conteudo da entrega, nao o estado dos pareceres.
`OP-586` (parecer nao grava autor) e vizinha na classe, mas trata de outro campo.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Sem tarefa nova. O caso é um ato de `revisor-critico`: conferir `RC-T-077-r2` e `RC-T-077-r5` (ambos `estado: aberta`, `severidade: maior`, por `grep`) contra a entrega viva de `T-077` e rodar `revisao-critica.js resolver` com motivo, ou deixá-los abertos. Isso cabe no próximo julgamento de mérito da reentrega de `T-077` (bloqueada). O mecanismo (conferir corpo contra estado) é da família de `OP-619`, que ficou `aceita` nesta rodada. **Não criar tarefa derivada enquanto `T-077` estiver viva.**

Seis perguntas: (1) vivo pela leitura: `grep -E "^(estado|ator|severidade):"` citado na OP; (2) morte observável; (3) —; (4) sem duplicata; (5) conserto nomeado; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-708-a-varredura-de-completude-de-uma-volta-de-conserto-e-ancorad.md

---
id: OP-708
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: T-077 (revisao critica RC-T-077-r6, sub-agente-1-ah)
papel_alvo: revisor-critico
criado_em: 2026-09-09
atualizado_em: 2026-09-23
---

# OP-708 — a varredura de completude de uma volta de conserto e ancorada na familia de defeito que a devolucao anterior nomeou, nao no documento: em T-077 o titulo da anomalia A3 nega o que o bloco 4 da propria saida congelada mede duas linhas abaixo, e a contradicao sobreviveu a 6 passagens do executor, 5 pareceres e 4 devolucoes formais sem ser nomeada uma vez

## Oportunidade

A varredura que uma volta de conserto usa para provar completude é construída a partir das
**frases do defeito nomeado pela devolução anterior**, e não a partir do documento; logo ela
não pode alcançar defeito de outra família, e defeito de outra família se acumula sem ser
nomeado, por quantas voltas houver.

## Por que vale

**Medido em `T-077`, e é o caso mais varrido do ledger.** Seis passagens do executor, cinco
pareceres de mérito (`RC-T-077`, `-r2`, `-r3`, `-r4`, `-r5`) e quatro devoluções formais
(`000021`, `000027`, `000033`, `000039`), todas da mesma família: *afirmação superada sobre a
condição 2 sobrevivendo em ocorrências que a devolução anterior não enumerou*. A 6ª passagem
chegou a institucionalizar a varredura, publicando o comando dentro do próprio resultado
(`outbox/resultado.md` §0.4): `grep -n -iE "cinco leituras|tr[êe]s leituras|nenhuma (das )?(cinco )?leitura|degenerad"`.

Toda a energia foi para essa família. **Fora dela, uma contradição direta ficou intocada:**
`outbox/resultado.md` linha **744**, o título da anomalia A3, afirma *"nenhum rótulo do estrato
2 separa 5 de 31"*; as linhas **746-749**, corpo da mesma seção, afirmam o oposto — *"os três
separam 5 de 31, não apenas 5 de 24"* —, e o bloco 4 de `outbox/tabelas/saida_analise.txt`
publica `separa_tambem_nas_36=true` para `E-rep`, `E-ordensStab` e `E-perfilLocalCanon`.
Recomputei por disjunção de valores sobre as duas tabelas do bloco 5 (29 + 7), sem usar o
censo do módulo: os três separam nas 36; `E-tamanho` e `E-stabOrdem` não.

**A ausência é medida, não impressão:** `grep -rl "separa 5 de 31\|estrato 2 separa"` sobre
`research/tarefas/T-077/eventos/` e `research/revisoes/` devolve **vazio**, e `grep -c "A3"`
sobre os 43 eventos da tarefa devolve **zero** em todos. Nenhum dos cinco pareceres e nenhuma
das quatro devoluções nomeou a linha 744 uma vez. `RC-T-077-r3` chegou a ler o corpo e escreveu
*"A3 confere"* — leu a seção e não comparou o título com ela.

O que se perde ao não fazer: o custo da volta é pago por família de defeito, não por documento,
e o documento cresce (1.073 linhas hoje) enquanto a fração auditada por volta encolhe.

## Custo estimado

Baixo, e é de leitura. Duas rotas, nenhuma exige medição nova: (a) exigir que a volta de
conserto declare qual varredura cobriu **o documento** — títulos de seção contra a medição da
própria seção, e afirmações de ausência contra a fonte congelada que as decidiria — além da
varredura da família nomeada; (b) na revisão de mérito, tratar título de seção como afirmação
sujeita à pergunta 9 do papel, e não como rótulo.

## Critério de morte

Falha se, aplicada a rota (a) às voltas de conserto já registradas no ledger, o conjunto de
defeitos que ela teria alcançado e que a varredura por família não alcançou for **vazio** —
porque então a âncora na família nomeada não perde nada e o custo extra não se paga. `T-077`
linha 744 é o primeiro elemento conhecido desse conjunto; se ele for o único em toda a
história, a oportunidade é anedota e não defeito.

## Busca de duplicata

Busquei em `oportunidades.js listar --estado aberta` (116 abertas) por `devolu`, `volta`,
`varredura`, `grep`, `passagem`, `loop`, `ciclo`, `reentrega`, `titulo`, `cabecalho`, `secao`.
Quatro candidatas, e nenhuma cobre isto:

- **`OP-616`** — *conserto de UMA FRASE pedido por parecer trava duas voltas: o crítico não
  escreve na outbox e o executor recusa aplicar por ser 'de mérito'*. Mede **quem** aplica o
  conserto; esta mede **o que a volta varre**;
- **`OP-619`** — *parecer 'maior' e 'menor' não tem carregador*. Mede o resíduo que sai da
  tarefa fechada; esta mede o resíduo que nunca chega a ser parecer;
- **`OP-587`** — motivo de transição de entrega aceita placeholder. Outro objeto;
- **`OP-653`**, **`OP-686`** e **`OP-662`** — as três de `T-077`, todas sobre o **instrumento da
  condição 2** e sobre a coordenada de `R-13`. São exatamente a família que a varredura já
  cobre, e é o contraste que esta oportunidade usa, não a duplicata dela.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real e tem critério de morte observável, e não bloqueia tarefa viva. Espera vaga. `T-077` é o caso: 9 pareceres (`ls research/revisoes | grep RC-T-077`), 6 com `estado: aberta` e `severidade: maior` (`grep ^estado:` e `^severidade:`). O custo que esta OP descreve já foi pago várias vezes.

Seis perguntas: (1) vivo; (2) morte observável sobre as voltas no ledger; (3) ledger existe; (4) sem duplicata; (5) rota (a) nomeada; (6) cabe se a tarefa medir antes de propor.

## research/oportunidades/OP-653-a-condicao-4-agrega-a-uniao-sobre-l-e-nao-distingue-especifi.md

---
id: OP-653
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aceita
origem: T-077 (revisao critica, sub-agente-2-k)
papel_alvo: agente-cientifico
criado_em: 2026-09-07
atualizado_em: 2026-09-23
medido_em:
  - research/tarefas/T-077/outbox/codigo/analise.js@8264a0f791d8
  - research/tarefas/T-077/outbox/tabelas/saida_analise.txt@67acced16292
---

# OP-653 — a condicao 4 agrega a UNIAO sobre L e nao distingue especificidade: em T-077 E-nAvsNE sozinho responde por 4157 dos 4592 alvos da uniao (90,5 por cento) sem separar o alvo verdadeiro, e a fracao restrita a rotulos tao especificos quanto o achado e 3,2e-4 e nao 3,87e-2

## Oportunidade

A condição 4 do modelo nulo pré-registrado manda comparar a fração de alvos nulos que receberiam
**algum** separador de `L`. Esse número é a taxa de erro familiar do procedimento, mas **não
distingue especificidade**: um alvo tocado só pelo rótulo mais grosseiro de `L` conta igual a um
alvo tocado por um rótulo cem vezes mais fino. Quando `L` contém um rótulo grosseiro, a união
vira essencialmente o censo dele, e a conclusão que se apoia nela mede um evento maior do que o
observado.

Medido em `T-077`, reexecutando `outbox/codigo/analise.js` e refazendo o censo por força bruta
sobre os `C(29,5) = 118.755` alvos (0 divergências contra `alvosPorRotulo` nos 104 rótulos):

| quantidade | valor |
|---|---|
| união dos 41 rótulos estruturais não vazios (o que §5.3 publica) | **4.592** — `3,867e-2`, "1 em 26" |
| `E-nAvsNE` sozinho | **4.157** — **90,5 %** da união, taxa exata `3,500e-2` |
| `E-nAvsNE` separa o alvo verdadeiro? | **não** |
| união **sem** `E-nAvsNE` | **528** — `4,446e-3` |
| `E-ordensStab`, o achado que a varredura de fato produziu | **13** — taxa exata `1,095e-4` |
| união restrita a rótulos de censo `≤ 13`, isto é ao menos tão específicos quanto o achado | **38** — `3,200e-4`, "1 em 3.125" |

Fator **121** entre o número publicado e o comparável, e o alvo verdadeiro está entre os 38.
Consequência concreta em `T-077`: sob `3,867e-2` a segunda condição do critério de sucesso barra
`E-ordensStab`; sob `3,200e-4` ela não barra. O veredito `inconclusivo` da tarefa **não muda** —
ele tem outras pernas (`L` incompleto, e a explicação de contagem pura da anomalia A2) —, mas a
perna estatística que a entrega escreve não sustenta a frase *"não é estrutura"*.

## Por que vale

É o **terceiro** membro de uma família já nomeada nesta pesquisa, e os três são mecanismos
distintos sobre o mesmo instrumento:

- `OP-259` — rótulo **injetivo** contamina o **nulo**: com `E-rep` e `E-perfilLocalCanon` dentro
  de `L`, a contagem de todo alvo nasce em 2;
- proposta 6 da outbox de `T-077` (ainda sem `- classe:`, por isso não encaminhada) — rótulo
  **circular** infla o **limiar**: `max_exato = 33 = n_real` e só o alvo verdadeiro o alcança,
  logo o teste não pode reprovar;
- **esta** — rótulo **grosseiro** domina a **união**: o teste reprova por causa de um rótulo que
  não participou do achado.

`OP-259` foi consertada removendo os dois rótulos de taxa `1,000`. Isso tratou o caso extremo e
deixou o mediano: `E-nAvsNE`, taxa `3,5e-2`, sobreviveu à limpeza e passou a carregar 90,5 % do
número. Ao não registrar, a próxima varredura montada com o mesmo texto de modelo nulo repete o
padrão, e o defeito é invisível porque o agregado *parece* uma correção de multiplicidade
correta — e é, para outra pergunta.

## Custo estimado

**Baixo, e aritmético.** O dado necessário já está nas saídas congeladas: o censo por rótulo é
impresso. O conserto é publicar, ao lado do agregado, a fração restrita aos rótulos de censo
menor ou igual ao do achado, e dizer qual das duas a conclusão usa. Para `T-077` são duas frases
em `§5.3` e `§8` e nenhuma medição nova. Para o texto de montagem, é uma linha a mais na
condição 4.

## Critério de morte

Falha se, recomputadas as varreduras já entregues que têm o formato "muitos rótulos contra um
alvo fixo, com nulo por embaralhamento do alvo" (`T-077`, e as varreduras de candidato de
`T-050` e `T-053`), a fração restrita a rótulos ao menos tão específicos quanto o achado ficar
dentro de um fator 2 da união sobre `L` inteiro em **todas** elas — porque então a união não é
dominada por rótulo grosseiro na prática, o agregado e o comparável dizem a mesma coisa, e o
defeito é de `T-077` e não do instrumento.

## Busca de duplicata

Buscado em `research/oportunidades/` por `E-nAvsNE`, `condicao 4`, `modelo nulo`, `agrega`,
`uniao` e por origem `T-077`. Encontradas e conferidas uma a uma:

- **`OP-259`** — *a condição 4 agrega sobre `L` inteiro e um único rótulo **injetivo** crava a
  contagem de todo alvo*. **Não é duplicata**: mede rótulo que separa **todos** os 118.755 e
  contamina a **média nula**; aqui o rótulo separa 3,5 % e contamina a **união**, e sobrevive
  exatamente à limpeza que `OP-259` motivou;
- **`OP-258`** — critério de **morte** insatisfazível por `representante` ser injetivo. Outro
  lado do critério, e outro mecanismo;
- **proposta 6 da outbox de `T-077`** — inflação do **limiar** `n_real` por rótulo **circular**.
  Irmã, e distinta: aquela é sobre o limiar não poder ser alcançado, esta sobre a união não
  distinguir especificidade. Registro-a aqui de propósito lado a lado, para que o curador que
  julgar fusão veja as três de uma vez;
- **`OP-235`, `OP-250`, `OP-254`, `OP-255`** — classe "ramo de critério inalcançável por
  construção". Parentes por classe, não por mecanismo.

Não encontrei oportunidade que meça a composição da união por rótulo.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real e tem critério de morte observável, e não bloqueia tarefa viva. Espera vaga.

Seis perguntas: (1) vivo pela leitura: 4157 de 4592 alvos da união vêm de um rótulo; (2) morte observável sobre as três varreduras nomeadas (`T-050`, `T-053`, `T-077`); (3) entregas existem; (4) sem duplicata: `OP-686`, sobre o limiar de "pequena", foi recusada nesta rodada por evidência movida; (5) conserto nomeado (fração restrita por especificidade); (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-662-o-bundle-de-t-077-aponta-a-retratacao-r-13-para-registry-md-.md

---
id: OP-662
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-077 (parecer RC-T-077-r3, 2026-09-07)
papel_alvo: agente-cientifico
criado_em: 2026-09-07
atualizado_em: 2026-09-23
---

# OP-662 — o bundle de T-077 aponta a retratacao R-13 para REGISTRY.md linha 232, que e a linha de R-12: R-13 esta na 233, e os dois caminhos citados usam o prefixo legacy/ que nao existe mais

## Oportunidade

A coordenada `REGISTRY.md linha 232` que o bundle de `T-077` publica para a retratacao `R-13`
aponta para a linha de `R-12`; `R-13` esta na linha **233** do mesmo arquivo congelado. O erro
esta em **dois** artefatos do bundle e foi copiado para a entrega:

- `research/tarefas/T-077/bundle/instrucoes.md` linha 165 (varredura de precedencia):
  *"`orbita`/`orbit` aparece em 3 linhas do REGISTRY (65, 136, 232)"* e *"`R-13` (REGISTRY 232 e
  RETRACTIONS 21)"*;
- `research/tarefas/T-077/bundle/prova-contexto.md`, linha de exclusao de
  `research/evidencias/brain/R-13/retratacao.md`: *"chega por legacy/brain/.research/RETRACTIONS.md
  linha 21 e legacy/brain/REGISTRY.md linha 232"*;
- e daí para `research/tarefas/T-077/outbox/resultado.md` §7, linha 562.

Medido por mim sobre a copia congelada
`research/tarefas/T-077/bundle/arquivos/fontes-legadas/brain/REGISTRY.md` (285 linhas):

```bash
grep -n "rbita" research/tarefas/T-077/bundle/arquivos/fontes-legadas/brain/REGISTRY.md
# 65:  - **Artefatos**: .../P-003_investigacao_ecdlp_orbita/
# 136: | C-087 | ... 34 orbitas em 34 passos ...
# 233: | R-13 | "Formula 'exata' de c5(G)/c7 ..." ...
```

`232` e a linha de `R-12` (*"4a lei de C-044: H·T ~ (ln ln X)³"*), que nao contem `orbita` nem
`orbit` — logo o proprio trio de hits que a varredura reporta (65, 136, 232) esta errado no
terceiro elemento. A copia viva `fontes-legadas/brain/REGISTRY.md` da o mesmo resultado, entao
nao e deriva entre congelado e vivo.

**Segundo defeito no mesmo par de frases:** o prefixo `legacy/` nao existe mais no repositorio.
A fonte congelada e `fontes-legadas/brain/...`, e o proprio `prova-contexto.md` a resolve por
esse caminho na tabela de Fontes incorporadas, enquanto a tabela de Exclusoes logo abaixo a
chama de `legacy/`. O mesmo arquivo usa os dois nomes.

## Por que vale

O conteudo de `R-13` que `T-077` usa esta certo — `RETRACTIONS.md` linha 21 e de fato `R-13` e
sustenta inteira a leitura de §7 (erro semantico, identidade formal em `Z[p]`, cinco predicoes
cegas com erro zero). O que falha e a coordenada, e ela falha no lugar exato onde o projeto
mais depende de coordenada: `R-13` e o precedente que o gate de tautologia cita, e a varredura
de precedencia da montagem e o unico controle de ineditismo que o bundle corre. Uma varredura
que reporta a linha errada como hit reporta tambem, implicitamente, que **conferiu** a linha —
e nao conferiu.

O custo de nao consertar: toda tarefa montada com o mesmo texto de varredura herda a
coordenada errada, e a proxima leitura que abrir `REGISTRY.md:232` encontra `R-12`, uma
retratacao de outro objeto, e ou desconfia do numero certo ou aceita o objeto errado. E o
mesmo mecanismo de `OP-093` (a varredura de `R-13` cobria unicode e ASCII e nao LaTeX) num
degrau anterior: ali faltava grafia, aqui falta conferir o hit que a varredura declara ter.

## Custo estimado

Baixo, e e de texto. Trocar `232` por `233` nos dois artefatos do bundle e no §7 da entrega, e
trocar `legacy/` por `fontes-legadas/` nas duas ocorrencias de `prova-contexto.md` e na de
`instrucoes.md`. Nenhum numero da entrega depende disso e nenhuma medicao precisa ser refeita.

O que a torna mais cara que o conserto pontual: se a linha `232` foi escrita por
`portao-precedencia.js` e nao a mao, o defeito e da ferramenta e cabe conferir se ela reporta
o numero de linha do hit ou o da linha anterior — ai o conserto alcanca todo bundle montado por
ela, nao so o de `T-077`.

## Criterio de morte

Falha se, aberta a copia congelada
`research/tarefas/T-077/bundle/arquivos/fontes-legadas/brain/REGISTRY.md`, a linha 232 contiver
a entrada de `R-13` — porque entao a coordenada do bundle esta certa e quem errou fui eu.
Falha tambem se a varredura que produziu o trio `(65, 136, 232)` tiver sido corrida contra uma
versao do arquivo com numeracao diferente da congelada e isso estiver declarado em algum lugar
do bundle, porque entao e deriva declarada e nao afirmacao errada.

## Busca de duplicata

Buscado em `research/oportunidades/`: `grep -l -i "R-13"` (17 arquivos) e varredura dos titulos
por `REGISTRY`, `retratacao`, `linha ` e `legacy`. Encontrados e descartados como objeto
diferente:

- `OP-093` — a varredura de retratacao cobre o simbolo em unicode e ASCII mas nao em LaTeX.
  Mesma familia (controle de precedencia de `R-13` subconta), mas mede **grafia nao coberta**,
  nao **coordenada errada de hit reportado**;
- `OP-137` — as duas copias do ledger de retratacoes divergem em texto em 8 das 13. Mede
  divergencia entre `REGISTRY` e `RETRACTIONS`, nao a numeracao de linha citada por um bundle;
- `OP-033`, `OP-034`, `OP-053`, `OP-057`, `OP-127`, `OP-136` — defeitos internos do `REGISTRY`
  (subcontagem, incoerencia de linha 101, retratacao afirmada e nao registrada). Nenhum toca a
  citacao que a montagem de `T-077` publica;
- `OP-247` — o portao de precedencia mede simbolo e nao forma. E sobre o **criterio** da
  varredura; este e sobre a **coordenada** que ela reporta.

Nenhuma oportunidade aberta cobre o fato medido aqui.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Sem tarefa nova: o conserto cai dentro da entrega de `T-077`, que está `bloqueada` e viva (`grep estado_operacional`). Vai na reentrega depois do reescopo pelo `diretor`. Uma tarefa separada duplicaria `T-077`. **Não criar tarefa derivada enquanto `T-077` estiver viva.** Quem concluir a reentrega encerra esta OP. O conserto é trocar a coordenada `232` por `233` e o prefixo `legacy/` pela raiz durável, na entrega.

Seis perguntas: (1) vivo pela leitura; (2) morte observável (abrir a cópia congelada, linha 232); (3) artefato existe; (4) sem duplicata; (5) conserto nomeado; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/revisoes/RC-T-077-r2-a-frase-que-sustenta-o-veredito-negativo-repousa-num-agregad.md

---
id: RC-T-077-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-077
ator: sub-agente-2-k
severidade: maior
estado: aberta
origem: T-077 reentrega de 2026-09-07
criado_em: 2026-09-07T09:37:17-03:00
atualizado_em: 2026-09-07T09:37:17-03:00
---

# RC-T-077-r2 — a frase que sustenta o veredito negativo repousa num agregado sobre L dominado por E-nAvsNE (90,5 por cento da uniao), o defeito que a propria entrega diagnostica duas vezes

## Contrato e execução

**O que a entrega promete afirmar.** Que a partição 24/5 das 29 órbitas sobreviventes de T-053
não é determinada por nenhum rótulo por órbita não circular da enumeração; veredito
`inconclusivo`, rigor R2. A afirmação operativa, escrita em §5.3 e repetida em §8, é: *"sobre o
`L` reduzido, o rótulo estrutural achado **NÃO é estrutura** — um em cada 26 subconjuntos de
tamanho 5 sorteados das 29 receberia a mesma sentença"*.

**O que o artefato de fato mede.** Reconferi tudo por fora, e a medição é sólida. Não julgo o
rito (isso é do integrador); julgo se a evidência sustenta a frase.

| o que refiz | como | resultado |
|---|---|---|
| a saída congelada reproduz | `node outbox/codigo/analise.js`, `node v26.7.0`, exit 0 | `sha256` da saída `67acced1…`, **idêntico** ao de `outbox/tabelas/saida_analise.txt`; `diff` vazio; `grep -c FALHA` = 0 |
| o pino de `analise.js` declarado em §0 | `sha256sum outbox/codigo/analise.js` | `8264a0f7…`, **bate** com o digest que a errata publica para 2026-09-07 |
| o censo, sem usar a identidade de fibras | força bruta própria sobre **todos** os `C(29,5) = 118.755` alvos, critério de disjunção reimplementado por mim, para os **104** rótulos | **0 divergências** contra `alvosPorRotulo` da entrega |
| `n_real` | idem, do zero | **33** (estrato 1 = **30**, estrato 2 = **3**), e os três do estrato 2 são `E-rep`, `E-ordensStab`, `E-perfilLocalCanon` |
| os agregados de §5.3 | idem | união estrutural não vazia = **4.592** (`3,867e-2`), estrato 1 = **13** (`1,095e-4`), mudos no censo = **46 de 104**, constantes nas 29 = **31** |
| A2 corrigida | recomputei `|Stab|` e as fibras das 29 | `|Stab| = 48/|O|` nas **29**; `E-tamanho` e `E-stabOrdem` induzem **a mesma** partição; fibras de `E-ordensStab` = `14,5,4,1,1,1,1,1,1`, e os seis singletons são exatamente `{221, 226, 28, 550, 563, 566}` |

**A lacuna.** Nenhum número está errado. O que não se sustenta é a **sentença** pendurada em um
deles. Os `3,867e-2` respondem *"algum rótulo estrutural não vazio separaria este alvo?"*. A
frase que a entrega escreve — *"receberia **a mesma** sentença"* — supõe que esse evento é o
mesmo que o observado, e ele não é: o achado observado é um separador de taxa exata `1,095e-4`,
e **90,5 %** da união vem de um único rótulo 320 vezes mais grosseiro, que sequer separa o alvo
verdadeiro. Medido abaixo.

## Achados

### 1 — `maior` — a união sobre `L` é dominada por `E-nAvsNE`, e a frase "não é estrutura" compara eventos diferentes

**O que medi.** Decompus os `4.592` da união do estrato 2 sem os injetivos (os 41 rótulos de
§5.3), por rótulo, sobre os 118.755 alvos:

| rótulo | alvos que separa | fração da união |
|---|---|---|
| `E-nAvsNE` | **4.157** | **90,5 %** |
| `E-aCanon` | 265 | — |
| `E-suporteVsNE` | 237 | — |
| `E-parLados` | 27 | — |
| **`E-ordensStab`** (o achado) | **13** | — |
| os outros 36 juntos | ≤ 9 cada | — |
| **união** | **4.592** | 100 % |
| união **sem** `E-nAvsNE` | **528** | `4,446e-3` |

`E-nAvsNE` **não separa o alvo verdadeiro** (taxa exata `3,500e-2`, linha 253 da saída
congelada: `E-nAvsNE|2|false|4157|118755|3.500e-2`). Ou seja: a barra contra a qual o achado é medido é erguida quase inteiramente por um
rótulo que não participou do achado.

**A estatística comparável, e ela está a um passo da que a entrega já imprime.** A pergunta que o
achado faz é *"quantos alvos receberiam um separador **tão específico quanto** o encontrado?"*.
Contei, sobre os mesmos 41 rótulos, a união dos alvos separados por algum rótulo de censo `≤ 13`
(a taxa de `E-ordensStab`):

- **38 de 118.755 = `3,200e-4`**, isto é **1 em 3.125** — e o alvo verdadeiro é um dos 38;
- contra os `3,867e-2` = 1 em 26 que a entrega publica. **Fator 121.**

**Por que isto é achado, e não gosto.** Não é que o agregado esteja mal calculado — ele é a taxa
de erro familiar correta para o procedimento *"varra 41 rótulos e declare se algum separar"*. É
que **esta entrega já sabe que agregados sobre `L` desse tipo enganam, e o diz duas vezes**: em
`OP-259` (rótulo injetivo contamina o nulo) e na proposta 6 desta mesma outbox (rótulo circular
infla o limiar), onde escreve, com todas as letras, que *"a medida que discrimina e a taxa EXATA
por rotulo"*. Ao remover os dois rótulos de taxa `1,000`, a entrega tratou o caso extremo da
doença e deixou o caso mediano — `E-nAvsNE`, taxa `3,5e-2` — carregar 90,5 % do número que
sustenta a conclusão. A frase *"não é estrutura"* é uma afirmação **positiva de ausência**, e a
evidência oferecida para ela mede outro evento.

**O que isto invalida.** Em parte, e a parte é nomeável. **O veredito `inconclusivo` não cai** —
ele tem outras pernas, e boas: `L` declaradamente não é completo (§3.1, lacuna (b)), e a
explicação de contagem pura de A2 (5 das 6 órbitas de tipo de estabilizador único são a família
B) já basta para não promover nada. O que cai é a **perna estatística**: sob a estatística
comparável, a segunda condição de §1 **não** barra `E-ordensStab`, e §8 afirma que barra.

**Menor conserto.** Não mexer no veredito e não refazer medição nenhuma — o número já é
computável dos censos publicados. Em §5.3 e §8, trocar a frase por: *"a união sobre os 41
rótulos estruturais é `3,867e-2`, mas `E-nAvsNE` sozinho responde por 4.157 dos 4.592 e não
separa o alvo verdadeiro; restringindo a rótulos ao menos tão específicos quanto o achado
(censo ≤ 13), a fração é `3,2e-4`. Sob a primeira, a condição 2 barra `E-ordensStab`; sob a
segunda, não barra. O `inconclusivo` fica, e passa a repousar em `L` incompleto (§3.1) e na
explicação de contagem de A2, não na estatística."*

### 2 — `menor` — §8 atribui à **primeira** condição uma eliminação que é da **segunda**

§8 escreve: *"A terceira elimina os 30 do estrato 1. **A primeira** elimina `E-rep` e
`E-perfilLocalCanon`, que separam tudo."* A primeira condição de §1 é `n_real ≥ 1`, e os dois
rótulos injetivos **a satisfazem**: eles separam o alvo verdadeiro (medido — estão entre os 3 do
estrato 2 que compõem `n_real`). Quem os elimina é a **segunda** condição, a fração nula, cuja
taxa exata para eles é `1,000`, o máximo possível (§4 e §5.3 da própria entrega dizem isso). A
condição 1 não elimina rótulo nenhum; ela é de existência.

É a **imagem espelhada** do defeito que a própria entrega acabou de corrigir em `RC-T-077`
achado 3, e que ela recusou com razão: lá o parecer atribuía à condição 3 uma eliminação que é
da condição 2; aqui a entrega atribui à condição 1 uma eliminação que é, de novo, da condição 2.
Todas as três eliminações passam pelas condições 2 e 3.

**Não toca o veredito**: os dois rótulos continuam eliminados, só que pela outra condição.

**Menor conserto.** Em §8, trocar *"A primeira elimina"* por *"A segunda também elimina"* e
acrescentar *"cuja taxa exata é `1,000`"*.

### 3 — `menor` — a citação "linha 310, verbatim" aponta para uma linha que diz outra coisa

§4 escreve: *"**46 dos 104** não separam alvo nenhum dos 118.755 (`saida_analise.txt` **linha
310**, verbatim: "rotulos que nao separam alvo nenhum dos 118755: 46 de 104")"*, e §8 item 2
repete a mesma referência.

Conferido na saída congelada: o texto citado está na **linha 309**. A linha 310 é
`alvos distintos separados por ao menos um rotulo: 118755 de 118755` — outra afirmação, também
plausível de ler no mesmo parágrafo. **O número 46 está certo** (refiz por força bruta: 46 de
104). O defeito é da citação, e ele importa porque este parágrafo existe justamente para
consertar um erro de denominador do parecer anterior: uma correção que se apoia numa citação
errada por um convida a próxima leitura a desconfiar do número certo.

Conferi as demais referências de linha e **não achei outra fora do lugar**: 232, 233, 241–243,
246, 268, 269, 270, 313–316, 327–329 e os intervalos 28–132 e 141–179 batem.

**Menor conserto.** Trocar `linha 310` por `linha 309` nos dois lugares.

### 4 — `menor` — a proposta 7 duplica `OP-636`, que já estava aberta, e a nota de escopo confere a oportunidade errada

A proposta 7 registra o preflight vermelho por `research/evidencias/brain/C-020/evidencia.md`
(`confirmado_no_escopo` com `R2`), commit `cbb821fd`, mais os dois avisos de digest fora do
protocolo. Confirmei a medição: rodei `npm run research:preflight` hoje e ela reproduz exata —
1 erro, a mesma linha, e os mesmos dois avisos.

Mas `OP-636` já existia, `aberta`, criada em **2026-09-06**, origem `T-108`, `papel_alvo:
zelador`, e o título dela diz: *"npm run research:preflight falha desde 2026-09-06T11:16Z por
C-020, que nasceu confirmado_no_escopo com rigor R2 (validador exige R3/R4), e o mesmo commit
cbb821fd deixou research/migracao/propriedade.md com digest fora do protocolo de historico"*. É
o mesmo fato, o mesmo commit e até o mesmo aviso colateral.

A proposta traz uma **nota de escopo** que confere duplicata contra `OP-007` e conclui que ela
*"mede outra coisa"* — o que é verdade e é bom trabalho. O defeito é que a varredura parou em
`OP-007` e não alcançou a oportunidade que cobre o caso, criada no dia anterior. Isto é a
pergunta 9 do papel aplicada ao ledger interno: a alegação implícita de que o achado não estava
registrado não foi conferida contra o corpo da fila.

**Não toca o veredito nem número nenhum** — a proposta é sobre o sinal de encerramento, não
sobre a ciência.

**Menor conserto.** Nenhum na entrega: **recusei a proposta 7 por duplicata**, e o motivo fica
aqui e no registro de decisão. Se a redação de §10 for revista, trocar *"Registro em vez de
calar"* por *"já registrado em `OP-636` (2026-09-06, origem `T-108`)"*.

## Explicação rival

**Para o achado 1, construí a rival contra mim mesmo, e ela existe.** A rival mais barata é:
*"os `3,867e-2` estão certos e a frase também, porque o teste pré-registrado é o do
procedimento — varrer `L` e declarar se algum rótulo separar —, e a taxa de erro familiar desse
procedimento é exatamente a união."* Isso é verdadeiro, e por isso o achado é `maior` e não
`bloqueante`: a entrega **aplicou fielmente** a condição 4 ao `L` que declarou. O que não
sobrevive à rival é a **frase**, não o cálculo — *"receberia a mesma sentença"* equivoca entre
"algum separador" e "um separador tão específico quanto o achado", e a entrega tem os dois
números impressos lado a lado sem os comparar. Por isso o conserto é de escopo e redação, e
custa zero medição nova.

**Para o achado do executor (`E-ordensStab` separa), a rival mais barata é de contagem pura, e a
entrega a construiu, mediu e adotou** — refiz e bate: as fibras de `E-ordensStab` são
`14,5,4,1,1,1,1,1,1`, os seis singletons são `{28, 221, 226, 550, 563, 566}`, e qualquer rótulo
fino o bastante para singularizá-los separa a família B sem que nada aritmético participe. Não é
achado meu porque já é dela.

**Para o estrato 1, a rival é a tautologia**, declarada em §1.1 **antes** de medir e aplicada
contra o próprio resultado em §7. Não sobra nada a construir.

**A rival que eu não consegui excluir, e declaro:** se alguém sustentar que a estatística
comparável correta não é a min-p que usei (censo ≤ 13) mas a união inteira, o achado 1 vira
divergência de método e não defeito. Não acho que se sustente — a entrega já argumenta pela taxa
por rótulo em dois lugares —, mas a leitura existe e não a escondo.

## O que não caiu

Quase tudo, e a lista importa porque esta é a segunda volta.

- **Reprodutibilidade exata, incluindo o pino novo.** `node outbox/codigo/analise.js` devolve
  saída byte a byte idêntica à congelada (`sha256` `67acced1…`), exit 0, 0 linhas `FALHA`. O
  digest de `analise.js` que a errata de §0 publica para esta volta (`8264a0f7…`) **bate** com o
  arquivo no disco, e a errata deixa o digest de 20/ago publicado ao lado em vez de reescrevê-lo.
  Declarar os dois pinos era o caminho certo e foi tomado.
- **O censo está certo, e não por concordar consigo mesmo.** Refiz a contagem **sem** a
  identidade de fibras — força bruta sobre os 118.755 alvos, critério de disjunção reimplementado
  — para os 104 rótulos: **zero divergências**. `n_real = 33/30/3`,
  `E-rep = E-perfilLocalCanon = 118.755`, `E-ordensStab = 13`, `E-tamanho = E-stabOrdem = 9`,
  união estrutural `4.592`, estrato 1 `13`, mudos `46`, constantes `31`. Todos batem.
- **A correção de A2 (achado 1 de `RC-T-077`, `maior`) está certa e eu a confirmei por fora.**
  `|Stab| = 48/|O|` vale nas **29**; `E-tamanho` e `E-stabOrdem` induzem **a mesma** partição
  (conferi as fibras, não só o censo); `28` e `566` têm `|Stab| = 8` com `ordensStab`
  `1,2,2,2,2,2,2,2` contra `1,2,2,2,2,2,4,4`; `|Stab|` da família B é `{8, 6, 12, 48, 24}` e a
  única órbita da família A com `|Stab| ≥ 6` é a 566. A entrega recuou de "dois eixos
  independentes" para "um eixo, reescrito", e esse é o recuo correto.
- **A divergência que a entrega declara contra o próprio parecer (§5.3) está certa, e o parecer
  anterior estava errado.** `RC-T-077` achado 3 afirma que a terceira condição de §1 já barra
  `passou` sozinha; a terceira condição é "não ser função de `T_O`", e `E-ordensStab` é do
  estrato 2. Conferi: ele aparece como estrato `2` em todas as linhas da saída. Corrigir o
  defeito que a evidência sustenta e declarar a divergência, em vez de publicar a redação
  sugerida, é exatamente o que o papel manda — e é o oposto de carimbar o revisor.
- **A recusa de `passou` continua honesta, e ficou mais honesta.** A entrega diz, sem que
  ninguém a obrigasse, que sob a letra do pré-registro as três condições de §1 seriam satisfeitas
  e que ela mesma não toma esse caminho. Meu achado 1 **aumenta** o peso desse ponto (a
  estatística comparável também não barra) e a entrega ainda assim não promove nada. Argumentar
  contra o próprio interesse é o comportamento que o modelo nulo existe para premiar.
- **A correção de denominador (68 → 46) está certa no número.** Refiz: 46 de 104 rótulos não
  separam alvo nenhum do censo. Só a citação de linha errou (achado 3).
- **A constância na órbita foi feita e cobre o que precisa cobrir.** O script confere 31 chaves
  em **todos** os membros das 29 órbitas, zero variações. O estrato 2 tem 43 rótulos, e §2
  escreve "todo rótulo do estrato 2 … 31 rótulos", o que soa contraditório — conferi os 12
  descobertos e **não é defeito**: `tam` e `rep` são propriedades da órbita por construção,
  `stabS4Ordem` é determinado por `stabOrdem` e `temTroca` (ambos conferidos), as paridades e os
  pares são funções de chaves conferidas, e `grau` eu testei por fora (`popcount` constante em
  todos os membros das 29: zero variações). Registro a imprecisão de redação sem levantá-la a
  achado.
- **A leitura de `R-13` (§7) é fiel e é usada contra o próprio estrato 1**, que é o uso certo.
- **Gate de tautologia (§3 do papel): não se aplica e não foi burlado.** Nenhuma fórmula fechada
  nova sobe a R2+; o que há de tautológico é o estrato 1, e a entrega o marca sozinha.
- **Pergunta 10 (seleção de fontes).** Li `bundle/prova-contexto.md` inteiro: 11 exclusões e 10
  referências não resolvidas, cada uma com motivo. Para cada exclusão perguntei se a conclusão
  sobreviveria à fonte estar dentro. Sobrevive: os 20 histogramas e as tabelas fora do bloco (M)
  são padrão de sinal, que esta tarefa não reenumera; `propriedade.md` é ledger de migração;
  `RC-T-053-r2` é `menor` e mede obediência da reentrega de T-053, não rótulo por órbita. A
  exclusão que mais me interessava — `verifica.js` de T-075 — está declarada e é justamente a que
  a entrega **usa contra si** em §8 item 1, ao trocar "medição independente" por "reconferência
  sobre a mesma implementação congelada". Nenhuma exclusão mediria a mesma coisa por outro
  caminho.
- **Pergunta 9 (ausência/ineditismo).** A entrega não afirma ausência sobre fonte externa não
  lida; atribui o portão de precedência à montagem e escreve que ausência de precedente não é
  originalidade. O único lugar onde uma alegação implícita de "não registrado" falha é o ledger
  **interno**, e é o achado 4.
- **Nada promovido.** Nenhum claim, nenhuma escrita fora da `outbox/`.

## Oportunidades

- **A classe do defeito da proposta 6 falta, e ela é do proponente.** Selecionei a proposta 6
  (*a condição 4 do modelo nulo não pode reprovar quando `n_real` é inflado por rótulos
  circulares*) — conferi a medição e ela procede: a linha 246 dá `max_exato = 33 = n_real` e o
  único dos 118.755 alvos que alcança o limiar é o verdadeiro (linha 241); e é distinta de
  `OP-259`, que mede contaminação do **nulo** por rótulo injetivo e não inflação do **limiar** por
  rótulo circular. O `propor.js confirmar` a barrou por faltar `- classe:` no bloco. **Não a
  preencho por ele**: `classe_defeito` nomeia a causa, e atribuí-la a posteriori, por quem não
  observou, é o erro que a própria taxonomia declara querer impedir. Acrescentada a linha ao
  bloco pelo autor, ela é encaminhável como está.
- **A proposta 7 fica recusada por duplicata de `OP-636`** (aberta, 2026-09-06, origem `T-108`),
  que registra o mesmo erro de preflight, o mesmo commit `cbb821fd` e o mesmo aviso sobre
  `research/migracao/propriedade.md`. Nada a criar.
- **O achado 1 é de classe própria e alcança `T-078`.** Registrado como **`OP-653`**
  (`defeito`, `conclusao-alem-da-amostra`, `papel_alvo: agente-cientifico`). É o **terceiro**
  membro da família "agregado sobre `L` engana", e os três são
  distintos: `OP-259` mede contaminação do **nulo** por rótulo que separa tudo; a proposta 6 mede
  inflação do **limiar** por rótulo circular; este mede que a **união** não distingue
  especificidade e fica refém do rótulo mais grosseiro de `L`. O conserto é o mesmo para os três
  e é barato: publicar, ao lado do agregado, a fração restrita a rótulos ao menos tão específicos
  quanto o achado. `T-078` já pede taxa exata **por rótulo** no critério de morte, e por isso
  nasce imune a este — vale conferir que a formulação se mantenha.
- **`npm run research:preflight` fecha vermelho por causa alheia a esta tarefa**, e continua
  assim: 1 erro (`C-020`) e 2 avisos (`propriedade.md`, `RC-T-159-r3`). Já coberto por `OP-636`;
  não conserto o que não é meu nesta rodada.

## Anexo — como refazer o que medi

Tudo abaixo roda contra o artefato congelado, sem rede, e não escreve nada.

```bash
cd research/tarefas/T-077
sha256sum outbox/codigo/analise.js          # 8264a0f791d861365a8e5b6f25d6274e3046a67ad3c20598991e7c393ba33b22
node outbox/codigo/analise.js | sha256sum   # 67acced16292a54c70f5d22b85ae33c1c7e94ed55dc88c106589d2834664f9af
diff outbox/tabelas/saida_analise.txt <(node outbox/codigo/analise.js)   # vazio
sed -n '253p;268p;309p;310p' outbox/tabelas/saida_analise.txt            # achados 1 e 3
```

Censo por força bruta e a estatística comparável do achado 1. `analise.js` exporta `L`, `IDS29`
e `FAMILIA_B` desde a interface exigida por `OP-482`, então nada precisa ser recopiado:

```js
const M = require("./outbox/codigo/analise.js");
const { IDS29, FAMILIA_B, L } = M;
const val = new Map();
for (const l of L) val.set(l.id, IDS29.map((o) => JSON.stringify(l.fn(o))));
const alvos = []; // todos os C(29,5) = 118755
for (let a=0;a<29;a++) for (let b=a+1;b<29;b++) for (let c=b+1;c<29;c++)
  for (let d=c+1;d<29;d++) for (let e=d+1;e<29;e++) alvos.push([a,b,c,d,e]);
const separa = (v, S) => {
  const dentro = new Set(S.map((i) => v[i]));
  for (let i = 0; i < 29; i++) if (!S.includes(i) && dentro.has(v[i])) return false;
  return true;
};
// censo por rotulo, comparado com M.alvosPorRotulo  -> 0 divergencias nos 104
// uniao dos 41 estruturais nao vazios                -> 4592  (3.867e-2)
// E-nAvsNE sozinho                                   -> 4157  (90,5 % da uniao)
// uniao sem E-nAvsNE                                 ->  528  (4.446e-3)
// uniao restrita a censo <= 13 (tao especifico
//   quanto E-ordensStab), o alvo verdadeiro incluso  ->   38  (3.200e-4, 1 em 3125)
```

## research/revisoes/RC-T-077-r3-a-secao-8-ainda-afirma-que-a-condicao-2-barra-e-ordensstab-e.md

---
id: RC-T-077-r3
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-077
ator: sub-agente-3-m
severidade: maior
estado: aberta
origem: T-077 reentrega de 2026-09-07 apos a devolucao formal 000021
criado_em: 2026-09-07T18:01:14-03:00
atualizado_em: 2026-09-07T18:01:14-03:00
---

# RC-T-077-r3 — a secao 8 ainda afirma que a condicao 2 barra E-ordensStab e reancora o inconclusivo na perna estatistica que a propria secao acaba de retirar

## Contrato e execução

**O que a entrega promete afirmar.** Que a partição 24/5 das 29 órbitas sobreviventes de T-053
não é determinada por nenhum rótulo por órbita não circular disponível na enumeração; veredito
`inconclusivo`, rigor R2, nada promovido. Esta é a **terceira** passagem: a de 2026-09-07 que
consertou os três defeitos formais nomeados na devolução `000021`.

**O que julgo.** O mérito **desta** entrega — a que está no disco agora. Não julgo o rito (é do
integrador) e não rejulgo o que `RC-T-077` (resolvida) e `RC-T-077-r2` (`maior`, aberta) já
julgaram, exceto onde esta volta mexeu no texto deles.

**O que refiz, por fora, antes de escrever qualquer coisa.** Reimplementei o que dava para
reimplementar; onde usei o módulo da entrega, usei só a **definição** dos rótulos, nunca a
medição dela.

| o que refiz | como | resultado |
|---|---|---|
| a saída congelada reproduz | `node outbox/codigo/analise.js`, `node v26.7.0` | exit 0, `diff` vazio contra `outbox/tabelas/saida_analise.txt`, `grep -c FALHA` = **0** |
| os dois pinos da errata de §0 | `sha256sum` | script `8264a0f791d8…`, saída `67acced16292…` — **batem** com os publicados |
| a ação de `G = S4 × C2` | **reimplementei o grupo do zero**: gerei as 24 permutações de `S4`, o produto por `C2`, a imagem dos 14 fatores, a órbita e o estabilizador de cada representante por força bruta sobre os 48 elementos, e a ordem de cada elemento do estabilizador | `\|G\| = 48`; `\|O\|`, `\|Stab\|` e o multiconjunto de ordens batem nas **29**, **zero divergências**; `\|O\|·\|Stab\| = 48` em todas |
| o censo, sem a identidade de fibras | força bruta própria sobre **todos** os `C(29,5) = 118.755` alvos, critério de disjunção reimplementado, para os **104** rótulos | **0 divergências** contra `alvosPorRotulo` |
| `n_real` e os agregados | idem, do zero | `33` (`30` + `3`); estrato 2 = `E-rep`, `E-ordensStab`, `E-perfilLocalCanon`; mudos no censo **46 de 104**; constantes nas 29 **31**; união estrutural **4.592** (`3,867e-2`); estrato 1 **13** (`1,095e-4`); `max_exato = 33`, **1** alvo o alcança, média `2,04146` |
| os quatro valores novos de §5.3 | rodei o bloco publicado **verbatim** por `node -e` da pasta da tarefa, e depois refiz os quatro por conta própria | reproduz as quatro linhas exatas: `4592 / 3.867e-2 / true`, `4157 / 3.500e-2 / false`, `528 / 4.446e-3 / true`, `38 / 3.200e-4 / true`; os 21 rótulos de censo `≤ 13` conferem |
| os dados embutidos contra a **fonte viva** de T-053 | comparei `TAB_A`, `TAB_B` e `TAB_C` coluna a coluna contra `gate_orbitas_s1_311.csv`, `modelo_p_u2.csv` e `anomalia_36_sobreviventes.csv` vivos | 29 + 29 + 36 linhas, **0 divergências** — a afirmação de §0 se sustenta |
| os três consertos da devolução `000021` | li o texto e conferi cada um na saída bruta | os três **entraram** (detalhe em *O que não caiu*) |

**A lacuna.** Nenhum número está errado — de novo, e agora medido por um terceiro caminho. O
que não se sustenta é a **arquitetura de §8** depois do conserto do defeito 3: a seção retirou o
apoio da frase que sustenta *"não é `passou`"* e não retirou a frase, e depois reancorou o
veredito exatamente no apoio retirado.

## Achados

### 1 — `maior` — §8 mantém "a segunda condição o barra também" e fecha reancorando o veredito no número que a mesma seção acaba de declarar não comparável

**O que a entrega escreve, nesta ordem, dentro de §8:**

- linha **598**: *"Resta `E-ordensStab`, e a segunda condição o barra também: **3,87 %** dos
  alvos sorteados também receberiam um separador estrutural, e a regra pré-registrada do bundle
  manda escrever, com essa palavra, que **não é estrutura**."*
- linha **602** e seguintes: *"Esse `3,87 %`, porém, **não é a estatística comparável ao
  achado**… restrita a rótulos tão específicos quanto o observado… a fração é `3,200e-4`,
  `120,8` vezes mais rara… **o que cai é a perna estatística desta frase**, não a conclusão."*
- linha **620**: *"`inconclusivo` fica, e fica **declaradamente apoiado numa decisão minha,
  pós-medição**, e não na letra da regra."*

**O que medi, e é o que fecha o laço.** A "decisão pós-medição" da linha 620 é, dita na própria
§8 três parágrafos acima, a redução de `L` de 104 para 41 — e o produto dela é exatamente o
`3,867e-2` da linha 598, o número que a linha 602 declara não comparável. Refiz os três valores
que amarram isso:

| leitura de `L` | fração | condição 2 ("fração nula pequena") |
|---|---|---|
| `L` literal do pré-registro, 104 rótulos, `n_real = 33` (saída linha 246) | `8,421e-6` | **satisfeita** — e §8 linha 616 diz isso com todas as letras |
| `L` reduzido a 41, `n_real = 1` (saída linhas 313-316) | `3,867e-2` | não satisfeita — é o que a linha 598 usa |
| restrita a censo `≤ 13`, a estatística que a própria entrega chama de comparável (§5.3, linha 406) | `3,200e-4` | **satisfeita** |

Das três leituras que a entrega publica, **duas satisfazem a condição 2** e a única que não
satisfaz é aquela cujo apoio a linha 602 retira. Logo a afirmação da linha 598 — *"a segunda
condição o barra também"* — fica sem estatística que a sustente **dentro da própria entrega**,
e a linha 620 devolve o veredito para o apoio já retirado.

**Por que isto é achado, e não implicância de redação.** §8 é a seção que responde *"por que não
é `passou`"*. A cadeia dela tem três elos: a terceira condição elimina os 30 circulares; a
segunda elimina os 2 injetivos (esse elo é o conserto do defeito 1, e está certo — refiz: `E-rep`
e `E-perfilLocalCanon` têm taxa exata `1,000`); e a segunda "barra também" `E-ordensStab`. O
terceiro elo é o único que trata do achado que a tarefa foi buscar, e é o que caiu. A entrega
**tem** as pernas que sobram, todas medidas por ela e conferidas por mim — `L` declaradamente
incompleto (§3.1, lacuna (b)); a explicação de contagem pura de A2 (5 das 6 órbitas de tipo de
estabilizador único entre as 29 são a família B, e a sexta é a 566 — refiz as fibras:
`14,5,4,1,1,1,1,1,1`, singletons `{28, 221, 226, 550, 563, 566}`); e o argumento de que o teste
literal **não pode reprovar** (`max_exato = 33 = n_real`, um único alvo o alcança), que torna
aprovar nele não-evidência. **Nenhuma das três é a que §8 nomeia no fecho.**

**O que isto invalida.** Em parte, e a parte é nomeável. **O veredito `inconclusivo` não cai** —
ele é sustentado pelas três pernas acima, e o argumento do teste que não pode reprovar é
suficiente sozinho para recusar `passou` sem afirmar que a condição 2 barra coisa alguma. Cai o
**escopo declarado de §8**: como está escrita, ela afirma mais do que mede sobre o único rótulo
estrutural não vazio da varredura, e atribui o veredito a um apoio que ela mesma retirou. É
defeito de escopo, não de número — por isso `maior` e não `bloqueante`.

**Relação com `RC-T-077-r2` (aberta, `maior`).** O achado 1 daquele parecer pediu duas coisas:
publicar a decomposição por especificidade, e trocar a frase. **A primeira metade entrou** — a
tabela de §5.3 linhas 403-406 e o bloco regenerável estão lá, e eu os reproduzi. **A segunda não
entrou**, e o que este achado mede é o resíduo dela mais o efeito novo que o conserto parcial
produziu na linha 620, que não existia antes. Por isso `RC-T-077-r2` **não** deve ser resolvida
por esta entrega: o achado dela não caiu inteiro.

**Menor conserto.** Nenhuma medição nova, e não escrevo a redação substituta — a tese é do
executor. O mínimo é: (a) na linha 598, ou retirar a afirmação de que a condição 2 barra
`E-ordensStab`, ou nomear ao lado dela **qual** das três leituras a sustenta, já que duas não
sustentam; (b) na linha 620, nomear como apoio do `inconclusivo` uma das pernas que a própria
entrega mede e que sobrevivem, em vez da redução de `L` cujo produto a linha 602 retira.

### 2 — `menor` — §7 cita `REGISTRY.md` linha 232 para `R-13`, e a linha 232 é `R-12`

§7 (*"`R-13` — a linha lida antes de concluir"*), linha **562**: *"`legacy/brain/.research/RETRACTIONS.md`
linha 21 e `legacy/brain/REGISTRY.md` linha 232, ambos congelados no bundle: `R-13` foi retratada
por erro semântico"*.

**Conferido por mim na cópia congelada**
(`bundle/arquivos/fontes-legadas/brain/REGISTRY.md`, 285 linhas):

```bash
grep -n "rbita" bundle/arquivos/fontes-legadas/brain/REGISTRY.md
# 65, 136, 233   <- e nao 232
awk 'NR==232' ...   # | R-12 | "4a lei de C-044: H*T ~ (ln ln X)^3" (parcial) | 16/jul | ...
awk 'NR==233' ...   # | R-13 | "Formula 'exata' de c5(G)/c7 ..." | Erro **semantico** ...
```

A linha 232 é `R-12`, retratação de outro objeto. `R-13` está na **233**. A cópia viva
`fontes-legadas/brain/REGISTRY.md` dá o mesmo, então não é deriva entre congelado e vivo.

**Dois agravantes e uma atenuante.** Agravante (i): o prefixo `legacy/` **não existe mais** — a
fonte é `fontes-legadas/`, e o próprio `prova-contexto.md` a resolve por esse caminho na tabela
de Fontes incorporadas enquanto a chama de `legacy/` na de Exclusões. Agravante (ii): esta é
**exatamente** a classe do defeito 3 da devolução `000021` (`linha 310` → `309`), consertado
nesta mesma volta em dois lugares; a checagem estava saliente e não foi estendida à outra
citação de linha do documento. Atenuante: o erro vem do **bundle** — `instrucoes.md` linha 165
reporta o trio de hits `(65, 136, 232)` e `prova-contexto.md` repete `232` na exclusão de
`research/evidencias/brain/R-13/retratacao.md`. O executor copiou fonte congelada.

**O que isto invalida: nada da ciência.** `RETRACTIONS.md` linha 21 **é** `R-13` e sustenta
inteira a leitura de §7 — refiz: erro semântico, identidade formal em `Z[p]`, cinco predições
cegas com erro zero. A conclusão de §7 (não tratar a fração pequena do estrato 1 como
evidência) sobrevive intacta e é o uso certo do precedente.

**Menor conserto.** `232` → `233`, e `legacy/` → `fontes-legadas/`, na linha 562. O lado do
bundle vai para a fila como `OP-662`.

### 3 — `menor` — o corte `censo ≤ 13` é a **segunda** redução pós-medição de `L` do documento, e só a primeira é declarada como tal

§5.3 linha 406 publica a linha *"os 21 com censo `≤ 13` (a taxa exata do próprio
`E-ordensStab`) | 38 | `3,200e-4` | sim"*, e a linha **448** conclui: *"um em cada 3.125 …
receberia um separador tão específico quanto `E-ordensStab`, **e é este o número comparável**"*.

**O que medi.** O corte é definido pelo censo do rótulo vencedor (13, que é o censo de
`E-ordensStab` — refiz), portanto é escolhido **depois** da medição; e ele move o número de
`3,867e-2` para `3,200e-4`, isto é, `120,8` vezes na direção **favorável** ao achado. A primeira
redução pós-medição do documento (104 → 41) é declarada como tal três vezes em §5.3 e §8, com a
observação de que empurra na direção conservadora. A segunda não recebe o mesmo estatuto: entra
com artigo definido, como *o* número comparável.

**Atenuante, e ela é real.** A entrega **revela** a origem do corte entre parênteses (*"a taxa
exata do próprio `E-ordensStab`"*), publica os dois números lado a lado, e a estatística é uma
min-p legítima — conferi que a união sobre os 21 rótulos de censo `≤ 13` é de fato `38` e contém
o alvo verdadeiro. Não é número errado nem escondido; é estatuto metodológico não declarado, no
único documento cuja §5.3 inteira existe para separar exatamente isso.

**Agravante: a rival vinha declarada e não atravessou.** `RC-T-077-r2` — a fonte desta
estatística — encerra dizendo, sobre o próprio achado 1: *"se alguém sustentar que a estatística
comparável correta não é a min-p que usei (censo ≤ 13) mas a união inteira, o achado 1 vira
divergência de método e não defeito"*. A entrega adotou a estatística e não carregou a ressalva
de quem a propôs.

**O que isto invalida.** Nada do veredito e nenhum número. Invalida a força do artigo definido:
`3,200e-4` é *uma* leitura comparável, sob um corte pós-medição, não *a* leitura.

**Menor conserto.** Onde a primeira redução de `L` já é declarada pós-medição, declarar a segunda
do mesmo modo, e trocar *"é este o número comparável"* por formulação que não exclua a leitura
da união — que é a rival que `RC-T-077-r2` declarou não conseguir excluir.

## Explicação rival

Construí a mais barata contra **cada** achado meu, e uma delas quase derruba o meu achado 2.

**Contra o achado 1: "§8 é seção datada, e o projeto não reescreve registro datado."** É a
convenção que a própria entrega aplica em §9 (a errata de 2026-09-07 fica ao lado do parágrafo
de 20/ago sem apagá-lo), e sob ela a linha 598 é registro histórico e a 602 é a correção — o
leitor cuidadoso lê as duas e fica com a segunda. **É por isso que o achado é `maior` e não
`bloqueante`.** O que a rival **não** cobre é a linha 620: ela é a **última** frase da cadeia, é
onde a leitura "a última vence" desemboca, e é ela que nomeia como apoio do veredito a redução
de `L` cujo produto a linha 602 acabou de retirar. A contradição sobrevive à leitura mais
caridosa possível.

**Contra o achado 2: "o executor copiou o bundle, e o bundle é fonte congelada."** Verdadeira, e
por isso o lado do bundle virou `OP-662` e o achado é `menor`. O que não sobrevive: §7 se intitula
*"a linha lida antes de concluir"*, o que afirma leitura; e a entrega acabara de consertar,
nesta mesma volta, uma citação de linha errada por um no outro artefato. A verificação estava
disponível e barata — `awk 'NR==232'` no arquivo que já está dentro do bundle.

**Contra o achado 3: "min-p com limiar dado pelo observado é o teste padrão, não um corte
oportunista."** É verdadeira e é forte — foi o que me impediu de subir este achado. Sobra o
estatuto: um documento que declara três vezes a primeira redução pós-medição de `L` e nenhuma
vez a segunda trata desigualmente dois atos do mesmo tipo, e o artigo definido de *"o número
comparável"* fecha uma disputa que a fonte da estatística declarou aberta.

**Contra o achado do executor (`E-ordensStab` separa a partição), a rival mais barata é de
contagem pura — e a entrega a construiu, mediu e adotou contra si.** Refiz e bate: as fibras de
`E-ordensStab` são `14,5,4,1,1,1,1,1,1` e os seis singletons são `{28, 221, 226, 550, 563, 566}`;
qualquer rótulo fino o bastante para singularizar essas seis órbitas separa a família B sem que
nada aritmético participe. Não é achado meu porque já era dela.

**Contra o estrato 1, a rival é a tautologia**, declarada em §1.1 **antes** da medição e aplicada
contra o próprio resultado em §7. Não sobra nada a construir.

**A rival que eu não consegui excluir, e declaro.** A enumeração de órbitas vem do item (I) do
bundle, que é `gate_orbitas_s1_311.js` verbatim — o mesmo código que produziu as tabelas de
T-053. Reimplementei o **grupo e o estabilizador** do zero e bati nas 29, mas isso confere a
ação sobre os representantes, não a lista de 572 órbitas nem a escolha dos 29 sobreviventes, que
tomei como dado. Um artefato de implementação comum a T-053, T-075 e T-077 continua não
excluído. **Não é achado**, porque a entrega declara exatamente isso em §8 item 1 e em §9 (foi o
conserto do achado 4 de `RC-T-077`), e porque a fonte que fecharia o buraco é a mesma para todos.

## O que não caiu

Quase tudo, e a lista é longa de propósito: esta é a terceira volta e a entrega já foi medida
por dois revisores antes de mim.

- **Os três consertos da devolução `000021` entraram, e conferi cada um na saída bruta.**
  (1) §8 agora diz *"A **segunda** também elimina `E-rep` e `E-perfilLocalCanon`"* — e está
  certo: os dois separam o alvo verdadeiro (saída linhas 251-252, terceiro campo `true`), compõem
  `n_real = 33` (linha 144) e portanto **passam** a primeira condição; quem os barra é a fração
  nula, taxa exata `1,000`. (2) `linha 310` virou `linha 309` nos **dois** lugares (linhas 282 e
  637 do resultado); conferi que a 309 traz o verbatim citado e a 310 diz outra coisa. (3) a
  decomposição por especificidade está publicada em tabela, com o trecho executável que a
  regenera. Nenhum artefato pinado foi tocado.
- **Reprodutibilidade exata.** `node outbox/codigo/analise.js` devolve saída byte a byte idêntica
  à congelada, exit 0, 0 linhas `FALHA`. Os dois `sha256` da errata de §0 batem com os arquivos
  no disco, e o digest de 20/ago fica publicado ao lado em vez de reescrito.
- **O bloco executável de §5.3 roda e reproduz verbatim.** Rodei-o por `node -e` da pasta da
  tarefa: as quatro linhas saem idênticas às publicadas. Um número novo com fonte regenerável
  ao lado é o oposto de número sem fonte.
- **O censo está certo, e por um terceiro caminho.** Força bruta própria sobre os 118.755 alvos,
  critério de disjunção reimplementado, para os 104 rótulos: **zero divergências**. Todos os
  agregados citados batem, incluindo `46` mudos, `31` constantes e `max_exato = 33` com um único
  alvo o alcançando.
- **A ação de `G` está certa, e esta eu reimplementei inteira.** 48 elementos, órbita e
  estabilizador por força bruta, ordem de cada elemento: `|O|`, `|Stab|` e o multiconjunto de
  ordens batem nas 29, e `|O|·|Stab| = 48` em todas. `28` e `566` têm `|Stab| = 8` com
  `1,2,2,2,2,2,2,2` contra `1,2,2,2,2,2,4,4`, como a entrega diz.
- **A correção de A2 continua certa.** `|Stab| = 48/|O|` é o mesmo eixo de `|O|` reescrito;
  `E-tamanho` e `E-stabOrdem` têm censo `9` e taxa `7,579e-5` idênticos. E a atribuição a T-075
  é fiel: o resultado congelado de T-075 diz, na linha 132, *"`|O| = 6` aparece nas duas (órbita
  28 → B, 566 → A)"*, que é literalmente o que a entrega afirma ser a mesma frase.
- **A3 confere.** Os três rótulos do estrato 2 que separam nas 29 também separam nas 36
  (bloco 4), e entre as 7 de comparação `|Stab| ≥ 6` valeria para a 479 (`8`) e a 491 (`16`) —
  li as duas linhas do bloco 5. A quase-regra de A2 degrada mesmo no universo de 36.
- **Os dados embutidos batem com a fonte viva.** Comparei `TAB_A`, `TAB_B` e `TAB_C` coluna a
  coluna contra os três CSV vivos da outbox de T-053: 29 + 29 + 36 linhas, **0 divergências**,
  incluindo os sete `T_O`, `base_usada`, `rank`, `livres` e o vetor de coeficientes. O bloco (I)
  do bundle é verbatim de `gate_orbitas_s1_311.js` linhas 21-24 e 28 em diante — conferi.
- **A errata de §9 sobre a tarefa-mãe é verdadeira hoje.** `T-053` e `T-075` estão `concluida`,
  `RC-T-053` está `resolvida`, `RC-T-053-r2` está `aberta` com severidade `menor`. A entrega
  declara as duas ressalvas em vez de apagá-las.
- **A recusa de `passou` continua honesta, e é o melhor da entrega.** Ela escreve, sem que
  ninguém a obrigue, que sob a letra do pré-registro as três condições seriam satisfeitas por
  `E-ordensStab`, e não toma esse caminho. Meu achado 1 **aumenta** o peso disso — sob a
  estatística que ela mesma chama de comparável, a condição 2 também não barra — e a entrega
  ainda assim não promove nada. Argumentar contra o próprio interesse é o comportamento certo, e
  o achado 1 é sobre a frase que ficou, não sobre a postura.
- **A divergência declarada contra `RC-T-077` achado 3 continua certa.** A terceira condição é
  *"não ser função de `T_O`"* e `E-ordensStab` é do estrato 2 — confirmei que ele aparece como
  estrato `2` em todas as linhas da saída. Corrigir o defeito que a evidência sustenta e declarar
  a divergência é o oposto de carimbar o revisor.
- **Gate de tautologia (§3 do papel): não se aplica e não foi burlado.** Nenhuma fórmula fechada
  nova sobe a R2+. O que há de tautológico é o estrato 1, e a entrega o marca sozinha em §1.1
  antes de medir e o executa contra si em §7.
- **Hierarquia de evidência.** R2 declarado, uma escala, uma configuração, censo exato sobre dado
  congelado. `inconclusivo` cabe folgado no rigor declarado, e nada foi promovido, integrado ou
  escrito fora da `outbox/`.
- **Pergunta 10 (seleção de fontes).** Li `bundle/prova-contexto.md` inteiro: **12** linhas de
  exclusão e **10** referências não resolvidas, cada uma com motivo. Para cada exclusão perguntei
  se a conclusão sobreviveria à fonte estar dentro, e sobrevive. As duas que examinei com mais
  cuidado: `verifica.js` de T-075 — excluída, e é justamente a fonte que a entrega usa **contra
  si** em §8 item 1 ao trocar "medição independente" por "reconferência sobre a mesma
  implementação congelada"; e as 146 de 148 teorias legadas, excluídas por varredura de constante
  com o denominador declarado (148 hoje contra 243 em 20/ago) e com a ausência **registrada, não
  interpretada como originalidade**. Nenhuma exclusão mediria o mesmo objeto por outro caminho.
- **Pergunta 9 (ausência/ineditismo).** A entrega não afirma ausência sobre fonte externa não
  lida: atribui o portão de precedência à montagem, escreve que ausência de precedente não é
  originalidade, e declara em §3.1 que `L` **não** é completo, nomeando as três classes que
  ficaram de fora. A única citação de corpo de fonte que falha é a coordenada do achado 2, e
  falha por um, com o conteúdo certo.
- **As 7 propostas estão decididas** (`decididas: 7`, 5 por `agente-3` em 20/ago, 6 e 7 por
  `sub-agente-2-k` hoje). Não há proposta pendente para eu confirmar ou recusar, e não reabro
  decisão de outro ator.

## Oportunidades

- **`OP-662` (`defeito`, `divergencia-nao-comparada`, `papel_alvo: agente-cientifico`), criada
  nesta rodada** — o lado do bundle do achado 2: `instrucoes.md` linha 165 reporta o trio de hits
  `(65, 136, 232)` e `prova-contexto.md` repete `232` para `R-13`, quando o hit está na 233 e a
  232 é `R-12`; e os dois usam o prefixo `legacy/`, que não existe mais. Busca de duplicata
  feita e registrada lá: `OP-093`, `OP-137`, `OP-033`, `OP-034`, `OP-053`, `OP-057`, `OP-127`,
  `OP-136` e `OP-247` medem coisa diferente.
- **`OP-653` já cobre o instrumento do achado 1 e eu não a duplico.** Ela registra que a condição
  4 agrega a união sobre `L` e não distingue especificidade, com os mesmos quatro números que
  reproduzi. Meu achado 1 é sobre o **texto de §8 depois do conserto**, não sobre o critério — e
  o efeito novo (a linha 620 reancorando o veredito no apoio retirado) nasceu com o conserto e
  não existia quando `OP-653` foi escrita.
- **`RC-T-077-r2` (`maior`) fica `aberta`, e digo por quê.** Metade do conserto que o achado 1
  dela nomeia entrou (a decomposição publicada, que reproduzi) e metade não (a frase de §8). Um
  parecer só se resolve quando o achado cai, e este caiu pela metade. Quem fechá-lo depois de o
  resíduo entrar deve olhar os dois pareceres juntos.
- **`OP-636` continua cobrindo o preflight vermelho**, e §10 da entrega ainda escreve *"Registro
  em vez de calar"* para a proposta 7 sem mencioná-la — o achado 4 de `RC-T-077-r2` já mediu isso
  e concluiu, com razão, que não exige conserto na entrega. Não levanto de novo; registro que
  continua verdadeiro do texto atual.
- **`npm run research:preflight` fecha vermelho por causa alheia a esta tarefa**, e continua
  assim nesta rodada. Já coberto por `OP-636`; não conserto o que não é meu.

## Anexo — como refazer o que medi

Tudo roda contra o artefato congelado, sem rede, e não escreve nada.

```bash
cd research/tarefas/T-077
sha256sum outbox/codigo/analise.js          # 8264a0f791d861365a8e5b6f25d6274e3046a67ad3c20598991e7c393ba33b22
diff outbox/tabelas/saida_analise.txt <(node outbox/codigo/analise.js)   # vazio
awk 'NR==144||NR==246||NR==251||NR==252||NR==253||NR==268||NR==309||NR==310' outbox/tabelas/saida_analise.txt
grep -n "rbita" bundle/arquivos/fontes-legadas/brain/REGISTRY.md   # 65, 136, 233 — achado 2
awk 'NR==232||NR==233' bundle/arquivos/fontes-legadas/brain/REGISTRY.md
```

Grupo, estabilizador e censo por força bruta própria, sem usar `alvosPorRotulo` nem `orbs` da
entrega para **medir** (só `L`, `IDS29` e `FAMILIA_B`, que são a definição do objeto):

```js
// G = S4 x C2 reconstruido do zero sobre os 14 fatores; para cada representante das 29:
//   orbita  = { aplicar(rep, g) : g em G }          -> bate com E-tamanho  (0 divergencias)
//   stab    = { g em G : aplicar(rep, g) === rep }  -> bate com E-stabOrdem (0 divergencias)
//   ordens  = multiconjunto das ordens de stab      -> bate com E-ordensStab (0 divergencias)
//   e |orbita| * |stab| = 48 nas 29
// censo: para cada um dos 104 rotulos, varrer os C(29,5) = 118755 alvos e testar disjuncao
//   entre os valores dentro e fora do alvo          -> 0 divergencias contra alvosPorRotulo
//   n_real = 33 (30 + 3);  uniao dos 41 = 4592;  so E-nAvsNE = 4157;
//   sem E-nAvsNE = 528;  censo<=13 (21 rotulos) = 38, com o alvo verdadeiro dentro
```

Dados embutidos contra a fonte viva de T-053 (achado nenhum — passou):

```
TAB_A x gate_orbitas_s1_311.csv        29 linhas, 0 divergencias (orbita,grau,tam,rep,T_61..T_113)
TAB_B x modelo_p_u2.csv                29 linhas, 0 divergencias (base_usada,rank,livres,coeficientes)
TAB_C x anomalia_36_sobreviventes.csv  36 linhas, 0 divergencias (orbita,grau,tam)
```

## research/revisoes/RC-T-077-r5-a-secao-5-3-mantem-viva-e-sem-errata-a-afirmacao-de-tres-lei.md

---
id: RC-T-077-r5
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-077
ator: sub-agente-1-af
severidade: maior
estado: aberta
origem: T-077 reentrega da 5a passagem, 2026-09-09, apos a devolucao formal 000033
criado_em: 2026-09-09T09:28:34-03:00
atualizado_em: 2026-09-09T09:28:34-03:00
---

# RC-T-077-r5 — a secao 5.3 mantem viva e sem errata a afirmacao de tres leituras que a secao 8 da mesma entrega declara superada, e a perna principal do tripe (criterio degenerado) vale so na leitura literal, contra a frase de que as tres pernas nao dependem de qual leitura vence

## Contrato e execução

**O que a entrega promete afirmar.** Que a partição 24/5 das 29 órbitas sobreviventes de T-053
não é determinada por nenhum rótulo por órbita não circular da enumeração de T-053; veredito
`inconclusivo`, rigor R2, nada promovido. Esta é a **quinta** passagem: a que consertou os três
defeitos formais da devolução `000033`, todos de tabela e de citação.

**O que julgo.** O mérito **desta** entrega, a que está no disco agora. Não julgo rito (é do
integrador) e não rejulgo `RC-T-077-r2`, `RC-T-077-r3` nem `RC-T-077-r4` — as três `maior` e
`aberta` —, exceto onde esta volta mexeu no que elas mediram.

**O que refiz por fora, antes de escrever qualquer coisa.** Reimplementei do zero o que dava
para reimplementar; onde usei o módulo que a entrega exporta, usei-o só como fonte de censo por
rótulo, e digo em cada linha qual das duas rotas foi usada.

| o que refiz | rota | resultado |
|---|---|---|
| a saída congelada reproduz | `node outbox/codigo/analise.js`, `node v26.7.0` | exit 0, `diff` **vazio** contra `outbox/tabelas/saida_analise.txt`, `grep -c FALHA` = **0** |
| os dois pinos da errata de §0.1 | `sha256sum` | script `8264a0f791d8…`, saída `67acced16292…` — **batem**; `propostas.md` em `e71765e641e5…`, como o evento `000036` declara |
| a ação de `G = S4 × C2`, o estabilizador e a **ordem de cada elemento** | **do zero**: 24 permutações de `S4` × `C2`, imagem própria dos 14 fatores, órbita e estabilizador de cada representante das 29 por força bruta sobre os 48 elementos, ordem de cada elemento por iteração até a identidade | `\|G\| = 48`; `\|O\|·\|Stab\| = 48` nas **29**, zero falhas |
| as fibras de `E-ordensStab` nas 29 | do zero, do meu próprio multiconjunto de ordens | `14,5,4,1,1,1,1,1,1`; singletons `{28, 221, 226, 550, 563, 566}`; a família B é **5 dos 6**; `28` = `1,2,2,2,2,2,2,2` contra `566` = `1,2,2,2,2,2,4,4`; `\|Stab\| ≥ 6` dá exatamente essas 6 |
| a decomposição do estrato 1 por censo (conserto 1 desta volta) | agregação própria sobre `alvosPorRotulo` | censo `13` → **11**, censo `3` → **1** (`A-coef0`), censo `1` → **18**; total **30** = `n_real` do estrato 1. Listei os 18, e a linha agregada *"7× `A-W(p)`, `A-base`, `A-rank`, `A-sinalT61`, e outros 8"* fecha certo |
| a identidade das linhas 2 e 4 da tabela de §8 (conserto 2 desta volta) | agregação própria | `\|{contagem ≥ 3 no estrato 2}\| = 4592` e `\|união dos 41 não injetivos\| = 4592`, **conjuntos idênticos**, elemento a elemento; alvo verdadeiro dentro |
| o `83 de 2.000` recomposto da fração (conserto 2 desta volta) | **recontagem própria**: reimplementei `mulberry32(20260820)` e o Fisher-Yates, refiz os 2.000 sorteios e contei | **83** exatos no estrato 2 (`0,0415`); estrato 1 = `0`; todos = `0`. A recomposição está certa, e não só forçada pela granularidade |
| a min-p de censo `≤ 13` | agregação própria | **21** rótulos, união **38**, `3,200e-4`, alvo verdadeiro dentro |
| a distribuição inteira de contagem sobre os 118.755 | agregação própria | `2:114163, 3:4465, 4:98, 5:11, 6:1, 7:3, 9:1, 14:1, 16:6, 17:4, 19:1, 33:1`; alvo verdadeiro = **33**, máximo = **33** alcançado por **1**, segundo maior = **19** |
| as 21 linhas de saída que o documento cita por número | `awk 'NR==…'` | **todas** conferem: 144, 191, 241-243, 246-248, 251-253, 268-270, 275, 309, 310, 313-316 |
| o limiar da condição 4 | `grep -n -iE "pequena\|limiar\|threshold" bundle/instrucoes.md` | **uma** linha, a 152, e ela não fixa corte nenhum. Achado 3 |
| a seleção de fontes (pergunta 10 do papel) | li `bundle/prova-contexto.md` inteiro | 12 exclusões e 10 referências não resolvidas, cada uma com motivo; nenhuma mediria o mesmo objeto por outro caminho |
| as propostas (§12 do meu papel) | `outbox/propostas.md` | 7 blocos, **7** `decidido_por` (5 `agente-3`, 2 `sub-agente-2-k`). Nada pendente para mim |

**A lacuna.** Pela quinta vez nenhum número está errado, e desta vez a reimplementação
independente do grupo, das ordens de elemento e do sorteio do nulo fecha também a pergunta 2 do
papel. O que não se sustenta é o **escopo de três frases**, e as três nasceram ou sobreviveram
nesta volta: (a) §5.3 mantém viva, sem errata, a redação de três leituras que §8 declara
superada duas seções adiante; (b) a perna que a entrega chama de **principal** é propriedade de
**uma** das cinco leituras, contra a frase de §8 que diz que as três pernas não dependem de qual
vença; (c) a coluna "condição 2" da tabela nova, e o placar *"duas dizem pequena e três não"*
que o resumo executivo republica, aplicam um corte que **nenhuma fonte define**.

## Achados

### 1 — `maior` — o conserto do defeito 2 desta volta entrou em quatro lugares e faltou o quinto: §5.3 ainda afirma "três leituras" e "nenhuma condição de §1 barra `E-ordensStab` sob leitura que sobreviva", que é a redação que §8 declara superada

**O que a entrega escreve, e as duas passagens estão no mesmo documento.**

§8, linha **749**, sobre a redação de 08/set: *"A de 2026-09-08 corrigiu isso, mas **foi longe
demais na direção oposta**: escreveu que a condição **não** o barra 'sob nenhuma leitura que
sobreviva', enumerou **três** leituras e rotulou a única reprovadora como '`L` reduzido
pós-medição'"*. E a tabela das linhas 763-769 publica **cinco**, com duas reprovando por
proveniência pré-declarada.

§5.3, linhas **577-579**, texto vivo e sem errata ao lado: *"Das **três** leituras publicadas,
duas dizem 'pequena'; a única que barra é a do `L` reduzido, cujo `3,867e-2` esta mesma §5.3
retira logo acima como agregado não comparável. **Nenhuma condição de §1 barra `E-ordensStab`
sob leitura que sobreviva** — e é isso, não um barramento, que o parágrafo seguinte diz
inteiro."*

**O que medi.** As três proposições dessa frase são falsas contra a medição que a própria
entrega publica, e refiz as três:

| a frase de §5.3 diz | eu medi | fonte |
|---|---|---|
| são **três** leituras | são cinco na enumeração de §8, e no mínimo quatro distintas (as linhas 2 e 4 são o mesmo conjunto) | tabela 763-769 |
| a única que barra é a do `L` **reduzido** | o mesmo conjunto de 4.592 sai do estrato 2 **sem reduzir `L`** (`n_real = 3`), e confirmei a identidade elemento a elemento | saída linha 248; agregação própria |
| **nenhuma** condição de §1 barra sob leitura que sobreviva | o nulo sorteado obrigatório do estrato 2 dá `0,0415` — recontei os 2.000 sorteios do zero e obtive **83** —, que a entrega não pode chamar de pequena sem chamar `3,867e-2` de pequena também | saída linha 191; recontagem própria |

**Por que isto é achado, e não implicância.** O parágrafo de §5.3 não é ornamento: é onde a
entrega **declara uma divergência contra `RC-T-077` achado 3 e explica por que não publica a
redação sugerida** (papel §9.1). A justificativa dessa recusa é, literalmente, a frase superada.
E a convenção do documento para redação superada está estabelecida por ele mesmo: §0.1 e §0.2
receberam blocos `> **Errata de <data>**` datados, e o próprio executor, no evento `000036`,
nomeia a linha 141 de §0.2 como registro datado *"que por isso NÃO foi reescrita — recebeu
errata datada ao lado"*. §5.3 não foi reescrita **e** não recebeu errata: ficou fora das duas
portas. Contra a leitura mais caridosa possível — "o leitor fica com a última" —, o documento
tem a frase antiga em §5.3 e a nova em §8, e §5.3 vem antes.

**Agravante medido:** esta é a terceira volta consecutiva em que o mesmo defeito reaparece num
lugar que a devolução anterior não nomeou. A 4ª passagem escreveu *"O defeito 2 estava em cinco
lugares, não nos dois que a devolução nomeou"*; a 5ª escreveu *"DEFEITO 2 ESTAVA EM QUATRO
LUGARES"*. O instrumento estava disponível: `grep -n "leitura que sobreviva" outbox/resultado.md`
devolve as linhas 141, 145, 578 e 749 — a 141 tem errata, a 145 **é** a errata, a 749 é a
correção, e a **578 está sozinha**.

**O que isto invalida, e em que direção.** **O veredito `inconclusivo` não cai**, e nenhum número
se move. Cai o escopo de §5.3: a seção que declara a divergência contra um parecer anterior a
sustenta com uma afirmação que a própria entrega já retirou, e um leitor que pare em §5.3 sai com
o oposto do que §8 mede. É defeito de escopo e de resíduo de conserto, não de medição — por isso
`maior` e não `bloqueante`.

**Menor conserto.** Nenhuma medição nova, e não escrevo a redação substituta — a tese é do
executor. O mínimo é uma das duas portas que o documento já usa: reescrever as linhas 577-579
para não afirmarem o que §8 desmente, **ou** deixá-las como registro datado com o bloco de
errata ao lado, como §0.1 e §0.2 receberam.

### 2 — `maior` — a perna 1 do tripé, declarada "a perna principal", é propriedade da leitura literal e de mais nenhuma, contra a frase de §8 de que as três pernas não dependem de qual leitura vence

**O que a entrega escreve.** §8, linha **781**: *"o veredito `inconclusivo` não cai — e agora ele
não cai **sob nenhuma das cinco leituras**, porque as três pernas que o sustentam (§0.2) **não
dependem de qual delas vença**"*. E a perna 1, linhas **819-824**: *"**O critério de sucesso
pré-registrado é degenerado — não pode reprovar.** … `max_exato = 33 = n_real` (linha 246 da
saída), alcançado por **um** alvo dos 118.755 … porque 30 dos 33 rótulos que compõem `n_real` são
funções de `T_O` … **Esta é a perna principal**"*. O resumo executivo, linha **197**, generaliza:
*"O que impede `passou` **não** é a barra do modelo nulo — sob nenhuma das cinco leituras —: é
que a barra é **degenerada**"*.

**O que medi, e é a mesma saída que a entrega cita.** A degenerescência é propriedade da linha
246, não do critério:

| leitura | `n_real` | `max_exato` | alvos que alcançam o limiar | a barra é degenerada? |
|---|---|---|---|---|
| `L` literal, 104 rótulos (linha 246) | 33 | **33** | 1 de 118.755 | **sim** — só o alvo verdadeiro |
| estrato 2 pré-declarado, censo exato (linha 248) | 3 | **9** | **4.592** de 118.755 | **não** |
| estrato 2 pré-declarado, nulo sorteado (linha 191) | 3 | 4 | **83** de 2.000 (recontei) | **não** |

Sob as leituras 2 e 3, `max_exato > n_real` e milhares de alvos cruzam o limiar: o teste **pode**
reprovar, e de fato reprova. E o mecanismo que a perna 1 invoca não existe ali: os `n_real = 3`
do estrato 2 têm **zero** rótulos circulares, por definição do estrato (§1.1). Logo a perna 1 não
é independente da leitura — ela é a razão para recusar `passou` **exatamente** nas duas leituras
em que a condição 2 é satisfeita (linhas 1 e 5 da tabela), e é vazia nas outras três.

**A frase que a evidência sustenta é mais fraca e mais simples, e a entrega quase a tem:** sob
toda leitura, `passou` está barrado — nas duas em que a condição 2 é satisfeita, porque a barra é
degenerada; nas três em que não é, porque a barra reprova. Isso é uma disjunção, não uma
independência. O que §8 afirma é a independência.

**Por que isto é achado, e não implicância.** A frase da linha 781 foi **escrita nesta volta**, e
existe justamente para dizer que a enumeração corrigida não abalou o tripé: é a conclusão que a
5ª passagem tira do próprio conserto. E o resumo executivo, que é o que a maioria dos leitores lê,
a estende a *"sob nenhuma das cinco leituras"* — afirmação sobre as leituras, e falsa em três.

**O que isto invalida.** **Nada do veredito, e nenhum número.** `inconclusivo` sobrevive por todas
as rotas, e as pernas 2 (`L` incompleto, §3.1) e 3 (explicação de contagem pura, §6/A2) são de
fato independentes da leitura — conferi as duas: §3.1 nomeia a lacuna (b), e reproduzi do zero os
seis singletons de `E-ordensStab` com a família B sendo 5 deles. Cai o escopo das linhas 781 e
197: a independência declarada não vale para a perna que a entrega chama de principal.

**Menor conserto.** Nenhuma medição nova. O mínimo é qualificar a perna 1 pela leitura em que ela
opera (as duas linhas em que a condição 2 é satisfeita) e trocar a afirmação de independência das
linhas 781 e 197 pela disjunção que a tabela sustenta.

### 3 — `maior` — a coluna "condição 2" da tabela nova, e o placar "duas dizem pequena e três não" que o resumo executivo republica, dependem de um limiar que nem o bundle nem §1 definem

**O que medi.** `grep -n -iE "pequena|limiar|threshold"` sobre `bundle/instrucoes.md` devolve
**uma** linha, a **152**, verbatim: *"Se a fracao de alvos nulos com contagem `>= n_real` nao for
**pequena**, o rotulo achado NAO e estrutura, e o resultado tem de dizer isso com essa palavra."*
Nenhum valor de corte. E §1 da entrega, linha **244**, herda a palavra sem fechá-la: *"fração de
alvos nulos com contagem `≥ n_real` **pequena**"*.

**O molde do papel congelado no bundle pede o contrário.** `bundle/papel.md` linha **301**:
*"**Critério de sucesso:** apoiada se [métrica] atingir [limiar]"*. A lacuna `[limiar]` existe no
molde, e o pré-registro a preencheu com um adjetivo.

**A consequência é aritmética.** A tabela de §8 e o resumo executivo classificam quatro frações:

| fração | fonte congelada | veredito que a entrega dá |
|---|---|---|
| `8,421e-6` | saída linha 246 | pequena |
| `3,200e-4` | união censo `≤ 13`, bloco regenerável de §5.3 | pequena |
| `3,867e-2` | saída linha 248 | não pequena |
| `0,0415` | saída linha 191 | não pequena |

O corte cai em algum ponto entre `3,2e-4` e `3,87e-2` — **duas ordens de grandeza** de intervalo
— e nada no material pré-registrado o fixa. Sob `5e-2`, convenção comum, o placar seria **cinco a
zero**; sob `1e-3`, três a duas; sob `1e-4`, uma a quatro. O placar publicado é julgamento
posterior à medição, e não está declarado como tal — no documento que declara três vezes que a
redução de `L` foi pós-medição.

**Por que isto é achado, e não crítica ao bundle.** O lado do instrumento é do bundle e vai para
a fila (`OP-686`, criada nesta rodada). O lado desta entrega é que §1 instanciou o molde do papel
sem fechar `[limiar]` **e** a 5ª passagem construiu, sobre essa palavra aberta, uma tabela com
coluna de veredito por linha e um placar quantitativo que o resumo executivo republica. Uma
coluna de veredito exige regra; se a regra não existe, a coluna é opinião com aparência de
medição — e é exatamente o que as cinco linhas parecem oferecer.

**O que isto invalida.** **Não invalida o veredito**, e a direção é notável: com um corte
declarado em `5e-2` a condição 2 seria satisfeita em todas as leituras, e a entrega **ainda
assim** recusaria `passou` pela perna 1. Invalida o **placar**: *"duas dizem pequena e três não"*
não é resultado de medição, e a conclusão de §8 de que *"o pré-registro não decide sozinho a
condição 2"* tem uma razão mais forte e não escrita — o pré-registro nunca definiu a condição 2.

**Menor conserto.** Nenhuma medição nova. O mínimo é declarar, ao lado da tabela, que a coluna
"condição 2" aplica um corte não fixado por nenhuma fonte, e nomear qual corte foi usado — ou
substituir a coluna pelas frações cruas, que são o que está medido.

### 4 — `menor` — a tabela de §8 promete "a proveniência de cada uma" das cinco leituras e omite a da linha 5, que é a segunda redução pós-medição do documento

§8 linha **761** abre: *"A enumeração honesta tem **cinco** leituras"*, e o resumo executivo,
linha **196**, promete: *"§8 traz as cinco **com a proveniência de cada uma**"*. Quatro das cinco
linhas cumprem — *"do pré-registro"* (linha 1), *"do pré-registro (§1.1)"* (linhas 2 e 3), *"`L`
reduzido **pós-medição**"* (linha 4). A quinta, *"união restrita a censo `≤ 13`, 21 rótulos"*, não
recebe marcador nenhum; a coluna `fonte congelada` dela diz só *"§5.3, bloco regenerável"*.

**O que medi.** O corte `censo ≤ 13` é definido pelo censo do rótulo vencedor — `E-ordensStab` tem
censo `13`, que reproduzi do zero —, logo é escolhido **depois** de medir, exatamente como a
redução de 104 para 41. E é uma das duas linhas marcadas **satisfeita**, isto é, uma das duas que
sustentam o placar do achado 3.

**Relação com parecer aberto, e não o repito como se fosse meu.** Este é o mesmo estatuto que
`RC-T-077-r3` achado 3 (`menor`, **aberta**) mediu em §5.3, e o resíduo daquele achado continua no
disco: a linha **560** ainda escreve *"e é este o número comparável"*, com artigo definido. O que
registro aqui é o lugar **novo**, criado nesta volta: a tabela que promete proveniência por linha
e a omite na única linha pós-medição que aprova.

**O que isto invalida.** Nada do veredito e nenhum número. Invalida a promessa da própria tabela,
e trata desigualmente dois atos do mesmo tipo dentro de uma tabela que existe para separar
proveniências.

**Menor conserto.** Marcar a linha 5 como pós-medição, do mesmo modo que a linha 4 já é marcada.

## Explicação rival

Construí a mais barata contra **cada** achado meu, e duas quase os derrubaram.

**Contra o achado 1: "§5.3 é registro datado da 4ª passagem, e o projeto não reescreve registro
datado — §8 tem a redação viva."** É a convenção do próprio documento e foi o que me fez conferir
antes de escrever. O que a rival não cobre: o documento aplica essa convenção com um **bloco de
errata ao lado**, e o fez três vezes (§0.1, §0.2 e a linha `A-coef0` de §5.3), inclusive nesta
mesma volta e por decisão explícita do executor no evento `000036`. As linhas 577-579 não
receberam errata nem reescrita. Além disso o parágrafo não está numa seção de registro (§0.x):
está no corpo do argumento, e é a justificativa de uma recusa ativa — a de não publicar a redação
que `RC-T-077` achado 3 sugeriu. Achado sobrevive, e é `maior` e não `bloqueante` porque sob a
leitura mais caridosa o leitor chega a §8.

**Contra o achado 2: "'não dependem de qual delas vença' é sobre o veredito, não sobre cada
perna: o veredito de fato não depende, porque sempre há uma perna operando."** Esta é a rival mais
forte, e é quase a frase certa — por isso meu achado é sobre escopo e não sobre a conclusão. O que
não sobrevive: a frase diz *"porque as três pernas … não dependem de qual delas vença"*, atribuindo
a independência às pernas, e o resumo executivo tira dela a consequência *"sob nenhuma das cinco
leituras"* aplicada à barra do modelo nulo, que é afirmação sobre as leituras e é falsa em três.
Um documento que mede `max_exato = 9` contra `n_real = 3` na linha 248 não pode dizer, sem
qualificar, que a barra é degenerada.

**Contra o achado 3: "'pequena' é vaga em todo teste de significância, e a entrega publica as
frações cruas ao lado — quem discordar do corte recalcula."** Verdadeira em parte, e é por isso que
o achado não toca o veredito. O que não sobrevive: o molde do papel congelado no bundle pede
`[limiar]` explicitamente (linha 301), e a 5ª passagem não deixou as frações cruas — construiu uma
**coluna de veredito** e um **placar numérico** sobre elas, e o resumo executivo republica o placar
como resultado. Publicar "duas contra três" a partir de um corte não declarado é dar forma de
medição a um julgamento.

**Contra o achado 4: "a linha 5 tem a proveniência no texto de §5.3, que a tabela cita."** É
verdadeira e foi o que me impediu de subir o achado — §5.3 revela o corte entre parênteses (*"a
taxa exata do próprio `E-ordensStab`"*). Sobra que a tabela promete a proveniência **na tabela**, e
a promessa é reescrita no resumo executivo.

**Contra o achado do executor (`E-ordensStab` separa a partição), a rival mais barata é de contagem
pura — e a entrega a construiu, mediu e adotou contra si.** Reimplementei o grupo, o estabilizador
e as ordens de elemento do zero: as fibras são `14,5,4,1,1,1,1,1,1`, os seis singletons são
`{28, 221, 226, 550, 563, 566}` e a família B é 5 deles. Qualquer rótulo fino o bastante para
singularizar essas seis órbitas separa a família B sem que nada aritmético participe, e
`13 = 1 + C(6,5) + 6` é a conta inteira. Não é achado meu porque já era dela.

**Contra o estrato 1, a rival é a tautologia**, declarada em §1.1 antes da medição e executada
contra o próprio resultado em §7. Nada a construir.

**A rival que eu não consegui excluir, e declaro.** A lista das 572 órbitas e a seleção das 29 vêm
do item (I) do bundle, que é `gate_orbitas_s1_311.js` verbatim — o mesmo código de T-053 e T-075.
Reimplementei a **ação, o estabilizador e as ordens** sobre os representantes e bati nas 29, mas
tomei os representantes como dado. Um artefato de implementação comum às três tarefas continua não
excluído. **Não é achado**, porque a entrega declara exatamente isso em §8 item 1 e em §9, e é o
mesmo limite que `RC-T-077-r3` e `RC-T-077-r4` declararam.

## O que não caiu

Muito, e é preciso dizer qual: cinco passagens de conserto textual não moveram um número.

- **A medição, agora por um quinto caminho.** Reimplementei do zero `G = S4 × C2` (48 elementos),
  a órbita e o estabilizador de cada um dos 29 representantes por força bruta, e a **ordem de cada
  elemento** do estabilizador. `|O|·|Stab| = 48` nas 29 sem falha; fibras de `E-ordensStab`
  `14,5,4,1,1,1,1,1,1`; `28` = `1,2,2,2,2,2,2,2` contra `566` = `1,2,2,2,2,2,4,4`; `|Stab| ≥ 6`
  seleciona exatamente `{28, 221, 226, 550, 563, 566}`. **Zero divergências** contra a entrega, e
  a anomalia A2 confere inteira, inclusive a correção de que `|Stab|` e `|O|` são o mesmo eixo;
- **os dois pinos `sha256` e a reprodução byte a byte**, exatamente como §0.1 declara, e
  `propostas.md` intacta no digest que o evento `000036` publica;
- **os três consertos desta volta, e conferi os três por conta própria.** (1) `A-coef0`: a
  decomposição do estrato 1 por censo dá `11 + 1 + 18 = 30`, `A-coef0` é o rótulo de censo `3` e
  **separa** o alvo verdadeiro; a linha nova da tabela de §5.3 está certa e a agregada *"e outros
  8"* fecha em 18. (2) A identidade das linhas 2 e 4: os dois conjuntos de 4.592 são **idênticos
  elemento a elemento**. (3) A perna 3: `E-tamanho` e `E-stabOrdem` de fato **não** separam o alvo
  verdadeiro, `E-ordensStab` separa, e os seis singletons que a nova redação cita são os que
  reproduzi do zero;
- **o `83 de 2.000`, e este recontei em vez de aceitar a recomposição.** Reimplementei
  `mulberry32(20260820)` e o Fisher-Yates, refiz os 2.000 sorteios e contei os alvos com contagem
  `≥ 3` no estrato 2: **83**. A entrega o recompõe de `0,0415 × 2.000` e declara a recomposição —
  ela está certa, e agora está medida;
- **as 21 citações de linha da saída congelada**, todas conferidas por `awk`. Depois de duas voltas
  em que citação de linha foi achado (`r2` achado 3, `r3` achado 2), nenhuma erra hoje;
- **o conserto de `R-13`**, que `RC-T-077-r4` já conferira: `REGISTRY.md` linha 233, prefixo
  `fontes-legadas/`. Não o repito;
- **as pernas 2 e 3 do tripé.** §3.1 declara `L` incompleto e nomeia a lacuna (b) como a vizinhança
  onde mora o único separador estrutural; a explicação de contagem pura é a que reproduzi do zero.
  As duas são independentes da leitura, e o meu achado 2 é só sobre a primeira;
- **a recusa de promover, sob cinco voltas de pressão formal.** A entrega escreve, sem que ninguém
  a obrigue, que sob a leitura literal as três condições de §1 seriam satisfeitas por
  `E-ordensStab`, e não toma esse caminho; e escreve que a barra que a aprovaria é degenerada.
  Argumentar contra o próprio interesse cinco vezes seguidas é o oposto do vício que `OP-235`
  nomeia, e os meus três achados `maior` são sobre a prosa que justifica o veredito, nunca sobre o
  veredito;
- **pergunta 9 (ausência/ineditismo).** A entrega não afirma ausência sobre corpo não lido:
  atribui o portão de precedência à montagem, escreve que ausência de precedente não é
  originalidade, declara em §3.1 que `L` **não** é completo e nomeia as três classes de fora, e
  declara a mudança de denominador da varredura legada (148 hoje contra 243 em 20/ago) sem afirmar
  a segunda. Nada aqui é bloqueante pela pergunta 9;
- **pergunta 10 (seleção de fontes).** Li `bundle/prova-contexto.md` inteiro: 12 exclusões e 10
  referências não resolvidas, cada uma com motivo. Para cada exclusão perguntei se a conclusão
  sobreviveria à fonte estar dentro. A mais próxima é `verifica.js` de T-075, e é justamente a
  fonte cuja ausência a entrega usa **contra si** em §8 item 1; `RC-T-053-r2` (`menor`, `aberta`)
  está declarada; os 20 histogramas e os `.txt` restantes de T-053 não carregam rótulo por órbita.
  Nenhuma exclusão mediria o mesmo objeto por outro caminho;
- **gate de tautologia (§3 do meu papel): não se aplica e não foi burlado.** Nenhuma fórmula
  fechada nova sobe a R2+. O que é tautológico é o estrato 1, e a entrega o marca em §1.1 antes de
  medir e o executa contra si em §7;
- **hierarquia de evidência.** R2 declarado, uma escala, uma configuração, censo exato sobre dado
  congelado. `inconclusivo` cabe folgado no rigor declarado; nada foi promovido, integrado ou
  escrito fora da `outbox/`;
- **as 7 propostas estão decididas** (`decididas: 7`, 5 por `agente-3` e 2 por `sub-agente-2-k`), e
  não há o que eu confirmar ou recusar sob §12 do meu papel;
- **`RC-T-077-r2`, `RC-T-077-r3` e `RC-T-077-r4` não devem ser resolvidas por esta entrega**, e
  digo o resíduo de cada uma, medido:
  - **`r4`** — os achados 2 e 3 caíram inteiros (conferi os dois). O achado 1 pedia três coisas:
    (a) e (b) entraram (a tabela tem as duas linhas pré-registradas e o rótulo trocado), e (c) —
    *"reescrever as linhas 684 e 719 para não afirmarem sobre o pré-registro o que §5.1 e §5.2
    desmentem"* — entrou em §8 e **não** entrou em §5.3, que é o lugar que o próprio `r4` cita como
    repetição da frase. É o meu achado 1;
  - **`r3`** — os achados 1 e 2 caíram. O achado 3 (o corte `censo ≤ 13` é a segunda redução
    pós-medição e só a primeira é declarada como tal) **continua no disco**: linha 560, *"e é este
    o número comparável"*, com artigo definido, e agora também na linha 5 da tabela nova, que é o
    meu achado 4;
  - **`r2`** — os achados 1, 2 e 3 estão materialmente atendidos (a decomposição por especificidade
    está publicada com bloco regenerável, a atribuição de condição foi corrigida e a citação da
    linha 309 confere). O achado 4 — a proposta 7 duplica `OP-636` e §10 confere a oportunidade
    errada — segue verdadeiro do texto atual: §10 continua sem mencionar `OP-636`. `RC-T-077-r3` já
    julgou que isso não exige conserto na entrega, e não o reabro; registro que é o resíduo que a
    mantém `aberta`.

  **Não fecho nenhum dos três nesta rodada**, e o motivo é o resíduo medido acima, não precaução:
  os três têm achado que não caiu.

## Oportunidades

- **`OP-686` (`defeito`, `divergencia-nao-comparada`, `papel_alvo: agente-cientifico`), criada
  nesta rodada** — o lado do instrumento do meu achado 3: a condição 4 exige a palavra "pequena" e
  nenhuma fonte fixa o corte (`bundle/instrucoes.md` linha 152, única ocorrência), enquanto o molde
  do papel congelado no bundle pede `[limiar]` (`bundle/papel.md` linha 301). Busca de duplicata
  feita e registrada lá: `OP-653`, `OP-235`, `OP-258`, `OP-259`, `OP-194`, `OP-104`, `OP-132`,
  `OP-167`, `OP-184`, `OP-190`, `OP-201`, `OP-226` e `OP-382` medem coisa diferente;
- **`OP-653` já cobre** a especificidade do agregado da condição 4, e não a duplico: ela ataca
  **qual** número entra na comparação, `OP-686` ataca que **não há** número contra o qual comparar;
- **`OP-662` já cobre** a contradição do bundle sobre a linha de `R-13`. Conferi que o lado da
  entrega foi consertado em 08/set e que o lado do bundle não é dela;
- **não registro mais nenhuma.** Os achados 1, 2 e 4 são internos ao texto desta entrega e
  consertáveis dentro dela; registrar seria inflar a fila com o que a devolução resolve;
- **`npm run research:preflight` continua vermelho por causa alheia a esta tarefa**, e conferi na
  minha rodada: `research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige
  R3 ou R4`, já coberto por `OP-636` (aberta) e `OP-661` (em_tarefa), mais avisos de digest fora do
  protocolo. Registro em vez de calar, e não conserto o que não é meu nesta rodada.

## Anexo — como refazer o que medi

Tudo roda contra o artefato congelado, sem rede, e não escreve nada.

```bash
cd research/tarefas/T-077
sha256sum outbox/codigo/analise.js outbox/tabelas/saida_analise.txt outbox/propostas.md
diff outbox/tabelas/saida_analise.txt <(node outbox/codigo/analise.js)   # vazio
awk 'NR==144||NR==191||NR==246||NR==248||NR==268||NR==275||NR==309' outbox/tabelas/saida_analise.txt
grep -n -iE "pequena|limiar|threshold" bundle/instrucoes.md    # so a linha 152 — achado 3
grep -n "leitura que sobreviva" outbox/resultado.md            # 141, 145, 578, 749 — achado 1
```

Grupo, estabilizador, ordens de elemento e recontagem do nulo por força bruta própria (só
`IDS29`, `FAMILIA_B`, `L` e `orbs[].rep` vêm do módulo, que é a definição do objeto):

```js
// G: as 24 permutacoes de S4 x C2 aplicadas aos 14 fatores (8 ancoras A_i^s, 6 arestas E_ij).
//   |G| = 48; para cada um dos 29 representantes, orbita e estabilizador por forca bruta,
//   ordem de cada elemento por iteracao ate a identidade.
//   -> |O|*|Stab| = 48 nas 29;  fibras de ordensStab = 14,5,4,1,1,1,1,1,1
//   -> singletons {28,221,226,550,563,566};  FAMILIA_B = 5 deles;  |Stab|>=6 = os mesmos 6
// censo por rotulo, de alvosPorRotulo:
//   estrato 1 que separam o alvo verdadeiro: censo 13 -> 11, censo 3 -> 1 (A-coef0), censo 1 -> 18
//   {contagem estrato 2 >= 3} e {uniao dos 41 nao injetivos}: 4592 cada, IDENTICOS
//   censo <= 13: 21 rotulos, uniao 38, 3.200e-4, alvo verdadeiro dentro
//   distribuicao total: 2:114163 3:4465 4:98 5:11 6:1 7:3 9:1 14:1 16:6 17:4 19:1 33:1
// nulo sorteado, reimplementando mulberry32(20260820) + Fisher-Yates, 2000 sorteios:
//   estrato 2 com contagem >= 3: 83 (0.0415);  estrato 1 >= 30: 0;  todos >= 33: 0
```

## research/revisoes/RC-T-077-r7-a-razao-publicada-do-inconclusivo-depende-do-corte-de-pequen.md

---
id: RC-T-077-r7
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-077
ator: sub-agente-2-r
severidade: maior
estado: aberta
origem: T-077 reentrega da 7a passagem, 2026-09-10, apos a devolucao formal 000045
criado_em: 2026-09-10T15:36:03-03:00
atualizado_em: 2026-09-10T15:36:03-03:00
---

# RC-T-077-r7 — a razao publicada do inconclusivo depende do corte de pequena que a propria entrega declara nao fixado, e a perna 2 nao barra passou

## Contrato e execução

**O que a entrega promete afirmar.** Que a partição 24/5 das 29 órbitas sobreviventes de T-053
não fica determinada por nenhum rótulo por órbita não circular da enumeração de T-053, com
veredito de execução `inconclusivo`, rigor R2 e nada promovido. Esta é a **sétima** passagem do
executor (`agente-2`), a que consertou os dois defeitos formais da devolução `000045`.

**O que julgo.** O mérito da cópia que está no disco agora,
`outbox/resultado.md@sha256 a640831e93439d68533d8cdb354ad0329a64dd6d9be1d8609fac4888d818edea`
(1194 linhas, LF, zero CR). Todas as coordenadas abaixo são dessa cópia. Não julgo rito, que é do
integrador. Postura: refutar.

**O que refiz por conta própria antes de escrever.**

| o que refiz | rota | resultado |
|---|---|---|
| a saída congelada reproduz | `node outbox/codigo/analise.js`, `node v26.7.0` | exit 0, `diff` **vazio** contra `outbox/tabelas/saida_analise.txt`, `grep -c FALHA` = **0** |
| os pinos de §0.1 | `sha256sum` | script `8264a0f791d8…`, saída `67acced16292…`, `propostas.md` `e71765e641e5…`: os três **batem** |
| os dois consertos desta volta | leitura contra a saída congelada | título de A3 (linha 831) agora diz o que o bloco 4 publica (linhas 327-330); §8 e o resumo contam **três** partições. `RC-T-077-r6` caiu inteiro e **resolvi-o** nesta rodada |
| os três conjuntos encaixados de §8 | `node` sobre `alvosPorRotulo` do módulo exportado | `P1 = 1` (o alvo verdadeiro), `P3 = 38`, `P2 = 4592`; `P1 ⊂ P3 ⊂ P2` **confere** |
| `0,66` desvio-padrão | aritmética própria | `4592/118755 = 0,038668`, `σ = √(p(1-p)/2000) = 0,00431`, `(0,0415 − p)/σ = 0,657`. Confere |
| a correção de §3 (28 colunas, não 31) | `node` sobre `L[i].fn` nas 29 | 31 rótulos constantes: **30** do estrato 1 (28 `coluna homonima` + `A-livres` + `A-coef5`) e **1** do estrato 2 (`E-eVazio`). §3 está certo |
| as fibras de `E-ordensStab` contra as de `E-tamanho` | `node` sobre `L[i].fn` nas 29 | as fibras de `E-ordensStab` são **exatamente** as de `E-tamanho` com a única fibra de duas órbitas, `{28, 566}`, partida. Os seis singletons de `E-ordensStab` são **exatamente** as seis órbitas com `\|O\| ≤ 8`. É o **achado 2** |
| a lista da linha 233 da saída | contagem por prefixo | 68 rótulos: **31** `A-` e **37** `E-`. É o **achado 3** |
| o efeito, sobre P2, de fechar a lacuna (b) | `node` sobre `alvosPorRotulo`: alvos com **≥ 2** separadores entre os 41 estruturais não vazios, unidos aos 13 de `E-ordensStab` | `124` e `127` (`1,069e-3`). É o que sustenta o **achado 1** |
| a seleção de fontes (pergunta 10) | `bundle/prova-contexto.md` inteiro, `bundle/manifesto.md` e o estado de `T-078` | 12 exclusões, 10 referências não resolvidas; `T-078`, a única tarefa que mediria a lacuna (b), está em `contexto_pronto` e **sem resultado**. Detalhe em *O que não caiu* |
| as propostas (§12 do meu papel) | `outbox/propostas.md` | 7 blocos, 7 `decidido_por`. Nada pendente |

**A lacuna.** Nenhum número está errado, pela sétima vez, e os dois defeitos que a devolução
`000045` nomeou caíram. O que não se sustenta é a **razão publicada** do veredito. A entrega declara
que o corte de "pequena" não está fixado (linhas 970-974) e escreve, na mesma seção, que sob a
partição P2 "a barra do modelo nulo **reprova**", sem condição. As pernas que ela diz fecharem
"as partições em que a perna 1 não alcança" não barram `passou` pelo critério de §1 como está
escrito. O veredito sobrevive, mas sobre um apoio que a entrega tem e não usa como principal.

## Achados

### 1 — `maior` — a perna P2 da disjunção só "reprova" sob o corte que a entrega declara não fixado; acima de `0,0415` ela passa a aprovar, e a perna 2, que deveria cobrir esse caso, não barra um critério existencial

**O que a entrega escreve.**

- **Linhas 970-974**, o corte: *"O corte de 'pequena' que a última coluna usa não é fixado por esta
  entrega […] sob um corte de `0,05`, por exemplo, `3,867e-2` e `0,0415` também sairiam
  'pequena'."*
- **Linhas 228-231** (resumo) e **990-993** (§8), P2 sem condição: *"Sob o estrato 2 pré-registrado
  a barra não é degenerada e é exatamente ela que impede […] ali a condição 2 é **reprovada**"* e
  *"na única em que não é […] a barra do modelo nulo **reprova** e nem se chega a `passou`"*.
- **Linhas 979-980**: *"o veredito `inconclusivo` não cai — e não cai sob nenhuma das três
  partições"*.
- **Linhas 995-997**: *"As pernas 2 e 3 (§0.2) essas sim valem sob qualquer partição […] e são elas
  que fecham as partições em que a perna 1 não alcança."*
- **Linhas 1053-1056**, perna 2: *"Um `L` que não esgota não autoriza `passou` nem dispara o
  critério de morte, que fala em 'esgotados os rótulos'"*.

**O que medi, e é conta sobre o que a entrega já publica.** Sob qualquer corte acima de `0,0415`,
e o `0,05` que a própria linha 972 oferece é um deles, a partição P2 dá, para `E-ordensStab`:

| condição de §1 (linhas 379-380) | P2, estrato 2 pré-registrado em §1.1 | fonte |
|---|---|---|
| 1 — `n_real ≥ 1` | `n_real = 3`, e `E-ordensStab` separa o alvo verdadeiro | saída linhas 144, 176, 268 |
| 2 — fração nula pequena | `3,867e-2` pelo censo e `0,0415` pelo sorteio: **pequena** sob esse corte | linhas 248 e 191 |
| 3 — não ser função de `T_O` | é do estrato 2, e a própria entrega recusa que a condição 3 o elimine | resultado linhas 713-717 |

A barra aí **não** é degenerada (`max_exato = 9 > n_real = 3`, 4.592 alvos a alcançam), e a
partição é **pré-registrada** (§1.1). A perna 1 não opera, e isso é a própria entrega que diz
(linhas 1042-1052). Então, sob esse corte, o que resta contra `passou` são as pernas 2 e 3, e:

- **a perna 2 não barra `passou`.** O critério de sucesso de §1 é **existencial** (*"apoiada se
  **existir** rótulo com…"*) e é avaliado sobre *"o conjunto `L` fixado antes de olhar"* (linha
  377). Um membro de `L` que cumpra as três condições basta, e fixar `L` antes é exatamente o que
  torna a incompletude irrelevante para ele. *"Esgotados os rótulos"* é palavra do **critério de
  morte**, não do de sucesso. A perna 2 barra `falhou` e barra uma afirmação de exaustão. Nenhuma
  das duas está em jogo aqui;
- **e fechar a lacuna que a perna 2 nomeia empurra P2 para "pequena", não para longe dela.** A
  classe de conjugação do estabilizador, ou o seu tipo de isomorfismo, que é a lacuna (b) de §3.1,
  **refina** `E-ordensStab`: subgrupos conjugados, e também grupos isomorfos, têm o mesmo
  multiconjunto de ordens de elemento. Todo refinamento de um rótulo que separa o alvo também o
  separa. Acrescentado ao estrato 2, esse rótulo levaria `n_real` a **4** e exigiria de cada alvo
  **dois** separadores não vazios. A nova partição fica, então, entre dois limites que medi:
  contém os `124` alvos com ≥ 2 separadores entre os 41, mais os 13 de `E-ordensStab` (**127**,
  `1,069e-3`), e está contida nos 4.592 de P2. A fração só pode **cair**, de `3,867e-2` até, no
  mínimo, `1,069e-3`. É conta de conjuntos sobre o censo congelado, e não medição da classe de
  conjugação, que ninguém fez (`T-078`);
- **a perna 3 não é condição de §1.** *"Não em mecanismo demonstrado"* é verdade, mas §1 não exige
  mecanismo, e *"coincidência de cardinalidade"* é o achado 2.

**O que isto invalida, e em que direção.** **Não invalida o veredito.** `inconclusivo` se sustenta
por uma razão que a entrega **já escreve** e não usa como principal: o pré-registro não decide a
condição 2. As duas leituras pré-registradas de `L` discordam (linhas 976-979, `OP-653`), e o
corte que as classificaria não existe em fonte nenhuma (linhas 970-974, `OP-686`). Critério
indecidível como está escrito dá `inconclusivo`, e isso vale sob qualquer corte. O que cai é o
**escopo** de três frases: *"não cai sob nenhuma das três partições"* como resultado da
disjunção; *"a barra reprova"* sob P2 sem a condição do corte; e as pernas 2 e 3 como o que
*"fecha"* as partições em que a perna 1 não alcança. Por isso `maior`, e não `bloqueante`.

**Divergência declarada contra `RC-T-077-r5` achado 3.** Aquele parecer escreve que, *"com um corte
declarado em `5e-2`"*, a entrega *"ainda assim recusaria `passou` pela perna 1"*. Sob `5e-2` a
partição que importa é P2, e ali a perna 1 não opera, como o achado 2 do mesmo `r5` estabeleceu.
E diverjo de `r3`, `r5` e `r6`, que aceitaram as pernas 2 e 3 como independentes da leitura. Elas
são independentes, sim, mas a 2 não é barra para `passou`, e a 3 não é condição de §1.

**Menor conserto.** Nenhuma medição nova, e não escrevo a redação substituta. O mínimo é: (a) onde
o texto afirma que sob P2 a barra "reprova" (linhas 228-231 e 990-993), dizer que isso vale **sob o
corte que a coluna usa** e que se inverte acima de `0,0415`, como a linha 972 já admite; (b) não
apresentar a perna 2 como barra para `passou` sem derivar como a incompletude de `L` afeta um
critério existencial avaliado sobre `L` fixo; (c) dizer qual razão carrega o veredito sob
qualquer corte. Onde o texto for registro datado, a errata ao lado, como a entrega já faz.

### 2 — `menor` — a perna 3 chama de "coincidência de cardinalidade" o que o censo mede como o eixo de tamanho com um único empate desfeito

**O que a entrega escreve.** Linha **828** (A2): *"A separação repousa inteiramente nessa
coincidência de cardinalidade, e é isso que o censo quantifica em `13/118.755`"*. Linha **1061**
(perna 3): *"A separação repousa numa coincidência de cardinalidade, não em mecanismo
demonstrado."*

**O que medi**, por `node` sobre as funções de rótulo do módulo, nas 29:

- as fibras de `E-ordensStab` são **idênticas** às de `E-tamanho` com a única fibra de duas órbitas
  de `E-tamanho`, `{28, 566}`, partida em duas (`true`, comparação exaustiva das fibras);
- os seis singletons de `E-ordensStab` (`28, 221, 226, 550, 563, 566`) são **exatamente** as seis
  órbitas com `|O| ≤ 8` (tamanhos `6, 8, 4, 1, 2, 6`). Nas outras 23, `E-ordensStab` é `E-tamanho`
  reescrito: `"1"` ↔ `|O| = 48`, `"1,2"` ↔ `24`, `"1,2,2,2"` ↔ `12`;
- dos 41 rótulos estruturais não vazios, só **três** refinam `E-tamanho` (`E-tamanho`,
  `E-stabOrdem`, `E-ordensStab`), e só `E-ordensStab` parte `{28, 566}`. Outros **26** dos 41
  distinguem a 28 da 566, mas nenhum deles refina o tamanho.

Logo, nas 29, **`E-ordensStab` separa a família B se e só se B está contida nas seis órbitas de
`|O| ≤ 8`**. O censo `13` conta as uniões de fibras de uma **refinação da partição por tamanho**, e
a raridade `1,095e-4` é a de B ser 5 das 6 menores órbitas. É o eixo da anomalia A2 de T-075
(tamanho), mais **um** bit: o que separa a 28 da 566.

**Por que isto é achado.** "Coincidência" nomeia acaso, e o mesmo documento mede o evento como raro
sob o nulo (`1,095e-4` por rótulo, `3,200e-4` na união restrita, linhas 595 e 662). O conteúdo que
a medição dá é outro: o separador estrutural que sobrevive é o tamanho com um empate desfeito. A
entrega **tem** as duas metades desse fato. A2 diz que a 28 contra a 566 é *"só por isso que
`E-ordensStab` separa e `E-stabOrdem` não"* (linha 822), e §8 item 3 diz que a 566 *"o força a ser
tão fino"* (linhas 1089-1095). Mas ela não junta as duas, e rotula o resultado com a palavra que
elas contradizem. Isso importa porque o **objetivo** da `tarefa.md` exclui justamente o tamanho
(*"e não por tamanho nem por grau"*), e a relação do único separador com essa exclusão é a
pergunta que a perna 3 existe para responder. Não respondo por ela.

**O que isto invalida.** Nada do veredito e nenhum número. Invalida a palavra *"coincidência"* nas
linhas 828 e 1061.

**Menor conserto.** Nenhuma medição nova. A perna 3 e o fecho de A2 dizerem o que as fibras mostram,
e a entrega tirar disso a consequência que julgar, sem que eu a escreva.

### 3 — `menor` — §8 item 2 conta "mais 39" rótulos estruturais mudos no nulo sorteado, e a linha que ela cita lista 37; A4 chama de "colunas" das tabelas de T-053 um rótulo que é derivado da máscara

**O que a entrega escreve.** Linhas **1087-1088**: *"mais 39 rótulos estruturais não separam
**nenhum dos 2.000 nulos sorteados** (§4, lista da linha 233 da saída)"*.

**O que medi.** A linha 233 da saída congelada lista **68** rótulos, dos quais **37** com prefixo
`E-` e **31** com `A-` (`31 + 37 = 68`, igual à linha 232). Os 37 incluem `E-grau` e `E-tamanho`,
que o item 1 imediatamente acima já trata. Então são **37** no total, ou **35** além do item 1, e
nenhuma das duas leituras dá 39. Conferido pelo bloco 3: só **seis** rótulos do estrato 2 aparecem
com separação ou taxa nula positiva (`E-rep`, `E-perfilLocalCanon`, `E-nAvsNE`, `E-suporteVsNE`,
`E-aCanon`, `E-ordensStab`, linhas 196-231), e `43 − 6 = 37`.

**E, na mesma família de contagem**, A4 (linhas **855-860**) intitula *"31 dos 104 rótulos são
**colunas** constantes"* e fecha que isso *"é observação sobre o que as tabelas de T-053 conseguem
e não conseguem distinguir"*. Dos 31, **30** vêm das tabelas (A)/(B): as 28 colunas homônimas mais
`A-livres` e `A-coef5`. O 31º é `E-eVazio`, rótulo do estrato 2 derivado da máscara, que não é
coluna de tabela nenhuma. A correção de §3 desta volta (linhas 456-463) já faz essa divisão, e A4
não a acompanhou.

**Por que registro.** São números sem fonte que a sua fonte citada desmente, e passaram pela
varredura *"fora da família"* desta volta (§0.5), que conferiu §3, §4 e A4 e não §8 item 2. É a
mesma anatomia que `OP-708` mede.

**O que isto invalida.** Nada do veredito e nenhuma conclusão.

**Menor conserto.** Trocar o 39 pelo número que a linha 233 sustenta, dizendo se conta ou não os
dois do item 1, e fazer A4 dizer que um dos 31 não é coluna.

## Explicação rival

**A mais barata para o único separador estrutural sobrevivente, e ela não foi excluída — foi quase
dita.** B são 5 das 6 menores órbitas (`|O| ≤ 8`), e `E-ordensStab` é injetivo exatamente nessas
seis e igual ao tamanho nas outras 23. Qualquer rótulo com essas duas propriedades separaria B, e
a raridade `13/118.755` mede o eixo de tamanho, não o tipo de estabilizador. Essa rival **não
ameaça** o veredito `inconclusivo`: ela o reforça, e é por isso que o achado 2 é `menor`. O que ela
ameaça é a leitura da perna 3.

**A rival que construí contra o meu achado 1, e por que não se sustenta.** *"O corte natural é
abaixo de `3,867e-2` porque a própria entrega classifica assim, e 'pequena' em contexto de 41
rótulos exige algo como `1e-3`."* Pode ser. Mas nenhuma fonte o fixa, a entrega declara que não o
fixa (linhas 970-974) e oferece `0,05` como corte possível. Sob o corte que ela mesma admite, a
frase *"a barra reprova"* é falsa, e o que ela diz fechar esse caso não fecha. A rival só salvaria
a frase fixando o corte depois de ver as frações, que é o vício que a entrega recusa na linha 974.

**A rival que construí contra o meu achado 1, de outro lado: "a perna 2 é sobre look-elsewhere, não
sobre existência".** Se o argumento fosse que um `L` maior aumentaria a fração nula e a condição 2
ficaria mais difícil, a perna 2 seria barra. A conta mostra o contrário na direção que a entrega
nomeia: acrescentar a lacuna (b), que refina o separador, leva a fração de `3,867e-2` para no
máximo ela mesma e no mínimo `1,069e-3`. Um rótulo que **não** separe B alargaria a união, e aí a
fração subiria. O efeito depende de quais rótulos entram, e a entrega não deriva nenhum. Sem
derivação, a perna 2 não é barra.

## O que não caiu

- **a medição reproduz e os pinos batem.** Exit 0, `diff` vazio, 0 `FALHA`; `sha256` do script, da
  saída e de `propostas.md` iguais aos de §0.1 e ao evento `000045`;
- **o ground truth apareceu no output** (linhas 16 e 377, `ground_truth_ok=true`), com a checagem de
  constância de rótulo dentro da órbita (linha 17);
- **os dois consertos da 7ª passagem entraram, e conferi os dois.** Título de A3 (linha 831) contra o
  bloco 4 e contra a minha disjunção nas 36; contagem por partição em §8 e no resumo, com os
  conjuntos encaixados `1 ⊂ 38 ⊂ 4592` medidos por mim. `RC-T-077-r6` está **resolvido** nesta
  rodada, e `RC-T-077-r4`, cujos três achados conferi caídos no texto atual, também;
- **a correção fora da família de §3 está certa**: 28 colunas homônimas constantes, 31 rótulos
  constantes ao todo;
- **a disjunção, como disjunção, está certa** sob o corte que a coluna usa: P1 degenerada, P3
  pós-medição, P2 reprovada. O achado 1 é sobre ela ser apresentada como incondicional;
- **o gate de tautologia não se aplica**, porque não há fórmula fechada subindo a R2+. E a leitura de
  circularidade do estrato 1, junto com a recusa de tratar o `1,095e-4` do estrato 1 como evidência
  por causa de `R-13` (§7), é exatamente o que o gate existe para forçar;
- **pergunta 9**: a entrega não afirma ausência sobre corpo não lido. §3.1 declara `L` incompleto e
  nomeia as três lacunas, §9 atribui o portão de precedência à montagem e recusa ler ausência de
  precedente como originalidade, e §7 cita `R-13` pela linha **233** conferida;
- **pergunta 10**: conferi as 12 exclusões e as 10 referências não resolvidas de
  `bundle/prova-contexto.md`. As tabelas CSV e o código de T-053 entram **verbatim** nos blocos
  (A)-(I), (L), (M). Os `hist_sinais_p*.csv` caem na lacuna (c), declarada, e mais rótulos só
  enfraqueceriam uma exaustão que a entrega não afirma. A única fonte que mediria a lacuna (b) seria
  um resultado de `T-078`, que está em `contexto_pronto` e sem outbox de resultado. Nenhuma exclusão
  mede o mesmo objeto por outro caminho;
- **rigor R2** é o teto certo: uma configuração, uma escala, dado congelado;
- **nada foi promovido**, nenhuma escrita fora da `outbox/`, `fontes-legadas/` intocada, e as 7
  propostas estão decididas.

**O que segue vivo dos pareceres anteriores, e não fecho.** `RC-T-077-r2` achado 4: §10 continua
sem citar `OP-636` (`grep OP-636` sobre a outbox devolve vazio). `RC-T-077-r3` achado 3: a linha
**703-704** ainda escreve *"e é este o número comparável"*, com artigo definido. `RC-T-077-r5`
achado 3: o corte está declarado como não fixado, mas não nomeado, e o meu achado 1 é a
consequência de veredito dele. Nenhum dos três é `bloqueante`.

## Oportunidades

- **Não abro oportunidade nova.** O lado do instrumento do achado 1 é o corte não definido
  (`OP-686`) e as duas leituras de `L` (`OP-653`), as duas `aberta`. O lado desta entrega é prosa
  de razão, alcançável dentro da própria `outbox/`. O achado 3 é mais um caso da classe que `OP-708`
  mede (a varredura de uma volta de conserto ancorada no que foi nomeado). Registro aqui, para quem
  julgar `OP-708`, que ele sobreviveu inclusive a uma varredura declaradamente fora da família;
- **para `T-078`**, que é quem vai medir a lacuna (b): o achado 1 mostra que um rótulo que refine
  `E-ordensStab` leva a fração do estrato 2 **para baixo**, a no mínimo `1,069e-3`. Uma varredura
  que acrescente refinamentos do separador ao mesmo `L` agregado verá o agregado melhorar por
  construção, a mesma anatomia de `OP-653`. O critério de morte da proposta que a criou já pede taxa
  **por rótulo**, o que evita isso. Não é conserto desta entrega.

## Anexo — como reproduzir este parecer

De `research/tarefas/T-077/`:

- **reprodução e pinos:** `node outbox/codigo/analise.js > /tmp/s.txt`,
  `diff outbox/tabelas/saida_analise.txt /tmp/s.txt` (vazio), `grep -c FALHA` (0), e `sha256sum` de
  `outbox/codigo/analise.js`, `outbox/tabelas/saida_analise.txt`, `outbox/resultado.md`, que devolve
  `8264a0f7…`, `67acced1…` e `a640831e…`;
- **achado 1, as frases:** `grep -n -E "sob um corte de|exatamente ela que impede|não cai sob nenhuma|essas sim valem|que não esgota|apoiada se existir" outbox/resultado.md`;
- **achado 1, os limites da nova P2:** com `A = require("./outbox/codigo/analise.js")`, tome os 41
  estruturais não vazios, conte por alvo quantos o separam, e compare `|{≥ 1}| = 4592`,
  `|{≥ 2}| = 124` e `|{≥ 2} ∪ alvosPorRotulo.get("E-ordensStab")| = 127`;
- **achado 2:** agrupe as 29 por `JSON.stringify(l.fn(id))` para `E-ordensStab` e `E-tamanho`,
  parta a fibra `{28, 566}` de `E-tamanho` e compare os dois conjuntos de fibras (idênticos); os
  singletons de `E-ordensStab` contra `A.est.get(id).tam ≤ 8` (as mesmas seis órbitas);
- **achado 3:** `awk 'NR==233' outbox/tabelas/saida_analise.txt`, separe por vírgula e conte
  prefixos `E-` (37) e `A-` (31).

## research/revisoes/RC-T-077-r8-a-varredura-da-8a-passagem-declara-que-nao-sobrou-afirmacao-.md

---
id: RC-T-077-r8
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-077
ator: sub-agente-3-r
severidade: maior
estado: aberta
origem: T-077 reentrega da 8a passagem, 2026-09-10, apos a devolucao formal 000051
criado_em: 2026-09-10T23:00:27-03:00
atualizado_em: 2026-09-10T23:00:27-03:00
---

# RC-T-077-r8 — a varredura da 8a passagem declara que nao sobrou afirmacao sem a condicao do corte, e a secao 5.3 ainda diz que 3,87 por cento nao e pequeno

## Contrato e execução

**O que a entrega promete afirmar.** Que a partição 24/5 das 29 órbitas sobreviventes de T-053
não fica determinada por nenhum rótulo por órbita não circular da enumeração, com veredito de
execução `inconclusivo`, rigor R2 e nada promovido. Esta é a **oitava** passagem do executor
(`agente-2`), a que consertou os quatro defeitos formais da devolução `000051`.

**O que julgo.** O mérito da cópia no disco,
`outbox/resultado.md@sha256 6b3117f5756db3ef29513f3970be25631b0aa5c046d495bba52f2d601180ceba`
(1327 linhas). Todas as coordenadas abaixo são dessa cópia. Não julgo rito, que é do integrador.
Postura: refutar.

**O que refiz por conta própria antes de escrever.**

| o que refiz | rota | resultado |
|---|---|---|
| a saída congelada reproduz | `node outbox/codigo/analise.js`, `node v26.7.0` | exit 0, `diff` **vazio** contra `outbox/tabelas/saida_analise.txt`, `grep -c FALHA` = **0** |
| os pinos | `sha256sum` | `analise.js` `8264a0f791d8…`, saída `67acced16292…`, `propostas.md` `e71765e641e5…`: batem com §0.1 e §0.6; `resultado.md` `6b3117f5…` bate com o evento `000054` |
| defeito 1 da devolução (§8 item 2) | linha 233 da saída, separada por vírgula | **68** nomes, **37** `E-` e **31** `A-`. O "37, ou 35 além do item 1" de §8 item 2 (linhas 1216-1221) confere |
| defeito 2 (A4) | `node` sobre `L[i].fn` nas 29 | **31** constantes: 28 com a regra "constante nas 29", `A-livres` e `A-coef5` (saída linhas 47 e 54, regras que não declaram constância) e `E-eVazio`; mínimo de `nE` nas 29 = **1**. A4 (linhas 952-971) confere |
| defeito 3 (§2) | leitura de `analise.js` linhas 286-300 e 344-384 | `const chaves` tem **31** entradas; `stabS4Ordem`, `tam`, `grau`, `rep` fora delas; a divisão 5 + 7 de §2 (linhas 506-523) confere com o campo que cada rótulo lê |
| defeito 4 (condição do corte) | leitura das coordenadas que a devolução nomeou | entrou no resumo (238-244), em §8 (1081-1122) e na perna 1 (1175-1181). **Faltou em três lugares** de texto corrente: é o **achado 1** |
| as fibras de `E-ordensStab` contra as de `E-tamanho` | `node` sobre as funções de rótulo do módulo | fibras de `E-ordensStab` `[1,5,14,4,1,1,1,1,1]`, singletons `{28,221,226,550,563,566}`; iguais às de `E-tamanho` com a única fibra dupla `{28,566}` partida (`true`); as seis singletons são exatamente as seis órbitas com `\|O\| ≤ 8` (tamanhos `6,8,4,1,2,6`). Confirma `RC-T-077-r7` achado 2 por rota própria |
| os conjuntos encaixados | `node` sobre `alvosPorRotulo` | censo de `E-ordensStab` = **13**, contém o alvo verdadeiro; união restrita a censo `≤ 13` = **38**, e os 13 estão **dentro** dela; união dos 41 = **4.592**. Logo `1 ⊂ 13 ⊂ 38 ⊂ 4.592` |
| quem separa o alvo verdadeiro | idem | **33** rótulos; no estrato 2, `E-rep`, `E-ordensStab`, `E-perfilLocalCanon`. Base do **achado 2** |
| a seleção de fontes (pergunta 10) | `bundle/prova-contexto.md` §Exclusões e §Referências não resolvidas; estado de `T-078` | 12 exclusões e 10 referências não resolvidas, nenhuma mede o mesmo objeto por outro caminho; `T-078` segue `contexto_pronto`, sem outbox |
| as propostas (§12 do meu papel) | `outbox/propostas.md` | 7 blocos, 7 `decidido_por`. Nada pendente |

**A lacuna.** Nenhum número está errado, pela oitava vez, e os quatro defeitos que a devolução
`000051` nomeou caíram onde ela os nomeou. O que não se sustenta é a afirmação de completude da
própria volta: §0.6 (linhas 424-429) declara que a varredura não achou, **em texto corrente**,
outra afirmação sobre P2 sem a condição do corte, e §5.3 — a seção para onde §8 manda o leitor
**antes** (linha 1133, *"leia §5.3 antes deste parágrafo"*) — ainda afirma sem condição que a
fração de P2 **não é pequena**. É a anatomia que `OP-708` mede, pela terceira volta seguida.

## Achados

### 1 — `maior` — três frases de texto corrente classificam P2 sem a condição do corte, e §0.6 declara que não sobrou nenhuma

**O que a entrega escreve.**

- **Linha 712** (§5.3, texto corrente, sem errata ao lado): *"**3,87 % não é pequeno**, e a redução
  de `L` que produz esse número é decisão minha, pós-medição"*.
- **Linhas 791-792** (§5.3, fecho da decomposição, na primeira pessoa do presente): *"a frase que
  sustento é: **sobre o `L` reduzido, o rótulo estrutural achado NÃO é estrutura pelo agregado que
  a condição 4 manda comparar**"*. *"Não é estrutura"* é a sentença que o passo 4 do bundle
  (`bundle/instrucoes.md` linha 152) manda escrever quando a fração **não** é pequena: é a mesma
  classificação de P2, com a palavra do bundle.
- **Linhas 1140-1142** (§8): *"a fração é `8,421e-6`, **pequena**, e a condição 4 do bundle não
  dispara; **sob essa leitura, e só sob ela**, as três condições de §1 seriam satisfeitas por
  `E-ordensStab`"*. Seis linhas abaixo, no mesmo parágrafo (1146-1148), a entrega escreve que sob
  corte acima de `0,0415` a condição 2 *"seria"* satisfeita também sob a estratificação — isto é,
  que **não** é "só sob ela".
- **Linhas 424-429** (§0.6), a afirmação de completude: *"A segunda não achou, em texto corrente,
  outra afirmação de que P2 reprova sem a condição do corte"*, com a expressão regular
  `reprova|n[ãa]o satisfeita|lados opostos|respostas opostas|discordam|nenhuma das tr[êe]s parti`.

**O que medi.** As três frases dependem do corte que a própria entrega declara não fixado (linhas
1081-1085, `OP-686`): sob o `0,05` que a linha 1083 oferece, `3,867e-2` **é** pequeno, o passo 4
**não** manda escrever "não é estrutura", e as três condições de §1 são satisfeitas por
`E-ordensStab` sob P1 **e** sob P2, como as linhas 1113-1119 dizem. A expressão regular de §0.6 não
alcança nenhuma das três: `grep -n -iE "reprova|n[ãa]o satisfeita|lados opostos|respostas opostas|discordam|nenhuma das tr[êe]s parti"`
não devolve as linhas 712, 792 nem 1141. A varredura foi ancorada no vocabulário da devolução
(*reprova*, *não satisfeita*), e as três frases dizem a mesma coisa com as palavras *pequeno*,
*estrutura* e *só*.

**Por que `maior`, e não `menor`.** Porque o conserto do defeito 4 existe para que o documento
pare de afirmar como fato uma classificação que depende de parâmetro não fixado, e §5.3 é onde o
número de P2 é apresentado primeiro e para onde §8 remete o leitor. Um leitor que siga a ordem que
a própria entrega recomenda encontra `"3,87 % não é pequeno"` sem condição antes de encontrar a
condição. E a afirmação de completude de §0.6 é falsa como escrita, na volta que existe para
consertar exatamente essa família. É defeito de escopo, não de número.

**O que isto invalida.** **Não invalida o veredito** `inconclusivo`. Invalida o escopo das três
frases e a afirmação de completude de §0.6.

**Menor conserto.** Nenhuma medição nova, e não escrevo a redação. O mínimo é pôr a condição do
corte nas linhas 712, 791-792 e 1141 (onde for registro datado, errata ao lado, como a entrega já
faz), e corrigir a afirmação de §0.6. Para a próxima varredura: procurar pela **propriedade** —
toda classificação de `3,867e-2` ou `0,0415` como pequena ou não pequena, e toda consequência
dela (*"é estrutura"*, *"não é estrutura"*, *"só sob"*, *"dispara"*) —, não pelo vocabulário de
quem devolveu.

### 2 — `menor` — §8 elimina `E-rep` e `E-perfilLocalCanon` pela condição 2 lida **por rótulo**, e avalia `E-ordensStab` só pelas leituras **sobre `L`**; a leitura por rótulo de `E-ordensStab` falta na tabela e na disjunção

**O que a entrega escreve.** Linhas **1019-1020**: *"A terceira elimina os 30 do estrato 1. A
**segunda** também elimina `E-rep` e `E-perfilLocalCanon`."* Linhas **1028-1029**: *"Quem os barra é
a **segunda** condição, a fração nula: eles separam **todos** os 118.755 alvos, taxa exata
`1,000`"*. Em seguida (1032-1035): *"Resta `E-ordensStab`, e o pré-registro não decide sozinho se a
segunda condição o barra"*, e a tabela de §8 (1063-1069) avalia a condição 2 por **três** partições,
todas agregadas sobre `L` ou sobre um estrato.

**O que medi.** A condição 2 de §1 (linhas 449-450) é *"fração de alvos nulos com contagem
`≥ n_real` pequena"*: `contagem` e `n_real` são contagens de rótulos, logo a fração é propriedade
de `L` (ou do estrato), a mesma para todo rótulo dele. Sob essa leitura ela **não** separa
`E-rep` de `E-ordensStab`:

- sob **P1** (`L` literal, `8,421e-6`), a condição 2 é satisfeita para `L` inteiro, e `E-rep` e
  `E-perfilLocalCanon` — que separam o alvo verdadeiro (medi: estão entre os 33, e são 2 dos 3 do
  estrato 2) e não são função de `T_O` — satisfazem as três condições tanto quanto
  `E-ordensStab`;
- sob **P2** com o corte da coluna, a condição 2 reprova o estrato inteiro, `E-ordensStab`
  incluído, e *"resta `E-ordensStab`"* não segue.

O que elimina os dois injetivos na linha 1028 é a **taxa exata por rótulo** (`1,000`), outra
estatística. Aplicada a `E-ordensStab`, ela dá `1,095e-4` (tabela de §5.3, linha 686; saída linha
268), valor que a própria entrega já usa como o da condição 2 na linha 852. Sob **todo** corte do
intervalo que a coluna de §8 usa (entre `3,200e-4` e `3,867e-2`, linhas 1081-1083), `1,095e-4` é
"pequena", e a leitura não é degenerada: **13** alvos, não 1. Esse conjunto de 13 é uma quarta
partição, encaixada entre as publicadas (`1 ⊂ 13 ⊂ 38`, medi), e não aparece na tabela nem na
disjunção de 1101-1109, que afirma cobrir "as três partições".

**O que isto invalida.** **Nada do veredito**: a taxa por rótulo não é a estatística do passo 4
do bundle (linha 152, agregada), e sob P1, onde os injetivos sobrevivem, a perna 1 (barra
degenerada) já recusa `passou`. O que cai é a cadeia *"a segunda elimina os injetivos, resta
`E-ordensStab`"*: ela troca de leitura da condição 2 entre uma frase e a seguinte. A redação veio
de `RC-T-077-r2` achado 2, que a sugeriu; registro a origem porque o defeito não é do executor
sozinho.

**Menor conserto.** Dizer por qual leitura os dois injetivos saem — a taxa por rótulo, que não é a
pré-registrada, ou a vacuidade medida em §4, que não é condição de §1 —, e, se a taxa por rótulo
for mantida como razão, pôr a de `E-ordensStab` (`1,095e-4`, 13 alvos) na tabela de §8 com a
proveniência dela.

### 3 — `menor` — §5.3 ainda apresenta os 4.592 alvos como produto só da redução pós-medição, e §8 declara essa frase corrigida

**O que a entrega escreve.** Linhas **712-713**: *"a redução de `L` que produz esse número é
decisão minha, pós-medição — **não exigência do texto pré-registrado**"*. Linhas **732-739**: *"os
3,87 % vêm de um `L` reduzido depois da medição [...] Mas é escolha do executor, feita depois de
ver o resultado"*. Nenhuma errata ao lado.

**O que §8 escreve sobre a mesma frase.** Linhas **1071-1074**: *"não é preciso reduzir `L` para
chegar a esse número — a estratificação de §1.1 já chega, e ela é pré-registrada"*. Linhas
**1136-1140**: *"essa é uma origem do número, não a única [...] Dizer que os 3,87 % são de origem
pós-medição, e só disso, é o que a tabela de §8 acima corrige."*

**O que medi.** Só leitura: a correção de 2026-09-09 (devolução `000033`, defeito 2) entrou em §8
e no resumo e não chegou ao parágrafo de §5.3 que ela corrige, embora §8 remeta a ele
(linha 1133). O conjunto é o mesmo nos dois caminhos — a entrega o mediu (`idênticos = true`,
linhas 1049-1051) e eu não refiz esse ponto além de conferir `|P2| = 4.592` pela união dos 41.

**O que isto invalida.** Nada do veredito e nenhum número. Deixa §5.3 afirmando sobre a
proveniência de P2 o contrário de §8, e a proveniência de P2 é o que decide a disjunção.

**Menor conserto.** Errata datada ao lado das linhas 712-713 e 732-739, remetendo à tabela de §8.

## Explicação rival

**A mais barata para o único separador estrutural sobrevivente não foi excluída, e reforça o
veredito.** Refiz as fibras: `E-ordensStab` é `E-tamanho` com a única fibra dupla `{28, 566}`
partida, e é injetivo exatamente nas seis órbitas com `|O| ≤ 8`, das quais cinco são a família B.
Qualquer rótulo com essas duas propriedades separaria B, e a raridade `13/118.755` mede o eixo de
tamanho mais um bit. É o que `RC-T-077-r7` achado 2 registra, e as linhas 925 e 1190 ainda chamam
isso de *"coincidência de cardinalidade"*. Não é achado meu, porque é dele e segue aberto.

**A rival contra o meu achado 1: "as frases de §5.3 já estão implicitamente sob o corte da coluna,
porque §8 declara o corte".** Não se sustenta pelo critério que a própria entrega fixou: §0.6 e as
linhas 1121-1122 dizem que a volta tira do texto corrente **toda** afirmação sem a condição, e a
linha 1141 contradiz a 1147 dentro do mesmo parágrafo. Implícito não é o padrão que a volta adotou.

**A rival contra o meu achado 2: "os injetivos saem pela condição 2 sob P2 com o corte da
coluna".** Sob essa leitura saem **junto** com `E-ordensStab`, porque a fração é do estrato, e a
frase seguinte (*"resta `E-ordensStab`"*) cai. E a própria linha 1028 dá como razão a taxa exata
`1,000`, que é por rótulo.

## O que não caiu

- **a medição reproduz e os pinos batem**: exit 0, `diff` vazio, 0 `FALHA`; `sha256` de
  `analise.js`, da saída, de `propostas.md` e do próprio `resultado.md` iguais aos publicados;
- **os quatro consertos da devolução `000051` entraram onde ela os nomeou, e conferi os quatro**:
  37/35 contra a linha 233; os 31 constantes de A4 divididos em 28 + 2 + 1; as 31 chaves e os 12
  rótulos fora delas em §2; a condição do corte no resumo, em §8 e na perna 1;
- **o veredito `inconclusivo` se sustenta.** Pela minha leitura, a razão que vale sob **qualquer**
  corte é a que `RC-T-077-r7` achado 1 aponta: o critério de sucesso pré-registrado usa "pequena"
  sem valor (bundle linha 152, §1 linhas 448-450), e a única leitura pré-registrada não degenerada,
  P2, muda de classificação dentro do intervalo `3,867e-2` a `0,0415` — censo e sorteio da mesma
  partição discordam ali. Critério cujo resultado depende de parâmetro não fixado dá
  `inconclusivo`. Nenhum dos meus achados move isso;
- **o gate de tautologia não se aplica** (nenhuma fórmula fechada sobe a R2+), e o tratamento do
  estrato 1 como circular, com a recusa de ler o `1,095e-4` dele como evidência por causa de
  `R-13` (§7), é o que o gate existe para forçar;
- **pergunta 9**: nenhuma afirmação de ausência sobre corpo não lido. §3.1 declara `L` incompleto
  e nomeia as lacunas, §9 recusa ler ausência de precedente como originalidade, §7 cita `R-13`
  pela linha 233 conferida;
- **pergunta 10**: as 12 exclusões de `bundle/prova-contexto.md` não medem o mesmo objeto por outro
  caminho — `propriedade.md`, normas, histogramas de sinal fora do escopo, o bundle da mãe, o
  código de T-075 que é a mesma implementação (§8 item 1 já o declara), e a própria outbox. A única
  fonte que mediria a lacuna (b) seria um resultado de `T-078`, que segue `contexto_pronto` sem
  outbox;
- **rigor R2** é o teto certo: uma configuração, uma escala, dado congelado;
- **nada foi promovido**, nenhuma escrita fora da `outbox/`, e as 7 propostas estão decididas.

**O que segue vivo dos pareceres anteriores, conferido por mim contra esta cópia.**

- `RC-T-077-r7` (**aberta**, `maior`): achado 1, partes (b) e (c), **de pé**. As linhas 1107-1109
  ainda escrevem que as pernas 2 e 3 *"são elas que fecham as partições em que a perna 1 não
  alcança"*, e a 1201 fecha §8 com *"`inconclusivo` fica, apoiado nelas"*; as linhas 1119-1121, na
  mesma seção, declaram que se isso fecha P2 *"é mérito [...] não o julgo aqui"*. Sob o corte da
  coluna, a própria disjunção (1101-1106) diz o que fecha P2 e P3, e não são as pernas 2 e 3; sob
  corte acima de `0,0415`, a entrega se recusa a afirmar que fecham. Conferi a premissa do
  argumento de `r7`: o critério de sucesso é avaliado *"ao varrer o conjunto `L` fixado antes de
  olhar"* (linha 447), logo a incompletude de `L` não barra `passou` pela letra. Achado 2
  (*"coincidência"*, linhas 925 e 1190) também de pé. Achado 3 caiu;
- `RC-T-077-r3` (**aberta**, `maior`): achado 3 **de pé** em §5.3 — a linha 753 apresenta o recorte
  de censo `≤ 13` sem marca de pós-medição e a linha 795 ainda escreve *"e é este o número
  comparável"*, embora §8 (linha 1069) e o resumo (229-230) já o marquem pós-medição. Achados 1 e 2
  caíram;
- `RC-T-077-r2` e `RC-T-077-r5`: todos os achados caíram nesta cópia, e **resolvi os dois** nesta
  rodada, com o motivo de cada um no próprio parecer. O resíduo de `r5` achado 3 fora das
  coordenadas que ele nomeou é o meu achado 1, não reabertura dele.

## Oportunidades

- **Não abro oportunidade nova.** O lado do instrumento do achado 1 é `OP-686` (corte não
  definido) e `OP-708` (varredura de conserto ancorada no que a devolução nomeou). Registro aqui,
  para quem julgar `OP-708`, a medição desta volta: a varredura publicou a própria expressão
  regular e, ainda assim, deixou três frases da família, porque a expressão enumerava palavras e a
  família é uma **propriedade** (classificar `3,867e-2` sem o corte). Publicar o comando não basta
  quando o comando procura vocabulário;
- o achado 2 é da mesma classe que `OP-653` (a condição 4 agrega sobre `L` e não distingue
  especificidade), vista do outro lado: a entrega usa a leitura agregada para P1/P2 e a leitura
  por rótulo para eliminar os injetivos. Não é conserto desta entrega além do que o achado pede.

## Anexo — como reproduzir este parecer

De `research/tarefas/T-077/`:

- **reprodução e pinos:** `node outbox/codigo/analise.js > /tmp/s.txt`,
  `diff outbox/tabelas/saida_analise.txt /tmp/s.txt` (vazio), `grep -c FALHA /tmp/s.txt` (0), e
  `sha256sum outbox/codigo/analise.js outbox/tabelas/saida_analise.txt outbox/propostas.md outbox/resultado.md`;
- **achado 1:** `grep -n -iE "pequen|n[ãa]o [ée] estrutura|s[óo] sob ela" outbox/resultado.md`
  (712, 792, 1141 entre as ocorrências) e, para mostrar que a varredura de §0.6 não as alcança,
  `grep -n -iE "reprova|n[ãa]o satisfeita|lados opostos|respostas opostas|discordam|nenhuma das tr[êe]s parti" outbox/resultado.md`;
- **achado 2:** com `A = require("./outbox/codigo/analise.js")`, os rótulos com
  `A.alvosPorRotulo.get(id)` contendo `"28,221,226,550,563"` (33; no estrato 2, `E-rep`,
  `E-ordensStab`, `E-perfilLocalCanon`), o censo de `E-ordensStab` (13) e a inclusão dele na união
  dos 21 rótulos estruturais não vazios de censo `≤ 13` (38);
- **fibras (rival):** agrupe as 29 por `JSON.stringify(l.fn(id))` para `E-ordensStab` e
  `E-tamanho`, parta a fibra `{28, 566}` de `E-tamanho` e compare (idênticas); singletons de
  `E-ordensStab` contra `E-tamanho ≤ 8` (as mesmas seis).

## research/revisoes/RC-T-077-r9-a3-e-o-unico-controle-fora-das-29-e-reporta-so-o-binario-nas.md

---
id: RC-T-077-r9
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-077
ator: sub-agente-1-ao
severidade: maior
estado: aberta
origem: T-077 outbox/resultado.md, 9a passagem
criado_em: 2026-09-11T20:19:36-03:00
atualizado_em: 2026-09-11T20:19:36-03:00
---

# RC-T-077-r9 — A3 e o unico controle fora das 29 e reporta so o binario: nas 36 os censos exatos que a entrega nunca computou poem E-rep e E-perfilLocalCanon em taxa 1,000 (376.992 de 376.992) e E-ordensStab em 7,162e-5

## Contrato e execução

**O que a entrega promete.** Que a partição 24/5 das 29 órbitas sobreviventes é determinada por
algum rótulo por órbita da enumeração de T-053, e não por tamanho nem por grau. Veredito
publicado: `inconclusivo`, rigor R2, apoiado em três pernas (§8) — critério de sucesso degenerado
sob o `L` literal, `L` declaradamente incompleto, e explicação de contagem pura para o único
separador estrutural sobrevivente.

**O que eu medi, antes de ler qualquer parecer anterior.** Reproduzi tudo do zero:

| o que conferi | como | resultado |
|---|---|---|
| a saída congelada reproduz | `node outbox/codigo/analise.js`, `node v26.7.0`, exit 0 | `diff` **vazio** contra `outbox/tabelas/saida_analise.txt`; `grep -c FALHA` = **0** |
| o censo de §5.2 está certo | **força bruta independente** sobre as 118.755 combinações, testando disjunção de valores diretamente, sem a identidade de fibras que `analise.js` usa | `n_real = 33`; censo `E-ordensStab` = **13**, `E-tamanho` = **9**, `E-rep` = **118.755**, `E-nAvsNE` = **4.157**; união dos 41 estruturais não vazios = **4.592**; rótulos mudos = **46 de 104**; máximo **33**, alcançado por **1** alvo. **Zero divergências** contra a saída congelada |
| o dado embutido bate com a fonte viva | `TAB_A` de `analise.js` contra `research/tarefas/T-053/outbox/tabelas/gate_orbitas_s1_311.csv`, 11 colunas × 29 órbitas | **0 divergências** |
| a estrutura de fibras que sustenta a perna 3 | recomputei as fibras de `E-ordensStab` nas 29 | `14,5,4,1,1,1,1,1,1`; a família B são **5 dos 6 singletons** e o sexto é a **566**; a regra `\|Stab\| >= 6` vale exatamente nessas 6. Censo `13 = 1 + C(6,5) + 6`. **Confere** |
| a contabilidade de §2 (31 chaves, 12 fora) | `const chaves` em `analise.js` linha 287 contra o campo lido por cada rótulo do estrato 2 | **31 + 5 + 7 = 43**. A lista dos 5 e a dos 7 estão corretas |
| a varredura de completude de §0.7 | rodei a regex publicada e conferi as sete linhas que ela nomeia | **74** linhas, e as 7 restritas (439, 440, 487, 517, 826, 921, 1277) são o que a seção diz que são |

**A lacuna.** A entrega estabelece, como seu próprio instrumento central, que *"separa"* não é
informação sem a **taxa exata**: §4 declara `E-rep` e `E-perfilLocalCanon` **vazios** porque
separam os 118.755, §5.2 constrói o censo exato justamente para isso, e a tarefa filha `T-078`
já carrega esse padrão no critério de morte (*"o censo e obrigatorio porque um rotulo fino o
bastante separa qualquer coisa"*). **A anomalia A3 é o único controle desta entrega fora das 29 —
o 5-contra-31 que a montagem mandou rodar — e é reportada exatamente no binário que a própria
entrega declara incapaz de discriminar.** O censo sobre as 36 nunca foi computado, e ele é uma
função do módulo que a entrega exporta.

## Achados

### 1 — `maior` — A3 põe em pé de igualdade, no único controle fora das 29, um rótulo informativo e dois que separam **todos** os alvos possíveis; a taxa exata sobre as 36 nunca foi medida

**O que a entrega afirma.** §6/A3, título e corpo: *"os três rótulos do estrato 2 que separam nas
29 (`E-rep`, `E-ordensStab`, `E-perfilLocalCanon`) **também separam nas 36** [...] Isso responde a
pergunta que a montagem mandou fazer: os três separam 5 de 31, não apenas 5 de 24."* A frase é
verdadeira e está no bloco 4 da saída congelada (linhas 328-330, `separa_tambem_nas_36=true`
para os três). **Não é isso que eu contesto.**

**O que eu medi.** Estendi às 36 órbitas o **mesmo** censo exato de §5.2 — um rótulo separa um
alvo de tamanho 5 se e só se o alvo é união de fibras inteiras dele —, com `C(36,5) = 376.992`:

| rótulo | separa o alvo verdadeiro nas 36 | alvos que separa | taxa exata sobre 376.992 |
|---|---|---|---|
| `E-rep` | sim | **376.992** | **`1,000e+0`** |
| `E-perfilLocalCanon` | sim | **376.992** | **`1,000e+0`** |
| **`E-ordensStab`** | **sim** | **27** | **`7,162e-5`** |
| `E-stabOrdem` | não | 12 | `3,183e-5` |
| `E-tamanho` | não | 12 | `3,183e-5` |
| `E-grau` | não | 4 | `1,061e-5` |

`E-rep` e `E-perfilLocalCanon` continuam **injetivos** nas 36 (36 fibras de tamanho 1 cada), logo
separam **todo** subconjunto de tamanho 5 das 36. Dizer que eles *"também separam 5 de 31"* tem
exatamente **zero** conteúdo: é verdade para as 376.992 partições possíveis, e seria igualmente
verdade se a família B fosse qualquer outro quinteto. Das fibras de `E-ordensStab` nas 36
(`17,6,5,2,1,1,1,1,1,1`) sai `1 + C(6,5) + C(6,3) = 1 + 6 + 20 = 27`.

**Por que é `maior` e não `menor`.** A3 não é ornamento: é o **único controle fora do conjunto
onde o achado foi descoberto** — o 5-contra-31 que a montagem exigiu, e a única resposta desta
entrega à pergunta *"funciona fora do caso onde foi descoberta?"*. Reportá-lo no binário
reproduz, dentro do controle, exatamente o vício que A1 mede no critério de morte e que §4 mede
em `E-rep`: um rótulo fino o bastante passa em qualquer teste binário. A conclusão
`inconclusivo` **não cai** — nada aqui a move —, mas o escopo declarado de A3 cai de três rótulos
para **um**: o controle fora das 29 discrimina para `E-ordensStab` e não discrimina para os
outros dois, e a entrega não diz isso em lugar nenhum. §4 e §5.3 carimbam `E-rep` e
`E-perfilLocalCanon` como vazios **dentro** das 29 e o rótulo não é transportado para A3.

**Não exijo experimento novo** (papel §10): o número está no módulo que a entrega já exporta,
`A.est36` e `A.FAMILIA_B`, e sai em menos de um segundo.

**Menor conserto.** Acrescentar a A3 a coluna de taxa exata sobre `C(36,5) = 376.992` com os seis
valores acima, e uma frase dizendo que `E-rep` e `E-perfilLocalCanon` são vazios também nas 36,
logo o controle 5-contra-31 discrimina apenas para `E-ordensStab`. Bloco regenerável, rodado de
`research/tarefas/T-077/`, que não abre arquivo nenhum e não remede nada:

```js
const A = require("./outbox/codigo/analise.js"), T = 376992; // C(36,5)
const ids = [...A.est36.keys()], B = new Set(A.FAMILIA_B);
const alvo = ids.map((id, i) => (B.has(id) ? i : -1)).filter((i) => i >= 0);
const censo = (campo) => {
  const v = ids.map((id) => JSON.stringify(A.est36.get(id)[campo]));
  const fib = new Map(); v.forEach((x, i) => { if (!fib.has(x)) fib.set(x, []); fib.get(x).push(i); });
  const tam = [...fib.values()].map((f) => f.length);
  let cnt = 0; const rec = (i, r) => { if (r === 0) return void cnt++; if (i >= tam.length || r < 0) return;
    rec(i + 1, r); if (tam[i] <= r) rec(i + 1, r - tam[i]); }; rec(0, 5);
  const dentro = new Set(alvo), val = new Set(alvo.map((i) => v[i]));
  let sep = true; for (let i = 0; i < ids.length; i++) if (!dentro.has(i) && val.has(v[i])) sep = false;
  return [cnt, sep];
};
for (const c of ["rep", "perfilLocalCanon", "ordensStab", "stabOrdem", "tam", "grau"]) {
  const [n, s] = censo(c);
  console.log(c + " | separa_alvo=" + s + " | censo=" + n + " | taxa=" + (n / T).toExponential(3));
}
```

Saída obtida em `node v26.7.0`, verbatim:

```
rep | separa_alvo=true | censo=376992 | taxa=1.000e+0
perfilLocalCanon | separa_alvo=true | censo=376992 | taxa=1.000e+0
ordensStab | separa_alvo=true | censo=27 | taxa=7.162e-5
stabOrdem | separa_alvo=false | censo=12 | taxa=3.183e-5
tam | separa_alvo=false | censo=12 | taxa=3.183e-5
grau | separa_alvo=false | censo=4 | taxa=1.061e-5
```

**Digo o que este número faz pelo outro lado, para não ser lido como se derrubasse mais do que
derruba:** quantificado, o controle fora das 29 é **levemente mais favorável** ao achado, não
menos — `7,162e-5` nas 36 contra `1,095e-4` nas 29. O defeito é de escopo declarado e de
instrumento, não de direção do resultado. E `E-stabOrdem` e `E-tamanho` seguem com censo
**idêntico** (12) também nas 36, o que confirma por fora a identidade de eixos que A2 declara.

### 2 — `menor` — os cinco controles positivos de §0.7 não são reproduzíveis por um comando só: nenhuma unidade devolve os cinco números publicados

**O que a entrega afirma.** §0.7 fecha a varredura de completude com *"**Controles positivos, um
por classe de grafia, todos reencontrados** — `não satisfeita` (til) **6**, `só sob ela` (agudo)
**4**, `três` (circunflexo) **67**, `rotulos` (sem acento) **8**, `3,867e-2` (numérica) **30**.
Controle que não reaparecesse invalidaria o negativo"*. O único comando de contagem que a seção
publica é `grep -n -iE`, e o total de **74** é contagem de **linhas**.

**O que eu medi**, sobre a cópia final de `outbox/resultado.md` (1.466 linhas, 0 bytes `CR`
conferidos em Python):

| controle | declarado | `grep -c -F` (linhas) | ocorrências (`grep -o -F` + `wc -l`) |
|---|--:|--:|--:|
| `não satisfeita` | 6 | 6 | 6 |
| `só sob ela` | 4 | 4 | 4 |
| `três` | **67** | **65** | 67 |
| `rotulos` | 8 | 8 | 8 |
| `3,867e-2` | **30** | 30 | **32** |

Por linha, `três` dá **65** e não 67; por ocorrência, `3,867e-2` dá **32** e não 30. **Nenhuma
das duas unidades devolve os cinco números publicados**, e a seção não diz qual usou.

**Por que importa, e por que é `menor`.** O bloco de controles é precisamente o conserto que esta
passagem propõe para a falha que a errata de §0.6 acabou de medir — padrão morto que devolve `0`
e passa por ausência. Um controle serve para ser reexecutado; quem o reexecutar com `grep -c`,
que é o comando da seção, encontra **65** onde a entrega publica **67** e tem de decidir sozinho
se é grafia morta ou unidade diferente — que é exatamente a ambiguidade que o controle existe
para eliminar. Não toca número nenhum da medição e não move o veredito: por isso `menor`.

**Menor conserto.** Publicar o comando de contagem ao lado dos controles e pôr os cinco na mesma
unidade — com `grep -c`, trocar `67` por `65`; ou declarar que são ocorrências e trocar `30` por
`32`.

## Explicação rival

**A mais barata que produz o mesmo resultado, e ela está construída na própria entrega:
`E-ordensStab` separa porque a família B ocupa 5 das 6 fibras unitárias do rótulo, e nada mais.**
Recomputei as fibras nas 29 e são `14,5,4,1,1,1,1,1,1`; os seis singletons são exatamente
`{28, 221, 226, 550, 563, 566}`, isto é, a família B mais a 566 — as mesmas seis órbitas com
`|Stab| >= 6`, que medi uma a uma (`28:8, 221:6, 226:12, 550:48, 563:24, 566:8`). A separação é a
escolha de 5 entre 6 singletons, e é isso, e só isso, que o censo `13 = 1 + C(6,5) + 6` conta.
**Não há mecanismo aritmético entre a máscara e a partição: há uma cardinalidade.** A entrega não
só não exclui essa rival como a adota como perna 3 do próprio veredito, o que é o comportamento
correto — registro aqui que a testei por conta própria e que ela **sobrevive**, inclusive nas 36
(fibras `17,6,5,2` mais seis singletons, `1 + 6 + 20 = 27`).

**A segunda rival, e esta é sobre o instrumento:** que a fração nula pequena seja artefato do
limiar, e não do achado. Também medida, e também sobrevive — testei-a além do que a entrega faz.
A perna 1 afirma que a fração sairia `1/118.755` *"qualquer que fosse o achado estrutural"*. Isso
é verificável e eu verifiquei: a maior contagem entre os 118.754 alvos que **não** são o
verdadeiro é **19**, contra `n_real = 30 + k` para qualquer `k >= 0` de rótulos estruturais
separadores. Como `19 < 30`, nenhum alvo sorteado alcança o limiar seja qual for o achado, e a
afirmação da perna 1 **se sustenta como escrita**. O número `19` é o que a torna falseável, e a
entrega não o publica — publica só o máximo `33` e a média `2,04`.

## O que não caiu

Tentei derrubar a entrega por seis caminhos e **cinco não deram em nada**. Registro isso como
resultado, e não como endosso.

- **a medição.** Reproduzi o censo dos 118.755 por **força bruta independente**, sem a identidade
  de fibras que `analise.js` usa, e obtive os mesmos números em tudo que testei: `n_real = 33`,
  censos `13 / 9 / 118.755 / 4.157`, união `4.592`, `46` rótulos mudos, máximo `33` alcançado por
  **1** alvo. A identidade de §5.2 (*"separa se e só se o alvo é união de fibras inteiras"*) é
  correta, e a conferência à mão que §5.2 publica para `E-tamanho` e `E-ordensStab` também;
- **a ponte com a fonte viva.** Cruzei `TAB_A` de `analise.js` contra
  `research/tarefas/T-053/outbox/tabelas/gate_orbitas_s1_311.csv` — 11 colunas × 29 órbitas,
  **0 divergências**. O dado embutido é o dado de T-053;
- **a contabilidade de §2, que é onde eu esperava achar folga.** As 31 chaves de invariância, as
  5 que herdam invariância de chave conferida e as 7 que nenhuma verificação cobre estão corretas
  rótulo a rótulo contra o código, e `31 + 5 + 7 = 43` fecha com o estrato 2. A frase *"Não
  afirmo que algum dos 7 varie dentro da órbita; afirmo que a linha 17 não os confere"* é a
  formulação certa e não a achei exagerada em lugar nenhum;
- **a varredura de completude de §0.7, que era o alvo mais promissor** depois de a própria
  entrega ter medido que as duas varreduras anteriores liam 6 de 63 linhas. Rodei a regex
  publicada: dá **74** linhas, e as sete que a seção nomeia (439, 440, 487, 517, 826, 921, 1277)
  são o que ela diz que são. Procurei o ponto cego que a regex teria por **polaridade** — ela
  enumera só as formas negativas (*"não é pequen"*, *"não satisfeita"*, *"não barra"*) e três
  numerais nus, e a propriedade declarada fala em classificar *"como pequena ou não pequena"*.
  Achei cinco linhas com classificação afirmativa fora dos 74 (242, 245, 827, 988, 1252) e **o
  ponto cego não existe**: 242, 827 e 1252 são continuações de linha de sentenças cuja primeira
  linha está nos 74 (241, 826, 1250), e 245 e 988 classificam P3 e P1, que a propriedade
  declarada não cobre. **Nenhuma classificação de P2 escapa.** O conserto do instrumento
  funcionou;
- **`T-078`.** §11 afirma que o critério de morte da tarefa filha já pede taxa exata por rótulo.
  Conferi em `research/tarefas/T-078/tarefa.md`: pede, e com limiar `1e-3` declarado. A frase é
  exata;
- **o achado 2 de `RC-T-077-r8` segue de pé nesta cópia, e não o reivindico como meu.** §8 elimina
  `E-rep` e `E-perfilLocalCanon` pela condição 2 lida **por rótulo** (taxa exata `1,000`), e julga
  `E-ordensStab` só pelas leituras **sobre `L`** da tabela de cinco linhas; §5.3 chega a oferecer
  `1,095e-4` como valor da condição 2 para o próprio `E-ordensStab`, e esse valor não está na
  tabela. §0.7 declara explicitamente que não o trata. Medi e confirmo o fato; a severidade é de
  quem o escreveu.

**O que eu não confiro, e digo em vez de calar:** não julguei conformidade, não fixei o corte de
"pequena" (`OP-686`), não reclassifiquei nem fechei parecer nenhum, e não reabri a leitura da
condição 2 que `RC-T-077-r3`, `-r5`, `-r7` e `-r8` disputam.

**Sobre a lista de exclusões do bundle (papel §2, pergunta 10).** Li `bundle/prova-contexto.md`:
12 exclusões e 11 referências não resolvidas. Para cada uma perguntei se a conclusão sobreviveria
à fonte estar dentro. A que mais importa é
`research/tarefas/T-075/outbox/codigo/verifica.js`, e a consequência dela **está declarada** —
§8 item 1 diz que o item (I) é `gate_orbitas_s1_311.js` verbatim e que concordar com ele é
autoconsistência de **uma** implementação, não medição independente. `RC-T-053-r2` está declarada
na errata de §9. Os 20 histogramas e o bundle de T-053 não tocam rótulo por órbita. **Nenhuma
exclusão mudaria a conclusão**, e a mais perigosa é a única que já vinha declarada.

## Oportunidades

- **`OP-730`** (criada nesta rodada, ao encaminhar a proposta 8 da entrega): classe de caractere
  com acento em regex de varredura casa zero linhas e falha em silêncio. Remedi na cópia final
  antes de encaminhar — o padrão com classe acentuada para "rótulos" casa **8** linhas contra
  **68** da alternância explícita, e o de "não satisfeita" casa **0** contra **6**. É o
  instrumento, não o experimento;
- **o achado 1 deste parecer é de instrumento antes de ser desta tarefa, e registro a
  generalização sem transformá-la em exigência:** *controle fora do conjunto de descoberta
  reportado como binário não é controle quando o rótulo pode ser injetivo no universo estendido*.
  A rota barata é a mesma que `T-078` já adotou — taxa exata de censo, com limiar declarado — e
  ela cabe em qualquer varredura de rótulo contra alvo fixo. Não abro oportunidade nova por isto
  nesta rodada: `OP-653` e `OP-686` já cobrem o eixo do agregado e o do corte, e o achado 1 acima
  já carrega a medição e o bloco regenerável;
- **número verificável que a entrega tem e não publica:** a segunda maior contagem entre os
  118.755 alvos é **19**. É ela que torna a perna 1 (*"qualquer que fosse o achado estrutural"*)
  falseável em vez de plausível — `19 < 30` é a demonstração, e o máximo `33` sozinho não é. Vale
  uma linha em §8, e não é defeito: é reforço que está faltando.

## research/tarefas/T-053/outbox/tabelas/gate_orbitas_s1_311.csv

orbita,grau,tamanho_orbita,representante,primos_presentes,status_incompleto,residues_gate,status_gate,T_61,T_73,T_89,T_97,T_101,T_109,T_113,zero_inteiro_no_gate,zero_inteiro_em_7_primos
1,1,8,1,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-1481088,-2627520,-4912320,-6434112,-7300608,-9260160,-10359360,false,false
2,2,4,3,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-740544,-1313760,-2456160,-3217056,-3650304,-4630080,-5179680,false,false
3,2,12,5,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-2221632,-3941280,-7368480,-9651168,-10950912,-13890240,-15539040,false,false
4,2,12,6,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,76608,112608,171360,205344,223488,262080,282528,false,false
5,3,24,7,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
6,4,6,15,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-1110816,-1970640,-3684240,-4825584,-5475456,-6945120,-7769520,false,false
7,3,8,21,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,77952,114240,173376,207552,225792,264576,285120,false,false
8,3,24,22,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
9,4,24,23,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
10,4,24,27,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
11,5,24,31,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
12,6,4,63,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,38976,57120,86688,103776,112896,132288,142560,false,false
13,4,2,85,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,19488,28560,43344,51888,56448,66144,71280,false,false
14,4,8,86,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-2688,-3264,-4032,-4416,-4608,-4992,-5184,false,false
15,5,8,87,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-2688,-3264,-4032,-4416,-4608,-4992,-5184,false,false
16,4,6,90,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,18144,26928,41328,49680,54144,63648,68688,false,false
17,5,24,91,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
18,6,12,95,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,36288,53856,82656,99360,108288,127296,137376,false,false
19,6,12,111,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
20,7,8,127,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-2688,-3264,-4032,-4416,-4608,-4992,-5184,false,false
21,8,1,255,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,9744,14280,21672,25944,28224,33072,35640,false,false
22,1,6,256,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,38304,56304,85680,102672,111744,131040,141264,false,false
23,2,24,257,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4443264,-7882560,-14736960,-19302336,-21901824,-27780480,-31078080,false,false
24,3,12,259,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,76608,112608,171360,205344,223488,262080,282528,false,false
25,3,12,261,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,76608,112608,171360,205344,223488,262080,282528,false,false
26,3,12,262,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-2221632,-3941280,-7368480,-9651168,-10950912,-13890240,-15539040,false,false
27,4,24,263,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
28,5,6,271,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-421344,-3096720,-3341520,6673680,-11062656,-11924640,-2118960,false,false
29,2,24,272,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
30,3,48,273,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
31,3,48,274,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,306432,450432,685440,821376,893952,1048320,1130112,false,false
32,4,48,275,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
33,4,24,277,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
34,4,48,278,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,306432,450432,685440,821376,893952,1048320,1130112,false,false
35,5,48,279,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
36,4,24,282,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
37,5,48,283,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,48384,345984,298368,-591744,893952,888576,134784,false,false
38,6,24,287,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
39,3,12,304,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
40,4,48,305,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,306432,450432,685440,821376,893952,1048320,1130112,false,false
41,5,24,307,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
42,5,24,309,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
43,5,24,310,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
44,6,48,311,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
45,7,12,319,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,12096,86496,74592,-147936,223488,222144,33696,false,false
46,3,12,336,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
47,4,24,337,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
48,4,24,338,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
49,5,24,339,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
50,5,12,341,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
51,5,24,342,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
52,6,24,343,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
53,5,12,346,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
54,6,24,347,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
55,7,12,351,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,14400,87264,76896,-140256,223488,222912,38304,false,false
56,3,12,352,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
57,4,48,353,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
58,5,24,355,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
59,5,24,357,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
60,5,24,358,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-5760,-9024,-9792,-5568,-13824,-14208,-10944,false,false
61,6,48,359,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
62,7,12,367,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
63,4,24,368,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
64,5,48,369,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
65,5,48,370,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
66,6,48,371,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
67,6,24,373,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
68,6,48,374,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
69,7,48,375,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
70,6,24,378,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
71,7,48,379,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
72,8,24,383,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
73,5,6,496,4,COMPLETO,61:32;73:44;89:60;97:68,FALHA,-864,-2064,-1872,528,-3456,-3360,-1584,false,false
74,6,24,497,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
75,7,12,499,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
76,7,12,501,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
77,7,12,502,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,36288,53856,82656,99360,108288,127296,137376,false,false
78,8,24,503,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
79,9,6,511,4,COMPLETO,61:32;73:44;89:60;97:68,FALHA,7200,43632,38448,-70128,111744,111456,19152,false,false
80,2,12,768,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-2221632,-3941280,-7368480,-9651168,-10950912,-13890240,-15539040,false,false
81,3,24,769,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
82,4,12,771,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,116928,171360,260064,311328,338688,396864,427680,false,false
83,3,48,772,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,306432,450432,685440,821376,893952,1048320,1130112,false,false
84,4,48,773,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,306432,450432,685440,821376,893952,1048320,1130112,false,false
85,4,48,774,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
86,5,48,775,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
87,4,24,780,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
88,5,48,781,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,48384,345984,298368,-591744,893952,888576,134784,false,false
89,6,24,783,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
90,4,24,788,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4443264,-7882560,-14736960,-19302336,-21901824,-27780480,-31078080,false,false
91,5,24,789,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
92,5,24,790,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,233856,342720,520128,622656,677376,793728,855360,false,false
93,6,24,791,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
94,4,24,792,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
95,5,48,793,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
96,6,24,795,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
97,5,48,796,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
98,6,48,797,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,48384,345984,298368,-591744,893952,888576,134784,false,false
99,6,48,798,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
100,7,48,799,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,48384,345984,298368,-591744,893952,888576,134784,false,false
101,6,12,828,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,116928,171360,260064,311328,338688,396864,427680,false,false
102,7,24,829,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-744576,-257856,-1447488,1046592,-3617280,4967040,2431296,false,false
103,8,12,831,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-372288,-128928,-723744,523296,-1808640,2483520,1215648,false,false
104,3,24,832,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
105,4,24,833,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
106,4,24,834,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
107,5,24,835,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
108,4,48,836,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,306432,450432,685440,821376,893952,1048320,1130112,false,false
109,5,48,837,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
110,5,48,838,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
111,6,48,839,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
112,4,48,840,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
113,5,48,841,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
114,5,48,842,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
115,6,48,843,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
116,5,48,844,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
117,6,48,845,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
118,6,48,846,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
119,7,48,847,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
120,5,24,852,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
121,6,24,853,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
122,6,24,854,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
123,7,24,855,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
124,5,48,856,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
125,6,48,857,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
126,6,48,858,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
127,7,48,859,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
128,6,48,860,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
129,7,48,861,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
130,7,48,862,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
131,8,48,863,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
132,5,24,872,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
133,6,24,873,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
134,6,24,874,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
135,7,24,875,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
136,6,48,876,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
137,7,48,877,4,COMPLETO,61:8;73:8;89:12;97:60,FALHA,13056,-8832,14208,-44928,52224,-120576,-71040,false,false
138,7,48,878,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
139,8,48,879,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
140,7,24,892,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
141,8,24,893,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
142,8,24,894,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
143,9,24,895,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
144,4,12,960,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,36288,53856,82656,99360,108288,127296,137376,false,false
145,5,24,961,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
146,6,12,963,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,36288,53856,82656,99360,108288,127296,137376,false,false
147,5,48,964,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
148,6,48,965,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
149,6,48,966,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
150,7,48,967,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
151,6,24,972,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
152,7,48,973,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
153,8,24,975,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
154,6,24,980,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
155,7,24,981,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
156,7,24,982,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
157,8,24,983,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
158,6,24,984,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
159,7,48,985,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
160,8,24,987,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
161,7,48,988,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
162,8,48,989,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
163,8,48,990,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
164,9,48,991,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
165,8,12,1020,4,COMPLETO,61:16;73:36;89:24;97:84,FALHA,3264,-2208,3552,-11232,13056,-30144,-17760,false,false
166,9,24,1021,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
167,10,12,1023,4,COMPLETO,61:16;73:36;89:24;97:84,FALHA,3264,-2208,3552,-11232,13056,-30144,-17760,false,false
168,3,4,1792,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-1344,-1632,-2016,-2208,-2304,-2496,-2592,false,false
169,4,8,1793,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,77952,114240,173376,207552,225792,264576,285120,false,false
170,5,4,1795,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-1344,-1632,-2016,-2208,-2304,-2496,-2592,false,false
171,4,24,1796,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
172,5,24,1797,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
173,5,24,1798,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
174,6,24,1799,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
175,5,12,1804,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
176,6,24,1805,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
177,7,12,1807,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,14400,87264,76896,-140256,223488,222912,38304,false,false
178,5,24,1812,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
179,6,24,1813,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
180,6,24,1814,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
181,7,24,1815,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
182,5,24,1816,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
183,6,48,1817,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
184,7,24,1819,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
185,6,48,1820,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
186,7,48,1821,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
187,7,48,1822,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
188,8,48,1823,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
189,7,12,1852,4,COMPLETO,61:40;73:24;89:0;97:28,FALHA,12864,1248,15456,-8160,33024,-52032,-23136,false,false
190,8,24,1853,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
191,9,12,1855,4,COMPLETO,61:40;73:24;89:0;97:28,FALHA,12864,1248,15456,-8160,33024,-52032,-23136,false,false
192,6,8,1876,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,77952,114240,173376,207552,225792,264576,285120,false,false
193,7,8,1877,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-2688,-3264,-4032,-4416,-4608,-4992,-5184,false,false
194,7,8,1878,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,77952,114240,173376,207552,225792,264576,285120,false,false
195,8,8,1879,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-2688,-3264,-4032,-4416,-4608,-4992,-5184,false,false
196,6,24,1880,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
197,7,24,1881,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
198,7,24,1882,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
199,8,24,1883,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
200,7,24,1884,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
201,8,24,1885,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
202,8,24,1886,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
203,9,24,1887,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
204,7,24,1900,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
205,8,48,1901,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
206,9,24,1903,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
207,8,24,1916,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
208,9,24,1917,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
209,9,24,1918,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
210,10,24,1919,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
211,9,4,2044,4,COMPLETO,61:0;73:44;89:0;97:20,FALHA,-28224,5280,-39648,-8352,74496,36672,-99360,false,false
212,10,8,2045,4,COMPLETO,61:0;73:20;89:0;97:40,FALHA,-56448,10560,-79296,-16704,148992,73344,-198720,false,false
213,11,4,2047,4,COMPLETO,61:0;73:40;89:12;97:88,FALHA,9408,-26208,90144,-57504,34560,146496,163296,false,false
214,3,4,2816,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-1344,-1632,-2016,-2208,-2304,-2496,-2592,false,false
215,4,24,2817,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
216,5,12,2819,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,76608,112608,171360,205344,223488,262080,282528,false,false
217,5,24,2821,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
218,5,24,2822,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
219,6,48,2823,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
220,7,12,2831,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,12096,86496,74592,-147936,223488,222144,33696,false,false
221,6,8,2837,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-561792,-4128960,-4455360,8898240,-14750208,-15899520,-2825280,false,false
222,6,24,2838,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
223,7,24,2839,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
224,7,24,2843,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-744576,-257856,-1447488,1046592,-3617280,4967040,2431296,false,false
225,8,24,2847,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
226,9,4,2879,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-280896,-2064480,-2227680,4449120,-7375104,-7949760,-1412640,false,false
227,4,8,2880,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-2688,-3264,-4032,-4416,-4608,-4992,-5184,false,false
228,5,24,2881,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
229,5,24,2882,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
230,6,24,2883,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
231,6,24,2885,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
232,6,48,2886,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
233,7,48,2887,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
234,6,24,2890,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
235,7,48,2891,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
236,8,24,2895,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
237,7,8,2901,4,COMPLETO,61:24;73:36;89:24;97:60,FALHA,9600,58176,51264,-93504,148992,148608,25536,false,false
238,7,24,2902,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
239,8,24,2903,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
240,7,24,2906,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
241,8,48,2907,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
242,9,24,2911,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
243,7,8,2922,4,COMPLETO,61:24;73:36;89:24;97:60,FALHA,9600,58176,51264,-93504,148992,148608,25536,false,false
244,8,24,2923,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
245,9,24,2927,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
246,10,8,2943,4,COMPLETO,61:24;73:36;89:24;97:60,FALHA,9600,58176,51264,-93504,148992,148608,25536,false,false
247,5,4,3008,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-1344,-1632,-2016,-2208,-2304,-2496,-2592,false,false
248,6,24,3009,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
249,7,12,3011,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
250,7,24,3013,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
251,7,24,3014,4,COMPLETO,61:48;73:44;89:36;97:72,FALHA,11136,-2880,11712,-7104,26112,-58752,-26304,false,false
252,8,48,3015,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
253,9,12,3023,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,12096,86496,74592,-147936,223488,222144,33696,false,false
254,8,8,3029,4,COMPLETO,61:24;73:36;89:24;97:60,FALHA,9600,58176,51264,-93504,148992,148608,25536,false,false
255,8,24,3030,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
256,9,24,3031,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
257,9,24,3035,4,COMPLETO,61:48;73:44;89:36;97:72,FALHA,11136,-2880,11712,-7104,26112,-58752,-26304,false,false
258,10,24,3039,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
259,11,4,3071,4,COMPLETO,61:40;73:52;89:12;97:76,FALHA,4800,29088,25632,-46752,74496,74304,12768,false,false
260,2,3,3072,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,19152,28152,42840,51336,55872,65520,70632,false,false
261,3,24,3073,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
262,4,12,3075,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
263,4,24,3077,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
264,4,24,3078,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
265,5,48,3079,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
266,6,12,3087,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
267,4,12,3092,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
268,5,24,3093,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
269,5,24,3094,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
270,6,24,3095,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
271,4,12,3096,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
272,5,48,3097,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
273,6,24,3099,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
274,5,24,3100,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
275,6,48,3101,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
276,6,48,3102,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
277,7,48,3103,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
278,6,6,3132,4,COMPLETO,61:32;73:44;89:60;97:68,FALHA,-864,-2064,-1872,528,-3456,-3360,-1584,false,false
279,7,24,3133,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
280,8,12,3135,4,COMPLETO,61:40;73:24;89:0;97:28,FALHA,12864,1248,15456,-8160,33024,-52032,-23136,false,false
281,6,6,3157,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,38304,56304,85680,102672,111744,131040,141264,false,false
282,6,24,3158,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
283,7,24,3159,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
284,6,12,3162,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,76608,112608,171360,205344,223488,262080,282528,false,false
285,7,48,3163,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
286,8,24,3167,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
287,6,6,3177,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-2016,-2448,-3024,-3312,-3456,-3744,-3888,false,false
288,7,24,3179,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
289,8,24,3183,4,COMPLETO,61:48;73:44;89:36;97:72,FALHA,11136,-2880,11712,-7104,26112,-58752,-26304,false,false
290,8,12,3197,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
291,8,12,3198,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,14400,87264,76896,-140256,223488,222912,38304,false,false
292,9,24,3199,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
293,10,3,3327,4,COMPLETO,61:0;73:16;89:0;97:84,FALHA,-21168,3960,-29736,-6264,55872,27504,-74520,false,false
294,3,12,3328,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
295,4,48,3329,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
296,5,24,3331,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
297,5,24,3333,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
298,5,24,3334,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-5760,-9024,-9792,-5568,-13824,-14208,-10944,false,false
299,6,48,3335,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
300,7,12,3343,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
301,4,48,3344,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,306432,450432,685440,821376,893952,1048320,1130112,false,false
302,5,48,3345,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
303,5,48,3346,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
304,6,48,3347,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
305,5,48,3348,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
306,6,48,3349,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,48384,345984,298368,-591744,893952,888576,134784,false,false
307,6,48,3350,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
308,7,48,3351,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
309,5,48,3352,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
310,6,48,3353,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
311,6,48,3354,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
312,7,48,3355,4,COMPLETO,61:8;73:8;89:12;97:60,FALHA,13056,-8832,14208,-44928,52224,-120576,-71040,false,false
313,6,48,3356,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
314,7,48,3357,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
315,7,48,3358,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
316,8,48,3359,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
317,5,24,3376,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
318,6,48,3377,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
319,7,24,3379,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
320,6,48,3380,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
321,7,48,3381,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
322,7,48,3382,4,COMPLETO,61:48;73:28;89:0;97:20,FALHA,51456,4992,61824,-32640,132096,-208128,-92544,false,false
323,8,48,3383,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
324,7,24,3388,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
325,8,48,3389,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
326,9,24,3391,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
327,5,24,3408,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
328,6,48,3409,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
329,6,48,3410,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
330,7,48,3411,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
331,7,24,3413,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
332,7,48,3414,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
333,8,48,3415,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
334,7,24,3418,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
335,8,48,3419,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
336,9,24,3423,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
337,5,24,3424,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
338,6,48,3425,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
339,6,48,3426,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
340,7,48,3427,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
341,7,48,3429,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
342,7,24,3430,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
343,8,48,3431,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
344,7,24,3433,4,COMPLETO,61:48;73:44;89:36;97:72,FALHA,11136,-2880,11712,-7104,26112,-58752,-26304,false,false
345,8,48,3435,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
346,9,24,3439,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
347,6,48,3440,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
348,7,48,3441,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
349,7,48,3442,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
350,8,48,3443,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
351,7,48,3444,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
352,8,48,3445,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
353,8,48,3446,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
354,9,48,3447,4,COMPLETO,61:48;73:28;89:0;97:20,FALHA,51456,4992,61824,-32640,132096,-208128,-92544,false,false
355,7,48,3448,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,57600,349056,307584,-561024,893952,891648,153216,false,false
356,8,48,3449,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
357,8,48,3450,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,57600,349056,307584,-561024,893952,891648,153216,false,false
358,9,48,3451,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
359,8,48,3452,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
360,9,48,3453,4,COMPLETO,61:48;73:28;89:0;97:20,FALHA,51456,4992,61824,-32640,132096,-208128,-92544,false,false
361,9,48,3454,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
362,10,48,3455,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
363,7,12,3568,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,14400,87264,76896,-140256,223488,222912,38304,false,false
364,8,48,3569,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
365,9,24,3571,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
366,9,24,3573,4,COMPLETO,61:32;73:36;89:0;97:60,FALHA,-9600,77760,-87360,-31680,29184,-74880,-504000,false,false
367,9,24,3574,4,COMPLETO,61:0;73:0;89:0;97:8,FALHA,72576,-22848,-168000,-220608,-32256,-276864,-75456,false,false
368,10,48,3575,4,COMPLETO,61:0;73:0;89:0;97:16,FALHA,145152,-45696,-336000,-441216,-64512,-553728,-150912,false,false
369,11,12,3583,4,COMPLETO,61:16;73:52;89:0;97:76,FALHA,-4800,38880,-43680,-15840,14592,-37440,-252000,false,false
370,4,12,3840,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,76608,112608,171360,205344,223488,262080,282528,false,false
371,5,24,3841,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
372,6,12,3843,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
373,5,48,3844,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
374,6,48,3845,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
375,6,48,3846,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
376,7,48,3847,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
377,6,24,3852,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
378,7,48,3853,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
379,8,24,3855,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
380,6,24,3860,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
381,7,24,3861,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
382,7,24,3862,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
383,8,24,3863,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
384,6,24,3864,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
385,7,48,3865,4,COMPLETO,61:8;73:8;89:12;97:60,FALHA,13056,-8832,14208,-44928,52224,-120576,-71040,false,false
386,8,24,3867,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
387,7,48,3868,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
388,8,48,3869,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
389,8,48,3870,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
390,9,48,3871,4,COMPLETO,61:48;73:28;89:0;97:20,FALHA,51456,4992,61824,-32640,132096,-208128,-92544,false,false
391,8,12,3900,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
392,9,24,3901,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
393,10,12,3903,4,COMPLETO,61:40;73:24;89:0;97:28,FALHA,12864,1248,15456,-8160,33024,-52032,-23136,false,false
394,5,24,3904,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
395,6,24,3905,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
396,6,24,3906,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
397,7,24,3907,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
398,6,48,3908,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
399,7,48,3909,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
400,7,48,3910,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
401,8,48,3911,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
402,6,48,3912,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
403,7,48,3913,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
404,7,48,3914,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
405,8,48,3915,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
406,7,48,3916,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
407,8,48,3917,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
408,8,48,3918,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
409,9,48,3919,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
410,7,24,3924,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
411,8,24,3925,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
412,8,24,3926,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
413,9,24,3927,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
414,7,48,3928,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
415,8,48,3929,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
416,8,48,3930,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
417,9,48,3931,4,COMPLETO,61:48;73:28;89:0;97:20,FALHA,51456,4992,61824,-32640,132096,-208128,-92544,false,false
418,8,48,3932,4,COMPLETO,61:8;73:8;89:12;97:60,FALHA,13056,-8832,14208,-44928,52224,-120576,-71040,false,false
419,9,48,3933,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
420,9,48,3934,4,COMPLETO,61:8;73:8;89:12;97:60,FALHA,13056,-8832,14208,-44928,52224,-120576,-71040,false,false
421,10,48,3935,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
422,7,24,3944,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
423,8,24,3945,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
424,8,24,3946,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
425,9,24,3947,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
426,8,48,3948,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
427,9,48,3949,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
428,9,48,3950,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
429,10,48,3951,4,COMPLETO,61:48;73:28;89:0;97:20,FALHA,51456,4992,61824,-32640,132096,-208128,-92544,false,false
430,9,24,3964,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
431,10,24,3965,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
432,10,24,3966,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
433,11,24,3967,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
434,6,12,4032,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
435,7,24,4033,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
436,8,12,4035,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
437,7,48,4036,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
438,8,48,4037,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
439,8,48,4038,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
440,9,48,4039,4,COMPLETO,61:48;73:28;89:0;97:20,FALHA,51456,4992,61824,-32640,132096,-208128,-92544,false,false
441,8,24,4044,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
442,9,48,4045,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
443,10,24,4047,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
444,8,24,4052,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
445,9,24,4053,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
446,9,24,4054,4,COMPLETO,61:0;73:60;89:0;97:28,FALHA,-169344,31680,-237888,-50112,446976,220032,-596160,false,false
447,10,24,4055,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
448,8,24,4056,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
449,9,48,4057,4,COMPLETO,61:0;73:0;89:0;97:16,FALHA,145152,-45696,-336000,-441216,-64512,-553728,-150912,false,false
450,10,24,4059,4,COMPLETO,61:32;73:36;89:0;97:60,FALHA,-9600,77760,-87360,-31680,29184,-74880,-504000,false,false
451,9,48,4060,4,COMPLETO,61:0;73:0;89:0;97:16,FALHA,145152,-45696,-336000,-441216,-64512,-553728,-150912,false,false
452,10,48,4061,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
453,10,48,4062,4,COMPLETO,61:0;73:0;89:0;97:16,FALHA,145152,-45696,-336000,-441216,-64512,-553728,-150912,false,false
454,11,48,4063,4,COMPLETO,61:8;73:4;89:0;97:28,FALHA,-19200,155520,-174720,-63360,58368,-149760,-1008000,false,false
455,10,12,4092,4,COMPLETO,61:0;73:64;89:0;97:60,FALHA,-84672,15840,-118944,-25056,223488,110016,-298080,false,false
456,11,24,4093,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
457,12,12,4095,4,COMPLETO,61:40;73:24;89:0;97:28,FALHA,12864,1248,15456,-8160,33024,-52032,-23136,false,false
458,4,3,7680,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-555408,-985320,-1842120,-2412792,-2737728,-3472560,-3884760,false,false
459,5,24,7681,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
460,6,12,7683,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,36288,53856,82656,99360,108288,127296,137376,false,false
461,6,12,7685,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,116928,171360,260064,311328,338688,396864,427680,false,false
462,6,12,7686,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
463,7,24,7687,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
464,8,6,7695,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,58464,85680,130032,155664,169344,198432,213840,false,false
465,6,24,7697,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
466,6,24,7698,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-5760,-9024,-9792,-5568,-13824,-14208,-10944,false,false
467,7,48,7699,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
468,7,24,7701,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
469,7,48,7702,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
470,8,48,7703,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
471,7,24,7706,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
472,8,48,7707,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
473,9,24,7711,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
474,8,12,7731,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,36288,53856,82656,99360,108288,127296,137376,false,false
475,8,24,7733,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
476,8,24,7734,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
477,9,48,7735,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
478,10,12,7743,4,COMPLETO,61:16;73:36;89:24;97:84,FALHA,3264,-2208,3552,-11232,13056,-30144,-17760,false,false
479,8,6,7765,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-186144,-64464,-361872,261648,-904320,1241760,607824,false,false
480,8,24,7766,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
481,9,24,7767,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
482,8,6,7770,4,COMPLETO,61:8;73:52;89:12;97:88,FALHA,1632,-1104,1776,-5616,6528,-15072,-8880,false,false
483,9,24,7771,4,COMPLETO,61:0;73:60;89:0;97:28,FALHA,-169344,31680,-237888,-50112,446976,220032,-596160,false,false
484,10,12,7775,4,COMPLETO,61:16;73:36;89:24;97:84,FALHA,3264,-2208,3552,-11232,13056,-30144,-17760,false,false
485,8,12,7782,4,COMPLETO,61:24;73:56;89:60;97:36,FALHA,5568,-1440,5856,-3552,13056,-29376,-13152,false,false
486,9,48,7783,4,COMPLETO,61:0;73:0;89:0;97:16,FALHA,145152,-45696,-336000,-441216,-64512,-553728,-150912,false,false
487,10,12,7791,4,COMPLETO,61:0;73:64;89:0;97:60,FALHA,-84672,15840,-118944,-25056,223488,110016,-298080,false,false
488,10,24,7799,4,COMPLETO,61:48;73:44;89:36;97:72,FALHA,11136,-2880,11712,-7104,26112,-58752,-26304,false,false
489,10,24,7803,4,COMPLETO,61:0;73:0;89:0;97:8,FALHA,72576,-22848,-168000,-220608,-32256,-276864,-75456,false,false
490,11,24,7807,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
491,12,3,7935,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-93072,-32232,-180936,130824,-452160,620880,303912,false,false
492,5,6,7936,4,COMPLETO,61:32;73:44;89:60;97:68,FALHA,-864,-2064,-1872,528,-3456,-3360,-1584,false,false
493,6,24,7937,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
494,7,12,7939,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
495,7,12,7941,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
496,7,12,7942,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,36288,53856,82656,99360,108288,127296,137376,false,false
497,8,24,7943,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
498,9,6,7951,4,COMPLETO,61:32;73:44;89:60;97:68,FALHA,7200,43632,38448,-70128,111744,111456,19152,false,false
499,6,24,7952,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
500,7,48,7953,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
501,7,48,7954,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
502,8,48,7955,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
503,8,24,7957,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
504,8,48,7958,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
505,9,48,7959,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
506,8,24,7962,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
507,9,48,7963,4,COMPLETO,61:48;73:28;89:0;97:20,FALHA,51456,4992,61824,-32640,132096,-208128,-92544,false,false
508,10,24,7967,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
509,7,12,7984,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
510,8,48,7985,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
511,9,24,7987,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
512,9,24,7989,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
513,9,24,7990,4,COMPLETO,61:48;73:44;89:36;97:72,FALHA,11136,-2880,11712,-7104,26112,-58752,-26304,false,false
514,10,48,7991,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
515,11,12,7999,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,14400,87264,76896,-140256,223488,222912,38304,false,false
516,7,12,8016,4,COMPLETO,61:40;73:24;89:0;97:28,FALHA,12864,1248,15456,-8160,33024,-52032,-23136,false,false
517,8,24,8017,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-744576,-257856,-1447488,1046592,-3617280,4967040,2431296,false,false
518,8,24,8018,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
519,9,24,8019,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
520,9,12,8021,4,COMPLETO,61:40;73:24;89:0;97:28,FALHA,12864,1248,15456,-8160,33024,-52032,-23136,false,false
521,9,24,8022,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
522,10,24,8023,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
523,9,12,8026,4,COMPLETO,61:0;73:64;89:0;97:60,FALHA,-84672,15840,-118944,-25056,223488,110016,-298080,false,false
524,10,24,8027,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
525,11,12,8031,4,COMPLETO,61:0;73:52;89:36;97:80,FALHA,28224,-78624,270432,-172512,103680,439488,489888,false,false
526,7,12,8032,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,14400,87264,76896,-140256,223488,222912,38304,false,false
527,8,48,8033,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
528,9,24,8035,4,COMPLETO,61:32;73:36;89:0;97:60,FALHA,-9600,77760,-87360,-31680,29184,-74880,-504000,false,false
529,9,24,8037,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
530,9,24,8038,4,COMPLETO,61:0;73:0;89:0;97:8,FALHA,72576,-22848,-168000,-220608,-32256,-276864,-75456,false,false
531,10,48,8039,4,COMPLETO,61:48;73:28;89:0;97:20,FALHA,51456,4992,61824,-32640,132096,-208128,-92544,false,false
532,11,12,8047,4,COMPLETO,61:16;73:52;89:0;97:76,FALHA,-4800,38880,-43680,-15840,14592,-37440,-252000,false,false
533,8,24,8048,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
534,9,48,8049,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
535,9,48,8050,4,COMPLETO,61:0;73:0;89:0;97:16,FALHA,145152,-45696,-336000,-441216,-64512,-553728,-150912,false,false
536,10,48,8051,4,COMPLETO,61:48;73:28;89:0;97:20,FALHA,51456,4992,61824,-32640,132096,-208128,-92544,false,false
537,10,24,8053,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
538,10,48,8054,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
539,11,48,8055,4,COMPLETO,61:8;73:4;89:0;97:28,FALHA,-19200,155520,-174720,-63360,58368,-149760,-1008000,false,false
540,10,24,8058,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
541,11,48,8059,4,COMPLETO,61:48;73:28;89:0;97:20,FALHA,51456,4992,61824,-32640,132096,-208128,-92544,false,false
542,12,24,8063,4,COMPLETO,61:32;73:36;89:0;97:60,FALHA,-9600,77760,-87360,-31680,29184,-74880,-504000,false,false
543,9,6,8176,4,COMPLETO,61:0;73:32;89:0;97:76,FALHA,-42336,7920,-59472,-12528,111744,55008,-149040,false,false
544,10,24,8177,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
545,11,12,8179,4,COMPLETO,61:40;73:24;89:0;97:28,FALHA,12864,1248,15456,-8160,33024,-52032,-23136,false,false
546,11,12,8181,4,COMPLETO,61:40;73:24;89:0;97:28,FALHA,12864,1248,15456,-8160,33024,-52032,-23136,false,false
547,11,12,8182,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-372288,-128928,-723744,523296,-1808640,2483520,1215648,false,false
548,12,24,8183,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
549,13,6,8191,4,COMPLETO,61:0;73:60;89:60;97:40,FALHA,14112,-39312,135216,-86256,51840,219744,244944,false,false
550,6,1,16128,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-70224,-516120,-556920,1112280,-1843776,-1987440,-353160,false,false
551,7,8,16129,4,COMPLETO,61:24;73:36;89:24;97:60,FALHA,9600,58176,51264,-93504,148992,148608,25536,false,false
552,8,4,16131,4,COMPLETO,61:40;73:52;89:12;97:76,FALHA,4800,29088,25632,-46752,74496,74304,12768,false,false
553,8,12,16133,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,12096,86496,74592,-147936,223488,222144,33696,false,false
554,8,12,16134,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
555,9,24,16135,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
556,10,6,16143,4,COMPLETO,61:32;73:44;89:60;97:68,FALHA,7200,43632,38448,-70128,111744,111456,19152,false,false
557,9,8,16149,4,COMPLETO,61:24;73:36;89:24;97:60,FALHA,9600,58176,51264,-93504,148992,148608,25536,false,false
558,9,24,16150,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
559,10,24,16151,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
560,10,24,16155,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
561,11,24,16159,4,COMPLETO,61:32;73:36;89:0;97:60,FALHA,-9600,77760,-87360,-31680,29184,-74880,-504000,false,false
562,12,4,16191,4,COMPLETO,61:0;73:40;89:12;97:88,FALHA,9408,-26208,90144,-57504,34560,146496,163296,false,false
563,10,2,16213,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-140448,-1032240,-1113840,2224560,-3687552,-3974880,-706320,false,false
564,10,8,16214,4,COMPLETO,61:24;73:36;89:24;97:60,FALHA,9600,58176,51264,-93504,148992,148608,25536,false,false
565,11,8,16215,4,COMPLETO,61:24;73:36;89:24;97:60,FALHA,9600,58176,51264,-93504,148992,148608,25536,false,false
566,10,6,16218,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,6048,43248,37296,-73968,111744,111072,16848,false,false
567,11,24,16219,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
568,12,12,16223,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,14400,87264,76896,-140256,223488,222912,38304,false,false
569,12,12,16239,4,COMPLETO,61:16;73:52;89:0;97:76,FALHA,-4800,38880,-43680,-15840,14592,-37440,-252000,false,false
570,13,8,16255,4,COMPLETO,61:0;73:12;89:24;97:84,FALHA,18816,-52416,180288,-115008,69120,292992,326592,false,false
571,14,1,16383,4,COMPLETO,61:0;73:44;89:24;97:68,FALHA,2352,-6552,22536,-14376,8640,36624,40824,false,false

## research/tarefas/T-053/outbox/tabelas/modelo_p_u2.csv

orbita,grau,tamanho,fecha_no_gate,polinomio_so_em_p,base_usada,rank,livres,modelo_p_u2_prediz,modelo_exato,prediz_os_4_enumerados_depois,depende_de_u,coeficientes
"1","1","8","FECHA","true","10","10","0","4/4","true","4/4","false","480 -376 0 96 0 0 -8 0 0 0"
"2","2","4","FECHA","true","10","10","0","4/4","true","4/4","false","240 -188 0 48 0 0 -4 0 0 0"
"3","2","12","FECHA","true","10","10","0","4/4","true","4/4","false","720 -564 0 144 0 0 -12 0 0 0"
"4","2","12","FECHA","true","6","6","0","4/4","true","4/4","false","480 -216 0 24 0 0"
"5","3","24","FECHA","true","6","6","0","4/4","true","4/4","false","960 -432 0 48 0 0"
"6","4","6","FECHA","true","10","10","0","4/4","true","4/4","false","360 -282 0 72 0 0 -6 0 0 0"
"7","3","8","FECHA","true","6","6","0","4/4","true","4/4","false","360 -192 0 24 0 0"
"8","3","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"9","4","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"10","4","24","FECHA","true","6","6","0","4/4","true","4/4","false","960 -432 0 48 0 0"
"11","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"12","6","4","FECHA","true","6","6","0","4/4","true","4/4","false","180 -96 0 12 0 0"
"13","4","2","FECHA","true","6","6","0","4/4","true","4/4","false","90 -48 0 6 0 0"
"14","4","8","FECHA","true","6","6","0","4/4","true","4/4","false","240 -48 0 0 0 0"
"15","5","8","FECHA","true","6","6","0","4/4","true","4/4","false","240 -48 0 0 0 0"
"16","4","6","FECHA","true","6","6","0","4/4","true","4/4","false","210 -72 0 6 0 0"
"17","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"18","6","12","FECHA","true","6","6","0","4/4","true","4/4","false","420 -144 0 12 0 0"
"19","6","12","FECHA","true","6","6","0","4/4","true","4/4","false","360 -72 0 0 0 0"
"20","7","8","FECHA","true","6","6","0","4/4","true","4/4","false","240 -48 0 0 0 0"
"21","8","1","FECHA","true","6","6","0","4/4","true","4/4","false","45 -24 0 3 0 0"
"22","1","6","FECHA","true","6","6","0","4/4","true","4/4","false","240 -108 0 12 0 0"
"23","2","24","FECHA","true","10","10","0","4/4","true","4/4","false","1440 -1128 0 288 0 0 -24 0 0 0"
"24","3","12","FECHA","true","6","6","0","4/4","true","4/4","false","480 -216 0 24 0 0"
"25","3","12","FECHA","true","6","6","0","4/4","true","4/4","false","480 -216 0 24 0 0"
"26","3","12","FECHA","true","10","10","0","4/4","true","4/4","false","720 -564 0 144 0 0 -12 0 0 0"
"27","4","24","FECHA","true","6","6","0","4/4","true","4/4","false","960 -432 0 48 0 0"
"28","5","6","FECHA","false","10","10","0","4/4","true","4/4","true","0 -240 480 108 -216 0 -12 24 0 0"
"29","2","24","FECHA","true","6","6","0","4/4","true","4/4","false","960 -432 0 48 0 0"
"30","3","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"31","3","48","FECHA","true","6","6","0","4/4","true","4/4","false","1920 -864 0 96 0 0"
"32","4","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"33","4","24","FECHA","true","6","6","0","4/4","true","4/4","false","960 -432 0 48 0 0"
"34","4","48","FECHA","true","6","6","0","4/4","true","4/4","false","1920 -864 0 96 0 0"
"35","5","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"36","4","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"37","5","48","FECHA","false","6","6","0","4/4","true","4/4","true","960 -672 960 96 -192 0"
"38","6","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"39","3","12","FECHA","true","6","6","0","4/4","true","4/4","false","360 -72 0 0 0 0"
"40","4","48","FECHA","true","6","6","0","4/4","true","4/4","false","1920 -864 0 96 0 0"
"41","5","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"42","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","960 -432 0 48 0 0"
"43","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"44","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"45","7","12","FECHA","false","6","6","0","4/4","true","4/4","true","240 -168 240 24 -48 0"
"46","3","12","FECHA","true","6","6","0","4/4","true","4/4","false","360 -72 0 0 0 0"
"47","4","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"48","4","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"49","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"50","5","12","FECHA","true","6","6","0","4/4","true","4/4","false","360 -72 0 0 0 0"
"51","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"52","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"53","5","12","FALHA","false","6","6","0","4/4","true","4/4","true","264 -72 96 0 0 0"
"54","6","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"55","7","12","FALHA","false","6","6","0","4/4","true","4/4","true","144 -168 336 24 -48 0"
"56","3","12","FECHA","true","6","6","0","4/4","true","4/4","false","360 -72 0 0 0 0"
"57","4","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"58","5","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"59","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"60","5","24","FALHA","false","6","6","0","4/4","true","4/4","true","624 -144 96 0 0 0"
"61","6","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"62","7","12","FALHA","false","6","6","0","4/4","true","4/4","true","264 -72 96 0 0 0"
"63","4","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"64","5","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"65","5","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"66","6","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"67","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"68","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"69","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"70","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"71","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"72","8","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"73","5","6","FALHA","false","6","6","0","4/4","true","4/4","true","132 -36 48 0 0 0"
"74","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"75","7","12","FALHA","false","6","6","0","4/4","true","4/4","true","264 -72 96 0 0 0"
"76","7","12","FECHA","true","6","6","0","4/4","true","4/4","false","360 -72 0 0 0 0"
"77","7","12","FECHA","true","6","6","0","4/4","true","4/4","false","420 -144 0 12 0 0"
"78","8","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"79","9","6","FALHA","false","6","6","0","4/4","true","4/4","true","72 -84 168 12 -24 0"
"80","2","12","FECHA","true","10","10","0","4/4","true","4/4","false","720 -564 0 144 0 0 -12 0 0 0"
"81","3","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"82","4","12","FECHA","true","6","6","0","4/4","true","4/4","false","540 -288 0 36 0 0"
"83","3","48","FECHA","true","6","6","0","4/4","true","4/4","false","1920 -864 0 96 0 0"
"84","4","48","FECHA","true","6","6","0","4/4","true","4/4","false","1920 -864 0 96 0 0"
"85","4","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"86","5","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"87","4","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"88","5","48","FECHA","false","6","6","0","4/4","true","4/4","true","960 -672 960 96 -192 0"
"89","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"90","4","24","FECHA","true","10","10","0","4/4","true","4/4","false","1440 -1128 0 288 0 0 -24 0 0 0"
"91","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"92","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","1080 -576 0 72 0 0"
"93","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"94","4","24","FECHA","true","6","6","0","4/4","true","4/4","false","960 -432 0 48 0 0"
"95","5","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"96","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","960 -432 0 48 0 0"
"97","5","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"98","6","48","FECHA","false","6","6","0","4/4","true","4/4","true","960 -672 960 96 -192 0"
"99","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"100","7","48","FECHA","false","6","6","0","4/4","true","4/4","true","960 -672 960 96 -192 0"
"101","6","12","FECHA","true","6","6","0","4/4","true","4/4","false","540 -288 0 36 0 0"
"102","7","24","FECHA","false","REJEITADO","","","0/4","false","0/4","null",""
"103","8","12","FECHA","false","REJEITADO","","","0/4","false","0/4","null",""
"104","3","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"105","4","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"106","4","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"107","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"108","4","48","FECHA","true","6","6","0","4/4","true","4/4","false","1920 -864 0 96 0 0"
"109","5","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"110","5","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"111","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"112","4","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"113","5","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"114","5","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"115","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"116","5","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"117","6","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"118","6","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"119","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"120","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"121","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"122","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"123","7","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"124","5","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"125","6","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"126","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"127","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"128","6","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"129","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"130","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"131","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"132","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"133","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"134","6","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"135","7","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"136","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"137","7","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"138","7","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"139","8","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"140","7","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"141","8","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"142","8","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"143","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"144","4","12","FECHA","true","6","6","0","4/4","true","4/4","false","420 -144 0 12 0 0"
"145","5","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"146","6","12","FECHA","true","6","6","0","4/4","true","4/4","false","420 -144 0 12 0 0"
"147","5","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"148","6","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"149","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"150","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"151","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"152","7","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"153","8","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"154","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"155","7","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"156","7","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"157","8","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"158","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","960 -432 0 48 0 0"
"159","7","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"160","8","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"161","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"162","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"163","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"164","9","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"165","8","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"166","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"167","10","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"168","3","4","FECHA","true","6","6","0","4/4","true","4/4","false","120 -24 0 0 0 0"
"169","4","8","FECHA","true","6","6","0","4/4","true","4/4","false","360 -192 0 24 0 0"
"170","5","4","FECHA","true","6","6","0","4/4","true","4/4","false","120 -24 0 0 0 0"
"171","4","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"172","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"173","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"174","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"175","5","12","FALHA","false","6","6","0","4/4","true","4/4","true","264 -72 96 0 0 0"
"176","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"177","7","12","FALHA","false","6","6","0","4/4","true","4/4","true","144 -168 336 24 -48 0"
"178","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"179","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"180","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"181","7","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"182","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"183","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"184","7","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"185","6","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"186","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"187","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"188","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"189","7","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"190","8","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"191","9","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"192","6","8","FECHA","true","6","6","0","4/4","true","4/4","false","360 -192 0 24 0 0"
"193","7","8","FECHA","true","6","6","0","4/4","true","4/4","false","240 -48 0 0 0 0"
"194","7","8","FECHA","true","6","6","0","4/4","true","4/4","false","360 -192 0 24 0 0"
"195","8","8","FECHA","true","6","6","0","4/4","true","4/4","false","240 -48 0 0 0 0"
"196","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"197","7","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"198","7","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"199","8","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"200","7","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"201","8","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"202","8","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"203","9","24","FALHA","false","6","6","0","4/4","true","4/4","true","288 -336 672 48 -96 0"
"204","7","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"205","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"206","9","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"207","8","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"208","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"209","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"210","10","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"211","9","4","FALHA","false","6","6","0","4/4","true","4/4","true","96 -8 0 8 -64 64"
"212","10","8","FALHA","false","6","6","0","4/4","true","4/4","true","192 -16 0 16 -128 128"
"213","11","4","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"214","3","4","FECHA","true","6","6","0","4/4","true","4/4","false","120 -24 0 0 0 0"
"215","4","24","FECHA","true","6","6","0","4/4","true","4/4","false","960 -432 0 48 0 0"
"216","5","12","FECHA","true","6","6","0","4/4","true","4/4","false","480 -216 0 24 0 0"
"217","5","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"218","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"219","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"220","7","12","FECHA","false","6","6","0","4/4","true","4/4","true","240 -168 240 24 -48 0"
"221","6","8","FECHA","false","10","10","0","4/4","true","4/4","true","0 -320 640 144 -288 0 -16 32 0 0"
"222","6","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"223","7","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"224","7","24","FECHA","false","REJEITADO","","","0/4","false","0/4","null",""
"225","8","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"226","9","4","FECHA","false","10","10","0","4/4","true","4/4","true","0 -160 320 72 -144 0 -8 16 0 0"
"227","4","8","FECHA","true","6","6","0","4/4","true","4/4","false","240 -48 0 0 0 0"
"228","5","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"229","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"230","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"231","6","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"232","6","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"233","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"234","6","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"235","7","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"236","8","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"237","7","8","FALHA","false","6","6","0","4/4","true","4/4","true","96 -112 224 16 -32 0"
"238","7","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"239","8","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"240","7","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"241","8","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"242","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"243","7","8","FALHA","false","6","6","0","4/4","true","4/4","true","96 -112 224 16 -32 0"
"244","8","24","FALHA","false","6","6","0","4/4","true","4/4","true","288 -336 672 48 -96 0"
"245","9","24","FALHA","false","6","6","0","4/4","true","4/4","true","288 -336 672 48 -96 0"
"246","10","8","FALHA","false","6","6","0","4/4","true","4/4","true","96 -112 224 16 -32 0"
"247","5","4","FECHA","true","6","6","0","4/4","true","4/4","false","120 -24 0 0 0 0"
"248","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"249","7","12","FALHA","false","6","6","0","4/4","true","4/4","true","264 -72 96 0 0 0"
"250","7","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"251","7","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"252","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"253","9","12","FECHA","false","6","6","0","4/4","true","4/4","true","240 -168 240 24 -48 0"
"254","8","8","FALHA","false","6","6","0","4/4","true","4/4","true","96 -112 224 16 -32 0"
"255","8","24","FALHA","false","6","6","0","4/4","true","4/4","true","288 -336 672 48 -96 0"
"256","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"257","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"258","10","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"259","11","4","FALHA","false","6","6","0","4/4","true","4/4","true","48 -56 112 8 -16 0"
"260","2","3","FECHA","true","6","6","0","4/4","true","4/4","false","120 -54 0 6 0 0"
"261","3","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"262","4","12","FECHA","true","6","6","0","4/4","true","4/4","false","360 -72 0 0 0 0"
"263","4","24","FECHA","true","6","6","0","4/4","true","4/4","false","960 -432 0 48 0 0"
"264","4","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"265","5","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"266","6","12","FECHA","true","6","6","0","4/4","true","4/4","false","360 -72 0 0 0 0"
"267","4","12","FECHA","true","6","6","0","4/4","true","4/4","false","360 -72 0 0 0 0"
"268","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"269","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"270","6","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"271","4","12","FECHA","true","6","6","0","4/4","true","4/4","false","360 -72 0 0 0 0"
"272","5","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"273","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"274","5","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"275","6","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"276","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"277","7","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"278","6","6","FALHA","false","6","6","0","4/4","true","4/4","true","132 -36 48 0 0 0"
"279","7","24","FALHA","false","6","6","0","4/4","true","4/4","true","288 -336 672 48 -96 0"
"280","8","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"281","6","6","FECHA","true","6","6","0","4/4","true","4/4","false","240 -108 0 12 0 0"
"282","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"283","7","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"284","6","12","FECHA","true","6","6","0","4/4","true","4/4","false","480 -216 0 24 0 0"
"285","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"286","8","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"287","6","6","FECHA","true","6","6","0","4/4","true","4/4","false","180 -36 0 0 0 0"
"288","7","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"289","8","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"290","8","12","FALHA","false","6","6","0","4/4","true","4/4","true","264 -72 96 0 0 0"
"291","8","12","FALHA","false","6","6","0","4/4","true","4/4","true","144 -168 336 24 -48 0"
"292","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"293","10","3","FALHA","false","6","6","0","4/4","true","4/4","true","72 -6 0 6 -48 48"
"294","3","12","FECHA","true","6","6","0","4/4","true","4/4","false","360 -72 0 0 0 0"
"295","4","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"296","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"297","5","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"298","5","24","FALHA","false","6","6","0","4/4","true","4/4","true","624 -144 96 0 0 0"
"299","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"300","7","12","FALHA","false","6","6","0","4/4","true","4/4","true","264 -72 96 0 0 0"
"301","4","48","FECHA","true","6","6","0","4/4","true","4/4","false","1920 -864 0 96 0 0"
"302","5","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"303","5","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"304","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"305","5","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"306","6","48","FECHA","false","6","6","0","4/4","true","4/4","true","960 -672 960 96 -192 0"
"307","6","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"308","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"309","5","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"310","6","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"311","6","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"312","7","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"313","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"314","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"315","7","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"316","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"317","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"318","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"319","7","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"320","6","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"321","7","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"322","7","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"323","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"324","7","24","FALHA","false","6","6","0","4/4","true","4/4","true","288 -336 672 48 -96 0"
"325","8","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"326","9","24","FALHA","false","6","6","0","4/4","true","4/4","true","288 -336 672 48 -96 0"
"327","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"328","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"329","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"330","7","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"331","7","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"332","7","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"333","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"334","7","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"335","8","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"336","9","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"337","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","960 -432 0 48 0 0"
"338","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"339","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"340","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"341","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"342","7","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"343","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"344","7","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"345","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"346","9","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"347","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"348","7","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"349","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"350","8","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"351","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"352","8","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"353","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"354","9","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"355","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","576 -672 1344 96 -192 0"
"356","8","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"357","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","576 -672 1344 96 -192 0"
"358","9","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"359","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"360","9","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"361","9","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"362","10","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"363","7","12","FALHA","false","6","6","0","4/4","true","4/4","true","144 -168 336 24 -48 0"
"364","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"365","9","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"366","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"367","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"368","10","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"369","11","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"370","4","12","FECHA","true","6","6","0","4/4","true","4/4","false","480 -216 0 24 0 0"
"371","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"372","6","12","FECHA","true","6","6","0","4/4","true","4/4","false","360 -72 0 0 0 0"
"373","5","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"374","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"375","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"376","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"377","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"378","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"379","8","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"380","6","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"381","7","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"382","7","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"383","8","24","FALHA","false","6","6","0","4/4","true","4/4","true","288 -336 672 48 -96 0"
"384","6","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"385","7","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"386","8","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"387","7","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"388","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"389","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"390","9","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"391","8","12","FALHA","false","6","6","0","4/4","true","4/4","true","264 -72 96 0 0 0"
"392","9","24","FALHA","false","6","6","0","4/4","true","4/4","true","288 -336 672 48 -96 0"
"393","10","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"394","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"395","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","960 -432 0 48 0 0"
"396","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"397","7","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"398","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"399","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"400","7","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"401","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"402","6","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"403","7","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"404","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"405","8","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"406","7","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"407","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"408","8","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"409","9","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"410","7","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"411","8","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"412","8","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"413","9","24","FALHA","false","6","6","0","4/4","true","4/4","true","288 -336 672 48 -96 0"
"414","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"415","8","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"416","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"417","9","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"418","8","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"419","9","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"420","9","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"421","10","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"422","7","24","FALHA","false","6","6","0","4/4","true","4/4","true","288 -336 672 48 -96 0"
"423","8","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"424","8","24","FALHA","false","6","6","0","4/4","true","4/4","true","288 -336 672 48 -96 0"
"425","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"426","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"427","9","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"428","9","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"429","10","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"430","9","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"431","10","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"432","10","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"433","11","24","FALHA","false","6","6","0","4/4","true","4/4","true","288 -336 672 48 -96 0"
"434","6","12","FALHA","false","6","6","0","4/4","true","4/4","true","264 -72 96 0 0 0"
"435","7","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"436","8","12","FECHA","true","6","6","0","4/4","true","4/4","false","360 -72 0 0 0 0"
"437","7","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"438","8","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"439","8","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"440","9","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"441","8","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"442","9","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"443","10","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"444","8","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"445","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"446","9","24","FALHA","false","6","6","0","4/4","true","4/4","true","576 -48 0 48 -384 384"
"447","10","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"448","8","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"449","9","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"450","10","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"451","9","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"452","10","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"453","10","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"454","11","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"455","10","12","FALHA","false","6","6","0","4/4","true","4/4","true","288 -24 0 24 -192 192"
"456","11","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"457","12","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"458","4","3","FECHA","true","10","10","0","4/4","true","4/4","false","180 -141 0 36 0 0 -3 0 0 0"
"459","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"460","6","12","FECHA","true","6","6","0","4/4","true","4/4","false","420 -144 0 12 0 0"
"461","6","12","FECHA","true","6","6","0","4/4","true","4/4","false","540 -288 0 36 0 0"
"462","6","12","FECHA","true","6","6","0","4/4","true","4/4","false","360 -72 0 0 0 0"
"463","7","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"464","8","6","FECHA","true","6","6","0","4/4","true","4/4","false","270 -144 0 18 0 0"
"465","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"466","6","24","FALHA","false","6","6","0","4/4","true","4/4","true","624 -144 96 0 0 0"
"467","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"468","7","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"469","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"470","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"471","7","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"472","8","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"473","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"474","8","12","FECHA","true","6","6","0","4/4","true","4/4","false","420 -144 0 12 0 0"
"475","8","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"476","8","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"477","9","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"478","10","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"479","8","6","FECHA","false","REJEITADO","","","0/4","false","0/4","null",""
"480","8","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"481","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"482","8","6","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"483","9","24","FALHA","false","6","6","0","4/4","true","4/4","true","576 -48 0 48 -384 384"
"484","10","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"485","8","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"486","9","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"487","10","12","FALHA","false","6","6","0","4/4","true","4/4","true","288 -24 0 24 -192 192"
"488","10","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"489","10","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"490","11","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"491","12","3","FECHA","false","REJEITADO","","","0/4","false","0/4","null",""
"492","5","6","FALHA","false","6","6","0","4/4","true","4/4","true","132 -36 48 0 0 0"
"493","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"494","7","12","FECHA","true","6","6","0","4/4","true","4/4","false","360 -72 0 0 0 0"
"495","7","12","FALHA","false","6","6","0","4/4","true","4/4","true","264 -72 96 0 0 0"
"496","7","12","FECHA","true","6","6","0","4/4","true","4/4","false","420 -144 0 12 0 0"
"497","8","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"498","9","6","FALHA","false","6","6","0","4/4","true","4/4","true","72 -84 168 12 -24 0"
"499","6","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"500","7","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"501","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"502","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"503","8","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"504","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"505","9","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"506","8","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"507","9","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"508","10","24","FALHA","false","6","6","0","4/4","true","4/4","true","288 -336 672 48 -96 0"
"509","7","12","FALHA","false","6","6","0","4/4","true","4/4","true","264 -72 96 0 0 0"
"510","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"511","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"512","9","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"513","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"514","10","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"515","11","12","FALHA","false","6","6","0","4/4","true","4/4","true","144 -168 336 24 -48 0"
"516","7","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"517","8","24","FECHA","false","REJEITADO","","","0/4","false","0/4","null",""
"518","8","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"519","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"520","9","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"521","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"522","10","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"523","9","12","FALHA","false","6","6","0","4/4","true","4/4","true","288 -24 0 24 -192 192"
"524","10","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"525","11","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"526","7","12","FALHA","false","6","6","0","4/4","true","4/4","true","144 -168 336 24 -48 0"
"527","8","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"528","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"529","9","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"530","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"531","10","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"532","11","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"533","8","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"534","9","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"535","9","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"536","10","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"537","10","24","FALHA","false","6","6","0","4/4","true","4/4","true","288 -336 672 48 -96 0"
"538","10","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"539","11","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"540","10","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"541","11","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"542","12","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"543","9","6","FALHA","false","6","6","0","4/4","true","4/4","true","144 -12 0 12 -96 96"
"544","10","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"545","11","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"546","11","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"547","11","12","FECHA","false","REJEITADO","","","0/4","false","0/4","null",""
"548","12","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"549","13","6","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"550","6","1","FECHA","false","10","10","0","4/4","true","4/4","true","0 -40 80 18 -36 0 -2 4 0 0"
"551","7","8","FALHA","false","6","6","0","4/4","true","4/4","true","96 -112 224 16 -32 0"
"552","8","4","FALHA","false","6","6","0","4/4","true","4/4","true","48 -56 112 8 -16 0"
"553","8","12","FECHA","false","6","6","0","4/4","true","4/4","true","240 -168 240 24 -48 0"
"554","8","12","FALHA","false","6","6","0","4/4","true","4/4","true","264 -72 96 0 0 0"
"555","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"556","10","6","FALHA","false","6","6","0","4/4","true","4/4","true","72 -84 168 12 -24 0"
"557","9","8","FALHA","false","6","6","0","4/4","true","4/4","true","96 -112 224 16 -32 0"
"558","9","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"559","10","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"560","10","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"561","11","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"562","12","4","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"563","10","2","FECHA","false","10","10","0","4/4","true","4/4","true","0 -80 160 36 -72 0 -4 8 0 0"
"564","10","8","FALHA","false","6","6","0","4/4","true","4/4","true","96 -112 224 16 -32 0"
"565","11","8","FALHA","false","6","6","0","4/4","true","4/4","true","96 -112 224 16 -32 0"
"566","10","6","FECHA","false","6","6","0","4/4","true","4/4","true","120 -84 120 12 -24 0"
"567","11","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"568","12","12","FALHA","false","6","6","0","4/4","true","4/4","true","144 -168 336 24 -48 0"
"569","12","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"570","13","8","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"571","14","1","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""

## research/tarefas/T-053/outbox/tabelas/anomalia_36_sobreviventes.csv

orbita,grau,tam,fecha_em,primos,classe1,classe5,quasi_polinomio
28,5,6,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
37,5,48,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
38,6,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
41,5,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
45,7,12,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
88,5,48,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
98,6,48,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
100,7,48,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
102,7,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
103,8,12,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
217,5,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
220,7,12,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
221,6,8,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
222,6,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
223,7,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
224,7,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
225,8,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
226,9,4,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
231,6,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
253,9,12,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
306,6,48,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
346,9,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
380,6,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
411,8,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
431,10,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
479,8,6,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
491,12,3,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
499,6,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
503,8,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
512,9,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
517,8,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
547,11,12,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
550,6,1,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
553,8,12,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
563,10,2,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
566,10,6,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false

## research/tarefas/T-053/outbox/tabelas/polinomialidade_orbitas.csv

orbita,grau_orbita,tamanho_orbita,fecha_no_gate,eh_polinomio_em_p,grau_do_polinomio,predicoes_exatas,P_em_5,vale_em_composto,vale_em_negativo,vale_em_zero
1,1,8,FECHA,true,3,11/11,0,true,true,true
2,2,4,FECHA,true,3,11/11,0,true,true,true
3,2,12,FECHA,true,3,11/11,0,true,true,true
4,2,12,FECHA,true,2,11/11,0,true,true,true
5,3,24,FECHA,true,2,11/11,0,true,true,true
6,4,6,FECHA,true,3,11/11,0,true,true,true
7,3,8,FECHA,true,2,11/11,0,true,true,true
8,3,24,FECHA,true,2,11/11,0,true,true,true
9,4,24,FECHA,true,2,11/11,0,true,true,true
10,4,24,FECHA,true,2,11/11,0,true,true,true
11,5,24,FECHA,true,2,11/11,0,true,true,true
12,6,4,FECHA,true,2,11/11,0,true,true,true
13,4,2,FECHA,true,2,11/11,0,true,true,true
14,4,8,FECHA,true,1,11/11,0,true,true,true
15,5,8,FECHA,true,1,11/11,0,true,true,true
16,4,6,FECHA,true,2,11/11,0,true,true,true
17,5,24,FECHA,true,1,11/11,0,true,true,true
18,6,12,FECHA,true,2,11/11,0,true,true,true
19,6,12,FECHA,true,1,11/11,0,true,true,true
20,7,8,FECHA,true,1,11/11,0,true,true,true
21,8,1,FECHA,true,2,11/11,0,true,true,true
22,1,6,FECHA,true,2,11/11,0,true,true,true
23,2,24,FECHA,true,3,11/11,0,true,true,true
24,3,12,FECHA,true,2,11/11,0,true,true,true
25,3,12,FECHA,true,2,11/11,0,true,true,true
26,3,12,FECHA,true,3,11/11,0,true,true,true
27,4,24,FECHA,true,2,11/11,0,true,true,true
28,5,6,FECHA,false,,0/11,,,,
29,2,24,FECHA,true,2,11/11,0,true,true,true
30,3,48,FECHA,true,2,11/11,0,true,true,true
31,3,48,FECHA,true,2,11/11,0,true,true,true
32,4,48,FECHA,true,2,11/11,0,true,true,true
33,4,24,FECHA,true,2,11/11,0,true,true,true
34,4,48,FECHA,true,2,11/11,0,true,true,true
35,5,48,FECHA,true,2,11/11,0,true,true,true
36,4,24,FECHA,true,1,11/11,0,true,true,true
37,5,48,FECHA,false,,0/11,,,,
38,6,24,FECHA,false,,0/11,,,,
39,3,12,FECHA,true,1,11/11,0,true,true,true
40,4,48,FECHA,true,2,11/11,0,true,true,true
41,5,24,FECHA,false,,0/11,,,,
42,5,24,FECHA,true,2,11/11,0,true,true,true
43,5,24,FECHA,true,2,11/11,0,true,true,true
44,6,48,FECHA,true,2,11/11,0,true,true,true
45,7,12,FECHA,false,,0/11,,,,
46,3,12,FECHA,true,1,11/11,0,true,true,true
47,4,24,FECHA,true,2,11/11,0,true,true,true
48,4,24,FECHA,true,2,11/11,0,true,true,true
49,5,24,FECHA,true,1,11/11,0,true,true,true
50,5,12,FECHA,true,1,11/11,0,true,true,true
51,5,24,FECHA,true,2,11/11,0,true,true,true
52,6,24,FECHA,true,1,11/11,0,true,true,true
53,5,12,FALHA,false,,0/11,,,,
54,6,24,FALHA,false,,0/11,,,,
55,7,12,FALHA,false,,0/11,,,,
56,3,12,FECHA,true,1,11/11,0,true,true,true
57,4,48,FECHA,true,1,11/11,0,true,true,true
58,5,24,FALHA,false,,0/11,,,,
59,5,24,FECHA,true,1,11/11,0,true,true,true
60,5,24,FALHA,false,,0/11,,,,
61,6,48,FALHA,false,,0/11,,,,
62,7,12,FALHA,false,,0/11,,,,
63,4,24,FECHA,true,1,11/11,0,true,true,true
64,5,48,FECHA,true,1,11/11,0,true,true,true
65,5,48,FALHA,false,,0/11,,,,
66,6,48,FALHA,false,,0/11,,,,
67,6,24,FECHA,true,1,11/11,0,true,true,true
68,6,48,FECHA,true,1,11/11,0,true,true,true
69,7,48,FALHA,false,,0/11,,,,
70,6,24,FECHA,true,1,11/11,0,true,true,true
71,7,48,FALHA,false,,0/11,,,,
72,8,24,FALHA,false,,0/11,,,,
73,5,6,FALHA,false,,0/11,,,,
74,6,24,FECHA,true,2,11/11,0,true,true,true
75,7,12,FALHA,false,,0/11,,,,
76,7,12,FECHA,true,1,11/11,0,true,true,true
77,7,12,FECHA,true,2,11/11,0,true,true,true
78,8,24,FECHA,true,1,11/11,0,true,true,true
79,9,6,FALHA,false,,0/11,,,,
80,2,12,FECHA,true,3,11/11,0,true,true,true
81,3,24,FECHA,true,2,11/11,0,true,true,true
82,4,12,FECHA,true,2,11/11,0,true,true,true
83,3,48,FECHA,true,2,11/11,0,true,true,true
84,4,48,FECHA,true,2,11/11,0,true,true,true
85,4,48,FECHA,true,2,11/11,0,true,true,true
86,5,48,FECHA,true,2,11/11,0,true,true,true
87,4,24,FECHA,true,2,11/11,0,true,true,true
88,5,48,FECHA,false,,0/11,,,,
89,6,24,FECHA,true,2,11/11,0,true,true,true
90,4,24,FECHA,true,3,11/11,0,true,true,true
91,5,24,FECHA,true,2,11/11,0,true,true,true
92,5,24,FECHA,true,2,11/11,0,true,true,true
93,6,24,FECHA,true,2,11/11,0,true,true,true
94,4,24,FECHA,true,2,11/11,0,true,true,true
95,5,48,FECHA,true,2,11/11,0,true,true,true
96,6,24,FECHA,true,2,11/11,0,true,true,true
97,5,48,FECHA,true,2,11/11,0,true,true,true
98,6,48,FECHA,false,,0/11,,,,
99,6,48,FECHA,true,2,11/11,0,true,true,true
100,7,48,FECHA,false,,0/11,,,,
101,6,12,FECHA,true,2,11/11,0,true,true,true
102,7,24,FECHA,false,,0/11,,,,
103,8,12,FECHA,false,,0/11,,,,
104,3,24,FECHA,true,2,11/11,0,true,true,true
105,4,24,FECHA,true,2,11/11,0,true,true,true
106,4,24,FECHA,true,1,11/11,0,true,true,true
107,5,24,FECHA,true,1,11/11,0,true,true,true
108,4,48,FECHA,true,2,11/11,0,true,true,true
109,5,48,FECHA,true,1,11/11,0,true,true,true
110,5,48,FECHA,true,1,11/11,0,true,true,true
111,6,48,FECHA,true,1,11/11,0,true,true,true
112,4,48,FECHA,true,1,11/11,0,true,true,true
113,5,48,FALHA,false,,0/11,,,,
114,5,48,FALHA,false,,0/11,,,,
115,6,48,FECHA,true,1,11/11,0,true,true,true
116,5,48,FALHA,false,,0/11,,,,
117,6,48,FALHA,false,,0/11,,,,
118,6,48,FALHA,false,,0/11,,,,
119,7,48,FALHA,false,,0/11,,,,
120,5,24,FECHA,true,2,11/11,0,true,true,true
121,6,24,FECHA,true,2,11/11,0,true,true,true
122,6,24,FECHA,true,1,11/11,0,true,true,true
123,7,24,FECHA,true,1,11/11,0,true,true,true
124,5,48,FECHA,true,1,11/11,0,true,true,true
125,6,48,FALHA,false,,0/11,,,,
126,6,48,FECHA,true,1,11/11,0,true,true,true
127,7,48,FALHA,false,,0/11,,,,
128,6,48,FALHA,false,,0/11,,,,
129,7,48,FALHA,false,,0/11,,,,
130,7,48,FALHA,false,,0/11,,,,
131,8,48,FALHA,false,,0/11,,,,
132,5,24,FECHA,true,2,11/11,0,true,true,true
133,6,24,FECHA,true,2,11/11,0,true,true,true
134,6,24,FALHA,false,,0/11,,,,
135,7,24,FALHA,false,,0/11,,,,
136,6,48,FECHA,true,2,11/11,0,true,true,true
137,7,48,FALHA,false,,0/11,,,,
138,7,48,FALHA,false,,0/11,,,,
139,8,48,FALHA,false,,0/11,,,,
140,7,24,FALHA,false,,0/11,,,,
141,8,24,FALHA,false,,0/11,,,,
142,8,24,FALHA,false,,0/11,,,,
143,9,24,FALHA,false,,0/11,,,,
144,4,12,FECHA,true,2,11/11,0,true,true,true
145,5,24,FALHA,false,,0/11,,,,
146,6,12,FECHA,true,2,11/11,0,true,true,true
147,5,48,FECHA,true,1,11/11,0,true,true,true
148,6,48,FALHA,false,,0/11,,,,
149,6,48,FECHA,true,1,11/11,0,true,true,true
150,7,48,FALHA,false,,0/11,,,,
151,6,24,FECHA,true,2,11/11,0,true,true,true
152,7,48,FALHA,false,,0/11,,,,
153,8,24,FALHA,false,,0/11,,,,
154,6,24,FECHA,true,2,11/11,0,true,true,true
155,7,24,FECHA,true,1,11/11,0,true,true,true
156,7,24,FECHA,true,1,11/11,0,true,true,true
157,8,24,FECHA,true,2,11/11,0,true,true,true
158,6,24,FECHA,true,2,11/11,0,true,true,true
159,7,48,FECHA,true,1,11/11,0,true,true,true
160,8,24,FECHA,true,1,11/11,0,true,true,true
161,7,48,FALHA,false,,0/11,,,,
162,8,48,FALHA,false,,0/11,,,,
163,8,48,FALHA,false,,0/11,,,,
164,9,48,FALHA,false,,0/11,,,,
165,8,12,FALHA,false,,0/11,,,,
166,9,24,FALHA,false,,0/11,,,,
167,10,12,FALHA,false,,0/11,,,,
168,3,4,FECHA,true,1,11/11,0,true,true,true
169,4,8,FECHA,true,2,11/11,0,true,true,true
170,5,4,FECHA,true,1,11/11,0,true,true,true
171,4,24,FECHA,true,2,11/11,0,true,true,true
172,5,24,FECHA,true,1,11/11,0,true,true,true
173,5,24,FECHA,true,2,11/11,0,true,true,true
174,6,24,FECHA,true,1,11/11,0,true,true,true
175,5,12,FALHA,false,,0/11,,,,
176,6,24,FECHA,true,1,11/11,0,true,true,true
177,7,12,FALHA,false,,0/11,,,,
178,5,24,FECHA,true,1,11/11,0,true,true,true
179,6,24,FECHA,true,2,11/11,0,true,true,true
180,6,24,FECHA,true,2,11/11,0,true,true,true
181,7,24,FECHA,true,1,11/11,0,true,true,true
182,5,24,FECHA,true,1,11/11,0,true,true,true
183,6,48,FECHA,true,1,11/11,0,true,true,true
184,7,24,FALHA,false,,0/11,,,,
185,6,48,FALHA,false,,0/11,,,,
186,7,48,FALHA,false,,0/11,,,,
187,7,48,FALHA,false,,0/11,,,,
188,8,48,FALHA,false,,0/11,,,,
189,7,12,FALHA,false,,0/11,,,,
190,8,24,FALHA,false,,0/11,,,,
191,9,12,FALHA,false,,0/11,,,,
192,6,8,FECHA,true,2,11/11,0,true,true,true
193,7,8,FECHA,true,1,11/11,0,true,true,true
194,7,8,FECHA,true,2,11/11,0,true,true,true
195,8,8,FECHA,true,1,11/11,0,true,true,true
196,6,24,FECHA,true,2,11/11,0,true,true,true
197,7,24,FECHA,true,2,11/11,0,true,true,true
198,7,24,FECHA,true,1,11/11,0,true,true,true
199,8,24,FECHA,true,1,11/11,0,true,true,true
200,7,24,FECHA,true,1,11/11,0,true,true,true
201,8,24,FALHA,false,,0/11,,,,
202,8,24,FECHA,true,1,11/11,0,true,true,true
203,9,24,FALHA,false,,0/11,,,,
204,7,24,FALHA,false,,0/11,,,,
205,8,48,FALHA,false,,0/11,,,,
206,9,24,FALHA,false,,0/11,,,,
207,8,24,FALHA,false,,0/11,,,,
208,9,24,FALHA,false,,0/11,,,,
209,9,24,FALHA,false,,0/11,,,,
210,10,24,FALHA,false,,0/11,,,,
211,9,4,FALHA,false,,1/11,,,,
212,10,8,FALHA,false,,1/11,,,,
213,11,4,FALHA,false,,0/11,,,,
214,3,4,FECHA,true,1,11/11,0,true,true,true
215,4,24,FECHA,true,2,11/11,0,true,true,true
216,5,12,FECHA,true,2,11/11,0,true,true,true
217,5,24,FECHA,false,,0/11,,,,
218,5,24,FECHA,true,2,11/11,0,true,true,true
219,6,48,FECHA,true,2,11/11,0,true,true,true
220,7,12,FECHA,false,,0/11,,,,
221,6,8,FECHA,false,,0/11,,,,
222,6,24,FECHA,false,,0/11,,,,
223,7,24,FECHA,false,,0/11,,,,
224,7,24,FECHA,false,,0/11,,,,
225,8,24,FECHA,false,,0/11,,,,
226,9,4,FECHA,false,,0/11,,,,
227,4,8,FECHA,true,1,11/11,0,true,true,true
228,5,24,FALHA,false,,0/11,,,,
229,5,24,FECHA,true,1,11/11,0,true,true,true
230,6,24,FECHA,true,1,11/11,0,true,true,true
231,6,24,FECHA,false,,0/11,,,,
232,6,48,FALHA,false,,0/11,,,,
233,7,48,FALHA,false,,0/11,,,,
234,6,24,FALHA,false,,0/11,,,,
235,7,48,FALHA,false,,0/11,,,,
236,8,24,FALHA,false,,0/11,,,,
237,7,8,FALHA,false,,0/11,,,,
238,7,24,FALHA,false,,0/11,,,,
239,8,24,FALHA,false,,0/11,,,,
240,7,24,FALHA,false,,0/11,,,,
241,8,48,FALHA,false,,0/11,,,,
242,9,24,FALHA,false,,0/11,,,,
243,7,8,FALHA,false,,0/11,,,,
244,8,24,FALHA,false,,0/11,,,,
245,9,24,FALHA,false,,0/11,,,,
246,10,8,FALHA,false,,0/11,,,,
247,5,4,FECHA,true,1,11/11,0,true,true,true
248,6,24,FECHA,true,1,11/11,0,true,true,true
249,7,12,FALHA,false,,0/11,,,,
250,7,24,FALHA,false,,0/11,,,,
251,7,24,FALHA,false,,0/11,,,,
252,8,48,FALHA,false,,0/11,,,,
253,9,12,FECHA,false,,0/11,,,,
254,8,8,FALHA,false,,0/11,,,,
255,8,24,FALHA,false,,0/11,,,,
256,9,24,FALHA,false,,0/11,,,,
257,9,24,FALHA,false,,0/11,,,,
258,10,24,FALHA,false,,0/11,,,,
259,11,4,FALHA,false,,0/11,,,,
260,2,3,FECHA,true,2,11/11,0,true,true,true
261,3,24,FECHA,true,1,11/11,0,true,true,true
262,4,12,FECHA,true,1,11/11,0,true,true,true
263,4,24,FECHA,true,2,11/11,0,true,true,true
264,4,24,FECHA,true,2,11/11,0,true,true,true
265,5,48,FALHA,false,,0/11,,,,
266,6,12,FECHA,true,1,11/11,0,true,true,true
267,4,12,FECHA,true,1,11/11,0,true,true,true
268,5,24,FECHA,true,1,11/11,0,true,true,true
269,5,24,FECHA,true,1,11/11,0,true,true,true
270,6,24,FALHA,false,,0/11,,,,
271,4,12,FECHA,true,1,11/11,0,true,true,true
272,5,48,FECHA,true,2,11/11,0,true,true,true
273,6,24,FECHA,true,1,11/11,0,true,true,true
274,5,24,FALHA,false,,0/11,,,,
275,6,48,FALHA,false,,0/11,,,,
276,6,48,FECHA,true,1,11/11,0,true,true,true
277,7,48,FALHA,false,,0/11,,,,
278,6,6,FALHA,false,,0/11,,,,
279,7,24,FALHA,false,,0/11,,,,
280,8,12,FALHA,false,,0/11,,,,
281,6,6,FECHA,true,2,11/11,0,true,true,true
282,6,24,FECHA,true,1,11/11,0,true,true,true
283,7,24,FECHA,true,1,11/11,0,true,true,true
284,6,12,FECHA,true,2,11/11,0,true,true,true
285,7,48,FALHA,false,,0/11,,,,
286,8,24,FECHA,true,1,11/11,0,true,true,true
287,6,6,FECHA,true,1,11/11,0,true,true,true
288,7,24,FALHA,false,,0/11,,,,
289,8,24,FALHA,false,,0/11,,,,
290,8,12,FALHA,false,,0/11,,,,
291,8,12,FALHA,false,,0/11,,,,
292,9,24,FALHA,false,,0/11,,,,
293,10,3,FALHA,false,,1/11,,,,
294,3,12,FECHA,true,1,11/11,0,true,true,true
295,4,48,FECHA,true,2,11/11,0,true,true,true
296,5,24,FECHA,true,1,11/11,0,true,true,true
297,5,24,FALHA,false,,0/11,,,,
298,5,24,FALHA,false,,0/11,,,,
299,6,48,FECHA,true,1,11/11,0,true,true,true
300,7,12,FALHA,false,,0/11,,,,
301,4,48,FECHA,true,2,11/11,0,true,true,true
302,5,48,FALHA,false,,0/11,,,,
303,5,48,FECHA,true,1,11/11,0,true,true,true
304,6,48,FECHA,true,2,11/11,0,true,true,true
305,5,48,FALHA,false,,0/11,,,,
306,6,48,FECHA,false,,0/11,,,,
307,6,48,FALHA,false,,0/11,,,,
308,7,48,FALHA,false,,0/11,,,,
309,5,48,FECHA,true,2,11/11,0,true,true,true
310,6,48,FALHA,false,,0/11,,,,
311,6,48,FALHA,false,,0/11,,,,
312,7,48,FALHA,false,,0/11,,,,
313,6,48,FECHA,true,1,11/11,0,true,true,true
314,7,48,FALHA,false,,0/11,,,,
315,7,48,FALHA,false,,0/11,,,,
316,8,48,FALHA,false,,0/11,,,,
317,5,24,FECHA,true,1,11/11,0,true,true,true
318,6,48,FECHA,true,1,11/11,0,true,true,true
319,7,24,FALHA,false,,0/11,,,,
320,6,48,FALHA,false,,0/11,,,,
321,7,48,FALHA,false,,0/11,,,,
322,7,48,FALHA,false,,0/11,,,,
323,8,48,FALHA,false,,0/11,,,,
324,7,24,FALHA,false,,0/11,,,,
325,8,48,FALHA,false,,0/11,,,,
326,9,24,FALHA,false,,0/11,,,,
327,5,24,FECHA,true,1,11/11,0,true,true,true
328,6,48,FECHA,true,2,11/11,0,true,true,true
329,6,48,FECHA,true,1,11/11,0,true,true,true
330,7,48,FECHA,true,2,11/11,0,true,true,true
331,7,24,FALHA,false,,0/11,,,,
332,7,48,FECHA,true,1,11/11,0,true,true,true
333,8,48,FALHA,false,,0/11,,,,
334,7,24,FALHA,false,,0/11,,,,
335,8,48,FECHA,true,1,11/11,0,true,true,true
336,9,24,FALHA,false,,0/11,,,,
337,5,24,FECHA,true,2,11/11,0,true,true,true
338,6,48,FECHA,true,1,11/11,0,true,true,true
339,6,48,FECHA,true,2,11/11,0,true,true,true
340,7,48,FALHA,false,,0/11,,,,
341,7,48,FALHA,false,,0/11,,,,
342,7,24,FALHA,false,,0/11,,,,
343,8,48,FALHA,false,,0/11,,,,
344,7,24,FALHA,false,,0/11,,,,
345,8,48,FALHA,false,,0/11,,,,
346,9,24,FECHA,false,,0/11,,,,
347,6,48,FECHA,true,1,11/11,0,true,true,true
348,7,48,FECHA,true,1,11/11,0,true,true,true
349,7,48,FALHA,false,,0/11,,,,
350,8,48,FECHA,true,1,11/11,0,true,true,true
351,7,48,FALHA,false,,0/11,,,,
352,8,48,FALHA,false,,0/11,,,,
353,8,48,FALHA,false,,0/11,,,,
354,9,48,FALHA,false,,0/11,,,,
355,7,48,FALHA,false,,0/11,,,,
356,8,48,FALHA,false,,0/11,,,,
357,8,48,FALHA,false,,0/11,,,,
358,9,48,FALHA,false,,0/11,,,,
359,8,48,FALHA,false,,0/11,,,,
360,9,48,FALHA,false,,0/11,,,,
361,9,48,FALHA,false,,0/11,,,,
362,10,48,FALHA,false,,0/11,,,,
363,7,12,FALHA,false,,0/11,,,,
364,8,48,FALHA,false,,0/11,,,,
365,9,24,FALHA,false,,0/11,,,,
366,9,24,FALHA,false,,0/11,,,,
367,9,24,FALHA,false,,0/11,,,,
368,10,48,FALHA,false,,0/11,,,,
369,11,12,FALHA,false,,0/11,,,,
370,4,12,FECHA,true,2,11/11,0,true,true,true
371,5,24,FECHA,true,1,11/11,0,true,true,true
372,6,12,FECHA,true,1,11/11,0,true,true,true
373,5,48,FALHA,false,,0/11,,,,
374,6,48,FECHA,true,2,11/11,0,true,true,true
375,6,48,FECHA,true,1,11/11,0,true,true,true
376,7,48,FALHA,false,,0/11,,,,
377,6,24,FECHA,true,1,11/11,0,true,true,true
378,7,48,FALHA,false,,0/11,,,,
379,8,24,FECHA,true,1,11/11,0,true,true,true
380,6,24,FECHA,false,,0/11,,,,
381,7,24,FALHA,false,,0/11,,,,
382,7,24,FALHA,false,,0/11,,,,
383,8,24,FALHA,false,,0/11,,,,
384,6,24,FALHA,false,,0/11,,,,
385,7,48,FALHA,false,,0/11,,,,
386,8,24,FALHA,false,,0/11,,,,
387,7,48,FALHA,false,,0/11,,,,
388,8,48,FALHA,false,,0/11,,,,
389,8,48,FALHA,false,,0/11,,,,
390,9,48,FALHA,false,,0/11,,,,
391,8,12,FALHA,false,,0/11,,,,
392,9,24,FALHA,false,,0/11,,,,
393,10,12,FALHA,false,,0/11,,,,
394,5,24,FECHA,true,1,11/11,0,true,true,true
395,6,24,FECHA,true,2,11/11,0,true,true,true
396,6,24,FECHA,true,1,11/11,0,true,true,true
397,7,24,FECHA,true,1,11/11,0,true,true,true
398,6,48,FECHA,true,2,11/11,0,true,true,true
399,7,48,FALHA,false,,0/11,,,,
400,7,48,FECHA,true,1,11/11,0,true,true,true
401,8,48,FALHA,false,,0/11,,,,
402,6,48,FALHA,false,,0/11,,,,
403,7,48,FECHA,true,1,11/11,0,true,true,true
404,7,48,FALHA,false,,0/11,,,,
405,8,48,FECHA,true,1,11/11,0,true,true,true
406,7,48,FECHA,true,1,11/11,0,true,true,true
407,8,48,FALHA,false,,0/11,,,,
408,8,48,FECHA,true,2,11/11,0,true,true,true
409,9,48,FALHA,false,,0/11,,,,
410,7,24,FALHA,false,,0/11,,,,
411,8,24,FECHA,false,,0/11,,,,
412,8,24,FALHA,false,,0/11,,,,
413,9,24,FALHA,false,,0/11,,,,
414,7,48,FALHA,false,,0/11,,,,
415,8,48,FALHA,false,,0/11,,,,
416,8,48,FALHA,false,,0/11,,,,
417,9,48,FALHA,false,,0/11,,,,
418,8,48,FALHA,false,,0/11,,,,
419,9,48,FALHA,false,,0/11,,,,
420,9,48,FALHA,false,,0/11,,,,
421,10,48,FALHA,false,,0/11,,,,
422,7,24,FALHA,false,,0/11,,,,
423,8,24,FALHA,false,,0/11,,,,
424,8,24,FALHA,false,,0/11,,,,
425,9,24,FALHA,false,,0/11,,,,
426,8,48,FALHA,false,,0/11,,,,
427,9,48,FALHA,false,,0/11,,,,
428,9,48,FALHA,false,,0/11,,,,
429,10,48,FALHA,false,,0/11,,,,
430,9,24,FALHA,false,,0/11,,,,
431,10,24,FECHA,false,,0/11,,,,
432,10,24,FALHA,false,,0/11,,,,
433,11,24,FALHA,false,,0/11,,,,
434,6,12,FALHA,false,,0/11,,,,
435,7,24,FALHA,false,,0/11,,,,
436,8,12,FECHA,true,1,11/11,0,true,true,true
437,7,48,FALHA,false,,0/11,,,,
438,8,48,FALHA,false,,0/11,,,,
439,8,48,FECHA,true,1,11/11,0,true,true,true
440,9,48,FALHA,false,,0/11,,,,
441,8,24,FECHA,true,1,11/11,0,true,true,true
442,9,48,FALHA,false,,0/11,,,,
443,10,24,FALHA,false,,0/11,,,,
444,8,24,FALHA,false,,0/11,,,,
445,9,24,FALHA,false,,0/11,,,,
446,9,24,FALHA,false,,1/11,,,,
447,10,24,FALHA,false,,0/11,,,,
448,8,24,FALHA,false,,0/11,,,,
449,9,48,FALHA,false,,0/11,,,,
450,10,24,FALHA,false,,0/11,,,,
451,9,48,FALHA,false,,0/11,,,,
452,10,48,FALHA,false,,0/11,,,,
453,10,48,FALHA,false,,0/11,,,,
454,11,48,FALHA,false,,0/11,,,,
455,10,12,FALHA,false,,1/11,,,,
456,11,24,FALHA,false,,0/11,,,,
457,12,12,FALHA,false,,0/11,,,,
458,4,3,FECHA,true,3,11/11,0,true,true,true
459,5,24,FECHA,true,2,11/11,0,true,true,true
460,6,12,FECHA,true,2,11/11,0,true,true,true
461,6,12,FECHA,true,2,11/11,0,true,true,true
462,6,12,FECHA,true,1,11/11,0,true,true,true
463,7,24,FECHA,true,1,11/11,0,true,true,true
464,8,6,FECHA,true,2,11/11,0,true,true,true
465,6,24,FECHA,true,2,11/11,0,true,true,true
466,6,24,FALHA,false,,0/11,,,,
467,7,48,FALHA,false,,0/11,,,,
468,7,24,FALHA,false,,0/11,,,,
469,7,48,FALHA,false,,0/11,,,,
470,8,48,FALHA,false,,0/11,,,,
471,7,24,FALHA,false,,0/11,,,,
472,8,48,FECHA,true,1,11/11,0,true,true,true
473,9,24,FALHA,false,,0/11,,,,
474,8,12,FECHA,true,2,11/11,0,true,true,true
475,8,24,FALHA,false,,0/11,,,,
476,8,24,FECHA,true,1,11/11,0,true,true,true
477,9,48,FALHA,false,,0/11,,,,
478,10,12,FALHA,false,,0/11,,,,
479,8,6,FECHA,false,,0/11,,,,
480,8,24,FALHA,false,,0/11,,,,
481,9,24,FALHA,false,,0/11,,,,
482,8,6,FALHA,false,,0/11,,,,
483,9,24,FALHA,false,,1/11,,,,
484,10,12,FALHA,false,,0/11,,,,
485,8,12,FALHA,false,,0/11,,,,
486,9,48,FALHA,false,,0/11,,,,
487,10,12,FALHA,false,,1/11,,,,
488,10,24,FALHA,false,,0/11,,,,
489,10,24,FALHA,false,,0/11,,,,
490,11,24,FALHA,false,,0/11,,,,
491,12,3,FECHA,false,,0/11,,,,
492,5,6,FALHA,false,,0/11,,,,
493,6,24,FECHA,true,2,11/11,0,true,true,true
494,7,12,FECHA,true,1,11/11,0,true,true,true
495,7,12,FALHA,false,,0/11,,,,
496,7,12,FECHA,true,2,11/11,0,true,true,true
497,8,24,FECHA,true,1,11/11,0,true,true,true
498,9,6,FALHA,false,,0/11,,,,
499,6,24,FECHA,false,,0/11,,,,
500,7,48,FALHA,false,,0/11,,,,
501,7,48,FALHA,false,,0/11,,,,
502,8,48,FALHA,false,,0/11,,,,
503,8,24,FECHA,false,,0/11,,,,
504,8,48,FALHA,false,,0/11,,,,
505,9,48,FALHA,false,,0/11,,,,
506,8,24,FALHA,false,,0/11,,,,
507,9,48,FALHA,false,,0/11,,,,
508,10,24,FALHA,false,,0/11,,,,
509,7,12,FALHA,false,,0/11,,,,
510,8,48,FALHA,false,,0/11,,,,
511,9,24,FALHA,false,,0/11,,,,
512,9,24,FECHA,false,,0/11,,,,
513,9,24,FALHA,false,,0/11,,,,
514,10,48,FALHA,false,,0/11,,,,
515,11,12,FALHA,false,,0/11,,,,
516,7,12,FALHA,false,,0/11,,,,
517,8,24,FECHA,false,,0/11,,,,
518,8,24,FALHA,false,,0/11,,,,
519,9,24,FALHA,false,,0/11,,,,
520,9,12,FALHA,false,,0/11,,,,
521,9,24,FALHA,false,,0/11,,,,
522,10,24,FALHA,false,,0/11,,,,
523,9,12,FALHA,false,,1/11,,,,
524,10,24,FALHA,false,,0/11,,,,
525,11,12,FALHA,false,,0/11,,,,
526,7,12,FALHA,false,,0/11,,,,
527,8,48,FALHA,false,,0/11,,,,
528,9,24,FALHA,false,,0/11,,,,
529,9,24,FALHA,false,,0/11,,,,
530,9,24,FALHA,false,,0/11,,,,
531,10,48,FALHA,false,,0/11,,,,
532,11,12,FALHA,false,,0/11,,,,
533,8,24,FALHA,false,,0/11,,,,
534,9,48,FALHA,false,,0/11,,,,
535,9,48,FALHA,false,,0/11,,,,
536,10,48,FALHA,false,,0/11,,,,
537,10,24,FALHA,false,,0/11,,,,
538,10,48,FALHA,false,,0/11,,,,
539,11,48,FALHA,false,,0/11,,,,
540,10,24,FALHA,false,,0/11,,,,
541,11,48,FALHA,false,,0/11,,,,
542,12,24,FALHA,false,,0/11,,,,
543,9,6,FALHA,false,,1/11,,,,
544,10,24,FALHA,false,,0/11,,,,
545,11,12,FALHA,false,,0/11,,,,
546,11,12,FALHA,false,,0/11,,,,
547,11,12,FECHA,false,,0/11,,,,
548,12,24,FALHA,false,,0/11,,,,
549,13,6,FALHA,false,,0/11,,,,
550,6,1,FECHA,false,,0/11,,,,
551,7,8,FALHA,false,,0/11,,,,
552,8,4,FALHA,false,,0/11,,,,
553,8,12,FECHA,false,,0/11,,,,
554,8,12,FALHA,false,,0/11,,,,
555,9,24,FALHA,false,,0/11,,,,
556,10,6,FALHA,false,,0/11,,,,
557,9,8,FALHA,false,,0/11,,,,
558,9,24,FALHA,false,,0/11,,,,
559,10,24,FALHA,false,,0/11,,,,
560,10,24,FALHA,false,,0/11,,,,
561,11,24,FALHA,false,,0/11,,,,
562,12,4,FALHA,false,,0/11,,,,
563,10,2,FECHA,false,,0/11,,,,
564,10,8,FALHA,false,,0/11,,,,
565,11,8,FALHA,false,,0/11,,,,
566,10,6,FECHA,false,,0/11,,,,
567,11,24,FALHA,false,,0/11,,,,
568,12,12,FALHA,false,,0/11,,,,
569,12,12,FALHA,false,,0/11,,,,
570,13,8,FALHA,false,,0/11,,,,
571,14,1,FALHA,false,,0/11,,,,

## research/tarefas/T-053/outbox/tabelas/mecanismo_divisibilidade.csv

orbita,grau,fecha,tem_modelo,anula_em_p5_u2_1,divisivel_por_p_menos_5
1,1,FECHA,true,true,true
2,2,FECHA,true,true,true
3,2,FECHA,true,true,true
4,2,FECHA,true,true,true
5,3,FECHA,true,true,true
6,4,FECHA,true,true,true
7,3,FECHA,true,true,true
8,3,FECHA,true,true,true
9,4,FECHA,true,true,true
10,4,FECHA,true,true,true
11,5,FECHA,true,true,true
12,6,FECHA,true,true,true
13,4,FECHA,true,true,true
14,4,FECHA,true,true,true
15,5,FECHA,true,true,true
16,4,FECHA,true,true,true
17,5,FECHA,true,true,true
18,6,FECHA,true,true,true
19,6,FECHA,true,true,true
20,7,FECHA,true,true,true
21,8,FECHA,true,true,true
22,1,FECHA,true,true,true
23,2,FECHA,true,true,true
24,3,FECHA,true,true,true
25,3,FECHA,true,true,true
26,3,FECHA,true,true,true
27,4,FECHA,true,true,true
28,5,FECHA,true,true,true
29,2,FECHA,true,true,true
30,3,FECHA,true,true,true
31,3,FECHA,true,true,true
32,4,FECHA,true,true,true
33,4,FECHA,true,true,true
34,4,FECHA,true,true,true
35,5,FECHA,true,true,true
36,4,FECHA,true,true,true
37,5,FECHA,true,true,true
38,6,FECHA,true,true,true
39,3,FECHA,true,true,true
40,4,FECHA,true,true,true
41,5,FECHA,true,true,true
42,5,FECHA,true,true,true
43,5,FECHA,true,true,true
44,6,FECHA,true,true,true
45,7,FECHA,true,true,true
46,3,FECHA,true,true,true
47,4,FECHA,true,true,true
48,4,FECHA,true,true,true
49,5,FECHA,true,true,true
50,5,FECHA,true,true,true
51,5,FECHA,true,true,true
52,6,FECHA,true,true,true
53,5,FALHA,true,true,false
54,6,FALHA,true,true,false
55,7,FALHA,true,true,false
56,3,FECHA,true,true,true
57,4,FECHA,true,true,true
58,5,FALHA,true,true,false
59,5,FECHA,true,true,true
60,5,FALHA,true,true,false
61,6,FALHA,true,true,false
62,7,FALHA,true,true,false
63,4,FECHA,true,true,true
64,5,FECHA,true,true,true
65,5,FALHA,true,true,false
66,6,FALHA,true,true,false
67,6,FECHA,true,true,true
68,6,FECHA,true,true,true
69,7,FALHA,true,true,false
70,6,FECHA,true,true,true
71,7,FALHA,true,true,false
72,8,FALHA,true,true,false
73,5,FALHA,true,true,false
74,6,FECHA,true,true,true
75,7,FALHA,true,true,false
76,7,FECHA,true,true,true
77,7,FECHA,true,true,true
78,8,FECHA,true,true,true
79,9,FALHA,true,true,false
80,2,FECHA,true,true,true
81,3,FECHA,true,true,true
82,4,FECHA,true,true,true
83,3,FECHA,true,true,true
84,4,FECHA,true,true,true
85,4,FECHA,true,true,true
86,5,FECHA,true,true,true
87,4,FECHA,true,true,true
88,5,FECHA,true,true,true
89,6,FECHA,true,true,true
90,4,FECHA,true,true,true
91,5,FECHA,true,true,true
92,5,FECHA,true,true,true
93,6,FECHA,true,true,true
94,4,FECHA,true,true,true
95,5,FECHA,true,true,true
96,6,FECHA,true,true,true
97,5,FECHA,true,true,true
98,6,FECHA,true,true,true
99,6,FECHA,true,true,true
100,7,FECHA,true,true,true
101,6,FECHA,true,true,true
102,7,FECHA,false,,
103,8,FECHA,false,,
104,3,FECHA,true,true,true
105,4,FECHA,true,true,true
106,4,FECHA,true,true,true
107,5,FECHA,true,true,true
108,4,FECHA,true,true,true
109,5,FECHA,true,true,true
110,5,FECHA,true,true,true
111,6,FECHA,true,true,true
112,4,FECHA,true,true,true
113,5,FALHA,true,true,false
114,5,FALHA,true,true,false
115,6,FECHA,true,true,true
116,5,FALHA,true,true,false
117,6,FALHA,true,true,false
118,6,FALHA,true,true,false
119,7,FALHA,true,true,false
120,5,FECHA,true,true,true
121,6,FECHA,true,true,true
122,6,FECHA,true,true,true
123,7,FECHA,true,true,true
124,5,FECHA,true,true,true
125,6,FALHA,true,true,false
126,6,FECHA,true,true,true
127,7,FALHA,true,true,false
128,6,FALHA,true,true,false
129,7,FALHA,true,true,false
130,7,FALHA,true,true,false
131,8,FALHA,true,true,false
132,5,FECHA,true,true,true
133,6,FECHA,true,true,true
134,6,FALHA,true,true,false
135,7,FALHA,true,true,false
136,6,FECHA,true,true,true
137,7,FALHA,false,,
138,7,FALHA,false,,
139,8,FALHA,false,,
140,7,FALHA,false,,
141,8,FALHA,false,,
142,8,FALHA,false,,
143,9,FALHA,false,,
144,4,FECHA,true,true,true
145,5,FALHA,true,true,false
146,6,FECHA,true,true,true
147,5,FECHA,true,true,true
148,6,FALHA,true,true,false
149,6,FECHA,true,true,true
150,7,FALHA,true,true,false
151,6,FECHA,true,true,true
152,7,FALHA,false,,
153,8,FALHA,false,,
154,6,FECHA,true,true,true
155,7,FECHA,true,true,true
156,7,FECHA,true,true,true
157,8,FECHA,true,true,true
158,6,FECHA,true,true,true
159,7,FECHA,true,true,true
160,8,FECHA,true,true,true
161,7,FALHA,true,true,false
162,8,FALHA,true,true,false
163,8,FALHA,true,true,false
164,9,FALHA,true,true,false
165,8,FALHA,false,,
166,9,FALHA,false,,
167,10,FALHA,false,,
168,3,FECHA,true,true,true
169,4,FECHA,true,true,true
170,5,FECHA,true,true,true
171,4,FECHA,true,true,true
172,5,FECHA,true,true,true
173,5,FECHA,true,true,true
174,6,FECHA,true,true,true
175,5,FALHA,true,true,false
176,6,FECHA,true,true,true
177,7,FALHA,true,true,false
178,5,FECHA,true,true,true
179,6,FECHA,true,true,true
180,6,FECHA,true,true,true
181,7,FECHA,true,true,true
182,5,FECHA,true,true,true
183,6,FECHA,true,true,true
184,7,FALHA,true,true,false
185,6,FALHA,true,true,false
186,7,FALHA,true,true,false
187,7,FALHA,true,true,false
188,8,FALHA,true,true,false
189,7,FALHA,false,,
190,8,FALHA,false,,
191,9,FALHA,false,,
192,6,FECHA,true,true,true
193,7,FECHA,true,true,true
194,7,FECHA,true,true,true
195,8,FECHA,true,true,true
196,6,FECHA,true,true,true
197,7,FECHA,true,true,true
198,7,FECHA,true,true,true
199,8,FECHA,true,true,true
200,7,FECHA,true,true,true
201,8,FALHA,true,true,false
202,8,FECHA,true,true,true
203,9,FALHA,true,true,false
204,7,FALHA,true,true,false
205,8,FALHA,true,true,false
206,9,FALHA,true,true,false
207,8,FALHA,false,,
208,9,FALHA,false,,
209,9,FALHA,false,,
210,10,FALHA,false,,
211,9,FALHA,true,true,false
212,10,FALHA,true,true,false
213,11,FALHA,false,,
214,3,FECHA,true,true,true
215,4,FECHA,true,true,true
216,5,FECHA,true,true,true
217,5,FECHA,true,true,true
218,5,FECHA,true,true,true
219,6,FECHA,true,true,true
220,7,FECHA,true,true,true
221,6,FECHA,true,true,true
222,6,FECHA,true,true,true
223,7,FECHA,true,true,true
224,7,FECHA,false,,
225,8,FECHA,true,true,true
226,9,FECHA,true,true,true
227,4,FECHA,true,true,true
228,5,FALHA,true,true,false
229,5,FECHA,true,true,true
230,6,FECHA,true,true,true
231,6,FECHA,true,true,true
232,6,FALHA,true,true,false
233,7,FALHA,true,true,false
234,6,FALHA,true,true,false
235,7,FALHA,false,,
236,8,FALHA,true,true,false
237,7,FALHA,true,true,false
238,7,FALHA,true,true,false
239,8,FALHA,true,true,false
240,7,FALHA,false,,
241,8,FALHA,false,,
242,9,FALHA,false,,
243,7,FALHA,true,true,false
244,8,FALHA,true,true,false
245,9,FALHA,true,true,false
246,10,FALHA,true,true,false
247,5,FECHA,true,true,true
248,6,FECHA,true,true,true
249,7,FALHA,true,true,false
250,7,FALHA,true,true,false
251,7,FALHA,false,,
252,8,FALHA,true,true,false
253,9,FECHA,true,true,true
254,8,FALHA,true,true,false
255,8,FALHA,true,true,false
256,9,FALHA,false,,
257,9,FALHA,false,,
258,10,FALHA,true,true,false
259,11,FALHA,true,true,false
260,2,FECHA,true,true,true
261,3,FECHA,true,true,true
262,4,FECHA,true,true,true
263,4,FECHA,true,true,true
264,4,FECHA,true,true,true
265,5,FALHA,true,true,false
266,6,FECHA,true,true,true
267,4,FECHA,true,true,true
268,5,FECHA,true,true,true
269,5,FECHA,true,true,true
270,6,FALHA,true,true,false
271,4,FECHA,true,true,true
272,5,FECHA,true,true,true
273,6,FECHA,true,true,true
274,5,FALHA,true,true,false
275,6,FALHA,true,true,false
276,6,FECHA,true,true,true
277,7,FALHA,false,,
278,6,FALHA,true,true,false
279,7,FALHA,true,true,false
280,8,FALHA,false,,
281,6,FECHA,true,true,true
282,6,FECHA,true,true,true
283,7,FECHA,true,true,true
284,6,FECHA,true,true,true
285,7,FALHA,true,true,false
286,8,FECHA,true,true,true
287,6,FECHA,true,true,true
288,7,FALHA,true,true,false
289,8,FALHA,false,,
290,8,FALHA,true,true,false
291,8,FALHA,true,true,false
292,9,FALHA,false,,
293,10,FALHA,true,true,false
294,3,FECHA,true,true,true
295,4,FECHA,true,true,true
296,5,FECHA,true,true,true
297,5,FALHA,true,true,false
298,5,FALHA,true,true,false
299,6,FECHA,true,true,true
300,7,FALHA,true,true,false
301,4,FECHA,true,true,true
302,5,FALHA,true,true,false
303,5,FECHA,true,true,true
304,6,FECHA,true,true,true
305,5,FALHA,true,true,false
306,6,FECHA,true,true,true
307,6,FALHA,true,true,false
308,7,FALHA,true,true,false
309,5,FECHA,true,true,true
310,6,FALHA,true,true,false
311,6,FALHA,true,true,false
312,7,FALHA,false,,
313,6,FECHA,true,true,true
314,7,FALHA,true,true,false
315,7,FALHA,false,,
316,8,FALHA,true,true,false
317,5,FECHA,true,true,true
318,6,FECHA,true,true,true
319,7,FALHA,true,true,false
320,6,FALHA,true,true,false
321,7,FALHA,false,,
322,7,FALHA,false,,
323,8,FALHA,true,true,false
324,7,FALHA,true,true,false
325,8,FALHA,false,,
326,9,FALHA,true,true,false
327,5,FECHA,true,true,true
328,6,FECHA,true,true,true
329,6,FECHA,true,true,true
330,7,FECHA,true,true,true
331,7,FALHA,true,true,false
332,7,FECHA,true,true,true
333,8,FALHA,true,true,false
334,7,FALHA,true,true,false
335,8,FECHA,true,true,true
336,9,FALHA,true,true,false
337,5,FECHA,true,true,true
338,6,FECHA,true,true,true
339,6,FECHA,true,true,true
340,7,FALHA,true,true,false
341,7,FALHA,true,true,false
342,7,FALHA,false,,
343,8,FALHA,true,true,false
344,7,FALHA,false,,
345,8,FALHA,true,true,false
346,9,FECHA,true,true,true
347,6,FECHA,true,true,true
348,7,FECHA,true,true,true
349,7,FALHA,true,true,false
350,8,FECHA,true,true,true
351,7,FALHA,true,true,false
352,8,FALHA,false,,
353,8,FALHA,true,true,false
354,9,FALHA,false,,
355,7,FALHA,true,true,false
356,8,FALHA,false,,
357,8,FALHA,true,true,false
358,9,FALHA,false,,
359,8,FALHA,true,true,false
360,9,FALHA,false,,
361,9,FALHA,true,true,false
362,10,FALHA,false,,
363,7,FALHA,true,true,false
364,8,FALHA,true,true,false
365,9,FALHA,true,true,false
366,9,FALHA,false,,
367,9,FALHA,false,,
368,10,FALHA,false,,
369,11,FALHA,false,,
370,4,FECHA,true,true,true
371,5,FECHA,true,true,true
372,6,FECHA,true,true,true
373,5,FALHA,true,true,false
374,6,FECHA,true,true,true
375,6,FECHA,true,true,true
376,7,FALHA,true,true,false
377,6,FECHA,true,true,true
378,7,FALHA,true,true,false
379,8,FECHA,true,true,true
380,6,FECHA,true,true,true
381,7,FALHA,true,true,false
382,7,FALHA,true,true,false
383,8,FALHA,true,true,false
384,6,FALHA,true,true,false
385,7,FALHA,false,,
386,8,FALHA,true,true,false
387,7,FALHA,false,,
388,8,FALHA,true,true,false
389,8,FALHA,true,true,false
390,9,FALHA,false,,
391,8,FALHA,true,true,false
392,9,FALHA,true,true,false
393,10,FALHA,false,,
394,5,FECHA,true,true,true
395,6,FECHA,true,true,true
396,6,FECHA,true,true,true
397,7,FECHA,true,true,true
398,6,FECHA,true,true,true
399,7,FALHA,true,true,false
400,7,FECHA,true,true,true
401,8,FALHA,true,true,false
402,6,FALHA,true,true,false
403,7,FECHA,true,true,true
404,7,FALHA,true,true,false
405,8,FECHA,true,true,true
406,7,FECHA,true,true,true
407,8,FALHA,true,true,false
408,8,FECHA,true,true,true
409,9,FALHA,true,true,false
410,7,FALHA,true,true,false
411,8,FECHA,true,true,true
412,8,FALHA,true,true,false
413,9,FALHA,true,true,false
414,7,FALHA,true,true,false
415,8,FALHA,false,,
416,8,FALHA,true,true,false
417,9,FALHA,false,,
418,8,FALHA,false,,
419,9,FALHA,true,true,false
420,9,FALHA,false,,
421,10,FALHA,true,true,false
422,7,FALHA,true,true,false
423,8,FALHA,true,true,false
424,8,FALHA,true,true,false
425,9,FALHA,false,,
426,8,FALHA,true,true,false
427,9,FALHA,false,,
428,9,FALHA,true,true,false
429,10,FALHA,false,,
430,9,FALHA,true,true,false
431,10,FECHA,true,true,true
432,10,FALHA,true,true,false
433,11,FALHA,true,true,false
434,6,FALHA,true,true,false
435,7,FALHA,true,true,false
436,8,FECHA,true,true,true
437,7,FALHA,false,,
438,8,FALHA,false,,
439,8,FECHA,true,true,true
440,9,FALHA,false,,
441,8,FECHA,true,true,true
442,9,FALHA,false,,
443,10,FALHA,false,,
444,8,FALHA,false,,
445,9,FALHA,false,,
446,9,FALHA,true,true,false
447,10,FALHA,false,,
448,8,FALHA,true,true,false
449,9,FALHA,false,,
450,10,FALHA,false,,
451,9,FALHA,false,,
452,10,FALHA,true,true,false
453,10,FALHA,false,,
454,11,FALHA,false,,
455,10,FALHA,true,true,false
456,11,FALHA,false,,
457,12,FALHA,false,,
458,4,FECHA,true,true,true
459,5,FECHA,true,true,true
460,6,FECHA,true,true,true
461,6,FECHA,true,true,true
462,6,FECHA,true,true,true
463,7,FECHA,true,true,true
464,8,FECHA,true,true,true
465,6,FECHA,true,true,true
466,6,FALHA,true,true,false
467,7,FALHA,true,true,false
468,7,FALHA,false,,
469,7,FALHA,true,true,false
470,8,FALHA,true,true,false
471,7,FALHA,false,,
472,8,FECHA,true,true,true
473,9,FALHA,false,,
474,8,FECHA,true,true,true
475,8,FALHA,false,,
476,8,FECHA,true,true,true
477,9,FALHA,true,true,false
478,10,FALHA,false,,
479,8,FECHA,false,,
480,8,FALHA,false,,
481,9,FALHA,false,,
482,8,FALHA,false,,
483,9,FALHA,true,true,false
484,10,FALHA,false,,
485,8,FALHA,false,,
486,9,FALHA,false,,
487,10,FALHA,true,true,false
488,10,FALHA,false,,
489,10,FALHA,false,,
490,11,FALHA,false,,
491,12,FECHA,false,,
492,5,FALHA,true,true,false
493,6,FECHA,true,true,true
494,7,FECHA,true,true,true
495,7,FALHA,true,true,false
496,7,FECHA,true,true,true
497,8,FECHA,true,true,true
498,9,FALHA,true,true,false
499,6,FECHA,true,true,true
500,7,FALHA,false,,
501,7,FALHA,true,true,false
502,8,FALHA,true,true,false
503,8,FECHA,true,true,true
504,8,FALHA,true,true,false
505,9,FALHA,true,true,false
506,8,FALHA,true,true,false
507,9,FALHA,false,,
508,10,FALHA,true,true,false
509,7,FALHA,true,true,false
510,8,FALHA,true,true,false
511,9,FALHA,false,,
512,9,FECHA,true,true,true
513,9,FALHA,false,,
514,10,FALHA,true,true,false
515,11,FALHA,true,true,false
516,7,FALHA,false,,
517,8,FECHA,false,,
518,8,FALHA,false,,
519,9,FALHA,false,,
520,9,FALHA,false,,
521,9,FALHA,false,,
522,10,FALHA,false,,
523,9,FALHA,true,true,false
524,10,FALHA,false,,
525,11,FALHA,false,,
526,7,FALHA,true,true,false
527,8,FALHA,false,,
528,9,FALHA,false,,
529,9,FALHA,true,true,false
530,9,FALHA,false,,
531,10,FALHA,false,,
532,11,FALHA,false,,
533,8,FALHA,true,true,false
534,9,FALHA,false,,
535,9,FALHA,false,,
536,10,FALHA,false,,
537,10,FALHA,true,true,false
538,10,FALHA,false,,
539,11,FALHA,false,,
540,10,FALHA,true,true,false
541,11,FALHA,false,,
542,12,FALHA,false,,
543,9,FALHA,true,true,false
544,10,FALHA,false,,
545,11,FALHA,false,,
546,11,FALHA,false,,
547,11,FECHA,false,,
548,12,FALHA,false,,
549,13,FALHA,false,,
550,6,FECHA,true,true,true
551,7,FALHA,true,true,false
552,8,FALHA,true,true,false
553,8,FECHA,true,true,true
554,8,FALHA,true,true,false
555,9,FALHA,false,,
556,10,FALHA,true,true,false
557,9,FALHA,true,true,false
558,9,FALHA,true,true,false
559,10,FALHA,false,,
560,10,FALHA,true,true,false
561,11,FALHA,false,,
562,12,FALHA,false,,
563,10,FECHA,true,true,true
564,10,FALHA,true,true,false
565,11,FALHA,true,true,false
566,10,FECHA,true,true,true
567,11,FALHA,false,,
568,12,FALHA,true,true,false
569,12,FALHA,false,,
570,13,FALHA,false,,
571,14,FALHA,false,,

## research/tarefas/T-053/outbox/tabelas/anti_r13_orbitas.csv

candidato,residuos_fora_do_gate,T_101,T_109,T_113,veredito
orbita_1(grau=1,|O|=8),101:0;109:0;113:0,-7300608,-9260160,-10359360,PERSISTE_FORA_DO_GATE
orbita_2(grau=2,|O|=4),101:0;109:0;113:0,-3650304,-4630080,-5179680,PERSISTE_FORA_DO_GATE
orbita_3(grau=2,|O|=12),101:0;109:0;113:0,-10950912,-13890240,-15539040,PERSISTE_FORA_DO_GATE
orbita_4(grau=2,|O|=12),101:0;109:0;113:0,223488,262080,282528,PERSISTE_FORA_DO_GATE
orbita_5(grau=3,|O|=24),101:0;109:0;113:0,446976,524160,565056,PERSISTE_FORA_DO_GATE
orbita_6(grau=4,|O|=6),101:0;109:0;113:0,-5475456,-6945120,-7769520,PERSISTE_FORA_DO_GATE
orbita_7(grau=3,|O|=8),101:0;109:0;113:0,225792,264576,285120,PERSISTE_FORA_DO_GATE
orbita_8(grau=3,|O|=24),101:0;109:0;113:0,216576,254592,274752,PERSISTE_FORA_DO_GATE
orbita_9(grau=4,|O|=24),101:0;109:0;113:0,216576,254592,274752,PERSISTE_FORA_DO_GATE
orbita_10(grau=4,|O|=24),101:0;109:0;113:0,446976,524160,565056,PERSISTE_FORA_DO_GATE
orbita_11(grau=5,|O|=24),101:0;109:0;113:0,216576,254592,274752,PERSISTE_FORA_DO_GATE
orbita_12(grau=6,|O|=4),101:0;109:0;113:0,112896,132288,142560,PERSISTE_FORA_DO_GATE
orbita_13(grau=4,|O|=2),101:0;109:0;113:0,56448,66144,71280,PERSISTE_FORA_DO_GATE
orbita_14(grau=4,|O|=8),101:0;109:0;113:0,-4608,-4992,-5184,PERSISTE_FORA_DO_GATE
orbita_15(grau=5,|O|=8),101:0;109:0;113:0,-4608,-4992,-5184,PERSISTE_FORA_DO_GATE
orbita_16(grau=4,|O|=6),101:0;109:0;113:0,54144,63648,68688,PERSISTE_FORA_DO_GATE
orbita_17(grau=5,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_18(grau=6,|O|=12),101:0;109:0;113:0,108288,127296,137376,PERSISTE_FORA_DO_GATE
orbita_19(grau=6,|O|=12),101:0;109:0;113:0,-6912,-7488,-7776,PERSISTE_FORA_DO_GATE
orbita_20(grau=7,|O|=8),101:0;109:0;113:0,-4608,-4992,-5184,PERSISTE_FORA_DO_GATE
orbita_21(grau=8,|O|=1),101:0;109:0;113:0,28224,33072,35640,PERSISTE_FORA_DO_GATE
orbita_22(grau=1,|O|=6),101:0;109:0;113:0,111744,131040,141264,PERSISTE_FORA_DO_GATE
orbita_23(grau=2,|O|=24),101:0;109:0;113:0,-21901824,-27780480,-31078080,PERSISTE_FORA_DO_GATE
orbita_24(grau=3,|O|=12),101:0;109:0;113:0,223488,262080,282528,PERSISTE_FORA_DO_GATE
orbita_25(grau=3,|O|=12),101:0;109:0;113:0,223488,262080,282528,PERSISTE_FORA_DO_GATE
orbita_26(grau=3,|O|=12),101:0;109:0;113:0,-10950912,-13890240,-15539040,PERSISTE_FORA_DO_GATE
orbita_27(grau=4,|O|=24),101:0;109:0;113:0,446976,524160,565056,PERSISTE_FORA_DO_GATE
orbita_28(grau=5,|O|=6),101:0;109:0;113:0,-11062656,-11924640,-2118960,PERSISTE_FORA_DO_GATE
orbita_29(grau=2,|O|=24),101:0;109:0;113:0,446976,524160,565056,PERSISTE_FORA_DO_GATE
orbita_30(grau=3,|O|=48),101:0;109:0;113:0,433152,509184,549504,PERSISTE_FORA_DO_GATE
orbita_31(grau=3,|O|=48),101:0;109:0;113:0,893952,1048320,1130112,PERSISTE_FORA_DO_GATE
orbita_32(grau=4,|O|=48),101:0;109:0;113:0,433152,509184,549504,PERSISTE_FORA_DO_GATE
orbita_33(grau=4,|O|=24),101:0;109:0;113:0,446976,524160,565056,PERSISTE_FORA_DO_GATE
orbita_34(grau=4,|O|=48),101:0;109:0;113:0,893952,1048320,1130112,PERSISTE_FORA_DO_GATE
orbita_35(grau=5,|O|=48),101:0;109:0;113:0,433152,509184,549504,PERSISTE_FORA_DO_GATE
orbita_36(grau=4,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_37(grau=5,|O|=48),101:0;109:0;113:0,893952,888576,134784,PERSISTE_FORA_DO_GATE
orbita_38(grau=6,|O|=24),101:0;109:0;113:0,446976,444288,67392,PERSISTE_FORA_DO_GATE
orbita_39(grau=3,|O|=12),101:0;109:0;113:0,-6912,-7488,-7776,PERSISTE_FORA_DO_GATE
orbita_40(grau=4,|O|=48),101:0;109:0;113:0,893952,1048320,1130112,PERSISTE_FORA_DO_GATE
orbita_41(grau=5,|O|=24),101:0;109:0;113:0,446976,444288,67392,PERSISTE_FORA_DO_GATE
orbita_42(grau=5,|O|=24),101:0;109:0;113:0,446976,524160,565056,PERSISTE_FORA_DO_GATE
orbita_43(grau=5,|O|=24),101:0;109:0;113:0,216576,254592,274752,PERSISTE_FORA_DO_GATE
orbita_44(grau=6,|O|=48),101:0;109:0;113:0,433152,509184,549504,PERSISTE_FORA_DO_GATE
orbita_45(grau=7,|O|=12),101:0;109:0;113:0,223488,222144,33696,PERSISTE_FORA_DO_GATE
orbita_46(grau=3,|O|=12),101:0;109:0;113:0,-6912,-7488,-7776,PERSISTE_FORA_DO_GATE
orbita_47(grau=4,|O|=24),101:0;109:0;113:0,216576,254592,274752,PERSISTE_FORA_DO_GATE
orbita_48(grau=4,|O|=24),101:0;109:0;113:0,216576,254592,274752,PERSISTE_FORA_DO_GATE
orbita_49(grau=5,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_50(grau=5,|O|=12),101:0;109:0;113:0,-6912,-7488,-7776,PERSISTE_FORA_DO_GATE
orbita_51(grau=5,|O|=24),101:0;109:0;113:0,216576,254592,274752,PERSISTE_FORA_DO_GATE
orbita_52(grau=6,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_56(grau=3,|O|=12),101:0;109:0;113:0,-6912,-7488,-7776,PERSISTE_FORA_DO_GATE
orbita_57(grau=4,|O|=48),101:0;109:0;113:0,-27648,-29952,-31104,PERSISTE_FORA_DO_GATE
orbita_59(grau=5,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_63(grau=4,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_64(grau=5,|O|=48),101:0;109:0;113:0,-27648,-29952,-31104,PERSISTE_FORA_DO_GATE
orbita_67(grau=6,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_68(grau=6,|O|=48),101:0;109:0;113:0,-27648,-29952,-31104,PERSISTE_FORA_DO_GATE
orbita_70(grau=6,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_74(grau=6,|O|=24),101:0;109:0;113:0,216576,254592,274752,PERSISTE_FORA_DO_GATE
orbita_76(grau=7,|O|=12),101:0;109:0;113:0,-6912,-7488,-7776,PERSISTE_FORA_DO_GATE
orbita_77(grau=7,|O|=12),101:0;109:0;113:0,108288,127296,137376,PERSISTE_FORA_DO_GATE
orbita_78(grau=8,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_80(grau=2,|O|=12),101:0;109:0;113:0,-10950912,-13890240,-15539040,PERSISTE_FORA_DO_GATE
orbita_81(grau=3,|O|=24),101:0;109:0;113:0,216576,254592,274752,PERSISTE_FORA_DO_GATE
orbita_82(grau=4,|O|=12),101:0;109:0;113:0,338688,396864,427680,PERSISTE_FORA_DO_GATE
orbita_83(grau=3,|O|=48),101:0;109:0;113:0,893952,1048320,1130112,PERSISTE_FORA_DO_GATE
orbita_84(grau=4,|O|=48),101:0;109:0;113:0,893952,1048320,1130112,PERSISTE_FORA_DO_GATE
orbita_85(grau=4,|O|=48),101:0;109:0;113:0,433152,509184,549504,PERSISTE_FORA_DO_GATE
orbita_86(grau=5,|O|=48),101:0;109:0;113:0,433152,509184,549504,PERSISTE_FORA_DO_GATE
orbita_87(grau=4,|O|=24),101:0;109:0;113:0,216576,254592,274752,PERSISTE_FORA_DO_GATE
orbita_88(grau=5,|O|=48),101:0;109:0;113:0,893952,888576,134784,PERSISTE_FORA_DO_GATE
orbita_89(grau=6,|O|=24),101:0;109:0;113:0,216576,254592,274752,PERSISTE_FORA_DO_GATE
orbita_90(grau=4,|O|=24),101:0;109:0;113:0,-21901824,-27780480,-31078080,PERSISTE_FORA_DO_GATE
orbita_91(grau=5,|O|=24),101:0;109:0;113:0,216576,254592,274752,PERSISTE_FORA_DO_GATE
orbita_92(grau=5,|O|=24),101:0;109:0;113:0,677376,793728,855360,PERSISTE_FORA_DO_GATE
orbita_93(grau=6,|O|=24),101:0;109:0;113:0,216576,254592,274752,PERSISTE_FORA_DO_GATE
orbita_94(grau=4,|O|=24),101:0;109:0;113:0,446976,524160,565056,PERSISTE_FORA_DO_GATE
orbita_95(grau=5,|O|=48),101:0;109:0;113:0,433152,509184,549504,PERSISTE_FORA_DO_GATE
orbita_96(grau=6,|O|=24),101:0;109:0;113:0,446976,524160,565056,PERSISTE_FORA_DO_GATE
orbita_97(grau=5,|O|=48),101:0;109:0;113:0,433152,509184,549504,PERSISTE_FORA_DO_GATE
orbita_98(grau=6,|O|=48),101:0;109:0;113:0,893952,888576,134784,PERSISTE_FORA_DO_GATE
orbita_99(grau=6,|O|=48),101:0;109:0;113:0,433152,509184,549504,PERSISTE_FORA_DO_GATE
orbita_100(grau=7,|O|=48),101:0;109:0;113:0,893952,888576,134784,PERSISTE_FORA_DO_GATE
orbita_101(grau=6,|O|=12),101:0;109:0;113:0,338688,396864,427680,PERSISTE_FORA_DO_GATE
orbita_102(grau=7,|O|=24),101:0;109:0;113:0,-3617280,4967040,2431296,PERSISTE_FORA_DO_GATE
orbita_103(grau=8,|O|=12),101:0;109:0;113:0,-1808640,2483520,1215648,PERSISTE_FORA_DO_GATE
orbita_104(grau=3,|O|=24),101:0;109:0;113:0,216576,254592,274752,PERSISTE_FORA_DO_GATE
orbita_105(grau=4,|O|=24),101:0;109:0;113:0,216576,254592,274752,PERSISTE_FORA_DO_GATE
orbita_106(grau=4,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_107(grau=5,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_108(grau=4,|O|=48),101:0;109:0;113:0,893952,1048320,1130112,PERSISTE_FORA_DO_GATE
orbita_109(grau=5,|O|=48),101:0;109:0;113:0,-27648,-29952,-31104,PERSISTE_FORA_DO_GATE
orbita_110(grau=5,|O|=48),101:0;109:0;113:0,-27648,-29952,-31104,PERSISTE_FORA_DO_GATE
orbita_111(grau=6,|O|=48),101:0;109:0;113:0,-27648,-29952,-31104,PERSISTE_FORA_DO_GATE
orbita_112(grau=4,|O|=48),101:0;109:0;113:0,-27648,-29952,-31104,PERSISTE_FORA_DO_GATE
orbita_115(grau=6,|O|=48),101:0;109:0;113:0,-27648,-29952,-31104,PERSISTE_FORA_DO_GATE
orbita_120(grau=5,|O|=24),101:0;109:0;113:0,216576,254592,274752,PERSISTE_FORA_DO_GATE
orbita_121(grau=6,|O|=24),101:0;109:0;113:0,216576,254592,274752,PERSISTE_FORA_DO_GATE
orbita_122(grau=6,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_123(grau=7,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_124(grau=5,|O|=48),101:0;109:0;113:0,-27648,-29952,-31104,PERSISTE_FORA_DO_GATE
orbita_126(grau=6,|O|=48),101:0;109:0;113:0,-27648,-29952,-31104,PERSISTE_FORA_DO_GATE
orbita_132(grau=5,|O|=24),101:0;109:0;113:0,216576,254592,274752,PERSISTE_FORA_DO_GATE
orbita_133(grau=6,|O|=24),101:0;109:0;113:0,216576,254592,274752,PERSISTE_FORA_DO_GATE
orbita_136(grau=6,|O|=48),101:0;109:0;113:0,433152,509184,549504,PERSISTE_FORA_DO_GATE
orbita_144(grau=4,|O|=12),101:0;109:0;113:0,108288,127296,137376,PERSISTE_FORA_DO_GATE
orbita_146(grau=6,|O|=12),101:0;109:0;113:0,108288,127296,137376,PERSISTE_FORA_DO_GATE
orbita_147(grau=5,|O|=48),101:0;109:0;113:0,-27648,-29952,-31104,PERSISTE_FORA_DO_GATE
orbita_149(grau=6,|O|=48),101:0;109:0;113:0,-27648,-29952,-31104,PERSISTE_FORA_DO_GATE
orbita_151(grau=6,|O|=24),101:0;109:0;113:0,216576,254592,274752,PERSISTE_FORA_DO_GATE
orbita_154(grau=6,|O|=24),101:0;109:0;113:0,216576,254592,274752,PERSISTE_FORA_DO_GATE
orbita_155(grau=7,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_156(grau=7,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_157(grau=8,|O|=24),101:0;109:0;113:0,216576,254592,274752,PERSISTE_FORA_DO_GATE
orbita_158(grau=6,|O|=24),101:0;109:0;113:0,446976,524160,565056,PERSISTE_FORA_DO_GATE
orbita_159(grau=7,|O|=48),101:0;109:0;113:0,-27648,-29952,-31104,PERSISTE_FORA_DO_GATE
orbita_160(grau=8,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_168(grau=3,|O|=4),101:0;109:0;113:0,-2304,-2496,-2592,PERSISTE_FORA_DO_GATE
orbita_169(grau=4,|O|=8),101:0;109:0;113:0,225792,264576,285120,PERSISTE_FORA_DO_GATE
orbita_170(grau=5,|O|=4),101:0;109:0;113:0,-2304,-2496,-2592,PERSISTE_FORA_DO_GATE
orbita_171(grau=4,|O|=24),101:0;109:0;113:0,216576,254592,274752,PERSISTE_FORA_DO_GATE
orbita_172(grau=5,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_173(grau=5,|O|=24),101:0;109:0;113:0,216576,254592,274752,PERSISTE_FORA_DO_GATE
orbita_174(grau=6,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_176(grau=6,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_178(grau=5,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_179(grau=6,|O|=24),101:0;109:0;113:0,216576,254592,274752,PERSISTE_FORA_DO_GATE
orbita_180(grau=6,|O|=24),101:0;109:0;113:0,216576,254592,274752,PERSISTE_FORA_DO_GATE
orbita_181(grau=7,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_182(grau=5,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_183(grau=6,|O|=48),101:0;109:0;113:0,-27648,-29952,-31104,PERSISTE_FORA_DO_GATE
orbita_192(grau=6,|O|=8),101:0;109:0;113:0,225792,264576,285120,PERSISTE_FORA_DO_GATE
orbita_193(grau=7,|O|=8),101:0;109:0;113:0,-4608,-4992,-5184,PERSISTE_FORA_DO_GATE
orbita_194(grau=7,|O|=8),101:0;109:0;113:0,225792,264576,285120,PERSISTE_FORA_DO_GATE
orbita_195(grau=8,|O|=8),101:0;109:0;113:0,-4608,-4992,-5184,PERSISTE_FORA_DO_GATE
orbita_196(grau=6,|O|=24),101:0;109:0;113:0,216576,254592,274752,PERSISTE_FORA_DO_GATE
orbita_197(grau=7,|O|=24),101:0;109:0;113:0,216576,254592,274752,PERSISTE_FORA_DO_GATE
orbita_198(grau=7,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_199(grau=8,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_200(grau=7,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_202(grau=8,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_214(grau=3,|O|=4),101:0;109:0;113:0,-2304,-2496,-2592,PERSISTE_FORA_DO_GATE
orbita_215(grau=4,|O|=24),101:0;109:0;113:0,446976,524160,565056,PERSISTE_FORA_DO_GATE
orbita_216(grau=5,|O|=12),101:0;109:0;113:0,223488,262080,282528,PERSISTE_FORA_DO_GATE
orbita_217(grau=5,|O|=24),101:0;109:0;113:0,446976,444288,67392,PERSISTE_FORA_DO_GATE
orbita_218(grau=5,|O|=24),101:0;109:0;113:0,216576,254592,274752,PERSISTE_FORA_DO_GATE
orbita_219(grau=6,|O|=48),101:0;109:0;113:0,433152,509184,549504,PERSISTE_FORA_DO_GATE
orbita_220(grau=7,|O|=12),101:0;109:0;113:0,223488,222144,33696,PERSISTE_FORA_DO_GATE
orbita_221(grau=6,|O|=8),101:0;109:0;113:0,-14750208,-15899520,-2825280,PERSISTE_FORA_DO_GATE
orbita_222(grau=6,|O|=24),101:0;109:0;113:0,446976,444288,67392,PERSISTE_FORA_DO_GATE
orbita_223(grau=7,|O|=24),101:0;109:0;113:0,446976,444288,67392,PERSISTE_FORA_DO_GATE
orbita_224(grau=7,|O|=24),101:0;109:0;113:0,-3617280,4967040,2431296,PERSISTE_FORA_DO_GATE
orbita_225(grau=8,|O|=24),101:0;109:0;113:0,446976,444288,67392,PERSISTE_FORA_DO_GATE
orbita_226(grau=9,|O|=4),101:0;109:0;113:0,-7375104,-7949760,-1412640,PERSISTE_FORA_DO_GATE
orbita_227(grau=4,|O|=8),101:0;109:0;113:0,-4608,-4992,-5184,PERSISTE_FORA_DO_GATE
orbita_229(grau=5,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_230(grau=6,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_231(grau=6,|O|=24),101:0;109:0;113:0,446976,444288,67392,PERSISTE_FORA_DO_GATE
orbita_247(grau=5,|O|=4),101:0;109:0;113:0,-2304,-2496,-2592,PERSISTE_FORA_DO_GATE
orbita_248(grau=6,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_253(grau=9,|O|=12),101:0;109:0;113:0,223488,222144,33696,PERSISTE_FORA_DO_GATE
orbita_260(grau=2,|O|=3),101:0;109:0;113:0,55872,65520,70632,PERSISTE_FORA_DO_GATE
orbita_261(grau=3,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_262(grau=4,|O|=12),101:0;109:0;113:0,-6912,-7488,-7776,PERSISTE_FORA_DO_GATE
orbita_263(grau=4,|O|=24),101:0;109:0;113:0,446976,524160,565056,PERSISTE_FORA_DO_GATE
orbita_264(grau=4,|O|=24),101:0;109:0;113:0,216576,254592,274752,PERSISTE_FORA_DO_GATE
orbita_266(grau=6,|O|=12),101:0;109:0;113:0,-6912,-7488,-7776,PERSISTE_FORA_DO_GATE
orbita_267(grau=4,|O|=12),101:0;109:0;113:0,-6912,-7488,-7776,PERSISTE_FORA_DO_GATE
orbita_268(grau=5,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_269(grau=5,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_271(grau=4,|O|=12),101:0;109:0;113:0,-6912,-7488,-7776,PERSISTE_FORA_DO_GATE
orbita_272(grau=5,|O|=48),101:0;109:0;113:0,433152,509184,549504,PERSISTE_FORA_DO_GATE
orbita_273(grau=6,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_276(grau=6,|O|=48),101:0;109:0;113:0,-27648,-29952,-31104,PERSISTE_FORA_DO_GATE
orbita_281(grau=6,|O|=6),101:0;109:0;113:0,111744,131040,141264,PERSISTE_FORA_DO_GATE
orbita_282(grau=6,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_283(grau=7,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_284(grau=6,|O|=12),101:0;109:0;113:0,223488,262080,282528,PERSISTE_FORA_DO_GATE
orbita_286(grau=8,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_287(grau=6,|O|=6),101:0;109:0;113:0,-3456,-3744,-3888,PERSISTE_FORA_DO_GATE
orbita_294(grau=3,|O|=12),101:0;109:0;113:0,-6912,-7488,-7776,PERSISTE_FORA_DO_GATE
orbita_295(grau=4,|O|=48),101:0;109:0;113:0,433152,509184,549504,PERSISTE_FORA_DO_GATE
orbita_296(grau=5,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_299(grau=6,|O|=48),101:0;109:0;113:0,-27648,-29952,-31104,PERSISTE_FORA_DO_GATE
orbita_301(grau=4,|O|=48),101:0;109:0;113:0,893952,1048320,1130112,PERSISTE_FORA_DO_GATE
orbita_303(grau=5,|O|=48),101:0;109:0;113:0,-27648,-29952,-31104,PERSISTE_FORA_DO_GATE
orbita_304(grau=6,|O|=48),101:0;109:0;113:0,433152,509184,549504,PERSISTE_FORA_DO_GATE
orbita_306(grau=6,|O|=48),101:0;109:0;113:0,893952,888576,134784,PERSISTE_FORA_DO_GATE
orbita_309(grau=5,|O|=48),101:0;109:0;113:0,433152,509184,549504,PERSISTE_FORA_DO_GATE
orbita_313(grau=6,|O|=48),101:0;109:0;113:0,-27648,-29952,-31104,PERSISTE_FORA_DO_GATE
orbita_317(grau=5,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_318(grau=6,|O|=48),101:0;109:0;113:0,-27648,-29952,-31104,PERSISTE_FORA_DO_GATE
orbita_327(grau=5,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_328(grau=6,|O|=48),101:0;109:0;113:0,433152,509184,549504,PERSISTE_FORA_DO_GATE
orbita_329(grau=6,|O|=48),101:0;109:0;113:0,-27648,-29952,-31104,PERSISTE_FORA_DO_GATE
orbita_330(grau=7,|O|=48),101:0;109:0;113:0,433152,509184,549504,PERSISTE_FORA_DO_GATE
orbita_332(grau=7,|O|=48),101:0;109:0;113:0,-27648,-29952,-31104,PERSISTE_FORA_DO_GATE
orbita_335(grau=8,|O|=48),101:0;109:0;113:0,-27648,-29952,-31104,PERSISTE_FORA_DO_GATE
orbita_337(grau=5,|O|=24),101:0;109:0;113:0,446976,524160,565056,PERSISTE_FORA_DO_GATE
orbita_338(grau=6,|O|=48),101:0;109:0;113:0,-27648,-29952,-31104,PERSISTE_FORA_DO_GATE
orbita_339(grau=6,|O|=48),101:0;109:0;113:0,433152,509184,549504,PERSISTE_FORA_DO_GATE
orbita_346(grau=9,|O|=24),101:0;109:0;113:0,446976,444288,67392,PERSISTE_FORA_DO_GATE
orbita_347(grau=6,|O|=48),101:0;109:0;113:0,-27648,-29952,-31104,PERSISTE_FORA_DO_GATE
orbita_348(grau=7,|O|=48),101:0;109:0;113:0,-27648,-29952,-31104,PERSISTE_FORA_DO_GATE
orbita_350(grau=8,|O|=48),101:0;109:0;113:0,-27648,-29952,-31104,PERSISTE_FORA_DO_GATE
orbita_370(grau=4,|O|=12),101:0;109:0;113:0,223488,262080,282528,PERSISTE_FORA_DO_GATE
orbita_371(grau=5,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_372(grau=6,|O|=12),101:0;109:0;113:0,-6912,-7488,-7776,PERSISTE_FORA_DO_GATE
orbita_374(grau=6,|O|=48),101:0;109:0;113:0,433152,509184,549504,PERSISTE_FORA_DO_GATE
orbita_375(grau=6,|O|=48),101:0;109:0;113:0,-27648,-29952,-31104,PERSISTE_FORA_DO_GATE
orbita_377(grau=6,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_379(grau=8,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_380(grau=6,|O|=24),101:0;109:0;113:0,446976,444288,67392,PERSISTE_FORA_DO_GATE
orbita_394(grau=5,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_395(grau=6,|O|=24),101:0;109:0;113:0,446976,524160,565056,PERSISTE_FORA_DO_GATE
orbita_396(grau=6,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_397(grau=7,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_398(grau=6,|O|=48),101:0;109:0;113:0,433152,509184,549504,PERSISTE_FORA_DO_GATE
orbita_400(grau=7,|O|=48),101:0;109:0;113:0,-27648,-29952,-31104,PERSISTE_FORA_DO_GATE
orbita_403(grau=7,|O|=48),101:0;109:0;113:0,-27648,-29952,-31104,PERSISTE_FORA_DO_GATE
orbita_405(grau=8,|O|=48),101:0;109:0;113:0,-27648,-29952,-31104,PERSISTE_FORA_DO_GATE
orbita_406(grau=7,|O|=48),101:0;109:0;113:0,-27648,-29952,-31104,PERSISTE_FORA_DO_GATE
orbita_408(grau=8,|O|=48),101:0;109:0;113:0,433152,509184,549504,PERSISTE_FORA_DO_GATE
orbita_411(grau=8,|O|=24),101:0;109:0;113:0,446976,444288,67392,PERSISTE_FORA_DO_GATE
orbita_431(grau=10,|O|=24),101:0;109:0;113:0,446976,444288,67392,PERSISTE_FORA_DO_GATE
orbita_436(grau=8,|O|=12),101:0;109:0;113:0,-6912,-7488,-7776,PERSISTE_FORA_DO_GATE
orbita_439(grau=8,|O|=48),101:0;109:0;113:0,-27648,-29952,-31104,PERSISTE_FORA_DO_GATE
orbita_441(grau=8,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_458(grau=4,|O|=3),101:0;109:0;113:0,-2737728,-3472560,-3884760,PERSISTE_FORA_DO_GATE
orbita_459(grau=5,|O|=24),101:0;109:0;113:0,216576,254592,274752,PERSISTE_FORA_DO_GATE
orbita_460(grau=6,|O|=12),101:0;109:0;113:0,108288,127296,137376,PERSISTE_FORA_DO_GATE
orbita_461(grau=6,|O|=12),101:0;109:0;113:0,338688,396864,427680,PERSISTE_FORA_DO_GATE
orbita_462(grau=6,|O|=12),101:0;109:0;113:0,-6912,-7488,-7776,PERSISTE_FORA_DO_GATE
orbita_463(grau=7,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_464(grau=8,|O|=6),101:0;109:0;113:0,169344,198432,213840,PERSISTE_FORA_DO_GATE
orbita_465(grau=6,|O|=24),101:0;109:0;113:0,216576,254592,274752,PERSISTE_FORA_DO_GATE
orbita_472(grau=8,|O|=48),101:0;109:0;113:0,-27648,-29952,-31104,PERSISTE_FORA_DO_GATE
orbita_474(grau=8,|O|=12),101:0;109:0;113:0,108288,127296,137376,PERSISTE_FORA_DO_GATE
orbita_476(grau=8,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_479(grau=8,|O|=6),101:0;109:0;113:0,-904320,1241760,607824,PERSISTE_FORA_DO_GATE
orbita_491(grau=12,|O|=3),101:0;109:0;113:0,-452160,620880,303912,PERSISTE_FORA_DO_GATE
orbita_493(grau=6,|O|=24),101:0;109:0;113:0,216576,254592,274752,PERSISTE_FORA_DO_GATE
orbita_494(grau=7,|O|=12),101:0;109:0;113:0,-6912,-7488,-7776,PERSISTE_FORA_DO_GATE
orbita_496(grau=7,|O|=12),101:0;109:0;113:0,108288,127296,137376,PERSISTE_FORA_DO_GATE
orbita_497(grau=8,|O|=24),101:0;109:0;113:0,-13824,-14976,-15552,PERSISTE_FORA_DO_GATE
orbita_499(grau=6,|O|=24),101:0;109:0;113:0,446976,444288,67392,PERSISTE_FORA_DO_GATE
orbita_503(grau=8,|O|=24),101:0;109:0;113:0,446976,444288,67392,PERSISTE_FORA_DO_GATE
orbita_512(grau=9,|O|=24),101:0;109:0;113:0,446976,444288,67392,PERSISTE_FORA_DO_GATE
orbita_517(grau=8,|O|=24),101:0;109:0;113:0,-3617280,4967040,2431296,PERSISTE_FORA_DO_GATE
orbita_547(grau=11,|O|=12),101:0;109:0;113:0,-1808640,2483520,1215648,PERSISTE_FORA_DO_GATE
orbita_550(grau=6,|O|=1),101:0;109:0;113:0,-1843776,-1987440,-353160,PERSISTE_FORA_DO_GATE
orbita_553(grau=8,|O|=12),101:0;109:0;113:0,223488,222144,33696,PERSISTE_FORA_DO_GATE
orbita_563(grau=10,|O|=2),101:0;109:0;113:0,-3687552,-3974880,-706320,PERSISTE_FORA_DO_GATE
orbita_566(grau=10,|O|=6),101:0;109:0;113:0,111744,111072,16848,PERSISTE_FORA_DO_GATE
individual::n=1,101:0;109:0;113:0,-7188864,-9129120,-10218096,PERSISTE_FORA_DO_GATE
individual::n=2,101:0;109:0;113:0,-46727616,-59339280,-66417624,PERSISTE_FORA_DO_GATE
individual::n=3,101:0;109:0;113:0,-7006464,-9257664,-10541664,PERSISTE_FORA_DO_GATE
individual::n=4,101:0;109:0;113:0,-19267776,-25458576,-28989576,PERSISTE_FORA_DO_GATE

## research/tarefas/T-053/outbox/tabelas/dependencia_all_positive.csv

candidato,depende_de_massa_all_positive
orbita_1(grau=1,|O|=8),true
orbita_2(grau=2,|O|=4),true
orbita_3(grau=2,|O|=12),true
orbita_4(grau=2,|O|=12),true
orbita_5(grau=3,|O|=24),true
orbita_6(grau=4,|O|=6),true
orbita_7(grau=3,|O|=8),true
orbita_8(grau=3,|O|=24),true
orbita_9(grau=4,|O|=24),true
orbita_10(grau=4,|O|=24),true
orbita_11(grau=5,|O|=24),true
orbita_12(grau=6,|O|=4),true
orbita_13(grau=4,|O|=2),true
orbita_14(grau=4,|O|=8),true
orbita_15(grau=5,|O|=8),true
orbita_16(grau=4,|O|=6),true
orbita_17(grau=5,|O|=24),true
orbita_18(grau=6,|O|=12),true
orbita_19(grau=6,|O|=12),true
orbita_20(grau=7,|O|=8),true
orbita_21(grau=8,|O|=1),true
orbita_22(grau=1,|O|=6),true
orbita_23(grau=2,|O|=24),true
orbita_24(grau=3,|O|=12),true
orbita_25(grau=3,|O|=12),true
orbita_26(grau=3,|O|=12),true
orbita_27(grau=4,|O|=24),true
orbita_28(grau=5,|O|=6),true
orbita_29(grau=2,|O|=24),true
orbita_30(grau=3,|O|=48),true
orbita_31(grau=3,|O|=48),true
orbita_32(grau=4,|O|=48),true
orbita_33(grau=4,|O|=24),true
orbita_34(grau=4,|O|=48),true
orbita_35(grau=5,|O|=48),true
orbita_36(grau=4,|O|=24),true
orbita_37(grau=5,|O|=48),true
orbita_38(grau=6,|O|=24),true
orbita_39(grau=3,|O|=12),true
orbita_40(grau=4,|O|=48),true
orbita_41(grau=5,|O|=24),true
orbita_42(grau=5,|O|=24),true
orbita_43(grau=5,|O|=24),true
orbita_44(grau=6,|O|=48),true
orbita_45(grau=7,|O|=12),true
orbita_46(grau=3,|O|=12),true
orbita_47(grau=4,|O|=24),true
orbita_48(grau=4,|O|=24),true
orbita_49(grau=5,|O|=24),true
orbita_50(grau=5,|O|=12),true
orbita_51(grau=5,|O|=24),true
orbita_52(grau=6,|O|=24),true
orbita_56(grau=3,|O|=12),true
orbita_57(grau=4,|O|=48),true
orbita_59(grau=5,|O|=24),true
orbita_63(grau=4,|O|=24),true
orbita_64(grau=5,|O|=48),true
orbita_67(grau=6,|O|=24),true
orbita_68(grau=6,|O|=48),true
orbita_70(grau=6,|O|=24),true
orbita_74(grau=6,|O|=24),true
orbita_76(grau=7,|O|=12),true
orbita_77(grau=7,|O|=12),true
orbita_78(grau=8,|O|=24),true
orbita_80(grau=2,|O|=12),true
orbita_81(grau=3,|O|=24),true
orbita_82(grau=4,|O|=12),true
orbita_83(grau=3,|O|=48),true
orbita_84(grau=4,|O|=48),true
orbita_85(grau=4,|O|=48),true
orbita_86(grau=5,|O|=48),true
orbita_87(grau=4,|O|=24),true
orbita_88(grau=5,|O|=48),true
orbita_89(grau=6,|O|=24),true
orbita_90(grau=4,|O|=24),true
orbita_91(grau=5,|O|=24),true
orbita_92(grau=5,|O|=24),true
orbita_93(grau=6,|O|=24),true
orbita_94(grau=4,|O|=24),true
orbita_95(grau=5,|O|=48),true
orbita_96(grau=6,|O|=24),true
orbita_97(grau=5,|O|=48),true
orbita_98(grau=6,|O|=48),true
orbita_99(grau=6,|O|=48),true
orbita_100(grau=7,|O|=48),true
orbita_101(grau=6,|O|=12),true
orbita_102(grau=7,|O|=24),true
orbita_103(grau=8,|O|=12),true
orbita_104(grau=3,|O|=24),true
orbita_105(grau=4,|O|=24),true
orbita_106(grau=4,|O|=24),true
orbita_107(grau=5,|O|=24),true
orbita_108(grau=4,|O|=48),true
orbita_109(grau=5,|O|=48),true
orbita_110(grau=5,|O|=48),true
orbita_111(grau=6,|O|=48),true
orbita_112(grau=4,|O|=48),true
orbita_115(grau=6,|O|=48),true
orbita_120(grau=5,|O|=24),true
orbita_121(grau=6,|O|=24),true
orbita_122(grau=6,|O|=24),true
orbita_123(grau=7,|O|=24),true
orbita_124(grau=5,|O|=48),true
orbita_126(grau=6,|O|=48),true
orbita_132(grau=5,|O|=24),true
orbita_133(grau=6,|O|=24),true
orbita_136(grau=6,|O|=48),true
orbita_144(grau=4,|O|=12),true
orbita_146(grau=6,|O|=12),true
orbita_147(grau=5,|O|=48),true
orbita_149(grau=6,|O|=48),true
orbita_151(grau=6,|O|=24),true
orbita_154(grau=6,|O|=24),true
orbita_155(grau=7,|O|=24),true
orbita_156(grau=7,|O|=24),true
orbita_157(grau=8,|O|=24),true
orbita_158(grau=6,|O|=24),true
orbita_159(grau=7,|O|=48),true
orbita_160(grau=8,|O|=24),true
orbita_168(grau=3,|O|=4),true
orbita_169(grau=4,|O|=8),true
orbita_170(grau=5,|O|=4),true
orbita_171(grau=4,|O|=24),true
orbita_172(grau=5,|O|=24),true
orbita_173(grau=5,|O|=24),true
orbita_174(grau=6,|O|=24),true
orbita_176(grau=6,|O|=24),true
orbita_178(grau=5,|O|=24),true
orbita_179(grau=6,|O|=24),true
orbita_180(grau=6,|O|=24),true
orbita_181(grau=7,|O|=24),true
orbita_182(grau=5,|O|=24),true
orbita_183(grau=6,|O|=48),true
orbita_192(grau=6,|O|=8),true
orbita_193(grau=7,|O|=8),true
orbita_194(grau=7,|O|=8),true
orbita_195(grau=8,|O|=8),true
orbita_196(grau=6,|O|=24),true
orbita_197(grau=7,|O|=24),true
orbita_198(grau=7,|O|=24),true
orbita_199(grau=8,|O|=24),true
orbita_200(grau=7,|O|=24),true
orbita_202(grau=8,|O|=24),true
orbita_214(grau=3,|O|=4),true
orbita_215(grau=4,|O|=24),true
orbita_216(grau=5,|O|=12),true
orbita_217(grau=5,|O|=24),true
orbita_218(grau=5,|O|=24),true
orbita_219(grau=6,|O|=48),true
orbita_220(grau=7,|O|=12),true
orbita_221(grau=6,|O|=8),true
orbita_222(grau=6,|O|=24),true
orbita_223(grau=7,|O|=24),true
orbita_224(grau=7,|O|=24),true
orbita_225(grau=8,|O|=24),true
orbita_226(grau=9,|O|=4),true
orbita_227(grau=4,|O|=8),true
orbita_229(grau=5,|O|=24),true
orbita_230(grau=6,|O|=24),true
orbita_231(grau=6,|O|=24),true
orbita_247(grau=5,|O|=4),true
orbita_248(grau=6,|O|=24),true
orbita_253(grau=9,|O|=12),true
orbita_260(grau=2,|O|=3),true
orbita_261(grau=3,|O|=24),true
orbita_262(grau=4,|O|=12),true
orbita_263(grau=4,|O|=24),true
orbita_264(grau=4,|O|=24),true
orbita_266(grau=6,|O|=12),true
orbita_267(grau=4,|O|=12),true
orbita_268(grau=5,|O|=24),true
orbita_269(grau=5,|O|=24),true
orbita_271(grau=4,|O|=12),true
orbita_272(grau=5,|O|=48),true
orbita_273(grau=6,|O|=24),true
orbita_276(grau=6,|O|=48),true
orbita_281(grau=6,|O|=6),true
orbita_282(grau=6,|O|=24),true
orbita_283(grau=7,|O|=24),true
orbita_284(grau=6,|O|=12),true
orbita_286(grau=8,|O|=24),true
orbita_287(grau=6,|O|=6),true
orbita_294(grau=3,|O|=12),true
orbita_295(grau=4,|O|=48),true
orbita_296(grau=5,|O|=24),true
orbita_299(grau=6,|O|=48),true
orbita_301(grau=4,|O|=48),true
orbita_303(grau=5,|O|=48),true
orbita_304(grau=6,|O|=48),true
orbita_306(grau=6,|O|=48),true
orbita_309(grau=5,|O|=48),true
orbita_313(grau=6,|O|=48),true
orbita_317(grau=5,|O|=24),true
orbita_318(grau=6,|O|=48),true
orbita_327(grau=5,|O|=24),true
orbita_328(grau=6,|O|=48),true
orbita_329(grau=6,|O|=48),true
orbita_330(grau=7,|O|=48),true
orbita_332(grau=7,|O|=48),true
orbita_335(grau=8,|O|=48),true
orbita_337(grau=5,|O|=24),true
orbita_338(grau=6,|O|=48),true
orbita_339(grau=6,|O|=48),true
orbita_346(grau=9,|O|=24),true
orbita_347(grau=6,|O|=48),true
orbita_348(grau=7,|O|=48),true
orbita_350(grau=8,|O|=48),true
orbita_370(grau=4,|O|=12),true
orbita_371(grau=5,|O|=24),true
orbita_372(grau=6,|O|=12),true
orbita_374(grau=6,|O|=48),true
orbita_375(grau=6,|O|=48),true
orbita_377(grau=6,|O|=24),true
orbita_379(grau=8,|O|=24),true
orbita_380(grau=6,|O|=24),true
orbita_394(grau=5,|O|=24),true
orbita_395(grau=6,|O|=24),true
orbita_396(grau=6,|O|=24),true
orbita_397(grau=7,|O|=24),true
orbita_398(grau=6,|O|=48),true
orbita_400(grau=7,|O|=48),true
orbita_403(grau=7,|O|=48),true
orbita_405(grau=8,|O|=48),true
orbita_406(grau=7,|O|=48),true
orbita_408(grau=8,|O|=48),true
orbita_411(grau=8,|O|=24),true
orbita_431(grau=10,|O|=24),true
orbita_436(grau=8,|O|=12),true
orbita_439(grau=8,|O|=48),true
orbita_441(grau=8,|O|=24),true
orbita_458(grau=4,|O|=3),true
orbita_459(grau=5,|O|=24),true
orbita_460(grau=6,|O|=12),true
orbita_461(grau=6,|O|=12),true
orbita_462(grau=6,|O|=12),true
orbita_463(grau=7,|O|=24),true
orbita_464(grau=8,|O|=6),true
orbita_465(grau=6,|O|=24),true
orbita_472(grau=8,|O|=48),true
orbita_474(grau=8,|O|=12),true
orbita_476(grau=8,|O|=24),true
orbita_479(grau=8,|O|=6),true
orbita_491(grau=12,|O|=3),true
orbita_493(grau=6,|O|=24),true
orbita_494(grau=7,|O|=12),true
orbita_496(grau=7,|O|=12),true
orbita_497(grau=8,|O|=24),true
orbita_499(grau=6,|O|=24),true
orbita_503(grau=8,|O|=24),true
orbita_512(grau=9,|O|=24),true
orbita_517(grau=8,|O|=24),true
orbita_547(grau=11,|O|=12),true
orbita_550(grau=6,|O|=1),true
orbita_553(grau=8,|O|=12),true
orbita_563(grau=10,|O|=2),true
orbita_566(grau=10,|O|=6),true
individual::n=1,true
individual::n=2,true
individual::n=3,true
individual::n=4,true

## research/tarefas/T-053/outbox/tabelas/gate_agrupamentos_orbitas_s1_311.csv

grouping,group,orbitas_no_grupo,primos_presentes,status_incompleto,residues_gate,status_gate,T_61,T_73,T_89,T_97,T_101,T_109,T_113,zero_inteiro_no_gate
individual,n=1,2,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-1442784,-2571216,-4826640,-6331440,-7188864,-9129120,-10218096,false
individual,n=10,40,4,COMPLETO,61:0;73:28;89:12;97:32,FALHA,439152,-374040,-1365240,-445800,-422208,-5137200,-3011400,false
individual,n=11,18,4,COMPLETO,61:32;73:64;89:24;97:28,FALHA,-180288,596832,-394272,-555744,-205056,2887488,-1279584,false
individual,n=12,7,4,COMPLETO,61:8;73:16;89:48;97:76,FALHA,-45072,149208,-98568,-138936,-51264,721872,-319896,false
individual,n=13,2,4,COMPLETO,61:0;73:4;89:0;97:32,FALHA,32928,-91728,315504,-201264,120960,512736,571536,false
individual,n=14,1,4,COMPLETO,61:0;73:44;89:24;97:68,FALHA,2352,-6552,22536,-14376,8640,36624,40824,false
individual,n=2,7,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-9378096,-16712904,-31373160,-41154360,-46727616,-59339280,-66417624,false
individual,n=3,18,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-888384,-1969824,-4352544,-6030048,-7006464,-9257664,-10541664,false
individual,n=4,40,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-2443056,-5417016,-11969496,-16582632,-19267776,-25458576,-28989576,false
individual,n=5,68,4,COMPLETO,61:24;73:8;89:24;97:76,FALHA,1511520,617040,1836432,10261296,-2765952,-2573280,5646960,false
individual,n=6,96,4,COMPLETO,61:8;73:12;89:36;97:68,FALHA,2267280,925560,2754648,15391944,-4148928,-3859920,8470440,false
individual,n=7,108,4,COMPLETO,61:40;73:44;89:60;97:68,FALHA,-894336,1217856,-661440,-1166400,-984576,13088640,5131968,false
individual,n=8,96,4,COMPLETO,61:0;73:64;89:0;97:48,FALHA,-782544,1065624,-578760,-1020600,-861504,11452560,4490472,false
individual,n=9,68,4,COMPLETO,61:0;73:56;89:24;97:64,FALHA,878304,-748080,-2730480,-891600,-844416,-10274400,-6022800,false
paridade,negs_impar,284,4,COMPLETO,61:40;73:40;89:48;97:84,FALHA,-983040,-2949120,-10813440,-4915200,-18874368,-14745600,-16711680,false
paridade,negs_par,287,4,COMPLETO,61:16;73:28;89:36;97:16,FALHA,-9939984,-20370120,-42608040,-43964760,-71470656,-81583920,-85736760,false
metade,n<=7,339,4,COMPLETO,61:16;73:64;89:36;97:28,FALHA,-11267856,-23910504,-48592200,-45611640,-88090176,-96529200,-96917592,false
metade,n>=8,232,4,COMPLETO,61:40;73:4;89:48;97:72,FALHA,344832,591264,-4829280,-3268320,-2254848,199680,-5530848,false
complemento,pair=1,3,4,COMPLETO,61:0;73:44;89:24;97:68,FALHA,-1440432,-2577768,-4804104,-6345816,-7180224,-9092496,-10177272,false
complemento,pair=2,9,4,COMPLETO,61:0;73:4;89:0;97:32,FALHA,-9345168,-16804632,-31057656,-41355624,-46606656,-58826544,-65846088,false
complemento,pair=3,25,4,COMPLETO,61:8;73:16;89:48;97:76,FALHA,-933456,-1820616,-4451112,-6168984,-7057728,-8535792,-10861560,false
complemento,pair=4,58,4,COMPLETO,61:32;73:64;89:24;97:28,FALHA,-2623344,-4820184,-12363768,-17138376,-19472832,-22571088,-30269160,false
complemento,pair=5,108,4,COMPLETO,61:24;73:36;89:36;97:16,FALHA,1950672,243000,471192,9815496,-3188160,-7710480,2635560,false
complemento,pair=6,164,4,COMPLETO,61:8;73:0;89:60;97:40,FALHA,3145584,177480,24168,14500344,-4993344,-14134320,2447640,false
complemento,pair=7,204,4,COMPLETO,61:40;73:40;89:60;97:24,FALHA,-1676880,2283480,-1240200,-2187000,-1846080,24541200,9622440,false
faixa_central,borda,203,4,COMPLETO,61:8;73:28;89:48;97:36,FALHA,-12391728,-25780200,-52205448,-61193304,-83505600,-106736400,-114518520,false
faixa_central,central_6_9,368,4,COMPLETO,61:48;73:40;89:36;97:64,FALHA,1468704,2460960,-1216032,12313344,-6839424,10406880,12070080,false

## research/tarefas/T-053/outbox/codigo/gate_orbitas_s1_311.js

// T-053 — gate de orbitas de D4 sob G = S4 x C2.
//
// Entrada: histogramas de padrao de sinal produzidos por enumera_padroes_sinais.cpp.
// Familia de candidatos: PRE-REGISTRADA em bundle/instrucoes.md, secao "A familia de
// candidatos". Nada aqui a reescreve.
//
// GROUND TRUTH primeiro (papel secao 3): antes de emitir qualquer resultado novo, o script
//   (a) reconstroi as 3 tabelas de estratos congeladas (61/73/89/97) do histograma;
//   (b) reproduz as 29 linhas do gate congelado mapa_estratos_nao_globais_s1_309.csv;
//   (c) reconfere o grupo contra o congelado: 91 pares -> 7 classes Q1..Q7 nos tamanhos
//       que auditoria_classificacao_quadratica_c4_gamma.py declara.
// Falhou qualquer uma, nenhum resultado abaixo vale.

"use strict";
const fs = require("fs");
const path = require("path");

const RAIZ = path.resolve(__dirname, "..", "..");
const BUNDLE = path.join(RAIZ, "bundle", "arquivos", "legacy", "labs", "sato_tate_vertical_cliques");
const TAB = path.join(RAIZ, "outbox", "tabelas");
const GATE_PRIMES = [61, 73, 89, 97];
const FORA_DO_GATE = [101, 109, 113];
const TODOS = [...GATE_PRIMES, ...FORA_DO_GATE];
const N = 14, NMASK = 1 << N;
const out = [];
const say = (s) => { out.push(s); console.log(s); };

// ---------------------------------------------------------------- os 14 fatores e o grupo
// all_factors() verbatim de auditoria_classificacao_quadratica_c4_gamma.py
const FACTORS = [];
for (let i = 0; i < 4; i++) { FACTORS.push(["A", i, 0]); FACTORS.push(["A", i, 1]); }
for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) FACTORS.push(["E", i, j]);
const KEY = (f) => f.join("|");
const INDEX = new Map(FACTORS.map((f, i) => [KEY(f), i]));

// transform_factor(f, perm, swap_anchor) verbatim do mesmo modulo
function transformFactor(f, perm, swap) {
  const [kind, a, b] = f;
  if (kind === "A") { let side = b; if (swap) side = 1 - side; return ["A", perm[a], side]; }
  const i = perm[a], j = perm[b];
  return ["E", Math.min(i, j), Math.max(i, j)];
}
function permutacoes(arr) {
  if (arr.length <= 1) return [arr];
  const r = [];
  for (let i = 0; i < arr.length; i++) {
    const rest = [...arr.slice(0, i), ...arr.slice(i + 1)];
    for (const q of permutacoes(rest)) r.push([arr[i], ...q]);
  }
  return r;
}
// G = S4 x C2, ordem 48, como permutacoes dos 14 indices de fator
const G = [];
for (const perm of permutacoes([0, 1, 2, 3])) for (const swap of [false, true]) {
  const img = FACTORS.map((f) => INDEX.get(KEY(transformFactor(f, perm, swap))));
  if (img.some((v) => v === undefined)) throw new Error("acao do grupo saiu do conjunto de fatores");
  G.push(img);
}

// ------------------------------------------------------- (c) conferencia do grupo congelado
function classifyPair(a, b) {                       // classify_pair verbatim
  if (a[0] === "A" && b[0] === "A") {
    if (a[1] === b[1]) return "Q1_anchor_same_vertex";
    return a[2] === b[2] ? "Q2_anchor_distinct_same_side" : "Q3_anchor_distinct_cross";
  }
  if (a[0] === "E" && b[0] === "E") {
    const va = new Set([a[1], a[2]]), vb = new Set([b[1], b[2]]);
    return [...va].some((v) => vb.has(v)) ? "Q6_edge_edge_adjacent" : "Q7_edge_edge_disjoint";
  }
  const anchor = a[0] === "A" ? a : b, edge = a[0] === "A" ? b : a;
  return (anchor[1] === edge[1] || anchor[1] === edge[2]) ? "Q4_anchor_edge_incident" : "Q5_anchor_edge_disjoint";
}
const TAM_ESPERADO = { Q1_anchor_same_vertex: 4, Q2_anchor_distinct_same_side: 12,
  Q3_anchor_distinct_cross: 12, Q4_anchor_edge_incident: 24, Q5_anchor_edge_disjoint: 24,
  Q6_edge_edge_adjacent: 12, Q7_edge_edge_disjoint: 3 };

// orbitas de mascaras sob G
function orbitasDeMascaras() {
  const orbId = new Int32Array(NMASK).fill(-1);
  const orbs = [];
  const permMask = (g, m) => { let r = 0; for (let i = 0; i < N; i++) if (m & (1 << i)) r |= (1 << g[i]); return r; };
  for (let m = 0; m < NMASK; m++) {
    if (orbId[m] !== -1) continue;
    const id = orbs.length, membros = new Set();
    for (const g of G) membros.add(permMask(g, m));
    for (const s of membros) orbId[s] = id;
    orbs.push({ id, rep: m, grau: popcount(m), membros: [...membros].sort((a, b) => a - b) });
  }
  return { orbId, orbs };
}
function popcount(x) { let c = 0; while (x) { x &= x - 1; c++; } return c; }

// -------------------------------------------------------------------- leitura e transformada
function lerHistograma(p) {
  const f = path.join(TAB, `hist_sinais_p${p}.csv`);
  const h = new Float64Array(NMASK);
  const linhas = fs.readFileSync(f, "utf8").trim().split(/\r?\n/).slice(1);
  let soma = 0;
  for (const l of linhas) { const c = l.split(","); const m = +c[1], n = +c[3]; h[m] = n; soma += n; }
  return { h, soma, linhas: linhas.length };
}
// Walsh-Hadamard: W[S] = sum_m h[m] * (-1)^popcount(S & m) = soma sobre D4 de prod_{f in S} chi(f)
function wht(h) {
  const w = Float64Array.from(h);
  for (let len = 1; len < NMASK; len <<= 1)
    for (let i = 0; i < NMASK; i += len << 1)
      for (let j = i; j < i + len; j++) { const a = w[j], b = w[j + len]; w[j] = a + b; w[j + len] = a - b; }
  return w;
}
const modNorm = (x, m) => { const r = x % m; return r < 0 ? r + m : r; };

// elementary_coeff(n,d): coeficiente de z^d em (1+z)^(14-n)(1-z)^n
function elementaryCoeff(n, d) {
  let poly = new Array(N + 1).fill(0); poly[0] = 1;
  for (let i = 0; i < N; i++) { const s = i < n ? -1 : 1; for (let k = Math.min(i + 1, N); k >= 1; k--) poly[k] += s * poly[k - 1]; }
  return poly[d];
}

// ============================================================================ GROUND TRUTH
say("[GROUND_TRUTH]");
let gtFalhas = 0;

// (c) grupo
{
  const pares = [], classes = {};
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) pares.push([FACTORS[i], FACTORS[j]]);
  for (const [a, b] of pares) { const c = classifyPair(a, b); classes[c] = (classes[c] || 0) + 1; }
  const tamOk = JSON.stringify(Object.keys(classes).sort().map((k) => [k, classes[k]]))
             === JSON.stringify(Object.keys(TAM_ESPERADO).sort().map((k) => [k, TAM_ESPERADO[k]]));
  // orbitas de pares sob G respeitam as classes (orbit_ok do congelado)
  const { orbId } = orbitasDeMascaras();
  let orbitaRespeitaClasse = true;
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
    const alvo = classifyPair(FACTORS[i], FACTORS[j]);
    for (const g of G) { const a = FACTORS[g[i]], b = FACTORS[g[j]];
      if (classifyPair(a, b) !== alvo) orbitaRespeitaClasse = false; }
  }
  const nOrbPares = new Set();
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) nOrbPares.add(orbId[(1 << i) | (1 << j)]);
  say(`grupo_ordem=${G.length}`);
  say(`grupo_ordem_esperada=48 ok=${G.length === 48}`);
  say(`pares=${pares.length} esperado=91 ok=${pares.length === 91}`);
  say(`classes_tamanhos=${JSON.stringify(classes)}`);
  say(`classes_batem_congelado=${tamOk}`);
  say(`orbitas_de_pares=${nOrbPares.size} classes_congeladas=7 ok=${nOrbPares.size === 7}`);
  say(`orbita_respeita_classe=${orbitaRespeitaClasse}`);
  if (!(tamOk && pares.length === 91 && G.length === 48 && nOrbPares.size === 7 && orbitaRespeitaClasse)) gtFalhas++;
}

// (a) tabelas de estratos congeladas
const HIST = {}, W = {}, COUNT_NEGS = {};
for (const p of TODOS) {
  const { h, soma, linhas } = lerHistograma(p);
  const esperado = (p - 2) * (p - 3) * (p - 4) * (p - 5);
  if (soma !== esperado) { say(`FALHA soma do histograma p=${p}: ${soma} != ${esperado}`); gtFalhas++; }
  HIST[p] = h; W[p] = wht(h);
  const cn = new Array(N + 1).fill(0);
  for (let m = 0; m < NMASK; m++) if (h[m]) cn[popcount(m)] += h[m];
  COUNT_NEGS[p] = cn;
  say(`p=${p} |D4|=${soma} esperado=${esperado} ok=${soma === esperado} padroes_ocupados=${linhas}`);
}

function conferirCongelada(arquivo, colContrib, colRes) {
  const txt = fs.readFileSync(path.join(BUNDLE, "resultados", arquivo), "utf8").trim().split(/\r?\n/);
  const head = txt[0].split(","); let cel = 0, bad = 0;
  for (const l of txt.slice(1)) {
    const c = l.split(","), r = {}; head.forEach((k, i) => r[k] = c[i]);
    const p = +r.p, mod = +r.mod, negs = +r.negs;
    const contribEsp = +r[colContrib], resEsp = +r[colRes];
    const cnt = COUNT_NEGS[p][negs];
    const contrib = cnt * (elementaryCoeff(negs, 7) + elementaryCoeff(negs, 8));
    cel += 4;
    if (+r.zeros !== 0) { bad++; say(`  DIVERGENCIA zeros p=${p} negs=${negs}`); }
    if (cnt !== +r.count) { bad++; say(`  DIVERGENCIA count p=${p} negs=${negs} obtido=${cnt} congelado=${r.count}`); }
    if (contrib !== contribEsp) { bad++; say(`  DIVERGENCIA contribuicao p=${p} negs=${negs} obtido=${contrib} congelado=${contribEsp}`); }
    if (modNorm(contrib, mod) !== resEsp) { bad++; say(`  DIVERGENCIA residuo p=${p} negs=${negs} obtido=${modNorm(contrib, mod)} congelado=${resEsp}`); }
  }
  say(`${arquivo}: linhas=${txt.length - 1} celulas=${cel} divergencias=${bad}`);
  if (bad) gtFalhas++;
  return txt.length - 1;
}
let linhasCongeladas = 0;
linhasCongeladas += conferirCongelada("contra_auditoria_p61_e7_e8_padroes.csv", "contribution_e7e8", "residue_e7e8");
linhasCongeladas += conferirCongelada("classificacao_excecoes_agregados_e7_padroes.csv", "contribution_e7e8", "residue_e7e8");
linhasCongeladas += conferirCongelada("granular_p97_estratos_sinais.csv", "coeff_sum_e7e8", "residue_e7e8");

// (b) reproduzir as 29 linhas do gate congelado
function groupKey(name, negs) {                      // group_key verbatim
  if (name === "individual") return `n=${negs}`;
  if (name === "paridade") return negs % 2 === 0 ? "negs_par" : "negs_impar";
  if (name === "metade") return negs <= 7 ? "n<=7" : "n>=8";
  if (name === "complemento") return `pair=${Math.min(negs, 15 - negs)}`;
  if (name === "faixa_central") return (negs >= 6 && negs <= 9) ? "central_6_9" : "borda";
  throw new Error(name);
}
const AGRUPAMENTOS = ["individual", "paridade", "metade", "complemento", "faixa_central"];
{
  const linhas = [];
  for (const g of AGRUPAMENTOS) {
    const acc = new Map();
    for (const p of GATE_PRIMES) for (let n = 0; n <= N; n++) {
      const cnt = COUNT_NEGS[p][n];
      if (!cnt) continue;                            // estrato ausente: o congelado o IGNORA (OP-116)
      const k = `${groupKey(g, n)} ${p}`;
      acc.set(k, (acc.get(k) || 0) + cnt * (elementaryCoeff(n, 7) + elementaryCoeff(n, 8)));
    }
    const porGrupo = new Map();
    for (const [k, v] of acc) { const [key, p] = k.split(" ");
      if (!porGrupo.has(key)) porGrupo.set(key, []); porGrupo.get(key).push([+p, modNorm(v, +p - 5)]); }
    for (const key of [...porGrupo.keys()].sort()) {
      const res = porGrupo.get(key).sort((a, b) => a[0] - b[0]);
      linhas.push({ grouping: g, group: key,
        residues_gate: res.map(([p, r]) => `${p}:${r}`).join(";"),
        status_gate: res.every(([, r]) => r === 0) ? "FECHA" : "FALHA" });
    }
  }
  const congelado = fs.readFileSync(path.join(BUNDLE, "resultados", "mapa_estratos_nao_globais_s1_309.csv"), "utf8")
    .trim().split(/\r?\n/).slice(1).map((l) => { const c = l.split(","); return { grouping: c[0], group: c[1], residues_gate: c[2], status_gate: c[3] }; });
  let bad = 0;
  const chave = (r) => `${r.grouping}|${r.group}`;
  const meu = new Map(linhas.map((r) => [chave(r), r]));
  for (const r of congelado) { const m = meu.get(chave(r));
    if (!m || m.residues_gate !== r.residues_gate || m.status_gate !== r.status_gate) { bad++;
      say(`  DIVERGENCIA gate ${chave(r)} obtido=${m ? m.residues_gate + "/" + m.status_gate : "AUSENTE"} congelado=${r.residues_gate}/${r.status_gate}`); } }
  say(`gate_s1_309_congelado: linhas=${congelado.length} reproduzidas=${congelado.length - bad} divergencias=${bad}`);
  if (bad || congelado.length !== 29) gtFalhas++;
}
say(`status_ground_truth: ${gtFalhas === 0 ? "PASSOU" : "FALHOU"} (falhas=${gtFalhas})`);
if (gtFalhas) { fs.writeFileSync(path.join(TAB, "saida_gate_orbitas_s1_311.txt"), out.join("\n") + "\n"); process.exit(1); }
say("");

// ================================================================ PREDICAO 2 pre-registrada
say("[PREDICAO_2_W_CONSTANTE_NA_ORBITA]");
const { orbId, orbs } = orbitasDeMascaras();
{
  let viola = 0, checados = 0, maxDesvio = 0;
  for (const o of orbs) { for (const p of TODOS) { const v0 = W[p][o.membros[0]];
    for (const s of o.membros) { checados++; const d = Math.abs(W[p][s] - v0); if (d > 0) { viola++; maxDesvio = Math.max(maxDesvio, d); } } } }
  say(`orbitas=${orbs.length} pares_(orbita,primo)_checados=${checados} violacoes=${viola} desvio_max=${maxDesvio}`);
  say(`predicao_2_confirmada=${viola === 0}`);
}
say("");

// ============================================================== MULTIPLICIDADE, antes de ler
say("[MULTIPLICIDADE]");
const orbsGate = orbs.filter((o) => o.grau >= 1);           // grau 0 = conjunto vazio, fora da familia (d = 1..14)
const porGrau = {};
for (const o of orbsGate) porGrau[o.grau] = (porGrau[o.grau] || 0) + 1;
say(`subconjuntos_possiveis=2^14=${NMASK}`);
say(`orbitas_totais_incluindo_grau_0=${orbs.length}`);
say(`orbitas_ao_gate_graus_1_a_14=${orbsGate.length}`);
for (let d = 1; d <= N; d++) say(`  grau_${d}: orbitas=${porGrau[d] || 0} subconjuntos=${binom(N, d)}`);
function binom(n, k) { let r = 1; for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1); return Math.round(r); }
say("");

// ============================================================================== O GATE
// candidato nivel 1 (familia pre-registrada, item 3): uma orbita = um candidato.
// T_O(p) = soma sobre D4 de soma_{S em O} prod_{f em S} chi(f) = soma_{S em O} W_S(p)
function TO(o, p) { let s = 0; const w = W[p]; for (const m of o.membros) s += w[m]; return s; }

say("[GATE_ORBITAS]");
const linhasGate = [];
for (const o of orbsGate) {
  const res = GATE_PRIMES.map((p) => [p, modNorm(TO(o, p), p - 5)]);
  const inteiros = TODOS.map((p) => TO(o, p));
  const primosPresentes = GATE_PRIMES.length;   // T_O e soma sobre TODO D4: definida em todo primo
  const fecha = res.every(([, r]) => r === 0);
  const zeroInteiroNoGate = GATE_PRIMES.every((p, i) => inteiros[i] === 0);
  const zeroInteiroEm7 = inteiros.every((v) => v === 0);
  linhasGate.push({ orbita: o.id, grau: o.grau, tamanho_orbita: o.membros.length,
    representante: o.rep, primos_presentes: primosPresentes,
    status_incompleto: primosPresentes === 4 ? "COMPLETO" : "INCOMPLETO",
    residues_gate: res.map(([p, r]) => `${p}:${r}`).join(";"),
    status_gate: primosPresentes === 4 && fecha ? "FECHA" : "FALHA",
    T_61: inteiros[0], T_73: inteiros[1], T_89: inteiros[2], T_97: inteiros[3],
    T_101: inteiros[4], T_109: inteiros[5], T_113: inteiros[6],
    zero_inteiro_no_gate: zeroInteiroNoGate, zero_inteiro_em_7_primos: zeroInteiroEm7 });
}
const fecham = linhasGate.filter((r) => r.status_gate === "FECHA");
const incompletas = linhasGate.filter((r) => r.status_incompleto === "INCOMPLETO");
say(`candidatos_nivel_1_ao_gate=${linhasGate.length}`);
say(`linhas_INCOMPLETO=${incompletas.length}   (contadas como fechamento: 0, por construcao)`);
say(`fecham_nos_quatro_primos=${fecham.length}`);
const fechamZero = fecham.filter((r) => r.zero_inteiro_no_gate);
say(`  destes, com T_O = 0 como INTEIRO nos quatro primos=${fechamZero.length}`);
say(`  destes, com T_O = 0 como INTEIRO nos sete primos=${fecham.filter((r) => r.zero_inteiro_em_7_primos).length}`);
say(`  destes, com algum T_O != 0 (fechamento nao trivial)=${fecham.filter((r) => !r.zero_inteiro_no_gate).length}`);
say(`fecham_por_grau=${JSON.stringify(fecham.reduce((a, r) => (a[r.grau] = (a[r.grau] || 0) + 1, a), {}))}`);
say("");

// candidato nivel 2 (item 5): os 5 agrupamentos pre-registrados sobre o rotulo de orbita (grau)
say("[GATE_AGRUPAMENTOS_SOBRE_ROTULO_DE_ORBITA]");
const linhasAgr = [];
for (const g of AGRUPAMENTOS) {
  const grupos = new Map();
  for (const o of orbsGate) { const k = groupKey(g, o.grau); if (!grupos.has(k)) grupos.set(k, []); grupos.get(k).push(o); }
  for (const k of [...grupos.keys()].sort()) {
    const membros = grupos.get(k);
    const inteiros = TODOS.map((p) => membros.reduce((s, o) => s + TO(o, p), 0));
    const res = GATE_PRIMES.map((p, i) => [p, modNorm(inteiros[i], p - 5)]);
    linhasAgr.push({ grouping: g, group: k, orbitas_no_grupo: membros.length, primos_presentes: 4,
      status_incompleto: "COMPLETO", residues_gate: res.map(([p, r]) => `${p}:${r}`).join(";"),
      status_gate: res.every(([, r]) => r === 0) ? "FECHA" : "FALHA",
      T_61: inteiros[0], T_73: inteiros[1], T_89: inteiros[2], T_97: inteiros[3],
      T_101: inteiros[4], T_109: inteiros[5], T_113: inteiros[6],
      zero_inteiro_no_gate: GATE_PRIMES.every((p, i) => inteiros[i] === 0) });
  }
}
const fechamAgr = linhasAgr.filter((r) => r.status_gate === "FECHA");
say(`candidatos_nivel_2_ao_gate=${linhasAgr.length}`);
say(`fecham_nos_quatro_primos=${fechamAgr.length}`);
for (const r of fechamAgr) say(`  ${r.grouping}::${r.group} -> ${r.residues_gate} | T inteiros: ${r.T_61},${r.T_73},${r.T_89},${r.T_97} | zero_inteiro=${r.zero_inteiro_no_gate}`);
say(`TOTAL_candidatos_ao_gate=${linhasGate.length + linhasAgr.length}`);
say(`TOTAL_fechamentos=${fecham.length + fechamAgr.length}`);
say("");

// escreve tabelas
const csv = (rows, cols) => [cols.join(",")].concat(rows.map((r) => cols.map((c) => r[c]).join(","))).join("\n") + "\n";
fs.writeFileSync(path.join(TAB, "gate_orbitas_s1_311.csv"), csv(linhasGate,
  ["orbita", "grau", "tamanho_orbita", "representante", "primos_presentes", "status_incompleto",
   "residues_gate", "status_gate", "T_61", "T_73", "T_89", "T_97", "T_101", "T_109", "T_113",
   "zero_inteiro_no_gate", "zero_inteiro_em_7_primos"]));
fs.writeFileSync(path.join(TAB, "gate_agrupamentos_orbitas_s1_311.csv"), csv(linhasAgr,
  ["grouping", "group", "orbitas_no_grupo", "primos_presentes", "status_incompleto", "residues_gate",
   "status_gate", "T_61", "T_73", "T_89", "T_97", "T_101", "T_109", "T_113", "zero_inteiro_no_gate"]));

// ===================================================== CONTROLE 2 (decisivo): anti-R-13
say("[CONTROLE_ANTI_R13]");
const todosFechamentos = [
  ...fecham.map((r) => ({ rotulo: `orbita_${r.orbita}(grau=${r.grau},|O|=${r.tamanho_orbita})`, ...r })),
  ...fechamAgr.map((r) => ({ rotulo: `${r.grouping}::${r.group}`, ...r })),
];
say(`fechamentos_a_testar=${todosFechamentos.length}`);
let colapsam = 0, sobrevivem = 0, ramoSubstituto = 0;
const detalhe = [];
for (const r of todosFechamentos) {
  const fora = FORA_DO_GATE.map((p, i) => [p, modNorm([r.T_101, r.T_109, r.T_113][i], p - 5)]);
  // LEITURA LITERAL do criterio pre-registrado (Instrucoes, controles, item 2):
  // "Se a igualdade persistir ali [fora do gate], o candidato e identidade formal em Z[p]".
  // Persistir fora do gate e o COLAPSO, nao sobrevivencia. A classificacao decisiva entre
  // "identidade formal em Z[p]" e "forma fechada num anel maior" vem do teste de
  // polinomialidade (polinomialidade_anti_r13.js), nao daqui.
  const zeroSempre = r.zero_inteiro_no_gate && [r.T_101, r.T_109, r.T_113].every((v) => v === 0);
  let veredito;
  if (zeroSempre) { veredito = "COLAPSO_TRIVIAL_T_O_IDENTICAMENTE_ZERO"; colapsam++; }
  else if (fora.every(([, x]) => x === 0)) { veredito = "PERSISTE_FORA_DO_GATE"; sobrevivem++; ramoSubstituto++; }
  else { veredito = "REFUTADO_FORA_DO_GATE"; ramoSubstituto++; }
  detalhe.push({ candidato: r.rotulo, ...(r.grau !== undefined ? { grau: r.grau } : {}),
    residuos_fora_do_gate: fora.map(([p, x]) => `${p}:${x}`).join(";"),
    T_101: r.T_101, T_109: r.T_109, T_113: r.T_113, veredito });
}
say(`colapso_trivial (T_O = 0 em todos os 7 primos)=${colapsam}`);
say(`refutados_pelo_ramo_substituto (avaliacao em 101/109/113)=${ramoSubstituto - sobrevivem}`);
say(`PERSISTEM_FORA_DO_GATE=${sobrevivem}   <- pela leitura LITERAL do criterio, isto e identidade formal`);
say("   (a separacao entre identidade formal em Z[p] e forma fechada em Z[p,u] esta em saida_polinomialidade.txt)");
for (const d of detalhe.slice(0, 5)) say(`  ${JSON.stringify(d)}`);
say(`  [... ${detalhe.length} linhas em anti_r13_orbitas.csv]`);
fs.writeFileSync(path.join(TAB, "anti_r13_orbitas.csv"), csv(detalhe,
  ["candidato", "residuos_fora_do_gate", "T_101", "T_109", "T_113", "veredito"]));
say("");

// ============================== CONTROLE 1: nulo de emparelhamento, COM O PODER MEDIDO
// RC-T-050 achado 1: em T-050 este nulo teve poder EXATAMENTE ZERO. Nao herdo nem assumo:
// meco. O analogo para orbitas e permutar o histograma entre os 16384 padroes de sinal,
// dentro de cada primo (preserva |D4| e a marginal do padrao).
say("[CONTROLE_NULO_DE_EMPARELHAMENTO]");
{
  const M = 200;
  let seed = 20260820;
  const rnd = () => { seed ^= seed << 13; seed >>>= 0; seed ^= seed >> 17; seed ^= seed << 5; seed >>>= 0; return seed / 4294967296; };
  const contagens = [];
  const fechaPorCandidato = new Map(todosFechamentos.map((r) => [r.rotulo, 0]));
  const orbsPorRotulo = new Map();
  for (const r of fecham) orbsPorRotulo.set(`orbita_${r.orbita}(grau=${r.grau},|O|=${r.tamanho_orbita})`,
    { tipo: "orbita", orbs: [orbs[r.orbita]] });
  for (const r of fechamAgr) { const g = r.grouping, k = r.group;
    orbsPorRotulo.set(`${g}::${k}`, { tipo: "agrupamento", orbs: orbsGate.filter((o) => groupKey(g, o.grau) === k) }); }

  for (let it = 0; it < M; it++) {
    const Wp = {};
    for (const p of GATE_PRIMES) {
      const h = Float64Array.from(HIST[p]);
      for (let i = NMASK - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); const t = h[i]; h[i] = h[j]; h[j] = t; }
      Wp[p] = wht(h);
    }
    const somaOrb = (lista, p) => { let s = 0; for (const o of lista) for (const m of o.membros) s += Wp[p][m]; return s; };
    let n = 0;
    for (const o of orbsGate) if (GATE_PRIMES.every((p) => modNorm(somaOrb([o], p), p - 5) === 0)) n++;
    for (const g of AGRUPAMENTOS) { const grupos = new Map();
      for (const o of orbsGate) { const k = groupKey(g, o.grau); if (!grupos.has(k)) grupos.set(k, []); grupos.get(k).push(o); }
      for (const [, lista] of grupos) if (GATE_PRIMES.every((p) => modNorm(somaOrb(lista, p), p - 5) === 0)) n++; }
    contagens.push(n);
    for (const [rot, info] of orbsPorRotulo)
      if (GATE_PRIMES.every((p) => modNorm(somaOrb(info.orbs, p), p - 5) === 0)) fechaPorCandidato.set(rot, fechaPorCandidato.get(rot) + 1);
  }
  const media = contagens.reduce((a, b) => a + b, 0) / M;
  const sd = Math.sqrt(contagens.reduce((a, b) => a + (b - media) ** 2, 0) / M);
  say(`permutacoes M=${media !== null ? M : M}  (piso do papel: 20)`);
  say(`fechamentos_por_permutacao: media=${media.toFixed(3)} sigma=${sd.toFixed(3)} min=${Math.min(...contagens)} max=${Math.max(...contagens)}`);
  say(`observado_real=${fecham.length + fechamAgr.length}`);
  say(`percentil_extremo_resolvivel=1-1/${M}=p${(100 * (1 - 1 / M)).toFixed(1)}`);
  say("poder do nulo POR CANDIDATO que fechou no dado real:");
  let semPoder = 0;
  for (const [rot, c] of fechaPorCandidato) {
    const frac = c / M;
    if (c === M) semPoder++;
    say(`  ${rot}: fecha em ${c}/${M} permutacoes (frequencia=${frac.toFixed(3)}) poder=${c === M ? "ZERO" : (1 - frac).toFixed(3)}`);
  }
  say(`candidatos_para_os_quais_o_nulo_tem_poder_ZERO=${semPoder} de ${fechaPorCandidato.size}`);
}
say("");

// ================================================ dependencia de massa all-positive (S1-311)
say("[DEPENDENCIA_DE_MASSA_ALL_POSITIVE]");
{
  // massa all-positive = estrato negs=0, isto e a mascara 0. Um candidato "depende" dela se
  // remove-la do histograma muda T_O em algum primo do gate.
  const dep = [];
  for (const r of todosFechamentos) {
    const info = r.orbita !== undefined ? [orbs[r.orbita]] : orbsGate.filter((o) => groupKey(r.grouping, o.grau) === r.group);
    let muda = false;
    for (const p of GATE_PRIMES) {
      if (!HIST[p][0]) continue;                       // sem massa all-positive nesse primo
      const h = Float64Array.from(HIST[p]); h[0] = 0; const w2 = wht(h);
      let a = 0, b = 0; for (const o of info) for (const m of o.membros) { a += W[p][m]; b += w2[m]; }
      if (a !== b) muda = true;
    }
    dep.push({ candidato: r.rotulo, depende_de_massa_all_positive: muda });
  }
  const nDep = dep.filter((d) => d.depende_de_massa_all_positive).length;
  say(`N_all_positive por primo: ${TODOS.map((p) => `${p}:${HIST[p][0]}`).join(" ")}`);
  say(`fechamentos_que_dependem_de_massa_all_positive=${nDep} de ${dep.length}`);
  for (const d of dep) say(`  ${d.candidato}: depende=${d.depende_de_massa_all_positive}`);
  fs.writeFileSync(path.join(TAB, "dependencia_all_positive.csv"), csv(dep, ["candidato", "depende_de_massa_all_positive"]));
}

fs.writeFileSync(path.join(TAB, "saida_gate_orbitas_s1_311.txt"), out.join("\n") + "\n");
console.log("\n[saida integral gravada em outbox/tabelas/saida_gate_orbitas_s1_311.txt]");

## research/tarefas/T-053/outbox/tabelas/saida_gate_orbitas_s1_311.txt

[GROUND_TRUTH]
grupo_ordem=48
grupo_ordem_esperada=48 ok=true
pares=91 esperado=91 ok=true
classes_tamanhos={"Q1_anchor_same_vertex":4,"Q2_anchor_distinct_same_side":12,"Q3_anchor_distinct_cross":12,"Q4_anchor_edge_incident":24,"Q5_anchor_edge_disjoint":24,"Q6_edge_edge_adjacent":12,"Q7_edge_edge_disjoint":3}
classes_batem_congelado=true
orbitas_de_pares=7 classes_congeladas=7 ok=true
orbita_respeita_classe=true
p=61 |D4|=10923024 esperado=10923024 ok=true padroes_ocupados=16383
p=73 |D4|=23319240 esperado=23319240 ok=true padroes_ocupados=16383
p=89 |D4|=53421480 esperado=53421480 ok=true padroes_ocupados=16383
p=97 |D4|=76405080 esperado=76405080 ok=true padroes_ocupados=16384
p=101 |D4|=90345024 esperado=90345024 ok=true padroes_ocupados=16383
p=109 |D4|=123854640 esperado=123854640 ok=true padroes_ocupados=16384
p=113 |D4|=143736120 esperado=143736120 ok=true padroes_ocupados=16384
contra_auditoria_p61_e7_e8_padroes.csv: linhas=14 celulas=56 divergencias=0
classificacao_excecoes_agregados_e7_padroes.csv: linhas=28 celulas=112 divergencias=0
granular_p97_estratos_sinais.csv: linhas=15 celulas=60 divergencias=0
gate_s1_309_congelado: linhas=29 reproduzidas=29 divergencias=0
status_ground_truth: PASSOU (falhas=0)

[PREDICAO_2_W_CONSTANTE_NA_ORBITA]
orbitas=572 pares_(orbita,primo)_checados=114688 violacoes=0 desvio_max=0
predicao_2_confirmada=true

[MULTIPLICIDADE]
subconjuntos_possiveis=2^14=16384
orbitas_totais_incluindo_grau_0=572
orbitas_ao_gate_graus_1_a_14=571
  grau_1: orbitas=2 subconjuntos=14
  grau_2: orbitas=7 subconjuntos=91
  grau_3: orbitas=18 subconjuntos=364
  grau_4: orbitas=40 subconjuntos=1001
  grau_5: orbitas=68 subconjuntos=2002
  grau_6: orbitas=96 subconjuntos=3003
  grau_7: orbitas=108 subconjuntos=3432
  grau_8: orbitas=96 subconjuntos=3003
  grau_9: orbitas=68 subconjuntos=2002
  grau_10: orbitas=40 subconjuntos=1001
  grau_11: orbitas=18 subconjuntos=364
  grau_12: orbitas=7 subconjuntos=91
  grau_13: orbitas=2 subconjuntos=14
  grau_14: orbitas=1 subconjuntos=1

[GATE_ORBITAS]
candidatos_nivel_1_ao_gate=571
linhas_INCOMPLETO=0   (contadas como fechamento: 0, por construcao)
fecham_nos_quatro_primos=256
  destes, com T_O = 0 como INTEIRO nos quatro primos=0
  destes, com T_O = 0 como INTEIRO nos sete primos=0
  destes, com algum T_O != 0 (fechamento nao trivial)=256
fecham_por_grau={"1":2,"2":7,"3":18,"4":40,"5":49,"6":73,"7":30,"8":28,"9":4,"10":3,"11":1,"12":1}

[GATE_AGRUPAMENTOS_SOBRE_ROTULO_DE_ORBITA]
candidatos_nivel_2_ao_gate=27
fecham_nos_quatro_primos=4
  individual::n=1 -> 61:0;73:0;89:0;97:0 | T inteiros: -1442784,-2571216,-4826640,-6331440 | zero_inteiro=false
  individual::n=2 -> 61:0;73:0;89:0;97:0 | T inteiros: -9378096,-16712904,-31373160,-41154360 | zero_inteiro=false
  individual::n=3 -> 61:0;73:0;89:0;97:0 | T inteiros: -888384,-1969824,-4352544,-6030048 | zero_inteiro=false
  individual::n=4 -> 61:0;73:0;89:0;97:0 | T inteiros: -2443056,-5417016,-11969496,-16582632 | zero_inteiro=false
TOTAL_candidatos_ao_gate=598
TOTAL_fechamentos=260

[CONTROLE_ANTI_R13]
fechamentos_a_testar=260
colapso_trivial (T_O = 0 em todos os 7 primos)=0
refutados_pelo_ramo_substituto (avaliacao em 101/109/113)=0
PERSISTEM_FORA_DO_GATE=260   <- pela leitura LITERAL do criterio, isto e identidade formal
   (a separacao entre identidade formal em Z[p] e forma fechada em Z[p,u] esta em saida_polinomialidade.txt)
  {"candidato":"orbita_1(grau=1,|O|=8)","grau":1,"residuos_fora_do_gate":"101:0;109:0;113:0","T_101":-7300608,"T_109":-9260160,"T_113":-10359360,"veredito":"PERSISTE_FORA_DO_GATE"}
  {"candidato":"orbita_2(grau=2,|O|=4)","grau":2,"residuos_fora_do_gate":"101:0;109:0;113:0","T_101":-3650304,"T_109":-4630080,"T_113":-5179680,"veredito":"PERSISTE_FORA_DO_GATE"}
  {"candidato":"orbita_3(grau=2,|O|=12)","grau":2,"residuos_fora_do_gate":"101:0;109:0;113:0","T_101":-10950912,"T_109":-13890240,"T_113":-15539040,"veredito":"PERSISTE_FORA_DO_GATE"}
  {"candidato":"orbita_4(grau=2,|O|=12)","grau":2,"residuos_fora_do_gate":"101:0;109:0;113:0","T_101":223488,"T_109":262080,"T_113":282528,"veredito":"PERSISTE_FORA_DO_GATE"}
  {"candidato":"orbita_5(grau=3,|O|=24)","grau":3,"residuos_fora_do_gate":"101:0;109:0;113:0","T_101":446976,"T_109":524160,"T_113":565056,"veredito":"PERSISTE_FORA_DO_GATE"}
  [... 260 linhas em anti_r13_orbitas.csv]

[CONTROLE_NULO_DE_EMPARELHAMENTO]
permutacoes M=200  (piso do papel: 20)
fechamentos_por_permutacao: media=0.010 sigma=0.099 min=0 max=1
observado_real=260
percentil_extremo_resolvivel=1-1/200=p99.5
poder do nulo POR CANDIDATO que fechou no dado real:
  orbita_1(grau=1,|O|=8): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_2(grau=2,|O|=4): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_3(grau=2,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_4(grau=2,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_5(grau=3,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_6(grau=4,|O|=6): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_7(grau=3,|O|=8): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_8(grau=3,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_9(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_10(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_11(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_12(grau=6,|O|=4): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_13(grau=4,|O|=2): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_14(grau=4,|O|=8): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_15(grau=5,|O|=8): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_16(grau=4,|O|=6): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_17(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_18(grau=6,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_19(grau=6,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_20(grau=7,|O|=8): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_21(grau=8,|O|=1): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_22(grau=1,|O|=6): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_23(grau=2,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_24(grau=3,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_25(grau=3,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_26(grau=3,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_27(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_28(grau=5,|O|=6): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_29(grau=2,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_30(grau=3,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_31(grau=3,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_32(grau=4,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_33(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_34(grau=4,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_35(grau=5,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_36(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_37(grau=5,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_38(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_39(grau=3,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_40(grau=4,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_41(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_42(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_43(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_44(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_45(grau=7,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_46(grau=3,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_47(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_48(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_49(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_50(grau=5,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_51(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_52(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_56(grau=3,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_57(grau=4,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_59(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_63(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_64(grau=5,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_67(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_68(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_70(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_74(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_76(grau=7,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_77(grau=7,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_78(grau=8,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_80(grau=2,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_81(grau=3,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_82(grau=4,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_83(grau=3,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_84(grau=4,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_85(grau=4,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_86(grau=5,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_87(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_88(grau=5,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_89(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_90(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_91(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_92(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_93(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_94(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_95(grau=5,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_96(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_97(grau=5,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_98(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_99(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_100(grau=7,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_101(grau=6,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_102(grau=7,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_103(grau=8,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_104(grau=3,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_105(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_106(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_107(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_108(grau=4,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_109(grau=5,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_110(grau=5,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_111(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_112(grau=4,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_115(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_120(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_121(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_122(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_123(grau=7,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_124(grau=5,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_126(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_132(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_133(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_136(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_144(grau=4,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_146(grau=6,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_147(grau=5,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_149(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_151(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_154(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_155(grau=7,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_156(grau=7,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_157(grau=8,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_158(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_159(grau=7,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_160(grau=8,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_168(grau=3,|O|=4): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_169(grau=4,|O|=8): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_170(grau=5,|O|=4): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_171(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_172(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_173(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_174(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_176(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_178(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_179(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_180(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_181(grau=7,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_182(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_183(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_192(grau=6,|O|=8): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_193(grau=7,|O|=8): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_194(grau=7,|O|=8): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_195(grau=8,|O|=8): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_196(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_197(grau=7,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_198(grau=7,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_199(grau=8,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_200(grau=7,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_202(grau=8,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_214(grau=3,|O|=4): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_215(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_216(grau=5,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_217(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_218(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_219(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_220(grau=7,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_221(grau=6,|O|=8): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_222(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_223(grau=7,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_224(grau=7,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_225(grau=8,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_226(grau=9,|O|=4): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_227(grau=4,|O|=8): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_229(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_230(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_231(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_247(grau=5,|O|=4): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_248(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_253(grau=9,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_260(grau=2,|O|=3): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_261(grau=3,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_262(grau=4,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_263(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_264(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_266(grau=6,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_267(grau=4,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_268(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_269(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_271(grau=4,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_272(grau=5,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_273(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_276(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_281(grau=6,|O|=6): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_282(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_283(grau=7,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_284(grau=6,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_286(grau=8,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_287(grau=6,|O|=6): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_294(grau=3,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_295(grau=4,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_296(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_299(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_301(grau=4,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_303(grau=5,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_304(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_306(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_309(grau=5,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_313(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_317(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_318(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_327(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_328(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_329(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_330(grau=7,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_332(grau=7,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_335(grau=8,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_337(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_338(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_339(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_346(grau=9,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_347(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_348(grau=7,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_350(grau=8,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_370(grau=4,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_371(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_372(grau=6,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_374(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_375(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_377(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_379(grau=8,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_380(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_394(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_395(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_396(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_397(grau=7,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_398(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_400(grau=7,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_403(grau=7,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_405(grau=8,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_406(grau=7,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_408(grau=8,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_411(grau=8,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_431(grau=10,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_436(grau=8,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_439(grau=8,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_441(grau=8,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_458(grau=4,|O|=3): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_459(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_460(grau=6,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_461(grau=6,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_462(grau=6,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_463(grau=7,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_464(grau=8,|O|=6): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_465(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_472(grau=8,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_474(grau=8,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_476(grau=8,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_479(grau=8,|O|=6): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_491(grau=12,|O|=3): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_493(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_494(grau=7,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_496(grau=7,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_497(grau=8,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_499(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_503(grau=8,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_512(grau=9,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_517(grau=8,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_547(grau=11,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_550(grau=6,|O|=1): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_553(grau=8,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_563(grau=10,|O|=2): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_566(grau=10,|O|=6): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  individual::n=1: fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  individual::n=2: fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  individual::n=3: fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  individual::n=4: fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
candidatos_para_os_quais_o_nulo_tem_poder_ZERO=0 de 260

[DEPENDENCIA_DE_MASSA_ALL_POSITIVE]
N_all_positive por primo: 61:0 73:0 89:0 97:1680 101:0 109:1680 113:2520
fechamentos_que_dependem_de_massa_all_positive=260 de 260
  orbita_1(grau=1,|O|=8): depende=true
  orbita_2(grau=2,|O|=4): depende=true
  orbita_3(grau=2,|O|=12): depende=true
  orbita_4(grau=2,|O|=12): depende=true
  orbita_5(grau=3,|O|=24): depende=true
  orbita_6(grau=4,|O|=6): depende=true
  orbita_7(grau=3,|O|=8): depende=true
  orbita_8(grau=3,|O|=24): depende=true
  orbita_9(grau=4,|O|=24): depende=true
  orbita_10(grau=4,|O|=24): depende=true
  orbita_11(grau=5,|O|=24): depende=true
  orbita_12(grau=6,|O|=4): depende=true
  orbita_13(grau=4,|O|=2): depende=true
  orbita_14(grau=4,|O|=8): depende=true
  orbita_15(grau=5,|O|=8): depende=true
  orbita_16(grau=4,|O|=6): depende=true
  orbita_17(grau=5,|O|=24): depende=true
  orbita_18(grau=6,|O|=12): depende=true
  orbita_19(grau=6,|O|=12): depende=true
  orbita_20(grau=7,|O|=8): depende=true
  orbita_21(grau=8,|O|=1): depende=true
  orbita_22(grau=1,|O|=6): depende=true
  orbita_23(grau=2,|O|=24): depende=true
  orbita_24(grau=3,|O|=12): depende=true
  orbita_25(grau=3,|O|=12): depende=true
  orbita_26(grau=3,|O|=12): depende=true
  orbita_27(grau=4,|O|=24): depende=true
  orbita_28(grau=5,|O|=6): depende=true
  orbita_29(grau=2,|O|=24): depende=true
  orbita_30(grau=3,|O|=48): depende=true
  orbita_31(grau=3,|O|=48): depende=true
  orbita_32(grau=4,|O|=48): depende=true
  orbita_33(grau=4,|O|=24): depende=true
  orbita_34(grau=4,|O|=48): depende=true
  orbita_35(grau=5,|O|=48): depende=true
  orbita_36(grau=4,|O|=24): depende=true
  orbita_37(grau=5,|O|=48): depende=true
  orbita_38(grau=6,|O|=24): depende=true
  orbita_39(grau=3,|O|=12): depende=true
  orbita_40(grau=4,|O|=48): depende=true
  orbita_41(grau=5,|O|=24): depende=true
  orbita_42(grau=5,|O|=24): depende=true
  orbita_43(grau=5,|O|=24): depende=true
  orbita_44(grau=6,|O|=48): depende=true
  orbita_45(grau=7,|O|=12): depende=true
  orbita_46(grau=3,|O|=12): depende=true
  orbita_47(grau=4,|O|=24): depende=true
  orbita_48(grau=4,|O|=24): depende=true
  orbita_49(grau=5,|O|=24): depende=true
  orbita_50(grau=5,|O|=12): depende=true
  orbita_51(grau=5,|O|=24): depende=true
  orbita_52(grau=6,|O|=24): depende=true
  orbita_56(grau=3,|O|=12): depende=true
  orbita_57(grau=4,|O|=48): depende=true
  orbita_59(grau=5,|O|=24): depende=true
  orbita_63(grau=4,|O|=24): depende=true
  orbita_64(grau=5,|O|=48): depende=true
  orbita_67(grau=6,|O|=24): depende=true
  orbita_68(grau=6,|O|=48): depende=true
  orbita_70(grau=6,|O|=24): depende=true
  orbita_74(grau=6,|O|=24): depende=true
  orbita_76(grau=7,|O|=12): depende=true
  orbita_77(grau=7,|O|=12): depende=true
  orbita_78(grau=8,|O|=24): depende=true
  orbita_80(grau=2,|O|=12): depende=true
  orbita_81(grau=3,|O|=24): depende=true
  orbita_82(grau=4,|O|=12): depende=true
  orbita_83(grau=3,|O|=48): depende=true
  orbita_84(grau=4,|O|=48): depende=true
  orbita_85(grau=4,|O|=48): depende=true
  orbita_86(grau=5,|O|=48): depende=true
  orbita_87(grau=4,|O|=24): depende=true
  orbita_88(grau=5,|O|=48): depende=true
  orbita_89(grau=6,|O|=24): depende=true
  orbita_90(grau=4,|O|=24): depende=true
  orbita_91(grau=5,|O|=24): depende=true
  orbita_92(grau=5,|O|=24): depende=true
  orbita_93(grau=6,|O|=24): depende=true
  orbita_94(grau=4,|O|=24): depende=true
  orbita_95(grau=5,|O|=48): depende=true
  orbita_96(grau=6,|O|=24): depende=true
  orbita_97(grau=5,|O|=48): depende=true
  orbita_98(grau=6,|O|=48): depende=true
  orbita_99(grau=6,|O|=48): depende=true
  orbita_100(grau=7,|O|=48): depende=true
  orbita_101(grau=6,|O|=12): depende=true
  orbita_102(grau=7,|O|=24): depende=true
  orbita_103(grau=8,|O|=12): depende=true
  orbita_104(grau=3,|O|=24): depende=true
  orbita_105(grau=4,|O|=24): depende=true
  orbita_106(grau=4,|O|=24): depende=true
  orbita_107(grau=5,|O|=24): depende=true
  orbita_108(grau=4,|O|=48): depende=true
  orbita_109(grau=5,|O|=48): depende=true
  orbita_110(grau=5,|O|=48): depende=true
  orbita_111(grau=6,|O|=48): depende=true
  orbita_112(grau=4,|O|=48): depende=true
  orbita_115(grau=6,|O|=48): depende=true
  orbita_120(grau=5,|O|=24): depende=true
  orbita_121(grau=6,|O|=24): depende=true
  orbita_122(grau=6,|O|=24): depende=true
  orbita_123(grau=7,|O|=24): depende=true
  orbita_124(grau=5,|O|=48): depende=true
  orbita_126(grau=6,|O|=48): depende=true
  orbita_132(grau=5,|O|=24): depende=true
  orbita_133(grau=6,|O|=24): depende=true
  orbita_136(grau=6,|O|=48): depende=true
  orbita_144(grau=4,|O|=12): depende=true
  orbita_146(grau=6,|O|=12): depende=true
  orbita_147(grau=5,|O|=48): depende=true
  orbita_149(grau=6,|O|=48): depende=true
  orbita_151(grau=6,|O|=24): depende=true
  orbita_154(grau=6,|O|=24): depende=true
  orbita_155(grau=7,|O|=24): depende=true
  orbita_156(grau=7,|O|=24): depende=true
  orbita_157(grau=8,|O|=24): depende=true
  orbita_158(grau=6,|O|=24): depende=true
  orbita_159(grau=7,|O|=48): depende=true
  orbita_160(grau=8,|O|=24): depende=true
  orbita_168(grau=3,|O|=4): depende=true
  orbita_169(grau=4,|O|=8): depende=true
  orbita_170(grau=5,|O|=4): depende=true
  orbita_171(grau=4,|O|=24): depende=true
  orbita_172(grau=5,|O|=24): depende=true
  orbita_173(grau=5,|O|=24): depende=true
  orbita_174(grau=6,|O|=24): depende=true
  orbita_176(grau=6,|O|=24): depende=true
  orbita_178(grau=5,|O|=24): depende=true
  orbita_179(grau=6,|O|=24): depende=true
  orbita_180(grau=6,|O|=24): depende=true
  orbita_181(grau=7,|O|=24): depende=true
  orbita_182(grau=5,|O|=24): depende=true
  orbita_183(grau=6,|O|=48): depende=true
  orbita_192(grau=6,|O|=8): depende=true
  orbita_193(grau=7,|O|=8): depende=true
  orbita_194(grau=7,|O|=8): depende=true
  orbita_195(grau=8,|O|=8): depende=true
  orbita_196(grau=6,|O|=24): depende=true
  orbita_197(grau=7,|O|=24): depende=true
  orbita_198(grau=7,|O|=24): depende=true
  orbita_199(grau=8,|O|=24): depende=true
  orbita_200(grau=7,|O|=24): depende=true
  orbita_202(grau=8,|O|=24): depende=true
  orbita_214(grau=3,|O|=4): depende=true
  orbita_215(grau=4,|O|=24): depende=true
  orbita_216(grau=5,|O|=12): depende=true
  orbita_217(grau=5,|O|=24): depende=true
  orbita_218(grau=5,|O|=24): depende=true
  orbita_219(grau=6,|O|=48): depende=true
  orbita_220(grau=7,|O|=12): depende=true
  orbita_221(grau=6,|O|=8): depende=true
  orbita_222(grau=6,|O|=24): depende=true
  orbita_223(grau=7,|O|=24): depende=true
  orbita_224(grau=7,|O|=24): depende=true
  orbita_225(grau=8,|O|=24): depende=true
  orbita_226(grau=9,|O|=4): depende=true
  orbita_227(grau=4,|O|=8): depende=true
  orbita_229(grau=5,|O|=24): depende=true
  orbita_230(grau=6,|O|=24): depende=true
  orbita_231(grau=6,|O|=24): depende=true
  orbita_247(grau=5,|O|=4): depende=true
  orbita_248(grau=6,|O|=24): depende=true
  orbita_253(grau=9,|O|=12): depende=true
  orbita_260(grau=2,|O|=3): depende=true
  orbita_261(grau=3,|O|=24): depende=true
  orbita_262(grau=4,|O|=12): depende=true
  orbita_263(grau=4,|O|=24): depende=true
  orbita_264(grau=4,|O|=24): depende=true
  orbita_266(grau=6,|O|=12): depende=true
  orbita_267(grau=4,|O|=12): depende=true
  orbita_268(grau=5,|O|=24): depende=true
  orbita_269(grau=5,|O|=24): depende=true
  orbita_271(grau=4,|O|=12): depende=true
  orbita_272(grau=5,|O|=48): depende=true
  orbita_273(grau=6,|O|=24): depende=true
  orbita_276(grau=6,|O|=48): depende=true
  orbita_281(grau=6,|O|=6): depende=true
  orbita_282(grau=6,|O|=24): depende=true
  orbita_283(grau=7,|O|=24): depende=true
  orbita_284(grau=6,|O|=12): depende=true
  orbita_286(grau=8,|O|=24): depende=true
  orbita_287(grau=6,|O|=6): depende=true
  orbita_294(grau=3,|O|=12): depende=true
  orbita_295(grau=4,|O|=48): depende=true
  orbita_296(grau=5,|O|=24): depende=true
  orbita_299(grau=6,|O|=48): depende=true
  orbita_301(grau=4,|O|=48): depende=true
  orbita_303(grau=5,|O|=48): depende=true
  orbita_304(grau=6,|O|=48): depende=true
  orbita_306(grau=6,|O|=48): depende=true
  orbita_309(grau=5,|O|=48): depende=true
  orbita_313(grau=6,|O|=48): depende=true
  orbita_317(grau=5,|O|=24): depende=true
  orbita_318(grau=6,|O|=48): depende=true
  orbita_327(grau=5,|O|=24): depende=true
  orbita_328(grau=6,|O|=48): depende=true
  orbita_329(grau=6,|O|=48): depende=true
  orbita_330(grau=7,|O|=48): depende=true
  orbita_332(grau=7,|O|=48): depende=true
  orbita_335(grau=8,|O|=48): depende=true
  orbita_337(grau=5,|O|=24): depende=true
  orbita_338(grau=6,|O|=48): depende=true
  orbita_339(grau=6,|O|=48): depende=true
  orbita_346(grau=9,|O|=24): depende=true
  orbita_347(grau=6,|O|=48): depende=true
  orbita_348(grau=7,|O|=48): depende=true
  orbita_350(grau=8,|O|=48): depende=true
  orbita_370(grau=4,|O|=12): depende=true
  orbita_371(grau=5,|O|=24): depende=true
  orbita_372(grau=6,|O|=12): depende=true
  orbita_374(grau=6,|O|=48): depende=true
  orbita_375(grau=6,|O|=48): depende=true
  orbita_377(grau=6,|O|=24): depende=true
  orbita_379(grau=8,|O|=24): depende=true
  orbita_380(grau=6,|O|=24): depende=true
  orbita_394(grau=5,|O|=24): depende=true
  orbita_395(grau=6,|O|=24): depende=true
  orbita_396(grau=6,|O|=24): depende=true
  orbita_397(grau=7,|O|=24): depende=true
  orbita_398(grau=6,|O|=48): depende=true
  orbita_400(grau=7,|O|=48): depende=true
  orbita_403(grau=7,|O|=48): depende=true
  orbita_405(grau=8,|O|=48): depende=true
  orbita_406(grau=7,|O|=48): depende=true
  orbita_408(grau=8,|O|=48): depende=true
  orbita_411(grau=8,|O|=24): depende=true
  orbita_431(grau=10,|O|=24): depende=true
  orbita_436(grau=8,|O|=12): depende=true
  orbita_439(grau=8,|O|=48): depende=true
  orbita_441(grau=8,|O|=24): depende=true
  orbita_458(grau=4,|O|=3): depende=true
  orbita_459(grau=5,|O|=24): depende=true
  orbita_460(grau=6,|O|=12): depende=true
  orbita_461(grau=6,|O|=12): depende=true
  orbita_462(grau=6,|O|=12): depende=true
  orbita_463(grau=7,|O|=24): depende=true
  orbita_464(grau=8,|O|=6): depende=true
  orbita_465(grau=6,|O|=24): depende=true
  orbita_472(grau=8,|O|=48): depende=true
  orbita_474(grau=8,|O|=12): depende=true
  orbita_476(grau=8,|O|=24): depende=true
  orbita_479(grau=8,|O|=6): depende=true
  orbita_491(grau=12,|O|=3): depende=true
  orbita_493(grau=6,|O|=24): depende=true
  orbita_494(grau=7,|O|=12): depende=true
  orbita_496(grau=7,|O|=12): depende=true
  orbita_497(grau=8,|O|=24): depende=true
  orbita_499(grau=6,|O|=24): depende=true
  orbita_503(grau=8,|O|=24): depende=true
  orbita_512(grau=9,|O|=24): depende=true
  orbita_517(grau=8,|O|=24): depende=true
  orbita_547(grau=11,|O|=12): depende=true
  orbita_550(grau=6,|O|=1): depende=true
  orbita_553(grau=8,|O|=12): depende=true
  orbita_563(grau=10,|O|=2): depende=true
  orbita_566(grau=10,|O|=6): depende=true
  individual::n=1: depende=true
  individual::n=2: depende=true
  individual::n=3: depende=true
  individual::n=4: depende=true
