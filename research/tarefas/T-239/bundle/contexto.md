---
id: bundle:8c757b96-ce76-43a3-af04-19db561df0c9:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:8c757b96-ce76-43a3-af04-19db561df0c9
---

# Contexto — T-239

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

**Pausa de plataforma — `DEC-012`, de 2026-10-07 a 2026-10-21, inclusive.** Nesse período:

- você **não cria** tarefa de `classe: plataforma` nem `classe: migracao`, salvo se ela nomeia,
  no objetivo, a tarefa de `classe: pesquisa` viva que destrava e o que nela está travado, ou se
  `npm run research:preflight` está vermelho;
- as classes 3 e 4 vêm **antes** das classes 1, 2 e 5; a classe 1 só sobe quando o defeito
  atinge a entidade que a tarefa de pesquisa vai usar;
- esta ordem **prevalece** sobre a lista acima e sobre a regra do vazio, inclusive sobre
  *"A classe 1 continua primeiro"*, enquanto a pausa vigorar;
- defeito continua registrado e aceito na fila; não recuse por causa da pausa;
- sem pesquisa pronta, não preencha a vaga com plataforma: termine a rodada sem criar e escreva
  isso.

Depois de 2026-10-21 este bloco não vale mais, salvo nova decisão do dono.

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

**Pausa de plataforma — `DEC-012`, de 2026-10-07 a 2026-10-21, inclusive.** Nesse período você
não propõe tarefa de `classe: plataforma` nem `classe: migracao`, salvo se ela nomeia a tarefa
de `classe: pesquisa` viva que destrava e o que nela está travado, ou se
`npm run research:preflight` está vermelho. Depois de 2026-10-21 este parágrafo não vale mais,
salvo nova decisão do dono.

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

## research/tarefas/T-087/outbox/resultado.md

---
id: T-087:resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-087
ator: agente-3
estado_execucao: passou
rigor_alcancado: R2
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# T-087 — resultado

## 0. Resposta em uma linha

`0.894` e `0.893` **nao sao a mesma medicao arredondada**: sao duas corridas de dois
programas diferentes sobre a mesma entrada (10⁹), que devolvem `theta_lin = 0.8938`
(`m2_ec_fast.cpp`) e `theta_lin = 0.8934` (`m2_ec_logdetrend.cpp`) — valores distintos que
diferem em 4x10⁻⁴, e cujas formas arredondadas a 3 casas sao exatamente os dois numeros do
conflito documental.

## 1. Hipotese pre-registrada

- **Hipotese:** se `m2_ec_fast.cpp` e `m2_ec_logdetrend.cpp` aplicam o mesmo detrend linear
  `S - mu*pi(X)`, entao rodados na mesma entrada devolvem o mesmo `theta_EC`, porque a
  estatistica e a mesma funcao dos mesmos dados; se devolverem valores diferentes, a
  diferenca vem de algo que **nao** e o detrend.
- **Predicao:** ao compilar os dois fontes congelados com `MAX_P = 10⁹` e ler a linha
  `DETRENDED:` de um e `LINEAR (mu*pi)` do outro, espera-se ou dois valores identicos, ou
  dois valores separados por uma quantidade explicavel pela discretizacao da busca em alpha.
- **Criterio de sucesso:** a pergunta e respondida se as duas corridas reproduzirem os
  numeros historicos `0.894` e `0.893` a partir dos fontes congelados, tornando a atribuicao
  de cada numero a um programa uma medicao e nao uma leitura.
- **Criterio de morte (do bundle, verbatim):** *falha se os dois programas devolverem
  theta_EC linear identico ate a terceira casa decimal na mesma entrada, porque entao 0.894 e
  0.893 sao a mesma medicao arredondada, a anomalia A7.1 de T-066 e ruido documental e nao ha
  o que registrar.* Ver §6 — **ele nao disparou, mas a redacao e ambigua e isso esta
  registrado, nao contornado.**
- **Rigor pretendido:** R2 (execucao reproduzivel de programa congelado, com ancora de
  ground truth; sem replicas nem variacao de parametros).

## 2. O que rodou, e onde

Ambiente: Windows 11 Home 10.0.26200, Git-Bash/MSYS, 12 nucleos (`nproc` -> `12`);
compilador `g++ (MinGW-W64 x86_64-ucrt-posix-seh, built by Brecht Sanders, r7) 15.2.0`
(`g++ --version`). Linha de compilacao: a do cabecalho de cada fonte (`m2_ec_fast.cpp:2`,
`m2_ec_logdetrend.cpp:11`), `g++ -O3 -march=native -std=c++17 -o <bin> <fonte> -lm`; ambas
compilaram sem erro nem aviso.

Fontes: as **copias congeladas do bundle**, sem edicao. Identidade verificada com
`sha256sum`:

| fonte | sha256 |
|---|---|
| `m2_ec_fast.cpp` | `4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e` |
| `m2_ec_logdetrend.cpp` | `bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a` |

**Escolha de escala, e por que.** O bundle deixou a escolha aberta (secao "Uma escolha e
sua"). Rodei a **10⁹**, o `MAX_P` de compilacao original dos dois fontes, porque a pergunta
da tarefa nao e apenas "os dois concordam?" — e "`0.894` e `0.893` sao a mesma corrida?", e
`0.894`/`0.893` sao valores de 10⁹. Baixar a escala responderia a primeira e nao a segunda.
Custo medido: `2814.6s` (`m2_ec_fast`) e `2778.3s` (`m2_ec_logdetrend`), rodados em paralelo
em nucleos distintos; a linha `Tempo total:` de cada saida traz esses numeros.

Binarios e saidas brutas ficaram fora do repositorio (scratchpad da sessao); a `outbox`
recebeu o script (`codigo/compilar-e-medir.sh`) e as duas saidas verbatim em `tabelas/`.

## 3. Ground truth — feito antes de interpretar qualquer coisa

`MAX_P` e constante de compilacao (`m2_ec_fast.cpp:131`, `m2_ec_logdetrend.cpp:138`), entao
a checagem de tabela exigiu uma copia com essa **unica** linha alterada para `10⁶` (via
`sed`, trocando `MAX_P=1000000000LL` por `MAX_P=1000000LL`; nenhuma outra linha tocada).
Rodadas:

| programa @10⁶ | primos contados | pi(10⁶) tabelado | confere |
|---|---|---|---|
| `smokefast` (de `m2_ec_fast.cpp`) | `78498` | `78498` | sim |
| `smokelog` (de `m2_ec_logdetrend.cpp`) | `78498` | `78498` | sim |

A corrida de producao a 10⁹ traz a segunda ancora, e ela tambem confere: os dois programas
imprimem `Total: 50847534 primos`, contra `pi(10⁹) = 50847534` tabelado. Alem disso os dois
imprimem `S2=6433402.87` e `mu = 0.12652340` — **identicos ate o ultimo digito impresso**, o
que mostra que a divergencia de theta nao esta na soma nem no drift.

## 4. Medicao — as duas linhas que a tarefa pediu

Saidas verbatim em `tabelas/saida_m2_ec_fast.txt` e `tabelas/saida_m2_ec_logdetrend.txt`.

| programa | linha na saida | alpha | theta_EC (detrend linear) | CV |
|---|---|---|---|---|
| `m2_ec_fast.cpp` | `DETRENDED: α=0.3938 → θ_EC=0.8938 (CV=0.6859)` | `0.3938` | **`0.8938`** | `0.6859` |
| `m2_ec_logdetrend.cpp` | `LINEAR (mu*pi)      0.8934    0.6770` | `0.3934` (= theta − 0.5) | **`0.8934`** | `0.6770` |

Diferenca: `0.8938 − 0.8934 = 0.0004`. Ambas as quantidades sao o **mesmo estimador**: o
expoente `theta = alpha + 0.5` que minimiza o CV do momento `M2` entre as 7 janelas, sobre a
serie detrendada `S2(X) − mu*pi(X)` com `mu = S2_total/pi(10⁹)`.

### 4.1 As duas corridas reproduzem os dois documentos historicos, digito a digito

Isto e o que transforma a atribuicao em medicao. Confronto entre o que **eu rodei** e o que
os documentos congelados **registram**:

| quantidade | documento congelado | minha corrida | confere |
|---|---|---|---|
| `theta` RAW (fast) | `1.10`, CV `1.62` (`resultados_m2_ec_2026-05-14.md:8`) | `1.100`, CV `1.621` | sim |
| `theta` detrended (fast) | `0.894`, CV `0.686` (`resultados_m2_ec_2026-05-14.md:9`) | `0.894`, CV `0.686` | sim |
| `theta` RAW (logdetrend) | `1.200`, CV `1.37` (`resultados_m2_ec_logdetrend_2026-05-17.md:10`) | `1.2000`, CV `1.3723` | sim |
| `theta` LINEAR (logdetrend) | `0.893`, CV `0.68` (`:11`) | `0.8934`, CV `0.6770` | sim |
| `theta` LOG (logdetrend) | `0.547`, CV `0.39` (`:12`) | `0.5466`, CV `0.3949` | sim |
| `theta` LOGFIT (logdetrend) | `0.628`, CV `1.12` (`:13`) | `0.6284`, CV `1.1165` | sim |
| `mu_linear` | `0.12652340` (`:56`) | `0.12652340` | sim |
| fit log | `S2 ~ 166987.7708*ln(X) + (-1788483.4390)`, `R²=0.376120` (`:57`) | idem, digito a digito | sim |
| `S2_final` | `6433402.87`, `50847534` primos (`:58`) | idem | sim |

Nenhuma discrepancia. Os fontes congelados **sao** os que produziram os dois documentos.

### 4.2 De onde sai cada numero do conflito

- **`0.894`** e o que `m2_ec_fast.cpp` **imprime**: `m2_ec_fast.cpp:300` formata a linha do
  quadro com `%.3f`, e a minha saida traz literalmente
  `║  θ_EC(det)  (detrended):        0.894 ± 0.686               ║`. `REGISTRY.md:101`
  registra esse `0.894`; `resultados_m2_ec_2026-05-16.md:47` o atribui a `m2_ec_fast` — e a
  atribuicao esta **certa**;
- **`0.893`** e o `0.8934` de `m2_ec_logdetrend.cpp` (impresso com `%.4f`,
  `m2_ec_logdetrend.cpp:291`) reduzido a 3 casas por quem escreveu a tabela de
  `resultados_m2_ec_logdetrend_2026-05-17.md:11`. O literal `0.8934` em
  `m2_ec_logdetrend_v3.cpp:226` — congelado no bundle como "a quarta casa que decide a
  terceira" — confere com a minha medicao.

Corolario para a anomalia `A7.1` de `T-066`: o documento base de 17/mai **nao contem**
`0.894` porque `0.894` nunca foi resultado dele — e do outro programa. A ausencia medida por
`T-066` e correta, e a atribuicao do `REGISTRY:101` tambem; o que faltava era a informacao de
que sao **dois** programas.

### 4.3 O que causa os 4x10⁻⁴ — e o que eu nao isolei

O detrend e **identico nos dois fontes**, por leitura: `m2_ec_fast.cpp:218,225` faz
`mu = S2/total_primes` e `s2d = s2r − mu*pi_x`; `m2_ec_logdetrend.cpp:229,244` faz
`mu = S2/total_p` e `lin = s2r − mu*pi_x`. As 7 janelas tambem sao identicas
(`m2_ec_fast.cpp:239-241` x `m2_ec_logdetrend.cpp:250-252`). Duas coisas diferem, e ambas
alimentam a busca por theta:

| | `m2_ec_fast.cpp` | `m2_ec_logdetrend.cpp` |
|---|---|---|
| pontos de amostragem alvo | `1000` (`:147`) | `1200` (`:157`) |
| amostras unicas medidas | `994`, em `[503, 985581811]` | `1188`, em `[503, 987972329]` |
| `n` por janela (medido) | 154/159/158/159/158/159/47 | 180/190/190/191/190/190/57 |
| grade de busca em alpha | `-0.2 + 0.8*t/2999` (`:272`), passo `2.668e-4` | `-0.3 + 1.0*ti/3999` (`:262`), passo `2.501e-4` |

A separacao de `4.0e-4` e da ordem de — mas **maior que** — um passo de grade de qualquer um
dos dois (`~1.5x`). Logo a grade sozinha nao a explica, e o conjunto de amostras diferente
contribui. **Eu nao isolei qual das duas causas domina**, e nao podia sem editar os fontes
congelados alem do `MAX_P` do ground truth, o que esta fora do escopo desta tarefa. Fica
proposto em `propostas.md`.

## 5. Anomalia — reportada antes de interpretar

**O que era esperado:** que `theta` RAW fosse uma medicao, como `theta` detrended e.

**O que foi observado:** nas duas corridas o `theta` RAW cai **exatamente sobre o extremo
superior da grade de busca**, e nao num minimo interior:

- `m2_ec_fast`: grade `alpha ∈ [-0.2, +0.6]`; saida `RAW: α=0.6000 → θ_EC=1.1000`. `0.6000`
  e o ultimo ponto da grade (`t = 2999` -> `-0.2 + 0.8 = 0.6`);
- `m2_ec_logdetrend`: grade `alpha ∈ [-0.3, +0.7]`; saida `RAW (nenhum)  1.2000`, isto e
  `alpha = 0.7000`, tambem o ultimo ponto (`ti = 3999` -> `-0.3 + 1.0 = 0.7`).

**Por que e estranho:** um minimizador que para na borda nao mediu um minimo — ele mediu a
borda. Os dois valores RAW historicos (`1.10` em `resultados_m2_ec_2026-05-14.md:8` e
`resultados_m2_ec_2026-05-16.md:47`; `1.200` em
`resultados_m2_ec_logdetrend_2026-05-17.md:10`) sao, cada um, o teto da grade do programa que
os produziu — e os dois diferem entre si **apenas porque as grades diferem**, nao porque os
dados difiram (as duas corridas concordam em `S2` ate o ultimo digito, §3). Em consequencia,
as frases "o detrending baixou theta de `1.10` para `0.894`" (`LOG_PESQUISA.md:36`,
`resultados_m2_ec_2026-05-16.md:41`) e "RAW 1.200 | Drift domina completamente"
(`resultados_m2_ec_logdetrend_2026-05-17.md:10`) comparam um valor medido contra um artefato
de configuracao da busca.

**O teste que distingue bug de fenomeno:** alargar a grade (ex.: `alpha ∈ [-0.3, +1.5]`) e
reexecutar. Se o `theta` RAW parar num minimo interior `< 1.1`, o valor historico era teto de
grade; se continuar colando na borda nova, o minimo esta fora do intervalo e o RAW nao tem
minimo nesse dominio — em qualquer dos casos `1.10` e `1.200` nao sao medicoes de `theta`.
**Nao rodei esse teste**: exige editar os fontes congelados fora do que o ground truth
autorizou. Proposto em `propostas.md`.

Esta anomalia **nao afeta** a resposta da §0: o detrend linear (`0.8938`/`0.8934`) para em
minimo interior nos dois programas, longe das bordas.

## 6. O criterio de morte — disparou ou nao

Medido: `0.8938` e `0.8934`. A redacao do criterio ("*theta_EC linear identico ate a terceira
casa decimal*") admite **duas leituras**, e elas divergem sobre este par:

| leitura | conta | dispara? |
|---|---|---|
| truncar em 3 casas e comparar | `0.893` x `0.893` -> iguais | **sim** |
| arredondar a 3 casas e comparar | `0.894` x `0.893` -> diferentes | **nao** |

**Declaro que nao disparou**, e a razao e o "porque" do proprio criterio, que fixa o que o
teste servia para decidir: *"porque entao 0.894 e 0.893 sao a mesma medicao arredondada (...)
e nao ha o que registrar"*. As duas condicoes dessa clausula sao falsas contra o que foi
medido — (a) os valores nao sao a mesma medicao: sao duas corridas de dois programas com
conjuntos de amostra e grades distintos, e o par `0.894`/`0.893` foi **reproduzido**, cada
metade pelo seu programa (§4.1, §4.2); (b) ha o que registrar: a saturacao de grade do
`theta` RAW (§5).

Nao alterei o criterio. Registro que **sob a leitura por truncamento ele teria disparado**, e
que a escolha entre as leituras nao deveria ser minha — a ambiguidade esta proposta como
oportunidade em `propostas.md`, com papel-alvo declarado. Se o `revisor-critico` adotar a
leitura por truncamento, o estado desta entrega vira `falhou por criterio de morte`, e o
conteudo das §4 e §5 continua valendo do mesmo jeito.

## 7. Estado de execucao e rigor

- **Estado:** `passou`. Isto significa **apenas** que a execucao satisfez o criterio
  pre-registrado da §1: os dois programas foram compilados dos fontes congelados, passaram a
  ancora de ground truth, e reproduziram os dois documentos historicos digito a digito,
  permitindo atribuir cada numero do conflito ao seu programa. **Nao** e hipotese provada nem
  claim confirmado;
- **Rigor:** R2. Execucao reproduzivel, com ancora tabelada e saida bruta anexada. Nao sobe
  disso porque houve **uma** realizacao por programa (o calculo e deterministico, mas nao
  houve variacao de parametro nenhuma: uma escala, uma grade por programa, um conjunto de
  amostras por programa).

## 8. Limitacoes e o que ficou fora

1. **Uma escala so.** Tudo foi medido em `10⁹`. Nada aqui diz como `theta_lin` se comporta em
   `10⁸` ou `10¹⁰`, nem se a separacao de `4e-4` cresce ou encolhe com a escala;
2. **Causa da separacao nao isolada** (§4.3): amostragem (994 x 1188) e grade
   (`2.668e-4` x `2.501e-4`) mudam juntas entre os dois programas, e eu nao variei uma de
   cada vez;
3. **A anomalia da §5 nao foi testada**, so medida e localizada no codigo;
4. **Sem modelo nulo**, por decisao explicita do bundle (secao "Modelo nulo"): a tarefa
   confere se duas execucoes de programas congelados devolvem o mesmo numero, e nao propoe
   estatistica candidata;
5. **Fora de escopo, e nao atravessado:** nada aqui conclui sobre `C-013` medir GRH, sobre o
   claim voltar a valer, ou sobre `Sigma a_p/sqrt(p)` ser a soma certa — a fronteira que o
   bundle fixou. `theta_lin ~ 0.89` continua **longe** de `0.503`; interpretar isso nao e
   desta tarefa;
6. **`m2_ec_detrended.cpp` nao esta no bundle** e nao foi tocado. `LOG_PESQUISA.md:34` o cita
   com `theta_EC ~ 0.96` a 10M primos; nada aqui o confirma ou nega.

## 9. Fonte de cada numero

Todo valor desta pagina vem de uma destas quatro origens, e nenhuma outra:

- `tabelas/saida_m2_ec_fast.txt` — stdout verbatim de `m2fast` (compilado de
  `m2_ec_fast.cpp` congelado, `MAX_P=10⁹`);
- `tabelas/saida_m2_ec_logdetrend.txt` — stdout verbatim de `m2log` (idem
  `m2_ec_logdetrend.cpp`);
- as copias `MAX_P=10⁶` do ground truth (§3), cuja saida nao esta anexada porque a `outbox`
  autoriza duas tabelas; o numero que importa (`78498`, nos dois) esta citado no corpo e o
  `codigo/compilar-e-medir.sh` regenera ambas;
- leitura de arquivo congelado do bundle, sempre com `arquivo:linha`.

`codigo/compilar-e-medir.sh` reexecuta tudo do zero a partir do bundle.

## research/tarefas/T-087/outbox/codigo/compilar-e-medir.sh

#!/usr/bin/env bash
# T-087 — compila os dois fontes congelados e mede theta_EC do detrend LINEAR.
# Rodado em: MSYS/Git-Bash sobre Windows 11, g++ (MinGW-W64 x86_64-ucrt-posix-seh, r7) 15.2.0, 12 nucleos.
# Os binarios e as saidas ficam FORA do repositorio (scratchpad da sessao); a outbox
# recebe apenas este script e as saidas verbatim em tabelas/.
set -euo pipefail

BUNDLE="$(cd "$(dirname "$0")/../.." && pwd)/bundle"
SRC="$BUNDLE/arquivos/legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo"
WORK="${1:?uso: compilar-e-medir.sh <dir-de-trabalho-fora-do-repo>}"

mkdir -p "$WORK" && cd "$WORK"
cp "$SRC/m2_ec_fast.cpp" "$SRC/m2_ec_logdetrend.cpp" .

# 1) identidade das fontes usadas (o bundle e congelado; isto prova qual copia rodou)
sha256sum m2_ec_fast.cpp m2_ec_logdetrend.cpp | tee sha256.txt

# 2) GROUND TRUTH — copias com MAX_P=10^6, para conferir pi(10^6)=78498 antes de
#    interpretar qualquer resultado. MAX_P e constante de compilacao nos dois fontes
#    (m2_ec_fast.cpp:131, m2_ec_logdetrend.cpp:138); nenhuma outra linha foi tocada.
sed 's/const i64 MAX_P=1000000000LL/const i64 MAX_P=1000000LL/' m2_ec_fast.cpp      > smoke_fast.cpp
sed 's/const i64 MAX_P=1000000000LL/const i64 MAX_P=1000000LL/' m2_ec_logdetrend.cpp > smoke_log.cpp

# 3) compilacao — a linha e a do cabecalho de cada fonte (m2_ec_fast.cpp:2, m2_ec_logdetrend.cpp:11)
for pair in "m2_ec_fast.cpp m2fast" "m2_ec_logdetrend.cpp m2log" \
            "smoke_fast.cpp smokefast" "smoke_log.cpp smokelog"; do
  set -- $pair
  g++ -O3 -march=native -std=c++17 -o "$2" "$1" -lm
done

# 4) ground truth a 10^6 (segundos)
./smokefast > smoke_fast.out  2> smoke_fast.err
./smokelog  > smoke_log.out   2> smoke_log.err
grep -E "Total:" smoke_fast.out smoke_log.out   # ambos devem trazer 78498

# 5) medicao a 10^9, mesma entrada nos dois, em paralelo (~37 min cada)
./m2fast > saida_m2_ec_fast.txt      2> saida_m2_ec_fast.err &
./m2log  > saida_m2_ec_logdetrend.txt 2> saida_m2_ec_logdetrend.err &
wait

# 6) as duas linhas que o criterio de morte compara
grep -E "DETRENDED:" saida_m2_ec_fast.txt
grep -E "LINEAR \(mu\*pi\)" saida_m2_ec_logdetrend.txt

## research/tarefas/T-087/outbox/tabelas/saida_m2_ec_fast.txt

╔═══════════════════════════════════════════════════════════════╗
║  M₂ EC FAST: Cornacchia + 10⁹ primos                       ║
╚═══════════════════════════════════════════════════════════════╝

  Small primes: 3401 (up to 31624)
  Small primes done: 3401 primes, S2=445.34 (0.1s)

  Total: 50847534 primes (25422713 split), S2=6433402.87
  Tempo a_p: 2814.5s
  Drift μ = 0.12652340 per primo
  Drift total: μ×π = 6433402.9, noise esperado: √π = 7130.7

  994 amostras unicas em [503, 985581811]

── M₂ RAW (Σ a_p/√p) ──
  Janela       α=-0.10 α=+0.00 α=+0.10 α=+0.20 α=+0.30 α=+0.40 α=+0.50  n
  [500,5K]     12600.5  2604.8   544.2   115.0    24.6     5.3     1.2 154
  [5K,50K]     797383.7 101213.8 12968.9  1679.5   220.1    29.2     3.9 159
  [50K,500K]   89123508.2 7130156.9 575380.5 46886.2  3862.7   322.1    27.2 158
  [500K,5M]    9000213423.5 453589534.8 23060272.6 1184004.6 61470.5  3231.2   172.2 159
  [5M,50M]     1031217483367.9 32778748879.2 1050757776.0 34006176.3 1112436.1 36829.8  1235.6 158
  [50M,500M]   126282980810575.4 2528627661727.6 51060856126.0 1040963986.1 21451185.9 447392.7  9456.1 159
  [500M,1G]    1366279856264172.2 22870720722565.8 383390516087.8 6436270115.4 108210074.0 1822006.2 30724.7  47

── M₂ DETRENDED ──
  Janela       α=-0.10 α=+0.00 α=+0.10 α=+0.20 α=+0.30 α=+0.40 α=+0.50  n
  [500,5K]       541.1   122.2    27.8     6.4     1.5     0.3     0.1 154
  [5K,50K]      1072.8   148.3    20.7     2.9     0.4     0.1     0.0 159
  [50K,500K]   219270.4 17580.0  1419.1   115.4     9.5     0.8     0.1 158
  [500K,5M]    330713.8 18738.2  1080.3    63.4     3.8     0.2     0.0 159
  [5M,50M]     4225535.0 154585.1  5732.5   215.3     8.2     0.3     0.0 158
  [50M,500M]   15694383.9 353447.5  8062.5   186.3     4.4     0.1     0.0 159
  [500M,1G]    340397237.9 5827119.9 99804.8  1710.3    29.3     0.5     0.0  47

── θ_eff GLOBAL ──

  RAW:       α=0.6000 → θ_EC=1.1000 (CV=1.6210)
  DETRENDED: α=0.3938 → θ_EC=0.8938 (CV=0.6859)

╔═══════════════════════════════════════════════════════════════╗
║  θ_Riemann  (ψ-x, ζ(s)):       0.503 ± 0.019               ║
║  θ_EC(raw)  (Σ a_p/√p):         1.100 ± 1.621               ║
║  θ_EC(det)  (detrended):        0.894 ± 0.686               ║
║  Escala: 50847534 primos até 10⁹                              ║
║  ⬇️ Detrending melhorou: 1.100 → 0.894                      ║
╚═══════════════════════════════════════════════════════════════╝

Tempo total: 2814.6s

## research/tarefas/T-089/outbox/resultado.md

---
id: T-089:resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-089
ator: agente-2
estado_execucao: passou
rigor_alcancado: R2
criado_em: 2026-10-05
atualizado_em: 2026-10-05
---

# T-089 — resultado

## 0. Resposta em uma linha

Com a grade de alpha alargada para cobrir `[-0.3, +1.5]`, o `theta` RAW dos dois programas a 10⁹
**para num mínimo interior**: `1.3948` (`m2_ec_fast.cpp`) e `1.3950` (`m2_ec_logdetrend.cpp`),
cerca de `0.605` em alpha abaixo do extremo novo. Os valores históricos `1.100` e `1.200` eram o
teto da grade antiga de cada programa, e não mínimos. O critério de morte **não disparou** em
nenhuma das duas leituras.

## 1. Pré-registro

Escrito antes de compilar qualquer variante, em `tabelas/preregistro.txt`, sha256 (LF)
`c63c401a…0629` (impresso por `codigo/alargar.js`, em `tabelas/alargar_saida.txt`). Resumo:

- **Hipótese:** se o RAW histórico é artefato do teto da grade, então, com o domínio alargado, o
  alpha* RAW sai de `0.6000` (fast) e de `0.7000` (logdetrend);
- **Critério de morte (da tarefa):** morre se os dois devolverem `theta` RAW igual a `1.100` e
  `1.200` até a terceira casa. Ele é comparado nas **duas** leituras, truncar e arredondar;
- **Escolha de grade (declarada antes de rodar):** mantive o **passo e a origem** do reticulado de
  cada programa e só estendi o intervalo do índice. Assim a grade antiga é **subconjunto exato** da
  nova. A alternativa, manter o número de pontos, tiraria `alpha = 0.6` da grade do fast (o índice
  seria `1499.5000`, conforme `alargar_saida.txt`);
- **Rigor pretendido:** R2.

## 2. O que rodou

Ambiente: Windows 11 Home, Git-Bash, 12 núcleos (`nproc`), `g++ (MinGW-W64 x86_64-ucrt-posix-seh,
r7) 15.2.0` (`g++ --version`), linha de compilação do cabeçalho de cada fonte
(`g++ -O3 -march=native -std=c++17 ... -lm`).

Fontes: cópias congeladas do bundle `bundle:5e5ac37f`. O sha256 foi conferido pelo próprio
`alargar.js`, que aborta se não bater: fast `4a367ad3…8e7e`, logdetrend `bcedb551…547a`.

As alterações vêm de `codigo/alargar.js`. Cada troca exige exatamente uma ocorrência, e o `diff`
contra a fonte congelada mostra **uma linha** por programa:

| programa | linha | antes | depois | alpha coberto (`alargar_saida.txt`) |
|---|---|---|---|---|
| fast | `:273` | `for(int t=0;t<3000;t++)` | `for(int t=-375;t<=6373;t++)` | `[-0.30003, 1.50003]`, 6749 pts, passo `2.6676e-4` |
| logdetrend | `:261` | `for(int ti=0;ti<4000;ti++)` | `for(int ti=0;ti<=7199;ti++)` | `[-0.30000, 1.50020]`, 7200 pts, passo `2.5006e-4` |

As variantes de 10⁶ trocam também `MAX_P` (`1000000000LL` → `1000000LL`), e nada mais.
`codigo/compilar-e-rodar.sh` regenera tudo.

## 3. Ground truth e controle — antes de ler o resultado

| variante | `Total:` | tabelado | RAW | confere |
|---|---|---|---|---|
| `fast_orig6` (grade original, 10⁶) | `78498` | π(10⁶)=78498 | `α=0.6000 → θ=1.1000 (CV=0.9442)` | sim; reproduz RC-T-087 |
| `log_orig6` (grade original, 10⁶) | `78498` | idem | `1.2000 0.6825` | sim; reproduz RC-T-087 |
| `fast_largo9` (10⁹) | `50847534` | π(10⁹)=50847534 | — | sim |
| `log_largo9` (10⁹) | `50847534` | idem | — | sim |

Fontes: `tabelas/saida_fast_orig6.txt`, `saida_log_orig6.txt`, `saida_fast_largo9.txt` e
`saida_log_largo9.txt`, nas linhas `Total:` e `RAW`. Os dois programas a 10⁹ também imprimem
`S2=6433402.87`, igual a T-087.

## 4. Medição

| programa | escala | grade | alpha* RAW | theta RAW | CV | extremo superior da grade |
|---|---|---|---|---|---|---|
| fast | 10⁹ | original (T-087) | `0.6000` | `1.1000` | `1.6210` | `0.6000` — **no teto** |
| fast | 10⁹ | alargada | `0.8948` | **`1.3948`** | `0.2599` | `1.50003` — **interior** |
| logdetrend | 10⁹ | original (T-087) | `0.7000` | `1.2000` | `1.3723` | `0.7000` — **no teto** |
| logdetrend | 10⁹ | alargada | `0.8950` | **`1.3950`** | `0.2587` | `1.50020` — **interior** |
| fast | 10⁶ | alargada | `0.8486` | `1.3486` | `0.1689` | interior |
| logdetrend | 10⁶ | alargada | `1.3490 − 0.5` | `1.3490` | `0.1679` | interior |

As linhas "original a 10⁹" vêm de `T-087/outbox/tabelas/saida_m2_ec_*.txt`, congeladas no bundle.
As outras vêm das saídas desta tarefa em `tabelas/`. Distância do mínimo ao extremo novo:
`0.60523` (fast) e `0.6052` (log), calculada por `node -e` sobre os valores impressos.

O mínimo é o argmin **global** sobre uma grade exaustiva. Ele não está no extremo e fica a mais de
2000 passos dele. Com a grade antiga contida na nova, o argmin só pode ter mudado porque há pontos
**novos** com CV menor, e é isso que aconteceu nos dois programas.

**Concordância entre os dois programas:** com a grade original, os RAW diferiam em `0.1000`. Essa
diferença era só a diferença entre os tetos. Com a grade alargada, a diferença é `0.0002`
(`1.3950 − 1.3948`), menor que um passo de grade de qualquer um dos dois.

### 4.1 Controle: os mínimos interiores antigos não se moveram

| quantidade | T-087 (grade original, 10⁹) | T-089 (grade alargada, 10⁹) |
|---|---|---|
| fast DETRENDED | `α=0.3938 → 0.8938 (CV 0.6859)` | `α=0.3938 → 0.8938 (CV 0.6859)` |
| log LINEAR | `0.8934 0.6770` | `0.8934 0.6770` |
| log LOG | `0.5466 0.3949` | `0.5466 0.3949` |
| log LOGFIT | `0.6284 1.1165` | `0.6284 1.1165` |

Os valores são idênticos nas quatro casas impressas, como prevê uma grade antiga contida na nova
quando o mínimo antigo já era interior. Isso também mostra que a alteração não mexeu em mais nada.

## 5. Critério de morte

Conta feita por `node -e`, com truncamento e arredondamento a 3 casas:

| programa | medido | histórico | truncar | arredondar |
|---|---|---|---|---|
| fast | `1.3948` | `1.100` | `1.394` x `1.100` → diferentes | `1.395` x `1.100` → diferentes |
| logdetrend | `1.3950` | `1.200` | `1.395` x `1.200` → diferentes | `1.395` x `1.200` → diferentes |

**Não disparou**, e as duas leituras concordam, de modo que aqui a ambiguidade de redação que
pesou em T-087 não decide nada.

## 6. Anomalia, reportada antes de interpretar

- **Esperado:** pela narrativa histórica ("o detrending baixou theta"), que o CV do RAW no seu
  mínimo fosse **maior** que o do detrended;
- **Observado:** com a grade alargada, o CV no mínimo RAW (`0.2599` fast, `0.2587` log) é **menor**
  que o do DETRENDED/LINEAR (`0.6859`, `0.6770`) e que o do LOG (`0.3949`), a 10⁹. A 10⁶ também:
  RAW `0.1689`/`0.1679` contra LINEAR `0.7591`/`0.7502`;
- **Por que é estranho:** por esse critério interno (o CV entre janelas que o próprio minimizador
  usa), a série **sem** detrend mostra a escala de potência mais estável. Isso inverte a leitura
  "RAW: drift domina";
- **Teste que separaria bug de fenômeno:** não rodei, porque está fora do escopo. Seria imprimir o
  perfil CV(alpha) inteiro e conferir que a bacia RAW é suave e única, e medir se o theta RAW se
  move com a escala. Pela tabela da §4, de 10⁶ para 10⁹ ele subiu de `1.349` para `1.395`. Uma
  grandeza que se move assim com X não se lê como constante (papel §4). **Não interpreto nada
  disso**, e nada aqui autoriza ler `1.395` como expoente com significado aritmético. `C-108`
  (REGISTRY:110) já registra que esse estimador mede variância trivial diagonal.

## 7. Estado de execução e rigor

- **Estado:** `passou`. A execução cumpriu o pré-registro: ground truth conferido nas quatro
  variantes medidas, controle de grade original reproduzido, as duas corridas a 10⁹ terminadas, e
  o critério de morte avaliado nas duas leituras. Isso **não** é hipótese provada nem claim
  confirmado;
- **Rigor:** R2. Uma realização determinística por programa e por escala. Não houve variação de
  janelas, de amostragem nem de critério de CV.

## 8. Limitações e fora de escopo

1. O mínimo é o argmin numa grade finita de passo `~2.5e-4`, a resolução da grade. Não refinei
   localmente nem publiquei o perfil CV(alpha);
2. Duas escalas só (10⁶ e 10⁹), e só a 10⁹ é objeto da tarefa. Houve uma configuração de janelas
   e uma de amostras por programa;
3. "Mínimo interior" quer dizer interior a `[-0.3, +1.5]`. Não há afirmação sobre alpha fora desse
   intervalo, embora a grade nova já tenha chegado a mais de 0.6 além do mínimo;
4. Fora de escopo e não atravessado: nada sobre `C-013` medir GRH, nem sobre `Σa_p/√p` ser a soma
   certa (`R-09` a retrata). Esta tarefa mede o artefato do minimizador.

## 9. Tempo e máquina

Medido no início das corridas a 10⁹ (`Get-CimInstance`, `inicio9.txt` no scratchpad): carga de CPU
`4` %, `12,37` GB livres. Parede: `34m16.9s` e `34m17.1s` (`time`), em paralelo. `Tempo total:`
impresso: `2056.3s` e `2056.4s`. **A razão CPU somada / parede não pôde ser medida:** o `time` do
MSYS reporta `user 0m0.000s` para um `.exe` nativo, então ela fica ausente e não estimada. É tempo
de uma sessão só, não denominador para outra tarefa.

## 10. Fonte de cada número

- `tabelas/saida_fast_largo9.txt`, `tabelas/saida_log_largo9.txt`: stdout verbatim a 10⁹ com grade
  alargada;
- `tabelas/saida_{fast,log}_{orig6,largo6}.txt`: stdout verbatim a 10⁶;
- `tabelas/alargar_saida.txt`: sha256 das fontes e variantes, extremos e passos de grade;
- `tabelas/preregistro.txt`: pré-registro;
- bundle: `T-087/outbox/tabelas/saida_m2_ec_*.txt` (grade original a 10⁹) e `RC-T-087` (grade
  original a 10⁶).

## 11. A estrutura abstrata se aplica a outra frente?

**Sim.** Estrutura: *um minimizador por grade cujo argmin cai no extremo do domínio publica a
borda como se fosse medição; alargar o domínio com a grade antiga contida na nova separa artefato
de mínimo de forma barata e verificável (os mínimos interiores antigos reaparecem bit-idênticos).*
Frentes candidatas: qualquer `theta` ou expoente por varredura de CV em grade fixa no acervo
(por exemplo `m2_ec_detrended.cpp`, citado em T-087 §8, que não está neste bundle). Custo: uma
linha por programa mais uma recorrida. Risco de falsa analogia: o teste só diz se o mínimo é
interior; não diz se a grandeza minimizada mede algo, que é o que §6 deixa aberto. Transferência
gera hipótese, não prova.

## research/tarefas/T-089/outbox/codigo/alargar.js

// research-meta
// id: T-089:codigo:alargar
// tipo_documento: operacao.codigo
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (agente-2)
// tarefa_id: T-089
// ---
// Gera as variantes de m2_ec_fast.cpp e m2_ec_logdetrend.cpp a partir das copias CONGELADAS do bundle.
// Unicas alteracoes: (1) intervalo do indice da grade de alpha (passo e origem inalterados, grade antiga
// contida na nova); (2) MAX_P=10^6 nas variantes de ground truth/controle. Cada substituicao exige
// exatamente uma ocorrencia, senao aborta.
//
// Uso: node alargar.js <dir-de-trabalho-fora-do-repo>
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const BUNDLE = path.resolve(__dirname, "..", "..", "bundle", "arquivos");
const FONTES = {
  fast: {
    arquivo: path.join(BUNDLE, "fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp"),
    sha256: "4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e",
    grade: ["for(int t=0;t<3000;t++){", "for(int t=-375;t<=6373;t++){"],
    ponto: (i) => -0.2 + 0.8 * i / 2999.0,
    antigo: [0, 2999], novo: [-375, 6373],
  },
  log: {
    arquivo: path.join(BUNDLE, "research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp"),
    sha256: "bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a",
    grade: ["for(int ti=0;ti<4000;ti++){", "for(int ti=0;ti<=7199;ti++){"],
    ponto: (i) => -0.3 + 1.0 * i / 3999.0,
    antigo: [0, 3999], novo: [0, 7199],
  },
};
const MAXP = ["const i64 MAX_P=1000000000LL;", "const i64 MAX_P=1000000LL;"];

const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");

function trocarUma(texto, [de, para], rotulo) {
  const n = texto.split(de).length - 1;
  if (n !== 1) throw new Error(`${rotulo}: esperado 1 ocorrencia de ${JSON.stringify(de)}, achei ${n}`);
  return texto.replace(de, para);
}

function gerar(dir) {
  fs.mkdirSync(dir, { recursive: true });
  const linhas = [];
  for (const [nome, f] of Object.entries(FONTES)) {
    const bytes = fs.readFileSync(f.arquivo);
    const h = sha(bytes);
    if (h !== f.sha256) throw new Error(`${nome}: sha256 ${h} != congelado ${f.sha256}`);
    linhas.push(`FONTE ${nome} sha256=${h} bytes=${bytes.length}`);
    const orig = bytes.toString("utf8");
    const largo = trocarUma(orig, f.grade, `${nome}/grade`);
    const variantes = {
      [`${nome}_orig6.cpp`]: trocarUma(orig, MAXP, `${nome}/maxp`),
      [`${nome}_largo6.cpp`]: trocarUma(largo, MAXP, `${nome}/maxp`),
      [`${nome}_largo9.cpp`]: largo,
    };
    for (const [arq, txt] of Object.entries(variantes)) {
      fs.writeFileSync(path.join(dir, arq), txt);
      linhas.push(`VARIANTE ${arq} sha256=${sha(Buffer.from(txt, "utf8"))}`);
    }
    const [a0, a1] = f.antigo, [n0, n1] = f.novo;
    linhas.push(`GRADE ${nome} antiga i=[${a0},${a1}] alpha=[${f.ponto(a0).toFixed(5)},${f.ponto(a1).toFixed(5)}] pontos=${a1 - a0 + 1}`);
    linhas.push(`GRADE ${nome} nova   i=[${n0},${n1}] alpha=[${f.ponto(n0).toFixed(5)},${f.ponto(n1).toFixed(5)}] pontos=${n1 - n0 + 1} passo=${(f.ponto(1) - f.ponto(0)).toExponential(4)}`);
  }
  // por que nao manter o numero de pontos: alpha=0.6 no reticulado -0.3+1.8*t/2999
  linhas.push(`ALTERNATIVA-rejeitada fast t(alpha=0.6) com 3000 pontos em [-0.3,1.5] = ${(0.9 * 2999 / 1.8).toFixed(4)}`);
  const pre = fs.readFileSync(path.resolve(__dirname, "..", "tabelas", "preregistro.txt"));
  linhas.push(`PREREGISTRO sha256(LF)=${sha(Buffer.from(pre.toString("utf8").replace(/\r\n/g, "\n"), "utf8"))}`);
  return linhas;
}

module.exports = { gerar, trocarUma, FONTES };

if (require.main === module) {
  const dir = process.argv[2];
  if (!dir) { console.error("uso: node alargar.js <dir>"); process.exit(2); }
  for (const l of gerar(path.resolve(dir))) console.log(l);
}

## research/tarefas/T-089/outbox/codigo/compilar-e-rodar.sh

#!/usr/bin/env bash
# research-meta
# id: T-089:codigo:compilar-e-rodar
# tipo_documento: operacao.codigo
# autoria: Guilherme Farias Lima
# gerado_por: agente-cientifico (agente-2)
# tarefa_id: T-089
# ---
# Regenera tudo de T-089 a partir das copias congeladas do bundle.
# Rodado em: Git-Bash/MSYS sobre Windows 11, g++ (MinGW-W64 x86_64-ucrt-posix-seh, r7) 15.2.0, 12 nucleos.
# Binarios e saidas ficam FORA do repositorio; a outbox recebe as saidas verbatim em tabelas/.
set -euo pipefail
AQUI="$(cd "$(dirname "$0")" && pwd)"
WORK="${1:?uso: compilar-e-rodar.sh <dir-de-trabalho-fora-do-repo>}"

# 1) variantes (aborta se o sha256 das fontes congeladas nao conferir ou se uma troca nao for unica)
node "$AQUI/alargar.js" "$WORK" </dev/null | tee "$WORK/alargar_saida.txt"
cd "$WORK"

# 2) compilacao: linha do cabecalho de cada fonte (m2_ec_fast.cpp:2, m2_ec_logdetrend.cpp:11)
for v in fast_orig6 fast_largo6 fast_largo9 log_orig6 log_largo6 log_largo9; do
  g++ -O3 -march=native -std=c++17 -o "$v.exe" "$v.cpp" -lm
done

# 3) ground truth (pi(10^6)=78498) e controle de grade original a 10^6 (segundos)
for v in fast_orig6 fast_largo6 log_orig6 log_largo6; do ./"$v.exe" > "$v.out" 2> "$v.err" </dev/null; done
grep -H "Total:" ./*6.out

# 4) medicao a 10^9, em paralelo (cerca de 47 min de parede cada em T-087)
( time ./fast_largo9.exe > fast_largo9.out 2> fast_largo9.err ) 2> fast_largo9.time </dev/null &
( time ./log_largo9.exe  > log_largo9.out  2> log_largo9.err  ) 2> log_largo9.time  </dev/null &
wait
grep -H "Total:\|RAW\|DETRENDED:\|LINEAR (mu\|LOG (C\|LOGFIT (A" ./*.out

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

## research/tarefas/T-090/outbox/codigo/decompor-separacao.sh

#!/usr/bin/env bash
# T-090 — decompor a separacao de 4e-4 entre theta LINEAR de m2_ec_fast (0.8938)
# e de m2_ec_logdetrend (0.8934), medida por T-087 a 10^9.
#
# Aplica as duas trocas de m2_ec_fast sobre m2_ec_logdetrend, uma de cada vez:
#   troca A (grade de busca em alpha): 4000 alvos / -0.3+1.0*ti/3999  ->  3000 / -0.2+0.8*ti/2999
#   troca B (numero de alvos de amostragem): 1200 / i/1199.0          ->  1000 / i/999.0
#
# Uso: ./decompor-separacao.sh <variante> <escala> <saida.txt>
#   variante: baseline | grade | amostras | ambas | fast
#   escala:   1e6 | 1e9
#
# Fontes congelados no bundle (sha256 conferido antes de cada compilacao):
#   m2_ec_logdetrend.cpp  bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a
#   m2_ec_fast.cpp        4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e
set -euo pipefail

VARIANTE="$1"; ESCALA="$2"; SAIDA="$3"
SRCDIR="${SRCDIR:?defina SRCDIR com a pasta dos fontes congelados}"
WORK="${WORK:?defina WORK com a pasta de trabalho}"
mkdir -p "$WORK"

SHA_LOG=bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a
SHA_FAST=4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e

# --- 1. conferir o digest do fonte antes de copiar ---
if [ "$VARIANTE" = "fast" ]; then
  BASE="$SRCDIR/m2_ec_fast.cpp"; ESPERADO="$SHA_FAST"
else
  BASE="$SRCDIR/m2_ec_logdetrend.cpp"; ESPERADO="$SHA_LOG"
fi
OBTIDO=$(sha256sum "$BASE" | cut -d' ' -f1)
[ "$OBTIDO" = "$ESPERADO" ] || { echo "ABORT: digest de $BASE nao confere ($OBTIDO)"; exit 1; }

CP="$WORK/${VARIANTE}_${ESCALA}.cpp"
cp "$BASE" "$CP"

# --- 2. escala (MAX_P e constante de compilacao) ---
if [ "$ESCALA" = "1e6" ]; then
  sed -i 's/const i64 MAX_P=1000000000LL/const i64 MAX_P=1000000LL/' "$CP"
fi

# --- 3. as duas trocas ---
# troca A: grade de busca em alpha (as duas constantes andam juntas)
aplica_A() {
  sed -i 's/for(int ti=0;ti<4000;ti++){/for(int ti=0;ti<3000;ti++){/' "$CP"
  sed -i 's|double alpha=-0.3+1.0\*ti/3999.0;|double alpha=-0.2+0.8*ti/2999.0;|' "$CP"
}
# troca B: numero de alvos. 1200->1000 E 1199.0->999.0. Trocar so a primeira
# produziria 1000 alvos sobre 999/1199 do intervalo log, isto e um teto perto de
# 10^7.9 em vez de 10^9 — uma TERCEIRA alteracao, que nao existe em nenhum dos
# dois programas.
aplica_B() {
  sed -i 's/for(int i=0;i<1200;i++){/for(int i=0;i<1000;i++){/' "$CP"
  sed -i 's|\*i/1199.0;|*i/999.0;|' "$CP"
}
case "$VARIANTE" in
  baseline|fast) ;;
  grade)    aplica_A ;;
  amostras) aplica_B ;;
  ambas)    aplica_A; aplica_B ;;
  *) echo "ABORT: variante desconhecida '$VARIANTE'"; exit 1 ;;
esac

# --- 4. conferir que as edicoes pegaram (sed silencioso é sed que nao editou) ---
verifica() { grep -qF -e "$1" "$CP" || { echo "ABORT: esperava '$1' em $CP"; exit 1; }; }
if [ "$VARIANTE" != "fast" ]; then
  case "$VARIANTE" in
    baseline) verifica "ti<4000"; verifica "-0.3+1.0*ti/3999.0"; verifica "i<1200"; verifica "*i/1199.0" ;;
    grade)    verifica "ti<3000"; verifica "-0.2+0.8*ti/2999.0"; verifica "i<1200"; verifica "*i/1199.0" ;;
    amostras) verifica "ti<4000"; verifica "-0.3+1.0*ti/3999.0"; verifica "i<1000"; verifica "*i/999.0"  ;;
    ambas)    verifica "ti<3000"; verifica "-0.2+0.8*ti/2999.0"; verifica "i<1000"; verifica "*i/999.0"  ;;
  esac
fi
if [ "$ESCALA" = "1e6" ]; then verifica "MAX_P=1000000LL"; else verifica "MAX_P=1000000000LL"; fi

# --- 5. compilar com a linha do cabecalho do fonte ---
BIN="$WORK/${VARIANTE}_${ESCALA}.exe"
g++ -O3 -march=native -std=c++17 -o "$BIN" "$CP" -lm

# --- 6. rodar; o ground truth (pi(X)) sai na propria saida, antes de qualquer theta ---
echo "# T-090 variante=$VARIANTE escala=$ESCALA fonte=$(basename "$BASE") sha256=$OBTIDO" > "$SAIDA"
echo "# copia editada: $(sha256sum "$CP" | cut -d' ' -f1)" >> "$SAIDA"
"$BIN" >> "$SAIDA" 2>&1

## research/tarefas/T-091/outbox/resultado.md

---
id: RES-T-091
tipo_documento: investigacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
ator: agente-1
alvo_entidade: T-091
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# RES-T-091 — os dois motores de `a_p` divergem em 6.590 dos 78.498 primos `p <= 10^6`, e o `mu` de `m2_ec_fast.cpp` fica 53 vezes acima do verdadeiro

## 0. Estado de execução e rigor

- **Estado:** `passou` — a execução satisfez o critério pré-registrado. Isto **não** é hipótese
  provada nem claim confirmado.
- **Rigor alcançado:** R2. O instrumento roda, confere contra tabela conhecida antes de produzir,
  e tem um oráculo independente das duas implementações. Não sobe de R2 porque a faixa é uma só
  (`p <= 10^6`) e nenhuma variação de escala foi feita — o objetivo fixou a faixa.
- **Nenhuma cláusula de morte disparou.** Ver §7.
- **Nada aqui promove claim, e nada aqui arbitra `C-013`.** Ver §8, que declara a cerca que a
  montagem impôs e que eu respeitei.

## 1. Hipótese pré-registrada (papel §2)

Escrita antes de rodar, a partir da leitura dos dois fontes congelados.

- **Hipótese:** se `compute_ap_fast` (`m2_ec_fast.cpp:96-127`) e `compute_ap`
  (`m2_ec_detrended.cpp:79-89`) usam listas de candidatos e regras de desempate diferentes,
  então existem primos em que devolvem inteiros diferentes, porque a decisão de qual candidato
  é `a_p` é tomada por um teste que nenhum dos dois faz de forma completa.
- **Predição:** ao portar as duas rotinas 1:1 e rodá-las sobre os mesmos `p <= 10^6`, a contagem
  de `ap_fast != ap_det` é maior que zero, e a diferença entre os dois `mu` é maior que a
  precisão com que `mu` é impresso nos fontes originais (`%.8f` em `m2_ec_fast.cpp:219`).
- **Critério de sucesso:** apoiada se a contagem de divergências for `> 0` e a anatomia dos
  retornos `0` separar falha de resposta legítima.
- **Critério de morte (o da `tarefa.md`, não reescrito):** morre se a contagem for zero em toda
  a faixa; morre também se algum dos dois não puder ser portado sem alterar a semântica dos
  cinco caminhos de retorno `0` que `OP-288` enumera.

## 2. Instrumento e ambiente (papel §5)

| item | valor |
|---|---|
| fonte | `outbox/codigo/divergencia_ap.cpp`, sha256 `1536011459ea0ad7b06741eb791d3cdda1214145b6e0b1ecbadf6abbfd0e8eaf` |
| compilação | `g++ -O2 -std=c++17 -o divap divergencia_ap.cpp` |
| compilador | `g++.exe (MinGW-W64 x86_64-ucrt-posix-seh, r7) 15.2.0` |
| máquina | 13th Gen Intel Core i5-13420H, 12 processadores lógicos |
| threads | 1 (nenhum paralelismo no programa) |
| invocação | `./divap.exe 1000000 100000` |
| entrada | `p <= 10^6`, oráculo até `p <= 10^5` na Fase 1 |
| seed | nenhuma — o programa é determinístico, sem aleatoriedade |
| tempo absoluto | 50,8 s |
| saída bruta | `outbox/tabelas/saida_divergencia.txt` (4.267 B) |
| tabela de divergências | `outbox/tabelas/divergencias.csv` (6.590 linhas de dado + cabeçalho) |

**O porte é 1:1, e a cláusula 2 de morte foi conferida.** As duas rotinas foram copiadas dos
fontes congelados com os prefixos `F_` e `D_`, preservando tipo, ordem das condições,
curto-circuito, `break` e `return`. A única mudança é um parâmetro de saída `why` que **registra**
por qual caminho o retorno saiu, sem criar condição nova nem mover nenhuma existente. O
diagnóstico `n_anula` (quantos dos seis candidatos anulam o ponto) é calculado num laço
**separado**, antes do laço de retorno, exatamente para não interferir no `break` do original.
Portanto os cinco caminhos de retorno `0` de `OP-288` mantêm a semântica, e **a cláusula 2 não
dispara**.

## 3. Ground truth antes de qualquer interpretação (papel §3)

O programa confere o crivo contra tabela conhecida e **aborta** se qualquer linha falhar. Saída
literal:

```
   pi(10^4)    obtido 1229       tabelado 1229       OK
   pi(10^5)    obtido 9592       tabelado 9592       OK
   pi(10^6)    obtido 78498      tabelado 78498      OK
   crivo conferido. 78498 primos em [2,1000000]
```

As três conferem. Além disso, sobre a faixa inteira, **zero** violações do limite de Hasse
(`|a_p| > 2*sqrt(p)`) nos dois motores.

## 4. O oráculo — a peça que separa "divergem" de "quem está errado"

`OP-288` mede que `0` é ambíguo: é o valor certo do primo inerte e é também o que sai de cinco
caminhos de falha. Contar `ap_fast != ap_det` responde *quanto* divergem, e não responde *qual
dos dois erra*. Por isso o instrumento traz um terceiro cálculo, independente das duas
implementações e da decomposição de Eisenstein:

```
a_p = - soma_{x=0}^{p-1} chi(x^3 + 7)        chi = simbolo de Legendre mod p
```

que é a definição de `#E(F_p)` reescrita. Ele não usa `cornacchia`, não usa `eisenstein`, não usa
`find_point` e não usa multiplicação escalar. Custa `O(p)` por primo, e por isso roda integral só
até `p <= 10^5` (Fase 1) e, na faixa inteira, só nos primos em que algum dos dois motores **pode**
errar (Fase 4, §6).

Os primos `2`, `3` e `7` são excluídos do oráculo: a curva `y^2 = x^3 + 7` é singular módulo os
três, e `a_p` não está definido ali. Os dois motores devolvem `0` nesses três, o que é a convenção
dos dois fontes e não uma medida.

**Fase 1 — `p <= 10^5`, 9.589 primos testados um a um:**

| motor | discorda do oráculo | fração da amostra |
|---|---:|---:|
| `compute_ap_fast` (`m2_ec_fast.cpp`) | 811 | 0,084576 |
| `compute_ap` (`m2_ec_detrended.cpp`) | 4 | 0,000417 |

Dos 811 erros de `FAST`, **808 são "devolveu `0` onde o `a_p` verdadeiro não é `0`"**. O mesmo
contador para `DETRENDED` é **0**.

## 5. A contagem que a tarefa pede — `p <= 10^6`

Saída literal da Fase 2:

```
   primos processados: 78498
   concordam (mesmo inteiro devolvido): 71908
   DIVERGEM (inteiro devolvido diferente): 6590   fracao 0.083951

   balde 1 - os dois nao-zero e diferentes ............. 1
   balde 2 - um devolve zero e o outro nao ............. 6589
   balde 3 - os dois devolvem zero por caminhos difs ... 0
```

Os três baldes são os que a nota de montagem pediu. **A resposta ao objetivo é 6.590**, dos quais
6.589 são "um devolve zero e o outro não".

Anatomia dos retornos, saída literal:

```
   caminho                      FAST    DETRENDED
   inerte(p%3==2)              39265        39265
   guarda-pequeno                  2            2
   guarda-ma-reducao               1            1
   decomp-falhou                   0            0
   ponto-falhou                    0            0
   nenhum-candidato             6589            0
   zero-como-sucesso               0            0
   ok                          32641        39230

   soma dos 5 caminhos de FALHA de OP-288 (exclui inerte e ok):
     FAST      6592
     DETRENDED 3
```

**Todas as 6.589 divergências do balde 2 têm a mesma anatomia**, e ela é única. Agregando o CSV
por par de caminhos (`awk -F, 'NR>1{print $3" | "$7}' divergencias.csv | sort | uniq -c`):

```
   6589 nenhum-candidato | ok
      1 ok | ok
```

Isto é: em 6.589 primos `FAST` cai no `return 0` final de `m2_ec_fast.cpp:126` — nenhum candidato
anulou o ponto — enquanto `DETRENDED` devolve um valor não-nulo pelo caminho normal.

### 5.1 Por que `FAST` cai no `return 0`: a regra de pulo de `m2_ec_fast.cpp:122`

`m2_ec_fast.cpp:100` monta `int c[6]={2*s+t,-(2*s+t),s+2*t,-(s+2*t),t-s,-(t-s)}`, de modo que
`c[1]` é, **por construção**, `-c[0]`. `L122` é

```
if(i>0&&(c[i]==c[0]||c[i]==-c[0]))continue;
```

Para `i==1` a condição `c[i]==-c[0]` é verdadeira sempre. **`c[1] = -(2s+t)` nunca é testado.** O
laço testa cinco dos seis candidatos; quando o `a_p` verdadeiro é o sexto, o laço termina sem
achar e `L126` devolve `0`.

Medido, não deduzido. Na subfaixa do oráculo (`p <= 10^5`), dos 811 primos em que `FAST` discorda
do oráculo, **809 têm `a_p` verdadeiro igual a `c[1]`**. O instrumento imprime os que sobram, e
são exatamente dois (§6.2). A primeira linha do CSV mostra o caso mínimo:

```
p,ap_fast,why_fast,s_fast,t_fast,ap_det,why_det,s_det,t_det,balde,n_anula_fast,nr_det
67,0,nenhum-candidato,2,7,-11,ok,2,7,2,1,1
```

`p=67`, `(s,t)=(2,7)` nos dois motores, `c[0]=2*2+7=11`, `c[1]=-11`. `DETRENDED` devolve `-11` e
o oráculo confirma. `FAST` devolve `0`.

`DETRENDED` não tem esse defeito porque `m2_ec_detrended.cpp:84` deduplica por **valor**
(`if(u[j]==c[i])`), e `-c[0]` não é igual a `c[0]`, então sobrevive à filtragem.

## 6. Quanto isso move `mu` (segundo número do objetivo)

`mu` aqui é a média de `a_p/sqrt(p)` sobre **todos** os 78.498 primos da faixa — o mesmo
denominador que `m2_ec_fast.cpp:218` (`S2/total_primes`) e `m2_ec_detrended.cpp:131`
(`sum_apsp / primes.size()`) usam, isto é, primos inertes incluídos. Saída literal:

```
   S2_fast      = 10089.403875      mu_fast      = 0.12853071
   S2_detrended = 195.187136      mu_detrended = 0.00248652
   diferenca absoluta   mu_det - mu_fast = -0.12604419
   drift total mu*pi(X):  fast 10089.4039   detrended 195.1871   dif -9894.2167
   ruido esperado sqrt(pi(X)) = 280.1749
   |dif de drift| / sqrt(pi(X)) = 35.314424
```

Cada número nomeia o que é: `S2_*` é **soma** de `a_p/sqrt(p)` (absoluto); `mu_*` é essa soma
**dividida** por 78.498 (razão); `mu*pi(X)` é o **produto** de volta, e é recomputável dos dois
anteriores com os mesmos algarismos. `35,31` é a razão entre o módulo da diferença de drift e
`sqrt(pi(X))`, ambos absolutos — não é porcentagem.

### 6.1 Contra o ground truth, na mesma faixa

A Fase 3 mede a diferença entre os dois motores, e não diz qual está certo. A Fase 4 chama o
oráculo em todo primo onde algum dos dois **pode** errar — os dois discordam, ou mais de um
candidato anulou o ponto — e toma o valor dos motores nos demais. A premissa é que, quando os
dois concordam **e** exatamente um candidato anula, esse candidato é o `a_p` verdadeiro: o
verdadeiro está na lista dos seis e anula, e é o único que anula. A Fase 1 testa essa premissa
com o oráculo integral em `p <= 10^5` — os 4 erros de `DETRENDED` ali têm todos `nr=2`, e nenhum
tem `nr=1`.

Saída literal:

```
   primos em que o oraculo foi chamado: 6595 de 78498
   nesses, DETRENDED errou 4   FAST errou 6592
   S2_oraculo   = 189.446416      mu_oraculo   = 0.00241339
   mu_fast      - mu_oraculo = +0.12611732   (relativo +52.257296)
   mu_detrended - mu_oraculo = +0.00007313   (relativo +0.030303)
   drift total mu*pi(X) oraculo = 189.4464
   erro de drift de FAST      / sqrt(pi(X)) = 35.334914
   erro de drift de DETRENDED / sqrt(pi(X)) = 0.020490
```

| grandeza | `FAST` | `DETRENDED` | oráculo |
|---|---:|---:|---:|
| `mu` (razão) | 0,12853071 | 0,00248652 | 0,00241339 |
| `mu - mu_oraculo` (razão) | +0,12611732 | +0,00007313 | 0 |
| `mu*pi(X)` (absoluto) | 10089,4039 | 195,1871 | 189,4464 |
| erro de drift / `sqrt(pi(X))` (razão) | 35,334914 | 0,020490 | 0 |

O `mu` de `FAST` fica **52,26 vezes acima** do verdadeiro em termos relativos, isto é, vale 53,26
vezes o verdadeiro. O de `DETRENDED` erra por 0,0303 do verdadeiro. Em unidades do ruído que os
próprios fontes usam como referência (`sqrt(pi(X))`, `m2_ec_fast.cpp:221`), o erro de drift de
`FAST` é 35,33 e o de `DETRENDED` é 0,020.

**Nada disso é acusado na saída de nenhum dos dois programas originais**: os dois imprimem `mu` e
nenhum imprime contador de falha. É a ausência que `OP-288` registrou, medida agora do outro lado.

### 6.2 Anomalias — reportadas antes de interpretadas (papel §7)

**(a) A previsão da montagem sobre o sítio mais provável de divergência falhou.** A nota de
montagem §3 declara que *"a assimetria dos candidatos é a mais provável, e ela é exatamente
`OP-288`"* — a exclusão de `c[i]==0` em `m2_ec_detrended.cpp:84` contra a não-exclusão em
`m2_ec_fast.cpp:121-124`.

- **Esperado:** primos em que `FAST` devolve um candidato de valor `0` como resposta enquanto
  `DETRENDED` cai no `return 0` da `L88` — mesmo inteiro, significado oposto.
- **Observado:** o contador `zero-como-sucesso` é **0 nos dois motores**, e o balde 3 é **0**.
  Nenhum primo `p <= 10^6` produziu um candidato de valor `0`.
- **Por que não é estranho, depois de medido:** `c[i]==0` exige `2s+t=0`, `s+2t=0` ou `t=s`. As
  duas primeiras não têm solução com `s,t >= 1`; a terceira dá `p = 3s^2`, que só é primo em
  `p=3`, e `p=3` já sai pelas guardas. Isto é leitura minha sobre a álgebra, não saída de
  programa; **o que o programa mede é o contador zerado**.
- **Consequência:** o filtro `c[i]!=0` de `m2_ec_detrended.cpp:84` é inerte nesta faixa, e a
  divergência real vem de outro lugar — a regra de pulo de `L122` (§5.1), que a montagem não
  previu.

**(b) Os dois motores erram juntos em 3 primos, e o mecanismo é outro.** O instrumento imprime
todo primo em que `DETRENDED` discorda do oráculo:

```
   [!] DETRENDED != oraculo em p=181   : ap_det=26   ap_ref=-26  ap_fast=26   (s,t)=(4,11)  nr=2 Px=2
   [!] DETRENDED != oraculo em p=11833 : ap_det=122  ap_ref=-122 ap_fast=122  (s,t)=(9,104) nr=2 Px=1
   [!] DETRENDED != oraculo em p=12721 : ap_det=-178 ap_ref=209  ap_fast=209  (s,t)=(49,80) nr=2 Px=1
   [!] DETRENDED != oraculo em p=28807 : ap_det=260  ap_ref=-260 ap_fast=260  (s,t)=(67,126) nr=2 Px=1
```

e todo erro de `FAST` que o pulo de `c[1]` **não** explica:

```
   [!] FAST != oraculo em p=181   : ap_fast=26  ap_ref=-26  c[]={19,-19,26,-26,7,-7}     (s,t)=(4,11)  n_anula=2 idx_dev=2
   [!] FAST != oraculo em p=11833 : ap_fast=122 ap_ref=-122 c[]={217,-217,122,-122,-95,95} (s,t)=(104,9) n_anula=2 idx_dev=2
```

- **Esperado:** que o teste `smul(p+1-c[i], P, p).inf` identificasse um único candidato.
- **Observado:** em 6 primos `p <= 10^6` **mais de um** candidato anula o ponto (`n_anula=2` em
  `FAST`, `nr=2` em `DETRENDED` — os dois contam 6). Nos 4 acima, o candidato escolhido é o
  errado, quase sempre pelo sinal.
- **Por que é estranho:** os dois programas decidem `a_p` com **um único ponto** `P`. Anular `P`
  significa `ord(P) | N`, não `#E = N`. Quando `ord(P)` é pequeno, mais de um `N` passa, e a
  escolha vira ordem de iteração — `FAST` devolve o primeiro que anula (`L124`), `DETRENDED`
  devolve `res[0]` (`L88`).
- **Teste que distingue bug de fenômeno:** já embutido — o oráculo por contagem de pontos, que
  não usa ponto nenhum. Ele mostra que é bug, e localiza os 4 primos onde ele se realiza em
  `p <= 10^6`.
- **Escopo:** isto é defeito dos dois artefatos, não desta tarefa. Registrado como proposta de
  oportunidade em `outbox/propostas.md`, não corrigido aqui.

**(c) `(s,t)` difere entre os dois motores em 5.677 primos**, e isso **não** produz divergência
por si. `cornacchia` devolve um representante e `eisenstein` devolve outro, mas o conjunto dos
seis candidatos é o mesmo — a divergência sobrevive à troca de representante. Registro porque a
nota de montagem §3 apontava `cornacchia` como possível origem: medido, ele não é.

**(d) `decomp-falhou` e `ponto-falhou` são zero nos dois motores em toda a faixa.** Dois dos cinco
caminhos de falha que `OP-288` enumera não se realizam em `p <= 10^6`. O teto de busca de ponto
(`x<200` em `FAST` contra `x<min(p,1000)` em `DETRENDED`), que a nota de montagem lista como
assimetria, **não produziu nenhuma divergência nesta faixa**. Nada diz o que acontece acima dela.

## 7. Critério de morte — nenhuma cláusula disparou

| cláusula | o que ela exige | medido | dispara? |
|---|---|---:|---|
| 1 — contagem de divergências zero em toda a faixa | `0` | **6.590** | **não** |
| 2 — algum dos dois não portável sem alterar a semântica dos 5 caminhos de `OP-288` | porte impossível | os dois portados, `why` é só saída, `n_anula` em laço separado (§2) | **não** |

A tarefa não morre. O resultado é a contagem, a anatomia e o deslocamento de `mu` acima.

## 8. Fronteira — o que esta entrega **não** faz

A nota de montagem §2 e §7 impôs uma cerca, e ela foi respeitada integralmente:

- **não arbitro `C-013`** (`theta_EC = 0.894`, estado de aviso, não retratado). Nada aqui o
  confirma e nada o retrata;
- **não comparo `0.894` com `0.96`**, nem trato os dois como a mesma medida em escalas
  diferentes. Era exatamente essa comparação que a tarefa existia para instrumentar, e fazê-la
  seria supor o que se quer medir;
- **não reexecuto** os dois `main()` nas escalas originais (`10^9` e `10^7`). Portei só as duas
  rotinas de `a_p`, como o objetivo manda;
- **não conserto** `OP-288` nem `OP-152`. Instrumentei para contar, não para corrigir. Os dois
  fontes em `legacy/` estão **inalterados** — o programa desta tarefa é um terceiro arquivo, na
  `outbox`;
- **não escrevi em `obsidian/`** nem fora da `outbox/`;
- **não promovo claim.** Quem julga mérito é o `revisor-critico`; quem integra é o
  `revisor-integrador`.

**Sobre `RES-T-088`, que a montagem §5 declarou não-criticado.** Minha execução **não contradiz**
a §4.1 dele. Ela mede os motores de `a_p`, e `RES-T-088` §4.1 mede a rotina de detrend — objetos
disjuntos. Não toquei em detrend nenhum.

**Sobre `RC-T-061`.** Ele barra a leitura "nenhum dos três `.cpp` implementa `4p = L^2 + 27M^2`",
medindo que os três resolvem `4p = a^2 + 3b^2` e que `(L,M)` sai por mudança de coordenada. Herdo
a barreira e não a contradigo: o que meço é que os dois **testam** os candidatos com um único
ponto, não que lhes falte a decomposição.

## 9. Limitações

1. **Uma faixa só.** `p <= 10^6`. Os dois `main()` originais rodam a `10^9` e `10^7`. A fração
   0,083951 e o fator 53,26 em `mu` são desta faixa e **não** foram medidos em nenhuma outra. A
   fração de divergência depende de como o `a_p` verdadeiro se distribui entre os seis candidatos,
   e nada aqui mede essa distribuição fora de `10^6`.
2. **O oráculo integral vai só até `p <= 10^5`** (9.589 primos). Na faixa inteira ele é chamado em
   6.595 primos, sob a premissa de §6.1 — testada em `p <= 10^5`, não provada em `10^6`.
3. **`a_p` para `p` em `{2,3,7}`** não é medido: curva singular. Os dois motores devolvem `0` por
   convenção, e os três entram no denominador de `mu` nos dois lados igualmente.
4. **Aritmética de ponto flutuante** em `S2`: soma sequencial de 78.498 termos `double`, sem
   compensação. Não medi o erro de arredondamento acumulado. Ele é comum aos três acumuladores
   (`S_f`, `S_d`, `S_r`) e não explica um fator 53.
5. **Nada foi medido sobre `theta`.** O objetivo pediu `mu`; `theta` sai de um ajuste sobre
   janelas que esta tarefa não roda.
6. **Não medi tempo comparativo entre os dois motores.** Corretude era a pergunta; o benchmark de
   velocidade não foi pedido e não foi feito.

## 10. Fontes de cada número

| número | de onde vem |
|---|---|
| 78.498 / 1.229 / 9.592 | Fase 0 de `divergencia_ap.cpp`, conferidos contra tabela |
| 6.590, baldes 1/2/3 | Fase 2, `saida_divergencia.txt`; linha a linha em `divergencias.csv` |
| tabela de caminhos | Fase 2, contadores `whyF[]`/`whyD[]` |
| 811 / 4 / 808 / 809 | Fase 1, oráculo integral em `p <= 10^5` |
| `mu_fast`, `mu_detrended`, `S2_*` | Fase 3 |
| `mu_oraculo`, 6.592 / 4, 52,257296, 35,334914 | Fase 4 |
| `6589 nenhum-candidato \| ok` | `awk -F, 'NR>1{print $3" \| "$7}' divergencias.csv \| sort \| uniq -c` |
| sha256 dos fontes do bundle | `sha256sum` sobre `bundle/arquivos/`, conferidos contra `prova-contexto.md` |

## research/tarefas/T-092/outbox/resultado.md

---
id: RES-T-092
tipo_documento: investigacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
ator: agente-3
alvo_entidade: T-092
criado_em: 2026-08-26
atualizado_em: 2026-10-02
---

# RES-T-092 — a fração de divergência entre os dois motores de `a_p` é 0,084428 em `p <= 10^7` contra 0,083951 em `p <= 10^6`: diferença 0,000477, dentro de uma tolerância larga demais para separar invariância de escala de deriva lenta

## 0. Estado de execução e rigor

- **Terceira volta, 2026-10-02 (`agente-4`):** nenhum número medido mudou e nada foi reexecutado; os doze `sha256` de §11 e §13.7 foram reconferidos contra a outbox viva, e a causa da volta, o que mudou desde 2026-09-10 e uma errata de contagem sobre §11 estão em §14.
- **Segunda volta, 2026-09-10 (`agente-2`):** os quatro consertos de `RC-T-092` e as três
  mudanças de mundo da nota de montagem nº 4 estão aplicados em prosa e registrados, um a um,
  em §13. **Nenhum número medido mudou**, nada foi reexecutado, e os dez `sha256` de §11
  conferem ao fim da rodada (§13.7). O «passou» abaixo continua valendo; §6.1 diz agora
  quanta informação ele carrega.
- **Estado:** `passou` — a execução satisfez o critério pré-registrado. Isto **não** é
  hipótese provada nem claim confirmado, e **não** promove `0,083951` nem `0,084428` a
  constante. Ver §8 e §9.
- **Rigor alcançado:** R2, e a razão de não ser R3 está em §7.3: a Fase 4 (μ contra o
  oráculo) **não foi medida** em `10^7`, por decisão declarada em §3, e sem ela o número
  desta rodada não tem ground truth próprio na escala nova — herda o da Fase 1, que continua
  em `p <= 10^5`.
- **A cláusula de morte NÃO disparou.** `|0,084428 − 0,083951| = 0,000477`, contra a
  tolerância pré-registrada de `0,01`. Ver §5.
- **Nada aqui arbitra `C-013`, `OP-310`, `OP-288`, `OP-152` nem `OP-329`**, e nada aqui
  aplica os consertos menores de `RC-T-091` em `RES-T-091`. A cerca da nota de montagem §9
  está inteira. Ver §9.
- **A rodada terminou sem transicionar a tarefa**, por um limite do fluxo e não da medição.
  Ver §10 — é a única parte desta entrega que não é ciência, e ela precisa de decisão de
  outro ator.

## 1. Hipótese pré-registrada (papel §2)

Escrita a partir do objetivo e do critério de morte que vieram na `tarefa.md`, antes de
compilar qualquer coisa. Não é hipótese minha: é a que a proposta de `T-091` registrou e que
`agente-2` confirmou. Eu a transcrevo na forma que o papel §2 exige.

- **Hipótese:** se a fração de primos em que `compute_ap_fast` (`m2_ec_fast.cpp:96-127`) e
  `compute_ap` (`m2_ec_detrended.cpp:79-89`) devolvem inteiros diferentes é uma propriedade
  **estrutural** do par de implementações, e não da faixa em que se mediu, então medi-la em
  `p <= 10^7` dá um número próximo do medido em `p <= 10^6`, porque o mecanismo da
  divergência — o pulo de `c[0]`/`c[1]` em `m2_ec_fast.cpp:122`, que faz `FAST` cair em
  `nenhum-candidato` — depende da decomposição de Eisenstein de cada primo e não da posição
  do primo na reta.
- **Predição:** ao executar o instrumento de `T-091` com `MAXP = 10^7`, a Fase 2 imprime uma
  fração `DIVERGEM / primos processados` dentro de `0,083951 ± 0,01`.
- **Critério de sucesso:** apoiada se `|f(10^7) − 0,083951| <= 0,01`.
- **Critério de morte (pré-registrado na `tarefa.md`, não escrito por mim):** abandonada se
  `|f(10^7) − 0,083951| > 0,01`; nesse caso o resultado é que a fração **não é transportável
  entre escalas** e o número de `T-091` descreve só a faixa dele.
- **Rigor pretendido:** R2.

> **Nota de 2026-09-10 (§13.2).** Esta seção é pré-registro e **não foi reescrita** (papel
> §9.1). `RC-T-092` Achado 2 pede trocar o enquadre «propriedade **estrutural** do par, e não
> da faixa»; a troca foi feita onde a entrega *conclui* — título e §6.1 —, não aqui, onde ela
> *previu*. A hipótese fica como foi registrada; o que o teste pode dizer sobre ela está em
> §6.1.

## 2. Aceite do bundle (papel §1)

Confirmei antes de tocar em dado, e cada linha nomeia o comando:

| conferência | comando | resultado |
|---|---|---|
| digest do contexto | `sha256sum bundle/contexto.md` | `58af892275788cf5f291bf327ba6b401174a48344f582d2fb2944afa3cc296d5`, **igual** ao `contexto_sha256` de `prova-contexto.md` |
| fontes congeladas | `find bundle/arquivos -type f \| while read f; do sha256sum "$f"; done` | 46 arquivos, **todos** batendo com a tabela «Fontes incorporadas» de `prova-contexto.md` |
| objetivo único | leitura de `bundle/tarefa.md` | uma grandeza só: a fração da Fase 2 |
| critério de morte | leitura de `bundle/tarefa.md` frontmatter | presente e quantitativo |
| outbox declarada | leitura de `bundle/outbox/MANIFESTO.md` | `resultado.md` obrigatória, `codigo/*` e `tabelas/*` opcionais |
| conflito bloqueante | tabela «Referências não resolvidas» de `prova-contexto.md` | vazia |

Aceitei. Não li nada fora do bundle depois deste ponto — o que rodou depois foi compilador,
os binários e scripts descritos em §4, e as ferramentas de fluxo de §10.

## 3. A decisão que a nota de montagem §4 exigiu, e a medição que a fundamenta

A montagem deixou duas rotas e obrigou a declarar qual foi tomada e por quê. **Tomei a rota
2: rodar sem o oráculo dentro da Fase 2.** Não a tomei por leitura — tomei depois de medir o
que ela custa, porque a nota §3 estimava «horas, não minutos» a partir da complexidade lida,
e estimativa não é medição.

**O que medi, e com que comando:**

| # | comando (do diretório de trabalho de cada run) | o que é | tempo total impresso pelo próprio binário |
|---|---|---|---|
| A | `./divap.exe 1000000 100000` | instrumento **congelado**, sem alteração nenhuma | **538,7 s** |
| B | `./divap_escala.exe 1000000 100000 0` | o meu, oráculo da Fase 2 desligado | **24,0 s** |
| C | `./divap_escala.exe 1000000 2 0` | o meu, sem oráculo na Fase 2 **e** sem Fase 1 | **11,5 s** |
| D | `./divap_escala.exe 10000000 100000 0` | o meu, `p <= 10^7`, oráculo da Fase 2 desligado | **213,9 s** |

Contas sobre esses quatro tempos, recomputáveis com os mesmos algarismos:

- o oráculo **dentro da Fase 2** custa `538,7 − 24,0 = 514,7 s` em `p <= 10^6`, isto é
  **0,955 do tempo total** (`514,7 / 538,7`) do instrumento congelado;
- a Fase 1, com `REF_MAX = 100000`, custa `24,0 − 11,5 = 12,5 s`, e esse custo é **fixo em
  `REF_MAX`**, não em `MAXP`: o `break` de `divergencia_ap.cpp:300` a corta na mesma
  subfaixa, rode-se `10^6` ou `10^7`;
- o resto — crivo mais os dois motores sobre a faixa inteira — vai de `11,5 s` em `10^6`
  para `213,9 − 12,5 = 201,4 s` em `10^7`: razão `17,5` (`201,4 / 11,5`) para
  `8,466` vezes mais primos (`664579 / 78498`), ou seja **`2,07` por primo**.

**Por que isso decide a rota.** O oráculo `ref_ap` (`divergencia_ap.cpp:248-258`) é `O(p)` em
tempo e em memória, e na Fase 2 nada o limita (`:372`). Ele foi chamado `6595` vezes em
`10^6`; em `10^7` seriam da ordem de `5,6 x 10^4` chamadas, cada uma sobre um `p` dez vezes
maior, com o `qrbuf` saindo de ~0,5 MB para ~10 MB e, portanto, saindo do cache. Medido o
termo em `514,7 s` e sabendo que ele cresce ao menos como `X^2 / ln X`, a rota 1 custaria
**dezenas de horas** nesta máquina. A rota 2 custou **213,9 s**.

> **Errata de 2026-09-10 (§13.6).** Os quatro tempos desta seção foram tomados numa sessão
> que `OP-436` depois mostrou ser lenta: o mesmo binário congelado, com o mesmo comando, levou
> `55,1 / 53,6 / 57,3 s` em três rodadas de 2026-09-01, contra os `538,7 s` da linha A — razão
> `9,7` sobre a média. A fração `0,955` é interna a uma sessão e só vale se a carga da máquina
> foi a mesma nas execuções A e B, o que esta rodada não registrou. «Dezenas de horas» herda a
> lentidão da sessão e **não se sustenta como escrito**: o custo absoluto da rota 1 fica
> indeterminado dentro de um fator da ordem de `10`. A escolha da rota 2 não depende disso —
> ela é legítima por §5.3, que mostra que a grandeza do critério não usa o oráculo.

A nota de montagem §3 estava certa na direção e conservadora na magnitude: ela projetava
`~100x` sobre `50,8 s`; a medição dá `~0,955` do custo concentrado no termo que ela apontou.

**O que a rota 2 custa, declarado sem eufemismo** — e isto é exatamente o que a nota §4 disse
que não é legítimo esconder:

> Em `p <= 10^7` **não foram medidos**: `mu_oraculo`, o erro de drift de cada motor contra
> ground truth, a contagem de erros de cada motor contra o oráculo, e portanto a Fase 4
> inteira. **Nenhuma coluna da Fase 4 de `RES-T-091` pode ser transportada para `10^7` com
> base nesta entrega.**

O instrumento imprime isso ele mesmo, e não um número no lugar. `tabelas/saida_10e7.txt`
traz o bloco:

```
-- Fase 4: NAO MEDIDA nesta rodada --
   o oraculo da Fase 2 foi desligado (ORA_MAX = 0 < MAXP = 10000000).
   mu_oraculo, o erro de drift contra ground truth e a contagem de erros
   de cada motor contra o oraculo NAO foram medidos em p <= 10000000.
   Nenhuma coluna da Fase 4 desta rodada e comparavel com a de 10^6.
```

Escolhi imprimir isso, e **não** acumular `S_r` com `ar = ad`, porque acumular produziria um
`mu_oraculo` derivado de «o `DETRENDED` é a verdade», que é justamente a suposição que o
oráculo existe para não fazer.

## 4. O instrumento, e por que ele ainda é o de `T-091`

`outbox/codigo/divergencia_ap_escala.cpp`
(sha256 `c1301f7d53310f3bbac215da6368ce8c2a4f970d71b85308462a8578a1129996`) deriva de
`divergencia_ap.cpp` (sha256 `1536011459ea0ad7b06741eb791d3cdda1214145b6e0b1ecbadf6abbfd0e8eaf`,
o congelado, conferido com `sha256sum` sobre a cópia que compilei).

Não editei o arquivo à mão. `outbox/codigo/patch_divergencia_ap.js` é o gerador: ele aplica
**nove** substituições de texto **exatas**, cada uma abortando se a âncora não aparecer
exatamente uma vez (`if (n !== 1) throw`). Rodar
`node patch_divergencia_ap.js` sobre o fonte congelado regenera o meu byte a byte.
`diff -u divergencia_ap.cpp divergencia_ap_escala.cpp | wc -l` dá **85** linhas.

As três alterações, e o que elas **não** tocam:

1. **`ORA_MAX`**, terceiro argumento, teto de `p` para a chamada do oráculo *dentro da Fase
   2*. **Ausente ⟹ `ORA_MAX = MAXP` ⟹ comportamento idêntico ao congelado.**
2. quando `ORA_MAX < MAXP`, `S_r` **não** é acumulado e a Fase 4 imprime o bloco de §3.
3. a Fase 0 ganha a quarta linha de ground truth, `pi(10^7) = 664579` — exigência da nota de
   montagem §4, porque código novo meu tem de conferir tabela conhecida no **output**.

`F_compute_ap`, `D_compute_ap` e `ref_ap` ficam **byte a byte** como no congelado. Nenhum
`if` dos motores foi tocado, nenhuma ordem trocada. `OP-288`, `OP-152` e `OP-329` seguem
abertas e não consertadas, como a nota §7 manda. *(Estado em 2026-08-26. Em 2026-09-10:
`OP-288` e `OP-329` estão `aceita` e não consertadas; `OP-152` está `encerrada`, com conserto
aplicado em `m2_ec_psiE.cpp`, que não é nenhum dos dois fontes desta tarefa — ver §13.5.)*

Compilação: `g++ -O2 -std=c++17` (a mesma linha do cabeçalho do fonte de `T-091`), g++
(MinGW-W64 x86_64-ucrt-posix-seh) **15.2.0**, Windows 11, 12 CPUs lógicas, 23,7 GiB de RAM.
Com `-Wall` saem apenas avisos `-Wmisleading-indentation` sobre as linhas verbatim dos
motores; nenhum é meu e nenhum é erro.

## 5. Os dois controles que sustentam a comparação, antes do número

Corretude antes de tempo (papel §5). Nenhum dos números de §6 vale sem estes três.

### 5.1 O instrumento congelado reproduz `T-091` nesta máquina — byte a byte

```
diff <(grep -v '^tempo total' run6/saida_10e6.txt) \
     <(grep -v '^tempo total' bundle/arquivos/.../saida_divergencia.txt)
```
**Vazio.** Toda linha de `tabelas/saida_10e6_controle_congelado.txt` é idêntica à saída
congelada de `T-091`, exceto a linha de tempo. E mais:

```
sha256sum run6/divergencias.csv
→ d28c145fee3aa158c90f5e0409eeb5825f456578312798d81d55f1f794d88762
```

que é **exatamente** o sha256 que a montagem pinou na tabela de Exclusões para a
`divergencias.csv` de `T-091`. As 6.590 linhas por primo, e não só os agregados, são as
mesmas. A base de comparação está verificada e não assumida.

Os dois valores comparados aqui são `CRLF` — o meu arquivo recém-produzido na árvore de
trabalho contra o pino de `T-091`, que também foi tomado em `CRLF`. A comparação é legítima
por isso, e §11 explica por que ela **não** se reproduz a partir de um checkout.

### 5.2 O gate `ORA_MAX` não altera nada quando ausente

`./divap.exe 300000 100000` contra `./divap_escala.exe 300000 100000`
(`tabelas/saida_3e5_congelado.txt` e `tabelas/saida_3e5_escala.txt`). O `diff` traz **só**
as duas linhas que o meu declara a mais — `oraculo na Fase 2: LIGADO na faixa inteira` e
`pi(10^7) n/a (fora da faixa rodada)` — mais a linha de tempo. Os dois `divergencias.csv`
têm o mesmo sha256 `f6a81d4fd91128c203263293bdabad0a4ae8773d13e5a14434fa066f51ee2e19`.

### 5.3 A grandeza do critério de morte não depende do oráculo

Três execuções em `p <= 10^6`, com o oráculo em três configurações diferentes, imprimem a
**mesma** linha:

```
DIVERGEM (inteiro devolvido diferente): 6590   fracao 0.083951
```

- A: congelado, oráculo ligado na faixa inteira (`saida_10e6_controle_congelado.txt`);
- B: `ORA_MAX = 0` (`saida_10e6_sem_oraculo.txt`);
- C: `ORA_MAX = 0` e `REF_MAX = 2` (`saida_10e6_sem_oraculo_sem_fase1.txt`).

Isto é o controle que autoriza a rota 2: desligar o oráculo remove custo, não remove a
medida. A Fase 2 chama `F_compute_ap` e `D_compute_ap` e mais nada.

### 5.4 Ground truth em `10^7` (papel §3)

`tabelas/saida_10e7.txt`, Fase 0, no próprio output do programa:

```
   pi(10^4)    obtido 1229       tabelado 1229       OK
   pi(10^5)    obtido 9592       tabelado 9592       OK
   pi(10^6)    obtido 78498      tabelado 78498      OK
   pi(10^7)    obtido 664579     tabelado 664579     OK
```

O programa aborta com `return 1` se qualquer uma falhar (`divergencia_ap_escala.cpp`, bloco
`gt_fail`). As quatro passaram.

## 6. O resultado

**Fonte de todos os inteiros desta seção:** `outbox/tabelas/saida_10e7.txt`, produzido por
`./divap_escala.exe 10000000 100000 0`; e `outbox/tabelas/saida_10e6_controle_congelado.txt`,
produzido por `./divap.exe 1000000 100000`. As frações são recomputáveis dos inteiros com os
mesmos algarismos.

### 6.1 A grandeza do critério de morte

| grandeza | `p <= 10^6` (T-091, reproduzido) | `p <= 10^7` (esta rodada) |
|---|---|---|
| primos processados (denominador) | `78498` | `664579` |
| DIVERGEM (numerador) | `6590` | `56109` |
| **fração `DIVERGEM / processados`** | **`0,083951`** | **`0,084428`** |

- diferença **absoluta** das duas frações: `0,084428 − 0,083951 = +0,000477`;
- tolerância pré-registrada: `0,01`;
- a diferença é **`0,0477` da tolerância**, isto é, cabe **20,96 vezes** dentro dela
  (`0,01 / 0,000477`).

**A cláusula de morte não disparou. A predição de §1 se cumpriu.**

⚠️ `0,000477` é uma **diferença de duas frações adimensionais**, não uma porcentagem e não
um número de primos. Em contagem, o que ela significa é: se a fração de `10^6` valesse
exatamente em `10^7`, esperar-se-iam `0,083951 × 664579 = 55792` primos divergentes, e
observaram-se `56109` — `317` primos a mais, `0,00568` do valor esperado.

**Quanta informação o «passou» carrega** *(acrescentado em 2026-09-10, `RC-T-092` Achado 2)*.
A tolerância de `0,01` foi pré-registrada sem escala de ruído, e convertida para uma ela é
larga. Duas leituras do desvio binomial, ambas de `outbox/codigo/errata_2026-09-10.js` (bloco
A de `outbox/tabelas/errata_2026-09-10.txt`):

| leitura | σ | tolerância | diferença observada |
|---|---:|---:|---:|
| (i) `σ` de `f(10^7)`, com `0,083951` tratado como constante — a do parecer | `0,000340` | `29,4 σ` | `1,40 σ` |
| (ii) `σ` da **diferença**, com `10^6` contido em `10^7`: `sqrt(f(1−f)(1/n₆ − 1/n₇))` | `0,000929` | `10,8 σ` | `0,51 σ` |

A leitura (ii) é a que responde «a fração é estável entre escalas?», porque `0,083951` é ela
mesma uma medida, e um prefixo da de `10^7`. Nas duas, uma deriva de `10 σ` por década passaria
pelo critério. E todas as perturbações já medidas nesta grandeza, na mesma unidade:

| perturbação | afastamento | fonte |
|---|---:|---|
| escala `10^6 → 10^7` (o que esta tarefa testou) | `0,000477` | §6.1 |
| posição na faixa, maior banda disjunta | `0,001730` | §6.2, bandas disjuntas |
| escolha de representante a escala fixa, **na componente `nenhum-candidato`** | `0,001414` | `RC-T-091` Achado 2 (`6589 → 6478` em `78498`) |
| **tolerância pré-registrada** | **`0,010000`** | `tarefa.md` |

⚠️ A terceira linha **não** é a grandeza do critério: `RC-T-091` mediu `nenhum-candidato`, e
registra `1809` primos em que o `a_p` de `FAST` muda com o representante, o que pode mover o
balde 1. `DIVERGEM / processados` com o representante de `eisenstein` **não foi medido**.

**O enquadre, portanto:** a fração não se moveu mais que a tolerância entre as duas escalas; a
tolerância é mais larga que qualquer perturbação já medida nesta grandeza — inclusive a de
representante, que não é de escala —, então este teste **não distingue invariância de escala de
deriva lenta, nem de dominância por escolha de implementação**. A cláusula de morte não
disparou, e isso é tudo o que ela pode dizer.

### 6.2 A fração ao longo da faixa, e não só nas duas pontas

Duas medições em duas escalas não distinguem «estável» de «passou por aqui». Recortei a
mesma grandeza em nove cortes, com `outbox/codigo/fracao_por_escala.js`, que lê a
`divergencias.csv` produzida pelo run de `10^7` e a cruza com um crivo próprio — cujo output
confere `pi(10^4)`, `pi(10^5)`, `pi(10^6)` e `pi(10^7)` contra tabela antes de imprimir
qualquer fração. Saída integral em `outbox/tabelas/fracao_por_escala_10e7.txt`:

```
   corte         pi(corte)  DIVERGEM    fracao    dif p/ 0,083951
   100000             9592       809  0.084341   +       0.000390
   200000            17984      1499  0.083352         -0.000599
   500000            41538      3456  0.083201         -0.000750
   1000000           78498      6590  0.083951   +       0.000000
   2000000          148933     12568  0.084387   +       0.000436
   3000000          216816     18338  0.084579   +       0.000627
   5000000          348513     29460  0.084531   +       0.000579
   7000000          476648     40251  0.084446   +       0.000495
   10000000         664579     56109  0.084428   +       0.000477
```

Duas leituras, e a primeira é um controle e não um resultado:

1. **na linha `1000000` a tabela devolve `6590` e `0.083951`, exatamente os números de
   `T-091`.** O run de `10^7` contém o de `10^6` como sub-resultado exato. Isso é uma
   verificação cruzada independente do §5.1: lá comparei saídas de dois processos, aqui o
   recorte interno de um processo só reproduz o outro.
2. *(corrigido em 2026-09-10, `RC-T-092` Achado 3)* os nove cortes são **cumulativos** — cada
   um contém todos os anteriores, e por isso a linha `1000000` devolve os números de `T-091`.
   Nos cortes, a fração fica na banda `[0,083201 ; 0,084579]` e o afastamento máximo é
   `0,000750`. Mas média cumulativa é dominada pelo prefixo e **não pode** mostrar salto local,
   por construção. Diferenciando a mesma tabela em bandas **disjuntas** (bloco B de
   `outbox/tabelas/errata_2026-09-10.txt`):

| banda | primos | DIVERGEM | fração | afastamento de `0,083951` | `z` binomial |
|---|---:|---:|---:|---:|---:|
| `(0, 10^5]` | 9592 | 809 | 0,084341 | +0,000390 | +0,14 |
| `(10^5, 2·10^5]` | 8392 | 690 | **0,082221** | **−0,001730** | −0,57 |
| `(2·10^5, 5·10^5]` | 23554 | 1957 | 0,083086 | −0,000866 | −0,48 |
| `(5·10^5, 10^6]` | 36960 | 3134 | 0,084794 | +0,000843 | +0,58 |
| `(10^6, 2·10^6]` | 70435 | 5978 | 0,084873 | +0,000921 | +0,88 |
| `(2·10^6, 3·10^6]` | 67883 | 5770 | 0,084999 | +0,001048 | +0,98 |
| `(3·10^6, 5·10^6]` | 131697 | 11122 | 0,084451 | +0,000500 | +0,65 |
| `(5·10^6, 7·10^6]` | 128135 | 10791 | 0,084216 | +0,000265 | +0,34 |
| `(7·10^6, 10^7]` | 187931 | 15858 | 0,084382 | +0,000431 | +0,67 |

O afastamento máximo real é **`0,001730`**, na banda `(10^5, 2·10^5]`: `2,3` vezes o dos cortes
cumulativos, e **`5,8` vezes dentro da tolerância** — não «uma ordem de grandeza abaixo».
Nenhuma banda sai da tolerância. A coluna `z` (afastamento sobre `sqrt(f(1−f)/n_banda)`)
acrescenta o que o parecer não pediu: as nove bandas ficam a menos de `1 σ`, e a soma de `z²`
nas nove é `3,66`. Na escala do ruído binomial, a variação local não se distingue de ruído.
Isto é régua, não modelo do mecanismo: o programa é determinístico, e `0,083951` sai das quatro
primeiras bandas, logo as nove não são independentes dele.

### 6.3 A anatomia é a mesma, e isso é complementar à fração, medida em dois pontos contra os nove dela

| grandeza | `10^6` | `10^7` | razão ou leitura |
|---|---|---|---|
| `inerte(p%3==2)`, os dois motores | `39265` | `332383` | fração dos primos: `0,500204` → `0,500141` |
| `nenhum-candidato`, FAST | `6589` | `56108` | é a divergência menos 1, nas duas escalas |
| `nenhum-candidato`, DETRENDED | `0` | `0` | zero nas duas |
| balde 1 (os dois não-zero e diferentes) | `1` | `1` | **o mesmo único primo**, `p=12721` |
| balde 2 (um zero, o outro não) | `6589` | `56108` | |
| balde 3 | `0` | `0` | |
| soma dos 5 caminhos de falha de `OP-288`, FAST | `6592` | `56111` | |
| soma dos 5 caminhos de falha de `OP-288`, DETRENDED | `3` | `3` | **constante absoluta**, não fração |
| violações de Hasse | `0` / `0` | `0` / `0` | nenhuma, nas duas |
| `>1` candidato anulando o ponto | `6` / `6` | `8` / `8` | cresce `+2`, não `x8,5` |
| `(s,t)` difere entre os motores | `5677` | `47065` | fração: `0,072320` → `0,070819` |

Duas razões derivadas por mim, dos inteiros acima:

- primos **não inertes** (`processados − inerte − guardas`): `78498 − 39265 − 3 = 39230` em
  `10^6`; `664579 − 332383 − 3 = 332193` em `10^7`;
- `nenhum-candidato` de FAST sobre os **não inertes**: `6589 / 39230 = 0,167958` →
  `56108 / 332193 = 0,168902`. Diferença `0,000944`.

Essa última é a fração que o mecanismo prevê, e é ela que fica estável: a divergência é o
`FAST` caindo em `nenhum-candidato` num primo não inerte, e essa taxa condicional muda por
`0,000944` em uma ordem de magnitude de escala.

*(Corrigido em 2026-09-10, `RC-T-092` Achado 4.)* O cabeçalho dizia «mais forte que a
fração»; a taxa condicional tem **dois** pontos e a fração bruta tem nove cortes (§6.2), então a
afirmação de força estava invertida em relação à resolução. Os dois valores recomputam (bloco D
de `outbox/tabelas/errata_2026-09-10.txt`). O que a taxa condicional tem de próprio é outra
coisa, e `RC-T-092` a nomeia na explicação rival: a fração de primos não inertes
(`0,500204 → 0,500141`) é estável por Dirichlet, a priori, e só a taxa condicional carrega
conteúdo empírico — o critério de morte usa a fração bruta, que é metade teorema. Um terceiro
ponto do numerador existe agora por outra rota (`OP-152`, `10^8`), mas sem a contagem de
não-inertes naquela escala — ver §13.5(b).

## 7. Anomalias — reportadas antes de interpretadas (papel §7)

### 7.1 `mu_detrended` **troca de sinal** entre as duas escalas

- **o que era esperado:** `mu_detrended` é a média de `a_p/sqrt(p)` do motor que erra o
  oráculo em `4` primos de `9589` na Fase 1. Se `a_p/sqrt(p)` é ruído centrado, a média sobre
  `pi(X)` termos deve encolher em módulo como `1/sqrt(pi(X))` e não tem sinal preferido;
- **o que foi observado** (Fase 3 de cada saída):

| | `10^6` | `10^7` |
|---|---|---|
| `S2_detrended` | `195.187136` | `-483.587601` |
| `mu_detrended` | `0.00248652` | `-0.00072766` |
| `ruido esperado sqrt(pi(X))` | `280.1749` | `815.2171` |

- **por que é estranho:** não é o sinal em si — `195` e `-484` são ambos **abaixo** do ruído
  esperado (`280` e `815`), então os dois são compatíveis com «soma sem drift». O que chama
  atenção é que a leitura ingênua «`mu_detrended > 0`» de `10^6` não sobrevive à escala, e
  qualquer texto que cite `mu_detrended = 0,00248652` como se fosse uma quantidade com sinal
  estará descrevendo uma flutuação;
- **o teste que distingue bug de fenômeno:** medir `S2_detrended` em 4–6 cortes intermediários
  da mesma faixa e ver se `|S2| / sqrt(pi(X))` fica limitado por ~1 (flutuação) ou cresce
  (drift). Não fiz: está fora do objetivo único desta tarefa, e propus como tarefa em
  `outbox/propostas.md`.

**Não interpreto isto e não o ligo a `C-013`, a `theta_EC`, a `0.894` nem a `0.96`.** A cerca
da nota de montagem §2 é explícita e eu a respeito.

### 7.2 `|dif de drift| / sqrt(pi(X))` **triplica**: `35,314424` → `103,064871`

Mesma Fase 3, e vem quase todo de `mu_fast`, que é estável (`0.12853071` → `0.12569862`)
enquanto `pi(X)` cresce `8,466x`: `sqrt(8,466) = 2,910`, e `103,064871 / 35,314424 = 2,918`.
**Não é anomalia** — é o comportamento esperado de um viés constante somado sobre mais
termos, e registro aqui só para que a triplicação não seja lida como achado novo por quem
comparar as duas Fases 3.

### 7.3 O oráculo não cobre a escala nova

Já declarado em §3, e repito aqui porque é limitação e não detalhe: em `10^7` **nada**
confere os dois motores contra ground truth acima de `p = 100000`. A Fase 1 continua exata,
e é ela que sustenta a frase «`FAST` erra o oráculo em `0,084576` dos primos e `DETRENDED`
em `0,000417`» — **em `p <= 10^5`, e só ali**. É o que me impede de declarar R3.

### 7.4 `>1 candidato anulando o ponto` cresce `+2`, não `x8,5`

`6 → 8` nos dois motores, enquanto tudo o mais escala. Se fosse fração fixa, seriam ~51. Não
sei se é uma família finita ou uma taxa que decai; não testei; propus como oportunidade.
*(Virou `OP-438`, `aceita` e parada em 2026-09-01: exige instrumento que imprima quais primos
são, e rodada até `10^8`.)*

### 7.5 O tempo de `T-091` não reproduz nesta máquina — fator `10,6`

`RES-T-091` e `tabelas/saida_divergencia.txt` registram `tempo total: 50.8s` para
`./divap.exe 1000000 100000`. O **mesmo fonte**, com o **mesmo comando** e a **mesma linha de
compilação**, produzindo saída **byte a byte idêntica** (§5.1), levou aqui **538,7 s**:
razão `538,7 / 50,8 = 10,6`.

Como a saída é idêntica, **não é diferença de trabalho computado**. *(Corrigido em
2026-09-10, `RC-T-092` Achado 1.)* `RES-T-091` §2 declara máquina, compilador, flags e threads
(linhas 43–57 do arquivo congelado no bundle: `13th Gen Intel Core i5-13420H, 12 processadores
lógicos`, `g++.exe (MinGW-W64 x86_64-ucrt-posix-seh, r7) 15.2.0`, `g++ -O2 -std=c++17`, `1`
thread), e o ambiente desta rodada coincide com o declarado em compilador e contagem de núcleos;
o fator `10,6` sobre saída byte a byte idêntica fica, portanto, sem causa identificada nas
variáveis que as duas entregas declaram.

**Depois desta entrega, a medição que faltava foi feita por outra rodada.** `OP-436`, aberta a
partir desta seção, foi encerrada em 2026-09-01 rodando o mesmo binário congelado com o mesmo
comando três vezes: `55,1 / 53,6 / 57,3 s`, média `55,3 s`. **Quem não reproduz é o `538,7 s`
desta rodada** (`9,7` vezes a média), não o `50,8 s` de `T-091` (a média é `1,089` vezes ele).
A causa que `OP-436` aponta como mais provável é contenção de CPU por agenda concorrente
(`OP-389`, `OP-440`); esta rodada não registrou o estado da máquina, e por isso não a confirmo
nem a excluo.

O que isso custou ao fluxo é concreto: a proposta que **criou esta tarefa** justificou-se com
«o custo é de reexecução e não de construção», frase lida contra `50,8 s`. Contra `538,7 s`, a
rota 1 da nota de montagem §4 pareceu inviável nesta rodada, e foi essa leitura que levou à
rota 2 — que continua legítima por §5.3, mas foi escolhida sobre um tempo que não reproduz
(errata de §3). Registrado como `OP-436`, com a premissa corrigida no encaminhamento.

## 8. O que este resultado **não** diz

- **não promove `0,084428` nem `0,083951` a constante.** `RC-T-091` mede que `0,083951` não é
  transportável entre **implementações de decomposição**: rodando a lógica de `FAST` com o
  representante de `eisenstein`, `nenhum-candidato` cai de `6.589` para `6.478` e `mu` de
  `0,12853071` para `0,11828358`. Esta tarefa testou a transportabilidade entre **faixas**, que
  é a outra metade. A dependência de representante continua de pé, medida por `RC-T-091` e
  **não** testada por mim;
- **não arbitra `OP-310`.** O título da tarefa diz «a escala em que `m2_ec_detrended.cpp` de
  fato rodou». O que a evidência sustenta é **`MAX_P = 10000000` é o teto compilado**
  (`m2_ec_detrended.cpp:98`, lido no fonte congelado). Se o binário legado de fato rodou em
  `10^7` ou em `664K` continua sendo o que `OP-310` mede em aberto, e eu não o decidi. A frase
  correta para citar esta entrega é **«em `p <= 10^7`, a escala que o fonte compila»**;
  *(errata de 2026-09-10, §13.5(a): `OP-310` foi encerrada em 2026-08-31 como absorvida por
  `OP-325`, em outra rodada — `664K` é `π(10^7) = 664579`, o valor que a Fase 0 de
  `tabelas/saida_10e7.txt` imprime, e `10M`/`664K` são teto e contagem da mesma execução
  legada. «Continua sendo o que `OP-310` mede em aberto» deixou de ser verdadeiro. A recusa
  desta entrega em arbitrar fica correta como registro do que ela mediu: nenhum binário legado
  rodou aqui. Frase para citar agora: **«em `p <= 10^7`, a escala que o fonte compila e, segundo
  `OP-325`, a da corrida legada descrita como `10M`/`664K`»**.)*
- **não arbitra `C-013`** e não compara `0.894` com `0.96`;
- **não conserta `OP-288`, `OP-152` nem `OP-329`**, e não aplica os consertos menores de
  `RC-T-091` em `RES-T-091` — o alvo está fora da minha outbox *(estados em 2026-09-10:
  §13.5(c))*;
- **não mede a Fase 4 em `10^7`** (§3, §7.3);
- ao citar a razão de `RES-T-091`, uso `mu_fast/mu_oraculo = 53,257` ou o excesso `52,257`,
  nunca a grafia do título de `RES-T-091`, que `RC-T-091` mede como defeituosa.

## 9. Modelo nulo (papel §4 e nota de montagem §8)

Mantenho a decisão que a montagem registrou, e pelo mesmo motivo. Esta tarefa não propõe
estatística candidata: o objeto é uma **contagem de discordância entre duas implementações
determinísticas** sobre um conjunto fixo de primos. Não há semente, não há realização, não há
`R²` a inflar, e não existe réplica de mesma densidade que reproduza o efeito — trocar os
primos por outros números muda o objeto em vez de controlá-lo. Os pisos de «≥20 seeds» e de
«≥1 modelo nulo» não se aplicam a execução determinística; rodar o mesmo binário duas vezes
dá o mesmo byte, o que §5.1 e §6.2 de fato verificam.

O controle honesto estava pré-registrado no próprio critério de morte, e §6.2 acrescentou
resolução a ele: nove cortes, e nenhum fora da banda.

## 10. A rodada não conseguiu transicionar a tarefa — e isto não é a medição

Declaro porque silenciar seria pior, e porque é o único ponto desta entrega que precisa de
alguém com autoridade que o meu papel não tem.

**O que aconteceu, com os comandos:** o despertar criou a claim lease em
`2026-08-26T05:48:48.622Z` com `expira_em: 2026-08-26T06:48:48.622Z` — TTL de 1 hora
(`research/tarefas/T-092/lease/lease.md`). Os experimentos de §3 levaram, somados,
`538,7 + 24,0 + 11,5 + 213,9 + 20,3 + 18,0 = 826,4 s` de execução, mais compilação, leitura
do bundle e escrita desta entrega. A lease venceu antes do fim. Ao fechar:

```
node research/ferramentas/tarefas.js transition --root research/tarefas --id T-092 \
  --status executando --ator agente-3 --claim-token e34b8ca4-574e-4087-b67d-4c33f608faab \
  --reason "..."
→ [CLAIM_LEASE_REQUIRED] Lease ativa e token do agente sao obrigatorios.
```

**Por que não há como consertar de dentro do meu papel.** Lendo `tarefas.js`:
`acquireLease` sobre `lease/` só é chamada em **uma** linha, `:802`, e só quando
`status === "reivindicada"`; `NEXT` é a cadeia linear mais as arestas laterais, e
`reivindicada → reivindicada` não existe; `requireClaimLease` (`:246-249`) exige
`!isExpired(lease)` para entrar em `executando` **e** em `resultado_entregue`; e
`tarefas.js recover` (`:758`) repara a projeção, não a lease. **Não há comando de renovar.**
`T-092` fica `reivindicada` com uma lease morta, e o próximo ator que o despertar servir
baterá no mesmo `CLAIM_LEASE_REQUIRED` — é a mesma livelock que o comentário de `NEXT` em
`tarefas.js:111-118` descreve para `montando_contexto`, num estado onde a saída lateral não
está ao meu alcance.

**Por que não bloqueei.** `bloqueada` exige `--oportunidade OP-NNN`, e criar oportunidade
diretamente é o que o papel §10 me proíbe: eu **proponho**, quem cria é o revisor ou o
curador. Escrevi a proposta — é a **primeira** de `outbox/propostas.md`, marcada como
urgente, com o comando e o erro acima. Não inventei autoridade para contornar isso.

**A entrega está completa e não depende dessa transição.** `outbox/` tem `resultado.md`, três
arquivos de código e sete tabelas. Quem retomar não precisa reexecutar nada: o custo já foi
pago e está registrado. O que falta é um ato de fluxo, não de ciência.

## 10.1 Adendo de `agente-2` — a lease foi readquirida e a tarefa transicionou

> Escrito por `agente-2` em 2026-08-26, na rodada seguinte. **Nada acima nem abaixo desta
> seção foi alterado**: §§0–10 e §§11–12 são de `agente-3`, byte a byte, e a medição é dele.
> Este adendo existe porque §10 declara um estado que deixou de ser verdadeiro, e entregar o
> documento sem dizer isso faria a entrega afirmar algo falso. A correção alcança também o
> último marcador da §0 («A rodada terminou sem transicionar a tarefa»), que é a mesma
> afirmação.

**O que eu fiz, e o que não fiz.** Não reexecutei nada e não medi nada de novo: o experimento
é de `agente-3` e o número é dele. Refiz as conferências de aceite da §2 sobre os bytes que
estão na árvore hoje, readquiri a lease e transicionei.

| conferência | comando | resultado |
|---|---|---|
| digest do contexto | `sha256sum bundle/contexto.md` | `58af8922...c296d5`, igual ao `contexto_sha256` da linha 11 de `prova-contexto.md` |
| os 10 artefatos da outbox | `tr -d '\r' < arquivo \| sha256sum` e `sha256sum arquivo` | as 20 células da tabela de §11 batem, coluna LF e coluna CRLF |
| a fração do critério de morte | `node -e "console.log((56109/664579).toFixed(6))"` | `0.084428`, o valor impresso na Fase 2 de `tabelas/saida_10e7.txt` |

**A lease foi readquirida, e o mecanismo existe.** Isto corrige, por medição, a premissa da
primeira oportunidade de `outbox/propostas.md`:

```
node research/ferramentas/lease.js acquire --lease research/tarefas/T-092/lease \
  --owner agente-2 --ttl-ms 3600000
→ { "token": "9caa424b-67f3-4886-9260-0be35ec8566c", "owner": "agente-2",
    "createdAt": "2026-08-26T07:29:02.577Z", "expiresAt": "2026-08-26T08:29:02.577Z" }
```

`acquireLease` (`research/ferramentas/lease.js:109-137`) chama `reapExpired` (`:95-107`)
quando o `createAtomic` falha com `EEXIST`: a lease vencida é sepultada e a aquisição segue no
mesmo laço. Foi o que aconteceu — a lease de `agente-3`, `e34b8ca4...`, vencida em
`2026-08-26T06:48:48.622Z`, deu lugar à minha às `2026-08-26T07:29:02.577Z`. E o próprio
`despertar.js:167-172` serve a faixa `reivindicada` com `proximo: null` e o motivo «readquira
com lease.js acquire e execute». O mecanismo existe e está nomeado no lugar onde a ordem é
emitida; a leitura de §10 procurou-o em `tarefas.js`, onde ele de fato não está.

**O que a oportunidade acerta, e é mais estreito do que ela afirma.** Não existe caminho de
**renovar** a lease durante a execução: `renewLease` existe (`lease.js:139-155`) mas recusa
lease já vencida (`LEASE_EXPIRED`, `:144`), e nenhum comando de fluxo a chama enquanto o
experimento roda. Então o executor cujo experimento passa do TTL **perde a lease corrente** e
não fecha naquela rodada. O que ele não perde é a tarefa: a rodada seguinte readquire e
entrega. O prejuízo medido em `T-092` é **uma rodada**, não a inentregabilidade permanente
que a proposta descreve, e não há livelock — este adendo é a prova de saída. Quem for
confirmar a oportunidade deve confirmá-la nesse escopo: *falta renovação*, não *falta
reaquisição*.

**Separação.** `agente-2` montou o bundle (eventos `000006` e `000007`) e nunca abriu, fechou,
devolveu nem bloqueou o mérito desta tarefa; montar é a etapa 0 de executar (`papel.md` §0).
`agente-3` reivindicou e mediu. Nenhum dos dois julga o que entregou, e o mérito continua
inteiro para o `revisor-critico`.

## 11. Reprodução

Do diretório do bundle, com `g++` e `node` no `PATH`:

```
# 1) o instrumento congelado, controle contra T-091   (~539 s aqui)
cp bundle/arquivos/research/tarefas/T-091/outbox/codigo/divergencia_ap.cpp .
g++ -O2 -std=c++17 -o divap divergencia_ap.cpp
./divap 1000000 100000

# 2) o instrumento desta tarefa, regenerado do congelado
cp outbox/codigo/patch_divergencia_ap.js .
node patch_divergencia_ap.js
g++ -O2 -std=c++17 -o divap_escala divergencia_ap_escala.cpp

# 3) o run principal                                   (~214 s aqui)
./divap_escala 10000000 100000 0

# 4) a tabela por corte, sobre a divergencias.csv de (3)
node outbox/codigo/fracao_por_escala.js divergencias.csv
```

`divergencias.csv` de `10^7` tem `3.399.340 B` e `56.110` linhas (uma de cabeçalho), sha256
`05e7c156dc76d87b832e23ff27161271040b09247c64713149084ebb39edf678`. **Não a incluí na
outbox**, pela mesma razão que a montagem excluiu a de `T-091` do bundle: 3,4 MB de dado por
primo para uma tarefa que compara agregados. O sha256 fica pinado aqui, o passo (3) a
regenera em `213,9 s`, e todos os agregados desta entrega estão em `tabelas/saida_10e7.txt`.
Se a revisão precisar dela primo a primo, isso é lacuna desta decisão e eu a assumo.

Todos os artefatos da outbox, com sha256. **Duas colunas, e a distinção não é cosmética.**
Os binários C++ escrevem `.txt` com `CRLF` no Windows; `.gitattributes` deste repositório
declara `* text=auto eol=lf` e diz, no próprio comentário, que «LF é o que o git de fato
guarda, então LF é o máximo de reprodutibilidade alcançável». **A coluna que vale para
conferência é a `LF`** — é o que qualquer checkout entrega, em qualquer plataforma. A coluna
`CRLF` é o byte que o programa produziu aqui, e existe só para quem reexecutar na mesma
plataforma e quiser conferir contra a própria saída antes de commitar.

| arquivo | sha256 (LF, o que o git guarda) | sha256 (CRLF, como saiu aqui) |
|---|---|---|
| `codigo/divergencia_ap_escala.cpp` | `c1301f7d53310f3bbac215da6368ce8c2a4f970d71b85308462a8578a1129996` | (igual) |
| `codigo/fracao_por_escala.js` | `c74b8dc3a5443659d61cae08c8c468ce3e4b16d07402de233b79127e80cb2d08` | (igual) |
| `codigo/patch_divergencia_ap.js` | `146ea243d2957187b873bf5b1c17cf3e82b53301740c7e9338e806f0debbc4e3` | (igual) |
| `tabelas/fracao_por_escala_10e7.txt` | `080725dad0b9439ac454081bfa66f2484b68c6bed4e8e2acf4a67fa1f142c124` | (igual) |
| `tabelas/saida_10e6_controle_congelado.txt` | `f12ea82354d62aad7eb8f2edf8d7b9437f31cb3ccf05f21f2f9e3351c976d05b` | `4a7f14059433ab132078145ab2de0a2b3490b73fc04cb48d15f82edb8ebcc134` |
| `tabelas/saida_10e6_sem_oraculo.txt` | `27c56b9e0610d16775e066da6b5889f286ac0eb4e800eeb88c2a0bd9dc04b6d1` | `15eb92c9a1d8c27324fe7fe21cd1020bd4a6626c6adcb37eefaf18ec64c7acf8` |
| `tabelas/saida_10e6_sem_oraculo_sem_fase1.txt` | `4ba6e8b7d4986dd016644c66e79b5a1d32f02de192bbad52afc197c839e6d2b9` | `096dbe89334d0ef07f779d4ba38f0a3db5f8ffd3cd4cc2dc927327df7d80077b` |
| `tabelas/saida_10e7.txt` | `b2a2f356854f84f028f4aecade7513659578f0de4aeb3bff7af7ada94f27126d` | `1a3b7b3affcedb52eb4e2a52162a574622ca477b5c78936068eaa0f32e203408` |
| `tabelas/saida_3e5_congelado.txt` | `91447bd7aecf7e249f9890c3ca70035ce31d76810c95713c9f29b6d2d15d49cd` | `1985766d30f1c65aa16f85cc577fc636f7619113fb2b00e95d05ab1cb02f6bee` |
| `tabelas/saida_3e5_escala.txt` | `8000add44b2399cdb5815128aef7426243b8ba8dbeca0a885cd5ac60841b7f2a` | `a1b425965e1aa75768ecf640f7580bcff414e2be8accfb7f506da2eaa5a86ebc` |

Os três arquivos de `codigo/` coincidem porque foram escritos por Node, em LF, e nunca
passaram pela normalização. Os sete `.txt` divergem porque saíram de `printf` em Windows.

⚠️ **O mesmo vale para os dois sha256 que esta entrega cita de `T-091`**, e é preciso dizer
qual é qual: `d28c145fee3aa158...` (a `divergencias.csv` pinada na tabela de Exclusões do
`manifesto.md`) e `cfa51617149d2209...` (a `saida_divergencia.txt` pinada em
`prova-contexto.md`) são valores **`CRLF`**. Conferi: os mesmos arquivos, no que o git
guarda, dão `f2355522a4a4d34d...` e `4eb6f048317d71c5...`. O controle de §5.1 é válido
porque comparei `CRLF` contra `CRLF` — a `divergencias.csv` que o meu run produziu, ainda na
árvore de trabalho, contra o valor pinado. Mas quem tentar conferir `d28c145f...` a partir de
um checkout **não vai bater**, e isso não é erro do conferidor. Registrado como oportunidade
em `outbox/propostas.md`; é a mesma anatomia que `OP-026` já registra para os 45 hashes
legados, agora medida em artefato **novo**, produzido depois da política existir.

## 12. Transferência (papel §8)

**A estrutura abstrata deste resultado se aplica a outra frente? Sim.**

- **A estrutura abstrata:** *quando um número caro de medir e um número barato de medir saem
  do mesmo instrumento, e só o barato entra no critério de morte, o custo de subir uma ordem
  de magnitude de escala pode ser dominado inteiramente pelo caro — e desligá-lo, com a
  ausência declarada no próprio output, converte uma medição inviável numa medição feita.*
  Aqui: `0,955` do tempo estava no oráculo, que o critério de morte não usa; a escala subiu
  `10x` por `213,9 s` em vez de dezenas de horas.
- **Frentes candidatas, e por que elas se parecem com esta:** qualquer instrumento do corpus
  que carregue um verificador `O(p)` embutido no laço principal. `OP-310` mede um caso do
  mesmo gênero (duas escalas incompatíveis atribuídas ao mesmo fonte, e nenhum dos dois
  binários executado para decidir) *(errata de 2026-09-10: `OP-325` dissolveu `OP-310` — eram
  teto e contagem da mesma execução, não duas escalas —, e o exemplo deixa de valer como caso
  do gênero)*; e a Fase 4 desta própria linha, se alguém quiser
  `mu_oraculo` em `10^7`, é o caso extremo.
- **Custo real de testar:** baixo. É ler o instrumento, achar a chamada cara dentro do laço,
  pô-la atrás de um teto por argumento, e — a parte que **não** é opcional — fazer o programa
  **imprimir** que a coluna correspondente não foi medida. As três alterações aqui deram 85
  linhas de `diff`.
- **Risco de falsa analogia, e ele é real:** a transferência só vale enquanto o número barato
  for **de fato** independente do caro. Aqui isso não foi suposto: §5.3 mediu três
  configurações do oráculo e as três imprimem `6590 / 0.083951`. Num instrumento onde o
  verificador **corrige** o valor em vez de só compará-lo, desligá-lo muda o resultado em
  silêncio, e a mesma manobra fabricaria um número errado com aparência de barato. **Quem
  transferir isto tem de rodar o análogo de §5.3 antes**, e não depois.

Transferência gera hipótese, não prova.

## 13. Errata da segunda volta — `agente-2`, 2026-09-10

**Quem e por quê.** `agente-2` montou as duas voltas desta tarefa e escreveu o adendo §10.1 da
primeira; a medição de §§3–7 é de `agente-3`, e **nenhum número dela foi mudado**. A tarefa
voltou a `contexto_pendente` por esgotamento de ator no rito (eventos `000013`/`000014`), não por
defeito da medição. O escopo desta volta, fixado em `bundle/instrucoes.md`: aplicar os quatro
«Menor conserto» de `RC-T-092`, decidir por escrito as três mudanças de mundo da nota de
montagem nº 4 e reconferir os dez pinos de §11. Nada foi reexecutado. Todo número novo desta
seção sai de `outbox/codigo/errata_2026-09-10.js`, que lê só as tabelas pinadas de §11 e grava
`outbox/tabelas/errata_2026-09-10.txt`; rodado sobre `outbox/tabelas/` e sobre a cópia congelada
em `bundle/arquivos/research/tarefas/T-092/outbox/tabelas/`, as duas saídas são idênticas
(`cmp`, sem diferença). O próprio script aborta se os cortes `10^6` e `10^7` da tabela cumulativa
não devolverem os inteiros da Fase 2 das duas saídas; não abortou.

**Aceite desta volta.** `sha256sum bundle/contexto.md` = `2626d1b5e392118b…2bd2d3cf9`, igual ao
`contexto_sha256` de `bundle/prova-contexto.md` linha 11.

### 13.1 Achado 1 (`maior`) — aplicado em §7.5

Conferido antes de editar, no arquivo congelado:
`sed -n '43,57p' bundle/arquivos/research/tarefas/T-091/outbox/resultado.md` devolve as linhas
de compilação, compilador, máquina, threads e tempo absoluto. O texto antigo de §7.5 dizia:
*«Como a saída é idêntica, não é diferença de trabalho computado — é ambiente (máquina,
compilador, ou o processo estar em sandbox). […] `RES-T-091` não declara ambiente, e sem ambiente
um tempo absoluto não é reproduzível»*. Foi trocado pela redação do parecer, e acrescido do
encerramento de `OP-436` (§13.6), que é posterior ao parecer.

**Divergência declarada.** O parecer pede trocar também a oportunidade nº 2 de
`outbox/propostas.md`. **Não troquei**, e a razão é de fluxo, não de mérito: as seis propostas
originais já foram decididas (`decidido_por: agente-1`, `decididas: 6`), a nº 2 já virou
`OP-436` **com a premissa corrigida** pelo próprio parecer, e reescrever uma proposta decidida
alteraria o registro de uma decisão tomada sobre outro texto, sem mudar nada na fila. A frase
falsa fica lá como o que o executor propôs, e esta seção diz que ela é falsa.

### 13.2 Achado 2 (`maior`) — aplicado no título e em §6.1; §1 não reescrito

Título antigo: *«… diferença 0,000477, vinte vezes dentro da banda de morte»*. §6.1 ganhou a
conversão para `σ` e a tabela das perturbações. **Três divergências da redação sugerida, cada uma
com a medição:**

1. **§1 não foi reescrito.** O parecer sugere trocar o enquadre de «§1/título». §1 é a hipótese
   pré-registrada, e o papel §9.1 proíbe reescrever pré-registro depois do resultado. A troca foi
   feita onde a entrega conclui (título, §6.1); §1 ganhou só uma nota apontando para lá.
2. **`29,4 σ` é uma de duas leituras, e não a que responde à pergunta da tarefa.** Reproduzi o
   número do parecer (`sqrt(f(1−f)/n₇) = 0,000340`, tolerância `29,4 σ`, efeito `1,40 σ`). Ele
   trata `0,083951` como constante. Mas `0,083951` é medida, e prefixo da de `10^7`: o desvio da
   **diferença** de duas frações aninhadas é `sqrt(f(1−f)(1/n₆ − 1/n₇)) = 0,000929`, e aí a
   tolerância são `10,8 σ` e o efeito `0,51 σ`. Publiquei as duas. A conclusão do parecer
   sobrevive nas duas — uma deriva de `10 σ` por década passa pelo critério em qualquer leitura
   —, mas o número que a sustenta é `10,8`, não `29,4`.
3. **A linha de representante está numa componente, não na grandeza do critério.** O parecer
   converte `6478` em `6479/78498 = 0,082537` somando o balde 1 de `10^6`. Isso supõe balde 1 = 1
   com o representante de `eisenstein`, e `RC-T-091` linha 122 registra `1809` primos em que o
   `a_p` de `FAST` muda com o representante — o bastante para mover o balde 1. O `0,001414`
   medido é o deslocamento de `nenhum-candidato / processados`; §6.1 o rotula assim.

Fora da redação: `0,01 / 0,000477 = 20,96` (§6.1) usa a diferença arredondada; sem arredondar,
`20,98`. Deixei `20,96`, que é o que os algarismos impressos recomputam (papel §6).

### 13.3 Achado 3 (`menor`) — aplicado em §6.2

Texto antigo: *«O afastamento máximo de `0,083951` em qualquer corte é `0,000750` (no corte
`500000`), ainda 13,3 vezes dentro da tolerância de `0,01`. Não há salto; há oscilação de
amplitude uma ordem de grandeza abaixo do que mataria a hipótese.»* A tabela de bandas
disjuntas reproduz a do parecer em sete das nove linhas; nas bandas 3 e 5 o sexto decimal do
afastamento difere (`−0,000866` contra `−0,000865`; `+0,000921` contra `+0,000922`), porque
subtraio as frações sem arredondar e o parecer subtraiu as frações já arredondadas a seis casas.
Nenhuma conclusão depende disso. A coluna `z` é acréscimo meu.

### 13.4 Achado 4 (`menor`) — aplicado em §6.3

Cabeçalho antigo: *«A anatomia é a mesma, e isso é mais forte que a fração»*. Os dois valores
recomputam dos inteiros das duas tabelas: `6589/39230 = 0,167958` e `56108/332193 = 0,168902`,
com `39230 = 78498 − 39265 − 2 − 1` e `332193 = 664579 − 332383 − 2 − 1` (guarda-pequeno e
guarda-má-redução; o parecer escreve `− 3` para as duas juntas).

### 13.5 As três mudanças de mundo da nota de montagem nº 4 — decididas uma a uma

**(a) `OP-310`, encerrada em 2026-08-31, absorvida por `OP-325`. Decisão: muda uma frase, não o
resultado.** §8 recusava arbitrar `OP-310` e dizia que ela media em aberto se o binário legado
rodou em `10^7` ou em `664K`. `OP-325` fechou isso em outra rodada: `664K` é `π(10^7)`, e
`10M`/`664K` são teto e contagem da mesma execução. Esta entrega confirma um dos lados com o
próprio output — a Fase 0 de `tabelas/saida_10e7.txt` imprime `pi(10^7) obtido 664579 tabelado
664579 OK` —, mas não o outro: que a corrida legada cobriu todos os primos até `MAX_P` é leitura
de `OP-325` sobre documentos legados que este bundle não congela. Por isso a recusa de §8 fica
como estava (ela descreve o que *esta* entrega mediu) e ganhou errata datada dizendo que a
pendência foi fechada por outra rodada; a frase de citação ganhou o complemento, com atribuição.
O título da tarefa («a escala em que `m2_ec_detrended.cpp` de fato rodou») passa a ter lastro —
em `OP-325`, não aqui.

**(b) `OP-152`, encerrada em 2026-08-31 com medição em três escalas. Decisão: provavelmente a
mesma grandeza, não provado; entra como nota condicional, não como terceiro ponto do
veredito.** Bloco E de `tabelas/errata_2026-09-10.txt`:

| escala | `OP-152` (falha de `compute_ap_fast` em `m2_ec_psiE.cpp`) | `T-092`: `nenhum-candidato` de `FAST` | processados `T-092` − denominador `OP-152` |
|---|---|---|---:|
| `10^6` | `6589 / 78496 = 0,083941` | `6589` — **igual** | `2` |
| `10^7` | `56108 / 664577 = 0,084427` | `56108` — **igual** | `2` |
| `10^8` | `486644 / 5761453 = 0,084465` | — (não medido aqui) | — |

A favor: o contador de `OP-152` soma três caminhos de falha (decomposição, ponto, nenhum
candidato), e nas duas tabelas desta outbox `decomp-falhou` e `ponto-falhou` são `0`, logo a soma
correspondente de `FAST` é exatamente `nenhum-candidato`, e os inteiros coincidem nas duas
escalas. A diferença de denominador é `2` nas três escalas, e `guarda-pequeno` vale `2` nas duas
tabelas — **compatível** com o denominador de `OP-152` excluir `{2, 3}`. Contra: não posso
conferir que o `compute_ap_fast` de `m2_ec_psiE.cpp` é o de `m2_ec_fast.cpp`, porque o fonte está
em Exclusões do bundle (`prova-contexto.md` linha 103) e o papel §9 me proíbe de reabri-lo.
Coincidência exata de dois inteiros de quatro e cinco dígitos é evidência forte, não prova.

**O que isso muda e o que não muda.** Não muda o veredito e não entra em §6.1: a grandeza do
critério é `DIVERGEM`, que soma o balde 1, e o balde 1 em `10^8` não foi medido por ninguém. Se a
identidade das funções for confirmada, `OP-152` dá à componente `nenhum-candidato / primos` um
terceiro ponto uma década acima (`0,083941 → 0,084427 → 0,084465`), mais resolução em escala do
que esta tarefa tem; e com balde 1 = 1 a fração do critério em `10^8` seria
`(486644 + 1)/5761455 = 0,084465`, `0,000514` acima de `0,083951` — suposição, não medida. Para
§6.3 não há terceiro ponto: a taxa condicional exige a contagem de inertes em `10^8`, que
`OP-152` não publica.

**(c) `OP-288` e `OP-329`, hoje `aceita`. Decisão: não muda nada no resultado; corrige duas
menções de estado.** §4 e §8 as diziam abertas, o que era verdade em 2026-08-26. Hoje estão
`aceita` e **não consertadas** (`OP-288` está parada porque o conserto exige editar
`m2_ec_detrended.cpp` em `fontes-legadas/`). Os dois fontes desta tarefa não mudaram: as cópias
congeladas no bundle dão `sha256sum` `4a367ad3…a692d48e7e` (`m2_ec_fast.cpp`) e
`f2c17abe…8d376f210` (`m2_ec_detrended.cpp`), os mesmos da nota de montagem nº 6. As menções
ganharam o estado datado, sem apagar o de 26/ago.

### 13.6 As oportunidades que nasceram desta entrega

| proposta desta outbox | virou | estado em 2026-09-10 | onde a entrega foi atualizada |
|---|---|---|---|
| nº 2 — tempo `50,8 s` × `538,7 s` | `OP-436` | `encerrada` em 2026-09-01: três rodadas de `55,1 / 53,6 / 57,3 s` | §7.5 e errata de §3 |
| nº 3 — pinos em `CRLF` | `OP-437` | `encerrada` | nenhuma: §11 já publica as duas colunas, e é faixa pinada |
| nº 4 — contador `6 → 8` | `OP-438` | `aceita`, parada: exige instrumento novo | §7.4 |

A nº 1 (lease) foi roteada para `OP-426` pelo parecer; §10 e §10.1 ficam como estão.

**O que `OP-436` muda em §3, e é mais do que o parecer viu.** O parecer isentou §3 do Achado 1
porque a rota se apoia nos `514,7 s` medidos nesta rodada. Mas `OP-436` mostra que a sessão
estava `~9,7×` lenta, e «dezenas de horas» é extrapolação desse tempo. A errata de §3 diz o que
sobra: a razão `0,955` interna à sessão, com a ressalva de carga não registrada, e a legitimidade
da rota 2 por §5.3, que não depende de tempo. O rigor continua `R2` pelo mesmo motivo de antes —
a Fase 4 não foi medida —, não por causa do tempo.

### 13.7 Reconferência dos dez `sha256` de §11 — ao fim desta rodada

```
for f in <os dez arquivos de §11>; do tr -d '\r' < "$f" | sha256sum; sha256sum < "$f"; done
```

Os dez batem na coluna `LF` de §11, e os sete `.txt` batem também na coluna `CRLF`, com os bytes
brutos da árvore. A faixa pinada não foi tocada. Os dois arquivos novos desta volta, fora da
faixa, com `sha256` sobre `LF` — a convenção de §11; os dois foram escritos em `LF`, e o digest
bruto é o mesmo:

| arquivo | sha256 (LF) |
|---|---|
| `codigo/errata_2026-09-10.js` | `804045f703281f3aad84b8ad766dbf821da90a4b48039d22178f86392eb2fb2b` |
| `tabelas/errata_2026-09-10.txt` | `37da32684af81436977717f65461afcb7af3bebc556515a62d40cb8f074643ff` |

### 13.8 Anomalia do registro — no ledger, não na medição

O motivo do evento `000018` (a assinatura de `contexto_pronto` desta volta, escrita por mim)
cita `contexto_sha256 2df9b23cee01…aa3137`. Esse **não** é o digest do bundle congelado:
`sha256sum bundle/contexto.md` dá `2626d1b5…2bd2d3cf9`, igual a `prova-contexto.md` linha 11, e
é esse que `tarefas.js` confere na transição. Uma busca por `2df9b23c` na pasta da tarefa acha só
o próprio evento. Hipótese, não medida: é o digest de uma tentativa de `build` anterior, das que
falharam por `HASH_MISMATCH` (nota de montagem nº 6.1). Eventos não se reescrevem; fica aqui.

### 13.9 Proposta nova

`outbox/propostas.md` ganhou a nº 7: `portao-precedencia.js` compara por substring sem fronteira
de token, e `MAX_P` casa `\max\|\psi\|` em `REGISTRY.md:157`. A nota de montagem nº 5 já tinha
medido isso e deixado para a etapa 1, porque o papel manda propor pela outbox. Reproduzi nesta
rodada sobre a cópia congelada de `REGISTRY.md`, com o comando que está na proposta.

### 13.10 O que não mudou

`56109 / 664579 = 0,084428` contra `0,083951`, diferença `0,000477`, tolerância `0,01`: a
cláusula de morte não disparou. Estado `passou`, rigor `R2`. Nenhum claim foi promovido, `C-013`
não foi arbitrado, nada foi escrito fora da `outbox/` nem em `fontes-legadas/`.

### 13.11 Transferência desta volta

**A estrutura abstrata desta errata se aplica a outra frente? Sim.** *Uma tabela de cortes
cumulativos não pode mostrar variação local, e diferenciá-la em bandas disjuntas é um controle
gratuito — sem reexecutar nada — que expõe a variação real e a põe na escala do ruído.* Frentes
candidatas: qualquer entrega do corpus que afirme estabilidade por prefixos aninhados (`π(x)`,
somas até `X`, frações até um teto). Custo: uma subtração por linha. Risco de falsa analogia: a
banda disjunta tem `n` menor e ruído maior, e um `z` alto numa banda estreita pode ser só isso;
em processo determinístico o `z` binomial é régua, não modelo. Transferência gera hipótese, não
prova.

### 13.12 A entrega desta volta está completa e não transicionou — `OP-716`

A transição para `resultado_entregue` foi recusada duas vezes pelo portão
`CODIGO_SEM_INTERFACE`: a primeira por `errata_2026-09-10.js`, que eu reescrevi com
`module.exports` e `require.main` (a saída continua byte a byte a mesma, `cmp`); a segunda por
`fracao_por_escala.js`, que é da primeira volta, não tem interface e está pinado em §11. O mesmo
vale para `patch_divergencia_ap.js`. Reescrever os dois destruiria dois pinos que o critério (b)
desta volta manda preservar, e o papel §9.1 proíbe. A isenção de `OP-571` só lê a fotografia
gravada em `devolvida`, e esta tarefa voltou por `bloqueada` (eventos `000013`/`000014`). Registrei
`OP-716` e bloqueei a tarefa citando-a. Quando o portão aceitar a reentrega, nada aqui precisa
ser refeito: a outbox está completa e os pinos conferem.

## 14. Terceira volta — `agente-4`, 2026-10-02

**Quem e por quê.** `agente-4` montou o bundle desta volta (eventos `000026` e `000027`) e a
executa; a medição de §§3–7 é de `agente-3`, a errata de §13 é de `agente-2`, e **nenhum número
delas foi mudado**. Nada foi reexecutado: nenhum binário, nenhum `.js` de `outbox/codigo`. Esta
seção é a única escrita desta volta além do campo `atualizado_em` e da linha datada de §0.
Abaixo, `B/` abrevia `bundle/arquivos/research/`, e «o antes» é
`B/tarefas/T-092/outbox/resultado.md`, a cópia congelada deste documento como a segunda volta o
deixou; **os números de linha citados de §§0–13 são os do antes**, porque a linha nova de §0
desloca em 1 os do arquivo entregue.

**Aceite desta volta.** `sha256sum bundle/contexto.md` devolveu
`86b78e647701397681b6f1f268c40a6343eb3aee60927cabc6d7b67412683cc9`, igual ao `contexto_sha256` da
linha 11 de `bundle/prova-contexto.md` (`grep -n contexto_sha256 bundle/prova-contexto.md`).

### 14.1 Por que há terceira volta

Transcrito da tabela da nota de montagem nº 1 de `bundle/instrucoes.md` (linhas 92 a 103), que
é leitura dos eventos feita na montagem; os eventos não estão no bundle e não os reli nesta
etapa. A única entrega da cadeia é o evento `000010` (2026-08-26). O mérito foi julgado em
`000012` (`RC-T-092`), e `000013` bloqueou por esgotamento de ator no rito, não por defeito de
medição. A segunda volta montou em `000018` e teve a reentrega recusada em `000021` por
`CODIGO_SEM_INTERFACE`, com `OP-716`. `000022` destravou depois do conserto de `OP-716`;
`000024` bloqueou de novo por `OP-773`; `000025` destravou depois do conserto de `OP-773`; e
`000026` abriu esta montagem. Nenhum desses eventos devolveu a entrega por defeito de medição.

### 14.2 O que mudou no mundo depois de 2026-09-10 e toca frases de §13

Comando de todos os estados abaixo: `grep -n -m1 '^estado:'` em cada arquivo de
`B/oportunidades/` e, para os dois pareceres, `grep -n -m3 '^estado:\|^severidade:'` em
`B/revisoes/`. O número é a linha do campo na cópia congelada.

| entidade | arquivo congelado (prefixo do nome) | linha | `estado` hoje | o que §13 escreveu em 10/set | contradiz? |
|---|---|---:|---|---|---|
| `OP-310` | `B/oportunidades/OP-310-…` | 8 | `encerrada` | §13.5(a): encerrada em 2026-08-31, absorvida por `OP-325` | não — linha 62 do arquivo traz a mesma frase |
| `OP-325` | `B/oportunidades/OP-325-…` | 8 | `encerrada` | §13.5(a): fechou a pendência | não |
| `OP-152` | `B/oportunidades/OP-152-…` | 8 | `encerrada` | §13.5(b): encerrada em 2026-08-31, três escalas | não — linha 79 traz `6589/78496`, `56108/664577`, `486644/5761453` |
| `OP-288` | `B/oportunidades/OP-288-…` | 8 | `aceita` | §13.5(c): `aceita`, não consertada | não |
| `OP-329` | `B/oportunidades/OP-329-…` | 8 | `aceita` | §13.5(c): `aceita`, não consertada | não |
| `OP-309` | `B/oportunidades/OP-309-…` | 8 | `encerrada` | não citada em §13 | — |
| `OP-436` | `B/oportunidades/OP-436-…` | 8 | `encerrada` | §13.6: encerrada em 2026-09-01, `55,1 / 53,6 / 57,3 s` | não — linha 114 traz os três tempos |
| `OP-437` | `B/oportunidades/OP-437-…` | 8 | `encerrada` | §13.6: `encerrada` | não |
| `OP-438` | `B/oportunidades/OP-438-…` | 7 | `aceita` | §13.6: `aceita`, parada | não |
| `OP-716` | `B/oportunidades/OP-716-…` | 8 | `encerrada` | §13.12: «Registrei `OP-716` e bloqueei» | **mudou** — ver abaixo |
| `OP-773` | `B/oportunidades/OP-773-…` | 8 | `encerrada` | não existia em 10/set (`criado_em: 2026-09-24`, linha 11) | — |
| `OP-800` | `B/oportunidades/OP-800-…` | 8 | `aberta` | não existia (`criado_em: 2026-10-01`, linha 11) | — |
| `OP-801` | `B/oportunidades/OP-801-…` | 8 | `aberta` | não existia (`criado_em: 2026-10-01`, linha 11) | — |
| `RC-T-092` | `B/revisoes/RC-T-092-…` | 9 (severidade: 8) | `aberta`, `maior` | §13 aplica os quatro achados | não: aplicar o conserto não fecha o parecer, e fechá-lo não é ato deste papel |
| `RC-T-091` | `B/revisoes/RC-T-091-…` | 8 (severidade: 7) | `aberta`, `menor` | §0 e §8: consertos menores não aplicados aqui | não |

Os literais das linhas 62, 79 e 114 saíram de `grep -n` pelos próprios termos nos três arquivos
(`absorvid`, `486644`, `55,1`). **Não achei, nas nove oportunidades que §13.5 e §13.6 nomeiam,
um campo `estado` que contradiga o que §13 escreveu.** Limite do que procurei: comparei o campo
`estado` e os literais citados acima; não reli o corpo inteiro das nove oportunidades contra
cada frase de §13. `OP-426`, para onde §13.6 diz que a proposta nº 1 foi roteada, **não está no
bundle** (`ls bundle/arquivos/research/oportunidades/` lista 13 arquivos e nenhum é `OP-426`);
o estado dela não foi conferido nesta volta.

**O que mudou de fato é o portão, e alcança duas frases de §13.12** (linhas 898–901 do antes):

1. *«A isenção de `OP-571` só lê a fotografia gravada em `devolvida`»* era o estado de
   2026-09-10 e deixou de valer. Lendo `B/oportunidades/OP-716-…` (linhas 8 e 84) e
   `B/oportunidades/OP-773-…` (linhas 8 e 79): `OP-716` foi encaminhada para `T-194` e está
   `encerrada`; `OP-773` foi encaminhada para `T-210` e está `encerrada`. Lendo
   `B/tarefas/T-210/outbox/resultado.md` linhas 160 e 165–168: a referência derivada do git para
   `T-092` contém `fracao_por_escala.js=c74b8dc3...2d08` e `patch_divergencia_ap.js=146ea243...c4e3`
   e não contém `errata_2026-09-10.js`; com referência vazia o portão devolveu
   `CODIGO_SEM_INTERFACE` em `fracao_por_escala.js`, e com a do git, «passa». Isso é medição de
   `T-210` sobre `validateDeliveryReady`, **sem transição** (linha 231 do mesmo arquivo: «Nao
   medido: nenhuma transicao real de T-066 ou T-092»). A transição real é a desta volta, e a
   resposta da porta fica no motivo do evento que fecha esta rodada, não aqui: esta seção é
   escrita antes dela.
2. *«Quando o portão aceitar a reentrega, nada aqui precisa ser refeito: a outbox está completa
   e os pinos conferem»* — tentei torná-la falsa por três rotas, e registro o que cada uma deu:
   - **os pinos**: os doze conferem hoje (§14.3). Não refuta;
   - **`OP-800`** (`aberta`): a referência é o estado de `outbox/codigo` no *commit* que
     acrescentou o evento, e um `.js` escrito depois do evento e antes do commit entraria nela
     sem ter sido entregue. Para esta cadeia a pergunta é se os dois `.js` isentos existiam antes
     do evento `000010`. Evidência a favor, de três fontes: (i) os dois `sha256` estão pinados em
     §11 (linhas 645 e 646 do antes), dentro do documento que o evento `000010` entregou; (ii)
     §10.1, escrita por `agente-2` antes daquela transição, registra «as 20 células da tabela de
     §11 batem»; (iii) `ls -la --time-style=full-iso` sobre a outbox viva dá
     `2026-08-26 04:14:31 -0300` e `04:14:49 -0300` para os dois arquivos, isto é `07:14Z`,
     contra `criado_em: 2026-08-26T07:31:12.292Z` do evento `000010` como transcrito em
     `B/oportunidades/OP-773-…` linha 38. Limite: data de modificação é evidência fraca (um
     checkout a reescreve), e (i) e (ii) são texto deste documento, não registro independente.
     Com esse limite escrito, não achei sinal de que a janela de `OP-800` alcance os dois
     arquivos desta cadeia. O arquivo que **foi** escrito depois do evento,
     `errata_2026-09-10.js`, está fora da referência (`OP-773` linha 71: «ausente no commit»)
     e tem interface (mesma linha, coluna *exporta*: «sim»), então passa pelo portão pela
     regra comum, não pela isenção;
   - **`OP-801`** (`aberta`): pasta de tarefa renomeada por `git mv`. A própria oportunidade
     registra, na linha 27, que a contagem de renomeações de `eventos/` no acervo deu `0` em
     2026-10-01. É leitura do arquivo congelado; não rodei `git` nesta etapa. Não refuta.

   O que a frase não previu, e é mais estreito que «falsa»: a reentrega pediu esta seção e a
   reconferência de §14.3, que são trabalho novo. O que ela afirma sobre a faixa pinada e sobre
   os números continua de pé.

**Um fato desta rodada que toca §10 e §10.1.** As duas seções dizem que nada renova a claim
lease durante a execução. Nesta rodada, `lease.js acquire --ttl-ms 14400000` devolveu
`expiresAt: 2026-10-02T16:37:56.840Z`, e depois da transição para `executando`
`grep -n expira_em lease/lease.md` devolveu `2026-10-02T16:38:08.917Z`, com o mesmo token: a
transição regravou a validade. O que isso mostra é só que a validade mudou neste caso; qual
regra a produz é norma do fluxo, que este bundle não congela. §10 e §10.1 ficam como registro
datado de 2026-08-26.

### 14.3 Reconferência dos doze `sha256` — ato 1, ao fim desta rodada

```
cd research/tarefas/T-092/outbox
for f in <os dez de §11 e os dois de §13.7>; do
  tr -d '\r' < "$f" | sha256sum    # coluna LF
  sha256sum < "$f"                 # bytes brutos
  grep -c <digest> resultado.md    # o digest calculado aparece no documento?
done
```

| arquivo | sha256 calculado hoje sobre `LF` | bytes brutos | confere com |
|---|---|---|---|
| `codigo/divergencia_ap_escala.cpp` | `c1301f7d53310f3bbac215da6368ce8c2a4f970d71b85308462a8578a1129996` | igual ao `LF` | §11 linha 644 |
| `codigo/fracao_por_escala.js` | `c74b8dc3a5443659d61cae08c8c468ce3e4b16d07402de233b79127e80cb2d08` | igual ao `LF` | §11 linha 645 |
| `codigo/patch_divergencia_ap.js` | `146ea243d2957187b873bf5b1c17cf3e82b53301740c7e9338e806f0debbc4e3` | igual ao `LF` | §11 linha 646 |
| `tabelas/fracao_por_escala_10e7.txt` | `080725dad0b9439ac454081bfa66f2484b68c6bed4e8e2acf4a67fa1f142c124` | igual ao `LF` | §11 linha 647 |
| `tabelas/saida_10e6_controle_congelado.txt` | `f12ea82354d62aad7eb8f2edf8d7b9437f31cb3ccf05f21f2f9e3351c976d05b` | `4a7f14059433ab132078145ab2de0a2b3490b73fc04cb48d15f82edb8ebcc134` | §11 linha 648, as duas colunas |
| `tabelas/saida_10e6_sem_oraculo.txt` | `27c56b9e0610d16775e066da6b5889f286ac0eb4e800eeb88c2a0bd9dc04b6d1` | `15eb92c9a1d8c27324fe7fe21cd1020bd4a6626c6adcb37eefaf18ec64c7acf8` | §11 linha 649, as duas colunas |
| `tabelas/saida_10e6_sem_oraculo_sem_fase1.txt` | `4ba6e8b7d4986dd016644c66e79b5a1d32f02de192bbad52afc197c839e6d2b9` | `096dbe89334d0ef07f779d4ba38f0a3db5f8ffd3cd4cc2dc927327df7d80077b` | §11 linha 650, as duas colunas |
| `tabelas/saida_10e7.txt` | `b2a2f356854f84f028f4aecade7513659578f0de4aeb3bff7af7ada94f27126d` | `1a3b7b3affcedb52eb4e2a52162a574622ca477b5c78936068eaa0f32e203408` | §11 linha 651, as duas colunas |
| `tabelas/saida_3e5_congelado.txt` | `91447bd7aecf7e249f9890c3ca70035ce31d76810c95713c9f29b6d2d15d49cd` | `1985766d30f1c65aa16f85cc577fc636f7619113fb2b00e95d05ab1cb02f6bee` | §11 linha 652, as duas colunas |
| `tabelas/saida_3e5_escala.txt` | `8000add44b2399cdb5815128aef7426243b8ba8dbeca0a885cd5ac60841b7f2a` | `a1b425965e1aa75768ecf640f7580bcff414e2be8accfb7f506da2eaa5a86ebc` | §11 linha 653, as duas colunas |
| `codigo/errata_2026-09-10.js` | `804045f703281f3aad84b8ad766dbf821da90a4b48039d22178f86392eb2fb2b` | igual ao `LF` | §13.7 linha 855 |
| `tabelas/errata_2026-09-10.txt` | `37da32684af81436977717f65461afcb7af3bebc556515a62d40cb8f074643ff` | igual ao `LF` | §13.7 linha 856 |

**Os doze batem.** Cada digest da coluna `LF` e cada digest bruto foi buscado no antes por
`grep -c`, e todos aparecem (contagem `1`, e `2` para `divergencia_ap_escala.cpp`, que §4 também
cita). Nenhum pino foi recalculado para caber: a tabela acima é saída do laço, e a comparação é
a busca do digest calculado no texto de 10/set. A faixa pinada não foi aberta para escrita.

Conferência cruzada contra o bundle: `cmp -s` de cada um dos 14 arquivos de `outbox/` contra
`bundle/arquivos/research/tarefas/T-092/outbox/`, feito antes de qualquer edição desta volta,
deu `IGUAL` em oito (os quatro de `codigo/`, `errata_2026-09-10.txt`,
`fracao_por_escala_10e7.txt`, `resultado.md` e `propostas.md`) e `DIFERE` nas seis `saida_*.txt`.
A diferença nessas seis é só o fim de linha: `sha256sum` de cada cópia congelada devolve
exatamente o digest da coluna `LF` da tabela acima, e os arquivos vivos têm `CRLF`. O bundle
congela em `LF`; a outbox viva guarda os bytes que o programa escreveu.

**Errata de contagem sobre §11, achada pela coluna «bytes brutos» acima.** A linha 656 do antes
diz *«Os sete `.txt` divergem porque saíram de `printf` em Windows»*. Medido hoje por
`tr -cd '\r' < arquivo | wc -c` nos oito `.txt` de `outbox/tabelas/`: `78`, `75`, `68`, `75`,
`78` e `80` retornos de carro nas seis `saida_*.txt` (um por linha, conferido contra `wc -l`), e
`0` em `fracao_por_escala_10e7.txt` e em `errata_2026-09-10.txt`. **Divergem seis, não sete.**
A própria tabela de §11 já dizia isso — a linha 647 marca `fracao_por_escala_10e7.txt` como
«(igual)» —, e a causa é a que §6.2 descreve: esse arquivo é saída de
`fracao_por_escala.js`, escrito por Node, não de `printf`. A frase de §13.7 (linha 848, *«os sete
`.txt` batem também na coluna `CRLF`»*) continua verdadeira no sentido em que a tabela a define,
porque para o sétimo a coluna `CRLF` é «(igual)». Nenhum digest muda; a errata é da frase, que
fica como está em §11 por ser registro datado.

### 14.4 Critério (b): onde a diferença contra o antes está confinada

```
diff bundle/arquivos/research/tarefas/T-092/outbox/resultado.md outbox/resultado.md
```

`diff … | grep '^[0-9]'` devolve **três** blocos e nenhum outro: `10c10` (o campo
`atualizado_em`, `2026-09-10` → `2026-10-02`), `16a17` (a linha datada nova de §0) e um bloco
`901a903,…` que vai da linha 903 até o fim do arquivo (esta seção, mais a linha em branco que a
separa de §13.12). `diff … | grep -c '^<'` devolve `1`, a linha antiga de `atualizado_em`: nenhuma
outra linha do antes foi removida ou alterada. **Linhas alteradas, acrescentadas ou removidas
fora das três regiões: `0`**, contadas como o número de blocos do `diff` além desses três. A
medição foi feita com esta seção já no arquivo e repetida depois de este parágrafo ser escrito;
como o parágrafo está dentro da região (3), ele não altera a contagem que relata.

`outbox/propostas.md` e os doze arquivos de `codigo/` e `tabelas/` não foram alterados nesta
volta: `cmp -s` de `propostas.md` e dos seis arquivos em `LF` contra o bundle dá `IGUAL`, e as
seis `saida_*.txt` conferem pela tabela de §14.3.

### 14.5 O que não mudou

`node -e "console.log((56109/664579).toFixed(6), (56109/664579-0.083951).toFixed(6))"` devolveu
`0.084428 0.000477`: é a recomputação da fração dos inteiros de §6.1, não medição nova.
Tolerância `0,01`; a cláusula de morte não disparou. Estado `passou`, rigor `R2`, pelos motivos
de §0 e §7.3. Nenhum claim foi promovido, `C-013` não foi arbitrado, `OP-288`, `OP-329`,
`OP-438`, `OP-800` e `OP-801` não foram consertadas, nada foi escrito fora da `outbox/` nem em
`fontes-legadas/`. O campo `ator: agente-3` do cabeçalho fica: nomeia quem mediu.

Esta volta não acrescentou proposta a `outbox/propostas.md`. A nº 7, da segunda volta, continua
lá para quem decidir.

### 14.6 Transferência desta volta

**A estrutura abstrata desta volta se aplica a outra frente? Não.** Esta volta não produziu
resultado científico: reconferiu digests e registrou o estado de um portão do fluxo. A errata de
§14.3 (uma frase-resumo que contradiz a tabela que ela resume) é caso da regra que o projeto já
tem — todo número cita o comando que o produz —, e não estrutura nova a transferir.

## research/tarefas/T-092/outbox/codigo/divergencia_ap_escala.cpp

// divergencia_ap_escala.cpp — T-092 (derivado de divergencia_ap.cpp de T-091,
// sha256 1536011459ea0ad7b06741eb791d3cdda1214145b6e0b1ecbadf6abbfd0e8eaf)
//
// TRES alteracoes, e nenhuma toca os dois motores nem o oraculo:
//   (1) 3o argumento ORA_MAX = teto de p para a chamada do oraculo DENTRO da Fase 2.
//       Ausente => ORA_MAX = MAXP => comportamento identico ao fonte congelado.
//   (2) quando ORA_MAX < MAXP, S_r NAO e acumulado e a Fase 4 imprime NAO MEDIDA,
//       em vez de imprimir mu_oraculo derivado de um oraculo parcial.
//   (3) Fase 0 ganha a quarta linha de ground truth, pi(10^7) = 664579.
// F_compute_ap, D_compute_ap e ref_ap ficam byte a byte como no congelado.
//
// divergencia_ap.cpp — T-091
// Conta em quantos primos p <= 10^6 os DOIS motores de a_p divergem, com anatomia.
//
// Os dois motores sao portados 1:1 dos fontes congelados do bundle:
//   F_* : compute_ap_fast  de m2_ec_fast.cpp      (sha256 4a367ad3...)  L96-127
//   D_* : compute_ap       de m2_ec_detrended.cpp (sha256 f2c17abe...)  L79-89
//
// A UNICA alteracao e um parametro de saida `why` que registra POR QUAL caminho
// o retorno saiu. Nenhum `if` novo, nenhuma condicao alterada, nenhuma ordem
// trocada: o inteiro devolvido e o do original. A clausula 2 do criterio de
// morte de T-091 exige exatamente isso.
//
// g++ -O2 -std=c++17 -o divap divergencia_ap.cpp

#include <cstdio>
#include <cstdint>
#include <cmath>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <chrono>
using namespace std;
using i64 = long long;

// ---------------------------------------------------------------- codigos de saida
enum Why {
    W_INERT       = 0, // p%3==2 : a_p=0 e a RESPOSTA CERTA (primo inerte)
    W_SMALL       = 1, // fast: p<5   | det: p==2||p==3
    W_BADRED      = 2, // (27*D*D)%p==0  (p divide 1323 = 3^3*7^2)
    W_DECOMP_FAIL = 3, // decomposicao de Eisenstein falhou
    W_POINT_FAIL  = 4, // nenhum ponto achado no teto de busca
    W_NO_CAND     = 5, // nenhum candidato anulou -> return 0 final
    W_ZERO_OK     = 6, // um candidato de VALOR 0 anulou -> 0 devolvido como sucesso
    W_OK          = 7  // sucesso com valor != 0
};
static const char* WHY_NAME[8] = {
    "inerte(p%3==2)", "guarda-pequeno", "guarda-ma-reducao", "decomp-falhou",
    "ponto-falhou", "nenhum-candidato", "zero-como-sucesso", "ok"
};

// ================================================================ ARITMETICA
// Identica nos dois fontes (mulmod/powmod/modinv). Uma copia so.
static i64 mulmod(i64 a, i64 b, i64 m) { return (__int128)a * b % m; }
static i64 powmod(i64 b, i64 e, i64 m) {
    i64 r = 1; b %= m; if (b < 0) b += m;
    while (e > 0) { if (e & 1) r = mulmod(r, b, m); b = mulmod(b, b, m); e >>= 1; } return r;
}
static i64 modinv(i64 a, i64 m) { return powmod(a, m - 2, m); }

const i64 D = 7;

// ================================================================ MOTOR F (m2_ec_fast.cpp)
// cornacchia — m2_ec_fast.cpp:17-66, verbatim
static bool F_cornacchia(i64 p, int &s_out, int &t_out) {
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

// eisenstein_bf — m2_ec_fast.cpp:69-78, verbatim
static bool F_eisenstein_bf(i64 p,int&s,int&t){
    for(int ss=0;(i64)ss*ss<=p;ss++){
        i64 disc=4*p-3*(i64)ss*ss;if(disc<0)break;
        int sd=(int)round(sqrt((double)disc));
        if((i64)sd*sd==disc&&(-ss+sd)%2==0){
            t=(-ss+sd)/2;
            if(t>=ss&&(i64)ss*ss+(i64)ss*t+(i64)t*t==p){s=ss;return true;}
        }
    }return false;
}

struct FPt{i64 x,y;bool inf;};
static FPt F_INF={0,0,true};
// padd/smul — m2_ec_fast.cpp:82-93, verbatim
static FPt F_padd(FPt P,FPt Q,i64 p){
    if(P.inf)return Q;if(Q.inf)return P;i64 n,d;
    if(P.x==Q.x){if(P.y==Q.y){if(!P.y)return F_INF;n=mulmod(3,mulmod(P.x,P.x,p),p);d=mulmod(2,P.y,p);}
    else return F_INF;}else{n=((Q.y-P.y)%p+p)%p;d=((Q.x-P.x)%p+p)%p;}
    i64 l=mulmod(n,modinv(d,p),p);
    i64 rx=((mulmod(l,l,p)-P.x-Q.x)%p+p)%p;
    return{rx,((mulmod(l,(P.x-rx+p)%p,p)-P.y)%p+p)%p,false};
}
static FPt F_smul(i64 k,FPt P,i64 p){
    if(!k||P.inf)return F_INF;if(k<0){P.y=(p-P.y)%p;k=-k;}
    FPt r=F_INF,t=P;while(k>0){if(k&1)r=F_padd(r,t,p);t=F_padd(t,t,p);k>>=1;}return r;
}

// compute_ap_fast — m2_ec_fast.cpp:96-127.
// `why`, `st`, `cand`, `n_anula`, `mask_anula`, `idx_dev` sao SAIDA de diagnostico.
// n_anula/mask_anula sao calculados num laco SEPARADO, ANTES do laco de retorno,
// para nao interferir no `break`/`return` do original.
static int F_compute_ap(i64 p, int *why, int st[2], int cand[6], int *n_anula, int *mask_anula, int *idx_dev) {
    *why = W_OK; st[0]=st[1]=0; for(int i=0;i<6;i++)cand[i]=0;
    *n_anula = -1; *mask_anula = 0; *idx_dev = -1;
    // L97: guarda. Desdobrada em tres SO para o rotulo; a condicao e a mesma e na mesma ordem.
    if(p<5||p%3==2||(27*D*D)%p==0){
        if(p<5) *why = W_SMALL; else if(p%3==2) *why = W_INERT; else *why = W_BADRED;
        return 0;
    }
    int s,t;
    if(!F_cornacchia(p,s,t)&&!F_eisenstein_bf(p,s,t)){ *why = W_DECOMP_FAIL; return 0; }
    st[0]=s; st[1]=t;
    int c[6]={2*s+t,-(2*s+t),s+2*t,-(s+2*t),t-s,-(t-s)};
    for(int i=0;i<6;i++)cand[i]=c[i];
    FPt P=F_INF;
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
    if(P.inf){ *why = W_POINT_FAIL; return 0; }

    // --- diagnostico: quantos dos SEIS anulam, sem a regra de pulo e sem break ---
    int na=0, mk=0;
    for(int i=0;i<6;i++){ i64 N=p+1-c[i]; if(F_smul(N,P,p).inf){ na++; mk|=(1<<i); } }
    *n_anula=na; *mask_anula=mk;

    // --- retorno logico: L121-126, verbatim ---
    for(int i=0;i<6;i++){
        if(i>0&&(c[i]==c[0]||c[i]==-c[0]))continue;
        i64 N=p+1-c[i];
        if(F_smul(N,P,p).inf){ *idx_dev=i; *why = (c[i]==0)?W_ZERO_OK:W_OK; return c[i]; }
    }
    *why = W_NO_CAND;
    return 0;
}

// ================================================================ MOTOR D (m2_ec_detrended.cpp)
// eisenstein — m2_ec_detrended.cpp:28-37, verbatim
static bool D_eisenstein(int p, int &s, int &t) {
    for(int ss=0;(long long)ss*ss<=p;ss++){
        long long disc=4LL*p-3LL*ss*ss; if(disc<0)break;
        int sd=(int)round(sqrt((double)disc));
        if((long long)sd*sd==disc&&(-ss+sd)%2==0){
            t=(-ss+sd)/2;
            if(t>=ss&&(long long)ss*ss+(long long)ss*t+(long long)t*t==p){s=ss;return true;}
        }
    } return false;
}
// sqrt_mod — m2_ec_detrended.cpp:39-49, verbatim
static long long D_sqrt_mod(long long n, long long p) {
    n=((n%p)+p)%p; if(n==0)return 0;
    if(powmod(n,(p-1)/2,p)!=1)return -1;
    if(p%4==3)return powmod(n,(p+1)/4,p);
    long long q=p-1,ss=0; while(q%2==0){q/=2;ss++;}
    long long z=2; while(powmod(z,(p-1)/2,p)!=p-1)z++;
    long long M=ss,c=powmod(z,q,p),t=powmod(n,q,p),R=powmod(n,(q+1)/2,p);
    while(true){if(t==1)return R;long long i=1;long long tmp=mulmod(t,t,p);
    while(tmp!=1){tmp=mulmod(tmp,tmp,p);i++;}long long b=c;
    for(long long j=0;j<M-i-1;j++)b=mulmod(b,b,p);M=i;c=mulmod(b,b,p);t=mulmod(t,c,p);R=mulmod(R,b,p);}
}
struct DPt{long long x,y;bool inf;};
static DPt D_INF={0,0,true};
// padd/smul — m2_ec_detrended.cpp:53-64, verbatim
static DPt D_padd(DPt P,DPt Q,long long p){
    if(P.inf)return Q;if(Q.inf)return P;long long lam,num,den;
    if(P.x==Q.x){if(P.y==Q.y){if(P.y==0)return D_INF;num=mulmod(3,mulmod(P.x,P.x,p),p);den=mulmod(2,P.y,p);}
    else return D_INF;}else{num=((Q.y-P.y)%p+p)%p;den=((Q.x-P.x)%p+p)%p;}
    lam=mulmod(num,modinv(den,p),p);
    long long rx=((mulmod(lam,lam,p)-P.x-Q.x)%p+p)%p,ry=((mulmod(lam,(P.x-rx+p)%p,p)-P.y)%p+p)%p;
    return{rx,ry,false};
}
static DPt D_smul(long long k,DPt P,long long p){
    if(k==0||P.inf)return D_INF;if(k<0){P.y=(p-P.y)%p;k=-k;}
    DPt r=D_INF,t=P;while(k>0){if(k&1)r=D_padd(r,t,p);t=D_padd(t,t,p);k>>=1;}return r;
}
// find_point — m2_ec_detrended.cpp:67-77, verbatim
static DPt D_find_point(long long DD, long long p) {
    for(long long x=1;x<p&&x<1000;x++){
        long long rhs=((mulmod(mulmod(x,x,p),x,p)+DD)%p+p)%p;
        if(rhs==0)continue;
        if(powmod(rhs,(p-1)/2,p)==1){
            long long y=D_sqrt_mod(rhs,p);
            if(y>=0&&mulmod(y,y,p)==rhs)return{x,y,false};
        }
    }
    return D_INF;
}
// compute_ap — m2_ec_detrended.cpp:79-89. `why`,`st`,`nr_out`,`px_out` sao diagnostico.
static int D_compute_ap(int p, int *why, int st[2], int *nr_out, long long *px_out) {
    *why = W_OK; st[0]=st[1]=0; *nr_out=-1; *px_out=-1;
    if(p==2||p==3){ *why=W_SMALL; return 0; }
    if(p%3==2){ *why=W_INERT; return 0; }
    if((27LL*D*D)%p==0){ *why=W_BADRED; return 0; }
    int s,t; if(!D_eisenstein(p,s,t)){ *why=W_DECOMP_FAIL; return 0; }
    st[0]=s; st[1]=t;
    int c[6]={2*s+t,-(2*s+t),s+2*t,-(s+2*t),t-s,-(t-s)};
    int u[6];int nc=0;
    for(int i=0;i<6;i++){bool d=false;for(int j=0;j<nc;j++)if(u[j]==c[i]){d=true;break;}if(!d&&c[i]!=0)u[nc++]=c[i];}
    DPt P=D_find_point(D,p); if(P.inf){ *why=W_POINT_FAIL; return 0; }
    *px_out = P.x;
    int res[6];int nr=0;
    for(int i=0;i<nc;i++){long long N=(long long)p+1-u[i];DPt Q=D_smul(N,P,p);if(Q.inf)res[nr++]=u[i];}
    *nr_out = nr;
    if(nr>=1){ *why=(res[0]==0)?W_ZERO_OK:W_OK; return res[0]; }
    *why=W_NO_CAND; return 0;
}

// ================================================================ ORACULO DE REFERENCIA
// a_p = -(soma_{x=0}^{p-1} chi(x^3+D)), chi = simbolo de Legendre.
// Sai da definicao de #E(F_p) = 1 + soma_x (1 + chi(x^3+D)); nao usa nenhuma
// das duas implementacoes, nem a decomposicao de Eisenstein.
static vector<char> qrbuf;
static int ref_ap(long long p) {
    qrbuf.assign((size_t)p, 0);
    for (long long i = 1; i <= (p - 1) / 2; i++) qrbuf[(size_t)((i * i) % p)] = 1;
    long long acc = 0;
    for (long long x = 0; x < p; x++) {
        long long v = ((x * x) % p) * x % p; v = (v + D) % p;
        if (v == 0) continue;
        acc += qrbuf[(size_t)v] ? 1 : -1;
    }
    return (int)(-acc);
}

// ================================================================ MAIN
int main(int argc, char** argv) {
    const long long MAXP    = (argc > 1) ? atoll(argv[1]) : 1000000LL;
    const long long REF_MAX = (argc > 2) ? atoll(argv[2]) : 100000LL;
    const long long ORA_MAX = (argc > 3) ? atoll(argv[3]) : MAXP;   // T-092: teto do oraculo na Fase 2
    const bool ora_full = (ORA_MAX >= MAXP);                        // T-092
    auto T0 = chrono::high_resolution_clock::now();

    printf("=== T-091 - divergencia entre os dois motores de a_p ===\n");
    printf("faixa: p <= %lld   |   oraculo de referencia ate p <= %lld\n", MAXP, REF_MAX);
    printf("oraculo na Fase 2: %s (ORA_MAX = %lld)\n\n", ora_full ? "LIGADO na faixa inteira" : "DESLIGADO acima de ORA_MAX - a Fase 4 NAO sera medida", ORA_MAX);

    // ---------------- FASE 0: ground truth do crivo (papel agente-cientifico, secao 3)
    printf("-- Fase 0: verificacao contra tabela conhecida --\n");
    vector<char> comp((size_t)MAXP + 1, 0);
    for (long long i = 2; i * i <= MAXP; i++) if (!comp[(size_t)i]) for (long long j = i * i; j <= MAXP; j += i) comp[(size_t)j] = 1;
    vector<long long> primes;
    long long pi4 = 0, pi5 = 0, pi6 = 0, pi7 = 0;
    for (long long i = 2; i <= MAXP; i++) if (!comp[(size_t)i]) {
        primes.push_back(i);
        if (i <= 10000) pi4++;
        if (i <= 100000) pi5++;
        if (i <= 1000000) pi6++;
        if (i <= 10000000) pi7++;
    }
    struct GT { const char* nm; long long got, want, need; };
    GT gts[4] = { {"pi(10^4)", pi4, 1229, 10000}, {"pi(10^5)", pi5, 9592, 100000}, {"pi(10^6)", pi6, 78498, 1000000}, {"pi(10^7)", pi7, 664579, 10000000} };
    int gt_fail = 0;
    for (int i = 0; i < 4; i++) {
        if (MAXP < gts[i].need) { printf("   %-10s  n/a (fora da faixa rodada)\n", gts[i].nm); continue; }
        bool ok = gts[i].got == gts[i].want;
        if (!ok) gt_fail++;
        printf("   %-10s  obtido %-9lld  tabelado %-9lld  %s\n", gts[i].nm, gts[i].got, gts[i].want, ok ? "OK" : "FALHOU");
    }
    if (gt_fail) { printf("\n   GROUND TRUTH FALHOU - nenhum resultado deste programa vale. Abortando.\n"); return 1; }
    printf("   crivo conferido. %lld primos em [2,%lld]\n\n", (long long)primes.size(), MAXP);

    // ---------------- FASE 1: oraculo x cada motor, na subfaixa de referencia
    printf("-- Fase 1: oraculo independente (contagem de pontos por definicao) --\n");
    long long ref_n = 0, ref_f_wrong = 0, ref_d_wrong = 0, ref_both_wrong = 0;
    long long ref_f_missed_c1 = 0; // fast errou E o a_p verdadeiro era c[1] = -(2s+t)
    long long ref_f_zero_but_nonzero = 0, ref_d_zero_but_nonzero = 0;
    for (size_t i = 0; i < primes.size(); i++) {
        long long p = primes[i];
        if (p > REF_MAX) break;
        if (p == 2 || p == 3 || p == 7) continue; // curva singular mod p
        int r = ref_ap(p);
        int wf, wd, stf[2], std_[2], cf[6], na, mk, idev, nr; long long px;
        int af = F_compute_ap(p, &wf, stf, cf, &na, &mk, &idev);
        int ad = D_compute_ap((int)p, &wd, std_, &nr, &px);
        ref_n++;
        bool bf = (af != r), bd = (ad != r);
        if (bf) ref_f_wrong++;
        if (bd) ref_d_wrong++;
        if (bf && bd) ref_both_wrong++;
        if (af == 0 && r != 0) ref_f_zero_but_nonzero++;
        if (ad == 0 && r != 0) ref_d_zero_but_nonzero++;
        if (bf && r == cf[1] && cf[1] != 0) ref_f_missed_c1++;
        // anomalia: erro de FAST que o pulo de c[1] NAO explica
        if (bf && !(r == cf[1] && cf[1] != 0))
            printf("   [!] FAST != oraculo em p=%lld e NAO e o pulo de c[1] : ap_fast=%d ap_ref=%d c[]={%d,%d,%d,%d,%d,%d} (s,t)=(%d,%d) n_anula=%d idx_dev=%d caminho=%s\n",
                   p, af, r, cf[0], cf[1], cf[2], cf[3], cf[4], cf[5], stf[0], stf[1], na, idev, WHY_NAME[wf]);
        // anomalia: DETRENDED errando o oraculo e caso raro; imprime todos
        if (bd && ref_d_wrong <= 40)
            printf("   [!] DETRENDED != oraculo em p=%lld : ap_det=%d  ap_ref=%d  ap_fast=%d  (s,t)=(%d,%d) nr=%d Px=%lld caminho=%s\n",
                   p, ad, r, af, std_[0], std_[1], nr, px, WHY_NAME[wd]);
        // anomalia: os dois nao-zero e diferentes
        if (af != ad && af != 0 && ad != 0)
            printf("   [!] balde-1 em p=%lld : ap_fast=%d  ap_det=%d  ap_ref=%d  n_anula_fast=%d nr_det=%d\n",
                   p, af, ad, r, na, nr);
    }
    printf("   primos testados contra o oraculo: %lld  (2, 3 e 7 excluidos: curva singular)\n", ref_n);
    printf("   motor FAST      discorda do oraculo em %lld primos  (fracao %.6f)\n", ref_f_wrong, ref_n ? (double)ref_f_wrong / ref_n : 0.0);
    printf("   motor DETRENDED discorda do oraculo em %lld primos  (fracao %.6f)\n", ref_d_wrong, ref_n ? (double)ref_d_wrong / ref_n : 0.0);
    printf("   os dois errados no mesmo primo: %lld\n", ref_both_wrong);
    printf("   devolveu 0 onde o a_p verdadeiro NAO e 0:  FAST %lld   DETRENDED %lld\n", ref_f_zero_but_nonzero, ref_d_zero_but_nonzero);
    printf("   dos erros de FAST, quantos tinham a_p verdadeiro == c[1] = -(2s+t): %lld\n\n", ref_f_missed_c1);

    // ---------------- FASE 2: divergencia sobre a faixa inteira
    printf("-- Fase 2: divergencia FAST x DETRENDED em p <= %lld --\n", MAXP);
    FILE* csv = fopen("divergencias.csv", "w");
    fprintf(csv, "p,ap_fast,why_fast,s_fast,t_fast,ap_det,why_det,s_det,t_det,balde,n_anula_fast,nr_det\n");

    long long n_tot = 0, n_igual = 0;
    long long b1 = 0, b2 = 0, b3 = 0;             // baldes pedidos pela montagem
    long long whyF[8] = {0}, whyD[8] = {0};
    long long hasse_f = 0, hasse_d = 0;
    long long multi_f = 0, multi_d = 0;           // >1 candidato anula
    long long st_diff = 0;                        // (s,t) diferente entre os motores
    double S_f = 0, S_d = 0, S_r = 0;
    long long ncsv = 0;
    // Fase 4 embutida: mu do ORACULO sobre a MESMA faixa.
    // O oraculo so e chamado onde algum dos dois motores PODE errar:
    //   - os dois discordam, ou
    //   - mais de um candidato anulou o ponto em algum dos dois (na>1 ou nr>1).
    // Onde os dois concordam E exatamente um candidato anulou, esse candidato e
    // o a_p verdadeiro: o verdadeiro esta na lista e anula, e e o unico que anula.
    // A subfaixa da Fase 1 testa essa premissa de fato — os 4 erros de DETRENDED
    // ali tem todos nr=2, e nenhum tem nr=1.
    long long n_oraculo = 0, n_ora_det_errou = 0, n_ora_fast_errou = 0;

    for (size_t i = 0; i < primes.size(); i++) {
        long long p = primes[i];
        int wf, wd, stf[2], std_[2], cf[6], na, mk, idev, nr; long long px;
        int af = F_compute_ap(p, &wf, stf, cf, &na, &mk, &idev);
        int ad = D_compute_ap((int)p, &wd, std_, &nr, &px);
        n_tot++; whyF[wf]++; whyD[wd]++;
        S_f += af / sqrt((double)p);
        S_d += ad / sqrt((double)p);
        if ((double)llabs(af) > 2.0 * sqrt((double)p)) hasse_f++;
        if ((double)llabs(ad) > 2.0 * sqrt((double)p)) hasse_d++;
        if (na > 1) multi_f++;
        if (nr > 1) multi_d++;
        if (stf[0] || stf[1]) { if (std_[0] || std_[1]) { if (stf[0] != std_[0] || stf[1] != std_[1]) st_diff++; } }

        int ar;
        if (ora_full) {                                              // T-092: bloco identico ao congelado
            if (af != ad || na > 1 || nr > 1) { ar = ref_ap(p); n_oraculo++; if (ar != ad) n_ora_det_errou++; if (ar != af) n_ora_fast_errou++; }
            else ar = ad;
            S_r += ar / sqrt((double)p);
        }                                                            // T-092: senao S_r nao e acumulado

        int balde = 0;
        if (af == ad) { n_igual++; }
        else if (af != 0 && ad != 0) { balde = 1; b1++; }
        else { balde = 2; b2++; }
        // balde 3: os dois devolvem zero, por caminhos diferentes
        if (af == 0 && ad == 0 && wf != wd) { balde = 3; b3++; }

        if (balde != 0) {
            ncsv++;
            fprintf(csv, "%lld,%d,%s,%d,%d,%d,%s,%d,%d,%d,%d,%d\n",
                    p, af, WHY_NAME[wf], stf[0], stf[1], ad, WHY_NAME[wd], std_[0], std_[1], balde, na, nr);
        }
    }
    fclose(csv);

    printf("   primos processados: %lld\n", n_tot);
    printf("   concordam (mesmo inteiro devolvido): %lld\n", n_igual);
    printf("   DIVERGEM (inteiro devolvido diferente): %lld   fracao %.6f\n\n", n_tot - n_igual, (double)(n_tot - n_igual) / n_tot);
    printf("   balde 1 - os dois nao-zero e diferentes ............. %lld\n", b1);
    printf("   balde 2 - um devolve zero e o outro nao ............. %lld\n", b2);
    printf("   balde 3 - os dois devolvem zero por caminhos difs ... %lld\n", b3);
    printf("   (baldes 1 e 2 somam a divergencia de VALOR; o balde 3 nao entra nela,\n");
    printf("    porque o inteiro impresso e o mesmo - e divergencia de SIGNIFICADO)\n\n");

    printf("   anatomia dos retornos, por caminho:\n");
    printf("   %-20s %12s %12s\n", "caminho", "FAST", "DETRENDED");
    for (int i = 0; i < 8; i++) printf("   %-20s %12lld %12lld\n", WHY_NAME[i], whyF[i], whyD[i]);
    long long fail_f = whyF[W_SMALL] + whyF[W_BADRED] + whyF[W_DECOMP_FAIL] + whyF[W_POINT_FAIL] + whyF[W_NO_CAND];
    long long fail_d = whyD[W_SMALL] + whyD[W_BADRED] + whyD[W_DECOMP_FAIL] + whyD[W_POINT_FAIL] + whyD[W_NO_CAND];
    printf("\n   soma dos 5 caminhos de FALHA de OP-288 (exclui inerte e ok):\n");
    printf("     FAST      %lld\n     DETRENDED %lld\n\n", fail_f, fail_d);

    printf("   violacoes de Hasse (|a_p| > 2*sqrt(p)):  FAST %lld   DETRENDED %lld\n", hasse_f, hasse_d);
    printf("   primos com >1 candidato anulando o ponto: FAST %lld   DETRENDED %lld\n", multi_f, multi_d);
    printf("   primos em que (s,t) difere entre os motores: %lld\n\n", st_diff);

    // ---------------- FASE 3: quanto isso move mu
    double mu_f = S_f / (double)n_tot, mu_d = S_d / (double)n_tot;
    printf("-- Fase 3: efeito em mu = media de a_p/sqrt(p) sobre p <= %lld --\n", MAXP);
    printf("   denominador (todos os primos da faixa): %lld\n", n_tot);
    printf("   S2_fast      = %.6f      mu_fast      = %.8f\n", S_f, mu_f);
    printf("   S2_detrended = %.6f      mu_detrended = %.8f\n", S_d, mu_d);
    printf("   diferenca absoluta   mu_det - mu_fast = %.8f\n", mu_d - mu_f);
    printf("   diferenca relativa   (mu_det-mu_fast)/|mu_fast| = %.6f\n", (mu_f != 0) ? (mu_d - mu_f) / fabs(mu_f) : 0.0);
    printf("   drift total mu*pi(X):  fast %.4f   detrended %.4f   dif %.4f\n",
           mu_f * n_tot, mu_d * n_tot, (mu_d - mu_f) * n_tot);
    printf("   ruido esperado sqrt(pi(X)) = %.4f\n", sqrt((double)n_tot));
    printf("   |dif de drift| / sqrt(pi(X)) = %.6f\n\n", fabs((mu_d - mu_f) * n_tot) / sqrt((double)n_tot));

    // ---------------- FASE 4: mu contra o oraculo, na mesma faixa
    if (!ora_full) {                                                 // T-092
        printf("-- Fase 4: NAO MEDIDA nesta rodada --\n");
        printf("   o oraculo da Fase 2 foi desligado (ORA_MAX = %lld < MAXP = %lld).\n", ORA_MAX, MAXP);
        printf("   mu_oraculo, o erro de drift contra ground truth e a contagem de erros\n");
        printf("   de cada motor contra o oraculo NAO foram medidos em p <= %lld.\n", MAXP);
        printf("   Nenhuma coluna da Fase 4 desta rodada e comparavel com a de 10^6.\n\n");
        printf("   linhas gravadas em divergencias.csv: %lld\n", ncsv);
        printf("\ntempo total: %.1fs\n", chrono::duration<double>(chrono::high_resolution_clock::now() - T0).count());
        return 0;
    }
    double mu_r = S_r / (double)n_tot;
    printf("-- Fase 4: mu do ORACULO sobre a mesma faixa (ground truth) --\n");
    printf("   primos em que o oraculo foi chamado: %lld de %lld\n", n_oraculo, n_tot);
    printf("   (chamado onde os dois discordam, ou onde >1 candidato anulou o ponto)\n");
    printf("   nesses, DETRENDED errou %lld   FAST errou %lld\n", n_ora_det_errou, n_ora_fast_errou);
    printf("   S2_oraculo   = %.6f      mu_oraculo   = %.8f\n", S_r, mu_r);
    printf("   mu_fast      - mu_oraculo = %+.8f   (relativo %+.6f)\n", mu_f - mu_r, (mu_r != 0) ? (mu_f - mu_r) / fabs(mu_r) : 0.0);
    printf("   mu_detrended - mu_oraculo = %+.8f   (relativo %+.6f)\n", mu_d - mu_r, (mu_r != 0) ? (mu_d - mu_r) / fabs(mu_r) : 0.0);
    printf("   drift total mu*pi(X) oraculo = %.4f\n", mu_r * n_tot);
    printf("   erro de drift de FAST      / sqrt(pi(X)) = %.6f\n", fabs((mu_f - mu_r) * n_tot) / sqrt((double)n_tot));
    printf("   erro de drift de DETRENDED / sqrt(pi(X)) = %.6f\n\n", fabs((mu_d - mu_r) * n_tot) / sqrt((double)n_tot));

    printf("   linhas gravadas em divergencias.csv: %lld\n", ncsv);
    printf("\ntempo total: %.1fs\n", chrono::duration<double>(chrono::high_resolution_clock::now() - T0).count());
    return 0;
}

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
atualizado_em: 2026-08-24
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

O residuo segue dos dois controles de nulidade de §8:
`residuo = (grade - baseline) + (amostras - ambas)` por identidade. Com os dois nulos na
resolucao do instrumento, nao sobra espaco para termo de interacao acima de `~2e-9`; e nesse
sentido que a explicacao de `T-090` para o `6 != 4` permanece sustentada.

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

A resolucao real sai da curvatura da bacia. Ajustei
`CV = c*(alpha-alpha_min)^2 + ...` por minimos quadrados numa janela comum de
`±1.250312578145e-4` em `alpha`, centrada na amostra de `tabelas/curva_cv.txt` mais proxima
do minimo refinado. O recorte tem 201 pontos nas variantes de passo `2.500625e-4`
(`baseline`, `amostras`) e 187 nas de passo `2.667556e-4` (`grade`, `ambas`). Tomei o ruido
de arredondamento como `delta ~ eps*CV`, com `eps = 2.220446049250313e-16`.

Comando executado na raiz do repositorio; ele imprime, por variante, a contagem do recorte,
`c`, `delta` e `sqrt(delta/c)` que aparecem na tabela:

    python -c 'import re,pathlib,numpy as np,math; p=pathlib.Path("research/tarefas/T-093/outbox/tabelas/curva_cv.txt"); C={"baseline":.393412647283,"grade":.393412648962,"amostras":.393911637180,"ambas":.393911636808}; D={}; k=None; exec(compile("for l in p.read_text(encoding=\"utf-8\").splitlines():\n m=re.match(r\"^#+ variante: (\\w+)\",l)\n if m: k=m.group(1); D[k]=[]\n m=re.search(r\"CURVA_CV\\s+[+-]?\\d+\\s+(\\S+)\\s+(\\S+)\",l)\n if m and k: D[k].append((float(m.group(1)),float(m.group(2))))","<parse>","exec")); h=1.250312578145e-4; exec(compile("for k,v in D.items():\n q=min(v,key=lambda z:abs(z[0]-C[k]))[0]\n w=[(a,y) for a,y in v if abs(a-q)<=h+1e-15]\n c=np.polyfit([a-C[k] for a,y in w],[y for a,y in w],2)[0]\n delta=np.finfo(float).eps*min(y for a,y in v)\n print(k,len(w),f\"{c:.6e}\",f\"{delta:.3e}\",f\"{math.sqrt(delta/c):.3e}\")","<fit>","exec"))'

| variante | curvatura `c` | `delta` | resolucao esperada `sqrt(delta/c)` |
|---|---|---|---|
| `baseline` | `5.876944e+1` | `1.503e-16` | `1.599e-9` |
| `grade` | `5.876924e+1` | `1.503e-16` | `1.599e-9` |
| `amostras` | `5.863840e+1` | `1.523e-16` | `1.612e-9` |
| `ambas` | `5.863892e+1` | `1.523e-16` | `1.612e-9` |

Contra isso, ha duas separacoes independentes entre pares que **deveriam** dar zero:

| par | separacao medida |
|---|---|
| `baseline` vs `grade` | `1.679e-9` |
| `amostras` vs `ambas` | `3.720e-10` |

A discordancia `2.051e-9` entre as leituras 1 e 2 da troca B e a soma dessas duas separacoes,
nao uma terceira observacao independente. Previsao derivada `1.6e-9`, observado nas duas
separacoes independentes `0.4e-9` a `1.7e-9`. **A resolucao do instrumento e `~2e-9`**, e e
essa a barra que acompanha `+4.98989e-4`. Todo digito que eu publico alem do nono decimal e
ruido.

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
   as duas separacoes independentes medidas caem entre `0.4e-9` e `1.7e-9`; a discordancia
   `2.051e-9` e a soma delas por identidade. **Fenomeno, nao bug:** 60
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

## research/tarefas/T-093/outbox/codigo/refinar-minimizador.sh

#!/usr/bin/env bash
# T-093 — refinar o minimizador de theta abaixo do passo da grade.
#
# Reescrito a partir da ordem de passos de outbox/codigo/decompor-separacao.sh
# de T-090, transcrita em bundle/instrucoes.md (o .sh original nao pode ser
# congelado no bundle: montar-contexto.js so resolve fonte com front matter,
# OP-174). Passos, na ordem: sha256 do fonte congelado -> aplica o patch do
# refinamento -> copia -> sed de cada troca -> GREP DE VERIFICACAO de cada sed
# -> sed de MAX_P para a escala -> compila com a linha do cabecalho do fonte
# -> roda, com o digest da copia editada no topo da saida.
#
# O passo do grep e o que impede sed silencioso (sed que nao casou e sai 0).
#
# Uso: refinar-minimizador.sh <fonte-congelado.cpp> <patch> <escala> <outdir>
#   escala: 1e6 | 1e9
set -euo pipefail

FONTE="${1:?fonte congelado}"
PATCHF="${2:?patch do refinamento}"
ESCALA="${3:?1e6 ou 1e9}"
OUT="${4:?diretorio de saida}"

SHA_ESPERADO="bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a"

mkdir -p "$OUT"
cd "$OUT"

# --- 1. digest do fonte congelado, ANTES de copiar ---
SHA_FONTE="$(sha256sum "$FONTE" | awk '{print $1}')"
if [ "$SHA_FONTE" != "$SHA_ESPERADO" ]; then
  echo "ABORTA: sha256 do fonte ($SHA_FONTE) nao confere com prova-contexto.md ($SHA_ESPERADO)" >&2
  exit 1
fi
echo "  fonte congelado OK: $SHA_FONTE"

# --- 2. aplica o patch do refinamento ---
cp "$FONTE" refinado_base.cpp
patch --quiet refinado_base.cpp < "$PATCHF"
SHA_REF="$(sha256sum refinado_base.cpp | awk '{print $1}')"
echo "  refinado_base.cpp: $SHA_REF"

# grep de verificacao do proprio refinamento: as tres marcas tem de existir
for marca in 'auto cv_at' 'struct ThetaRes' 'CURVA_CV_HEADER'; do
  if ! grep -qF -- "$marca" refinado_base.cpp; then
    echo "ABORTA: patch nao pegou, marca ausente: $marca" >&2; exit 1
  fi
done
# e a impressao ampliada tem de ter substituido as quatro linhas de %.4f
if grep -qF -- '%.4f    %.4f' refinado_base.cpp; then
  echo "ABORTA: sobrou printf %.4f no bloco de theta" >&2; exit 1
fi

# --- funcoes de troca, cada uma com sed + grep de verificacao ---
# As duas constantes da troca B andam JUNTAS: trocar so a primeira produziria
# 1000 alvos sobre 999/1199 do intervalo logaritmico (teto perto de 10^7.9),
# que e uma terceira alteracao inexistente nos dois programas.
aplica_A() { # grade de busca em alpha: logdetrend:261-262 -> fast:273-274
  local f="$1"
  sed -i 's/ti<4000/ti<3000/'                                     "$f"
  sed -i 's|alpha=-0\.3+1\.0\*ti/3999\.0|alpha=-0.2+0.8*ti/2999.0|' "$f"
  grep -qF -- 'ti<3000'                   "$f" || { echo "ABORTA: troca A (ti) nao pegou em $f" >&2; exit 1; }
  grep -qF -- 'alpha=-0.2+0.8*ti/2999.0'  "$f" || { echo "ABORTA: troca A (alpha) nao pegou em $f" >&2; exit 1; }
  if grep -qF -- 'ti<4000' "$f"; then echo "ABORTA: troca A (ti) deixou residuo em $f" >&2; exit 1; fi
  if grep -qF -- '3999.0' "$f"; then echo "ABORTA: troca A (alpha) deixou residuo em $f" >&2; exit 1; fi
  echo "    troca A aplicada e verificada"
}
aplica_B() { # numero de alvos de amostragem: logdetrend:157-158 -> fast:149-150
  local f="$1"
  sed -i 's/i<1200/i<1000/'         "$f"
  sed -i 's|\*i/1199\.0|*i/999.0|'  "$f"
  grep -qF -- 'i<1000'    "$f" || { echo "ABORTA: troca B (i) nao pegou em $f" >&2; exit 1; }
  grep -qF -- '*i/999.0'  "$f" || { echo "ABORTA: troca B (alvos) nao pegou em $f" >&2; exit 1; }
  if grep -qF -- 'i<1200' "$f"; then echo "ABORTA: troca B (i) deixou residuo em $f" >&2; exit 1; fi
  if grep -qF -- '1199.0' "$f"; then echo "ABORTA: troca B (alvos) deixou residuo em $f" >&2; exit 1; fi
  echo "    troca B aplicada e verificada"
}
aplica_escala() { # MAX_P e constante de compilacao (logdetrend:138)
  local f="$1"
  if [ "$ESCALA" = "1e6" ]; then
    sed -i 's/const i64 MAX_P=1000000000LL/const i64 MAX_P=1000000LL/' "$f"
    grep -qF -- 'const i64 MAX_P=1000000LL' "$f" || { echo "ABORTA: MAX_P nao pegou em $f" >&2; exit 1; }
    echo "    MAX_P=1e6 aplicado e verificado"
  else
    grep -qF -- 'const i64 MAX_P=1000000000LL' "$f" || { echo "ABORTA: MAX_P de 1e9 ausente em $f" >&2; exit 1; }
    echo "    MAX_P=1e9 (sem edicao) verificado"
  fi
}

prepara() { # prepara <nome> <A?> <B?> — sed + grep de verificacao + compilacao
  local nome="$1" usaA="$2" usaB="$3"
  local src="v_${nome}.cpp" bin="v_${nome}.exe"
  echo "  == prepara $nome (A=$usaA B=$usaB escala=$ESCALA) =="
  cp refinado_base.cpp "$src"
  if [ "$usaA" = "sim" ]; then aplica_A "$src"; fi
  if [ "$usaB" = "sim" ]; then aplica_B "$src"; fi
  aplica_escala "$src"
  local sha; sha="$(sha256sum "$src" | awk '{print $1}')"
  echo "$sha" > "sha_${nome}.txt"
  # linha de compilacao do cabecalho do proprio fonte (m2_ec_logdetrend.cpp:11)
  g++ -O3 -march=native -std=c++17 -o "$bin" "$src" -lm
  echo "    copia editada: $sha"
}

executa() { # executa <nome> <A?> <B?>
  local nome="$1" usaA="$2" usaB="$3"
  local src="v_${nome}.cpp" bin="v_${nome}.exe" out="saida_${nome}.txt"
  local sha; sha="$(cat "sha_${nome}.txt")"
  {
    echo "# T-093 corrida: $nome"
    echo "# escala: $ESCALA   troca A: $usaA   troca B: $usaB"
    echo "# fonte congelado:  $SHA_FONTE"
    echo "# refinado_base:    $SHA_REF"
    echo "# copia editada:    $sha"
    echo "# compilacao: g++ -O3 -march=native -std=c++17 -o $bin $src -lm"
    echo "#"
  } > "$out"
  "./$bin" >> "$out" 2>/dev/null
  echo "  == $nome pronto -> $out =="
}

prepara baseline nao nao
prepara grade    sim nao
prepara amostras nao sim
prepara ambas    sim sim

# T-090 mediu 2754,2s a 2758,0s por corrida de 10^9, cinco simultaneas em nucleos
# distintos sem penalidade aparente (programa monothread). Quatro corridas em
# paralelo numa maquina de 12 nucleos: mesma condicao.
if [ "${PARALELO:-nao}" = "sim" ]; then
  executa baseline nao nao &
  executa grade    sim nao &
  executa amostras nao sim &
  executa ambas    sim sim &
  wait
else
  executa baseline nao nao
  executa grade    sim nao
  executa amostras nao sim
  executa ambas    sim sim
fi

## research/tarefas/T-094/outbox/codigo/medir-terceira-escala.sh

#!/usr/bin/env bash
# T-094 — medir `ambas - baseline` refinado numa terceira escala (10^7), e opcionalmente 10^8.
# Ordem de passos herdada de T-093:resultado §2, transcrita no bundle de T-094.
# Uso: medir-terceira-escala.sh <MAX_P_novo> <sufixo> <variante...>
#   ex: medir-terceira-escala.sh 10000000 1e7 baseline grade amostras ambas
#
# Escreve build/ e saidas em $WORK (scratchpad); os artefatos finais sao copiados
# para outbox/ por quem chama.
set -euo pipefail

SRC_FROZEN="${SRC_FROZEN:?defina SRC_FROZEN=<caminho do fonte congelado>}"
PATCH="${PATCH:?defina PATCH=<caminho de find_theta_refinado.patch>}"
WORK="${WORK:?defina WORK=<diretorio de trabalho>}"
DIGEST_ESPERADO=bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a

MAXP_NOVO="$1"; SUF="$2"; shift 2
VARIANTES=("$@")

mkdir -p "$WORK"

# ---- passo 1: sha256 do fonte congelado, abortando se nao conferir ----
D=$(sha256sum "$SRC_FROZEN" | awk '{print $1}')
echo "[1] sha256(fonte congelado) = $D"
[ "$D" = "$DIGEST_ESPERADO" ] || { echo "ABORTA: digest do fonte nao confere"; exit 1; }

# ---- passo 2: aplica o patch de find_theta ----
cp "$SRC_FROZEN" "$WORK/m2_ec_logdetrend.cpp"
patch --no-backup-if-mismatch -s "$WORK/m2_ec_logdetrend.cpp" < "$PATCH"
echo "[2] patch aplicado"

# ---- passo 3: grep de verificacao de que o patch pegou ----
BASE="$WORK/m2_ec_logdetrend.cpp"
for m in 'cv_at' 'SATURADO-NAO-REFINADO' 'CURVA_CV_HEADER'; do
  n=$(grep -cF "$m" "$BASE") || n=0
  [ "$n" -ge 1 ] || { echo "ABORTA: marca ausente apos patch: $m"; exit 1; }
  echo "[3] marca presente: $m ($n ocorrencias)"
done
n4=$(grep -n 'printf' "$BASE" | grep -F '%.4f' | grep -Ec 'theta|RAW|LINEAR|LOG' || true)
[ "${n4:-0}" -eq 0 ] || { echo "ABORTA: printf %.4f sobreviveu no bloco de theta"; exit 1; }
echo "[3] nenhum printf %.4f sobrevivente no bloco de theta"

# ---- passos 4-7: copia por variante, sed das trocas e do MAX_P, com grep nos dois sentidos ----
verifica() { # arquivo, novo (fixo, tem de existir), antigo (fixo, tem de sumir)
  local f="$1" novo="$2" antigo="$3"
  local a b
  a=$(grep -cF "$novo"   "$f" || true)
  b=$(grep -cF "$antigo" "$f" || true)
  [ "$a" -ge 1 ] || { echo "ABORTA: constante nova ausente: $novo"; exit 1; }
  [ "$b" -eq 0 ] || { echo "ABORTA: constante antiga sobreviveu ($b): $antigo"; exit 1; }
  echo "    ok: '$novo' presente, '$antigo' ausente"
}

for V in "${VARIANTES[@]}"; do
  F="$WORK/m2_${V}_${SUF}.cpp"
  cp "$BASE" "$F"
  echo "[4] variante $V -> $F"

  case "$V" in
    grade|ambas)  # troca A — grade de busca em alpha (m2_ec_fast.cpp:273-274)
      sed -i 's/ti<4000/ti<3000/'                                     "$F"
      sed -i 's/alpha=-0\.3+1\.0\*ti\/3999\.0/alpha=-0.2+0.8*ti\/2999.0/' "$F"
      echo "[5] troca A aplicada em $V"
      verifica "$F" 'ti<3000'                    'ti<4000'
      verifica "$F" 'alpha=-0.2+0.8*ti/2999.0'   'alpha=-0.3+1.0*ti/3999.0'
      ;;
  esac
  case "$V" in
    amostras|ambas)  # troca B — numero de alvos de amostragem (m2_ec_fast.cpp:149-150)
      sed -i 's/i<1200/i<1000/'         "$F"
      sed -i 's/\*i\/1199\.0/*i\/999.0/' "$F"
      echo "[5] troca B aplicada em $V"
      verifica "$F" 'i<1000'    'i<1200'
      verifica "$F" '*i/999.0'  '*i/1199.0'
      ;;
  esac

  # ---- passo 7: MAX_P ----
  sed -i "s/MAX_P=1000000000LL/MAX_P=${MAXP_NOVO}LL/" "$F"
  echo "[7] MAX_P -> ${MAXP_NOVO}LL em $V"
  verifica "$F" "MAX_P=${MAXP_NOVO}LL" 'MAX_P=1000000000LL'

  # ---- passo 8: compilacao (linha do cabecalho do proprio fonte, :11) ----
  g++ -O3 -march=native -std=c++17 -o "$WORK/m2log_${V}_${SUF}" "$F" -lm
  echo "[8] compilado: m2log_${V}_${SUF}"
done

# ---- passo 9: execucao, com os digests no topo da saida ----
for V in "${VARIANTES[@]}"; do
  F="$WORK/m2_${V}_${SUF}.cpp"
  OUT="$WORK/saida_${V}_${SUF}.txt"
  {
    echo "# T-094 variante=$V escala=$SUF MAX_P=${MAXP_NOVO}LL"
    echo "# sha256(fonte congelado original) = $(sha256sum "$SRC_FROZEN" | awk '{print $1}')"
    echo "# sha256(copia editada compilada)  = $(sha256sum "$F"          | awk '{print $1}')"
    echo "# g++: $(g++ --version | head -1)"
    echo "# linha de compilacao: g++ -O3 -march=native -std=c++17 -o m2log <fonte> -lm"
  } > "$OUT"
  S=$(date +%s.%N)
  "$WORK/m2log_${V}_${SUF}" >> "$OUT" 2>&1
  E=$(date +%s.%N)
  echo "# tempo_de_parede_s = $(awk -v s="$S" -v e="$E" 'BEGIN{printf "%.1f", e-s}')" >> "$OUT"
  echo "[9] $V $SUF concluida em $(awk -v s="$S" -v e="$E" 'BEGIN{printf "%.1f", e-s}')s -> $OUT"
done

## research/tarefas/T-096/outbox/resultado.md

---
id: T-096:resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-096
ator: agente-1
estado_execucao: passou
rigor_alcancado: R2
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# T-096 — resultado

## 0. Resposta em uma linha

**O criterio de morte NAO disparou.** Com `CV` restrito as 4 janelas comuns, `ambas - baseline`
sai da faixa `+/- 1e-5` do valor de janelas livres em **3 das 4 escalas** — a 10^7 por
6.7x a tolerancia, a 10^8 por 342.6x **e com o sinal invertido**, a 10^9 por
82.7x. A unica escala que fica dentro e 10^6, e ela **nao e evidencia**: a 10^6 so ha 4
janelas povoadas, entao `NW_CV=4` e um no-op e a igualdade e por construcao (§5). **A contagem
de janelas explica alguma coisa**, e quanto ela explica esta em §6.

## 1. Classificacao da execucao

| campo | valor |
|---|---|
| estado de execucao | **`passou`** — no sentido de `agente-cientifico.md` §8: a execucao satisfez o criterio pre-registrado, que era um criterio de *morte*, e ele **nao** disparou |
| rigor alcancado | **R2** (§14 item 6 diz por que **nao** declaro R3) |
| o que **nao** significa | `passou` nao e hipotese provada nem claim confirmado. Nao afirmo que a nao-monotonia e artefato da funcao objetivo: afirmo que os quatro pontos restritos **nao reproduzem** os livres, e que portanto a redefinicao da funcao objetivo **nao esta excluida** como causa |
| quem julga | o merito e do `revisor-critico`, a integracao do `revisor-integrador`. Nada aqui foi promovido a claim |

## 2. Hipotese, pre-registrada pelo bundle antes de qualquer corrida

- **Hipotese:** se a nao-monotonia de `ambas - baseline` medida em T-094 vier da *redefinicao da
  funcao objetivo* (o numero de janelas `vv = 4,5,6,7` cresce com a escala), entao fixar a
  funcao objetivo nas 4 janelas comuns as quatro escalas muda a serie, porque os quatro pontos
  passam a vir da mesma funcao;
- **Predicao:** ao rodar `baseline` e `ambas` a 10^6, 10^7, 10^8 e 10^9 com `NW_CV = 4`, a serie
  restrita difere da livre em pelo menos um ponto por mais de `1e-5`;
- **Criterio de sucesso:** nao ha criterio de sucesso pre-registrado — a tarefa e uma medicao de
  separacao, e o que estava pre-registrado era a condicao de morte;
- **Criterio de morte (verbatim de `tarefa.md`):** morre se a separacao restrita as 4 janelas
  comuns reproduzir o padrao de sinal das janelas livres (`+` a 10^6, `-` a 10^7, `-` a 10^8,
  `+` a 10^9) com cada ponto dentro de `1e-5` do valor de janelas livres;
- **Rigor pretendido:** R2.

## 3. Ambiente, e as 13 corridas

Windows 11 Home 10.0.26200, 12 nucleos, `g++.exe (MinGW-W64 x86_64-ucrt-posix-seh, built by
Brecht Sanders, r7) 15.2.0` (comando: `g++ --version | head -1`). Linha de compilacao do
cabecalho do proprio fonte: `g++ -O3 -march=native -std=c++17 -o m2log <copia> -lm`.

Ordem de passos: `outbox/codigo/medir-janelas-comuns.sh`, nove passos na receita de
`T-093:resultado` §2 — digest do fonte congelado (aborta se nao conferir) -> `patch` ->
grep de verificacao do patch -> copia por variante -> `sed` de cada troca -> grep de
verificacao de cada `sed` **nos dois sentidos** -> `sed` de `NW_CV`, tambem nos dois sentidos
-> `sed` de `MAX_P` -> compilacao -> execucao cronometrada com os tres digests no topo da saida.

| bloco | `NW_CV` | corridas | proposito |
|---|---|---|---|
| A | 7 | `baseline` 10^6, `ambas` 10^6, `baseline` 10^7 | controle de reproducao (§4) |
| B | 4 | `baseline` e `ambas` a 10^6, 10^7, 10^8, 10^9 | o produto (§6) |
| C | 4 | `grade` 10^7, `amostras` 10^7 | os dois nulos (§8) |

`sha256` do fonte congelado, conferido pelo passo 1 antes de **cada** uma das 13 compilacoes:
`bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a` — bate com
`prova-contexto.md`. Alem disso conferi as **53** fontes do bundle contra `prova-contexto.md`
(comando: `node -e` com `crypto.createHash("sha256")` sobre `bundle/arquivos/`): **53 conferem,
0 divergem, 0 ausentes**.

**O patch reproduz o fonte refinado exatamente.** `sha256` da copia congelada + `patch` e nada
mais: `f35f49b14b25c9c9be2bdcc5bce055fdf92dd2d73a3fe2ec6f84be9238a0ac6a` — **identico** ao
digest que `T-093:resultado` §2.1 publica para a variante `baseline`. O patch foi extraido de
`bundle/instrucoes.md` por `awk` sobre as cercas de codigo, nao transcrito a mao
(`sha256` do patch: `3d5596c998654ffea8c0fe27d194592345b757b613d697960da7d0b26bf19155`).

**A edicao de `NW_CV`, e a prova de que ela toca so a funcao objetivo.** `diff -u` entre
`refinado_base.cpp` e a copia editada por `outbox/codigo/restringir-janelas.sed` da **4 linhas**:
a constante nova, mais os tres lacos de `cv_at`. O laco `wi<NW;wi++` da tabela `M2` de censo
**nao** aparece no diff. Contagens nos dois sentidos, em cada uma das 13 corridas (passo 7 do
script, que aborta se qualquer uma falhar):

| marca | antes | depois | esperado pelo bundle |
|---|---|---|---|
| `w<NW;w++` | 3 | **0** | 0 |
| `w<NW_CV;w++` | 0 | **3** | 3 |
| `wi<NW;wi++` | 1 | **1** | 1 |
| `int NW=7;` | 1 | **1** | 1 |
| `int NW_CV=<n>;` | 0 | **1** | 1 |

O `.sed` anexado reproduz byte a byte a copia que o script produziu (comando: `sed -i -f
restringir-janelas.sed` sobre `refinado_base.cpp` mais o `sed` de `MAX_P`, depois `sha256sum` —
`f3dd6823c0c145933dc6e17156fd78330657a951e3679043ed16ee4b5a53d430` nos dois).

## 4. Ground truth e o controle de reproducao — antes de qualquer `theta` ser lido

**Contagem de primos, lida da linha `Total:` de cada saida:**

| escala | esperado (`agente-cientifico.md` §3) | medido | corridas |
|---|---|---|---|
| 10^6 | `78498` | **`78498`** | 4 |
| 10^7 | `664579` | **`664579`** | 5 |
| 10^8 | `5761455` | **`5761455`** | 2 |
| 10^9 | `50847534` | **`50847534`** | 2 |

Confere nas 13. Nenhuma corrida descartada.

**Bloco A — o controle de reproducao (`NW_CV = 7`).** Este e o passo que autoriza a leitura de
todo o resto: com `NW_CV = 7` a cadeia inteira tem de ser **inerte**.

| quantidade | alvo congelado | medido | acordo |
|---|---|---|---|
| `theta_ref(baseline)` 10^6 | `0.914918165457` (`T-093` §12) | **`0.914918165457`** | **12 digitos** |
| `theta_ref(ambas)` 10^6 | `0.915582044617` (`T-093` §12) | **`0.915582044617`** | **12 digitos** |
| `alpha_refinado` `LINEAR` 10^7 `baseline` | `0.466684837411` (transcrito no bundle) | **`0.466684837411`** | **12 digitos** |

**As tres batem.** A cadeia (patch, `sed` de `NW_CV`, `sed` das trocas, `sed` de `MAX_P`,
compilacao) esta provada inerte quando `NW_CV = 7`, e **toda diferenca do bloco B e da restricao
de janelas**.

**Quarto controle, nao pedido:** `outbox/codigo/curvatura.js`, extraido por `awk` do corpo de
`T-094:resultado` §7, reproduz sobre a minha saida de 10^7 livre os numeros que T-094 publica —
`n = 800`, `c = 2.082281e+1`, `resolucao = 2.915234e-9` — **a todos os digitos publicados**.

## 5. A celula que faltava no acervo, e o no-op de 10^6

O bloco A produz de graca a celula que **nenhum documento do corpus traz**: `ambas - baseline`
a 10^6 com janelas livres, sob `LOG` e `LOGFIT`.

| escala 10^6, janelas livres | valor | estava no acervo? |
|---|---|---|
| `LINEAR` | `+6.638792e-4` | sim (`T-093` §12) — e reproduzo |
| `LOG` | **`+7.628987e-4`** | **nao — novo** |
| `LOGFIT` | **`+5.134359e-3`** | **nao — novo** |

**E a 10^6 a restricao e um no-op, o que reporto antes de interpretar.** O censo (§9) mostra 4
janelas povoadas a 10^6 (`295 / 363 / 363 / 109 / 0 / 0 / 0`), entao os lacos de `cv_at` com `NW_CV = 4` percorrem
exatamente as mesmas janelas que com `NW_CV = 7`. Consequencia medida, e nao inferida: as saidas
`nwcv7` e `nwcv4` de 10^6 sao **bit-identicas** a montante e no censo `M2`
(`outbox/tabelas/saida_diffs.txt`), e os `theta` coincidem a 12 digitos.

**Isso e limitacao do criterio, nao achado meu contra ele:** a clausula 2 do criterio de morte
**nao pode falhar a 10^6**, por construcao. Restam 3 dos 4 pontos com poder de falseamento.
Encaminhado em `outbox/propostas.md`, item 1.

## 6. O produto — a serie restrita, e o veredito do criterio de morte

Todos os `alpha_refinado` lidos da linha `REFINO LINEAR` da saida nomeada; `theta = alpha + 0.5`.
`ambas - baseline` e a diferenca dos `alpha_refinado`, que e igual a diferenca dos `theta`.

| escala | `alpha_ref(baseline)` | `alpha_ref(ambas)` | **restrito** | `sha256` das duas saidas |
|---|---|---|---|---|
| 10^6 | `0.414918165457` | `0.415582044617` | **`+6.638792e-4`** | `b892dde067e925bdd1cfa5a5b2bf16b1ebd9d470f653717530d18b803faf3168` / `2fe7dccd1f5e2d09be170caeb3cc77353e8576006471fa2f9640e0df21345a48` |
| 10^7 | `0.474195881933` | `0.471077861798` | **`-3.118020e-3`** | `04138498a0b73b1b3742bdbba4c71eb4d602276e85a8ca2b57aed20e2dcfa9d4` / `8c17444092993b2d4e2ac182a678bd74c1640a068e291dd5cf687797341ed52b` |
| 10^8 | `0.455760473621` | `0.454167687886` | **`-1.592786e-3`** | `b2faed602aa97d0699b2a1ebc7f7b236ceefab597203c0f34ea284a239cccee4` / `a6efac9de3646e45f16d2e313cc2bde587de5ce141b428262ce4a7141006051c` |
| 10^9 | `0.454876448575` | `0.456202873555` | **`+1.326425e-3`** | `709bf3eeca79f1e46ee72f30c844cab17a0b07446757ddf634730446d4faea45` / `f069647ec13664e538a06c2df20122b4ed997231304372442456d533c708e870` |

`vv` medido do censo (§9) e **4 em todas as 13 corridas** — as 4 janelas comuns tem `n > 0` em
toda escala, logo o ramo `if(vv<4)` **nunca disparou** e nenhum `alpha` foi descartado.

### 6.1 Veredito pela clausula 2 — a numerica, ponto a ponto

| escala | restrito | livre (congelado) | diferenca absoluta | em multiplos de `1e-5` | veredito |
|---|---|---|---|---|---|
| 10^6 | `+6.638792e-4` | `+6.638792e-4` | `4.000001e-11` | `4.0e-6`x | **DENTRO** (no-op, §5) |
| 10^7 | `-3.118020e-3` | `-3.050803e-3` | `6.721714e-5` | `6.7`x | **FORA** |
| 10^8 | `-1.592786e-3` | `+1.833662e-3` | `3.426448e-3` | `342.6`x | **FORA** |
| 10^9 | `+1.326425e-3` | `+4.989895e-4` | `8.274355e-4` | `82.7`x | **FORA** |

**3 pontos fora. Um ja bastaria. O criterio de morte NAO disparou.**

### 6.2 Veredito pela leitura literal do parentese — as duas lado a lado, sem escolher

O bundle mediu, contra seis fontes independentes, que o parentese do criterio da o sinal errado
a 10^8: ele diz `-` e o acervo diz `+1.833662e-3`. **Nao reescrevi o criterio** e nao escolho
qual leitura vale — isso e do `revisor-critico`. As duas, como medidas:

| leitura | o que compara | resultado |
|---|---|---|
| clausula 2 (numerica) | cada ponto restrito contra o livre, tolerancia `1e-5` | **nao dispara** (3 de 4 fora, §6.1) |
| parentese, ao pe da letra | padrao de sinal restrito contra `+ - - +` | ver abaixo |

**A divergencia e o resultado, e nao a resolvo. Ela e mais aguda do que a montagem previa.** O
bundle antecipou que a leitura literal do parentese *"nao pode disparar, porque nenhum dado
produz `-` a 10^8"*. Isso vale para a serie **livre**. Mas o padrao de sinal que medi na serie
**restrita** e `+ - - +` — que e, caractere a caractere, **o padrao que o parentese escreve**:

| serie | padrao (10^6, 10^7, 10^8, 10^9) | igual ao parentese `+ - - +`? |
|---|---|---|
| **restrita, medida aqui** | **`+ - - +`** | **sim** |
| livre, medida no acervo (`LINEAR`) | `+ - + +` | nao |

Entao as duas leituras do parentese **divergem entre si**, e nao apenas do criterio numerico:

- se *"o padrao de sinal das janelas livres"* designa o padrao que as janelas livres de fato tem
  (`+ - + +`, medido e conferido por seis fontes), a serie restrita **nao** o reproduz — nao
  morre;
- se designa o padrao **escrito** no parentese (`+ - - +`), a serie restrita **o reproduz
  exatamente** — e a primeira clausula do criterio estaria satisfeita.

**A clausula 2 desempata, e e a que governa:** ela e numerica, nao tem ambiguidade, e falha em
3 dos 4 pontos (§6.1). Sob **qualquer** das tres leituras o criterio nao chega a disparar,
porque as duas clausulas sao conjuntas (`com`) e a segunda nao se cumpre. **Registro que o
acordo de sinal existe e que ele e coincidencia de glosa, nao evidencia** — quem julga se a
coincidencia significa algo e o `revisor-critico`, nao eu.

## 7. A tabela `ambas - baseline` por modo — o eixo que `RC-T-094` declarou nao controlado

Quatro escalas, tres modos, **duas** configuracoes de janela. Custou zero corrida extra:
`cv_at` e a mesma funcao para os quatro modos. Arquivo:
`outbox/tabelas/tabela_por_modo.txt`.

| escala | modo | **restrito (`NW_CV=4`)** | livre (acervo) | livre (medido aqui, bloco A) |
|---|---|---|---|---|
| 10^6 | `LINEAR` | `+6.638792e-4` | `+6.638792e-4` | `+6.638792e-4` |
| 10^6 | `LOG` | `+7.628987e-4` | *nao medido no acervo* | **`+7.628987e-4`** |
| 10^6 | `LOGFIT` | `+5.134359e-3` | *nao medido no acervo* | **`+5.134359e-3`** |
| 10^7 | `LINEAR` | `-3.118020e-3` | `-3.050803e-3` | — |
| 10^7 | `LOG` | `-5.999175e-5` | `+4.659000e-4` | — |
| 10^7 | `LOGFIT` | `+4.733924e-3` | `+3.173213e-3` | — |
| 10^8 | `LINEAR` | `-1.592786e-3` | `+1.833662e-3` | — |
| 10^8 | `LOG` | `+9.000117e-5` | `-5.635755e-4` | — |
| 10^8 | `LOGFIT` | `+1.982132e-3` | `+1.644192e-3` | — |
| 10^9 | `LINEAR` | `+1.326425e-3` | `+4.989895e-4` | — |
| 10^9 | `LOG` | `+1.094915e-4` | `-5.103873e-4` | — |
| 10^9 | `LOGFIT` | `+1.780551e-3` | `+9.429141e-4` | — |

**Reportagem, nao conclusao.** Nao digo qual modo e o certo — e `OP-304`/`T-087`, fronteira
alheia. Registro que o sinal continua sendo propriedade do par `(modo, escala)` **tambem** sob a
funcao objetivo restrita, e que restringir as janelas **nao** alinhou os tres modos. Material
para `OP-345`, ja aberta, por `outbox/propostas.md`.

## 8. Os dois nulos com a funcao objetivo nova, e a bit-identidade a montante

`outbox/tabelas/saida_nulos.txt` e `outbox/tabelas/saida_diffs.txt`.

| par | o que mede | limiar | **medido com `NW_CV=4`** | com janelas livres (T-094) |
|---|---|---|---|---|
| `baseline` vs `grade` | troca A sobre dados bit-identicos | `1e-6` | **`4.920e-10`** | `4.458e-9` |
| `amostras` vs `ambas` | idem | `1e-6` | **`2.960e-10`** | `2.963e-9` |

**Os dois passam, e por ~1 ordem de magnitude a mais que com janelas livres.** Restringir a
funcao objetivo **nao degradou** o minimizador na bacia nova. O efeito medido em §6 (`~1e-3`)
esta **seis a sete ordens de magnitude** acima desses nulos: nao ha leitura em que ele seja
ruido do minimizador.

Bit-identidade a montante, pelos comandos de `T-094:resultado` §6:

| par | montante | censo `M2` | esperado | confere |
|---|---|---|---|---|
| `baseline` vs `grade` | IDENTICO | IDENTICO | IDENTICO | sim |
| `amostras` vs `ambas` | IDENTICO | IDENTICO | IDENTICO | sim |
| `baseline` vs `amostras` | DIFERE | DIFERE | **tem de diferir** | sim (`1162` vs `978` amostras) |

**Controle transversal que o bundle nao pediu:** as saidas `nwcv7` e `nwcv4` da mesma variante e
escala sao **bit-identicas** a montante e no censo `M2` (10^6 `baseline`, 10^6 `ambas`, 10^7
`baseline`). Prova direta de que a edicao de `NW_CV` nao tocou `NW`, nem a amostragem, nem o
detrending — so a funcao objetivo.

## 9. O censo de janelas das 13 corridas — `NW` continua 7 na impressao

`outbox/tabelas/tabela_censo_janelas.txt`, sete colunas, lidas da ultima coluna da tabela `M2`.

| corrida | `[500,5K]` / `[5K,50K]` / `[50K,500K]` / `[500K,5M]` / `[5M,50M]` / `[50M,500M]` / `[500M,1G]` |
|---|---|
| `baseline` 10^6 | 295 / 363 / 363 / 109 / 0 / 0 / 0 |
| `ambas` 10^6 | 260 / 303 / 302 / 91 / 0 / 0 / 0 |
| `baseline` 10^7 | 242 / 279 / 279 / 279 / 83 / 0 / 0 |
| `ambas` 10^7 | 212 / 232 / 232 / 233 / 69 / 0 / 0 |
| `baseline` 10^8 | 208 / 226 / 226 / 226 / 226 / 68 / 0 |
| `ambas` 10^8 | 179 / 188 / 189 / 188 / 189 / 56 / 0 |
| `baseline` 10^9 | 180 / 190 / 190 / 191 / 190 / 190 / 57 |
| `ambas` 10^9 | 154 / 159 / 158 / 159 / 158 / 159 / 47 |

A tabela **imprime 7 linhas em todas as 13 corridas** — `NW` intacto —, e as **4 primeiras tem
`n > 0` em todas**, que era a condicao que o bundle mandou conferir antes de ler qualquer
`alpha`. As contagens de 10^6, 10^7 e 10^8 reproduzem celula a celula a tabela de
`T-094:resultado` §10.

## 10. Os tres residuos que a restricao a 4 janelas **nao** iguala

O objetivo diz *"a funcao objetivo deixa de mudar com a escala"*. Restringir `CV` remove **uma**
das direcoes em que ela mudava (a contagem `vv`). Sobram tres, e eu as medi. **As tabelas
estao aqui no corpo, e nao em anexo, porque a allowlist da outbox nao tem slot para elas** —
ver §16.

**Residuo 1 — a quarta janela comum `[500K,5M]` esta truncada a 10^6.** Os alvos sao
log-espacados em `[500, MAX_P]`, entao a 10^6 essa janela so recebe pontos ate `10^6`:

| escala | `n` em `[500K,5M]`, `baseline` | `n` em `[500K,5M]`, `ambas` |
|---|---|---|
| 10^6 | **109** | **91** |
| 10^7 | 279 | 233 |
| 10^8 | 226 | 188 |
| 10^9 | 191 | 159 |

**A 10^6 a quarta janela comum nao e a mesma janela.** Nao e consertavel sem mudar o dominio.

**Residuo 2 — a densidade de amostras por janela muda com a escala.** Sao `1200` alvos para
`log10(MAX_P/500)` decadas. Amostras efetivas (`baseline`): 1130 a 10^6, 1162 a
10^7, 1180 a 10^8, 1188 a 10^9 — distribuidas sobre 3,3 / 4,3 / 5,3 / 6,3 decadas.
As mesmas 4 janelas recebem numeros de pontos diferentes em cada escala (tabela de §9).

**Residuo 3 — os coeficientes de detrending sao ajustados sobre a faixa inteira**, inclusive as
janelas altas que `CV` agora ignora. Logo `lin`, `logg` e `logfit` continuam funcoes da escala:

| corrida | `mu_linear` | `C_log` (`A`) | `B` | `R2` |
|---|---|---|---|---|
| `baseline` 10^6 | 0.12853071 | 884.0233 | -7464.7859 | 0.635000 |
| `ambas` 10^6 | 0.12853071 | 869.0340 | -7292.9908 | 0.632488 |
| `baseline` 10^7 | 0.12569862 | 4501.4136 | -41457.3163 | 0.523655 |
| `ambas` 10^7 | 0.12569862 | 4438.9403 | -40650.6975 | 0.521346 |
| `baseline` 10^8 | 0.12655748 | 26301.5938 | -261878.4494 | 0.436796 |
| `ambas` 10^8 | 0.12655748 | 26054.8506 | -258375.9578 | 0.435429 |
| `baseline` 10^9 | 0.12652340 | 166987.7708 | -1788483.4390 | 0.376120 |
| `ambas` 10^9 | 0.12652340 | 165737.4882 | -1769211.1781 | 0.375183 |

**Os tres sao explicacoes rivais que esta tarefa nao exclui.** O criterio nao disparou, e dize-lo
e o que separa medicao de tese: removi a contagem de janelas como causa **unica**, e **nao**
provei que ela e a causa. Material para `OP-332`, por `outbox/propostas.md`.

## 11. A barra de erro — pela curvatura, nao pela largura do bracket

`bracket_final` saiu `1.110223e-16` nas corridas `LINEAR` — epsilon do `double`, e **nao** e
barra de erro (`OP-339`). Vale so como diagnostico de que a secao aurea rodou (`iters = 60`,
`estado = refinado`). `OP-340` (60 iteracoes sem criterio de parada) foi **herdada sem conserto**,
por instrucao do bundle, para manter comparabilidade com T-093 e T-094.

Receita de `T-094:resultado` §7, **janela fixa em `alpha`** de `5.0e-4` (`RC-T-093` Achado 1),
`CV = c*u^2 + b*u + a0`, resolucao `sqrt(eps*CV_min/c)`. Comando:
`node outbox/codigo/curvatura.js <saida> <alpha_ref> 5.0e-4`.

| corrida (restrita) | pontos | `c` | **resolucao** |
|---|---|---|---|
| `baseline` 10^6 | 800 | `2.760845e+1` | **`2.456384e-9`** |
| `ambas` 10^6 | 750 | `2.754150e+1` | **`2.473829e-9`** |
| `baseline` 10^7 | 800 | `2.659299e+1` | **`2.230294e-9`** |
| `ambas` 10^7 | 750 | `2.688249e+1` | **`2.219460e-9`** |
| `baseline` 10^8 | 800 | `2.529285e+1` | **`2.467901e-9`** |
| `ambas` 10^8 | 750 | `2.549832e+1` | **`2.456656e-9`** |
| `baseline` 10^9 | 800 | `2.544893e+1` | **`2.449249e-9`** |
| `ambas` 10^9 | 749 | `2.552552e+1` | **`2.453888e-9`** |

A contagem de pontos difere entre `baseline` e `ambas` (800 contra 750) porque a
janela e fixa em `alpha` e a densidade da curva densa e `passo/200`, que difere entre as
variantes — comportamento pedido por `RC-T-093` Achado 1, e nao descuido.

## 12. Anomalias — reportadas antes de interpretadas

### 12.1 A curvatura `c` para de cair com a escala quando as janelas sao fixas

- **Esperado:** nada em particular. `T-094` §7 mediu, com janelas **livres** e a mesma janela de
  ajuste, `c` caindo `2.760845e+1` -> `2.082281e+1` -> `1.070548e+1` de 10^6 a 10^8 (fator `2,6`);
- **Observado:** com janelas **restritas**, `c(baseline)` vale `2.760845e+1`, `2.659299e+1`,
  `2.529285e+1`, `2.544893e+1`;
- **Por que e estranho:** a queda de `c` era um dos sintomas de "a funcao objetivo muda com a
  escala", e sob a funcao objetivo fixa ela quase desaparece. Nos tres pontos comparaveis
  (10^6, 10^7, 10^8, mesma receita de janela) a razao `max/min` de `c` cai de **`2.58x`** com
  janelas livres para **`1.09x`** com janelas restritas;
- **Teste que distingue bug de fenomeno:** a 10^6 a restricao e no-op (§5), e ali `c` restrito
  **reproduz exatamente** o `c` livre (`2.760845e+1`, o mesmo valor que `T-093` §13 item 4 e
  `T-094` §7 publicam). Se fosse bug da receita de curvatura, esse ponto tambem se moveria. Nao
  se moveu. **Nao afirmo tendencia de `c`** — sao 4 pontos, e a comparacao com o 10^9 livre de
  `T-093` usa outra receita de janela, a que `RC-T-093` mediu como contaminada.

### 12.2 O tempo de parede desta maquina nao resolve `1.21x` — medido, e e material para `OP-341`

- **Esperado:** o bundle preve que restringir de 7 para 4 janelas **reduz** o trabalho por
  avaliacao; e `OP-341` registra `1.21x` entre T-090 e T-093 como diferenca **sem causa
  atribuida**;
- **Observado:** as primeiras corridas de 10^7 deram `16.3s` com `NW_CV=7` contra `31.1s` a
  `36.8s` com `NW_CV=4` — o **contrario** da previsao;
- **Teste que distingue bug de fenomeno**, e foi rodado: 12 corridas de `baseline` 10^7
  alternando `NW_CV` 7/4, maquina sem outra carga minha, **binarios bit-identicos** dentro de
  cada configuracao (mesmo `sha256` da copia em todas). Medido:

| `NW_CV` | tempos de parede (s) | min | max | espalhamento |
|---|---|---|---|---|
| 7 | 16.3, 39.2, 16.6, 16.4, 28.8, 39.6 | `16.3` | `39.6` | **`2.43x`** |
| 4 | 31.1, 16.9, 34.3, 16.2, 23.8, 40.9 | `16.2` | `40.9` | **`2.52x`** |

**As duas distribuicoes se sobrepoem inteiramente**, e a mesma copia compilada
(`dac57bd9302e...`) deu `16.6s` e `39.6s`. O resultado **numerico** e identico em todas as
repeticoes (`REFINO LINEAR` bate a 12 digitos).

**E a 10^9 o mesmo efeito aparece na escala que `OP-341` mede, e com o sinal contrario ao que a
concorrencia previa.** Terceiro ponto da comparacao que `OP-341` abriu, corrida na mesma maquina
e na mesma linha de compilacao:

| tarefa | tempo por corrida a 10^9 | corridas simultaneas |
|---|---|---|
| T-090 | `2754.2s` a `2758.0s` | 5 |
| T-093 | `3322.6s` a `3339.0s` | 4 |
| **T-096 (esta)** | **`6064.3s` e `6063.4s`** | **2** |

**Menos concorrencia e mais tempo**, `2.20x` sobre o ponto de T-090 — e restringir `CV` de 7
para 4 janelas so pode **reduzir** trabalho por avaliacao, nunca aumenta-lo. **Leitura:** nesta
maquina o tempo de parede de uma corrida identica varia por ate `~2,5x` (a 10^7, com binario
bit-identico), e a 10^9 o espalhamento entre tarefas chega a `2.20x` sem que a concorrencia
explique o sentido. Logo **nenhuma comparacao de tempo ao nivel de `1.21x` e resolvivel aqui**, e
a previsao do bundle sobre custo nao e testavel com uma corrida por configuracao. Isto **nao**
explica `OP-341`: mede que o instrumento de que `OP-341` se serve nao tem resolucao para a
diferenca que ela registra. Material para `OP-341`, por `outbox/propostas.md`. **Nao abri
oportunidade nova.** Nao atribuo causa — nao instrumentei a maquina (frequencia, temperatura,
carga de terceiros), e faze-lo esta fora desta tarefa.

### 12.3 A saturacao do `RAW` nao mudou com `NW_CV = 4` (fronteira 3)

O bundle mandou registrar se a saturacao mudasse de comportamento. **Nao mudou:** `REFINO RAW`
sai `SATURADO-NAO-REFINADO` com `iters = 0` nas **13** corridas, com `alpha_grade = 0.700000`
nas variantes de grade original e `0.600000` nas de troca A — os tetos de grade
(`theta = 1.200` e `1.100`) que `OP-318` registra. Nada a propor para `T-089`.

## 13. Tempo de parede de cada corrida — para `OP-341`

| corrida | `NW_CV` | tempo (s) | concorrencia |
|---|---|---|---|
| `baseline` 10^6 | 7 | 2.7 | 1 |
| `ambas` 10^6 | 7 | 2.1 | 1 |
| `baseline` 10^7 | 7 | 16.3 | 1 |
| `baseline` 10^6 | 4 | 2.4 | 1 |
| `ambas` 10^6 | 4 | 2.0 | 1 |
| `baseline` 10^7 | 4 | 31.1 | 1 |
| `ambas` 10^7 | 4 | 35.9 | 1 |
| `grade` 10^7 | 4 | 36.1 | 1 |
| `amostras` 10^7 | 4 | 36.8 | 1 |
| `baseline` 10^8 | 4 | 528.0 | 1 |
| `ambas` 10^8 | 4 | 472.9 | 1 |
| `baseline` 10^9 | 4 | **6064.3** | **2** |
| `ambas` 10^9 | 4 | **6063.4** | **2** |

As duas de 10^9 rodaram **simultaneamente**, 2 concorrentes — contra 5 em T-090 e 4 em T-093 —, e
ainda assim levaram mais tempo que as corridas de qualquer uma das duas tarefas (§12.2). Leia
esta coluna **junto com §12.2**: o
espalhamento medido nesta maquina e maior que a diferenca de `1.21x` que `OP-341` registra, e
por isso os numeros desta tabela **nao** sustentam comparacao de custo entre configuracoes.

## 14. Limitacoes, e o que ficou fora do escopo

1. **Nao ha nulo a 10^9.** Custaria duas corridas de `~50min` a `~1h`. Os nulos estao medidos so
   a 10^7 (§8). **Declarado, nao silenciado**;
2. **O ponto de 10^6 nao tem poder de falseamento** (§5): a restricao e no-op ali. Sao 3 pontos
   uteis, nao 4;
3. **Os tres residuos de §10 nao estao excluidos** como explicacoes rivais da nao-monotonia.
   Removi uma direcao de variacao da funcao objetivo, nao todas;
4. **Nao ha estimativa de deslocamento tipico de `theta` sob reamostragem arbitraria.** A
   resolucao de §11 e **numerica** (localizacao do minimo), nao estatistica — `RC-T-094` Achado 2.
   Sem barra estatistica, "quanto e grande" continua sem referencia. Esta tarefa nao a produz e
   nao foi pedida a produzir;
5. **Quatro pontos nao sustentam lei de escala**, e nao ajustei nenhuma (fronteira 6). Nenhuma
   formula fechada foi proposta, entao o gate de tautologia continua **sem objeto**;
6. **Uma so maquina, uma so compilacao, um so `g++`, sem replicacao independente.** Por isso
   declaro **R2** e nao R3, apesar do controle de reproducao de §4 bater a 12 digitos;
7. **`theta` RAW nao e desta tarefa** (fronteira 3): saturacao registrada em §12.3, nao
   quantificada, nao interpretada;
8. **Nao decido qual modo de detrending e o certo** (fronteira 4), nem qual leitura do parentese
   vale (§6.2). As duas coisas sao do parecer de merito;
9. **A serie restrita e de 4 pontos e uma so maquina.** Nada aqui autoriza dizer que a
   nao-monotonia "e" da contagem de janelas nem que "nao e" — o que esta medido e que as duas
   series **diferem**, e por quanto.

## 15. Fronteiras respeitadas

| fronteira | como |
|---|---|
| 1. `R-09` retratou a soma | nenhum `theta` daqui e apresentado como medida de GRH; mede-se deslocamento de minimizador entre duas definicoes de funcao objetivo |
| 2. `C-013` retratado | nao reaberto, nao citado como valido |
| 3. `theta` RAW | saturacao registrada (§12.3), nao quantificada, nada proposto a `T-089` |
| 4. `LOG`/`LOGFIT` | reportados em tabela completa (§7), sem concluir qual e o certo |
| 5. dependencia de escala | tudo por `OP-332` via `propostas.md`; **nenhuma oportunidade nova** sobre escala; modo de detrending por `OP-345` |
| 6. lei de escala | nao ajustada; gate de tautologia sem objeto |
| 7. claim | nenhum promovido |
| 8. `legacy/` | nada escrito fora de `outbox/`; nenhuma escrita em `legacy/` |

Defeitos de rito herdados e **nao** re-registrados, por instrucao do bundle: `OP-143`
(`papel.md` ponteiro curto), `OP-157`/`OP-273`/`OP-328` (`tarefa_sha256` do pin), `OP-174`
(`.txt` fora do bundle), `OP-170`/`OP-233` (`obsidian/` -> `legacy/`), `OP-340` (60 iteracoes),
`OP-336` (fonte de tarefa bloqueada).

## 16. Saidas anexadas

| arquivo | o que e |
|---|---|
| `tabelas/saida_nwcv7_{baseline,ambas}_1e6.txt`, `saida_nwcv7_baseline_1e7.txt` | bloco A, controle de reproducao |
| `tabelas/saida_nwcv4_{baseline,ambas}_{1e6,1e7,1e8,1e9}.txt` | bloco B, o produto |
| `tabelas/saida_nwcv4_{grade,amostras}_1e7.txt` | bloco C, os nulos |
| `tabelas/tabela_por_modo.txt` | §7 |
| `tabelas/tabela_censo_janelas.txt` | §9 |
| `tabelas/saida_nulos.txt` | §8 |
| `tabelas/saida_diffs.txt` | §8 |
| `tabelas/saida_curvatura.txt` | §11 |
| `codigo/medir-janelas-comuns.sh` | a cadeia de 9 passos |
| `codigo/find_theta_refinado.patch` | o patch do refinador, extraido por `awk` |
| `codigo/restringir-janelas.sed` | a edicao de `NW_CV`, 4 linhas |
| `codigo/curvatura.js` | extraido por `awk` de `T-094:resultado` §7 |
| `propostas.md` | material para `OP-332`, `OP-345`, `OP-341`, e 1 oportunidade proposta |

Cada saida traz no topo o `sha256` do fonte congelado, o da copia editada e o do binario, e no
rodape `tempo_de_parede_s`.

### 16.1 Uma saida que a allowlist nao aceita — falha desta montagem, registrada e nao contornada

O criterio de aceitacao 7 pede os tres residuos com numero, e o 8 pede `tempo_de_parede_s` de
cada corrida. Gerei as duas coisas numa tabela unica, `tabelas/tabela_residuos_tempos.txt`.
**A allowlist nao a aceita**, e nao ha slot proximo: `bundle/outbox/MANIFESTO.md` enumera
`tabela_por_modo.txt`, `tabela_censo_janelas.txt`, `saida_curvatura.txt`, `saida_nulos.txt` e
`saida_diffs.txt`, e nenhum nome para residuos ou tempos (comando: `grep -n
'tabela_residuos_tempos\|residuos\|tempos' bundle/outbox/MANIFESTO.md` — zero acertos;
`validate-outbox --path tabelas/tabela_residuos_tempos.txt` recusa).

**Nao renomeei a saida para caber**, porque o nome passaria e a proveniencia se perderia — e a
instrucao explicita do bundle. O que fiz: **nada se perdeu**, porque as duas tabelas estao no
corpo deste documento, §10 (residuos 1, 2 e 3, com `n` por janela, `mu_linear`, `C_log`, `B` e
`R2` por corrida) e §13 (`tempo_de_parede_s` das 13 corridas), e cada numero e recomputavel das
saidas anexadas pelos comandos ali citados. O que se perde e o `.txt` conferivel por `diff`,
que era exatamente o ganho que `OP-344` pediu.

Encaminhado em `outbox/propostas.md`. E a mesma classe de `OP-344` (allowlist que enumera saidas
e recusa o controle que o executor produziu), agora numa montagem que declarou ter corrigido
`OP-344` — por isso registro em vez de silenciar.

## research/tarefas/T-096/outbox/codigo/medir-janelas-comuns.sh

#!/usr/bin/env bash
# T-096 — medir `ambas - baseline` com CV restrito as janelas comuns.
#
# Uso: ./medir-janelas-comuns.sh <tag_escala> <MAX_P_literal> <NW_CV> <variante>
#   variante: baseline | grade | amostras | ambas
#   troca A (grade)    : m2_ec_logdetrend.cpp:261-262, ti<4000 -> ti<3000 e a grade de alpha
#   troca B (amostras) : m2_ec_logdetrend.cpp:157-158, i<1200 -> i<1000 e *i/1199.0 -> *i/999.0
# Nove passos, na ordem de T-093 §2 / T-094 §2, com grep de verificacao nos DOIS sentidos.
set -euo pipefail

TAG="$1"; MAXP="$2"; NWCV="$3"; VAR="$4"
BUNDLE="/c/Users/guilh/projects/javascript/primos/research/tarefas/T-096/bundle"
FONTE="$BUNDLE/arquivos/legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp"
SHA_CONGELADO="bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a"
SHA_REFINADO_BASE="f35f49b14b25c9c9be2bdcc5bce055fdf92dd2d73a3fe2ec6f84be9238a0ac6a"
HERE="$(cd "$(dirname "$0")" && pwd)"
OUT="$HERE/tabelas/saida_nwcv${NWCV}_${VAR}_${TAG}.txt"
D="$HERE/build/${TAG}_${NWCV}_${VAR}"
rm -rf "$D"; mkdir -p "$D"

die(){ echo "ABORTA: $*" >&2; exit 1; }
n_fixed(){ grep -c -F -- "$2" "$1" || true; }

# --- passo 1: digest do fonte congelado, aborta se nao conferir
h=$(sha256sum "$FONTE" | cut -d' ' -f1)
[ "$h" = "$SHA_CONGELADO" ] || die "fonte congelado tem sha $h, esperado $SHA_CONGELADO"
cp "$FONTE" "$D/src.cpp"

# --- passo 2: aplica o patch do refinador
patch --no-backup-if-mismatch -s "$D/src.cpp" < "$HERE/find_theta_refinado.patch" || die "patch falhou"

# --- passo 3: verificacao de que o patch pegou (marcas presentes, %.4f do bloco theta ausente)
[ "$(n_fixed "$D/src.cpp" 'auto cv_at = [&](double alpha, int mode) -> double {')" = 1 ] || die "patch: cv_at ausente"
[ "$(n_fixed "$D/src.cpp" 'CURVA_CV_HEADER')" = 1 ] || die "patch: CURVA_CV_HEADER ausente"
[ "$(n_fixed "$D/src.cpp" 'SATURADO-NAO-REFINADO')" = 1 ] || die "patch: marca de saturacao ausente"
[ "$(n_fixed "$D/src.cpp" '%.4f    %.4f')" = 0 ] || die "patch: printf %.4f do bloco theta sobreviveu"
hb=$(sha256sum "$D/src.cpp" | cut -d' ' -f1)
[ "$hb" = "$SHA_REFINADO_BASE" ] || die "refinado base tem sha $hb, esperado $SHA_REFINADO_BASE"

# --- passo 4: copia por variante (ja feita: $D/src.cpp)

# --- passo 5+6: sed de cada troca, com verificacao nos dois sentidos
aplica_A(){
  sed -i 's/ti<4000/ti<3000/; s|alpha=-0\.3+1\.0\*ti/3999\.0|alpha=-0.2+0.8*ti/2999.0|' "$1"
  [ "$(n_fixed "$1" 'ti<3000')" = 1 ]                        || die "A: ti<3000 ausente"
  [ "$(n_fixed "$1" 'ti<4000')" = 0 ]                        || die "A: ti<4000 sobreviveu"
  [ "$(n_fixed "$1" 'alpha=-0.2+0.8*ti/2999.0')" = 1 ]       || die "A: grade nova ausente"
  [ "$(n_fixed "$1" 'alpha=-0.3+1.0*ti/3999.0')" = 0 ]       || die "A: grade antiga sobreviveu"
}
aplica_B(){
  sed -i 's/i<1200/i<1000/; s|\*i/1199\.0|*i/999.0|' "$1"
  [ "$(n_fixed "$1" 'i<1000')" = 1 ]     || die "B: i<1000 ausente"
  [ "$(n_fixed "$1" 'i<1200')" = 0 ]     || die "B: i<1200 sobreviveu"
  [ "$(n_fixed "$1" '*i/999.0')" = 1 ]   || die "B: divisor novo ausente"
  [ "$(n_fixed "$1" '*i/1199.0')" = 0 ]  || die "B: divisor antigo sobreviveu"
}
case "$VAR" in
  baseline) ;;
  grade)    aplica_A "$D/src.cpp" ;;
  amostras) aplica_B "$D/src.cpp" ;;
  ambas)    aplica_A "$D/src.cpp"; aplica_B "$D/src.cpp" ;;
  *) die "variante desconhecida: $VAR" ;;
esac
# residuo cruzado: a variante que nao devia levar a troca nao a tem
if [ "$VAR" = "baseline" ] || [ "$VAR" = "amostras" ]; then
  [ "$(n_fixed "$D/src.cpp" 'alpha=-0.3+1.0*ti/3999.0')" = 1 ] || die "vazou troca A em $VAR"
fi
if [ "$VAR" = "baseline" ] || [ "$VAR" = "grade" ]; then
  [ "$(n_fixed "$D/src.cpp" '*i/1199.0')" = 1 ] || die "vazou troca B em $VAR"
fi

# --- passo 7: a constante nova da funcao objetivo, com verificacao nos dois sentidos
sed -i "s|^    int NW=7;\$|    int NW=7;\n    int NW_CV=${NWCV};  // T-096: janelas comuns as quatro escalas|" "$D/src.cpp"
sed -i 's/w<NW;w++/w<NW_CV;w++/g' "$D/src.cpp"
[ "$(n_fixed "$D/src.cpp" 'w<NW;w++')"    = 0 ] || die "NW_CV: laco antigo sobreviveu em cv_at"
[ "$(n_fixed "$D/src.cpp" 'w<NW_CV;w++')" = 3 ] || die "NW_CV: esperava 3 lacos trocados"
[ "$(n_fixed "$D/src.cpp" 'wi<NW;wi++')"  = 1 ] || die "NW_CV: laco da tabela M2 foi tocado"
[ "$(n_fixed "$D/src.cpp" 'int NW=7;')"   = 1 ] || die "NW_CV: NW=7 sumiu"
[ "$(n_fixed "$D/src.cpp" "int NW_CV=${NWCV};")" = 1 ] || die "NW_CV: constante nova ausente"

# --- passo 8: MAX_P, com verificacao nos dois sentidos
sed -i "s|const i64 MAX_P=1000000000LL;|const i64 MAX_P=${MAXP};|" "$D/src.cpp"
[ "$(n_fixed "$D/src.cpp" "const i64 MAX_P=${MAXP};")" = 1 ] || die "MAX_P novo ausente"
if [ "$MAXP" != "1000000000LL" ]; then
  [ "$(n_fixed "$D/src.cpp" 'const i64 MAX_P=1000000000LL;')" = 0 ] || die "MAX_P antigo sobreviveu"
fi
SHA_COPIA=$(sha256sum "$D/src.cpp" | cut -d' ' -f1)

# --- passo 9: compilacao (linha do cabecalho do proprio fonte) e execucao cronometrada
g++ -O3 -march=native -std=c++17 -o "$D/m2log" "$D/src.cpp" -lm
SHA_BIN=$(sha256sum "$D/m2log" | cut -d' ' -f1)

{
  echo "# T-096 corrida: escala=${TAG} MAX_P=${MAXP} NW_CV=${NWCV} variante=${VAR}"
  echo "# fonte congelado:  ${SHA_CONGELADO}"
  echo "# copia editada:    ${SHA_COPIA}"
  echo "# binario:          ${SHA_BIN}"
  echo "# compilacao: g++ -O3 -march=native -std=c++17 -o m2log <copia> -lm"
} > "$OUT"

t0=$(date +%s.%N)
"$D/m2log" >> "$OUT"
t1=$(date +%s.%N)
echo "  tempo_de_parede_s = $(awk -v a="$t0" -v b="$t1" 'BEGIN{printf "%.1f", b-a}')" >> "$OUT"
echo "OK ${TAG} nwcv=${NWCV} ${VAR}  $(awk -v a="$t0" -v b="$t1" 'BEGIN{printf "%.1fs", b-a}')  copia=${SHA_COPIA:0:12}"

## research/tarefas/T-097/outbox/resultado.md

---
id: T-097:resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-097
ator: agente-1
estado_execucao: passou
rigor_alcancado: R2
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# T-097 — resultado

## 0. Resposta em uma linha

**O criterio de morte nao disparou, e a troca de sinal nao esta onde a tarefa supunha.** Sob
`LINEAR`, as tres escalas intermediarias dao separacao **negativa** (`2e6`: `-5.600897423e-3`;
`3.16e6`: `-2.662923947e-3`; `6e6`: `-1.055725483e-3`), e nao positiva como 10^6 — logo a
clausula 1 e **falsa** e a conjuncao nao dispara. **A troca de sinal esta em `(10^6, 2e6)`**,
par de pontos medidos consecutivos, **inteiramente dentro do regime `vv = 4`**: ela **nao**
coincide com a escala em que a quinta janela passa a ser povoada, prevista e medida entre
`3.16e6` e `6e6`.

## 1. Classificacao da execucao

| campo | valor |
|---|---|
| estado de execucao | **`passou`** — no sentido de `agente-cientifico.md` §8: a execucao satisfez o criterio pre-registrado, isto e, **o criterio de morte nao disparou** |
| rigor alcancado | R2 |
| o que **nao** significa | `passou` **nao** e hipotese provada nem claim confirmado. Significa que a conjuncao pre-registrada foi avaliada com os dados que ela pede e deu falsa |
| ground truth | passou nas duas ancoras tabeladas: `pi(10^6) = 78498` e `pi(10^7) = 664579`, lidos da linha `Total: N primos` das saidas (§3) |
| controles | 4 nulos (`<= 3.568e-9`, limiar `1e-6`), bit-identidade a montante nos dois regimes, e **duas** ancoras reproduzidas a 12 digitos (§5) |
| quem julga | o merito e do `revisor-critico`; nada aqui foi promovido a claim |

## 2. Ambiente, cadeia de edicao e verificacao

Windows 11 Home 10.0.26200, `g++.exe (MinGW-W64 x86_64-ucrt-posix-seh, built by Brecht Sanders,
r7) 15.2.0` (comando: `g++ --version | head -1`). Linha de compilacao do cabecalho do proprio
fonte (`m2_ec_logdetrend.cpp:11`): `g++ -O3 -march=native -std=c++17 -o m2log <fonte> -lm`.
Corridas em sequencia, sem concorrencia, `date +%s.%N` em volta de cada execucao.

**Fonte congelado**, conferido antes de cada um dos 16 blocos por `sha256sum`:
`bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a` — confere com o digest
declarado em `bundle/instrucoes.md` e com o que `T-094` gravou no topo das oito saidas dele. O
original **nunca** foi editado: as 16 copias foram feitas em diretorio de trabalho fora do
repositorio.

**Patch do refinador**, extraido do briefing **por script** (`awk` sobre as cercas de codigo,
nao a mao, como `bundle/instrucoes.md` manda):

```
awk '/^```diff$/{f=1;next} f&&/^```$/{f=0;exit} f{print}' bundle/instrucoes.md > find_theta_refinado.patch
sha256sum find_theta_refinado.patch
# 3d5596c998654ffea8c0fe27d194592345b757b613d697960da7d0b26bf19155
```

**O `sha256` do patch extraido bate byte a byte com o que `T-094` gravou** — a transcricao
integral do briefing e fiel, e a extracao por script a reproduziu sem perda. Aplicado com
`patch --binary`; `refinado.cpp` tem `sha256`
`f35f49b14b25c9c9be2bdcc5bce055fdf92dd2d73a3fe2ec6f84be9238a0ac6a`.

**Verificacao do patch nos dois sentidos** (`bundle/instrucoes.md`, passo 3), por `grep -c`:

| marca | exigido | medido |
|---|---|---|
| `cv_at` | presente | `5` ocorrencias |
| `SATURADO-NAO-REFINADO` | presente | `1` |
| `CURVA_CV_HEADER` | presente | `1` |
| `%.4f` no bloco de `theta` | **ausente** | `0` (`sed -n '/RESULTADO: theta_EC/,/theta_Riemann/p' \| grep -c '%\.4f'`) |

**Cada `sed` conferido nos dois sentidos — constante nova presente E antiga ausente.** O script
aborta se qualquer um falhar, e a verificacao esta gravada no cabecalho de **cada uma das 16
saidas**, no bloco `verificacao_dos_sed`. Exemplo verbatim de `tabelas/saida_ambas_6e6.txt`:

```
  SED_OK MAX_P: nova='MAX_P=6000000LL' n=1 | antiga='MAX_P=1000000000LL' n=0
  SED_OK trocaA-contagem: nova='ti<3000' n=1 | antiga='ti<4000' n=0
  SED_OK trocaA-passo: nova='alpha=-0.2+0.8*ti/2999.0' n=1 | antiga='alpha=-0.3+1.0*ti/3999.0' n=0
  SED_OK trocaB-contagem: nova='i<1000' n=1 | antiga='i<1200' n=0
  SED_OK trocaB-passo: nova='*i/999.0' n=1 | antiga='*i/1199.0' n=0
```

Nas seis corridas `baseline` a verificacao e **negativa e explicita** — nenhuma das duas trocas
pode ter entrado: `SED_OK baseline: ti<4000 e i<1200 intactos (nenhuma troca aplicada)`.

**`sha256` do fonte congelado e da copia editada no topo de cada uma das 16 saidas** (criterio
de aceitacao 13), campos `sha256_fonte_congelado` e `sha256_copia_editada`. As 16 copias
editadas sao **16 hashes distintos**, o que e o esperado: cada uma difere em `MAX_P` e/ou nas
trocas.

| corrida | `sha256_copia_editada` |
|---|---|
| `baseline` 10^6 | `aa82caff98e3514da6e62e912511a417fae5be6c43fbc45c1c68dcf90fd8d128` |
| `ambas` 10^6 | `4d75ad9f68aa71b6e812a460bebc3945f82a7de84f677bb3b052a3da5459ebc9` |
| `baseline` `2e6` | `ec898b18e77ceb41abb8b3f25c9b2079e4137b0ea702178d696b1a950af668a4` |
| `grade` `2e6` | `ad19bc103dca0a61b3dcb9adae0084ba3bea52a22aece2254e21cca123f70429` |
| `amostras` `2e6` | `86112cfde2ec053406117848c62babd09e36eb4a2e77daa888ecc67d64df3f2b` |
| `ambas` `2e6` | `e3c114a35b81737f6bce452df62a8ded6a7418a1af6527b32585a4f88aaf8867` |
| `baseline` `3.16e6` | `6befb4f02dd3d8fb8645ca103c0cdbb20708e581cba1d7177a96e07d623e9340` |
| `ambas` `3.16e6` | `e9d12b646df8e65c62f136f281085f75e9e83004c5d0e746d58dcae498594b81` |
| `baseline` `10^6.5` | `a1fd00ff6f4b54fcc571e652af06173f8826fb51892336f31c94b9a114c7acac` |
| `ambas` `10^6.5` | `a2a6c1f36bf29c541b032a1c5f858e7903a68bb8a1f4cb37e46c17a2a2d53f29` |
| `baseline` `6e6` | `22cb5202b0131793b89b6cf3897cc67fa5bebc35f442871a1f4bfbcf491d06a7` |
| `grade` `6e6` | `748a1232410c84fe7e48c575681c64d50d3421b12bfb65d4483aeb3b2b39a9f5` |
| `amostras` `6e6` | `f6b14ecefc017030e485acb4c88a2c2463a1a796e3aa6b702a8ebb6a5bb2bf10` |
| `ambas` `6e6` | `d539bc5454a1c3868fad05fc78ac0adbd960d40100f8a71f5229b56a34437b6c` |
| `baseline` 10^7 | `cb91affc48501c796bc1a4a427e4f1dcb4d4620e65f3d695533482659075e7d1` |
| `ambas` 10^7 | `4f732c0ae68779b233cdc4ec7f53123feabbdf15153bc5865d5fa16ca984e726` |

O script que executa os nove passos esta em `codigo/medir-escalas-intermediarias.sh`; o patch em
`codigo/find_theta_refinado.patch`.

## 3. Ground truth — o programa se verifica antes de produzir

`agente-cientifico.md` §3. Lido da linha `Total: N primos` de cada saida
(`grep -oE "Total: [0-9]+ primos"`):

| escala | `pi(MAX_P)` medido | valor tabelado | confere |
|---|---|---|---|
| 10^6 | `78498` | `78498` (`agente-cientifico.md` §3) | **sim** |
| `2e6` | `148933` | — | — |
| `3160000` | `227512` | — | — |
| `3162278` | `227647` | — | — |
| `6e6` | `412849` | — | — |
| 10^7 | `664579` | `664579` (`agente-cientifico.md` §3) | **sim** |

**As duas escalas com valor tabelado conferem exatamente.** As quatro intermediarias nao tem
entrada na tabela do papel; a unica conferencia interna disponivel e a consistencia de densidade
entre as duas leituras de `3.16e6`: `227647 - 227512 = 135` primos num intervalo de `2278`
inteiros perto de `3.16e6`, contra `2278 / ln(3160000) = 152` esperados pelo teorema dos numeros
primos. Registro como **consistente**, nao como verificacao — nao e valor tabelado.

## 4. Censo de janelas e `vv` medido nas 16 corridas — contra a previsao pre-registrada

Criterio de aceitacao 1. Lido pela coluna `n` da tabela `M2` com o comando que o briefing
prescreve (`T-094:resultado` §10):

```
sed -n '/M2 tabela/,/\[500M,1G\]/p' <saida> | awk '{print $1, $NF}'
```

| corrida | `[500,5K]` | `[5K,50K]` | `[50K,500K]` | `[500K,5M]` | `[5M,50M]` | `[50M,500M]` | `[500M,1G]` | **`vv` medido** | `vv` previsto |
|---|---|---|---|---|---|---|---|---|---|
| `baseline` 10^6 | 295 | 363 | 363 | 109 | 0 | 0 | 0 | **4** | 4 |
| `ambas` 10^6 | 260 | 303 | 302 | 91 | 0 | 0 | 0 | **4** | 4 |
| `baseline` `2e6` | 272 | 333 | 333 | 200 | 0 | 0 | 0 | **4** | 4 |
| `grade` `2e6` | 272 | 333 | 333 | 200 | 0 | 0 | 0 | **4** | 4 |
| `amostras` `2e6` | 249 | 277 | 278 | 166 | 0 | 0 | 0 | **4** | 4 |
| `ambas` `2e6` | 249 | 277 | 278 | 166 | 0 | 0 | 0 | **4** | 4 |
| `baseline` `3.16e6` | 268 | 315 | 316 | 252 | 0 | 0 | 0 | **4** | 4 |
| `ambas` `3.16e6` | 235 | 263 | 263 | 210 | 0 | 0 | 0 | **4** | 4 |
| `baseline` `10^6.5` | 268 | 315 | 316 | 252 | 0 | 0 | 0 | **4** | 4 |
| `ambas` `10^6.5` | 235 | 263 | 263 | 210 | 0 | 0 | 0 | **4** | 4 |
| `baseline` `6e6` | 250 | 294 | 294 | 294 | **23** | 0 | 0 | **5** | 5 |
| `grade` `6e6` | 250 | 294 | 294 | 294 | **23** | 0 | 0 | **5** | 5 |
| `amostras` `6e6` | 223 | 245 | 245 | 245 | **19** | 0 | 0 | **5** | 5 |
| `ambas` `6e6` | 223 | 245 | 245 | 245 | **19** | 0 | 0 | **5** | 5 |
| `baseline` 10^7 | 242 | 279 | 279 | 279 | **83** | 0 | 0 | **5** | 5 |
| `ambas` 10^7 | 212 | 232 | 232 | 233 | **69** | 0 | 0 | **5** | 5 |

**As 16 medicoes de `vv` batem com a previsao pre-registrada em `bundle/instrucoes.md`. Nenhuma
divergencia.** A previsao foi escrita antes das corridas justamente para nao poder ser ajustada
depois, e nao precisou de ajuste.

**As quatro corridas que o acervo ja tinha reproduzem contagem a contagem**: `baseline` 10^6
(`295/363/363/109`), `ambas` 10^6 (`260/303/302/91`), `baseline` 10^7 (`242/279/279/279/83`) e
`ambas` 10^7 (`212/232/232/233/69`) sao identicas as sete contagens congeladas de
`T-094:resultado` §10.

**Topo amostrado por corrida** (`grep -oE "[0-9]+ amostras em \[[0-9]+, [0-9]+\]"`), que e o que
decide quantas janelas ficam povoadas:

| escala | `baseline`: amostras / intervalo | `ambas`: amostras / intervalo |
|---|---|---|
| 10^6 | `1130` / `[503, 993683]` | `956` / `[503, 992429]` |
| `2e6` | `1138` / `[503, 1986217]` | `970` / `[503, 1983479]` |
| `3.16e6` | `1151` / `[503, 3137051]` | `971` / `[503, 3132443]` |
| `10^6.5` | `1151` / `[503, 3139291]` | `971` / `[503, 3134707]` |
| `6e6` | `1155` / `[503, 5953183]` | `977` / `[503, 5943853]` |
| 10^7 | `1162` / `[503, 9917759]` | `978` / `[503, 9901379]` |

`1130 / [503, 993683]` e `956 / [503, 992429]` a 10^6 reproduzem `T-093:resultado` §12 exato;
`1162 / [503, 9917759]` a 10^7 reproduz `T-094:resultado` §6 exato.

**A fronteira `5e6` foi cruzada entre `3.16e6` e `6e6`, como previsto**: o topo amostrado passa
de `3137051` (`baseline` `3.16e6`, abaixo de `5e6`) a `5953183` (`baseline` `6e6`, acima). A
transicao `vv = 4 -> 5` prevista em `MAX_P ~ 5.04e6` **nao** cai dentro de `(6e6, 1e7)`, o que
confirma pela medicao o que §12 confere no fonte.

## 5. Controle de reproducao das duas ancoras — criterio de aceitacao 6

**Ancora inferior, 10^6, contra `T-093:resultado` §12, a 12 digitos** (`theta = alpha + 0.5`,
lido da coluna `alpha_refinado` das linhas `REFINO LINEAR`):

| variante | `theta` medido aqui | `theta` congelado (`T-093` §12) | confere a 12 digitos |
|---|---|---|---|
| `baseline` | `0.914918165457` | `0.914918165457` | **sim** |
| `ambas` | `0.915582044617` | `0.915582044617` | **sim** |

`0.915582044617 - 0.914918165457 = +6.63879160e-4`, que reproduz o `+6.638792e-4` congelado.

**Ancora superior, 10^7, contra `T-094`** (coluna `alpha_refinado`; a subtracao nao muda ao somar
`0.5`):

| variante e modo | medido aqui | congelado em `bundle/instrucoes.md` | confere |
|---|---|---|---|
| `baseline` `LINEAR` | `0.466684837411` | `0.466684837411` | **sim** |
| `ambas` `LINEAR` | `0.463634034457` | `0.463634034457` | **sim** |
| `baseline` `LOG` | `0.047925915559` | `0.047925915559` | **sim** |
| `ambas` `LOG` | `0.048391815528` | `0.048391815528` | **sim** |
| `baseline` `LOGFIT` | `0.152394818948` | `0.152394818948` | **sim** |
| `ambas` `LOGFIT` | `0.155568032435` | `0.155568032435` | **sim** |

Diferenca `LINEAR`: `-3.050802954e-3`, que reproduz `-3.050803e-3`.

**As duas ancoras reproduzem a 12 digitos, nos tres modos. A cadeia patch/`sed`/compilacao desta
maquina e a mesma de `T-093` e `T-094`**, e os seis pontos de §6 vem do mesmo binario-base, na
mesma maquina, no mesmo bloco.

**Terceira reproducao, nao exigida, que saiu de graca**: as quatro curvaturas que `T-094` §7
publicou reproduzem digito a digito na mesma receita — ver §8.

## 6. A serie de `ambas - baseline` sob `LINEAR` nas seis escalas — criterio de aceitacao 2

Todos a 12 digitos, subtraidos dos `alpha_refinado` das linhas `REFINO LINEAR` das duas saidas
de cada escala (a subtracao em `alpha` e igual a subtracao em `theta`, porque
`theta = alpha + 0.5`):

| escala | `MAX_P` | `baseline` | `ambas` | **`ambas - baseline`** | `vv` | fonte |
|---|---|---|---|---|---|---|
| 10^6 | `1000000` | `0.414918165457` | `0.415582044617` | **`+6.638791600e-4`** | 4 | medido aqui; reproduz `T-093` §12 |
| `2e6` | `2000000` | `0.460571022319` | `0.454970124896` | **`-5.600897423e-3`** | 4 | medido aqui, novo no acervo |
| `3.16e6` | `3160000` | `0.454725246734` | `0.452062322787` | **`-2.662923947e-3`** | 4 | medido aqui, novo no acervo |
| `10^6.5` | `3162278` | `0.455272126703` | `0.452069454313` | **`-3.202672390e-3`** | 4 | medido aqui, novo no acervo |
| `6e6` | `6000000` | `0.459195684749` | `0.458139959266` | **`-1.055725483e-3`** | 5 | medido aqui, novo no acervo |
| 10^7 | `10000000` | `0.466684837411` | `0.463634034457` | **`-3.050802954e-3`** | 5 | medido aqui; reproduz `T-094` |

Cada valor da coluna `ambas - baseline` e recomputavel por subtracao das duas colunas anteriores
com os mesmos algarismos significativos (`agente-cientifico.md` §6). A quantidade e uma
**diferenca absoluta de expoentes** (`theta` de `ambas` menos `theta` de `baseline`), nao razao e
nao percentual.

## 7. Onde o sinal troca — criterio de aceitacao 10

**Expresso como par de pontos medidos consecutivos, e nao como raiz interpolada** (fronteira 6
do briefing):

> **A troca de sinal de `ambas - baseline` sob `LINEAR` esta no intervalo `(10^6, 2e6)`**, entre
> `+6.638791600e-4` a `MAX_P = 1000000` e `-5.600897423e-3` a `MAX_P = 2000000`.

**Nao houve segunda troca** entre `2e6` e 10^7: os cinco pontos de `2e6` a 10^7 sao todos
negativos. A serie sob `LINEAR` tem **exatamente uma** troca de sinal nas seis escalas medidas, e
ela e a mais baixa do intervalo estudado.

**Nao ajustei curva, nao interpolei raiz e nao proponho lei de escala** (fronteira 6). O
intervalo acima e o par de pontos medidos, e nada alem disso.

## 8. A barra de erro — da curvatura, nao da largura do bracket (criterio 9)

**A largura final do bracket vale `1.110223e-16` nas 12 corridas `LINEAR` refinadas** (coluna
`bracket_final`). Ela e epsilon do `double` e **nao e barra de erro** — `OP-339` registra esse
defeito e este resultado nao o repete. Vale como diagnostico de que a secao aurea rodou
(`iters = 60`, `estado = refinado` nas 16), e de mais nada. `OP-340` (60 iteracoes sem criterio
de parada) foi herdada sem conserto, por instrucao do bundle, para manter comparabilidade com
`T-093` e `T-094`.

**Publico barra de erro, e ela vem da curvatura**, pela receita de `T-094:resultado` §7, sem
alteracao: ajuste de `CV = c*u^2 + b*u + a0` com `u = alpha - alpha_ref`, por minimos quadrados
sobre os pontos da curva densa com janela **fixa em `alpha`**, `|alpha - alpha_ref| <= 5.0e-4`
(`RC-T-093` Achado 1). Resolucao `sqrt(delta/c)` com `delta = eps*CV_min`,
`eps = 2.220446049250313e-16`. Script identico ao bloco de `T-094` §7.

| corrida | pontos | `c` | `CV_min` | `delta` | **resolucao `sqrt(delta/c)`** |
|---|---|---|---|---|---|
| `baseline` 10^6 | 800 | `2.760845e+1` | `7.502301115443e-1` | `1.665845e-16` | **`2.456384e-9`** |
| `ambas` 10^6 | 750 | `2.754150e+1` | `7.590786350982e-1` | `1.685493e-16` | **`2.473829e-9`** |
| `baseline` `2e6` | 800 | `2.596775e+1` | `6.674659789657e-1` | `1.482072e-16` | **`2.389008e-9`** |
| `ambas` `2e6` | 750 | `2.638260e+1` | `6.669267431829e-1` | `1.480875e-16` | **`2.369192e-9`** |
| `baseline` `3.16e6` | 800 | `2.560085e+1` | `6.775048541847e-1` | `1.504363e-16` | **`2.424092e-9`** |
| `ambas` `3.16e6` | 750 | `2.555634e+1` | `6.805051258855e-1` | `1.511025e-16` | **`2.431568e-9`** |
| `baseline` `10^6.5` | 800 | `2.559956e+1` | `6.763762806415e-1` | `1.501857e-16` | **`2.422133e-9`** |
| `ambas` `10^6.5` | 749 | `2.554340e+1` | `6.765138472570e-1` | `1.502162e-16` | **`2.425041e-9`** |
| `baseline` `6e6` | 800 | `2.193444e+1` | `8.760279209681e-1` | `1.945173e-16` | **`2.977939e-9`** |
| `ambas` `6e6` | 750 | `2.197442e+1` | `8.731394975026e-1` | `1.938759e-16` | **`2.970320e-9`** |
| `baseline` 10^7 | 800 | `2.082281e+1` | `7.969773106022e-1` | `1.769645e-16` | **`2.915234e-9`** |
| `ambas` 10^7 | 750 | `2.107760e+1` | `7.974054740253e-1` | `1.770596e-16` | **`2.898339e-9`** |

**Quatro destas celulas sao reproducao de `T-094` §7, e batem digito a digito**: `baseline` 10^6
`c = 2.760845e+1`; `baseline` 10^7 `c = 2.082281e+1`, `CV_min = 7.969773106022e-1`,
`delta = 1.769645e-16`, resolucao `2.915234e-9`; `ambas` 10^7 `c = 2.107760e+1`, resolucao
`2.898339e-9`. A contagem de pontos (`800` contra `750`) difere pelo motivo que `T-094` §7 ja
registra: a janela e fixa em `alpha` e a densidade da curva densa e `passo/200`, que difere entre
variantes. (`ambas` `10^6.5` deu `749` e nao `750` — um ponto a menos caiu dentro da janela;
efeito da mesma discretizacao, sem consequencia para o ajuste.)

**Resolucao do instrumento nas seis escalas: `2.37e-9` a `2.98e-9`.** Os quatro nulos medidos
(§9) sao dessa ordem, o que fecha a premissa por dentro. **O menor produto da serie de §6,
`-1.055725483e-3` a `6e6`, esta cerca de `3.5e5` vezes acima dessa resolucao**: nenhum ponto da
serie e ruido do minimizador.

## 9. Os dois controles de nulidade por escala — criterio de aceitacao 7

`RC-T-093` Achado 2: sao **dois** nulos por escala, nao tres — a terceira separacao e a soma
exata das duas primeiras e nao e medicao independente. Medidos em `2e6` (regime `vv = 4`) e `6e6`
(regime `vv = 5`), um de cada lado da fronteira `5e6`. Coluna `alpha_refinado`, modo `LINEAR`:

| escala | par | valor A | valor B | `B - A` | limiar | passa |
|---|---|---|---|---|---|---|
| `2e6` | `baseline` vs `grade` | `0.460571022319` | `0.460571025887` | `+3.568e-9` | `1e-6` | **sim** |
| `2e6` | `amostras` vs `ambas` | `0.454970123385` | `0.454970124896` | `+1.511e-9` | `1e-6` | **sim** |
| `6e6` | `baseline` vs `grade` | `0.459195684749` | `0.459195684124` | `-6.250e-10` | `1e-6` | **sim** |
| `6e6` | `amostras` vs `ambas` | `0.458139961230` | `0.458139959266` | `-1.964e-9` | `1e-6` | **sim** |

**Comparacao com os nulos ja medidos no acervo**: `3.997e-9` a 10^6 (`T-093` §12); `4.458e-9` e
`2.963e-9` a 10^7 (`T-094` §6); `1.679e-9` e `3.720e-10` a 10^9 (`T-093`). Os quatro medidos aqui
(`6.250e-10` a `3.568e-9`) estao **na mesma faixa**, e todos abaixo do limiar por mais de duas
ordens de magnitude. **O refinador nao esta quebrado em nenhum dos dois regimes de janela.**

## 10. Bit-identidade a montante — criterio de aceitacao 8

A troca A muda so a grade de busca em `alpha` (a jusante dos dados); a troca B muda a amostragem
(a montante). Logo a secao de dados tem de ser identica entre `baseline` e `grade`, identica
entre `amostras` e `ambas`, e **diferente** entre `baseline` e `amostras` (par de sanidade, que
tem de diferir — senao "identico" nao significaria nada).

Comparacao por `diff -q` sobre a secao de dados de cada saida — do separador de cabecalho ate
antes do bloco `RESULTADO: theta_EC`, 18 linhas:

```
awk '/^-{20,}/{on=1;next} /RESULTADO: theta_EC/{exit} on && !/Tempo:/{print}' <saida>
```

| escala | par | esperado | medido |
|---|---|---|---|
| `2e6` | `baseline` vs `grade` | identicos | **IDENTICOS** |
| `2e6` | `amostras` vs `ambas` | identicos | **IDENTICOS** |
| `2e6` | `baseline` vs `amostras` (sanidade) | **diferem** | **DIFEREM** (6 linhas) |
| `6e6` | `baseline` vs `grade` | identicos | **IDENTICOS** |
| `6e6` | `amostras` vs `ambas` | identicos | **IDENTICOS** |
| `6e6` | `baseline` vs `amostras` (sanidade) | **diferem** | **DIFEREM** (6 linhas) |

**Duas exclusoes da comparacao, declaradas porque mudam o resultado do `diff` e nao sao dado.**
(a) o cabecalho que **eu** escrevo (`sha256`, linha de compilacao, log dos `sed`) difere por
construcao entre variantes; (b) a linha `Tempo: X.Xs` que o proprio programa imprime e relogio de
parede, nao determinismo. **Sem essas duas exclusoes o `diff` acusa diferenca nos dois pares que
deveriam ser identicos — medi isso primeiro, e e artefato da minha extracao, nao das corridas.**
Com a secao de dados isolada, os seis vereditos sao os esperados. Registro o passo errado em vez
de apagar (`agente-cientifico.md` §7).

## 11. A tabela `ambas - baseline` por modo — criterio de aceitacao 3

O programa imprime os quatro modos em toda corrida (`m2_ec_logdetrend.cpp:281-284` e as quatro
linhas `REFINO` do patch): reportar isto **nao custou corrida nenhuma**. `RAW` fica fora da
tabela porque satura nas 16 (§13).

| escala | `vv` | **`LINEAR`** (o modo do criterio) | `LOG` | `LOGFIT` |
|---|---|---|---|---|
| 10^6 | 4 | **`+6.638791600e-4`** | **`+7.628987410e-4`** | **`+5.134358942e-3`** |
| `2e6` | 4 | **`-5.600897423e-3`** | `+4.448936750e-4` | `+8.764114473e-3` |
| `3.16e6` | 4 | **`-2.662923947e-3`** | `+1.815726950e-4` | `+4.258851603e-3` |
| `10^6.5` | 4 | **`-3.202672390e-3`** | `+1.854441810e-4` | `+4.263917340e-3` |
| `6e6` | 5 | **`-1.055725483e-3`** | `+1.066374380e-4` | `+3.831501114e-3` |
| 10^7 | 5 | **`-3.050802954e-3`** | `+4.658999690e-4` | `+3.173213487e-3` |

**As duas celulas de 10^6 em `LOG` e `LOGFIT` (`+7.628987410e-4` e `+5.134358942e-3`) sao novas
no acervo.** Elas nao existiam porque a allowlist da outbox de `T-094` recusava o `stdout` do
controle de reproducao a 10^6 (`OP-344`; `T-094:resultado` §14 item 3). Custaram `6.6s` de
execucao. **A tabela do briefing (defeito 1) tinha duas celulas "nao medido no acervo"; elas
estao fechadas.**

**Reportagem, nao conclusao** (fronteira 4 e criterio 14): **nao afirmo qual modo e o certo.**
Registro apenas, como leitura da tabela: sob `LOG` e sob `LOGFIT` **nao ha troca de sinal em
nenhuma das seis escalas** — as doze celulas sao positivas. A troca que o titulo da tarefa manda
localizar **existe so sob `LINEAR`**, exatamente como `RC-T-094` Achado 1 e `OP-345` mediram
sobre as corridas de `T-094`. **Isto e material de `OP-345`, ja aberta**, e vai por
`propostas.md`; nao abro oportunidade nova sobre o eixo do modo.

## 12. O veredito do criterio de morte — criterio de aceitacao 4

**Calculado so sobre `LINEAR`**, com as duas clausulas separadas, como o briefing pre-registrou.

Texto congelado do criterio (`tarefa.md`; `PROP-T-094` proposta 2, linha `morte:`):

> morre se as tres escalas intermediarias derem separacao de mesmo sinal que 10^6 (positiva) **e**
> a troca de sinal ficar confinada ao intervalo `(6e6, 1e7)` sem que `vv` mude nesse intervalo,
> porque entao a mudanca de `vv` nao e a causa

### Clausula 1 — medida

*"as tres escalas intermediarias dao separacao de mesmo sinal que 10^6 (positiva)"*

| escala intermediaria | `ambas - baseline` sob `LINEAR` | sinal | mesmo sinal que 10^6 (`+`)? |
|---|---|---|---|
| `2e6` | `-5.600897423e-3` | **negativo** | **nao** |
| `3.16e6` (literal, `3160000`) | `-2.662923947e-3` | **negativo** | **nao** |
| `3.16e6` (log-espacada, `3162278`) | `-3.202672390e-3` | **negativo** | **nao** |
| `6e6` | `-1.055725483e-3` | **negativo** | **nao** |

**Clausula 1: FALSA.** Nenhuma das tres escalas intermediarias — sob **nenhuma** das duas
leituras de `3.16e6` — da separacao positiva. As tres sao negativas, e por margens de `3.5e5` a
`2.4e6` vezes a resolucao do minimizador (§8): nao ha leitura em que o sinal seja indeterminado.

### Clausula 2 — conferida no fonte, nao na medicao

*"a troca de sinal fica confinada a `(6e6, 1e7)` sem que `vv` mude nesse intervalo"*

**A segunda metade (`sem que vv mude`) e verdadeira por construcao**, e eu a confiro **no fonte
congelado**, como o briefing determina — nao na medicao. As janelas sao fixas em `wins[]`
(`m2_ec_logdetrend.cpp:251-254`):

```
{5e2,5e3} {5e3,5e4} {5e4,5e5} {5e5,5e6} {5e6,5e7} {5e7,5e8} {5e8,1e9}
```

**Nenhuma fronteira de janela cai dentro de `(6e6, 1e7)`** — a anterior e `5e6`, a seguinte e
`5e7` —, e o maior `X` amostrado e sempre menor que `MAX_P` (`:156-158`). Logo toda escala em
`(6e6, 1e7)` tem exatamente as mesmas cinco janelas povoadas: `vv = 5` em todo o intervalo, e
essa metade da clausula nao pode falhar.

**A primeira metade (`a troca fica confinada a (6e6, 1e7)`) e FALSA por medicao**: §7 localiza a
troca em `(10^6, 2e6)`, que e disjunto de `(6e6, 1e7)`.

**Clausula 2: FALSA** (pela sua primeira metade; a segunda e verdadeira por construcao).

### Conjuncao

| clausula | valor | como foi estabelecida |
|---|---|---|
| 1 — tres intermediarias positivas | **FALSA** | medida, 8 corridas (`2e6`, `3160000`, `3162278`, `6e6`; `baseline` e `ambas` de cada) |
| 2 — troca confinada a `(6e6,1e7)` sem `vv` mudar | **FALSA** | primeira metade medida (§7); segunda metade conferida em `wins[]` (`:251-254`) |
| **conjuncao (`e`)** | **FALSA** | |

> ### **O criterio de morte NAO disparou.**

**O que isso significa, e so isso:** a execucao satisfez o criterio pre-registrado, no sentido de
`agente-cientifico.md` §8. **Nao** e hipotese provada e **nao** e claim.

**O que a medicao responde a pergunta do objetivo.** O objetivo pede decidir se a troca de sinal
*"e uma transicao suave ou coincide com a escala em que a quinta janela passa a ser povoada"*. A
quinta janela passa a ser povoada entre `3.16e6` (`vv = 4`, topo `3137051`) e `6e6` (`vv = 5`,
topo `5953183`) — medido em §4. A troca de sinal esta em `(10^6, 2e6)` — medido em §7. **Os dois
intervalos sao disjuntos: a troca de sinal nao coincide com o povoamento da quinta janela.** A
premissa declarada na justificativa da tarefa (*"o unico evento estrutural conhecido nesse
intervalo e a janela `[5M,50M]` passar de vazia a povoada"*) **nao explica a troca de sinal**,
porque a troca acontece antes, com `vv` constante em 4.

**Nao afirmo que a transicao e "suave".** Seis pontos, com a dispersao que §14.1 mede, nao
sustentam essa palavra; o que esta medido e a localizacao do cruzamento entre dois pontos
consecutivos, e nada alem.

## 13. `theta` RAW — saturado nas 16, como previsto (fronteira 3)

`REFINO RAW` traz `iters = 0` e `SATURADO-NAO-REFINADO` em **todas as 16 corridas**, com
`alpha_grade = 0.700000000000` nas 8 corridas de grade larga (`baseline`, `amostras`) e
`0.600000000000` nas 8 de grade estreita (`grade`, `ambas`) — os dois tetos de grade que `OP-318`
registra. **Registro a marca e sigo: o refinador nao inventou digito.** Quantificar o eixo RAW e
`T-089`, nao esta tarefa.

## 14. Anomalia — reportada antes de interpretada (`agente-cientifico.md` §7)

### 14.1 As duas leituras de `3.16e6` diferem por quase o tamanho do sinal que a tarefa persegue

Criterio de aceitacao 5. As duas leituras lado a lado:

| leitura | `MAX_P` | topo amostrado (`baseline`) | `vv` | censo de janelas (`baseline`) | `ambas - baseline` (`LINEAR`) |
|---|---|---|---|---|---|
| **literal** | `3160000` | `3137051` | 4 | `268/315/316/252/0/0/0` | **`-2.662923947e-3`** |
| **log-espacada** (`10^6.5`) | `3162278` | `3139291` | 4 | `268/315/316/252/0/0/0` | **`-3.202672390e-3`** |

- **o que era esperado:** o briefing previu que as duas caem do mesmo lado da fronteira `5e6`,
  logo `vv = 4` nas duas e a escolha nao pode mudar `vv` — **e nao mudou**. A expectativa
  implicita era que `0.072%` de diferenca em `MAX_P` produzisse diferenca pequena no produto;
- **o que foi observado:** as duas dao o **mesmo sinal** (negativo), mas diferem por
  **`5.397484e-4`** em valor absoluto — **`0.813x` o valor inteiro da ancora de 10^6**
  (`+6.638791600e-4`), e `2.23e5` vezes a resolucao do minimizador (`~2.42e-9`, §8). A razao
  entre as duas leituras e `1.2027`;
- **por que e estranho:** `MAX_P` mudou `0.072%`; o censo de janelas e **identico** nas duas
  (`268/315/316/252` em `baseline`, `235/263/263/210` em `ambas`); o numero de amostras e
  identico (`1151` e `971`); e o produto mudou cerca de `20%`. A variacao **nao** vem de mudanca
  de `vv` nem de mudanca de contagem de amostras — vem de os `1151` pontos log-espacados cairem
  em posicoes ligeiramente diferentes (topo `3137051` contra `3139291`, `2240` de diferenca);
- **o teste que distingue bug de fenomeno:** varrer `MAX_P` numa grade fina em torno de `3.16e6`
  (por exemplo 20 valores em `[3.10e6, 3.22e6]`, `~9s` cada) e medir a dispersao de
  `ambas - baseline` a `vv` e contagem de amostras constantes. Se a dispersao for dessa ordem em
  toda a vizinhanca, e ruido de amostragem do estimador, e a serie de §6 tem barra de dispersao
  que **nenhuma** tarefa desta linhagem publicou; se as duas leituras forem um par atipico, e
  outra coisa. **Nao rodei essa varredura: esta fora do escopo desta tarefa**, cujas corridas sao
  as 16 pre-registradas. Vai como proposta de tarefa em `propostas.md`.

**Consequencia declarada, sem escolha e sem conclusao:** a ambiguidade de `3.16e6` **nao mudou o
veredito** — as duas leituras sao negativas, as duas falseiam a clausula 1, e a conjuncao da
falsa em qualquer uma. Uso a **literal** (`3160000`) na serie de §6, como o briefing determina
para o caso de sinais iguais. **Mas a ambiguidade nao foi inofensiva na magnitude**, e registro
isso: o defeito de classe `OP-342` (a letra do criterio admitindo mais de uma conta) aqui **nao
decidiu o veredito, e teria decidido qualquer afirmacao sobre magnitude**. Quem decide leitura de
criterio pre-registrado e o `revisor-critico`, nao eu.

### 14.2 A serie sob `LINEAR` nao e monotona, e o ponto de `6e6` e o de menor magnitude

Lendo §6, na ordem `10^6, 2e6, 3.16e6, 6e6, 10^7`: `+6.64e-4`, `-5.60e-3`, `-2.66e-3`,
`-1.06e-3`, `-3.05e-3`. Depois da troca, a magnitude **cai** de `2e6` a `6e6` e **volta a subir**
a 10^7. **Nao afirmo tendencia**: §14.1 mede que a dispersao ponto a ponto pode ser de ordem
`5e-4`, e os degraus dessa sequencia sao de ordem `1e-3` a `2e-3`. **Material para `OP-332`**
(dependencia de escala, `aberta`, `papel_alvo: curador`), por `propostas.md`. **Nao abro
oportunidade nova sobre escala** (fronteira 5).

### 14.3 A curvatura `c` cai monotonamente de 10^6 a 10^7 nos seis pontos

`baseline`, mesma janela fixa em `alpha` (§8): `2.760845e+1`, `2.596775e+1`, `2.560085e+1`,
`2.559956e+1`, `2.193444e+1`, `2.082281e+1`. **Estende a anomalia que `T-094` §7 registrou** (`c`
caindo de 10^6 a 10^8 na mesma receita, contra a leitura de `T-093` §13 item 4 de que "a
curvatura dobra de 10^6 para 10^9", medida com **outra** receita de janela). Os seis pontos aqui
usam a receita de `T-094`, entao sao comparaveis entre si e com os tres de `T-094`. **Nao afirmo
tendencia de `c`** — e reportagem; reconciliar com 10^9 exigiria rerodar `~3300s` por corrida,
fora desta tarefa.

## 15. A fronteira de funcao objetivo — criterio de aceitacao 12

**Declaracao explicita, como o briefing exige:**

| grupo | escalas | `vv` | janelas povoadas |
|---|---|---|---|
| **A** | 10^6, `2e6`, `3.16e6`, `10^6.5` | **4** | 4 primeiras |
| **B** | `6e6`, 10^7 | **5** | 5 primeiras |

`cv_at` normaliza por `vv` (no patch: `m/=vv` e `d=sqrt(d/vv)/(m+1e-30)`), entao **os dois grupos
vem de funcoes objetivo distintas**. **Comparar sinal entre o grupo A e o grupo B e comparar
entre funcoes objetivo diferentes** — que e exatamente o confundidor que `T-096` existe para
controlar, e que esta tarefa **nao** controla.

**Por que isso nao contamina o veredito desta tarefa, e digo o alcance exato:** a troca de sinal
medida em §7 esta **entre 10^6 e `2e6`, os dois no grupo A**. O cruzamento acontece dentro de uma
unica funcao objetivo, e portanto **nao e artefato da mudanca de `vv`** — que e precisamente o
que a justificativa da tarefa suspeitava ser a causa. **O que fica contaminado** e qualquer
comparacao que atravesse os grupos: o degrau de `3.16e6` para `6e6`, o de `6e6` para 10^7, e
qualquer afirmacao sobre a forma da serie inteira. **Nao concluo qual grupo esta certo**, e nao
uso a serie completa para nada alem de localizar o cruzamento.

## 16. Custo medido das 16 corridas — criterio de aceitacao 11

`date +%s.%N` em volta de cada execucao e de cada compilacao; corridas em sequencia, sem
concorrencia. Material para `OP-341`.

| escala | variante | `tempo_de_parede_s` | compilacao (s) |
|---|---|---|---|
| 10^6 | `baseline` | `3.567` | `2.483` |
| 10^6 | `ambas` | `3.062` | `2.733` |
| `2e6` | `baseline` | `6.237` | `2.158` |
| `2e6` | `grade` | `6.547` | `2.145` |
| `2e6` | `amostras` | `5.987` | `2.466` |
| `2e6` | `ambas` | `5.986` | `2.380` |
| `3.16e6` | `baseline` | `9.636` | `2.342` |
| `3.16e6` | `ambas` | `8.823` | `2.151` |
| `10^6.5` | `baseline` | `10.125` | `2.409` |
| `10^6.5` | `ambas` | `8.508` | `2.517` |
| `6e6` | `baseline` | `19.148` | `2.265` |
| `6e6` | `grade` | `18.331` | `2.071` |
| `6e6` | `amostras` | `17.718` | `2.111` |
| `6e6` | `ambas` | `24.949` | `4.830` |
| 10^7 | `baseline` | `31.093` | `1.972` |
| 10^7 | `ambas` | `32.910` | `2.346` |
| **total** | **16** | **`212.627`** | **`39.379`** |

**Total medido: `212.627s` de execucao + `39.379s` de compilacao = `252.0s` (`4,2 min`).**

**A estimativa do briefing errou, e digo por quanto** (como `T-094` §13 fechou as linhas "nao
medido"):

| escala | estimativa do briefing (por corrida) | medido (media por corrida) | erro |
|---|---|---|---|
| 10^6 | `2.6s` (era medicao, nao estimativa) | `3.31s` | `+27%` |
| `2e6` | `~5s` | `6.19s` | `+24%` |
| `3.16e6` | `~7s` | `9.23s` | `+32%` |
| `10^6.5` | `~7s` | `9.32s` | `+33%` |
| `6e6` | `~13s` | `20.04s` | `+54%` |
| 10^7 | `~21s` (era medicao) | `32.00s` | `+52%` |
| **execucao total** | **`~2,5 min` (`150s`)** | **`212.6s`** | **`+42%`** |
| **total com compilacao** | **`~3,5 min` (`210s`)** | **`252.0s`** | **`+20%`** |

**As duas linhas que o briefing marcava como medidas (`2.6s` a 10^6 e `~21s` a 10^7) tambem
erraram, por `+27%` e `+52%`** — e essas sao as **mesmas corridas** de `T-094`, na mesma maquina
e mesma compilacao. **Isso e material direto para `OP-341`**, que registra exatamente essa classe:
custo de corrida variando entre sessoes sem causa atribuida (`3322.6s` contra `2754.2s` em 10^9,
fator `1.21`). Aqui a variacao e de `+27%` a `+52%` em corridas de segundos, na mesma maquina, o
que **estende a medicao de `OP-341` para uma faixa de escala tres ordens de magnitude abaixo**.
Registro por `propostas.md` como material de `OP-341`; **nao abro oportunidade nova**.

Uma corrida foge do padrao: `ambas 6e6` levou `24.949s` contra `17.718`–`19.148s` das outras tres
da mesma escala, e compilou em `4.830s` contra `~2.1s`. **Nao atribuo causa** — nao instrumentei
carga da maquina — e registro porque `agente-cientifico.md` §7 manda nao silenciar. A corrida
passou nos dois controles de nulidade e na bit-identidade (§9, §10), entao o numero que ela
produz nao esta em duvida; so o tempo dela esta.

## 17. O que ficou fora, limitacoes, e o que NAO foi concluido

**Limitacoes:**

1. **Seis pontos, dois regimes de `vv`.** A serie nao sustenta lei de escala, e eu nao ajustei
   nenhuma (fronteira 6). O cruzamento esta reportado como par de pontos consecutivos;
2. **A dispersao ponto a ponto nao esta caracterizada.** §14.1 mede um caso em que `0.072%` de
   `MAX_P` moveu o produto em `5.397484e-4`. Nenhuma tarefa desta linhagem publicou barra de
   dispersao por variacao de `MAX_P`, e esta tarefa nao tinha corridas pre-registradas para isso;
3. **O eixo do modo de detrending nao e controlado por esta tarefa** — reportei a tabela dos tres
   modos (§11) e o veredito saiu so de `LINEAR`, como pre-registrado. `RC-T-094` (severidade
   `bloqueante`, `aberta`) e `OP-345` (`aberta`) sao os donos desse eixo;
4. **`RAW` nao foi quantificado** — satura nas 16 (§13). Escopo de `T-089`;
5. **`T-099` nao foi rodada.** E duplicata byte a byte desta tarefa (`OP-348`, `aberta`), e o
   bundle instrui a nao roda-la. Quem decide qual par cancelar e o `diretor`. **Nao registro isso
   de novo**;
6. **Nenhuma corrida chegou perto de 10^8**, por construcao da tarefa.

**O que NAO foi concluido** (criterio de aceitacao 14):

- **nada sobre qual modo de detrending e o certo** — `LINEAR`, `LOG` e `LOGFIT` estao lado a lado
  em §11 como reportagem. Isso e `OP-304`, `T-087`, e fronteira alheia;
- **nada sobre lei de escala** — nao ajustei `s ~ N^-g` nem forma fechada nenhuma. O gate de
  tautologia nao tem objeto nesta entrega, e continua sem ter;
- **nada sobre GRH, sobre `theta_lin ~ 0.89` medir alguma coisa, ou sobre `0.503` estar ao
  alcance.** `R-09` retratou *"Sigma a_p/sqrt(p) e soma correta para M2 EC"*, e todo `theta` aqui
  e calculado sobre essa soma. **Mais escalas nao promovem nada disso**;
- **nada sobre `C-013`**, que esta retratado (`REGISTRY.md:22`; `F-02_curvas_elipticas.md:7,30`).
  Medi em que escala um deslocamento de minimizador troca de sinal, e so;
- **nenhum claim promovido.** A barra e `AGENTS.md` §2.5 e quem a atravessa e o
  `revisor-integrador`.

**Nao escrevi fora da `outbox/`, e nao toquei em `legacy/`.** As 16 copias editadas e os binarios
ficaram em diretorio de trabalho fora do repositorio.

## 18. Entregas nesta outbox

| arquivo | conteudo | allowlist |
|---|---|---|
| `resultado.md` | este documento | obrigatorio |
| `tabelas/saida_{baseline,ambas}_{1e6,2e6,3p16e6,1e6p5,6e6,1e7}.txt` | as **12 saidas obrigatorias**, com cabecalho de `sha256`/compilacao/`sed` e rodape de tempo | obrigatorio |
| `tabelas/saida_{grade,amostras}_{2e6,6e6}.txt` | as 4 corridas de controle de nulidade | opcional |
| `tabelas/curva_cv_{2e6,3p16e6,1e6p5,6e6}.txt` | curvas densas de `CV(alpha)` (`baseline`), 1201 pontos cada, entrada do ajuste de curvatura de §8 | opcional |
| `codigo/medir-escalas-intermediarias.sh` | os nove passos, com a verificacao dupla de cada `sed` | opcional |
| `codigo/find_theta_refinado.patch` | o patch extraido por script, `sha256` `3d5596c9...` | opcional |
| `propostas.md` | material para `OP-332`, `OP-345` e `OP-341`, e propostas de tarefa | opcional |

**Nao precisei de nenhuma saida que a allowlist nao tivesse.** A allowlist larga desta montagem
(`OP-344`) cobriu inclusive o `stdout` do controle de reproducao a 10^6 — que e exatamente o que
faltou em `T-094`, e por isso as duas celulas novas de §11 existem.

## research/tarefas/T-097/outbox/codigo/medir-escalas-intermediarias.sh

#!/usr/bin/env bash
# T-097 - medir ambas-baseline em escalas intermediarias entre 10^6 e 10^7.
# Uso: medir-escalas-intermediarias.sh <MAX_P_literal> <sufixo> <variante>
#   variante: baseline | grade | amostras | ambas
# Executa os nove passos de bundle/instrucoes.md secao "A edicao".
set -euo pipefail

MAXP="$1"; SUF="$2"; VAR="$3"
W="$(cd "$(dirname "$0")" && pwd)"
SRC_CONGELADO="$W/src/base.cpp"          # copia bit-identica ao fonte congelado
REFINADO="$W/src/refinado.cpp"           # base + patch do refinador
SHA_ESPERADO="bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a"
OUT="$W/out/saida_${VAR}_${SUF}.txt"
BIN="$W/log/m2log_${VAR}_${SUF}.exe"
EDIT="$W/log/edit_${VAR}_${SUF}.cpp"

# 1. fonte congelado - confere o sha256 ANTES de cada bloco
SHA_SRC="$(sha256sum "$SRC_CONGELADO" | awk '{print $1}')"
if [ "$SHA_SRC" != "$SHA_ESPERADO" ]; then
  echo "ABORT: sha256 do fonte congelado nao confere ($SHA_SRC)" >&2; exit 1
fi

cp "$REFINADO" "$EDIT"

# 7. cada sed conferido nos dois sentidos: constante nova presente E antiga ausente
chk() { # chk <arquivo> <regex_nova> <regex_antiga> <rotulo>
  local f="$1" nova="$2" velha="$3" rot="$4"
  local cn cv
  cn=$(grep -cF -- "$nova" "$f" || true)
  cv=$(grep -cF -- "$velha" "$f" || true)
  if [ "$cn" -lt 1 ] || [ "$cv" -ne 0 ]; then
    echo "ABORT: sed '$rot' nao pegou (nova=$cn antiga=$cv)" >&2; exit 1
  fi
  echo "  SED_OK $rot: nova='$nova' n=$cn | antiga='$velha' n=$cv"
}

SEDLOG=""
# 6. MAX_P - o unico grau de liberdade novo
sed -i "s/MAX_P=1000000000LL/MAX_P=${MAXP}LL/" "$EDIT"
SEDLOG="$SEDLOG
$(chk "$EDIT" "MAX_P=${MAXP}LL" "MAX_P=1000000000LL" "MAX_P")"

# 4. Troca A (grade de busca em alpha) - so em grade e ambas
if [ "$VAR" = "grade" ] || [ "$VAR" = "ambas" ]; then
  sed -i "s/ti<4000/ti<3000/" "$EDIT"
  sed -i "s/alpha=-0\.3+1\.0\*ti\/3999\.0/alpha=-0.2+0.8*ti\/2999.0/" "$EDIT"
  SEDLOG="$SEDLOG
$(chk "$EDIT" "ti<3000" "ti<4000" "trocaA-contagem")"
  SEDLOG="$SEDLOG
$(chk "$EDIT" "alpha=-0.2+0.8*ti/2999.0" "alpha=-0.3+1.0*ti/3999.0" "trocaA-passo")"
fi

# 5. Troca B (numero de alvos de amostragem) - so em amostras e ambas
if [ "$VAR" = "amostras" ] || [ "$VAR" = "ambas" ]; then
  sed -i "s/i<1200/i<1000/" "$EDIT"
  sed -i "s/\*i\/1199\.0/*i\/999.0/" "$EDIT"
  SEDLOG="$SEDLOG
$(chk "$EDIT" "i<1000" "i<1200" "trocaB-contagem")"
  SEDLOG="$SEDLOG
$(chk "$EDIT" "*i/999.0" "*i/1199.0" "trocaB-passo")"
fi

# controle negativo: em baseline nenhuma das duas trocas pode ter entrado
if [ "$VAR" = "baseline" ]; then
  grep -qF "ti<4000" "$EDIT" || { echo "ABORT: baseline perdeu ti<4000" >&2; exit 1; }
  grep -qF "i<1200"  "$EDIT" || { echo "ABORT: baseline perdeu i<1200"  >&2; exit 1; }
  SEDLOG="$SEDLOG
  SED_OK baseline: ti<4000 e i<1200 intactos (nenhuma troca aplicada)"
fi

SHA_EDIT="$(sha256sum "$EDIT" | awk '{print $1}')"
CC="g++ -O3 -march=native -std=c++17 -o m2log $(basename "$EDIT") -lm"

# 8. compilacao - a linha do cabecalho do proprio fonte (:11)
T0C=$(date +%s.%N)
g++ -O3 -march=native -std=c++17 -o "$BIN" "$EDIT" -lm
T1C=$(date +%s.%N)

{
  echo "# T-097 saida bruta - variante=${VAR} escala=${SUF}"
  echo "sha256_fonte_congelado = $SHA_SRC"
  echo "sha256_copia_editada   = $SHA_EDIT"
  echo "gpp_version            = $(g++ --version | head -1)"
  echo "linha_de_compilacao    = $CC"
  echo "escala                 = ${SUF}"
  echo "MAX_P                  = ${MAXP}"
  echo "variante               = ${VAR}"
  echo "tempo_de_compilacao_s  = $(awk "BEGIN{printf \"%.3f\", $T1C-$T0C}")"
  echo "verificacao_dos_sed (nos dois sentidos):$SEDLOG"
  echo "----------------------------------------------------------------"
} > "$OUT"

# 9. execucao, com date +%s.%N em volta
T0=$(date +%s.%N)
"$BIN" >> "$OUT" 2>&1
T1=$(date +%s.%N)
echo "----------------------------------------------------------------" >> "$OUT"
echo "tempo_de_parede_s = $(awk "BEGIN{printf \"%.3f\", $T1-$T0}")" >> "$OUT"

echo "OK ${VAR}_${SUF}  parede=$(awk "BEGIN{printf \"%.3f\", $T1-$T0}")s  compila=$(awk "BEGIN{printf \"%.3f\", $T1C-$T0C}")s"

## research/tarefas/T-104/outbox/codigo/medir-duplamente-restrito.sh

#!/usr/bin/env bash
# T-104 — cadeia de 3 patches + 8 corridas obrigatorias + controles de reproducao.
# Uso: bash medir-duplamente-restrito.sh preparar <variante> <escala_literal> <tag>
#      bash medir-duplamente-restrito.sh rodar <tag> <arquivo_de_saida>
set -euo pipefail
SHA_BASE=bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a
CC="g++ -O3 -march=native -std=c++17"

preparar() {  # $1=variante(baseline|ambas) $2=literal MAX_P $3=tag
  local var="$1" maxp="$2" tag="$3"
  cp dd.cpp "src_$tag.cpp"
  sed -i "s|const i64 MAX_P=1000000000LL;|const i64 MAX_P=${maxp};|" "src_$tag.cpp"
  if [ "$var" = "ambas" ]; then
    # troca A (grade de alpha)
    sed -i 's|ti<4000|ti<3000|; s|alpha=-0\.3+1\.0\*ti/3999\.0|alpha=-0.2+0.8*ti/2999.0|' "src_$tag.cpp"
    # troca B (contagem de alvos de amostra)
    sed -i 's|i<1200|i<1000|; s|\*i/1199\.0|*i/999.0|' "src_$tag.cpp"
  fi
  # conferencia nos dois sentidos, por variante
  local eA eB
  if [ "$var" = "ambas" ]; then eA=1; eB=1; else eA=0; eB=0; fi
  chk "$tag" 'ti<3000' "$eA"; chk "$tag" 'alpha=-0.2+0.8*ti/2999.0' "$eA"
  chk "$tag" 'i<1000'  "$eB"; chk "$tag" '*i/999.0' "$eB"
  chk "$tag" "const i64 MAX_P=${maxp};" 1
  chk "$tag" 'double mu = mu_R2;' 1
  chk "$tag" 'if(s.X<5e2||s.X>5e6)continue;' 1
  chk "$tag" 'w<NW_CV;w++' 3
  chk "$tag" 'w<NW;w++' 0
  chk "$tag" 'wi<NW;wi++' 1
  $CC -o "m2log_$tag" "src_$tag.cpp" -lm
}

chk() { local n; n=$(grep -c -F "$2" "src_$1.cpp" || true)
  [ "$n" = "$3" ] || { echo "CHECK FALHOU [$1] <<$2>> esperado=$3 obtido=$n" >&2; exit 1; }; }

rodar() {  # $1=tag $2=saida
  local tag="$1" out="$2"
  { echo "# T-104 — corrida duplamente restrita (CV em 4 janelas + detrending em [5e2,5e6], leitura R2 de mu)"
    echo "# fonte_congelado_sha256   = $SHA_BASE  (m2_ec_logdetrend.cpp)"
    echo "# apos_find_theta_refinado = $(sha256sum refinado.cpp | cut -d' ' -f1)"
    echo "# copia_editada            = src_$tag.cpp"
    echo "# copia_editada_sha256     = $(sha256sum "src_$tag.cpp" | cut -d' ' -f1)"
    echo "# binario_sha256           = $(sha256sum m2log_$tag.exe | cut -d' ' -f1)"
    echo "# linha_de_compilacao      = $CC -o m2log_$tag src_$tag.cpp -lm"
    echo "# gcc                      = $(g++ -dumpversion)"
    echo "# host_nproc               = $(nproc)"
    echo "#"
  } > "$out"
  local t0 t1
  t0=$(date +%s.%N)
  "./m2log_$tag" >> "$out" 2>"log_$tag.err"
  t1=$(date +%s.%N)
  echo "" >> "$out"
  echo "tempo_de_parede_s = $(awk -v a="$t0" -v b="$t1" 'BEGIN{printf "%.1f", b-a}')" >> "$out"
}

"$@"

## research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp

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

## research/tarefas/T-235/outbox/resultado.md

---
id: RES-T-235
tipo_documento: evidencia.resultado_experimento
estado_documental: rascunho
autoria: Guilherme Farias Lima
tarefa_id: T-235
criado_em: 2026-10-11
atualizado_em: 2026-10-12
---

# RES-T-235 — sucessor corrigido de `cornacchia` (m2_ec_fast.cpp)

## 1. Pre-registro (escrito antes de compilar qualquer coisa)

Bundle `bundle:4e0bfb74-a350-4cb0-a359-98ab3932a8f8`. Objeto: `cornacchia` (l.16-66) da copia
congelada de `m2_ec_fast.cpp` (sha256 `4a367ad3ab25...`). Hipotese de partida de Guilherme Farias
Lima via `OP-893` / `RC-T-229` A1.

Tres bracos no MESMO binario, MESMA faixa (`p = 1 mod 3`, `7 <= p <= 10^6`):

- `ORIG` — `cornacchia` verbatim (contagem "antes");
- `A` — leitura LITERAL dos dois consertos de `OP-893`: l.22 passa a buscar nao-residuo CUBICO, e o
  laco de candidatos passa a testar tambem `u = 2*bb`; todo o resto identico a `ORIG`;
- `S` — o sucessor entregue: Cornacchia padrao para `p = x^2 + 3y^2` (raiz `sqrt(-3) = 2w+1` com
  `w` raiz cubica primitiva da unidade, reducao euclidiana ate `b^2 < p`, teste `(p-b^2)/3 = y^2`),
  com conversao explicita `(x,y) -> (s,t)` e saida normalizada `s <= t`.

Ground truth `eisenstein_bf` (verbatim, l.68-78), que devolve o par com `s` minimo e `t >= s`.

**Hipotese H-S:** se a raiz `sqrt(-3)` vier de um nao-residuo cubico e a reducao parar no primeiro
resto `b < sqrt(p)`, entao `p - b^2 = 3y^2` em todo primo `p = 1 mod 3`, porque `Z[sqrt(-3)]` tem
numero de classes 1 para a forma `x^2+3y^2` e o teorema de Cornacchia garante que o primeiro resto
abaixo de `sqrt(p)` e o `x` da representacao.
- Predicao: `S` devolve `false` em 0 primos e diverge (par ordenado) de `eisenstein_bf` em 0.
- Sucesso: `false(S) <= 1%` dos primos da faixa (39231 segundo OP-893 [relato: OP-893]) e divergencias = 0 (criterio da tarefa).
- Morte (da tarefa, pre-registrado no front matter): `false(S) > 1%` ou divergencia >= 1.

**Hipotese H-A (diagnostica, de OP-893):** os dois consertos literais bastam (`false(A) = 0`).
Predicao contraria derivada AGORA, antes de medir: com `u = 2b, v = 2y`, os candidatos do laco
devolvem `s = (u-v)/2 = b-y` (exige `b >= y`), `s = (u+v)/2` (nao satisfaz a forma em geral) e
`s = |u-v|/2 = |b-y|, t = 2y` (so vale se `b >= y`). Quando `b < y` a representacao correta e
`(y-b, b+y)`, cujo `u = 2s+t = 3y-b` nenhum candidato gera. Predicao: `A` ainda falha nos primos
em que o `b` da reducao satisfaz `b < y`; contar esses casos. `A` nao e o entregavel; e teste de
OP-893.

Rigor pretendido: R2 (verificacao computacional exaustiva numa faixa finita, com ground truth
independente). Nao e prova para todo `p`.

Controles: ground truth no output (`pi(10^6) = 78498`, 39231 primos na faixa [relato: OP-893], contagem `ORIG`
reproduzindo `33553 / 13042 / 20511` de OP-893); toda saida `true` de qualquer braco e conferida
por `s^2+st+t^2 = p`; tentativa de refutacao de `S` fora da faixa (ate `10^7`).

## 2. Execucao (comandos, na ordem)

Maquina: Windows 11, g++ 15.2.0 (MinGW-W64 UCRT), node v26.7.0 (`g++ --version`, `node --version`).

```
node codigo/gera-medicao.js <m2_ec_fast.cpp do bundle> codigo/cornacchia-sucessor.cpp <saida>/medicao.cpp
   -> fonte sha256 = 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e
   -> linhas verbatim = 1..79 de 312 (inclui cornacchia original e eisenstein_bf); sucessor sha256 = 82eb6a18f819...
g++ -O2 -std=c++17 -o medicao.exe medicao.cpp
g++ -O2 -std=c++17 -DCORNACCHIA_V2_SELFTEST -o self.exe cornacchia-sucessor.cpp && ./self.exe   -> selftest_falhas=0 (12 primos, tabela a mao)
./medicao.exe 1000000   -> tabelas/medicao-1e6.txt
./medicao.exe 10000000  -> tabelas/medicao-1e7.txt   (refutacao fora da faixa; 5 s de parede)
```
O gerador e a `main` (`codigo/main-medicao.inc`) estao na outbox; o `.cpp` gerado e regeneravel e nao foi guardado.

## 3. Ground truth (impresso antes das contagens, `tabelas/medicao-1e6.txt`)

- `pi(10^6) = 78498` reproduzido; `primos_na_faixa = 39231`; `eisenstein_bf_false_ou_invalido = 0` (o
  oraculo representa todos os 39231 e cada par satisfaz `s^2+st+t^2 = p`);
- `ORIG false = 33553 (g_cubo 13042, g_nao_cubo 20511)` — reproduz exatamente os numeros de OP-893.

## 4. Resultado, faixa p = 1 mod 3, 7 <= p <= 10^6 (39231 primos; fonte: `tabelas/medicao-1e6.txt`)

| braco | cai no fallback (`false`) | `true` com representacao invalida | diverge de `eisenstein_bf` |
|---|---|---|---|
| ORIG (antes) | 33553 (85,53%) | 0 | 0 normalizado; 5677 como par ordenado (so ordem de s,t) |
| A (2 consertos literais de OP-893) | 13082 (33,35%) | 0 | 0 normalizado; 13017 ordenado |
| **S (sucessor entregue)** | **0 (0%)** | 0 | **0, mesmo como par ordenado (s,t) contra a ordem de `eisenstein_bf` (s <= t); o `cornacchia` original difere dessa ordem em 5677 de 39231 pares** |

Normalizacao: `eisenstein_bf` devolve `s` minimo com `t >= s`; "normalizado" compara `(min,max)`; S
ja sai com `s <= t`, entao a comparacao de S e a do par ordenado, a mais estrita. A ordem de referencia
da tabela e a de `eisenstein_bf` (s <= t); a saida do ORIG nao a respeita em 5677 pares (`div_par_ordenado`).
Unicidade pressuposta: o oraculo e `rep_ok` tratam `(s,t)` com `0 <= s <= t` e `s^2+st+t^2 = p` como a
representacao unica de p; isso e premissa (fato classico sobre primos p = 1 mod 3, nao reprovado aqui),
e a medicao nao a testa: `rep_ok` confere a identidade, nao a unicidade.

Refutacao fora da faixa (`tabelas/medicao-1e7.txt`, 332194 primos ate 10^7): S `false = 0`, divergencia 0,
representacao invalida 0; ORIG `false = 285128`, A `false = 110814`.

## 5. Leitura

- Criterio de morte da tarefa (`false(S) > 1%` ou divergencia >= 1): **NAO disparou** nesta medicao
  (0 e 0). Rigor R2: exaustivo em 39231 primos (e 332194 ate 10^7) contra um oraculo independente
  (forca bruta); nao e prova para todo p.
- H-A (diagnostica de OP-893) **refutada na parte "os dois consertos bastam"**: A ainda cai no fallback
  em 13082 primos. Nos 13082, o `bf` tem `t` impar, que equivale ao caso `x < y` previsto no pre-registro
  (`t` par <=> `x >= y`, derivado das formulas de conversao; a checagem direta e `a_false_xlty == a_false`).
  Os dois consertos de OP-893 sao necessarios mas nao suficientes: falta a conversao `(x,y) -> (s,t)` do caso x<y.
- O ganho de S nao vem so de acertar a raiz: S tambem troca o criterio de parada do laco. Esta medicao
  nao isola a contribuicao de cada mudanca de S alem do que ORIG vs A mostra.
- Tempo: nao medido (informativo e fora do criterio; OP-893 sobre tempo ate 10^8 NAO foi tentado).

## 6. Onde o integrador coloca o sucessor

Copiar `outbox/codigo/cornacchia-sucessor.cpp` para `research/evidencias/cornacchia-v2.cpp` sem editar o
corpo (cabecalho `research-meta` e comentario "Sucessor de ..." ja estao no arquivo; ajustar `id` se o
validador exigir), com `.log.md` e sidecar conforme `AGENTS.md` 2.6/2.8. `gera-medicao.js` e
`main-medicao.inc` acompanham como evidencia regeneravel. Em `m2_ec_fast.cpp` (legado, intocado) a
troca `cornacchia(p,s,t)` por `cornacchia_v2(p,s,t)` em `compute_ap_fast` **NAO e drop-in**: a guarda
`c[i]==-c[0]` do chamador depende da ordem (s,t), que o sucessor muda (s <= t) em relacao ao original; o
parecer RC-T-235 mediu 33 regressoes de a_p em 1609 primos (ex. p=3547) [relato: RC-T-235, nao reproduzido
nesta tarefa]. A troca exige revisar essa guarda; o defeito de `compute_ap_fast` esta em OP-899. Esta tarefa
nao edita o chamador.

## 7. Transferencia

A estrutura abstrata (conserto de caso-limite por construcao: verificar a identidade em vez de
confiar em candidatos heuristicos, e medir contra um oraculo por forca bruta) se aplica a outras
funcoes `*_fast` do mesmo arquivo? Resposta: **sim, como hipotese**. Candidatas: demais rotinas de `m2_ec_fast.cpp`
que tem fallback (`eisenstein_bf`-like). Custo de testar: baixo (minutos, mesmo modelo). Risco de falsa
analogia: alto; cada rotina tem outro defeito possivel. Transferencia gera hipotese, nao prova.

## 8. Impedimentos

Nenhum. Preflight rodado ao fim (resultado no relato de entrega).

## research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp

// research-meta
// id: research.tarefas.t-235.cornacchia-sucessor
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-11
// atualizado_em: 2026-10-11
//
// Sucessor de `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp`,
// funcao `cornacchia` (l.16-66, sha256 do arquivo 4a367ad3ab25...), entregue por T-235 para
// resolver `OP-893`. A fonte legada NAO e editada; este arquivo e a versao corrigida.
//
// O QUE MUDA, E SO ISSO (mesma assinatura e mesmo contrato de saida de `eisenstein_bf`):
//   1. a raiz cubica primitiva da unidade vem de um nao-residuo CUBICO h (h^((p-1)/3) != 1);
//      a original usava o menor nao-residuo QUADRATICO, que e cubo em parte dos primos, e entao
//      w = 1 e r = 3 nao e sqrt(-3);
//   2. a reducao euclidiana para no primeiro resto b < sqrt(p) (Cornacchia padrao) e testa
//      p - b^2 = 3y^2 diretamente; a original testava candidatos u de 4p = u^2 + 3v^2 e nunca
//      u = 2b, que e a solucao;
//   3. a conversao p = x^2 + 3y^2 -> p = s^2 + st + t^2 cobre os dois casos:
//      x >= y -> (x-y, 2y);  x < y -> (y-x, x+y). Saida normalizada 0 <= s <= t, o mesmo par
//      que `eisenstein_bf` devolve (s minimo).
//
// Dominio: p primo com p = 3 ou p = 1 (mod 3), p < 2^31 (s,t cabem em int). Fora dele devolve
// false, e o chamador cai no fallback, como antes. Custo: O(log p) multiplicacoes modulares para
// achar h e w (h pequeno na pratica) mais O(log p) passos de Euclides.
//
// Uso em m2_ec_fast.cpp: trocar `cornacchia(p,s,t)` por `cornacchia_v2(p,s,t)` em
// compute_ap_fast. Medicao e ground truth: research/tarefas/T-235/outbox/codigo/gera-medicao.js.
// Auto-teste isolado: g++ -O2 -std=c++17 -DCORNACCHIA_V2_SELFTEST cornacchia-sucessor.cpp
#include <cmath>

namespace cornacchia_v2_detail {
typedef long long ll;
static inline ll mulm(ll a, ll b, ll m) { return (ll)((__int128)a * b % m); }
static inline ll powm(ll b, ll e, ll m) {
    ll r = 1; b %= m; if (b < 0) b += m;
    while (e > 0) { if (e & 1) r = mulm(r, b, m); b = mulm(b, b, m); e >>= 1; }
    return r;
}
static inline bool raiz_exata(ll x, ll &r) {
    if (x < 0) return false;
    r = (ll)std::sqrt((double)x);
    while (r > 0 && r * r > x) r--;
    while ((r + 1) * (r + 1) <= x) r++;
    return r * r == x;
}
}  // namespace cornacchia_v2_detail

// p = s^2 + s*t + t^2 com 0 <= s <= t.
inline bool cornacchia_v2(long long p, int &s_out, int &t_out) {
    using namespace cornacchia_v2_detail;
    if (p == 3) { s_out = 1; t_out = 1; return true; }
    if (p < 7 || p % 3 != 1) return false;
    ll h = 2; while (powm(h, (p - 1) / 3, p) == 1) h++;   // nao-residuo cubico (conserto 1)
    ll w = powm(h, (p - 1) / 3, p);                        // w^3 = 1, w != 1
    ll r = (2 * w + 1) % p;                                // r^2 = 4(w^2+w+1) - 3 = -3 (mod p)
    if (mulm(r, r, p) != p - 3) return false;              // defensivo: so falha se p nao for primo
    for (int tentativa = 0; tentativa < 2; tentativa++) {
        ll a = p, b = tentativa ? p - r : r;
        while (b * b >= p) { ll t = a % b; a = b; b = t; } // primeiro resto < sqrt(p) (conserto 2)
        ll resto = p - b * b, y;
        if (resto % 3 != 0 || !raiz_exata(resto / 3, y) || y == 0) continue;
        ll x = b, s, t;                                    // p = x^2 + 3y^2 (conserto 3)
        if (x >= y) { s = x - y; t = 2 * y; } else { s = y - x; t = x + y; }
        if (s > t) { ll k = s; s = t; t = k; }
        if (s * s + s * t + t * t != p) continue;
        s_out = (int)s; t_out = (int)t;
        return true;
    }
    return false;
}

#ifdef CORNACCHIA_V2_SELFTEST
#include <cstdio>
// Tabela conhecida, conferivel a mao: 7 = 1+2+4, 13 = 1+3+9, 19 = 2+6+9... (s,t) com s <= t.
int main() {
    const long long ps[] = {3, 7, 13, 19, 31, 37, 43, 61, 67, 73, 79, 97};
    const int ss[] = {1, 1, 1, 2, 1, 3, 1, 4, 2, 1, 3, 3};
    const int ts[] = {1, 2, 3, 3, 5, 4, 6, 5, 7, 8, 7, 8};
    int falhas = 0;
    for (int i = 0; i < 12; i++) {
        int s = -1, t = -1; bool ok = cornacchia_v2(ps[i], s, t);
        bool certo = ok && s == ss[i] && t == ts[i];
        printf("p=%lld esperado=(%d,%d) obtido=(%d,%d) %s\n", ps[i], ss[i], ts[i], s, t, certo ? "ok" : "FALHA");
        if (!certo) falhas++;
    }
    printf("selftest_falhas=%d\n", falhas);
    return falhas ? 1 : 0;
}
#endif

## research/tarefas/T-235/outbox/codigo/gera-medicao.js

// research-meta
// id: research.tarefas.t-235.gera-medicao
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-11
// atualizado_em: 2026-10-11
//
// Gera medicao.cpp: l.1..(antes de "struct Pt") da copia congelada de m2_ec_fast.cpp VERBATIM
// (cornacchia ORIGINAL + eisenstein_bf), o braco A (original com os dois consertos literais de
// OP-893, aplicados por substituicao textual com asserção de unicidade), o sucessor S
// (cornacchia-sucessor.cpp, incluido tal como esta) e um main de contagem.
// Uso: node gera-medicao.js <m2_ec_fast.cpp do bundle> <cornacchia-sucessor.cpp> <saida.cpp>
const fs = require("fs");
const crypto = require("crypto");
function unico(txt, de, para) {
  const n = txt.split(de).length - 1;
  if (n !== 1) throw new Error(`substituicao nao unica (${n}): ${de}`);
  return txt.replace(de, () => para);
}
function main() {
  const [src, suc, out] = process.argv.slice(2);
  const raw = fs.readFileSync(src);
  const linhas = raw.toString("utf8").split("\n");
  const fim = linhas.findIndex((l) => l.startsWith("struct Pt"));
  if (fim < 0) throw new Error("marcador struct Pt nao achado");
  const corpo = linhas.slice(0, fim).join("\n");
  const iniC = corpo.indexOf("bool cornacchia(");
  const fimC = corpo.indexOf("// Fallback brute-force Eisenstein");
  let a = corpo.slice(iniC, fimC);
  a = unico(a, "bool cornacchia(", "bool cornacchia_A(");
  a = unico(a, "while(powmod(g,(p-1)/2,p)!=p-1)g++;", "while(powmod(g,(p-1)/3,p)==1)g++;");
  a = unico(a, "for(int k=0;k<4;k++){", "for(int k=0;k<5;k++){");
  a = unico(a, "if(k%2==1)u=p-bb;", "if(k%2==1)u=p-bb; if(k==4)u=2*bb;");
  const sucTxt = fs.readFileSync(suc, "utf8");
  const mainTxt = fs.readFileSync(path_main(), "utf8");
  fs.writeFileSync(out, corpo + "\n// ---- braco A (gerado por gera-medicao.js) ----\n" + a +
    "\n// ---- braco S: cornacchia-sucessor.cpp, incluido integralmente ----\n" + sucTxt + "\n" + mainTxt);
  const h = (b) => crypto.createHash("sha256").update(b).digest("hex");
  console.log(`fonte sha256 = ${h(raw)}`);
  console.log(`linhas verbatim = 1..${fim} de ${linhas.length}; sucessor sha256 = ${h(fs.readFileSync(suc))}`);
}
function path_main() { return require("path").join(__dirname, "main-medicao.inc"); }
module.exports = { main };
if (require.main === module) main();

## research/tarefas/T-235/outbox/codigo/main-medicao.inc

// ---- main de contagem (T-235; nao faz parte de m2_ec_fast.cpp) ----
#include <cstdlib>
static bool rep_ok(i64 p,int s,int t){ return s>=0 && t>=0 && (i64)s*s+(i64)s*t+(i64)t*t==p; }
int main(int argc,char**argv){
    i64 PMAX = argc>1 ? atoll(argv[1]) : 1000000;
    std::vector<char> c(PMAX+1,0); c[0]=c[1]=1;
    for(i64 i=2;i*i<=PMAX;i++) if(!c[i]) for(i64 j=i*i;j<=PMAX;j+=i) c[j]=1;
    i64 pi6=0; for(i64 i=2;i<=1000000 && i<=PMAX;i++) if(!c[i]) pi6++;
    printf("ground_truth pi(min(PMAX,10^6)) = %lld (esperado 78498 se PMAX>=10^6)\n", pi6);
    i64 total=0;
    i64 o_false=0, o_false_gcubo=0, o_false_gnaocubo=0, o_true_div=0, o_true_div_ord=0, o_true_errado=0;
    i64 a_false=0, a_false_xlty=0, a_true_div=0, a_true_div_ord=0, a_true_errado=0;
    i64 s_false=0, s_div=0, s_div_ord=0, s_errado=0, bf_false=0;
    for(i64 p=7;p<=PMAX;p++){
        if(c[p]||p%3!=1) continue;
        total++;
        i64 g=2; while(powmod(g,(p-1)/2,p)!=p-1) g++;
        bool gcubo = powmod(g,(p-1)/3,p)==1;
        int bs=0,bt=0; bool bok=eisenstein_bf(p,bs,bt);
        if(!bok||!rep_ok(p,bs,bt)){ bf_false++; continue; }
        int s=0,t=0;
        bool ok=cornacchia(p,s,t);
        if(!ok){ o_false++; if(gcubo)o_false_gcubo++; else o_false_gnaocubo++; }
        else {
            if(!rep_ok(p,s,t)) o_true_errado++;
            int lo=s<t?s:t, hi=s<t?t:s;
            if(lo!=bs||hi!=bt) o_true_div++;
            if(s!=bs||t!=bt) o_true_div_ord++;
        }
        s=0;t=0; ok=cornacchia_A(p,s,t);
        if(!ok){ a_false++; bool xlty = (bt%2==0) ? false : true; if(xlty)a_false_xlty++; }
        else {
            if(!rep_ok(p,s,t)) a_true_errado++;
            int lo=s<t?s:t, hi=s<t?t:s;
            if(lo!=bs||hi!=bt) a_true_div++;
            if(s!=bs||t!=bt) a_true_div_ord++;
        }
        s=-1;t=-1; ok=cornacchia_v2(p,s,t);
        if(!ok) s_false++;
        else {
            if(!rep_ok(p,s,t)) s_errado++;
            if(s!=bs||t!=bt) s_div++;               // comparacao do PAR ORDENADO (s,t) com eisenstein_bf
            int lo=s<t?s:t, hi=s<t?t:s;
            if(lo!=bs||hi!=bt) s_div_ord++;           // comparacao normalizada (min,max)
        }
    }
    printf("faixa: p = 1 mod 3, 7 <= p <= %lld\n", PMAX);
    printf("primos_na_faixa = %lld\n", total);
    printf("eisenstein_bf_false_ou_invalido = %lld\n", bf_false);
    printf("ORIG false = %lld (g_cubo %lld, g_nao_cubo %lld)\n", o_false, o_false_gcubo, o_false_gnaocubo);
    printf("ORIG true: rep_invalida=%lld div_par_ordenado=%lld div_normalizado=%lld\n", o_true_errado, o_true_div_ord, o_true_div);
    printf("A    false = %lld (dos quais com t de bf impar i.e. x<y: %lld)\n", a_false, a_false_xlty);
    printf("A    true: rep_invalida=%lld div_par_ordenado=%lld div_normalizado=%lld\n", a_true_errado, a_true_div_ord, a_true_div);
    printf("S    false = %lld  (%.6f%% dos primos da faixa)\n", s_false, total? 100.0*s_false/total : 0.0);
    printf("S    true: rep_invalida=%lld div_par_ordenado_vs_bf=%lld div_normalizado_vs_bf=%lld\n", s_errado, s_div, s_div_ord);
    return 0;
}

## research/revisoes/RC-T-235-medicao-do-sucessor-cornacchia-v2-sobrevive-recomendacao-de-.md

---
id: RC-T-235
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-235
ator: critico-T235-s1
severidade: maior
estado: resolvida
origem: T-235 resultado_entregue
criado_em: 2026-10-11T22:51:46-03:00
atualizado_em: 2026-10-11T22:59:02-03:00
---

# RC-T-235 — Medicao do sucessor cornacchia_v2 sobrevive; recomendacao de troca em compute_ap_fast nao

## Contrato e execução

Prometido: sucessor cai no fallback em <=1% dos 39231 primos p=1 mod 3 (7<=p<=10^6) e coincide com `eisenstein_bf`. Medido: 0 e 0; R2. Reproduzi no scratchpad (`critico-t235/`): `node gera-medicao.js <m2_ec_fast.cpp> cornacchia-sucessor.cpp medicao.cpp` (sha256 da fonte 4a367ad3... confere), `g++ 15.2.0 -O2 -std=c++17`, `medicao.exe 1000000` e `medicao.exe 10000000`: saída idêntica a `tabelas/medicao-1e6.txt` (`diff` sem diferença) e a `medicao-1e7.txt` (única diferença: as linhas `real/user/sys` coladas na tabela). Selftest 12 primos: `selftest_falhas=0`. Lacuna: o contrato é só sobre `cornacchia`; o uso recomendado em `resultado.md` §6 (trocar por `cornacchia_v2` em `compute_ap_fast`) vai além do que foi medido.

## Achados

1. **maior — a troca recomendada em §6 piora a_p em parte dos primos.** `compute_ap_fast` é sensível à ORDEM de (s,t): o laço `if(i>0&&(c[i]==c[0]||c[i]==-c[0]))continue;` nunca testa `-c[0]`, com `c[0]=2s+t`. O original às vezes devolve s>t (5677 pares ordenados divergentes até 10^6, tabela do executor); `cornacchia_v2` devolve sempre s<=t. Teste meu (`t2.cpp`, scratchpad; `compute_ap_fast` verbatim vs mesma função com `cornacchia_v2`, vs contagem de pontos por força bruta, 1609 primos p=1 mod 3, 13<=p<30000): original correto em 1319, v2 correto em 1330, **regressões (original certo, v2 errado) = 33**, melhorias = 44; exemplo p=3547: original `(58,3)` dá a_p=-64 (correto), v2 `(3,58)` dá `c[0]=64`, `-64` é pulado, retorna 0. Removendo só essa guarda de `-c[0]` (`t3.cpp`), original e v2 ficam ambos em 1605/1609 e regressões = 0: a causa é a guarda do chamador, não o sucessor. O resultado diz que a troca é "nota de uso"; sem aviso, quem a aplicar degrada a_p em ~2% dos primos testados. Menor conserto: acrescentar em §6 que a troca exige também corrigir/revisar a guarda `-c[0]` (ou que v2 não é drop-in), sem exigir experimento novo.
2. **menor — "diverge 0 como par ordenado" é verdade só contra `eisenstein_bf`, não contra o original.** O texto da tarefa e a tabela (A, ORIG) deixam isso claro, mas a frase pode ser lida como "mesma ordem que o código que o chamador usa hoje". Menor conserto: dizer explicitamente que a ordem de referência é a do fallback `eisenstein_bf` (s<=t) e que a do `cornacchia` original difere em 5677 de 39231.
3. **menor — oráculo.** `eisenstein_bf` é verbatim do original, algoritmo independente (busca exaustiva em s), sem código compartilhado com o sucessor; o que compartilham é `rep_ok` (conferência s²+st+t²=p), que é a definição, e a unicidade da representação com 0<=s<=t. Não encontrei defeito; registro porque a unicidade não foi declarada no resultado.

## Explicação rival

Que a "0 de 39231" seja artefato de medir contra o oráculo errado ou de contagem: excluída (reproduzi as contagens; oráculo independente; `rep_invalida=0`). Que o ganho venha só da raiz e não do critério de parada: o executor já declara que não isolou (§5), e isso não afeta a conclusão.

## O que não caiu

Contagens de 10^6 e 10^7 reproduzidas bit a bit. Bordas: p=7 (1,2), p=13 (1,3), p=19 (2,3) e 3 primos 1 mod 3 perto de 2^31 (2147483629, 2147483587, 2147483563) idênticos a `eisenstein_bf`; 3000 primos pseudoaleatórios em [10^6, 2,1·10^9] com 0 falhas, maior não-resíduo cúbico h=19 (`t2.exe`). Sem overflow observado. H-A (os dois consertos literais de OP-893 não bastam: 13082) confere. Lugar de aplicação: `research/evidencias/cornacchia-v2.cpp` ainda não existe (`ls research/evidencias | grep -i cornac` vazio); o arquivo traz bloco `research-meta`; `.log.md`/sidecar ficam com o integrador (conformidade, fora do meu eixo).

## Oportunidades

`compute_ap_fast` descarta `-c[0]` e devolve a_p errado ou 0 em ~18% (1609-1319=290 de 1609 incorretos no teste acima, incluindo 0 espúrios) dos primos testados, independente de cornacchia; registrar como defeito.

## research/oportunidades/OP-899-compute-ap-fast-em-m2-ec-fast-cpp-nunca-testa-c-0-e-erra-a-p.md

---
id: OP-899
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: RC-T-235 achado 1
criado_em: 2026-10-11
atualizado_em: 2026-10-11
---

# OP-899 — compute_ap_fast em m2_ec_fast.cpp nunca testa -c[0] e erra a_p em cerca de 18% dos primos 1 mod 3 testados

## Oportunidade

Em compute_ap_fast (m2_ec_fast.cpp), a guarda que pula c[i]==-c[0] impede testar -c[0]; corrigi-la faz a_p coincidir com a contagem de pontos por forca bruta em 1605 de 1609 primos 1 mod 3 (13<=p<30000), contra 1319 antes.

## Por que vale


Medido em RC-T-235 (scratchpad critico-t235, t2.cpp e t3.cpp): original correto em 1319 de 1609; com a guarda corrigida, 1605. Alem disso a funcao fica sensivel a ordem de (s,t) devolvida por cornacchia.
<!-- ganho concreto, e o que se perde ao não fazer -->

## Custo estimado

<!-- ordem de grandeza, e o que a torna cara -->

## Critério de morte

Morte: se, com a guarda corrigida, a_p nao subir de 1319 para ao menos 1600 acertos de 1609 contra forca bruta.

## Busca de duplicata

Nao buscado alem da fila padrao; registrado por critico, sem triagem.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-893-m2-ec-fast-cpp-cornacchia-devolve-false-em-33553-de-39231-pr.md

---
id: OP-893
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: T-229 proposta 1, diagnostico em RC-T-229 (critico-T229-s1)
criado_em: 2026-10-10
atualizado_em: 2026-10-11
---

# OP-893 — m2_ec_fast.cpp cornacchia devolve false em 33553 de 39231 primos p=1 mod 3 ate 1e6 por dois defeitos de codigo (g quadratico tomado como nao-residuo cubico; candidato u=2b ausente) e cai no fallback O(sqrt p)

## Oportunidade

A função `cornacchia` de `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp`
(sha256 `4a367ad3ab25...`, l.17-67) devolve `false` em **33553 de 39231** primos `p ≡ 1 (mod 3)`,
`7 ≤ p ≤ 10^6`, e as falhas se explicam por **dois defeitos de código**, não por entrada fora do
domínio (o domínio da função é exatamente `p ≡ 1 mod 3`):

1. **13042** falhas: l.21-23 tomam o menor não-resíduo **quadrático** `g` como se fosse
   não-resíduo **cúbico**; quando `g` é cubo, `w = g^((p-1)/3) = 1` e `r = 3` não é `√-3`.
2. **20511** falhas (todas as restantes): a redução euclidiana chega a um `b` com
   `p = b² + 3y²`, mas o laço de candidatos testa `u ∈ {b, p-b, 2p-b}` (e o resto anterior `a`)
   contra `4p = u² + 3v²` e **nunca testa `u = 2b`**, que é a solução.

Falseável: se o Cornacchia padrão (raiz `√-3` correta, redução até `√p`, teste
`(p-b²)/3 = y²`) falhar em algum desses 33553 primos, o diagnóstico 2 está errado.

Medido (`critico-T229-s1`, 2026-10-10, g++ 15.2.0 `-O2`): `diag.cpp` = l.1-79 da cópia congelada
em `research/tarefas/T-229/bundle/arquivos/...` + um `main` de contagem transcrito em `RC-T-229`.
Saída: `total=39231 fail=33553 failCube=13042 failNonCube=20511`; `okCube=0 okNonCube=5678`;
`failNonCube: p=b^2+3y^2 com b da reducao do codigo=20511`; `falhas onde Cornacchia padrao tambem
falha=0`; `eisenstein_bf correto=39231 incorreto_ou_false=0`.

## Por que vale

O cabeçalho (l.1) anuncia "Cornacchia O(log p)"; na faixa medida o caminho anunciado vale para
14,5% dos primos (5678/39231) e o resto cai em `eisenstein_bf`, `O(√p)`. O fallback acerta nos
39231, então o **valor** de `(s,t)` não fica errado nesta faixa — o que fica errado é qualquer
afirmação de custo ou tempo de parede das corridas M2 até `10^9`. Complementa `OP-329`
(`corn_ok`/`corn_fail` declarados e nunca contados): esta é a contagem que aquele contador teria
dado até `10^6`.

## Custo estimado

Baixo para medir (segundos). O conserto exige editar `m2_ec_fast.cpp`, que só existe em
`fontes-legadas/` (dono-exclusivo, como `OP-329` já registrou) — o conserto possível é uma cópia
corrigida fora de `fontes-legadas/`, ou anotação de custo.

## Critério de morte

Morre se uma cópia com os dois consertos (não-resíduo cúbico em l.22; candidato `u = 2b`) ainda
devolver `false` em algum primo `p ≡ 1 (mod 3)` até `10^6`, ou se o tempo de parede medido de
`m2_ec_fast` até `10^8` não mudar mais de 10% com o conserto (o defeito seria real e irrelevante).

## Busca de duplicata

`grep -l -i -E "cornacchia" research/oportunidades/*.md` (GNU grep do Git Bash): `OP-152`
(sentinela 0 em `m2_ec_psie.cpp`), `OP-326` e `OP-329` (contador `corn_fail` abandonado). Nenhuma
mede a taxa de falha nem a causa. Não é duplicata; é complemento de `OP-329`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp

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

## fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md

# M₂ para Curva Elíptica — Resultados

## Resultado

| Medida | θ | CV | Nota |
|--------|:---:|:---:|------|
| **θ_Riemann** (ψ-x, ζ(s)) | **0.503** | 0.019 | M₂ estendido, 10⁶–10¹¹ |
| θ_EC(raw, 50M) | 1.10 | 1.62 | 50.8M primos até 10⁹, sem detrend |
| **θ_EC(detrended, 50M)** | **0.894** | **0.686** | Detrend com π(X) exato |
| θ_EC(detrended, 664K) | 0.96 | 0.78 | Run anterior (10M) |
| θ_EC(S1 raw, 2M) | 0.80 | 1.15 | Primeiro run |

## Interpretação

> [!WARNING]
> O resultado **θ_EC ≈ 0.80 NÃO contradiz GRH**. É um efeito de escala insuficiente.

### Por que θ_EC > 0.5?

Para a zeta de Riemann: $\psi(X) = X + O(X^{1/2+\varepsilon})$. O "X" é o **termo principal**, e nós medimos θ no **resíduo** $\psi(X) - X$.

Para L(E,s): $\sum_{p \leq X} a_p = C \cdot \text{Li}(X) + O(X^{1/2+\varepsilon})$, onde $C$ depende de $L(E,1)$ e do condutor. O problema é:

1. **$C \neq 0$** para rank 0 (confirmado: L(E,1) ≈ 1.53)
2. **Li(X) ~ X/ln(X)** cresce como X^{0.99...}
3. Com apenas X = 2M, o drift $C \cdot \text{Li}(X) \sim X^{1}$ domina o noise $O(X^{0.5})$
4. O M₂ mede θ ≈ 0.8 = média ponderada entre 1.0 (drift) e 0.5 (noise)

### Comparação com M₂ Riemann

| | M₂ Riemann | M₂ EC |
|---|---|---|
| Termo principal | $X$ (exato, subtraído) | $C·\text{Li}(X)$ (desconhecido) |
| Escala usada | 10⁶–10¹¹ (5 décadas) | 10²–2×10⁶ (4.3 décadas) |
| θ em 10⁶ | ~0.52 (já convergindo) | ~0.80 (drift domina) |
| Convergência esperada | 10⁷ | **>10⁸** (precisa subtrair Li) |

### Próximo Passo para Fechar

Para medir θ_EC corretamente, precisamos:

1. **Subtrair o drift**: Estimar $C$ via $L(E,1)$ e computar $\sum a_p - C \cdot \text{Li}(X)$
2. **Ou escalar V9 para 10⁸ primos**: O noise X^{0.5} = 10⁴ dominaria o drift X^{1}/ln(X) ≈ 5×10⁶ — **ainda insuficiente**
3. **Melhor abordagem**: Usar a soma $\sum a_p \cdot \log p / p$ (S3), que converge mais rapidamente

## Dados Observados

S_E(X)/X^{0.5} diverge monotonicamente de ~3 a ~-285 em [100, 2M].
S_E(X)/X^{0.8} oscila entre -2.2 e +1.4 — confirmando θ ≈ 0.8 na escala atual.

## Status

- ✅ `m2_elliptic_grh.cpp` (4s, 148K primos)
- ✅ `m2_ec_detrended.cpp` (26s, 664K primos)
- ✅ `m2_ec_fast.cpp` (**37 min, 50.8M primos, Cornacchia + segmented sieve**)
- 🎯 **θ_EC = 0.894** com detrend exato — redução de 1.10 → 0.89
- 📊 M₂(α=0.40) estável em 6.3 décadas (0.1–0.8)
- 📌 Próximo: detrend de 2ª ordem (subtrair Li(X) exato em vez de tendência linear) pode fechar θ→0.5

## fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md

# C-012: M₂ para L(E,s) — Resultado DEFINITIVO (16/mai/2026)
> Documento base para o claim C-012.

## Experimento Final: 5.76M primos até 10⁸ em C++ (176s)

### 3 somas testadas lado a lado

| Soma | θ medido | R² | Interpretação |
|:----:|:--------:|:--:|:-------------:|
| **S₁ = Σ a_p** | 1.423 | 0.9999 | Cresce ~ X^{3/2}/log X |
| **ψ_E = Σ a_p·log(p)** | **1.500** | **0.9999** | Cresce ~ X^{3/2} (NÃO oscila!) |
| **S₃ = Σ a_p/√p** | **0.918** | **0.9999** | Mais próximo de GRH |

### Por que ψ_E = Σ a_p·log(p) NÃO é o análogo correto para curvas CM

Para ζ(s): ψ(x) = Σ Λ(n) = x + O(x^{1/2+ε})
- O "drift" é x, que é subtraído
- O resíduo ψ(x)-x oscila como x^{1/2}

Para L(E,s) com CM (y² = x³ + 7):
- a_p tem média NÃO-ZERO para primos split: E[a_p | p≡1 mod 3] > 0 (bias do Eisenstein)
- Σ a_p·log(p) ≈ C · ∫₂ˣ √t dt = C · (2/3)X^{3/2} → cresce como X^{3/2}
- NÃO é analogável a ψ(x)-x porque o "drift" é X^{3/2}, não X

### A soma S₃ = Σ a_p/√p é a mais informativa

A normalização a_p/√p transforma o Hasse bound |a_p| ≤ 2√p em |a_p/√p| ≤ 2.
Cada termo é O(1), e a soma acumula um random walk de ~π(X) passos:
- CLT prevê: |S₃| ~ √π(X) ~ √(X/log X) ~ X^{0.5}/√(log X) → θ ≈ 0.5
- Observado: θ ≈ 0.918 (raw), 0.894 (detrended)
- O excesso sobre 0.5 vem do **drift secular** de S₃

### O drift secular

Para a curva CM y² = x³ + 7 com rank 0 e L(E,1) ≈ 1.53:
- A soma Σ a_p/p^s para Re(s) > 1 converge para -L'(E,s)/L(E,s)
- Para s → 1: o polo simples de -L'/L dá um drift logarítmico
- **drift(X) ≈ C · log(X)** onde C depende de L(E,1) e do condutor

O detrending linear (m2_ec_fast.cpp) subtraiu μ·π(X) onde μ = drift médio,
reduzindo θ de 1.10 → 0.894. Mas o drift correto é **logarítmico**, não linear.

### Conclusão

| Método | θ raw | θ detrended | Detrend usado |
|--------|:-----:|:-----------:|:-------------:|
| m2_ec_fast (Σa_p/√p, 50.8M) | 1.10 | **0.894** | Linear (μ·π) |
| m2_ec_psiE (Σa_p·logp, 5.7M) | 1.50 | N/A | Nenhum |

**Veredicto**: O melhor resultado é **θ_detrended = 0.894** do m2_ec_fast.cpp.
Para fechar θ → 0.5, é necessário:
1. Detrending de 2ª ordem: subtrair C·log(X) em vez de μ·π(X)
2. Escalar para 10¹⁰+ primos (mais décadas para convergência)
3. Calcular C analiticamente via L(E,1) e condutor N_E

### Estado: ⚠️ PARCIAL COM DIAGNÓSTICO COMPLETO

A oportunidade 2 está MAPEADA com precisão cirúrgica:
- A soma Σ a_p/√p é a correta (não Σ a_p·log p)
- O drift é logarítmico (não linear)
- θ_raw = 0.918, θ_linear = 0.894 → θ_log previsto ≈ 0.5-0.6
- Para confirmar GRH: escala 10¹⁰ + detrend logarítmico

## Arquivos Técnicos
- [[m2_ec_fast.cpp]] — resultado de referência (50.8M primos, θ=0.894)
- [[m2_ec_psiE.cpp]] — experimento com Σa_p·logp (mostra θ=1.5)
- [[m2_ec_detrended.cpp]] — versão com detrend linear
- [[hecke_ap.js]] — fórmula algébrica 4p = L² + 27M² (Motor V9)

## fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_2026-05-17.md

# C-013: M₂ EC Detrending Logarítmico — Resultado (17/mai/2026)
> Documento base para o claim C-013.

## Experimento: 50.8M primos até 10⁹ em C++ (2218s = 37 min)

### Comparação de 4 métodos de detrending

| Método | θ_EC | CV | Interpretação |
|:------:|:----:|:--:|:-------------|
| **RAW** (nenhum) | 1.200 | 1.37 | Drift domina completamente |
| **LINEAR** (μ·π(X)) | 0.893 | 0.68 | Remove drift de 1ª ordem, insuficiente |
| **LOG** (C·ln X) | **0.547** | **0.39** | ← MELHOR resultado, próximo de GRH! |
| **LOGFIT** (A·ln X + B) | 0.628 | 1.12 | Fit com R²=0.376, impreciso |
| θ_Riemann (ref) | 0.503 | — | Referência ζ(s) |

### Insight principal

O **detrending logarítmico** C·ln(X) reduziu θ de **1.200 → 0.547**, quase em cima do valor GRH de 0.5!

A diferença entre LOG (0.547) e LOGFIT (0.628):
- LOG usa `S2 - C·ln(X)` onde C é calibrado pelo fit
- LOGFIT usa `S2 - (A·ln(X) + B)` = subtrai drift E intercepto
- O intercepto B negativo (~-1.8M) desestabiliza o LOGFIT em escalas pequenas
- O modo LOG é mais robusto porque não impõe um intercepto artificial

### Problemas identificados

1. **R² do fit log = 0.376** — O drift não é *exatamente* C·log(X). Há:
   - Termos de ordem 2 (ex: C₂·(log X)²)
   - Contribuição aritmética de √p na normalização
   - O drift acumula como soma discreta sobre primos, não como função contínua

2. **S2_raw(10⁹) = 6.4M** vs **noise esperado √π(X) ≈ 7131**
   - Ratio drift/noise ≈ 900:1 — drift é avassalador
   - Qualquer detrending precisa remover 99.9% do drift para revelar θ=0.5

3. **Diagnóstico S2_logfit** mostra oscilação extrema:
   - X=500: S2_logfit = +750K (drift fit positivo)
   - X=78K: S2_logfit = -93K (negativo!)
   - X=776M: S2_logfit = +3.4M (positivo)
   → O fit global não captura a forma local do drift

### Próximos passos para convergir θ → 0.5

1. **Detrending por janela**: Calcular C(X) = dS2/d(ln X) localmente em janelas sobrepostas
2. **Drift de 2ª ordem**: Usar S2 - (C₁·ln X + C₂·(ln X)²) (parábola em ln X)
3. **Drift analítico**: Computar o drift exato via L(E,1) e a fórmula explícita para L(E,s)
4. **Escala 10¹⁰**: Com drift correto removido, 1 década extra deve confirmar estabilidade

### Dados brutos

```
mu_linear = 0.12652340
Log fit: S2 ~ 166987.7708 * ln(X) + (-1788483.4390)  R²=0.376120
C_log = 166987.7708
Total: 50847534 primos, S2_final = 6433402.87
```

### Arquivos
- [[m2_ec_logdetrend.cpp]] — programa principal
- [[m2_logdetrend_results.txt]] — output completo

### Veredicto

**θ_LOG = 0.547 é o MELHOR resultado M₂ EC até agora.** Confirma que:
1. O drift é fundamentalmente logarítmico (teoria correta)
2. O expoente de crescimento é consistente com GRH (θ ≈ 0.5)
3. O gap de 0.047 acima de 0.5 deve-se ao fit imperfeito (R²=0.376)

**Status: ⚠️ DIAGNÓSTICO AVANÇADO — falta detrending de 2ª ordem**

## fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_v2_2026-05-17.md

# OP-011 V2: Detrending Avançado — Resultados (17/mai/2026)

## Descoberta Principal: O drift é perfeito, o M₂ é que não captura √(ln X)

### Fits do drift

| Modelo | R² | Interpretação |
|:------:|:--:|:-------------|
| S₂ ~ μ·π(X) | **1.000000** | Drift é EXATAMENTE linear no número de primos |
| S₂ ~ A·ln(X) + B | 0.376 | Péssimo — ln(X) ≠ π(X) |
| S₂ ~ A·ln²X + B·lnX + C | 0.711 | Melhor, mas ainda impreciso |
| S₂ ~ poly₃(ln X) | 0.898 | Melhora com grau, mas nunca chega a 1.0 |

### Resultado: θ por método

| Método | θ | CV |
|--------|:---:|:---:|
| RAW | 1.200 | 1.37 |
| **LIN(μ·π)** | **0.893** | **0.68** |
| DEG1(lnX) | 0.628 | 1.12 |
| DEG2(lnX) | 0.617 | 0.88 |
| DEG3(lnX) | 0.602 | 0.76 |
| TWO-PASS | 0.692 | 0.91 |
| QUAD(pi) | 0.834 | 0.63 |
| θ_Riemann | 0.503 | ref |

### Análise Teórica

**O detrending linear (μ·π) está CORRETO.** O R²=1.000000 prova isso.

Após subtrair μ·π(X), o resíduo é:
$$S_{\text{det}}(X) = \sum_{p \leq X} \left(\frac{a_p}{\sqrt{p}} - \mu\right)$$

Sob GRH, este resíduo deveria crescer como:
$$|S_{\text{det}}(X)| \sim \sqrt{\pi(X)} \sim \sqrt{\frac{X}{\ln X}} = \frac{X^{1/2}}{\sqrt{\ln X}}$$

O M₂ procura α tal que S²/X^{2α} seja constante. Mas:
$$\frac{S^2}{X^{2\alpha}} \sim \frac{X/\ln X}{X^{2\alpha}} = \frac{X^{1-2\alpha}}{\ln X}$$

Para estabilidade perfeita, precisaríamos X^{1-2α}/ln(X) = const, o que requer:
- 1 - 2α = 0 (α = 0.5), MAS com fator 1/ln(X) decrescente

Esse fator 1/ln(X) faz o M₂ "ver" um θ efetivo MENOR que 0.5:
- Sobre [10³, 10⁹]: ln varia de 6.9 a 20.7 (fator 3×)
- O M₂ interpreta isso como α ≈ 0.39, dando θ ≈ 0.89

**θ_LIN = 0.893 é CONSISTENTE COM GRH!** O "excesso" de 0.39 sobre 0.5 é a correção logarítmica 1/√(ln X), que o método M₂ não distingue de uma potência pura.

### Por que DEG1/2/3(lnX) dão θ mais baixo

Os fits polinomiais em ln(X) têm R² baixo (0.38–0.90). A subtração **imperfeita** do drift introduz artefatos que, por coincidência, se comportam mais próximos de X^{0.5}:
- O resíduo do fit imperfeito contém: (drift residual) + (flutuações genuínas)
- O drift residual oscila (positivo/negativo) de maneira que "cancela" parcialmente o fator 1/√(ln X)
- Resultado: θ mais baixo, mas POR RAZÃO ERRADA

### Conclusão

1. **O detrending linear é o CORRETO** (R²=1.0)
2. **θ_LIN = 0.893 é GRH-consistente**: |S| ~ √(X/ln X) = X^{0.5}/√(ln X)
3. **θ_DEG* < 0.893 são ARTEFATOS** de detrending imperfeito
4. Para confirmar: adaptar o M₂ para incluir fator log, ou medir θ via log-log slope direto

### Próximo passo: M₂ modificado

Em vez de buscar α com S²/X^{2α} = const, buscar α com:
$$\frac{S^2 \cdot \ln X}{X^{2\alpha}} = \text{const}$$

Se GRH vale: α = 0.5 deve estabilizar com a correção ln(X).

## Arquivos
- `m2_ec_logdetrend_v2.cpp` — 7 modos de detrending

## fontes-legadas/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md

# Verificação do Muro R-09 (P-009 Claim 2 / C-076) — RESULTADO

> **Data:** 2026-07-17 · **Contexto:** antes de escrever a seção M₂-EC do paper de resultado negativo (O-06).
> **Pergunta:** o encerramento do Claim 2 é por *verificação* ou por *suspeita* ("parece R-09")?
> **Resposta:** ✅ **VERIFICADO** — o muro é estrutural e o mecanismo está identificado.

## Estimador em teste

C-076 (`m2_ec_logdetrend_*.cpp`): $S(X)=\sum_{p\le X} a_p/\sqrt p$, detrend em $\ln X$, e $\theta$ = expoente
de $|S(X)|\sim X^\theta$ (deveria ser $1/2$ sob GRH). P-009 reporta $\theta_{\log}=0.41$, $\theta_{\text{corr}}=0.44$.

## Verificação (mecanismo, não analogia)

**Analítico.** A variância de $S(X)$ é dominada pela **diagonal**:
$$\mathrm{Var}(S(X)) \approx \sum_{p\le X} \frac{a_p^2}{p} + \underbrace{2\sum_{p<q}\frac{a_p a_q}{\sqrt{pq}}}_{\text{off-diagonal (aqui vive a GRH)}}.$$
Por Sato-Tate, $\langle a_p^2\rangle = p$ (curva CM $d=-3$: metade inerte com $a_p=0$, metade split com $a_p^2\sim 2p$),
logo $\langle a_p^2/p\rangle \approx 1$ e $\sum_{p\le X} a_p^2/p \sim \pi(X)\sim X/\ln X$. **Essa soma de quadrados é
manifestamente invariante à ordem.** Portanto $|S(X)|\sim\sqrt{X/\ln X}=X^{1/2}/\sqrt{\ln X}$, o que dá um expoente
finito-$X$ **abaixo** de $1/2$ (o $\sqrt{\ln X}$ puxa) — **exatamente os 0.41–0.44**. Esse valor aparece **com ou sem GRH**.

**Numérico (limpo).** `verify_r09_wall_shuffle.js` — $a_p$ reais de $y^2=x^3+7$ (secp256k1), contagem de pontos:

| X | $E(X)=\sum a_p^2/p$ | $X/\ln X$ | razão |
|---|:---:|:---:|:---:|
| 2000 | 285.3 | 263.1 | 1.084 |
| 5000 | 639.7 | 587.0 | 1.090 |
| 10000 | 1184.9 | 1085.7 | 1.091 |
| 20000 | 2201.3 | 2019.5 | 1.090 |

Razão $E/(X/\ln X)\to$ constante $\approx 1.09$ → a variância **é** $O(X/\ln X)$, a escala trivial. (Sanity CM:
inertes $a_p=0$ em 1136/1136.)

**Shuffle (§27, corroborante).** Embaralhar os $a_p$ (destrói ordem/zeros, preserva marginal) dá $\theta$
estatisticamente indistinguível do real — porém o estimador $\theta$ é ruidoso na escala acessível ($2259$ primos,
$\theta_{\text{shuf}}=0.06\pm0.27$), então esta peça **corrobora** mas não é standalone. A peça decisiva é a energia diagonal acima.

## Veredito

- **O expoente $\theta\approx 0.44$ de C-076 é a assinatura da variância TRIVIAL $O(X/\ln X)$**, ordem-invariante,
  presente para qualquer sequência de média-zero limitada. **Não distingue $L(E,s)$ real de ruído sem estrutura.**
- O sinal da GRH vive nas covariâncias off-diagonais, sub-dominantes, que o expoente de M₂ + detrend **não resolve**
  (o detrend, como no R-10, faz o resíduo decair por construção).
- **É a mesma obstrução estrutural do R-09/R-10** — agora com o mecanismo verificado, não suposto.

## Consequência para o paper (O-06)

C-076 é um **resultado negativo CITÁVEL**: "o termômetro M₂ não transfere de $\zeta$ para $L(E,s)$ porque mede a
variância trivial diagonal $O(X/\ln X)$; a linha crítica em $\mathrm{Re}(s)=1$ e a ausência de drift exato subtraível
impedem isolar o sinal dos zeros" (coerente com a lição de F-02 e a obstrução de Parseval de O-06).

**NÃO entra** no paper como evidência de GRH; **entra** como obstrução documentada. A **engine sêxtupla (C-107)**
sobrevive ao encerramento — é ativo da F-02, independente do destino de C-076.

## research/tarefas/T-239/outbox/tabelas/varredura-consumidores.txt

# varredura-consumidores — T-239
motor: git version 2.47.1.windows.2 ; git grep -n -F (sem -i), HEAD=50618b6c566609369d3f64972cb2caadd5380709
denominador: 21860 arquivos rastreados (git ls-files)
tokens: ["m2_ec_fast","m2fast","compute_ap_fast","m2_ec_logdetrend","6433402.87","resultados_m2_ec"]
controle positivo (fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp reencontrado por 'compute_ap_fast'): true
arquivos com hit: 1024 ; excluidos por classe: 778 ; candidatos: 246

## candidatos (caminho | bytes | sha256[0:12] | classe | tokens:contagem)

(63 candidatos de classe OP/RC omitidos desta lista: pareceres e registros)
fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | 13159 | 4a367ad3ab25 | doc/codigo | m2_ec_fast:2,m2fast:1,compute_ap_fast:3
fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp | 14068 | 56570a3d12a9 | doc/codigo | m2_ec_fast:2,compute_ap_fast:4
fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md | 2567 | 3bcd27e773f6 | doc/codigo | m2_ec_fast:1
fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md | 3038 | 26ed0e49ac92 | doc/codigo | m2_ec_fast:4
fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_2026-05-17.md | 2943 | d0eaecbc0d3e | doc/codigo | m2_ec_logdetrend:1,6433402.87:1
fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_v2_2026-05-17.md | 2918 | a05e0051a470 | doc/codigo | m2_ec_logdetrend:1
fontes-legadas/brain/propostas_arquivadas/P-009_hecke_eisenstein_m2_scale10/PROPOSTA.md | 12346 | 2931559a0023 | doc/codigo | m2_ec_logdetrend:2
fontes-legadas/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md | 3366 | 62a1e2b20345 | doc/codigo | m2_ec_logdetrend:1
research/evidencias/cornacchia-v2-medicao/gera-medicao.js | 2367 | 5358c820b138 | doc/codigo | m2_ec_fast:2
research/evidencias/cornacchia-v2-medicao/main-medicao.inc | 3082 | fec4b9f34cb6 | doc/codigo | m2_ec_fast:1
research/evidencias/cornacchia-v2.cpp | 4414 | 82eb6a18f819 | doc/codigo | m2_ec_fast:2,compute_ap_fast:1
research/evidencias/cornacchia-v2.cpp.meta.md | 1438 | 112566dff946 | doc/codigo | m2_ec_fast:1,compute_ap_fast:1
research/ferramentas/propor.js | 28163 | e3ef753fd1af | ferramenta/norma | m2_ec_logdetrend:1
research/ferramentas/zeladoria.js | 25949 | b5eedd073eff | ferramenta/norma | m2_ec_fast:1
research/governanca/papeis/zelador.md | 10329 | c000dc683daf | ferramenta/norma | m2_ec_fast:1
research/linhagens/ces/CES-verify-r09-wall-resultado.md | 4786 | 6906c9605632 | doc/codigo | m2_ec_logdetrend:1
research/linhagens/prp/PRP-propostas-arquivadas-p-009-hecke-eisenstein-m2-scale10-proposta.md | 14004 | 13cf950a2b7c | doc/codigo | m2_ec_logdetrend:3
research/linhagens/psq/PSQ-resultados-m2-ec-2026-05-14.md | 4036 | 18e98e849f49 | doc/codigo | m2_ec_fast:2,resultados_m2_ec:1
research/linhagens/psq/PSQ-resultados-m2-ec-2026-05-16.md | 4533 | 6e0373a04529 | doc/codigo | m2_ec_fast:5,resultados_m2_ec:1
research/linhagens/psq/PSQ-resultados-m2-ec-logdetrend-2026-05-17.md | 4467 | 8ccba5f96230 | doc/codigo | m2_ec_logdetrend:3,6433402.87:1,resultados_m2_ec:1
research/linhagens/psq/PSQ-resultados-m2-ec-logdetrend-v2-2026-05-17.md | 4390 | 2fc7f70ec5c7 | doc/codigo | m2_ec_logdetrend:3,resultados_m2_ec:1
research/migracao/propriedade.md | 196257 | c7a5753f43a4 | doc/codigo | m2_ec_logdetrend:2,resultados_m2_ec:4
research/tarefas/T-021/outbox/linhagens/ces/CES-verify-r09-wall-resultado.md | 4087 | f3007836067c | tarefa | m2_ec_logdetrend:1
research/tarefas/T-033/manifesto-montagem.md | 18449 | 5d40eca7e75f | tarefa | m2_ec_logdetrend:1,resultados_m2_ec:2
research/tarefas/T-033/outbox/resultado.md | 35537 | bd8c7c80886d | tarefa | m2_ec_logdetrend:1,resultados_m2_ec:2
research/tarefas/T-045/manifesto-montagem.md | 16822 | 6211c8d832e1 | tarefa | m2_ec_fast:1,m2_ec_logdetrend:2,resultados_m2_ec:4
research/tarefas/T-045/outbox/propostas.md | 14194 | e2645a2bfed4 | tarefa | m2_ec_fast:1,m2_ec_logdetrend:5,resultados_m2_ec:3
research/tarefas/T-045/outbox/resultado.md | 38085 | 7f21e19ba42d | tarefa | m2_ec_fast:2,m2_ec_logdetrend:9,resultados_m2_ec:10
research/tarefas/T-049/manifesto-montagem.md | 13716 | 49c775f754cd | tarefa | m2_ec_logdetrend:1
research/tarefas/T-049/outbox/propostas.md | 11284 | 04021a3f4d25 | tarefa | m2_ec_fast:1,m2_ec_logdetrend:7,resultados_m2_ec:3
research/tarefas/T-049/outbox/resultado.md | 31385 | 7450fcd6db7f | tarefa | m2_ec_fast:4,m2_ec_logdetrend:13,resultados_m2_ec:13
research/tarefas/T-056/outbox/propostas.md | 4760 | 841563eebe44 | tarefa | resultados_m2_ec:2
research/tarefas/T-056/outbox/resultado.md | 18725 | 3515896ab715 | tarefa | m2_ec_fast:8,compute_ap_fast:2,resultados_m2_ec:4
research/tarefas/T-058/tarefa.md | 938 | 7cefe0c16ef1 | tarefa | m2_ec_fast:2,resultados_m2_ec:2
research/tarefas/T-061/manifesto-montagem.md | 17522 | c5f4b1c83ec2 | tarefa | m2_ec_fast:4,resultados_m2_ec:3
research/tarefas/T-061/outbox/propostas.md | 10266 | 991c8164eed9 | tarefa | m2_ec_fast:4,compute_ap_fast:1,resultados_m2_ec:5
research/tarefas/T-061/outbox/resultado.md | 22588 | 24441a97ba61 | tarefa | m2_ec_fast:3,resultados_m2_ec:1
research/tarefas/T-061/outbox/revisao-critica.md | 13085 | f3bec267c266 | tarefa | m2_ec_fast:2
research/tarefas/T-061/outbox/tabelas/saida_medicao.txt | 14177 | e11371eb6286 | tarefa | m2_ec_fast:2
research/tarefas/T-061/tarefa.md | 2139 | 453f72aa5adc | tarefa | resultados_m2_ec:1
research/tarefas/T-066/outbox/propostas.md | 9574 | 67217625f11c | tarefa | m2_ec_fast:1,m2_ec_logdetrend:2,resultados_m2_ec:2
research/tarefas/T-066/outbox/resultado.md | 51565 | 5c1b4b96eb26 | tarefa | m2_ec_fast:4,m2_ec_logdetrend:7,resultados_m2_ec:7
research/tarefas/T-066/outbox/tabelas/saida_varredura.txt | 306525 | 8c46cbaa5305 | tarefa | m2_ec_fast:17,m2_ec_logdetrend:11,resultados_m2_ec:25
research/tarefas/T-084/manifesto-montagem.md | 35253 | da9c16cdef49 | tarefa | m2_ec_fast:11,m2_ec_logdetrend:2,resultados_m2_ec:12
research/tarefas/T-084/outbox/codigo/medicao.js | 23390 | c27ce5e930b2 | tarefa | m2_ec_fast:10,resultados_m2_ec:5
research/tarefas/T-084/outbox/propostas.md | 9078 | d2e60661e28f | tarefa | m2_ec_fast:2,resultados_m2_ec:5
research/tarefas/T-084/outbox/resultado.md | 27255 | 69e4ac6c8569 | tarefa | m2_ec_fast:21,resultados_m2_ec:9
research/tarefas/T-084/outbox/tabelas/saida_medicao.txt | 10938 | 9c3b5a7bc1dd | tarefa | m2_ec_fast:7,resultados_m2_ec:2
research/tarefas/T-084/tarefa.md | 2601 | b11cf7039a38 | tarefa | m2_ec_fast:3,resultados_m2_ec:3
research/tarefas/T-085/outbox/codigo/medicao.js | 20327 | 68f473c7b925 | tarefa | m2_ec_fast:3,resultados_m2_ec:4
research/tarefas/T-085/outbox/propostas.md | 11236 | 756ef81133a9 | tarefa | m2_ec_fast:7,resultados_m2_ec:2
research/tarefas/T-085/outbox/resultado.md | 26477 | 09c807e598df | tarefa | m2_ec_fast:12,resultados_m2_ec:2
research/tarefas/T-085/outbox/tabelas/saida_medicao.txt | 13436 | 716810b75277 | tarefa | m2_ec_fast:22,resultados_m2_ec:5
research/tarefas/T-085/tarefa.md | 1879 | 97d739f3dfd2 | tarefa | resultados_m2_ec:1
research/tarefas/T-087/manifesto-montagem.md | 16317 | 696996a02a7d | tarefa | m2_ec_fast:10,m2_ec_logdetrend:14,resultados_m2_ec:8
research/tarefas/T-087/outbox/codigo/compilar-e-medir.sh | 2150 | 6d5fdd86ef68 | tarefa | m2_ec_fast:8,m2fast:2,m2_ec_logdetrend:8
research/tarefas/T-087/outbox/propostas.md | 5822 | 6bdd5d617a07 | tarefa | m2_ec_fast:4,m2_ec_logdetrend:6,6433402.87:1,resultados_m2_ec:2
research/tarefas/T-087/outbox/resultado.md | 14800 | fae6ec035c4b | tarefa | m2_ec_fast:17,m2fast:1,m2_ec_logdetrend:22,6433402.87:2,resultados_m2_ec:10
research/tarefas/T-087/tarefa.md | 1688 | 0d5277c5d146 | tarefa | m2_ec_fast:1,m2_ec_logdetrend:1,resultados_m2_ec:1
research/tarefas/T-088/manifesto-montagem.md | 20133 | 9603a33ed018 | tarefa | m2_ec_fast:6,m2_ec_logdetrend:2,resultados_m2_ec:6
research/tarefas/T-088/outbox/codigo/medicao.js | 13326 | 6412f070b29b | tarefa | m2_ec_fast:5,resultados_m2_ec:1
research/tarefas/T-088/outbox/propostas.md | 4689 | 22ea6156ede8 | tarefa | m2_ec_fast:3,compute_ap_fast:1,resultados_m2_ec:3
research/tarefas/T-088/outbox/resultado.md | 18333 | 0502cef31891 | tarefa | m2_ec_fast:13,resultados_m2_ec:3
research/tarefas/T-088/outbox/tabelas/saida_medicao.txt | 5631 | 397286250459 | tarefa | m2_ec_fast:9,resultados_m2_ec:2
research/tarefas/T-088/tarefa.md | 934 | 07c441df429f | tarefa | m2_ec_fast:1
research/tarefas/T-089/manifesto-montagem.md | 18675 | dccedcbd3cf4 | tarefa | m2_ec_fast:8,m2_ec_logdetrend:11,resultados_m2_ec:4
research/tarefas/T-089/outbox/codigo/alargar.js | 3840 | 7f41310052a8 | tarefa | m2_ec_fast:2,m2_ec_logdetrend:2
research/tarefas/T-089/outbox/codigo/compilar-e-rodar.sh | 1594 | 6cda34096a18 | tarefa | m2_ec_fast:1,m2_ec_logdetrend:1
research/tarefas/T-089/outbox/propostas.md | 2548 | c8a13bc06dd8 | tarefa | m2_ec_logdetrend:1,resultados_m2_ec:1
research/tarefas/T-089/outbox/resultado.md | 10304 | 41f002c37a5a | tarefa | m2_ec_fast:1,m2_ec_logdetrend:1,6433402.87:1
research/tarefas/T-089/outbox/tabelas/preregistro.txt | 3056 | c63c401a4f28 | tarefa | m2_ec_fast:3,m2_ec_logdetrend:3
research/tarefas/T-089/tarefa.md | 1248 | 871cc1f2ee81 | tarefa | m2_ec_fast:1,m2_ec_logdetrend:1
research/tarefas/T-090/manifesto-montagem.md | 27688 | cf743397dcd9 | tarefa | m2_ec_fast:20,m2_ec_logdetrend:31,6433402.87:1,resultados_m2_ec:7
research/tarefas/T-090/outbox/codigo/decompor-separacao.sh | 3806 | 297c1d086171 | tarefa | m2_ec_fast:4,m2_ec_logdetrend:4
research/tarefas/T-090/outbox/propostas.md | 8101 | 42529823d6b1 | tarefa | m2_ec_fast:3,m2_ec_logdetrend:3
research/tarefas/T-090/outbox/resultado.md | 18710 | 5d4c09553b08 | tarefa | m2_ec_fast:14,compute_ap_fast:1,m2_ec_logdetrend:10,6433402.87:3
research/tarefas/T-090/outbox/tabelas/saida_ambas.txt | 25280 | d4586e2f51b3 | tarefa | m2_ec_fast:5,m2_ec_logdetrend:2
research/tarefas/T-090/outbox/tabelas/saida_amostras.txt | 18051 | b9ee43ae0329 | tarefa | m2_ec_logdetrend:2
research/tarefas/T-090/outbox/tabelas/saida_baseline.txt | 19366 | 4f335126a1ab | tarefa | m2_ec_logdetrend:2
research/tarefas/T-090/outbox/tabelas/saida_grade.txt | 19357 | 8ac0b08a9a36 | tarefa | m2_ec_logdetrend:2
research/tarefas/T-090/tarefa.md | 921 | 6de56bcdef78 | tarefa | m2_ec_logdetrend:3
research/tarefas/T-091/manifesto-montagem.md | 20047 | f3786c2cda48 | tarefa | m2_ec_fast:7,compute_ap_fast:4,m2_ec_logdetrend:1
research/tarefas/T-091/outbox/codigo/divergencia_ap.cpp | 22586 | 1536011459ea | tarefa | m2_ec_fast:6,compute_ap_fast:2
research/tarefas/T-091/outbox/propostas.md | 7426 | 30b1b1242244 | tarefa | m2_ec_fast:4,compute_ap_fast:1
research/tarefas/T-091/outbox/resultado.md | 19516 | 10ef69e6947b | tarefa | m2_ec_fast:10,compute_ap_fast:2
research/tarefas/T-091/tarefa.md | 2293 | 7a265c7e4352 | tarefa | m2_ec_fast:1,compute_ap_fast:1
research/tarefas/T-092/manifesto-montagem.md | 40029 | 24d873bbd6d5 | tarefa | m2_ec_fast:1,compute_ap_fast:3,m2_ec_logdetrend:1,resultados_m2_ec:2
research/tarefas/T-092/outbox/codigo/divergencia_ap_escala.cpp | 24667 | c1301f7d5331 | tarefa | m2_ec_fast:6,compute_ap_fast:2
research/tarefas/T-092/outbox/codigo/errata_2026-09-10.js | 9355 | 804045f70328 | tarefa | compute_ap_fast:1
research/tarefas/T-092/outbox/resultado.md | 73791 | eaf34b22dce2 | tarefa | m2_ec_fast:4,compute_ap_fast:3
research/tarefas/T-092/tarefa.md | 1819 | 884bf7a646a1 | tarefa | compute_ap_fast:1
research/tarefas/T-093/manifesto-montagem.md | 41165 | c63c7781db16 | tarefa | m2_ec_fast:5,m2_ec_logdetrend:15,6433402.87:1,resultados_m2_ec:3
research/tarefas/T-093/outbox/codigo/find_theta_refinado.patch | 7390 | 3d5596c99865 | tarefa | m2_ec_logdetrend:2
research/tarefas/T-093/outbox/codigo/refinar-minimizador.sh | 6014 | d2b8948c51d9 | tarefa | m2_ec_logdetrend:1
research/tarefas/T-093/outbox/propostas.md | 12690 | 7c55c512da5b | tarefa | m2_ec_fast:2,m2_ec_logdetrend:3
research/tarefas/T-093/outbox/resultado.md | 27450 | a28b6c56ee7c | tarefa | m2_ec_fast:3,m2_ec_logdetrend:5,6433402.87:1
research/tarefas/T-094/outbox/codigo/find_theta_refinado.patch | 7390 | 3d5596c99865 | tarefa | m2_ec_logdetrend:2
research/tarefas/T-094/outbox/codigo/medir-terceira-escala.sh | 4498 | f02f23f45946 | tarefa | m2_ec_fast:2,m2_ec_logdetrend:3
research/tarefas/T-094/outbox/propostas.md | 6564 | e88d968428d1 | tarefa | m2_ec_logdetrend:1
research/tarefas/T-094/outbox/resultado.md | 37195 | 4740d9e4f60b | tarefa | m2_ec_logdetrend:3
research/tarefas/T-096/manifesto-montagem.md | 63584 | 5658c1ef2e80 | tarefa | m2_ec_fast:1,m2_ec_logdetrend:13,resultados_m2_ec:1
research/tarefas/T-096/outbox/codigo/find_theta_refinado.patch | 7390 | 3d5596c99865 | tarefa | m2_ec_logdetrend:2
research/tarefas/T-096/outbox/codigo/medir-janelas-comuns.sh | 5638 | 501215d63987 | tarefa | m2_ec_logdetrend:3
research/tarefas/T-096/outbox/codigo/restringir-janelas.sed | 746 | ceb3795fdd02 | tarefa | m2_ec_logdetrend:1
research/tarefas/T-096/outbox/propostas.md | 9655 | 385c591f64c6 | tarefa | m2_ec_logdetrend:1
research/tarefas/T-097/manifesto-montagem.md | 61086 | 52b3e2d3c78c | tarefa | m2_ec_fast:3,m2_ec_logdetrend:14,resultados_m2_ec:1
research/tarefas/T-097/outbox/codigo/find_theta_refinado.patch | 7390 | 3d5596c99865 | tarefa | m2_ec_logdetrend:2
research/tarefas/T-097/outbox/resultado.md | 38469 | 442f92efcd29 | tarefa | m2_ec_logdetrend:3
research/tarefas/T-104/manifesto-montagem.md | 56690 | 7bb4a12f308e | tarefa | m2_ec_fast:2,m2_ec_logdetrend:11
research/tarefas/T-104/outbox/codigo/find_theta_refinado.patch | 7390 | 3d5596c99865 | tarefa | m2_ec_logdetrend:2
research/tarefas/T-104/outbox/codigo/medir-duplamente-restrito.sh | 2537 | 07dff45d0f78 | tarefa | m2_ec_logdetrend:1
research/tarefas/T-104/outbox/codigo/restringir-janelas.sed | 746 | ceb3795fdd02 | tarefa | m2_ec_logdetrend:1
research/tarefas/T-104/outbox/resultado.md | 34295 | 743d2581fa39 | tarefa | m2_ec_fast:1,m2_ec_logdetrend:1
research/tarefas/T-104/outbox/tabelas/saida_dd_ambas_1e6.txt | 80794 | 354c72d5231a | tarefa | m2_ec_logdetrend:1
research/tarefas/T-104/outbox/tabelas/saida_dd_ambas_1e6_repro.txt | 80797 | 798a8c078aad | tarefa | m2_ec_logdetrend:1
research/tarefas/T-104/outbox/tabelas/saida_dd_ambas_1e7.txt | 79898 | db64b38246bc | tarefa | m2_ec_logdetrend:1
research/tarefas/T-104/outbox/tabelas/saida_dd_ambas_1e7_repro.txt | 79901 | fc6917633512 | tarefa | m2_ec_logdetrend:1
research/tarefas/T-104/outbox/tabelas/saida_dd_ambas_1e8.txt | 79261 | 3d800ddd2b08 | tarefa | m2_ec_logdetrend:1
research/tarefas/T-104/outbox/tabelas/saida_dd_ambas_1e9.txt | 78788 | a6e57af15f3d | tarefa | m2_ec_logdetrend:1
research/tarefas/T-104/outbox/tabelas/saida_dd_baseline_1e6.txt | 81421 | 002c453362e3 | tarefa | m2_ec_logdetrend:1
research/tarefas/T-104/outbox/tabelas/saida_dd_baseline_1e6_repro.txt | 81424 | dd4ca510c270 | tarefa | m2_ec_logdetrend:1
research/tarefas/T-104/outbox/tabelas/saida_dd_baseline_1e7.txt | 80525 | 828c1713299c | tarefa | m2_ec_logdetrend:1
research/tarefas/T-104/outbox/tabelas/saida_dd_baseline_1e7_repro.txt | 80528 | 639293d68ac9 | tarefa | m2_ec_logdetrend:1
research/tarefas/T-104/outbox/tabelas/saida_dd_baseline_1e8.txt | 79989 | 1c1b912d91ad | tarefa | m2_ec_logdetrend:1
research/tarefas/T-104/outbox/tabelas/saida_dd_baseline_1e9.txt | 79464 | 8090bfe47d7d | tarefa | m2_ec_logdetrend:1
research/tarefas/T-104/tarefa.md | 2533 | 570be57d9cd6 | tarefa | m2_ec_logdetrend:1
research/tarefas/T-129/fontes/indice-linhas.txt | 424544 | 4b23d6b55b0d | tarefa | m2_ec_fast:3,m2_ec_logdetrend:3,resultados_m2_ec:1
research/tarefas/T-136/outbox/resultado.md | 18587 | e7cd670881ba | tarefa | m2_ec_fast:1
research/tarefas/T-139/manifesto-montagem.md | 212974 | 029af24debb2 | tarefa | m2_ec_fast:2,m2_ec_logdetrend:5,resultados_m2_ec:4
research/tarefas/T-141/fontes/arvore-329f324e-pai.txt | 186272 | 084d4bbf1556 | tarefa | m2_ec_fast:2,m2_ec_logdetrend:13,resultados_m2_ec:12
research/tarefas/T-141/fontes/arvore-hoje.txt | 79535 | 66206cd06b02 | tarefa | m2_ec_fast:1,m2_ec_logdetrend:2,resultados_m2_ec:4
research/tarefas/T-141/outbox/resultado.md | 46065 | ef92e77518c7 | tarefa | m2_ec_fast:1
research/tarefas/T-173/outbox/restauracao-auditoria-r-crivo/pedido.md | 9304 | 76ff90e74f99 | tarefa | m2_ec_fast:1
research/tarefas/T-184/fontes/indice-candidatos.txt | 644945 | fe6e5539c181 | tarefa | m2_ec_fast:5,m2_ec_logdetrend:18
research/tarefas/T-200/outbox/codigo/operacao.test.js | 422982 | 827cc9dca71d | tarefa | m2_ec_fast:1,m2_ec_logdetrend:1
research/tarefas/T-211/manifesto-montagem.md | 20484 | 20f8390c63d2 | tarefa | m2_ec_logdetrend:9,resultados_m2_ec:1
research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp | 13510 | bcedb551c99a | tarefa | compute_ap_fast:3,m2_ec_logdetrend:2
research/tarefas/T-211/outbox/codigo/extrair.js | 6305 | c67c469bec56 | tarefa | m2_ec_logdetrend:3
research/tarefas/T-211/outbox/codigo/fixture-build.js | 11724 | 765ec5b12629 | tarefa | m2_ec_logdetrend:8
research/tarefas/T-211/outbox/resultado.md | 14362 | fbc6daf3b286 | tarefa | m2_ec_logdetrend:10
research/tarefas/T-211/outbox/tabelas/extracao-saida.txt | 3986 | 364c5bd6de58 | tarefa | m2_ec_logdetrend:11
research/tarefas/T-211/outbox/tabelas/fixture-saida.txt | 14886 | fc4a7742a1d0 | tarefa | m2_ec_logdetrend:17
research/tarefas/T-211/outbox/tabelas/pre-registro.txt | 2515 | 33a8d15f5c43 | tarefa | m2_ec_logdetrend:1
research/tarefas/T-211/tarefa.md | 8067 | c85a1b77d718 | tarefa | m2_ec_logdetrend:7
research/tarefas/T-214/manifesto-montagem.md | 21024 | cef5ef4888a5 | tarefa | compute_ap_fast:1
research/tarefas/T-214/outbox/tabelas/antes-precedencia-t092-congelado.txt | 10065 | c975ed137ee8 | tarefa | compute_ap_fast:1
research/tarefas/T-214/outbox/tabelas/antes-precedencia-t092-vivo.txt | 9519 | 5b29f78735ed | tarefa | compute_ap_fast:1
research/tarefas/T-214/outbox/tabelas/depois-precedencia-t092-congelado.txt | 9014 | 90f45998ca37 | tarefa | compute_ap_fast:1
research/tarefas/T-214/outbox/tabelas/depois-precedencia-t092-vivo.txt | 8507 | c61515f72abb | tarefa | compute_ap_fast:1
research/tarefas/T-216/manifesto-montagem.md | 23803 | 80e6a77d04d6 | tarefa | compute_ap_fast:1
research/tarefas/T-216/outbox/codigo/t092.sh | 1059 | 2beb83f04c8b | tarefa | compute_ap_fast:1
research/tarefas/T-216/outbox/tabelas/antes-criterio1.txt | 1494 | 063616d0aa61 | tarefa | m2_ec_fast:2
research/tarefas/T-216/outbox/tabelas/antes-precedencia-t092-congelado.txt | 9007 | c5566b99eef5 | tarefa | compute_ap_fast:1
research/tarefas/T-216/outbox/tabelas/antes-precedencia-t092-vivo.txt | 8500 | c68dcf3ba7c4 | tarefa | compute_ap_fast:1
research/tarefas/T-216/outbox/tabelas/contagens-por-termo.md | 3010 | ca432572728d | tarefa | compute_ap_fast:1
research/tarefas/T-216/outbox/tabelas/depois-criterio1.txt | 1660 | fc1b25ded5fe | tarefa | m2_ec_fast:2
research/tarefas/T-216/outbox/tabelas/depois-precedencia-t092-congelado.txt | 9007 | c5566b99eef5 | tarefa | compute_ap_fast:1
research/tarefas/T-216/outbox/tabelas/depois-precedencia-t092-vivo.txt | 8500 | c68dcf3ba7c4 | tarefa | compute_ap_fast:1
research/tarefas/T-216/outbox/tabelas/termos-varredura.txt | 307 | 1f3fa6a84b95 | tarefa | compute_ap_fast:1
research/tarefas/T-216/outbox/tabelas/v0-menos-v2-prefixo.json | 1601626 | 1ca64afc241b | tarefa | m2_ec_logdetrend:1,resultados_m2_ec:1
research/tarefas/T-216/outbox/tabelas/v0-menos-v2.md | 2313452 | 51458ab01098 | tarefa | m2_ec_fast:1,m2_ec_logdetrend:12,resultados_m2_ec:17
research/tarefas/T-216/outbox/tabelas/v2-menos-v1.md | 44258 | dd508d2d232f | tarefa | m2_ec_logdetrend:1,resultados_m2_ec:1
research/tarefas/T-218/outbox/tabelas/alvos-leitura-validada.csv | 18292 | 7c8c5d9b5bc7 | tarefa | resultados_m2_ec:1
research/tarefas/T-218/outbox/tabelas/divergentes-validada.csv | 58503 | f74877427d35 | tarefa | resultados_m2_ec:1
research/tarefas/T-229/fontes-externas/portao-t229.md | 115681 | 27f012859ad6 | tarefa | m2_ec_fast:4,compute_ap_fast:1
research/tarefas/T-229/manifesto-montagem.md | 26091 | 3b823414c476 | tarefa | m2_ec_fast:3
research/tarefas/T-229/outbox/codigo/a09-cornacchia-verbatim.cpp | 4020 | c5ce89face27 | tarefa | m2_ec_fast:3,m2fast:1
research/tarefas/T-229/outbox/codigo/a09-cubo-do-nao-residuo.js | 4845 | 801a861a777b | tarefa | m2_ec_fast:2
research/tarefas/T-229/outbox/codigo/a09-gera-cornacchia-verbatim.js | 2716 | c60258a7cd8c | tarefa | m2_ec_fast:3
research/tarefas/T-229/outbox/codigo/tabela.js | 2128 | 17469d423b5b | tarefa | m2_ec_fast:2
research/tarefas/T-229/outbox/codigo/verifica-trechos.js | 7347 | 1d19d66682af | tarefa | m2_ec_fast:4
research/tarefas/T-229/outbox/como-regenerar.md | 1943 | a793bd1b6256 | tarefa | m2_ec_fast:1
research/tarefas/T-229/outbox/propostas.md | 4823 | 8f136d2a6e41 | tarefa | m2_ec_fast:3
research/tarefas/T-229/outbox/resultado.md | 16589 | 5e6d30bc9862 | tarefa | m2_ec_fast:5
research/tarefas/T-229/outbox/tabelas/afirmacao-x-corolario.csv | 1029 | af500c4d1b48 | tarefa | m2_ec_fast:2
research/tarefas/T-229/outbox/tabelas/verifica-trechos.txt | 5162 | 68da6cb964d6 | tarefa | m2_ec_fast:5
research/tarefas/T-230/outbox/tabelas/regressao-varredura.json | 7131 | 60a1cb1b6d86 | tarefa | compute_ap_fast:4
research/tarefas/T-235/manifesto-montagem.md | 15107 | 4735421e4c08 | tarefa | m2_ec_fast:5
research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp | 4414 | 82eb6a18f819 | tarefa | m2_ec_fast:2,compute_ap_fast:1
research/tarefas/T-235/outbox/codigo/gera-medicao.js | 2367 | 5358c820b138 | tarefa | m2_ec_fast:2
research/tarefas/T-235/outbox/codigo/main-medicao.inc | 3082 | fec4b9f34cb6 | tarefa | m2_ec_fast:1
research/tarefas/T-235/outbox/resultado.md | 8028 | 05aeaa5fd033 | tarefa | m2_ec_fast:5,compute_ap_fast:2
research/tarefas/T-235/tarefa.md | 1536 | e97a4fb85edb | tarefa | m2_ec_fast:2

## primeiras linhas de hit por candidato (ate 4)

### fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp
  L1 [m2_ec_fast] // m2_ec_fast.cpp — V9 otimizado: Cornacchia O(log p) + M₂ até 10⁹
### fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp
  L161 [m2_ec_fast] double S_sqrt = 0;   // Σ a_p/√p      ← what m2_ec_fast.cpp used (WRONG)
### fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md
  L55 [m2_ec_fast] - ✅ `m2_ec_fast.cpp` (**37 min, 50.8M primos, Cornacchia + segmented sieve**)
### fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md
  L40 [m2_ec_fast] O detrending linear (m2_ec_fast.cpp) subtraiu μ·π(X) onde μ = drift médio,
### fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_2026-05-17.md
  L60 [m2_ec_logdetrend] - [[m2_ec_logdetrend.cpp]] — programa principal
### fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_v2_2026-05-17.md
  L71 [m2_ec_logdetrend] - `m2_ec_logdetrend_v2.cpp` — 7 modos de detrending
### fontes-legadas/brain/propostas_arquivadas/P-009_hecke_eisenstein_m2_scale10/PROPOSTA.md
  L85 [m2_ec_logdetrend] - [m2_ec_logdetrend_scale10.cpp](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/curvas_elipticas_schoof/codigo/m2_ec_logdetrend_scale
### fontes-legadas/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md
  L9 [m2_ec_logdetrend] C-076 (`m2_ec_logdetrend_*.cpp`): $S(X)=\sum_{p\le X} a_p/\sqrt p$, detrend em $\ln X$, e $\theta$ = expoente
### research/evidencias/cornacchia-v2-medicao/gera-medicao.js
  L9 [m2_ec_fast] // Gera medicao.cpp: l.1..(antes de "struct Pt") da copia congelada de m2_ec_fast.cpp VERBATIM
### research/evidencias/cornacchia-v2-medicao/main-medicao.inc
  L1 [m2_ec_fast] // ---- main de contagem (T-235; nao faz parte de m2_ec_fast.cpp) ----
### research/evidencias/cornacchia-v2.cpp
  L9 [m2_ec_fast] // Sucessor de `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp`,
### research/evidencias/cornacchia-v2.cpp.meta.md
  L24 [m2_ec_fast] <m2_ec_fast.cpp sha256 4a367ad3...> research/evidencias/cornacchia-v2.cpp medicao.cpp
### research/ferramentas/propor.js
  L237 [m2_ec_logdetrend] // lado. Medido em `T-104`: o `porque` citava `m2_ec_logdetrend.cpp:228-248` para `mu_linear`
### research/ferramentas/zeladoria.js
  L151 [m2_ec_fast] // Codigo de experimento — `m2_ec_fast.c`, `hecke_ap.js`, `kummer_row_carry.py` — nao entra.
### research/governanca/papeis/zelador.md
  L52 [m2_ec_fast] experimento — `m2_ec_fast.c`, `hecke_ap.js`, `kummer_row_carry.py` — não entra, mesmo sendo
### research/linhagens/ces/CES-verify-r09-wall-resultado.md
  L40 [m2_ec_logdetrend] C-076 (`m2_ec_logdetrend_*.cpp`): $S(X)=\sum_{p\le X} a_p/\sqrt p$, detrend em $\ln X$, e $\theta$ = expoente
### research/linhagens/prp/PRP-propostas-arquivadas-p-009-hecke-eisenstein-m2-scale10-proposta.md
  L29 [m2_ec_logdetrend] > - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: fatoracao_hecke_eisenstein.py, m2_ec_logdetrend_scale10.cpp, fatorac
### research/linhagens/psq/PSQ-resultados-m2-ec-2026-05-14.md
  L29 [m2_ec_fast] > - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: m2_elliptic_grh.cpp, m2_ec_detrended.cpp, m2_ec_fast.cpp
### research/linhagens/psq/PSQ-resultados-m2-ec-2026-05-16.md
  L29 [m2_ec_fast] > - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: m2_ec_fast.cpp, m2_ec_psiE.cpp, m2_ec_detrended.cpp, hecke_ap.js
### research/linhagens/psq/PSQ-resultados-m2-ec-logdetrend-2026-05-17.md
  L15 [m2_ec_logdetrend] > - **origem legada:** `obsidian/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_2026-05-17.md`
### research/linhagens/psq/PSQ-resultados-m2-ec-logdetrend-v2-2026-05-17.md
  L15 [m2_ec_logdetrend] > - **origem legada:** `obsidian/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_v2_2026-05-17.md`
### research/migracao/propriedade.md
  L242 [m2_ec_logdetrend] | PSQ-RESULTADOS-M2-EC-LOGDETREND-2026-05-17 | obsidian | research/linhagens/psq/PSQ-resultados-m2-ec-logdetrend-2026-05-17.md | validada | fontes-leg
### research/tarefas/T-021/outbox/linhagens/ces/CES-verify-r09-wall-resultado.md
  L28 [m2_ec_logdetrend] C-076 (`m2_ec_logdetrend_*.cpp`): $S(X)=\sum_{p\le X} a_p/\sqrt p$, detrend em $\ln X$, e $\theta$ = expoente
### research/tarefas/T-033/manifesto-montagem.md
  L111 [m2_ec_logdetrend] | PSQ-RESULTADOS-M2-EC-LOGDETREND-2026-05-17 | obsidian/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_2026-05-17.md | d
### research/tarefas/T-033/outbox/resultado.md
  L314 [m2_ec_logdetrend] **B2. `C-013` (linha 101).** Base: `resultados_m2_ec_logdetrend_2026-05-17.md` — 50,8M primos
### research/tarefas/T-045/manifesto-montagem.md
  L145 [m2_ec_fast] | LEG-PCE-M2-EC-FAST-CPP | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d9
### research/tarefas/T-045/outbox/propostas.md
  L22 [m2_ec_fast] - morte: rodar `m2_ec_fast.cpp` (produtor declarado do `0.894`, `resultados_m2_ec_2026-05-16.md:47`)
### research/tarefas/T-045/outbox/resultado.md
  L250 [m2_ec_fast] **O que faltaria medir, e quem pode medir.** Rodar `m2_ec_fast.cpp` e `m2_ec_logdetrend*.cpp` na
### research/tarefas/T-049/manifesto-montagem.md
  L117 [m2_ec_logdetrend] | research/oportunidades/OP-200-m2-ec-logdetrend-cpp-produziu-os-quatro-theta-de-c-013-sem-c.md | C-013 | titulo | OP-200 — m2_ec_logdetrend.cpp produ
### research/tarefas/T-049/outbox/propostas.md
  L24 [m2_ec_fast] - porque: em `m2_ec_logdetrend.cpp:261` a grade e `alpha = -0.3 + 1.0*ti/3999.0` com `ti` em `[0,3999]`, logo `alpha` em `[-0.3,0.7]`, e a linha 279 r
### research/tarefas/T-049/outbox/resultado.md
  L138 [m2_ec_fast] > `O detrending linear (m2_ec_fast.cpp) subtraiu μ·π(X) onde μ = drift médio,`
### research/tarefas/T-056/outbox/propostas.md
  L28 [resultados_m2_ec] - porque: `T-056` §6.1 mediu que o bundle traz dois dos quatro arquivos que `resultados_m2_ec_2026-05-16.md:64-68` nomeia, e que um dos ausentes e JS;
### research/tarefas/T-056/outbox/resultado.md
  L57 [m2_ec_fast] - `m2_ec_fast.cpp` acumula **uma** soma, `double S2=0; // raw Σ a_p/√p` (`m2_ec_fast.cpp:157`),
### research/tarefas/T-058/tarefa.md
  L11 [m2_ec_fast] criterio_de_morte: rodar `m2_ec_fast.cpp` (produtor declarado do `0.894`, `resultados_m2_ec_2026-05-16.md:47`)
### research/tarefas/T-061/manifesto-montagem.md
  L30 [m2_ec_fast] - `codigo/m2_ec_fast.cpp` — 13.159 B — ja medido em T-056;
### research/tarefas/T-061/outbox/propostas.md
  L40 [m2_ec_fast] - porque: `resultados_m2_ec_2026-05-16.md:68` atribui "Motor V9" a `hecke_ap.js` e o descreve como "formula algebrica 4p = L^2 + 27M^2", enquanto os p
### research/tarefas/T-061/outbox/resultado.md
  L58 [m2_ec_fast] m2_ec_fast.cpp         sha256=4a367ad3ab25bb4b... bytes=13159 OK
### research/tarefas/T-061/outbox/revisao-critica.md
  L21 [m2_ec_fast] `m2_ec_psiE.cpp`, `m2_ec_fast.cpp` e `formula_4p.js` do bundle; recortei `decompor4p` e
### research/tarefas/T-061/outbox/tabelas/saida_medicao.txt
  L10 [m2_ec_fast] m2_ec_fast.cpp         sha256=4a367ad3ab25bb4b... bytes=13159 OK
### research/tarefas/T-061/tarefa.md
  L24 [resultados_m2_ec] Proposta pelo executor de T-056, confirmada por agente-1. Motivo declarado: `T-056` §6.1 mediu que o bundle traz dois dos quatro arquivos que `resulta
### research/tarefas/T-066/outbox/propostas.md
  L27 [m2_ec_fast] - objetivo: compilar m2_ec_fast.cpp e m2_ec_logdetrend.cpp congelados e medir theta_EC do metodo de detrend LINEAR na mesma entrada, decidindo se a di
### research/tarefas/T-066/outbox/resultado.md
  L202 [m2_ec_fast] | 4 | `C-040` | ❌ | ❌ | — | `m2_ec_logdetrend.cpp:294`; `m2_ec_fast.cpp:299`; `resultados_m2_ec_logdetrend_2026-05-17.md:14`; `analise_claims_fronteir
### research/tarefas/T-066/outbox/tabelas/saida_varredura.txt
  L53 [m2_ec_fast] --- legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp  (5 acerto(s)) ---
### research/tarefas/T-084/manifesto-montagem.md
  L20 [m2_ec_fast] Proposta pelo executor de T-061, confirmada por agente-2. Motivo declarado: `T-061` mediu a escala congelada dos dois alvos e nao lhe cabia decidir a 
### research/tarefas/T-084/outbox/codigo/medicao.js
  L39 [m2_ec_fast] FAST:   ['legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp',
### research/tarefas/T-084/outbox/propostas.md
  L43 [m2_ec_fast] - porque: `resultados_m2_ec_2026-05-16.md:30` escreve "Observado: θ ≈ 0.918 (raw), 0.894 (detrended)" e `:61` repete "θ_raw = 0.918, θ_linear = 0.894"
### research/tarefas/T-084/outbox/resultado.md
  L22 [m2_ec_fast] `m2_ec_psiE.cpp`, `:47` casa com `m2_ec_fast.cpp` e `:48` casa com `m2_ec_psiE.cpp`.
### research/tarefas/T-084/outbox/tabelas/saida_medicao.txt
  L50 [m2_ec_fast] m2_ec_fast.cpp       | L 131 |            1000000000 |    50847534 | 50.85M
### research/tarefas/T-084/tarefa.md
  L11 [m2_ec_fast] criterio_de_morte: congelar `resultados_m2_ec_2026-05-16.md` e os tres `.cpp` num bundle e cruzar cada numero das tabelas de `:8-12` e `:45-48` com a 
### research/tarefas/T-085/outbox/codigo/medicao.js
  L97 [m2_ec_fast] { rotulo: "autoritativo :65 e item de m2_ec_fast.cpp", ok: (LA[64] ?? "").includes("m2_ec_fast.cpp"), obs: LA[64] },
### research/tarefas/T-085/outbox/propostas.md
  L28 [m2_ec_fast] linhas; `:40` escreve "O detrending linear (m2_ec_fast.cpp) subtraiu mu*pi(X)" e a coluna
### research/tarefas/T-085/outbox/resultado.md
  L26 [m2_ec_fast] Dos quatro arquivos, dois têm número atribuível dentro do documento — `:65` (`m2_ec_fast.cpp`)
### research/tarefas/T-085/outbox/tabelas/saida_medicao.txt
  L21 [m2_ec_fast] [OK ] autoritativo :65 e item de m2_ec_fast.cpp
### research/tarefas/T-085/tarefa.md
  L20 [resultados_m2_ec] medir, para cada um dos quatro arquivos nomeados em `resultados_m2_ec_2026-05-16.md:64-68`, se existe no documento ao menos um numero atribuivel a ele
### research/tarefas/T-087/manifesto-montagem.md
  L13 [m2_ec_fast] outbox_opcional: [propostas.md, codigo/compilar-e-medir.sh, tabelas/saida_m2_ec_fast.txt, tabelas/saida_m2_ec_logdetrend.txt]
### research/tarefas/T-087/outbox/codigo/compilar-e-medir.sh
  L13 [m2_ec_fast] cp "$SRC/m2_ec_fast.cpp" "$SRC/m2_ec_logdetrend.cpp" .
### research/tarefas/T-087/outbox/propostas.md
  L20 [m2_ec_fast] - porque: medido nas duas saidas de `T-087` (`outbox/tabelas/`). `m2_ec_fast` busca alpha em
### research/tarefas/T-087/outbox/resultado.md
  L21 [m2_ec_fast] (`m2_ec_fast.cpp`) e `theta_lin = 0.8934` (`m2_ec_logdetrend.cpp`) — valores distintos que
### research/tarefas/T-087/tarefa.md
  L20 [m2_ec_fast] compilar m2_ec_fast.cpp e m2_ec_logdetrend.cpp congelados e medir theta_EC do metodo de detrend LINEAR na mesma entrada, decidindo se a diferenca 0.89
### research/tarefas/T-088/manifesto-montagem.md
  L34 [m2_ec_fast] `### tarefa: decidir se m2_ec_fast...` de `propostas.md` de T-085: `objetivo` 81 de 219
### research/tarefas/T-088/outbox/codigo/medicao.js
  L10 [m2_ec_fast] // T-088 — decidir se m2_ec_fast.cpp e m2_ec_detrended.cpp implementam o mesmo detrend,
### research/tarefas/T-088/outbox/propostas.md
  L34 [m2_ec_fast] ### tarefa: contar em quantos primos os dois motores de a_p de m2_ec_fast.cpp e m2_ec_detrended.cpp divergem, na mesma faixa
### research/tarefas/T-088/outbox/resultado.md
  L26 [m2_ec_fast] `m2_ec_fast.cpp`, e quem o fixa é a escala, não a prosa.
### research/tarefas/T-088/outbox/tabelas/saida_medicao.txt
  L3 [m2_ec_fast] m2_ec_fast.cpp         13159 B  4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e  CONFERE
### research/tarefas/T-088/tarefa.md
  L16 [m2_ec_fast] # T-088 — decidir se m2_ec_fast.cpp e m2_ec_detrended.cpp implementam o mesmo detrend, por leitura dos dois fontes
### research/tarefas/T-089/manifesto-montagem.md
  L33 [m2_ec_fast] - `m2_ec_fast.cpp` — `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/`,
### research/tarefas/T-089/outbox/codigo/alargar.js
  L8 [m2_ec_fast] // Gera as variantes de m2_ec_fast.cpp e m2_ec_logdetrend.cpp a partir das copias CONGELADAS do bundle.
### research/tarefas/T-089/outbox/codigo/compilar-e-rodar.sh
  L20 [m2_ec_fast] # 2) compilacao: linha do cabecalho de cada fonte (m2_ec_fast.cpp:2, m2_ec_logdetrend.cpp:11)
### research/tarefas/T-089/outbox/propostas.md
  L36 [m2_ec_logdetrend] - porque: medido em T-089 (`outbox/tabelas/saida_fast_largo9.txt` linha `RAW:` e `saida_log_largo9.txt` linha `RAW (nenhum)`): com a grade de alpha es
### research/tarefas/T-089/outbox/resultado.md
  L20 [m2_ec_fast] **para num mínimo interior**: `1.3948` (`m2_ec_fast.cpp`) e `1.3950` (`m2_ec_logdetrend.cpp`),
### research/tarefas/T-089/outbox/tabelas/preregistro.txt
  L5 [m2_ec_fast] NAO detrendada (m2_ec_fast.cpp: find_best(false), linha "RAW:"; m2_ec_logdetrend.cpp: find_theta(0),
### research/tarefas/T-089/tarefa.md
  L20 [m2_ec_fast] rodar `m2_ec_fast.cpp` e `m2_ec_logdetrend.cpp` a 10⁹ com a busca em alpha alargada para `[-0.3, +1.5]` (unica alteracao, alem de `MAX_P` se houver gr
### research/tarefas/T-090/manifesto-montagem.md
  L31 [m2_ec_fast] > `m2_ec_fast.cpp` (1000 alvos em vez de 1200; `-0.2 + 0.8*t/2999` em vez de
### research/tarefas/T-090/outbox/codigo/decompor-separacao.sh
  L2 [m2_ec_fast] # T-090 — decompor a separacao de 4e-4 entre theta LINEAR de m2_ec_fast (0.8938)
### research/tarefas/T-090/outbox/propostas.md
  L31 [m2_ec_fast] devolve `ba+0.5` com `ba` tomado de uma grade discreta, e com a grade de `m2_ec_fast`
### research/tarefas/T-090/outbox/resultado.md
  L23 [m2_ec_fast] baseline, `-1.255e-4` sobre os dados de `m2_ec_fast`), enquanto a troca B move o
### research/tarefas/T-090/outbox/tabelas/saida_ambas.txt
  L359 [m2_ec_fast] ########## BLOCO 3: ANCORA — m2_ec_fast.cpp SEM EDICAO, fonte congelado ##########
### research/tarefas/T-090/outbox/tabelas/saida_amostras.txt
  L3 [m2_ec_logdetrend] # T-090 variante=amostras escala=1e6 fonte=m2_ec_logdetrend.cpp sha256=bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a
### research/tarefas/T-090/outbox/tabelas/saida_baseline.txt
  L3 [m2_ec_logdetrend] # T-090 variante=baseline escala=1e6 fonte=m2_ec_logdetrend.cpp sha256=bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a
### research/tarefas/T-090/outbox/tabelas/saida_grade.txt
  L3 [m2_ec_logdetrend] # T-090 variante=grade escala=1e6 fonte=m2_ec_logdetrend.cpp sha256=bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a
### research/tarefas/T-090/tarefa.md
  L11 [m2_ec_logdetrend] criterio_de_morte: morre se, com **as duas** trocas aplicadas, o `theta` LINEAR de `m2_ec_logdetrend`
### research/tarefas/T-091/manifesto-montagem.md
  L69 [m2_ec_fast] `m2_ec_fast.cpp:69-78` e `eisenstein` de `m2_ec_detrended.cpp:28-37` sao linha a linha a
### research/tarefas/T-091/outbox/codigo/divergencia_ap.cpp
  L5 [m2_ec_fast] //   F_* : compute_ap_fast  de m2_ec_fast.cpp      (sha256 4a367ad3...)  L96-127
### research/tarefas/T-091/outbox/propostas.md
  L22 [m2_ec_fast] ### oportunidade: a regra de pulo de m2_ec_fast.cpp:122 nunca testa c[1]=-(2s+t) e devolve 0 em 6589 dos 78498 primos p<=10^6
### research/tarefas/T-091/outbox/resultado.md
  L13 [m2_ec_fast] # RES-T-091 — os dois motores de `a_p` divergem em 6.590 dos 78.498 primos `p <= 10^6`, e o `mu` de `m2_ec_fast.cpp` fica 53 vezes acima do verdadeiro
### research/tarefas/T-091/tarefa.md
  L16 [m2_ec_fast] # T-091 — contar em quantos primos os dois motores de a_p de m2_ec_fast.cpp e m2_ec_detrended.cpp divergem, na mesma faixa
### research/tarefas/T-092/manifesto-montagem.md
  L291 [m2_ec_fast] | SRC-M2-EC-FAST-CPP | fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b
### research/tarefas/T-092/outbox/codigo/divergencia_ap_escala.cpp
  L16 [m2_ec_fast] //   F_* : compute_ap_fast  de m2_ec_fast.cpp      (sha256 4a367ad3...)  L96-127
### research/tarefas/T-092/outbox/codigo/errata_2026-09-10.js
  L21 [compute_ap_fast] // compute_ap_fast em m2_ec_psiE.cpp. Numeros de oportunidade, nao de tabela desta outbox.
### research/tarefas/T-092/outbox/resultado.md
  L45 [m2_ec_fast] - **Hipótese:** se a fração de primos em que `compute_ap_fast` (`m2_ec_fast.cpp:96-127`) e
### research/tarefas/T-092/tarefa.md
  L20 [compute_ap_fast] a fracao de primos em que `compute_ap_fast` e `compute_ap` divergem e estavel em escala, isto e, a fracao medida em `p<=10^7` fica a menos de 0,01 da 
### research/tarefas/T-093/manifesto-montagem.md
  L66 [m2_ec_fast] | de `m2_ec_fast` | `grade`, `ambas` | `0.3 + k*(0.8/2999)` | `2.66756e-4` | `1.3338e-4` | `[0.3, 1.1]` |
### research/tarefas/T-093/outbox/codigo/find_theta_refinado.patch
  L1 [m2_ec_logdetrend] --- m2_ec_logdetrend.cpp	2026-08-21 12:08:18.294912900 -0300
### research/tarefas/T-093/outbox/codigo/refinar-minimizador.sh
  L99 [m2_ec_logdetrend] # linha de compilacao do cabecalho do proprio fonte (m2_ec_logdetrend.cpp:11)
### research/tarefas/T-093/outbox/propostas.md
  L121 [m2_ec_fast] ### oportunidade: material para OP-332 — refinada, a separacao entre m2_ec_fast e m2_ec_logdetrend cai por fator 1,33 entre as escalas, e nao por fato
### research/tarefas/T-093/outbox/resultado.md
  L73 [m2_ec_fast] | `m2_ec_fast.cpp` | `4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e` | sim |
### research/tarefas/T-094/outbox/codigo/find_theta_refinado.patch
  L1 [m2_ec_logdetrend] --- m2_ec_logdetrend.cpp	2026-08-21 12:08:18.294912900 -0300
### research/tarefas/T-094/outbox/codigo/medir-terceira-escala.sh
  L59 [m2_ec_fast] grade|ambas)  # troca A — grade de busca em alpha (m2_ec_fast.cpp:273-274)
### research/tarefas/T-094/outbox/propostas.md
  L57 [m2_ec_logdetrend] ultima janela e `{5e8,1e9}` e termina exatamente em `MAX_P`. Fonte: `m2_ec_logdetrend.cpp:246-250`
### research/tarefas/T-094/outbox/resultado.md
  L41 [m2_ec_logdetrend] cabecalho do proprio fonte (`m2_ec_logdetrend.cpp:11`):
### research/tarefas/T-096/manifesto-montagem.md
  L753 [m2_ec_fast] | PSQ-CODIGO-M2-EC-FAST | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d91
### research/tarefas/T-096/outbox/codigo/find_theta_refinado.patch
  L1 [m2_ec_logdetrend] --- m2_ec_logdetrend.cpp	2026-08-21 12:08:18.294912900 -0300
### research/tarefas/T-096/outbox/codigo/medir-janelas-comuns.sh
  L6 [m2_ec_logdetrend] #   troca A (grade)    : m2_ec_logdetrend.cpp:261-262, ti<4000 -> ti<3000 e a grade de alpha
### research/tarefas/T-096/outbox/codigo/restringir-janelas.sed
  L7 [m2_ec_logdetrend] #    a mesma constante governa a tabela M2 de censo (m2_ec_logdetrend.cpp:301).
### research/tarefas/T-096/outbox/propostas.md
  L36 [m2_ec_logdetrend] - porque: `T-096` fixou a funcao objetivo numa direcao (a contagem de janelas) e o criterio de morte nao disparou — logo a contagem explica alguma coi
### research/tarefas/T-097/manifesto-montagem.md
  L255 [m2_ec_fast] 4. **Troca A** (grade de busca em `alpha`, doada por `m2_ec_fast.cpp:273-274`), so em `grade` e
### research/tarefas/T-097/outbox/codigo/find_theta_refinado.patch
  L1 [m2_ec_logdetrend] --- m2_ec_logdetrend.cpp	2026-08-21 12:08:18.294912900 -0300
### research/tarefas/T-097/outbox/resultado.md
  L42 [m2_ec_logdetrend] fonte (`m2_ec_logdetrend.cpp:11`): `g++ -O3 -march=native -std=c++17 -o m2log <fonte> -lm`.
### research/tarefas/T-104/manifesto-montagem.md
  L269 [m2_ec_fast] `m2_ec_fast.cpp`, congelado aqui:
### research/tarefas/T-104/outbox/codigo/find_theta_refinado.patch
  L1 [m2_ec_logdetrend] --- m2_ec_logdetrend.cpp	2026-08-21 12:08:18.294912900 -0300
### research/tarefas/T-104/outbox/codigo/medir-duplamente-restrito.sh
  L39 [m2_ec_logdetrend] echo "# fonte_congelado_sha256   = $SHA_BASE  (m2_ec_logdetrend.cpp)"
### research/tarefas/T-104/outbox/codigo/restringir-janelas.sed
  L7 [m2_ec_logdetrend] #    a mesma constante governa a tabela M2 de censo (m2_ec_logdetrend.cpp:301).
### research/tarefas/T-104/outbox/resultado.md
  L33 [m2_ec_fast] | digest do fonte doador `m2_ec_fast.cpp` | `4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e` — **bate** |
### research/tarefas/T-104/outbox/tabelas/saida_dd_ambas_1e6.txt
  L2 [m2_ec_logdetrend] # fonte_congelado_sha256   = bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a  (m2_ec_logdetrend.cpp)
### research/tarefas/T-104/outbox/tabelas/saida_dd_ambas_1e6_repro.txt
  L2 [m2_ec_logdetrend] # fonte_congelado_sha256   = bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a  (m2_ec_logdetrend.cpp)
### research/tarefas/T-104/outbox/tabelas/saida_dd_ambas_1e7.txt
  L2 [m2_ec_logdetrend] # fonte_congelado_sha256   = bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a  (m2_ec_logdetrend.cpp)
### research/tarefas/T-104/outbox/tabelas/saida_dd_ambas_1e7_repro.txt
  L2 [m2_ec_logdetrend] # fonte_congelado_sha256   = bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a  (m2_ec_logdetrend.cpp)
### research/tarefas/T-104/outbox/tabelas/saida_dd_ambas_1e8.txt
  L2 [m2_ec_logdetrend] # fonte_congelado_sha256   = bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a  (m2_ec_logdetrend.cpp)
### research/tarefas/T-104/outbox/tabelas/saida_dd_ambas_1e9.txt
  L2 [m2_ec_logdetrend] # fonte_congelado_sha256   = bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a  (m2_ec_logdetrend.cpp)
### research/tarefas/T-104/outbox/tabelas/saida_dd_baseline_1e6.txt
  L2 [m2_ec_logdetrend] # fonte_congelado_sha256   = bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a  (m2_ec_logdetrend.cpp)
### research/tarefas/T-104/outbox/tabelas/saida_dd_baseline_1e6_repro.txt
  L2 [m2_ec_logdetrend] # fonte_congelado_sha256   = bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a  (m2_ec_logdetrend.cpp)
### research/tarefas/T-104/outbox/tabelas/saida_dd_baseline_1e7.txt
  L2 [m2_ec_logdetrend] # fonte_congelado_sha256   = bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a  (m2_ec_logdetrend.cpp)
### research/tarefas/T-104/outbox/tabelas/saida_dd_baseline_1e7_repro.txt
  L2 [m2_ec_logdetrend] # fonte_congelado_sha256   = bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a  (m2_ec_logdetrend.cpp)
### research/tarefas/T-104/outbox/tabelas/saida_dd_baseline_1e8.txt
  L2 [m2_ec_logdetrend] # fonte_congelado_sha256   = bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a  (m2_ec_logdetrend.cpp)
### research/tarefas/T-104/outbox/tabelas/saida_dd_baseline_1e9.txt
  L2 [m2_ec_logdetrend] # fonte_congelado_sha256   = bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a  (m2_ec_logdetrend.cpp)
### research/tarefas/T-104/tarefa.md
  L24 [m2_ec_logdetrend] Proposta pelo executor de T-096, confirmada por agente-2. Motivo declarado: `T-096` fixou a funcao objetivo numa direcao (a contagem de janelas) e o c
### research/tarefas/T-129/fontes/indice-linhas.txt
  L1543 [m2_ec_fast] L56 [C-041] `REGISTRY.md:163` atribui a `frente_a_nicolas.cpp` em `C-041`, e nao a `m2_ec_fast.cpp`.
### research/tarefas/T-136/outbox/resultado.md
  L201 [m2_ec_fast] sobrevivem ali, e `m2_ec_fast.cpp` é nomeado no objetivo de `T-089`.
### research/tarefas/T-139/manifesto-montagem.md
  L3418 [m2_ec_fast] m2_ec_fast.cpp	13	1
### research/tarefas/T-141/fontes/arvore-329f324e-pai.txt
  L1562 [m2_ec_fast] m2_ec_fast.cpp
### research/tarefas/T-141/fontes/arvore-hoje.txt
  L271 [m2_ec_fast] m2_ec_fast.cpp
### research/tarefas/T-141/outbox/resultado.md
  L388 [m2_ec_fast] fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp
### research/tarefas/T-173/outbox/restauracao-auditoria-r-crivo/pedido.md
  L80 [m2_ec_fast] guarda três `.cpp` (`m2_ec_detrended.cpp`, `m2_ec_fast.cpp`, `m2_ec_psiE.cpp`) e um `.js`
### research/tarefas/T-184/fontes/indice-candidatos.txt
  L726 [m2_ec_fast] | 2 | 13cd9b70452d | 13159 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp` (+1) | `"cornacchia"` | 1 termo generico |
### research/tarefas/T-200/outbox/codigo/operacao.test.js
  L1292 [m2_ec_fast] assert.match(t085, /o `0\.894` é de `m2_ec_fast\.cpp`/);
### research/tarefas/T-211/manifesto-montagem.md
  L13 [m2_ec_logdetrend] outbox: [resultado.md, codigo-recuperado/m2_ec_logdetrend.cpp]
### research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp
  L92 [compute_ap_fast] int compute_ap_fast(i64 p){
### research/tarefas/T-211/outbox/codigo/extrair.js
  L13 [m2_ec_logdetrend] // Extrai os bytes do blob git para outbox/codigo-recuperado/m2_ec_logdetrend.cpp SEM shell e
### research/tarefas/T-211/outbox/codigo/fixture-build.js
  L34 [m2_ec_logdetrend] const REL_ARTEFATO = `research/tarefas/${TAREFA}/outbox/codigo-recuperado/m2_ec_logdetrend.cpp`;
### research/tarefas/T-211/outbox/resultado.md
  L12 [m2_ec_logdetrend] # T-211 — resultado: `m2_ec_logdetrend.cpp` extraido do blob git para a outbox, e `montar-contexto.js build` medido em fixture (OP-813)
### research/tarefas/T-211/outbox/tabelas/extracao-saida.txt
  L7 [m2_ec_logdetrend] "caminho_no_commit": "legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp",
### research/tarefas/T-211/outbox/tabelas/fixture-saida.txt
  L14 [m2_ec_logdetrend] "caminho": "research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp",
### research/tarefas/T-211/outbox/tabelas/pre-registro.txt
  L6 [m2_ec_logdetrend] outbox/codigo-recuperado/m2_ec_logdetrend.cpp, entao `montar-contexto.js build` congela esse
### research/tarefas/T-211/tarefa.md
  L11 [m2_ec_logdetrend] criterio_de_morte: a tarefa falha se (1) o sha256 dos bytes de outbox/codigo-recuperado/m2_ec_logdetrend.cpp diferir de bcedb551c99ae61b8448f09fb43429
### research/tarefas/T-214/manifesto-montagem.md
  L41 [compute_ap_fast] - Transcrito de research/tarefas/T-092/manifesto-montagem.md (sha256 24d873bbd6d54bf9cee20aff1112e3146def95cc1f1cbbda901a19b729291e3f, T-092 concluida
### research/tarefas/T-214/outbox/tabelas/antes-precedencia-t092-congelado.txt
  L104 [compute_ap_fast] "original": "compute_ap_fast",
### research/tarefas/T-214/outbox/tabelas/antes-precedencia-t092-vivo.txt
  L104 [compute_ap_fast] "original": "compute_ap_fast",
### research/tarefas/T-214/outbox/tabelas/depois-precedencia-t092-congelado.txt
  L104 [compute_ap_fast] "original": "compute_ap_fast",
### research/tarefas/T-214/outbox/tabelas/depois-precedencia-t092-vivo.txt
  L104 [compute_ap_fast] "original": "compute_ap_fast",
### research/tarefas/T-216/manifesto-montagem.md
  L45 [compute_ap_fast] - Transcrito de research/tarefas/T-092/manifesto-montagem.md (sha256 24d873bbd6d54bf9cee20aff1112e3146def95cc1f1cbbda901a19b729291e3f; sed -n 189,200p
### research/tarefas/T-216/outbox/codigo/t092.sh
  L14 [compute_ap_fast] for t in 0.083951 0,083951 0.084428 0,084428 6590 56109 664579 78498 compute_ap_fast compute_ap divergencia_ap divap m2_ec_detrended MAX_P cornacchia 
### research/tarefas/T-216/outbox/tabelas/antes-criterio1.txt
  L4 [m2_ec_fast] MAX_P fontes-legadas/brain/: 26 hits: m2_ec_detrended.cpp:98,m2_ec_detrended.cpp:99,m2_ec_detrended.cpp:101,m2_ec_detrended.cpp:102,m2_ec_detrended.cp
### research/tarefas/T-216/outbox/tabelas/antes-precedencia-t092-congelado.txt
  L104 [compute_ap_fast] "original": "compute_ap_fast",
### research/tarefas/T-216/outbox/tabelas/antes-precedencia-t092-vivo.txt
  L104 [compute_ap_fast] "original": "compute_ap_fast",
### research/tarefas/T-216/outbox/tabelas/contagens-por-termo.md
  L28 [compute_ap_fast] | `compute_ap_fast` | `compute ap fast` | `compute ap fast` | 0 | 0 | 0 |
### research/tarefas/T-216/outbox/tabelas/depois-criterio1.txt
  L4 [m2_ec_fast] MAX_P fontes-legadas/brain/: 26 hits: m2_ec_detrended.cpp:98,m2_ec_detrended.cpp:99,m2_ec_detrended.cpp:101,m2_ec_detrended.cpp:102,m2_ec_detrended.cp
### research/tarefas/T-216/outbox/tabelas/depois-precedencia-t092-congelado.txt
  L104 [compute_ap_fast] "original": "compute_ap_fast",
### research/tarefas/T-216/outbox/tabelas/depois-precedencia-t092-vivo.txt
  L104 [compute_ap_fast] "original": "compute_ap_fast",
### research/tarefas/T-216/outbox/tabelas/termos-varredura.txt
  L9 [compute_ap_fast] compute_ap_fast
### research/tarefas/T-216/outbox/tabelas/v0-menos-v2-prefixo.json
  L1 [m2_ec_logdetrend] [{"termo":"pi","arquivo":"fontes-legadas/README.md","linha":3},{"termo":"mu","arquivo":"fontes-legadas/README.md","linha":22},{"termo":"log","arquivo"
### research/tarefas/T-216/outbox/tabelas/v0-menos-v2.md
  L3488 [m2_ec_fast] | `sigma` | fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md | 47 | SEM OCORRENCIA CRUA | \| m2_ec_fast 
### research/tarefas/T-216/outbox/tabelas/v2-menos-v1.md
  L55 [m2_ec_logdetrend] | `mu` | fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_v2_2026-05-17.md | 32 | TOKEN INTEIRO | $$S_{\tex
### research/tarefas/T-218/outbox/tabelas/alvos-leitura-validada.csv
  L21 [resultados_m2_ec] "PSQ-RESULTADOS-M2-EC-2026-05-14";"fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md";"1";"~51";"Status: 
### research/tarefas/T-218/outbox/tabelas/divergentes-validada.csv
  L29 [resultados_m2_ec] "PSQ-RESULTADOS-M2-EC-2026-05-14";"research/linhagens/psq/PSQ-resultados-m2-ec-2026-05-14.md";"fontes-legadas/brain/pesquisas/primos_curva_eliptica/re
### research/tarefas/T-229/fontes-externas/portao-t229.md
  L60 [m2_ec_fast] Controles: `["não-resíduo::research/evidencias/externas/MED-C081-omega-exato-ate-1493.md","nao-residuo::research/labs/ramsey-paley-clique/lab.md","non
### research/tarefas/T-229/manifesto-montagem.md
  L79 [m2_ec_fast] - (A-09) `m2_ec_fast.cpp` l.1 e l.16-22 (comentarios "Cornacchia ... O(log p)" com busca deterministica
### research/tarefas/T-229/outbox/codigo/a09-cornacchia-verbatim.cpp
  L1 [m2_ec_fast] // m2_ec_fast.cpp — V9 otimizado: Cornacchia O(log p) + M₂ até 10⁹
### research/tarefas/T-229/outbox/codigo/a09-cubo-do-nao-residuo.js
  L9 [m2_ec_fast] // T-229, afirmacao A-09 (m2_ec_fast.cpp, l.16-22 do bundle): a funcao `cornacchia` toma
### research/tarefas/T-229/outbox/codigo/a09-gera-cornacchia-verbatim.js
  L10 [m2_ec_fast] // congelada de m2_ec_fast.cpp no bundle de T-229 (includes, mulmod, powmod, modinv e a funcao
### research/tarefas/T-229/outbox/codigo/tabela.js
  L23 [m2_ec_fast] ["A-09a", "m2_ec_fast.cpp:1;21;22", "Q28;Q29;Q30", "complementada"],
### research/tarefas/T-229/outbox/codigo/verifica-trechos.js
  L43 [m2_ec_fast] ["Q28", "fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp", 1, "// m2_ec_fast.cpp — V9 otimizado: Cornacchia O(log p)
### research/tarefas/T-229/outbox/como-regenerar.md
  L35 [m2_ec_fast] node outbox/codigo/a09-gera-cornacchia-verbatim.js bundle/arquivos/fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp o
### research/tarefas/T-229/outbox/propostas.md
  L33 [m2_ec_fast] ### oportunidade: m2_ec_fast.cpp — o caminho "Cornacchia O(log p)" devolve false em 85,53% dos primos p = 1 mod 3 ate 10^6 e cai no fallback O(sqrt p)
### research/tarefas/T-229/outbox/resultado.md
  L99 [m2_ec_fast] | A-09a | `m2_ec_fast.cpp:1`: "// m2_ec_fast.cpp — V9 otimizado: Cornacchia O(log p) + M₂ até 10⁹"; `:21`: "// Find cube root of unity: g^((p-1)/3) wh
### research/tarefas/T-229/outbox/tabelas/afirmacao-x-corolario.csv
  L11 [m2_ec_fast] "A-09a","m2_ec_fast.cpp:1;21;22","Q28;Q29;Q30","complementada"
### research/tarefas/T-229/outbox/tabelas/verifica-trechos.txt
  L28 [m2_ec_fast] Q28	OK	fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp:1	ocorrencias_no_arquivo=1
### research/tarefas/T-230/outbox/tabelas/regressao-varredura.json
  L14 [compute_ap_fast] "compute_ap_fast",
### research/tarefas/T-235/manifesto-montagem.md
  L36 [m2_ec_fast] A funcao `cornacchia` (l.16-66) de `m2_ec_fast.cpp` (copia congelada, sha256 `4a367ad3ab25...`)
### research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp
  L9 [m2_ec_fast] // Sucessor de `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp`,
### research/tarefas/T-235/outbox/codigo/gera-medicao.js
  L9 [m2_ec_fast] // Gera medicao.cpp: l.1..(antes de "struct Pt") da copia congelada de m2_ec_fast.cpp VERBATIM
### research/tarefas/T-235/outbox/codigo/main-medicao.inc
  L1 [m2_ec_fast] // ---- main de contagem (T-235; nao faz parte de m2_ec_fast.cpp) ----
### research/tarefas/T-235/outbox/resultado.md
  L11 [m2_ec_fast] # RES-T-235 — sucessor corrigido de `cornacchia` (m2_ec_fast.cpp)
### research/tarefas/T-235/tarefa.md
  L16 [m2_ec_fast] # T-235 — OP-893: caminho Cornacchia de m2_ec_fast.cpp quase nunca e seguido; sucessor corrigido e medido

## excluidos por classe (apenas contagem por classe)

/^research\/tarefas\/[^/]+\/bundle\// : 697
/^research\/tarefas\/[^/]+\/eventos\// : 47
/\.log\.md$/ : 21
/^research\/rodadas\// : 8
/^research\/migracao\/inventario-bruto\// : 2
/^research\/testes\// : 2
/^research\/tarefas\/T-239\// : 1

## research/tarefas/T-239/outbox/codigo/varredura-consumidores.js

// research-meta
// id: research.tarefas.t-239.varredura-consumidores
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-12
// atualizado_em: 2026-10-12
//
// Varredura de candidatos a consumidor de a_p de compute_ap_fast (m2_ec_fast.cpp e copia em m2_ec_logdetrend.cpp).
// Motor: git grep -n -F (sem -i). Denominador: git ls-files. Controle positivo: m2_ec_fast.cpp tem de reaparecer.
// Uso: node research/tarefas/T-239/outbox/codigo/varredura-consumidores.js > research/tarefas/T-239/outbox/tabelas/varredura-consumidores.txt   (cwd = raiz do repositorio)
"use strict";
const { execFileSync } = require("child_process");
const fs = require("fs"), crypto = require("crypto");
const git = (a) => { try { return execFileSync("git", a, { encoding: "utf8", maxBuffer: 1 << 28 }); } catch (e) { if (e.status === 1) return ""; throw e; } };
const TOKENS = ["m2_ec_fast", "m2fast", "compute_ap_fast", "m2_ec_logdetrend", "6433402.87", "resultados_m2_ec"];
const EXCL = [/^research\/tarefas\/[^/]+\/bundle\//, /^research\/tarefas\/[^/]+\/eventos\//, /\.log\.md$/, /^research\/projecoes\//, /^research\/rodadas\//, /^research\/migracao\/inventario-bruto\//, /^research\/avaliacoes\//, /^research\/testes\//, /^research\/tarefas\/T-239\//];
const tracked = git(["ls-files"]).split("\n").filter(Boolean);
console.log("# varredura-consumidores — T-239");
console.log("motor: " + execFileSync("git", ["--version"], { encoding: "utf8" }).trim() + " ; git grep -n -F (sem -i), HEAD=" + git(["rev-parse", "HEAD"]).trim());
console.log("denominador: " + tracked.length + " arquivos rastreados (git ls-files)");
console.log("tokens: " + JSON.stringify(TOKENS));
const hits = new Map();
for (const tk of TOKENS) {
  for (const line of git(["grep", "-n", "-I", "-F", "-e", tk, "--", "."]).split("\n").filter(Boolean)) {
    const m = line.match(/^(.*?):(\d+):(.*)$/); if (!m) continue;
    const [, f, n, txt] = m; if (!hits.has(f)) hits.set(f, []);
    hits.get(f).push({ tk, n: +n, txt: txt.trim().slice(0, 150) });
  }
}
const ctrl = "fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp";
console.log("controle positivo (" + ctrl + " reencontrado por 'compute_ap_fast'): " + (hits.has(ctrl) && hits.get(ctrl).some((h) => h.tk === "compute_ap_fast")));
const excl = [], kept = [];
for (const f of [...hits.keys()].sort()) (EXCL.some((r) => r.test(f)) ? excl : kept).push(f);
console.log("arquivos com hit: " + hits.size + " ; excluidos por classe: " + excl.length + " ; candidatos: " + kept.length);
const cls = (f) => /^research\/(oportunidades|revisoes)\//.test(f) ? "OP/RC (parecer/registro, nao produz a_p)" : /^research\/tarefas\//.test(f) ? "tarefa" : /^research\/ferramentas|^research\/governanca/.test(f) ? "ferramenta/norma" : "doc/codigo";
console.log("\n## candidatos (caminho | bytes | sha256[0:12] | classe | tokens:contagem)\n");
const nOPRC = kept.filter((x) => cls(x).startsWith("OP/RC")).length;
console.log("(" + nOPRC + " candidatos de classe OP/RC omitidos desta lista: pareceres e registros)");
for (const f of kept.filter((x) => !cls(x).startsWith("OP/RC"))) {
  const b = fs.readFileSync(f); const sha = crypto.createHash("sha256").update(b).digest("hex").slice(0, 12);
  const c = {}; for (const h of hits.get(f)) c[h.tk] = (c[h.tk] || 0) + 1;
  console.log(`${f} | ${b.length} | ${sha} | ${cls(f)} | ${Object.entries(c).map(([k, v]) => k + ":" + v).join(",")}`);
}
console.log("\n## primeiras linhas de hit por candidato (ate 4)\n");
for (const f of kept.filter((x) => cls(x) !== "OP/RC (parecer/registro, nao produz a_p)")) { console.log("### " + f); for (const h of hits.get(f).slice(0, 1)) console.log(`  L${h.n} [${h.tk}] ${h.txt}`); }
console.log("\n## excluidos por classe (apenas contagem por classe)\n");
const byc = {}; for (const f of excl) { const k = EXCL.findIndex((r) => r.test(f)); byc[k] = (byc[k] || 0) + 1; }
for (const [k, v] of Object.entries(byc)) console.log(String(EXCL[k]) + " : " + v);
