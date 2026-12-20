---
id: bundle:9c446dd9-f9c1-4781-85eb-44099574a835:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:9c446dd9-f9c1-4781-85eb-44099574a835
---

# Contexto — T-104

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
Contrato completo em [[research/governanca/FLUXO.md]] §1.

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

## research/governanca/FLUXO.md

---
id: research.governanca.fluxo.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-12-09
---

# Fluxo de trabalho

**Autor intelectual:** Guilherme Farias Lima

Este é o manual de operação inteiro. Junto com `AGENTS.md` (regras de todos) e os arquivos de
`research/governanca/papeis/` (como fazer cada papel), é toda a norma do projeto. As decisões
que a originaram estão em [[research/governanca/DECISOES.md]]. Até 2026-11-28 este conteúdo
estava espalhado em 34 arquivos; o texto antigo está no commit `348f3182` (`DEC-013`).

## 1. Quem faz o quê

**Um agente orquestra** (`DEC-013`). Ele pega a ordem, entrega cada etapa a um subagente com o
arquivo do papel, transiciona o que é dele e roda o preflight. Ele **não** executa nem julga por
interposta pessoa: veredito é do subagente que leu os artefatos (§2). Todo subagente dele
assina `sub-<orquestrador>-<letra>`, letra nova por etapa (§2.1) — **nunca** só o nome de papel
(`integrador`, `critico`): a linhagem é o rótulo do subagente, e o nome de papel sozinho não conta.
Desde `DEC-014` cada subagente independente — lançado do zero, com `--ator` próprio e sem herdar
o contexto de quem executou ou julgou a etapa anterior — é **uma** linhagem, e o nível 3 (§14)
pede três delas, que um orquestrador sozinho alcança com três subagentes.

**O subagente lê só o arquivo do papel e a pasta.** O arquivo do papel é autossuficiente:
quem atua num papel não procura norma fora dele e faz **somente** o que ele autoriza.

| papel | arquivo | faz | nunca faz |
|---|---|---|---|
| `planejador` | [[research/governanca/papeis/planejador.md]] | transforma oportunidade em tarefa: critério de morte, artefato, duplicata, menor conserto, cabe num ciclo; recusa por padrão, com motivo | criar tarefa que promove claim ou sem critério de morte; executar o que criou; julgar mérito |
| `curador` | [[research/governanca/papeis/curador.md]] | abre **lab** quando a oportunidade é grande demais para uma tarefa (quatro testes, três passam, o 3 é obrigatório) | abrir lab sem critério de encerramento; dirigir o lab que abriu |
| `diretor` | [[research/governanca/papeis/diretor.md]] | por lab: formula objeto e critério de encerramento, traça plano, destrava tarefa bloqueada, registra técnica descartada, extrapola, declara exaustão | executar o que criou; repetir técnica descartada sem dizer o que mudou |
| `agente-cientifico` | [[research/governanca/papeis/agente-cientifico.md]] | etapa 0: monta e congela o bundle; etapa 1: aceita o contrato, executa, entrega na `outbox/` | alargar o bundle depois de congelado; mudar objetivo ou critério; promover; integrar a própria entrega |
| `revisor-critico` | [[research/governanca/papeis/revisor-critico.md]] | julga **mérito**: a evidência sustenta a conclusão? Constrói a explicação rival mais barata; fecha parecer; critica o fluxo (§13) | integrar; reescrever a entrega; revisar o que produziu ou montou |
| `revisor-integrador` | [[research/governanca/papeis/revisor-integrador.md]] | julga **conformidade** e integra: uma transição canônica, idempotente; move a oportunidade de origem; cria claim nativo (§12) | reexecutar com parâmetros novos; consertar resultado; integrar sem a barra completa |
| `zelador` | [[research/governanca/papeis/zelador.md]] | drena a fila de `research/zeladoria/` até zero: cada item sai por `resolver` ou `promover` | julgar mérito; mudar norma (item que muda norma sempre promove) |

Curador, diretor e planejador decidem **o que perseguir**; nenhum julga, classifica ou promove.

**Onde a tarefa e o lab nascem, a fronteira vem antes** (`AGENTS.md` §2.13, `DEC-015`). Linha de
pesquisa — tarefa, lab ou exploração em chat — só abre com `fronteira.md`: melhor resultado
publicado, problema aberto, delta alvo e prazo. O planejador pergunta o delta antes de aceitar
oportunidade `pesquisa`; o diretor lê a fronteira antes da `lab.md` e, se não houver, formulá-la é a
primeira entrega; o `agente-cientifico` faz a busca externa antes do experimento. Nada disso espera
pelo dono. Lab e tarefa já vivos escrevem a fronteira na próxima sessão que tocar neles.

A cadeia de entrega é `agente-cientifico → revisor-critico → revisor-integrador → canônico`, e
ninguém pula etapa. O papel `montador-contexto` foi aposentado em 2026-08-25 e virou a etapa 0
do `agente-cientifico` (`research/ferramentas/papeis.js` traduz o nome antigo).

**O dono** é fonte e veto (`AGENTS.md` §2.12). O que ele cria entra na fila na frente, sem
passar pela triagem do planejador.

## 2. Separação de atores

Cada ator assina com o próprio `--ator`, em toda transição. A separação é **por entrega**, não
por identidade: em tarefas diferentes, qualquer combinação pode. O código impõe:

| exclusão | onde | por que |
|---|---|---|
| crítico ≠ executor | transição para `em_revisao` | ninguém julga o mérito do que produziu |
| integrador ≠ executor | transição para `concluida` | ninguém atesta o rito do que produziu |
| integrador ≠ crítico | transição para `concluida` | dois pareceres do mesmo ator são um parecer escrito duas vezes |
| executor ≠ julgador, já na montagem | transição para `montando_contexto` | quem julgou não escolhe as fontes do conserto do próprio veredito. Contam quatro julgadores: quem abriu o mérito, quem o fechou, quem devolveu e quem bloqueou pelo rito |
| quem assina = quem montou | transição para `contexto_pronto` | sem isto o julgador montava o bundle e pedia a um terceiro que carimbasse |

"Quem deu o parecer de mérito" são os dois degraus: quem abriu `em_revisao` e quem fechou
`em_revisao → em_conformidade`. As recusas aparecem como `SEPARACAO_VIOLADA` e
`QUORUM_INSUFICIENTE`.

`executor ≠ montador` caiu com o papel `montador-contexto`. O que ela protegia ("quem escolhe as
fontes não mede dentro delas") passou a ser garantido por prova escrita: o bundle congela por
digest antes da execução, `prova-contexto.md` registra o que ficou de fora e por quê, e o crítico
julga a seleção de fontes (pergunta 10 de `revisor-critico.md` §2). Se essa pergunta sair de lá,
a troca deixa de existir.

### 2.1 Subagentes

Separação barrada significa **falta de ator, não falta de trabalho**. O subagente resolve isso,
e é legítimo porque a separação protege julgamento independente, não uma lista de nomes: ele
tem contexto próprio e lê os artefatos com os próprios olhos.

- **Nome:** `sub-<ator>-<letra>` — o que o `despertar` aloca no campo `subator` quando o oferece;
  fora disso, a próxima letra livre para o seu nome. Nunca
  reaproveite nome de subator que já transicionou; dois contextos sob um nome apagam no ledger o
  que a separação mede.
- **Primeiro despertar do subator** preserva o vínculo:
  `npm run research:despertar -- --ator <subator> --tarefa <T-NNN> --reservar`. O `--tarefa` é
  só de subator: não fura a prioridade, não pega zeladoria, não procura substituto. Se uma
  guarda recusar, a recusa é o resultado.
- **Entregue a ele** a identidade, a pasta da tarefa e o arquivo do papel. Nada mais. Diga por
  escrito que recusar é resultado legítimo e que `concluida`, `falhou` e `cancelada` são
  irreversíveis.
- **Nunca:** entregar veredito ("a entrega está boa", "o parecer é `menor`"); escolher a prova
  (aponte a pasta, ele lê); gerar outro subator para conseguir outra resposta — **um subator
  por etapa, e a recusa dele vale**; transicionar no nome dele, ou ele no seu.
- **Profundidade 1:** subator não cria subator. Se `subator` vier `null`, você é subator: vá
  para §5.

Fila vazia não se resolve com subator: isso seria fabricar trabalho. A diferença está em
`recusadas` — esgotamento nomeia os barrados; fila vazia não nomeia ninguém.

## 3. Pegar trabalho: o despertar

```
npm run research:despertar -- --ator <ator> --reservar
```

A ordem traz `tarefa` (ou `lab`), `papel`, `arquivo_do_papel`, `pasta`, `proximo_estado`,
`porque` e `oportunidades` (achados abertos que alcançam a ordem — leia-os; o teto é 12, e o
excesso vem em `oportunidades_omitidas` com o comando que lista o resto). Em ordem de
esgotamento vem também `subator`.

- **`ordem: null`** — leia `recusadas`. Fila vazia: pare e diga isso em uma linha. Esgotamento
  (*"sem ator elegível"*): §2.1.
- **`proximo_estado: null`** — degrau de veredito. Reservar cria uma **lease de veredito** de 1 h
  (`lease_veredito_token`); você julga e transiciona você mesmo, com `--verdict-token`.
- **Uma ordem por ator por rodada.** Encadear faz o mesmo ator ser os três papéis.

A escada, na ordem em que `despertar.js` atende (as linhas 1–6 e 9–12 são o array
`PRIORIDADE`; confira com `node -p "require('./research/ferramentas/despertar.js').PRIORIDADE.map(p=>p.estado)"`
antes de mexer aqui):

| # | condição | papel |
|--:|---|---|
| — | etapa elegível da frente admitida em `piloto-frente-admitida.md` (`DEC-008`) | o que o estado pede — antes de tudo, quando ativa |
| 0 | item `aberta` na fila de zeladoria | `zelador` |
| 1 | `devolvida` | o executor: consertar defeito formal é de quem entrega |
| 2 | `resultado_entregue` | `revisor-critico` |
| 3 | `em_conformidade` | `revisor-integrador` |
| 4 | `em_revisao` | `revisor-critico` |
| 5 | `executando` com lease expirada | o papel da tarefa: readquira e retome |
| 6 | `reivindicada` com lease expirada | o papel da tarefa: confira antes de readquirir (`OP-376`) |
| 7 | parecer `bloqueante` `aberta` travando tarefa viva em `bloqueada` | `revisor-critico`: fechar por `resolver` ou `retirar` |
| 8 | tarefa `bloqueada` cuja causa já caiu | `diretor`: uma transição (reabrir ou cancelar) |
| 9 | `contexto_pronto` | `agente-cientifico` |
| 10 | `montando_contexto` | o mesmo, e só o dono vigente da montagem |
| 11 | `contexto_pendente` | o mesmo: montar é a etapa 0 dele |
| 12 | `criada` | idem |
| 13 | tarefa `bloqueada` cuja causa não caiu | `diretor`: decompor, reescopar ou `--superar-bloqueio` |
| 14 | falha que o lab não absorveu | `diretor`: registrar técnica descartada |
| 15 | lab aberto sem tarefa viva | `diretor`: formular objeto e traçar plano |
| 16 | oportunidade com `destino: lab` | `curador` |
| 17 | vaga na fila e oportunidade elegível | `planejador` |
| — | as guardas provam que não sobrou ator elegível | gerar subator (§2.1); dispara de dentro da faixa |
| — | nada atende | pare |

Por que a ordem é esta: fechar o que já foi pago vem antes de abrir frente nova. A zeladoria vem
primeiro porque é a única fila que termina em zero toda rodada. O degrau 7 só serve parecer que
**trava** tarefa viva, e o crítico não reabre nada — fechado o parecer, a causa cai e o 8 serve
o diretor. **Causa caída** exige as três: a oportunidade do último bloqueio está `encerrada`,
`recusada` ou `arquivada`; nenhuma causa anterior segue viva; e nenhum parecer `bloqueante` segue `aberta`
contra a tarefa. Nas faixas 8 e 13, quem produziu o bloqueio não decide o próprio reescopo, e tarefa congelada por
`OP-378` não é servida (`bloqueadasElegiveis`). Os degraus 7 e 8 cedem depois de `ATORES_ANTES_DE_ESCALAR` (2) atores distintos
receberem a pasta sem que ela ande. Quem escreveu o parecer pode fechá-lo; quem executou a
entrega julgada, não.

## 4. Ciclo da tarefa

```
criada → contexto_pendente → montando_contexto → contexto_pronto → reivindicada →
executando → resultado_entregue → em_revisao → em_conformidade → concluida | falhou | cancelada
```

- `em_revisao` vai direto a `falhou`: mérito reprovado encerra na hora.
- **Devolução por defeito formal:** `em_conformidade → devolvida → reivindicada → executando →
  resultado_entregue → em_revisao …`. A reentrega compara o digest da `outbox/` e recusa se nada
  mudou: a devolução se desfaz por conserto, nunca por transição.
- **Entrar em `executando`**, duas rotas: direta, `contexto_pronto → executando`, só para quem
  assinou `contexto_pronto` (lease de 4 h, token em `CLAIM_TOKEN=` no stderr); ou longa,
  `contexto_pronto → reivindicada → executando` (claim lease de 5 min, renovada por 4 h). A
  devolução sempre passa pela lease de 5 min. Se ela vencer antes de `executando`, o **dono**
  (o ator do último `reivindicada` e o `owner` gravado na lease) a readquire por
  `reivindicada → reivindicada` (`T-277`, `OP-935`): só com a lease vencida, só ele, julgador
  continua barrado, nova janela de 5 min e token novo. Lease viva recusa com `LEASE_BUSY`, e isso
  inclui o dono — não é renovação.
- **Montagem:** `create → contexto_pendente → montando_contexto → [montar bundle] →
  contexto_pronto`. Monte **depois** de `montando_contexto`, nunca antes. `assemble` já faz o
  `plan`: use `plan` para inspecionar ou `assemble` para montar, nunca os dois no mesmo
  diretório. Montagem abandonada expira em 4 h; a autoaresta `montando_contexto →
  montando_contexto` registra a nova posse.
- **Token:** é emitido pelo sistema em `reivindicada` e lido de `lease/lease.md`. Token errado
  devolve `CLAIM_LEASE_REQUIRED`; confira primeiro se o token veio da lease. Renove execução
  longa antes de expirar: `node research/ferramentas/lease.js renew --lease <pasta>/lease --token <token> --ttl-ms 14400000`.
- **Transição:**
  `node research/ferramentas/tarefas.js transition --root research/tarefas --id <T-NNN> --status <estado> --reason "<o que aconteceu>" --ator <ator> [--claim-token <token>] [--verdict-token <token>]`.
- Cada transição grava `eventos/NNNNNN-*.md` append-only, encadeado por hash; `tarefa.md` é
  projeção da cadeia e `verify` a confere.
- **Isolamento:** o executor vê só `research/tarefas/T-NNN/`, lê só o bundle e escreve só na
  `outbox/`, dentro da allowlist de `bundle/outbox/MANIFESTO.md`. Caminho absoluto, `..`, link
  simbólico e destino fora da tarefa são recusados. É controle de aplicação, não sandbox do
  sistema operacional.

## 5. Quando a tarefa não anda

As portas que barram, e todas estão certas:

- `PROPOSTAS_PENDENTES` — o executor propôs algo na outbox; rode `propor.js confirmar` antes de revisar;
- `PARECER_AUSENTE` — `em_conformidade` exige parecer:
  `node research/ferramentas/revisao-critica.js criar --alvo <T-NNN> --severidade bloqueante|maior|menor --titulo "<o que mediu>"`;
- `PARECER_BLOQUEANTE_ABERTO` — o parecer é resolvido (`resolvida`/`retirada`) ou a tarefa vai a
  `bloqueada` com `--oportunidade`. Levantar bloqueio é fechá-lo, não contorná-lo;
- `SEPARACAO_VIOLADA` / `QUORUM_INSUFICIENTE` — não force e não desista: outro ator, ou subagente (§2.1);
- `BLOQUEIO_SEM_ACHADO` — bloquear exige `--oportunidade OP-NNN`;
- `FALHA_SEM_RASTRO` — falhar exige `--por-criterio-de-morte` (o efeito não estava lá: isso é
  **resultado**) ou `--oportunidade OP-NNN` (a falha achou algo que volta para a fila).

**Limite real** — corpus acima do teto de contexto, entrada inexistente, autoridade que o papel
não tem — não produz artefato parcial. Produz, nesta ordem: oportunidade registrada com a medição,
e a tarefa em `bloqueada` citando-a. A tarefa vira trabalho do `diretor`: sai como
`contexto_pendente` (reescopada) ou `cancelada` (decomposta). Não confirme o bloqueio de quem veio
antes sem medir de novo.

**Antes de encerrar a rodada:** `npm run research:preflight`. Se falhar por algo que você
escreveu, conserte. Se falhar por outra coisa, registre oportunidade e diga — não conserte o
que não é seu. Com o portão vermelho, nada se integra (`DEC-008`).

**Uma linha ao final:** papel, tarefa e o que mudou de estado. Se não fez nada, diga por quê.

## 6. Revisão crítica e integração

**Revisão crítica é obrigatória** para entrega que afirma resultado, mede quantidade ou sustenta
enunciado (escopo reduzido quando só reproduz resultado conhecido). É dispensada, com motivo, em
falha operacional, devolução formal e tarefa puramente documental. Não há dispensa por pressa.

O crítico recebe o bundle e a entrega, não a discussão. Sequência: contrato → execução → lacuna
entre os dois → nulo → controles → linguagem → explicação rival mais barata (se existe e não foi
excluída, é `bloqueante`) → o que sobreviveu. Saída: `avaliacao.revisao_critica` com
`## Contrato e execução`, `## Achados` (severidade e menor conserto), `## Explicação rival`,
`## O que não caiu` e `## Oportunidades`. O parecer decide se a entrega pode ser integrada **como
escrita**; quem propõe a tese substituta deixa de ser crítico. Achado `bloqueante` impede
integrar e o integrador não o rebaixa.

**O integrador confere**, nesta ordem: proveniência e hashes; schema; contrato e escopo; ground
truth; consistência entre output e relatório; controles; linguagem epistêmica; originalidade
quando pertinente; autorização de integração. Decisões válidas: `accept_delivery`,
`reject_formal`, `reject_operational`, `record_scientific_failure`, `return_for_formal_fix`.
Aceite gera exatamente um evento canônico; projeções derivam depois.

**Pós-condição:** sem prosa inferida, dá para responder qual bundle governou a execução, qual
código e input produziram cada output, qual evidência sustenta ou refuta cada afirmação, quem
revisou, qual transição foi integrada e quais projeções derivam dela.

## 7. Oportunidades

Oportunidade é algo que vale fazer e ninguém pediu. **Qualquer papel detecta, a qualquer momento,
sem interromper a tarefa. Quem detecta não decide se vale.**

**Gatilhos:** coincidência numérica (registre antes de julgar); anomalia estrutural; adjacência
não explorada (diga por que ainda não foi explorada); resultado negativo bem-feito; ao fim de
tarefa com sinal positivo, três perguntas que não sejam o próximo passo óbvio, uma de outro
domínio. Especulação nasce com uma frase de hipótese, uma de por que pode funcionar e uma de teste
mínimo, ou não está pronta.

**Tipo, antes de tudo.** Se o desfecho ideal é uma edição em documento do projeto, não é
`pesquisa`.

| tipo | o que é | quem resolve |
|---|---|---|
| `pesquisa` | pergunta sobre o objeto de estudo | `planejador` decide virar tarefa |
| `defeito` | erro em ferramenta, schema, norma ou processo | `planejador` decide; corrige quem tem permissão |
| `registro` | classificação errada, escopo inflado, enunciado sem incerteza | o rito do artefato afetado |

**ID:** só `node research/ferramentas/oportunidades.js criar` aloca `OP-NNN` (lockfile e
`research/oportunidades/RESERVAS.jsonl`). Nunca escolha o ID somando 1 ao maior. Antes de criar,
a ferramenta exige busca de duplicata; o que já existe recebe evidência na mesma linha.
`origem` nomeia tarefa e artefato. Para rotear ao papel certo, declare `--papel-alvo <papel>`.

**Estados:** `aberta → aceita → em_tarefa → encerrada`; `aceita → encerrada`; `aberta →
encerrada`; `sem_desfecho → encerrada`; `em_tarefa → sem_desfecho`; `aberta → recusada`; `aceita → arquivada` (`DEC-016`; `arquivada` é terminal, sem aresta de saída). Toda mudança é ato com rastro, pela
ferramenta, nunca edição à mão:

| ato | comando | quem |
|---|---|---|
| aceitar | `oportunidades.js aceitar --id OP-NNN --motivo "<critério>" --papel planejador` | `planejador` |
| recusar | motivo escrito; silêncio não é recusa | `planejador` |
| virar tarefa | `planejar.js --criar`, ou `tarefas.js create ... --oportunidade OP-NNN --ator <quem>` | quem cria a tarefa |
| arquivar | `oportunidades.js arquivar --id OP-NNN --motivo "<o que mudou, com o comando que prova>" --papel planejador`; só de `aceita`; `--motivo` mín. 20 caracteres, gravado na seção `## Decisão` e no `.log.md` no mesmo ato (`DEC-016`, `T-327`) | `planejador` |
| encerrar | `oportunidades.js encerrar` com artefato existente, comando que reconfere o critério e encerrador ≠ produtor; origens `aberta`, `aceita`, `em_tarefa` e `sem_desfecho` (`T-315`) | só `revisor-integrador` |
| sem desfecho | `oportunidades.js sem-desfecho --id OP-NNN --tarefa T-NNN --motivo "..."`, depois de a tarefa estar em estado terminal (`concluida`, `falhou` ou `cancelada`); em `falhou` por critério de morte, com `--criterio-da-op coincide ou difere` | `revisor-integrador`, ao concluir ou em rodada própria depois de `falhou`/`cancelada` |

`sem_desfecho` afirma só isto: nada resolveu a oportunidade e não há tarefa a caminho. Não volta
sozinha para a fila e continua prendendo tarefa bloqueada (só `encerrada`, `recusada` e `arquivada` derrubam a
causa). Sai por uma aresta só, `sem_desfecho → encerrada` (`T-315`, `OP-1028`): `encerrar`, só com `--papel revisor-integrador`, `--artefato` (mín. 3 caracteres) e `--motivo` (mín. 20), e o histórico grava `[saida de sem_desfecho]` junto do artefato. Quem a usa **afirma** que um artefato resolveu a pergunta que a tarefa não resolveu; sem artefato nomeado a ferramenta recusa. Não há aresta de `sem_desfecho` para `aberta` nem `aceita`. `recusada` não vai para `encerrada`.

**`arquivada` (`DEC-016`, `T-327`).** Afirma isto e nada a mais: o **alvo ou a premissa** da oportunidade `aceita` deixou de existir ou foi superado, nada a resolveu e ninguém a recusou. Difere de `recusada` (decisão do planejador sobre oportunidade `aberta`, nunca trabalhada), de `encerrada` (há artefato que a resolveu) e de `sem_desfecho` (a tarefa a caminho terminou sem resolver). O ato é do `planejador` e a aresta é uma só, `aceita → arquivada`: o comando recusa qualquer outra origem (`aberta`, `em_tarefa`, `sem_desfecho`, `recusada`, `encerrada` e a própria `arquivada`), recusa `--papel` diferente de `planejador` e `--motivo` com menos de 20 caracteres. O motivo diz o que mudou e traz o comando que prova, e vai para a seção `## Decisão` e para o `.log.md` no mesmo ato. É terminal: nenhuma aresta sai dela, e por isso ela derruba a causa de bloqueio de tarefa presa a ela (§3), como `recusada`. Limites declarados: o ato não confere se há tarefa viva citando a oportunidade nem parecer bloqueante aberto na origem, e o validador cobra o motivo escrito, não o rastro do ato — documento posto em `arquivada` à mão, com a seção preenchida, passa (`research/tarefas/T-327/outbox/resultado.md`).

**Faixa `falhou`/`cancelada` — decidida pelo fluxo em 2026-11-28 (`T-311`, `OP-670`; `DEC-006` §6b, `DEC-009` §4).**
`DEC-006` §6b mandou "decidir essa subfaixa ou escalar de novo"; escalar deixou de ser saída (`DEC-009` §4) e o
dono ordenou em 2026-11-28 que nada dependa dele. A regra se lê do **evento terminal** da tarefa:

1. **`cancelada` → `sem_desfecho`.** Nada foi respondido. Quem cancela é o `diretor` (medido: 32 das 38
   `cancelada` saem de `bloqueada`, 5 de `criada`, 1 de `em_revisao`) e a tarefa nunca passa pelo integrador;
2. **`falhou` com `--oportunidade` → `sem_desfecho`.** O achado voltou à fila como OP nova e a pergunta da OP
   segue aberta (caso `OP-018 → T-032`: o gatilho declarado não disparou, `OP-027` carregou o achado);
3. **`falhou` por `--por-criterio-de-morte`** depende de o gatilho que disparou ser o da própria OP, declarado
   em `--criterio-da-op` (rótulo, como `--papel`: a ferramenta não compara os textos):
   - **`difere` → `sem_desfecho`.** Caso `OP-681 → T-176`: a OP morre por resposta, refutação ou duplicata, e
     `T-176` morreu pelo gatilho 3 do critério dela (não existir verificação que reprove afrouxamento) —
     nenhuma das três. A pergunta segue aberta;
   - **`coincide` → `encerrada`, por `oportunidades.js encerrar`** (artefato + três provas). Caso
     `OP-1020 → T-310`: o critério da OP é o mesmo texto que `T-310` declarou, e o gatilho que disparou foi esse;
     a pergunta da OP foi respondida e o artefato que a respondeu existe, que é o que a linha 47 de
     `research/schemas/oportunidade.schema.md` cobre. O `sem-desfecho` **recusa** esse caso e aponta `encerrar`;
   - conta o gatilho que **disparou**, não o critério que a tarefa herdou ao copiar o da OP.

**Quem aplica:** o `revisor-integrador` (`DEC-007`), em qualquer rodada sua depois da transição terminal. Não é "na
rodada que conclui": `falhou` sai de `em_conformidade` (25 de 33) ou de `em_revisao` (8 de 33, antes de o
integrador ver a tarefa), e `cancelada` nunca passa por ele. `--papel` é rótulo declarado e não autenticado.
O `--papel agente-cientifico` que aparece nos três atos de 2026-11-28 (`OP-681`, `OP-598`, `OP-694`) é a única
exceção: aplicação retroativa pela tarefa que instalou a regra, declarada no `.log.md` de cada uma e sujeita à
conformidade do integrador dessa tarefa. Daqui em diante o ato é do integrador.

**Por que `sem_desfecho` e não outro estado.** `encerrada` exige o artefato que **resolveu** (`DEC-006` §2; schema
linha 47) e em 1, 2 e 3-`difere` nada resolveu. `recusada` é decisão do planejador sobre OP não trabalhada e não
tem aresta desde `em_tarefa`. `aceita`/`aberta` reabrem o laço de recriação, e a guarda de duplicata não o fecha:
chamando `planejar.triar` de verdade, dispara em 33 de 66 pares OP→tarefa (30 apontando a tarefa certa) e em
**nenhum** dos quatro casos presos; `tarefasVinculadasA` acha tarefa para 0 de 67 OPs (remedido em 2026-11-28).

**O campo `oportunidade` do evento não é a origem.** No de `falhou` nomeia o achado novo; no de `bloqueada`, que
antecede a `cancelada`, nomeia a **causa do bloqueio** (`T-150 → OP-606`, `T-179 → OP-758`; 0 das 38 `cancelada`
o trazem no evento terminal). A origem é o `--id` declarado, e o comando recusa o `--id` que aparece nesse campo
sem ser o vínculo gravado em `tarefa.criada`.

**Na dúvida, `difere` — e o custo é declarado.** `sem_desfecho` tem **uma** saída por ferramenta,
`sem_desfecho → encerrada` (`ORIGENS_QUE_ENCERRAM` em `oportunidades.js` é `aberta`, `aceita`, `em_tarefa`,
`sem_desfecho`, desde `T-315`/`OP-1028`), e ela exige artefato que **resolveu**; `aceitar` só sai de `aberta`, e
`sem_desfecho` não volta à fila. `encerrada` não tem saída. Então um `encerrada` dado por engano não se desfaz, e a
escolha segue epistêmica: `encerrada` **afirma** que algo resolveu a pergunta (e derruba a causa de bloqueio de tarefa presa a
ela), e afirmar resolução sem prova é o que `AGENTS.md` §2.2 proíbe; `sem_desfecho` só nega resolução. O preço de
`difere` errado é uma OP parada, visível na retrospectiva, até o integrador a encerrar com artefato. Dúvida que a leitura do parecer e
do evento resolve se resolve lendo, e não declarando.

**Projeção:** `node research/ferramentas/oportunidades.js fila` gera
`research/projecoes/fila-oportunidades.md`. Nunca editada à mão, nunca fonte.

## 8. Zeladoria

Fila de `research/zeladoria/`, para defeito do **próprio fluxo**: alvo em `research/governanca/`,
`schemas/`, `taxonomia/`, `AGENTS.md`, ou texto e consistência de documento. Alvo em
`research/ferramentas/*.js`, `lib/`, `brain.js`, `server.js`, `test/`, `research/linhagens/`,
`research/evidencias/` ou REGISTRY é da fila de oportunidades, e `zeladoria.js criar` recusa
sozinho. O `zelador` leva **todos** os itens; cada um sai por `zeladoria.js resolver` ou
`zeladoria.js promover --op`. Com `--reservar`, a lease é da fila inteira; libere-a com o comando
da ordem. Detalhe em [[research/governanca/papeis/zelador.md]].

## 9. Histórico por arquivo

Para todo `X.md` sob `research/` existe `X.log.md`, criado **no mesmo ato**
(`npm run research:historico -- criar|registrar <alvo> --motivo "..." [--tipo] [--papel] [--origem]`).
Isentos, lista fechada: os próprios `*.log.md`; `research/projecoes/`; `bundle/`, `lease/` e
`outbox/` de tarefa; `eventos/`; `tarefa.md`. Quem já tem história por construção não ganha uma
segunda.

- **Append-only, literal.** Entrada gravada nunca é editada nem removida; correção é entrada nova.
- **O `motivo` é o produto.** Responde *"por que este arquivo precisou mudar?"*. Rejeitado:
  "atualiza documento", "corrige texto", "melhoria", "pedido do dono". Aceito: "o schema aceitava
  dois estados terminais ao mesmo tempo".
- **Formato:** `| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |`, com
  `tipo_mudanca` em `criacao | correcao | extensao | reclassificacao | retratacao | consolidacao
  | migracao | remocao` e `digest_depois` = SHA-256 do alvo depois da mudança, 12 hexadecimais.
- **Remover arquivo** é a única exceção ao append-only, e só por decisão registrada em
  `DECISOES.md`: o `X.log.md` recebe uma entrada final `remocao` com a decisão e o commit onde os
  dois continuam legíveis, e o par sai junto. (`DEC-013` removeu sem essa entrada final; o commit
  `348f3182` guarda os logs inteiros.)
- **Mudança sem entrada é defeito.** O conserto é acrescentar a entrada com o motivo real, nunca
  ajustar o digest para calar o alarme.

## 10. Fontes e escrita

**Escritor único.** Cada entidade e transição tem uma superfície canônica e um papel autorizado a
integrá-la. Proibido: editar fonte canônica e vista como duas operações; usar vista humana como
fallback de escrita; resolver divergência escolhendo a cópia mais recente; o executor marcar a
tarefa e também integrar.

| superfície | natureza | quem escreve |
|---|---|---|
| registro canônico | identidade, afirmação, eventos | `revisor-integrador` |
| bundle | snapshot imutável de contexto | `agente-cientifico`, etapa 0 |
| workspace de tarefa | outputs e manifests | `agente-cientifico` |
| decisão de integração | parecer e transição | `revisor-integrador` |
| projeção | vista regenerável | gerador determinístico, nunca papel |
| legado (`fontes/fontes-legadas/`) | registro histórico | ninguém; só overlay/relação |
| `artigos/` | texto autoral nascido no repositório | `revisor-integrador`, por nota datada visível |
| `fontes/fontes-tNNN/` | cópia verbatim de fonte externa ou só existente no git | `agente-cientifico`, etapa 0, com sidecar; depois imutável |
| `research/tarefas/T-NNN/fontes-externas/` | extrato de fonte externa | `agente-cientifico` |
| `research/objetivos/OBJETIVOS.md` | texto dos objetivos | corpo: só o dono; notas datadas: `revisor-integrador` |

```text
CANONICO --snapshot--> BUNDLE --execucao--> ENTREGA
   ^                                      |
   |------------ integracao revisada -----|
CANONICO --derivacao--> PROJECOES
```

Não existe `ENTREGA → PROJECAO` nem `PROJECAO → CANONICO`. Integração exige lease sobre a
entidade — lease expirada não autoriza sobrescrita: exige nova verificação do estado canônico — e tem `integration_key = bundle_id + task_id + delivery_digest + decision_type`: a mesma
chave não gera dois eventos. Projeção divergente: bloqueie o consumo, preserve as duas leituras
como evidência, regenere do canônico; nunca copie o valor "certo" à mão nos dois lados.

**`artigos/`.** O `agente-cientifico` propõe na `outbox/`; o integrador escreve, depois de
parecer de mérito, só **nota datada visível** (data, tarefa, oportunidade, ressalva de que não é
texto do autor), entre marcadores `% --- nota datada T-NNN / OP-NNN (data) ---` e
`% --- fim da nota datada T-NNN ---` no `.tex` (comentário HTML no `.md`). O texto anotado não
muda um byte. Mudar enunciado, prova ou conclusão, criar artigo ou publicar é ato do autor ou do
dono. O `.pdf` fica defasado até o dono recompilar. Histórico em `<arquivo-completo>.log.md`; não
há guarda de código, a cobrança é de rito.

**Cópia congelada.** Critério: os bytes são a evidência? Sim (citação por linha ou por sha256 fora
de bundle, ou texto sem outra cópia viva) → cópia verbatim em `fontes/fontes-tNNN/` (`NNN` = a
tarefa que cria; só esse padrão é reconhecido — `fontes/<outra-coisa>/` é recusado, e `fontes-tNNN/` na raiz
do repositório não é mais reconhecido), com sidecar `<arquivo>.meta.md` (`alvo`,
`alvo_sha256`, `alvo_bytes`, tarefa, `fonte_referencia`) e históricos, tudo no mesmo ato; depois,
imutável — correção é nova raiz. Cada tarefa cria a sua raiz; tarefa posterior não acrescenta
arquivo a raiz alheia (cria `fontes/fontes-tMMM`). Não (extrato do projeto) → `research/tarefas/T-NNN/fontes-externas/`
com front matter próprio. Texto que só existe no git é a mesma classe: `fonte_referencia` traz
`git show <commit-completo>:<caminho>`, e a recuperação usa `execFileSync`/`spawnSync`. Exceções
históricas que não são modelo: `fontes/fontes-t225/` (nomeada, e não se estende a outra raiz) e
`research/tarefas/T-080/fontes-externas/`. `T-328` moveu as raízes `fontes-tNNN/` e `fontes-legadas/` da raiz do
repositório para `fontes/`, com o nome interno preservado; sidecar e histórico dessas cópias não mudaram de byte, e o
`alvo` do sidecar (`fontes-tNNN/...`) resolve por `lib/legado.js`.

**Objetivos.** O bloco entre `<!-- inicio-texto-do-dono -->` e `<!-- fim-texto-do-dono -->` de
`research/objetivos/OBJETIVOS.md` é só do dono. Agentes só acrescentam notas datadas em
`## Notas datadas`, entre `<!-- inicio-nota ... -->` e `<!-- fim-nota ... -->`, aplicadas pelo
integrador; nota não muda status nem texto de objetivo.

## 11. Legado e migração de entidade

**Um fluxo por entidade.** Ela migra inteira ou fica no legado. Proibido: tarefa nos dois
ledgers, status corrente em dois registros, executor atualizar Markdown e evento canônico,
integrar a mesma entrega pelos dois protocolos. O registro de migração declara somente `legado | preparada | validada | migrada`.
`migrada` é a única fase que transfere autoridade para `research/`. Criar outra fase que transfira
autoridade exigiria antes barra normativa e portão próprios.

**Não usurpação.** A camada não modifica artefato histórico, não renumera IDs, não declara
projeção obsoleta por conta própria, não cria claim ou retratação sem o rito. Documento legado se
lê pelo mapa `research/migracao/MAPEAMENTO-LEGADO.md`, e o texto original permanece.

**Shadow read** em `preparada` e `validada`: montar bundle somente leitura, resolver referências,
detectar conflito, simular projeção. Não escreve transição científica; a diferença vira
`conflict_record`. Corte é por linhagem ou tarefa fechada, nunca o repositório inteiro, e exige as sete: nenhuma
tarefa em execução; estado legado congelado e identificado; bundle inicial gerado; aliases de IDs
resolvidos; escritor canônico nomeado; rollback documental definido; projeções marcadas como
derivadas.

**Onde está o legado.** `fontes/fontes-legadas/` (`AGENTS.md` §4). A linha do ledger que diz `fontes-legadas/...` não se reescreve e
resolve por `lib/legado.js` (o caminho como está e, se não existe, com o prefixo `fontes/`); linha nova grava o caminho novo
(`relativoLegado`).

**Bundle e legado:** o `agente-cientifico` lê legado enquanto monta. Congelado o bundle, só o
bundle; faltou contexto, devolve. Reabrir o legado seria refazer a etapa 0 sabendo o que o
resultado precisa.

**Passos:** (1) registrar em `research/migracao/propriedade.md`; (2) criar o equivalente
`preparada`, **transcrevendo** sem **atribuir**; (3) comparar corpo, digest, IDs, relações e
transcrição; (4) bloquear divergência; (5) `validada` após auditoria; (6) `migrada` numa única
alteração; (7) legado só como projeção. Nunca há sincronização bidirecional.

| verbo | o que é | quem | quando |
|---|---|---|---|
| transcrever | copiar, como citação literal, o que o legado declara sobre si | quem prepara | passo 2 |
| atribuir | decidir `tipo_enunciado`, `rigor`, `estado_epistemico`, `originalidade`, `modo_sustentacao` | revisor | antes do passo 6 |

| fase | exige |
|---|---|
| `preparada` | equivalente criado, origem e digest, transcrição em bloco delimitado (sem campo epistemológico no front matter) |
| `validada` | auditoria de **fidelidade**: corpo idêntico por digest, transcrição conferida, IDs e relações |
| `migrada` | **classificação canônica atribuída por revisor**, com a evidência de cada atribuição |

Lastro não-Markdown se declara em `lastro_nao_markdown` (`caminho_historico`, `estado`
`preservado|nao_preservado`, `funcao`); lista ausente é lastro **não aferido**. Para claims do
`REGISTRY`, `npm run research:migrate -- prepare-claim` exige que o revisor forneça as
classificações; `compare-claim` compara hashes antes de validar.

**Falha segura** — bloqueia integração: digest divergente, referência ambígua bloqueante, schema
inválido, conflito de estado, dual-write, conclusão mais forte que a evidência.

## 12. Claim nativo

Claim que **não** tem linha no `REGISTRY` legado: dossiê `research/evidencias/brain/C-NNN/evidencia.md`
sem `legado_id`. Lista: `grep -L -E '^legado_id:' research/evidencias/brain/C-*/evidencia.md`
(com denominador e controle positivo, `AGENTS.md` §2.10). Não ganha linha em `propriedade.md`.

**Quem cria:** o `revisor-integrador`, depois de aceitar a entrega, e `ator_criacao` ≠ executor ≠
crítico. A tarefa entrega `outbox/evidencia.md` com `<N>` no lugar do ID; o parecer cobre
enunciado **e** classificação e declara *candidato a claim nativo*.

**Passos**, na raiz do repositório:

1. reexecute o artefato e compare `sha256` (LF) do código e da saída com os declarados;
2. `node research/ferramentas/revisao-critica.js bloqueios` no instante da criação, com
   denominador e controle positivo; parecer bloqueante contra a tarefa ou dependência: pare;
3. confira parecer e evento de aceite (`tarefas.js verify --root research/tarefas --id <T-X>` dá
   `status concluida`), três atores distintos e nenhum achado `maior`/`bloqueante` aberto;
4. rigor: R0, R1 e R2 não entram em `research/evidencias/brain/` em nenhum `estado_documental`
   (`rascunho` não tira da superfície); só `R3` e `R4` nascem, com `estado_documental: ativo`;
5. ID = `max(C-NNN em brain/, C-NNN no REGISTRY) + 1`, e reserve com `mkdir` **sem `-p`** (e sem
   `-Force` no PowerShell); se falhar, recalcule. Pasta vazia órfã é removida ou reutilizada no
   mesmo ato, nunca deixada para o ator seguinte;
6. exclua dual-write: `grep -c -E '^\| C-<N> ' research/migracao/propriedade.md fontes/fontes-legadas/brain/REGISTRY.md`
   dá zero nos dois, e o controle com `C-112` dá 1 em cada;
7. grave o dossiê a partir dos bytes da `outbox/`, com `rascunho_sha256`, mudando só o mecânico
   (id, alvo, título, bloco `[!afirmacao]`, proveniência) e o `menor` cujo conserto o parecer
   escreveu; `maior` ou `bloqueante` se devolvem. Enunciado, escopo, números e classificação não
   mudam;
8. `historico.js criar` no mesmo ato, com o comando e a saída de cada condição no motivo;
9. `npm run research:preflight`; se este ato o quebrou e não há conserto, remova só a pasta criada.

Cabeçalho obrigatório: `id: EVD-A-BRAIN-C-<N>`, `estado_documental: ativo`, `alvo`, `tipo_enunciado`, `estado_epistemico`,
`rigor`, `originalidade: nao_avaliada`, `modo_sustentacao`, `origem_claim: nativa`,
`tarefa_origem`, `parecer_merito`, `conformidade_evento`, `ator_executor`, `ator_critico`,
`ator_criacao`, `rascunho_sha256`, `relacoes.apoia` — contrato em
[[research/schemas/evidencia.schema.md]]. A guarda `(d) claims nativos` de
`research/ferramentas/guardas-superficie.js` confere presença e coerência no preflight, não a
verdade. Número já visto por preflight verde não se reusa; desistir é retratação. Passar de `em_revisao` a
`ativo` é **promoção** e paga a barra inteira de novo.

## 13. Melhoria contínua e pulso da pesquisa

O `revisor-critico` tem um segundo alvo: o **fluxo**. A retrospectiva
(`npm run research:retrospectiva`) roda por acúmulo, não por calendário: 10 tarefas terminais, 3
devoluções ou rejeições, 1 `bloqueante` reincidente, ou 1 defeito de norma ou ferramenta que
travou o fluxo.

- **Entradas, todas com número:** tempo por estado nos eventos; arquivos corrigidos mais de uma
  vez nos `*.log.md`; achados reincidentes; falhas por classe; oportunidades paradas; propostas
  anteriores não aplicadas.
- **Perguntas:** onde parou; o que foi refeito; o que reincidiu; o que a norma exigiu e ninguém
  cumpriu; o que foi decidido e não aplicado; o que ficou mais caro sem ficar mais seguro (remover
  rito é resultado legítimo).
- **Saída:** `avaliacao.retrospectiva` com `## Medidas`, `## Achados`, `## Propostas`,
  `## Não aplicado`, `## Encerrados` e `## Pulso da pesquisa`. Achado vira oportunidade `defeito`;
  não há fila própria.
- **Limites:** não muda norma (propõe); não avalia agentes; não cria rito novo antes de tentar
  remover o que falhou; "mais disciplina" não é proposta.

**Pulso da pesquisa**, no mesmo ato: hipóteses testadas (terminal que respondeu à própria
pergunta, inclusive `falhou` pelo critério de morte; com parecer bloqueante aberto conta como
*contestada*), razão pesquisa/rito, claims que mudaram de estado ou fase, labs ativos e parados,
oportunidades de pesquisa. **Regra do vazio:** dois pulsos seguidos com zero hipótese testada
invertem a ordem do `planejador` — pesquisa com artefato pronto passa à frente de defeito de
rastreabilidade, até haver hipótese testada; defeito que bloqueia continua primeiro. Resultado
negativo é progresso.

## 14. Mudar norma

A norma é editável pelo fluxo, pelo papel competente, com o rito de qualquer entrega: tarefa com
critério de morte, parecer de mérito, conformidade e entrada no `.log.md` (`DEC-009`). O quórum
escala com o nível (`DEC-010`):

| nível | o quê | quórum | cobrança |
|---|---|---|---|
| 3 | `AGENTS.md` inteiro (as âncoras ficam em §2.0, §2.5, §2.12 e §4) e o próprio mecanismo: `catraca-normativa.js`, `validar.js`, `catraca-normativa.test.js`, mais a chamada do quórum em `tarefas.js` | 3 linhagens independentes (3 subagentes de rótulos distintos, §1, `DEC-014`) | catraca no preflight + `tarefas.js` recusa `concluida` abaixo de 3 linhagens com papel |
| 2 | o resto de `research/governanca/` | 3 rótulos distintos | rito de `tarefas.js` |
| 1 | o resto do acervo | 3 rótulos distintos | rito de `tarefas.js` |

"Linhagem" é o rótulo completo do ator, sem espaço nas pontas e em minúsculas (`DEC-014`, que reverte
o item 4 de `DEC-013`): `sub-orq-a`, `sub-orq-b` e `critico-T311-s1` são três linhagens, e o
mesmo rótulo em três transições é uma. Rótulo que é exatamente um nome de papel (`critico`,
`diretor`) não conta. A independência é de contexto, não de modelo nem de quem escreve o pedido;
o risco de um orquestrador fechar sozinho mudança de nível 3 está dito em `DEC-014`. A catraca guarda âncoras de texto dentro da janela de
cada seção protegida e reprova marcador de anulação ali dentro; acrescentar texto ao redor passa.
Ela não impede a própria deleção — torna-a visível, com `validar.js` e `npm test` vermelhos no
mesmo ato.

Desde `T-317` (`OP-1035`) a catraca guarda também o **corpo** de quem decide o quórum
(`exigirQuorumNivel3`, `janelaNivel3`, `arquivosNivel3Tocados`, `NIVEIS`, `linhagensDaTarefa` e o
resto de `CORPOS_GUARDADOS`): um digesto por declaração, repetido no teste. Reescrever um corpo
reprova no preflight e nomeia a função. Reescrever corpo, tabela e espelho num ato só continua
passando: o que o segura é o quórum de 3 linhagens, cobrado pelo próprio código reescrito (limite
medido em `T-317`, casos QG e LE). `concluida` roda a catraca quando a entrega tocou nível 3
(`CATRACA_N3_REPROVADA`), e os testes de quórum rodam no preflight (`npm run research:testes-quorum`).

Desde `T-318` (`OP-1040`) esse gate também não é cego ao que o `node --test` perdoa. `node --test`
sai 0 com teste pulado (`test.skip`, `todo`, `{ skip: true }`, `t.skip()`) e com teste que
sumiu; por isso `TESTES_QUORUM` (em `catraca-normativa.js`, com digesto e espelho no teste) lista
por nome completo os testes que têm de rodar. `conferir` reprova skip/todo/only em código, nome
removido, renomeado ou duplicado e teste que o filtro de `package.json` seleciona sem estar na
lista; e `research:superficies`, perna do preflight, roda `gate-testes-quorum.js`, que lê o TAP e
exige cada nome executado e `ok`, sem `# SKIP`, `# TODO`, fail nem cancelled. `concluida` roda só
a conferência estática; o TAP roda no preflight. Limite medido (`T-318`, `outbox/resultado.md`
§5): quem apaga os testes, tira os nomes da lista e recalcula tabela e espelho num ato só ainda
passa, e o que o segura é o quórum de 3 linhagens. O piso medido desse laço é de 6 edições em 3
arquivos, no caso QZ do parecer `RC-T-318` (esvaziar o corpo das rotas A e B com `return;`, mantendo
nomes e listas): a camada nova pega skip e remoção, e não pega teste de nome intacto com corpo
esvaziado. O piso do laço antes de `T-318` era 7, então ele não subiu.

Antes de acrescentar regra, procure a que pode sair. Regra nova mora num destes três lugares —
`AGENTS.md`, este arquivo ou o arquivo do papel —, nunca num arquivo novo de norma; a decisão que
a originou entra em [[research/governanca/DECISOES.md]].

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
atualizado_em: 2026-12-08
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
- `verificacao_formal` (campo **opcional**, seção seguinte) aponta a prova em Lean que `validar.js` confere.
  **Complementa e não substitui** `demonstracao_formal`: não dispensa a relação `demonstra` nem a
  `formal.prova` completa, e a exigência acima fica como está.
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

## Campo opcional `verificacao_formal` (prova em Lean)

Aplica-se a `tipo_documento: evidencia.dossie`, em qualquer dossiê, nativo ou não. **Ausente, nada é conferido** (no-op:
nenhum dossiê de hoje o usa). Presente, `research/ferramentas/validar.js` (`npm run research:validate`, parte do
preflight) confere o que está **gravado**, lendo só `lean/registro.json`, `lean/verificacao.json` e o `.lean` em disco. Nunca roda
`lake`, `lean` nem processo filho: quem regenera o artefato é `npm run lean:verificar` (minutos, exige Mathlib compilado).

```yaml
verificacao_formal:
  teorema: <nome Lean do teorema, como em lean/registro.json, ex.: PrimosPaley.paley_c3>
  modulo: <módulo Lean, ex.: Primos.Paley.C3, que mora em lean/Primos/Paley/C3.lean>
```

Só estas duas chaves; outra chave, chave ausente ou valor que não é nome Lean reprova. A conferência reprova, com mensagem que
nomeia o dossiê e o motivo, se:

| # | condição | de onde sai |
|---|---|---|
| 1 | o par `teorema` + `modulo` não está em `lean/registro.json`, ou o registro o liga a um `claim` diferente do `C-NNN` do dossiê (a pasta `research/evidencias/brain/C-NNN/`) | `lean/registro.json` |
| 2 | o par não consta em `lean/verificacao.json`, ou `build_rc` não é 0, ou a entrada tem `ok` diferente de `true`, `motivos` não vazio, `claim` diferente do registro | `lean/verificacao.json` |
| 3 | `sorryAx` na lista de axiomas, ou axioma fora de `propext`, `Classical.choice`, `Quot.sound` | `lean/verificacao.json` |
| 4 | a entrada não traz `sha256_lean` (arquivo gravado antes de `T-326`: rode `npm run lean:verificar`), ou o `.lean` do módulo em disco tem outro `sha256` (mudou depois da verificação) | `lean/verificacao.json` e o `.lean` |

`sha256_lean` é o sha256 hex do arquivo que `lake build` compila (`lean/<módulo com / no lugar de .>.lean`, **não** a cópia de origem
em `research/tarefas/T-NNN/outbox/`), com `CRLF` trocado por `LF` antes do hash (`AGENTS.md` §6).

**Relação com `demonstracao_formal` e `formal.prova`.** O campo **complementa e não substitui**. Um dossiê que lista
`demonstracao_formal` em `modo_sustentacao` continua exigindo a relação `demonstra` para uma `formal.prova` completa (linha de
"Condicionais" acima, inalterada); `verificacao_formal` sozinho **não autoriza** `demonstracao_formal` nem `demonstra`. O que o
campo acrescenta é o artefato regenerável de máquina da condição 1 de `AGENTS.md` §2.5, que o dossiê aponta e o validador confere.
O crítico continua lendo `enunciado_como_o_lean_o_imprime` (em `verificacao.json`) contra o `## Enunciado-alvo` do dossiê.

**O que a conferência não prova** (`lean/README.md` §5, e a medição de `T-326`): que o `.lean` compile hoje; que o enunciado Lean
seja o claim; que `lean/verificacao.json` tenha sido gerado por `lean:verificar` (um arquivo editado à mão com `ok: true` e o
`sha256_lean` recalculado passa); nem os módulos `Primos.*` que o `.lean` importe (o digesto é do arquivo do módulo). O que fecha
as duas primeiras lacunas é o crítico lendo o enunciado e quem integra rodando `npm run lean:verificar`; a terceira, o `git log`
do `lean/verificacao.json`.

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
> executa a montagem; o que ela exige está inteiro abaixo. O arquivo antigo está no Git
> (`git show 348f3182:research/governanca/papeis/aposentados/montador-contexto.md`). A decisão
> e o que a substitui estão em [[research/governanca/FLUXO.md]] §2.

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
| `legado`, `preparada`, `validada` | `fontes/fontes-legadas/` |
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

**Qual é a raiz legada hoje:** `fontes/fontes-legadas/` (até `T-328`, `fontes-legadas/` na raiz do repositório; o nome antigo resolve por `lib/legado.js`). `legacy/` e `obsidian/` não existem mais
no disco; continuam citáveis apenas em bundle congelado e registro histórico datado, que não
se reescrevem (`AGENTS.md` §2.4). A nova raiz contém somente as origens declaradas no
manifesto de propriedade, não uma cópia do acervo inteiro: ausência ali significa fonte não
declarada, e nunca prova que o documento histórico não existiu.

Para caminho novo, use `fontes/fontes-legadas/`. Em código, nunca escreva a raiz à mão: leia por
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

**Busca externa, antes do experimento** (`AGENTS.md` §2.13). A busca acima é interna ao
repositório. Antes do primeiro experimento de uma linha, busque também a literatura publicada:
levante o melhor resultado publicado e o problema aberto como a fonte o enuncia, e grave cada
referência com o marcador de leitura da §2.11 (`[LIDO — abstract]` não sustenta afirmação de
ausência). Confira que o delta alvo da `fronteira.md` não está já publicado. Precedente publicado
achado depois do experimento é defeito de processo: registre oportunidade `defeito`
(`oportunidades.js criar --tipo defeito`). Fonte que não abriu é vão de literatura, não licença.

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
seguida com `--claim-token` (`research/governanca/FLUXO.md` §4).

**Isolamento.** Na etapa 1 sua raiz visível é só `research/tarefas/T-NNN/`: leia apenas o
bundle e escreva apenas na `outbox/`, dentro da allowlist de `bundle/outbox/MANIFESTO.md`.
Caminho absoluto, `..`, link simbólico e destino fora da tarefa são recusados. O token da lease
é emitido pelo sistema e se lê de `lease/lease.md`; token errado devolve `CLAIM_LEASE_REQUIRED`.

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

## research/governanca/DECISOES.md

---
id: research.governanca.decisoes
tipo_documento: governanca.decisao
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-11-28
atualizado_em: 2026-12-09
---

# Decisões do dono

Registro único das decisões `DEC-*`: o que cada uma decidiu e o que ainda vale. A regra viva já
está em `AGENTS.md`, [[research/governanca/FLUXO.md]] ou no arquivo do papel; aqui fica de onde
ela veio. O texto completo das decisões consolidadas está no Git, no commit `348f3182`
(`git show 348f3182:research/governanca/<arquivo>`).

Decisão nova entra **neste arquivo**, como seção nova com o número seguinte, e a regra que ela
cria vai para um dos três lugares de norma. Não se cria arquivo novo por decisão.

| id | data | em uma linha | vale? |
|---|---|---|---|
| `DEC-001` | 2026-08-04 | `research/` nasce, migração incremental, sem dual-write, sem `brain.db` | sim |
| `DEC-002` | 2026-08 | ROADMAP é histórico; `objetivos` e `fronteiras` são projeção | sim — [[research/migracao/DEC-002-regra-dos-talvez.md]] |
| `DEC-003` | 2026-08 | decisão das dez oportunidades abertas da época | registro — [[research/oportunidades/DEC-003-decisao-das-oportunidades-abertas.md]] |
| `DEC-004` | 2026-08-12 | autonomia total: a barra de evidência substitui o dono como gate | sim, com as emendas abaixo |
| `DEC-005` | 2026-08-12 | a condição 3 é um refutador, mais um auditor de rito | sim |
| `DEC-006` | 2026-09-07 | oportunidade cuja tarefa concluiu sem resolvê-la vai para `sem_desfecho` | sim |
| `DEC-007` | 2026-09 | quem move a oportunidade ao concluir é o `revisor-integrador` | sim |
| `DEC-008` | 2026-09-08 | piloto de frente científica: a frente admitida é servida antes de tudo | sim, enquanto existir `piloto-frente-admitida.md` |
| `DEC-009` | 2026-09-08 | três diretrizes primárias; a norma passa a ser editável pelo fluxo | sim |
| `DEC-010` | 2026-09-08 | o quórum para mudar norma escala com o nível dela | sim |
| `DEC-011` | 2026-09-09 | publicação retida até um problema do milênio resolvido | sim |
| `DEC-012` | 2026-10-07 | duas semanas só de pesquisa | **expirou** em 2026-10-21 |
| `DEC-013` | 2026-11-28 | a norma é consolidada em três lugares; um agente com subagentes opera o fluxo | sim |
| `DEC-016` | 2026-12-09 | estado `arquivada`: oportunidade `aceita` cujo alvo ou premissa deixou de existir sai por uma aresta própria, terminal | sim |

## DEC-001 — convivência controlada (2026-08-04)

Criação de `research/` na raiz, migração incremental, propriedade explícita por entidade,
proibição de dual-write, projeções derivadas e Git local como recuperação. Item não migrado
continua canônico no legado (hoje `fontes-legadas/`, `AGENTS.md` §4); item migrado tem
`research/` como única origem. `brain.db` não é fonte, cache nem fallback. Vive em `AGENTS.md`
§2.7 e §4 e em `FLUXO.md` §11.

## DEC-004 — autonomia total (2026-08-12)

O dono disse: *"o sistema é totalmente autônomo, não pode depender de mim, eu vou ter minhas
ideias e colocar na fila de tarefas para serem realizadas pelos agentes"*.

- **A barra de quatro condições substitui a aprovação do dono** (`AGENTS.md` §2.5). Ela vale
  também para ele: ele veta, não promove por assinatura.
- **O dono é fonte e veto.** Criar tarefa é opcional e entra na frente; aceitar oportunidade é do
  `planejador`; vetar é a qualquer momento, sem justificar.
- **A autonomia não autoriza:** o planejador criar tarefa que promove; tarefa sem critério de
  morte; silenciar.
- **Emendas:** a condição 3 foi trocada por `DEC-005`. "Mudar norma continua exclusivo do dono"
  caiu por `DEC-009`. O teto de fila foi desligado por ordem do dono em 2026-09-01
  (`TETO_PADRAO = Infinity` em `planejar.js`), e isso desligou junto a cota por classe; se a cota
  deve voltar sozinha segue em `OP-567`.

## DEC-005 — um refutador mais um auditor (2026-08-12)

A norma dizia "quórum adversarial de dois atores, cada um instruído a refutar", e o sistema nunca
fez isso: o segundo ator é o integrador, que confere rito. A condição 3 passou a ser **um parecer
de mérito** do `revisor-critico`; a condição 4 assume o segundo ator. O termo "quórum
adversarial" saiu da norma. **Fica desprotegido, e é dito:** erro de mérito que um único crítico
não enxerga atravessa. O texto das condições 3 e 4 é o de `AGENTS.md` §2.5.

## DEC-006 — `sem_desfecho` (2026-09-07)

Pergunta: que estado tem a oportunidade quando a tarefa dela termina sem resolvê-la? O dono:
*"Estado novo, ex. `sem_desfecho`."* Aresta única `em_tarefa → sem_desfecho`, só com tarefa
`concluida`, por ato com rastro (`FLUXO.md` §7). O passivo de órfãs anterior segue sem decisão; a
faixa `falhou`/`cancelada` foi decidida em 2026-11-28 (nota abaixo). Nota de
2026-11-27, decisão do dono, texto literal *"Sim, ligar OP à tarefa"*: `tarefas.js create
--oportunidade OP-NNN` grava o vínculo e leva a OP a `em_tarefa` (`T-309`); a saída automática
de `em_tarefa` continua sem gancho. **Nota de 2026-11-28:** a faixa `falhou`/`cancelada` foi
decidida pelo fluxo (`T-311`, `OP-670`; `DEC-009` §4 tirou a decisão do dono e o dono ordenou que
nada dependa dele): `cancelada` e `falhou` com `--oportunidade` vão a `sem_desfecho`; `falhou` por
critério de morte vai a `sem_desfecho` se o gatilho difere do da OP e a `encerrada` (por `encerrar`)
se coincide. `DEC-006` §6b dizia "decidir essa subfaixa ou escalar de novo"; o parágrafo de 2026-09-07 do
documento original (commit `348f3182`) fica como foi escrito. Dono, em chat, 2026-11-28: *"uma das premissas
do projeto é ele andar sozinho sem mim, então não existe 'é uma decisão que só você pode tomar', tem que ter
um fluxo de validação que siga sem mim"*. A regra, o fundamento por caso (`OP-1020 → T-310`, `OP-681 →
T-176`, `OP-598 → T-150`, `OP-694 → T-179`, `OP-018 → T-032`), a guarda de duplicata remedida e o custo de
`sem_desfecho` não ter saída (`OP-1028`; a saída `sem_desfecho → encerrada`, só do integrador e com artefato, foi instalada por `T-315` em 2026-11-29) estão em `FLUXO.md` §7 e no item 10 de
`papeis/revisor-integrador.md`. Isto resolve a parte (2) de `Z-111` para este texto.

## DEC-007 — quem move a oportunidade (2026-09)

O dever de mover a oportunidade de origem ao concluir a tarefa é do `revisor-integrador`, e está
escrito no papel dele (item 10 da ordem de verificação): transicionar primeiro, mover depois; "ou
registre por que não" é parte do dever. Não estendeu `sem_desfecho` a `falhou`/`cancelada`; essa
faixa foi decidida depois (`T-311`, nota de `DEC-006` acima).

## DEC-008 — piloto de frente científica (2026-09-08)

A etapa elegível da frente declarada em `research/governanca/piloto-frente-admitida.md` — tarefa
e lab — é servida **antes da zeladoria e de todas as faixas**, com as mesmas guardas de separação
e lease; sem etapa elegível, a recusa vai para `tentativas.jsonl` e a escada segue igual. O
arquivo da frente é escrito pelo dono ou por quem ele autorizou; ausência dele é o comportamento
anterior. Cotas: preparação 12 rondas; ciência 24 rondas ou 7 dias; sem prorrogação automática.
Manutenção só interrompe a frente por impedimento demonstrado. Com o preflight vermelho, a frente
pode executar e ser revisada, mas nada se integra. O piloto termina por cota, prazo ou remoção do
arquivo; o código fica, inativo.

## DEC-009 — diretrizes primárias (2026-09-08)

1. **Diretriz 1 é o fim:** pesquisa científica de ponta. Toda a plataforma é meio.
2. **Diretriz 2 é o teste:** toda decisão registrável declara como serve à diretriz 1.
3. **Diretriz 3 é a forma:** nada se cumpre por meio que dependa de decisão humana.

Onde norma existente conflita com as três, a norma cede. O item "mudar norma é do dono" caiu: a
norma passou a ser editável pelo fluxo, pelo papel competente, com o rito de qualquer entrega. O
item "escrever em `legacy/`" perdeu o objeto quando a pasta saiu. Sobreviveram originalidade e
publicação, intenção irreconstruível e veto — hoje `AGENTS.md` §2.12. **O risco nomeado:** o
fluxo pode afrouxar a própria barra; a resposta é do fluxo, não do dono (`DEC-010`). **Como saber
se falhou:** a dependência do dono volta com outro nome; ou a barra ou a lista do dono afrouxa —
e aí se reverte primeiro.

## DEC-010 — quórum por nível (2026-09-08)

O dono: *"o sistema deve ser totalmente alterável pelos agentes, porém precisamos criar mecanismos
para alterações de normas mais importantes, exemplo: quanto maior o nível da norma mais agentes
independentes de concordar com a alteração"*. O desenho foi entregue por `T-176`/`T-177` (catraca
de nível 3 e cobrança de quórum em `tarefas.js`) e está em `FLUXO.md` §14. A catraca protege o
próprio mecanismo, e isso é um laço que código sozinho não fecha: fecha-se com código mais quórum.

## DEC-011 — publicação retida (2026-09-09)

O dono: *"não vamos submeter até ter resolvido um dos problemas do milenio.. vamos incorporar tudo
que aprendemos para o projeto"*. Lido como reter **submeter ou publicar** qualquer artefato do
projeto. "Resolvido", para o fluxo: existe claim em `research/evidencias/brain/` cujo enunciado-alvo
é o enunciado oficial de um dos sete problemas do Clay Mathematics Institute (ou um caso que o
próprio enunciado nomeia como suficiente), passando as quatro condições com demonstração formal e
rigor `R4`. Publicar continua ato do dono; o fluxo só confere a condição. Nada espera por isso:
artigos prontos ficam prontos e não submetidos. Portadores das lições: `OP-691` a `OP-694`.

## DEC-012 — duas semanas só de pesquisa (2026-10-07 a 2026-10-21)

O dono escolheu a opção *"Duas semanas só de pesquisa"*: o planejador e o diretor não criaram
tarefa de plataforma ou migração, salvo para destravar pesquisa viva ou preflight vermelho.
**Expirou em 2026-10-21** e não vale mais.

## DEC-013 — a norma em três lugares, operada por um agente com subagentes (2026-11-28)

O dono, verbatim: *"preciso simplificar isso (abaixo), vc vai trabalhar sozinho nisso, vai usar um
subagente como revisor. o processo desse chat vai seguir fora do fluxo normal (fluxo proprio, vc e
o subagente revisor critico). A quantidade de arquivo de regras está absurdo, na pratica estou
usando apenas um agente (com subagentes) para realizar o fluxo completo."*

**O que fica decidido:**

1. **A norma mora em três lugares:** `AGENTS.md`, `research/governanca/FLUXO.md` e
   `research/governanca/papeis/`. Este arquivo registra as decisões. Dos 34 arquivos que havia
   em `research/governanca/`, saem 25 — dez `DEC-*`, `DESPERTAR.md`, `PAPEIS.md`,
   `FONTES-E-ESCRITA.md`, `PROTOCOLO-DE-CONVIVENCIA.md`, os dez protocolos e o arquivo do papel
   aposentado —, cada um com o seu `.log.md`, e o texto dos dois está no commit `348f3182`
   (`FLUXO.md` §9). Dois ficaram até `T-311` terminar, porque ela os editava: `DEC-006` e
   `protocolos/oportunidades.md`. **Nota de 2026-11-28:** `T-311` fundiu o §5 deles em `FLUXO.md` §7 e na
   seção DEC-006 deste arquivo e os apagou com os `.log.md`; os dois já estão entre as 25 remoções contadas contra `348f3182` (`git diff --name-status 348f3182 HEAD -- research/governanca/`, só as linhas D, sem `.log.md`: 25), e não somam a elas. `FLUXO.md` foi reescrito para
   absorvê-los; os sete papéis e `piloto-frente-admitida.md` ficaram.
2. **Um agente orquestra e subagentes executam e julgam**, cada um com `--ator` próprio. A
   separação de atores continua cobrada pelo código (`FLUXO.md` §2).
3. **A lista do dono, a barra, as três diretrizes e a proteção do legado são nível 3**, todas em
   `AGENTS.md` (§2.0, §2.5, §2.12, §4). A catraca foi reapontada e guarda 28 âncoras, como antes:
   as de `escalada-ao-dono.md` §1 e de `DEC-009` foram para `AGENTS.md`. As quatro condições não
   mudaram uma palavra.
4. *(Revertido por `DEC-014`.)* **Subagentes de um orquestrador são uma linhagem só** (`FLUXO.md` §1): assinam
   `sub-<orquestrador>-<letra>`, nunca nome de papel, e o nível 3 pede três orquestradores.

**Como foi feito, e o limite.** Por ordem do dono, fora do rito de tarefa: um agente escreveu e um
subagente revisor-crítico atacou a consolidação. Não houve tarefa, integrador separado nem três
linhagens — o que o nível 3 pediria. É o dono exercendo a norma diretamente, e é reversível por
ele a qualquer momento. A revisão crítica achou dez falhas; as corrigidas aqui foram regras que
sumiram (corte de migração, lease, raiz alheia, pasta órfã, promoção de claim nativo, filtros
do bloqueio, autoridade do legado), as diretrizes sem nível 3, ponteiros errados e `FLUXO.md`
fora do bundle. O último achado — nome de papel contava como linhagem própria — virou código:
`linhagensDaTarefa` não conta linhagem cujo nome é papel (`critico-x`, `integrador-y`, `diretor`). **Como saber se falhou:** uma regra que valia antes não está em nenhum dos
três lugares e faz falta numa rodada; ou volta a nascer arquivo novo de norma.

## DEC-014 — subagente independente conta como linhagem própria (2026-11-28)

O dono, verbatim, ao saber que `T-311` não conclui por `QUORUM_N3_INSUFICIENTE` (uma linhagem de
três): *"os ajudantes independente contam como 1 separado"*.

**O que fica decidido:** reverte o item 4 de `DEC-013`. No quórum de nível 3, cada subagente
independente — lançado do zero, com `--ator` próprio e sem herdar o contexto de quem executou ou
julgou a etapa anterior — conta como **uma** linhagem. O nível 3 continua pedindo três; muda o que
conta como uma.

**O que não muda:** as quatro condições de `AGENTS.md` §2.5, a separação de atores do `FLUXO.md`
§2 e a âncora de teste `linhagemDe`. Nome de papel sozinho (`critico`, `diretor`) continua não
contando: a linhagem é o rótulo do subagente, não o papel.

**Diretriz 2:** serve à diretriz 1 porque destrava o fluxo, que sob `DEC-013` opera com um
orquestrador e assim nunca alcançaria três orquestradores; sem isso nenhuma mudança que toque
nível 3 fecha, nem a que conserta o próprio quórum (`OP-1029`). Serve à diretriz 3 porque deixa
de depender de uma pessoa abrir três sessões.

**O risco, dito:** um orquestrador passa a poder fechar sozinho mudança de nível 3, com três
subagentes. A independência é de contexto, não de modelo nem de quem escreve o pedido. É o
caminho que `AGENTS.md` §2.12 descreve; aqui ele vem do dono (veto e reversão), não do fluxo, e é
reversível por ele. **Como saber se falhou:** uma mudança de nível 3 fecha com três subagentes e
um quarto ator acha nela um defeito de mérito que os três deviam ter visto.

**Implementação:** pelo rito, numa tarefa a partir de `OP-1029` (código em
`catraca-normativa.js` e texto em `FLUXO.md` §1 e §14).

## DEC-015 — estado da arte primeiro: progresso se mede contra a fronteira publicada (2026-12-02)

O dono, verbatim, em chat (2026-12-02, registrado em `OP-1051`): *"Não tem motivos para esse
projeto, depois de tanto tempo, não ter uma progresso sequer.. o progresso é só pegar algo que
nunca foi feito e tentar (temos um resultado novo)... o que estamos fazendo nesse projeto está
errado temos que ter diretrizes melhores, alinhamentos que não deixe redescobrir a roda, temos
que pegar o estado da arte e buscar um progresso"*.

**O que fica decidido:** vale `AGENTS.md` §2.13.

- Progresso é só o que muda o estado da arte publicado: resolver ou refutar enunciado que fonte
  publicada declara aberto; melhorar número publicado contra o melhor valor publicado; prova nova
  ou contraexemplo para afirmação publicada. Reproduzir, reformular ou medir objeto que só o lab
  define é instrumento.
- Nenhuma linha de pesquisa começa sem `fronteira.md` (melhor resultado publicado com marcador da
  §2.11, problema aberto como a fonte o enuncia, delta alvo, prazo de delta). Ideia do dono é
  posicionada na fronteira, não recusada.
- A busca externa vem antes do experimento; precedente achado depois é defeito de processo
  (oportunidade `defeito`). Prazo vencido sem mover número da fronteira: a linha fecha ou troca
  de alvo, com registro.
- Linha nova escreve a fronteira antes do primeiro experimento; linha viva, na próxima sessão que
  tocar nela. Nenhum lab para por isso.

**O que não muda:** as quatro condições de `AGENTS.md` §2.5 e a lista da §2.12. Nada passa a
esperar pelo dono: o delta é nomeado pelo papel competente (planejador, diretor,
`agente-cientifico`).

**Diretriz 2:** serve à diretriz 1 porque pesquisa de ponta é mover o estado da arte, e o fluxo
media rito e correção, não distância até a fronteira: medido em `OP-1051`, Hoede-Li entrou no lab de
clique 11 dias depois da abertura, Krpan-Povh 26 dias depois, e C-100, C-101 e C-105 eram o
Teorema 1 de Zagier 2017, achado só em 2026-12-02. Serve à diretriz 3 porque o delta é nomeado por
papel, sem decisão humana para abrir linha.

**O risco, dito:** a fronteira vira mais um rito preenchido sem leitura (delta genérico, marcador
de leitura copiado). Linha nova que só faz sentido por medida interna pode ser barrada por falta
de delta publicado, e o custo disso é pesquisa exploratória que a regra empurra para "instrumento".
**Como saber se falhou:** uma linha nova abre sem `fronteira.md`; um precedente publicado aparece
depois do primeiro experimento sem oportunidade `defeito`; ou, passados os prazos, nenhuma
fronteira teve número movido e nenhuma linha fechou ou trocou de alvo.

**Implementação:** `T-319`, a partir de `OP-1051` (texto em `AGENTS.md` §2.13, `FLUXO.md` §1,
`diretor.md` §2, `planejador.md` §2 e `agente-cientifico.md` §0.2). Cobrança em código fica em
oportunidade própria.

## DEC-016 — estado `arquivada` para oportunidade aceita obsoleta (2026-12-09)

O dono, verbatim, em chat (2026-12-09, registrado no contrato de `T-327`, aberta a partir de `OP-827`): *"crie um estado arquivado e passe as obsoletas para la"*.

**O que fica decidido:** vale `FLUXO.md` §7 e `research/schemas/oportunidade.schema.md`.

- Existe o estado `arquivada`: a oportunidade `aceita` cujo **alvo ou premissa** deixou de existir ou foi superado, sem que nada a resolvesse e sem que ninguém a recusasse. Não é `recusada` (decisão sobre oportunidade `aberta`, nunca trabalhada), nem `encerrada` (há artefato que resolveu), nem `sem_desfecho` (a tarefa a caminho terminou sem resolver).
- A aresta é uma só, `aceita → arquivada`, ato do `planejador`: `oportunidades.js arquivar --id OP-NNN --motivo "<o que mudou, com o comando que prova>" --papel planejador`, motivo com no mínimo 20 caracteres, gravado na seção `## Decisão` e no `.log.md` no mesmo ato. `arquivada` é terminal: não há aresta `arquivada → *`, e ela derruba a causa de bloqueio de tarefa presa a ela, como `recusada`.
- "Passe as obsoletas para lá" é uma **etapa posterior**: quem decide quais oportunidades `aceita` estão obsoletas é o `planejador`, em tarefa própria, uma por uma e com o comando que prova a obsolescência. `T-327` instala o estado e a aresta e não arquiva nenhuma oportunidade real.

**O que não muda:** as quatro condições de `AGENTS.md` §2.5, a lista da §2.12 e as demais arestas de oportunidade (`aberta → aceita`, `→ encerrada`, `em_tarefa → sem_desfecho`, `aberta → recusada`).

**Diretriz 2:** serve à diretriz 1 porque oportunidade `aceita` que ninguém vai executar disputa a atenção do planejador com a pesquisa viva, e hoje não tinha saída que dissesse a verdade: `encerrada` exige artefato que resolveu, `recusada` não tem aresta desde `aceita`, e sobrava editar o campo à mão. Em 2026-12-09, numa cópia do repositório, `node research/ferramentas/oportunidades.js listar --estado aceita` devolve 224 oportunidades (medido em `research/tarefas/T-327/outbox/resultado.md`). Serve à diretriz 3 porque quem arquiva é o papel competente, com o critério escrito no motivo, sem decisão humana.

**O risco, dito:** `arquivada` vira cesto de oportunidade incômoda, arquivada sem prova de obsolescência; e o validador cobra o motivo escrito, não o rastro do ato, então documento posto em `arquivada` à mão com a seção preenchida passa. **Como saber se falhou:** uma oportunidade `arquivada` cujo comando do motivo, reexecutado, não confirma a obsolescência; ou uma `arquivada` sem entrada no `.log.md` com origem `oportunidades.js arquivar`.

**Implementação:** `T-327`, a partir de `OP-827` (`oportunidades.js`, `validar.js`, `despertar.js`, `retrospectiva.js`, `oportunidade.schema.md`, `FLUXO.md` §3 e §7, teste `oportunidades-arquivada.test.js`).

## research/governanca/papeis/planejador.md

---
id: research.papel.planejador.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-12
atualizado_em: 2026-11-27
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

## 2. As sete perguntas antes de aceitar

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
7. **Qual é o delta sobre o estado da arte, e onde está a fonte?** (só oportunidade `pesquisa`;
   `AGENTS.md` §2.13). A resposta nomeia o número ou enunciado publicado que muda se a tarefa der
   certo, a fonte dele e o marcador de leitura da §2.11. Reproduzir ou medir objeto que só o lab
   define é instrumento: aceite só se disser a que delta serve. Sem delta nomeado, devolva para
   detalhamento; **você** nomeia o delta com a fonte, ou recusa, sem esperar pelo dono. Ideia
   do dono entra na fila na frente, sem estas perguntas (§4), e é posicionada na fronteira por
   quem a recebe, não recusada.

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

**A regra do vazio** ([[research/governanca/FLUXO.md]] §13): se o pulso
registrar dois pulsos consecutivos com **zero hipótese testada**, a classe 3 passa à
frente da classe 2 até o pulso seguinte registrar ao menos uma. A classe 1 continua
primeiro — pesquisa sobre base contestada não é pesquisa válida. Fluxo é meio; se só o
rito anda, a ordem acima está produzindo a falha que ela existia para evitar.

Tarefa criada pelo dono entra **na frente de tudo**, sem passar pelas sete perguntas. Ele é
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

### Aceitar sem criar a tarefa agora

Quando a decisão é só **aceitar** a oportunidade e a tarefa fica para outra rodada, o ato é
`node research/ferramentas/oportunidades.js aceitar --id OP-NNN --motivo "<critério declarado>" --papel planejador`
(`aberta → aceita`, [[research/governanca/FLUXO.md]] §7). O `--motivo` é o
critério que a §2 exige, escrito; sem ele o comando recusa. Não edite o campo `estado` à mão:
o comando grava estado, data e histórico no mesmo ato. Quando você cria a tarefa na hora, o
`planejar.js` já leva a oportunidade a `em_tarefa` e este comando não se aplica.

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

**Antes da `lab.md`, a fronteira** (`AGENTS.md` §2.13): leia `fronteira.md` do lab — melhor resultado
publicado, problema aberto, delta alvo e prazo de delta. Se o lab não tem, **formulá-la é a
primeira entrega**, antes de qualquer tarefa; sem delta nomeado, nenhuma tarefa de pesquisa nasce
dele. Prazo vencido sem número da fronteira movido: feche o lab ou troque o alvo, com registro.
Lab já vivo escreve a fronteira na próxima sessão que o tocar; não precisa parar antes.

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
**esta pergunta é o que ficou no lugar** (`FLUXO.md` §2). Se ninguém a fizer, a troca não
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
não monta o contexto do conserto. Razão e troca declaradas em `FLUXO.md` §2.

O histórico, para quem for ler os registros datados: de 2026-08-20 a 2026-08-25 valeu o
oposto — montador × crítico e montador × integrador **não** eram exigidas, por decisão
escrita (`OP-072`, `OP-125`), para não deixar tarefa sem ninguém que pudesse movê-la num
quadro pequeno de atores. O que nunca mudou é julgar o mérito do que você mesmo entregou.

Custou duas rodadas medidas antes de ser escrito, e nas duas o agente leu esta lista, concluiu
que não tinha autoridade e devolveu a rodada sem trabalho: `T-042` (origem de `OP-125`) e
`T-045` em 2026-08-20, esta com a tarefa já executada e esperando só o parecer.

## 11. Segundo alvo: o fluxo

Sob [[research/governanca/FLUXO.md]] §13 (melhoria contínua) você critica o **processo** com
as mesmas regras — medida antes de diagnóstico, e nenhuma autoridade para mudar o que
critica. A retrospectiva emite no mesmo ato o `## Pulso da pesquisa` (mesma seção): o fluxo é
meio, e o pulso confere o fim.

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
  (`FLUXO.md` §3, degrau 7): retirar a própria crítica não é aprovar o próprio trabalho — é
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
atualizado_em: 2026-11-28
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

10. **Oportunidade de origem** — se a tarefa nasceu de uma **e chegou a estado terminal**
    (`concluida`, ou `falhou`/`cancelada` — faixa decidida em 2026-11-28, ver o bloco abaixo),
    mova-a com `oportunidades.js sem-desfecho --id OP-NNN --tarefa T-NNN --papel <voce> --motivo ...`
    (ou `encerrar`, no caso que o bloco abaixo nomeia), ou registre por que não — e o lugar de registrar se escreve **antes** da transição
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
primeiro, mover depois**: ele recusa enquanto a tarefa não estiver em estado terminal. Trata uma
aresta só, `em_tarefa → sem_desfecho`, e recusa qualquer outro estado de origem.

**Tarefa `falhou` ou `cancelada` — a faixa de `DEC-006` §6b, decidida em 2026-11-28 (`T-311`).**
O ato é seu, em qualquer rodada sua depois da transição terminal: `cancelada` é do `diretor` e
nunca passa por você, e `falhou` pode sair de `em_revisao` antes de você ver a tarefa. O que
você lê é o `--reason` do evento terminal. Por caso:

- **`cancelada`** → `sem_desfecho`. Nada foi respondido. O campo `oportunidade` do evento de
  `bloqueada` anterior é a **causa** do bloqueio, não a origem: o `--id` é a OP de que a tarefa
  nasceu, e o comando recusa a OP que aparece ali sem ser o vínculo de `tarefa.criada`;
- **`falhou` com `--oportunidade`** → `sem_desfecho`. O achado voltou à fila como OP nova; a
  pergunta da OP de origem segue aberta;
- **`falhou` por critério de morte** → você declara `--criterio-da-op`. **`difere`** (a tarefa
  morreu por gatilho que a própria OP não declara em `## Critério de morte`) → `sem_desfecho`.
  **`coincide`** (o gatilho que disparou é um dos que a OP declara) → a pergunta da OP foi
  respondida e o rótulo é `encerrada`: o comando recusa e você usa `encerrar`, com as três
  provas abaixo, apontando a outbox e o parecer da tarefa. Conta o gatilho que **disparou**, não
  o critério que a tarefa herdou ao copiar o da OP. Na dúvida, `difere` — **não** porque seja
  reversível: `encerrada` não volta e `sem_desfecho` só sai por `encerrar` com artefato (`ORIGENS_QUE_ENCERRAM`
  inclui `sem_desfecho` desde `T-315`/`OP-1028`); é porque `encerrada` **afirma**
  resolução e isso exige prova, enquanto `sem_desfecho` só nega resolução. O preço é uma OP parada
  até você a encerrar com artefato (`oportunidades.js encerrar --id OP-NNN --artefato <o que resolveu> --papel revisor-integrador --motivo ...`, que grava `[saida de sem_desfecho]`); dúvida que o parecer e o evento resolvem se resolve lendo. Fundamento por
  caso e casos reais em [[research/governanca/FLUXO.md]] §7. Os três atos de 2026-11-28 (`OP-681`,
  `OP-598`, `OP-694`) foram aplicados por `T-311` com `--papel agente-cientifico`, como
  aplicação retroativa da regra, e herdam de você a reconferência na conformidade de `T-311`;
  daqui em diante o ato é seu.

**"Ou registre por que não" é parte do dever, e não escape.** O lugar de escrever é o
`--reason` da transição `em_conformidade → concluida`, e a frase entra nele **antes** de você
emitir a transição. Não há segundo lugar: emitido, o evento é imutável
(`estado_documental: final`) e `eventos/` e `tarefa.md` são as duas isenções de `.log.md` da
lista fechada de `research/governanca/FLUXO.md` §9 — a tarefa não tem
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

**Oportunidade `aberta` ou `aceita` que não é origem de tarefa — o encerramento também é seu, e só seu.**
Há oportunidade `aberta` ou `aceita` que algo já resolveu sem que ela fosse origem `em_tarefa` de
tarefa nenhuma: o reescopo de outra tarefa respondeu a pergunta, um conserto de zeladoria entrou no
vivo, o fato que ela pedia chegou por outro caminho. Encerrar essa oportunidade (`aberta →
encerrada` ou `aceita → encerrada`) é ato do `revisor-integrador`, e de nenhum outro papel — a
ferramenta recusa outro `--papel` e recusa a origem `recusada`; `sem_desfecho` também sai por este comando, e só por ele (`T-315`): é conferir um artefato
contra um critério, que é o eixo deste papel. O `planejador` decide `aceita` e `recusada` (destino) e não
lê resultado, e a decisão dele não é pré-requisito deste ato; o `curador` não conclui. Você faz o ato em qualquer rodada sua, depois de
transicionar a tarefa da ordem:

```
node research/ferramentas/oportunidades.js encerrar --id OP-NNN --artefato <caminho|evento|commit> \
  --papel revisor-integrador --motivo "<seu ator>: <comando> -> <saida>; artefato produzido por <ator>"
```

Fora da origem, o ato exige **três provas**, e faltando qualquer uma a oportunidade fica no estado em que estava (`aberta` ou `aceita`):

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
  comando que você rodou e cuja saída está no `--motivo`: a oportunidade fica no estado em que estava;
- trocar o rótulo de oportunidade que nada resolveu. `encerrada` afirma que algo a resolveu;
  oportunidade `aberta` ou `aceita` cujo critério de morte disparou não tem aresta para `recusada`, e o
  rótulo dela é decisão de norma ainda aberta, não ato seu.

Limites, e nenhum se contorna aqui:

- **tarefa `falhou` ou `cancelada`** — **deixou de ser limite com `T-311`.** Até 2026-11-28 o
  comando recusava a faixa porque `DEC-006` §6b a deixou por decidir, e este papel registrava que
  editar norma exigia o rito inteiro e o quórum do nível da norma (`DEC-009`, `DEC-010`,
  `T-176`). A regra entra por tarefa com critério de morte, parecer de mérito e conformidade — o
  rito —, e vale com a conclusão de `T-311`; os arquivos que ela toca são de nível 1 ou 2 pela
  catraca. O que **permanece**: você não decide por analogia fora do bloco acima — `recusada` e
  `aceita` de OP `em_tarefa` continuam sem aresta;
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
  `em_revisao` (`FLUXO.md` §2);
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
  dono": `DEC-009` derrubou o item "mudar norma" da lista do dono, e `AGENTS.md`,
  `FLUXO.md` e os papéis passaram a ser editáveis **pelo fluxo**. Só que
  não por você, sozinho, numa rodada de zeladoria. `DEC-010` decidiu que o quórum para alterar
  norma **escala com o nível dela** (`FLUXO.md` §14): `AGENTS.md` é **nível 3** — três
  linhagens independentes mais a catraca de `research/ferramentas/catraca-normativa.js`, que
  `validar.js` cobra —, e o resto de `research/governanca/` (`FLUXO.md`, `DECISOES.md`,
  papéis) é **nível 2**,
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
[[research/governanca/FLUXO.md]] §11 (antes `PROTOCOLO-DE-CONVIVENCIA.md`, commit 348f3182): a unidade de corte é a linhagem.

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
Protocolo em [[research/governanca/FLUXO.md]] §9 (antes `protocolos/historico-de-arquivo.md`, commit 348f3182).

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

## research/migracao/DEC-002-regra-dos-talvez.md

---
id: DEC-002
tipo_documento: governanca.decisao
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# DEC-002 — regra dos `talvez` e destino do ROADMAP

Fase 0 do [[research/migracao/PLANO-BRAIN.md]]. O dono instruiu executar o plano; isto
registra as decisões que o plano propunha, mais uma terceira que a medição da fase 0
tornou possível.

## 1. O ROADMAP é histórico, não fila viva

As 51 OPs de `obsidian/brain/ROADMAP.md` **não migram como documento**. A camada nova já tem
fila de oportunidades com schema, IDs alocados sob lock e projeção regenerável; migrar a
tabela criaria duas filas — o dual-write que a arquitetura proíbe.

O que ainda estiver aberto e valer, o dono re-registra pelo protocolo novo, com tipo e
critério de morte. As demais ficam onde estão, como registro datado.

## 2. `objetivos` e `fronteiras` são projeção — não migram

**54 arquivos** (46 + 8), todos marcados `talvez` no inventário. A hesitação dos
classificadores tinha causa: esses documentos **descrevem o estado dos claims** em vez de
afirmar algo próprio. `F-09` lista quais claims estão confirmados; `O-06` diz que a rota
primorial foi encerrada.

Na arquitetura nova isso é projeção regenerável, e projeção não migra — se reconstrói a
partir da fonte.

**Consequência operacional:** depois que a espinha estiver em `research/`, gerar
`research/projecoes/fronteiras.md` e `.../objetivos.md` a partir dos claims. Divergência
entre a projeção gerada e o documento legado é **achado**, não erro de conversão — e vale
investigar, porque significa que o documento de navegação afirmava algo que os claims não
sustentam.

## 3. `shared/teorias/legado/` não migra — o projeto já decidiu isso

**17 arquivos.** Esta decisão **não é nova**: `obsidian/brain/shared/teorias/organizacao_teorias_v2.md`
já declarou que a raiz de `teorias/` ficaria com os documentos canônicos e que o material
bruto iria para `legado/`, marcado *"consultável, não recomendado para continuação"*.

O inventário mediu o que aconteceu na prática: **13 dos 17 são duplicatas byte-idênticas**
(módulo CRLF) de arquivos que já estão na raiz — resíduo não higienizado da própria
reorganização, não conteúdo distinto.

Honrar uma decisão que o projeto já tomou não é tomar uma decisão nova. Os 4 arquivos
restantes de `legado/` que **não** são duplicata seguem a mesma regra, pelo mesmo motivo
declarado na v2 — mas ficam nomeados aqui para que uma revisão futura possa reabri-los sem
ter de redescobrir quais são.

### 3.1 Uma exceção, achada ao executar — e ela não é violação da regra

`shared/teorias/legado/fundamentos/base_de_tudo_harmonica_primos.md` **foi migrado**, em
2026-08-11, com a linhagem `SHD`.

A regra do §3 cobre os **17 arquivos marcados `talvez`**. Este foi classificado **`sim`**
pelo inventário, logo nunca esteve no escopo dela. Ao encontrá-lo na execução, verifiquei
antes de decidir:

- **não é duplicata**: o digest não bate com nenhum arquivo da raiz de `teorias/`;
- **306 linhas de conteúdo único**, que se autodeclaram *"Documento fundamental"* e nomeiam
  o script que o sustenta.

Nenhuma das duas razões que fundamentam o §3 — material bruto superseded, e 13 duplicatas —
se aplica a ele. Migrar foi o certo, e registrar a exceção aqui evita que a regra pareça ter
sido furada em silêncio.

## 4. O que estas três regras resolvem, e o que deixam

| | arquivos |
|---|--:|
| `talvez` no brain antes desta decisão | **128** |
| resolvidos por §2 (projeção) | −54 |
| resolvidos por §3 (superseded pela v2) | −17 |
| **`talvez` restantes** | **57** |

Os 57 continuam sem regra, e **não invento uma**. Estão concentrados assim:

| onde | n | natureza da dúvida |
|---|--:|---|
| `shared/algoritmos` + `shared/teorias` (raiz) | 19 | teoria e algoritmo sem declaração de status; a maioria não declara rigor |
| `concluidas/*` | 12 | rascunho intermediário × documento final da mesma pasta |
| `pesquisas/*` | 11 | satélite × documento principal da frente |
| `propostas_arquivadas/*` | 10 | enactada × abandonada sem nota de decisão |
| avulsos (`README`, `TIMELINE`, `PESQUISA`, `prompt_inicial`, `estrategia_financiamento`) | 5 | navegação ou material não científico |

**A dúvida dos 10 em `propostas_arquivadas` tem forma conhecida:** o inventário já apurou
que nenhuma delas tem nota de rejeição explícita — o padrão é enação ou abandono silencioso.
Para as enactadas, o conteúdo já vive no claim correspondente, então migrar o documento
duplicaria. Para as abandonadas, falta o motivo. Decidir isso exige saber qual é qual, e
essa apuração é do dono.

## 5. Limite desta decisão

Não decide destino de claim, não retrata nem promove nada, e não altera o inventário —
o registro do que os classificadores marcaram como `talvez` permanece como está, porque é
o dado que sustenta esta decisão. O que muda é o **destino** dos arquivos, não a
classificação registrada.

## research/oportunidades/DEC-003-decisao-das-oportunidades-abertas.md

---
id: DEC-003
tipo_documento: governanca.decisao
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# DEC-003 — decisão das dez oportunidades abertas

O dono delegou explicitamente: *"preciso que você decida da melhor forma sobre as OP abertas
/ o objetivo é ter um sistema confiável que gere descobertas novas"*. Este documento registra
as decisões e o critério que as produziu. Substitui `DECISOES-PENDENTES.md`, que existia
justamente porque a decisão ainda era do dono.

## 1. O critério, antes das decisões

Duas frases governam tudo abaixo, e vêm do objetivo declarado:

**Confiável** significa que o registro afirma só o que o artefato sustenta. Onde a evidência
já decide, decide-se agora. Onde não decide, **não se inventa** — rebaixa-se o que está
afirmado além do medido e registra-se o bloqueio.

**Gera descobertas** significa que dúvida não vira nota: vira **tarefa com critério de morte**.
Uma oportunidade que fica aberta esperando alguém pensar nela não produz nada; a mesma
dúvida convertida em experimento com condição de falha declarada produz resultado mesmo
quando o resultado é "as duas hipóteses estavam erradas".

**A restrição que não afrouxei:** nada foi escrito em `obsidian/`. A migração registra
`hash_legado` de 461 entidades e certificou 374 como `validada` contra esses hashes. Editar o
legado agora invalidaria a certificação que acabou de ser emitida — o remédio seria pior que
qualquer defeito desta lista.

## 2. O que faltava no sistema, e que é o verdadeiro conserto

Antes de decidir caso a caso, um achado sobre a arquitetura, que `C-043` expõe melhor que
qualquer outro:

> uma auditoria contradizendo um claim ficou arquivada **como evidência desse claim**, e o
> claim seguiu marcado `CONFIRMED` por três meses.

Nada no sistema ligava o parecer ao estado da entidade. O papel `revisor-critico` existia, o
protocolo existia, o tipo `avaliacao.revisao_critica` existia — e nenhum deles **bloqueava**
coisa alguma. Parecer que não fecha porta é igual a parecer que não existe.

**Foi instalada a porta.** `research/ferramentas/revisao-critica.js` emite e indexa pareceres;
`validar.js` recusa qualquer entidade em fase `migrada` que tenha parecer aberto com
severidade `bloqueante`. Levantar o bloqueio exige fechar o parecer, não contorná-lo. Há teste
cobrindo os quatro casos: não bloqueia em `validada`, bloqueia em `migrada`, cai quando o
parecer é resolvido, e não bloqueia com severidade `maior`.

Isto é o que mais aumenta a confiabilidade nesta rodada. As decisões individuais consertam
dez casos; a porta impede a classe.

## 3. Uma correção minha, achada ao decidir

`OP-010` dizia que `auditoria_r_crivo.cpp` refuta `C-043`, e chamava isso de "o achado mais
grave da migração". **Reproduzi os dois ajustes fora do C++ antes de agir**, e o quadro é
outro:

| ajuste | L (limite) | RMSE |
|---|---:|---:|
| 10 pontos | **+0,034148** | 0,0195 |
| 9 pontos (sem x=10⁹) | **−0,028887** | 0,00065 |

A auditoria imprime que *"AMBOS contradizem"*. **Só o de 10 pontos contradiz** — e é o pior
dos dois por 30× em RMSE, porque x=10⁹ é um outlier evidente. O ajuste defensável dá o mesmo
sinal do claim.

Três consequências, e todas mudam o que eu ia fazer:

1. **`C-043` não é retratável.** O sinal negativo sobrevive; retratar afirmaria que o
   enunciado caiu, e caiu o número, não o enunciado. A saída "mais barata" que `OP-010`
   recomendava estava errada;
2. **o número do claim é o limite do ajuste ruim com o sinal invertido** — `|+0,034148| ≈
   0,034`, coincidência de cinco casas. Isso não é evidência fraca, é procedência trocada;
3. **a auditoria tem um defeito próprio**, registrado como `OP-015`: o script está certo e o
   resumo do script está errado. Rodar o artefato não expõe isso — só comparar a saída com a
   conclusão expõe. É falha que reprodutibilidade sozinha não pega.

Registro isso em destaque porque é o tipo de erro que o resto deste documento existe para
impedir: eu tinha escrito uma conclusão mais forte do que a evidência sustentava, e só a
verificação independente derrubou.

## 4. As dez decisões

| OP | decisão | destino |
|---|---|---|
| `OP-003` W₃, duas causas | não decido qual causa é a real — decido **como se decide**: elas se separam por experimento | `T-012` |
| `OP-004` detector de tautologia | **saída mínima honesta**, não implementação completa | `T-013` |
| `OP-007` `C-020` | nem retratar nem trocar o tipo: achar o artefato ou rebaixar | `T-009` + `RC-C-020` bloqueante |
| `OP-008` `C-041` | número **está certo**; corrigir a citação e **varrer a classe** | `T-010` + `RC-C-041` maior |
| `OP-009` `C-097` | **dividir**, e só se a barreira for resultado próprio | `T-011` + `RC-C-097` bloqueante |
| `OP-010` `C-043` | **não retratar**; reescrever para o que os dados sustentam | `T-008` + `RC-C-043` bloqueante |
| `OP-011` retratações órfãs | separar órfã-correta de ligação-faltante; não tocar a terceira | `T-014` |
| `OP-012` F-08 sem documento | lista de claims **já resolvida** pela projeção; falta a prosa | `T-015` |
| `OP-013` 23 claims não listados | **encerrada por conserto estrutural** | — |
| `OP-014` claim direto em objetivo | **encerrada**: o modelo está certo, faltava o índice reverso | — |

### 4.1 Por que só duas encerram

`DECISOES-PENDENTES.md` §3 dizia: *"Nenhuma destas se resolve marcando a oportunidade como
encerrada sem tocar a causa"*. A regra vale, e por isso oito foram para `em_tarefa` e não
para `encerrada`.

As duas que encerram tocaram a causa, e tocaram no lugar certo — não nos casos, na
possibilidade deles:

- **`OP-013`** — reconciliar 23 listas à mão devolveria o defeito no próximo claim
  registrado. A lista de claims por fronteira passa a ser **gerada** do escopo que cada claim
  declara (`projetar-espinha.js`). Lista derivada não pode estar defasada em relação à fonte:
  o defeito deixa de ser possível, em vez de ser corrigido;
- **`OP-014`** — a decisão de arquitetura foi tomada: **um claim pode se ligar a uma fronteira
  ou direto a um objetivo, e as duas formas valem**. Verifiquei antes de decidir que os 4
  claims de `O-01` são conjunto distinto dos 4 de `F-01`, então não são claims mal escopados
  — forçá-los a passar por fronteira criaria uma fronteira artificial. O que faltava era o
  índice reverso, e a projeção agora o fornece.

### 4.2 As três severidades, e por que `C-041` não bloqueia

`C-020`, `C-043` e `C-097` receberam parecer **bloqueante**: nenhum dos três pode ter
autoridade transferida como está. `C-041` recebeu **maior**: o enunciado se sustenta, e o
defeito é o elo entre afirmação e artefato.

Essa distinção é o que impede a porta de virar burocracia. Bloquear tudo que tem defeito
pararia a migração inteira; bloquear só o que não se sustenta mantém a porta com significado.

## 5. O que estas decisões deixam em aberto — de propósito

- **a matemática de `OP-003` e `OP-004`.** Não decidi qual causa produz o sobreajuste de W₃
  nem se o domínio de `u` e `T₅` se estende a compostos. Não tenho como, e decidir por
  autoridade em vez de por medição seria exatamente o defeito que esta arquitetura combate.
  O que decidi foi o desenho do experimento e o critério de morte;
- **as três retratações da categoria (c)** — `R-09`, `R-10`, `R-12`. Alinhá-las aos claims
  altera o registro canônico e `pendencias.md` já as registra como bloqueadas por revisão
  científica. Continua sendo a resposta certa;
- **as 51 OPs do ROADMAP legado**, os **57 `talvez`** restantes e a **fusão da branch**.
  Nenhuma delas é oportunidade aberta na fila, e o dono não pediu decisão sobre elas.

## 6. Limite desta decisão

Não altera nenhum claim, não retrata nada, não escreve em `obsidian/`, e não fecha nenhum dos
oito casos encaminhados — cria o caminho pelo qual eles se fecham. Oito tarefas com critério
de aceitação declarado, quatro pareceres com menor conserto nomeado, e uma porta que impede
promoção enquanto o parecer estiver aberto.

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

## research/migracao/PLANO-BRAIN.md

---
id: research.migracao.plano-brain.v1
tipo_documento: operacao.roadmap
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# Plano de migração do `brain/`

## 1. O brain não é um lab, e isso muda tudo

As três linhagens migradas (`CTB`, `IPR`, `MER`) eram conteúdo: cópia verbatim, digest,
pronto. O `brain/` tem **três populações de natureza diferente**, e tratá-las igual seria o
erro mais caro possível.

| população | o que é | como migra |
|---|---|---|
| **espinha** | `REGISTRY` (79 claims), `RETRACTIONS` (13), `ROADMAP` (51 OPs), `STATE` | tem **ID, autoridade e consumidores**; exige classificação e aprovação |
| **conteúdo** | `concluidas` (197), `pesquisas` (90), `shared` (35) | como linhagem: verbatim + digest, ferramenta pronta |
| **navegação** | `objetivos` (46), `fronteiras` (8) | são **projeções da espinha** — ver §5, a proposta é não migrar |

## 2. Números

| área | `sim` | `talvez` | `nao` |
|---|--:|--:|--:|
| `concluidas` | 197 | 12 | 16 |
| `pesquisas` | 90 | 11 | 1 |
| `shared` | 35 | 36 | 14 |
| `propostas_arquivadas` | 9 | 10 | 2 |
| `objetivos` | 3 | **46** | 17 |
| `fronteiras` | 0 | 8 | 0 |
| `propostas` | 3 | 0 | 0 |
| avulsos e `.research` | 4 | 5 | 32 |
| **total** | **341** | **128** | 82 |

Estado atual da espinha: **70 de 79 claims em `preparada`**; 9 fora (7 por
`pendencias.md`, `C-020` por `OP-007`, `C-043` por `OP-010`).

## 3. Duas lacunas de ferramenta, achadas ao medir

### 3.1 Não existe `prepare-retraction`

`migrar.js` tem **só** `prepare-claim` e `compare-claim`. As **13 retratações não têm
caminho de migração** — e retratação é um claim: *"X é falso"* é afirmação sobre o mundo,
com autoria, data, evidência e a possibilidade de estar errada. O projeto já foi mordido
duas vezes por retratação mal fundamentada.

O parser canônico **já as expõe** (`retractions`, `retractionsById`, 13 itens), então o dado
está disponível; falta o comando.

**Sem isso, migrar os claims sem as retratações produziria um registro onde `C-004` aparece
`retratado` e a retratação `R-04` que o derrubou não existe.** Rastreabilidade quebrada por
construção.

### 3.2 `compare-claim` nunca foi executado

O protocolo prevê a comparação de hashes antes de validar, e a ferramenta existe. Preparei
70 claims sem rodá-la. Não é grave — os digests foram gravados na preparação e nada mudou —
mas é passo do protocolo pulado, e pré-requisito de qualquer `validada`.

## 4. O `ROADMAP` não deve migrar como documento

Ele tem 51 OPs numa tabela. A camada nova **já tem fila de oportunidades** com schema, IDs
alocados sob lock e projeção regenerável. Migrar a tabela criaria duas filas — o dual-write
que a arquitetura proíbe.

**Proposta:** as OPs do `ROADMAP` são **histórico**, não fila viva. Quem ainda estiver aberta
e valer, o dono re-registra pelo protocolo novo, com tipo e critério de morte. As demais
ficam onde estão, como registro datado.

Isso troca uma migração de 51 linhas por uma triagem de quantas ainda importam — que é
trabalho menor e decisão sua.

## 5. `objetivos` e `fronteiras` são projeção, não fonte

Somam **54 dos 128 `talvez`** do brain, e não é coincidência: os classificadores hesitaram
porque esses documentos **descrevem o estado dos claims**, não afirmam nada próprio. `F-09`
lista quais claims estão confirmados; `O-06` diz que a rota primorial foi encerrada.

Na arquitetura nova isso é **projeção regenerável**, e projeção não migra — se reconstrói.

**Proposta:** não migrar os 54. Depois que a espinha estiver em `research/`, gerar
`research/projecoes/fronteiras.md` e `.../objetivos.md` a partir dos claims. Se a projeção
gerada divergir do documento legado, a divergência é **achado**, não erro de conversão.

Isso resolve 42 % dos `talvez` do brain por decisão de arquitetura, não caso a caso.

## 6. Fases

### Fase 0 — destravar (bloqueia tudo)

1. rodar `compare-claim` nos 70 preparados — meu, custo baixo;
2. **decidir a regra dos `talvez`** — se aceitar §5, restam 74 no brain em vez de 128;
3. resolver as 6 oportunidades de `DECISOES-PENDENTES.md`, das quais `OP-007` e `OP-010`
   destravam 2 claims.

### Fase 1 — espinha

4. **construir `prepare-retraction`** (§3.1), espelhando `prepare-claim`: o revisor fornece
   a classe da retratação (confirmada × pendente) e o artefato que a sustenta; o sistema não
   inventa;
5. preparar as 13 retratações. Cinco já são conhecidas como confirmadas (`R-08`…`R-13`) e
   oito como pendentes — a triagem existe, é só aplicá-la;
6. triar as 51 OPs do `ROADMAP` (§4);
7. `STATE.md` **não migra**: é projeção. Regenerar depois.

### Fase 2 — conteúdo, na ordem de menor risco

| ordem | área | `sim` | por quê nesta posição |
|---:|---|--:|---|
| 8 | `pesquisas` | 90 | frentes autocontidas, inventário completo, sem retratação envolvida |
| 9 | `shared` | 35 | mais denso cientificamente; **já tem separação canônico × legado declarada** pela reorganização v2, mas com 13 duplicatas byte-idênticas a resolver |
| 10 | `propostas` + `propostas_arquivadas` | 12 | pequeno, mas exige distinguir enactada de abandonada |
| 11 | `concluidas` | 197 | maior bloco; pesquisa encerrada, 5 linhagens completas identificadas no inventário |

Cada uma pela ferramenta `preparar-linhagem.js`, com auditoria de fidelidade registrada
antes de `validada`. É o rito já exercitado três vezes.

### Fase 3 — navegação

12. gerar as projeções de `fronteiras` e `objetivos` a partir da espinha migrada;
13. comparar com os documentos legados e registrar as divergências como achado.

### Fase 4 — autoridade

14. só aqui `migrada` entra em discussão, e ela exige o que nenhuma fase anterior faz:
    classificação canônica por revisor **e** decisão do dono, claim a claim;
15. e exige resolver os **consumidores**: enquanto o frontend ler `obsidian/brain/`, marcar
    algo como `migrada` cria o dual-write que a arquitetura proíbe. Isso é trabalho de
    engenharia que ninguém começou.

## 7. O que este plano NÃO resolve

- **não decide o destino de nenhum claim.** `C-020` e `C-043` continuam fora até o dono
  decidir;
- **não retrata nem promove nada**;
- **não define a regra dos `talvez`** — propõe uma para 54 deles (§5) e deixa 74 em aberto;
- **não estima prazo.** As fases 0 e 1 dependem de decisões que não são minhas, e a fase 4
  depende de trabalho de frontend que não foi escopado.

## 8. Ordem recomendada, em uma linha

Destravar (0) → ferramenta de retratação (4-5) → `pesquisas` (8) → `shared` (9) →
`concluidas` (11) → projeções (12) → e só então discutir autoridade.

O passo que mais destrava por menor custo é a **regra dos `talvez`**. O que mais arrisca se
for pulado é a **ferramenta de retratação**: sem ela, a espinha migra pela metade e o
registro fica com claims retratados cuja retratação não existe do lado novo.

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

## research/tarefas/T-211/outbox/resultado.md

---
id: T-211-resultado
tipo_documento: investigacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-211
ator: agente-2
criado_em: 2026-10-02
atualizado_em: 2026-10-02
---

# T-211 — resultado: `m2_ec_logdetrend.cpp` extraido do blob git para a outbox, e `montar-contexto.js build` medido em fixture (OP-813)

**Estado de execucao: `passou`**, no sentido estrito: a execucao satisfez o criterio pre-registrado
(nenhum dos quatro itens do criterio de morte disparou; os tres controles negativos recusaram).
Nao e claim cientifico, nao promove nada e nao diz nada sobre o que o programa calcula: ele nao
foi compilado nem executado. Rigor alcancado: R1 (conferencia computacional de artefato). O
julgamento e do `revisor-critico` e do `revisor-integrador`.

Autoria intelectual de tudo que segue: Guilherme Farias Lima. Executor: `agente-2`, que tambem
montou o bundle (etapa 0), `bundle:78fd4aca-b36b-4a37-a765-ee80ab4b14f0`.

Datas em UTC. Todos os comandos rodaram a partir da raiz do repositorio.

## 1. O que foi entregue

| arquivo da outbox | o que e |
|---|---|
| `codigo-recuperado/m2_ec_logdetrend.cpp` | os bytes do blob git, inalterados |
| `codigo/extrair.js` | extrai, confere contra o criterio (1), as seis testemunhas e o criterio (2) |
| `codigo/fixture-build.js` | monta a fixture fora do repositorio e roda `plan` e `build` (criterio (3)) |
| `tabelas/pre-registro.txt` | hipotese, predicao e controles negativos, escritos antes de rodar |
| `tabelas/extracao-saida.txt` | saida literal de `extrair.js` |
| `tabelas/fixture-saida.txt` | saida literal de `fixture-build.js` |
| `propostas.md` | uma oportunidade proposta (secao 7) |

## 2. Extracao (passos 1 e 2 do contrato)

Comando: `node research/tarefas/T-211/outbox/codigo/extrair.js > research/tarefas/T-211/outbox/tabelas/extracao-saida.txt`
(2026-10-02T22:44:14Z, node v26.7.0, exit 0). O script le o git por
`execFileSync("git", ["cat-file", "blob", "7f3d13b21bc59742e64b9cf61d11fdd0bc10106c"])` devolvendo
`Buffer`, e grava com `fs.writeFileSync(destino, Buffer, { flag: "wx" })`. Nenhum shell, nenhum
redirecionamento e nenhuma conversao de texto no caminho dos bytes do programa (o `>` acima
redireciona so o JSON do relatorio).

| grandeza | valor | de onde sai (campo de `extracao-saida.txt`) |
|---|---|---|
| blob | `7f3d13b21bc59742e64b9cf61d11fdd0bc10106c`, tipo `blob` | `git cat-file -t <blob>` |
| o blob e o do caminho no commit pai | `true` | `git rev-parse 4dcad5c430476578a5aa6779f8776a7ff8592e62:legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp` devolveu o mesmo blob |
| commit pai por extenso | `4dcad5c430476578a5aa6779f8776a7ff8592e62` | `git rev-parse 329f324e^` por `execFileSync`, sem shell; `pai_confere: true` |
| sha256 do blob | `bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a` | `blob_perfil.sha256` |
| tamanho do blob | 13510 bytes | `blob_perfil.bytes` |
| sha256 do arquivo gravado | `bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a` | `arquivo_gravado.sha256` (releitura do disco depois da escrita) |
| tamanho do arquivo gravado | 13510 bytes | `arquivo_gravado.bytes` |
| arquivo gravado identico ao blob | `true` | `Buffer.compare` == 0 |
| fins de linha | 337 LF, 0 CR | `arquivo_gravado.lf`, `.cr` |
| bytes fora de ASCII | 68; UTF-8 valido; sem BOM | `arquivo_gravado.naoAscii`, `.utf8Valido`, `.bom` |
| testemunhas iguais ao criterio | 6 de 6 (T-087, T-090, T-093, T-096, T-097, T-104), cada uma com 13510 bytes e o mesmo sha256 | `testemunhas[]`, `veredito.criterio_1_testemunhas` |

Reconferencia por ferramenta independente do script, depois da escrita:

- `sha256sum research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp` -> `bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a`;
- `wc -c -l` sobre o mesmo arquivo -> 337 linhas, 13510 bytes;
- `git hash-object research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp` (so calcula, nao grava objeto) -> `7f3d13b21bc59742e64b9cf61d11fdd0bc10106c`, o mesmo blob de origem;
- `git check-attr text eol -- <o mesmo caminho>` -> `text: auto`, `eol: lf`; `git config core.autocrlf` -> `true`.

Leitura das duas ultimas linhas juntas: como o arquivo nao tem CR e o atributo e `eol=lf`, o git
calcula para ele o mesmo blob de origem; nao medi um checkout limpo em outra arvore.

**Criterio de morte (1): nao disparou.**

## 3. `artefatoOutboxConcluida` sobre o caminho real (passo 3)

Chamada dentro de `extrair.js`, com `research/ferramentas/montar-contexto.js` de sha256
`c0b00150502d5113080f4fdd848c130ae8bf08147d6105eb4bd87634da7130a4` (igual ao congelado no bundle).
Saida literal (`artefatoOutboxConcluida.retorno` em `extracao-saida.txt`):

```json
{
  "origin": "research",
  "file": "C:\\Users\\guilh\\projects\\javascript\\primos\\research\\tarefas\\T-211\\outbox\\codigo-recuperado\\m2_ec_logdetrend.cpp",
  "producerState": "executando",
  "mutable": true
}
```

Controle negativo N3, a mesma funcao sobre a testemunha
`research/tarefas/T-087/bundle/arquivos/legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp`:
`null`.

**Criterio de morte (2): nao disparou** (objeto nao nulo; `mutable: true` porque a tarefa estava
em `executando`, como o contrato previa).

## 4. Fixture de `plan` e `build` (passo 4)

Comando: `node research/tarefas/T-211/outbox/codigo/fixture-build.js <scratchpad>/agente-2-T-211/fixture-1`
(2026-10-02T22:44:25Z, exit 0), saida literal em `tabelas/fixture-saida.txt`. A fixture fica em
pasta do scratchpad da sessao, fora do repositorio: `git rev-parse --show-toplevel` rodado nessa
pasta respondeu `fatal: not a git repository`, e o script recusa diretorio dentro da raiz.

A ferramenta exercitada e a viva, `research/ferramentas/montar-contexto.js`, com `--project-root`
na fixture; o script conferiu que o sha256 dela (`c0b00150...`) e igual ao da copia congelada no
bundle (`ferramenta.iguais: true`).

Linha acrescentada ao manifesto da consumidora sintetica `T-900`, no cenario positivo:

```
| artefato:T-211:m2_ec_logdetrend.cpp | research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp | bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a | programa recuperado do git por T-211 |  |
```

| cenario | produtora na copia | `plan` | `build` | `unresolvedReferences` | arquivo congelado |
|---|---|---|---|---|---|
| positivo | `concluida` | exit 0 | exit 0, 36 fontes | `[]` | existe, 13510 bytes, sha256 `bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a` |
| N1 | `executando`, linha sem `origem_estado` | exit 0 | exit 0, 35 fontes | `outbox mutavel em executando; declare origem_estado=executando na linha do arquivo para congelar conscientemente` | nao existe |
| N2 | linha cita a copia sob `research/tarefas/T-087/bundle/arquivos/legacy/...` | exit 0 | exit 0, 35 fontes | `entidade ausente do manifesto de propriedade e caminho fora de legacy/ ou obsidian/: ...` | nao existe |

No cenario positivo o arquivo congelado e
`research/tarefas/T-900/bundle/arquivos/research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp`
(relativo a raiz da fixture), e a `prova-contexto.md` gerada registra a linha com origem `research`,
estado da produtora `concluida`, codificacao `utf-8`, e o mesmo sha256 nas colunas de bytes brutos e
de bytes congelados (campo `prova_contexto_linhas_com_o_arquivo`).

**Criterio de morte (3): nao disparou.** `build` nao recusou o caminho, nao o deixou como referencia
nao resolvida e congelou bytes de sha256 igual ao do criterio.

### O que a fixture tem de diferente do repositorio real

1. **Estado da produtora.** A copia de `T-211` e o `tarefa.md` congelado no bundle com
   `estado_operacional` trocado para `concluida` por substituicao de texto, so na copia. Nao ha
   ledger de eventos, parecer nem conformidade atras desse estado. Lendo `artefatoOutboxConcluida`
   no codigo congelado: a funcao le so `tarefa_id` e `estado_operacional` do front matter.
2. **Manifesto de propriedade minimo.** O `--ownership` da fixture e o manifesto congelado sem as
   linhas de tabela abaixo do cabecalho (635 linhas removidas, campo
   `linhas_de_propriedade_removidas`), porque as origens e destinos que elas declaram nao existem
   na fixture. Consequencia medida: o `plan` da fixture lista 35 arquivos e manda as tres
   entidades-nucleo `SRC-BRAIN-*` para exclusoes; o `plan` real desta tarefa listou 38.
3. **Raiz.** 43 arquivos copiados de `bundle/arquivos/` (campo `arquivos_copiados_do_bundle`);
   nao ha `research/revisoes`, `research/entregas` nem o resto de `research/oportunidades`, entao
   o cruzamento de registro nao tem o que cruzar. A fixture nao e repositorio git.
4. **Consumidora.** `T-900` e sintetica: front matter e duas secoes escritos pelo script. Nao e
   `T-089` nem `T-104`, e o manifesto dela nao tem as fontes que aquelas tarefas pedem.
5. **Dependencias da ferramenta.** `metadata.js`, `papeis.js`, `propriedade.js`, `tarefas.js` e
   `lib/legado.js` foram exercitadas por execucao na versao viva e nao estao congeladas no bundle.
   `sha256sum` delas no momento da corrida: `0d005579...` (metadata.js), `18e5294b...` (papeis.js),
   `593f4e70...` (propriedade.js), `6c7eebfd...` (tarefas.js), `718a8bad...` (lib/legado.js).

### Observacao lateral, medida na etapa 0, no repositorio real

O `build` do bundle desta propria tarefa
(`node research/ferramentas/montar-contexto.js build --task-dir research/tarefas/T-211 --manifest research/tarefas/T-211/manifesto-montagem.md`,
`unresolvedReferences: []`, 43 fontes, `totalBytes` 663166) congelou
`research/tarefas/T-173/outbox/restauracao-auditoria-r-crivo/auditoria_r_crivo.cpp`, que esta na
outbox de uma tarefa `concluida` de verdade; `sha256sum` da copia em `bundle/arquivos/` e do
original devolveu `62982adba0b576716a982bee822f85d9e531a7d89ca323e7bd103b12f5050968` nos dois. E o
mesmo ramo do codigo, no repositorio real, com outro `.cpp`: apoia a leitura da fixture e nao a
substitui.

## 5. Criterio de morte (4) e proibicoes

- `git status --short fontes-legadas research/migracao` -> nenhuma linha.
- `git status --short research/tarefas/T-211` -> `tarefa.md` modificado, eventos, `lease/` e
  `outbox/` novos; nada fora da pasta da tarefa vem desta entrega.
- Escrita fora da outbox, e so nela: `manifesto-montagem.md` e `bundle/` (etapa 0, pela
  ferramenta) e a fixture, no scratchpad, fora do repositorio.
- O programa nao foi alterado, compilado nem executado: os dois scripts so leem e copiam bytes.
- Nenhum cabecalho `research-meta` foi posto dentro do `.cpp` e nenhum sidecar foi criado; nenhum
  portao o pediu ate a entrega.
- Git usado: `cat-file`, `rev-parse`, `hash-object` sem `-w`, `check-attr`, `config` (leitura) e
  `status`. Nenhum comando que altere arvore ou historico.
- Todos os caminhos gravados passaram em
  `node research/ferramentas/montar-contexto.js validate-outbox --bundle research/tarefas/T-211/bundle --path <caminho>`.

**Criterio de morte (4): nao disparou.**

## 6. O que NAO foi medido, e o limite do que se afirma

- **`build` no repositorio real com `T-211` de fato `concluida`.** So existe depois do rito. A
  fixture mede o ramo `concluida` com uma copia; o repositorio real so mediu, para este arquivo, o
  ramo `executando` da funcao isolada (secao 3). A conferencia de verdade cabe a etapa 0 de
  `T-089`.
- **A etapa 0 de `T-089` e de `T-104`.** Nao foram tocadas. Esta entrega nao mede se o resto do
  manifesto delas resolve, nem se o contrato delas aceita o caminho da outbox.
- **O conteudo do programa.** Nao sei, por medicao, o que ele calcula nem se compila.
- **Checkout limpo.** Nao medi que outro clone entrega os mesmos bytes; so que `git hash-object`
  devolve o blob de origem nesta arvore.
- **Se `contexto_pronto` recusa bundle com referencia nao resolvida.** Ver secao 7.
- **Alteracao no pre-registro depois de escrito.** Uma linha de `tabelas/pre-registro.txt` recebeu
  o marcador `[hipotese]` e as palavras "(valor do criterio de morte)" depois da corrida de
  `extrair.js` e antes da corrida da fixture, por exigencia do gancho de numeros sem fonte. O
  conteudo da predicao nao mudou.

O que se afirma: os bytes na outbox sao os do blob (sha256, tamanho e `git hash-object`); a funcao
reconhece o caminho; e, numa raiz sintetica, `build` congela esse arquivo a partir da outbox de uma
produtora `concluida` e recusa os dois casos vizinhos. Nada alem disso.

## 7. Anomalia reportada

Nos dois controles negativos o `build` saiu com **exit 0**, gravou o bundle e so sinalizou a falta
no campo `unresolvedReferences` do JSON. Esperado por este executor: codigo de saida diferente de
zero. Observado: exit 0. O teste que distingue defeito de desenho e conferir se a transicao para
`contexto_pronto` recusa bundle com referencia nao resolvida; nao foi feito, porque a etapa 1 nao
le o repositorio. Proposta como oportunidade em `propostas.md`, sem juizo de valor.

## 8. Frase para o diretor

Para `--reason` ao transitar `T-089` e `T-104` de `bloqueada` para `contexto_pendente`, **depois**
de `T-211` chegar a `concluida`:

> m2_ec_logdetrend.cpp esta em research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp (13510 bytes, sha256 bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a, blob git 7f3d13b21bc59742e64b9cf61d11fdd0bc10106c), outbox de T-211 concluida; a etapa 0 cita esse caminho no manifesto e confere unresolvedReferences [] no build.

Este executor nao transita, nao desbloqueia e nao remonta `T-089`, `T-104` nem `T-193`, e nao
encerra `OP-576` nem `OP-813`.

## 9. A estrutura abstrata se aplica a outra frente?

**Sim, como hipotese de rota, nao como resultado.** Estrutura: arquivo que saiu da arvore e so
existe no git volta a ser fonte de bundle quando uma tarefa o extrai byte a byte para a propria
outbox e chega a `concluida`. Frente candidata: os quatro artefatos de `T-193`/`OP-768`. Custo real
de testar: uma tarefa como esta por lote, mais o rito de tres atores. Risco de falsa analogia: alto
— aqueles quatro sao citados por claim (`C-083`, `C-044`, segundo o contrato desta tarefa), e
material citado por claim e escolha que `RES-T-141` secao 6 deixa ao dono; alem disso o contrato de
`T-193` manda ler so por `git show`. A rota mecanica valer aqui nao decide se ela pode ser usada la.

## fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c40_horizonte_memoria_temporal_200m_2026-05-13.md

# C40 -- Horizonte de Memoria Temporal em 200M

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor forte.

## Nivel de Rigor

R2 forte.

## Objetivo

Estimar o horizonte de memoria temporal para calibracao condicional das assinaturas, comparando
janelas locais de treino imediatamente anteriores ao teste:

```txt
1, 3, 5, 10, 15 janelas
```

## Hipotese

Se a calibracao condicional tem memoria local finita, entao existe um tamanho de janela que melhora
log-loss sem diluir o sinal com passado distante. Janelas muito curtas devem ter maior variancia;
janelas muito longas podem piorar por incluir condicionais menos locais.

## Predicao

Espera-se observar um tradeoff:

- janelas curtas com melhor custo-beneficio;
- janelas intermediarias com melhor log-loss;
- janelas longas com slope mais suave, mas possivel perda de adaptacao local.

## Criterio de Sucesso

A hipotese sera apoiada se:

- `pi(200M)` bater com o ground truth;
- a ordem estrita persistir em todos os tamanhos e janelas;
- houver diferenca mensuravel entre os horizontes de treino;
- o melhor horizonte por log-loss nao for necessariamente o melhor por custo.

## Criterio de Fracasso

A hipotese sera enfraquecida se todos os horizontes forem indistinguiveis, se a ordem quebrar em
algum tamanho, ou se o resultado for explicado apenas por custo sem mudanca de log-loss.

## Configuracao

- Arquivo de validacao: `codigos/c40_horizonte_memoria_temporal_200m.py`
- Resultado bruto: `resultados/c40_horizonte_memoria_temporal_200m_2026-05-13.json`
- Limite: `N = 200_000_000`
- Testes posteriores: janelas `10..19`
- Janelas comuns para comparacao justa entre todos os tamanhos: `15..19`
- Tamanho da janela: `10_000_000`
- Tamanhos de treino: `1, 3, 5, 10, 15`
- Alpha: `0.50`
- Q: `7071`
- Primos q ativos: `905`
- Lambda: `20`
- Ground truth usado no output: `pi(200M) = 11078937`

## Comando

```bash
python3 -B obsidian/brain/pesquisas/contadores_primoriais/codigos/c40_horizonte_memoria_temporal_200m.py
```

## Saida de Validacao

```txt
[VALIDACAO]
hipotese: existe horizonte local de memoria para calibracao condicional
arquivo_teorico: resultados/c40_horizonte_memoria_temporal_200m_2026-05-13.md
arquivo_teste: codigos/c40_horizonte_memoria_temporal_200m.py
entrada: N=200M; alpha=0.50; Q=7071; lambda=20; treino local 1,3,5,10,15 janelas
resultado_esperado: ordem preservada e tradeoff log-loss/custo entre horizontes
resultado_obtido: ordem preservada; melhor log-loss em 5 janelas no conjunto completo e 10 nas janelas comuns
status: PASSOU
nivel_rigor: R2 forte
observacoes: resultado experimental; nao constitui prova geral
```

## Checks

| Check | Resultado |
|---|---:|
| `pi_200m_reference_ok` | `true` |
| `strict_order_all_sizes_all_windows` | `true` |
| `all_sizes_have_common_windows` | `true` |

## Todos os Testes Disponiveis

Para `1,3,5,10`, sao 10 folds; para `15`, sao 5 folds, pois so ha 15 janelas anteriores a partir
do teste `150M..160M`.

| Treino | folds | dead loss | pair loss | mask8 loss | mask8 gain | slope loss | slope ganho | treino M | eff |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 10 | 3.291562 | 3.225855 | 2.177760 | 1.433657 | 0.017604 | -0.011687 | 0.534 | 2.685497 |
| 3 | 10 | 3.288739 | 3.222045 | 2.149650 | 1.461085 | 0.017246 | -0.011349 | 1.608 | 0.908379 |
| 5 | 10 | 3.288738 | 3.221751 | 2.144781 | 1.465909 | 0.016625 | -0.010754 | 2.694 | 0.544135 |
| 10 | 10 | 3.292129 | 3.225393 | 2.151116 | 1.460472 | 0.013759 | -0.008159 | 5.491 | 0.265974 |
| 15 | 5 | 3.316941 | 3.249674 | 2.198002 | 1.428997 | 0.009685 | -0.005104 | 8.256 | 0.173081 |

Leitura do conjunto completo:

- melhor `mask8` log-loss: treino de `5` janelas (`2.144781`);
- maior ganho `mask8` vs spoke: treino de `5` janelas (`1.465909`);
- melhor eficiencia por milhao de registros: treino de `1` janela (`2.685497`).

## Comparacao Justa em Janelas Comuns

Comparacao restrita a `150M..200M`, onde todos os tamanhos `1,3,5,10,15` sao avaliaveis.

| Treino | folds | dead loss | pair loss | mask8 loss | mask8 gain | slope loss | slope ganho | treino M | eff |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 5 | 3.314129 | 3.248111 | 2.221706 | 1.404393 | 0.013888 | -0.008735 | 0.529 | 2.656540 |
| 3 | 5 | 3.311040 | 3.244155 | 2.192623 | 1.432743 | 0.013947 | -0.008838 | 1.591 | 0.900314 |
| 5 | 5 | 3.310573 | 3.243368 | 2.186264 | 1.438972 | 0.013824 | -0.008673 | 2.662 | 0.540520 |
| 10 | 5 | 3.311917 | 3.244452 | 2.185272 | 1.440257 | 0.012425 | -0.007328 | 5.388 | 0.267307 |
| 15 | 5 | 3.316941 | 3.249674 | 2.198002 | 1.428997 | 0.009685 | -0.005104 | 8.256 | 0.173081 |

Leitura nas janelas comuns:

- melhor `mask8` log-loss: treino de `10` janelas (`2.185272`);
- treino de `5` janelas fica quase empatado (`2.186264`) com metade do custo;
- treino de `15` janelas reduz o slope, mas piora log-loss medio;
- treino de `1` janela tem melhor eficiencia bruta, mas pior log-loss.

## Interpretacao

O C40 indica que a memoria temporal util nao e monotonicamente melhor com mais passado. O horizonte
de `5` janelas vence no conjunto completo, enquanto `10` vence por margem pequena nas janelas comuns.
O horizonte de `15` suaviza a degradacao, mas parece diluir a calibracao local e piora o log-loss.

Em termos operacionais, `5` janelas aparece como ponto custo-beneficio mais promissor: fica quase no
melhor log-loss comum, usa cerca de metade dos registros de `10` janelas e supera claramente `1` e
`3` em qualidade.

## Red Team

**Possivel contraexemplo:** em escala maior, o horizonte otimo pode mudar.

**Risco de artefato:** moderado. O horizonte `15` tem apenas 5 folds disponiveis, por isso a leitura
principal deve usar a tabela de janelas comuns.

**Risco de benchmark injusto:** parcial. Tamanhos maiores usam mais dados e maior custo; por isso a
tabela inclui eficiencia por milhao de registros.

**Metrica mede o avanco real?** Parcialmente. Log-loss mede calibracao operacional de classes de gap,
nao prova uma lei geral.

**Explicacao alternativa:** o melhor horizonte pode refletir equilibrio estatistico entre variancia
e deriva local, nao uma propriedade aritmetica profunda.

**Conclusao:** manter como R2 forte. O horizonte de `5` janelas e candidato operacional; `10` e
candidato conservador quando o objetivo e minimizar log-loss nas janelas comuns.

## Limitacoes

- Teste restrito a `N=200M`.
- `15` janelas tem apenas 5 folds no intervalo disponivel.
- O custo mede registros/estados, nao tempo de CPU/memoria real por modo.
- Nao testa horizontes intermediarios como `7` ou `8`.

## Estado do Progresso Planejado

- C39 mostrou que a recuperacao vem dos contadores condicionais locais.
- C40 estima o tamanho de memoria desses contadores.
- O resultado sugere uma rota operacional: usar `5` janelas para custo-beneficio e `10` para minimo
log-loss conservador.

## Proximo Passo

C41 deve testar os candidatos `5` e `10` em uma escala maior ou em um desenho deslocado. Se `N=300M`
for viavel, usar treino local de `5` e `10` janelas em testes `200M..300M`; se nao, rodar um teste
mais leve em `N=250M` com as mesmas metricas.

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

## research/tarefas/T-096/outbox/propostas.md

---
id: PROP-T-096
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-24
atualizado_em: 2026-08-24
decidido_por: agente-2
decididas: 2
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

Executor: `agente-1`. Base: `T-096:resultado`, secoes citadas em cada bloco.
Os `objetivo:` e `morte:` estao **cada um em uma unica linha**, de proposito: `OP-138` mede que
`propor.js` le esses campos com regex de uma linha e trunca no primeiro newline.

### oportunidade: o ponto de 10^6 do criterio de morte de T-096 e T-098 nao pode falhar, porque a 10^6 a restricao a 4 janelas e um no-op
- tipo: defeito
- porque: o criterio pre-registra quatro pontos e trata os quatro como testes. Medido em `T-096:resultado` §5 e §9: a 10^6 so ha 4 janelas povoadas (`295 / 363 / 363 / 109 / 0 / 0 / 0` em `baseline`, `260 / 303 / 302 / 91 / 0 / 0 / 0` em `ambas`), entao os tres lacos de `cv_at` com `NW_CV=4` percorrem exatamente as mesmas janelas que com `NW_CV=7`. Consequencia conferida por `diff`, e nao inferida: as saidas `nwcv7` e `nwcv4` de 10^6 sao bit-identicas a montante e no censo `M2`, e `ambas - baseline` da `+6.638792e-4` nas duas, com `|restrito - livre| = 4.0e-11`. A clausula `dentro de 1e-5` e portanto satisfeita **por construcao** a 10^6, e o poder de falseamento do criterio e de 3 pontos, nao 4. O dado que mostra isso ja existia antes da tarefa nascer: e a tabela de contagens de janela de `T-094:resultado` §10, congelada no proprio bundle de T-096, e ninguem a comparou com o enunciado do criterio. Nao muda o veredito desta entrega (o criterio nao disparou por causa dos outros tres pontos), e por isso registro em vez de bloquear. `T-098` nasceu byte a byte igual a `T-096` e herda o mesmo defeito. O que se perde ao nao registrar: a proxima tarefa desta linhagem volta a pre-registrar quatro pontos como se os quatro medissem, e a contar um acordo trivial como confirmacao.
- papel-alvo: revisor-critico
- comando pronto (a classe e escolha minha e o revisor pode troca-la; `OP-291` mede que `propostas.md` nao tem campo `classe` e que `oportunidades.js` a exige):

```
node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada \
  --titulo "o ponto de 10^6 do criterio de morte de T-096 e T-098 nao pode falhar: a 10^6 so ha 4 janelas povoadas, a restricao a 4 janelas comuns e no-op e |restrito - livre| = 4.0e-11 por construcao" \
  --origem "T-096" --papel-alvo revisor-critico
```

### tarefa: separar o residuo do detrending, ajustando tambem os coeficientes so nas 4 janelas comuns
- objetivo: medir `ambas - baseline` refinado a 10^6, 10^7, 10^8 e 10^9 com `CV` restrito as 4 janelas comuns **e** com `mu_linear`, `A` e `B` ajustados somente sobre as amostras dessas 4 janelas, para decidir se o residuo 3 de `T-096:resultado` §10 (coeficientes ajustados sobre a faixa inteira) explica a diferenca que sobrou entre a serie restrita e a livre
- morte: morre se a serie duplamente restrita reproduzir a serie de `T-096:resultado` §6 (`CV` restrito, detrending livre) com cada um dos quatro pontos dentro de `1e-5` do valor correspondente, porque entao o ajuste do detrending sobre a faixa inteira nao contribui e o residuo 3 fica excluido como causa
- porque: `T-096` fixou a funcao objetivo numa direcao (a contagem de janelas) e o criterio de morte nao disparou — logo a contagem explica alguma coisa. Mas `T-096:resultado` §10 mede tres residuos que a restricao **nao** iguala, e o residuo 3 e o unico dos tres que e consertavel sem mudar o dominio: `mu` e o `Log fit` sao calculados sobre **todas** as amostras ate `MAX_P` (`m2_ec_logdetrend.cpp:228-248`), inclusive as das janelas altas que `CV` ja ignora. Medido em `T-096:resultado` §10: `mu_linear` vale `0.12853071` a 10^6 e `0.12569862` a 10^7, e `C_log` vai de `884.0233` a `26301.5938` de 10^6 a 10^8 — os tres coeficientes continuam funcoes da escala depois da restricao. Sem esta tarefa, a diferenca entre serie restrita e livre fica com duas causas candidatas e nenhuma separada, que e exatamente a situacao que `T-096` foi criada para desfazer um nivel acima. Custo: as mesmas 8 corridas de bloco B, `~1h45m` a `~2h`, dominado pelas duas de 10^9.

## Material para oportunidades ja abertas — nao e proposta de criacao

Esta secao existe porque `bundle/instrucoes.md`, fronteira 5, manda encaminhar por aqui e
**proibe** abrir oportunidade nova sobre dependencia de escala (`OP-332`) e sobre modo de
detrending (`OP-345`). Nenhum bloco abaixo e `### oportunidade:`, de proposito: `propor.js
confirmar` nao deve criar nada a partir deles.

**Material para `OP-332` (dependencia de escala).** De `T-096:resultado` §6, §10 e §11:

- a serie `ambas - baseline` com `CV` restrito as 4 janelas comuns, quatro escalas, modo
  `LINEAR`, com o `vv` medido ao lado de cada ponto (§6);
- os tres residuos de escala que a restricao **nao** iguala, com numero: `n` da quarta janela
  comum por escala, `n` por janela nas quatro, e `mu_linear` / `C_log` / `B` / `R2` por corrida
  (§10);
- a curvatura `c` da bacia por escala sob a funcao objetivo restrita, pela receita de janela fixa
  em `alpha` de `RC-T-093` Achado 1 (§11), contra os `2.760845e+1 / 2.082281e+1 / 1.070548e+1`
  que `T-094` §7 mediu com janelas livres na mesma receita.

**Material para `OP-345` (o sinal depende do modo de detrending).** De `T-096:resultado` §7: a
tabela `ambas - baseline` por modo (`LINEAR`, `LOG`, `LOGFIT`), quatro escalas, nas **duas**
configuracoes de janela. Fecha o eixo que `RC-T-094` declarou nao controlado e preenche a celula
que faltava no acervo — 10^6 sob `LOG` e `LOGFIT`, com janelas livres, que nenhum documento do
corpus trazia. Nada aqui conclui qual modo e o certo: isso e `OP-304` / `T-087`.

**Material para `OP-341` (1.21x entre T-090 e T-093 sem causa atribuida).** De
`T-096:resultado` §12.2 e §13. Medicao propria, 12 corridas de `baseline` 10^7 alternando
`NW_CV` 7/4, com binarios **bit-identicos** dentro de cada configuracao:

| `NW_CV` | tempos de parede (s) | min | max | espalhamento |
|---|---|---|---|---|
| 7 | 16.3, 39.2, 16.6, 16.4, 28.8, 39.6 | `16.3` | `39.6` | `2.43x` |
| 4 | 31.1, 16.9, 34.3, 16.2, 23.8, 40.9 | `16.2` | `40.9` | `2.52x` |

A mesma copia compilada (`dac57bd9302e...`) deu `16.6s` e `39.6s`, e o resultado numerico e
identico a 12 digitos em todas as repeticoes.

E o terceiro ponto da propria comparacao que `OP-341` abriu, medido a 10^9 na mesma maquina e
mesma linha de compilacao:

| tarefa | tempo por corrida a 10^9 | corridas simultaneas |
|---|---|---|
| T-090 | `2754.2s` a `2758.0s` | 5 |
| T-093 | `3322.6s` a `3339.0s` | 4 |
| **T-096 (esta)** | **`6064.3s` e `6063.4s`** | **2** |

**Leitura, e ela nao explica `OP-341`:** nesta maquina o tempo de parede de uma corrida
identica varia por ate `~2,5x` a 10^7 com binario bit-identico, e a 10^9 o espalhamento entre
tarefas chega a `2.20x` **com a concorrencia andando no sentido contrario** — menos corridas
simultaneas e mais tempo, enquanto restringir `CV` de 7 para 4 janelas so pode reduzir o
trabalho por avaliacao. Logo o instrumento de que `OP-341` se serve **nao tem resolucao** para a
diferenca de `1.21x` que ela registra. Nao atribuo causa: nao instrumentei frequencia,
temperatura nem carga de terceiros, e faze-lo estava fora do escopo desta tarefa.

**Material para `OP-344` (allowlist que enumera saidas e recusa o controle que o executor
produziu).** De `T-096:resultado` §16.1. Os criterios de aceitacao 7 e 8 deste bundle pedem os
tres residuos com numero e o `tempo_de_parede_s` de cada corrida; gerei as duas coisas em
`tabelas/tabela_residuos_tempos.txt` e **a allowlist nao a aceita** — `bundle/outbox/MANIFESTO.md`
enumera `tabela_por_modo.txt`, `tabela_censo_janelas.txt`, `saida_curvatura.txt`,
`saida_nulos.txt` e `saida_diffs.txt`, e nenhum nome para residuos ou tempos (comando:
`grep -n 'tabela_residuos_tempos\|residuos\|tempos' bundle/outbox/MANIFESTO.md`, zero acertos;
`montar-contexto.js validate-outbox --path tabelas/tabela_residuos_tempos.txt` recusa). **Nao
renomeei a saida para caber**, por instrucao explicita do bundle. Nada de conteudo se perdeu — as
duas tabelas estao no corpo de `T-096:resultado` §10 e §13 —, mas o `.txt` conferivel por `diff`
se perdeu, que era o ganho que `OP-344` pediu. O que torna isto material e nao ruido: esta e a
montagem que declarou, na secao *A outbox, e por que ela e larga*, ter corrigido `OP-344`
("**Esta montagem nao repete isso**"), e ainda assim a lacuna reapareceu num artefato que os
proprios criterios de aceitacao exigem. E defeito da allowlist, nao do executor, e nao bloqueia
esta entrega.

**Material para `T-089` (o eixo RAW): nada.** `bundle/instrucoes.md`, fronteira 3, mandou
reportar se a saturacao mudasse de comportamento com `NW_CV = 4`. **Nao mudou** — `REFINO RAW`
sai `SATURADO-NAO-REFINADO` com `iters = 0` nas 13 corridas, com `alpha_grade` em `0.700000` ou
`0.600000` conforme a grade, os mesmos tetos que `OP-318` registra. Registro a ausencia de achado
para que a proxima montagem nao tenha de rerodar para descobrir isso.

## Decisão de agente-2 em 2026-08-24

- **criada** `T-104` — separar o residuo do detrending, ajustando tambem os coeficientes so nas 4 janelas comuns
- **recusada** 1 (o ponto de 10^6 do criterio de morte de T-096 e T-098 nao pode falhar, porque a 10^6 a restricao a 4 janelas e um no-op): encaminhar por 'node research/ferramentas/oportunidades.js criar'

## research/revisoes/RC-T-096-a-entrega-mede-o-contraste-e-nao-o-nivel-restringir-as-janel.md

---
id: RC-T-096
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-096
ator: agente-2
severidade: maior
estado: aberta
origem: T-096
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# RC-T-096 — a entrega mede o contraste e nao o nivel: restringir as janelas desloca theta em ate 0.1193 a 10^8, 35x a 112x o que desloca o contraste, e e no nivel que a dependencia de escala cai pela metade

## Contrato e execução

**O que a tarefa promete.** `T-096/tarefa.md`, objetivo: *"medir `ambas - baseline` refinado a
10^6, 10^7, 10^8 e 10^9 com `CV` calculado sobre as 4 janelas comuns as quatro escalas, **para
decidir se a nao-monotonia medida em T-094 sobrevive quando a funcao objetivo deixa de mudar com
a escala**"*. O criterio de morte pre-registrado mede outra coisa, mais estreita: se cada um dos
quatro pontos restritos cai dentro de `1e-5` do ponto livre correspondente.

**O que o artefato mede, e mede bem.** Os quatro pontos restritos, modo `LINEAR`, com as 13
corridas anexadas. **Reconferi tudo que a entrega afirma sobre eles, das saidas e nao das
tabelas** — a lista esta em *O que nao caiu*, e nao encontrei um numero errado.

**A lacuna, e ela e de eixo, nao de numero.** A serie `ambas - baseline` e um **contraste**:
diferenca entre duas variantes na mesma escala. Restringir `CV` desloca tambem o **nivel** — a
posicao absoluta do minimizador `theta` — e a entrega nunca a mede. Recomputei o nivel dos
mesmos arquivos que a entrega anexa, mais a tabela congelada em `bundle/instrucoes.md`, secao
*O que ja esta medido*. **Zero corrida nova:**

| escala | `theta(baseline)` livre | `theta(baseline)` restrito | deslocamento | `theta(ambas)` livre | `theta(ambas)` restrito | deslocamento |
|---|---|---|---|---|---|---|
| 10^6 | 0.914918165 | 0.914918165 | `+0.0000e+00` | 0.915582045 | 0.915582045 | `+0.0000e+00` |
| 10^7 | 0.966684837 | 0.974195882 | **`+7.5110e-03`** | 0.963634034 | 0.971077862 | **`+7.4438e-03`** |
| 10^8 | 0.836419593 | 0.955760474 | **`+1.1934e-01`** | 0.838253255 | 0.954167688 | **`+1.1591e-01`** |
| 10^9 | 0.893412647 | 0.954876449 | **`+6.1464e-02`** | 0.893911637 | 0.956202874 | **`+6.2291e-02`** |

Fontes, todas dentro do bundle e da outbox: nivel restrito da coluna `alpha_refinado` das linhas
`REFINO LINEAR` de `outbox/tabelas/saida_nwcv4_*.txt`, `+0.5`; nivel livre a 10^7 e 10^8 das
linhas `REFINO` transcritas verbatim em `bundle/instrucoes.md`; a 10^6 de `T-093:resultado` §12
(e reproduzido pelo bloco A da propria entrega); a 10^9 de `T-093:resultado` §8, congelado em
`bundle/arquivos/`.

**Posto ao lado do contraste que a entrega reporta, nas mesmas escalas:**

| escala | deslocamento do **nivel** | deslocamento do **contraste** (§6.1) | razao |
|---|---|---|---|
| 10^6 | `0` (no-op, §5) | `4.000001e-11` | n/a |
| 10^7 | `+7.5110e-03` | `-6.7217e-05` | **112x** |
| 10^8 | `+1.1934e-01` | `-3.4264e-03` | **35x** |
| 10^9 | `+6.1464e-02` | `+8.2744e-04` | **74x** |

Nas **tres** escalas em que o criterio marcou `FORA`, a restricao mexeu no nivel de 35 a 112
vezes mais do que mexeu no contraste. A 10^8 ela levou `theta` de `0.8364` para `0.9558`.

**E o eixo omitido e o que toca a pergunta do objetivo.** A amplitude de `theta` sobre as quatro
escalas:

| variante | amplitude, janelas livres | amplitude, janelas restritas | fator |
|---|---|---|---|
| `baseline` | `0.130265` | `0.059278` | **`2.20x`** |
| `ambas` | `0.125381` | `0.055496` | **`2.26x`** |

Sob a funcao objetivo restrita a dependencia de escala do nivel **cai por um fator ~2,2**. Nao
digo o que isso significa — dizer seria propor a tese, e nao e do meu papel. Digo que a entrega
tem esse numero ao alcance, com zero corrida, e nao o produz; e que §12.1 fez exatamente esta
analise para a **curvatura** (`2.58x` -> `1.09x`), o que mostra que o eixo estava visivel para
quem executou.

## Achados

### Achado 1 — `maior`. O nivel nao e medido, e §0 conclui como se o contraste fosse o unico eixo

**Medicao:** as tres tabelas acima, recomputadas das saidas anexadas e da tabela congelada do
bundle. A entrega reporta `alpha_refinado` em §6 e diz `theta = alpha + 0.5`, entao os numeros
estao la — mas nenhuma secao compara nivel restrito contra nivel livre, e o deslocamento de
`1.1934e-01` a 10^8 nao aparece em lugar nenhum do documento.

**Por que isso e do merito, e nao gosto.** §0 conclui: *"**A contagem de janelas explica alguma
coisa**, e quanto ela explica esta em §6"*. A frase nao nomeia o objeto. As duas leituras
disponiveis divergem:

- *"a restricao muda os valores"* — **verdadeiro e medido**, e o que §6.1 demonstra;
- *"a contagem de janelas explica a nao-monotonia"* — e a leitura que o titulo e o objetivo da
  tarefa induzem, e a **propria entrega a nega** em §14 item 9: *"Nada aqui autoriza dizer que a
  nao-monotonia 'e' da contagem de janelas nem que 'nao e'"*.

§0 e §14.9 nao podem valer ao mesmo tempo sob a segunda leitura. E o numero que faria o leitor
escolher — o nivel — e o que falta. **A conclusao sobrevive com escopo menor que o declarado**,
que e a definicao de `maior`: o que esta medido e *"restringir as janelas muda o contraste em 3
das 4 escalas, e muda o nivel de 35 a 112 vezes mais"*.

**Menor conserto** (zero corrida): acrescentar a tabela nivel-livre × nivel-restrito, das saidas
ja anexadas; e nomear o objeto em §0 — trocar *"explica alguma coisa"* pelo que foi medido.

### Achado 2 — `menor`. O antecedente do objetivo nao foi realizado, e isso esta como limitacao e nao como resposta

**Medicao:** o objetivo condiciona a pergunta a *"quando a funcao objetivo deixa de mudar com a
escala"*. §10 da propria entrega mede que ela **nao** deixa: tres residuos seguem funcoes da
escala (quarta janela truncada a 10^6; densidade de amostras por janela; coeficientes de
detrending ajustados sobre a faixa inteira — `mu_linear` `0.12853071` a 10^6 contra `0.12652340`
a 10^9, `C_log` `884.0233` contra `166987.7708`, os dois reconferidos por mim nas linhas 20-21
das saidas). E §5 mede que a 10^6 a restricao e no-op. Logo a condicao que o objetivo nomeia
nunca vigorou, e a pergunta como escrita nao e decidivel por esta entrega.

A entrega diz isso — em §14 itens 2 e 3, e em §10 — mas **como limitacao**. Em §0 e §1, onde o
leitor procura a resposta ao objetivo, o que aparece e a resposta ao *criterio de morte*, que e
uma pergunta diferente e mais estreita. Nao altera nenhum numero; altera o que o leitor conclui
ter sido decidido.

**Menor conserto** (zero corrida): uma frase em §0 ou §1 dizendo que o antecedente do objetivo
nao foi realizado, citando §10 e §5.

### Achado 3 — `menor`. §4 afirma sem qualificacao de escala o que o controle cobre em duas

**Medicao:** §4 conclui *"a cadeia esta provada inerte quando `NW_CV = 7`, e **toda diferenca do
bloco B e da restricao de janelas**"*. A frase e universal sobre as quatro escalas. O bloco A
cobre 10^6 (`baseline` **e** `ambas`) e 10^7 (`baseline` so). A 10^8 e 10^9 **nao ha corrida
livre nesta cadeia**: os comparandos sao importados de T-094 e T-093 pela tabela do bundle. E
sao exatamente as escalas dos dois maiores desvios (`342.6x` e `82.7x`), mais o 10^7 cujo
comparando livre `ambas` tambem nao foi rodado aqui.

**Nao derruba nada, e digo por que:** onde ha controle ele bate a 12 digitos, e `nwcv7` contra
`nwcv4` a 10^6 e bit-identico a montante — reconferi os tres `diff` eu mesmo. Deriva de maquina
ou de compilacao mede `~1e-12`; o efeito mede `~1e-3`. Nove ordens de grandeza. O rival esta
excluido de fato, so nao pela frase.

**Menor conserto** (zero corrida): qualificar a frase de §4 com as escalas que o bloco A de fato
cobre.

## Explicação rival

**A alternativa mais barata que produz o mesmo resultado de §6.1:** o contraste mudou **porque o
minimizador mudou de lugar**, e nao porque a contagem de janelas carregue informacao sobre a
nao-monotonia. `ambas - baseline` e a separacao entre duas curvas `CV` avaliada **no minimo**;
mover o minimo de `theta = 0.8364` para `0.9558` (10^8) avalia essa separacao num ponto
inteiramente outro do espaco de parametros. Duas curvas proximas tem separacoes diferentes em
pontos diferentes: isso e esperado, e nao precisa que a janela signifique nada.

**Ela nao esta excluida pela entrega**, porque a entrega nao mede o deslocamento do nivel — e o
deslocamento e de 35 a 112 vezes o efeito reportado.

**Ela nao esta excluida por mim, e nao a levo a bloqueante.** Excluir exigiria medir o contraste
com `theta` casado entre as duas configuracoes, e as curvas densas guardadas nas saidas cobrem so
`+/- 5.0e-4` em torno do minimo restrito — o minimo livre de 10^8 esta `0.1193` fora dessa
janela. Portanto exige corrida nova, e por decisao do meu papel isso vira **oportunidade, nao
bloqueio**. Registrada abaixo.

**Por que `maior` e nao `bloqueante`.** As duas clausulas de §0 nao dependem igualmente do rival:
*"o criterio de morte NAO disparou"* e aritmetica sobre o criterio pre-registrado, e a reconferi
ponto a ponto — sobrevive intacta, e era o que a tarefa existia para entregar. Ja *"a contagem de
janelas explica alguma coisa"* depende do rival. Cai a segunda, fica a primeira.

## O que não caiu

Reconferi das **saidas**, nao das tabelas do relatorio, e nao achei um numero errado:

- **§6, a serie restrita.** Extrai `REFINO LINEAR` das oito saidas do bloco B e recomputei as
  quatro diferencas: `+6.638792e-04`, `-3.118020e-03`, `-1.592786e-03`, `+1.326425e-03`.
  **Batem as quatro**;
- **§6.1, o veredito.** `|restrito - livre|` da `4.000001e-11`, `6.721714e-05`, `3.426448e-03`,
  `8.274355e-04` — os `0.0x`, `6.7x`, `342.6x`, `82.7x` publicados. **3 pontos fora, e um
  bastava. O criterio de morte de fato nao disparou**;
- **os comparandos livres.** Recomputei-os das linhas `REFINO` transcritas no bundle:
  `-3.050803e-3` a 10^7 e `+1.833662e-3` a 10^8. **Batem**. A transcricao do bundle esta correta;
- **§7, a tabela por modo.** Extrai `LINEAR`/`LOG`/`LOGFIT` das dez saidas e recomputei as **12**
  celulas restritas e as **3** celulas livres novas de 10^6. **15 de 15 batem**, incluindo as
  duas celulas que nenhum documento do corpus trazia (`+7.628987e-4`, `+5.134359e-3`);
- **§8, os nulos e a bit-identidade.** Rodei eu mesmo os `sed`/`diff` de `T-094:resultado` §6:
  `baseline` vs `grade` **IDENTICO**, `amostras` vs `ambas` **IDENTICO**, `baseline` vs
  `amostras` **DIFERE** — os tres como declarados;
- **§5 e §9, o no-op de 10^6.** Rodei o `diff` a montante entre `nwcv7` e `nwcv4`: **IDENTICO**
  em `baseline` 10^6, `ambas` 10^6 e `baseline` 10^7, e as linhas `REFINO LINEAR` de `nwcv7` e
  `nwcv4` a 10^6 sao a mesma linha. O no-op e real, e a entrega o reportou **antes** de
  interpretar, sem que ninguem o cobrasse;
- **§9, o censo.** Conferi as sete colunas em `baseline` 10^6 (`295/363/363/109/0/0/0`),
  `baseline` 10^8 e `baseline`/`ambas` 10^9. **Batem celula a celula**, `NW` imprime 7 linhas, e
  as quatro janelas comuns tem `n > 0` em toda escala;
- **§4, o ground truth.** `Total:` das 13 saidas: `78498`, `664579`, `5761455`, `50847534`.
  **Confere nas 13**, e o bloco A reproduz os tres alvos congelados a 12 digitos;
- **§11, a curvatura.** Rodei `curvatura.js` em tres corridas: `baseline` 10^6 (`n=800`,
  `c=27.608452`, `res=2.456384e-9`), `baseline` 10^9 e `ambas` 10^9. **Os tres reproduzem a
  tabela a todos os digitos publicados**, e o `c` de 10^6 restrito de fato reproduz o `c` livre —
  o teste que a entrega propos para distinguir bug de fenomeno passa;
- **§10, os coeficientes.** `mu_linear` e o `Log fit` batem as linhas 20-21 das saidas;
- **§12.1, as razoes.** `2.58x` livre e `1.09x` restrito recomputam dos `c` publicados;
- **gate de tautologia:** sem objeto, e corretamente declarado assim — nenhuma formula fechada
  foi proposta (§14 item 5);
- **pergunta 9 (afirmacao de ausencia):** a entrega nao cita fonte externa. As afirmacoes de
  ausencia sao sobre o corpus congelado (*"nenhum documento do corpus traz"*) e sao corroboradas
  pela propria tabela *O que ja esta medido* do bundle, que nao traz essas celulas. **Nao ha
  violacao**;
- **a honestidade de §12.2 e §16.1.** A entrega mediu que a previsao de custo do bundle estava
  errada, mediu que o proprio instrumento nao resolve `OP-341`, recusou-se a atribuir causa, e
  registrou que a allowlist da montagem — que declarara ter corrigido `OP-344` — recusou um
  artefato exigido pelos criterios 7 e 8, **sem renomear para caber**. Nada disso a favorecia.

## Menor conserto

Este parecer e `maior`, nao `bloqueante` — nao impede integracao por si. Para deixar de valer, os
tres consertos, **todos sem corrida nova**:

1. acrescentar a §6 a tabela nivel-livre × nivel-restrito (Achado 1), das saidas ja anexadas;
2. reescrever a frase de §0 nomeando o objeto do verbo *"explica"*, e acrescentar a §0 ou §1 que
   o antecedente do objetivo nao foi realizado (Achados 1 e 2);
3. qualificar a frase de §4 com as escalas que o bloco A cobre (Achado 3).

## Oportunidades

- **`OP-365`** (aberta por este parecer): medir o contraste `ambas - baseline` com `theta` casado
  entre a configuracao livre e a restrita, para excluir a explicacao rival acima. Exige corrida
  nova, e por isso e oportunidade e nao bloqueio;
- **`OP-364`** (aberta ao confirmar as propostas da entrega): o ponto de 10^6 do criterio de
  morte nao pode falhar. **Reconferi e sustento o achado do executor** — o `diff` a montante
  entre `nwcv7` e `nwcv4` a 10^6 e IDENTICO, e `|restrito - livre| = 4.0e-11`. O criterio tem 3
  pontos com poder de falseamento, nao 4, e `T-098` herda o defeito;
- **`T-104`** (criada ao confirmar a proposta 2 do executor): separar o residuo 3, ajustando os
  coeficientes de detrending so nas 4 janelas comuns;
- **`OP-347`**, ja aberta, mede que o parentese do criterio da o sinal errado a 10^8. §6.2 da
  entrega mostra que a divergencia e mais aguda do que `OP-347` registra: a serie **restrita** tem
  padrao `+ - - +`, que e caractere a caractere o padrao **escrito** no parentese, enquanto a
  livre tem `+ - + +`. A entrega apresentou as duas leituras lado a lado sem escolher, que era
  exatamente o que o criterio 3 do bundle pedia. **Decido, e e o que o meu papel me manda
  decidir:** governa a clausula 2, a numerica — as duas clausulas sao conjuntas (`com`), a segunda
  falha em 3 dos 4 pontos, e sob qualquer leitura do parentese o criterio nao dispara. O acordo de
  sinal da serie restrita com o parentese e **coincidencia de glosa de um enunciado que `OP-347`
  ja mediu como errado**, e nao evidencia. Nao reinterpretei o criterio depois de ver o resultado:
  a clausula 2 e numerica e vale como escrita;
- **`OP-272`**, ja aberta, mede que o template de `revisao-critica.js` nao tem a secao
  `## Oportunidades` que a secao 9 do papel exige. **Reaparece aqui:** escrevi esta secao a mao.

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
atualizado_em: 2026-08-25
---

# T-094 — resultado

## 0. Resposta em uma linha

**O criterio de morte disparou.** `ambas - baseline` refinado a 10⁷ vale **`-3.050803e-3`** —
sinal oposto e magnitude **`4.6x` o de 10⁶ e `6.1x` o de 10⁹** —, caindo `3.539792e-3`
**abaixo** do piso da faixa pre-registrada `[4.889895e-4, 6.738792e-4]`. Os quatro valores
medidos — um por funcao objetivo, `vv = 4,5,6,7` — **nao formam sequencia monotona sob o
detrending `LINEAR`**, e a razao `1.330` de `OP-332` nao os descreve; o objetivo `LINEAR` e o
unico sobre o qual esta frase se pronuncia, porque e o unico em que o criterio foi
pre-registrado (§12 mede que trocar o modo inverte o sinal).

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

**O oitavo teste — trocar o modo de detrending com os dados fixos.** `RC-T-094` (Achado 1)
subtraiu as linhas `REFINO <modo>` das **mesmas** saidas ja anexadas aqui, sem corrida nova, e
mediu `ambas - baseline` refinado para os tres modos com `alpha_refinado`:

| escala | `LINEAR` | `LOG` | `LOGFIT` |
|---|---|---|---|
| 10⁷ | **`-3.050803e-3`** | **`+4.659000e-4`** | **`+3.173213e-3`** |
| 10⁸ | `+1.833662e-3` | `-5.635755e-4` | `+1.644192e-3` |

**Fonte de cada celula:** linhas `REFINO <modo>` de `tabelas/saida_baseline_1e7.txt`,
`tabelas/saida_ambas_1e7.txt`, `tabelas/saida_baseline_1e8.txt` e `tabelas/saida_ambas_1e8.txt`,
somando `0.5` a cada `alpha_refinado` como §5 ja faz. Os seis valores sao **transcritos de
`RC-T-094`**, que os conferiu celula a celula sobre estas mesmas saidas; esta tarefa foi
reescopada para nao reabrir nem reexecutar as saidas (`bundle/instrucoes.md` item 3), entao a
transcricao e leitura do parecer, nao medicao minha.

**Nenhum teste desta tarefa explica o sinal; o modo de detrending o inverte, e separar
(modo x escala) nao e desta tarefa.** A 10⁷ os dados a montante sao bit-identicos nos quatro
modos (§6: `ds` e comum aos quatro), e ainda assim `LINEAR` da `-3.050803e-3` enquanto `LOGFIT`
da `+3.173213e-3` — praticamente o simetrico. Logo o observavel e propriedade do **par
(modo, escala)**, e nao da escala sozinha. A separacao das causas candidatas — mudanca de `vv`,
preenchimento parcial da janela do topo, modo de detrending, dependencia genuina dos dados —
**nao e desta tarefa**, porque qualquer uma delas muda a funcao objetivo sobre a qual o criterio
foi pre-registrado. Esta proposta em `outbox/propostas.md`.

**O que esta tabela nao autoriza.** Nada aqui conclui sobre `LOG` ou `LOGFIT`, nem elege modo:
a fronteira 4 do bundle os declara contexto, e reportar a subtracao e o mesmo ato de reportagem
que §5 ja faz com os `theta`. O veredito do criterio de morte segue sendo o de `LINEAR` (§3), e
nada nesta secao o reabre.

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
   erro derivada;
9. **Nao ha estimativa de deslocamento tipico de `theta` sob reamostragem arbitraria.** A
   `resolucao ~2.9e-9` de §7 e resolucao **numerica** de localizacao do minimo
   (`sqrt(eps*CV_min/c)`), nao dispersao estatistica: ela diz ate onde o minimizador resolve,
   nao quanto `theta` se move ao trocar por outra amostragem igualmente valida. A unica
   reamostragem medida nesta tarefa e a propria troca B, que e o objeto — logo `4.6x` e "sinal
   oposto" (§0, §12) sao grandes em relacao a nenhuma escala de referencia independente. Sem
   essa estimativa, o tamanho do efeito fica sem denominador.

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

## 17. Conserto de `RC-T-094` — antes/depois

Rodada de conserto textual, `2026-08-25`, ator `agente-2`, papel `agente-cientifico`. As
secoes 1–11, 13, 15 e 16 nao foram tocadas; **nenhuma corrida nova, nenhum valor anexado
alterado, nenhum veredito reaberto**. A medicao original das secoes 2–11 continua sendo de
`agente-1` (front matter).

**Digest do alvo, conferido antes de editar** (`bundle/instrucoes.md` item 2): a montagem
declarou `sha256 = 08ff571dabb670982bb4853774a93ca169154e750dd7cb52334ec2bbc04d2f4a` e
`sha256sum outbox/resultado.md` devolveu exatamente esse valor — nao houve divergencia, e por
isso nao devolvi.

**Criterio de morte da tarefa, avaliado na releitura exigida:** as quatro condicoes de
"conserto ja aplicado" estavam **todas falsas** antes desta rodada — §12 sem tabela por modo,
§0 concluindo sobre a escala, §14 com 8 itens e nenhum de reamostragem, §0 com `4.6x` atribuido
aos dois pontos. O criterio **nao disparou**; o conserto era devido.

### As cinco correcoes

| # | onde | antes | depois |
|---|---|---|---|
| 1 | §12 | tabela de 7 testes e nada por modo | tabela `ambas - baseline` por modo (`LINEAR`/`LOG`/`LOGFIT`, 10⁷ e 10⁸), com as linhas `REFINO` das quatro saidas nomeadas como fonte |
| 2 | §12 | *"**Nenhum teste disponivel nesta tarefa explica o sinal.** O que sobra e fenomeno da funcao objetivo entre escalas."* | *"**Nenhum teste desta tarefa explica o sinal; o modo de detrending o inverte, e separar (modo x escala) nao e desta tarefa.**"* |
| 3 | §0 | *"A separacao **nao e monotona na escala**, e a leitura de `OP-332` como decaimento esta errada na raiz [...]"* | *"Os quatro valores medidos — um por funcao objetivo, `vv = 4,5,6,7` — **nao formam sequencia monotona sob o detrending `LINEAR`**, e a razao `1.330` de `OP-332` nao os descreve [...]"* |
| 4 | §14 | 8 itens | item 9: nao ha estimativa de deslocamento tipico de `theta` sob reamostragem arbitraria; a unica reamostragem medida e a propria troca B |
| 5 | §0 | *"magnitude `4.6x` a dos dois pontos existentes"* | *"magnitude **`4.6x` o de 10⁶ e `6.1x` o de 10⁹**"* |

A correcao 5 alinha §0 a §8, que ja traz as duas razoes (`-0.217608` e `-6.113962`), e a §12,
que ja escrevia *"`4.6x` a do ponto de 10⁶"*. As aritmeticas sao
`3.050803e-3 / 6.638792e-4 = 4.60` e `3.050803e-3 / 4.989895e-4 = 6.11`.

### Verificacao textual — comandos rodados

Rodados de `research/tarefas/T-094/`, com `A` = copia do arquivo antes da edicao e
`B` = `outbox/resultado.md` depois:

```
grep -cF -- '<string>' "$A"   # antes
grep -cF -- '<string>' "$B"   # depois
```

| string procurada | antes | depois |
|---|---|---|
| `4.6x`` a dos dois pontos existentes` | `1` | `0` |
| `Nenhum teste disponivel nesta tarefa explica o sinal` | `1` | `0` |
| `A separacao **nao e monotona na` | `1` | `0` |
| ``6.1x`` o de 10⁹` | `0` | `1` |
| `nao formam sequencia monotona sob o` | `0` | `1` |
| `Nenhum teste desta tarefa explica o sinal` | `0` | `1` |
| `deslocamento tipico de ``theta`` sob reamostragem arbitraria` | `0` | `1` |
| `+4.659000e-4` | `0` | `1` |
| `+3.173213e-3` | `0` | `2` |
| `-5.635755e-4` | `0` | `1` |
| `+1.644192e-3` | `0` | `1` |
| `+1.833662e-3` | `3` | `4` |
| `-3.050803e-3` | `4` | `6` |

`wc -l` deu `486` antes das cinco correcoes e `519` depois delas — **+33 linhas**, e nenhuma
secao removida; as unicas linhas que sumiram foram reescritas em lugar, nas correcoes 2, 3 e 5.
Esta §17 acrescenta linhas por cima disso; nao declaro o total do arquivo final, porque a
propria declaracao o altera.

**Ressalva sobre a tabela acima, e ela nao reproduz como esta escrita.** Os treze `grep -cF`
foram rodados sobre `B` **antes** de esta §17 ser anexada. Rodados sobre o arquivo entregue,
varios devolvem mais: esta secao **cita** as strings que descreve, e cada citacao conta — as
linhas que a coluna "depois" declara zeradas reaparecem aqui como texto sobre elas mesmas.
Isso e o defeito que `OP-397` registra — verificacao publicada dentro da propria secao que a
cita —, e declarar a coluna "depois" sem esta ressalva seria irreproduzivel.

O comando que **reproduz** a coluna "depois" restringe a leitura ao corpo do relatorio, que e o
objeto do conserto (§17 comeca na linha `521`):

```
sed -n '1,520p' outbox/resultado.md | grep -cF -- '<string>'
```

Conferido assim sobre o arquivo entregue: `Nenhum teste disponivel nesta tarefa explica o sinal`
da `0`, e `Nenhum teste desta tarefa explica o sinal` da `1`.

### Nota ao revisor — nao faz parte do conserto, e nao consegui rotea-la

`agente-cientifico.md` §7 manda nao silenciar anomalia e §9.5 manda registrar em
`outbox/propostas.md` o que nao e desta tarefa. **A allowlist deste bundle e so
`resultado.md`** (`bundle/outbox/MANIFESTO.md`), e `bundle/prova-contexto.md` exclui
`outbox/propostas.md` como "nao e alvo do conserto". O canal de proposta do executor nao existe
nesta rodada, entao registro aqui, onde posso escrever, para quem julgar decidir o
encaminhamento. Nao abri oportunidade nem tarefa — nao e minha autoridade.

**O que observei, e e sobre o processo, nao sobre a medicao.** O evento `000009` desta pasta e
`em_revisao -> bloqueada`, ator `agente-2`, com motivo que julga o merito da entrega
(*"a causa que ele mediu segue de pe"*, *"`em_conformidade` apagaria essa medicao"*) e cita
`OP-345`. Nesta rodada o despertar ofereceu a **este mesmo ator** o papel de
`agente-cientifico` sobre o conserto que aquele bloqueio exigiu. Lendo
`research/ferramentas/tarefas.js`, a checagem de separacao monta `julgadoresDaEntrega` a partir
dos atores que transicionaram para `devolvida`, `em_revisao` e `em_conformidade`; uma
transicao para `bloqueada` **partindo de** `em_revisao` nao entra em nenhuma das tres listas, e
por isso nao barra. Executei porque a porta nao barrou e porque o objeto desta rodada e texto
ja ditado por `RC-T-094` e pelo reescopo de `codex-root`, nao veredito meu — mas o par
(quem mediu o defeito, quem o consertou) coincide, e quem integrar deve saber disso ao pesar o
quorum.

### Proveniencia dos seis valores da tabela por modo

Os seis vieram **de `RC-T-094`**, nao de leitura minha das saidas: `bundle/instrucoes.md`
item 3 proibe reabrir ou reexecutar as saidas anexadas, e o parecer declara ter conferido as
seis subtracoes celula a celula sobre elas, citando `saida_baseline_1e7.txt:39` e
`saida_ambas_1e7.txt:39` (`REFINO LOG 0.047836959240 0.047925915559` e
`REFINO LOG 0.048349449817 0.048391815528`) e as linhas homologas das saidas de 10⁸. Lendo
esse par, `0.048391815528 - 0.047925915559 = 4.65899969e-4`, que arredonda para o
`+4.659000e-4` da tabela — a unica aritmetica que refiz, e sobre digitos ja impressos no
parecer. **Isto e leitura do parecer, nao medicao independente**, e quem julgar o merito deve
trata-la assim.

## research/oportunidades/OP-332-a-separacao-entre-m2-ec-fast-e-m2-ec-logdetrend-e-8e-4-a-10-.md

---
id: OP-332
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aceita
origem: T-090
papel_alvo: planejador
criado_em: 2026-08-21
medido_em:
  - research/tarefas/T-093/outbox/resultado.md
atualizado_em: 2026-08-31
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

## Material anexado (T-093, refinado sem quantização)

`T-093` (concluída em 2026-08-25) refinou o minimizador de `theta` abaixo do passo da grade e
mediu a mesma troca B sem quantização, com resolução `~2e-9` (`outbox/resultado.md` §9). O
próprio bundle de `T-093` proibiu abrir oportunidade nova sobre a dependência de escala e
mandou anexar o material aqui (`outbox/propostas.md`, bloco "material para OP-332"). Citando
`outbox/resultado.md` §13 item 2 e §15, verbatim das quantidades:

| escala | quantizado, impresso (`T-090`) | quantizado, pontos de rede | **refinado (`T-093`)** |
|---|---|---|---|
| 10⁶ | `8e-4` | `7.431584e-4` | `+6.638792e-4` (§15: `+6.638805e-4`) |
| 10⁹ | `4e-4` | `3.745768e-4` | `+4.989895e-4` (§15: `+4.989889e-4`) |
| razão | `2.00` | `1.984` | **`1.330`** |

O fator "2" era em boa parte artefato de quantização: as duas leituras quantizadas erram em
direções opostas (10⁶ para cima, 10⁹ para baixo) e o erro se acumula na razão. Refinado, o
fator é `1.330`. **Isto não resolve a pergunta original.** `T-093` §15 é explícito: "duas
escalas, não um varrimento... dois pontos não decidem se a dependência de escala decai". A
pergunta de origem ("a separação decai com a escala, ou são dois pontos de ruído?") segue
aberta, agora sobre números com resolução `2e-9` em vez de `2.6e-4`.

`T-093/outbox/propostas.md` já deixou pronta a tarefa derivada ("medir o deslocamento da troca
B numa terceira escala, para decidir se a dependência de escala decai"): rodar `find_theta`
refinado a 10⁷ ou 10⁸ (custo baixo — segundos a minutos, não as `~3,1h` de CPU que 10⁹ exige) e
comparar contra o intervalo interpolado `[6.638792e-4, 4.989895e-4]` com tolerância `1e-5`
(cinco mil vezes a resolução do instrumento, deliberadamente larga para não repetir `OP-330`).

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

Aceita em 2026-08-31, bloqueada por razão real. O conserto que estava pendente e que eu podia
fazer eu fiz: `T-093` (concluída 2026-08-25) tinha produzido a medição refinada exatamente para
anexar aqui, e seu `outbox/propostas.md` mandava explicitamente "não criar oportunidade nova.
Anexar este bloco a `OP-332` como medição" — instrução que nunca tinha sido cumprida. Anexei o
bloco (seção "Material anexado") citando `T-093:resultado` §13 item 2 e §15, verbatim.

O que resta é pesquisa nova, não conserto de documento: decidir se a separação decai com a
escala exige rodar `find_theta` refinado numa terceira escala (10⁷ ou 10⁸) — execução real,
não leitura. `tipo: pesquisa` e `papel_alvo: planejador` já apontavam isso, e a tarefa derivada
já está redigida e pronta em `T-093/outbox/propostas.md` ("medir o deslocamento da troca B numa
terceira escala"). Este lote não autoriza criar tarefa nem rodar `planejar.js`, então a
oportunidade fica aceita — o achado é real, o material está anexado e atualizado, e o próximo
passo é uma execução que este papel não pode disparar aqui.

## research/oportunidades/OP-339-bundle-de-t-093-manda-ler-a-largura-final-do-bracket-como-ba.md

---
id: OP-339
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-093
papel_alvo: montador-contexto
criado_em: 2026-08-21
medido_em:
  - research/tarefas/T-093/bundle/instrucoes.md@0cad7a50c606
atualizado_em: 2026-08-31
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

Consertado em 2026-08-31. Não reescrevi `T-093` (já `concluída`, bundle congelado); segui a
mesma saída de `OP-337`: fixar a instrução para as próximas montagens.

Adicionei à seção 0.3 de `research/governanca/papeis/agente-cientifico.md` ("O que entra no
bundle") a regra: quando `instrucoes.md` manda ler a largura final de um bracket como barra de
erro do minimizador, quem monta confere antes que a busca parou acima do piso aritmético do
tipo usado (`double`, `eps ≈ 2.22e-16`) — abaixo disso o bracket mede ruído de arredondamento
comparando consigo mesmo, não a função. Nomeei as duas fontes de incerteza real que `T-093`
mediu (concordância entre pares bit-idênticos; curvatura da bacia) e o próprio caso como
exemplo (`1.110e-16` contra `~2e-9`, sete ordens). Histórico registrado em
`research/governanca/papeis/agente-cientifico.log.md`.

## research/oportunidades/OP-340-secao-aurea-de-find-theta-e-de-zeros-le-v2-cpp-roda-60-itera.md

---
id: OP-340
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: T-093
papel_alvo: agente-cientifico
criado_em: 2026-08-21
medido_em:
  - research/tarefas/T-093/bundle/arquivos/legacy/brain/pesquisas/primos_curva_eliptica/R3_ZEROS_LE_12528a1.md@fe29a7802258
  - research/tarefas/T-093/bundle/instrucoes.md@0cad7a50c606
atualizado_em: 2026-08-31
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

Aceita em 2026-08-31, bloqueada por razão real. Conferi de novo o laço em
`find_theta_refinado.patch` (`for(;iter<60;iter++){ ... }`, sem `break`) e a aritmética
(`5.0e-4 * 0.618^60 ≈ 1.4e-16`, condizente com o `1.110223e-16 = 2^-53` observado) — o achado
está correto e o defeito segue de pé nos dois lugares.

O conserto exige editar duas fontes, e as duas estão hoje fora de alcance:

- `research/tarefas/T-093/outbox/codigo/find_theta_refinado.patch` — `T-093` está
  `concluida`, e `research/governanca/papeis/agente-cientifico.md` §0.3 é explícito: "se a
  tarefa produtora está `concluida` ou `cancelada`, o artefato é imutável". Diferente de
  `T-052` (`OP-334`), que ainda tinha rodadas abertas quando o conserto de rótulo foi aplicado,
  `T-093` não tem rodada viva para receber esta edição;
- `zeros_LE_v2.cpp` — busquei em todo o repositório e a única cópia que existe é a congelada
  dentro de `research/tarefas/T-093/bundle/arquivos/legacy/labs/curvas_elipticas_schoof/codigo/`
  (e cópias equivalentes em outros bundles). Não há cópia em `fontes-legadas/labs/curvas_elipticas_schoof/`
  (o diretório existe, mas sem subpasta `codigo/`) nem em nenhum outro lugar editável de
  `research/`. `m2_ec_logdetrend.cpp`, o arquivo que o patch modifica, tem a mesma situação:
  seis cópias, todas dentro de `bundle/arquivos/` de tarefas diferentes, nenhuma fora de bundle.

Não há hoje nenhuma superfície editável que carregue este código. O achado é real e o conserto
está corretamente nomeado (condição de parada `if (hi-lo <= tol_rel*|lo| + tol_abs) break;`),
mas nenhum arquivo que este papel pode escrever contém o laço a corrigir.

## research/oportunidades/OP-341-corridas-de-10-9-de-m2-ec-logdetrend-levaram-3322-6s-a-3339-.md

---
id: OP-341
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-093
papel_alvo: agente-cientifico
criado_em: 2026-08-21
atualizado_em: 2026-08-31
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

Encerrada em 2026-08-31. `tipo: registro` — o produto que a oportunidade promete é "anotar o
que se sabe" (`research/governanca/papeis/planejador.md` §4, classe 5), e isso já está feito e
já circulou: conferi por busca que a faixa `~2755s`–`~3339s` já é citada como custo condicional
(não mais um número único) em `OP-332` ("cada corrida a 10⁹ custou `~2755 s`"), `OP-345`
("`~2755 s` a `~3339 s` por corrida"), `OP-348` ("as duas corridas de 10⁹ sozinhas levam de
`2754s` a `3339s` cada") e `OP-376`, que nomeia esta oportunidade explicitamente como quem
primeiro não conseguiu explicar o confundidor entre `T-090` e `T-093`. O registro cumpriu a
função que o tipo promete: a próxima estimativa de custo já não herda `~2755s` como constante
sem condição.

O que a "Critério de morte" descreve — rodar de novo com a máquina declaradamente ociosa para
decidir se a diferença é contenção ou é o custo real — é execução nova (~1,6h de relógio ou uma
corrida a 10⁷), fora do escopo deste lote e não é o que `tipo: registro` compromete a entregar.
Não criei tarefa para isso.

## research/oportunidades/OP-342-criterio-de-morte-de-t-094-diz-intervalo-interpolado-e-as-du.md

---
id: OP-342
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-094 (montagem por agente-2)
papel_alvo: planejador
criado_em: 2026-08-21
medido_em:
  - research/governanca/papeis/planejador.md@e6b7c219f8fe
  - research/tarefas/T-093/outbox/propostas.md@7c55c512da5b
atualizado_em: 2026-08-31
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

Encerrada em 2026-08-31 — **resultado negativo, o critério de morte da própria oportunidade
disparou.** Antes de escrever a cláusula normativa, rodei a varredura que o próprio critério de
morte manda: `grep -rliE "interpolad|extrapolad"` sobre todos os `research/tarefas/*/outbox/propostas.md`
e todos os `research/tarefas/*/tarefa.md` do repositório. Achado: o padrão ("critério compara a
alvo derivado sem nomear a receita que o produz") ocorre em **um único lugar** — a proposta 5 de
`T-093/outbox/propostas.md`, a mesma que originou este achado. Nenhum `criterio_de_morte`
comprometido em `tarefa.md` usa essas palavras.

E o segundo gatilho também disparou: `T-094` foi **reescopada pelo diretor em 2026-08-25**
(parecer bloqueante `RC-T-094`) antes de executar com o critério ambíguo. O `criterio_de_morte`
hoje comprometido em `research/tarefas/T-094/tarefa.md` não fala em "intervalo interpolado" —
fala em reler `resultado.md`, conferir a tabela por modo e a razão `4,6x/6,1x`. O objeto que
originou o achado (uma tarefa prestes a executar com critério ambíguo) deixou de existir antes
de a ambiguidade decidir coisa nenhuma.

Os dois gatilhos que a própria oportunidade declarou como morte — "ocorre só em T-094" e
"T-094 é reescopada antes de executar" — dispararam juntos, sem segundo caso a sustentar a
classe. Por construção do próprio critério: "a cláusula normativa custaria mais do que
resolve". Não escrevi a cláusula em `planejador.md`. Isto não invalida o raciocínio do achado
(a aritmética das duas convenções de interpolação diferindo por `5,3–9,4×` a tolerância está
correta) — só que, medido, é caso isolado e já resolvido na origem, não padrão a normatizar.

## research/oportunidades/OP-344-a-allowlist-da-outbox-de-t-094-enumera-saidas-por-escala-e-r.md

---
id: OP-344
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-094 (RC-T-094, revisor-critico: agente-3)
papel_alvo: montador-contexto
criado_em: 2026-08-21
medido_em:
  - research/tarefas/T-094/bundle/arquivos/research/governanca/papeis/agente-cientifico.md@9307acc851c8
  - research/tarefas/T-094/bundle/outbox/MANIFESTO.md@3ff56601bb73
  - research/tarefas/T-094/outbox/resultado.md@08ff571dabb6
atualizado_em: 2026-08-26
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

**Encerrada em 2026-08-26, pela mesma causa-raiz de `OP-249`.** Saídas reprodutíveis deixaram
de depender da enumeração prévia de cada escala: o padrão tipado `tabelas/*.txt` autoriza
um controle novo como `tabelas/saida_1e6.txt`, enquanto `codigo/*.js` autoriza scripts novos
sem liberar executáveis ou diretórios descendentes.

O comando `node --test --test-name-pattern "OP-249 OP-251 OP-344|as saidas opcionais|allowlist
da outbox separa" research/testes/operacao.test.js` passou **3/3**, incluindo os casos de
aceite e as negações de fronteira.

## research/oportunidades/OP-345-entrega-de-t-094-conclui-sobre-a-escala-enquanto-as-mesmas-c.md

---
id: OP-345
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-094
papel_alvo: diretor
criado_em: 2026-08-21
atualizado_em: 2026-09-01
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

Encerrada em 2026-08-31. Conferi `research/tarefas/T-094/outbox/resultado.md` antes de tocar em
qualquer coisa: **o conserto já está aplicado.** `T-094` foi reescopada pelo diretor em
2026-08-25, exatamente sobre `RC-T-094` (o mesmo parecer que este achado cita como origem), e a
instrução do reescopo é literalmente a lista do "Custo estimado" desta oportunidade —

- §12 agora tem a tabela `ambas - baseline` por modo (`LINEAR`/`LOG`/`LOGFIT`, `10⁷` e `10⁸`),
  com os mesmos seis valores que este achado transcreve (`-3.050803e-3`, `+4.659000e-4`,
  `+3.173213e-3` a 10⁷; `+1.833662e-3`, `-5.635755e-4`, `+1.644192e-3` a 10⁸);
- a frase *"Nenhum teste disponível nesta tarefa explica o sinal"* foi trocada por *"Nenhum
  teste desta tarefa explica o sinal; o modo de detrending o inverte, e separar (modo x
  escala) não é desta tarefa"*;
- §0 restringe a conclusão ao objetivo `LINEAR`, com `4.6x` (10⁶) e `6.1x` (10⁹) corrigidos.

`T-094` documenta a própria correção em sua §15 (tabela de diffs) e no `criterio_de_morte` do
`tarefa.md`, que manda reler antes de editar e registrar sem alterar se o conserto já estiver
aplicado — exatamente o que fiz. Nada restava para eu escrever.

## research/oportunidades/OP-364-o-ponto-de-10-6-do-criterio-de-morte-de-t-096-e-t-098-nao-po.md

---
id: OP-364
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-096
papel_alvo: revisor-critico
criado_em: 2026-08-24
atualizado_em: 2026-09-01
---

# OP-364 — o ponto de 10^6 do criterio de morte de T-096 e T-098 nao pode falhar: a 10^6 so ha 4 janelas povoadas, a restricao a 4 janelas comuns e no-op e |restrito - livre| = 4.0e-11 por construcao

> Proposta pelo executor de `T-096` (`agente-1`) em `T-096/outbox/propostas.md`, item 1, e
> encaminhada por `agente-2` — `propor.js confirmar` nao cria oportunidade, por proibicao de
> dual-write. O texto abaixo e a medicao do executor, conferida contra `T-096:resultado` §5, §6.1,
> §9 e §10 antes do encaminhamento.

## Oportunidade

O criterio de morte de `T-096` pre-registra quatro pontos (10^6, 10^7, 10^8, 10^9) e trata os
quatro como testes, mas o ponto de 10^6 **nao pode falhar por construcao**: a 10^6 so ha 4
janelas povoadas, entao restringir `CV` a 4 janelas comuns percorre exatamente as mesmas janelas
que `NW_CV = 7`. O poder de falseamento do criterio e de **3 pontos, nao 4**.

## Por que vale

**O que foi medido** (`T-096:resultado` §5 e §9): o censo de janelas a 10^6 da
`295 / 363 / 363 / 109 / 0 / 0 / 0` em `baseline` e `260 / 303 / 302 / 91 / 0 / 0 / 0` em `ambas`
— as tres janelas altas estao vazias. Logo os tres lacos de `cv_at` com `NW_CV = 4` visitam as
mesmas janelas que com `NW_CV = 7`.

**Consequencia conferida por `diff`, e nao inferida:** as saidas `nwcv7` e `nwcv4` de 10^6 sao
bit-identicas a montante e no censo `M2` (`T-096/outbox/tabelas/saida_diffs.txt`), os `theta`
coincidem a 12 digitos, e `ambas - baseline` da `+6.638792e-4` nas duas configuracoes, com
`|restrito - livre| = 4.0e-11` (`§6.1`). A clausula *"dentro de `1e-5`"* e satisfeita a 10^6 por
identidade numerica, nao por acordo empirico.

**O dado que mostra isso ja existia antes de a tarefa nascer:** e a tabela de contagens de janela
de `T-094:resultado` §10, congelada no proprio bundle de `T-096`. Ninguem a comparou com o
enunciado do criterio — e essa nao-comparacao, e nao a contagem em si, e o defeito.

**Nao muda o veredito de `T-096`:** o criterio nao disparou por causa dos outros tres pontos
(`6.7x`, `342.6x` e `82.7x` de `1e-5`, `§6.1`), que continuam com poder de falseamento intacto.
Por isso o executor registrou em vez de bloquear, e o encaminhamento preserva essa leitura.

**`T-098` herda o mesmo defeito**, por ter nascido byte a byte igual a `T-096`.

**O que se perde ao nao registrar:** a proxima tarefa desta linhagem volta a pre-registrar quatro
pontos como se os quatro medissem, e conta um acordo trivial — uma identidade por construcao —
como confirmacao empirica.

## Custo estimado

Baixo, e **sem corrida nova**. O conserto e de enunciado, nao de medicao: ao pre-registrar um
criterio multi-ponto, conferir o censo de janelas de cada escala contra a restricao proposta e
declarar quais pontos tem poder de falseamento. Os dados necessarios (`T-094:resultado` §10 e
`T-096:resultado` §9) ja estao no corpus. O que a tornaria cara seria estende-la a auditar os
criterios de morte ja escritos de toda a linhagem — isso e escopo separado.

## Critério de morte

Morre se, para cada escala pre-registrada num criterio desta linhagem, o censo de janelas mostrar
**mais** janelas povoadas do que o valor de `NW_CV` restrito — porque entao a restricao muda o
conjunto percorrido em toda escala e nenhum ponto e no-op. Medicao concreta que a falsearia: se o
censo de 10^6 de `T-096` tivesse 5 ou mais janelas com `n > 0`, `nwcv7` e `nwcv4` a 10^6 nao
seriam bit-identicas — e `saida_diffs.txt` mostra que sao.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` por `no-op`, `janelas povoadas` e `NW_CV`
(`grep -rli`): zero acertos alem deste proprio arquivo e do seu `.log.md`. Buscado tambem por
`criterio de morte` no corpo das oportunidades abertas: os acertos tratam de criterio **ausente**
ou de rito (`OP-018`, `OP-022`, `OP-035`, `OP-038`), nao de clausula que nao pode falhar. Nenhuma
duplicata.

## Decisão

**Consertado.** O achado já estava totalmente medido e confirmado de forma independente pelo
crítico em `RC-T-096` ("Reconferi e sustento o achado do executor"); faltava só o conserto de
enunciado que a própria oportunidade pede. Adicionada norma em
`research/governanca/papeis/planejador.md`, pergunta 2: ao aceitar oportunidade que vira tarefa
com critério de morte multi-ponto, o planejador confere contra o censo já existente se alguma
restrição declarada vira no-op em algum ponto (ex.: `T-096` a 10^6, onde a restrição a 4 janelas
comuns não filtra nada porque só há 4 janelas povoadas) — e devolve para reformulação, ou exige
declarar quantos pontos têm poder de falseamento de fato. `T-096` e `T-098` já estão concluída/
cancelada; nada a mudar nos vereditos delas, que não dependiam do ponto sem poder de
falseamento.

## research/oportunidades/OP-365-o-contraste-ambas-baseline-e-comparado-entre-configuracoes-c.md

---
id: OP-365
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: RC-T-096
papel_alvo: planejador
criado_em: 2026-08-24
medido_em:
  - research/tarefas/T-096/bundle/instrucoes.md@7f1b99fd7a43
atualizado_em: 2026-09-01
---

# OP-365 — o contraste ambas-baseline e comparado entre configuracoes cujos minimizadores estao a ate 0.1193 em theta (10^8): medir o contraste com theta casado para excluir que a mudanca do contraste seja consequencia da relocacao do minimo

> Aberta por `RC-T-096`, secao *Explicação rival*. E a explicacao rival que aquele parecer
> construiu e **nao** conseguiu excluir sem corrida nova — por isso vira oportunidade e nao
> bloqueio (papel `revisor-critico` §10).

## Oportunidade

`ambas - baseline` e a separacao entre duas curvas `CV` avaliada **no minimo** de cada uma.
`T-096` compara essa separacao entre duas configuracoes de janela cujos minimos estao a ate
`0.1193` em `theta` — logo a mudanca do contraste pode ser consequencia da **relocacao do
minimo**, e nao evidencia de que a contagem de janelas carregue informacao sobre a
nao-monotonia.

## Por que vale

**O que foi medido em `RC-T-096`**, recomputado das saidas anexadas a `T-096/outbox/tabelas/` e
da tabela congelada em `T-096/bundle/instrucoes.md`, secao *O que ja esta medido* — zero corrida
nova:

| escala | deslocamento do **nivel** `theta(baseline)` | deslocamento do **contraste** (`T-096:resultado` §6.1) | razao |
|---|---|---|---|
| 10^6 | `0` (no-op) | `4.000001e-11` | n/a |
| 10^7 | `+7.5110e-03` | `-6.7217e-05` | **112x** |
| 10^8 | `+1.1934e-01` | `-3.4264e-03` | **35x** |
| 10^9 | `+6.1464e-02` | `+8.2744e-04` | **74x** |

Nas **tres** escalas em que o criterio de morte de `T-096` marcou `FORA`, restringir `CV` as 4
janelas comuns deslocou o minimizador de 35 a 112 vezes mais do que deslocou o contraste. A 10^8
`theta(baseline)` foi de `0.836419593` (livre) para `0.955760474` (restrito).

**Por que isso e uma explicacao rival e nao so um numero a mais:** duas curvas proximas tem
separacoes diferentes em pontos diferentes do espaco de parametros. Comparar a separacao medida
em `theta = 0.8364` com a separacao medida em `theta = 0.9558` nao isola o efeito da contagem de
janelas — mistura-o com o efeito de estar noutro ponto da bacia. `T-096:resultado` §0 conclui que
*"a contagem de janelas explica alguma coisa"* a partir exatamente dessa comparacao.

**Por que nao se resolve com o que ja esta em disco:** as curvas densas guardadas nas saidas
cobrem `+/- 5.0e-4` em torno do minimo **restrito** (receita de curvatura de `T-094:resultado`
§7, janela fixa em `alpha` de `RC-T-093` Achado 1). O minimo livre de 10^8 esta `0.1193` fora
dessa janela, ou seja `~239` larguras de janela. Nao ha como avaliar la sem rodar.

**O que se perde ao nao fazer:** a linhagem segue lendo `ambas - baseline` restrito contra
`ambas - baseline` livre como se fossem a mesma quantidade medida sob duas condicoes, quando sao
a mesma quantidade medida em dois **lugares**. Toda tarefa que herdar a comparacao herda o
confundimento — e `T-098` ja nasceu byte a byte igual a `T-096`.

## Custo estimado

Ordem de grandeza: as corridas de `T-096` ja produzem o minimo restrito; o que falta e avaliar
`CV` (as duas variantes, os dois conjuntos de janelas) num `theta` **comum** por escala. Se a
avaliacao puder ser feita como varredura densa em torno de **ambos** os minimos, e uma corrida
por variante e escala com a janela de amostragem alargada — mesma ordem das 8 corridas do bloco B
de `T-096`, `~1h45m` a `~2h`, dominado pelas duas de 10^9. **O que a torna cara e so o 10^9**
(`6064.3s` e `6063.4s` por corrida, medidos em `T-096:resultado` §13); a 10^7 e 10^8 o custo e de
minutos, e ja decidiria o essencial, porque o 10^8 e onde a relocacao e maxima.

## Critério de morte

Morre se, com `theta` casado entre as duas configuracoes de janela, o contraste `ambas -
baseline` restrito reproduzir o contraste livre em cada escala dentro da resolucao numerica
medida por `T-096:resultado` §11 (`~2.5e-9`) — porque entao a diferenca de `T-096:resultado` §6.1
era inteiramente consequencia da relocacao do minimo, e a contagem de janelas nao contribui para
o contraste. Morre igualmente na direcao oposta se a diferenca sobreviver ao casamento de `theta`
com magnitude comparavel a de §6.1 (`3.4e-3` a 10^8, dentro de um fator 2), porque entao a
relocacao esta excluida como causa e a explicacao rival cai.

## Busca de duplicata

Buscadas as oportunidades abertas que tocam esta linhagem. `OP-332` (dependencia de escala) e
sobre a separacao entre `m2_ec_fast` e `m2_ec_logdetrend` cair por fator 2 entre 10^6 e 10^9 —
outro par de programas, outra causa, nao e esta. `OP-345` e sobre o sinal depender do modo de
detrending (`LINEAR`/`LOG`/`LOGFIT`) — outro eixo. `OP-339` e `OP-340` sao sobre a barra de erro
e o criterio de parada da secao aurea — instrumento, nao comparacao. `OP-364` e sobre o ponto de
10^6 do criterio de morte ser no-op — mesma entrega, achado distinto. `T-104` separa o residuo 3
(coeficientes de detrending ajustados sobre a faixa inteira) — e um dos tres residuos de
`T-096:resultado` §10, e nao toca a relocacao do minimo. **Nenhuma duplicata:** nenhuma delas
compara o **nivel** entre as duas configuracoes de janela.

## Decisão

**aceita, bloqueada.** Não é defeito de texto/registro consertável nesta rodada: é `tipo:
pesquisa` que exige corrida nova (varredura densa de `CV` num `theta` comum por escala, ordem de
1-2h de CPU dominada pelo caso 10^9, `T-096:resultado` §13) para excluir a explicação rival da
relocação do minimizador. Conferido em 2026-09-01: o achado (deslocamento do nível 35-112x maior
que o deslocamento do contraste nas três escalas em que `T-096` disparou `FORA`) está correto e
recomputado sem corrida nova a partir de `T-096/bundle/instrucoes.md`, mas a **oportunidade em si
só se resolve** gerando o dado que ainda não existe. Isso é trabalho de tarefa nova (pré-registro,
execução, revisão adversarial), fora do escopo desta rodada de conserto de defeitos — que não
cria tarefas nem roda `planejar.js`. Fica para o planejador avaliar a criação da tarefa.

## research/oportunidades/OP-369-objetivo-de-t-104-manda-ajustar-mu-linear-sobre-as-amostras-.md

---
id: OP-369
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-104 (agente-1, montador-contexto)
papel_alvo: revisor-critico
criado_em: 2026-08-24
medido_em:
  - research/tarefas/T-096/outbox/propostas.md@385c591f64c6
atualizado_em: 2026-09-01
---

# OP-369 — objetivo de T-104 manda ajustar mu_linear sobre as amostras das 4 janelas comuns e mu nao le amostras: e S2/total_p sobre acumuladores do crivo (m2_ec_logdetrend.cpp:229 contra :236), e propor.js confirmar copiou o enunciado verbatim sem que nada comparasse o texto contra o codigo que ele nomeia

## Oportunidade

O objetivo de uma tarefa pode nomear uma grandeza e prescrever um ajuste que **o codigo que ele
mesmo cita nao computa daquele jeito**, e nada no caminho `outbox/propostas.md` ->
`propor.js confirmar` -> `planejar.js criar` -> `tarefa.md` compara o texto contra esse codigo: a
divergencia so aparece na montagem, quando o montador abre o fonte.

Falseavel: se algum ponto do caminho da proposta ler o arquivo que o `porque` cita e conferir que
as grandezas nomeadas sao calculadas como o objetivo assume, este achado morre.

## Por que vale

**Medido na montagem de `T-104` (2026-08-24), por leitura do fonte congelado.**

O objetivo de `T-104` pede *"`mu_linear`, `A` e `B` ajustados somente sobre as amostras dessas 4
janelas"*, e o `porque` da propria tarefa cita a linha exata: *"`mu` e o `Log fit` sao calculados
sobre **todas** as amostras ate `MAX_P` (`m2_ec_logdetrend.cpp:228-248`)"*. **A metade da frase
sobre `mu` nao e verdadeira.** Medido por `sed -n '228,238p'` e `sed -n '165,205p'` sobre
`legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp`
(sha `bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a`):

| linha | o que a linha faz | le `samples`? |
|---|---|---|
| `:229` | `double mu = S2 / total_p;` | **nao** |
| `:169-176` e `:196-203` | `S2 += ap/sqrt(p); total_p++;` dentro do crivo, para **todo** primo ate `MAX_P` | nao |
| `:236-238` | `for(auto&s:samples){lxs.push_back(log(s.X)); sys.push_back(s.s2r);}` -> `lsq_fit` | **sim** |

Isto e: `A` e `B` saem de `samples`, e `mu` sai de dois acumuladores globais do crivo. `mu` nao e
*"calculado sobre todas as amostras"* — ele nao e calculado sobre amostras **nenhuma**.

**Consequencia sobre a tarefa.** "Restringir `mu` as amostras das 4 janelas comuns" nao tem
leitura unica. A montagem de `T-104` mediu tres:

| leitura | formula | o que faz da tarefa |
|---|---|---|
| R1 — nao ajustar | `mu = S2/total_p`, intacta | contradiz a letra do objetivo, que nomeia `mu_linear` entre os tres ajustados |
| R2 — incremento sobre a faixa das amostras restritas | `(s2r_ult - s2r_pri)/(pi_x_ult - pi_x_pri)` | a que a letra seleciona; e a que o bundle mandou rodar |
| R3 — media de razoes cumulativas | media de `s2r/pi_x` sobre as amostras restritas | troca o objeto de `mu` de drift-por-primo para media-de-razoes |

**E a escolha nao e cosmetica: ela muda o poder de falseamento do criterio de morte
pre-registrado.** A uniao das 4 janelas comuns e `[5e2, 5e6]` e os alvos sao log-espacados em
`[500, MAX_P]` (`:156-158`), entao a 10^6 o filtro nao remove amostra nenhuma. Sob R1 a corrida
de 10^6 sai bit-identica a de `T-096` e o ponto de 10^6 **nao pode falhar**; sob R2 ele fica vivo,
porque a faixa das amostras exclui os primos abaixo da primeira amostra. **Mesma tarefa, mesmo
criterio pre-registrado, 3 ou 4 pontos de poder conforme uma escolha que o enunciado nao faz.**

**Onde o caminho nao conferiu.** A proposta foi escrita pelo executor de `T-096` em
`research/tarefas/T-096/outbox/propostas.md`, confirmada por `agente-2` em 2026-08-24 (secao
*Decisão de agente-2*), e `planejar.js` copiou objetivo, morte e porque **verbatim** para
`research/tarefas/T-104/tarefa.md` — o que e correto e deliberado. O ponto nao e o verbatim: e que
**o `porque` cita `m2_ec_logdetrend.cpp:228-248` e nada abre esse arquivo** entre a escrita da
proposta e a chegada dela a fila. A divergencia sobreviveu a confirmacao e so foi medida na
montagem.

**Ganho concreto de consertar:** o executor recebe uma instrucao com uma leitura, e nao tres, e o
criterio de morte chega com o poder de falseamento que ele afirma ter. **O que se perde ao nao
fazer:** o proximo enunciado que cite arquivo e linha continua nao sendo conferido contra o
arquivo, e o custo cai onde caiu aqui — na montagem, que e o unico papel autorizado a percorrer o
projeto e por isso o unico que tropeça nisso. Quando a montagem nao tropeça, cai no executor, que
**nao pode ler o repositorio** e teria de devolver a tarefa.

## Custo estimado

Baixo para a deteccao, alto para a garantia. Uma checagem barata cobre o caso medido: quando o
`porque` de uma proposta cita `<arquivo>:<linhas>`, `propor.js confirmar` le o trecho e o anexa a
`tarefa.md` — sem julgar, so trazendo o texto para junto do enunciado, de modo que quem confirma
veja os dois lado a lado. Isso e da ordem de uma funcao e um teste. **Conferir semanticamente que
as grandezas nomeadas sao computadas como o texto assume nao e automatizavel** e continua sendo
trabalho de quem confirma — por isso a proposta e trazer o trecho, e nao validar a afirmacao.

## Critério de morte

Morre se, ao percorrer as propostas ja confirmadas cujo `porque` cita `<arquivo>:<linhas>`, o
trecho citado sustentar a afirmacao do texto em **todas** elas menos esta — porque entao `T-104` e
caso isolado e nao ha padrao a conter. Morre tambem se a checagem proposta for implementada e, num
corpus de pelo menos 5 propostas anteriores, nao trouxer a tona nenhuma divergencia alem desta.

## Busca de duplicata

Comandos rodados nesta montagem:

- `grep -ril "propor.js confirmar\|planejar.js" research/oportunidades/*.md` -> 12 arquivos,
  todos triados por titulo. Os quatro mais proximos, e por que nenhum cobre:
  - **`OP-138`** — `propor.js` le campo de proposta com regex de uma linha e **trunca** no
    primeiro newline. E perda de texto no transporte; aqui o texto chegou **integro** e e o
    conteudo dele que diverge do codigo;
  - **`OP-067`** — campo `tipo` de uma proposta sobrescreve o tipo do bloco. Outro campo, outro
    efeito;
  - **`OP-091`** e **`OP-114`** — ordenacao e carimbo de classe em `planejar.js`. Nao tocam o
    conteudo do enunciado;
- **`OP-361`** (`residuo-de-conserto`, aberta) — tarefa viva com o residuo consumido por commit
  fora do fluxo, e nada compara o texto da tarefa contra o repositorio antes da montagem. **E o
  parente mais proximo e nao e o mesmo caso:** la o texto estava certo quando foi escrito e o
  repositorio mudou embaixo; aqui o repositorio nao mudou — o texto **nasceu** divergente do
  arquivo que ele proprio cita;
- **`OP-342`** (a letra de um criterio de morte de `T-094`) e **`OP-364`** (o ponto de 10^6 de
  `T-096` que nao pode falhar) — as duas medem enunciado defeituoso **nesta mesma linhagem**, e as
  duas medem o defeito **dentro** do enunciado (uma glosa errada, um ponto sem poder). Nenhuma
  mede a divergencia entre o enunciado e o **codigo que ele cita**, nem aponta o caminho da
  proposta como o lugar onde a conferencia nao acontece. **`OP-364` e parente direto pelo efeito**
  — os dois terminam em poder de falseamento reduzido —, e a causa e outra.

Nao encontrei duplicata.

## Decisão

**Consertado**, pela via que a própria oportunidade nomeia como barata e automatizável (o
`Custo estimado`): editado `research/ferramentas/propor.js`. Quando o `porque` de uma proposta
confirmada cita `` `<arquivo>:<linhas>` `` entre crases, `confirmar` agora localiza o arquivo
entre as raízes canônicas vivas (`research/ferramentas`, `research/labs`, `research/tarefas`
fora de `bundle/`, `fontes-legadas`; nunca cópia congelada em bundle), extrai o trecho exato e
o anexa às instruções da tarefa derivada, lado a lado com a afirmação — sem julgar se o trecho
sustenta a afirmação, exatamente como a oportunidade pediu. Ambiguidade (0 ou mais de 1
candidato) sai calada: é enriquecimento best-effort, nunca bloqueia a confirmação.

Testado com `node -c`, chamada direta de `citacoesDeArquivo`/`trechosCitadosEm` (citação
resolvida, ausente e verificação de que a exclusão de `bundle/` evita falso-ambíguo) e um teste
de integração ponta a ponta por `confirmar()` num diretório temporário, confirmando uma
proposta com citação e conferindo que `tarefa.md` da tarefa derivada chega com o trecho
anexado.

**Não implementado** (fora do custo estimado, que a própria oportunidade declara
não-automatizável): conferir *semanticamente* se o trecho sustenta a afirmação — isso continua
sendo trabalho de quem confirma, agora com o trecho à vista em vez de precisar abrir o arquivo
por conta própria.
